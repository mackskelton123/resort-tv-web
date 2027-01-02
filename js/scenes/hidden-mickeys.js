/**
 * Hidden Mickey Scavenger Hunt — 16 Subtle, Scene-Blended Hidden Mickeys Across
 * All 6 Theme Parks & All 10 Disney Home Resorts!
 * Zero CSS drop-shadow filters — pure lightweight SVG circles that softly glow gold once found!
 */
import { isMickeyFound } from '../state.js?v=20261228v43';

export const HIDDEN_MICKEYS = [
  // 6 Theme Parks
  { id: 'mk', label: 'Magic Kingdom', type: 'park', x: 960, y: 768, r: 9, rot: -10, col: '#e2e8f0', clue: 'Look closely along the lower castle courtyard stone wall near center!' },
  { id: 'epcot', label: 'EPCOT', type: 'park', x: 1032, y: 694, r: 9, rot: 14, col: '#cbd5e1', clue: 'Check the lower-right base curve of Spaceship Earth’s glowing sphere!' },
  { id: 'hs', label: 'Hollywood Studios', type: 'park', x: 1018, y: 766, r: 8.5, rot: -8, col: '#fde68a', clue: 'Peek near the warm golden entrance arch of the Chinese Theatre!' },
  { id: 'ak', label: 'Animal Kingdom', type: 'park', x: 954, y: 742, r: 9, rot: 12, col: '#d6c29f', clue: 'Hidden right among the sculpted bark carvings of the Tree of Life trunk!' },
  { id: 'dl', label: 'Disneyland Park', type: 'park', x: 958, y: 785, r: 8.5, rot: -6, col: '#e2e8f0', clue: 'Look right near the stone archway of Sleeping Beauty Castle’s drawbridge!' },
  { id: 'dca', label: 'California Adventure', type: 'park', x: 642, y: 716, r: 9, rot: 15, col: '#fef08a', clue: 'Spot the classic three circles tucked near Pixar Pal-A-Round’s glowing rim!' },

  // 10 Home Resorts
  { id: 'por', label: 'Port Orleans – Riverside', type: 'resort', x: 706, y: 774, r: 9, rot: -12, col: '#fde68a', clue: 'Check near the turning wooden spokes of the Riverside Mill water wheel!' },
  { id: 'pofq', label: 'Port Orleans – French Quarter', type: 'resort', x: 542, y: 748, r: 9, rot: 10, col: '#fef3c7', clue: 'Hidden in the wrought-iron balcony scrollwork on the left Creole facades!' },
  { id: 'poly', label: 'Polynesian Village Resort', type: 'resort', x: 658, y: 618, r: 9, rot: -8, col: '#fde68a', clue: 'Look under the glowing golden peak of the Great Ceremonial House roof!' },
  { id: 'gf', label: 'Grand Floridian Resort', type: 'resort', x: 562, y: 706, r: 8.5, rot: 6, col: '#fef9c3', clue: 'Spot it tucked on the white gingerbread trim of the lakeside gazebo!' },
  { id: 'contemp', label: 'Contemporary Resort', type: 'resort', x: 972, y: 668, r: 9, rot: -14, col: '#fef08a', clue: 'Look inside the glowing golden A-Frame concourse right by the monorail beam!' },
  { id: 'wl', label: 'Wilderness Lodge', type: 'resort', x: 1120, y: 640, r: 9, rot: 10, col: '#fde68a', clue: 'Hidden in the warm timber beams above the grand hearthside lobby windows!' },
  { id: 'akl', label: 'Animal Kingdom Lodge', type: 'resort', x: 726, y: 662, r: 9, rot: -12, col: '#fcd34d', clue: 'Check the carved stone fire-pit veranda overlooking the watering hole!' },
  { id: 'bw', label: 'BoardWalk Inn', type: 'resort', x: 776, y: 678, r: 8.5, rot: 8, col: '#fef3c7', clue: 'Tucked under the glowing festival bulbs along the center boardwalk façade!' },
  { id: 'riv', label: 'Disney’s Riviera Resort', type: 'resort', x: 678, y: 684, r: 9, rot: -10, col: '#fef08a', clue: 'Look near the cream Mediterranean arches on the main Riviera staircase!' },
  { id: 'dlh', label: 'Disneyland Hotel', type: 'resort', x: 648, y: 654, r: 9, rot: 12, col: '#bae6fd', clue: 'Spotted right above the glowing turquoise lobby entrance under the palms!' },
  // Wave 1 Expansion Resorts (11–17)
  { id: 'yc', label: 'Yacht Club Resort', type: 'resort', x: 1124, y: 696, r: 9, rot: -8, col: '#fef3c7', clue: 'Check near the glowing nautical lighthouse pier overlooking Crescent Lake!' },
  { id: 'bc', label: 'Beach Club Resort', type: 'resort', x: 742, y: 682, r: 9, rot: 10, col: '#e0f2fe', clue: 'Look along the breezy white Victorian seaside veranda railing!' },
  { id: 'cbr', label: 'Caribbean Beach Resort', type: 'resort', x: 692, y: 674, r: 9, rot: -12, col: '#fde68a', clue: 'Hidden near the glowing island village porches overlooking Barefoot Bay!' },
  { id: 'csr', label: 'Coronado Springs Resort', type: 'resort', x: 964, y: 658, r: 9, rot: 8, col: '#fde047', clue: 'Look closely along the illuminated over-water pavilion arches on Lago Dorado!' },
  { id: 'okw', label: 'Old Key West Resort', type: 'resort', x: 846, y: 702, r: 9, rot: -6, col: '#fef9c3', clue: 'Spot it tucked on the pastel gingerbread porch trim by the harbor lighthouse!' },
  { id: 'ssr', label: 'Saratoga Springs Resort', type: 'resort', x: 760, y: 686, r: 9, rot: 12, col: '#fde68a', clue: 'Check the lantern-lit stone waterfront promenade along Lake Buena Vista!' },
  { id: 'gch', label: 'Grand Californian Hotel', type: 'resort', x: 952, y: 672, r: 9, rot: -10, col: '#fcd34d', clue: 'Hidden among the warm glowing amber timber gables & Craftsman stonework!' },
  // Wave 2 Expansion Resorts (18–24)
  { id: 'pop', label: 'Pop Century Resort', type: 'resort', x: 1126, y: 510, r: 9, rot: 12, col: '#fde047', clue: 'Look right near the giant colorful retro geometric cube above the lobby!' },
  { id: 'aoa', label: 'Art of Animation Resort', type: 'resort', x: 1185, y: 492, r: 9, rot: -10, col: '#fcd34d', clue: 'Hidden along the sunlit red-rock desert arch towering over the bridge!' },
  { id: 'fw', label: 'Fort Wilderness Resort', type: 'resort', x: 1412, y: 562, r: 9, rot: 8, col: '#fde68a', clue: 'Spot it tucked on the warm glowing timber porch of the frontier lodge!' },
  { id: 'asm', label: 'All-Star Movies Resort', type: 'resort', x: 1266, y: 552, r: 9, rot: -14, col: '#fef08a', clue: 'Check among the golden stars on the giant Sorcerer’s Hat fountain!' },
  { id: 'asmu', label: 'All-Star Music Resort', type: 'resort', x: 1295, y: 520, r: 9, rot: 10, col: '#fde68a', clue: 'Look right near the sound hole of the giant glowing acoustic guitar!' },
  { id: 'assp', label: 'All-Star Sports Resort', type: 'resort', x: 748, y: 590, r: 9, rot: -8, col: '#bae6fd', clue: 'Hidden along the towering turquoise-and-gold Surfboard Bay fin!' },
  { id: 'pph', label: 'Pixar Place Hotel', type: 'resort', x: 1264, y: 372, r: 9, rot: 14, col: '#fde047', clue: 'Peek right beside the glowing yellow-and-blue Pixar Star Ball on the roof!' },
  // Wave 3 Grand Finale Resorts (25–31 — Completing All 31!)
  { id: 'swan', label: 'WDW Swan Hotel', type: 'resort', x: 758, y: 295, r: 9, rot: -10, col: '#f8fafc', clue: 'Look right near the sculpted left rooftop Swan overlooking Crescent Lake!' },
  { id: 'dolphin', label: 'WDW Dolphin Hotel', type: 'resort', x: 1030, y: 458, r: 9, rot: 8, col: '#fde68a', clue: 'Hidden near the glowing tiered pyramid arches above the waterfall!' },
  { id: 'swanres', label: 'WDW Swan Reserve', type: 'resort', x: 1126, y: 540, r: 9, rot: -12, col: '#fef3c7', clue: 'Check the illuminated glass atrium overlooking the glowing fire bowls!' },
  { id: 'ftw', label: 'Treehouse Villas', type: 'resort', x: 938, y: 585, r: 9, rot: 10, col: '#fde68a', clue: 'Spot it tucked on the warm glowing lantern deck of the center treehouse!' },
  { id: 'aulani', label: 'Aulani, A Disney Resort', type: 'resort', x: 1018, y: 716, r: 9, rot: -8, col: '#bae6fd', clue: 'Look closely by the arched Waikolohe footbridge right above the waterfalls!' },
  { id: 'hhi', label: 'Hilton Head Island Resort', type: 'resort', x: 1682, y: 572, r: 9, rot: 12, col: '#fde68a', clue: 'Hidden beneath the glowing twilight marsh gazebo on Broad Creek!' },
  { id: 'vero', label: 'Vero Beach Resort', type: 'resort', x: 1015, y: 546, r: 9, rot: -6, col: '#fef9c3', clue: 'Check the crisp white center gable of the historic oceanfront inn!' },
  // Disney Cruise Line Fleet (All 8 Ships!)
  { id: 'dcl_magic', label: 'Disney Magic', type: 'resort', x: 1710, y: 550, r: 9, rot: -10, col: '#fde68a', clue: 'Look closely among the golden bow filigree above the anchor!' },
  { id: 'dcl_wonder', label: 'Disney Wonder', type: 'resort', x: 1525, y: 635, r: 9, rot: 8, col: '#fde68a', clue: 'Hidden in the golden scrollwork on the bow sailing the Inside Passage!' },
  { id: 'dcl_dream', label: 'Disney Dream', type: 'resort', x: 1620, y: 678, r: 9, rot: -12, col: '#fde68a', clue: 'Check along the sweeping Art Deco gold bow filigree!' },
  { id: 'dcl_fantasy', label: 'Disney Fantasy', type: 'resort', x: 1675, y: 556, r: 9, rot: 10, col: '#fde68a', clue: 'Spot it nestled in the ornate golden bow filigree!' },
  { id: 'dcl_wish', label: 'Disney Wish', type: 'resort', x: 342, y: 604, r: 9, rot: -8, col: '#fde68a', clue: 'Look near the fairy-tale golden filigree along the raked left bow!' },
  { id: 'dcl_treasure', label: 'Disney Treasure', type: 'resort', x: 1650, y: 615, r: 9, rot: 12, col: '#fde68a', clue: 'Hidden among the adventurous golden scrollwork near the starboard bow!' },
  { id: 'dcl_destiny', label: 'Disney Destiny', type: 'resort', x: 315, y: 625, r: 9, rot: -14, col: '#fde68a', clue: 'Check the gleaming heroic golden filigree along the left bow!' },
  { id: 'dcl_adventure', label: 'Disney Adventure', type: 'resort', x: 242, y: 684, r: 9, rot: 8, col: '#fde68a', clue: 'Spot it tucked inside the golden stern filigree overlooking Marina Bay!' }
];

export function getHiddenMickeyInfo(sceneId) {
  return HIDDEN_MICKEYS.find((m) => m.id === sceneId) || null;
}

export function buildHiddenMickeySVG(sceneId) {
  const m = getHiddenMickeyInfo(sceneId);
  if (!m) return '';
  const found = isMickeyFound(sceneId);
  const r = m.r || 9;
  const er = r * 0.62;
  const ex = r * 0.86;
  const ey = -r * 0.84;
  const fill = found ? '#F5C542' : m.col;
  const op = found ? '0.92' : '0.32';
  const stroke = found ? 'stroke="#fffbeb" stroke-width="1.4"' : '';

  return `
    <g
      class="hidden-mickey-spot"
      data-hidden-mickey="${m.id}"
      transform="translate(${m.x}, ${m.y}) rotate(${m.rot || 0})"
      style="pointer-events:auto;cursor:pointer;"
    >
      <circle cx="0" cy="-4" r="34" fill="transparent" />
      <g opacity="${op}" fill="${fill}" ${stroke}>
        <circle cx="0" cy="0" r="${r}" />
        <circle cx="${-ex}" cy="${ey}" r="${er}" />
        <circle cx="${ex}" cy="${ey}" r="${er}" />
      </g>
    </g>
  `;
}
