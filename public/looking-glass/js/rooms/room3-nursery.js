// סצנה 3 — חדר הילדים (יישור דרך המראה).
// הכרטיסייה של הצד השני מראה את ארבע הדמויות שלך כפי שהן עומדות בחדר הילדים שלו —
// והחדר שלו הוא תמונת מראה של שלך, ולכן הכרטיסייה נקראת מימין לשמאל עבורך.
// הלוחית על תיבת הנגינה שלך אומרת זאת. הפכי את הסדר שמקריאים לך.
//   דמויות עירות: ינשוף, ארנבת, גדרון, שועל     דמויות מראה: גדרון, ינשוף, שועל, ארנבת
// עירות (P1) מוצאת שבר מראה V (3).

import { getRole, isWaking, sideName, otherSideName } from '../role.js';
import { defs, backdrop, sideTag, sconce, tint } from '../glasskit.js';
import { dock, DOCK, shadow } from '../../../shared/js/scenekit.js';

const SLUG = 'nursery';
const ANIMALS = ['ינשוף', 'שועל', 'ארנבת', 'גדרון'];
const ANIMALS_EN = ['Owl', 'Fox', 'Hare', 'Wren'];
const TARGET = { p1: [0, 2, 3, 1], p2: [3, 0, 1, 2] };   // הסדר הנכון של הצד הזה
// מוצג כאן = הדמויות של השותף כפי שהן עומדות בחדר הזה (הפוך)
function cardFor(role) { return [...(role === 'p1' ? TARGET.p2 : TARGET.p1)].reverse(); }

function done(state) { return !!state.flags.nursery_done; }

export default {
  id: 'nursery',
  solution: role => TARGET[role].map(i => ANIMALS_EN[i]),
  lintStates: [{ label: 'נפתרה', flags: { nursery_done: true } }],
  get title() { return `${sideName()} · חדר הילדים`; },
  get intro() {
    return 'חדר ילדים ישן, אבק על סוס העץ, ותיבת נגינה עם ארבע דמויות מגולפות ומסתובבות. היא תנגן — ותפתח את מעבר ארון הצעצועים — רק כשכל הדמויות פונות לסדר הנכון. הסדר הזה מצויר על הכרטיסייה שבחדר השני, לא כאן, מאיה.';
  },

  scene(state) {
    const t = tint();
    const fin = done(state);
    const markHere = isWaking() && !state.journal.some(e => e.id === 'shard_v');
    const card = cardFor(getRole());
    const f = [state.flags.nursery_f0 ?? 0, state.flags.nursery_f1 ?? 0, state.flags.nursery_f2 ?? 0, state.flags.nursery_f3 ?? 0];

    return `
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>${defs(SLUG)}</defs>
      ${backdrop(SLUG)}
      ${sconce(SLUG, 160, 392, 'stand')}

      <!-- תיבת הנגינה וארבע הדמויות על השולחן הקטן -->
      <g data-mount="table">
        ${shadow(800, 770, 280, 16)}
        ${[600, 1000].map(x => `<rect x="${x - 8}" y="680" width="16" height="90" rx="3" fill="${t.wall1}" stroke="${t.accentDim}" stroke-width="2"/>`).join('')}
        <rect x="560" y="560" width="480" height="120" rx="12" fill="${t.panel}" stroke="${t.accentDim}" stroke-width="5"/>
        <rect x="650" y="686" width="300" height="30" rx="4" fill="url(#sk_brass)" stroke="#4f3b10" stroke-width="1.5"/>
        <text x="800" y="706" text-anchor="middle" direction="rtl" font-size="13" fill="#2a1d05" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif" font-style="italic">"מה שעומד משמאלך עומד מימין לזכוכית"</text>
        ${f.map((v, i) => `
          <g transform="translate(${640 + i * 110} 560)">
            <circle r="42" fill="${fin ? 'rgba(255,207,138,0.10)' : '#1a1626'}" stroke="${t.accentDim}" stroke-width="3"/>
            <text y="7" text-anchor="middle" direction="rtl" font-size="17" fill="${t.accent}" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">${ANIMALS[v]}</text>
            <text y="66" text-anchor="middle" font-size="12" fill="#9fa8bd" font-family="Consolas, monospace">${i + 1}</text>
          </g>`).join('')}
      </g>

      <!-- הכרטיסייה של השותף (כפי שדמויותיו עומדות בחדר הזה) בפנקס הכיס -->
      ${dock({ x: 1120, y: 170, w: 380, h: 230 }, `
        <text x="1310" y="212" text-anchor="middle" direction="rtl" font-size="16" fill="#4a3a22" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">${otherSideName()} — כפי שעומדות כאן</text>
        ${card.map((v, i) => `
          <g transform="translate(${1180 + i * 84} 300)">
            <circle r="32" fill="#efe6cf" stroke="#6b5a3a" stroke-width="2.5"/>
            <text y="6" text-anchor="middle" direction="rtl" font-size="15" fill="#26221a" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">${ANIMALS[v]}</text>
            <text y="52" text-anchor="middle" font-size="12" fill="#6b5a3a" font-family="Consolas, monospace">${i + 1}</text>
          </g>`).join('')}
        <text x="1310" y="384" text-anchor="middle" direction="rtl" font-size="13" fill="#6b5a3a" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">הקריאי את הארבע לשותף, 1 עד 4</text>`, { kind: 'notebook', title: 'פנקס כיס' })}

      ${markHere ? `
      <g class="beckon">
        <polygon points="1030,700 1075,692 1082,736 1060,770 1028,760 1020,724" fill="rgba(201,204,214,0.10)" stroke="#c9ccd6" stroke-width="2.5"/>
        <text x="1050" y="736" text-anchor="middle" font-size="18" fill="#dfe6f2" font-family="Consolas, monospace" font-weight="bold">3</text>
      </g>` : ''}

      ${sideTag()}
    </svg>`;
  },

  hotspots(state) {
    const spots = [];
    const role = getRole();

    spots.push({
      id: 'card', ...DOCK, label: `דמויות ${otherSideName()}, כפי שעומדות כאן`,
      onInteract(game) {
        const card = cardFor(role);
        const html = `<div class="cipher"><div class="cipher-title">${otherSideName()} — כרטיסיית תיבת נגינה</div>
          <p dir="ltr" style="text-align:center;font-size:20px;color:#f2ecdb;">${card.map((v, i) => `${i + 1}: ${ANIMALS[v]}`).join(' &nbsp; ')}</p></div>
          <div class="relay">אלה ארבע הדמויות של <strong>השותף</strong> כפי שהן עומדות בחדר <em>הזה</em> — אבל החדר הזה הוא המראה שלו. הקריאי לו אותן מ-1 עד 4; הלוחית שעל התיבה שלו תגלה לו מה לעשות עם הסדר.</div>`;
        game.journal.add('note_boxcard', { title: `כרטיסיית ${otherSideName()}`, category: 'note', html });
        game.dialog({ title: 'כרטיסיית תיבת הנגינה', html });
      },
    });

    if (role === 'p1' && !state.journal.some(e => e.id === 'shard_v')) {
      spots.push({
        id: 'shard_v', x: 1010, y: 680, w: 90, h: 110, label: 'שבר מראה',
        onInteract(game) {
          game.journal.add('shard_v', { title: 'חדר הילדים — בארגז הצעצועים', category: 'sun', sun: { rays: 3, letter: 'V' } });
          game.say('למטה בין קוביות העץ: שבר מראה, ממוספר 3, האות V. נשמר.');
          game.refreshScene();
        },
      });
    }

    if (!done(state)) {
      spots.push({
        id: 'box', x: 560, y: 540, w: 480, h: 150, label: 'תיבת הנגינה — ארבע דמויות',
        onInteract(game) { openBox(game); },
      });
    } else {
      spots.push({
        id: 'out', x: 560, y: 540, w: 480, h: 150, label: 'מעבר ארון הצעצועים',
        onInteract(game) {
          if (role === 'p1' && !game.journal.has('shard_v')) { game.say('יש שבר בארגז הצעצועים — קחי אותו לפני שתמשיכי.'); return; }
          game.completeRoom({ delay: 600 });
        },
      });
    }

    return spots;
  },

  hintContext() { return getRole(); },
  hints() {
    return [
      { text: 'הכרטיסייה של השותף מראה את ארבע הדמויות שלך — כפי שהן עומדות בחדר שלו. קראי את הלוחית שעל תיבת הנגינה שלך.', cost: 60 },
      { text: 'החדר שלו הוא המראה שלך: מה שעומד משמאלך עומד מימינו. בקשי שיקריא לך את הכרטיסייה 1 עד 4, והפכי את הסדר — הרביעית אצלו היא הראשונה אצלך.', cost: 120 },
      { text: isWaking() ? 'דמויות עירות: ינשוף, ארנבת, גדרון, שועל (Owl, Hare, Wren, Fox).' : 'דמויות מראה: גדרון, ינשוף, שועל, ארנבת (Wren, Owl, Fox, Hare).', cost: 240 },
    ];
  },
};

function openBox(game) {
  const role = getRole();
  const target = TARGET[role];
  const f = [game.getFlag('nursery_f0') ?? 0, game.getFlag('nursery_f1') ?? 0, game.getFlag('nursery_f2') ?? 0, game.getFlag('nursery_f3') ?? 0];

  game.openPuzzle({
    id: 'nursery_box',
    title: 'מתיחת תיבת הנגינה',
    render(body, api) {
      body.innerHTML = `
        <div class="puzzle-hero" style="background-image:url(art/pz-nursery.webp)"></div>
        <p class="puzzle-desc">סובבי כל דמות לחיה הנכונה. הסדר שלך מופיע על כרטיסיית השותף —
        בקשי ממנו להקריא לך את דמויות 1 עד 4 (ותזכרי שהמראה הופכת).</p>
        <div class="puzzle-row" id="nu-dials" dir="ltr"></div>
        <div class="puzzle-row"><button class="btn btn-primary" id="nu-try">נגני</button></div>
        <div class="puzzle-feedback"></div>`;
      const row = body.querySelector('#nu-dials');
      f.forEach((v, i) => {
        const dial = document.createElement('div');
        dial.className = 'dial';
        dial.innerHTML = `
          <button class="dial-btn" data-d="1">&#8635;</button>
          <div class="dial-face" style="font-size:16px;">${ANIMALS[v]}</div>
          <button class="dial-btn" data-d="-1">&#8634;</button>
          <div class="lever-label">דמות ${i + 1}</div>`;
        const face = dial.querySelector('.dial-face');
        dial.querySelectorAll('.dial-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            f[i] = (f[i] + Number(btn.dataset.d) + 4) % 4;
            face.textContent = ANIMALS[f[i]];
            face.classList.remove('tick'); void face.offsetWidth; face.classList.add('tick');
            game.playSfx('click');
            game.setFlag(`nursery_f${i}`, f[i]);
          });
        });
        row.appendChild(dial);
      });
      body.querySelector('#nu-try').addEventListener('click', () => {
        if (f.every((v, i) => v === target[i])) {
          game.setFlag('nursery_done');
          game.playSfx('solve');
          api.solved({ message: 'התיבה מצלצלת מנגינה זעירה ועקמומית וארון הצעצועים ננקש ונפתח אל המסדרון שמעבר, מאיה.' });
          game.refreshScene();
        } else {
          api.fail('המנגינה נתקעת — דמות אחת פונה לכיוון הלא נכון. בדקי את הכרטיסייה עם השותף.');
        }
      });
    },
  });
}
