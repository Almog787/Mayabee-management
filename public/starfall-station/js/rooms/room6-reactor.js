// DECK 6 — Reactor Control. Peak 2.
// Puzzle: distribute emergency cells (40/25/15/10) across three buses with
// exact demands — LIFE SUPPORT 50, DOOR SERVOS 25, UPLINK PRE-CHARGE 15 —
// under the stamped rule MAX TWO CELLS PER BUS. Unique: 40+10 / 25 / 15.

import { registerItems } from '../../../shared/js/items.js';
import { kitDefs, panel, shadow } from '../../../shared/js/scenekit.js';

registerItems({
  charged_capacitor: {
    name: 'קבל טעון',
    description: 'תא בגודל אגרוף, חמים ומזמזם קלושות. מספיק חשמל לצעקה גדולה אחת אל החשיכה.',
    icon: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
      <rect x="14" y="10" width="20" height="28" rx="5" fill="#1c2734" stroke="#ffb45e" stroke-width="2.5"/>
      <line x1="24" y1="4" x2="24" y2="10" stroke="#ffb45e" stroke-width="3"/>
      <path d="M22 18 L27 24 L23 24 L26 31" stroke="#ffb45e" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <rect x="17" y="38" width="14" height="4" rx="2" fill="#39485a"/>
    </svg>`,
  },
});

const CELLS = [40, 25, 15, 10];
const BUSES = [
  { key: 'ls', name: 'תמיכת חיים', need: 50 },
  { key: 'door', name: 'סרוו דלת', need: 25 },
  { key: 'up', name: 'טעינה מקדימה למשדר', need: 15 },
];

const MAN = { x: 70, y: 540, w: 230, h: 160 };
const CELLSTRIP = { x: 986, y: 458, w: 300, h: 76 };
const BUS = { x: 1010, y: 580, w: 440, h: 260 };
const CAP = { x: 1470, y: 760 };
const DOOR = { cx: 1450, cy: 360, r: 120 };
const R = {
  torus:  { x: 230, y: 80, w: 700, h: 420 },
  shard6: { x: MAN.x + MAN.w / 2 - 32, y: MAN.y + 26, w: 64, h: 70 },
  rack:   { x: 980, y: 260, w: 310, h: 280 },
  panel:  { x: BUS.x - 6, y: BUS.y - 6, w: BUS.w + 12, h: BUS.h + 12 },
  door:   { x: DOOR.cx - 120, y: DOOR.cy - 130, w: 240, h: 260 },
};

export default {
  id: 'reactor',
  solution: () => {
    const out = [];
    const left = [...CELLS];
    for (const bus of BUSES) {
      let pick = null;
      for (let m = 1; m < 1 << left.length && !pick; m++) {
        const set = left.filter((_, i) => m & (1 << i));
        if (set.reduce((a, b) => a + b, 0) === bus.need) pick = set;
      }
      if (!pick) return [`שום תא אינו מזין את ${bus.name}`];
      pick.forEach(v => left.splice(left.indexOf(v), 1));
      out.push(pick.sort((a, b) => b - a).join('+'));
    }
    return out;
  },
  lintStates: [{ label: 'fuse out', flags: { reactor_fuseOut: true } },
    { label: 'balanced', flags: { reactor_fuseOut: true, reactor_balanced: true } }],
  title: 'חדר בקרת הכור',
  intro: 'אולם הכור הוא פעימת הלב הכנה היחידה של התחנה — טבעת של אור כלוא, ההופכת בנאמנות דלק למחר עבור צוות שכבר עזב. תא הבקרה חשוך, עם זאת. מישהו שלף את תאי החירום בזמן הפינוי והניח אותם במעמד כמו ספרים שאיש לא התכוון להחזיר.',

  scene(state) {
    const fuseOut = !!state.flags.reactor_fuseOut;
    const solved = !!state.flags.reactor_balanced;
    const capTaken = !!state.flags.reactor_capTaken;

    return `
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>
        ${kitDefs()}
        <radialGradient id="gd_rx_torus" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stop-color="rgba(255,180,94,0.5)"/>
          <stop offset="0.6" stop-color="rgba(255,140,70,0.15)"/>
          <stop offset="1" stop-color="rgba(255,140,70,0)"/>
        </radialGradient>
      </defs>

      <foreignObject x="0" y="0" width="1600" height="900"><video xmlns="http://www.w3.org/1999/xhtml" autoplay loop muted playsinline poster="art/reactor.webp" style="width:100%;height:100%;object-fit:cover;display:block;"><source src="art/reactor.mp4" type="video/mp4"/></video></foreignObject>

      <ellipse cx="560" cy="320" rx="300" ry="190" fill="url(#gd_rx_torus)" class="glow" opacity="0.45"/>

      <g data-mount="floor">
        ${shadow(MAN.x + MAN.w / 2, MAN.y + MAN.h, MAN.w * 0.6, 12)}
        ${[0, 1, 2].map(k => `<path d="M${MAN.x + 40 + k * 70} ${MAN.y} L${MAN.x + 40 + k * 70} ${MAN.y - 70 + k * 10} Q${MAN.x + 40 + k * 70} ${MAN.y - 110 + k * 10} ${MAN.x + 90 + k * 70} ${MAN.y - 110 + k * 10} L${MAN.x + 260} ${MAN.y - 110 + k * 10}" stroke="#2b3547" stroke-width="12" fill="none"/>`).join('')}
        <rect x="${MAN.x}" y="${MAN.y}" width="${MAN.w}" height="${MAN.h}" rx="12" fill="url(#sk_steel)" stroke="#0f1217" stroke-width="3"/>
        <rect x="${MAN.x + MAN.w / 2 - 13}" y="${MAN.y + 40}" width="26" height="38" rx="4" fill="#101a26" stroke="#2f9e97" stroke-width="2" class="beckon"/>
        <text x="${MAN.x + MAN.w / 2}" y="${MAN.y + 66}" text-anchor="middle" font-size="14" fill="#4fd8d0">▮</text>
        <text x="${MAN.x + MAN.w / 2}" y="${MAN.y + MAN.h - 16}" text-anchor="middle" direction="rtl" font-size="12" fill="#cfd8e3" font-family="Heebo, Consolas, monospace">סעפת נוזל קירור</text>
      </g>

      ${panel({ ...CELLSTRIP, material: 'steel', mount: 'bolts', rx: 6, body: `
        <text x="${CELLSTRIP.x + CELLSTRIP.w / 2}" y="${CELLSTRIP.y + 20}" text-anchor="middle" direction="rtl" font-size="12" fill="#cfd8e3" font-family="Heebo, Consolas, monospace">מתקן תאי חירום</text>
        ${CELLS.map((v, i) => `
          <rect x="${CELLSTRIP.x + 14 + i * 70}" y="${CELLSTRIP.y + 30}" width="60" height="34" rx="6" fill="#0d0a12" stroke="#39485a" stroke-width="2"/>
          <text x="${CELLSTRIP.x + 44 + i * 70}" y="${CELLSTRIP.y + 54}" text-anchor="middle" font-size="18" fill="#8ff0ea" font-family="Consolas, monospace">${v}</text>`).join('')}` })}

      ${panel({ ...BUS, material: 'steel', mount: 'console', floorY: 890, rx: 14, body: `
        <rect x="${BUS.x + 4}" y="${BUS.y + 4}" width="${BUS.w - 8}" height="${BUS.h - 8}" rx="12" fill="none" stroke="${solved ? '#7bc47f' : fuseOut ? '#4fd8d0' : '#e05252'}" stroke-width="3" class="${solved ? '' : 'beckon'}"/>
        <text x="${BUS.x + BUS.w / 2}" y="${BUS.y + 30}" text-anchor="middle" direction="rtl" font-size="13.5" fill="#cfd8e3" font-family="Heebo, Consolas, monospace">כוח חירום — לוח פסים</text>
        <text x="${BUS.x + BUS.w / 2}" y="${BUS.y + 50}" text-anchor="middle" direction="rtl" font-size="12" fill="#ffb45e" font-family="Heebo, Consolas, monospace">⚠ עד שני תאים לפס ⚠</text>
        ${BUSES.map((b, i) => `
          <g>
            <rect x="${BUS.x + 22}" y="${BUS.y + 64 + i * 62}" width="${BUS.w - 44}" height="52" rx="8" fill="#0d0a12" stroke="#26313f" stroke-width="2"/>
            <text x="${BUS.x + BUS.w / 2}" y="${BUS.y + 85 + i * 62}" text-anchor="middle" direction="rtl" font-size="12" fill="#9fb0c4" font-family="Heebo, Consolas, monospace">${b.name}</text>
            <text x="${BUS.x + BUS.w / 2}" y="${BUS.y + 105 + i * 62}" text-anchor="middle" direction="rtl" font-size="13" fill="${solved ? '#7bc47f' : '#8fa3b8'}" font-family="Heebo, Consolas, monospace">נדרש ${b.need} ${solved ? '— מוזן ✓' : ''}</text>
          </g>`).join('')}
        ${fuseOut ? '' : `
          <g class="flicker">
            <rect x="${BUS.x + 30}" y="${BUS.y + 68}" width="80" height="44" rx="6" fill="#0d0a12" stroke="#e05252" stroke-width="3"/>
            <path d="M${BUS.x + 44} ${BUS.y + 80} q26 22 52 4 M${BUS.x + 50} ${BUS.y + 104} q22 -18 46 -6" stroke="#e05252" stroke-width="4" fill="none"/>
          </g>`}` })}
      ${solved && !capTaken ? `
        <g class="beckon" data-mount="table">
          ${shadow(CAP.x + 22, CAP.y + 62, 30, 6)}
          <rect x="${CAP.x}" y="${CAP.y}" width="44" height="60" rx="8" fill="#1c2734" stroke="#ffb45e" stroke-width="3"/>
          <path d="M${CAP.x + 16} ${CAP.y + 16} L${CAP.x + 28} ${CAP.y + 32} L${CAP.x + 19} ${CAP.y + 32} L${CAP.x + 26} ${CAP.y + 48}" stroke="#ffb45e" stroke-width="3" fill="none" stroke-linecap="round"/>
        </g>` : ''}

      <g data-mount="wall">
        ${solved ? `<circle cx="${DOOR.cx}" cy="${DOOR.cy}" r="${DOOR.r}" fill="#04070d" opacity="0.55"/>` : ''}
        ${panel({ x: DOOR.cx - 60, y: DOOR.cy + DOOR.r + 12, w: 120, h: 30, material: 'steel', mount: 'bolts', rx: 4, body: `
          <text x="${DOOR.cx}" y="${DOOR.cy + DOOR.r + 32}" text-anchor="middle" direction="rtl" font-size="11.5" fill="${solved ? '#7bc47f' : '#e05252'}"
            font-family="Heebo, Consolas, monospace" ${solved ? 'class="flicker"' : ''}>${solved ? 'סרוו פעיל' : 'סרוו כבוי'}</text>` })}
      </g>

      <path d="M0 900 L0 860 Q800 905 1600 860 L1600 900 Z" fill="#04070d"/>
    </svg>`;
  },

  hotspots(state) {
    const fuseOut = !!state.flags.reactor_fuseOut;
    const solved = !!state.flags.reactor_balanced;
    const spots = [];

    spots.push({
      id: 'torus', ...R.torus, label: 'טבעת הכור',
      onInteract(game) {
        game.say('הטבעת מסובבת את האור הכתום הכלוא שלה, יציבה כמו הבטחה. היא תמשיך לבעור ממש דרך החדירה לאטמוספירה — נאמנה עד הסוף, וזה הדבר העצוב ביותר שאפשר לומר על מכונה. הנוכחים יוצאים מן הכלל.');
      },
    });

    spots.push({
      id: 'shard6', ...R.shard6, label: 'רסיס בסעפת',
      onInteract(game) {
        game.journal.add('shard6', { title: 'כור — סעפת נוזל הקירור', category: 'sun', sun: { rays: 7, letter: 'P' } });
        game.say('הרסיס האחרון, תחוב בסעפת הקירור במקום שרק רחפן תחזוקה היה מחפש בו: —אור עין קטנה של רחפן בחשיכה: "אני אזכור בשביל שנינו."— מאחורייך, המאווררים של גאס מגמגמים, פעם אחת בלבד.');
      },
    });

    spots.push({
      id: 'rack', ...R.rack, label: 'מתקן תאי חירום',
      onInteract(game) {
        const html = `<div class="datapad"><div class="pad-title">תאי חירום — רשימת מתקן</div>
          תא 1: 40 יחידות &nbsp;·&nbsp; תא 2: 25 יחידות<br>
          תא 3: 15 יחידות &nbsp;·&nbsp; תא 4: 10 יחידות<br>
          <span class="pad-warn">דרישות פסים — תמיכת חיים: 50 · סרוו דלת: 25 · טעינה מקדימה למשדר: 15</span><br>
          <span style="opacity:0.7">מוטבע על המסגרת: מקסימום שני תאים לפס.</span></div>`;
        game.journal.add('note_cells', { title: 'מתקן תאים ודרישות פסים (כור)', category: 'note', html });
        game.dialog({ title: 'מתקן התאים', html });
      },
    });

    spots.push({
      id: 'panel', ...R.panel, label: fuseOut ? 'לוח פסים' : 'לוח פסים — נתיך מותך',
      onInteract(game) {
        if (!fuseOut) {
          if (game.selectedItem === 'magnet_stylus') {
            game.selectedItem = null;
            game.setFlag('reactor_fuseOut');
            game.playSfx('unlock');
            game.say('חרט המגנט נושק לנתיך המותך ושולף אותו בשלמותו מהשקע, עם שובל ריח של החלטות שרופות. לוח הפסים מהבהב בהתעוררות, רעב לתאים.');
            game.refreshScene();
          } else {
            game.say('שקע תמיכת החיים מחזיק פגר של נתיך — מותך שטוח לתוך הבית שלו, עם זרם חי משני הצדדים. את יודעת טוב יותר מלהשתמש באצבעות, מאיה, ויש ברשותך כלי מוצלח יותר.');
          }
          return;
        }
        if (solved) {
          if (!state.flags.reactor_capTaken) {
            game.setFlag('reactor_capTaken');
            game.addItem('charged_capacitor', { from: { x: CAP.x + 22, y: CAP.y + 30 } });
            game.say('פס הטעינה המקדימה למשדר מסיים את המחזור ופולט קבל טעון, חם ומזמזם. כוח לצעקה גדולה אחת, ארוז לדרך.');
            game.refreshScene();
          } else {
            game.say('כל שלושת הפסים מוזנים במדויק. הלוח מקרין את שביעות הרצון של ספרים מאוזנים.');
          }
          return;
        }
        openBusPuzzle(game);
      },
    });

    spots.push({
      id: 'door', plate: 'דלת הסרוו', ...R.door, label: solved ? 'דלת סרוו' : 'דלת סרוו — כבויה',
      onInteract(game) {
        if (!solved) { game.say('מנועי הסרוו של הדלת כבויים. אין חשמל על פס הסרוו, ואין שום כבוד בלדחוף — היא מדורגת לשמונה טון.'); return; }
        if (!state.flags.reactor_capTaken) { game.say('הקבל שנפלט עדיין יושב בלוח. "קחי אותו," אומר גאס. "סמכי עליי. במקום שאליו אנחנו הולכות, נרצה להיות רועשות."'); return; }
        if (!game.journal.has('shard6')) { game.say('"רסיס אחרון," אומר גאס, מרחף ליד סעפת הקירור. "שלי, במובן מסוים. הייתי רוצה שתיקחי אותו."'); return; }
        game.say('מנועי הסרוו מזיזים את הדלת הצידה בזמזום. מעבר לה: מפרץ תאי המילוט — ומעבר לו, מואר למחצה, השלד של מערך השידור. כמעט בבית. כך או אחרת.');
        game.completeRoom({ delay: 700 });
      },
    });

    return spots;
  },

  hintContext(state) {
    return state.flags.reactor_fuseOut ? 'balance' : 'fuse';
  },

  hints(state) {
    if (!state.flags.reactor_fuseOut) {
      return [
        { text: 'הלוח מת עד שהנתיך המותך ייצא החוצה — והוא תקוע בתוך שקע חי.', cost: 60 },
        { text: 'גוש מתכת, שקע עמוק, זרם חי. מגירת הגרוטאות במפרץ ההקפאה כבר פתרה לך את זה.', cost: 120 },
        { text: 'בחרי את חרט המגנט ולחצי על לוח הפסים.', cost: 240 },
      ];
    }
    return [
      { text: 'שלוש דרישות, ארבעה תאים, ומגבלה של שני תאים המוטבעת על המסגרת. עשי את החשבון לפני החיבור.', cost: 60 },
      { text: 'חמישים הוא המלכודת: 25+15+10 נותן אותו בשלושה תאים — וזה אסור. רק זוג אחד מגיע לחמישים. התחילי שם והשאר מסתדר מעצמו.', cost: 120 },
      { text: '40+10 לתמיכת חיים, 25 לבד לסרוו הדלת, 15 לבד לטעינה מקדימה למשדר.', cost: 240 },
    ];
  },
};

function openBusPuzzle(game) {
  const assign = [null, null, null, null];

  game.openPuzzle({
    id: 'reactor_bus',
    title: 'חלוקת כוח חירום',
    wide: true,
    render(body, api) {
      function busLoad(key) {
        return assign.reduce((sum, b, i) => sum + (b === key ? CELLS[i] : 0), 0);
      }
      function busCount(key) {
        return assign.filter(b => b === key).length;
      }

      let held = null;

      function draw() {
        body.innerHTML = `
          <div class="puzzle-hero" style="background-image:url(art/pz-reactor.webp)"></div>
        <p class="puzzle-desc">הזיני כל פס בדרישה ה<em>מדויקת</em> שלו.
          <strong style="color:#ffb45e;">מקסימום שני תאים לפס</strong> — החותמת על המסגרת אינה הצעה, היא תקן אש. לחצי על תא, ואז על פס. לחצי על תא מונח כדי לשלוף אותו חזרה.</p>
          <div class="puzzle-row" dir="ltr" style="gap:10px;">
            ${CELLS.map((v, i) => assign[i] === null ? `
              <button class="tile" data-cell="${i}" style="min-width:74px; ${held === i ? 'border-color: var(--gold-bright); box-shadow: 0 0 14px rgba(79,216,208,0.4);' : ''}">
                <span style="font-family:Consolas, monospace; font-size:19px; color:#8ff0ea;">${v}</span>
              </button>` : '').join('')}
            ${assign.every(a => a !== null) ? '<span style="color:var(--text-dim); font-style:italic;">המתקן ריק</span>' : ''}
          </div>
          <div style="display:flex; flex-direction:column; gap:10px; max-width:520px; margin: 16px auto 0;">
            ${BUSES.map(b => {
              const load = busLoad(b.key);
              const ok = load === b.need;
              return `
              <div class="tile slot-target" data-bus="${b.key}" style="display:flex; align-items:center; justify-content:space-between; padding: 10px 16px; cursor:pointer; min-height:56px; ${ok ? 'border-color:#7bc47f; border-style:solid;' : ''}">
                <span style="font-family:Heebo, Consolas, monospace; font-size:13px; color:var(--text-dim); text-align:right;">${b.name}<br>
                  <span dir="ltr" style="font-size:15px; color:${ok ? '#7bc47f' : load > b.need ? '#ff8f8f' : '#8ff0ea'};">${load} / ${b.need}</span></span>
                <span dir="ltr" style="display:flex; gap:8px;">
                  ${assign.map((a, i) => a === b.key ? `
                    <button class="tile" data-placed="${i}" style="min-width:56px; min-height:40px; padding:4px;">
                      <span style="font-family:Consolas, monospace; font-size:15px; color:#8ff0ea;">${CELLS[i]}</span>
                    </button>` : '').join('')}
                </span>
              </div>`;
            }).join('')}
          </div>
          <div class="puzzle-feedback"></div>`;

        body.querySelectorAll('[data-cell]').forEach(b => b.addEventListener('click', () => {
          held = held === Number(b.dataset.cell) ? null : Number(b.dataset.cell);
          game.playSfx('click');
          draw();
        }));
        body.querySelectorAll('[data-placed]').forEach(b => b.addEventListener('click', (ev) => {
          ev.stopPropagation();
          assign[Number(b.dataset.placed)] = null;
          held = null;
          game.playSfx('click');
          draw();
        }));
        body.querySelectorAll('[data-bus]').forEach(b => b.addEventListener('click', () => {
          if (held === null) return;
          const key = b.dataset.bus;
          if (busCount(key) >= 2) {
            api.fail('החותמת על המסגרת מהבהבת: מקסימום שני תאים לפס. היא מתכוונת לזה.');
            return;
          }
          assign[held] = key;
          held = null;
          game.playSfx('stone');
          draw();
          if (BUSES.every(bus => busLoad(bus.key) === bus.need)) {
            game.setFlag('reactor_balanced');
            game.playSfx('unlock');
            setTimeout(() => {
              api.solved({ message: 'שלושה פסים שותים את המנה המדויקת שלהם. תמיכת החיים נושפת, מנועי הדלת מתגמשים — ומחזור הטעינה המקדימה למשדר מתגבר ביבבה עולה ומטעין קבל אחד למלואו.' });
              game.refreshScene();
            }, 500);
          }
        }));
      }

      draw();
    },
  });
}
