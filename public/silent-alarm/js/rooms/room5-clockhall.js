// סצנה 5 — אולם השעונים / האוטומטים (כלל מפוצל + חשבון ערכים).
// המספרים שלך על המסך שלך; הכלל עבורם על הלוחית של השותף.
//   מחווני היד 7 ו-1; לוחית העין אומרת הפרש (DIFFERENCE) -> היד קובעת 6
//   קריאות העין 3 ו-4; לוחית היד אומרת סכום (SUM)        -> העין קובעת 7
// היד (P1) אוספת פין כספת f (מיקום 6, ספרה 6).

import { getRole, isHand, roleName } from '../role.js';
import { dock, DOCK } from '../../../shared/js/scenekit.js';
import { defs, backdrop, ambient, roleTag } from '../heistkit.js';

const SLUG = 'clk';
const MY_NUMBERS = { p1: [7, 1], p2: [3, 4] };
const MY_ANSWER = { p1: 6, p2: 7 };
const RELAY_RULE = { p1: 'סכום (SUM)', p2: 'הפרש (DIFFERENCE)' };

function isSolved(state) { return !!state.flags.clockhall_solved; }

export default {
  id: 'clockhall',
  get title() { return `${roleName()} · אולם השעונים`; },
  get intro() {
    return isHand()
      ? 'אולם השעונים, שבו האוטומט התאום של הזמיר מניע מנעול מטוטלת גדול. שני מחוונים נותנים לך שני מספרים — אבל לא מה לעשות איתם. הכלל חרוט על לוחית שהשותף מחזיק. הקריאי לו את שלך; בצעי את מה שהוא מקריא לך, מאיה.'
      : 'על הקונסולה, מנעול המטוטלת מוצג כמרסן שעלייך לכוון. שתי קריאות נותנות לך שני מספרים; הכלל שהופך אותם לכוונון נמצא על לוחית שרק היד רואה. החליפו: המספרים שלך תמורת הכלל שלו, המספרים שלו תמורת הכלל שלך, מאיה.';
  },

  scene(state) {
    const done = isSolved(state);
    const pinHere = isHand() && !state.journal.some(e => e.id === 'pin_f');
    const nums = MY_NUMBERS[getRole()];
    const relayRule = RELAY_RULE[getRole()];
    const val = state.flags.clockhall_val ?? 0;

    return `
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>${defs(SLUG)}
        <style>@keyframes ${SLUG}_sw{0%,100%{transform:rotate(-9deg)}50%{transform:rotate(9deg)}} .${SLUG}_pend{transform-origin:800px 210px;animation:${SLUG}_sw 2.6s ease-in-out infinite;}</style>
      </defs>
      ${backdrop(SLUG)}

      <!-- המטוטלת (היד) / מחוון מרסן מסוגנן (העין) -->
      <g class="${done ? '' : SLUG + '_pend'}">
        <line x1="800" y1="210" x2="800" y2="470" stroke="#5c6b52" stroke-width="6"/>
        <circle cx="800" cy="500" r="34" fill="${isHand() ? '#2b3d48' : '#0b1a13'}" stroke="${isHand() ? '#c9a227' : '#7cffb2'}" stroke-width="4"/>
      </g>
      <circle cx="800" cy="210" r="10" fill="#8a7f6a"/>

      <!-- שני המספרים שלך -->
      <g font-family="Consolas, monospace" text-anchor="middle">
        ${nums.map((n, i) => `
          <circle cx="${540 + i * 130}" cy="600" r="48" fill="#0b141c" stroke="#57d6e6" stroke-width="3"/>
          <text x="${540 + i * 130}" y="612" font-size="34" fill="#eafff2">${n}</text>
          <text x="${540 + i * 130}" y="672" direction="rtl" font-size="13" fill="#7f8a99" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">${isHand() ? 'מחוון' : 'קריאה'} ${i + 1}</text>`).join('')}
      </g>

      <!-- הלוחית שבידייך: הכלל למספרי השותף -->
      ${dock({ x: 1100, y: 170, w: 420, h: 140 }, `
        <text x="1310" y="212" text-anchor="middle" direction="rtl" font-size="15" fill="${isHand() ? '#8aa0b4' : '#4f9c78'}" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">לוחית חרוטה</text>
        <text x="1310" y="262" text-anchor="middle" direction="rtl" font-size="24" fill="#e8e2d4" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">קבעי את ה${relayRule}</text>
        <text x="1310" y="294" text-anchor="middle" direction="rtl" font-size="13" fill="#7f8a99" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">כלל למספרי השותף · הקריאי לו</text>`, { kind: isHand() ? 'tablet' : 'radio', title: isHand() ? 'אוזנייה' : 'קונסולת המסחרית' })}

      <!-- חוגת הכוונון -->
      <g font-family="Consolas, monospace" text-anchor="middle">
        <rect x="720" y="700" width="160" height="90" rx="10" fill="#0b141c" stroke="#c9a227" stroke-width="3"/>
        <text x="800" y="730" direction="rtl" font-size="13" fill="#7f8a99" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">${isHand() ? 'ספירת מטוטלת' : 'ערך מרסן'}</text>
        <text x="800" y="772" font-size="34" fill="#e8c85a">${val}</text>
      </g>

      ${done ? `<text x="800" y="840" text-anchor="middle" direction="rtl" font-size="18" fill="#8fe0a0" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">${isHand() ? 'המטוטלת נעצרת — המנעול נכנע' : 'המרסן מחזיק — המנעול מדווח פתוח'}</text>` : ''}

      ${pinHere ? `
      <g class="beckon">
        <rect x="1050" y="590" width="40" height="60" rx="6" fill="rgba(87,214,230,0.08)" stroke="#57d6e6" stroke-width="3"/>
        <text x="1070" y="628" text-anchor="middle" font-size="20" fill="#7cffb2" font-family="Consolas, monospace" font-weight="bold">6</text>
      </g>` : ''}

      ${roleTag()}
      ${ambient(SLUG)}
    </svg>`;
  },

  hotspots(state) {
    const spots = [];
    const done = isSolved(state);

    spots.push({
      id: 'nums', x: 480, y: 550, w: 320, h: 150, label: isHand() ? 'שני המחוונים שלך' : 'שתי הקריאות שלך',
      onInteract(game) {
        const nums = MY_NUMBERS[getRole()];
        const html = `<div class="console-card"><div class="console-title">${isHand() ? 'מחוונים' : 'קריאות'}</div>
          <p dir="ltr" style="text-align:center;font-size:30px;color:#eafff2;letter-spacing:8px;">${nums.join(' &nbsp; ')}</p></div>
          <div class="relay">אלה המספרים שלך — אבל לא מה לעשות איתם. שאלי את השותף מה הלוחית שלו אומרת לבצע; הלוחית שאצלך היא למספרים <strong>שלו</strong>.</div>`;
        game.journal.add('note_nums5', { title: isHand() ? 'מחווני אולם השעונים' : 'קריאות המרסן', category: 'note', html });
        game.dialog({ title: 'המספרים שלך', html });
      },
    });

    spots.push({
      id: 'plate', ...DOCK, label: 'הלוחית החרוטה',
      onInteract(game) {
        const rule = RELAY_RULE[getRole()];
        const html = `<div class="dossier"><div class="dossier-title">לוחית חרוטה</div>
          <p style="text-align:center;font-size:22px;">"קבעי את ה<strong>${rule}</strong>."</p></div>
          <div class="relay">הכלל הזה מיועד לשני המספרים של <strong>השותף</strong>, לא לשלך. הקריאי לו אותו; שאלי אותו מה הלוחית שלו אומרת לשלך.</div>`;
        game.journal.add('note_plate5', { title: `לוחית חרוטה — ${rule}`, category: 'note', html });
        game.dialog({ title: 'הלוחית', html });
      },
    });

    spots.push({
      id: 'automaton', x: 720, y: 300, w: 160, h: 200, label: isHand() ? 'האוטומט התאום' : 'שידור המטוטלת',
      onInteract(game) {
        const html = `<div class="dossier"><div class="dossier-title">לוחית השען — הציפור התאומה</div>
          <p>"שני מחוגים, שעה אחת. מנעול שנבנה לזוג, כך שאדם אחד לעולם לא ייקח אותו לבדו."</p></div>
          <div class="relay">היוצר בנה זאת לשניים. כך גם הכספת שלמטה. זכרי את זה, מאיה.</div>`;
        game.journal.add('note_maker5', { title: 'לוחית השען', category: 'note', html });
        game.dialog({ title: 'האוטומט', html });
      },
    });

    if (isHand() && !state.journal.some(e => e.id === 'pin_f')) {
      spots.push({
        id: 'pin_f', x: 1040, y: 580, w: 70, h: 90, label: 'פין במשקולת המטוטלת',
        onInteract(game) {
          game.journal.add('pin_f', { title: 'יצוק בתוך משקולת המטוטלת', category: 'sun', sun: { rays: 6, letter: '6' } });
          game.say('יצוק ישירות לתוך הפליז של משקולת המטוטלת: מיקום 6, ספרה 6 — פין כספת. זהו השלישי שלך. השותף מחזיק בשלושת האחרים.');
          game.refreshScene();
        },
      });
    }

    if (!done) {
      spots.push({
        id: 'dial', x: 700, y: 690, w: 200, h: 110, label: isHand() ? 'כוונון ספירת המטוטלת' : 'כוונון ערך המרסן',
        onInteract(game) { openValue(game); },
      });
    } else {
      spots.push({
        id: 'onward', x: 700, y: 690, w: 200, h: 110, label: 'הלאה, עמוק יותר',
        onInteract(game) {
          if (isHand() && !game.journal.has('pin_f')) { game.say('יש פין כספת יצוק במשקולת המטוטלת — קחי אותו לפני שתמשיכי.'); return; }
          game.completeRoom({ delay: 600 });
        },
      });
    }

    return spots;
  },

  hintContext() { return getRole(); },
  hints() {
    return [
      { text: 'המחוונים שלך נותנים את המספרים; הלוחית של השותף נותנת את הכלל עבורם. והלוחית שבידייך היא הכלל למספרים שלו. החליפו.', cost: 60 },
      { text: isHand() ? 'הלוחית שלך מחזיקה את כלל העין; המחוונים שלך את מספרי היד — החליפו והפעילו את מה שהוא מקריא לך.' : 'הלוחית שלך מחזיקה את כלל היד; הקריאות שלך את מספרי העין — החליפו והפעילו את שלו.', cost: 120 },
      { text: isHand() ? 'כווני 6 (7 − 1).' : 'כווני 7 (3 + 4).', cost: 240 },
    ];
  },
};

function openValue(game) {
  const target = MY_ANSWER[getRole()];
  let val = game.getFlag('clockhall_val') ?? 0;

  game.openPuzzle({
    id: 'clockhall_value',
    title: isHand() ? 'מנעול המטוטלת' : 'המרסן',
    render(body, api) {
      body.innerHTML = `
        <div class="puzzle-hero pz-clockdial"></div>
        <p class="puzzle-desc">כווני את החוגה (0–12). שני המספרים שלך על המסך; הכלל
        עבורם נמצא על הלוחית של השותף. שאלי אותו ואז כווני את התוצאה.</p>
        <div class="puzzle-row"><div class="dial">
          <button class="dial-btn" data-d="1" aria-label="מעלה">&#9650;</button>
          <div class="dial-face" id="clk-face">${val}</div>
          <button class="dial-btn" data-d="-1" aria-label="מטה">&#9660;</button>
        </div></div>
        <div class="puzzle-row"><button class="btn btn-primary" id="clk-go">${isHand() ? 'עצירת המטוטלת' : 'החזקת המרסן'}</button></div>
        <div class="puzzle-feedback"></div>`;
      const face = body.querySelector('#clk-face');
      body.querySelectorAll('.dial-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          val = (val + Number(btn.dataset.d) + 13) % 13;
          face.textContent = String(val);
          face.classList.remove('tick'); void face.offsetWidth; face.classList.add('tick');
          game.playSfx('click');
          game.setFlag('clockhall_val', val);
        });
      });
      body.querySelector('#clk-go').addEventListener('click', () => {
        if (val === target) {
          game.setFlag('clockhall_solved');
          game.playBell(523);
          api.solved({ message: isHand()
            ? 'המטוטלת מאטה, ומאטה, ונעצרת דום על הפעימה — ואי שם בקיר מנעול נפתח בצלצול, מאיה.'
            : 'המרסן נתפס והמטוטלת נרשמת דוממת על הקונסולה; המנעול נפתח בצלצול נקי ויחיד, מאיה.' });
          game.refreshScene();
        } else {
          api.fail('המנעול לא נכנע — זו אינה ההגדרה. בדקי שוב את המספרים שלך מול הכלל של השותף.');
        }
      });
    },
  });
}
