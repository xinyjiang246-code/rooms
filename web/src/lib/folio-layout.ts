/** Arrange adjacent real leaves; a last single page is not padded. */
export function folioOpenings<T>(leaves: readonly T[], narrow:boolean):T[][] {
  const width=narrow?1:2;
  const openings:T[][]=[];
  for(let i=0;i<leaves.length;i+=width) openings.push(leaves.slice(i,i+width));
  return openings;
}
