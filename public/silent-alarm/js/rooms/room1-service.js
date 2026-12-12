// סצנה 1 — דלת השירות / המסחרית (היכרות · הצלבת קוד).
// הקוד של כל צד מוצג על המסך של הצד השני.
//   מקשי הדלת של היד   = 5-1-9-3  (מוצג בשרטוט של העין / P2)
//   קוד הקישור של העין  = 8-2-6-0  (מוצג בתיבת הסמטה של היד / P1)
// היד (P1) אוספת גם פין כספת b (מיקום 2, ספרה 2).

import { getRole, isHand, roleName } from '../role.js';
import { dock, DOCK } from '../../../shared/js/scenekit.js';
import { defs, backdrop, ambient, roleTag } from '../heistkit.js';

const SLUG = 'svc';
// הקוד המוצג על המסך הזה (מה שהשחקנית הזו מקריאה לשותף).
const RELAY = { p1: '8 · 2 · 6 · 0', p2: '5 · 1 · 9 · 3' };
// הפתרון של הצד הזה (אף פעם לא מוצג על המסך הזה).
const MY_CODE = { p1: [5, 1, 9, 3], p2: [8, 2, 6, 0] };

function isOpen(state) { return !!state.flags.service_open; }

export default {
  id: 'service',
  get title() { return `${roleName()} · דלת השירות`; },
  get intro() {
    return isHand()
      ? 'דלת השירות באחורי מוזיאון לארקספור, ומקלדת ארבע ספרות מפרידה בינך לבין הזמיר. הקוד אינו מופיע כאן בחוץ בגשם — אבל השותף שלך מביט ישירות עליו בשרטוט שלו. הקריאי לו מה שכתוב על תיבת הסמטה, והזיני את מה שהוא מקריא לך, מאיה.'
      : 'גשם על השמשה הקדמית, הקונסולה חשוכה, כל הבניין משתקף על קיר של זכוכית ירוקה. שידור המצלמות מת עד שתזיני את קוד הקישור — והוא לא מופיע באף מסך שלך. הוא משובל על תיבה בסמטה, במקום שבו רק היד יכולה לראות אותו. החליפו נתונים, מאיה.';
  },

  scene(state) {
    const open = isOpen(state);
    const pinHere = isHand() && !state.journal.some(e => e.id === 'pin_b');
    const relay = RELAY[getRole()];

    return `
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>${defs(SLUG)}</defs>
      ${backdrop(SLUG)}

      <!-- פאנל התמסורת: מציג את הקוד של הצד השני -->
      ${dock({ x: 600, y: 150, w: 400, h: 180 }, `
        <text x="800" y="196" text-anchor="middle" direction="rtl" font-size="18" fill="${isHand() ? '#8aa0b4' : '#4f9c78'}"
          font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">${isHand() ? 'תיבת סמטה — קישור שידור' : 'שרטוט דלת — מקלדת שירות'}</text>
        <text x="800" y="268" text-anchor="middle" font-size="48" fill="${isHand() ? '#7cffb2' : '#e8c85a'}"
          font-family="Consolas, monospace" letter-spacing="8">${relay}</text>
        <text x="800" y="308" text-anchor="middle" direction="rtl" font-size="14" fill="#7f8a99"
          font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">הקריאי לשותף</text>`, { kind: isHand() ? 'tablet' : 'radio', title: isHand() ? 'אוזנייה' : 'קונסולת המסחרית' })}

      ${isHand() ? `
      <!-- דלת השירות עם מקלדת 4 ספרות -->
      <g>
        <rect x="1120" y="360" width="300" height="470" rx="6" fill="${open ? '#04120c' : '#141c26'}" stroke="#0e1319" stroke-width="8"/>
        ${open
          ? `<text x="1270" y="600" text-anchor="middle" direction="rtl" font-size="20" fill="#8fe0a0" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">הדלת עומדת פתוחה</text>
             <rect x="1250" y="420" width="40" height="360" fill="#04120c"/>`
          : `<g font-family="Consolas, monospace" text-anchor="middle">
               <rect x="1170" y="470" width="200" height="150" rx="10" fill="#0b141c" stroke="#57d6e6" stroke-width="3"/>
               ${[0, 1, 2, 3].map(i => `
                 <circle cx="${1200 + i * 47}" cy="545" r="20" fill="#141c26" stroke="#57d6e6" stroke-width="2"/>
                 <text x="${1200 + i * 47}" y="552" font-size="20" fill="#7cffb2">${state.flags[`service_d${i}`] ?? 0}</text>`).join('')}
               <text x="1270" y="450" direction="rtl" font-size="14" fill="#7f8a99" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">מקלדת שירות</text>
             </g>`}
      </g>` : `
      <!-- קונסולת הקישור במסחרית -->
      <g>
        <rect x="1120" y="540" width="360" height="250" rx="10" fill="#06110b" stroke="#123324" stroke-width="4"/>
        <text x="1300" y="580" text-anchor="middle" direction="rtl" font-size="15" fill="#4f9c78" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">קישור שידור</text>
        ${open
          ? `<text x="1300" y="680" text-anchor="middle" direction="rtl" font-size="20" fill="#8fe0a0" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">השידור חי — מצלמות פעילות</text>`
          : `<g font-family="Consolas, monospace" text-anchor="middle">
               ${[0, 1, 2, 3].map(i => `
                 <rect x="${1160 + i * 78}" y="620" width="60" height="72" rx="6" fill="#0b1a13" stroke="#7cffb2" stroke-width="2"/>
                 <text x="${1190 + i * 78}" y="668" font-size="26" fill="#7cffb2">${state.flags[`service_d${i}`] ?? 0}</text>`).join('')}
               <text x="1300" y="740" direction="rtl" font-size="14" fill="#4f9c78" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">הזיני קישור להפעלת השידור</text>
             </g>`}
      </g>`}

      ${pinHere ? `
      <g class="beckon">
        <rect x="1050" y="640" width="40" height="60" rx="6" fill="rgba(87,214,230,0.08)" stroke="#57d6e6" stroke-width="3"/>
        <text x="1070" y="678" text-anchor="middle" font-size="20" fill="#7cffb2" font-family="Consolas, monospace" font-weight="bold">2</text>
        <text x="1070" y="726" text-anchor="middle" direction="rtl" font-size="13" fill="#e8e2d4" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">פין פלדה</text>
      </g>` : ''}

      <!-- תקציר הלקוח -->
      <g>
        <rect x="360" y="600" width="150" height="100" rx="4" fill="#d3c6a6" transform="rotate(-4 435 650)"/>
        <g stroke="#8a7a50" stroke-width="2" transform="rotate(-4 435 650)">
          <line x1="380" y1="628" x2="490" y2="628"/><line x1="380" y1="648" x2="482" y2="648"/><line x1="380" y1="668" x2="470" y2="668"/>
        </g>
      </g>

      ${roleTag()}
      ${ambient(SLUG)}
    </svg>`;
  },

  hotspots(state) {
    const spots = [];
    const open = isOpen(state);

    spots.push({
      id: 'relay', ...DOCK, label: isHand() ? 'תיבת החיבורים בסמטה' : 'שרטוט הדלת',
      onInteract(game) {
        const code = RELAY[getRole()];
        const card = isHand()
          ? `<div class="console-card"><div class="console-title">תיבת סמטה — קישור שידור</div>
             <p>מסומן בשבלונה על תיבת החיבורים בגשם:</p>
             <p dir="ltr" style="font-size:30px;letter-spacing:8px;color:#eafff2;text-align:center;">${code}</p></div>`
          : `<div class="console-card"><div class="console-title">שרטוט דלת השירות</div>
             <p>תרשים החיווט הגנוב, קוד המקלדת מוקף בעיגול:</p>
             <p dir="ltr" style="font-size:30px;letter-spacing:8px;color:#eafff2;text-align:center;">${code}</p></div>`;
        const html = card + `<div class="relay">זהו הקוד של <strong>השותף</strong>, לא שלך. הקריאי לו אותו.</div>`;
        game.journal.add('note_relay1', { title: isHand() ? 'תיבת סמטה — קוד קישור' : 'שרטוט דלת — קוד מקלדת', category: 'note', html });
        game.dialog({ title: isHand() ? 'תיבת הסמטה' : 'השרטוט', html });
      },
    });

    spots.push({
      id: 'brief', x: 360, y: 600, w: 170, h: 110, label: 'תדריך הלקוח',
      onInteract(game) {
        const html = `<div class="dossier stamped"><div class="dossier-title">תדריך עבודה — מהלקוח</div>
          <p>"להיכנס ולצאת. הזמיר בלבד. <strong>לא לפתוח את הנרתיק הפנימי.</strong>
          תשלום במסירה, בנקודה הרגילה. — כ."</p></div>
          <div class="client-feed">את שם? אשרי שאת על הדלת. השעון רץ.</div>`;
        game.journal.add('note_brief', { title: 'תדריך הלקוח', category: 'note', html });
        game.dialog({ title: 'התדריך', html });
      },
    });

    if (isHand() && !state.journal.some(e => e.id === 'pin_b')) {
      spots.push({
        id: 'pin_b', x: 1040, y: 630, w: 70, h: 90, label: 'פין פלדה בלוחית הנעילה',
        onInteract(game) {
          game.journal.add('pin_b', { title: 'לוחית נעילת הדלת', category: 'sun', sun: { rays: 2, letter: '2' } });
          game.say('תקוע מאחורי לוחית הנעילה: פין פלדה קטן, מוטבע מיקום 2, ספרה 2. אחד משישה — הכספת למטה תדרוש את כולם, והשותף מחזיק בשאר.');
          game.refreshScene();
        },
      });
    }

    if (!open) {
      spots.push({
        id: 'lock', x: 1120, y: isHand() ? 360 : 540, w: 300, h: isHand() ? 470 : 250,
        label: isHand() ? 'מקלדת השירות' : 'קונסולת הקישור',
        onInteract(game) { openLock(game); },
      });
    } else {
      spots.push({
        id: 'through', x: 1120, y: isHand() ? 360 : 540, w: 340, h: isHand() ? 470 : 250,
        label: isHand() ? 'התגנבי פנימה' : 'השידור החי',
        onInteract(game) {
          if (isHand() && !game.journal.has('pin_b')) { game.say('יש פין פלדה מאחורי לוחית הנעילה — קחי אותו לפני שתיכנסי. תצטרכי את כל השישה.'); return; }
          game.completeRoom({ delay: 600 });
        },
      });
    }

    return spots;
  },

  hintContext() { return getRole(); },
  hints() {
    return [
      { text: 'הקוד שלך לא נמצא על המסך שלך. מה שמופיע על המסך שלך הוא הקוד של השותף — הקריאי לו אותו, והזיני את הארבע שהוא מקריא לך.', cost: 60 },
      { text: 'ארבע ספרות. הקריאי בקול את הקוד שעל המסך שלך לשותף; כווני את ארבע החוגות למה שהוא מקריא בחזרה.', cost: 120 },
      { text: isHand() ? 'קוד הדלת שלך הוא 5 - 1 - 9 - 3.' : 'קוד הקישור שלך הוא 8 - 2 - 6 - 0.', cost: 240 },
    ];
  },
};

function openLock(game) {
  const role = getRole();
  const target = MY_CODE[role];
  const vals = [0, 1, 2, 3].map(i => game.getFlag(`service_d${i}`) ?? 0);

  game.openPuzzle({
    id: 'service_lock',
    title: isHand() ? 'מקלדת השירות' : 'קישור השידור',
    render(body, api) {
      body.innerHTML = `
        <div class="puzzle-hero pz-keypad"></div>
        <p class="puzzle-desc">ארבע חוגות, 0–9. הקוד שלך <em>לא</em> על המסך שלך —
        הוא אצל השותף. שאלי אותו מה ${isHand() ? 'השרטוט אומר על דלת השירות' : 'כתוב על תיבת הסמטה לגבי קישור השידור'}.</p>
        <div class="puzzle-row" id="svc-dials" dir="ltr"></div>
        <div class="puzzle-row"><button class="btn btn-primary" id="svc-try">${isHand() ? 'נסי את הדלת' : 'העלאת השידור'}</button></div>
        <div class="puzzle-feedback"></div>`;
      const row = body.querySelector('#svc-dials');
      vals.forEach((v, i) => {
        const dial = document.createElement('div');
        dial.className = 'dial';
        dial.innerHTML = `
          <button class="dial-btn" data-d="1" aria-label="מעלה">&#9650;</button>
          <div class="dial-face">${v}</div>
          <button class="dial-btn" data-d="-1" aria-label="מטה">&#9660;</button>`;
        const face = dial.querySelector('.dial-face');
        dial.querySelectorAll('.dial-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            vals[i] = (vals[i] + Number(btn.dataset.d) + 10) % 10;
            face.textContent = String(vals[i]);
            face.classList.remove('tick'); void face.offsetWidth; face.classList.add('tick');
            game.playSfx('click');
            game.setFlag(`service_d${i}`, vals[i]);
          });
        });
        row.appendChild(dial);
      });
      body.querySelector('#svc-try').addEventListener('click', () => {
        if (vals.every((v, i) => v === target[i])) {
          game.setFlag('service_open');
          game.playSfx('unlock');
          api.solved({ message: isHand()
            ? 'הבריח נוקש ודלת השירות נפתחת פנימה אל אוויר קר ודומם. את בפנים, מאיה. הקול של השותף היה המפתח.'
            : 'הקישור מתחבר ושמונה שידורים ירוקים נפרשים יחד על הקונסולה. את רואה את כל הבניין עכשיו, מאיה. השותף הכניס אותך.' });
          game.refreshScene();
        } else {
          api.fail(isHand() ? 'המקלדת מצפצפת באדום. זה אינו קוד הדלת — בדקי עם השותף.' : 'הקישור נדחה. קוד שגוי — בקשי מהיד לקרוא שוב את התיבה.');
        }
      });
    },
  });
}
