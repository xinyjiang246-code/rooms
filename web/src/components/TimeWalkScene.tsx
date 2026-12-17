import { useId } from 'react';

export function TimeWalkScene({ era, lang }: { era: 'now' | 'past'; lang: 'zh' | 'en' }) {
  const id = useId();
  const past = era === 'past';
  const ink = '#44382f';
  const wine = '#824f49';
  const olive = '#6b7058';
  const ochre = '#c09868';
  const title = lang === 'zh'
    ? (past ? '旧时室内插画：炉边的一张小桌' : '当代街角插画：咖啡馆门窗与街边小桌')
    : (past ? 'Illustrated interior from the past: a small table by the stove' : 'Illustrated present-day corner: a café door, window and sidewalk table');

  return (
    <svg viewBox="0 0 600 280" role="img" aria-labelledby={id + '-title'} style={{ display: 'block', width: '100%', height: 'auto' }}>
      <title id={id + '-title'}>{title}</title>
      <defs>
        <pattern id={id + '-grain'} width="17" height="19" patternUnits="userSpaceOnUse">
          <path d="M1 4h2m9 10h1M7 1v1m8 5h1M4 15v1m3-7h2" stroke={ink} strokeWidth=".7" opacity=".25" />
        </pattern>
        <pattern id={id + '-hatch'} width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(26)">
          <path d="M0 0v5" stroke={ink} strokeWidth=".7" opacity=".22" />
        </pattern>
      </defs>
      <rect width="600" height="280" fill="#e8d4ad" />
      {past ? (
        <g stroke={ink} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
          <path d="M0 204L253 171l347 30v79H0Z" fill="#ae8e70" />
          <path d="M0 204L253 171l347 30M30 279l223-108m-84 108 84-108m62 108-62-108m226 108L253 171M14 240l239-46 326 46" fill="none" opacity=".55" />
          <path d="M253 1v169M0 147l253-25 347 20M0 153l253-25 347 20" fill="none" opacity=".4" />
          <path d="M56 33l122-7-1 107-120 11Z" fill={olive} />
          <path d="M65 41l104-6v89l-102 11Z" fill="#a3a088" />
          <path d="M65 45l103-8v25L65 73Z" fill="#e4c9a0" />
          <path d="M118 39v90m-51-42 101-8" fill="none" />
          <path d="M425 0v31h49v89h-18V47h-48V0" fill={ink} />
          <path d="M412 128q0-12 12-14h77q16 4 16 15l-3 66-101 1Z" fill="#625649" />
          <path d="M427 141h73l-2 34h-70Z" fill={ink} />
          <path d="M435 168q8-4 15-20 5 11 9 12 3-2 9-11 4 11 17 16l-4 5Z" fill="#db9a5e" stroke="none" />
          <path d="M420 199l-6 22m94-24 8 20M492 156h12" fill="none" strokeWidth="4" />
          <path d="M244 209l-14 46m116-47 10 46m-63-53-1 33" fill="none" strokeWidth="5" />
          <path d="M222 196q53-26 111-16 29 4 38 18-16 16-75 18-51 0-74-14Z" fill={ochre} />
          <path d="M232 201q55 18 128-3M274 191l-6-18 23-1-4 20Zm17-14q15-3 10 5-3 5-13 3" fill="none" />
          <path d="M313 192l18-9 20 6-19 9Z" fill="#e9d4a7" />
          <path d="M95 181q18-13 40-3l-2 49-27 5Zm12 49-5 29m28-36 9 29m-36-37 28-6" fill="none" stroke={wine} strokeWidth="4" />
        </g>
      ) : (
        <g stroke={ink} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
          <path d="M0 200l350-7 250 39v48H0Z" fill="#b9a28b" />
          <path d="M0 235l352-16 248 40M0 239l352-16 248 40m-530 17 93-54m82 54 28-55m129 55-46-55m158 55-79-41" fill="none" opacity=".6" />
          <path d="M82 37l278-18 166 58-1 135-165-15-278 15Z" fill="#cfaa83" />
          <path d="M360 19v178l165 15 1-135Z" fill="#bc9778" />
          <path d="M367 89l156 38v85l-163-16Z" fill={'url(#' + id + '-hatch)'} stroke="none" />
          <path d="M112 102l218-9-2 103-215 9Z" fill={olive} />
          <path d="M124 114l123-4v71l-123 7Z" fill="#9b9e85" />
          <path d="M256 109l62-3-1 86-61 3Z" fill="#453d36" />
          <path d="M266 118l41-2v46l-41 3Z" fill="#9b9e85" />
          <path d="M172 112v74m-47-36 121-6m22 34 6-1" fill="none" />
          <path d="M101 83l223-14 22 32-252 13Z" fill={wine} />
          <path d="M102 105l240-11m-211-11-17 21m45-24-10 23m42-26-6 24m41-26 1 24m37-27 7 25m34-27 13 25" stroke="#d4ad87" fill="none" opacity=".8" />
          <path d="M388 104l79 22-1 54-77-13Z" fill={olive} />
          <path d="M398 117l59 16v33l-59-12Z" fill="#8e927c" />
          <path d="M428 125v35m-29-23 58 16" fill="none" />
          <path d="M355 213l-8 35m64-29 10 33m-38-38 1 47" fill="none" strokeWidth="4" />
          <path d="M337 216q32-17 77-9l14 9q-27 15-78 9Z" fill={ochre} />
          <path d="M369 213l-3-10 13 1-2 9m2-8q9-3 7 2-1 4-8 3" fill="none" />
          <path d="M455 221l23 3 5 20-23-2Zm5 22-6 16m26-16 6 16m-31-37-6-24 23 1 6 24" fill="none" stroke={wine} strokeWidth="3" />
          <path d="M34 216V92m-9 0h18l-3-15h-12Zm2 127h15" fill="none" />
          <path d="M22 232l20-2m490 18 20 3M48 253l26-4m487 21 21 3m-434-27 13-3" fill="none" opacity=".45" />
        </g>
      )}
      <rect width="600" height="280" fill={'url(#' + id + '-grain)'} pointerEvents="none" />
      <path d="M1 1h598v278H1Z" fill="none" stroke={ink} opacity=".3" />
    </svg>
  );
}
