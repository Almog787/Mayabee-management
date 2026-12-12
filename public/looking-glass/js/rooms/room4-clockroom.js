// סצנה 4 — חדר השעונים (מספר הפוך; המראה מריצה אותו לאחור).
// השעון שלך מציג את הקוד של השותף, הפוך. את מקריאה לו; הוא הופך.
//   שעון עירות מציג 4608 -> מראה הופכת -> 8064  (מראה מזינה)
//   שעון מראה  מציג 1725 -> עירות הופכת -> 5271  (עירות מזינה)
// מראה (P2) מוצאת שבר מראה L (4).

import { getRole, isWaking, sideName } from '../role.js';
import { defs, backdrop, sideTag, sconce, tint } from '../glasskit.js';
import { panel } from '../../../shared/js/scenekit.js';

const SLUG = 'clock';
const SHOWN = { p1: '4608', p2: '1725' };     // קריאת השעון הזה = התשובה של השותף, הפוכה
const MY_ANSWER = { p1: '5271', p2: '8064' };  // הקוד של הצד הזה

const DIAL = { cx: 912, cy: 138 };
const FACE = { x: 850, y: 78, w: 124, h: 150 };
const CASE = { x: 882, y: 269, w: 113, h: 400 };
const SETPLATE = { x: 886, y: 300, w: 104, h: 80 };
const SET_SPOT = { x: 882, y: 269, w: 113, h: 250 };
const SHARD = { x: 905, y: 545, w: 95, h: 100 };

function done(state) { return !!state.flags.clockroom_done; }

export default {
  id: 'clockroom',
  lintStates: [{ label: 'נפתרה', flags: { clockroom_done: true } }],
  get title() { return `${sideName()} · חדר השעונים`; },
  get intro() {
    return 'חדר ארוך מלא בשעונים, כולם נעצרו בשעות שגויות ושונות. שעון אורלוגין גבוה אחד עדיין מאיר מספר על פניו — אבל זהו בית המראה, והמראה מריצה מספרים לאחור. הקריאי את שלך לשותף; הוא חייב להפוך אותו. וכך גם את, עם שלו, מאיה.';
  },

  scene(state) {
    const t = tint();
    const fin = done(state);
    const markHere = getRole() === 'p2' && !state.journal.some(e => e.id === 'shard_l');
    const shown = SHOWN[getRole()];
    return `
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>${defs(SLUG)}</defs>
      ${backdrop(SLUG)}
      ${sconce(SLUG, 750, 300)}

      <!-- חלון מואר על לוח השעון הגבוה המציג את המספר -->
      <g data-mount="inset">
        <ellipse data-fx="light" cx="${DIAL.cx}" cy="${DIAL.cy + 20}" rx="56" ry="30" fill="${isWaking() ? 'rgba(255,207,138,0.16)' : 'rgba(201,204,214,0.14)'}" class="glow"/>
        <rect x="${DIAL.cx - 52}" y="${DIAL.cy + 4}" width="104" height="36" rx="5" fill="#0c0906" stroke="${t.accentDim}" stroke-width="2"/>
        <text x="${DIAL.cx}" y="${DIAL.cy + 31}" text-anchor="middle" font-size="26" fill="${t.accent}" font-family="Consolas, monospace" letter-spacing="3">${shown}</text>
      </g>

      ${fin ? `
      <!-- דלת ארון השעון נפתחת החוצה -->
      <g data-mount="wall">
        <rect x="${CASE.x}" y="${CASE.y}" width="${CASE.w}" height="${CASE.h}" fill="#040306"/>
        <rect data-fx="light" x="${CASE.x + 8}" y="${CASE.y + 8}" width="${CASE.w - 16}" height="${CASE.h - 16}" fill="${isWaking() ? 'rgba(255,207,138,0.07)' : 'rgba(159,168,189,0.09)'}"/>
        <path d="M${CASE.x + CASE.w} ${CASE.y} L${CASE.x + CASE.w + 44} ${CASE.y - 14} L${CASE.x + CASE.w + 44} ${CASE.y + CASE.h + 16} L${CASE.x + CASE.w} ${CASE.y + CASE.h} Z" fill="url(#sk_darkwood)" stroke="#0b0703" stroke-width="3"/>
      </g>` : panel({ ...SETPLATE, material: 'brass', mount: 'bolts', rx: 4, body: `
        <text x="${SETPLATE.x + SETPLATE.w / 2}" y="${SETPLATE.y + 24}" text-anchor="middle" direction="rtl" font-size="13" fill="#2a1d05" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">כווני שעה</text>
        <text x="${SETPLATE.x + SETPLATE.w / 2}" y="${SETPLATE.y + 60}" text-anchor="middle" font-size="22" fill="#2a1d05" font-family="Consolas, monospace" letter-spacing="3">${state.flags.clockroom_set || '____'}</text>` })}

      ${markHere ? `
      <g class="beckon">
        <polygon points="952,622 958,572 978,564 990,590 984,624" fill="rgba(201,204,214,0.14)" stroke="#c9ccd6" stroke-width="2.5"/>
        <text x="972" y="604" text-anchor="middle" font-size="16" fill="#dfe6f2" font-family="Consolas, monospace" font-weight="bold">4</text>
      </g>` : ''}

      ${sideTag(560)}
    </svg>`;
  },

  hotspots(state) {
    const spots = [];
    const role = getRole();

    spots.push({
      id: 'face', ...FACE, label: 'פני השעון הזוהרים',
      onInteract(game) {
        const shown = SHOWN[role];
        const html = `<div class="cipher"><div class="cipher-title">פני השעון</div>
          <p dir="ltr" style="text-align:center;font-size:40px;letter-spacing:8px;color:#f2ecdb;">${shown}</p></div>
          <div class="relay">המראה מציגה זאת <strong>הפוך</strong>. זהו המספר של השותף — הקריאי לו את ארבע הספרות בדיוק כפי שהן מוצגות; הוא יהפוך אותן.</div>`;
        game.journal.add('note_clockface', { title: 'פני השעון (הפוך)', category: 'note', html });
        game.dialog({ title: 'פני השעון', html });
      },
    });

    if (role === 'p2' && !state.journal.some(e => e.id === 'shard_l')) {
      spots.push({
        id: 'shard_l', ...SHARD, label: 'שבר מראה',
        onInteract(game) {
          game.journal.add('shard_l', { title: 'חדר השעונים — מאחורי המטוטלת', category: 'sun', sun: { rays: 4, letter: 'L' } });
          game.say('תקוע מאחורי מטוטלת דוממת: שבר מראה, ממוספר 4, האות L. נשמר.');
          game.refreshScene();
        },
      });
    }

    if (!done(state)) {
      spots.push({
        id: 'set', ...SET_SPOT, label: 'כווני את השעה',
        onInteract(game) { openClock(game); },
      });
    } else {
      spots.push({
        id: 'out', ...SET_SPOT, label: 'מעבר ארון השעון',
        onInteract(game) {
          if (role === 'p2' && !game.journal.has('shard_l')) { game.say('יש שבר מראה מאחורי המטוטלת — קחי אותו לפני שתצאי.'); return; }
          game.completeRoom({ delay: 600 });
        },
      });
    }

    return spots;
  },

  hintContext() { return getRole(); },
  hints() {
    return [
      { text: 'המספר שעל השעון שלך הוא של השותף, והמראה מציגה אותו הפוך. הקריאי לו את שלך; בקשי את שלו והפכי את סדר הספרות.', cost: 60 },
      { text: 'פני השעון שלך מציגים ארבע ספרות, הפוך, עבור השותף. כשהוא מקריא לך את שלו, כתבי את הספרות בסדר הפוך.', cost: 120 },
      { text: isWaking() ? 'השעה שלך היא 5271 (שעון המראה מציג 1725 — בהיפוך).' : 'השעה שלך היא 8064 (שעון העירות מציג 4608 — בהיפוך).', cost: 240 },
    ];
  },
};

function openClock(game) {
  const answer = MY_ANSWER[getRole()];
  game.openPuzzle({
    id: 'clockroom_set',
    title: 'כוונון השעה',
    render(body, api) {
      body.innerHTML = `
        <div class="puzzle-hero" style="background-image:url(art/pz-clock.webp)"></div>
        <p class="puzzle-desc">המספר שלך נמצא על פני השעון של השותף — אבל המראה מציגה אותו הפוך,
        אז הפכי את מה שהוא מקריא לך. הזיני את ארבע הספרות.</p>
        <div class="puzzle-row">
          <input class="puzzle-input" id="ck-num" dir="ltr" maxlength="4" inputmode="numeric" autocomplete="off"
            placeholder="4 ספרות" style="letter-spacing:10px;text-align:center;width:180px;" />
        </div>
        <div class="puzzle-row"><button class="btn btn-primary" id="ck-try">השמעת הצלצול</button></div>
        <div class="puzzle-feedback"></div>`;
      const input = body.querySelector('#ck-num');
      const submit = () => {
        const v = (input.value || '').trim();
        game.setFlag('clockroom_set', v.padEnd(4, '_').slice(0, 4));
        if (v === answer) {
          game.setFlag('clockroom_done');
          game.playSfx('unlock');
          api.solved({ message: 'השעון נרעד, מצלצל שעה בלתי אפשרית, והארון כולו נפתח הצידה כמו דלת, מאיה.' });
          game.refreshScene();
        } else {
          api.fail('השעון מסרב לצלצל. קראי שוב את השעון של השותף — וזכרי להפוך את הספרות.');
          game.refreshScene();
        }
      };
      body.querySelector('#ck-try').addEventListener('click', submit);
      input.addEventListener('keydown', (e) => { if (e.key === 'Enter') submit(); });
    },
  });
}
