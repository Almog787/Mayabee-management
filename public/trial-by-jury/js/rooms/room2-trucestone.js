// SCENE 2 — The Truce-Stone (אבן השביתה · the order of the night · cyclic cross-examination).
//   Heron 380 · Gecko 749 · Boar 216 · Parrot 524
// The Gecko logs exhibit #2 ("R").

import { buildRoom } from '../jurykit.js';

const intros = {
  p1: 'ליד אבן השביתה קובע בית הדין את שעת הגניבה, אנפה. החישוב שלך חסר ספרה אחת, מאיה — עדה אחרת מחזיקה בה.',
  p2: 'אבן השביתה מסמנת מתי הופר השלום, שממית. במניין שלך יש חור; רק עדה אחרת ראתה את החלק הזה. החליפו פרטים.',
  p3: 'סדר האירועים של הלילה נדון ליד האבן, חזיר בר. את מה שפספסת שמרה עדה עמיתה. שאלי אותה, מאיה.',
  p4: 'לך מכולם אמור להיות הסדר השלם, תוכי — אבל ספרה אחת חמקה ממך. אחרת שומרת עליה. דברי.',
};

const lore = {
  p1: { label: 'שעון המים', title: 'שעון המים', html: `<div class="chartcard"><div class="chart-title">ליד האבן הנוטפת</div><p>בית הדין מודד את הלילה בעזרת אבן נוטפת. הגניבה התרחשה בין שיא הירח לציפור הראשונה — חלון זמן קצר מדי עבור עצלן זקן ואיטי לטפס, לרוקן מצבור ולהיעלם.</p></div>` },
  p2: { label: 'תג חיוור', title: 'תג מגולף', html: `<div class="chartcard"><div class="chart-title">תקוע בסדק האבן</div><p>מוצג שני מעץ תאנה תקוע בתוך סדק באבן השביתה. תעדי אותו בפרוטוקול, מאיה — ארבעתם יחד מאייתים את זהות המבצע.</p></div>` },
  p3: { label: 'הטחב המשופשף', title: 'הטחב המשופשף', html: `<div class="chartcard"><div class="chart-title">סביב הבסיס</div><p>הטחב משופשף בצעדים מהירים וקלים — שום דבר שדומה לגרירה האיטית של העצלן. מי שהפר את השביתה נע במהירות ובקלילות.</p></div>` },
  p4: { label: 'השבועה החוזרת', title: 'השבועה החוזרת', html: `<div class="chartcard"><div class="chart-title">מה שנשבע</div><p>כל עדה נשבעה אמת על אבן השביתה עם שחר. אם העדויות עדיין סותרות זו את זו, סימן שאחת מארבע הנשבעות משקרת לכס המשפט.</p></div>` },
};

export default buildRoom({
  index: 1,
  id: 'trucestone',
  slug: 'ts',
  lockLabel: 'החישוב שלך',
  codes: { p1: '380', p2: '749', p3: '216', p4: '524' },
  tokens: { p2: { pos: 2, letter: 'R' } },
  titleFor: () => 'אבן השביתה',
  introFor: (r) => intros[r],
  loreFor: (r) => lore[r],
});
