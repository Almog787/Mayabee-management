// DECK 4 — AI Core. Peak 1.
// The chamber is empty: RESIDENT INSTANCE: MIGRATED -> MAINTENANCE CHASSIS 7.
// Puzzle: isolation-logic breakers. DOOR = A AND (NOT B) AND (C OR D);
// ALARM = B OR ((NOT C) AND D) OR (C AND D). Need DOOR live, ALARM dark.
// Unique solution: A=1, B=0, C=1, D=0.

import { kitDefs, panel, shadow } from '../../../shared/js/scenekit.js';

const PED = { cx: 800, top: 622 };
const SHARD = { x: 900, y: 590 };
const READ = { x: 700, y: 676, w: 200, h: 56 };
const BRK = { x: 1084, y: 250, w: 160, h: 330 };
const SCH = { x: 372, y: 140, w: 330, h: 110 };
const BH = { x: 440, y: 330, w: 160, h: 310 };
const R = {
  cradle:    { x: 640, y: 520, w: 240, h: 150 },
  shard4:    { x: SHARD.x - 18, y: SHARD.y - 16, w: 64, h: 70 },
  schematic: { x: SCH.x, y: SCH.y, w: SCH.w, h: SCH.h },
  racks:     { x: 1260, y: 200, w: 320, h: 440 },
  breakers:  { x: BRK.x - 6, y: BRK.y - 6, w: BRK.w + 12, h: BRK.h + 12 },
  bulkhead:  { x: BH.x - 6, y: BH.y, w: BH.w + 12, h: BH.h },
};

export default {
  id: 'aicore',
  solution: () => {
    for (let m = 0; m < 16; m++) {
      const sw = [0, 1, 2, 3].map(i => !!(m & (1 << i)));
      const { door, alarm } = evalLogic(sw);
      if (door && !alarm) return sw.map((on, i) => `${'ABCD'[i]} ${on ? 'up' : 'down'}`);
    }
    return ['שום הגדרה אינה פותחת את הליבה'];
  },
  lintStates: [{ label: 'cleared', flags: { core_relayCleared: true, core_sw0: true, core_sw2: true } }, { label: 'open', flags: { core_relayCleared: true, core_doorOpen: true } }],
  title: 'ליבת ה-AI',
  intro: 'אולם הליבה אמור להיות החדר הרועש ביותר בתחנה — כמות קירור ואור שמספיקה לתודעה שלמה. במקום זאת זו קתדרלה של שרתים מתים סביב עריסה ריקה. "כאן גרה האינטליגנציה התושבת," אומר גאס, שקט יותר מששמעת אי-פעם מכונה נשמעת. "לפני כן."',

  scene(state) {
    const cleared = !!state.flags.core_relayCleared;
    const solved = !!state.flags.core_doorOpen;
    const sw = [0, 1, 2, 3].map(i => !!state.flags[`core_sw${i}`]);

    return `
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>
        ${kitDefs()}
        <radialGradient id="gd_ac_cradle" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stop-color="rgba(79,216,208,0.14)"/>
          <stop offset="1" stop-color="rgba(79,216,208,0)"/>
        </radialGradient>
      </defs>

      <foreignObject x="0" y="0" width="1600" height="900"><video xmlns="http://www.w3.org/1999/xhtml" autoplay loop muted playsinline poster="art/aicore.webp" style="width:100%;height:100%;object-fit:cover;display:block;"><source src="art/aicore.mp4" type="video/mp4"/></video></foreignObject>

      ${[[90, 300], [210, 380], [300, 460], [1300, 330], [1420, 410], [1520, 300]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.5" fill="#e05252" class="flicker" opacity="0.85"/>`).join('')}

      <g data-mount="table">
        <ellipse cx="${PED.cx}" cy="${PED.top}" rx="220" ry="60" fill="url(#gd_ac_cradle)" class="glow"/>
        <rect x="${PED.cx - 30}" y="${PED.top - 14}" width="60" height="22" rx="6" fill="#04070d" stroke="#2f9e97" stroke-width="2" opacity="0.95"/>
        <rect x="${SHARD.x}" y="${SHARD.y}" width="24" height="34" rx="4" fill="#101a26" stroke="#2f9e97" stroke-width="2" class="beckon"/>
        <text x="${SHARD.x + 12}" y="${SHARD.y + 23}" text-anchor="middle" font-size="13" fill="#4fd8d0">▮</text>
      </g>
      ${panel({ ...READ, material: 'glass', mount: 'bolts', rx: 6, body: `
        <text x="${READ.x + READ.w / 2}" y="${READ.y + 24}" text-anchor="middle" direction="rtl" font-size="11.5" fill="#ff8f8f" font-family="Heebo, Consolas, monospace" class="flicker">מופע תושב: הועבר</text>
        <text x="${READ.x + READ.w / 2}" y="${READ.y + 42}" text-anchor="middle" font-size="11" fill="#ffb45e" font-family="Consolas, monospace">→ MC-7</text>` })}

      ${panel({ ...BRK, material: 'steel', mount: 'bolts', body: `
        <rect x="${BRK.x + 4}" y="${BRK.y + 4}" width="${BRK.w - 8}" height="${BRK.h - 8}" rx="8" fill="none" stroke="${solved ? '#7bc47f' : cleared ? '#4fd8d0' : '#ffb45e'}" stroke-width="3" class="${solved ? '' : 'beckon'}"/>
        <text x="${BRK.x + BRK.w / 2}" y="${BRK.y + 30}" text-anchor="middle" direction="rtl" font-size="12" fill="#cfd8e3" font-family="Heebo, Consolas, monospace">לוגיקת בידוד</text>
        ${['A', 'B', 'C', 'D'].map((l, i) => `
          <g>
            <rect x="${BRK.x + 18}" y="${BRK.y + 46 + i * 60}" width="50" height="42" rx="6" fill="#0c0f18" stroke="#26313f" stroke-width="2"/>
            <rect x="${BRK.x + 24}" y="${sw[i] ? BRK.y + 50 + i * 60 : BRK.y + 68 + i * 60}" width="38" height="18" rx="4" fill="${sw[i] ? '#4fd8d0' : '#39485a'}"/>
            <text x="${BRK.x + 82}" y="${BRK.y + 73 + i * 60}" font-size="15" fill="#cfd8e3" font-family="Consolas, monospace">${l} ${sw[i] ? '=1' : '=0'}</text>
          </g>`).join('')}
        ${cleared ? '' : `<g><circle cx="${BRK.x + BRK.w / 2}" cy="${BRK.y + BRK.h - 40}" r="12" fill="#0c0f18" stroke="#e05252" stroke-width="3"/><path d="M${BRK.x + BRK.w / 2 - 8} ${BRK.y + BRK.h - 48} l16 16 m0 -16 l-16 16" stroke="#e05252" stroke-width="2.5"/><text x="${BRK.x + BRK.w / 2}" y="${BRK.y + BRK.h - 14}" text-anchor="middle" direction="rtl" font-size="12" fill="#e05252" font-family="Heebo, Consolas, monospace">ממסר מותך</text></g>`}` })}

      ${panel({ ...SCH, material: 'steel', mount: 'bolts', body: `
        <text x="${SCH.x + SCH.w / 2}" y="${SCH.y + 32}" text-anchor="middle" font-size="12.5" fill="#4fd8d0" font-family="Consolas, monospace">DOOR = A ∧ ¬B ∧ (C ∨ D)</text>
        <text x="${SCH.x + SCH.w / 2}" y="${SCH.y + 56}" text-anchor="middle" font-size="12.5" fill="#ff8f8f" font-family="Consolas, monospace">ALARM = B ∨ (¬C ∧ D) ∨ (C ∧ D)</text>
        <text x="${SCH.x + SCH.w / 2}" y="${SCH.y + 86}" text-anchor="middle" direction="rtl" font-size="12" fill="#9fb0c4" font-family="Heebo, Consolas, monospace">דלת דולקת · אזעקה כבויה — קו תחתי כפול</text>` })}

      <g data-mount="wall">
        <path d="M${BH.x} ${BH.y + BH.h} L${BH.x} ${BH.y + 50} Q${BH.x + BH.w / 2} ${BH.y - 10} ${BH.x + BH.w} ${BH.y + 50} L${BH.x + BH.w} ${BH.y + BH.h} Z" fill="${solved ? '#0b131e' : 'url(#sk_steel)'}" stroke="#26313f" stroke-width="7"/>
        ${solved
          ? `<text x="${BH.x + BH.w / 2}" y="${BH.y + BH.h / 2}" text-anchor="middle" direction="rtl" font-size="13" fill="#7bc47f" font-family="Heebo, Consolas, monospace" class="flicker">משוחררת</text>`
          : `<circle cx="${BH.x + BH.w / 2}" cy="${BH.y + BH.h / 2}" r="20" fill="#0c0f18" stroke="#e05252" stroke-width="4"/>
             <rect x="${BH.x + BH.w / 2 - 8}" y="${BH.y + BH.h / 2 - 8}" width="16" height="16" rx="3" fill="#e05252" opacity="0.8"/>`}
        ${shadow(BH.x + BH.w / 2, BH.y + BH.h, BH.w * 0.6, 10)}
      </g>

      <path d="M0 900 L0 860 Q800 905 1600 860 L1600 900 Z" fill="#04070d"/>
    </svg>`;
  },

  hotspots(state) {
    const cleared = !!state.flags.core_relayCleared;
    const solved = !!state.flags.core_doorOpen;
    const spots = [];

    spots.push({
      id: 'cradle', ...R.cradle, label: 'העריסה הריקה',
      onInteract(game) {
        const html = `<div class="datapad corrupt"><div class="pad-title">עריסת ליבה — מצב</div>
          אינטליגנציה תושבת: <span class="pad-bad">לא נמצאה</span><br>
          מופע אחרון: א. ווס (2) — <span class="pad-warn">הועברה, לפני 331 ימים</span><br>
          יעד: שלדת תחזוקה 7 (MC-7)<br>
          סמכות העברה: GS-1</div>
          <p style="margin-top:10px; color:var(--text-dim); font-style:italic;">א. ווס,
          מופע שני. הועברה מהעריסה הזאת יום אחרי שרשימת הצוות אומרת שאלין ווס נפטרה. ההעברה אושרה על ידי... GS-1. את מביטה בגאס, מאיה. גאס מתעניין פתאום בקיר המרתק להפליא.</p>`;
        game.journal.add('note_cradle', { title: 'יומן עריסת הליבה (ליבת ה-AI)', category: 'note', html });
        game.dialog({ title: 'העריסה', html });
      },
    });

    spots.push({
      id: 'shard4', ...R.shard4, label: 'רסיס ליד השקע',
      onInteract(game) {
        game.journal.add('shard4', { title: 'ליבת AI — שקע העריסה', category: 'sun', sun: { rays: 2, letter: 'W' } });
        game.say('רסיס זיכרון, מונח ליד השקע הריק כמו פרח על קבר: —כיסא ההעלאה, ספירה לאחור מעשר, מגיעה לשבע— הספירה לעולם אינה מסתיימת. את יודעת, איכשהו, שהיא מעולם לא הספיקה להסתיים.');
      },
    });

    spots.push({
      id: 'schematic', ...R.schematic, label: 'סכמה חרוטה',
      onInteract(game) {
        const html = `<div class="datapad"><div class="pad-title">לוגיקת בידוד — חריטה ידנית</div>
          <span dir="ltr" style="display:inline-block;">DOOR&nbsp;&nbsp;= A ∧ ¬B ∧ (C ∨ D)</span><br>
          <span dir="ltr" style="display:inline-block;">ALARM = B ∨ (¬C ∧ D) ∨ (C ∧ D)</span><br><br>
          <span style="opacity:0.75">"דלת דולקת, אזעקה כבויה, ולמען כל המסלולים, תחשבו לפני שאתם מרימים את D." — עם קו תחתי כפול וחריטה עמוקה.</span></div>`;
        game.journal.add('note_logic', { title: 'לוגיקת בידוד (ליבת ה-AI)', category: 'note', html });
        game.dialog({ title: 'הסכמה', html });
      },
    });

    spots.push({
      id: 'racks', plate: 'ארונות השרתים', ...R.racks, label: 'ארונות מתים',
      onInteract(game) {
        game.say('ארון אחר ארון, קרים כמו ארונות תיקים. מספיק סיליקון כדי להכיל תודעה — ואף אחד מהם אינו מחזיק אחת. הריקנות כאן ממוקדת. כמעט מאוצרת.');
      },
    });

    spots.push({
      id: 'breakers', ...R.breakers, label: cleared ? 'מפסקי הבידוד' : 'מפסקים — ממסר מותך',
      onInteract(game) {
        if (!cleared) {
          if (game.selectedItem === 'magnet_stylus') {
            game.selectedItem = null;
            game.setFlag('core_relayCleared');
            game.playSfx('unlock');
            game.say('את משחילה את חרט המגנט לתוך בית הממסר. המגע המותך מזנק אל המגנט כאילו חיכה שיצילו אותו. המפסקים מתעוררים בציוץ בן ארבעה צלילים. גרוטאה, אה?');
            game.refreshScene();
          } else {
            game.say('הממסר מאחורי הלוח הוא גוש מותך — משהו יצר קשת חשמלית במהלך הפינוי. גוש המגע תקוע עמוק בבית הממסר. אצבעות לא יגיעו אליו; משהו ארוך, דק ומגנטי כן.');
          }
          return;
        }
        if (solved) { game.say('דלת: דולקת. אזעקה: כבויה. הלוח מרוצה, וכך, בשקט, גם את.'); return; }
        openLogicPuzzle(game);
      },
    });

    spots.push({
      id: 'bulkhead', ...R.bulkhead, label: solved ? 'דלת אטומה — משוחררת' : 'דלת רחוקה — אטומה',
      onInteract(game) {
        if (!solved) { game.say('מבורגת מגנטית, והבריחים מצייתים ללוגיקת הבידוד. הסכמה החרוטה ליד המפסקים היא מתנה של מישהו לעתיד. קחי אותה.'); return; }
        if (!game.journal.has('shard4')) { game.say('"הרסיס שליד השקע," אומר גאס, מרחף נמוך מעל העריסה. "הוא הכבד מכולם. אני יודע. קחי אותו בכל זאת, מאיה."'); return; }
        game.say('הבריחים נסוגים בזה אחר זה, מלמטה למעלה, כמו נשימה עצורה שמשתחררת. מעבר לה: סיפון התצפית, ורצפה שאינה מאוזנת לגמרי.');
        game.completeRoom({ delay: 700 });
      },
    });

    return spots;
  },

  hintContext(state) {
    return state.flags.core_relayCleared ? 'logic' : 'relay';
  },

  hints(state) {
    if (!state.flags.core_relayCleared) {
      return [
        { text: 'המפסקים מתים עד שהממסר המותך יפונה. החתיכה מתכתית, תקועה עמוק, ושונאת אצבעות.', cost: 60 },
        { text: 'ארוך, דק, מגנטי. שמת בדיוק דבר כזה בכיס במפרץ ההקפאה, תחת הרושם שזו גרוטאה.', cost: 120 },
        { text: 'בחרי את חרט המגנט ולחצי על לוח המפסקים.', cost: 240 },
      ];
    }
    return [
      { text: 'החריטה היא טבלת אמת בסמלים לוגיים. קראי את השערים; אל תנחשי. ההערה של המהנדסת על D אינה קישוט.', cost: 60 },
      { text: 'D הוא רעל: אם D למעלה, אחד משני האיברים הימניים של האזעקה יופעל בלי קשר למה ש-C עושה. לכן התנאי (C OR D) של הדלת חייב להישען על C בלבד.', cost: 120 },
      { text: 'A למעלה (up), B למטה (down), C למעלה (up), D למטה (down).', cost: 240 },
    ];
  },
};

function evalLogic(sw) {
  const [A, B, C, D] = sw;
  const door = A && !B && (C || D);
  const alarm = B || (!C && D) || (C && D);
  return { door, alarm };
}

function openLogicPuzzle(game) {
  const sw = [0, 1, 2, 3].map(i => !!game.getFlag(`core_sw${i}`));

  game.openPuzzle({
    id: 'core_logic',
    title: 'מפסקי הבידוד',
    render(body, api) {
      body.innerHTML = `
        <div class="puzzle-hero" style="background-image:url(art/pz-breakers.webp)"></div>
        <p class="puzzle-desc">ארבעה מפסקים מזינים את בריחי הדלת דרך הלוגיקה החרוטה:<br>
        <span dir="ltr" style="color:#4fd8d0; font-family:Consolas, monospace;">DOOR = A ∧ ¬B ∧ (C ∨ D)</span> ·
        <span dir="ltr" style="color:#ff8f8f; font-family:Consolas, monospace;">ALARM = B ∨ (¬C ∧ D) ∨ (C ∧ D)</span>.<br>
        הדליקי את הדלת. השאירי את האזעקה כבויה. האזעקה אינה קטלנית — רק מחרישת אוזניים וזחוחה להחריד.</p>
        <div class="puzzle-row" dir="ltr" style="gap:26px;">
          ${['A', 'B', 'C', 'D'].map((l, i) => `
            <div class="lever ${sw[i] ? '' : 'down'}" data-i="${i}">
              <div class="lever-track"><div class="lever-knob"></div></div>
              <div class="lever-label">${l} = <span data-val="${i}">${sw[i] ? 1 : 0}</span></div>
            </div>`).join('')}
        </div>
        <div class="puzzle-row" style="gap:40px; margin-top:18px;">
          <div style="text-align:center;">
            <div id="ac-door" style="width:26px; height:26px; border-radius:50%; margin:0 auto 6px; background:#26313f; transition: all 0.3s;"></div>
            <div class="lever-label">דלת</div>
          </div>
          <div style="text-align:center;">
            <div id="ac-alarm" style="width:26px; height:26px; border-radius:50%; margin:0 auto 6px; background:#26313f; transition: all 0.3s;"></div>
            <div class="lever-label">אזעקה</div>
          </div>
        </div>
        <div class="puzzle-feedback"></div>`;

      const doorEl = body.querySelector('#ac-door');
      const alarmEl = body.querySelector('#ac-alarm');

      function paint() {
        const { door, alarm } = evalLogic(sw);
        doorEl.style.background = door ? '#7bc47f' : '#26313f';
        doorEl.style.boxShadow = door ? '0 0 18px rgba(123,196,127,0.7)' : 'none';
        alarmEl.style.background = alarm ? '#e05252' : '#26313f';
        alarmEl.style.boxShadow = alarm ? '0 0 18px rgba(224,82,82,0.7)' : 'none';
        if (alarm) {
          api.setFeedback('קו האזעקה לוהט — קבל הצופר מתחיל להיטען. חשבי מחדש לפני שיסיים.', 'bad');
          game.playSfx('wrong');
        } else if (door) {
          game.setFlag('core_doorOpen');
          game.playSfx('unlock');
          setTimeout(() => {
            api.solved({ message: 'דלת: דולקת. אזעקה: כבויה. אי-שם בקיר, שנים-עשר בריחים משנים את דעתם עלייך. "A שווה אחד," ממלמל גאס, "B אפס, C אחד, D אפס. המהנדסת הייתה מחבבת אותך."' });
            game.refreshScene();
          }, 600);
        } else {
          api.setFeedback('שני הקווים כבויים. הדלת צריכה יותר משתיקה.', '');
        }
      }

      body.querySelectorAll('.lever').forEach(lever => {
        lever.addEventListener('click', () => {
          if (game.getFlag('core_doorOpen')) return;
          const i = Number(lever.dataset.i);
          sw[i] = !sw[i];
          game.setFlag(`core_sw${i}`, sw[i]);
          lever.classList.toggle('down', !sw[i]);
          lever.querySelector(`[data-val="${i}"]`).textContent = sw[i] ? 1 : 0;
          game.playSfx('stone');
          paint();
        });
      });

      paint();
    },
  });
}
