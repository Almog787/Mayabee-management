// סצנה 5 — יציע הפעמון (כלל מפוצל + ערכים).
// ספירת הצלצולים של כל פעמון ערפל דורשת את מספרי המדים של המגדל הזה
// ואת הכלל של המגדל השני. מערב: מדים 9,4 + כלל "הפרש" -> 5. מזרח: מדים 5,3 +
// כלל "סכום" -> 8. כל מסך מציג את המדים שלו ואת הכלל של המגדל השני.
// המערב (P1) מוצא את לוחית הכיוון E (מחט SW).

import { getRole, isWest, towerName, otherTowerName } from '../role.js';
import { defs, backdrop, rainOutside, interior, bearingOf, towerTag } from '../scenekit.js';
import { panel } from '../../../shared/js/scenekit.js';

const SLUG = 'bell';
const MY_GAUGES = { p1: [9, 4], p2: [5, 3] };
const PLATE_RULE = { p1: 'את הסכום (SUM)', p2: 'את ההפרש (DIFFERENCE)' };
const MY_ANSWER = { p1: 5, p2: 8 };

const FLOOR = 780;
const GAUGES = { x: 200, y: 470, w: 340, h: 200 };
const RULEPLATE = { x: 1100, y: 500, w: 370, h: 140 };
const PULL = { x: 720, y: 680, w: 160, h: 110 };
const LADDER = { x: 1490, y: 236, w: 84, h: 600 };
const MARK = { x: 755, y: 98, w: 90, h: 62 };

function rung(state) { return !!state.flags.bellloft_rung; }

export default {
  id: 'bellloft',
  get title() { return `${towerName()} · יציע הפעמון`; },
  get intro() {
    return 'הערפל סוגר על המפרץ והמרידיאן זקוקה לפעמון כדי לדעת מאיזה צד לחלוף. ספירת הצלצולים של הפעמון שלך נובעת משני המדים שלך — אבל הכלל מה לעשות איתם תלוי במגדל השני, והכלל של הפעמון שלהם תלוי כאן.';
  },

  scene(state) {
    const done = rung(state);
    const markHere = isWest() && !state.journal.some(e => e.id === 'mark_e');
    const g = MY_GAUGES[getRole()];
    return `
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>${defs(SLUG)}</defs>
      ${backdrop(SLUG)}
      ${interior(SLUG, { window: { x: 520, y: 110, w: 560, h: 520, shape: 'arch' }, floorY: FLOOR })}

      <g data-mount="beam">
        <rect x="470" y="140" width="660" height="22" fill="url(#sk_darkwood)" stroke="#0b0703" stroke-width="2"/>
        <rect x="760" y="156" width="80" height="26" rx="3" fill="url(#sk_darkwood)" stroke="#0b0703" stroke-width="2"/>
        <path d="M700 196 q100 -30 200 0 l30 260 q-130 40 -260 0 z" fill="#7a5f18" stroke="#c9a227" stroke-width="5"/>
        <ellipse cx="800" cy="466" rx="140" ry="28" fill="#5b4a14"/>
        <line x1="800" y1="200" x2="800" y2="476" stroke="#3a2d0f" stroke-width="6"/>
        <circle cx="800" cy="486" r="18" fill="#3a2d0f"/>
        ${done ? `<g class="glow" data-fx="light"><ellipse cx="800" cy="340" rx="230" ry="200" fill="rgba(255,230,166,0.10)"/></g>` : ''}
        <path d="M800 504 Q812 600 800 ${PULL.y}" fill="none" stroke="#8a7a50" stroke-width="5"/>
      </g>

      ${panel({ ...GAUGES, material: 'iron', mount: 'bolts', body: [['פאתום', 0], ['נתיב', 1]].map(([name, i]) => {
        const cx = GAUGES.x + 85 + i * 170;
        return `<text x="${cx}" y="${GAUGES.y + 34}" text-anchor="middle" direction="rtl" font-size="15" fill="#9fc7dd" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">${name}</text>
          <circle cx="${cx}" cy="${GAUGES.y + 112}" r="58" fill="#0e2032" stroke="#9fc7dd" stroke-width="5"/>
          <text x="${cx}" y="${GAUGES.y + 126}" text-anchor="middle" font-size="42" fill="#fff6df" font-family="Consolas, monospace">${g[i]}</text>`;
      }).join('') })}

      ${panel({ ...RULEPLATE, material: 'brass', mount: 'bolts', body: `
        <text x="${RULEPLATE.x + RULEPLATE.w / 2}" y="${RULEPLATE.y + 40}" text-anchor="middle" direction="rtl" font-size="15" fill="#2a1d05" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">פעמון ${otherTowerName()} — כלל</text>
        <text x="${RULEPLATE.x + RULEPLATE.w / 2}" y="${RULEPLATE.y + 84}" text-anchor="middle" direction="rtl" font-size="21" fill="#2a1d05" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">צלצלו ${PLATE_RULE[getRole()]}</text>
        <text x="${RULEPLATE.x + RULEPLATE.w / 2}" y="${RULEPLATE.y + 120}" text-anchor="middle" direction="rtl" font-size="13" fill="#3a2a0c" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">של שני המדים שלו — הקריאי לשותפך</text>` })}

      ${panel({ ...PULL, material: 'iron', mount: 'post', floorY: FLOOR + 90, body: `
        <text x="800" y="${PULL.y + 44}" text-anchor="middle" direction="rtl" font-size="14" fill="#9fc7dd" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">צלצולים שנקבעו</text>
        <text x="800" y="${PULL.y + 90}" text-anchor="middle" font-size="34" fill="#e8c85a" font-family="Consolas, monospace">${done ? MY_ANSWER[getRole()] : (state.flags.bellloft_count ?? 0)}</text>` })}

      <g data-mount="floor">
        ${[LADDER.x + 12, LADDER.x + LADDER.w - 12].map(lx => `<rect x="${lx - 5}" y="${LADDER.y}" width="10" height="${LADDER.h}" fill="url(#sk_iron)"/>`).join('')}
        ${Array.from({ length: 12 }, (_, i) => `<rect x="${LADDER.x + 12}" y="${LADDER.y + 30 + i * 54}" width="${LADDER.w - 24}" height="7" fill="#3a414d"/>`).join('')}
        <rect x="${LADDER.x - 16}" y="0" width="${LADDER.w + 32}" height="${LADDER.y + 4}" fill="#0a0d12"/>
      </g>

      ${markHere ? `
      <g class="beckon">
        <circle cx="800" cy="${MARK.y + 30}" r="20" fill="url(#sk_brass)" stroke="#c9a227" stroke-width="3"/>
        <text x="800" y="${MARK.y + 36}" text-anchor="middle" font-size="16" fill="#2a1d05" font-family="Consolas, monospace" font-weight="bold">${bearingOf(6)}</text>
      </g>` : ''}

      ${towerTag()}
      ${rainOutside(SLUG)}
    </svg>`;
  },

  hotspots(state) {
    const spots = [];
    const done = rung(state);
    const g = MY_GAUGES[getRole()];

    spots.push({
      id: 'gauges', ...GAUGES, label: 'שני המדים שלך',
      onInteract(game) {
        const html = `<div class="chartcard"><div class="chart-title">מדי ${towerName()}</div>
          <p>פאתום: <b>${g[0]}</b> &nbsp; נתיב: <b>${g[1]}</b></p></div>
          <div class="relay">אלו המספרים <strong>שלך</strong>. הכלל מה לעשות איתם מופיע על הלוחית של השותף שלך — שאלי אותו.</div>`;
        game.journal.add('note_gauges', { title: `מדי ${towerName()}`, category: 'note', html });
        game.dialog({ title: 'המדים', html });
      },
    });

    spots.push({
      id: 'rule', ...RULEPLATE, label: `כלל הפעמון של ${otherTowerName()}`,
      onInteract(game) {
        const html = `<div class="chartcard"><div class="chart-title">פעמון ${otherTowerName()} — כלל</div>
          <p>"צלצלו <b>${PLATE_RULE[getRole()]}</b> של שני המדים."</p></div>
          <div class="relay">זהו הכלל של <strong>השותף שלך</strong>, לא שלך. הקריאי לו אותו — ואז שאלי אותו מה הכלל שלך.</div>`;
        game.journal.add('note_rule', { title: `כלל הפעמון של ${otherTowerName()}`, category: 'note', html });
        game.dialog({ title: 'כלל הפעמון', html });
      },
    });

    if (isWest() && !state.journal.some(e => e.id === 'mark_e')) {
      spots.push({
        id: 'mark_e', ...MARK, label: 'לוחית כיוון מפליז',
        onInteract(game) {
          game.journal.add('mark_e', { title: 'המגדל המערבי — עול הפעמון', category: 'sun', sun: { rays: 6, letter: 'E' } });
          game.say(`יצוקה אל תוך עול הפעמון: לוחית מצפן מפליז, מחטה מצביעה אל ${bearingOf(6)}, והאות E. הכתובת לצידה: "נוצק לשתי ידיים — פעמון אחד מעולם לא הספיק." נרשם ביומן.`);
          game.refreshScene();
        },
      });
    }

    if (!done) {
      spots.push({
        id: 'bell', x: 660, y: 180, w: 280, h: 320, label: 'פעמון הערפל — כווני את הצלצולים',
        onInteract(game) { openBell(game); },
      });
      spots.push({
        id: 'pull', ...PULL, label: 'חבל הפעמון',
        onInteract(game) { openBell(game); },
      });
    } else {
      spots.push({
        id: 'up', ...LADDER, label: 'הסולם למעלה',
        onInteract(game) {
          if (isWest() && !game.journal.has('mark_e')) { game.say('לוחית הכיוון יצוקה בעול הפעמון — קחי אותה קודם.'); return; }
          game.completeRoom({ delay: 600 });
        },
      });
    }

    return spots;
  },

  hintContext() { return getRole(); },
  hints() {
    return [
      { text: 'המדים שלך נותנים שני מספרים; הכלל שלך אינו כאן — הוא על הלוחית של השותף שלך. הכלל שלו אצלך. החליפו כלל תמורת כלל.', cost: 60 },
      { text: 'הקריאי לשותף שלך את הכלל שעל הלוחית שלך (זהו שלו). שאלי אותו מה הכלל שעל הלוחית שלו (זהו שלך), והחילי אותו על שני מספרי המדים שלך.', cost: 120 },
      { text: isWest() ? 'הכלל במערב הוא "הפרש": 9 − 4 = 5 צלצולים.' : 'הכלל במזרח הוא "סכום": 5 + 3 = 8 צלצולים.', cost: 240 },
    ];
  },
};

function openBell(game) {
  const answer = MY_ANSWER[getRole()];
  let count = game.getFlag('bellloft_count') ?? 0;
  game.openPuzzle({
    id: 'bellloft_bell',
    title: 'כווני את פעמון הערפל',
    render(body, api) {
      body.innerHTML = `
        <div class="puzzle-hero" style="background-image:url(art/pz-bell.webp)"></div>
        <p class="puzzle-desc">קבעי כמה פעמים יצלצל הפעמון, ואז השמיעי אותו. המספר
        נובע משני המדים שלך ומהכלל שהשותף שלך מקריא לך.</p>
        <div class="puzzle-row">
          <div class="dial">
            <button class="dial-btn" data-d="1">&#9650;</button>
            <div class="dial-face" id="bl-face">${count}</div>
            <button class="dial-btn" data-d="-1">&#9660;</button>
            <div class="lever-label">צלצולים</div>
          </div>
        </div>
        <div class="puzzle-row"><button class="btn btn-primary" id="bl-ring">צלצלי בפעמון</button></div>
        <div class="puzzle-feedback"></div>`;
      const face = body.querySelector('#bl-face');
      body.querySelectorAll('.dial-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          count = Math.max(0, Math.min(12, count + Number(btn.dataset.d)));
          face.textContent = String(count);
          face.classList.remove('tick'); void face.offsetWidth; face.classList.add('tick');
          game.playSfx('click');
          game.setFlag('bellloft_count', count);
        });
      });
      body.querySelector('#bl-ring').addEventListener('click', () => {
        if (count === answer) {
          game.setFlag('bellloft_rung');
          for (let i = 0; i < Math.min(count, 6); i++) game.playBell(300 + i * 40);
          api.solved({ message: 'הפעמון מהדהד על פני הערפל, עמוק ואחיד, וצליל מענה נסחף בחזרה מן המגדל הרחוק. למרידיאן יש כיוון ברור.' });
          game.refreshScene();
        } else {
          api.fail('המספר הזה מצלצל חלול — בדקי שוב את המדים שלך מול הכלל של השותף שלך.');
        }
      });
    },
  });
}
