// ROOM 7 — The Gatehouse: the Pilgrim's Gate. META.
// Phase 1: six letter dials on the north door. The six journaled sun-marks,
// sorted by ray count ascending (3,4,5,6,7,8), spell A-U-R-O-R-A.
// Phase 2: the water-gate winch — crank in the socket, iron crow through the
// spokes as a pawl, three full turns. Then the mere, and the dawn.

const ALPHA = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

export default {
  id: 'gatehouse',
  lintStates: [{ label: 'door open', flags: { gatehouse_doorOpen: true }, inventory: ['crank_handle', 'iron_crow'] }],
  title: 'בית השער',
  intro: 'המדרגות פולטות אותך אל חדר הכננת של בית השער. למעלה, מבעד לחרכי הירי, צעדי מגפיים וקולות נמוכים — השער הראשי מאויש, והשומרים נשמעים ערניים. אבל בקיר הצפוני, נמוכה וכמעט נשכחת, ממתינה דלת אבן תחת שמש חרוטה.',

  scene(state) {
    return state.flags.gatehouse_doorOpen ? tunnelScene(state) : chamberScene(state);
  },

  hotspots(state) {
    return state.flags.gatehouse_doorOpen ? tunnelSpots(state) : chamberSpots(state);
  },

  hintContext(state) {
    return state.flags.gatehouse_doorOpen ? 'winch' : 'door';
  },

  hints(state) {
    if (!state.flags.gatehouse_doorOpen) {
      return [
        { text: 'היומן שלך שמר עבורך את הספירה כל הלילה. שש חוגות על הדלת; שש שמשות לאורך הדרך.', cost: 60 },
        { text: 'התעלמי מהסדר שבו מצאת אותן. הלוחית נותנת את הסדר האמיתי: "בעלת מעט הקרניים מדברת ראשונה." ספרי את הקרניים של כל שמש ומייני.', cost: 120 },
        { text: '3 קרניים A, 4 קרניים U, 5 קרניים R, 6 קרניים O, 7 קרניים R, 8 קרניים A — כווני את החוגות ל-AURORA. השחר פותח את הדלת.', cost: 240 },
      ];
    }
    return [
      { text: 'התוף מסתובב חזרה ברגע שאת עוזבת — משהו חייב להחזיק את מה שהרווחת.', cost: 60 },
      { text: 'הארכובה ממלאת את השקע, אבל שן המחגר השבורה היא הבעיה האמיתית. נשאת איתך מוט ברזל אמין עוד מחדר המשמר.', cost: 120 },
      { text: 'השתמשי בידית הארכובה על השקע, תקעי את לום הברזל בין חישורי התוף, ואז סובבי — שלושה סיבובים מלאים.', cost: 240 },
    ];
  },
};

/* ================= PHASE 1 — the winch chamber ================= */

function chamberScene(state) {
  return `
  <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="gd_gt_wall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#141120"/>
        <stop offset="1" stop-color="#26222f"/>
      </linearGradient>
      <radialGradient id="gd_gt_torch" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="rgba(255,169,77,0.5)"/>
        <stop offset="1" stop-color="rgba(255,169,77,0)"/>
      </radialGradient>
    </defs>

    <foreignObject x="0" y="0" width="1600" height="900"><video xmlns="http://www.w3.org/1999/xhtml" autoplay loop muted playsinline poster="art/gatehouse.webp" style="width:100%;height:100%;object-fit:cover;display:block;"><source src="art/gatehouse.mp4" type="video/mp4"/></video></foreignObject>

    ${[400, 700, 1000].map(x => `
      <ellipse cx="${x}" cy="46" rx="54" ry="20" fill="#05070d"/>
      <ellipse cx="${x}" cy="46" rx="54" ry="20" fill="none" stroke="#2b2233" stroke-width="5"/>`).join('')}

    <g>
      <ellipse cx="180" cy="240" rx="220" ry="160" fill="url(#gd_gt_torch)" class="glow"/>
      <rect x="167" y="240" width="24" height="80" rx="6" fill="#4a3520"/>
      <path class="torch-flame" d="M179 170 Q200 202 186 236 Q179 244 172 236 Q158 202 179 170Z" fill="#ffa94d"/>
      <path class="torch-flame fast" d="M179 192 Q189 210 182 232 Q179 236 176 232 Q169 210 179 192Z" fill="#ffd9a0"/>
    </g>

    <g>
      <path d="M620 360 L620 60 M700 400 L940 60" stroke="#565b6c" stroke-width="10" fill="none" opacity="0.7"/>
      <image href="art/gt-windlass.webp" x="492" y="352" width="256" height="366" preserveAspectRatio="xMidYMid meet"/>
      <text x="620" y="742" text-anchor="middle" font-size="15" fill="#7a1f2b"
        font-family="Heebo, 'Frank Ruhl Libre', Palatino Linotype, Georgia, serif">השער הראשי — מאויש</text>
    </g>

    <g>
      <image href="art/gt-door.webp" x="1150" y="248" width="240" height="396" preserveAspectRatio="xMidYMid meet"/>
      <g class="beckon">
        <circle cx="1270" cy="310" r="26" fill="none" stroke="#c9a227" stroke-width="5"/>
        ${Array.from({ length: 12 }, (_, i) => {
          const a = (i / 12) * Math.PI * 2;
          return `<line x1="${1270 + Math.cos(a) * 33}" y1="${310 + Math.sin(a) * 33}"
                        x2="${1270 + Math.cos(a) * 46}" y2="${310 + Math.sin(a) * 46}"
                        stroke="#c9a227" stroke-width="4" stroke-linecap="round"/>`;
        }).join('')}
      </g>
      <rect x="1163" y="380" width="214" height="64" rx="5" fill="#26222f" stroke="#3a3e4f" stroke-width="3"/>
      <text x="1270" y="406" text-anchor="middle" font-size="13.5" fill="#b9bfcf"
        font-family="Heebo, 'Frank Ruhl Libre', Palatino Linotype, Georgia, serif">שש שמשות מאירות</text>
      <text x="1270" y="424" text-anchor="middle" font-size="13.5" fill="#b9bfcf"
        font-family="Heebo, 'Frank Ruhl Libre', Palatino Linotype, Georgia, serif">את דרך הצליינים.</text>
      <text x="1270" y="440" text-anchor="middle" font-size="12" fill="#c9a227"
        font-family="Heebo, 'Frank Ruhl Libre', Palatino Linotype, Georgia, serif">בעלת מעט הקרניים ראשונה.</text>
      <rect x="1163" y="470" width="214" height="56" rx="8" fill="#241a10" stroke="#57432a" stroke-width="3"/>
      <g font-family="Palatino Linotype, Georgia, serif" font-size="24" fill="#c9a227" text-anchor="middle">
        ${[0, 1, 2, 3, 4, 5].map(i =>
          `<text x="${1182 + i * 36}" y="508">${ALPHA[(state.flags[`gatehouse_d${i}`] ?? 0)]}</text>`).join('')}
      </g>
    </g>

    <ellipse cx="500" cy="850" rx="480" ry="60" fill="rgba(154,196,255,0.05)" class="fog"/>
    <ellipse cx="1200" cy="870" rx="420" ry="55" fill="rgba(154,196,255,0.04)" class="fog reverse"/>

    <path d="M0 900 L0 856 Q800 906 1600 856 L1600 900 Z" fill="#05070d"/>
  </svg>`;
}

function chamberSpots(state) {
  return [
    {
      id: 'windlass', x: 480, y: 350, w: 290, h: 320, label: 'הכננת הגדולה',
      onInteract(game) {
        game.say('מבעד לחרכי הירי: מגפיים, קולות נמוכים, חריקת קשת מוצלבת שמוחזקת דרוכה. אם תרימי את השער הראשי, הדבר הראשון שיעבור דרכו יהיה את, רגליים קדימה. דרך הצליינים מעולם לא הייתה דלת הכניסה.');
      },
    },
    {
      id: 'holes', x: 330, y: 10, w: 740, h: 80, label: 'חרכי הירי',
      onInteract(game) {
        game.say('"...עם אור ראשון, ולא נשימה אחת קודם," אומר קול מלמעלה, משועמם וקרוב. את עוצרת את נשימתך לרגע.');
      },
    },
    {
      id: 'relief', x: 1210, y: 250, w: 130, h: 110, label: 'תבליט השמש',
      onInteract(game) {
        game.say('שמש גדולה מרובת קרניים, מגולפת עמוק — הכתר של הדלת עצמה. אין אות מתחתיה. השמש הזאת אינה רמז; היא היעד.');
      },
    },
    {
      id: 'plaque7', x: 1163, y: 372, w: 214, h: 76, label: 'לוחית סיתות',
      onInteract(game) {
        const html = `<div class="parchment-note aged"><p>"שש שמשות מאירות את דרך הצליינים.<br>בעלת מעט הקרניים מדברת ראשונה."</p></div>`;
        game.journal.add('note_gateplaque', { title: 'לוחית השער (בית השער)', category: 'note', html });
        game.dialog({ title: 'הלוחית', html });
      },
    },
    {
      id: 'dials', x: 1150, y: 455, w: 240, h: 90, label: 'שש חוגות פליז',
      onInteract(game) { openDoorPuzzle(game); },
    },
  ];
}

function openDoorPuzzle(game) {
  const values = [0, 1, 2, 3, 4, 5].map(i => game.getFlag(`gatehouse_d${i}`) ?? 0);
  const sunsFound = game.state.journal.filter(e => e.category === 'sun').length;

  game.openPuzzle({
    id: 'gatehouse_door',
    title: 'שער הצליינים',
    wide: true,
    render(body, api) {
      body.innerHTML = `
        <div class="puzzle-hero" style="background-image:url(art/pz-gate.webp)"></div>
        <p class="puzzle-desc">שש חוגות אותיות מפליז מקיפות את הדלת הצפונית הנמוכה.
        <em>"שש שמשות מאירות את דרך הצליינים. בעלת מעט הקרניים מדברת ראשונה."</em>
        ${sunsFound < 6
          ? `<br><strong style="color:var(--danger);">ביומן שלך שמורות רק ${sunsFound} מתוך שש השמשות.</strong> חרוזו של אדמונד אמר זאת עוד על הקיר הראשון: <em>סמני כל שמש לאורך הדרך.</em>`
          : 'היומן שלך מכיל את כל שש השמשות של הדרך. מייני אותן כמצוות הלוחית.'}</p>
        <div class="puzzle-row" id="gt-dials" dir="ltr"></div>
        <div class="puzzle-row"><button class="btn btn-primary" id="gt-try">קבעי את המילה</button></div>
        <div class="puzzle-feedback"></div>
        <p style="text-align:center; margin-top:10px; font-size:13.5px; color:var(--text-dim);">
          (פתחי את <strong>היומן</strong> מהסרגל העליון כדי לראות כל שמש שהעתקת — מספר קרניים ואותיות.)</p>`;

      const row = body.querySelector('#gt-dials');
      values.forEach((v, i) => {
        const dial = document.createElement('div');
        dial.className = 'dial';
        dial.innerHTML = `
          <button class="dial-btn" data-d="1">&#9650;</button>
          <div class="dial-face">${ALPHA[v]}</div>
          <button class="dial-btn" data-d="-1">&#9660;</button>`;
        const face = dial.querySelector('.dial-face');
        dial.querySelectorAll('.dial-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            values[i] = (values[i] + Number(btn.dataset.d) + 26) % 26;
            face.textContent = ALPHA[values[i]];
            face.classList.remove('tick'); void face.offsetWidth; face.classList.add('tick');
            game.playSfx('click');
            game.setFlag(`gatehouse_d${i}`, values[i]);
          });
        });
        row.appendChild(dial);
      });

      body.querySelector('#gt-try').addEventListener('click', () => {
        const word = values.map(v => ALPHA[v]).join('');
        if (word === 'AURORA') {
          game.setFlag('gatehouse_doorOpen');
          game.playSfx('unlock');
          api.solved({ message: 'AURORA (שחר) — השחר עצמו, מאוית מתוך ארבעים שנות סבלנות. הבריח מתרומם בתוך האבן. צפונה, בדיוק כפי שאיית אדמונד: הדלת הנמוכה נפתחת אל מנהרת לבנים שמריחה מן האגם.' });
          setTimeout(() => game.refreshScene(), 900);
        } else {
          api.fail('החוגות נותרות קפואות. זו אינה המילה שהשמשות מאייתות.');
        }
      });
    },
  });
}

/* ================= PHASE 2 — the tunnel & water-gate ================= */

function tunnelScene(state) {
  const crankIn = !!state.flags.gatehouse_crankIn;
  const pawlIn = !!state.flags.gatehouse_pawlIn;
  const turns = state.flags.gatehouse_turns ?? 0;
  const gateLift = Math.min(turns, 3) * 46;

  return `
  <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="gd_tn_wall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#100d18"/>
        <stop offset="1" stop-color="#241e28"/>
      </linearGradient>
      <linearGradient id="gd_tn_dawn" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="rgba(120,140,170,0.4)"/>
        <stop offset="1" stop-color="rgba(65,83,111,0.15)"/>
      </linearGradient>
      <linearGradient id="gd_tn_water" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#131c2c"/>
        <stop offset="1" stop-color="#060a14"/>
      </linearGradient>
    </defs>

    <foreignObject x="0" y="0" width="1600" height="900"><video xmlns="http://www.w3.org/1999/xhtml" autoplay loop muted playsinline poster="art/gatehouse-tunnel.webp" style="width:100%;height:100%;object-fit:cover;display:block;"><source src="art/gatehouse-tunnel.mp4" type="video/mp4"/></video></foreignObject>
    <path d="M0 0 L0 900 L330 900 Q240 420 520 130 L380 0 Z" fill="#0c0912" opacity="0.75"/>

    <g>
      <path d="M900 900 L900 300 Q1150 170 1400 300 L1400 900 Z" fill="url(#gd_tn_water)"/>
      <path d="M900 900 L900 300 Q1150 170 1400 300 L1400 900" fill="none" stroke="#3a3e4f" stroke-width="12"/>
      <path d="M920 320 Q1150 200 1380 320 L1380 560 L920 560 Z" fill="url(#gd_tn_dawn)" class="moonbeam"/>
      <rect x="900" y="640" width="500" height="260" fill="#0c1626"/>
      <g class="shimmer">
        ${[670, 700, 730].map((y, i) => `<path d="M910 ${y} q60 -8 120 0 t120 0 t120 0 t120 0" stroke="rgba(174,191,221,0.35)" stroke-width="3" fill="none"/>`).join('')}
      </g>
      <g style="transform: translateY(${-gateLift}px); transition: transform 0.9s cubic-bezier(0.22,1,0.36,1);">
        ${[960, 1030, 1100, 1170, 1240, 1310].map(x => `<line x1="${x}" y1="300" x2="${x}" y2="880" stroke="#2b3242" stroke-width="16"/>`).join('')}
        ${[360, 460, 560, 660, 760].map(y => `<line x1="920" y1="${y}" x2="1385" y2="${y}" stroke="#2b3242" stroke-width="12"/>`).join('')}
        ${[960, 1030, 1100, 1170, 1240, 1310].map(x => `<path d="M${x - 7} 880 l7 14 l7 -14 z" fill="#2b3242"/>`).join('')}
      </g>
    </g>

    <g>
      <rect x="560" y="560" width="240" height="34" rx="8" fill="#38290f"/>
      <rect x="580" y="594" width="26" height="180" fill="#241a10"/>
      <rect x="750" y="594" width="26" height="180" fill="#241a10"/>
      <g id="gt_drum" style="transform-origin: 680px 500px; transform: rotate(${turns * 120}deg); transition: transform 0.9s cubic-bezier(0.22,1,0.36,1);">
        <circle cx="680" cy="500" r="64" fill="#241f2d" stroke="#565b6c" stroke-width="8"/>
        ${[0, 60, 120].map(a => `<line x1="${680 - 56 * Math.cos(a * Math.PI / 180)}" y1="${500 - 56 * Math.sin(a * Math.PI / 180)}"
           x2="${680 + 56 * Math.cos(a * Math.PI / 180)}" y2="${500 + 56 * Math.sin(a * Math.PI / 180)}" stroke="#565b6c" stroke-width="10"/>`).join('')}
      </g>
      <path d="M744 500 Q830 460 900 430" stroke="#565b6c" stroke-width="8" fill="none"/>
      ${crankIn
        ? `<g><rect x="666" y="486" width="28" height="28" fill="#3a3e4f"/>
             <path d="M680 500 L680 430 L740 430" fill="none" stroke="#7d8494" stroke-width="12" stroke-linecap="square"/>
             <rect x="734" y="420" width="20" height="20" rx="4" fill="#57432a"/></g>`
        : `<rect x="666" y="486" width="28" height="28" fill="#05070d" stroke="#565b6c" stroke-width="4" class="beckon"/>`}
      ${pawlIn
        ? `<path d="M600 560 L648 522" stroke="#7d8494" stroke-width="11" stroke-linecap="round"/>`
        : `<g><path d="M596 540 q10 -6 22 -4" stroke="#7a1f2b" stroke-width="6" fill="none"/>
             <text x="600" y="586" font-size="13" fill="#8b8878"
               font-family="Heebo, 'Frank Ruhl Libre', Palatino Linotype, Georgia, serif">שן המחגר שבורה</text></g>`}
    </g>

    <g opacity="0.65">
      <circle cx="180" cy="140" r="18" fill="none" stroke="#c9a227" stroke-width="3"/>
      ${Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return `<line x1="${180 + Math.cos(a) * 23}" y1="${140 + Math.sin(a) * 23}"
                      x2="${180 + Math.cos(a) * 32}" y2="${140 + Math.sin(a) * 32}"
                      stroke="#c9a227" stroke-width="3" stroke-linecap="round"/>`;
      }).join('')}
    </g>

    <ellipse cx="700" cy="860" rx="520" ry="50" fill="rgba(154,196,255,0.05)" class="fog"/>
    <path d="M0 900 L0 866 Q800 908 1600 866 L1600 900 Z" fill="#05070d"/>
  </svg>`;
}

function tunnelSpots(state) {
  const crankIn = !!state.flags.gatehouse_crankIn;
  const pawlIn = !!state.flags.gatehouse_pawlIn;
  const spots = [];

  spots.push({
    id: 'water', x: 950, y: 620, w: 420, h: 240, label: 'האגם',
    onInteract(game) {
      game.say('מים שחורים, קרים כספר חשבונות. בצדם השני: קנים, גדה, עולם שלם. רק הסורג עומד בינך לבין שחייה משכנעת מאוד.');
    },
  });

  spots.push({
    id: 'socket', x: 630, y: 420, w: 130, h: 120, label: crankIn ? 'הארכובה' : 'שקע מרובע ריק',
    onInteract(game) {
      if (!crankIn) {
        if (game.selectedItem === 'crank_handle') {
          game.useSelected();
          game.setFlag('gatehouse_crankIn');
          game.playSfx('unlock');
          game.say('הארכובה מתיישבת בשקע המרובע בנקישה כמו פרק אצבע. "תזדקקי לזה," הוא כתב. צדק.');
          game.refreshScene();
        } else {
          game.say('כננת קטנה עם שקע מרובע ריק. איפשהו חסרה ארכובה — או שנלקחה בידי רוחו המתחשבת של אדם והושארה במקום שבו תמצאי אותה.');
        }
      } else if (!pawlIn) {
        game.playSfx('creak');
        game.say('את מסובבת — הסורג נע, השרשרת שרה — וברגע שאת נושמת, התוף מסתחרר אחורה ומפיל הכול. שן המחגר שבורה. משהו חייב לתפוס את התוף.');
      } else {
        turnWinch(game);
      }
    },
  });

  spots.push({
    id: 'pawl', x: 560, y: 500, w: 110, h: 110, label: pawlIn ? 'לום הברזל שלך, מחזיק' : 'חריץ מחגר שבור',
    onInteract(game) {
      if (pawlIn) { game.say('הלום תקוע בין החישורים, לשונו השטוחה בחריץ המחגר, מחזיק כל סיבוב שאת כובשת. בן הלוויה הטוב ביותר שהיה לך.'); return; }
      if (game.selectedItem === 'iron_crow') {
        game.useSelected();
        game.setFlag('gatehouse_pawlIn');
        game.playSfx('stone');
        game.say('לשונו השטוחה של הלום נופלת בין החישורים אל חריץ המחגר כאילו חושלה למטרה הזאת. התוף בוחן אותה פעם אחת — ומחזיק.');
        game.refreshScene();
      } else {
        game.say('שן המחגר של גלגל השיניים שבורה לגמרי — התוף לא יחזיק סיבוב. החריץ שטוח וצר. שטוח וצר כמו... משהו שנשאת עוד מחדר המשמר.');
      }
    },
  });

  spots.push({
    id: 'grate', x: 920, y: 300, w: 470, h: 300, label: 'שער המים',
    onInteract(game) {
      const turns = game.getFlag('gatehouse_turns') ?? 0;
      if (turns >= 3) return;
      game.say(crankIn && pawlIn
        ? 'סורגי ברזל, סגורים ארבעים שנה. הכננת מוכנה — סובבי אותה.'
        : 'סורגי ברזל לתוך מים שחורים. הם יזוזו עבור הכננת או שלא יזוזו כלל.');
    },
  });

  spots.push({
    id: 'back', x: 60, y: 270, w: 260, h: 510, label: 'המנהרה מאחור',
    onInteract(game) {
      game.say('מאחור: המבצר, החבל, משמרת הבוקר. קדימה: מים. זו לא השוואה קשה.');
    },
  });

  return spots;
}

function turnWinch(game) {
  const turns = (game.getFlag('gatehouse_turns') ?? 0) + 1;
  game.setFlag('gatehouse_turns', turns);
  game.playSfx('creak');
  game.refreshScene();

  if (turns === 1) {
    game.say('סיבוב מלא אחד — הסורג עולה ברוחב כף יד, והלום מחזיק אותו. מים מלחכים את הסורגים, סקרנים.');
  } else if (turns === 2) {
    game.say('שניים — הרווח הוא כרוחב אמה עכשיו. אור אפור זולג מתחת לסורג. הלילה של השמיים עומד להיגמר.');
  } else if (turns >= 3) {
    game.say('שלושה — הסורג פתוח לרווחה, מאיה. אוויר קר, ריח קנים, ציפורים ראשונות. דרכו של אדמונד רצה ישר אל המים, ואת מזנקת לתוכה בריצה.');
    setTimeout(() => game.completeRoom({ delay: 400 }), 1600);
  }
}
