// סצנה 2 — חדר המצלמות / מטריצת השידור (כיוונון ארבע דרכים).
// ידע מפוצל. כל צד מכוון ארבעה רכיבים. המסך השני מציג לאן שלך מכוונים כעת ברישום;
// המסך שלך מחזיק את כלל הצוות — סיבוב רבע-מעגל עם השעון מהרישום (N->E, NE->SE...).
//   מצלמות היד:   רשומות NE, S, W, NW (בפיד העין) -> SE, W, N, NE = [3,6,0,1]
//   ערוצי העין:   מחווטים S, E, N, SE  (בכרטיס היד) -> W,  S, E, SW = [6,4,2,5]
// העין (P2) אוספת פין כספת a (מיקום 1, ספרה 7).

import { getRole, isHand, roleName } from '../role.js';
import { dock, DOCK, panel } from '../../../shared/js/scenekit.js';
import { defs, backdrop, ambient, roleTag } from '../heistkit.js';

const SLUG = 'cam';
const PTS = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
const MY_TARGET = { p1: [3, 6, 0, 1], p2: [6, 4, 2, 5] };
const LOGGED = { p1: MY_TARGET.p1.map(v => (v + 6) % 8), p2: MY_TARGET.p2.map(v => (v + 6) % 8) };
function cardFor(role) { return role === 'p1' ? LOGGED.p2 : LOGGED.p1; }
const RULE = 'סיבוב רבע-מעגל עם כיוון השעון מהמצב הרשום: N←E, NE←SE, E←S, SE←SW, S←W, SW←NW, W←N, NW←NE';
const fmt = (arr) => arr.map(i => PTS[i]).join(' · ');

function isAimed(state) { return !!state.flags.cameras_aimed; }

export default {
  id: 'cameras',
  solution: role => MY_TARGET[role].map(v => PTS[v]),
  get title() { return `${roleName()} · חדר המצלמות`; },
  get intro() {
    return isHand()
      ? 'חדר המצלמות של השומרים. ארבע מצלמות גלריה סורקות את המסלול שתצטרכי לצעוד בו — את חייבת להפנות כל אחת לפינה המתה שלה. ארבעת הכיוונים לא כתובים כאן; הם נמצאים במטריצה של השותף. הקריאי לו את כרטיס החיבורים שלך; כווני מה שהוא מקריא לך, מאיה.'
      : 'שמונה שידורים באוויר, ארבעה מהם חסרי תועלת עד שתנתבי את הערוצים נכון — וארבעת הכיוונים לערוצים שלך אינם על הקונסולה שלך. הם על כרטיס חיבורים שרק היד יכולה לקרוא, מודבק בחדר המצלמות. החליפו כיוונים, ארבעה תמורת ארבעה, מאיה.';
  },

  scene(state) {
    const done = isAimed(state);
    const pinHere = getRole() === 'p2' && !state.journal.some(e => e.id === 'pin_a');
    const relay = cardFor(getRole());
    const cur = [0, 1, 2, 3].map(i => state.flags[`cameras_a${i}`] ?? 0);

    return `
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>${defs(SLUG)}</defs>
      ${backdrop(SLUG)}

      <!-- ארבעת מחווני הכיוון -->
      <g>
        ${cur.map((p, i) => {
          const x = 560 + i * 180, y = 640;
          const a = (p / 8) * Math.PI * 2 - Math.PI / 2;
          const ex = x + Math.cos(a) * 34, ey = y + Math.sin(a) * 34;
          const col = isHand() ? '#ff3b57' : '#7cffb2';
          return `<g>
            <circle cx="${x}" cy="${y}" r="42" fill="#0b141c" stroke="${col}" stroke-width="3"/>
            <line x1="${x}" y1="${y}" x2="${ex.toFixed(0)}" y2="${ey.toFixed(0)}" stroke="${col}" stroke-width="4" stroke-linecap="round"/>
            <circle cx="${x}" cy="${y}" r="5" fill="${col}"/>
            <text x="${x}" y="${y + 74}" text-anchor="middle" direction="rtl" font-size="15" fill="#9fb2c2" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">${isHand() ? 'מצלמה' : 'ערוץ'} ${i + 1}</text>
            <text x="${x}" y="${y - 56}" text-anchor="middle" font-size="15" fill="${col}" font-family="Consolas, monospace">${PTS[p]}</text>
          </g>`;
        }).join('')}
      </g>

      <!-- כרטיס התמסורת (ארבעת כיווני הצד השני) -->
      ${dock({ x: 1100, y: 150, w: 420, h: 150 }, `
        <text x="1310" y="192" text-anchor="middle" direction="rtl" font-size="15" fill="${isHand() ? '#8aa0b4' : '#4f9c78'}" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">${isHand() ? 'כרטיס חיבורים — ערוצים כפי שמחווטים' : 'שידור — מצלמות רשומות ב-:20'}</text>
        <text x="1310" y="244" text-anchor="middle" font-size="24" fill="${isHand() ? '#e8c85a' : '#eafff2'}" font-family="Consolas, monospace">${fmt(relay)}</text>
        <text x="1310" y="278" text-anchor="middle" direction="rtl" font-size="13" fill="#7f8a99" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">לאן ששלו פונים כעת · הקריאי לשותף</text>`, { kind: isHand() ? 'tablet' : 'radio', title: isHand() ? 'אוזנייה' : 'קונסולת המסחרית' })}

      <!-- פתק תוכנית הצוות: הכלל לארבע שלך -->
      ${panel({ x: 150, y: 330, w: 300, h: 130, material: 'paper', mount: 'pinned', tilt: -2, body: `
        <g font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif" fill="#26221a" text-anchor="middle" direction="rtl" transform="rotate(-2 300 395)">
          <text x="300" y="362" font-size="14" font-weight="bold">${isHand() ? 'תוכנית — סנוור המצלמות' : 'תוכנית — ניתוב השידור'}</text>
          <text x="300" y="388" font-size="13">סובבי כל אחת רבע-מעגל</text>
          <text x="300" y="408" font-size="13">עם כיוון השעון מהמקום שבו</text>
          <text x="300" y="428" font-size="13">השותף מדווח ש${isHand() ? 'היא רשומה.' : 'הוא מחווט.'}</text>
        </g>` })}

      ${done ? `<text x="800" y="820" text-anchor="middle" direction="rtl" font-size="18" fill="#8fe0a0" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">${isHand() ? 'כל פינה מכוסה — המסלול חשוך' : 'כל ארבעת הערוצים מנותבים — השידור שלם'}</text>` : ''}

      ${pinHere ? `
      <g class="beckon">
        <rect x="1050" y="620" width="40" height="60" rx="6" fill="rgba(87,214,230,0.08)" stroke="#57d6e6" stroke-width="3"/>
        <text x="1070" y="658" text-anchor="middle" font-size="20" fill="#7cffb2" font-family="Consolas, monospace" font-weight="bold">1</text>
      </g>` : ''}

      ${roleTag()}
      ${ambient(SLUG)}
    </svg>`;
  },

  hotspots(state) {
    const spots = [];
    const done = isAimed(state);

    spots.push({
      id: 'plan', x: 150, y: 330, w: 300, h: 130, label: 'פתק תוכנית הצוות',
      onInteract(game) {
        const html = `<div class="dossier"><div class="dossier-title">${isHand() ? 'תוכנית — סנוור מצלמות הגלריה' : 'תוכנית — ניתוב השידור'}</div>
          <p>סובבי כל אחת מארבע היחידות שלך <span dir="ltr">N→E, NE→SE, E→S, SE→SW, S→W, SW→NW, W→N, NW→NE</span> (רבע סיבוב עם כיוון השעון מהמקום שבו היא רשומה).</p>
          <p style="opacity:0.8">לאן הן מכוונות כעת מופיע על מסך השותף, לא אצלך.</p></div>`;
        game.journal.add('note_plan2', { title: 'תוכנית צוות — רבע סיבוב', category: 'note', html });
        game.dialog({ title: 'פתק התוכנית שלך', html });
      },
    });

    spots.push({
      id: 'card', ...DOCK, label: isHand() ? 'כרטיס חיבורי השידור' : 'כרטיס כיווני המצלמות',
      onInteract(game) {
        const relay = cardFor(getRole());
        const html = `<div class="console-card"><div class="console-title">${isHand() ? 'ערוצי שידור — כרטיס חיבורים' : 'מצלמות גלריה — כרטיס כיוונים'}</div>
          <p dir="ltr" style="font-size:22px;color:#eafff2;text-align:center;letter-spacing:2px;">${fmt(relay)}</p>
          <p style="text-align:center;color:#7f8a99;">ערוץ/מצלמה 1 ← 4</p></div>
          <div class="relay">לכאן פונות ארבע היחידות של <strong>השותף כעת</strong> — לא לשם הן צריכות להגיע. פתק התוכנית שלו הופך את אלה לתשובה. הקריאי אותם לפי הסדר.</div>`;
        game.journal.add('note_card2', { title: isHand() ? 'כרטיס חיבורי שידור' : 'כרטיס כיווני מצלמות', category: 'note', html });
        game.dialog({ title: isHand() ? 'כרטיס החיבורים' : 'כרטיס הכיוונים', html });
      },
    });

    if (getRole() === 'p2') {
      spots.push({
        id: 'client2', x: 340, y: 150, w: 300, h: 120, label: 'ערוץ הלקוח',
        onInteract(game) {
          const html = `<div class="client-feed">סבב שומרים ב-:20 וב-:40. התעלמי מכל דבר אחר שתראי בשידורים האלה. הישארי על הזמנים שלי.</div>
            <div class="dossier"><div class="dossier-title">ההערה שלך</div><p>איך הלקוח יודע את לוח הסבבים על הדקה? ומה יש לראות שם שהוא רוצה ש<em>נתעלם</em> ממנו?</p></div>`;
          game.journal.add('note_client2', { title: 'לקוח — סבבי שומרים', category: 'note', html });
          game.dialog({ title: 'הלקוח מאותת', html });
        },
      });
    } else {
      spots.push({
        id: 'monitors', x: 340, y: 150, w: 300, h: 120, label: 'קיר המסכים',
        onInteract(game) { game.say(done ? 'כל פינה במסלול יושבת עכשיו בנקודה מתה של מצלמה. תוכלי ללכת בלי שיראו אותך, מאיה.' : 'המסכים מציגים את המסלול שלך עצמך — ואת השטחים המתים שאת צריכה להתחבא בהם. כווני את המצלמות והמעבר יחשיך.'); },
      });
    }

    if (!done) {
      spots.push({
        id: 'dials', x: 500, y: 560, w: 720, h: 220, label: isHand() ? 'ארבע חוגות המצלמות' : 'ארבע חוגות הערוצים',
        onInteract(game) { openDials(game); },
      });
    } else {
      spots.push({
        id: 'on', x: 500, y: 560, w: 720, h: 220, label: isHand() ? 'הלאה אל הגלריה' : 'השידור השלם',
        onInteract(game) {
          if (getRole() === 'p2' && !game.journal.has('pin_a')) { game.say('יש פין כספת בנתוני ה-DVR — שלפי אותו לפני שתמשיכי.'); return; }
          game.completeRoom({ delay: 600 });
        },
      });
    }

    if (getRole() === 'p2' && !state.journal.some(e => e.id === 'pin_a')) {
      spots.push({
        id: 'pin_a', x: 1040, y: 610, w: 70, h: 90, label: 'פין בנתוני ה-DVR',
        onInteract(game) {
          game.journal.add('pin_a', { title: 'שוחזר מתוך ה-DVR', category: 'sun', sun: { rays: 1, letter: '7' } });
          game.say('קבור בנתונים המשוחזרים של ה-DVR, שריד מקושחת הכספת: מיקום 1, ספרה 7. פין כספת. נרשם — את מחזיקה במיקומים האי-זוגיים, היד בזוגיים.');
          game.refreshScene();
        },
      });
    }

    return spots;
  },

  hintContext() { return getRole(); },
  hints() {
    return [
      { text: 'מסך השותף מציג לאן הארבע שלך פונות כרגע; פתק התוכנית שלך אומר כמה לסובב אותן משם. את צריכה את שני החצאים.', cost: 60 },
      { text: 'בקשי את ארבעת הכיוונים הרשומים שלך, ואז סובבי כל אחד רבע-מעגל עם השעון: N←E, NE←SE, E←S, SE←SW, S←W, SW←NW, W←N, NW←NE.', cost: 120 },
      { text: isHand() ? 'המצלמות שלך: SE, W, N, NE.' : 'הערוצים שלך: W, S, E, SW.', cost: 240 },
    ];
  },
};

function openDials(game) {
  const role = getRole();
  const target = MY_TARGET[role];
  const cur = [0, 1, 2, 3].map(i => game.getFlag(`cameras_a${i}`) ?? 0);

  game.openPuzzle({
    id: 'cameras_dials',
    title: isHand() ? 'כיוון מצלמות הגלריה' : 'ניתוב ערוצי השידור',
    render(body, api) {
      body.innerHTML = `
        <div class="puzzle-hero pz-cameras"></div>
        <p class="puzzle-desc">השותף יכול לקרוא לך לאן הארבע שלך פונות <em>כעת</em>. התוכנית שלך:
        סובבי כל אחת ${RULE}. הזיני את התוצאות, 1 עד 4.</p>
        <div class="puzzle-row" id="cam-dials" dir="ltr"></div>
        <div class="puzzle-row"><button class="btn btn-primary" id="cam-go">${isHand() ? 'נעילת הכיוון' : 'אישור הניתוב'}</button></div>
        <div class="puzzle-feedback"></div>`;
      const row = body.querySelector('#cam-dials');
      cur.forEach((v, i) => {
        const dial = document.createElement('div');
        dial.className = 'dial';
        dial.innerHTML = `
          <button class="dial-btn" data-d="1" aria-label="עם השעון">&#9654;</button>
          <div class="dial-face" style="min-width:52px;">${PTS[v]}</div>
          <button class="dial-btn" data-d="-1" aria-label="נגד השעון">&#9664;</button>
          <div class="lever-label">${isHand() ? 'מצלמה' : 'ערוץ'} ${i + 1}</div>`;
        const face = dial.querySelector('.dial-face');
        dial.querySelectorAll('.dial-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            cur[i] = (cur[i] + Number(btn.dataset.d) + 8) % 8;
            face.textContent = PTS[cur[i]];
            face.classList.remove('tick'); void face.offsetWidth; face.classList.add('tick');
            game.playSfx('click');
            game.setFlag(`cameras_a${i}`, cur[i]);
          });
        });
        row.appendChild(dial);
      });
      body.querySelector('#cam-go').addEventListener('click', () => {
        if (cur.every((v, i) => v === target[i])) {
          game.setFlag('cameras_aimed');
          game.playSfx('unlock');
          api.solved({ message: isHand()
            ? 'ארבע מצלמות מסתובבות אל פינותיהן והמסלול ביניהן צונח אל החשיכה. תוכלי לצעוד בו עכשיו, מאיה.'
            : 'ארבעת הערוצים ננעלים במקומם והשידור מתאחה לשלם — בלי פער, בלי זווית מתה. היד מכוסה.' });
          game.refreshScene();
        } else {
          api.fail('עדיין לא מדויק — כיוון אחד או יותר שגויים. בדקי שוב עם השותף.');
        }
      });
    },
  });
}
