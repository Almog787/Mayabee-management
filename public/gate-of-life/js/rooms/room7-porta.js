// תא 7 — שער החיים (Porta Sanavivaria). הסיום.
// שלב 1 (הדרך): סמרטוט משומן על הציר התקוע, דולברה על תושבת הבריח,
// דולברה על הקשת החצי-חסומה בלבנים -> הגומחה של פליקס (רודיס + לוח אחרון).
// שלב 2 (הסדר): פליקס חיבר את שער החיים למנגנון אל-כשל — הוא נפתח
// רק כשהיום מסודר בסדר הרציף האמיתי שלו. שישה בריחים משולבים,
// כל אחד מתפקידי המשחקים; יש להשליך אותם בסדר הכרונולוגי הנכון
// מן השחר ועד השקיעה:
//   POMPA -> VENATIO -> MERIDIES -> PROBATIO -> MVNVS -> MISSIO

import { registerItems } from '../../../shared/js/items.js';
import { kitDefs, shadow } from '../../../shared/js/scenekit.js';

registerItems({
  rudis: {
    name: 'הרודיס של פליקס',
    description: 'חרב עץ, גמורה ומאוזנת שמעולם לא הוענקה. החירות שאדם חורט לעצמו כשהפנקס אומר לא.',
    icon: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 40 L34 14" stroke="#b8893a" stroke-width="6" stroke-linecap="round"/>
      <path d="M34 14 L38 10" stroke="#d1a53f" stroke-width="6" stroke-linecap="round"/>
      <path d="M14 30 L22 38" stroke="#6b4f2c" stroke-width="5" stroke-linecap="round"/>
      <circle cx="11" cy="41" r="4" fill="#6b4f2c"/>
    </svg>`,
  },
});

const MARCHERS = ['spear-man', 'net-man', 'egg-helm', 'fish-crest', 'griffin-crest', 'palm-bearer'];

const EVENTS = [
  { id: 'pompa',    name: 'POMPA',    gloss: 'התהלוכה' },
  { id: 'venatio',  name: 'VENATIO',  gloss: 'ציד החיות' },
  { id: 'meridies', name: 'MERIDIES', gloss: 'הוצאות להורג בצהריים' },
  { id: 'probatio', name: 'PROBATIO', gloss: 'בחינת כלי הנשק' },
  { id: 'munus',    name: 'MVNVS',    gloss: 'קרבות הזוגות' },
  { id: 'missio',   name: 'MISSIO',   gloss: 'החנינה' },
];
const TRAY_ORDER = ['munus', 'pompa', 'missio', 'venatio', 'probatio', 'meridies'];
const SOLUTION = ['pompa', 'venatio', 'meridies', 'probatio', 'munus', 'missio'];

const GATE_T = { x: -325, y: 15, k: 0.9 };
const ARCH_T = { x: 1080, y: 149, k: 0.68 };
const PROG = { x: 1160, y: 456, k: 0.72 };
const CLEP_DX = -230;
const NOTE_DX = 120, NOTE_DY = -40;
const gx = (x) => GATE_T.k * x + GATE_T.x, gy = (y) => GATE_T.k * y + GATE_T.y;
const ax = (x) => ARCH_T.k * x + ARCH_T.x, ay = (y) => ARCH_T.k * y + ARCH_T.y;

export default {
  id: 'porta',
  solution: ['POMPA', 'VENATIO', 'MERIDIES', 'PROBATIO', 'MVNVS', 'MISSIO'],
  lintStates: [
    { label: 'דרך פתוחה', flags: { porta_hingeOiled: true, porta_barPried: true, porta_archOpen: true } },
    { label: 'סדר הוצב', flags: { porta_hingeOiled: true, porta_barPried: true, porta_archOpen: true, porta_ordoSet: true } },
  ],
  title: 'שער החיים (Porta Sanavivaria)',
  intro: 'המסדרון שמאחורי הקיר המערבי רץ ישר אל זוג דלתות אלון וברזל הגבוהות משלושה גברים, חסומות בלבנים ונשכחות מאז השריפה, כשניצוצות אור יום עומדים בכל סדק ושאגת הקהל חודרת מבעד לאבן כמזג אוויר — שער החיים הישן, הדלת הנפתחת עבור הניצולים, ודרכו של פליקס מסתיימת בו.',

  scene(state) {
    const hinge = !!state.flags.porta_hingeOiled;
    const bar = !!state.flags.porta_barPried;
    const arch = !!state.flags.porta_archOpen;
    const ordo = !!state.flags.porta_ordoSet;
    const rudisTaken = !!state.flags.porta_rudisTaken;

    return `
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>
        ${kitDefs()}
        <linearGradient id="gd_por_wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#241d15"/>
          <stop offset="1" stop-color="#332a1e"/>
        </linearGradient>
        <linearGradient id="gd_por_floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#2b2216"/>
          <stop offset="1" stop-color="#14100a"/>
        </linearGradient>
        <linearGradient id="gd_por_gate" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#4a3820"/>
          <stop offset="1" stop-color="#332413"/>
        </linearGradient>
        <radialGradient id="gd_por_day" cx="0.5" cy="0.5" r="0.7">
          <stop offset="0" stop-color="rgba(255,244,214,0.95)"/>
          <stop offset="1" stop-color="rgba(255,244,214,0)"/>
        </radialGradient>
        <radialGradient id="gd_por_torch" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stop-color="rgba(255,169,77,0.5)"/>
          <stop offset="1" stop-color="rgba(255,169,77,0)"/>
        </radialGradient>
        <radialGradient id="gd_por_lamp" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stop-color="rgba(255,190,90,0.6)"/>
          <stop offset="1" stop-color="rgba(255,190,90,0)"/>
        </radialGradient>
      </defs>

      <foreignObject x="0" y="0" width="1600" height="900"><video xmlns="http://www.w3.org/1999/xhtml" autoplay loop muted playsinline poster="art/porta.webp" style="width:100%;height:100%;object-fit:cover;display:block;"><source src="art/porta.mp4" type="video/mp4"/></video></foreignObject>

      ${[[250, 183], [467, 400], [1133, 400], [1333, 250]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="56" ry="48" fill="url(#gd_por_torch)" class="glow"/>`).join('')}

      <!-- הפרוגרמה (תוכניית המשחקים) -->
      <g data-mount="inset" transform="translate(${PROG.x} ${PROG.y}) scale(${PROG.k}) translate(-96 -286)">
        <rect x="96" y="286" width="232" height="180" rx="6" fill="#3a3126" stroke="#5a4426" stroke-width="4"/>
        <rect x="106" y="296" width="212" height="160" rx="3" fill="#241c12"/>
        <text x="212" y="319" text-anchor="middle" font-size="16" letter-spacing="3" fill="#c9b98f"
          font-family="Palatino Linotype, Georgia, serif">PROGRAMMA</text>
        ${[334, 352, 370, 388, 406, 424, 442].map((y, i) =>
          `<line x1="118" y1="${y}" x2="${306 - (i % 3) * 34}" y2="${y}" stroke="#6b5a3a" stroke-width="3" opacity="${i % 4 === 0 ? 0.35 : 0.7}"/>`).join('')}
      </g>

      <!-- שעון המים -->
      <g data-mount="floor" transform="translate(${CLEP_DX} 0)">
        ${shadow(673, 750, 76, 9)}
        <rect x="612" y="556" width="122" height="192" rx="10" fill="#2b2318" stroke="#453a2e" stroke-width="4"/>
        <rect x="640" y="576" width="66" height="150" rx="6" fill="#0f0c08" stroke="#3a3126" stroke-width="3"/>
        <rect x="640" y="656" width="66" height="70" rx="0" fill="#2f5c6b" opacity="0.7"/>
        <rect x="640" y="654" width="66" height="6" fill="#7fb4c4" opacity="0.6"/>
        ${[588, 610, 632, 654, 676, 698, 720].map((y, i) =>
          `<line x1="708" y1="${y}" x2="722" y2="${y}" stroke="#c9b98f" stroke-width="${i === 3 ? 3 : 1.6}"/>`).join('')}
        <text x="673" y="744" text-anchor="middle" font-size="11" letter-spacing="2" fill="#c9b98f"
          font-family="Palatino Linotype, Georgia, serif">HORAE</text>
      </g>

      <!-- פתקה של פליקס על סדר היום -->
      <g data-mount="nails" transform="translate(${NOTE_DX} ${NOTE_DY}) rotate(-4 958 620)">
        ${[[896, 574], [1022, 574]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="#2a2620"/>`).join('')}
        <rect x="884" y="562" width="150" height="118" rx="6" fill="#6b4f2c" stroke="#3a2b18" stroke-width="4"/>
        <rect x="893" y="571" width="132" height="100" rx="3" fill="#1d1812"/>
        <text x="959" y="592" text-anchor="middle" font-size="11.5" letter-spacing="2" fill="#a8946c"
          font-family="Palatino Linotype, Georgia, serif">— F.</text>
        ${[610, 628, 646].map((y, i) =>
          `<line x1="906" y1="${y}" x2="${1010 - i * 16}" y2="${y}" stroke="#8a7f6a" stroke-width="2.4" opacity="0.7"/>`).join('')}
      </g>

      <!-- השער הגדול -->
      <g data-mount="bolts" transform="translate(${GATE_T.x} ${GATE_T.y}) scale(${GATE_T.k})">
        <ellipse cx="1255" cy="450" rx="330" ry="380" fill="url(#gd_por_day)" opacity="0.12"/>
        ${bar
          ? `<rect x="1010" y="360" width="34" height="330" rx="8" fill="#5c4a2e" stroke="#241c12" stroke-width="4" transform="rotate(-8 1027 690)"/>`
          : `<rect x="1030" y="430" width="450" height="36" rx="8" fill="#5c4a2e" stroke="#241c12" stroke-width="4"/>
             <rect x="1006" y="418" width="44" height="60" rx="6" fill="#453a2e"/>`}
        <g>
          <rect x="1028" y="250" width="34" height="70" rx="6" fill="${hinge ? '#b8893a' : '#5c4a2e'}"/>
          ${hinge ? `<circle cx="1045" cy="285" r="7" fill="#e8c85a" class="glow"/>` : `<path d="M1032 320 q6 22 -2 40" stroke="#8e2f35" stroke-width="4" fill="none" opacity="0.8"/>`}
        </g>
        <!-- סוללת ששת הבריחים -->
        <g>
          <rect x="1150" y="496" width="212" height="196" rx="10" fill="#2b2015" stroke="#171209" stroke-width="5"/>
          <text x="1256" y="522" text-anchor="middle" direction="rtl" font-size="13" fill="#c9b98f"
            font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">סדר העורך (ORDO)</text>
          ${[0, 1, 2, 3, 4, 5].map(i => {
            const y = 534 + i * 25;
            const seatX = ordo ? 1300 : 1220;
            return `
            <g>
              <rect x="1168" y="${y}" width="176" height="15" rx="4" fill="#171209"/>
              <rect x="${seatX}" y="${y - 1}" width="42" height="17" rx="4"
                fill="${ordo ? '#d1a53f' : '#5c4a2e'}" stroke="#241c12" stroke-width="2"
                ${ordo ? 'class="glow"' : ''}/>
            </g>`;
          }).join('')}
          ${ordo
            ? `<text x="1256" y="686" text-anchor="middle" direction="rtl" font-size="13" fill="#e8cf96" class="flicker"
                 font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">היום עומד בסדר · MISSIO</text>`
            : `<text x="1256" y="686" text-anchor="middle" direction="rtl" font-size="13" fill="#8a7f6a"
                 font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">היום אינו מסודר</text>`}
        </g>
        <!-- אפריז התהלוכה מלמעלה -->
        <g>
          <rect x="1060" y="60" width="390" height="80" rx="6" fill="#453a2e" stroke="#241c12" stroke-width="4"/>
          ${MARCHERS.map((m, i) => {
            const x = 1092 + i * 62;
            return `
            <g stroke="#cfc6b4" stroke-width="3" fill="none">
              <circle cx="${x}" cy="92" r="9" fill="#8a7f6a" stroke="none"/>
              <path d="M${x} 101 v18 M${x - 7} 108 h14"/>
              ${i === 0 ? `<path d="M${x + 10} 76 l8 -14 M${x + 16} 64 l4 6"/>` : ''}
              ${i === 1 ? `<path d="M${x + 8} 84 q8 6 2 16 M${x + 6} 88 h10 M${x + 8} 94 h8"/>` : ''}
              ${i === 2 ? `<path d="M${x - 8} 84 a9 9 0 0 1 16 0"/>` : ''}
              ${i === 3 ? `<path d="M${x - 8} 78 q8 -10 16 0"/>` : ''}
              ${i === 4 ? `<path d="M${x - 4} 76 q4 -10 12 -6 l-4 6"/>` : ''}
              ${i === 5 ? `<path d="M${x + 10} 74 v14 M${x + 10} 76 q-6 -6 -10 -2 M${x + 10} 76 q6 -6 10 -2"/>` : ''}
            </g>`;
          }).join('')}
          <text x="1255" y="156" text-anchor="middle" direction="rtl" font-size="13" fill="#c9b98f"
            font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">התהלוכה פותחת את היום</text>
        </g>
      </g>

      <!-- הקשת החצי-חסומה בלבנים / גומחת פליקס -->
      <g data-mount="inset" transform="translate(${ARCH_T.x} ${ARCH_T.y}) scale(${ARCH_T.k})">
        <path d="M360 760 L360 400 Q460 340 560 400 L560 760 Z" fill="#171209" stroke="#453a2e" stroke-width="7"/>
        ${arch
          ? `<ellipse cx="460" cy="560" rx="80" ry="120" fill="url(#gd_por_lamp)" opacity="0.5" class="glow"/>
             <g stroke="#cfc6b4" stroke-width="4" stroke-linecap="round" opacity="0.85">
               <circle cx="440" cy="600" r="12" fill="#cfc6b4" stroke="none"/>
               <path d="M440 616 q0 40 10 60 M420 640 l40 -6 M424 664 l34 -4"/>
             </g>
             <rect x="470" y="680" width="70" height="14" rx="4" fill="#6b4f2c"/>
             ${rudisTaken ? '' : `<g class="beckon"><path d="M492 640 L530 596" stroke="#b8893a" stroke-width="7" stroke-linecap="round"/><path d="M500 620 l14 14" stroke="#6b4f2c" stroke-width="5" stroke-linecap="round"/></g>`}
             <rect x="404" y="700" width="80" height="42" rx="4" fill="#6b4f2c" transform="rotate(-6 444 721)"/>`
          : `<image href="art/por-arch.webp" x="356" y="398" width="210" height="364" preserveAspectRatio="xMidYMax meet"/>
             <text x="460" y="412" text-anchor="middle" direction="rtl" font-size="16" fill="#e8dcc0" font-style="italic"
               font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif" paint-order="stroke" stroke="#171209" stroke-width="2.5">נבנה בלבנים בחיפזון, לפני דור</text>`}
      </g>

      <!-- חרך הצצה -->
      <g data-mount="inset">
        <rect x="156" y="300" width="120" height="26" rx="10" fill="#0f0c08"/>
        <rect x="162" y="306" width="108" height="14" rx="7" fill="#e8cf96" opacity="0.75" class="flicker"/>
      </g>

      <!-- זרי פרחים נבולים -->
      <g>
        <path d="M640 800 q40 -18 90 -4 q30 10 70 -2" stroke="#7a8f4a" stroke-width="7" fill="none" opacity="0.8"/>
        <path d="M700 786 q6 -12 16 -14 M760 792 q8 -10 18 -10" stroke="#7a8f4a" stroke-width="4" fill="none"/>
        <circle cx="682" cy="796" r="4" fill="#c9a227" opacity="0.8"/>
        <circle cx="794" cy="794" r="4" fill="#c9a227" opacity="0.8"/>
      </g>

      <path d="M0 900 L0 866 Q800 904 1600 866 L1600 900 Z" fill="#0a0705"/>
    </svg>`;
  },

  hotspots(state) {
    const spots = [];
    const hinge = !!state.flags.porta_hingeOiled;
    const bar = !!state.flags.porta_barPried;
    const arch = !!state.flags.porta_archOpen;
    const ordo = !!state.flags.porta_ordoSet;

    spots.push({
      id: 'gate', x: gx(1150), y: gy(170), w: 300 * GATE_T.k, h: 300 * GATE_T.k, label: 'שער החיים',
      onInteract(game) {
        const refusals = [];
        if (!hinge) refusals.push('הציר בוכה חלודה');
        if (!bar) refusals.push('הבריח ישן בתוך התושבת שלו');
        if (!ordo) refusals.push('בריחי ה-ordo אינם מסודרים כנדרש');
        if (refusals.length) {
          game.say(`את מצמידה את שתי כפות ידייך אל האלון, מאיה. השער מסרב, בנימוס, מן הסיבות הבאות: ${refusals.join('; ')}. דלת שנבנתה בידי נגר מתווכחת כמוהו — סעיף אחר סעיף.`);
          return;
        }
        if (!state.flags.porta_rudisTaken || !game.journal.has('note_felix')) {
          game.say('גאס נעמד במלוא ארבע מאות הליברות שלו בפתח. "הגומחה קודם. שתינו נכנסנו לכאן בגלל מה שמחכה בגומחה ההיא."');
          return;
        }
        game.say('הבריח למעלה, הציר דומם, והיום מסודר בסדרו האמיתי — בריח אחר בריח, מן השחר ועד החנינה. את הודפת, ושער החיים נפתח אל אור יום לבן ואל שאגה אדירה; והעולם כולו הופך בבת אחת לריח לחם של חג ולשמונים אלף איש שאינם מביטים בך, מאיה שקד.');
        game.completeRoom({ delay: 1000 });
      },
    });

    if (!hinge) {
      spots.push({
        id: 'hinge', x: gx(1010), y: gy(236), w: 90 * GATE_T.k, h: 110 * GATE_T.k, label: 'הציר התקוע',
        onInteract(game) {
          if (game.selectedItem === 'oiled_rag') {
            game.useSelected();
            game.setFlag('porta_hingeOiled');
            game.playSfx('pour');
            game.say('את מצמידה את הסמרטוט המשומן לפין הציר ומחזיקה אותו שם, כפי שפליקס היה עושה, עד שהצמר מוסר את מלוא ליבו השומני אל החלודה. הציר שותה, שוקל, וסולח.');
            game.refreshScene();
          } else if (game.selectedItem === 'wool_rag') {
            game.say('סמרטוט יבש לבדו רק יבריק את החלודה. הוא זקוק לשמן — ולמשהו שיחזיק את השמן צמוד לפין.');
          } else if (game.selectedItem === 'oil_flask') {
            game.say('את מזליפה מעט שמן אל הפין ורואה אותו מחליק מיד מטה בלי לגעת בחלודה. צריך משהו שיחזיק את השמן במקום הפעולה. צמר, למשל. שלבי אותם בתיק שלך — החזיקי באחד, וגעי בשני.');
          } else {
            game.say('הציר בוכה חלודה בפסים אדומים ארוכים. אם תכפי עליו תנועה כשהוא יבש, כל הרחוב ישמע את הצרחה. שמן שנשאר במקומו יעשה את העבודה — שמן, ומשהו שיחזיק אותו צמוד לפין.');
          }
        },
      });
    }

    if (!bar) {
      spots.push({
        id: 'barseat', x: gx(1000), y: gy(410), w: 110 * GATE_T.k, h: 100 * GATE_T.k, label: 'הבריח בתושבתו',
        onInteract(game) {
          if (game.selectedItem === 'dolabra') {
            game.setFlag('porta_barPried');
            game.playSfx('stone');
            game.say('הדורבן של הדולברה נוגס מתחת לבריח ואת נשענת עד שמשהו עתיק ממך נכנע. הבריח הגדול חורק ומתרומם מתוך תושבתו החלודה ונעמד זקוף בצד, משוחרר מתפקידו.');
            game.refreshScene();
          } else {
            game.say('הבריח הגדול החליד לתוך תושבתו — דור שלם של לחות ריתך אותם לחיבור אחד. אצבעות לא יתווכחו איתו. דורבן חליצה — כן.');
          }
        },
      });
    }

    spots.push({
      id: 'ordo', x: gx(1150), y: gy(490), w: 212 * GATE_T.k, h: 202 * GATE_T.k, label: ordo ? 'הסדר — ערוך כהלכה' : 'בריחי הסדר של העורך',
      onInteract(game) {
        if (ordo) {
          game.say('שישה בריחים שהושלכו בסדרו האמיתי של היום — תהלוכה, חיות, חול הצהריים, בחינת הנשק, הזוגות, ו-MISSIO אחרון מכולם. מנגנון האל-כשל של פליקס מרוצה. השער מחכה לך עכשיו, ולא להפך.');
          return;
        }
        openOrdo(game);
      },
    });

    spots.push({
      id: 'programma', x: PROG.x, y: PROG.y, w: 232 * PROG.k, h: 180 * PROG.k, label: 'הפרוגרמה (תוכניית המשחקים)',
      onInteract(game) {
        const html = `<div class="wax-tablet"><div class="tab-title">הפרוגרמה — תוכניית היום</div>
          <em class="tab-carve">…כפי שהכרוז קורא את סדר המשחקים:<br><br>
          ראשונה התהלוכה (POMPA), כי האל צועד לפני הכול…<br>
          …ואין מזווגים את הזוגות עד שהברזל נבחן כחד — בחינת הנשק (PROBATIO)
          עומדת מיד לפני קרבות הזוגות…<br>
          …אחרון חביב, שער החיים, לחסד הסופי של היום (MISSIO).</em></div>`;
        game.journal.add('note_programma', { title: 'הפרוגרמה (שער החיים)', category: 'note', html });
        game.dialog({ title: 'הפרוגרמה', html });
      },
    });

    spots.push({
      id: 'clepsydra', x: 612 + CLEP_DX, y: 556, w: 122, h: 192, label: 'שעון המים',
      onInteract(game) {
        const html = `<div class="wax-tablet"><div class="tab-title">הקלפסידרה — סימוני השעות</div>
          <em class="tab-carve">שעות הבוקר הראשונות, בקרירות השחר: החיות משוחררות לציד.<br><br>
          השעה השישית, כשהיציעים מתרוקנים ללחם: הנידונים מובאים אל חול הצהריים.<br><br>
          אחר כך, כשהצללים נוטים מזרחה: הזוגות משובצים לקרבות.</em></div>`;
        game.journal.add('note_clepsydra', { title: 'שעות שעון המים (שער החיים)', category: 'note', html });
        game.dialog({ title: 'שעון המים', html });
      },
    });

    spots.push({
      id: 'ordonote', x: 884 + NOTE_DX, y: 560 + NOTE_DY, w: 150, h: 120, label: 'פתקת הסדר של פליקס',
      onInteract(game) {
        const html = `<div class="wax-tablet"><div class="tab-title">פתקת העבודה של פליקס, ממוסמרת לעמוד</div>
          <em class="tab-carve">השער נפתח בסדר היום או לא נפתח כלל — בניתי אותו כך כדי
          שאף שוטה לא יקפיץ את דלת החיים לפני שעתה.<br><br>
          החיות לפני הלחם. הלחם לפני הלהבים. סדרי אותם נכונה והיא משתחררת ברכות. — פ'.</em></div>`;
        game.journal.add('note_ordo', { title: 'פתקת הסדר של פליקס (שער החיים)', category: 'note', html });
        game.dialog({ title: 'פתקת הסדר של פליקס', html });
      },
    });

    spots.push({
      id: 'frieze', x: gx(1050), y: gy(50), w: 410 * GATE_T.k, h: 110 * GATE_T.k, label: 'אפריז התהלוכה',
      onInteract(game) {
        const html = `<p>חרוט מעל סוללת ה-ordo, תהלוכה — ה-pompa, הצועדים הפותחים כל יום משחקים, משמאל לימין:</p>
          <span class="stone-cut">איש החנית &middot; איש הרשת &middot; קסדת הביצה<br>
          &middot; כרבולת הדג &middot; כרבולת הגריפין &middot; נושא כף התמר</span>
          <p>ומתחת, באותיות של נגר ולא של סתת:</p>
          <span class="stone-cut">התהלוכה פותחת את היום.</span>`;
        game.journal.add('note_frieze', { title: 'אפריז התהלוכה (שער החיים)', category: 'note', html });
        game.dialog({ title: 'האפריז', html });
      },
    });

    if (!arch) {
      spots.push({
        id: 'arch', x: ax(350), y: ay(390), w: 220 * ARCH_T.k, h: 370 * ARCH_T.k, label: 'הקשת החסומה למחצה בלבנים',
        onInteract(game) {
          if (game.selectedItem === 'dolabra') {
            game.setFlag('porta_archOpen');
            game.playSfx('stone');
            game.say('הלבנים הונחו בחיפזון בידי אדם שעבד לבדו, והדולברה מפרקת אותן באותה הדרך — נדבך רופף אחר נדבך — עד שחשיכת פיח של מנורה נפתחת מאחוריהן, וגאס משמיע צליל שטרם שמעת מפיו.');
            game.refreshScene();
          } else {
            game.say('קשת שנאטמה בלבנים בחיפזון, לפני דור — הטיט מרוח ברשלנות, והבנייה היא מלאכה של נגר, לא של בנאי. הדולברה נוצרה בדיוק לוויכוח כזה. גאס נעמד דום לגמרי לצידך.');
          }
        },
      });
    } else {
      spots.push({
        id: 'alcove', x: ax(350), y: ay(390), w: 220 * ARCH_T.k, h: 370 * ARCH_T.k, label: 'הגומחה של פליקס',
        onInteract(game) {
          const html = `<div class="wax-tablet"><div class="tab-title">הלוח האחרון של פליקס</div>
            <em class="tab-carve">יכולתי ללכת בספטמבר. האריה לא יכול היה —
            הם כובלים אותו למעלה כל העונה, ודלת אינה מועילה לחבר שנמצא
            בצד השגוי שלה. אז אני חורף כאן.<br><br>
            אם הקדחת ניצחה ואת קוראת זאת: המנעול הוא שלי, הסדר הוא
            של היום עצמו — מן השחר ועד החנינה — והבריח האחרון הוא המילה
            שהקהל צועק כשחיים ניצלים. קחי את חרבי — הרווחתי אותה, גם אם
            אף לניסטה לא חתם עליה. וקחי את האריה.<br><br>
            הוא עונה לשם גאס.</em></div>`;
          game.journal.add('note_felix', { title: 'הלוח האחרון של פליקס (הגומחה)', category: 'note', html });
          if (!game.getFlag('porta_rudisTaken')) {
            game.setFlag('porta_rudisTaken');
            game.addItem('rudis', { from: { x: ax(510), y: ay(620) }, silent: true });
            game.say('עצמות בסינר נגרים, כלים מקופלים לצידן כפי שאדם מסודר מניח אותם בסוף משמרת. לרוחב ברכיו, רודיס גמור — מגולף, מאוזן, שמעולם לא הוענק. את לוקחת את החרב ואת מילות הלוח איתה. מאחורייך, גאס שוכב לצד העצמות והופך, לרגע אחד, פשוט לחיה.');
          }
          game.dialog({ title: 'הגומחה', html });
          game.refreshScene();
        },
      });
    }

    spots.push({
      id: 'slit', x: 146, y: 290, w: 140, h: 60, label: 'חרך ההצצה',
      onInteract(game) {
        game.say('מבעד לחרך: חול, שמש, והמופע בעיצומה של שאגה — ציד חיות, לפי הצלליות, הקהל עולה ויורד כחיה אחת נושמת. עדיין בוקר, אם כן; החיות רצות. זה החדר שאינך מתה בו היום, מאיה.');
      },
    });

    spots.push({
      id: 'garlands', x: 620, y: 760, w: 260, h: 80, label: 'זרי ניצחון נבולים',
      onInteract(game) {
        game.say('עלי דפנה וכפות תמר, יבשים כנייר, שנישאו ברוח מתחת לשער מניצחונות עבר — הושלכו אל החיים בדרכם החוצה. כף התמר היא אות הניצחון, נישאת אחרונה במצעד ואחרונה מבעד לשער. פליקס חרט אחת כזו על טסרה, פעם, עבור חבר שלא יכול היה לשאת אותה.');
      },
    });

    return spots;
  },

  hintContext(state) {
    const way = state.flags.porta_hingeOiled && state.flags.porta_barPried && state.flags.porta_archOpen;
    if (!way) return 'way';
    if (!state.flags.porta_ordoSet) return 'ordo';
    return 'felix';
  },

  hints(state) {
    const ctx = this.hintContext(state);
    if (ctx === 'ordo') {
      return [
        { text: 'שישה בריחים, ששת התפקידים של יום משחקים. פליקס חיבר את השער כך שייפתח רק כשהיום מסודר בסדרו הרציף האמיתי — השליכי אותם לפי סדר היום עצמו, משחר עד שקיעה.', cost: 60 },
        { text: 'קראי את הפרוגרמה, את שעון המים ואת הפתקה של פליקס. המצעד פותח את היום; החיות רצות בבוקר; בשעה השישית הנידונים מתים; הזוגות נלחמים אחר הצהריים — אך לעולם לא לפני שהנשק נבחן; ושער החיים הוא החסד האחרון של היום.', cost: 120 },
        { text: 'תהלוכה, ציד חיות, הוצאות להורג בצהריים, בחינת נשק, הזוגות, החנינה — POMPA, VENATIO, MERIDIES, PROBATIO, MVNVS, MISSIO.', cost: 240 },
      ];
    }
    if (ctx === 'felix') {
      return [
        { text: 'הגומחה היא הסיבה שהשער הזה קיים. גאס לא יעזוב בלי מה שמוחזק בה.', cost: 60 },
        { text: 'קראי את הלוח של פליקס. קחי את החרב שהוא הרוויח.', cost: 120 },
        { text: 'קחי את הרודיס (rudis) מן הגומחה, ואז פתחי את השער — הסדר כבר קבוע.', cost: 240 },
      ];
    }
    return [
      { text: 'שלושה סירובים: ציר שמבקש שמן שנשאר במקומו, בריח שהחליד לתושבתו, ולבנים שהונחו בחיפזון לפני דור. התיק שלך עונה לשלושתם.', cost: 60 },
      { text: 'הספיגי את הסמרטוט בשמן המקודש — החזיקי אחד וגעי בשני, בתוך התיק. הדולברה נועדה לבריח וללבנים.', cost: 120 },
      { text: 'סמרטוט משומן על הציר, דולברה על הבריח, דולברה על הקשת. ואז קראי מה מחזיקה הגומחה.', cost: 240 },
    ];
  },
};

function openOrdo(game) {
  let order = [];

  game.openPuzzle({
    id: 'porta_ordo',
    title: 'סדר העורך (ORDO)',
    wide: true,
    render(body, api) {
      body.innerHTML = `
        <div class="puzzle-hero" style="background-image:url(art/pz-porta.webp)"></div>
        <p class="puzzle-desc">שישה בריחי ברזל, כל אחד מוטבע בתפקיד של המשחקים.
        פליקס חיבר את שער החיים למנגנון אל-כשל: הוא נפתח רק כשהיום מסודר
        ב<em>סדר הרציף האמיתי שלו</em>, משחר עד שקיעה. השליכי את הבריחים לתוך ששת המקומות
        בסדר זה. הפרוגרמה, שעון המים והפתקה של פליקס נמצאים על הקירות — קראי אותם;
        כל סדר שגוי מקפיץ את כל הסוללה.</p>
        <div class="ordo-slots" id="ordo-slots" dir="ltr"></div>
        <div class="ordo-tray" id="ordo-tray" dir="ltr"></div>
        <div class="puzzle-row"><button class="btn btn-primary" id="ordo-try">השליכי את הסוללה</button></div>
        <div class="puzzle-feedback"></div>`;

      const slotsEl = body.querySelector('#ordo-slots');
      const trayEl = body.querySelector('#ordo-tray');
      const ev = (id) => EVENTS.find(e => e.id === id);

      function draw() {
        slotsEl.innerHTML = '';
        for (let i = 0; i < 6; i++) {
          const id = order[i];
          const slot = document.createElement('div');
          slot.className = 'ordo-slot' + (id ? ' filled' : '');
          if (id) {
            const e = ev(id);
            slot.innerHTML = `<span class="ord">${i + 1}</span>
              <span class="ordo-name">${e.name}</span><span class="ordo-gloss" dir="rtl">${e.gloss}</span>`;
            slot.title = 'משכי בריח זה לאחור';
            slot.addEventListener('click', () => {
              order.splice(i, 1);
              game.playSfx('click');
              draw();
            });
          } else {
            slot.innerHTML = `<span class="ord">${i + 1}</span><span class="ordo-gloss">—</span>`;
          }
          slotsEl.appendChild(slot);
        }
        trayEl.innerHTML = '';
        for (const id of TRAY_ORDER) {
          if (order.includes(id)) continue;
          const e = ev(id);
          const chip = document.createElement('button');
          chip.className = 'ordo-chip';
          chip.innerHTML = `<span class="ordo-name">${e.name}</span><span class="ordo-gloss" dir="rtl">${e.gloss}</span>`;
          chip.addEventListener('click', () => {
            if (order.length >= 6) return;
            order.push(id);
            game.playSfx('click');
            draw();
          });
          trayEl.appendChild(chip);
        }
      }
      draw();

      body.querySelector('#ordo-try').addEventListener('click', () => {
        if (order.length < 6) {
          api.setFeedback('שישה מושבים, שישה בריחים. הסוללה אינה מלאה — המנגנון אפילו לא ינסה.', 'bad');
          return;
        }
        const correct = order.every((id, i) => id === SOLUTION[i]);
        if (correct) {
          game.setFlag('porta_ordoSet');
          game.playSfx('unlock');
          api.solved({ message: 'בריח אחר בריח, היום נופל לתוך סדרו האמיתי — התהלוכה, חיות הבוקר, חול הצהריים, בחינת הכלים, הזוגות של אחר הצהריים — והבריח השישי, MISSIO, מתיישב במקומו בצליל של פסק דין. כל הסוללה משתחררת בבת אחת. שער החיים מחכה לך עכשיו.' });
          game.refreshScene();
        } else {
          order = [];
          draw();
          api.fail('הסוללה נתקעת וקופצת לאחור, כל הבריחים בבת אחת — היום אינו מסודר כהלכה, והשער של פליקס לא ימהר מעבר לשעותיו. קראי את הקירות שוב.');
        }
      });
    },
  });
}
