// Real jackets, one file per work, in `public/works`.
//
// These are the actual covers of the editions on the table — the 1942
// Gallimard wrappers, the 1963 Sudamericana board, the Seix Barral prize
// binding. Where a jacket exists the cover shows it and the typeset face in
// `CoverFace` stays as the fallback for everything else in the library.
//
// Provenance, for when one has to be replaced:
//   lear     — Folger Shakespeare Library, updated edition (front only, 1222×2000)
//   catedral — Farrar, Straus and Giroux, 1984 paperback (525×750)
// Both were downloaded as flat scans, resized and re-encoded to keep the
// shelf's payload small; every file here is under ~110 KB.

export const WORK_COVERS: Record<string, string> = {
  'camus-stranger': '/works/camus-stranger.jpg',
  'camus-sisyphus': '/works/camus-sisyphus.jpg',
  'up-cortazar-rayuela': '/works/up-cortazar-rayuela.jpg',
  'up-dossoledades': '/works/up-dossoledades.jpg',
  'up-vargasllosa-ciudadyperros': '/works/up-vargasllosa-ciudadyperros.jpg',
  'up-vargasllosa-catedral': '/works/up-vargasllosa-catedral.jpg',
  'up-lakoff-metaphors': '/works/up-lakoff-metaphors.jpg',
  'up-shakespeare-lear': '/works/up-shakespeare-lear.jpg',
  // Covers drawn for this shelf, not lifted from an edition: 5:7, illustration
  // only, no lettering — the site's own jacket tradition, same as the 人物册.
  'kant-cpracr': '/works/kant-cpracr.jpg',
  'nietzsche-zarathustra': '/works/nietzsche-zarathustra.jpg',
  'nietzsche-genealogy': '/works/nietzsche-genealogy.jpg',
  'foucault-dp': '/works/foucault-dp.jpg',
  'dostoevsky-underground': '/works/dostoevsky-underground.jpg',
  'kafka-meta': '/works/kafka-meta.jpg',
  'woolf-room': '/works/woolf-room.jpg',
  'luxun-madman': '/works/luxun-madman.jpg',
  'luxun-zhaohua': '/works/luxun-zhaohua.jpg',
  'mishima-pavilion': '/works/mishima-pavilion.jpg',
};

export function coverOf(id: string): string | null {
  return WORK_COVERS[id] ?? null;
}