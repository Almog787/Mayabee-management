// TRIAL BY JURY — boot, role selection & per-game configuration.
// A social-deduction co-op for a jury: each player opens the game on their own
// device and takes one of four witness roles. Every scene each witness has their
// own account to swear, and the figure it lacks is on the witness-before-you's
// screen. Cross-examine, catch the liar, and name the thief at the verdict.

import { configureSave, hasSave, loadState, resetState } from '../../shared/js/state.js';
import { initEngine, startRun, teardown, retryCurrentRoom, game } from '../../shared/js/engine.js';
import { GUS } from './gus.js';
import { setRole, getRole, saveKeyForRole, ROLES } from './role.js';
import { setupSoloRelay } from '../../shared/js/solo-relay.js';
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

const solo = setupSoloRelay({
  slug: 'trial-by-jury',
  roles: [
    { id: 'p1', who: 'עדות 1', label: 'האנפה' },
    { id: 'p2', who: 'עדות 2', label: 'השממית' },
    { id: 'p3', who: 'עדות 3', label: 'חזיר הבר' },
    { id: 'p4', who: 'עדות 4', label: 'התוכי' },
  ],
  setRole,
  getRole,
  saveKeyForRole,
  collectiblesByRoom: {},
  howSoloHtml: `
    <p><strong>חקירת בלשות לשחקנית יחידה למאיה שקד ולברונו!</strong> תוכלי לתשאל לבד את ארבעת העדים ולתפוס מי משקר.</p>
    <p><strong>הצלבת עדויות למעלה.</strong> בסרגל העליון עברי בלחיצה אחת בין עדויות <strong>האנפה</strong>, <strong>השממית</strong>, <strong>חזיר הבר</strong> ו<strong>התוכי</strong>. הפרט החסר בעדות אחת מופיע בעדות שקדמה לה.</p>
    <p><strong>גזר הדין.</strong> השווי בין הגרסאות לפרוטוקול הראיות, זהי את השקרן היחיד וחשפי את שם הגנב האמיתי.</p>`,
});

if (solo.solo) {
  CONFIG.onBeforeAdvance = solo.onBeforeAdvance;
  CONFIG.onRoomAdvance = solo.onRoomAdvance;
  CONFIG.journalEmpty = 'הפרוטוקול עדיין ריק, מאיה. כל פרט וראיה שתאמתו בעדויות יירשמו כאן יחד עם המוצגים החרוטים לחשיפת הגנב בגזר הדין.';
  CONFIG.victory.story = `מאיה שקד וברונו, בית המשפט של הפרא קם כאחד! העצלן הזקן מזוכה ומוחזר אל אור
    השמש, סתירת השממית נחשפת בבוץ, והעורב — הגנב האמיתי — מוקע בפני כל היער. הצלבת
    ארבע העדויות בעין חדה עם ברונו לצדך הביאה לצדק מלא ולשמירת השלום ביער.`;
  CONFIG.defeat.story = `מאיה, האור דועך מעל חופת העצים והמשפט נעצר — אבל ברונו כבר אוסף את קצוות החוט
    ומחכה שתפתחי מחדש את ספר העדויות.`;
  CONFIG.restartConfirm = 'מאיה, לנעול את הישיבה ולהתחיל את החקירה מחדש לכל ארבעת העדים?';
}

initEngine(rooms, {
  config: CONFIG,
  onEnd(action) {
    teardown();
    if (action === 'restart') {
      if (solo.solo) {
        solo.restartSolo();
        return;
      }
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

if (!solo.solo) {
  $('#btn-begin').addEventListener('click', showRoleScreen);
  $('#btn-how').addEventListener('click', () => {
    game.dialog({
      title: 'איך משחקות — חבר המושבעים (?coop=1)',
      html: `<p><strong>מצב קבוצתי שמור, מאיה.</strong> ארבעה עדים: האנפה, השממית, חזיר הבר והתוכי.</p>`,
      buttons: [{ label: 'חזרה', class: 'btn-ghost' }, { label: 'עלי לדוכן העדים', class: 'btn-primary', onClick: showRoleScreen }],
    });
  });
}
$('#btn-role-back').addEventListener('click', backToTitle);
Object.keys(ROLES).forEach(role => {
  const btn = document.querySelector(`#pick-${role}`);
  if (btn) btn.addEventListener('click', () => takeStand(role));
});

