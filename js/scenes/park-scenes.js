/**
 * HD Illustrated Scenic Park Backdrops + Sleek Animated Foreground Transport Overlays
 * Zero pixelation: Full-bleed crisp 16:9 illustrated artwork composited on GPU with
 * subtle, graceful animated resort transportation gliding across the foreground.
 */
import { buildMonorailUnit, SKYLINER_UNIT, buildFerryUnit } from './transport.js';

const SCENE_ASSETS = {
  mk: { img: './assets/scenes/mk.jpg', alt: 'Magic Kingdom Twilight Vista' },
  epcot: { img: './assets/scenes/epcot.jpg', alt: 'EPCOT Spaceship Earth Twilight Vista' },
  hs: { img: './assets/scenes/hs.jpg', alt: "Disney's Hollywood Studios Twilight Vista" },
  ak: { img: './assets/scenes/ak.jpg', alt: "Disney's Animal Kingdom Twilight Vista" },
  dl: { img: './assets/scenes/dl.jpg', alt: 'Disneyland Park Twilight Vista' },
  dca: { img: './assets/scenes/dca.jpg', alt: 'Disney California Adventure Twilight Vista' }
};

function buildTransportOverlaySVG(key) {
  if (key === 'mk') {
    return `
      <svg viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMax slice" class="scene-transport-svg" opacity="0.92">
        ${buildMonorailUnit('#ef4444', 872, false)}
        ${buildFerryUnit(940, false)}
      </svg>
    `;
  }

  if (key === 'epcot') {
    return `
      <svg viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMax slice" class="scene-transport-svg" opacity="0.88">
        ${SKYLINER_UNIT}
        ${buildMonorailUnit('#38bdf8', 874, true)}
      </svg>
    `;
  }

  if (key === 'hs') {
    return `
      <svg viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMax slice" class="scene-transport-svg" opacity="0.85">
        <g opacity="0.14">
          <polygon class="anim-search-l" points="1020,890 880,120 1010,120" fill="#fde047" />
          <polygon class="anim-search-r" points="1340,890 1380,120 1510,120" fill="#fde047" />
        </g>
        ${SKYLINER_UNIT}
        ${buildFerryUnit(945, true)}
      </svg>
    `;
  }

  if (key === 'ak') {
    return `
      <svg viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMax slice" class="scene-transport-svg" opacity="0.9">
        <g class="anim-birds" stroke="#f8fafc" stroke-width="3" fill="none" opacity="0.85">
          <path d="M20,420 Q34,404 48,420 Q62,404 76,420" />
          <path d="M105,392 Q117,378 129,392 Q141,378 153,392" />
          <path d="M68,455 Q79,443 90,455 Q101,443 112,455" />
        </g>
        <g class="anim-safari">
          <g transform="translate(0, 882)">
            <rect x="0" y="16" width="132" height="30" rx="6" fill="#d97706" />
            <rect x="12" y="2" width="106" height="15" rx="4" fill="#fef3c7" />
            <rect x="20" y="18" width="22" height="11" fill="#0f172a" opacity="0.55" />
            <rect x="52" y="18" width="22" height="11" fill="#0f172a" opacity="0.55" />
            <rect x="84" y="18" width="22" height="11" fill="#0f172a" opacity="0.55" />
            <circle cx="28" cy="46" r="11" fill="#0f172a" />
            <circle cx="104" cy="46" r="11" fill="#0f172a" />
          </g>
        </g>
        ${buildFerryUnit(952, false)}
      </svg>
    `;
  }

  if (key === 'dl') {
    return `
      <svg viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMax slice" class="scene-transport-svg" opacity="0.9">
        ${buildMonorailUnit('#22c55e', 874, false)}
        ${buildFerryUnit(945, true)}
      </svg>
    `;
  }

  // DCA — Red Car Trolley cruising along the boardwalk foreground
  return `
    <svg viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMax slice" class="scene-transport-svg" opacity="0.92">
      <g class="anim-trolley">
        <g transform="translate(0, 874)">
          <rect x="0" y="10" width="150" height="38" rx="6" fill="#dc2626" stroke="#7f1d1d" stroke-width="2" />
          <rect x="8" y="2" width="134" height="9" rx="4" fill="#f8fafc" />
          <g fill="#fef08a">
            <rect x="18" y="18" width="20" height="14" rx="2" />
            <rect x="48" y="18" width="20" height="14" rx="2" />
            <rect x="78" y="18" width="20" height="14" rx="2" />
            <rect x="108" y="18" width="20" height="14" rx="2" />
          </g>
        </g>
      </g>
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
