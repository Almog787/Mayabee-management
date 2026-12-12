// סצנה 6 — חדר מנוע האלומה (ידע מפוצל: לחצי קו × כלל שסתומים).
// שני המגדלים חולקים צינור לחץ אחד, כך שהמשחזר של כל מגדל מציג את חמשת
// לחצי הקו של המנוע השני (בספר האותות של המגדל הזה, לקריאה הדדית).
// הלוחית של כל מנוע נותנת את הכלל איזה קווים לפתוח:
//   כלל מערב: פתחי את הקריאות הזוגיות.     קווי מערב 24 37 18 42 51 -> OPEN SHUT OPEN OPEN SHUT
//   כלל מזרח: פתחי קריאות מעל 30 ליברות.    קווי מזרח 22 46 38 15 33 -> SHUT OPEN OPEN SHUT OPEN
// מזרח (P2) מוצאת את סימן הכיוון R (הלוחית הדרומית).

import { getRole, isWest, towerName, otherTowerName } from '../role.js';
import { defs, backdrop, rainOutside, interior, bearingOf, towerTag } from '../scenekit.js';
import { dock, DOCK, panel, shadow } from '../../../shared/js/scenekit.js';

const SLUG = 'beam';
// תבנית השסתומים הנכונה של המגדל הזה (true = פתוח / OPEN)
const MY_PATTERN = { p1: [true, false, true, true, false], p2: [false, true, true, false, true] };
// חמשת לחצי הקו של כל מנוע (ליברות), כפי שמופיעים במשחזר של השותף
const PRESSURES = { p1: [24, 37, 18, 42, 51], p2: [22, 46, 38, 15, 33] };
const RULE = {
  p1: { test: n => n % 2 === 0, text: ['פתחי כל קו שהשעון שלו', 'מורה מספר זוגי של ליברות.', 'סגרי את האי-זוגיים.'] },
  p2: { test: n => n > 30, text: ['פתחי כל קו שהשעון שלו', 'מורה מעל 30 ליברות.', 'סגרי את השאר.'] },
};
// דף המשחזר בספר האותות של המגדל הזה מציג את לחצי המנוע השני
function repeaterFor(role) { return role === 'p1' ? PRESSURES.p2 : PRESSURES.p1; }

const FLOOR = 760;
const GOV = { cx: 390, cy: 300 };
const DRIVE = { x: 260, y: 360, w: 260, h: 400 };
const GAUGE = { cx: 640, cy: 330 };
const RULEPLATE = { x: 750, y: 300, w: 360, h: 140 };
const PIPE_Y = 640;
const VALVES = { x: 590, y: 520, w: 630, h: 200 };
const LADDER = { x: 1490, y: 236, w: 84, h: 580 };
const MARK = { x: 345, y: 480, w: 90, h: 90 };

function running(state) { return !!state.flags.beamengine_running; }

export default {
  id: 'beamengine',
  solution: role => MY_PATTERN[role].map(o => (o ? 'OPEN' : 'SHUT')).join(' '),
  get title() { return `${towerName()} · מנוע האלומה`; },
  get intro() {
    return 'מתחת לעששית, מנגנון השעון שמסובב את האלומה נדם — כל שסתומי הנפט סגורים. הלוחית של המנוע שלך אומרת אילו קווים לפתוח, אך שני המגדלים חולקים קו לחץ אחד: לחצי הקו שלך נקראים רק במשחזר של המגדל השני, ושלהם נקראים אצלך, מאיה.';
  },

  scene(state) {
    const on = running(state);
    const markHere = getRole() === 'p2' && !state.journal.some(e => e.id === 'mark_r');
    const rep = repeaterFor(getRole());
    const v = [0, 1, 2, 3, 4].map(i => state.flags[`beamengine_v${i}`] ? true : false);

    return `
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>${defs(SLUG)}
        <style>@keyframes ${SLUG}_spin{to{transform:rotate(360deg)}} .${SLUG}_gov{transform-origin:${GOV.cx}px ${GOV.cy}px;animation:${SLUG}_spin 3.2s linear infinite;}</style>
      </defs>
      ${backdrop(SLUG)}
      ${interior(SLUG, { window: { x: 1150, y: 260, w: 230, h: 230, shape: 'round' }, floorY: FLOOR })}

      <!-- מנגנון השעון על הרצפה עם הווסת מעליו -->
      <g data-mount="floor">
        ${shadow(DRIVE.x + DRIVE.w / 2, FLOOR + 30, DRIVE.w * 0.6, 12)}
        <rect x="${DRIVE.x}" y="${DRIVE.y}" width="${DRIVE.w}" height="${FLOOR + 24 - DRIVE.y}" rx="8" fill="url(#sk_iron)" stroke="#0c0f13" stroke-width="4"/>
        ${[0, 1, 2].map(i => `<circle cx="${DRIVE.x + 70 + i * 60}" cy="${DRIVE.y + 230}" r="${22 + (i % 2) * 8}" fill="none" stroke="#5d6270" stroke-width="5"/>`).join('')}
        <rect x="${GOV.cx - 8}" y="${GOV.cy}" width="16" height="${DRIVE.y - GOV.cy}" fill="#5d6270"/>
        <circle cx="${GOV.cx}" cy="${GOV.cy}" r="20" fill="#2b3547" stroke="#c9a227" stroke-width="4"/>
        <g class="${on ? SLUG + '_gov' : ''}">
          <line x1="${GOV.cx}" y1="${GOV.cy}" x2="${GOV.cx - 90}" y2="${GOV.cy - 80}" stroke="#8a7f6a" stroke-width="6"/>
          <line x1="${GOV.cx}" y1="${GOV.cy}" x2="${GOV.cx + 90}" y2="${GOV.cy - 80}" stroke="#8a7f6a" stroke-width="6"/>
          <circle cx="${GOV.cx - 90}" cy="${GOV.cy - 80}" r="18" fill="#3a4656"/>
          <circle cx="${GOV.cx + 90}" cy="${GOV.cy - 80}" r="18" fill="#3a4656"/>
        </g>
        <text x="${GOV.cx}" y="${DRIVE.y + 40}" text-anchor="middle" direction="rtl" font-size="14" fill="#9fc7dd" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">ווסת</text>
      </g>

      <!-- מד הלחץ על הצינור -->
      <g data-mount="pipe">
        <rect x="${GAUGE.cx - 7}" y="${GAUGE.cy + 50}" width="14" height="${PIPE_Y - GAUGE.cy - 50}" fill="url(#sk_steel)"/>
        <circle cx="${GAUGE.cx}" cy="${GAUGE.cy}" r="56" fill="#0e2032" stroke="#9fc7dd" stroke-width="5"/>
        <line x1="${GAUGE.cx}" y1="${GAUGE.cy}" x2="${on ? GAUGE.cx + 42 : GAUGE.cx - 32}" y2="${on ? GAUGE.cy - 30 : GAUGE.cy - 18}" stroke="#e8c85a" stroke-width="4"/>
        <text x="${GAUGE.cx}" y="${GAUGE.cy + 34}" text-anchor="middle" direction="rtl" font-size="12" fill="#9fc7dd" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">ראשי</text>
      </g>

      <!-- כלל השסתומים של המנוע הזה -->
      ${panel({ ...RULEPLATE, material: 'brass', mount: 'bolts', body: `
        <text x="${RULEPLATE.x + RULEPLATE.w / 2}" y="${RULEPLATE.y + 30}" text-anchor="middle" direction="rtl" font-size="14" fill="#2a1d05" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">מנוע ${towerName()} — כלל שסתומים</text>
        ${RULE[getRole()].text.map((line, i) => `<text x="${RULEPLATE.x + RULEPLATE.w / 2}" y="${RULEPLATE.y + 62 + i * 24}" text-anchor="middle" direction="rtl" font-size="16" fill="#2a1d05" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">${line}</text>`).join('')}` })}

      <!-- חמשת השסתומים על הצינור -->
      <g data-mount="floor">
        ${[VALVES.x + 20, VALVES.x + VALVES.w - 20].map(lx => `<rect x="${lx - 9}" y="${PIPE_Y}" width="18" height="${FLOOR + 20 - PIPE_Y}" fill="url(#sk_iron)"/>${shadow(lx, FLOOR + 22, 40, 6)}`).join('')}
        <rect x="${VALVES.x}" y="${PIPE_Y - 14}" width="${VALVES.w}" height="28" rx="12" fill="url(#sk_steel)" stroke="#0c0f13" stroke-width="3"/>
        ${v.map((open, i) => {
          const x = 640 + i * 130;
          return `
          <rect x="${x - 20}" y="${PIPE_Y - 30}" width="40" height="60" rx="8" fill="#1c2431" stroke="#3a4656" stroke-width="3"/>
          <line x1="${x}" y1="${PIPE_Y - 20}" x2="${open ? x : x + 52}" y2="${open ? PIPE_Y - 84 : PIPE_Y - 20}" stroke="${open ? '#8fe0a0' : '#5b6b7d'}" stroke-width="9" stroke-linecap="round"/>
          <circle cx="${x}" cy="${PIPE_Y - 20}" r="9" fill="#141c26"/>
          <text x="${x}" y="${PIPE_Y + 56}" text-anchor="middle" font-size="14" fill="#9fc7dd" font-family="Consolas, monospace">${i + 1}</text>
          <text x="${x}" y="${PIPE_Y - 96}" text-anchor="middle" direction="rtl" font-size="13" fill="${open ? '#8fe0a0' : '#7f8a99'}" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">${open ? 'פתוח' : 'סגור'}</text>`;
        }).join('')}
      </g>

      <!-- הסולם למעלה לכיפה -->
      <g data-mount="floor">
        ${[LADDER.x + 12, LADDER.x + LADDER.w - 12].map(lx => `<rect x="${lx - 5}" y="${LADDER.y}" width="10" height="${LADDER.h}" fill="url(#sk_iron)"/>`).join('')}
        ${Array.from({ length: 11 }, (_, i) => `<rect x="${LADDER.x + 12}" y="${LADDER.y + 30 + i * 52}" width="${LADDER.w - 24}" height="7" fill="#3a414d"/>`).join('')}
        <rect x="${LADDER.x - 16}" y="0" width="${LADDER.w + 32}" height="${LADDER.y + 4}" fill="#0a0d12"/>
      </g>

      <!-- לחצי הקו של המנוע השני, כפי שהועתקו מהמשחזר -->
      ${dock({ x: 0, y: 0, w: 380, h: 200 }, `
        <text x="190" y="34" text-anchor="middle" direction="rtl" font-size="17" fill="#4a3a22" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">${otherTowerName()} — לחצי קו</text>
        ${rep.map((n, i) => `
          <g transform="translate(${46 + i * 72} 104)">
            <circle r="30" fill="#efe6cf" stroke="#6b5a3a" stroke-width="2.5"/>
            <text y="8" text-anchor="middle" font-size="22" fill="#26221a" font-family="Consolas, monospace">${n}</text>
            <text y="54" text-anchor="middle" font-size="16" fill="#6b5a3a" font-family="Consolas, monospace">${i + 1}</text>
          </g>`).join('')}
        <text x="190" y="190" text-anchor="middle" direction="rtl" font-size="15" fill="#6b5a3a" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">ליברות · הקריאי קווים 1–5 לשותף</text>`, { kind: 'notebook', title: 'ספר האותות' })}

      ${on ? `<text x="905" y="820" text-anchor="middle" direction="rtl" font-size="18" fill="#8fe0a0" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">האלומה נעה — האור חי</text>` : ''}

      ${markHere ? `
      <g class="beckon">
        <circle cx="${MARK.x + 45}" cy="${MARK.y + 45}" r="20" fill="url(#sk_brass)" stroke="#c9a227" stroke-width="3"/>
        <text x="${MARK.x + 45}" y="${MARK.y + 51}" text-anchor="middle" font-size="16" fill="#2a1d05" font-family="Consolas, monospace" font-weight="bold">${bearingOf(5)}</text>
      </g>` : ''}

      ${towerTag()}
      ${rainOutside(SLUG)}
    </svg>`;
  },

  hotspots(state) {
    const spots = [];
    const on = running(state);

    spots.push({
      id: 'repeater', ...DOCK, label: `לחצי הקו של ${otherTowerName()}`,
      onInteract(game) {
        const rep = repeaterFor(getRole());
        const html = `<div class="chartcard"><div class="chart-title">מנוע ${otherTowerName()} — לחצי קו</div>
          <p dir="ltr" style="font-size:22px;color:#fff6df;text-align:center;letter-spacing:3px;">${rep.join(' · ')}</p>
          <p style="text-align:center;color:#7f8a99;">קווים 1 ← 5, בליברות</p></div>
          <div class="relay">הצינור המשותף מאפשר למשחזר שלך לקרוא את המנוע של <strong>השותף</strong>, מאיה. הקריאי לו את חמשת הלחצים לפי הסדר — הלוחית במנוע שלו קובעת אילו קווים לפתוח.</div>`;
        game.journal.add('note_schematic', { title: `לחצי קו · ${otherTowerName()}`, category: 'note', html });
        game.dialog({ title: 'המשחזר', html });
      },
    });

    spots.push({
      id: 'rule', ...RULEPLATE, label: `מנוע ${towerName()} — כלל שסתומים`,
      onInteract(game) {
        const html = `<div class="chartcard"><div class="chart-title">מנוע ${towerName()} — כלל שסתומים</div>
          <p style="text-align:center;color:#fff6df;">${RULE[getRole()].text.join(' ')}</p></div>
          <div class="relay">לחצי הקו שלך נקראים רק במשחזר של השותף. בקשי ממנו את קווים 1–5, ואז פתחי או סגרי כל שסתום לפי הכלל הזה.</div>`;
        game.journal.add('note_valverule', { title: `כלל שסתומים · ${towerName()}`, category: 'note', html });
        game.dialog({ title: 'כלל השסתומים', html });
      },
    });

    spots.push({
      id: 'governor', x: GOV.cx - 110, y: GOV.cy - 100, w: 220, h: 160, label: 'הווסת',
      onInteract(game) { game.say(on ? 'המשקולות מתעופפות החוצה והאלומה חורשת את החושך ביציבות.' : 'הווסת תלוי דומם, מאיה. פתחי את השסתומים הנכונים והלחץ יסובב אותו.'); },
    });

    if (getRole() === 'p2' && !state.journal.some(e => e.id === 'mark_r')) {
      spots.push({
        id: 'mark_r', ...MARK, label: 'סימן כיוון מפליז',
        onInteract(game) {
          game.journal.add('mark_r', { title: 'מגדל מזרח — בית הווסת', category: 'sun', sun: { rays: 5, letter: 'R' } });
          game.say(`מוברגת לבית ההנעה שמתחת לווסת: לוחית מצפן מפליז, המחט שלה מצביעה ${bearingOf(5)}, והאות R. נרשם ביומן.`);
          game.refreshScene();
        },
      });
    }

    if (!on) {
      spots.push({
        id: 'valves', ...VALVES, label: 'חמשת השסתומים',
        onInteract(game) { openValves(game); },
      });
    } else {
      spots.push({
        id: 'up', ...LADDER, label: 'הסולם למעלה אל הכיפה',
        onInteract(game) {
          if (getRole() === 'p2' && !game.journal.has('mark_r')) { game.say('יש סימן כיוון על בית הווסת — קחי אותו לפני שאת מטפסת.'); return; }
          game.completeRoom({ delay: 600 });
        },
      });
    }

    return spots;
  },

  hintContext() { return getRole(); },
  hints() {
    return [
      { text: 'לוחית המנוע שלך אומרת אילו קווים להפעיל — אך הלחצים שלך מופיעים רק אצל השותף, ושלו אצלך.', cost: 60 },
      { text: isWest()
          ? 'בקשי מהשותף את חמשת לחצי הקו שלך לפי הסדר. הכלל שלך: השאירי את הזוגיים מעלה ואת האי-זוגיים מטה.'
          : 'בקשי מהשותף את חמשת לחצי הקו שלך לפי הסדר. הכלל שלך: השאירי מעל 30 ליברות מעלה ואת השאר מטה.', cost: 120 },
      { text: isWest() ? 'שסתומי מערב: OPEN, SHUT, OPEN, OPEN, SHUT (פתוח, סגור, פתוח, פתוח, סגור).' : 'שסתומי מזרח: SHUT, OPEN, OPEN, SHUT, OPEN (סגור, פתוח, פתוח, סגור, פתוח).', cost: 240 },
    ];
  },
};

function openValves(game) {
  const role = getRole();
  const target = MY_PATTERN[role];
  const v = [0, 1, 2, 3, 4].map(i => game.getFlag(`beamengine_v${i}`) ? true : false);

  game.openPuzzle({
    id: 'beamengine_valves',
    title: 'כוונון שסתומי הלחץ',
    render(body, api) {
      body.innerHTML = `
        <div class="puzzle-hero" style="background-image:url(art/pz-valves.webp)"></div>
        <p class="puzzle-desc">פתחי או סגרי כל אחד מחמשת השסתומים לפי לוחית הכלל של המנוע שלך,
        באמצעות לחצי הקו שהשותף מקריא לך מהמשחזר שלו. לחצי על שסתום כדי להפוך אותו.</p>
        <div class="puzzle-row" id="be-valves" dir="ltr"></div>
        <div class="puzzle-row"><button class="btn btn-primary" id="be-run">שילוב ההנעה</button></div>
        <div class="puzzle-feedback"></div>`;
      const row = body.querySelector('#be-valves');
      const render = () => {
        row.innerHTML = '';
        v.forEach((open, i) => {
          const lever = document.createElement('div');
          lever.className = 'lever' + (open ? '' : ' down');
          lever.innerHTML = `
            <div class="lever-track"><div class="lever-knob"></div></div>
            <div class="lever-label">${i + 1}: ${open ? 'פתוח (OPEN)' : 'סגור (SHUT)'}</div>`;
          lever.addEventListener('click', () => {
            v[i] = !v[i];
            game.setFlag(`beamengine_v${i}`, v[i]);
            game.playSfx('click');
            render();
          });
          row.appendChild(lever);
        });
      };
      render();
      body.querySelector('#be-run').addEventListener('click', () => {
        if (v.every((o, i) => o === target[i])) {
          game.setFlag('beamengine_running');
          game.playSfx('unlock');
          api.solved({ message: 'הלחץ גואה, הווסת מסתובב והאלומה הגדולה מתחילה לשוט. האור שלך חי, מאיה.' });
          game.refreshScene();
        } else {
          api.fail('ההנעה משתעלת ונעצרת — אחד או יותר מהשסתומים שגויים. בדקי שוב את הלחצים מול השותף ואת כלל הלוחית.');
        }
      });
    },
  });
}
