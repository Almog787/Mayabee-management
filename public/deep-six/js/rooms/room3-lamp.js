// סצנה 3 — המסדרון המוצף (אופטיקה · הקרנת אלומה במראות).
// הצוללת מכוונת את פנס הצלילה דרך שלוש מראות מסתובבות אל תא פוטו-חשמלי כדי
// לפתוח את הדלת הפנימית; זוויות המראות נמצאות בשרטוט האופטי של התומך.
// התומך מסובב את פנס האיתות של הסירה לכיוון הצבוע במסדרון.
//   זוויות המראות לצוללת = 3-7-4  (מוצג בשרטוט של התומך)
//   כיוון הפנס לתומך       = 1-9-5  (מוצג בשושנת הרוחות של הצוללת)
// הצוללת אוספת סימן עומק C (11 פאתום).

import { getRole, isDiver } from '../role.js';
import { defs, backdrop, ambient, roleTag, relayPlaque, markBeckon, lockPanel, comboLock, loreSpot, ART, DOCK } from '../divekit.js';

const SLUG = 'lamp';
const MYCODE = { p1: '374', p2: '195' };
const other = () => (getRole() === 'p1' ? 'p2' : 'p1');
const hasMark = (state) => state.journal.some(e => e.id === 'mark_c');

export default {
  id: 'lamp',
  get title() { return isDiver() ? 'המראות' : 'פנס האיתות'; },
  get intro() {
    return isDiver()
      ? 'מסדרון שחור, שלוש מראות סדוקות על צירים, ותא פוטו-חשמלי כבוי שנועל את הדלת הפנימית. הפנס שלך הוא האור היחיד — הקפיצי אותו דרך המראות כדי להעיר את התא. שלוש הזוויות אינן כתובות כאן; לתומך יש את התוכנית האופטית, מאיה.'
      : 'הצוללת שלך צריכה שפנס האיתות של הסירה יוסט לכיוון מסוים כדי להזרים אור במורד הפיר — הכיוון צבוע על קיר המסדרון במקום שבו רק היא יכולה לקרוא אותו. וזוויות המראות שלה נמצאות כאן בתוכנית האופטית שלך, מחכות להקראה, מאיה.';
  },

  scene(state) {
    const open = !!state.flags.lamp_open;
    const relay = MYCODE[other()];
    const label = isDiver() ? 'כיוון פנס איתות · למעלה' : 'זוויות מראות · למטה';
    const lockLabel = isDiver() ? 'זוויות מראות' : 'כיוון פנס';
    const closed = `<text x="800" y="700" text-anchor="middle" direction="rtl" font-size="15" fill="#8fa3b8" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">${isDiver() ? 'שלושה צירי מראות' : 'כיוון · שלוש ספרות'}</text>
      ${[0, 1, 2].map(i => `<circle cx="${720 + i * 80}" cy="748" r="28" fill="#101a26" stroke="${isDiver() ? '#ffcf6a' : '#7cf0be'}" stroke-width="3"/>`).join('')}`;
    return `
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>${defs(SLUG)}</defs>
      ${backdrop(SLUG)}
      ${roleTag()}
      ${relayPlaque(relay, label)}
      ${lockPanel(620, 636, open, lockLabel, closed)}
      ${isDiver() && !hasMark(state) ? markBeckon(1108, 636, 11, 'C') : ''}
      ${isDiver() ? `<ellipse cx="192" cy="706" rx="160" ry="130" fill="url(#${SLUG}_lamp)"/><image href="${ART}lamp.webp" x="88" y="612" width="208" height="188" preserveAspectRatio="xMidYMid meet"/>` : ''}
      ${ambient(SLUG)}
      <path d="M0 900 L0 862 Q800 905 1600 862 L1600 900 Z" fill="#02080c"/>
    </svg>`;
  },

  hotspots(state) {
    const open = !!state.flags.lamp_open;
    const spots = [];
    const relay = MYCODE[other()];
    const forWhat = isDiver() ? 'כיוון פנס האיתות' : 'זוויות המראות';

    spots.push({
      id: 'relay', ...DOCK, label: `${forWhat} (עבור השותף)`,
      onInteract(game) {
        const html = `<div class="chartcard"><div class="chart-title">${forWhat}</div>
          <p>${isDiver() ? 'צבוע על קיר המסדרון, עבור הסירה למעלה:' : 'מסומן בתוכנית האופטית שלך, עבור הצוללת למטה:'}</p>
          <p dir="ltr" style="font-size:30px;letter-spacing:8px;color:#eafffb;text-align:center;">${relay.split('').join(' · ')}</p></div>
          <div class="relay">זוהי ההגדרה של <strong>השותף</strong>. הקריאי אותה בקשר.</div>`;
        game.journal.add('lamp_relay', { title: forWhat, category: 'note', html });
        game.dialog({ title: forWhat, html });
      },
    });

    if (isDiver()) {
      spots.push({ ...loreSpot({ id: 'lore_watch', x: 240, y: 410, w: 250, h: 190, label: 'תא נוסעים', title: 'השעון שנעצר',
        html: `<div class="logbook"><div class="log-title">תא, המראה עדיין שלמה</div><p>על המדף, שעון כיס של אדון, עצור על השעה <strong>3:14</strong> — השעה שבה פגעה בשונית. מישהו מתח אותו באותו בוקר, בלי לדעת שזו תהיה התנועה האחרונה של המפתח.</p></div>` }), plate: 'האשנב המואר של תא נוסעים' });
    }

    if (isDiver() && !hasMark(state)) {
      spots.push({
        id: 'mark_c', x: 1108, y: 636, w: 92, h: 120, label: 'סימן עומק על המחיצה',
        onInteract(game) {
          game.journal.add('mark_c', { title: 'מחיצת המסדרון — סימן עומק', category: 'sun', sun: { rays: 11, letter: 'C' } });
          game.say('מוברג למחיצה שלצד התא: סימן פליז, "11 פאתום", האות C. קחי אותו.');
          game.refreshScene();
        },
      });
    }

    if (!open) {
      spots.push({
        id: 'lock', x: 620, y: 636, w: 360, h: 196, label: isDiver() ? 'צירי המראות' : 'גלגל כיוון הפנס',
        onInteract(game) { openLock(game); },
      });
    } else {
      spots.push({
        id: 'through', x: 620, y: 636, w: 360, h: 196, label: isDiver() ? 'מבעד לדלת שנפתחה' : 'הפנס יציב',
        onInteract(game) {
          if (isDiver() && !state.journal.some(e => e.id === 'mark_c')) { game.say('קחי את סימן העומק שליד התא לפני שתמשיכי.'); return; }
          game.say(isDiver() ? 'האלומה מדלגת על שלוש המראות והתא מתעורר באור ירוק; הדלת הפנימית משתחררת, מאיה.' : 'את מחזיקה את הפנס על הכיוון והפיר למטה מתמלא באור. הצוללת שלך עברה.');
          game.completeRoom({ delay: 600 });
        },
      });
    }
    return spots;
  },

  hintContext() { return getRole(); },
  hints() {
    return [
      { text: 'ההגדרה שפותחת את הצד שלך נמצאת על מסך השותף; ושלו אצלך. החליפו נתונים.', cost: 60 },
      { text: isDiver() ? 'כווני את שלוש המראות לזוויות שבתוכנית האופטית של התומך; הקריאי לו את כיוון המסדרון בתמורה.' : 'הפני את הפנס לכיוון שהצוללת קוראת מהקיר; הקריאי לה את שלוש זוויות המראה מהתוכנית שלך.', cost: 120 },
      { text: isDiver() ? 'המראות שלך הן 3 - 7 - 4.' : 'כיוון הפנס שלך הוא 1 - 9 - 5.', cost: 240 },
    ];
  },
};

function openLock(game) {
  const role = getRole();
  comboLock(game, {
    id: 'lamp_lock',
    title: role === 'p1' ? 'צירי המראות' : 'פנס האיתות',
    desc: role === 'p1'
      ? 'שלושה צירים, 0–9. הזוויות נמצאות בתוכנית האופטית של התומך, לא כאן. שאלי אותו.'
      : 'הטי את הפנס: שלוש ספרות של כיוון. הכיוון צבוע במקום שבו רק הצוללת יכולה לקרוא אותו. שאלי אותה.',
    slots: [{ type: 'digit' }, { type: 'digit' }, { type: 'digit' }],
    target: MYCODE[role], goLabel: role === 'p1' ? 'שדרי אלומה' : 'סובבי פנס',
    solvedMsg: role === 'p1' ? 'האלומה משחילה את שלוש המראות והתא מתעורר בהבהוב ירוק, מאיה.' : 'הפנס ננעל על הכיוון; אור נשפך במורד הפיר, מאיה.',
    failMsg: 'האור נופל קצר מדי. זה לא הקוד — בדקי עם השותף.',
    onSolve(g) { g.setFlag('lamp_open'); g.refreshScene(); },
  });
}
