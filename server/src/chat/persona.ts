import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Lang } from './prompt.ts';

// Read the core profile and the matching research edition on each request so
// edits take effect without restarting the server.

type Evidence = { observation: string; source: string };
type Research = { tendencies: string; details: Evidence[]; boundary: string };

export type Persona = {
  voice: string;
  humor: string;
  daily: string;
  unknown: string;
  never: string;
  narrator: string | null;
  tendencies: string;
  details: Evidence[];
  researchBoundary?: string;
  // Set when the heading says "知识截止 1889" (Nietzsche). Otherwise the death year applies.
  cutoff: number | null;
};

// The error text is safe to send to the client. It never contains a file path.
export class PersonaError extends Error {}

const DOCS = join(import.meta.dirname, '..', '..', '..', 'docs');

const FIELDS: Record<string, keyof Omit<Persona, 'cutoff' | 'details' | 'researchBoundary'>> = {
  口吻: 'voice',
  幽默: 'humor',
  日常素材: 'daily',
  不知道: 'unknown',
  绝不会: 'never',
  叙述者: 'narrator',
  对话习惯: 'tendencies',
};

// 【核】 marks a fact that has not been checked against a source. The model would
// otherwise state those as plain fact, so the marker is turned into a flag it is
// told to respect.
const clean = (s: string) => s.replace(/【核[^】]*】/g, '（待核）').trim();

// Keep the link in the source document for review. Pass along the attribution
// so the model can distinguish a letter from someone else's recollection.
function readEvidence(value: string): Evidence | undefined {
  const detail = /^(.+?)\s+\[([^\]]+)\]\(https?:\/\/\S+\)$/.exec(value.trim());
  if (detail && !/【核|待核/.test(value)) return { observation: detail[1], source: detail[2] };
}

function parse(text: string): Map<string, Persona> {
  const out = new Map<string, Persona>();
  let current: Persona | null = null;
  for (const line of text.split('\n')) {
    const h = /^### (.+)$/.exec(line);
    if (h) {
      const name = h[1].split(/[\s（]/)[0];
      const cut = /知识截止\s*(\d{4})/.exec(h[1]);
      current = {
        voice: '', humor: '', daily: '', unknown: '', never: '', narrator: null,
        tendencies: '', details: [], cutoff: cut ? Number(cut[1]) : null,
      };
      out.set(name, current);
      continue;
    }
    if (!current) continue;
    const field = /^- ([^：]+)：(.*)$/.exec(line);
    if (!field) continue;
    const [, label, value] = field;
    if (Object.hasOwn(FIELDS, label)) {
      current[FIELDS[label]] = clean(value);
    } else if (label === '可核细节') {
      const detail = readEvidence(value);
      if (detail) current.details.push(detail);
    }
  }
  return out;
}

function loadResearch(text: string, personId: string): Research | undefined {
  const lines = text.split(/\r?\n/);
  const start = lines.indexOf(`<!-- persona: ${personId} -->`);
  if (start === -1) return undefined;

  const research: Research = { tendencies: '', details: [], boundary: '' };
  for (const line of lines.slice(start + 1)) {
    if (line.startsWith('#')) break;
    const field = /^- ([^:：]+)[:：]\s*(.+)$/.exec(line);
    if (!field) continue;
    const [, label, value] = field;
    if (label === 'Evidence' || label === '材料') {
      const detail = readEvidence(value);
      if (detail) research.details.push(detail);
    } else if (label === 'Conversation' || label === '对话习惯') {
      research.tendencies = value;
    } else if (label === 'Boundary' || label === '分寸') {
      research.boundary = value;
    }
  }
  if (!research.tendencies || !research.boundary || !research.details.length) {
    throw new PersonaError(`Incomplete research profile for ${personId}.`);
  }
  return research;
}

function readProfileFile(file: string): string {
  try {
    return readFileSync(join(DOCS, file), 'utf8');
  } catch (e) {
    console.error(`${file} could not be read:`, e);
    throw new PersonaError('A persona file could not be read.');
  }
}

export function loadPersona(nameZh: string, personId: string, lang: Lang): Persona {
  const persona = parse(readProfileFile('personas.md')).get(nameZh);
  if (!persona || !persona.voice || !persona.never) throw new PersonaError(`No persona entry for ${nameZh}.`);
  const research = loadResearch(readProfileFile(`personas.${lang}.md`), personId);
  if (!research) return persona;
  return {
    ...persona, tendencies: research.tendencies, details: research.details, researchBoundary: research.boundary,
  };
}
