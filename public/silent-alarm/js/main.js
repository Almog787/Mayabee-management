// SILENT ALARM — boot, role selection & per-game configuration.
// Two-player asymmetric co-op heist: the player picks a role (The Hand = P1,
// inside the museum / The Eye = P2, in the van); every room renders that role's
// variant. No networking — the co-op is enforced by design (each lock's answer
// lives on the other player's screen).

import { configureSave, hasSave, resetState } from '../../shared/js/state.js';
import { initEngine, startRun, teardown, retryCurrentRoom, game } from '../../shared/js/engine.js';
import { GUS } from './gus.js';
import { setRole, getRole, saveKeyForRole } from './role.js';
import { setupSoloRelay } from '../../shared/js/solo-relay.js';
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

const solo = setupSoloRelay({
  slug: 'silent-alarm',
  roles: [
    { id: 'p1', who: 'מאיה', label: 'היד (באולמות)' },
    { id: 'p2', who: 'ברונו', label: 'העין (מסכי השליטה)' },
  ],
  setRole,
  getRole,
  saveKeyForRole,
  collectiblesByRoom: {
    0: [{ role: 'p1', id: 'pin_b' }],
    1: [{ role: 'p2', id: 'pin_a' }],
    2: [{ role: 'p1', id: 'pin_d' }],
    3: [{ role: 'p2', id: 'pin_c' }],
    4: [{ role: 'p1', id: 'pin_f' }],
    5: [{ role: 'p2', id: 'pin_e' }],
  },
  howSoloHtml: `
    <p><strong>שוד שקט בשחקנית יחידה למאיה שקד ולברונו!</strong> שלטי גם באולמות המוזיאון וגם במערכות האבטחה בלי שני מכשירים.</p>
    <p><strong>מעבר בין העמדות.</strong> לחצי בסרגל העליון כדי לדלג בין <strong>היד</strong> (בתוך האולם מול המנעול) לבין <strong>העין</strong> (שבה ברונו צופה בשרטוטים, מצלמות ולוח המפסקים).</p>
    <p><strong>פיני הכספת.</strong> אל תשכחי לשלוף את פין הפלדה בכל זירה (לפעמים אצל היד ולפעמים אצל העין). ששת הפינים יתאחדו אוטומטית בתיק שלך עבור הכספת הסופית.</p>`,
});

if (solo.solo) {
  CONFIG.onBeforeAdvance = solo.onBeforeAdvance;
  CONFIG.onRoomAdvance = solo.onRoomAdvance;
  CONFIG.journalEmpty = 'התיק עוד דק, מאיה. כל קוד, שרטוט, שידור ופתק שתבחני בין האולמות למסכי השליטה יירשם כאן — יחד עם ששת פיני הכספת של מאיה וברונו.';
  CONFIG.victory.story = `מאיה שקד, הדלת האחרונה נפתחת על הקומבינציה הראשית שהרכבת משני הצדדים, והאזעקה
    השקטה נותרת דוממת. החוט החשוד ליד רציף הפריקה כבר נחתך בזמן, והזמיר של לארקספור
    מחליק נקי אל התיק. ברונו צועד החוצה דרך תעלת השירות עם כפפות לבנות נקיות — מבצע
    של מאיה וברונו, חלק וללא עקבות לפני השחר.`;
  CONFIG.defeat.story = `מאיה, השעון פוגש את משמרת הבוקר לפני שהששת של הפינים התאחדה, והבריחים
    נסגרים. למטה ברונו עוצר לרגע על תעלת האוורור עם עיניים ירוקות ומרגיעות — יש עוד הזדמנות.`;
  CONFIG.restartConfirm = 'מאיה, ללכת ולהתחיל את המבצע מחדש בשתי העמדות?';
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
      title: 'איך משחקות — שתיים על הקו (?coop=1)',
      html: `<p><strong>מצב דו-שחקניות, מאיה.</strong> אחת בתפקיד <strong>היד</strong> והשנייה <strong>העין</strong>.</p>`,
      buttons: [{ label: 'חזרה', class: 'btn-ghost' }, { label: 'צאי לעבודה', class: 'btn-primary', onClick: showRoleScreen }],
    });
  });
}
$('#btn-role-back').addEventListener('click', backToTitle);
$('#pick-hand').addEventListener('click', () => enterRole('p1'));
$('#pick-eye').addEventListener('click', () => enterRole('p2'));

