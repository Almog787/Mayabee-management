// TWIN SIGNAL TOWERS — boot, role selection & per-game configuration.
// Two-player asymmetric co-op: the player picks a tower (West = P1 / East = P2);
// every room renders that tower's variant. No networking — the co-op is enforced
// by design (each lock's answer lives on the other keeper's screen).

import { configureSave, hasSave, loadState, resetState } from '../../shared/js/state.js';
import { initEngine, startRun, teardown, retryCurrentRoom, game } from '../../shared/js/engine.js';
import { GUS } from './gus.js';
import { setRole, getRole, saveKeyForRole } from './role.js';
import { setupSoloRelay } from '../../shared/js/solo-relay.js';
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

const solo = setupSoloRelay({
  slug: 'signal-towers',
  roles: [
    { id: 'p1', who: 'מאיה', label: 'המגדל המערבי' },
    { id: 'p2', who: 'ברונו', label: 'המגדל המזרחי' },
  ],
  setRole,
  getRole,
  saveKeyForRole,
  collectiblesByRoom: {
    0: [{ role: 'p1', id: 'mark_s' }],
    1: [{ role: 'p2', id: 'mark_a' }],
    2: [{ role: 'p1', id: 'mark_o' }],
    3: [{ role: 'p2', id: 'mark_h' }],
    4: [{ role: 'p1', id: 'mark_e' }],
    5: [{ role: 'p2', id: 'mark_r' }],
  },
  howSoloHtml: `
    <p><strong>הרפתקת שחקנית יחידה למאיה שקד ולברונו!</strong> שני המגדלורים מופעלים כעת ממסך אחד בלי צורך בשותפה נוספת.</p>
    <p><strong>דילוג מהיר בין המגדלים.</strong> בסרגל העליון תוכלי לעבור בכל רגע בלחיצה אחת בין <strong>המגדל המערבי</strong> ל<strong>מגדל המזרחי</strong>. כל קוד שמופיע בצד אחד פותח את המנעול שבצד השני.</p>
    <p><strong>סמני המצפן ביומן.</strong> בכל חדר ממתין סמן פליז באחד המגדלים. היומן מאחד את כל ששת הסמנים מכל הצדדים עבור הקרב האחרון בראש המגדל.</p>
    <p><strong>זקוקה לרמז?</strong> לחצי על <strong>ברונו</strong> שבפינה לשלוש רמות עזרה.</p>`,
});

if (solo.solo) {
  CONFIG.onBeforeAdvance = solo.onBeforeAdvance;
  CONFIG.onRoomAdvance = solo.onRoomAdvance;
  CONFIG.journalEmpty = 'היומן עוד יבש, מאיה. כל קריאה, מפה ועמוד צופן שתבחני יועתק לכאן — יחד עם סמני המצפן מפליז שתמצאי בין שני המגדלים. דלגי בסרגל למעלה כדי להצליב בין המגדל המערבי למזרחי ולאסוף את כל השישה.';
  CONFIG.victory.story = `מאיה שקד וברונו, שתי האלומות פוגשות את התעלה כאחת, ואור השווא של הבוזזים גווע
    וטובע בזהב ישר דרך. על המים השחורים הספינה מרידיאן נשמעת סוף-סוף להגה, מחליקה
    בין השוניות בדיוק היכן שסימנתם לה שהמים עמוקים, ומסתובבת אל חסות שובר הגלים. ברונו
    מדלג באלגנטיות מקורת העץ אל המעקה המערבי, השפם הלבן שלו רטוב מרסס הים, ועיניו הירוקות
    מנצנצות אל נמל הבית. שני אורות. מאיה וברונו. מילה אחת שנשלחה בזמן.`;
  CONFIG.defeat.story = `מאיה, הגאות מתהפכת בזמן ששני המגדלים עדיין מחפשים את היישור הנכון בחשיכה,
    ואור השווא מושך את המרידיאן אל השונית. ברונו מניח כפה רטובה על המסגרת ומביט בך
    בעין ירוקה וסבלנית — הים נותן עוד הזדמנות.`;
  CONFIG.restartConfirm = 'מאיה, לנטוש את המשמרת הזו ולהתחיל את הלילה מחדש בשני המגדלים?';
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
      title: 'איך משחקות — שתי שומרות (?coop=1)',
      html: `
        <p><strong>מצב דו-שחקניות, מאיה.</strong> משחקים על שני מכשירים (או שתי לשוניות
        דפדפן). אחת שומרת על <strong>המגדל המערבי</strong> (שחקנית 1); השנייה על
        <strong>המגדל המזרחי</strong> (שחקנית 2). הישארו בשיחה או באותו חדר — תדברו בלי הפסקה.</p>
        <p><strong>כל אחת רואה רק חצי.</strong> בכל חדר, הקוד, הכיוון או הקריאה שפותחים את
        המנעול <em>שלך</em> מופיעים על המסך של <em>השותפה שלך</em> — ושלה על שלך.</p>`,
      buttons: [{ label: 'חזרה', class: 'btn-ghost' }, { label: 'קבלי משמרת', class: 'btn-primary', onClick: showRoleScreen }],
    });
  });
}
$('#btn-role-back').addEventListener('click', backToTitle);
$('#pick-west').addEventListener('click', () => enterTower('p1'));
$('#pick-east').addEventListener('click', () => enterTower('p2'));

