/**
 * Port Orleans – Riverside HD Illustrated Bayou Vista
 * + Realistic Animated Sassagoula River Cruise Water Taxi Launch
 */
export function buildRiversideSceneSVG() {
  return `
    <img src="./assets/scenes/riverside.jpg" alt="Port Orleans – Riverside Bayou Twilight Vista" class="scene-artwork" decoding="async" />
    <svg viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMax slice" class="scene-transport-svg" opacity="0.95">
      <defs>
        <linearGradient id="por-hull" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#f8fafc" />
          <stop offset="35%" stop-color="#1e3a5f" />
          <stop offset="100%" stop-color="#0f172a" />
        </linearGradient>
        <linearGradient id="por-canopy" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#15803d" />
          <stop offset="100%" stop-color="#14532d" />
        </linearGradient>
        <linearGradient id="por-headlight" x1="0" y1="0.5" x2="1" y2="0.5">
          <stop offset="0%" stop-color="#fef08a" stop-opacity="0.72" />
          <stop offset="50%" stop-color="#fde68a" stop-opacity="0.22" />
          <stop offset="100%" stop-color="#fde68a" stop-opacity="0" />
        </linearGradient>
        <linearGradient id="por-wake" x1="1" y1="0.5" x2="0" y2="0.5">
          <stop offset="0%" stop-color="#fde68a" stop-opacity="0.55" />
          <stop offset="50%" stop-color="#93c5fd" stop-opacity="0.24" />
          <stop offset="100%" stop-color="#93c5fd" stop-opacity="0" />
        </linearGradient>
        <linearGradient id="por-refl" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fbbf24" stop-opacity="0.34" />
          <stop offset="100%" stop-color="#fbbf24" stop-opacity="0" />
        </linearGradient>
      </defs>

      <!-- Realistic Animated Sassagoula River Cruise Water Taxi -->
      <g class="anim-boat-ltr">
        <g transform="translate(0, 922)">
          <!-- Warm Golden Water Reflection Gliding Beneath Boat -->
          <ellipse cx="115" cy="59" rx="102" ry="10" fill="url(#por-refl)" />

          <!-- Foaming Bow Wave & Shimmering River Wake -->
          <path d="M-115,51 L226,51" stroke="url(#por-wake)" stroke-width="3.6" stroke-linecap="round" />
          <path d="M-78,57 L202,54" stroke="url(#por-wake)" stroke-width="2" stroke-linecap="round" />

          <!-- Forward Warm Golden Headlight Illuminating Bayou River Ahead -->
          <polygon points="222,28 332,12 332,46" fill="url(#por-headlight)" />

          <!-- Warm Glowing Interior Cabin Atmosphere -->
          <rect x="30" y="3" width="150" height="22" rx="2" fill="#fde68a" opacity="0.88" />
          <!-- Mahogany Trim & Brass Roof Stanchions -->
          <g stroke="#78350f" stroke-width="2.4">
            <line x1="34" y1="0" x2="34" y2="26" />
            <line x1="68" y1="0" x2="68" y2="26" />
            <line x1="104" y1="0" x2="104" y2="26" />
            <line x1="140" y1="0" x2="140" y2="26" />
            <line x1="176" y1="0" x2="176" y2="26" />
          </g>
          <!-- Subtle Interior Passenger Silhouettes -->
          <g fill="#451a03" opacity="0.38">
            <circle cx="52" cy="14" r="4" /><circle cx="86" cy="14" r="4" />
            <circle cx="122" cy="14" r="4" /><circle cx="158" cy="14" r="4" />
          </g>

          <!-- Classic Striped Port Orleans Green & Cream Fringed Canopy Roof -->
          <path d="M22,2 Q106,-8 190,2 L187,7 L25,7 Z" fill="url(#por-canopy)" stroke="#052e16" stroke-width="1.2" />
          <g fill="#fef3c7" opacity="0.82">
            <rect x="44" y="-2" width="12" height="7" />
            <rect x="80" y="-3" width="12" height="8" />
            <rect x="116" y="-3" width="12" height="8" />
            <rect x="152" y="-2" width="12" height="7" />
          </g>
          <!-- Warm Cabin Lantern Bulbs Under Canopy -->
          <g fill="#fffbeb">
            <circle cx="50" cy="8" r="1.8" /><circle cx="104" cy="8" r="1.8" /><circle cx="158" cy="8" r="1.8" />
          </g>

          <!-- Captain's Forward Helm & Windshield -->
          <path d="M180,25 L196,25 L188,12 L180,12 Z" fill="#fef08a" opacity="0.72" stroke="#78350f" stroke-width="1.2" />

          <!-- Sculpted Curved Mahogany-Trimmed Water Taxi Hull -->
          <path d="M12,50 L204,50 C216,50 226,38 232,26 L2,26 C4,36 7,45 12,50 Z" fill="url(#por-hull)" />
          <!-- White Gunwale Rub-Rail & Mahogany Accent Stripe -->
          <path d="M3,26 L232,26" stroke="#f8fafc" stroke-width="3.5" stroke-linecap="round" />
          <path d="M7,33 L225,33" stroke="#b45309" stroke-width="2.2" />
          <!-- Glowing Brass Bow Lantern & Red/Green Nav Light -->
          <circle cx="224" cy="28" r="3.4" fill="#fffbeb" />
          <circle cx="195" cy="10" r="2.2" fill="#34d399" />
        </g>
      </g>
    </svg>
  `;
}
