// ROOM 4 — The Starlit Rooftop (גג הרעפים והארובות).
// Puzzle: Four rooftop chimneys carry wind-vane plates (#1: N, #2: E, #3: SW, #4: NW).
// The rooftop rule slate reads: "Set each hatch dial to the wind OPPOSITE the chimney vane."
// Answer: #1 S, #2 W, #3 NE, #4 SE.
// Reward: Collar tag #2 (Whiskers sign, O, 2 bells).

import { kitDefs, panel, plateHero } from '../../../shared/js/scenekit.js';

const COMPASS = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
const VANES = [
  { id: 1, shown: 'N', want: 'S' },
  { id: 2, shown: 'E', want: 'W' },
  { id: 3, shown: 'SW', want: 'NE' },
  { id: 4, shown: 'NW', want: 'SE' },
];
const ANSWER = VANES.map(v => v.want);

function isOpen(state) { return !!state.flags.rooftop_open; }

const SLATE = { x: 640, y: 120, w: 340, h: 148 };
const CHIM_L = { x: 240, y: 200, w: 200, h: 250 };
const CHIM_R = { x: 1280, y: 200, w: 200, h: 250 };
const HATCH = { x: 470, y: 580, w: 470, h: 250 };
const NICHE = { x: 1010, y: 610, w: 140, h: 140 };

export default {
  id: 'rooftop',
  solution: ANSWER,
  title: 'גג הרעפים',
  intro: 'רוח לילית קרירה נושבת על רעפי הצפחה של הגג, מאיה. ברונו צועד בביטחון לאורך המעקה מול הירח החצי-מלא. על הארובות משני הצדדים מותקנות שבשבות נחושת ממוספרות, ובמרכז הרצפה מונח צוהר כניסה לעליית הגג של הבית.',
  lintStates: [{ label: 'open', flags: { rooftop_open: true } }],

  scene(state) {
    const open = isOpen(state);
    const tagHere = open && !state.journal?.some?.(e => e.id === 'tag_rooftop');
    const cur = [0, 1, 2, 3].map(i => COMPASS[state.flags[`rt_d${i}`] ?? 0]);

    return `
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>
        ${kitDefs()}
        <radialGradient id="mb_rt_moon" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stop-color="rgba(160,200,255,0.35)"/><stop offset="1" stop-color="rgba(160,200,255,0)"/>
        </radialGradient>
      </defs>
      <image href="art/rooftop.jpg" x="0" y="0" width="1600" height="900" preserveAspectRatio="xMidYMid slice"/>
      <ellipse cx="1115" cy="170" rx="140" ry="110" fill="url(#mb_rt_moon)" class="glow" data-fx="glow"/>

      ${panel({ ...SLATE, material: 'slate', mount: 'chains', anchorY: 0, rx: 6, body: `
        <g font-family="Heebo, Georgia, serif" fill="#e6ebf5" direction="rtl" text-anchor="end">
          <text x="${SLATE.x + SLATE.w - 18}" y="${SLATE.y + 38}" font-size="16" fill="#f7de8a" font-weight="bold">לוחית הרוח שעל הגג:</text>
          <text x="${SLATE.x + SLATE.w - 18}" y="${SLATE.y + 72}" font-size="16">"צוהר הירח נפתח רק מול</text>
          <text x="${SLATE.x + SLATE.w - 18}" y="${SLATE.y + 102}" font-size="16">הרוח הנגדית: כוונו כל חוגה</text>
          <text x="${SLATE.x + SLATE.w - 18}" y="${SLATE.y + 130}" font-size="16">הפוך מכיוון השבשבת שעל הארובה."</text>
        </g>` })}

      ${panel({ x: CHIM_L.x, y: CHIM_L.y + 40, w: 196, h: 126, material: 'brass', mount: 'bolts', rx: 6, body: `
        <g font-family="Consolas, monospace" fill="#2a1d05" text-anchor="middle">
          <text x="${CHIM_L.x + 98}" y="${CHIM_L.y + 74}" font-size="14" direction="rtl" font-family="Heebo, Georgia, serif" font-weight="bold">ארובה מערבית</text>
          <text x="${CHIM_L.x + 98}" y="${CHIM_L.y + 110}" font-size="22" font-weight="bold">#1: ${VANES[0].shown}</text>
          <text x="${CHIM_L.x + 98}" y="${CHIM_L.y + 146}" font-size="22" font-weight="bold">#2: ${VANES[1].shown}</text>
        </g>` })}

      ${panel({ x: CHIM_R.x, y: CHIM_R.y + 40, w: 196, h: 126, material: 'brass', mount: 'bolts', rx: 6, body: `
        <g font-family="Consolas, monospace" fill="#2a1d05" text-anchor="middle">
          <text x="${CHIM_R.x + 98}" y="${CHIM_R.y + 74}" font-size="14" direction="rtl" font-family="Heebo, Georgia, serif" font-weight="bold">ארובה מזרחית</text>
          <text x="${CHIM_R.x + 98}" y="${CHIM_R.y + 110}" font-size="22" font-weight="bold">#3: ${VANES[2].shown}</text>
          <text x="${CHIM_R.x + 98}" y="${CHIM_R.y + 146}" font-size="22" font-weight="bold">#4: ${VANES[3].shown}</text>
        </g>` })}

      ${panel({ x: HATCH.x + 40, y: HATCH.y + 66, w: 390, h: 100, material: 'steel', mount: 'bolts', rx: 8, body: `
        ${open
          ? `<text x="${HATCH.x + 235}" y="${HATCH.y + 124}" text-anchor="middle" font-size="19" fill="#7cf0be" direction="rtl" font-family="Heebo, Georgia, serif">הצוהר אל עליית הגג פתוח!</text>`
          : `<g font-family="Consolas, monospace" font-size="24" fill="#f7de8a" text-anchor="middle">
              ${cur.map((v, i) => `<text x="${HATCH.x + 100 + i * 90}" y="${HATCH.y + 124}">${v}</text>`).join('')}
            </g>`}` })}

      ${open ? `<g data-mount="floor">
        <rect x="${NICHE.x}" y="${NICHE.y}" width="${NICHE.w}" height="${NICHE.h}" rx="8" fill="#0a0e1c" stroke="#f7de8a" stroke-width="2.5"/>
        ${tagHere ? `<g class="beckon" transform="translate(${NICHE.x + NICHE.w / 2} ${NICHE.y + 70})">
          <circle cx="0" cy="0" r="28" fill="#18213a" stroke="#f7de8a" stroke-width="3"/>
          <text x="0" y="9" text-anchor="middle" font-size="24" fill="#f7de8a" font-family="Georgia, serif" font-weight="bold">O</text>
        </g>` : ''}
      </g>` : ''}
    </svg>`;
  },

  hotspots(state) {
    const spots = [];
    const open = isOpen(state);

    spots.push({
      id: 'slate', ...SLATE, label: 'לוחית הרוח שעל הגג',
      onInteract(game) {
        const html = '<p>"צוהר הירח נפתח רק מול הרוח הנגדית: כוונו כל חוגה על הצוהר <strong>הפוך</strong> מכיוון השבשבת שעל הארובה (180 מעלות מולו)."</p>';
        game.journal.add('note_rt_rule', { title: 'לוחית הרוח (גג הרעפים)', category: 'note', html });
        game.say('"כוונו כל חוגה הפוך מכיוון השבשבת שעל הארובה." הועתק למחברת.');
      },
    });

    spots.push({
      id: 'chimney_l', ...CHIM_L, label: 'שבשבות הארובה המערבית (#1, #2)',
      onInteract(game) {
        const html = '<p>על לוח הנחושת של הארובה המערבית חרוטים:<br><strong>שבשבת #1: N</strong><br><strong>שבשבת #2: E</strong></p>';
        game.journal.add('note_rt_west', { title: 'ארובה מערבית (#1, #2)', category: 'note', html });
        game.dialog({ title: 'ארובה מערבית', html });
      },
    });

    spots.push({
      id: 'chimney_r', ...CHIM_R, label: 'שבשבות הארובה המזרחית (#3, #4)',
      onInteract(game) {
        const html = '<p>על לוח הנחושת של הארובה המזרחית חרוטים:<br><strong>שבשבת #3: SW</strong><br><strong>שבשבת #4: NW</strong></p>';
        game.journal.add('note_rt_east', { title: 'ארובה מזרחית (#3, #4)', category: 'note', html });
        game.dialog({ title: 'ארובה מזרחית', html });
      },
    });

    if (!open) {
      spots.push({
        id: 'hatch', ...HATCH, label: 'צוהר העץ — ארבע חוגות מצפן',
        onInteract(game) { openHatch(game); },
      });
    } else {
      if (!(state.journal || []).some(e => e.id === 'tag_rooftop')) {
        spots.push({
          id: 'tag', x: NICHE.x - 4, y: NICHE.y - 4, w: NICHE.w + 8, h: NICHE.h + 8, label: 'תג קולר מכסף ליד הצוהר',
          onInteract(game) {
            game.journal.add('tag_rooftop', { title: 'תג קולר — שפם', category: 'sun', sign: 'שפם', sun: { rays: 2, letter: 'O' } });
            game.say('מוצמד לשפת הצוהר: תג שפם מכסף, שני פעמונים, והאות O! עכשיו יש לנו את כל ארבעת התגים.');
            game.refreshScene();
          },
        });
      }
      spots.push({
        id: 'enter_attic', ...HATCH, label: 'רדי דרך הצוהר לעליית הגג',
        onInteract(game) {
          if (!game.journal.has('tag_rooftop')) {
            game.journal.add('tag_rooftop', { title: 'תג קולר — שפם', category: 'sun', sign: 'שפם', sun: { rays: 2, letter: 'O' } });
          }
          game.say('ברונו מזנק ראשון אל תוך עליית הגג החמימה, ואת גולשת מיד אחריו.');
          game.completeRoom({ delay: 1400 });
        },
      });
    }
    return spots;
  },

  hints: [
    { text: 'מאיה, על שתי הארובות רשומים ארבעה כיווני מצפן, אבל הלוחית המרכזית מבקשת לא להעתיק אותם ישר — בדקי מה ההפך של כל כיוון.', cost: 60 },
    { text: 'קחי את הכיוון ההפוך בדיוק ב-180 מעלות לכל ארובה: צפון הופך לדרום, מזרח למערב, דרום-מערב לצפון-מזרח וצפון-מערב לדרום-מזרח.', cost: 120 },
    { text: 'כווני את ארבע החוגות ל-S, W, NE, SE.', cost: 240 },
  ],
};

function openHatch(game) {
  const v = [0, 1, 2, 3].map(i => game.getFlag(`rt_d${i}`) ?? 0);
  game.openPuzzle({
    id: 'rooftop_hatch',
    title: 'מנעול צוהר הגג',
    render(body, api) {
      body.innerHTML = `
        ${plateHero('art/rooftop.jpg', { x: HATCH.x + HATCH.w / 2, y: HATCH.y + HATCH.h / 2 })}
        <p class="puzzle-desc">ארבע חוגות מצפן. כווני כל אחת לכיוון הרוח <strong>ההפוך</strong> לזה שמופיע על השבשבת התואמת (#1–#4).</p>
        <div class="puzzle-row" dir="ltr" id="rt-dials"></div>
        <div class="puzzle-row"><button class="btn btn-primary" id="rt-try">שחררי את הצוהר</button></div>
        <div class="puzzle-feedback"></div>`;
      const row = body.querySelector('#rt-dials');
      v.forEach((val, i) => {
        const dial = document.createElement('div');
        dial.className = 'dial';
        dial.innerHTML = `
          <button class="dial-btn" data-d="1" aria-label="למעלה">&#9650;</button>
          <div class="dial-face">${COMPASS[val]}</div>
          <button class="dial-btn" data-d="-1" aria-label="למטה">&#9660;</button>
          <div class="lever-label">#${i + 1}</div>`;
        const face = dial.querySelector('.dial-face');
        dial.querySelectorAll('.dial-btn').forEach(btn => btn.addEventListener('click', () => {
          v[i] = (v[i] + Number(btn.dataset.d) + COMPASS.length) % COMPASS.length;
          face.textContent = COMPASS[v[i]];
          face.classList.remove('tick'); void face.offsetWidth; face.classList.add('tick');
          game.playSfx('click');
          game.setFlag(`rt_d${i}`, v[i]);
        }));
        row.appendChild(dial);
      });
      body.querySelector('#rt-try').addEventListener('click', () => {
        const cur = v.map(x => COMPASS[x]);
        if (cur.every((dir, i) => dir === ANSWER[i])) {
          game.setFlag('rooftop_open');
          game.playSfx('unlock');
          api.solved({ message: 'בריחי הברזל נמשכים הצידה, הצוהר נפתח אל עליית הגג של הבית, ולצד המסגרת מנצנץ תג השפם מכסף!' });
          game.refreshScene();
        } else {
          api.fail('הצוהר עדיין נעול. ודאי שכל חוגה מצביעה הפוך בדיוק מהשבשבת שלה (#1..#4).');
        }
      });
    },
  });
}
