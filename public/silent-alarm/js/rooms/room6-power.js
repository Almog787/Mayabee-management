// סצנה 6 — חדר החשמל / המפסקים (תבנית 5 ידיות) + תפנית בעלילה.
// ידע מפוצל. השרטוט של הצד השני מציג את העומס על כל אחד מחמשת המעגלים שלך;
// השלט שלך מחזיק את הכלל: הפילי (DOWN) כל מעגל שצורך מעל 30 A, השאירי את השאר למעלה (UP).
//   עומסי היד: 22 35 48 9 30  -> UP DOWN DOWN UP UP
//   עומסי העין: 41 33 12 27 38 -> DOWN DOWN UP UP DOWN
// העין (P2) אוספת פין כספת e (מיקום 5, ספרה 1).

import { getRole, isHand, roleName, otherRoleName } from '../role.js';
import { dock, DOCK, panel } from '../../../shared/js/scenekit.js';
import { defs, backdrop, ambient, roleTag } from '../heistkit.js';

const SLUG = 'pow';
const LIMIT = 30;
const LOADS = { p1: [22, 35, 48, 9, 30], p2: [41, 33, 12, 27, 38] };
const MY_PATTERN = { p1: LOADS.p1.map(a => a <= LIMIT), p2: LOADS.p2.map(a => a <= LIMIT) };
function schematicFor(role) { return role === 'p1' ? LOADS.p2 : LOADS.p1; }
const fmt = (arr) => arr.map(a => `${a}A`).join(' · ');

function isCut(state) { return !!state.flags.power_cut; }

export default {
  id: 'power',
  solution: role => MY_PATTERN[role].map(o => (o ? 'UP' : 'DOWN')).join(' '),
  get title() { return `${roleName()} · חדר החשמל`; },
  get intro() {
    return isHand()
      ? 'חדר החשמל שמתחת לכספת. כבי כאן את טבעת האזעקה החיצונית ודלת הכספת במרחק מספר אחד בלבד. חמישה מפסקים, והתבנית עבור שלך מופיעה בשרטוט של השותף — כשם ששלו מופיעה בשלך, מאיה.'
      : 'לוח המפסקים חי על הקונסולה שלך. חמישה ממסרים מחזיקים את טבעת האזעקה של הכספת; כווני אותם נכון והטבעת תיפול. התבנית שלך נמצאת בשרטוט של היד; שלה נמצאת בשלך. הקריאו מצד לצד, מאיה.';
  },

  scene(state) {
    const cut = isCut(state);
    const pinHere = getRole() === 'p2' && !state.journal.some(e => e.id === 'pin_e');
    const sch = schematicFor(getRole());
    const v = [0, 1, 2, 3, 4].map(i => state.flags[`power_b${i}`] ? true : false);

    return `
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>${defs(SLUG)}</defs>
      ${backdrop(SLUG)}

      <!-- מחוון טבעת האזעקה -->
      <g>
        <circle cx="380" cy="330" r="60" fill="none" stroke="${cut ? '#3a4656' : '#ff3b57'}" stroke-width="8" ${cut ? '' : 'class="' + SLUG + '_lz"'}/>
        <text x="380" y="336" text-anchor="middle" direction="rtl" font-size="14" fill="${cut ? '#7f8a99' : '#ff8f8f'}" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">${cut ? 'טבעת מנותקת' : 'טבעת אזעקה'}</text>
        <text x="380" y="420" text-anchor="middle" direction="rtl" font-size="13" fill="#7f8a99" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">טבעת הכספת החיצונית</text>
      </g>

      <!-- חמשת המפסקים -->
      <g>
        ${v.map((up, i) => {
          const x = 620 + i * 120;
          return `<g>
            <rect x="${x - 22}" y="540" width="44" height="150" rx="10" fill="#0e141c" stroke="#2b3d48" stroke-width="3"/>
            <circle cx="${x}" cy="${up ? 570 : 660}" r="20" fill="${up ? '#8fe0a0' : '#5b6b7d'}" stroke="#0e1319" stroke-width="3"/>
            <text x="${x}" y="726" text-anchor="middle" font-size="13" fill="#9fb2c2" font-family="Consolas, monospace">${i + 1}</text>
            <text x="${x}" y="520" text-anchor="middle" direction="rtl" font-size="13" fill="${up ? '#8fe0a0' : '#7f8a99'}" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">${up ? 'מעלה' : 'מטה'}</text>
          </g>`;
        }).join('')}
      </g>

      <!-- השרטוט (עומסי המעגלים של הצד השני) -->
      ${dock({ x: 1090, y: 150, w: 430, h: 150 }, `
        <text x="1305" y="192" text-anchor="middle" direction="rtl" font-size="15" fill="${isHand() ? '#8aa0b4' : '#4f9c78'}" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">${otherRoleName()} — עומסי מעגלים</text>
        <text x="1305" y="244" text-anchor="middle" font-size="19" fill="${isHand() ? '#e8c85a' : '#eafff2'}" font-family="Consolas, monospace">${fmt(sch)}</text>
        <text x="1305" y="278" text-anchor="middle" direction="rtl" font-size="13" fill="#7f8a99" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">עומסים במעגלי 1–5 שלו · הקריאי לו</text>`, { kind: isHand() ? 'tablet' : 'radio', title: isHand() ? 'אוזנייה' : 'קונסולת המסחרית' })}

      <!-- שלט המפסקים שלך: הכלל -->
      ${panel({ x: 230, y: 470, w: 300, h: 110, material: 'iron', mount: 'bolts', rx: 6, body: `
        <text x="380" y="504" text-anchor="middle" direction="rtl" font-size="14" fill="#e8e2d4" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">שלט מפסקים</text>
        <text x="380" y="530" text-anchor="middle" direction="rtl" font-size="14" fill="#ffcf8a" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">הורידי כל מעגל שצורך</text>
        <text x="380" y="554" text-anchor="middle" direction="rtl" font-size="14" fill="#ffcf8a" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">מעל 30 אמפר</text>` })}

      ${cut ? `<text x="800" y="800" text-anchor="middle" direction="rtl" font-size="18" fill="#8fe0a0" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">טבעת האזעקה כבויה — הכספת במרחק מספר אחד</text>` : ''}

      ${pinHere ? `
      <g class="beckon">
        <rect x="1050" y="600" width="40" height="60" rx="6" fill="rgba(87,214,230,0.08)" stroke="#57d6e6" stroke-width="3"/>
        <text x="1070" y="638" text-anchor="middle" font-size="20" fill="#7cffb2" font-family="Consolas, monospace" font-weight="bold">5</text>
      </g>` : ''}

      ${roleTag()}
      ${ambient(SLUG)}
    </svg>`;
  },

  hotspots(state) {
    const spots = [];
    const cut = isCut(state);

    spots.push({
      id: 'schematic', ...DOCK, label: `שרטוט ${otherRoleName()}`,
      onInteract(game) {
        const sch = schematicFor(getRole());
        const html = `<div class="console-card"><div class="console-title">${otherRoleName()} — עומסי מעגלים</div>
          <p dir="ltr" style="font-size:18px;color:#eafff2;text-align:center;letter-spacing:2px;">${fmt(sch)}</p>
          <p style="text-align:center;color:#7f8a99;">המפסקים 1 ← 5 שלו</p></div>
          <div class="relay">אלה העומסים על מעגלי <strong>השותף</strong>, מאיה. השלט שלו קובע איזה מהם להפיל. הקריאי לו את החמישה לפי הסדר; בקשי ממנו את שלך.</div>`;
        game.journal.add('note_sch6', { title: `עומסי מעגלי ${otherRoleName()}`, category: 'note', html });
        game.dialog({ title: 'השרטוט', html });
      },
    });

    spots.push({
      id: 'ring', x: 320, y: 270, w: 120, h: 120, label: 'טבעת האזעקה',
      onInteract(game) { game.say(cut ? 'הטבעת החיצונית מתה. רק המנעול הפנימי של הכספת מפריד בינך לבין הציפור.' : 'טבעת אזעקה חיה סביב כל הכספת. נתקי אותה בעזרת המפסקים והדלת היא הבאה בתור.'); },
    });

    spots.push({
      id: 'placard', x: 230, y: 470, w: 300, h: 110, label: 'שלט המפסקים',
      onInteract(game) {
        const html = `<div class="console-card"><div class="console-title">שלט מפסקים</div>
          <p>הפילי (מטה) כל מעגל שצורך <strong>מעל 30 אמפר</strong>. השאירי את השאר למעלה.</p></div>
          <div class="relay">העומסים על חמשת המעגלים <strong>שלך</strong> נמצאים על מסך השותף.</div>`;
        game.journal.add('note_placard6', { title: 'שלט מפסקים — כלל 30 A', category: 'note', html });
        game.dialog({ title: 'השלט', html });
      },
    });

    if (!cut) {
      spots.push({
        id: 'breakers', x: 590, y: 500, w: 620, h: 240, label: 'חמשת המפסקים',
        onInteract(game) { openBreakers(game); },
      });
    } else {
      spots.push({
        id: 'down', x: 590, y: 500, w: 620, h: 240, label: 'הלאה אל הכספת',
        onInteract(game) {
          if (getRole() === 'p2' && !game.journal.has('pin_e')) { game.say('יש פין כספת בקובץ הקושחה — שלפי אותו לפני הכספת.'); return; }
          game.completeRoom({ delay: 600 });
        },
      });
    }

    if (getRole() === 'p2' && !state.journal.some(e => e.id === 'pin_e')) {
      spots.push({
        id: 'pin_e', x: 1040, y: 590, w: 70, h: 90, label: 'פין בקובץ הקושחה',
        onInteract(game) {
          game.journal.add('pin_e', { title: 'פלט קושחת המפסקים', category: 'sun', sun: { rays: 5, letter: '1' } });
          game.say('פלט הקושחה של לוח המפסקים פולט עוד סוד אחד: מיקום 5, ספרה 1 — פין הכספת השלישי שלך. היד מחזיקה בשלושת האחרים.');
          game.refreshScene();
        },
      });
    }

    return spots;
  },

  hintContext() { return getRole(); },
  hints() {
    return [
      { text: 'השלט שלך קובע אילו מעגלים לנתק; העומסים על המעגלים שלך מופיעים על מסך השותף. החליפו נתוני עומסים.', cost: 60 },
      { text: 'בקשי את חמשת העומסים שלך. כל מעגל שצורך יותר מ-30 אמפר עובר למטה; השאר נשארים למעלה — ו-30 בדיוק אינו מעל 30.', cost: 120 },
      { text: isHand() ? 'המפסקים שלך: UP, DOWN, DOWN, UP, UP (מעלה, מטה, מטה, מעלה, מעלה).' : 'המפסקים שלך: DOWN, DOWN, UP, UP, DOWN (מטה, מטה, מעלה, מעלה, מטה).', cost: 240 },
    ];
  },
};

function openBreakers(game) {
  const role = getRole();
  const target = MY_PATTERN[role];
  const v = [0, 1, 2, 3, 4].map(i => game.getFlag(`power_b${i}`) ? true : false);

  game.openPuzzle({
    id: 'power_breakers',
    title: 'כוונון המפסקים',
    render(body, api) {
      body.innerHTML = `
        <div class="puzzle-hero pz-breakers"></div>
        <p class="puzzle-desc">השלט שלך: <strong>הפילי (מטה / DOWN) כל מעגל שצורך מעל 30 אמפר</strong>; השאירי את השאר למעלה (UP).
        העומסים על החמישה שלך מופיעים במסך השותף. לחצי על מפסק כדי להפוך אותו.</p>
        <div class="puzzle-row" id="pow-levers" dir="ltr"></div>
        <div class="puzzle-row"><button class="btn btn-primary" id="pow-cut">ניתוק הטבעת</button></div>
        <div class="puzzle-feedback"></div>`;
      const row = body.querySelector('#pow-levers');
      const render = () => {
        row.innerHTML = '';
        v.forEach((up, i) => {
          const lever = document.createElement('div');
          lever.className = 'lever' + (up ? '' : ' down');
          lever.innerHTML = `
            <div class="lever-track"><div class="lever-knob"></div></div>
            <div class="lever-label">${i + 1}: ${up ? 'מעלה (UP)' : 'מטה (DOWN)'}</div>`;
          lever.addEventListener('click', () => {
            v[i] = !v[i];
            game.setFlag(`power_b${i}`, v[i]);
            game.playSfx('click');
            render();
          });
          row.appendChild(lever);
        });
      };
      render();
      body.querySelector('#pow-cut').addEventListener('click', () => {
        if (v.every((o, i) => o === target[i])) {
          game.setFlag('power_cut');
          game.playSfx('unlock');
          api.solved({ message: 'טבעת האזעקה כבה בחבטה שמורגשת בשיניים. ואז גאס כבר שם, על הלוח, אוזנו צמודה אליו, מספר מה מצא מאחוריו.' });
          game.refreshScene();
          revealTwist(game);
        } else {
          api.fail('הטבעת עדיין דולקת — מפסק אחד או יותר שגויים. בדקי שוב עם השותף.');
        }
      });
    },
  });
}

function revealTwist(game) {
  setTimeout(() => {
    const html = `<div class="dossier stamped"><div class="dossier-title">גאס — מאחורי הלוח</div>
      <p>"החוט הזה שם — העבה. הוא לא הולך לאזעקה. הוא יוצא <strong>החוצה</strong>,
      אל מי שמדבר לך באוזנייה. זה ממסר מלכודת. בשנייה שהכספת תיפתח, הם מתכוונים
      להפעיל אותו — להזעיק את כל השמירה כשאת בפנים, ולצאת מהדלת הראשית עם הציפור בזמן
      שהדלת ננעלת מאחורייך."</p></div>
      <div class="client-feed">את כמעט שם. כשהכספת נפתחת, הזיני את הקוד שנתתי לך. רק את הקוד הזה. תסמכי עליי.</div>
      <div class="relay">אל תסמכי עליו, מאיה. בכספת, התעלמי מהמספר של הלקוח. הזיני את קוד המאסטר שששת הפינים מאייתים — וגאס כבר כרסם את חוט המלכודת שלהם למוות.</div>`;
    game.journal.add('note_twist', { title: 'גאס — המלכודת', category: 'note', html });
    game.dialog({ title: 'המלכודת', html });
  }, 1200);
}
