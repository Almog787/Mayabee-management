// Shared SVG fragments + the cross-examination room factory for TRIAL BY JURY (משפט המושבעים).
// Localized in Hebrew for Maya Shaked (מאיה שקד).

import { getRole, roleName, nextName, ROLES, NEXT, PREV } from './role.js';
import { kitDefs, dock, DOCK, panel, shadow } from '../../shared/js/scenekit.js';

/* ---------- split knowledge: your tally (yours) x the bench's ruling (another's) ---------- */
export const RULINGS = {
  reverse: {
    text: 'מסרי את המניין שלך מהדבר האחרון שספרת בחזרה לראשון',
    lines: ['מסרי את המניין שלך מהדבר', 'האחרון שספרת בחזרה לראשון'],
    inverse: d => [...d].reverse().join(''),
  },
  plus1: {
    text: 'החשיכה הסתירה אחד מכל סוג — הוסיפי אחת לכל ספירה (9 הופך ל-0)',
    lines: ['החשיכה הסתירה אחד מכל סוג —', 'הוסיפי אחת לכל ספירה (9 הופך ל-0)'],
    inverse: d => [...d].map(c => (Number(c) + 9) % 10).join(''),
  },
  swap: {
    text: 'ספירתך הראשונה והאחרונה הפוכות — החליפי ביניהן',
    lines: ['ספירתך הראשונה והאחרונה', 'הפוכות — החליפי ביניהן'],
    inverse: d => d[2] + d[1] + d[0],
  },
  minus1: {
    text: 'הד הכפיל אחד מכל סוג — הפחיתי אחת מכל ספירה (0 הופך ל-9)',
    lines: ['הד הכפיל אחד מכל סוג —', 'הפחיתי אחת מכל ספירה (0 הופך ל-9)'],
    inverse: d => [...d].map(c => (Number(c) + 1) % 10).join(''),
  },
};
const RULING_ORDER = ['swap', 'minus1', 'reverse', 'plus1'];
function rulingFor(index, role) { return RULING_ORDER[(index + ['p1', 'p2', 'p3', 'p4'].indexOf(role)) % RULING_ORDER.length]; }
function effective(code, rule) { return RULINGS[rule].inverse(code) === code ? 'plus1' : rule; }

// Photoreal plates live in <game>/art/<slug>.webp; resolve against this
// module's URL so they load under Pages/Vercel/localhost alike.
const ART = new URL('../art/', import.meta.url).href;

/* ---------- palette / defs ---------- */
export function defs(slug) {
  return `${kitDefs()}
    <linearGradient id="${slug}_canopy" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#122a17"/><stop offset="0.6" stop-color="#0d1f12"/><stop offset="1" stop-color="#08140b"/>
    </linearGradient>
    <linearGradient id="${slug}_ground" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#10190d"/><stop offset="1" stop-color="#070c06"/>
    </linearGradient>
    <linearGradient id="${slug}_stone" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#5a6b4a"/><stop offset="0.5" stop-color="#40503a"/><stop offset="1" stop-color="#2c3826"/>
    </linearGradient>
    <radialGradient id="${slug}_shaft" cx="0.5" cy="0.1" r="0.7">
      <stop offset="0" stop-color="rgba(210,240,150,0.22)"/><stop offset="1" stop-color="rgba(210,240,150,0)"/>
    </radialGradient>
    <radialGradient id="${slug}_glow" cx="0.5" cy="0.4" r="0.6">
      <stop offset="0" stop-color="rgba(230,200,90,0.30)"/><stop offset="1" stop-color="rgba(230,200,90,0)"/>
    </radialGradient>`;
}

/** Full-frame photoreal plate + signature canopy light-shafts (kept). */
export function backdrop(slug) {
  return `
    <image href="${ART}${slug}.webp" x="0" y="0" width="1600" height="900" preserveAspectRatio="xMidYMid slice"/>
    <polygon points="520,0 640,0 470,600 300,600" fill="url(#${slug}_shaft)"/>
    <polygon points="1000,0 1120,0 1260,600 1080,600" fill="url(#${slug}_shaft)"/>
    <ellipse cx="800" cy="150" rx="520" ry="150" fill="url(#${slug}_glow)" opacity="0.35"/>`;
}

/** Witness-identity tag, top-centre (clear of the top-left Gus reserve). */
export function roleTag() {
  const r = ROLES[getRole()];
  return `
    <g font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif" text-anchor="middle" direction="rtl" paint-order="stroke" stroke="#08140b" stroke-linejoin="round">
      <text x="800" y="46" font-size="24" fill="#e6d16a" stroke-width="5">${r.name}</text>
      <text x="800" y="70" font-size="14" fill="#a9c98f" opacity="0.9" stroke-width="4">${r.station}</text>
    </g>`;
}

/**
 * A K-slot combination lock (digits 0-9 or letters A-Z). Your slot values must
 * match the figure the witness before you reads off their screen.
 */
export function comboLock(game, opts) {
  const slots = opts.slots;
  const vals = slots.map(() => 0);
  const modOf = (s) => (s.type === 'letter' ? 26 : 10);
  const glyph = (s, v) => (s.type === 'letter' ? String.fromCharCode(65 + (v % 26)) : String(v % 10));
  const current = () => slots.map((s, i) => glyph(s, vals[i])).join('');

  game.openPuzzle({
    id: opts.id,
    title: opts.title,
    render(body, api) {
      body.innerHTML = `
        <div class="puzzle-hero" style="background-image:url(art/pz-testimony.webp)"></div>
        <p class="puzzle-desc">${opts.desc}</p>
        <div class="puzzle-row" id="cl-dials" dir="ltr"></div>
        <div class="puzzle-row"><button class="btn btn-primary" id="cl-go">${opts.goLabel || 'הזיני עדות'}</button></div>
        <div class="puzzle-feedback"></div>`;
      const row = body.querySelector('#cl-dials');
      slots.forEach((s, i) => {
        const dial = document.createElement('div');
        dial.className = 'dial';
        dial.innerHTML = `
          <button class="dial-btn" data-d="1" aria-label="למעלה">&#9650;</button>
          <div class="dial-face">${glyph(s, vals[i])}</div>
          <button class="dial-btn" data-d="-1" aria-label="למטה">&#9660;</button>
          ${s.label ? `<div class="lever-label">${s.label}</div>` : ''}`;
        const face = dial.querySelector('.dial-face');
        dial.querySelectorAll('.dial-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            vals[i] = (vals[i] + Number(btn.dataset.d) + modOf(s)) % modOf(s);
            face.textContent = glyph(s, vals[i]);
            face.classList.remove('tick'); void face.offsetWidth; face.classList.add('tick');
            game.playSfx('click');
          });
        });
        row.appendChild(dial);
      });
      body.querySelector('#cl-go').addEventListener('click', () => {
        if (current() === opts.target) {
          game.playSfx('unlock');
          api.solved({ message: opts.solvedMsg });
          if (opts.onSolve) opts.onSolve(game);
        } else {
          api.fail(opts.failMsg || 'בית המשפט רוחש באי-שקט, מאיה — זה אינו המספר שמופיע בפרוטוקול. בדקי עם העדה שמחזיקה בפסיקה.');
        }
      });
    },
  });
}

/** Journal card for a carved evidence-token (position + letter). */
export function evidenceCard(e) {
  const pos = e.sun.rays, letter = e.sun.letter;
  return `<svg viewBox="0 0 80 92" xmlns="http://www.w3.org/2000/svg">
      <rect x="18" y="12" width="44" height="52" rx="6" fill="#3a2f18" stroke="#8a6f34" stroke-width="2.5"/>
      <rect x="24" y="18" width="32" height="40" rx="3" fill="none" stroke="#5f4d24" stroke-width="1.4"/>
      <text x="40" y="50" text-anchor="middle" font-size="26" fill="#e6d16a"
        font-family="Georgia, serif" font-weight="bold">${letter}</text>
      <text x="40" y="82" text-anchor="middle" font-size="18" fill="#cbe0a8"
        font-family="Consolas, monospace">#${pos}</text>
    </svg>
    <div class="journal-sun-cap">מוצג ${pos} &middot; "${letter}"</div>`;
}

/* ---------- the standard cross-examination scene ---------- */

const dialFlags = (slug) => [`${slug}_d0`, `${slug}_d1`, `${slug}_d2`];

function lockSvg(slug, open, label, state, tally) {
  if (open) {
    return panel({ x: 620, y: 600, w: 360, h: 210, material: 'darkwood', mount: 'post', floorY: 880, rx: 12, body: `
      <text x="800" y="712" text-anchor="middle" font-size="20" fill="#9fe08a" direction="rtl"
        font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif" class="flicker">${label} — נשבעה</text>` });
  }
  const d = dialFlags(slug).map(k => state.flags[k] ?? 0);
  // the witness board: three sworn figures, on a post driven into the ground,
  // and the witness's own tally-stick nailed across its foot
  return `${panel({ x: 620, y: 600, w: 360, h: 210, material: 'darkwood', mount: 'post', floorY: 880, rx: 12, body: `
    <text x="800" y="636" text-anchor="middle" font-size="16" fill="#d8e8b8" direction="rtl" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">${label}</text>
    ${[0, 1, 2].map(i => `
      <circle cx="${700 + i * 100}" cy="704" r="38" fill="#10190d" stroke="#8a6f34" stroke-width="4"/>
      <text x="${700 + i * 100}" y="716" text-anchor="middle" font-size="32" fill="#e6d16a" font-family="Consolas, monospace">${d[i]}</text>`).join('')}
    <rect x="660" y="756" width="280" height="38" rx="5" fill="url(#sk_wood)" stroke="#2b2015" stroke-width="2"/>
    <text x="800" y="782" text-anchor="middle" font-size="16" fill="#f1e2bf" direction="rtl" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">המניין שלך: <tspan direction="ltr" font-family="Consolas, monospace">${tally.split('').join(' · ')}</tspan></text>` })}`;
}

function defaultHints(cfg, role) {
  return [
    { text: `מאיה, המניין שלך מאותו לילה רשום על הלוח שלך — אבל כס המשפט פסק שיש לתקן אותו, והפסיקה נמצאת רק על המסך של ${roleName(PREV[role])}.`, cost: 60 },
    { text: `בקשי מ${roleName(PREV[role])} לקרוא לך את פסיקת בית המשפט לגבייך: "${RULINGS[cfg.ruleOf(role)].text}". הפעילי אותה על המניין שלך.`, cost: 120 },
    { text: `המספר שגרסתך דורשת הוא ${cfg.codes[role].split('').join(' - ')}.`, cost: 240 },
  ];
}

/**
 * Stamp out a standard cross-examination room for the current witness.
 */
export function buildRoom(cfg) {
  const { id, slug } = cfg;
  cfg.ruleOf = (role) => effective(cfg.codes[role], rulingFor(cfg.index ?? 0, role));
  const tallyOf = (role) => RULINGS[cfg.ruleOf(role)].inverse(cfg.codes[role]);
  const tokenId = (role) => `${slug}_ex_${role}`;
  const isOpen = (state) => !!state.flags[`${slug}_open`];

  return {
    // the code this role's lock accepts (room-lint checks the last hint states it)
    solution: role => cfg.codes[role],
    id,
    get title() { return cfg.titleFor(getRole()); },
    get intro() { return cfg.introFor(getRole()); },

    scene(state) {
      const role = getRole();
      const open = isOpen(state);
      const relayFor = nextName(role);
      const token = cfg.tokens && cfg.tokens[role];
      const showToken = token && !state.journal.some(e => e.id === tokenId(role));
      const lines = RULINGS[cfg.ruleOf(NEXT[role])].lines;

      return `
      <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
        <defs>${defs(slug)}</defs>
        ${backdrop(slug)}
        ${roleTag()}

        <!-- RELAY: your court notes hold the bench's ruling on ${relayFor}'s tally -->
        ${dock({ x: 556, y: 150, w: 488, h: 176 }, `
          <text x="800" y="186" text-anchor="middle" font-size="16" fill="#4a3a22" direction="rtl"
            font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif" font-weight="bold">פסיקת הכס לגבי ${relayFor}</text>
          <text x="800" y="228" text-anchor="middle" font-size="17" fill="#26221a" direction="rtl" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">${lines[0]}</text>
          <text x="800" y="256" text-anchor="middle" font-size="17" fill="#26221a" direction="rtl" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">${lines[1]}</text>
          <text x="800" y="298" text-anchor="middle" font-size="13" fill="#6b5a3a" direction="rtl"
            font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">הקריאי זאת לאותה עדה</text>`, { kind: 'notebook', title: 'רשימות בית הדין' })}

        ${lockSvg(slug, open, cfg.lockLabel, state, tallyOf(role))}

        <!-- something to examine: a bark-board on a stake, right side -->
        ${panel({ x: 1180, y: 360, w: 300, h: 150, material: 'darkwood', mount: 'post', floorY: 760, rx: 8, body: `
          <circle cx="1330" cy="420" r="26" fill="url(#${slug}_glow)"/>
          <text x="1330" y="490" text-anchor="middle" font-size="14" fill="#d8e8b8" direction="rtl"
            font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">${cfg.loreFor(role).label || 'בחינת ראיה'}</text>` })}

        ${showToken ? `
        <g class="beckon" data-mount="floor">
          ${shadow(300, 682, 44, 8)}
          <rect x="272" y="612" width="56" height="66" rx="6" fill="#3a2f18" stroke="#8a6f34" stroke-width="4"/>
          <circle cx="300" cy="645" r="46" fill="rgba(230,200,90,0.10)"/>
          <text x="300" y="655" text-anchor="middle" font-size="24" fill="#e6d16a" font-family="Georgia, serif" font-weight="bold">${token.letter}</text>
          <text x="300" y="702" text-anchor="middle" font-size="14" fill="#cbe0a8" direction="rtl" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">תג מגולף</text>
        </g>` : ''}
      </svg>`;
    },

    hotspots(state) {
      const role = getRole();
      const spots = [];
      const open = isOpen(state);
      const relayFor = nextName(role);

      spots.push({
        id: 'relay', ...DOCK, label: `פסיקת הכס לגבי ${relayFor}`,
        onInteract(game) {
          const html = `<div class="chartcard"><div class="chart-title">הכס לגבי ${relayFor}</div>
            <p>ברשימות בית הדין שלך, על אודות <strong>המניין שלה</strong>:</p>
            <p style="font-size:19px;color:#f2ffe0;text-align:center;">&ldquo;${RULINGS[cfg.ruleOf(NEXT[role])].text}&rdquo;</p></div>
            <div class="relay">פסיקה זו מתקנת את המניין של <strong>${relayFor}</strong>, מאיה — לא את שלך. המניין שלה מופיע על הלוח שלה; רק שילוב שני החלקים יוצר את העדות המושבעת.</div>`;
          game.journal.add(`${slug}_relay`, { title: `הכס לגבי ${relayFor}`, category: 'note', html });
          game.dialog({ title: `חקירה נגדית: ${relayFor}`, html });
        },
      });

      const lore = cfg.loreFor(role);
      spots.push({
        id: 'lore', x: 1180, y: 360, w: 300, h: 150, label: lore.label || 'בחינת ראיה',
        onInteract(game) {
          game.journal.add(`${slug}_lore`, { title: lore.title, category: 'note', html: lore.html });
          game.dialog({ title: lore.title, html: lore.html });
        },
      });

      const token = cfg.tokens && cfg.tokens[role];
      if (token && !state.journal.some(e => e.id === tokenId(role))) {
        spots.push({
          id: 'token', x: 250, y: 600, w: 110, h: 120, label: 'תג ראיה מגולף',
          onInteract(game) {
            game.journal.add(tokenId(role), { title: `מוצג #${token.pos}`, category: 'sun', sun: { rays: token.pos, letter: token.letter } });
            game.say(`תג מגולף מעץ תאנה, מאיה, מסומן ב-#${token.pos} ובאות ${token.letter}. ארבעה מוצגים כאלה יאייתו את שמה של הגנבת האמיתית — הזינו אותם לפי הסדר בגזר הדין.`);
            game.refreshScene();
          },
        });
      }

      if (!open) {
        spots.push({
          id: 'lock', x: 620, y: 600, w: 360, h: 210, label: `${cfg.lockLabel} — שלוש ספרות`,
          onInteract(game) {
            const holder = roleName(PREV[role]);
            comboLock(game, {
              id: `${slug}_lock`,
              title: cfg.lockLabel,
              desc: `שלוש ספרות. המניין שלך מציג <strong dir="ltr">${tallyOf(role).split('').join(' · ')}</strong> &mdash; אך כס המשפט פסק שיש לתקן אותו, והפסיקה נמצאת אצל <strong>${holder}</strong>. שאלי אותה, ואז הישבעי על המספר המתוקן.`,
              slots: [{ type: 'digit' }, { type: 'digit' }, { type: 'digit' }],
              target: cfg.codes[role],
              goLabel: 'הישבעי על העדות',
              solvedMsg: cfg.solvedMsg || 'הפרוטוקול מתאזן. המשפט ממשיך.',
              onSolve(g) { g.setFlag(`${slug}_open`); g.refreshScene(); },
            });
          },
        });
      } else {
        spots.push({
          id: 'through', x: 620, y: 600, w: 360, h: 210, label: 'קראי לעדה הבאה',
          onInteract(game) {
            if (token && !state.journal.some(e => e.id === tokenId(role))) {
              game.journal.add(tokenId(role), { title: `מוצג #${token.pos}`, category: 'sun', sun: { rays: token.pos, letter: token.letter } });
              game.say(`לפני שבית הדין מתקדם את מתעדת את התג המגולף בפרוטוקול: מוצג #${token.pos}, האות ${token.letter}.`);
              game.completeRoom({ delay: 3000 });
              return;
            }
            game.completeRoom({ delay: 600 });
          },
        });
      }

      return spots;
    },

    hintContext() { return getRole(); },
    hints() { return cfg.hints ? cfg.hints(getRole()) : defaultHints(cfg, getRole()); },
  };
}
