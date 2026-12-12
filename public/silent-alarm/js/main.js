// SILENT ALARM — boot, role selection & per-game configuration.
// Two-player asymmetric co-op heist: the player picks a role (The Hand = P1,
// inside the museum / The Eye = P2, in the van); every room renders that role's
// variant. No networking — the co-op is enforced by design (each lock's answer
// lives on the other player's screen).

import { configureSave, hasSave, resetState } from '../../shared/js/state.js';
import { initEngine, startRun, teardown, retryCurrentRoom, game } from '../../shared/js/engine.js';
import { GUS } from './gus.js';
import { setRole, saveKeyForRole } from './role.js';
import rooms from './rooms/index.js';

const $ = (sel) => document.querySelector(sel);

// A vault-pin journal card: a steel/brass tumbler pin stamped with a position
// number (1-6) and a digit (0-9). Reuses the shared 'sun' collectible slot:
// sun.rays = position, sun.letter = the digit as a string.
function pinCard(e) {
  const pos = e.sun.rays;
  const digit = e.sun.letter;
  return `<svg viewBox="0 0 80 92" xmlns="http://www.w3.org/2000/svg">
      <rect x="28" y="12" width="24" height="46" rx="7" fill="#20303a" stroke="#57d6e6" stroke-width="1.6"/>
      <rect x="33" y="18" width="14" height="34" rx="4" fill="rgba(87,214,230,0.08)"/>
      <rect x="24" y="6" width="32" height="12" rx="3" fill="#2b3d48" stroke="#c9a227" stroke-width="1.4"/>
      <text x="40" y="42" text-anchor="middle" font-size="20" fill="#7cffb2"
        font-family="Consolas, monospace" font-weight="bold">${digit}</text>
      <circle cx="40" cy="70" r="12" fill="none" stroke="#c9a227" stroke-width="1.6"/>
      <text x="40" y="75" text-anchor="middle" font-size="13" fill="#e8c85a"
        font-family="Consolas, monospace" font-weight="bold">${pos}</text>
    </svg>
    <div class="journal-sun-cap">פין ${pos} &middot; "${digit}"</div>`;
}

const CONFIG = {
  gusForm: GUS,
  journalTitle: 'תיק המבצע',
  ambience: 'heist',
  journalEmpty: 'התיק עוד דק, מאיה. כל קוד, שרטוט, שידור ופתק שתבחני מועתקים לכאן — יחד עם פיני הפלדה של הכספת שתשלפי. כל אחת מכן תחזיק רק שלושה פינים: כדי לקבוע את קומבינציית המאסטר בכספת, תצטרכו להקריא זו לזו את המספרים.',
  collectiblesTitle: 'פיני כספת',
  renderCollectible: pinCard,
  collectibleToast: (e) => `פין כספת נשלף: מיקום ${e.sun.rays} — ספרה "${e.sun.letter}"`,
  victory: {
    art: 'art/end-win.mp4',
    poster: 'art/end-win.webp',
    title: 'הימלטות נקייה',
    heading: 'הציפור עפה לדרכה',
    story: `מאיה שקד, הדלת האחרונה נפתחת על הקוד הראשי ששני התיקים שלכן הרכיבו, והאזעקה
      השקטה נשארת בדיוק כזאת — שקטה. אי שם מעבר לרציף הפריקה חוט שהלקוח הטמין מפעיל
      מעגל שגאס כרסם למוות שלושה חדרים קודם, ולא קורה דבר. הזמיר של לארקספור נכנס
      לתיק, קר וכבד ושר לאף אחד. אתן יוצאות בדרך שהעכברוש מיפה, לא בדלת שהשאירו
      לכן פתוחה. שני מסכים. שתי שחקניות. מספר אחד שאף אחת לא יכלה לקרוא לבד. נעלמתן
      לפני השחר, ונקי לגמרי.`,
  },
  defeat: {
    art: 'art/end-lose.mp4',
    poster: 'art/end-lose.webp',
    title: 'נתפסתן',
    heading: 'כל הדלתות ננעלות בבת אחת',
    story: `מאיה, השעון מגיע לשש לפני שאתן מוצאות את המספר, והבניין עונה בדרך היחידה שהוא
      מכיר — כל בריח נטרק בבת אחת, שקט כמו נשימה עצורה, ולאזעקה השקטה יש סוף-סוף קול.
      למטה בחשיכה גאס קופא על תעלת האוורור, עין בהירה אחת אלייך, ומחכה. מי שדיברה
      אלייך באוזן השתתקה. וכך, כעת, גם המוזיאון.`,
    retryLabel: 'עבדי על החדר הזה שוב (15:00)',
    restartLabel: 'התחילי את הלילה מחדש',
  },
  restartConfirm: 'מאיה, ללכת ולהתחיל את כל המבצע מחדש? כל ההתקדמות בצד הזה של הקו תאבד.',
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
  if (hasSave()) startRun(true);
  else { resetState(); startRun(false); }
}

function showRoleScreen() {
  toggleResume('hand', savedFor('p1'));
  toggleResume('eye', savedFor('p2'));
  showScreen('#role-screen');
}

function savedFor(role) {
  try {
    const raw = localStorage.getItem(`silent-alarm-${role}-save-v1`);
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
$('#pick-hand').addEventListener('click', () => enterRole('p1'));
$('#pick-eye').addEventListener('click', () => enterRole('p2'));

$('#btn-how').addEventListener('click', () => {
  game.dialog({
    title: 'איך משחקות — שתיים על הקו',
    html: `
      <p><strong>זהו משחק שיתופי לשניים, מאיה.</strong> משחקים על שני מכשירים (או שתי לשוניות
      דפדפן). אחת מכן היא <strong>היד</strong> (שחקנית 1), בתוך המוזיאון עם הידיים על
      המנעולים; השנייה היא <strong>העין</strong> (שחקנית 2), בוואן עם התוכניות הגנובות,
      מצלמות האבטחה וכל מערכות הבניין על מסך ירוק. הישארו בשיחה או באותו חדר — תדברו
      כל הזמן.</p>
      <p><strong>כל אחת רואה רק חצי.</strong> בכל זירה, הקוד, הכיוון או הקריאה שפותחים את
      המנעול <em>שלך</em> מופיעים על המסך של <em>השותפה שלך</em> — ושלה על שלך. תארו בקול
      מה אתן רואות; זה כל המשחק.</p>
      <p><strong>שעה אחת.</strong> כשמשמרת הבוקר מגיעה ב-00:00 המשימה נשרפת. שני הצדדים חייבים
      לסיים כדי שהזמיר יעוף.</p>
      <p><strong>הסתכלי על הכול.</strong> אזורים זוהרים ניתנים לבחינה; הכול נרשם בתיק המבצע
      (למעלה), כולל פיני הפלדה לכספת — כל אחת תחזיק רק שלושה, והקומבינציה הסופית דורשת את ששתם.</p>
      <p><strong>גאס.</strong> העכברוש שבפינה רץ בתוך הקירות האלה כבר שנים. שלושה רמזים בכל
      זירה: רטט של השפם (&minus;1:00), החוט למשוך (&minus;2:00), כל המהלך (&minus;4:00).
      רמזים שכבר נפתחו נשארים זמינים בחינם.</p>
      <p><strong>ההתקדמות נשמרת אוטומטית</strong>, בנפרד לכל צד.</p>`,
    buttons: [{ label: 'חזרה', class: 'btn-ghost' }, { label: 'צאי לעבודה', class: 'btn-primary', onClick: showRoleScreen }],
  });
});
