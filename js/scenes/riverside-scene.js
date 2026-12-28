/**
 * Full-Viewport Port Orleans – Riverside Scenic SVG (1920x1080)
 * Magnolia Bend, Riverside Mill with Rotating Water Wheel, Spanish Moss & Sassagoula Cruise Boat
 */
export function buildRiversideSceneSVG() {
  return `
    <svg viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMax slice" class="w-full h-full">
      <defs>
        <linearGradient id="bayouWater" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#2b1e3d" stop-opacity="0.88" />
          <stop offset="50%" stop-color="#181534" stop-opacity="0.96" />
          <stop offset="100%" stop-color="#0a0c1e" stop-opacity="1" />
        </linearGradient>
        <linearGradient id="mansionWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#f7eedb" />
          <stop offset="100%" stop-color="#c4b299" />
        </linearGradient>
        <radialGradient id="lanternGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#fef08a" />
          <stop offset="60%" stop-color="#f59e0b" stop-opacity="0.8" />
          <stop offset="100%" stop-color="#f59e0b" stop-opacity="0" />
        </radialGradient>
      </defs>

      <!-- Distant Bayou Cypress Bank -->
      <path d="M0,840 Q440,785 920,825 T1920,805 L1920,1080 L0,1080 Z" fill="#132428" />

      <!-- Magnolia Bend Antebellum Mansion (Center-Right) -->
      <g transform="translate(1060, 560)">
        <rect x="30" y="95" width="380" height="165" fill="url(#mansionWall)" />
        <polygon points="8,98 220,24 432,98" fill="#2c3e50" />
        <rect x="185" y="-2" width="70" height="34" fill="#ece0c8" />
        <polygon points="175,-2 220,-28 265,-2" fill="#1e293b" />
        <g fill="#fbbf24" opacity="0.92">
          <rect x="62" y="122" width="24" height="38" rx="3" />
          <rect x="122" y="122" width="24" height="38" rx="3" />
          <rect x="182" y="122" width="24" height="38" rx="3" />
          <rect x="242" y="122" width="24" height="38" rx="3" />
          <rect x="302" y="122" width="24" height="38" rx="3" />
          <rect x="360" y="122" width="24" height="38" rx="3" />
          <rect x="62" y="185" width="24" height="42" rx="3" />
          <rect x="122" y="185" width="24" height="42" rx="3" />
          <rect x="302" y="185" width="24" height="42" rx="3" />
          <rect x="360" y="185" width="24" height="42" rx="3" />
        </g>
        <path d="M196,260 L196,192 Q220,172 244,192 L244,260 Z" fill="#f59e0b" />
        <g fill="#ffffff" opacity="0.95">
          <rect x="42" y="98" width="12" height="162" />
          <rect x="102" y="98" width="12" height="162" />
          <rect x="162" y="98" width="12" height="162" />
          <rect x="272" y="98" width="12" height="162" />
          <rect x="332" y="98" width="12" height="162" />
          <rect x="392" y="98" width="12" height="162" />
        </g>
      </g>

      <!-- Riverside Mill (Cotton Mill Building + Rotating Water Wheel on Left) -->
      <g transform="translate(220, 565)">
        <rect x="20" y="108" width="310" height="162" fill="#5c2c22" stroke="#2c140f" stroke-width="3" />
        <rect x="75" y="54" width="200" height="56" fill="#4a221a" stroke="#2c140f" stroke-width="2.5" />
        <polygon points="56,58 175,10 294,58" fill="#1f2937" />
        <polygon points="-8,112 175,46 358,112" fill="#27272a" />
        <rect x="255" y="12" width="28" height="72" fill="#7c2d12" />
        <rect x="250" y="8" width="38" height="8" fill="#431407" />
        <g fill="#fbbf24" opacity="0.92">
          <rect x="98" y="70" width="26" height="24" rx="2" />
          <rect x="142" y="70" width="26" height="24" rx="2" />
          <rect x="186" y="70" width="26" height="24" rx="2" />
          <rect x="230" y="70" width="26" height="24" rx="2" />
          <rect x="48" y="138" width="34" height="44" rx="3" />
          <rect x="108" y="138" width="34" height="44" rx="3" />
          <rect x="168" y="138" width="34" height="44" rx="3" />
          <rect x="228" y="138" width="34" height="44" rx="3" />
          <rect x="48" y="202" width="34" height="44" rx="3" />
          <rect x="108" y="202" width="34" height="44" rx="3" />
          <rect x="228" y="202" width="34" height="44" rx="3" />
        </g>
        <path d="M164,270 L164,208 Q185,188 206,208 L206,270 Z" fill="#f59e0b" />
        <rect x="-18" y="264" width="385" height="12" fill="#3f271c" />
        <circle cx="4" cy="240" r="24" fill="url(#lanternGlow)" />
        <circle cx="4" cy="240" r="5" fill="#fef08a" />
        <circle cx="344" cy="240" r="24" fill="url(#lanternGlow)" />
        <circle cx="344" cy="240" r="5" fill="#fef08a" />
        <rect x="330" y="168" width="84" height="14" fill="#3f271c" />
        <rect x="330" y="164" width="84" height="5" fill="#7dd3fc" opacity="0.7" />
        <!-- Rotating Wooden Water Wheel -->
        <g transform="translate(388, 224)">
          <g class="anim-waterwheel">
            <circle cx="0" cy="0" r="66" fill="none" stroke="#78350f" stroke-width="10" />
            <circle cx="0" cy="0" r="50" fill="none" stroke="#92400e" stroke-width="4" />
            <g stroke="#78350f" stroke-width="6">
              <line x1="-66" y1="0" x2="66" y2="0" />
              <line x1="0" y1="-66" x2="0" y2="66" />
              <line x1="-47" y1="-47" x2="47" y2="47" />
              <line x1="47" y1="-47" x2="-47" y2="47" />
            </g>
            <g fill="#b45309">
              <rect x="-8" y="-73" width="16" height="12" rx="2" />
              <rect x="-8" y="61" width="16" height="12" rx="2" />
              <rect x="-73" y="-8" width="12" height="16" rx="2" />
              <rect x="61" y="-8" width="12" height="16" rx="2" />
            </g>
            <circle cx="0" cy="0" r="12" fill="#451a03" stroke="#d97706" stroke-width="3" />
          </g>
          <ellipse cx="0" cy="64" rx="46" ry="7" fill="#bae6fd" opacity="0.4" />
        </g>
      </g>

      <!-- Live Oak & Cypress Trees Draped in Swaying Spanish Moss -->
      <g fill="#0c1d1c">
        <path d="M55,880 L78,720 L108,720 L128,880 Z" />
        <ellipse cx="95" cy="685" rx="125" ry="62" />
        <g class="anim-moss" stroke="#315249" stroke-width="6" stroke-linecap="round" fill="none">
          <path d="M18,705 Q24,755 16,785" />
          <path d="M52,712 Q58,770 50,805" />
          <path d="M138,708 Q144,762 136,792" />
          <path d="M174,700 Q180,748 172,775" />
        </g>
        <path d="M1685,880 L1708,705 L1734,705 L1758,880 Z" />
        <ellipse cx="1722" cy="675" rx="115" ry="56" />
        <g class="anim-moss" stroke="#315249" stroke-width="6" stroke-linecap="round" fill="none">
          <path d="M1645,695 Q1651,748 1643,780" />
          <path d="M1692,700 Q1698,760 1690,795" />
          <path d="M1778,696 Q1784,750 1776,782" />
        </g>
      </g>

      <!-- Sassagoula River Water Band -->
      <rect x="0" y="835" width="1920" height="245" fill="url(#bayouWater)" />
      <g fill="#fbbf24" opacity="0.22">
        <rect x="1120" y="855" width="240" height="5" rx="2.5" />
        <rect x="1155" y="874" width="170" height="4" rx="2" />
        <rect x="1185" y="892" width="110" height="3" rx="1.5" />
        <rect x="250" y="860" width="180" height="4" rx="2" />
        <rect x="280" y="878" width="120" height="3" rx="1.5" />
      </g>

      <!-- Animated Sassagoula River Cruise Boat -->
      <g class="anim-boat-ltr">
        <g transform="translate(0, 865)">
          <line x1="-55" y1="48" x2="210" y2="48" stroke="#93c5fd" stroke-width="3" opacity="0.45" />
          <path d="M14,48 L192,48 L216,26 L0,26 Z" fill="#1e3a5f" />
          <rect x="18" y="20" width="176" height="8" fill="#f8fafc" />
          <rect x="34" y="0" width="136" height="20" rx="3" fill="#fef3c7" opacity="0.94" />
          <rect x="26" y="-6" width="152" height="8" rx="3" fill="#15803d" />
          <circle cx="204" cy="24" r="4.5" fill="#fde047" />
        </g>
      </g>
    </svg>
  `;
}
