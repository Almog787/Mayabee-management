// משפט 4 — טוטם השיניים (The Totem of Teeth). שיא 1.
// חידה: סידור מארג מזון מראיות פיזיות. חמישה תופים; הטור הפונה אל הדלת
// נקרא מן השמיים מטה, כל פנים אוכלים את שמתחתיהם ישירות, בלי חזרות.
// פתרון: הרפיה / אוצלוט / בואה / אילנית / גמל שלמה.
// תוף III קשור בגפן חונקת עד שימוש במאצ׳טה (totem_vinesCut).
// עם הפתרון: עדשת ענבר נופלת מהעין, דלת האבן נפתחת, נרשמת הערת הסדר, ואסימון 4 (TAMARIN, "Y") צונח לבמה.

import { registerItems } from '../../../shared/js/items.js';
import { kitDefs, shadow } from '../../../shared/js/scenekit.js';

registerItems({
  amber_lens: {
    name: 'עדשת ענבר',
    description: 'עין הטוטם — דיסקית בגודל כף יד מענבר עמוק, חמה כדבר שהיה חי עד לאחרונה. כשמרימים אותה מול האור, היא אוספת את כל האולם האפל לתוך חדר מוזהב קטן.',
    icon: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
      <circle cx="24" cy="24" r="17" fill="#4a3626"/>
      <circle cx="24" cy="24" r="14" fill="#8a6524"/>
      <circle cx="24" cy="24" r="11" fill="#d1a53f"/>
      <circle cx="24" cy="24" r="7" fill="#ffe08a"/>
      <path d="M17 18 Q21 13 27 15" stroke="#fff4cf" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <circle cx="27" cy="28" r="1.6" fill="#8a5a1f"/>
      <circle cx="24" cy="24" r="17" fill="none" stroke="#2c2014" stroke-width="2.5"/>
    </svg>`,
  },
});

const CREATURES = [
  { key: 'harpy',    name: 'הרפיה',      kenning: 'השמיים' },
  { key: 'ocelot',   name: 'אוצלוט',     kenning: 'חתול הצללים' },
  { key: 'boa',      name: 'בואה',       kenning: 'הפיתול' },
  { key: 'treefrog', name: 'אילנית',     kenning: 'המזמר' },
  { key: 'mantis',   name: 'גמל שלמה',   kenning: 'הרקדן' },
];
const START = [3, 4, 0, 1, 2];
const SOLUTION = [0, 1, 2, 3, 4];
const ROMAN = ['I', 'II', 'III', 'IV', 'V'];

function drumsFrom(flags) {
  const raw = flags && flags.totem_drums;
  return (typeof raw === 'string' && /^[0-4]{5}$/.test(raw))
    ? raw.split('').map(Number)
    : START.slice();
}

function creatureGlyph(key, tone = '#e4f0d0') {
  const S = `fill="none" stroke="${tone}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"`;
  switch (key) {
    case 'harpy': return `<g ${S}>
      <path d="M36 15 L27 4 M36 15 L36 2 M36 15 L45 4"/>
      <circle cx="36" cy="26" r="10"/>
      <path d="M38 30 Q46 33 42 41 L34 34"/>
      <circle cx="32" cy="24" r="2.2" fill="${tone}" stroke="none"/>
      <path d="M12 52 Q24 38 36 47 Q48 38 60 52"/>
      <path d="M30 62 L36 54 L42 62 M36 54 L36 65"/>
    </g>`;
    case 'ocelot': return `<g ${S}>
      <path d="M17 25 L21 10 L31 20 M55 25 L51 10 L41 20"/>
      <circle cx="36" cy="38" r="19"/>
      <circle cx="28" cy="34" r="2.2" fill="${tone}" stroke="none"/>
      <circle cx="44" cy="34" r="2.2" fill="${tone}" stroke="none"/>
      <path d="M33 43 L36 46 L39 43 M36 46 L36 50 M36 50 Q31 54 27 51 M36 50 Q41 54 45 51"/>
      <circle cx="21" cy="44" r="1.7" fill="${tone}" stroke="none"/>
      <circle cx="51" cy="44" r="1.7" fill="${tone}" stroke="none"/>
      <circle cx="25" cy="51" r="1.7" fill="${tone}" stroke="none"/>
      <circle cx="47" cy="51" r="1.7" fill="${tone}" stroke="none"/>
    </g>`;
    case 'boa': return `<g ${S}>
      <path d="M37 36 Q45 33 45 40 Q45 48 35 48 Q23 48 23 36 Q23 22 37 22 Q55 22 55 39 Q55 58 35 58"/>
      <circle cx="35" cy="58" r="3.2" fill="${tone}" stroke="none"/>
      <path d="M32 59 L25 64 M25 64 L23 61 M25 64 L28 67" stroke-width="2"/>
    </g>`;
    case 'treefrog': return `<g ${S}>
      <circle cx="27" cy="20" r="7"/>
      <circle cx="45" cy="20" r="7"/>
      <circle cx="27" cy="20" r="2.4" fill="${tone}" stroke="none"/>
      <circle cx="45" cy="20" r="2.4" fill="${tone}" stroke="none"/>
      <path d="M20 26 Q36 18 52 26 Q60 36 52 46 Q36 56 20 46 Q12 36 20 26 Z"/>
      <path d="M28 38 Q36 44 44 38"/>
      <path d="M22 46 Q14 54 9 58"/><circle cx="8" cy="59" r="3.4" fill="${tone}" stroke="none"/>
      <path d="M50 46 Q58 54 63 58"/><circle cx="64" cy="59" r="3.4" fill="${tone}" stroke="none"/>
    </g>`;
    case 'mantis': return `<g ${S}>
      <path d="M28 12 L44 12 L36 24 Z"/>
      <circle cx="30" cy="14" r="2" fill="${tone}" stroke="none"/>
      <circle cx="42" cy="14" r="2" fill="${tone}" stroke="none"/>
      <path d="M32 10 Q26 2 19 4 M40 10 Q46 2 53 4" stroke-width="2.5"/>
      <path d="M36 24 L36 42 Q36 56 29 64"/>
      <path d="M36 30 Q22 28 17 18 L12 25 M36 30 Q50 28 55 18 L60 25"/>
      <path d="M36 42 Q46 50 52 62" stroke-width="2.5"/>
    </g>`;
    default: return '';
  }
}

export default {
  id: 'totem',
  solution: ['harpy', 'ocelot', 'boa', 'tree-frog', 'mantis'],
  lintStates: [
    { label: 'גפנים נחתכו', flags: { totem_vinesCut: true } },
    { label: 'נפתר', flags: { totem_vinesCut: true, totem_solved: true, totem_drums: '01234' }, inventory: ['amber_lens'] },
  ],
  title: 'טוטם השיניים',
  intro: 'הגזעים המצוירים נסגרים בשורה מאחורייך והג׳ונגל משתתק בדממת אולם דיונים: היכל גבוה ונטול לפידים, אלומה יחידה של אור דמדומים ירוק צונחת מבעד לחופה הקרועה אל בימת אבן, וטוטם בעל חמישה תופים מגולפים נועץ מבט בדלת אבן חתומה — כל פנים עליו, מלמעלה עד למטה, חושפות שיניים.',

  scene(state) {
    const cut = !!state.flags.totem_vinesCut;
    const solved = !!state.flags.totem_solved;
    const tokenHere = solved && !(state.journal || []).some(e => e.id === 'token4');
    const col = drumsFrom(state.flags);

    const drums = col.map((face, i) => {
      const yt = 190 + i * 96;
      const cy = yt + 47;
      const lashed = i === 2 && !cut;
      return `
      <g>
        <image href="art/totem-drum.webp" x="613" y="${yt - 4}" width="234" height="104" preserveAspectRatio="xMidYMid slice"/>
        <text x="646" y="${yt + 32}" text-anchor="middle" font-size="17" fill="#f0f6dc" opacity="0.9"
          font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif" paint-order="stroke" stroke="#1a130a" stroke-width="3">${ROMAN[i]}</text>
        <circle cx="765" cy="${cy}" r="36" fill="#1c150c" stroke="#e4f0d0" stroke-width="2" opacity="0.92"/>
        <g transform="translate(737, ${cy - 28}) scale(0.78)" opacity="${lashed ? 0.55 : 1}">${creatureGlyph(CREATURES[face].key)}</g>
      </g>`;
    }).join('');

    const vines = cut
      ? `<g fill="none" stroke="#5aa552" stroke-width="4" stroke-linecap="round" opacity="0.85">
          <path d="M606 400 q-14 8 -20 18"/>
          <path d="M856 406 q14 8 18 18"/>
          <path d="M640 764 q30 -14 62 0 q-32 12 -62 0" fill="#223a26" stroke-width="2.5"/>
        </g>`
      : `<g>
          <path d="M600 396 Q730 372 858 402 Q730 426 600 412 Z" fill="#16281a" opacity="0.92"/>
          <path d="M602 438 Q730 414 856 444 Q730 468 602 452 Z" fill="#16281a" opacity="0.92"/>
          <path d="M604 402 Q730 380 854 408" stroke="#5aa552" stroke-width="4" fill="none" stroke-linecap="round"/>
          <path d="M606 444 Q730 422 852 450" stroke="#5aa552" stroke-width="4" fill="none" stroke-linecap="round"/>
          <circle cx="850" cy="426" r="10" fill="#223a26" stroke="#5aa552" stroke-width="3"/>
          <g class="sway slow" fill="#223a26" stroke="#5aa552" stroke-width="1.5">
            <path d="M632 398 q-8 -14 4 -22 q10 12 -4 22 z"/>
            <path d="M792 446 q10 -12 22 -6 q-6 14 -22 6 z"/>
          </g>
        </g>`;

    const eye = solved
      ? `<circle cx="730" cy="152" r="15" fill="#1a1208" stroke="#2c2014" stroke-width="3"/>
         <path d="M720 146 q10 -6 20 0" fill="none" stroke="#0b0e08" stroke-width="3" opacity="0.8"/>`
      : `<circle cx="730" cy="152" r="15" fill="url(#gd_totem_amber)" stroke="#2c2014" stroke-width="3" class="glow"/>
         <path d="M724 146 q4 -4 9 -2" stroke="#fff4cf" stroke-width="2" fill="none" stroke-linecap="round"/>`;

    const door = solved
      ? `<rect x="1200" y="260" width="240" height="456" fill="#070d08"/>
         <ellipse cx="1320" cy="470" rx="110" ry="190" fill="url(#gd_totem_dawn)" class="glow"/>
         <g class="float" opacity="0.6">
           <path d="M1290 420 l-16 -10 q-8 10 0 16 z M1290 420 l16 -10 q8 10 0 16 z" fill="#e4f0d0"/>
         </g>
         <g class="float" opacity="0.4" style="animation-delay:-2.2s">
           <path d="M1352 522 l-12 -8 q-6 8 0 12 z M1352 522 l12 -8 q6 8 0 12 z" fill="#9fd4a8"/>
         </g>
         <rect x="1200" y="664" width="240" height="52" fill="url(#gd_totem_door)" stroke="#070d08" stroke-width="3"/>
         <line x1="1320" y1="664" x2="1320" y2="716" stroke="#070d08" stroke-width="3" opacity="0.7"/>`
      : `<rect x="1200" y="260" width="240" height="456" fill="url(#gd_totem_door)"/>
         <line x1="1320" y1="260" x2="1320" y2="716" stroke="#070d08" stroke-width="3" opacity="0.7"/>
         <g stroke="#9fb37e" stroke-width="3" fill="none" opacity="0.45">
           <path d="M1320 396 L1320 470 M1280 412 L1360 412"/>
           <path d="M1280 412 l-14 34 q14 12 28 0 z M1360 412 l-14 34 q14 12 28 0 z"/>
         </g>
         <g stroke="#070d08" stroke-width="2" opacity="0.5">
           <line x1="1200" y1="380" x2="1440" y2="380"/><line x1="1200" y1="560" x2="1440" y2="560"/>
         </g>`;

    const token = tokenHere
      ? `<g class="beckon">
          <ellipse cx="1058" cy="750" rx="28" ry="9" fill="rgba(255,224,138,0.30)" class="glow"/>
          <circle cx="1058" cy="734" r="16" fill="#6b4f37" stroke="#2c2014" stroke-width="3"/>
          <circle cx="1058" cy="734" r="16" fill="none" stroke="#d1a53f" stroke-width="1.5" opacity="0.75"/>
          <circle cx="1058" cy="729" r="5" fill="none" stroke="#ffe08a" stroke-width="1.6"/>
          <path d="M1052 725 q-3 -4 -1 -7 M1064 725 q3 -4 1 -7 M1051 731 q-4 1 -6 4 M1065 731 q4 1 6 4"
            stroke="#ffe08a" stroke-width="1.4" fill="none" stroke-linecap="round"/>
          <text x="1058" y="747" text-anchor="middle" font-size="12" fill="#ffe08a"
            font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">Y</text>
        </g>`
      : '';

    return `
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>
        ${kitDefs()}
        <linearGradient id="gd_totem_wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#070d08"/>
          <stop offset="0.45" stop-color="#0e1c12"/>
          <stop offset="1" stop-color="#16281a"/>
        </linearGradient>
        <linearGradient id="gd_totem_floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#16281a"/>
          <stop offset="1" stop-color="#070d08"/>
        </linearGradient>
        <linearGradient id="gd_totem_beam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="rgba(159,212,168,0.30)"/>
          <stop offset="1" stop-color="rgba(159,212,168,0)"/>
        </linearGradient>
        <linearGradient id="gd_totem_wood" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#6b4f37"/>
          <stop offset="1" stop-color="#4a3626"/>
        </linearGradient>
        <linearGradient id="gd_totem_wood2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#4a3626"/>
          <stop offset="1" stop-color="#2c2014"/>
        </linearGradient>
        <linearGradient id="gd_totem_door" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#3f4a3c"/>
          <stop offset="1" stop-color="#2e3a2c"/>
        </linearGradient>
        <radialGradient id="gd_totem_amber" cx="0.4" cy="0.35" r="0.9">
          <stop offset="0" stop-color="#ffe08a"/>
          <stop offset="0.6" stop-color="#d1a53f"/>
          <stop offset="1" stop-color="#8a5a1f"/>
        </radialGradient>
        <radialGradient id="gd_totem_dawn" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stop-color="rgba(228,240,208,0.5)"/>
          <stop offset="0.6" stop-color="rgba(159,212,168,0.18)"/>
          <stop offset="1" stop-color="rgba(159,212,168,0)"/>
        </radialGradient>
        <radialGradient id="gd_totem_pool" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stop-color="rgba(159,212,168,0.28)"/>
          <stop offset="1" stop-color="rgba(159,212,168,0)"/>
        </radialGradient>
      </defs>
      <style>
        @keyframes totem_drift_a { 0%, 100% { transform: translate(0, 0); } 50% { transform: translate(26px, -20px); } }
        @keyframes totem_drift_b { 0%, 100% { transform: translate(0, 0); } 50% { transform: translate(-32px, 14px); } }
        @keyframes totem_drift_c { 0%, 100% { transform: translate(0, 0); } 50% { transform: translate(18px, 26px); } }
      </style>

      <foreignObject x="0" y="0" width="1600" height="900"><video xmlns="http://www.w3.org/1999/xhtml" autoplay loop muted playsinline poster="art/totem.webp" style="width:100%;height:100%;object-fit:cover;display:block;"><source src="art/totem.mp4" type="video/mp4"/></video></foreignObject>

      <polygon points="1060,62 1200,62 1150,790 880,790" fill="url(#gd_totem_beam)" class="moonbeam" opacity="0.5"/>

      <g data-mount="post">
        ${shadow(280, 652, 170, 18)}
        <path d="M134 652 L134 190 Q280 120 426 190 L426 652 Z" fill="url(#sk_basalt)" stroke="#2c2418" stroke-width="4"/>
        ${shadow(1030, 646, 120, 14)}
        <path d="M934 646 L934 290 Q1030 236 1126 290 L1126 646 Z" fill="url(#sk_basalt)" stroke="#2c2418" stroke-width="4"/>
      </g>

      <g>
        <rect x="250" y="160" width="160" height="140" rx="8" fill="#24231d" stroke="#1e1a10" stroke-width="4"/>
        <rect x="258" y="168" width="144" height="124" rx="6" fill="none" stroke="#3f4a3c" stroke-width="2"/>
        <g fill="none" stroke="#9fb37e" stroke-width="3" stroke-linecap="round" opacity="0.85">
          <path d="M268 262 Q330 236 392 262"/>
          <path d="M292 238 Q330 222 368 238 Q356 252 330 254 Q304 252 292 238 Z"/>
          <path d="M298 240 L318 232 M340 230 L362 240 M310 246 L346 244"/>
        </g>
        <g stroke="#d1a53f" stroke-width="2.5" stroke-linecap="round" fill="none">
          <path d="M326 236 q2 -8 6 -10 M332 238 q4 -7 9 -8 M322 238 q0 -7 3 -11"/>
        </g>
      </g>

      <g>
        <rect x="150" y="480" width="170" height="150" rx="8" fill="#24231d" stroke="#1e1a10" stroke-width="4"/>
        <rect x="158" y="488" width="154" height="134" rx="6" fill="none" stroke="#3f4a3c" stroke-width="2"/>
        <g fill="none" stroke="#9fb37e" stroke-width="3" stroke-linecap="round" opacity="0.85">
          <path d="M166 608 Q200 590 214 562 Q228 532 260 528 Q296 526 304 502"/>
          <path d="M166 596 Q196 582 208 556 Q222 526 258 518 Q290 514 298 496"/>
          <ellipse cx="236" cy="542" rx="26" ry="18" transform="rotate(-18 236 542)"/>
          <path d="M180 598 l8 -6 M196 584 l8 -6 M212 568 l8 -8 M250 526 l4 -8 M268 522 l4 -8" stroke-width="2"/>
        </g>
        <circle cx="230" cy="540" r="1.8" fill="#9fb37e"/>
        <circle cx="240" cy="537" r="1.8" fill="#9fb37e"/>
      </g>

      <g>
        <rect x="950" y="270" width="160" height="130" rx="8" fill="#24231d" stroke="#1e1a10" stroke-width="4"/>
        <rect x="958" y="278" width="144" height="114" rx="6" fill="none" stroke="#3f4a3c" stroke-width="2"/>
        <g fill="none" stroke="#9fb37e" stroke-width="3" stroke-linecap="round" opacity="0.85">
          <path d="M962 372 Q1020 344 1094 356 Q1040 384 962 372 Z"/>
          <path d="M1006 344 Q1022 330 1040 341 Q1047 352 1036 358 Q1018 362 1006 353 Z"/>
          <path d="M1040 348 Q1058 344 1070 332"/>
        </g>
        <circle cx="1032" cy="340" r="2.2" fill="#9fb37e"/>
        <path d="M1070 332 l9 -9 q5 7 -2 12 z" fill="#9fb37e" opacity="0.8"/>
      </g>

      <g>
        <rect x="950" y="470" width="160" height="140" rx="8" fill="#24231d" stroke="#1e1a10" stroke-width="4"/>
        <rect x="958" y="478" width="144" height="124" rx="6" fill="none" stroke="#3f4a3c" stroke-width="2"/>
        <path d="M974 596 Q974 548 1030 548 Q1086 548 1086 596 Z" fill="#070d08"/>
        <path d="M966 596 Q966 540 1030 540 Q1094 540 1094 596" fill="none" stroke="#9fb37e" stroke-width="3" opacity="0.85"/>
        <g stroke="#e4f0d0" stroke-width="2.5" stroke-linecap="round" fill="none" opacity="0.8">
          <path d="M996 586 q10 -10 22 -6 M1032 590 q12 -8 24 -2 M1010 574 q8 -6 18 -4"/>
          <path d="M1002 592 l4 -3 M1044 592 l4 -3"/>
        </g>
        <g fill="#9fb37e" opacity="0.8">
          <circle cx="1068" cy="566" r="2"/><circle cx="1074" cy="562" r="2"/>
          <circle cx="1080" cy="566" r="2"/><circle cx="1074" cy="572" r="3"/>
        </g>
      </g>

      <g data-mount="post">
        ${shadow(1320, 744, 210, 18)}
        <rect x="1140" y="200" width="44" height="544" fill="url(#sk_basalt)" stroke="#2c2418" stroke-width="4"/>
        <rect x="1456" y="200" width="44" height="544" fill="url(#sk_basalt)" stroke="#2c2418" stroke-width="4"/>
        <rect x="1124" y="176" width="392" height="44" rx="4" fill="url(#sk_basalt)" stroke="#2c2418" stroke-width="4"/>
        <rect x="1176" y="236" width="288" height="500" fill="#2e3a2c" stroke="#070d08" stroke-width="5"/>
        ${door}
        ${[0, 1, 2, 3, 4, 5, 6].map(t =>
          `<path d="M${1208 + t * 32} 260 l10 16 l10 -16" fill="#3f4a3c" stroke="#070d08" stroke-width="1.5"/>`).join('')}
        ${[0, 1, 2, 3, 4, 5, 6].map(t =>
          `<path d="M${1208 + t * 32} 716 l10 -16 l10 16" fill="#3f4a3c" stroke="#070d08" stroke-width="1.5"/>`).join('')}
      </g>

      <g stroke="#1e1a10" stroke-width="4" stroke-linecap="round" opacity="0.8">
        <path d="M1462 316 L1470 424 M1472 310 L1480 420 M1482 306 L1490 414 M1492 302 L1498 408"/>
      </g>

      ${shadow(1010, 772, 220, 30)}
      <ellipse cx="1010" cy="758" rx="200" ry="40" fill="url(#sk_basalt)" stroke="#14130f" stroke-width="5"/>
      <ellipse cx="1010" cy="752" rx="184" ry="32" fill="#6b6a5c" opacity="0.35"/>
      <ellipse cx="1010" cy="756" rx="190" ry="36" fill="url(#gd_totem_pool)" class="glow"/>
      <path d="M865 756 L1178 728" stroke="#9fd4a8" stroke-width="6" opacity="0.55" stroke-dasharray="20 12" class="shimmer"/>

      <g data-mount="floor">
        ${shadow(730, 760, 160, 18)}
        <rect x="600" y="668" width="260" height="92" rx="8" fill="url(#gd_totem_wood2)" stroke="#2c2014" stroke-width="4"/>
        <g stroke="#4a3626" stroke-width="2.5" fill="none" opacity="0.5">
          <circle cx="640" cy="700" r="10"/><circle cx="828" cy="712" r="9"/>
          <path d="M792 690 q8 10 0 20"/>
        </g>
        <g stroke="#eef4da" stroke-width="3" fill="none" stroke-linecap="round" opacity="0.95">
          <circle cx="712" cy="696" r="8"/>
          <path d="M712 704 L712 734 M712 712 L698 722 M712 714 L728 720 M712 734 L702 752 M712 734 L722 752"/>
          <rect x="694" y="720" width="12" height="10" rx="2"/>
          <path d="M728 720 l9 5 l9 -5 l9 5 l9 -5 l9 5"/>
        </g>
        ${drums}
        ${vines}
        <path d="M630 190 L630 138 Q680 112 730 118 Q780 112 830 138 L830 190 Z" fill="url(#gd_totem_wood2)" stroke="#2c2014" stroke-width="4"/>
        <path d="M648 138 L636 106 L670 126 Z" fill="#4a3626" stroke="#2c2014" stroke-width="3"/>
        <path d="M812 138 L824 106 L790 126 Z" fill="#4a3626" stroke="#2c2014" stroke-width="3"/>
        ${[0, 1, 2, 3, 4, 5].map(t =>
          `<path d="M${646 + t * 30} 186 l7 10 l7 -10" fill="none" stroke="#e4f0d0" stroke-width="2" opacity="0.45"/>`).join('')}
        ${eye}
      </g>

      ${token}

      <g style="animation: totem_drift_a 9s ease-in-out infinite"><circle cx="470" cy="500" r="4" fill="#ffe08a" class="glow fast"/></g>
      <g style="animation: totem_drift_b 12s ease-in-out infinite"><circle cx="1120" cy="330" r="3.5" fill="#ffe08a" class="glow fast"/></g>
      <g style="animation: totem_drift_c 10s ease-in-out infinite"><circle cx="900" cy="620" r="4" fill="#ffe08a" class="glow fast"/></g>

      <ellipse cx="420" cy="856" rx="340" ry="42" fill="rgba(159,212,168,0.07)" class="fog"/>
      <ellipse cx="1220" cy="846" rx="320" ry="38" fill="rgba(159,212,168,0.06)" class="fog reverse"/>

      <path d="M0 900 L0 856 Q800 902 1600 856 L1600 900 Z" fill="#070d08"/>
    </svg>`;
  },

  hotspots(state) {
    const spots = [];
    const solved = !!state.flags.totem_solved;
    const tokenTaken = (state.journal || []).some(e => e.id === 'token4');

    spots.push({
      id: 'relief_a', x: 240, y: 150, w: 180, h: 160, label: 'תבליט — קן השמיים',
      onInteract(game) {
        const html = `<div class="leaf-tablet carved"><div class="leaf-title">תבליט א׳ — קן השמיים</div>
          קן גבוה של עצמות שזורות, מגולף בדיוק של נוצה. <em>"בקן השמיים, קווצת פרווה זהובה
          של חתול הצללים."</em></div>
          <p style="margin-top:12px; color:var(--text-dim); font-style:italic;">לא קישוט — שרידים.
          הג׳ונגל שומר את רשומותיו כפי שהוא שומר כל דבר: במה שנותר מאחור.</p>`;
        game.journal.add('totem_reliefA', { title: 'תבליט א׳ — קן השמיים (טוטם השיניים)', category: 'note', html });
        game.dialog({ title: 'קן השמיים', html });
      },
    });

    spots.push({
      id: 'relief_b', x: 140, y: 470, w: 190, h: 170, label: 'תבליט — הנשל',
      onInteract(game) {
        const html = `<div class="leaf-tablet carved"><div class="leaf-title">תבליט ב׳ — העור שהושל</div>
          נשל של נחש, מעוצב קשקש אחר קשקש סבלני. <em>"הנשל של הפיתול תפוח בצורתו
          של המזמר."</em></div>
          <p style="margin-top:12px; color:var(--text-dim); font-style:italic;">הגלף אפילו העניק
          לבליטה שתי עיניים קטנות. למישהו כאן יש חוש הומור. והוא אינו אדיב.</p>`;
        game.journal.add('totem_reliefB', { title: 'תבליט ב׳ — הנשל (טוטם השיניים)', category: 'note', html });
        game.dialog({ title: 'העור שהושל', html });
      },
    });

    spots.push({
      id: 'relief_c', x: 940, y: 260, w: 180, h: 150, label: 'תבליט — המזמר על העלה',
      onInteract(game) {
        const html = `<div class="leaf-tablet carved"><div class="leaf-title">תבליט ג׳ — סעודת המזמר</div>
          צפרדע על עלה, באמצע ארוחה. <em>"על לשונו של המזמר, כנף של הרקדן."</em></div>
          <p style="margin-top:12px; color:var(--text-dim); font-style:italic;">לכוד באבן בדיוק
          ברגע שאיש מהמעורבים לא היה בוחר להיזכר בו.</p>`;
        game.journal.add('totem_reliefC', { title: 'תבליט ג׳ — סעודת המזמר (טוטם השיניים)', category: 'note', html });
        game.dialog({ title: 'סעודת המזמר', html });
      },
    });

    spots.push({
      id: 'relief_d', x: 940, y: 460, w: 180, h: 160, label: 'תבליט — מאורת חתול הצללים',
      onInteract(game) {
        const html = `<div class="leaf-tablet carved"><div class="leaf-title">תבליט ד׳ — המאורה</div>
          מאורתו של חתול הצללים, זרועה שאריות. <em>"עצמות הפיתול פזורות במאורת חתול הצללים —
          <span class="leaf-warn">אך מן המזמר והרקדן, דבר לא. קטנים מדי לרעב שלו.</span>"</em></div>
          <p style="margin-top:12px; color:var(--text-dim); font-style:italic;">הגלף השקיע
          במה שנעדר מן המאורה לא פחות תשומת לב מבמה שבתוכה. היעדרויות כאלה הן בדרך כלל
          העיקר.</p>`;
        game.journal.add('totem_reliefD', { title: 'תבליט ד׳ — מאורת חתול הצללים (טוטם השיניים)', category: 'note', html });
        game.dialog({ title: 'מאורת חתול הצללים', html });
      },
    });

    spots.push({
      id: 'dais', x: 850, y: 676, w: 280, h: 140, label: 'הבמה שטופת הירח',
      onInteract(game) {
        const html = `<div class="leaf-tablet carved"><div class="leaf-title">קו הבמה</div>
          <em>"בית הדין קורא מן השמיים מטה — כל פנים אוכלות את הסעודה שמתחתיהן ישירות,
          ושום פנים אינן מדברות פעמיים."</em></div>
          <p style="margin-top:12px; color:var(--text-dim); font-style:italic;">הקו המשובץ נמשך ישר
          מבסיס הטוטם אל דלת האבן, ולוכד את אור החופה כמו מעקה של שמש בית משפט.
          כל טור פנים שניצב מעל הקו הזה הוא הטור שנספר.</p>`;
        game.journal.add('totem_dais', { title: 'קו הבמה (טוטם השיניים)', category: 'note', html });
        game.dialog({ title: 'הבמה שטופת הירח', html });
      },
    });

    spots.push({
      id: 'carving', x: 600, y: 670, w: 260, h: 100, label: 'בסיס הטוטם',
      onInteract(game) {
        const html = `<div class="leaf-tablet carved"><div class="leaf-title">החריטה החדשה ביותר</div>
          נמוך על הבסיס, היכן שהטחב עדיין לא הגיע, החריצים עודם חיוורים: <em>דמות אנושית.
          תרמיל. שרשרת מדידה. החריטה החדשה ביותר על הטוטם כולו.</em></div>
          <p style="margin-top:12px; color:var(--text-dim); font-style:italic;">לכל פנים אחרות על העמוד
          הזה היו מאות שנים להתכהות. את זו יכלו לחרוט בעונה שעברה. ויכלו לחרוט אותה
          ביום שהאדמה נפתחה.</p>`;
        game.journal.add('totem_carving', { title: 'החריטה החדשה ביותר (טוטם השיניים)', category: 'note', html });
        game.dialog({ title: 'בסיס הטוטם', html });
      },
    });

    spots.push({
      id: 'totem', x: 605, y: 130, w: 250, h: 535, label: 'תופי הטוטם',
      onInteract(game) {
        if (!game.getFlag('totem_vinesCut') && game.selectedItem === 'machete') {
          game.say('גאס מכחכח בגרונו, שאצל טמרין זו פעולה של כל הגוף. "הלהב מכוון לכבלים, סניגורית — אל הקשרים שעל תוף III, לא אל העד עצמו."');
          return;
        }
        if (game.getFlag('totem_solved')) {
          game.say('התופים נחים בסדר שנאמר — שמיים, חתול צללים, פיתול, מזמר, רקדן — מזמזמים חרישית, כמו חבר מושבעים שכבר הלך הביתה.');
          return;
        }
        openTotemPuzzle(game);
      },
    });

    if (!state.flags.totem_vinesCut) {
      spots.push({
        id: 'vines', x: 605, y: 370, w: 250, h: 120, label: 'גפן חונקת — תוף III',
        onInteract(game) {
          if (game.selectedItem === 'machete') {
            game.setFlag('totem_vinesCut');
            game.playSfx('creak');
            game.say('המאצ׳טה עם ידית העצם חוצה את הגפן החונקת בשלוש מכות לחות, ותוף III משיל מעליו את כבליו כמו עד שעולה סוף סוף לדוכן. "ההתנגדות מתקבלת," אומר גאס.');
            game.refreshScene();
          } else {
            game.say('גפן חונקת, עבה כפרק כף יד וקשורה במרץ רב, כובלת את תוף III אל שכניו. את מנסה להתיר קשר באצבעותייך. הקשר מנצח בכל הסעיפים.');
          }
        },
      });
    }

    spots.push({
      id: 'toothmarks', x: 1440, y: 290, w: 90, h: 180, label: 'סימני שיניים על משקוף הדלת',
      onInteract(game) {
        game.say('ארבע חריטות ארוכות שורטות את משקוף הדלת בגובה כתפיים — גובה כתפיים של משהו שמצויד בכתפיים טובות בהרבה משלך. האבן הגלידה סביבן חלקה, וזו אינה תכונה שיש לאבן.');
      },
    });

    if (!solved) {
      spots.push({
        id: 'door', x: 1190, y: 260, w: 250, h: 450, label: 'דלת האבן',
        onInteract(game) {
          game.say('דלת האבן יושבת במדויק במסגרתה המשופעת בשיניים, חתומה כפי שפסקי דין נחתמים. הטוטם ניצב מולה כמשגיח שיודע שעדיין לא נקראת להעיד.');
        },
      });
    } else {
      spots.push({
        id: 'door_open', x: 1190, y: 260, w: 250, h: 450, label: 'הדרך הפתוחה',
        onInteract(game) {
          if (!game.hasItem('amber_lens')) {
            game.say('גאס מתנדנד בינך לבין הפתח, חוסם מעט מאוד ממנו ואת כל מצפונך. "הטוטם מסר את עינו לראיות, סניגורית. אנחנו לא מפקירים ראיות."');
            return;
          }
          if (!game.journal.has('token4')) {
            game.say('גאס נוטע את עצמו על קו הבמה, זנבו מורם כפטיש שופטים. "בית הדין טבע אסימון למשפט הזה והוא מונח ממש כאן על הבמה, מאיה. אנחנו לא יוצאים בלי המוצגים."');
            return;
          }
          game.say('את פוסעת מעל הסף השקוע אל תוך אור חיוור של שחר — והאוויר שלפנייך מלא בכנפיים כחולות ואיטיות.');
          game.completeRoom({ delay: 700 });
        },
      });
    }

    if (solved && !tokenTaken) {
      spots.push({
        id: 'token4', x: 1005, y: 682, w: 100, h: 90, label: 'דיסקית מגולפת על הבמה',
        onInteract(game) {
          game.journal.add('token4', { title: 'אסימון בית הדין — כתר הטוטם', category: 'sun', sun: { creature: 'tamarin', letter: 'Y' } });
          game.playSfx('pickup');
          game.say('אסימון בית משפט, שנפל מן הכתר: דיסקית עץ קטנה הנושאת פני טמרין זהוב מעל האות Y. גאס רוכן פנימה, רעמתו כגפרור ניצת. "זה אני. אני התעקשתי."');
          game.refreshScene();
        },
      });
    }

    return spots;
  },

  hintContext(state) { return state.flags.totem_vinesCut ? 'order' : 'vines'; },

  hints(state) {
    if (!state.flags.totem_vinesCut) {
      return [
        { text: 'התוף השלישי כבול חזק. דברים כבולים זקוקים ללהב.', cost: 60 },
        { text: 'המאצ׳טה, על הגפן החונקת.', cost: 120 },
        { text: 'חתכי את תוף III לחופשי בטוטם, ואז קראי את התבליטים — הם ארוחות, לא קישוטים.', cost: 240 },
      ];
    }
    return [
      { text: 'ארבעה תבליטים, ארבע ארוחות — אבל תבליט אחד חשוב יותר בגלל מה שכתוב בו שלא קרה. והבמה מגלה איך בית הדין קורא.', cost: 60 },
      { text: 'השמיים אכלו את חתול הצללים. חתול הצללים בז למזמר ולרקדן, ולכן ארוחתו הייתה הפיתול. הפיתול אכל את המזמר; המזמר אכל את הרקדן.', cost: 120 },
      { text: 'מלמעלה למטה: הרפיה (harpy), אוצלוט (ocelot), בואה (boa), אילנית (tree-frog), גמל שלמה (mantis).', cost: 240 },
    ];
  },
};

function openTotemPuzzle(game) {
  game.openPuzzle({
    id: 'totem_drums',
    title: 'טוטם השיניים',
    wide: true,
    onCleanup() { game.refreshScene(); },
    render(body, api) {
      body.innerHTML = `
        <div class="puzzle-hero" style="background-image:url(art/pz-drums.webp)"></div>
        <p class="puzzle-desc">חמישה תופים, חמש פנים על כל אחד — השמיים, חתול הצללים, הפיתול,
        המזמר, הרקדן. הטור הפונה אל דלת האבן הוא הטור שבית הדין קורא,
        וקו הבמה חרוט בבירור: <em>מן השמיים מטה, כל פנים אוכלות את הסעודה
        שמתחתיהן ישירות, ושום פנים אינן מדברות פעמיים.</em></p>
        <div id="totem-rows"></div>
        <div class="puzzle-row"><button class="btn btn-primary" id="totem-wake">העירי את הטוטם</button></div>
        <div class="puzzle-feedback"></div>`;

      const rows = body.querySelector('#totem-rows');

      const vineOverlay = `<g stroke="#5aa552" stroke-width="5" fill="none" opacity="0.9" stroke-linecap="round">
        <path d="M2 24 Q36 34 70 22"/><path d="M2 46 Q36 54 70 42"/>
        <path d="M52 20 q4 -8 10 -9" stroke-width="3"/></g>`;

      function rowHtml(i, faceIdx, cut) {
        const c = CREATURES[faceIdx];
        const lashed = i === 2 && !cut;
        const btnAttrs = lashed ? 'disabled style="opacity:0.35; cursor:not-allowed;"' : '';
        return `
        <div class="totem-row${lashed ? ' is-lashed' : ''}">
          <div class="totem-num">${ROMAN[i]}</div>
          <button class="dial-btn" data-row="${i}" data-d="-1" ${btnAttrs}>&#9654;</button>
          <div class="totem-face">
            <svg viewBox="0 0 72 72" xmlns="http://www.w3.org/2000/svg">
              <g opacity="${lashed ? 0.5 : 1}">${creatureGlyph(c.key)}</g>${lashed ? vineOverlay : ''}
            </svg>
            <div class="totem-text">
              <div class="totem-name">${c.name}</div>
              <div class="totem-kenning">${c.kenning}${lashed ? ' — כבול בגפן חונקת' : ''}</div>
            </div>
          </div>
          <button class="dial-btn" data-row="${i}" data-d="1" ${btnAttrs}>&#9664;</button>
        </div>`;
      }

      function paint() {
        const cut = !!game.getFlag('totem_vinesCut');
        const col = drumsFrom(game.state.flags);
        rows.innerHTML = col.map((face, i) => rowHtml(i, face, cut)).join('');
        rows.querySelectorAll('button[data-d]').forEach(btn => {
          btn.addEventListener('click', () => {
            const i = Number(btn.dataset.row);
            if (i === 2 && !game.getFlag('totem_vinesCut')) return;
            const next = drumsFrom(game.state.flags);
            next[i] = (next[i] + Number(btn.dataset.d) + 5) % 5;
            game.setFlag('totem_drums', next.join(''));
            game.playSfx('click');
            paint();
          });
        });
      }
      paint();

      body.querySelector('#totem-wake').addEventListener('click', () => {
        if (!game.getFlag('totem_vinesCut')) {
          api.fail('תוף III נאבק בכבליו.');
          return;
        }
        const col = drumsFrom(game.state.flags);
        if (new Set(col).size < 5) {
          api.fail('קו הבמה חרוט בבירור — שום פנים אינן מדברות פעמיים — והטור שלך חוזר על עצמו. הטוטם מסרב להתעורר מעדות שקר.');
          return;
        }
        if (col.join('') === SOLUTION.join('')) {
          game.setFlag('totem_solved');
          game.setFlag('totem_drums', SOLUTION.join(''));
          game.journal.add('totem_order', {
            title: 'סדר הטוטם (טוטם השיניים)',
            category: 'note',
            html: `<div class="leaf-tablet"><div class="leaf-title">סדר הטוטם</div>
              סדר הטוטם, מן השמיים מטה: <strong>הרפיה, אוצלוט, בואה, אילנית, גמל שלמה</strong>.</div>`,
          });
          game.playSfx('stone');
          game.addItem('amber_lens', { from: { x: 730, y: 152 } });
          api.solved({
            message: 'חמש הפנים מתיישרות והטוטם מתעורר — נקישת עץ בעץ מתגלגלת שאת מרגישה בטוחנותייך. עין הענבר צונחת מהכתר אל כף ידך, חמה כנשימה עצורה; דלת האבן שוקעת בחריקה אל הרצפה; ומכתר הטוטם נופלת דיסקית מגולפת אל הבמה. "בית הדין מקבל את קריאתך את סדר היום," אומר גאס, זנבו מתעגל בשביעות רצון. "אספי את המוצגים, סניגורית."',
          });
          game.refreshScene();
        } else {
          api.fail('התופים חורקים מבעד לשיניהם ומשתתקים. אי שם בטור שלך, פנים זוקפות לזכותן ארוחה שמעולם לא אכלו.');
        }
      });
    },
  });
}
