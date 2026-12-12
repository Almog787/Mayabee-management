// SCENE 5 — The Verdict (גזר הדין · meta · name the liar, name the thief).
//   The liar:  the Gecko (p2) — swore they never left the far bank, prints say else.
//   The thief: CROW — spelled by exhibits #1-#4 (C-R-O-W), in order.

import { getRole, roleName, ROLES } from '../role.js';
import { defs, backdrop, roleTag } from '../jurykit.js';
import { panel } from '../../../shared/js/scenekit.js';

const SLUG = 'verdict';
const LIAR = 'p2';
const CULPRIT = 'CROW';
const WITNESSES = ['p1', 'p2', 'p3', 'p4'];

function done(state) { return !!state.flags.verdict_done; }

export default {
  id: 'verdict',
  solution: ['CROW'],
  get title() { return `${roleName()} · גזר הדין`; },
  get intro() {
    return 'דממה יורדת על בית הדין, מאיה. שתי שאלות מכריעות את המשפט, וחבר המושבעים הוא אתן. ראשית: מי מבין ארבע העדות שיקרה לכס המשפט? שנית: את שמה של מי מאייתים ארבעת המוצגים המגולפים — הגנבת האמיתית? הקריאו את המוצגים זו לזו, לפי הסדר, ומסרו את גזר הדין יחד.';
  },

  scene(state) {
    const finished = done(state);
    return `
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>${defs(SLUG)}</defs>
      ${backdrop(SLUG)}
      ${roleTag()}

      <!-- the great stone bench of the court -->
      <g>
        <rect x="440" y="300" width="720" height="120" rx="14" fill="url(#${SLUG}_stone)" stroke="#0a1408" stroke-width="8"/>
        <rect x="470" y="250" width="660" height="60" rx="10" fill="#2c3826" stroke="#0a1408" stroke-width="5"/>
        <text x="800" y="290" text-anchor="middle" font-size="26" fill="#e6d16a" direction="rtl"
          font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">כס המשפט</text>
        <!-- scales of the court -->
        <g stroke="#8a6f34" stroke-width="5" fill="none">
          <line x1="800" y1="150" x2="800" y2="250"/>
          <line x1="700" y1="180" x2="900" y2="180"/>
          <path d="M700 180 l-24 44 h48 z" fill="#3a2f18"/>
          <path d="M900 180 l-24 44 h48 z" fill="#3a2f18"/>
        </g>
      </g>

      ${finished
        ? `<text x="800" y="600" text-anchor="middle" font-size="30" fill="#9fe08a" direction="rtl" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif" class="flicker">בית הדין אמר את דברו.</text>`
        : panel({ x: 600, y: 560, w: 400, h: 150, material: 'darkwood', mount: 'post', floorY: 860, rx: 14, body: `
             <text x="800" y="628" text-anchor="middle" font-size="20" fill="#e6d8a8" direction="rtl" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">מסירת גזר הדין</text>
             <text x="800" y="662" text-anchor="middle" font-size="14" fill="#c9d8a8" direction="rtl" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">צייני את השקרנית &middot; צייני את הגנבת</text>` })}
    </svg>`;
  },

  hotspots(state) {
    if (done(state)) return [];
    return [{
      id: 'verdict', x: 600, y: 560, w: 400, h: 150, label: 'מסירת גזר הדין',
      onInteract(game) { openVerdict(game); },
    }];
  },

  hintContext() { return getRole(); },
  hints() {
    return [
      { text: 'שתי תשובות, מאיה. השקרנית היא העדה האחת שהראיות בשטח סותרות לחלוטין את גרסתה — חשבי מי טענה שנשארה במקום שהעקבות מוכיחות שלא נשארה בו. הגנבת מאויתת בארבעת המוצגים המגולפים, בסדר #1 עד #4.', cost: 60 },
      { text: 'הקריאו את המוצגים בין המושבעות לפי הסדר — #1, ואז #2, #3, #4 — כדי לאיית את שם הגנבת (באנגלית). לגבי השקרנית, הזכרי עקבות של מי הופיעו בבוץ בניגוד למילה שנשבעה.', cost: 120 },
      { text: `השקרנית היא השממית. המוצגים מאייתים ${CULPRIT}.`, cost: 240 },
    ];
  },
};

function openVerdict(game) {
  let chosenLiar = null;
  const vals = [0, 0, 0, 0]; // A-Z dials for the culprit name
  const letter = (v) => String.fromCharCode(65 + (v % 26));
  const nameNow = () => vals.map(letter).join('');

  game.openPuzzle({
    id: 'verdict_puzzle',
    title: 'גזר הדין של בית המשפט',
    render(body, api) {
      body.innerHTML = `
        <div class="puzzle-hero" style="background-image:url(art/pz-verdict.webp)"></div>
        <p class="puzzle-desc">חבר המושבעים נדרש להשיב פעמיים, מאיה. בחרי את העדה ששיקרה לכס המשפט, ואז כווני את ארבע החוגות לשם הגנבת שאותו מאייתים המוצגים (בסדר #1&ndash;#4).</p>
        <p class="verdict-q">איזו עדה שיקרה?</p>
        <div class="puzzle-row" id="vj-liar"></div>
        <p class="verdict-q">אייני את שם הגנבת</p>
        <div class="puzzle-row" id="vj-name" dir="ltr"></div>
        <div class="puzzle-row"><button class="btn btn-primary" id="vj-go">מסרי גזר דין</button></div>
        <div class="puzzle-feedback"></div>`;

      const liarRow = body.querySelector('#vj-liar');
      WITNESSES.forEach(w => {
        const b = document.createElement('button');
        b.className = 'btn btn-ghost verdict-witness';
        b.textContent = ROLES[w].name;
        b.addEventListener('click', () => {
          chosenLiar = w;
          liarRow.querySelectorAll('.verdict-witness').forEach(x => x.classList.remove('chosen'));
          b.classList.add('chosen');
          game.playSfx('click');
        });
        liarRow.appendChild(b);
      });

      const nameRow = body.querySelector('#vj-name');
      vals.forEach((v, i) => {
        const dial = document.createElement('div');
        dial.className = 'dial';
        dial.innerHTML = `
          <button class="dial-btn" data-d="1" aria-label="למעלה">&#9650;</button>
          <div class="dial-face">${letter(v)}</div>
          <button class="dial-btn" data-d="-1" aria-label="למטה">&#9660;</button>
          <div class="lever-label">#${i + 1}</div>`;
        const face = dial.querySelector('.dial-face');
        dial.querySelectorAll('.dial-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            vals[i] = (vals[i] + Number(btn.dataset.d) + 26) % 26;
            face.textContent = letter(vals[i]);
            face.classList.remove('tick'); void face.offsetWidth; face.classList.add('tick');
            game.playSfx('click');
          });
        });
        nameRow.appendChild(dial);
      });

      body.querySelector('#vj-go').addEventListener('click', () => {
        const liarOk = chosenLiar === LIAR;
        const nameOk = nameNow() === CULPRIT;
        if (liarOk && nameOk) {
          game.playSfx('unlock');
          api.solved({ message: 'בית הדין קם על רגליו כאחד. העצלן הזקן זוכה מכל אשמה, שבועת השקר של השממית נמחקת מהפרוטוקול, והעורב (CROW) מוכרז כגנב בפני כל הג׳ונגל. צדק נהדר, מאיה!' });
          game.setFlag('verdict_done');
          game.refreshScene();
          game.completeRoom({ delay: 900 });
        } else if (!nameOk && liarOk) {
          api.fail('מצאת את השקרנית, מאיה — אבל זה אינו השם שמאייתים המוצגים. הקריאו אותם שוב, מ-#1 עד #4.');
        } else if (nameOk && !liarOk) {
          api.fail('זיהית את הגנב הנכון — אבל האשמת בשקר את העדה הלא נכונה. הסיפור של מי עמד בסתירה לעקבות שבבוץ?');
        } else {
          api.fail('בית הדין אינו משוכנע. שקלי מחדש גם את השקרנית וגם את שם הגנב.');
        }
      });
    },
  });
}
