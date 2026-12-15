// ROOM 5 — The Still-Room.
// Puzzle: brew the Draught of Deep Sleep. Papaver x3, Valeriana x1 (the bent
// one-notch spoon from Room 1), Mel x2; stir widdershins (counter-clockwise,
// the dial's sun-arrow points clockwise) exactly 3 times; light the hearth;
// bellows until the kettle sings ONCE, then draw off.

import { registerItems, registerCombos } from '../../../shared/js/items.js';
import { kitDefs, panel, shadow, grounded } from '../../../shared/js/scenekit.js';

registerItems({
  recipe_left: {
    name: 'מתכון קרוע (חצי שמאלי)',
    description: 'החצי השמאלי של מתכון בכתב ידו של רוקח. שמות החידה שרדו; המידות נקרעו.',
    icon: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 8 L34 8 L30 14 L35 20 L30 26 L35 32 L31 40 L12 40 Z" fill="#e8d9b0"/>
      <g stroke="#8a7a50" stroke-width="2"><line x1="16" y1="16" x2="28" y2="16"/><line x1="16" y1="23" x2="27" y2="23"/><line x1="16" y1="30" x2="26" y2="30"/></g>
    </svg>`,
  },
  full_recipe: {
    name: 'מתכון השיקוי (שלם)',
    description: 'שני החצאים מחוברים: "שיקוי שינה עמוקה." הקרע מתלכד כאילו רק נח עד עכשיו.',
    icon: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
      <rect x="10" y="6" width="28" height="36" rx="2" fill="#e8d9b0"/>
      <path d="M24 6 L24 42" stroke="#c9b88a" stroke-width="1.5" stroke-dasharray="3 2"/>
      <g stroke="#8a7a50" stroke-width="2"><line x1="15" y1="14" x2="33" y2="14"/><line x1="15" y1="21" x2="33" y2="21"/><line x1="15" y1="28" x2="31" y2="28"/><line x1="15" y1="35" x2="28" y2="35"/></g>
    </svg>`,
  },
  meat_shank: {
    name: 'שוק בשר מיובשת',
    description: 'קשה כענבל של פעמון, אבל לכלב לא יהיה אכפת.',
    icon: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
      <path d="M14 34 Q10 20 22 14 Q34 8 38 18 Q41 26 30 30 Q20 34 20 40 Z" fill="#8a4a3c"/>
      <circle cx="16" cy="38" r="6" fill="none" stroke="#d9c493" stroke-width="4"/>
    </svg>`,
  },
  sleeping_draught: {
    name: 'שיקוי שינה',
    description: 'חיוור כאור ירח, מריח מפרג ודבש. שינה עמוקה — עם יקיצה.',
    icon: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
      <path d="M19 6 h10 v10 q9 5 9 15 q0 11 -14 11 q-14 0 -14 -11 q0 -10 9 -15 z" fill="none" stroke="#aebfdd" stroke-width="3"/>
      <path d="M13 30 q11 -7 22 0 q-1 9 -11 9 q-10 0 -11 -9z" fill="#cfe0ff" opacity="0.8"/>
      <rect x="18" y="2" width="12" height="5" rx="2" fill="#6d7d9c"/>
    </svg>`,
  },
  drugged_meat: {
    name: 'בשר מורדם',
    description: 'ארוחת ערב ליצור עם יותר מדי שיניים. חלומות מתוקים כלולים.',
    icon: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
      <path d="M14 34 Q10 20 22 14 Q34 8 38 18 Q41 26 30 30 Q20 34 20 40 Z" fill="#8a4a3c"/>
      <circle cx="16" cy="38" r="6" fill="none" stroke="#d9c493" stroke-width="4"/>
      <g fill="#cfe0ff"><circle cx="28" cy="18" r="2"/><circle cx="33" cy="22" r="1.6"/><circle cx="24" cy="22" r="1.4"/></g>
    </svg>`,
  },
});

registerCombos([
  {
    pair: ['recipe_left', 'recipe_right'],
    onCombine(game) {
      game.removeItem('recipe_left');
      game.removeItem('recipe_right');
      game.addItem('full_recipe', { silent: true });
      game.playSfx('page');
      const html = `<div class="parchment-note"><div class="note-title">שיקוי של שינה עמוקה</div>
        <p>"שלוש מידות מן הפרח השומר על החלומות;<br>
        מידה אחת מן השורש המצחין כמגפיים ישנים;<br>
        שתי מידות מזהב הדבורים.<br>
        ערבבי שלוש פעמים נגד כיוון השמש; אז הבעירי אש מתחת,<br>
        עד שהקומקום ישיר פעם אחת — <strong>ולא יותר</strong>.<br>
        אל תגעי ברוש (Cicuta): לשינה זו אין יקיצה."</p></div>`;
      game.journal.add('note_recipe', { title: 'שיקוי השינה העמוקה (מתכון)', category: 'note', html });
      game.dialog({ title: 'המתכון, בשלמותו', html });
    },
  },
  {
    pair: ['sleeping_draught', 'meat_shank'],
    onCombine(game) {
      game.removeItem('sleeping_draught');
      game.removeItem('meat_shank');
      game.addItem('drugged_meat', { silent: true });
      game.playSfx('pour');
      game.say('את משרה את השוק עד שהיא מפסיקה לשתות. אי שם מעלייך, משהו עם קול גדול הולך לישון מצוין הלילה.');
    },
  },
]);

const JARS = [
  { key: 'papaver',    label: 'PAPAVER' },
  { key: 'valeriana',  label: 'VALERIANA' },
  { key: 'mel',        label: 'MEL' },
  { key: 'cicuta',     label: 'CICUTA' },
  { key: 'artemisia',  label: 'ARTEMISIA' },
  { key: 'urtica',     label: 'URTICA' },
  { key: 'mandragora', label: 'MANDRAGORA' },
];
const NEEDED = { papaver: 3, valeriana: 1, mel: 2 };

const SHELF_TOP = 272, SHELF_MID = 344, SHELF_LOW = 432;
const R = {
  chart:  { x: 104, y: 282, w: 284, h: 292 },
  spoons: { x: 930, y: 560, w: 210, h: 110 },
  meat:   { x: 1234, y: 70, w: 96, h: 190 },
  board:  { x: 1100, y: 396, w: 120, h: 70 },
  kettle: { x: 540, y: 470, w: 250, h: 230 },
  stair:  { x: 1400, y: 250, w: 190, h: 470 },
  sun5:   { x: 650, y: 418, w: 110, h: 64 },
};
const DIAL = { cx: 566, cy: 378 };
const SUN = { cx: 684, cy: 450 };

export default {
  id: 'stillroom',
  solution: Object.keys(NEEDED).map(k => k[0].toUpperCase() + k.slice(1)),
  lintStates: [{ label: 'recipe whole', flags: { stillroom_leftTaken: true, stillroom_meatTaken: true }, inventory: ['full_recipe', 'meat_shank', 'bent_spoon'] },
    { label: 'lit', flags: { stillroom_hearthLit: true, stillroom_leftTaken: true, stillroom_meatTaken: true, stillroom_brewed: true }, inventory: ['drugged_meat'] }],
  title: 'חדר הזיקוק',
  intro: 'מרתף מקומר מתחת למטבחים: אח קרה, קומקום נחושת, וקיר של צנצנות מסומנות — גן הרוקח בבקבוקים. רוזמרין, אבק, ומתחת לכול ריח שאת מכירה מהלילה שבו עצרו אותך: ולריאן, כמו מגפיים ישנים.',

  scene(state) {
    const leftTaken = !!state.flags.stillroom_leftTaken;
    const meatTaken = !!state.flags.stillroom_meatTaken;
    const brewed = !!state.flags.stillroom_brewed;
    const hearthLit = !!state.flags.stillroom_hearthLit;

    return `
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>
        ${kitDefs()}
        <radialGradient id="gd_st_hearth" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stop-color="rgba(255,150,70,0.6)"/>
          <stop offset="0.55" stop-color="rgba(255,150,70,0.2)"/>
          <stop offset="1" stop-color="rgba(255,150,70,0)"/>
        </radialGradient>
        <radialGradient id="gd_st_cold" cx="0.5" cy="0.6" r="0.5">
          <stop offset="0" stop-color="rgba(4,4,6,0.75)"/>
          <stop offset="1" stop-color="rgba(4,4,6,0)"/>
        </radialGradient>
      </defs>

      <foreignObject x="0" y="0" width="1600" height="900"><video xmlns="http://www.w3.org/1999/xhtml" autoplay loop muted playsinline poster="art/stillroom.webp" style="width:100%;height:100%;object-fit:cover;display:block;"><source src="art/stillroom.mp4" type="video/mp4"/></video></foreignObject>

      ${JARS.slice(0, 4).map((j, i) => jarSvg(958 + i * 66, SHELF_TOP, j.label)).join('')}
      ${JARS.slice(4).map((j, i) => jarSvg(978 + i * 70, SHELF_MID, j.label)).join('')}

      <g data-mount="bracket">
        <rect x="${R.board.x + 8}" y="${SHELF_LOW - 6}" width="${R.board.w - 16}" height="14" rx="2" fill="url(#sk_wood)" stroke="#1c120a" stroke-width="2" transform="rotate(-4 ${R.board.x + R.board.w / 2} ${SHELF_LOW})"/>
        ${leftTaken ? '' : `<path class="beckon" d="M${R.board.x + 30} ${SHELF_LOW - 4} l30 -22 10 20 -30 10 z" fill="#e8d9b0" stroke="#8a7446" stroke-width="1.5"/>`}
      </g>

      ${panel({ ...R.chart, material: 'parchment', mount: 'nails', tilt: -1.5, body: `
        <g font-family="Heebo, 'Frank Ruhl Libre', Palatino Linotype, Georgia, serif" fill="#3b2a12" transform="rotate(-1.5 ${R.chart.x + R.chart.w / 2} ${R.chart.y + R.chart.h / 2})">
          <text x="${R.chart.x + R.chart.w / 2}" y="${R.chart.y + 38}" font-size="18" text-anchor="middle" font-weight="bold">HORTUS SICCUS</text>
          ${['Papaver — פרח החלומות', 'Valeriana — שורש, כמגפיים ישנים', 'Mel — זהב הדבורים',
             'Cicuta — רוש ארסי. מוות.', 'Artemisia — לענה מרה', 'Urtica — סרפד', 'Mandragora — דודאים צורחים']
            .map((t, i) => `<text x="${R.chart.x + R.chart.w / 2}" y="${R.chart.y + 68 + i * 26}" font-size="12.5" direction="rtl" text-anchor="middle">${t}</text>`).join('')}
          <text x="${R.chart.x + R.chart.w / 2}" y="${R.chart.y + R.chart.h - 18}" font-size="12" direction="rtl" text-anchor="middle">נגד כיוון השמש: נגד השעון.</text>
        </g>` })}

      <g data-mount="bracket">
        <rect x="${R.spoons.x}" y="${R.spoons.y + 10}" width="${R.spoons.w}" height="10" rx="4" fill="url(#sk_iron)" stroke="#111" stroke-width="1.5"/>
        ${[R.spoons.x + 6, R.spoons.x + R.spoons.w - 6].map(bx => `<rect x="${bx - 4}" y="${R.spoons.y + 4}" width="8" height="20" rx="2" fill="#24262c"/>`).join('')}
        ${[[R.spoons.x + 60, 2], [R.spoons.x + 120, 3]].map(([sx, n]) => `
          <g stroke="#a3a393" stroke-width="5" fill="none" stroke-linecap="round">
            <path d="M${sx} ${R.spoons.y + 20} l0 48"/>
            <ellipse cx="${sx}" cy="${R.spoons.y + 82}" rx="9" ry="13"/>
            ${Array.from({ length: n }, (_, k) => `<line x1="${sx - 6}" y1="${R.spoons.y + 34 + k * 8}" x2="${sx + 6}" y2="${R.spoons.y + 34 + k * 8}" stroke-width="2.5"/>`).join('')}
          </g>`).join('')}
        <path d="M${R.spoons.x + 180} ${R.spoons.y + 20} q0 12 8 12" fill="none" stroke="#57432a" stroke-width="4" stroke-linecap="round"/>
      </g>

      ${meatTaken ? `<path d="M${R.meat.x + 46} 0 L${R.meat.x + 46} 60 q0 14 -10 14" fill="none" stroke="#3b3f48" stroke-width="4"/>` : `
      <g class="sway" data-mount="hook">
        <image href="art/st-meat.webp" x="${R.meat.x - 4}" y="0" width="${R.meat.w}" height="246" preserveAspectRatio="xMidYMid meet"/>
      </g>`}

      <g>
        ${hearthLit ? `
          <ellipse cx="660" cy="640" rx="240" ry="150" fill="url(#gd_st_hearth)" class="glow"/>
          <g class="torch-flame">
            <path d="M620 682 q10 -50 40 -60 q30 10 40 60 z" fill="#ffa94d"/>
            <path d="M638 682 q8 -30 22 -36 q14 6 22 36 z" fill="#ffd9a0"/>
          </g>` : `
          <ellipse cx="664" cy="640" rx="120" ry="70" fill="url(#gd_st_cold)"/>
          <g stroke="#2b2233" stroke-width="8" stroke-linecap="round">
            <line x1="612" y1="684" x2="702" y2="672"/><line x1="636" y1="672" x2="720" y2="686"/>
          </g>`}
        <line x1="650" y1="472" x2="650" y2="560" stroke="#3b3f48" stroke-width="4" stroke-dasharray="7 4"/>
        <image href="art/st-kettle.webp" x="572" y="548" width="156" height="140" preserveAspectRatio="xMidYMid meet"/>
        ${brewed ? `<g class="float"><path d="M640 560 q6 -18 0 -34 M662 564 q8 -20 2 -38" stroke="rgba(207,224,255,0.5)" stroke-width="4" fill="none" stroke-linecap="round"/></g>` : ''}
      </g>

      <g data-mount="bolts">
        <circle cx="${DIAL.cx}" cy="${DIAL.cy}" r="34" fill="url(#sk_brass)" stroke="#4f3b10" stroke-width="3" filter="url(#sk_drop)"/>
        <path d="M${DIAL.cx} ${DIAL.cy - 22} a22 22 0 1 1 -16 38" fill="none" stroke="#3a2a08" stroke-width="3"/>
        <path d="M${DIAL.cx - 16} ${DIAL.cy + 16} l-8 2 6 -8 z" fill="#3a2a08"/>
        <circle cx="${DIAL.cx}" cy="${DIAL.cy}" r="5" fill="#3a2a08"/>
        ${[[-26, -26], [26, -26], [-26, 26], [26, 26]].map(([dx, dy]) => `<circle cx="${DIAL.cx + dx * 0.9}" cy="${DIAL.cy + dy * 0.9}" r="3" fill="#2a1d05"/>`).join('')}
      </g>

      <g class="beckon">
        <circle cx="${SUN.cx}" cy="${SUN.cy}" r="10" fill="none" stroke="#c9a227" stroke-width="2.5"/>
        ${Array.from({ length: 8 }, (_, i) => {
          const a = (i / 8) * Math.PI * 2;
          return `<line x1="${SUN.cx + Math.cos(a) * 13}" y1="${SUN.cy + Math.sin(a) * 13}"
                        x2="${SUN.cx + Math.cos(a) * 21}" y2="${SUN.cy + Math.sin(a) * 21}"
                        stroke="#c9a227" stroke-width="2.5" stroke-linecap="round"/>`;
        }).join('')}
        <text x="${SUN.cx + 30}" y="${SUN.cy + 7}" font-size="18" fill="#c9a227" font-family="Palatino Linotype, Georgia, serif">A</text>
      </g>

      ${grounded({ cx: 836, baseY: 722, w: 130, body: `<image href="art/st-bellows.webp" x="764" y="636" width="146" height="96" preserveAspectRatio="xMidYMid meet" transform="rotate(-14 836 684)"/>` })}

      <path d="M0 900 L0 856 Q800 906 1600 856 L1600 900 Z" fill="#05070d"/>
    </svg>`;

    function jarSvg(x, shelfY, label) {
      return `
      <g data-mount="shelf">
        ${shadow(x + 24, shelfY - 1, 24, 5, 0.6)}
        <image href="art/st-jar.webp" x="${x}" y="${shelfY - 62}" width="48" height="62" preserveAspectRatio="xMidYMid meet"/>
        <rect x="${x - 3}" y="${shelfY - 38}" width="54" height="18" rx="2" fill="#e8d9b0" stroke="#8a7446" stroke-width="0.8"/>
        <text x="${x + 24}" y="${shelfY - 24.5}" font-size="11.5" text-anchor="middle" fill="#3b2a12"${label.length > 6 ? ' textLength="50" lengthAdjust="spacingAndGlyphs"' : ''}
          font-family="Palatino Linotype, Georgia, serif" font-weight="bold">${label}</text>
      </g>`;
    }
  },

  hotspots(state) {
    const spots = [];
    const brewed = !!state.flags.stillroom_brewed;

    spots.push({
      id: 'chart', ...R.chart, label: 'טבלת עשבי מרפא',
      onInteract(game) {
        const html = `<div class="parchment-note"><div class="note-title">Hortus Siccus — הגן היבש</div>
          <ul style="line-height:1.9; margin-right: 18px;">
            <li><strong>Papaver</strong> — הפרח השומר על החלומות (פרג)</li>
            <li><strong>Valeriana</strong> — שורש, מצחין כמגפיים ישנים (ולריאן)</li>
            <li><strong>Mel</strong> — זהב הדבורים (דבש)</li>
            <li><strong>Cicuta</strong> — רוש ארסי. <strong style="color:#7a1f2b;">מוות.</strong></li>
            <li><strong>Artemisia</strong> — לענה, מרה</li>
            <li><strong>Urtica</strong> — סרפד</li>
            <li><strong>Mandragora</strong> — דודאים, צורחים כשעוקרים אותם</li>
          </ul>
          <p style="margin-top:8px; font-style:italic;">הערת שוליים: "נגד כיוון השמש: נגד תנועת השמש שבשמיים (נגד כיוון השעון)."</p></div>`;
        game.journal.add('note_chart', { title: 'טבלת עשבי מרפא (חדר הזיקוק)', category: 'note', html });
        game.dialog({ title: 'טבלת עשבי המרפא', html });
      },
    });

    spots.push({
      id: 'spoons', ...R.spoons, label: 'כפיות מדידה',
      onInteract(game) {
        const html = `<p>מתלה של כפיות מינון — חוק הרוקח: <strong>החריצים הם המידות</strong>.
          כפית של שני חריצים וכפית של שלושה חריצים תלויות כאן. הוו הראשון <strong>ריק</strong>.</p>
          <p style="color:var(--text-dim); font-style:italic;">כפית של חריץ אחד חסרה... כפית שחוקה,
          עם חריץ בודד משויף בקערתה. את כבר ראית את הכפית הזאת, מאיה. היא שלך.</p>`;
        game.journal.add('note_spoons', { title: 'כפיות המינון (חדר הזיקוק)', category: 'note', html });
        game.dialog({ title: 'מתלה הכפיות', html });
      },
    });

    if (!state.flags.stillroom_leftTaken) {
      spots.push({
        id: 'board', ...R.board, label: 'לוח מדף רופף',
        onInteract(game) {
          game.setFlag('stillroom_leftTaken');
          game.addItem('recipe_left', { from: { x: R.board.x + 50, y: SHELF_LOW - 14 } });
          game.say('מאחורי הלוח הרופף: החצי השמאלי של מתכון קרוע, מוסתר כפי שמסתירים דבר שמתכוונים לחזור לקחת.');
          game.refreshScene();
        },
      });
    }

    if (!state.flags.stillroom_meatTaken) {
      spots.push({
        id: 'meat', ...R.meat, label: 'שוק בשר מיובשת',
        onInteract(game) {
          game.setFlag('stillroom_meatTaken');
          game.addItem('meat_shank', { from: { x: R.meat.x + 48, y: R.meat.y + 90 } });
          game.refreshScene();
        },
      });
    }

    spots.push({
      id: 'sun5', ...R.sun5, label: 'שמש מוטבעת',
      onInteract(game) {
        game.journal.add('sun5', { title: 'חדר הזיקוק — משקוף האח', category: 'sun', sun: { rays: 8, letter: 'A' } });
        game.say('צרובה במשקוף האח, בדיוק היכן שעיני רוקח היו נחות: שמש בעלת שמונה קרניים, והאות A.');
      },
    });

    spots.push({
      id: 'kettle', ...R.kettle, label: brewed ? 'הקומקום (שימוש הושלם)' : 'קומקום נחושת',
      onInteract(game) {
        if (brewed) { game.say('הקומקום עדיין מריח מפרג ומדבש. מלאכתו הושלמה.'); return; }
        if (!game.hasItem('full_recipe')) {
          if (game.hasItem('recipe_left') && game.hasItem('recipe_right')) {
            game.say('יש לך שני חצאים של מתכון אחד. בתיק החפצים: בחרי חצי אחד, ואז לחצי על השני.');
          } else {
            game.say('הקומקום מחכה למתכון שרק מחצית ממנו בידייך. החצי הימני מציין מידות; החצי השמאלי חייב להיות כאן איפשהו — רוקחים מסתירים את הדפים הטובים שלהם קרוב לעבודה.');
          }
          return;
        }
        openBrewPuzzle(game);
      },
    });

    spots.push({
      id: 'stair', plate: 'מדרגות האבן', ...R.stair, label: 'מדרגות מעלה',
      onInteract(game) {
        if (game.hasItem('drugged_meat')) {
          if (!game.journal.has('sun5')) {
            game.journal.add('sun5', { title: 'חדר הזיקוק — משקוף האח', category: 'sun', sun: { rays: 8, letter: 'A' } });
            game.say('למרגלות המדרגות את מביטה אחורה פעם אחת: צרובה במשקוף האח, שמש בעלת שמונה קרניים והאות A. הועתק. עם הבשר ביד, את מטפסת אל החשיכה הנוהמת של האולם הגדול.');
            game.completeRoom({ delay: 3000 });
            return;
          }
          game.say('עם הבשר ביד, את מטפסת אל החשיכה הנוהמת של האולם הגדול.');
          game.completeRoom({ delay: 900 });
        } else if (game.hasItem('sleeping_draught') && game.hasItem('meat_shank')) {
          game.say('מלמעלה עולה נהמה נמוכה, סבלנית כחוב. יש לך את השיקוי ויש לך את הבשר — שילוב חכם יותר מאשר לעלות בידיים ריקות. שלבי אותם בתיק שלך.');
        } else {
          game.say('מראש המדרגות עולה נהמה שבעליה שולט בכל החדר שבו הוא יושב. לעלות בידיים ריקות מרגיש כמו התנדבות מיותרת.');
        }
      },
    });

    return spots;
  },

  hintContext(state) {
    return (state.flags.stillroom_brewed || !state.inventory.includes('recipe_right') ? 'brew' : (state.inventory.includes('full_recipe') ? 'brew' : 'recipe'));
  },

  hints(state) {
    if (!state.inventory.includes('full_recipe') && !state.flags.stillroom_brewed) {
      return [
        { text: 'את נושאת חצי מתכון מתיבתו של אדמונד. חצאים רוצים שלם — ורוקחים מחביאים את הדפים הטובים קרוב לעבודה.', cost: 60 },
        { text: 'נמוך על מדף הצנצנות, פינת קלף מציצה מאחורי לוח רופף. אחר כך: בחרי חצי אחד בתיק ולחצי על השני.', cost: 120 },
        { text: 'קחי את החצי השמאלי מאחורי לוח המדף, חברי את שני החצאים, ואז לחצי על הקומקום.', cost: 240 },
      ];
    }
    return [
      { text: 'שלוש רשימות מתחברות לאחת: חידות המתכון, הפירושים שבטבלה, ותוויות הצנצנות. גם כיוון הערבוב מוגדר בטבלה — בדקי את החץ החרוט שעל החוגה.', cost: 60 },
      { text: 'שלוש מידות פרג, אחת ולריאן, שתיים דבש. אבל הסתכלי על הכפיות: מה מודד בדיוק אחת? נשאת אותה עוד מהתא. אחר כך ערבבי נגד חץ השמש החרוט, שלוש פעמים.', cost: 120 },
      { text: 'הוסיפי Papaver עם כפית 3 החריצים, Valeriana עם הכפית הכפופה בעלת חריץ 1, ו-Mel עם כפית 2 החריצים; ערבבי נגד כיוון השעון 3 פעמים; הדליקי את האח; פמפמי במפוח עד השריקה הראשונה, ואז מזגי.', cost: 240 },
    ];
  },
};

function openBrewPuzzle(game) {
  let added = { papaver: 0, valeriana: 0, mel: 0 };
  let stirs = 0;
  let pumps = 0;
  let stage = 'mix';
  let selectedJar = null;

  game.openPuzzle({
    id: 'stillroom_brew',
    title: 'קומקום הנחושת',
    wide: true,
    render(body, api) {
      const hasBent = game.hasItem('bent_spoon');

      function mixDone() {
        return added.papaver === 3 && added.valeriana === 1 && added.mel === 2;
      }

      function resetAll(msg) {
        added = { papaver: 0, valeriana: 0, mel: 0 };
        stirs = 0; pumps = 0; stage = 'mix'; selectedJar = null;
        game.playSfx('pour');
        draw();
        api.fail(msg);
      }

      function draw() {
        body.innerHTML = `
          <div class="puzzle-hero" style="background-image:url(art/pz-alchemy.webp)"></div>
          <p class="puzzle-desc">${stage === 'mix'
            ? 'המתכון דורש שלושה מרכיבים במידה מדויקת. בחרי צנצנת, ואז כפית. הצנצנות מלאות — תערובת מקולקלת עולה רק בגאווה.'
            : stage === 'stir'
              ? 'התערובת כבדה וכהה. <em>"ערבבי שלוש פעמים נגד כיוון השמש."</em> חץ השמש החרוט על החוגה מצביע עם כיוון השעון.'
              : 'התערובת הפכה חיוורת כאור ירח. <em>"אש מתחת, עד שהקומקום ישיר פעם אחת — ולא יותר."</em>'}</p>

          ${stage === 'mix' ? `
          <div style="display:flex; gap:8px; flex-wrap:wrap; justify-content:center; margin-bottom:14px;">
            ${JARS.map(j => `<button class="tile" data-jar="${j.key}" style="min-width:106px; min-height:52px; ${selectedJar === j.key ? 'border-color: var(--gold-bright); box-shadow: 0 0 14px rgba(232,200,90,0.3);' : ''}">
              <span style="font-size:12px; letter-spacing:0.12em;">${j.label}</span></button>`).join('')}
          </div>
          <div class="puzzle-row">
            ${hasBent ? '<button class="btn" data-spoon="1">כפית כפופה &middot; חריץ 1</button>' : ''}
            <button class="btn" data-spoon="2">כפית מתלה &middot; 2 חריצים</button>
            <button class="btn" data-spoon="3">כפית מתלה &middot; 3 חריצים</button>
          </div>
          <div class="puzzle-row" style="gap:24px; color:var(--text-dim); font-size:14px;">
            <span>פרג (Papaver): <strong style="color:var(--parchment);">${added.papaver}</strong>/3</span>
            <span>ולריאן (Valeriana): <strong style="color:var(--parchment);">${added.valeriana}</strong>/1</span>
            <span>דבש (Mel): <strong style="color:var(--parchment);">${added.mel}</strong>/2</span>
          </div>
          ${mixDone() ? '<div class="puzzle-row"><button class="btn btn-primary" data-act="tostir">התערובת מדודה — קחי את המערבב</button></div>' : ''}
          ` : ''}

          ${stage === 'stir' ? `
          <div class="puzzle-row" style="gap:20px;">
            <button class="btn" data-act="cw">ערבבי עם כיוון השמש &#8635;</button>
            <button class="btn" data-act="ccw">ערבבי נגד כיוון השמש &#8634;</button>
          </div>
          <div class="puzzle-row" style="color:var(--text-dim); font-size:14px;">ערבובים נגד השמש: <strong style="color:var(--parchment); margin-right:6px;">${stirs}</strong> / 3</div>
          ` : ''}

          ${stage === 'fire' ? `
          <div class="puzzle-row" style="gap:20px;">
            ${pumps === 0 && !game.getFlag('stillroom_hearthLit') ? '<button class="btn btn-primary" data-act="light">הכי בצור — הדליקי את האח</button>' : `
              <button class="btn" data-act="pump">פמפמי במפוח</button>
              ${pumps >= 3 ? '<button class="btn btn-primary" data-act="draw">מזגי את השיקוי</button>' : ''}`}
          </div>
          <div class="puzzle-row" style="color:var(--text-dim); font-size:14px; min-height:20px;">
            ${pumps === 0 ? '' : pumps === 1 ? 'הגחלים מתלקחים; הנחושת מתקתקת כשהיא מתחממת.' : pumps === 2 ? 'אדים מסתלסלים מהזרבובית. כמעט.' : '<strong style="color:var(--gold-bright);">הקומקום שר — צליל גבוה וצלול אחד.</strong> "...פעם אחת — ולא יותר."'}
          </div>
          ` : ''}

          <div class="puzzle-feedback"></div>`;

        body.querySelectorAll('[data-jar]').forEach(b => b.addEventListener('click', () => {
          selectedJar = b.dataset.jar; game.playSfx('click'); draw();
        }));
        body.querySelectorAll('[data-spoon]').forEach(b => b.addEventListener('click', () => {
          if (!selectedJar) { api.setFeedback('בחרי צנצנת תחילה.', ''); return; }
          const n = Number(b.dataset.spoon);
          if (selectedJar === 'cicuta') {
            resetAll('הרוש תוסס בשחור ברגע שהוא נוגע בנחושת. את שופכת את ההרס החוצה, ידייך רועדות. "לשינה זו אין יקיצה."');
            return;
          }
          if (!(selectedJar in NEEDED)) {
            resetAll('התערובת נקרשת לאפור ומסריח. לא הצנצנת הזאת. את שופכת ומתחילה מחדש.');
            return;
          }
          if (added[selectedJar] + n > NEEDED[selectedJar]) {
            game.playSfx('wrong');
            api.setFeedback('הכפית מרחפת... יותר מדי. המתכון דורש מידה מדויקת מזו.', 'bad');
            return;
          }
          added[selectedJar] += n;
          game.playSfx('pour');
          api.setFeedback('זה מתמזג אל התערובת.', 'good');
          draw();
        }));
        body.querySelectorAll('[data-act]').forEach(b => b.addEventListener('click', () => {
          const act = b.dataset.act;
          if (act === 'tostir') { stage = 'stir'; game.playSfx('click'); draw(); }
          else if (act === 'cw') {
            resetAll('את מערבבת עם כיוון השמש — התערובת מתקשה כמו מלט. "נגד כיוון השמש" פירושו הכיוון ההפוך. שפכי והתחילי מחדש.');
          }
          else if (act === 'ccw') {
            stirs += 1; game.playSfx('pour');
            if (stirs === 3) { stage = 'fire'; draw(); }
            else if (stirs > 3) { resetAll('ערבוב אחד יותר מדי — זה נקרש. שלוש פעמים פירושו שלוש.'); }
            else draw();
          }
          else if (act === 'light') {
            if (!game.hasItem('flint_steel')) { api.setFeedback('אין לך במה להדליק אש.', 'bad'); return; }
            game.setFlag('stillroom_hearthLit');
            game.playSfx('stone');
            pumps = 0; draw();
            api.setFeedback('ניצוצות נאחזים בזרדים. כעת: אוויר.', 'good');
            game.refreshScene();
          }
          else if (act === 'pump') {
            pumps += 1;
            game.playSfx('click');
            if (pumps === 3) game.playBell(1568);
            if (pumps > 3) {
              resetAll('את מפמפמת מעבר לשירה — השיקוי גולש ונחרך. "פעם אחת — ולא יותר," נאמר במתכון. התחילי מחדש.');
              return;
            }
            draw();
          }
          else if (act === 'draw') {
            game.setFlag('stillroom_brewed');
            game.addItem('sleeping_draught', { silent: true });
            api.solved({ message: 'את מוזגת צלוחית של משקה חיוור כאור ירח, המריח מפרג ודבש. שיקוי השינה העמוקה — נרקח בדיוק בשריקה הראשונה.' });
            game.refreshScene();
          }
        }));
      }

      draw();
    },
  });
}
