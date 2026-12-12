// SCENE 4 — The Antechamber (חדר המבוא · cyclic cross-read; last gate before the vault).
//   Cracker 350 · Wire 712 · Face 489 · Wheel 205
// No chips here — the six tumbler-chips are already out among the crew.

import { buildRoom } from '../crewkit.js';

const intros = {
  p1: 'סורג הברזל לפני הכספת הוא שלך לפתוח, מאיה — שער בן שלוש חוגות. הספרות שלך נמצאות על מסך של חברת צוות. קריאה צולבת אחרונה לפני הדלת.',
  p2: 'התריס האחרון ננעל על צגי הארון שלך ושער חירום בן שלוש חוגות עוצר אותו. הקוד אצל חברת צוות, לא אצלך.',
  p3: 'קרוסלת פלדה חוסמת את חדר המבוא. השחרור שלה הוא שלוש חוגות, והכלל בצד של מישהי אחרת. שאלי.',
  p4: 'שער ההעמסה שבינך לבין האחרות דורש קוד של שלוש חוגות — ושמור, כרגיל, על מסך של שותפה בצוות.',
};

const lore = {
  p1: { label: 'סורג הכניסה', title: 'סורג הכניסה', html: `<div class="chartcard"><div class="chart-title">פליז וסורגים</div><p>מעבר לסורג נמצאת דלת הכספת — גלגל שחור גבוה ממך, ושש חוגות ממוספרות שמחכות. כל מה שאספתן בדרך יידרש שם, מאיה.</p></div>` },
  p2: { label: 'צגי האבטחה', title: 'הצגים', html: `<div class="chartcard"><div class="chart-title">גדת המוניטורים</div><p>כל המצלמות מריצות לולאה נקייה. השעון היחיד שעדיין דובר אמת הוא מנעול הזמן, והוא לא פועל לטובתך.</p></div>` },
  p3: { label: 'קרוסלת הפלדה', title: 'הקרוסלה', html: `<div class="chartcard"><div class="chart-title">הרגל אחרון</div><p>פתק של המנהל, חצי שרוף בפח: "...ולמען השם אל תמסרו לאיש את המספרים של עצמו." מעניין אם היה צוחק לו ראה עד כמה זה פעל נגדו.</p></div>` },
  p4: { label: 'שער ההעמסה', title: 'שער ההעמסה', html: `<div class="chartcard"><div class="chart-title">המנעול האחרון שלך</div><p>מעבר לו מחכות הצוות והכספת. פתחי את זה, והכול יתנקז לשישה אסימוני פליז וגלגל אחד.</p></div>` },
};

export default buildRoom({
  index: 3,
  id: 'antechamber',
  slug: 'an',
  lockLabel: 'השער שלך',
  codes: { p1: '350', p2: '712', p3: '489', p4: '205' },
  titleFor: () => 'חדר המבוא',
  introFor: (r) => intros[r],
  loreFor: (r) => lore[r],
});
