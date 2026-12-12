// משפט 6 — אולם המעשר (The Tithe Hall). שיא 2: שקילת זיוף תחת מגבלת שאילתות.
// שמונה תרמילי קקאו מוזהבים (I–VIII), אחד חלול: תרמילי אמת שוקלים 10, החלול 7.
// המאזניים עונים פעמיים בכל טקס, ואז נרדמים; כל התחלה מחדש משבצת מחדש
// את התרמיל החלול לפי SEQ[riteCount % 8].
// שלב 1: חברי את הכף הקרועה בחבל הגפן (tithehall_scaleStrung).
// אסימון 6 (OCELOT, "A") על שולחן המנחות. המצפן של ואנס: פריט נלקח + רמז מטרים.

import { registerItems } from '../../../shared/js/items.js';
import { kitDefs, shadow } from '../../../shared/js/scenekit.js';

registerItems({
  vance_compass: {
    name: 'המצפן של ואנס',
    description: 'פליז כבד, מחט דוממת כבר מזמן. חרוט עליו: טי. ואנס — 1911. סקר הייסוד מעולם לא הוגש; המודד מעולם לא נמצא.',
    icon: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
      <rect x="20" y="4" width="8" height="7" rx="2" fill="#a07c2c"/>
      <circle cx="24" cy="8" r="2.5" fill="none" stroke="#7a5a20" stroke-width="1.5"/>
      <circle cx="24" cy="27" r="17" fill="#d1a53f" stroke="#7a5a20" stroke-width="2.5"/>
      <circle cx="24" cy="27" r="11.5" fill="#e4f0d0"/>
      <path d="M24 17.5 L27 27 L24 36.5 L21 27 Z" fill="#8a2f2f"/>
      <path d="M24 17.5 L27 27 L21 27 Z" fill="#b34040"/>
      <circle cx="24" cy="27" r="2" fill="#4a3626"/>
      <path d="M13 38 L17 34 M35 38 L31 34" stroke="#7a5a20" stroke-width="1.5"/>
    </svg>`,
  },
  hollow_pod: {
    name: 'התרמיל החלול',
    description: 'זהב מעל אוויר — השקר, נשמר כראיה. קל מן האמת בשלוש מידות בדיוק.',
    icon: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="24" cy="27" rx="13" ry="17" fill="#d1a53f" stroke="#8a6a24" stroke-width="2"/>
      <path d="M18 13 Q13 27 18 41 M30 13 Q35 27 30 41" stroke="#8a6a24" stroke-width="1.5" fill="none"/>
      <path d="M24 10 L24 44" stroke="#8a6a24" stroke-width="1.5"/>
      <path d="M24 10 Q22 5 17 5" stroke="#5aa552" stroke-width="2.5" fill="none"/>
      <ellipse cx="19.5" cy="19" rx="3" ry="5" fill="#ffe08a" opacity="0.75"/>
      <path d="M27 22 L30 28 L27 34" stroke="#7a5a20" stroke-width="1" fill="none"/>
    </svg>`,
  },
});

const SEQ = [6, 3, 8, 1, 5, 2, 7, 4];
const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];
const PODX = [920, 970, 1020, 1070, 1120, 1170, 1220, 1270];

const SCALE_DX = -330, SCALE_DY = 50;
const TABLE_DX = -120, TABLE_DY = -198;
const OLD_DX = -200, OLD_DY = 40;
const FRIEZE_DX = 460, FRIEZE_DY = -48;
const DOOR_T = { x: 363, y: 3, k: 0.78 };

export default {
  id: 'tithehall',
  solution: () => {
    const words = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'], n = SEQ.length, k = Math.ceil(n / 3);
    return [`${words[k]} against ${words[k]}`, `${words[1]} against ${words[1]}`];
  },
  lintStates: [{ label: 'מאזניים חוטו', flags: { tithehall_scaleStrung: true } }, { label: 'נפתר', flags: { tithehall_scaleStrung: true, tithehall_solved: true, tithehall_compassTaken: true }, inventory: ['vance_compass', 'hollow_pod'] }],
  title: 'אולם המעשר',
  intro: 'הכנף הגדולה נסגרת מאחורייך על אולם ארוך מאבן ירוקה־שחורה: שולחן מנחות ערוך בשמונה תרמילי קקאו מוזהבים, ומאזני ארד גבוהים ממך המושיטים כף אחת ככף יד פתוחה — השנייה משתלשלת על חבל קרוע — בעוד גאס כבר צועד על הכן ומדבר: "מאזני האמת, סניגורית. היזהרי בשאלותייך. הם עונים רק פעמיים."',

  scene(state) {
    const strung = !!state.flags.tithehall_scaleStrung;
    const solved = !!state.flags.tithehall_solved;
    const compassHere = !state.flags.tithehall_compassTaken;
    const tokenHere = !state.flags.tithehall_tokenTaken;

    return `
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>
        ${kitDefs()}
        <linearGradient id="gd_tithehall_wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#0e1c12"/>
          <stop offset="0.55" stop-color="#16281a"/>
          <stop offset="1" stop-color="#223a26"/>
        </linearGradient>
        <linearGradient id="gd_tithehall_floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#1d301f"/>
          <stop offset="1" stop-color="#070d08"/>
        </linearGradient>
        <radialGradient id="gd_tithehall_pod" cx="0.35" cy="0.3" r="1">
          <stop offset="0" stop-color="#ffe08a"/>
          <stop offset="0.5" stop-color="#d1a53f"/>
          <stop offset="1" stop-color="#8a6a24"/>
        </radialGradient>
        <linearGradient id="gd_tithehall_bronze" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#d1a53f"/>
          <stop offset="1" stop-color="#7a5a20"/>
        </linearGradient>
        <linearGradient id="gd_tithehall_wood" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#6b4f37"/>
          <stop offset="1" stop-color="#4a3626"/>
        </linearGradient>
        <linearGradient id="gd_tithehall_stone" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#3f4a3c"/>
          <stop offset="1" stop-color="#2e3a2c"/>
        </linearGradient>
        <radialGradient id="gd_tithehall_pool" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stop-color="rgba(159,212,168,0.14)"/>
          <stop offset="1" stop-color="rgba(159,212,168,0)"/>
        </radialGradient>
      </defs>
      <style>
        @keyframes tithehall_drift { from { transform: translate(0, 0); } to { transform: translate(30px, -22px); } }
        .tithehall-mote { animation: tithehall_drift 8s ease-in-out infinite alternate; }
      </style>

      <foreignObject x="0" y="0" width="1600" height="900"><video xmlns="http://www.w3.org/1999/xhtml" autoplay loop muted playsinline poster="art/tithehall.webp" style="width:100%;height:100%;object-fit:cover;display:block;"><source src="art/tithehall.mp4" type="video/mp4"/></video></foreignObject>

      <g opacity="0.95" data-mount="inset" transform="translate(${FRIEZE_DX} ${FRIEZE_DY})">
        <rect x="292" y="140" width="361" height="104" fill="#000" opacity="0.45"/>
        <rect x="300" y="148" width="345" height="88" fill="url(#sk_basalt)" stroke="#1c2718" stroke-width="3"/>
        <line x1="314" y1="164" x2="631" y2="164" stroke="#1c2718" stroke-width="2"/>
        ${[335, 390, 445, 500, 555, 610].map((x, i) => `
          <path d="M${x - 13} 214 Q${x} ${188 + (i % 2) * 6} ${x + 13} 214 Z" fill="#141f15"/>
          <path d="M${x - 9} ${196 + (i % 2) * 4} L${x - 6} ${188 + (i % 2) * 4} M${x + 9} ${196 + (i % 2) * 4} L${x + 6} ${188 + (i % 2) * 4}" stroke="#141f15" stroke-width="3"/>
          <circle cx="${x + 22}" cy="206" r="${6 - i * 0.5}" fill="#d1a53f" opacity="0.55"/>`).join('')}
      </g>

      <g data-mount="wall" transform="translate(${DOOR_T.x} ${DOOR_T.y}) scale(${DOOR_T.k})">
        <rect x="1240" y="240" width="230" height="420" fill="#1c2718"/>
        <circle cx="1355" cy="216" r="17" fill="#2e3a2c" stroke="#1c2718" stroke-width="3"/>
        <path d="M1344 206 L1348 197 L1352 205 M1358 205 L1362 197 L1366 206" stroke="#1c2718" stroke-width="3" fill="none"/>
        ${solved ? `
        <rect x="1256" y="256" width="198" height="404" fill="#070d08"/>
        <path d="M1256 256 L1206 296 L1206 690 L1256 660 Z" fill="url(#gd_tithehall_stone)" stroke="#1c2718" stroke-width="3"/>
        <circle cx="1231" cy="420" r="18" fill="none" stroke="#2e3a2c" stroke-width="4"/>
        <circle cx="1340" cy="380" r="3.5" fill="#ffe08a" class="glow fast"/>
        <circle cx="1408" cy="470" r="3" fill="#ffe08a" class="glow fast"/>
        <polygon points="1256,660 1454,660 1512,772 1206,772" fill="rgba(156,224,138,0.06)"/>
        <rect x="1480" y="436" width="24" height="228" rx="6" fill="url(#gd_tithehall_bronze)" transform="rotate(13 1492 664)"/>` : `
        <rect x="1256" y="256" width="198" height="404" fill="url(#gd_tithehall_stone)" stroke="#1c2718" stroke-width="4"/>
        <line x1="1355" y1="256" x2="1355" y2="660" stroke="#1c2718" stroke-width="5"/>
        <circle cx="1305" cy="352" r="26" fill="none" stroke="#263122" stroke-width="5"/>
        <circle cx="1405" cy="352" r="26" fill="none" stroke="#263122" stroke-width="5"/>
        <rect x="1218" y="426" width="274" height="28" rx="6" fill="url(#gd_tithehall_bronze)" stroke="#5c4418" stroke-width="3"/>
        <rect x="1230" y="418" width="20" height="44" rx="4" fill="#7a5a20"/>
        <rect x="1460" y="418" width="20" height="44" rx="4" fill="#7a5a20"/>`}
      </g>

      <g data-mount="floor" transform="translate(${SCALE_DX} ${SCALE_DY})">
        ${shadow(610, 672, 190, 16)}
        <rect x="455" y="548" width="310" height="16" rx="4" fill="url(#gd_tithehall_stone)" stroke="#1c2718" stroke-width="2"/>
        <rect x="470" y="564" width="280" height="106" fill="url(#gd_tithehall_stone)" stroke="#1c2718" stroke-width="3"/>
        <text x="610" y="600" text-anchor="middle" direction="rtl" font-size="16" fill="#9fd4a8" opacity="0.75"
          font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">מעשר אחד חלול</text>
        <text x="610" y="626" text-anchor="middle" direction="rtl" font-size="12" fill="#9fd4a8" opacity="0.55"
          font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">המאזניים עונים פעמיים · הגישי את השקר</text>
        ${[488, 560, 632, 704].map(x => `<line x1="${x}" y1="648" x2="${x + 44}" y2="648" stroke="#263122" stroke-width="3"/>`).join('')}
        <rect x="600" y="252" width="20" height="300" rx="5" fill="url(#gd_tithehall_bronze)" stroke="#5c4418" stroke-width="2"/>
        <rect x="440" y="246" width="340" height="10" rx="5" fill="url(#gd_tithehall_bronze)"/>
        <circle cx="610" cy="250" r="12" fill="#d1a53f" stroke="#7a5a20" stroke-width="3"/>
        ${strung && !solved ? '<circle cx="610" cy="250" r="20" fill="none" stroke="rgba(255,224,138,0.35)" stroke-width="2" class="glow"/>' : ''}
        <circle cx="455" cy="251" r="6" fill="#8a6a24"/>
        <circle cx="765" cy="251" r="6" fill="#8a6a24"/>
        <line x1="455" y1="257" x2="425" y2="412" stroke="#d1a53f" stroke-width="2.5"/>
        <line x1="455" y1="257" x2="485" y2="412" stroke="#d1a53f" stroke-width="2.5"/>
        <path d="M413 412 Q455 440 497 412" fill="#8a6a24" stroke="#d1a53f" stroke-width="2"/>
        <ellipse cx="455" cy="412" rx="42" ry="6" fill="#d1a53f" opacity="0.8"/>
        ${strung ? `
        <line x1="765" y1="257" x2="735" y2="412" stroke="#5aa552" stroke-width="3"/>
        <line x1="765" y1="257" x2="795" y2="412" stroke="#5aa552" stroke-width="3"/>
        <line x1="765" y1="257" x2="765" y2="414" stroke="#5aa552" stroke-width="2.5"/>
        <circle cx="765" cy="260" r="4" fill="#3f7a37"/>
        <path d="M723 412 Q765 440 807 412" fill="#8a6a24" stroke="#d1a53f" stroke-width="2"/>
        <ellipse cx="765" cy="412" rx="42" ry="6" fill="#d1a53f" opacity="0.8"/>` : `
        <path d="M765 257 Q770 278 762 300" stroke="#8a6a24" stroke-width="3" fill="none"/>
        <path d="M762 300 L756 312 M762 300 L765 314 M762 300 L770 310" stroke="#8a6a24" stroke-width="2"/>
        <g class="beckon">
          <ellipse cx="700" cy="542" rx="40" ry="9" fill="#8a6a24" stroke="#d1a53f" stroke-width="2" transform="rotate(-9 700 542)"/>
          <path d="M668 534 Q660 522 666 510" stroke="#8a6a24" stroke-width="2.5" fill="none"/>
        </g>`}
      </g>

      <g data-mount="floor" transform="translate(${TABLE_DX} ${TABLE_DY})">
        ${shadow(1140, 790, 330, 16)}
        <rect x="830" y="626" width="620" height="22" rx="6" fill="url(#gd_tithehall_wood)" stroke="#2a1e14" stroke-width="3"/>
        <rect x="842" y="648" width="596" height="58" fill="#4a3626" stroke="#2a1e14" stroke-width="3"/>
        <rect x="856" y="706" width="26" height="82" fill="#3a2a1c"/>
        <rect x="1398" y="706" width="26" height="82" fill="#3a2a1c"/>
        ${PODX.map((x, i) => `<text x="${x}" y="684" text-anchor="middle" font-size="16" fill="#e4f0d0" opacity="0.7"
          font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">${ROMAN[i]}</text>`).join('')}
        ${solved
          ? PODX.map(x => `<ellipse cx="${x}" cy="637" rx="20" ry="8" fill="#0b140c" stroke="#2a1e14" stroke-width="2"/>`).join('')
          : PODX.map(x => `<image href="art/tithe-pod.webp" x="${x - 21}" y="560" width="42" height="86" preserveAspectRatio="xMidYMax meet"/>`).join('')}
        ${tokenHere ? `
        <g class="beckon">
          <circle cx="865" cy="608" r="17" fill="#6b4f37" stroke="#d1a53f" stroke-width="2.5"/>
          <path d="M855 597 L858 589 L862 596 M868 596 L872 589 L875 597" stroke="#d1a53f" stroke-width="2" fill="none"/>
          <circle cx="859" cy="603" r="1.6" fill="#ffe08a"/>
          <circle cx="871" cy="603" r="1.6" fill="#ffe08a"/>
          <text x="865" y="619" text-anchor="middle" font-size="12" fill="#ffe08a" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">A</text>
        </g>` : ''}
        ${compassHere ? `
        <g class="beckon">
          <circle cx="1385" cy="606" r="15" fill="url(#gd_tithehall_bronze)" stroke="#5c4418" stroke-width="2"/>
          <circle cx="1385" cy="606" r="9" fill="#e4f0d0"/>
          <path d="M1385 599 L1388 606 L1385 613 L1382 606 Z" fill="#8a2f2f"/>
        </g>` : ''}
      </g>

      <g data-mount="floor" transform="translate(${OLD_DX} ${OLD_DY})">
        ${shadow(320, 830, 90, 10)}
        <path d="M240 788 Q246 830 320 830 Q394 830 400 788 L390 758 L250 758 Z" fill="url(#gd_tithehall_wood)" stroke="#2a1e14" stroke-width="3"/>
        <path d="M252 776 Q320 792 388 776 M248 796 Q320 812 392 796" stroke="#2a1e14" stroke-width="2" fill="none" opacity="0.8"/>
        ${[0, 72, 144, 216, 288].map(a => `<ellipse cx="${282 + 9 * Math.cos(a * Math.PI / 180)}" cy="${746 + 9 * Math.sin(a * Math.PI / 180)}" rx="7" ry="4" fill="#c96fb0" opacity="0.85" transform="rotate(${a} ${282 + 9 * Math.cos(a * Math.PI / 180)} ${746 + 9 * Math.sin(a * Math.PI / 180)})"/>`).join('')}
        <circle cx="282" cy="746" r="3.5" fill="#ffe08a"/>
        <path d="M336 754 Q356 730 372 736 Q360 752 340 758 Z" fill="#d1a53f" opacity="0.9"/>
        <path d="M344 752 Q360 736 368 738" stroke="#9fd4a8" stroke-width="1.5" fill="none"/>
        <circle cx="314" cy="754" r="6" fill="#9fd4a8" opacity="0.9"/>
      </g>

      <ellipse cx="420" cy="852" rx="430" ry="44" fill="rgba(159,212,168,0.06)" class="fog"/>
      <ellipse cx="1180" cy="872" rx="480" ry="50" fill="rgba(159,212,168,0.05)" class="fog reverse"/>

      <polygon points="520,10 680,10 620,668 380,668" fill="rgba(159,212,168,0.08)" class="moonbeam"/>
      <ellipse cx="560" cy="668" rx="220" ry="34" fill="url(#gd_tithehall_pool)"/>

      <g class="tithehall-mote"><circle cx="382" cy="520" r="4" fill="#ffe08a" class="glow fast"/></g>
      <g class="tithehall-mote" style="animation-delay: -3.2s"><circle cx="1012" cy="452" r="3.5" fill="#ffe08a" class="glow fast"/></g>
      <g class="tithehall-mote" style="animation-delay: -5.6s"><circle cx="1196" cy="712" r="4" fill="#ffe08a" class="glow fast"/></g>

      <path d="M0 900 L0 856 Q800 902 1600 856 L1600 900 Z" fill="#070d08"/>
    </svg>`;
  },

  hotspots(state) {
    const solved = !!state.flags.tithehall_solved;
    const spots = [];

    spots.push({
      id: 'scale', x: 430 + SCALE_DX, y: 252 + SCALE_DY, w: 350, h: 292, label: 'מאזני האמת',
      onInteract(game) {
        if (game.getFlag('tithehall_solved')) {
          game.say('המאזניים נחים מאוזנים מעל השולחן המרוקן, מתנודדים כחוט השערה, כמשהו הנושם בשנתו. הם אמרו את שתי מילותיהם ולא יאמרו עוד.');
          return;
        }
        if (!game.getFlag('tithehall_scaleStrung')) {
          if (game.selectedItem === 'vine_cord') {
            game.useSelected();
            game.setFlag('tithehall_scaleStrung');
            game.playSfx('creak');
            game.say('את שוזרת את חבל הגפן דרך טבעות הארד של הכף — קשרי מעבורת, היחידים שאת עוד בוטחת בהם — והכף מתנדנדת מאוזנת בפעם הראשונה זה מאה ארוכה. נראה שהמאזניים כולם שואפים אוויר.');
            game.refreshScene();
          } else {
            game.say('ארד שהוריק מרוב סבלנות. כף אחת תלויה ישר; השנייה מוטלת על הכן, חבלה קרוע לזנבות מרוטים. גאס: "מאזני האמת לא יעידו ביד אחת, סניגורית. הם זקוקים לחבל."');
          }
          return;
        }
        openScaleRite(game);
      },
    });

    spots.push({
      id: 'law', x: 465 + SCALE_DX, y: 552 + SCALE_DY, w: 290, h: 122, label: 'החוק החרוט',
      onInteract(game) {
        const html = `<div class="leaf-tablet carved"><div class="leaf-title">חוק המעשר</div>
          "מעשר אחד מן השמונה חלול — זהב מעל אוויר, קל מן האמת. המאזניים עונים
          פעמיים, ואז נרדמים. בכל פעם שהטקס מתחיל מחדש, ידיים נסתרות עורכות מחדש את המעשר.
          בית הדין אינו שומע האשמה לפני שהמאזניים דיברו. הגישי את השקר."</div>`;
        game.journal.add('note_tithelaw', { title: 'חוק המעשר (אולם המעשר)', category: 'note', html });
        game.dialog({ title: 'החוק החרוט', html });
      },
    });

    spots.push({
      id: 'tithes', x: 902 + TABLE_DX, y: 560 + TABLE_DY, w: 400, h: 108, label: solved ? 'השולחן המרוקן' : 'שמונת מעשרות הזהב',
      onInteract(game) {
        if (game.getFlag('tithehall_solved')) {
          game.say('שמונה שקעים חרוטים היכן שנחו המעשרות. שבעה תרמילים שקעו אל תוך האבן ברגע שהשקר עזב את השולחן — התקבלו, מן הסתם, בכל מקום שאליו מגיעים מעשרות.');
          return;
        }
        const html = `<div class="leaf-tablet"><div class="leaf-title">שמונת המעשרות (אולם המעשר)</div>
          שמונה תרמילי קקאו מוזהבים, כל אחד מעל ספירתו החרוטה — <strong>I עד VIII</strong>.
          זהים לעין, זהים לקצה האצבע. את שוקלת שניים בידך וידייך אינן לומדות דבר;
          ההבדל שהחוק מבטיח עדין מדי לבשר ודם. <em>רק המאזניים יכולים לחוש בו.</em></div>`;
        game.journal.add('note_tithes', { title: 'שמונת המעשרות (אולם המעשר)', category: 'note', html });
        game.dialog({ title: 'שולחן המנחות', html });
      },
    });

    if (!state.flags.tithehall_tokenTaken) {
      spots.push({
        id: 'token6', x: 808 + TABLE_DX, y: 570 + TABLE_DY, w: 92, h: 92, label: 'דיסקית עץ מגולפת',
        onInteract(game) {
          if (game.journal.has('token6')) return;
          game.setFlag('tithehall_tokenTaken');
          game.journal.add('token6', { title: 'אסימון בית הדין — האוצלוט', category: 'sun', sun: { creature: 'ocelot', letter: 'A' } });
          game.say('בין המנחות, דיסקית מגולפת קטנה: פני חתול הצללים, ומתחתיו אות אחת — A. היא נכנסת ליומן השדה בכובד ראש של מסמך רשמי.');
          game.refreshScene();
        },
      });
    }

    if (!state.flags.tithehall_compassTaken) {
      spots.push({
        id: 'vance_compass', x: 1338 + TABLE_DX, y: 562 + TABLE_DY, w: 96, h: 94, label: 'מצפן פליז בין המנחות',
        onInteract(game) {
          game.setFlag('tithehall_compassTaken');
          game.journal.add('note_vance', {
            title: 'המצפן של ואנס (אולם המעשר)', category: 'note',
            html: `<div class="leaf-tablet"><div class="leaf-title">בין המנחות</div>
              מצפן מודדים מפליז, חרוט <strong>טי. ואנס — 1911 (T. VANCE — 1911)</strong>.
              סקר הייסוד של זיכיון אשפורד — זה שמעולם לא הוגש, בידי המודד שמעולם
              לא נמצא. מחטו דוממת לחלוטין. <em>וכך גם שלך, את שמה לב.</em></div>`,
          });
          game.addItem('vance_compass', { from: { x: 1385 + TABLE_DX, y: 606 + TABLE_DY } });
          game.say('את מכניסה לכיסך את המצפן של האיש המת. זה מרגיש פחות כמו גניבה ויותר כמו ירושה. גאס הופך את השם בראשו כאבן: "הלקוח של קודמי בתפקיד. שמרי אותו, סניגורית — בית הדין זוכר את סדר היום שלו."');
          game.refreshScene();
        },
      });
    }

    spots.push({
      id: 'door', x: 1330, y: 190, w: 180, h: 330, label: solved ? 'הדלת ללא הבריח' : 'הדלת הנעולה בבריח',
      onInteract(game) {
        if (!game.getFlag('tithehall_solved')) {
          game.say('דלת שנבנתה לדבר שאינו דופק, נעולה בבריח ארד עבה מרגלך. מעליה מגולף אוצלוט באמצע פיהוק. האולם עוצר את נשימתו עד שיוגש השקר — הבריח מבהיר זאת בלי לזוז כלל.');
          return;
        }
        if (!game.journal.has('token6')) {
          game.say('גאס מתנדנד אל מסגרת הדלת, מנומס ובלתי ניתן להזזה. "אסימון האוצלוט עדיין מונח על השולחן, ובית הדין סופר את היוצאים מהאולם. עדותך חלקית, סניגורית — הביאי אותו."');
          return;
        }
        if (!game.hasItem('vance_compass')) {
          game.say('גאס אינו זז מן הסף. "יש על השולחן ההוא מצפן של אדם מת ועליו חרוט המקצוע שלך. תיק המשפט אומר שהוא בא איתנו. בטחי בסניגור שלך."');
          return;
        }
        if (!game.hasItem('hollow_pod')) {
          game.say('גאס מצליף בזנבו אל השולחן. "השקר הוא ראיה, סניגורית, וראיה נוסעת עם משרד ההגנה. כלומר: בתרמיל שלך."');
          return;
        }
        game.say('הדלת המשוחררת נפתחת על צירים בגודל אמתך — אל חשכה מוארת גחליליות, וקולו של קהל גדול וסבלני מאוד המתיישב במקומותיו.');
        game.completeRoom({ delay: 700 });
      },
    });

    spots.push({
      id: 'breach', x: 470, y: 20, w: 240, h: 160, label: 'הפרצה בחופה',
      onInteract(game) {
        game.say('הרחק למעלה החופה קרועה בדיוק די כדי לתת לאלומת בין ערביים אחת להישען אל האולם. גרגירי אבק רוכבים עליה כאילו שילמו על מושבים. אי שם למעלה נמצאים השמיים שמהם נפלת.');
      },
    });

    spots.push({
      id: 'frieze', x: 305 + FRIEZE_DX, y: 148 + FRIEZE_DY, w: 340, h: 90, label: 'אפריז המעשר',
      onInteract(game) {
        game.say('גילוף קיר: בעלי חיים בתהלוכה, כל אחד מביא תרמיל לשולחן — יגואר, טפיר, אוצלוט, ועד גמל שלמה הגורר תרמיל כפול מגודלו. כל מעשר מדווח. בית הדין תמיד ניהל ספרים.');
      },
    });

    spots.push({
      id: 'offerings', x: 230 + OLD_DX, y: 705 + OLD_DY, w: 180, h: 120, label: 'מנחות ישנות יותר',
      onInteract(game) {
        game.say('מנחות עתיקות יותר מצטופפות בסל ליד הקיר: סחלבים שהתייבשו כנייר, נוצות מפוספסות, חרוז ירקן שחוק לחלוטין. דבר כאן לא היה זול עבור מי שנשא אותו פנימה. בית הדין אינו שמאי — הוא זוכר.');
      },
    });

    return spots;
  },

  hintContext(state) {
    return state.flags.tithehall_scaleStrung ? 'weigh' : 'string';
  },

  hints(state) {
    if (!state.flags.tithehall_scaleStrung) {
      return [
        { text: 'מאזניים עם כף אחת הם סתם גרדום לפירות.', cost: 60 },
        { text: 'החבל הקרוע זקוק לחבל. את נושאת אחד מאז הבריכה.', cost: 120 },
        { text: 'חבל הגפן, על הכף השבורה.', cost: 240 },
      ];
    }
    return [
      { text: 'שמונה תרמילים, שתי שאלות, והמעשר מסודר מחדש בכל פעם שהטקס מתחיל מחדש. חלקי אותם כך שכל תשובה תלמד אותך משהו.', cost: 60 },
      { text: 'שלושה מול שלושה: שוויון אומר שהשקר מחכה בשניים ששמרת בצד; נטייה אומרת שהוא מסתתר בצד הקל יותר. אחר כך אחד מול אחד.', cost: 120 },
      { text: 'שלושה מול שלושה (three against three), ואז אחד מול אחד (one against one) מהקבוצה הקלה יותר — ואם שני אלה מתאזנים, זה השלישי. המאזניים לעולם אינם זקוקים לתשובה שלישית.', cost: 240 },
    ];
  },
};

function openScaleRite(game) {
  game.openPuzzle({
    id: 'tithehall_scale',
    title: 'מאזני האמת',
    wide: true,
    render(body, api) {
      let hollow = 0;
      let weighsLeft = 2;
      let weighed = false;
      let accuseMode = false;
      let accused = 0;
      let placements = {};

      body.innerHTML = `
        <div class="puzzle-hero" style="background-image:url(art/pz-scale.webp)"></div>
        <style>
          #th-pods { display: flex; flex-wrap: wrap; gap: 10px; justify-content: center; }
          .th-tile { width: 68px; padding: 8px 4px; text-align: center; cursor: pointer; user-select: none; }
          .th-tally { font-size: 20px; font-weight: 700; font-family: "Heebo", "Frank Ruhl Libre", Georgia, serif; }
          .th-where { font-size: 11px; opacity: 0.75; margin-top: 3px; }
          .th-tile.th-onpan .th-where { color: #ffe08a; opacity: 1; }
          .th-tile.th-accuse { outline: 2px solid #c96fb0; }
          #th-beam, .th-pan { transition: transform 0.9s cubic-bezier(0.25, 0.9, 0.35, 1.12); }
        </style>
        <p class="puzzle-desc">שמונה מעשרות; אחד הוא זהב מעל אוויר. המאזניים עונים <strong>פעמיים</strong>,
          ואז נרדמים — ובכל פעם שהטקס מתחיל מחדש, ידיים נסתרות עורכות מחדש את השקר. לחצי על מעשר כדי
          להזיז אותו: שולחן, כף שמאל, כף ימין. כשתהיי בטוחה, הגישי את השקר לבית הדין.</p>
        <div class="puzzle-row" dir="ltr">
          <svg viewBox="0 0 560 250" width="100%" style="max-width: 520px" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id="gd_tithehall_mpod" cx="0.35" cy="0.3" r="1">
                <stop offset="0" stop-color="#ffe08a"/><stop offset="1" stop-color="#a07c2c"/>
              </radialGradient>
            </defs>
            <rect x="245" y="230" width="70" height="12" rx="4" fill="#7a5a20"/>
            <rect x="272" y="60" width="16" height="172" rx="5" fill="#a07c2c"/>
            <g id="th-beam" style="transform-origin: 280px 56px;">
              <rect x="110" y="51" width="340" height="9" rx="4" fill="#d1a53f"/>
              <circle cx="120" cy="56" r="5" fill="#8a6a24"/><circle cx="440" cy="56" r="5" fill="#8a6a24"/>
            </g>
            <circle cx="280" cy="56" r="9" fill="#d1a53f" stroke="#7a5a20" stroke-width="2"/>
            <g id="th-panL" class="th-pan">
              <line x1="120" y1="58" x2="94" y2="152" stroke="#d1a53f" stroke-width="2"/>
              <line x1="120" y1="58" x2="146" y2="152" stroke="#d1a53f" stroke-width="2"/>
              <g id="th-podsL"></g>
              <path d="M86 152 Q120 180 154 152" fill="#8a6a24" stroke="#d1a53f" stroke-width="2"/>
            </g>
            <g id="th-panR" class="th-pan">
              <line x1="440" y1="58" x2="414" y2="152" stroke="#5aa552" stroke-width="2.5"/>
              <line x1="440" y1="58" x2="466" y2="152" stroke="#5aa552" stroke-width="2.5"/>
              <g id="th-podsR"></g>
              <path d="M406 152 Q440 180 474 152" fill="#8a6a24" stroke="#d1a53f" stroke-width="2"/>
            </g>
          </svg>
        </div>
        <div class="puzzle-row" dir="ltr" id="th-pods"></div>
        <div class="puzzle-row">
          <button class="btn btn-primary" id="th-weigh"></button>
          <button class="btn" id="th-present"></button>
          <button class="btn" id="th-anew">התחילי את הטקס מחדש</button>
        </div>
        <div class="puzzle-row" id="th-confirm" style="display: none; align-items: center; gap: 10px;">
          <span id="th-accusal" style="font-style: italic;"></span>
          <button class="btn btn-primary" id="th-yes">הגישי אותו</button>
          <button class="btn" id="th-no">חזרי בך</button>
        </div>
        <div class="puzzle-feedback"></div>`;

      const $ = sel => body.querySelector(sel);
      const inPan = side => Object.keys(placements).map(Number).filter(p => placements[p] === side);
      const panWeight = side => inPan(side).reduce((sum, p) => sum + (p === hollow ? 7 : 10), 0);

      const setPose = (angle, dy) => {
        $('#th-beam').style.transform = `rotate(${angle}deg)`;
        $('#th-panL').style.transform = `translateY(${dy}px)`;
        $('#th-panR').style.transform = `translateY(${-dy}px)`;
      };

      const drawPanPods = () => {
        [['left', '#th-podsL', 120], ['right', '#th-podsR', 440]].forEach(([side, sel, cx]) => {
          const pods = inPan(side);
          const gap = pods.length > 4 ? 13 : 20;
          $(sel).innerHTML = pods.map((p, i) => {
            const x = cx - ((pods.length - 1) * gap) / 2 + i * gap;
            return `<circle cx="${x}" cy="148" r="9" fill="url(#gd_tithehall_mpod)" stroke="#8a6a24"/>
              <text x="${x}" y="151" text-anchor="middle" font-size="8" font-weight="700" fill="#4a3626">${ROMAN[p - 1]}</text>`;
          }).join('');
        });
      };

      const whereLabel = (w) => w === 'table' ? 'שולחן' : w === 'left' ? 'כף שמאל' : 'כף ימין';

      const drawTiles = () => {
        const row = $('#th-pods');
        row.innerHTML = '';
        for (let p = 1; p <= 8; p++) {
          const where = placements[p];
          const tile = document.createElement('div');
          tile.className = 'tile th-tile' + (where !== 'table' ? ' th-onpan' : '') + (accuseMode ? ' th-accuse' : '');
          tile.innerHTML = `<div class="th-tally">${ROMAN[p - 1]}</div>
            <div class="th-where">${whereLabel(where)}</div>`;
          tile.addEventListener('click', () => onPod(p));
          row.appendChild(tile);
        }
        drawPanPods();
      };

      const drawButtons = () => {
        const weighBtn = $('#th-weigh');
        weighBtn.textContent = weighsLeft === 2 ? 'שקלי — נותרו שתי תשובות'
          : weighsLeft === 1 ? 'שקלי — נותרה תשובה אחת' : 'המאזניים נרדמו';
        weighBtn.disabled = weighsLeft === 0;
        $('#th-present').textContent = accuseMode ? 'חזרי בך' : 'הגישי את השקר';
        $('#th-present').disabled = !weighed;
      };

      const hideConfirm = () => { $('#th-confirm').style.display = 'none'; accused = 0; };

      const startRite = () => {
        const count = Number(game.getFlag('tithehall_riteCount')) || 0;
        hollow = SEQ[count % 8];
        game.setFlag('tithehall_riteCount', count + 1);
        weighsLeft = 2; weighed = false; accuseMode = false;
        placements = {};
        for (let p = 1; p <= 8; p++) placements[p] = 'table';
        setPose(0, 0); hideConfirm(); drawTiles(); drawButtons();
      };

      const onPod = p => {
        if (accuseMode) {
          accused = p;
          $('#th-accusal').textContent = `להגיש את מעשר ${ROMAN[p - 1]} בתור השקר?`;
          $('#th-confirm').style.display = 'flex';
          game.playSfx('click');
          return;
        }
        placements[p] = placements[p] === 'table' ? 'left' : placements[p] === 'left' ? 'right' : 'table';
        setPose(0, 0);
        game.playSfx('click');
        drawTiles();
      };

      $('#th-weigh').addEventListener('click', () => {
        if (weighsLeft <= 0) return;
        weighsLeft -= 1; weighed = true;
        const lw = panWeight('left'), rw = panWeight('right');
        const nothingAboard = !inPan('left').length && !inPan('right').length;
        if (lw === rw) { setPose(0, 0); game.playSfx('bell'); }
        else if (lw > rw) { setPose(-7, 20); game.playSfx('creak'); }
        else { setPose(7, -20); game.playSfx('creak'); }
        api.setFeedback(nothingAboard
          ? 'הכפות הריקות תלויות מאוזנות. המאזניים עונים על מה שנשאלו — וזו הייתה אחת משתי השאלות שלך.'
          : lw === rw ? 'הקורה מתייצבת במאוזן לגמרי.'
            : `כף ${lw < rw ? 'שמאל' : 'ימין'} עולה — קלה יותר ממה שמולה.`, '');
        drawButtons();
      });

      $('#th-present').addEventListener('click', () => {
        if (!weighed) return;
        accuseMode = !accuseMode;
        if (!accuseMode) hideConfirm();
        api.setFeedback(accuseMode ? 'הצביעי על המעשר שאת מאשימה.' : '', '');
        drawTiles(); drawButtons();
      });

      $('#th-anew').addEventListener('click', () => {
        game.playSfx('page');
        startRite();
        api.setFeedback('ידיים נסתרות חולפות מעל השולחן. המעשר ערוך מחדש; המאזניים מתעוררים.', '');
      });

      $('#th-no').addEventListener('click', () => { hideConfirm(); game.playSfx('click'); });

      $('#th-yes').addEventListener('click', () => {
        if (!accused) return;
        if (accused === hollow) {
          game.setFlag('tithehall_solved');
          game.addItem('hollow_pod', { from: { x: 1095 + TABLE_DX, y: 602 + TABLE_DY } });
          game.journal.add('tithehall_verdict', {
            title: 'פסיקת המאזניים (אולם המעשר)', category: 'note',
            html: `<div class="leaf-tablet"><div class="leaf-title">פסיקת המאזניים</div>
              שתי תשובות כנות הספיקו. המעשר החלול — <strong>זהב מעל אוויר, קל מן האמת</strong> —
              נמצא. שבעת התרמילים האמיתיים שקעו בשולחן המנחות כאחד, והדלת הרחוקה שוחררה מבריחה.
              השקר נשאר בתרמילך, <em>נשמר כראיה</em>.</div>`,
          });
          api.solved({ message: `את מניחה את מעשר ${ROMAN[accused - 1]} בפני בית הדין, והאולם פולט נשיפה. שבעת התרמילים האמיתיים שוקעים אל תוך האבן כאחד; בקצה האולם מתרומם הבריח האדיר מאליו. גאס, בשקט: "הסניגורית מגישה את השקר. בית הדין מקבל. כך נותנים עדות."` });
          game.refreshScene();
        } else {
          startRite();
          api.fail('האולם משתתק לחלוטין. בית הדין אינו ממצמץ. ידיים נסתרות עורכות מחדש את המעשר.');
        }
      });

      startRite();
    },
  });
}
