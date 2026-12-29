/**
 * Port Orleans – Riverside HD Illustrated Bayou Vista
 * + True 3D Front-3/4 Sassagoula River Cruise Water Taxi sailing right down the
 *   winding Sassagoula River from the distant bayou horizon toward the viewer!
 */
import { buildParkCharactersSVG } from './characters.js?v=20261228v20';

export function buildRiversideSceneSVG() {
  return `
    <img src="./assets/scenes/riverside.jpg" alt="Port Orleans – Riverside Bayou Twilight Vista" class="scene-artwork" decoding="async" />
    <svg viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMax slice" class="scene-transport-svg" opacity="0.96">
      <defs>
        <linearGradient id="por3d-hull" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#f8fafc" />
          <stop offset="32%" stop-color="#1e3a5f" />
          <stop offset="100%" stop-color="#0a1224" />
        </linearGradient>
        <linearGradient id="por3d-hull-side" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#0f294a" />
          <stop offset="100%" stop-color="#040914" />
        </linearGradient>
        <linearGradient id="por3d-canopy" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#16a34a" />
          <stop offset="55%" stop-color="#15803d" />
          <stop offset="100%" stop-color="#052e16" />
        </linearGradient>
        <linearGradient id="por3d-headlight" x1="0.5" y1="0" x2="0.5" y2="1">
          <stop offset="0%" stop-color="#fef9c3" stop-opacity="0.72" />
          <stop offset="48%" stop-color="#fde68a" stop-opacity="0.22" />
          <stop offset="100%" stop-color="#fde68a" stop-opacity="0" />
        </linearGradient>
        <linearGradient id="por3d-wake" x1="0.5" y1="1" x2="0.5" y2="0">
          <stop offset="0%" stop-color="#fde68a" stop-opacity="0.58" />
          <stop offset="55%" stop-color="#93c5fd" stop-opacity="0.25" />
          <stop offset="100%" stop-color="#93c5fd" stop-opacity="0" />
        </linearGradient>
        <linearGradient id="por3d-refl" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fbbf24" stop-opacity="0.40" />
          <stop offset="100%" stop-color="#fbbf24" stop-opacity="0" />
        </linearGradient>
      </defs>

      <!-- Subtle Shimmering Splash Ripples Beneath Painted Riverside Mill Water Wheel -->
      <g class="anim-ripple" opacity="0.55">
        <ellipse cx="705" cy="842" rx="44" ry="5" fill="#e0f2fe" opacity="0.45" />
        <ellipse cx="708" cy="850" rx="60" ry="4" fill="#fde68a" opacity="0.28" />
      </g>

      <!-- Sensational Six Enjoying Riverside Mill Pier & Magnolia Bend Mansion Gardens -->
      ${buildParkCharactersSVG('riverside')}

      <!-- True 3D Front-3/4 Sassagoula River Cruise Launch Sailing Down the Winding River -->
      <g class="anim-sassagoula">
        <g transform="translate(0, -18)">
          <!-- Expanding 3D V-Shaped Trailing Wake Behind the Stern -->
          <polygon points="-14,-10 14,-10 46,-76 -46,-76" fill="url(#por3d-wake)" opacity="0.55" />
          <path d="M-24,-12 L-54,-68 M24,-12 L54,-68" stroke="url(#por3d-wake)" stroke-width="2.4" stroke-linecap="round" />

          <!-- Warm Golden Reflection Gliding on Bayou Water Beneath Hull -->
          <ellipse cx="4" cy="36" rx="68" ry="12" fill="url(#por3d-refl)" />

          <!-- Volumetric Forward Headlight Cone Illuminating the River Ahead Toward Viewer -->
          <polygon points="0,18 -44,96 48,96" fill="url(#por3d-headlight)" />

          <!-- Warm Glowing Interior Cabin Glow (Visible Under Striped Canopy) -->
          <polygon points="-44,-16 40,-16 48,6 -52,6" fill="#fde68a" opacity="0.88" />
          <!-- Recessed Dark Cabin Bench Depth & Subtle Passenger Silhouettes -->
          <g fill="#451a03" opacity="0.38">
            <circle cx="-24" cy="-3" r="4.5" /><circle cx="-6" cy="-4" r="4.5" />
            <circle cx="14" cy="-3" r="4.5" /><circle cx="30" cy="-2" r="4" />
          </g>

          <!-- Thin Brass Canopy Stanchions Framing Open-Air Cabin -->
          <g stroke="#78350f" stroke-width="2.2">
            <line x1="-44" y1="-20" x2="-48" y2="8" />
            <line x1="-18" y1="-20" x2="-20" y2="8" />
            <line x1="16" y1="-20" x2="18" y2="8" />
            <line x1="42" y1="-20" x2="46" y2="8" />
          </g>

          <!-- 3D Curved Striped Port Orleans Forest-Green & Cream Canopy Roof Plane -->
          <path d="M-38,-32 Q0,-40 38,-32 L50,-16 Q0,-22 -50,-16 Z" fill="url(#por3d-canopy)" stroke="#052e16" stroke-width="1.2" />
          <!-- Cream Canopy Stripes Perspective Converging Toward Stern -->
          <g fill="#fef3c7" opacity="0.85">
            <polygon points="-24,-33 -16,-34 -22,-18 -32,-17" />
            <polygon points="-4,-35 4,-35 5,-19 -5,-19" />
            <polygon points="16,-34 24,-33 32,-17 22,-18" />
          </g>
          <!-- Warm Interior Lantern Bulbs Under Front Canopy Eave -->
          <g fill="#fffbeb">
            <circle cx="-28" cy="-14" r="2" /><circle cx="0" cy="-15" r="2.2" /><circle cx="28" cy="-14" r="2" />
          </g>

          <!-- Captain's Forward Angled Glass Windshield -->
          <polygon points="-26,-6 24,-6 30,8 -32,8" fill="#fef08a" opacity="0.62" stroke="#78350f" stroke-width="1.4" />

          <!-- Sculpted 3D Front-3/4 Curved Water Taxi Hull (Flared Bow Coming Forward!) -->
          <path d="M-54,6 Q0,14 52,6 L42,26 Q0,34 -42,26 Z" fill="url(#por3d-hull)" />
          <!-- Shaded Right 3D Bow Chine Facet -->
          <path d="M8,10 Q32,10 52,6 L42,26 Q22,31 4,31 Z" fill="url(#por3d-hull-side)" opacity="0.52" />
          <!-- Crisp White Gunwale Rub-Rail & Mahogany Trim Stripe -->
          <path d="M-54,6 Q0,14 52,6" stroke="#f8fafc" stroke-width="3.2" fill="none" stroke-linecap="round" />
          <path d="M-49,14 Q0,21 47,14" stroke="#b45309" stroke-width="2.2" fill="none" />

          <!-- Foaming White Bow Ripple Around Prow -->
          <path d="M-44,26 Q0,35 44,26" stroke="#e0f2fe" stroke-width="2.4" fill="none" opacity="0.65" />

          <!-- Glowing Brass Bow Headlamp + Port (Red) & Starboard (Green) Nav Lights -->
          <circle cx="0" cy="16" r="3.8" fill="#fffbeb" stroke="#F5C542" stroke-width="1" />
          <circle cx="-46" cy="4" r="2.2" fill="#ef4444" />
          <circle cx="46" cy="4" r="2.2" fill="#34d399" />
        </g>
      </g>
    </svg>
  `;
}
