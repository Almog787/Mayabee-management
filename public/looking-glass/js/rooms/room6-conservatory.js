// סצנה 6 — החממה (ידע מפוצל: תוויות צמחים × פתק הגנן).
// כל אחד מחמשת הברזים שלך משקה ערוגה אחת — הצמח שלה רשום על תווית בחדר שלך.
// אילו צמחים צריכים מים רשום בפתק הגנן שבצד השני.
//   ברזי עירות: שרך, שושן, דטורה, ורד, טחב -> OPEN OPEN SHUT OPEN SHUT
//   ברזי מראה:  טחב, סחלב, רוש, קיסוס, שרך -> SHUT OPEN SHUT OPEN OPEN
// מראה (P2) מוצאת שבר מראה S (6).

import { getRole, isWaking, sideName, otherSideName } from '../role.js';
import { defs, backdrop, sideTag, sconce } from '../glasskit.js';
import { dock, DOCK, shadow } from '../../../shared/js/scenekit.js';

const SLUG = 'consv';
const BEDS = { p1: ['שרך', 'שושן', 'דטורה', 'ורד', 'טחב'], p2: ['טחב', 'סחלב', 'רוש', 'קיסוס', 'שרך'] };
const THIRSTY = { p1: ['שרך', 'ורד', 'שושן'], p2: ['סחלב', 'קיסוס', 'שרך'] };   // פתק הגנן לכל צד
const MY_PATTERN = { p1: BEDS.p1.map(b => THIRSTY.p1.includes(b)), p2: BEDS.p2.map(b => THIRSTY.p2.includes(b)) };
// מוצג על המסך הזה: פתק הגנן לערוגות הצד השני
function noteFor(role) {
  const o = role === 'p1' ? 'p2' : 'p1';
  const dry = BEDS[o].filter(b => !THIRSTY[o].includes(b));
  return { water: THIRSTY[o], never: dry };
}
const fmtNote = (n) => `להשקות: ${n.water.join(', ')}. לעולם לא: ${n.never.join(', ')}.`;

const DOOR = { x: 711, y: 425, w: 120, h: 227 };
const POOL = { cx: 780, cy: 770, rx: 300, ry: 56 };
const TAP_X = [560, 670, 780, 890, 1000];
const rimY = x => POOL.cy + (POOL.ry + 8) * Math.sqrt(Math.max(0, 1 - ((x - POOL.cx) / (POOL.rx + 9)) ** 2));
const TAPS = { x: 500, y: 690, w: 560, h: 180 };
const SHARD = { x: 530, y: 596, w: 100, h: 90 };

function done(state) { return !!state.flags.conservatory_done; }

export default {
  id: 'conservatory',
  solution: role => MY_PATTERN[role].map(o => (o ? 'OPEN' : 'SHUT')).join(' '),
  lintStates: [{ label: 'נפתרה', flags: { conservatory_done: true } }],
  get title() { return `${sideName()} · החממה`; },
  get intro() {
    return 'חממת זכוכית, אור ירח או אור מראה נשפך מבעד לזגוגיות, ובריכת מראה יבשה במרכזה עם חמישה ברזי פליז סביב השפה. כווני אותם נכון והבריכה תתמלא והדלת המרוחקת תיפתח. אילו ברזים זורמים ואילו סגורים כתוב בפתק הגנן שאצל השותף, לא כאן, מאיה.';
  },

  scene(state) {
    const fin = done(state);
    const markHere = getRole() === 'p2' && !state.journal.some(e => e.id === 'shard_s');
    const v = [0, 1, 2, 3, 4].map(i => state.flags[`consv_v${i}`] ? true : false);
    const note = noteFor(getRole());
    const beds = BEDS[getRole()];
    return `
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>${defs(SLUG)}</defs>
      ${backdrop(SLUG)}
      ${sconce(SLUG, 478, 712, 'stand')}

      <!-- הדלת המרוחקת: דלתות הזכוכית הכפולות בקשת האחורית -->
      <g data-mount="wall">
        ${fin
          ? `<rect data-fx="light" x="${DOOR.x + DOOR.w / 2 - 14}" y="${DOOR.y + 6}" width="28" height="${DOOR.h - 8}" fill="${isWaking() ? 'rgba(255,207,138,0.35)' : 'rgba(201,214,230,0.35)'}" class="glow"/>
             <path d="M${DOOR.x + DOOR.w / 2 - 14} ${DOOR.y + 6} L${DOOR.x + 8} ${DOOR.y - 4} L${DOOR.x + 8} ${DOOR.y + DOOR.h + 6} L${DOOR.x + DOOR.w / 2 - 14} ${DOOR.y + DOOR.h} Z" fill="#0b0f14" opacity="0.55"/>`
          : `<rect x="${DOOR.x + 4}" y="${DOOR.y + DOOR.h * 0.52}" width="${DOOR.w - 8}" height="12" rx="3" fill="url(#sk_iron)" stroke="#0a0c10" stroke-width="2"/>
             <circle cx="${DOOR.x + DOOR.w / 2}" cy="${DOOR.y + DOOR.h * 0.52 + 6}" r="15" fill="url(#sk_brass)" stroke="#3a2a0c" stroke-width="2"/>
             <circle cx="${DOOR.x + DOOR.w / 2}" cy="${DOOR.y + DOOR.h * 0.52 + 6}" r="6" fill="none" stroke="#3a2a0c" stroke-width="2"/>`}
      </g>

      <!-- בריכת המראה וחמשת הברזים -->
      <g data-mount="floor">
        ${shadow(POOL.cx, POOL.cy + POOL.ry + 34, POOL.rx + 30, 16)}
        <path d="M${POOL.cx - POOL.rx - 18} ${POOL.cy} L${POOL.cx - POOL.rx - 18} ${POOL.cy + 30} A${POOL.rx + 18} ${POOL.ry + 16} 0 0 0 ${POOL.cx + POOL.rx + 18} ${POOL.cy + 30} L${POOL.cx + POOL.rx + 18} ${POOL.cy} Z" fill="url(#sk_stone)" stroke="#0d0f12" stroke-width="2"/>
        <path d="M${POOL.cx - POOL.rx - 18} ${POOL.cy} L${POOL.cx - POOL.rx - 18} ${POOL.cy + 30} A${POOL.rx + 18} ${POOL.ry + 16} 0 0 0 ${POOL.cx + POOL.rx + 18} ${POOL.cy + 30} L${POOL.cx + POOL.rx + 18} ${POOL.cy} Z" fill="#000" opacity="0.35"/>
        <ellipse cx="${POOL.cx}" cy="${POOL.cy}" rx="${POOL.rx + 18}" ry="${POOL.ry + 16}" fill="url(#sk_stone)" stroke="#0d0f12" stroke-width="2"/>
        <ellipse cx="${POOL.cx}" cy="${POOL.cy + 2}" rx="${POOL.rx}" ry="${POOL.ry}" fill="#0b0e13"/>
        ${fin
          ? `<ellipse data-fx="water" cx="${POOL.cx}" cy="${POOL.cy + 2}" rx="${POOL.rx - 4}" ry="${POOL.ry - 4}" fill="rgba(159,199,221,0.28)"/>`
          : `<path d="M${POOL.cx - 120} ${POOL.cy - 10} l40 14 l30 -8 l50 18 M${POOL.cx + 60} ${POOL.cy - 30} l28 20 l40 -4" fill="none" stroke="#2a2f38" stroke-width="2"/>`}
        ${v.map((open, i) => {
          const x = TAP_X[i], b = rimY(x);
          return `
          <rect x="${x - 9}" y="${b - 74}" width="18" height="74" rx="4" fill="url(#sk_brass)" stroke="#3a2a0c" stroke-width="2"/>
          <path d="M${x} ${b - 72} q0 -22 -24 -22 l0 10" fill="none" stroke="#b08a3e" stroke-width="7" stroke-linecap="round"/>
          <circle cx="${x}" cy="${b - 44}" r="14" fill="${open ? '#8fd0c0' : '#5a5468'}" stroke="#0a0810" stroke-width="2"/>
          <line x1="${x - 10}" y1="${b - 44}" x2="${x + 10}" y2="${b - 44}" stroke="#0a0810" stroke-width="3" transform="rotate(${open ? 90 : 0} ${x} ${b - 44})"/>
          <text x="${x}" y="${b - 104}" text-anchor="middle" direction="rtl" font-size="13" fill="${open ? '#8fd0c0' : '#9fa8bd'}" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">${open ? 'פתוח' : 'סגור'}</text>
          <rect x="${x - 44}" y="${b + 10}" width="88" height="24" rx="3" fill="url(#sk_brass)" stroke="#3a2a0c" stroke-width="1.5"/>
          <text x="${x}" y="${b + 27}" text-anchor="middle" direction="rtl" font-size="13" fill="#2a1d05" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">${beds[i]}</text>`;
        }).join('')}
      </g>

      <!-- פתק הגנן לצד השני בפנקס הכיס -->
      ${dock({ x: 1120, y: 180, w: 400, h: 150 }, `
        <text x="1320" y="214" text-anchor="middle" direction="rtl" font-size="16" fill="#4a3a22" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">פתק הגנן — ${otherSideName()}</text>
        <text x="1320" y="250" text-anchor="middle" direction="rtl" font-size="15" fill="#26221a" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">להשקות: ${note.water.join(' · ')}</text>
        <text x="1320" y="278" text-anchor="middle" direction="rtl" font-size="15" fill="#7a1f2b" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">לעולם לא: ${note.never.join(' · ')}</text>
        <text x="1320" y="310" text-anchor="middle" direction="rtl" font-size="13" fill="#6b5a3a" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">הקריאי לשותף</text>`, { kind: 'notebook', title: 'פנקס כיס' })}

      ${markHere ? `
      <g class="beckon">
        <polygon points="558,668 566,626 588,618 602,644 596,668" fill="rgba(201,204,214,0.18)" stroke="#c9ccd6" stroke-width="2.5"/>
        <text x="581" y="652" text-anchor="middle" font-size="16" fill="#dfe6f2" font-family="Consolas, monospace" font-weight="bold">6</text>
      </g>` : ''}

      ${sideTag()}
    </svg>`;
  },

  hotspots(state) {
    const spots = [];
    const role = getRole();

    spots.push({
      id: 'plaque', ...DOCK, label: `פתק הגנן עבור ${otherSideName()}`,
      onInteract(game) {
        const note = noteFor(role);
        const html = `<div class="cipher"><div class="cipher-title">פתק הגנן — ${otherSideName()}</div>
          <p style="text-align:center;font-size:18px;color:#f2ecdb;">${fmtNote(note)}</p></div>
          <div class="relay">הפתק הזה מיועד לערוגות של <strong>השותף</strong>, מאיה. על הברזים שלו יש תוויות צמחים שאינך רואה — הקריאי לו את הפתק; הוא יידע אילו ברזים לפתוח.</div>`;
        game.journal.add('note_tapplaque', { title: `פתק הגנן (${otherSideName()})`, category: 'note', html });
        game.dialog({ title: 'פתק הגנן', html });
      },
    });

    if (role === 'p2' && !state.journal.some(e => e.id === 'shard_s')) {
      spots.push({
        id: 'shard_s', ...SHARD, label: 'שבר מראה',
        onInteract(game) {
          game.journal.add('shard_s', { title: 'החממה — בעציץ השרך', category: 'sun', sun: { rays: 6, letter: 'S' } });
          game.say('נעוץ באדמת עציץ השרך: שבר מראה, ממוספר 6, האות S. האחרון בצד שלך, מאיה. נשמר.');
          game.refreshScene();
        },
      });
    }

    if (!done(state)) {
      spots.push({
        id: 'taps', ...TAPS, label: 'חמשת הברזים',
        onInteract(game) { openTaps(game); },
      });
    } else {
      spots.push({
        id: 'out', ...DOOR, label: 'הדלת המרוחקת',
        onInteract(game) {
          if (role === 'p2' && !game.journal.has('shard_s')) { game.say('השבר האחרון נמצא בעציץ השרך — קחי אותו לפני שתצאי.'); return; }
          game.completeRoom({ delay: 600 });
        },
      });
    }

    return spots;
  },

  hintContext() { return getRole(); },
  hints() {
    return [
      { text: 'כל ברז משקה את הערוגה של הצמח הרשום על תוויתו. אילו צמחים צריכים מים רשום בפתק הגנן — בצד של השותף.', cost: 60 },
      { text: 'בקשי מהשותף לקרוא לך את פתק הגנן. הרימי את הברזים של הצמחים הצמאים והורידי את השאר.', cost: 120 },
      { text: isWaking()
          ? 'ברזי עירות: OPEN, OPEN, SHUT, OPEN, SHUT (שרך, שושן, ורד זורמים).'
          : 'ברזי מראה: SHUT, OPEN, SHUT, OPEN, OPEN (סחלב, קיסוס, שרך זורמים).', cost: 240 },
    ];
  },
};

function openTaps(game) {
  const role = getRole();
  const target = MY_PATTERN[role];
  const v = [0, 1, 2, 3, 4].map(i => game.getFlag(`consv_v${i}`) ? true : false);

  game.openPuzzle({
    id: 'conservatory_taps',
    title: 'כוונון הברזים',
    render(body, api) {
      body.innerHTML = `
        <div class="puzzle-hero" style="background-image:url(art/pz-taps.webp)"></div>
        <p class="puzzle-desc">פתחי או סגרי כל אחד מחמשת הברזים לפי תבנית הבריכה שלך —
        שכתובה בפתק הגנן אצל השותף. לחצי על ברז כדי להפוך אותו.</p>
        <div class="puzzle-row" id="cv-taps" dir="ltr"></div>
        <div class="puzzle-row"><button class="btn btn-primary" id="cv-run">מילוי הבריכה</button></div>
        <div class="puzzle-feedback"></div>`;
      const row = body.querySelector('#cv-taps');
      const render = () => {
        row.innerHTML = '';
        v.forEach((open, i) => {
          const lever = document.createElement('div');
          lever.className = 'lever' + (open ? '' : ' down');
          lever.innerHTML = `<div class="lever-track"><div class="lever-knob"></div></div>
            <div class="lever-label">${i + 1}: ${open ? 'פתוח (OPEN)' : 'סגור (SHUT)'}</div>`;
          lever.addEventListener('click', () => { v[i] = !v[i]; game.setFlag(`consv_v${i}`, v[i]); game.playSfx('click'); render(); });
          row.appendChild(lever);
        });
      };
      render();
      body.querySelector('#cv-run').addEventListener('click', () => {
        if (v.every((o, i) => o === target[i])) {
          game.setFlag('conservatory_done');
          game.playSfx('solve');
          api.solved({ message: 'מים עולים בצינורות והבריכה מתמלאת למראה דוממת ומושלמת. הדלת המרוחקת נאנחת ונפתחת אל האולם החשוך האחרון, מאיה.' });
          game.refreshScene();
        } else {
          api.fail('הבריכה זורמת לא מאוזנת — ברז אחד שגוי. בדקי שוב את הפתק עם השותף.');
        }
      });
    },
  });
}
