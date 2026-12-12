// סצנה 7 — הכספת / הזמיר (גמר + META + חשיפת התפנית).
// שני הצדדים חייבים להזין את המאסטר בן 6 הספרות, המורכב מששת פיני הכספת לפי מיקום (1..6):
//   מיקום 1=7, מיקום 2=2, מיקום 3=9, מיקום 4=4, מיקום 5=1, מיקום 6=6 -> 729416.
// היד מחזיקה מיקומים 2,4,6 (=2,4,6); העין מיקומים 1,3,5 (=7,9,1).
// קול הלקוח דוחף 000000 (ההפללה). סמכי על הפינים, לא על הקול.

import { getRole, isHand, roleName } from '../role.js';
import { dock, DOCK, panel } from '../../../shared/js/scenekit.js';
import { defs, backdrop, ambient, roleTag } from '../heistkit.js';

const SLUG = 'vlt';
const ANSWER = '729416';
const CLIENT_CODE = '000000';

function won(state) { return !!state.flags.vault_open; }

export default {
  id: 'vault',
  get title() { return `${roleName()} · הכספת`; },
  get intro() {
    return isHand()
      ? 'הכספת, וזמיר לארקספור על הכַּן שלו מאחורי הדלת האחרונה — קוד מאסטר בן שש ספרות בינך לבינו. קולו של הלקוח רוצה מספר אחד; ששת הפינים שלך מאייתים מספר אחר. בידייך יש רק שלושה. הקריאי אותם לשותף, קחי את שלו, והזיני את המאסטר שהפינים יוצרים — לא את הקוד שבאוזנייה, מאיה.'
      : 'מנעול הזמן של הכספת הוא הדבר האחרון על הקונסולה שלך — שש ספרות, וגאס אומר שהלקוח יפעיל את המלכודת בשנייה שהיא תיפתח עם הקוד הלא נכון. אצלך יש שלושה פינים; אצל היד שלושה. אחדי אותם, סדרי אותם, ועקפי בעזרת המאסטר שהפינים יוצרים. התעלמי מהקוד שהלקוח דוחף, מאיה.';
  },

  scene(state) {
    const done = won(state);
    const mine = state.journal.filter(e => e.category === 'sun').sort((a, b) => a.sun.rays - b.sun.rays);

    return `
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>${defs(SLUG)}</defs>
      ${backdrop(SLUG)}

      <!-- דלת הכספת / הזמיר מעבר לה -->
      <g>
        <circle cx="800" cy="330" r="140" fill="${done ? '#12303f' : '#141c26'}" stroke="#2b3d48" stroke-width="12"/>
        <circle cx="800" cy="330" r="150" fill="none" stroke="${done ? '#8fe0a0' : '#57d6e6'}" stroke-width="3" opacity="0.5"/>
        ${done
          ? `<g transform="translate(800 330)">
               <ellipse cx="0" cy="10" rx="30" ry="22" fill="#e8c85a"/>
               <circle cx="-6" cy="-16" r="16" fill="#e8c85a"/>
               <path d="M8 -18 l24 -8 l-18 16 z" fill="#c9a227"/>
               <circle cx="-10" cy="-18" r="3" fill="#141c26"/>
               <text y="70" text-anchor="middle" direction="rtl" font-size="15" fill="#8fe0a0" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">זמיר לארקספור</text>
             </g>`
          : `<g font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif" text-anchor="middle" direction="rtl">
               <rect x="756" y="300" width="88" height="64" rx="8" fill="#0b141c" stroke="#c9a227" stroke-width="3"/>
               <text x="800" y="328" font-size="13" fill="#7f8a99">מאסטר</text>
               <text x="800" y="352" font-size="17" fill="#e8c85a">6 ספרות</text>
             </g>`}
      </g>

      <!-- לוחית היוצר (חוק ה-META) -->
      ${panel({ x: 1120, y: 270, w: 400, h: 150, material: 'brass', mount: 'bolts', rx: 8, body: `
        <text x="1320" y="306" text-anchor="middle" direction="rtl" font-size="15" fill="#2a1d05" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">לוחית היוצר</text>
        <text x="1320" y="342" text-anchor="middle" direction="rtl" font-size="15" fill="#2a1d05" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">"המאסטר רץ מהפין הראשון</text>
        <text x="1320" y="366" text-anchor="middle" direction="rtl" font-size="15" fill="#2a1d05" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">ועד האחרון — ממיקום אחת</text>
        <text x="1320" y="390" text-anchor="middle" direction="rtl" font-size="15" fill="#2a1d05" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">ועד שש."</text>` })}

      <!-- שלושת הפינים שלך -->
      ${dock({ x: 120, y: 600, w: 470, h: 200 }, `
        <text x="355" y="640" text-anchor="middle" direction="rtl" font-size="15" fill="#7cffb2" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">שלושת הפינים שלך</text>
        ${mine.map((e, i) => `
          <g transform="translate(${190 + i * 130} 720)">
            <rect x="-16" y="-34" width="32" height="52" rx="7" fill="#20303a" stroke="#57d6e6" stroke-width="2"/>
            <text y="-4" text-anchor="middle" font-size="22" fill="#7cffb2" font-family="Consolas, monospace" font-weight="bold">${e.sun.letter}</text>
            <text y="34" text-anchor="middle" direction="rtl" font-size="14" fill="#e8c85a" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">מיקום ${e.sun.rays}</text>
          </g>`).join('')}
        <text x="355" y="790" text-anchor="middle" direction="rtl" font-size="13" fill="#7f8a99" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">הקריאי מיקום + ספרה לשותף</text>`, { kind: isHand() ? 'tablet' : 'radio', title: isHand() ? 'אוזנייה' : 'קונסולת המסחרית' })}

      ${roleTag()}
      ${ambient(SLUG)}
    </svg>`;
  },

  hotspots(state) {
    const spots = [];
    const done = won(state);

    spots.push({
      id: 'plate', x: 1120, y: 270, w: 400, h: 150, label: 'לוחית היוצר',
      onInteract(game) {
        const html = `<div class="dossier"><div class="dossier-title">לוחית היוצר</div>
          <p>"המאסטר רץ מהפין הראשון ועד האחרון — <strong>מיקום אחת עד שש</strong>."</p></div>
          <div class="relay">בידייך שלושה פינים; אצל השותף שלושה. הקריאו זה לזו, סדרו את כל השישה לפי מיקום (1 ראשון), והזינו את קוד המאסטר בן שש הספרות. התעלמו מהקוד שדוחף הלקוח.</div>`;
        game.journal.add('note_plate7', { title: 'לוחית היוצר', category: 'note', html });
        game.dialog({ title: 'הלוחית', html });
      },
    });

    spots.push({
      id: 'pins', ...DOCK, label: 'שלושת הפינים שלך',
      onInteract(game) {
        const mine = game.state.journal.filter(e => e.category === 'sun').sort((a, b) => a.sun.rays - b.sun.rays);
        const list = mine.map(e => `מיקום <b>${e.sun.rays}</b> = "<b>${e.sun.letter}</b>"`).join(' &nbsp; · &nbsp; ');
        const html = `<div class="console-card"><div class="console-title">${roleName()} — פינים בתיק שלך</div>
          <p style="text-align:center;">${list || 'עדיין אין'}</p></div>
          <div class="relay">הקריאי את השלושה האלה לשותף וקבלי את השלושה שלו. מסודרים לפי מיקום 1←6, כל השישה הם המאסטר.</div>`;
        game.dialog({ title: 'הפינים שלך', html });
      },
    });

    spots.push({
      id: 'client7', x: 620, y: 620, w: 360, h: 120, label: 'קול הלקוח',
      onInteract(game) {
        game.say(done
          ? 'הלקוח עדיין מדבר לקוד שמעולם לא הגיע. אי שם ממסר יורה לתוך חוט מת ואף אחד לא עונה.'
          : 'הלקוח, מהיר ושטוח באוזנייה: "הזיני אפס-אפס-אפס-אפס-אפס-אפס לשחרור התיבה. רק את זה." אוזנו של גאס משתטחת. זו המלכודת. הזיני את הפינים במקום זאת, מאיה.');
      },
    });

    if (!done) {
      spots.push({
        id: 'keypad', x: 700, y: 260, w: 200, h: 150, label: 'מקלדת המאסטר',
        onInteract(game) { openVault(game); },
      });
    }

    return spots;
  },

  hintContext() { return getRole(); },
  hints() {
    return [
      { text: 'שישה פינים מרכיבים את המאסטר; את נושאת רק שלושה. השותף נושא את השלושה האחרים — החליפו מידע.', cost: 60 },
      { text: 'הקריאו זה לזו את הפינים כ"מיקום, ספרה". סדרו את כל השישה לפי המיקום, אחת ראשונה, וקראו את המספר בן שש הספרות. התעלמו מהקוד של הלקוח.', cost: 120 },
      { text: 'המאסטר הוא 7-2-9-4-1-6.', cost: 240 },
    ];
  },
};

function openVault(game) {
  game.openPuzzle({
    id: 'vault_master',
    title: 'מנעול הזמן הראשי',
    render(body, api) {
      body.innerHTML = `
        <div class="puzzle-hero pz-timelock"></div>
        <p class="puzzle-desc">אחדי את כל ששת הפינים — השלושה שלך ושל השותף — לפי סדר מיקום,
        אחת ראשונה. הזיני את המאסטר בן שש הספרות. (לא את קוד הלקוח.)</p>
        <div class="puzzle-row">
          <input class="puzzle-input" id="vlt-code" dir="ltr" maxlength="6" inputmode="numeric" autocomplete="off"
            placeholder="6 ספרות" style="letter-spacing:12px;text-align:center;width:260px;" />
        </div>
        <div class="puzzle-row"><button class="btn btn-primary" id="vlt-go">עקיפת המנעול</button></div>
        <div class="puzzle-feedback"></div>`;
      const input = body.querySelector('#vlt-code');
      const submit = () => {
        const v = (input.value || '').trim();
        if (v === ANSWER) {
          game.setFlag('vault_open');
          game.playSfx('victory');
          game.refreshScene();
          game.say('המאסטר מתקבל. הכספת נאנחת ונפתחת על הזמיר, והאזעקה השקטה נשארת שקטה — המלכודת של הלקוח יורה לתוך חוט שגאס הרג לפני שלושה חדרים. את מרימה את הציפור, קרה ושרה לאיש, ויוצאת בדרך שהחולדה מיפתה, מאיה.');
          game.completeRoom({ delay: 1800 });
        } else if (v === CLIENT_CODE) {
          api.fail('זהו קוד הלקוח — המלכודת. גאס השבית את חוט המלכודת שלהם, אבל אל תגישי להם את ההפללה. הזיני את המאסטר שששת הפינים שלך מאייתים.');
        } else {
          api.fail('המנעול אוחז — זה אינו המאסטר. אחדי את כל ששת הפינים עם השותף, לפי סדר המיקום.');
        }
      };
      body.querySelector('#vlt-go').addEventListener('click', submit);
      input.addEventListener('keydown', (e) => { if (e.key === 'Enter') submit(); });
    },
  });
}
