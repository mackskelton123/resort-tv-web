/**
 * Complete Disney "Home Resort" Experience Catalog (10 Iconic Resorts + Classic Option)
 * Each resort powers the personalized header banner, custom insider ticker tip,
 * dedicated Home Resort tab label, HD twilight artwork, animated 3D transport graphics,
 * live regional weather (Orlando / Anaheim), resort highlights, and custom Lyria 4 soundtrack.
 * NOTE: Port Orleans – Riverside ('por') keeps its original ./port-orleans.mp3 & riverside.jpg untouched!
 */
export const HOME_RESORTS = [
  {
    id: 'por',
    name: 'Port Orleans – Riverside',
    shortTab: 'RIVERSIDE',
    eyebrow: "Disney's Port Orleans Resort",
    badge: '🎺 Riverside Mill & Magnolia Bend',
    greeting: 'WELCOME HOME • PORT ORLEANS – RIVERSIDE',
    tip: 'Riverside Insider: Hop the Sassagoula River Cruise at twilight for a breezy, lantern-lit ride straight to Disney Springs.',
    region: 'orl',
    bgColor: '#191432',
    image: './assets/scenes/riverside.jpg',
    audioUrl: null, // Uses ./port-orleans.mp3 -> IndexedDB -> Bayou Synth (untouched!)
    audioTitle: 'Port Orleans Bayou Soundtrack',
    sceneType: 'por',
    highlights: [
      { icon: '🚢', label: 'Sassagoula River Cruise', hours: '10:00 AM – 11:00 PM' },
      { icon: '🏊', label: "Ol' Man Island Pool", hours: '10:00 AM – 10:00 PM' },
      { icon: '🍽️', label: 'Riverside Mill Food Court', hours: '7:00 AM – 11:00 PM' },
      { icon: '🎹', label: 'Yehaa Bob @ River Roost', hours: 'Wed–Sat • 8:30 PM' }
    ]
  },
  {
    id: 'pofq',
    name: 'Port Orleans – French Quarter',
    shortTab: 'FRENCH QTR',
    eyebrow: "Disney's Port Orleans Resort",
    badge: '🎷 Bourbon Street & Sassagoula',
    greeting: 'WELCOME HOME • PORT ORLEANS – FRENCH QUARTER',
    tip: 'French Quarter Insider: Warm Mickey-shaped beignets from Scat Cat’s Club Café are a morning must-do!',
    region: 'orl',
    bgColor: '#1c1230',
    image: './assets/scenes/resorts/pofq.jpg?v=20261228v22',
    audioUrl: './assets/audio/resorts/pofq.mp3?v=20261228v22',
    audioTitle: 'French Quarter Twilight Jazz',
    sceneType: 'pofq',
    highlights: [
      { icon: '🥐', label: "Scat Cat's Club – Café (Beignets)", hours: '7:00 AM – 11:00 PM' },
      { icon: '🎷', label: "Scat Cat's Club – Live Jazz", hours: 'Fri–Sun • 7:30 PM' },
      { icon: '🐉', label: 'Doubloon Lagoon Pool', hours: '10:00 AM – 10:00 PM' },
      { icon: '🚢', label: 'Sassagoula River Cruise', hours: '10:00 AM – 11:00 PM' }
    ]
  },
  {
    id: 'poly',
    name: 'Polynesian Village Resort',
    shortTab: 'POLYNESIAN',
    eyebrow: "Disney's Polynesian Village Resort",
    badge: '🌺 Seven Seas Lagoon & Tiki Torches',
    greeting: 'ALOHA • POLYNESIAN VILLAGE RESORT',
    tip: 'Polynesian Insider: Watch Happily Ever After right from the Seven Seas Lagoon beach with synchronized soundtrack audio.',
    region: 'orl',
    bgColor: '#121833',
    image: './assets/scenes/resorts/poly.jpg?v=20261228v22',
    audioUrl: './assets/audio/resorts/poly.mp3?v=20261228v22',
    audioTitle: 'Seven Seas Tropical Slack-Key',
    sceneType: 'poly',
    highlights: [
      { icon: '🍍', label: 'Pineapple Lanai (DOLE Whip)', hours: '10:00 AM – 10:00 PM' },
      { icon: '🍹', label: "Trader Sam's Grog Grotto", hours: '3:00 PM – 12:00 AM' },
      { icon: '🌋', label: 'Lava Pool & Fireworks Beach', hours: '10:00 AM – 11:00 PM' },
      { icon: '🚝', label: 'Resort Monorail & Water Launch', hours: '30m Early – 1hr Close' }
    ]
  },
  {
    id: 'gf',
    name: 'Grand Floridian Resort & Spa',
    shortTab: 'FLORIDIAN',
    eyebrow: "Disney's Grand Floridian Resort & Spa",
    badge: '👑 Seven Seas Lagoon & Grand Lobby',
    greeting: 'WELCOME HOME • GRAND FLORIDIAN RESORT',
    tip: 'Grand Floridian Insider: Stroll the scenic walkway from your resort straight to Magic Kingdom in just 12 minutes.',
    region: 'orl',
    bgColor: '#141736',
    image: './assets/scenes/resorts/gf.jpg?v=20261228v22',
    audioUrl: './assets/audio/resorts/gf.mp3?v=20261228v22',
    audioTitle: 'Grand Lobby Parlor Waltz',
    sceneType: 'gf',
    highlights: [
      { icon: '🎹', label: 'Grand Lobby Live Pianist', hours: '3:00 PM – 9:30 PM' },
      { icon: '🌹', label: 'Enchanted Rose Lounge', hours: '3:30 PM – 11:00 PM' },
      { icon: '🚶', label: 'Walkway to Magic Kingdom', hours: '12-Min Scenic Stroll' },
      { icon: '🚤', label: 'Seven Seas Lagoon Launch', hours: '8:00 AM – 11:00 PM' }
    ]
  },
  {
    id: 'contemp',
    name: 'Contemporary Resort',
    shortTab: 'CONTEMPORARY',
    eyebrow: "Disney's Contemporary Resort",
    badge: '🚝 Grand Canyon Concourse & Bay Lake',
    greeting: 'WELCOME HOME • CONTEMPORARY RESORT',
    tip: 'Contemporary Insider: Grab a coffee at Contemporary Grounds and watch the Mark VI Monorails glide right through the Grand Canyon Concourse.',
    region: 'orl',
    bgColor: '#0c1836',
    image: './assets/scenes/resorts/contemp.jpg?v=20261228v22',
    audioUrl: './assets/audio/resorts/contemp.mp3?v=20261228v22',
    audioTitle: 'Grand Canyon Concourse Lounge',
    sceneType: 'contemp',
    highlights: [
      { icon: '🚝', label: 'Monorail Station (4th Floor)', hours: '30m Early – 1hr Close' },
      { icon: '🎆', label: 'California Grill Fireworks Deck', hours: '5:00 PM – 10:00 PM' },
      { icon: '🚶', label: 'Magic Kingdom Walkway', hours: '8-Min Direct Walk' },
      { icon: '🍽️', label: 'Steakhouse 71 & Lounge', hours: '7:30 AM – 10:30 PM' }
    ]
  },
  {
    id: 'wl',
    name: 'Wilderness Lodge',
    shortTab: 'WILDERNESS',
    eyebrow: "Disney's Wilderness Lodge",
    badge: '🌲 Copper Creek & Bay Lake Pines',
    greeting: 'WELCOME HOME • WILDERNESS LODGE',
    tip: 'Wilderness Lodge Insider: Catch the Red Flag launch across Bay Lake for the coziest morning arrival at Magic Kingdom.',
    region: 'orl',
    bgColor: '#13192c',
    image: './assets/scenes/resorts/wl.jpg?v=20261228v22',
    audioUrl: './assets/audio/resorts/wl.mp3?v=20261228v22',
    audioTitle: 'Copper Creek Hearthside Strings',
    sceneType: 'wl',
    highlights: [
      { icon: '⛲', label: 'Fire Rock Geyser Eruption', hours: 'Hourly • 7:00 AM – 10:00 PM' },
      { icon: '🚤', label: 'Red Flag Launch to Magic Kingdom', hours: '8:00 AM – 11:00 PM' },
      { icon: '🍔', label: 'Geyser Point Bar & Grill', hours: '11:00 AM – 11:00 PM' },
      { icon: '🔥', label: 'Lobby Hearth & Story Book Dining', hours: '4:00 PM – 9:30 PM' }
    ]
  },
  {
    id: 'akl',
    name: 'Animal Kingdom Lodge',
    shortTab: 'AK LODGE',
    eyebrow: "Disney's Animal Kingdom Lodge",
    badge: '🦒 Jambo House & Arusha Savanna',
    greeting: 'JAMBO • ANIMAL KINGDOM LODGE',
    tip: 'AKL Insider: Pick up Zebra Domes from The Mara and step out to the Arusha Rock overlook at dusk.',
    region: 'orl',
    bgColor: '#1f1522',
    image: './assets/scenes/resorts/akl.jpg?v=20261228v22',
    audioUrl: './assets/audio/resorts/akl.mp3?v=20261228v22',
    audioTitle: 'Arusha Savanna Twilight Marimba',
    sceneType: 'akl',
    highlights: [
      { icon: '🦒', label: 'Arusha Rock Savanna Overlook', hours: 'Open 24 Hours (Night Vision)' },
      { icon: '🫓', label: 'Sanaa Indian-Style Bread Service', hours: '11:30 AM – 9:30 PM' },
      { icon: '🦓', label: 'The Mara (Fresh Zebra Domes)', hours: '6:30 AM – 11:30 PM' },
      { icon: '🔥', label: 'Savanna Fire Pit & Storytelling', hours: 'Nightly at Dusk' }
    ]
  },
  {
    id: 'bw',
    name: 'BoardWalk Inn',
    shortTab: 'BOARDWALK',
    eyebrow: "Disney's BoardWalk Inn",
    badge: '🎡 Crescent Lake & Seaside Lights',
    greeting: 'WELCOME HOME • BOARDWALK INN',
    tip: 'BoardWalk Insider: Enter EPCOT through the International Gateway in 5 minutes—just steps from France & the Skyliner!',
    region: 'orl',
    bgColor: '#131838',
    image: './assets/scenes/resorts/bw.jpg?v=20261228v22',
    audioUrl: './assets/audio/resorts/bw.mp3?v=20261228v22',
    audioTitle: 'Crescent Lake Boardwalk Jazz',
    sceneType: 'bw',
    highlights: [
      { icon: '🌐', label: 'Walk to EPCOT Intl. Gateway', hours: '5-Min Lakeside Walk' },
      { icon: '🚢', label: 'Crescent Lake Friendship Boats', hours: 'EPCOT & Hollywood Studios' },
      { icon: '🎩', label: 'AbracadaBar & Cake Bake Shop', hours: '4:00 PM – 12:00 AM' },
      { icon: '✨', label: 'BoardWalk Nightly Entertainers', hours: 'Nightly • 6:30 PM – 10:00 PM' }
    ]
  },
  {
    id: 'riv',
    name: "Disney's Riviera Resort",
    shortTab: 'RIVIERA',
    eyebrow: "Disney's Riviera Resort",
    badge: '🚡 Barefoot Bay & Skyliner Promenade',
    greeting: 'BONJOUR • DISNEY’S RIVIERA RESORT',
    tip: 'Riviera Insider: Start your morning with a honey-almond latte at Le Petit Café before gliding to EPCOT on the Skyliner.',
    region: 'orl',
    bgColor: '#141736',
    image: './assets/scenes/resorts/riv.jpg?v=20261228v22',
    audioUrl: './assets/audio/resorts/riv.mp3?v=20261228v22',
    audioTitle: 'Mediterranean Riviera Terrace',
    sceneType: 'riv',
    highlights: [
      { icon: '🚡', label: 'Disney Skyliner Resort Station', hours: '1hr Early – 1hr Close' },
      { icon: '☕', label: 'Le Petit Café (Pastries & Espresso)', hours: '7:00 AM – 10:00 PM' },
      { icon: '🍽️', label: "Topolino's Terrace – Rooftop", hours: '7:30 AM – 9:30 PM' },
      { icon: '🎆', label: 'EPCOT Fireworks Terrace View', hours: 'Nightly at 9:00 PM' }
    ]
  },
  {
    id: 'dlh',
    name: 'Disneyland Hotel',
    shortTab: 'DL HOTEL',
    eyebrow: 'Disneyland Resort • Anaheim, CA',
    badge: '🌴 Adventure Tower & Monorail Pools',
    greeting: 'WELCOME HOME • DISNEYLAND HOTEL',
    tip: 'Disneyland Hotel Insider: Board the Disneyland Monorail right in Downtown Disney for a classic glide straight into Tomorrowland.',
    region: 'ana',
    bgColor: '#0e1938',
    image: './assets/scenes/resorts/dlh.jpg?v=20261228v22',
    audioUrl: './assets/audio/resorts/dlh.mp3?v=20261228v22',
    audioTitle: 'Anaheim Mid-Century Twilight Lounge',
    sceneType: 'dlh',
    highlights: [
      { icon: '🚝', label: 'Disneyland Monorail (Downtown)', hours: 'Direct into Tomorrowland' },
      { icon: '🍹', label: "Trader Sam's Enchanted Tiki Bar", hours: '11:30 AM – 12:30 AM' },
      { icon: '🏊', label: 'Monorail Waterslides & Pool', hours: '9:00 AM – 10:00 PM' },
      { icon: '🍽️', label: "Goofy's Kitchen & Palm Breeze", hours: '7:00 AM – 10:00 PM' }
    ]
  },
  {
    id: 'none',
    name: 'Classic Welcome (No Resort)',
    shortTab: 'RIVERSIDE',
    eyebrow: "Disney's Port Orleans Resort",
    badge: '🎺 Riverside Mill & Magnolia Bend',
    greeting: 'WELCOME',
    tip: '',
    region: 'orl',
    bgColor: '#191432',
    image: './assets/scenes/riverside.jpg',
    audioUrl: null,
    audioTitle: 'Port Orleans Bayou Soundtrack',
    sceneType: 'por',
    highlights: []
  }
];

export function getHomeResort(id = 'por') {
  return HOME_RESORTS.find((r) => r.id === id) || HOME_RESORTS[0];
}

/** Returns the full resort profile to display on the Home Resort tab (falls back to Port Orleans – Riverside when 'none') */
export function getEffectiveHomeResort(id = 'por') {
  if (!id || id === 'none') return HOME_RESORTS[0];
  return HOME_RESORTS.find((r) => r.id === id) || HOME_RESORTS[0];
}
