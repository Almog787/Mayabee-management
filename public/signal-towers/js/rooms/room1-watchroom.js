// סצנה 1 — חדר התצפית (היכרות · צירוף בהצלבה).
// הקוד של כל פתח סערה כתוב על קיר המגדל השני.
//   מערב = 3-7-1 (כתוב על הקיר המזרחי / מסך P2)
//   מזרח = 5-2-8 (כתוב על הקיר המערבי / מסך P1)
// המגדל המערבי (P1) מוצא את לוחית הכיוון S (מחט NE).

import { getRole, isWest, towerName, otherTowerName } from '../role.js';
import { defs, backdrop, rainOutside, interior, bearingOf, towerTag } from '../scenekit.js';
import { panel, shadow } from '../../../shared/js/scenekit.js';

const SLUG = 'watch';
const OTHER_CODE = { p1: '5 · 2 · 8', p2: '3 · 7 · 1' };
const MY_CODE = { p1: [3, 7, 1], p2: [5, 2, 8] };

const FLOOR = 700;
const WIN = { x: 1010, y: 110, w: 360, h: 330 };
const SLATE = { x: 250, y: 200, w: 340, h: 180 };
const DESK_FOOT = 760;
const DOOR = { x: 650, y: 300, w: 270, h: 400 };
const DIALS_Y = 560;
const NEWEL = { x: 948, y: 450, w: 38 };
const MARK = { x: 922, y: 515, w: 90, h: 90 };

function hatchOpen(state) { return !!state.flags.watchroom_hatchOpen; }

export default {
  id: 'watchroom',
  get title() { return `${towerName()} · חדר התצפית`; },
  get intro() {
    return isWest()
      ? 'המנורה המערבית כבויה, מאיה, והאונייה "מרידיאן" כבר קרובה מדי לשוניות הבז. המדרגות למעלה חסומות בפתח הסערה — והקוד שלו אינו בשום מקום בחדר הזה. איפשהו מעבר למים, השותף שלך קורא אותו מהקיר שלו ממש עכשיו.'
      : 'סלע הגנט רועד עם כל גל, מאיה. המנורה המזרחית קרה, פתח המדרגות נעול, והקוד שלו אינו כתוב בשום מקום שעינייך רואות. השותפה שלך בצוק הנגדי יכולה לקרוא אותו — אם רק תדברו.';
  },

  scene(state) {
    const open = hatchOpen(state);
    const markHere = isWest() && !state.journal.some(e => e.id === 'mark_s');
    const relayCode = OTHER_CODE[getRole()];

    return `
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>${defs(SLUG)}</defs>
      ${backdrop(SLUG)}
      ${interior(SLUG, { window: { ...WIN, shape: 'arch' }, floorY: FLOOR })}

      <g clip-path="url(#${SLUG}_win)">
        <circle cx="1270" cy="330" r="5" fill="#ffd27a" class="flicker"/>
        <circle cx="1270" cy="330" r="14" fill="rgba(255,210,122,0.25)" class="glow"/>
      </g>

      ${panel({ ...SLATE, material: 'slate', mount: 'nails', body: `
        <text x="${SLATE.x + SLATE.w / 2}" y="${SLATE.y + 44}" text-anchor="middle" direction="rtl" font-size="18" fill="#c8d4dc" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">פתח ${otherTowerName()}</text>
        <text x="${SLATE.x + SLATE.w / 2}" y="${SLATE.y + 116}" text-anchor="middle" font-size="50" fill="#eef2f4" font-family="Consolas, monospace" letter-spacing="8">${relayCode}</text>
        <text x="${SLATE.x + SLATE.w / 2}" y="${SLATE.y + 154}" text-anchor="middle" direction="rtl" font-size="14" fill="#a9b6c0" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">הקריאי את הקוד לשותפך</text>` })}

      <g data-mount="floor">
        ${shadow(400, DESK_FOOT + 4, 190, 12)}
        <rect x="236" y="604" width="26" height="${DESK_FOOT - 604}" fill="#38290f"/>
        <rect x="538" y="604" width="26" height="${DESK_FOOT - 604}" fill="#38290f"/>
        <rect x="220" y="586" width="360" height="26" rx="5" fill="url(#sk_wood)" stroke="#1c120a" stroke-width="2"/>
        ${shadow(375, 588, 90, 5, 0.5)}
        <rect x="300" y="548" width="150" height="40" rx="3" fill="#e8dcc0" stroke="#8a7a50" stroke-width="1.5"/>
        <line x1="375" y1="548" x2="375" y2="588" stroke="#8a7a50" stroke-width="2"/>
        <g stroke="#8a7a50" stroke-width="2"><line x1="312" y1="562" x2="364" y2="562"/><line x1="312" y1="574" x2="360" y2="574"/><line x1="386" y1="562" x2="438" y2="562"/></g>
      </g>

      <g data-mount="floor">
        ${shadow(1470, FLOOR + 50, 90, 12)}
        <rect x="1462" y="80" width="18" height="${FLOOR - 80 - 120}" fill="url(#sk_iron)"/>
        <rect x="1400" y="${FLOOR - 130}" width="140" height="170" rx="10" fill="url(#sk_iron)" stroke="#0c0f13" stroke-width="4"/>
        <circle cx="1470" cy="${FLOOR - 60}" r="24" fill="#0a0d11" stroke="#3a4656" stroke-width="5"/>
      </g>

      ${open
        ? `<g data-mount="wall">
             <rect x="${DOOR.x}" y="${DOOR.y}" width="${DOOR.w}" height="${DOOR.h}" fill="#05070d"/>
             ${[0, 1, 2, 3, 4].map(i => `<rect x="${DOOR.x + 30 + i * 22}" y="${DOOR.y + DOOR.h - 40 - i * 60}" width="${DOOR.w - 60 - i * 44}" height="14" fill="#1a2029"/>`).join('')}
             <path d="M${DOOR.x + DOOR.w} ${DOOR.y} L${DOOR.x + DOOR.w + 40} ${DOOR.y - 14} L${DOOR.x + DOOR.w + 40} ${DOOR.y + DOOR.h + 12} L${DOOR.x + DOOR.w} ${DOOR.y + DOOR.h} Z" fill="url(#sk_iron)" stroke="#0c0f13" stroke-width="3"/>
           </g>`
        : panel({ ...DOOR, material: 'iron', mount: 'inset', body: `
            ${[0.25, 0.75].map(f => `<line x1="${DOOR.x + 8}" y1="${DOOR.y + DOOR.h * f}" x2="${DOOR.x + DOOR.w - 8}" y2="${DOOR.y + DOOR.h * f}" stroke="#0c0f13" stroke-width="6"/>`).join('')}
            <g font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif" text-anchor="middle">
              <text x="${DOOR.x + DOOR.w / 2}" y="${DIALS_Y - 50}" direction="rtl" font-size="15" fill="#9fc7dd">פתח הסערה</text>
              ${[0, 1, 2].map(i => `
                <circle cx="${DOOR.x + DOOR.w / 2 + (i - 1) * 80}" cy="${DIALS_Y}" r="34" fill="#141c26" stroke="#c9a227" stroke-width="4"/>
                <text x="${DOOR.x + DOOR.w / 2 + (i - 1) * 80}" y="${DIALS_Y + 10}" font-size="30" fill="#e8c85a" font-family="Consolas, monospace">${state.flags['watchroom_d' + i] ?? 0}</text>`).join('')}
            </g>` })}

      <g data-mount="floor">
        <rect x="${NEWEL.x}" y="${NEWEL.y}" width="${NEWEL.w}" height="${FLOOR + 20 - NEWEL.y}" rx="4" fill="url(#sk_darkwood)" stroke="#0b0703" stroke-width="2"/>
        <rect x="${NEWEL.x - 6}" y="${NEWEL.y - 12}" width="${NEWEL.w + 12}" height="16" rx="4" fill="url(#sk_darkwood)" stroke="#0b0703" stroke-width="2"/>
      </g>

      ${markHere ? `
      <g class="beckon">
        <circle cx="${NEWEL.x + NEWEL.w / 2}" cy="560" r="20" fill="url(#sk_brass)" stroke="#c9a227" stroke-width="3"/>
        <text x="${NEWEL.x + NEWEL.w / 2}" y="567" text-anchor="middle" font-size="16" fill="#2a1d05" font-family="Consolas, monospace" font-weight="bold">${bearingOf(2)}</text>
      </g>` : ''}

      ${towerTag()}
      ${rainOutside(SLUG)}
    </svg>`;
  },

  hotspots(state) {
    const spots = [];
    const open = hatchOpen(state);

    spots.push({
      id: 'plaque', ...SLATE, label: `קוד פתח הסערה של ${otherTowerName()}`,
      onInteract(game) {
        const code = OTHER_CODE[getRole()];
        const html = `<div class="chartcard"><div class="chart-title">פתח הסערה — ${otherTowerName()}</div>
          <p>כתוב בגיר על הקיר שלך, בכתב ידו של השומר האחרון:</p>
          <p dir="ltr" style="font-size:30px;letter-spacing:8px;color:#fff6df;text-align:center;">${code}</p></div>
          <div class="relay">זהו קוד פתח הסערה של <strong>השותף שלך</strong>, לא שלך. הקריאי לו אותו.</div>`;
        game.journal.add('note_plaque_w', { title: `קוד הפתח של ${otherTowerName()}`, category: 'note', html });
        game.dialog({ title: `פתח ${otherTowerName()}`, html });
      },
    });

    spots.push({
      id: 'log', x: 230, y: 530, w: 300, h: 90, label: 'יומן התצפיתן',
      onInteract(game) {
        const html = `<div class="logbook aged"><div class="log-title">יומן משמרת — פתוח</div>
          <p>"…בלילה שבו איבדנו את ה<em>קורמורן</em>, שתי האלומות לא הסכימו אפילו פעם אחת.
          גאס עף בינינו עד שהתרוקן מכוח וזה לא הספיק. שומר אחד במגדל אחד אינו מספיק.
          הוא זקוק לשניים ש<strong>ידברו</strong>."</p></div>`;
        game.journal.add('note_cormorant', { title: 'יומן משמרת — הקורמורן', category: 'note', html });
        game.dialog({ title: 'יומן התצפיתן', html });
      },
    });

    spots.push({
      id: 'window', ...WIN, label: 'חלון הסערה',
      onInteract(game) {
        game.say(isWest()
          ? 'שם בחוץ, מעבר לשוניות הבז, מנורת ה"מרידיאן" מיטלטלת נמוכה ופראית. היא איבדה את ההגה. היא עדיין לא איבדה את קור הרוח.'
          : 'מעבר לסלע הגנט ה"מרידיאן" מתנדנדת, מנורתה מהבהבת. כל גל מטיח אותה קרוב יותר אל שיני המפרץ.');
      },
    });

    spots.push({
      id: 'stove', x: 1400, y: FLOOR - 130, w: 140, h: 170, label: 'התנור הקר',
      onInteract(game) { game.say('גחלים כבויות. אין זמן להבעיר אש הלילה — האש החשובה נמצאת מאה רגל למעלה, ועדיין כבויה.'); },
    });

    if (isWest() && !state.journal.some(e => e.id === 'mark_s')) {
      spots.push({
        id: 'mark_s', ...MARK, label: 'לוחית כיוון מפליז',
        onInteract(game) {
          game.journal.add('mark_s', { title: 'המגדל המערבי — עמוד המעקה', category: 'sun', sun: { rays: 2, letter: 'S' } });
          game.say(`לוחית מצפן קטנה מפליז, מוברגת לעמוד המעקה: מחטה מצביעה אל ${bearingOf(2)}, ותחתיה האות S. אחת מתוך שש — והכתר שבפסגה יצטרך את כולן.`);
          game.refreshScene();
        },
      });
    }

    if (!open) {
      spots.push({
        id: 'hatch', ...DOOR, label: 'פתח הסערה — שלוש חוגות',
        onInteract(game) { openHatch(game); },
      });
    } else {
      spots.push({
        id: 'stair', ...DOOR, label: 'המדרגות למעלה',
        onInteract(game) {
          if (isWest() && !game.journal.has('mark_s')) {
            game.say('לפני שאת עולה, מאיה — על עמוד המעקה מוברגת לוחית כיוון מפליז. קחי אותה; תזדקקי לכל השש בפסגה.');
            return;
          }
          game.completeRoom({ delay: 600 });
        },
      });
    }

    return spots;
  },

  hintContext() { return getRole(); },
  hints() {
    return [
      { text: 'קוד הפתח שלך אינו כתוב בשום מקום במגדל שלך. אבל הקיר שלך מציין את פתח הסערה של השותף שלך — ולכן הקיר שלו מציין את שלך. שאלי אותו.', cost: 60 },
      { text: 'הקריאי לשותף שלך את הקוד שעל הקיר שלך (זה הקוד שלו). לאחר מכן כווני את שלוש החוגות שלך לקוד שהוא מקריא לך בחזרה.', cost: 120 },
      { text: isWest() ? 'הפתח המערבי שלך הוא 3 - 7 - 1.' : 'הפתח המזרחי שלך הוא 5 - 2 - 8.', cost: 240 },
    ];
  },
};

function openHatch(game) {
  const role = getRole();
  const target = MY_CODE[role];
  const vals = [
    game.getFlag('watchroom_d0') ?? 0,
    game.getFlag('watchroom_d1') ?? 0,
    game.getFlag('watchroom_d2') ?? 0,
  ];

  game.openPuzzle({
    id: 'watchroom_hatch',
    title: 'פתח הסערה',
    render(body, api) {
      body.innerHTML = `
        <div class="puzzle-hero" style="background-image:url(art/pz-dials.webp)"></div>
        <p class="puzzle-desc">שלוש חוגות פליז, 0–9. הקוד של המגדל הזה <em>אינו</em> על הקיר שלך —
        הוא נמצא אצל השותף שלך. שאלי אותו מה כתוב על הקיר שלו לגבי פתח ${towerName()}.</p>
        <div class="puzzle-row" id="wh-dials" dir="ltr"></div>
        <div class="puzzle-row"><button class="btn btn-primary" id="wh-try">פתחי את הבריח</button></div>
        <div class="puzzle-feedback"></div>`;
      const row = body.querySelector('#wh-dials');
      vals.forEach((v, i) => {
        const dial = document.createElement('div');
        dial.className = 'dial';
        dial.innerHTML = `
          <button class="dial-btn" data-d="1" aria-label="למעלה">&#9650;</button>
          <div class="dial-face">${v}</div>
          <button class="dial-btn" data-d="-1" aria-label="למטה">&#9660;</button>`;
        const face = dial.querySelector('.dial-face');
        dial.querySelectorAll('.dial-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            vals[i] = (vals[i] + Number(btn.dataset.d) + 10) % 10;
            face.textContent = String(vals[i]);
            face.classList.remove('tick'); void face.offsetWidth; face.classList.add('tick');
            game.playSfx('click');
            game.setFlag(`watchroom_d${i}`, vals[i]);
          });
        });
        row.appendChild(dial);
      });
      body.querySelector('#wh-try').addEventListener('click', () => {
        if (vals[0] === target[0] && vals[1] === target[1] && vals[2] === target[2]) {
          game.setFlag('watchroom_hatchOpen');
          game.playSfx('unlock');
          api.solved({ message: 'הבריח מזנק לאחור והפתח נאנק כלפי מעלה. אוויר מדרגות קר זורם מטה. קולו של השותף שלך היה המפתח.' });
          game.refreshScene();
        } else {
          api.fail('הבריח מחזיק מעמד. זה אינו הקוד של המגדל הזה — בדקי שוב עם השותף שלך.');
        }
      });
    },
  });
}
