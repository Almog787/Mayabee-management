// MAYA & BRUNO — House #13 Moonlit Mystery boot & config.

import { configureSave, hasSave, loadState, resetState } from '../../shared/js/state.js';
import { initEngine, startRun, teardown, retryCurrentRoom, game } from '../../shared/js/engine.js';
import { GUS } from './gus.js';
import rooms from './rooms/index.js';

configureSave('maya-and-bruno-save-v1');

const $ = (sel) => document.querySelector(sel);

const CONFIG = {
  assetBase: new URL('../', import.meta.url).href,
  gusForm: GUS,
  journalTitle: 'תיק הלילה של מאיה',
  journalEmpty: 'עדיין ריק, מאיה. כל צו משונה של סבתא אלה, רמז, ותג כסף מקולרו של ברונו יישמרו כאן אוטומטית.',
  collectiblesTitle: 'ארבעת חותמות הקולר (תגי השומר)',
  collectibleToast: (e) => `חותם כסף נוסף לתיק: ${e.sign || '?'} · ${e.sun.rays} ${e.sun.rays === 1 ? 'פעמון' : 'פעמונים'} — "${e.sun.letter}"`,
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
    title: 'בעלת הבית החדשה',
    heading: 'בית מס׳ 13 נכנע — ברוכה הבאה הביתה, מאיה!',
    art: 'art/cover.jpg',
    story: `בריח הארד של עליית הגג מחליק לאחור, דלת הסלון נפתחת לאור זהוב, והשעון במסדרון מצלצל חצות רגועה במיוחד.
      על שולחן הכניסה מונחת מעטפה חתומה בשם סבתא אלה, ועליה משפט אחד: <em>"אם הגעת לכאן עם חתול טוקסידו מתלונן — הבית סוף סוף בידיים הנכונות."</em>
      ברונו מזנק אל כורסת הקטיפה כאילו לא נבהל לשנייה אחת, מיישר את כפפותיו הלבנות, ומאותת שאין שום מניעה שתיגשי להכין לו קערת חלב.`,
  },
  defeat: {
    title: 'חצות עברה — הפרוטוקול ננעל',
    heading: 'ועדת חצות של בית 13 סגרה את השער',
    art: 'art/courtyard.jpg',
    story: `עששית החצר מהבהבת בפעם האחרונה ונכבית, והמנעול העתיק מכריז על הארכת עוצר עד מחר.
      ברונו מתיישב לצידך על האבן הקרה, מביט בשעון באדישות מכובדת ומפליט אנחה קצרה:
      <em>"מרתק. הפסדנו לתיבת דואר ולשעון מרתף. תני לי חמש דקות התאוששות וננסה את זה שוב, הפעם עם קצת יותר גאווה."</em>`,
    retryLabel: 'נסי שוב (המרחב הזה, 15:00)',
    restartLabel: 'חזרה לחצר הירח',
  },
  restartConfirm: 'מאיה, האם לאפס את התיק ולהתחיל שוב מחצר הירח? ברונו ייאלץ להעמיד פנים שהוא מופתע מחדש.',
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
      html: '<p>כבר התחלת את התעלומה של בית מס׳ 13 עם ברונו. התחלה חדשה תמחק את השמירה.</p>',
      buttons: [
        { label: 'המשיכי מאיפה שעצרנו', class: 'btn-ghost', onClick: continueGame },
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
    title: 'הוראות למסע הלילי של מאיה וברונו',
    html: `
      <p><strong>ברוכה הבאה לבית מס׳ 13.</strong> לפני חצות, המנגנון האוטומטי של סבתא אלה ננעל מבפנים ופיזר את ארבעת חותמות הכסף מקולרו של ברונו ברחבי האחוזה.</p>
      <p><strong>בחני והפעילי חפצים.</strong> לחצי על עצמים בסצנה כדי להדליק פנסים, לשקול משקולות, להאזין לבקבוקים מצלצלים, לסובב שבשבות ולהביט בטלסקופ. במסכי מגע, הקשה על רקע ריק תאיר את כל האזורים הפעילים.</p>
      <p><strong>תיק ושימוש בכלים.</strong> חפצים שתאספי מופיעים בתחתית המסך — לחצי על חפץ כדי להחזיק אותו ואז על המקום המתאים בסצנה.</p>
      <p><strong>תיק הלילה (יומן).</strong> כל מכתב, חוק ואות שנחרטת על תג כסף נשמרים אוטומטית ביומן למעלה. דלת עליית הגג תדרוש לשבץ את כל ארבעת התגים.</p>
      <p><strong>ברונו שבפינה.</strong> שומר הסף בחליפת הטוקסידו יזרוק הערות יבשות, ואם תרצי רמז מדויק — לחצי עליו לשלוש רמות הכוונה על חשבון זמן השעון.</p>`,
    buttons: [{ label: 'קדימה, בוא נפתח את הבית', class: 'btn-primary' }],
  });
});

$('#btn-continue').classList.toggle('hidden', !hasSave());
