// MAYA & BRUNO — boot & per-game configuration.

import { configureSave, hasSave, loadState, resetState } from '../../shared/js/state.js';
import { initEngine, startRun, teardown, retryCurrentRoom, game } from '../../shared/js/engine.js';
import { GUS } from './gus.js';
import rooms from './rooms/index.js';

configureSave('maya-and-bruno-save-v1');

const $ = (sel) => document.querySelector(sel);

const CONFIG = {
  assetBase: new URL('../', import.meta.url).href,
  gusForm: GUS,
  journalTitle: 'מחברת הלילה של מאיה',
  journalEmpty: 'עדיין ריק, מאיה. כל רמז שתקראי וכל תג קולר מכסף שתמצאו עם ברונו יישמרו כאן אוטומטית.',
  collectiblesTitle: 'תגי הקולר של ברונו',
  collectibleToast: (e) => `תג כסף נוסף למחברת: סמל ${e.sign || '?'} · ${e.sun.rays} ${e.sun.rays === 1 ? 'פעמון' : 'פעמונים'} — "${e.sun.letter}"`,
  renderCollectible: (e) => `
    <svg viewBox="0 0 80 92" xmlns="http://www.w3.org/2000/svg">
      <circle cx="40" cy="40" r="24" fill="#18213a" stroke="#f7de8a" stroke-width="2.5"/>
      <circle cx="40" cy="40" r="19" fill="none" stroke="#5ea3d9" stroke-width="1.2"/>
      ${Array.from({ length: e.sun.rays }, (_, i) => `<circle cx="${40 - (e.sun.rays - 1) * 7 + i * 14}" cy="11" r="4.2" fill="#f7de8a"/>`).join('')}
      <text x="40" y="49" text-anchor="middle" font-size="22" fill="#f7de8a" font-family="Georgia, serif" font-weight="bold">${e.sun.letter}</text>
      <text x="40" y="84" text-anchor="middle" font-size="12" fill="#e6ebf5" direction="rtl" font-family="Heebo, Georgia, serif">${e.sign || ''}</text>
    </svg>
    <div class="journal-sun-cap">${e.sun.rays} ${e.sun.rays === 1 ? 'פעמון' : 'פעמונים'} &middot; ${e.sign ? `${e.sign} &middot; ` : ''}${e.title}</div>`,
  ambience: 'manor',
  victory: {
    title: 'חזרה הביתה',
    heading: 'ברוכים הבאים הביתה, מאיה וברונו!',
    art: 'art/cover.jpg',
    story: `דלת עליית הגג נפתחת בחריקה חמימה, ואור המנורה שבסלון נשפך החוצה אל גג הרעפים.
      ברונו מזנק ראשון עם כפפות הטוקסידו הלבנות שלו, משפשף את לחיו בידך ומשמיע גרגור ניצחון.
      ארבעת תגי הכסף מצטלצלים מחדש על הקולר שלו — ואתם בבית, בדיוק בזמן למנוחת חצות.`,
  },
  defeat: {
    title: 'שער הירח ננעל',
    heading: 'הרוח כיבתה את העששית',
    art: 'art/courtyard.jpg',
    story: `אור הירח שוקע מעבר לגגות, ושעון החצר מכה את שעת חצות האחרונה. ובכל זאת, בתוך השקט,
      שתי עיניים ירוקות מנצנצות ליד כפות רגלייך. ברונו מניח כפה לבנה על היד שלך ומיילל בביטחון:
      <em>"עוד סיבוב אחד, מאיה. השביל כבר מסומן בזנב שלי — נתחיל שוב."</em>`,
    retryLabel: 'נסי שוב (המרחב הזה, 15:00)',
    restartLabel: 'חזרי אל חצר הירח',
  },
  restartConfirm: 'מאיה, האם להתחיל מחדש מהחצר שליד השער? כל מה שאספתם עם ברונו יאופס.',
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
      html: '<p>הרפתקה קודמת של מאיה וברונו עדיין שמורה אצלך. התחלה חדשה תמחק אותה.</p>',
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
      <p><strong>הרפתקה של מאיה ושל ברונו חתול הטוקסידו.</strong> משב רוח של חצות טרק את דלת הבית, ואתם צריכים לעבור חמישה מרחבים מהחצר ועד לעליית הגג.</p>
      <p><strong>בחני כל פרט.</strong> הזיזי את העכבר מעל כל סצנה (בטלפון, הקישי על מקום ריק) — כל אזור זוהר ניתן לבדיקה. כל חידה פתירה מתוך הכתובות והסמלים שבסצנה בלבד.</p>
      <p><strong>התיק שלך.</strong> חפצים שתמצאו מופיעים למטה. לחצי על חפץ כדי להחזיק אותו, ואז לחצי על מקום בסצנה כדי להשתמש בו.</p>
      <p><strong>מחברת הלילה.</strong> כל פתק ותג קולר מכסף נרשמים במחברת (למעלה). כל תג נושא סמל, מספר פעמונים ואות — דלת הבית בסוף תבקש את כולם.</p>
      <p><strong>ברונו.</strong> חתול הטוקסידו שלך שבפינה עוזר כשאתם נתקעים: קריצה קלה (&minus;1:00), השיטה (&minus;2:00), הפתרון (&minus;4:00).</p>
      <p><strong>ההתקדמות נשמרת אוטומטית.</strong> סגרי וחזרי בכל רגע.</p>`,
    buttons: [{ label: 'הבנתי', class: 'btn-primary' }],
  });
});

$('#btn-continue').classList.toggle('hidden', !hasSave());
