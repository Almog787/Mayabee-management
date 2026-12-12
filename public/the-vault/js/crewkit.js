// Shared SVG fragments + the cross-read room factory for THE VAULT (הכספת).
// Localized in Hebrew for Maya Shaked (מאיה שקד).

import { getRole, roleName, nextName, ROLES, NEXT, PREV } from './role.js';
import { kitDefs, dock, DOCK, panel, shadow, plateHero } from '../../shared/js/scenekit.js';

/* ---------- split knowledge: serial plate (yours) x rule (a crewmate's) ----------
 * No lock code is ever shown whole. Each station has a serial stamped on its
 * own plate; the RULE that turns that serial into the code is on the previous
 * crewmate's screen. Neither half opens anything alone. The rule rotates by
 * room and role so no two crewmates work the same way in the same scene. */
export const RULES = {
  reverse: {
    text: 'קראי את הספרות שעל לוחית הסדרה הפוך',
    lines: ['קראי את הספרות שעל', 'לוחית הסדרה הפוך'],
    inverse: d => [...d].reverse().join(''),
  },
  plus1: {
    text: 'הוסיפי אחת לכל ספרה בלוחית (9 הופך ל-0)',
    lines: ['הוסיפי אחת לכל ספרה', 'בלוחית (9 הופך ל-0)'],
    inverse: d => [...d].map(c => (Number(c) + 9) % 10).join(''),
  },
  swap: {
    text: 'החליפי בין הספרה הראשונה לאחרונה בלוחית',
    lines: ['החליפי בין הספרה', 'הראשונה לאחרונה בלוחית'],
    inverse: d => d[2] + d[1] + d[0],
  },
  minus1: {
    text: 'הפחיתי אחת מכל ספרה בלוחית (0 הופך ל-9)',
    lines: ['הפחיתי אחת מכל ספרה', 'בלוחית (0 הופך ל-9)'],
    inverse: d => [...d].map(c => (Number(c) + 1) % 10).join(''),
  },
};
const RULE_ORDER = ['reverse', 'plus1', 'swap', 'minus1'];
export function ruleFor(roomIndex, role) {
  const i = (roomIndex + ['p1', 'p2', 'p3', 'p4'].indexOf(role)) % RULE_ORDER.length;
  return RULE_ORDER[i];
}
/** The serial stamped at a station: the code run backwards through its rule. */
export function serialFor(code, rule) {
  const d = RULES[rule].inverse(code);
  return d === code ? RULES.plus1.inverse(code) : d;
}
function effectiveRule(code, rule) { return RULES[rule].inverse(code) === code ? 'plus1' : rule; }

// Photoreal plates live in <game>/art/<slug>.webp; resolve against this
// module's URL so they load under Pages/Vercel/localhost alike.
const ART = new URL('../art/', import.meta.url).href;
export function art(file) { return `${ART}${file}`; }

/* ---------- palette / defs ---------- */
export function defs(slug) {
  return `${kitDefs()}
    <linearGradient id="${slug}_wall" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#1b2330"/><stop offset="0.6" stop-color="#121821"/><stop offset="1" stop-color="#0b0f16"/>
    </linearGradient>
    <linearGradient id="${slug}_floor" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#0e131b"/><stop offset="1" stop-color="#05070b"/>
    </linearGradient>
    <linearGradient id="${slug}_steel" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#3a4656"/><stop offset="0.5" stop-color="#586878"/><stop offset="1" stop-color="#2b3547"/>
    </linearGradient>
    <radialGradient id="${slug}_glow" cx="0.5" cy="0.4" r="0.6">
      <stop offset="0" stop-color="rgba(120,240,190,0.22)"/><stop offset="1" stop-color="rgba(120,240,190,0)"/>
    </radialGradient>
    <radialGradient id="${slug}_amber" cx="0.5" cy="0.4" r="0.6">
      <stop offset="0" stop-color="rgba(255,206,120,0.30)"/><stop offset="1" stop-color="rgba(255,206,120,0)"/>
    </radialGradient>`;
}

/** Full-frame photoreal plate + a soft work-lamp bloom (kept for warmth). */
export function backdrop(slug) {
  return `
    <image href="${ART}${slug}.webp" x="0" y="0" width="1600" height="900" preserveAspectRatio="xMidYMid slice"/>
    <ellipse cx="800" cy="150" rx="520" ry="150" fill="url(#${slug}_amber)" opacity="0.3"/>`;
}

/** Role-identity tag, top-centre (clear of the top-left Gus reserve). */
export function roleTag() {
  const r = ROLES[getRole()];
  return `
    <g font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif" text-anchor="middle" direction="rtl" paint-order="stroke" stroke="#05070b" stroke-linejoin="round">
      <text x="800" y="46" font-size="24" fill="#7cf0be" stroke-width="5">${r.name}</text>
      <text x="800" y="70" font-size="14" fill="#8fb6c4" opacity="0.9" stroke-width="4">${r.station}</text>
    </g>`;
}

/**
 * A K-slot combination lock (digits 0-9 or letters A-Z). Your slot values must
 * match the code your crewmate reads off their screen.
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
        ${opts.hero || ''}
        <p class="puzzle-desc">${opts.desc}</p>
        <div class="puzzle-row" id="cl-dials" dir="ltr"></div>
        <div class="puzzle-row"><button class="btn btn-primary" id="cl-go">${opts.goLabel || 'קבעי קוד'}</button></div>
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
          api.fail(opts.failMsg || 'הבריח מחזיק חזק, מאיה. זה לא הקוד שלך — בדקי מול שותפת הצוות שמחזיקה את הכלל.');
        }
      });
    },
  });
}

/** Journal card for a brass tumbler-chip collectible (position + digit). */
export function chipCard(e) {
  const pos = e.sun.rays, digit = e.sun.letter;
  return `<svg viewBox="0 0 80 92" xmlns="http://www.w3.org/2000/svg">
      <circle cx="40" cy="38" r="26" fill="#241c08" stroke="#c9a227" stroke-width="2.5"/>
      <circle cx="40" cy="38" r="20" fill="none" stroke="#7a5f18" stroke-width="1.4"/>
      <text x="40" y="48" text-anchor="middle" font-size="26" fill="#e8c85a"
        font-family="Consolas, monospace" font-weight="bold">${digit}</text>
      <text x="40" y="82" text-anchor="middle" font-size="20" fill="#e8dcc0"
        font-family="Georgia, serif">#${pos}</text>
    </svg>
    <div class="journal-sun-cap">זיז ${pos} &middot; "${digit}"</div>`;
}

/* ---------- the standard cross-read scene ---------- */

// Default three-tier hints for a cross-read lock, if a room doesn't override.
function defaultHints(cfg, role) {
  return [
    { text: `מאיה, הקוד של המנעול שלך לא כתוב בשלמותו בשום מקום. החצי הראשון הוא המספר הסידורי שמוטבע על המנעול שלך; החצי השני — מה לעשות איתו — נמצא על המסך של ${roleName(PREV[role])}.`, cost: 60 },
    { text: `בקשי מ${roleName(PREV[role])} לקרוא לך את הכלל שעל המסך שלה: "${RULES[cfg.ruleOf(role)].text}". הפעילי אותו על לוחית הסדרה שלך.`, cost: 120 },
    { text: `הקוד שלך עבור ${cfg.lockLabel} הוא ${cfg.codes[role].split('').join(' - ')}.`, cost: 240 },
  ];
}

function lockSvg(slug, open, label, serial) {
  if (open) {
    return panel({ x: 620, y: 600, w: 360, h: 210, material: 'steel', mount: 'bolts', rx: 12, body: `
      <rect x="632" y="612" width="336" height="186" rx="8" fill="#05070d"/>
      <text x="800" y="712" text-anchor="middle" font-size="20" fill="#7cf0be" direction="rtl"
        font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif" class="flicker">${label} — פתוח</text>` });
  }
  // Photoreal brass combination panel, bolted to the wall; the engraved name-plate
  // carries the label, and a stamped serial tag is riveted beneath it.
  return `<g text-anchor="middle" data-mount="bolts">
    ${shadow(800, 812, 190, 10, 0.6)}
    <image href="${art('lock-panel.webp')}" x="620" y="600" width="360" height="210" preserveAspectRatio="xMidYMid meet"/>
    <text x="800" y="666" font-size="15" fill="#241c08" direction="rtl" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif" font-weight="bold">${label}</text>
    <rect x="730" y="814" width="140" height="34" rx="4" fill="url(#sk_brass)" stroke="#4f3b10" stroke-width="2"/>
    <circle cx="740" cy="831" r="3" fill="#2a1d05"/><circle cx="860" cy="831" r="3" fill="#2a1d05"/>
    <text x="800" y="838" font-size="17" fill="#241c08" letter-spacing="4" font-family="Consolas, monospace" direction="ltr">${serial.split('').join(' ')}</text>
  </g>`;
}

/**
 * Stamp out a standard cross-read room for the current role.
 */
export function buildRoom(cfg) {
  const { id, slug } = cfg;
  cfg.ruleOf = (role) => effectiveRule(cfg.codes[role], ruleFor(cfg.index ?? 0, role));
  const serialOf = (role) => serialFor(cfg.codes[role], ruleFor(cfg.index ?? 0, role));
  const chipId = (role) => `${slug}_chip_${role}`;
  const isOpen = (state) => !!state.flags[`${slug}_open`];
  const myChip = () => cfg.chips && cfg.chips[getRole()];
  const hasChip = (state) => state.journal.some(e => e.id === chipId(getRole()));

  return {
    // the code this role's lock accepts (room-lint checks the last hint states it)
    solution: role => cfg.codes[role],
    id,
    get title() { return cfg.titleFor(getRole()); },
    get intro() { return cfg.introFor(getRole()); },

    scene(state) {
      const role = getRole();
      const open = isOpen(state);
      const relayFor = cfg.relayName ? cfg.relayName(role) : nextName(role);
      const chip = myChip();
      const showChip = chip && !hasChip(state);
      const lines = RULES[cfg.ruleOf(NEXT[role])].lines;

      return `
      <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
        <defs>${defs(slug)}</defs>
        ${backdrop(slug)}
        ${roleTag()}

        <!-- RELAY: your crew radio holds the RULE for ${relayFor}'s lock (their serial is on their plate) -->
        ${dock({ x: 556, y: 150, w: 488, h: 176 }, `
          <text x="800" y="190" text-anchor="middle" font-size="16" fill="#9fc7dd" direction="rtl"
            font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">כלל המנעול של ${relayFor}</text>
          <text x="800" y="232" text-anchor="middle" font-size="19" fill="#e8c85a" direction="rtl"
            font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">${lines[0]}</text>
          <text x="800" y="262" text-anchor="middle" font-size="19" fill="#e8c85a" direction="rtl"
            font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">${lines[1]}</text>
          <text x="800" y="300" text-anchor="middle" font-size="13" fill="#9fb0c4" direction="rtl"
            font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">הקריאי זאת לשותפתך בקשר</text>`, { kind: 'radio', title: 'רדיו הצוות' })}

        ${lockSvg(slug, open, cfg.lockLabel, serialOf(role))}

        <!-- something to examine, bolted to the right-hand wall -->
        ${panel({ x: 1180, y: 360, w: 300, h: 150, material: 'steel', mount: 'bolts', rx: 8, body: `
          <rect x="1196" y="376" width="268" height="94" rx="4" fill="#0a1622"/>
          <circle cx="1330" cy="423" r="26" fill="url(#${slug}_glow)"/>
          <text x="1330" y="494" text-anchor="middle" font-size="14" fill="#cfd8e3" direction="rtl"
            font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">${cfg.loreFor(role).label || 'בחינה מקרוב'}</text>` })}

        ${showChip ? `
        <g class="beckon" data-mount="floor">
          ${shadow(300, 672, 44, 8)}
          <circle cx="300" cy="640" r="30" fill="#241c08" stroke="#c9a227" stroke-width="4"/>
          <circle cx="300" cy="640" r="46" fill="rgba(201,162,39,0.10)"/>
          <text x="300" y="650" text-anchor="middle" font-size="24" fill="#e8c85a" font-family="Consolas, monospace" font-weight="bold">${chip.digit}</text>
          <text x="300" y="700" text-anchor="middle" font-size="14" fill="#e8dcc0" direction="rtl" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">אסימון פליז</text>
        </g>` : ''}
      </svg>`;
    },

    hotspots(state) {
      const role = getRole();
      const spots = [];
      const open = isOpen(state);
      const relayFor = cfg.relayName ? cfg.relayName(role) : nextName(role);

      spots.push({
        id: 'relay', ...DOCK, label: `כלל המנעול של ${relayFor} (להקראה בקשר)`,
        onInteract(game) {
          const rule = RULES[cfg.ruleOf(NEXT[role])].text;
          const html = `<div class="chartcard"><div class="chart-title">${relayFor} — כלל המנעול</div>
            <p>בקשר הצוותי, מיועד למנעול שלה:</p>
            <p style="font-size:20px;color:#eafffb;text-align:center;">&ldquo;${rule}&rdquo;</p></div>
            <div class="relay">זהו הכלל של <strong>${relayFor}</strong>, מאיה. המספר הסידורי מוטבע על המנעול שלה עצמה — רק שילוב שני החצאים יחשוף את הקוד.</div>`;
          game.journal.add(`${slug}_relay`, { title: `הכלל של ${relayFor}`, category: 'note', html });
          game.dialog({ title: `המנעול של ${relayFor}`, html });
        },
      });

      const lore = cfg.loreFor(role);
      spots.push({
        id: 'lore', x: 1180, y: 360, w: 300, h: 150, label: lore.label || 'התבוננות מקרוב',
        onInteract(game) {
          game.journal.add(`${slug}_lore`, { title: lore.title, category: 'note', html: lore.html });
          game.dialog({ title: lore.title, html: lore.html });
        },
      });

      const chip = cfg.chips && cfg.chips[role];
      if (chip && !state.journal.some(e => e.id === chipId(role))) {
        spots.push({
          id: 'chip', x: 250, y: 590, w: 110, h: 120, label: 'אסימון פליז של זיז מנעול',
          onInteract(game) {
            game.journal.add(chipId(role), { title: `אסימון זיז #${chip.pos}`, category: 'sun', sun: { rays: chip.pos, letter: chip.digit } });
            game.say(`אסימון פליז של זיז מנעול, מוטבע עליו #${chip.pos} והספרה ${chip.digit}. שישה כאלה מרכיבים את הקוד הסופי של הכספת — תאספו ותחברו אותם בסוף לפי הסדר, מאיה.`);
            game.refreshScene();
          },
        });
      }

      if (!open) {
        spots.push({
          id: 'lock', x: 620, y: 600, w: 360, h: 210, label: `${cfg.lockLabel} — שלוש חוגות`,
          onInteract(game) {
            const holder = roleName(PREV[role]);
            comboLock(game, {
              id: `${slug}_lock`,
              hero: plateHero(art(`${slug}.webp`), { x: 800, y: 470 }, 1.25),
              title: cfg.lockLabel,
              desc: `שלוש חוגות, 0&ndash;9. לוחית הסדרה שלך מציגה <strong dir="ltr">${serialOf(role).split('').join(' ')}</strong> &mdash; אבל הקוד הוא הלוחית לאחר הפעלת כלל שמופיע רק אצל <strong>${holder}</strong>. שאלי אותה.`,
              slots: [{ type: 'digit' }, { type: 'digit' }, { type: 'digit' }],
              target: cfg.codes[role],
              goLabel: 'סובבי בריח',
              solvedMsg: cfg.solvedMsg || 'הבריח צונח במקומו. הקול של שותפתך בקשר היה המפתח.',
              onSolve(g) { g.setFlag(`${slug}_open`); g.refreshScene(); },
            });
          },
        });
      } else {
        spots.push({
          id: 'through', x: 620, y: 600, w: 360, h: 210, label: 'התקדמי הלאה',
          onInteract(game) {
            if (chip && !state.journal.some(e => e.id === chipId(role))) {
              game.journal.add(chipId(role), { title: `אסימון זיז #${chip.pos}`, category: 'sun', sun: { rays: chip.pos, letter: chip.digit } });
              game.say(`בדרך פנימה את חוטפת את אסימון הפליז: #${chip.pos}, הספרה ${chip.digit}. הכספת תדרוש את ששתם.`);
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
