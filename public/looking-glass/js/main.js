// THE LOOKING GLASS — boot, role selection & per-game configuration.
// Two-player asymmetric co-op: P1 keeps The Waking Side (the real manor); P2 is
// on The Glass Side (inside the mirror, reversed). Each lock's answer is on the
// partner's screen. The finale word is spelled backwards by the glass.

import { configureSave, hasSave, loadState, resetState } from '../../shared/js/state.js';
import { initEngine, startRun, teardown, retryCurrentRoom, game } from '../../shared/js/engine.js';
import { GUS } from './gus.js';
import { setRole, getRole, saveKeyForRole } from './role.js';
import { setupSoloRelay } from '../../shared/js/solo-relay.js';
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

const solo = setupSoloRelay({
  slug: 'looking-glass',
  roles: [
    { id: 'p1', who: 'מאיה', label: 'צד הערות (האחוזה)' },
    { id: 'p2', who: 'ברונו', label: 'צד המראה (הפוך)' },
  ],
  setRole,
  getRole,
  saveKeyForRole,
  collectiblesByRoom: {
    0: [{ role: 'p1', id: 'shard_r' }],
    1: [{ role: 'p2', id: 'shard_e' }],
    2: [{ role: 'p1', id: 'shard_v' }],
    3: [{ role: 'p2', id: 'shard_l' }],
    4: [{ role: 'p1', id: 'shard_i' }],
    5: [{ role: 'p2', id: 'shard_s' }],
  },
  howSoloHtml: `
    <p><strong>הרפתקת שחקנית יחידה למאיה שקד ולברונו!</strong> תוכלי לחקור את שני צדי האחוזה לבד, בלי שני מכשירים.</p>
    <p><strong>מעבר מראה חכם.</strong> בסרגל העליון עברי בכל רגע בין <strong>צד הערות</strong> (שבו מאיה נמצאת) ל<strong>צד המראה</strong> (שם ברונו מזנק בין ההשתקפויות ההפוכות). פתק בצד אחד הוא המפתח לצד השני.</p>
    <p><strong>שברי המראה.</strong> אספי שישה שברים משני הצדדים — הם מצטרפים ליומן אחד, ובסוף הופכים את המילה שנקלטה במראה.</p>
    <p><strong>ברונו תמיד איתך.</strong> לחצי על הדמות בפינה לשלושה רמזים בכל חדר.</p>`,
});

if (solo.solo) {
  CONFIG.onBeforeAdvance = solo.onBeforeAdvance;
  CONFIG.onRoomAdvance = solo.onRoomAdvance;
  CONFIG.journalEmpty = 'עדיין לא נרשם דבר, מאיה. כל פתק, צופן וקריאה שתבחני מצד הערות או מצד המראה יישמרו כאן — יחד עם ששת רסיסי המראה שתאספי עם ברונו לפני עלות השחר.';
  CONFIG.victory.story = `מאיה שקד, מסגרת המראה הופכת קרה ואז חמימה, והכסף הופך למים שקופים. בין
    החדר האמיתי להשתקפות שבתוך הזכוכית, ברונו חוזר ופוסע ישר אל זרועותייך עם זנב מורם
    וכפפות לבנות יבשות לגמרי, כאילו חצייה של מראות היא דבר שבשגרה בשבילו. השחר מאיר מראה
    רגילה באחוזה. ברונו כבר מסתלסל בריבוע שמש חם על השטיח.`;
  CONFIG.defeat.story = `מאיה, האור האפור הראשון נוגע במראה והזכוכית נסדקת — אבל ברונו כבר מצמיד כפה
    לבנה לזכוכית ושומר על המעבר פתוח לעוד ניסיון. עברי שוב על שני הצדדים מהר יותר.`;
  CONFIG.restartConfirm = 'מאיה, לנטוש את הלילה הזה ולהתחיל מחדש משני צדי המראה?';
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
      title: 'איך משחקות — שתי השתקפויות (?coop=1)',
      html: `
        <p><strong>משחק שיתופי לשניים, מאיה.</strong> משחקים על שני מכשירים בין צד הערות לצד המראה.</p>`,
      buttons: [{ label: 'חזרה', class: 'btn-ghost' }, { label: 'גשי אל המראה', class: 'btn-primary', onClick: showRoleScreen }],
    });
  });
}
$('#btn-role-back').addEventListener('click', backToTitle);
$('#pick-waking').addEventListener('click', () => enterSide('p1'));
$('#pick-glass').addEventListener('click', () => enterSide('p2'));

