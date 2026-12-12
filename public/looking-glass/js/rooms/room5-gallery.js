// סצנה 5 — גלריית הדיוקנאות (חידה מפוצלת; צד המראה מסודר בהיפוך).
// כל צד מחזיק חצי מהחידה המתארת את הדיוקן הנכון:
//   חצי עירות: "מחזיקה ציפור שחורה" -> {raven_red, raven_grey}
//   חצי מראה:  "לובשת אפור אבלות"   -> {skull_grey, raven_grey}
// רק RAVEN_GREY מקיימת את שני התנאים. שתיכן צריכות לבחור בה (לפי התוכן; המיקומים הפוכים).
// עירות (P1) מוצאת שבר מראה I (5).

import { getRole, isWaking, sideName } from '../role.js';
import { defs, backdrop, sideTag, sconce, tint } from '../glasskit.js';
import { panel, shadow } from '../../../shared/js/scenekit.js';

const SLUG = 'gallery';
const KEYED = 'raven_grey';
const PORTRAITS = [
  { id: 'rose', name: 'גבירה בלבן, עם ורד לבן', emblem: '🌹', dress: '#e6dfcf', hood: false, at: [18, 44] },
  { id: 'raven_red', name: 'גבירה באדום, עורב על פרק ידה', emblem: '🐦‍⬛', dress: '#9a2222', hood: false, at: [26, 52] },
  { id: 'skull_grey', name: 'נזיר באפור, אוחז גולגולת', emblem: '💀', dress: '#8a8c93', hood: true, at: [-22, 50] },
  { id: 'raven_grey', name: 'גבירה באפור אבלות, עורב על כתפה', emblem: '🐦‍⬛', dress: '#8a8c93', hood: false, at: [34, 30] },
  { id: 'key', name: 'אדון בשחור, עם מפתח פליז', emblem: '🗝️', dress: '#211b16', hood: false, at: [22, 48] },
];

const LEAF_W = 190, LEAF_TOP = 250, LEAF_FOOT = 790;
const leafX = i => 400 + i * 200;
const FRAME = { top: 286, w: 150, h: 196 };
const PLATE = { x: 590, y: 640, w: 420, h: 100 };
const SHARD = { x: 1305, y: 455, w: 100, h: 100 };

function portrait(p, cx) {
  const x = cx - FRAME.w / 2, y = FRAME.top, w = FRAME.w, h = FRAME.h;
  const bx = x + 12, by = y + 12, bw = w - 24, bh = h - 24, mid = cx, chin = by + 92;
  return `
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="url(#sk_brass)" stroke="#3a2a0c" stroke-width="3"/>
    <rect x="${bx}" y="${by}" width="${bw}" height="${bh}" fill="#1b1611"/>
    <path d="M${bx} ${by + bh} Q${mid - 50} ${chin + 8} ${mid} ${chin} Q${mid + 50} ${chin + 8} ${bx + bw} ${by + bh} Z" fill="${p.dress}"/>
    ${p.hood ? `<path d="M${mid - 34} ${chin + 6} Q${mid - 36} ${by + 26} ${mid} ${by + 22} Q${mid + 36} ${by + 26} ${mid + 34} ${chin + 6} Z" fill="${p.dress}"/>` : ''}
    <ellipse cx="${mid}" cy="${by + 64}" rx="18" ry="23" fill="#d6b08c"/>
    <text x="${mid + p.at[0]}" y="${chin + p.at[1]}" text-anchor="middle" font-size="32">${p.emblem}</text>`;
}
// חצי החידה של הצד הזה
const MY_HALF = {
  p1: 'הדמות עם המפתח מחזיקה ציפור שחורה.',
  p2: 'הדמות עם המפתח לובשת אפור אבלות.',
};
// סדר תצוגה: צד המראה רואה את הגלריה הפוכה
function ordered() { return isWaking() ? PORTRAITS : [...PORTRAITS].reverse(); }

function done(state) { return !!state.flags.gallery_done; }

export default {
  id: 'gallery',
  solution: KEYED.split('_'),
  lintStates: [{ label: 'נפתרה', flags: { gallery_done: true } }],
  get title() { return `${sideName()} · גלריית הדיוקנאות`; },
  get intro() {
    return 'גלריית אבות משפחת וויטלוק, חמש פנים במסגרות כבדות התלויות על פרגוד מתקפל גבוה לרוחב האולם — ואחת הכנפיים שלו היא בעצם דלת, שחור המנעול שלה מוסתר בציור. לוחית פליז מספרת רק חצי מזהות הדמות. רק חצי. בגלריה של השותף נמצא החצי השני, ובתוך הזכוכית כל השורה תלויה הפוך, מאיה.';
  },

  scene(state) {
    const fin = done(state);
    const markHere = isWaking() && !state.journal.some(e => e.id === 'shard_i');
    const row = ordered();
    return `
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>${defs(SLUG)}</defs>
      ${backdrop(SLUG)}
      ${sconce(SLUG, 1550, 520)}

      <!-- הפרגוד המתקפל: חמש כנפיים, דיוקן על כל אחת -->
      <g data-mount="floor">
        ${shadow(800, LEAF_FOOT + 6, 560, 14)}
        ${row.map((p, i) => {
          const cx = leafX(i);
          if (fin && p.id === KEYED) {
            return `<path d="M${cx + LEAF_W / 2} ${LEAF_TOP} L${cx + LEAF_W / 2 + 34} ${LEAF_TOP - 16} L${cx + LEAF_W / 2 + 34} ${LEAF_FOOT + 12} L${cx + LEAF_W / 2} ${LEAF_FOOT} Z" fill="url(#sk_darkwood)" stroke="#0b0703" stroke-width="3"/>
              <rect data-fx="light" x="${cx - LEAF_W / 2 + 10}" y="${LEAF_TOP + 10}" width="${LEAF_W - 20}" height="${LEAF_FOOT - LEAF_TOP - 20}" fill="${isWaking() ? 'rgba(255,207,138,0.07)' : 'rgba(159,168,189,0.09)'}"/>`;
          }
          return `
          <rect x="${cx - LEAF_W / 2}" y="${LEAF_TOP}" width="${LEAF_W}" height="${LEAF_FOOT - LEAF_TOP}" rx="4" fill="url(#sk_darkwood)" stroke="#0b0703" stroke-width="3"/>
          <rect x="${cx - LEAF_W / 2}" y="${LEAF_TOP}" width="${LEAF_W}" height="${LEAF_FOOT - LEAF_TOP}" fill="#000" opacity="${i % 2 ? 0.22 : 0}"/>
          <rect x="${cx - LEAF_W / 2 + 14}" y="${LEAF_FOOT - 230}" width="${LEAF_W - 28}" height="200" rx="3" fill="none" stroke="#000" stroke-opacity="0.45" stroke-width="3"/>
          ${[cx - LEAF_W / 2 + 18, cx + LEAF_W / 2 - 18].map(fx => `<rect x="${fx - 10}" y="${LEAF_FOOT}" width="20" height="10" rx="2" fill="#140d07"/>`).join('')}
          <line x1="${cx}" y1="${LEAF_TOP + 6}" x2="${cx}" y2="${FRAME.top}" stroke="#7d6a3e" stroke-width="2"/>
          ${portrait(p, cx)}
          <rect x="${cx - 16}" y="${FRAME.top + FRAME.h + 10}" width="32" height="22" rx="3" fill="url(#sk_brass)" stroke="#3a2a0c" stroke-width="1.5"/>
          <text x="${cx}" y="${FRAME.top + FRAME.h + 26}" text-anchor="middle" font-size="13" fill="#2a1d05" font-family="Consolas, monospace">${i + 1}</text>`;
        }).join('')}
      </g>

      <!-- לוחית חצי החידה -->
      ${panel({ ...PLATE, material: 'brass', mount: 'post', floorY: 870, body: `
        <text x="${PLATE.x + PLATE.w / 2}" y="${PLATE.y + 32}" text-anchor="middle" direction="rtl" font-size="14" fill="#2a1d05" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">חצי חידה</text>
        <text x="${PLATE.x + PLATE.w / 2}" y="${PLATE.y + 70}" text-anchor="middle" direction="rtl" font-size="18" fill="#2a1d05" font-family="Heebo, 'Frank Ruhl Libre', Georgia, serif">${MY_HALF[getRole()]}</text>` })}

      ${markHere ? `
      <g class="beckon">
        <polygon points="1326,470 1366,462 1380,500 1362,536 1330,528 1320,498" fill="rgba(201,204,214,0.14)" stroke="#c9ccd6" stroke-width="2.5"/>
        <text x="1350" y="506" text-anchor="middle" font-size="18" fill="#dfe6f2" font-family="Consolas, monospace" font-weight="bold">5</text>
      </g>` : ''}

      ${sideTag()}
    </svg>`;
  },

  hotspots(state) {
    const spots = [];
    const row = ordered();

    spots.push({
      id: 'plate', ...PLATE, label: 'לוחית הפליז (חצי חידה)',
      onInteract(game) {
        const html = `<div class="cipher"><div class="cipher-title">לוחית הפליז</div>
          <p style="text-align:center;color:#f2ecdb;font-size:18px;">"${MY_HALF[getRole()]}"</p></div>
          <div class="relay">זהו רק חצי מהחידה, מאיה. הלוחית של השותף מחזיקה את החצי השני. החליפו רמזים — הדמות עם המפתח היא זו שמתאימה לשניהם יחד.</div>`;
        game.journal.add('note_plate', { title: 'לוחית הגלריה (חצי חידה)', category: 'note', html });
        game.dialog({ title: 'לוחית הפליז', html });
      },
    });

    if (isWaking() && !state.journal.some(e => e.id === 'shard_i')) {
      spots.push({
        id: 'shard_i', ...SHARD, label: 'שבר מראה',
        onInteract(game) {
          game.journal.add('shard_i', { title: 'גלריה — מאחורי מסגרת', category: 'sun', sun: { rays: 5, letter: 'I' } });
          game.say('תקוע מאחורי הדיוקן הגדול שעל הקיר הימני: שבר מראה, ממוספר 5, האות I. נשמר.');
          game.refreshScene();
        },
      });
    }

    if (!done(state)) {
      row.forEach((p, i) => {
        spots.push({
          id: `p_${p.id}`, x: leafX(i) - FRAME.w / 2, y: FRAME.top, w: FRAME.w, h: FRAME.h, label: p.name,
          onInteract(game) {
            if (p.id === KEYED) {
              game.setFlag('gallery_done');
              game.playSfx('unlock');
              game.say('אצבעותייך מוצאות את חור המנעול הנסתר במסגרת. הוא מסתובב — וכל הכנף הזו של הפרגוד נפתחת אחורה אל המשך הגלריה, מאיה.');
              game.refreshScene();
            } else {
              game.playSfx('wrong');
              game.say('אין כאן חור מנעול. השווי את שני חצאי החידה עם השותף לפני שתבחרי.');
            }
          },
        });
      });
    } else {
      spots.push({
        id: 'out', x: leafX(row.findIndex(p => p.id === KEYED)) - LEAF_W / 2, y: LEAF_TOP, w: LEAF_W, h: PLATE.y - 12 - LEAF_TOP, label: 'הכנף הפתוחה של הפרגוד',
        onInteract(game) {
          if (isWaking() && !game.journal.has('shard_i')) { game.say('שבר מראה תקוע מאחורי הדיוקן הגדול שעל הקיר הימני — קחי אותו לפני שתצאי.'); return; }
          game.completeRoom({ delay: 600 });
        },
      });
    }

    return spots;
  },

  hintContext() { return getRole(); },
  hints() {
    return [
      { text: 'הלוחית שלך מתארת רק חצי מהדמות. הלוחית של השותף מתארת את החצי השני. הדיוקן הנכון הוא זה שעונה על שני הרמזים יחד.', cost: 60 },
      { text: isWaking()
          ? 'החצי שלך: הדמות מחזיקה ציפור שחורה — זו אחת מתוך שתיים. בקשי את החצי של השותף כדי להבחין ביניהן.'
          : 'החצי שלך: הדמות לובשת אפור אבלות — זו אחת מתוך שתיים. בקשי את החצי של השותף כדי להבחין ביניהן.', cost: 120 },
      { text: 'זוהי הגבירה באפור אבלות עם עורב על כתפה (raven, grey) — בחרי בדיוקן הזה.', cost: 240 },
    ];
  },
};
