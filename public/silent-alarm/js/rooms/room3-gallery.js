// סצנה 3 — גלריית השיש / רשת הלייזר (פענוח — אחת רואה, השני קורא מהספר).
// כל שחקנית רואה ספירות הבהובים שאינה יכולה למפות, ומחזיקה את העמוד להבהובים של השני.
//   היד רואה ספירות לייזר [1,2,3,4]; עמוד A של העין {1:S,2:A,3:F,4:E} -> היד מזינה SAFE
//   העין רואה ספירות אזעקה [4,1,3,2]; עמוד B של היד {1:A,2:K,3:R,4:D} -> העין מזינה DARK
// היד (P1) אוספת פין כספת d (מיקום 4, ספרה 4).

import { getRole, isHand, roleName } from '../role.js';
import { dock, DOCK } from '../../../shared/js/scenekit.js';
import { defs, backdrop, ambient, roleTag } from '../heistkit.js';

const SLUG = 'gal';
const MY_COUNTS = { p1: [1, 2, 3, 4], p2: [4, 1, 3, 2] };
const MY_PAGE = {
  p1: { 1: 'A', 2: 'K', 3: 'R', 4: 'D' },
  p2: { 1: 'S', 2: 'A', 3: 'F', 4: 'E' },
};
const MY_ANSWER = { p1: 'SAFE', p2: 'DARK' };

function isSolved(state) { return !!state.flags.gallery_solved; }

export default {
  id: 'gallery',
  get title() { return `${roleName()} · גלריית השיש`; },
  get intro() {
    return isHand()
      ? 'גלריית השיש הארוכה, ורשת של לייזרים אדומים בינך לבין הדלת המרוחקת. את רואה את הקרניים מהבהבות במקבצים — אבל המפה שהופכת את המקבצים האלה לנתיב בטוח נמצאת על הקונסולה של השותף. הקריאי לו את הספירות; הוא יקריא לך את המילה, מאיה.'
      : 'לוח האזעקה מפטפט — רצף הבהובים שאין לך מקרא עבורו. אבל שרטוט הרשת שעל הקונסולה שלך מפענח את הלייזרים שהיד בוהה בהם. כל אחת מכן רואה קוד שאינה יכולה לקרוא ומחזיקה את הספר עבור השני. החליפו בשני הכיוונים, מאיה.';
  },

  scene(state) {
    const done = isSolved(state);
    const pinHere = isHand() && !state.journal.some(e => e.id === 'pin_d');
    const counts = MY_COUNTS[getRole()];
    const page = MY_PAGE[getRole()];

    return `
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>${defs(SLUG)}
        <style>@keyframes ${SLUG}_bl{0%,60%{opacity:1}61%,100%{opacity:0.15}} .${SLUG}_pip{animation:${SLUG}_bl 1.4s steps(1) infinite;}</style>
      </defs>
      ${backdrop(SLUG)}

      <!-- משדר הלייזר (היד) או לוח האזעקה (העין) -->
      <g>
        <rect x="520" y="470" width="220" height="120" rx="10" fill="#0b141c" stroke="${isHand() ? '#ff3b57' : '#7cffb2'}" stroke-width="3"/>
        <text x="630" y="506" text-anchor="middle" direction="rtl" font-size="14" fill="#7f8a99" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">${isHand() ? 'משדר לייזר' : 'לוח אזעקה'}</text>
        <circle cx="630" cy="550" r="16" fill="${isHand() ? '#ff3b57' : '#7cffb2'}" class="${SLUG}_pip"/>
      </g>

      <!-- קריאת ספירות מוקלטות -->
      <g>
        <rect x="500" y="620" width="260" height="130" rx="8" fill="#0b141c" stroke="#57d6e6" stroke-width="2"/>
        <text x="630" y="654" text-anchor="middle" direction="rtl" font-size="14" fill="#8aa0b4" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">מקבצים מוקלטים</text>
        <text x="630" y="704" text-anchor="middle" font-size="30" fill="#eafff2" font-family="Consolas, monospace" letter-spacing="6">${counts.join('  ')}</text>
        <text x="630" y="734" text-anchor="middle" direction="rtl" font-size="12" fill="#7f8a99" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">הבהובים למקבץ · הקריאי לשותף</text>
      </g>

      <!-- עמוד הצופן עבור השותף -->
      ${dock({ x: 1080, y: 150, w: 440, h: 200 }, `
        <text x="1300" y="190" text-anchor="middle" direction="rtl" font-size="15" fill="${isHand() ? '#8aa0b4' : '#4f9c78'}" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">${isHand() ? 'מקרא אזעקה (עמוד לעין)' : 'שרטוט רשת (עמוד ליד)'}</text>
        <g font-family="Consolas, monospace" text-anchor="middle" font-size="20" fill="#e8e2d4">
          ${[1, 2, 3, 4].map((n, i) => `<text x="${1140 + i * 105}" y="250">${n} → ${page[n]}</text>`).join('')}
        </g>
        <text x="1300" y="312" text-anchor="middle" direction="rtl" font-size="13" fill="#7f8a99" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">הקריאי אות כשהשותף מקריא ספירה</text>`, { kind: isHand() ? 'tablet' : 'radio', title: isHand() ? 'אוזנייה' : 'קונסולת המסחרית' })}

      ${done ? `<text x="800" y="820" text-anchor="middle" direction="rtl" font-size="18" fill="#8fe0a0" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">${isHand() ? 'הקרניים כבות — הרצפה בטוחה לחצייה' : 'הלוח מחשיך ונרגע'}</text>` : ''}

      ${pinHere ? `
      <g class="beckon">
        <rect x="1050" y="600" width="40" height="60" rx="6" fill="rgba(87,214,230,0.08)" stroke="#57d6e6" stroke-width="3"/>
        <text x="1070" y="638" text-anchor="middle" font-size="20" fill="#7cffb2" font-family="Consolas, monospace" font-weight="bold">4</text>
      </g>` : ''}

      ${roleTag()}
      ${ambient(SLUG)}
    </svg>`;
  },

  hotspots(state) {
    const spots = [];
    const done = isSolved(state);

    spots.push({
      id: 'counts', x: 500, y: 620, w: 260, h: 130, label: isHand() ? 'מקבצי הלייזר' : 'הבהובי האזעקה',
      onInteract(game) {
        const counts = MY_COUNTS[getRole()];
        const html = `<div class="console-card"><div class="console-title">${isHand() ? 'משדר לייזר — מקבצים' : 'לוח אזעקה — הבהובים'}</div>
          <p>ספרי את ההבהובים בכל מקבץ, לפי הסדר:</p>
          <p dir="ltr" style="font-size:26px;letter-spacing:8px;color:#eafff2;text-align:center;">${counts.join('  ')}</p></div>
          <div class="relay">את רואה את אלה אבל לא יכולה לקרוא אותם. הקריאי את ארבע הספירות לשותף; העמוד שלו הופך אותן למילה שלך.</div>`;
        game.journal.add('note_counts3', { title: isHand() ? 'מקבצי לייזר' : 'הבהובי אזעקה', category: 'note', html });
        game.dialog({ title: isHand() ? 'המקבצים' : 'ההבהובים', html });
      },
    });

    spots.push({
      id: 'page', ...DOCK, label: isHand() ? 'מקרא האזעקה' : 'שרטוט הרשת',
      onInteract(game) {
        const page = MY_PAGE[getRole()];
        const rows = [1, 2, 3, 4].map(n => `${n} → <b>${page[n]}</b>`).join(' &nbsp; ');
        const html = `<div class="console-card"><div class="console-title">${isHand() ? 'מקרא אזעקה — העמוד של העין' : 'שרטוט רשת — העמוד של היד'}</div>
          <p dir="ltr" style="text-align:center;font-size:18px;">${rows}</p></div>
          <div class="relay">העמוד הזה מפענח את ההבהובים של <strong>השותף</strong>, לא שלך. כשהוא מקריא לך ספירה, הקריאי לו את האות.</div>`;
        game.journal.add('note_page3', { title: isHand() ? 'מקרא אזעקה (עמוד)' : 'שרטוט רשת (עמוד)', category: 'note', html });
        game.dialog({ title: isHand() ? 'המקרא' : 'השרטוט', html });
      },
    });

    spots.push({
      id: 'floor', x: 300, y: 300, w: 200, h: 160, label: isHand() ? 'רשת הלייזר' : 'שידור הרצפה',
      onInteract(game) {
        game.say(done
          ? (isHand() ? 'רשת הקרניים האדומה נעלמה; השיש הוא שוב רק שיש.' : 'חיישני הרצפה מראים מסלול פנוי בצד של היד.')
          : (isHand() ? 'סבך קרניים אדומות, מקרסול עד כתף. נגיעה אחת והלילה כולו נגמר. יש נתיב בטוח — השותף יכול לקרוא אותו.' : 'חיישני הרצפה מראים רשת לייזר חיה בצד של היד. התבנית הבטוחה נמצאת בשרטוט.'));
      },
    });

    spots.push({
      id: 'guardnote', x: 830, y: 470, w: 190, h: 120, label: 'פתק שנפל',
      onInteract(game) {
        const html = `<div class="dossier"><div class="dossier-title">פתק — כתב יד של שומר</div>
          <p>"הבעלים החדש רוצה שהציפור תיעלם לפני ביקורת הביטוח. אמרו לנו להעלים עין בשבת בלילה. כסף קל??"</p></div>
          <div class="relay">נגנב בהזמנה, לפני ביקורת? ייתכן שזו אינה פריצה רגילה. שמרי בתיק — ספרי לשותף.</div>`;
        game.journal.add('note_guard3', { title: 'פתק שומר — הביקורת', category: 'note', html });
        game.dialog({ title: 'הפתק שנפל', html });
      },
    });

    if (isHand() && !state.journal.some(e => e.id === 'pin_d')) {
      spots.push({
        id: 'pin_d', x: 1040, y: 590, w: 70, h: 90, label: 'פין על בסיס הפסל',
        onInteract(game) {
          game.journal.add('pin_d', { title: 'בסיס הפסל', category: 'sun', sun: { rays: 4, letter: '4' } });
          game.say('מוברג בבסיס של כַּן פסל, במקום שבו שומר לעולם לא יסתכל: פין פלדה, מיקום 4, ספרה 4. נרשם.');
          game.refreshScene();
        },
      });
    }

    if (!done) {
      spots.push({
        id: 'enter', x: 500, y: 470, w: 260, h: 120, label: isHand() ? 'לוח הנתיב' : 'קונסולת האזעקה',
        onInteract(game) { openDecode(game); },
      });
    } else {
      spots.push({
        id: 'cross', x: 500, y: 470, w: 260, h: 120, label: isHand() ? 'חציית הגלריה' : 'הלוח השקט',
        onInteract(game) {
          if (isHand() && !game.journal.has('pin_d')) { game.say('יש פין על בסיס הפסל — קחי אותו לפני שתחצי.'); return; }
          game.completeRoom({ delay: 600 });
        },
      });
    }

    return spots;
  },

  hintContext() { return getRole(); },
  hints() {
    return [
      { text: 'את רואה את ההבהובים; אינך יכולה לקרוא אותם. לשותף יש הספר עבורך — הקריאי לו את ארבע הספירות, לפי הסדר.', cost: 60 },
      { text: 'ספרי כל מקבץ: הבהובים, הפסקה, הבהובים. ארבע קבוצות, ארבע אותיות. העמוד של השותף הופך את הספירות למילה שלך; העמוד שלך את שלו לשלו.', cost: 120 },
      { text: isHand() ? 'המילה שלך היא SAFE.' : 'המילה שלך היא DARK.', cost: 240 },
    ];
  },
};

function openDecode(game) {
  const answer = MY_ANSWER[getRole()];

  game.openPuzzle({
    id: 'gallery_decode',
    title: isHand() ? 'לוח הנתיב הבטוח' : 'קונסולת האזעקה',
    render(body, api) {
      body.innerHTML = `
        <div class="puzzle-hero pz-terminal"></div>
        <p class="puzzle-desc">הקריאי את ארבע ספירות המקבצים שלך לשותף. הוא מפענח אותן בעמוד שלו
        ומקריא לך מילה בת ארבע אותיות באנגלית. הזיני אותה.</p>
        <div class="puzzle-row">
          <input class="puzzle-input" id="gal-word" dir="ltr" maxlength="4" autocomplete="off"
            placeholder="4 אותיות" style="text-transform:uppercase;letter-spacing:10px;text-align:center;width:200px;" />
        </div>
        <div class="puzzle-row"><button class="btn btn-primary" id="gal-go">${isHand() ? 'כיבוי הרשת' : 'השתקת הלוח'}</button></div>
        <div class="puzzle-feedback"></div>`;
      const input = body.querySelector('#gal-word');
      const submit = () => {
        const v = (input.value || '').trim().toUpperCase();
        if (v === answer) {
          game.setFlag('gallery_solved');
          game.playSfx('unlock');
          api.solved({ message: isHand()
            ? 'את מקלידה את המילה ורשת הלייזר מתקפלת, קרן אחר קרן, אל החשיכה. השיש שלך לחצייה, מאיה.'
            : 'המילה נוחתת ולוח האזעקה משתתק באמצע הפטפוט. מה שלא עמד לעשות, הוא כבר לא עושה, מאיה.' });
          game.refreshScene();
        } else {
          api.fail('זו אינה המילה — בדקי שוב את הספירות ואת העמוד מול השותף.');
        }
      };
      body.querySelector('#gal-go').addEventListener('click', submit);
      input.addEventListener('keydown', (e) => { if (e.key === 'Enter') submit(); });
    },
  });
}
