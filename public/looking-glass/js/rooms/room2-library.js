// סצנה 2 — הספרייה (צופן מפוצל; שני חצאי מראה של יומן).
// מילת המנעול של כל צד היא רצף סמלים שרק העמוד של הצד השני מפענח.
//   קוד עירות ◆●▲■ -> (עמוד A של המראה) -> MOTH   (עירות מזינה)
//   קוד מראה  ★✚♦♥ -> (עמוד B של העירות) -> VEIL  (מראה מזינה)
// מראה (P2) מוצאת שבר מראה E (2).

import { getRole, isWaking, sideName } from '../role.js';
import { defs, backdrop, sideTag, sconce, tint } from '../glasskit.js';
import { dock, DOCK, panel } from '../../../shared/js/scenekit.js';

const SLUG = 'library';
const MY_CODE = { p1: ['◆', '●', '▲', '■'], p2: ['★', '✚', '♦', '♥'] };   // הקוד של הצד הזה (להקראה לשותף)
const MY_PAGE = {                                                          // העמוד שבידי הצד הזה (מפענח את הקוד של השותף)
  p1: { title: 'יומן — עמוד B', map: { '★': 'V', '✚': 'E', '♦': 'I', '♥': 'L' } },
  p2: { title: 'יומן — עמוד A', map: { '◆': 'M', '●': 'O', '▲': 'T', '■': 'H' } },
};
const MY_ANSWER = { p1: 'MOTH', p2: 'VEIL' };

const BAY = { x: 104, y: 260, w: 150, h: 506 };
const LOCK = { x: 112, y: 372, w: 134, h: 330 };
const PAGE = { x: 0, y: 0, w: 320, h: 210 };
const SHARD = { x: 1150, y: 560, w: 90, h: 95 };

function done(state) { return !!state.flags.library_done; }

export default {
  id: 'library',
  lintStates: [{ label: 'נפתרה', flags: { library_done: true } }],
  get title() { return `${sideName()} · הספרייה`; },
  get intro() {
    return 'הספרייה, מהרצפה עד התקרה עמוסה בספרים, וביניהם מנעול חקוק בסמלים מוזרים. יומן מונח פתוח — אבל רק חצי ממנו נמצא בצד שלך של הזכוכית, מאיה. החצי השני אצל השותף שלך, ואף צופן לא נקרא בלי השני.';
  },

  scene(state) {
    const t = tint();
    const fin = done(state);
    const markHere = getRole() === 'p2' && !state.journal.some(e => e.id === 'shard_e');
    const code = MY_CODE[getRole()];
    return `
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>${defs(SLUG)}</defs>
      ${backdrop(SLUG)}
      ${sconce(SLUG, 697, 446)}

      <!-- מנעול הסמלים בארונית הספרים השמאלית -->
      ${fin ? `
      <g data-mount="wall">
        <rect x="${BAY.x}" y="${BAY.y}" width="${BAY.w}" height="${BAY.h}" fill="#050308"/>
        <rect data-fx="light" x="${BAY.x + 10}" y="${BAY.y + 20}" width="${BAY.w - 20}" height="${BAY.h - 30}" fill="${isWaking() ? 'rgba(255,207,138,0.08)' : 'rgba(159,168,189,0.10)'}"/>
        <path d="M${BAY.x + BAY.w} ${BAY.y} L${BAY.x + BAY.w + 46} ${BAY.y - 24} L${BAY.x + BAY.w + 46} ${BAY.y + BAY.h + 26} L${BAY.x + BAY.w} ${BAY.y + BAY.h} Z" fill="url(#sk_darkwood)" stroke="#0b0703" stroke-width="3"/>
      </g>` : panel({ ...LOCK, material: 'brass', mount: 'bolts', body: `
        <text x="${LOCK.x + LOCK.w / 2}" y="${LOCK.y + 30}" text-anchor="middle" direction="rtl" font-size="14" fill="#2a1d05" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">מנעול סמלים</text>
        ${code.map((m, i) => `
          <rect x="${LOCK.x + 30}" y="${LOCK.y + 48 + i * 68}" width="${LOCK.w - 46}" height="54" rx="5" fill="#140f06" stroke="#4f3b10" stroke-width="2"/>
          <text x="${LOCK.x + 17}" y="${LOCK.y + 80 + i * 68}" text-anchor="middle" font-size="13" fill="#2a1d05" font-family="Consolas, monospace">${i + 1}</text>
          <text x="${LOCK.x + 30 + (LOCK.w - 46) / 2}" y="${LOCK.y + 87 + i * 68}" text-anchor="middle" font-size="34" fill="${t.accent}">${m}</text>`).join('')}` })}

      <!-- עמוד היומן של הצד הזה בתוך פנקס הכיס -->
      ${dock(PAGE, `
        <text x="${PAGE.x + PAGE.w / 2}" y="${PAGE.y + 34}" text-anchor="middle" direction="rtl" font-size="22" fill="#6b4f2c" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">${MY_PAGE[getRole()].title}</text>
        ${Object.entries(MY_PAGE[getRole()].map).map(([k, v], i) => `
          <text x="${PAGE.x + 110}" y="${PAGE.y + 74 + i * 34}" text-anchor="middle" font-size="26" fill="#26221a">${k}</text>
          <text x="${PAGE.x + 160}" y="${PAGE.y + 72 + i * 34}" text-anchor="middle" font-size="18" fill="#6b5a3a" font-family="Georgia, serif">=</text>
          <text x="${PAGE.x + 210}" y="${PAGE.y + 74 + i * 34}" text-anchor="middle" font-size="26" fill="#26221a" font-family="Georgia, serif">${v}</text>`).join('')}`, { kind: 'notebook', title: 'פנקס כיס' })}

      ${markHere ? `
      <g class="beckon">
        <polygon points="1180,632 1185,586 1203,576 1216,598 1211,632" fill="rgba(201,204,214,0.14)" stroke="#c9ccd6" stroke-width="2.5"/>
        <text x="1198" y="616" text-anchor="middle" font-size="16" fill="#dfe6f2" font-family="Consolas, monospace" font-weight="bold">2</text>
      </g>` : ''}

      ${sideTag()}
    </svg>`;
  },

  hotspots(state) {
    const spots = [];
    const role = getRole();

    if (!done(state)) {
      spots.push({
        id: 'lock', ...LOCK, label: 'מנעול הסמלים',
        onInteract(game) { openLock(game); },
      });
    }

    spots.push({
      id: 'diary', ...DOCK, label: 'עמוד היומן שבידייך',
      onInteract(game) {
        const page = MY_PAGE[role];
        const rows = Object.entries(page.map).map(([k, v]) =>
          `<tr><td style="padding:3px 20px;color:#f2ecdb;font-size:22px;">${k}</td><td style="padding:3px 20px;color:#c9ccd6;">${v}</td></tr>`).join('');
        const html = `<div class="cipher"><div class="cipher-title">${page.title}</div>
          <table dir="ltr" style="margin:0 auto;font-family:Consolas,monospace;">${rows}</table></div>
          <div class="relay">הדף הזה מפענח את הסמלים של <strong>השותף</strong>, מאיה. כשהוא מקריא לך ארבעה סמלים, חפשי כל אחד מהם והקריאי לו את האותיות — לפי הסדר הן מאייתות את המילה שלו.</div>`;
        game.journal.add('note_diarypage', { title: page.title, category: 'note', html });
        game.dialog({ title: page.title, html });
      },
    });

    if (role === 'p2' && !state.journal.some(e => e.id === 'shard_e')) {
      spots.push({
        id: 'shard_e', ...SHARD, label: 'שבר מראה',
        onInteract(game) {
          game.journal.add('shard_e', { title: 'ספרייה — בספרים שעל שולחן הקריאה', category: 'sun', sun: { rays: 2, letter: 'E' } });
          game.say('שבר מראה, תחוב בתוך ספר על שולחן הקריאה כמו סימנייה: ממוספר 2, האות E. נשמר.');
          game.refreshScene();
        },
      });
    }

    if (done(state)) {
      spots.push({
        id: 'out', ...BAY, label: 'מעבר ארון הספרים',
        onInteract(game) {
          if (role === 'p2' && !game.journal.has('shard_e')) { game.say('שבר מראה מוסתר בין הספרים שעל השולחן — קחי אותו לפני שתצאי.'); return; }
          game.completeRoom({ delay: 600 });
        },
      });
    }

    return spots;
  },

  hintContext() { return getRole(); },
  hints() {
    return [
      { text: 'חצי היומן שלך מפענח את הסמלים של השותף, לא את שלך. הקריאי לו את ארבעת סמלי המנעול שלך; פענחי את שלו עבורו.', cost: 60 },
      { text: 'ארבעה סמלים, ארבע אותיות. הקריאי את הסמלים שלך בקול; השותף ימצא כל אחד בעמוד שלו ויקריא לך את המילה. עשי אותו דבר עבורו.', cost: 120 },
      { text: isWaking() ? 'הסמלים שלך מאייתים MOTH.' : 'הסמלים שלך מאייתים VEIL.', cost: 240 },
    ];
  },
};

function openLock(game) {
  const answer = MY_ANSWER[getRole()];
  const code = MY_CODE[getRole()];
  game.journal.add('note_marks', { title: 'סמלי המנעול (המילה שלך)', category: 'note', html: `<div class="cipher"><div class="cipher-title">סמלי המנעול</div>
    <p dir="ltr" style="text-align:center;font-size:34px;letter-spacing:10px;color:#f2ecdb;">${code.join(' ')}</p></div>
    <div class="relay">חצי היומן שלך מפענח את סמלי <strong>השותף</strong>, לא את אלה. הקריאי את הארבעה האלה לשותף; העמוד שלו הופך אותם למילה שלך.</div>` });
  game.openPuzzle({
    id: 'library_lock',
    title: 'מנעול הסמלים',
    render(body, api) {
      body.innerHTML = `
        <div class="puzzle-hero" style="background-image:url(art/pz-diary.webp)"></div>
        <p class="puzzle-desc">הקריאי את סמלי המנעול לשותף; עמוד היומן שלו יהפוך אותם למילה בת ארבע אותיות באנגלית. הזיני אותה כאן.</p>
        <p dir="ltr" style="text-align:center;font-size:34px;letter-spacing:12px;color:#f2ecdb;margin:4px 0 10px;">${code.join(' ')}</p>
        <div class="puzzle-row">
          <input class="puzzle-input" id="lb-word" dir="ltr" maxlength="4" autocomplete="off"
            placeholder="4 אותיות" style="text-transform:uppercase;letter-spacing:8px;text-align:center;width:180px;" />
        </div>
        <div class="puzzle-row"><button class="btn btn-primary" id="lb-try">הזנת המילה</button></div>
        <div class="puzzle-feedback"></div>`;
      const input = body.querySelector('#lb-word');
      const submit = () => {
        const v = (input.value || '').trim().toUpperCase();
        if (v === answer) {
          game.setFlag('library_done');
          game.playSfx('solve');
          api.solved({ message: 'הפין זוהר ושוקע, ואגף הספרייה כולו נפתח על ציר נסתר, נושף אוויר קר מהמסדרון.' });
          game.refreshScene();
        } else {
          api.fail('הסמלים נשארים כבויים. בדקי שוב את הפענוח עם השותף.');
        }
      };
      body.querySelector('#lb-try').addEventListener('click', submit);
      input.addEventListener('keydown', (e) => { if (e.key === 'Enter') submit(); });
    },
  });
}
