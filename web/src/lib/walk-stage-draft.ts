import type { Guide } from './paris-time-walk';

export type WalkStageDraft = Readonly<{ guide: Guide; question: string }>;
let offered: { ticket: string; draft: WalkStageDraft } | null = null;

// Only the opaque ticket enters the router's history state. The draft exists
// in this JavaScript document, not in a URL, browser storage, or a session log.
export function offerWalkStageDraft(guide: Guide, question: string): string | null {
  const line=question.trim().slice(0,400);
  if (!line) return null;
  const ticket=globalThis.crypto?.randomUUID?.() ?? `walk-${Date.now()}-${Math.random().toString(36).slice(2)}`;
  offered={ticket,draft:{guide,question:line}};
  return ticket;
}

export function readWalkStageDraft(ticket: unknown): WalkStageDraft | null {
  return typeof ticket==='string' && offered?.ticket===ticket ? offered.draft : null;
}

export function clearWalkStageDraft(ticket: unknown) {
  if (typeof ticket==='string'&&offered?.ticket===ticket) offered=null;
}
