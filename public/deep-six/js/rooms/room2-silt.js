// סצנה 2 — שדה הסחף (שכבת סונאר).
// תא הלחץ קבור ברשת השברים. ידע מפוצל: הסונאר של התומך מפרט ארבע מטרות
// קשה/רך, מהדהד/עמום אך אינו יודע מי תא הלחץ; תדריך החילוץ של הצוללת אומר
// שתא הלחץ מחזיר הד קשה ומהדהד (חלול) אך אינה שומעת את הסונאר. רק C4 מקיימת את שניהם.
// מד העומק של הצוללת מציג את ההגבר (Gain) שעל התומך לכוון.
//   תא הלחץ של הצוללת = C4    (מסקנה: תדריך על לוח הצוללת × מטרות בסונאר התומך)
//   הגבר הסונאר של התומך = 0-8-8 (מוצג במד של הצוללת)
// התומך אוסף סימן עומק S (8 פאתום).

import { getRole, isDiver, isTender } from '../role.js';
import { defs, backdrop, ambient, roleTag, markBeckon, lockPanel, comboLock, loreSpot, DOCK, loreArt } from '../divekit.js';
import { dock } from '../../../shared/js/scenekit.js';

const SLUG = 'silt';
const MYCODE = { p1: 'C4', p2: '088' };
const other = () => (getRole() === 'p1' ? 'p2' : 'p1');
const hasMark = (state) => state.journal.some(e => e.id === 'mark_s');
const CONTACTS = [['B2', 'רך', 'עמום'], ['C4', 'קשה', 'מהדהד'], ['E3', 'קשה', 'עמום'], ['F1', 'רך', 'מהדהד']];
const BRIEF = 'טבעת תא הלחץ עשויה מפלדה עם כיס אוויר מאחוריה: בסונאר היא מחזירה הד קשה (HARD) ומהדהד/חלול (RINGING).';

export default {
  id: 'silt',
  get title() { return isDiver() ? 'תא הלחץ הקבור' : 'הסונאר'; },
  get intro() {
    return isDiver()
      ? 'מעבר לפתח, הסיפון יורד אל שדה שברים של תלי סחף, וכל אחד מהם עלול להסתיר את תא הלחץ אל תוך גוף האונייה. מלמטה כולם נראים אותו דבר. הסונאר של התומך שלך למעלה יכול להבחין ביניהם, מאיה.'
      : 'הסונאר שלך מצייר את השבר בהחזרים ירוקים רכים, והד קשה אחד מסמן את תא הלחץ שהצוללת שלך צריכה — תא ומספר. אבל המכשיר מטושטש; נתון ההגבר שמחדד אותו נמצא במד העומק של הצוללת, לא אצלך, מאיה.';
  },

  scene(state) {
    const open = !!state.flags.silt_open;
    const relay = MYCODE[other()];
    const label = isDiver() ? 'הגבר סונאר · למעלה' : 'תא אוויר · למטה';
    const lockLabel = isDiver() ? 'רשת תא הלחץ' : 'הגבר סונאר';
    const closed = isDiver()
      ? `<text x="800" y="700" text-anchor="middle" direction="rtl" font-size="15" fill="#8fa3b8" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">סימן חפירה · עמודה ושורה</text>
         <rect x="700" y="720" width="70" height="52" rx="6" fill="#101a26" stroke="#c9a227" stroke-width="3"/>
         <rect x="800" y="720" width="70" height="52" rx="6" fill="#101a26" stroke="#c9a227" stroke-width="3"/>`
      : `<text x="800" y="700" text-anchor="middle" direction="rtl" font-size="15" fill="#8fa3b8" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">הגבר · שלוש ספרות</text>
         ${[0, 1, 2].map(i => `<circle cx="${720 + i * 80}" cy="748" r="28" fill="#101a26" stroke="#7cf0be" stroke-width="3"/>`).join('')}`;
    return `
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>${defs(SLUG)}</defs>
      ${backdrop(SLUG)}
      ${loreArt(isDiver() ? 'lore_effects' : 'lore_manifest')}
      ${roleTag()}
      ${isDiver()
        ? dock({ x: 556, y: 138, w: 488, h: 184 }, `
            <text x="800" y="172" text-anchor="middle" direction="rtl" font-size="16" fill="#9fc7dd" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">${label}</text>
            <text x="800" y="226" text-anchor="middle" font-size="42" fill="#e8c85a" font-family="Consolas, monospace" letter-spacing="8">${relay.split('').join(' ')}</text>
            <line x1="580" y1="246" x2="1020" y2="246" stroke="#2f4a55" stroke-width="2"/>
            <text x="800" y="274" text-anchor="middle" direction="rtl" font-size="15" fill="#eafffb" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">תדריך: תא הלחץ מחזיר קשה + מהדהד</text>
            <text x="800" y="302" text-anchor="middle" direction="rtl" font-size="12" fill="#9fb0c4" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">ההגבר לסיפון · התדריך עבורך</text>`,
            { kind: 'tablet', title: 'לוח צלילה' })
        : dock({ x: 556, y: 138, w: 488, h: 184 }, `
            <text x="800" y="168" text-anchor="middle" direction="rtl" font-size="16" fill="#9fc7dd" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">מגעי סונאר · למטה</text>
            ${CONTACTS.map(([c, h, r], i) => `<text x="615" y="${204 + i * 28}" font-size="19" fill="#eafffb" font-family="Consolas, monospace">${c}  —  ${h}, ${r}</text>`).join('')}
            <text x="800" y="316" text-anchor="middle" direction="rtl" font-size="12" fill="#9fb0c4" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">איזה מהם תא הלחץ? הצוללת יודעת</text>`,
            { kind: 'radio', title: 'יומן קשר' })}
      ${lockPanel(620, 636, open, lockLabel, closed)}
      ${isTender() && !hasMark(state) ? markBeckon(1108, 636, 8, 'S') : ''}
      ${ambient(SLUG)}
      <path d="M0 900 L0 862 Q800 905 1600 862 L1600 900 Z" fill="#02080c"/>
    </svg>`;
  },

  hotspots(state) {
    const open = !!state.flags.silt_open;
    const spots = [];
    const relay = MYCODE[other()];
    const forWhat = isDiver() ? 'הגבר הסונאר + התדריך שלך' : 'מגעי הסונאר';

    spots.push({
      id: 'relay', ...DOCK, label: `${forWhat} (עבור השותף)`,
      onInteract(game) {
        const html = isDiver()
          ? `<div class="chartcard"><div class="chart-title">הגבר סונאר · לסיפון</div>
              <p dir="ltr" style="font-size:30px;letter-spacing:8px;color:#eafffb;text-align:center;">${relay.split('').join(' ')}</p></div>
              <div class="relay">זהו הנתון של <strong>השותף</strong>. הקריאי אותו למעלה בקו.</div>
              <div class="chartcard" style="margin-top:10px"><div class="chart-title">תדריך חילוץ · שלך</div><p>${BRIEF}</p></div>`
          : `<div class="chartcard"><div class="chart-title">מגעי סונאר · שדה השברים</div>
              ${CONTACTS.map(([c, h, r]) => `<p style="font-family:Consolas,monospace;font-size:18px;">${c} — ${h}, ${r}</p>`).join('')}</div>
              <div class="relay">אחד מאלה הוא תא הלחץ. את שומעת את כולם; רק <strong>הצוללת</strong> יודעת איך תא לחץ נשמע. הקריאי לה את הרשימה.</div>`;
        game.journal.add('silt_relay', { title: forWhat, category: 'note', html });
        game.dialog({ title: forWhat, html });
      },
    });

    spots.push(isDiver()
      ? loreSpot({ id: 'lore_effects', x: 240, y: 410, w: 250, h: 190, label: 'משהו בסחף', title: 'מה שהסחף שומר',
          html: `<div class="logbook"><div class="log-title">שדה השברים</div><p>חצי קבור במקום שאלומת הפנס נופלת עליו: נעל של ילד, מזוודת תא שנפרצה לרווחה, מסרק שעדיין כרוכה בו שערה. ארבעים ושניים היו על סיפון הקורמורן. התדריך מבקש רק את קופת הפלדה. הוא אינו מזכיר אותם.</p></div>` })
      : loreSpot({ id: 'lore_manifest', x: 1214, y: 470, w: 240, h: 150, label: 'רשימת הנוסעים', title: 'רשימת הנוסעים',
          html: `<div class="chartcard"><div class="chart-title">קורמורן · נפשות על הסיפון</div><p><strong>42</strong> רשומים — צוות ונוסעים.</p><p style="opacity:0.8">אחד־עשר שמות מחוקים בדיו אחרת, שנוספו מאוחר יותר, ביד שכבר ידעה.</p></div>` }));

    if (isTender() && !hasMark(state)) {
      spots.push({
        id: 'mark_s', x: 1108, y: 636, w: 92, h: 120, label: 'סימן עומק נעוץ במפה',
        onInteract(game) {
          game.journal.add('mark_s', { title: 'מפת סונאר — סימן עומק', category: 'sun', sun: { rays: 8, letter: 'S' } });
          game.say('סימן עומק מפליז נעוץ במפה הישנה: "8 פאתום", האות S. שימרי בכיס — מילת העלייה דורשת את כל השישה.');
          game.refreshScene();
        },
      });
    }

    if (!open) {
      spots.push({
        id: 'lock', x: 620, y: 636, w: 360, h: 196, label: isDiver() ? 'סמן החפירה' : 'חוגת ההגבר',
        onInteract(game) { openLock(game); },
      });
    } else {
      spots.push({
        id: 'through', x: 620, y: 636, w: 360, h: 196, label: isDiver() ? 'לתוך תא הלחץ' : 'הסונאר חד',
        onInteract(game) {
          if (isTender() && !state.journal.some(e => e.id === 'mark_s')) {
            game.say('קחי קודם את סימן העומק מהמפה — כל השישה מאייתים את הדרך למעלה.');
            return;
          }
          game.say(isDiver() ? 'את מניפה מעלייך את הסחף וטבעת תא הלחץ נחשפת; הפתח מכניס אותך פנימה, מאיה.' : 'ההחזר מתחדד באחת — תא הלחץ, בדיוק במרכז. הצוללת שלך בפנים, מאיה.');
          game.completeRoom({ delay: 600 });
        },
      });
    }
    return spots;
  },

  hintContext() { return getRole(); },
  hints() {
    return [
      { text: isDiver() ? 'אינך יכולה להבדיל בין התלים מלמטה — אבל הלוח שלך אומר איך תא הלחץ נשמע בסונאר, והתומך שומע כל תל.' : 'נתון ההגבר שלך נמצא במד של הצוללת. בתמורה, הקריאי לה כל מגע שעל הסונאר — היא יודעת איך תא לחץ נשמע; את לא.', cost: 60 },
      { text: isDiver() ? 'התדריך שלך: תא הלחץ מחזיר קשה ומהדהד. בקשי מהתומך להקריא את ארבעת המגעים ובחרי בזה שמקיים את שניהם. כווני עמודה ואז שורה.' : 'כווני את שלוש ספרות ההגבר שהצוללת קוראת ממד העומק; הקריאי לה את כל ארבעת המגעים.', cost: 120 },
      { text: isDiver() ? 'C-4 היא המטרה היחידה שגם קשה וגם מהדהדת. חפרי שם (C4).' : 'הגבר הסונאר שלך הוא 0-8-8.', cost: 240 },
    ];
  },
};

function openLock(game) {
  const role = getRole();
  if (role === 'p1') {
    comboLock(game, {
      id: 'silt_lock', title: 'סמן החפירה',
      desc: 'קבעי את אות העמודה ומספר השורה של תא הלחץ. התדריך שלך אומר איך הוא נשמע; הסונאר של התומך שומע כל תל. חברי בין השניים.',
      slots: [{ type: 'letter', label: 'עמודה' }, { type: 'digit', label: 'שורה' }],
      target: 'C4', goLabel: 'חפרי כאן',
      solvedMsg: 'הסמן ננעץ בתל הנכון וטבעת תא הלחץ מתנערת מהסחף, מאיה.',
      failMsg: 'עוד סחף בלבד. זה לא התא — בדקי את הסונאר מול השותף.',
      onSolve(g) { g.setFlag('silt_open'); g.refreshScene(); },
    });
  } else {
    comboLock(game, {
      id: 'silt_lock', title: 'הגבר סונאר',
      desc: 'קבעי את שלוש ספרות ההגבר כדי לחדד את ההחזר. המספר נמצא במד העומק של הצוללת, לא במכשיר שלך. שאלי אותה.',
      slots: [{ type: 'digit' }, { type: 'digit' }, { type: 'digit' }],
      target: '088', goLabel: 'כווני',
      solvedMsg: 'הערפל הירוק מתייצב להד חד ונקי — תא הלחץ, בדיוק במקום שאמרת לה, מאיה.',
      failMsg: 'עדיין מטושטש. זה לא ההגבר — בדקי את מד העומק עם השותף.',
      onSolve(g) { g.setFlag('silt_open'); g.refreshScene(); },
    });
  }
}
