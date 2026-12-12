// סצנה 4 — חדר הרשומות / מסד הנתונים (הסקה משותפת מחצאי מידע).
// ארבע כספות אישיות I–IV; אחת מחזיקה את מפתח הכספת האמיתי.
//   המבט הפיזי של היד פוסל את I ו-IV (קודחו והוחלפו בפיתיונות).
//   מסד הנתונים של העין פוסל את II ו-IV ("תכולה הועברה").
//   רק תיבה III שורדת את שתי הרשימות. שתיכן בוחרות ב-III.
// העין (P2) אוספת פין כספת c (מיקום 3, ספרה 9).

import { getRole, isHand, roleName } from '../role.js';
import { dock, DOCK } from '../../../shared/js/scenekit.js';
import { defs, backdrop, ambient, roleTag } from '../heistkit.js';

const SLUG = 'rec';
const BOXES = ['I', 'II', 'III', 'IV'];
const ANSWER = 'III';
const MY_OUT = {
  p1: { boxes: ['I', 'IV'], why: 'קדוחות ואטומות מחדש — פיתיונות' },
  p2: { boxes: ['II', 'IV'], why: 'מסומנות "תכולה הועברה"' },
};

function isSolved(state) { return !!state.flags.records_solved; }

export default {
  id: 'records',
  get title() { return `${roleName()} · חדר הרשומות`; },
  get intro() {
    return isHand()
      ? 'חדר הרשומות: ארבע כספות פיקדון, שאחת מהן מחזיקה את מפתח הכספת. את רואה אילו מהן קודחו וזויפו — אך לא אילו מהן פשוט ריקות. מסד הנתונים של השותף יודע את החצי הזה. פסלי את שלך, שמעי את שלו, ורק תיבה אחת נותרת, מאיה.'
      : 'מסד נתוני הפקדונות של הבניין פתוח על הקונסולה שלך. את רואה אילו תיבות רוקנו בשקט לפני שבועות — אך לא אילו מהן חובלו פיזית. היד רואה את החצי הזה. הצליבו רשימות; תיבה אחת שורדת, מאיה.';
  },

  scene(state) {
    const done = isSolved(state);
    const pinHere = getRole() === 'p2' && !state.journal.some(e => e.id === 'pin_c');
    const out = MY_OUT[getRole()].boxes;

    return `
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>${defs(SLUG)}</defs>
      ${backdrop(SLUG)}

      <!-- ארבע הכספות -->
      <g font-family="Consolas, monospace" text-anchor="middle">
        ${BOXES.map((b, i) => {
          const x = 470 + i * 200, y = 560;
          const ruled = out.includes(b);
          const chosen = done && b === ANSWER;
          const col = chosen ? '#8fe0a0' : ruled ? '#ff6b6b' : (isHand() ? '#c9a227' : '#7cffb2');
          return `<g>
            <rect x="${x - 70}" y="${y}" width="140" height="150" rx="8" fill="#0b141c" stroke="${col}" stroke-width="3" opacity="${ruled ? 0.5 : 1}"/>
            <circle cx="${x}" cy="${y + 60}" r="12" fill="none" stroke="${col}" stroke-width="3"/>
            <text x="${x}" y="${y + 118}" font-size="26" fill="${col}">${b}</text>
            ${ruled ? `<line x1="${x - 70}" y1="${y}" x2="${x + 70}" y2="${y + 150}" stroke="#ff6b6b" stroke-width="3" opacity="0.7"/>` : ''}
            ${chosen ? `<text x="${x}" y="${y - 14}" direction="rtl" font-size="14" fill="#8fe0a0" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">מפתח</text>` : ''}
          </g>`;
        }).join('')}
      </g>

      <!-- הפסילות של השחקנית הזו -->
      ${dock({ x: 1080, y: 160, w: 440, h: 150 }, `
        <text x="1300" y="200" text-anchor="middle" direction="rtl" font-size="15" fill="${isHand() ? '#8aa0b4' : '#4f9c78'}" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">${isHand() ? 'בעיניים שלך — נפסלו' : 'במסד הנתונים — נפסלו'}</text>
        <text x="1300" y="252" text-anchor="middle" font-size="26" fill="#ff8f8f" font-family="Consolas, monospace" letter-spacing="4">${out.join('  &  ')}</text>
        <text x="1300" y="288" text-anchor="middle" direction="rtl" font-size="13" fill="#7f8a99" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">${MY_OUT[getRole()].why} · ספרי לשותף</text>`, { kind: isHand() ? 'tablet' : 'radio', title: isHand() ? 'אוזנייה' : 'קונסולת המסחרית' })}

      ${done ? `<text x="800" y="800" text-anchor="middle" direction="rtl" font-size="18" fill="#8fe0a0" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">תיבה III — מפתח הכספת בידך</text>` : ''}

      ${pinHere ? `
      <g class="beckon">
        <rect x="1050" y="600" width="40" height="60" rx="6" fill="rgba(87,214,230,0.08)" stroke="#57d6e6" stroke-width="3"/>
        <text x="1070" y="638" text-anchor="middle" font-size="20" fill="#7cffb2" font-family="Consolas, monospace" font-weight="bold">3</text>
      </g>` : ''}

      ${roleTag()}
      ${ambient(SLUG)}
    </svg>`;
  },

  hotspots(state) {
    const spots = [];
    const done = isSolved(state);

    spots.push({
      id: 'mine', ...DOCK, label: isHand() ? 'מה שאת רואה' : 'דגלי מסד הנתונים',
      onInteract(game) {
        const o = MY_OUT[getRole()];
        const html = `<div class="console-card"><div class="console-title">${isHand() ? 'תיבות שאת פוסלת' : 'תיבות שמסד הנתונים פוסל'}</div>
          <p dir="ltr" style="text-align:center;font-size:22px;color:#ff8f8f;letter-spacing:4px;">${o.boxes.join('  &nbsp; ')}</p>
          <p style="text-align:center;">${o.why}</p></div>
          <div class="relay">את יכולה לפסול רק את אלה. הקריאי אותן לשותף ושאלי אילו תיבות <strong>הוא</strong> פוסל. התיבה שאף אחת מכן לא נוקבת בה היא הנכונה.</div>`;
        game.journal.add('note_rec4', { title: isHand() ? 'תיבות שנפסלו (פיזית)' : 'תיבות שנפסלו (מסד)', category: 'note', html });
        game.dialog({ title: 'החצי שלך', html });
      },
    });

    if (getRole() === 'p2') {
      spots.push({
        id: 'client4', x: 340, y: 160, w: 300, h: 120, label: 'ערוץ הלקוח',
        onInteract(game) {
          const html = `<div class="client-feed">תיבה III. קחי את המפתח. השאירי את הספר — אל תיגעי בספר החשבונות.</div>
            <div class="dossier"><div class="dossier-title">ההערה שלך</div><p>הלקוח כבר יודע שזו תיבה III. ולמה להשאיר את הספר — הרישום היחיד של מי באמת הבעלים של הזמיר? מה יש שם שהוא לא רוצה שייצא החוצה?</p></div>`;
          game.journal.add('note_client4', { title: 'לקוח — להשאיר את הספר', category: 'note', html });
          game.dialog({ title: 'הלקוח מאותת', html });
        },
      });
    } else {
      spots.push({
        id: 'ledger', x: 340, y: 160, w: 300, h: 120, label: 'ספר חשבונות כבד',
        onInteract(game) { game.say('ספר מקור ובעלות ישן, כבול בשרשרת לשולחן. שמות, תאריכים, מכירות — למי באמת שייך כל פריט בבניין הזה. שווה קריאה. אולי אפילו לקחת.'); },
      });
    }

    if (!done) {
      spots.push({
        id: 'boxes', x: 400, y: 540, w: 800, h: 190, label: 'ארבע התיבות',
        onInteract(game) { openBoxes(game); },
      });
    } else {
      spots.push({
        id: 'onward', x: 400, y: 540, w: 800, h: 190, label: isHand() ? 'הלאה עם המפתח' : 'הלאה אל אולם השעונים',
        onInteract(game) {
          if (getRole() === 'p2' && !game.journal.has('pin_c')) { game.say('יש פין כספת בשורת הרשומות — שלפי אותו לפני שתמשיכי.'); return; }
          game.completeRoom({ delay: 600 });
        },
      });
    }

    if (getRole() === 'p2' && !state.journal.some(e => e.id === 'pin_c')) {
      spots.push({
        id: 'pin_c', x: 1040, y: 590, w: 70, h: 90, label: 'פין ברשומות',
        onInteract(game) {
          game.journal.add('pin_c', { title: 'שורת רשומות מפוענחת', category: 'sun', sun: { rays: 3, letter: '9' } });
          game.say('שורת רשומות מפוענחת פולטת יותר מדגלי תיבות: מיקום 3, ספרה 9 — פין כספת. נרשם.');
          game.refreshScene();
        },
      });
    }

    return spots;
  },

  hintContext() { return getRole(); },
  hints() {
    return [
      { text: 'את יכולה לפסול רק מחצית מהתיבות. השותף פוסל מחצית אחרת. התיבה שאף אחת מכן לא פוסלת מכילה את המפתח.', cost: 60 },
      { text: isHand() ? 'את רואה אילו קודחו (I ו-IV). שאלי את השותף אילו מסד הנתונים מסמן כ"הועברו".' : 'את קוראת אילו "הועברו" (II ו-IV). שאלי את השותף אילו קודחו כפיתיונות.', cost: 120 },
      { text: 'תיבה III — היחידה שלא מופיעה באף אחת משתי הרשימות.', cost: 240 },
    ];
  },
};

function openBoxes(game) {
  let picked = null;
  game.openPuzzle({
    id: 'records_boxes',
    title: 'איזו תיבה מחזיקה את המפתח?',
    render(body, api) {
      body.innerHTML = `
        <div class="puzzle-hero pz-deposit"></div>
        <p class="puzzle-desc">הצליבי את התיבות שפסלת עם אלה שהשותף פסל. בחרי את התיבה האחת
        שאף אחת מכן לא פסלה, ופתחי אותה.</p>
        <div class="puzzle-row" id="rec-opts" dir="ltr"></div>
        <div class="puzzle-row"><button class="btn btn-primary" id="rec-go">פתיחת התיבה</button></div>
        <div class="puzzle-feedback"></div>`;
      const row = body.querySelector('#rec-opts');
      BOXES.forEach(b => {
        const btn = document.createElement('button');
        btn.className = 'btn btn-ghost';
        btn.style.minWidth = '64px';
        btn.textContent = b;
        btn.addEventListener('click', () => {
          picked = b;
          row.querySelectorAll('.btn').forEach(x => x.classList.remove('btn-primary'));
          btn.classList.add('btn-primary');
          game.playSfx('click');
        });
        row.appendChild(btn);
      });
      body.querySelector('#rec-go').addEventListener('click', () => {
        if (picked === ANSWER) {
          game.setFlag('records_solved');
          game.playSfx('unlock');
          api.solved({ message: isHand()
            ? 'תיבה III נפתחת על מפתח הכספת, קר ומשונן. הפיתיונות נשארים נעולים מאחורייך, מאיה.'
            : 'מסד הנתונים מאשר את תיבה III בזמן שאת צופה ביד פורצת אותה — התיבה היחידה שלא נפסלה. המפתח במשחק.' });
          game.refreshScene();
        } else if (picked) {
          api.fail(`תיבה ${picked} נמצאת ברשימת הפסילות של אחד מכם. בדקו שוב את שני החצאים.`);
        } else {
          api.fail('בחרי תיבה תחילה.');
        }
      });
    },
  });
}
