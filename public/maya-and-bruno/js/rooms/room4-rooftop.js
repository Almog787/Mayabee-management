// ROOM 4 — The Starlit Rooftop (גג הרעפים והארובות).
// Features drifting night clouds, swaying brass chimney weathervanes, grumpy stone cat gargoyle,
// and live rotating SVG compass rose needles in the hatch puzzle modal.
// Puzzle: Four rooftop chimneys carry wind-vane plates (#1: N, #2: E, #3: SW, #4: NW).
// The rooftop rule slate reads: "Set each hatch dial to the wind OPPOSITE the chimney vane."
// Answer: #1 S, #2 W, #3 NE, #4 SE.
// Reward: Silver Collar Seal #2 (Whiskers sign, O, 2 bells).

import { kitDefs, panel, plateHero } from '../../../shared/js/scenekit.js';

const COMPASS = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
const VANES = [
  { id: 1, shown: 'N', want: 'S' },
  { id: 2, shown: 'E', want: 'W' },
  { id: 3, shown: 'SW', want: 'NE' },
  { id: 4, shown: 'NW', want: 'SE' },
];
const ANSWER = VANES.map(v => v.want);

const DEG = { N: 0, NE: 45, E: 90, SE: 135, S: 180, SW: 225, W: 270, NW: 315 };

function isOpen(state) { return !!state.flags.rooftop_open; }

const SLATE = { x: 640, y: 120, w: 340, h: 148 };
const CHIM_L = { x: 240, y: 200, w: 200, h: 250 };
const GARGOYLE = { x: 1020, y: 290, w: 160, h: 160 };
const CHIM_R = { x: 1280, y: 200, w: 200, h: 250 };
const HATCH = { x: 470, y: 580, w: 470, h: 250 };
const NICHE = { x: 1010, y: 610, w: 140, h: 140 };

function miniVane(cx, cy, dir, label) {
  const angle = DEG[dir] ?? 0;
  return `<g transform="translate(${cx} ${cy})">
    <circle cx="0" cy="0" r="22" fill="#101628" stroke="#d9b150" stroke-width="2"/>
    <g class="mb-vane">
      <g transform="rotate(${angle})">
        <line x1="0" y1="12" x2="0" y2="-13" stroke="#f7de8a" stroke-width="2.5" stroke-linecap="round"/>
        <polygon points="0,-16 -5,-7 5,-7" fill="#ffb84d"/>
      </g>
    </g>
    <text x="0" y="36" text-anchor="middle" font-size="14" fill="#2a1d05" font-family="Consolas, monospace" font-weight="bold">${label}</text>
  </g>`;
}

export default {
  id: 'rooftop',
  solution: ANSWER,
  title: 'גג הרעפים',
  intro: 'רוח חצות קרה חורקת בין רעפי הצפחה של בית מס׳ 13. ברונו צועד על המעקה בשיווי משקל יהיר מול הירח החצי-מלא: "ברור שאני הולך על הקצה. ככה כולם רואים שאני מעדיף ליפול באלגנטיות מאשר לחכות עוד רגע למעלית." על הארובות מתנוססות שבשבות מצפן מתנודדות, ובמרכז מחכה הצוהר אל עליית הגג.',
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
          <stop offset="0" stop-color="rgba(160,200,255,0.38)"/><stop offset="1" stop-color="rgba(160,200,255,0)"/>
        </radialGradient>
      </defs>
      <image href="art/rooftop.jpg" x="0" y="0" width="1600" height="900" preserveAspectRatio="xMidYMid slice"/>
      <ellipse cx="1115" cy="170" rx="165" ry="125" fill="url(#mb_rt_moon)" class="mb-moonbeam" data-fx="glow"/>
      <g data-fx="stars">
        <circle cx="290" cy="84" r="2.6" fill="#fff7d6" class="mb-star"/>
        <circle cx="440" cy="60" r="2.2" fill="#cfe0ff" class="mb-star d1"/>
        <circle cx="965" cy="64" r="2.6" fill="#fff7d6" class="mb-star d2"/>
        <circle cx="1390" cy="90" r="2.2" fill="#cfe0ff" class="mb-star d3"/>
        <circle cx="1485" cy="52" r="2.8" fill="#fff7d6" class="mb-star d1"/>
      </g>

      <!-- Drifting moonlit clouds -->
      <g data-fx="clouds" class="mb-cloud">
        <ellipse cx="480" cy="110" rx="145" ry="28" fill="rgba(190,210,245,0.16)"/>
        <ellipse cx="1220" cy="130" rx="175" ry="30" fill="rgba(190,210,245,0.14)"/>
      </g>
      <g data-fx="clouds" class="mb-cloud slow">
        <ellipse cx="780" cy="82" rx="160" ry="24" fill="rgba(190,210,245,0.11)"/>
      </g>

      ${panel({ ...SLATE, material: 'slate', mount: 'chains', anchorY: 0, rx: 6, body: `
        <g font-family="Heebo, Georgia, serif" fill="#e6ebf5" direction="rtl" text-anchor="middle">
          <text x="${SLATE.x + SLATE.w / 2}" y="${SLATE.y + 38}" font-size="16" fill="#f7de8a" font-weight="bold">לוחית הרוח שעל הגג:</text>
          <text x="${SLATE.x + SLATE.w / 2}" y="${SLATE.y + 72}" font-size="15.5">"צוהר הירח נפתח רק מול</text>
          <text x="${SLATE.x + SLATE.w / 2}" y="${SLATE.y + 102}" font-size="15.5">הרוח הנגדית: כוונו כל חוגה</text>
          <text x="${SLATE.x + SLATE.w / 2}" y="${SLATE.y + 130}" font-size="15">הפוך מכיוון השבשבת שעל הארובה."</text>
        </g>` })}

      ${panel({ x: CHIM_L.x, y: CHIM_L.y + 20, w: 200, h: 170, material: 'brass', mount: 'bolts', rx: 6, body: `
        <text x="${CHIM_L.x + 100}" y="${CHIM_L.y + 52}" text-anchor="middle" font-size="14" direction="rtl" fill="#2a1d05" font-family="Heebo, Georgia, serif" font-weight="bold">ארובה מערבית</text>
        ${miniVane(CHIM_L.x + 58, CHIM_L.y + 114, VANES[0].shown, `#1: ${VANES[0].shown}`)}
        ${miniVane(CHIM_L.x + 142, CHIM_L.y + 114, VANES[1].shown, `#2: ${VANES[1].shown}`)}` })}

      ${panel({ x: CHIM_R.x, y: CHIM_R.y + 20, w: 200, h: 170, material: 'brass', mount: 'bolts', rx: 6, body: `
        <text x="${CHIM_R.x + 100}" y="${CHIM_R.y + 52}" text-anchor="middle" font-size="14" direction="rtl" fill="#2a1d05" font-family="Heebo, Georgia, serif" font-weight="bold">ארובה מזרחית</text>
        ${miniVane(CHIM_R.x + 58, CHIM_R.y + 114, VANES[2].shown, `#3: ${VANES[2].shown}`)}
        ${miniVane(CHIM_R.x + 142, CHIM_R.y + 114, VANES[3].shown, `#4: ${VANES[3].shown}`)}` })}

      <!-- Grumpy stone cat gargoyle -->
      <g data-mount="floor" transform="translate(${GARGOYLE.x + 80} ${GARGOYLE.y + 78})">
        <path d="M-36 52 L36 52 L28 16 L-28 16 Z" fill="url(#sk_stone)" stroke="#2c2418" stroke-width="2"/>
        <circle cx="0" cy="-6" r="24" fill="url(#sk_stone)" stroke="#2c2418" stroke-width="2"/>
        <path d="M-18 -20 L-22 -42 L-6 -26 M18 -20 L22 -42 L6 -26" fill="url(#sk_stone)" stroke="#2c2418" stroke-width="2"/>
        <g class="mb-blink">
          <circle cx="-8" cy="-8" r="3" fill="#ffbe5c"/>
          <circle cx="8" cy="-8" r="3" fill="#ffbe5c"/>
        </g>
        <text x="0" y="72" text-anchor="middle" direction="rtl" font-size="14" fill="#e6ebf5" font-family="Heebo, Georgia, serif">שומר האבן</text>
      </g>

      ${panel({ x: HATCH.x + 40, y: HATCH.y + 66, w: 390, h: 100, material: 'steel', mount: 'bolts', rx: 8, body: `
        ${open
          ? `<text x="${HATCH.x + 235}" y="${HATCH.y + 124}" text-anchor="middle" font-size="19" fill="#7cf0be" direction="rtl" font-family="Heebo, Georgia, serif">הצוהר אל עליית הגג פתוח!</text>`
          : `<g font-family="Consolas, monospace" font-size="24" fill="#f7de8a" text-anchor="middle">
              ${cur.map((v, i) => `<text x="${HATCH.x + 100 + i * 90}" y="${HATCH.y + 124}">${v}</text>`).join('')}
            </g>`}` })}

      ${open ? `<g data-mount="floor">
        <rect x="${NICHE.x}" y="${NICHE.y}" width="${NICHE.w}" height="${NICHE.h}" rx="8" fill="#0a0e1c" stroke="#f7de8a" stroke-width="2.5"/>
        ${tagHere ? `<g transform="translate(${NICHE.x + NICHE.w / 2} ${NICHE.y + 70})"><g class="beckon">
          <circle cx="0" cy="0" r="28" fill="#18213a" stroke="#f7de8a" stroke-width="3"/>
          <text x="0" y="9" text-anchor="middle" font-size="24" fill="#f7de8a" font-family="Georgia, serif" font-weight="bold">O</text>
        </g></g>` : ''}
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
        game.say('"כוונו כל חוגה הפוך מכיוון השבשבת שעל הארובה." נשמר בתיק הלילה.');
      },
    });

    spots.push({
      id: 'gargoyle', ...GARGOYLE, label: 'פסל החתול המשקיף',
      onInteract(game) {
        const html = `
          <p>פסל החתול מהאבן שולח מבט עייף אל השמים, וברונו תוקע בו מבט בוחן באותה הבעה ממש.</p>
          <div class="parchment-note" style="margin-top:8px;">
            <span class="mb-memo-stamp">יומן האדריכל · בית 13</span>
            <p>"צפון (N) מביט לדרום (S), מזרח (E) למערב (W), וכל אלכסון מתהפך בדיוק מול עצמו (SW &harr; NE, NW &harr; SE)."</p>
          </div>
          <p style="color:var(--text-dim);margin-top:8px;">ברונו מעיר בקול שקט: <em>"תסלחי לי, אבל הפסל הזה קרוב משפחה רחוק שלי מצד אמא. שתיקה מכובדת ושיפוטיות מושלמת."</em></p>`;
        game.dialog({ title: 'פסל השומר של הגג', html });
      },
    });

    spots.push({
      id: 'chimney_l', ...CHIM_L, label: 'שבשבות הארובה המערבית (#1, #2)',
      onInteract(game) {
        const html = '<p>על לוח הנחושת של הארובה המערבית מסתובבות שתי שבשבות:<br><strong>שבשבת #1: N (צפון)</strong><br><strong>שבשבת #2: E (מזרח)</strong></p>';
        game.journal.add('note_rt_west', { title: 'ארובה מערבית (#1, #2)', category: 'note', html });
        game.dialog({ title: 'ארובה מערבית', html });
      },
    });

    spots.push({
      id: 'chimney_r', ...CHIM_R, label: 'שבשבות הארובה המזרחית (#3, #4)',
      onInteract(game) {
        const html = '<p>על לוח הנחושת של הארובה המזרחית מסתובבות שתי שבשבות:<br><strong>שבשבת #3: SW (דרום-מערב)</strong><br><strong>שבשבת #4: NW (צפון-מערב)</strong></p>';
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
          id: 'tag', x: NICHE.x - 4, y: NICHE.y - 4, w: NICHE.w + 8, h: NICHE.h + 8, label: 'חותם שפם מכסף ליד הצוהר',
          onInteract(game) {
            game.journal.add('tag_rooftop', { title: 'חותם קולר — שפם', category: 'sun', sign: 'שפם', sun: { rays: 2, letter: 'O' } });
            game.say('מוצמד לשפת הצוהר: חותם שפם מכסף, שני פעמונים, והאות O! עכשיו כל ארבעת התגים של ברונו חזרו לידייך.');
            game.refreshScene();
          },
        });
      }
      spots.push({
        id: 'enter_attic', ...HATCH, label: 'רדי דרך הצוהר לעליית הגג',
        onInteract(game) {
          if (!game.journal.has('tag_rooftop')) {
            game.journal.add('tag_rooftop', { title: 'חותם קולר — שפם', category: 'sun', sign: 'שפם', sun: { rays: 2, letter: 'O' } });
          }
          game.say('ברונו מזנק ראשון אל תוך עליית הגג החמימה — תוך שהוא משאיר לך לטפס לבד עם הצוהר — ואת גולשת מיד אחריו.');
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
        <p class="puzzle-desc">ארבע חוגות מצפן. כווני כל מחט לכיוון הרוח <strong>ההפוך</strong> לזה שמופיע על השבשבת התואמת (#1–#4).</p>
        <div class="puzzle-row" dir="ltr" id="rt-dials"></div>
        <div class="puzzle-row"><button class="btn btn-primary" id="rt-try">שחררי את הצוהר</button></div>
        <div class="puzzle-feedback"></div>`;
      const row = body.querySelector('#rt-dials');
      v.forEach((val, i) => {
        const dir = COMPASS[val];
        const dial = document.createElement('div');
        dial.className = 'dial';
        dial.innerHTML = `
          <svg viewBox="0 0 56 56" width="54" height="54" style="margin-bottom:4px;" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <circle cx="28" cy="28" r="24" fill="#101628" stroke="#d9b150" stroke-width="1.8"/>
            <circle cx="28" cy="28" r="20" fill="none" stroke="rgba(217,177,80,0.28)" stroke-width="1" stroke-dasharray="2 4"/>
            <text x="28" y="13" text-anchor="middle" font-size="8.5" fill="#9aa7c4" font-family="Consolas, monospace">N</text>
            <text x="45" y="31" text-anchor="middle" font-size="7.5" fill="#6f7c99" font-family="Consolas, monospace">E</text>
            <text x="28" y="49" text-anchor="middle" font-size="7.5" fill="#6f7c99" font-family="Consolas, monospace">S</text>
            <text x="11" y="31" text-anchor="middle" font-size="7.5" fill="#6f7c99" font-family="Consolas, monospace">W</text>
            <g class="mb-compass-needle" style="transform: rotate(${DEG[dir]}deg);">
              <polygon points="28,11 32,29 28,26 24,29" fill="#f7de8a"/>
              <polygon points="28,45 31,29 28,32 25,29" fill="#5ea3d9"/>
            </g>
            <circle cx="28" cy="28" r="2.5" fill="#d9b150"/>
          </svg>
          <button class="dial-btn" data-d="1" aria-label="למעלה">&#9650;</button>
          <div class="dial-face">${dir}</div>
          <button class="dial-btn" data-d="-1" aria-label="למטה">&#9660;</button>
          <div class="lever-label">#${i + 1} (מול ${VANES[i].shown})</div>`;
        const face = dial.querySelector('.dial-face');
        const needle = dial.querySelector('.mb-compass-needle');
        dial.querySelectorAll('.dial-btn').forEach(btn => btn.addEventListener('click', () => {
          v[i] = (v[i] + Number(btn.dataset.d) + COMPASS.length) % COMPASS.length;
          const nextDir = COMPASS[v[i]];
          face.textContent = nextDir;
          if (needle) needle.style.transform = `rotate(${DEG[nextDir]}deg)`;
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
          api.solved({ message: 'בריחי הברזל נמשכים הצידה, הצוהר נפתח אל עליית הגג, וברונו מאשר: "בדיוק בזמן — הרוח פה התחילה להרוס לי את הפרווה." אספי את תג השפם!' });
          game.refreshScene();
        } else {
          api.fail('הצוהר עדיין נעול. ודאי שכל מחט מצביעה הפוך בדיוק מהשבשבת שלה (#1..#4).');
        }
      });
    },
  });
}
