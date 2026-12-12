// סצנה 6 — טלגרף המנוע (מנגנון מצומד).
// הצוללת: ארבעה מחוגים המונעים על ידי שלוש ידיות מצומדות (A מזיזה 1 ו-2, B מזיזה 2 ו-3,
// C מזיזה 3 ו-4). השווי ליעד שבשרטוט של התומך -> משיכה אחת ב-A, B, C.
// התומך: כווני את הכננת לעומס המופיע במסך הצוללת (12).
// התומך אוסף סימן עומק D (20 פאתום).

import { getRole, isDiver, isTender } from '../role.js';
import { defs, backdrop, ambient, roleTag, relayPlaque, markBeckon, lockPanel, comboLock, loreSpot, ART, DOCK, loreArt } from '../divekit.js';

const SLUG = 'telegraph';
const TG_TARGET = [1, 2, 2, 1];
const WINCH = '12';
const relayFor = () => (isDiver() ? WINCH : TG_TARGET.join('·'));
const relayLabel = () => (isDiver() ? 'עומס כננת · למעלה' : 'יעד טלגרף · למטה');
const hasMark = (state) => state.journal.some(e => e.id === 'mark_d');

export default {
  id: 'telegraph',
  solution: role => (role === 'p1' ? TG_TARGET.join('-') : WINCH),
  get title() { return isDiver() ? 'טלגרף המנוע' : 'הכננת'; },
  get intro() {
    return isDiver()
      ? 'טלגרף פקודות המנוע עדיין מסתובב — אבל ארבעת המחוגים שלו משולבים בזוגות, כך שאף ידית אינה מזיזה רק מחוג אחד. הוליכי אותם להגדרה שבשרטוט של התומך; הידיות נאבקות בך כדרכם של דברים מצומדים, מאיה.'
      : 'כננת החילוץ תיתפס רק בנתון עומס אחד, והנתון הזה מופיע במחוון הצוללת שלמטה. כווני אותו, והקריאי לה בחזרה את יעד המחוגים מהשרטוט שלך, מאיה.';
  },

  scene(state) {
    const open = !!state.flags.telegraph_open;
    const closed = isDiver()
      ? `<text x="800" y="700" text-anchor="middle" direction="rtl" font-size="14" fill="#8fa3b8" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">טלגרף מנוע · ארבעה מחוגים מצומדים</text>
         ${[0, 1, 2, 3].map(i => `<circle cx="${700 + i * 66}" cy="748" r="26" fill="#101a26" stroke="#ffcf6a" stroke-width="3"/>`).join('')}`
      : `<text x="800" y="700" text-anchor="middle" direction="rtl" font-size="15" fill="#8fa3b8" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">עומס כננת · שתי ספרות</text>
         ${[0, 1].map(i => `<circle cx="${760 + i * 80}" cy="748" r="28" fill="#101a26" stroke="#7cf0be" stroke-width="3"/>`).join('')}`;
    return `
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>${defs(SLUG)}</defs>
      ${backdrop(SLUG)}
      ${loreArt(isDiver() ? '' : 'lore_log')}
      ${roleTag()}
      ${relayPlaque(relayFor(), relayLabel())}
      ${lockPanel(620, 636, open, isDiver() ? 'טלגרף' : 'כננת', closed)}
      ${isTender() && !hasMark(state) ? markBeckon(1108, 636, 20, 'D') : ''}
      ${isDiver() ? `<g class="beckon"><ellipse cx="350" cy="500" rx="120" ry="150" fill="url(#${SLUG}_lamp)" opacity="0.45"/><image href="${ART}bell.webp" x="286" y="372" width="130" height="228" preserveAspectRatio="xMidYMid meet"/></g>` : ''}
      ${ambient(SLUG)}
      <path d="M0 900 L0 862 Q800 905 1600 862 L1600 900 Z" fill="#02080c"/>
    </svg>`;
  },

  hotspots(state) {
    const open = !!state.flags.telegraph_open;
    const spots = [];
    const forWhat = isDiver() ? 'עומס הכננת' : 'יעד הטלגרף';

    spots.push({
      id: 'relay', ...DOCK, label: `${forWhat} (עבור השותף)`,
      onInteract(game) {
        const html = `<div class="chartcard"><div class="chart-title">${forWhat}</div>
          <p>נקרא מהצד שלך, מיועד לצד השני:</p>
          <p dir="ltr" style="font-size:30px;letter-spacing:6px;color:#eafffb;text-align:center;">${relayFor()}</p>
          ${isTender() ? '<p style="opacity:0.8">ארבע עמדות מחוגים, לפי הסדר — 1, 2, 3, 4.</p>' : ''}</div>
          <div class="relay">זהו הנתון של <strong>השותף</strong>. הקריאי אותו בקשר.</div>`;
        game.journal.add('telegraph_relay', { title: forWhat, category: 'note', html });
        game.dialog({ title: forWhat, html });
      },
    });

    spots.push(isDiver()
      ? loreSpot({ id: 'lore_bell', x: 240, y: 410, w: 250, h: 190, label: 'פעמון האונייה', title: 'הפעמון של הקורמורן',
          html: `<div class="logbook"><div class="log-title">עדיין תלוי בחדר המכונות</div><p>ירוק מארבעים שנה במצולות, שמה מתנוסס באותיות בולטות בברונזה: <strong>CORMORANT</strong>. יכולת להעלות אותו — לא את קופת הפלדה שהתדריך מבקש, אלא את זה. את האמת שלה, בחזרה אל האור. גאס נוגע בו באפו, ולשם שינוי כלב הים דומם.</p></div>` })
      : loreSpot({ id: 'lore_log', x: 1214, y: 470, w: 240, h: 150, label: 'יומן רב-החובל', title: 'הרשומה האחרונה',
          html: `<div class="chartcard"><div class="chart-title">קורמורן · יומן הקברניט</div><p style="font-style:italic;">"ערפל סמיך, שני האורות נראים — ומורים כיוון שונה. אלוהים עזור לי לבחור באמיתי."</p><p style="opacity:0.8">היד נעצרת כאן. אין שורה נוספת.</p></div>` }));

    if (isTender() && !hasMark(state)) {
      spots.push({
        id: 'mark_d', x: 1108, y: 636, w: 92, h: 120, label: 'סימן עומק על הכננת',
        onInteract(game) {
          game.journal.add('mark_d', { title: 'תוף הכננת — סימן עומק', category: 'sun', sun: { rays: 20, letter: 'D' } });
          game.say('הסימן העמוק מכולם, קשור בחוט לתוף הכננת: "20 פאתום", האות D. עכשיו יש לשתיכן את כל השישה.');
          game.refreshScene();
        },
      });
    }

    if (!open) {
      spots.push({
        id: 'lock', x: 620, y: 636, w: 360, h: 196, label: isDiver() ? 'טלגרף המנוע' : 'הכננת',
        onInteract(game) { isDiver() ? openTelegraph(game) : openWinch(game); },
      });
    } else {
      spots.push({
        id: 'through', x: 620, y: 636, w: 360, h: 196, label: isDiver() ? 'המחיצה פנויה' : 'הכננת מכוונת',
        onInteract(game) {
          if (isTender() && !state.journal.some(e => e.id === 'mark_d')) { game.say('קחי קודם את סימן העומק האחרון מהכננת.'); return; }
          game.say(isDiver() ? 'המחוגים מחזיקים והמחיצה האחרונה חורקת ועולה. פיר העלייה לפנייך, מאיה.' : 'הכננת נתפסת היטב; החבל מוכן למשיכה. הגיע הזמן להעלות את הצוללת.');
          game.completeRoom({ delay: 600 });
        },
      });
    }
    return spots;
  },

  hintContext() { return getRole(); },
  hints() {
    return [
      { text: isDiver() ? 'אף ידית אינה מזיזה מחוג אחד לבדו — כל אחת מניעה שניים. בקשי מהתומך את יעד ארבעת המחוגים וחשבי את הלחיצות.' : 'עומס הכננת שלך נמצא במחוון הצוללת, לא אצלך. שאלי אותה. בתמורה הקריאי לה את ארבע עמדות המחוגים.', cost: 60 },
      { text: isDiver() ? 'ידית A מזיזה את מחוגים 1 ו-2, B את 2 ו-3, C את 3 ו-4. היעד הוא 1-2-2-1. חשבי כמה משיכות מכל ידית.' : 'כווני את הכננת לעומס בן שתי הספרות שהצוללת מקריאה לך.', cost: 120 },
      { text: isDiver() ? 'משכי A פעם אחת, B פעם אחת, C פעם אחת — זה נותן 1-2-2-1.' : 'עומס הכננת הוא 12.', cost: 240 },
    ];
  },
};

function openWinch(game) {
  comboLock(game, {
    id: 'telegraph_winch', title: 'הכננת',
    desc: 'שתי ספרות. העומס שהכננת תיתפס בו נמצא במחוון של הצוללת, לא אצלך. שאלי אותה.',
    slots: [{ type: 'digit' }, { type: 'digit' }],
    target: WINCH, goLabel: 'כווני עומס',
    solvedMsg: 'הכננת לוקחת את העומס ומחזיקה אותו יציב, מאיה.',
    failMsg: 'התוף מחליק. עומס שגוי — בדקי עם הצוללת.',
    onSolve(g) { g.setFlag('telegraph_open'); g.refreshScene(); },
  });
}

function openTelegraph(game) {
  const p = [0, 0, 0, 0];
  const pairs = { A: [0, 1], B: [1, 2], C: [2, 3] };
  game.openPuzzle({
    id: 'telegraph_tg', title: 'טלגרף המנוע',
    render(body, api) {
      body.innerHTML = `
        <div class="puzzle-hero" style="background-image:url(art/pz-telegraph.webp)"></div>
        <p class="puzzle-desc">ארבעה מחוגים (כל אחד סובב 0–3), שלוש ידיות <em>מצומדות</em>:
        <strong>A</strong> מסובבת את 1 ו-2, <strong>B</strong> את 2 ו-3, <strong>C</strong> את 3 ו-4.
        הוליכי אותם אל היעד שבשרטוט של התומך — שאלי אותו מהו.</p>
        <div class="puzzle-row" id="tg-ptr" dir="ltr"></div>
        <div class="puzzle-row" id="tg-lev" dir="ltr"></div>
        <div class="puzzle-feedback"></div>`;
      const ptr = body.querySelector('#tg-ptr');
      const draw = () => {
        ptr.innerHTML = p.map((v, i) => `<div class="dial"><div class="dial-face">${v}</div><div class="lever-label">${i + 1}</div></div>`).join('');
      };
      draw();
      const lev = body.querySelector('#tg-lev');
      ['A', 'B', 'C'].forEach(k => {
        const b = document.createElement('button');
        b.className = 'btn btn-primary';
        b.textContent = `משכי ${k}`;
        b.addEventListener('click', () => {
          pairs[k].forEach(i => { p[i] = (p[i] + 1) % 4; });
          draw();
          const face = ptr.querySelectorAll('.dial-face');
          pairs[k].forEach(i => { face[i].classList.remove('tick'); void face[i].offsetWidth; face[i].classList.add('tick'); });
          game.playSfx('click');
          if (p.join('') === TG_TARGET.join('')) {
            game.playSfx('unlock');
            api.solved({ message: 'ארבעת המחוגים ננעלים יחד ומחיצת חדר המכונות משתחררת, מאיה.' });
            game.setFlag('telegraph_open');
            game.refreshScene();
          }
        });
        lev.appendChild(b);
      });
      const r = document.createElement('button');
      r.className = 'btn btn-ghost';
      r.textContent = 'איפוס';
      r.addEventListener('click', () => { p.fill(0); draw(); });
      lev.appendChild(r);
    },
  });
}
