// סצנה 5 — חדר האלחוט (איתות · פענוח הבהובי מורס).
// את רואה את המחוון שלך מהבהב ספירות, אבל רק ספר הצפנים של השותף
// יכול להפוך אותן למילה. סימטרי:
//   הצוללת מהבהבת 3-2-1-4 -> עמוד A של התומך {1D,2I,3T,4E} -> TIDE (הצוללת מזינה)
//   התומך מהבהב   4-1-2-3 -> עמוד B של הצוללת {1I,2V,3E,4D} -> DIVE (התומך מזין)
// הצוללת אוספת סימן עומק N (17 פאתום).

import { getRole, isDiver } from '../role.js';
import { defs, backdrop, ambient, roleTag, markBeckon, lockPanel, comboLock, loreSpot, DOCK, loreArt } from '../divekit.js';
import { dock, panel } from '../../../shared/js/scenekit.js';

const SLUG = 'wireless';
const FLASH = { p1: [3, 2, 1, 4], p2: [4, 1, 2, 3] };
const PAGE = { p1: { 1: 'I', 2: 'V', 3: 'E', 4: 'D' },
               p2: { 1: 'D', 2: 'I', 3: 'T', 4: 'E' } };
const MYCODE = { p1: 'TIDE', p2: 'DIVE' };
const hasMark = (state) => state.journal.some(e => e.id === 'mark_n');

function codebookPanel(role) {
  const p = PAGE[role];
  const cells = [1, 2, 3, 4].map((n, i) => `<text x="${640 + i * 130}" y="256" text-anchor="middle" font-size="26" fill="#eafffb" font-family="Consolas, monospace">${n}→${p[n]}</text>`).join('');
  return dock({ x: 556, y: 138, w: 488, h: 184 }, `
    <text x="800" y="182" text-anchor="middle" direction="rtl" font-size="16" fill="#9fc7dd" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">ספר צפנים · להבהובי השותף</text>
    ${cells}
    <text x="800" y="298" text-anchor="middle" direction="rtl" font-size="13" fill="#9fb0c4" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">פענחי את הספירות שלו, הקריאי לו את המילה</text>`,
    { kind: isDiver() ? 'tablet' : 'radio', title: isDiver() ? 'לוח צלילה' : 'יומן קשר' });
}

function indicator(role) {
  const f = FLASH[role];
  const groups = f.map((c, gi) => {
    const cx = 640 + gi * 130;
    let pips = '';
    for (let k = 0; k < c; k++) pips += `<circle cx="${cx}" cy="${470 + k * 15}" r="5" fill="#ffcf6a" class="flicker"/>`;
    return `<g>${pips}<text x="${cx}" y="558" text-anchor="middle" font-size="12" fill="#8fa3b8" font-family="Consolas, monospace">${c}</text></g>`;
  }).join('');
  return panel({ x: 556, y: 424, w: 488, h: 150, material: 'steel', mount: 'bolts', rx: 8, body: `
    <rect x="566" y="434" width="468" height="130" rx="6" fill="#08161c"/>
    <text x="800" y="458" text-anchor="middle" direction="rtl" font-size="14" fill="#9fc7dd" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">המחוון שלך · הקריאי את הספירות לשותף</text>
    ${groups}` });
}

export default {
  id: 'wireless',
  get title() { return isDiver() ? 'מפתח האלחוט' : 'הרדיו'; },
  get intro() {
    return isDiver()
      ? 'בחדר האלחוט המוצף עדיין יש מתח במעגל חירום אחד: מחוון מהבהב תבנית שאפשר לספור אך לא לקרוא. התומך שלך מחזיק בספר הצפנים. הקריאי ספירות למעלה; פענחי את שלו למטה, מאיה.'
      : 'המכשיר מטרטר בתבנית המהבהבת על הלוח — ספירות שאפשר לראות אך לא לקרוא. הצוללת שלך מחזיקה בעמוד השני של ספר הצפנים. הקריאי ספירות למטה; פענחי את שלה למעלה, מאיה.';
  },

  scene(state) {
    const open = !!state.flags.wireless_open;
    const role = getRole();
    const closed = `<text x="800" y="700" text-anchor="middle" direction="rtl" font-size="15" fill="#8fa3b8" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">${isDiver() ? 'מילת מפתח · ארבע אותיות' : 'מילת קריאה · ארבע אותיות'}</text>
      ${[0, 1, 2, 3].map(i => `<rect x="${680 + i * 60}" y="722" width="46" height="52" rx="6" fill="#101a26" stroke="#7cf0be" stroke-width="3"/>`).join('')}`;
    return `
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>${defs(SLUG)}</defs>
      ${backdrop(SLUG)}
      ${loreArt(isDiver() ? 'lore_lastmsg' : '')}
      ${roleTag()}
      ${codebookPanel(role)}
      ${indicator(role)}
      ${lockPanel(620, 636, open, isDiver() ? 'מילת מפתח' : 'מילת קריאה', closed)}
      ${isDiver() && !hasMark(state) ? markBeckon(1108, 636, 17, 'N') : ''}
      ${ambient(SLUG)}
      <path d="M0 900 L0 862 Q800 905 1600 862 L1600 900 Z" fill="#02080c"/>
    </svg>`;
  },

  hotspots(state) {
    const open = !!state.flags.wireless_open;
    const role = getRole();
    const spots = [];

    spots.push({
      id: 'codebook', ...DOCK, label: 'עמוד ספר הצפנים (עבור השותף)',
      onInteract(game) {
        const p = PAGE[role];
        const rows = [1, 2, 3, 4].map(n => `${n} &rarr; ${p[n]}`).join(' &nbsp; ');
        const html = `<div class="chartcard"><div class="chart-title">עמוד ספר הצפנים</div>
          <p>השתמשי בזה על הספירות שהשותף מקריא לך, ואז הקריאי לו את המילה:</p>
          <p dir="ltr" style="font-size:22px;letter-spacing:4px;color:#eafffb;text-align:center;">${rows}</p></div>
          <div class="relay">פענחי את ההבהובים <strong>שלו</strong> בעזרת העמוד הזה — המילה שלך מגיעה מהעמוד שלו.</div>`;
        game.journal.add('wireless_codebook', { title: 'עמוד ספר הצפנים', category: 'note', html });
        game.dialog({ title: 'ספר הצפנים', html });
      },
    });

    spots.push({
      id: 'flashes', x: 556, y: 424, w: 488, h: 150, label: 'המחוון המהבהב שלך',
      onInteract(game) {
        game.say(`המחוון שלך מהבהב ${FLASH[role].join(' - ')}. אינך יכולה לקרוא אותו — הקריאי את הספירות האלה לשותף ותני לספר הצפנים שלו להפוך אותן למילה שלך.`);
      },
    });

    if (isDiver()) {
      spots.push(loreSpot({ id: 'lore_lastmsg', x: 240, y: 410, w: 250, h: 190, label: 'פנקס ההודעות היוצאות', title: 'ההודעה האחרונה',
        html: `<div class="logbook"><div class="log-title">כתב ידו של האלחוטן, לא גמור</div><p>ההודעה האחרונה ששלחה עדיין מונחת בפנקס:</p><p dir="ltr" style="text-align:center;font-size:17px;color:#eafffb;">"REQUEST BEARING —<br>WHICH LIGHT IS TRUE?"</p><p>ומתחתיה, בקו חלש יותר, מעולם לא נשלחה: <em>אין תשובה.</em></p><p style="opacity:0.85">שני מגדלורים התווכחו עליה בחשיכה. עד שהסכימו, הקורמורן כבר הייתה על השונית.</p></div>` }));
    }

    if (isDiver() && !hasMark(state)) {
      spots.push({
        id: 'mark_n', x: 1108, y: 636, w: 92, h: 120, label: 'סימן עומק על המכשיר',
        onInteract(game) {
          game.journal.add('mark_n', { title: 'מכשיר אלחוט — סימן עומק', category: 'sun', sun: { rays: 17, letter: 'N' } });
          game.say('סימן פליז מוברג למארז הרדיו: "17 פאתום", האות N. קחי אותו.');
          game.refreshScene();
        },
      });
    }

    if (!open) {
      spots.push({ id: 'lock', x: 620, y: 636, w: 360, h: 196, label: isDiver() ? 'מילת המפתח' : 'מילת הקריאה', onInteract(game) { openLock(game); } });
    } else {
      spots.push({
        id: 'through', x: 620, y: 636, w: 360, h: 196, label: isDiver() ? 'מעגל פתוח' : 'נוצר קשר',
        onInteract(game) {
          if (isDiver() && !state.journal.some(e => e.id === 'mark_n')) { game.say('קחי קודם את סימן העומק מהמכשיר.'); return; }
          game.say(isDiver() ? 'מעגל החירום נסגר בירוק; הדלת האחורית נופלת ונפתחת, מאיה.' : 'המכשיר עונה בגל נושא נקי; שתיכן עברתן.');
          game.completeRoom({ delay: 600 });
        },
      });
    }
    return spots;
  },

  hintContext() { return getRole(); },
  hints() {
    return [
      { text: 'את יכולה לספור את ההבהובים שלך אך לא לקרוא אותם. רק ספר הצפנים של השותף הופך את הספירות שלך למילה. הקריאי למעלה/למטה; פענחי את שלו בעמוד שלך.', cost: 60 },
      { text: 'הקריאי את ארבע ספירות ההבהובים שלך לשותף; הוא מפענח בעמוד שלו ומקריא לך את המילה בת ארבע האותיות. הזיני אותה.', cost: 120 },
      { text: isDiver() ? 'המילה שלך היא TIDE.' : 'המילה שלך היא DIVE.', cost: 240 },
    ];
  },
};

function openLock(game) {
  const role = getRole();
  comboLock(game, {
    id: 'wireless_lock',
    title: role === 'p1' ? 'מילת המפתח' : 'מילת הקריאה',
    desc: 'ארבע אותיות באנגלית. הקריאי את ספירות ההבהובים שלך לשותף; ספר הצפנים שלו הופך אותן למילה הזו.',
    slots: [{ type: 'letter' }, { type: 'letter' }, { type: 'letter' }, { type: 'letter' }],
    target: MYCODE[role], goLabel: 'שדרי מילה',
    solvedMsg: role === 'p1' ? 'המילה נקלטת; המעגל נסגר בניצוץ בתוך המים השחורים, מאיה.' : 'המילה נקלטת; גל הנושא ננעל ומחזיק, מאיה.',
    failMsg: 'רעש סטטי. זו אינה המילה — בדקי שוב את הספירות מול השותף.',
    onSolve(g) { g.setFlag('wireless_open'); g.refreshScene(); },
  });
}
