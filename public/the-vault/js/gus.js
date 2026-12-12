// Gus's form for THE VAULT: a ferret — the crew's quartermaster, who slips
// through ducts and wall-voids carrying tips, tools, and the odd brass chip
// between stations. Same Gus, new whiskers.

export const GUS = {
  name: 'גאס',
  epithet: 'גאס — החמוס של הצוות, אפסנאי התעלות',
  form: 'ferret',

  portrait(size = 'large') {
    const s = size === 'small' ? '_s' : '';
    return `
    <svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <radialGradient id="gd_gusf_glow${s}" cx="0.5" cy="0.42" r="0.62">
          <stop offset="0" stop-color="rgba(120,240,190,0.34)"/>
          <stop offset="1" stop-color="rgba(120,240,190,0)"/>
        </radialGradient>
        <linearGradient id="gd_gusf_body${s}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#e6ddc9"/>
          <stop offset="0.6" stop-color="#c8bda2"/>
          <stop offset="1" stop-color="#8f8264"/>
        </linearGradient>
      </defs>
      <ellipse cx="60" cy="66" rx="52" ry="56" fill="url(#gd_gusf_glow${s})"/>
      <path d="M60 44 q26 6 26 34 q0 26 -12 40 q-6 8 -14 8 q-10 0 -16 -10 q-8 -14 -8 -34 q0 -32 24 -38 z"
        fill="url(#gd_gusf_body${s})" stroke="#5f5540" stroke-width="2"/>
      <path d="M46 40 q14 -8 28 0 q-2 8 -14 8 q-12 0 -14 -8 z" fill="#4a4030" opacity="0.85"/>
      <ellipse cx="60" cy="36" rx="18" ry="15" fill="url(#gd_gusf_body${s})" stroke="#5f5540" stroke-width="2"/>
      <circle cx="47" cy="26" r="6" fill="#c8bda2" stroke="#5f5540" stroke-width="1.5"/>
      <circle cx="73" cy="26" r="6" fill="#c8bda2" stroke="#5f5540" stroke-width="1.5"/>
      <circle cx="53" cy="35" r="3.4" fill="#20180c"/>
      <circle cx="67" cy="35" r="3.4" fill="#20180c"/>
      <circle cx="54" cy="34" r="1.1" fill="#fff6df"/>
      <circle cx="68" cy="34" r="1.1" fill="#fff6df"/>
      <path d="M60 41 l-4 -3 h8 z" fill="#7a4a4a"/>
      <circle cx="44" cy="92" r="8" fill="#241c08" stroke="#c9a227" stroke-width="2"/>
      <text x="44" y="96" text-anchor="middle" font-size="8" fill="#e8c85a" font-family="Consolas, monospace" font-weight="bold">#</text>
    </svg>`;
  },

  lines: {
    greetings: [
      'התעלות נקיות, המצלמות בלופ, מאיה. מה צריך להעביר, ולמי?',
      'ארבע ידיים הלילה, ואני ביניהן. אמרי לי איפה נתקעת ואריץ מסר.',
      'הקוד שלך נמצא איפשהו במשימה הזאת — פשוט לא מולך. אמרי איפה את ואצביע אצל מי המסך שלו מחזיק אותו.',
      'השתחלתי דרך רווחים צרים יותר מהתוכנית הזאת. שאלי, ואביא מה שחברה לצוות לא מגיעה אליו.',
      'שעון אחד, גלגל אחד, שישה אסימונים. איבדתן את החוט? אשקיע דקה למצוא אותו מחדש — שווה את זה?',
    ],
    stuck: 'עדיין מרחרחת באותה פינה, מאיה. אפשר לשרוף קצת זמן כדי לשחרר את זה — רוצה?',
    noMore: 'זה כל מה שהחדר הזה אוצר. השאר כבר בינך לבין הצוות — דברו.',
    tierNames: ['ציוץ קל', 'ההלשנה', 'כל הקופה'],
    buyLabel: 'שלחי את החמוס',
    farewell: 'חזרה לחלל הקיר, אם כך. שרקי חלש כשתצטרכי מעבר.',
  },
};
