// תא 5 — ההיפוגאום. אתנחתא עם שיניים.
// חידה: מבוך מונחה. מראת הארד מאירה את תוכנית הגיר של פליקס; התוכנית
// מנווטת בסריג מנהרות 4x4 באמצעות פניות Sinistra/Dextra וצעד Perge.
// מאורות (B1, D3) מחזירות אותך אל שער האריה; המפה שנחשפה נשמרת.
// הכלוב הישן של גאס מחזיק את טסרה 5 (כף תמר, "O"); הכנן ההרוס מחזיק את ידית הארכובה.

import { registerItems } from '../../../shared/js/items.js';
import { kitDefs, shadow, wallDoor } from '../../../shared/js/scenekit.js';

registerItems({
  crank_handle: {
    name: 'ידית ארכובה',
    description: 'מוט אלון וברזל של כנן, חרוך מאש בקצהו האחד וישר בקצהו השני. הוא זוכר שהיה פעם חלק ממכונה.',
    icon: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
      <path d="M10 38 L26 22 L26 12" fill="none" stroke="#6b4f2c" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="21" y="6" width="10" height="10" rx="2" fill="#8a8f96" stroke="#3a3e44" stroke-width="2"/>
      <circle cx="10" cy="38" r="5" fill="#453a2e"/>
    </svg>`,
  },
});

const OPEN = new Set([
  'A1|A2', 'A2|A3', 'A3|A4', 'A3|B3', 'B3|C3', 'C3|C2', 'C3|D3', 'C3|C4',
  'C4|B4', 'C4|D4', 'A1|B1',
]);
const RUBBLE = new Set(['B2', 'C1', 'D1', 'D2']);
const DENS = {
  B1: 'צחנת זאבים והסתערות של גופים אפורים נמוכים — את נמלטת בחזרה אל שער האריה כשלבך הולם בגרונך.',
  D3: 'הקמרון הקרוס: חושך, חום כבד ומשהו גדול מאוד שנושם במרחק הושטת יד. את נסוגה אל שער האריה במהירות שלא תתרברבי בה.',
};
const DEADENDS = {
  A4: 'כלוב דובים ריק, דלתו חלודה ופתוחה מזמן. רק קש ישן וריחות עתיקים יותר.',
  C2: 'מדרך מוצף — מים שחורים מעל הקרשים, עד הקרסול ולא מובילים לשום מקום. מבוי סתום.',
  B4: 'מחסן המספוא הישן: מתקני האכלה ריקים, ריח של רוחות רפאים של תבואה. אין דרך הלאה.',
};
const GOAL = 'D4';

function route() {
  const cols = ['A', 'B', 'C', 'D'], dirs = ['N', 'E', 'S', 'W'];
  const step = (cell, d) => { let c = cols.indexOf(cell[0]), r = Number(cell[1]); if (d === 'N') r++; if (d === 'S') r--; if (d === 'E') c++; if (d === 'W') c--; return `${cols[c]}${r}`; };
  const open = (a, b) => OPEN.has(`${a}|${b}`) || OPEN.has(`${b}|${a}`);
  const prev = new Map([['A1', null]]), queue = ['A1'];
  while (queue.length) { const cur = queue.shift(); for (const d of dirs) { const nx = step(cur, d); if (!prev.has(nx) && open(cur, nx)) { prev.set(nx, cur); queue.push(nx); } } }
  const path = []; for (let c = GOAL; c; c = prev.get(c)) path.unshift(c);
  const words = ['', 'one', 'two', 'three', 'four'], out = [];
  let facing = 'N', run = 0;
  for (let i = 1; i < path.length; i++) {
    const d = dirs.find(x => step(path[i - 1], x) === path[i]);
    if (d !== facing) { out.push(`onward ${words[run]}`); out.push((dirs.indexOf(d) - dirs.indexOf(facing) + 4) % 4 === 1 ? 'turn right' : 'turn left'); facing = d; run = 0; }
    run++;
  }
  out.push(`onward ${words[run]}`);
  return out;
}
const COLS = ['A', 'B', 'C', 'D'];
const DIRS = ['N', 'E', 'S', 'W'];
const FACES = { N: '↑', E: '→', S: '↓', W: '←' };

function edge(a, b) { return OPEN.has(`${a}|${b}`) || OPEN.has(`${b}|${a}`); }
function step(cell, dir) {
  let c = COLS.indexOf(cell[0]), r = Number(cell[1]);
  if (dir === 'N') r += 1; if (dir === 'S') r -= 1;
  if (dir === 'E') c += 1; if (dir === 'W') c -= 1;
  if (c < 0 || c > 3 || r < 1 || r > 4) return null;
  return `${COLS[c]}${r}`;
}

const GATE = { x: 500, y: 430, w: 270, h: 360 };
const NICHE_DX = -548;
const CAGE_DX = 90, CAGE_DY = 20;
const SDOOR = { x1: 1452, y1: 380, h1: 380, x2: 1590, y2: 340, h2: 470 };

export default {
  id: 'hypogeum',
  solution: route(),
  lintStates: [{ label: 'התוכנית נקראה', flags: { hypogeum_planSeen: true }, journal: ['note_plan'] }, { label: 'נפתר', flags: { hypogeum_mazeDone: true }, inventory: ['crank_handle', 'bronze_mirror'] }],
  title: 'ההיפוגאום',
  intro: 'המדרגות מובילות אותך אל מתחת לרצפת הזירה עצמה — סבך של מנהרות כלובים ופירי מעליות, שבו התקרה עשויה קרשים הדולפים להבים של אור מאובק וחול דק ומתמשך, ואיפשהו מעלייך שמונים אלף איש רוקעים ברגליהם על הגג שלך.',

  scene(state) {
    const planSeen = !!state.flags.hypogeum_planSeen;
    const mazeDone = !!state.flags.hypogeum_mazeDone;
    const crankHere = !state.flags.hypogeum_crankTaken;

    return `
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>
        ${kitDefs()}
        <linearGradient id="gd_hyp_wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#1d1812"/>
          <stop offset="1" stop-color="#2b2318"/>
        </linearGradient>
        <linearGradient id="gd_hyp_floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#241c12"/>
          <stop offset="1" stop-color="#100c07"/>
        </linearGradient>
        <radialGradient id="gd_hyp_blade" cx="0.5" cy="0" r="1">
          <stop offset="0" stop-color="rgba(232,207,150,0.4)"/>
          <stop offset="1" stop-color="rgba(232,207,150,0)"/>
        </radialGradient>
        <radialGradient id="gd_hyp_torch" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stop-color="rgba(255,169,77,0.5)"/>
          <stop offset="1" stop-color="rgba(255,169,77,0)"/>
        </radialGradient>
      </defs>

      <foreignObject x="0" y="0" width="1600" height="900"><video xmlns="http://www.w3.org/1999/xhtml" autoplay loop muted playsinline poster="art/hypogeum.webp" style="width:100%;height:100%;object-fit:cover;display:block;"><source src="art/hypogeum.mp4" type="video/mp4"/></video></foreignObject>

      <g stroke="#453a2e" stroke-width="8" fill="none" opacity="0.9">
        <path d="M700 140 v90 M980 140 v70"/>
        <circle cx="700" cy="252" r="22"/>
        <circle cx="980" cy="232" r="18"/>
        <path d="M700 274 q60 40 120 6 M980 250 q-40 36 -90 20" stroke-width="5"/>
      </g>

      <ellipse cx="217" cy="250" rx="80" ry="70" fill="url(#gd_hyp_torch)" class="glow"/>

      <!-- שער האריה -->
      <g data-mount="wall">
        ${shadow(GATE.x + GATE.w / 2, GATE.y + GATE.h, GATE.w * 0.55, 12)}
        <image href="art/hyp-gate.webp" x="${GATE.x}" y="${GATE.y}" width="${GATE.w}" height="${GATE.h}" preserveAspectRatio="xMidYMax meet"/>
        <rect x="${GATE.x + GATE.w / 2 - 90}" y="${GATE.y - 40}" width="180" height="30" rx="4" fill="url(#sk_stone)" stroke="#2c2418" stroke-width="2"/>
        <text x="${GATE.x + GATE.w / 2}" y="${GATE.y - 19}" text-anchor="middle" font-size="14" letter-spacing="3" fill="#2c2418"
          font-family="Palatino Linotype, Georgia, serif">PORTA LEONVM</text>
      </g>

      <!-- הגומחה עם תוכנית הגיר של פליקס -->
      <g data-mount="inset" transform="translate(${NICHE_DX} 0)">
        <rect x="592" y="412" width="166" height="206" rx="8" fill="#000" opacity="0.5"/>
        <rect x="600" y="420" width="150" height="190" rx="6" fill="#171209"/>
        ${planSeen
          ? `<g font-family="Palatino Linotype, Georgia, serif" fill="#e8dcc0" opacity="0.9">
               <text x="675" y="460" text-anchor="middle" font-size="13">PERGE II</text>
               <text x="675" y="484" text-anchor="middle" font-size="13">DEXTRA</text>
               <text x="675" y="508" text-anchor="middle" font-size="13">PERGE II</text>
               <text x="675" y="532" text-anchor="middle" font-size="13">SINISTRA</text>
               <text x="675" y="556" text-anchor="middle" font-size="13">PERGE I &middot; DEXTRA</text>
               <text x="675" y="580" text-anchor="middle" font-size="13">PERGE I &middot; SCALAE</text>
             </g>`
          : `<path d="M620 470 q40 -12 80 4 M615 520 q50 -8 100 6 M625 570 q40 -6 84 4" stroke="#3a3126" stroke-width="7" fill="none" opacity="0.8"/>`}
      </g>

      <!-- הכלוב הישן של גאס -->
      <g data-mount="bolts" transform="translate(${CAGE_DX} ${CAGE_DY})">
        ${shadow(1180, 762, 100, 9)}
        <rect x="1140" y="368" width="120" height="30" rx="4" fill="#6b4f2c" stroke="#2b2015" stroke-width="2"/>
        <text x="1200" y="389" text-anchor="middle" font-size="16" letter-spacing="3" fill="#e8dcc0"
          font-family="Palatino Linotype, Georgia, serif">GVSTVS</text>
        <rect x="1090" y="640" width="180" height="20" rx="6" fill="#6b4f2c"/>
        <rect x="1100" y="660" width="16" height="100" fill="#453a2e"/>
        <rect x="1244" y="660" width="16" height="100" fill="#453a2e"/>
        <path d="M1290 720 h60 a8 8 0 0 1 -6 14 h-48 a8 8 0 0 1 -6 -14 z" fill="#5c5546"/>
        ${!state.journal.some(e => e.id === 'token5') ? `<circle cx="1332" cy="732" r="5" fill="#e8dcc0" class="beckon"/>` : ''}
      </g>

      <!-- כנן שבור -->
      <g data-mount="floor">
        ${shadow(852, 758, 70, 9)}
        <image href="art/hyp-capstan.webp" x="788" y="662" width="128" height="96" preserveAspectRatio="xMidYMax meet"/>
        ${crankHere ? `<g class="beckon"><path d="M905 736 L952 704 L952 678" fill="none" stroke="#c9a227" stroke-width="9" stroke-linecap="round"/></g>` : ''}
      </g>

      <!-- שריטות ציפורניים -->
      <g data-mount="inset" stroke-linecap="round">
        <path d="M318 440 v130 M332 420 v160 M346 450 v120" stroke="#0e0a06" stroke-width="6"/>
        <path d="M318 440 v130 M332 420 v160 M346 450 v120" stroke="#8a7a5c" stroke-width="2" opacity="0.6" transform="translate(2 0)"/>
      </g>

      ${shadow(140, 748, 90, 7)}
      <path d="M60 730 h160 a10 10 0 0 1 -8 16 h-144 a10 10 0 0 1 -8 -16 z" fill="#453a2e"/>

      ${wallDoor({ ...SDOOR, open: mazeDone, barred: !mazeDone, label: mazeDone ? 'SCALAE' : 'BARRED' })}
      <path d="M0 900 L0 866 Q800 904 1600 866 L1600 900 Z" fill="#0a0705"/>
    </svg>`;
  },

  hotspots(state) {
    const spots = [];
    const mazeDone = !!state.flags.hypogeum_mazeDone;

    spots.push({
      id: 'niche', x: 590 + NICHE_DX, y: 410, w: 170, h: 210, label: 'הגומחה של פליקס',
      onInteract(game) {
        if (game.getFlag('hypogeum_planSeen')) {
          showPlan(game, false);
          return;
        }
        if (game.selectedItem === 'bronze_mirror') {
          game.setFlag('hypogeum_planSeen');
          game.playSfx('page');
          showPlan(game, true);
          game.say('את מטה את מראת הארד לתוך להב האור המסתנן מן הקרשים, והגיר של פליקס עולה מתוך הצל כמו תצלום של תוכנית — ידו יציבה, והלטינית שלו אדיבה דיה כדי לתרגם את עצמה.');
          game.refreshScene();
        } else {
          game.say('גיר מרוח על קיר הגומחה — תוכנית, פעם. להב האור מן הקרשים נופל ממש לידה, קרוב מספיק כדי ללעוג. בתיק שלך יש חפץ שמשקף אור.');
        }
      },
    });

    spots.push({
      id: 'gate', x: GATE.x, y: GATE.y - 40, w: GATE.w, h: GATE.h + 40, label: 'שער האריה — אל החשכה',
      onInteract(game) {
        if (game.getFlag('hypogeum_mazeDone')) {
          game.say('המנהרות שמעבר לשער האריה אינן טומנות בחובן הפתעות נוספות — את כבר מכירה את הדרך, והדברים שבחדרים השגויים יודעים שאת מכירה אותה.');
          return;
        }
        openMaze(game);
      },
    });

    spots.push({
      id: 'cage', x: 1160, y: 220, w: 280, h: 600, label: 'הכלוב הישן של האריה',
      onInteract(game) {
        if (!game.journal.has('token5')) {
          game.journal.add('token5', {
            title: 'בכלוב הישן של האריה', category: 'sun',
            sun: { rays: 6, letter: 'O', emblem: 'palm' },
          });
          game.say('GVSTVS, אומר שלט השם, מעל מניין שנים של שומר הכלובים. מדף השינה הוא נגרות של פליקס — נבנה באדיבות החורגת מן התקנון. מתחת לשוקת המים תקועה טסרה מעצם: כף תמר — אות הניצחון — והאות O. גאס ממתין מחוץ לסורגים. הוא אינו נכנס פנימה.');
        } else {
          game.say('הכלוב עומד פתוח, שערו חלוד לאחור כבר דור שלם. גאס מביט בו כפי שבני אדם מביטים במכתבים ישנים. "הוא בנה את המדף באחר צהריים אחד," הוא אומר. "הלניסטה שלל ממנו לחם של יום שלם על העץ." לא יותר מזה.');
        }
      },
    });

    if (!state.flags.hypogeum_crankTaken) {
      spots.push({
        id: 'capstan', x: 780, y: 650, w: 190, h: 140, label: 'הכנן המרוסק',
        onInteract(game) {
          game.setFlag('hypogeum_crankTaken');
          game.addItem('crank_handle', { from: { x: 925, y: 710 } });
          game.say('הכנן נשרף בדליקה ומת במקום שעמד בו, אבל מוט אחד שרד — אלון וברזל, מצולק בקצהו האחד וישר בשני. ידית ארכובה. הכננת הגדולה שלמעלה איבדה את כולן.');
          game.refreshScene();
        },
      });
    }

    spots.push({
      id: 'machinery', x: 620, y: 150, w: 460, h: 140, label: 'מכונות ההרמה',
      onInteract(game) {
        game.say('גלגלות, צירים ותעלות של משקולות נגד מעל לראש — השרטוטים שלך עצמך, מאיה, בנויים בדיוק נאמן. את בודקת את החיבורים מתוך הרגל, כפי שהורה בודק את נשימת ילדו הישן. מי שתחזק אותם אחרי פליקס ידע מה הוא עושה. איש לא תחזק אותם כמו פליקס.');
      },
    });

    spots.push({
      id: 'clawpost', x: 290, y: 390, w: 90, h: 240, label: 'עמוד מחורץ בציפורניים',
      onInteract(game) {
        game.say('עמוד אלון גבוה מאדם, חרוץ עמוקות מטפרים בגובה שגורם לך לעצור דוממת לרגע. גאס בוחן את הסימנים בעין של מומחה. "לפני זמני," הוא אומר. "עבודה של חובבנים."');
      },
    });

    spots.push({
      id: 'trough', x: 50, y: 700, w: 190, h: 80, label: 'שוקת ההאכלה',
      onInteract(game) {
        game.say('שוקת האכלה ישנה, מקורצפת וריקה. מישהו עדיין מנקה אותה. איש לא יאמר מי, ואיש לא יאמר עבור מי, ובפנקס רשום שאין שום חיות במפלס הזה. הפנקס אומר הרבה דברים.');
      },
    });

    spots.push({
      id: 'stair', x: 1446, y: 340, w: 152, h: 470,
      label: mazeDone ? 'המדרגות אל גלריית הכננת' : 'דלת המדרגות החסומה',
      onInteract(game) {
        if (!mazeDone) {
          game.say('חסומה מבפנים — הבריח מתרומם מצד המנהרות, והמנהרות נשמעות רק לשער האריה. הגיר של פליקס הכיר את הדרך.');
          return;
        }
        if (!game.hasItem('crank_handle')) {
          game.say('"מוט הכנן," אומר גאס ומניד בראשו אל השברים. "הכננת הגדולה שלמעלה איבדה את כל ידיותיה בשריפה. פליקס כבר היה תוחב אותו מתחת לזרוע."');
          return;
        }
        if (!game.journal.has('token5')) {
          game.say('גאס אינו זז מן המדרגות. "הכלוב שלו. מתחת לשוקת. פליקס השאיר אחת שאשמור, ואין לי כיסים."');
          return;
        }
        if (!game.journal.has('note_plan')) {
          game.say('"הגומחה קודם," אומר גאס. "העתיקי את התוכנית של פליקס אל לוחותייך. דרכים שהלכת בהן פעם נוטות להצמיח פניות חדשות בזיכרון."');
          return;
        }
        game.say('המדרגות מטפסות לקראת אנחת חבלים וריח גריז: גלריית הכננת, המכונה האחרונה שבינך לבין השער.');
        game.completeRoom({ delay: 700 });
      },
    });

    return spots;
  },

  hintContext(state) {
    return state.flags.hypogeum_planSeen ? 'maze' : 'plan';
  },

  hints(state) {
    if (state.flags.hypogeum_planSeen) {
      return [
        { text: 'דקסטרה היא יד החרב שלך, סיניסטרה היא יד המגן, ואת מתחילה כשפנייך אל החשכה — צפונה. הפניות אינן מזיזות אותך; רק פרגה מקדמת אותך קדימה.', cost: 60 },
        { text: 'עקבי אחר התוכנית בדיוק, הוראה אחת בכל פעם. החדרים השגויים מאוכלסים, אבל המפה זוכרת היכן כבר היית.', cost: 120 },
        { text: 'קדימה שניים, פני ימינה, קדימה שניים, פני שמאלה, קדימה אחד, פני ימינה, קדימה אחד (Onward two, turn right, onward two, turn left, onward one, turn right, onward one). המדרגות נמצאות בפינה הרחוקה.', cost: 240 },
      ];
    }
    return [
      { text: 'פליקס סימן את הדרך בגיר, אבל גיר דוהה — הגומחה שליד שער האריה מבקשת יותר אור מזה שמסתנן מן הקרשים.', cost: 60 },
      { text: 'יש בתיק שלך משהו שמשקף אור. החזיקי אותו, ואז געי בגומחה.', cost: 120 },
      { text: 'בחרי במראת הארד והשתמשי בה על הגומחה: היא לוכדת את להב האור והתוכנית מתגלה בבירור.', cost: 240 },
    ];
  },
};

function showPlan(game, first) {
  const html = `<div class="wax-tablet"><div class="tab-title">תוכנית הגיר של פליקס — באור המראה</div>
    <em class="tab-carve"><span dir="ltr" style="display:block;text-align:center;">FROM THE LION GATE, FACING THE DARK:<br>
    PERGE II &middot; DEXTRA &middot; PERGE II &middot; SINISTRA &middot;<br>
    PERGE I &middot; DEXTRA &middot; PERGE I &middot; THE STAIR.</span><br>
    <span style="opacity:0.85"><strong>משער האריה, כשפנייך אל החשכה (צפונה):</strong><br>
    Perge — קדימה (צעד לפי המספר) · Dextra — פנייה ימינה (ליד החרב) · Sinistra — פנייה שמאלה (ליד המגן).</span></em></div>`;
  if (first) game.journal.add('note_plan', { title: 'תוכנית הגיר של פליקס (ההיפוגאום)', category: 'note', html });
  game.dialog({ title: 'תוכנית הגיר', html });
}

function openMaze(game) {
  let pos = 'A1';
  let facing = 'N';
  const visited = new Set(game.getFlag('hypogeum_visited') || ['A1']);

  game.openPuzzle({
    id: 'hypogeum_maze',
    title: 'המנהרות שמעבר לשער האריה',
    wide: true,
    render(body, api) {
      const planKnown = game.journal.has('note_plan');
      body.innerHTML = `
        <div class="puzzle-hero" style="background-image:url(art/pz-hypogeum.webp)"></div>
        <p class="puzzle-desc">מנהרות חשוכות מתחת לרצפת הזירה. הפניות אינן מזיזות אותך —
        <strong>Sinistra</strong> (שמאלה) ו-<strong>Dextra</strong> (ימינה) רק מסובבות אותך במקום;
        רק <strong>Perge</strong> מצעידה אותך צעד אחד קדימה. המדרגות נמצאות שם בחוץ. וגם הסיבות שהשומרים לא יורדים לכאן.</p>
        ${planKnown ? `<p class="puzzle-desc" style="text-align:center;" dir="ltr"><em>פליקס:
          PERGE II &middot; DEXTRA &middot; PERGE II &middot; SINISTRA &middot; PERGE I
          &middot; DEXTRA &middot; PERGE I &middot; SCALAE</em></p>` : ''}
        <div class="maze-grid" id="hyp-grid" dir="ltr"></div>
        <div class="puzzle-row" dir="ltr">
          <button class="btn" id="hyp-left">&#8630; Sinistra (שמאלה)</button>
          <button class="btn btn-primary" id="hyp-fwd">Perge (קדימה) &#8593;</button>
          <button class="btn" id="hyp-right">Dextra (ימינה) &#8631;</button>
        </div>
        <div class="puzzle-feedback"></div>`;

      const gridEl = body.querySelector('#hyp-grid');
      const paint = () => {
        gridEl.innerHTML = '';
        for (let r = 4; r >= 1; r--) {
          for (let c = 0; c < 4; c++) {
            const cell = `${COLS[c]}${r}`;
            const el = document.createElement('div');
            el.className = 'maze-cell'
              + (RUBBLE.has(cell) ? ' rubble' : '')
              + (visited.has(cell) ? ' seen' : '')
              + (cell === pos ? ' here' : '');
            if (cell === pos) el.innerHTML = `<span class="maze-face">${FACES[facing]}</span>`;
            else if (visited.has(cell) && cell === GOAL) el.textContent = '▤';
            gridEl.appendChild(el);
          }
        }
      };
      paint();

      const turn = (delta) => {
        facing = DIRS[(DIRS.indexOf(facing) + delta + 4) % 4];
        game.playSfx('click');
        paint();
      };
      body.querySelector('#hyp-left').addEventListener('click', () => turn(-1));
      body.querySelector('#hyp-right').addEventListener('click', () => turn(1));

      body.querySelector('#hyp-fwd').addEventListener('click', () => {
        const next = step(pos, facing);
        if (!next || RUBBLE.has(next) || !edge(pos, next)) {
          game.playSfx('stone');
          api.setFeedback('אבן מוצקה. המנהרה אינה ממשיכה לכיוון הזה.', 'bad');
          return;
        }
        visited.add(next);
        game.setFlag('hypogeum_visited', [...visited]);
        if (DENS[next]) {
          pos = 'A1';
          facing = 'N';
          game.playSfx('wrong');
          api.setFeedback(DENS[next], 'bad');
          paint();
          return;
        }
        pos = next;
        game.playSfx('creak');
        if (DEADENDS[pos]) api.setFeedback(DEADENDS[pos], '');
        else api.setFeedback('', '');
        paint();
        if (pos === GOAL) {
          game.setFlag('hypogeum_mazeDone');
          api.solved({ message: 'המנהרה האחרונה מסתיימת בגרם מדרגות ובבריח שמתרומם מהצד שלך — הדרך של פליקס, עד סופה. מאחורייך החשכה נושפת באכזבה.' });
          game.refreshScene();
        }
      });
    },
  });
}
