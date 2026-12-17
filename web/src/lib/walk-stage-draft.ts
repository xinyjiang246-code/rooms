export type WalkStageDraft = Readonly<{ cityId: string; guide: string; question: string }>;
let offered: { ticket: string; draft: WalkStageDraft } | null = null;

// Only the opaque ticket enters the router's history state. The draft exists
// in this JavaScript document, not in a URL, browser storage, or a session log.
// Bind its pickup to the owning city so incidental navigation cannot read it.
export function offerWalkStageDraft(cityId:string, guide:string, question:string):string|null {
  const line=question.trim().slice(0,400);
  if (!line || !cityId || !guide) return null;
  const ticket=globalThis.crypto?.randomUUID?.() ?? `walk-${Date.now()}-${Math.random().toString(36).slice(2)}`;
  offered={ticket,draft:{cityId,guide,question:line}};
  return ticket;
}

export function readWalkStageDraft(ticket:unknown, cityId:string):WalkStageDraft|null {
  return typeof ticket==='string' && offered?.ticket===ticket && offered.draft.cityId===cityId ? offered.draft : null;
}

export function clearWalkStageDraft(ticket:unknown, cityId:string) {
  if (readWalkStageDraft(ticket,cityId)) offered=null;
}
