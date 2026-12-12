// SCENE 3 — The Manager's Office (משרד המנהל · cyclic cross-read).
//   Cracker 863 · Wire 194 · Face 507 · Wheel 628
// Cracker pockets tumbler-chip #5 ("3"); Wire pockets #6 ("6").

import { buildRoom } from '../crewkit.js';

const intros = {
  p1: 'מקדחת קיר מוברגת מעל כספת המדרגות ומכוילת לכוונון של שלוש ספרות. הכוונון שלך נמצא אצל חברת צוות — שאלי בקשר, מאיה.',
  p2: 'ארון סעף נעול מפריד בינך לבין לולאת המצלמות. הקוד שלו נמצא על מסך של מישהי אחרת. דברו.',
  p3: 'הגעת למשרד המנהל, מאיה. הכספת השולחנית היא המשימה שלך — אבל הקוד שלה נשלח למסך של שותפה בצוות, לא אלייך.',
  p4: 'הרכב של המנהל חונה אצלך בחניון עם תיבת קוד על המראה. הקוד שלה אצל הצוות, ואת מחזיקה את שלהן.',
};

const lore = {
  p1: { label: 'מקדחת הקיר', title: 'מקדחת קיר', html: `<div class="chartcard"><div class="chart-title">ציוד שאול</div><p>אסימון פליז תקוע במגש המקדחה, חתום ונשכח מהפריצה הקודמת. קחי אותו, מאיה — הכספת דורשת שישה, לפי הסדר.</p></div>` },
  p2: { label: 'ארון הסעף', title: 'ארון הסעף', html: `<div class="chartcard"><div class="chart-title">עורק המצלמות</div><p>הזיני כאן לולאה חוזרת והמשרד יתעוור עבור אשת הפנים. על המדף הפנימי מונח אסימון — שמרי אותו, תצטרכו את ששתם בדלת.</p></div>` },
  p3: { label: 'שולחן המנהל', title: 'שולחן המנהל', html: `<div class="chartcard"><div class="chart-title">מה אנשים שומרים</div><p>תמונה ממוסגרת, עט יוקרתי, והרגל לא לרשום שום דבר — בדיוק הסיבה שקוד הכספת עבר למסך של עמיתה ולא נשאר על פתק במגירה הזו.</p></div>` },
  p4: { label: 'תיבת המראה', title: 'תיבת מראה', html: `<div class="chartcard"><div class="chart-title">על מראת הצד</div><p>תיבת חניה מהסוג שסומך על ספרות יותר מאשר על פרצופים. תיפתח מיד כשחברת צוות תקריא לך את הכלל.</p></div>` },
};

export default buildRoom({
  index: 2,
  id: 'office',
  slug: 'of',
  lockLabel: 'המנעול שלך',
  codes: { p1: '863', p2: '194', p3: '507', p4: '628' },
  chips: { p1: { pos: 5, digit: '3' }, p2: { pos: 6, digit: '6' } },
  titleFor: () => 'משרד המנהל',
  introFor: (r) => intros[r],
  loreFor: (r) => lore[r],
});
