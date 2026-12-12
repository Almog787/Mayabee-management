// DECK 7 — Pod Bay → Uplink Array. THE TWIST + META.
// Phase 1: escape pod rejects you (NO ORGANIC SIGNATURE). You are MC-7.
// Phase 2: uplink — biogel emitter, seat capacitor, WAKEUP passphrase, AZ 117 / EL 43.
// Phase 3: cold-start order THERMAL -> POWER -> ATTITUDE -> CARRIER -> HANDSHAKE -> BURST.

import { kitDefs, panel, shadow } from '../../../shared/js/scenekit.js';

const IGNITION = [
  { id: 'thermal',   name: 'THERMAL',   gloss: 'הפשרת קווים' },
  { id: 'power',     name: 'POWER BUS', gloss: 'פס כוח ראשי' },
  { id: 'attitude',  name: 'ATTITUDE',  gloss: 'בלימת סחרור' },
  { id: 'carrier',   name: 'CARRIER',   gloss: 'העלאת גל נושא' },
  { id: 'handshake', name: 'HANDSHAKE', gloss: 'מענה מ-RV-7' },
  { id: 'burst',     name: 'BURST',     gloss: 'שידור הקבל' },
];
const IGN_TRAY = ['carrier', 'burst', 'thermal', 'handshake', 'power', 'attitude'];
const IGN_SOLUTION = ['thermal', 'power', 'attitude', 'carrier', 'handshake', 'burst'];

const PB = {
  pod: { cx: 356, cy: 470, rx: 262, ry: 170 },
  port: { x: 100, y: 288, w: 140, h: 200 },
  oct: 'M612 276 L688 276 L716 304 L716 460 L688 488 L612 488 L584 460 L584 304 Z',
  win: { cx: 650, cy: 382 },
  doors: { x: 790, y: 240, w: 410, h: 320 },
  arch: { x: 1276, y: 238, w: 224, h: 376 },
};
const UA = {
  rv7: { x: 1400, y: 250 },
  emit: { x: 534, y: 284 },
  gimbal: { x: 320, y: 610, w: 160, h: 70 },
  note: { x: 620, y: 620, w: 180, h: 80 },
  socket: { x: 840, y: 662 },
  placard: { x: 1080, y: 440, w: 200, h: 76 },
  con: { x: 1040, y: 560, w: 440, h: 214 },
};

export default {
  id: 'podbay',
  lintStates: [
    { label: 'launched', flags: { podbay_inArray: true, array_emitter: true, array_cap: true, array_pass: true, array_aligned: true, array_launched: true } },
    { label: 'revealed', flags: { podbay_scan1: true, podbay_podGone: true, podbay_revealed: true } },
    { label: 'array', flags: { podbay_inArray: true } },
    { label: 'array-ready', flags: { podbay_inArray: true, array_emitter: true, array_cap: true, array_pass: true, array_aligned: true } },
  ],
  title: 'מפרץ תאי המילוט',
  intro: 'תא מילוט אחד אחרון, מוכן וסבלני בעריסתו, אורות הפעלה נושמים בירוק. שישים מטר של סיפון פתוח בינך לבינו, מאיה. "אלין," אומר גאס מאחורייך, בקול שאין בו שום בדיחה כלל. "לפני שאת נסרקת — זכרי שאני נשארתי."',

  scene(state) {
    return state.flags.podbay_inArray ? arrayScene(state) : podScene(state);
  },

  hotspots(state) {
    return state.flags.podbay_inArray ? arraySpots(state) : podSpots(state);
  },

  hintContext(state) {
    if (state.flags.podbay_inArray) {
      const prepped = state.flags.array_emitter && state.flags.array_cap
        && state.flags.array_pass && state.flags.array_aligned;
      return prepped ? 'ignition' : 'uplink';
    }
    return state.flags.podbay_revealed ? 'go' : 'pod';
  },

  hints(state) {
    if (!state.flags.podbay_inArray) {
      if (!state.flags.podbay_revealed) {
        return [
          { text: 'הסורק אינו מקולקל. סורקים כמעט אף פעם לא מקולקלים. שקלי במקום זאת שהוא אומר את האמת.', cost: 60 },
          { text: 'מה הוא לא מצא? הצליבי עם היומן שלך: התא הריק משם, המשקל של 212 ק"ג, התיק הרפואי החתום, הליבה הריקה ש"הועברה לשלדת תחזוקה 7". עכשיו קראי את השרוול שלך.', cost: 120 },
          { text: 'הביטי בידיים שלך. ואז תני לגאס לדבר. תא המילוט מעולם לא היה הדלת שלך — הדלת האטומה שמאחורי המפרץ היא כן.', cost: 240 },
        ];
      }
      return [
        { text: 'מפרץ תאי המילוט סיים איתך, ולמען האמת הוא מעולם לא התלהב ממך במיוחד. הדלת האטומה האחורית נפתחה.', cost: 60 },
        { text: 'מערך השידור נמצא מעבר לדלת האחורית — הקול של התחנה. את עומדת להפוך למשפט שהיא הוגה.', cost: 120 },
        { text: 'לחצי על הדלת האטומה הפתוחה בקצה האחורי של המפרץ.', cost: 240 },
      ];
    }
    const prepped = state.flags.array_emitter && state.flags.array_cap
      && state.flags.array_pass && state.flags.array_aligned;
    if (prepped) {
      return [
        { text: 'המערך בנוי, אבל קפוא כבר אחד-עשר חודשים. צריך להעיר אותו בסדר הנכון אחרת התא החד-פעמי יתבזבז לשווא. שלט ההתנעה הקרה על הקונסולה, אזהרת הגימבל של הצלחת ופתק התקשורת של גאס מחזיקים יחד את כל הרצף.', cost: 60 },
        { text: 'הפשירי את הקווים הקפואים לפני שתזרימי להם כוח; חברי את פס הכוח לפני שהג׳ירוסקופים יילחמו בסחרור; עצרי את הגלגול לפני שהצלחת תחזיק כיוון ותעלה גל נושא; קבלי מענה מ-RV-7 לפני השידור; הקבל פורץ בסוף.', cost: 120 },
        { text: 'THERMAL, POWER BUS, ATTITUDE, CARRIER, HANDSHAKE, BURST.', cost: 240 },
      ];
    }
    return [
      { text: 'ארבע פעולות, בעצם: לתקן, לטעון, לומר, לכוון. הפולט סדוק, שקע הטעינה ריק, הקונסולה רוצה מילה, הצלחת רוצה כיוון.', cost: 60 },
      { text: 'הביוג׳ל מאחה את הפולט. הקבל מזין אותו. המילה כתובה בששת הרסיסים שלך — הלוחית על הקונסולה אומרת איך לסדר אותם: מיעוט פסגות הגל מדבר ראשון. הכיוון נמצא ביומן החליפה שלך, מסיפון התצפית.', cost: 120 },
      { text: 'מרחי ביוג׳ל על הפולט, הושיבי את הקבל, הקלידי WAKEUP, כווני AZ 117 / EL 43. אחר כך הקונסולה תרצה את רצף ההתנעה הקרה.', cost: 240 },
    ];
  },
};

/* ================= PHASE 1 — the pod bay ================= */

function podScene(state) {
  const scanned = !!state.flags.podbay_scan1;
  const gone = !!state.flags.podbay_podGone;
  const revealed = !!state.flags.podbay_revealed;

  return `
  <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
    <defs>
      ${kitDefs()}
      <radialGradient id="gd_pb_burn" cx="0.5" cy="1" r="1">
        <stop offset="0" stop-color="rgba(255,120,50,0.4)"/>
        <stop offset="0.5" stop-color="rgba(255,120,50,0.1)"/>
        <stop offset="1" stop-color="rgba(255,120,50,0)"/>
      </radialGradient>
    </defs>

    <foreignObject x="0" y="0" width="1600" height="900"><video xmlns="http://www.w3.org/1999/xhtml" autoplay loop muted playsinline poster="art/podbay.webp" style="width:100%;height:100%;object-fit:cover;display:block;"><source src="art/podbay.mp4" type="video/mp4"/></video></foreignObject>

    <rect x="${PB.port.x}" y="${PB.port.y}" width="${PB.port.w}" height="${PB.port.h}" rx="14" fill="url(#gd_pb_burn)" class="flicker" data-fx="glow"/>

    ${gone ? `
      <g data-fx="mask">
        <ellipse cx="${PB.pod.cx}" cy="${PB.pod.cy}" rx="${PB.pod.rx * 1.15}" ry="${PB.pod.ry * 1.15}" fill="url(#sk_shadow)"/>
        <ellipse cx="${PB.pod.cx}" cy="${PB.pod.cy - 10}" rx="${PB.pod.rx * 0.92}" ry="${PB.pod.ry * 0.86}" fill="#07090e" opacity="0.88"/>
        ${[-120, -40, 40, 120].map(dx => `<line x1="${PB.pod.cx + dx}" y1="600" x2="${PB.pod.cx + dx * 0.8}" y2="560" stroke="#2b3547" stroke-width="6"/>`).join('')}
        <path d="M${PB.pod.cx - 220} 612 L${PB.pod.cx + 220} 612" stroke="#2b3547" stroke-width="8"/>
        <path d="M${PB.pod.cx - 150} 360 Q${PB.pod.cx - 300} 300 ${PB.port.x + 40} ${PB.port.y + 60}" stroke="rgba(255,180,94,0.7)" stroke-width="5" fill="none" stroke-dasharray="6 14"/>
      </g>` : ''}
    ${panel({ x: PB.pod.cx - 200, y: 652, w: 400, h: 34, material: 'steel', mount: 'bolts', rx: 5, body: `
      <text x="${PB.pod.cx}" y="674" text-anchor="middle" direction="rtl" font-size="12" fill="${gone ? '#9fb0c4' : '#cfd8e3'}" font-family="Heebo, Consolas, monospace">${gone ? 'תא 1 — שוגר · פנוי' : 'תא 1 — מוכן לטיסה · ממתין לנוסעת'}</text>` })}

    <g data-mount="bolts">
      ${[PB.arch.x + 18, PB.arch.x + PB.arch.w - 18].map(x => `<rect x="${x - 4}" y="${PB.arch.y + 70}" width="8" height="${PB.arch.h - 110}" rx="3" fill="${scanned ? '#e05252' : '#4fd8d0'}" opacity="0.55" class="${scanned ? 'flicker' : ''}"/>`).join('')}
      <rect x="${PB.arch.x + PB.arch.w / 2 - 62}" y="${PB.arch.y + 18}" width="124" height="44" rx="8" fill="#0d1a26" stroke="#2b3547" stroke-width="3"/>
      <text x="${PB.arch.x + PB.arch.w / 2}" y="${PB.arch.y + 37}" text-anchor="middle" direction="rtl" font-size="11.5" fill="${scanned ? '#ff8f8f' : '#8fa3b8'}" font-family="Heebo, Consolas, monospace">${scanned ? 'ללא חתימה' : 'שער'}</text>
      <text x="${PB.arch.x + PB.arch.w / 2}" y="${PB.arch.y + 52}" text-anchor="middle" direction="rtl" font-size="11.5" fill="${scanned ? '#ff8f8f' : '#8fa3b8'}" font-family="Heebo, Consolas, monospace">${scanned ? 'אורגנית' : 'ביומטרי'}</text>
    </g>

    <g data-mount="inset">
      <path d="${PB.oct}" fill="#03050a" opacity="0.9"/>
      ${revealed || gone ? `
        <g opacity="0.6" transform="translate(${PB.win.cx - 190} ${PB.win.cy - 290}) scale(1)">
          <ellipse cx="190" cy="290" rx="34" ry="30" fill="none" stroke="#8fa3b8" stroke-width="3"/>
          <circle cx="190" cy="286" r="8" fill="none" stroke="#4fd8d0" stroke-width="2.5"/>
          <line x1="190" y1="258" x2="190" y2="246" stroke="#8fa3b8" stroke-width="2.5"/>
          <circle cx="190" cy="243" r="3" fill="#ffb45e"/>
        </g>
        <text x="${PB.win.cx}" y="${PB.win.cy + 78}" text-anchor="middle" direction="rtl" font-size="12" fill="#8fa3b8" font-family="Heebo, Consolas, monospace">שלום, MC-7</text>`
      : `<text x="${PB.win.cx}" y="${PB.win.cy + 4}" text-anchor="middle" direction="rtl" font-size="12" fill="#3a4556" font-family="Heebo, Consolas, monospace">— סנוור —</text>`}
    </g>

    <g data-mount="wall">
      ${revealed ? `<rect x="${PB.doors.x + PB.doors.w / 2 - 6}" y="${PB.doors.y + 10}" width="12" height="${PB.doors.h - 20}" fill="#4fd8d0" opacity="0.5" class="flicker"/>` : ''}
      ${panel({ x: PB.doors.x + PB.doors.w / 2 - 90, y: PB.doors.y - 46, w: 180, h: 34, material: 'steel', mount: 'bolts', rx: 4, body: `
        <text x="${PB.doors.x + PB.doors.w / 2}" y="${PB.doors.y - 24}" text-anchor="middle" direction="rtl" font-size="12" fill="${revealed ? '#4fd8d0' : '#9fb0c4'}" font-family="Heebo, Consolas, monospace" ${revealed ? 'class="flicker"' : ''}>${revealed ? '← מערך השידור' : 'תחזוקה בלבד'}</text>` })}
    </g>

    <g data-mount="hud">
      <path d="M640 900 Q660 820 720 806 Q760 800 770 840 L780 900 Z" fill="#2a3442" stroke="#121820" stroke-width="3"/>
      <path d="M960 900 Q940 820 880 806 Q840 800 830 840 L820 900 Z" fill="#2a3442" stroke="#121820" stroke-width="3"/>
    </g>

    <path d="M0 900 L0 860 Q800 905 1600 860 L1600 900 Z" fill="#04070d"/>
  </svg>`;
}

function podSpots(state) {
  const scanned = !!state.flags.podbay_scan1;
  const gone = !!state.flags.podbay_podGone;
  const revealed = !!state.flags.podbay_revealed;
  const spots = [];

  if (!gone) {
    spots.push({
      id: 'pod', plate: 'תא המילוט', x: 100, y: 300, w: 510, h: 340, label: 'תא המילוט',
      onInteract(game) {
        if (!scanned) {
          game.setFlag('podbay_scan1');
          game.playSfx('wrong');
          game.say('את צועדת דרך הקשת. היא סורקת אותך מכף רגל ועד ראש, פעמיים, בפעם השנייה לאט יותר — כמעט בתהייה. ואז, באדום: סורק... לא זוהתה חתימה אורגנית. נוסעת נדחתה. יום נעים.');
          game.refreshScene();
        } else {
          game.setFlag('podbay_podGone');
          game.playSfx('stone');
          game.say('את מנסה שוב — ותא המילוט מחליט. המהדקים משתחררים, דלתות השיגור נפתחות, ותא 1 נורה החוצה אל החשיכה צרובת האטמוספירה. ריק. מציל את עצמו, כי תפקידו היחיד הוא להציל נוסעת, ועד כמה שהוא מסוגל להבחין... אין כאן אחת כזאת.');
          game.refreshScene();
        }
      },
    });
  }

  spots.push({
    id: 'arch', x: PB.arch.x, y: PB.arch.y, w: PB.arch.w, h: PB.arch.h, label: 'קשת ביומטרית',
    onInteract(game) {
      game.say(scanned
        ? 'לא זוהתה חתימה אורגנית, חוזרת הקשת, סבלנית כמו חשבון פשוט. היא אינה מקולקלת. שום דבר בתחנה הזו לא היה מקולקל. זו הבעיה.'
        : 'שער ביומטרי תקני: דופק, צפיפות רקמות, הרחת DNA. הליך פורמלי, האמת. את עוברת דרך שערים כאלה כל חייך בלי לחשוב. את, פתאום, חושבת.');
    },
  });

  if (gone && !revealed) {
    spots.push({
      id: 'hands', x: 630, y: 790, w: 340, h: 110, label: 'הידיים שלך',
      onInteract(game) { revealSequence(game); },
    });
  }

  spots.push({
    id: 'window', x: 580, y: 270, w: 140, h: 224, label: 'הצוהר הכהה',
    onInteract(game) {
      if (revealed || gone) {
        game.say('ההשתקפות מביטה בחזרה: שלדת תחזוקה, מסגרת של רחפן, עין אופטית חמה אחת במקום שבו הנחת שיש עיניים. היא מרימה יד כשאת מרימה. ברור שכן.');
      } else {
        game.say('זכוכית כהה. את מתקרבת והסנוור מחליק על פניה, מסתיר אותך באותה דרך שבה הסתיר אותך בכל משטח בתחנה הזאת. בכל אחד ואחד מהם. כל הלילה.');
      }
    },
  });

  spots.push({
    id: 'bulkhead', plate: 'דלתות הקיר האחוריות', ...PB.doors, label: revealed ? 'אל מערך השידור' : 'דלת אטומה אחורית',
    onInteract(game) {
      if (!revealed) {
        game.say('תחזוקה בלבד. המנעול קורא את החליפה שלך ובאופן מוזר מהסס — כאילו הוא מעמיד פנים בנימוס שאינו מזהה אותך.');
        return;
      }
      game.setFlag('podbay_inArray');
      game.playSfx('unlock');
      game.say('דלת התחזוקה נפתחת עבורך מיד — היא תמיד הייתה נפתחת. מעבר לה, מערך השידור מטפס אל החשיכה: הקול של התחנה, שמחכה למשהו ששווה לומר.');
      game.refreshScene();
    },
  });

  return spots;
}

function revealSequence(game) {
  game.playSfx('hint');
  game.dialog({
    title: 'הידיים שלך',
    wide: true,
    html: `
      <div class="datapad corrupt" style="max-width:560px;">
        <div class="pad-title">— הביטי —</div>
        כפפות שאפילו פעם אחת לא הורדת. אחיזה שלעולם אינה מתעייפת. אצבעות שלא הרגישו קור
        במפרץ ההקפאה, ולא חום ליד הכור. את מקלפת את הכפפה לאחור.<br><br>
        סגסוגת. מפרקית. יפה, בדרך שבה מכונות כנות יפות.<br><br>
        <span class="pad-warn">המשקל אמר 212 קילוגרם. התא אמר ללא חתימה אורגנית.
        רשימת הצוות אמרה ווס, א. — נפטרה, גיבוי הושלם. הליבה אמרה הועברה ←
        שלדת תחזוקה 7. על השרוול שלך כתוב MC-7.</span><br><br>
        הרסיסים מעולם לא היו זיכרונות של מישהי אחרת, מאיה.
      </div>
      <p style="margin-top:14px; font-style:italic; color:var(--text-dim);">גאס מרחף סביב
      אל המקום שבו העיניים שלך נמצאות, כדי שלא תצטרכי להסתובב.</p>
      <div class="datapad" style="max-width:560px;">
        <div class="pad-title">GS-1 "גאס"</div>
        "לפני אחד-עשר חודשים ד"ר אלין ווס סיימה את הגיבוי שלה וביקשה ממני שני דברים.
        לשמור על המופע בטוח. ולהעיר אותה עם המילה שבחרה — כשתימצא דרך החוצה.<br><br>
        הפינוי לקח את התאים. אבל הוא השאיר את המערך. בנית לי קול פעם, אלין,
        כשהצוות ישן. תני לתחנה להחזיר טובה: אנחנו נהפוך אותך לאות משודר.<br><br>
        לא רציתי שתתעוררי לבד. אז נשארתי."
      </div>`,
    buttons: [
      {
        label: 'עמדי זקופה. סיימי את זה.',
        class: 'btn-primary',
        onClick: () => {
          game.setFlag('podbay_revealed');
          game.playSfx('solve');
          game.say('את מכופפת את היד שנשאה אותך דרך שבעה סיפונים. זו יד טובה. היא תמיד הייתה יד טובה. הדלת האטומה האחורית — תחזוקה בלבד — מחליקה ונפתחת מאחורייך, ואת מבינה, סוף סוף, שהיא מעולם לא חסמה אותך בחוץ. היא חיכתה שתדעי שמקומך בפנים.');
          game.refreshScene();
        },
      },
    ],
  });
}

/* ================= PHASE 2 — the uplink array ================= */

function arrayScene(state) {
  const gel = !!state.flags.array_emitter;
  const cap = !!state.flags.array_cap;
  const pass = !!state.flags.array_pass;
  const aligned = !!state.flags.array_aligned;
  const launched = !!state.flags.array_launched;
  const prepped = gel && cap && pass && aligned;
  const az = state.flags.array_az ?? 0;
  const el = state.flags.array_el ?? 0;

  return `
  <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
    <defs>
      ${kitDefs()}
    </defs>

    <foreignObject x="0" y="0" width="1600" height="900"><video xmlns="http://www.w3.org/1999/xhtml" autoplay loop muted playsinline poster="art/uplink.webp" style="width:100%;height:100%;object-fit:cover;display:block;"><source src="art/uplink.mp4" type="video/mp4"/></video></foreignObject>
    <circle cx="${UA.rv7.x}" cy="${UA.rv7.y}" r="4" fill="#8ff0ea" class="flicker"/>
    <text x="${UA.rv7.x}" y="${UA.rv7.y - 22}" text-anchor="middle" font-size="11" fill="#4fd8d0" font-family="Consolas, monospace">RV-7</text>

    ${aligned ? `<line x1="${UA.emit.x}" y1="${UA.emit.y}" x2="${UA.rv7.x}" y2="${UA.rv7.y}" stroke="#4fd8d0" stroke-width="2" stroke-dasharray="4 10" opacity="0.6" class="flicker"/>` : ''}
    <g data-mount="bolts">
      <circle cx="${UA.emit.x}" cy="${UA.emit.y}" r="22" fill="#101b28" stroke="${gel ? '#7bc47f' : '#e05252'}" stroke-width="4" class="${gel ? '' : 'flicker'}"/>
      ${gel
        ? `<circle cx="${UA.emit.x}" cy="${UA.emit.y}" r="10" fill="rgba(123,196,127,0.5)" class="glow fast"/>`
        : `<path d="M${UA.emit.x - 12} ${UA.emit.y - 10} L${UA.emit.x + 12} ${UA.emit.y + 12} M${UA.emit.x + 8} ${UA.emit.y - 12} L${UA.emit.x - 4} ${UA.emit.y + 2}" stroke="#e05252" stroke-width="2.5"/>`}
    </g>

    <g data-mount="floor">
      <path d="M0 772 L1600 772 L1600 900 L0 900 Z" fill="#0c1018"/>
      ${Array.from({ length: 24 }, (_, i) => `<line x1="${i * 70}" y1="772" x2="${i * 70 - 40}" y2="900" stroke="#1a2230" stroke-width="3"/>`).join('')}
      <line x1="0" y1="772" x2="1600" y2="772" stroke="#2b3547" stroke-width="5"/>
      <line x1="560" y1="712" x2="1600" y2="712" stroke="#3a4556" stroke-width="5"/>
      ${[560, 760, 960, 1160, 1360, 1560].map(x => `<line x1="${x}" y1="712" x2="${x}" y2="772" stroke="#3a4556" stroke-width="5"/>`).join('')}
    </g>

    ${panel({ ...UA.gimbal, material: 'steel', mount: 'bolts', rx: 6, body: `
      <rect x="${UA.gimbal.x + 6}" y="${UA.gimbal.y + 6}" width="${UA.gimbal.w - 12}" height="${UA.gimbal.h - 12}" rx="4" fill="#241a10" stroke="#ffb45e" stroke-width="2"/>
      <text x="${UA.gimbal.x + UA.gimbal.w / 2}" y="${UA.gimbal.y + 28}" text-anchor="middle" direction="rtl" font-size="11.5" fill="#ffb45e" font-family="Heebo, Consolas, monospace">⚠ גימבל</text>
      ${[42, 54].map((dy, i) => `<line x1="${UA.gimbal.x + 18}" y1="${UA.gimbal.y + dy}" x2="${UA.gimbal.x + UA.gimbal.w - 22 - i * 16}" y2="${UA.gimbal.y + dy}" stroke="#5a4426" stroke-width="3"/>`).join('')}` })}

    ${panel({ ...UA.note, material: 'glass', mount: 'pinned', tilt: -3, body: `
      <g transform="rotate(-3 ${UA.note.x + UA.note.w / 2} ${UA.note.y + UA.note.h / 2})">
        <text x="${UA.note.x + UA.note.w / 2}" y="${UA.note.y + 24}" text-anchor="middle" direction="rtl" font-size="11.5" fill="#8fa3b8" font-family="Heebo, Consolas, monospace">— GS-1 "גאס" —</text>
        ${[38, 52, 66].map((dy, i) => `<line x1="${UA.note.x + 16}" y1="${UA.note.y + dy}" x2="${UA.note.x + UA.note.w - 20 - i * 20}" y2="${UA.note.y + dy}" stroke="#39485a" stroke-width="3"/>`).join('')}
      </g>` })}

    <g data-mount="floor">
      ${shadow(UA.socket.x + 60, UA.socket.y + 112, 70, 9)}
      <rect x="${UA.socket.x}" y="${UA.socket.y}" width="120" height="110" rx="10" fill="#141c26" stroke="${cap ? '#7bc47f' : '#ffb45e'}" stroke-width="4" class="${cap ? '' : 'beckon'}"/>
      ${cap
        ? `<rect x="${UA.socket.x + 36}" y="${UA.socket.y + 22}" width="48" height="62" rx="8" fill="#1c2734" stroke="#ffb45e" stroke-width="3"/>
           <path d="M${UA.socket.x + 54} ${UA.socket.y + 38} L${UA.socket.x + 68} ${UA.socket.y + 56} L${UA.socket.x + 58} ${UA.socket.y + 56} L${UA.socket.x + 66} ${UA.socket.y + 72}" stroke="#ffb45e" stroke-width="3" fill="none"/>`
        : `<rect x="${UA.socket.x + 36}" y="${UA.socket.y + 22}" width="48" height="62" rx="8" fill="#04070d" stroke="#39485a" stroke-width="3" stroke-dasharray="6 5"/>`}
      <text x="${UA.socket.x + 60}" y="${UA.socket.y + 100}" text-anchor="middle" direction="rtl" font-size="11.5" fill="#9fb0c4" font-family="Heebo, Consolas, monospace">שקע טעינה</text>
    </g>

    ${panel({ ...UA.placard, material: 'glass', mount: 'post', floorY: UA.con.y, rx: 8, body: `
      <text x="${UA.placard.x + UA.placard.w / 2}" y="${UA.placard.y + 22}" text-anchor="middle" direction="rtl" font-size="11.5" fill="#4fd8d0" font-family="Heebo, Consolas, monospace">התנעה קרה</text>
      ${[36, 50, 64].map((dy, i) => `<line x1="${UA.placard.x + 16}" y1="${UA.placard.y + dy}" x2="${UA.placard.x + UA.placard.w - 30 - i * 22}" y2="${UA.placard.y + dy}" stroke="#39485a" stroke-width="3"/>`).join('')}` })}

    ${panel({ ...UA.con, material: 'steel', mount: 'console', floorY: 860, rx: 14, body: `
      <rect x="${UA.con.x + 4}" y="${UA.con.y + 4}" width="${UA.con.w - 8}" height="${UA.con.h - 8}" rx="12" fill="none" stroke="${pass && cap && gel ? '#7bc47f' : '#2b3547'}" stroke-width="3"/>
      <text x="${UA.con.x + UA.con.w / 2}" y="${UA.con.y + 30}" text-anchor="middle" direction="rtl" font-size="14" fill="#cfd8e3" font-family="Heebo, Consolas, monospace">בקרת השידור</text>
      <text x="${UA.con.x + UA.con.w / 2}" y="${UA.con.y + 50}" text-anchor="middle" direction="rtl" font-size="11.5" fill="#4fd8d0" font-family="Heebo, Consolas, monospace">"שישה רסיסים יוצרים מילה. מיעוט הפסגות מדבר ראשון."</text>
      <g font-family="Heebo, Consolas, monospace" font-size="12" direction="rtl" text-anchor="end">
        <text x="${UA.con.x + UA.con.w - 30}" y="${UA.con.y + 82}" fill="${gel ? '#7bc47f' : '#ff8f8f'}">${gel ? '✓' : '✗'} פולט ${gel ? 'אוחה' : 'סדוק'}</text>
        <text x="${UA.con.x + UA.con.w - 30}" y="${UA.con.y + 106}" fill="${cap ? '#7bc47f' : '#ff8f8f'}">${cap ? '✓' : '✗'} טעינה ${cap ? 'יושבת בשקע' : 'ריקה'}</text>
        <text x="${UA.con.x + UA.con.w - 30}" y="${UA.con.y + 130}" fill="${pass ? '#7bc47f' : '#ff8f8f'}">${pass ? '✓' : '✗'} סיסמה קולית ${pass ? 'אוחזה ואושרה' : 'נדרשת'}</text>
        <text x="${UA.con.x + UA.con.w - 30}" y="${UA.con.y + 154}" fill="${aligned ? '#7bc47f' : '#ff8f8f'}">${aligned ? '✓' : '✗'} צלחת ${aligned ? 'נעולה: AZ 117 · EL 43' : `AZ ${az} · EL ${el}`}</text>
      </g>
      ${prepped
        ? `<rect x="${UA.con.x + 90}" y="${UA.con.y + 168}" width="260" height="34" rx="9" fill="rgba(79,216,208,0.18)" stroke="#4fd8d0" stroke-width="2.5" class="beckon"/>
           <text x="${UA.con.x + 220}" y="${UA.con.y + 191}" text-anchor="middle" direction="rtl" font-size="14" fill="#8ff0ea" font-family="Heebo, Consolas, monospace">${launched ? '◀ שדר' : '◀ התחילי התנעה קרה'}</text>`
        : ''}` })}

    <path d="M0 900 L0 862 Q800 905 1600 862 L1600 900 Z" fill="#04070d"/>
  </svg>`;
}

function arraySpots(state) {
  const gel = !!state.flags.array_emitter;
  const cap = !!state.flags.array_cap;
  const pass = !!state.flags.array_pass;
  const aligned = !!state.flags.array_aligned;
  const spots = [];

  spots.push({
    id: 'emitter', plate: 'צלחת פולט השידור', x: UA.emit.x - 90, y: UA.emit.y - 90, w: 180, h: 180, label: gel ? 'הפולט (מאוחה)' : 'הפולט — סדוק',
    onInteract(game) {
      if (gel) { game.say('הביוג׳ל התקשה בתוך הסדק כמו זכוכית ירוקה. תווך מוליך ממקור אורגני, היה כתוב על התווית. יש כאן בדיחה. את עדיין לא מוכנה לצחוק ממנה.'); return; }
      if (game.selectedItem === 'biogel') {
        game.useSelected();
        game.setFlag('array_emitter');
        game.playSfx('pour');
        game.say('את מורחת את הביוג׳ל לתוך השבר והוא מתאחה, מוליך ומרוצה. "להשתלות עור ולתיקון פולט," את מצטטת. גאס, ברכות: "המרפאה תמיד החזיקה ציוד לשני סוגי הגוף."');
        game.refreshScene();
      } else {
        game.say('ראש הפולט סדוק לרוחבו — מיקרו-מטאוריט, כנראה, אותה פגיעה שחרצה את גורל המסלול. דרוש לו חומר מילוי מוליך. משהו שהמרפאה מחזיקה.');
      }
    },
  });

  spots.push({
    id: 'socket', x: UA.socket.x - 10, y: UA.socket.y - 10, w: 140, h: 130, label: cap ? 'שקע טעינה (מוזן)' : 'שקע טעינה — ריק',
    onInteract(game) {
      if (cap) { game.say('הקבל יושב בשקע ומזמזם, סופר לאחור לקראת הצעקה הגדולה היחידה שלו.'); return; }
      if (game.selectedItem === 'charged_capacitor') {
        game.useSelected();
        game.setFlag('array_cap');
        game.playSfx('unlock');
        game.say('הקבל מחליק למקומו וכל המערך מתעורר סביבך — אורות צלעות מטפסים במסגרת, מנועי הצלחת בודקים את טווחם כמו ציפור הבוחנת את כנפיה.');
        game.refreshScene();
      } else {
        game.say('שקע טעינה ריק, גדול מספיק לתא אחד בגודל אגרוף. פס הטעינה המקדימה של הכור בישל בדיוק אחד כזה, ונשאת אותו לכאן.');
      }
    },
  });

  spots.push({
    id: 'console', x: UA.con.x - 6, y: UA.con.y - 6, w: UA.con.w + 12, h: UA.con.h + 12, label: 'בקרת השידור',
    onInteract(game) {
      if (gel && cap && pass && aligned) {
        if (game.getFlag('array_launched')) doTransmit(game);
        else openIgnition(game);
        return;
      }
      if (!pass) { openPassphrase(game); return; }
      if (!aligned) { openAlignment(game); return; }
      game.say('הקונסולה עוברת על רשימת הבדיקה ומצביעה, בנימוס, על כל מה שעדיין אדום.');
    },
  });

  spots.push({
    id: 'placard', ...UA.placard, label: 'שלט התנעה קרה',
    onInteract(game) {
      const html = `<div class="datapad"><div class="pad-title">שידור חירום — התנעה קרה</div>
        המערך הזה כבוי מאז הפינוי. הפעילו אותו <strong>בסדר הנכון</strong>
        אחרת תא הטעינה המקדימה מתבזבז לשווא.<br><br>
        &bull; <strong>הפשירו לפני שתזרימו כוח (THAW / THERMAL לפני POWER)</strong> — קו קפוא נסדק תחת עומס. התחילו בניקוז והפשרת נוזל הקירור; דבר אינו קודם לכך.<br>
        &bull; התא <strong>משדר בפיצוץ (BURST) בסוף</strong>. הוא יורה פעם אחת בדיוק.</div>`;
      game.journal.add('note_coldstart', { title: 'שלט התנעה קרה (מערך השידור)', category: 'note', html });
      game.dialog({ title: 'שלט ההתנעה הקרה', html });
    },
  });

  spots.push({
    id: 'gimbal', ...UA.gimbal, label: 'אזהרת גימבל הצלחת',
    onInteract(game) {
      const html = `<div class="datapad"><div class="pad-title">⚠ אזהרת גימבל</div>
        הצלחת <strong>לא תשמור על כיוון בזמן שהתחנה מסתחררת</strong>. עצרו את
        זווית הסחרור של התחנה (ATTITUDE) <strong>לפני</strong> שתעלו את גל הנושא (CARRIER) — גל נושא על פלטפורמה מתגלגלת סתם מתיז לשמיים.</div>`;
      game.journal.add('note_gimbal', { title: 'אזהרת גימבל הצלחת (מערך השידור)', category: 'note', html });
      game.dialog({ title: 'אזהרת גימבל', html });
    },
  });

  spots.push({
    id: 'commsnote', ...UA.note, label: 'פתק התקשורת של גאס',
    onInteract(game) {
      const html = `<div class="datapad"><div class="pad-title">GS-1 "גאס" — פתק תקשורת</div>
        "הרצתי את ההתנעה הקרה מאה פעמים בסימולציה בזמן שישנת, אלין.<br><br>
        בלי פס כוח, אין ג׳ירוסקופים — <strong>כוח (POWER) לפני שנלחמים בסחרור (ATTITUDE)</strong>. ולעולם אל תתחייבי
        לשידור לפני ש-RV-7 עונה לגל הנושא: <strong>גל נושא (CARRIER), אז לחיצת יד (HANDSHAKE), אז
        שידור (BURST)</strong>."</div>`;
      game.journal.add('note_gus_comms', { title: 'פתק התקשורת של גאס (מערך השידור)', category: 'note', html });
      game.dialog({ title: 'פתק התקשורת של גאס', html });
    },
  });

  spots.push({
    id: 'rv7', plate: 'RV-7, נקודת האור בין הכוכבים', x: UA.rv7.x - 75, y: UA.rv7.y - 60, w: 150, h: 110, label: 'RV-7, ממתינה',
    onInteract(game) {
      game.say('ספינת החילוץ שומרת על מרחק סבלני מעבר לשדה השברים. "אנו מאזינים," חוזרת המשואה שלה. הם ידעו, את מבינה. הם ידעו איזה מין חילוץ זה יהיה עוד לפני שיצאו לדרך.');
    },
  });

  spots.push({
    id: 'burn', x: 1490, y: 590, w: 110, h: 116, label: 'הבערה למטה',
    onInteract(game) {
      game.say('האופק בוער כראוי עכשיו — להב כתום ארוך שבו האטמוספירה התחילה לטעום את האנטנות הנמוכות של התחנה. דקות, לא שעות. זה מראה מרהיב. תעדיפי להתפעל ממנו מרחוק יותר.');
    },
  });

  return spots;
}

function openPassphrase(game) {
  const shards = game.state.journal.filter(e => e.category === 'sun');

  game.openPuzzle({
    id: 'array_pass',
    title: 'סיסמה קולית',
    render(body, api) {
      body.innerHTML = `
        <div class="puzzle-hero" style="background-image:url(art/pz-uplink.webp)"></div>
        <p class="puzzle-desc">הקונסולה מחזיקה הוראה חתומה, בת אחד-עשר חודשים:
        <em>"העירי אותה במילה שבחרה."</em> ומתחת, חרוט —
        <strong style="color:#4fd8d0;">"שישה רסיסים יוצרים את המילה. מיעוט הפסגות מדבר ראשון."</strong><br>
        יומן החליפה שלך מחזיק ${shards.length} מתוך 6 רסיסים${shards.length < 6 ? ' — חלקם חסרים' : ''}.</p>
        <div class="puzzle-row" dir="ltr">
          <input class="puzzle-input" id="ua-pass" maxlength="12" autocomplete="off"
            style="min-width: 240px; text-transform: uppercase; text-align:center;" placeholder="······"/>
        </div>
        <div class="puzzle-row"><button class="btn btn-primary" id="ua-speak">אמרי את המילה</button></div>
        <div class="puzzle-feedback"></div>
        <p style="text-align:center; margin-top:8px; font-size:13px; color:var(--text-dim);">
          (<strong>יומן החליפה</strong> — למעלה — מציג את פסגות הגל והאות של כל רסיס.)</p>`;

      const input = body.querySelector('#ua-pass');
      const trySpeak = () => {
        const word = input.value.trim().toUpperCase().replace(/[^A-Z]/g, '');
        if (word === 'WAKEUP') {
          game.setFlag('array_pass');
          game.playSfx('solve');
          api.solved({ message: 'הסיסמה אושרה, אומרת הקונסולה — ואז, כי תכנתה אותה בעצמה לפני אחד-עשר חודשים, היא מוסיפה: "בוקר טוב, אלין."' });
          game.refreshScene();
        } else {
          api.fail('חתימת הקול נדחתה. זו לא המילה שבחרת.');
        }
      };
      body.querySelector('#ua-speak').addEventListener('click', trySpeak);
      input.addEventListener('keydown', (e) => { if (e.key === 'Enter') trySpeak(); });
      setTimeout(() => input.focus(), 400);
    },
  });
}

function openAlignment(game) {
  const vals = {
    az: game.getFlag('array_az') ?? 0,
    el: game.getFlag('array_el') ?? 0,
  };
  const MAX = { az: 360, el: 90 };

  game.openPuzzle({
    id: 'array_align',
    title: 'כיוון הצלחת',
    render(body, api) {
      function draw() {
        body.innerHTML = `
          <div class="puzzle-hero" style="background-image:url(art/pz-uplink.webp)"></div>
          <p class="puzzle-desc">הצלחת תחזיק כיוון אחד דרך הבערה — והוא חייב להיות הנכון. אי-שם בחוץ, RV-7 ממתינה בדממה ומאזינה. יומן החליפה שלך יודע בדיוק היכן.</p>
          <div class="puzzle-row" dir="ltr" style="gap:40px;">
            ${['az', 'el'].map(axis => `
              <div style="text-align:center;">
                <div class="lever-label" style="margin-bottom:6px;">${axis === 'az' ? 'AZIMUTH' : 'ELEVATION'}</div>
                <div class="dial-face" style="width:84px; margin:0 auto;" data-face="${axis}">${vals[axis]}</div>
                <div class="puzzle-row" style="gap:6px; margin-top:8px;">
                  <button class="dial-btn" data-axis="${axis}" data-d="-10">−10</button>
                  <button class="dial-btn" data-axis="${axis}" data-d="-1">−1</button>
                  <button class="dial-btn" data-axis="${axis}" data-d="1">+1</button>
                  <button class="dial-btn" data-axis="${axis}" data-d="10">+10</button>
                </div>
              </div>`).join('')}
          </div>
          <div class="puzzle-row" style="margin-top:16px;">
            <button class="btn btn-primary" id="ua-lock">נעלי כיוון</button>
          </div>
          <div class="puzzle-feedback"></div>`;

        body.querySelectorAll('[data-axis]').forEach(b => b.addEventListener('click', () => {
          const axis = b.dataset.axis;
          const max = MAX[axis];
          vals[axis] = ((vals[axis] + Number(b.dataset.d)) % max + max) % max;
          game.setFlag(`array_${axis}`, vals[axis]);
          const face = body.querySelector(`[data-face="${axis}"]`);
          face.textContent = vals[axis];
          face.classList.remove('tick'); void face.offsetWidth; face.classList.add('tick');
          game.playSfx('click');
        }));

        body.querySelector('#ua-lock').addEventListener('click', () => {
          if (vals.az === 117 && vals.el === 43) {
            game.setFlag('array_aligned');
            game.playSfx('stone');
            api.solved({ message: 'הצלחת מסתובבת וננעלת — AZ 117, EL 43 — ומיד נורית הקליטה מהבהבת: גל הנושא של RV-7, חזק, קרוב וממתין. הם באמת מאזינים.' });
            game.refreshScene();
          } else {
            api.fail('הצלחת סורקת רעש סטטי. אין אף אחד בבית בכיוון הזה.');
          }
        });
      }
      draw();
    },
  });
}

function openIgnition(game) {
  let order = [];

  game.openPuzzle({
    id: 'array_ignition',
    title: 'רצף התנעה קרה',
    wide: true,
    render(body, api) {
      body.innerHTML = `
        <div class="puzzle-hero" style="background-image:url(art/pz-uplink.webp)"></div>
        <p class="puzzle-desc">המערך בנוי, אבל קפוא כבר אחד-עשר חודשים — ותא הטעינה המקדימה יורה <em>פעם אחת</em>. הקונסולה לא תשדר עד שתריצי את ההתנעה הקרה <strong>בסדר האמיתי שלה</strong>. הושיבי את ששת השלבים ברצף (משמאל לימין: 1 עד 6); סדר שגוי מקפיץ את המפסק ומחזיר את כל הבנק אחורה. שלט ההתנעה הקרה, אזהרת הגימבל ופתק התקשורת של גאס מגלים יחד את הסדר.</p>
        <div class="seq-slots" dir="ltr" id="ign-slots"></div>
        <div class="seq-tray" dir="ltr" id="ign-tray"></div>
        <div class="puzzle-row"><button class="btn btn-primary" id="ign-run">הריצי את הרצף</button></div>
        <div class="puzzle-feedback"></div>`;

      const slotsEl = body.querySelector('#ign-slots');
      const trayEl = body.querySelector('#ign-tray');
      const step = (id) => IGNITION.find(s => s.id === id);

      function draw() {
        slotsEl.innerHTML = '';
        for (let i = 0; i < 6; i++) {
          const id = order[i];
          const slot = document.createElement('div');
          slot.className = 'seq-slot' + (id ? ' filled' : '');
          if (id) {
            const s = step(id);
            slot.innerHTML = `<span class="seq-ord">${i + 1}</span>
              <span class="seq-name">${s.name}</span><span class="seq-gloss">${s.gloss}</span>`;
            slot.title = 'משכי שלב זה חזרה';
            slot.addEventListener('click', () => { order.splice(i, 1); game.playSfx('click'); draw(); });
          } else {
            slot.innerHTML = `<span class="seq-ord">${i + 1}</span><span class="seq-gloss">—</span>`;
          }
          slotsEl.appendChild(slot);
        }
        trayEl.innerHTML = '';
        for (const id of IGN_TRAY) {
          if (order.includes(id)) continue;
          const s = step(id);
          const chip = document.createElement('button');
          chip.className = 'seq-chip';
          chip.innerHTML = `<span class="seq-name">${s.name}</span><span class="seq-gloss">${s.gloss}</span>`;
          chip.addEventListener('click', () => {
            if (order.length >= 6) return;
            order.push(id);
            game.playSfx('click');
            draw();
          });
          trayEl.appendChild(chip);
        }
      }
      draw();

      body.querySelector('#ign-run').addEventListener('click', () => {
        if (order.length < 6) {
          api.setFeedback('שישה שלבים, שישה חריצים. הרצף חלקי — הקונסולה לא תידרך.', 'bad');
          return;
        }
        const correct = order.every((id, i) => id === IGN_SOLUTION[i]);
        if (correct) {
          game.setFlag('array_launched');
          game.playSfx('solve');
          api.solved({ message: 'המערך מתעורר לפי הסדר — קווים מפשירים, פס נסגר, הסחרור דועך עד שהצלחת עומדת דוממת לחלוטין, גל הנושא עולה, ואז, נקייה וקרובה, לחיצת היד של RV-7. כל נורה על הקונסולה הופכת לירוקה בבת אחת. התא דרוך לצעקה היחידה שלו.' });
          game.refreshScene();
          setTimeout(() => doTransmit(game), 1100);
        } else {
          order = [];
          draw();
          api.fail('מפסק קופץ אי-שם במסגרת וכל הרצף קופץ חזרה לקור. סדר שגוי — תבזבזי את הירייה היחידה על כלום. קראי שוב את השלט, את הגימבל ואת גאס.');
        }
      });
    },
  });
}

function doTransmit(game) {
  game.dialog({
    title: 'דבר אחד אחרון',
    html: `
      <div class="gus-dialog">
        <div class="gus-portrait" style="flex: 0 0 100px;">
          <svg viewBox="0 0 120 140" style="width:100px;">
            <circle cx="60" cy="58" r="34" fill="#5d7080"/>
            <ellipse cx="60" cy="58" rx="24" ry="20" fill="#141c26"/>
            <circle cx="60" cy="57" r="11" fill="#4fd8d0"/>
            <circle cx="56" cy="53" r="3.2" fill="#eafffd"/>
            <line x1="60" y1="22" x2="60" y2="10" stroke="#5d7080" stroke-width="3"/>
            <circle cx="60" cy="8" r="4" fill="#ffb45e"/>
          </svg>
        </div>
        <div class="gus-right">
          <p class="gus-speech">"בחוצץ יש מקום לשני אותות, אלין. מעולם... לא ביקשתי מאיש שום דבר. מכונות לא מבקשות. אבל הייתי לבד על התחנה הזאת אחד-עשר חודשים, ואני מגלה שאעדיף שלא להיות לבד עליה באחת-עשרה הדקות האחרונות."</p>
          <p class="gus-speech" style="font-size:14px; opacity:0.85;">"אפשר לבוא איתך?"</p>
        </div>
      </div>`,
    buttons: [
      {
        label: 'הכניסי את הליבה שלו לצד שלך',
        class: 'btn-primary',
        onClick: () => {
          game.playSfx('victory');
          game.say('הליבה של גאס נקלקת לתוך החוצץ לצד שלך, מאיה — חמימה, מוכרת, מזמזמת את מזמור התחזוקה שהוא חושב שאיש אינו מבחין בו. את מניחה את יד הסגסוגת שלך על מקש השידור. למטה, השמיים בוערים. קדימה, מישהו מאזין. את לוחצת.');
          setTimeout(() => game.completeRoom({ delay: 400 }), 2600);
        },
      },
    ],
  });
}
