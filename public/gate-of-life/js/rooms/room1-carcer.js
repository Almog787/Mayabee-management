// תא 1 — הקרקר (הצינוק). רמת היכרות.
// חידה: השיר של פליקס הוא אקרוסטיכון — האותיות הפותחות של השורות מאייתות ARENA —
// ומנעול האותיות של הדלת כולל חמישה גלגלים המסתובבים בין A E N R S V.
// מלמד שימוש בחפץ על נקודת עניין: המגרד מרים את סבכת הניקוז -> טסרה 1 (קסדת-ביצה, "S").

import { registerItems } from '../../../shared/js/items.js';
import { kitDefs, shadow } from '../../../shared/js/scenekit.js';

registerItems({
  strigil: {
    name: 'סטריגיליס (מגרד ארד)',
    description: 'מגרד ארד כפוף להסרת שמן ואבק מהעור. גרוטאה מבית המרחץ. אבל שטוח. וחזק.',
    icon: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 40 L22 22 Q26 12 36 10 Q40 10 39 14 Q34 16 30 24 L18 42 Z"
        fill="#b8893a" stroke="#5c3a12" stroke-width="2" stroke-linejoin="round"/>
      <path d="M24 22 Q28 13 36 11" stroke="#e8d0a0" stroke-width="1.5" fill="none"/>
      <rect x="10" y="38" width="10" height="6" rx="3" fill="#6b4f2c"/>
    </svg>`,
  },
});

const RING_LETTERS = ['A', 'E', 'N', 'R', 'S', 'V'];

// פריסה — הלוח (art/carcer.webp) מצייר את דלת האלון + הלפיד שעל הקיר השמאלי,
// הקיר האחורי, החלון המסורג (ימין למעלה) ורצפת הקש.
const VERSE = { x: 530, y: 300 };
const MAN_DX = 140;
const DOOR = {
  lock: { x: 262, y: 420 },
  gap: 'M372 120 L404 128 L404 780 L372 792 Z',
};

export default {
  id: 'carcer',
  lintStates: [{ label: 'פתוח', flags: { carcer_lockOpen: true, carcer_grateOpen: true } }],
  title: 'הקרקר (הצינוק)',
  intro: 'את מתעוררת בקש שאינו שלך, מאיה, בתא שהסוהר כינה "הקרקר הישן" בסיפוק של אדם המתייק בעיה על המדף; ודרך האבן שמתחת לרגלייך עולה נהמתם הממושכת של שמונים אלף צופים שבאו לצפות במשחקים שיסתיימו, בצהריים, בך.',

  scene(state) {
    const lockOpen = !!state.flags.carcer_lockOpen;
    const grateOpen = !!state.flags.carcer_grateOpen;
    const strigilHere = !state.flags.carcer_strigilTaken;

    return `
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>
        ${kitDefs()}
        <linearGradient id="gd_car_wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#241f1a"/>
          <stop offset="1" stop-color="#332b23"/>
        </linearGradient>
        <linearGradient id="gd_car_floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#2b2318"/>
          <stop offset="1" stop-color="#171209"/>
        </linearGradient>
        <radialGradient id="gd_car_shaft" cx="0.5" cy="0" r="1">
          <stop offset="0" stop-color="rgba(232,207,150,0.35)"/>
          <stop offset="1" stop-color="rgba(232,207,150,0)"/>
        </radialGradient>
        <radialGradient id="gd_car_torch" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stop-color="rgba(255,169,77,0.55)"/>
          <stop offset="1" stop-color="rgba(255,169,77,0)"/>
        </radialGradient>
      </defs>

      <foreignObject x="0" y="0" width="1600" height="900"><video xmlns="http://www.w3.org/1999/xhtml" autoplay loop muted playsinline poster="art/carcer.webp" style="width:100%;height:100%;object-fit:cover;display:block;"><source src="art/carcer.mp4" type="video/mp4"/></video></foreignObject>

      <!-- חום על הלפיד המצויר שליד הדלת (קיר שמאל) -->
      <ellipse cx="150" cy="372" rx="120" ry="110" fill="url(#gd_car_torch)" class="glow"/>

      <!-- השיר של פליקס, חרוט בטיח הקיר האחורי -->
      <g font-family="Palatino Linotype, Georgia, serif" font-style="italic" font-size="18" data-mount="inset">
        ${['All my days I counted grains…', 'Remember: sand forgets…', 'Every door they locked…', 'Nothing holds the man…', 'Ask the walls…'].map((t, i) => `
          <text x="${VERSE.x + 1.5}" y="${VERSE.y + 28 + i * 36 + 1.5}" fill="#0a0705" opacity="0.8">${t}</text>
          <text x="${VERSE.x}" y="${VERSE.y + 28 + i * 36}" fill="#d9caa0" opacity="0.62" style="mix-blend-mode:screen">${t}</text>`).join('')}
        <text x="${VERSE.x + 250}" y="${VERSE.y + 214}" font-size="16" fill="#c9a227" opacity="0.8">— F.</text>
      </g>

      <!-- אזיקים על הקיר, על שני ברגי ברזל -->
      <g stroke="#453a2e" stroke-width="7" fill="none" data-mount="bolts" transform="translate(${MAN_DX} 0)">
        <circle cx="760" cy="318" r="6" fill="#2a2620" stroke="none"/><circle cx="820" cy="318" r="6" fill="#2a2620" stroke="none"/>
        <path d="M760 320 q0 40 -24 56"/>
        <path d="M820 320 q0 40 24 56"/>
        <circle cx="732" cy="386" r="17"/>
        <circle cx="848" cy="386" r="17"/>
      </g>

      <!-- מנעול האותיות על דלת האלון בקיר השמאלי -->
      <g data-mount="bolts">
        ${lockOpen
          ? `<path d="${DOOR.gap}" fill="#050302"/>
             <path d="${DOOR.gap}" fill="none" stroke="rgba(232,207,150,0.3)" stroke-width="3"/>
             <text x="${DOOR.lock.x + 40}" y="${DOOR.lock.y + 30}" text-anchor="middle" direction="rtl" font-size="15" fill="#e8cf96" class="flicker"
               font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">פתוחה</text>`
          : `<rect x="${DOOR.lock.x}" y="${DOOR.lock.y}" width="80" height="54" rx="6" fill="url(#sk_brass)" stroke="#4f3b10" stroke-width="2" filter="url(#sk_drop)"/>
             ${[0, 1, 2, 3, 4].map(i => `<rect x="${DOOR.lock.x + 8 + i * 13.5}" y="${DOOR.lock.y + 14}" width="10" height="24" rx="2" fill="#2a1d05"/>`).join('')}
             <g class="beckon"><ellipse cx="${DOOR.lock.x + 40}" cy="${DOOR.lock.y + 27}" rx="46" ry="40" fill="url(#gd_car_torch)"/></g>`}
      </g>

      <!-- דרגש הקש, שמאל למטה -->
      <g>
        <image href="art/car-pallet.webp" x="108" y="694" width="360" height="150" preserveAspectRatio="xMidYMid meet"/>
        ${strigilHere ? `<g class="beckon"><path d="M300 742 L332 720 Q340 714 346 716" stroke="#d8b46a" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="300" cy="744" r="5" fill="#e8d0a0"/></g>` : ''}
      </g>

      <!-- סבכת הניקוז, מרכז-ימין למטה -->
      <g>
        ${grateOpen
          ? `<ellipse cx="915" cy="774" rx="86" ry="30" fill="#050302"/>
             <image href="art/car-grate.webp" x="948" y="700" width="150" height="120" transform="rotate(-22 1023 760)" preserveAspectRatio="xMidYMid meet"/>`
          : `<image href="art/car-grate.webp" x="812" y="712" width="206" height="122" preserveAspectRatio="xMidYMid meet"/>`}
      </g>

      <!-- עצמות קטנות בפינה הרחוקה -->
      <g data-mount="floor" stroke="#cfc6b4" stroke-width="4" stroke-linecap="round" opacity="0.7">
        <path d="M80 620 l44 12 M100 644 l40 -6 M136 626 l16 18"/>
        <circle cx="70" cy="616" r="7" fill="#cfc6b4" stroke="none"/>
      </g>

      <!-- חול נושר מן הלוחות מלמעלה -->
      <g fill="#c9a45f" opacity="0.35">
        <circle cx="620" cy="120" r="2" class="float"/>
        <circle cx="660" cy="200" r="1.6" class="float" style="animation-delay:-2s"/>
        <circle cx="588" cy="260" r="1.4" class="float" style="animation-delay:-4s"/>
      </g>

      <path d="M0 900 L0 862 Q800 906 1600 862 L1600 900 Z" fill="#0a0705"/>
    </svg>`;
  },

  hotspots(state) {
    const spots = [];
    const lockOpen = !!state.flags.carcer_lockOpen;

    spots.push({
      id: 'verse', x: VERSE.x - 14, y: VERSE.y - 10, w: 330, h: 230, label: 'כתובת חרוטה בטיח',
      onInteract(game) {
        const html = `<div class="wax-tablet"><div class="tab-title">חרוט עמוק בטיח</div>
          <em class="tab-carve" dir="ltr" style="display:block;text-align:left;">
          <strong>A</strong>ll my days I counted grains instead of hours.<br>
          <strong>R</strong>emember: sand forgets each man it swallows.<br>
          <strong>E</strong>very door they locked, I learned the hinges of.<br>
          <strong>N</strong>othing holds the man the sand has taught.<br>
          <strong>A</strong>sk the walls; the walls were paid to answer.<br><br>
          — F.</em>
          <p style="margin-top:10px;opacity:0.88;"><strong>תרגום:</strong> את ימיי ספרתי גרגרים במקום שעות / זכרי: החול שוכח כל אדם שהוא בולע / כל דלת שנעלו, למדתי את ציריה / דבר אינו עוצר את מי שהחול לימד אותו / שאלי את הקירות; הקירות שולמו כדי להשיב.<br><em>— פ'. "קראי אותי לאורך השוליים (האותיות הפותחות)."</em></p></div>`;
        game.journal.add('note_verse', { title: 'השיר של פליקס (הקרקר)', category: 'note', html });
        game.dialog({ title: 'השיר שעל הקיר', html });
      },
    });

    if (!state.flags.carcer_strigilTaken) {
      spots.push({
        id: 'pallet', x: 110, y: 690, w: 350, h: 130, label: 'דרגש הקש',
        onInteract(game) {
          game.setFlag('carcer_strigilTaken');
          game.addItem('strigil', { from: { x: 370, y: 730 } });
          game.say('מתחת לקש את מוצאת סטריגיליס עקום מארד — הכלי שבית המרחץ משאיל לך כדי לגרד מעצמך את האבק. גרוטאה, אבל שטוחה וחזקה. את לוקחת אותו איתך, מאיה.');
          game.refreshScene();
        },
      });
    }

    if (!state.journal.some(e => e.id === 'token1')) {
      spots.push({
        id: 'drain', x: 810, y: 720, w: 210, h: 110, label: 'סבכת הניקוז',
        onInteract(game) {
          if (game.selectedItem === 'strigil') {
            game.setFlag('carcer_grateOpen');
            game.playSfx('stone');
            game.journal.add('token1', {
              title: 'מתחת לסבכת הקרקר', category: 'sun',
              sun: { rays: 3, letter: 'S', emblem: 'egg-helm' },
            });
            game.say('הסטריגיליס מחליק לחריץ ומניף את הסבכה כלפי מעלה. מתחתיה תקועה טסרה מעצם — תג-שם של גלדיאטור. הסמל החרוט הוא קסדת-ביצה חלקה; והאות, בכתב נקי של נגר, היא S. פליקס מעולם לא השאיר סימן במקום ששומר יטאטא.');
            game.refreshScene();
          } else {
            game.say('סבכת ברזל שקועה באבן. אצבעותייך לא מוצאות אחיזה בחריץ — חפץ שטוח וחזק יכול להרים אותה. יש נצנוץ של עצם למטה בחשכה.');
          }
        },
      });
    }

    spots.push({
      id: 'window', plate: 'החלון המסורג', x: 1160, y: 60, w: 260, h: 150, label: 'החלון המסורג',
      onInteract(game) {
        game.say('גבוה ומסורג, ודרכו השמיים והשאגה. השמש מטפסת. כשהיא עומדת בדיוק מעל הראש, המעליות יורדות לקחת את הנידונים — את עצמך, מאיה, שרטטת את לוח הזמנים הזה בימים טובים יותר.');
      },
    });

    spots.push({
      id: 'manacles', x: 700 + MAN_DX, y: 290, w: 180, h: 130, label: 'אזיקים ישנים',
      onInteract(game) {
        game.say('פתוחים בחלודה, למרבה המזל. מי שענד אותם לאחרונה איננו כבר זמן רב. הקיר סביבם מלוטש לגמרי בגובה הכתפיים, כמו אבן שנשחקת כשאדם נשען עליה וממתין.');
      },
    });

    spots.push({
      id: 'bones', x: 40, y: 570, w: 150, h: 110, label: 'עצמות קטנות',
      onInteract(game) {
        game.say('עצמות ישנות בפינה — קטנות מכדי להיות של אדם. לסת של כלב, לפי הצורה. מעבר לסורגים, האריה שולח בך מבט ארוך ונעלב, כאילו אומר: ואת עוד ספרת.');
      },
    });

    spots.push({
      id: 'door', x: 220, y: 260, w: 190, h: 520,
      label: lockOpen ? 'הדלת הפתוחה' : 'הדלת הכבולה בשרשרת',
      onInteract(game) {
        if (!lockOpen) { openLetterLock(game); return; }
        if (!game.hasItem('strigil')) {
          game.say('זיכרון שנשמע כמו מנהל העבודה שלך: שום דבר שאינו מוברג לרצפה לא נשאר מאחור. הקש עדיין מסתיר חפץ שטוח ושימושי.');
          return;
        }
        if (!game.journal.has('token1')) {
          game.say('האריה צועד לתוך פתח הדלת ומתיישב שם, בלתי ניתן להזזה כמו ניירת ממשלתית. "הניקוז. פליקס מעולם לא השאיר סימן במקום ששומר יטאטא." אפשר להתווכח עם אריה. את בוחרת שלא.');
          return;
        }
        game.say('הדלת הישנה נפתחת על צירים שפליקס שימן פעם, אל אפלולית הלפידים של מסדרון הנשקייה.');
        game.completeRoom({ delay: 700 });
      },
    });

    return spots;
  },

  onEnter(game) {
    if (!game.getFlag('carcer_gusMet')) {
      game.setFlag('carcer_gusMet');
      game.say('משהו עצום צועד בשקט מעבר לסורגים ומתיישב מחוץ לתא שלך: אריה, זקן ואדיר, אוזנו האחת קרועה. "אפשר לקרוא לי גאס," הוא אומר, כאילו אריות מדברים — ומסתבר שכן. "מאיה, הכרת את העבודה של פליקס. הוא בנה את הדלת הזו. קראי את הקיר והיא תיפתח." הוא אינו אריה שנמלט, הוא מוסיף; הוא אריה שהניירת שלו שגויה.');
    }
  },

  hints: [
    { text: 'המנעול מבקש מילה והקיר מבקש קוראת — השיר הזה חתום בידי אדם שפתח את הדלת הזו לפנייך.', cost: 60 },
    { text: 'קראי את השיר לאורך השוליים השמאליים: האות הראשונה של כל שורה, מלמעלה למטה, חמישה גלגלים.', cost: 120 },
    { text: 'A-R-E-N-A. והניפי את סבכת הניקוז עם הסטריגיליס לפני שאת יוצאת.', cost: 240 },
  ],
};

function openLetterLock(game) {
  const values = [0, 0, 0, 0, 0];

  game.openPuzzle({
    id: 'carcer_lock',
    title: 'מנעול האותיות',
    render(body, api) {
      body.innerHTML = `
        <div class="puzzle-hero" style="background-image:url(art/pz-lock.webp)"></div>
        <p class="puzzle-desc">מנעול אותיות של סוחר, שסוהר שאינו יודע קרוא וכתוב זכה בו בקוביות
        וקשר לכאן — בדיוק מה שסמך עליו האיש שקבע את המילה. חמישה גלגלים; לחצי על גלגל כדי לקדם אותו לאות הבאה.</p>
        <div class="ring-row" id="car-rings" dir="ltr"></div>
        <div class="puzzle-row"><button class="btn btn-primary" id="car-try">משכי בשרשרת</button></div>
        <div class="puzzle-feedback"></div>`;

      const row = body.querySelector('#car-rings');
      values.forEach((v, i) => {
        const ring = document.createElement('button');
        ring.className = 'ring';
        ring.textContent = RING_LETTERS[v];
        ring.addEventListener('click', () => {
          values[i] = (values[i] + 1) % RING_LETTERS.length;
          ring.textContent = RING_LETTERS[values[i]];
          ring.classList.remove('tick'); void ring.offsetWidth; ring.classList.add('tick');
          game.playSfx('click');
        });
        row.appendChild(ring);
      });

      body.querySelector('#car-try').addEventListener('click', () => {
        const word = values.map(v => RING_LETTERS[v]).join('');
        if (word === 'ARENA') {
          game.setFlag('carcer_lockOpen');
          game.playSfx('unlock');
          api.solved({ message: 'הגלגלים ננעלים במקומם בחמש אנחות קטנות והשרשרת מחליקה מתוך הלולאות כנחש מבוהל. "הנה," אומר האריה בלי להרים מבט. "הבדיחה האהובה על פליקס. המילה לחול פותחת את הדרך החוצה ממנו."' });
          game.refreshScene();
        } else {
          api.fail('הגלגלים נתקעים. המילה שגויה, והשרשרת יודעת את זה.');
        }
      });
    },
  });
}
