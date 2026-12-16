// The one place a model is plugged in (section 9.7 of 对话间-方案.md): an interface
// and a provider chosen by environment variable. Switching models means adding a
// provider here and changing MODEL_PROVIDER. Nothing else in the server changes.
//
// Local settings and credentials live in server/.env (see .env.example).

export type ChatMessage = { role: 'user' | 'assistant'; content: string };

export type ModelRequest = {
  system: string;
  messages: ChatMessage[];
  lang: 'zh' | 'en';
  signal: AbortSignal;
  // The checking call runs at a low temperature; the reply itself leaves it as
  // the provider's default so the person does not sound like a form.
  temperature?: number;
};

export interface ModelProvider {
  readonly name: string;
  // True when the output is not a real model reply. The client shows it as such.
  readonly placeholder: boolean;
  stream(req: ModelRequest): AsyncIterable<string>;
}

const PLACEHOLDER_TEXT = {
  zh: '模型还没有接入，这里不生成任何内容。',
  en: 'No model is connected yet, so nothing is generated here.',
};

const placeholder: ModelProvider = {
  name: 'placeholder',
  placeholder: true,
  async *stream({ lang, signal }) {
    if (!signal.aborted) yield PLACEHOLDER_TEXT[lang];
  },
};

export class ProviderError extends Error {}

const MINIMAX_ENDPOINTS = {
  cn: 'https://api.minimax.cn/v1/chat/completions',
  global: 'https://api.minimax.io/v1/chat/completions',
} as const;

type MiniMaxEvent = {
  base_resp?: { status_code?: number };
  error?: unknown;
  choices?: { delta?: { content?: string | null }; finish_reason?: string | null }[];
};

function checkMiniMaxError(event: MiniMaxEvent) {
  const status = event?.base_resp?.status_code;
  if (typeof status === 'number' && status !== 0) {
    throw new ProviderError(`MiniMax rejected the request (code ${status}).`);
  }
  if (event?.error) throw new ProviderError('MiniMax rejected the request.');
}

async function* eventData(body: ReadableStream<Uint8Array>): AsyncGenerator<string> {
  const reader = body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';
  try {
    for (;;) {
      const { value, done } = await reader.read();
      buffer += done ? decoder.decode() + '\n\n' : decoder.decode(value, { stream: true });
      const events = buffer.split(/\r?\n\r?\n/);
      buffer = events.pop() ?? '';
      for (const event of events) {
        const data = event.split(/\r?\n/)
          .filter((line) => line.startsWith('data:'))
          .map((line) => line.slice(5).replace(/^ /, ''))
          .join('\n');
        if (data) yield data;
      }
      if (done) break;
    }
  } finally {
    await reader.cancel().catch(() => {});
    reader.releaseLock();
  }
}

function miniMaxProvider(apiKey: string, region: keyof typeof MINIMAX_ENDPOINTS, model: string): ModelProvider {
  return {
    name: model,
    placeholder: false,
    async *stream({ system, messages, signal, temperature }) {
      const response = await fetch(MINIMAX_ENDPOINTS[region], {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
          Accept: 'text/event-stream',
        },
        redirect: 'error',
        signal: AbortSignal.any([signal, AbortSignal.timeout(45_000)]),
        body: JSON.stringify({
          model,
          messages: [{ role: 'system', content: system }, ...messages],
          stream: true,
          reasoning_split: true,
          max_completion_tokens: 1200,
          ...(typeof temperature === 'number' ? { temperature } : {}),
          ...(model === 'MiniMax-M3' ? { thinking: { type: 'disabled' } } : { reasoning_effort: 'low' }),
        }),
      });
      if (!response.ok || !response.headers.get('content-type')?.includes('text/event-stream')) {
        const error = await response.json().catch(() => null) as MiniMaxEvent | null;
        if (error) checkMiniMaxError(error);
        throw new ProviderError(`MiniMax did not return an event stream (HTTP ${response.status}).`);
      }
      if (!response.body) throw new ProviderError('MiniMax returned an empty stream.');

      let completed = false;
      let hasText = false;
      for await (const data of eventData(response.body)) {
        if (data === '[DONE]') {
          completed = true;
          break;
        }
        const event = JSON.parse(data) as MiniMaxEvent;
        checkMiniMaxError(event);
        const choice = event.choices?.[0];
        if (choice?.finish_reason && choice.finish_reason !== 'stop') {
          throw new ProviderError('MiniMax ended the reply before it was complete.');
        }
        if (choice?.finish_reason === 'stop') completed = true;
        const content = choice?.delta?.content;
        if (typeof content === 'string' && content) {
          hasText ||= Boolean(content.trim());
          yield content;
        }
      }
      if (!completed || !hasText) throw new ProviderError('MiniMax returned an incomplete or empty reply.');
    },
  };
}

export function getProvider(): ModelProvider {
  const name = process.env.MODEL_PROVIDER?.trim() || 'placeholder';
  if (name === 'placeholder') return placeholder;
  if (name !== 'minimax') throw new ProviderError('Unknown model provider.');
  const apiKey = process.env.MODEL_API_KEY?.trim();
  if (!apiKey) throw new ProviderError('MODEL_API_KEY is required for MiniMax.');
  const region = process.env.MINIMAX_REGION?.trim() || 'cn';
  if (region !== 'cn' && region !== 'global') throw new ProviderError('MINIMAX_REGION must be cn or global.');
  return miniMaxProvider(apiKey, region, process.env.MODEL_NAME?.trim() || 'MiniMax-M3');
}
