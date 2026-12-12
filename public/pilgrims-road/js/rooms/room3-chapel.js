// ROOM 3 — The Chapel.
// Puzzle: the Lily Carillon — ring the bells C, E, A, D, B, C
// (saints ordered by lilies held; the shepherd Cuthbert rings first AND last).

import { kitDefs, panel, shadow, grounded } from '../../../shared/js/scenekit.js';
import { registerItems } from '../../../shared/js/items.js';

registerItems({
  silver_key: {
    name: 'מפתח כסף',
    description: 'צורפות כסף עדינה, קרה כאוויר הקפלה. על התג כתוב: "סקריפטוריום".',
    icon: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
      <circle cx="15" cy="15" r="8" fill="none" stroke="#c8d4e8" stroke-width="3"/>
      <path d="M21 21 L38 38 M32 32 l6 -2 M35 38 l5 -4" stroke="#c8d4e8" stroke-width="3.5" stroke-linecap="round"/>
    </svg>`,
  },
  holy_oil: {
    name: 'צלוחית שמן קודש',
    description: '"להקלת צירים ולהקלת נשמות." ענברי, ונמזג לאט.',
    icon: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 8 h8 v8 q8 4 8 14 q0 12 -12 12 q-12 0 -12 -12 q0 -10 8 -14 z" fill="none" stroke="#c9a227" stroke-width="3"/>
      <path d="M15 30 q9 -6 18 0 q0 9 -9 9 q-9 0 -9 -9z" fill="#e8973a" opacity="0.85"/>
      <rect x="19" y="4" width="10" height="5" rx="2" fill="#8a6d1c"/>
    </svg>`,
  },
});

const WIN = { x: 664, top: 112, bottom: 344, light: 54, gap: 8, get w() { return this.light * 5 + this.gap * 4; } };
const BEAM = { x1: 520, x2: 1080, y: 452 };
const bellX = i => BEAM.x1 + 40 + i * ((BEAM.x2 - BEAM.x1 - 80) / 4);
const CRYPT = 'M222 782 L222 472 Q291 404 360 472 L360 782 Z';
const SUN3 = { cx: 291, cy: 392 };
const R = {
  window:    { x: 650, y: 84, w: 320, h: 286 },
  plaque:    { x: 630, y: 376, w: 360, h: 60 },
  candles:   { x: 40, y: 680, w: 180, h: 150 },
  psalter:   { x: 1180, y: 540, w: 150, h: 250 },
  sun3:      { x: 236, y: 348, w: 120, h: 80 },
  crypt:     { x: 224, y: 450, w: 136, h: 320 },
  reliquary: { x: 700, y: 580, w: 200, h: 120 },
  door:      { x: 1450, y: 350, w: 140, h: 440 },
};

const BELLS = [
  { saint: 'קותברט', note: 'C', freq: 261.63, lilies: 1, crook: true },
  { saint: 'אדמונד', note: 'E', freq: 329.63, lilies: 2, crook: false },
  { saint: 'אגנס',   note: 'A', freq: 440.00, lilies: 3, crook: false },
  { saint: 'דנסטן',  note: 'D', freq: 293.66, lilies: 4, crook: false },
  { saint: 'ברנדן',  note: 'B', freq: 246.94, lilies: 5, crook: false },
];
const SOLUTION = ['C', 'E', 'A', 'D', 'B', 'C'];

let seq = [];

export default {
  id: 'chapel',
  lintStates: [{ label: 'open', flags: { chapel_reliquaryOpen: true } }],
  title: 'הקפלה',
  intro: 'המדרגות נפתחות מאחורי המזבח של קפלה צרה. אור ירח נופל בחמישה צבעים מבעד לחלון הקדושים, וחמישה פעמוני יד ממתינים במסגרתם — הקריון הישן של הנזירים, ששותק זה ארבעים שנה. האבק עומד כמו נשימה עצורה.',

  scene(state) {
    const solved = !!state.flags.chapel_reliquaryOpen;
    const taken = !!state.flags.chapel_itemsTaken;

    return `
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <style>
        @keyframes chapel_bellring {
          0% { transform: rotate(0deg); } 20% { transform: rotate(-16deg); }
          45% { transform: rotate(13deg); } 70% { transform: rotate(-8deg); }
          88% { transform: rotate(4deg); } 100% { transform: rotate(0deg); }
        }
        .chapel-bell { transform-box: fill-box; transform-origin: 50% 0%; }
        .chapel-bell.bell-ring { animation: chapel_bellring 0.9s ease-out; }
      </style>
      <defs>
        ${kitDefs()}
        <linearGradient id="gd_ch_wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#10141f"/>
          <stop offset="1" stop-color="#1e2433"/>
        </linearGradient>
        <linearGradient id="gd_ch_moon" x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0" stop-color="rgba(174,191,221,0.32)"/>
          <stop offset="1" stop-color="rgba(174,191,221,0)"/>
        </linearGradient>
        <linearGradient id="gd_ch_floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#20242f"/>
          <stop offset="1" stop-color="#0e1119"/>
        </linearGradient>
        <radialGradient id="gd_ch_candle" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stop-color="rgba(255,190,110,0.5)"/>
          <stop offset="1" stop-color="rgba(255,190,110,0)"/>
        </radialGradient>
      </defs>

      <foreignObject x="0" y="0" width="1600" height="900"><video xmlns="http://www.w3.org/1999/xhtml" autoplay loop muted playsinline poster="art/chapel.webp" style="width:100%;height:100%;object-fit:cover;display:block;"><source src="art/chapel.mp4" type="video/mp4"/></video></foreignObject>

      <g data-mount="inset">
        <path d="M${WIN.x - 14} ${WIN.bottom + 4} L${WIN.x - 14} ${WIN.top + 30} Q${WIN.x - 10} ${WIN.top - 50} ${WIN.x + WIN.w / 2} ${WIN.top - 76} Q${WIN.x + WIN.w + 10} ${WIN.top - 50} ${WIN.x + WIN.w + 14} ${WIN.top + 30} L${WIN.x + WIN.w + 14} ${WIN.bottom + 4} Z" fill="#06080e" opacity="0.88"/>
        ${BELLS.map((b, i) => {
          const x = WIN.x + i * (WIN.light + WIN.gap);
          const L = WIN.light;
          const arch = `M${x} ${WIN.bottom} L${x} ${WIN.top + 26} Q${x + L / 2} ${WIN.top - 18} ${x + L} ${WIN.top + 26} L${x + L} ${WIN.bottom} Z`;
          return `
          <g>
            <clipPath id="clip_saint_${i}"><path d="${arch}"/></clipPath>
            <image href="art/ch-saint-${i}.webp" x="${x - 30}" y="${WIN.top - 20}" width="${L + 60}" height="${WIN.bottom - WIN.top + 20}"
              preserveAspectRatio="xMidYMid slice" clip-path="url(#clip_saint_${i})"/>
            <path d="${arch}" fill="none" stroke="#0a0d15" stroke-width="5"/>
            <rect x="${x + 6}" y="${WIN.bottom - 16 - b.lilies * 17}" width="${L - 12}" height="${b.lilies * 17 + 8}" rx="7" fill="rgba(6,10,20,0.72)"/>
            ${Array.from({ length: b.lilies }, (_, k) =>
              `<g transform="translate(${x + L / 2} ${WIN.bottom - 18 - k * 17})">
                 <path d="M0 6 q-5 -10 0 -13 q5 3 0 13 M0 6 q-9 -2 -9 -8 M0 6 q9 -2 9 -8"
                   stroke="#ffffff" stroke-width="2.4" fill="none" stroke-linecap="round"/>
               </g>`).join('')}
          </g>`;
        }).join('')}
        <rect x="${WIN.x - 16}" y="${WIN.bottom}" width="${WIN.w + 32}" height="22" fill="url(#sk_stone)" stroke="#2c2418" stroke-width="2"/>
        ${BELLS.map((b, i) => `<text x="${WIN.x + i * (WIN.light + WIN.gap) + WIN.light / 2}" y="${WIN.bottom + 16.5}" text-anchor="middle" font-size="11.5" fill="#1e170d"
            font-family="Heebo, 'Frank Ruhl Libre', Palatino Linotype, Georgia, serif" font-weight="bold">${b.saint}</text>`).join('')}
        <path d="M${WIN.x} ${WIN.top} L${WIN.x + WIN.w} ${WIN.top} L1260 900 L420 900 Z" fill="url(#gd_ch_moon)" class="moonbeam"/>
      </g>

      ${panel({ ...R.plaque, material: 'brass', mount: 'bolts', rx: 4, body: `
        <text x="${R.plaque.x + R.plaque.w / 2}" y="${R.plaque.y + 24}" text-anchor="middle" font-size="13.5" fill="#2b1f08" font-weight="bold"
          font-family="Heebo, 'Frank Ruhl Libre', Palatino Linotype, Georgia, serif">שירי כפריחת השושנים;</text>
        <text x="${R.plaque.x + R.plaque.w / 2}" y="${R.plaque.y + 43}" text-anchor="middle" font-size="13.5" fill="#2b1f08" font-weight="bold"
          font-family="Heebo, 'Frank Ruhl Libre', Palatino Linotype, Georgia, serif">תני לרועה לשיר ראשון ואחרון.</text>` })}

      <g data-mount="bracket">
        ${[BEAM.x1, BEAM.x2].map(x => `<path d="M${x - 26} ${BEAM.y + 28} L${x + 26} ${BEAM.y + 28} L${x + 14} ${BEAM.y + 58} L${x - 14} ${BEAM.y + 58} Z" fill="url(#sk_stone)" stroke="#2c2418" stroke-width="2"/>`).join('')}
        <rect x="${BEAM.x1 - 30}" y="${BEAM.y}" width="${BEAM.x2 - BEAM.x1 + 60}" height="28" rx="3" fill="url(#sk_darkwood)" stroke="#120b05" stroke-width="2" filter="url(#sk_drop)"/>
        ${BELLS.map((b, i) => `<text x="${bellX(i)}" y="${BEAM.y + 19}" text-anchor="middle" font-size="11.5" fill="#d8c79c"
            font-family="Heebo, 'Frank Ruhl Libre', Palatino Linotype, Georgia, serif">${b.saint}</text>`).join('')}
        ${BELLS.map((b, i) => `
          <g id="bell_chapel_${i}" class="chapel-bell">
            <line x1="${bellX(i)}" y1="${BEAM.y + 28}" x2="${bellX(i)}" y2="${BEAM.y + 36}" stroke="#3b3f48" stroke-width="4"/>
            <image href="art/ch-bell.webp" x="${bellX(i) - 26}" y="${BEAM.y + 32}" width="52" height="104" preserveAspectRatio="xMidYMid meet"/>
            <text x="${bellX(i)}" y="${BEAM.y + 98}" text-anchor="middle" font-size="20" fill="#fff2cf" stroke="#5a4410" stroke-width="0.6"
              font-family="Palatino Linotype, Georgia, serif" font-weight="bold">${b.note}</text>
          </g>`).join('')}
      </g>

      <ellipse cx="140" cy="760" rx="160" ry="120" fill="url(#gd_ch_candle)" class="glow fast"/>

      ${grounded({ cx: 1255, baseY: 802, w: 130, body: `<image href="art/ch-lectern.webp" x="1180" y="520" width="150" height="282" preserveAspectRatio="xMidYMid meet"/>` })}

      <g data-mount="table">
        ${solved ? `
          ${shadow(800, 690, 70, 8)}
          <image href="art/ch-reliquary-open.webp" x="740" y="566" width="120" height="128" preserveAspectRatio="xMidYMid meet"/>
          <ellipse cx="800" cy="680" rx="60" ry="14" fill="rgba(255,190,110,0.10)"/>
          ${taken ? '' : `
            <g class="beckon">
              <image href="art/ch-key.webp" x="756" y="628" width="32" height="50" preserveAspectRatio="xMidYMid meet"/>
              <image href="art/ch-oil.webp" x="808" y="626" width="36" height="52" preserveAspectRatio="xMidYMid meet"/>
            </g>`}`
        : `${shadow(800, 690, 86, 9)}<image href="art/ch-reliquary.webp" x="712" y="604" width="176" height="90" preserveAspectRatio="xMidYMid meet"/>`}
      </g>

      <g>
        <clipPath id="clip_ch_crypt"><path d="${CRYPT}"/></clipPath>
        <image href="art/ch-crypt.webp" x="214" y="420" width="152" height="360" preserveAspectRatio="xMidYMid slice" clip-path="url(#clip_ch_crypt)" opacity="0.92"/>
        <g class="beckon" data-mount="inset">
          ${[0, 1, 2, 3].map(i => {
            const a = (i / 4) * Math.PI * 2 - Math.PI / 4;
            return `<line x1="${SUN3.cx + Math.cos(a) * 11}" y1="${SUN3.cy + Math.sin(a) * 11}" x2="${SUN3.cx + Math.cos(a) * 25}" y2="${SUN3.cy + Math.sin(a) * 25}" stroke="#e8c85a" stroke-width="3" stroke-linecap="round"/>`;
          }).join('')}
          <circle cx="${SUN3.cx}" cy="${SUN3.cy}" r="8" fill="none" stroke="#e8c85a" stroke-width="3"/>
          <text x="${SUN3.cx + 34}" y="${SUN3.cy + 7}" font-size="20" fill="#e8c85a" font-family="Palatino Linotype, Georgia, serif">U</text>
        </g>
      </g>

      <g data-mount="wall">
        <path d="M1452 392 L1584 336 L1584 806 L1452 752 Z" fill="url(#sk_darkwood)" stroke="#0b0703" stroke-width="5"/>
        ${[0.25, 0.5, 0.75].map(t => `<line x1="1452" y1="${392 + (752 - 392) * t}" x2="1584" y2="${336 + (806 - 336) * t}" stroke="#2b2116" stroke-width="7"/>`).join('')}
        <path d="M1452 392 L1584 336 L1584 806 L1452 752 Z" fill="#000" opacity="0.45"/>
        <circle cx="1478" cy="580" r="9" fill="none" stroke="#7d8494" stroke-width="3"/>
        ${shadow(1518, 790, 80, 10)}
      </g>

      <path d="M0 900 L0 858 Q800 908 1600 858 L1600 900 Z" fill="#05070d"/>
    </svg>`;
  },

  hotspots(state) {
    const solved = !!state.flags.chapel_reliquaryOpen;
    const taken = !!state.flags.chapel_itemsTaken;
    const spots = [];

    spots.push({
      id: 'window', ...R.window, label: 'חלון הקדושים',
      onInteract(game) {
        const html = `<p>חמישה קדושים בזכוכית צבעונית, כל אחד אוחז שושנים:</p>
          <ul style="line-height:2; margin: 8px 22px 8px 0;">
            <li><strong>קותברט (C)</strong> — <strong>שושן אחד</strong>, ו<strong>מטה רועים</strong> (הוא היחיד הנושא מטה)</li>
            <li><strong>אדמונד (E)</strong> — <strong>2 שושנים</strong></li>
            <li><strong>אגנס (A)</strong> — <strong>3 שושנים</strong></li>
            <li><strong>דנסטן (D)</strong> — <strong>4 שושנים</strong></li>
            <li><strong>ברנדן (B)</strong> — <strong>5 שושנים</strong></li>
          </ul>
          <p style="color:var(--text-dim); font-style:italic;">הירח מאיר כל ספירה בבהירות. אין צורך לאמץ את העיניים.</p>`;
        game.journal.add('note_window', { title: 'חלון הקדושים (הקפלה)', category: 'note', html });
        game.dialog({ title: 'הקדושים בזכוכית', wide: true, html });
      },
    });

    spots.push({
      id: 'plaque', ...R.plaque, label: 'לוח פליז',
      onInteract(game) {
        const html = `<div class="parchment-note"><div class="note-title">פליז, מלוטש ממאות שנים של אגודלים</div>
          <p>"שירי כפריחת השושנים;<br>תני לרועה לשיר ראשון ואחרון."</p></div>`;
        game.journal.add('note_plaque', { title: 'לוחית הפעמונים (הקפלה)', category: 'note', html });
        game.dialog({ title: 'הלוחית', html });
      },
    });

    BELLS.forEach((bell, i) => {
      spots.push({
        id: `bell_${i}`, x: 470 + i * 160 - 55, y: 500, w: 110, h: 140, label: `פעמון ${bell.saint} (${bell.note})`,
        onInteract(game) { ringBell(game, i); },
      });
    });

    spots.push({
      id: 'candles', ...R.candles, label: 'נרות תפילה',
      onInteract(game) { game.say('ארבע להבות קטנות לארבע תפילות קטנות. מישהו עדיין מדליק אותן — הטירה אינה חסרת אל כפי שאדונה רוצה שתיראה.'); },
    });

    spots.push({
      id: 'psalter', ...R.psalter, label: 'ספר תהילים',
      onInteract(game) { game.say('ספר תהילים פתוח בתפילת השחרית. היית מעדיפה שלא להישאר כאן כדי לשמוע אותה מושרת.'); },
    });

    spots.push({
      id: 'sun3', ...R.sun3, label: 'שמש חרוטה',
      onInteract(game) {
        game.journal.add('sun3', { title: 'הקפלה — קשת מדרגות הקריפטה', category: 'sun', sun: { rays: 4, letter: 'U' } });
        game.say('על אבן הראשה של קשת הקריפטה: שמש בעלת ארבע קרניים, והאות U. אדמונד עבר כאן.');
      },
    });

    spots.push({
      id: 'crypt', ...R.crypt, label: 'מדרגות הקריפטה',
      onInteract(game) { game.say('מדרגות היורדות אל מים עומדים ועצמות. דרכו של אדמונד אינה טובעת; היא מטפסת. הסימן נמצא על הקשת, לא על המדרגות.'); },
    });

    if (!solved) {
      spots.push({
        id: 'reliquary', ...R.reliquary, label: 'תיבת שרידים מברונזה — נעולה',
        onInteract(game) {
          game.say('תיבת ברונזה מקובעת למזבח, ללא חור מנעול כלל. סביב מכסהּ חרוטים חמישה פעמונים זעירים. היא מקשיבה, ולא נפתחת למפתח.');
        },
      });
    } else if (!taken) {
      spots.push({
        id: 'reliquary_open', ...R.reliquary, label: 'בתוך תיבת השרידים',
        onInteract(game) {
          game.setFlag('chapel_itemsTaken');
          game.addItem('silver_key', { from: { x: 772, y: 652 }, silent: true });
          game.addItem('holy_oil', { from: { x: 826, y: 652 }, silent: true });
          game.say('בפנים, על קטיפה דהויה: מפתח כסף עם התג "סקריפטוריום", וצלוחית שמן ענברי — "להקלת צירים ולהקלת נשמות."');
          game.refreshScene();
        },
      });
    }

    spots.push({
      id: 'door', ...R.door, label: 'דלת אל האכסדרה',
      onInteract(game) {
        if (!solved) {
          game.say('דלת חסונה אל חצר האכסדרה — נעולה. על לוח המנעול מוטבעת נוצת כתיבה: מפתח הסקריפטוריום פותח אותה, היכן שלא יהיה.');
        } else if (!taken) {
          game.say('עדיין נעולה. מה שלא נמצא בתוך תיבת השרידים — תזדקקי לו לפני שתחצי את החצר.');
        } else if (!game.journal.has('sun3')) {
          game.journal.add('sun3', { title: 'הקפלה — קשת מדרגות הקריפטה', category: 'sun', sun: { rays: 4, letter: 'U' } });
          game.say('בחולפך ליד מדרגות הקריפטה את מביטה למעלה: שמש של ארבע קרניים על אבן הראשה, והאות U. את מעתיקה אותה, מסובבת את מפתח הכסף וחומקת על פני החצר המאפירה.');
          game.completeRoom({ delay: 3000 });
        } else {
          game.say('מפתח הכסף מסתובב כאילו שומן אתמול. את חומקת דרך האכסדרה המוארת באור ירח — שולי השמיים כבר החלו, בחיוורון קלוש, להבהיר.');
          game.completeRoom({ delay: 900 });
        }
      },
    });

    return spots;
  },

  hints: [
    { text: 'החלון הוא דף התווים. מה שונה בין חמשת הקדושים שבזכוכית?', cost: 60 },
    { text: 'סדרי את הפעמונים לפי מספר השושנים של כל קדוש, מאחד עד חמש. ואחד הקדושים נושא מטה רועים — הלוחית נותנת לו שני תורות: ראשון וגם אחרון.', cost: 120 },
    { text: 'צלצלי: קותברט, אדמונד, אגנס, דנסטן, ברנדן, ואז קותברט שוב — C, E, A, D, B, C.', cost: 240 },
  ],
};

function ringBell(game, i) {
  const bell = BELLS[i];
  game.playBell(bell.freq);

  const el = document.getElementById(`bell_chapel_${i}`);
  if (el) {
    el.classList.remove('bell-ring');
    void el.getBoundingClientRect();
    el.classList.add('bell-ring');
  }

  if (game.getFlag('chapel_reliquaryOpen')) return;

  seq.push(bell.note);
  const target = SOLUTION.slice(0, seq.length);
  if (seq.join('') !== target.join('')) {
    seq = [];
    setTimeout(() => game.playSfx('wrong'), 350);
    game.say('הצליל נופל עקום — צרימה שטוחה ונבוכה. הקפלה שוכחת את הפסוק; התחילי מחדש.');
    return;
  }
  if (seq.length === SOLUTION.length) {
    seq = [];
    game.setFlag('chapel_reliquaryOpen');
    setTimeout(() => {
      game.playSfx('solve');
      game.say('התו C האחרון מצלצל מול הראשון כמו גאות חוזרת — ובתוך המזבח, משהו מברונזה עונה. מכסה תיבת השרידים מתרומם על צירים שקטים.');
      game.refreshScene();
    }, 700);
  } else if (seq.length === 3) {
    game.say('הפסוק מחזיק יחד. נדמה שאפילו האבק נוטה קדימה להקשיב.');
  }
}
