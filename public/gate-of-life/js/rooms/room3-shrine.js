// תא 3 — מקדש נמסיס (The Shrine of Nemesis).
// חידה: טקס הכדים הקלאסי — מדדי בדיוק IIII המינות בכדים של V ו-III,
// למזיגה למנורה בנשימה אחת. מציג גם את קמע ה-SATOR (שורה 1) שתא 4 צריך,
// את מראת הארד, את צלוחית השמן ואת השילוב wool_rag + oil_flask -> oiled_rag.

import { registerItems, registerCombos } from '../../../shared/js/items.js';
import { kitDefs, shadow } from '../../../shared/js/scenekit.js';

registerItems({
  bronze_mirror: {
    name: 'מראת ארד',
    description: 'מראת יד נדרית, מלוטשת לברק חם. היא משקפת אור טוב יותר משהיא מחמיאה לפנים.',
    icon: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
      <circle cx="24" cy="19" r="13" fill="#d1a53f" stroke="#6b4514" stroke-width="2.5"/>
      <circle cx="24" cy="19" r="9" fill="#f0dfae"/>
      <path d="M20 14 q3 -3 7 -1" stroke="#fff6dd" stroke-width="2" fill="none"/>
      <rect x="21" y="32" width="6" height="12" rx="3" fill="#8a5a1c"/>
    </svg>`,
  },
  oil_flask: {
    name: 'צלוחית שמן מקודש',
    description: 'שמן מקדש, פקוק היטב. חלקלק, מקודש, וכפי שפליקס היה מציין — מצוין לצירים, אילו רק היה נשאר היכן ששמים אותו.',
    icon: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 14 h8 l3 8 q7 6 5 14 q-2 8 -12 8 q-10 0 -12 -8 q-2 -8 5 -14 z"
        fill="#8a5a1c" stroke="#3a2b18" stroke-width="2.5"/>
      <path d="M17 34 q7 5 14 0" stroke="#d1a53f" stroke-width="2" fill="none"/>
      <rect x="21" y="6" width="6" height="9" rx="2" fill="#6b4f2c"/>
    </svg>`,
  },
  oiled_rag: {
    name: 'סמרטוט משומן',
    description: 'הצמר שתה את השמן המקודש עד ליבו. הוא יחזיק את השמן צמוד לכל דבר שתלחצי אותו אליו. הטריק של פליקס.',
    icon: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 26 q-4 -10 8 -12 q2 -8 12 -6 q10 -2 10 8 q8 4 2 12 q2 8 -8 10 q-6 6 -14 2 q-10 2 -10 -8 q-4 -2 0 -6z"
        fill="#a97a28" stroke="#5c3a12" stroke-width="2"/>
      <path d="M18 22 q6 4 12 0 M16 30 q8 4 16 -2" stroke="#d1a53f" stroke-width="1.8" fill="none"/>
      <circle cx="34" cy="34" r="2.4" fill="#e8c85a" opacity="0.8"/>
    </svg>`,
  },
});

registerCombos([
  {
    pair: ['wool_rag', 'oil_flask'],
    onCombine(game) {
      game.removeItem('wool_rag');
      game.removeItem('oil_flask');
      game.addItem('oiled_rag', { silent: true });
      game.say('את סופגת את הצמר לתוך פי הצלוחית עד שהוא שותה את השמן המקודש אל תוכו. סמרטוט משומן — שמן שנשאר היכן שתלחצי אותו. "הנה זה," אומר גאס בשביעות רצון. "הטריק של פליקס בדיוק."');
    },
  },
]);

const MEASURE = 4;   // המינות שהמנורה מקבלת: IIII
const LAMP = { cx: 944, y: 618 };
const DOORWAY = { x: 1050, y: 368, w: 104, h: 296 };
const VOT_DX = -150, VOT_DY = 224;
const CHARM_DX = -120;

export default {
  id: 'shrine',
  solution: 'I'.repeat(MEASURE),
  lintStates: [{ label: 'הושלם', flags: { shrine_riteDone: true } }],
  title: 'מקדש נמסיס',
  intro: 'המסדרון נפתח אל מקדש נמוך ספוג קטורת כבויה, שבו נמסיס — כנפיה מקופלות, גלגל לרגל סנדלה ושוט בחגורתה — מביטה במנורה קרה בהבעה של אלה שכבר חיכתה מספיק, והדלת שמאחורי מזבחה אינה מתכוונת להיפתח בפני מי שחייבת לה נסך.',

  scene(state) {
    const done = !!state.flags.shrine_riteDone;
    const mirrorHere = !state.flags.shrine_mirrorTaken;
    const flaskHere = done && !state.flags.shrine_flaskTaken;

    return `
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>
        ${kitDefs()}
        <linearGradient id="gd_shr_wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#241d16"/>
          <stop offset="1" stop-color="#332a1f"/>
        </linearGradient>
        <linearGradient id="gd_shr_floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#2b2216"/>
          <stop offset="1" stop-color="#14100a"/>
        </linearGradient>
        <radialGradient id="gd_shr_lamp" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stop-color="rgba(255,190,90,0.75)"/>
          <stop offset="1" stop-color="rgba(255,190,90,0)"/>
        </radialGradient>
        <linearGradient id="gd_shr_statue" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#cfc6b4"/>
          <stop offset="1" stop-color="#8a7f6a"/>
        </linearGradient>
      </defs>

      <foreignObject x="0" y="0" width="1600" height="900"><video xmlns="http://www.w3.org/1999/xhtml" autoplay loop muted playsinline poster="art/shrine.webp" style="width:100%;height:100%;object-fit:cover;display:block;"><source src="art/shrine.mp4" type="video/mp4"/></video></foreignObject>

      <!-- הגלגל לרגל סנדלה של נמסיס -->
      <g class="${done ? 'spin slow' : ''}" style="transform-origin: 742px 610px; transform-box: initial;">
        <circle cx="742" cy="610" r="30" fill="rgba(18,12,6,0.4)" stroke="#c9a227" stroke-width="6"/>
        ${[0, 45, 90, 135].map(a => `<line x1="742" y1="582" x2="742" y2="638" stroke="#c9a227" stroke-width="4" transform="rotate(${a} 742 610)"/>`).join('')}
      </g>

      <!-- המנורה הגדולה -->
      <g data-mount="table">
        ${shadow(LAMP.cx, LAMP.y + 40, 60, 7)}
        <rect x="${LAMP.cx - 6}" y="${LAMP.y + 6}" width="12" height="34" fill="#453a2e"/>
        <path d="M${LAMP.cx - 40} ${LAMP.y + 40} h80 l-8 -6 h-64 z" fill="#453a2e"/>
        <path d="M${LAMP.cx - 46} ${LAMP.y} q46 -22 92 0 l-12 14 q-34 12 -68 0 z" fill="url(#sk_brass)" stroke="#4f3b10" stroke-width="3"/>
        <path d="M${LAMP.cx + 40} ${LAMP.y - 4} l22 -8 l-4 12 z" fill="url(#sk_brass)" stroke="#4f3b10" stroke-width="2"/>
        ${done
          ? `<ellipse cx="${LAMP.cx + 56}" cy="${LAMP.y - 30}" rx="80" ry="66" fill="url(#gd_shr_lamp)" class="glow"/>
             <path class="torch-flame" d="M${LAMP.cx + 56} ${LAMP.y - 8} q14 -24 0 -44 q-14 20 0 44z" fill="#ffa94d"/>
             <path class="torch-flame" d="M${LAMP.cx + 56} ${LAMP.y - 10} q7 -13 0 -24 q-7 11 0 24z" fill="#ffd9a0"/>`
          : `<ellipse cx="${LAMP.cx}" cy="${LAMP.y - 2}" rx="20" ry="5" fill="#171209"/>`}
      </g>

      <!-- המזבח עם הכתובת -->
      <g>
        <rect x="620" y="680" width="360" height="90" rx="10" fill="#5c5546" stroke="#2b2318" stroke-width="4"/>
        <rect x="640" y="700" width="320" height="50" rx="4" fill="#453a2e"/>
        <text x="800" y="722" text-anchor="middle" font-size="15" fill="#e8dcc0" letter-spacing="2"
          font-family="Palatino Linotype, Georgia, serif">NEMESIS · MENSVRAM PAREM</text>
        <text x="800" y="742" text-anchor="middle" font-size="13" fill="#c9b98f" letter-spacing="1"
          font-family="Palatino Linotype, Georgia, serif">IIII HEMINAE · VNO SPIRITV</text>
      </g>

      <!-- כלים: אמפורה וכדי V ו-III -->
      ${shadow(446, 728, 70, 9)}${shadow(558, 718, 48, 7)}${shadow(322, 718, 38, 6)}
      <g font-family="Palatino Linotype, Georgia, serif" paint-order="stroke" stroke="#2b1c08" stroke-linejoin="round">
        <image href="art/shr-amphora.webp" x="384" y="518" width="122" height="212" preserveAspectRatio="xMidYMax meet"/>
        <image href="art/shr-jug5.webp" x="514" y="626" width="88" height="92" preserveAspectRatio="xMidYMax meet"/>
        <text x="558" y="702" text-anchor="middle" font-size="21" fill="#f7ecd0" stroke-width="3.5">V</text>
        <image href="art/shr-jug3.webp" x="290" y="652" width="66" height="66" preserveAspectRatio="xMidYMax meet"/>
        <text x="322" y="704" text-anchor="middle" font-size="17" fill="#f7ecd0" stroke-width="3">III</text>
      </g>

      <!-- ערימת הנדרים עם המראה -->
      <g data-mount="floor" transform="translate(${VOT_DX} ${VOT_DY})">
        <ellipse cx="280" cy="560" rx="110" ry="28" fill="#3a3126"/>
        <path d="M210 552 l30 -12 l16 10 M300 546 l26 -8 M330 556 l24 -12" stroke="#8a7f6a" stroke-width="5" stroke-linecap="round"/>
        ${mirrorHere ? `<g class="beckon"><circle cx="268" cy="536" r="16" fill="#d1a53f" stroke="#6b4514" stroke-width="3"/><circle cx="268" cy="536" r="10" fill="#f0dfae"/></g>` : ''}
      </g>

      <!-- לוחות נדרים על הקיר -->
      <g data-mount="nails">
        ${[1212, 1292, 1372].map(x => `<circle cx="${x}" cy="296" r="4" fill="#2a2620"/>`).join('')}
        ${[1180, 1260, 1340].map((x, i) => `
          <rect x="${x}" y="300" width="64" height="86" rx="5" fill="#6b4f2c" stroke="#2b2015" stroke-width="3"
            ${i === 1 ? 'transform="rotate(7 1292 343)"' : ''}/>
          <rect x="${x + 8}" y="310" width="48" height="66" rx="3" fill="#1d1812"
            ${i === 1 ? 'transform="rotate(7 1292 343)"' : ''}/>`).join('')}
      </g>

      <!-- המעבר מאחור -->
      <g data-mount="wall">
        ${done
          ? `<rect x="${DOORWAY.x}" y="${DOORWAY.y}" width="${DOORWAY.w}" height="${DOORWAY.h}" fill="#0f0c08" opacity="0.55"/>
             <text x="${DOORWAY.x + DOORWAY.w / 2}" y="${DOORWAY.y + DOORWAY.h / 2}" text-anchor="middle" direction="rtl" font-size="14" fill="#e8cf96" class="flicker"
               font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">פתוח</text>`
          : `<line x1="${DOORWAY.x - 14}" y1="${DOORWAY.y + DOORWAY.h * 0.45}" x2="${DOORWAY.x + DOORWAY.w + 14}" y2="${DOORWAY.y + DOORWAY.h * 0.45}" stroke="#5c5546" stroke-width="13" stroke-linecap="round"/>
             ${[DOORWAY.x - 14, DOORWAY.x + DOORWAY.w + 6].map(x => `<rect x="${x}" y="${DOORWAY.y + DOORWAY.h * 0.45 - 14}" width="8" height="28" rx="2" fill="#2a2620"/>`).join('')}`}
      </g>
      <!-- הקמע החרוט ליד המשקוף -->
      <g opacity="0.9" data-mount="inset" transform="translate(${CHARM_DX} 0)">
        <rect x="1290" y="470" width="120" height="130" rx="4" fill="#3a3126"/>
        <text x="1350" y="500" text-anchor="middle" font-size="18" letter-spacing="6" fill="#c9b98f"
          font-family="Palatino Linotype, Georgia, serif">SATOR</text>
        ${[518, 540, 562, 584].map(y => `<line x1="1306" y1="${y}" x2="1394" y2="${y}" stroke="#57493a" stroke-width="8" opacity="0.6"/>`).join('')}
      </g>

      <!-- גומחה מתחת לפסל -->
      ${done ? `
      <g>
        <rect x="756" y="576" width="88" height="56" rx="6" fill="#0f0c08"/>
        ${flaskHere ? `<g class="beckon"><path d="M792 606 h12 l4 10 q4 8 -10 8 q-14 0 -10 -8 z" fill="#8a5a1c"/><rect x="795" y="596" width="6" height="10" rx="2" fill="#6b4f2c"/></g>` : ''}
      </g>` : ''}

      <!-- תפילות חרוטות באבן -->
      <g opacity="0.6" data-mount="inset">
        <text x="420" y="814" font-size="13" fill="#b5a888" font-style="italic"
          font-family="Palatino Linotype, Georgia, serif">NEMESIS LET IT BE QVICK</text>
        <text x="440" y="838" font-size="13" fill="#b5a888" font-style="italic"
          font-family="Palatino Linotype, Georgia, serif">OR LET IT BE HIM</text>
      </g>

      <!-- מחתה קרה -->
      <g data-mount="floor">
        ${shadow(1180, 820, 56, 8)}
        <circle cx="1180" cy="740" r="40" fill="#3a3126" stroke="#171209" stroke-width="4"/>
        <path d="M1150 776 l-10 40 M1210 776 l10 40 M1180 780 v40" stroke="#3a3126" stroke-width="7"/>
        <ellipse cx="1180" cy="736" rx="26" ry="8" fill="#171209"/>
      </g>

      <path d="M0 900 L0 862 Q800 906 1600 862 L1600 900 Z" fill="#0a0705"/>
    </svg>`;
  },

  hotspots(state) {
    const spots = [];
    const done = !!state.flags.shrine_riteDone;

    spots.push({
      id: 'rite', x: 610, y: 670, w: 380, h: 110, label: 'כתובת המזבח',
      onInteract(game) {
        const html = `<span class="stone-cut" dir="ltr" style="display:block;text-align:center;">NEMESIS TAKES THE EVEN MEASVRE:<br>
          IIII HEMINAE OF OIL — <em>four</em> —<br>POVRED IN ONE BREATH.<br>NO MORE, NO LESS.</span>
          <p style="margin-top:10px;text-align:center;"><strong>תרגום:</strong> נמסיס מקבלת את המידה המדויקת: <strong>IIII המינות שמן (ארבע)</strong> — במזיגה אחת. לא יותר, לא פחות.</p>`;
        game.journal.add('note_rite', { title: 'טקס נמסיס (המקדש)', category: 'note', html });
        game.dialog({ title: 'המזבח', html });
      },
    });

    spots.push({
      id: 'lamp', x: LAMP.cx - 60, y: LAMP.y - 90, w: 150, h: 140, label: done ? 'המנורה הדולקת' : 'המנורה הקרה',
      onInteract(game) {
        if (done) {
          game.say('המנורה בוערת ביציבות ובשביעות רצון. הגלגל שלרגלי נמסיס מסתובב לאט, כטינה ישנה ששוחררה סוף סוף.');
        } else {
          openPourRite(game);
        }
      },
    });

    spots.push({
      id: 'vessels', x: 290, y: 530, w: 300, h: 200, label: 'האמפורה והכדים',
      onInteract(game) {
        game.say('אמפורה מקדשית של שמן, עמוקה כמעט בלי תחתית, ושני כדים: כד ארד מוטבע V — חמש המינות — וכד חרס מוטבע III — שלוש. באף אחד מהם אין שנתות מבפנים. מי שתמדוד ארבע בעזרתם תרוויח זאת ביושר.');
      },
    });

    if (!state.flags.shrine_mirrorTaken) {
      spots.push({
        id: 'votives', x: 180 + VOT_DX, y: 500 + VOT_DY, w: 220, h: 90, label: 'ערימת הנדרים',
        onInteract(game) {
          game.setFlag('shrine_mirrorTaken');
          game.addItem('bronze_mirror', { from: { x: 268 + VOT_DX, y: 536 + VOT_DY } });
          game.say('בין המנחות — מסרקים, קוביות, סנדל של ילד — נחה מראת יד מארד, מלוטשת לברק חם. אלת המידה ההוגנת לא תחסר מראה אחת. כנראה.');
          game.refreshScene();
        },
      });
    }

    if (!state.journal.some(e => e.id === 'token3')) {
      spots.push({
        id: 'tablets', x: 1170, y: 290, w: 250, h: 110, label: 'לוחות הנדרים',
        onInteract(game) {
          game.journal.add('token3', {
            title: 'מאחורי לוחות הנדרים', category: 'sun',
            sun: { rays: 2, letter: 'I', emblem: 'net' },
          });
          game.say('לוח אחד תלוי עקום, בולט מן הקיר — ופליקס היה נגר; שום דבר שנגע בו לא נתלה עקום במקרה. מאחוריו: טסרה מעצם. הסמל הוא רשת משוקלת; האות היא I.');
        },
      });
    }

    spots.push({
      id: 'charm', x: 1280 + CHARM_DX, y: 460, w: 140, h: 150, label: 'קמע על הטיח',
      onInteract(game) {
        const html = `<p>חרוט בטיח משקוף הדלת, שחוק ברובו:</p>
          <span class="stone-cut" dir="ltr" style="display:block;text-align:center;">S A T O R<br><span style="opacity:0.35">— — — — —<br>— — — — —<br>— — — — —<br>— — — — —</span></span>
          <p><em>ריבוע הזורע (Sator) — סוחרים חורטים אותו על משקופים נגד מזל רע.
          הוא נקרא אותו הדבר בארבעה כיוונים. כאן שרדה רק השורה הראשונה.</em></p>`;
        game.journal.add('note_charm', { title: 'קמע הזורע (משקוף המקדש)', category: 'note', html });
        game.dialog({ title: 'קמע המשקוף', html });
      },
    });

    if (done && !state.flags.shrine_flaskTaken) {
      spots.push({
        id: 'niche', x: 746, y: 566, w: 110, h: 80, label: 'הגומחה שנפתחה',
        onInteract(game) {
          game.setFlag('shrine_flaskTaken');
          game.addItem('oil_flask', { from: { x: 800, y: 606 } });
          game.say('בגומחה מחכה צלוחית פקוקה, מלאה מן האמפורה — האלה חולקת עם מי שמודדות ביושר. גאס מרחרח אותה לרגע: "פליקס היה משרה בזה סמרטוטים בשביל הצירים. הצמר שאת נושאת ישתה את זה בשמחה."');
          game.refreshScene();
        },
      });
    }

    spots.push({
      id: 'statue', plate: 'פסל נמסיס', x: 700, y: 260, w: 200, h: 280, label: 'נמסיס',
      onInteract(game) {
        game.say('נמסיס, גבירת המידה השקולה, הנותנת לכל אדם בדיוק את שמגיע לו. גאס סוקר אותה מפתח הדלת בסלידה מקצועית דקה ונשאר מחוץ לטווח השוט. יש יריבויות העתיקות מכל ניירת.');
      },
    });

    spots.push({
      id: 'prayers', x: 400, y: 790, w: 260, h: 64, label: 'תפילות חרוטות',
      onInteract(game) {
        game.say('דורות של כתבי יד של גלדיאטורים, כולם מבוהלים: "נמסיס, תני שיהיה מהיר — או תני שיהיה הוא." איש אינו מתפלל כאן למטה לתהילה. הם מתפללים לחשבון פשוט.');
      },
    });

    spots.push({
      id: 'brazier', x: 1120, y: 700, w: 130, h: 120, label: 'המחתה הקרה',
      onInteract(game) {
        game.say('אפר קר בן שנים. מאז השריפה באגף המערבי, האש כאן למטה קצובה כמו רחמים.');
      },
    });

    spots.push({
      id: 'door', plate: 'המעבר החסום', x: DOORWAY.x - 10, y: DOORWAY.y - 8, w: DOORWAY.w + 20, h: DOORWAY.h + 16, label: done ? 'אל משרד הלניסטה (הטאבלינום)' : 'המעבר החסום',
      onInteract(game) {
        if (!done) {
          game.say('הבריח שמאחורי המזבח שייך לאלה עצמה: הוא עולה כשהמנורה שלה דולקת, ולא רגע קודם. הכתובת על המזבח נוקבת במחיר שלה.');
          return;
        }
        if (!game.hasItem('bronze_mirror')) {
          game.say('גאס מביט לאחור אל ערימת הנדרים. "המראה. לאן שאנחנו הולכות, האור לא מגיע לקירות שחשובים."');
          return;
        }
        if (!game.hasItem('oil_flask') && !game.hasItem('oiled_rag')) {
          game.say('"הגומחה," אומר גאס. "האלה מילאה עבורך צלוחית. לסרב למתנה של אלה זו הדרך הבטוחה להגיע לרשימות המוות."');
          return;
        }
        if (!game.journal.has('token3')) {
          game.say('"קיר הנדרים," אומר גאס. "הלוח העקום. פליקס היה נגר; שום דבר שנגע בו לא נתלה עקום במקרה."');
          return;
        }
        if (!game.journal.has('note_charm')) {
          game.say('"משקוף הדלת," אומר גאס בלי לזוז. "פליקס העתיק את הקמע הזה מסיבה טובה. קראי אותו לפני שנעזוב את האור."');
          return;
        }
        game.say('המעבר פולט ריח של דיו, שעווה וכסף ספור: הטאבלינום של הלניסטה נמצא ממש לפנים.');
        game.completeRoom({ delay: 700 });
      },
    });

    return spots;
  },

  hints: [
    { text: 'האלה סופרת המינות; הכדים מכירים רק V ו-III. את רשאית למזוג ביניהם כמה שתרצי — אכפת לה מבזבוז, לא מסדר.', cost: 60 },
    { text: 'מלאי את החמישה, מזגי לתוך השלושה: מה שנשאר מאחור הוא שתיים. השאר הוא הנהלת חשבונות.', cost: 120 },
    { text: 'מלאי V, מזגי לתוך III (נשאר 2 ב-V), רוקני את III, העבירי אליו את ה-2, מלאי שוב V, השלימי לתוך III — כעת ב-V יש בדיוק IIII. מזגי אותו למנורה.', cost: 240 },
  ],
};

function openPourRite(game) {
  let v = 0, iii = 0;

  game.openPuzzle({
    id: 'shrine_lamp',
    title: 'נסך המנורה',
    render(body, api) {
      body.innerHTML = `
        <div class="puzzle-hero" style="background-image:url(art/pz-shrine.webp)"></div>
        <p class="puzzle-desc">IIII המינות — ארבע — במזיגה אחת, מתוך כלי אחד.
        האמפורה לעולם אינה מתרוקנת; הכדים מכירים רק את שפתם. שמן שרוקנת חוזר אל האמפורה:
        לאלה אכפת מבזבוז, לא מסדר.</p>
        <div class="jug-row" dir="ltr">
          <div class="jug"><div class="jug-vessel"><div class="jug-oil" id="shr-oil5"></div></div>
            <div class="jug-cap">BRONZE · V</div><div class="jug-amt" id="shr-amt5">0</div></div>
          <div class="jug"><div class="jug-vessel" style="height:80px;"><div class="jug-oil" id="shr-oil3"></div></div>
            <div class="jug-cap">CLAY · III</div><div class="jug-amt" id="shr-amt3">0</div></div>
        </div>
        <div class="puzzle-row">
          <button class="btn" id="shr-fill5">מלאי V</button>
          <button class="btn" id="shr-fill3">מלאי III</button>
          <button class="btn" id="shr-53">מזגי V &rarr; III</button>
          <button class="btn" id="shr-35">מזגי III &rarr; V</button>
          <button class="btn" id="shr-e5">רוקני V</button>
          <button class="btn" id="shr-e3">רוקני III</button>
        </div>
        <div class="puzzle-row">
          <button class="btn btn-primary" id="shr-lamp5">מזגי מכד V למנורה</button>
          <button class="btn btn-primary" id="shr-lamp3">מזגי מכד III למנורה</button>
        </div>
        <div class="puzzle-feedback"></div>`;

      const paint = () => {
        body.querySelector('#shr-oil5').style.height = `${(v / 5) * 100}%`;
        body.querySelector('#shr-oil3').style.height = `${(iii / 3) * 100}%`;
        body.querySelector('#shr-amt5').textContent = v;
        body.querySelector('#shr-amt3').textContent = iii;
      };
      const act = (fn) => () => { fn(); game.playSfx('pour'); paint(); };

      body.querySelector('#shr-fill5').addEventListener('click', act(() => { v = 5; }));
      body.querySelector('#shr-fill3').addEventListener('click', act(() => { iii = 3; }));
      body.querySelector('#shr-53').addEventListener('click', act(() => {
        const t = Math.min(v, 3 - iii); v -= t; iii += t;
      }));
      body.querySelector('#shr-35').addEventListener('click', act(() => {
        const t = Math.min(iii, 5 - v); iii -= t; v += t;
      }));
      body.querySelector('#shr-e5').addEventListener('click', act(() => { v = 0; }));
      body.querySelector('#shr-e3').addEventListener('click', act(() => { iii = 0; }));

      const tryLamp = (amt, clear) => {
        if (amt === MEASURE) {
          game.setFlag('shrine_riteDone');
          clear();
          game.playSfx('solve');
          api.solved({ message: 'ארבע המינות, בנשימה אחת. הפתילה שותה את השמן כסוד ומלבלבת באור; הגלגל שלרגלי נמסיס מתחיל להסתובב באיטיות — ומתחת לפסל נפתחת בחריקה גומחה, בעוד הבריח שמאחורי המזבח מתרומם.' });
          game.refreshScene();
        } else {
          api.fail('הפתילה מהבהבת וטובעת — האגן מחזיר את הנסך הדחוי אל הכד שלך. האלה מקבלת רק מידה מדויקת.');
        }
      };
      body.querySelector('#shr-lamp5').addEventListener('click', () => tryLamp(v, () => { v = 0; paint(); }));
      body.querySelector('#shr-lamp3').addEventListener('click', () => tryLamp(iii, () => { iii = 0; paint(); }));
    },
  });
}
