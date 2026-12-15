// משפט 3 — החורשה המצוירת (The Painted Grove). תיקון גבולות שטח: סמלי השבטים קבועים;
// מאיה משרטטת מחדש את הגבולות. חמישה שטחים: כתר (אילנית, מרכז), נהר (יגואר),
// פסגות (טפיר), שרכים (ארה), צלקת (טפיר). ארבעת גבולות הכתר קבועים.
// שישה מקטעים מתחלפים: הטבעת (rh, hf, fs, sr) + שני מעברים צולבים (hs, rf).
// פתרון: כל ארבעת גבולות הטבעת מוקמים, שני המעברים הצולבים מבוטלים.

import { registerItems } from '../../../shared/js/items.js';
import { kitDefs, shadow } from '../../../shared/js/scenekit.js';

registerItems({
  ochre_pot: {
    name: 'כד פיגמנט אוכרה',
    description: 'דלעת חתומה של אוכרה אדומה, טחונה דק ומעורבת בשרף עצים — החלודה העמוקה שבה החורשה מציירת את חוקיה. יכולה לסמן סימן או לחתום אחד. ריחה ברזל וטקס עתיק.',
    icon: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
      <path d="M14 18 Q12 40 24 42 Q36 40 34 18 Z" fill="#a3541f" stroke="#5c2e0e" stroke-width="2"/>
      <ellipse cx="24" cy="18" rx="10" ry="4" fill="#7d3a12" stroke="#5c2e0e" stroke-width="1.5"/>
      <path d="M18 26 Q24 30 30 26" stroke="#c97a3a" stroke-width="1.6" fill="none" opacity="0.8"/>
      <ellipse cx="24" cy="14" rx="6" ry="3" fill="#4a3626"/>
      <circle cx="20" cy="34" r="2" fill="#c97a3a" opacity="0.7"/>
    </svg>`,
  },
});

const MARK = { crown: 'tree-frog', river: 'jaguar', heights: 'tapir', fern: 'macaw', scar: 'tapir' };
const MARK_HE = { 'tree-frog': 'אילנית', jaguar: 'יגואר', tapir: 'טפיר', macaw: 'ארה' };
const GROUND_NAME = { crown: 'כתר החופה', river: 'הנהר', heights: 'פסגות הקפוק', fern: 'מעמקי השרכים', scar: 'צלקת האבן' };
const GROUND_SHORT = { crown: 'כתר', river: 'נהר', heights: 'פסגות', fern: 'שרכים', scar: 'צלקת' };

const SEG = {
  rh: ['river', 'heights'], hf: ['heights', 'fern'], fs: ['fern', 'scar'], sr: ['scar', 'river'],
  hs: ['heights', 'scar'], rf: ['river', 'fern'],
};
const CROWN_BORDERS = ['river', 'heights', 'fern', 'scar'];
const WAR_MAP = { rh: true, hf: false, fs: true, sr: false, hs: true, rf: true };
const SOLUTION = { rh: true, hf: true, fs: true, sr: true, hs: false, rf: false };

function segsFrom(flags) {
  const raw = flags && flags.paintedgrove_segs;
  if (typeof raw === 'string' && /^[01]{6}$/.test(raw)) {
    const keys = ['rh', 'hf', 'fs', 'sr', 'hs', 'rf'];
    const o = {};
    keys.forEach((k, i) => { o[k] = raw[i] === '1'; });
    return o;
  }
  return { ...WAR_MAP };
}
function segsToStr(s) { return ['rh', 'hf', 'fs', 'sr', 'hs', 'rf'].map(k => s[k] ? '1' : '0').join(''); }

function neighbours(g, s) {
  const n = new Set();
  if (g === 'crown') { CROWN_BORDERS.forEach(x => n.add(x)); return n; }
  n.add('crown');
  for (const [k, [a, b]] of Object.entries(SEG)) {
    if (!s[k]) continue;
    if (a === g) n.add(b);
    if (b === g) n.add(a);
  }
  return n;
}

export default {
  id: 'paintedgrove',
  solution: Object.entries(SOLUTION).filter(([, on]) => !on).map(([k]) => k.split('').map(c => ({ r: 'River', h: 'Heights', f: 'Fern', s: 'Scar' })[c]).join(' ')),
  lintStates: [{ label: 'נפתר', flags: { paintedgrove_solved: true }, inventory: ['ochre_pot'] }],
  title: 'החורשה המצוירת',
  intro: 'המדרגות מעלות אותך אל שדרת גזעים מצוירים, כל אחד מרוח בסמלי שבטים באוכרה וירוק, ובמרכזם עומד לוח קליפה גדול על כן־אבן — מפה של העמק, מחולקת לחמישה שטחים, וגבולותיה משורטטים באבני גבול שמישהו, מזמן, סידר בצורת מריבה.',

  scene(state) {
    const solved = !!state.flags.paintedgrove_solved;
    const potHere = !state.flags.paintedgrove_potTaken;
    const tokenHere = !(state.journal || []).some(e => e.id === 'token3');

    return `
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>
        ${kitDefs()}
        <linearGradient id="gd_grove_air" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#0e1c12"/>
          <stop offset="0.5" stop-color="#16281a"/>
          <stop offset="1" stop-color="#223a26"/>
        </linearGradient>
        <linearGradient id="gd_grove_floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#1d301f"/>
          <stop offset="1" stop-color="#070d08"/>
        </linearGradient>
        <linearGradient id="gd_grove_trunk" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="#2c2014"/>
          <stop offset="0.5" stop-color="#4a3626"/>
          <stop offset="1" stop-color="#2c2014"/>
        </linearGradient>
        <linearGradient id="gd_grove_bark" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#7a5f3c"/>
          <stop offset="1" stop-color="#5a4428"/>
        </linearGradient>
        <linearGradient id="gd_grove_beam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="rgba(159,212,168,0.26)"/>
          <stop offset="1" stop-color="rgba(159,212,168,0)"/>
        </linearGradient>
      </defs>
      <style>
        @keyframes grove_spore1 { 0%,100% { transform: translate(0,0);} 50% { transform: translate(16px,-22px);} }
        @keyframes grove_spore2 { 0%,100% { transform: translate(0,0);} 50% { transform: translate(-18px,-14px);} }
      </style>

      <foreignObject x="0" y="0" width="1600" height="900"><video xmlns="http://www.w3.org/1999/xhtml" autoplay loop muted playsinline poster="art/paintedgrove.webp" style="width:100%;height:100%;object-fit:cover;display:block;"><source src="art/paintedgrove.mp4" type="video/mp4"/></video></foreignObject>

      <g data-mount="inset" transform="translate(-190 40)">
        <rect x="462" y="112" width="316" height="136" rx="10" fill="#000" opacity="0.5"/>
        <rect x="470" y="120" width="300" height="120" rx="8" fill="url(#sk_darkwood)" stroke="#070d08" stroke-width="3"/>
        <text x="620" y="146" text-anchor="middle" direction="rtl" font-size="13.5" fill="#9fb37e"
          font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">השטחים וסמליהם</text>
        ${[['כתר', 'אילנית', '#5aa552'], ['נהר', 'יגואר', '#d1a53f'], ['פסגות', 'טפיר', '#9fb37e']].map((m, i) =>
          `<text x="${518 + i * 98}" y="178" text-anchor="middle" direction="rtl" font-size="12" fill="${m[2]}"
            font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">${m[0]}</text>
           <text x="${518 + i * 98}" y="196" text-anchor="middle" direction="rtl" font-size="12" fill="#c3d3a0"
            font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">${m[1]}</text>`).join('')}
        ${[['שרכים', 'ארה', '#c0392b'], ['צלקת', 'טפיר', '#9fb37e']].map((m, i) =>
          `<text x="${568 + i * 102}" y="216" text-anchor="middle" direction="rtl" font-size="12" fill="${m[2]}"
            font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">${m[0]}</text>
           <text x="${568 + i * 102}" y="232" text-anchor="middle" direction="rtl" font-size="12" fill="#c3d3a0"
            font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">${m[1]}</text>`).join('')}
      </g>

      <g data-mount="table" transform="translate(24 172)">
        ${shadow(1160, 486, 120, 12)}
        <line x1="1155" y1="300" x2="1190" y2="484" stroke="#1b140c" stroke-width="8" stroke-linecap="round"/>
        <rect x="1050" y="250" width="210" height="230" rx="8" fill="url(#sk_stone)" stroke="#2c2418" stroke-width="4" transform="rotate(3 1155 365)"/>
        <g transform="rotate(3 1155 365)" fill="#1e1a10" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif" opacity="0.92">
          <text x="1155" y="288" text-anchor="middle" direction="rtl" font-size="13" font-weight="700">חוקי הקרקע</text>
          <line x1="1075" y1="300" x2="1235" y2="300" stroke="#5aa552" stroke-width="1.5"/>
          <text x="1155" y="330" text-anchor="middle" direction="rtl" font-size="12">א · אין סמלים זהים</text>
          <text x="1155" y="348" text-anchor="middle" direction="rtl" font-size="12">לאורך אותו גבול</text>
          <text x="1155" y="384" text-anchor="middle" direction="rtl" font-size="12">ג · הארה מתרחקת</text>
          <text x="1155" y="402" text-anchor="middle" direction="rtl" font-size="12">מן היגואר</text>
          <text x="1155" y="438" text-anchor="middle" direction="rtl" font-size="12">ד · שלושה שכנים לכל</text>
          <text x="1155" y="456" text-anchor="middle" direction="rtl" font-size="12">שטח; הכתר קשור לכולם</text>
        </g>
      </g>

      <g data-mount="easel" transform="translate(-60 0)">
        ${shadow(800, 722, 160, 16)}
        <path d="M700 720 L740 470 M900 720 L860 470" stroke="#4a3626" stroke-width="14" stroke-linecap="round"/>
        <rect x="640" y="300" width="320" height="300" rx="14" fill="url(#gd_grove_bark)" stroke="#3a2a1c" stroke-width="6"/>
        <rect x="662" y="322" width="276" height="256" rx="10" fill="#2e3a2c" opacity="0.5"/>
        ${solved
          ? `<circle cx="800" cy="450" r="34" fill="#3f7a37" opacity="0.6"/>
             <text x="800" y="360" text-anchor="middle" direction="rtl" font-size="14" fill="#9ce08a" class="flicker"
               font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">החורשה בשלום</text>
             ${['#d1a53f', '#9fb37e', '#c0392b', '#9fb37e'].map((c, i) => {
               const a = (i / 4) * Math.PI * 2 - Math.PI / 2;
               return `<circle cx="${800 + Math.cos(a) * 84}" cy="${450 + Math.sin(a) * 78}" r="20" fill="${c}" opacity="0.5"/>`;
             }).join('')}`
          : `<text x="800" y="356" text-anchor="middle" direction="rtl" font-size="13" fill="#c0392b" opacity="0.85"
               font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">מפת המלחמה</text>
             <circle cx="800" cy="452" r="26" fill="#3f7a37" opacity="0.5"/>
             ${['#d1a53f', '#9fb37e', '#c0392b', '#9fb37e'].map((c, i) => {
               const a = (i / 4) * Math.PI * 2 - Math.PI / 2;
               return `<circle cx="${800 + Math.cos(a) * 78}" cy="${452 + Math.sin(a) * 74}" r="18" fill="${c}" opacity="0.45"/>`;
             }).join('')}
             <path d="M726 400 L874 504 M726 504 L874 400" stroke="#c0392b" stroke-width="3" opacity="0.5" stroke-dasharray="6 5"/>`}
      </g>

      <g data-mount="floor" transform="translate(-20 60)">
        ${shadow(460, 640, 120, 12)}
        ${[376, 544].map(x => `<rect x="${x - 7}" y="574" width="14" height="66" rx="3" fill="#3a2a1c"/>`).join('')}
        <rect x="360" y="560" width="200" height="18" rx="5" fill="#4a3626" stroke="#2c2014" stroke-width="3"/>
        ${[400, 448, 496].map((x, i) => `
          <path d="M${x - 12} 520 Q${x - 14} 556 ${x} 558 Q${x + 14} 556 ${x + 12} 520 Z"
            fill="${['#5aa552', '#d1a53f', '#c96fb0'][i]}" stroke="#2c2014" stroke-width="2"/>
          <ellipse cx="${x}" cy="520" rx="12" ry="4" fill="#2c2014"/>`).join('')}
        ${potHere ? `
        <g class="beckon">
          <path d="M528 516 Q526 556 540 558 Q554 556 552 516 Z" fill="#a3541f" stroke="#5c2e0e" stroke-width="2"/>
          <ellipse cx="540" cy="516" rx="12" ry="4" fill="#7d3a12"/>
        </g>` : ''}
        ${tokenHere ? `
        <g class="beckon">
          <circle cx="392" cy="588" r="16" fill="#6b4f37" stroke="#d1a53f" stroke-width="2.5"/>
          <ellipse cx="392" cy="590" rx="8" ry="6" fill="none" stroke="#ffe08a" stroke-width="1.6"/>
          <circle cx="387" cy="585" r="2.5" fill="none" stroke="#ffe08a" stroke-width="1.4"/>
          <circle cx="397" cy="585" r="2.5" fill="none" stroke="#ffe08a" stroke-width="1.4"/>
          <text x="392" y="612" text-anchor="middle" font-size="12" fill="#ffe08a" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">O</text>
        </g>` : ''}
      </g>

      <g opacity="0.45" transform="translate(-60 -180)">
        <path d="M1350 560 q-6 -18 4 -22 q4 10 2 18 M1360 556 q0 -20 8 -20 q2 12 -2 20 M1372 558 q4 -18 12 -14 q0 12 -6 18 M1344 566 q-12 -6 -12 2 q8 4 14 2 M1348 560 Q1360 590 1378 566 Z"
          fill="#a3541f"/>
      </g>

      <g style="animation: grove_spore1 12s ease-in-out infinite"><circle cx="500" cy="380" r="3.5" fill="#ffe08a" class="glow fast"/></g>
      <g style="animation: grove_spore2 14s ease-in-out infinite"><circle cx="1080" cy="600" r="4" fill="#ffe08a" class="glow fast"/></g>
      <g style="animation: grove_spore1 11s ease-in-out infinite; animation-delay:-4s"><circle cx="980" cy="300" r="3" fill="#e4f0d0" opacity="0.6" class="glow fast"/></g>

      <ellipse cx="500" cy="850" rx="420" ry="42" fill="rgba(159,212,168,0.06)" class="fog"/>
      <ellipse cx="1150" cy="864" rx="440" ry="46" fill="rgba(159,212,168,0.05)" class="fog reverse"/>

      <path d="M0 900 L0 858 Q800 902 1600 858 L1600 900 Z" fill="#070d08"/>
    </svg>`;
  },

  hotspots(state) {
    const spots = [];
    const solved = !!state.flags.paintedgrove_solved;

    spots.push({
      id: 'easel', x: 580, y: 300, w: 320, h: 300, label: solved ? 'מפת הקליפה, בשלום' : 'מפת הקליפה',
      onInteract(game) {
        if (game.getFlag('paintedgrove_solved')) {
          game.say('אבני הגבול נחות היכן שהצבת אותן: כל שטח בקשר של אמונה עם שלושה שכנים, שום סמל אינו נוגע בדמותו, הארה והיגואר מופרדים על ידי שטח שלם. העמק המצויר עוצר נשימה, ולראשונה מזה עידנים אינו מתווכח.');
          return;
        }
        if (!game.journal.has('note_barkmap')) {
          game.journal.add('note_barkmap', {
            title: 'מפת הקליפה (החורשה המצוירת)', category: 'note',
            html: `<div class="leaf-tablet"><div class="leaf-title">הערת שדה — המפה</div>
              את רוכנת אל העמק המצויר ובטנך צונחת: <strong>זה העמק שלך.</strong>
              אותו עיקול נהר. אותה צלקת אבן. אותם חמישה שטחים שצעדתי בהם שלושה ימים —
              מצוירים כאן באוכרה <em>מתחת לטחב עתיק יותר מזיכיון הכריתה עצמו.</em>
              מישהו מיפה את רביע תשע הרבה לפני שאשפורד נתנה לו שם.</div>`,
          });
        }
        openBorderPuzzle(game);
      },
    });

    spots.push({
      id: 'murals', x: 280, y: 158, w: 300, h: 124, label: 'ציורי השבטים',
      onInteract(game) {
        const html = `<div class="leaf-tablet"><div class="leaf-title">השטחים וסמליהם</div>
          הציורים מציינים את השבט של כל שטח, צבועים וקבועים:<br>
          <strong>כתר החופה</strong> — האילנית.<br>
          <strong>הנהר</strong> — היגואר.<br>
          <strong>פסגות הקפוק</strong> — הטפיר.<br>
          <strong>מעמקי השרכים</strong> — הארה.<br>
          <strong>צלקת האבן</strong> — הטפיר.<br>
          <em>הסמלים אינם שנויים במחלוקת. רק הגבולות שביניהם.</em></div>`;
        game.journal.add('note_marks', { title: 'סמלי השבטים (החורשה המצוירת)', category: 'note', html });
        game.dialog({ title: 'ציורי השבטים', html });
      },
    });

    spots.push({
      id: 'laws', x: 1074, y: 420, w: 220, h: 240, label: 'חוקי הקרקע החרוטים',
      onInteract(game) {
        const html = `<div class="leaf-tablet carved"><div class="leaf-title">חוקי הקרקע</div>
          <strong>חוק א׳.</strong> "שום שבט אינו סובל את סמל שכנו — שטחים גובלים לעולם אינם חולקים סמל זהה."<br><br>
          <strong>חוק ג׳.</strong> "הארה לא תקנן לצד היגואר."<br><br>
          <strong>חוק ד׳.</strong> "כל שטח שומר אמונים לשלושה שכנים — לא יותר, לא פחות.
          הכתר קשור לכולם."</div>`;
        game.journal.add('note_lawsofground', { title: 'חוקי הקרקע (החורשה המצוירת)', category: 'note', html });
        game.dialog({ title: 'חוקי הקרקע', html });
      },
    });

    if (!state.flags.paintedgrove_potTaken) {
      spots.push({
        id: 'ochre', x: 490, y: 560, w: 80, h: 90, label: 'כד אוכרה חתום',
        onInteract(game) {
          game.setFlag('paintedgrove_potTaken');
          game.addItem('ochre_pot', { from: { x: 520, y: 596 } });
          game.say('דלעת חתומה של אוכרה אדומה — הפיגמנט שבו החורשה מציירת את חוקיה. את שמה אותה בכיסך. "צבע השבועות וקווי הגבול," מציין גאס. "יהיה לזה משקל. לרוב הדברים כאן למטה יש משקל, בסופו של דבר ובאופן לא נוח."');
          game.refreshScene();
        },
      });
    }

    if (!(state.journal || []).some(e => e.id === 'token3')) {
      spots.push({
        id: 'token3', x: 336, y: 626, w: 74, h: 70, label: 'דיסקית על מדף הפיגמנטים',
        onInteract(game) {
          game.journal.add('token3', { title: 'אסימון בית הדין — מדף הפיגמנטים', category: 'sun', sun: { creature: 'tree-frog', letter: 'O' } });
          game.say('תחובה בין כדי הפיגמנט, דיסקית מגולפת: פני אילנית פעורות עיניים מעל האות O. "מוצג מספר שלוש," אומר גאס. "סמל הכתר עצמו, כפי שתשימי לב. האילנית יושבת במרכז הכול כאן. זכרי זאת."');
          game.refreshScene();
        },
      });
    }

    spots.push({
      id: 'handprint', x: 1270, y: 340, w: 100, h: 90, label: 'טביעת כף יד על הגזע',
      onInteract(game) {
        game.say('טביעת יד מוכתמת בפיגמנט על קליפת העץ — אוכרה שהשחימה עם השנים, האצבעות ארוכות מעט מדי, האגודל פשוק רחב מדי. מי שלחץ אותה כאן צייר את החוקים הללו, ועשה זאת זמן רב לפני שמישהו חשב לקרוא למקום הזה רביע תשע.');
      },
    });

    spots.push({
      id: 'exit', plate: 'שדרת הגזעים', x: 905, y: 300, w: 130, h: 380, label: solved ? 'הגזעים הפשוקים' : 'השדרה',
      onInteract(game) {
        if (!game.getFlag('paintedgrove_solved')) {
          game.say('הגזעים המצוירים עומדים כתף אל כתף, ואינם נפתחים בפני עמק שעדיין נתון במלחמה עם עצמו. תקני את הגבולות על מפת הקליפה והחורשה תפתח את הדרך — היגיון של יער, אבל עקבי.');
          return;
        }
        if (!game.hasItem('ochre_pot')) {
          game.say('גאס מצביע אל מדף הפיגמנטים. "האוכרה, סניגורית. צבע השבועות — ועוד תישבעי אחת לפני שזה ייגמר. קחי אותה."');
          return;
        }
        if (!game.journal.has('token3')) {
          game.say('גאס לא נותן לך לעבור. "אסימון האילנית, על המדף. סמל הכתר עצמו. אנחנו לא משאירים את לב הטיעון מונח על מדף, מאיה."');
          return;
        }
        game.say('כשעל הקליפה שורר שלום בעמק, שני גזעים מצוירים רוכנים הצידה כדלת פתוחה לרווחה, ומעבר להם מחכה אולם חשוך מלפידים, נשלט בידי משהו גבוה ובעל שיניים.');
        game.completeRoom({ delay: 700 });
      },
    });

    return spots;
  },

  hints: [
    { text: 'הסמלים כבר צבועים ואינם שגויים — הגבולות הם השגויים. אפשר להקים או לבטל קווי גבול בין השטחים; ארבעת הגבולות של הכתר קבועים.', cost: 60 },
    { text: 'שני חוקים פוסלים שני גבולות מיד: טפיר אינו יכול לגעת בטפיר (פסגות וצלקת), וארה אינה יכולה לגעת ביגואר (שרכים ונהר). בטלי את שני המעברים האלה. אחר כך ודאי שלכל שטח חיצוני יש בדיוק שלושה שכנים.', cost: 120 },
    { text: 'בטלי את שני המעברים הצולבים (פסגות–צלקת ונהר–שרכים: Heights–Scar, River–Fern) והקימי את כל ארבעת גבולות הטבעת. אז העמידי למשפט.', cost: 240 },
  ],
};

function openBorderPuzzle(game) {
  game.openPuzzle({
    id: 'paintedgrove_map',
    title: 'מפת הקליפה',
    wide: true,
    onCleanup() { game.refreshScene(); },
    render(body, api) {
      const P = {
        crown: [360, 235], river: [360, 66], heights: [612, 235], fern: [360, 404], scar: [108, 235],
      };
      const markColor = { 'tree-frog': '#5aa552', jaguar: '#d1a53f', tapir: '#9fb37e', macaw: '#c0392b' };

      body.innerHTML = `
        <div class="puzzle-hero" style="background-image:url(art/pz-grove.webp)"></div>
        <p class="puzzle-desc">השבטים צבועים וקבועים. שרטטי מחדש את <em>הגבולות</em>: לחצי על
        קו גבול כדי להקים אותו (גבול עומד) או לבטל אותו (השטחים אינם נוגעים עוד זה בזה).
        ארבעת גבולות הכתר חרוטים בקביעות. שמרי על שלושת החוקים, ואז שפטי את הקרקע.</p>
        <div class="puzzle-row" dir="ltr"><svg id="pg-svg" viewBox="0 0 720 470" width="100%" style="max-width:560px" xmlns="http://www.w3.org/2000/svg"></svg></div>
        <div class="puzzle-row"><button class="btn btn-primary" id="pg-judge">שפטי את הקרקע</button>
          <button class="btn" id="pg-reset">שחזרי את מפת המלחמה</button></div>
        <div class="puzzle-feedback"></div>`;

      const svg = body.querySelector('#pg-svg');

      const crossPath = {
        hs: `M${P.heights[0]} ${P.heights[1]} Q360 ${P.heights[1] + 120} ${P.scar[0]} ${P.scar[1]}`,
        rf: `M${P.river[0]} ${P.river[1]} Q${P.river[0] + 150} 235 ${P.fern[0]} ${P.fern[1]}`,
      };

      function paint() {
        const s = segsFrom(game.state.flags);
        const line = (x1, y1, x2, y2, on, key) =>
          `<line data-seg="${key}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"
             stroke="${on ? '#e8c85a' : '#c0392b'}" stroke-width="${on ? 8 : 4}"
             stroke-dasharray="${on ? '0' : '7 7'}" stroke-linecap="round"
             style="cursor:pointer" opacity="${on ? 0.95 : 0.55}"/>`;
        const crossLine = (key, on) =>
          `<path data-seg="${key}" d="${crossPath[key]}" fill="none"
             stroke="${on ? '#e8c85a' : '#c0392b'}" stroke-width="${on ? 8 : 4}"
             stroke-dasharray="${on ? '0' : '7 7'}" stroke-linecap="round"
             style="cursor:pointer" opacity="${on ? 0.95 : 0.55}"/>`;

        const fixedSpoke = (g) =>
          `<line x1="${P.crown[0]}" y1="${P.crown[1]}" x2="${P[g][0]}" y2="${P[g][1]}"
             stroke="#8a7a44" stroke-width="6" stroke-linecap="round" opacity="0.85"/>`;

        const node = (g) => {
          const [x, y] = P[g];
          const isCrown = g === 'crown';
          return `<g>
            <circle cx="${x}" cy="${y}" r="${isCrown ? 46 : 40}" fill="#2e3a2c" stroke="${markColor[MARK[g]]}" stroke-width="4"/>
            <circle cx="${x}" cy="${y}" r="${isCrown ? 38 : 32}" fill="${markColor[MARK[g]]}" opacity="0.18"/>
            <text x="${x}" y="${y - 3}" text-anchor="middle" direction="rtl" font-size="14.5" fill="#e4f0d0"
              font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif" font-weight="700">${GROUND_SHORT[g]}</text>
            <text x="${x}" y="${y + 17}" text-anchor="middle" direction="rtl" font-size="14" fill="${markColor[MARK[g]]}"
              font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">${MARK_HE[MARK[g]]}</text>
          </g>`;
        };

        svg.innerHTML = `
          ${CROWN_BORDERS.map(fixedSpoke).join('')}
          ${crossLine('hs', s.hs)}
          ${crossLine('rf', s.rf)}
          ${line(P.river[0], P.river[1], P.heights[0], P.heights[1], s.rh, 'rh')}
          ${line(P.heights[0], P.heights[1], P.fern[0], P.fern[1], s.hf, 'hf')}
          ${line(P.fern[0], P.fern[1], P.scar[0], P.scar[1], s.fs, 'fs')}
          ${line(P.scar[0], P.scar[1], P.river[0], P.river[1], s.sr, 'sr')}
          ${['river', 'heights', 'fern', 'scar', 'crown'].map(node).join('')}`;

        svg.querySelectorAll('[data-seg]').forEach(el => {
          el.addEventListener('click', () => {
            const k = el.dataset.seg;
            const cur = segsFrom(game.state.flags);
            cur[k] = !cur[k];
            game.setFlag('paintedgrove_segs', segsToStr(cur));
            game.playSfx('click');
            paint();
          });
        });
      }
      paint();

      body.querySelector('#pg-reset').addEventListener('click', () => {
        game.setFlag('paintedgrove_segs', segsToStr(WAR_MAP));
        game.playSfx('page');
        paint();
        api.setFeedback('אבני הגבול נופלות חזרה אל מריבתן הישנה.', '');
      });

      body.querySelector('#pg-judge').addEventListener('click', () => {
        const s = segsFrom(game.state.flags);
        const allBorders = [
          ...Object.entries(SEG).filter(([k]) => s[k]).map(([, pair]) => pair),
          ...CROWN_BORDERS.map(g => ['crown', g]),
        ];
        const shared = allBorders.find(([a, b]) => MARK[a] === MARK[b]);
        if (shared) { api.fail('שני שטחים עוטים סמל זהה מעבר לגבול משותף — החורשה זעה בחוסר שקט. שום שבט אינו סובל את סמל שכנו.'); return; }
        if (s.rf) { api.fail('הארה צורחת אל הצייד שמעבר לקו. מעמקי השרכים אינם רשאים לגבול בנהר כל עוד צד אחד עוטה נוצות והשני טפרים.'); return; }
        const bad = CROWN_BORDERS.find(g => neighbours(g, s).size !== 3);
        if (bad) { api.fail(`${GROUND_NAME[bad]} שומר אמונים למספר לא נכון של שכנים — החוק מבקש שלושה, לא יותר ולא פחות.`); return; }

        game.setFlag('paintedgrove_solved');
        game.playSfx('stone');
        game.journal.add('note_grovepeace', {
          title: 'החורשה בשלום (החורשה המצוירת)', category: 'note',
          html: `<div class="leaf-tablet"><div class="leaf-title">משורטט מחדש</div>
            הגבולות שורטטו מחדש: הטבעת כולה עומדת, שני המעברים הצולבים מבוטלים. כל שטח שומר
            שלושה שכנים, שום סמל אינו נוגע בדמותו, והארה והיגואר מרוחקים שטח שלם זה מזה.
            <em>עשית מה שמודדת עושה — הזזת את הקווים והנחת לאדמה לנפשה. זכרי את התחושה הזאת.
            את תעשי זאת עוד פעם אחת, וזה יעלה ביוקר.</em></div>`,
        });
        api.solved({ message: 'את מבטלת את שני המעברים הצולבים ומקימה את הטבעת כולה, וכל מפת הקליפה כאילו נרגעת — אבני הגבול מתיישבות בשלווה שלא ידעו עידנים. "מדידה אלגנטית," אומר גאס בחמימות של איש מקצוע הצופה באחרת עושה את המלאכה היטב. "שרטטת מחדש את הגבול ולא נגעת בקרקע. שמרי על זה. זה כל התרגיל של המשפט האחרון, אף שאסור לי לומר זאת."' });
        game.refreshScene();
      });
    },
  });
}
