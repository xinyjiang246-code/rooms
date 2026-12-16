// The cover is a printed cover, not a picture.
//
// Each of these books has a first edition that is essentially a piece of
// typesetting: a paper label pasted on cloth, a rule or two, the author in
// small caps, the title in a display serif, a colophon at the foot. That is the
// tradition these faces follow — Gallimard's Blanche series, Sudamericana's
// chalked Rayuela, Seix Barral's Biblioteca Breve, the University of Chicago
// Press. No vignettes competing with the title, no pictograms at 20 px.
//
// Everything is sized in `em` off a single font-size set by the cover height,
// so one stylesheet works from a 150 px shelf cover to the 300 px reading view.

type CoverBook = {
  id: string;
  photo?: string | null;
  title: string;
  byline: string;
  year?: number | null;
  zh: boolean;
};

/** Headline size in em, tuned by how many characters have to fit one measure. */
function titleEm(title: string, zh: boolean) {
  const n = title.length;
  if (zh) return n <= 4 ? 1.95 : n <= 6 ? 1.55 : n <= 9 ? 1.22 : 1.05;
  return n <= 9 ? 1.6 : n <= 14 ? 1.28 : n <= 22 ? 1.06 : 0.92;
}

export function CoverFace({ book }: { book: CoverBook }) {
  const { id, title, byline, year, zh, photo } = book;
  if (photo) return <span className="cover-set cf cf--photo">
    <img src={photo} alt="" draggable={false} decoding="async"/>
  </span>;
  const cls = 'cover-set cf' + (zh ? ' is-zh' : '');
  const t = { fontSize: `${titleEm(title, zh)}em` };

  /** A paper label on cloth: the shared structure of every printed cover here. */
  const label = (extra: string, body: React.ReactNode) => (
    <span className={`${cls} cf--paper ${extra}`}>
      <span className="cf-label">{body}</span>
    </span>
  );

  switch (id) {
    // Gallimard, Blanche, 1942: cream label, black rule with a red one inside
    // it, the title in red, the nrf monogram in the middle of the air.
    case 'camus-stranger':
      return label('cf--gallimard cf--stranger', <>
        <span className="cf-author">{byline}</span>
        <span className="cf-title" style={t}>{title}</span>
        <span className="cf-sub">{zh ? '小说' : 'roman'}</span>
        <span className="cf-foot">
          <span className="cf-mark">nrf</span>
          <span className="cf-press">GALLIMARD</span>
        </span>
      </>);

    // Same house, same series furniture; the essay carries a tiny engraved
    // vignette of the man and the stone, about a sixth of the label wide.
    case 'camus-sisyphus':
      return label('cf--gallimard cf--sisyphus', <>
        <span className="cf-title" style={t}>{title}</span>
        <span className="cf-author cf-author--under">{zh ? '阿尔贝·加缪' : 'par Albert Camus'}</span>
        <span className="cf-sub">{zh ? '论荒诞' : 'essai sur l’absurde'}</span>
        <span className="cf-series">{zh ? '随笔 · 第十二种' : 'LES ESSAIS XII'}</span>
        <span className="cf-foot">
          <span className="cf-mark">nrf</span>
          <span className="cf-press">GALLIMARD</span>
        </span>
      </>);

    // Sudamericana, 1963: no label at all. Black board, a hopscotch grid in
    // chalk, the title stencilled across the middle in yellow.
    case 'up-cortazar-rayuela':
      return <span className={`${cls} cf--rayuela`}>
        <svg className="cf-chalk" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
            <rect x="40" y="15" width="20" height="17" strokeWidth="0.7" />
            <rect x="28" y="32" width="20" height="18" strokeWidth="0.7" />
            <rect x="52" y="32" width="20" height="18" strokeWidth="0.7" />
            <rect x="40" y="66" width="20" height="16" strokeWidth="0.7" />
            <rect x="28" y="82" width="20" height="14" strokeWidth="0.7" />
            <rect x="52" y="82" width="20" height="14" strokeWidth="0.7" />
          </g>
        </svg>
        <span className="cf-author cf-author--chalk">{byline}</span>
        <span className="cf-title cf-title--stencil" style={t}>{title}</span>
        <span className="cf-press cf-press--chalk">EDITORIAL SUDAMERICANA</span>
      </span>;

    // Biblioteca Breve: cream label, the byline set as two lines, and the
    // series rule the house used under every title.
    case 'up-dossoledades':
      return label('cf--breve', <>
        <span className="cf-author cf-author--stacked">{byline}</span>
        <span className="cf-title" style={t}>{title}</span>
        <span className="cf-foot">
          <span className="cf-hair" aria-hidden="true" />
          <span className="cf-press">BIBLIOTECA BREVE</span>
        </span>
      </>);

    // Seix Barral, 1963: the prize band across the foot is the whole design —
    // three lines of caps, one small word, and a blue strip.
    case 'up-vargasllosa-ciudadyperros':
      return label('cf--breve cf--prize', <>
        <span className="cf-author">{byline}</span>
        <span className="cf-title cf-title--caps" style={t}>{title}</span>
        <span className="cf-sub cf-sub--left">{zh ? '长篇小说' : 'NOVELA'}</span>
        <span className="cf-band">{zh ? '1962 年简明丛书奖' : 'PREMIO BIBLIOTECA BREVE 1962'}</span>
      </>);

    // Seix Barral, 1969: a dark board with the title boxed between rules, the
    // way the Faber jacket sets it.
    case 'up-vargasllosa-catedral':
      return <span className={`${cls} cf--dark`}>
        <span className="cf-author">{byline}</span>
        <span className="cf-box">
          <span className="cf-title" style={t}>{title}</span>
        </span>
        <span className="cf-press">SEIX BARRAL</span>
      </span>;

    // Chicago, 1980: a plain academic jacket — one rule, the two authors, the
    // press at the foot.
    case 'up-lakoff-metaphors':
      return label('cf--academic', <>
        <span className="cf-title" style={t}>{title}</span>
        <span className="cf-author cf-author--under">{byline}</span>
        <span className="cf-foot">
          <span className="cf-hair" aria-hidden="true" />
          <span className="cf-press">THE UNIVERSITY OF CHICAGO PRESS</span>
        </span>
      </>);

    // Folger: cream, a red rule frame, the play's name in the largest type on
    // the shelf.
    case 'up-shakespeare-lear':
      return label('cf--folger', <>
        <span className="cf-author">{byline}</span>
        <span className="cf-title" style={t}>{title}</span>
        <span className="cf-foot">
          <span className="cf-series">{zh ? '福尔杰莎士比亚图书馆' : 'THE FOLGER SHAKESPEARE LIBRARY'}</span>
          <span className="cf-press">{year || ''}</span>
        </span>
      </>);

    // Anything else: the plain printed label, author above, colophon below.
    default:
      return label('cf--plain', <>
        <span className="cf-author">{byline}</span>
        <span className="cf-title" style={t}>{title}</span>
        <span className="cf-press">{year || ''}</span>
      </>);
  }
}