// סצנה 1 — חבל הירידה (היכרות · הקראת קוד מצד לצד).
// הקוד של כל צד מוצג על המסך של הצד השני.
//   פתח הסיפון של הצוללת = 6-2-9  (מוצג על מסך התומך)
//   בלם הכננת של התומך    = 4-1-7  (מוצג על מסך הצוללת)
// הצוללת גם אוספת סימן עומק A (5 פאתום).

import { getRole, isDiver } from '../role.js';
import { defs, backdrop, ambient, roleTag, relayPlaque, markBeckon, lockPanel, comboLock, loreSpot, DOCK, loreArt } from '../divekit.js';

const SLUG = 'descent';
const MYCODE = { p1: '629', p2: '417' };   // p1 = פתח צוללת, p2 = כננת תומך
const other = () => (getRole() === 'p1' ? 'p2' : 'p1');
const hasMark = (state) => state.journal.some(e => e.id === 'mark_a');

export default {
  id: 'descent',
  get title() { return isDiver() ? 'פתח הסיפון' : 'בלם הכננת'; },
  get intro() {
    return isDiver()
      ? 'את נוגעת בסיפון הקדמי של ה"קורמורן" בתוך ענן סחף איטי. פתח הסיפון אל גוף האונייה נעול בשסתום שלוש טבעות — וקוד השחרור לא חקוק בשום מקום כאן למטה. למעלה על הסיפון, השותף שלך קורא אותו מיומן הכננת ברגע זה, מאיה.'
      : 'ה"הלסיון" מתנדנדת על העוגן מעל השבר. הכננת שמחזיקה את חבל הצלילה של השותפה שלך נעולה בבלם שלוש טבעות, והקוד שלה לא מופיע בשום מקום בקונסולה שלך — אבל קוד פתח הסיפון שהצוללת צריכה נמצא ממש כאן ביומן. דברו זו עם זה, מאיה.';
  },

  scene(state) {
    const open = !!state.flags.descent_open;
    const relay = MYCODE[other()];
    const label = isDiver() ? 'בלם הכננת · למעלה' : 'פתח הסיפון · למטה';
    const lockLabel = isDiver() ? 'פתח הסיפון' : 'בלם הכננת';
    const closed = `
      <text x="800" y="700" text-anchor="middle" direction="rtl" font-size="15" fill="#8fa3b8" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">${lockLabel} · קוד שלוש טבעות</text>
      ${[0, 1, 2].map(i => `<circle cx="${720 + i * 80}" cy="745" r="30" fill="#101a26" stroke="#c9a227" stroke-width="3"/>`).join('')}`;
    return `
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>${defs(SLUG)}</defs>
      ${backdrop(SLUG)}
      ${loreArt(isDiver() ? 'lore_hull' : 'lore_brief')}
      ${roleTag()}
      ${relayPlaque(relay, label)}
      ${lockPanel(620, 636, open, lockLabel, closed)}
      ${isDiver() && !hasMark(state) ? markBeckon(1108, 636, 5, 'A') : ''}
      ${ambient(SLUG)}
      <path d="M0 900 L0 862 Q800 905 1600 862 L1600 900 Z" fill="#02080c"/>
    </svg>`;
  },

  hotspots(state) {
    const open = !!state.flags.descent_open;
    const spots = [];
    const relay = MYCODE[other()];
    const label = isDiver() ? 'בלם הכננת' : 'פתח הסיפון';

    spots.push({
      id: 'relay', ...DOCK, label: `קוד ${label} (עבור השותף)`,
      onInteract(game) {
        const html = `<div class="chartcard"><div class="chart-title">שחרור ${label}</div>
          <p>מוטבע בצד שלך, מיועד לצד השני:</p>
          <p dir="ltr" style="font-size:30px;letter-spacing:8px;color:#eafffb;text-align:center;">${relay.split('').join(' · ')}</p></div>
          <div class="relay">זהו הקוד של <strong>השותף</strong>, לא שלך. הקריאי אותו בקשר.</div>`;
        game.journal.add('descent_relay', { title: `קוד ${label}`, category: 'note', html });
        game.dialog({ title: `קוד ${label}`, html });
      },
    });

    spots.push(isDiver()
      ? loreSpot({ id: 'lore_hull', x: 240, y: 410, w: 250, h: 190, label: 'שלט שם האונייה', title: 'הקורמורן',
          html: `<div class="logbook"><div class="log-title">גוף האונייה</div><p>לוחות הפלדה שמתחת לסנפירים שלך נושאים אותיות בלבן מתקלף: <strong>S.S. CORMORANT</strong>. הכרת את השם עוד לפני שקראת — כל שומר מגדלור בחוף הזה מכיר אותו. היא טבעה לפני ארבעים שנה, בלילה שבו שני האורות לא הסכימו על כיוון אחד.</p></div>` })
      : loreSpot({ id: 'lore_brief', x: 1214, y: 470, w: 240, h: 150, label: 'תדריך החילוץ', title: 'תדריך החילוץ',
          html: `<div class="chartcard"><div class="chart-title">פקודת עבודה</div><p>לשלוף את קופת הפלדה מן השבר המסומן <strong>CORMORANT</strong> — שאבדה מול שוניות קסטרל, לפני ארבעים שנה.</p><p style="opacity:0.8">אין בו מילה על ארבעים ושניים האנשים שירדו איתה למצולות. הוותיקים ברציף קוראים לזה פשוט "הלילה שבו האורות חלקו זה על זה."</p></div>` }));

    if (isDiver() && !hasMark(state)) {
      spots.push({
        id: 'mark_a', x: 1108, y: 636, w: 92, h: 120, label: 'סימן עומק מפליז על החבל',
        onInteract(game) {
          game.journal.add('mark_a', { title: 'חבל הירידה — סימן עומק', category: 'sun', sun: { rays: 5, letter: 'A' } });
          game.say('תגית פליז קשורה בחוט לחבל הירידה: מוטבע "5 פאתום" והאות A. אחת מתוך שש — מילת העלייה אל פני המים תדרוש את כולן, בסדר העומק.');
          game.refreshScene();
        },
      });
    }

    if (!open) {
      spots.push({
        id: 'lock', x: 620, y: 636, w: 360, h: 196, label: isDiver() ? 'שסתום פתח הסיפון' : 'בלם הכננת',
        onInteract(game) { openLock(game); },
      });
    } else {
      spots.push({
        id: 'through', x: 620, y: 636, w: 360, h: 196, label: isDiver() ? 'לתוך השבר' : 'החבל נפרש',
        onInteract(game) {
          if (isDiver() && !state.journal.some(e => e.id === 'mark_a')) {
            game.say('קחי את סימן העומק מפליז מהחבל לפני שתרדי למטה — תצטרכי את כל השישה למעלה.');
            return;
          }
          game.say(isDiver() ? 'הפתח נפתח כלפי מטה אל הפנים השחור. את עוקבת אחר החבל פנימה, מאיה.' : 'הבלם משתחרר; החבל רץ חופשי והצוללת יורדת אל השבר. את משחררת חבל בקצב יציב.');
          game.completeRoom({ delay: 600 });
        },
      });
    }
    return spots;
  },

  hintContext() { return getRole(); },
  hints() {
    return [
      { text: 'הקוד שלך אינו על המסך שלך. אבל המסך שלך מחזיק את הקוד של השותף — כך שהמסך שלו מחזיק את שלך. שאלי אותו.', cost: 60 },
      { text: 'הקריאי את קוד שלוש הטבעות שעל המסך שלך לשותף (זה הקוד שלו). אחר כך כווני את הטבעות שלך לקוד שהוא מקריא בחזרה.', cost: 120 },
      { text: isDiver() ? 'פתח הסיפון שלך הוא 6 - 2 - 9.' : 'בלם הכננת שלך הוא 4 - 1 - 7.', cost: 240 },
    ];
  },
};

function openLock(game) {
  const role = getRole();
  comboLock(game, {
    id: 'descent_lock',
    title: role === 'p1' ? 'שסתום פתח הסיפון' : 'בלם הכננת',
    desc: `שלוש טבעות פליז, 0–9. הקוד הזה <em>לא</em> נמצא על המסך שלך — הוא אצל השותף. בקשי ממנו את קוד ${role === 'p1' ? 'פתח הסיפון' : 'בלם הכננת'}.`,
    slots: [{ type: 'digit' }, { type: 'digit' }, { type: 'digit' }],
    target: MYCODE[role],
    goLabel: 'שחררי',
    solvedMsg: role === 'p1' ? 'הטבעות מתיישרות ובריח הפתח נופל בנקישה עמומה שמורגשת בשיניים, מאיה.' : 'הבלם מרפה; התוף מסתובב חלק וחופשי. הצוללת שלך בדרך למטה, מאיה.',
    failMsg: 'זה מחזיק. זה אינו הקוד של הצד הזה — בדקי עם השותף.',
    onSolve(g) { g.setFlag('descent_open'); g.refreshScene(); },
  });
}
