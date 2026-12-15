// ROOM 1 — The Antechamber. Tutorial difficulty.
// Puzzle: the sealed inner door has three glyph-rings. A painted procession
// runs along the wall above it, walking toward the door behind a jackal-headed
// guide. The caption counts only those who walk BEHIND the guide: scarabs (5),
// blossoms (3), ibis (2) -> 5 3 2.
// Reward: the first amulet (scarab sign, N, 2 beads).

import { kitDefs, panel, shadow, plateHero } from '../../../shared/js/scenekit.js';

function doorOpen(state) { return !!state.flags.ante_doorOpen; }

// The procession, left to right; everyone walks right, toward the door.
const PROCESSION = ['lotus', 'scarab', 'scarab', 'ibis', 'lotus', 'scarab', 'scarab', 'scarab', 'lotus', 'ibis',
  'jackal', 'scarab', 'ibis', 'lotus'];
const GUIDE = PROCESSION.indexOf('jackal');
const behind = (kind) => PROCESSION.slice(0, GUIDE).filter(k => k === kind).length;   // 5, 3, 2
const ANSWER = [behind('scarab'), behind('lotus'), behind('ibis')];

const FRIEZE = { x: 636, y: 96, w: 836, h: 92 };
const CAPTION = { x: 690, y: 250, w: 296, h: 186 };
const DOOR = { x: 1002, y: 204, w: 196, h: 378 };
const NICHE = { x: 1252, y: 420, w: 118, h: 140 };

function figure(kind, x, y) {
  switch (kind) {
    case 'scarab': return `<g transform="translate(${x} ${y})">
      <ellipse cx="0" cy="0" rx="11" ry="14" fill="#3a2a12" stroke="#d4a72a" stroke-width="1.5"/>
      <line x1="0" y1="-12" x2="0" y2="12" stroke="#d4a72a" stroke-width="1.5"/>
      <circle cx="0" cy="-16" r="5" fill="#d4a72a"/></g>`;
    case 'lotus': return `<g transform="translate(${x} ${y})" fill="none" stroke="#5aa0d0" stroke-width="2.5">
      <path d="M0 8 L0 -14 M0 4 Q-14 -6 -12 -18 M0 4 Q14 -6 12 -18 M0 2 Q-7 -10 -5 -20 M0 2 Q7 -10 5 -20"/></g>`;
    case 'ibis': return `<g transform="translate(${x} ${y})" fill="#efe0b8" stroke="#a08a63" stroke-width="1">
      <ellipse cx="0" cy="0" rx="14" ry="7"/><circle cx="12" cy="-8" r="4"/>
      <path d="M15 -8 q10 2 12 12" fill="none" stroke="#a08a63" stroke-width="2"/>
      <path d="M-14 0 l-10 4 l8 3 z"/></g>`;
    case 'jackal': return `<g transform="translate(${x} ${y - 6})">
      <rect x="-7" y="-4" width="14" height="30" rx="4" fill="#1a1206" stroke="#d4a72a" stroke-width="1.5"/>
      <path d="M-6 -4 L-4 -22 L0 -14 L8 -16 L16 -12 L6 -6 Z" fill="#1a1206" stroke="#d4a72a" stroke-width="1.5"/>
      <path d="M-4 -22 l-2 -8 l5 6 M2 -16 l1 -9 l3 8" stroke="#d4a72a" stroke-width="1.5" fill="none"/>
      <line x1="10" y1="2" x2="10" y2="30" stroke="#d4a72a" stroke-width="2"/></g>`;
  }
  return '';
}
function friezeFigures(x0, y, step) {
  return PROCESSION.map((k, i) => figure(k, x0 + i * step, y)).join('');
}

export default {
  id: 'antechamber',
  solution: ANSWER,
  title: 'חדר המבוא',
  intro: 'אבק שוקע במקום שבו הייתה הכניסה. מאחורייך, מאיה, קיר של אבנים שהתמוטטו; מלפנייך, דלת פנימית חתומה עם שלוש טבעות חרטומים שחוקות. לאורך הקיר מעליה צועדת תהלוכת קבורה מצוירת, ולצד הדלת מחכה כתובת לקריאה.',
  lintStates: [{ label: 'open', flags: { ante_doorOpen: true } }],

  scene(state) {
    const open = doorOpen(state);
    const amuletHere = open && !state.journal?.some?.(e => e.id === 'amulet_ante');
    const d = [state.flags.ante_d1 ?? 0, state.flags.ante_d2 ?? 0, state.flags.ante_d3 ?? 0];
    return `
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>
        ${kitDefs()}
        <radialGradient id="gd_ante_torch" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stop-color="rgba(255,178,77,0.5)"/><stop offset="1" stop-color="rgba(255,178,77,0)"/>
        </radialGradient>
      </defs>
      <foreignObject x="0" y="0" width="1600" height="900"><video xmlns="http://www.w3.org/1999/xhtml" autoplay loop muted playsinline poster="art/antechamber.webp" style="width:100%;height:100%;object-fit:cover;display:block;"><source src="art/antechamber.mp4" type="video/mp4"/></video></foreignObject>

      <ellipse cx="168" cy="240" rx="160" ry="130" fill="url(#gd_ante_torch)" class="glow"/>
      <ellipse cx="1424" cy="260" rx="160" ry="130" fill="url(#gd_ante_torch)" class="glow"/>

      ${panel({ ...FRIEZE, material: 'sandstone', mount: 'inset', rx: 4, body: `
        <line x1="${FRIEZE.x + 14}" y1="${FRIEZE.y + 72}" x2="${FRIEZE.x + FRIEZE.w - 14}" y2="${FRIEZE.y + 72}" stroke="#6b4f22" stroke-width="2"/>
        ${friezeFigures(FRIEZE.x + 42, FRIEZE.y + 50, 58)}` })}

      ${panel({ ...CAPTION, material: 'sandstone', mount: 'inset', rx: 4, body: `
        <g font-family="Heebo, 'Frank Ruhl Libre', var(--serif, Georgia, serif)" fill="#2e2210" font-size="16" direction="rtl" text-anchor="middle">
          <text x="${CAPTION.x + CAPTION.w / 2}" y="${CAPTION.y + 34}">"התן מוביל את המתים אל</text>
          <text x="${CAPTION.x + CAPTION.w / 2}" y="${CAPTION.y + 58}">הדלת. מנו את ההולכים</text>
          <text x="${CAPTION.x + CAPTION.w / 2}" y="${CAPTION.y + 82}">מאחוריו —</text>
          <text x="${CAPTION.x + CAPTION.w / 2}" y="${CAPTION.y + 112}">החרפושיות, אז הפרחים,</text>
          <text x="${CAPTION.x + CAPTION.w / 2}" y="${CAPTION.y + 136}">אז ציפורי המגלן:</text>
          <text x="${CAPTION.x + CAPTION.w / 2}" y="${CAPTION.y + 166}">כך מדברת הדלת."</text>
        </g>` })}

      <g data-mount="bolts">
        ${open
          ? `<rect x="${DOOR.x + 4}" y="${DOOR.y + 4}" width="${DOOR.w - 8}" height="${DOOR.h - 8}" fill="#050301"/>
             <text x="${DOOR.x + DOOR.w / 2}" y="${DOOR.y + DOOR.h / 2}" text-anchor="middle" direction="rtl" font-size="16" fill="#5aa0d0" font-family="Heebo, 'Frank Ruhl Libre', var(--serif, Georgia, serif)">מעבר הלאה</text>`
          : `<rect x="${DOOR.x + 20}" y="${DOOR.y + 70}" width="${DOOR.w - 40}" height="70" rx="6" fill="#1a1206" stroke="#d4a72a" stroke-width="3" filter="url(#sk_drop)"/>
             <g font-family="var(--serif, Georgia, serif)" font-size="38" fill="#f2d774" text-anchor="middle">
               ${d.map((v, i) => `<text x="${DOOR.x + 48 + i * 50}" y="${DOOR.y + 120}">${v}</text>`).join('')}
             </g>
             <circle cx="${DOOR.x + DOOR.w / 2}" cy="${DOOR.y + 250}" r="30" fill="none" stroke="#d4a72a" stroke-width="4"/>
             ${Array.from({ length: 10 }, (_, i) => { const a = i / 10 * Math.PI * 2; const cx = DOOR.x + DOOR.w / 2, cy = DOOR.y + 250; return `<line x1="${cx + Math.cos(a) * 36}" y1="${cy + Math.sin(a) * 36}" x2="${cx + Math.cos(a) * 48}" y2="${cy + Math.sin(a) * 48}" stroke="#d4a72a" stroke-width="3" stroke-linecap="round"/>`; }).join('')}`}
      </g>

      ${open ? `<g data-mount="inset">
        <rect x="${NICHE.x - 6}" y="${NICHE.y - 6}" width="${NICHE.w + 12}" height="${NICHE.h + 12}" rx="8" fill="#000" opacity="0.5"/>
        <rect x="${NICHE.x}" y="${NICHE.y}" width="${NICHE.w}" height="${NICHE.h}" rx="6" fill="#0a0703" stroke="#d4a72a" stroke-width="2"/>
        ${amuletHere ? `<g transform="translate(${NICHE.x + NICHE.w / 2} ${NICHE.y + 74})"><g class="beckon"><ellipse cx="0" cy="0" rx="22" ry="28" fill="#2f6fb0" stroke="#f2d774" stroke-width="3"/><line x1="0" y1="-26" x2="0" y2="26" stroke="#f2d774" stroke-width="2"/><circle cx="0" cy="-32" r="9" fill="#f2d774"/></g></g>` : ''}
      </g>` : ''}

      <path d="M0 900 L0 850 Q800 890 1600 850 L1600 900 Z" fill="#050301"/>
    </svg>`;
  },

  hotspots(state) {
    const spots = [];
    const open = doorOpen(state);

    spots.push({ id: 'procession', ...FRIEZE, label: 'התהלוכה המצוירת',
      onInteract(game) {
        const html = `<p>המתים צועדים אל הדלת בשורה של דמויות מצוירות, וכולם פונים לכיוון שאליו הם הולכים — ימינה, אל עבר הדלת. ביניהם צועד <strong>מורה דרך בעל ראש תן</strong>.</p>
          <svg viewBox="0 0 ${PROCESSION.length * 58 + 40} 80" style="width:100%;height:auto;background:#d2b483;border-radius:6px" xmlns="http://www.w3.org/2000/svg">
            <line x1="10" y1="62" x2="${PROCESSION.length * 58 + 30}" y2="62" stroke="#6b4f22" stroke-width="2"/>
            ${friezeFigures(36, 42, 58)}
            <path d="M${PROCESSION.length * 58 + 14} 42 l14 0 l-6 -6 m6 6 l-6 6" stroke="#2e2210" stroke-width="2" fill="none"/>
          </svg>
          <p style="color:var(--text-dim); font-style:italic; margin-top:8px;">אפשר לספור אותם כאן בנחת. הכתובת שליד הדלת אומרת את מי מהם לספור.</p>`;
        game.journal.add('note_procession', { title: 'התהלוכה המצוירת (חדר המבוא)', category: 'note', html });
        game.dialog({ title: 'התהלוכה', wide: true, html });
      } });
    spots.push({ id: 'caption', ...CAPTION, label: 'הכתובת',
      onInteract(game) {
        game.journal.add('note_ante', { title: 'דלת חדר המבוא (הכתובת)', category: 'note',
          html: '<p>"התן מוביל את המתים אל הדלת. מנו את ההולכים מאחוריו — החרפושיות, אז הפרחים, אז ציפורי המגלן: כך מדברת הדלת."</p>' });
        game.say('"מנו את ההולכים מאחוריו." לא את כל הדמויות, אם כך — רק את הפמליה שהולכת בעקבות התן. הועתק לפנקס.');
      } });
    spots.push({ id: 'rubble', plate: 'הכניסה שקרסה', x: 140, y: 260, w: 520, h: 380, label: 'הכניסה שקרסה',
      onInteract(game) { game.say('טונות של אבן. תוכלי לחפור שבוע ורק לכלות את האוויר מהר יותר, מאיה. קדימה היא הדרך היחידה.'); } });

    if (!open) {
      spots.push({ id: 'door', x: DOOR.x, y: DOOR.y, w: DOOR.w, h: DOOR.h, label: 'דלת חתומה — שלוש טבעות',
        onInteract(game) { openDoor(game); } });
    } else {
      if (!(state.journal || []).some(e => e.id === 'amulet_ante')) {
        spots.push({ id: 'amulet', x: NICHE.x - 4, y: NICHE.y - 4, w: NICHE.w + 8, h: NICHE.h + 8, label: 'קמע בגומחה',
          onInteract(game) {
            game.journal.add('amulet_ante', { title: 'קמע חדר המבוא', category: 'sun', sign: 'חרפושית', sun: { rays: 2, letter: 'N' } });
            game.say('קמע מפאיאנס כחול עם חרפושית חרוטה על גבו: שני חרוזים לאורך שוליו, והאות N. הדלת הסתירה אותו היטב.');
            game.refreshScene();
          } });
      }
      spots.push({ id: 'doorway', x: DOOR.x, y: DOOR.y, w: DOOR.w, h: DOOR.h, label: 'המעבר הפתוח',
        onInteract(game) {
          if (!game.journal.has('amulet_ante')) {
            game.journal.add('amulet_ante', { title: 'קמע חדר המבוא', category: 'sun', sign: 'חרפושית', sun: { rays: 2, letter: 'N' } });
            game.say('בדרכך החוצה את לוקחת את הקמע מהגומחה: חרפושית על גבו, שני חרוזים, והאות N. הדלת המדומה בסוף תזדקק לו.');
            game.completeRoom({ delay: 3000 });
            return;
          }
          game.completeRoom({ delay: 600 });
        } });
    }
    return spots;
  },

  hints: [
    { text: 'הכתובת אינה מבקשת ממך לספור כל דמות. קראי את מי היא סופרת — ואז מצאי אותו בתוך התהלוכה.', cost: 60 },
    { text: 'הדמויות צועדות ימינה, אל הדלת, ולכן ההולכים מאחורי המדריך בעל ראש התן הם אלה שמשמאלו. ספרי רק אותם: חרפושיות, אז פרחים, אז ציפורי מגלן.', cost: 120 },
    { text: `מאחורי התן: ${ANSWER[0]} חרפושיות, ${ANSWER[1]} פרחים, ${ANSWER[2]} ציפורי מגלן. כווני את הטבעות ל-${ANSWER.join(', ')}.`, cost: 240 },
  ],
};

function openDoor(game) {
  const v = [game.getFlag('ante_d1') ?? 0, game.getFlag('ante_d2') ?? 0, game.getFlag('ante_d3') ?? 0];
  game.openPuzzle({
    id: 'ante_door',
    title: 'הדלת החתומה',
    render(body, api) {
      body.innerHTML = `
        ${plateHero('art/antechamber.webp', { x: DOOR.x + DOOR.w / 2, y: DOOR.y + DOOR.h / 2 })}
        <p class="puzzle-desc">שלוש טבעות חרטומים, כל אחת ממוספרת מ-0 עד 9.
        <em>"מנו את ההולכים מאחורי התן — החרפושיות, אז הפרחים, אז ציפורי המגלן."</em></p>
        <div class="puzzle-row" dir="ltr" id="ante-dials"></div>
        <div class="puzzle-row"><button class="btn btn-primary" id="ante-try">קבעי את הטבעות</button></div>
        <div class="puzzle-feedback"></div>`;
      const row = body.querySelector('#ante-dials');
      v.forEach((val, i) => {
        const dial = document.createElement('div');
        dial.className = 'dial';
        dial.innerHTML = `<button class="dial-btn" data-d="1">&#9650;</button><div class="dial-face">${val}</div><button class="dial-btn" data-d="-1">&#9660;</button>`;
        const face = dial.querySelector('.dial-face');
        dial.querySelectorAll('.dial-btn').forEach(btn => btn.addEventListener('click', () => {
          v[i] = (v[i] + Number(btn.dataset.d) + 10) % 10;
          face.textContent = v[i];
          face.classList.remove('tick'); void face.offsetWidth; face.classList.add('tick');
          game.playSfx('click');
          game.setFlag(`ante_d${i + 1}`, v[i]);
        }));
        row.appendChild(dial);
      });
      body.querySelector('#ante-try').addEventListener('click', () => {
        if (v[0] === ANSWER[0] && v[1] === ANSWER[1] && v[2] === ANSWER[2]) {
          game.setFlag('ante_doorOpen');
          game.playSfx('stone');
          api.solved({ message: 'הטבעות ננעלות בשלוש נקישות עמוקות. משקולות נגד צונחות אי-שם בתוך הקיר, והדלת נפתחת פנימה בחריקה — ולצידה מתגלה גומחה שהדלת עצמה הסתירה.' });
          game.refreshScene();
        } else if (v[0] === PROCESSION.filter(k => k === 'scarab').length && v[1] === PROCESSION.filter(k => k === 'lotus').length) {
          api.fail('הטבעות חורקות וקופצות חזרה. ספרת את התהלוכה כולה — הדלת רוצה רק את הפמליה שמאחורי המדריך.');
        } else {
          api.fail('הטבעות חורקות וקופצות חזרה. זה לא המספר שהכתובת מבקשת.');
        }
      });
    },
  });
}
