// ROOM 2 — The Glass Conservatory (חממת העששיות).
// Features glowing floating nocturnal fireflies, talking Midnight Orchid with House #13 lore,
// and an animated Apothecary Balance inside both scene & modal.
// Puzzle: Brass apothecary balance. Left pan holds a 14g silver milk-jug weight.
// Right pan has THREE saucers and all three must hold one weight each from
// {2, 3, 5, 8, 9} summing to 14. Unique subset: 2 + 3 + 9 = 14.
// Reward: Silver Collar Seal #1 (Moon sign, H, 1 bell) + Brass Cellar Key (inventory).

import { kitDefs, panel, shadow, pedestal, plateHero } from '../../../shared/js/scenekit.js';
import { registerItems } from '../../../shared/js/items.js';

registerItems({
  cellar_key: {
    name: 'מפתח פליז למרתף',
    description: 'מפתח פליז כבד ועליו תווית קטנה של סבתא אלה: "למרתף השעונים בלבד — ברונו, תפסיק להפיל אותו."',
    icon: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
      <circle cx="15" cy="24" r="9" fill="none" stroke="#f7de8a" stroke-width="3.5"/>
      <circle cx="15" cy="24" r="3.5" fill="#18213a"/>
      <line x1="24" y1="24" x2="43" y2="24" stroke="#f7de8a" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="35" y1="24" x2="35" y2="33" stroke="#f7de8a" stroke-width="3.2" stroke-linecap="round"/>
      <line x1="41" y1="24" x2="41" y2="31" stroke="#f7de8a" stroke-width="3.2" stroke-linecap="round"/>
    </svg>`,
  },
});

const TARGET = 14;
const WEIGHTS = [2, 3, 5, 8, 9];
const CUPS = 3;

function balanced(state) { return !!state.flags.gh_balanced; }

const SCALE = { cx: 610, beamY: 320, topY: 590, floorY: 790 };
const BENCH = { x: 1030, y: 650, w: 300 };
const CARVE = { x: 140, y: 545, w: 280, h: 145 };
const ORCHID = { x: 1210, y: 310, w: 185, h: 230 };
const EXIT = { x: 850, y: 360, w: 150, h: 210 };

export default {
  id: 'greenhouse',
  solution: () => ['2', '3', '9'],
  title: 'חממת העששיות',
  intro: 'אחרי השער נפרשת חממת הזכוכית של סבתא אלה — לחה, ריחנית, ומלאה בגחליליות לילה שנענות רק לחרוזים של משקלים. במרכז ניצבים מאזני רוקחים עתיקים עם תג כסף ומפתח למרתף מתחת לזכוכית נעולה. ברונו מילל אל עבר סחלב חצות חשוד שזז כאילו יש לו דעות פוליטיות.',
  lintStates: [{ label: 'balanced', flags: { gh_balanced: true } }],

  scene(state) {
    const done = balanced(state);
    const tagHere = done && !state.journal?.some?.(e => e.id === 'tag_greenhouse');
    const keyHere = done && !state.flags.gh_key_taken;
    const tilt = done ? 0 : -11;
    const S = SCALE;

    return `
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>
        ${kitDefs()}
        <radialGradient id="mb_gh_glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stop-color="rgba(255,190,92,0.42)"/><stop offset="1" stop-color="rgba(255,190,92,0)"/>
        </radialGradient>
        <radialGradient id="mb_gh_spore" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stop-color="rgba(124,240,190,0.88)"/><stop offset="1" stop-color="rgba(124,240,190,0)"/>
        </radialGradient>
        <linearGradient id="mb_gh_shaft" x1="0" y1="0" x2="0.2" y2="1">
          <stop offset="0" stop-color="rgba(166,214,255,0.18)"/><stop offset="1" stop-color="rgba(166,214,255,0)"/>
        </linearGradient>
      </defs>
      <image href="art/greenhouse.jpg" x="0" y="0" width="1600" height="900" preserveAspectRatio="xMidYMid slice"/>
      <polygon points="480,0 740,0 910,740 520,740" fill="url(#mb_gh_shaft)" class="mb-moonbeam" data-fx="moonbeam"/>
      <polygon points="880,0 1090,0 1290,740 970,740" fill="url(#mb_gh_shaft)" class="mb-moonbeam" data-fx="moonbeam"/>
      <ellipse cx="770" cy="240" rx="190" ry="135" fill="url(#mb_gh_glow)" class="glow" data-fx="glow"/>

      <!-- Drifting conservatory fireflies -->
      <g data-fx="fireflies">
        <circle cx="330" cy="270" r="14" fill="url(#mb_gh_spore)" class="mb-firefly"/>
        <circle cx="940" cy="210" r="11" fill="url(#mb_gh_spore)" class="mb-firefly slow"/>
        <circle cx="1140" cy="390" r="16" fill="url(#mb_gh_spore)" class="mb-firefly fast"/>
        <circle cx="490" cy="430" r="11" fill="url(#mb_gh_spore)" class="mb-firefly slow"/>
        <circle cx="840" cy="520" r="13" fill="url(#mb_gh_spore)" class="mb-firefly"/>
        <circle cx="1320" cy="240" r="12" fill="url(#mb_gh_spore)" class="mb-firefly fast"/>
      </g>

      ${pedestal({ cx: S.cx, topY: S.topY, floorY: S.floorY, w: 160, material: 'darkwood' })}
      <g data-mount="post">
        <rect x="${S.cx - 8}" y="${S.beamY}" width="16" height="${S.topY - S.beamY}" fill="#4f3b10"/>
        <g transform="translate(${S.cx} ${S.beamY}) rotate(${tilt})">
          <rect x="-230" y="-8" width="460" height="16" rx="6" fill="url(#sk_brass)" stroke="#2a1d05" stroke-width="2"/>
          <circle cx="0" cy="0" r="12" fill="#f7de8a"/>
          <!-- left pan: 14g silver milk jug weight -->
          <line x1="-210" y1="0" x2="-210" y2="70" stroke="#8a6a15" stroke-width="3"/>
          <path d="M-270 70 a60 22 0 0 0 120 0 z" fill="#4f3b10"/>
          <rect x="-232" y="34" width="44" height="36" rx="6" fill="#cfd8e3" stroke="#5c6675" stroke-width="2"/>
          <text x="-210" y="58" text-anchor="middle" font-size="16" fill="#18213a" font-family="Consolas, monospace" font-weight="bold">14</text>
          <!-- right pan: three cups -->
          <line x1="210" y1="0" x2="210" y2="70" stroke="#8a6a15" stroke-width="3"/>
          <path d="M150 70 a60 22 0 0 0 120 0 z" fill="#4f3b10"/>
          ${[-34, 0, 34].map(dx => `
            <ellipse cx="${210 + dx}" cy="74" rx="13" ry="6" fill="#101628" stroke="#d9b150" stroke-width="1.3"/>
            ${done ? `<rect x="${210 + dx - 9}" y="58" width="18" height="14" rx="3" fill="#f7de8a"/>` : ''}`).join('')}
        </g>

        ${tagHere || keyHere ? `<rect x="${S.cx - 72}" y="${S.topY + 62}" width="154" height="76" rx="8" fill="#0a0e1c" stroke="#f7de8a" stroke-width="3"/>` : ''}

        ${tagHere ? `<g class="beckon">
          <circle cx="${S.cx - 32}" cy="${S.topY + 100}" r="22" fill="#18213a" stroke="#f7de8a" stroke-width="2.5"/>
          <text x="${S.cx - 32}" y="${S.topY + 107}" text-anchor="middle" font-size="18" fill="#f7de8a" font-family="Georgia, serif" font-weight="bold">H</text>
        </g>` : ''}

        ${keyHere ? `<g transform="translate(${S.cx + 38} ${S.topY + 100})"><g class="beckon">
          <circle cx="0" cy="-10" r="9" fill="none" stroke="#f7de8a" stroke-width="3"/>
          <line x1="0" y1="-1" x2="0" y2="20" stroke="#f7de8a" stroke-width="3" stroke-linecap="round"/>
          <line x1="0" y1="12" x2="8" y2="12" stroke="#f7de8a" stroke-width="3"/>
          <line x1="0" y1="18" x2="6" y2="18" stroke="#f7de8a" stroke-width="3"/>
        </g></g>` : ''}
      </g>

      <!-- Midnight Orchid on botanical pedestal -->
      <g data-mount="floor">
        ${shadow(ORCHID.x + 92, ORCHID.y + 218, 66, 12)}
        <path d="M${ORCHID.x + 48} ${ORCHID.y + 144} L${ORCHID.x + 136} ${ORCHID.y + 144} L${ORCHID.x + 124} ${ORCHID.y + 216} L${ORCHID.x + 60} ${ORCHID.y + 216} Z" fill="url(#sk_wood)" stroke="#22160b" stroke-width="2.2"/>
        <g class="mb-orchid-sway">
          <path d="M${ORCHID.x + 92} ${ORCHID.y + 144} Q${ORCHID.x + 76} ${ORCHID.y + 92} ${ORCHID.x + 104} ${ORCHID.y + 48}" fill="none" stroke="#4f8c5c" stroke-width="5" stroke-linecap="round"/>
          <ellipse cx="${ORCHID.x + 78}" cy="${ORCHID.y + 106}" rx="18" ry="8" transform="rotate(-24 ${ORCHID.x + 78} ${ORCHID.y + 106})" fill="#3b7248"/>
          <ellipse cx="${ORCHID.x + 104}" cy="${ORCHID.y + 44}" rx="30" ry="23" fill="#462b63" stroke="#cfa9ff" stroke-width="2"/>
          <ellipse cx="${ORCHID.x + 104}" cy="${ORCHID.y + 44}" rx="18" ry="29" fill="rgba(116,74,168,0.65)" stroke="#d9baff" stroke-width="1.4"/>
          <circle cx="${ORCHID.x + 104}" cy="${ORCHID.y + 44}" r="9.5" fill="#ffbe5c" class="glow"/>
        </g>
        <text x="${ORCHID.x + 92}" y="${ORCHID.y + 188}" text-anchor="middle" direction="rtl" font-size="14" fill="#f7de8a" font-family="Heebo, Georgia, serif">סחלב החצות</text>
      </g>

      ${panel({ ...CARVE, material: 'parchment', mount: 'easel', floorY: 790, rx: 4, body: `
        <g font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif" fill="#2e2210" direction="rtl" text-anchor="middle">
          <text x="${CARVE.x + CARVE.w / 2}" y="${CARVE.y + 38}" font-size="17" font-weight="bold">"משקל הכד הוא 14 גרם.</text>
          <text x="${CARVE.x + CARVE.w / 2}" y="${CARVE.y + 74}" font-size="15.5">שלוש צלוחיות בכף השנייה —</text>
          <text x="${CARVE.x + CARVE.w / 2}" y="${CARVE.y + 108}" font-size="15.5">מלאי את שלושתן כך שיתאזנו."</text>
        </g>` })}

      <g data-mount="floor">
        ${shadow(BENCH.x + BENCH.w / 2, BENCH.y + 92, BENCH.w * 0.55, 10)}
        ${[BENCH.x + 20, BENCH.x + BENCH.w - 34].map(x => `<rect x="${x}" y="${BENCH.y + 12}" width="14" height="80" fill="url(#sk_wood)"/>`).join('')}
        <rect x="${BENCH.x}" y="${BENCH.y}" width="${BENCH.w}" height="16" rx="3" fill="url(#sk_wood)" stroke="#22160b" stroke-width="2"/>
        ${WEIGHTS.map((w, i) => `<g transform="translate(${BENCH.x + 34 + i * 56} ${BENCH.y - 16})"><rect x="-20" y="-16" width="40" height="32" rx="5" fill="#18213a" stroke="#f7de8a" stroke-width="1.6"/><text x="0" y="6" text-anchor="middle" font-size="17" fill="#f7de8a" font-family="Consolas, monospace">${w}</text></g>`).join('')}
      </g>
    </svg>`;
  },

  hotspots(state) {
    const spots = [];
    const done = balanced(state);

    spots.push({
      id: 'note', ...CARVE, label: 'פתק החממה',
      onInteract(game) {
        const html = `<p>"משקל הכד הוא 14 גרם. שלוש צלוחיות בכף השנייה, ואף אחת לא נשארת ריקה — מלאי את שלושתן כך שהמאזניים יתאזנו."</p>`;
        game.journal.add('note_gh_scale', { title: 'מאזני החממה', category: 'note', html });
        game.say('"בדיוק שלוש משקולות מתוך השולחן שמסתכמות יחד ל-14." הפתק נשמר בתיק הלילה.');
      },
    });

    spots.push({
      id: 'orchid', ...ORCHID, label: 'סחלב החצות הממלמל',
      onInteract(game) {
        const html = `
          <div class="parchment-note">
            <span class="mb-memo-stamp">ספר החממה · אזהרה</span>
            <p>סבתא אלה כתבה בשולי פנקס ההשקיה: <em>"המאזניים שונאים מידה חלקית. גם חתול עם שתי משקולות גדולות לא מרשים אותם — הם נפתחים רק כשכל שלוש הצלוחיות עובדות."</em></p>
          </div>
          <p style="color:var(--text-dim);margin-top:10px;">עלי הכותרת של הסחלב פולטים אנחה דקה, וברונו נסוג צעד לאחור: <em>"מעולה. עכשיו גם הצמחים בבית הזה מעירים לנו על המוסר. תזכרי לקחת מפה רק את הפליז ולהתרחק מעציצים מדברים."</em></p>`;
        game.journal.add('note_gh_orchid', { title: 'סחלב החצות (אזהרת סבתא)', category: 'note', html });
        game.dialog({ title: 'סחלב החצות', html });
      },
    });

    if (!done) {
      spots.push({
        id: 'scale', x: SCALE.cx - 180, y: SCALE.beamY - 40, w: 410, h: SCALE.floorY - SCALE.beamY + 40, label: 'מאזני הרוקחים',
        onInteract(game) { openScale(game); },
      });
      spots.push({
        id: 'weights', x: BENCH.x - 10, y: BENCH.y - 50, w: BENCH.w + 20, h: 150, label: 'משקולות הפליז',
        onInteract(game) { openScale(game); },
      });
    } else {
      if (!(state.journal || []).some(e => e.id === 'tag_greenhouse')) {
        spots.push({
          id: 'tag', x: SCALE.cx - 76, y: SCALE.topY + 56, w: 84, h: 92, label: 'חותם ירח מכסף',
          onInteract(game) {
            game.journal.add('tag_greenhouse', { title: 'חותם קולר — ירח', category: 'sun', sign: 'ירח', sun: { rays: 1, letter: 'H' } });
            game.say('מגירת הזכוכית נפתחה! חותם של ברונו: סמל ירח, פעמון אחד, והאות H.');
            game.refreshScene();
          },
        });
      }
      if (!state.flags.gh_key_taken) {
        spots.push({
          id: 'cellar_key', x: SCALE.cx + 12, y: SCALE.topY + 56, w: 76, h: 92, label: 'מפתח פליז למרתף',
          onInteract(game) {
            game.setFlag('gh_key_taken');
            game.addItem('cellar_key', { from: { x: SCALE.cx + 38, y: SCALE.topY + 100 } });
            game.say('ברונו דוחף בעדינות החוצה מפתח פליז ישן מתחת למאזניים. "לשם שינוי, חפץ שנראה באמת כמו מפתח."');
            game.refreshScene();
          },
        });
      }
      spots.push({
        id: 'exit', ...EXIT, label: 'המדרגות למרתף השעונים',
        onInteract(game) {
          if (!game.journal.has('tag_greenhouse')) {
            game.journal.add('tag_greenhouse', { title: 'חותם קולר — ירח', category: 'sun', sign: 'ירח', sun: { rays: 1, letter: 'H' } });
          }
          if (!game.getFlag('gh_key_taken')) {
            game.setFlag('gh_key_taken');
            game.addItem('cellar_key');
          }
          game.say('את וברונו אוספים את חותם הירח ואת מפתח הפליז ויורדים במדרגות הצד אל מרתף השעונים.');
          game.completeRoom({ delay: 1600 });
        },
      });
    }
    return spots;
  },

  hints: [
    { text: 'כד המתכת שוקל ארבע-עשרה גרם. שימי לב שיש שלוש צלוחיות בכף, וכל שלוש הצלוחיות חייבות להחזיק משקולת.', cost: 60 },
    { text: 'שלוש משקולות מתוך 2, 3, 5, 8 ו-9 חייבות להגיע לסכום 14. אם נשים את ה-9, מה נותר להשלים בשתי אבנים?', cost: 120 },
    { text: 'בחרי את המשקולות 2, 3 ו-9 (יחד 14). אף צירוף אחר של שלוש אבנים לא מגיע ל-14.', cost: 240 },
  ],
};

function openScale(game) {
  const on = new Set(game.getFlag('gh_on') || []);
  game.openPuzzle({
    id: 'gh_scale',
    title: 'מאזני הרוקחים',
    render(body, api) {
      body.innerHTML = `
        ${plateHero('art/greenhouse.jpg', { x: SCALE.cx, y: (SCALE.beamY + SCALE.topY) / 2 })}
        <p class="puzzle-desc">הכד שבכף שמאל שוקל <strong>${TARGET} גרם</strong>. יש <strong>${CUPS} צלוחיות</strong> בכף ימין — הניחי משקולת אחת בכל צלוחית כך שסכומן יהיה ${TARGET}.</p>
        <div style="display:flex;justify-content:center;margin:6px 0 4px;">
          <svg viewBox="0 0 360 120" width="320" height="106" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <rect x="174" y="58" width="12" height="54" fill="#6e531a"/>
            <rect x="130" y="108" width="100" height="10" rx="4" fill="#4f3b10"/>
            <g class="mb-scale-beam" id="gh-beam">
              <rect x="50" y="53" width="260" height="9" rx="4" fill="#d9b65a" stroke="#2a1d05" stroke-width="1.5"/>
              <circle cx="180" cy="58" r="7" fill="#f7de8a"/>
              <line x1="68" y1="58" x2="68" y2="86" stroke="#a7822e" stroke-width="2"/>
              <path d="M38 86 a30 12 0 0 0 60 0 z" fill="#4f3b10"/>
              <text x="68" y="81" text-anchor="middle" font-size="13" fill="#f7de8a" font-family="Consolas, monospace" font-weight="bold">14g</text>
              <line x1="292" y1="58" x2="292" y2="86" stroke="#a7822e" stroke-width="2"/>
              <path d="M262 86 a30 12 0 0 0 60 0 z" fill="#4f3b10"/>
              <text id="gh-beam-right" x="292" y="81" text-anchor="middle" font-size="13" fill="#7cf0be" font-family="Consolas, monospace" font-weight="bold">0g</text>
            </g>
          </svg>
        </div>
        <div class="puzzle-row" dir="ltr" id="gh-weights"></div>
        <p style="text-align:center; font-size:18px; margin:6px 0;">צלוחיות מלאות: <strong id="gh-cups">0</strong> / ${CUPS} &nbsp;·&nbsp; משקל נוכחי: <strong id="gh-total">0</strong> / ${TARGET}</p>
        <p style="text-align:center; font-style:italic; color:var(--text-dim);" id="gh-tilt">הכד כבד יותר מהצלוחיות.</p>
        <div class="puzzle-feedback"></div>`;
      const row = body.querySelector('#gh-weights');
      const totalEl = body.querySelector('#gh-total');
      const cupsEl = body.querySelector('#gh-cups');
      const tiltEl = body.querySelector('#gh-tilt');
      const beamEl = body.querySelector('#gh-beam');
      const beamRightEl = body.querySelector('#gh-beam-right');
      const sum = () => [...on].reduce((a, b) => a + b, 0);
      const refresh = () => {
        const s = sum();
        totalEl.textContent = s;
        cupsEl.textContent = on.size;
        if (beamRightEl) beamRightEl.textContent = `${s}g`;
        const deg = Math.max(-13, Math.min(13, (s - TARGET) * 1.6));
        if (beamEl) beamEl.style.transform = `rotate(${deg}deg)`;
        tiltEl.textContent = s === TARGET && on.size === CUPS
          ? 'המאזניים התייצבו בקו ישר מושלם!'
          : s === TARGET
            ? 'המשקל 14, אבל נותרה צלוחית ריקה!'
            : s < TARGET
              ? 'כף הכד עדיין שוקעת למטה.'
              : 'כבד מדי — הצלוחיות שוקעות.';
        game.setFlag('gh_on', [...on]);
      };
      WEIGHTS.forEach(w => {
        const b = document.createElement('button');
        b.className = 'btn btn-ghost';
        b.style.minWidth = '64px';
        const paint = () => { b.textContent = `${w}${on.has(w) ? ' ✓' : ''}`; b.classList.toggle('btn-primary', on.has(w)); };
        paint();
        b.addEventListener('click', () => {
          if (!on.has(w) && on.size >= CUPS) { api.setFeedback('כל שלוש הצלוחיות מלאות — הרימי משקולת קודם.', 'bad'); return; }
          on.has(w) ? on.delete(w) : on.add(w);
          api.setFeedback('', '');
          paint(); refresh(); game.playSfx('click');
        });
        row.appendChild(b);
      });
      refresh();
      const foot = document.createElement('div');
      foot.className = 'puzzle-row';
      foot.innerHTML = `<button class="btn btn-primary" id="gh-try">שקלי את הכף</button>`;
      body.appendChild(foot);
      body.querySelector('#gh-try').addEventListener('click', () => {
        if (sum() === TARGET && on.size === CUPS) {
          game.setFlag('gh_balanced');
          game.playSfx('unlock');
          api.solved({ message: 'המאזניים נרגעים על הפלס! המגירה נפתחת ומגלה חותם ירח מכסף ומפתח למרתף.' });
          game.refreshScene();
        } else if (sum() === TARGET) {
          api.fail('הסכום הוא 14, אבל נותרה צלוחית ריקה! שלוש הצלוחיות חייבות להתמלא.');
        } else {
          api.fail(sum() < TARGET ? 'עדיין קל מדי לעומת הכד.' : 'כבד מדי, מאיה.');
        }
      });
    },
  });
}
