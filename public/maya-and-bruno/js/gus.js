// Bruno the Tuxedo Cat — companion & guide for MAYA & BRUNO.
// Sleek black-and-white tuxedo coat, bright emerald eyes, crisp white whiskers,
// and a silver crescent collar tag.

export const GUS = {
  name: 'ברונו',
  epithet: 'ברונו, חתול הטוקסידו של מאיה — שומר הלילה עם עין ירוקה וחוש שישי למנעולים',
  form: 'tuxedo-cat',

  portrait(size = 'large') {
    const s = size === 'small';
    const id = s ? '_s' : '';
    return `
    <svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <radialGradient id="br_glow${id}" cx="0.5" cy="0.45" r="0.6">
          <stop offset="0" stop-color="rgba(110, 224, 148, 0.38)"/>
          <stop offset="1" stop-color="rgba(110, 224, 148, 0)"/>
        </radialGradient>
        <linearGradient id="br_fur${id}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#1e222b"/>
          <stop offset="1" stop-color="#0b0d12"/>
        </linearGradient>
      </defs>
      <ellipse cx="60" cy="74" rx="54" ry="58" fill="url(#br_glow${id})"/>
      <!-- tail curl -->
      <path d="M84 116 Q106 108 104 86 Q102 74 92 78" fill="none" stroke="#11141c" stroke-width="8" stroke-linecap="round"/>
      <circle cx="92" cy="78" r="4" fill="#f3f5fa"/>
      <!-- tuxedo body -->
      <path d="M32 126 Q34 80 60 80 Q86 80 88 126 Z" fill="url(#br_fur${id})" stroke="#2f3646" stroke-width="2"/>
      <!-- crisp white chest bib -->
      <path d="M47 84 Q60 100 73 84 L68 126 L52 126 Z" fill="#f2f4f8"/>
      <!-- silver collar & bell -->
      <path d="M42 82 Q60 90 78 82" fill="none" stroke="#4f83b8" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="60" cy="88" r="5.5" fill="#f2d774" stroke="#8a6a15" stroke-width="1.4"/>
      <!-- ears -->
      <path d="M34 52 L28 20 L52 38 Z" fill="#141720" stroke="#2f3646" stroke-width="2" stroke-linejoin="round"/>
      <path d="M86 52 L92 20 L68 38 Z" fill="#141720" stroke="#2f3646" stroke-width="2" stroke-linejoin="round"/>
      <path d="M36 46 L33 28 L47 39 Z" fill="#cfa2a6" opacity="0.75"/>
      <path d="M84 46 L87 28 L73 39 Z" fill="#cfa2a6" opacity="0.75"/>
      <!-- head -->
      <ellipse cx="60" cy="58" rx="28" ry="24" fill="url(#br_fur${id})" stroke="#2f3646" stroke-width="2"/>
      <!-- white tuxedo muzzle blaze -->
      <path d="M60 54 L54 64 Q44 68 44 74 Q60 82 76 74 Q76 68 66 64 Z" fill="#f3f5fa"/>
      <!-- emerald eyes -->
      <ellipse cx="47" cy="54" rx="5.5" ry="6.2" fill="#6de38e" stroke="#0d1a12" stroke-width="1.2"/>
      <ellipse cx="73" cy="54" rx="5.5" ry="6.2" fill="#6de38e" stroke="#0d1a12" stroke-width="1.2"/>
      <ellipse cx="47" cy="54" rx="2" ry="4.5" fill="#090b0f"/>
      <ellipse cx="73" cy="54" rx="2" ry="4.5" fill="#090b0f"/>
      <circle cx="45.5" cy="52" r="1.4" fill="#ffffff"/>
      <circle cx="71.5" cy="52" r="1.4" fill="#ffffff"/>
      <!-- pink nose & smile -->
      <polygon points="57,63 63,63 60,67" fill="#d98b94"/>
      <path d="M55 70 Q60 73 65 70" fill="none" stroke="#3b3f4a" stroke-width="1.4" stroke-linecap="round"/>
      <!-- crisp white whiskers -->
      <g stroke="#e8ecf5" stroke-width="1.3" stroke-linecap="round" opacity="0.9">
        <line x1="42" y1="65" x2="18" y2="62"/>
        <line x1="42" y1="69" x2="17" y2="70"/>
        <line x1="44" y1="73" x2="21" y2="77"/>
        <line x1="78" y1="65" x2="102" y2="62"/>
        <line x1="78" y1="69" x2="103" y2="70"/>
        <line x1="76" y1="73" x2="99" y2="77"/>
      </g>
    </svg>`;
  },

  lines: {
    greetings: [
      'מייאו שקט, מאיה. את מחזיקה את הפנס ואני שומר על השפם יבש — יחד נפתח כל דלת בחצר.',
      'שימי לב לפרטים הקטנים על הקירות. חתולי טוקסידו רואים בחושך מה שאחרים מפספסים.',
      'אם תצטרכי רמז, אני אלחש לך — רק זכרי שכל לחישה עולה קצת זמן מהשעון של חצות.',
      'אל תדאגי מהמנעולים. לכל בריח בשכונה הזו יש סוד שכתוב ממש מול העיניים.',
      'הכפפות הלבנות שלי נקיות והאוזניים זקופות. קדימה, מאיה — הביתה מחכים לנו.',
    ],
    stuck: 'צריכה כיוון, מאיה? אני יכול לרמוז לך בעדינות — כל רמז מקצר מעט את זמן הלילה. מה תבחרי?',
    noMore: 'זה כל מה שאני מצליח להריח כאן, מאיה. השאר נמצא ממש מולך בסצנה.',
    tierNames: ['קריצה קלה', 'השיטה', 'הפתרון'],
    buyLabel: 'בקשי מברונו',
    farewell: 'כמו שתרצי, מאיה. אני מחכה כאן, זנב זקוף ועיניים ירוקות עלייך.',
  },
};
