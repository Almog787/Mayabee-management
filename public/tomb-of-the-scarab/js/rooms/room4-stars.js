// ROOM 4 — The Star Chamber (the ceiling of Nut).
// Puzzle: the star-dial carries TWO bright stars of equal size. The inscription
// says Sopdet "rises after Sah, the three who walk together": Sah is the tight
// row of three small stars, and Sopdet is the bright star right beside them
// (the decoy sits far round the ring). Turn until she stands under the eastern
// mark (rotation 3).
// Reward: amulet (star sign, K, 3 beads).

import { kitDefs, panel, wallDoor, plateHero } from '../../../shared/js/scenekit.js';

const SAH = 2;      // slot of Sah's three-star belt
const BRIGHT = 3;   // slot of Sopdet (rises right after Sah)
const DECOY = 6;    // the other bright star — not Sopdet
const SLOTS = 8;

function aligned(state) { return !!state.flags.stars_aligned; }

function brightStar() {
  return `<circle cx="0" cy="0" r="24" fill="rgba(232,200,90,0.26)"/>
    <circle cx="0" cy="0" r="9" fill="#f2d774"/>
    ${[0, 1, 2, 3].map(k => { const a = k * Math.PI / 2; return `<line x1="${Math.cos(a) * 6}" y1="${Math.sin(a) * 6}" x2="${Math.cos(a) * 18}" y2="${Math.sin(a) * 18}" stroke="#f2d774" stroke-width="3" stroke-linecap="round"/>`; }).join('')}`;
}

function starAt(i, r, R, cx, cy) {
  const ang = ((i - r) / SLOTS) * Math.PI * 2 - Math.PI / 2;
  const x = cx + Math.cos(ang) * R, y = cy + Math.sin(ang) * R;
  if (i === BRIGHT || i === DECOY) return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})">${brightStar()}</g>`;
  if (i === SAH) {
    const t = ang + Math.PI / 2;
    return [-1, 0, 1].map(k => `<circle cx="${(x + Math.cos(t) * k * 13).toFixed(1)}" cy="${(y + Math.sin(t) * k * 13).toFixed(1)}" r="4.5" fill="#cfe0f2"/>`).join('');
  }
  return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4" fill="#8fb4d8"/>`;
}

const DIAL = { cx: 810, cy: 512, R: 150 };
const CARVE = { x: 70, y: 600, w: 470, h: 120 };
const DOOR = { x1: 1384, y1: 450, h1: 240, x2: 1500, y2: 410, h2: 330 };

export default {
  id: 'stars',
  solution: `${['no', 'once', 'twice', 'three times', 'four times', 'five times', 'six times'][BRIGHT]} anticlockwise`,
  title: 'חדר הכוכבים',
  intro: 'התקרה מתקמרת בדמותה של נות, אלת השמיים, הבולעת את הכוכבים מדי ערב כדי להוליד אותם בשחר. בקיר הרחוק משובצת חוגת כוכבים גדולה מארד, וחריץ בודד חתוך בשוליה המזרחיים — סימן לכוכב אחד, ואחד בלבד, שימלא אותו.',
  lintStates: [{ label: 'aligned', flags: { stars_aligned: true } }],

  scene(state) {
    const done = aligned(state);
    const amuletHere = done && !state.journal?.some?.(e => e.id === 'amulet_stars');
    const r = done ? BRIGHT : (state.flags.stars_r ?? 0);
    const D = DIAL;
    return `
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>
        ${kitDefs()}
        <radialGradient id="gd_st_dawn" cx="0.5" cy="0" r="0.7">
          <stop offset="0" stop-color="rgba(255,178,77,0.35)"/><stop offset="1" stop-color="rgba(255,178,77,0)"/>
        </radialGradient>
      </defs>
      <foreignObject x="0" y="0" width="1600" height="900"><video xmlns="http://www.w3.org/1999/xhtml" autoplay loop muted playsinline poster="art/stars.webp" style="width:100%;height:100%;object-fit:cover;display:block;"><source src="art/stars.mp4" type="video/mp4"/></video></foreignObject>
      ${done ? '<rect x="0" y="0" width="1600" height="900" fill="url(#gd_st_dawn)" class="glow" data-fx="dawn"/>' : ''}

      <g data-mount="inset">
        <circle cx="${D.cx}" cy="${D.cy}" r="${D.R + 34}" fill="#000" opacity="0.5"/>
        <circle cx="${D.cx}" cy="${D.cy}" r="${D.R + 26}" fill="#0d1526" stroke="#8a6a15" stroke-width="6"/>
        <circle cx="${D.cx}" cy="${D.cy}" r="${D.R + 8}" fill="none" stroke="#3a2a12" stroke-width="2"/>
        <path d="M${D.cx} ${D.cy - D.R - 22} l-18 -30 l36 0 z" fill="#f2d774"/>
        ${Array.from({ length: SLOTS }, (_, i) => starAt(i, r, D.R, D.cx, D.cy)).join('')}
        <circle cx="${D.cx}" cy="${D.cy}" r="16" fill="#8a6a15"/>
        ${amuletHere ? `<g transform="translate(${D.cx} ${D.cy})"><g class="beckon"><ellipse cx="0" cy="0" rx="20" ry="26" fill="#2f6fb0" stroke="#f2d774" stroke-width="3"/><circle cx="0" cy="-30" r="8" fill="#f2d774"/></g></g>` : ''}
      </g>

      ${panel({ ...CARVE, material: 'sandstone', mount: 'inset', rx: 4, body: `
        <g font-family="Heebo, 'Frank Ruhl Libre', var(--serif, Georgia, serif)" fill="#2e2210" font-size="17.5" direction="rtl" text-anchor="middle">
          <text x="${CARVE.x + CARVE.w / 2}" y="${CARVE.y + 32}">"סופדת עולה אחרי סאח, השלושה</text>
          <text x="${CARVE.x + CARVE.w / 2}" y="${CARVE.y + 60}">שצועדים יחד. כאשר תעמוד תחת</text>
          <text x="${CARVE.x + CARVE.w / 2}" y="${CARVE.y + 88}">סימן המזרח, תיפתח הדרך."</text>
        </g>` })}

      ${wallDoor({ ...DOOR, material: 'stone', open: done })}

      <path d="M0 900 L0 866 Q800 894 1600 866 L1600 900 Z" fill="#050301"/>
    </svg>`;
  },

  hotspots(state) {
    const spots = [];
    const done = aligned(state);
    spots.push({ id: 'inscription', ...CARVE, label: 'הכתובת החקוקה',
      onInteract(game) {
        game.journal.add('note_stars', { title: 'חדר הכוכבים', category: 'note',
          html: '<p>"סופדת עולה אחרי סאח, השלושה שצועדים יחד. כאשר תעמוד תחת סימן המזרח, תיפתח הדרך."</p><p>שני כוכבים על החוגה זוהרים באותה בהירות. רק אחד מהם צמוד לשלושת הכוכבים של סאח.</p>' });
        game.say('"סופדת עולה אחרי סאח, השלושה שצועדים יחד." שני כוכבים בהירים על החוגה — ורק אחד בא בעקבות השלושה. הועתק לפנקס.');
      } });
    spots.push({ id: 'nut', plate: 'נות, מצוירת מקומרת לאורך התקרה', x: 400, y: 40, w: 800, h: 220, label: 'נות, השמיים',
      onInteract(game) { game.say('נות מתקמרת מעל, בולעת-כוכבים ואם-הכוכבים. היא מולידה את השמש מדי שחר מפיה — בדיוק התרגיל שאת מנסה לשחזר, מאיה.'); } });

    if (!done) {
      spots.push({ id: 'dial', x: DIAL.cx - DIAL.R - 40, y: DIAL.cy - DIAL.R - 60, w: (DIAL.R + 40) * 2, h: (DIAL.R + 40) * 2 + 20, label: 'חוגת הכוכבים מארד',
        onInteract(game) { openDial(game); } });
      spots.push({ id: 'slab', x: DOOR.x1, y: DOOR.y2, w: DOOR.x2 - DOOR.x1, h: DOOR.h2, label: 'לוח חתום',
        onInteract(game) { game.say('לוח מאותה אבן של הקיר, מותאם עד כדי כך שאי אפשר להשחיל קנה לסדק. החוגה היא בוודאי הבריח שלו.'); } });
    } else {
      if (!(state.journal || []).some(e => e.id === 'amulet_stars')) {
        spots.push({ id: 'amulet', x: DIAL.cx - 60, y: DIAL.cy - 55, w: 120, h: 110, label: 'קמע בטבור החוגה',
          onInteract(game) {
            game.journal.add('amulet_stars', { title: 'קמע הכוכבים', category: 'sun', sign: 'כוכב', sun: { rays: 3, letter: 'K' } });
            game.say('כשכוונה במדויק, נפתח טבור החוגה בקפיצה. בפנים: קמע עם כוכב על גבו, שלושה חרוזים, והאות K.');
            game.refreshScene();
          } });
      }
      spots.push({ id: 'exit', x: DOOR.x1, y: DOOR.y2, w: DOOR.x2 - DOOR.x1, h: DOOR.h2, label: 'המעבר הלאה',
        onInteract(game) {
          if (!game.journal.has('amulet_stars')) {
            game.journal.add('amulet_stars', { title: 'קמע הכוכבים', category: 'sun', sign: 'כוכב', sun: { rays: 3, letter: 'K' } });
            game.say('את מרימה את הקמע מטבור החוגה הפתוח בדרכך החוצה: כוכב על גבו, שלושה חרוזים, והאות K.');
            game.completeRoom({ delay: 3000 });
            return;
          }
          game.completeRoom({ delay: 600 });
        } });
    }
    return spots;
  },

  hints: [
    { text: 'שני כוכבים על החוגה בהירים באותה מידה. הכתובת מגלה לך איזה מהם הוא סופדת — לפי מי שהיא באה אחריו.', cost: 60 },
    { text: 'סאח הם שלושת הכוכבים הקטנים בשורה צפופה. סופדת היא הכוכב הבהיר שצמוד ממש אליהם — הכוכב הבהיר השני ניצב הרחק ממול. הביאי אותה אל סימן המזרח.', cost: 120 },
    { text: 'מההתחלה, סובבי את החוגה שלוש פעמים נגד כיוון השעון (↺ / three times anticlockwise): סופדת, לצד שלושת כוכבי סאח, נעמדת תחת הסימן.', cost: 240 },
  ],
};

function openDial(game) {
  let r = game.getFlag('stars_r') ?? 0;
  const R = 120, cx = 170, cy = 150;
  game.openPuzzle({
    id: 'stars_dial',
    title: 'חוגת הכוכבים',
    render(body, api) {
      body.innerHTML = `
        ${plateHero('art/stars.webp', { x: DIAL.cx, y: DIAL.cy })}
        <p class="puzzle-desc">סובבי את השמיים עד ש<em>סופדת</em> תעמוד תחת סימן המזרח. <em>"סופדת עולה אחרי סאח, השלושה שצועדים יחד."</em></p>
        <div class="puzzle-row" dir="ltr"><div id="st-dial"></div></div>
        <div class="puzzle-row" dir="ltr">
          <button class="btn btn-ghost" id="st-ccw">&#8634; סובבי</button>
          <button class="btn btn-ghost" id="st-cw">סובבי &#8635;</button>
        </div>
        <div class="puzzle-row"><button class="btn btn-primary" id="st-try">קראי את השמיים</button></div>
        <div class="puzzle-feedback"></div>`;
      const holder = body.querySelector('#st-dial');
      const draw = () => {
        holder.innerHTML = `
          <svg viewBox="0 0 340 300" width="320" height="282" xmlns="http://www.w3.org/2000/svg">
            <circle cx="${cx}" cy="${cy}" r="${R + 22}" fill="#0d1526" stroke="#8a6a15" stroke-width="4"/>
            <path d="M${cx} ${cy - R - 20} l-16 -26 l32 0 z" fill="#f2d774"/>
            ${Array.from({ length: SLOTS }, (_, i) => starAt(i, r, R, cx, cy)).join('')}
            <circle cx="${cx}" cy="${cy}" r="12" fill="#8a6a15"/>
          </svg>`;
      };
      draw();
      const turn = (d) => { r = (r + d + SLOTS) % SLOTS; game.setFlag('stars_r', r); game.playSfx('click'); draw(); };
      body.querySelector('#st-cw').addEventListener('click', () => turn(-1));
      body.querySelector('#st-ccw').addEventListener('click', () => turn(1));
      body.querySelector('#st-try').addEventListener('click', () => {
        if (r === BRIGHT) {
          game.setFlag('stars_aligned');
          game.playSfx('unlock');
          api.solved({ message: 'סופדת מטפסת אל הסימן, צמודה בעקבות סאח, וקרן אור אפרפרת של שחר נופלת מהתקרה אל טבור החוגה, הנפתח בנקישה. בקיר הימני, לוח אבן נאנח לאחור.' });
          game.refreshScene();
        } else if (r === DECOY) {
          api.fail('כוכב בהיר ניצב על הסימן — אבל לא הכוכב שבא אחרי השלושה. השמיים נשארים נעולים.');
        } else {
          api.fail('אף כוכב בהיר אינו יושב על הסימן. המשיכי לסובב.');
        }
      });
    },
  });
}
