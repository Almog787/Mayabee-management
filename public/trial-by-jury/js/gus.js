// Gus's form for TRIAL BY JURY: a golden tamarin — the same advocate from The
// Wild Court, now grown into clerk of the court. He carries a word between
// witnesses where the rules forbid them to confer directly. Same Gus, a robe of
// office and a small brass bell.

export const GUS = {
  name: 'גאס',
  epithet: 'גאס — טמרין זהוב, כעת רשם בית המשפט של הפרא',
  form: 'tamarin',

  portrait(size = 'large') {
    const s = size === 'small' ? '_s' : '';
    return `
    <svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <radialGradient id="gd_gust_glow${s}" cx="0.5" cy="0.42" r="0.62">
          <stop offset="0" stop-color="rgba(230,209,106,0.4)"/>
          <stop offset="1" stop-color="rgba(230,209,106,0)"/>
        </radialGradient>
        <linearGradient id="gd_gust_fur${s}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#f0c65a"/>
          <stop offset="0.6" stop-color="#d99a2f"/>
          <stop offset="1" stop-color="#a56a1c"/>
        </linearGradient>
      </defs>
      <ellipse cx="60" cy="66" rx="52" ry="56" fill="url(#gd_gust_glow${s})"/>
      <circle cx="60" cy="52" r="34" fill="url(#gd_gust_fur${s})" opacity="0.55"/>
      <path d="M60 46 q20 6 20 34 q0 24 -20 30 q-20 -6 -20 -30 q0 -28 20 -34 z" fill="url(#gd_gust_fur${s})" stroke="#7a4e14" stroke-width="2"/>
      <path d="M42 80 q18 10 36 0 l4 26 q-22 12 -44 0 z" fill="#2c3826" stroke="#1a2416" stroke-width="1.5"/>
      <circle cx="60" cy="46" r="18" fill="#3a2a16"/>
      <ellipse cx="60" cy="48" rx="12" ry="13" fill="#e9d9b8"/>
      <circle cx="54" cy="46" r="3" fill="#20140a"/>
      <circle cx="66" cy="46" r="3" fill="#20140a"/>
      <circle cx="54.8" cy="45" r="1" fill="#fff"/>
      <circle cx="66.8" cy="45" r="1" fill="#fff"/>
      <path d="M60 52 q-3 4 0 6 q3 -2 0 -6z" fill="#5a3a1c"/>
      <path d="M40 96 q-6 0 -6 6 q0 5 6 5 q6 0 6 -5 q0 -6 -6 -6z" fill="#c9a227" stroke="#7a5f18" stroke-width="1.2"/>
      <circle cx="40" cy="109" r="1.6" fill="#7a5f18"/>
    </svg>`;
  },

  lines: {
    greetings: [
      'התקנות אוסרות עליכם העדים להתייעץ בחשאי, מאיה — אז בית המשפט מינה אותי להעביר מילה ביניכם. מה חסר בעדות שלך?',
      'ייצגתי פעם בצמרות העצים האלה; כיום אני מנהל את הפרוטוקול. אמרי איפה יש חור בסיפור שלך ואמצא מי ראה זאת.',
      'כל עד רואה רק את הלילה שלו. כס השיפוט רואה את ארבעתם יחד — וגם אני, בדרכי. שאלי.',
      'אחד מארבעת העדים משקר. אסור לי לומר מי, אבל אוכל להעביר את האמיתות שידחקו את השקרן לפינה. דברי.',
      'צלצלי בפעמון ואני מתייצב, מאיה. איזה נתון נשמט מהדיווח שלך?',
    ],
    stuck: 'בית המשפט ימתין רגע בזמן שאביא לך את קצה החוט שנפל לך — שאביא?',
    noMore: 'זה כל מה שהחלק הזה של המשפט אוצר. השאר הוא עדות — דברי על כך עם שאר העדים.',
    tierNames: ['נקישת פעמון', 'נקודת הסדר', 'הממצא הגלוי'],
    buyLabel: 'צלצלי לרשם',
    farewell: 'אני חוזר לפרוטוקול. צלצלי כשהמשפט יתהפך עלייך שוב.',
  },
};
