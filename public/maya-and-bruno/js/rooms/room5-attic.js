// ROOM 5 — The Starlit Attic (עליית הגג). META + finale.
// Four brass collar-tag hollows are carved above the home door:
// Moon (ירח), Whiskers (שפם), Key (מפתח), Lantern (פנס).
// Placing Maya & Bruno's four silver tags in their carved hollows (and sorting
// by 1, 2, 3, 4 collar bells) spells H - O - M - E -> HOME.

import { kitDefs, panel, shadow, plateHero } from '../../../shared/js/scenekit.js';

const ALPHA = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const WORD = 'HOME';
const HOLLOWS = [
  { id: 'moon', label: 'ירח' },
  { id: 'whiskers', label: 'שפם' },
  { id: 'key', label: 'מפתח' },
  { id: 'lantern', label: 'פנס' },
];

function sign(name, ink = '#f7de8a') {
  switch (name) {
    case 'moon':
      return `<path d="M4 -13 A14 14 0 1 0 4 15 A10 10 0 1 1 4 -13 Z" fill="${ink}" stroke="#2a1d05" stroke-width="1"/>`;
    case 'whiskers':
      return `<g fill="none" stroke="${ink}" stroke-width="2.2" stroke-linecap="round">
        <path d="M-4 -2 L-16 -6 M-4 2 L-17 2 M-4 6 L-15 10"/>
        <path d="M4 -2 L16 -6 M4 2 L17 2 M4 6 L15 10"/>
        <circle cx="0" cy="1" r="2.6" fill="${ink}"/>
      </g>`;
    case 'key':
      return `<g fill="none" stroke="${ink}" stroke-width="2.4" stroke-linecap="round">
        <circle cx="0" cy="-8" r="6"/>
        <line x1="0" y1="-2" x2="0" y2="14"/>
        <line x1="0" y1="8" x2="6" y2="8"/>
        <line x1="0" y1="13" x2="5" y2="13"/>
      </g>`;
    case 'lantern':
      return `<g fill="none" stroke="${ink}" stroke-width="2.2" stroke-linejoin="round">
        <path d="M-7 -7 L7 -7 L8 10 L-8 10 Z" fill="rgba(255,190,92,0.35)"/>
        <path d="M-8 -7 L0 -14 L8 -7"/>
        <line x1="0" y1="-16" x2="0" y2="-14"/>
      </g>`;
  }
  return '';
}

const LINTEL = { x: 620, y: 170, w: 360, h: 64 };
const DOOR = { x: 650, y: 246, w: 300, h: 384 };
const PLAQUE = { x: 1080, y: 250, w: 360, h: 176 };
const TELESCOPE = { x: 190, y: 470, w: 230, h: 250 };
const CUSHION = { x: 1130, y: 580, w: 260, h: 140 };

const slotX = (i) => LINTEL.x + 54 + i * 84;
const HOLLOW_Y = DOOR.y + 56;

export default {
  id: 'attic',
  solution: WORD,
  title: 'עליית הגג והדלת הביתה',
  intro: 'דרך הצוהר נפרשת עליית הגג השקטה והנעימה של הבית, מאיה. מבעד לחלון הגג נוצצים הכוכבים, טלסקופ פליז עומד ליד הקורה, ובמרכז ניצבת הדלת הפנימית היורדת אל הסלון. ארבע גומחות חרוטות במשקוף העץ ממתינות לתגי הכסף של ברונו — וארבע טבעות אותיות יפתחו את דרכם הביתה.',

  scene(state) {
    const d = [0, 1, 2, 3].map(i => state.flags[`attic_d${i}`] ?? 0);
    return `
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>
        ${kitDefs()}
        <radialGradient id="mb_at_warm" cx="0.5" cy="0.45" r="0.5">
          <stop offset="0" stop-color="rgba(255,190,92,0.38)"/><stop offset="1" stop-color="rgba(255,190,92,0)"/>
        </radialGradient>
      </defs>
      <image href="art/attic.jpg" x="0" y="0" width="1600" height="900" preserveAspectRatio="xMidYMid slice"/>
      <ellipse cx="800" cy="430" rx="340" ry="250" fill="url(#mb_at_warm)" class="glow" data-fx="glow"/>

      ${panel({ ...LINTEL, material: 'darkwood', mount: 'bolts', rx: 8, body: `
        <g font-family="Georgia, serif" font-size="28" fill="#f7de8a" text-anchor="middle">
          ${d.map((v, i) => `
            <circle cx="${slotX(i)}" cy="${LINTEL.y + LINTEL.h / 2}" r="22" fill="#101628" stroke="#d9b150" stroke-width="2.2"/>
            <text x="${slotX(i)}" y="${LINTEL.y + LINTEL.h / 2 + 10}">${ALPHA[v]}</text>`).join('')}
        </g>` })}

      <g data-mount="inset">
        ${HOLLOWS.map((h, i) => {
          const x = slotX(i);
          return `
            <circle cx="${x}" cy="${HOLLOW_Y}" r="24" fill="#101628" stroke="#d9b150" stroke-width="2"/>
            <g transform="translate(${x} ${HOLLOW_Y})">${sign(h.id)}</g>
            <text x="${x}" y="${HOLLOW_Y + 42}" text-anchor="middle" direction="rtl" font-size="14" fill="#f7de8a" font-family="Heebo, Georgia, serif">${h.label}</text>`;
        }).join('')}
      </g>

      ${panel({ ...PLAQUE, material: 'parchment', mount: 'nails', rx: 6, body: `
        <g font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif" fill="#2e2210" direction="rtl" text-anchor="end">
          <text x="${PLAQUE.x + PLAQUE.w - 18}" y="${PLAQUE.y + 38}" font-size="18" font-weight="bold">"ארבעת תגי הכסף מובילים הביתה:</text>
          <text x="${PLAQUE.x + PLAQUE.w - 18}" y="${PLAQUE.y + 72}" font-size="16">הניחי כל תג בגומחה הנושאת את סמלו</text>
          <text x="${PLAQUE.x + PLAQUE.w - 18}" y="${PLAQUE.y + 102}" font-size="16">(או מני לפי מספר הפעמונים, מ-1 עד 4)</text>
          <text x="${PLAQUE.x + PLAQUE.w - 18}" y="${PLAQUE.y + 136}" font-size="16" fill="#6b4f22">וקראי את המילה הפותחת את הדלת."</text>
        </g>` })}

      <g data-mount="floor">
        ${shadow(CUSHION.x + CUSHION.w / 2, CUSHION.y + CUSHION.h - 14, CUSHION.w * 0.45, 16)}
        <ellipse cx="${CUSHION.x + CUSHION.w / 2}" cy="${CUSHION.y + 82}" rx="86" ry="30" fill="#253352" stroke="#d9b150" stroke-width="2.5"/>
        <text x="${CUSHION.x + CUSHION.w / 2}" y="${CUSHION.y + 88}" text-anchor="middle" direction="rtl" font-size="15" fill="#f7de8a" font-family="Heebo, Georgia, serif">הכרית של ברונו</text>
      </g>
    </svg>`;
  },

  hotspots() {
    return [
      {
        id: 'telescope', ...TELESCOPE, label: 'טלסקופ הפליז ליד החלון',
        onInteract(game) {
          game.say('מבעד לטלסקופ רואים את כל המסלול של הלילה — החצר, החממה, ארובות הגג, והירח ששוקע לאט אל הבוקר.');
        },
      },
      {
        id: 'cushion', ...CUSHION, label: 'כרית הקטיפה של ברונו',
        onInteract(game) {
          game.say('ברונו מתיישב לרגע על הכרית הכחולה ומלקק את כפתו הלבנה — הוא רק מחכה שתקראי את המילה על דלת העץ כדי לקפוץ איתך למטה.');
        },
      },
      {
        id: 'plaque', ...PLAQUE, label: 'לוחית העץ ליד הדלת',
        onInteract(game) {
          const html = `<p>"ארבעת תגי הכסף מובילים הביתה: הניחי כל תג בגומחה הנושאת את סמלו — משמאל לימין: <strong>ירח · שפם · מפתח · פנס</strong> — או סדרי לפי מספר הפעמונים מאחד עד ארבע, וקראי את המילה."</p>`;
          game.journal.add('note_at_plaque', { title: 'לוחית דלת הבית (עליית הגג)', category: 'note', html });
          game.dialog({ title: 'לוחית הדלת הביתה', html });
        },
      },
      {
        id: 'door', x: LINTEL.x, y: LINTEL.y, w: LINTEL.w, h: DOOR.y + DOOR.h - LINTEL.y, label: 'דלת הסלון — גומחות וטבעות אותיות',
        onInteract(game) { openDoor(game); },
      },
    ];
  },

  hints: [
    { text: 'מאיה, הגעת אל הדלת האחרונה! כל אחד מארבעת תגי הקולר של ברונו שנמצאו בדרך נושא סמל, מספר פעמונים ואות באנגלית — פתחי את היומן והתאימי כל תג לגומחה שלו.', cost: 60 },
    { text: 'סדרי את ארבעת התגים לפי הגומחות משמאל לימין (או לפי מספר הפעמונים מ-1 עד 4): ירח מהחממה (פעמון 1), שפם מהגג (2 פעמונים), מפתח מהחצר (3 פעמונים), ופנס מהמרתף (4 פעמונים).', cost: 120 },
    { text: 'ירח = H, שפם = O, מפתח = M, פנס = E: כווני את הטבעות למילה HOME כדי לחזור הביתה.', cost: 240 },
  ],
};

function openDoor(game) {
  const v = [0, 1, 2, 3].map(i => game.getFlag(`attic_d${i}`) ?? 0);
  const tags = (game.state.journal || []).filter(e => e.category === 'sun');
  game.openPuzzle({
    id: 'attic_door',
    title: 'דלת הכניסה הביתה',
    render(body, api) {
      body.innerHTML = `
        ${plateHero('art/attic.jpg', { x: DOOR.x + DOOR.w / 2, y: DOOR.y + DOOR.h / 2 })}
        <p class="puzzle-desc">ארבע גומחות חרוטות במשקוף, ומתחתיהן ארבע טבעות אותיות. <em>"הניחי כל תג בגומחה שלו, וקראי את המילה שתחזיר אתכם הביתה."</em>
        ${tags.length < 4
          ? `<br><strong style="color:var(--danger);">ביומן שלך שמורים כרגע ${tags.length} מתוך ארבעת תגי הקולר.</strong>`
          : 'כל ארבעת תגי הקולר של ברונו שמורים אצלך ביומן!'}</p>
        <div class="puzzle-row" dir="ltr" style="gap:20px;">
          ${HOLLOWS.map(h => `
            <div style="display:flex;flex-direction:column;align-items:center;gap:4px;">
              <svg viewBox="-26 -26 52 52" width="54" height="54" xmlns="http://www.w3.org/2000/svg">
                <circle r="24" fill="#101628" stroke="#d9b150" stroke-width="2"/>
                ${sign(h.id)}
              </svg>
              <span style="font-size:13px;color:var(--text-dim);">${h.label}</span>
            </div>`).join('')}
        </div>
        <div class="puzzle-row" dir="ltr" id="at-dials"></div>
        <div class="puzzle-row"><button class="btn btn-primary" id="at-try">פתחי את הדלת הביתה</button></div>
        <div class="puzzle-feedback"></div>
        <p style="text-align:center; margin-top:10px; font-size:13.5px; color:var(--text-dim);">
          ${tags.map(e => `${e.sign || '?'} (${e.sun.rays}) &larr; <strong>${e.sun.letter}</strong>`).join(' &middot; ') || 'פתחי את <strong>היומן</strong> כדי לראות את הסמל, הפעמונים והאות של כל תג.'}</p>`;
      const row = body.querySelector('#at-dials');
      v.forEach((val, i) => {
        const dial = document.createElement('div');
        dial.className = 'dial';
        dial.innerHTML = `<button class="dial-btn" data-d="1" aria-label="למעלה">&#9650;</button><div class="dial-face">${ALPHA[val]}</div><button class="dial-btn" data-d="-1" aria-label="למטה">&#9660;</button>`;
        const face = dial.querySelector('.dial-face');
        dial.querySelectorAll('.dial-btn').forEach(btn => btn.addEventListener('click', () => {
          v[i] = (v[i] + Number(btn.dataset.d) + 26) % 26;
          face.textContent = ALPHA[v[i]];
          face.classList.remove('tick'); void face.offsetWidth; face.classList.add('tick');
          game.playSfx('click');
          game.setFlag(`attic_d${i}`, v[i]);
        }));
        row.appendChild(dial);
      });
      body.querySelector('#at-try').addEventListener('click', () => {
        const word = v.map(x => ALPHA[x]).join('');
        if (word === WORD) {
          game.setFlag('attic_open');
          game.playSfx('unlock');
          api.solved({ message: 'HOME! מנעול הפליז נמשך לאחור בחריקה חמה, אור הסלון פורץ פנימה, וברונו כבר מזנק אל שטיח הכניסה!' });
          setTimeout(() => game.completeRoom({ delay: 400 }), 1300);
        } else {
          api.fail('הטבעות עדיין נעולות. בדקי ביומן איזו אות שייכת לירח, לשפם, למפתח ולפנס.');
        }
      });
    },
  });
}
