// ROOM 2 — The Glass Conservatory (חממת העששיות).
// Puzzle: Brass apothecary balance. Left pan holds a 14g silver milk-jug weight.
// Right pan has THREE saucers and all three must hold one weight each from
// {2, 3, 5, 8, 9} summing to 14. Unique subset: 2 + 3 + 9 = 14.
// Reward: Collar tag #1 (Moon sign, H, 1 bell) + Brass Cellar Key (inventory).

import { kitDefs, panel, shadow, pedestal, plateHero } from '../../../shared/js/scenekit.js';

const TARGET = 14;
const WEIGHTS = [2, 3, 5, 8, 9];
const CUPS = 3;

function balanced(state) { return !!state.flags.gh_balanced; }

const SCALE = { cx: 610, beamY: 320, topY: 590, floorY: 790 };
const BENCH = { x: 1030, y: 650, w: 300 };
const CARVE = { x: 140, y: 545, w: 280, h: 145 };
const EXIT = { x: 780, y: 400, w: 140, h: 190 };

export default {
  id: 'greenhouse',
  solution: () => ['2', '3', '9'],
  title: 'חממת העששיות',
  intro: 'שער החצר נפתח אל חממת זכוכית לחה וריחנית מפרחי לילה. על שולחן העץ עומדים חמישה משקולות פליז, ובמרכז ניצבים מאזני רוקחים עתיקים. מאחורי הזכוכית של המדף מנצנצים גם תג כסף של ברונו וגם מפתח למרתף.',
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
      </defs>
      <image href="art/greenhouse.jpg" x="0" y="0" width="1600" height="900" preserveAspectRatio="xMidYMid slice"/>
      <ellipse cx="770" cy="240" rx="180" ry="130" fill="url(#mb_gh_glow)" class="glow" data-fx="glow"/>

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

        ${tagHere ? `<g class="beckon">
          <rect x="${S.cx - 56}" y="${S.topY + 66}" width="112" height="72" rx="8" fill="#0a0e1c" stroke="#f7de8a" stroke-width="3"/>
          <circle cx="${S.cx - 20}" cy="${S.topY + 102}" r="20" fill="#18213a" stroke="#f7de8a" stroke-width="2.5"/>
          <text x="${S.cx - 20}" y="${S.topY + 109}" text-anchor="middle" font-size="18" fill="#f7de8a" font-family="Georgia, serif" font-weight="bold">H</text>
        </g>` : ''}

        ${keyHere ? `<g class="beckon" transform="translate(${S.cx + 30} ${S.topY + 102})">
          <circle cx="0" cy="-10" r="9" fill="none" stroke="#f7de8a" stroke-width="3"/>
          <line x1="0" y1="-1" x2="0" y2="20" stroke="#f7de8a" stroke-width="3" stroke-linecap="round"/>
          <line x1="0" y1="12" x2="8" y2="12" stroke="#f7de8a" stroke-width="3"/>
          <line x1="0" y1="18" x2="6" y2="18" stroke="#f7de8a" stroke-width="3"/>
        </g>` : ''}
      </g>

      ${panel({ ...CARVE, material: 'parchment', mount: 'easel', floorY: 790, rx: 4, body: `
        <g font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif" fill="#2e2210" direction="rtl" text-anchor="end">
          <text x="${CARVE.x + CARVE.w - 18}" y="${CARVE.y + 38}" font-size="18" font-weight="bold">"משקל הכד הוא 14 גרם.</text>
          <text x="${CARVE.x + CARVE.w - 18}" y="${CARVE.y + 74}" font-size="17">שלוש צלוחיות בכף השנייה —</text>
          <text x="${CARVE.x + CARVE.w - 18}" y="${CARVE.y + 108}" font-size="17">מלאי את שלושתן כך שיתאזנו."</text>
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
        game.say('"בדיוק שלוש משקולות מתוך השולחן שמסתכמות יחד ל-14." הפתק הועתק למחברת.');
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
          id: 'tag', x: SCALE.cx - 70, y: SCALE.topY + 56, w: 92, h: 92, label: 'תג קולר מכסף',
          onInteract(game) {
            game.journal.add('tag_greenhouse', { title: 'תג קולר — ירח', category: 'sun', sign: 'ירח', sun: { rays: 1, letter: 'H' } });
            game.say('מגירת הזכוכית נפתחה! תג של ברונו: סמל ירח, פעמון אחד, והאות H.');
            game.refreshScene();
          },
        });
      }
      if (!state.flags.gh_key_taken) {
        spots.push({
          id: 'cellar_key', x: SCALE.cx + 12, y: SCALE.topY + 56, w: 68, h: 92, label: 'מפתח פליז למרתף',
          onInteract(game) {
            game.setFlag('gh_key_taken');
            game.addItem({ id: 'cellar_key', name: 'מפתח למרתף', icon: '🗝️', desc: 'מפתח פליז קטן מהחממה — מתאים למנעול הארון במרתף.' });
            game.say('ברונו קולט בכפה מפתח פליז ישן מתחת למאזניים. לקחת אותו לתיק.');
            game.refreshScene();
          },
        });
      }
      spots.push({
        id: 'exit', ...EXIT, label: 'המדרגות למרתף הבית',
        onInteract(game) {
          if (!game.journal.has('tag_greenhouse')) {
            game.journal.add('tag_greenhouse', { title: 'תג קולר — ירח', category: 'sun', sign: 'ירח', sun: { rays: 1, letter: 'H' } });
          }
          if (!game.getFlag('gh_key_taken')) {
            game.setFlag('gh_key_taken');
            game.addItem({ id: 'cellar_key', name: 'מפתח למרתף', icon: '🗝️', desc: 'מפתח פליז קטן מהחממה — מתאים למנעול הארון במרתף.' });
          }
          game.say('את וברונו אוספים את תג הירח ואת מפתח הפליז ויורדים במדרגות הצד אל מרתף הבית.');
          game.completeRoom({ delay: 1800 });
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
    title: 'מאזני החממה',
    render(body, api) {
      body.innerHTML = `
        ${plateHero('art/greenhouse.jpg', { x: SCALE.cx, y: (SCALE.beamY + SCALE.topY) / 2 })}
        <p class="puzzle-desc">הכד שבכף שמאל שוקל <strong>${TARGET} גרם</strong>. יש <strong>${CUPS} צלוחיות</strong> בכף ימין — הניחי משקולת אחת בכל צלוחית כך שסכומן יהיה ${TARGET}.</p>
        <div class="puzzle-row" dir="ltr" id="gh-weights"></div>
        <p style="text-align:center; font-size:19px; margin:6px 0;">צלוחיות מלאות: <strong id="gh-cups">0</strong> / ${CUPS} &nbsp;·&nbsp; משקל נוכחי: <strong id="gh-total">0</strong> / ${TARGET}</p>
        <p style="text-align:center; font-style:italic; color:var(--text-dim);" id="gh-tilt">הכד כבד יותר מהצלוחיות.</p>
        <div class="puzzle-feedback"></div>`;
      const row = body.querySelector('#gh-weights');
      const totalEl = body.querySelector('#gh-total');
      const cupsEl = body.querySelector('#gh-cups');
      const tiltEl = body.querySelector('#gh-tilt');
      const sum = () => [...on].reduce((a, b) => a + b, 0);
      const refresh = () => {
        const s = sum();
        totalEl.textContent = s;
        cupsEl.textContent = on.size;
        tiltEl.textContent = s === TARGET ? 'המאזניים התייצבו בקו ישר!' : s < TARGET ? 'כף הכד עדיין נמוכה יותר.' : 'כבד מדי — הצלוחיות שוקעות.';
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
          api.solved({ message: 'המאזניים נרגעים על הפלס! המגירה שמתחת נפתחת ומגלה תג ירח מכסף ומפתח למרתף.' });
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
