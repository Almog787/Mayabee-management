// ROOM 4 — The Scriptorium. Hardest single room (peak 1).
// Gated by light: the lit candle must be placed in the desk sconce.
// Puzzle: the Chronicle Cipher — 2:4, 5:1, 1:6, 7:3, 3:2 (line:word, first
// letter) in "A Chronicle of the House of Vayne" -> N-O-R-T-H on the chest dials.

import { registerItems } from '../../../shared/js/items.js';
import { kitDefs, shadow } from '../../../shared/js/scenekit.js';

registerItems({
  still_key: {
    name: 'מפתח חדר הזיקוק',
    description: 'פליז, מוטבע בעלי של מכתש. מריח קלושות מרוזמרין.',
    icon: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
      <circle cx="15" cy="14" r="8" fill="none" stroke="#c9a227" stroke-width="3"/>
      <path d="M20 20 L36 36 M30 30 l6 -3 M33 36 l6 -3" stroke="#c9a227" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="15" cy="14" r="2.5" fill="#c9a227"/>
    </svg>`,
  },
  recipe_right: {
    name: 'מתכון קרוע (חצי ימני)',
    description: 'החצי הימני של מתכון בכתב ידו של רוקח צמחים. המידות שרדו; הכותרת נקרעה.',
    icon: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
      <path d="M14 8 L36 8 L36 40 L14 40 L18 34 L13 28 L18 22 L13 16 Z" fill="#e8d9b0"/>
      <g stroke="#8a7a50" stroke-width="2"><line x1="20" y1="16" x2="32" y2="16"/><line x1="20" y1="23" x2="32" y2="23"/><line x1="20" y1="30" x2="30" y2="30"/></g>
    </svg>`,
  },
  edmund_confession: {
    name: 'וידויו של אדמונד',
    description: 'מכתב שלא נשלח, חתום ארבעים שנה. תוציאי אותו מהמקום הזה, או שאף אחת לא תצא.',
    icon: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
      <rect x="10" y="12" width="28" height="24" rx="2" fill="#e8d9b0"/>
      <path d="M10 14 L24 26 L38 14" fill="none" stroke="#8a7a50" stroke-width="2"/>
      <circle cx="24" cy="27" r="5" fill="#7a1f2b"/>
    </svg>`,
  },
});

const TOMES = [
  { key: 'ship',  label: 'ספינה' },
  { key: 'grail', label: 'גביע קדוש' },
  { key: 'boar',  label: 'חזיר בר' },
  { key: 'comet', label: 'שביט מעל מגדל' },
  { key: 'harp',  label: 'נבל' },
  { key: 'wheel', label: 'גלגל' },
];

const CHRONICLE = [
  { en: 'In the year of the ravens, Aldwin raised these walls.', he: 'בשנת העורבים, אלדווין הקים את החומות האלה.' },
  { en: 'Seven long winters no stone was spared for the keep.', he: 'שבעה חורפים ארוכים לא נחסכה אף אבן למבצר.' },
  { en: 'His hall he filled with song and silver.', he: 'את אולמו מילא בשירה ובכסף.' },
  { en: 'Then came the pestilence, and the bells fell silent.', he: 'אז באה המגפה, והפעמונים נדמו.' },
  { en: 'Old grudges gathered like storm-crows about the towers.', he: 'טינות ישנות התאספו כעורבי סערה סביב המגדלים.' },
  { en: 'Brother fought brother upon the frozen moat.', he: 'אח לחם באח על פני החפיר הקפוא.' },
  { en: 'Beneath, a tunnel ran to the mere, sealed now with iron.', he: 'מתחת, מנהרה הובילה אל האגם, חתומה כעת בברזל.' },
  { en: 'Pray, stranger, that dawn finds you far from Vayne.', he: 'התפלל, זר, שהשחר ימצא אותך הרחק מוויין.' },
];

const ALPHA = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

const SCONCE = { cx: 1026, cy: 418 };
const PEN = { cx: 1140, cy: 640 };
const CHEST = { x: 1300, y: 600, w: 290 };
const DOOR = 'M140 625 L140 262 Q212 150 286 262 L286 625 Z';
const R = {
  sconce:  { x: 972, y: 350, w: 110, h: 110 },
  shelf:   { x: 770, y: 30, w: 640, h: 190 },
  desks:   { x: 380, y: 440, w: 380, h: 220 },
  pencase: { x: 1080, y: 596, w: 130, h: 80 },
  chest:   { x: 1296, y: 580, w: 300, h: 230 },
  stair:   { x: 140, y: 256, w: 146, h: 370 },
};

export default {
  id: 'scriptorium',
  lintStates: [{ label: 'lit', flags: { scriptorium_candleLit: true } }, { label: 'open', flags: { scriptorium_candleLit: true, scriptorium_chestOpen: true } }],
  title: 'הסקריפטוריום (חדר ההעתקה)',
  intro: 'מפתח הכסף מכניס אותך לחדר ארוך של שולחנות כתיבה משופעים וריח של דיו עפצים. חשוך כאן מאוד — אור הירח אינו מגיע לכאן. אי שם בחדר הזה, לפני ארבעים שנה, האח אדמונד כתב דברים שמעולם לא שלח.',

  scene(state) {
    const lit = !!state.flags.scriptorium_candleLit;
    const chestOpen = !!state.flags.scriptorium_chestOpen;
    const taken = !!state.flags.scriptorium_chestTaken;

    return `
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>
        ${kitDefs()}
        <linearGradient id="gd_sc_wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#14111c"/>
          <stop offset="1" stop-color="#241f2d"/>
        </linearGradient>
        <radialGradient id="gd_sc_pool" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stop-color="rgba(255,200,120,0.5)"/>
          <stop offset="0.5" stop-color="rgba(255,180,100,0.16)"/>
          <stop offset="1" stop-color="rgba(255,180,100,0)"/>
        </radialGradient>
        <linearGradient id="gd_sc_desk" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#4a3a26"/>
          <stop offset="1" stop-color="#2e2417"/>
        </linearGradient>
      </defs>

      <foreignObject x="0" y="0" width="1600" height="900"><video xmlns="http://www.w3.org/1999/xhtml" autoplay loop muted playsinline poster="art/scriptorium.webp" style="width:100%;height:100%;object-fit:cover;display:block;"><source src="art/scriptorium.mp4" type="video/mp4"/></video></foreignObject>

      <image href="art/sc-shelf.webp" x="760" y="-112" width="652" height="337" preserveAspectRatio="xMidYMid meet"/>

      <path d="M38 352 q7 -6 14 0 l0 18 -14 0 z" fill="#1a1410" opacity="0.9"/>
      <circle cx="${SCONCE.cx}" cy="${SCONCE.cy - 8}" r="22" fill="#0b0908" opacity="0.92"/>

      <g data-mount="bracket">
        <path d="M${SCONCE.cx - 18} ${SCONCE.cy + 14} q0 -16 18 -16 q18 0 18 16 l-6 8 -24 0 z" fill="url(#sk_brass)" stroke="#4f3b10" stroke-width="1.5"/>
        <path d="M${SCONCE.cx + 18} ${SCONCE.cy + 18} q22 0 22 -22" fill="none" stroke="#3a2a08" stroke-width="4"/>
        ${lit ? `
          <rect x="${SCONCE.cx - 7}" y="${SCONCE.cy - 22}" width="14" height="24" rx="3" fill="#e8d9b0"/>
          <path class="torch-flame fast" d="M${SCONCE.cx} ${SCONCE.cy - 52} q10 12 0 26 q-10 -14 0 -26z" fill="#ffd9a0"/>
          <ellipse cx="${SCONCE.cx - 80}" cy="${SCONCE.cy + 120}" rx="460" ry="280" fill="url(#gd_sc_pool)" class="glow"/>`
        : ''}
      </g>

      <g data-mount="table" transform="rotate(-8 ${PEN.cx} ${PEN.cy})">
        ${shadow(PEN.cx, PEN.cy + 12, 52, 7, 0.7)}
        <rect x="${PEN.cx - 46}" y="${PEN.cy - 8}" width="92" height="20" rx="4" fill="url(#sk_darkwood)" stroke="#120b05" stroke-width="2"/>
        ${[0, 1, 2].map(i => `<path d="M${PEN.cx - 30 + i * 12} ${PEN.cy - 6} q20 -24 52 -30 q-20 12 -48 32z" fill="#121318" stroke="#2e3240" stroke-width="1"/>`).join('')}
      </g>

      <g data-mount="floor">
        ${chestOpen ? `
          <path d="M${CHEST.x} ${CHEST.y} L${CHEST.x + CHEST.w} ${CHEST.y - 10} L${CHEST.x + CHEST.w - 20} ${CHEST.y - 118} L${CHEST.x + 14} ${CHEST.y - 104} Z" fill="url(#sk_darkwood)" stroke="#0e0905" stroke-width="3"/>
          <path d="M${CHEST.x + 8} ${CHEST.y + 2} L${CHEST.x + CHEST.w - 8} ${CHEST.y - 8} L${CHEST.x + CHEST.w - 22} ${CHEST.y + 34} L${CHEST.x + 20} ${CHEST.y + 42} Z" fill="#0c0912"/>
          ${taken ? '' : `<g class="beckon">
            <rect x="${CHEST.x + 50}" y="${CHEST.y + 6}" width="60" height="30" rx="3" fill="#e8d9b0" transform="rotate(-6 ${CHEST.x + 80} ${CHEST.y + 20})"/>
            <circle cx="${CHEST.x + 180}" cy="${CHEST.y + 20}" r="13" fill="none" stroke="#c9a227" stroke-width="4"/>
          </g>`}`
        : `
          <rect x="${CHEST.x + 28}" y="${CHEST.y + 70}" width="206" height="46" rx="8" fill="#241a10" stroke="#57432a" stroke-width="3" transform="rotate(-3 ${CHEST.x + 131} ${CHEST.y + 93})"/>
          <g font-family="Palatino Linotype, Georgia, serif" font-size="26" fill="#c9a227" text-anchor="middle" transform="rotate(-3 ${CHEST.x + 131} ${CHEST.y + 93})">
            ${[0, 1, 2, 3, 4].map(i =>
              `<text x="${CHEST.x + 49 + i * 41}" y="${CHEST.y + 102}">${ALPHA[(state.flags[`scriptorium_d${i}`] ?? 0)]}</text>`).join('')}
          </g>`}
      </g>

      <g data-mount="wall">
        <clipPath id="clip_sc_door"><path d="${DOOR}"/></clipPath>
        <image href="art/sc-door.webp" x="120" y="150" width="184" height="480" preserveAspectRatio="xMidYMid slice" clip-path="url(#clip_sc_door)"/>
        <path d="${DOOR}" fill="none" stroke="#120b05" stroke-width="5"/>
      </g>

      ${lit ? '' : `
      <rect width="1600" height="900" fill="rgba(4,3,10,0.78)"/>
      <ellipse cx="212" cy="420" rx="200" ry="280" fill="rgba(20,18,34,0.35)"/>
      <text x="800" y="80" text-anchor="middle" font-size="24" fill="#565b6c"
        font-family="Heebo, 'Frank Ruhl Libre', Palatino Linotype, Georgia, serif">חשוך מדי מכדי לקרוא את הכתב הזעיר</text>`}

      <path d="M0 900 L0 856 Q800 906 1600 856 L1600 900 Z" fill="#05070d"/>
    </svg>`;
  },

  hotspots(state) {
    const lit = !!state.flags.scriptorium_candleLit;
    const chestOpen = !!state.flags.scriptorium_chestOpen;
    const taken = !!state.flags.scriptorium_chestTaken;
    const spots = [];

    spots.push({
      id: 'sconce', ...R.sconce, label: lit ? 'הנר שלך' : 'פמוט קיר ריק',
      onInteract(game) {
        if (lit) { game.say('הלהבה הקטנה שלך מרחיקה את החשיכה כמלא היד. השעווה נוזלת כמו הדקות.'); return; }
        if (game.selectedItem === 'lit_candle') {
          game.useSelected();
          game.setFlag('scriptorium_candleLit');
          game.playSfx('hint');
          game.say('את מציבה את הנר הדולק בפמוט. האור נשפך על הקלף כנוזל זהוב — וכתבי היד הקטנים שבחדר מתחילים לדבר.');
          game.refreshScene();
        } else if (game.hasItem('candle_stub') && game.hasItem('flint_steel')) {
          game.say('פמוט ריק, ממתין. יש לך שעווה ויש לך אמצעי הדלקה — שלבי אותם בתיק החפצים, והביאי את הלהבה לכאן.');
        } else if (game.hasItem('lit_candle')) {
          game.say('פמוט ריק. החזיקי בידך את הנר הדולק, ואז הציבי אותו כאן.');
        } else {
          game.say('פמוט ריק, רעב לנר שאין בידך.');
        }
      },
    });

    if (!lit) {
      spots.push({
        id: 'dark_desks', plate: 'שולחנות הכתיבה', ...R.desks, label: 'שולחנות כתיבה',
        onInteract(game) { game.say('קלף, קסתות דיו, קופסת עטים — הכול טובע בחושך. את צריכה אור לפני שהחדר הזה ידבר.'); },
      });
      spots.push({
        id: 'dark_shelf', ...R.shelf, label: 'מדף גבוה',
        onInteract(game) { game.say('צלליות כבדות של ספרים עבים, שדרותיהם בלתי קריאות באפלולית.'); },
      });
    } else {
      spots.push({
        id: 'pencase', ...R.pencase, label: 'קופסת קולמוסי עורב',
        onInteract(game) {
          const html = `<div class="parchment-note aged"><div class="note-title">רצועת קלף, מוסתרת מתחת לקולמוסים</div>
            <p dir="ltr" style="font-size:19px; letter-spacing:0.08em; text-align:center;">2:4 &middot; 5:1 &middot; 1:6 &middot; 7:3 &middot; 3:2</p>
            <p>"שורה, ואז מילה; האות הראשונה של כל מילה (בכרוניקה האנגלית) היא הדרך."</p>
            <p style="text-align:center;">✦ <em>מתחת: סקיצה קטנה — שביט מעל מגדל — והאות הראשונה</em> <strong>א.</strong></p></div>`;
          game.journal.add('note_cipherstrip', { title: 'רצועת הצופן (קופסת העטים)', category: 'note', html });
          game.dialog({ title: 'רצועת הצופן', html });
        },
      });

      spots.push({
        id: 'shelf', ...R.shelf, label: 'שישה כרכים עבים',
        onInteract(game) { openShelf(game); },
      });

      spots.push({
        id: 'desks', ...R.desks, label: 'שולחנות ההעתקה',
        onInteract(game) { game.say('ספרי תהילים חצי גמורים, אותיות פתיחה שלא צופו בזהב מעולם. המגפה רוקנה את הספסלים האלה הרבה לפני שנולדת.'); },
      });

      if (!chestOpen) {
        spots.push({
          id: 'chest', ...R.chest, label: 'תיבתו של אדמונד — חמש חוגות אותיות',
          onInteract(game) { openChestPuzzle(game); },
        });
      } else if (!taken) {
        spots.push({
          id: 'chest_open', ...R.chest, label: 'בתוך התיבה',
          onInteract(game) {
            game.setFlag('scriptorium_chestTaken');
            game.addItem('still_key', { from: { x: 1480, y: 620 }, silent: true });
            game.addItem('recipe_right', { from: { x: 1380, y: 620 }, silent: true });
            game.addItem('edmund_confession', { from: { x: 1430, y: 610 }, silent: true });
            const html = `<div class="parchment-note aged"><div class="note-title">וידויו של האח אדמונד</div>
              <p>"לא הייתי בוגד. הייתי אחיו של מפקד המצודה עצמו, והברחתי את הנידונים למוות
              לאורך דרך הצליינים — המנהרה שמתחת לאגם, שדברי הימים עדיין זוכרים. תשע עשרה
              נשמות שהחבל לא השיג. כשתפסו אותי, נתנו לי את בור השכחה והניחו לי להזדקן בו.</p>
              <p>אני חורט את השמשות עבור מי שיבוא אחריי. השלימו את הדרך.<br>— אדמונד."</p></div>`;
            game.journal.add('note_confession', { title: 'וידויו של אדמונד', category: 'note', html });
            game.dialog({
              title: 'מתחת למפתח ולמתכון',
              html: html + `<p style="margin-top:12px;">מפתח פליז מוטבע בעלי של מכתש. החצי הימני של מתכון קרוע.
                והמכתב הזה — שאותו את מקפלת, בזהירות רבה, בתוך חולצתך.</p>
                <p style="color:var(--text-dim); font-style:italic;">מאיה, את לא רק בורחת יותר. את משלימה את הדרך של אדמונד.</p>`,
            });
            game.refreshScene();
          },
        });
      } else {
        spots.push({
          id: 'chest_done', ...R.chest, label: 'תיבתו של אדמונד',
          onInteract(game) { game.say('ריקה כעת, מלבד ארבעים שנה של סבלנות.'); },
        });
      }
    }

    spots.push({
      id: 'stairdoor', ...R.stair, label: 'דלת מדרגות',
      onInteract(game) {
        if (game.hasItem('still_key')) {
          if (!game.journal.has('sun4')) {
            game.journal.add('sun4', { title: 'הסקריפטוריום — ה-O המעוטרת', category: 'sun', sun: { rays: 6, letter: 'O' } });
            game.say('לפני צאתך את מדפדפת שוב בכרוניקה: האות O המעוטרת והגדולה היא שמש של שש קרניים. את מעתיקה אותה — "סמני כל שמש לאורך הדרך" — ויורדת במדרגות.');
            game.completeRoom({ delay: 3000 });
            return;
          }
          game.say('המפתח המוטבע בעלי מסתובב. מדרגות אבן מתפתלות מטה אל ריח של אפר קר ורוזמרין — חדר הזיקוק שמתחת למטבחים.');
          game.completeRoom({ delay: 900 });
        } else {
          game.say('דלת מדרגות צרה, נעולה. על לוח המנעול מוטבע עלי פליז קטן.');
        }
      },
    });

    return spots;
  },

  hintContext(state) {
    return state.flags.scriptorium_candleLit ? 'cipher' : 'dark';
  },

  hints(state) {
    if (!state.flags.scriptorium_candleLit) {
      return [
        { text: 'החדר הזה הוא חדר קריאה. דבר לא ידבר עד שתביאי אור.', cost: 60 },
        { text: 'נשאת שעווה עוד מהתא, ואמצעי הצתה מחדר המשמר. בתיק החפצים שלך: בחרי אחד, ולחצי על השני.', cost: 120 },
        { text: 'שלבי את הצור והפלדה עם בדל הנר כדי לקבל נר דולק, ואז השתמשי בו על הפמוט הריק שמעל השולחן המרכזי.', cost: 240 },
      ];
    }
    return [
      { text: 'הרצועה מספרת הכול: ספר המסומן בשביט ומגדל, וזוגות מספרים שפירושם שורה, ואז מילה (בכרוניקה האנגלית).', cost: 60 },
      { text: "שורה 2, מילה 4 בכרוניקה היא 'no' — כלומר האות N. המשיכי לפי הסדר; חמש האותיות מאייתות כיוון מצפן באנגלית.", cost: 120 },
      { text: "NORTH: 'no', 'Old', 'ravens', 'tunnel', 'hall'. כווני את חוגות התיבה ל-N-O-R-T-H.", cost: 240 },
    ];
  },
};

function openShelf(game) {
  game.dialog({
    title: 'המדף הגבוה',
    wide: true,
    html: `
      <p class="puzzle-desc">שישה כרכים אדירים, שדרותיהם מוטבעות בזהב ישן. בחרי אחד למשוך מטה.</p>
      <div class="puzzle-row">
        ${TOMES.map(t => `<button class="btn ${t.key === 'comet' ? '' : 'btn-ghost'}" data-tome="${t.key}"
          style="min-width:150px;">${t.label}</button>`).join('')}
      </div>`,
    onClose: null,
  }).card.querySelectorAll('[data-tome]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (btn.dataset.tome === 'comet') {
        game.playSfx('page');
        openChronicle(game);
      } else {
        game.playSfx('wrong');
        game.say('את מושכת בו — הדפים תפחו לגוש לח אחד. ארבעים חורפים של ריקבון. רק ספר אחד כאן עדיין נפתח.');
      }
    });
  });
}

function openChronicle(game) {
  game.journal.add('sun4', { title: 'הסקריפטוריום — ה-O המעוטרת', category: 'sun', sun: { rays: 6, letter: 'O' } });
  const html = `
    <div class="parchment-note aged" style="max-width: 600px;">
      <div class="note-title">דברי הימים של בית ויין (A Chronicle of the House of Vayne)</div>
      <ol dir="ltr" style="line-height: 1.75; margin-left: 20px; text-align:left;">
        ${CHRONICLE.map((l, i) => `<li value="${i + 1}" style="color:#7a1f2b; margin-bottom:6px;"><span style="color:#2b2015;">${
          i === 4 ? l.en.replace('Old', '<strong style="color:#8a6d1c; font-size:1.2em;">O</strong>ld') : l.en
        }</span><div dir="rtl" style="color:#5c4832; font-size:12.5px; text-align:right;">${l.he}</div></li>`).join('')}
      </ol>
      <p style="margin-top: 10px; font-size: 13px;">מספרי השורות כתובים בדיו אדומה — המיספור הוא של הנזיר עצמו.
      והאות הגדולה <strong>O</strong> המעוטרת בשורה החמישית צוירה כשמש זהובה בעלת
      <strong>שש קרניים</strong>... ובמרכזה <strong>O</strong> זעירה. עוד סימן של אדמונד —
      הועתק ליומן שלך, מאיה.</p>
    </div>`;
  game.journal.add('note_chronicle', { title: 'דברי הימים של ויין (עמוד)', category: 'note', html });
  game.dialog({ title: 'דברי הימים', wide: true, html });
}

function openChestPuzzle(game) {
  const values = [0, 1, 2, 3, 4].map(i => game.getFlag(`scriptorium_d${i}`) ?? 0);

  game.openPuzzle({
    id: 'scriptorium_chest',
    title: 'תיבתו של אדמונד',
    render(body, api) {
      body.innerHTML = `
        <div class="puzzle-hero" style="background-image:url(art/pz-dials.webp)"></div>
        <p class="puzzle-desc">חמש חוגות אותיות מפליז, A עד Z, משובצות ברצועות ברזל.
        החוגות נקראות משמאל לימין, כפי שנקראת הכתיבה בכרוניקה.</p>
        <div class="puzzle-row" id="sc-dials" dir="ltr"></div>
        <div class="puzzle-row"><button class="btn btn-primary" id="sc-try">נסי את הסוגר</button></div>
        <div class="puzzle-feedback"></div>`;

      const row = body.querySelector('#sc-dials');
      values.forEach((v, i) => {
        const dial = document.createElement('div');
        dial.className = 'dial';
        dial.innerHTML = `
          <button class="dial-btn" data-d="1">&#9650;</button>
          <div class="dial-face">${ALPHA[v]}</div>
          <button class="dial-btn" data-d="-1">&#9660;</button>`;
        const face = dial.querySelector('.dial-face');
        dial.querySelectorAll('.dial-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            values[i] = (values[i] + Number(btn.dataset.d) + 26) % 26;
            face.textContent = ALPHA[values[i]];
            face.classList.remove('tick'); void face.offsetWidth; face.classList.add('tick');
            game.playSfx('click');
            game.setFlag(`scriptorium_d${i}`, values[i]);
          });
        });
        row.appendChild(dial);
      });

      body.querySelector('#sc-try').addEventListener('click', () => {
        const word = values.map(v => ALPHA[v]).join('');
        if (word === 'NORTH') {
          game.setFlag('scriptorium_chestOpen');
          game.playSfx('unlock');
          api.solved({ message: 'N-O-R-T-H (צפון) — הסוגר נופל ונפתח כאילו חיכה לזה. צפון: שמרי את המילה. עוד לא סיימת איתה.' });
          game.refreshScene();
        } else {
          api.fail('הסוגר נותר נעול. מילה שגויה.');
        }
      });
    },
  });
}
