// ROOM 1 — The Moonlit Courtyard (חצר הירח). Tutorial difficulty.
// Puzzle: Three-dial brass padlock on the garden gate. Along the wall frieze
// are 12 nocturnal carvings: awake tuxedo cats (4), sleeping cats (2), lit
// lanterns (3), unlit lanterns (1), and silver crescents (2). The plaque asks
// Maya to count only what keeps watch in the night: awake cats, lit lanterns,
// and moons -> 4 - 3 - 2.
// Reward: Collar tag #3 (Key sign, M, 3 bells).

import { kitDefs, panel, shadow, plateHero } from '../../../shared/js/scenekit.js';

function gateOpen(state) { return !!state.flags.courtyard_open; }

const FRIEZE_ITEMS = [
  'tux_awake', 'lantern_lit', 'tux_sleep', 'tux_awake',
  'moon', 'lantern_off', 'tux_awake', 'lantern_lit',
  'tux_sleep', 'moon', 'tux_awake', 'lantern_lit',
];
const ANSWER = [
  FRIEZE_ITEMS.filter(k => k === 'tux_awake').length,   // 4
  FRIEZE_ITEMS.filter(k => k === 'lantern_lit').length, // 3
  FRIEZE_ITEMS.filter(k => k === 'moon').length,        // 2
];

const FRIEZE = { x: 460, y: 74, w: 840, h: 98 };
const CAPTION = { x: 260, y: 290, w: 340, h: 196 };
const GATE = { x: 696, y: 230, w: 208, h: 370 };
const NICHE = { x: 1180, y: 360, w: 140, h: 156 };
const WALL_LAMP = { x: 1020, y: 290, w: 120, h: 160 };

function friezeIcon(kind, x, y) {
  switch (kind) {
    case 'tux_awake':
      return `<g transform="translate(${x} ${y})">
        <path d="M-14 2 L-16 -16 L-5 -7 L5 -7 L16 -16 L14 2 Z" fill="#12151e" stroke="#d9b150" stroke-width="1.5"/>
        <ellipse cx="0" cy="4" rx="15" ry="12" fill="#12151e" stroke="#d9b150" stroke-width="1.5"/>
        <path d="M0 3 L-6 14 L6 14 Z" fill="#f3f5fa"/>
        <circle cx="-5.5" cy="1" r="2.6" fill="#6de38e"/>
        <circle cx="5.5" cy="1" r="2.6" fill="#6de38e"/>
      </g>`;
    case 'tux_sleep':
      return `<g transform="translate(${x} ${y})">
        <ellipse cx="0" cy="7" rx="16" ry="11" fill="#1e222d" stroke="#7c879e" stroke-width="1.4"/>
        <path d="M-11 -1 L-12 -11 L-4 -4 M11 -1 L12 -11 L4 -4" stroke="#7c879e" stroke-width="1.4" fill="#1e222d"/>
        <path d="M-7 5 q3 2 6 0 M2 5 q3 2 6 0" stroke="#9aa7c4" stroke-width="1.5" fill="none"/>
      </g>`;
    case 'lantern_lit':
      return `<g transform="translate(${x} ${y})">
        <circle cx="0" cy="2" r="20" fill="rgba(255,190,92,0.22)"/>
        <path d="M-9 -10 L9 -10 L11 12 L-11 12 Z" fill="#ffb84d" stroke="#4f3b10" stroke-width="1.8"/>
        <path d="M-11 -10 L0 -18 L11 -10 Z" fill="#2c3345" stroke="#d9b150" stroke-width="1.5"/>
        <rect x="-4" y="-3" width="8" height="10" rx="3" fill="#fff3c4"/>
      </g>`;
    case 'lantern_off':
      return `<g transform="translate(${x} ${y})">
        <path d="M-9 -10 L9 -10 L11 12 L-11 12 Z" fill="#1b202b" stroke="#626c82" stroke-width="1.6"/>
        <path d="M-11 -10 L0 -18 L11 -10 Z" fill="#181c26" stroke="#626c82" stroke-width="1.5"/>
        <line x1="-8" y1="-6" x2="8" y2="10" stroke="#495163" stroke-width="1.3"/>
      </g>`;
    case 'moon':
      return `<g transform="translate(${x} ${y})">
        <path d="M5 -14 A15 15 0 1 0 5 16 A11 11 0 1 1 5 -14 Z" fill="#e6ecf8" stroke="#8cb9e8" stroke-width="1.5"/>
      </g>`;
  }
  return '';
}

function drawFrieze(x0, y, step) {
  return FRIEZE_ITEMS.map((k, i) => friezeIcon(k, x0 + i * step, y)).join('');
}

export default {
  id: 'courtyard',
  solution: ANSWER,
  title: 'חצר הירח',
  intro: 'רוח חצות טרקה מאחוריכם את דלת חדר המדרגות, מאיה, והפילה את תגי הקולר של ברונו אל תוך אגף הגן. חתול הטוקסידו שלך מטופף על אבני המרצפת שליד שער הברזל הנעול — חפשו את האור, ספרו רק את מה שער בלילה, ופתחו את המעבר לחממה.',
  lintStates: [{ label: 'open', flags: { courtyard_open: true } }],

  scene(state) {
    const open = gateOpen(state);
    const tagHere = open && !state.journal?.some?.(e => e.id === 'tag_courtyard');
    const d = [state.flags.ct_d1 ?? 0, state.flags.ct_d2 ?? 0, state.flags.ct_d3 ?? 0];
    return `
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>
        ${kitDefs()}
        <radialGradient id="mb_ct_lamp" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stop-color="rgba(255,190,92,0.45)"/><stop offset="1" stop-color="rgba(255,190,92,0)"/>
        </radialGradient>
      </defs>
      <image href="art/courtyard.jpg" x="0" y="0" width="1600" height="900" preserveAspectRatio="xMidYMid slice"/>
      <ellipse cx="1080" cy="360" rx="150" ry="130" fill="url(#mb_ct_lamp)" class="glow" data-fx="glow"/>

      ${panel({ ...FRIEZE, material: 'slate', mount: 'inset', rx: 6, body: `
        <line x1="${FRIEZE.x + 18}" y1="${FRIEZE.y + 78}" x2="${FRIEZE.x + FRIEZE.w - 18}" y2="${FRIEZE.y + 78}" stroke="#525d78" stroke-width="2"/>
        ${drawFrieze(FRIEZE.x + 48, FRIEZE.y + 46, 68)}` })}

      ${panel({ ...CAPTION, material: 'parchment', mount: 'pinned', rx: 4, body: `
        <g font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif" fill="#2e2210" direction="rtl" text-anchor="end">
          <text x="${CAPTION.x + CAPTION.w - 18}" y="${CAPTION.y + 38}" font-size="18" font-weight="bold">"רק מי שער בלילה שומר על השער:</text>
          <text x="${CAPTION.x + CAPTION.w - 18}" y="${CAPTION.y + 74}" font-size="17">מנו רק את השומרים הערים —</text>
          <text x="${CAPTION.x + CAPTION.w - 18}" y="${CAPTION.y + 106}" font-size="17">חתולי טוקסידו ערים,</text>
          <text x="${CAPTION.x + CAPTION.w - 18}" y="${CAPTION.y + 136}" font-size="17">עששיות דולקות, וירחים."</text>
          <text x="${CAPTION.x + CAPTION.w - 18}" y="${CAPTION.y + 172}" font-size="14" fill="#6b4f22">(ישנים וכבויים אינם שומרים)</text>
        </g>` })}

      <g data-mount="bolts">
        ${open
          ? `<rect x="${GATE.x + 10}" y="${GATE.y + 20}" width="${GATE.w - 20}" height="${GATE.h - 30}" rx="8" fill="#070a14" opacity="0.88" stroke="#d9b150" stroke-width="3"/>
             <text x="${GATE.x + GATE.w / 2}" y="${GATE.y + GATE.h / 2}" text-anchor="middle" direction="rtl" font-size="18" fill="#7cf0be" font-family="Heebo, Georgia, serif">השער אל החממה פתוח</text>`
          : `<rect x="${GATE.x + 18}" y="${GATE.y + 130}" width="${GATE.w - 36}" height="82" rx="8" fill="#101628" stroke="#d9b150" stroke-width="3" filter="url(#sk_drop)"/>
             <g font-family="Consolas, monospace" font-size="36" fill="#f7de8a" text-anchor="middle">
               ${d.map((v, i) => `<text x="${GATE.x + 54 + i * 50}" y="${GATE.y + 184}">${v}</text>`).join('')}
             </g>`}
      </g>

      ${open ? `<g data-mount="inset">
        <rect x="${NICHE.x}" y="${NICHE.y}" width="${NICHE.w}" height="${NICHE.h}" rx="8" fill="#0a0e1c" stroke="#d9b150" stroke-width="2.5"/>
        ${tagHere ? `<g class="beckon" transform="translate(${NICHE.x + NICHE.w / 2} ${NICHE.y + 78})">
          <circle cx="0" cy="0" r="28" fill="#18213a" stroke="#f7de8a" stroke-width="3"/>
          <circle cx="0" cy="0" r="21" fill="none" stroke="#5ea3d9" stroke-width="1.5"/>
          <text x="0" y="9" text-anchor="middle" font-size="24" fill="#f7de8a" font-family="Georgia, serif" font-weight="bold">M</text>
        </g>` : ''}
      </g>` : ''}
    </svg>`;
  },

  hotspots(state) {
    const spots = [];
    const open = gateOpen(state);

    spots.push({
      id: 'frieze', ...FRIEZE, label: 'אפריז השומרים באבן',
      onInteract(game) {
        const html = `<p>ברונו מזנק אל אדן האבן ומצביע בכפה לבנה על האפריז. חלק מחתולי הטוקסידו ערים עם עיניים ירוקות וזוהרות, וחלק נרדמו; חלק מהעששיות דולקות וחלק כבויות.</p>
          <svg viewBox="0 0 ${FRIEZE_ITEMS.length * 64 + 40} 84" style="width:100%;height:auto;background:#1a2033;border-radius:8px;margin-top:8px;" xmlns="http://www.w3.org/2000/svg">
            ${drawFrieze(44, 42, 64)}
          </svg>
          <p style="color:var(--text-dim); margin-top:8px;">ספרי בזהירות את הערים, הדולקים והירחים לפי הסדר שעל הפתק.</p>`;
        game.journal.add('note_ct_frieze', { title: 'אפריז השומרים (חצר הירח)', category: 'note', html });
        game.dialog({ title: 'אפריז החצר', wide: true, html });
      },
    });

    spots.push({
      id: 'caption', ...CAPTION, label: 'פתק השומר',
      onInteract(game) {
        const html = `<p>"רק מי שער בלילה שומר על השער: מנו רק את השומרים הערים — חתולי טוקסידו ערים, עששיות דולקות, וירחים."</p>`;
        game.journal.add('note_ct_caption', { title: 'פתק שער החצר', category: 'note', html });
        game.say('"חתולי טוקסידו ערים, עששיות דולקות, וירחים." הפתק הועתק אל מחברת הלילה.');
      },
    });

    spots.push({
      id: 'lamp', ...WALL_LAMP, label: 'פנס הקיר',
      onInteract(game) {
        game.say('אור חמים מרצד על אבני החצר. ברונו מילל ומצביע עם זנבו לעבר אגף הזכוכית של החממה שמעבר לשער.');
      },
    });

    if (!open) {
      spots.push({
        id: 'gate', ...GATE, label: 'שער הברזל — מנעול שלוש ספרות',
        onInteract(game) { openGate(game); },
      });
    } else {
      if (!(state.journal || []).some(e => e.id === 'tag_courtyard')) {
        spots.push({
          id: 'tag', x: NICHE.x - 4, y: NICHE.y - 4, w: NICHE.w + 8, h: NICHE.h + 8, label: 'תג קולר מכסף בגומחה',
          onInteract(game) {
            game.journal.add('tag_courtyard', { title: 'תג קולר — מפתח', category: 'sun', sign: 'מפתח', sun: { rays: 3, letter: 'M' } });
            game.say('מצאת, מאיה! תג קולר מכסף של ברונו: חרוט עליו סמל של מפתח, שלושה פעמונים זעירים, והאות M.');
            game.refreshScene();
          },
        });
      }
      spots.push({
        id: 'doorway', ...GATE, label: 'עברי אל החממה',
        onInteract(game) {
          if (!game.journal.has('tag_courtyard')) {
            game.journal.add('tag_courtyard', { title: 'תג קולר — מפתח', category: 'sun', sign: 'מפתח', sun: { rays: 3, letter: 'M' } });
            game.say('ברונו שולף בכפה את תג הכסף מהגומחה לפני שאתם עוברים: סמל מפתח, שלושה פעמונים, האות M.');
            game.completeRoom({ delay: 2800 });
            return;
          }
          game.completeRoom({ delay: 600 });
        },
      });
    }
    return spots;
  },

  hints: [
    { text: 'מאיה, הפתק שעל הקיר מבקש לא לספור כל דמות שבאפריז. בדקי אילו יצורים ועצמים נחשבים ערים ודולקים.', cost: 60 },
    { text: 'ספרי משמאל לימין רק את חתולי הטוקסידו שעיניהם הירוקות פקוחות, את העששיות הדולקות באור זהוב, ואת חצאי הירח הכסופים.', cost: 120 },
    { text: `כווני את מנעול השער ל-${ANSWER.join(' - ')} (ארבעה חתולים ערים, שלוש עששיות דולקות, שני ירחים).`, cost: 240 },
  ],
};

function openGate(game) {
  const v = [game.getFlag('ct_d1') ?? 0, game.getFlag('ct_d2') ?? 0, game.getFlag('ct_d3') ?? 0];
  game.openPuzzle({
    id: 'courtyard_gate',
    title: 'מנעול שער הברזל',
    render(body, api) {
      body.innerHTML = `
        ${plateHero('art/courtyard.jpg', { x: GATE.x + GATE.w / 2, y: GATE.y + GATE.h / 2 })}
        <p class="puzzle-desc">שלוש חוגות פליז על שער החצר. <em>"חתולי טוקסידו ערים, עששיות דולקות, וירחים."</em></p>
        <div class="puzzle-row" dir="ltr" id="ct-dials"></div>
        <div class="puzzle-row"><button class="btn btn-primary" id="ct-try">פתחי את השער</button></div>
        <div class="puzzle-feedback"></div>`;
      const row = body.querySelector('#ct-dials');
      v.forEach((val, i) => {
        const dial = document.createElement('div');
        dial.className = 'dial';
        dial.innerHTML = `<button class="dial-btn" data-d="1" aria-label="למעלה">&#9650;</button><div class="dial-face">${val}</div><button class="dial-btn" data-d="-1" aria-label="למטה">&#9660;</button>`;
        const face = dial.querySelector('.dial-face');
        dial.querySelectorAll('.dial-btn').forEach(btn => btn.addEventListener('click', () => {
          v[i] = (v[i] + Number(btn.dataset.d) + 10) % 10;
          face.textContent = v[i];
          face.classList.remove('tick'); void face.offsetWidth; face.classList.add('tick');
          game.playSfx('click');
          game.setFlag(`ct_d${i + 1}`, v[i]);
        }));
        row.appendChild(dial);
      });
      body.querySelector('#ct-try').addEventListener('click', () => {
        if (v[0] === ANSWER[0] && v[1] === ANSWER[1] && v[2] === ANSWER[2]) {
          game.setFlag('courtyard_open');
          game.playSfx('unlock');
          api.solved({ message: 'קליק מתכתי חד מהדהד בחצר. שער הברזל נפתח, ובגומחה שמימין מנצנץ תג הכסף הראשון של ברונו!' });
          game.refreshScene();
        } else if (v[0] === 6 || v[1] === 4) {
          api.fail('ספרת גם חתולים ישנים או עששיות כבויות — ברונו ביקש רק את אלה שערים ודולקים בלילה.');
        } else {
          api.fail('השער לא זז, מאיה. בדקי שוב את האפריז שעל הקיר.');
        }
      });
    },
  });
}
