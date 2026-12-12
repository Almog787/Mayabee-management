// THE PILGRIM'S ROAD — boot & per-game configuration.

import { configureSave, hasSave, loadState, resetState } from '../../shared/js/state.js';
import { initEngine, startRun, teardown, retryCurrentRoom, game } from '../../shared/js/engine.js';
import { GUS } from './gus.js';
import rooms from './rooms/index.js';

configureSave('pilgrims-road-save-v1');

const $ = (sel) => document.querySelector(sel);

const CONFIG = {
  assetBase: new URL('../', import.meta.url).href,   // <game>/ — makes art/ refs deploy-base-proof
  gusForm: GUS,
  journalTitle: 'יומן המסע של מאיה',
  journalEmpty: 'דפים ריקים ממתינים לך, מאיה. כל דבר שראוי לזכור — פסוקים, רשימות שמירה, מתכונים וכל שמש מגולפת שתמצאי — יועתק לכאן ברגע שתבחני אותו.',
  collectiblesTitle: 'שמשות הדרך',
  // default renderer (sun sketch) fits this game — no override needed
  victory: {
    title: 'השחר',
    heading: 'הצלחת להימלט, מאיה!',
    art: 'art/end-win.mp4',
    poster: 'art/end-win.webp',
    story: `המים השחורים סוגרים מעל ראשך — ואז נפתחים שוב אל אוויר אפור וקני סוף.
      את עולה על הגדה הרחוקה של האגם בדיוק כשאור ראשון אמיתי נוגע במגדלי מצודת ויין,
      והודאתו של האח אדמונד יבשה בתוך חולצתך. השחר שנועד להרוג אותך הוא המילה ששחררה אותך לחופשי.`,
  },
  defeat: {
    title: 'עלות השחר',
    heading: 'הפעמון מצלצל',
    art: 'art/end-lose.mp4',
    poster: 'art/end-lose.webp',
    story: `אור אפור נשפך מבעד לחרכי הירי. מגפיים מהדהדים על האבן — רבים מהם, ובנחת,
      כי הם יודעים בדיוק היכן את נמצאת. ובכל זאת, כשהם גוררים אותך על פני קיר קר, קול כמשב רוח
      בתוך קסדה לוחש:
      <em>"הדרך עדיין פתוחה, מאיה. תחמקי מהם. אני אחכה לך."</em>`,
    retryLabel: 'נסי שוב (החדר הזה, 15:00)',
    restartLabel: 'התחילי מהתא הראשון',
  },
  restartConfirm: 'מאיה, האם לנטוש את הבריחה הזו ולהתחיל מחדש מהתא הראשון? כל ההתקדמות תאבד.',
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
      html: '<p>ניסיון בריחה קודם שלך עדיין שמור בזיכרון המצודה, מאיה. התחלה חדשה תמחק אותו.</p>',
      buttons: [
        { label: 'המשיכי במקום זאת', class: 'btn-ghost', onClick: continueGame },
        { label: 'התחילי מחדש', class: 'btn-primary', onClick: () => { resetState(); beginNewGame(); } },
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
      <p><strong>יש לך שעה אחת, מאיה.</strong> עם עלות השחר תלויים אותך. הימלטי דרך שבעה
      חדרים במצודת ויין בעקבות שמשותיו המגולפות של האח אדמונד.</p>
      <p><strong>בחני כל פרט.</strong> הזיזי את הסמן מעל כל סצנה (בטלפון, הקישי על מקום ריק) —
      אזורים זוהרים ניתנים לבדיקה. כל חידה ניתנת לפתרון מתוך רמזים בתוך הטירה. אין צורך בידע חיצוני או בניחושים.</p>
      <p><strong>התיק שלך.</strong> חפצים שאספת מופיעים למטה. לחצי על חפץ כדי להחזיק אותו,
      ואז לחצי על מקום בסצנה כדי להשתמש בו — או לחצי על חפץ שני כדי לשלב ביניהם. לחצי שוב על החפץ המוחזק כדי להחזירו לתיק.</p>
      <p><strong>היומן שלך.</strong> כל פסוק, רשימה, מתכון ושמש מגולפת שתבחני
      מועתקים אל יומן המסע (למעלה). תזדקקי להם לקראת הסוף.</p>
      <p><strong>סר גאס.</strong> אביר הרפאים שבפינת כל חדר הוא סר גאס — הוא יעזור כשאת תקועה.
      שלוש לחישות לכל חדר: רמז קל (&minus;1:00), השיטה (&minus;2:00), הפתרון המלא (&minus;4:00). רמזים שנפתחו נשארים זמינים לקריאה חוזרת חינם.</p>
      <p><strong>ההתקדמות נשמרת אוטומטית.</strong> סגרי את הדף וחזרי בכל עת; המצודה ממתינה לך.</p>`,
    buttons: [{ label: 'הבנתי', class: 'btn-primary' }],
  });
});

// surface Continue if a save exists
$('#btn-continue').classList.toggle('hidden', !hasSave());
