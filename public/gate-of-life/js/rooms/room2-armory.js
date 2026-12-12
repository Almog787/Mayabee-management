// תא 2 — הנשקייה (Armamentarium).
// חידה: להלביש את בובת הסקוטור מתוך ראיות מעורבות — ציור הקיר (הרודף חסר הכרבולת,
// גריפין/סיקה, דג/רשת), תלונות המדריך (באקלר=פרובוקאטור, מצחייה אצל הנפח,
// רשת+קלשון לא על המתקן, חנית=הופלומכוס שאינו אח), וסימני השחיקה על המגן הגבוה.
// תשובה: קסדת ביצה חלקה · מגן סקוטום גבוה · חרב גלדיוס ישרה.

import { registerItems } from '../../../shared/js/items.js';
import { kitDefs, shadow, wallDoor } from '../../../shared/js/scenekit.js';

registerItems({
  dolabra: {
    name: 'דולברה (מכוש-לום לגיונרי)',
    description: 'כלי הפריצה של הלגיונות: להב גרזן מצד אחד ודורבן חליצה מהצד השני. התשובה לרוב הדלתות, אם יש זמן.',
    icon: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
      <path d="M14 42 L30 14" stroke="#6b4f2c" stroke-width="5" stroke-linecap="round"/>
      <path d="M22 12 L36 8 L38 14 L28 18 Z" fill="#8a8f96" stroke="#3a3e44" stroke-width="1.5"/>
      <path d="M26 16 L18 6 L14 10 L22 18 Z" fill="#8a8f96" stroke="#3a3e44" stroke-width="1.5"/>
    </svg>`,
  },
  wool_rag: {
    name: 'סמרטוט צמר',
    description: 'חופן צמר לא שטוף משולחן ההברקה. כל ייעודו בעולם הוא לספוג משהו.',
    icon: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 26 q-4 -10 8 -12 q2 -8 12 -6 q10 -2 10 8 q8 4 2 12 q2 8 -8 10 q-6 6 -14 2 q-10 2 -10 -8 q-4 -2 0 -6z"
        fill="#cfc6b4" stroke="#8a7f6a" stroke-width="2"/>
      <path d="M18 22 q6 4 12 0 M16 30 q8 4 16 -2" stroke="#a8946c" stroke-width="1.6" fill="none"/>
    </svg>`,
  },
});

const HELMS = [
  { id: 'fish', label: 'ארד מעוטרת בכרבולת דג', art: 'art/arm-helm-fish.webp' },
  { id: 'griffin', label: 'מעוטרת בכרבולת גריפין', art: 'art/arm-helm-griffin.webp' },
  { id: 'smooth', label: 'עגולה וחלקה, חריצי עיניים קטנים', art: 'art/arm-helm-smooth.webp' },
  { id: 'visor', label: 'רחבת שוליים עם מצחייה', art: 'art/arm-helm-visor.webp' },
];
const SHIELDS = [
  { id: 'scutum', label: 'מגן קמור וגבוה (סקוטום)', art: 'art/arm-shield-scutum.webp' },
  { id: 'square', label: 'מגן מרובע קטן', art: 'art/arm-shield-square.webp' },
  { id: 'buckler', label: 'מגן עגול קטן (באקלר)', art: 'art/arm-shield-buckler.webp' },
  { id: 'net', label: 'רשת משוקלת', art: 'art/arm-shield-net.webp' },
];
const WEAPONS = [
  { id: 'gladius', label: 'חרב קצרה ישרה (גלדיוס)', art: 'art/arm-weap-gladius.webp' },
  { id: 'sica', label: 'להב מעוקל', art: 'art/arm-weap-sica.webp' },
  { id: 'trident', label: 'קלשון', art: 'art/arm-weap-trident.webp' },
  { id: 'spear', label: 'חנית ארוכה', art: 'art/arm-weap-spear.webp' },
];

const RIGHT_KIT = { helm: 'smooth', shield: 'scutum', weapon: 'gladius' };
const KIT_ART = Object.fromEntries([...HELMS, ...SHIELDS, ...WEAPONS].map(k => [k.id, k.art]));

const MURAL = { x: 640, y: 214, k: 0.68 };
const POST_DX = 12;
const TROUGH_DX = 230, TROUGH_DY = -70;
const DOOR = { x1: 1476, y1: 360, h1: 300, x2: 1590, y2: 316, h2: 400 };

export default {
  id: 'armory',
  solution: () => ['smooth', 'scutum', 'gladius'].filter(id => Object.values(RIGHT_KIT).includes(id)).map(id => ({ smooth: 'egg helm', scutum: 'scutum', gladius: 'gladius' })[id]),
  lintStates: [{ label: 'לבושה', flags: { armory_dressed: true } }],
  title: 'הנשקייה (Armamentarium)',
  intro: 'הנשקייה נמתחת ארוכה ומקומרת מתחת ליציעים, גדושה מהרצפה עד הקשת בברזל של ארבע דרכים שונות למות; ובמרכזה עומדת בובת אימונים דום, לא לובשת דבר מלבד תג עץ וארשת של ציפייה.',

  scene(state) {
    const dressed = !!state.flags.armory_dressed;
    const lockerLooted = !!state.flags.armory_lockerLooted;

    return `
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>
        ${kitDefs()}
        <linearGradient id="gd_arm_wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#241f1a"/>
          <stop offset="1" stop-color="#332b23"/>
        </linearGradient>
        <linearGradient id="gd_arm_floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#2b2318"/>
          <stop offset="1" stop-color="#14100a"/>
        </linearGradient>
        <radialGradient id="gd_arm_torch" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stop-color="rgba(255,169,77,0.5)"/>
          <stop offset="1" stop-color="rgba(255,169,77,0)"/>
        </radialGradient>
        <linearGradient id="gd_arm_mural" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#3a3126"/>
          <stop offset="1" stop-color="#2b2318"/>
        </linearGradient>
      </defs>

      <foreignObject x="0" y="0" width="1600" height="900"><video xmlns="http://www.w3.org/1999/xhtml" autoplay loop muted playsinline poster="art/armory.webp" style="width:100%;height:100%;object-fit:cover;display:block;"><source src="art/armory.mp4" type="video/mp4"/></video></foreignObject>

      ${[[140, 330], [383, 420], [1447, 330], [1070, 440]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="60" ry="52" fill="url(#gd_arm_torch)" class="glow"/>`).join('')}

      <!-- ציור הקיר של ארבעת האחים -->
      <g data-mount="inset" transform="translate(${MURAL.x} ${MURAL.y}) scale(${MURAL.k}) translate(-620 -90)">
        <rect x="620" y="90" width="460" height="180" rx="8" fill="url(#gd_arm_mural)" stroke="#453a2e" stroke-width="4"/>
        ${[0, 1, 2, 3].map(i => {
          const x = 665 + i * 110;
          return `
          <g>
            <circle cx="${x + 20}" cy="150" r="18" fill="#8a7f6a"/>
            ${i === 0 ? `<path d="M${x + 6} 138 q14 -18 28 0" stroke="#c9a45f" stroke-width="5" fill="none"/><path d="M${x + 10} 128 q10 -8 20 0" stroke="#c9a45f" stroke-width="3" fill="none"/>` : ''}
            ${i === 1 ? `<path d="M${x + 8} 136 q6 -16 24 -8 l-6 8" stroke="#c9a45f" stroke-width="4" fill="none"/>` : ''}
            ${i === 3 ? `<path d="M${x + 2} 148 h36" stroke="#c9a45f" stroke-width="4"/>` : ''}
            <rect x="${x + 8}" y="170" width="24" height="46" rx="6" fill="#6b5a3a"/>
            <text x="${x + 20}" y="240" text-anchor="middle" direction="rtl" font-size="16" fill="#c9b98f"
              font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">${['דג', 'גריפין', 'רודף', 'איש-רשת'][i]}</text>
          </g>`;
        }).join('')}
        <text x="850" y="118" text-anchor="middle" font-size="16.9" fill="#cfc6b4" letter-spacing="4"
          font-family="Palatino Linotype, Georgia, serif">QVATTVOR FRATRES HARENAE</text>
      </g>

      <!-- מדף הקסדות -->
      <g data-mount="bracket">
        ${[300, 520].map(x => `<path d="M${x} 397 L${x} 430 L${x + 26} 397 Z" fill="url(#sk_iron)" stroke="#111" stroke-width="1.5"/>`).join('')}
        <rect x="260" y="384" width="300" height="13" rx="6" fill="#3a3025"/>
        ${HELMS.map((h, i) => `<image href="${h.art}" x="${272 + i * 74}" y="298" width="66" height="92" preserveAspectRatio="xMidYMax meet"/>`).join('')}
      </g>

      <!-- מתלה המגינים -->
      <g data-mount="bracket">
        ${[1110, 1410].map(x => `<rect x="${x - 6}" y="292" width="12" height="28" rx="3" fill="#24262c"/>`).join('')}
        <rect x="1090" y="300" width="340" height="13" rx="6" fill="#3a3025"/>
        ${SHIELDS.map((s, i) => `<image href="${s.art}" x="${1100 + i * 86}" y="314" width="80" height="152" preserveAspectRatio="xMidYMin meet"/>`).join('')}
      </g>

      <!-- מתלה כלי הנשק -->
      <g data-mount="bracket">
        ${[270, 550].map(x => `<rect x="${x - 6}" y="462" width="12" height="28" rx="3" fill="#24262c"/>`).join('')}
        <rect x="260" y="470" width="300" height="13" rx="6" fill="#3a3025"/>
        ${WEAPONS.map((w, i) => `<image href="${w.art}" x="${282 + i * 74}" y="484" width="58" height="150" preserveAspectRatio="xMidYMin meet"/>`).join('')}
      </g>

      <!-- הבובה המרכזית -->
      <g data-mount="post" transform="translate(${POST_DX} 0)">
        <rect x="700" y="470" width="160" height="18" rx="8" fill="#6b4f2c"/>
        ${dressed
          ? `<image href="${KIT_ART.scutum}" x="688" y="430" width="104" height="182" preserveAspectRatio="xMidYMin meet"/>
             <image href="${KIT_ART.gladius}" x="826" y="470" width="46" height="150" preserveAspectRatio="xMidYMin meet"/>
             <image href="${KIT_ART.smooth}" x="740" y="352" width="80" height="90" preserveAspectRatio="xMidYMax meet"/>`
          : `<circle cx="780" cy="398" r="24" fill="#8a7f6a"/>
             <rect x="742" y="500" width="76" height="34" rx="6" fill="#e8dcc0" class="beckon"/>
             <text x="780" y="522" text-anchor="middle" font-size="15" fill="#5a4218"
               font-family="Palatino Linotype, Georgia, serif">SECVTOR</text>`}
      </g>

      <!-- לוח המדריך על כן -->
      <g data-mount="post">
        ${shadow(959, 682, 50, 8)}
        <rect x="950" y="560" width="18" height="120" fill="#453a2e"/>
        <rect x="905" y="500" width="110" height="76" rx="6" fill="#6b4f2c" transform="rotate(-8 960 538)"/>
        <rect x="915" y="508" width="90" height="60" rx="4" fill="#1d1812" transform="rotate(-8 960 538)"/>
      </g>

      <!-- שוקת אבן המשחזת -->
      <g data-mount="floor" transform="translate(${TROUGH_DX} ${TROUGH_DY})">
        ${shadow(1255, 798, 130, 10)}
        <path d="M1140 780 h230 a12 12 0 0 1 -12 16 h-206 a12 12 0 0 1 -12 -16 z" fill="#453a2e"/>
        <ellipse cx="1255" cy="782" rx="100" ry="10" fill="#c9a45f" opacity="0.6"/>
        ${!state.journal.some(e => e.id === 'token2') ? `<circle cx="1290" cy="780" r="6" fill="#e8dcc0" class="beckon"/>` : ''}
      </g>

      <!-- ארון התחזוקה -->
      <g data-mount="floor">
        ${shadow(535, 822, 110, 10)}
        <rect x="440" y="690" width="190" height="130" rx="8" fill="#3a2d1c" stroke="#241f1a" stroke-width="5"/>
        ${dressed
          ? `<rect x="452" y="702" width="166" height="106" rx="5" fill="#171209"/>
             ${lockerLooted ? '' : `<path d="M480 780 L520 740" stroke="#8a8f96" stroke-width="6" stroke-linecap="round" class="beckon"/><path d="M545 760 q14 -10 28 0 q-6 12 -28 8z" fill="#cfc6b4" class="beckon"/>`}`
          : `<rect x="452" y="702" width="166" height="106" rx="5" fill="#2b2015"/>
             <path d="M525 690 v-30 q0 -18 -60 -22" stroke="#5c5546" stroke-width="8" fill="none"/>
             <circle cx="535" cy="748" r="10" fill="#171209" stroke="#5c5546" stroke-width="3"/>`}
      </g>

      <!-- מתקן חרבות אימון -->
      <g data-mount="bracket" transform="translate(-30 120)">
        <rect x="70" y="330" width="120" height="12" rx="5" fill="#453a2e"/>
        ${[92, 118, 144].map(x => `<path d="M${x} 342 v70 M${x - 7} 350 h14" stroke="#6b4f2c" stroke-width="5"/>`).join('')}
      </g>

      <!-- כבשן קר -->
      <g data-mount="floor" transform="translate(130 30)">
        ${shadow(150, 762, 100, 10)}
        <path d="M60 760 h180 l-20 -60 h-140 z" fill="#3a3126"/>
        <ellipse cx="150" cy="700" rx="55" ry="14" fill="#171209"/>
        <ellipse cx="150" cy="698" rx="30" ry="8" fill="#2b2318"/>
      </g>

      ${wallDoor({ ...DOOR, open: dressed, barred: !dressed, label: dressed ? 'OPEN' : 'INSPECTION' })}
      <path d="M0 900 L0 862 Q800 906 1600 862 L1600 900 Z" fill="#0a0705"/>
    </svg>`;
  },

  hotspots(state) {
    const spots = [];
    const dressed = !!state.flags.armory_dressed;

    spots.push({
      id: 'dummy', x: 690 + POST_DX, y: 380, w: 190, h: 310, label: dressed ? 'הבובה המצוידת' : 'בובת האימונים',
      onInteract(game) {
        const html = `<div class="wax-tablet"><div class="tab-title">תג העץ</div>
          <em class="tab-carve">SECVTOR — "הרודף", הדולק בעקבות איש-הרשת.
          ציידי אותו כהלכה למסדר הביקורת.</em></div>`;
        game.journal.add('note_dummy', { title: 'תג הבובה (הנשקייה)', category: 'note', html });
        if (dressed) {
          game.say('הבובה עומדת מתוקתקת עד הרצועה האחרונה: קסדה חלקה כביצה, מגן גבוה וקמור, וחרב קצרה ישרה. לפעמון הביקורת אין מה לומר, וכך את יודעת שהוא מרוצה.');
        } else {
          openDressing(game);
        }
      },
    });

    spots.push({
      id: 'mural', x: MURAL.x, y: MURAL.y, w: 460 * MURAL.k, h: 180 * MURAL.k, label: 'ציור הקיר של ארבעת האחים',
      onInteract(game) {
        const html = `<div class="wax-tablet"><div class="tab-title">כתובת מצוירת על ציור הקיר</div>
          <em class="tab-carve">ארבעה אחים של הזירה: בעל כרבולת ה<strong>דג</strong> נלחם באיש-הרשת;
          ה<strong>גריפין</strong> אוחז בסכין המעוקלת; ה<strong>רודף</strong> אינו חובש כרבולת כלל,
          כדי שלרשת לא יהיה במה להיתפס.</em></div>`;
        game.journal.add('note_mural', { title: 'ארבעת האחים (הנשקייה)', category: 'note', html });
        game.dialog({ title: 'ארבעת האחים', html });
      },
    });

    spots.push({
      id: 'slate', x: 890, y: 490, w: 140, h: 190, label: 'לוח מדריך הקרב',
      onInteract(game) {
        const html = `<div class="wax-tablet"><div class="tab-title">תלונות, שוב</div>
          <em class="tab-carve">התראקס החליף את המגן המרובע הקטן שלו במגן העגול —
          הבאקלר שייך לפרובוקאטור. הקסדה רחבת השוליים עם המצחייה של הפרובוקאטור נמצאת אצל
          הנפח לתיקון ציר — הוא מתאמן בגילוי ראש ומתלונן. הרשת והקלשון הם הציוד האישי של
          איש-הרשת ואינם שייכים לאף מתקן שלי. החנית הארוכה היא של ההופלומכוס — הוא אינו
          אח של האסכולה הזו, והחנית שלו הונחה על המדף בטעות.</em></div>`;
        game.journal.add('note_slate', { title: 'תלונות המדריך (הנשקייה)', category: 'note', html });
        game.dialog({ title: 'לוח המדריך', html });
      },
    });

    spots.push({
      id: 'helms', x: 250, y: 300, w: 320, h: 110, label: 'מדף הקסדות',
      onInteract(game) {
        game.say('ארבע יתדות: קסדת ארד בעלת כרבולת דג; אחת בעלת כרבולת גריפין; אחת חלקה כביצה, כולה קימורים וחריצי עיניים קטנים; ואחת רחבת שוליים עם מצחייה בציר, מתויגת לנפח.');
      },
    });

    spots.push({
      id: 'shields', x: 1080, y: 290, w: 360, h: 210, label: 'מתלה המגינים',
      onInteract(game) {
        const html = `<p>מגן קמור וגבוה, מגן מרובע קטן, מגן עגול קטן —
          ומתאר ריק בגיר במקום שבו אמורה להיתלות רשת משוקלת.</p>
          <p><em>ידית המגן הגבוה שחוקה וחלקה מִמגע של שתי ידיים שונות — אחת רחבה, אחת צרה.
          שני אחים חולקים את דגם המגן הזה.</em></p>`;
        game.journal.add('note_scutum', { title: 'שחיקה על המגן הגבוה (הנשקייה)', category: 'note', html });
        game.dialog({ title: 'מתלה המגינים', html });
      },
    });

    spots.push({
      id: 'weapons', x: 250, y: 460, w: 320, h: 150, label: 'מתלה כלי הנשק',
      onInteract(game) {
        game.say('חרב קצרה ישרה, להב מעוקל, קלשון וחנית ארוכה. וו התלייה של הלהב המעוקל התעקם לצורת מקור גריפין משנים של אותו משקל — הרגל של מישהו, כתוב בברזל.');
      },
    });

    if (!state.journal.some(e => e.id === 'token2')) {
      spots.push({
        id: 'trough', x: 1130 + TROUGH_DX, y: 740 + TROUGH_DY, w: 230, h: 90, label: 'שוקת אבן המשחזת',
        onInteract(game) {
          game.journal.add('token2', {
            title: 'בשוקת אבן המשחזת', category: 'sun',
            sun: { rays: 1, letter: 'M', emblem: 'spear' },
          });
          game.say('קבור למחצה בחול ההשחזה הרטוב: טסרה מעצם. הסמל החרוט הוא חנית ארוכה; האות היא M. שוב ידו של פליקס — סבלנית, מכוונת, מוסתרת בדיוק במקום שנער משועמם של הכננת לעולם לא יגרוף.');
        },
      });
    }

    if (dressed && !state.flags.armory_lockerLooted) {
      spots.push({
        id: 'locker', x: 430, y: 680, w: 210, h: 150, label: 'ארון התחזוקה',
        onInteract(game) {
          game.setFlag('armory_lockerLooted');
          game.addItem('dolabra', { from: { x: 500, y: 760 } });
          game.addItem('wool_rag', { from: { x: 560, y: 760 } });
          game.say('שרשרת השחרור שחררה את דלת הארון יחד עם המסדר: בפנים, דולברה של לגיונרים — מכוש, לום, ומיישב ויכוחים — וחופן צמר משולחן ההברקה. נוהל חילוץ. פליקס היה מרוצה.');
          game.refreshScene();
        },
      });
    }

    spots.push({
      id: 'practice', x: 30, y: 440, w: 150, h: 100, label: 'חרבות אימונים',
      onInteract(game) {
        game.say('חרבות עץ לאימון — כל אחת מהן חבוטה, ואף אחת מהן אינה רודיס. רודיס אמיתי זוכים בו, לא מניחים אותו על מדף. איפשהו מנהל בית הספר מחזיק פנקס של מי הרוויח מה, והפנקס הזה הוא כל החוק כאן למטה.');
      },
    });

    spots.push({
      id: 'forge', x: 180, y: 720, w: 210, h: 100, label: 'הכבשן הקר',
      onInteract(game) {
        game.say('הכבשן קר וכך הוא כבר שנים — מאז שהשריפה סגרה את האגף המערבי, איש אינו סומך על להבה בצד הזה של ההיפוגאום. הסדן עוטה שכבת אבק כאילו הוא נבוך.');
      },
    });

    spots.push({
      id: 'door', x: 1470, y: 300, w: 128, h: 420, label: dressed ? 'אל מסדרון המקדש' : 'הדלת החסומה',
      onInteract(game) {
        if (!dressed) {
          game.say('חסומה מהעבר השני, והבריח נשמע רק לפעמון הביקורת. או שהבובה עוברת מסדר או שאף אחד לא עובר. התג שעל החזה שלה הוא המקום להתחיל בו.');
          return;
        }
        if (!game.hasItem('dolabra') || !game.hasItem('wool_rag')) {
          game.say('האריה מביט ממך אל הארון הפתוח ובחזרה, בסבלנות של יצור שצפה באנשים שוכחים דברים במשך עשרים שנה. הדולברה והצמר באים איתנו, מאיה.');
          return;
        }
        if (!game.journal.has('token2')) {
          game.say('"השוקת," אומר גאס ומסמן באפו לעבר אבן המשחזת. "עצם אינה מנצנצת כך מעצמה. פליקס השאיר אותה בשבילך, לא בשביל החול."');
          return;
        }
        game.say('הבריח מתרומם על משקולת הנגד שלו והמסדרון שמעבר נושב קטורת ועשן ישן — המקדש קרוב.');
        game.completeRoom({ delay: 700 });
      },
    });

    return spots;
  },

  hints: [
    { text: 'הבובה מצוידת על סמך שמועות: ציור קיר של ארבעה אחים, מדריך שמתעד כל תלונה, וסימני שחיקה על הציוד עצמו.', cost: 60 },
    { text: 'הרודף הוא זה שראשו חלק ויריבו היחיד נטול הכרבולת אצל הנפח; את אמצעי ההגנה שלו הוא חולק עם זוג ידיים נוסף; והנשק שלו הוא מה שהתלונות טרם שייכו לאחר.', cost: 120 },
    { text: 'הקסדה החלקה כביצה (egg helm), המגן הקמור הגבוה (scutum) והחרב הישרה (gladius). השמיעי את פעמון הביקורת.', cost: 240 },
  ],
};

function openDressing(game) {
  const pick = { helm: null, shield: null, weapon: null };

  game.openPuzzle({
    id: 'armory_dummy',
    title: 'ציידי את הסקוטור',
    wide: true,
    render(body, api) {
      body.innerHTML = `
        <div class="puzzle-hero" style="background-image:url(art/pz-armory.webp)"></div>
        <p class="puzzle-desc">התג אומר SECVTOR — "הרודף", הדולק אחרי איש-הרשת. פעמון הביקורת
        מכיר את הציוד שלו גם אם את עדיין לא. בחרי פריט אחד מכל טור; המדפים מתויגים רק לפי מראה הציוד.</p>
        <div class="kit-cols" id="arm-cols"></div>
        <div class="puzzle-row"><button class="btn btn-primary" id="arm-try">צלצלי בפעמון הביקורת</button></div>
        <div class="puzzle-feedback"></div>`;

      const cols = body.querySelector('#arm-cols');
      const groups = [
        { key: 'helm', title: 'קסדה', opts: HELMS },
        { key: 'shield', title: 'מגן', opts: SHIELDS },
        { key: 'weapon', title: 'נשק', opts: WEAPONS },
      ];
      for (const g of groups) {
        const col = document.createElement('div');
        col.className = 'kit-col';
        col.innerHTML = `<div class="kit-col-title">${g.title}</div>`;
        for (const opt of g.opts) {
          const el = document.createElement('button');
          el.className = 'kit-opt';
          el.innerHTML = `<img class="kit-opt-img" src="${opt.art}" alt="" draggable="false"><span>${opt.label}</span>`;
          el.addEventListener('click', () => {
            pick[g.key] = opt.id;
            col.querySelectorAll('.kit-opt').forEach(b => b.classList.remove('on'));
            el.classList.add('on');
            game.playSfx('click');
          });
          col.appendChild(el);
        }
        cols.appendChild(col);
      }

      body.querySelector('#arm-try').addEventListener('click', () => {
        if (!pick.helm || !pick.shield || !pick.weapon) {
          api.setFeedback('לבובה חסרים חלקים. הפעמון נמנע מלהביך את שתיכן.', 'bad');
          return;
        }
        if (Object.entries(RIGHT_KIT).every(([k, v]) => pick[k] === v)) {
          game.setFlag('armory_dressed');
          game.playSfx('bell');
          api.solved({ message: 'פעמון הביקורת מצלצל פעם אחת, צלול ומרוצה, ואיפשהו בתוך הקיר משקולת הנגד משחררת את בריח הדלת. הארון שמתחת לספסל נפתח באותה חבטה — גם התחזוקה עברה מסדר.' });
          game.refreshScene();
        } else {
          api.fail('הפעמון משמיע נקישה עמומה ומלגלגת. איפשהו מדריך קרב כבר מנסח עלייך תלונה.');
        }
      });
    },
  });
}
