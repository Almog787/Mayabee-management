// THE GATE OF LIFE — boot & per-game configuration.

import { configureSave, hasSave, loadState, resetState } from '../../shared/js/state.js';
import { initEngine, startRun, teardown, retryCurrentRoom, game } from '../../shared/js/engine.js';
import { GUS } from './gus.js';
import rooms from './rooms/index.js';

configureSave('gate-of-life-save-v1');

const $ = (sel) => document.querySelector(sel);

// Small emblem glyphs scratched into the bone tesserae. Line-work in
// wax-dark browns on ivory; each reads at ~40px.
const EMBLEMS = {
  spear: `<path d="M22 58 L48 20 M48 20 l-2 10 M48 20 l-10 2" stroke="#6b5a3a" stroke-width="3.5" fill="none" stroke-linecap="round"/>`,
  net: `<path d="M20 24 q15 -8 30 0 M18 34 h34 M20 44 q15 8 30 0 M26 20 v30 M35 18 v34 M44 20 v30" stroke="#6b5a3a" stroke-width="2.2" fill="none" stroke-linecap="round"/>`,
  'egg-helm': `<path d="M23 48 v-12 a12 14 0 0 1 24 0 v12 z" fill="none" stroke="#6b5a3a" stroke-width="3.5" stroke-linejoin="round"/><circle cx="30" cy="38" r="2.4" fill="#6b5a3a"/><circle cx="40" cy="38" r="2.4" fill="#6b5a3a"/>`,
  'fish-crest': `<path d="M18 38 q12 -12 26 0 q-12 12 -26 0 z M44 38 l8 -7 v14 z" fill="none" stroke="#6b5a3a" stroke-width="3" stroke-linejoin="round"/><circle cx="26" cy="37" r="2" fill="#6b5a3a"/>`,
  griffin: `<path d="M24 52 q-4 -16 8 -24 q4 -8 14 -6 l-4 6 l8 2 q-2 6 -10 6 q10 8 2 16" fill="none" stroke="#6b5a3a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="41" cy="27" r="1.8" fill="#6b5a3a"/>`,
  palm: `<path d="M35 56 V30 M35 32 q-12 -10 -16 -2 q10 0 16 4 M35 32 q12 -10 16 -2 q-10 0 -16 4 M35 26 q-8 -12 -2 -16 q2 8 4 14 M35 26 q8 -12 2 -16 q-2 8 -4 14" stroke="#6b5a3a" stroke-width="2.6" fill="none" stroke-linecap="round"/>`,
};

const EMBLEM_HE = {
  spear: 'חנית',
  net: 'רשת',
  'egg-helm': 'קסדת ביצה',
  'fish-crest': 'סמל הדג',
  griffin: 'גריפון',
  palm: 'ענף תמר',
};

// bone-tessera journal card: ivory tablet + class emblem + Felix's letter
function tesseraCard(e) {
  const glyph = EMBLEMS[e.sun.emblem] || '';
  const emName = EMBLEM_HE[e.sun.emblem] || e.sun.emblem.replace('-', ' ');
  return `<svg viewBox="0 0 80 92" xmlns="http://www.w3.org/2000/svg">
      <rect x="12" y="4" width="46" height="62" rx="8" fill="#e8dcc0" stroke="#a8946c" stroke-width="2"/>
      <rect x="16" y="8" width="38" height="54" rx="6" fill="none" stroke="#c9b98f" stroke-width="1"/>
      <g transform="translate(1,3)">${glyph}</g>
      <text x="40" y="88" text-anchor="middle" font-size="22" fill="#e8dcc0"
        font-family="Palatino Linotype, Georgia, serif">${e.sun.letter}</text>
    </svg>
    <div class="journal-sun-cap">${emName} &middot; ${e.title}</div>`;
}

const CONFIG = {
  assetBase: new URL('../', import.meta.url).href,   // <game>/ — makes art/ refs deploy-base-proof
  gusForm: GUS,
  journalTitle: 'לוחות השעווה של מאיה',
  ambience: 'crypt',
  journalEmpty: 'השעווה חלקה וממתינה לך, מאיה. כל כתובת, פנקס, שרטוט וטבלית עצם שתבחני ייחרטו כאן אוטומטית. הטבליות חשובות יותר מכפי שהן נראות.',
  collectiblesTitle: 'טבליות עצם',
  renderCollectible: tesseraCard,
  collectibleToast: (e) => `טבלית עצם נאספה: ${EMBLEM_HE[e.sun.emblem] || e.sun.emblem} — "${e.sun.letter}"`,
  victory: {
    art: 'art/end-win.mp4',
    poster: 'art/end-win.webp',
    title: 'חנינה (Missio)',
    heading: 'MISSIO — החיים ניתנו לך, מאיה!',
    story: `שער החיים נפתח אל אור יום לבן ושאגת קהל, ואת יוצאת מן הקולוסיאום
      דרך הדלת שנבנתה עבור אלה שחייהם ניצלו. קהל הפסטיבל מתפצל סביב אריה כדרכם של קהלים;
      איש אינו עוצר מישהי שהמשחקים כבר הספידו. מטה העץ של פליקס נח בחגורתך — הרווחת אותו ביושר.
      אי שם למעלה, החצוצרות קוראות למופע הצהריים אל חול שלא יקבל אותך. לצידך, קול שליו:
      <em>"צעדת היטב, מאיה. פליקס תמיד אמר שהדלת תעבוד. הוא מעולם לא טעה לגבי דלתות."</em>`,
  },
  defeat: {
    art: 'art/end-lose.mp4',
    poster: 'art/end-lose.webp',
    title: 'המעלית יורדת',
    heading: 'חול הזירה קורא לך',
    story: `אור לפידים, המשמר, ומעלית הכלוב העולה אל ריבוע לבן של אור יום שואג.
      המכונה פועלת בחלקלקות — אחרי הכול, פליקס תכנן אותה. מתוך החשיכה שלמטה, קולו הנמוך
      של אריה, שליו כתמיד: <em>"דלת לא נכונה, מאיה. ננסה את השנייה."</em>`,
    retryLabel: 'תחמקי מהמשמר (החדר הזה, 15:00)',
    restartLabel: 'התעוררי מחדש בתא',
  },
  restartConfirm: 'מאיה, האם לנטוש את הבריחה הזו ולהתעורר שוב על הקש של תא הכלא? כל ההתקדמות תאבד.',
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
      title: 'להתחיל מחדש?',
      html: '<p>ניסיון בריחה קודם עדיין חרוט בלוחות השעווה, מאיה. התחלה חדשה תחליק ותמחק אותו.</p>',
      buttons: [
        { label: 'המשיכי במקום זאת', class: 'btn-ghost', onClick: continueGame },
        { label: 'התחלה חדשה', class: 'btn-primary', onClick: () => { resetState(); beginNewGame(); } },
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
      <p><strong>יש לך שעה אחת, מאיה.</strong> בצהריים המעליות יורדות לקחת את הנידונים —
      זו את. חצי שבעה חדרים בעולם התחתון של הקולוסיאום וצאי דרך דלת שאיש אינו זוכר.</p>
      <p><strong>בחני הכול.</strong> אזורים זוהרים ניתנים לבדיקה. כל חידה
      ניתנת לפתרון מתוך מה שהאבנים מציגות לך — בלי לימודי לטינית, בלי תואר בהיסטוריה, בלי ניחושים.</p>
      <p><strong>הצידה שלך.</strong> ציוד שאספת מופיע למטה. לחצי על פריט כדי
      להחזיק אותו, ואז לחצי על מקום בסצנה כדי להשתמש בו — או לחצי על פריט שני כדי לשלב בין השניים.</p>
      <p><strong>לוחות השעווה שלך.</strong> כל כתובת, פנקס וטבלית עצם שתבחני
      נרשמים (למעלה). הטבליות אינן סתם מזכרות.</p>
      <p><strong>גאס.</strong> האריה שבפינה הוא גאס — אותו גאס מכל חדר,
      בשיניים חדשות. שלוש נהמות בכל חדר: ניעור זנב (&minus;1:00), התגנבות (&minus;2:00), זינוק (&minus;4:00). נהמות שנפתחו נשארות זמינות חינם.</p>
      <p><strong>ההתקדמות נשמרת אוטומטית.</strong> המשחקים נמשכים זמן רב. לא לנצח — אבל זמן רב.</p>`,
    buttons: [{ label: 'הבנתי', class: 'btn-primary' }],
  });
});

$('#btn-continue').classList.toggle('hidden', !hasSave());
