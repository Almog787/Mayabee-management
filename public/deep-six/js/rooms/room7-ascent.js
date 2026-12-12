// סצנה 7 — העלייה אל פני המים (גמר · חידת-על).
// אחדי את כל ששת סימני העומק וסדרי מהעומק הרדוד ביותר תחילה:
//   5 A · 8 S · 11 C · 14 E · 17 N · 20 D  ->  ASCEND
// כל שחקנית מחזיקה רק שלושה; הקריאו אותם בקו. שתיכן מזינות את מילת העלייה
// בגלגל הפחתת הלחץ ועולות אל פני המים יחד.

import { getRole, isDiver } from '../role.js';
import { defs, backdrop, ambient, roleTag, comboLock, depthTag } from '../divekit.js';
import { panel } from '../../../shared/js/scenekit.js';

const SLUG = 'ascent';
const WORD = 'ASCEND';
const MY_MARKS = {
  p1: [[5, 'A'], [11, 'C'], [17, 'N']],
  p2: [[8, 'S'], [14, 'E'], [20, 'D']],
};

export default {
  id: 'ascent',
  get title() { return isDiver() ? 'העלייה' : 'העלי אותה למעלה'; },
  get intro() {
    return isDiver()
      ? 'הפיר נפתח כלפי מעלה אל זוהר אפור רחוק — פני המים, ואוויר. שסתום הפחתת הלחץ יישאר פתוח רק עבור מילת העלייה: שש אותיות, אחת לכל סימן עומק, מהרדוד ביותר תחילה. בידייך שלושה. אצל התומך השאר, מאיה.'
      : 'את רואה את הבועות של הצוללת עכשיו, קטנות ורחוקות למטה. שסתום המשיכה דורש את מילת העלייה לפני שיפעל: שש אותיות מששת סימני העומק, מהפאתום הרדוד ביותר תחילה. שלושה אצלך; שלושה אצלה. אייתו אותה יחד, מאיה.';
  },

  scene(state) {
    const done = !!state.flags.ascent_open;
    const mine = MY_MARKS[getRole()];
    const marksRow = mine.map((m, i) => depthTag(628 + i * 120, 432, m[0], m[1], false)).join('');
    return `
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>${defs(SLUG)}</defs>
      ${backdrop(SLUG)}
      ${roleTag()}
      <!-- לוחית הכלל -->
      ${panel({ x: 524, y: 132, w: 552, h: 150, material: 'steel', mount: 'bolts', rx: 10, body: `
        <rect x="534" y="142" width="532" height="130" rx="6" fill="#08161c"/>
        <text x="800" y="180" text-anchor="middle" direction="rtl" font-size="19" fill="#eafffb" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">שישה סימנים · מילת העלייה</text>
        <text x="800" y="216" text-anchor="middle" direction="rtl" font-size="15" fill="#9fc7dd" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">אות אחת לכל סימן עומק — הפאתום הרדוד מדבר ראשון</text>
        <text x="800" y="250" text-anchor="middle" direction="rtl" font-size="14" fill="#9fb0c4" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">אצלך שלושה; אצל השותף שלושה</text>` })}
      <!-- שלוש התגיות שלך על הלוח -->
      ${panel({ x: 604, y: 392, w: 392, h: 182, material: 'steel', mount: 'bolts', rx: 8, body: `
        <text x="800" y="418" text-anchor="middle" direction="rtl" font-size="14" fill="#cfd8e3" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">סימני העומק שלך · הקריאי לשותף</text>
        ${marksRow}` })}
      <!-- גלגל הפחתת הלחץ -->
      <g data-mount="bolts">
        ${panel({ x: 600, y: 628, w: 400, h: 200, material: 'steel', mount: 'bolts', rx: 14 })}
        <rect x="612" y="640" width="376" height="176" rx="10" fill="${done ? '#04090c' : '#08161c'}"/>
        ${done
          ? `<text x="800" y="736" text-anchor="middle" direction="rtl" font-size="22" fill="#7cf0be" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif" class="flicker">שסתום עלייה — פתוח</text>`
          : `<text x="800" y="692" text-anchor="middle" direction="rtl" font-size="15" fill="#8fa3b8" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">גלגל הפחתת לחץ · שש אותיות</text>
             ${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${648 + i * 52}" y="716" width="40" height="52" rx="6" fill="#101a26" stroke="#7cf0be" stroke-width="3"/>`).join('')}`}
      </g>
      ${ambient(SLUG)}
      <path d="M0 900 L0 862 Q800 905 1600 862 L1600 900 Z" fill="#02080c"/>
    </svg>`;
  },

  hotspots(state) {
    const done = !!state.flags.ascent_open;
    const mine = MY_MARKS[getRole()];
    const spots = [];

    spots.push({
      id: 'marks', x: 620, y: 428, w: 360, h: 126, label: 'סימני העומק שלך',
      onInteract(game) {
        const list = mine.map(m => `${m[0]} פאתום — ${m[1]}`).join('<br>');
        game.dialog({
          title: 'סימני העומק שלך',
          html: `<div class="chartcard"><div class="chart-title">השלושה שאת נושאת</div>
            <p style="font-size:20px;line-height:1.9;color:#eafffb;text-align:center;">${list}</p></div>
            <div class="relay">הקריאי את אלה לשותף וקבלי את השלושה שלו. סדרי את כל השישה לפי פאתום, הרדוד ביותר ראשון, וקראי את האותיות מלמעלה למטה.</div>`,
        });
      },
    });

    if (!done) {
      spots.push({ id: 'wheel', x: 600, y: 628, w: 400, h: 200, label: 'גלגל הפחתת הלחץ', onInteract(game) { openWheel(game); } });
    } else {
      spots.push({
        id: 'surface', x: 600, y: 628, w: 400, h: 200, label: 'עלייה אל פני המים',
        onInteract(game) {
          game.say(isDiver() ? 'את עולה דרך החשיכה האחרונה אל האור ואל האוויר, מאיה.' : 'החבל עולה חלק ובטוח. את נשענת מעל המעקה.');
          game.completeRoom({ delay: 800 });
        },
      });
    }
    return spots;
  },

  hintContext() { return getRole(); },
  hints() {
    return [
      { text: 'הגלגל דורש מילה בת שש אותיות: אות אחת לכל סימן עומק, בסדר עולה, מהרדוד ביותר תחילה. אצלך שלושה; אצל השותף שלושה. החליפו.', cost: 60 },
      { text: 'סדרי את כל ששת הסימנים לפי עומקם: 5, 8, 11, 14, 17, 20 — וקראי את האותיות שלהם לפי הסדר.', cost: 120 },
      { text: '5-A, 8-S, 11-C, 14-E, 17-N, 20-D ← המילה היא ASCEND.', cost: 240 },
    ];
  },
};

function openWheel(game) {
  comboLock(game, {
    id: 'ascent_wheel',
    title: 'גלגל הפחתת הלחץ',
    desc: 'שש אותיות באנגלית — אחת לכל סימן עומק, מהפאתום הרדוד ביותר תחילה. הקריאי את הסימנים שלך לשותף ואת שלו לך.',
    slots: [{ type: 'letter' }, { type: 'letter' }, { type: 'letter' }, { type: 'letter' }, { type: 'letter' }, { type: 'letter' }],
    target: WORD, goLabel: 'פתיחת השסתום',
    solvedMsg: 'המילה מחזיקה את השסתום פתוח. מיכלי האיזון שואגים בכסף — את עולה למעלה, מאיה.',
    failMsg: 'השסתום נשאר סגור. בדקי שוב את הסדר — הרדוד ביותר תחילה — עם השותף.',
    onSolve(g) { g.setFlag('ascent_open'); g.refreshScene(); },
  });
}
