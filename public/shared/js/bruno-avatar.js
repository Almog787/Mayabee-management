// Shared SVG portrait generator for Bruno, Maya Shaked's tuxedo cat companion,
// styled per adventure theme while keeping Bruno's signature black coat, white
// tuxedo bib, crisp white whiskers, and bright green eyes.

const THEMES = {
  medieval: { glow: 'rgba(154,196,255,0.42)', collar: '#8b2f2f', badge: 'shield', metal: '#e8c85a' },
  space:    { glow: 'rgba(79,216,208,0.44)',  collar: '#1f6f8b', badge: 'star',   metal: '#7cf0be' },
  jungle:   { glow: 'rgba(130,224,138,0.42)', collar: '#2e6f40', badge: 'leaf',   metal: '#f5c65a' },
  roman:    { glow: 'rgba(255,207,106,0.40)', collar: '#7a2021', badge: 'laurel', metal: '#e8c85a' },
  egypt:    { glow: 'rgba(232,200,90,0.46)',  collar: '#1c4d7a', badge: 'scarab', metal: '#f2d774' },
  coast:    { glow: 'rgba(255,214,140,0.42)', collar: '#2c5364', badge: 'compass',metal: '#f0c85a' },
  mirror:   { glow: 'rgba(201,204,214,0.38)', collar: '#4c4668', badge: 'moon',   metal: '#e8ebf2' },
  heist:    { glow: 'rgba(124,255,178,0.38)', collar: '#1a4a3a', badge: 'key',    metal: '#7cffb2' },
  deep:     { glow: 'rgba(120,214,214,0.42)', collar: '#1b4958', badge: 'anchor', metal: '#e8c85a' },
  vault:    { glow: 'rgba(120,240,190,0.38)', collar: '#2e3848', badge: 'dial',   metal: '#f2d774' },
  court:    { glow: 'rgba(230,209,106,0.42)', collar: '#5c2d16', badge: 'scales', metal: '#f0c65a' },
};

function charmSvg(kind, metal) {
  switch (kind) {
    case 'shield':
      return `<path d="M55 83 H65 V90 Q60 95 55 90 Z" fill="${metal}" stroke="#2b1e08" stroke-width="1.1"/>`;
    case 'star':
      return `<circle cx="60" cy="89" r="5.5" fill="${metal}" stroke="#0d262b" stroke-width="1.2"/>
              <circle cx="60" cy="89" r="2.2" fill="#ffffff"/>`;
    case 'leaf':
      return `<path d="M60 83 Q66 88 60 95 Q54 88 60 83 Z" fill="${metal}" stroke="#1c3b20" stroke-width="1.1"/>`;
    case 'laurel':
      return `<circle cx="60" cy="89" r="5.5" fill="${metal}" stroke="#4a2b09" stroke-width="1.2"/>
              <path d="M56 89 L60 85 L64 89 L60 93 Z" fill="#7a2021"/>`;
    case 'scarab':
      return `<ellipse cx="60" cy="89" rx="4.6" ry="6" fill="${metal}" stroke="#5c4208" stroke-width="1.2"/>
              <line x1="60" y1="84" x2="60" y2="94" stroke="#5c4208" stroke-width="1"/>`;
    case 'compass':
      return `<circle cx="60" cy="89" r="5.8" fill="${metal}" stroke="#3e2d0b" stroke-width="1.2"/>
              <polygon points="60,84 62,89 60,94 58,89" fill="#1c2f3b"/>`;
    case 'moon':
      return `<circle cx="60" cy="89" r="5.6" fill="#1d2233" stroke="${metal}" stroke-width="1.2"/>
              <path d="M61 85 A4 4 0 1 0 61 93 A3 3 0 1 1 61 85 Z" fill="${metal}"/>`;
    case 'key':
      return `<circle cx="60" cy="87" r="4" fill="none" stroke="${metal}" stroke-width="1.8"/>
              <line x1="60" y1="91" x2="60" y2="97" stroke="${metal}" stroke-width="1.8"/>`;
    case 'anchor':
      return `<circle cx="60" cy="89" r="5.6" fill="#192830" stroke="${metal}" stroke-width="1.3"/>
              <line x1="60" y1="85" x2="60" y2="93" stroke="${metal}" stroke-width="1.4"/>
              <line x1="57" y1="88" x2="63" y2="88" stroke="${metal}" stroke-width="1.3"/>`;
    case 'dial':
      return `<circle cx="60" cy="89" r="6" fill="#151b26" stroke="${metal}" stroke-width="1.4"/>
              <line x1="60" y1="89" x2="63" y2="85" stroke="${metal}" stroke-width="1.4"/>`;
    case 'scales':
      return `<circle cx="60" cy="89" r="5.8" fill="${metal}" stroke="#3e210b" stroke-width="1.2"/>
              <line x1="56" y1="88" x2="64" y2="88" stroke="#3e210b" stroke-width="1.3"/>`;
    default:
      return `<circle cx="60" cy="89" r="5.5" fill="${metal}" stroke="#8a6a15" stroke-width="1.4"/>`;
  }
}

export function brunoPortrait(themeKey = 'medieval', size = 'large') {
  const t = THEMES[themeKey] || THEMES.medieval;
  const id = `${themeKey}${size === 'small' ? '_s' : '_l'}`;
  return `
  <svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <radialGradient id="br_g_${id}" cx="0.5" cy="0.45" r="0.6">
        <stop offset="0" stop-color="${t.glow}"/>
        <stop offset="1" stop-color="rgba(0,0,0,0)"/>
      </radialGradient>
      <linearGradient id="br_f_${id}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#222733"/>
        <stop offset="1" stop-color="#0b0d13"/>
      </linearGradient>
    </defs>
    <ellipse cx="60" cy="72" rx="54" ry="58" fill="url(#br_g_${id})"/>
    <!-- tail curl with white tip -->
    <path d="M84 116 Q106 108 104 86 Q102 74 92 78" fill="none" stroke="#11141c" stroke-width="8" stroke-linecap="round"/>
    <circle cx="92" cy="78" r="4" fill="#f3f5fa"/>
    <!-- tuxedo body -->
    <path d="M32 126 Q34 80 60 80 Q86 80 88 126 Z" fill="url(#br_f_${id})" stroke="#343c4e" stroke-width="2"/>
    <!-- crisp white chest bib -->
    <path d="M47 84 Q60 100 73 84 L68 126 L52 126 Z" fill="#f2f4f8"/>
    <!-- themed collar + medallion -->
    <path d="M42 82 Q60 90 78 82" fill="none" stroke="${t.collar}" stroke-width="4" stroke-linecap="round"/>
    ${charmSvg(t.badge, t.metal)}
    <!-- ears -->
    <path d="M34 52 L28 20 L52 38 Z" fill="#141720" stroke="#343c4e" stroke-width="2" stroke-linejoin="round"/>
    <path d="M86 52 L92 20 L68 38 Z" fill="#141720" stroke="#343c4e" stroke-width="2" stroke-linejoin="round"/>
    <path d="M36 46 L33 28 L47 39 Z" fill="#cfa2a6" opacity="0.75"/>
    <path d="M84 46 L87 28 L73 39 Z" fill="#cfa2a6" opacity="0.75"/>
    <!-- head -->
    <ellipse cx="60" cy="58" rx="28" ry="24" fill="url(#br_f_${id})" stroke="#343c4e" stroke-width="2"/>
    <!-- white tuxedo muzzle -->
    <path d="M60 54 L54 64 Q44 68 44 74 Q60 82 76 74 Q76 68 66 64 Z" fill="#f3f5fa"/>
    <!-- emerald eyes -->
    <ellipse cx="47" cy="54" rx="5.5" ry="6.2" fill="#6de38e" stroke="#0d1a12" stroke-width="1.2"/>
    <ellipse cx="73" cy="54" rx="5.5" ry="6.2" fill="#6de38e" stroke="#0d1a12" stroke-width="1.2"/>
    <ellipse cx="47" cy="54" rx="2" ry="4.5" fill="#090b0f"/>
    <ellipse cx="73" cy="54" rx="2" ry="4.5" fill="#090b0f"/>
    <circle cx="45.5" cy="52" r="1.4" fill="#ffffff"/>
    <circle cx="71.5" cy="52" r="1.4" fill="#ffffff"/>
    <!-- pink nose & mouth -->
    <polygon points="57,63 63,63 60,67" fill="#d98b94"/>
    <path d="M55 70 Q60 73 65 70" fill="none" stroke="#3b3f4a" stroke-width="1.4" stroke-linecap="round"/>
    <!-- white whiskers -->
    <g stroke="#e8ecf5" stroke-width="1.3" stroke-linecap="round" opacity="0.9">
      <line x1="42" y1="65" x2="18" y2="62"/>
      <line x1="42" y1="69" x2="17" y2="70"/>
      <line x1="44" y1="73" x2="21" y2="77"/>
      <line x1="78" y1="65" x2="102" y2="62"/>
      <line x1="78" y1="69" x2="103" y2="70"/>
      <line x1="76" y1="73" x2="99" y2="77"/>
    </g>
  </svg>`;
}
