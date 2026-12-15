// משפט 1 — אולם הבולען (The Sinkhole Nave). היכרות: קריאת עקבות כולל ראיה מהיעדר.
// שלוש תושבות בשער השורשים, ליד כל אחת עקבה שהבוץ שימר; כל תושבת מדפדפת בין
// חמישה סמלי שבטים (JAGUAR, TAPIR, HARPY, BOA, MONKEY). דף המדריך הוא המפתח.
// שמאל = ארבע אצבעות ללא ציפורניים = יגואר; אמצע = שלוש אצבעות עגולות = טפיר;
// ימין = פס גרירה חלק ללא טביעת רגל = בואה (ראיה מן ההיעדר).
// מניב: machete, survey_map. אסימון 1 (BOA, "N") במשקוף השער.

import { registerItems } from '../../../shared/js/items.js';
import { kitDefs, shadow } from '../../../shared/js/scenekit.js';

registerItems({
  machete: {
    name: 'מאצ׳טה עם ידית עצם',
    description: 'להב עבודה עם ידית מעצם מצהיבה, משופשפת לצורה של כף יד שאינה שלך. או שנפלה איתך לתוך הבולען, או שתמיד הייתה כאן. את מעדיפה לא להכריע בשאלה הזאת.',
    icon: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
      <path d="M10 40 L18 32 L40 8 Q43 6 43 10 L24 34 L16 42 Z" fill="#c9d2b0" stroke="#3a4632" stroke-width="1.6"/>
      <path d="M18 32 L38 11" stroke="#eef4da" stroke-width="1.4" opacity="0.7"/>
      <rect x="7" y="37" width="11" height="7" rx="3" transform="rotate(-45 12 40)" fill="#e4dcc0" stroke="#8a7a52" stroke-width="1.4"/>
      <circle cx="9" cy="43" r="1.4" fill="#8a7a52"/>
    </svg>`,
  },
  survey_map: {
    name: 'מפת הסקר שלך',
    description: 'שלושה ימים מהעבודה הטובה ביותר שלך: רביע תשע, עיקול הנהר, צלקת האבן, עץ הקפוק הגדול מוקף בעיגול אדום. שווה כסף טוב לזיכיון הכריתה. שווה הרבה יותר, כך את מתחילה לחשוד, אם לעולם לא תוגש.',
    icon: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
      <rect x="8" y="9" width="32" height="30" rx="2" fill="#e4f0d0" stroke="#9fb37e" stroke-width="1.6"/>
      <path d="M12 12 L12 36 M20 10 L20 38 M36 12 L36 36" stroke="#c3d3a0" stroke-width="1" opacity="0.7"/>
      <path d="M11 20 Q20 15 28 22 T40 20" stroke="#6b4f37" stroke-width="1.4" fill="none"/>
      <path d="M13 30 Q22 26 30 31" stroke="#6b4f37" stroke-width="1.2" fill="none" opacity="0.8"/>
      <circle cx="30" cy="22" r="3" fill="none" stroke="#a3541f" stroke-width="1.6"/>
      <path d="M30 19 L30 25 M27 22 L33 22" stroke="#a3541f" stroke-width="1"/>
    </svg>`,
  },
});

const CLANS = ['יגואר', 'טפיר', 'הרפיה', 'בואה', 'קוף'];
const SOLUTION = [0, 1, 3];

const COMPASS = { cx: 560, cy: 812 };

export default {
  id: 'sinkhole',
  lintStates: [{ label: 'נפתר', flags: { sinkhole_gateOpen: true }, inventory: ['machete', 'survey_map'] }],
  solution: ['jaguar', 'tapir', 'boa'],
  title: 'אולם הבולען',
  intro: 'מאיה מתעוררת בתחתית העולם: בולען חנוק שרכים שהוא גם, באורח בלתי אפשרי, אולם — תווך אבן חרב ששורשים נשפכים על קירותיו כמפלים קפואים, מטבע קרוע של שמי ערב הרחק־הרחק למעלה, וטמרין זהוב קטן בצווארון קלוע שמביט בך בעניין המקצועי הכן של מי שמעיין בתיק משפטי.',

  scene(state) {
    const open = !!state.flags.sinkhole_gateOpen;
    const macheteHere = !state.flags.sinkhole_macheteTaken;
    const mapHere = !state.flags.sinkhole_mapTaken;
    const tokenHere = !(state.journal || []).some(e => e.id === 'token1');
    const socks = socketsFrom(state.flags);

    return `
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>
        ${kitDefs()}
        <linearGradient id="gd_sink_wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#0e1c12"/>
          <stop offset="0.5" stop-color="#16281a"/>
          <stop offset="1" stop-color="#223a26"/>
        </linearGradient>
        <linearGradient id="gd_sink_floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#1d301f"/>
          <stop offset="1" stop-color="#070d08"/>
        </linearGradient>
        <radialGradient id="gd_sink_sky" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stop-color="#9fd4a8"/>
          <stop offset="0.5" stop-color="rgba(159,212,168,0.35)"/>
          <stop offset="1" stop-color="rgba(159,212,168,0)"/>
        </radialGradient>
        <linearGradient id="gd_sink_beam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="rgba(159,212,168,0.28)"/>
          <stop offset="1" stop-color="rgba(159,212,168,0)"/>
        </linearGradient>
        <linearGradient id="gd_sink_gate" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#3f4a3c"/>
          <stop offset="1" stop-color="#2e3a2c"/>
        </linearGradient>
        <linearGradient id="gd_sink_mud" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#6b5535"/>
          <stop offset="1" stop-color="#4a3a22"/>
        </linearGradient>
      </defs>
      <style>
        @keyframes sink_drift_a { 0%,100% { transform: translate(0,0); } 50% { transform: translate(22px,-18px); } }
        @keyframes sink_drift_b { 0%,100% { transform: translate(0,0); } 50% { transform: translate(-26px,14px); } }
      </style>

      <foreignObject x="0" y="0" width="1600" height="900"><video xmlns="http://www.w3.org/1999/xhtml" autoplay loop muted playsinline poster="art/sinkhole.webp" style="width:100%;height:100%;object-fit:cover;display:block;"><source src="art/sinkhole.mp4" type="video/mp4"/></video></foreignObject>

      <polygon points="700,20 940,20 1100,700 580,700" fill="url(#gd_sink_beam)" class="moonbeam" opacity="0.6"/>

      <g data-mount="inset">
        <path d="M1110 186 q8 22 -2 62 M1146 182 q6 26 -2 66 M1182 188 q8 20 0 58" stroke="#1a120a" stroke-width="10" fill="none" stroke-linecap="round" opacity="0.75"/>
        <path d="M1110 186 q8 22 -2 62 M1146 182 q6 26 -2 66 M1182 188 q8 20 0 58" stroke="#b9a37a" stroke-width="3" fill="none" stroke-linecap="round" opacity="0.55"/>
      </g>

      <g stroke="#9fb37e" stroke-width="5" stroke-linecap="round" opacity="0.6">
        <path d="M250 430 L296 520 M250 430 L214 528 M250 430 L250 540"/>
        <path d="M226 470 L272 470"/>
      </g>

      <g data-mount="floor" transform="translate(340 40)">
        ${shadow(372, 794, 80, 10)}
        <path d="M300 792 Q306 748 372 748 Q438 748 444 792 L432 762 L312 762 Z" fill="url(#gd_sink_mud)" stroke="#2a1e14" stroke-width="3"/>
        <path d="M312 764 Q372 780 432 764" stroke="#2a1e14" stroke-width="2" fill="none" opacity="0.8"/>
        <path d="M330 748 Q372 726 414 748" fill="none" stroke="#4a3a22" stroke-width="4"/>
        ${mapHere
          ? `<g class="beckon"><rect x="344" y="726" width="60" height="40" rx="2" fill="#e4f0d0" stroke="#9fb37e" stroke-width="2" transform="rotate(-8 374 746)"/>
             <path d="M352 742 Q372 734 392 742" stroke="#6b4f37" stroke-width="1.4" fill="none" transform="rotate(-8 374 746)"/></g>`
          : ''}
      </g>

      <g data-mount="floor">
        ${shadow(COMPASS.cx, COMPASS.cy + 12, 32, 7)}
        <ellipse cx="${COMPASS.cx}" cy="${COMPASS.cy}" rx="28" ry="14" fill="url(#sk_brass)" stroke="#4f3b10" stroke-width="2"/>
        <ellipse cx="${COMPASS.cx}" cy="${COMPASS.cy - 2}" rx="20" ry="9" fill="#e8e2c8" stroke="#4f3b10" stroke-width="1"/>
        <path d="M${COMPASS.cx - 14} ${COMPASS.cy + 1} L${COMPASS.cx + 14} ${COMPASS.cy - 5}" stroke="#b02a2a" stroke-width="2.5" stroke-linecap="round"/>
      </g>

      ${macheteHere
        ? `<g class="beckon">
            <ellipse cx="1030" cy="806" rx="78" ry="13" fill="#0b120a" opacity="0.45"/>
            <image href="art/sink-machete.webp" x="972" y="648" width="116" height="176" preserveAspectRatio="xMidYMax meet"/>
          </g>`
        : ''}

      <g>
        ${open
          ? `<path d="M1300 700 L1300 300 Q1420 236 1560 300 L1560 700 Z" fill="#070d08" stroke="#0e1c12" stroke-width="5"/>
             <ellipse cx="1430" cy="520" rx="90" ry="150" fill="url(#gd_sink_sky)" opacity="0.4" class="glow"/>
             <text x="1430" y="356" text-anchor="middle" direction="rtl" font-size="16" fill="#9ce08a" class="flicker"
               font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">השער עומד פתוח</text>`
          : `<image href="art/sink-rootgate.webp" x="1286" y="286" width="288" height="426" preserveAspectRatio="xMidYMax meet"/>
             ${socks.map((g, i) => {
               const x = 1360 + i * 70;
               return `
               <g>
                 <rect x="${x - 26}" y="430" width="52" height="60" rx="6" fill="#241a10" stroke="#4a3626" stroke-width="2"/>
                 <g transform="translate(${x}, 460)">${socketTraceIcon(i)}</g>
                 <rect x="${x - 26}" y="500" width="52" height="30" rx="5" fill="#2e3a2c" stroke="#5aa552" stroke-width="1.5"/>
                 <text x="${x}" y="520" text-anchor="middle" direction="rtl" font-size="12" fill="#9ce08a"
                   font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">${CLANS[g]}</text>
               </g>`;
             }).join('')}`}
        ${tokenHere
          ? `<g class="beckon">
              <circle cx="1430" cy="272" r="17" fill="#6b4f37" stroke="#d1a53f" stroke-width="2.5"/>
              <path d="M1418 276 q6 -6 12 0 q6 6 12 0" fill="none" stroke="#ffe08a" stroke-width="2" stroke-linecap="round"/>
              <circle cx="1443" cy="264" r="2.4" fill="#ffe08a"/>
              <text x="1430" y="298" text-anchor="middle" font-size="12" fill="#ffe08a"
                font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">N</text>
            </g>`
          : ''}
      </g>

      <g transform="translate(256 12)">
        <g class="sway" style="transform-origin: 644px 800px;">
          <rect x="600" y="770" width="88" height="60" rx="2" fill="#e4dcc0" stroke="#b9a878" stroke-width="2" transform="rotate(6 644 800)"/>
          <path d="M612 786 h64 M612 796 h58 M612 806 h62 M612 816 h40" stroke="#9a8a5c" stroke-width="1.4" transform="rotate(6 644 800)"/>
        </g>
      </g>

      <g style="animation: sink_drift_a 10s ease-in-out infinite"><circle cx="520" cy="440" r="4" fill="#ffe08a" class="glow fast"/></g>
      <g style="animation: sink_drift_b 13s ease-in-out infinite"><circle cx="1120" cy="360" r="3.5" fill="#ffe08a" class="glow fast"/></g>
      <g style="animation: sink_drift_a 11s ease-in-out infinite; animation-delay:-4s"><circle cx="900" cy="560" r="4" fill="#ffe08a" class="glow fast"/></g>

      <ellipse cx="500" cy="852" rx="420" ry="44" fill="rgba(159,212,168,0.06)" class="fog"/>
      <ellipse cx="1200" cy="862" rx="420" ry="46" fill="rgba(159,212,168,0.05)" class="fog reverse"/>

      <path d="M0 900 L0 856 Q800 902 1600 856 L1600 900 Z" fill="#070d08"/>
    </svg>`;
  },

  hotspots(state) {
    const spots = [];
    const open = !!state.flags.sinkhole_gateOpen;

    spots.push({
      id: 'fieldguide', x: 846, y: 772, w: 120, h: 90, label: 'דף מדריך שדה קרוע',
      onInteract(game) {
        const html = `<div class="leaf-tablet"><div class="leaf-title">תלוש ממדריך השדה שלך</div>
          <em>יגואר:</em> ארבע אצבעות, <strong>ללא סימני טפרים</strong> — הטפרים מכונסים בהליכה.<br>
          <em>טפיר:</em> שלוש אצבעות רחבות ועגולות, כמו תלתן.<br>
          <em>בואה:</em> אינה משאירה טביעת רגל כלל — רק פס גרירה חלק באדמה רכה.<br>
          <em>נשר הרפיה:</em> צלב דו־אונתי של טופר, עמוק יותר מאחור.</div>
          <p style="margin-top:12px; color:var(--text-dim); font-style:italic;">כתב היד שלך,
          רטוב אך קריא. חבל שלא כתבת שם גם איך לא ליפול לתוך בולענים.</p>`;
        game.journal.add('note_fieldguide', { title: 'דף ממדריך השדה (אולם הבולען)', category: 'note', html });
        game.dialog({ title: 'דף מדריך השדה', html });
      },
    });

    if (!state.flags.sinkhole_macheteTaken) {
      spots.push({
        id: 'machete', x: 950, y: 700, w: 200, h: 140, label: 'להב בבוץ',
        onInteract(game) {
          game.setFlag('sinkhole_macheteTaken');
          game.addItem('machete', { from: { x: 1030, y: 770 } });
          game.say('מאצ׳טה עם ידית עצם, חצי קבורה בבוץ. הידית מתאימה לאחיזה שלך כאילו חיכתה לה. גאס מביט בך לוקחת אותה. "טוב מאוד. סניגורית שלא יודעת לחתוך לעניין אינה סניגורית כלל."');
          game.refreshScene();
        },
      });
    }

    if (!state.flags.sinkhole_mapTaken) {
      spots.push({
        id: 'satchel', x: 636, y: 760, w: 160, h: 100, label: 'התרמיל שנפל',
        onInteract(game) {
          game.setFlag('sinkhole_mapTaken');
          game.addItem('survey_map', { from: { x: 714, y: 786 } });
          game.journal.add('note_survey', {
            title: 'מפת הסקר שלך (אולם הבולען)', category: 'note',
            html: `<div class="leaf-tablet"><div class="leaf-title">רביע תשע — טיוטה</div>
              הסקר שלך לרביע תשע: עיקול הנהר, צלקת האבן, עץ הקפוק הגדול מוקף באדום היכן
              שבעלי הזיכיון רוצים את הכריתה הראשונה. עבודה של שלושה ימים. העמק שאינו מופיע באף
              מפה אחרת — כי, כך יתברר, אסור לשום מפה אחרת להכיר בו.</div>`,
          });
          game.say('התרמיל שלך, ובתוכו מפת הסקר — רביע תשע, הקפוק הגדול מסומן לכריתה. את תולה אותו על הכתף מתוך הרגל. אי שם למעלה, חברה מסחרית מחכה למפה הזאת. היא עומדת להתאכזב.');
          game.refreshScene();
        },
      });
    } else {
      spots.push({
        id: 'satchel_empty', x: 636, y: 760, w: 160, h: 100, label: 'התרמיל הריק שלך',
        onInteract(game) {
          game.say('מרוקן עכשיו, ספוג בוץ ומוכר. הוא נשא שרשראות מדידה ויתדות ושאיפות של אנשים אחרים על פני שלושה עמקים. זו הפעם הראשונה שהפיל אותך למקום שממנו אינו יודע לשאת אותך החוצה.');
        },
      });
    }

    spots.push({
      id: 'compass', x: COMPASS.cx - 60, y: COMPASS.cy - 50, w: 120, h: 96, label: 'המצפן שלך',
      onInteract(game) {
        game.journal.add('note_compass', {
          title: 'המצפן שלך (אולם הבולען)', category: 'note',
          html: `<div class="leaf-tablet"><div class="leaf-title">המחט</div>
            מצפן המודדים שלך. המחט לא הצביעה צפונה — לא הצביעה לשום מקום —
            <strong>מאז שהאדמה בלעה אותך.</strong> היא מסתובבת לאט וביציבות, כאילו היא מחפשת
            משהו שהקטבים אינם יכולים להציע. <em>את משכנעת את עצמך שזה הברזל שבסלע.</em></div>`,
        });
        game.say('את בודקת את המצפן מתוך רפלקס טהור. המחט שטה במעגל איטי, מצפון לשום־מקום, מאז שנפלת. ברזל בסלע, את אומרת לעצמך. את מודדת טובה ושקרנית גרועה.');
      },
    });

    spots.push({
      id: 'blazes', x: 1090, y: 160, w: 130, h: 120, label: 'סימני החתך על השפה',
      onInteract(game) {
        game.journal.add('note_blazes', {
          title: 'החתכים בשפת הבולען (אולם הבולען)', category: 'note',
          html: `<div class="leaf-tablet"><div class="leaf-title">החתכים מאתמול</div>
            סימני השביל שחרצת בעצים אתמול נראים למעלה על שפת הבולען —
            <strong>והם הגלידו לגמרי.</strong> קליפת העץ נסגרה חלקה מעל כל מכת גרזן,
            בצורה שקליפה נסגרת על פני שנים, לא שעות. <em>חתכת אותם אתמול. את בטוחה
            שחתכת אותם אתמול.</em></div>`,
        });
        game.say('גבוה על שפת הבולען את רואה את הסימנים שסימנת אתמול כדי למצוא את הדרך חזרה — והקליפה צמחה חלקה מעל כל אחד מהם, כאילו עברו עונות שלמות. היית כאן אתמול. העצים טוענים אחרת.');
      },
    });

    spots.push({
      id: 'talon', x: 200, y: 410, w: 130, h: 150, label: 'צלקת באבן',
      onInteract(game) {
        game.say('ארבע שריטות חורצות את הקיר — צלב דו־אונתי, עמוק יותר מאחור. סימן טופר, לפי מדריך השדה שלך, וגבוה מדי בשביל כל יצור שאמור להימצא מתחת לאדמה. שום דבר בשער אינו תואם לו. אבל אי שם במקום הזה, משהו כן.');
      },
    });

    spots.push({
      id: 'sky', x: 600, y: 20, w: 440, h: 90, label: 'מטבע השמיים',
      onInteract(game) {
        game.say('השמיים הם מטבע קרוע שנזרק הרחק למעלה, מתכהה לזהב החבול של בין ערביים. שמונה־עשר מטרים של שורש ואבן מפרידים בינך לבינם, ואף אחד מהם אינו מציע מאחז. הדרך החוצה אינה למעלה. הדרך החוצה, מבטיח גאס, היא עניין של עדות.');
      },
    });

    if (!open) {
      spots.push({
        id: 'gate', x: 1290, y: 300, w: 270, h: 400, label: 'שער השורשים',
        onInteract(game) { openGatePuzzle(game); },
      });
    } else {
      spots.push({
        id: 'gate_open', x: 1290, y: 300, w: 270, h: 400, label: 'השער הפתוח',
        onInteract(game) {
          if (!game.hasItem('machete')) {
            game.say('גאס נעמד באלגנטיות בינך לבין הפתח. "הלהב, סניגורית. מודדת בלי מאצ׳טה היא תיירת, והעמק שלפנינו אינו מארח תיירים."');
            return;
          }
          if (!game.hasItem('survey_map')) {
            game.say('גאס טופח בכף יד זעירה על רצועת התרמיל שלך. "המפה שלך, מאיה שקד. מודדת בלי מפה היא סתם מסיגת גבול — ובית הדין, תאמיני לי, מחבב מסיגי גבול אפילו פחות משהוא מחבב מודדים."');
            return;
          }
          if (!game.journal.has('token1')) {
            game.say('גאס מצביע בזנבו אל המשקוף, שם הדיסקית המגולפת עדיין נחה. "בית הדין טבע אסימון למשפט הזה. הוא נכנס ליומן או שאנחנו לא ממשיכים. אני לא קובע את החוקים. אני רק מצטט אותם בלי הרף."');
            return;
          }
          game.say('שער השורשים נסוג פנימה לתוך עצמו, שורש מתיר שורש, ונפתח אל הברק השחור של אולם מוצף.');
          game.completeRoom({ delay: 700 });
        },
      });
    }

    if (!(state.journal || []).some(e => e.id === 'token1')) {
      spots.push({
        id: 'token1', x: 1400, y: 250, w: 64, h: 60, label: 'דיסקית במשקוף',
        onInteract(game) {
          game.journal.add('token1', { title: 'אסימון בית הדין — משקוף השער', category: 'sun', sun: { creature: 'boa', letter: 'N' } });
          game.say('שקועה במשקוף השער: דיסקית עץ מגולפת, פני נחש בואה מפותל מעל האות N. היא משתחררת אל כף ידך בנקישה של דבר שנועד להימצא. "מוצג מספר אחת," אומר גאס בשביעות רצון. "תעקבי אחריהם, מאיה. במובן מסוים, צפוי כאן מבחן איות."');
          game.refreshScene();
        },
      });
    }

    return spots;
  },

  onEnter(game) {
    if (!game.getFlag('sinkhole_gusMet')) {
      game.setFlag('sinkhole_gusMet');
      game.say('הקוף מרכין את ראשו. "גאס. טמרין זהוב, סניגור הנאשמת — והנאשמת, מאיה שקד, היא את. לא, אל תודי לי עדיין. תודי לי באוויר הפתוח, אם נגיע אליו. יש לנו עד רדת הלילה ושבעה מבחנים, והעד הראשון שלך הוא השער הזה. קראי את הקרקע שהוא זוכר."');
    }
  },

  hints: [
    { text: 'השער שואל מי עבר לפנייך. מדריך השדה שלך עצמו נפל איתך — השווי אותו מול שלוש העקבות.', cost: 60 },
    { text: 'טפרים מכונסים וארבע אצבעות הם של החתול הגדול; שלוש אצבעות עגולות הן של הטפיר. והעקבה השלישית? שום דבר לא צעד שם. מי נע בלי רגליים?', cost: 120 },
    { text: 'משמאל לימין: יגואר (jaguar), טפיר (tapir), בואה (boa) — פס הגרירה הוא של נחש. ההרפיה והקוף כלל לא עברו בשער הזה.', cost: 240 },
  ],
};

function socketsFrom(flags) {
  const raw = flags && flags.sinkhole_sockets;
  return (typeof raw === 'string' && /^[0-4]{3}$/.test(raw))
    ? raw.split('').map(Number)
    : [0, 0, 0];
}

function socketTraceIcon(i) {
  const S = `fill="none" stroke="#9fb37e" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"`;
  if (i === 0) return `<g ${S}>
    <ellipse cx="0" cy="4" rx="9" ry="7"/>
    <circle cx="-7" cy="-8" r="3"/><circle cx="-2" cy="-11" r="3"/><circle cx="3" cy="-11" r="3"/><circle cx="8" cy="-8" r="3"/>
  </g>`;
  if (i === 1) return `<g ${S}>
    <path d="M0 8 Q-11 2 -8 -8 Q0 -3 0 6 Q0 -3 8 -8 Q11 2 0 8 Z"/>
    <path d="M-4 -6 Q0 -12 4 -6" />
  </g>`;
  return `<g ${S}><path d="M-11 10 Q-2 2 0 -4 Q2 -10 10 -12" stroke-width="3"/></g>`;
}

function openGatePuzzle(game) {
  game.openPuzzle({
    id: 'sinkhole_gate',
    title: 'שער המעבר',
    wide: true,
    onCleanup() { game.refreshScene(); },
    render(body, api) {
      body.innerHTML = `
        <div class="puzzle-hero" style="background-image:url(art/pz-tracks.webp)"></div>
        <p class="puzzle-desc">שלוש תושבות בשער השורשים, וליד כל אחת עקבה שהבוץ הקדום
        שימר. נקבי בשם השבט שהשאיר כל סימן — השער נפתח רק להולכים שהוא זוכר.
        מדריך השדה שלך נקב בסימנים שלהם. <em>עקבה אחת היא היעדר של עקבה.</em></p>
        <div id="sink-cols" dir="ltr" style="display:flex; gap:20px; justify-content:center; flex-wrap:wrap; margin:14px 0;"></div>
        <div class="puzzle-row"><button class="btn btn-primary" id="sink-try">נקבי בשם ההולכים</button></div>
        <div class="puzzle-feedback"></div>`;

      const cols = body.querySelector('#sink-cols');
      const TRACE_DESC = [
        'טביעת כף בת ארבע אצבעות — בלי שום סימן של ציפורניים.',
        'שלוש אצבעות רחבות ועגולות, פרושות כמו עלה תלתן.',
        'בלי טביעת רגל. פס גרירה חלק ורציף בבוץ.',
      ];

      function paint() {
        const s = socketsFrom(game.state.flags);
        cols.innerHTML = s.map((g, i) => `
          <div dir="rtl" style="width:180px; text-align:center; padding:10px 8px; border-radius:12px;
            border:1px solid rgba(107,79,55,0.8); background:rgba(74,54,38,0.30);">
            <div style="font-size:12px; font-style:italic; opacity:0.85; min-height:48px; margin-bottom:8px;">${TRACE_DESC[i]}</div>
            <div class="dial">
              <button class="dial-btn" data-col="${i}" data-d="1">&#9650;</button>
              <div class="dial-face" style="font-size:16px; letter-spacing:0.04em;">${CLANS[g]}</div>
              <button class="dial-btn" data-col="${i}" data-d="-1">&#9660;</button>
              <div class="lever-label">תושבת ${['שמאלית', 'אמצעית', 'ימנית'][i]}</div>
            </div>
          </div>`).join('');
        cols.querySelectorAll('button[data-col]').forEach(btn => {
          btn.addEventListener('click', () => {
            const i = Number(btn.dataset.col);
            const next = socketsFrom(game.state.flags);
            next[i] = (next[i] + Number(btn.dataset.d) + 5) % 5;
            game.setFlag('sinkhole_sockets', next.join(''));
            game.playSfx('click');
            const face = cols.querySelectorAll('.dial-face')[i];
            face.classList.remove('tick'); void face.offsetWidth; face.classList.add('tick');
            paint();
          });
        });
      }
      paint();

      body.querySelector('#sink-try').addEventListener('click', () => {
        const s = socketsFrom(game.state.flags);
        if (s.join('') === SOLUTION.join('')) {
          game.setFlag('sinkhole_gateOpen');
          game.playSfx('stone');
          api.solved({ message: 'שלושת הסמלים שוקעים למקומם בצליל של נשימה עצורה שנשמטה, ושער השורשים נזכר איך להיות דלת. "יגואר הולך, טפיר הולך, והנחש משאיר רק את זיכרון התנועה," אומר גאס. "קריאה נאה, סניגורית. גם ההיעדר הוא ראיה — נסי לזכור זאת. זה עוד יחזור."' });
          game.refreshScene();
        } else {
          api.fail('השער אינו מכיר את ההולכים הללו. בין שלושת השמות שבחרת מסתתר יצור שמעולם לא עבר כאן.');
        }
      });
    },
  });
}
