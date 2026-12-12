// סצנה 2 — חדר המנורה (ידע מפוצל: כיווני שוניות × כלל כיוון).
// ארבעת לוחות המנורה חייבים להטיל את אורם הרחק מן השונית שכל אחד מהם שומר עליה.
// כיווני השוניות נמצאים בספר האותות של המגדל השני; הכלל להפיכת שונית לכיוון הלוח
// נמצא על הלוחית של המנורה הזו עצמה.
//   מערב: הכיוון הנגדי לשונית.   שוניות SW NW E N -> NE SE W S
//   מזרח: רבע סיבוב עם כיוון השעון. שוניות N E SW W -> E S NW N
// המזרח (P2) מוצא את לוחית הכיוון A (הלוחית הצפונית).

import { getRole, isWest, towerName, otherTowerName } from '../role.js';
import { defs, backdrop, rainOutside, interior, beam, bearingOf, towerTag } from '../scenekit.js';
import { dock, DOCK, panel, shadow } from '../../../shared/js/scenekit.js';

const SLUG = 'lamp';
const PTS = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
const TARGET = { p1: [1, 3, 6, 4], p2: [2, 4, 7, 0] };
const TURN = { p1: 4, p2: 2 };
const REEFS = { p1: TARGET.p1.map(v => (v - TURN.p1 + 8) % 8), p2: TARGET.p2.map(v => (v - TURN.p2 + 8) % 8) };
const RULE = {
  p1: ['כווני כל לוח הרחק מהשונית שלו:', 'הציבי אותו לכיוון ההפוך בדיוק מהשונית', '(N↔S, NE↔SW, E↔W, SE↔NW).'],
  p2: ['כווני כל לוח נקי מהשונית שלו:', 'סובבי אותו רבע סיבוב עם כיוון השעון', '(N→E, E→S, S→W, W→N).'],
};
function cardFor(role) { return role === 'p1' ? REEFS.p2 : REEFS.p1; }

const FLOOR = 760;
const LENS = { x: 720, y: 190, w: 160, h: 250 };
const DIALS = { x: 620, y: 520, w: 360, h: 130 };
const RULEPLATE = { x: 1070, y: 530, w: 380, h: 120 };
const TANK = { x: 410, y: 640, w: 140, h: 120 };
const LADDER = { x: 240, y: 110, w: 100, h: 650 };
const MARK = { x: 838, y: 680, w: 90, h: 80 };

function lit(state) { return !!state.flags.lamproom_lit; }

export default {
  id: 'lamproom',
  solution: role => TARGET[role].map(v => PTS[v]),
  get title() { return `${towerName()} · חדר המנורה`; },
  get intro() {
    return 'בראש גרם המדרגות המפותל ממתינה המנורה הגדולה — קרה. ארבעת לוחות הפריזמה שלה השתחררו ברוח ויש לאפס אותם לפני שהאלומה תיזרק לים — כל לוח מכוון הרחק מן השונית שעליה הוא שומר. הלוחית של המנורה שלך אומרת כיצד לכוון; השוניות עצמן כתובות בספר האותות של המגדל השני, ושלהם אצלך.';
  },

  scene(state) {
    const on = lit(state);
    const markHere = getRole() === 'p2' && !state.journal.some(e => e.id === 'mark_a');
    const card = cardFor(getRole());
    const p = [
      state.flags.lamproom_p0 ?? 0, state.flags.lamproom_p1 ?? 0,
      state.flags.lamproom_p2 ?? 0, state.flags.lamproom_p3 ?? 0,
    ];

    return `
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>${defs(SLUG)}</defs>
      ${backdrop(SLUG)}
      ${interior(SLUG, { window: { x: 110, y: 90, w: 1380, h: 380, shape: 'band' }, floorY: FLOOR, panes: 6 })}
      ${on ? beam(SLUG, 800, 300, isWest() ? 20 : 160) : ''}

      <g data-mount="floor">
        ${[LADDER.x + 14, LADDER.x + LADDER.w - 14].map(lx => `<rect x="${lx - 5}" y="${LADDER.y}" width="10" height="${LADDER.h}" fill="url(#sk_iron)"/>`).join('')}
        ${Array.from({ length: 12 }, (_, i) => `<rect x="${LADDER.x + 14}" y="${LADDER.y + 30 + i * 52}" width="${LADDER.w - 28}" height="7" fill="#3a414d"/>`).join('')}
        <rect x="${LADDER.x - 20}" y="${LADDER.y - 20}" width="${LADDER.w + 40}" height="24" fill="#0a0d12"/>
      </g>

      <g data-mount="floor">
        ${shadow(TANK.x + TANK.w / 2, FLOOR + 6, TANK.w * 0.6, 10)}
        <path d="M${TANK.x + TANK.w} ${FLOOR - 30} L760 ${FLOOR - 30}" stroke="#3a414d" stroke-width="10"/>
        <rect x="${TANK.x}" y="${TANK.y}" width="${TANK.w}" height="${TANK.h}" rx="12" fill="url(#sk_steel)" stroke="#0c0f13" stroke-width="4"/>
        <rect x="${TANK.x + 24}" y="${TANK.y + 34}" width="${TANK.w - 48}" height="34" rx="3" fill="url(#sk_brass)" stroke="#3a2a0c" stroke-width="1.5"/>
        <text x="${TANK.x + TANK.w / 2}" y="${TANK.y + 56}" text-anchor="middle" direction="rtl" font-size="13" fill="#2a1d05" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">נפט</text>
      </g>

      <g data-mount="floor">
        ${shadow(800, FLOOR + 22, 130, 14)}
        <rect x="700" y="${FLOOR - 10}" width="200" height="34" rx="5" fill="url(#sk_iron)" stroke="#0c0f13" stroke-width="3"/>
        <rect x="755" y="${LENS.y + LENS.h - 10}" width="90" height="${FLOOR - LENS.y - LENS.h + 4}" fill="url(#sk_iron)" stroke="#0c0f13" stroke-width="3"/>
        <path d="M${LENS.x} ${LENS.y + LENS.h} L${LENS.x + 10} ${LENS.y + 60} Q800 ${LENS.y - 30} ${LENS.x + LENS.w - 10} ${LENS.y + 60} L${LENS.x + LENS.w} ${LENS.y + LENS.h} Z" fill="url(#sk_brass)" stroke="#3a2a0c" stroke-width="3"/>
        <path d="M${LENS.x + 16} ${LENS.y + LENS.h - 8} L${LENS.x + 24} ${LENS.y + 70} Q800 ${LENS.y - 6} ${LENS.x + LENS.w - 24} ${LENS.y + 70} L${LENS.x + LENS.w - 16} ${LENS.y + LENS.h - 8} Z" fill="${on ? 'rgba(255,230,166,0.35)' : 'rgba(159,199,221,0.12)'}" data-fx="glass"/>
        ${[0, 1, 2, 3, 4].map(i => `<line x1="${LENS.x + 18}" y1="${LENS.y + 90 + i * 30}" x2="${LENS.x + LENS.w - 18}" y2="${LENS.y + 90 + i * 30}" stroke="#cfe4f0" stroke-opacity="0.35" stroke-width="2"/>`).join('')}
        ${on
          ? `<circle cx="800" cy="${LENS.y + 140}" r="40" fill="#ffe6a6" class="glow"/>
             <path class="torch-flame" d="M800 ${LENS.y + 100} q24 30 10 66 q-5 12 -10 12 q-5 0 -10 -12 q-14 -36 10 -66z" fill="#ffcf6a"/>`
          : `<circle cx="800" cy="${LENS.y + 140}" r="24" fill="#141c26" stroke="#3a4656" stroke-width="4"/>`}
      </g>
      ${panel({ ...DIALS, material: 'brass', mount: 'bolts', body: p.map((v, i) => {
        const cx = DIALS.x + 60 + i * 80, cy = DIALS.y + 74, ang = (v / 8) * 360;
        return `<text x="${cx}" y="${DIALS.y + 26}" text-anchor="middle" direction="rtl" font-size="12" fill="#2a1d05" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">לוח ${i + 1}</text>
          <circle cx="${cx}" cy="${cy}" r="32" fill="#141c26" stroke="#3a2a0c" stroke-width="3"/>
          <path d="M${cx} ${cy - 26} l-6 12 l12 0 z" fill="#e8c85a" transform="rotate(${ang} ${cx} ${cy})"/>
          <text x="${cx}" y="${cy + 7}" text-anchor="middle" font-size="17" fill="#e8c85a" font-family="Consolas, monospace">${PTS[v]}</text>`;
      }).join('') })}

      ${panel({ ...RULEPLATE, material: 'brass', mount: 'bolts', body: `
        <text x="${RULEPLATE.x + RULEPLATE.w / 2}" y="${RULEPLATE.y + 28}" text-anchor="middle" direction="rtl" font-size="14" fill="#2a1d05" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">מנורת ${towerName()} — אופן הכיוון</text>
        ${RULE[getRole()].map((line, i) => `<text x="${RULEPLATE.x + RULEPLATE.w / 2}" y="${RULEPLATE.y + 56 + i * 22}" text-anchor="middle" ${i === 2 ? '' : 'direction="rtl"'} font-size="${i === 2 ? 13 : 15}" fill="#2a1d05" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">${line}</text>`).join('')}` })}

      ${dock({ x: 0, y: 0, w: 360, h: 210 }, `
        <text x="180" y="34" text-anchor="middle" direction="rtl" font-size="17" fill="#4a3a22" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">${otherTowerName()} — שוניות</text>
        ${card.map((v, i) => `
          <g transform="translate(${54 + i * 84} 110)">
            <circle r="32" fill="#efe6cf" stroke="#6b5a3a" stroke-width="2.5"/>
            <text y="8" text-anchor="middle" font-size="22" fill="#26221a" font-family="Consolas, monospace">${PTS[v]}</text>
            <text y="56" text-anchor="middle" font-size="16" fill="#6b5a3a" font-family="Consolas, monospace">${i + 1}</text>
          </g>`).join('')}
        <text x="180" y="200" text-anchor="middle" direction="rtl" font-size="15" fill="#6b5a3a" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">הקריאי לוחות 1–4 לשותפך</text>`, { kind: 'notebook', title: 'ספר אותות' })}

      ${markHere ? `
      <g class="beckon">
        <circle cx="${MARK.x + 45}" cy="${MARK.y + 42}" r="20" fill="url(#sk_brass)" stroke="#c9a227" stroke-width="3"/>
        <text x="${MARK.x + 45}" y="${MARK.y + 48}" text-anchor="middle" font-size="16" fill="#2a1d05" font-family="Consolas, monospace" font-weight="bold">${bearingOf(1)}</text>
      </g>` : ''}

      ${towerTag()}
      ${rainOutside(SLUG)}
    </svg>`;
  },

  hotspots(state) {
    const spots = [];
    const on = lit(state);

    spots.push({
      id: 'card', ...DOCK, label: `כיווני השוניות של ${otherTowerName()}`,
      onInteract(game) {
        const card = cardFor(getRole());
        const html = `<div class="chartcard"><div class="chart-title">מנורת ${otherTowerName()} — השונית שעליה שומר כל לוח</div>
          <p>לוחות 1–4, לפי הסדר:</p>
          <p dir="ltr" style="font-size:24px;letter-spacing:4px;color:#fff6df;text-align:center;">${card.map(v => PTS[v]).join(' &nbsp; ')}</p></div>
          <div class="relay">אלו השוניות סביב מנורת <strong>השותף שלך</strong>. הקריאי לו את ארבעת הכיוונים לפי הסדר — הלוחית על המנורה שלו תגיד לו כיצד להסיט כל לוח הרחק מהשונית.</div>`;
        game.journal.add('note_lampcard', { title: `כיווני השוניות של ${otherTowerName()}`, category: 'note', html });
        game.dialog({ title: `שוניות ${otherTowerName()}`, html });
      },
    });

    spots.push({
      id: 'rule', ...RULEPLATE, label: `מנורת ${towerName()} — אופן הכיוון`,
      onInteract(game) {
        const html = `<div class="chartcard"><div class="chart-title">מנורת ${towerName()} — אופן הכיוון</div>
          <p style="text-align:center;color:#fff6df;">${RULE[getRole()].join(' ')}</p></div>
          <div class="relay">השוניות שסביב המנורה <strong>שלך</strong> רשומות בספר האותות של השותף שלך. בקשי ממנו את לוחות 1–4, וסובבי כל אחד לפי הכלל הזה.</div>`;
        game.journal.add('note_lamprule', { title: `כלל המנורה של ${towerName()}`, category: 'note', html });
        game.dialog({ title: 'אופן הכיוון', html });
      },
    });

    spots.push({
      id: 'reservoir', ...TANK, label: 'מכל הנפט',
      onInteract(game) { game.say('מלא, בלחץ תקין, ומוכן. המנורה תידלק ברגע שלוחות הפריזמה יתיישרו.'); },
    });

    spots.push({
      id: 'flame', ...LENS, label: on ? 'המנורה הדולקת' : 'המנורה הכבויה',
      onInteract(game) {
        if (on) game.say('מעטפת המנורה שואגת בזהב-לבן והלוחות לוכדים את האור ומשליכים אותו אל הים. אור אמיתי סוף סוף.');
        else game.say('מעטפת קרה, לוחות משוחררים. כווני את ארבעת הפריזמות לכיווניהן והמנורה תוצת.');
      },
    });

    if (getRole() === 'p2' && !state.journal.some(e => e.id === 'mark_a')) {
      spots.push({
        id: 'mark_a', ...MARK, label: 'לוחית כיוון מפליז',
        onInteract(game) {
          game.journal.add('mark_a', { title: 'המגדל המזרחי — מגש המנורה', category: 'sun', sun: { rays: 1, letter: 'A' } });
          game.say(`במגש שלרגלי כן המנורה: לוחית מצפן מפליז, מחטה מצביעה אל ${bearingOf(1)}, והאות A. נרשם ביומן.`);
          game.refreshScene();
        },
      });
    }

    if (!on) {
      spots.push({
        id: 'panels', ...DIALS, label: 'ארבע חוגות הלוחות',
        onInteract(game) { openPanels(game); },
      });
    } else {
      spots.push({
        id: 'up', ...LADDER, label: 'הסולם למעלה אל הגלריה',
        onInteract(game) {
          if (getRole() === 'p2' && !game.journal.has('mark_a')) {
            game.say('יש לוחית כיוון במגש שלרגלי הכן — קחי אותה לפני שאת מטפסת, מאיה.');
            return;
          }
          game.completeRoom({ delay: 600 });
        },
      });
    }

    return spots;
  },

  hintContext() { return getRole(); },
  hints() {
    return [
      { text: 'לוחית המנורה שלך אומרת כיצד לכוון כל לוח ביחס לשונית שעליה הוא שומר. השוניות שסביב המנורה שלך רשומות בספר האותות של השותף שלך — ושלהם בשלך.', cost: 60 },
      { text: isWest()
          ? 'בקשי מהשותף שלך את ארבעת כיווני השוניות שלך, לוחות 1–4. הלוחית שלך אומרת: כווני כל לוח לנקודה ההפוכה משוניתו (צפון↔דרום, מזרח↔מערב).'
          : 'בקשי מהשותף שלך את ארבעת כיווני השוניות שלך, לוחות 1–4. הלוחית שלך אומרת: סובבי כל לוח רבע סיבוב עם כיוון השעון משוניתו (צפון→מזרח, מזרח→דרום, דרום→מערב, מערב→צפון).', cost: 120 },
      { text: isWest() ? 'לוחות המערב: NE, SE, W, S.' : 'לוחות המזרח: E, S, NW, N.', cost: 240 },
    ];
  },
};

function openPanels(game) {
  const role = getRole();
  const target = TARGET[role];
  const p = [
    game.getFlag('lamproom_p0') ?? 0, game.getFlag('lamproom_p1') ?? 0,
    game.getFlag('lamproom_p2') ?? 0, game.getFlag('lamproom_p3') ?? 0,
  ];

  game.openPuzzle({
    id: 'lamproom_panels',
    title: 'יישור לוחות הפריזמה',
    render(body, api) {
      body.innerHTML = `
        <div class="puzzle-hero" style="background-image:url(art/pz-lamp.webp)"></div>
        <p class="puzzle-desc">סובבי כל לוח כדי להשליך את אורו נקי מהשונית שלו. לשותף שלך
        יש את ארבעת כיווני השוניות שלך; לוחית המנורה שלך מסבירה כיצד לכוון מכל אחד.</p>
        <div class="puzzle-row" id="lp-dials" dir="ltr"></div>
        <div class="puzzle-row"><button class="btn btn-primary" id="lp-try">הדליקי את המנורה</button></div>
        <div class="puzzle-feedback"></div>`;
      const row = body.querySelector('#lp-dials');
      p.forEach((v, i) => {
        const dial = document.createElement('div');
        dial.className = 'dial';
        dial.innerHTML = `
          <button class="dial-btn" data-d="1" aria-label="ימינה">&#8635;</button>
          <div class="dial-face">${PTS[v]}</div>
          <button class="dial-btn" data-d="-1" aria-label="שמאלה">&#8634;</button>
          <div class="lever-label">לוח ${i + 1}</div>`;
        const face = dial.querySelector('.dial-face');
        dial.querySelectorAll('.dial-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            p[i] = (p[i] + Number(btn.dataset.d) + 8) % 8;
            face.textContent = PTS[p[i]];
            face.classList.remove('tick'); void face.offsetWidth; face.classList.add('tick');
            game.playSfx('click');
            game.setFlag(`lamproom_p${i}`, p[i]);
          });
        });
        row.appendChild(dial);
      });
      body.querySelector('#lp-try').addEventListener('click', () => {
        if (p.every((v, i) => v === target[i])) {
          game.setFlag('lamproom_lit');
          game.playSfx('solve');
          api.solved({ message: 'ארבעת הלוחות ננעלים במקומם, המעטפת ניצתת, והאלומה מזנקת החוצה על פני המים השחורים.' });
          game.refreshScene();
        } else {
          api.fail('האלומה מתפזרת — אחד או יותר מהלוחות אינו מכוון. בדקי את כיווני השוניות עם השותף שלך, והחילי על כל אחד את הכלל שלך.');
        }
      });
    },
  });
}
