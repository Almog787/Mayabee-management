// ROOM 6 — The Great Hall. Peak 2.
// Sub-step 1: drugged meat for the mastiff, holy oil for the rust-seized handles.
// Sub-step 2: the Wheel of Vayne — four coupled rings, three handles.
// A turns rings 1+2, B turns 2+3, C turns 3+4, each pull +90° clockwise.
// Start offsets [2,1,1,2] (quarter-turns still needed: 2,3,3,2).
// Unique fix: A x2, B x1, C x2 in any order.

import { registerItems } from '../../../shared/js/items.js';
import { kitDefs, panel, shadow } from '../../../shared/js/scenekit.js';

registerItems({
  crank_handle: {
    name: 'ידית ארכובה של בית השער',
    description: 'ארכובה עם שקע מרובע, כבדה מעבודת נפח. בגיר על הידית: "תזדקקי לזה. — א."',
    icon: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
      <path d="M10 38 L10 24 L24 24 L24 12 L38 12" fill="none" stroke="#7d8494" stroke-width="5" stroke-linecap="square"/>
      <rect x="34" y="8" width="9" height="9" fill="#7d8494"/>
      <rect x="6" y="36" width="9" height="7" rx="2" fill="#57432a"/>
    </svg>`,
  },
});

const RINGS = [110, 160, 210, 260];
const START = [2, 1, 1, 2];
const COUPLING = { A: [0, 1], B: [1, 2], C: [2, 3] };
function pullsNeeded() {
  const need = START.map(s => (4 - s) % 4);
  const a = need[0], b = (need[1] - a + 4) % 4, c = need[3];
  return { A: a, B: b, C: c };
}
const WORDS = ['no', 'one', 'two', 'three'];

const WHEEL = { cx: 1290, cy: 430, floorY: 610 };
const R = {
  windows: { x: 230, y: 160, w: 230, h: 300 },
  fresco:  { x: 950, y: 186, w: 250, h: 190 },
  wheel:   { x: 1170, y: 300, w: 240, h: 250 },
  plaque:  { x: 1196, y: 556, w: 188, h: 60 },
  sun6:    { x: 1040, y: 700, w: 130, h: 90 },
  hearths: { x: 400, y: 560, w: 380, h: 120 },
  crank:   { x: 1494, y: 250, w: 100, h: 130 },
  stair:   { x: 1494, y: 390, w: 100, h: 180 },
};

function frescoIcons(f) {
  const qw = f.w / 2 - 28, qh = f.h / 2 - 34;
  const c = [
    [f.x + 22 + qw / 2, f.y + 18 + qh / 2], [f.x + f.w / 2 + 6 + qw / 2, f.y + 18 + qh / 2],
    [f.x + 22 + qw / 2, f.y + f.h / 2 - 8 + qh / 2], [f.x + f.w / 2 + 6 + qw / 2, f.y + f.h / 2 - 8 + qh / 2],
  ];
  const icon = [
    '<rect x="-12" y="-14" width="24" height="30"/><path d="M-12 -14 l5 -9 14 0 5 9"/>',
    '<path d="M-17 4 q12 -18 28 -12 q-7 3 -7 8 l12 2 -15 5 q-3 8 -18 -3z"/>',
    '<circle cx="-9" cy="-6" r="8"/><path d="M-3 0 l18 15 m-6 -8 l6 -5 m-1 9 l6 -5"/>',
    '<circle cx="9" cy="-8" r="6" fill="#e8d9b0"/><line x1="3" y1="-3" x2="-15" y2="14"/>',
  ];
  return c.map(([x, y], i) => `<g transform="translate(${x} ${y})" stroke="#e8d9b0" stroke-width="3" fill="none" opacity="0.9">${icon[i]}</g>`).join('');
}

function offsets(state) {
  return [0, 1, 2, 3].map(i => state.flags[`greathall_g${i}`] ?? START[i]);
}
function aligned(state) {
  return offsets(state).every(o => o % 4 === 0);
}

export default {
  id: 'greathall',
  solution: Object.entries(pullsNeeded()).map(([h, n]) => `${WORDS[n]} pull${n === 1 ? '' : 's'} of ${h}`),
  lintStates: [{ label: 'gears oiled', flags: { greathall_dogAsleep: true, greathall_oiled: true } },
    { label: 'open', flags: { greathall_dogAsleep: true, greathall_oiled: true, greathall_tapestryOpen: true } }],
  title: 'האולם הגדול',
  intro: 'האולם הגדול של בית ויין: תאומי קמין לוחשים בגחלים, דגלים נושמים בזרם האוויר, וחלונות גבוהים כעצים — שמבעדם הפכו השמיים לאפור-כחול של להב חרב. ליד הבמה, קשור בשלשלת, יצור עצום מרים את ראשו.',

  scene(state) {
    const dogAsleep = !!state.flags.greathall_dogAsleep;
    const oiled = !!state.flags.greathall_oiled;
    const open = !!state.flags.greathall_tapestryOpen;
    const crankTaken = !!state.flags.greathall_crankTaken;
    const offs = offsets(state);

    const W = WHEEL;
    return `
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>
        ${kitDefs()}
        <radialGradient id="gd_gh_coals" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stop-color="rgba(255,120,50,0.4)"/>
          <stop offset="1" stop-color="rgba(255,120,50,0)"/>
        </radialGradient>
      </defs>

      <foreignObject x="0" y="0" width="1600" height="900"><video xmlns="http://www.w3.org/1999/xhtml" autoplay loop muted playsinline poster="art/greathall.webp" style="width:100%;height:100%;object-fit:cover;display:block;"><source src="art/greathall.mp4" type="video/mp4"/></video></foreignObject>

      <ellipse cx="600" cy="630" rx="220" ry="80" fill="url(#gd_gh_coals)" class="glow"/>
      <ellipse cx="895" cy="565" rx="110" ry="40" fill="url(#gd_gh_coals)" class="glow"/>

      ${panel({ ...R.fresco, material: 'stone', mount: 'inset', body: `
        <rect x="${R.fresco.x + 22}" y="${R.fresco.y + 18}" width="${R.fresco.w / 2 - 28}" height="${R.fresco.h / 2 - 34}" fill="#3f4a63"/>
        <rect x="${R.fresco.x + R.fresco.w / 2 + 6}" y="${R.fresco.y + 18}" width="${R.fresco.w / 2 - 28}" height="${R.fresco.h / 2 - 34}" fill="#503a44"/>
        <rect x="${R.fresco.x + 22}" y="${R.fresco.y + R.fresco.h / 2 - 8}" width="${R.fresco.w / 2 - 28}" height="${R.fresco.h / 2 - 34}" fill="#4a4434"/>
        <rect x="${R.fresco.x + R.fresco.w / 2 + 6}" y="${R.fresco.y + R.fresco.h / 2 - 8}" width="${R.fresco.w / 2 - 28}" height="${R.fresco.h / 2 - 34}" fill="#37474a"/>
        ${frescoIcons(R.fresco)}
        <text x="${R.fresco.x + R.fresco.w / 2}" y="${R.fresco.y + R.fresco.h - 14}" text-anchor="middle" font-size="11" fill="#2c2418" letter-spacing="1"
          font-family="Heebo, 'Frank Ruhl Libre', Palatino Linotype, Georgia, serif">מגדל · עורב · מפתח · כוכב</text>` })}

      ${open ? `
        <g data-mount="wall">
          <path d="M1490 70 L1600 10 L1600 640 L1490 575 Z" fill="#05070d"/>
          <path d="M1490 70 L1600 10 L1600 640 L1490 575" fill="none" stroke="#3a3e4f" stroke-width="5"/>
          ${[0, 1, 2, 3, 4].map(i => `<line x1="${1500 + i * 20}" y1="${470 + i * 14}" x2="${1500 + i * 20}" y2="${484 + i * 14}" stroke="#2a2d3a" stroke-width="5"/>`).join('')}
          <path d="M1490 70 q30 120 0 250 q-26 130 0 255 l-36 -4 q20 -126 0 -250 q-22 -126 0 -246 z" fill="#4a3340" stroke="#2a1d24" stroke-width="2"/>
          ${crankTaken ? '' : `<g class="beckon">
            <circle cx="1528" cy="330" r="5" fill="#57432a"/>
            <path d="M1528 330 L1528 304 L1552 304 L1552 284 L1574 284" fill="none" stroke="#7d8494" stroke-width="8" stroke-linecap="square"/>
          </g>`}
        </g>` : ''}

      <g data-mount="post">
        ${shadow(W.cx, W.floorY, 150, 18)}
        <path d="M${W.cx - 130} ${W.floorY} L${W.cx + 130} ${W.floorY} L${W.cx + 112} ${W.cy + 40} L${W.cx - 112} ${W.cy + 40} Z" fill="url(#sk_stone)" stroke="#2c2418" stroke-width="3"/>
        <rect x="${W.cx - 118}" y="${W.cy - 112}" width="236" height="160" rx="10" fill="#2a2620" stroke="#2c2418" stroke-width="3"/>
        <g transform="translate(${W.cx} ${W.cy - 30}) scale(0.72)">
          ${[46, 66, 86].map((r, i) => `
            <g style="transform: rotate(${(offs[i] % 4) * 90}deg); transform-origin: 0 0; transition: transform 0.6s cubic-bezier(0.34,1.56,0.64,1);">
              <circle r="${r}" fill="none" stroke="${offs[i] % 4 === 0 ? '#c9a227' : '#5a5f73'}" stroke-width="8"/>
              <path d="M0 ${-r - 5} L8 ${-r + 9} L-8 ${-r + 9} Z" fill="${offs[i] % 4 === 0 ? '#e8c85a' : '#8b8878'}"/>
            </g>`).join('')}
          <g style="transform: rotate(${(offs[3] % 4) * 90}deg); transform-origin: 0 0; transition: transform 0.6s cubic-bezier(0.34,1.56,0.64,1);">
            <circle r="102" fill="none" stroke="${offs[3] % 4 === 0 ? '#c9a227' : '#5a5f73'}" stroke-width="8"/>
            <path d="M0 -107 L8 -91 L-8 -91 Z" fill="${offs[3] % 4 === 0 ? '#e8c85a' : '#8b8878'}"/>
          </g>
          <circle r="18" fill="#2a2d3a" stroke="#c9a227" stroke-width="3"/>
        </g>
        ${['A', 'B', 'C'].map((h, i) => `
          <g>
            <rect x="${W.cx - 66 + i * 66 - 6}" y="${W.cy + 54}" width="12" height="34" rx="4" fill="${oiled ? '#7d8494' : '#6b4a2e'}"/>
            <circle cx="${W.cx - 66 + i * 66}" cy="${W.cy + 52}" r="10" fill="${oiled ? '#9aa1b0' : '#7a5232'}"/>
            <text x="${W.cx - 66 + i * 66}" y="${W.cy + 106}" text-anchor="middle" font-size="14" fill="#2c2418" font-family="Palatino Linotype, Georgia, serif">${h}</text>
          </g>`).join('')}
      </g>

      ${panel({ ...R.plaque, material: 'brass', mount: 'bolts', rx: 4, body: `
        <text x="${R.plaque.x + R.plaque.w / 2}" y="${R.plaque.y + 26}" text-anchor="middle" font-size="12" fill="#2a1d05"
          font-family="Heebo, 'Frank Ruhl Libre', Palatino Linotype, Georgia, serif">אף יד אינה מסובבת</text>
        <text x="${R.plaque.x + R.plaque.w / 2}" y="${R.plaque.y + 44}" text-anchor="middle" font-size="12" fill="#2a1d05"
          font-family="Heebo, 'Frank Ruhl Libre', Palatino Linotype, Georgia, serif">גלגל אחד לבדו</text>` })}

      <g class="beckon">
        <ellipse cx="1090" cy="742" rx="14" ry="6" fill="none" stroke="#c9a227" stroke-width="3"/>
        ${[0, 1, 2, 3, 4].map(i => {
          const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
          return `<line x1="${1090 + Math.cos(a) * 19}" y1="${742 + Math.sin(a) * 8}"
                        x2="${1090 + Math.cos(a) * 30}" y2="${742 + Math.sin(a) * 13}"
                        stroke="#c9a227" stroke-width="3" stroke-linecap="round"/>`;
        }).join('')}
        <text x="1130" y="752" font-size="19" fill="#c9a227" font-family="Palatino Linotype, Georgia, serif">R</text>
      </g>

      <g>
        <circle cx="1214" cy="640" r="9" fill="none" stroke="#565b6c" stroke-width="4"/>
        ${dogAsleep ? `
          ${shadow(884, 812, 132, 24)}
          <image href="art/gh-dog-asleep.webp" x="760" y="702" width="244" height="119" preserveAspectRatio="xMidYMid meet"/>
          <g font-family="Palatino Linotype, Georgia, serif" fill="#565b6c">
            <text x="1006" y="704" font-size="26" class="float">z</text>
            <text x="1028" y="676" font-size="20" class="float" style="animation-delay:0.6s">z</text>
          </g>`
        : `
          ${shadow(888, 776, 122, 24)}
          <image href="art/gh-dog-awake.webp" x="756" y="606" width="266" height="170" preserveAspectRatio="xMidYMid meet"/>`}
        <path d="M${dogAsleep ? 940 : 986} ${dogAsleep ? 720 : 660} Q1100 700 1206 642" stroke="#565b6c" stroke-width="6" fill="none" opacity="0.8"/>
      </g>

      <path d="M0 900 L0 856 Q800 906 1600 856 L1600 900 Z" fill="#05070d"/>
    </svg>`;
  },

  hotspots(state) {
    const dogAsleep = !!state.flags.greathall_dogAsleep;
    const oiled = !!state.flags.greathall_oiled;
    const open = !!state.flags.greathall_tapestryOpen;
    const crankTaken = !!state.flags.greathall_crankTaken;
    const spots = [];

    spots.push({
      id: 'windows', plate: 'החלונות הגבוהים', ...R.windows, label: 'החלונות הגבוהים',
      onInteract(game) { game.say('השמיים מעל החומה החיצונית כבר אינם שחורים. צבעם כשל להב שלוף, והם הולכים ומבהירים בזמן שאת עומדת כאן.'); },
    });

    spots.push({
      id: 'fresco', ...R.fresco, label: 'פרסקו הגלריה',
      onInteract(game) {
        const html = `<p>סמל האצולה של בית ויין, שצויר כשלצבע עוד היה ממון מאחוריו — <strong>מחולק לארבעה רבעים</strong>:</p>
          <ul style="line-height:2; margin-right:20px;">
            <li>שמאל למעלה: <strong>מגדל</strong> <em>(TURRIS)</em></li>
            <li>ימין למעלה: <strong>עורב</strong> <em>(CORVUS)</em></li>
            <li>שמאל למטה: <strong>מפתח</strong> <em>(CLAVIS)</em></li>
            <li>ימין למטה: <strong>שביט</strong> <em>(STELLA)</em></li>
          </ul>
          <p style="color:var(--text-dim); font-style:italic;">זה מה שטבעות הגלגל צריכות להרכיב, רבע אחר רבע — כל אבן ראשה מצביעה צפונה ממש, כלפי מעלה.</p>`;
        game.journal.add('note_fresco', { title: 'הפרסקו — סמל בית ויין', category: 'note', html });
        game.dialog({ title: 'סמל בית ויין', html });
      },
    });

    spots.push({
      id: 'dog', x: 770, y: dogAsleep ? 690 : 620, w: 250, h: 160, label: dogAsleep ? 'כלב השמירה (נוחר)' : 'כלב השמירה (ער)',
      onInteract(game) {
        if (dogAsleep) { game.say('המסטיף נוחר כמו טחנת קמח. על מה שהוא חולם, הוא מנצח.'); return; }
        if (game.selectedItem === 'drugged_meat') {
          game.useSelected();
          game.setFlag('greathall_dogAsleep');
          game.playSfx('pickup');
          game.say('את משליכה את השוק. נגיסה אחת, שנייה — פיהוק ענק — והכלב מתקפל כמו גלימה שנשמטה, נוחר בשלווה ריחנית מפרג.');
          game.refreshScene();
        } else {
          game.say('הוא מתרומם כשאת מתקרבת, שקט עכשיו, שזה גרוע מהנהמה. בינך לבין הבמה הוא פשוט קיר עם שיניים. הוא נראה... רעב.');
        }
      },
    });

    spots.push({
      id: 'sun6', ...R.sun6, label: 'שיבוץ פליז ברצפה',
      onInteract(game) {
        game.journal.add('sun6', { title: 'האולם הגדול — מתחת לגלגל', category: 'sun', sun: { rays: 5, letter: 'R' } });
        game.say('פליז משובץ במרצפות מתחת לגלגל: שמש בעלת חמש קרניים, והאות R. הסימן השישי — דרכו של אדמונד עוברת דרך האולם הזה.');
      },
    });

    spots.push({
      id: 'plaque', ...R.plaque, label: 'לוחית הגלגל',
      onInteract(game) {
        const html = `<div class="parchment-note"><p>"אף יד אינה מסובבת גלגל אחד לבדו."</p></div>
          <p style="color:var(--text-dim); font-style:italic; margin-top:10px;">כל ידית מתחת לגלגל מחוברת לשתי טבעות יחד. שימי לב מה זז בכל משיכה.</p>`;
        game.journal.add('note_wheelplaque', { title: 'לוחית הגלגל (האולם הגדול)', category: 'note', html });
        game.dialog({ title: 'הלוחית', html });
      },
    });

    if (!open) {
      spots.push({
        id: 'wheel', ...R.wheel, label: 'גלגל בית ויין',
        onInteract(game) {
          if (!dogAsleep) { game.say('את פוסעת צעד אחד לכיוון הבמה והמסטיף נעמד. אולי פתרי את הכלב לפני הגלגל.'); return; }
          if (!oiled) {
            if (game.selectedItem === 'holy_oil') {
              game.useSelected();
              game.setFlag('greathall_oiled');
              game.playSfx('pour');
              game.say('את מושחת את גלגלי השיניים — "להקלת צירים ולהקלת נשמות." החלודה מרפה באנחה. הידיות ייענו כעת.');
              game.refreshScene();
            } else {
              game.say('גלגלי השיניים מכוסים פרוות חלודה; הידיות כאילו מגולפות באבן. הן צריכות שמן — ואת נושאת שמן שבורך בדיוק לסוג כזה של חסד.');
            }
            return;
          }
          openWheelPuzzle(game);
        },
      });
    } else {
      if (!crankTaken) {
        spots.push({
          id: 'crank', ...R.crank, label: 'ארכובה על וו',
          onInteract(game) {
            game.setFlag('greathall_crankTaken');
            game.addItem('crank_handle', { from: { x: 1545, y: 300 } });
            game.say('ידית ארכובה על וו, שעליה רשום בגיר בכתב יד שאת כבר מכירה: "תזדקקי לזה. — א." את לוקחת אותה. את מאמינה לו.');
            game.refreshScene();
          },
        });
      }
      spots.push({
        id: 'stair', ...R.stair, label: 'המדרגות הנסתרות',
        onInteract(game) {
          if (!game.hasItem('crank_handle') && !state.flags.greathall_crankTaken) {
            game.say('המדרגות מתפתלות מטה אל חשיכת בית השער. על הוו שמאחורי שטיח הקיר ממתין חפץ מתכת עם פתק בגיר.');
          } else if (!game.journal.has('sun6')) {
            game.journal.add('sun6', { title: 'האולם הגדול — מתחת לגלגל', category: 'sun', sun: { rays: 5, letter: 'R' } });
            game.say('פליז נוצץ במרצפות כשאת חוצה אל המדרגות: שמש של חמש קרניים, והאות R. את מעתיקה אותה — הסימן השישי — ויורדת אל בית השער.');
            game.completeRoom({ delay: 3000 });
          } else {
            game.say('מטה, אם כן — דרך מח העצם הקר של הקיר, אל בית השער. הדרך כמעט הושלמה, מאיה.');
            game.completeRoom({ delay: 900 });
          }
        },
      });
    }

    spots.push({
      id: 'hearths', ...R.hearths, label: 'קמינים לוחשים',
      onInteract(game) { game.say('גחלים מכוסים לבוקר שבו צוות המטבח מצפה לעבודה רבה. הוצאה להורג מעוררת תיאבון בחיל מצב.'); },
    });

    return spots;
  },

  hintContext(state) {
    if (!state.flags.greathall_dogAsleep || !state.flags.greathall_oiled) return 'approach';
    return 'wheel';
  },

  hints(state) {
    if (!state.flags.greathall_dogAsleep || !state.flags.greathall_oiled) {
      return [
        { text: 'שני שומרים מחזיקים בבמה: אחד רעב, ואחד חלוד. בישלת עבור הראשון ובורכת עבור השני.', cost: 60 },
        { text: 'האכילי את המסטיף בבשר המורדם. ואז הידיות: השמן מהקפלה נשא תווית "להקלת צירים ולהקלת נשמות."', cost: 120 },
        { text: 'החזיקי את הבשר המורדם ולחצי על הכלב. אחר כך החזיקי את שמן הקודש ולחצי על הגלגל. אז הגלגל יסתובב.', cost: 240 },
      ];
    }
    return [
      { text: 'משכי כל ידית פעם אחת ורק הסתכלי. אילו טבעות נענות לאיזו ידית? הלוחית כבר הזהירה: אף יד אינה מסובבת גלגל אחד לבדו.', cost: 60 },
      { text: 'רק ידית A מזיזה את הטבעת הפנימית ביותר, ורק C מזיזה את החיצונית ביותר. ספרי כמה סיבובים שתי הטבעות האלה עוד צריכות — האמצעיות יסתדרו.', cost: 120 },
      { text: 'שתי משיכות של A, משיכה אחת של B, שתי משיכות של C — בכל סדר שהוא. כל אבני הראשה למעלה. (two pulls of A, one pull of B, two pulls of C)', cost: 240 },
    ];
  },
};

const CHARGES = ['🗼', '🐦', '🗝', '☄'];

function openWheelPuzzle(game) {
  game.openPuzzle({
    id: 'greathall_wheel',
    title: 'גלגל בית ויין',
    wide: true,
    render(body, api) {
      body.innerHTML = `
        <div class="puzzle-hero" style="background-image:url(art/pz-marble.webp)"></div>
        <p class="puzzle-desc">ארבע טבעות שיש, שכל אחת מהן נושאת רבע מסמל בית ויין.
        כשהן מיושרות, כל אבן ראשה מצביעה מעלה והסמל שבפרסקו מורכב.
        שלוש ידיות ארד למטה — ו<em>אף יד אינה מסובבת גלגל אחד לבדו</em>.</p>
        <div style="display:flex; justify-content:center;">
          <svg id="gh-wheel" viewBox="-300 -300 600 600" style="width:min(58vw,380px); height:auto;">
            ${[0, 1, 2, 3].map(i => `
              <g id="gh-ring-${i}" style="transform-origin: 0 0; transition: transform 0.55s cubic-bezier(0.34,1.56,0.64,1);">
                <circle r="${RINGS[i]}" fill="none" stroke="#5a5f73" stroke-width="20" opacity="0.85"/>
                <path d="M0 ${-RINGS[i] - 12} L14 ${-RINGS[i] + 14} L-14 ${-RINGS[i] + 14} Z" fill="#8b8878"/>
                <text y="${-RINGS[i] + 7}" text-anchor="middle" font-size="20" fill="#e8d9b0">${CHARGES[i]}</text>
              </g>`).join('')}
            <circle r="52" fill="#1c1f2b" stroke="#c9a227" stroke-width="4"/>
            <text id="gh-center" y="9" text-anchor="middle" font-size="26" fill="#c9a227"
              font-family="Palatino Linotype, Georgia, serif">?</text>
          </svg>
        </div>
        <div class="puzzle-row" style="gap:26px; margin-top:16px;" dir="ltr">
          ${['A', 'B', 'C'].map(h => `
            <div class="lever" data-handle="${h}">
              <div class="lever-track"><div class="lever-knob"></div></div>
              <div class="lever-label">ידית ${h}</div>
            </div>`).join('')}
        </div>
        <div class="puzzle-feedback"></div>`;

      function paint(withPulse) {
        const offs = offsets(game.state);
        offs.forEach((o, i) => {
          const ring = body.querySelector(`#gh-ring-${i}`);
          ring.style.transform = `rotate(${o * 90}deg)`;
          ring.querySelector('circle').setAttribute('stroke', o % 4 === 0 ? '#c9a227' : '#5a5f73');
          ring.querySelector('path').setAttribute('fill', o % 4 === 0 ? '#e8c85a' : '#8b8878');
        });
        if (withPulse) game.playSfx('stone');
      }

      [0, 1, 2, 3].forEach(i => {
        if (game.getFlag(`greathall_g${i}`) === undefined) game.setFlag(`greathall_g${i}`, START[i]);
      });
      paint(false);

      body.querySelectorAll('.lever').forEach(lever => {
        lever.addEventListener('click', () => {
          lever.classList.add('down');
          setTimeout(() => lever.classList.remove('down'), 420);
          const [a, b] = COUPLING[lever.dataset.handle];
          game.setFlag(`greathall_g${a}`, ((game.getFlag(`greathall_g${a}`) ?? START[a]) + 1) % 4);
          game.setFlag(`greathall_g${b}`, ((game.getFlag(`greathall_g${b}`) ?? START[b]) + 1) % 4);
          paint(true);
          api.setFeedback(`ידית ${lever.dataset.handle} — שתי טבעות נענות ומסתובבות רבע סיבוב יחד.`, '');

          if (aligned(game.state)) {
            body.querySelector('#gh-center').textContent = '✦';
            game.setFlag('greathall_tapestryOpen');
            setTimeout(() => {
              api.solved({ message: 'מגדל, עורב, מפתח, כוכב — סמל בית ויין מתלכד והקיר כולו רועד. מאחורי שטיח הקיר, אבן חורקת הצידה: מדרגות נסתרות, הנושפות ריח קר של נהר.' });
              game.refreshScene();
            }, 700);
          }
        });
      });
    },
  });
}
