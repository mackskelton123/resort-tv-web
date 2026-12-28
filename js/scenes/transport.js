/**
 * Shared SVG Defs & Animated Resort Transportation Builders (1920x1080)
 */
export function buildSharedDefs(key) {
  return `
    <defs>
      <linearGradient id="lagoon-${key}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#0b2c66" stop-opacity="0.92" />
        <stop offset="55%" stop-color="#071b42" stop-opacity="0.97" />
        <stop offset="100%" stop-color="#040f26" stop-opacity="1" />
      </linearGradient>
      <linearGradient id="stone-${key}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#f1f5f9" />
        <stop offset="50%" stop-color="#cbd5e1" />
        <stop offset="100%" stop-color="#475569" />
      </linearGradient>
      <linearGradient id="stoneDark-${key}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#94a3b8" />
        <stop offset="100%" stop-color="#334155" />
      </linearGradient>
      <linearGradient id="spire-${key}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#60a5fa" />
        <stop offset="55%" stop-color="#2563eb" />
        <stop offset="100%" stop-color="#1e3a8a" />
      </linearGradient>
      <linearGradient id="goldTrim-${key}" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#fde047" />
        <stop offset="50%" stop-color="#F5C542" />
        <stop offset="100%" stop-color="#d97706" />
      </linearGradient>
    </defs>
  `;
}

export function buildMonorailUnit(stripe = '#ef4444', yTrack = 845, rtl = false) {
  return `
    <g>
      <rect x="0" y="${yTrack}" width="1920" height="14" fill="#334155" />
      <rect x="0" y="${yTrack}" width="1920" height="3" fill="#94a3b8" opacity="0.7" />
      <g fill="#1e293b">
        ${Array.from({ length: 13 }, (_, i) => `<rect x="${90 + i * 150}" y="${yTrack + 14}" width="18" height="140" />`).join('')}
      </g>
      <g class="${rtl ? 'anim-monorail-rtl' : 'anim-monorail-ltr'}">
        <g transform="translate(0, ${yTrack - 36})">
          <path d="M20,36 L440,36 C462,36 472,22 454,10 L422,2 L44,2 L14,12 C0,20 4,36 20,36 Z" fill="#f8fafc" />
          <rect x="24" y="21" width="424" height="6" fill="${stripe}" />
          <g fill="#fde047" opacity="0.92">
            <rect x="78" y="8" width="42" height="9" rx="2" />
            <rect x="132" y="8" width="42" height="9" rx="2" />
            <rect x="186" y="8" width="42" height="9" rx="2" />
            <rect x="240" y="8" width="42" height="9" rx="2" />
            <rect x="294" y="8" width="42" height="9" rx="2" />
            <rect x="348" y="8" width="42" height="9" rx="2" />
          </g>
          <path d="M32,8 L66,8 L60,17 L24,17 Z" fill="#0b1f47" />
          <path d="M402,8 L434,8 L444,17 L402,17 Z" fill="#0b1f47" />
        </g>
      </g>
    </g>
  `;
}

export const SKYLINER_UNIT = `
  <g>
    <g stroke="#1e293b" stroke-width="6" fill="none" opacity="0.85">
      <path d="M290,890 L310,645 L330,890 M292,650 L328,650" />
      <path d="M1570,890 L1590,545 L1610,890 M1572,550 L1608,550" />
    </g>
    <line x1="-80" y1="680" x2="2000" y2="510" stroke="#0f172a" stroke-width="3.5" opacity="0.85" />
    <g class="anim-skyliner-1">
      <line x1="0" y1="0" x2="0" y2="26" stroke="#0f172a" stroke-width="3" />
      <rect x="-24" y="26" width="48" height="32" rx="8" fill="#F5C542" stroke="#0f172a" stroke-width="2.5" />
      <rect x="-17" y="32" width="34" height="12" rx="2" fill="#fef08a" />
    </g>
    <g class="anim-skyliner-2">
      <line x1="0" y1="0" x2="0" y2="26" stroke="#0f172a" stroke-width="3" />
      <rect x="-24" y="26" width="48" height="32" rx="8" fill="#38bdf8" stroke="#0f172a" stroke-width="2.5" />
      <rect x="-17" y="32" width="34" height="12" rx="2" fill="#e0f2fe" />
    </g>
    <g class="anim-skyliner-3">
      <line x1="0" y1="0" x2="0" y2="26" stroke="#0f172a" stroke-width="3" />
      <rect x="-24" y="26" width="48" height="32" rx="8" fill="#f43f5e" stroke="#0f172a" stroke-width="2.5" />
      <rect x="-17" y="32" width="34" height="12" rx="2" fill="#ffe4e6" />
    </g>
  </g>
`;

export function buildFerryUnit(yWater = 905, rtl = false) {
  return `
    <g class="${rtl ? 'anim-boat-rtl' : 'anim-boat-ltr'}">
      <g transform="translate(0, ${yWater})">
        <line x1="-60" y1="54" x2="230" y2="54" stroke="#93c5fd" stroke-width="3.5" opacity="0.55" />
        <line x1="-35" y1="62" x2="180" y2="62" stroke="#93c5fd" stroke-width="2" opacity="0.35" />
        <path d="M12,52 L208,52 L232,28 L0,28 Z" fill="#e2e8f0" />
        <rect x="26" y="8" width="164" height="20" rx="2" fill="#ffffff" />
        <rect x="52" y="-10" width="110" height="18" rx="2" fill="#cbd5e1" />
        <rect x="92" y="-20" width="28" height="10" rx="2" fill="#94a3b8" />
        <g fill="#fde047" opacity="0.95">
          <rect x="38" y="13" width="18" height="9" rx="1" />
          <rect x="66" y="13" width="18" height="9" rx="1" />
          <rect x="94" y="13" width="18" height="9" rx="1" />
          <rect x="122" y="13" width="18" height="9" rx="1" />
          <rect x="150" y="13" width="18" height="9" rx="1" />
          <rect x="66" y="-5" width="16" height="8" rx="1" />
          <rect x="94" y="-5" width="16" height="8" rx="1" />
          <rect x="122" y="-5" width="16" height="8" rx="1" />
        </g>
      </g>
    </g>
  `;
}
