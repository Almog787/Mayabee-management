// SCENE 5 — The Vault (הכספת · meta · pool the six tumbler-chips).
// Every station sees the same time-locked door. Across the heist the crew
// pocketed six brass tumbler-chips, each stamped with a position (1-6) and a
// digit. The time-lock's engraving says the ODD tumblers fall first, low to high,
// then the EVEN: 1,3,5,2,4,6 -> 4 1 3 7 9 6.
// This is the last room, so opening it wins the game for whoever throws it.

import { getRole, roleName } from '../role.js';
import { defs, backdrop, roleTag, comboLock, art } from '../crewkit.js';
import { plateHero } from '../../../shared/js/scenekit.js';

const SLUG = 'vault';
const COMBO = '413796';

function isOpen(state) { return !!state.flags.vault_open; }

export default {
  id: 'vault',
  get title() { return `${roleName()} · הכספת`; },
  get intro() {
    return 'זה הרגע, מאיה — הדלת עם מנעול הזמן, שש חוגות ממוספרות, והשעון שעדיין מתקתק. לאף אחת בצוות אין את הצירוף המלא: הוא מפוזר על פני ששת אסימוני הפליז שאספתן. הקריאו את האסימונים זו לזו, סדרו אותם לפי הסדר שדורשת החריטה שעל הכספת, וסובבו את הגלגל יחד.';
  },

  scene(state) {
    const open = isOpen(state);
    return `
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>${defs(SLUG)}</defs>
      ${backdrop(SLUG)}
      ${roleTag()}

      <!-- the vault door (photoreal plate; the wheel and bolt-work are part of the image) -->
      <g>
        <image href="${art('vault-door.webp')}" x="570" y="200" width="460" height="460" preserveAspectRatio="xMidYMid meet"/>
        ${open
          ? `<circle cx="800" cy="430" r="150" fill="#05070d"/>
             <text x="800" y="438" text-anchor="middle" font-size="26" fill="#7cf0be" direction="rtl" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif" class="flicker">פתוחה</text>`
          : ''}
      </g>

      <!-- six dials -->
      <g font-family="Consolas, monospace" text-anchor="middle">
        <rect x="500" y="684" width="600" height="160" rx="12" fill="url(#sk_steel)" stroke="#0f1217" stroke-width="3" data-mount="bolts"/>
        <text x="800" y="708" font-size="14" fill="#e8dcc0" direction="rtl" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">"קודם נופלים הזיזים האי-זוגיים מהנמוך לגבוה — ורק אחר כך הזוגיים."</text>
        ${[0, 1, 2, 3, 4, 5].map(i => `
          <circle cx="${560 + i * 96}" cy="770" r="34" fill="#0c1a22" stroke="#c9a227" stroke-width="3"/>
          <text x="${560 + i * 96}" y="780" font-size="28" fill="#e8c85a">${state.flags[`vault_d${i}`] ?? 0}</text>
          <text x="${560 + i * 96}" y="824" font-size="12" fill="#cfd8e3">${['I', 'II', 'III', 'IV', 'V', 'VI'][i]}</text>`).join('')}
      </g>
    </svg>`;
  },

  hotspots(state) {
    const open = isOpen(state);
    if (open) return [];
    return [{
      id: 'vault', x: 560, y: 210, w: 480, h: 600, label: 'דלת הכספת — שש חוגות',
      onInteract(game) {
        comboLock(game, {
          id: 'vault_lock',
          hero: plateHero(art('vault.webp'), { x: 800, y: 430 }, 1.4),
          title: 'מנעול הזמן הראשי',
          desc: 'שש חוגות, 0&ndash;9. לאף אחת מכן אין את הקוד המלא &mdash; הוא מוטבע על ששת אסימוני הפליז. החריטה מגלה כיצד הזיזים נופלים: <em>קודם הזיזים האי-זוגיים, מהנמוך לגבוה &mdash; ורק אחר כך הזוגיים.</em>',
          slots: [
            { type: 'digit', label: 'I' }, { type: 'digit', label: 'II' }, { type: 'digit', label: 'III' },
            { type: 'digit', label: 'IV' }, { type: 'digit', label: 'V' }, { type: 'digit', label: 'VI' },
          ],
          target: COMBO,
          goLabel: 'סובבי את הגלגל',
          solvedMsg: 'ששה זיזים נופלים כאחד. הגלגל מסתובב בחופשיות והדלת הכבדה נפתחת בנשיפה שקטה אל חדר מלא שטרות דוממים. כל הכבוד, מאיה!',
          failMsg: 'הגלגל לא זז. סדר ישר מאחת עד שש אינו הסדר שבו המנעול הזה נפתח — קראי שוב את החריטה, ואחדו את האסימונים מחדש.',
          onSolve(g) {
            g.setFlag('vault_open');
            g.refreshScene();
            g.completeRoom({ delay: 900 });
          },
        });
      },
    }];
  },

  hintContext() { return getRole(); },
  hints() {
    return [
      { text: 'מאיה, שש הספרות מפוזרות על אסימוני הפליז שהצוות אסף — על כל אחד מוטבעים מספר זיז וספרה. אבל קראי את החריטה שעל מנעול הזמן לפני שתסדרי אותם מאחת עד שש.', cost: 60 },
      { text: 'קודם נופלים הזיזים האי-זוגיים מהנמוך לגבוה, ואז הזוגיים: האסימונים מסתדרים לפי #1, #3, #5, ואז #2, #4, #6. כל שותפה מקריאה את הספרה שעל האסימון שבידה.', cost: 120 },
      { text: `הצירוף הראשי של הכספת הוא ${COMBO.split('').join(' - ')}.`, cost: 240 },
    ];
  },
};
