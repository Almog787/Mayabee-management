// ROOM 5 — The Starlit Attic (עליית הגג והדלת הביתה). META + finale.
// Features glowing golden constellation beams, interactive Brass Telescope star-map & final House #13 letter,
// multi-tap witty Bruno cushion reactions, and clickable Silver Collar Tag hollow slots above the HOME dials.
// Four brass collar-tag hollows are carved above the home door:
// Moon (ירח), Whiskers (שפם), Key (מפתח), Lantern (פנס).
// Ordering by 1, 2, 3, 4 collar bells spells H - O - M - E -> HOME.

import { kitDefs, panel, shadow, plateHero } from '../../../shared/js/scenekit.js';

const ALPHA = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const WORD = 'HOME';
const HOLLOWS = [
  { id: 'moon', label: 'ירח', freq: 523.25 },
  { id: 'whiskers', label: 'שפם', freq: 587.33 },
  { id: 'key', label: 'מפתח', freq: 659.25 },
  { id: 'lantern', label: 'פנס', freq: 783.99 },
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

const CUSHION_QUIPS = [
  'ברונו שוקע בכרית הקטיפה הכחולה ומלקק כפה לבנה: "רק אומר — אחרי חצר, חממה, מרתף וגג, הכרית הזאת כבר רשומה על שמי בטאבו."',
  'ברונו ממצמץ בחשיבות: "אפשר גם לזרז קצת את ההקלדה על דלת העץ? לוח הזמנים שלי לחצות צפוף מאוד — שינה, גרגור, וחוזר חלילה."',
  'ברונו מפהק לעבר הטלסקופ: "אם תגידי עוד פעם איזה חתול אמיץ אני, אשקול להראות לך שהאותיות כבר כתובות אצלך בתיק הלילה."',
];

export default {
  id: 'attic',
  solution: WORD,
  title: 'עליית הגג והדלת הביתה',
  intro: 'דרך הצוהר נגלית עליית הגג של סבתא אלה — שקטה, מוזהבת וזרועה בכוכבים. טלסקופ הפליז מכוון אל מסלול הלילה שלכם, ובמרכז ניצבת הדלת הפנימית היורדת אל הסלון. ארבע גומחות במשקוף מחכות לתגי הכסף של ברונו — וארבע טבעות האותיות יחתמו את הזכייה בבית מס׳ 13.',

  scene(state) {
    const d = [0, 1, 2, 3].map(i => state.flags[`attic_d${i}`] ?? 0);
    const slotted = HOLLOWS.map(h => !!state.flags[`slotted_${h.id}`]);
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

      <!-- Golden constellation threads above the home doorway -->
      <g data-mount="inset">
        <polyline points="${slotX(0)},${LINTEL.y + 32} ${slotX(1)},${HOLLOW_Y} ${slotX(2)},${LINTEL.y + 32} ${slotX(3)},${HOLLOW_Y}"
          fill="none" stroke="rgba(247,222,138,0.48)" stroke-width="2" class="mb-constellation-line${slotted.every(Boolean) ? ' lit' : ''}"/>
      </g>

      ${panel({ ...LINTEL, material: 'darkwood', mount: 'bolts', rx: 8, body: `
        <g font-family="Georgia, serif" font-size="28" fill="#f7de8a" text-anchor="middle">
          ${d.map((v, i) => `
            <circle cx="${slotX(i)}" cy="${LINTEL.y + LINTEL.h / 2}" r="22" fill="#101628" stroke="${slotted[i] ? '#7cf0be' : '#d9b150'}" stroke-width="2.4"/>
            <text x="${slotX(i)}" y="${LINTEL.y + LINTEL.h / 2 + 10}">${ALPHA[v]}</text>`).join('')}
        </g>` })}

      <g data-mount="inset">
        ${HOLLOWS.map((h, i) => {
          const x = slotX(i);
          return `
            <circle cx="${x}" cy="${HOLLOW_Y}" r="24" fill="${slotted[i] ? '#182b3a' : '#101628'}" stroke="${slotted[i] ? '#7cf0be' : '#d9b150'}" stroke-width="2.4"/>
            <g transform="translate(${x} ${HOLLOW_Y})">${sign(h.id, slotted[i] ? '#7cf0be' : '#f7de8a')}</g>
            <text x="${x}" y="${HOLLOW_Y + 42}" text-anchor="middle" direction="rtl" font-size="14" fill="#f7de8a" font-family="Heebo, Georgia, serif">${h.label}</text>`;
        }).join('')}
      </g>

      ${panel({ ...PLAQUE, material: 'parchment', mount: 'nails', rx: 6, body: `
        <g font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif" fill="#2e2210" direction="rtl" text-anchor="middle">
          <text x="${PLAQUE.x + PLAQUE.w / 2}" y="${PLAQUE.y + 38}" font-size="17" font-weight="bold">"ארבעת חותמות הכסף הביתה:</text>
          <text x="${PLAQUE.x + PLAQUE.w / 2}" y="${PLAQUE.y + 72}" font-size="15.5">שבצי כל תג בגומחה הנושאת את סמלו</text>
          <text x="${PLAQUE.x + PLAQUE.w / 2}" y="${PLAQUE.y + 102}" font-size="15.5">(או לפי הפעמונים, מ-1 עד 4)</text>
          <text x="${PLAQUE.x + PLAQUE.w / 2}" y="${PLAQUE.y + 136}" font-size="15.5" fill="#6b4f22">וקראי את המילה הפותחת את הדלת."</text>
        </g>` })}

      <g data-mount="floor">
        ${shadow(CUSHION.x + CUSHION.w / 2, CUSHION.y + CUSHION.h - 14, CUSHION.w * 0.45, 16)}
        <ellipse cx="${CUSHION.x + CUSHION.w / 2}" cy="${CUSHION.y + 82}" rx="86" ry="30" fill="#253352" stroke="#d9b150" stroke-width="2.5"/>
        <!-- Bruno lounging contentedly on his velvet cushion -->
        <g transform="translate(${CUSHION.x + CUSHION.w / 2} ${CUSHION.y + 62})">
          <g class="mb-tail">
            <path d="M26 10 Q48 2 46 -14 Q44 -24 36 -20" fill="none" stroke="#11141c" stroke-width="7" stroke-linecap="round"/>
            <circle cx="36" cy="-20" r="3.5" fill="#f3f5fa"/>
          </g>
          <ellipse cx="0" cy="8" rx="30" ry="18" fill="#141822" stroke="#2f3646" stroke-width="1.8"/>
          <ellipse cx="-24" cy="14" rx="9" ry="5" fill="#f3f5fa"/>
          <ellipse cx="14" cy="15" rx="9" ry="5" fill="#f3f5fa"/>
          <circle cx="-20" cy="-12" r="18" fill="#141822" stroke="#2f3646" stroke-width="1.8"/>
          <path d="M-34 -22 L-38 -39 L-22 -28 M-6 -22 L-2 -39 L-16 -28" fill="#141822" stroke="#2f3646" stroke-width="1.8"/>
          <path d="M-20 -12 L-24 -3 Q-31 0 -31 5 Q-20 11 -9 5 Q-9 0 -16 -3 Z" fill="#f3f5fa"/>
          <g class="mb-blink">
            <circle cx="-27" cy="-12" r="3.8" fill="#6de38e"/>
            <circle cx="-13" cy="-12" r="3.8" fill="#6de38e"/>
            <circle cx="-27" cy="-12" r="1.4" fill="#090b0f"/>
            <circle cx="-13" cy="-12" r="1.4" fill="#090b0f"/>
          </g>
          <path d="M-32 -2 Q-20 4 -8 -2" fill="none" stroke="#4f83b8" stroke-width="2.5"/>
          <circle cx="-20" cy="2" r="3.5" fill="#f7de8a"/>
        </g>
        <text x="${CUSHION.x + CUSHION.w / 2}" y="${CUSHION.y + 104}" text-anchor="middle" direction="rtl" font-size="14" fill="#f7de8a" font-family="Heebo, Georgia, serif">הכרית של ברונו</text>
      </g>
    </svg>`;
  },

  hotspots() {
    return [
      {
        id: 'telescope', ...TELESCOPE, label: 'טלסקופ הפליז ומפת הלילה',
        onInteract(game) {
          const html = `
            <p>מבעד לעדשת הפליז של סבתא אלה משתקפות כל ארבע התחנות של בית מס׳ 13 כקבוצת כוכבים אחת:</p>
            <svg viewBox="0 0 460 130" style="width:100%;height:auto;background:#0a0f1f;border-radius:10px;border:1px solid rgba(217,177,80,0.4);margin:10px 0;" xmlns="http://www.w3.org/2000/svg">
              <circle cx="32" cy="24" r="1.5" fill="#fff" class="mb-star"/>
              <circle cx="110" cy="96" r="1.5" fill="#cfe0ff" class="mb-star d1"/>
              <circle cx="220" cy="22" r="1.8" fill="#fff7d6" class="mb-star d2"/>
              <circle cx="348" cy="108" r="1.5" fill="#cfe0ff" class="mb-star d3"/>
              <circle cx="430" cy="84" r="1.8" fill="#fff" class="mb-star d1"/>
              <polyline points="60,82 165,42 285,78 400,38" fill="none" stroke="#d9b150" stroke-width="2" stroke-dasharray="5 4" class="mb-constellation-line"/>
              <g font-family="Heebo, Georgia, serif" font-size="12" fill="#e6ebf5" text-anchor="middle">
                <circle cx="60" cy="82" r="9" fill="#5ea3d9" class="mb-star"/><text x="60" y="108">חממה (1 · ירח)</text>
                <circle cx="165" cy="42" r="9" fill="#ffbe5c" class="mb-star d1"/><text x="165" y="24">גג (2 · שפם)</text>
                <circle cx="285" cy="78" r="9" fill="#7cf0be" class="mb-star d2"/><text x="285" y="106">חצר (3 · מפתח)</text>
                <circle cx="400" cy="38" r="9" fill="#f7de8a" class="mb-star d3"/><text x="400" y="20">מרתף (4 · פנס)</text>
              </g>
            </svg>
            <div class="parchment-note">
              <span class="mb-memo-stamp">סבתא אלה · פתק הטלסקופ</span>
              <p>"הבית אינו מבצר, מאיה — הוא רק רוצה לוודא שמי שנכנסת אליו יודעת להקשיב ללילה, לשקול בשוויון, לקרוא בזמן, ולסמוך על השותף בעל השפם שלצידה."</p>
            </div>`;
          game.journal.add('note_at_stars', { title: 'מפת הכוכבים של בית 13', category: 'note', html });
          game.dialog({ title: 'טלסקופ הפליז — מפת בית מס׳ 13', wide: true, html });
        },
      },
      {
        id: 'cushion', ...CUSHION, label: 'כרית הקטיפה של ברונו',
        onInteract(game) {
          const i = game.getFlag('at_cushion_n') || 0;
          game.say(CUSHION_QUIPS[i % CUSHION_QUIPS.length]);
          game.setFlag('at_cushion_n', i + 1);
        },
      },
      {
        id: 'plaque', ...PLAQUE, label: 'לוחית העץ ליד הדלת',
        onInteract(game) {
          const html = `<p>"ארבעת חותמות הכסף הביתה: שבצי כל תג בגומחה הנושאת את סמלו — משמאל לימין: <strong>ירח · שפם · מפתח · פנס</strong> — או סדרי לפי מספר הפעמונים מאחד עד ארבע, וקראי את המילה."</p>`;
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
    { text: 'מאיה, הגעת אל הדלת האחרונה! כל אחד מארבעת חותמות הקולר של ברונו שנמצאו בדרך נושא סמל, מספר פעמונים ואות באנגלית — פתחי את תיק הלילה והתאימי כל חותם לגומחה שלו.', cost: 60 },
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
      const findTag = (label) => tags.find(e => e.sign === label);
      body.innerHTML = `
        ${plateHero('art/attic.jpg', { x: DOOR.x + DOOR.w / 2, y: DOOR.y + DOOR.h / 2 })}
        <p class="puzzle-desc">ארבע גומחות חרוטות במשקוף. לחצי על כל גומחה כדי לשבץ בה את חותם הכסף של ברונו, ומתחתן כווני את הטבעות למילה הביתה.
        ${tags.length < 4
          ? `<br><strong style="color:var(--danger);">בתיק הלילה שלך שמורים כרגע ${tags.length} מתוך ארבעת חותמות הקולר.</strong>`
          : '<br>כל ארבעת חותמות הקולר של ברונו אצלך!'}</p>
        <div class="puzzle-row" dir="ltr" style="gap:14px;" id="at-slots">
          ${HOLLOWS.map(h => {
            const matched = findTag(h.label);
            const isSlotted = !!game.getFlag(`slotted_${h.id}`);
            return `
              <button type="button" class="mb-tag-slot-btn${isSlotted ? ' slotted' : ''}" data-slot="${h.id}" data-label="${h.label}" data-freq="${h.freq}">
                <svg viewBox="-26 -26 52 52" width="48" height="48" xmlns="http://www.w3.org/2000/svg">
                  <circle r="24" fill="#101628" stroke="${isSlotted ? '#7cf0be' : '#d9b150'}" stroke-width="2"/>
                  ${sign(h.id, isSlotted ? '#7cf0be' : '#f7de8a')}
                </svg>
                <span style="font-size:13px;color:var(--text);font-weight:bold;">${h.label}</span>
                <span class="mb-slot-sub" style="font-size:12px;color:${isSlotted ? '#7cf0be' : 'var(--text-dim)'};">
                  ${isSlotted && matched ? `${matched.sun.rays} פעמונים · ${matched.sun.letter}` : matched ? 'לחצי לשיבוץ' : 'חסר חותם'}
                </span>
              </button>`;
          }).join('')}
        </div>
        <div class="puzzle-row" dir="ltr" id="at-dials"></div>
        <div class="puzzle-row"><button class="btn btn-primary" id="at-try">פתחי את הדלת הביתה</button></div>
        <div class="puzzle-feedback"></div>
        <p style="text-align:center; margin-top:10px; font-size:13.5px; color:var(--text-dim);">
          ${tags.map(e => `${e.sign || '?'} (${e.sun.rays}) &larr; <strong>${e.sun.letter}</strong>`).join(' &middot; ') || 'פתחי את <strong>תיק הלילה</strong> כדי לראות את הסמל, הפעמונים והאות של כל חותם.'}</p>`;

      body.querySelectorAll('.mb-tag-slot-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.slot;
          const label = btn.dataset.label;
          const freq = Number(btn.dataset.freq);
          const matched = findTag(label);
          if (!matched) {
            api.setFeedback(`עדיין לא אספת מתיק הלילה את חותם ה${label}.`, 'bad');
            game.playSfx('wrong');
            return;
          }
          game.setFlag(`slotted_${id}`, true);
          btn.classList.add('slotted');
          const sub = btn.querySelector('.mb-slot-sub');
          if (sub) {
            sub.textContent = `${matched.sun.rays} פעמונים · ${matched.sun.letter}`;
            sub.style.color = '#7cf0be';
          }
          game.playBell(freq);
          api.setFeedback(`חותם ${label} ננעל בגומחה! (${matched.sun.rays} פעמונים → ${matched.sun.letter})`, 'ok');
          game.refreshScene();
        });
      });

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
          api.solved({ message: 'HOME! בריח הפליז נמשך לאחור בחמימות, אור הסלון שוטף את עליית הגג, וברונו כבר תופס את הכורסה הטובה ביותר למטה!' });
          setTimeout(() => game.completeRoom({ delay: 400 }), 1300);
        } else {
          api.fail('הטבעות עדיין נעולות. שבצי את החותמות בגומחות או בדקי בתיק הלילה מה האות של ירח, שפם, מפתח ופנס.');
        }
      });
    },
  });
}
