// DECK 2 — Hydroponics Ring.
// Puzzle: rotate seized pipe tiles (clockwise only) to route nutrient flow
// from the inlet (mid-left) to the return (mid-right).

import { registerItems } from '../../../shared/js/items.js';
import { kitDefs, panel, shadow } from '../../../shared/js/scenekit.js';

registerItems({
  uv_lamp: {
    name: 'מנורת גידול UV',
    description: 'שפופרת אור אולטרה-סגול באורך כף יד, חמה מהמדף. הופכת את הבלתי נראה למביך.',
    icon: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
      <rect x="8" y="20" width="32" height="9" rx="4.5" fill="#3a2a5f" stroke="#7a5fd0" stroke-width="2"/>
      <rect x="4" y="19" width="6" height="11" rx="2" fill="#39485a"/>
      <rect x="38" y="19" width="6" height="11" rx="2" fill="#39485a"/>
      <g stroke="#a88fff" stroke-width="1.6" opacity="0.8">
        <line x1="14" y1="14" x2="14" y2="9"/><line x1="24" y1="13" x2="24" y2="7"/><line x1="34" y1="14" x2="34" y2="9"/>
      </g>
    </svg>`,
  },
});

const GRID = [
  [{ t: 'L', need: null }, { t: 'L', need: 1 }, { t: 'S', need: 1 }, { t: 'L', need: 2 }],
  [{ t: 'S', need: 1 },    { t: 'L', need: 3 }, { t: 'S', need: null }, { t: 'L', need: 0 }],
  [{ t: 'L', need: null }, { t: 'S', need: null }, { t: 'L', need: null }, { t: 'S', need: null }],
];
const ROWS = 3, COLS = 4;
const SHEARED = { r: 1, c: 2 };

const RACK_L = { x: 0, y: 40, w: 440, h: 700, tiers: [220, 470, 700] };
const RACK_R = { x: 1200, y: 226, w: 340, h: 330, tiers: [330, 430, 540] };
const LAMP = { x: 110, y: 300, w: 260 };
const TANK = { x: 800, y: 340, w: 104, h: 270 };
const PIPE = { x: 586, y: 450, w: 168, h: 180 };
const NOTE = { x: 594, y: 268, w: 150, h: 92 };
const IRIS = { cx: 1066, cy: 338, r: 92 };
const R = {
  racks:  { x: 230, y: 360, w: 210, h: 380 },
  racksR: { x: 1200, y: 230, w: 340, h: 320 },
  shard2: { x: TANK.x + 20, y: TANK.y - 44, w: 64, h: 70 },
  pipes:  { x: PIPE.x - 6, y: PIPE.y - 6, w: PIPE.w + 12, h: PIPE.h + 12 },
  note:   { x: NOTE.x - 4, y: NOTE.y - 6, w: NOTE.w + 8, h: NOTE.h + 12 },
  lamp:   { x: LAMP.x, y: LAMP.y - 24, w: LAMP.w, h: 70 },
  iris:   { x: IRIS.cx - 110, y: IRIS.cy - 110, w: 220, h: 220 },
};
const INLET = { r: 1, c: 0, enter: 3 };
const OUTLET = { r: 1, c: 3, exit: 1 };

function ports(tile, rot) {
  const base = tile.t === 'S' ? [0, 2] : [0, 1];
  return base.map(p => (p + rot) % 4);
}

function trace(rots) {
  const path = new Set();
  let r = INLET.r, c = INLET.c, enter = INLET.enter;
  for (let steps = 0; steps < ROWS * COLS + 1; steps++) {
    if (r < 0 || r >= ROWS || c < 0 || c >= COLS) return { solved: false, path };
    const tile = GRID[r][c];
    const p = ports(tile, rots[r][c]);
    if (!p.includes(enter)) return { solved: false, path };
    path.add(`${r},${c}`);
    const exit = p.find(d => d !== enter);
    if (r === OUTLET.r && c === OUTLET.c && exit === OUTLET.exit) return { solved: true, path };
    if (exit === 0) { r -= 1; enter = 2; }
    else if (exit === 1) { c += 1; enter = 3; }
    else if (exit === 2) { r += 1; enter = 0; }
    else { c -= 1; enter = 1; }
  }
  return { solved: false, path };
}

export default {
  id: 'hydroponics',
  solution: () => {
    const { solved, path } = trace(GRID.map(row => row.map(t => t.need ?? 0)));
    if (!solved) return ['הסיבובים הנדרשים אינם מגיעים ליציאה'];
    const cells = [...path].map(k => k.split(',').map(Number));
    const words = new Set(cells.slice(1).map(([r, c], i) => (r < cells[i][0] ? 'up' : r > cells[i][0] ? 'down' : c > cells[i][1] ? 'right' : 'left')));
    return [...words];
  },
  lintStates: [{ label: 'flowing', flags: { hydro_flow: true } }],
  title: 'טבעת ההידרופוניקה',
  intro: 'אזור הטבעת מתעקל הרחק לשני הכיוונים, עמוס מהרצפה עד התקרה במדפים של שורות חומות מתות. יש כאן ריח של אדמה ישנה ושל חרטה ישנה עוד יותר. "מעגל ההזנה קפא במהלך הפינוי," אומר גאס. "תקני את הזרימה והסיפון הזה יסלח לנו. צמחים ממהרים לסלוח. זו אחת התכונות הכי טובות שלהם."',

  scene(state) {
    const flow = !!state.flags.hydro_flow;
    const lampHere = flow && !state.flags.hydro_lampTaken;

    return `
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>
        ${kitDefs()}
        <radialGradient id="gd_hy_glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stop-color="rgba(122,95,208,0.4)"/>
          <stop offset="1" stop-color="rgba(122,95,208,0)"/>
        </radialGradient>
        <radialGradient id="gd_hy_bloom" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stop-color="rgba(123,196,127,0.35)"/>
          <stop offset="1" stop-color="rgba(123,196,127,0)"/>
        </radialGradient>
      </defs>

      <foreignObject x="0" y="0" width="1600" height="900"><video xmlns="http://www.w3.org/1999/xhtml" autoplay loop muted playsinline poster="art/hydroponics.webp" style="width:100%;height:100%;object-fit:cover;display:block;"><source src="art/hydroponics.mp4" type="video/mp4"/></video></foreignObject>

      ${[RACK_L, RACK_R].map(r => flow
        ? `<ellipse cx="${r.x + r.w / 2}" cy="${r.y + r.h / 2}" rx="${r.w * 0.7}" ry="${r.h * 0.6}" fill="url(#gd_hy_bloom)" class="glow"/>
           ${r.tiers.map(y => `<g>${Array.from({ length: 6 }, (_, k) => `<path d="M${r.x + 30 + k * (r.w - 60) / 5} ${y} q6 -22 0 -30 M${r.x + 30 + k * (r.w - 60) / 5} ${y} q-8 -16 2 -26" stroke="#7bc47f" stroke-width="3.5" fill="none" stroke-linecap="round"/>`).join('')}</g>`).join('')}`
        : `<g data-fx="tint"><rect x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" fill="#3a2a12" opacity="0.45" style="mix-blend-mode:color"/>
           <rect x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" fill="#05070a" opacity="0.25"/></g>`).join('')}

      ${lampHere ? `
        <g class="beckon" data-mount="bracket">
          <ellipse cx="${LAMP.x + LAMP.w / 2}" cy="${LAMP.y + 26}" rx="${LAMP.w * 0.6}" ry="36" fill="url(#gd_hy_glow)"/>
          <rect x="${LAMP.x}" y="${LAMP.y}" width="${LAMP.w}" height="12" rx="6" fill="#3a2a5f" stroke="#7a5fd0" stroke-width="2.5"/>
          ${[LAMP.x + 20, LAMP.x + LAMP.w - 20].map(x => `<rect x="${x - 5}" y="${LAMP.y - 10}" width="10" height="12" fill="#5c6675"/>`).join('')}
        </g>` : ''}

      <g data-mount="floor">
        ${shadow(TANK.x + TANK.w / 2, TANK.y + TANK.h, TANK.w * 0.62, 12)}
        <image href="art/hydro-tank.webp" x="${TANK.x}" y="${TANK.y}" width="${TANK.w}" height="${TANK.h}" preserveAspectRatio="xMidYMax meet"/>
        <rect x="${TANK.x + TANK.w / 2 - 15}" y="${TANK.y - 30}" width="30" height="40" rx="6" fill="#0d1720" stroke="#2f9e97" stroke-width="2" class="beckon"/>
        <text x="${TANK.x + TANK.w / 2}" y="${TANK.y - 3}" text-anchor="middle" font-size="15" fill="#4fd8d0">▮</text>
        <text x="${TANK.x + TANK.w / 2}" y="${TANK.y + TANK.h + 22}" text-anchor="middle" direction="rtl" font-size="12" fill="#8fa3b8" font-family="Heebo, Consolas, monospace" paint-order="stroke" stroke="#04070d" stroke-width="3">מכל הזנה</text>
      </g>

      ${panel({ ...PIPE, material: 'steel', mount: 'bolts', rx: 8, body: `
        <rect x="${PIPE.x + 14}" y="${PIPE.y + 14}" width="${PIPE.w - 28}" height="${PIPE.h - 60}" rx="6" fill="#141f18" stroke="${flow ? '#7bc47f' : '#ffb45e'}" stroke-width="3" class="${flow ? '' : 'beckon'}"/>
        <g stroke="${flow ? '#7bc47f' : '#39485a'}" stroke-width="8" fill="none" transform="translate(${PIPE.x - 1000} ${PIPE.y - 380})">
          <path d="M1018 420 L1062 420 L1062 470 L1122 470"/>
          <path d="M1018 520 L1050 520 L1050 492"/>
        </g>
        <text x="${PIPE.x + PIPE.w / 2}" y="${PIPE.y + PIPE.h - 26}" text-anchor="middle" direction="rtl" font-size="12" fill="${flow ? '#7bc47f' : '#ffb45e'}"
          font-family="Heebo, Consolas, monospace">${flow ? 'מעגל: סגור ✓' : 'מעגל: מנותק'}</text>` })}

      ${panel({ ...NOTE, material: 'paper', mount: 'pinned', tilt: 3, body: `
        <g font-family="Heebo, Consolas, monospace" fill="#26221a" direction="rtl" text-anchor="end" transform="rotate(3 ${NOTE.x + NOTE.w / 2} ${NOTE.y + NOTE.h / 2})">
          <text x="${NOTE.x + NOTE.w - 10}" y="${NOTE.y + 24}" font-size="11" font-weight="bold">פתק שירות · צומת B-2</text>
          <text x="${NOTE.x + NOTE.w - 10}" y="${NOTE.y + 42}" font-size="11.5">מצמד מרכזי</text>
          <text x="${NOTE.x + NOTE.w - 10}" y="${NOTE.y + 58}" font-size="11.5">נגזר בפינוי.</text>
          <text x="${NOTE.x + NOTE.w - 10}" y="${NOTE.y + 75}" font-size="11.5">עקפו מעליו.</text>
        </g>` })}

      <g data-mount="wall">
        ${flow
          ? `<circle cx="${IRIS.cx}" cy="${IRIS.cy}" r="${IRIS.r * 0.6}" fill="#04070d" stroke="rgba(79,216,208,0.45)" stroke-width="3"/>`
          : `<g opacity="0.85">${[0, 60, 120, 180, 240, 300].map(a => `<path d="M${IRIS.cx} ${IRIS.cy} L${IRIS.cx + IRIS.r * Math.cos(a * Math.PI / 180)} ${IRIS.cy + IRIS.r * Math.sin(a * Math.PI / 180)}" stroke="#1a2a20" stroke-width="18"/>`).join('')}</g>
             <circle cx="${IRIS.cx}" cy="${IRIS.cy}" r="12" fill="#ffb45e" opacity="0.7" class="beckon"/>`}
      </g>

      <path d="M0 900 L0 860 Q800 905 1600 860 L1600 900 Z" fill="#04070d"/>
    </svg>`;
  },

  hotspots(state) {
    const flow = !!state.flags.hydro_flow;
    const spots = [];

    spots.push({
      id: 'racks', plate: 'מדפי הגידול', ...R.racks, label: flow ? 'המדפים (פורחים)' : 'מדפי גידול מתים',
      onInteract(game) {
        game.say(flow
          ? 'הירוק קורה במהירות. אצות זוהרות מטפסות על קווי הטפטוף כאילו יש להן לאן להגיע. הטבעת מריחה חיה.'
          : 'שורה אחר שורה של חסה מיובשת בהקפאה. מישהו צחק כאן פעם על גידול עגבניות במסלול. הזיכרון מגיע בלי לבקש ממך רשות, מאיה.');
      },
    });

    spots.push({
      id: 'racksR', plate: 'מדפי הגידול הרחוקים', ...R.racksR, label: flow ? 'המדפים הרחוקים (פורחים)' : 'המדפים הרחוקים',
      onInteract(game) {
        game.say(flow
          ? 'המדפים הרחוקים הדביקו את הקצב: עלה על עלה, ירוק שאפשר להריח.'
          : 'חום, פריך, מחכה. קו טפטוף תלוי יבש מעל כל מגש.');
      },
    });

    spots.push({
      id: 'note', ...R.note, label: 'פתק שירות',
      onInteract(game) {
        const html = `<div class="datapad"><div class="pad-title">פתק שירות · צומת 2-B</div>
          המצמד המרכזי <span class="pad-bad">נגזר</span> במהלך הפינוי.<br>
          הזרימה לא יכולה לעבור דרך אמצע הצומת — <strong>עקפו מעליו</strong>.<br>
          <span style="opacity:0.7">השסתומים תפוסים: סיבוב עם כיוון השעון בלבד. — ג׳.א.</span></div>`;
        game.journal.add('note_hydro_svc', { title: 'פתק שירות (הידרופוניקה)', category: 'note', html });
        game.dialog({ title: 'מודבק לדופן', html });
      },
    });

    spots.push({
      id: 'shard2', ...R.shard2, label: 'רסיס על המכל',
      onInteract(game) {
        game.journal.add('shard2', { title: 'הידרופוניקה — מכל ההזנה', category: 'sun', sun: { rays: 3, letter: 'A' } });
        game.say('רסיס זיכרון, תחוב מעל קו המים: —שורות ירוקות תחת מנורות גידול; מישהו צוחק על עגבניות במסלול— את שומרת אותו בזהירות, כאילו עלול להיחבל.');
      },
    });

    spots.push({
      id: 'pipes', ...R.pipes, label: flow ? 'גישה לצנרת (זורם)' : 'לוח גישה לצנרת',
      onInteract(game) {
        if (flow) { game.say('המעגל מזמזם, סגור ומרוצה. אי-שם משאבה עוברת את היום הטוב ביותר שלה השנה.'); return; }
        openPipePuzzle(game);
      },
    });

    if (flow && !state.flags.hydro_lampTaken) {
      spots.push({
        id: 'lamp', ...R.lamp, label: 'מנורת גידול UV',
        onInteract(game) {
          game.setFlag('hydro_lampTaken');
          game.addItem('uv_lamp', { from: { x: LAMP.x + LAMP.w / 2, y: LAMP.y } });
          game.say('את מנתקת שפופרת UV מהמדף. האצות יסכימו לחלוק. לאור אולטרה-סגול יש עוד כישרונות — טביעות אצבע, למשל, זוהרות תחתיו כמו וידויים.');
          game.refreshScene();
        },
      });
    }

    spots.push({
      id: 'iris', ...R.iris, label: flow ? 'דלת קשתית — פתוחה' : 'דלת קשתית — אטומה',
      onInteract(game) {
        if (!flow) { game.say('דלת הקשתית נשארת מהודקת. מנגנון הנעילה שלה מחובר ישירות למעגל ההזנה — אין זרימה, אין מעבר. לתחנות יש דעות מוצקות על סיפונים מתים.'); return; }
        if (!state.flags.hydro_lampTaken) { game.say('גאס מתנגש בכתפך בעדינות, כמו חתול עשוי ברגים: "מנורת הגידול. קחי אותה. למקום שאליו אנחנו הולכות יש דברים שרק אור UV יודה בהם."'); return; }
        if (!game.journal.has('shard2')) { game.say('"הרסיס שעל המכל," אומר גאס, בלי לזוז. "בבקשה. הם חשובים יותר ממה שאת מבינה כרגע."'); return; }
        game.say('הקשתית נפתחת בספירלה והמסדרון שמעבר נושף אוויר של מגורי צוות: אבק, רוחות רפאים של קפה, בושם נטוש של מישהו.');
        game.completeRoom({ delay: 700 });
      },
    });

    return spots;
  },

  hints: [
    { text: 'המים רוצים דרך רצופה אחת משסתום הכניסה ליציאה. קראי את פתק השירות המודבק מעל הפתח לפני שאת מתחילה לסובב.', cost: 60 },
    { text: 'השסתומים תפוסים — כל אריח מסתובב עם כיוון השעון בלבד. תכנני את הפנייה הסופית של כל אריח לפני שתדלגי עליה; לצינור ישר יש שני כיוונים שימושיים, ולמרפק ארבעה.', cost: 120 },
    { text: 'נתבי את השורה האמצעית למעלה ומעל המרכז החתוך: ימינה (right) מהכניסה, למעלה (up) בעמודה השנייה, לרוחב החלק העליון, למטה (down) בפינה הרחוקה, והחוצה. סובבי כל אריח עד שהזרימה המודגשת תגיע ליציאה.', cost: 240 },
  ],
};

function pipePath(tile, rot, x, y, sz) {
  const half = sz / 2;
  const cx = x + half, cy = y + half;
  const pt = (d) => d === 0 ? [cx, y] : d === 1 ? [x + sz, cy] : d === 2 ? [cx, y + sz] : [x, cy];
  const p = ports(tile, rot);
  const [ax, ay] = pt(p[0]);
  const [bx, by] = pt(p[1]);
  if (tile.t === 'S') return `M${ax} ${ay} L${bx} ${by}`;
  return `M${ax} ${ay} L${cx} ${cy} L${bx} ${by}`;
}

function openPipePuzzle(game) {
  const rots = GRID.map((row, r) => row.map((tile, c) => {
    const saved = game.getFlag(`hydro_r${r}${c}`);
    if (saved !== undefined) return saved;
    if (tile.need !== null) return (tile.need + 2) % 4;
    return (r + c) % 4;
  }));

  game.openPuzzle({
    id: 'hydro_pipes',
    title: 'צומת מעגל ההזנה',
    wide: true,
    render(body, api) {
      const SZ = 86, GAP = 8;
      body.innerHTML = `
        <div class="puzzle-hero" style="background-image:url(art/pz-junction.webp)"></div>
        <p class="puzzle-desc">רשת הצומת, קפואה באמצע פינוי. הזרימה נכנסת ב<strong style="color:#4fd8d0;">שסתום השמאלי</strong> וחייבת להגיע ל<strong style="color:#7bc47f;">יציאה הימנית</strong>. השסתומים תפוסים: כל אריח מסתובב <strong>עם כיוון השעון בלבד</strong>. לחצי על אריח כדי לסובב אותו.</p>
        <div style="display:flex; justify-content:center;" dir="ltr">
          <svg id="hy-grid" viewBox="-40 0 ${COLS * (SZ + GAP) + 72} ${ROWS * (SZ + GAP)}"
               style="width:min(70vw,460px); height:auto;"></svg>
        </div>
        <div class="puzzle-feedback"></div>`;

      const svg = body.querySelector('#hy-grid');

      function paint() {
        const { solved, path } = trace(rots);
        let out = `
          <path d="M-36 ${(SZ + GAP) + SZ / 2} L0 ${(SZ + GAP) + SZ / 2}" stroke="#4fd8d0" stroke-width="12" stroke-linecap="round"/>
          <path d="M${COLS * (SZ + GAP) - GAP} ${(SZ + GAP) + SZ / 2} L${COLS * (SZ + GAP) + 28} ${(SZ + GAP) + SZ / 2}"
                stroke="${solved ? '#7bc47f' : '#39485a'}" stroke-width="12" stroke-linecap="round"/>`;
        for (let r = 0; r < ROWS; r++) {
          for (let c = 0; c < COLS; c++) {
            const x = c * (SZ + GAP), y = r * (SZ + GAP);
            const inPath = path.has(`${r},${c}`);
            out += `
              <g data-rc="${r},${c}" style="cursor:pointer;">
                <rect x="${x}" y="${y}" width="${SZ}" height="${SZ}" rx="12"
                  fill="#141f18" stroke="${inPath ? (solved ? '#7bc47f' : '#4fd8d0') : '#26313f'}" stroke-width="2.5"/>
                <path d="${pipePath(GRID[r][c], rots[r][c], x, y, SZ)}"
                  fill="none" stroke="${inPath ? (solved ? '#7bc47f' : '#4fd8d0') : '#4a5a6a'}"
                  stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>
                ${r === SHEARED.r && c === SHEARED.c ? `
                  <path d="M${x + SZ * 0.3} ${y + SZ * 0.25} l${SZ * 0.14} ${SZ * 0.22} -${SZ * 0.1} ${SZ * 0.08} l${SZ * 0.16} ${SZ * 0.24}" stroke="#e05252" stroke-width="4" fill="none"/>
                  <text x="${x + SZ / 2}" y="${y + SZ - 8}" text-anchor="middle" direction="rtl" font-size="11" fill="#e05252" font-family="Heebo, Consolas, monospace">נגזר</text>` : ''}
              </g>`;
          }
        }
        svg.innerHTML = out;
        svg.querySelectorAll('[data-rc]').forEach(g => {
          g.addEventListener('click', () => {
            if (trace(rots).solved) return;
            const [r, c] = g.dataset.rc.split(',').map(Number);
            rots[r][c] = (rots[r][c] + 1) % 4;
            game.setFlag(`hydro_r${r}${c}`, rots[r][c]);
            game.playSfx('click');
            paint();
            const now = trace(rots);
            if (now.solved) {
              game.setFlag('hydro_flow');
              game.playSfx('pour');
              setTimeout(() => {
                api.solved({ message: 'המעגל נסגר וכל הטבעת לוגמת — משאבות מתעוררות, טפטפות מתקתקות, אור ירוק מטפס במדפים כמו שמועה. נעילת דלת הקשתית נפתחת בנקישה.' });
                game.refreshScene();
              }, 700);
            }
          });
        });
      }

      paint();
    },
  });
}
