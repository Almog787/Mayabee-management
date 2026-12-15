// ROOM 1 — The Moonlit Courtyard (חצר הירח). Flagship opener at House #13.
// Step 1: Inspect the enchanted House #13 mailbox & rusted doorbell for story & humor,
//   then uncover Grandmother Ella's brass flint lighter hidden in the stone planter.
// Step 2: Light the cold iron wall lamp with the brass lighter so the courtyard frieze
//   awakens (emerald blinking cat eyes + warm lantern glow).
// Step 3: Count only what keeps watch in the night: awake cats (4), lit lanterns (3),
//   and moons (2) -> 4 - 3 - 2 on the iron gate dials.
// Reward: Silver Collar Seal #3 (Key sign, M, 3 bells).

import { kitDefs, panel, shadow, plateHero } from '../../../shared/js/scenekit.js';
import { registerItems } from '../../../shared/js/items.js';

registerItems({
  flint_lighter: {
    name: 'מצת פליז עתיק',
    description: 'מצת פליז חרוט בראשי התיבות של סבתא אלה — עדיין פולט ניצוץ חם שמסוגל להדליק עששית חצר.',
    icon: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
      <rect x="14" y="18" width="20" height="22" rx="4" fill="#a7822e" stroke="#f7de8a" stroke-width="2"/>
      <path d="M16 18 L16 12 Q24 9 32 12 L32 18" fill="#5d6270" stroke="#e6ebf5" stroke-width="1.5"/>
      <path d="M24 3 C29 9 29 14 24 16 C19 14 19 9 24 3 Z" fill="#ffb84d"/>
      <circle cx="24" cy="29" r="4" fill="#18213a" stroke="#f7de8a" stroke-width="1.3"/>
    </svg>`,
  },
});

function isLit(state) { return !!state.flags.courtyard_lit; }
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

const FRIEZE = { x: 460, y: 74, w: 840, h: 104 };
const CAPTION = { x: 260, y: 270, w: 320, h: 196 };
const BELL = { x: 590, y: 310, w: 92, h: 120 };
const MAILBOX = { x: 250, y: 510, w: 155, h: 220 };
const PLANTER = { x: 430, y: 595, w: 155, h: 165 };
const GATE = { x: 696, y: 230, w: 208, h: 370 };
const WALL_LAMP = { x: 1020, y: 290, w: 120, h: 160 };
const NICHE = { x: 1180, y: 360, w: 140, h: 156 };

function friezeIcon(kind, x, y, lit) {
  switch (kind) {
    case 'tux_awake':
      return `<g transform="translate(${x} ${y})">
        <path d="M-14 2 L-16 -16 L-5 -7 L5 -7 L16 -16 L14 2 Z" fill="#12151e" stroke="${lit ? '#d9b150' : '#58627a'}" stroke-width="1.5"/>
        <ellipse cx="0" cy="4" rx="15" ry="12" fill="#12151e" stroke="${lit ? '#d9b150' : '#58627a'}" stroke-width="1.5"/>
        <path d="M0 3 L-6 14 L6 14 Z" fill="${lit ? '#f3f5fa' : '#8590a8'}"/>
        <g class="${lit ? 'mb-blink' : ''}">
          <circle cx="-5.5" cy="1" r="2.6" fill="${lit ? '#6de38e' : '#323a4d'}"/>
          <circle cx="5.5" cy="1" r="2.6" fill="${lit ? '#6de38e' : '#323a4d'}"/>
        </g>
      </g>`;
    case 'tux_sleep':
      return `<g transform="translate(${x} ${y})">
        <ellipse cx="0" cy="7" rx="16" ry="11" fill="#1e222d" stroke="#7c879e" stroke-width="1.4"/>
        <path d="M-11 -1 L-12 -11 L-4 -4 M11 -1 L12 -11 L4 -4" stroke="#7c879e" stroke-width="1.4" fill="#1e222d"/>
        <path d="M-7 5 q3 2 6 0 M2 5 q3 2 6 0" stroke="#9aa7c4" stroke-width="1.5" fill="none"/>
      </g>`;
    case 'lantern_lit':
      return `<g transform="translate(${x} ${y})">
        ${lit ? '<circle cx="0" cy="2" r="20" fill="rgba(255,190,92,0.24)" class="glow"/>' : ''}
        <path d="M-9 -10 L9 -10 L11 12 L-11 12 Z" fill="${lit ? '#ffb84d' : '#2d3342'}" stroke="#4f3b10" stroke-width="1.8"/>
        <path d="M-11 -10 L0 -18 L11 -10 Z" fill="#2c3345" stroke="${lit ? '#d9b150' : '#5f687e'}" stroke-width="1.5"/>
        <rect x="-4" y="-3" width="8" height="10" rx="3" fill="${lit ? '#fff3c4' : '#434b60'}" class="${lit ? 'torch-flame' : ''}"/>
      </g>`;
    case 'lantern_off':
      return `<g transform="translate(${x} ${y})">
        <path d="M-9 -10 L9 -10 L11 12 L-11 12 Z" fill="#1b202b" stroke="#626c82" stroke-width="1.6"/>
        <path d="M-11 -10 L0 -18 L11 -10 Z" fill="#181c26" stroke="#626c82" stroke-width="1.5"/>
        <line x1="-8" y1="-6" x2="8" y2="10" stroke="#495163" stroke-width="1.3"/>
      </g>`;
    case 'moon':
      return `<g transform="translate(${x} ${y})">
        <path d="M5 -14 A15 15 0 1 0 5 16 A11 11 0 1 1 5 -14 Z" fill="${lit ? '#e6ecf8' : '#7b87a0'}" stroke="#8cb9e8" stroke-width="1.5"/>
      </g>`;
  }
  return '';
}

function drawFrieze(x0, y, step, lit) {
  return FRIEZE_ITEMS.map((k, i) => friezeIcon(k, x0 + i * step, y, lit)).join('');
}

export default {
  id: 'courtyard',
  solution: ANSWER,
  title: 'חצר הירח — שער בית מס׳ 13',
  intro: 'בשעה 23:45 בדיוק נטרקה מאחוריכם דלת הכניסה של בית מס׳ 13, ומשחק הלילה של סבתא אלה הפעיל את מנגנון השער: ארבעת חותמות הכסף של קולרו של ברונו התפזרו ברחבי האחוזה. ברונו מביט בשער החשוך בקרירות תהומית — בלי אור בפנס הקיר, אפילו החתול שלך מסרב לנחש מי מהפסלים ער.',
  lintStates: [
    { label: 'lit', flags: { courtyard_lit: true } },
    { label: 'open', flags: { courtyard_lit: true, courtyard_open: true } },
  ],

  scene(state) {
    const lit = isLit(state);
    const open = gateOpen(state);
    const hasLighter = !!state.flags.ct_lighter_taken;
    const tagHere = open && !state.journal?.some?.(e => e.id === 'tag_courtyard');
    const d = [state.flags.ct_d1 ?? 0, state.flags.ct_d2 ?? 0, state.flags.ct_d3 ?? 0];

    return `
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>
        ${kitDefs()}
        <radialGradient id="mb_ct_lamp" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stop-color="rgba(255,190,92,0.48)"/><stop offset="1" stop-color="rgba(255,190,92,0)"/>
        </radialGradient>
        <radialGradient id="mb_ct_moon" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stop-color="rgba(130,175,255,0.28)"/><stop offset="1" stop-color="rgba(130,175,255,0)"/>
        </radialGradient>
      </defs>
      <image href="art/courtyard.jpg" x="0" y="0" width="1600" height="900" preserveAspectRatio="xMidYMid slice"/>
      <ellipse cx="800" cy="140" rx="460" ry="180" fill="url(#mb_ct_moon)" class="mb-moonbeam" data-fx="glow"/>
      <g data-fx="stars">
        <circle cx="310" cy="64" r="2.6" fill="#fff7d6" class="mb-star"/>
        <circle cx="408" cy="48" r="2" fill="#cfe0ff" class="mb-star d1"/>
        <circle cx="1360" cy="72" r="2.8" fill="#fff7d6" class="mb-star d2"/>
        <circle cx="1445" cy="112" r="2" fill="#cfe0ff" class="mb-star d3"/>
        <circle cx="1490" cy="54" r="2.4" fill="#fff7d6" class="mb-star d1"/>
      </g>
      ${lit ? `<ellipse cx="1080" cy="360" rx="215" ry="175" fill="url(#mb_ct_lamp)" class="glow" data-fx="glow"/>
        <ellipse cx="880" cy="122" rx="440" ry="64" fill="rgba(255,205,112,0.16)" class="glow" data-fx="glow"/>` : ''}

      <!-- Frieze above the courtyard arch -->
      ${panel({ ...FRIEZE, material: 'slate', mount: 'inset', rx: 6, body: `
        <line x1="${FRIEZE.x + 18}" y1="${FRIEZE.y + 72}" x2="${FRIEZE.x + FRIEZE.w - 18}" y2="${FRIEZE.y + 72}" stroke="#525d78" stroke-width="2"/>
        ${drawFrieze(FRIEZE.x + 48, FRIEZE.y + 42, 68, lit)}
        ${!lit ? `<text x="${FRIEZE.x + FRIEZE.w / 2}" y="${FRIEZE.y + 92}" text-anchor="middle" direction="rtl" font-size="13.5" fill="#9aa7c4" font-family="Heebo, Georgia, serif">האפריז שרוי בצל — הדליקי את פנס הקיר כדי להבחין בערים</text>` : ''}` })}

      <!-- Watchman's parchment -->
      ${panel({ ...CAPTION, material: 'parchment', mount: 'pinned', rx: 4, body: `
        <g font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif" fill="#2e2210" direction="rtl" text-anchor="middle">
          <text x="${CAPTION.x + CAPTION.w / 2}" y="${CAPTION.y + 40}" font-size="17" font-weight="bold">"רק מי שער בלילה עובר בשער:</text>
          <text x="${CAPTION.x + CAPTION.w / 2}" y="${CAPTION.y + 74}" font-size="16">מנו רק את השומרים הערים —</text>
          <text x="${CAPTION.x + CAPTION.w / 2}" y="${CAPTION.y + 104}" font-size="16">חתולי טוקסידו ערים,</text>
          <text x="${CAPTION.x + CAPTION.w / 2}" y="${CAPTION.y + 134}" font-size="16">עששיות דולקות, וירחים."</text>
          <text x="${CAPTION.x + CAPTION.w / 2}" y="${CAPTION.y + 170}" font-size="14" fill="#6b4f22">(רדומים וכבויים אינם בתוקף)</text>
        </g>` })}

      <!-- Animated rusty brass doorbell -->
      <g data-mount="bolts" transform="translate(${BELL.x + 46} ${BELL.y + 36})">
        <rect x="-26" y="-22" width="52" height="86" rx="10" fill="#18213a" stroke="#d9b150" stroke-width="2"/>
        <g class="mb-bell-ring">
          <path d="M-15 18 Q-14 -4 0 -6 Q14 -4 15 18 Z" fill="url(#sk_brass)" stroke="#2a1d05" stroke-width="1.8"/>
          <circle cx="0" cy="21" r="4" fill="#f7de8a"/>
        </g>
        <text x="0" y="54" text-anchor="middle" direction="rtl" font-size="14" fill="#e6ebf5" font-family="Heebo, Georgia, serif">פעמון</text>
      </g>

      <!-- Enchanted House #13 Mailbox on iron post -->
      <g data-mount="post">
        ${shadow(MAILBOX.x + 76, MAILBOX.y + 214, 58, 12)}
        <rect x="${MAILBOX.x + 68}" y="${MAILBOX.y + 92}" width="16" height="122" fill="url(#sk_iron)"/>
        <path d="M${MAILBOX.x + 22} ${MAILBOX.y + 38} Q${MAILBOX.x + 76} ${MAILBOX.y + 2} ${MAILBOX.x + 130} ${MAILBOX.y + 38} L${MAILBOX.x + 130} ${MAILBOX.y + 104} L${MAILBOX.x + 22} ${MAILBOX.y + 104} Z" fill="#202a42" stroke="#d9b150" stroke-width="2.5"/>
        <rect x="${MAILBOX.x + 44}" y="${MAILBOX.y + 54}" width="64" height="12" rx="3" fill="#070a14" stroke="#d9b150" stroke-width="1.3"/>
        <text x="${MAILBOX.x + 76}" y="${MAILBOX.y + 88}" text-anchor="middle" direction="rtl" font-size="15" fill="#f7de8a" font-family="Heebo, Georgia, serif" font-weight="bold">דואר 13</text>
      </g>

      <!-- Stone planter hiding the brass flint lighter -->
      <g data-mount="floor">
        ${shadow(PLANTER.x + 76, PLANTER.y + 150, 74, 14)}
        <path d="M${PLANTER.x + 18} ${PLANTER.y + 74} L${PLANTER.x + 136} ${PLANTER.y + 74} L${PLANTER.x + 122} ${PLANTER.y + 148} L${PLANTER.x + 32} ${PLANTER.y + 148} Z" fill="url(#sk_stone)" stroke="#2c2418" stroke-width="2.5"/>
        <ellipse cx="${PLANTER.x + 56}" cy="${PLANTER.y + 62}" rx="28" ry="18" fill="#2f4d39"/>
        <ellipse cx="${PLANTER.x + 96}" cy="${PLANTER.y + 64}" rx="26" ry="16" fill="#243d2d"/>
        ${!hasLighter ? `<g transform="translate(${PLANTER.x + 104} ${PLANTER.y + 52})"><g class="beckon">
          <rect x="-12" y="-15" width="24" height="28" rx="4" fill="#d9b65a" stroke="#2a1d05" stroke-width="2"/>
          <circle cx="0" cy="-2" r="5" fill="#ffb84d"/>
        </g></g>` : ''}
      </g>

      <!-- Iron wall lamp -->
      <g data-mount="bracket">
        <path d="M${WALL_LAMP.x + 20} ${WALL_LAMP.y + 24} L${WALL_LAMP.x + 62} ${WALL_LAMP.y + 24} L${WALL_LAMP.x + 62} ${WALL_LAMP.y + 44}" fill="none" stroke="#363d49" stroke-width="6" stroke-linecap="round"/>
        <path d="M${WALL_LAMP.x + 38} ${WALL_LAMP.y + 44} L${WALL_LAMP.x + 86} ${WALL_LAMP.y + 44} L${WALL_LAMP.x + 80} ${WALL_LAMP.y + 114} L${WALL_LAMP.x + 44} ${WALL_LAMP.y + 114} Z" fill="${lit ? '#ffd37a' : '#1b202b'}" stroke="#d9b150" stroke-width="2.4"/>
        ${lit
          ? `<path d="M${WALL_LAMP.x + 62} ${WALL_LAMP.y + 62} C${WALL_LAMP.x + 74} ${WALL_LAMP.y + 76} ${WALL_LAMP.x + 74} ${WALL_LAMP.y + 96} ${WALL_LAMP.x + 62} ${WALL_LAMP.y + 102} C${WALL_LAMP.x + 50} ${WALL_LAMP.y + 96} ${WALL_LAMP.x + 50} ${WALL_LAMP.y + 76} ${WALL_LAMP.x + 62} ${WALL_LAMP.y + 62} Z" fill="#ff9933" class="torch-flame"/>`
          : `<text x="${WALL_LAMP.x + 62}" y="${WALL_LAMP.y + 140}" text-anchor="middle" direction="rtl" font-size="14" fill="#f7de8a" font-family="Heebo, Georgia, serif">פנס כבוי</text>`}
      </g>

      <!-- Garden gate lock -->
      <g data-mount="bolts">
        ${open
          ? `<rect x="${GATE.x + 10}" y="${GATE.y + 20}" width="${GATE.w - 20}" height="${GATE.h - 30}" rx="8" fill="#070a14" opacity="0.88" stroke="#d9b150" stroke-width="3"/>
             <text x="${GATE.x + GATE.w / 2}" y="${GATE.y + GATE.h / 2 - 12}" text-anchor="middle" direction="rtl" font-size="17" fill="#7cf0be" font-family="Heebo, Georgia, serif">השער אל החממה</text>
             <text x="${GATE.x + GATE.w / 2}" y="${GATE.y + GATE.h / 2 + 16}" text-anchor="middle" direction="rtl" font-size="18" font-weight="bold" fill="#7cf0be" font-family="Heebo, Georgia, serif">פתוח</text>`
          : `<rect x="${GATE.x + 18}" y="${GATE.y + 130}" width="${GATE.w - 36}" height="82" rx="8" fill="#101628" stroke="#d9b150" stroke-width="3" filter="url(#sk_drop)"/>
             <g font-family="Consolas, monospace" font-size="36" fill="#f7de8a" text-anchor="middle">
               ${d.map((v, i) => `<text x="${GATE.x + 54 + i * 50}" y="${GATE.y + 184}">${v}</text>`).join('')}
             </g>`}
      </g>

      <!-- Niche with silver collar seal -->
      ${open ? `<g data-mount="inset">
        <rect x="${NICHE.x}" y="${NICHE.y}" width="${NICHE.w}" height="${NICHE.h}" rx="8" fill="#0a0e1c" stroke="#d9b150" stroke-width="2.5"/>
        ${tagHere ? `<g transform="translate(${NICHE.x + NICHE.w / 2} ${NICHE.y + 78})"><g class="beckon">
          <circle cx="0" cy="0" r="28" fill="#18213a" stroke="#f7de8a" stroke-width="3"/>
          <circle cx="0" cy="0" r="21" fill="none" stroke="#5ea3d9" stroke-width="1.5"/>
          <text x="0" y="9" text-anchor="middle" font-size="24" fill="#f7de8a" font-family="Georgia, serif" font-weight="bold">M</text>
        </g></g>` : ''}
      </g>` : ''}
    </svg>`;
  },

  hotspots(state) {
    const spots = [];
    const lit = isLit(state);
    const open = gateOpen(state);

    spots.push({
      id: 'mailbox', ...MAILBOX, label: 'תיבת הדואר המכושפת של בית 13',
      onInteract(game) {
        const html = `
          <div class="parchment-note">
            <span class="mb-memo-stamp">ועדת חצות · בית מס׳ 13</span>
            <p><strong>אל: מאיה שקד וברונו (משלחת חתולי הטוקסידו)</strong></p>
            <p>סבתא אלה השאירה אתגר ערב קליל: ארבעת חותמות הכסף של ברונו פוזרו בארבע תחנות האחוזה (החצר, החממה, המרתף וגג הרעפים). מי שיאסוף את כולם יפתח את דלת הסלון לקערת חלב חם.</p>
          </div>
          <p style="color:var(--text-dim);margin-top:10px;">ברונו קורא מעבר לכתף ופולט אנחה יבשה: <em>"מגניב. חידות חצות בתור דמי כיס. אני רק רוצה לציין לפרוטוקול שאין לי שום מושג מי החליט שחותמות כסף זה תחליף למנה עיקרית."</em></p>`;
        game.journal.add('note_ct_curfew', { title: 'צו העוצר של בית 13', category: 'note', html });
        game.dialog({ title: 'תיבת הדואר של בית מס׳ 13', wide: true, html });
      },
    });

    spots.push({
      id: 'planter', ...PLANTER, label: 'עציץ האבן ליד השער',
      onInteract(game) {
        if (!game.getFlag('ct_lighter_taken')) {
          game.setFlag('ct_lighter_taken');
          game.addItem('flint_lighter', { from: { x: PLANTER.x + 104, y: PLANTER.y + 52 } });
          game.say('מאחורי העלים בעציץ האבן מבצבץ מצת הפליז של סבתא אלה! ברונו ממצמץ: "ברור, כי מקום הגיוני למצת זה ליד שיח רטוב."');
          game.refreshScene();
        } else {
          game.say('בעציץ נותרה רק קרפדת אבן שמחייכת אליכם ביהירות.');
        }
      },
    });

    spots.push({
      id: 'bell', ...BELL, label: 'פעמון הכניסה החלוד',
      onInteract(game) {
        game.playBell(587.33);
        const count = (game.getFlag('ct_bell_rings') || 0) + 1;
        game.setFlag('ct_bell_rings', count);
        if (count === 1) {
          game.say('דינג! צליל פליז חורק מהדהד בחצר. ברונו מניד זנב: "יופי, מאיה. בטח מישהו יפתח לנו בעוד ארבעים דקות. נסי לבדוק מה מסתתר בעציץ במקום."');
        } else {
          game.say('עוד דינג נמרץ. שום דלת לא נפתחת, אבל ינשוף על הגג מוחא כנפיים בנימוס מוגזם.');
        }
      },
    });

    spots.push({
      id: 'frieze', ...FRIEZE, label: 'אפריז השומרים באבן',
      onInteract(game) {
        if (!lit) {
          game.say('בחשיכה של האבן קשה להבחין איזה חתול פוקח עיניים ואיזו עששית דולקת. ברונו מצביע בזנבו על פנס הקיר הכבוי מימין.');
          return;
        }
        const html = `<p>אור הפנס פוגע באבן וברונו מזנק אל אדן האבן באנחת הקלה קצרה. עכשיו רואים בבירור: חלק מחתולי הטוקסידו ערים עם עיניים ירוקות וזוהרות, וחלק נרדמו; חלק מהעששיות דולקות באור זהוב וחלק כבויות.</p>
          <svg viewBox="0 0 ${FRIEZE_ITEMS.length * 64 + 40} 84" style="width:100%;height:auto;background:#1a2033;border-radius:8px;margin-top:8px;" xmlns="http://www.w3.org/2000/svg">
            ${drawFrieze(44, 42, 64, true)}
          </svg>
          <p style="color:var(--text-dim); margin-top:8px;">ספרי משמאל לימין את הערים, הדולקים והירחים לפי הסדר שעל הפתק.</p>`;
        game.journal.add('note_ct_frieze', { title: 'אפריז השומרים (חצר הירח)', category: 'note', html });
        game.dialog({ title: 'אפריז החצר המואר', wide: true, html });
      },
    });

    spots.push({
      id: 'caption', ...CAPTION, label: 'פתק השומר',
      onInteract(game) {
        const html = `<div class="parchment-note"><p><strong>"רק מי שער בלילה עובר בשער:</strong></p><p>מנו רק את השומרים הערים — חתולי טוקסידו ערים, עששיות דולקות, וירחים.</p><p style="opacity:0.75">(רדומים וכבויים אינם בתוקף)"</p></div>`;
        game.journal.add('note_ct_caption', { title: 'פתק שער החצר', category: 'note', html });
        game.say('"חתולי טוקסידו ערים, עששיות דולקות, וירחים." הפתק צורף לתיק הלילה.');
        game.dialog({ title: 'פתק שער החצר', html });
      },
    });

    spots.push({
      id: 'lamp', ...WALL_LAMP, label: lit ? 'פנס הקיר הדולק' : 'פנס הקיר הכבוי',
      onInteract(game) {
        if (!lit) {
          if (game.selectedItem === 'flint_lighter' || game.hasItem('flint_lighter')) {
            if (game.selectedItem === 'flint_lighter') game.useSelected();
            else game.removeItem('flint_lighter');
            game.setFlag('courtyard_lit');
            game.playSfx('unlock');
            game.say('קליק של ניצוץ — הלהבה נדלקת בתוך הפנס, ואפריז האבן שמעליכם מתעורר לחיים! ברונו מסנן: "נהדר. עכשיו אפילו אני רואה יותר מדי פרטים."');
            game.refreshScene();
          } else {
            game.say('פנס הקיר כבוי וקר. צריך משהו שמצית אש כדי להאיר את אפריז האבן — אולי סבתא אלה החביאה מצת ליד השער.');
          }
        } else {
          game.say('הלהבה בפנס הקיר רוקדת ומטילה אור זהוב על האפריז. ברונו מכווץ עיניים ומאותת אל מנעול השער.');
        }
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
          id: 'tag', x: NICHE.x - 4, y: NICHE.y - 4, w: NICHE.w + 8, h: NICHE.h + 8, label: 'חותם כסף בגומחה',
          onInteract(game) {
            game.journal.add('tag_courtyard', { title: 'חותם קולר — מפתח', category: 'sun', sign: 'מפתח', sun: { rays: 3, letter: 'M' } });
            game.say('שליפה חדה, מאיה! תג כסף ראשון של ברונו: סמל מפתח, שלושה פעמונים זעירים, והאות M.');
            game.refreshScene();
          },
        });
      }
      spots.push({
        id: 'doorway', ...GATE, label: 'עברי אל חממת העששיות',
        onInteract(game) {
          if (!game.journal.has('tag_courtyard')) {
            game.journal.add('tag_courtyard', { title: 'חותם קולר — מפתח', category: 'sun', sign: 'מפתח', sun: { rays: 3, letter: 'M' } });
            game.say('ברונו תופס בשיניים את תג הכסף מהגומחה לפני שאתם חולפים בשער: סמל מפתח, שלושה פעמונים, האות M.');
            game.completeRoom({ delay: 2200 });
            return;
          }
          game.completeRoom({ delay: 600 });
        },
      });
    }
    return spots;
  },

  hints(state) {
    if (!isLit(state)) {
      return [
        { text: 'מאיה, קשה לראות מי ער באפריז האבן כשחצר הירח חשוכה. בדקי מה מסתתר בעציץ האבן ליד השער.', cost: 60 },
        { text: 'קחי את מצת הפליז מעציץ האבן והדליקי איתו את פנס הקיר הכבוי מימין לשער כדי להאיר את האפריז.', cost: 120 },
        { text: `לאחר הדלקת פנס הקיר עם המצת, ספרי באפריז את הערים, הדולקים והירחים וכווני את השער ל-${ANSWER.join(' - ')}.`, cost: 240 },
      ];
    }
    return [
      { text: 'עכשיו כשהאור דולק, הפתק מבקש לספור רק דמויות ערות ודולקות באפריז שלמעלה.', cost: 60 },
      { text: 'ספרי משמאל לימין רק את חתולי הטוקסידו שעיניהם הירוקות פקוחות, את העששיות הדולקות באור זהוב, ואת חצאי הירח הכסופים.', cost: 120 },
      { text: `כווני את מנעול השער ל-${ANSWER.join(' - ')} (ארבעה חתולים ערים, שלוש עששיות דולקות, שני ירחים).`, cost: 240 },
    ];
  },
};

function openGate(game) {
  const v = [game.getFlag('ct_d1') ?? 0, game.getFlag('ct_d2') ?? 0, game.getFlag('ct_d3') ?? 0];
  game.openPuzzle({
    id: 'courtyard_gate',
    title: 'מנעול שער הברזל',
    render(body, api) {
      body.innerHTML = `
        ${plateHero('art/courtyard.jpg', { x: GATE.x + GATE.w / 2, y: GATE.y + GATE.h / 2 })}
        <p class="puzzle-desc">שלוש חוגות פליז על שער החצר. <em>"חתולי טוקסידו ערים, עששיות דולקות, וירחים."</em>${!isLit(game.state) ? '<br><span style="color:var(--torch);">טיפ מברונו: הדליקי קודם את פנס הקיר עם המצת שבעציץ כדי לראות בבירור את האפריז.</span>' : ''}</p>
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
          api.solved({ message: 'קליק חד של מנגנון שוויצרי. שער הברזל נפתח, וברונו כבר ממלמל: "זה לקח רק חצי שעה של ביורוקרטיה עם פנס. אספי את התג ובואי."' });
          game.refreshScene();
        } else if (v[0] === 6 || v[1] === 4) {
          api.fail('ספרת גם חתולים ישנים או עששיות כבויות — סבתא אלה פסלה מראש את כל מי שישן במשמרת.');
        } else {
          api.fail('השער מסרב לזוז, מאיה. בדקי שוב את האפריז המואר.');
        }
      });
    },
  });
}
