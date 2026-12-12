// סצנה 7 — כיפת הפנס (גמר + META).
// כל סימן כיוון הוא לוחית מצפן שהמחט שלה מצביעה לכיוון אחד בשושנת הרוחות.
// סורקים את האלומה עם כיוון השעון מצפון וקוראים את האותיות לפי הסדר:
// N:A  NE:S  E:H  SE:O  S:R  SW:E  -> ASHORE. כל יומן מחזיק רק שלושה
// סימנים — מערב: S,O,E ; מזרח: A,H,R — כך שהמילה דורשת את שני היומנים.

import { getRole, isWest, towerName } from '../role.js';
import { defs, backdrop, rainOutside, interior, beam, bearingOf, compassPlate, towerTag } from '../scenekit.js';
import { dock, DOCK, panel, shadow } from '../../../shared/js/scenekit.js';

const SLUG = 'crown';
const ANSWER = 'ASHORE';

const FLOOR = 760;
const LAMP = { cx: 470, cy: 300 };
const PLAQUE = { x: 1040, y: 640, w: 420, h: 100 };
const WHEEL = { cx: 800, cy: 700 };
const WHEEL_SPOT = { x: 712, y: 612, w: 176, h: 176 };

function won(state) { return !!state.flags.lanterncrown_set; }

export default {
  id: 'lanterncrown',
  get title() { return `${towerName()} · כיפת הפנס`; },
  get intro() {
    return 'ראש המגדל, והאלומה חיה סוף־סוף — אבל על לשון היבשה המרכזית בוערת אש מדומה ואדומה, שמושכת את ה"מרידיאן" אל הסלעים. רק הכיוון האמיתי, מכוון בשני המגדלים יחד, יכול להטביע אותה. סרקי את ששת סימני המצפן והזיני את המילה שהם מאייתים — ובידייך רק שלושה מהם, מאיה.';
  },

  scene(state) {
    const done = won(state);
    // שלושת הסימנים של שומר המגדל הזה (מתוך היומן)
    const mine = state.journal.filter(e => e.category === 'sun').sort((a, b) => a.sun.rays - b.sun.rays);

    return `
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>${defs(SLUG)}</defs>
      ${backdrop(SLUG)}
      ${interior(SLUG, { window: { x: 110, y: 90, w: 1380, h: 540, shape: 'band' }, floorY: FLOOR, panes: 6 })}

      <g clip-path="url(#${SLUG}_win)">
        <!-- האור המדומה על לשון היבשה המרכזית -->
        <path d="M720 470 q80 -26 160 0 l0 90 -160 0 z" fill="#141c26" opacity="0.85"/>
        ${done
          ? `<circle cx="800" cy="470" r="10" fill="#3a4656"/><text x="800" y="540" text-anchor="middle" direction="rtl" font-size="14" fill="#7f8a99" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">האור המדומה טובע</text>`
          : `<circle cx="800" cy="470" r="12" fill="#e05252" class="flicker"/>
             <circle cx="800" cy="470" r="34" fill="rgba(224,82,82,0.28)" class="glow"/>
             <text x="800" y="584" text-anchor="middle" direction="rtl" font-size="14" fill="#ff8f8f" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">אור מדומה — בוזזי ספינות</text>`}
        <!-- המרידיאן, עושה דרכה אל התעלה -->
        <path d="M1120 560 q80 -22 200 0 l-22 40 q-90 16 -170 0 z" fill="#1c2431" stroke="#3a4656" stroke-width="4"/>
        <rect x="1210" y="500" width="12" height="60" fill="#2b3547"/>
      </g>
      ${beam(SLUG, LAMP.cx, LAMP.cy, isWest() ? 22 : 158, 1100)}

      <!-- הפנס הגדול על כן האבן -->
      <g data-mount="floor">
        ${shadow(LAMP.cx, FLOOR + 22, 110, 12)}
        <rect x="${LAMP.cx - 40}" y="${LAMP.cy + 90}" width="80" height="${FLOOR - LAMP.cy - 80}" fill="url(#sk_iron)" stroke="#0c0f13" stroke-width="3"/>
        <rect x="${LAMP.cx - 90}" y="${FLOOR - 10}" width="180" height="32" rx="5" fill="url(#sk_iron)" stroke="#0c0f13" stroke-width="3"/>
        <path d="M${LAMP.cx - 70} ${LAMP.cy + 100} L${LAMP.cx - 62} ${LAMP.cy - 50} Q${LAMP.cx} ${LAMP.cy - 120} ${LAMP.cx + 62} ${LAMP.cy - 50} L${LAMP.cx + 70} ${LAMP.cy + 100} Z" fill="url(#sk_brass)" stroke="#3a2a0c" stroke-width="3"/>
        <circle cx="${LAMP.cx}" cy="${LAMP.cy}" r="34" fill="#ffe6a6" class="glow"/>
      </g>

      <!-- לוחית הפנס מוברגת מתחת לזכוכית -->
      ${panel({ ...PLAQUE, material: 'brass', mount: 'bolts', body: `
        <text x="${PLAQUE.x + PLAQUE.w / 2}" y="${PLAQUE.y + 28}" text-anchor="middle" direction="rtl" font-size="14" fill="#2a1d05" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">לוחית הפנס</text>
        <text x="${PLAQUE.x + PLAQUE.w / 2}" y="${PLAQUE.y + 56}" text-anchor="middle" direction="rtl" font-size="15" fill="#2a1d05" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">"סרקו את האלומה עם השעון מצפון,</text>
        <text x="${PLAQUE.x + PLAQUE.w / 2}" y="${PLAQUE.y + 80}" text-anchor="middle" direction="rtl" font-size="15" fill="#2a1d05" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">וקראו כל סימן כשהאור מוצא אותו."</text>` })}

      <!-- גלגל כוונון האלומה -->
      <g data-mount="post">
        ${shadow(WHEEL.cx, FLOOR + 110, 70, 10)}
        <rect x="${WHEEL.cx - 10}" y="${WHEEL.cy}" width="20" height="${FLOOR + 106 - WHEEL.cy}" fill="url(#sk_iron)"/>
        ${[0, 45, 90, 135].map(a => `<line x1="${WHEEL.cx - 84 * Math.cos(a * Math.PI / 180)}" y1="${WHEEL.cy - 84 * Math.sin(a * Math.PI / 180)}" x2="${WHEEL.cx + 84 * Math.cos(a * Math.PI / 180)}" y2="${WHEEL.cy + 84 * Math.sin(a * Math.PI / 180)}" stroke="#6b4a24" stroke-width="10" stroke-linecap="round"/>`).join('')}
        <circle cx="${WHEEL.cx}" cy="${WHEEL.cy}" r="66" fill="none" stroke="#6b4a24" stroke-width="12"/>
        <circle cx="${WHEEL.cx}" cy="${WHEEL.cy}" r="40" fill="${done ? '#12303f' : '#2b3547'}" stroke="#c9a227" stroke-width="4"/>
        <text x="${WHEEL.cx}" y="${WHEEL.cy - 4}" text-anchor="middle" direction="rtl" font-size="12" fill="#9fc7dd" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">אלומה</text>
        <text x="${WHEEL.cx}" y="${WHEEL.cy + 16}" text-anchor="middle" font-size="14" fill="#e8c85a" font-family="Consolas, monospace" letter-spacing="1">${done ? ANSWER : 'כווני'}</text>
      </g>

      <!-- שלושת הסימנים של שומר המגדל הזה בספר האותות -->
      ${dock({ x: 0, y: 0, w: 420, h: 200 }, `
        ${mine.map((e, i) => `
          <g transform="translate(${76 + i * 134} 84)">${compassPlate(e.sun.rays, e.sun.letter, 50)}</g>`).join('') || '<text x="210" y="96" text-anchor="middle" direction="rtl" font-size="22" fill="#6b5a3a" font-family="Heebo, \'Frank Ruhl Libre\', Georgia, serif">עדיין אין סימנים</text>'}
        <text x="210" y="190" text-anchor="middle" direction="rtl" font-size="16" fill="#6b5a3a" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">הקריאי מחט + אות לשותף</text>`, { kind: 'notebook', title: 'ספר האותות' })}

      ${towerTag()}
      ${rainOutside(SLUG)}
    </svg>`;
  },

  hotspots(state) {
    const spots = [];
    const done = won(state);

    spots.push({
      id: 'plaque', ...PLAQUE, label: 'לוחית הפנס',
      onInteract(game) {
        const html = `<div class="logbook"><div class="log-title">לוחית הפנס</div>
          <p>"סרקו את האלומה <strong>עם כיוון השעון מצפון</strong>, וקראו כל סימן כשהאור מוצא אותו."</p></div>
          <div class="relay">המחט של כל סימן מצביעה לכיוון אחד בשושנת הרוחות. אצלך שלושה ואצל השותף שלושה, מאיה. הקריאו זה לזו "מחט, אות", סרקו עם השעון מצפון — N, NE, E, SE, S, SW — וקראו את שש האותיות. הזינו את המילה בשני הגלגלים.</div>`;
        game.journal.add('note_plaque7', { title: 'לוחית הפנס', category: 'note', html });
        game.dialog({ title: 'הלוחית', html });
      },
    });

    spots.push({
      id: 'marks', ...DOCK, label: 'שלושת סימני הכיוון שלך',
      onInteract(game) {
        const mine = game.state.journal.filter(e => e.category === 'sun').sort((a, b) => a.sun.rays - b.sun.rays);
        const list = mine.map(e => `מחט <b dir="ltr">${bearingOf(e.sun.rays)}</b> = "<b>${e.sun.letter}</b>"`).join(' &nbsp; · &nbsp; ');
        const html = `<div class="chartcard"><div class="chart-title">${towerName()} — סימנים ביומן שלך</div>
          <p style="text-align:center;">${list || 'עדיין אין'}</p></div>
          <div class="relay">הקריאי את השלושה האלה לשותף וקבלי את השלושה שלו. בסריקה עם כיוון השעון מצפון, כל השישה מאייתים את מילת הנמל.</div>`;
        game.dialog({ title: 'הסימנים שלך', html });
      },
    });

    spots.push({
      id: 'false', x: 700, y: 430, w: 200, h: 160, label: 'האור המדומה',
      onInteract(game) {
        game.say(done
          ? 'מדורת השודדים היא רק כתם אדום על המים עכשיו, בלועה בתוך שתי אלומות ישרות.'
          : 'אור אדום על לשון היבשה המרכזית במקום שאין בו מגדלור — בוזזי הספינות מושכים את ה"מרידיאן" אל הסלעים. האפילי עליהם.');
      },
    });

    if (!done) {
      spots.push({
        id: 'wheel', ...WHEEL_SPOT, label: 'גלגל כוונון האלומה',
        onInteract(game) { openWheel(game); },
      });
    }

    return spots;
  },

  hintContext() { return getRole(); },
  hints() {
    return [
      { text: 'שישה סימנים מרכיבים את מילת הנמל, אבל אצלך יש רק שלושה. השותף מחזיק בשלושת האחרים — החליפו מידע.', cost: 60 },
      { text: 'הקריאו זו לזה את הסימנים כ"מחט, אות". אחר כך עברו על המצפן עם כיוון השעון מצפון — N, NE, E, SE, S, SW — וקראו את האות בכל כיוון.', cost: 120 },
      { text: 'N:A, NE:S, E:H, SE:O, S:R, SW:E — כווני את הגלגל למילה ASHORE.', cost: 240 },
    ];
  },
};

function openWheel(game) {
  game.openPuzzle({
    id: 'lanterncrown_wheel',
    title: 'כוונון האלומה',
    render(body, api) {
      body.innerHTML = `
        <div class="puzzle-hero" style="background-image:url(art/pz-crown.webp)"></div>
        <p class="puzzle-desc">אחדי את כל ששת הסימנים — השלושה שלך ושל השותף — וסרקי את האלומה עם כיוון השעון מצפון,
        תוך קריאת האות של כל סימן לפי סדר המחט. הזיני את המילה באנגלית.</p>
        <div class="puzzle-row">
          <input class="puzzle-input" id="cr-word" dir="ltr" maxlength="6" autocomplete="off"
            placeholder="6 אותיות" style="text-transform:uppercase;letter-spacing:8px;text-align:center;width:240px;" />
        </div>
        <div class="puzzle-row"><button class="btn btn-primary" id="cr-set">השלכת האלומה</button></div>
        <div class="puzzle-feedback"></div>`;
      const input = body.querySelector('#cr-word');
      const submit = () => {
        const v = (input.value || '').trim().toUpperCase();
        if (v === ANSWER) {
          game.setFlag('lanterncrown_set');
          game.playSfx('victory');
          game.refreshScene();
          game.say('האלומה נעה אל הכיוון האמיתי והאור המדומה טובע בזהב. מעל המים השחורים, יסעור חג פעם אחת בין המגדלים — המעוף שגאס עשה כל הלילה, נושא את המילה שאף אחד מכם לא היה יכול לומר לבדו, מאיה.');
          game.completeRoom({ delay: 1600 });
        } else if (v === 'EROHSA') {
          api.fail('האלומה סרקה נגד כיוון השעון. עם השעון מצפון הסדר הוא N, NE, E, SE, S, SW — הסתובבי לצד השני.');
        } else {
          api.fail('האלומה משוטטת והאור המדומה עדיין בוער — זו לא המילה. אחדי את כל ששת הסימנים עם השותף.');
        }
      };
      body.querySelector('#cr-set').addEventListener('click', submit);
      input.addEventListener('keydown', (e) => { if (e.key === 'Enter') submit(); });
    },
  });
}
