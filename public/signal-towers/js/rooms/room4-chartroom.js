// סצנה 4 — חדר המפות (שילוב חצאי מפות).
// המפה המערבית מציגה סלעים (נתיבים I ו-IV חסומים). המפה המזרחית מציגה עומקים
// (נתיבים II ו-IV רדודים מדי). רק נתיב III גם נקי מסלעים וגם עמוק.
// המזרח (P2) מוצא את לוחית הכיוון H (מחט E).

import { getRole, isWest, towerName } from '../role.js';
import { defs, backdrop, rainOutside, interior, bearingOf, towerTag } from '../scenekit.js';
import { panel, wallDoor } from '../../../shared/js/scenekit.js';

const SLUG = 'chart';
const SAFE = 'III';
const CHANNELS = ['I', 'II', 'III', 'IV'];

const WEST_ROCKS = {
  I: 'חסום בסלעים — שונית הבז',
  II: 'נקי מסלעים',
  III: 'נקי מסלעים',
  IV: 'חסום בסלעים — השן השחורה',
};
const EAST_DEPTH = {
  I: '9 פאתום — עמוק',
  II: '1 פאתום — יבש בשפל',
  III: '8 פאתום — עמוק',
  IV: '2 פאתום — שרטון',
};

const TABLE_FRONT = 820;
const PLOT = { x: 600, y: 830, w: 400, h: 62 };
const DOOR = { x1: 205, y1: 330, h1: 440, x2: 40, y2: 270, h2: 620 };
const DOOR_SPOT = { x: 40, y: 270, w: 165, h: 620 };

function plotted(state) { return !!state.flags.chartroom_plotted; }

export default {
  id: 'chartroom',
  solution: SAFE,
  get title() { return `${towerName()} · חדר המפות`; },
  get intro() {
    return isWest()
      ? 'על שולחן המפות פרושה מפת המערב — כל סלע ושונית במפרץ מסומנים באדום. אבל מדידות העומק נשטפו מהנייר; אינך יכולה להבדיל בין מים עמוקים לשלולית. המפה של השותף שלך כן יכולה.'
      : 'מפת המזרח היא שדה של מדידות עומק — את רואה בדיוק היכן המים עמוקים. אבל הסלעים מחוקים בערפל על העותק שלך. השותפה שלך יכולה לראות אותם.';
  },

  scene(state) {
    const done = plotted(state);
    const markHere = getRole() === 'p2' && !state.journal.some(e => e.id === 'mark_h');
    const chosen = state.flags.chartroom_choice || null;

    const lanes = CHANNELS.map((c, i) => {
      const y = 360 + i * 90;
      const west = WEST_ROCKS[c].startsWith('חסום');
      const east = !EAST_DEPTH[c].includes('עמוק');
      let mark = '';
      if (isWest() && west) mark = `<text x="1240" y="${y + 6}" direction="rtl" text-anchor="middle" font-size="18" fill="#ff8f8f" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">✖ סלע</text>`;
      else if (isWest()) mark = `<text x="1240" y="${y + 6}" direction="rtl" text-anchor="middle" font-size="18" fill="#8fe0a0" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">נקי</text>`;
      else if (east) mark = `<text x="1240" y="${y + 6}" direction="rtl" text-anchor="middle" font-size="17" fill="#ff8f8f" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">${EAST_DEPTH[c].split(' — ')[0]} ✖</text>`;
      else mark = `<text x="1240" y="${y + 6}" direction="rtl" text-anchor="middle" font-size="17" fill="#8fe0a0" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">${EAST_DEPTH[c].split(' — ')[0]}</text>`;
      const sel = chosen === c ? 'stroke="#e8c85a" stroke-width="6"' : 'stroke="#5b6b7d" stroke-width="3" stroke-dasharray="10 8"';
      return `<line x1="360" y1="${y}" x2="1120" y2="${y}" ${sel}/>
        <text x="315" y="${y + 7}" text-anchor="middle" font-size="22" fill="#cfe4f0" font-family="Consolas, monospace">${c}</text>
        ${mark}`;
    }).join('');

    return `
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>${defs(SLUG)}</defs>
      ${backdrop(SLUG)}
      ${interior(SLUG, { window: { x: 900, y: 40, w: 340, h: 210, shape: 'arch' }, floorY: 860 })}

      ${wallDoor({ ...DOOR, open: done, material: 'wood' })}

      <g data-mount="floor">
        <rect x="220" y="252" width="1160" height="${TABLE_FRONT - 252}" rx="10" fill="url(#sk_wood)" stroke="#1c120a" stroke-width="4"/>
        <rect x="220" y="${TABLE_FRONT}" width="1160" height="${900 - TABLE_FRONT}" fill="url(#sk_darkwood)" stroke="#0b0703" stroke-width="3"/>
        <rect x="242" y="272" width="1116" height="${TABLE_FRONT - 292}" rx="4" fill="#0e2032" stroke="#5b6b7d" stroke-width="2"/>
        ${[[256, 286], [1344, 286], [256, TABLE_FRONT - 34], [1344, TABLE_FRONT - 34]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="#c9a227"/>`).join('')}
      </g>
      <text x="800" y="312" text-anchor="middle" direction="rtl" font-size="18" fill="#9fc7dd" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">
        ${isWest() ? 'סקר המערב — סלעים ושוניות' : 'סקר המזרח — מדידות עומק'}</text>

      <path d="M242 340 q120 -40 218 0 l0 450 -218 0 z" fill="#1c2431" opacity="0.7"/>
      <path d="M1358 340 q-120 -40 -218 0 l0 450 218 0 z" fill="#1c2431" opacity="0.7"/>
      <text x="360" y="776" text-anchor="middle" direction="rtl" font-size="13" fill="#7f8a99" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">כף הבז</text>
      <text x="1240" y="776" text-anchor="middle" direction="rtl" font-size="13" fill="#7f8a99" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">סלע הגנט</text>

      ${lanes}

      ${done ? `<text x="800" y="740" text-anchor="middle" direction="rtl" font-size="18" fill="#8fe0a0" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">נתיב III מסומן במצופים — המים הבטוחים מוארים</text>` : ''}

      ${panel({ ...PLOT, material: 'brass', mount: 'bolts', body: `
        <text x="${PLOT.x + PLOT.w / 2}" y="${PLOT.y + 38}" text-anchor="middle" direction="rtl" font-size="16" fill="#2a1d05" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">${done ? 'נתיב ' + SAFE + ' סומן' : 'סמני את הנתיב הבטוח'}</text>` })}

      ${markHere ? `
      <g class="beckon">
        <circle cx="290" cy="300" r="20" fill="url(#sk_brass)" stroke="#c9a227" stroke-width="3"/>
        <text x="290" y="306" text-anchor="middle" font-size="16" fill="#2a1d05" font-family="Consolas, monospace" font-weight="bold">${bearingOf(3)}</text>
      </g>` : ''}

      ${towerTag()}
      ${rainOutside(SLUG)}
    </svg>`;
  },

  hotspots(state) {
    const spots = [];
    const done = plotted(state);

    spots.push({
      id: 'chart', x: 340, y: 340, w: 820, h: 400, label: isWest() ? 'מפת הסלעים' : 'מפת העומקים',
      onInteract(game) {
        const src = isWest() ? WEST_ROCKS : EAST_DEPTH;
        const rows = CHANNELS.map(c => {
          const bad = isWest() ? src[c].startsWith('חסום') : !src[c].includes('עמוק');
          return `<tr><td style="padding:3px 16px;color:#fff6df;">נתיב ${c}</td>
            <td style="padding:3px 16px;color:${bad ? '#ff8f8f' : '#8fe0a0'};">${src[c]}</td></tr>`;
        }).join('');
        const html = `<div class="chartcard"><div class="chart-title">${isWest() ? 'סקר המערב — סלעים' : 'סקר המזרח — עומקים'}</div>
          <table style="margin:0 auto;font-size:15px;">${rows}</table></div>
          <div class="relay">את רואה רק את ${isWest() ? 'הסלעים' : 'העומקים'}. שאלי את השותף שלך אילו נתיבים ${isWest() ? 'עמוקים מספיק' : 'נקיים מסלעים'} — הנתיב הבטוח הוא זה שעובר את <strong>שתי</strong> הבדיקות.</div>`;
        game.journal.add('note_chart', { title: isWest() ? 'מפת סלעים (מערב)' : 'מפת עומקים (מזרח)', category: 'note', html });
        game.dialog({ title: isWest() ? 'מפת הסלעים' : 'מפת העומקים', html });
      },
    });

    if (getRole() === 'p2' && !state.journal.some(e => e.id === 'mark_h')) {
      spots.push({
        id: 'mark_h', x: 250, y: 260, w: 90, h: 90, label: 'לוחית כיוון מפליז',
        onInteract(game) {
          game.journal.add('mark_h', { title: 'המגדל המזרחי — מוצמדת למפה', category: 'sun', sun: { rays: 3, letter: 'H' } });
          game.say(`לוחית מצפן מפליז מצמידה את פינת המפה, מחטה מצביעה אל ${bearingOf(3)}, והאות H. נרשם ביומן.`);
          game.refreshScene();
        },
      });
    }

    if (!done) {
      spots.push({
        id: 'plot', ...PLOT, label: 'בחרי את הנתיב הבטוח',
        onInteract(game) { openChannelPicker(game); },
      });
    } else {
      spots.push({
        id: 'up', ...DOOR_SPOT, label: 'הדלת אל המדרגות',
        onInteract(game) {
          if (getRole() === 'p2' && !game.journal.has('mark_h')) { game.say('קחי את לוחית הכיוון שמצמידה את המפה לפני שאת ממשיכה.'); return; }
          game.completeRoom({ delay: 600 });
        },
      });
    }

    return spots;
  },

  hintContext() { return getRole(); },
  hints() {
    return [
      { text: 'המפה שלך מציגה רק מחצית מהסכנה. השותף שלך רואה את המחצית שאינך רואה — החליפו מידע על מצב כל נתיב במפה שלכם.', cost: 60 },
      { text: isWest()
          ? 'את יכולה לפסול את הנתיבים החסומים בסלעים; שאלי את השותף שלך אילו מהנותרים עמוקים דיים.'
          : 'את יכולה לפסול את הנתיבים הרדודים; שאלי את השותפה שלך אילו מהנותרים נקיים מסלעים.', cost: 120 },
      { text: 'הנתיב היחיד שגם נקי מסלעים וגם עמוק דיו הוא נתיב III.', cost: 240 },
    ];
  },
};

function openChannelPicker(game) {
  game.openPuzzle({
    id: 'chartroom_plot',
    title: 'סמני את הנתיב הבטוח במצופים',
    render(body, api) {
      body.innerHTML = `
        <div class="puzzle-hero" style="background-image:url(art/pz-chart.webp)"></div>
        <p class="puzzle-desc">רק נתיב אחד הוא גם נקי מסלעים וגם עמוק מספיק. השווי את המפה שלך
        עם מפת השותף שלך, ואז סמני אותו במצופים.</p>
        <div class="puzzle-row" id="ch-opts" dir="ltr"></div>
        <div class="puzzle-feedback"></div>`;
      const row = body.querySelector('#ch-opts');
      CHANNELS.forEach(c => {
        const t = document.createElement('div');
        t.className = 'tile';
        t.style.minWidth = '84px';
        t.innerHTML = `<div style="font-size:26px;color:#e8c85a;font-family:Consolas,monospace;">${c}</div>
          <div style="font-size:11px;color:var(--text-dim);">נתיב</div>`;
        t.addEventListener('click', () => {
          game.playSfx('click');
          game.setFlag('chartroom_choice', c);
          if (c === SAFE) {
            game.setFlag('chartroom_plotted');
            api.solved({ message: 'את מורידה את המצופים לאורך נתיב III ומאירה אותם. מים נקיים, מים עמוקים — הדרך היחידה הביתה.' });
            game.refreshScene();
          } else {
            api.fail(`נתיב ${c} לא יתאים — בדקי אותו שוב מול המפה של השותף שלך.`);
            game.refreshScene();
          }
        });
        row.appendChild(t);
      });
    },
  });
}
