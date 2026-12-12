// ROOM 3 — The Clock & Milk Cellar (מרתף השעונים).
// Step 1: Use the Brass Cellar Key from Room 2 on the iron wall cabinet to get
// the clockmaker's bottle order note ("read clockwise from 12:00").
// Step 2: Read the 4 milk bottles on the wooden shelf by their clock hours:
//   12:00 -> M, 03:00 -> I, 06:00 -> L, 09:00 -> K  =>  MILK.
// Reward: Collar tag #4 (Lantern sign, E, 4 bells).

import { kitDefs, panel, plateHero } from '../../../shared/js/scenekit.js';

const ALPHA = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const WORD = 'MILK';

const BOTTLES = [
  { label: '06:00', letter: 'L', angle: 180 },
  { label: '12:00', letter: 'M', angle: 0 },
  { label: '03:00', letter: 'I', angle: 90 },
  { label: '09:00', letter: 'K', angle: 270 },
];

function cabinetOpen(state) { return !!state.flags.cellar_cabinetOpen; }
function isOpen(state) { return !!state.flags.cellar_open; }

const SHELF = { x: 240, y: 170, w: 280, h: 350 };
const CABINET = { x: 730, y: 270, w: 210, h: 210 };
const CHEST = { x: 470, y: 560, w: 290, h: 230 };
const NICHE = { x: 860, y: 580, w: 130, h: 140 };
const EXIT = { x: 1110, y: 310, w: 220, h: 330 };

function miniClock(angle, letter, label, x, y) {
  const rad = ((angle - 90) * Math.PI) / 180;
  const hx = Math.cos(rad) * 18;
  const hy = Math.sin(rad) * 18;
  return `<g transform="translate(${x} ${y})">
    <circle cx="0" cy="0" r="24" fill="#101628" stroke="#d9b150" stroke-width="2.2"/>
    <line x1="0" y1="0" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}" stroke="#f7de8a" stroke-width="3" stroke-linecap="round"/>
    <circle cx="0" cy="0" r="3" fill="#f7de8a"/>
    <text x="0" y="44" text-anchor="middle" font-size="14" fill="#e6ebf5" font-family="Consolas, monospace">${label}</text>
    <text x="0" y="-34" text-anchor="middle" font-size="22" fill="#f7de8a" font-family="Georgia, serif" font-weight="bold">${letter}</text>
  </g>`;
}

export default {
  id: 'cellar',
  solution: WORD,
  title: 'מרתף השעונים',
  intro: 'אור נר חמים מרצד במרתף הלבנים שמתחת לבית, מאיה. על המדף משמאל ניצבים ארבעה בקבוקי חלב עתיקים חתומים בשעות ובאותיות, על הקיר תלוי ארון ברזל נעול, ועל הרצפה מחכה תיבת עץ עם מנעול של ארבע אותיות. ברונו מכווץ שפם אל עבר הארון שעל הקיר.',
  lintStates: [
    { label: 'cabinet', flags: { cellar_cabinetOpen: true } },
    { label: 'open', flags: { cellar_cabinetOpen: true, cellar_open: true } },
  ],

  scene(state) {
    const cab = cabinetOpen(state);
    const open = isOpen(state);
    const tagHere = open && !state.journal?.some?.(e => e.id === 'tag_cellar');
    const d = [0, 1, 2, 3].map(i => state.flags[`cl_d${i}`] ?? 0);

    return `
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>
        ${kitDefs()}
        <radialGradient id="mb_cl_lamp" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stop-color="rgba(255,180,82,0.45)"/><stop offset="1" stop-color="rgba(255,180,82,0)"/>
        </radialGradient>
      </defs>
      <image href="art/cellar.jpg" x="0" y="0" width="1600" height="900" preserveAspectRatio="xMidYMid slice"/>
      <ellipse cx="995" cy="540" rx="160" ry="130" fill="url(#mb_cl_lamp)" class="glow" data-fx="glow"/>

      ${panel({ x: 250, y: 120, w: 300, h: 136, material: 'darkwood', mount: 'bracket', rx: 6, body: `
        <g transform="translate(260 120)">
          ${BOTTLES.map((b, i) => miniClock(b.angle, b.letter, b.label, 38 + i * 68, 72)).join('')}
        </g>` })}

      ${cab
        ? panel({ ...CABINET, material: 'parchment', mount: 'nails', rx: 4, body: `
          <g font-family="Heebo, Georgia, serif" fill="#2e2210" direction="rtl" text-anchor="end">
            <text x="${CABINET.x + CABINET.w - 16}" y="${CABINET.y + 42}" font-size="16" font-weight="bold">פתק המרתף:</text>
            <text x="${CABINET.x + CABINET.w - 16}" y="${CABINET.y + 76}" font-size="15">"קראי את תוויות</text>
            <text x="${CABINET.x + CABINET.w - 16}" y="${CABINET.y + 104}" font-size="15">הבקבוקים לפי השעון:</text>
            <text x="${CABINET.x + CABINET.w - 16}" y="${CABINET.y + 136}" font-size="15">התחילי ב-12:00 ונעי</text>
            <text x="${CABINET.x + CABINET.w - 16}" y="${CABINET.y + 164}" font-size="15">עם כיוון המחוגים."</text>
          </g>` })
        : `<g data-mount="bolts">
            <rect x="${CABINET.x + 25}" y="${CABINET.y + 146}" width="160" height="40" rx="6" fill="#101628" stroke="#d9b150" stroke-width="2"/>
            <text x="${CABINET.x + 105}" y="${CABINET.y + 172}" text-anchor="middle" font-size="14" fill="#f7de8a" direction="rtl" font-family="Heebo, Georgia, serif">ארון נעול במפתח</text>
          </g>`}

      ${panel({ x: CHEST.x + 18, y: CHEST.y + 62, w: 254, h: 64, material: 'iron', mount: 'bolts', rx: 6, body: `
        ${open
          ? `<text x="${CHEST.x + 145}" y="${CHEST.y + 101}" text-anchor="middle" font-size="17" fill="#7cf0be" direction="rtl" font-family="Heebo, Georgia, serif">תיבה פתוחה</text>`
          : `<g font-family="Georgia, serif" font-size="26" fill="#f7de8a" text-anchor="middle">
              ${d.map((v, i) => `<text x="${CHEST.x + 62 + i * 55}" y="${CHEST.y + 103}">${ALPHA[v]}</text>`).join('')}
            </g>`}` })}

      ${open ? `<g data-mount="inset">
        <rect x="${NICHE.x}" y="${NICHE.y}" width="${NICHE.w}" height="${NICHE.h}" rx="8" fill="#0a0e1c" stroke="#f7de8a" stroke-width="2.5"/>
        ${tagHere ? `<g class="beckon" transform="translate(${NICHE.x + NICHE.w / 2} ${NICHE.y + 70})">
          <circle cx="0" cy="0" r="28" fill="#18213a" stroke="#f7de8a" stroke-width="3"/>
          <text x="0" y="9" text-anchor="middle" font-size="24" fill="#f7de8a" font-family="Georgia, serif" font-weight="bold">E</text>
        </g>` : ''}
      </g>` : ''}
    </svg>`;
  },

  hotspots(state) {
    const spots = [];
    const cab = cabinetOpen(state);
    const open = isOpen(state);

    spots.push({
      id: 'bottles', ...SHELF, label: 'בקבוקי החלב והשעונים',
      onInteract(game) {
        const html = `<p>ארבעה בקבוקים עומדים על מדף העץ, ועל כל אחד תווית של שעון אנלוגי ואות לטינית:</p>
          <div style="display:flex;justify-content:center;gap:18px;margin:14px 0;direction:ltr;">
            ${BOTTLES.map(b => `<div style="text-align:center;background:#101628;padding:10px 14px;border-radius:8px;border:1px solid #d9b150;">
              <div style="font-size:24px;color:#f7de8a;font-weight:bold;">${b.letter}</div>
              <div style="font-size:14px;color:#9aa7c4;">${b.label}</div>
            </div>`).join('')}
          </div>
          <p style="color:var(--text-dim);">הסדר שבו הם עומדים על המדף מעורבב — בדקי את הפתק שבארון הברזל כדי לדעת איך לסדר אותם.</p>`;
        game.journal.add('note_cl_bottles', { title: 'תוויות הבקבוקים (מרתף)', category: 'note', html });
        game.dialog({ title: 'בקבוקי המרתף', html });
      },
    });

    if (!cab) {
      spots.push({
        id: 'cabinet', ...CABINET, label: 'ארון הברזל הנעול',
        onInteract(game) {
          if (game.selectedItem === 'cellar_key' || game.hasItem('cellar_key')) {
            if (game.selectedItem === 'cellar_key') {
              game.useSelected();
            } else {
              game.removeItem('cellar_key');
            }
            game.setFlag('cellar_cabinetOpen');
            game.playSfx('unlock');
            game.journal.add('note_cl_rule', {
              title: 'פתק המרתף (הוראת השעון)', category: 'note',
              html: '<p>"קראי את תוויות הבקבוקים לפי כיוון מחוגי השעון: התחילי ב-12:00 ונעי עם כיוון השעון (12 &larr; 3 &larr; 6 &larr; 9)."</p>',
            });
            game.say('השתמשת במפתח המרתף! בתוך ארון הברזל מצאת פתק: "קראי את תוויות הבקבוקים לפי כיוון השעון, החל משעה 12:00."');
            game.refreshScene();
          } else {
            game.say('ארון הברזל נעול. אולי הבאת מפתח קטן מהחממה בתיק שלך, מאיה?');
          }
        },
      });
    } else {
      spots.push({
        id: 'cabinet_note', ...CABINET, label: 'פתק המרתף בארון',
        onInteract(game) {
          const html = '<p>"קראי את תוויות הבקבוקים לפי כיוון מחוגי השעון: התחילי בשעה <strong>12:00</strong> ונעי קדימה (12 &rarr; 3 &rarr; 6 &rarr; 9)."</p>';
          game.journal.add('note_cl_rule', { title: 'פתק המרתף (הוראת השעון)', category: 'note', html });
          game.dialog({ title: 'הוראת השעון', html });
        },
      });
    }

    if (!open) {
      spots.push({
        id: 'chest', ...CHEST, label: 'תיבת העץ — מנעול ארבע אותיות',
        onInteract(game) { openChest(game); },
      });
    } else {
      if (!(state.journal || []).some(e => e.id === 'tag_cellar')) {
        spots.push({
          id: 'tag', x: NICHE.x - 4, y: NICHE.y - 4, w: NICHE.w + 8, h: NICHE.h + 8, label: 'תג קולר מכסף מהתיבה',
          onInteract(game) {
            game.journal.add('tag_cellar', { title: 'תג קולר — פנס', category: 'sun', sign: 'פנס', sun: { rays: 4, letter: 'E' } });
            game.say('ברונו מגרגר בהתלהבות ליד התיבה הפתוחה! תג כסף רביעי: סמל פנס, ארבעה פעמונים, והאות E.');
            game.refreshScene();
          },
        });
      }
      spots.push({
        id: 'exit', ...EXIT, label: 'מדרגות הגג',
        onInteract(game) {
          if (!game.journal.has('tag_cellar')) {
            game.journal.add('tag_cellar', { title: 'תג קולר — פנס', category: 'sun', sign: 'פנס', sun: { rays: 4, letter: 'E' } });
          }
          game.say('עם תג הפנס בכיס את מטפסת אחרי ברונו במדרגות הלולייניות אל גג הרעפים שמתחת לכוכבים.');
          game.completeRoom({ delay: 1600 });
        },
      });
    }
    return spots;
  },

  hints(state) {
    if (!cabinetOpen(state)) {
      return [
        { text: 'מאיה, הארון הקטן שעל הקיר נעול, וברונו מרחרח את המנעול שלו. מה הבאת מהחממה הקודמת?', cost: 60 },
        { text: 'פתחי את ארון הקיר באמצעות מפתח המרתף מהתיק שלך כדי לגלות את סדר הקריאה של בקבוקי החלב שעל המדף.', cost: 120 },
        { text: 'פתחי את ארון הברזל עם מפתח המרתף, ולאחר מכן קראי את הבקבוקים מ-12:00 עם כיוון השעון: MILK.', cost: 240 },
      ];
    }
    return [
      { text: 'על המדף יש ארבעה בקבוקים, ועל כל אחד מסומנים שעה ואות. סדרי אותם לפי ההוראה שמצאת בארון.', cost: 60 },
      { text: 'השעות שעל הבקבוקים הן 12:00, 03:00, 06:00 ו-09:00. סדרי אותן עם כיוון השעון מהשעה שתים-עשרה.', cost: 120 },
      { text: '12:00 הוא M, 03:00 הוא I, 06:00 הוא L, ו-09:00 הוא K. הזיני MILK במנעול התיבה.', cost: 240 },
    ];
  },
};

function openChest(game) {
  const v = [0, 1, 2, 3].map(i => game.getFlag(`cl_d${i}`) ?? 0);
  game.openPuzzle({
    id: 'cellar_chest',
    title: 'מנעול תיבת המרתף',
    render(body, api) {
      body.innerHTML = `
        ${plateHero('art/cellar.jpg', { x: CHEST.x + CHEST.w / 2, y: CHEST.y + CHEST.h / 2 })}
        <p class="puzzle-desc">ארבע טבעות אותיות מפליז. קראי את ארבעת בקבוקי החלב לפי סדר מחוגי השעון החל מהשעה 12:00.</p>
        <div class="puzzle-row" dir="ltr" id="cl-dials"></div>
        <div class="puzzle-row"><button class="btn btn-primary" id="cl-try">פתחי את התיבה</button></div>
        <div class="puzzle-feedback"></div>`;
      const row = body.querySelector('#cl-dials');
      v.forEach((val, i) => {
        const dial = document.createElement('div');
        dial.className = 'dial';
        dial.innerHTML = `<button class="dial-btn" data-d="1" aria-label="למעלה">&#9650;</button><div class="dial-face">${ALPHA[val]}</div><button class="dial-btn" data-d="-1" aria-label="למטה">&#9660;</button>`;
        const face = dial.querySelector('.dial-face');
        dial.querySelectorAll('.dial-btn').forEach(btn => btn.addEventListener('click', () => {
          v[i] = (v[i] + Number(btn.dataset.d) + 26) % 26;
          face.textContent = ALPHA[v[i]];
          face.classList.remove('tick'); void face.offsetWidth; face.classList.add('tick');
          game.playSfx('click');
          game.setFlag(`cl_d${i}`, v[i]);
        }));
        row.appendChild(dial);
      });
      body.querySelector('#cl-try').addEventListener('click', () => {
        const w = v.map(x => ALPHA[x]).join('');
        if (w === WORD) {
          game.setFlag('cellar_open');
          game.playSfx('unlock');
          api.solved({ message: 'MILK — כמובן, מה שעושה חתול טוקסידו מאושר! מכסה התיבה נפתח וחושף את תג הפנס ואת הדלת למדרגות הגג.' });
          game.refreshScene();
        } else {
          api.fail('הטבעות תקועות, מאיה. בדקי שוב את השעות על ארבעת הבקבוקים בכיוון השעון מ-12:00.');
        }
      });
    },
  });
}
