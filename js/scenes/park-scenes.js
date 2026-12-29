/**
 * HD Illustrated Scenic Park Backdrops + Realistic Animated Foreground Transport Overlays
 * Zero pixelation: Full-bleed crisp 16:9 illustrated artwork composited on GPU with
 * authentic multi-layered animated Disney resort transportation gliding across the foreground.
 */
import { buildMonorailUnit, buildSkylinerUnit, buildFerryUnit } from './transport.js?v=20261228v3';

const SCENE_ASSETS = {
  mk: { img: './assets/scenes/mk.jpg', alt: 'Magic Kingdom Twilight Vista' },
  epcot: { img: './assets/scenes/epcot.jpg', alt: 'EPCOT Spaceship Earth Twilight Vista' },
  hs: { img: './assets/scenes/hs.jpg', alt: "Disney's Hollywood Studios Twilight Vista" },
  ak: { img: './assets/scenes/ak.jpg', alt: "Disney's Animal Kingdom Twilight Vista" },
  dl: { img: './assets/scenes/dl.jpg', alt: 'Disneyland Park Twilight Vista' },
  dca: { img: './assets/scenes/dca.jpg', alt: 'Disney California Adventure Twilight Vista' }
};

function buildSafariTruckUnit() {
  return `
    <g>
      <defs>
        <linearGradient id="ak-canopy" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#f5e6c8" />
          <stop offset="65%" stop-color="#d6c096" />
          <stop offset="100%" stop-color="#9e8760" />
        </linearGradient>
        <linearGradient id="ak-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#c2782e" />
          <stop offset="55%" stop-color="#8a4d19" />
          <stop offset="100%" stop-color="#4d290c" />
        </linearGradient>
        <linearGradient id="ak-headlight" x1="1" y1="0.5" x2="0" y2="0.5">
          <stop offset="0%" stop-color="#fef08a" stop-opacity="0.72" />
          <stop offset="50%" stop-color="#fde68a" stop-opacity="0.22" />
          <stop offset="100%" stop-color="#fde68a" stop-opacity="0" />
        </linearGradient>
      </defs>
      <g class="anim-safari">
        <g transform="translate(0, 882)">
          <!-- Soft Ground Shadow Beneath Truck -->
          <ellipse cx="95" cy="60" rx="88" ry="6" fill="#040b14" opacity="0.55" />
          <!-- Forward Headlight Beam (Traveling Left) -->
          <polygon points="8,36 -110,16 -110,56" fill="url(#ak-headlight)" />
          <!-- Hood & Driver Cab Front (Left-Facing) -->
          <path d="M6,34 L28,32 L38,16 L54,16 L54,50 L8,50 C4,50 3,40 6,34 Z" fill="url(#ak-body)" stroke="#3b1d07" stroke-width="1.2" />
          <!-- Driver Windshield -->
          <polygon points="30,31 39,18 52,18 52,31" fill="#fde047" opacity="0.65" />
          <!-- Open-Air Safari Passenger Chassis -->
          <rect x="52" y="29" width="128" height="22" rx="3" fill="url(#ak-body)" stroke="#3b1d07" stroke-width="1.2" />
          <rect x="54" y="34" width="124" height="3.5" fill="#f5e6c8" opacity="0.45" />
          <!-- Warm Interior Safari Bench Glow -->
          <rect x="58" y="15" width="114" height="14" fill="#fbbf24" opacity="0.32" />
          <!-- Tubular Roll-Cage & Canopy Support Stanchions -->
          <g stroke="#292524" stroke-width="2.5">
            <line x1="56" y1="12" x2="56" y2="30" />
            <line x1="88" y1="12" x2="88" y2="30" />
            <line x1="120" y1="12" x2="120" y2="30" />
            <line x1="152" y1="12" x2="152" y2="30" />
            <line x1="176" y1="12" x2="176" y2="30" />
          </g>
          <!-- Ribbed Khaki Canvas Safari Roof Canopy -->
          <path d="M40,12 Q112,2 182,11 L180,17 L44,17 Z" fill="url(#ak-canopy)" stroke="#574a35" stroke-width="1.2" />
          <!-- Rear Expedition Spare Tire & Gear Rack -->
          <rect x="179" y="22" width="7" height="20" rx="2" fill="#1c1917" />
          <!-- Rugged Multi-Spoke Rubber Tires & Wheel Arches -->
          <g>
            <circle cx="38" cy="51" r="13.5" fill="#0f172a" stroke="#334155" stroke-width="2" />
            <circle cx="38" cy="51" r="6" fill="#78716c" />
            <circle cx="38" cy="51" r="2.5" fill="#1c1917" />
            <circle cx="148" cy="51" r="13.5" fill="#0f172a" stroke="#334155" stroke-width="2" />
            <circle cx="148" cy="51" r="6" fill="#78716c" />
            <circle cx="148" cy="51" r="2.5" fill="#1c1917" />
          </g>
          <!-- Glowing Headlight & Rear Taillight -->
          <circle cx="7" cy="37" r="3" fill="#fffbeb" />
          <circle cx="179" cy="39" r="2.2" fill="#ef4444" />
        </g>
      </g>
    </g>
  `;
}

function buildRedCarTrolleyUnit() {
  return `
    <g>
      <defs>
        <linearGradient id="dca-crimson" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ef4444" />
          <stop offset="55%" stop-color="#b91c1c" />
          <stop offset="100%" stop-color="#7f1d1d" />
        </linearGradient>
        <linearGradient id="dca-cream" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fef3c7" />
          <stop offset="100%" stop-color="#d6c29f" />
        </linearGradient>
        <linearGradient id="dca-lamp" x1="0" y1="0.5" x2="1" y2="0.5">
          <stop offset="0%" stop-color="#fef9c3" stop-opacity="0.82" />
          <stop offset="48%" stop-color="#fde047" stop-opacity="0.24" />
          <stop offset="100%" stop-color="#fde047" stop-opacity="0" />
        </linearGradient>
      </defs>

      <!-- Overhead Electric Catenary Wire -->
      <line x1="0" y1="840" x2="1920" y2="840" stroke="#0f172a" stroke-width="1.8" opacity="0.55" />
      <!-- Subtle Boardwalk Streetcar Rail -->
      <line x1="0" y1="929" x2="1920" y2="929" stroke="#64748b" stroke-width="2" opacity="0.4" />

      <g class="anim-trolley">
        <g transform="translate(0, 868)">
          <!-- Soft Shadow Underneath Trolley -->
          <ellipse cx="95" cy="61" rx="92" ry="5" fill="#040b14" opacity="0.52" />
          <!-- Warm Golden Cyclops Headlamp Beam (Right-Facing) -->
          <polygon points="186,41 312,20 312,60" fill="url(#dca-lamp)" />

          <!-- Angled Overhead Trolley Pole & Brass Harp Wheel Locked to Catenary Wire -->
          <line x1="92" y1="4" x2="48" y2="-28" stroke="#1e293b" stroke-width="2.6" stroke-linecap="round" />
          <circle cx="48" cy="-28" r="3.2" fill="#F5C542" />

          <!-- Vintage Clerestory Monitor Roof -->
          <rect x="28" y="-3" width="134" height="9" rx="3.5" fill="url(#dca-cream)" stroke="#78350f" stroke-width="1" />
          <g fill="#fde047" opacity="0.82">
            <rect x="38" y="-1" width="14" height="4" rx="1" />
            <rect x="60" y="-1" width="14" height="4" rx="1" />
            <rect x="82" y="-1" width="14" height="4" rx="1" />
            <rect x="104" y="-1" width="14" height="4" rx="1" />
            <rect x="126" y="-1" width="14" height="4" rx="1" />
          </g>
          <!-- Main Overhanging Roof Deck -->
          <path d="M4,8 Q95,1 186,8 L184,13 L6,13 Z" fill="#451a03" />

          <!-- Classic Pacific Electric Crimson & Gold Body -->
          <rect x="10" y="13" width="170" height="39" rx="4" fill="url(#dca-crimson)" stroke="#450a0a" stroke-width="1.4" />
          <!-- Gold Pin-Striping & Medallion Trim -->
          <rect x="10" y="34" width="170" height="2.4" fill="#F5C542" />
          <rect x="10" y="48" width="170" height="2" fill="#F5C542" opacity="0.8" />
          <!-- Warm Glowing Arched Vintage Passenger Windows -->
          <g fill="#fde047" opacity="0.94">
            <rect x="18" y="17" width="14" height="15" rx="3" />
            <rect x="38" y="17" width="16" height="15" rx="3" />
            <rect x="60" y="17" width="16" height="15" rx="3" />
            <rect x="82" y="17" width="16" height="15" rx="3" />
            <rect x="104" y="17" width="16" height="15" rx="3" />
            <rect x="126" y="17" width="16" height="15" rx="3" />
            <rect x="148" y="17" width="14" height="15" rx="3" />
            <rect x="166" y="17" width="10" height="15" rx="2" />
          </g>
          <!-- Front Brass Cyclops Headlamp & Cowcatcher Fender -->
          <circle cx="182" cy="41" r="4.2" fill="#fffbeb" stroke="#F5C542" stroke-width="1.5" />
          <path d="M180,50 L192,57 L178,57 Z" fill="#1e293b" />
          <!-- Rear Taillight -->
          <circle cx="9" cy="42" r="2.4" fill="#fca5a5" />

          <!-- Twin Steel Bogie Trucks & Wheels -->
          <g fill="#0f172a" stroke="#475569" stroke-width="1.4">
            <rect x="26" y="51" width="44" height="6" rx="2" />
            <circle cx="35" cy="57" r="5.5" />
            <circle cx="61" cy="57" r="5.5" />
            <rect x="120" y="51" width="44" height="6" rx="2" />
            <circle cx="129" cy="57" r="5.5" />
            <circle cx="155" cy="57" r="5.5" />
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
        ${buildFerryUnit(948, false, 'mk')}
      </svg>
    `;
  }

  if (key === 'epcot') {
    return `
      <svg viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMax slice" class="scene-transport-svg" opacity="0.95">
        ${buildSkylinerUnit('ep')}
        ${buildMonorailUnit('#0284c7', '#1e3a8a', 894, true, 'ep')}
      </svg>
    `;
  }

  if (key === 'hs') {
    return `
      <svg viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMax slice" class="scene-transport-svg" opacity="0.94">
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
        ${buildSkylinerUnit('hs')}
        ${buildFerryUnit(952, true, 'hs')}
      </svg>
    `;
  }

  if (key === 'ak') {
    return `
      <svg viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMax slice" class="scene-transport-svg" opacity="0.95">
        <!-- Graceful Soaring Savanna Birds -->
        <g class="anim-birds" stroke="#f8fafc" stroke-width="2.4" stroke-linecap="round" fill="none" opacity="0.82">
          <path d="M18,415 Q32,398 46,412 Q60,398 74,415" />
          <path d="M98,386 Q110,372 122,384 Q134,372 146,386" />
          <path d="M62,448 Q72,437 82,446 Q92,437 102,448" />
          <path d="M158,424 Q167,414 176,422 Q185,414 194,424" />
        </g>
        ${buildSafariTruckUnit()}
        ${buildFerryUnit(958, false, 'ak')}
      </svg>
    `;
  }

  if (key === 'dl') {
    return `
      <svg viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMax slice" class="scene-transport-svg" opacity="0.95">
        ${buildMonorailUnit('#16a34a', '#14532d', 894, false, 'dl')}
        ${buildFerryUnit(952, true, 'dl')}
      </svg>
    `;
  }

  // DCA — Vintage Pacific Electric Red Car Trolley
  return `
    <svg viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMax slice" class="scene-transport-svg" opacity="0.96">
      ${buildRedCarTrolleyUnit()}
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
