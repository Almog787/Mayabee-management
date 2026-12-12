// TWIN SIGNAL TOWERS — boot, role selection & per-game configuration.
// Two-player asymmetric co-op: the player picks a tower (West = P1 / East = P2);
// every room renders that tower's variant. No networking — the co-op is enforced
// by design (each lock's answer lives on the other keeper's screen).

import { configureSave, hasSave, loadState, resetState } from '../../shared/js/state.js';
import { initEngine, startRun, teardown, retryCurrentRoom, game } from '../../shared/js/engine.js';
import { GUS } from './gus.js';
import { setRole, getRole, saveKeyForRole, towerName } from './role.js';
import rooms from './rooms/index.js';
import { bearingOf, compassPlate } from './scenekit.js';
import { kitDefs } from '../../shared/js/scenekit.js';

const $ = (sel) => document.querySelector(sel);

// A bearing-mark journal card: brass compass-rose plate with a depth number + letter.
function bearingCard(e) {
  return `<svg viewBox="0 0 80 92" xmlns="http://www.w3.org/2000/svg">
      <defs>${kitDefs()}</defs>
      <g transform="translate(40 34)">${compassPlate(e.sun.rays, '', 30)}</g>
      <text x="40" y="86" text-anchor="middle" font-size="22" fill="#e8dcc0" font-family="Georgia, serif">${e.sun.letter}</text>
    </svg>
    <div class="journal-sun-cap">מחט ${bearingOf(e.sun.rays)} &middot; "${e.sun.letter}"</div>`;
}

const CONFIG = {
  gusForm: GUS,
  journalTitle: 'יומן השומרת',
  ambience: 'coast',
  journalEmpty: 'היומן עוד יבש. כל קריאה, מפה ועמוד צופן שתבחני, מאיה, יועתק לכאן — יחד עם סמני המצפן מפליז שתמצאי. כל אחת מכן תחזיק רק מחצית מהסמנים: כדי לאיית את מילת הנמל בראש המגדל, תצטרכו להקריא זו לזו את שלכן.',
  collectiblesTitle: 'סמני מצפן',
  renderCollectible: bearingCard,
  collectibleToast: (e) => `סמן מצפן נשמר בכיס: מחט ${bearingOf(e.sun.rays)} — "${e.sun.letter}"`,
  victory: {
    art: 'art/end-win.mp4',
    poster: 'art/end-win.webp',
    title: 'נמל מבטחים',
    heading: 'ה"מרידיאן" נכנסת לנמל',
    story: `מאיה שקד, שתי האלומות פוגשות את התעלה כאחת, ואור השווא של הבוזזים גווע
      וטובע בזהב ישר דרך. על המים השחורים הספינה מרידיאן נשמעת סוף-סוף להגה, מחליקה
      בין השוניות בדיוק היכן שאמרתן לה שהמים עמוקים, ומסתובבת אל חסות שובר הגלים. אי
      שם מעל הרסס יסעור סערות חג פעם אחת בין שני המגדלים — המסלול שטס כל הלילה — ומתיישב
      על המעקה המערבי כאילו לשם התכוון תמיד. שני אורות. שתי שומרות. מילה אחת שנישאה
      ביניהן. על החוף.`,
  },
  defeat: {
    art: 'art/end-lose.mp4',
    poster: 'art/end-lose.webp',
    title: 'הגאות מתהפכת',
    heading: 'השונית לוקחת אותה',
    story: `מאיה, הגאות מתהפכת בעוד המגדלים עדיין מתווכחים בחשיכה, ואור השווא קונה את אמונה
      של המרידיאן לפני שאתן מנצחות את התעלה. שומעים זאת לפני שרואים — החריקה הארוכה,
      השגויה, של גוף אונייה על סלע. גאס נוחת על האדן, מקפל את כנפיו הרטובות ומביט בך
      בעין זקנה וסבלנית. גם המפרץ סבלני.`,
    retryLabel: 'עמדי במשמרת הזו שוב (15:00)',
    restartLabel: 'התחילי את הלילה מחדש',
  },
  restartConfirm: 'מאיה, לנטוש את המשמרת הזו ולהתחיל את הלילה מחדש? כל ההתקדמות במגדל הזה תימחק.',
};

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.add('hidden'));
  $(id).classList.remove('hidden');
}

/** Enter the game as a given tower, resuming if that tower has a save. */
function enterTower(role) {
  setRole(role);
  configureSave(saveKeyForRole());
  showScreen('#game-screen');
  if (hasSave()) { loadState(); startRun(true); }
  else { resetState(); startRun(false); }
}

function showRoleScreen() {
  const westSaved = savedFor('p1');
  const eastSaved = savedFor('p2');
  toggleResume('west', westSaved);
  toggleResume('east', eastSaved);
  showScreen('#role-screen');
}

function savedFor(role) {
  try {
    const raw = localStorage.getItem(`signal-towers-${role}-save-v1`);
    if (!raw) return false;
    const s = JSON.parse(raw);
    return s && s.started && !s.finished;
  } catch { return false; }
}

function toggleResume(which, on) {
  const el = document.querySelector(`.role-card-resume[data-resume="${which}"]`);
  if (el) el.classList.toggle('hidden', !on);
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
$('#pick-west').addEventListener('click', () => enterTower('p1'));
$('#pick-east').addEventListener('click', () => enterTower('p2'));

$('#btn-how').addEventListener('click', () => {
  game.dialog({
    title: 'איך משחקות — שתי שומרות',
    html: `
      <p><strong>זהו משחק שיתופי לשניים, מאיה.</strong> משחקים על שני מכשירים (או שתי לשוניות
      דפדפן). אחת שומרת על <strong>המגדל המערבי</strong> (שחקנית 1); השנייה על
      <strong>המגדל המזרחי</strong> (שחקנית 2). הישארו בשיחה או באותו חדר — תדברו בלי הפסקה.</p>
      <p><strong>כל אחת רואה רק חצי.</strong> בכל חדר, הקוד, הכיוון או הקריאה שפותחים את
      המנעול <em>שלך</em> מופיעים על המסך של <em>השותפה שלך</em> — ושלה על שלך. תארו בקול
      מה אתן רואות; זה כל המשחק.</p>
      <p><strong>שעה אחת.</strong> כשהגאות מתהפכת ב-00:00 המרידיאן אבודה. שני המגדלים חייבים
      לסיים כדי שהספינה תגיע לנמל.</p>
      <p><strong>הסתכלי על הכול.</strong> אזורים זוהרים ניתנים לבחינה; הכול נרשם ביומן השומרת
      (למעלה), כולל סמני המצפן מפליז — כל אחת תחזיק רק שלושה, והמילה האחרונה דורשת את ששתם.</p>
      <p><strong>גאס.</strong> יסעור הסערות שבפינה עף בין המגדלים. שלושה רמזים בכל חדר:
      רפרוף אזהרה (&minus;1:00), הכיוון (&minus;2:00), המסלול המלא (&minus;4:00). רמזים שכבר
      נפתחו נשארים זמינים בחינם.</p>
      <p><strong>ההתקדמות נשמרת אוטומטית</strong>, בנפרד לכל מגדל.</p>`,
    buttons: [{ label: 'חזרה', class: 'btn-ghost' }, { label: 'קבלי משמרת', class: 'btn-primary', onClick: showRoleScreen }],
  });
});
