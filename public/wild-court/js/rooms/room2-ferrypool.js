// משפט 2 — בריכת המעבורת (The Ferry Pool). חציית נהר (לוגיקת טורף/טרף).
// מוטלים להעברה: גור אוצלוט, גוזל ארה, רשת תאנות־נהר. סירת הקנה נושאת
// אותך + מטען אחד. לבד על גדה נטושה, הגור טורף את הגוזל והגוזל אוכל את התאנות.
// פתרון (7 חציות): גוזל עובר, חזרה ריקה, גור עובר, גוזל חוזר, תאנות עוברות, חזרה ריקה, גוזל עובר.
// מניב: vine_cord. אסימון 2 (MANTIS, "P") על העמוד בגדה הרחוקה.

import { registerItems } from '../../../shared/js/items.js';
import { kitDefs, panel, shadow } from '../../../shared/js/scenekit.js';

registerItems({
  vine_cord: {
    name: 'חבל גפן קלוע',
    description: 'רצועת ליאנה קלועה כפול, גמישה וחזקה מכפי שהיא נראית — חבל הגרירה הרזרבי של הסירה. טוב למעבורת, למלכודת, או לקשירה מחודשת של משהו שתלוי שבור כבר מאה שנה.',
    icon: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 10 Q30 16 18 24 Q6 32 24 38" fill="none" stroke="#5aa552" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M18 10 Q36 16 24 24 Q12 32 30 38" fill="none" stroke="#3f7a37" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="24" cy="38" r="3.5" fill="#4a3626"/>
      <circle cx="15" cy="10" r="2.5" fill="#3f7a37"/>
    </svg>`,
  },
});

const EATS = [['kit', 'bird'], ['bird', 'figs']];
const CHARGES = {
  kit:  { name: 'גור האוצלוט', short: 'הגור' },
  bird: { name: 'גוזל הארה',  short: 'הגוזל' },
  figs: { name: 'רשת תאנות־הנהר', short: 'התאנות' },
};

function pos(flags, who) {
  const v = flags[`ferrypool_pos_${who}`];
  return (v === 'far' || v === 'coracle') ? v : 'near';
}
function playerFar(flags) { return !!flags.ferrypool_playerFar; }
function bank(flags, who) {
  const p = pos(flags, who);
  return p === 'coracle' ? (playerFar(flags) ? 'far' : 'near') : p;
}

const POST_N = { x: 548, top: 500, base: 620 };
const POST_F = { x: 1262, top: 430, base: 540 };
const CARVE = { x: 1284, y: 440, w: 140, h: 64 };
const STAIRS = { x: 1384, y: 524, w: 200, h: 136 };
const NEAR_SLOTS = { kit: [420, 586], bird: [310, 560], figs: [220, 600] };
const FAR_SLOTS = { kit: [1112, 522], bird: [1192, 500], figs: [1032, 544] };
const CORACLE = { near: [640, 660], far: [1070, 660] };

export default {
  id: 'ferrypool',
  solution: () => {
    const who = ['kit', 'bird', 'figs'], key = (s) => `${s.me}|${who.map(w => s[w]).join('')}`;
    const safe = (s) => EATS.every(([a, b]) => !(s[a] === s[b] && s[a] !== s.me));
    let frontier = [{ me: 0, kit: 0, bird: 0, figs: 0 }], seen = new Set([key(frontier[0])]);
    for (let n = 1; n < 12; n++) {
      const next = [];
      for (const s of frontier) for (const take of [null, ...who.filter(w => s[w] === s.me)]) {
        const t = { ...s, me: 1 - s.me }; if (take) t[take] = t.me;
        if (!safe(t) || seen.has(key(t))) continue;
        if (who.every(w => t[w] === 1)) return [`${['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'][n]} crossings`];
        seen.add(key(t)); next.push(t);
      }
      frontier = next;
    }
    return ['no safe crossing'];
  },
  lintStates: [{ label: 'נפתר', flags: { ferrypool_ferried: true, ferrypool_playerFar: true }, inventory: ['vine_cord'] }],
  title: 'בריכת המעבורת',
  intro: 'השער מוציא אותך אל שפת אולם מוצף ושחור, שקט כזכוכית יצוקה, ועל הגדה הקרובה מחכים שלושה נוסעים קטנים להעברה: גור אוצלוט, גוזל ארה ארגמנית ורשת של תאנות־נהר — בעוד סירת קנים קלועה נעה על חבל גלגלת מגפן אל מדרגה רחוקה, וגאס קורא את החריטה שעל עמוד המעבורת בהנאה הקודרת של מי שכבר עשה את זה בדרך הקשה.',

  scene(state) {
    const f = state.flags;
    const pFar = playerFar(f);
    const ferried = !!f.ferrypool_ferried;
    const cordHere = !f.ferrypool_cordTaken;
    const tokenHere = !(state.journal || []).some(e => e.id === 'token2');

    const charge = (who, cx, cy) => {
      if (who === 'kit') return `
        <g transform="translate(${cx},${cy})">
          <ellipse cx="0" cy="8" rx="20" ry="13" fill="#c98a3f" stroke="#7a5222" stroke-width="2"/>
          <circle cx="-14" cy="-6" r="12" fill="#c98a3f" stroke="#7a5222" stroke-width="2"/>
          <path d="M-22 -14 l-2 -8 l7 4 M-8 -15 l2 -8 l-7 5" fill="#c98a3f" stroke="#7a5222" stroke-width="1.5"/>
          <circle cx="-18" cy="-7" r="1.6" fill="#2c1e12"/><circle cx="-10" cy="-7" r="1.6" fill="#2c1e12"/>
          <path d="M-16 -2 q2 2 4 0" stroke="#2c1e12" stroke-width="1.4" fill="none"/>
          <g fill="#7a5222"><circle cx="4" cy="4" r="1.8"/><circle cx="12" cy="8" r="1.8"/><circle cx="6" cy="12" r="1.8"/></g>
          <path d="M18 6 q12 -2 14 -12" fill="none" stroke="#c98a3f" stroke-width="4" stroke-linecap="round"/>
        </g>`;
      if (who === 'bird') return `
        <g transform="translate(${cx},${cy})">
          <ellipse cx="0" cy="6" rx="14" ry="18" fill="#c0392b" stroke="#7a1f16" stroke-width="2"/>
          <path d="M10 -2 Q24 0 22 14 Q14 12 10 6 Z" fill="#2f6fb0"/>
          <path d="M-8 8 Q-20 12 -18 22 Q-10 18 -6 12 Z" fill="#e0a52e"/>
          <circle cx="-2" cy="-12" r="9" fill="#c0392b" stroke="#7a1f16" stroke-width="2"/>
          <circle cx="-4" cy="-13" r="1.7" fill="#f5f0dd"/><circle cx="-4" cy="-13" r="0.9" fill="#1c1208"/>
          <path d="M-10 -12 q-8 1 -8 5 q6 0 9 -2 z" fill="#2c2418"/>
        </g>`;
      return `
        <g transform="translate(${cx},${cy})">
          <path d="M-18 -6 Q-22 16 0 20 Q22 16 18 -6 Z" fill="none" stroke="#6b5535" stroke-width="2"/>
          <path d="M-14 -2 L14 -2 M-16 6 L16 6 M-12 14 L12 14 M-6 -6 L-2 20 M6 -6 L2 20" stroke="#6b5535" stroke-width="1.4" opacity="0.8"/>
          <circle cx="-6" cy="2" r="6" fill="#6a8a3a"/><circle cx="7" cy="0" r="6.5" fill="#84a648"/>
          <circle cx="0" cy="11" r="6" fill="#6a8a3a"/><circle cx="-9" cy="12" r="4.5" fill="#84a648"/>
          <path d="M-18 -6 q6 -8 18 -7 q12 -1 18 7" fill="none" stroke="#5aa552" stroke-width="2.5"/>
        </g>`;
    };

    const nearSlots = NEAR_SLOTS;
    const farSlots = FAR_SLOTS;
    const coracleCenter = pFar ? CORACLE.far : CORACLE.near;
    const coracleSlot = [coracleCenter[0], coracleCenter[1] - 26];

    const drawCharge = (who) => {
      const p = pos(f, who);
      if (p === 'coracle') return charge(who, coracleSlot[0], coracleSlot[1]);
      const b = bank(f, who);
      const [x, y] = b === 'far' ? farSlots[who] : nearSlots[who];
      return charge(who, x, y);
    };

    return `
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>
        ${kitDefs()}
        <linearGradient id="gd_ferry_wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#070d08"/>
          <stop offset="0.5" stop-color="#0e1c12"/>
          <stop offset="1" stop-color="#16281a"/>
        </linearGradient>
        <linearGradient id="gd_ferry_water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#0c1a14"/>
          <stop offset="0.5" stop-color="#0a2018"/>
          <stop offset="1" stop-color="#061510"/>
        </linearGradient>
        <linearGradient id="gd_ferry_ledge" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#3f4a3c"/>
          <stop offset="1" stop-color="#1c2718"/>
        </linearGradient>
        <linearGradient id="gd_ferry_beam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="rgba(159,212,168,0.22)"/>
          <stop offset="1" stop-color="rgba(159,212,168,0)"/>
        </linearGradient>
        <linearGradient id="gd_ferry_reed" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#8a7a44"/>
          <stop offset="1" stop-color="#5c4e28"/>
        </linearGradient>
      </defs>
      <style>
        @keyframes ferry_shine { 0%,100% { opacity:0.35; } 50% { opacity:0.7; } }
        @keyframes ferry_fly1 { 0%,100% { transform: translate(0,0);} 50% { transform: translate(20px,-16px);} }
        @keyframes ferry_fly2 { 0%,100% { transform: translate(0,0);} 50% { transform: translate(-22px,12px);} }
      </style>

      <foreignObject x="0" y="0" width="1600" height="900"><video xmlns="http://www.w3.org/1999/xhtml" autoplay loop muted playsinline poster="art/ferrypool.webp" style="width:100%;height:100%;object-fit:cover;display:block;"><source src="art/ferrypool.mp4" type="video/mp4"/></video></foreignObject>

      <g stroke="#1c3a2c" stroke-width="2" fill="none" opacity="0.5">
        <path d="M200 600 Q800 576 1400 604" style="animation: ferry_shine 6s ease-in-out infinite"/>
        <path d="M120 680 Q800 654 1500 686" style="animation: ferry_shine 7s ease-in-out infinite; animation-delay:-2s"/>
        <path d="M260 764 Q800 740 1360 770" style="animation: ferry_shine 8s ease-in-out infinite; animation-delay:-4s"/>
      </g>

      <line x1="${POST_N.x}" y1="${POST_N.top}" x2="${POST_F.x}" y2="${POST_F.top}" stroke="#4a3626" stroke-width="4"/>
      <line x1="${POST_N.x}" y1="${POST_N.top + 8}" x2="${POST_F.x}" y2="${POST_F.top + 8}" stroke="#5aa552" stroke-width="2" opacity="0.6"/>
      <g data-mount="floor">
        ${shadow(POST_N.x, POST_N.base, 22, 5)}
        <rect x="${POST_N.x - 10}" y="${POST_N.top}" width="20" height="${POST_N.base - POST_N.top}" rx="4" fill="#4a3626" stroke="#2a1e14" stroke-width="2"/>
        <circle cx="${POST_N.x}" cy="${POST_N.top}" r="12" fill="none" stroke="#6b4f37" stroke-width="4"/>
        ${cordHere ? `<g class="beckon"><path d="M${POST_N.x - 26} ${POST_N.top + 48} q-10 14 2 26 q12 -6 8 -20" fill="none" stroke="#5aa552" stroke-width="4" stroke-linecap="round"/><circle cx="${POST_N.x - 22}" cy="${POST_N.top + 76}" r="4" fill="#3f7a37"/></g>` : ''}
      </g>
      <g data-mount="floor">
        ${shadow(POST_F.x, POST_F.base, 22, 5)}
        <rect x="${POST_F.x - 10}" y="${POST_F.top}" width="20" height="${POST_F.base - POST_F.top}" rx="4" fill="#4a3626" stroke="#2a1e14" stroke-width="2"/>
        <circle cx="${POST_F.x}" cy="${POST_F.top}" r="12" fill="none" stroke="#6b4f37" stroke-width="4"/>
      </g>
      ${panel({ ...CARVE, material: 'darkwood', mount: 'nails', rx: 4, body: `
        <path d="M${CARVE.x + 16} ${CARVE.y + 20} h${CARVE.w - 32} M${CARVE.x + 16} ${CARVE.y + 34} h${CARVE.w - 42} M${CARVE.x + 16} ${CARVE.y + 48} h${CARVE.w - 34}" stroke="#9fd48a" stroke-width="2" opacity="0.55"/>` })}
      ${tokenHere ? `
        <g class="beckon">
          <circle cx="${POST_F.x}" cy="${POST_F.top - 18}" r="16" fill="#6b4f37" stroke="#d1a53f" stroke-width="2.5"/>
          <path d="M${POST_F.x} ${POST_F.top - 28} L${POST_F.x} ${POST_F.top - 8} M${POST_F.x} ${POST_F.top - 22} q-6 1 -8 -4 M${POST_F.x} ${POST_F.top - 22} q6 1 8 -4 M${POST_F.x} ${POST_F.top - 8} l-4 5 M${POST_F.x} ${POST_F.top - 8} l4 5"
            stroke="#ffe08a" stroke-width="1.6" fill="none" stroke-linecap="round"/>
          <text x="${POST_F.x}" y="${POST_F.top - 37}" text-anchor="middle" font-size="12" fill="#ffe08a" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">P</text>
        </g>` : ''}
      <g>
        <ellipse cx="${coracleCenter[0]}" cy="${coracleCenter[1] + 10}" rx="86" ry="18" fill="#0a1a12" opacity="0.6"/>
        <image href="art/ferry-coracle.webp" x="${coracleCenter[0] - 92}" y="${coracleCenter[1] - 46}" width="184" height="127" preserveAspectRatio="xMidYMid meet"/>
        <line x1="${coracleCenter[0]}" y1="${coracleCenter[1] - 14}" x2="${pFar ? POST_F.x : POST_N.x}" y2="${pFar ? POST_F.top + 8 : POST_N.top + 8}" stroke="#5aa552" stroke-width="2"/>
        <circle cx="${coracleCenter[0] + (pFar ? 40 : -40)}" cy="${coracleCenter[1] - 18}" r="7" fill="#9ce08a" opacity="0.9" class="glow"/>
      </g>

      ${drawCharge('figs')}
      ${drawCharge('kit')}
      ${drawCharge('bird')}

      <g data-mount="wall">
        ${ferried
          ? `<text x="${STAIRS.x + STAIRS.w / 2}" y="${STAIRS.y - 10}" text-anchor="middle" direction="rtl" font-size="14" fill="#9ce08a" class="flicker" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">המדרגות עולות</text>`
          : `${Array.from({ length: 9 }, (_, i) => `<path d="M${STAIRS.x + 10 + i * 24} ${STAIRS.y} q${i % 2 ? 10 : -10} ${STAIRS.h / 2} 0 ${STAIRS.h}" stroke="#2f4a26" stroke-width="7" fill="none" stroke-linecap="round"/>`).join('')}
             <text x="${STAIRS.x + STAIRS.w / 2}" y="${STAIRS.y - 10}" text-anchor="middle" direction="rtl" font-size="12" fill="#8fa37a" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif" paint-order="stroke" stroke="#05100a" stroke-width="3">חתום</text>`}
      </g>
      <g style="animation: ferry_fly1 11s ease-in-out infinite"><circle cx="900" cy="300" r="4" fill="#ffe08a" class="glow fast"/></g>
      <g style="animation: ferry_fly2 13s ease-in-out infinite"><circle cx="1080" cy="380" r="3.5" fill="#ffe08a" class="glow fast"/></g>
      <g style="animation: ferry_fly1 12s ease-in-out infinite; animation-delay:-5s"><circle cx="360" cy="520" r="3.5" fill="#ffe08a" class="glow fast"/></g>

      <ellipse cx="600" cy="620" rx="460" ry="34" fill="rgba(159,212,168,0.05)" class="fog"/>
      <ellipse cx="1100" cy="700" rx="440" ry="30" fill="rgba(159,212,168,0.05)" class="fog reverse"/>

      <path d="M0 900 L0 858 Q800 900 1600 858 L1600 900 Z" fill="#05100a"/>
    </svg>`;
  },

  hotspots(state) {
    const f = state.flags;
    const spots = [];
    const pFar = playerFar(f);
    const ferried = !!f.ferrypool_ferried;

    if (!f.ferrypool_cordTaken) {
      spots.push({
        id: 'cord', x: POST_N.x - 70, y: POST_N.top + 30, w: 90, h: 80, label: 'חבל גפן מגולגל',
        onInteract(game) {
          game.setFlag('ferrypool_cordTaken');
          game.addItem('vine_cord', { from: { x: POST_N.x - 22, y: POST_N.top + 62 } });
          game.say('את כורכת את חבל הגרירה הרזרבי של הסירה על כתפך — שזירה כפולה של ליאנה, חזקה יותר ממה שלחבל מותר להיות. "קחי כל מה שלא ממוסמר למקום," מייעץ גאס. "זכות הסניגורית. וגם הרגל טוב באופן כללי."');
          game.refreshScene();
        },
      });
    }

    spots.push({
      id: 'postcarving', x: CARVE.x - 4, y: CARVE.y - 6, w: CARVE.w + 8, h: CARVE.h + 12, label: 'החריטה על עמוד המעבורת',
      onInteract(game) {
        const html = `<div class="leaf-tablet carved"><div class="leaf-title">חרוט על עמוד המעבורת</div>
          "סירת הקנים נושאת את הספנית ומטען אחד בלבד. בית הדין סופר את מה שמגיע."</div>`;
        game.journal.add('note_ferrylaw', { title: 'חוק המעבורת (בריכת המעבורת)', category: 'note', html });
        game.dialog({ title: 'עמוד המעבורת', html });
      },
    });

    const chargeSpot = (who, x, y, w, h) => {
      const b = bank(f, who);
      const p = pos(f, who);
      const here = (p === 'coracle') || (b === (pFar ? 'far' : 'near'));
      spots.push({
        id: `charge_${who}`, x, y, w, h,
        label: CHARGES[who].name,
        onInteract(game) {
          if (who === 'bird' && !game.getFlag('ferrypool_birdHeard')) {
            game.setFlag('ferrypool_birdHeard');
            game.journal.add('note_birdvoice', {
              title: 'קולו של הגוזל (בריכת המעבורת)', category: 'note',
              html: `<div class="leaf-tablet"><div class="leaf-title">בקולך שלך</div>
                גוזל הארה מטה את ראשו וחוזר, בקול שהוא ללא ספק <strong>הקול שלך</strong>,
                כאילו נקלט בהקלטה שמעולם לא ערכת:
                <em>"רביע תשע. לסמן את הקפוק הגדול. יש כסף טוב בעמק הזה."</em></div>`,
            });
            game.say('הגוזל פוער את מקורו והקול שלך עצמך בוקע ממנו, מתכתי ומדויק: "רביע תשע. לסמן את הקפוק הגדול. יש כסף טוב בעמק הזה." מעולם לא אמרת זאת במקום שציפור יכלה לשמוע. את כמעט בטוחה בכך. גאס מביט בך בקפידה ופעם אחת אינו אומר מילה.');
            return;
          }
          handleCharge(game, who, here);
        },
      });
    };
    const place = (who) => {
      const p = pos(f, who);
      if (p === 'coracle') {
        const c = pFar ? CORACLE.far : CORACLE.near;
        return [c[0] - 44, c[1] - 26 - 40, 88, 90];
      }
      const b = bank(f, who);
      const s = (b === 'far' ? FAR_SLOTS : NEAR_SLOTS)[who];
      return [s[0] - 44, s[1] - 44, 88, 92];
    };
    ['kit', 'bird', 'figs'].forEach(who => { const [x, y, w, h] = place(who); chargeSpot(who, x, y, w, h); });

    const cc = pFar ? CORACLE.far : CORACLE.near;
    spots.push({
      id: 'coracle', x: cc[0] - 90, y: cc[1] - 50, w: 180, h: 110, label: 'סירת הקנים',
      onInteract(game) { crossRiver(game); },
    });

    if (!(state.journal || []).some(e => e.id === 'token2')) {
      spots.push({
        id: 'token2', x: POST_F.x - 32, y: POST_F.top - 60, w: 64, h: 60, label: 'דיסקית על העמוד הרחוק',
        onInteract(game) {
          if (!playerFar(game.state.flags)) {
            game.say('דיסקית מגולפת תלויה על העמוד שבגדה הרחוקה, פני גמל שלמה הלוכדים את האור. היא נמצאת בצד הלא נכון של הרבה מים שחורים. תצטרכי לעמוד שם כדי לקחת אותה.');
            return;
          }
          game.journal.add('token2', { title: 'אסימון בית הדין — העמוד הרחוק', category: 'sun', sun: { creature: 'mantis', letter: 'P' } });
          game.say('את מסירה את הדיסקית מהעמוד הרחוק: גמל שלמה בתנוחת תפילה, ומתחתיו האות P. "מוצג מספר שתיים," ממלמל גאס, רוכב כעת על כתפך. "בית הדין בהחלט מנהל תיק מסודר."');
          game.refreshScene();
        },
      });
    }

    spots.push({
      id: 'stairs', plate: 'מדרגות האבן', x: STAIRS.x, y: STAIRS.y, w: STAIRS.w, h: STAIRS.h, label: ferried ? 'המדרגות הרחוקות' : 'המדרגות החתומות',
      onInteract(game) {
        if (!game.getFlag('ferrypool_ferried')) {
          game.say('מדרגות מטפסות מהמדרגה הרחוקה אל חורשת גזעים מצוירים — אך הדרך חתומה עד ששלושת הנוסעים יעמדו בטוחים על הגדה הרחוקה, שלמים כולם. בית הדין סופר את מה שמגיע, והוא עדיין סופר.');
          return;
        }
        if (!playerFar(game.state.flags)) {
          game.say('המדרגות נמצאות בגדה הרחוקה, ואת לא. עוד חצייה אחת, ספנית.');
          return;
        }
        if (!game.hasItem('vine_cord')) {
          game.say('גאס מושך בשרוולך לכיוון העמוד הקרוב. "חבל הגרירה, סניגורית. נזדקק לחבל לפני שהלילה ייגמר — בטחי בסניגור שלך וקחי אותו."');
          return;
        }
        if (!game.journal.has('token2')) {
          game.say('גאס מצליף בזנבו אל העמוד הרחוק. "אסימון גמל השלמה, מאיה. על העמוד שלצדך. בית הדין סופר את היוצאים בקפדנות שבה הוא סופר את הבאים."');
          return;
        }
        game.say('שלושתם בטוחים, שלושתם הגיעו שלמים — המדרגות נפתחות באנחת אבן שוקעת, ואת מטפסת אל האור הירוק של חורשה מצוירת.');
        game.completeRoom({ delay: 700 });
      },
    });

    spots.push({
      id: 'pool', x: 700, y: 560, w: 300, h: 120, label: 'הבריכה השחורה',
      onInteract(game) {
        game.say('המים שחורים וסבלניים ואינם מחזירים דבר מלבד בבואתך המרטטת — מודדת במקום שאינו מופיע באף מדידה. משהו ארוך חולף מתחת לפני השטח, בלי למהר, ומחליט שאינך עניינו עדיין.');
      },
    });

    return spots;
  },

  hints: [
    { text: 'שימי לב מי משגיח על מי — בחני כל מטען והוא יספר לך על טבעו. הסירה נושאת רק אחד בכל פעם, כך שמישהו יצטרך לשוט פעמיים.', cost: 60 },
    { text: 'אסור להשאיר את הגוזל לבד עם הגור או עם התאנות. העבירי את הגוזל ראשון; כשתביאי את המטען השני, קחי את הגוזל בחזרה איתך.', cost: 120 },
    { text: 'גוזל עובר, חזרה ריקה, גור עובר, גוזל חוזר, תאנות עוברות, חזרה ריקה, גוזל עובר. שבע חציות (seven crossings).', cost: 240 },
  ],
};

function handleCharge(game, who, here) {
  const f = game.state.flags;
  const p = pos(f, who);

  if (p === 'coracle') {
    game.setFlag(`ferrypool_pos_${who}`, playerFar(f) ? 'far' : 'near');
    game.playSfx('click');
    if (!checkFerried(game)) {
      game.say(`את מרימה את ${CHARGES[who].name} מתוך הסירה אל הגדה ה${playerFar(f) ? 'רחוקה' : 'קרובה'}.`);
    }
    game.refreshScene();
    return;
  }

  if (!here) {
    game.say(`${CHARGES[who].name} בצד השני של המים. אינך יכולה להגיע מכאן — הביאי קודם את הסירה.`);
    return;
  }

  const aboard = ['kit', 'bird', 'figs'].find(w => pos(f, w) === 'coracle');
  if (aboard && aboard !== who) {
    describeNature(game, who);
    game.say(`הסירה כבר נושאת את ${CHARGES[aboard].name}. היא נושאת את הספנית ומטען אחד בלבד — לא יותר. הורידי קודם את הנוסע הזה, או שוטי איתו לצד השני.`);
    return;
  }

  game.setFlag(`ferrypool_pos_${who}`, 'coracle');
  game.playSfx('click');
  describeNature(game, who);
  game.refreshScene();
}

function describeNature(game, who) {
  const key = `ferrypool_nature_${who}`;
  const first = !game.getFlag(key);
  if (first) game.setFlag(key);
  const lines = {
    kit: 'גור האוצלוט מתיישב בסירה, וצופה בגוזל כמו שרעב צופה בחלון. אילו נשאר לבדו עם הגוזל, הוא לא היה נשאר רעב לזמן רב.',
    bird: 'גוזל הארה מקפץ לסירה ומדדה מיד לעבר התאנות. לבד איתן, הוא יאכל כל אחת מהן; לבד עם הגור, הוא ייאכל בעצמו.',
    figs: 'רשת תאנות־הנהר מריחה כמו פיתוי עם ידית. כל בעל מקור שיישאר לצידן יתכבד בעצמו.',
  };
  if (first) {
    game.journal.add(`note_nature_${who}`, {
      title: `טבעו של ${CHARGES[who].short} (בריכת המעבורת)`, category: 'note',
      html: `<div class="leaf-tablet"><div class="leaf-title">${CHARGES[who].name}</div>${lines[who]}</div>`,
    });
  }
  game.say(lines[who]);
}

function crossRiver(game) {
  const f = game.state.flags;
  const departed = playerFar(f) ? 'far' : 'near';
  const left = ['kit', 'bird', 'figs'].filter(w => pos(f, w) !== 'coracle' && bank(f, w) === departed);
  const has = (w) => left.includes(w);

  if (has(EATS[0][0]) && has(EATS[0][1])) {
    game.playSfx('wrong');
    game.say('את דוחפת את הסירה — ואוזני הגור נצמדות לאחור, כל גופו נדרך לעבר הגוזל. את מושכת את הסירה חזרה לגדה ברגע האחרון, לבך הולם כעש לכוד. בית הדין סופר את מה שמגיע, וארה חצי־אכולה אינה מגיעה כלל.');
    return;
  }
  if (has(EATS[1][0]) && has(EATS[1][1])) {
    game.playSfx('wrong');
    game.say('החבל נמתח — ומאחורייך הגוזל כבר נועץ מקור ברשת התאנות. את חוזרת במהירות ומגרשת אותו לפני שיספיק לזלול. תשאירי את הציפור לבד עם הפיתוי ולא יישאר מה להעביר מלבד רשת ריקה.');
    return;
  }

  game.setFlag('ferrypool_playerFar', !playerFar(f));
  game.playSfx('creak');
  if (!checkFerried(game)) {
    game.say(playerFar(game.state.flags)
      ? 'סירת הקנים מחליקה אל המדרגה הרחוקה על החבל המזמר.'
      : 'סירת הקנים גולשת חזרה אל הגדה הקרובה, בידיים ריקות או אחרת.');
  }
  game.refreshScene();
}

function checkFerried(game) {
  const f = game.state.flags;
  if (f.ferrypool_ferried) return false;
  const allFar = ['kit', 'bird', 'figs'].every(w => pos(f, w) === 'far');
  if (!(allFar && playerFar(f))) return false;
  game.setFlag('ferrypool_ferried');
  game.journal.add('note_ferried', {
    title: 'שלושתם הועברו (בריכת המעבורת)', category: 'note',
    html: `<div class="leaf-tablet"><div class="leaf-title">המניין</div>
      גור, גוזל ותאנות: שלושתם בטוחים על הגדה הרחוקה, שלמים כולם. המניין הראשון של
      בית הדין יצא מאוזן. <em>"העברה נאותה,"</em> מודה גאס. <em>"המדרגות מכירות בכך."</em></div>`,
  });
  game.say('זה האחרון שבהם — גור, גוזל ותאנות, שלושתם בטוחים על המדרגה הרחוקה וכל אחד מהם שלם. מאחורייך המים השחורים שוכבים שטוחים ומרומים. המדרגות הרחוקות נפתחות באנחה עמוקה.');
  return true;
}
