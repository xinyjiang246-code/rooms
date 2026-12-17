export type ReadingCursor = { paragraph: number; offset: number };
type Fragment = { i: number; s: number; e: number };
export function leafForCursor(leaves: Fragment[][], cursor: ReadingCursor): number {
  const includes = (p: Fragment) => p.i === cursor.paragraph && (
    cursor.offset >= p.s && (cursor.offset < p.e || p.s === p.e)
  );
  const found = leaves.findIndex(leaf => leaf.some(includes));
  if (found !== -1) return found;
  return Math.max(0, leaves.findIndex(leaf => leaf.some(p => p.i === cursor.paragraph)));
}
