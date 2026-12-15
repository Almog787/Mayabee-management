// משפט 5 — גלריית המורפו (The Morpho Gallery). אתנחתא: השלמת פסיפס בסימטריית מראה.
// הכנף השמאלית של פסיפס המורפו שלמה אך דהויה; שימוש בעדשת הענבר מאיר אותה (morpho_wingRevealed).
// בכנף הימנית שש תושבות ריקות; השלימי אותה כהשתקפות מראה של הכנף השמאלית.
// מניב: beeswax_lump. צירוף beeswax_lump + ochre_pot -> oath_seal_paste.
// אסימון 5 (HARPY, "C") בגומחה. רמז מטרים: תהלוכת הנאשמים.

import { registerItems, registerCombos } from '../../../shared/js/items.js';
import { kitDefs, shadow } from '../../../shared/js/scenekit.js';

registerItems({
  beeswax_lump: {
    name: 'גוש שעוות דבורים',
    description: 'מפרק זהוב וחמים של שעוות חלת־דבש פראית, מתוק וגמיש, שעדיין מזמזם חרישית בזיכרון הכוורת. הוא מבקש להילחץ לצורתו של דבר חשוב.',
    icon: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
      <path d="M14 20 Q10 34 20 40 Q34 42 36 28 Q38 16 26 12 Q16 10 14 20 Z" fill="#e8c85a" stroke="#a8842a" stroke-width="2"/>
      <path d="M20 22 l4 -3 l4 3 l-2 5 l-4 0 z" fill="#c9a227" opacity="0.7"/>
      <path d="M26 30 l3 -2 l3 2 l-1 4 l-4 0 z" fill="#c9a227" opacity="0.6"/>
      <circle cx="18" cy="30" r="2" fill="#fff2c0" opacity="0.8"/>
    </svg>`,
  },
  oath_seal_paste: {
    name: 'משחת חותם השבועה',
    description: 'שעוות דבורים שנלושה חמה עם אוכרה אדומה עד שהשתיים נעשו לאחת — שעוות החותם של החורשה, לשבועות ולקווי גבול. ריחה הוא בדיוק, וללא טעות, ריח של הבטחה.',
    icon: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
      <path d="M14 20 Q10 34 20 40 Q34 42 36 28 Q38 16 26 12 Q16 10 14 20 Z" fill="#c97a3a" stroke="#7d3a12" stroke-width="2"/>
      <path d="M18 22 Q24 18 30 22 Q26 28 20 28 Q18 24 18 22 Z" fill="#e8c85a" opacity="0.65"/>
      <circle cx="26" cy="32" r="3" fill="#a3541f"/>
      <circle cx="19" cy="31" r="1.6" fill="#fff2c0" opacity="0.7"/>
    </svg>`,
  },
});

registerCombos([
  {
    pair: ['beeswax_lump', 'ochre_pot'],
    onCombine(game) {
      game.removeItem('beeswax_lump');
      game.removeItem('ochre_pot');
      game.addItem('oath_seal_paste', { silent: true });
      game.journal.add('note_oathseal', {
        title: 'משחת חותם השבועה (הוכנה)', category: 'note',
        html: `<div class="leaf-tablet"><div class="leaf-title">נילוש לאחד</div>
          שעוות דבורים שלושתה בחום עם אוכרה אדומה עד שנעשו למשחה חומה־אדמדמה אחת —
          שעוות החותם של החורשה. <em>"חותם שבועה? היית יכולה להיות נוטריונית למופת,"</em>
          מעיר גאס. <em>"שמרי את המחשבה הזאת. ואת המשחה."</em></div>`,
      });
      game.say('את לשה את האוכרה לתוך השעווה הרכה עד שהשתיים לא תיפרדנה שוב — משחה חמימה בגוון חלודה שריחה בדיוק כמו הבטחה. "חותם שבועה?" אומר גאס ואוזניו נזקפות. "היית נוטריונית נהדרת, מאיה שקד. שמרי את המחשבה הזאת. ואת המשחה."');
    },
  },
]);

const SOCKETS = ['to', 'ti', 'mo', 'mi', 'lo', 'li'];
const SOLUTION = {
  to: 'azure_teardrop', ti: 'gold_disc',
  mo: 'violet_oval',    mi: 'azure_disc',
  lo: 'gold_teardrop',  li: 'violet_disc',
};
const SOCKET_LABEL = {
  to: 'עליון · חיצוני', ti: 'עליון · פנימי', mo: 'אמצע · חיצוני',
  mi: 'אמצע · פנימי', lo: 'תחתון · חיצוני', li: 'תחתון · פנימי',
};
const TRAY = ['azure_teardrop', 'gold_disc', 'violet_oval', 'azure_disc', 'gold_teardrop', 'violet_disc', 'red_disc', 'green_teardrop', 'azure_square'];

const TCOLOR = { azure: '#4a90d9', gold: '#e8c85a', violet: '#9b6fc9', red: '#c0392b', green: '#5aa552' };
function tessera(id, size = 34, flip = false) {
  const [color, shape] = id.split('_');
  const c = TCOLOR[color];
  const t = flip ? `transform="scale(-1,1) translate(-${size},0)"` : '';
  const cx = size / 2, cy = size / 2;
  let body = '';
  if (shape === 'disc') body = `<circle cx="${cx}" cy="${cy}" r="${size * 0.34}" fill="${c}"/>`;
  else if (shape === 'square') body = `<rect x="${cx - size * 0.3}" y="${cy - size * 0.3}" width="${size * 0.6}" height="${size * 0.6}" rx="2" fill="${c}"/>`;
  else if (shape === 'oval') body = `<ellipse cx="${cx}" cy="${cy}" rx="${size * 0.38}" ry="${size * 0.24}" fill="${c}" transform="rotate(-24 ${cx} ${cy})"/>`;
  else body = `<path d="M${cx} ${cy - size * 0.36} Q${cx + size * 0.3} ${cy} ${cx} ${cy + size * 0.34} Q${cx - size * 0.3} ${cy} ${cx} ${cy - size * 0.36} Z" fill="${c}"/>`;
  return `<g ${t}>${body}<circle cx="${cx - size * 0.12}" cy="${cy - size * 0.12}" r="${size * 0.05}" fill="#fff" opacity="0.5"/></g>`;
}

function placementsFrom(flags) {
  try {
    const o = JSON.parse(flags.morpho_place || '{}');
    return (o && typeof o === 'object') ? o : {};
  } catch { return {}; }
}

const SCREEN = 'M524 706 L524 300 Q526 120 776 40 Q1026 120 1028 300 L1028 706 Z';
const MOSAIC_SCALE = 0.74;
const COMB_DX = 220;
const msc = (x, y) => [800 + (x - 800) * MOSAIC_SCALE, 450 + (y - 450) * MOSAIC_SCALE];

export default {
  id: 'morpho',
  solution: Object.values(SOLUTION).map(id => id.replace('_', ' ')),
  lintStates: [{ label: 'נפתר', flags: { morpho_solved: true }, inventory: ['beeswax_lump'] }],
  title: 'גלריית המורפו',
  intro: 'דלת הטוטם מכניסה אותך אל אפסיס שטוף אור חיוור וחסר מקור, שבו כל הקיר המרוחק הוא פסיפס אדיר אחד של פרפר מורפו — כנף אחת בוערת בכחול, השנייה חצי־גמורה, תושבותיה הריקות ממתינות כשיניים חסרות — ומאה פרפרי מורפו חיים מרחפים באוויר הדומם כאילו הקיר נושף אותם החוצה.',

  scene(state) {
    const revealed = !!state.flags.morpho_wingRevealed;
    const solved = !!state.flags.morpho_solved;
    const waxHere = !state.flags.morpho_waxTaken;
    const tokenHere = !(state.journal || []).some(e => e.id === 'token5');
    const place = placementsFrom(state.flags);

    const RS = { to: [980, 350], ti: [900, 360], mo: [1000, 450], mi: [905, 450], lo: [980, 545], li: [900, 535] };
    const LS = { to: [620, 350], ti: [700, 360], mo: [600, 450], mi: [695, 450], lo: [620, 545], li: [700, 535] };

    return `
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>
        ${kitDefs()}
        <linearGradient id="gd_morph_air" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#0e1c12"/>
          <stop offset="0.5" stop-color="#13251a"/>
          <stop offset="1" stop-color="#1c3324"/>
        </linearGradient>
        <linearGradient id="gd_morph_floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#1d301f"/>
          <stop offset="1" stop-color="#070d08"/>
        </linearGradient>
        <radialGradient id="gd_morph_apse" cx="0.5" cy="0.4" r="0.7">
          <stop offset="0" stop-color="rgba(203,230,255,0.28)"/>
          <stop offset="0.6" stop-color="rgba(159,212,168,0.10)"/>
          <stop offset="1" stop-color="rgba(159,212,168,0)"/>
        </radialGradient>
        <linearGradient id="gd_morph_wingL" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="${revealed ? '#2f6fb0' : '#2a3630'}"/>
          <stop offset="1" stop-color="${revealed ? '#4a90d9' : '#354339'}"/>
        </linearGradient>
        <linearGradient id="gd_morph_wingR" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#2a3630"/>
          <stop offset="1" stop-color="#354339"/>
        </linearGradient>
        <linearGradient id="gd_morph_beam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="rgba(203,230,255,0.22)"/>
          <stop offset="1" stop-color="rgba(203,230,255,0)"/>
        </linearGradient>
      </defs>
      <style>
        @keyframes morph_flit1 { 0%{transform:translate(0,0) rotate(0);} 50%{transform:translate(40px,-30px) rotate(8deg);} 100%{transform:translate(0,0) rotate(0);} }
        @keyframes morph_flit2 { 0%{transform:translate(0,0) rotate(0);} 50%{transform:translate(-34px,26px) rotate(-10deg);} 100%{transform:translate(0,0) rotate(0);} }
        @keyframes morph_flap { 0%,100%{transform:scaleX(1);} 50%{transform:scaleX(0.72);} }
      </style>

      <foreignObject x="0" y="0" width="1600" height="900"><video xmlns="http://www.w3.org/1999/xhtml" autoplay loop muted playsinline poster="art/morpho.webp" style="width:100%;height:100%;object-fit:cover;display:block;"><source src="art/morpho.mp4" type="video/mp4"/></video></foreignObject>

      <g data-mount="wall">
        ${shadow(776, 706, 270, 16)}
        <path d="${SCREEN}" fill="url(#sk_basalt)" stroke="#0e1c12" stroke-width="6"/>
        <path d="${SCREEN}" fill="#16281a" opacity="0.35"/>
      </g>

      <g opacity="0.9" transform="translate(800 196) scale(0.46) translate(-800 -185)">
        <rect x="330" y="150" width="940" height="70" rx="6" fill="#2e3a2c" stroke="#1c2718" stroke-width="3"/>
        ${[0, 1, 2, 3, 4, 5, 6, 7].map(i => {
          const x = 388 + i * 118;
          return `
          <path d="M${x - 30} 205 q6 -22 22 -20 q10 1 8 10 l-6 2 q2 6 -4 8 z" fill="#141f15"/>
          <circle cx="${x + 6}" cy="182" r="7" fill="#141f15"/>
          <rect x="${x + 2}" y="189" width="8" height="18" rx="2" fill="#141f15"/>
          <path d="M${x + 2} 168 l4 -6 l4 6" fill="none" stroke="#d1a53f" stroke-width="1.6"/>
          <line x1="${x + 6}" y1="162" x2="${x + 6}" y2="168" stroke="#d1a53f" stroke-width="1.4"/>
          <path d="M${x} 164 h12" stroke="#d1a53f" stroke-width="1.4"/>`;
        }).join('')}
      </g>

      <g transform="translate(800 450) scale(${MOSAIC_SCALE}) translate(-800 -450)">
        <ellipse cx="800" cy="450" rx="26" ry="130" fill="#1c2417" stroke="#0e1c12" stroke-width="3"/>
        <circle cx="800" cy="322" r="24" fill="#1c2417" stroke="#0e1c12" stroke-width="3"/>
        <path d="M792 306 Q772 276 756 282 M808 306 Q828 276 844 282" stroke="#0e1c12" stroke-width="3" fill="none"/>

        <g style="transform-origin:800px 450px; ${solved ? '' : 'animation: morph_flap 6s ease-in-out infinite;'}">
          <path d="M780 340 Q560 250 470 360 Q430 470 540 540 Q660 600 782 560 Z"
            fill="url(#gd_morph_wingL)" stroke="#0e1c12" stroke-width="4" opacity="${revealed ? 1 : 0.5}"/>
          <path d="M780 340 Q560 250 470 360" stroke="${revealed ? '#8fc0f0' : '#4a5a48'}" stroke-width="3" fill="none" opacity="0.7"/>
          ${SOCKETS.map(k => {
            const [x, y] = LS[k];
            return `<g opacity="${revealed ? 1 : 0.35}">${revealed
              ? `<g transform="translate(${x - 17},${y - 17})">${tessera(SOLUTION[k], 34, true)}</g>`
              : `<circle cx="${x}" cy="${y}" r="13" fill="#2a3630" stroke="#4a5a48" stroke-width="2"/>`}</g>`;
          }).join('')}
        </g>

        <g style="transform-origin:800px 450px; ${solved ? '' : 'animation: morph_flap 6s ease-in-out infinite; animation-delay:-3s;'}">
          <path d="M820 340 Q1040 250 1130 360 Q1170 470 1060 540 Q940 600 818 560 Z"
            fill="url(#gd_morph_wingR)" stroke="#0e1c12" stroke-width="4"/>
          <path d="M820 340 Q1040 250 1130 360" stroke="#4a5a48" stroke-width="3" fill="none" opacity="0.7"/>
          ${SOCKETS.map(k => {
            const [x, y] = RS[k];
            const filled = place[k];
            return filled
              ? `<g transform="translate(${x - 17},${y - 17})">${tessera(filled, 34, false)}</g>`
              : `<circle cx="${x}" cy="${y}" r="13" fill="#101a12" stroke="#5aa552" stroke-width="2" stroke-dasharray="3 3" opacity="0.8"/>`;
          }).join('')}
        </g>

        ${solved ? `
          <ellipse cx="800" cy="450" rx="360" ry="260" fill="url(#gd_morph_apse)" class="glow"/>
          <text x="800" y="640" text-anchor="middle" direction="rtl" font-size="16" fill="#9ce08a" class="flicker"
            font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">הכנף נפרשת — הדרך פתוחה דרכה</text>` : ''}
      </g>

      ${waxHere ? `
      <g transform="translate(${COMB_DX} 0)">
        <g class="sway" style="transform-origin: 275px 325px;">
          <path d="M250 300 Q244 340 262 360 Q292 366 300 330 Q304 300 280 288 Q260 282 250 300 Z" fill="#c9a227" stroke="#8a6a24" stroke-width="3"/>
          <g fill="#a8842a" opacity="0.7">
            <path d="M262 316 l6 -4 l6 4 l-2 7 l-8 0 z"/><path d="M276 328 l5 -3 l5 3 l-2 6 l-6 0 z"/>
          </g>
          <circle cx="255" cy="292" r="2.4" fill="#ffe08a" class="glow fast"/>
        </g>
      </g>` : ''}

      <g data-mount="floor">
        ${shadow(1366, 600, 90, 12)}
        <rect x="1296" y="410" width="140" height="190" rx="10" fill="url(#sk_basalt)" stroke="#0e1c12" stroke-width="4"/>
        <rect x="1330" y="430" width="70" height="96" rx="8" fill="#0a120b" stroke="#1c2718" stroke-width="3"/>
      </g>
      ${tokenHere ? `
      <g class="beckon">
        <circle cx="1365" cy="470" r="17" fill="#6b4f37" stroke="#d1a53f" stroke-width="2.5"/>
        <path d="M1365 460 l-6 -8 l0 8 M1365 460 l6 -8 l0 8 M1358 470 q-6 3 -8 8 M1372 470 q6 3 8 8"
          stroke="#ffe08a" stroke-width="1.5" fill="none" stroke-linecap="round"/>
        <text x="1365" y="500" text-anchor="middle" font-size="12" fill="#ffe08a" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">C</text>
      </g>` : ''}

      <g style="animation: morph_flit1 14s ease-in-out infinite">
        <g style="transform-origin:center; animation: morph_flap 0.9s ease-in-out infinite">
          <path d="M430 240 Q414 232 418 248 Q426 252 434 246 Z" fill="#4a90d9"/>
          <path d="M436 246 Q452 232 456 248 Q446 254 438 248 Z" fill="#4a90d9"/>
        </g>
      </g>
      <g style="animation: morph_flit2 17s ease-in-out infinite">
        <g style="transform-origin:center; animation: morph_flap 1.1s ease-in-out infinite">
          <path d="M1180 600 Q1164 592 1168 608 Q1176 612 1184 606 Z" fill="#4a90d9"/>
          <path d="M1186 606 Q1202 592 1206 608 Q1196 614 1188 608 Z" fill="#4a90d9"/>
        </g>
      </g>
      ${[[470, 640, 1], [530, 616, 0.85], [590, 650, 0.9]].map(([x, y, k]) => `
        <g transform="translate(${x} ${y}) scale(${k})"><g style="transform-origin:center; animation: morph_flap ${2 + k}s ease-in-out infinite">
          <path d="M0 0 Q-18 -10 -14 8 Q-6 12 2 6 Z" fill="#4a90d9"/><path d="M4 6 Q20 -10 24 8 Q14 14 6 8 Z" fill="#4a90d9"/>
        </g></g>`).join('')}
      <circle cx="560" cy="620" r="4" fill="#ffe08a" class="glow fast"/>
      <circle cx="1080" cy="250" r="3.5" fill="#ffe08a" class="glow fast"/>

      <ellipse cx="500" cy="852" rx="420" ry="42" fill="rgba(159,212,168,0.06)" class="fog"/>
      <ellipse cx="1160" cy="864" rx="440" ry="46" fill="rgba(159,212,168,0.05)" class="fog reverse"/>

      <path d="M0 900 L0 858 Q800 902 1600 858 L1600 900 Z" fill="#070d08"/>
    </svg>`;
  },

  hotspots(state) {
    const spots = [];
    const solved = !!state.flags.morpho_solved;

    spots.push({
      id: 'mosaic', x: msc(470, 300)[0], y: msc(470, 300)[1], w: 660 * MOSAIC_SCALE, h: 300 * MOSAIC_SCALE, label: solved ? 'המורפו, שלם' : 'פסיפס המורפו',
      onInteract(game) {
        if (game.getFlag('morpho_solved')) {
          game.say('שתי הכנפיים אוחזות זו בזו בהשתקפות מושלמת, כחול עונה לכחול — והקיר כולו מתקפל פתוח מאחוריהן כדבר שרק עתה החליט להמריא.');
          return;
        }
        if (!game.getFlag('morpho_wingRevealed') && game.selectedItem === 'amber_lens') {
          game.setFlag('morpho_wingRevealed');
          game.playSfx('page');
          game.say('את מרימה את עדשת הענבר אל הכנף השמאלית הדהויה וכל הגלריה נשפכת דרכה — האבנים האפורות והמתות שותות את האור המרוכז ומתלקחות חזרה לצבע: תכלת, זהב וסגול, סדורים בדפוס שחיכה מאה שנה שיקראו אותו.');
          game.refreshScene();
          return;
        }
        openMosaicPuzzle(game);
      },
    });

    if (!state.flags.morpho_waxTaken) {
      spots.push({
        id: 'comb', x: 236 + COMB_DX, y: 280, w: 90, h: 100, label: 'חלת דבש פראית',
        onInteract(game) {
          game.setFlag('morpho_waxTaken');
          game.addItem('beeswax_lump', { from: { x: 276 + COMB_DX, y: 324 } });
          game.say('את שוברת נתח מחלת דבש פראית — חמימה, זהובה וגמישה, והדבורים עברו מכאן מזמן. היא מבקשת להילחץ לצורתו של דבר חשוב. גאס בוחן אותה בהרהור, אך לשם שינוי שומר את עצותיו לעצמו.');
          game.refreshScene();
        },
      });
    }

    spots.push({
      id: 'border', x: 580, y: 168, w: 440, h: 64, label: 'שול הפסיפס',
      onInteract(game) {
        const html = `<div class="leaf-tablet"><div class="leaf-title">תהלוכת השול</div>
          סביב הפסיפס כולו מתפתלת תהלוכת אריחים: <strong>בעלי חיים המובילים דמויות אנושיות
          לתוך המקדש.</strong> ומעל כל אדם, זעירים וברורים לחלוטין, <strong>מאזניים
          מגולפים.</strong> <em>לא שבויים. נאשמים.</em></div>`;
        game.journal.add('note_procession', { title: 'תהלוכת השול (גלריית המורפו)', category: 'note', html });
        game.dialog({ title: 'השול', html });
        game.say('את עוקבת אחר השול והדפוס מתבהר לכדי תהלוכה: חיות המובילות בני אדם אל תוך המקדש הזה, ומאזניים קטנים מגולפים תלויים מעל כל ראש אנושי. לא שבויים נגררים. נאשמים המובאים למשפט. גאס מביט בך מבינה זאת. "הרי אמרתי לך," הוא אומר בשקט. "סניגור. נאשמת. מעולם לא דיברתי בדימויים, מאיה."');
      },
    });

    if (!(state.journal || []).some(e => e.id === 'token5')) {
      spots.push({
        id: 'token5', x: 1326, y: 428, w: 78, h: 100, label: 'דיסקית בגומחה',
        onInteract(game) {
          game.journal.add('token5', { title: 'אסימון בית הדין — גומחת הפסיפס', category: 'sun', sun: { creature: 'harpy', letter: 'C' } });
          game.say('בגומחה לצד הפסיפס, דיסקית מגולפת: נשר הרפיה, עטור ציצית ועז מבע, מעל האות C. "מוצג מספר חמש," אומר גאס. "השמיים עצמם. תזדקקי לו בקרוב מאוד, ובסדר מסוים מאוד."');
          game.refreshScene();
        },
      });
    }

    spots.push({
      id: 'morphos', x: 430, y: 590, w: 200, h: 90, label: 'פרפרי המורפו החיים',
      onInteract(game) {
        game.say('פרפרי מורפו אמיתיים מרחפים באפסיס, באותו כחול בלתי אפשרי של הפסיפס, כאילו אחדים מהם קילפו את עצמם מן הקיר והתחרטו על הדומייה. כשאחד נוחת על שרוולך ופותח כנפיים, שני החצאים תואמים לחלוטין. הקיר, את מבינה, רק מבקש ממך לעשות אותו הדבר.');
      },
    });

    spots.push({
      id: 'exit', x: 640, y: 600, w: 300, h: 110, label: solved ? 'דרך הכנף המקופלת' : 'קיר הפסיפס',
      onInteract(game) {
        if (!game.getFlag('morpho_solved')) {
          game.say('הפסיפס הוא קיר עד שיהפוך לכנף. השלימי את הצד הימני כהשתקפות האמיתית של השמאלי והוא ייפתח — שוב היגיון של יער, ושוב עקבי לחלוטין.');
          return;
        }
        if (!game.hasItem('beeswax_lump') && !game.hasItem('oath_seal_paste')) {
          game.say('גאס נעמד בקפל. "שעוות החלה, סניגורית — או מה שכבר עשית ממנה. שבועה בסוף הדרך צריכה חותם, וחותם צריך שעווה. קחי אותה לפני שנלך."');
          return;
        }
        if (!game.journal.has('token5')) {
          game.say('גאס מצביע בזנבו אל הגומחה. "אסימון ההרפיה, מאיה. השמיים. אחד לפני ששת המוצגים האחרונים שתצטרכי, ובית הדין סופר את כולם. הביאי אותו."');
          return;
        }
        game.say('את עוברת דרך הכנף המקופלת אל חשכת לפידים דחוסה, ואי שם מלפנים זהב לוכד את שארית האור — דברים זהובים קטנים ורבים, מסודרים וממתינים לשקילה.');
        game.completeRoom({ delay: 700 });
      },
    });

    return spots;
  },

  hints: [
    { text: 'הכנף הימנית רוצה להיות ההשתקפות של הכנף השמאלית — אך השמאלית דהתה כמעט לגמרי. משהו בתרמיל שלך אוסף אור.', cost: 60 },
    { text: 'הרימי את עדשת הענבר מול הפסיפס כדי להעיר את הכנף השמאלית. אחר כך שקפי אותה בראי: חיצוני נשאר חיצוני, עליון נשאר עליון — השתקפות, לא העתק.', cost: 120 },
    { text: 'עליון־חיצוני טיפת תכלת (azure teardrop), עליון־פנימי דיסקית זהב (gold disc), אמצע־חיצוני אליפסה סגולה (violet oval), אמצע־פנימי דיסקית תכלת (azure disc), תחתון־חיצוני טיפת זהב (gold teardrop), תחתון־פנימי דיסקית סגולה (violet disc).', cost: 240 },
  ],
};

function openMosaicPuzzle(game) {
  game.openPuzzle({
    id: 'morpho_mirror',
    title: 'כנף המורפו',
    wide: true,
    onCleanup() { game.refreshScene(); },
    render(body, api) {
      let picked = null;

      const revealed = () => !!game.getFlag('morpho_wingRevealed');

      body.innerHTML = `
        <div class="puzzle-hero" style="background-image:url(art/pz-morpho.webp)"></div>
        <p class="puzzle-desc">הכנף השמאלית היא המפתח; הכנף הימנית היא שלך להשלמה. שבצי כל
        תושבת כך שהכנף הימנית תהפוך ל<em>השתקפות</em> של השמאלית — חיצוני נשאר חיצוני, עליון נשאר
        עליון. <span id="mo-warn"></span></p>
        <div class="puzzle-row" dir="ltr"><svg id="mo-svg" viewBox="0 0 640 300" width="100%" style="max-width:600px" xmlns="http://www.w3.org/2000/svg"></svg></div>
        <div class="puzzle-row" dir="ltr" id="mo-tray" style="flex-wrap:wrap; max-width:520px; margin:0 auto;"></div>
        <div class="puzzle-row"><button class="btn btn-primary" id="mo-wake">העירי את הכנף</button></div>
        <div class="puzzle-feedback"></div>`;

      const RS = { to: [400, 70], ti: [330, 78], mo: [418, 150], mi: [336, 150], lo: [400, 228], li: [330, 220] };
      const LS = { to: [240, 70], ti: [310, 78], mo: [222, 150], mi: [304, 150], lo: [240, 228], li: [310, 220] };

      const trayUsed = () => {
        const place = placementsFrom(game.state.flags);
        return new Set(Object.values(place));
      };

      function paintSvg() {
        const place = placementsFrom(game.state.flags);
        const rev = revealed();
        const keyCell = (k) => {
          const [x, y] = LS[k];
          if (!rev) return `<circle cx="${x}" cy="${y}" r="15" fill="#2a3630" stroke="#4a5a48" stroke-width="2"/>`;
          return `<g transform="translate(${x - 17},${y - 17})">${tessera(SOLUTION[k], 34, true)}</g>`;
        };
        const socketCell = (k) => {
          const [x, y] = RS[k];
          const filled = place[k];
          const inner = filled
            ? `<g transform="translate(${x - 17},${y - 17})">${tessera(filled, 34, false)}</g>`
            : `<circle cx="${x}" cy="${y}" r="15" fill="#101a12" stroke="#5aa552" stroke-width="2" stroke-dasharray="3 3"/>`;
          return `<g data-sock="${k}" style="cursor:pointer"><circle cx="${x}" cy="${y + 4}" r="27" fill="transparent"/>${inner}
            <text x="${x}" y="${y + 31}" text-anchor="middle" direction="rtl" font-size="12" fill="#9fb37e"
              font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">${SOCKET_LABEL[k].split(' · ')[1]}</text></g>`;
        };
        const svg = body.querySelector('#mo-svg');
        svg.innerHTML = `
          <path d="M300 40 Q120 -6 60 90 Q34 190 150 240 Q250 276 300 250 Z" fill="${rev ? '#2f6fb0' : '#2a3630'}" opacity="${rev ? 0.55 : 0.4}" stroke="#0e1c12" stroke-width="2"/>
          <path d="M340 40 Q520 -6 580 90 Q606 190 490 240 Q390 276 340 250 Z" fill="#2a3630" opacity="0.4" stroke="#0e1c12" stroke-width="2"/>
          <ellipse cx="320" cy="150" rx="14" ry="120" fill="#1c2417"/>
          <text x="150" y="20" text-anchor="middle" direction="rtl" font-size="12" fill="#9fb37e" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif" opacity="0.75">המפתח (שקפי אותי)</text>
          <text x="490" y="20" text-anchor="middle" direction="rtl" font-size="12" fill="#9ce08a" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif" opacity="0.75">הכנף שלך</text>
          ${SOCKETS.map(keyCell).join('')}
          ${SOCKETS.map(socketCell).join('')}
          ${[['עליון', 78], ['אמצע', 154], ['תחתון', 228]].map(([t, ty]) => `<text x="454" y="${ty}" direction="rtl" font-size="12" fill="#9fb37e" opacity="0.85" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">${t}</text>`).join('')}`;
        svg.querySelectorAll('[data-sock]').forEach(el => {
          el.addEventListener('click', () => onSocket(el.dataset.sock));
        });
        body.querySelector('#mo-warn').textContent = rev ? '' : ' המפתח דהה לאפור — הרימי את עדשת הענבר מול הפסיפס בגלריה כדי להעיר אותו קודם.';
      }

      function paintTray() {
        const used = trayUsed();
        const tray = body.querySelector('#mo-tray');
        tray.innerHTML = TRAY.map((id, i) => {
          if (used.has(id)) return '';
          const on = picked === i ? 'box-shadow:0 0 0 2px #9ce08a, 0 0 14px rgba(156,224,138,0.4);' : '';
          return `<div data-tray="${i}" class="tile" style="min-width:52px; min-height:52px; padding:6px; ${on}">
            <svg viewBox="0 0 34 34" width="34" height="34">${tessera(id, 34, false)}</svg></div>`;
        }).join('');
        tray.querySelectorAll('[data-tray]').forEach(el => {
          el.addEventListener('click', () => {
            picked = (picked === Number(el.dataset.tray)) ? null : Number(el.dataset.tray);
            game.playSfx('click');
            paintTray();
          });
        });
      }

      function onSocket(k) {
        const place = placementsFrom(game.state.flags);
        if (place[k]) {
          delete place[k];
          game.setFlag('morpho_place', JSON.stringify(place));
          picked = null;
          game.playSfx('click');
          paintSvg(); paintTray();
          return;
        }
        if (picked === null) { api.setFeedback('בחרי קודם אבן פסיפס מהמגש, ואז לחצי על תושבת.', ''); return; }
        place[k] = TRAY[picked];
        game.setFlag('morpho_place', JSON.stringify(place));
        picked = null;
        game.playSfx('click');
        paintSvg(); paintTray();
      }

      paintSvg(); paintTray();

      body.querySelector('#mo-wake').addEventListener('click', () => {
        const place = placementsFrom(game.state.flags);
        if (Object.keys(place).length < 6) { api.fail('הכנף אינה שלמה — כל תושבת דורשת אבן פסיפס לפני שתוכל להתעורר.'); return; }
        const wrong = SOCKETS.find(k => place[k] !== SOLUTION[k]);
        if (wrong) { api.fail('הכנף נרעדת ונשארת שטוחה. במקום מסוים היא העתק במקום השתקפות — קראי את המפתח שוב, חיצוני מול חיצוני.'); return; }
        game.setFlag('morpho_solved');
        game.playSfx('stone');
        game.journal.add('note_wing', {
          title: 'הכנף הושלמה (גלריית המורפו)', category: 'note',
          html: `<div class="leaf-tablet"><div class="leaf-title">השתקפות אמת</div>
            הכנף הימנית שובצה כמראה של השמאלית: תכלת, זהב וסגול עונים זה לזה מעבר לגוף,
            חיצוני לחיצוני, עליון לעליון. קיר הפסיפס נפתח כדבר הממריא לטיסה.
            <em>עין של מודדת לסימטריה, קרא לזה גאס. את חושדת שזו הייתה פשוט תשומת לב.</em></div>`,
        });
        api.solved({ message: 'אבן הפסיפס האחרונה שוקעת ושתי הכנפיים מתאימות זו לזו — כחול לכחול, זהב לזהב — וקיר הפסיפס כולו מתקפל לאורך גוף המורפו ככנף נפתחת אל החשכה שמעבר. "משוקף, לא מועתק," אומר גאס בסיפוק. "ההבדל הזה הוא האמנות כולה. שמרי אותו בזיכרונך."' });
        game.refreshScene();
      });
    },
  });
}
