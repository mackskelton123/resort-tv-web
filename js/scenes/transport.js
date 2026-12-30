/**
 * 3D Perspective Concept-Art Resort Transportation Builders (1920x1080)
 * True 3/4 oblique 3D geometry (angled roof planes, sculpted noses/bows, recessed windows,
 * cast shadows & shimmering water reflections) moving along natural curved perspective paths!
 * Pure GPU CSS transform motion — ZERO heavy CSS filters.
 */

/* ========================================================================== */
/* 1. 3D CURVED PERSPECTIVE MARK VI MONORAIL + ARCHED CONCRETE BEAMWAY        */
/* ========================================================================== */
export function buildMonorailUnit(stripe = '#dc2626', accent = '#991b1b', yTrack = 892, rtl = false, idSuffix = 'mk') {
  const uid = `mono3d-${idSuffix}`;

  // Curved perspective guideway pylons (taller/closer in foreground center, receding on edges)
  const pylonXs = [130, 345, 570, 815, 1085, 1340, 1575, 1795];
  const pylons = pylonXs
    .map((px) => {
      const norm = (px - 960) / 960; // -1..1
      const depth = 1 - Math.abs(norm) * 0.24; // 0.76 at edges -> 1.0 at center
      const yTop = yTrack + 4 + (1 - norm * norm) * 14;
      const w = 22 * depth;
      const sideW = 8 * depth;
      return `
        <g opacity="${(0.68 + depth * 0.28).toFixed(2)}">
          <!-- 3D Pylon Capital (front + shaded side face) -->
          <polygon points="${px - w * 0.6},${yTop + 8} ${px + w * 0.6},${yTop + 8} ${px + w * 0.42},${yTop + 20} ${px - w * 0.42},${yTop + 20}" fill="url(#${uid}-pylon-front)" />
          <polygon points="${px + w * 0.6},${yTop + 8} ${px + w * 0.6 + sideW},${yTop + 5} ${px + w * 0.42 + sideW},${yTop + 17} ${px + w * 0.42},${yTop + 20}" fill="#0f172a" opacity="0.72" />
          <!-- 3D Tapered Concrete Column (front face + shaded 3D right depth face) -->
          <polygon points="${px - w * 0.4},${yTop + 20} ${px + w * 0.4},${yTop + 20} ${px + w * 0.34},${yTop + 190} ${px - w * 0.34},${yTop + 190}" fill="url(#${uid}-pylon-front)" />
          <polygon points="${px + w * 0.4},${yTop + 20} ${px + w * 0.4 + sideW * 0.85},${yTop + 17} ${px + w * 0.34 + sideW * 0.75},${yTop + 188} ${px + w * 0.34},${yTop + 190}" fill="url(#${uid}-pylon-side)" />
          <!-- Sun/Moon Rim Highlight -->
          <line x1="${px - w * 0.38}" y1="${yTop + 20}" x2="${px - w * 0.32}" y2="${yTop + 160}" stroke="#e2e8f0" stroke-width="1.2" opacity="0.28" />
        </g>
      `;
    })
    .join('');

  // 5 Articulated 3D Passenger Cars (showing angled 3D roof plane + curved fuselage + recessed skirt)
  const carXs = [98, 204, 310, 416, 522];
  const cars = carXs
    .map(
      (cx) => `
      <!-- 3D Inter-car Recessed Bellows Joint -->
      <path d="M${cx - 8},3 L${cx},3 L${cx},35 L${cx - 8},35 Z" fill="#0f172a" />
      <polygon points="${cx - 8},3 ${cx - 3},-2 ${cx + 5},-2 ${cx},3" fill="#1e293b" />
      <line x1="${cx - 5}" y1="4" x2="${cx - 5}" y2="34" stroke="#475569" stroke-width="1" />
      <line x1="${cx - 2}" y1="4" x2="${cx - 2}" y2="34" stroke="#334155" stroke-width="1" />

      <!-- 3D Roof Top Plane (Oblique Perspective Depth) -->
      <polygon points="${cx},4 ${cx + 6},-3 ${cx + 104},-3 ${cx + 98},4" fill="url(#${uid}-roof)" />
      <!-- Roof HVAC Pods in 3D -->
      <polygon points="${cx + 28},-1 ${cx + 31},-4 ${cx + 72},-4 ${cx + 69},-1" fill="#cbd5e1" opacity="0.85" />

      <!-- Main Curved 3D Side Fuselage -->
      <rect x="${cx}" y="4" width="98" height="33" rx="1.5" fill="url(#${uid}-shell)" />
      <!-- Glossy Upper Bevel Edge -->
      <rect x="${cx}" y="4" width="98" height="2.4" fill="#ffffff" opacity="0.72" />
      <!-- Bold Resort Livery Stripe with 3D Bevel -->
      <rect x="${cx}" y="21" width="98" height="6.8" fill="url(#${uid}-stripe)" />
      <line x1="${cx}" y1="21" x2="${cx + 98}" y2="21" stroke="#ffffff" stroke-width="0.7" opacity="0.45" />
      <line x1="${cx}" y1="28" x2="${cx + 98}" y2="28" stroke="#020617" stroke-width="1" opacity="0.5" />
      <!-- Shaded Lower Bogie Skirt Straddling Concrete Beam -->
      <rect x="${cx}" y="28.5" width="98" height="8.5" fill="url(#${uid}-skirt)" />

      <!-- Recessed Illuminated 3D Passenger Windows (Dark Frame + Warm Cabin Interior) -->
      <g>
        <rect x="${cx + 6}" y="9" width="18" height="9.5" rx="1.5" fill="#0f172a" />
        <rect x="${cx + 7.2}" y="10" width="15.6" height="7.5" rx="1" fill="url(#${uid}-win)" />
        <rect x="${cx + 28}" y="9" width="18" height="9.5" rx="1.5" fill="#0f172a" />
        <rect x="${cx + 29.2}" y="10" width="15.6" height="7.5" rx="1" fill="url(#${uid}-win)" />
        <rect x="${cx + 50}" y="9" width="18" height="9.5" rx="1.5" fill="#0f172a" />
        <rect x="${cx + 51.2}" y="10" width="15.6" height="7.5" rx="1" fill="url(#${uid}-win)" />
        <rect x="${cx + 72}" y="9" width="18" height="9.5" rx="1.5" fill="#0f172a" />
        <rect x="${cx + 73.2}" y="10" width="15.6" height="7.5" rx="1" fill="url(#${uid}-win)" />
      </g>
    `
    )
    .join('');

  const lights = rtl
    ? `
      <!-- Volumetric 3D Dual Headlight Beam (Traveling Left) -->
      <polygon points="8,24 -155,2 -155,46" fill="url(#${uid}-beam-l)" opacity="0.82" />
      <ellipse cx="9" cy="24" rx="3.8" ry="2.6" fill="#fffbeb" />
      <ellipse cx="705" cy="24" rx="2.8" ry="2.2" fill="#ef4444" />
    `
    : `
      <!-- Volumetric 3D Dual Headlight Beam (Traveling Right) -->
      <polygon points="706,24 868,2 868,46" fill="url(#${uid}-beam-r)" opacity="0.82" />
      <ellipse cx="705" cy="24" rx="3.8" ry="2.6" fill="#fffbeb" />
      <ellipse cx="9" cy="24" rx="2.8" ry="2.2" fill="#ef4444" />
    `;

  return `
    <g>
      <defs>
        <linearGradient id="${uid}-beam-top" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#cbd5e1" />
          <stop offset="100%" stop-color="#64748b" />
        </linearGradient>
        <linearGradient id="${uid}-beam-face" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#475569" />
          <stop offset="55%" stop-color="#1e293b" />
          <stop offset="100%" stop-color="#091021" />
        </linearGradient>
        <linearGradient id="${uid}-pylon-front" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#475569" stop-opacity="0.98" />
          <stop offset="72%" stop-color="#1e293b" stop-opacity="0.96" />
          <stop offset="100%" stop-color="#0b1630" stop-opacity="0.88" />
        </linearGradient>
        <linearGradient id="${uid}-pylon-side" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0f172a" stop-opacity="0.98" />
          <stop offset="75%" stop-color="#091021" stop-opacity="0.95" />
          <stop offset="100%" stop-color="#040814" stop-opacity="0.85" />
        </linearGradient>
        <linearGradient id="${uid}-roof" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ffffff" />
          <stop offset="100%" stop-color="#cbd5e1" />
        </linearGradient>
        <linearGradient id="${uid}-shell" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#f1f5f9" />
          <stop offset="46%" stop-color="#cbd5e1" />
          <stop offset="82%" stop-color="#64748b" />
          <stop offset="100%" stop-color="#334155" />
        </linearGradient>
        <linearGradient id="${uid}-skirt" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#334155" />
          <stop offset="100%" stop-color="#0f172a" />
        </linearGradient>
        <linearGradient id="${uid}-stripe" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${stripe}" />
          <stop offset="100%" stop-color="${accent}" />
        </linearGradient>
        <linearGradient id="${uid}-win" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fffbeb" />
          <stop offset="50%" stop-color="#fde047" />
          <stop offset="100%" stop-color="#d97706" />
        </linearGradient>
        <linearGradient id="${uid}-cockpit" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#7dd3fc" stop-opacity="0.6" />
          <stop offset="42%" stop-color="#0f172a" />
          <stop offset="100%" stop-color="#020617" />
        </linearGradient>
        <linearGradient id="${uid}-beam-r" x1="0" y1="0.5" x2="1" y2="0.5">
          <stop offset="0%" stop-color="#fef9c3" stop-opacity="0.82" />
          <stop offset="45%" stop-color="#fde68a" stop-opacity="0.24" />
          <stop offset="100%" stop-color="#fde68a" stop-opacity="0" />
        </linearGradient>
        <linearGradient id="${uid}-beam-l" x1="1" y1="0.5" x2="0" y2="0.5">
          <stop offset="0%" stop-color="#fef9c3" stop-opacity="0.82" />
          <stop offset="45%" stop-color="#fde68a" stop-opacity="0.24" />
          <stop offset="100%" stop-color="#fde68a" stop-opacity="0" />
        </linearGradient>
        <linearGradient id="${uid}-underglow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fde047" stop-opacity="0.38" />
          <stop offset="100%" stop-color="#fde047" stop-opacity="0" />
        </linearGradient>
      </defs>

      <!-- 3D Tapered Concrete Pylons -->
      ${pylons}

      <!-- 3D Gently Curved Perspective Concrete Guideway Beam (Top Running Plane + Shaded Side Face) -->
      <path d="M0,${yTrack - 1} Q960,${yTrack + 17} 1920,${yTrack - 1} L1920,${yTrack + 4} Q960,${yTrack + 22} 0,${yTrack + 4} Z" fill="url(#${uid}-beam-top)" />
      <path d="M0,${yTrack + 4} Q960,${yTrack + 22} 1920,${yTrack + 4} L1920,${yTrack + 17} Q960,${yTrack + 36} 0,${yTrack + 17} Z" fill="url(#${uid}-beam-face)" />
      <path d="M0,${yTrack - 1} Q960,${yTrack + 17} 1920,${yTrack - 1}" stroke="#f1f5f9" stroke-width="1.3" fill="none" opacity="0.52" />

      <!-- 3D 6-Car Articulated Mark VI Monorail Following Curved Perspective Arc -->
      <g class="${rtl ? 'anim-monorail-rtl' : 'anim-monorail-ltr'}">
        <g transform="translate(-356, -33)">
          <!-- Warm Cabin Underglow & Cast Shadow on Beam -->
          <ellipse cx="357" cy="40" rx="335" ry="7" fill="url(#${uid}-underglow)" />
          <rect x="18" y="36" width="678" height="4" rx="2" fill="#020617" opacity="0.45" />

          <!-- Left 3D Bullet Nose Car (Roof Plane + Sculpted Nose + Panoramic Cockpit) -->
          <polygon points="90,4 96,-3 55,-3 44,4" fill="url(#${uid}-roof)" />
          <path d="M90,4 L46,4 C24,4 7,15 3,26 C1,32 6,37 16,37 L90,37 Z" fill="url(#${uid}-shell)" />
          <path d="M90,5 L46,5 C28,5 16,12 10,18" stroke="#ffffff" stroke-width="2" fill="none" opacity="0.78" />
          <path d="M90,21 L9,21 C6,23.5 5.5,26 7,28 L90,28 Z" fill="url(#${uid}-stripe)" />
          <path d="M90,28.5 L7,28.5 C9,34 13,37 18,37 L90,37 Z" fill="url(#${uid}-skirt)" />
          <!-- 3D Wrapped Cockpit Glass -->
          <path d="M54,8 L29,8 C19,10 13,15 11,19 L51,19 Z" fill="url(#${uid}-cockpit)" />
          <path d="M36,9 L26,18" stroke="#bae6fd" stroke-width="1.6" opacity="0.45" />
          <rect x="59" y="9" width="23" height="9.5" rx="1.5" fill="#0f172a" />
          <rect x="60.2" y="10" width="20.6" height="7.5" rx="1" fill="url(#${uid}-win)" />

          <!-- 5 Articulated 3D Middle Cars -->
          ${cars}

          <!-- Right 3D Articulated Joint & Sculpted Bullet Nose Car -->
          <rect x="620" y="3" width="8" height="32" fill="#0f172a" />
          <polygon points="620,3 625,-2 633,-2 628,3" fill="#1e293b" />
          <polygon points="628,4 634,-3 674,-3 668,4" fill="url(#${uid}-roof)" />
          <path d="M628,4 L668,4 C690,4 707,15 711,26 C713,32 708,37 698,37 L628,37 Z" fill="url(#${uid}-shell)" />
          <path d="M628,5 L668,5 C686,5 698,12 704,18" stroke="#ffffff" stroke-width="2" fill="none" opacity="0.78" />
          <path d="M628,21 L705,21 C708,23.5 708.5,26 707,28 L628,28 Z" fill="url(#${uid}-stripe)" />
          <path d="M628,28.5 L707,28.5 C705,34 701,37 696,37 L628,37 Z" fill="url(#${uid}-skirt)" />
          <path d="M660,8 L685,8 C695,10 701,15 703,19 L663,19 Z" fill="url(#${uid}-cockpit)" />
          <path d="M678,9 L688,18" stroke="#bae6fd" stroke-width="1.6" opacity="0.45" />
          <rect x="633" y="9" width="23" height="9.5" rx="1.5" fill="#0f172a" />
          <rect x="634.2" y="10" width="20.6" height="7.5" rx="1" fill="url(#${uid}-win)" />

          ${lights}
        </g>
      </g>
    </g>
  `;
}

/* ========================================================================== */
/* 2. 3D CONVERGING-PERSPECTIVE DISNEY SKYLINER (DEPTH SCALING + SWAY)        */
/* ========================================================================== */
function buildSkylinerCharacterWrap(wrapType) {
  if (wrapType === 'mickey') {
    // Classic Red Mickey & Minnie Skyliner Gondola Wrap!
    return `
      <!-- Mickey & Minnie Silhouettes Looking Out the Gondola Windows -->
      <g opacity="0.92">
        <!-- Left Window: Mickey Mouse -->
        <circle cx="-17.5" cy="36.5" r="2.7" fill="#0f172a" />
        <circle cx="-11.5" cy="36.5" r="2.7" fill="#0f172a" />
        <circle cx="-14.5" cy="40.5" r="4.1" fill="#0f172a" />
        <ellipse cx="-14.5" cy="41.5" rx="3.1" ry="2.5" fill="#f3cfa8" />
        <ellipse cx="-14.5" cy="47.2" rx="4.6" ry="2.4" fill="#dc2626" />
        <!-- Right Window: Minnie Mouse with Classic Red Bow -->
        <circle cx="9.2" cy="36.8" r="2.6" fill="#0f172a" />
        <circle cx="15.2" cy="36.8" r="2.6" fill="#0f172a" />
        <circle cx="12.2" cy="40.8" r="3.9" fill="#0f172a" />
        <ellipse cx="12.2" cy="41.8" rx="2.9" ry="2.3" fill="#f5d4b2" />
        <polygon points="12.2,36.6 8.8,34.4 9.2,37.8" fill="#ef4444" />
        <polygon points="12.2,36.6 15.6,34.4 15.2,37.8" fill="#ef4444" />
        <circle cx="12.2" cy="36.6" r="1.1" fill="#fef08a" />
      </g>
      <!-- Lower Wrap Vinyl Graphics: Polka Dots & Classic Mickey Emblem -->
      <g fill="#fef3c7" opacity="0.82">
        <circle cx="-16" cy="56.5" r="1.6" /><circle cx="-9" cy="60.5" r="1.3" />
        <circle cx="10" cy="56.5" r="1.5" /><circle cx="16.5" cy="60" r="1.3" />
        <!-- Center Gold Mickey Head Emblem -->
        <circle cx="-2.4" cy="55.2" r="2.1" fill="#F5C542" />
        <circle cx="2.4" cy="55.2" r="2.1" fill="#F5C542" />
        <circle cx="0" cy="58.4" r="3.3" fill="#F5C542" />
      </g>
    `;
  }

  if (wrapType === 'donald') {
    // Classic Royal Blue Donald & Daisy Skyliner Gondola Wrap!
    return `
      <!-- Donald & Daisy Looking Out the Gondola Windows -->
      <g opacity="0.92">
        <!-- Left Window: Donald Duck in Sailor Cap -->
        <circle cx="-14.5" cy="41.2" r="4.0" fill="#f8fafc" />
        <ellipse cx="-11.5" cy="42.4" rx="2.6" ry="1.3" fill="#f59e0b" />
        <ellipse cx="-15" cy="37.2" rx="3.8" ry="1.8" fill="#2563eb" transform="rotate(-10 -15 37.2)" />
        <rect x="-18.5" y="45.2" width="8" height="3.6" rx="1.5" fill="#1d4ed8" />
        <!-- Right Window: Daisy Duck with Pink Bow -->
        <circle cx="12.2" cy="41.4" r="3.8" fill="#f8fafc" />
        <ellipse cx="9.4" cy="42.5" rx="2.3" ry="1.2" fill="#f59e0b" />
        <polygon points="12.2,37.2 8.8,35.2 9.4,38.4" fill="#ec4899" />
        <polygon points="12.2,37.2 15.6,35.2 15.0,38.4" fill="#ec4899" />
        <rect x="8.2" y="45.4" width="8" height="3.4" rx="1.5" fill="#a855f7" />
      </g>
      <!-- Lower Wrap Vinyl Graphics: Nautical Gold Star & Ribbon Stripes -->
      <path d="M-20,57 Q-10,53 0,57 Q10,61 20,57" stroke="#bae6fd" stroke-width="1.6" fill="none" opacity="0.78" />
      <circle cx="0" cy="58" r="2.8" fill="#F5C542" opacity="0.9" />
    `;
  }

  // Classic Gold Goofy & Pluto Skyliner Gondola Wrap!
  return `
    <!-- Goofy & Pluto Looking Out the Gondola Windows -->
    <g opacity="0.92">
      <!-- Left Window: Goofy in Tall Green Hat -->
      <path d="M-18,38.5 L-11,38.5 L-12.5,33.5 L-16.5,33.5 Z" fill="#16a34a" />
      <circle cx="-14.5" cy="41.8" r="3.7" fill="#0f172a" />
      <ellipse cx="-12.5" cy="43" rx="2.8" ry="1.9" fill="#f3cfa8" />
      <rect x="-18.2" y="45.5" width="7.5" height="3.3" rx="1.2" fill="#ea580c" />
      <!-- Right Window: Pluto with Floppy Ears & Green Collar -->
      <circle cx="12" cy="41.5" r="3.8" fill="#facc15" />
      <ellipse cx="15" cy="42.4" rx="2.5" ry="1.5" fill="#facc15" />
      <circle cx="17" cy="42" r="1.0" fill="#0f172a" />
      <path d="M9.2,40 Q7.5,44 9.2,46.5" stroke="#0f172a" stroke-width="2" fill="none" stroke-linecap="round" />
      <rect x="8.8" y="45.2" width="7" height="2.2" rx="1" fill="#16a34a" />
    </g>
    <!-- Lower Wrap Vinyl Graphics: Playful Paw Prints & Starburst -->
    <g fill="#fffbeb" opacity="0.82">
      <circle cx="-13" cy="58.5" r="2.3" /><circle cx="-15.5" cy="55.5" r="1.1" /><circle cx="-12.5" cy="54.8" r="1.1" /><circle cx="-10" cy="55.8" r="1.1" />
      <circle cx="12" cy="58.5" r="2.3" /><circle cx="9.5" cy="55.5" r="1.1" /><circle cx="12.5" cy="54.8" r="1.1" /><circle cx="15" cy="55.8" r="1.1" />
    </g>
  `;
}

function build3DSkylinerCabin(baseUid, colorKey, sideShade, trimColor, animClass, wrapType) {
  return `
    <g class="${animClass}">
      <g class="anim-cabin-sway">
        <g transform="scale(1.16)">
          <!-- 3D Grip Clamp on Haul Cable -->
          <rect x="-9" y="-3.5" width="18" height="7" rx="2" fill="#1e293b" stroke="#94a3b8" stroke-width="1" />
          <!-- Curved 3D Steel Hanger Arm -->
          <path d="M0,3 L0,17 Q0,24 -4,28 L0,31" stroke="#334155" stroke-width="3.6" fill="none" stroke-linecap="round" />
          <path d="M1.5,3 L1.5,17 Q1.5,24 -2.5,28" stroke="#94a3b8" stroke-width="1" fill="none" opacity="0.55" />
          <!-- 3D Roof Pod & Ventilation Housing -->
          <polygon points="-15,28 -11,24 15,24 19,28" fill="#e2e8f0" stroke="#334155" stroke-width="1" />

          <!-- 3D Shaded Right Depth Facet (Gives true volumetric thickness!) -->
          <path d="M17,29 L26,26 Q32,27 32,33 L34,54 Q33,63 24,65 L17,67 Z" fill="${sideShade}" stroke="#0f172a" stroke-width="1.2" />
          <!-- Right 3D Side Glass Panel (Angled Depth Window) -->
          <polygon points="21,34 30,32 31,47 22,49" fill="url(#${baseUid}-glass-side)" />

          <!-- Main Front-Left Curved 3D Cabin Shell -->
          <path d="M-24,33 Q-24,28 -16,28 L16,28 Q22,28 22,33 L24,55 Q24,66 14,67 L-16,67 Q-26,66 -26,55 Z" fill="url(#${baseUid}-${colorKey}-body)" stroke="#0f172a" stroke-width="1.5" />

          <!-- Recessed Warm Illuminated Panoramic Front-Side Windows -->
          <path d="M-21,34 L18,34 L20,49 L-22,49 Z" fill="url(#${baseUid}-glass)" />

          <!-- Authentic Disney World Skyliner Character Wrap Artwork! -->
          ${buildSkylinerCharacterWrap(wrapType)}

          <!-- Window Mullions & Diagonal Glass Specular Reflection -->
          <line x1="-2" y1="34" x2="-2" y2="49" stroke="#1e293b" stroke-width="1.8" />
          <polygon points="-18,35 -10,35 -15,48 -20,48" fill="#ffffff" opacity="0.24" />

          <!-- Lower Cabin Trim & Bottom 3D Under-Bevel -->
          <rect x="-23" y="49.5" width="45" height="2.5" fill="${trimColor}" />
          <path d="M-20,62 L18,62 L14,67 L-16,67 Z" fill="#0f172a" opacity="0.32" />
        </g>
      </g>
    </g>
  `;
}

export function buildSkylinerUnit(idSuffix = 'ep', direction = 'in') {
  const uid = `sky3d-${idSuffix}`;
  const isResortSky = direction === 'resort-sky';
  const isIn = direction === 'in';
  // Converging perspective tower coordinates (small distant tower on horizon, large detailed foreground tower)
  const leftTower = isIn
    ? { x: 240, yTop: 650, yBot: 850, s: 0.56 }
    : { x: 280, yTop: 525, yBot: 910, s: 1.08 };
  const rightTower = isIn
    ? { x: 1640, yTop: 505, yBot: 910, s: 1.08 }
    : { x: 1640, yTop: 654, yBot: 855, s: 0.56 };

  const renderTower = (tw) => {
    const w = 16 * tw.s;
    const arm = 42 * tw.s;
    return `
      <g opacity="${tw.s > 0.8 ? 0.9 : 0.65}">
        <!-- 3D Lattice Tower Front & Shaded Depth Side -->
        <polygon points="${tw.x - w},${tw.yBot} ${tw.x - w * 0.45},${tw.yTop} ${tw.x + w * 0.45},${tw.yTop} ${tw.x + w},${tw.yBot}" fill="url(#${uid}-tower)" />
        <polygon points="${tw.x + w * 0.45},${tw.yTop} ${tw.x + w * 0.85},${tw.yTop + 3} ${tw.x + w * 1.45},${tw.yBot} ${tw.x + w},${tw.yBot}" fill="#091021" opacity="0.72" />
        <!-- Structural Cross-Arm & Sheave Pulley Assembly -->
        <rect x="${tw.x - arm}" y="${tw.yTop}" width="${arm * 2}" height="${7 * tw.s}" rx="3" fill="#334155" />
        <circle cx="${tw.x - arm * 0.78}" cy="${tw.yTop + 3.5 * tw.s}" r="${4.5 * tw.s}" fill="#1e293b" stroke="#94a3b8" stroke-width="1.3" />
        <circle cx="${tw.x + arm * 0.78}" cy="${tw.yTop + 3.5 * tw.s}" r="${4.5 * tw.s}" fill="#1e293b" stroke="#94a3b8" stroke-width="1.3" />
        <!-- Pulsing Red Aviation Beacon -->
        <circle cx="${tw.x}" cy="${tw.yTop - 5 * tw.s}" r="${2.8 * tw.s}" fill="#ef4444" class="anim-neon" />
      </g>
    `;
  };

  const cableY1 = isResortSky ? 295 : isIn ? 682 : 496;
  const cableY2 = isResortSky ? 185 : isIn ? 474 : 688;
  const c1 = isResortSky ? 'anim-skyliner-sky-1' : isIn ? 'anim-skyliner-in-1' : 'anim-skyliner-out-1';
  const c2 = isResortSky ? 'anim-skyliner-sky-2' : isIn ? 'anim-skyliner-in-2' : 'anim-skyliner-out-2';
  const c3 = isResortSky ? 'anim-skyliner-sky-3' : isIn ? 'anim-skyliner-in-3' : 'anim-skyliner-out-3';
  const towersMarkup = isResortSky ? '' : `${renderTower(leftTower)}${renderTower(rightTower)}`;

  return `
    <g>
      <defs>
        <linearGradient id="${uid}-tower" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#475569" />
          <stop offset="55%" stop-color="#1e293b" />
          <stop offset="100%" stop-color="#0f172a" />
        </linearGradient>
        <linearGradient id="${uid}-glass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fef9c3" stop-opacity="0.9" />
          <stop offset="60%" stop-color="#f59e0b" stop-opacity="0.74" />
          <stop offset="100%" stop-color="#78350f" stop-opacity="0.86" />
        </linearGradient>
        <linearGradient id="${uid}-glass-side" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fde047" stop-opacity="0.62" />
          <stop offset="100%" stop-color="#451a03" stop-opacity="0.78" />
        </linearGradient>
        <linearGradient id="${uid}-gold-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fde047" />
          <stop offset="100%" stop-color="#b45309" />
        </linearGradient>
        <linearGradient id="${uid}-blue-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#38bdf8" />
          <stop offset="100%" stop-color="#1e40af" />
        </linearGradient>
        <linearGradient id="${uid}-red-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fb7185" />
          <stop offset="100%" stop-color="#9f1239" />
        </linearGradient>
      </defs>

      ${towersMarkup}

      <!-- Converging 3D Haul & Return Cables -->
      <line x1="-60" y1="${cableY1}" x2="1980" y2="${cableY2}" stroke="#0f172a" stroke-width="${isResortSky ? 2.2 : 3}" opacity="${isResortSky ? 0.65 : 0.82}" />
      <line x1="-60" y1="${cableY1 - 1}" x2="1980" y2="${cableY2 - 1}" stroke="#e2e8f0" stroke-width="0.8" opacity="0.32" />
      <line x1="-60" y1="${cableY1 + (isIn || isResortSky ? 4 : 11)}" x2="1980" y2="${cableY2 + (isIn || isResortSky ? 11 : 4)}" stroke="#0f172a" stroke-width="1.4" opacity="0.36" />

      <!-- 3 Volumetric Character-Wrapped Disney Skyliner Cabins Scaling Through Depth -->
      ${build3DSkylinerCabin(uid, 'gold', '#78350f', '#fef08a', c1, 'goofy')}
      ${build3DSkylinerCabin(uid, 'blue', '#1e3a8a', '#bae6fd', c2, 'donald')}
      ${build3DSkylinerCabin(uid, 'red', '#881337', '#fecdd3', c3, 'mickey')}
    </g>
  `;
}

/* ========================================================================== */
/* 3. 3D 3/4-VIEW SEVEN SEAS LAGOON FERRYBOAT (WITH EXPANDING V-WAKE)         */
/* ========================================================================== */
export function buildFerryUnit(rtl = false, idSuffix = 'mk', animClass = null) {
  const uid = `ferry3d-${idSuffix}`;
  const cls = animClass || (rtl ? 'anim-hs-boat' : 'anim-mk-boat');
  const flip = rtl ? 'transform="translate(268,0) scale(-1,1)"' : '';
  return `
    <g class="${cls}">
      <defs>
        <linearGradient id="${uid}-hull-side" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#f8fafc" />
          <stop offset="52%" stop-color="#cbd5e1" />
          <stop offset="100%" stop-color="#1e3a5f" />
        </linearGradient>
        <linearGradient id="${uid}-hull-bow" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#e2e8f0" />
          <stop offset="60%" stop-color="#64748b" />
          <stop offset="100%" stop-color="#0f172a" />
        </linearGradient>
        <linearGradient id="${uid}-deck" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fffbeb" />
          <stop offset="100%" stop-color="#cbd5e1" />
        </linearGradient>
        <linearGradient id="${uid}-refl" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fde047" stop-opacity="0.42" />
          <stop offset="60%" stop-color="#f59e0b" stop-opacity="0.14" />
          <stop offset="100%" stop-color="#f59e0b" stop-opacity="0" />
        </linearGradient>
        <linearGradient id="${uid}-wake" x1="1" y1="0.5" x2="0" y2="0.5">
          <stop offset="0%" stop-color="#e0f2fe" stop-opacity="0.68" />
          <stop offset="50%" stop-color="#7dd3fc" stop-opacity="0.28" />
          <stop offset="100%" stop-color="#7dd3fc" stop-opacity="0" />
        </linearGradient>
      </defs>
      <g transform="translate(-134, -48)">
        <g ${flip}>
          <!-- Shimmering 3D Water Reflection Gliding Underneath -->
          <ellipse class="anim-ripple" cx="132" cy="64" rx="118" ry="14" fill="url(#${uid}-refl)" />

          <!-- Expanding 3D Perspective V-Wake & Bow Foam -->
          <polygon points="248,54 -130,44 -145,67 242,58" fill="url(#${uid}-wake)" opacity="0.32" />
          <path d="M-125,52 L248,54" stroke="url(#${uid}-wake)" stroke-width="3.2" stroke-linecap="round" />
          <path d="M-95,63 L236,57" stroke="url(#${uid}-wake)" stroke-width="2" stroke-linecap="round" />

          <!-- Twin 3D Cylindrical Smokestacks with Gold Collar & Shaded Side -->
          <rect x="92" y="-33" width="12" height="23" rx="2" fill="#334155" />
          <rect x="99" y="-33" width="5" height="23" rx="1" fill="#0f172a" />
          <rect x="92" y="-26" width="12" height="3.5" fill="#F5C542" />
          <rect x="150" y="-33" width="12" height="23" rx="2" fill="#334155" />
          <rect x="157" y="-33" width="5" height="23" rx="1" fill="#0f172a" />
          <rect x="150" y="-26" width="12" height="3.5" fill="#F5C542" />

          <!-- 3D Pilothouse / Captain's Bridge (Side + Angled Front Face + Roof Plane) -->
          <polygon points="104,-29 112,-35 154,-35 148,-29" fill="#9a3412" />
          <rect x="108" y="-29" width="38" height="19" fill="url(#${uid}-deck)" />
          <polygon points="146,-29 156,-25 156,-10 146,-10" fill="#94a3b8" />
          <rect x="113" y="-24" width="28" height="8" rx="1" fill="#fde047" />
          <polygon points="147,-24 154,-22 154,-15 147,-16" fill="#fbbf24" opacity="0.88" />

          <!-- Upper Deck 3D Roof Plane, Side Cabin & Angled Forward Facade -->
          <polygon points="36,-13 50,-20 218,-20 208,-13" fill="#1e3a5f" />
          <rect x="44" y="-13" width="160" height="23" fill="url(#${uid}-deck)" />
          <polygon points="204,-13 220,-8 220,10 204,10" fill="#94a3b8" />
          <g fill="#fde047" opacity="0.95">
            <rect x="52" y="-7" width="16" height="10" rx="2" />
            <rect x="76" y="-7" width="16" height="10" rx="2" />
            <rect x="100" y="-7" width="16" height="10" rx="2" />
            <rect x="124" y="-7" width="16" height="10" rx="2" />
            <rect x="148" y="-7" width="16" height="10" rx="2" />
            <rect x="172" y="-7" width="16" height="10" rx="2" />
            <polygon points="206,-7 217,-4 217,4 206,3" fill="#fbbf24" />
          </g>

          <!-- Main Lower Deck 3D Structure + Warm Promenade Bulbs -->
          <rect x="20" y="10" width="206" height="22" fill="#f1f5f9" />
          <polygon points="226,10 244,14 244,32 226,32" fill="#64748b" />
          <g fill="#fbbf24" opacity="0.95">
            <rect x="28" y="14" width="18" height="11" rx="1.5" />
            <rect x="54" y="14" width="18" height="11" rx="1.5" />
            <rect x="80" y="14" width="18" height="11" rx="1.5" />
            <rect x="106" y="14" width="18" height="11" rx="1.5" />
            <rect x="132" y="14" width="18" height="11" rx="1.5" />
            <rect x="158" y="14" width="18" height="11" rx="1.5" />
            <rect x="184" y="14" width="18" height="11" rx="1.5" />
            <polygon points="228,15 241,17 241,26 228,25" fill="#f59e0b" />
          </g>
          <g fill="#fffbeb">
            <circle cx="28" cy="10" r="1.6" /><circle cx="56" cy="10" r="1.6" /><circle cx="84" cy="10" r="1.6" />
            <circle cx="112" cy="10" r="1.6" /><circle cx="140" cy="10" r="1.6" /><circle cx="168" cy="10" r="1.6" />
            <circle cx="196" cy="10" r="1.6" /><circle cx="222" cy="10" r="1.6" />
          </g>

          <!-- Sculpted 3D Double-Ended Hull (Side Hull + Angled 3D Prow) -->
          <path d="M14,54 L230,54 L242,32 L2,32 Z" fill="url(#${uid}-hull-side)" />
          <path d="M230,54 L256,47 L264,29 L242,32 Z" fill="url(#${uid}-hull-bow)" />
          <path d="M6,37 L240,37 L261,33" stroke="#1e3a8a" stroke-width="2.8" fill="none" />
          <path d="M11,48 L234,48 L257,43" stroke="#991b1b" stroke-width="2.4" fill="none" opacity="0.85" />
          <!-- Warm Bow Navigation Lamp -->
          <circle cx="258" cy="31" r="3.2" fill="#fffbeb" />
        </g>
      </g>
    </g>
  `;
}

/* ========================================================================== */
/* 4. 3D DISNEYLAND MARK TWAIN PADDLEWHEEL STEAMBOAT (SPINNING PADDLEWHEEL!)  */
/* ========================================================================== */
export function buildMarkTwainUnit(idSuffix = 'dl', animClass = 'anim-dl-boat') {
  const uid = `mt3d-${idSuffix}`;
  return `
    <g class="${animClass}">
      <defs>
        <linearGradient id="${uid}-hull" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#f8fafc" />
          <stop offset="65%" stop-color="#cbd5e1" />
          <stop offset="100%" stop-color="#1e293b" />
        </linearGradient>
        <linearGradient id="${uid}-refl" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fde047" stop-opacity="0.42" />
          <stop offset="100%" stop-color="#fde047" stop-opacity="0" />
        </linearGradient>
        <linearGradient id="${uid}-wake" x1="0" y1="0.5" x2="1" y2="0.5">
          <stop offset="0%" stop-color="#e0f2fe" stop-opacity="0.65" />
          <stop offset="100%" stop-color="#7dd3fc" stop-opacity="0" />
        </linearGradient>
      </defs>
      <g transform="translate(-130, -56)">
        <!-- Shimmering Golden Reflection & Trailing Paddlewheel Wake -->
        <ellipse class="anim-ripple" cx="128" cy="68" rx="115" ry="13" fill="url(#${uid}-refl)" />
        <path d="M22,58 L345,58" stroke="url(#${uid}-wake)" stroke-width="3.6" stroke-linecap="round" />
        <path d="M40,65 L315,62" stroke="url(#${uid}-wake)" stroke-width="2" stroke-linecap="round" />

        <!-- Tall Twin Fluted Black Smokestacks Forward (Left-Facing) -->
        <rect x="64" y="-52" width="9" height="44" fill="#1e293b" />
        <rect x="62" y="-54" width="13" height="5" fill="#F5C542" />
        <rect x="82" y="-52" width="9" height="44" fill="#0f172a" />
        <rect x="80" y="-54" width="13" height="5" fill="#F5C542" />

        <!-- 3D Ornate Texas Deck & Pilothouse -->
        <polygon points="96,-34 104,-40 152,-40 146,-34" fill="#7c2d12" />
        <rect x="102" y="-34" width="44" height="17" fill="#fffbeb" />
        <rect x="108" y="-29" width="32" height="8" rx="1.5" fill="#fde047" />

        <!-- 3D Upper Promenade Deck -->
        <polygon points="48,-17 58,-22 204,-22 196,-17" fill="#cbd5e1" />
        <rect x="52" y="-17" width="144" height="22" fill="#f8fafc" stroke="#94a3b8" stroke-width="0.9" />
        <g fill="#fbbf24">
          <rect x="62" y="-12" width="16" height="11" rx="2" />
          <rect x="86" y="-12" width="16" height="11" rx="2" />
          <rect x="110" y="-12" width="16" height="11" rx="2" />
          <rect x="134" y="-12" width="16" height="11" rx="2" />
          <rect x="158" y="-12" width="16" height="11" rx="2" />
        </g>

        <!-- 3D Main Salon Deck -->
        <rect x="30" y="5" width="184" height="23" fill="#fffbeb" stroke="#cbd5e1" stroke-width="0.9" />
        <g fill="#fde047">
          <rect x="42" y="9" width="18" height="12" rx="2" />
          <rect x="68" y="9" width="18" height="12" rx="2" />
          <rect x="94" y="9" width="18" height="12" rx="2" />
          <rect x="120" y="9" width="18" height="12" rx="2" />
          <rect x="146" y="9" width="18" height="12" rx="2" />
          <rect x="172" y="9" width="18" height="12" rx="2" />
        </g>

        <!-- Spinning Crimson Stern Paddlewheel (Right Rear) -->
        <g transform="translate(226, 36)">
          <g class="anim-paddlewheel">
            <circle cx="0" cy="0" r="22" fill="none" stroke="#dc2626" stroke-width="4" />
            <g stroke="#ef4444" stroke-width="3">
              <line x1="-22" y1="0" x2="22" y2="0" />
              <line x1="0" y1="-22" x2="0" y2="22" />
              <line x1="-15" y1="-15" x2="15" y2="15" />
              <line x1="15" y1="-15" x2="-15" y2="15" />
            </g>
            <circle cx="0" cy="0" r="5" fill="#F5C542" />
          </g>
          <ellipse cx="0" cy="20" rx="24" ry="4" fill="#e0f2fe" opacity="0.6" />
        </g>

        <!-- 3D Steamboat Hull & Angled Bow -->
        <path d="M18,56 L216,56 L220,28 L28,28 Z" fill="url(#${uid}-hull)" />
        <path d="M18,56 L2,46 L10,28 L28,28 Z" fill="#94a3b8" />
        <line x1="12" y1="34" x2="218" y2="34" stroke="#b91c1c" stroke-width="2.5" />
        <circle cx="10" cy="28" r="3.2" fill="#fffbeb" />
      </g>
    </g>
  `;
}

/* ========================================================================== */
/* 5. 3D FRIENDSHIP WATER TAXI (EPCOT WORLD SHOWCASE / HS ECHO LAKE / DCA)    */
/* ========================================================================== */
export function buildFriendshipBoatUnit(rtl = false, idSuffix = 'ep', animClass = null) {
  const uid = `fr3d-${idSuffix}`;
  const cls = animClass || (rtl ? 'anim-hs-boat' : 'anim-epcot-boat');
  const flip = rtl ? 'transform="translate(180,0) scale(-1,1)"' : '';
  return `
    <g class="${cls}">
      <defs>
        <linearGradient id="${uid}-hull" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#f1ebe0" />
          <stop offset="32%" stop-color="#1e4268" />
          <stop offset="100%" stop-color="#0b1c33" />
        </linearGradient>
        <linearGradient id="${uid}-cabin" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#e9e2d4" />
          <stop offset="100%" stop-color="#b6aea0" />
        </linearGradient>
        <linearGradient id="${uid}-refl" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#f59e0b" stop-opacity="0.44" />
          <stop offset="55%" stop-color="#fbbf24" stop-opacity="0.16" />
          <stop offset="100%" stop-color="#f59e0b" stop-opacity="0" />
        </linearGradient>
        <linearGradient id="${uid}-wake" x1="1" y1="0.5" x2="0" y2="0.5">
          <stop offset="0%" stop-color="#e2e8f0" stop-opacity="0.58" />
          <stop offset="55%" stop-color="#93c5fd" stop-opacity="0.22" />
          <stop offset="100%" stop-color="#7dd3fc" stop-opacity="0" />
        </linearGradient>
        <linearGradient id="${uid}-beam" x1="0" y1="0.5" x2="1" y2="0.5">
          <stop offset="0%" stop-color="#fef9c3" stop-opacity="0.72" />
          <stop offset="45%" stop-color="#fde68a" stop-opacity="0.22" />
          <stop offset="100%" stop-color="#fde68a" stop-opacity="0" />
        </linearGradient>
      </defs>
      <g transform="translate(-90, -34)">
        <g ${flip}>
          <ellipse class="anim-ripple" cx="92" cy="49" rx="92" ry="11" fill="url(#${uid}-refl)" />
          <path d="M-92,40 L178,40" stroke="url(#${uid}-wake)" stroke-width="2.6" stroke-linecap="round" />
          <path d="M-66,46 L165,43" stroke="url(#${uid}-wake)" stroke-width="1.6" stroke-linecap="round" />

          <!-- 3D Curved Twilight Cabin Roof & Side Enclosure -->
          <polygon points="18,4 30,-4 150,-4 142,4" fill="#d6d0c4" stroke="#334155" stroke-width="0.7" />
          <rect x="22" y="4" width="120" height="17" fill="url(#${uid}-cabin)" stroke="#475569" stroke-width="0.7" />
          <polygon points="142,4 158,8 158,21 142,21" fill="#64748b" stroke="#334155" stroke-width="0.7" />
          <!-- Warm Candlelit Panoramic Cabin Windows -->
          <g fill="#fcd34d" opacity="0.92" stroke="#78350f" stroke-width="0.6">
            <rect x="28" y="7" width="18" height="9" rx="1.5" />
            <rect x="52" y="7" width="18" height="9" rx="1.5" />
            <rect x="76" y="7" width="18" height="9" rx="1.5" />
            <rect x="100" y="7" width="18" height="9" rx="1.5" />
            <rect x="124" y="7" width="13" height="9" rx="1.5" />
            <polygon points="144,8 155,10 155,17 144,16" fill="#f59e0b" />
          </g>
          <!-- Subtle Overhead Brass Lantern Bulbs -->
          <g fill="#fffbeb" opacity="0.85">
            <circle cx="37" cy="5.2" r="1.1" /><circle cx="61" cy="5.2" r="1.1" /><circle cx="85" cy="5.2" r="1.1" />
            <circle cx="109" cy="5.2" r="1.1" /><circle cx="131" cy="5.2" r="1.1" />
          </g>

          <!-- Sculpted 3D Deep Nautical Navy & Mahogany-Trim Hull -->
          <path d="M10,40 L164,40 L175,21 L4,21 Z" fill="url(#${uid}-hull)" stroke="#081426" stroke-width="0.8" />
          <path d="M164,40 L180,34 L185,19 L175,21 Z" fill="#0d2542" stroke="#081426" stroke-width="0.8" />
          <path d="M5,23 L183,21" stroke="#d97706" stroke-width="2" />
          <path d="M10,36 L167,36 L181,32" stroke="#cbd5e1" stroke-width="1.2" opacity="0.42" fill="none" />
          <!-- Soft Warm Bow Headlamp & Forward Light Cone (makes heading direction unmistakable!) -->
          <polygon points="181,18 242,4 242,36 181,24" fill="url(#${uid}-beam)" />
          <circle cx="181" cy="21" r="2.8" fill="#fffbeb" />
        </g>
      </g>
    </g>
  `;
}
