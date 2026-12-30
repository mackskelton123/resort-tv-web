/**
 * Florida & California Rainy Day Magic — 100% Indoor / Covered Ride Matcher & Cozy Lounges
 */
export const INDOOR_RIDE_KEYWORDS = {
  mk: [
    'pirates', 'haunted mansion', 'space mountain', 'peter pan', 'small world',
    'buzz lightyear', 'monsters', 'philharmagic', 'carousel of progress',
    'little mermaid', 'pooh', 'tiki room', 'country bear', 'hall of presidents', 'tron'
  ],
  epcot: [
    'guardians', 'spaceship earth', 'soarin', 'remy', 'frozen', 'living with the land',
    'nemo', 'figment', 'mission: space', 'gran fiesta', 'beauty and the beast', 'awesome planet'
  ],
  hs: [
    'rise of the resistance', 'runaway railway', 'smugglers run', 'toy story mania',
    'tower of terror', 'rock', 'star tours', 'muppet', 'frozen sing-along', 'vacation fun'
  ],
  ak: [
    'flight of passage', 'na\'vi river', 'dinosaur', 'festival of the lion king',
    'finding nemo', 'tough to be a bug', 'zootopia', 'conservation station'
  ],
  dl: [
    'pirates', 'haunted mansion', 'indiana jones', 'space mountain', 'rise of the resistance',
    'smugglers run', 'runaway railway', 'peter pan', 'small world', 'roger rabbit',
    'buzz lightyear', 'star tours', 'snow white', 'pinocchio', 'mr. toad', 'winnie the pooh', 'tiki'
  ],
  dca: [
    'monsters', 'web slingers', 'mission: breakout', 'soarin', 'little mermaid',
    'midway mania', 'philharmagic', 'animation academy', 'turtle talk'
  ]
};

export const RAINY_DAY_LOUNGES = {
  mk: 'Cozy Shelter Pick: Duck into Columbia Harbour House upstairs, Gaston’s Tavern, or hop the Monorail to Tambu Lounge / Enchanted Rose!',
  epcot: 'Cozy Shelter Pick: Step inside the twilight Mexico Pavilion (La Cava del Tequila), The Land Pavilion, or Les Halles Bakery in France!',
  hs: 'Cozy Shelter Pick: Wait out the rain inside Oga’s Cantina, BaseLine Tap House, or catch the Frozen Sing-Along Celebration!',
  ak: 'Cozy Shelter Pick: Grab a covered sofa on Nomad Lounge’s veranda or enjoy warm grain bowls inside Satu’li Canteen in Pandora!',
  dl: 'Cozy Shelter Pick: Step inside Oga’s Cantina, Golden Horseshoe, or the Enchanted Tiki Room with a DOLE Whip!',
  dca: 'Cozy Shelter Pick: Duck into Animation Academy to learn to draw a Disney character, or grab a booth at Carthay Circle Lounge!'
};

export function isIndoorRide(parkKey, rideName) {
  const keys = INDOOR_RIDE_KEYWORDS[parkKey] || [];
  const lower = String(rideName || '').toLowerCase();
  return keys.some((k) => lower.includes(k));
}
