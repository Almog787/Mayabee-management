// DEEP SIX — boot, role selection & per-game configuration.
// Two-player asymmetric co-op: the player picks an end of the dive line
// (Diver = P1 on the wreck / Tender = P2 on the boat); every scene renders that
// role's variant. No networking — the co-op is enforced by design (each lock's
// answer lives on the other crew member's screen).

import { configureSave, hasSave, loadState, resetState } from '../../shared/js/state.js';
import { initEngine, startRun, teardown, retryCurrentRoom, game } from '../../shared/js/engine.js';
import { GUS } from './gus.js';
import { setRole, getRole, saveKeyForRole, isDiver } from './role.js';
import { setupSoloRelay } from '../../shared/js/solo-relay.js';
import rooms from './rooms/index.js';

const $ = (sel) => document.querySelector(sel);

// A depth-mark journal card: a brass dive tag stamped with a fathom depth + letter.
function depthCard(e) {
  const depth = e.sun.rays;
  return `<svg viewBox="0 0 80 92" xmlns="http://www.w3.org/2000/svg">
      <rect x="16" y="10" width="48" height="66" rx="7" fill="#33301f" stroke="#c9a227" stroke-width="2"/>
      <rect x="20" y="14" width="40" height="58" rx="5" fill="none" stroke="#8a7f3a" stroke-width="1"/>
      <circle cx="40" cy="22" r="4.4" fill="#0a0d11" stroke="#c9a227" stroke-width="1.4"/>
      <text x="40" y="48" text-anchor="middle" font-size="20" fill="#e8c85a"
        font-family="Consolas, monospace" font-weight="bold">${depth}</text>
      <text x="40" y="63" text-anchor="middle" font-size="9" fill="#9fb0a8"
        font-family="Consolas, monospace" letter-spacing="1">FATHOMS</text>
      <text x="40" y="88" text-anchor="middle" font-size="24" fill="#dfe9ec"
        font-family="Georgia, serif">${e.sun.letter}</text>
    </svg>
    <div class="journal-sun-cap">${depth} פאתומים &middot; "${e.sun.letter}"</div>`;
}

const CONFIG = {
  gusForm: GUS,
  journalTitle: 'לוח הצלילה',
  journalEmpty: 'לוח הצלילה עוד נקי, מאיה. כל קריאה, מפה ועמוד צופן שתבחני יועתקו לכאן — יחד עם תגי העומק מפליז שתאספי. כל אחת מכן תחזיק רק שלושה: כדי לאיית את מילת העלייה אל פני המים, תצטרכו להקריא זו לזו את התגים שלכן.',
  collectiblesTitle: 'תגי עומק',
  renderCollectible: depthCard,
  collectibleToast: (e) => `תג עומק נשמר: ${e.sun.rays} פאתומים — "${e.sun.letter}"`,
  collectibleSfx: 'bubble',
  // Two soundscapes: the Diver breathes on the wreck, the Tender listens topside.
  ambience: () => (isDiver() ? 'deep-diver' : 'deep-tender'),
  victory: {
    art: 'art/end-win.mp4',
    poster: 'art/end-win.webp',
    title: 'על פני המים',
    heading: 'אתן פורצות יחד אל האוויר',
    story: `מאיה שקד, מכלי האיזון פולטים שאגת כסף, מילת העלייה מחזיקה את שסתום הדקומפרסיה
      פתוח בכל תחנה, והמים השחורים מחווירים לירוק, לאפור, אל האוויר הפתוח והבהיר. אתן
      עולות יחד מרחק זרוע מדופן ההלקיון — וביניכן, נוטף מים וארבעים שנה, פעמון הקורמורן,
      ושמה בולט בירוק בתוך הברונזה. לא הכספת שביקשו בכתב המינוי. הדבר האחר. האמת שלה,
      חזרה באור סוף-סוף: שהיא קראה לתוך החשיכה לבקש כיוון, ושני מגדלורים התווכחו בזמן
      שעלתה על השונית. גולש על הגל כאילו משה את הספינה בעצמו, כלב ים מתגלגל פעם אחת
      ונובח — החצייה ששחה כל הלילה, ובכל השנים השקטות שלפניו. שני קצוות לחבל אחד. מילה
      אחת שעברה לאורכו. לעלות.`,
  },
  defeat: {
    art: 'art/end-lose.mp4',
    poster: 'art/end-lose.webp',
    title: 'החבל מתרפה',
    heading: 'המעמקים שומרים על שלהם',
    story: `מאיה, הדקות אוזלות בזמן ששתיכן עדיין מנחשות בחשיכה, וחבל הצלילה מתרפה בידיה של
      שומרת הקו — הדבר הנורא ביותר ששומרת קו יכולה להרגיש. למטה על הקורמורן הפנס כבה
      והקור נכנס. גאס נוגע בחבל באפו, פעם אחת, ומסתובב אל פני המים לבד. המפרץ כבר שמר
      אוניות בעבר. יש לו סבלנות.`,
    retryLabel: 'נסי את העומק הזה שוב (15:00)',
    restartLabel: 'צללי אל השבר מחדש',
  },
  restartConfirm: 'מאיה, לנטוש את הצלילה הזו ולהתחיל מחדש? כל ההתקדמות בקצה הזה של החבל תאבד.',
};

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.add('hidden'));
  $(id).classList.remove('hidden');
}

/** Enter the game as a given role, resuming if that role has a save. */
function enterRole(role) {
  setRole(role);
  configureSave(saveKeyForRole());
  showScreen('#game-screen');
  if (hasSave()) { loadState(); startRun(true); }
  else { resetState(); startRun(false); }
}

function showRoleScreen() {
  toggleResume('diver', savedFor('p1'));
  toggleResume('tender', savedFor('p2'));
  showScreen('#role-screen');
}

function savedFor(role) {
  try {
    const raw = localStorage.getItem(`deep-six-${role}-save-v1`);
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
  slug: 'deep-six',
  roles: [
    { id: 'p1', who: 'מאיה', label: 'הצוללת (על השבר)' },
    { id: 'p2', who: 'ברונו', label: 'הסירה (למעלה)' },
  ],
  setRole,
  getRole,
  saveKeyForRole,
  collectiblesByRoom: {
    0: [{ role: 'p1', id: 'mark_a' }],
    1: [{ role: 'p2', id: 'mark_s' }],
    2: [{ role: 'p1', id: 'mark_c' }],
    3: [{ role: 'p2', id: 'mark_e' }],
    4: [{ role: 'p1', id: 'mark_n' }],
    5: [{ role: 'p2', id: 'mark_d' }],
  },
  howSoloHtml: `
    <p><strong>הרפתקת צלילה לשחקנית יחידה למאיה שקד ולברונו!</strong> מאיה חוקרת את שבר האונייה במצולות, וברונו משגיח על הציוד והמפות מעל הגלים.</p>
    <p><strong>דילוג מהיר על החבל.</strong> לחצי בסרגל העליון כדי לעבור בכל רגע בין <strong>הצוללת</strong> במעמקים ל<strong>סירה</strong> שעל פני המים — מה שמוצאים למעלה פותח את מה שממתין למטה.</p>
    <p><strong>תגי העומק.</strong> אספי את ששת תגי הפליז משתי העמדות ללוח הצלילה כדי לעלות בבטחה בפרק הסיום.</p>`,
});

if (solo.solo) {
  CONFIG.onBeforeAdvance = solo.onBeforeAdvance;
  CONFIG.onRoomAdvance = solo.onRoomAdvance;
  CONFIG.journalEmpty = 'לוח הצלילה עוד נקי, מאיה. כל קריאה, מפה ועמוד צופן שתבחני בין שבר האונייה לסיפון ההצלה יישמרו כאן — יחד עם ששת תגי העומק מפליז.';
  CONFIG.victory.story = `מאיה שקד, מכלי האיזון פולטים שאגת כסף, מילת העלייה משחררת את השסתומים
    בכל תחנה, והמים השחורים מחווירים לאפור, לירוק ולקרני השמש. את פורצת אל פני המים
    וצמוד לדופן הסירה יושב ברונו עם זנב זקוף ועיניים ירוקות מנצנצות — ואיתך עולה
    פעמון הברונזה של הקורמורן אל האור. משימת מאיה וברונו הושלמה.`;
  CONFIG.defeat.story = `מאיה, האוויר דועך בזמן שהמצולות מסתירות את סימני ההצלה — אבל למעלה על הסיפון
    ברונו מושך בחבל היטב וממתין לעלייה הבאה שלך.`;
  CONFIG.restartConfirm = 'מאיה, לנטוש את הצלילה הזו ולהתחיל מחדש מראש החבל?';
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
      title: 'איך משחקות — שני אנשי צוות (?coop=1)',
      html: `<p><strong>מצב דו-שחקניות, מאיה.</strong> צוללת על שבר האונייה ושומרת קו על הסירה.</p>`,
      buttons: [{ label: 'חזרה', class: 'btn-ghost' }, { label: 'לבשי חליפה', class: 'btn-primary', onClick: showRoleScreen }],
    });
  });
}
$('#btn-role-back').addEventListener('click', backToTitle);
$('#pick-diver').addEventListener('click', () => enterRole('p1'));
$('#pick-tender').addEventListener('click', () => enterRole('p2'));

