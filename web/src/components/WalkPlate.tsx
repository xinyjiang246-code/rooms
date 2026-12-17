import { useId, type ReactNode } from 'react';
import type { WalkMotif, WalkStop } from '../lib/city-walk-types';
import type { Era, WalkLang } from '../lib/paris-time-walk';
import { TimeWalkScene } from './TimeWalkScene';

// Original symbolic plates. The objects give the reader something to look
// for; no drawing claims to reproduce the address or a historical artefact.
const ink='#463d35', paper='#f5e6ca', clay='#a96d54', olive='#77806d', night='#4c5661';
type Plate = {accent:string; draw:(past:boolean)=>ReactNode};
const plates: Record<Exclude<WalkMotif,'cafe'>,Plate> = {
  desk:{accent:'#805e50',draw:past=>past ? <>
    <path d="M152 142h296v86H152Z" fill={clay}/><path d="M168 155h264m-237 73v24m209-24v24" fill="none"/>
    <path d="m189 153 104-12 37 27-106 15Zm35 17 57-7m-42 13 46-6" fill={paper}/>
    <path d="M360 148h32m-16 0v-45m-18 0h36l-6-26h-25Z" fill="#deb381"/>
    <path d="M148 23h304v109H148zm11 11h282v88H159z" fill="none"/><path d="M295 35v84m-130-33h268" opacity=".55"/>
  </> : <>
    <path d="M0 166q137-5 266 4t334-7v85H0Z" fill={clay}/><path d="M0 176q137-5 266 4t334-7M51 203h97m65 17h158m2-27h199" opacity=".56"/>
    <path d="m206 166 7-73-25-40m24 50 31-63m85 133 7-83 40-29m-40 53-39-69m69 23 15-26" fill="none" strokeWidth="6"/>
    <path d="M191 59q-25-11-29-34m84 18 15-19m65 53-16-38m62 28 31-21" fill="none" opacity=".65"/>
  </>},
  dancing:{accent:'#8c594d',draw:past=>past ? <>
    <path d="M144 215V86a156 68 0 0 1 312 0v129" fill="none" strokeWidth="6"/>
    <path d="M159 215V93a141 54 0 0 1 282 0v122M160 121h280m-263 12 109 82m139-82-108 82" fill="none" opacity=".7"/>
    <path d="M221 223c2-29 25-43 32-78l24 6-2 31 39-12 9 13-28 22-26 9-23 20zm135-11c9-34 19-43 6-68l15-12 18 27-4 19-5 39z" fill={paper}/>
    <path d="M235 209l30 11m91-16 29 3" opacity=".65"/>
  </> : <>
    <path d="M87 57h132v143H87zm5 50h120m221-63h84v156h-84z" fill="none" opacity=".55"/>
    <path d="M222 202h169v15H222Zm24 0v-70l25-21h80l15 21v70Z" fill="#c7b79f"/>
    <path d="M267 153h78m-62 15h49m-33 15h19" opacity=".55"/><path d="M41 217h517m-488 14h506" fill="none"/>
  </>},
  window:{accent:'#5f7774',draw:past=>past ? <>
    <path d="M120 30h360v190H120Z" fill="#acb4a7"/>
    <path d="M154 45h292v151H154Z" fill="#ddd2ab"/><path d="M249 46v151m101-151v151m-195-76h290" fill="none" strokeWidth="5"/>
    <path d="M117 30q84 27 62 165l-59 25zm365 0q-84 27-62 165l59 25z" fill={clay} opacity=".85"/>
    <path d="m197 222 55-24 72 7 33 20-104 11Z" fill={paper}/><path d="m238 219 68-7m-63 16 76-11" fill="none"/>
  </> : <>
    <path d="M145 43h310v162H145Zm26 18h262v124H171Z" fill="#d4bfa3"/>
    <path d="M169 73h261v106H169Z" fill="#a8a98f"/><path d="M235 74v104m64-104v104m66-104v104" strokeWidth="4"/>
    <path d="M100 199q178-23 400 0l31 28H69Z" fill={olive}/><path d="M69 227h462m-405 15h318m-79 6h132" fill="none" opacity=".68"/>
  </>},
  library:{accent:'#716b4e',draw:past=>past ? <>
    <path d="M112 34h376v182H112Z" fill="#c39f7c"/><path d="M114 99h373m-373 52h373m-373 52h373m-255-168v167m119-167v167" fill="none" strokeWidth="4"/>
    <path d="M134 93V52h21v41m6 0V59h15v34m3 0 11-37 17 5-9 32m67 52v-29h19v29m8 0 11-33 19 7-9 26m62 51v-34h19v34m9 0v-38h21v38m9 0 7-37 19 5-7 31" fill={olive}/>
    <path d="M198 221q53-17 102 5 49-22 102-5v21q-53-16-102 6-49-22-102-6z" fill={paper}/>
  </> : <>
    <path d="M122 91h356v129H122Zm-18 0 196-45 196 45zm36 11h320" fill="#c8b295"/>
    <path d="M164 112h36v88h-36zm236 0h36v88h-36zm-135 89v-59q35-41 70 0v59z" fill={night}/>
    <path d="M105 220h390m-417 16h444m-462 11h480" fill="none"/>
    <path d="M277 153h45m-39 12h33" stroke={paper} opacity=".6"/>
  </>},
  steps:{accent:'#8b624b',draw:past=>past ? <>
    <path d="m127 91 322 25-7 29 10 8-13 75-308-25 3-39 13-16-9-12Z" fill="#dfb786"/>
    <path d="m197 98-7 110m12-100 218 16m-215 60 215 21" opacity=".62" strokeDasharray="4 5"/>
    <path d="m226 147 147 11m-150 1 70 6m-74 7 112 7" fill="none" strokeWidth="3"/>
    <path d="M115 232q146 19 330 1" fill="none" opacity=".4"/>
  </> : <>
    <path d="M129 51h342v169H129Z" fill={night}/><path d="M112 80h376l35 54H77Z" fill={clay}/>
    <path d="M133 91h334l19 31H112Z" fill="#e6c98b"/>
    <path d="M167 108h112m22 0h132" strokeWidth="4" opacity=".65"/>
    <path d="M220 146h64v74h-64zm97 0h64v74h-64z" fill={paper}/>
    <path d="M133 222h334m-368 13h400m-422 11h446" fill="none"/>
  </>},
  lamp:{accent:'#787553',draw:past=>past ? <>
    <path d="M135 200h330v16H135Zm32 16v35m267-35v35" fill={clay} strokeWidth="4"/>
    <path d="M126 184q51-16 107 14m-87-25 90 25m91-11h57m-29 0v-64m-30 1h60l-10-32h-40z" fill={paper}/>
    <path d="M320 131l-72 63h202l-60-63Z" fill="#e5bb72" opacity=".4" stroke="none"/>
    <path d="M137 159V53h126v103Zm4-63h121m-62-40v97" fill="none" opacity=".6"/>
  </> : <>
    <path d="M124 104 304 46l172 58v119H124Z" fill="#a9ae8d"/>
    <path d="M104 109 304 41l191 68m-367-4h343" fill="none" strokeWidth="5"/>
    <path d="M246 219v-70q54-33 108 0v70Z" fill={olive}/>
    <path d="M338 179h-17m-49-18h57m-57 22h27m-27 18h57" fill="none"/>
    <path d="m7 238 590-17m-588 26 585-11m-514-4-12 17m79-17 14 15m202-20 11 18m101-19 18 17"/>
  </>},
};

export function WalkPlate({stop,era,lang}:{stop:WalkStop; era:Era; lang:WalkLang}) {
  const grain=useId();
  if (stop.motif==='cafe') return <TimeWalkScene era={era} lang={lang} />;
  const plate=plates[stop.motif];
  const past=era==='past';
  return <svg className="tw-plate-art" viewBox="0 0 600 280" role="img" aria-label={lang==='zh'
    ? '场景意象：' + (past ? stop.past.heading.zh : stop.now.heading.zh)
    : 'Scene motif: ' + (past ? stop.past.heading.en : stop.now.heading.en)}>
    <defs><pattern id={grain} width="19" height="29" patternUnits="userSpaceOnUse"><path d="M1 13h2m10 9h2M10 5v2m7 7v1M2 26l3-2" stroke={ink} strokeWidth=".65" opacity=".36"/></pattern></defs>
    <rect width="600" height="280" fill={past?'#e6d2ac':'#eee1ca'}/>
    <path d="M10 11h580v258H10zM17 18h566v244H17z" stroke={plate.accent} strokeWidth="1" fill="none" opacity=".47"/>
    <circle cx={past?440:126} cy="90" r="46" fill={plate.accent} opacity=".14"/>
    <g stroke={ink} strokeWidth="2.3" strokeLinejoin="round" strokeLinecap="round">{plate.draw(past)}</g>
    <rect width="600" height="280" fill={'url(#'+grain+')'} pointerEvents="none"/>
  </svg>;
}
