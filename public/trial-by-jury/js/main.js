// TRIAL BY JURY — boot, role selection & per-game configuration.
// A social-deduction co-op for a jury: each player opens the game on their own
// device and takes one of four witness roles. Every scene each witness has their
// own account to swear, and the figure it lacks is on the witness-before-you's
// screen. Cross-examine, catch the liar, and name the thief at the verdict.

import { configureSave, hasSave, loadState, resetState } from '../../shared/js/state.js';
import { initEngine, startRun, teardown, retryCurrentRoom, game } from '../../shared/js/engine.js';
import { GUS } from './gus.js';
import { setRole, saveKeyForRole, ROLES } from './role.js';
import { evidenceCard } from './jurykit.js';
import rooms from './rooms/index.js';

const $ = (sel) => document.querySelector(sel);

const CONFIG = {
  gusForm: GUS,
  journalTitle: 'פרוטוקול בית המשפט',
  ambience: 'jungle',
  collectibleSfx: 'chirp',
  journalEmpty: 'הפרוטוקול עדיין ריק, מאיה. כל נתון שעליו תעידו, כל פרט שתבחני וכל עדות שתצליבי יירשמו כאן — יחד עם ארבעת המוצגים החרוטים. כל אחת מכן תרשום רק אחד: ארבעתם יחד, לפי הסדר, חושפים את שם הגנב.',
  collectiblesTitle: 'מוצגים',
  renderCollectible: evidenceCard,
  collectibleToast: (e) => `מוצג הוגש לפרוטוקול: #${e.sun.rays} — "${e.sun.letter}"`,
  victory: {
    art: 'art/end-win.mp4',
    poster: 'art/end-win.webp',
    title: 'פסק הדין: אשם',
    heading: 'שביתת הנשק נשמרת',
    story: `מאיה שקד, בית המשפט קם כאחד. העצלן הזקן, שלא היה מסוגל לטפס על הקיר הזה יותר
      מכפי שיכול לעוף מעליו, מזוכה ומוחזר אל אור השמש. שבועת השממית — שמעולם לא עזבה
      את הגדה הרחוקה — נמחקת מן הפרוטוקול, כאשר עקבותיה בבוץ מוכיחים את שיקרה. והעורב,
      שחצה על פני הענף השבור בציפורניים קלות בין שיא הירח לציפור הראשונה, מוכרז כגנב
      לפני הג'ונגל כולו. לא הגעתן לכך מפני שאחת מכן ידעה את כל הלילה; הגעתן לכך מפני
      שארבע מחציות אמת, כשהן מונחות ביושר זו לצד זו, לא משאירות לשקרן מקום לעמוד. טמרין
      זהוב מצלצל בפעמון כדי לנעול את הישיבה. שביתת הנשק נשמרת לשנה נוספת.`,
  },
  defeat: {
    art: 'art/end-lose.mp4',
    poster: 'art/end-lose.webp',
    title: 'משפט פסול',
    heading: 'הישיבה ננעלת',
    story: `מאיה, האור דועך מבעד לחופת העצים ובית המשפט נאלץ להתפזר כשהשאלה עדיין פתוחה. אי
      שם עורב מסרק נוצה שחורה שלא יישאל עליה, ועצלן חף מפשע ממתין לפסק דין שלא הגיע.
      העדויות היו שם כולן, מחצית בכל אחד מארבעה פיות — אבל הן מעולם לא הונחו זו לצד זו
      בזמן. בית המשפט של הפרא ננעל.`,
    retryLabel: 'שמעו את העדות הזו שוב (15:00)',
    restartLabel: 'קראו למשפט מחדש',
  },
  restartConfirm: 'מאיה, לנעול את הישיבה ולהתחיל את כל המשפט מחדש? כל ההתקדמות בדוכן העד הזה תאבד.',
};

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.add('hidden'));
  $(id).classList.remove('hidden');
}

/** Take the stand as a given witness, resuming if that witness has a save. */
function takeStand(role) {
  setRole(role);
  configureSave(saveKeyForRole());
  showScreen('#game-screen');
  if (hasSave()) { loadState(); startRun(true); }
  else { resetState(); startRun(false); }
}

function savedFor(role) {
  try {
    const raw = localStorage.getItem(`trial-by-jury-${role}-save-v1`);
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
  if (btn) btn.addEventListener('click', () => takeStand(role));
});

$('#btn-how').addEventListener('click', () => {
  game.dialog({
    title: 'איך משחקות — חבר המושבעים',
    html: `
      <p><strong>זהו משחק הסקה חברתית למושבעים, מאיה.</strong> משחקים על מכשירים נפרדים
      (או בלשוניות נפרדות בדפדפן) ונשארים בשיחה או באותו חדר &mdash; תדברו כל הזמן. ארבעה
      עדים: <strong>האנפה</strong>, <strong>השממית</strong>, <strong>חזיר הבר</strong>
      ו<strong>התוכי</strong>. בארבע שחקניות — אחת לכל עד; בשלוש — אחת מדברת בשם שניים;
      ביותר מכן — הושיבו מושבעות נוספות לצד כל עד. כסו את כל הארבעה.</p>
      <p><strong>כל אחת ראתה רק את הלילה שלה.</strong> בכל זירה חסר בתיאור שלך נתון אחד
      &mdash; והנתון הזה <em>אינו</em> על המסך שלך. הוא על המסך של העד שדיבר לפנייך. הקריאי
      את הנתון שעל המסך שלך לעד שהוא שייך לו, והשבעי את העדות שלך לפי מה שבית המשפט מקריא
      חזרה.</p>
      <p><strong>תפסו את השקרן.</strong> אחד מארבעת העדים משקר לכס השיפוט. ככל שהעדויות
      נערמות, השקר מפסיק להסתדר. שימו לב לראיות ולסיפור שסותר אותן.</p>
      <p><strong>הגישו את המוצגים.</strong> ארבע תגיות עץ תאנה חרוטות נמצאות לאורך המשפט,
      כל אחת מסומנת במקום (1&ndash;4) ובאות. לפי הסדר הן מאייתות את הגנב האמיתי &mdash;
      הביאו לפסק הדין גם את השקרן וגם את השם.</p>
      <p><strong>שעה אחת</strong>, ואז בית המשפט נאלץ לנעול את הישיבה כשהשאלה פתוחה.</p>
      <p><strong>גאס</strong> הוא הטמרין רשם בית המשפט, בפינה. שלושה רמזים בכל זירה:
      נקישת פעמון (&minus;1:00), נקודת הסדר (&minus;2:00), הממצא הגלוי (&minus;4:00).</p>
      <p><strong>ההתקדמות נשמרת אוטומטית</strong>, בנפרד לכל עד.</p>`,
    buttons: [{ label: 'חזרה', class: 'btn-ghost' }, { label: 'עלי לדוכן העדים', class: 'btn-primary', onClick: showRoleScreen }],
  });
});
