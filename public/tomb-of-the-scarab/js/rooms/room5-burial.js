// ROOM 5 — The Burial Chamber. META + finale.
// The false door asks for the sign of life. Four amulet-hollows are cut into its
// panel, each carved with a sign — ibis, scarab, star, feather — and each of
// your amulets bears the sign of the chamber it came from. Lay them in their
// hollows and the letters read A-N-K-H. Speak ANKH and come forth by day.

import { kitDefs, panel, shadow, plateHero } from '../../../shared/js/scenekit.js';

const ALPHA = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const WORD = 'ANKH';
const HOLLOWS = ['ibis', 'scarab', 'star', 'feather'];

function sign(name, ink = '#d4a72a') {
  switch (name) {
    case 'ibis': return `<g fill="none" stroke="${ink}" stroke-width="2.4" stroke-linecap="round"><ellipse cx="-2" cy="4" rx="10" ry="6"/><path d="M7 1 q6 -10 2 -16 q-2 -4 -6 -2"/><path d="M3 -17 q-8 4 -10 14"/><path d="M-4 10 l-2 10 M2 10 l2 10"/></g>`;
    case 'scarab': return `<g fill="none" stroke="${ink}" stroke-width="2.4"><ellipse cx="0" cy="3" rx="9" ry="12"/><line x1="0" y1="-8" x2="0" y2="15"/><circle cx="0" cy="-12" r="4"/><path d="M-9 0 l-7 -4 M9 0 l7 -4 M-9 8 l-7 4 M9 8 l7 4"/></g>`;
    case 'star': return `<g fill="none" stroke="${ink}" stroke-width="2.4" stroke-linecap="round"><path d="M0 -16 L0 16 M-16 0 L16 0 M-11 -11 L11 11 M-11 11 L11 -11"/><circle cx="0" cy="0" r="4" fill="${ink}"/></g>`;
    case 'feather': return `<g fill="none" stroke="${ink}" stroke-width="2.4"><path d="M0 18 Q-10 0 0 -18 Q10 0 0 18 Z"/><line x1="0" y1="-14" x2="0" y2="18"/></g>`;
  }
  return '';
}

const FD = { x: 700, y: 320, w: 220, h: 360 };
const LINTEL = { x: 640, y: 208, w: 340, h: 56 };
const PLAQUE = { x: 1110, y: 240, w: 380, h: 170 };
const SARC = { x: 170, y: 640, w: 400, h: 150 };
const hollowX = (i) => FD.x + 32 + i * 52;
const HOLLOW_Y = FD.y + 56;

export default {
  id: 'burial',
  title: 'חדר הקבורה',
  intro: 'החדר האחרון, והגדול מכולם. סרקופג אבן מונח פתוח וריק זה מכבר על הרצפה; הקיר הרחוק הוא דלת מדומה, חצובה כדי שנשמה תעבור דרכה ולא שום דבר אחר. ארבע טבעות-אותיות מפליז מקיפות את המשקוף, ארבע גומחות קטנות חצובות בפניה, ולוחית על הקיר מחכה לציותך, מאיה.',

  scene(state) {
    const d = [0, 1, 2, 3].map(i => state.flags[`burial_d${i}`] ?? 0);
    return `
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>
        ${kitDefs()}
        <radialGradient id="gd_bu_torch" cx="0.5" cy="0.4" r="0.5">
          <stop offset="0" stop-color="rgba(255,178,77,0.45)"/><stop offset="1" stop-color="rgba(255,178,77,0)"/>
        </radialGradient>
      </defs>
      <foreignObject x="0" y="0" width="1600" height="900"><video xmlns="http://www.w3.org/1999/xhtml" autoplay loop muted playsinline poster="art/burial.webp" style="width:100%;height:100%;object-fit:cover;display:block;"><source src="art/burial.mp4" type="video/mp4"/></video></foreignObject>
      <ellipse cx="810" cy="400" rx="360" ry="260" fill="url(#gd_bu_torch)" class="glow"/>

      ${panel({ ...LINTEL, material: 'iron', mount: 'bolts', rx: 6, body: `
        <g font-family="var(--serif, Georgia, serif)" font-size="28" fill="#f2d774" text-anchor="middle">
          ${d.map((v, i) => `<circle cx="${hollowX(i) + 8}" cy="${LINTEL.y + LINTEL.h / 2}" r="21" fill="#241a10" stroke="#8a6a15" stroke-width="2"/>
            <text x="${hollowX(i) + 8}" y="${LINTEL.y + LINTEL.h / 2 + 10}">${ALPHA[v]}</text>`).join('')}
        </g>` })}

      <g data-mount="inset">
        ${HOLLOWS.map((s, i) => {
          const x = hollowX(i) + 8, ry = 20 + i * 3;
          return `<ellipse cx="${x}" cy="${HOLLOW_Y}" rx="${ry * 0.78}" ry="${ry}" fill="#0a0703" stroke="#8a6a15" stroke-width="2"/>
            <g transform="translate(${x} ${HOLLOW_Y + ry + 26}) scale(0.8)">${sign(s, '#d4a72a')}</g>`;
        }).join('')}
      </g>

      ${panel({ ...PLAQUE, material: 'sandstone', mount: 'inset', rx: 4, body: `
        <g font-family="Heebo, 'Frank Ruhl Libre', var(--serif, Georgia, serif)" fill="#2e2210" direction="rtl" text-anchor="middle">
          <text x="${PLAQUE.x + PLAQUE.w / 2}" y="${PLAQUE.y + 36}" font-size="18">"אמרי את סימן החיים, והדלת</text>
          <text x="${PLAQUE.x + PLAQUE.w / 2}" y="${PLAQUE.y + 64}" font-size="18">תיזכר שהיא דלת.</text>
          <text x="${PLAQUE.x + PLAQUE.w / 2}" y="${PLAQUE.y + 104}" font-size="16.5" fill="#5c3a08">ינח כל קמע בגומחה הנושאת</text>
          <text x="${PLAQUE.x + PLAQUE.w / 2}" y="${PLAQUE.y + 130}" font-size="16.5" fill="#5c3a08">את סימנו, וקראי."</text>
        </g>` })}

      <g data-mount="floor">
        ${shadow(SARC.x + SARC.w / 2, SARC.y + SARC.h + 6, SARC.w * 0.6, 16)}
        <rect x="${SARC.x}" y="${SARC.y}" width="${SARC.w}" height="${SARC.h}" rx="20" fill="url(#sk_basalt)" stroke="#8a6a15" stroke-width="4"/>
        <rect x="${SARC.x + 24}" y="${SARC.y + 20}" width="${SARC.w - 48}" height="${SARC.h - 50}" rx="14" fill="#0a0703"/>
        <path d="M${SARC.x + SARC.w + 8} ${SARC.y - 30} L${SARC.x + SARC.w + 60} ${SARC.y + SARC.h} L${SARC.x + SARC.w + 30} ${SARC.y + SARC.h + 6} L${SARC.x + SARC.w - 16} ${SARC.y - 22} Z" fill="url(#sk_basalt)" stroke="#8a6a15" stroke-width="3"/>
      </g>

      <path d="M0 900 L0 856 Q800 894 1600 856 L1600 900 Z" fill="#050301"/>
    </svg>`;
  },

  hotspots() {
    return [
      { id: 'sarcophagus', x: SARC.x, y: SARC.y - 30, w: SARC.w + 70, h: SARC.h + 40, label: 'הסרקופג',
        onInteract(game) { game.say('ריק — נשדד לפני מאות שנים, או שמעולם לא הושכב בו איש. כך או כך, הדרך החוצה מעולם לא נועדה לעלות דרך המכסה, אלא דרך הדלת המדומה בקיר.'); } },
      { id: 'plaque', ...PLAQUE, label: 'הלוחית',
        onInteract(game) {
          game.journal.add('note_falsedoor', { title: 'הדלת המדומה (הלוחית)', category: 'note',
            html: '<p>"אמרי את סימן החיים, והדלת תיזכר שהיא דלת. ינח כל קמע בגומחה הנושאת את סימנו, וקראי."</p><p>הגומחות על הדלת המדומה, משמאל לימין: <strong>מגלן · חרפושית · כוכב · נוצה</strong>.</p>' });
          game.dialog({ title: 'הלוחית', html: '<div class="parchment-note aged"><p>"אמרי את סימן החיים, והדלת תיזכר שהיא דלת.<br><strong>ינח כל קמע בגומחה הנושאת את סימנו, וקראי.</strong>"</p></div><p style="margin-top:12px;color:var(--text-dim);font-style:italic;">ארבע גומחות על הדלת המדומה, בכל אחת חרוט סימן. כל אחד מהקמעות שלך נושא את סימן החדר ששמר עליו.</p>' });
        } },
      { id: 'door', x: LINTEL.x, y: LINTEL.y, w: LINTEL.w, h: FD.y + FD.h - LINTEL.y, label: 'הדלת המדומה — גומחות וטבעות',
        onInteract(game) { openDoor(game); } },
    ];
  },

  hints: [
    { text: 'הדלת המדומה מבקשת שיהגו את "סימן החיים". כל אחת מארבע גומחותיה נושאת סימן — וכך גם כל אחד מהקמעות שלך.', cost: 60 },
    { text: 'מגלן: קמע הסופר. חרפושית: קמע חדר המבוא. כוכב: קמע חדר הכוכבים. נוצה: קמע אולם המאזניים. קראי את אותיותיהם בסדר הגומחות, משמאל לימין.', cost: 120 },
    { text: 'A (מגלן), N (חרפושית), K (כוכב), H (נוצה): ANKH. וגם החרוזים מסכימים — אחד, שניים, שלושה, ארבעה.', cost: 240 },
  ],
};

function openDoor(game) {
  const v = [0, 1, 2, 3].map(i => game.getFlag(`burial_d${i}`) ?? 0);
  const amulets = game.state.journal.filter(e => e.category === 'sun');
  game.openPuzzle({
    id: 'burial_door',
    title: 'הדלת המדומה',
    render(body, api) {
      body.innerHTML = `
        ${plateHero('art/burial.webp', { x: FD.x + FD.w / 2, y: FD.y + FD.h / 2 })}
        <p class="puzzle-desc">ארבע גומחות, בכל אחת חרוט סימן, ומתחת לכל אחת טבעת אותיות מפליז. <em>"ינח כל קמע בגומחה הנושאת את סימנו, וקראי."</em>
        ${amulets.length < 4
          ? `<br><strong style="color:var(--danger);">הפנקס שלך מחזיק רק ${amulets.length} מתוך ארבעת הקמעות.</strong> כל חדר שמר אחד.`
          : 'הפנקס שלך מחזיק את כל ארבעת הקמעות.'}</p>
        <div class="puzzle-row" dir="ltr" style="gap:22px;">
          ${HOLLOWS.map(s => `<svg viewBox="-30 -30 60 60" width="60" height="60" xmlns="http://www.w3.org/2000/svg"><circle r="26" fill="#160f05" stroke="#8a6a15" stroke-width="2"/>${sign(s)}</svg>`).join('')}
        </div>
        <div class="puzzle-row" dir="ltr" id="bu-dials"></div>
        <div class="puzzle-row"><button class="btn btn-primary" id="bu-try">אמרי את הסימן</button></div>
        <div class="puzzle-feedback"></div>
        <p style="text-align:center; margin-top:10px; font-size:13.5px; color:var(--text-dim);">
          ${amulets.map(e => `${e.sign || '?'} &larr; <strong>${e.sun.letter}</strong>`).join(' &middot; ') || 'פתחי את <strong>הפנקס</strong> כדי לראות את הסימן והאות של כל קמע.'}</p>`;
      const row = body.querySelector('#bu-dials');
      v.forEach((val, i) => {
        const dial = document.createElement('div');
        dial.className = 'dial';
        dial.innerHTML = `<button class="dial-btn" data-d="1">&#9650;</button><div class="dial-face">${ALPHA[val]}</div><button class="dial-btn" data-d="-1">&#9660;</button>`;
        const face = dial.querySelector('.dial-face');
        dial.querySelectorAll('.dial-btn').forEach(btn => btn.addEventListener('click', () => {
          v[i] = (v[i] + Number(btn.dataset.d) + 26) % 26;
          face.textContent = ALPHA[v[i]];
          face.classList.remove('tick'); void face.offsetWidth; face.classList.add('tick');
          game.playSfx('click');
          game.setFlag(`burial_d${i}`, v[i]);
        }));
        row.appendChild(dial);
      });
      body.querySelector('#bu-try').addEventListener('click', () => {
        const word = v.map(x => ALPHA[x]).join('');
        if (word === WORD) {
          game.setFlag('burial_open');
          game.playSfx('unlock');
          api.solved({ message: 'ANKH — סימן החיים. עמוק בקיר משתחררת משקולת נגד בגודל של שור, והדלת המדומה נפתחת פנימה אל להב של שחר מדברי, מאיה.' });
          setTimeout(() => game.completeRoom({ delay: 400 }), 1300);
        } else {
          api.fail('הטבעות יושבות קפואות באבן. הניחי כל קמע בגומחה הנושאת את סימנו, וקראי שוב.');
        }
      });
    },
  });
}
