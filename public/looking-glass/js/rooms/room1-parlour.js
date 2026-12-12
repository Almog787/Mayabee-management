// סצנה 1 — הטרקלין (היכרות · כתב ראי).
// מילת הדלת שלך כתובה (הפוך, בכתב ראי) על קיר השותף.
//   מילת עירות = CANDLE (מוצגת הפוך על קיר המראה)
//   מילת מראה  = HEARTH (מוצגת הפוך על קיר העירות)
// עירות (P1) מוצאת שבר מראה R (1).

import { getRole, isWaking, sideName } from '../role.js';
import { defs, backdrop, sideTag, mirrorWrite, mirrorGlass, sconce, tint } from '../glasskit.js';
import { panel, shadow, wallDoor } from '../../../shared/js/scenekit.js';

const SLUG = 'parlour';
const MIRROR_WORD_SHOWN = { p1: 'HEARTH', p2: 'CANDLE' };  // המילה של השותף, מוצגת הפוך כאן
const MY_ANSWER = { p1: 'CANDLE', p2: 'HEARTH' };          // מילת הדלת של הצד הזה

const MIRROR = { x: 945, y: 150, w: 170, h: 256 };
const PLAQUE = { x: 585, y: 305, w: 280, h: 160 };
const HEARTH = { x: 945, y: 485, w: 180, h: 160 };
const DOOR = { x1: 1445, y1: 250, h1: 529, x2: 1585, y2: 207, h2: 643 };
const DOOR_SPOT = { x: DOOR.x1, y: DOOR.y2, w: DOOR.x2 - DOOR.x1, h: DOOR.h2 };

function open(state) { return !!state.flags.parlour_open; }

export default {
  id: 'parlour',
  lintStates: [{ label: 'נפתרה', flags: { parlour_open: true } }],
  get title() { return `${sideName()} · הטרקלין`; },
  get intro() {
    return isWaking()
      ? 'את מתעוררת בטרקלין אל אח כבויה ואל מראת וויטלוק הגדולה שהפכה מוזרה — כי בתוכה, במקום שבו ההשתקפות שלך אמורה לעמוד, השותף שלך לכוד. הדלת החוצה נעולה במילה, והמילה אינה כתובה בשום מקום שתוכלי לקרוא. אך המראה מציגה משהו על הקיר המרוחק, הפוך, מאיה.'
      : 'את בתוך הזכוכית, מאיה. הטרקלין נמצא גם כאן, אבל הפוך, כסוף ושגוי, והשותף שלך עומד בגרסה החמימה שמעבר למסגרת. הדלת החוצה דורשת מילה שלא תמצאי בצד שלך — אף שעל הקיר המרוחק חרוטה אחת, כתובה הפוך, ומיועדת לצד השני.';
  },

  scene(state) {
    const t = tint();
    const done = open(state);
    const markHere = isWaking() && !state.journal.some(e => e.id === 'shard_r');
    return `
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>${defs(SLUG)}</defs>
      ${backdrop(SLUG)}
      ${sconce(SLUG, 900, 582, 'stand')}

      <!-- מראת וויטלוק מעל האח -->
      <g data-mount="table">
        ${shadow(MIRROR.x + MIRROR.w / 2, MIRROR.y + MIRROR.h + 2, MIRROR.w * 0.55, 6)}
        <rect x="${MIRROR.x}" y="${MIRROR.y}" width="${MIRROR.w}" height="${MIRROR.h}" rx="10" fill="url(#sk_brass)" stroke="#3a2a0c" stroke-width="3" filter="url(#sk_drop)"/>
        ${mirrorGlass(MIRROR.x + 16, MIRROR.y + 16, MIRROR.w - 32, MIRROR.h - 32)}
      </g>

      <!-- הכיתוב על הקיר המרוחק -->
      ${panel({ ...PLAQUE, material: 'darkwood', mount: 'inset', body: `
        <text x="${PLAQUE.x + PLAQUE.w / 2}" y="${PLAQUE.y + 34}" text-anchor="middle" direction="rtl" font-size="14" fill="${t.accentDim}" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">חרוט על הקיר המרוחק</text>
        ${mirrorWrite(MIRROR_WORD_SHOWN[getRole()], PLAQUE.x + PLAQUE.w / 2, PLAQUE.y + 108, 44, t.ink)}` })}

      <!-- הדלת בקיר הימני -->
      ${wallDoor({ ...DOOR, open: done })}
      ${done ? '' : `
      <g transform="translate(1515 586) skewY(8) translate(-1515 -586)">
        ${panel({ x: 1463, y: 562, w: 104, h: 48, material: 'brass', mount: 'bolts', rx: 4, body: `
          <text x="1515" y="594" text-anchor="middle" direction="ltr" font-size="19" fill="#2a1d05" font-family="Consolas, monospace" letter-spacing="3">${(state.flags.parlour_guess || '______')}</text>` })}
      </g>`}

      ${markHere ? `
      <g class="beckon">
        ${shadow(1051, 758, 30, 5)}
        <polygon points="1030,690 1075,682 1082,726 1060,760 1028,750 1020,714" fill="rgba(201,204,214,0.10)" stroke="#c9ccd6" stroke-width="2.5"/>
        <text x="1050" y="726" text-anchor="middle" font-size="18" fill="#dfe6f2" font-family="Consolas, monospace" font-weight="bold">1</text>
      </g>` : ''}

      ${sideTag()}
    </svg>`;
  },

  hotspots(state) {
    const spots = [];

    spots.push({
      id: 'plaque', ...PLAQUE, label: 'כיתוב הפוך על הקיר המרוחק',
      onInteract(game) {
        const word = MIRROR_WORD_SHOWN[getRole()];
        const html = `<div class="cipher"><div class="cipher-title">חרוט על הקיר המרוחק — הפוך</div>
          <p style="text-align:center;" dir="ltr"><span class="mirror-text">${word}</span></p>
          <p style="text-align:center;color:#9fa8bd;">מול מראה זה נקרא כמילה</p></div>
          <div class="relay">זוהי מילת הדלת של <strong>השותף</strong>, מוצגת בכתב ראי. קראי אותה במראה ואמרי לו את המילה.</div>`;
        game.journal.add('note_parlourword', { title: 'מילת הדלת של השותף (הפוך)', category: 'note', html });
        game.dialog({ title: 'הקיר המרוחק', html });
      },
    });

    spots.push({
      id: 'mirror', ...MIRROR, label: 'מראת וויטלוק',
      onInteract(game) {
        game.say(isWaking()
          ? 'השותף שלך עומד במקום שבו הייתה צריכה להיות ההשתקפות שלך, לוחש מילים שאי אפשר לשמוע מבעד לזכוכית. תצטרכי לומר אותן בקול.'
          : 'בעד המסגרת רואים את הטרקלין החמים — ואת השותף שלך בתוכו, בטוח מעבר לכסף. בינתיים.');
      },
    });

    spots.push({
      id: 'hearth', plate: 'האח', ...HEARTH, label: 'האח הקרה',
      onInteract(game) { game.say('האש כבתה והשעון עצר. הבית כולו עוצר את נשימתו בין השתקפות אחת לאחרת.'); },
    });

    if (isWaking() && !state.journal.some(e => e.id === 'shard_r')) {
      spots.push({
        id: 'shard_r', x: 1010, y: 670, w: 90, h: 110, label: 'שבר מראה',
        onInteract(game) {
          game.journal.add('shard_r', { title: 'טרקלין — ליד האח', category: 'sun', sun: { rays: 1, letter: 'R' } });
          game.say('שבר מהמראה הישנה, קצהו שחוק וחלק: ממוספר 1, וחרוטה עליו האות R. אחד מתוך שישה — והמנעול האחרון ירצה את כולם, הפוכים.');
          game.refreshScene();
        },
      });
    }

    if (!open(state)) {
      spots.push({
        id: 'door', ...DOOR_SPOT, label: 'הדלת — מנעול מילה',
        onInteract(game) { openDoor(game); },
      });
    } else {
      spots.push({
        id: 'out', ...DOOR_SPOT, label: 'מבעד לדלת',
        onInteract(game) {
          if (isWaking() && !game.journal.has('shard_r')) { game.say('יש שבר מראה ליד האח — קחי אותו לפני שאת עוזבת את הטרקלין.'); return; }
          game.completeRoom({ delay: 600 });
        },
      });
    }

    return spots;
  },

  hintContext() { return getRole(); },
  hints() {
    return [
      { text: 'מילת הדלת שלך אינה על הקיר שלך — היא על קיר השותף, בכתב ראי. ושלו על שלך. קראו את הכיתוב במראה והחליפו מילים.', cost: 60 },
      { text: 'המילה ההפוכה על הקיר שלך היא של השותף. קראי לו אותה; הקלידי את המילה שהוא יקרא מהקיר שלו.', cost: 120 },
      { text: isWaking() ? 'מילת הדלת שלך היא CANDLE.' : 'מילת הדלת שלך היא HEARTH.', cost: 240 },
    ];
  },
};

function openDoor(game) {
  const answer = MY_ANSWER[getRole()];
  game.openPuzzle({
    id: 'parlour_door',
    title: 'מנעול המילה',
    render(body, api) {
      body.innerHTML = `
        <div class="puzzle-hero" style="background-image:url(art/pz-door.webp)"></div>
        <p class="puzzle-desc">הדלת דורשת מילה באנגלית. היא כתובה הפוך על הקיר המרוחק של השותף —
        בקשי ממנו לקרוא לך אותה.</p>
        <div class="puzzle-row">
          <input class="puzzle-input" id="pl-word" dir="ltr" maxlength="6" autocomplete="off"
            placeholder="6 אותיות" style="text-transform:uppercase;letter-spacing:8px;text-align:center;width:220px;" />
        </div>
        <div class="puzzle-row"><button class="btn btn-primary" id="pl-try">אמירת המילה</button></div>
        <div class="puzzle-feedback"></div>`;
      const input = body.querySelector('#pl-word');
      const submit = () => {
        const v = (input.value || '').trim().toUpperCase();
        game.setFlag('parlour_guess', v.padEnd(6, '_').slice(0, 6));
        if (v === answer) {
          game.setFlag('parlour_open');
          game.playSfx('unlock');
          api.solved({ message: 'המילה מסובבת את המנעול כמפתח במים, והדלת נפתחת פנימה אל המסדרון החשוך שמעבר לה, מאיה.' });
          game.refreshScene();
        } else {
          api.fail('המנעול אוחז. זו אינה המילה — בדקי את הקיר המרוחק עם השותף.');
          game.refreshScene();
        }
      };
      body.querySelector('#pl-try').addEventListener('click', submit);
      input.addEventListener('keydown', (e) => { if (e.key === 'Enter') submit(); });
    },
  });
}
