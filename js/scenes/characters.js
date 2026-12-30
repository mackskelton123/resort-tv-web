/**
 * The Sensational Six — Painterly Twilight-Shaded Scenic Cameos (True Architectural Scale)
 * Crafted with muted twilight oil-painting gradients, warm golden lantern rim-highlights,
 * soft grounded shadows, natural 3/4 park-gazing poses, and ZERO harsh cartoon outlines
 * so every character blends authentically into the HD illustrated backdrops.
 */

function buildCharacterDefs(id) {
  return `
    <defs>
      <radialGradient id="${id}-shad" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#050814" stop-opacity="0.62" />
        <stop offset="65%" stop-color="#050814" stop-opacity="0.28" />
        <stop offset="100%" stop-color="#050814" stop-opacity="0" />
      </radialGradient>
      <linearGradient id="${id}-ink" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#2b3048" />
        <stop offset="55%" stop-color="#191d30" />
        <stop offset="100%" stop-color="#0e111f" />
      </linearGradient>
      <linearGradient id="${id}-red" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#b84a4f" />
        <stop offset="55%" stop-color="#872b35" />
        <stop offset="100%" stop-color="#4e1620" />
      </linearGradient>
      <linearGradient id="${id}-blue" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#4a6fa5" />
        <stop offset="55%" stop-color="#2c4678" />
        <stop offset="100%" stop-color="#18284a" />
      </linearGradient>
      <linearGradient id="${id}-cream" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#efe3cf" />
        <stop offset="55%" stop-color="#c9c1bd" />
        <stop offset="100%" stop-color="#8b8b9e" />
      </linearGradient>
      <linearGradient id="${id}-gold" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#e3b868" />
        <stop offset="55%" stop-color="#b3823b" />
        <stop offset="100%" stop-color="#6b4a1e" />
      </linearGradient>
      <linearGradient id="${id}-peach" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#e6c49e" />
        <stop offset="100%" stop-color="#a88468" />
      </linearGradient>
      <linearGradient id="${id}-purple" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#9e6eb5" />
        <stop offset="60%" stop-color="#6c4587" />
        <stop offset="100%" stop-color="#3e2554" />
      </linearGradient>
      <linearGradient id="${id}-pink" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#cf6f94" />
        <stop offset="100%" stop-color="#7c3655" />
      </linearGradient>
      <linearGradient id="${id}-orange" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#cc7841" />
        <stop offset="60%" stop-color="#944d24" />
        <stop offset="100%" stop-color="#572a13" />
      </linearGradient>
      <linearGradient id="${id}-green" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#5a9465" />
        <stop offset="60%" stop-color="#346141" />
        <stop offset="100%" stop-color="#1c3826" />
      </linearGradient>
      <linearGradient id="${id}-brown" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#8c5c3a" />
        <stop offset="100%" stop-color="#452a19" />
      </linearGradient>
    </defs>
  `;
}

function softGroundShadow(id, rx = 16) {
  return `<ellipse cx="0" cy="2" rx="${rx}" ry="4.5" fill="url(#${id}-shad)" />`;
}

function drawMickey(id, x, y, scale = 0.5, flip = false, backView = false) {
  const sx = flip ? -scale : scale;
  return `
    <g transform="translate(${x}, ${y}) scale(${sx}, ${scale})" class="park-char-group" data-char="mickey" style="pointer-events:auto;cursor:pointer;">
      <rect x="-24" y="-66" width="48" height="72" fill="transparent" />
      ${softGroundShadow(id, 15)}
      <g class="anim-char-sway">
        <!-- Tail -->
        <path d="M-7,-17 Q-18,-13 -21,-22" stroke="url(#${id}-ink)" stroke-width="1.6" fill="none" stroke-linecap="round" opacity="0.85" />
        <!-- Shoes -->
        <ellipse cx="-4.5" cy="-1.2" rx="6" ry="3.1" fill="url(#${id}-gold)" />
        <ellipse cx="5.8" cy="-1.2" rx="6.2" ry="3.1" fill="url(#${id}-gold)" />
        <!-- Legs -->
        <path d="M-4,-15 L-4.5,-3" stroke="url(#${id}-ink)" stroke-width="3.4" stroke-linecap="round" />
        <path d="M4,-15 L5,-3" stroke="url(#${id}-ink)" stroke-width="3.4" stroke-linecap="round" />
        <!-- Velvet Twilight Red Shorts -->
        <rect x="-9.2" y="-26.5" width="18.4" height="13.5" rx="5.5" fill="url(#${id}-red)" />
        ${backView ? '' : `<ellipse cx="-2.4" cy="-21" rx="1.4" ry="2.2" fill="url(#${id}-cream)" opacity="0.88" /><ellipse cx="3.8" cy="-21" rx="1.4" ry="2.2" fill="url(#${id}-cream)" opacity="0.88" />`}
        <!-- Torso -->
        <ellipse cx="0" cy="-31" rx="8.2" ry="7.8" fill="url(#${id}-ink)" />
        <!-- Relaxed Back Arm -->
        <path d="M-7.5,-32 Q-13,-26 -11.5,-19" stroke="url(#${id}-ink)" stroke-width="3" fill="none" stroke-linecap="round" />
        <circle cx="-11.5" cy="-18.5" r="2.9" fill="url(#${id}-cream)" />
        <!-- Natural Gesturing Arm Looking Out at the Park -->
        <g class="anim-char-wave" style="transform-origin: 7px -32px;">
          <path d="M7,-32 Q15,-35 18.5,-42" stroke="url(#${id}-ink)" stroke-width="3" fill="none" stroke-linecap="round" />
          <circle cx="19" cy="-42.5" r="3" fill="url(#${id}-cream)" />
        </g>
        <!-- Head & Iconic Round Ears with Soft Golden Lantern Rim Light -->
        <circle cx="-10.8" cy="-53.5" r="7.2" fill="url(#${id}-ink)" stroke="#f3d49c" stroke-opacity="0.28" stroke-width="0.9" />
        <circle cx="10.2" cy="-54" r="7.2" fill="url(#${id}-ink)" stroke="#f3d49c" stroke-opacity="0.34" stroke-width="0.9" />
        <circle cx="0" cy="-43.5" r="10.6" fill="url(#${id}-ink)" stroke="#f3d49c" stroke-opacity="0.24" stroke-width="0.8" />
        ${backView ? '' : `
          <ellipse cx="2.5" cy="-41.5" rx="7.6" ry="6.6" fill="url(#${id}-peach)" />
          <ellipse cx="8.5" cy="-41.5" rx="3.4" ry="2.1" fill="url(#${id}-peach)" />
          <circle cx="11.2" cy="-42.2" r="1.7" fill="#121624" />
          <circle cx="3.8" cy="-44" r="1" fill="#121624" />
        `}
      </g>
    </g>
  `;
}

function drawMinnie(id, x, y, scale = 0.5, flip = false, backView = false) {
  const sx = flip ? -scale : scale;
  return `
    <g transform="translate(${x}, ${y}) scale(${sx}, ${scale})" class="park-char-group" data-char="minnie" style="pointer-events:auto;cursor:pointer;">
      <rect x="-24" y="-66" width="48" height="72" fill="transparent" />
      ${softGroundShadow(id, 15)}
      <g class="anim-char-sway-alt">
        <!-- Golden Shoes -->
        <ellipse cx="-4.2" cy="-1.2" rx="5.2" ry="2.7" fill="url(#${id}-gold)" />
        <ellipse cx="4.8" cy="-1.2" rx="5.2" ry="2.7" fill="url(#${id}-gold)" />
        <!-- Legs -->
        <path d="M-3.6,-12.5 L-4,-3" stroke="url(#${id}-ink)" stroke-width="2.7" stroke-linecap="round" />
        <path d="M3.6,-12.5 L4,-3" stroke="url(#${id}-ink)" stroke-width="2.7" stroke-linecap="round" />
        <!-- Soft Twilight Crimson Flared Dress with Subtle Cream Dots -->
        <path d="M-6.5,-32.5 L6.5,-32.5 L14.5,-11.5 Q0,-8.5 -14.5,-11.5 Z" fill="url(#${id}-red)" />
        <g fill="url(#${id}-cream)" opacity="0.72">
          <circle cx="-4.8" cy="-18.5" r="1.4" /><circle cx="3.8" cy="-20.5" r="1.4" />
          <circle cx="-8.2" cy="-14" r="1.3" /><circle cx="0.2" cy="-14.2" r="1.4" /><circle cx="8.2" cy="-14" r="1.3" />
        </g>
        <!-- Arms -->
        <path d="M-6.5,-30.5 Q-12.5,-25 -11,-18.5" stroke="url(#${id}-ink)" stroke-width="2.5" fill="none" stroke-linecap="round" />
        <circle cx="-11" cy="-18" r="2.6" fill="url(#${id}-cream)" />
        <g class="anim-char-wave-alt" style="transform-origin: 6.5px -30.5px;">
          <path d="M6.5,-30.5 Q13,-33 15.5,-39" stroke="url(#${id}-ink)" stroke-width="2.5" fill="none" stroke-linecap="round" />
          <circle cx="16" cy="-39.5" r="2.7" fill="url(#${id}-cream)" />
        </g>
        <!-- Head, Ears & Soft Twilight Polka-Dot Bow -->
        <circle cx="-10.4" cy="-52.5" r="6.9" fill="url(#${id}-ink)" stroke="#f3d49c" stroke-opacity="0.30" stroke-width="0.9" />
        <circle cx="10.4" cy="-52.5" r="6.9" fill="url(#${id}-ink)" stroke="#f3d49c" stroke-opacity="0.30" stroke-width="0.9" />
        <circle cx="0" cy="-42.8" r="10.2" fill="url(#${id}-ink)" stroke="#f3d49c" stroke-opacity="0.24" stroke-width="0.8" />
        ${backView ? '' : `
          <ellipse cx="-2" cy="-41" rx="7.2" ry="6.2" fill="url(#${id}-peach)" />
          <circle cx="-8.2" cy="-41.5" r="1.5" fill="#121624" />
          <circle cx="-3.4" cy="-43.4" r="0.95" fill="#121624" />
        `}
        <path d="M0,-52.5 L-9.5,-59.5 Q-11,-52 -2.5,-50 Z" fill="url(#${id}-red)" />
        <path d="M0,-52.5 L9.5,-59.5 Q11,-52 2.5,-50 Z" fill="url(#${id}-red)" />
        <circle cx="0" cy="-52" r="2.4" fill="url(#${id}-red)" />
        <circle cx="-5.5" cy="-55" r="0.9" fill="url(#${id}-cream)" opacity="0.8" />
        <circle cx="5.5" cy="-55" r="0.9" fill="url(#${id}-cream)" opacity="0.8" />
      </g>
    </g>
  `;
}

function drawDonald(id, x, y, scale = 0.5, flip = false, backView = false) {
  const sx = flip ? -scale : scale;
  return `
    <g transform="translate(${x}, ${y}) scale(${sx}, ${scale})" class="park-char-group" data-char="donald" style="pointer-events:auto;cursor:pointer;">
      <rect x="-22" y="-60" width="44" height="66" fill="transparent" />
      ${softGroundShadow(id, 14)}
      <g class="anim-char-sway">
        <!-- Feet -->
        <ellipse cx="-4.5" cy="-1.2" rx="6" ry="2.6" fill="url(#${id}-gold)" />
        <ellipse cx="5.5" cy="-1.2" rx="6" ry="2.6" fill="url(#${id}-gold)" />
        <path d="M-3.8,-11.5 L-4.2,-2.8" stroke="url(#${id}-gold)" stroke-width="2.8" stroke-linecap="round" />
        <path d="M4.2,-11.5 L4.6,-2.8" stroke="url(#${id}-gold)" stroke-width="2.8" stroke-linecap="round" />
        <!-- Twilight-Shaded Tail Feathers -->
        <ellipse cx="-1" cy="-16.5" rx="10.8" ry="7.2" fill="url(#${id}-cream)" />
        <!-- Muted Navy Sailor Tunic + Subtle Gold Trim -->
        <path d="M-8.5,-34 L8.5,-34 L10.2,-17.5 Q0,-14.8 -10.2,-17.5 Z" fill="url(#${id}-blue)" />
        <path d="M-9.2,-19.8 Q0,-17.2 9.2,-19.8" stroke="url(#${id}-gold)" stroke-width="1.5" fill="none" opacity="0.85" />
        ${backView ? '' : `<polygon points="1,-31 -3.2,-33.2 -3.2,-28.8" fill="url(#${id}-red)" /><polygon points="1,-31 5.2,-33.2 5.2,-28.8" fill="url(#${id}-red)" />`}
        <!-- Arms -->
        <path d="M-8,-31 Q-13.5,-25.5 -11.5,-19" stroke="url(#${id}-blue)" stroke-width="3" fill="none" stroke-linecap="round" />
        <circle cx="-11.5" cy="-18.5" r="2.6" fill="url(#${id}-cream)" />
        <g class="anim-char-wave" style="transform-origin: 8px -31px;">
          <path d="M8,-31 Q15,-34 17,-41" stroke="url(#${id}-blue)" stroke-width="3" fill="none" stroke-linecap="round" />
          <circle cx="17.5" cy="-41.5" r="2.7" fill="url(#${id}-cream)" />
        </g>
        <!-- Head & Sailor Cap -->
        <circle cx="0" cy="-41.5" r="9.6" fill="url(#${id}-cream)" stroke="#f3d49c" stroke-opacity="0.24" stroke-width="0.8" />
        ${backView ? '' : `
          <ellipse cx="8.2" cy="-38.5" rx="5.8" ry="2.5" fill="url(#${id}-gold)" />
          <circle cx="3.4" cy="-43.2" r="1" fill="#121624" />
        `}
        <ellipse cx="-1" cy="-51.5" rx="9" ry="4.2" fill="url(#${id}-blue)" transform="rotate(-10 -1 -51.5)" />
        <path d="M-8.5,-51.5 L-14.5,-47.5 L-13.5,-44.8 L-7.5,-48.8 Z" fill="url(#${id}-ink)" />
      </g>
    </g>
  `;
}

function drawDaisy(id, x, y, scale = 0.5, flip = false, backView = false) {
  const sx = flip ? -scale : scale;
  return `
    <g transform="translate(${x}, ${y}) scale(${sx}, ${scale})" class="park-char-group" data-char="daisy" style="pointer-events:auto;cursor:pointer;">
      <rect x="-22" y="-62" width="44" height="68" fill="transparent" />
      ${softGroundShadow(id, 14)}
      <g class="anim-char-sway-alt">
        <!-- Muted Rose Pumps -->
        <ellipse cx="-4" cy="-1.2" rx="5" ry="2.5" fill="url(#${id}-pink)" />
        <ellipse cx="4.5" cy="-1.2" rx="5" ry="2.5" fill="url(#${id}-pink)" />
        <path d="M-3.5,-11.5 L-3.8,-2.8" stroke="url(#${id}-gold)" stroke-width="2.5" stroke-linecap="round" />
        <path d="M3.8,-11.5 L4,-2.8" stroke="url(#${id}-gold)" stroke-width="2.5" stroke-linecap="round" />
        <!-- Feathers + Twilight Lavender Blouse -->
        <ellipse cx="0.5" cy="-16" rx="10.8" ry="6.8" fill="url(#${id}-cream)" />
        <path d="M-7.5,-33 L7.5,-33 L10,-18.5 Q0,-15.8 -10,-18.5 Z" fill="url(#${id}-purple)" />
        <!-- Arms -->
        <path d="M-7.5,-30 Q-12.5,-24.5 -10.8,-18.5" stroke="url(#${id}-purple)" stroke-width="2.7" fill="none" stroke-linecap="round" />
        <circle cx="-10.8" cy="-18" r="2.5" fill="url(#${id}-cream)" />
        <path d="M7.5,-30 Q13,-26 12,-19.5" stroke="url(#${id}-purple)" stroke-width="2.7" fill="none" stroke-linecap="round" />
        <circle cx="12" cy="-19" r="2.5" fill="url(#${id}-cream)" />
        <!-- Head & Muted Rose Bow -->
        <circle cx="0" cy="-41" r="9.2" fill="url(#${id}-cream)" stroke="#f3d49c" stroke-opacity="0.24" stroke-width="0.8" />
        ${backView ? '' : `
          <ellipse cx="-7.6" cy="-38.2" rx="5.4" ry="2.3" fill="url(#${id}-gold)" />
          <circle cx="-3.2" cy="-42.8" r="0.95" fill="#121624" />
        `}
        <path d="M0,-50.5 L-8.8,-57.2 Q-10.2,-49.8 -2.5,-48 Z" fill="url(#${id}-pink)" />
        <path d="M0,-50.5 L8.8,-57.2 Q10.2,-49.8 2.5,-48 Z" fill="url(#${id}-pink)" />
        <circle cx="0" cy="-50" r="2.2" fill="url(#${id}-pink)" />
      </g>
    </g>
  `;
}

function drawGoofy(id, x, y, scale = 0.5, flip = false, backView = false) {
  const sx = flip ? -scale : scale;
  return `
    <g transform="translate(${x}, ${y}) scale(${sx}, ${scale})" class="park-char-group" data-char="goofy" style="pointer-events:auto;cursor:pointer;">
      <rect x="-26" y="-88" width="52" height="94" fill="transparent" />
      ${softGroundShadow(id, 17)}
      <g class="anim-char-sway">
        <!-- Oversized Muted Brown Shoes -->
        <ellipse cx="-5.8" cy="-1.6" rx="8.2" ry="3.5" fill="url(#${id}-brown)" />
        <ellipse cx="6.8" cy="-1.6" rx="8.4" ry="3.5" fill="url(#${id}-brown)" />
        <!-- Long Twilight Denim Trousers -->
        <path d="M-4.6,-28 L-5.4,-4" stroke="url(#${id}-blue)" stroke-width="4.8" stroke-linecap="round" />
        <path d="M4.6,-28 L5.4,-4" stroke="url(#${id}-blue)" stroke-width="4.8" stroke-linecap="round" />
        <!-- Muted Burnt-Orange Sweater + Dark Vest -->
        <path d="M-8.5,-49.5 L8.5,-49.5 L9.4,-27.5 L-9.4,-27.5 Z" fill="url(#${id}-orange)" />
        <path d="M-7.5,-48.5 L-2,-48.5 L-2.8,-29 L-8.4,-29 Z M2,-48.5 L7.5,-48.5 L8.4,-29 L2.8,-29 Z" fill="url(#${id}-ink)" />
        <!-- Arms -->
        <path d="M-8.5,-46 Q-16,-37 -13.5,-26.5" stroke="url(#${id}-orange)" stroke-width="3.2" fill="none" stroke-linecap="round" />
        <circle cx="-13.5" cy="-26" r="3.1" fill="url(#${id}-cream)" />
        <g class="anim-char-wave" style="transform-origin: 8.5px -46px;">
          <path d="M8.5,-46 Q17.5,-52 21,-61" stroke="url(#${id}-orange)" stroke-width="3.2" fill="none" stroke-linecap="round" />
          <circle cx="21.5" cy="-61.8" r="3.2" fill="url(#${id}-cream)" />
        </g>
        <!-- Floppy Ears, Head & Muted Forest-Green Hat -->
        <path d="M-8.2,-60 Q-14.5,-50 -11.5,-42.5 Q-8,-46.5 -6.2,-56 Z" fill="url(#${id}-ink)" />
        <path d="M6.5,-60 Q11.8,-50 9,-43.5 Q5.8,-47.5 4.8,-56 Z" fill="url(#${id}-ink)" />
        <ellipse cx="0" cy="-61" rx="8.4" ry="9.8" fill="url(#${id}-ink)" stroke="#f3d49c" stroke-opacity="0.24" stroke-width="0.8" />
        ${backView ? '' : `
          <ellipse cx="5" cy="-57.5" rx="7" ry="4.8" fill="url(#${id}-peach)" />
          <circle cx="11" cy="-58.8" r="2.1" fill="#121624" />
          <circle cx="2" cy="-62.8" r="1" fill="#121624" />
        `}
        <path d="M-7.5,-69 L7.5,-69 L4.8,-81.5 Q0,-83.5 -4.8,-81.5 Z" fill="url(#${id}-green)" />
        <rect x="-7" y="-72.5" width="14" height="2.6" fill="url(#${id}-ink)" />
      </g>
    </g>
  `;
}

function drawPluto(id, x, y, scale = 0.5, flip = false, backView = false) {
  const sx = flip ? -scale : scale;
  return `
    <g transform="translate(${x}, ${y}) scale(${sx}, ${scale})" class="park-char-group" data-char="pluto" style="pointer-events:auto;cursor:pointer;">
      <rect x="-26" y="-40" width="54" height="46" fill="transparent" />
      ${softGroundShadow(id, 17)}
      <g>
        <!-- Wagging Tail -->
        <g class="anim-tail-wag" style="transform-origin: -13px -14px;">
          <path d="M-13,-14 Q-22,-22 -20,-31" stroke="url(#${id}-ink)" stroke-width="2.2" fill="none" stroke-linecap="round" />
        </g>
        <!-- Warm Ochre Hound Body -->
        <ellipse cx="-2" cy="-12.5" rx="13.2" ry="8.8" fill="url(#${id}-gold)" />
        <path d="M-9.5,-7.5 L-10.2,-1.5" stroke="url(#${id}-gold)" stroke-width="3.8" stroke-linecap="round" />
        <path d="M6.8,-9.5 L8.4,-1.5" stroke="url(#${id}-gold)" stroke-width="3.8" stroke-linecap="round" />
        <ellipse cx="-10.2" cy="-1" rx="3.8" ry="2" fill="url(#${id}-gold)" />
        <ellipse cx="9.2" cy="-1" rx="4.2" ry="2" fill="url(#${id}-gold)" />
        <!-- Muted Forest-Green Collar -->
        <path d="M3,-20.5 L11.5,-16" stroke="url(#${id}-green)" stroke-width="3.2" stroke-linecap="round" />
        <!-- Head, Snout & Floppy Ears -->
        <circle cx="10.5" cy="-24.5" r="7" fill="url(#${id}-gold)" />
        ${backView ? '' : `<ellipse cx="17" cy="-23.2" rx="5.5" ry="3.2" fill="url(#${id}-gold)" /><circle cx="21.8" cy="-24" r="1.9" fill="#121624" /><circle cx="12" cy="-26.6" r="0.95" fill="#121624" />`}
        <path d="M5.8,-27.5 Q2,-19 4.8,-13.5 Q8.5,-16.5 8.5,-24.5 Z" fill="url(#${id}-ink)" />
        <path d="M9.5,-28.5 Q13.2,-21 11.4,-15.5" stroke="url(#${id}-ink)" stroke-width="2.8" fill="none" stroke-linecap="round" />
      </g>
    </g>
  `;
}

/**
 * True-to-life architectural scale placements across all 8 scenes (1920x1080 space).
 * Scaled accurately relative to nearby lampposts, wooden railings, doorways, and boats!
 */
export function buildParkCharactersSVG(sceneKey) {
  const id = `c-${sceneKey}`;

  if (sceneKey === 'mk') {
    // Magic Kingdom: Goofy & Pluto on Frontierland left sandy shore (y=912) + Mickey & Minnie on Tomorrowland waterfront stone path (y=893)
    return `
      <g class="sensational-six-layer" opacity="0.86">
        ${buildCharacterDefs(id)}
        ${drawMickey(id, 1422, 893, 0.38, true)}
        ${drawMinnie(id, 1438, 893, 0.37, false)}
        ${drawGoofy(id, 152, 912, 0.40, false)}
        ${drawPluto(id, 178, 913, 0.38, false)}
      </g>
    `;
  }

  if (sceneKey === 'epcot') {
    // EPCOT: Donald & Daisy on bright American Adventure stone promenade (y=835) + Mickey, Minnie & Pluto on flat Mexico pyramid stone patio (x=305..346, y=846)
    return `
      <g class="sensational-six-layer" opacity="0.86">
        ${buildCharacterDefs(id)}
        ${drawDonald(id, 1506, 835, 0.38, false)}
        ${drawDaisy(id, 1524, 835, 0.37, false)}
        ${drawMickey(id, 306, 845, 0.39, false)}
        ${drawMinnie(id, 324, 845, 0.38, true)}
        ${drawPluto(id, 346, 846, 0.37, false)}
      </g>
    `;
  }

  if (sceneKey === 'hs') {
    // Hollywood Studios: feet firmly planted on flat stone walkways (y=860 left, y=844 center terrace, y=862 right Sunset Blvd)
    return `
      <g class="sensational-six-layer" opacity="0.88">
        ${buildCharacterDefs(id)}
        ${drawDonald(id, 212, 860, 0.48, false)}
        ${drawDaisy(id, 236, 860, 0.47, false)}
        ${drawMickey(id, 782, 844, 0.38, false)}
        ${drawMinnie(id, 800, 844, 0.37, false)}
        ${drawGoofy(id, 1618, 862, 0.46, true)}
      </g>
    `;
  }

  if (sceneKey === 'ak') {
    // Animal Kingdom: planted squarely on solid grassy banks (left foreground grass bank y=996 + right grassy mound y=986)
    return `
      <g class="sensational-six-layer" opacity="0.89">
        ${buildCharacterDefs(id)}
        ${drawMickey(id, 128, 996, 0.50, false)}
        ${drawGoofy(id, 156, 998, 0.50, false)}
        ${drawPluto(id, 188, 1000, 0.48, false)}
        ${drawDonald(id, 1638, 986, 0.50, true)}
        ${drawDaisy(id, 1664, 986, 0.49, false)}
      </g>
    `;
  }

  if (sceneKey === 'dl') {
    // Disneyland: planted squarely ON the flat stone bridge deck (y=904) & left stone walkway (y=902)
    return `
      <g class="sensational-six-layer" opacity="0.87">
        ${buildCharacterDefs(id)}
        ${drawMickey(id, 1630, 904, 0.40, true)}
        ${drawMinnie(id, 1648, 904, 0.39, false)}
        ${drawDonald(id, 292, 902, 0.40, false)}
        ${drawDaisy(id, 312, 902, 0.39, false)}
        ${drawGoofy(id, 336, 902, 0.41, false)}
        ${drawPluto(id, 360, 903, 0.38, false)}
      </g>
    `;
  }

  if (sceneKey === 'dca') {
    // California Adventure: Donald & Daisy on Pixar Pier boardwalk (y=872) + Goofy & Pluto on lit Paradise Pavilion plaza boardwalk (x=1254..1286, y=860)
    return `
      <g class="sensational-six-layer" opacity="0.87">
        ${buildCharacterDefs(id)}
        ${drawDonald(id, 196, 872, 0.44, false)}
        ${drawDaisy(id, 218, 872, 0.43, false)}
        ${drawGoofy(id, 1254, 860, 0.42, true)}
        ${drawPluto(id, 1282, 861, 0.40, true)}
      </g>
    `;
  }

  if (sceneKey === 'riverside') {
    // Port Orleans - Riverside: Goofy & Pluto squarely on wooden pier planks (y=896), Mickey & Minnie + Donald & Daisy squarely on Magnolia Bend paved brick garden path (y=853 / y=846)
    return `
      <g class="sensational-six-layer" opacity="0.90">
        ${buildCharacterDefs(id)}
        ${drawGoofy(id, 518, 896, 0.48, false)}
        ${drawPluto(id, 544, 897, 0.44, false)}
        ${drawMickey(id, 1348, 853, 0.45, false)}
        ${drawMinnie(id, 1368, 853, 0.44, false)}
        ${drawDonald(id, 1226, 846, 0.43, false)}
        ${drawDaisy(id, 1246, 846, 0.42, true)}
      </g>
    `;
  }

  if (sceneKey === 'terrace') {
    // Virtual Terrace: All 6 friends standing BEHIND a foreground dark wooden Seven Seas Lagoon balcony handrail watching fireworks together!
    return `
      <g class="sensational-six-layer" opacity="0.92">
        ${buildCharacterDefs(id)}
        <!-- Dark Balcony Floor Behind Rail -->
        <rect x="1280" y="1028" width="600" height="52" fill="#050914" opacity="0.92" />
        <!-- All Six Friends Standing on Balcony Floor (y=1042) Watching Castle Fireworks -->
        ${drawPluto(id, 1365, 1036, 0.88, false, true)}
        ${drawGoofy(id, 1428, 1044, 0.90, false, true)}
        ${drawMickey(id, 1492, 1042, 0.90, false, true)}
        ${drawMinnie(id, 1538, 1042, 0.88, true, true)}
        ${drawDonald(id, 1600, 1042, 0.88, false, true)}
        ${drawDaisy(id, 1646, 1042, 0.86, true, true)}
        <!-- Foreground Balcony Balustrade Rendered IN FRONT of Their Lower Legs for Realistic Grounding -->
        <g opacity="0.94">
          <rect x="1272" y="1018" width="616" height="10" rx="3" fill="#182238" stroke="#e3b868" stroke-opacity="0.32" stroke-width="1" />
          <g fill="#0c1326">
            <rect x="1310" y="1028" width="10" height="52" /><rect x="1385" y="1028" width="10" height="52" />
            <rect x="1460" y="1028" width="10" height="52" /><rect x="1535" y="1028" width="10" height="52" />
            <rect x="1610" y="1028" width="10" height="52" /><rect x="1685" y="1028" width="10" height="52" />
            <rect x="1760" y="1028" width="10" height="52" /><rect x="1835" y="1028" width="10" height="52" />
          </g>
        </g>
      </g>
    `;
  }

  return '';
}
