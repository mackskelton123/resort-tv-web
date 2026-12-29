/**
 * Port Orleans – Riverside HD Illustrated Bayou Vista + Animated Sassagoula River Cruise Boat
 */
export function buildRiversideSceneSVG() {
  return `
    <img src="./assets/scenes/riverside.jpg" alt="Port Orleans – Riverside Bayou Twilight Vista" class="scene-artwork" decoding="async" />
    <svg viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMax slice" class="scene-transport-svg" opacity="0.92">
      <!-- Animated Sassagoula River Cruise Boat -->
      <g class="anim-boat-ltr">
        <g transform="translate(0, 912)">
          <line x1="-55" y1="48" x2="210" y2="48" stroke="#fde68a" stroke-width="2.5" opacity="0.4" />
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
