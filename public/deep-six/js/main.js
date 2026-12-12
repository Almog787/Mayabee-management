// DEEP SIX — boot, role selection & per-game configuration.
// Two-player asymmetric co-op: the player picks an end of the dive line
// (Diver = P1 on the wreck / Tender = P2 on the boat); every scene renders that
// role's variant. No networking — the co-op is enforced by design (each lock's
// answer lives on the other crew member's screen).

import { configureSave, hasSave, loadState, resetState } from '../../shared/js/state.js';
import { initEngine, startRun, teardown, retryCurrentRoom, game } from '../../shared/js/engine.js';
import { GUS } from './gus.js';
import { setRole, saveKeyForRole, isDiver } from './role.js';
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
$('#pick-diver').addEventListener('click', () => enterRole('p1'));
$('#pick-tender').addEventListener('click', () => enterRole('p2'));

$('#btn-how').addEventListener('click', () => {
  game.dialog({
    title: 'איך משחקות — שני אנשי צוות',
    html: `
      <p><strong>זהו משחק שיתופי לשניים, מאיה.</strong> משחקים על שני מכשירים (או שתי לשוניות
      דפדפן). אחת מכן היא <strong>הצוללת</strong> (שחקנית 1), למטה על שבר האונייה; השנייה
      היא <strong>שומרת הקו</strong> (שחקנית 2), למעלה על הסירה. הישארו בשיחה או באותו חדר —
      תדברו כל הזמן.</p>
      <p><strong>כל אחת רואה רק חצי.</strong> בכל זירה, הקוד, הכיוון או הקריאה שפותחים את
      המנעול <em>שלך</em> מופיעים על המסך של <em>השותפה שלך</em> — ושלה על שלך. תארו בקול
      מה אתן רואות; זה כל המשחק.</p>
      <p><strong>שעה אחת של אוויר.</strong> כשהשעון מגיע ל-00:00 הצלילה אבודה. שני הצדדים
      חייבים לסיים כדי שתעלו יחד לפני המים.</p>
      <p><strong>הסתכלי על הכול.</strong> אזורים זוהרים ניתנים לבחינה; הכול נרשם בלוח הצלילה
      (למעלה), כולל תגי העומק מפליז — כל אחת תחזיק רק שלושה, ומילת העלייה דורשת את ששתם.</p>
      <p><strong>גאס.</strong> כלב הים שבפינה שוחה לאורך החבל שביניכן. שלושה רמזים בכל זירה:
      דחיפה קלה מהחבל (&minus;1:00), הכיוון (&minus;2:00), המסלול המלא (&minus;4:00). רמזים
      שכבר נפתחו נשארים זמינים בחינם.</p>
      <p><strong>ההתקדמות נשמרת אוטומטית</strong>, בנפרד לכל קצה של החבל.</p>`,
    buttons: [{ label: 'חזרה', class: 'btn-ghost' }, { label: 'לבשי חליפה', class: 'btn-primary', onClick: showRoleScreen }],
  });
});
