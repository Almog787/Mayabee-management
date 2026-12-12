// ROOM 1 — The Oubliette. Tutorial difficulty.
// Puzzle: Edmund's verse grate — count crows (7), rats (4), chains (2),
// set the three numeral rings to VII / IV / II.

import { registerItems } from '../../../shared/js/items.js';
import { kitDefs, shadow } from '../../../shared/js/scenekit.js';

registerItems({
  candle_stub: {
    name: 'בדל נר חלב',
    description: 'חצי אצבע של שומן ופתיל מפויח. הוא מחכה ללהבה.',
    icon: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
      <rect x="18" y="16" width="12" height="22" rx="2" fill="#e8d9b0"/>
      <path d="M18 18 Q21 22 19 26 L18 26 Z" fill="#d9c493"/>
      <line x1="24" y1="16" x2="24" y2="10" stroke="#4a4a4a" stroke-width="2"/>
      <rect x="14" y="38" width="20" height="4" rx="2" fill="#8a6d1c"/>
    </svg>`,
  },
  bent_spoon: {
    name: 'כפית מינון כפופה',
    description: 'כפית מדידה שחוקה שעל קערתה חרוץ חריץ בודד. גרוטאה — כנראה.',
    icon: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="16" cy="14" rx="9" ry="7" fill="none" stroke="#9a9a8a" stroke-width="2.5"/>
      <path d="M22 19 Q30 26 34 38" fill="none" stroke="#9a9a8a" stroke-width="3" stroke-linecap="round"/>
      <line x1="13" y1="10" x2="16" y2="13" stroke="#9a9a8a" stroke-width="1.5"/>
    </svg>`,
  },
});

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX'];
const RINGS_SET = [6, 3, 1];   // VII, IV, II — crows, rats, chains

function grateOpen(state) { return !!state.flags.oubliette_grateOpen; }

// Sun-mark #1 sits on the footing stone of the wall, just left of the grate.
const SUN1 = { cx: 520, cy: 640 };

function carvedSun(cx, cy, rays) {
  const ray = (i, r0, r1, w) => {
    const a = (i / rays) * Math.PI * 2 - Math.PI / 2;
    return `<line x1="${cx + Math.cos(a) * r0}" y1="${cy + Math.sin(a) * r0}" x2="${cx + Math.cos(a) * r1}" y2="${cy + Math.sin(a) * r1}" stroke-width="${w}" stroke-linecap="round"/>`;
  };
  const all = (r0, r1, w) => Array.from({ length: rays }, (_, i) => ray(i, r0, r1, w)).join('');
  return `
    <g stroke="#06070b" fill="none" opacity="0.85" transform="translate(1.5 2)"><circle cx="${cx}" cy="${cy}" r="15" stroke-width="5"/>${all(21, 38, 5)}</g>
    <g stroke="#9aa1b3" fill="none" opacity="0.55"><circle cx="${cx}" cy="${cy}" r="15" stroke-width="2"/>${all(21, 38, 2)}</g>
    <g stroke="#c9a227" fill="none" opacity="0.7"><circle cx="${cx}" cy="${cy}" r="15" stroke-width="1.5" stroke-dasharray="6 5"/>${all(24, 34, 1.5)}</g>`;
}

export default {
  id: 'oubliette',
  solution: RINGS_SET.map(i => ROMAN[i]),
  title: 'בור השכחה',
  intro: 'מאיה, את מתעוררת על קש רטוב בתחתית גרון אבן. הרחק למעלה מרצד לפיד. הם אמרו: עם שחר, החבל. אבל בקיר שלידך, בכתב ידו הזהיר של איש זקן, מישהו השאיר... חרוזים.',

  scene(state) {
    const candleHere = !state.inventory.includes('candle_stub') && !state.flags.oubliette_candleTaken;
    const spoonHere = !state.inventory.includes('bent_spoon') && !state.flags.oubliette_spoonTaken;
    const open = grateOpen(state);

    return `
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>
        ${kitDefs()}
        <linearGradient id="gd_oub_wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#131725"/>
          <stop offset="0.55" stop-color="#232736"/>
          <stop offset="1" stop-color="#2e3242"/>
        </linearGradient>
        <radialGradient id="gd_oub_torch" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stop-color="rgba(255,169,77,0.55)"/>
          <stop offset="0.4" stop-color="rgba(255,169,77,0.22)"/>
          <stop offset="1" stop-color="rgba(255,169,77,0)"/>
        </radialGradient>
        <radialGradient id="gd_oub_floor" cx="0.5" cy="0.3" r="0.9">
          <stop offset="0" stop-color="#3d3627"/>
          <stop offset="0.6" stop-color="#2b2619"/>
          <stop offset="1" stop-color="#171410"/>
        </radialGradient>
        <linearGradient id="gd_oub_grate" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#3c4152"/>
          <stop offset="1" stop-color="#20242f"/>
        </linearGradient>
      </defs>

      <foreignObject x="0" y="0" width="1600" height="900"><video xmlns="http://www.w3.org/1999/xhtml" autoplay loop muted playsinline poster="art/oubliette.webp" style="width:100%;height:100%;object-fit:cover;display:block;"><source src="art/oubliette.mp4" type="video/mp4"/></video></foreignObject>

      <ellipse cx="800" cy="150" rx="340" ry="220" fill="url(#gd_oub_torch)" class="glow"/>

      <image href="art/oub-gallows.webp" x="230" y="179" width="300" height="222" preserveAspectRatio="xMidYMid meet" style="mix-blend-mode:screen"/>
      <image href="art/oub-rats.webp" x="1105" y="230" width="285" height="166" preserveAspectRatio="xMidYMid meet" style="mix-blend-mode:screen"/>
      <image href="art/oub-monk.webp" x="595" y="224" width="120" height="202" preserveAspectRatio="xMidYMid meet" style="mix-blend-mode:screen"/>

      <g data-mount="bolts">
        <image href="art/oub-chains.webp" x="952" y="168" width="135" height="300" preserveAspectRatio="xMidYMid meet" class="sway slow"/>
        ${[996, 1044].map(x => `<circle cx="${x}" cy="172" r="9" fill="url(#sk_iron)" stroke="#0b0c10" stroke-width="2"/><circle cx="${x}" cy="172" r="3" fill="#0b0c10"/>`).join('')}
      </g>

      <g font-family="Heebo, 'Frank Ruhl Libre', Palatino Linotype, Georgia, serif" font-size="25" data-mount="inset" text-anchor="middle">
        <text x="692" y="503" fill="#07080c" opacity="0.8">"ספרי את העורבים על עץ הגרדום..."</text>
        <text x="690" y="500" fill="#c3c9d6" opacity="0.62" style="mix-blend-mode:screen">"ספרי את העורבים על עץ הגרדום..."</text>
        <text x="860" y="536" fill="#c3c9d6" opacity="0.5" font-size="20" style="mix-blend-mode:screen">— א.</text>
      </g>

      <g>
        <ellipse cx="700" cy="742" rx="150" ry="64" fill="#0c0f18"/>
        ${open
          ? `<ellipse cx="700" cy="742" rx="132" ry="52" fill="#05070d"/>
             <path d="M582 742 a118 46 0 0 1 236 0" fill="none" stroke="#3c4152" stroke-width="10"/>
             <g transform="translate(818 700) rotate(24)"><image href="art/oub-grate.webp" x="-140" y="-86" width="280" height="172" preserveAspectRatio="none"/></g>`
          : `<image href="art/oub-grate.webp" x="580" y="662" width="240" height="156" preserveAspectRatio="none"/>
             <rect x="628" y="732" width="144" height="30" rx="8" fill="#161009" stroke="#57432a" stroke-width="2" opacity="0.92"/>
             <g font-family="Palatino Linotype, Georgia, serif" font-size="22" fill="#e8c85a" text-anchor="middle">
               <text x="662" y="755">${ROMAN[(state.flags.oubliette_r1 ?? 0)]}</text>
               <text x="700" y="755">${ROMAN[(state.flags.oubliette_r2 ?? 0)]}</text>
               <text x="738" y="755">${ROMAN[(state.flags.oubliette_r3 ?? 0)]}</text>
             </g>`}
      </g>

      <g class="beckon" data-mount="inset">
        ${carvedSun(SUN1.cx, SUN1.cy, 7)}
        <text x="${SUN1.cx}" y="${SUN1.cy + 58}" text-anchor="middle" font-size="24" fill="#e8c85a"
          font-family="Palatino Linotype, Georgia, serif">R</text>
      </g>

      <g data-mount="floor">
        ${shadow(1248, 826, 128, 16)}
        <image href="art/oub-board.webp" x="1128" y="694" width="240" height="146" preserveAspectRatio="xMidYMid meet"/>
        ${spoonHere ? `
        <g transform="translate(1318 742) rotate(18)">
          <path d="M8 6 q14 12 18 30" fill="none" stroke="#1a1a16" stroke-width="7" stroke-linecap="round" opacity="0.5" transform="translate(2 3)"/>
          <path d="M8 6 q14 12 18 30" fill="none" stroke="url(#sk_steel)" stroke-width="5" stroke-linecap="round"/>
          <ellipse cx="0" cy="0" rx="12" ry="8.5" fill="url(#sk_steel)" stroke="#2a2d35" stroke-width="1.5"/>
          <ellipse cx="-2" cy="-2" rx="6" ry="3.5" fill="#c9ced8" opacity="0.55"/>
          <line x1="-4" y1="3" x2="3" y2="-3" stroke="#1a1a16" stroke-width="1.5"/>
        </g>` : ''}
      </g>

      ${candleHere ? `
      <g data-mount="floor">${shadow(456, 866, 34, 7)}
      <image href="art/oub-candle.webp" x="430" y="758" width="52" height="112" preserveAspectRatio="xMidYMid meet" class="beckon"/></g>` : ''}

      <path d="M0 900 L0 840 Q800 920 1600 840 L1600 900 Z" fill="#05070d"/>
    </svg>`;
  },

  hotspots(state) {
    const spots = [];
    const open = grateOpen(state);

    spots.push({
      id: 'verse', x: 440, y: 460, w: 560, h: 100, label: 'חרוזיו של אדמונד',
      onInteract(game) {
        game.journal.add('note_verse', {
          title: 'חרוזו של אדמונד (קיר בור השכחה)',
          category: 'note',
          html: `<div class="parchment-note aged"><div class="note-title">חרוט באבן</div>
            <p>"ספרי את העורבים שעל עץ הגרדום,<br>
            ספרי את העכברושים החולקים את לחמי,<br>
            ספרי את השלשלאות שהחזיקו אותי לאבן הזאת —<br>
            סובבי אותן כך, ולכי בעקבות בריחתי.<br>
            <strong>סמני כל שמש לאורך הדרך.</strong> — אדמונד."</p></div>`,
        });
        game.dialog({
          title: 'חרוזים באבן',
          html: `<div class="parchment-note aged"><div class="note-title">כתב ידו הזהיר של איש זקן</div>
            <p>"ספרי את העורבים שעל עץ הגרדום,<br>
            ספרי את העכברושים החולקים את לחמי,<br>
            ספרי את השלשלאות שהחזיקו אותי לאבן הזאת —<br>
            סובבי אותן כך, ולכי בעקבות בריחתי.<br>
            <strong>סמני כל שמש לאורך הדרך.</strong> — אדמונד."</p></div>
            <p style="margin-top:14px; color: var(--text-dim); font-style: italic;">ארבעים שנה של פיח
            נחות בתוך האותיות. מי שלא היה אדמונד, הוא רצה שמישהו ימצא זאת. הועתק ליומן שלך, מאיה.</p>`,
        });
      },
    });

    spots.push({
      id: 'gallows', x: 250, y: 190, w: 260, h: 200, label: 'ציור גיר של גרדום',
      onInteract(game) {
        game.journal.add('note_gallows', {
          title: 'ציור גיר — עץ הגרדום',
          category: 'note',
          html: '<p>עץ גרדום עמוס ציפורים. את סופרת פעמיים ליתר ביטחון: <strong>שבעה עורבים</strong>.</p>',
        });
        game.say('עץ גרדום מצויר בגיר, עמוס ציפורים. את סופרת פעמיים כדי להיות בטוחה: שבעה עורבים.');
      },
    });

    spots.push({
      id: 'rats', x: 1120, y: 230, w: 260, h: 160, label: 'עכברושים בגיר',
      onInteract(game) {
        game.journal.add('note_rats', {
          title: 'ציור גיר — עכברושים ליד הכיכר',
          category: 'note',
          html: '<p>עכברושים מקיפים כיכר לחם מצוירת: <strong>ארבעה עכברושים</strong>, עם שפם והכול.</p>',
        });
        game.say('עכברושים מצוירים סביב כיכר לחם — לחמו שחלק עמם. ארבעה עכברושים, שפם והכול.');
      },
    });

    spots.push({
      id: 'monk', x: 590, y: 260, w: 130, h: 130, label: 'דמות בגיר',
      onInteract(game) {
        game.say('נזיר כורע, ברדס מופשל לאחור, פניו נשואות אל הלפיד. צויר בידי מי שהתגעגע להיות נזיר.');
      },
    });

    spots.push({
      id: 'chains', x: 930, y: 170, w: 180, h: 290, label: 'שלשלאות קיר',
      onInteract(game) {
        game.journal.add('note_chains', {
          title: 'שלשלאות הקיר',
          category: 'note',
          html: '<p><strong>שתי שלשלאות</strong>, שני אזיקים ריקים, מוברגים עמוק באבן. מי שענד אותם איננו מזמן.</p>',
        });
        game.say('שתי שלשלאות, שני אזיקים ריקים. הברגים הזילו ארבעים שנות חלודה במורד הקיר.');
      },
    });

    spots.push({
      id: 'sun1', x: SUN1.cx - 55, y: SUN1.cy - 50, w: 110, h: 130, label: 'שמש חרוטה',
      onInteract(game) {
        game.journal.add('sun1', {
          title: 'בור השכחה — לצד הסורג',
          category: 'sun',
          sun: { rays: 7, letter: 'R' },
        });
        game.say('שמש קטנה, חרוטה בסבלנות: שבע קרניים, ומתחתיה האות הלטינית R. "סמני כל שמש לאורך הדרך."');
      },
    });

    if (!state.inventory.includes('candle_stub') && !state.flags.oubliette_candleTaken) {
      spots.push({
        id: 'candle', x: 410, y: 780, w: 120, h: 90, label: 'משהו בקש',
        onInteract(game) {
          game.setFlag('oubliette_candleTaken');
          game.addItem('candle_stub', { from: { x: 462, y: 824 } });
          game.refreshScene();
        },
      });
    }

    spots.push({
      id: 'board', x: 1140, y: 690, w: 250, h: 110, label: 'קרש לחם',
      onInteract(game) {
        if (!state.inventory.includes('bent_spoon') && !state.flags.oubliette_spoonTaken) {
          game.setFlag('oubliette_spoonTaken');
          game.addItem('bent_spoon', { from: { x: 1318, y: 742 } });
          game.say('לצד הכיכר הכרסומה, כפית מינון כפופה — חריץ אחד שויף בקערתה. חפץ משונה להשאיר לאסיר.');
          game.refreshScene();
        } else {
          game.say('הכיכר קשה כאבן. לעכברושים שבציור הקיר יש לחם טוב יותר.');
        }
      },
    });

    spots.push({
      id: 'torch', x: 720, y: 20, w: 160, h: 200, label: 'הלפיד',
      onInteract(game) {
        game.say('גבוה מכדי להגיע. הוא צפה במאה אסירים ולא עזר לאף אחד מהם.');
      },
    });

    if (!open) {
      spots.push({
        id: 'grate', x: 550, y: 680, w: 300, h: 130, label: 'סורג ניקוז — טבעות ספרות',
        onInteract(game) { openGratePuzzle(game); },
      });
    } else {
      spots.push({
        id: 'grate_open', x: 550, y: 680, w: 300, h: 130, label: 'הדרך מטה',
        onInteract(game) {
          const gathered = [];
          if (!state.flags.oubliette_candleTaken) {
            game.setFlag('oubliette_candleTaken');
            game.addItem('candle_stub', { from: { x: 456, y: 820 }, silent: true });
            gathered.push('בדל הנר מתוך הקש');
          }
          if (!state.flags.oubliette_spoonTaken) {
            game.setFlag('oubliette_spoonTaken');
            game.addItem('bent_spoon', { from: { x: 1318, y: 742 }, silent: true });
            gathered.push('הכפית הכפופה שלצד הלחם');
          }
          if (!game.journal.has('sun1')) {
            game.journal.add('sun1', { title: 'בור השכחה — לצד הסורג', category: 'sun', sun: { rays: 7, letter: 'R' } });
            gathered.push('העתק מהיר של שמש שבע הקרניים שליד הסורג, עם האות R מתחתיה');
          }
          if (gathered.length) {
            game.say(`אסירה אינה משאירה דבר מאחור, מאיה. לפני שאת משלשלת את עצמך לפיר את לוקחת את ${gathered.join(' ואת ')}. "סמני כל שמש לאורך הדרך."`);
            game.completeRoom({ delay: 3200 });
            return;
          }
          game.completeRoom({ delay: 600 });
        },
      });
    }

    return spots;
  },

  hints: [
    { text: 'חרוזו של אדמונד הוא רשימה. לסורג יש שלוש טבעות. לרשימה יש סדר.', cost: 60 },
    { text: 'ספרי את מה שהחרוז מורה לספור: העורבים בציור הגיר, העכברושים בציור הגיר, השלשלאות שעל הקיר. שלוש ספירות, שלוש טבעות, באותו הסדר.', cost: 120 },
    { text: 'שבעה עורבים, ארבעה עכברושים, שתי שלשלאות: כווני את הטבעות ל-VII, IV, II.', cost: 240 },
  ],
};

function openGratePuzzle(game) {
  const values = [
    game.getFlag('oubliette_r1') ?? 0,
    game.getFlag('oubliette_r2') ?? 0,
    game.getFlag('oubliette_r3') ?? 0,
  ];

  game.openPuzzle({
    id: 'oubliette_grate',
    title: 'סורג החרוזים',
    render(body, api) {
      body.innerHTML = `
        <div class="puzzle-hero" style="background-image:url(art/pz-rings.webp)"></div>
        <p class="puzzle-desc">שלוש טבעות פליז, שעל כל אחת חרוט I עד IX, מקיפות את הניקוז.
        מעליהן ממתין חרוזו של אדמונד כמו מפתח ללא מנעול:
        <em>עורבים... עכברושים... שלשלאות... סובבי אותן כך.</em></p>
        <div class="puzzle-row" id="oub-dials" dir="ltr"></div>
        <div class="puzzle-row">
          <button class="btn btn-primary" id="oub-try">סובבי את הטבעות</button>
        </div>
        <div class="puzzle-feedback"></div>`;

      const row = body.querySelector('#oub-dials');
      values.forEach((v, i) => {
        const dial = document.createElement('div');
        dial.className = 'dial';
        dial.innerHTML = `
          <button class="dial-btn" data-d="1" aria-label="מעלה">&#9650;</button>
          <div class="dial-face">${ROMAN[v]}</div>
          <button class="dial-btn" data-d="-1" aria-label="מטה">&#9660;</button>`;
        const face = dial.querySelector('.dial-face');
        dial.querySelectorAll('.dial-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            values[i] = (values[i] + Number(btn.dataset.d) + 9) % 9;
            face.textContent = ROMAN[values[i]];
            face.classList.remove('tick');
            void face.offsetWidth;
            face.classList.add('tick');
            game.playSfx('click');
            game.setFlag(`oubliette_r${i + 1}`, values[i]);
          });
        });
        row.appendChild(dial);
      });

      body.querySelector('#oub-try').addEventListener('click', () => {
        if (RINGS_SET.every((n, i) => values[i] === n)) {
          game.setFlag('oubliette_grateOpen');
          game.playSfx('stone');
          api.solved({ message: 'עמוק בקיר משקולות-נגד זזות. הסורג מתרומם על ציר נסתר — מתחתיו פיר בור מים יבש, ומאחזי יד חצובים באבן. אדמונד נמלט כלפי מטה.' });
          game.refreshScene();
        } else {
          api.fail('הטבעות חורקות וקופצות חזרה. זו אינה הספירה שאליה התכוון אדמונד.');
        }
      });
    },
  });
}
