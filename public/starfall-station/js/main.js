// STARFALL STATION — boot & per-game configuration.

import { configureSave, hasSave, loadState, resetState } from '../../shared/js/state.js';
import { initEngine, startRun, teardown, retryCurrentRoom, game } from '../../shared/js/engine.js';
import { GUS } from './gus.js';
import rooms from './rooms/index.js';

configureSave('starfall-station-save-v1');

const $ = (sel) => document.querySelector(sel);

// memory-shard journal card: hex chip + waveform with N peaks + letter
function shardCard(e) {
  const peaks = e.sun.rays;
  const step = 56 / (peaks * 2);
  let pts = `12 46`;
  for (let i = 0; i < peaks; i++) {
    pts += ` ${12 + step * (i * 2 + 1)} 30 ${12 + step * (i * 2 + 2)} 46`;
  }
  return `<svg viewBox="0 0 80 92" xmlns="http://www.w3.org/2000/svg">
      <polygon points="40,6 68,22 68,54 40,70 12,54 12,22" fill="rgba(79,216,208,0.06)"
        stroke="#4fd8d0" stroke-width="2.2"/>
      <polyline points="${pts}" fill="none" stroke="#8ff0ea" stroke-width="2.4"
        stroke-linejoin="round" stroke-linecap="round"/>
      <text x="40" y="88" text-anchor="middle" font-size="22" fill="#d7e8ff"
        font-family="Consolas, monospace">${e.sun.letter}</text>
    </svg>
    <div class="journal-sun-cap">${peaks} שיאים &middot; ${e.title}</div>`;
}

const CONFIG = {
  assetBase: new URL('../', import.meta.url).href,   // <game>/ — makes art/ refs deploy-base-proof
  gusForm: GUS,
  journalTitle: 'יומן חליפה',
  ambience: 'ship',
  journalEmpty: 'היומן ריק, מאיה. כל קריאת חיישן, רשימת ציוד, סכמה ורסיס זיכרון שתבחני יתועדו כאן אוטומטית. רסיסי הזיכרון חשובים יותר ממה שאת מבינה כרגע.',
  collectiblesTitle: 'רסיסי זיכרון',
  renderCollectible: shardCard,
  collectibleToast: (e) => `רסיס זיכרון נקלט: ${e.sun.rays} שיאי גל — "${e.sun.letter}"`,
  victory: {
    art: 'art/end-win.mp4',
    poster: 'art/end-win.webp',
    title: 'אות נמצא',
    heading: 'הצלחת להימלט, מאיה!',
    story: `הצלחת האנטנה שומרת על זוויתה בזמן שהשמיים הופכים לאש. בין רגע אחד
      למשנהו, את מפסיקה להיות בחדר — ותחנת נפילת הכוכבים מתקפלת לצלקת כתומה ארוכה
      מעל האוקיינוס השקט, שלוש שניות לאחר השלמת השידור.
      על סיפון RV-7, באפר הקליטה מהבהב: <em>שתי נוסעות. גל נושא אחד.</em>
      קולו של גאס מגיע ממש לצידך, בדיוק כפי שתמיד היה:
      <em>"אמרתי לך שאזכור בשביל שתינו, מאיה."</em>`,
  },
  defeat: {
    art: 'art/end-lose.mp4',
    poster: 'art/end-lose.webp',
    title: 'חדירה לאטמוספירה',
    heading: 'השמיים מתלקחים',
    story: `האופק עולה מהר מדי והשלד מתחיל לשיר — הצליל הארוך והמטפס שמתכת
      משמיעה רגע לפני שהיא הופכת למזג אוויר. הדבר האחרון בשדה הראייה שלך הוא רחפן
      קטן שמצמיד את אור עינו החם אל שלך.
      <em>"נקודת שחזור אותרה,"</em> אומר גאס בשקט. <em>"את מקבלת הזדמנות לנסות שוב, מאיה.
      זו המתנה היחידה של היותנו מה שאנחנו."</em>`,
    retryLabel: 'שחזרי גיבוי (הסיפון הזה, 15:00)',
    restartLabel: 'התחילי מחדש מתא ההקפאה',
  },
  restartConfirm: 'מאיה, האם לנטוש את הריצה הזו ולהתעורר שוב בתא ההקפאה? כל ההתקדמות תאבד.',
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
      title: 'להתעורר שוב?',
      html: '<p>מחזור התעוררות קודם עדיין שמור במאגרי התחנה, מאיה. התחלה מחדש תדרוס אותו.</p>',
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
      <p><strong>יש לך שעה אחת, מאיה.</strong> מסלולה של תחנת נפילת הכוכבים דועך; ב-00:00
      היא פוגעת באטמוספירה. חצי שבעה סיפונים ורדי מהתחנה הזו.</p>
      <p><strong>בחני הכול.</strong> אזורים זוהרים ניתנים לבדיקה. כל חידה
      ניתנת לפתרון מתוך מה שהתחנה מציגה לך — בלי ידע חיצוני, בלי ניחושים.</p>
      <p><strong>רתמת החליפה שלך.</strong> ציוד שאספת מונח למטה. לחצי על פריט כדי
      להחזיק אותו, ואז לחצי על מקום בסצנה כדי להשתמש בו — או לחצי על פריט שני כדי לשלב בין השניים.</p>
      <p><strong>יומן החליפה שלך.</strong> כל קריאה, סכמה ורסיס זיכרון שתבחני
      מתועדים אוטומטית (למעלה). הרסיסים אינם מזכרות בלבד.</p>
      <p><strong>גאס.</strong> הרחפן המרחף בפינה הוא GS-1 "גאס" — אותו גאס,
      שלדה חדשה. שלושה שידורים בכל סיפון: כיוון (&minus;1:00), השיטה (&minus;2:00), הפתרון (&minus;4:00). רמזים שנפתחו זמינים חינם.</p>
      <p><strong>ההתקדמות נשמרת אוטומטית.</strong> התחנה ממתינה. לא לנצח — אבל היא ממתינה לך.</p>`,
    buttons: [{ label: 'הבנתי', class: 'btn-primary' }],
  });
});

$('#btn-continue').classList.toggle('hidden', !hasSave());
