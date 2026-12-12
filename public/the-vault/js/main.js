// THE VAULT — boot, role selection & per-game configuration.
// A four-handed co-op heist: each player opens the game on their own device and
// picks a station. Every scene each player has their own lock, and the code that
// opens it is on the crewmate-before-you's screen. No networking; the co-op is
// enforced by the cross-read.

import { configureSave, hasSave, loadState, resetState } from '../../shared/js/state.js';
import { initEngine, startRun, teardown, retryCurrentRoom, game } from '../../shared/js/engine.js';
import { GUS } from './gus.js';
import { setRole, saveKeyForRole, ROLES } from './role.js';
import { chipCard } from './crewkit.js';
import rooms from './rooms/index.js';

const $ = (sel) => document.querySelector(sel);

const CONFIG = {
  gusForm: GUS,
  journalTitle: 'תיק המבצע',
  ambience: 'heist',
  collectibleSfx: 'clank',
  journalEmpty: 'התיק עוד דק, מאיה. כל קוד שתקראי, ארון שתפרצי וחפץ שתבחני יירשמו כאן — יחד עם אסימוני הבוכנה מפליז שתשמרי. כל אחת מכן תחזיק רק כמה מהם: הכספת בסוף דורשת את כל השישה, לפי הסדר.',
  collectiblesTitle: 'אסימוני בוכנה',
  renderCollectible: chipCard,
  collectibleToast: (e) => `אסימון בוכנה נאסף: #${e.sun.rays} — "${e.sun.letter}"`,
  victory: {
    art: 'art/end-win.mp4',
    poster: 'art/end-win.webp',
    title: 'בריחה נקייה',
    heading: 'הדלת נפתחת',
    story: `מאיה שקד, שש בוכנות צונחות כאחת והגלגל מסתובב חלק וחופשי. הכספת נאנחת ונפתחת
      על יותר כסף שקט מכפי שמי מכן תודה שספרה, וכל מצלמה בבניין עדיין מריצה לופ של חדר
      ריק. לא פרצתן את זה כי הייתן הפורצות הכי טובות, או אשת החוטים הכי טובה, או הפנים
      ליד השולחן — פרצתן כי אף אחת מכן לא ראתה את המספרים של עצמה, ובטחתן בחברה לצוות שכן
      ראתה. אי שם בחלל הקיר חמוס חומק החוצה לפניכן אל הסמטה ואל הבוקר הקר. חלקו את זה
      לארבע. אף מילה. בריחה נקייה.`,
  },
  defeat: {
    art: 'art/end-lose.mp4',
    poster: 'art/end-lose.webp',
    title: 'נתפסתן',
    heading: 'מנעול הזמן נדרך מחדש',
    story: `מאיה, השעון מקדים אתכן. מנעול הזמן של הכספת מתגלגל וננעל, הבריחים מתיישבים
      ללילה, ואי שם למעלה ניידת סיור סוף-סוף מקיפה בחזרה את הבלוק. לתוכנית לא הייתה
      חסרה יד טובה — הייתה חסרה לה דקה, ומילה שלא עברה בזמן מצד לצד. גאס כבר נעלם. כדאי
      שגם אתן.`,
    retryLabel: 'עבדי על החדר הזה שוב (15:00)',
    restartLabel: 'בחני את השוד מההתחלה',
  },
  restartConfirm: 'מאיה, ללכת ולתכנן את כל המבצע מחדש? כל ההתקדמות בעמדה הזו תאבד.',
};

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.add('hidden'));
  $(id).classList.remove('hidden');
}

/** Enter the heist as a given station, resuming if that station has a save. */
function enterStation(role) {
  setRole(role);
  configureSave(saveKeyForRole());
  showScreen('#game-screen');
  if (hasSave()) { loadState(); startRun(true); }
  else { resetState(); startRun(false); }
}

function savedFor(role) {
  try {
    const raw = localStorage.getItem(`the-vault-${role}-save-v1`);
    if (!raw) return false;
    const st = JSON.parse(raw);
    return st && st.started && !st.finished;
  } catch { return false; }
}

function showRoleScreen() {
  Object.keys(ROLES).forEach(role => {
    const el = document.querySelector(`.role-card-resume[data-resume="${role}"]`);
    if (el) el.classList.toggle('hidden', !savedFor(role));
  });
  showScreen('#role-screen');
}

function backToTitle() {
  teardown();
  showScreen('#title-screen');
}

initEngine(rooms, {
  config: CONFIG,
  onEnd(action) {
    teardown();
    if (action === 'restart') {
      resetState();
      startRun(false);
      showScreen('#game-screen');
    } else if (action === 'retry') {
      retryCurrentRoom();
    } else {
      backToTitle();
    }
  },
});

$('#btn-begin').addEventListener('click', showRoleScreen);
$('#btn-role-back').addEventListener('click', backToTitle);
Object.keys(ROLES).forEach(role => {
  const btn = document.querySelector(`#pick-${role}`);
  if (btn) btn.addEventListener('click', () => enterStation(role));
});

$('#btn-how').addEventListener('click', () => {
  game.dialog({
    title: 'איך משחקות — ארבע ידיים',
    html: `
      <p><strong>זהו שוד שיתופי לצוות, מאיה.</strong> משחקים על מכשירים נפרדים (או בלשוניות
      נפרדות בדפדפן) ונשארים בשיחה או באותו חדר — תדברו כל הזמן. ארבע עמדות:
      <strong>הפורצת</strong>, <strong>אשת החוטים</strong>, <strong>אשת הפנים</strong>
      ו<strong>הנהגת</strong>. בארבע שחקניות — אחת לכל עמדה; בשלוש — שחקנית אחת מפעילה שתי
      עמדות; בחמש או שש — הצטרפו כעזרה לעמדות העמוסות. כל עמדה חייבת להיות מאוישת.</p>
      <p><strong>כל אחת רואה רק חצי.</strong> בכל זירה יש לך מנעול משלך &mdash; והקוד שפותח
      אותו <em>אינו</em> על המסך שלך. הוא נמצא על המסך של החברה שלפנייך במעגל. הקריאי את
      הקוד שעל המסך שלך לחברה שהוא שייך לה, וכווני את החוגות שלך לפי מה שהצוות מקריא לך.</p>
      <p><strong>אספו את אסימוני הפליז.</strong> שישה אסימוני בוכנה מפוזרים במשימה, וכל אחד
      מוחתם במקום (1&ndash;6) ובספרה. הם מתחלקים ביניכן &mdash; בכספת מאחדים את כל השישה,
      לפי הסדר, עבור קומבינציית המאסטר.</p>
      <p><strong>שעה אחת</strong>, ואז מנעול הזמן של הכספת נדרך מחדש והלילה נגמר.</p>
      <p><strong>גאס</strong> הוא החמוס של הצוות, בפינה. שלושה רמזים בכל זירה: ציוץ קל
      (&minus;1:00), ההלשנה (&minus;2:00), כל הקופה (&minus;4:00).</p>
      <p><strong>ההתקדמות נשמרת אוטומטית</strong>, בנפרד לכל עמדה.</p>`,
    buttons: [{ label: 'חזרה', class: 'btn-ghost' }, { label: 'בחרי עמדה', class: 'btn-primary', onClick: showRoleScreen }],
  });
});
