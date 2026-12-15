// ROOM 2 — The Hall of the Scales. The weighing of the heart.
// Puzzle: balance Ma'at's scale. The stone heart weighs 13 deben. The feather's
// pan has THREE CUPS and none may stand empty, so exactly three weight-stones
// from {1,2,4,7,9} must total 13. Unique: 2 + 4 + 7.
// Reward: amulet (feather sign, H, 4 beads).

import { kitDefs, panel, shadow, pedestal, plateHero } from '../../../shared/js/scenekit.js';

const HEART = 13;
const STONES = [1, 2, 4, 7, 9];
const CUPS = 3;

function balanced(state) { return !!state.flags.scales_balanced; }

const SCALE = { cx: 600, beamY: 330, topY: 600, floorY: 800 };
const TABLE = { x: 1000, y: 690, w: 250 };
const MAAT = { cx: 1400, cy: 330 };
const CARVE = { x: 60, y: 560, w: 470, h: 130 };
const EXIT = { x: 792, y: 430, w: 116, h: 140 };

export default {
  id: 'scales',
  solution: () => {
    const pick = (from, n, sum) => (n === 0 ? (sum === 0 ? [] : null) : from.reduce((hit, s, i) => hit || ((r) => r && [s, ...r])(pick(from.slice(i + 1), n - 1, sum - s)), null));
    return (pick(STONES, CUPS, HEART) || ['אין אבנים שמאזנות את הלב']).map(String);
  },
  title: 'אולם המאזניים',
  intro: 'אולם ארוך של עמודים, ובמעבר המרכזי ניצבים מאזניים גדולים מגרניט שחור — מאזני מאעת, שעליהם נשקלים המתים. כף אחת מחזיקה לב אבן מגולף; השנייה תלויה ריקה וגבוהה, ושלושה גביעים קטנים חצובים בה. לצידם מחכה שולחן אבן עם משקולות.',
  lintStates: [{ label: 'balanced', flags: { scales_balanced: true } }],

  scene(state) {
    const done = balanced(state);
    const amuletHere = done && !state.journal?.some?.(e => e.id === 'amulet_scales');
    const tilt = done ? 0 : -12;
    const S = SCALE;
    return `
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>
        ${kitDefs()}
        <radialGradient id="gd_sc_torch" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stop-color="rgba(255,178,77,0.4)"/><stop offset="1" stop-color="rgba(255,178,77,0)"/>
        </radialGradient>
      </defs>
      <foreignObject x="0" y="0" width="1600" height="900"><video xmlns="http://www.w3.org/1999/xhtml" autoplay loop muted playsinline poster="art/scales.webp" style="width:100%;height:100%;object-fit:cover;display:block;"><source src="art/scales.mp4" type="video/mp4"/></video></foreignObject>
      <ellipse cx="260" cy="480" rx="160" ry="130" fill="url(#gd_sc_torch)" class="glow"/>
      <ellipse cx="1300" cy="480" rx="160" ry="130" fill="url(#gd_sc_torch)" class="glow"/>

      <g data-mount="inset" transform="translate(${MAAT.cx} ${MAAT.cy})">
        <ellipse cx="0" cy="0" rx="54" ry="118" fill="#000" opacity="0.35"/>
        <path d="M-18 100 L-14 -40 Q0 -70 14 -40 L18 100 Z" fill="#3a2a12" stroke="#d4a72a" stroke-width="2"/>
        <circle cx="0" cy="-58" r="14" fill="#3a2a12" stroke="#d4a72a" stroke-width="2"/>
        <path d="M6 -72 Q22 -110 10 -128 Q2 -100 6 -72Z" fill="#5aa0d0" stroke="#d4a72a" stroke-width="1"/>
        <path d="M14 -20 l36 -20" stroke="#d4a72a" stroke-width="3"/>
      </g>

      ${pedestal({ cx: S.cx, topY: S.topY, floorY: S.floorY, w: 170, material: 'basalt' })}
      <g data-mount="post">
        <rect x="${S.cx - 8}" y="${S.beamY}" width="16" height="${S.topY - S.beamY}" fill="#2a2a2f"/>
        <g transform="translate(${S.cx} ${S.beamY}) rotate(${tilt})">
          <rect x="-240" y="-8" width="480" height="16" rx="6" fill="#3a3a40"/>
          <circle cx="0" cy="0" r="12" fill="#d4a72a"/>
          <line x1="-220" y1="0" x2="-220" y2="70" stroke="#555" stroke-width="3"/>
          <path d="M-280 70 a60 22 0 0 0 120 0 z" fill="#3a3a40"/>
          <path d="M-220 40 q-22 -26 -44 -4 q-10 14 44 40 q54 -26 44 -40 q-22 -22 -44 4z" fill="#7a1f2b" stroke="#d4a72a" stroke-width="1.5"/>
          <line x1="220" y1="0" x2="220" y2="70" stroke="#555" stroke-width="3"/>
          <path d="M160 70 a60 22 0 0 0 120 0 z" fill="#3a3a40"/>
          ${[-34, 0, 34].map(dx => `
            <ellipse cx="${220 + dx}" cy="74" rx="13" ry="6" fill="#141418" stroke="#d4a72a" stroke-width="1.2"/>
            ${done ? `<rect x="${220 + dx - 9}" y="58" width="18" height="14" rx="3" fill="#d4a72a"/>` : ''}`).join('')}
        </g>
        ${amuletHere ? `<g class="beckon">
          <rect x="${S.cx - 50}" y="${S.topY + 70}" width="100" height="70" rx="6" fill="#0a0703" stroke="#d4a72a" stroke-width="3"/>
          <g transform="translate(${S.cx} ${S.topY + 104})"><ellipse cx="0" cy="0" rx="18" ry="24" fill="#2f6fb0" stroke="#f2d774" stroke-width="3"/><circle cx="0" cy="-28" r="7" fill="#f2d774"/></g>
        </g>` : ''}
      </g>

      ${panel({ ...CARVE, material: 'sandstone', mount: 'inset', rx: 4, body: `
        <g font-family="Heebo, 'Frank Ruhl Libre', var(--serif, Georgia, serif)" fill="#2e2210" direction="rtl" text-anchor="middle">
          <text x="${CARVE.x + CARVE.w / 2}" y="${CARVE.y + 34}" font-size="18.5">"משקל הלב שלוש-עשרה דבן.</text>
          <text x="${CARVE.x + CARVE.w / 2}" y="${CARVE.y + 66}" font-size="18.5">שלושה גביעים בכף הנוצה, ואף אחד</text>
          <text x="${CARVE.x + CARVE.w / 2}" y="${CARVE.y + 98}" font-size="18.5">אינו נשאר ריק. השוו את הנוצה אליו."</text>
        </g>` })}

      <g data-mount="floor">
        ${shadow(TABLE.x + TABLE.w / 2, TABLE.y + 92, TABLE.w * 0.55, 10)}
        ${[TABLE.x + 20, TABLE.x + TABLE.w - 34].map(x => `<rect x="${x}" y="${TABLE.y + 12}" width="14" height="80" fill="url(#sk_basalt)"/>`).join('')}
        <rect x="${TABLE.x}" y="${TABLE.y}" width="${TABLE.w}" height="16" rx="3" fill="url(#sk_basalt)" stroke="#14130f" stroke-width="2"/>
        ${STONES.map((w, i) => `<g transform="translate(${TABLE.x + 26 + i * 48} ${TABLE.y - 16})"><rect x="-20" y="-16" width="40" height="32" rx="5" fill="#3a2a12" stroke="#d4a72a" stroke-width="1.5"/><text x="0" y="6" text-anchor="middle" font-size="17" fill="#f2d774" font-family="var(--serif, Georgia, serif)">${w}</text></g>`).join('')}
      </g>

      <path d="M0 900 L0 856 Q800 894 1600 856 L1600 900 Z" fill="#050301"/>
    </svg>`;
  },

  hotspots(state) {
    const spots = [];
    const done = balanced(state);
    spots.push({ id: 'inscription', ...CARVE, label: 'האמת החקוקה',
      onInteract(game) {
        game.journal.add('note_scales', { title: 'אולם המאזניים', category: 'note',
          html: '<p>"משקל הלב שלוש-עשרה דבן. שלושה גביעים בכף הנוצה, ואף אחד אינו נשאר ריק. השוו את הנוצה אליו."</p>' });
        game.say('"שלושה גביעים בכף הנוצה, ואף אחד אינו נשאר ריק." שלוש-עשרה בדיוק — ובשלוש אבנים בדיוק. הועתק לפנקס.');
      } });
    spots.push({ id: 'maat', x: MAAT.cx - 70, y: MAAT.cy - 140, w: 140, h: 260, label: 'מאעת ונוצתה',
      onInteract(game) { game.say('מאעת, האמת עצמה, מושיטה את הנוצה שהמשקולות שלך צריכות להשתוות אליה. היא לא נראית כמו מי שמעגלת פינות, מאיה.'); } });

    if (!done) {
      spots.push({ id: 'scale', x: SCALE.cx - 270, y: SCALE.beamY - 50, w: 450, h: SCALE.floorY - SCALE.beamY + 50, label: 'מאזני מאעת',
        onInteract(game) { openScale(game); } });
      spots.push({ id: 'shelf', x: TABLE.x - 10, y: TABLE.y - 50, w: TABLE.w + 20, h: 150, label: 'אבני המשקל',
        onInteract(game) { openScale(game); } });
    } else {
      if (!(state.journal || []).some(e => e.id === 'amulet_scales')) {
        spots.push({ id: 'amulet', x: SCALE.cx - 60, y: SCALE.topY + 60, w: 120, h: 90, label: 'קמע בבסיס',
          onInteract(game) {
            game.journal.add('amulet_scales', { title: 'קמע המאזניים', category: 'sun', sign: 'נוצה', sun: { rays: 4, letter: 'H' } });
            game.say('הקורה המאוזנת שחררה מגירה בבסיס הגרניט. בפנים: קמע עם נוצה על גבו, ארבעה חרוזים לאורכו, והאות H.');
            game.refreshScene();
          } });
      }
      spots.push({ id: 'exit', ...EXIT, label: 'הפתח בקצה האולם',
        onInteract(game) {
          if (!game.journal.has('amulet_scales')) {
            game.journal.add('amulet_scales', { title: 'קמע המאזניים', category: 'sun', sign: 'נוצה', sun: { rays: 4, letter: 'H' } });
            game.say('את מתכופפת אל המגירה הפתוחה בדרכך החוצה ולוקחת את הקמע: נוצה על גבו, ארבעה חרוזים, והאות H.');
            game.completeRoom({ delay: 3000 });
            return;
          }
          game.completeRoom({ delay: 600 });
        } });
    }
    return spots;
  },

  hints: [
    { text: 'איזון פירושו שוויון — שלוש-עשרה דבן. אבל קראי שוב את החריטה: לכף הנוצה יש שלושה גביעים, ואף אחד מהם אינו יכול להישאר ריק.', cost: 60 },
    { text: 'שלוש אבנים בדיוק מתוך 1, 2, 4, 7 ו-9 צריכות להסתכם ל-13. נסי את ה-9 קודם: האם שתי אבנים אחרות יכולות להשלים את ה-4 הנותרים?', cost: 120 },
    { text: 'ה-2, ה-4 וה-7. (עם ה-9, שתי האחרות היו חייבות להיות 1 ו-3 — ואין אבן 3.)', cost: 240 },
  ],
};

function openScale(game) {
  const on = new Set(game.getFlag('scales_on') || []);
  game.openPuzzle({
    id: 'scales_balance',
    title: 'שקילת הלב',
    render(body, api) {
      body.innerHTML = `
        ${plateHero('art/scales.webp', { x: SCALE.cx, y: (SCALE.beamY + SCALE.topY) / 2 })}
        <p class="puzzle-desc">לב האבן שוקל <strong>${HEART} דבן</strong>. בכף הנוצה יש
        <strong>${CUPS} גביעים</strong> — הניחי אבן אחת בכל גביע, כך שהשלוש יחד ישתוו ללב.</p>
        <div class="puzzle-row" dir="ltr" id="sc-stones"></div>
        <p style="text-align:center; font-size:20px; margin:6px 0;">גביעים מלאים: <strong id="sc-cups">0</strong> / ${CUPS} &nbsp;·&nbsp; על הכף: <strong id="sc-total">0</strong> / ${HEART} דבן</p>
        <p style="text-align:center; font-style:italic; color:var(--text-dim);" id="sc-tilt">הקורה נוטה בכבדות אל עבר הלב.</p>
        <div class="puzzle-feedback"></div>`;
      const row = body.querySelector('#sc-stones');
      const totalEl = body.querySelector('#sc-total');
      const cupsEl = body.querySelector('#sc-cups');
      const tiltEl = body.querySelector('#sc-tilt');
      const sum = () => [...on].reduce((a, b) => a + b, 0);
      const refresh = () => {
        const s = sum();
        totalEl.textContent = s;
        cupsEl.textContent = on.size;
        tiltEl.textContent = s === HEART ? 'הקורה צפה מאוזנת לחלוטין.'
          : s < HEART ? 'הקורה נוטה בכבדות אל עבר הלב.' : 'הכף צונחת — משקל רב מדי.';
        game.setFlag('scales_on', [...on]);
      };
      STONES.forEach(w => {
        const b = document.createElement('button');
        b.className = 'btn btn-ghost';
        b.style.minWidth = '64px';
        const paint = () => { b.textContent = `${w}${on.has(w) ? ' ✓' : ''}`; b.classList.toggle('btn-primary', on.has(w)); };
        paint();
        b.addEventListener('click', () => {
          if (!on.has(w) && on.size >= CUPS) { api.setFeedback('כל שלושת הגביעים מלאים — הרימי קודם אבן החוצה.', 'bad'); return; }
          on.has(w) ? on.delete(w) : on.add(w);
          api.setFeedback('', '');
          paint(); refresh(); game.playSfx('click');
        });
        row.appendChild(b);
      });
      refresh();
      const foot = document.createElement('div');
      foot.className = 'puzzle-row';
      foot.innerHTML = `<button class="btn btn-primary" id="sc-try">בדקי את הקורה</button>`;
      body.appendChild(foot);
      body.querySelector('#sc-try').addEventListener('click', () => {
        if (sum() === HEART && on.size === CUPS) {
          game.setFlag('scales_balanced');
          game.playSfx('unlock');
          api.solved({ message: 'שלושה גביעים, שלוש אבנים, והקורה מתנדנדת, רועדת ונעצרת מאוזנת על הפלס. האמת מרוצה. בבסיס הגרניט נפתחת מגירה בהחלקה.' });
          game.refreshScene();
        } else if (sum() === HEART) {
          api.fail('הקורה מאוזנת — אבל גביע אחד עומד ריק, ומאעת לא תקבל נוצה חצי-מולבשת.');
        } else {
          api.fail(sum() < HEART ? 'הלב עדיין כבד יותר מהנוצה.' : 'כבד מדי — הנוצה עפה למעלה.');
        }
      });
    },
  });
}
