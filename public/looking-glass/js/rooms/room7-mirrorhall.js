// סצנה 7 — אולם המראות (גמר + META).
// ששת השברים, מסודרים 1..6, מאייתים R-E-V-L-I-S. הזכוכית שומרת את שמה האמיתי
// הפוך, לכן סובבי אותו: SILVER. כל צד מחזיק שלושה שברים בלבד
// (עירות: R,V,I ; מראה: E,L,S) — המילה דורשת את שני היומנים.

import { getRole, sideName } from '../role.js';
import { defs, backdrop, sideTag, mirrorGlass, sconce, tint } from '../glasskit.js';
import { dock, DOCK, panel, shadow } from '../../../shared/js/scenekit.js';

const SLUG = 'hall';
const ANSWER = 'SILVER';

const GLASS = { x: 662, y: 132, w: 276, h: 456 };
const FRAME = { x: 640, y: 110, w: 320, h: 500 };
const BASE = { x: 612, y: 610, w: 376, h: 92 };
const PLAQUE = { x: 630, y: 620, w: 340, h: 72 };
const SETTINGS = [[650, 120], [950, 120], [960, 360], [950, 600], [650, 600], [640, 360]];

function done(state) { return !!state.flags.mirrorhall_done; }

export default {
  id: 'mirrorhall',
  lintStates: [{ label: 'נפתרה', flags: { mirrorhall_done: true } }],
  get title() { return `${sideName()} · אולם המראות`; },
  get intro() {
    return 'האולם האחרון, מרוצף מראות, ובמרכזו עומדת חופשייה המראה הגבוהה ביותר בבית — תאומת זו שלידה התעוררת, ומסגרתה משובצת שישה שקעים ריקים לשברים. הזיני את המילה שהשברים מאייתים והזכוכית תיפתח, ושניכם תוכלו לשוב להשתקפות אחת. אבל הזכוכית שומרת את שמה הפוך, ובידייך רק מחצית מהשברים, מאיה.';
  },

  scene(state) {
    const t = tint();
    const fin = done(state);
    const mine = state.journal.filter(e => e.category === 'sun').sort((a, b) => a.sun.rays - b.sun.rays);
    return `
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>${defs(SLUG)}</defs>
      ${backdrop(SLUG)}
      ${sconce(SLUG, 1300, 682, 'stand')}

      <!-- המראה הגדולה במרכז האולם -->
      <g data-mount="floor">
        ${shadow(800, BASE.y + BASE.h + 4, 230, 14)}
        <rect x="${BASE.x}" y="${BASE.y}" width="${BASE.w}" height="${BASE.h}" rx="6" fill="url(#sk_darkwood)" stroke="#0b0703" stroke-width="3"/>
        <rect x="${GLASS.x - 22}" y="${GLASS.y - 22}" width="${GLASS.w + 44}" height="${GLASS.h + 44}" rx="14" fill="url(#sk_brass)" stroke="#3a2a0c" stroke-width="3" filter="url(#sk_drop)"/>
        ${mirrorGlass(GLASS.x, GLASS.y, GLASS.w, GLASS.h, { open: fin })}
        ${fin ? `<text x="800" y="380" text-anchor="middle" direction="rtl" font-size="20" fill="${t.accent}" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">הכסף הופך למים</text>` : ''}
        ${SETTINGS.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="11" fill="#140f06" stroke="#3a2a0c" stroke-width="3"/>`).join('')}
      </g>

      <!-- הכתובת על לוחית הפליז בבסיס המראה -->
      ${panel({ ...PLAQUE, material: 'brass', mount: 'bolts', rx: 4, body: `
        <text x="800" y="${PLAQUE.y + 24}" text-anchor="middle" direction="rtl" font-size="13" fill="#2a1d05" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif" font-style="italic">"סדרו את השברים אחד עד שש —</text>
        <text x="800" y="${PLAQUE.y + 42}" text-anchor="middle" direction="rtl" font-size="13" fill="#2a1d05" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif" font-style="italic">ואז הפכו את המילה, כי הזכוכית</text>
        <text x="800" y="${PLAQUE.y + 60}" text-anchor="middle" direction="rtl" font-size="13" fill="#2a1d05" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif" font-style="italic">שומרת את שמה האמיתי לאחור."</text>` })}

      <!-- שלושת השברים של הצד הזה בפנקס הכיס -->
      ${dock({ x: 0, y: 0, w: 440, h: 200 }, `
        ${mine.map((e, i) => `
          <g transform="translate(${80 + i * 140} 82)">
            <polygon points="-40,-44 40,-48 46,6 22,58 -24,48 -42,-2" fill="#dfe3ea" stroke="#6b7484" stroke-width="2.5"/>
            <text y="-6" text-anchor="middle" font-size="26" fill="#26221a" font-family="Consolas, monospace" font-weight="bold">${e.sun.rays}</text>
            <text y="30" text-anchor="middle" font-size="28" fill="#26221a" font-family="Georgia, serif">${e.sun.letter}</text>
          </g>`).join('') || '<text x="220" y="96" text-anchor="middle" direction="rtl" font-size="22" fill="#6b5a3a" font-family="Heebo, \'Frank Ruhl Libre\', Georgia, serif">עדיין אין שברים</text>'}
        <text x="220" y="186" text-anchor="middle" direction="rtl" font-size="17" fill="#6b5a3a" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">הקריאי מספר + אות לשותף</text>`, { kind: 'notebook', title: 'פנקס כיס' })}

      ${sideTag()}
    </svg>`;
  },

  hotspots(state) {
    const spots = [];

    spots.push({
      id: 'plaque', ...PLAQUE, label: 'הכתובת שעל המסגרת',
      onInteract(game) {
        const html = `<div class="manor-note"><div class="note-head">הכתובת שעל המסגרת</div>
          <p>"סדרו את השברים אחד עד שש — ואז <strong>הפכו את המילה</strong>, כי הזכוכית שומרת את שמה האמיתי לאחור."</p></div>
          <div class="relay">אצלך שלושה שברים ואצל השותף שלושה, מאיה. הקריאו זה לזו את שלכן, סדרו את כל השישה לפי המספרים 1←6 כדי לקבל מילה, ואז הפכו אותה — המילה ההפוכה פותחת את הזכוכית.</div>`;
        game.journal.add('note_frameplaque', { title: 'כתובת מסגרת המראה', category: 'note', html });
        game.dialog({ title: 'הכתובת', html });
      },
    });

    spots.push({
      id: 'shards', ...DOCK, label: 'שלושת השברים שלך',
      onInteract(game) {
        const mine = game.state.journal.filter(e => e.category === 'sun').sort((a, b) => a.sun.rays - b.sun.rays);
        const list = mine.map(e => `מספר <b>${e.sun.rays}</b> = "<b>${e.sun.letter}</b>"`).join(' &nbsp; · &nbsp; ');
        const html = `<div class="cipher"><div class="cipher-title">${sideName()} — שברים בהשתקפות שלך</div>
          <p style="text-align:center;">${list || 'עדיין אין'}</p></div>
          <div class="relay">הקריאי את השלושה האלה לשותף וקבלי את השלושה שלו. בסדר 1←6 הם מרכיבים מילה — ואז הפכו אותה.</div>`;
        game.dialog({ title: 'השברים שלך', html });
      },
    });

    if (!done(state)) {
      spots.push({
        id: 'frame', ...FRAME, label: 'מנעול מסגרת המראה',
        onInteract(game) { openFrame(game); },
      });
    }

    return spots;
  },

  hintContext() { return getRole(); },
  hints() {
    return [
      { text: 'שישה שברים מרכיבים את המילה; את נושאת שלושה, והשותף נושא שלושה. החליפו את כולם.', cost: 60 },
      { text: 'סדרו את כל ששת השברים לפי מספר, 1 עד 6 — כך מתקבלת מילה. הזכוכית שומרת את שמה לאחור, אז הפכו את האותיות.', cost: 120 },
      { text: 'בסדר המספרים השברים נותנים R-E-V-L-I-S. בהיפוך: SILVER. הזיני למראה SILVER.', cost: 240 },
    ];
  },
};

function openFrame(game) {
  game.openPuzzle({
    id: 'mirrorhall_frame',
    title: 'שם הזכוכית',
    render(body, api) {
      body.innerHTML = `
        <div class="puzzle-hero" style="background-image:url(art/pz-mirror.webp)"></div>
        <p class="puzzle-desc">אחדי את כל ששת השברים עם השותף, סדרי אותם 1 עד 6 למילה, ואז הפכי אותה —
        הזכוכית שומרת את שמה הפוך. הזיני את השם האמיתי באנגלית.</p>
        <div class="puzzle-row">
          <input class="puzzle-input" id="mh-word" dir="ltr" maxlength="6" autocomplete="off"
            placeholder="6 אותיות" style="text-transform:uppercase;letter-spacing:8px;text-align:center;width:240px;" />
        </div>
        <div class="puzzle-row"><button class="btn btn-primary" id="mh-set">פתיחת הזכוכית</button></div>
        <div class="puzzle-feedback"></div>`;
      const input = body.querySelector('#mh-word');
      const submit = () => {
        const v = (input.value || '').trim().toUpperCase();
        if (v === ANSWER) {
          game.setFlag('mirrorhall_done');
          game.playSfx('victory');
          game.refreshScene();
          game.say('את אומרת לזכוכית את שמה האמיתי והכסף מתרכך למים. חתול שחור משתחל פעם אחת ביניכם מבעד למסגרת הפתוחה, מגרגר, מרוצה מעצמו עד בלי די, מאיה.');
          game.completeRoom({ delay: 1600 });
        } else if (v === 'REVLIS') {
          api.fail('זוהי המילה שהשברים מאייתים — אבל הזכוכית שומרת את שמה הפוך. סובבי אותה לאחור.');
        } else {
          api.fail('הזכוכית נשארת קשה. אחדי את כל ששת השברים לפי הסדר, וזכרי להפוך את המילה.');
        }
      };
      body.querySelector('#mh-set').addEventListener('click', submit);
      input.addEventListener('keydown', (e) => { if (e.key === 'Enter') submit(); });
    },
  });
}
