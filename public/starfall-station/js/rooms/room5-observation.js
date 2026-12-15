// DECK 5 — Observation Deck. Breather.
// Puzzle: attitude ghosts on the dome show glyph strings; calibration card
// translates: ▲=1 •=2 ◆=8 ◇=4 ○=0. Set PITCH 12 / YAW 284 / ROLL 0.
// Reward: deck rights itself, comms console powers -> RV-7 vector (AZ 117 / EL 43).

import { kitDefs, panel } from '../../../shared/js/scenekit.js';
const TARGET = { pitch: 12, yaw: 284, roll: 0 };

const ATT = { x: 640, y: 640, w: 330, h: 130 };
const COM = { x: 1100, y: 640, w: 300, h: 130 };

export default {
  id: 'observation',
  solution: () => Object.entries(TARGET).map(([k, v]) => `${k} ${v}`),
  lintStates: [{ label: 'level', flags: { obs_leveled: true } }],
  title: 'סיפון התצפית',
  intro: 'הכיפה נפתחת אל הכול: כוכבים, שפתו הכחולה-חבולה של כוכב הלכת, ואם את מביטה עם החלק הלא נכון בך — התהום. הסיפון נוטה ארבע מעלות שמאלה והאוזן הפנימית שלך מגישה תלונה רשמית. התחנה מתגלגלת, לאט מאוד, כמו יצור ישן שחולם חלומות רעים.',

  scene(state) {
    const level = !!state.flags.obs_leveled;
    const tilt = level ? 0 : -4;

    return `
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>
        ${kitDefs()}
        <radialGradient id="gd_ob_space" cx="0.5" cy="0.3" r="1">
          <stop offset="0" stop-color="#070d1a"/>
          <stop offset="1" stop-color="#03050c"/>
        </radialGradient>
        <radialGradient id="gd_ob_planet" cx="0.4" cy="0.3" r="0.9">
          <stop offset="0" stop-color="#4a7cb5"/>
          <stop offset="0.55" stop-color="#25476f"/>
          <stop offset="1" stop-color="#0e2036"/>
        </radialGradient>
      </defs>

      <g style="transform: rotate(${tilt}deg); transform-origin: 800px 700px; transition: transform 1.4s cubic-bezier(0.22,1,0.36,1);">
        <rect x="-200" y="-100" width="2000" height="800" fill="url(#gd_ob_space)"/>
        ${[[180, 90], [420, 60], [700, 130], [980, 50], [1240, 110], [1450, 70], [320, 210], [880, 230], [1350, 250], [560, 300]]
          .map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${1 + (i % 3) * 0.5}" fill="#fff" opacity="${0.4 + (i % 4) * 0.15}" class="${i % 3 ? '' : 'flicker'}"/>`).join('')}
        <circle cx="800" cy="1180" r="620" fill="url(#gd_ob_planet)"/>
        <path d="M340 640 Q800 520 1260 640" stroke="rgba(255,140,70,0.5)" stroke-width="5" fill="none" class="flicker"/>

        <g font-family="Consolas, monospace" class="float" data-fx="projection">
          <g opacity="0.85">
            <rect x="330" y="180" width="150" height="52" rx="8" fill="rgba(13,26,38,0.65)" stroke="rgba(79,216,208,0.45)" stroke-width="1.5"/>
            <text x="352" y="212" font-size="20" fill="#8ff0ea">P: ▲ •</text>
          </g>
          <g opacity="0.85">
            <rect x="700" y="120" width="180" height="52" rx="8" fill="rgba(13,26,38,0.65)" stroke="rgba(79,216,208,0.45)" stroke-width="1.5"/>
            <text x="722" y="152" font-size="20" fill="#8ff0ea">Y: • ◆ ◇</text>
          </g>
          <g opacity="0.85">
            <rect x="1120" y="200" width="120" height="52" rx="8" fill="rgba(13,26,38,0.65)" stroke="rgba(79,216,208,0.45)" stroke-width="1.5"/>
            <text x="1146" y="232" font-size="20" fill="#8ff0ea">R: ○</text>
          </g>
        </g>

        ${[-500, -180, 140, 460, 780, 1100, 1420, 1740].map(x =>
          `<path d="M${x} 700 Q800 -240 ${1600 - x} 700" stroke="#141c2a" stroke-width="16" fill="none" opacity="0.9"/>`).join('')}
      </g>

      <rect y="640" width="1600" height="260" fill="#10141f"/>
      <g stroke="#0a0d15" stroke-width="3" opacity="0.7">
        ${[700, 770, 845].map(y => `<line x1="0" y1="${y}" x2="1600" y2="${y}"/>`).join('')}
      </g>

      <g>
        <image href="art/obs-telescope.webp" x="188" y="266" width="264" height="384" preserveAspectRatio="xMidYMax meet"/>
        <rect x="286" y="602" width="24" height="34" rx="4" fill="rgba(16,26,38,0.92)" stroke="#2f9e97" stroke-width="2" class="beckon"/>
        <text x="298" y="625" text-anchor="middle" font-size="13" fill="#4fd8d0">▮</text>
      </g>

      <g class="sway slow">
        <rect x="360" y="580" width="120" height="90" rx="6" fill="#d7e8ff" transform="rotate(4 420 625)"/>
        <g font-family="Heebo, Consolas, monospace" font-size="13" fill="#1d3a63" transform="rotate(4 420 625)" text-anchor="middle">
          <text x="420" y="602" direction="ltr">▲=1  •=2</text>
          <text x="420" y="622" direction="ltr">◆=8  ◇=4</text>
          <text x="420" y="642" direction="ltr">○=0</text>
          <text x="420" y="662" direction="rtl" font-size="11.5" fill="#5d7080">כיול — לא לאבד שוב</text>
        </g>
      </g>

      ${panel({ ...ATT, material: 'steel', mount: 'console', floorY: 872, rx: 12, body: `
        <rect x="${ATT.x + 4}" y="${ATT.y + 4}" width="${ATT.w - 8}" height="${ATT.h - 8}" rx="10" fill="none" stroke="${level ? '#7bc47f' : '#ffb45e'}" stroke-width="3" class="${level ? '' : 'beckon'}"/>
        <text x="${ATT.x + ATT.w / 2}" y="${ATT.y + 30}" text-anchor="middle" direction="rtl" font-size="13" fill="#cfd8e3" font-family="Heebo, Consolas, monospace">בקרת זווית</text>
        ${['PITCH', 'YAW', 'ROLL'].map((l, i) => `
          <text x="${ATT.x + 60 + i * 105}" y="${ATT.y + 66}" text-anchor="middle" font-size="11" fill="#9fb0c4" font-family="Consolas, monospace">${l}</text>
          <rect x="${ATT.x + 24 + i * 105}" y="${ATT.y + 76}" width="72" height="34" rx="6" fill="#0c121c" stroke="#26313f" stroke-width="2"/>
          <text x="${ATT.x + 60 + i * 105}" y="${ATT.y + 100}" text-anchor="middle" font-size="17" fill="${level ? '#7bc47f' : '#8ff0ea'}"
            font-family="Consolas, monospace">${level ? [12, 284, 0][i] : ['—', '—', '—'][i]}</text>`).join('')}` })}

      ${panel({ ...COM, material: 'steel', mount: 'console', floorY: 872, rx: 12, body: `
        <text x="${COM.x + COM.w / 2}" y="${COM.y + 30}" text-anchor="middle" direction="rtl" font-size="13" fill="#cfd8e3" font-family="Heebo, Consolas, monospace">תקשורת</text>
        ${level
          ? `<text x="${COM.x + COM.w / 2}" y="${COM.y + 66}" text-anchor="middle" direction="rtl" font-size="12" fill="#7bc47f" font-family="Heebo, Consolas, monospace" class="flicker">זוהה גל נושא</text>
             <text x="${COM.x + COM.w / 2}" y="${COM.y + 90}" text-anchor="middle" direction="rtl" font-size="12" fill="#8ff0ea" font-family="Heebo, Consolas, monospace">RV-7 בהמתנה</text>
             <text x="${COM.x + COM.w / 2}" y="${COM.y + 114}" text-anchor="middle" font-size="12" fill="#8ff0ea" font-family="Consolas, monospace">AZ 117 · EL 43</text>`
          : `<text x="${COM.x + COM.w / 2}" y="${COM.y + 85}" text-anchor="middle" direction="rtl" font-size="12" fill="#9fb0c4" font-family="Heebo, Consolas, monospace">אין אות — האנטנה מסתחררת</text>`}` })}

      <g data-mount="floor">
        <path d="M1452 706 L1592 700 L1600 778 L1440 786 Z" fill="#020407" stroke="#2b3547" stroke-width="4"/>
        ${[0, 1, 2, 3].map(i => `<line x1="${1462 + i * 6}" y1="${722 + i * 16}" x2="${1584 - i * 2}" y2="${716 + i * 16}" stroke="#1a2230" stroke-width="5"/>`).join('')}
        <path d="M1450 706 L1450 610 L1592 604 L1592 700" fill="none" stroke="#5c6675" stroke-width="6" stroke-linejoin="round"/>
        <line x1="1450" y1="656" x2="1592" y2="652" stroke="#5c6675" stroke-width="4"/>
        <text x="1520" y="596" text-anchor="middle" direction="rtl" font-size="11.5" fill="#8fa3b8" font-family="Heebo, Consolas, monospace">סיפון 6 ↓</text>
      </g>

      <path d="M0 900 L0 862 Q800 905 1600 862 L1600 900 Z" fill="#04070d"/>
    </svg>`;
  },

  hotspots(state) {
    const level = !!state.flags.obs_leveled;
    const spots = [];

    spots.push({
      id: 'ghosts', x: 320, y: 110, w: 930, h: 150, label: 'צללי זווית על הזכוכית',
      onInteract(game) {
        const html = `<div class="datapad"><div class="pad-title">צללי זווית — תצוגת כיפה</div>
          <span dir="ltr" style="display:inline-block;">P: ▲ •<br>Y: • ◆ ◇<br>R: ○</span><br>
          <span style="opacity:0.7">— הניווט החשבוני של התחנה עצמה, מוקרן בגליפים של תחזוקה משום שקושחת תצוגת הצוות הייתה "ברשימת התיקונים".</span></div>`;
        game.journal.add('note_ghosts', { title: 'צללי זווית (תצפית)', category: 'note', html });
        game.dialog({ title: 'הצללים', html });
      },
    });

    spots.push({
      id: 'card', x: 350, y: 565, w: 150, h: 120, label: 'כרטיס כיול',
      onInteract(game) {
        const html = `<div class="datapad"><div class="pad-title">כרטיס כיול גליפים</div>
          <span dir="ltr" style="display:inline-block;">▲ = 1 &nbsp; • = 2 &nbsp; ◆ = 8 &nbsp; ◇ = 4 &nbsp; ○ = 0</span><br>
          <span style="opacity:0.7">"כיול — לא לאבד שוב" — מוצמד לטלסקופ בידי מישהו שכבר איבד אותו פעם אחת לפחות.</span></div>`;
        game.journal.add('note_card', { title: 'כרטיס כיול (תצפית)', category: 'note', html });
        game.dialog({ title: 'הכרטיס', html });
      },
    });

    spots.push({
      id: 'shard5', x: 266, y: 584, w: 64, h: 66, label: 'רסיס בבית הטלסקופ',
      onInteract(game) {
        game.journal.add('shard5', { title: 'תצפית — בית הטלסקופ', category: 'sun', sun: { rays: 4, letter: 'K' } });
        game.say('רסיס זיכרון, תקוע בבית הטלסקופ: —כוכבים מבעד לכיפה, ואת מבטיחה להם שתישארי— הבטחה שמישהו קיים בדרך המוזרה ביותר האפשרית.');
      },
    });

    spots.push({
      id: 'telescope', x: 200, y: 490, w: 240, h: 110, label: 'הטלסקופ',
      onInteract(game) {
        game.say('מבעד לעינית: ספינת החילוץ, שבב אור סבלני השומר על מרחק. היא לא תתקרב יותר. שדה שברים, כנראה. או פקודות. כך או כך — את מגיעה אליה, לא היא אלייך.');
      },
    });

    spots.push({
      id: 'attitude', x: ATT.x - 6, y: ATT.y - 6, w: ATT.w + 12, h: ATT.h + 12, label: level ? 'בקרת זווית (מאוזנת)' : 'בקרת זווית',
      onInteract(game) {
        if (level) { game.say('PITCH 12, YAW 284, ROLL 0. האופק יושב איפה שאופקים אמורים לשבת. האוזן הפנימית שלך מושכת את תלונתה.'); return; }
        openAttitudePuzzle(game);
      },
    });

    spots.push({
      id: 'comms', x: COM.x - 6, y: COM.y - 6, w: COM.w + 12, h: COM.h + 12, label: 'מסוף תקשורת',
      onInteract(game) {
        if (!level) { game.say('אין אות — האנטנה מסתחררת, אומר לוח התקשורת, בסבלנות עייפה של מכונה שאמרה את זה פעמים רבות מדי לחדר ריק.'); return; }
        const html = `<div class="datapad"><div class="pad-title">תקשורת — יומן גל נושא</div>
          זוהה גל נושא: RV-7 "TERN"<br>
          מצב: ממתינה בטווח בטוח (שדה שברים)<br>
          וקטור יחסי: <strong dir="ltr">AZ 117 · EL 43</strong><br>
          הודעה (חוזרת): "סטארפול, אנו רואים אתכם. חלון השידור פתוח. אנו מאזינים."</div>
          <p style="margin-top:10px; color:var(--text-dim); font-style:italic;">אנו מאזינים.
          לא "שגרו תאי מילוט כשאתם מוכנים". מאזינים. כאילו הם מצפים לשידור, לא לנוסע.
          את מתעדת את הווקטור: AZ 117, EL 43.</p>`;
        game.journal.add('note_vector', { title: 'וקטור המתנה RV-7 — AZ 117 / EL 43', category: 'note', html });
        game.dialog({ title: 'גל הנושא', html });
      },
    });

    spots.push({
      id: 'exit', x: 1436, y: 580, w: 164, h: 210, label: 'פתח ירידה למטה',
      onInteract(game) {
        if (!level) { game.say('פתח הירידה מסרב להיפתח כל עוד הסיפון מדווח על זווית לא בטוחה. מכונות הן כאלה פדנטיות כשאת ממהרת.'); return; }
        if (!game.journal.has('note_vector')) { game.say('גאס מטה את ראשו לכיוון מסוף התקשורת. "יומן גל הנושא. קראי אותו, תעדי אותו. במקום שאליו אנחנו הולכות, תרצי שהווקטור הזה יהיה רשום."'); return; }
        if (!game.journal.has('shard5')) { game.say('"רסיס בבית הטלסקופ," אומר גאס. "רביעי מתוך שישה. שמעתי שלאיסוף דברים יש השפעה מרגיעה."'); return; }
        game.say('במורד המדרגות, אל הזמזום העמוק של הכור — החלק היחיד של תחנת סטארפול שמעולם לא הפסיק לעבוד.');
        game.completeRoom({ delay: 700 });
      },
    });

    return spots;
  },

  hints: [
    { text: 'צללי הכיפה הם מספרים במסכות, ויוצרת המסכות השאירה את המפתח צמוד לטלסקופ.', cost: 60 },
    { text: 'תרגמי גליף אחר גליף: משולש-נקודה הם 12. עשי אותו הדבר עבור yaw ו-roll, ואז הזיני את שלושתם לבקרת הזווית.', cost: 120 },
    { text: 'Pitch 12, yaw 284, roll 0.', cost: 240 },
  ],
};

function openAttitudePuzzle(game) {
  const vals = {
    pitch: game.getFlag('obs_pitch') ?? 0,
    yaw: game.getFlag('obs_yaw') ?? 47,
    roll: game.getFlag('obs_roll') ?? 313,
  };
  const MAX = { pitch: 90, yaw: 360, roll: 360 };

  game.openPuzzle({
    id: 'obs_attitude',
    title: 'בקרת זווית',
    wide: true,
    render(body, api) {
      function draw() {
        body.innerHTML = `
          <div class="puzzle-hero" style="background-image:url(art/pz-thrusters.webp)"></div>
        <p class="puzzle-desc">שלושה צירים, שלושה בנקי מנועי דחף, תחנה מתגלגלת אחת. צללי הכיפה יודעים את הזווית הנכונה — הם משדרים אותה בגליפי תחזוקה כל הזמן.</p>
          <div class="puzzle-row" dir="ltr" style="gap:30px;">
            ${['pitch', 'yaw', 'roll'].map(axis => `
              <div style="text-align:center;">
                <div class="lever-label" style="margin-bottom:6px;">${axis.toUpperCase()}</div>
                <div class="dial-face" style="width:84px; margin:0 auto;" data-face="${axis}">${vals[axis]}</div>
                <div class="puzzle-row" style="gap:6px; margin-top:8px;">
                  <button class="dial-btn" data-axis="${axis}" data-d="-10">−10</button>
                  <button class="dial-btn" data-axis="${axis}" data-d="-1">−1</button>
                  <button class="dial-btn" data-axis="${axis}" data-d="1">+1</button>
                  <button class="dial-btn" data-axis="${axis}" data-d="10">+10</button>
                </div>
              </div>`).join('')}
          </div>
          <div class="puzzle-row" style="margin-top:16px;">
            <button class="btn btn-primary" id="obs-fire">הפעילי מנועי דחף</button>
          </div>
          <div class="puzzle-feedback"></div>`;

        body.querySelectorAll('[data-axis]').forEach(b => b.addEventListener('click', () => {
          const axis = b.dataset.axis;
          const max = MAX[axis];
          vals[axis] = ((vals[axis] + Number(b.dataset.d)) % max + max) % max;
          game.setFlag(`obs_${axis}`, vals[axis]);
          const face = body.querySelector(`[data-face="${axis}"]`);
          face.textContent = vals[axis];
          face.classList.remove('tick'); void face.offsetWidth; face.classList.add('tick');
          game.playSfx('click');
        }));

        body.querySelector('#obs-fire').addEventListener('click', () => {
          if (vals.pitch === TARGET.pitch && vals.yaw === TARGET.yaw && vals.roll === TARGET.roll) {
            game.setFlag('obs_leveled');
            game.playSfx('stone');
            api.solved({ message: 'מנועי הדחף משתעלים לפי הסדר וכל הסיפון מתיישר בעדינות, והכוכבים מתמקמים במקומם כמו תצלום מטושטש שנסלח לו. מסוף התקשורת נדלק באמצע משפט: זוהה גל נושא.' });
            game.refreshScene();
          } else {
            api.fail('התחנה מיטלטלת, מתלוננת, ושוקעת חזרה לנטייה השגויה שלה. לא הזווית הזאת.');
          }
        });
      }
      draw();
    },
  });
}
