/**
 * The Sensational Six — Warm Twilight-Lit Scenic SVG Cameos
 * Mickey, Minnie, Donald, Daisy, Goofy & Pluto placed naturally along solid walkways,
 * bridges, piers, riverbanks & balconies across all 8 park & resort scenes.
 * Pure lightweight SVG + CSS transform micro-animations (auto-paused when view/park hidden).
 */

function groundShadow(rx = 16) {
  return `<ellipse cx="0" cy="2" rx="${rx}" ry="4.2" fill="#040a18" opacity="0.52" />`;
}

export function drawMickey(x, y, scale = 1, flip = false, backView = false) {
  const sx = flip ? -scale : scale;
  const face = backView
    ? ''
    : `
      <ellipse cx="0" cy="-42" rx="8.5" ry="7.2" fill="#f3cfa8" />
      <ellipse cx="2.5" cy="-41" rx="2.6" ry="1.8" fill="#111827" />
      <circle cx="-2.4" cy="-44.2" r="1.2" fill="#0f172a" />
      <circle cx="2.2" cy="-44.2" r="1.2" fill="#0f172a" />
      <path d="M-3,-38 Q0.5,-35.8 4.2,-38.2" stroke="#7c2d12" stroke-width="1.1" fill="none" stroke-linecap="round" />
    `;
  return `
    <g transform="translate(${x}, ${y}) scale(${sx}, ${scale})" class="park-char-group">
      ${groundShadow(15)}
      <g class="anim-char-sway">
        <!-- Shoes -->
        <ellipse cx="-5.5" cy="-1.5" rx="6.5" ry="3.4" fill="#eab308" stroke="#713f12" stroke-width="0.8" />
        <ellipse cx="6.2" cy="-1.5" rx="6.5" ry="3.4" fill="#eab308" stroke="#713f12" stroke-width="0.8" />
        <!-- Legs -->
        <line x1="-4.5" y1="-15" x2="-5" y2="-3.5" stroke="#111827" stroke-width="3.6" stroke-linecap="round" />
        <line x1="4.5" y1="-15" x2="5" y2="-3.5" stroke="#111827" stroke-width="3.6" stroke-linecap="round" />
        <!-- Red Shorts + Gold Buttons -->
        <rect x="-10" y="-27" width="20" height="14" rx="5.5" fill="#c81e1e" stroke="#7f1d1d" stroke-width="0.8" />
        ${backView ? '' : '<ellipse cx="-3.6" cy="-21.5" rx="1.6" ry="2.4" fill="#fef3c7" /><ellipse cx="3.6" cy="-21.5" rx="1.6" ry="2.4" fill="#fef3c7" />'}
        <!-- Torso -->
        <ellipse cx="0" cy="-31" rx="8.8" ry="8" fill="#111827" />
        <!-- Left Arm -->
        <path d="M-8,-33 Q-15,-28 -14,-21" stroke="#111827" stroke-width="3.2" fill="none" stroke-linecap="round" />
        <circle cx="-14" cy="-20.5" r="3.4" fill="#f8fafc" stroke="#94a3b8" stroke-width="0.6" />
        <!-- Waving Right Arm -->
        <g class="anim-char-wave" style="transform-origin: 8px -33px;">
          <path d="M8,-33 Q17,-38 20,-47" stroke="#111827" stroke-width="3.2" fill="none" stroke-linecap="round" />
          <circle cx="20.5" cy="-48" r="3.6" fill="#f8fafc" stroke="#94a3b8" stroke-width="0.6" />
        </g>
        <!-- Head & Classic Round Ears (Warm Twilight Rim Highlight) -->
        <circle cx="-11.5" cy="-54.5" r="7.4" fill="#0f172a" stroke="#fde68a" stroke-opacity="0.32" stroke-width="0.9" />
        <circle cx="11.5" cy="-54.5" r="7.4" fill="#0f172a" stroke="#fde68a" stroke-opacity="0.32" stroke-width="0.9" />
        <circle cx="0" cy="-44" r="11.2" fill="#0f172a" stroke="#fde68a" stroke-opacity="0.28" stroke-width="0.9" />
        ${face}
      </g>
    </g>
  `;
}

export function drawMinnie(x, y, scale = 1, flip = false, backView = false) {
  const sx = flip ? -scale : scale;
  const face = backView
    ? ''
    : `
      <ellipse cx="0" cy="-41" rx="8.2" ry="7" fill="#f5d4b2" />
      <ellipse cx="-2.2" cy="-40.5" rx="2.3" ry="1.6" fill="#111827" />
      <circle cx="-2.2" cy="-43.5" r="1.15" fill="#0f172a" />
      <circle cx="2.2" cy="-43.5" r="1.15" fill="#0f172a" />
      <path d="M-3.5,-37.5 Q0,-35.3 3.5,-37.5" stroke="#be123c" stroke-width="1.1" fill="none" stroke-linecap="round" />
    `;
  return `
    <g transform="translate(${x}, ${y}) scale(${sx}, ${scale})" class="park-char-group">
      ${groundShadow(16)}
      <g class="anim-char-sway-alt">
        <!-- Yellow Pumps -->
        <ellipse cx="-4.8" cy="-1.5" rx="5.6" ry="3" fill="#eab308" stroke="#713f12" stroke-width="0.7" />
        <ellipse cx="5.2" cy="-1.5" rx="5.6" ry="3" fill="#eab308" stroke="#713f12" stroke-width="0.7" />
        <!-- Legs -->
        <line x1="-4" y1="-13" x2="-4.2" y2="-3.5" stroke="#111827" stroke-width="3" stroke-linecap="round" />
        <line x1="4" y1="-13" x2="4.2" y2="-3.5" stroke="#111827" stroke-width="3" stroke-linecap="round" />
        <!-- Classic Red Polka-Dot Flared Dress -->
        <path d="M-7,-33 L7,-33 L15,-12 Q0,-8 -15,-12 Z" fill="#dc2626" stroke="#7f1d1d" stroke-width="0.8" />
        <g fill="#fffbeb" opacity="0.88">
          <circle cx="-5" cy="-19" r="1.7" /><circle cx="4" cy="-21" r="1.7" />
          <circle cx="-9" cy="-14" r="1.6" /><circle cx="0" cy="-14.5" r="1.7" /><circle cx="9" cy="-14.5" r="1.6" />
        </g>
        <!-- Arms -->
        <path d="M-7,-31 Q-14,-26 -13,-19" stroke="#111827" stroke-width="2.8" fill="none" stroke-linecap="round" />
        <circle cx="-13" cy="-18.5" r="3" fill="#f8fafc" stroke="#94a3b8" stroke-width="0.6" />
        <g class="anim-char-wave-alt" style="transform-origin: 7px -31px;">
          <path d="M7,-31 Q15,-35 18,-43" stroke="#111827" stroke-width="2.8" fill="none" stroke-linecap="round" />
          <circle cx="18.5" cy="-44" r="3.2" fill="#f8fafc" stroke="#94a3b8" stroke-width="0.6" />
        </g>
        <!-- Head, Round Ears & Iconic Red Polka-Dot Bow -->
        <circle cx="-11" cy="-53.5" r="7.2" fill="#0f172a" stroke="#fde68a" stroke-opacity="0.32" stroke-width="0.9" />
        <circle cx="11" cy="-53.5" r="7.2" fill="#0f172a" stroke="#fde68a" stroke-opacity="0.32" stroke-width="0.9" />
        <circle cx="0" cy="-43.5" r="10.8" fill="#0f172a" stroke="#fde68a" stroke-opacity="0.28" stroke-width="0.9" />
        ${face}
        <!-- Iconic Bow -->
        <path d="M0,-54 L-10,-61 Q-12,-53 -3,-51 Z" fill="#ef4444" stroke="#7f1d1d" stroke-width="0.7" />
        <path d="M0,-54 L10,-61 Q12,-53 3,-51 Z" fill="#ef4444" stroke="#7f1d1d" stroke-width="0.7" />
        <circle cx="0" cy="-53.5" r="2.6" fill="#dc2626" />
        <circle cx="-6" cy="-56" r="1.1" fill="#ffffff" /><circle cx="6" cy="-56" r="1.1" fill="#ffffff" />
      </g>
    </g>
  `;
}

export function drawDonald(x, y, scale = 1, flip = false, backView = false) {
  const sx = flip ? -scale : scale;
  const bill = backView
    ? ''
    : `
      <ellipse cx="7.5" cy="-38" rx="6.2" ry="2.8" fill="#f59e0b" stroke="#b45309" stroke-width="0.7" />
      <circle cx="2" cy="-43.5" r="1.2" fill="#0f172a" />
      <circle cx="-2.2" cy="-43.5" r="1.2" fill="#0f172a" />
    `;
  return `
    <g transform="translate(${x}, ${y}) scale(${sx}, ${scale})" class="park-char-group">
      ${groundShadow(15)}
      <g class="anim-char-sway">
        <!-- Orange Webbed Feet -->
        <ellipse cx="-5" cy="-1.5" rx="6.5" ry="3" fill="#f59e0b" stroke="#b45309" stroke-width="0.7" />
        <ellipse cx="6" cy="-1.5" rx="6.5" ry="3" fill="#f59e0b" stroke="#b45309" stroke-width="0.7" />
        <line x1="-4" y1="-12" x2="-4.5" y2="-3" stroke="#f59e0b" stroke-width="3.2" stroke-linecap="round" />
        <line x1="4.5" y1="-12" x2="5" y2="-3" stroke="#f59e0b" stroke-width="3.2" stroke-linecap="round" />
        <!-- Fluffy White Tail Feathers -->
        <ellipse cx="0" cy="-17" rx="11.5" ry="7.8" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="0.7" />
        <!-- Blue Sailor Tunic with Gold Trim & Red Bow Tie -->
        <path d="M-9,-35 L9,-35 L11,-18 Q0,-15 -11,-18 Z" fill="#1d4ed8" stroke="#1e3a8a" stroke-width="0.8" />
        <path d="M-10,-20 Q0,-17 10,-20" stroke="#F5C542" stroke-width="1.8" fill="none" />
        ${backView ? '' : '<polygon points="0,-32 -4.5,-34.5 -4.5,-29.5" fill="#dc2626" /><polygon points="0,-32 4.5,-34.5 4.5,-29.5" fill="#dc2626" />'}
        <!-- Arms -->
        <path d="M-9,-32 Q-15,-26 -13,-19" stroke="#1d4ed8" stroke-width="3.4" fill="none" stroke-linecap="round" />
        <circle cx="-13" cy="-18.5" r="3" fill="#f8fafc" />
        <g class="anim-char-wave" style="transform-origin: 9px -32px;">
          <path d="M9,-32 Q17,-36 19,-45" stroke="#1d4ed8" stroke-width="3.4" fill="none" stroke-linecap="round" />
          <circle cx="19.5" cy="-46" r="3.2" fill="#f8fafc" />
        </g>
        <!-- White Duck Head & Blue Sailor Cap -->
        <circle cx="0" cy="-42.5" r="10.2" fill="#f8fafc" stroke="#cbd5e1" stroke-width="0.8" />
        ${bill}
        <!-- Sailor Cap + Ribbon -->
        <ellipse cx="-1" cy="-53" rx="9.5" ry="4.5" fill="#2563eb" stroke="#1e3a8a" stroke-width="0.8" transform="rotate(-10 -1 -53)" />
        <path d="M-9,-53 L-15,-49 L-14,-46 L-8,-50 Z" fill="#0f172a" />
      </g>
    </g>
  `;
}

export function drawDaisy(x, y, scale = 1, flip = false, backView = false) {
  const sx = flip ? -scale : scale;
  const bill = backView
    ? ''
    : `
      <ellipse cx="-7" cy="-38" rx="5.8" ry="2.5" fill="#f59e0b" stroke="#b45309" stroke-width="0.7" />
      <circle cx="-2.2" cy="-43.2" r="1.15" fill="#0f172a" />
      <circle cx="2" cy="-43.2" r="1.15" fill="#0f172a" />
    `;
  return `
    <g transform="translate(${x}, ${y}) scale(${sx}, ${scale})" class="park-char-group">
      ${groundShadow(15)}
      <g class="anim-char-sway-alt">
        <!-- Pink Pumps -->
        <ellipse cx="-4.5" cy="-1.5" rx="5.5" ry="2.8" fill="#ec4899" stroke="#9d174d" stroke-width="0.7" />
        <ellipse cx="5" cy="-1.5" rx="5.5" ry="2.8" fill="#ec4899" stroke="#9d174d" stroke-width="0.7" />
        <line x1="-3.8" y1="-12" x2="-4" y2="-3" stroke="#f59e0b" stroke-width="2.8" stroke-linecap="round" />
        <line x1="4" y1="-12" x2="4.2" y2="-3" stroke="#f59e0b" stroke-width="2.8" stroke-linecap="round" />
        <!-- Fluffy White Skirt + Lavender Blouse -->
        <ellipse cx="0" cy="-16.5" rx="11.5" ry="7.2" fill="#f8fafc" stroke="#e2e8f0" stroke-width="0.7" />
        <path d="M-8,-34 L8,-34 L11,-19 Q0,-16 -11,-19 Z" fill="#a855f7" stroke="#6b21a8" stroke-width="0.8" />
        <!-- Arms -->
        <path d="M-8,-31 Q-14,-25 -12,-19" stroke="#a855f7" stroke-width="3" fill="none" stroke-linecap="round" />
        <circle cx="-12" cy="-18.5" r="2.8" fill="#f8fafc" />
        <path d="M8,-31 Q15,-27 14,-20" stroke="#a855f7" stroke-width="3" fill="none" stroke-linecap="round" />
        <circle cx="14" cy="-19.5" r="2.8" fill="#f8fafc" />
        <!-- White Duck Head & Iconic Pink Bow -->
        <circle cx="0" cy="-42" r="9.8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="0.8" />
        ${bill}
        <path d="M0,-52 L-9,-59 Q-11,-51 -3,-49 Z" fill="#ec4899" stroke="#9d174d" stroke-width="0.7" />
        <path d="M0,-52 L9,-59 Q11,-51 3,-49 Z" fill="#ec4899" stroke="#9d174d" stroke-width="0.7" />
        <circle cx="0" cy="-51.5" r="2.5" fill="#db2777" />
      </g>
    </g>
  `;
}

export function drawGoofy(x, y, scale = 1, flip = false, backView = false) {
  const sx = flip ? -scale : scale;
  const face = backView
    ? ''
    : `
      <ellipse cx="4.5" cy="-59" rx="7.5" ry="5.5" fill="#f3cfa8" />
      <circle cx="10.5" cy="-60.5" r="2.4" fill="#0f172a" />
      <circle cx="1" cy="-65" r="1.2" fill="#0f172a" />
    `;
  return `
    <g transform="translate(${x}, ${y}) scale(${sx}, ${scale})" class="park-char-group">
      ${groundShadow(18)}
      <g class="anim-char-sway">
        <!-- Oversized Brown Shoes -->
        <ellipse cx="-6.5" cy="-2" rx="9" ry="4" fill="#92400e" stroke="#451a03" stroke-width="0.8" />
        <ellipse cx="7.5" cy="-2" rx="9" ry="4" fill="#92400e" stroke="#451a03" stroke-width="0.8" />
        <!-- Long Blue Trousers -->
        <line x1="-5" y1="-29" x2="-6" y2="-4.5" stroke="#2563eb" stroke-width="5.2" stroke-linecap="round" />
        <line x1="5" y1="-29" x2="6" y2="-4.5" stroke="#2563eb" stroke-width="5.2" stroke-linecap="round" />
        <!-- Orange Turtleneck + Black Vest -->
        <path d="M-9,-51 L9,-51 L10,-28 L-10,-28 Z" fill="#ea580c" stroke="#9a3412" stroke-width="0.8" />
        <path d="M-8,-50 L-2,-50 L-3,-30 L-9,-30 Z M2,-50 L8,-50 L9,-30 L3,-30 Z" fill="#111827" />
        <!-- Arms -->
        <path d="M-9,-47 Q-18,-38 -15,-27" stroke="#ea580c" stroke-width="3.6" fill="none" stroke-linecap="round" />
        <circle cx="-15" cy="-26" r="3.6" fill="#f8fafc" stroke="#94a3b8" stroke-width="0.6" />
        <g class="anim-char-wave" style="transform-origin: 9px -47px;">
          <path d="M9,-47 Q20,-54 24,-66" stroke="#ea580c" stroke-width="3.6" fill="none" stroke-linecap="round" />
          <circle cx="24.5" cy="-67" r="3.8" fill="#f8fafc" stroke="#94a3b8" stroke-width="0.6" />
        </g>
        <!-- Head, Long Floppy Ears & Iconic Tall Green Hat -->
        <path d="M-9,-62 Q-16,-52 -13,-44 Q-9,-48 -7,-58 Z" fill="#0f172a" />
        <path d="M7,-62 Q13,-52 10,-45 Q6,-49 5,-58 Z" fill="#0f172a" />
        <ellipse cx="0" cy="-63" rx="9" ry="10.5" fill="#0f172a" stroke="#fde68a" stroke-opacity="0.28" stroke-width="0.8" />
        ${face}
        <!-- Tall Green Hat -->
        <path d="M-8,-71 L8,-71 L5,-84 Q0,-86 -5,-84 Z" fill="#16a34a" stroke="#14532d" stroke-width="0.8" />
        <rect x="-7.5" y="-74.5" width="15" height="3" fill="#0f172a" />
      </g>
    </g>
  `;
}

export function drawPluto(x, y, scale = 1, flip = false, backView = false) {
  const sx = flip ? -scale : scale;
  return `
    <g transform="translate(${x}, ${y}) scale(${sx}, ${scale})" class="park-char-group">
      ${groundShadow(18)}
      <g>
        <!-- Wagging Tail -->
        <g class="anim-tail-wag" style="transform-origin: -14px -15px;">
          <path d="M-14,-15 Q-24,-24 -22,-34" stroke="#111827" stroke-width="2.6" fill="none" stroke-linecap="round" />
        </g>
        <!-- Golden Hound Body (Sitting / Happy Stance) -->
        <ellipse cx="-2" cy="-13" rx="14" ry="9.5" fill="#eab308" stroke="#a16207" stroke-width="0.8" />
        <!-- Legs & Paws -->
        <line x1="-10" y1="-8" x2="-11" y2="-1.5" stroke="#eab308" stroke-width="4.2" stroke-linecap="round" />
        <line x1="7" y1="-10" x2="9" y2="-1.5" stroke="#eab308" stroke-width="4.2" stroke-linecap="round" />
        <ellipse cx="-11" cy="-1" rx="4.2" ry="2.2" fill="#facc15" />
        <ellipse cx="10" cy="-1" rx="4.6" ry="2.2" fill="#facc15" />
        <!-- Iconic Green Collar -->
        <path d="M3,-22 L12,-17" stroke="#16a34a" stroke-width="3.6" stroke-linecap="round" />
        <!-- Head, Snout & Floppy Black Ears -->
        <circle cx="11" cy="-26" r="7.5" fill="#facc15" stroke="#a16207" stroke-width="0.7" />
        ${backView ? '' : '<ellipse cx="18" cy="-24.5" rx="6" ry="3.6" fill="#facc15" stroke="#a16207" stroke-width="0.6" /><circle cx="23" cy="-25.5" r="2.2" fill="#0f172a" /><circle cx="12.5" cy="-28.2" r="1.1" fill="#0f172a" />'}
        <path d="M6,-29 Q2,-20 5,-14 Q9,-17 9,-26 Z" fill="#0f172a" />
        <path d="M10,-30 Q14,-22 12,-16" stroke="#0f172a" stroke-width="3.2" fill="none" stroke-linecap="round" />
      </g>
    </g>
  `;
}

/**
 * Scene-calibrated Sensational Six placements (1920x1080 space).
 * Every pair/group stands strictly on solid ground/promenades/bridges/piers/balconies!
 */
export function buildParkCharactersSVG(sceneKey) {
  if (sceneKey === 'mk') {
    // Magic Kingdom: Mickey & Minnie on right castle promenade + Goofy & Pluto on Frontierland left shore (cleanly clear of monorail beam)
    return `
      <g class="sensational-six-layer" opacity="0.93">
        ${drawMickey(1418, 898, 0.70, true)}
        ${drawMinnie(1446, 898, 0.68, false)}
        ${drawGoofy(168, 920, 0.65, false)}
        ${drawPluto(206, 922, 0.64, false)}
      </g>
    `;
  }

  if (sceneKey === 'epcot') {
    // EPCOT: Donald & Daisy on World Showcase promenade + Mickey, Minnie & Pluto on left promenade ABOVE the monorail beam
    return `
      <g class="sensational-six-layer" opacity="0.93">
        ${drawDonald(1505, 840, 0.66, false)}
        ${drawDaisy(1534, 840, 0.65, false)}
        ${drawMickey(228, 838, 0.66, false)}
        ${drawMinnie(256, 838, 0.65, true)}
        ${drawPluto(288, 840, 0.64, false)}
      </g>
    `;
  }

  if (sceneKey === 'hs') {
    // Hollywood Studios: Donald & Daisy on left Echo Lake boardwalk + Mickey & Minnie on Chinese Theatre terrace + Goofy by Tower of Terror
    return `
      <g class="sensational-six-layer" opacity="0.93">
        ${drawDonald(210, 842, 0.80, false)}
        ${drawDaisy(248, 842, 0.78, true)}
        ${drawMickey(808, 822, 0.66, false)}
        ${drawMinnie(836, 822, 0.64, true)}
        ${drawGoofy(1612, 842, 0.78, true)}
      </g>
    `;
  }

  if (sceneKey === 'ak') {
    // Animal Kingdom: Mickey, Goofy & Pluto on lush left riverbank (clear of bottom ticker!) + Donald & Daisy on right riverbank
    return `
      <g class="sensational-six-layer" opacity="0.94">
        ${drawMickey(178, 944, 0.78, false)}
        ${drawGoofy(220, 946, 0.78, false)}
        ${drawPluto(264, 948, 0.76, false)}
        ${drawDonald(1588, 962, 0.80, true)}
        ${drawDaisy(1624, 962, 0.78, false)}
      </g>
    `;
  }

  if (sceneKey === 'dl') {
    // Disneyland: Mickey & Minnie strolling across right fairytale stone bridge + Donald, Daisy, Goofy & Pluto on left lantern walkway
    return `
      <g class="sensational-six-layer" opacity="0.93">
        ${drawMickey(1628, 926, 0.70, true)}
        ${drawMinnie(1658, 926, 0.68, false)}
        ${drawDonald(292, 920, 0.68, false)}
        ${drawDaisy(322, 920, 0.66, false)}
        ${drawGoofy(358, 920, 0.70, false)}
        ${drawPluto(394, 922, 0.66, false)}
      </g>
    `;
  }

  if (sceneKey === 'dca') {
    // California Adventure: Donald & Daisy on Pixar Pier boardwalk + Goofy & Pluto at Grizzly Peak waterfall lookout
    return `
      <g class="sensational-six-layer" opacity="0.93">
        ${drawDonald(198, 876, 0.74, false)}
        ${drawDaisy(232, 876, 0.72, false)}
        ${drawGoofy(1735, 922, 0.78, true)}
        ${drawPluto(1778, 924, 0.74, true)}
      </g>
    `;
  }

  if (sceneKey === 'riverside') {
    // Port Orleans - Riverside: All 6 friends! Mickey & Minnie on Magnolia Bend walkway, Donald & Daisy by mansion steps, Goofy & Pluto on Riverside Mill wooden pier
    return `
      <g class="sensational-six-layer" opacity="0.94">
        ${drawGoofy(518, 912, 0.82, false)}
        ${drawPluto(562, 914, 0.78, false)}
        ${drawMickey(1345, 862, 0.78, false)}
        ${drawMinnie(1378, 862, 0.76, true)}
        ${drawDonald(1515, 850, 0.72, true)}
        ${drawDaisy(1546, 850, 0.70, false)}
      </g>
    `;
  }

  if (sceneKey === 'terrace') {
    // Virtual Terrace: All 6 friends together along a subtle dark wooden Seven Seas Lagoon balcony railing watching Cinderella Castle fireworks!
    return `
      <g class="sensational-six-layer" opacity="0.92">
        <!-- Subtle Twilight Terrace Balcony Balustrade Along Bottom-Right -->
        <g opacity="0.88">
          <rect x="1220" y="996" width="660" height="84" fill="#070e20" />
          <rect x="1210" y="986" width="680" height="12" rx="4" fill="#1e293b" stroke="#F5C542" stroke-opacity="0.35" stroke-width="1.2" />
          <g fill="#0f172a">
            <rect x="1250" y="998" width="12" height="82" /><rect x="1330" y="998" width="12" height="82" />
            <rect x="1410" y="998" width="12" height="82" /><rect x="1490" y="998" width="12" height="82" />
            <rect x="1570" y="998" width="12" height="82" /><rect x="1650" y="998" width="12" height="82" />
            <rect x="1730" y="998" width="12" height="82" /><rect x="1810" y="998" width="12" height="82" />
          </g>
        </g>
        <!-- All Six Friends Watching the Castle Fireworks Together! -->
        ${drawPluto(1310, 1002, 1.15, false, true)}
        ${drawGoofy(1386, 1006, 1.18, false, true)}
        ${drawMickey(1465, 1004, 1.18, false, true)}
        ${drawMinnie(1522, 1004, 1.16, true, true)}
        ${drawDonald(1602, 1004, 1.16, false, true)}
        ${drawDaisy(1660, 1004, 1.14, true, true)}
      </g>
    `;
  }

  return '';
}
