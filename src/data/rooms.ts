// לוח הבקרה מונע כולו מתוך קובץ נתונים זה — מהדורת שחקנית יחידה למאיה שקד והחתול ברונו.
// האתר נבנה על ידי Almog787.
// יכולת דו-שחקניות / קבוצתית שמורה בקוד המשחקים (באמצעות הוספת ?coop=1 לכתובת החדר) ומוסתרת מהאתר.

export type Mode = 'single' | 'duo' | 'group';

export interface Room {
  id: string;
  mode: Mode;
  status: 'live' | 'concept';
  kicker: string;
  title: string;
  blurb: string;
  teaser: string;
  chips: string[];
  gusChip: string;
  art: string;

  // Live rooms only:
  href?: string;
  cta?: string;
  saveKey?: string;
  freshText?: string;
}

export interface Section {
  mode: Mode;
  title: string;
  sub: string;
  how: string;
  count?: string;
}

export const rooms: Room[] = [
  {
    id: 'maya-and-bruno',
    mode: 'single',
    status: 'live',
    kicker: 'הפקה מקורית · סיפור הדגל',
    title: 'תעלומת בית מס׳ 13 — ליל חצר הירח',
    blurb:
      'בשעה 23:45 ננעל בית מס׳ 13 מבפנים והפעיל את מבחן העוצר של סבתא אלה: ארבעת חותמות הכסף של ברונו התפזרו בין החצר, החממה, המרתף וגג הרעפים. התמודדו עם סחלב ממלמל, בקבוקי חלב מצלצלים וחתול טוקסידו חד־לשון בדרך חזרה הביתה.',
    teaser: 'מבחן העוצר של בית מס׳ 13: הציתו פנסים, שקלו מאזניים, האזינו לבקבוקים ואספו ארבעה חותמות כסף.',
    chips: ['הפקה מקורית', '5 מרחבים', 'חידות אינטראקטיביות'],
    gusChip: '🐈‍⬛ ברונו, שומר הסף של בית 13',
    art: 'maya-and-bruno',
    href: 'maya-and-bruno/',
    cta: 'התחילי את סיפור הדגל',
    saveKey: 'maya-and-bruno-save-v1',
    freshText: 'טרם שוחק — תיבת הדואר של בית מס׳ 13 ממתינה ליד השער.',
  },
  {
    id: 'pilgrims-road',
    mode: 'single',
    status: 'live',
    kicker: 'פרק I · ימי הביניים',
    title: 'דרך העולה לרגל',
    blurb:
      'מאיה שקד וברונו התעוררו נעולים במצודת ויין כשעה לפני עלות השחר. נזיר מת השאיר שביל של שמשות חקוקות באבן — עקבי אחריהן עם ברונו כדי למצוא את הדרך החוצה.',
    teaser: 'מאיה וברונו מול שביל של שמשות אבן במצודה — לפני עלות השחר.',
    chips: ['שחקנית יחידה', '7 אולמות', 'כ־60 דק׳'],
    gusChip: '🐈‍⬛ ברונו, אביר הטוקסידו',
    art: 'pilgrims-road',
    href: 'pilgrims-road/',
    cta: 'היכנסי למצודה',
    saveKey: 'pilgrims-road-save-v1',
    freshText: 'טרם שוחק — הלפיד דולק וברונו על המשמר.',
  },
  {
    id: 'starfall-station',
    mode: 'single',
    status: 'live',
    kicker: 'פרק II · מסלול חלל',
    title: 'תחנת נפילת הכוכבים',
    blurb:
      'מאיה וברונו מתעוררים על תחנת חלל מתפוררת, שישים דקות לפני הכניסה לאטמוספירה. הצוות נעלם, ליבת המערכת נמחקה, וההשתקפות שלך מסתירה סוד שרק ברונו מרגיש.',
    teaser: 'תחנה גוססת בחלל, סוד במחשב ושישים דקות עד האטמוספירה.',
    chips: ['שחקנית יחידה', '7 סיפונים', 'כ־60 דק׳'],
    gusChip: '🐈‍⬛ ברונו, קצין מסלול',
    art: 'starfall-station',
    href: 'starfall-station/',
    cta: 'עלי לתחנה',
    saveKey: 'starfall-station-save-v1',
    freshText: 'טרם שוחק — תא ההקפאה מזמזם.',
  },
  {
    id: 'wild-court',
    mode: 'single',
    status: 'live',
    kicker: 'פרק III · מקדש הג׳ונגל',
    title: 'בית הדין של הפרא',
    blurb:
      'נפלת עם ברונו אל ג׳ונגל שאינו מופיע באף מפה, שבו החיות שופטות — ואת הנאשמת שעומדת לדין, מאיה. שבעה מבחנים עתיקים לפתור לאור עששית לפני רדת הלילה.',
    teaser: 'הג׳ונגל מנהל משפט לילי — מאיה וברונו פותרים שבעה מבחנים.',
    chips: ['שחקנית יחידה', '7 מבחנים', 'פסק דין מפתיע'],
    gusChip: '🐈‍⬛ ברונו, סנגור החצר',
    art: 'wild-court',
    href: 'wild-court/',
    cta: 'היכנסי ליער',
    saveKey: 'wild-court-save-v1',
    freshText: 'טרם שוחק — אבן הטחב ממתינה.',
  },
  {
    id: 'gate-of-life',
    mode: 'single',
    status: 'live',
    kicker: 'פרק IV · רומא העתיקה',
    title: 'שער החיים',
    blurb:
      'במרתפי הקולוסיאום העתיק, מאיה וברונו עולים על עקבותיו של בונה הדלתות שנעלם. שש אסימוני עצם ומנעולים רומיים ממתינים לפני התרועה של משחקי הצהריים.',
    teaser: 'מרתפי הקולוסיאום, שש אסימוני עצם ושער החיים לפני הצהריים.',
    chips: ['שחקנית יחידה', '7 אולמות', 'מאתגר והוגן'],
    gusChip: '🐈‍⬛ ברונו, שומר הקשתות',
    art: 'gate-of-life',
    href: 'gate-of-life/',
    cta: 'רדי להיפוגאום',
    saveKey: 'gate-of-life-save-v1',
    freshText: 'טרם שוחק — הקשתות מחכות.',
  },
  {
    id: 'tomb-of-the-scarab',
    mode: 'single',
    status: 'live',
    kicker: 'פרק V · מצרים העתיקה',
    title: 'קבר החרפושית',
    blurb:
      'מאיה וברונו נלכדו בתוך פירמידה עתיקה כשהכניסה התמוטטה והאוויר הולך ואוזל. השלימי את טקסי הקבורה, שקלי את הלב מול הנוצה ופענחי את ההירוגליפים לאור היום.',
    teaser: 'פירמידה חתומה, קמע חרפושית מזהב וחמצן שהולך ואוזל.',
    chips: ['שחקנית יחידה', '5 אולמות', 'כ־30 דק׳'],
    gusChip: '🐈‍⬛ ברונו, שומר החרפושית',
    art: 'tomb-of-the-scarab',
    href: 'tomb-of-the-scarab/',
    cta: 'היכנסי לקבר',
    saveKey: 'tomb-of-the-scarab-save-v1',
    freshText: 'טרם שוחק — הנר עוד בוער.',
  },
  {
    id: 'signal-towers',
    mode: 'single',
    status: 'live',
    kicker: 'פרק VI · שחקנית יחידה (2 עמדות)',
    title: 'מגדלי האיתות התאומים',
    blurb:
      'שני מגדלורים על צוקי הסערה וספינה אחת טובעת בערפל. בסרגל המעבר תוכלי לדלג בקלות בין עמדת מאיה במגדל המערבי לעמדת ברונו במגדל המזרחי ולאסוף את כל סמני המצפן.',
    teaser: 'שני מגדלורים בסופה — מאיה וברונו מדלגים בין העמדות ומצילים את הספינה.',
    chips: ['שחקנית יחידה', '7 סצנות', 'מעבר בין 2 מגדלים'],
    gusChip: '🐈‍⬛ ברונו, נווט הצוקים',
    art: 'signal-towers',
    href: 'signal-towers/',
    cta: 'תפסי משמרת',
    saveKey: 'signal-towers-p1-save-v1',
    freshText: 'טרם שוחק — העששיות מחכות בסופה.',
  },
  {
    id: 'looking-glass',
    mode: 'single',
    status: 'live',
    kicker: 'פרק VII · שחקנית יחידה (2 עולמות)',
    title: 'מבעד למראה',
    blurb:
      'באחוזה האמיתית הכול רגיל, ובתוך המראה הכול מופיע הפוך. עברי בלחיצה אחת בין הזווית של מאיה באחוזה לזו של ברונו מעבר לזכוכית הכסופה לפני עלות השחר.',
    teaser: 'מאיה באחוזה וברונו בתוך המראה ההפוכה — לפצח 6 רסיסי כסף.',
    chips: ['שחקנית יחידה', '7 חדרים', 'מעבר בין 2 עולמות'],
    gusChip: '🐈‍⬛ ברונו, חוצה המראות',
    art: 'looking-glass',
    href: 'looking-glass/',
    cta: 'צעדִי למראה',
    saveKey: 'looking-glass-p1-save-v1',
    freshText: 'טרם שוחק — הזכוכית ממתינה.',
  },
  {
    id: 'silent-alarm',
    mode: 'single',
    status: 'live',
    kicker: 'פרק VIII · שחקנית יחידה (2 עמדות)',
    title: 'אזעקה שקטה',
    blurb:
      'שוד מדויק בשליטה מלאה: באולמות המוזיאון הידיים של מאיה על המנעולים, ובוואן האבטחה ברונו עוקב אחרי התוכניות והמצלמות. החליפי עמדה למעלה בכל רגע ורוקנו את הכספת.',
    teaser: 'הולכת בין האולמות למצלמות האבטחה — הוציאי את הזמיר בלי אזעקה.',
    chips: ['שחקנית יחידה', '7 סצנות', 'מעבר בין 2 עמדות'],
    gusChip: '🐈‍⬛ ברונו, פורץ התעלות',
    art: 'silent-alarm',
    href: 'silent-alarm/',
    cta: 'צאי למבצע',
    saveKey: 'silent-alarm-p1-save-v1',
    freshText: 'טרם שוחק — המצלמות בלופ.',
  },
  {
    id: 'deep-six',
    mode: 'single',
    status: 'live',
    kicker: 'פרק IX · שחקנית יחידה (2 עמדות)',
    title: 'שישה פאתומים לעומק',
    blurb:
      'מאיה צוללת אל שבר האונייה "קורמורנט" במעמקים, וברונו משגיח על הסונאר והכננת מסירת ההצלה. שלטי בשתי הזוויות מראש המסך, אספי את תגי העומק ועלי בזמן אל האוויר.',
    teaser: 'שבר אונייה במצולות וסירת הצלה למעלה — הרפתקת צלילה מלאה.',
    chips: ['שחקנית יחידה', '7 סצנות', 'מצולות וסיפון'],
    gusChip: '🐈‍⬛ ברונו, שומר החבל',
    art: 'deep-six',
    href: 'deep-six/',
    cta: 'לבשי חליפה',
    saveKey: 'deep-six-p1-save-v1',
    freshText: 'טרם שוחק — החבל מגולגל.',
  },
  {
    id: 'the-vault',
    mode: 'single',
    status: 'live',
    kicker: 'פרק X · שחקנית יחידה (4 עמדות)',
    title: 'הכספת',
    blurb:
      'מבצע הפיצוח השלם בשליטה מלאה: דלגי בקלות בין דלת הכספת, ארון האבטחה, קומת המנהל והוואן שמעבר לרחוב. כל עמדה מחזיקה את הקוד לעמדה הבאה — עד לפתיחת הכספת הגדולה.',
    teaser: 'ארבע זוויות מבט לפריצת הכספת הגדולה — הכול בשליטה של מאיה וברונו.',
    chips: ['שחקנית יחידה', '5 סצנות', 'שליטה ב־4 עמדות'],
    gusChip: '🐈‍⬛ ברונו, אפסנאי התעלות',
    art: 'the-vault',
    href: 'the-vault/',
    cta: 'פתחי במבצע',
    saveKey: 'the-vault-p1-save-v1',
    freshText: 'טרם שוחק — נעילת הזמן דרוכה.',
  },
  {
    id: 'trial-by-jury',
    mode: 'single',
    status: 'live',
    kicker: 'פרק XI · שחקנית יחידה (חקירת 4 עדים)',
    title: 'משפט המושבעים',
    blurb:
      'תעלומת בלשות בבית הדין של הפרא: חקרי בלחיצה אחת את ארבעת העדים (האנפה, השממית, חזיר הבר והתוכי), הצליבי את עדויותיהם יחד עם ברונו וחשפי מי שיקר ומי הגנב האמיתי.',
    teaser: 'ארבע עדויות, סתירה אחת — מאיה וברונו מפענחים את האמת במשפט.',
    chips: ['שחקנית יחידה', '5 סצנות', 'חקירת 4 עדים'],
    gusChip: '🐈‍⬛ ברונו, בלש המשפט',
    art: 'trial-by-jury',
    href: 'trial-by-jury/',
    cta: 'פתחי בחקירה',
    saveKey: 'trial-by-jury-p1-save-v1',
    freshText: 'טרם שוחק — התיק פתוח.',
  },
];

// ארכיון פנימי של הגדרות ריבוי-השחקנים (שמור בקוד דרך ?coop=1 בכל אחד מששת הפרקים הרב-עמדתיים, ומוסתר מממשק האתר)
export const preservedCoopCatalog = [
  { id: 'signal-towers', coopParam: '?coop=1', roles: 2 },
  { id: 'looking-glass', coopParam: '?coop=1', roles: 2 },
  { id: 'silent-alarm', coopParam: '?coop=1', roles: 2 },
  { id: 'deep-six', coopParam: '?coop=1', roles: 2 },
  { id: 'the-vault', coopParam: '?coop=1', roles: 4 },
  { id: 'trial-by-jury', coopParam: '?coop=1', roles: 4 },
  { id: 'two-keys-one-door', status: 'concept', roles: 2 },
  { id: 'blind-cartographer', status: 'concept', roles: 2 },
];

export const sections: Section[] = [
  {
    mode: 'single',
    title: 'כל ההרפתקאות לשחקנית יחידה — מאיה שקד וברונו',
    sub: 'כל 12 חדרי הבריחה באתר הותאמו לשחקנית יחידה עבור מאיה שקד והחתול הטוקסידו שלה ברונו — כולל מעבר חכם בין עמדות בחדרים המורכבים. נבנה על ידי Almog787.',
    how: 'פתחי כל חדר וצאי לדרך לבדך עם ברונו! בחדרים עם כמה נקודות מבט מופיע למעלה סרגל מעבר מהיר שמאפשר לדלג בין העמדות בלחיצה אחת, עם יומן מאוחד ובקשת רמזים מברונו.',
    count: '12 חדרי בריחה פעילים',
  },
];

export const liveRooms = rooms.filter((r) => r.status === 'live');
