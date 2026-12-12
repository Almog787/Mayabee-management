// THE TOMB OF THE SCARAB — boot & per-game configuration.

import { configureSave, hasSave, loadState, resetState } from '../../shared/js/state.js';
import { initEngine, startRun, teardown, retryCurrentRoom, game } from '../../shared/js/engine.js';
import { GUS } from './gus.js';
import rooms from './rooms/index.js';

configureSave('tomb-of-the-scarab-save-v1');

const $ = (sel) => document.querySelector(sel);

const CONFIG = {
  assetBase: new URL('../', import.meta.url).href,   // <game>/ — makes art/ refs deploy-base-proof
  gusForm: GUS,
  journalTitle: 'פלטת הסופרת של מאיה',
  journalEmpty: 'פפירוס ריק שממתין לך, מאיה. כל הירוגליף שתקראי, כל משקולת, כוכב וקמע שתמצאי יועתקו לכאן — תזדקקי להם בדלת הכזב.',
  collectiblesTitle: 'קמעות הטקס',
  // Each amulet carries a sign (the chamber it came from), a bead count and a
  // letter. The false door's hollows are ordered by sign; the beads agree.
  collectibleToast: (e) => `קמע הועתק לפלטה שלך: סמל ${e.sign || '?'} · ${e.sun.rays} ${e.sun.rays === 1 ? 'חרוז' : 'חרוזים'} — "${e.sun.letter}"`,
  renderCollectible: (e) => `
    <svg viewBox="0 0 80 92" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="40" cy="38" rx="22" ry="28" fill="#2f6fb0" stroke="#f2d774" stroke-width="2.5"/>
      ${Array.from({ length: e.sun.rays }, (_, i) => `<circle cx="${40 - (e.sun.rays - 1) * 7 + i * 14}" cy="14" r="4.5" fill="#f2d774"/>`).join('')}
      <text x="40" y="48" text-anchor="middle" font-size="22" fill="#fdf3cf" font-family="Palatino Linotype, Georgia, serif">${e.sun.letter}</text>
      <text x="40" y="86" text-anchor="middle" font-size="11" fill="#e8d9b0" font-family="Palatino Linotype, Georgia, serif">${e.sign || ''}</text>
    </svg>
    <div class="journal-sun-cap">${e.sun.rays} ${e.sun.rays === 1 ? 'חרוז' : 'חרוזים'} &middot; ${e.sign ? `סמל ${e.sign} &middot; ` : ''}${e.title}</div>`,
  ambience: 'crypt',
  victory: {
    title: 'לצאת לאור היום',
    heading: 'הצלחת להימלט, מאיה!',
    art: 'art/end-win.mp4',
    poster: 'art/end-win.webp',
    story: `את הוגה את אות החיים, ודלת הכזב נזכרת לשם מה נועדה דלת.
      האבן חורקת פנימה אל קרן של שחר גולמי, והאוויר הלכוד של שלושת אלפים שנה פורץ על פנייך
      כמו נשימה עצורה שהשתחררה. את מטפסת אל אור מדבר אדום — חיה, שלמה — ומאחורייך
      החרפושית מתיישבת חזרה על לב קר, מלאכתה הושלמה.`,
  },
  defeat: {
    title: 'הקבר שומר אותך',
    heading: 'האוויר אוזל',
    art: 'art/end-lose.mp4',
    poster: 'art/end-lose.webp',
    story: `המנורה מהבהבת ונכבית, והחשיכה רוכנת קרוב יותר. הטקסים לא הושלמו, דלת הכזב
      נשארת קיר, והקבר עושה את מה שקברים נבנים לעשות. ובכל זאת ליד אוזנך, קטן וזהוב ושליו,
      נשמע קול: <em>"עדיין לא, מאיה. נשמי. נתחיל שוב — הקירות לא זזו, וכך גם את."</em>`,
    retryLabel: 'נשמי שוב (החדר הזה, 15:00)',
    restartLabel: 'התעוררי שוב בכניסה',
  },
  restartConfirm: 'מאיה, האם לנטוש את הטקסים ולהתעורר שוב בכניסה החתומה? כל מה שקראת יאבד.',
};

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.add('hidden'));
  $(id).classList.remove('hidden');
}

function beginNewGame() {
  showScreen('#game-screen');
  startRun(false);
}

function continueGame() {
  const loaded = loadState();
  if (!loaded) { beginNewGame(); return; }
  showScreen('#game-screen');
  startRun(true);
}

function backToTitle() {
  teardown();
  showScreen('#title-screen');
  $('#btn-continue').classList.toggle('hidden', !hasSave());
}

initEngine(rooms, {
  config: CONFIG,
  onEnd(action) {
    teardown();
    if (action === 'restart') {
      resetState();
      beginNewGame();
    } else if (action === 'retry') {
      retryCurrentRoom();
    } else {
      backToTitle();
    }
  },
});

$('#btn-new-game').addEventListener('click', () => {
  if (hasSave()) {
    game.dialog({
      title: 'להתעורר מחדש?',
      html: '<p>ירידה קודמת לקבר עדיין שמורה בזיכרון הקבר, מאיה. התעוררות חדשה תמחק אותה.</p>',
      buttons: [
        { label: 'המשיכי במקום זאת', class: 'btn-ghost', onClick: continueGame },
        { label: 'התעוררות חדשה', class: 'btn-primary', onClick: () => { resetState(); beginNewGame(); } },
      ],
    });
  } else {
    beginNewGame();
  }
});

$('#btn-continue').addEventListener('click', continueGame);

$('#btn-how').addEventListener('click', () => {
  game.dialog({
    title: 'איך משחקים',
    html: `
      <p><strong>את לכודה בפנים, מאיה.</strong> הכניסה קרסה והאוויר אוזל.
      הימלטי דרך חמישה חדרים על ידי השלמת טקסי הקבורה שהקירות מתארים.</p>
      <p><strong>בחני הכול.</strong> הזיזי את הסמן מעל כל סצנה (בטלפון, הקישי על מקום ריק) — אזורים זוהרים
      ניתנים לבדיקה. כל חידה פתירה מתוך מה שמצויר, חרוט או נשקל בתוך הקבר הזה. אין צורך בידע חיצוני.</p>
      <p><strong>הפלטה שלך.</strong> פריטים מופיעים למטה. לחצי על פריט להחזיק אותו, ואז לחצי על
      מקום בסצנה כדי להשתמש בו — או לחצי על פריט שני לשילוב ביניהם.</p>
      <p><strong>היומן שלך.</strong> כל הירוגליף וקמע שתבחני מועתקים לפלטת הסופרת (למעלה).
      כל קמע נושא מספר חרוזים ואות — דלת הכזב תבקש אותם.</p>
      <p><strong>גאס.</strong> חרפושית הזהב בפינה היא גאס, המונח על לב הפרעה.
      הוא עוזר כשאת תקועה: דחיפה (&minus;1:00), השיטה (&minus;2:00), הפתרון (&minus;4:00). רמזים שנפתחו זמינים חינם.</p>
      <p><strong>ההתקדמות נשמרת אוטומטית.</strong> סגרי את הדף וחזרי; הקבר ממתין.</p>`,
    buttons: [{ label: 'הבנתי', class: 'btn-primary' }],
  });
});

$('#btn-continue').classList.toggle('hidden', !hasSave());
