/**
 * Realistic Concept-Art Vector Resort Transportation Builders (1920x1080)
 * Pure GPU-accelerated CSS transform motion — ZERO CSS filters, ZERO backdrop-blur.
 * Includes:
 *  - 6-car articulated Mark VI Monorail with sculpted beam, headlight beam, cabin glow & reflections
 *  - Dual-cable Disney Skyliner with steel lattice towers, sheave assemblies & curved glowing cabins
 *  - Double-decker Seven Seas Lagoon Ferryboat with pilothouse, smokestacks, wake & water reflections
 */

export function buildMonorailUnit(stripe = '#dc2626', accent = '#991b1b', yTrack = 892, rtl = false, idSuffix = 'mk') {
  const uid = `mono-${idSuffix}`;
  // 5-car articulated sleek train (~660px long)
  const carXs = [92, 198, 304, 410, 516];
  const carBody = carXs
    .map(
      (cx) => `
      <!-- Car section -->
      <rect x="${cx}" y="5" width="98" height="31" rx="2" fill="url(#${uid}-shell)" />
      <!-- Roof metallic highlight -->
      <rect x="${cx + 2}" y="6" width="94" height="3" rx="1.5" fill="#ffffff" opacity="0.72" />
      <!-- Resort Line stripe -->
      <rect x="${cx}" y="21" width="98" height="6.5" fill="url(#${uid}-stripe)" />
      <rect x="${cx}" y="20" width="98" height="1" fill="#0f172a" opacity="0.45" />
      <rect x="${cx}" y="27.5" width="98" height="1" fill="#0f172a" opacity="0.35" />
      <!-- Shaded skirt wrapping beam -->
      <rect x="${cx}" y="28.5" width="98" height="7.5" fill="#334155" opacity="0.88" />
      <!-- Warm illuminated cabin windows with mullions -->
      <g fill="url(#${uid}-win)">
        <rect x="${cx + 7}" y="10.5" width="17" height="8" rx="1.5" />
        <rect x="${cx + 28}" y="10.5" width="18" height="8" rx="1.5" />
        <rect x="${cx + 50}" y="10.5" width="18" height="8" rx="1.5" />
        <rect x="${cx + 72}" y="10.5" width="18" height="8" rx="1.5" />
      </g>
      <!-- Articulation bellows joint -->
      <rect x="${cx - 8}" y="7" width="8" height="27" fill="#1e293b" />
      <line x1="${cx - 5.5}" y1="8" x2="${cx - 5.5}" y2="33" stroke="#475569" stroke-width="1" />
      <line x1="${cx - 2.5}" y1="8" x2="${cx - 2.5}" y2="33" stroke="#475569" stroke-width="1" />
    `
    )
    .join('');

  // Headlight shines in direction of travel (right for LTR, left for RTL)
  const headlight = rtl
    ? `
      <!-- Forward Headlight Cone (Left) -->
      <polygon points="8,24 -130,6 -130,42" fill="url(#${uid}-beam-l)" opacity="0.75" />
      <circle cx="8" cy="24" r="3.2" fill="#fffbeb" />
      <!-- Rear Taillight (Right) -->
      <circle cx="696" cy="24" r="2.6" fill="#ef4444" />
    `
    : `
      <!-- Forward Headlight Cone (Right) -->
      <polygon points="696,24 834,6 834,42" fill="url(#${uid}-beam-r)" opacity="0.75" />
      <circle cx="696" cy="24" r="3.2" fill="#fffbeb" />
      <!-- Rear Taillight (Left) -->
      <circle cx="8" cy="24" r="2.6" fill="#ef4444" />
    `;

  const pylons = Array.from({ length: 10 }, (_, i) => {
    const px = 110 + i * 195;
    return `
      <g>
        <!-- Pylon Capital -->
        <path d="M${px - 10},${yTrack + 12} L${px + 28},${yTrack + 12} L${px + 21},${yTrack + 24} L${px - 3},${yTrack + 24} Z" fill="url(#${uid}-pylon)" />
        <!-- Tapered Concrete Column -->
        <path d="M${px - 2},${yTrack + 24} L${px + 20},${yTrack + 24} L${px + 17},${yTrack + 195} L${px + 1},${yTrack + 195} Z" fill="url(#${uid}-pylon)" />
        <!-- Column Highlight Edge -->
        <line x1="${px + 1}" y1="${yTrack + 24}" x2="${px + 3}" y2="${yTrack + 185}" stroke="#cbd5e1" stroke-width="1.2" opacity="0.22" />
      </g>
    `;
  }).join('');

  return `
    <g>
      <defs>
        <linearGradient id="${uid}-beam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#94a3b8" />
          <stop offset="28%" stop-color="#475569" />
          <stop offset="72%" stop-color="#1e293b" />
          <stop offset="100%" stop-color="#0f172a" />
        </linearGradient>
        <linearGradient id="${uid}-pylon" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#334155" stop-opacity="0.92" />
          <stop offset="55%" stop-color="#1e293b" stop-opacity="0.72" />
          <stop offset="100%" stop-color="#091533" stop-opacity="0.15" />
        </linearGradient>
        <linearGradient id="${uid}-shell" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#f8fafc" />
          <stop offset="48%" stop-color="#e2e8f0" />
          <stop offset="82%" stop-color="#94a3b8" />
          <stop offset="100%" stop-color="#475569" />
        </linearGradient>
        <linearGradient id="${uid}-stripe" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${stripe}" />
          <stop offset="100%" stop-color="${accent}" />
        </linearGradient>
        <linearGradient id="${uid}-win" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fef9c3" />
          <stop offset="55%" stop-color="#fde047" />
          <stop offset="100%" stop-color="#f59e0b" />
        </linearGradient>
        <linearGradient id="${uid}-cockpit" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.55" />
          <stop offset="45%" stop-color="#0f172a" />
          <stop offset="100%" stop-color="#020617" />
        </linearGradient>
        <linearGradient id="${uid}-beam-r" x1="0" y1="0.5" x2="1" y2="0.5">
          <stop offset="0%" stop-color="#fef9c3" stop-opacity="0.78" />
          <stop offset="45%" stop-color="#fde68a" stop-opacity="0.22" />
          <stop offset="100%" stop-color="#fde68a" stop-opacity="0" />
        </linearGradient>
        <linearGradient id="${uid}-beam-l" x1="1" y1="0.5" x2="0" y2="0.5">
          <stop offset="0%" stop-color="#fef9c3" stop-opacity="0.78" />
          <stop offset="45%" stop-color="#fde68a" stop-opacity="0.22" />
          <stop offset="100%" stop-color="#fde68a" stop-opacity="0" />
        </linearGradient>
        <linearGradient id="${uid}-underglow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fde047" stop-opacity="0.32" />
          <stop offset="100%" stop-color="#fde047" stop-opacity="0" />
        </linearGradient>
      </defs>

      <!-- Tapered Concrete Pylons -->
      ${pylons}

      <!-- Sculpted Concrete Monorail Guideway Beam -->
      <rect x="0" y="${yTrack}" width="1920" height="13" fill="url(#${uid}-beam)" />
      <rect x="0" y="${yTrack}" width="1920" height="2" fill="#e2e8f0" opacity="0.55" />
      <rect x="0" y="${yTrack + 12}" width="1920" height="2" fill="#020617" opacity="0.7" />

      <!-- Moving 6-Car Articulated Mark VI Monorail -->
      <g class="${rtl ? 'anim-monorail-rtl' : 'anim-monorail-ltr'}">
        <g transform="translate(0, ${yTrack - 33})">
          <!-- Warm Cabin Glow Cast onto Beam Top -->
          <rect x="28" y="33" width="648" height="10" rx="5" fill="url(#${uid}-underglow)" />

          <!-- Left Aerodynamic Bullet Nose Car -->
          <path d="M84,5 L46,5 C24,5 7,16 3,26 C1,31 5,36 14,36 L84,36 Z" fill="url(#${uid}-shell)" />
          <path d="M84,6 L47,6 C30,6 18,12 12,18" stroke="#ffffff" stroke-width="2" fill="none" opacity="0.7" />
          <path d="M84,21 L10,21 C7,23 6,25.5 7,27.5 L84,27.5 Z" fill="url(#${uid}-stripe)" />
          <path d="M84,28.5 L8,28.5 C9,33 12,36 16,36 L84,36 Z" fill="#334155" opacity="0.9" />
          <!-- Left Panoramic Cockpit Windshield -->
          <path d="M52,9 L28,9 C19,11 13,15 11,19 L49,19 Z" fill="url(#${uid}-cockpit)" />
          <rect x="57" y="10.5" width="20" height="8" rx="1.5" fill="url(#${uid}-win)" />

          <!-- 5 Articulated Middle Passenger Cars -->
          ${carBody}

          <!-- Right Articulated Joint & Aerodynamic Bullet Nose Car -->
          <rect x="614" y="7" width="8" height="27" fill="#1e293b" />
          <path d="M622,5 L658,5 C680,5 697,16 701,26 C703,31 699,36 690,36 L622,36 Z" fill="url(#${uid}-shell)" />
          <path d="M622,6 L657,6 C674,6 686,12 692,18" stroke="#ffffff" stroke-width="2" fill="none" opacity="0.7" />
          <path d="M622,21 L694,21 C697,23 698,25.5 697,27.5 L622,27.5 Z" fill="url(#${uid}-stripe)" />
          <path d="M622,28.5 L696,28.5 C695,33 692,36 688,36 L622,36 Z" fill="#334155" opacity="0.9" />
          <!-- Right Panoramic Cockpit Windshield -->
          <path d="M652,9 L676,9 C685,11 691,15 693,19 L655,19 Z" fill="url(#${uid}-cockpit)" />
          <rect x="627" y="10.5" width="20" height="8" rx="1.5" fill="url(#${uid}-win)" />

          ${headlight}
        </g>
      </g>
    </g>
  `;
}

function buildSkylinerCabin(baseUid, colorKey, bodyTop, bodyBottom, stripeColor, animClass) {
  return `
    <g class="${animClass}">
      <!-- Cable Grip Clamp -->
      <rect x="-8" y="-3" width="16" height="6" rx="2" fill="#1e293b" stroke="#64748b" stroke-width="1" />
      <!-- Curved Steel Hanger Arm -->
      <path d="M0,3 L0,16 Q0,23 -4,27 L0,30" stroke="#334155" stroke-width="3.2" fill="none" stroke-linecap="round" />
      <rect x="-12" y="28" width="24" height="4" rx="2" fill="#475569" />
      <!-- Modern Curved Doppelmayr Gondola Shell -->
      <path d="M-24,33 Q-24,29 -16,29 L16,29 Q24,29 24,33 L27,54 Q27,65 16,66 L-16,66 Q-27,65 -27,54 Z" fill="url(#${baseUid}-${colorKey}-body)" stroke="#0f172a" stroke-width="1.6" />
      <!-- Roof Ventilation Trim -->
      <rect x="-15" y="29" width="30" height="3.5" rx="1.5" fill="#f8fafc" opacity="0.65" />
      <!-- Wrap-around Tinted Panoramic Glass with Warm Evening Cabin Glow -->
      <path d="M-21,35 L21,35 L23,49 L-23,49 Z" fill="url(#${baseUid}-glass)" />
      <!-- Window Mullion Dividers -->
      <line x1="-8" y1="35" x2="-9" y2="49" stroke="#1e293b" stroke-width="1.6" />
      <line x1="8" y1="35" x2="9" y2="49" stroke="#1e293b" stroke-width="1.6" />
      <!-- Glass Diagonal Specular Reflection -->
      <polygon points="-18,36 -11,36 -16,48 -20,48" fill="#ffffff" opacity="0.28" />
      <!-- Lower Cabin Paint Band & Accent Stripe -->
      <path d="M-24,50 L24,50 L25,57 Q24,64 15,65 L-15,65 Q-24,64 -25,57 Z" fill="${bodyBottom}" />
      <rect x="-24" y="49.5" width="48" height="2.4" fill="${stripeColor}" />
      <!-- Subtle Lower Highlight -->
      <line x1="-14" y1="62" x2="14" y2="62" stroke="${bodyTop}" stroke-width="1.2" opacity="0.45" />
    </g>
  `;
}

export function buildSkylinerUnit(idSuffix = 'ep') {
  const uid = `sky-${idSuffix}`;
  return `
    <g>
      <defs>
        <linearGradient id="${uid}-tower" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#334155" />
          <stop offset="50%" stop-color="#1e293b" />
          <stop offset="100%" stop-color="#0f172a" />
        </linearGradient>
        <linearGradient id="${uid}-glass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fef08a" stop-opacity="0.88" />
          <stop offset="65%" stop-color="#f59e0b" stop-opacity="0.72" />
          <stop offset="100%" stop-color="#78350f" stop-opacity="0.82" />
        </linearGradient>
        <linearGradient id="${uid}-gold-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fde047" />
          <stop offset="100%" stop-color="#d97706" />
        </linearGradient>
        <linearGradient id="${uid}-blue-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#38bdf8" />
          <stop offset="100%" stop-color="#1d4ed8" />
        </linearGradient>
        <linearGradient id="${uid}-red-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fb7185" />
          <stop offset="100%" stop-color="#be123c" />
        </linearGradient>
      </defs>

      <!-- Realistic Tapered Steel Lattice Support Towers with Cross-Arms & Aviation Beacons -->
      <g opacity="0.88">
        <!-- Left Support Tower -->
        <polygon points="286,900 302,642 318,642 334,900" fill="url(#${uid}-tower)" />
        <g stroke="#475569" stroke-width="2" opacity="0.6">
          <line x1="296" y1="710" x2="324" y2="710" />
          <line x1="292" y1="780" x2="328" y2="780" />
          <line x1="298" y1="710" x2="326" y2="780" />
          <line x1="322" y1="710" x2="294" y2="780" />
        </g>
        <!-- Left Tower Cross-Arm & Sheave Pulley Battery -->
        <rect x="274" y="644" width="72" height="7" rx="3" fill="#334155" />
        <circle cx="284" cy="648" r="5" fill="#1e293b" stroke="#94a3b8" stroke-width="1.5" />
        <circle cx="336" cy="648" r="5" fill="#1e293b" stroke="#94a3b8" stroke-width="1.5" />
        <circle cx="310" cy="637" r="2.8" fill="#ef4444" class="anim-neon" />

        <!-- Right Support Tower -->
        <polygon points="1566,900 1582,542 1598,542 1614,900" fill="url(#${uid}-tower)" />
        <g stroke="#475569" stroke-width="2" opacity="0.6">
          <line x1="1576" y1="620" x2="1604" y2="620" />
          <line x1="1572" y1="700" x2="1608" y2="700" />
          <line x1="1578" y1="620" x2="1606" y2="700" />
          <line x1="1602" y1="620" x2="1574" y2="700" />
        </g>
        <!-- Right Tower Cross-Arm & Sheave Pulley Battery -->
        <rect x="1554" y="544" width="72" height="7" rx="3" fill="#334155" />
        <circle cx="1564" cy="548" r="5" fill="#1e293b" stroke="#94a3b8" stroke-width="1.5" />
        <circle cx="1616" cy="548" r="5" fill="#1e293b" stroke="#94a3b8" stroke-width="1.5" />
        <circle cx="1590" cy="537" r="2.8" fill="#ef4444" class="anim-neon" />
      </g>

      <!-- Dual Parallel Steel Haul Cables -->
      <line x1="-80" y1="680" x2="2000" y2="510" stroke="#0f172a" stroke-width="3.2" opacity="0.88" />
      <line x1="-80" y1="679" x2="2000" y2="509" stroke="#cbd5e1" stroke-width="0.9" opacity="0.35" />
      <line x1="-80" y1="687" x2="2000" y2="517" stroke="#0f172a" stroke-width="1.6" opacity="0.42" />

      <!-- 3 Detailed Illuminated Disney Skyliner Gondolas -->
      ${buildSkylinerCabin(uid, 'gold', '#fef08a', '#b45309', '#fef08a', 'anim-skyliner-1')}
      ${buildSkylinerCabin(uid, 'blue', '#bae6fd', '#1e40af', '#7dd3fc', 'anim-skyliner-2')}
      ${buildSkylinerCabin(uid, 'red', '#fecdd3', '#9f1239', '#fda4af', 'anim-skyliner-3')}
    </g>
  `;
}

export function buildFerryUnit(yWater = 948, rtl = false, idSuffix = 'mk') {
  const uid = `ferry-${idSuffix}`;
  const flip = rtl ? 'transform="translate(260,0) scale(-1,1)"' : '';
  return `
    <g class="${rtl ? 'anim-boat-rtl' : 'anim-boat-ltr'}">
      <defs>
        <linearGradient id="${uid}-hull" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#f8fafc" />
          <stop offset="55%" stop-color="#cbd5e1" />
          <stop offset="100%" stop-color="#1e3a5f" />
        </linearGradient>
        <linearGradient id="${uid}-deck" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fffbeb" />
          <stop offset="100%" stop-color="#d6d3d1" />
        </linearGradient>
        <linearGradient id="${uid}-refl" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fde047" stop-opacity="0.36" />
          <stop offset="100%" stop-color="#fde047" stop-opacity="0" />
        </linearGradient>
        <linearGradient id="${uid}-wake" x1="1" y1="0.5" x2="0" y2="0.5">
          <stop offset="0%" stop-color="#e0f2fe" stop-opacity="0.65" />
          <stop offset="50%" stop-color="#7dd3fc" stop-opacity="0.28" />
          <stop offset="100%" stop-color="#7dd3fc" stop-opacity="0" />
        </linearGradient>
      </defs>
      <g transform="translate(0, ${yWater})">
        <g ${flip}>
          <!-- Soft Warm Shimmering Water Reflection Beneath Ferry -->
          <ellipse cx="130" cy="64" rx="112" ry="12" fill="url(#${uid}-refl)" />

          <!-- Foaming Bow Wave & Layered Trailing V-Wake -->
          <path d="M-110,55 L245,55" stroke="url(#${uid}-wake)" stroke-width="4" stroke-linecap="round" />
          <path d="M-75,62 L222,58" stroke="url(#${uid}-wake)" stroke-width="2.2" stroke-linecap="round" />
          <path d="M238,53 Q252,48 260,55" stroke="#e0f2fe" stroke-width="2.5" fill="none" opacity="0.65" />

          <!-- Twin Classic Smokestacks with Gold Bands -->
          <rect x="92" y="-32" width="11" height="22" rx="1.5" fill="#1e293b" />
          <rect x="92" y="-26" width="11" height="3.5" fill="#F5C542" />
          <rect x="155" y="-32" width="11" height="22" rx="1.5" fill="#1e293b" />
          <rect x="155" y="-26" width="11" height="3.5" fill="#F5C542" />

          <!-- Central Pilothouse / Captain's Bridge -->
          <rect x="108" y="-28" width="42" height="18" rx="3" fill="url(#${uid}-deck)" stroke="#475569" stroke-width="1.2" />
          <rect x="104" y="-31" width="50" height="4" rx="1.5" fill="#7c2d12" />
          <rect x="114" y="-23" width="30" height="8" rx="1" fill="#fde047" opacity="0.92" />

          <!-- Upper Passenger Deck Cabin & Warm Glowing Arch Windows -->
          <rect x="44" y="-11" width="170" height="22" rx="3" fill="url(#${uid}-deck)" stroke="#64748b" stroke-width="1" />
          <rect x="36" y="-13" width="186" height="4" rx="1.5" fill="#1e3a5f" />
          <g fill="#fde047" opacity="0.95">
            <rect x="54" y="-6" width="16" height="10" rx="2" />
            <rect x="78" y="-6" width="16" height="10" rx="2" />
            <rect x="102" y="-6" width="16" height="10" rx="2" />
            <rect x="126" y="-6" width="16" height="10" rx="2" />
            <rect x="150" y="-6" width="16" height="10" rx="2" />
            <rect x="174" y="-6" width="16" height="10" rx="2" />
            <rect x="196" y="-6" width="12" height="10" rx="2" />
          </g>

          <!-- Main Lower Deck Structure, Railings & Warm Promenade String Lights -->
          <rect x="20" y="11" width="218" height="21" rx="2" fill="#f1f5f9" />
          <g fill="#fbbf24" opacity="0.95">
            <rect x="30" y="15" width="18" height="11" rx="1.5" />
            <rect x="56" y="15" width="18" height="11" rx="1.5" />
            <rect x="82" y="15" width="18" height="11" rx="1.5" />
            <rect x="108" y="15" width="18" height="11" rx="1.5" />
            <rect x="134" y="15" width="18" height="11" rx="1.5" />
            <rect x="160" y="15" width="18" height="11" rx="1.5" />
            <rect x="186" y="15" width="18" height="11" rx="1.5" />
            <rect x="212" y="15" width="16" height="11" rx="1.5" />
          </g>
          <!-- Warm Decorative Deck Fairy Bulbs -->
          <g fill="#fef9c3">
            <circle cx="28" cy="11" r="1.6" /><circle cx="52" cy="11" r="1.6" /><circle cx="76" cy="11" r="1.6" />
            <circle cx="100" cy="11" r="1.6" /><circle cx="124" cy="11" r="1.6" /><circle cx="148" cy="11" r="1.6" />
            <circle cx="172" cy="11" r="1.6" /><circle cx="196" cy="11" r="1.6" /><circle cx="220" cy="11" r="1.6" />
          </g>

          <!-- Sculpted Flared Ferryboat Hull & Navy Waterline -->
          <path d="M14,54 L242,54 L260,31 L0,31 Z" fill="url(#${uid}-hull)" />
          <path d="M8,36 L252,36" stroke="#1e3a8a" stroke-width="3" />
          <path d="M12,48 L246,48" stroke="#991b1b" stroke-width="2.5" opacity="0.8" />
          <!-- Warm Bow Navigation Light -->
          <circle cx="252" cy="33" r="3" fill="#fef08a" />
        </g>
      </g>
    </g>
  `;
}
