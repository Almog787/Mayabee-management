// Gus's form for THE LOOKING GLASS: the black manor cat — the only creature who
// was never on just one side of the glass. He pads through mirrors as through
// open doors, and has decided both reflections are his responsibility.

export const GUS = {
  name: 'גאס',
  epithet: 'גאס — חתול האחוזה, שחוצה את המראה כרצונו',
  form: 'cat',
  art: new URL('../art/gus.webp', import.meta.url).href,   // photoreal cut-out portrait

  portrait(size = 'large') {
    const s = size === 'small' ? '_s' : '';
    return `
    <svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <radialGradient id="gd_gusc_glow${s}" cx="0.5" cy="0.45" r="0.6">
          <stop offset="0" stop-color="rgba(201,204,214,0.35)"/>
          <stop offset="1" stop-color="rgba(201,204,214,0)"/>
        </radialGradient>
        <linearGradient id="gd_gusc_body${s}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#2a2636"/>
          <stop offset="0.6" stop-color="#181524"/>
          <stop offset="1" stop-color="#0c0a14"/>
        </linearGradient>
      </defs>
      <ellipse cx="60" cy="72" rx="52" ry="58" fill="url(#gd_gusc_glow${s})"/>
      <line x1="60" y1="6" x2="60" y2="134" stroke="#9fa8bd" stroke-width="1.5" opacity="0.35" stroke-dasharray="3 5"/>
      <path d="M40 118 q-26 -6 -22 -34 q3 -18 20 -14 q-10 4 -11 15 q-1 16 15 22 z" fill="url(#gd_gusc_body${s})"/>
      <path d="M60 58 q30 4 30 40 q0 26 -30 30 q-30 -4 -30 -30 q0 -36 30 -40 z" fill="url(#gd_gusc_body${s})" stroke="#0a0810" stroke-width="2"/>
      <path d="M42 44 q0 -20 18 -22 q18 2 18 22 q0 20 -18 24 q-18 -4 -18 -24 z" fill="url(#gd_gusc_body${s})" stroke="#0a0810" stroke-width="2"/>
      <path d="M44 30 l-6 -20 16 10 z" fill="url(#gd_gusc_body${s})" stroke="#0a0810" stroke-width="1.5"/>
      <path d="M76 30 l6 -20 -16 10 z" fill="url(#gd_gusc_body${s})" stroke="#0a0810" stroke-width="1.5"/>
      <path d="M45 27 l-3 -11 8 6 z" fill="#5a4a52"/>
      <path d="M75 27 l3 -11 -8 6 z" fill="#5a4a52"/>
      <ellipse cx="52" cy="42" rx="6" ry="8" fill="#b7e04a"/>
      <ellipse cx="68" cy="42" rx="6" ry="8" fill="#b7e04a"/>
      <path d="M52 36 v12 M68 36 v12" stroke="#111" stroke-width="2.4"/>
      <circle cx="53.5" cy="39" r="1.4" fill="#fff" opacity="0.9"/>
      <circle cx="69.5" cy="39" r="1.4" fill="#fff" opacity="0.9"/>
      <path d="M57 52 l6 0 -3 4 z" fill="#c98a9a"/>
      <path d="M60 56 v4 M60 58 q-5 3 -9 2 M60 58 q5 3 9 2" stroke="#0a0810" stroke-width="1.4" fill="none"/>
      <g stroke="#c9ccd6" stroke-width="1" opacity="0.7">
        <line x1="50" y1="55" x2="28" y2="52"/><line x1="50" y1="58" x2="30" y2="60"/>
        <line x1="70" y1="55" x2="92" y2="52"/><line x1="70" y1="58" x2="90" y2="60"/>
      </g>
      <circle cx="28" cy="52" r="1.6" fill="#e8ebf2"/>
    </svg>`;
  },

  lines: {
    greetings: [
      'מררפ. מאיה, אני נמצא בשני צדי הזכוכית בו-זמנית — המקום ההגיוני היחיד להיות בו. שאלי.',
      'אתן שתי מחציות של השתקפות אחת הלילה. אני התפר שביניהן. מה צריך להעביר לצד השני?',
      'השקפתי על הבית הזה מתוך המראות שלו במשך תשע נשמות. שום דבר כאן לא מפתיע אותי. שאלי.',
      'השותפה שלך רואה מה שאת לא רואה, ולהפך. אני רואה את שני הצדדים. דברי.',
      'הזכוכית נהיית דקה לקראת שחר. עדיף שלא נהיה עדיין באמצע ויכוח אז. איך אפשר לעזור, מאיה?',
    ],
    stuck: 'עדיין חובטת באותו חוט, מאיה. מקסים, אבל המראה אינה סבלנית. שאוציא כמה דקות עבורך?',
    noMore: 'זה כל מה שהחדר הזה לוחש. השאר כבר בינך לבין הצד השני של הזכוכית.',
    tierNames: ['מצמוץ איטי', 'ריח השביל', 'כל הדרך החוצה'],
    buyLabel: 'פתי את החתול',
    farewell: 'אהיה כאן, בתוך הכסף, איפה שהנקודות החמות. קראי לי כשתצטרכי לחצות.',
  },
};
