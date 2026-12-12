// משפט 7 — שורשי פסק הדין (The Verdict Roots). סיום: תפנית + טקס מטא.
// שלב 1: לחיצה ראשונה על האבן הדוברת או דלתות השורשים מנגנת את החשיפה —
//   הזימון, ההימור של גאס (הקולר), המחיר (העמק חי רק כל עוד אינו על המפה),
//   סקירת הרמזים המוקדמים, והענף למי שגילתה מראש בתהלוכת הפסיפס.
// שלב 2: טקס בן ארבעה שלבים בסדר מדויק על האבן הדוברת:
//   1. השקר  — הנחת hollow_pod             -> verdict_podPlaced
//   2. המילה — הקלדת 'canopy'               -> verdict_wordSpoken
//   3. המפה  — פרישת survey_map             -> verdict_mapPlaced
//              ומריחת oath_seal_paste       -> verdict_mapSealed
//   4. הדרך  — דלתות השורשים נפתחות; יציאה -> completeRoom -> ניצחון.

import { kitDefs, shadow } from '../../../shared/js/scenekit.js';

const WORD = 'canopy';
const SIL = '#060b06';
const frac = (x) => x - Math.floor(x);

const FLIES = Array.from({ length: 84 }, (_, i) => {
  const rx = frac(Math.sin((i + 1) * 12.9898) * 43758.5453);
  const ry = frac(Math.sin((i + 1) * 78.233) * 24634.6345);
  const rr = frac(Math.sin((i + 1) * 39.425) * 11369.83);
  const band = i % 3;
  return {
    x: Math.round(30 + rx * 1540),
    y: band === 0 ? Math.round(28 + ry * 250)
      : band === 1 ? Math.round(290 + ry * 250)
      : Math.round(555 + ry * 250),
    r: +(0.8 + rr * 1.6).toFixed(1),
    o: +(0.15 + rr * 0.5).toFixed(2),
  };
});

const WAY_FLIES = Array.from({ length: 14 }, (_, i) => {
  const t = i / 13;
  const rx = frac(Math.sin((i + 7) * 91.7) * 4375.85);
  return {
    x: Math.round(1255 + (rx - 0.5) * 2 * (140 * (1 - t * 0.62))),
    y: Math.round(640 - t * 370),
    r: +(0.8 + frac(Math.sin((i + 3) * 7.31) * 999.13) * 1.5).toFixed(1),
    o: +(0.35 + t * 0.4).toFixed(2),
  };
});

const WORD_RULE = '&ldquo;בית הדין מדבר כפי שהטוטם אוכל &mdash; תחילה השמיים, ואחריהם כל מה שהם זנים. '
  + 'הסניגור מדבר אחרון. אמרי את המילה שפורשת צל ומחסה על כל שבט (באנגלית, על פי האותיות שעל האסימונים).&rdquo;';

function carved(title, text) {
  return `<div class="leaf-tablet carved"><div class="leaf-title">${title}</div>${text}</div>`;
}

function riteStep(flags) {
  if (!flags.verdict_revealed) return 'reveal';
  if (!flags.verdict_podPlaced) return 'lie';
  if (!flags.verdict_wordSpoken) return 'word';
  return 'seal';
}

const HINTS = {
  reveal: [
    { text: 'הדלתות אינן נעולות. הן ממתינות. הניחי לאבן לדבר ראשונה.', cost: 60 },
    { text: 'כל דבר מוזר שרשמת ביומן — המצפן, הציפור עם הקול שלך, 1911 — היה עובדה אחת שעטתה מסכות רבות.', cost: 120 },
    { text: 'זומנת לכאן. המבחנים היו עדות. געי באבן הדוברת ושמעי את פסק הדין.', cost: 240 },
  ],
  lie: [
    { text: 'האבן מבקשת תחילה הוכחה שאת יודעת להבחין בין אמת למראית עין.', cost: 60 },
    { text: 'את נושאת את השקר היחיד שנשקל אי פעם ונמצא חסר משקל.', cost: 120 },
    { text: 'התרמיל החלול, על האבן.', cost: 240 },
  ],
  word: [
    { text: 'המילה כבר נמצאת ביומן שלך — האסימונים מאייתים אותה כל הזמן. האבן מגלה את הסדר שלהם.', cost: 60 },
    { text: 'כפי שהטוטם אוכל: שמיים, חתול צללים, פיתול, מזמר, רקדן. והסניגור מתעקש על המילה האחרונה.', cost: 120 },
    { text: 'C-A-N-O-P-Y. הקלידי canopy.', cost: 240 },
  ],
  seal: [
    { text: 'מה שנותר: המפה, והחותם שיישבע לה.', cost: 60 },
    { text: 'פרשי את מפת הסקר שלך על האבן. שעווה ואוכרה נילושות לחותם — ומצפן של אדם מת משמש כסרגל משובח.', cost: 120 },
    { text: 'המפה על האבן; חברי שעוות דבורים ואוכרה אם עוד לא עשית זאת; משחת החותם על המפה; ואז צאי החוצה.', cost: 240 },
  ],
};

let walkingOut = false;

export default {
  id: 'verdict',
  lintStates: [{ label: 'המילה', flags: { verdict_revealed: true, verdict_podPlaced: true } }, { label: 'הטקס הושלם', flags: { verdict_revealed: true, verdict_podPlaced: true, verdict_wordSpoken: true, verdict_mapSealed: true } }],
  title: 'שורשי פסק הדין',
  intro: 'המעבר האחרון אינו נפתח אל חדר נוסף — הוא נפתח אל אולם משפט: אמפיתיאטרון של שורשים מתחת לחופת הלילה הפתוחה, מדרגות גדות בעשרת אלפים גחליליות היושבות דומם כחבר מושבעים מושבע, שישה זוגות עיניים לוכדים את אור הירח הירוק מענף, מפיתול ומעלה, דלתות שורשים אדירות חתומות בקצה הרחוק, ובמרכז, ממתינה בסבלנותו של דבר שממתין מאז 1911, אבן מגולפת אחת.',

  scene(state) {
    const f = state.flags;
    const revealed = !!f.verdict_revealed;
    const pod = !!f.verdict_podPlaced;
    const word = !!f.verdict_wordSpoken;
    const mapPlaced = !!f.verdict_mapPlaced;
    const sealed = !!f.verdict_mapSealed;
    const eyeO = word ? 1 : 0.75;
    const flyBoost = word ? 0.25 : 0;

    const eye = (x, y, r = 2.8) =>
      `<circle cx="${x}" cy="${y}" r="${r}" fill="#ffe08a" opacity="${eyeO}" class="glow fast"/>`;

    const glyph = (x, on, inner, halfColor = null) => {
      const stroke = on ? '#ffe08a' : (halfColor || '#55654f');
      return `<g stroke="${stroke}" fill="none" stroke-width="2.4" stroke-linecap="round"
        opacity="${on ? 0.95 : halfColor ? 0.8 : 0.5}" ${on ? 'class="glow"' : ''}>${inner}</g>`;
    };

    const doorLeavesSealed = () => {
      const strand = (x) => {
        const yTop = 182 + (Math.abs(x - 1255) / 170) * 118;
        return `<path d="M${x} 662 Q${x - 12} ${Math.round((662 + yTop) / 2)} ${x} ${yTop}"
            stroke="#4a3626" stroke-width="16" fill="none" stroke-linecap="round"/>
          <path d="M${x} 662 Q${x - 12} ${Math.round((662 + yTop) / 2)} ${x} ${yTop}"
            stroke="#2c1e12" stroke-width="5" fill="none"/>
          <circle cx="${x - 4}" cy="${Math.round(yTop + (662 - yTop) * 0.38)}" r="6" fill="#3a2a1c"/>`;
      };
      return `
        <path d="M1086 662 L1086 300 Q1086 192 1255 172 Q1424 192 1424 300 L1424 662 Z" fill="url(#gd_verdict_door)"/>
        ${[1108, 1136, 1164, 1192, 1220].map(strand).join('')}
        ${[1290, 1318, 1346, 1374, 1402].map(strand).join('')}
        ${[560, 430, 310].map(y => `
          <path d="M1092 ${y} Q1172 ${y - 16} 1250 ${y}" stroke="#3a2a1c" stroke-width="12" fill="none" stroke-linecap="round"/>
          <path d="M1260 ${y} Q1338 ${y - 16} 1418 ${y}" stroke="#3a2a1c" stroke-width="12" fill="none" stroke-linecap="round"/>`).join('')}
        <line x1="1255" y1="182" x2="1255" y2="662" stroke="#0a0604" stroke-width="8"/>
        <circle cx="1255" cy="430" r="34" fill="#2c1e12" stroke="#4a3626" stroke-width="5"/>
        <path d="M1255 430 m-18 0 a18 18 0 1 1 12 17" fill="none" stroke="#4a3626" stroke-width="4"/>
        ${revealed ? `<line x1="1255" y1="190" x2="1255" y2="655" stroke="#ffe08a" stroke-width="3" opacity="0.3" class="glow"/>` : ''}`;
    };

    const doorWayOpen = () => `
      <path d="M1086 662 L1086 300 Q1086 192 1255 172 Q1424 192 1424 300 L1424 662 Z" fill="url(#gd_verdict_way)"/>
      ${[0.78, 0.58, 0.4].map(s => `
        <path d="M${Math.round(1255 - 169 * s)} 662 L${Math.round(1255 - 169 * s)} ${Math.round(660 - 340 * s)}
          Q1255 ${Math.round(660 - 470 * s)} ${Math.round(1255 + 169 * s)} ${Math.round(660 - 340 * s)}
          L${Math.round(1255 + 169 * s)} 662" fill="none" stroke="rgba(10,20,12,0.5)" stroke-width="${(12 * s + 4).toFixed(1)}"/>`).join('')}
      <path d="M1150 662 L1218 460 L1292 460 L1360 662 Z" fill="rgba(234,255,220,0.22)"/>
      ${WAY_FLIES.map(m => `<circle cx="${m.x}" cy="${m.y}" r="${m.r}" fill="#ffe08a" opacity="${m.o}"/>`).join('')}
      <g>
        ${[1096, 1112, 1128].map((x, i) => `<path d="M${x} 662 Q${x - 22} 420 ${x - 8} ${240 + i * 22}" stroke="#4a3626" stroke-width="${14 - i * 3}" fill="none" stroke-linecap="round"/>`).join('')}
        ${[1414, 1398, 1382].map((x, i) => `<path d="M${x} 662 Q${x + 22} 420 ${x + 8} ${240 + i * 22}" stroke="#4a3626" stroke-width="${14 - i * 3}" fill="none" stroke-linecap="round"/>`).join('')}
      </g>
      <polygon points="1120,662 1390,662 1530,880 1000,880" fill="rgba(159,212,168,0.10)" class="shimmer"/>`;

    return `
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <style>
        @keyframes verdict_drift1 { 0%,100% { transform: translate(0,0); } 50% { transform: translate(14px,-18px); } }
        @keyframes verdict_drift2 { 0%,100% { transform: translate(0,0); } 50% { transform: translate(-16px,-10px); } }
        @keyframes verdict_pulse  { 0%,100% { opacity: 0.55; } 50% { opacity: 1; } }
        .verdict-fly1  { animation: verdict_drift1 11s ease-in-out infinite; }
        .verdict-fly2  { animation: verdict_drift2 14s ease-in-out infinite; }
        .verdict-carve { animation: verdict_pulse 3.4s ease-in-out infinite; }
      </style>
      <defs>
        ${kitDefs()}
        <linearGradient id="gd_verdict_sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#050a06"/>
          <stop offset="0.55" stop-color="#0e1c12"/>
          <stop offset="1" stop-color="#16281a"/>
        </linearGradient>
        <radialGradient id="gd_verdict_moon" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stop-color="rgba(159,212,168,0.5)"/>
          <stop offset="1" stop-color="rgba(159,212,168,0)"/>
        </radialGradient>
        <linearGradient id="gd_verdict_ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#16281a"/>
          <stop offset="1" stop-color="#070d08"/>
        </linearGradient>
        <linearGradient id="gd_verdict_stone" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#4a5a46"/>
          <stop offset="0.35" stop-color="#3f4a3c"/>
          <stop offset="1" stop-color="#2e3a2c"/>
        </linearGradient>
        <linearGradient id="gd_verdict_door" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#241709"/>
          <stop offset="1" stop-color="#170e06"/>
        </linearGradient>
        <radialGradient id="gd_verdict_way" cx="0.5" cy="0.62" r="0.75">
          <stop offset="0" stop-color="#eaffdc"/>
          <stop offset="0.3" stop-color="#b7e8a8"/>
          <stop offset="0.65" stop-color="#4f7a4a"/>
          <stop offset="1" stop-color="#142415"/>
        </radialGradient>
        <linearGradient id="gd_verdict_beam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="rgba(159,212,168,0.16)"/>
          <stop offset="1" stop-color="rgba(159,212,168,0)"/>
        </linearGradient>
        <radialGradient id="gd_verdict_stoneglow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stop-color="rgba(255,224,138,0.22)"/>
          <stop offset="1" stop-color="rgba(255,224,138,0)"/>
        </radialGradient>
        <radialGradient id="gd_verdict_mote" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stop-color="#fff6d8"/>
          <stop offset="0.5" stop-color="#ffe08a"/>
          <stop offset="1" stop-color="rgba(255,224,138,0)"/>
        </radialGradient>
      </defs>

      <foreignObject x="0" y="0" width="1600" height="900"><video xmlns="http://www.w3.org/1999/xhtml" autoplay loop muted playsinline poster="art/verdict.webp" style="width:100%;height:100%;object-fit:cover;display:block;"><source src="art/verdict.mp4" type="video/mp4"/></video></foreignObject>

      <g data-mount="floor">
        ${shadow(1255, 676, 230, 18)}
        ${sealed ? doorWayOpen() : doorLeavesSealed()}
        <path d="M1070 672 L1070 300 Q1070 172 1255 150 Q1440 172 1440 300 L1440 672"
          fill="none" stroke="#3a2a1c" stroke-width="34" stroke-linecap="round"/>
        <path d="M1070 672 L1070 300 Q1070 172 1255 150 Q1440 172 1440 300 L1440 672"
          fill="none" stroke="#4a3626" stroke-width="20"/>
        <circle cx="1082" cy="380" r="7" fill="#223a26" opacity="0.8"/>
        <circle cx="1432" cy="330" r="7" fill="#223a26" opacity="0.8"/>
        <circle cx="1160" cy="176" r="6" fill="#223a26" opacity="0.8"/>
      </g>

      <path d="M296 212 Q360 198 428 202" stroke="#3a2a1c" stroke-width="9" fill="none" stroke-linecap="round"/>
      <path d="M356 206 Q344 186 352 164 Q358 148 372 146 Q384 145 388 156 Q394 150 398 156 Q395 162 388 164
        Q392 176 384 192 Q378 202 370 206 Z" fill="${SIL}"/>
      <path d="M362 204 Q356 240 348 264" stroke="${SIL}" stroke-width="6" fill="none" stroke-linecap="round"/>
      <path d="M369 205 Q367 242 363 268" stroke="${SIL}" stroke-width="4.6" fill="none" stroke-linecap="round"/>
      ${eye(374, 157, 2.6)}
      <path d="M140 352 Q400 306 640 336" stroke="#3a2a1c" stroke-width="26" fill="none" stroke-linecap="round"/>
      <path d="M140 348 Q400 302 640 332" stroke="#4a3626" stroke-width="9" fill="none" opacity="0.6"/>
      <path d="M310 322 Q314 296 352 290 Q372 286 396 290 Q416 272 434 276 L438 264 L448 262 L452 272
        L462 270 L468 278 Q486 282 490 298 Q492 312 476 316 Q450 322 424 318 Q380 326 340 324 Q316 326 310 322 Z" fill="${SIL}"/>
      <path d="M312 320 Q286 366 300 408 Q306 426 322 420" stroke="${SIL}" stroke-width="9" fill="none" stroke-linecap="round"/>
      ${eye(455, 288, 3)} ${eye(468, 290, 3)}
      <path d="M300 654 Q298 622 330 612 Q360 604 396 610 Q424 614 434 630 Q446 634 452 644 Q456 652 448 656
        L442 664 Q436 668 432 662 Q420 668 396 668 L390 676 L382 676 L380 668 L336 668 L332 676 L324 676
        L322 666 Q304 664 300 654 Z" fill="${SIL}"/>
      <path d="M334 612 L330 600 L342 606 Z" fill="${SIL}"/>
      <path d="M356 608 L354 596 L366 602 Z" fill="${SIL}"/>
      ${eye(418, 632, 2.6)}
      <path d="M1230 150 Q1226 112 1240 92 Q1250 80 1258 78 L1254 66 L1260 58 L1264 70 L1270 58 L1276 67
        L1271 79 Q1284 84 1290 96 Q1300 114 1294 150 Z" fill="${SIL}"/>
      <path d="M1240 92 Q1230 94 1235 101 Q1241 99 1242 94 Z" fill="${SIL}"/>
      <path d="M1228 110 Q1214 132 1222 152 L1234 150 Q1226 130 1234 112 Z" fill="${SIL}"/>
      <path d="M1296 110 Q1310 132 1302 152 L1290 150 Q1298 130 1290 112 Z" fill="${SIL}"/>
      <path d="M1244 150 l-4 8 M1252 150 l0 9 M1276 150 l4 8" stroke="${SIL}" stroke-width="3" stroke-linecap="round"/>
      ${eye(1252, 88, 2.6)} ${eye(1268, 88, 2.6)}
      <path d="M1544 690 Q1528 520 1538 346" stroke="#3a2a1c" stroke-width="24" fill="none" stroke-linecap="round"/>
      <ellipse cx="1536" cy="566" rx="44" ry="15" fill="${SIL}"/>
      <ellipse cx="1534" cy="538" rx="40" ry="14" fill="${SIL}"/>
      <ellipse cx="1536" cy="511" rx="35" ry="13" fill="${SIL}"/>
      <ellipse cx="1533" cy="487" rx="29" ry="12" fill="${SIL}"/>
      <path d="M1522 482 Q1498 462 1506 438 Q1510 428 1520 428" stroke="${SIL}" stroke-width="11" fill="none" stroke-linecap="round"/>
      <ellipse cx="1524" cy="427" rx="13" ry="8" fill="${SIL}"/>
      ${eye(1519, 424, 1.8)} ${eye(1529, 424, 1.8)}
      <ellipse cx="1008" cy="668" rx="58" ry="18" fill="#274a2c" transform="rotate(-8 1008 668)"/>
      <path d="M956 676 Q1008 656 1060 662" stroke="#1b331f" stroke-width="2" fill="none"/>
      <path d="M986 656 Q998 648 1012 650" stroke="${SIL}" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M1012 650 L1020 638" stroke="${SIL}" stroke-width="3.4" stroke-linecap="round"/>
      <path d="M1017 636 L1027 638 L1021 628 Z" fill="${SIL}"/>
      <path d="M1018 642 Q1008 636 1010 628 M1021 643 Q1014 634 1018 626" stroke="${SIL}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      <path d="M1006 651 L1002 660 M1014 651 L1013 660" stroke="${SIL}" stroke-width="2" stroke-linecap="round"/>
      ${eye(1019, 633, 1.5)} ${eye(1024, 634, 1.5)}

      ${shadow(830, 708, 300, 40)}
      <ellipse cx="830" cy="690" rx="270" ry="50" fill="url(#sk_basalt)" stroke="#14130f" stroke-width="4"/>
      <ellipse cx="830" cy="684" rx="224" ry="38" fill="#4b4a40" opacity="0.6"/>
      ${revealed ? `<ellipse cx="835" cy="560" rx="200" ry="130" fill="url(#gd_verdict_stoneglow)" class="glow"/>` : ''}
      <image href="art/verdict-stone.webp" x="712" y="474" width="248" height="182" preserveAspectRatio="xMidYMax meet"/>
      ${[560, 585, 610].map(y => `
        <path d="M752 ${y} q11 -6 22 0 t22 0 t22 0 t22 0 t22 0 t22 0 t22 0"
          fill="none" stroke-width="2.6" stroke-linecap="round"
          ${revealed ? `stroke="#ffe08a" class="verdict-carve"` : `stroke="#4d5c48" opacity="0.5"`}/>`).join('')}
      ${pod ? `<g>
        <ellipse cx="782" cy="505" rx="15" ry="10" fill="#d1a53f" stroke="#9a6f24" stroke-width="2"/>
        <path d="M772 501 Q782 496 792 501" stroke="#ffe9b0" stroke-width="1.6" fill="none"/>
        <ellipse cx="782" cy="505" rx="22" ry="15" fill="url(#gd_verdict_mote)" opacity="0.35"/>
      </g>` : ''}
      ${mapPlaced ? `<g transform="rotate(-3 865 507)">
        <rect x="800" y="486" width="150" height="42" rx="3" fill="#e4f0d0" stroke="#b9c79b" stroke-width="2"/>
        <path d="M810 512 Q840 496 872 508 T932 504" stroke="#6b4f37" stroke-width="1.6" fill="none"/>
        <path d="M814 520 Q850 506 886 516 T942 512" stroke="#6b4f37" stroke-width="1.4" fill="none" opacity="0.8"/>
        <circle cx="876" cy="502" r="3" fill="#5aa552"/>
        ${sealed ? `
          <path d="M812 496 q10 6 20 2 q10 -4 20 2 q10 6 20 2 q10 -4 20 2 q10 6 20 2" stroke="#46655a" stroke-width="1.8" fill="none"/>
          <path d="M818 526 q12 -6 24 -2 q12 4 24 -2 q12 -6 24 -2 q12 4 24 -2" stroke="#46655a" stroke-width="1.8" fill="none"/>
          <path d="M826 502 l6 6 m0 -6 l-6 6 M902 514 l6 6 m0 -6 l-6 6" stroke="#4f5c48" stroke-width="1.4"/>
          <circle cx="932" cy="520" r="9" fill="#a3541f" stroke="#7d3a12" stroke-width="2"/>
          <circle cx="932" cy="520" r="4" fill="none" stroke="#e2b06a" stroke-width="1.2" opacity="0.85"/>
          <circle cx="932" cy="520" r="15" fill="url(#gd_verdict_mote)" opacity="0.3"/>` : ''}
      </g>` : ''}
      ${glyph(740, pod, `<ellipse cx="740" cy="710" rx="9" ry="6.5"/><path d="M736 710 L744 710"/>`)}
      ${glyph(795, word, `<circle cx="795" cy="712" r="3"/><path d="M800 706 q5 6 0 12 M804 703 q7 9 0 18"/>`)}
      ${glyph(860, sealed, `<rect x="852" y="704" width="16" height="12" rx="1"/><path d="M852 710 Q860 706 868 710"/>`,
        mapPlaced ? '#d1a53f' : null)}
      ${glyph(915, sealed, `<path d="M908 718 L908 708 Q915 700 922 708 L922 718"/>`)}

      <ellipse cx="420" cy="796" rx="430" ry="58" fill="rgba(159,212,168,0.05)" class="fog"/>
      <ellipse cx="1160" cy="826" rx="480" ry="62" fill="rgba(159,212,168,0.07)" class="fog reverse"/>
      <ellipse cx="820" cy="748" rx="330" ry="42" fill="rgba(159,212,168,0.04)" class="fog"/>

      <g class="sway slow">
        <path d="M-10 900 Q40 780 20 690 Q60 770 60 830 Q90 750 80 700 Q110 780 100 850 Q130 800 140 760 L150 900 Z" fill="#08110a"/>
      </g>
      <g class="sway slow">
        <path d="M1610 900 Q1560 790 1580 700 Q1540 780 1540 840 Q1510 760 1520 710 Q1490 790 1500 856 Q1470 810 1460 770 L1450 900 Z" fill="#08110a"/>
      </g>

      <g class="verdict-fly1">
        ${FLIES.filter((_, i) => i % 2 === 0).map(m =>
          `<circle cx="${m.x}" cy="${m.y}" r="${m.r}" fill="#ffe08a" opacity="${Math.min(0.95, m.o + flyBoost)}"/>`).join('')}
      </g>
      <g class="verdict-fly2">
        ${FLIES.filter((_, i) => i % 2 === 1).map(m =>
          `<circle cx="${m.x}" cy="${m.y}" r="${m.r}" fill="#ffe08a" opacity="${Math.min(0.95, m.o + flyBoost)}"/>`).join('')}
      </g>
      <circle cx="520" cy="340" r="5" fill="url(#gd_verdict_mote)" class="glow fast"/>
      <circle cx="905" cy="248" r="5" fill="url(#gd_verdict_mote)" class="glow fast"/>
      <circle cx="1180" cy="726" r="4.4" fill="url(#gd_verdict_mote)" class="glow fast"/>

      <path d="M0 900 L0 864 Q800 906 1600 864 L1600 900 Z" fill="#04070d"/>
    </svg>`;
  },

  hotspots(state) {
    const f = state.flags;
    const spots = [];

    spots.push({
      id: 'stone', x: 690, y: 430, w: 300, h: 240,
      label: f.verdict_revealed ? 'האבן הדוברת' : 'האבן המגולפת',
      onInteract(game) { stoneInteract(game); },
    });

    spots.push({
      id: 'doors', x: 1070, y: 210, w: 360, h: 440,
      label: f.verdict_mapSealed ? 'הדרך — המסדרון הירוק' : 'דלתות השורשים',
      onInteract(game) { doorsInteract(game); },
    });

    if (f.verdict_revealed) {
      spots.push({
        id: 'rite_carvings', x: 700, y: 676, w: 280, h: 78, label: 'הטקס, חרוט',
        onInteract(game) {
          game.dialog({
            title: 'טקס פסק הדין',
            html: carved('חרוט לתוך הבמה',
              '&ldquo;ראשונה, השקר &mdash; הראי לבית הדין שאת יודעת אמת ממראית עין.<br>'
              + 'שנייה, המילה &mdash; אמרי את המילה המסוככת על כל שבט.<br>'
              + 'שלישית, המפה &mdash; פרשי אותה והישבעי שהיא כוזבת, תחת חותם.<br>'
              + 'אחרונה, הדרך.&rdquo;')
              + '<p style="margin-top:10px; color:var(--text-dim); font-style:italic;">ארבעה סמלים '
              + 'מתחת למילים — תרמיל, פה באמצע דיבור, מפה מקופלת, קשת פתוחה — כל אחד מחכה '
              + 'להידלק. גמל השלמה, במרחק הושטת יד על עלהו, זכה במושב הטוב ביותר '
              + 'באולם וברור שהוא יודע זאת.</p>',
          });
        },
      });
    }

    spots.push({
      id: 'harpy_crown', x: 1150, y: 50, w: 210, h: 130, label: 'ההרפיה, הגבוהה ביותר',
      onInteract(game) {
        game.journal.add('verdict_gallery', {
          title: 'בית הדין בישיבה (שורשי פסק הדין)', category: 'note',
          html: `<div class="leaf-tablet"><div class="leaf-title">הערת שדה — היציע</div>
            ההרפיה תפסה את כתר הדלתות — המושב הגבוה ביותר באולם, ואיש אינו
            מערער על כך. <em>כמובן:</em> בית הדין קורא מן השמיים מטה. ואי שם מתחת
            לכל השאר יושב סניגור שמתעקש לומר את המילה האחרונה.</div>`,
        });
        game.say('ההרפיה צופה מכתר הדלתות, גבוה מכל דבר מלבד החופה עצמה. בית הדין קורא מן השמיים מטה — את זוכרת שהבמה ליד הטוטם אמרה זאת, וההרפיה בהחלט מסכימה עם סידור הישיבה.');
      },
    });

    spots.push({
      id: 'gallery_left', x: 250, y: 150, w: 330, h: 400, label: 'בית הדין הצופה',
      onInteract(game) {
        game.say('היגואר שרוע לאורך הענף, זנבו מתנודד כמטרונום של מי שיש לו את כל הלילה. על הענף מעליו, הארה — הגוזל מהבריכה, היית נשבעת, צמח בשלושים סנטימטרים של ביטחון עצמי. מתחתם עומד הטפיר בערפל כמו רהיט סבלני. איש אינו ממצמץ. בתי דין אינם ממצמצים.');
      },
    });

    spots.push({
      id: 'boa_coil', x: 1455, y: 365, w: 135, h: 240, label: 'הבואה, מפותלת',
      onInteract(game) {
        game.say('הבואה כרוכה סביב שורש עבה ממך, סנטרה נח על פיתולה העליון, והיא מביטה בך בתשומת הלב המתונה של דבר שכבר מדד אותך פעמיים. מנקודת המבט של בית הדין, זו כנראה רק בדיקת נאותות.');
      },
    });

    spots.push({
      id: 'jurors', plate: 'החופה מוארת הגחליליות', x: 620, y: 300, w: 320, h: 110, label: 'המושבעים הגחליליות',
      onInteract(game) {
        game.say('עשרת אלפים גחליליות גודשות את היציעים, והן אינן מרפרפות סתם — הן יושבות. כשאת מעבירה משקל מרגל לרגל, האור נע איתך, כפי שקהל מפנה את ראשו. את מתאפקת לא ליישר את החולצה. את מיישרת אותה בכל זאת.');
      },
    });

    return spots;
  },

  hints(state) { return HINTS[riteStep(state.flags)]; },
  hintContext(state) { return riteStep(state.flags); },

  onEnter(game) {
    const f = game.state.flags;
    if (!f.verdict_revealed) {
      game.say('גאס — שהייתה לו עצה לכל קורי עכביש, לכל שלולית ולהד אחד לא מחמיא — אינו אומר דבר. הוא מיישר את הצווארון שלו. פעמיים.');
    } else if (!f.verdict_mapSealed) {
      game.say('הטקס ניצב בדיוק היכן שהנחת אותו. האבן זוכרת; אבנים מצטיינות בכך במיוחד.');
    }
  },
};

function playReveal(game) {
  game.setFlag('verdict_revealed');
  game.playSfx('stone');
  game.refreshScene();

  game.journal.add('verdict_summons', {
    title: 'הזימון (שורשי פסק הדין)', category: 'note',
    html: carved('האבן הדוברת',
      '&ldquo;בית הדין של הפרא מזמן את עורכת המפות. המשפט אינו מתחיל. '
      + 'המשפט מסתיים &mdash; העדות נגבתה בשער, בבריכה, בחורשה, '
      + 'בטוטם, בכנף ובמאזניים.&rdquo;'),
  });
  game.journal.add('verdict_price', {
    title: 'מחיר פסק הדין', category: 'note',
    html: carved('האבן הדוברת', '&ldquo;העמק חי רק כל עוד הוא נשאר מחוץ למפה.&rdquo;')
      + '<p style="margin-top:10px;">גאס עתר בפני בית הדין לזמן מודדת במקום לענות '
      + 'לזיכיון בדרך הישנה, והימר בצווארון הסניגור שלו על כך שבת אנוש תעמוד בעדות. '
      + 'הוא לא ידע מה המחיר. גם את לא ידעת. המחיר הוא הסקר.</p>',
  });
  game.journal.add('verdict_rite', {
    title: 'טקס פסק הדין', category: 'note',
    html: carved('חרוט לתוך הבמה',
      '&ldquo;ראשונה, השקר &mdash; הראי לבית הדין שאת יודעת אמת ממראית עין.<br>'
      + 'שנייה, המילה &mdash; אמרי את המילה המסוככת על כל שבט.<br>'
      + 'שלישית, המפה &mdash; פרשי אותה והישבעי שהיא כוזבת, תחת חותם.<br>'
      + 'אחרונה, הדרך.&rdquo;'),
  });

  const knewAlready = game.state.journal.some(e =>
    /תהלוכת|תהלוכה|נאשמים|procession|defendant/i.test(`${e.title || ''} ${e.html || ''}`));

  const d4 = () => game.dialog({
    title: 'התיעוד',
    html: `<p>את חושבת על כל מה שהיומן שמר בשקט: מצפן שהסתובב
        מאז שהאדמה בלעה אותך. סימני שביל שהגלידו כאילו חלפו שנים בן לילה. גוזל
        שמתחנן בקולך המוקלט עצמו. מפת קליפה של <em>העמק שלך</em> מתחת לטחב
        עתיק יותר מהזיכיון. החריטה החדשה ביותר על טוטם השיניים — דמות אנושית, תרמיל
        ושרשרת מדידה, החתכים עדיין חיוורים. תהלוכה של בני אדם המובלים מתחת למאזניים מגולפים.
        ומצפן פליז על שולחן מעשרות: <strong>טי. ואנס — 1911</strong>. סקר שמעולם לא הוגש.
        מודד שמעולם לא שב.</p>
      <p style="margin-top:10px;"><em>${knewAlready
        ? '"ידעת. טוב. אז בואי נסיים זאת כראוי."'
        : '"הכול היה רשום בתיק מאז השער, מאיה. עייני בו כרצונך — בית הדין אולי מחמיר, אבל הוגן. הוגן עד אימה ובלי ויתורים."'}</em>
        &mdash; גאס, בשקט, מראש האבן.</p>`,
    buttons: [{
      label: 'שמעי את הטקס', class: 'btn-primary',
      onClick: () => game.dialog({
        title: 'טקס פסק הדין',
        html: carved('חריטות הבמה, מתמלאות באור',
          '&ldquo;ראשונה, השקר &mdash; הראי לבית הדין שאת יודעת אמת ממראית עין.<br>'
          + 'שנייה, המילה &mdash; אמרי את המילה המסוככת על כל שבט.<br>'
          + 'שלישית, המפה &mdash; פרשי אותה והישבעי שהיא כוזבת, תחת חותם.<br>'
          + 'אחרונה, הדרך.&rdquo;'),
        buttons: [{
          label: 'גשי אל האבן', class: 'btn-primary',
          onClick: () => {
            game.refreshScene();
            game.say('גאס מדלג מטה ותופס את מקומו לצידך, קטן וזקוף גב, סניגור לצד הספסל. "על רגלייך, אם כן. ארבעה צעדים מפרידים בין הלקוחה שלי לבין האוויר הפתוח — ואני אתנגד בקול רם אם בית הדין יאיץ באחד מהם."');
          },
        }],
      }),
    }],
  });

  const d3 = () => game.dialog({
    title: 'המחיר',
    html: carved('האבן הדוברת', '&ldquo;העמק חי רק כל עוד הוא נשאר מחוץ למפה.&rdquo;')
      + `<p style="margin-top:10px;">גאס נעמד דומם מאוד על ראש האבן. הרעמה שלו, לשם שינוי,
        אינה נפרשת.</p>
      <p><em>"...את החלק הזה,"</em> הוא אומר בשקט, <em>"לא ידעתי. בית הדין אינו מגלה
        לסניגור את גזר הדין. רק את סדר הדין. הסקר שלך, מאיה שקד — מחיר פסק הדין הוא
        הדבר שלמענו באת לכאן. זה נופל על שנינו יחד, ואני מצטער, והייתי עותר שוב
        כבר מחר."</em></p>`,
    buttons: [{ label: 'המבחנים — כל זה היה עדות?', class: 'btn-primary', onClick: d4 }],
  });

  const d2 = () => game.dialog({
    title: 'וידוי הסניגור',
    html: `<p>גאס מטפס על האבן הדוברת — במתינות, ברשמיות, כעורך דין הניגש אל הדוכן —
        ומסתובב להביט בך כשצווארונו הקטן מיושר.</p>
      <p><em>"סניגור הנאשמת. אמרתי לך בנשימתי הראשונה, ומעולם לא דיברתי בדימויים.
        ב־1911 שלחה חברת הזיכיון מודד, והעמק ענה בדרך הישנה. שאלי את ואנס איך עבדה הדרך
        הישנה — אוי, אינך יכולה. כך בדיוק עבדה הדרך הישנה."</em></p>
      <p><em>"אז כששרשראות המדידה של החברה שלך חזרו, עתרתי בפני בית הדין: זמנו עורכת מפות
        במקום זאת. הניחו לבת אנוש לעמוד בעדות. בית הדין שאל על מה אהמר תמורת בת אנוש.
        הימרתי על הצווארון."</em> הוא נוגע בו, פעם אחת. <em>"הצווארון, מאיה. עכשיו את מבינה
        סוף סוף את כובד המשקל."</em></p>`,
    buttons: [{ label: 'והמחיר?', class: 'btn-primary', onClick: d3 }],
  });

  game.playSfx('bell');
  game.dialog({
    title: 'האבן הדוברת',
    html: `<p>החריטות מתמלאות באור גחליליות מול עינייך — אות אחר אות, שורה אחר שורה,
        כמו דבר הקורא את עצמו מתוך שינה.</p>`
      + carved('האבן הדוברת',
        '&ldquo;בית הדין של הפרא מזמן את עורכת המפות. המשפט אינו מתחיל. '
        + 'המשפט מסתיים &mdash; העדות נגבתה בשער, בבריכה, בחורשה, '
        + 'בטוטם, בכנף ובמאזניים.&rdquo;'),
    buttons: [{ label: 'עדות—?', class: 'btn-primary', onClick: d2 }],
  });
}

function stoneInteract(game) {
  const f = game.state.flags;

  if (!f.verdict_revealed) { playReveal(game); return; }

  if (!f.verdict_podPlaced) {
    if (game.selectedItem === 'hollow_pod') {
      game.useSelected();
      game.setFlag('verdict_podPlaced');
      game.playSfx('stone');
      game.refreshScene();
      game.say('את מניחה את התרמיל החלול על האבן הדוברת — זהב מעל אוויר, השקר שנשמר כראיה — והחריטות מבהיקות סביבו כבית משפט הרוכן קדימה. ראשונה, השקר: נרשם בפרוטוקול.');
    } else if (game.selectedItem) {
      game.say('האבן אינה מתחממת לקראתו. ראשונה, השקר — בית הדין רוצה הוכחה שאת יודעת להבחין בין אמת למראית עין, ואת אוחזת במוצג הלא נכון.');
    } else {
      game.dialog({
        title: 'ראשונה: השקר',
        html: carved('האבן הדוברת',
          '&ldquo;ראשונה, השקר. הראי לבית הדין שאת יודעת אמת ממראית עין.&rdquo;')
          + '<p style="margin-top:10px; color:var(--text-dim); font-style:italic;">שקע רדוד '
          + 'בגודל תרמיל קקאו נפתח בראש האבן. נשאת איתך החוצה מאולם המעשר בדיוק '
          + 'זיוף מוכח אחד.</p>',
      });
    }
    return;
  }

  if (!f.verdict_wordSpoken) {
    if (game.selectedItem) {
      game.say('עדיין לא — שנייה היא המילה. האבן מחכה לשמוע, לא להחזיק. רוקני את ידייך ודברי.');
      return;
    }
    openWordPuzzle(game);
    return;
  }

  if (!f.verdict_mapPlaced) {
    if (game.selectedItem === 'survey_map') {
      game.useSelected();
      game.setFlag('verdict_mapPlaced');
      game.playSfx('page');
      game.refreshScene();
      game.say('את פורשת את סקר רביע תשע על פני האבן הדוברת — שלושה ימים מהעבודה הטובה ביותר שלך, עיקול הנהר, צלקת האבן, הקפוק הגדול מסומן — ובית הדין כולו פולט נשיפה למראה עצמו, משורטט. גאס אינו מסיט מבט. גם את לא.');
    } else if (game.selectedItem === 'oath_seal_paste') {
      game.say('החותם סבלני; שבועות זקוקות למשהו להישבע עליו. שלישית, המפה — פרשי קודם את הסקר.');
    } else if (game.selectedItem) {
      game.say('האבן מסיטה את אורה, אדישה. שלישית, המפה — היא מבקשת את הדבר שבאת לעמק הזה כדי ליצור.');
    } else {
      game.dialog({
        title: 'שלישית: המפה',
        html: carved('האבן הדוברת',
          '&ldquo;שלישית, המפה. פרשי אותה והישבעי שהיא כוזבת, תחת חותם.&rdquo;')
          + '<p style="margin-top:10px; color:var(--text-dim); font-style:italic;">מפת הסקר שלך '
          + 'נסעה בתרמילך מאז הבולען. משקלה אפס. מעולם לא שקלה יותר.</p>',
      });
    }
    return;
  }

  if (!f.verdict_mapSealed) {
    if (game.selectedItem === 'oath_seal_paste') {
      game.useSelected();
      game.setFlag('verdict_mapSealed');
      game.refreshScene();
      sealBeat(game);
    } else if (game.selectedItem === 'beeswax_lump' || game.selectedItem === 'ochre_pot') {
      game.say('חריטת האבן מדויקת: "שעווה ואוכרה, נעשות לאחת." חומרים גולמיים אינם נשבעים שבועה — לושי אותם יחד בתרמיל שלך קודם, אחד על גבי האחר.');
    } else if (game.selectedItem === 'vance_compass') {
      game.say('את מניחה את שפת הפליז לאורך קווי הגובה שלך. סרגל משובח — הדבר המשובח ביותר שהשאיר ואנס. אך השרטוט מחדש מושבע בחותם: שעווה ואוכרה, נעשות לאחת.');
    } else if (game.selectedItem) {
      game.say('לא זה. הסקר פרוש וממתין; מה שהאבן מבקשת עכשיו הוא החותם — שעווה ואוכרה, נעשות לאחת.');
    } else {
      game.dialog({
        title: 'הישבעי שהיא כוזבת',
        html: carved('האבן הדוברת', '&ldquo;הישבעי שהיא כוזבת. שעווה ואוכרה, נעשות לאחת.&rdquo;')
          + '<p style="margin-top:10px; color:var(--text-dim); font-style:italic;">הסקר מחכה '
          + 'על האבן. קווים כוזבים זקוקים לסרגל, ושבועה זקוקה לחותם — שעוות דבורים '
          + 'ואוכרה, נילושות לאחת, אם עדיין לא עשית זאת.</p>',
      });
    }
    return;
  }

  game.say('האבן שקטה עכשיו — התרמיל, המילה, השקר החתום של מפה. התיק שלם, והדבר היחיד שעמד בינך לבין אוויר הלילה עומד פתוח.');
}

function openWordPuzzle(game) {
  game.journal.add('verdict_wordrule', {
    title: 'כלל האבן (שורשי פסק הדין)', category: 'note',
    html: carved('חרוט על האבן הדוברת', WORD_RULE),
  });

  game.openPuzzle({
    id: 'verdict_word',
    title: 'שנייה: המילה',
    wide: false,
    render(body, api) {
      body.innerHTML = `
        <div class="puzzle-hero" style="background-image:url(art/pz-roots.webp)"></div>
        ${carved('חרוט על האבן הדוברת', WORD_RULE)}
        <p class="puzzle-desc">שישה אסימוני משפט שמורים ביומן שלך, כל אחד יצור ואות לטינית.
          סדר הטוטם רשום בתיעוד: מן השמיים מטה. והסניגור — החריג זהוב־הרעמה של בית הדין עצמו —
          מדבר אחרון.</p>
        <div class="puzzle-row" dir="ltr"><input class="puzzle-input" id="vd-word" maxlength="24"
          placeholder="canopy" autocomplete="off" spellcheck="false" style="text-align:center;"/></div>
        <div class="puzzle-row"><button class="btn btn-primary" id="vd-speak">אמרי אותה</button></div>
        <div class="puzzle-feedback"></div>`;

      const input = body.querySelector('#vd-word');
      const attempt = () => {
        const v = (input.value || '').trim().toLowerCase();
        if (!v) { api.setFeedback('בית הדין ממתין. שתיקה אינה מילה.', 'bad'); return; }
        if (v === WORD) {
          game.setFlag('verdict_wordSpoken');
          api.solved({ message: '"CANOPY — חופה," את אומרת — ועשרת אלפים גחליליות פועמות יחד פעם אחת, בהירות כצהרי יום למשך פעימת לב יחידה. המילה המסוככת על כל שבט. שנייה, המילה: נרשמה בפרוטוקול.' });
          game.refreshScene();
        } else {
          api.fail('הגחליליות מתעמעמות במדרגה מנומסת אחת. זו אינה המילה שהאסימונים מאייתים.');
        }
      };
      body.querySelector('#vd-speak').addEventListener('click', attempt);
      input.addEventListener('keydown', (e) => { if (e.key === 'Enter') attempt(); });
      setTimeout(() => input.focus(), 60);
    },
  });
}

function sealBeat(game) {
  game.playSfx('pour');
  game.journal.add('verdict_sealed', {
    title: 'הסקר, משורטט מחדש וחתום', category: 'note',
    html: `<div class="leaf-tablet"><div class="leaf-title">הערת שדה — רשומה אחרונה</div>
      רביע תשע, משורטט מחדש בשקר לאורך קצה המצפן של ואנס וחתום באוכרה ובשעווה:
      ביצת הצפה, דרדרת, מי יתושים. דבר שאינו ראוי לכריתה. דבר שאינו ראוי להובלה.
      השקר האמיתי ביותר שתציירי אי פעם.</div>`,
  });
  game.dialog({
    title: 'השרטוט מחדש',
    html: `<p>את פורשת את כף ידך על שלושה ימים מהעבודה הטובה ביותר שלך — המפה האמיתית ביותר שיצרת
        מעודך — ואז מוציאה את מצפן הפליז של ואנס ועושה את העבודה הגרועה ביותר בקריירה שלך,
        בצורה מופלאה.</p>
      <p>קצה מצפנו של האיש המת משמש סרגל נהדר. את מסמנת לאורכו את קווי הגובה הכוזבים, קו
        אחר קו: הנהר מיושר לפיתולים חסרי תועלת, מדרונות העץ הטוב קבורים תחת דרדרת,
        עץ הקפוק האדיר טובע בביצת הצפה שמעולם לא הייתה קיימת וכעת תתקיים תמיד. רביע
        תשע הופך למי יתושים ולאבן חסרת ערך — דבר שאינו ראוי לכריתה, דבר שאינו שווה את
        דמי ההובלה.</p>
      <p>אז מגיעים שעוות הדבורים והאוכרה, נילושים בחום בין כפות ידייך ונלחצים אל הפינה. החותם נוטל
        את טביעת אגודלך כחתימה.</p>
      ${carved('האבן הדוברת', '&ldquo;כך הושבע. כך נחתם. העמק נשאר מחוץ למפה.&rdquo;')}
      <p style="margin-top:10px;"><em>"לפרוטוקול,"</em> אומר גאס, אי שם ליד מרפקך ובקול
        צרוד באופן חשוד, <em>"הלקוחה שלי מזייפת מסמכי מדידה באופן מרהיב. ובית הדין
        ירשום לפניו שהצווארון נשאר במקומו."</em></p>`,
    buttons: [{
      label: 'פני אל הדלתות', class: 'btn-primary',
      onClick: () => {
        game.playSfx('creak');
        game.say('צליל כמו יער שמקבל החלטה — שורש אחר שורש, קשר אחר קשר, הדלתות האדירות פורמות את עצמן ונפתחות אל מסדרון של אור ירוק, ועשרת אלפים גחליליות מחזיקות אותו פתוח. אחרונה, הדרך.');
      },
    }],
  });
}

function doorsInteract(game) {
  const f = game.state.flags;

  if (!f.verdict_revealed) { playReveal(game); return; }

  if (!f.verdict_mapSealed) {
    const owed = !f.verdict_podPlaced ? 'השקר'
      : !f.verdict_wordSpoken ? 'המילה'
      : 'המפה, מושבעת ככוזבת וחתומה';
    game.say(`גאס מתנדנד אל שורשי הדלת ונתלה שם כמשגיח קטנטן ובלתי ניתן להזזה. "התנגדות. הטקס חלקי — בית הדין טרם קיבל את ${owed}. האבן, סניגורית. נסיים זאת כראוי או שלא נסיים כלל."`);
    return;
  }

  if (walkingOut) return;
  walkingOut = true;
  game.say('את פוסעת אל המסדרון הירוק כשהסניגור שלך רוכב על כתפך, ועשרת אלפים גחליליות מחזיקות את הדרך פתוחה — ובית הדין של הפרא, שפסק דינו שולם במלואו, נותן לך ללכת.');
  game.completeRoom({ delay: 700 });
}
