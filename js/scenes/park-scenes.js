/**
 * HD Illustrated Scenic Park Backdrops + 3D Perspective Animated Transport Overlays
 * Every vehicle has true 3/4 oblique 3D depth (roof planes, sculpted noses/bows, shaded side
 * facets, volumetric headlight beams & reflections) moving naturally along each park's terrain.
 */
import {
  buildMonorailUnit,
  buildSkylinerUnit,
  buildFerryUnit,
  buildMarkTwainUnit,
  buildFriendshipBoatUnit
} from './transport.js?v=20261228v4';

const SCENE_ASSETS = {
  mk: { img: './assets/scenes/mk.jpg', alt: 'Magic Kingdom Twilight Vista' },
  epcot: { img: './assets/scenes/epcot.jpg', alt: 'EPCOT Spaceship Earth Twilight Vista' },
  hs: { img: './assets/scenes/hs.jpg', alt: "Disney's Hollywood Studios Twilight Vista" },
  ak: { img: './assets/scenes/ak.jpg', alt: "Disney's Animal Kingdom Twilight Vista" },
  dl: { img: './assets/scenes/dl.jpg', alt: 'Disneyland Park Twilight Vista' },
  dca: { img: './assets/scenes/dca.jpg', alt: 'Disney California Adventure Twilight Vista' }
};

function build3DSafariTruckUnit() {
  return `
    <g>
      <defs>
        <linearGradient id="ak3d-canopy-top" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fef3c7" />
          <stop offset="100%" stop-color="#d6c096" />
        </linearGradient>
        <linearGradient id="ak3d-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#c2782e" />
          <stop offset="55%" stop-color="#8a4d19" />
          <stop offset="100%" stop-color="#4d290c" />
        </linearGradient>
        <linearGradient id="ak3d-front" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#9a5b20" />
          <stop offset="100%" stop-color="#3b1d07" />
        </linearGradient>
        <linearGradient id="ak3d-headlight" x1="1" y1="0.5" x2="0" y2="0.5">
          <stop offset="0%" stop-color="#fef08a" stop-opacity="0.78" />
          <stop offset="50%" stop-color="#fde68a" stop-opacity="0.22" />
          <stop offset="100%" stop-color="#fde68a" stop-opacity="0" />
        </linearGradient>
      </defs>
      <g class="anim-safari-curved">
        <g transform="translate(-96, -54)">
          <!-- Grounded 3D Cast Shadow Following Trail -->
          <ellipse cx="96" cy="61" rx="94" ry="8" fill="#040b14" opacity="0.58" />
          <!-- Dual Volumetric Forward Headlight Cones (Traveling Left) -->
          <polygon points="4,37 -128,12 -128,60" fill="url(#ak3d-headlight)" />

          <!-- 3D Angled Front Grille & Hood Plane (Left-Front 3/4 Depth!) -->
          <polygon points="0,33 14,28 14,50 2,52" fill="url(#ak3d-front)" stroke="#291204" stroke-width="1" />
          <rect x="2" y="36" width="9" height="8" rx="1" fill="#1c1917" />
          <line x1="3" y1="38.5" x2="10" y2="38.5" stroke="#78716c" stroke-width="1" />
          <line x1="3" y1="41.5" x2="10" y2="41.5" stroke="#78716c" stroke-width="1" />

          <!-- 3D Sloped Hood Top + Cab Side -->
          <polygon points="14,28 32,26 42,14 58,14 58,52 14,52" fill="url(#ak3d-body)" stroke="#3b1d07" stroke-width="1.2" />
          <polygon points="2,33 14,28 34,26 22,31" fill="#d97706" opacity="0.85" />
          <!-- 3D Angled Windshield (Front + Side Glass) -->
          <polygon points="22,31 32,16 42,14 34,26" fill="#fde047" opacity="0.72" />
          <polygon points="36,27 43,16 55,16 55,27" fill="#fbbf24" opacity="0.62" />

          <!-- Open-Air 3D Expedition Passenger Chassis -->
          <rect x="56" y="29" width="128" height="23" rx="3" fill="url(#ak3d-body)" stroke="#3b1d07" stroke-width="1.2" />
          <rect x="58" y="34" width="124" height="3.5" fill="#f5e6c8" opacity="0.48" />
          <!-- Warm Interior Bench Glow & Recessed Cabin Depth -->
          <rect x="60" y="14" width="120" height="15" fill="#451a03" opacity="0.55" />
          <rect x="62" y="16" width="116" height="13" fill="#fbbf24" opacity="0.34" />
          <!-- Tubular 3D Roll-Cage Stanchions -->
          <g stroke="#1c1917" stroke-width="2.4">
            <line x1="60" y1="12" x2="60" y2="30" />
            <line x1="92" y1="12" x2="92" y2="30" />
            <line x1="124" y1="12" x2="124" y2="30" />
            <line x1="156" y1="12" x2="156" y2="30" />
            <line x1="180" y1="12" x2="180" y2="30" />
          </g>

          <!-- 3D Angled Ribbed Khaki Canvas Roof Canopy (Top Plane + Overhang Valance) -->
          <polygon points="38,11 52,3 190,3 184,11" fill="url(#ak3d-canopy-top)" stroke="#786446" stroke-width="1" />
          <path d="M38,11 L184,11 L182,17 L42,17 Z" fill="#b49d74" stroke="#574a35" stroke-width="1" />
          <!-- Rear Expedition Spare Wheel -->
          <rect x="183" y="23" width="7" height="20" rx="2" fill="#1c1917" />

          <!-- 3D Multi-Spoke Off-Road Tires with Depth Tread -->
          <g>
            <ellipse cx="42" cy="52" rx="14" ry="13.5" fill="#0f172a" stroke="#334155" stroke-width="2" />
            <circle cx="40" cy="52" r="6" fill="#78716c" />
            <circle cx="40" cy="52" r="2.4" fill="#1c1917" />
            <ellipse cx="152" cy="52" rx="14" ry="13.5" fill="#0f172a" stroke="#334155" stroke-width="2" />
            <circle cx="150" cy="52" r="6" fill="#78716c" />
            <circle cx="150" cy="52" r="2.4" fill="#1c1917" />
          </g>
          <!-- Dual Glowing Front Headlights & Rear Taillight -->
          <circle cx="5" cy="36" r="2.8" fill="#fffbeb" />
          <circle cx="12" cy="37" r="2.8" fill="#fffbeb" />
          <circle cx="183" cy="40" r="2.2" fill="#ef4444" />
        </g>
      </g>
    </g>
  `;
}

function build3DRedCarTrolleyUnit() {
  return `
    <g>
      <defs>
        <linearGradient id="dca3d-crimson" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ef4444" />
          <stop offset="55%" stop-color="#b91c1c" />
          <stop offset="100%" stop-color="#7f1d1d" />
        </linearGradient>
        <linearGradient id="dca3d-front" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#dc2626" />
          <stop offset="100%" stop-color="#450a0a" />
        </linearGradient>
        <linearGradient id="dca3d-cream" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fffbeb" />
          <stop offset="100%" stop-color="#d6c29f" />
        </linearGradient>
        <linearGradient id="dca3d-lamp" x1="0" y1="0.5" x2="1" y2="0.5">
          <stop offset="0%" stop-color="#fef9c3" stop-opacity="0.84" />
          <stop offset="48%" stop-color="#fde047" stop-opacity="0.24" />
          <stop offset="100%" stop-color="#fde047" stop-opacity="0" />
        </linearGradient>
      </defs>

      <!-- Curved Perspective Overhead Electric Catenary Wire -->
      <path d="M0,782 Q960,806 1920,778" stroke="#0f172a" stroke-width="1.8" fill="none" opacity="0.48" />

      <g class="anim-trolley-depth">
        <g transform="translate(-100, -48)">
          <!-- Grounded 3D Track Shadow -->
          <ellipse cx="100" cy="61" rx="96" ry="6" fill="#040b14" opacity="0.52" />
          <!-- Volumetric Cyclops Headlamp Beam (Right-Facing) -->
          <polygon points="196,40 330,16 330,62" fill="url(#dca3d-lamp)" />

          <!-- Angled Overhead Trolley Pole & Brass Contact Wheel -->
          <line x1="94" y1="2" x2="48" y2="-32" stroke="#1e293b" stroke-width="2.6" stroke-linecap="round" />
          <circle cx="48" cy="-32" r="3.4" fill="#F5C542" />

          <!-- 3D Clerestory Monitor Roof (Angled Top Plane + Glowing Transom Windows) -->
          <polygon points="28,-3 38,-9 170,-9 162,-3" fill="url(#dca3d-cream)" stroke="#78350f" stroke-width="0.9" />
          <rect x="28" y="-3" width="134" height="8" rx="1.5" fill="#d6c29f" stroke="#78350f" stroke-width="0.9" />
          <g fill="#fde047" opacity="0.88">
            <rect x="38" y="-1" width="14" height="4" rx="1" />
            <rect x="60" y="-1" width="14" height="4" rx="1" />
            <rect x="82" y="-1" width="14" height="4" rx="1" />
            <rect x="104" y="-1" width="14" height="4" rx="1" />
            <rect x="126" y="-1" width="14" height="4" rx="1" />
          </g>

          <!-- 3D Overhanging Curved Roof Deck -->
          <polygon points="4,7 16,1 196,1 186,7" fill="#5c280a" />
          <rect x="4" y="7" width="184" height="5" rx="1.5" fill="#3b1605" />

          <!-- Main Side Crimson Facade + Angled 3D Front Vestibule Face -->
          <rect x="10" y="12" width="166" height="40" rx="2" fill="url(#dca3d-crimson)" stroke="#450a0a" stroke-width="1.2" />
          <polygon points="176,12 196,16 196,52 176,52" fill="url(#dca3d-front)" stroke="#450a0a" stroke-width="1.2" />
          <!-- Gold Pin-Striping Wrapping Around the 3D Corner -->
          <path d="M10,34 L176,34 L196,36" stroke="#F5C542" stroke-width="2.4" fill="none" />
          <path d="M10,48 L176,48 L196,49" stroke="#F5C542" stroke-width="1.8" fill="none" opacity="0.85" />

          <!-- Warm Glowing Recessed Arched Windows (Side + Angled Front Glass) -->
          <g fill="#fde047" opacity="0.95">
            <rect x="18" y="16" width="15" height="15" rx="3" />
            <rect x="39" y="16" width="16" height="15" rx="3" />
            <rect x="61" y="16" width="16" height="15" rx="3" />
            <rect x="83" y="16" width="16" height="15" rx="3" />
            <rect x="105" y="16" width="16" height="15" rx="3" />
            <rect x="127" y="16" width="16" height="15" rx="3" />
            <rect x="149" y="16" width="18" height="15" rx="3" />
            <polygon points="179,17 193,20 193,32 179,31" fill="#fbbf24" />
          </g>

          <!-- Front Brass Cyclops Headlamp & Cowcatcher Fender -->
          <circle cx="188" cy="41" r="4.4" fill="#fffbeb" stroke="#F5C542" stroke-width="1.5" />
          <path d="M182,51 L202,58 L184,58 Z" fill="#1e293b" />
          <circle cx="9" cy="42" r="2.4" fill="#fca5a5" />

          <!-- Twin 3D Bogie Wheel Trucks -->
          <g fill="#0f172a" stroke="#475569" stroke-width="1.4">
            <rect x="26" y="51" width="44" height="6" rx="2" />
            <circle cx="35" cy="57" r="5.5" /><circle cx="61" cy="57" r="5.5" />
            <rect x="122" y="51" width="44" height="6" rx="2" />
            <circle cx="131" cy="57" r="5.5" /><circle cx="157" cy="57" r="5.5" />
          </g>
        </g>
      </g>
    </g>
  `;
}

function buildTransportOverlaySVG(key) {
  if (key === 'mk') {
    return `
      <svg viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMax slice" class="scene-transport-svg" opacity="0.96">
        ${buildMonorailUnit('#dc2626', '#991b1b', 892, false, 'mk')}
        ${buildFerryUnit(false, 'mk')}
      </svg>
    `;
  }

  if (key === 'epcot') {
    return `
      <svg viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMax slice" class="scene-transport-svg" opacity="0.96">
        ${buildSkylinerUnit('ep', 'in')}
        ${buildMonorailUnit('#0284c7', '#1e3a8a', 894, true, 'ep')}
        ${buildFriendshipBoatUnit(false, 'ep')}
      </svg>
    `;
  }

  if (key === 'hs') {
    return `
      <svg viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMax slice" class="scene-transport-svg" opacity="0.95">
        <defs>
          <linearGradient id="hs-beam-grad" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stop-color="#fde68a" stop-opacity="0.34" />
            <stop offset="65%" stop-color="#fef08a" stop-opacity="0.10" />
            <stop offset="100%" stop-color="#fef08a" stop-opacity="0" />
          </linearGradient>
        </defs>
        <g>
          <polygon class="anim-search-l" points="1030,890 885,90 1015,90" fill="url(#hs-beam-grad)" />
          <polygon class="anim-search-r" points="1340,890 1375,90 1505,90" fill="url(#hs-beam-grad)" />
        </g>
        ${buildSkylinerUnit('hs', 'out')}
        ${buildFriendshipBoatUnit(true, 'hs')}
      </svg>
    `;
  }

  if (key === 'ak') {
    return `
      <svg viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMax slice" class="scene-transport-svg" opacity="0.96">
        <!-- 3D Swooping Savanna Birds Scaling in Depth -->
        <g class="anim-birds-depth" stroke="#f8fafc" stroke-width="2.5" stroke-linecap="round" fill="none">
          <path d="M-40,0 Q-26,-16 -12,-2 Q2,-16 16,0" />
          <path d="M36,-24 Q48,-38 60,-26 Q72,-38 84,-24" />
          <path d="M4,24 Q14,13 24,22 Q34,13 44,24" />
          <path d="M88,8 Q97,-2 106,6 Q115,-2 124,8" />
        </g>
        ${build3DSafariTruckUnit()}
        ${buildFriendshipBoatUnit(false, 'ak')}
      </svg>
    `;
  }

  if (key === 'dl') {
    return `
      <svg viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMax slice" class="scene-transport-svg" opacity="0.96">
        ${buildMonorailUnit('#16a34a', '#14532d', 894, false, 'dl')}
        ${buildMarkTwainUnit('dl')}
      </svg>
    `;
  }

  // DCA — 3D Perspective Red Car Trolley on Boardwalk + Paradise Bay Launch
  return `
    <svg viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMax slice" class="scene-transport-svg" opacity="0.96">
      ${build3DRedCarTrolleyUnit()}
      ${buildFriendshipBoatUnit(true, 'dca')}
    </svg>
  `;
}

export function buildParkSceneSVG(key) {
  const asset = SCENE_ASSETS[key] || SCENE_ASSETS.mk;
  return `
    <img src="${asset.img}" alt="${asset.alt}" class="scene-artwork" decoding="async" />
    ${buildTransportOverlaySVG(key)}
  `;
}
