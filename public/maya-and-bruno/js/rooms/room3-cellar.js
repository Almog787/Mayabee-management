// ROOM 3 — The Clock & Milk Cellar (מרתף השעונים).
// Features swinging animated brass pendulum grandfather clock, flickering sconces,
// and interactive chiming milk bottles inside the inspection dialog.
// Step 1: Use Brass Cellar Key from Room 2 on iron wall cabinet -> Grandmother Ella's rule ("read clockwise from 12:00").
// Step 2: Inspect/chime 4 milk bottles: 12:00 -> M, 03:00 -> I, 06:00 -> L, 09:00 -> K => MILK.
// Reward: Silver Collar Seal #4 (Lantern sign, E, 4 bells).

import { kitDefs, panel, shadow, plateHero } from '../../../shared/js/scenekit.js';

const ALPHA = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const WORD = 'MILK';

const BOTTLES = [
  { label: '06:00', letter: 'L', angle: 180, freq: 523.25 },
  { label: '12:00', letter: 'M', angle: 0,   freq: 587.33 },
  { label: '03:00', letter: 'I', angle: 90,  freq: 659.25 },
  { label: '09:00', letter: 'K', angle: 270, freq: 783.99 },
];

function cabinetOpen(state) { return !!state.flags.cellar_cabinetOpen; }
function isOpen(state) { return !!state.flags.cellar_open; }

const SHELF = { x: 240, y: 170, w: 280, h: 350 };
const CABINET = { x: 730, y: 270, w: 210, h: 210 };
const CHEST = { x: 470, y: 560, w: 290, h: 230 };
const NICHE = { x: 860, y: 580, w: 130, h: 140 };
const EXIT = { x: 1080, y: 310, w: 220, h: 330 };
const CLOCK = { x: 1350, y: 220, w: 140, h: 340 };

function miniClock(angle, letter, label, x, y) {
  const rad = ((angle - 90) * Math.PI) / 180;
  const hx = Math.cos(rad) * 18;
  const hy = Math.sin(rad) * 18;
  return `<g transform="translate(${x} ${y})">
    <circle cx="0" cy="0" r="24" fill="#101628" stroke="#d9b150" stroke-width="2.2"/>
    <line x1="0" y1="0" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}" stroke="#f7de8a" stroke-width="3" stroke-linecap="round"/>
    <circle cx="0" cy="0" r="3" fill="#f7de8a"/>
    <text x="0" y="44" text-anchor="middle" font-size="14" fill="#e6ebf5" font-family="Consolas, monospace">${label}</text>
    <text x="0" y="-34" text-anchor="middle" font-size="22" fill="#f7de8a" font-family="Georgia, serif" font-weight="bold">${letter}</text>
  </g>`;
}

export default {
  id: 'cellar',
  solution: WORD,
  title: 'מרתף השעונים',
  intro: 'מדרגות האבן יורדות אל מרתף השעונים שמתחת למטבח, מאיה. מטוטלת נחושת מתנדנדת בקצב עקשן, ארבעה בקבוקי חלב מזכוכית מצלצלים קלות על המדף משמאל, וארון ברזל נעול ממתין על הקיר. ברונו מניח כפה על לחיו בדרמטיות: "אני יודע שהמילה האחרונה אצל סבתא שלך תמיד קשורה לארוחת לילה."',
  lintStates: [
    { label: 'cabinet', flags: { cellar_cabinetOpen: true } },
    { label: 'open', flags: { cellar_cabinetOpen: true, cellar_open: true } },
  ],

  scene(state) {
    const cab = cabinetOpen(state);
    const open = isOpen(state);
    const tagHere = open && !state.journal?.some?.(e => e.id === 'tag_cellar');
    const d = [0, 1, 2, 3].map(i => state.flags[`cl_d${i}`] ?? 0);

    return `
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>
        ${kitDefs()}
        <radialGradient id="mb_cl_lamp" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stop-color="rgba(255,180,82,0.45)"/><stop offset="1" stop-color="rgba(255,180,82,0)"/>
        </radialGradient>
      </defs>
      <image href="art/cellar.jpg" x="0" y="0" width="1600" height="900" preserveAspectRatio="xMidYMid slice"/>
      <ellipse cx="995" cy="540" rx="170" ry="138" fill="url(#mb_cl_lamp)" class="glow" data-fx="glow"/>
      <ellipse cx="620" cy="240" rx="135" ry="110" fill="url(#mb_cl_lamp)" class="flicker" data-fx="glow"/>

      ${panel({ x: 250, y: 120, w: 300, h: 136, material: 'darkwood', mount: 'bracket', rx: 6, body: `
        <g transform="translate(260 120)">
          ${BOTTLES.map((b, i) => miniClock(b.angle, b.letter, b.label, 38 + i * 68, 72)).join('')}
        </g>` })}

      <!-- Physical Glass Milk Bottles standing on wooden cellar shelf -->
      <g data-mount="floor">
        <rect x="250" y="458" width="276" height="18" rx="4" fill="url(#sk_darkwood)" stroke="#2a1d05" stroke-width="2"/>
        ${BOTTLES.map((b, i) => {
          const bx = 288 + i * 66;
          return `<g transform="translate(${bx} 388)">
            <rect x="-15" y="18" width="30" height="52" rx="6" fill="rgba(180,220,255,0.22)" stroke="#9fc3e6" stroke-width="1.8"/>
            <rect x="-12" y="34" width="24" height="32" rx="3" fill="rgba(244,240,224,0.88)"/>
            <rect x="-9" y="8" width="18" height="12" rx="3" fill="rgba(180,220,255,0.28)" stroke="#9fc3e6" stroke-width="1.6"/>
            <rect x="-10" y="3" width="20" height="7" rx="2" fill="#d9b150"/>
            <text x="0" y="56" text-anchor="middle" font-size="16" fill="#18213a" font-family="Georgia, serif" font-weight="bold">${b.letter}</text>
          </g>`;
        }).join('')}
      </g>

      <!-- Animated Grandfather Pendulum Clock -->
      <g data-mount="floor">
        ${shadow(CLOCK.x + 70, CLOCK.y + 332, 62, 12)}
        <rect x="${CLOCK.x + 12}" y="${CLOCK.y + 18}" width="116" height="312" rx="10" fill="url(#sk_darkwood)" stroke="#d9b150" stroke-width="2.4"/>
        <circle cx="${CLOCK.x + 70}" cy="${CLOCK.y + 82}" r="36" fill="#101628" stroke="#f7de8a" stroke-width="2.4"/>
        <line x1="${CLOCK.x + 70}" y1="${CLOCK.y + 82}" x2="${CLOCK.x + 70}" y2="${CLOCK.y + 58}" stroke="#f7de8a" stroke-width="3" stroke-linecap="round"/>
        <line x1="${CLOCK.x + 70}" y1="${CLOCK.y + 82}" x2="${CLOCK.x + 88}" y2="${CLOCK.y + 82}" stroke="#5ea3d9" stroke-width="2.4" stroke-linecap="round"/>
        <g class="mb-clock-sec">
          <line x1="${CLOCK.x + 70}" y1="${CLOCK.y + 82}" x2="${CLOCK.x + 70}" y2="${CLOCK.y + 52}" stroke="#ffbe5c" stroke-width="1.4" stroke-linecap="round"/>
        </g>
        <circle cx="${CLOCK.x + 70}" cy="${CLOCK.y + 82}" r="3.5" fill="#f7de8a"/>
        <rect x="${CLOCK.x + 34}" y="${CLOCK.y + 132}" width="72" height="170" rx="6" fill="#070a14" stroke="#6e531a" stroke-width="1.8"/>
        <g transform="translate(${CLOCK.x + 70} ${CLOCK.y + 140})"><g class="mb-pendulum">
          <line x1="0" y1="0" x2="0" y2="112" stroke="#d9b65a" stroke-width="3.5"/>
          <circle cx="0" cy="122" r="16" fill="url(#sk_brass)" stroke="#2a1d05" stroke-width="2"/>
        </g></g>
      </g>

      ${cab
        ? panel({ ...CABINET, material: 'parchment', mount: 'nails', rx: 4, body: `
          <g font-family="Heebo, Georgia, serif" fill="#2e2210" direction="rtl" text-anchor="middle">
            <text x="${CABINET.x + CABINET.w / 2}" y="${CABINET.y + 42}" font-size="16" font-weight="bold">פתק המרתף:</text>
            <text x="${CABINET.x + CABINET.w / 2}" y="${CABINET.y + 76}" font-size="14.5">"קראי את תוויות</text>
            <text x="${CABINET.x + CABINET.w / 2}" y="${CABINET.y + 104}" font-size="14.5">הבקבוקים לפי השעון:</text>
            <text x="${CABINET.x + CABINET.w / 2}" y="${CABINET.y + 136}" font-size="14.5">התחילי ב-12:00 ונעי</text>
            <text x="${CABINET.x + CABINET.w / 2}" y="${CABINET.y + 164}" font-size="14.5">עם כיוון המחוגים."</text>
          </g>` })
        : `<g data-mount="bolts">
            <rect x="${CABINET.x + 25}" y="${CABINET.y + 146}" width="160" height="40" rx="6" fill="#101628" stroke="#d9b150" stroke-width="2"/>
            <text x="${CABINET.x + 105}" y="${CABINET.y + 172}" text-anchor="middle" font-size="14" fill="#f7de8a" direction="rtl" font-family="Heebo, Georgia, serif">ארון נעול במפתח</text>
          </g>`}

      ${panel({ x: CHEST.x + 18, y: CHEST.y + 62, w: 254, h: 64, material: 'iron', mount: 'bolts', rx: 6, body: `
        ${open
          ? `<text x="${CHEST.x + 145}" y="${CHEST.y + 101}" text-anchor="middle" font-size="17" fill="#7cf0be" direction="rtl" font-family="Heebo, Georgia, serif">תיבה פתוחה</text>`
          : `<g font-family="Georgia, serif" font-size="26" fill="#f7de8a" text-anchor="middle">
              ${d.map((v, i) => `<text x="${CHEST.x + 62 + i * 55}" y="${CHEST.y + 103}">${ALPHA[v]}</text>`).join('')}
            </g>`}` })}

      ${open ? `<g data-mount="inset">
        <rect x="${NICHE.x}" y="${NICHE.y}" width="${NICHE.w}" height="${NICHE.h}" rx="8" fill="#0a0e1c" stroke="#f7de8a" stroke-width="2.5"/>
        ${tagHere ? `<g transform="translate(${NICHE.x + NICHE.w / 2} ${NICHE.y + 70})"><g class="beckon">
          <circle cx="0" cy="0" r="28" fill="#18213a" stroke="#f7de8a" stroke-width="3"/>
          <text x="0" y="9" text-anchor="middle" font-size="24" fill="#f7de8a" font-family="Georgia, serif" font-weight="bold">E</text>
        </g></g>` : ''}
      </g>` : ''}
    </svg>`;
  },

  hotspots(state) {
    const spots = [];
    const cab = cabinetOpen(state);
    const open = isOpen(state);

    spots.push({
      id: 'bottles', ...SHELF, label: 'בקבוקי החלב המצלצלים',
      onInteract(game) {
        const html = `<p>ארבעה בקבוקים מזכוכית עומדים על מדף העץ, ועל כל אחד תווית של שעון ואות. <strong>לחצי על כל בקבוק כדי להקשיב לצלצול הפליז שלו:</strong></p>
          <div style="display:flex;justify-content:center;flex-wrap:wrap;gap:14px;margin:14px 0;direction:ltr;">
            ${BOTTLES.map(b => `<button type="button" class="mb-bottle-card" data-freq="${b.freq}" data-letter="${b.letter}" data-label="${b.label}">
              <svg viewBox="0 0 40 58" width="36" height="50" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <rect x="13" y="4" width="14" height="6" rx="2" fill="#d9b150"/>
                <rect x="14" y="10" width="12" height="10" rx="2" fill="rgba(160,210,255,0.28)" stroke="#9fc3e6" stroke-width="1.4"/>
                <rect x="9" y="20" width="22" height="34" rx="5" fill="rgba(160,210,255,0.22)" stroke="#9fc3e6" stroke-width="1.6"/>
                <rect x="11" y="32" width="18" height="19" rx="3" fill="rgba(244,240,224,0.9)"/>
              </svg>
              <div style="font-size:24px;color:#f7de8a;font-weight:bold;font-family:Georgia,serif;">${b.letter}</div>
              <div style="font-size:13.5px;color:#9aa7c4;">${b.label}</div>
              <div style="font-size:12px;color:#7cf0be;">הקשיבי לצליל</div>
            </button>`).join('')}
          </div>
          <p id="mb-bottle-msg" style="color:var(--text-dim); text-align:center;">הסדר על המדף מעורבב — בדקי את הפתק שבארון הברזל כדי לדעת באיזו שעה מתחילים.</p>`;
        game.journal.add('note_cl_bottles', { title: 'תוויות הבקבוקים (מרתף)', category: 'note', html: '<p>ארבעת בקבוקי המרתף: 06:00 (L), 12:00 (M), 03:00 (I), 09:00 (K).</p>' });
        const modal = game.dialog({ title: 'בקבוקי החלב המצלצלים', wide: true, html });
        const msgEl = modal?.body?.querySelector?.('#mb-bottle-msg');
        modal?.body?.querySelectorAll?.('.mb-bottle-card').forEach(btn => {
          btn.addEventListener('click', () => {
            game.playBell(Number(btn.dataset.freq));
            modal.body.querySelectorAll('.mb-bottle-card').forEach(x => x.classList.remove('chiming'));
            btn.classList.add('chiming');
            if (msgEl) {
              msgEl.textContent = `צליל זכוכית צלול לשעה ${btn.dataset.label} (${btn.dataset.letter}). ברונו מטה אוזן: "אם היה שם באמת חלב ולא רק תיאוריה מוזיקלית, כבר הייתי מסודר."`;
            }
          });
        });
      },
    });

    spots.push({
      id: 'pendulum_clock', ...CLOCK, label: 'שעון האורלוגין המתנדנד',
      onInteract(game) {
        game.playBell(392);
        game.say('דינג עמוק משעון האורלוגין. ברונו מפהק באלגנטיות: "הבית הזה מכבד את הזמן כאילו הוא מנהל משרד. תזכירי לי לקחת הפסקת שינה של ארבע-עשרה שעות כשנסיים."');
      },
    });

    if (!cab) {
      spots.push({
        id: 'cabinet', ...CABINET, label: 'ארון הברזל הנעול',
        onInteract(game) {
          if (game.selectedItem === 'cellar_key' || game.hasItem('cellar_key')) {
            if (game.selectedItem === 'cellar_key') game.useSelected();
            else game.removeItem('cellar_key');
            game.setFlag('cellar_cabinetOpen');
            game.playSfx('unlock');
            game.journal.add('note_cl_rule', {
              title: 'פתק המרתף (הוראת השעון)', category: 'note',
              html: '<div class="parchment-note"><span class="mb-memo-stamp">סבתא אלה · ארון המרתף</span><p>"קראי את תוויות הבקבוקים לפי כיוון מחוגי השעון: התחילי ב-12:00 ונעי קדימה (12 &larr; 3 &larr; 6 &larr; 9). מי שמכבד את השעה יקבל את סוד התיבה."</p></div>',
            });
            game.say('מפתח הפליז מסתובב בנקישה מספקת! בפנים מונח פתק החממה והמרתף של סבתא אלה: "התחילי ב-12:00 ונעי עם כיוון השעון."');
            game.refreshScene();
          } else {
            game.say('ארון הברזל נעול בחותם קשיח. אולי הבאת מפתח קטן מהחממה בתיק שלך, מאיה?');
          }
        },
      });
    } else {
      spots.push({
        id: 'cabinet_note', ...CABINET, label: 'הוראת המרתף בארון',
        onInteract(game) {
          const html = '<div class="parchment-note"><span class="mb-memo-stamp">סבתא אלה · ארון המרתף</span><p>"קראי את תוויות הבקבוקים לפי כיוון מחוגי השעון: התחילי בשעה <strong>12:00</strong> ונעי קדימה (12 &rarr; 3 &rarr; 6 &rarr; 9)."</p></div><p style="color:var(--text-dim);margin-top:8px;">ברונו מביט בפתק בעין חשדנית: <em>"שימי לב שהכל פה מסודר סביב האותיות של התזונה שלי, אבל בלי קערה אחת לרפואה."</em></p>';
          game.journal.add('note_cl_rule', { title: 'פתק המרתף (הוראת השעון)', category: 'note', html });
          game.dialog({ title: 'הוראת השעון של סבתא אלה', html });
        },
      });
    }

    if (!open) {
      spots.push({
        id: 'chest', ...CHEST, label: 'תיבת העץ — מנעול ארבע אותיות',
        onInteract(game) { openChest(game); },
      });
    } else {
      if (!(state.journal || []).some(e => e.id === 'tag_cellar')) {
        spots.push({
          id: 'tag', x: NICHE.x - 4, y: NICHE.y - 4, w: NICHE.w + 8, h: NICHE.h + 8, label: 'חותם כסף מהתיבה',
          onInteract(game) {
            game.journal.add('tag_cellar', { title: 'חותם קולר — פנס', category: 'sun', sign: 'פנס', sun: { rays: 4, letter: 'E' } });
            game.say('ברונו רושם לעצמו עוד ניצחון מוסרי! חותם רביעי: סמל פנס, ארבעה פעמונים, והאות E.');
            game.refreshScene();
          },
        });
      }
      spots.push({
        id: 'exit', ...EXIT, label: 'מדרגות הגג',
        onInteract(game) {
          if (!game.journal.has('tag_cellar')) {
            game.journal.add('tag_cellar', { title: 'חותם קולר — פנס', category: 'sun', sign: 'פנס', sun: { rays: 4, letter: 'E' } });
          }
          game.say('עם חותם הפנס בכיס את מטפסת אחרי ברונו במדרגות הלולייניות אל גג הרעפים שמתחת לכוכבים.');
          game.completeRoom({ delay: 1600 });
        },
      });
    }
    return spots;
  },

  hints(state) {
    if (!cabinetOpen(state)) {
      return [
        { text: 'מאיה, הארון הקטן שעל הקיר נעול, וברונו מרחרח את המנעול שלו. מה הבאת מהחממה הקודמת?', cost: 60 },
        { text: 'פתחי את ארון הקיר באמצעות מפתח המרתף מהתיק שלך כדי לגלות את סדר הקריאה של בקבוקי החלב שעל המדף.', cost: 120 },
        { text: 'פתחי את ארון הברזל עם מפתח המרתף, ולאחר מכן קראי את הבקבוקים מ-12:00 עם כיוון השעון: MILK.', cost: 240 },
      ];
    }
    return [
      { text: 'על המדף יש ארבעה בקבוקים, ועל כל אחד מסומנים שעה ואות. סדרי אותם לפי ההוראה שמצאת בארון.', cost: 60 },
      { text: 'השעות שעל הבקבוקים הן 12:00, 03:00, 06:00 ו-09:00. סדרי אותן עם כיוון השעון מהשעה שתים-עשרה.', cost: 120 },
      { text: '12:00 הוא M, 03:00 הוא I, 06:00 הוא L, ו-09:00 הוא K. הזיני MILK במנעול התיבה.', cost: 240 },
    ];
  },
};

function openChest(game) {
  const v = [0, 1, 2, 3].map(i => game.getFlag(`cl_d${i}`) ?? 0);
  game.openPuzzle({
    id: 'cellar_chest',
    title: 'מנעול תיבת המרתף',
    render(body, api) {
      body.innerHTML = `
        ${plateHero('art/cellar.jpg', { x: CHEST.x + CHEST.w / 2, y: CHEST.y + CHEST.h / 2 })}
        <p class="puzzle-desc">ארבע טבעות אותיות מפליז. קראי את ארבעת בקבוקי החלב לפי סדר מחוגי השעון החל מהשעה 12:00.</p>
        <div class="puzzle-row" dir="ltr" id="cl-dials"></div>
        <div class="puzzle-row"><button class="btn btn-primary" id="cl-try">פתחי את התיבה</button></div>
        <div class="puzzle-feedback"></div>`;
      const row = body.querySelector('#cl-dials');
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
          game.setFlag(`cl_d${i}`, v[i]);
        }));
        row.appendChild(dial);
      });
      body.querySelector('#cl-try').addEventListener('click', () => {
        const w = v.map(x => ALPHA[x]).join('');
        if (w === WORD) {
          game.setFlag('cellar_open');
          game.playSfx('unlock');
          api.solved({ message: 'MILK — כמובן! ברונו מביט בתיבה באישור שקט: "לסבתא אלה לפחות יש טעם בקוד סודי. קחי את התג, ממשיכים לגג."' });
          game.refreshScene();
        } else {
          api.fail('הטבעות תקועות, מאיה. בדקי שוב את השעות על ארבעת הבקבוקים בכיוון השעון מ-12:00.');
        }
      });
    },
  });
}
