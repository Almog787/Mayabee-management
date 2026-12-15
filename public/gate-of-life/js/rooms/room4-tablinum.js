// תא 4 — הטאבלינום של הלניסטה. שיא 1.
// חידה: ריבוע ה-SATOR. שורה 3 (TENET) מקובעת; שורה 1 מגיעה מהקמע של תא 3;
// שורה 2 (AREPO) מסתתרת מתחת ללוח שעווה משוחזר שנחשף בעזרת הסטריגיליס;
// שורות 4-5 נגזרות מחוק ארבעת הכיוונים. חדר הכספת מחזיק את מפתח הכננת,
// טסרה 4, ואת הפנקס המסביר הן את פליקס והן את גאס.

import { registerItems } from '../../../shared/js/items.js';
import { kitDefs, shadow, wallDoor } from '../../../shared/js/scenekit.js';

registerItems({
  winch_key: {
    name: 'מפתח כננת',
    description: 'מפתח ארד בעל קצה שקוע מרובע, על טבעת מתויגת MACHINAE. נועד לשחרר בלם, לא דלת.',
    icon: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
      <circle cx="15" cy="15" r="8" fill="none" stroke="#b8893a" stroke-width="4"/>
      <path d="M20 20 L36 36" stroke="#b8893a" stroke-width="5" stroke-linecap="round"/>
      <rect x="32" y="32" width="11" height="11" rx="2" fill="none" stroke="#b8893a" stroke-width="4"/>
    </svg>`,
  },
});

const SQUARE = ['SATOR', 'AREPO', 'TENET', 'OPERA', 'ROTAS'];
const TRAY = 'AAAAOOOORRRRSSTTEEPPCVM'.split('');

const DESK_DX = 220, DESK_DY = 70;
const STRONG = { x: 1212, y: 186, w: 184, h: 540 };
const GRID = { tx: 292, ty: 60, k: 0.8 };
const CDOOR = { x1: 300, y1: 300, h1: 330, x2: 196, y2: 262, h2: 430 };

export default {
  id: 'tablinum',
  solution: SQUARE,
  lintStates: [{ label: 'פתוח', flags: { tablinum_waxScraped: true, tablinum_squareSolved: true } }],
  title: 'הטאבלינום של הלניסטה',
  intro: 'משרדו של הלניסטה קטן, חנוק ומסודר כפי שכסף אוהב להיות מסודר — כל מגילה חוב, כל לוח אדם — ועל דלת חדר הכספת שלו אין כלל מנעול, רק מסגרת ארד של אריחי חמש על חמש אותיות, כי כאן למטה אמונה טפלה מחזיקה חזק מברזל.',

  scene(state) {
    const scraped = !!state.flags.tablinum_waxScraped;
    const open = !!state.flags.tablinum_squareSolved;

    return `
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>
        ${kitDefs()}
        <linearGradient id="gd_tab_wall2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#28211a"/>
          <stop offset="1" stop-color="#382d22"/>
        </linearGradient>
        <linearGradient id="gd_tab_floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#2b2216"/>
          <stop offset="1" stop-color="#14100a"/>
        </linearGradient>
        <radialGradient id="gd_tab_lamp" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stop-color="rgba(255,190,90,0.5)"/>
          <stop offset="1" stop-color="rgba(255,190,90,0)"/>
        </radialGradient>
      </defs>

      <foreignObject x="0" y="0" width="1600" height="900"><video xmlns="http://www.w3.org/1999/xhtml" autoplay loop muted playsinline poster="art/tablinum.webp" style="width:100%;height:100%;object-fit:cover;display:block;"><source src="art/tablinum.mp4" type="video/mp4"/></video></foreignObject>

      <!-- על השולחן: לוח השעווה, מנורת שמן, חשבונייה -->
      <g data-mount="table" transform="translate(${DESK_DX} ${DESK_DY})">
        <ellipse cx="480" cy="520" rx="60" ry="46" fill="url(#gd_tab_lamp)" class="glow"/>
        ${shadow(400, 568, 66, 6, 0.6)}${shadow(560, 568, 46, 6, 0.6)}
        <g transform="rotate(-5 400 540)">
          <rect x="340" y="516" width="120" height="52" rx="5" fill="#6b4f2c"/>
          <rect x="348" y="522" width="104" height="40" rx="3" fill="${scraped ? '#3a2d1c' : '#1d1812'}"/>
          ${scraped ? `<text x="400" y="548" text-anchor="middle" font-size="15" letter-spacing="4" fill="#e8dcc0"
            font-family="Palatino Linotype, Georgia, serif">AREPO</text>` : ''}
        </g>
        <path d="M470 540 q10 -8 20 0 l-4 8 q-6 4 -12 0 z" fill="#8a5a1c"/>
        <path class="torch-flame" d="M480 538 q6 -10 0 -18 q-6 8 0 18z" fill="#ffd9a0"/>
        <g transform="rotate(3 560 540)">
          <rect x="520" y="524" width="80" height="44" rx="5" fill="#453a2e"/>
          ${[534, 548, 562].map(y => `<line x1="526" y1="${y}" x2="594" y2="${y}" stroke="#241f1a" stroke-width="2"/>`).join('')}
          ${[534, 552, 570, 588].map((x, i) => `<circle cx="${x - 2}" cy="${534 + (i % 3) * 14}" r="4" fill="#c9a227"/>`).join('')}
        </g>
      </g>

      <!-- חדר הכספת -->
      <g data-mount="bolts">
        ${open
          ? `<rect x="${STRONG.x}" y="${STRONG.y}" width="${STRONG.w}" height="${STRONG.h}" fill="#171008"/>
             <g transform="translate(${STRONG.x - 1110 + 10} ${STRONG.y - 250 + 40})">
               <g class="beckon">
                 <circle cx="1180" cy="520" r="9" fill="none" stroke="#d1a53f" stroke-width="4"/>
                 <path d="M1188 528 l24 24" stroke="#d1a53f" stroke-width="5" stroke-linecap="round"/>
                 <rect x="1220" y="430" width="110" height="64" rx="4" fill="#d9c493" transform="rotate(-4 1275 462)"/>
                 <rect x="1250" y="540" width="42" height="30" rx="5" fill="#e8dcc0"/>
               </g>
             </g>`
          : `<g transform="translate(${GRID.tx} ${GRID.ty}) scale(${GRID.k})">
             <rect x="1124" y="250" width="276" height="310" rx="8" fill="url(#sk_iron)" stroke="#171209" stroke-width="4"/>
             ${SQUARE.map((row, r) => row.split('').map((ch, c) => {
              const x = 1140 + c * 50, y = 300 + r * 50;
              const fixed = r === 2;
              return `<rect x="${x}" y="${y}" width="44" height="44" rx="6"
                  fill="${fixed ? '#5c5546' : '#2b2015'}" stroke="#171209" stroke-width="2.5"/>
                ${fixed ? `<text x="${x + 22}" y="${y + 30}" text-anchor="middle" font-size="22" fill="#e8c85a"
                  font-family="Palatino Linotype, Georgia, serif">${ch}</text>` : ''}`;
            }).join('')).join('')}
             <text x="1262" y="280" text-anchor="middle" font-size="15" letter-spacing="2" fill="#cfc6b4"
               font-family="Palatino Linotype, Georgia, serif">QVATTVOR VIIS LEGITVR</text>
             </g>`}
      </g>
      ${wallDoor({ ...CDOOR, open, barred: !open })}
      ${shadow(775, 802, 90, 9)}
      <rect x="700" y="700" width="150" height="100" rx="8" fill="#3a2d1c" stroke="#241f1a" stroke-width="5"/>
      <path d="M700 740 h150" stroke="#241f1a" stroke-width="4"/>
      <circle cx="775" cy="740" r="12" fill="#171209" stroke="#5c5546" stroke-width="3"/>

      <path d="M0 900 L0 862 Q800 906 1600 862 L1600 900 Z" fill="#0a0705"/>
    </svg>`;
  },

  hotspots(state) {
    const spots = [];
    const open = !!state.flags.tablinum_squareSolved;

    spots.push({
      id: 'desk', x: 300 + DESK_DX, y: 490 + DESK_DY, w: 200, h: 110, label: 'הלוח המרוח בשעווה חדשה',
      onInteract(game) {
        if (game.getFlag('tablinum_waxScraped')) {
          const html = `<div class="wax-tablet"><div class="tab-title">מתחת לשעווה — כתב יד ישן</div>
            <em class="tab-carve"><span dir="ltr">A R E P O</span> — שמו של הזורע עצמו, מה שלא יהיה פירושו.
            הריבוע החזיק מעמד בזמן שגירדתי אותו. — פ'.</em></div>`;
          game.dialog({ title: 'הפלימפססט', html });
          return;
        }
        if (game.selectedItem === 'strigil') {
          game.setFlag('tablinum_waxScraped');
          game.playSfx('page');
          const html = `<div class="wax-tablet"><div class="tab-title">מתחת לשעווה — כתב יד ישן</div>
            <em class="tab-carve"><span dir="ltr">A R E P O</span> — שמו של הזורע עצמו, מה שלא יהיה פירושו.
            הריבוע החזיק מעמד בזמן שגירדתי אותו. — פ'.</em></div>`;
          game.journal.add('note_palimpsest', { title: 'הלוח המגורד (הטאבלינום)', category: 'note', html });
          game.dialog({ title: 'הפלימפססט', html });
          game.say('הסטריגיליס מגלח את השעווה החדשה בסלסול נקי אחד — כלי של בית מרחץ, שנועד בדיוק לסבלנות כזו — וכתב עתיק יותר עולה מתוך העץ.');
          game.refreshScene();
        } else {
          game.say('לוח ישן שמרוח מחדש בשעווה חלקה מעל משהו. ציפורנך שורטת את השעווה ולא חושפת דבר מלבד ציפורן הרוסה. זה דורש סבלנות של ספר — או כלי מבית המרחץ.');
        }
      },
    });

    spots.push({
      id: 'frame', x: STRONG.x - 10, y: STRONG.y, w: STRONG.w + 20, h: STRONG.h,
      label: open ? 'חדר הכספת' : 'מסגרת האותיות',
      onInteract(game) {
        if (!open) { openSquare(game); return; }
        game.playSfx('page');
        const html = `<div class="parchment-note aged"><div class="note-title">פנקס הלניסטה — דפים ישנים</div>
          פליקס, נגר החיות — עתירה לרודיס, <strong>נדחתה</strong>. חיוני מדי למטה.<br><br>
          האריה הזקן <strong>GVSTVS</strong>: נרתע מקהל, מסרב להופיע. <strong>להשמדה עם סיום המשחקים.</strong></div>
          <p style="margin-top:12px; font-style:italic; color:var(--text-dim);">גאס קורא זאת מעבר לכתפך ואינו אומר מילה, וזה גרוע בהרבה.</p>`;
        game.journal.add('note_ledger', { title: 'פנקס הלניסטה (הטאבלינום)', category: 'note', html });
        if (!game.hasItem('winch_key') && !game.getFlag('tablinum_keyTaken')) {
          game.setFlag('tablinum_keyTaken');
          game.addItem('winch_key', { from: { x: STRONG.x + 80, y: STRONG.y + 320 } });
        }
        if (!game.journal.has('token4')) {
          game.journal.add('token4', {
            title: 'בכספת הלניסטה', category: 'sun',
            sun: { rays: 5, letter: 'I', emblem: 'griffin' },
          });
          game.say('חדר הכספת מוסר לידייך שלושה דברים: מפתח כננת מארד על טבעת המתויגת MACHINAE, טסרה מעצם — סמל הגריפין, האות I — ואת הפנקס. קראי את הפנקס, מאיה. את שתי השורות.');
        }
        game.dialog({ title: 'פנקס הלניסטה', html });
      },
    });

    spots.push({
      id: 'fresco', plate: 'ציור הקיר', x: 520, y: 160, w: 540, h: 300, label: 'הפרסקו',
      onInteract(game) {
        game.say('האמפיתיאטרון בחתך רוחב: פירי מעליות, גלריות כננות, האגף המערבי. השרטוטים שלך, מאיה — היית מזהה את עובי הקו שלך בכל מקום — מועתקים בידי יד של סדנה וחתומים בידי אדם שמעולם לא אחז עט מתחת לאדמה. את בודקת את הפרסקו לאיתור שגיאות מתוך הרגל. יש שתיים.');
      },
    });

    spots.push({
      id: 'abacus', x: 510 + DESK_DX + 10, y: 500 + DESK_DY, w: 110, h: 90, label: 'החשבונייה',
      onInteract(game) {
        game.say('החרוזים עומדים באמצע סכום: מישהו הופרע בזמן שספר את חייהם של אנשים אחרים. את מתגברת על הדחף של אדריכלית לסיים את החישוב. הוא לא היה יוצא לטובת אף אחד.');
      },
    });

    spots.push({
      id: 'scrolls', plate: 'מדפי המגילות', x: 20, y: 260, w: 160, h: 400, label: 'מדפי המגילות',
      onInteract(game) {
        game.say('חוזים, רכישות, ערעורים. כל מגילה היא אדם; כל חותם הוא החלטה שהתקבלה בארוחת צהריים. איפשהו בקיר הזה נמצאת המגילה שעליה כתוב שמך — מאיה שקד — ואין בעולם זמן שהיית מבזבזת בחיפוש אחריה.');
      },
    });

    spots.push({
      id: 'door', x: 196, y: 262, w: 110, h: 420,
      label: open ? 'ירידה אל ההיפוגאום' : 'דלת המסדרון החסומה',
      onInteract(game) {
        if (!open) {
          game.say('חסומה מצד זה — הבריח מחובר למסגרת של חדר הכספת. אמונה טפלה היא גם המנעול וגם המפתח כאן למטה.');
          return;
        }
        if (!game.hasItem('winch_key')) {
          game.say('"המפתח," אומר גאס במבט לעבר הכספת. "MACHINAE פירושו הכננת הגדולה, והכננת הגדולה נמצאת בינינו לבין השער."');
          return;
        }
        if (!game.journal.has('token4')) {
          game.say('"הכספת," אומר גאס. "פליקס הכניס טסרה לתוך התיבה של הלניסטה עצמו. היה לו חוש הומור לדברים האלה."');
          return;
        }
        if (!game.journal.has('note_ledger')) {
          game.say('גאס נעמד במלוא רוחבו בפתח. "קראי את הפנקס קודם. כדאי שתדעי מה המקום הזה החליט לגבי פליקס. ולגביי."');
          return;
        }
        game.say('המדרגות שמעבר לדלת יורדות אל אפלת חיות קרירה: ההיפוגאום, העולם התחתון שאת שרטטת.');
        game.completeRoom({ delay: 700 });
      },
    });

    return spots;
  },

  hintContext(state) {
    return state.flags.tablinum_waxScraped ? 'square' : 'wax';
  },

  hints(state) {
    if (state.flags.tablinum_waxScraped) {
      return [
        { text: 'בידייך שתי השורות הראשונות של הריבוע; המסגרת מקבעת את השלישית. הלוחית שמעל מספרת לך את השאר.', cost: 60 },
        { text: 'הוא נקרא אותו הדבר בארבע דרכים: השורה האחרונה היא השורה הראשונה מהסוף להתחלה, והרביעית היא השנייה במהופך.', cost: 120 },
        { text: 'SATOR / AREPO / TENET / OPERA / ROTAS.', cost: 240 },
      ];
    }
    return [
      { text: 'הדלת מבקשת את קמע המשקוף מהמקדש — כל חמש שורותיו. יש לך שורה אחת; השולחן מסתיר שורה נוספת, מתחת לשעווה חדשה.', cost: 60 },
      { text: 'לוחות ישנים נמרחים מחדש בשעווה, לא נמחקים. גלחי את השעווה בכלי שבית מרחץ היה משאיל לך.', cost: 120 },
      { text: 'בחרי בסטריגיליס והשתמשי בו על הלוח שעל השולחן: זה חושף את השורה השנייה (AREPO).', cost: 240 },
    ];
  },
};

function openSquare(game) {
  const grid = SQUARE.map((row, r) => row.split('').map(ch => (r === 2 ? ch : null)));
  let tray = TRAY.slice();
  let picked = -1;

  game.openPuzzle({
    id: 'tablinum_square',
    title: 'ריבוע הזורע',
    wide: true,
    render(body, api) {
      body.innerHTML = `
        <div class="puzzle-hero" style="background-image:url(art/pz-tablet.webp)"></div>
        <p class="puzzle-desc">חמש על חמש, השורה האמצעית מרותקת במקומה: <span dir="ltr">T E N E T</span>.
        מעל המסגרת חרוט: <em><span dir="ltr">QVATTVOR VIIS LEGITVR</span> — הוא נקרא בארבע דרכים</em> — אותו הדבר
        משמאל לימין, מימין לשמאל, מלמעלה למטה ומלמטה למעלה. בחרי אריח, ואז משבצת; לחצי על אריח מונח כדי להשיב אותו.</p>
        <div class="sator-grid" id="tab-grid" dir="ltr"></div>
        <div class="sator-tray" id="tab-tray" dir="ltr"></div>
        <div class="puzzle-row"><button class="btn btn-primary" id="tab-try">סובבי את המסגרת</button></div>
        <div class="puzzle-feedback"></div>`;

      const gridEl = body.querySelector('#tab-grid');
      const trayEl = body.querySelector('#tab-tray');

      const paint = () => {
        gridEl.innerHTML = '';
        grid.forEach((row, r) => row.forEach((ch, c) => {
          const cell = document.createElement('button');
          cell.className = 'sator-cell' + (r === 2 ? ' fixed' : '');
          cell.textContent = ch || '';
          if (r !== 2) {
            cell.addEventListener('click', () => {
              if (grid[r][c]) {
                tray.push(grid[r][c]);
                grid[r][c] = null;
              } else if (picked >= 0) {
                grid[r][c] = tray[picked];
                tray.splice(picked, 1);
                picked = -1;
              }
              game.playSfx('click');
              paint();
            });
          }
          gridEl.appendChild(cell);
        }));
        trayEl.innerHTML = '';
        tray.forEach((ch, i) => {
          const tile = document.createElement('button');
          tile.className = 'sator-tile' + (i === picked ? ' picked' : '');
          tile.textContent = ch;
          tile.addEventListener('click', () => {
            picked = (picked === i) ? -1 : i;
            game.playSfx('click');
            paint();
          });
          trayEl.appendChild(tile);
        });
      };
      paint();

      body.querySelector('#tab-try').addEventListener('click', () => {
        const ok = grid.every((row, r) => row.join('') === SQUARE[r]);
        if (ok) {
          game.setFlag('tablinum_squareSolved');
          game.playSfx('unlock');
          api.solved({ message: 'המסגרת מסתובבת רבע סיבוב בצליל של אבן ריחיים הסולחת למישהו, ודלת הכספת — שהייתה סגורה כל חייה מכוח אמונה טפלה — נזכרת שהיא בסך הכל דלת.' });
          game.refreshScene();
        } else {
          api.fail('המסגרת מסרבת להסתובב. איפשהו בריבוע, אחת הדרכים נקראת שגוי.');
        }
      });
    },
  });
}
