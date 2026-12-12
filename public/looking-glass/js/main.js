// THE LOOKING GLASS — boot, role selection & per-game configuration.
// Two-player asymmetric co-op: P1 keeps The Waking Side (the real manor); P2 is
// on The Glass Side (inside the mirror, reversed). Each lock's answer is on the
// partner's screen. The finale word is spelled backwards by the glass.

import { configureSave, hasSave, loadState, resetState } from '../../shared/js/state.js';
import { initEngine, startRun, teardown, retryCurrentRoom, game } from '../../shared/js/engine.js';
import { GUS } from './gus.js';
import { setRole, saveKeyForRole } from './role.js';
import rooms from './rooms/index.js';

const $ = (sel) => document.querySelector(sel);

// A mirror-shard journal card: a jagged silvered shard bearing a number + letter.
function shardCard(e) {
  const n = e.sun.rays;
  return `<svg viewBox="0 0 80 92" xmlns="http://www.w3.org/2000/svg">
      <polygon points="16,10 60,4 70,40 52,84 20,72 8,38" fill="rgba(159,168,189,0.10)"
        stroke="#c9ccd6" stroke-width="2"/>
      <polygon points="16,10 60,4 40,44" fill="rgba(232,235,242,0.10)"/>
      <line x1="40" y1="44" x2="70" y2="40" stroke="#9fa8bd" stroke-width="1" opacity="0.6"/>
      <line x1="40" y1="44" x2="20" y2="72" stroke="#9fa8bd" stroke-width="1" opacity="0.6"/>
      <text x="40" y="40" text-anchor="middle" font-size="17" fill="#dfe6f2"
        font-family="Consolas, monospace" font-weight="bold">${n}</text>
      <text x="40" y="66" text-anchor="middle" font-size="22" fill="#e8ebf2"
        font-family="Georgia, serif">${e.sun.letter}</text>
    </svg>
    <div class="journal-sun-cap">רסיס ${n} &middot; "${e.sun.letter}"</div>`;
}

const CONFIG = {
  gusForm: GUS,
  journalTitle: 'השתקפויות',
  ambience: 'manor',
  journalEmpty: 'עדיין לא נרשם דבר, מאיה. כל פתק, צופן וקריאה שתבחני יועתקו לכאן — יחד עם רסיסי המראה שתמצאי. כל אחת מכן תחזיק רק שלושה רסיסים: הזכוכית שומרת את שמה האמיתי הפוך, כך שבסוף תצטרכו לאחד את כל השישה, לסדר לפי המספרים ולהפוך את המילה.',
  collectiblesTitle: 'רסיסי מראה',
  renderCollectible: shardCard,
  collectibleToast: (e) => `רסיס מראה נשמר: מספר ${e.sun.rays} — "${e.sun.letter}"`,
  victory: {
    art: 'art/end-win.mp4',
    poster: 'art/end-win.webp',
    title: 'מבעד לזכוכית',
    heading: 'המראה מחזירה אתכן',
    story: `מאיה שקד, מסגרת המראה הופכת קרה, ואז חמימה, והכסף הופך למים. בצד הערות
      יד נשלחת אל תוך הזכוכית; בצד המראה יד נשלחת החוצה — ואלו אותן שתי ידיים, נפגשות
      בתפר הדק והבוהק שבו חתול שחור יושב כל הזמן באדישות גמורה, כאילו הוא תכנן הכול.
      ההשתקפות פוסעת בחזרה אל החדר. השחר מאיר מראה רגילה. אי שם בבית, גאס כבר ישן
      בריבוע חם של אור בוקר.`,
  },
  defeat: {
    art: 'art/end-lose.mp4',
    poster: 'art/end-lose.webp',
    title: 'שחר',
    heading: 'הזכוכית נשברת',
    story: `מאיה, האור האפור הראשון נוגע במראה והכסף נסדק כמו קרח על אגם באביב — מאה
      סדקים דקיקים, ומאחוריהם פנים שהן שלך, נסוגות לאחור. גאס מצמיד כפה אחת שטוחה לזכוכית
      מהצד הרחוק. <em>"בפעם הבאה,"</em> נדמה שהוא אומר, <em>"דברו מהר יותר."</em>`,
    retryLabel: 'נסי את החדר הזה שוב (15:00)',
    restartLabel: 'התחילי את הלילה מחדש',
  },
  restartConfirm: 'מאיה, לנטוש את הלילה הזה ולהתחיל מחדש? כל ההתקדמות בצד הזה של המראה תאבד.',
};

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.add('hidden'));
  $(id).classList.remove('hidden');
}

function enterSide(role) {
  setRole(role);
  configureSave(saveKeyForRole());
  showScreen('#game-screen');
  if (hasSave()) { loadState(); startRun(true); }
  else { resetState(); startRun(false); }
}

function savedFor(role) {
  try {
    const raw = localStorage.getItem(`looking-glass-${role}-save-v1`);
    if (!raw) return false;
    const s = JSON.parse(raw);
    return s && s.started && !s.finished;
  } catch { return false; }
}

function toggleResume(which, on) {
  const el = document.querySelector(`.role-card-resume[data-resume="${which}"]`);
  if (el) el.classList.toggle('hidden', !on);
}

function showRoleScreen() {
  toggleResume('waking', savedFor('p1'));
  toggleResume('glass', savedFor('p2'));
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
$('#pick-waking').addEventListener('click', () => enterSide('p1'));
$('#pick-glass').addEventListener('click', () => enterSide('p2'));

$('#btn-how').addEventListener('click', () => {
  game.dialog({
    title: 'איך משחקות — שתי השתקפויות',
    html: `
      <p><strong>משחק שיתופי לשניים, מאיה.</strong> משחקים על שני מכשירים. אחת שומרת על
      <strong>צד הערות</strong> (שחקנית 1, האחוזה האמיתית); השנייה נמצאת ב<strong>צד המראה</strong>
      (שחקנית 2, בתוך המראה, שם הכול מופיע הפוך). הישארו בשיחה — תדברו לאורך כל המשחק.</p>
      <p><strong>כל אחת רואה רק חצי.</strong> בכל חדר, המילה, המספר או הקריאה שפותחים את
      המנעול <em>שלך</em> מופיעים על המסך של <em>השותפה שלך</em>. המראה מציגה דברים לאחור,
      אז קראו בזהירות ותארו במדויק מה אתן רואות.</p>
      <p><strong>שעה אחת.</strong> עם שחר הזכוכית נשברת ומי שבפנים אבודה. שני הצדדים חייבים
      לסיים כדי שההשתקפות תחזור הביתה.</p>
      <p><strong>הסתכלי על הכול.</strong> אזורים זוהרים ניתנים לבחינה; הכול נרשם בהשתקפויות
      (למעלה), כולל רסיסי המראה — כל אחת תחזיק רק שלושה, והמילה האחרונה דורשת את ששתם.</p>
      <p><strong>גאס.</strong> החתול השחור שבפינה עובר דרך מראות כמו דרך דלתות. שלושה רמזים
      בכל חדר: מצמוץ איטי (&minus;1:00), ריח השביל (&minus;2:00), כל הדרך החוצה (&minus;4:00).
      רמזים שכבר נפתחו נשארים זמינים בחינם.</p>
      <p><strong>ההתקדמות נשמרת אוטומטית</strong>, בנפרד לכל צד.</p>`,
    buttons: [{ label: 'חזרה', class: 'btn-ghost' }, { label: 'גשי אל המראה', class: 'btn-primary', onClick: showRoleScreen }],
  });
});
