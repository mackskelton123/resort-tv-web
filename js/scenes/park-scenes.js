/**
 * HD Illustrated Scenic Park Backdrops + 3D Perspective Animated Transport Overlays
 * Layer order guarantees boats glide naturally BEHIND foreground Monorail pillars,
 * and every vehicle stays strictly within its painting's true water / boardwalk / sky bounds.
 */
import {
  buildMonorailUnit,
  buildSkylinerUnit,
  buildFerryUnit,
  buildMarkTwainUnit,
  buildFriendshipBoatUnit
} from './transport.js?v=20261228v41';
import { buildParkCharactersSVG } from './characters.js?v=20261228v41';
import { buildHiddenMickeySVG } from './hidden-mickeys.js?v=20261228v41';

const SCENE_ASSETS = {
  mk: { img: './assets/scenes/mk.jpg', alt: 'Magic Kingdom Twilight Vista' },
  epcot: { img: './assets/scenes/epcot.jpg', alt: 'EPCOT Spaceship Earth Twilight Vista' },
  hs: { img: './assets/scenes/hs.jpg', alt: "Disney's Hollywood Studios Twilight Vista" },
  ak: { img: './assets/scenes/ak.jpg', alt: "Disney's Animal Kingdom Twilight Vista" },
  dl: { img: './assets/scenes/dl.jpg', alt: 'Disneyland Park Twilight Vista' },
  dca: { img: './assets/scenes/dca.jpg', alt: 'Disney California Adventure Twilight Vista' }
};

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

      <!-- Overhead Electric Catenary Wire Spanning Pixar Pier Boardwalk (x=0..1240) -->
      <path d="M0,784 Q620,780 1240,782" stroke="#0f172a" stroke-width="1.6" fill="none" opacity="0.42" />

      <g class="anim-dca-trolley">
        <g transform="translate(-100, -60)">
          <!-- Grounded 3D Boardwalk Shadow -->
          <ellipse cx="100" cy="61" rx="96" ry="5" fill="#040b14" opacity="0.52" />
          <!-- Volumetric Cyclops Headlamp Beam (Right-Facing) -->
          <polygon points="196,40 315,18 315,60" fill="url(#dca3d-lamp)" />

          <!-- Angled Overhead Trolley Pole & Brass Contact Wheel -->
          <line x1="94" y1="2" x2="48" y2="-30" stroke="#1e293b" stroke-width="2.5" stroke-linecap="round" />
          <circle cx="48" cy="-30" r="3.2" fill="#F5C542" />

          <!-- 3D Clerestory Monitor Roof -->
          <polygon points="28,-3 38,-9 170,-9 162,-3" fill="url(#dca3d-cream)" stroke="#78350f" stroke-width="0.9" />
          <rect x="28" y="-3" width="134" height="8" rx="1.5" fill="#d6c29f" stroke="#78350f" stroke-width="0.9" />
          <g fill="#fde047" opacity="0.88">
            <rect x="38" y="-1" width="14" height="4" rx="1" />
            <rect x="60" y="-1" width="14" height="4" rx="1" />
            <rect x="82" y="-1" width="14" height="4" rx="1" />
            <rect x="104" y="-1" width="14" height="4" rx="1" />
            <rect x="126" y="-1" width="14" height="4" rx="1" />
          </g>

          <!-- 3D Overhanging Roof Deck -->
          <polygon points="4,7 16,1 196,1 186,7" fill="#5c280a" />
          <rect x="4" y="7" width="184" height="5" rx="1.5" fill="#3b1605" />

          <!-- Main Side Crimson Facade + Angled 3D Front Vestibule Face -->
          <rect x="10" y="12" width="166" height="40" rx="2" fill="url(#dca3d-crimson)" stroke="#450a0a" stroke-width="1.2" />
          <polygon points="176,12 196,16 196,52 176,52" fill="url(#dca3d-front)" stroke="#450a0a" stroke-width="1.2" />
          <path d="M10,34 L176,34 L196,36" stroke="#F5C542" stroke-width="2.4" fill="none" />
          <path d="M10,48 L176,48 L196,49" stroke="#F5C542" stroke-width="1.8" fill="none" opacity="0.85" />

          <!-- Warm Glowing Recessed Arched Windows -->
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

          <!-- Front Brass Cyclops Headlamp & Cowcatcher -->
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
    // Ferryboat & Sensational Six rendered BEFORE Monorail so they sit naturally BEHIND the Monorail pillars!
    return `
      <svg viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMax slice" class="scene-transport-svg" opacity="0.96">
        ${buildHiddenMickeySVG('mk')}
        ${buildParkCharactersSVG('mk')}
        ${buildFerryUnit(false, 'mk', 'anim-mk-boat')}
        ${buildMonorailUnit('#dc2626', '#991b1b', 852, false, 'mk')}
      </svg>
    `;
  }

  if (key === 'epcot') {
    // Friendship Boat & Sensational Six rendered BEFORE Monorail so they sit BEHIND the Monorail pillars!
    return `
      <svg viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMax slice" class="scene-transport-svg" opacity="0.96">
        ${buildSkylinerUnit('ep', 'in')}
        ${buildHiddenMickeySVG('epcot')}
        ${buildParkCharactersSVG('epcot')}
        ${buildFriendshipBoatUnit(false, 'ep', 'anim-epcot-boat')}
        ${buildMonorailUnit('#0284c7', '#1e3a8a', 852, true, 'ep')}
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
        ${buildHiddenMickeySVG('hs')}
        ${buildParkCharactersSVG('hs')}
        ${buildFriendshipBoatUnit(true, 'hs', 'anim-hs-boat')}
      </svg>
    `;
  }

  if (key === 'ak') {
    // Strictly water-only Discovery River launch + 2 soaring bird flocks + Sensational Six on grassy banks!
    return `
      <svg viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMax slice" class="scene-transport-svg" opacity="0.96">
        <g class="anim-birds-depth" stroke="#f8fafc" stroke-width="2.5" stroke-linecap="round" fill="none">
          <path d="M-40,0 Q-26,-16 -12,-2 Q2,-16 16,0" />
          <path d="M36,-24 Q48,-38 60,-26 Q72,-38 84,-24" />
          <path d="M4,24 Q14,13 24,22 Q34,13 44,24" />
          <path d="M88,8 Q97,-2 106,6 Q115,-2 124,8" />
        </g>
        <g class="anim-birds-high" stroke="#fde68a" stroke-width="2.2" stroke-linecap="round" fill="none" opacity="0.88">
          <path d="M-30,0 Q-20,-12 -10,-2 Q0,-12 10,0" />
          <path d="M24,-18 Q33,-28 42,-19 Q51,-28 60,-18" />
          <path d="M12,16 Q20,8 28,15 Q36,8 44,16" />
        </g>
        ${buildHiddenMickeySVG('ak')}
        ${buildFriendshipBoatUnit(true, 'ak', 'anim-ak-boat')}
        ${buildParkCharactersSVG('ak')}
      </svg>
    `;
  }

  if (key === 'dl') {
    // Mark Twain Paddlewheel Steamboat & Sensational Six rendered BEFORE Monorail so they sit BEHIND the Monorail pillars!
    return `
      <svg viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMax slice" class="scene-transport-svg" opacity="0.96">
        ${buildHiddenMickeySVG('dl')}
        ${buildParkCharactersSVG('dl')}
        ${buildMarkTwainUnit('dl', 'anim-dl-boat')}
        ${buildMonorailUnit('#16a34a', '#14532d', 852, false, 'dl')}
      </svg>
    `;
  }

  // DCA â€” Red Car Trolley on Pixar Pier boardwalk + Sensational Six + Paradise Bay launch
  return `
    <svg viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMax slice" class="scene-transport-svg" opacity="0.96">
      ${buildHiddenMickeySVG('dca')}
      ${build3DRedCarTrolleyUnit()}
      ${buildParkCharactersSVG('dca')}
      ${buildFriendshipBoatUnit(true, 'dca', 'anim-dca-boat')}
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
