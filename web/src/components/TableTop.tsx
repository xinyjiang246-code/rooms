// The book and the seats use this same 1000 × 540 coordinate system.
// Objects are separate groups so the paper, wood and brass share one light.
const outline = 'M237 168H763Q781 168 787 183L875 403Q883 425 856 425H144Q117 425 125 403L213 183Q219 168 237 168Z';
function Wood() {
  return <>
    <g mask="url(#desk-crop)">
      {[false,true].map(right => <g key={String(right)} transform={right ? 'translate(1000) scale(-1 1)' : ''}>
        <path d="M164 392H222L216 676H170Z" fill="url(#desk-leg)"/>
        <path d="M204 403L222 392 216 676 201 676Z" fill="#482216" opacity=".43"/>
        <path d="M169 410L174 670" stroke="#ffc789" strokeWidth="2" opacity=".4"/>
        <path d="M206 404L204 672" stroke="#3c1707" strokeWidth="2.4" opacity=".5"/>
        <path d="M164 407H222V420L164 428Z" fill="#2f1206" opacity=".22"/>
        <path d="M164 407H222V466L165 447Z" fill="#36160b" opacity=".14"/>
      </g>)}
    </g>
    <path d="M168 393H832V437H168Z" fill="url(#desk-apron)"/>
    <path d="M175 432H825" stroke="#e5a466" opacity=".47" strokeWidth="2"/>
    <path d="M168 393H832V410H168Z" fill="#4a1f0c" opacity=".22"/>
    <path d="M186 393L172 676H170L164 393Z" fill="#3d1a0a" opacity=".2"/>
    <path d="M123 371H877V396Q877 406 862 406H138Q123 406 123 396Z" fill="url(#desk-edge)"/>
    <path d="M127 396Q131 400 144 400H856Q869 400 873 396" fill="none" stroke="#ecad65" opacity=".48" strokeWidth="2"/>
    <g transform="translate(0 168) scale(1 .84) translate(0 -168)">
      <path d={outline} fill="url(#desk-maple)" stroke="#a85d32" strokeWidth="2"/>
      <g clipPath="url(#desk-clip)">
        {/* Grain crowds toward the far edge, the way a table seen at a low
            angle compresses what is farther away, and the swing of each line
            grows as it comes toward you. */}
        {Array.from({length: 54}, (_, i) => {
          const t = i / 53;
          const y = 168 + 254 * Math.pow(t, 1.26);
          const bow = 4 + 15 * t;
          const tone = .5 + .5 * Math.cos(i*.63 + 1.1);
          return <path key={i}
            d={`M${94 + 26*Math.sin(i*.8)} ${y} C${500 + 190*Math.cos(i*.21 + .6)} ${y + bow*Math.sin(i*1.6)} ${500 - 170*Math.cos(i*.17)} ${y - bow*Math.cos(i*1.3)} ${906 - 22*Math.cos(i*.5)} ${y + bow*.2}`}
            stroke={i % 4 === 0 ? '#ffd79a' : '#8d3f16'}
            opacity={.05 + .07*tone} strokeWidth={i % 5 === 0 ? 2.2 : 1.1} fill="none"/>;
        })}
        {/* two knots, off to the sides so they never sit under the book */}
        <g fill="none" stroke="#7c3512">
          <ellipse cx="286" cy="318" rx="30" ry="7.5" opacity=".3" strokeWidth="1.3"/>
          <ellipse cx="288" cy="318" rx="17" ry="4.4" opacity=".36" strokeWidth="1.1"/>
          <ellipse cx="272" cy="316" rx="7" ry="2.2" opacity=".4" strokeWidth="2"/>
          <ellipse cx="706" cy="250" rx="22" ry="5.6" opacity=".26" strokeWidth="1.2"/>
          <ellipse cx="708" cy="250" rx="10" ry="2.6" opacity=".3" strokeWidth="1"/>
        </g>
        <rect x="100" y="160" width="800" height="270" fill="url(#desk-sides)"/>
        <rect x="100" y="160" width="800" height="270" fill="url(#desk-vign)"/>
        <path d="M150 372H430L404 396H178Z" fill="#ffe0ab" opacity=".12"/>
        <ellipse cx="470" cy="250" rx="250" ry="60" fill="url(#desk-sheen)" opacity=".5"/>
        <path d="M241 178H759Q772 178 777 190L858 399Q862 412 845 412H155Q138 412 142 399L223 190Q228 178 241 178Z"
          fill="none" stroke="#793b19" strokeWidth="1.7" opacity=".43"/>
        <path d="M241 181H759Q770 181 774 191L854 399Q858 409 843 409H157Q142 409 146 399L226 191Q230 181 241 181Z"
          fill="none" stroke="#ffe4a0" strokeWidth="2" opacity=".65"/>
        <path d="M142 425H858" stroke="#ffda92" strokeWidth="6"/>
        <ellipse cx="338" cy="275" rx="335" ry="180" fill="url(#desk-glow)" className="lamp-light"/>
        <rect x="120" y="165" width="760" height="270" filter="url(#desk-tooth)" opacity=".12"/>
      </g>
    </g>
  </>;
}

function Lamp() {
  return <g>
    <ellipse cx="298" cy="246" rx="72" ry="21" fill="#532512" filter="url(#desk-soft)" opacity=".44"/>
    <ellipse cx="282" cy="236" rx="56" ry="20" fill="#4d2817"/>
    <ellipse cx="282" cy="232" rx="56" ry="20" fill="url(#brass-hi)"/>
    <ellipse cx="282" cy="229" rx="49" ry="17" fill="#5e3d22"/>
    <ellipse cx="282" cy="226" rx="46" ry="16" fill="url(#desk-brass)"/>
    <ellipse cx="282" cy="225" rx="30" ry="9" fill="#ffe7ad" opacity=".22"/>
    <path d="M252 227Q273 216 273 201H291Q291 216 312 227Q284 239 252 227" fill="url(#brass-hi)"/>
    <path d="M275 157H289V209Q282 214 275 209Z" fill="url(#desk-brass)"/>
    <path d="M277.4 160V206" stroke="#ffeec4" strokeWidth="1.5" opacity=".6"/>
    <path d="M288 161V204" stroke="#5b3413" strokeWidth="1.4" opacity=".45"/>
    {/* the arm: two passes of the same arc, the dark one behind for depth */}
    <path d="M205 118Q205 170 282 170T359 118" stroke="#603719" strokeWidth="10" fill="none"/>
    <path d="M203 118Q203 167 281 167T357 118" stroke="url(#desk-brass)" strokeWidth="5" fill="none"/>
    <path d="M212 122Q214 158 282 158" stroke="#ffeec6" strokeWidth="1.6" fill="none" opacity=".45"/>
    {[162,174,199,207].map(y=><rect key={y} x="270" y={y} width="24" height="6" rx="3" fill="url(#desk-brass)"/>)}
    {/* The pull chain is the switch: the bead is what you click, and it drops
        when the lamp is off, the way a pulled chain does. */}
    <g className="lamp-cord">
      {[129,139,149,159,169,179,188].map(y =>
        <ellipse key={y} cx="218" cy={y} rx="1.7" ry="2.5" fill="#7a4a20" opacity=".9"/>)}
    </g>
    <circle className="lamp-chain" cx="218" cy="197" r="5" fill="url(#brass-hi)"/>
    <circle cx="216.6" cy="195.4" r="1.6" fill="#fff0c2" opacity=".8"/>
    <rect x="197" y="104" width="170" height="16" rx="6" fill="url(#desk-brass)"/>
    <rect x="200" y="106.6" width="164" height="3.4" rx="1.7" fill="#fff2c6" opacity=".4"/>
    <path d="M208 131V101Q210 71 238 70H326Q354 71 356 101V131Z" fill="url(#desk-glass)" stroke="#0b2d26" strokeWidth="2"/>
    {/* the glass is thick: an inner arch of lighter glass, then one wet highlight */}
    <path d="M217 124V101Q219 78 240 77H324Q347 78 347 101V124" fill="none" stroke="#7ed0a8" strokeWidth="2" opacity=".26"/>
    <path d="M330 78Q348 83 348 109V124L342 124Q346 90 330 78" fill="#8fc79b" opacity=".3"/>
    <path className="lamp-dark" d="M208 131V101Q210 71 238 70H326Q354 71 356 101V131Z" fill="#16302b"/>
    <path d="M217 124V101Q219 78 240 77H324Q347 78 347 101V124" fill="none" stroke="#cfeada" strokeWidth="2" opacity=".14"/>
    <path d="M221 120V100Q223 81 243 80H300" fill="none" stroke="#e9ffe4" strokeWidth="3" opacity=".26" strokeLinecap="round"/>
    {/* brass lip: one dark pass for the shadow it casts, one brass pass, one lit edge */}
    <ellipse cx="282" cy="130.6" rx="74" ry="7" fill="#4a2c0c"/>
    <ellipse cx="282" cy="128.6" rx="73" ry="5" fill="#b07c33"/>
    <path d="M211 128.4Q282 135.6 353 128.4" stroke="#ffe9b0" strokeWidth="1.7" fill="none" opacity=".9"/>
    <ellipse className="lamp-light" cx="282" cy="133" rx="64" ry="4" fill="#fff2bc" opacity=".7"/>
    <ellipse className="lamp-bulb-off" cx="282" cy="132" rx="54" ry="5" fill="#5a452c"/>
  </g>;
}

function Coffee() {
  return <g transform="translate(230 320) scale(.80)">
    <ellipse cx="16" cy="17" rx="72" ry="33" fill="#6b3618" opacity=".46" filter="url(#desk-soft)"/>
    {/* saucer: a rim, a well, and a little teal band running round it */}
    <ellipse cy="6" rx="66" ry="37" fill="#c99c66"/>
    <ellipse cy="3" rx="66" ry="37" fill="url(#desk-china)" stroke="#e6d0a6" strokeWidth="1.4"/>
    <ellipse cy="3.4" rx="49" ry="25.6" fill="none" stroke="#2f6357" strokeWidth="2.2" opacity=".8"/>
    <ellipse cy="3" rx="44" ry="22" fill="#f3e2c0" opacity=".5"/>
    <ellipse cy="4" rx="34" ry="16" fill="#d9c19b" opacity=".45"/>
    {/* the ring the cup leaves on the china when it is picked up */}
    <ellipse className="cup-ring" cy="4" rx="39" ry="18" fill="none" stroke="#8a4d21" strokeWidth="2.4"/>
    {/* the shadow the cup drops on the china once it is off it: without this
        a lifted cup reads as pasted over the saucer, not held above it */}
    <ellipse className="cup-shadow" cx="1" cy="11" rx="32" ry="9" fill="#5a2d12" opacity=".5" filter="url(#desk-soft)"/>
    {/* everything that comes off the saucer: the cup, the coffee in it, the steam */}
    <g className="cup-lift">
      {/* cup */}
      <path d="M-40 -44Q-40 13 0 13T40 -44" fill="url(#desk-china)"/>
      <path d="M-40 -44Q-40 13 0 13T40 -44" fill="url(#cup-shade)"/>
      {/* the foot ring. It sits inside the saucer well while the cup rests and
          is the thing that tells you the cup is off the china once it lifts */}
      <ellipse cx="0" cy="8.6" rx="28" ry="6.4" fill="#efdab2"/>
      <path d="M-28 8.6Q-27 13.4 0 13.4T28 8.6" fill="#dcc199"/>
      <ellipse cx="0" cy="8.4" rx="21" ry="4.4" fill="#c8a97b" opacity=".55"/>
      <path d="M-39 -34Q-1 8 39 -34" stroke="#2b6154" strokeWidth="3.6" fill="none" opacity=".85"/>
      {/* handle, drawn as a ring so it keeps a lit edge and an inner shadow */}
      <path d="M-33 -35C-73 -51 -67 -8 -25 -12" stroke="#f3e0bb" strokeWidth="13" fill="none"/>
      <path d="M-33 -35C-73 -51 -67 -8 -25 -12" stroke="#fffdf0" strokeWidth="7.5" fill="none"/>
      <path d="M-31 -37C-61 -48 -57 -16 -27 -16" stroke="#b08a5c" strokeWidth="1.8" fill="none" opacity=".55"/>
      {/* the coffee itself: dark, a ring of crema, one wet highlight. The
          surface sits lower once a mouthful is gone, so the pool shrinks
          toward the bottom of the cup and the crema thins out. */}
      <g className="cup-liquid">
        <ellipse cy="-44" rx="41" ry="25" fill="#fff8e3"/>
        <ellipse cy="-44" rx="36.5" ry="21.6" fill="#d9bb93"/>
        <ellipse cy="-43.4" rx="35" ry="20" fill="#3f2016"/>
        <ellipse cy="-42.6" rx="28" ry="15" fill="#5c2f1c"/>
        <path d="M-25 -48Q-11 -56 5 -52Q-13 -52.5 -24 -42Z" fill="#a9734a" opacity=".5"/>
        <path d="M9 -50.4Q21 -49.6 25.6 -43.4Q15.6 -46.6 8.4 -46.2Z" fill="#f6e0b8" opacity=".45"/>
        <ellipse cy="-44" rx="41" ry="25" fill="none" stroke="#b98f5e" strokeWidth="1.1" opacity=".5"/>
      </g>
      <g fill="none" stroke="#fff8e7" strokeWidth="4" strokeLinecap="round" className="cup-steam">
        <path d="M-7 -69c-14 -17 12 -20 0 -37"/><path d="M6 -69c-9 -11 9 -16 7 -27"/>
      </g>
    </g>
    <g transform="translate(52 10) rotate(29)">
      <ellipse cy="1" rx="70" ry="17" fill="#6b3618" opacity=".28" filter="url(#desk-soft)"/>
      <rect x="-4" y="-25" width="8" height="67" rx="4" fill="url(#desk-brass)"/>
      <rect x="-2.4" y="-21" width="1.8" height="58" rx="1" fill="#ffeec2" opacity=".55"/>
      <ellipse cy="-30" rx="9" ry="14" fill="url(#brass-hi)" stroke="#8a531f" strokeWidth="1.5"/>
      <ellipse cy="-31" rx="5.4" ry="9" fill="#ffedc0" opacity=".5"/>
    </g>
  </g>;
}

function Stack() {
  return <g transform="translate(724 220) scale(.79)">
    <ellipse cx="10" cy="19" rx="77" ry="27" fill="#5e311b" opacity=".58" filter="url(#desk-soft)"/>
    {['#224949','#f1c475','#9e3826'].map((color, i) =>
      <g key={color} transform={`translate(0 ${-i*21}) rotate(${[6, -4, 3][i]})`}>
        <path d="M-70 4H40L76 -46V-24L40 26H-70Q-80 14 -70 4" fill={color}/>
        <path d="M-70 4H40L76 -46V-24L40 26H-70Q-80 14 -70 4" fill="#231209" opacity=".22"/>
        <path d="M40 8L74 -40V-27L40 22" fill="#f5ddae"/>
        <path d="M40 15L74 -33" stroke="#bb946b" strokeWidth="1.5"/>
        <path d="M-70 4L-35 -46H76L40 4Z" fill={color}/>
        <path d="M-70 5H40" stroke="#ffe6ab" opacity=".52" strokeWidth="2"/>
        <path d="M-63 6V24M-58 6V24M29 6V24M33 6V24M-38 15H8" stroke="#f8d58f" opacity=".83" strokeWidth="2"/>
        {/* the page block, seen edge-on: a few striations keep it from reading as one slab */}
        {[9,12,15,18,21].map(y => <path key={y} d={`M-56 ${y}H30`} stroke="#e6cf9d" strokeWidth=".8" opacity=".55"/>)}
        {i===2 && <path d="M-55 -1L-28 -40H61L34 -1ZM-20 -27H37M-17 -20H25" fill="none" stroke="#e6ae65" strokeWidth="2"/>}
      </g>)}
  </g>;
}

function Stationery({ writes }: { writes: number }) {
  return <g transform="translate(754 318) rotate(-9) scale(.78)">
    <rect x="-60" y="-33" width="140" height="96" rx="3" fill="#61351e" opacity=".52" filter="url(#desk-soft)"/>
    <path d="M-52 -60L68 -46 66 55 -66 45Z" fill="#e9c699" stroke="#ac7d51"/>
    <path d="M-58 -52H57L75 45H-62Z" fill="#ffefd0"/>
    <path d="M-43 -36h79M-43 -19h84M-43 -2h87M-43 15h89" stroke="#c2b595" strokeWidth="1.5"/>
    <path d="M-43 -38q16 -13 10 -3t20 -6q-20 15 9 6t9 -1l18 -5M-40 -21q14 -13 9 -5t20 -4q-8 13 19 0M-41 -5q23 -13 16 -5t17 -2" stroke="#635643" strokeWidth="2" fill="none"/>
    {/* the line the pen leaves, drawn on in one stroke the moment you reach
        for the note instead of appearing with the rest of the page */}
    {writes > 0 && <path key={`ink-${writes}`} className="note-ink"
      d="M-45 28q14 -10 9 -3t18 -4q-10 10 11 3t9 -2" stroke="#5b4c3a" strokeWidth="2" fill="none" strokeLinecap="round"/>}
    <g className={'note-pen' + (writes > 0 ? ' writing' : '')} key={`pen-${writes}`}>
    <g transform="translate(25 7) rotate(-31)">
      <rect x="-69" y="2" width="138" height="13" rx="6" fill="#5a3320" opacity=".32"/>
      <rect x="-44" y="-7" width="116" height="14" rx="7" fill="#172f30"/>
      <rect x="-42" y="-5.4" width="112" height="4.4" rx="2.2" fill="#335451" opacity=".85"/>
      <rect x="16" y="-7.4" width="8" height="14.8" rx="3" fill="url(#desk-brass)"/>
      <path d="M44 -6.4H61" stroke="#cbb27c" strokeWidth="3.2" strokeLinecap="round"/>
      <path d="M44 -6.4H61" stroke="#f3e2b4" strokeWidth="1.2" strokeLinecap="round" opacity=".7"/>
      <path d="M-66 0L-43 -7V7Z" fill="#e5b75d" stroke="#976124"/>
      <path d="M-64 -1.4L-46 -6V6" fill="#ffeec2" opacity=".5"/>
      <path d="M-66 0H-54" stroke="#3b281c" strokeWidth="1.8"/>
      <path d="M-38 -7V7" stroke="#e9b553" strokeWidth="2.6"/>
      <path d="M66 -6V6" stroke="#e9b553" strokeWidth="2.6"/>
    </g>
    </g>
  </g>;
}

export function TableTop({ writes = 0 }: { writes?: number }) {
  return <svg className="salon-art" viewBox="0 0 1000 540" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="desk-fade" x2="0" y2="1">
        <stop stopColor="white"/><stop offset=".66" stopColor="white" stopOpacity=".98"/>
        <stop offset="1" stopColor="white" stopOpacity="0"/>
      </linearGradient>
      <mask id="desk-crop" maskUnits="userSpaceOnUse" x="0" y="390" width="1000" height="270">
        <rect y="390" width="1000" height="225" fill="url(#desk-fade)"/>
      </mask>
      <clipPath id="desk-clip"><path d={outline}/></clipPath>
      <filter id="desk-soft" x="-50%" y="-100%" width="200%" height="300%"><feGaussianBlur stdDeviation="6"/></filter>
      <filter id="desk-haze" x="-50%" y="-200%" width="200%" height="500%"><feGaussianBlur stdDeviation="16"/></filter>
      <filter id="desk-tooth"><feTurbulence type="fractalNoise" baseFrequency=".35 .68" numOctaves="3" stitchTiles="stitch"/></filter>
      <linearGradient id="desk-maple" x2=".3" y2="1">
        <stop stopColor="#ce8246"/><stop offset=".42" stopColor="#e5a760"/><stop offset="1" stopColor="#ca7841"/>
      </linearGradient>
      <linearGradient id="desk-edge" x2="0" y2="1">
        <stop stopColor="#d79659"/><stop offset=".45" stopColor="#9d5129"/><stop offset="1" stopColor="#77371e"/>
      </linearGradient>
      <linearGradient id="desk-leg">
        <stop stopColor="#bd784b"/><stop offset=".58" stopColor="#a45932"/><stop offset="1" stopColor="#66351e"/>
      </linearGradient>
      <linearGradient id="desk-brass">
        <stop stopColor="#865022"/><stop offset=".21" stopColor="#edba64"/><stop offset=".35" stopColor="#ffe7a6"/>
        <stop offset=".58" stopColor="#cc873b"/><stop offset=".86" stopColor="#774318"/><stop offset="1" stopColor="#eabd65"/>
      </linearGradient>
      <linearGradient id="desk-glass" x2=".06" y2="1">
        <stop stopColor="#0c352b"/><stop offset=".3" stopColor="#1e5c46"/><stop offset=".58" stopColor="#2f7a58"/>
        <stop offset=".8" stopColor="#699f5f"/><stop offset=".93" stopColor="#c3c26c"/><stop offset="1" stopColor="#efe0a2"/>
      </linearGradient>
      <linearGradient id="desk-china" x2=".9" y2=".5">
        <stop stopColor="#f9dfac"/><stop offset=".4" stopColor="#fffdf0"/><stop offset=".75" stopColor="#f1dbac"/><stop offset="1" stopColor="#cfa16d"/>
      </linearGradient>
      <radialGradient id="desk-glow"><stop stopColor="#ffec96" stopOpacity=".84"/><stop offset="1" stopColor="#ffdb86" stopOpacity="0"/></radialGradient>
      <linearGradient id="desk-sides" x2="1" y2=".08">
        <stop stopColor="#4a2109" stopOpacity=".32"/>
        <stop offset=".13" stopColor="#4a2109" stopOpacity="0"/>
        <stop offset=".87" stopColor="#4a2109" stopOpacity="0"/>
        <stop offset="1" stopColor="#4a2109" stopOpacity=".36"/>
      </linearGradient>
      <linearGradient id="desk-vign" x2="0" y2="1">
        <stop stopColor="#3b1a08" stopOpacity=".18"/>
        <stop offset=".4" stopColor="#3b1a08" stopOpacity="0"/>
      </linearGradient>
      <linearGradient id="cup-shade" x2="1" y2=".18">
        <stop stopColor="#6d3f21" stopOpacity=".5"/>
        <stop offset=".3" stopColor="#6d3f21" stopOpacity="0"/>
        <stop offset=".82" stopColor="#fff6dc" stopOpacity=".3"/>
        <stop offset="1" stopColor="#b98f5e" stopOpacity=".3"/>
      </linearGradient>
      <linearGradient id="desk-apron" x2="0" y2="1">
        <stop stopColor="#a25a2d"/><stop offset=".35" stopColor="#7c3d1c"/><stop offset="1" stopColor="#57280f"/>
      </linearGradient>
      <linearGradient id="desk-sheen" x2=".4" y2="1">
        <stop stopColor="#fff2c6" stopOpacity="0"/><stop offset=".5" stopColor="#fff2c6" stopOpacity=".5"/>
        <stop offset="1" stopColor="#fff2c6" stopOpacity="0"/>
      </linearGradient>
      <radialGradient id="brass-hi" cx=".36" cy=".28" r=".72">
        <stop stopColor="#fff3c8"/><stop offset=".55" stopColor="#d9a24e"/><stop offset="1" stopColor="#7a4517"/>
      </radialGradient>
    </defs>
    <g transform="translate(500 425) scale(1.07 1.05) translate(-500 -425)"><Wood/></g>
    <g transform="translate(0 -9)"><Lamp/></g><Coffee/>
    <g className="desk-volumes"><Stack/></g>
    <g className="desk-paper"><Stationery writes={writes} /></g>
  </svg>;
}
