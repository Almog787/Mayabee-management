// THE VAULT — boot, role selection & per-game configuration.
// A four-handed co-op heist: each player opens the game on their own device and
// picks a station. Every scene each player has their own lock, and the code that
// opens it is on the crewmate-before-you's screen. No networking; the co-op is
// enforced by the cross-read.

import { configureSave, hasSave, loadState, resetState } from '../../shared/js/state.js';
import { initEngine, startRun, teardown, retryCurrentRoom, game } from '../../shared/js/engine.js';
import { GUS } from './gus.js';
import { setRole, getRole, saveKeyForRole, ROLES } from './role.js';
import { setupSoloRelay } from '../../shared/js/solo-relay.js';
import { chipCard } from './crewkit.js';
import rooms from './rooms/index.js';

const $ = (sel) => document.querySelector(sel);

const CONFIG = {
  gusForm: GUS,
  journalTitle: 'תיק המבצע',
  ambience: 'heist',
  collectibleSfx: 'clank',
  journalEmpty: 'התיק עוד דק, מאיה. כל קוד שתקראי, ארון שתפרצי וחפץ שתבחני יירשמו כאן — יחד עם אסימוני הבוכנה מפליז שתשמרי. כל אחת מכן תחזיק רק כמה מהם: הכספת בסוף דורשת את כל השישה, לפי הסדר.',
  collectiblesTitle: 'אסימוני בוכנה',
  renderCollectible: chipCard,
  collectibleToast: (e) => `אסימון בוכנה נאסף: #${e.sun.rays} — "${e.sun.letter}"`,
  victory: {
    art: 'art/end-win.mp4',
    poster: 'art/end-win.webp',
    title: 'בריחה נקייה',
    heading: 'הדלת נפתחת',
    story: `מאיה שקד, שש בוכנות צונחות כאחת והגלגל מסתובב חלק וחופשי. הכספת נאנחת ונפתחת
      על יותר כסף שקט מכפי שמי מכן תודה שספרה, וכל מצלמה בבניין עדיין מריצה לופ של חדר
      ריק. לא פרצתן את זה כי הייתן הפורצות הכי טובות, או אשת החוטים הכי טובה, או הפנים
      ליד השולחן — פרצתן כי אף אחת מכן לא ראתה את המספרים של עצמה, ובטחתן בחברה לצוות שכן
      ראתה. אי שם בחלל הקיר חמוס חומק החוצה לפניכן אל הסמטה ואל הבוקר הקר. חלקו את זה
      לארבע. אף מילה. בריחה נקייה.`,
  },
  defeat: {
    art: 'art/end-lose.mp4',
    poster: 'art/end-lose.webp',
    title: 'נתפסתן',
    heading: 'מנעול הזמן נדרך מחדש',
    story: `מאיה, השעון מקדים אתכן. מנעול הזמן של הכספת מתגלגל וננעל, הבריחים מתיישבים
      ללילה, ואי שם למעלה ניידת סיור סוף-סוף מקיפה בחזרה את הבלוק. לתוכנית לא הייתה
      חסרה יד טובה — הייתה חסרה לה דקה, ומילה שלא עברה בזמן מצד לצד. גאס כבר נעלם. כדאי
      שגם אתן.`,
    retryLabel: 'עבדי על החדר הזה שוב (15:00)',
    restartLabel: 'בחני את השוד מההתחלה',
  },
  restartConfirm: 'מאיה, ללכת ולתכנן את כל המבצע מחדש? כל ההתקדמות בעמדה הזו תאבד.',
};

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.add('hidden'));
  $(id).classList.remove('hidden');
}

/** Enter the heist as a given station, resuming if that station has a save. */
function enterStation(role) {
  setRole(role);
  configureSave(saveKeyForRole());
  showScreen('#game-screen');
  if (hasSave()) { loadState(); startRun(true); }
  else { resetState(); startRun(false); }
}

function savedFor(role) {
  try {
    const raw = localStorage.getItem(`the-vault-${role}-save-v1`);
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
  slug: 'the-vault',
  roles: [
    { id: 'p1', who: 'מאיה', label: 'הפורצת (דלת הכספת)' },
    { id: 'p2', who: 'ברונו', label: 'ארון האבטחה' },
    { id: 'p3', who: 'מאיה', label: 'קומת המנהל' },
    { id: 'p4', who: 'ברונו', label: 'הוואן מעבר לרחוב' },
  ],
  setRole,
  getRole,
  saveKeyForRole,
  collectiblesByRoom: {},
  howSoloHtml: `
    <p><strong>מבצע כספת לשחקנית יחידה למאיה שקד ולברונו!</strong> המבצע שבמקור דרש ארבע שחקניות מונגש כעת כולו ממסך אחד.</p>
    <p><strong>שליטה מלאה בארבע העמדות.</strong> בסרגל העליון עברי בכל רגע בין <strong>דלת הכספת</strong>, <strong>ארון האבטחה</strong>, <strong>קומת המנהל</strong> ו<strong>הוואן</strong>. בכל זירה העמדה הבאה במעגל מחזיקה את הקוד לעמדה הנוכחית.</p>
    <p><strong>התקדמות משותפת.</strong> כל מנעול שתפתחי וכל אסימון שתאספי נשמרים אוטומטית בתיק אחד משותף.</p>`,
});

if (solo.solo) {
  CONFIG.onBeforeAdvance = solo.onBeforeAdvance;
  CONFIG.onRoomAdvance = solo.onRoomAdvance;
  CONFIG.journalEmpty = 'התיק עוד דק, מאיה. כל קוד שתקראי, ארון שתפרצי ואסימון בוכנה שתאספי מארבע העמדות יירשמו כאן יחד למען הפריצה הסופית.';
  CONFIG.victory.story = `מאיה שקד, שש בוכנות צונחות כאחת והגלגל מסתובב חלק וחופשי. הכספת נפתחת
    על שלל שקט בזמן שכל מצלמות הבניין עדיין מקרינות מסדרון ריק. מאיה וברונו חומקים
    בזריזות מתוך תשתית הכספת החוצה אל הסמטה — פעולה אחת מדויקת, נקייה וחרישית.`;
  CONFIG.defeat.story = `מאיה, מנעול הזמן נדרך לפני שהארבעה התאחדו — אבל ברונו כבר מכין את הכלים מחדש
    ומחכה לעוד ריצה חלקה.`;
  CONFIG.restartConfirm = 'מאיה, ללכת ולתכנן את כל מבצע הכספת מחדש בכל העמדות?';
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
      title: 'איך משחקות — ארבע ידיים (?coop=1)',
      html: `<p><strong>מצב קבוצתי שמור, מאיה.</strong> ארבע עמדות על מכשירים נפרדים: הפורצת, אשת החוטים, אשת הפנים והנהגת.</p>`,
      buttons: [{ label: 'חזרה', class: 'btn-ghost' }, { label: 'בחרי עמדה', class: 'btn-primary', onClick: showRoleScreen }],
    });
  });
}
$('#btn-role-back').addEventListener('click', backToTitle);
Object.keys(ROLES).forEach(role => {
  const btn = document.querySelector(`#pick-${role}`);
  if (btn) btn.addEventListener('click', () => enterStation(role));
});

