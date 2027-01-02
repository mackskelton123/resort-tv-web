/**
 * Dynamic Home Resort HD Twilight Vista & Resort-Specific Animated 3D Foreground Graphics
 * - Port Orleans – Riverside ('por') keeps its original untouched artwork, waterwheel ripples,
 *   Sensational Six cameos, and 3D Front-3/4 Sassagoula River Cruise water taxi!
 * - Every other Home Resort renders its own Nano Banana 3 HD twilight artwork + custom animated
 *   Disney transportation & ambient glow (Boats, 3D Monorails, Character Skyliner, Savanna Birds, Tiki Glow).
 */
import { getEffectiveHomeResort } from '../config/resorts.js?v=20261228v43';
import { buildParkCharactersSVG } from './characters.js?v=20261228v43';
import { buildHiddenMickeySVG } from './hidden-mickeys.js?v=20261228v43';
import {
  buildSkylinerUnit,
  buildFriendshipBoatUnit
} from './transport.js?v=20261228v43';

function buildSassagoulaBoat3D(uid = 'por3d') {
  return `
    <defs>
      <linearGradient id="${uid}-hull" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#f8fafc" />
        <stop offset="32%" stop-color="#1e3a5f" />
        <stop offset="100%" stop-color="#0a1224" />
      </linearGradient>
      <linearGradient id="${uid}-hull-side" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#0f294a" />
        <stop offset="100%" stop-color="#040914" />
      </linearGradient>
      <linearGradient id="${uid}-canopy" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#16a34a" />
        <stop offset="55%" stop-color="#15803d" />
        <stop offset="100%" stop-color="#052e16" />
      </linearGradient>
      <linearGradient id="${uid}-headlight" x1="0.5" y1="0" x2="0.5" y2="1">
        <stop offset="0%" stop-color="#fef9c3" stop-opacity="0.72" />
        <stop offset="48%" stop-color="#fde68a" stop-opacity="0.22" />
        <stop offset="100%" stop-color="#fde68a" stop-opacity="0" />
      </linearGradient>
      <linearGradient id="${uid}-wake" x1="0.5" y1="1" x2="0.5" y2="0">
        <stop offset="0%" stop-color="#fde68a" stop-opacity="0.58" />
        <stop offset="55%" stop-color="#93c5fd" stop-opacity="0.25" />
        <stop offset="100%" stop-color="#93c5fd" stop-opacity="0" />
      </linearGradient>
      <linearGradient id="${uid}-refl" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#fbbf24" stop-opacity="0.40" />
        <stop offset="100%" stop-color="#fbbf24" stop-opacity="0" />
      </linearGradient>
    </defs>

    <g class="anim-sassagoula">
      <g transform="translate(0, -18)">
        <polygon points="-14,-10 14,-10 46,-76 -46,-76" fill="url(#${uid}-wake)" opacity="0.55" />
        <path d="M-24,-12 L-54,-68 M24,-12 L54,-68" stroke="url(#${uid}-wake)" stroke-width="2.4" stroke-linecap="round" />
        <ellipse cx="4" cy="36" rx="68" ry="12" fill="url(#${uid}-refl)" />
        <polygon points="0,18 -44,96 48,96" fill="url(#${uid}-headlight)" />
        <polygon points="-44,-16 40,-16 48,6 -52,6" fill="#fde68a" opacity="0.88" />
        <g fill="#451a03" opacity="0.38">
          <circle cx="-24" cy="-3" r="4.5" /><circle cx="-6" cy="-4" r="4.5" />
          <circle cx="14" cy="-3" r="4.5" /><circle cx="30" cy="-2" r="4" />
        </g>
        <g stroke="#78350f" stroke-width="2.2">
          <line x1="-44" y1="-20" x2="-48" y2="8" />
          <line x1="-18" y1="-20" x2="-20" y2="8" />
          <line x1="16" y1="-20" x2="18" y2="8" />
          <line x1="42" y1="-20" x2="46" y2="8" />
        </g>
        <path d="M-38,-32 Q0,-40 38,-32 L50,-16 Q0,-22 -50,-16 Z" fill="url(#${uid}-canopy)" stroke="#052e16" stroke-width="1.2" />
        <g fill="#fef3c7" opacity="0.85">
          <polygon points="-24,-33 -16,-34 -22,-18 -32,-17" />
          <polygon points="-4,-35 4,-35 5,-19 -5,-19" />
          <polygon points="16,-34 24,-33 32,-17 22,-18" />
        </g>
        <g fill="#fffbeb">
          <circle cx="-28" cy="-14" r="2" /><circle cx="0" cy="-15" r="2.2" /><circle cx="28" cy="-14" r="2" />
        </g>
        <polygon points="-26,-6 24,-6 30,8 -32,8" fill="#fef08a" opacity="0.62" stroke="#78350f" stroke-width="1.4" />
        <path d="M-54,6 Q0,14 52,6 L42,26 Q0,34 -42,26 Z" fill="url(#${uid}-hull)" />
        <path d="M8,10 Q32,10 52,6 L42,26 Q22,31 4,31 Z" fill="url(#${uid}-hull-side)" opacity="0.52" />
        <path d="M-54,6 Q0,14 52,6" stroke="#f8fafc" stroke-width="3.2" fill="none" stroke-linecap="round" />
        <path d="M-49,14 Q0,21 47,14" stroke="#b45309" stroke-width="2.2" fill="none" />
        <path d="M-44,26 Q0,35 44,26" stroke="#e0f2fe" stroke-width="2.4" fill="none" opacity="0.65" />
        <circle cx="0" cy="16" r="3.8" fill="#fffbeb" stroke="#F5C542" stroke-width="1" />
        <circle cx="-46" cy="4" r="2.2" fill="#ef4444" />
        <circle cx="46" cy="4" r="2.2" fill="#34d399" />
      </g>
    </g>
  `;
}

function buildWaterShimmerRipples(y = 920) {
  return `
    <g class="anim-ripple" opacity="0.5">
      <ellipse cx="420" cy="${y}" rx="68" ry="4" fill="#fde68a" opacity="0.32" />
      <ellipse cx="960" cy="${y + 22}" rx="96" ry="5" fill="#fef3c7" opacity="0.28" />
      <ellipse cx="1480" cy="${y + 8}" rx="74" ry="4" fill="#fde68a" opacity="0.30" />
    </g>
  `;
}

function buildSavannaBirds(animClass = 'anim-birds-depth', color = '#fde68a', opacity = 0.85) {
  return `
    <g class="${animClass}" opacity="${opacity}" fill="none" stroke="${color}" stroke-width="2.4" stroke-linecap="round">
      <path d="M-42,6 Q-34,-5 -26,2 Q-18,-5 -10,6" />
      <path d="M-6,-10 Q4,-22 14,-13 Q24,-22 34,-10" />
      <path d="M26,12 Q35,1 44,9 Q53,1 62,12" />
      <path d="M-18,22 Q-11,13 -4,19 Q3,13 10,22" opacity="0.8" />
    </g>
  `;
}

function buildResortForegroundSVG(sceneType) {
  switch (sceneType) {
    case 'pofq':
      return `
        ${buildWaterShimmerRipples(915)}
        ${buildFriendshipBoatUnit(true, 'hr-pofq', 'anim-resort-pofq')}
      `;
    case 'poly':
      return `
        ${buildWaterShimmerRipples(905)}
        ${buildFriendshipBoatUnit(false, 'hr-poly', 'anim-resort-poly')}
      `;
    case 'gf':
      return `
        ${buildWaterShimmerRipples(915)}
        ${buildFriendshipBoatUnit(false, 'hr-gf', 'anim-resort-gf')}
      `;
    case 'contemp':
      return `
        ${buildWaterShimmerRipples(930)}
        ${buildFriendshipBoatUnit(false, 'hr-contemp', 'anim-resort-contemp')}
      `;
    case 'wl':
      return `
        <g class="anim-ripple" opacity="0.56">
          <ellipse cx="725" cy="790" rx="52" ry="7" fill="#e0f2fe" opacity="0.48" />
          <ellipse cx="990" cy="768" rx="48" ry="6" fill="#e0f2fe" opacity="0.44" />
          <ellipse cx="640" cy="910" rx="92" ry="8" fill="#bae6fd" opacity="0.34" />
          <ellipse cx="1645" cy="775" rx="42" ry="6" fill="#fef3c7" opacity="0.42" />
        </g>
        ${buildSavannaBirds('anim-birds-high', '#fde68a', 0.68)}
      `;
    case 'akl':
      return `
        ${buildWaterShimmerRipples(935)}
        ${buildSavannaBirds('anim-birds-depth', '#fde68a', 0.85)}
        ${buildSavannaBirds('anim-birds-high', '#fcd34d', 0.72)}
      `;
    case 'bw':
      return `
        ${buildWaterShimmerRipples(912)}
        ${buildFriendshipBoatUnit(false, 'hr-bw', 'anim-resort-bw')}
      `;
    case 'riv':
      return `
        ${buildWaterShimmerRipples(920)}
        ${buildSkylinerUnit('hr-riv', 'resort-sky')}
      `;
    case 'dlh':
      return `
        <g class="anim-ripple" opacity="0.55">
          <ellipse cx="470" cy="945" rx="74" ry="8" fill="#bae6fd" opacity="0.42" />
          <ellipse cx="755" cy="952" rx="68" ry="8" fill="#fef3c7" opacity="0.34" />
          <ellipse cx="1450" cy="885" rx="76" ry="7" fill="#bae6fd" opacity="0.38" />
        </g>
        ${buildSavannaBirds('anim-birds-high', '#fde68a', 0.70)}
      `;
    case 'yc':
      return `
        ${buildWaterShimmerRipples(925)}
        ${buildFriendshipBoatUnit(false, 'hr-yc', 'anim-resort-yc')}
      `;
    case 'bc':
      return `
        ${buildWaterShimmerRipples(925)}
        ${buildFriendshipBoatUnit(false, 'hr-bc', 'anim-resort-bc')}
      `;
    case 'cbr':
      return `
        ${buildWaterShimmerRipples(930)}
        ${buildSavannaBirds('anim-birds-high', '#fde68a', 0.68)}
      `;
    case 'csr':
      return `
        ${buildWaterShimmerRipples(925)}
        ${buildSavannaBirds('anim-birds-high', '#fde68a', 0.72)}
      `;
    case 'okw':
      return `
        ${buildWaterShimmerRipples(930)}
        ${buildFriendshipBoatUnit(false, 'hr-okw', 'anim-resort-okw')}
      `;
    case 'ssr':
      return `
        ${buildWaterShimmerRipples(925)}
        ${buildFriendshipBoatUnit(false, 'hr-ssr', 'anim-resort-ssr')}
      `;
    case 'gch':
      return `
        <g class="anim-ripple" opacity="0.55">
          <ellipse cx="520" cy="925" rx="68" ry="7" fill="#bae6fd" opacity="0.40" />
          <ellipse cx="960" cy="945" rx="84" ry="8" fill="#fde68a" opacity="0.32" />
          <ellipse cx="1420" cy="918" rx="64" ry="7" fill="#bae6fd" opacity="0.38" />
        </g>
        ${buildSavannaBirds('anim-birds-high', '#fde68a', 0.68)}
      `;
    case 'pop':
      return `
        ${buildWaterShimmerRipples(925)}
        ${buildSkylinerUnit('hr-pop', 'resort-sky')}
      `;
    case 'aoa':
      return `
        <g class="anim-ripple" opacity="0.54">
          <ellipse cx="620" cy="895" rx="78" ry="8" fill="#bae6fd" opacity="0.42" />
          <ellipse cx="960" cy="945" rx="108" ry="9" fill="#fde68a" opacity="0.32" />
          <ellipse cx="1340" cy="905" rx="74" ry="8" fill="#bae6fd" opacity="0.40" />
        </g>
        ${buildSavannaBirds('anim-birds-high', '#fde68a', 0.65)}
      `;
    case 'fw':
      return `
        ${buildWaterShimmerRipples(935)}
        ${buildFriendshipBoatUnit(false, 'hr-fw', 'anim-resort-fw')}
      `;
    case 'asm':
    case 'asmu':
    case 'assp':
    case 'pph':
    case 'swanres':
      return `
        <g class="anim-ripple" opacity="0.52">
          <ellipse cx="540" cy="935" rx="74" ry="7" fill="#bae6fd" opacity="0.38" />
          <ellipse cx="960" cy="952" rx="92" ry="8" fill="#fde68a" opacity="0.30" />
          <ellipse cx="1390" cy="932" rx="68" ry="7" fill="#bae6fd" opacity="0.36" />
        </g>
        ${buildSavannaBirds('anim-birds-high', '#fde68a', 0.65)}
      `;
    case 'swan':
      return `
        ${buildWaterShimmerRipples(930)}
        ${buildFriendshipBoatUnit(false, 'hr-swan', 'anim-resort-swan')}
      `;
    case 'dolphin':
      return `
        <g class="anim-ripple" opacity="0.55">
          <ellipse cx="1095" cy="795" rx="74" ry="8" fill="#e0f2fe" opacity="0.46" />
          <ellipse cx="960" cy="940" rx="94" ry="6" fill="#fde68a" opacity="0.30" />
        </g>
        ${buildFriendshipBoatUnit(false, 'hr-dolphin', 'anim-resort-dolphin')}
      `;
    case 'ftw':
      return `
        ${buildWaterShimmerRipples(935)}
        ${buildSavannaBirds('anim-birds-high', '#fde68a', 0.60)}
      `;
    case 'aulani':
      return `
        <g class="anim-ripple" opacity="0.56">
          <ellipse cx="785" cy="870" rx="54" ry="7" fill="#e0f2fe" opacity="0.46" />
          <ellipse cx="1065" cy="875" rx="78" ry="8" fill="#e0f2fe" opacity="0.48" />
          <ellipse cx="960" cy="968" rx="108" ry="7" fill="#fde68a" opacity="0.32" />
        </g>
        ${buildSavannaBirds('anim-birds-high', '#fde68a', 0.72)}
      `;
    case 'hhi':
    case 'vero':
      return `
        ${buildWaterShimmerRipples(935)}
        ${buildSavannaBirds('anim-birds-depth', '#fde68a', 0.74)}
      `;
    case 'dcl_magic':
    case 'dcl_wonder':
    case 'dcl_dream':
    case 'dcl_fantasy':
    case 'dcl_wish':
    case 'dcl_treasure':
    case 'dcl_destiny':
    case 'dcl_adventure':
      return `
        <g class="anim-ripple" opacity="0.58">
          <ellipse cx="380" cy="918" rx="92" ry="5" fill="#fde68a" opacity="0.34" />
          <ellipse cx="960" cy="942" rx="135" ry="6" fill="#fef3c7" opacity="0.32" />
          <ellipse cx="1510" cy="924" rx="98" ry="5" fill="#bae6fd" opacity="0.30" />
          <ellipse cx="690" cy="978" rx="110" ry="5" fill="#fde68a" opacity="0.24" />
          <ellipse cx="1260" cy="985" rx="104" ry="5" fill="#fef3c7" opacity="0.26" />
        </g>
        ${buildSavannaBirds('anim-birds-high', '#fef3c7', 0.72)}
      `;
    case 'por':
    default:
      return `
        <!-- Subtle Shimmering Splash Ripples Beneath Painted Riverside Mill Water Wheel -->
        <g class="anim-ripple" opacity="0.55">
          <ellipse cx="605" cy="744" rx="44" ry="5" fill="#e0f2fe" opacity="0.48" />
          <ellipse cx="608" cy="754" rx="62" ry="4" fill="#fde68a" opacity="0.30" />
        </g>
        <!-- Sensational Six Enjoying Riverside Mill Pier & Magnolia Bend Mansion Gardens -->
        ${buildParkCharactersSVG('riverside')}
        <!-- True 3D Front-3/4 Sassagoula River Cruise Launch Sailing Down the Winding River -->
        ${buildSassagoulaBoat3D('por3d')}
      `;
  }
}

export function buildRiversideSceneSVG(resortId = 'por') {
  const resort = getEffectiveHomeResort(resortId);
  return `
    <img src="${resort.image}" alt="${resort.name} Twilight Vista" class="scene-artwork" decoding="async" />
    <svg viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMax slice" class="scene-transport-svg" opacity="0.96">
      ${buildHiddenMickeySVG(resort.id)}
      ${buildResortForegroundSVG(resort.sceneType)}
    </svg>
  `;
}
