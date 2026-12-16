// A rectangle handed from one component to another when an object changes
// owners — the book leaves the shelf in the air and becomes the book on the
// table. Neither side needs to know how the other is built: the flier reports
// where it is at the moment it lands, and the book that takes over starts from
// exactly there and settles into its place.
//
// This is deliberately a module-level value: the two components live on
// different pages of the tree and their hand-over lasts one frame.

export type Landing = { x: number; y: number; w: number; h: number };

// A hand-over that is never collected must not come back to life later, so it
// expires: the receiving component mounts within a frame or two.
const TTL_MS = 2000;

let pending: (Landing & { at: number }) | null = null;

export function setLanding(el: Element | null): void {
  if (!el) { pending = null; return; }
  const r = el.getBoundingClientRect();
  pending = { x: r.x, y: r.y, w: r.width, h: r.height, at: Date.now() };
}

/** Read the landing rect once; it is cleared as it is taken. */
export function takeLanding(): Landing | null {
  const held = pending;
  pending = null;
  if (!held || Date.now() - held.at > TTL_MS) return null;
  return { x: held.x, y: held.y, w: held.w, h: held.h };
}