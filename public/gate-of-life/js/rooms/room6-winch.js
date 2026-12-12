// תא 6 — הכננת הגדולה. שיא 2.
// חידה: הרכבת יתרון מכני. שחררי את הבלם (מפתח הכננת), הושיבי את הארכובה (ידית ארכובה),
// ואז הרכיבי תוף הילוכים (II / III / V) וגלגלת (I / II / IIII גלגלים) כך ש-drum x block = XII בדיוק.
// פתרון יחיד: III x IIII. טסרה 6 (כרבולת דג, "S") בבור השומן.

import { kitDefs, shadow } from '../../../shared/js/scenekit.js';

const POWER = 12;
const DRUMS = [
  { v: 2, label: 'תוף II — שתיים', art: 'art/win-drum.webp' },
  { v: 3, label: 'תוף III — שלוש', art: 'art/win-drum.webp' },
  { v: 5, label: 'תוף V — חמש', art: 'art/win-drum.webp' },
];
const BLOCKS = [
  { v: 1, label: 'גלגלת יחידה — I', art: 'art/win-block.webp' },
  { v: 2, label: 'גלגלת כפולה — II', art: 'art/win-block.webp' },
  { v: 4, label: 'ארבע גלגלות — IIII', art: 'art/win-block.webp' },
];

function rightRig() {
  const roman = { 2: 'II', 3: 'III', 5: 'V' }, words = { 1: 'single', 2: 'double', 4: 'four' };
  for (const d of DRUMS) for (const b of BLOCKS) if (d.v * b.v === POWER) return [`${roman[d.v]} drum`, `${words[b.v]}-sheave block`];
  return [];
}
const NOTE = { x: 34, y: 320, k: 0.86 };
const ASSY_DY = 200;
const SHELF_DX = -180, SHELF_DY = 110;
const CHEST_DX = 40, CHEST_DY = 60;
const CAGE = { x: 966, w: 240, top: 350, bottom: 600 };

export default {
  id: 'winch',
  solution: () => rightRig(),
  lintStates: [{ label: 'הורמה', flags: { winch_brakeFree: true, winch_crankSet: true, winch_drum: 3, winch_block: 4, winch_raised: true } }],
  title: 'הכננת הגדולה',
  intro: 'גלריית הכננת מתנשאת לגובה שתי קומות סביב הכנן הגדול שמעלה את מעלית הכלוב המערבית; חבליה מטפסים אל החשכה לעבר חריץ של אור זירה לבן, וכל דבר במכונה אומר שהייתה עובדת מושלם אלמלא אכלה השריפה את חבליה, את מוטותיה, ואת האיש שאהב אותה.',

  scene(state) {
    const brake = !!state.flags.winch_brakeFree;
    const crank = !!state.flags.winch_crankSet;
    const raised = !!state.flags.winch_raised;
    const drum = state.flags.winch_drum;
    const block = state.flags.winch_block;

    return `
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>
        ${kitDefs()}
        <linearGradient id="gd_win_wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#1d1812"/>
          <stop offset="1" stop-color="#2e2519"/>
        </linearGradient>
        <linearGradient id="gd_win_floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#241c12"/>
          <stop offset="1" stop-color="#100c07"/>
        </linearGradient>
        <radialGradient id="gd_win_slot" cx="0.5" cy="0" r="1">
          <stop offset="0" stop-color="rgba(232,207,150,0.5)"/>
          <stop offset="1" stop-color="rgba(232,207,150,0)"/>
        </radialGradient>
        <radialGradient id="gd_win_torch" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stop-color="rgba(255,169,77,0.5)"/>
          <stop offset="1" stop-color="rgba(255,169,77,0)"/>
        </radialGradient>
      </defs>

      <foreignObject x="0" y="0" width="1600" height="900"><video xmlns="http://www.w3.org/1999/xhtml" autoplay loop muted playsinline poster="art/winch.webp" style="width:100%;height:100%;object-fit:cover;display:block;"><source src="art/winch.mp4" type="video/mp4"/></video></foreignObject>

      <g data-mount="inset" opacity="0.85">
        <path d="M420 200 q14 40 -4 90 q18 30 2 80" stroke="#0a0705" stroke-width="12" fill="none"/>
        <path d="M466 260 q-10 50 6 120" stroke="#0a0705" stroke-width="8" fill="none"/>
      </g>
      <!-- פתקה של פליקס על הקורה -->
      <g data-mount="nails" transform="translate(${NOTE.x} ${NOTE.y}) scale(${NOTE.k}) translate(-330 -150)">
        <rect x="330" y="150" width="450" height="120" rx="6" fill="url(#sk_darkwood)" stroke="#120b05" stroke-width="3" filter="url(#sk_drop)"/>
        ${[[344, 164], [766, 164], [344, 256], [766, 256]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#2a2620"/>`).join('')}
        <g font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif" direction="rtl" fill="#e3d4ac" text-anchor="middle">
          <text x="555" y="185" font-size="16">המעלית המערבית מבקשת שנים עשר איש.</text>
          <text x="555" y="213" font-size="14">אדם אחד בארכובה הוא אחד. תוף כפול גלגלת</text>
          <text x="555" y="241" font-size="14">חייבים להסתכם ב-12 — לא פחות, לא יותר.</text>
        </g>
      </g>
      ${[[250, 233], [1333, 250], [783, 450], [233, 600], [1367, 600]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="60" ry="50" fill="url(#gd_win_torch)" class="glow"/>`).join('')}

      <!-- מכלול התוף והרכבת החיבור -->
      <g data-mount="bolts" transform="translate(0 ${ASSY_DY})">
        ${drum
          ? `<g class="${raised ? 'spin slow' : ''}" style="transform-origin: 777px 420px;">
               <image href="art/win-drum.webp" x="${777 - (58 + drum * 8)}" y="${420 - (58 + drum * 8)}" width="${(58 + drum * 8) * 2}" height="${(58 + drum * 8) * 2}" preserveAspectRatio="xMidYMid meet"/>
             </g>
             <text x="777" y="428" text-anchor="middle" font-size="22" fill="#f7ecd0" paint-order="stroke" stroke="#2b1c08" stroke-width="4"
               font-family="Palatino Linotype, Georgia, serif">${'I'.repeat(drum === 5 ? 0 : drum)}${drum === 5 ? 'V' : ''}</text>`
          : `<circle cx="777" cy="420" r="30" fill="#241c12" stroke="#453a2e" stroke-width="5" stroke-dasharray="8 6"/>`}
        ${crank
          ? `<path d="M810 560 L900 520 L900 470" fill="none" stroke="#6b4f2c" stroke-width="12" stroke-linecap="round"/>`
          : `<rect x="800" y="546" width="34" height="30" rx="4" fill="#171209" stroke="#453a2e" stroke-width="4" class="beckon"/>`}
        ${brake
          ? `<g><rect x="676" y="600" width="70" height="24" rx="6" fill="#5c5546" transform="rotate(-24 711 612)"/>
             <circle cx="700" cy="640" r="12" fill="#b8893a" stroke="#5c3a12" stroke-width="3"/></g>`
          : `<g class="beckon"><rect x="676" y="600" width="70" height="24" rx="6" fill="#5c5546"/>
             <rect x="694" y="606" width="14" height="12" rx="2" fill="#171209" stroke="#8a7f6a" stroke-width="2"/></g>`}
        ${block
          ? `<g>
               <rect x="${747 - 8}" y="120" width="${30 + block * 10}" height="${44 + block * 6}" rx="8" fill="#453a2e" stroke="#241c12" stroke-width="4"/>
               ${Array.from({ length: block }, (_, i) => `<circle cx="${755 + i * 12}" cy="${142 + block * 3}" r="5" fill="#8a7f6a"/>`).join('')}
               <line x1="770" y1="${164 + block * 6}" x2="777" y2="${420 - 52 - (drum || 0) * 8}" stroke="#8a6d34" stroke-width="5"/>
               <line x1="762" y1="120" x2="762" y2="0" stroke="#8a6d34" stroke-width="5"/>
             </g>`
          : `<line x1="777" y1="120" x2="777" y2="330" stroke="#3a2d1c" stroke-width="4" stroke-dasharray="10 8"/>`}
      </g>

      <!-- מדף התופים -->
      <g data-mount="floor" transform="translate(${SHELF_DX} ${SHELF_DY})">
        ${shadow(465, 700, 180, 10)}
        ${[320, 610].map(x => `<rect x="${x - 6}" y="656" width="12" height="44" rx="2" fill="#2b2318"/>`).join('')}
      </g>
      <g font-family="Palatino Linotype, Georgia, serif" paint-order="stroke" stroke="#2b1c08" stroke-linejoin="round" transform="translate(${SHELF_DX} ${SHELF_DY})">
        <rect x="300" y="642" width="330" height="16" rx="6" fill="#3a3025" stroke="none"/>
        ${[2, 3, 5].map((mark, i) => {
          const x = 350 + i * 105;
          const mounted = drum === mark;
          const sz = 66 + mark * 6;
          return mounted ? '' : `
          <g>
            <image href="art/win-drum.webp" x="${x - sz / 2}" y="${606 - sz / 2}" width="${sz}" height="${sz}" preserveAspectRatio="xMidYMid meet"/>
            <text x="${x}" y="613" text-anchor="middle" font-size="19" fill="#f7ecd0" stroke-width="3.5">${mark === 5 ? 'V' : 'I'.repeat(mark)}</text>
          </g>`;
        }).join('')}
        <text x="465" y="692" text-anchor="middle" font-size="12" letter-spacing="3" fill="#c9b98f" stroke-width="2.5">TYMPANA</text>
      </g>

      <!-- ארגז הגלגלות -->
      ${shadow(1285 + CHEST_DX, 742 + CHEST_DY, 170, 12)}
      <g transform="translate(${CHEST_DX} ${CHEST_DY})" font-family="Palatino Linotype, Georgia, serif" paint-order="stroke" stroke="#2b1c08" stroke-linejoin="round">
        <rect x="1130" y="620" width="310" height="120" rx="10" fill="#3a2d1c" stroke="#241c12" stroke-width="5"/>
        ${[1, 2, 4].map((sheaves, i) => {
          const x = 1180 + i * 90;
          const mounted = block === sheaves;
          return mounted ? '' : `
          <g>
            <image href="art/win-block.webp" x="${x - 27}" y="630" width="54" height="104" preserveAspectRatio="xMidYMid meet"/>
            ${Array.from({ length: sheaves }, (_, k) => `<circle cx="${x - 5.5 * (sheaves - 1) + k * 11}" cy="683" r="4.5" fill="#e8dcc0" stroke-width="1.5"/>`).join('')}
          </g>`;
        }).join('')}
        <text x="1285" y="770" text-anchor="middle" font-size="12" letter-spacing="3" fill="#c9b98f" stroke-width="2.5">TROCHLEAE</text>
      </g>

      <!-- המעלית -->
      <g data-mount="wall">
        ${raised
          ? `<rect x="${CAGE.x}" y="${CAGE.top}" width="${CAGE.w}" height="${CAGE.bottom - CAGE.top}" fill="#0a0705" opacity="0.6"/>
             <rect x="${CAGE.x}" y="${CAGE.top - 110}" width="${CAGE.w}" height="20" rx="5" fill="#6b4f2c"/>
             ${[CAGE.x + 30, CAGE.x + CAGE.w - 30].map(x => `<line x1="${x}" y1="${CAGE.top - 110}" x2="${x}" y2="40" stroke="#8a6d34" stroke-width="4"/>`).join('')}`
          : `<rect x="${CAGE.x}" y="${CAGE.bottom - 14}" width="${CAGE.w}" height="20" rx="5" fill="#6b4f2c"/>
             <text x="${CAGE.x + CAGE.w / 2}" y="${CAGE.bottom - 22}" text-anchor="middle" font-size="12" fill="#e3d4ac" paint-order="stroke" stroke="#0a0705" stroke-width="3"
               font-family="Palatino Linotype, Georgia, serif">ONVS: CCCL</text>`}
      </g>
      <g data-mount="wall">
        <path d="M1460 420 L1460 200 Q1520 170 1580 200 L1580 420 Z" fill="${raised ? '#171008' : '#241c12'}" stroke="#453a2e" stroke-width="6"/>
        ${raised ? `<text x="1520" y="320" text-anchor="middle" direction="rtl" font-size="13" fill="#e8cf96" class="flicker"
          font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">המסדרון</text>` : ''}
      </g>

      <!-- בור השומן -->
      <g data-mount="floor">
        <ellipse cx="960" cy="790" rx="120" ry="34" fill="#0f0c08"/>
        <ellipse cx="960" cy="786" rx="100" ry="26" fill="#171209"/>
        ${!state.journal.some(e => e.id === 'token6') ? `<circle cx="1000" cy="786" r="6" fill="#e8dcc0" class="beckon"/>` : ''}
      </g>

      <!-- חריטות גיר של מפעילי הכננת -->
      <g stroke="#8a7f6a" stroke-width="2.5" opacity="0.6">
        ${[0, 1, 2, 3].map(g2 => `
          <g>
            ${[0, 1, 2, 3].map(i => `<line x1="${1460 + g2 * 26}" y1="${480 + i * 4}" x2="${1460 + g2 * 26 + 16}" y2="${476 + i * 12}"/>`).join('')}
          </g>`).join('')}
        <line x1="1456" y1="540" x2="1560" y2="480"/>
      </g>

      <path d="M0 900 L0 866 Q800 904 1600 866 L1600 900 Z" fill="#0a0705"/>
    </svg>`;
  },

  hotspots(state) {
    const spots = [];
    const brake = !!state.flags.winch_brakeFree;
    const crank = !!state.flags.winch_crankSet;
    const raised = !!state.flags.winch_raised;

    if (!brake) {
      spots.push({
        id: 'brake', x: 640, y: 580 + ASSY_DY, w: 130, h: 90, label: 'הבלם הנעול',
        onInteract(game) {
          if (game.selectedItem === 'winch_key') {
            game.useSelected();
            game.setFlag('winch_brakeFree');
            game.playSfx('unlock');
            game.say('מפתח הארד מתיישב בשקע המרובע ומסתובב באנחה חורקת. ידית הבלם מתנדנדת לחופשי — המפתח נשאר במקומו כעת, חלק מן המכונה. MACHINAE אכן.');
            game.refreshScene();
          } else {
            game.say('ידית הבלם מקובעת במנעול ארד בעל שקע מרובע — מנעול תחזוקה, כדי שאף נער משועמם לא יפיל את המעלית כבדיחה. הוא דורש מפתח משלו.');
          }
        },
      });
    }

    if (!crank) {
      spots.push({
        id: 'socket', x: 790, y: 530 + ASSY_DY, w: 100, h: 80, label: 'שקע הארכובה הריק',
        onInteract(game) {
          if (game.selectedItem === 'crank_handle') {
            game.useSelected();
            game.setFlag('winch_crankSet');
            game.playSfx('stone');
            game.say('מוט הכנן מחליק הביתה לתוך השקע שלו כאילו רק יצא לשאוף אוויר. לכננת הגדולה יש שוב ידית. איפשהו, פליקס מרוצה מעצמו עד בלי די.');
            game.refreshScene();
          } else {
            game.say('שקעי המוט של הכנן עומדים ריקים — השריפה לקחה כל ידית. השקע חתוך באלון מרובע, מותאם למוט שאפשר למצוא בשברים.');
          }
        },
      });
    }

    spots.push({
      id: 'beamnote', x: NOTE.x, y: NOTE.y, w: 450 * NOTE.k, h: 120 * NOTE.k, label: 'כתובת הקורה של פליקס',
      onInteract(game) {
        const html = `<span class="stone-cut">המעלית המערבית דורשת שנים-עשר גברים.<br>
          אדם אחד בארכובה הוא אחד.<br>
          תוף ההילוכים מכפיל אותו לפי סימונו;<br>
          הגלגלת מכפילה שוב לפי מספר גלגליה.<br>
          תוף כפול גלגלת חייבים להסתכם ב-12 —<br>
          לא פחות, פן לא תתרומם;<br>
          ולא יותר, כי החבל גזור בדיוק לאורכה.</span>
          <p style="margin-top:10px;"><em>חרוט בקורה באותיות של נגר — החשבון של פליקס, שהושאר למי שירכיב אותה הבאה בתור.</em></p>`;
        game.journal.add('note_mechanica', { title: 'כתובת הקורה של פליקס (הכננת הגדולה)', category: 'note', html });
        game.dialog({ title: 'כתובת הקורה', html });
      },
    });

    spots.push({
      id: 'drums', x: 290 + SHELF_DX, y: 540 + SHELF_DY, w: 350, h: 130, label: 'מדף התופים',
      onInteract(game) {
        const html = `<p>שלושה תופי הילוכים על המדף, כל אחד חרוט בסימן הבנאים שלו:</p>
          <p style="text-align:center;"><strong>II</strong> — שתיים &middot;
          <strong>III</strong> — שלוש &middot; <strong>V</strong> — חמש.</p>
          <p><em>הסימן הוא כוח ההכפלה של התוף: סיבוב אחד של הארכובה הופך למספר זה של משיכות חבל.</em></p>`;
        game.journal.add('note_drums', { title: 'תופי ההילוכים (הכננת הגדולה)', category: 'note', html });
        game.dialog({ title: 'מדף התופים', html });
      },
    });

    spots.push({
      id: 'blocks', x: 1120 + CHEST_DX, y: 610 + CHEST_DY, w: 330, h: 140, label: 'ארגז הגלגלות',
      onInteract(game) {
        const html = `<p>שלוש מערכות גלגלות בארגז. את סופרת את הגלגלים בקול רם, כי כך פליקס היה עושה:</p>
          <p style="text-align:center;"><strong>I</strong> — גלגל יחיד &middot;
          <strong>II</strong> — כפול &middot; <strong>IIII</strong> — ארבעה גלגלים.</p>
          <p><em>כל גלגל מכפיל שוב את המשיכה. גלגלת כפול תוף הם כל החשבון של המכונה.</em></p>`;
        game.journal.add('note_blocks', { title: 'הגלגלות (הכננת הגדולה)', category: 'note', html });
        game.dialog({ title: 'ארגז הגלגלות', html });
      },
    });

    if (!raised) {
      spots.push({
        id: 'rigging', x: 700, y: 300 + ASSY_DY, w: 170, h: 220, label: 'תושבות ההרכבה',
        onInteract(game) { openRigging(game); },
      });
    }

    if (!state.journal.some(e => e.id === 'token6')) {
      spots.push({
        id: 'pit', x: 850, y: 750, w: 230, h: 90, label: 'בור השומן',
        onInteract(game) {
          game.journal.add('token6', {
            title: 'בבור השומן', category: 'sun',
            sun: { rays: 4, letter: 'S', emblem: 'fish-crest' },
          });
          game.say('עד המרפק בשומן של דור שלם, אצבעותייך נסגרות על עצם: טסרה. מנוגבת על שרוולך היא חושפת קסדה עם כרבולת דג ואת האות S. פליקס החביא את זו מפני כל מי שלא יהיה מוכן להושיט יד.');
        },
      });
    }

    spots.push({
      id: 'scars', x: 400, y: 160, w: 100, h: 140, label: 'קורה מצולקת מאש',
      onInteract(game) {
        game.say('הקורה נושאת את האש כפצע שהגליד — הפחם גורד, עץ חדש שולב מתחתיו. את כתבת את הדוח שאמר שהאגף המערבי זקוק למשמר אש כפול, מאיה. מישהו תייק אותו. כך נראה תיוק, עשרים שנה אחר כך.');
      },
    });

    spots.push({
      id: 'chalk', x: 1440, y: 460, w: 150, h: 100, label: 'רשימות הגיר של המפעילים',
      onInteract(game) {
        game.say('סימוני גיר במאות — הרמות שבוצעו, משמרות ששרדו, מאזן הפסדים עקשני של מישהו בקוביות. אנשים משועממים סופרים דברים. כך השאול נמנע מלהפוך לגיהינום.');
      },
    });

    spots.push({
      id: 'platform', x: CAGE.x - 6, y: raised ? CAGE.top - 140 : CAGE.bottom - 80, w: CAGE.w + 12, h: raised ? 120 : 100,
      label: raised ? 'עלייה אל המסדרון' : 'במת המעלית הדוממת',
      onInteract(game) {
        if (!raised) {
          game.say('מעלית הכלוב המערבית, יושבת דוממת על בולי העץ שלה. ONVS: CCCL, כתוב על המסגרת — העומס המותר שלה, שלוש מאות וחמישים ליברות. גאס עולה על הבמה ומתיישב, הופך את החשבון לעניין אישי.');
          return;
        }
        if (!game.journal.has('token6')) {
          game.say('"הבור," אומר גאס במבט למטה אל השומן. "פליקס החביא אחת במקום שרק המוכנות להושיט יד יגיעו אליו. היי מוכנה."');
          return;
        }
        game.say('את וכמות בלתי סבירה של אריה עולות על הבמה דרך הפיר, חולפות על פני אנחתה הסבלנית של הכננת, אל המסדרון שמאחורי הקיר המערבי. אור יום מסתנן איפשהו לפנים.');
        game.completeRoom({ delay: 700 });
      },
    });

    return spots;
  },

  hintContext(state) {
    return (state.flags.winch_brakeFree && state.flags.winch_crankSet) ? 'ratio' : 'setup';
  },

  hints(state) {
    if (state.flags.winch_brakeFree && state.flags.winch_crankSet) {
      return [
        { text: 'פליקס חרט את החשבון של המעלית בקורה: שנים עשר איש, ארכובה אחת. התוף והגלגלת עושים את ההכפלה.', cost: 60 },
        { text: 'סימון התוף כפול גלגלי הגלגלת — בדיוק XII, לא פחות, לא יותר. שלושה תופים, שלוש גלגלות, מכפלה אחת בלבד מגיעה לשתים עשרה.', cost: 120 },
        { text: 'הרכיבי את תוף III ואת גלגלת ארבעת הגלגלים (III drum, four-sheave block): שלוש כפול ארבע הם שתים עשרה. הרימי.', cost: 240 },
      ];
    }
    return [
      { text: 'המכונה צריכה שחרור של הבלם ומוט לסיבוב לפני שכל הרכבה תשנה — מפתח ממשרד, ידית מתוך שבר.', cost: 60 },
      { text: 'הקצה המרובע של מפתח הארד מתאים לשקע הבלם; שקע הכנן חתוך עבור מוט כמו זה שמהכנן המרוסק למטה.', cost: 120 },
      { text: 'בחרי במפתח הכננת והשתמשי בו על הבלם; בחרי בידית הארכובה והשתמשי בה על שקע הכנן.', cost: 240 },
    ];
  },
};

function openRigging(game) {
  let drum = game.getFlag('winch_drum') || null;
  let block = game.getFlag('winch_block') || null;

  game.openPuzzle({
    id: 'winch_tackle',
    title: 'הרכבת הכננת הגדולה',
    wide: true,
    render(body, api) {
      body.innerHTML = `
        <div class="puzzle-hero" style="background-image:url(art/pz-winch.webp)"></div>
        <p class="puzzle-desc">הקורה אומרת זאת בפשטות: המעלית מבקשת שנים-עשר גברים,
        הארכובה נותנת אחד, ותוף כפול גלגלת חייבים ליצור שנים-עשר — לא פחות, פן לא תתרומם;
        לא יותר, כי החבל גזור בדיוק לאורכה.</p>
        <div class="kit-cols">
          <div class="kit-col" id="win-drums"><div class="kit-col-title">תוף הילוכים</div></div>
          <div class="kit-col" id="win-blocks"><div class="kit-col-title">מערכת גלגלות</div></div>
        </div>
        <div class="puzzle-row"><button class="btn btn-primary" id="win-heave">משכי והרימי</button></div>
        <div class="puzzle-feedback"></div>`;

      const mk = (colId, opts, cur, set) => {
        const col = body.querySelector(colId);
        for (const o of opts) {
          const el = document.createElement('button');
          el.className = 'kit-opt' + (cur === o.v ? ' on' : '');
          el.innerHTML = `<img class="kit-opt-img" src="${o.art}" alt="" draggable="false"><span>${o.label}</span>`;
          el.addEventListener('click', () => {
            set(o.v);
            col.querySelectorAll('.kit-opt').forEach(b => b.classList.remove('on'));
            el.classList.add('on');
            game.playSfx('stone');
          });
          col.appendChild(el);
        }
      };
      mk('#win-drums', DRUMS, drum, v => { drum = v; game.setFlag('winch_drum', v); game.refreshScene(); });
      mk('#win-blocks', BLOCKS, block, v => { block = v; game.setFlag('winch_block', v); game.refreshScene(); });

      body.querySelector('#win-heave').addEventListener('click', () => {
        if (!game.getFlag('winch_brakeFree') || !game.getFlag('winch_crankSet')) {
          const missing = [];
          if (!game.getFlag('winch_brakeFree')) missing.push('הבלם שלה עדיין נעול');
          if (!game.getFlag('winch_crankSet')) missing.push('לכנן אין מוט לסיבוב');
          api.setFeedback(`את משעינה את משקלך — וכלום. המכונה מסרבת בנימוס: ${missing.join(', וגם ')}.`, 'bad');
          return;
        }
        if (!drum || !block) {
          api.setFeedback('תושבות ההרכבה ריקות למחצה. תוף וגלגלת יחד, ואז משכי.', 'bad');
          return;
        }
        const power = drum * block;
        if (power === POWER) {
          game.setFlag('winch_raised');
          game.playSfx('unlock');
          api.solved({ message: 'שלוש כפול ארבע הם שתים עשרה, וכוח של שנים עשר איש יוצא מידית ארכובה אחת ועולה בחבלים. התוף מסתובב, הגלגלת שרה, ומעלית הכלוב המערבית מתרוממת מבולי העץ שלה לראשונה מאז השריפה — חורקת, מתלוננת, עובדת.' });
          game.refreshScene();
        } else if (power < 12) {
          api.fail('הבמה רועדת מחצית הטפח כלפי מעלה ושוקעת בחזרה, לא מתרשמת. מעט מדי ידיים על החבל.');
        } else {
          api.fail('התוף מסתובב בקלות מתוקה — והחבל נגמר ומתנדנד, מבוזבז, גובה אדם קצר מהקורה. החבל גזור בדיוק לאורכה. בדיוק שתים עשרה.');
        }
      });
    },
  });
}
