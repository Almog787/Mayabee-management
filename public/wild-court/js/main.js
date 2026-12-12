// THE WILD COURT — boot & per-game configuration.

import { configureSave, hasSave, loadState, resetState } from '../../shared/js/state.js';
import { initEngine, startRun, teardown, retryCurrentRoom, game } from '../../shared/js/engine.js';
import { GUS } from './gus.js';
import rooms from './rooms/index.js';

configureSave('wild-court-save-v1');

const $ = (sel) => document.querySelector(sel);

// court-token journal card: carved wood disc, creature face carved in, letter beneath
const TOKEN_GLYPHS = {
  harpy: `<path d="M40 30 q-12 -10 -20 -2 q8 0 10 6 q-14 -2 -18 8 q10 -3 14 2 M40 30 q12 -10 20 -2 q-8 0 -10 6 q14 -2 18 8 q-10 -3 -14 2 M40 28 l0 16 M36 46 l4 -4 l4 4"
    fill="none" stroke="#2c1e12" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`,
  ocelot: `<circle cx="40" cy="38" r="12" fill="none" stroke="#2c1e12" stroke-width="2.6"/>
    <path d="M31 30 l-3 -8 l8 4 M49 30 l3 -8 l-8 4" fill="none" stroke="#2c1e12" stroke-width="2.6" stroke-linejoin="round"/>
    <circle cx="36" cy="36" r="1.6" fill="#2c1e12"/><circle cx="44" cy="36" r="1.6" fill="#2c1e12"/>
    <path d="M37 43 q3 2 6 0" fill="none" stroke="#2c1e12" stroke-width="2"/>`,
  boa: `<path d="M24 46 q8 -8 16 0 q8 8 16 0 q4 -4 2 -10" fill="none" stroke="#2c1e12" stroke-width="3" stroke-linecap="round"/>
    <circle cx="58" cy="34" r="3.4" fill="#2c1e12"/>`,
  'tree-frog': `<ellipse cx="40" cy="40" rx="13" ry="10" fill="none" stroke="#2c1e12" stroke-width="2.6"/>
    <circle cx="33" cy="30" r="4.6" fill="none" stroke="#2c1e12" stroke-width="2.6"/>
    <circle cx="47" cy="30" r="4.6" fill="none" stroke="#2c1e12" stroke-width="2.6"/>
    <circle cx="33" cy="30" r="1.5" fill="#2c1e12"/><circle cx="47" cy="30" r="1.5" fill="#2c1e12"/>`,
  mantis: `<path d="M40 24 l0 22 M40 30 q-8 2 -10 -6 M40 30 q8 2 10 -6 M40 46 l-6 6 M40 46 l6 6"
    fill="none" stroke="#2c1e12" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M36 22 l8 0 l-4 -6 z" fill="#2c1e12"/>`,
  tamarin: `<circle cx="40" cy="38" r="9" fill="none" stroke="#2c1e12" stroke-width="2.6"/>
    ${[...Array(9)].map((_, i) => {
      const a = (i / 9) * Math.PI * 2 - Math.PI / 2;
      return `<line x1="${(40 + Math.cos(a) * 11).toFixed(1)}" y1="${(38 + Math.sin(a) * 11).toFixed(1)}" x2="${(40 + Math.cos(a) * 16).toFixed(1)}" y2="${(38 + Math.sin(a) * 16).toFixed(1)}" stroke="#2c1e12" stroke-width="2.2" stroke-linecap="round"/>`;
    }).join('')}
    <circle cx="37" cy="36" r="1.5" fill="#2c1e12"/><circle cx="43" cy="36" r="1.5" fill="#2c1e12"/>
    <path d="M37 42 q3 2 6 0" fill="none" stroke="#2c1e12" stroke-width="1.8"/>`,
};

function tokenCard(e) {
  const glyph = TOKEN_GLYPHS[e.sun.creature] || '';
  return `<svg viewBox="0 0 80 92" xmlns="http://www.w3.org/2000/svg">
      <circle cx="40" cy="36" r="27" fill="#6b4f37" stroke="#4a3626" stroke-width="3"/>
      <circle cx="40" cy="36" r="22" fill="none" stroke="#4a3626" stroke-width="1.4" opacity="0.7"/>
      ${glyph}
      <text x="40" y="86" text-anchor="middle" font-size="24" fill="#e4f0d0"
        font-family="Palatino Linotype, Georgia, serif">${e.sun.letter}</text>
    </svg>
    <div class="journal-sun-cap">${e.sun.creature} &middot; ${e.title}</div>`;
}

const CONFIG = {
  assetBase: new URL('../', import.meta.url).href,   // <game>/ — makes art/ refs deploy-base-proof
  gusForm: GUS,
  journalTitle: 'יומן השדה של מאיה',
  ambience: 'jungle',
  journalEmpty: 'דפים ריקים. כל טביעת רגל, חוק, ציור קיר ואסימון משפט שתבחני מועתקים לכאן אוטומטית. האסימונים אינם מזכרות — הם מאייתים מילה.',
  collectiblesTitle: 'אסימוני המשפט',
  renderCollectible: tokenCard,
  collectibleToast: (e) => `אסימון משפט נשזר: ${e.sun.creature} — "${e.sun.letter}"`,
  victory: {
    art: 'art/end-win.mp4',
    poster: 'art/end-win.webp',
    title: 'פסק הדין',
    heading: 'בית הדין פוסק לטובתך, מאיה!',
    story: `דלתות השורשים נפתחות למסדרון של חושך ירוק שעשרת אלפים גחליליות מחזיקות פתוח,
      ואת יוצאת מן העמק עם אור אחרון. שבועות לאחר מכן, זיכיון העץ של אשפורד נוטש בשקט
      את גזרה תשע — הסקר שהוגש מראה ביצת הצפה ודרדרת חסרת ערך, חתום באוכרה ושעווה בידי המודדת שלו עצמו.
      ובבקרים מסוימים, על אדן חלונך: שתי תאנות נהר, ופיזור של טביעות אצבע קטנות.
      <em>"אמרתי לך שתהיי אדירה,"</em> לא אומר אף אחד, בקול שנשמע כמו סנגור מרוצה מאוד מעצמו.`,
  },
  defeat: {
    art: 'art/end-lose.mp4',
    poster: 'art/end-lose.webp',
    title: 'רדת החשיכה',
    heading: 'הישיבה נדחית',
    story: `הגחליליות מתרוממות בבת אחת, כמו פסק דין הנקרא בשפה של אור, והחשיכה יורדת
      דרך חופת העצים בקול של עשרת אלפים יצורים קטנים המשתתקים. משקל חמים נוחת על כתפך — ואז,
      בשקט רב, גאס מסיר את צווארונו הארוג הקטן ומניח אותו על שורש.
      <em>"הדיון נדחה,"</em> הוא אומר ברוך. <em>"אבל ערעורים נשמעים כאן, מאיה —
      משפט הפרא סבלני. הוא סבלני כבר מאז 1911."</em>`,
    retryLabel: 'ערערי על הפסיקה (המבחן הזה, 15:00)',
    restartLabel: 'עמדי למשפט מחדש (מהבולען)',
  },
  restartConfirm: 'מאיה, האם לחזור אל הבולען ולהתחיל את המשפט מבראשית? כל ההתקדמות תאבד.',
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
      title: 'לעמוד למשפט מחדש?',
      html: '<p>דיון כבר מתקיים — בית הדין זוכר היכן עצרת, מאיה. התחלה חדשה תמחק את העדות הזו מהפרוטוקול.</p>',
      buttons: [
        { label: 'המשיכי במקום זאת', class: 'btn-ghost', onClick: continueGame },
        { label: 'משפט חדש', class: 'btn-primary', onClick: () => { resetState(); beginNewGame(); } },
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
      <p><strong>יש לך שעה אחת, מאיה.</strong> משפט הפרא ננעל עם רדת החשיכה; ב-00:00
      פסק הדין פוסק נגדך. עברי שבעה מבחנים והגיעי אל האוויר הפתוח.</p>
      <p><strong>בחני הכול.</strong> אזורים זוהרים ניתנים לבדיקה. כל חידה
      ניתנת לפתרון מתוך מה שהג׳ונגל מציג לך — בלי ידע חיצוני, בלי ניחושים.</p>
      <p><strong>התרמיל שלך.</strong> ציוד שאספת מונח למטה. לחצי על פריט כדי
      להחזיק אותו, ואז לחצי על מקום בסצנה כדי להשתמש בו — או לחצי על פריט שני כדי לשלב ביניהם.</p>
      <p><strong>יומן השדה שלך.</strong> כל טביעה, חוק, ציור קיר ואסימון משפט שתבחני
      נרשמים (למעלה). האסימונים אינם מזכרות בלבד.</p>
      <p><strong>גאס.</strong> הטמרין הזהוב בפינה הוא הסנגור שמונה לך מטעם בית הדין —
      אותו גאס, פרווה חדשה. שלוש עצות בכל מבחן: דחיפה (&minus;1:00), השיטה (&minus;2:00), הפתרון (&minus;4:00). עצות שנפתחו נשארות זמינות חינם.</p>
      <p><strong>ההתקדמות נשמרת אוטומטית.</strong> בית הדין ממתין. הוא מצוין בלהמתין.</p>`,
    buttons: [{ label: 'הבנתי', class: 'btn-primary' }],
  });
});

$('#btn-continue').classList.toggle('hidden', !hasSave());
