// סצנה 4 — חדר הדודים (לחץ · כלל מפוצל בהצלבה).
// את קוראת את שני מדי הלחץ שלך, אבל הכלל שהופך אותם לכוונון
// נמצא על מסך השותף.
//   נטל הצוללת    = המדים שלה 12 ו-5, כלל SUM -> 17  (מוצג במסך התומך)
//   משאבת התומך  = המדים שלו 13 ו-6, כלל GAP -> 07  (מוצג במסך הצוללת)
// התומך אוסף סימן עומק E (14 פאתום).

import { getRole, isDiver, isTender } from '../role.js';
import { defs, backdrop, ambient, roleTag, relayPlaque, markBeckon, lockPanel, comboLock, loreSpot, DOCK, loreArt } from '../divekit.js';

const SLUG = 'boiler';
const GAUGES = { p1: [12, 5], p2: [13, 6] };
const RULE = { p1: 'SUM', p2: 'GAP' };
const RULE_HE = { SUM: 'סכום (SUM)', GAP: 'הפרש (GAP)' };
const MYCODE = { p1: '17', p2: '07' };
const other = () => (getRole() === 'p1' ? 'p2' : 'p1');
const hasMark = (state) => state.journal.some(e => e.id === 'mark_e');

export default {
  id: 'boiler',
  get title() { return isDiver() ? 'מיכל האיזון' : 'המדחס'; },
  get intro() {
    return isDiver()
      ? 'חדר הדודים המוצף. כדי להרים את המחיצה הבאה עלייך לכוון את מיכל האיזון למספר המחושב משני מדי הלחץ שלך — אבל הכלל לחישובו (חיבור? הפרש?) חקוק בלוח של התומך שלך, לא אצלך, מאיה.'
      : 'מדחס הסיפון מזין את אוויר הצוללת, והוא דורש כוונון המחושב משני המחוונים שלך — אבל איזו פעולה לבצע, סכום או הפרש, חקוקה בצד של הצוללת, לא כאן. החליפו כללים וקריאות, מאיה.';
  },

  scene(state) {
    const open = !!state.flags.boiler_open;
    const relay = RULE[other()];
    const g = GAUGES[getRole()];
    const label = isDiver() ? 'כלל איזון · למעלה' : 'כלל משאבה · למטה';
    const lockLabel = isDiver() ? 'מיכל איזון' : 'מדחס';
    const closed = `<text x="800" y="700" text-anchor="middle" direction="rtl" font-size="15" fill="#8fa3b8" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">${lockLabel} · שתי ספרות</text>
      ${[0, 1].map(i => `<circle cx="${760 + i * 80}" cy="748" r="28" fill="#101a26" stroke="#ffcf6a" stroke-width="3"/>`).join('')}`;
    const gauges = `<g>
      ${[0, 1].map(i => `<g>
        <circle cx="${1170 + i * 130}" cy="556" r="44" fill="rgba(12,26,34,0.9)" stroke="#3a4656" stroke-width="4"/>
        <text x="${1170 + i * 130}" y="568" text-anchor="middle" font-size="32" fill="#eafffb" font-family="Consolas, monospace">${g[i]}</text>
      </g>`).join('')}
      <text x="1235" y="620" text-anchor="middle" direction="rtl" font-size="14" fill="#8fa3b8" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">השעונים שלך</text>
    </g>`;
    return `
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>${defs(SLUG)}</defs>
      ${backdrop(SLUG)}
      ${loreArt(isDiver() ? 'lore_stokers' : '')}
      ${roleTag()}
      ${relayPlaque(relay, label)}
      ${gauges}
      ${lockPanel(620, 636, open, lockLabel, closed)}
      ${isTender() && !hasMark(state) ? markBeckon(1108, 636, 14, 'E') : ''}
      ${ambient(SLUG)}
      <path d="M0 900 L0 862 Q800 905 1600 862 L1600 900 Z" fill="#02080c"/>
    </svg>`;
  },

  hotspots(state) {
    const open = !!state.flags.boiler_open;
    const spots = [];
    const relay = RULE[other()];
    const g = GAUGES[getRole()];
    const forWhat = isDiver() ? 'כלל האיזון' : 'כלל המשאבה';

    spots.push({
      id: 'relay', ...DOCK, label: `${forWhat} (עבור השותף)`,
      onInteract(game) {
        const meaning = relay === 'SUM' ? 'לחבר את שני השעונים יחד' : 'ההפרש בין שני השעונים (הגדול פחות הקטן)';
        const html = `<div class="chartcard"><div class="chart-title">${forWhat}</div>
          <p>חקוק בצד שלך, לשימוש הצד השני:</p>
          <p dir="ltr" style="font-size:28px;letter-spacing:4px;color:#eafffb;text-align:center;">${RULE_HE[relay]}</p>
          <p style="opacity:0.8">${RULE_HE[relay]} = ${meaning}.</p></div>
          <div class="relay">זהו הכלל של <strong>השותף</strong>. הקריאי אותו בקו.</div>`;
        game.journal.add('boiler_relay', { title: forWhat, category: 'note', html });
        game.dialog({ title: forWhat, html });
      },
    });

    spots.push({
      id: 'gauges', x: 1114, y: 508, w: 242, h: 116, label: 'שני מדי הלחץ שלך',
      onInteract(game) {
        game.say(`שני השעונים שלך מורים ${g[0]} ו-${g[1]}. הכלל לשילוב ביניהם נמצא על מסך השותף — הקריאי לו את המספרים האלה ותני לו לומר לך את ההגדרה.`);
      },
    });

    if (isDiver()) {
      spots.push(loreSpot({ id: 'lore_stokers', x: 240, y: 410, w: 250, h: 190, label: 'עמדת המסיקים', title: 'הם מעולם לא עזבו',
        html: `<div class="logbook"><div class="log-title">דלתות הכבשן, קרועות לרווחה</div><p>המסיקים נשארו בעמדותיהם עד הסוף, נלחמים להפוך את תנועתה — טלגרף המנוע למעלה קפוא על <strong>אחורה בכל הכוח (FULL ASTERN)</strong>. היא ניסתה לעצור. היא פשוט לא הספיקה, בזמן שהחשיכה נתנה לה.</p></div>` }));
    }

    if (isTender() && !hasMark(state)) {
      spots.push({
        id: 'mark_e', x: 1108, y: 636, w: 92, h: 120, label: 'סימן עומק על המדחס',
        onInteract(game) {
          game.journal.add('mark_e', { title: 'בית המדחס — סימן עומק', category: 'sun', sun: { rays: 14, letter: 'E' } });
          game.say('סימן פליז מוברג למדחס: "14 פאתום", האות E. שמרי בכיס.');
          game.refreshScene();
        },
      });
    }

    if (!open) {
      spots.push({ id: 'lock', x: 620, y: 636, w: 360, h: 196, label: isDiver() ? 'חוגת האיזון' : 'חוגת המדחס', onInteract(game) { openLock(game); } });
    } else {
      spots.push({
        id: 'through', x: 620, y: 636, w: 360, h: 196, label: isDiver() ? 'המחיצה עולה' : 'אוויר יציב',
        onInteract(game) {
          if (isTender() && !state.journal.some(e => e.id === 'mark_e')) { game.say('קחי קודם את סימן העומק מהמדחס.'); return; }
          game.say(isDiver() ? 'מיכל האיזון מתרוקן והמחיצה מתרוממת בגניחת פלדה ישנה, מאיה.' : 'המדחס נכנס לקצב יציב; הבועות של הצוללת רצות נקיות.');
          game.completeRoom({ delay: 600 });
        },
      });
    }
    return spots;
  },

  hintContext() { return getRole(); },
  hints() {
    return [
      { text: 'את רואה את שני השעונים שלך, אבל לא את הכלל עבורם. במסך השותף נמצא הכלל שלך; אצלך נמצא שלו. החליפו.', cost: 60 },
      { text: isDiver() ? 'הקריאי את שני השעונים (12 ו-5) לתומך; הלוח שלו אומר אם לחבר או לקחת הפרש. הזיני את התוצאה.' : 'הקריאי את שני השעונים (13 ו-6) לצוללת; בצד שלה כתוב חיבור או הפרש. הזיני את התוצאה.', cost: 120 },
      { text: isDiver() ? 'הכלל שלך הוא סכום (SUM): 12 + 5 = הזיני 17.' : 'הכלל שלך הוא הפרש (GAP): 13 − 6 = הזיני 07.', cost: 240 },
    ];
  },
};

function openLock(game) {
  const role = getRole();
  comboLock(game, {
    id: 'boiler_lock',
    title: role === 'p1' ? 'חוגת האיזון' : 'חוגת המדחס',
    desc: 'שתי ספרות. הקריאי את השעונים שלך לשותף; על המסך שלו נמצא הכלל (סכום או הפרש) שהופך אותם להגדרה הזו.',
    slots: [{ type: 'digit' }, { type: 'digit' }],
    target: MYCODE[role], goLabel: 'כווני',
    solvedMsg: role === 'p1' ? 'האיזון מגיב והלחץ מתייצב, מאיה.' : 'המדחס מגיב וקו האוויר מתייצב, מאיה.',
    failMsg: 'לחץ שגוי. בדקי שוב את הכלל מול השותף.',
    onSolve(g) { g.setFlag('boiler_open'); g.refreshScene(); },
  });
}
