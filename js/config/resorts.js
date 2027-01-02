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
    image: './assets/scenes/riverside.jpg?v=20261228v39',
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
    image: './assets/scenes/resorts/pofq.jpg?v=20261228v39',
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
    image: './assets/scenes/resorts/poly.jpg?v=20261228v39',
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
    image: './assets/scenes/resorts/wl.jpg?v=20261228v39',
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
    image: './assets/scenes/resorts/akl.jpg?v=20261228v39',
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
    image: './assets/scenes/resorts/bw.jpg?v=20261228v38',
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
    image: './assets/scenes/resorts/riv.jpg?v=20261228v39',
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
    image: './assets/scenes/resorts/dlh.jpg?v=20261228v38',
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
  // =========================================================================
  // WAVE 1 EXPANSION (RESORTS 11–17 OF 31)
  // =========================================================================
  {
    id: 'yc',
    name: "Disney's Yacht Club Resort",
    shortTab: 'YACHT CLUB',
    eyebrow: "Disney's Yacht Club Resort",
    badge: '⚓ Crescent Lake Lighthouse & Stormalong Bay',
    greeting: 'WELCOME ABOARD • YACHT CLUB RESORT',
    tip: 'Yacht Club Insider: Stroll right past the red-and-white lighthouse to EPCOT’s International Gateway in 5 minutes—or grab a booth at Yachtsman Steakhouse!',
    region: 'orl',
    bgColor: '#0e1936',
    image: './assets/scenes/resorts/yc.jpg?v=20261228v32',
    audioUrl: './assets/audio/resorts/yc.mp3?v=20261228v32',
    audioTitle: 'Crescent Harbor Twilight Strings',
    sceneType: 'yc',
    highlights: [
      { icon: '⚓', label: 'Stormalong Bay Sand-Bottom Pool', hours: '10:00 AM – 10:00 PM' },
      { icon: '🥩', label: 'Yachtsman Steakhouse & Crew’s Cup', hours: '4:00 PM – 10:00 PM' },
      { icon: '🚢', label: 'Friendship Boats (EPCOT & HS)', hours: '30m Early – 1hr Close' },
      { icon: '🍸', label: 'Ale & Compass Lounge', hours: '12:00 PM – 11:00 PM' }
    ]
  },
  {
    id: 'bc',
    name: "Disney's Beach Club Resort",
    shortTab: 'BEACH CLUB',
    eyebrow: "Disney's Beach Club Resort",
    badge: '🏖️ Cape May Verandas & Stormalong Bay',
    greeting: 'WELCOME HOME • BEACH CLUB RESORT',
    tip: 'Beach Club Insider: Order the legendary Kitchen Sink sundae at Beaches & Cream Soda Shop—or walk straight into EPCOT’s France Pavilion in 4 minutes!',
    region: 'orl',
    bgColor: '#121d3a',
    image: './assets/scenes/resorts/bc.jpg?v=20261228v32',
    audioUrl: './assets/audio/resorts/bc.mp3?v=20261228v32',
    audioTitle: 'Cape May Breezy Seaside Acoustic',
    sceneType: 'bc',
    highlights: [
      { icon: '🍨', label: 'Beaches & Cream Soda Shop', hours: '11:00 AM – 11:00 PM' },
      { icon: '🏖️', label: 'Stormalong Bay Lazy River', hours: '10:00 AM – 10:00 PM' },
      { icon: '🦀', label: 'Cape May Cafe (Minnie’s & Clambake)', hours: '7:30 AM – 9:00 PM' },
      { icon: '🌐', label: 'Walk to EPCOT Intl. Gateway', hours: '4-Min Lakeside Walk' }
    ]
  },
  {
    id: 'cbr',
    name: "Disney's Caribbean Beach Resort",
    shortTab: 'CARIBBEAN',
    eyebrow: "Disney's Caribbean Beach Resort",
    badge: '🏝️ Barefoot Bay & Skyliner Hub',
    greeting: 'ISLAND WELCOME • CARIBBEAN BEACH',
    tip: 'Caribbean Beach Insider: You’re right at the central Disney Skyliner Hub—enjoy direct non-stop gondola flights to both EPCOT and Hollywood Studios!',
    region: 'orl',
    bgColor: '#0f1c38',
    image: './assets/scenes/resorts/cbr.jpg?v=20261228v38',
    audioUrl: './assets/audio/resorts/cbr.mp3?v=20261228v32',
    audioTitle: 'Barefoot Bay Sunset Steel Pan',
    sceneType: 'cbr',
    highlights: [
      { icon: '🚡', label: 'Disney Skyliner Central Hub', hours: 'Direct to EPCOT & HS' },
      { icon: '🍹', label: 'Banana Cabana Poolside Lounge', hours: '11:00 AM – 11:00 PM' },
      { icon: '🏰', label: 'Fuentes del Morro Fortress Pool', hours: '10:00 AM – 10:00 PM' },
      { icon: '🍽️', label: "Sebastian's Bistro (Family Feast)", hours: '5:00 PM – 9:30 PM' }
    ]
  },
  {
    id: 'csr',
    name: "Disney's Coronado Springs Resort",
    shortTab: 'CORONADO',
    eyebrow: "Disney's Coronado Springs Resort",
    badge: '🌅 Gran Destino Tower & Lago Dorado',
    greeting: 'BIENVENIDOS • CORONADO SPRINGS',
    tip: 'Coronado Insider: Grab sunset sangria and warm guac at Three Bridges Bar & Grill right in the middle of Lago Dorado, or head up to Dahlia Lounge!',
    region: 'orl',
    bgColor: '#1a1430',
    image: './assets/scenes/resorts/csr.jpg?v=20261228v38',
    audioUrl: './assets/audio/resorts/csr.mp3?v=20261228v32',
    audioTitle: 'Lago Dorado Spanish Twilight Guitar',
    sceneType: 'csr',
    highlights: [
      { icon: '🍸', label: 'Dahlia Lounge (Rooftop Views)', hours: '5:00 PM – 12:00 AM' },
      { icon: '🌉', label: 'Three Bridges Bar & Grill', hours: '4:30 PM – 12:00 AM' },
      { icon: '🍽️', label: 'Toledo – Tapas, Steak & Seafood', hours: '5:00 PM – 10:00 PM' },
      { icon: '🏊', label: 'The Dig Site Mayan Pyramid Pool', hours: '10:00 AM – 10:00 PM' }
    ]
  },
  {
    id: 'okw',
    name: "Disney's Old Key West Resort",
    shortTab: 'OLD KEY WEST',
    eyebrow: "Disney's Old Key West Resort",
    badge: '🌴 Conch Flats & Sassagoula Waterway',
    greeting: 'WELCOME HOME • OLD KEY WEST',
    tip: 'Old Key West Insider: Order the legendary Conch Fritters & Banana Bread Pudding at Olivia’s Cafe, then catch the Sassagoula boat to Disney Springs!',
    region: 'orl',
    bgColor: '#101d35',
    image: './assets/scenes/resorts/okw.jpg?v=20261228v32',
    audioUrl: './assets/audio/resorts/okw.mp3?v=20261228v32',
    audioTitle: 'Conch Flats Porch Guitar & Steel Drum',
    sceneType: 'okw',
    highlights: [
      { icon: '🍽️', label: "Olivia's Cafe (Home-Style Brunch)", hours: '7:30 AM – 9:30 PM' },
      { icon: '🚢', label: 'Sassagoula Boat to Disney Springs', hours: '10:00 AM – 11:00 PM' },
      { icon: '🍹', label: 'Gurgling Suitcase Libations', hours: '11:30 AM – 11:00 PM' },
      { icon: '🏊', label: 'Sandcastle Pool & Lighthouse Sauna', hours: '10:00 AM – 10:00 PM' }
    ]
  },
  {
    id: 'ssr',
    name: "Disney's Saratoga Springs Resort",
    shortTab: 'SARATOGA',
    eyebrow: "Disney's Saratoga Springs Resort & Spa",
    badge: '🐎 Lake Buena Vista & Disney Springs',
    greeting: 'WELCOME HOME • SARATOGA SPRINGS',
    tip: 'Saratoga Springs Insider: Take the scenic lantern-lit lakeside walkway or water taxi straight across the water into Disney Springs for dinner!',
    region: 'orl',
    bgColor: '#131a34',
    image: './assets/scenes/resorts/ssr.jpg?v=20261228v32',
    audioUrl: './assets/audio/resorts/ssr.mp3?v=20261228v32',
    audioTitle: 'Saratoga Veranda Twilight Violin',
    sceneType: 'ssr',
    highlights: [
      { icon: '🚶', label: 'Walkway & Boat to Disney Springs', hours: '10-Min Lakeside Stroll' },
      { icon: '⛳', label: 'Lake Buena Vista Golf Course', hours: '7:00 AM – Sunset' },
      { icon: '🍽️', label: 'The Turf Club Bar & Grill', hours: '5:00 PM – 9:30 PM' },
      { icon: '🏊', label: 'High Rock Spring & Paddock Pools', hours: '10:00 AM – 10:00 PM' }
    ]
  },
  {
    id: 'gch',
    name: "Disney's Grand Californian Hotel",
    shortTab: 'GRAND CAL',
    eyebrow: 'Disneyland Resort • Anaheim, CA',
    badge: '🌲 Craftsman Great Hall & DCA Entrance',
    greeting: 'WELCOME HOME • GRAND CALIFORNIAN',
    tip: 'Grand Californian Insider: Use the hotel’s private direct entrance straight into Disney California Adventure right by Grizzly Peak!',
    region: 'ana',
    bgColor: '#171324',
    image: './assets/scenes/resorts/gch.jpg?v=20261228v32',
    audioUrl: './assets/audio/resorts/gch.mp3?v=20261228v32',
    audioTitle: 'Redwood Great Hall Hearth Piano',
    sceneType: 'gch',
    highlights: [
      { icon: '🚪', label: 'Private Entrance to CA Adventure', hours: 'Resort Guests Direct Gate' },
      { icon: '🔥', label: 'Great Hall Fireplace & Live Piano', hours: 'Afternoons & Evenings' },
      { icon: '🍸', label: 'Hearthstone Lounge & Napa Rose', hours: '11:30 AM – 11:30 PM' },
      { icon: '🏊', label: 'Redwood Slide & Fountain Pools', hours: '9:00 AM – 10:00 PM' }
    ]
  },
  {
    id: 'pop',
    name: "Disney's Pop Century Resort",
    shortTab: 'POP CENTURY',
    eyebrow: "Disney's Pop Century Resort",
    badge: '🛼 Hourglass Lake & Skyliner',
    greeting: 'WELCOME HOME • POP CENTURY',
    tip: 'Pop Century Insider: Stroll across Generation Gap Bridge over Hourglass Lake to hop straight onto the Disney Skyliner for EPCOT & Hollywood Studios!',
    region: 'orl',
    bgColor: '#131638',
    image: './assets/scenes/resorts/pop.jpg?v=20261228v39',
    audioUrl: './assets/audio/resorts/pop.mp3?v=20261228v33',
    audioTitle: 'Hourglass Lake Retro Lounge Groove',
    sceneType: 'pop',
    highlights: [
      { icon: '🚡', label: 'Disney Skyliner Station', hours: 'Hourglass Lake Bridge' },
      { icon: '🍔', label: 'Everything POP Shopping & Dining', hours: '7:00 AM – 11:00 PM' },
      { icon: '🏊', label: 'Hippy Dippy, Bowling & Computer Pools', hours: '10:00 AM – 10:00 PM' },
      { icon: '🍹', label: 'Petals Pool Bar (Lakeside)', hours: '11:00 AM – 11:00 PM' }
    ]
  },
  {
    id: 'aoa',
    name: "Disney's Art of Animation Resort",
    shortTab: 'ART OF ANIM.',
    eyebrow: "Disney's Art of Animation Resort",
    badge: '🎨 Big Blue Pool & Skyliner',
    greeting: 'WELCOME HOME • ART OF ANIMATION',
    tip: 'Art of Animation Insider: Dive beneath the surface of the Big Blue Pool—underwater speakers play music right inside Disney’s largest resort pool!',
    region: 'orl',
    bgColor: '#10193b',
    image: './assets/scenes/resorts/aoa.jpg?v=20261228v38',
    audioUrl: './assets/audio/resorts/aoa.mp3?v=20261228v33',
    audioTitle: 'Storybook Courtyards Twilight Score',
    sceneType: 'aoa',
    highlights: [
      { icon: '🚡', label: 'Disney Skyliner Station', hours: 'Hourglass Lake Bridge' },
      { icon: '🐠', label: 'The Big Blue Pool (Underwater Audio)', hours: '10:00 AM – 10:00 PM' },
      { icon: '🍽️', label: 'Landscape of Flavors Food Court', hours: '7:00 AM – 11:00 PM' },
      { icon: '🚗', label: 'Cozy Cone & Flippin’ Fins Courtyards', hours: 'Open 24 Hours' }
    ]
  },
  {
    id: 'fw',
    name: "Disney's Fort Wilderness Resort",
    shortTab: 'FORT WILDERNESS',
    eyebrow: "The Campsites & Cabins at Fort Wilderness",
    badge: '🏕️ Bay Lake Pines & Campfire',
    greeting: 'HOWDY NEIGHBOR • FORT WILDERNESS',
    tip: 'Fort Wilderness Insider: Catch the scenic Bay Lake boat straight to Magic Kingdom, and watch the Electrical Water Pageant right from Clementine’s Beach!',
    region: 'orl',
    bgColor: '#12182b',
    image: './assets/scenes/resorts/fw.jpg?v=20261228v39',
    audioUrl: './assets/audio/resorts/fw.mp3?v=20261228v33',
    audioTitle: 'Bay Lake Pine Campfire Acoustic',
    sceneType: 'fw',
    highlights: [
      { icon: '🍗', label: 'Hoop-Dee-Doo Musical Revue', hours: '4:00, 6:15 & 8:30 PM' },
      { icon: '🚤', label: 'Bay Lake Water Launch to MK', hours: '30m Early – 1hr Close' },
      { icon: '🔥', label: 'Chip ’n’ Dale’s Campfire Sing-A-Long', hours: 'Nightly at Dusk' },
      { icon: '🐎', label: 'Tri-Circle-D Ranch & Trail’s End', hours: '10:00 AM – 10:00 PM' }
    ]
  },
  {
    id: 'asm',
    name: "Disney's All-Star Movies Resort",
    shortTab: 'ALL-STAR MOVIES',
    eyebrow: "Disney's All-Star Movies Resort",
    badge: '🎬 Fantasia Pool & Silver Screen',
    greeting: 'LIGHTS, CAMERA • ALL-STAR MOVIES',
    tip: 'All-Star Movies Insider: Grab a fresh Mickey-shaped waffle at World Premiere Food Court before catching early-entry buses to all 4 WDW theme parks!',
    region: 'orl',
    bgColor: '#181433',
    image: './assets/scenes/resorts/asm.jpg?v=20261228v39',
    audioUrl: './assets/audio/resorts/asm.mp3?v=20261228v33',
    audioTitle: 'Silver Screen Twilight Fanfare',
    sceneType: 'asm',
    highlights: [
      { icon: '🧙', label: 'Fantasia Pool (Sorcerer Mickey)', hours: '10:00 AM – 10:00 PM' },
      { icon: '🍿', label: 'World Premiere Food Court', hours: '7:00 AM – 11:00 PM' },
      { icon: '🎥', label: 'Movies Under the Stars Reel Plaza', hours: 'Nightly at 8:00 PM' },
      { icon: '🍹', label: 'Silver Screen Spirits Pool Bar', hours: '11:00 AM – 11:00 PM' }
    ]
  },
  {
    id: 'asmu',
    name: "Disney's All-Star Music Resort",
    shortTab: 'ALL-STAR MUSIC',
    eyebrow: "Disney's All-Star Music Resort",
    badge: '🎸 Calypso Pool & Melody Hall',
    greeting: 'STRIKE UP THE BAND • ALL-STAR MUSIC',
    tip: 'All-Star Music Insider: Stroll from Jazz Inn to Broadway Hotel at twilight—every courtyard glows with giant illuminated musical sculptures!',
    region: 'orl',
    bgColor: '#161436',
    image: './assets/scenes/resorts/asmu.jpg?v=20261228v39',
    audioUrl: './assets/audio/resorts/asmu.mp3?v=20261228v33',
    audioTitle: 'Melody Hall Jazz Swing Twilight',
    sceneType: 'asmu',
    highlights: [
      { icon: '🎸', label: 'Calypso Guitar-Shaped Pool', hours: '10:00 AM – 10:00 PM' },
      { icon: '🍽️', label: 'Intermission Food Court', hours: '7:00 AM – 11:00 PM' },
      { icon: '🎺', label: 'Singing Spirits Pool Bar', hours: '11:00 AM – 11:00 PM' },
      { icon: '🎹', label: 'Piano Pool & Jazz Courtyard', hours: '10:00 AM – 10:00 PM' }
    ]
  },
  {
    id: 'assp',
    name: "Disney's All-Star Sports Resort",
    shortTab: 'ALL-STAR SPORTS',
    eyebrow: "Disney's All-Star Sports Resort",
    badge: '🏄 Surfboard Bay & Stadium Hall',
    greeting: 'GAME ON • ALL-STAR SPORTS',
    tip: 'All-Star Sports Insider: All-Star Sports is always the FIRST bus pick-up and FIRST drop-off whenever the All-Star resorts share a park bus!',
    region: 'orl',
    bgColor: '#111a38',
    image: './assets/scenes/resorts/assp.jpg?v=20261228v38',
    audioUrl: './assets/audio/resorts/assp.mp3?v=20261228v33',
    audioTitle: 'Surfboard Bay Breezy Twilight',
    sceneType: 'assp',
    highlights: [
      { icon: '🏄', label: 'Surfboard Bay Giant Fin Pool', hours: '10:00 AM – 10:00 PM' },
      { icon: '🍔', label: 'End Zone Food Court', hours: '7:00 AM – 11:00 PM' },
      { icon: '⚾', label: 'Grand Slam Pool & Ballpark', hours: '10:00 AM – 10:00 PM' },
      { icon: '🍹', label: 'Grandstand Spirits Pool Bar', hours: '11:00 AM – 11:00 PM' }
    ]
  },
  {
    id: 'pph',
    name: 'Pixar Place Hotel',
    shortTab: 'PIXAR PLACE',
    eyebrow: 'Disneyland Resort • Anaheim, CA',
    badge: '⭐ Rooftop Fire Pits & DCA Walk',
    greeting: 'WELCOME HOME • PIXAR PLACE',
    tip: 'Pixar Place Insider: Head up to the 3rd-floor rooftop pool deck at night to watch Disneyland fireworks with synced music beside glowing Pixar fire pits!',
    region: 'ana',
    bgColor: '#141736',
    image: './assets/scenes/resorts/pph.jpg?v=20261228v38',
    audioUrl: './assets/audio/resorts/pph.mp3?v=20261228v33',
    audioTitle: 'Anaheim Creative Studio Jazz',
    sceneType: 'pph',
    highlights: [
      { icon: '🚪', label: 'Dedicated Walkway to CA Adventure', hours: 'Resort Guests Entrance' },
      { icon: '🔥', label: 'Rooftop Pool & Fireworks Viewing', hours: '8:00 AM – 10:00 PM' },
      { icon: '🍽️', label: 'Great Maple Modern Eatery', hours: '7:00 AM – 10:00 PM' },
      { icon: '☕', label: 'Sketch Pad Café & Small Bytes', hours: '6:30 AM – 10:00 PM' }
    ]
  },
  {
    id: 'swan',
    name: 'Walt Disney World Swan Hotel',
    shortTab: 'SWAN HOTEL',
    eyebrow: 'Walt Disney World Swan Resort',
    badge: '🦢 Crescent Lake & EPCOT Walk',
    greeting: 'WELCOME • WDW SWAN HOTEL',
    tip: 'Swan Hotel Insider: Enjoy Deluxe-tier Extended Evening Theme Park Hours plus an easy lakeside walk or Friendship Boat straight to EPCOT and Hollywood Studios!',
    region: 'orl',
    bgColor: '#131b38',
    image: './assets/scenes/resorts/swan.jpg?v=20261228v33',
    audioUrl: './assets/audio/resorts/swan.mp3?v=20261228v33',
    audioTitle: 'Crescent Lake Swan Twilight Lounge',
    sceneType: 'swan',
    highlights: [
      { icon: '🍝', label: 'Il Mulino New York Trattoria', hours: '5:00 PM – 10:30 PM' },
      { icon: '🍣', label: 'Kimonos Sushi & Karaoke Lounge', hours: '5:30 PM – 11:30 PM' },
      { icon: '⛴️', label: 'Friendship Boat to EPCOT & HS', hours: '30m Early – 1hr Close' },
      { icon: '🏊', label: 'Grotto Pool & White Sand Beach', hours: '8:00 AM – 10:00 PM' }
    ]
  },
  {
    id: 'dolphin',
    name: 'Walt Disney World Dolphin Hotel',
    shortTab: 'DOLPHIN HOTEL',
    eyebrow: 'Walt Disney World Dolphin Resort',
    badge: '🐬 Cascading Fountain & Crescent Lake',
    greeting: 'WELCOME • WDW DOLPHIN HOTEL',
    tip: 'Dolphin Hotel Insider: Grab handcrafted gelato at The Fountain or prime steaks at Bourbon Steak before strolling along the illuminated BoardWalk loop!',
    region: 'orl',
    bgColor: '#101d38',
    image: './assets/scenes/resorts/dolphin.jpg?v=20261228v33',
    audioUrl: './assets/audio/resorts/dolphin.mp3?v=20261228v33',
    audioTitle: 'Dolphin Fountain Twilight Symphony',
    sceneType: 'dolphin',
    highlights: [
      { icon: '🥩', label: 'Bourbon Steak & Rosa Mexicano', hours: '5:00 PM – 10:30 PM' },
      { icon: '🍨', label: 'The Fountain Burgers & Shakes', hours: '11:00 AM – 11:00 PM' },
      { icon: '⛴️', label: 'Friendship Boat & BoardWalk Path', hours: '10-Min Walk to EPCOT' },
      { icon: '🏊', label: 'Waterfall Grotto & Lap Pools', hours: '8:00 AM – 10:00 PM' }
    ]
  },
  {
    id: 'swanres',
    name: 'Walt Disney World Swan Reserve',
    shortTab: 'SWAN RESERVE',
    eyebrow: 'Walt Disney World Swan Reserve',
    badge: '✨ Boutique Tower & Vue Terrace',
    greeting: 'WELCOME • SWAN RESERVE',
    tip: 'Swan Reserve Insider: Head to the elevated pool deck or Mediterranean-inspired Amare restaurant for tranquil boutique views over EPCOT and Hollywood Studios!',
    region: 'orl',
    bgColor: '#141730',
    image: './assets/scenes/resorts/swanres.jpg?v=20261228v38',
    audioUrl: './assets/audio/resorts/swanres.mp3?v=20261228v33',
    audioTitle: 'Rooftop Terrace Twilight Jazz',
    sceneType: 'swanres',
    highlights: [
      { icon: '🍽️', label: 'Amare Mediterranean Kitchen', hours: '7:00 AM – 10:00 PM' },
      { icon: '🍸', label: 'Stir Lobby Bar & Tangerine Pool', hours: '11:00 AM – 11:30 PM' },
      { icon: '🚶', label: 'Walk to Fantasia Gardens & EPCOT', hours: '12-Min Scenic Walk' },
      { icon: '✨', label: 'Extended Evening Theme Park Hours', hours: 'Select Nights MK & EPCOT' }
    ]
  },
  {
    id: 'ftw',
    name: 'Treehouse Villas at Saratoga Springs',
    shortTab: 'TREEHOUSE',
    eyebrow: 'Disney Vacation Club • Sassagoula River',
    badge: '🌿 Secluded Woodland Villas & River',
    greeting: 'WELCOME HOME • TREEHOUSE VILLAS',
    tip: 'Treehouse Villas Insider: Relax on your private elevated cedar deck ten feet above the forest floor and catch the Sassagoula River boat straight to Disney Springs!',
    region: 'orl',
    bgColor: '#0e1b29',
    image: './assets/scenes/resorts/ftw.jpg?v=20261228v33',
    audioUrl: './assets/audio/resorts/ftw.mp3?v=20261228v33',
    audioTitle: 'Sassagoula Woodland Dusk Acoustic',
    sceneType: 'ftw',
    highlights: [
      { icon: '🏡', label: 'Elevated 3-Bedroom Cedar Villas', hours: 'Private Forest Deck & Grill' },
      { icon: '🚢', label: 'Treehouse Boat Dock to Disney Springs', hours: '10:00 AM – 11:00 PM' },
      { icon: '🏊', label: 'Secluded Treehouse Pool & Spa', hours: '10:00 AM – 10:00 PM' },
      { icon: '🌿', label: 'Nature Trail to Saratoga Springs', hours: 'Scenic Woodland Walk' }
    ]
  },
  {
    id: 'aulani',
    name: 'Aulani, A Disney Resort & Spa',
    shortTab: 'AULANI (HI)',
    eyebrow: 'Ko Olina • Oʻahu, Hawaiʻi',
    badge: '🌺 Waikolohe Valley & Pacific Lagoon',
    greeting: 'ALOHA & WELCOME HOME • AULANI',
    tip: 'Aulani Insider: Drift down the volcanic Waikolohe Stream lazy river, enjoy Mickey-shaped shaved ice at Papalua, and catch the sunset over Ko Olina Lagoon!',
    region: 'hi',
    bgColor: '#171430',
    image: './assets/scenes/resorts/aulani.jpg?v=20261228v33',
    audioUrl: './assets/audio/resorts/aulani.mp3?v=20261228v33',
    audioTitle: 'Ko Olina Lagoon Slack-Key Sunset',
    sceneType: 'aulani',
    highlights: [
      { icon: '🌊', label: 'Waikolohe Stream & Rainbow Reef', hours: '8:00 AM – 8:00 PM' },
      { icon: '🍧', label: 'Papalua Shave Ice & Ulu Cafe', hours: '6:30 AM – 8:30 PM' },
      { icon: '🍽️', label: 'ʻAMAʻAMA Oceanfront Dining', hours: '5:00 PM – 9:00 PM' },
      { icon: '🔥', label: 'KA WAʻA Lūʻau & Sunset Lagoon', hours: 'Select Evenings at Dusk' }
    ]
  },
  {
    id: 'hhi',
    name: "Disney's Hilton Head Island Resort",
    shortTab: 'HILTON HEAD',
    eyebrow: 'Broad Creek • Hilton Head Island, SC',
    badge: '🦀 Live Oaks, Marsh Pier & Beach House',
    greeting: 'WELCOME HOME • HILTON HEAD ISLAND',
    tip: 'Hilton Head Insider: Watch bottlenose dolphins cruise Broad Creek from the fishing pier at sunset, then roast marshmallows at the nightly Lowcountry campfire!',
    region: 'sc',
    bgColor: '#13182e',
    image: './assets/scenes/resorts/hhi.jpg?v=20261228v33',
    audioUrl: './assets/audio/resorts/hhi.mp3?v=20261228v33',
    audioTitle: 'Broad Creek Lowcountry Porch Guitar',
    sceneType: 'hhi',
    highlights: [
      { icon: '🏖️', label: 'Disney’s Private Atlantic Beach House', hours: 'Shuttle & Bike Path Access' },
      { icon: '🐬', label: 'Broad Creek Pier & Dolphin Tours', hours: 'Daily Marsh Excursions' },
      { icon: '🏊', label: 'Big Dipper Pool & Water Slide', hours: '9:00 AM – 10:00 PM' },
      { icon: '🔥', label: 'Shadow’s Campfire & Tide Me Over', hours: '7:30 AM – Dusk' }
    ]
  },
  {
    id: 'vero',
    name: "Disney's Vero Beach Resort",
    shortTab: 'VERO BEACH',
    eyebrow: 'Treasure Coast • Vero Beach, FL',
    badge: '🌊 Atlantic Dunes & Pirate Ship Pool',
    greeting: 'WELCOME HOME • VERO BEACH',
    tip: 'Vero Beach Insider: Sip a sunset cocktail on the second-floor veranda at The Green Cabin Room overlooking the moonlit Atlantic Ocean waves!',
    region: 'vb',
    bgColor: '#111936',
    image: './assets/scenes/resorts/vero.jpg?v=20261228v33',
    audioUrl: './assets/audio/resorts/vero.mp3?v=20261228v33',
    audioTitle: 'Treasure Coast Moonlit Veranda',
    sceneType: 'vero',
    highlights: [
      { icon: '🍸', label: 'The Green Cabin Room (Ocean Deck)', hours: '4:00 PM – 11:00 PM' },
      { icon: '🍽️', label: 'Wind & Waves Grill & Market', hours: '7:00 AM – 9:30 PM' },
      { icon: '🏴‍☠️', label: 'Mickey Pool & Pirate Plunge Slide', hours: '9:00 AM – 10:00 PM' },
      { icon: '🐢', label: 'Atlantic Beach & Sea Turtle Walks', hours: 'Sunrise – Moonlit Dusk' }
    ]
  },
  // =========================================================================
  // DISNEY CRUISE LINE FLEET (ALL 8 SHIPS)
  // =========================================================================
  {
    id: 'dcl_magic',
    isCruiseShip: true,
    name: 'Disney Magic',
    shortTab: 'DISNEY MAGIC',
    eyebrow: 'Disney Cruise Line • Classic Class',
    badge: '⚓ Helmsman Mickey Atrium & AquaDunk',
    greeting: 'WELCOME ABOARD • DISNEY MAGIC',
    tip: 'Disney Magic Insider: Step onto Deck 9 at twilight for the signature 7-note ship horn as you sail away from Castaway Cay!',
    region: 'cc',
    bgColor: '#0c1836',
    image: './assets/scenes/resorts/dcl_magic.jpg?v=20261228v43',
    audioUrl: './assets/audio/resorts/dcl_magic.mp3?v=20261228v43',
    audioTitle: 'Disney Magic Grand Atrium Twilight',
    sceneType: 'dcl_magic',
    highlights: [
      { icon: '🏮', label: "Rapunzel's Royal Table & Lumiere's", hours: '5:45 PM & 8:15 PM' },
      { icon: '💦', label: 'AquaDunk Plunge & Quiet Cove Pool', hours: '9:00 AM – 10:00 PM' },
      { icon: '🎭', label: 'Walt Disney Theatre (Tangled)', hours: '6:15 PM & 8:30 PM' },
      { icon: '🍸', label: 'Soul Cat Lounge & Palo Dining', hours: '5:00 PM – 12:00 AM' }
    ]
  },
  {
    id: 'dcl_wonder',
    isCruiseShip: true,
    name: 'Disney Wonder',
    shortTab: 'DISNEY WONDER',
    eyebrow: 'Disney Cruise Line • Classic Class',
    badge: '🎺 Tiana’s Place & Inside Passage',
    greeting: 'WELCOME ABOARD • DISNEY WONDER',
    tip: 'Disney Wonder Insider: Grab warm beignets and live New Orleans jazz at Tiana’s Place after an afternoon watching glaciers from Deck 10!',
    region: 'ak',
    bgColor: '#0d1a33',
    image: './assets/scenes/resorts/dcl_wonder.jpg?v=20261228v43',
    audioUrl: './assets/audio/resorts/dcl_wonder.mp3?v=20261228v43',
    audioTitle: 'Disney Wonder Fjord & Jazz Lounge',
    sceneType: 'dcl_wonder',
    highlights: [
      { icon: '🎷', label: "Tiana's Place (Live Jazz & Beignets)", hours: '5:45 PM & 8:15 PM' },
      { icon: '❄️', label: 'Frozen, A Musical Spectacular', hours: '6:15 PM & 8:30 PM' },
      { icon: '🏔️', label: 'Deck 10 Glacier Overlook & Cove Café', hours: '6:30 AM – 11:00 PM' },
      { icon: '🍸', label: 'Cadillac Lounge & French Quarter', hours: '5:00 PM – 12:00 AM' }
    ]
  },
  {
    id: 'dcl_dream',
    isCruiseShip: true,
    name: 'Disney Dream',
    shortTab: 'DISNEY DREAM',
    eyebrow: 'Disney Cruise Line • Dream Class',
    badge: '🌊 AquaDuck Coaster & Art Deco Atrium',
    greeting: 'WELCOME ABOARD • DISNEY DREAM',
    tip: 'Disney Dream Insider: Ride the illuminated clear-acrylic AquaDuck water coaster right at twilight for glowing views over the open ocean!',
    region: 'cc',
    bgColor: '#0e1838',
    image: './assets/scenes/resorts/dcl_dream.jpg?v=20261228v43',
    audioUrl: './assets/audio/resorts/dcl_dream.mp3?v=20261228v43',
    audioTitle: 'Disney Dream Art Deco Grand Waltz',
    sceneType: 'dcl_dream',
    highlights: [
      { icon: '🌊', label: 'AquaDuck Water Coaster (Deck 12)', hours: '9:00 AM – 10:00 PM' },
      { icon: '🌹', label: 'Royal Palace & Enchanted Garden', hours: '5:45 PM & 8:15 PM' },
      { icon: '🥂', label: 'Remy Fine Dining & Meridian Bar', hours: '5:30 PM – 11:30 PM' },
      { icon: '🎭', label: 'Beauty and the Beast (Live Stage)', hours: '6:15 PM & 8:30 PM' }
    ]
  },
  {
    id: 'dcl_fantasy',
    isCruiseShip: true,
    name: 'Disney Fantasy',
    shortTab: 'DISNEY FANTASY',
    eyebrow: 'Disney Cruise Line • Dream Class',
    badge: '✨ Castaway Cay, AquaDuck & Europa',
    greeting: 'WELCOME ABOARD • DISNEY FANTASY',
    tip: 'Disney Fantasy Insider: Unwind in the adults-only Satellite Falls wading pool on Deck 13 forward before Pirate Night fireworks at sea!',
    region: 'cc',
    bgColor: '#0d193a',
    image: './assets/scenes/resorts/dcl_fantasy.jpg?v=20261228v43',
    audioUrl: './assets/audio/resorts/dcl_fantasy.mp3?v=20261228v43',
    audioTitle: 'Disney Fantasy Caribbean Sail-Away',
    sceneType: 'dcl_fantasy',
    highlights: [
      { icon: '🌊', label: 'AquaDuck & Satellite Falls (Deck 13)', hours: '9:00 AM – 10:00 PM' },
      { icon: '🎨', label: "Animator's Palate & Royal Court", hours: '5:45 PM & 8:15 PM' },
      { icon: '🎆', label: 'Buccaneer Blast Fireworks at Sea', hours: 'Pirate Night • 10:15 PM' },
      { icon: '🍸', label: 'Europa District (Skyline & Ooh La La)', hours: '5:00 PM – 12:30 AM' }
    ]
  },
  {
    id: 'dcl_wish',
    isCruiseShip: true,
    name: 'Disney Wish',
    shortTab: 'DISNEY WISH',
    eyebrow: 'Disney Cruise Line • Wish Class',
    badge: '👑 Enchanted Grand Hall & AquaMouse',
    greeting: 'WELCOME ABOARD • DISNEY WISH',
    tip: 'Disney Wish Insider: Stay in the fairy-tale Grand Hall after dinner for the sparkling Kiss Goodnight chandelier light & music show!',
    region: 'cc',
    bgColor: '#13163b',
    image: './assets/scenes/resorts/dcl_wish.jpg?v=20261228v43',
    audioUrl: './assets/audio/resorts/dcl_wish.mp3?v=20261228v43',
    audioTitle: 'Disney Wish Fairytale Grand Hall',
    sceneType: 'dcl_wish',
    highlights: [
      { icon: '🌊', label: 'AquaMouse — First Attraction at Sea', hours: '9:00 AM – 9:30 PM' },
      { icon: '❄️', label: 'Arendelle: A Frozen Dining Adventure', hours: '5:45 PM & 8:15 PM' },
      { icon: '🚀', label: 'Star Wars: Hyperspace Lounge', hours: '12:00 PM – 12:00 AM' },
      { icon: '🍽️', label: 'Worlds of Marvel & 1923 Dining', hours: '5:45 PM & 8:15 PM' }
    ]
  },
  {
    id: 'dcl_treasure',
    isCruiseShip: true,
    name: 'Disney Treasure',
    shortTab: 'DISNEY TREASURE',
    eyebrow: 'Disney Cruise Line • Wish Class',
    badge: '🧭 Agrabah Grand Hall & Haunted Parlor',
    greeting: 'WELCOME ABOARD • DISNEY TREASURE',
    tip: 'Disney Treasure Insider: Sip a spectral cocktail inside the Haunted Mansion Parlor, then catch live Mariachi music at Plaza de Coco!',
    region: 'cc',
    bgColor: '#0e1938',
    image: './assets/scenes/resorts/dcl_treasure.jpg?v=20261228v43',
    audioUrl: './assets/audio/resorts/dcl_treasure.mp3?v=20261228v43',
    audioTitle: 'Disney Treasure Voyage of Adventure',
    sceneType: 'dcl_treasure',
    highlights: [
      { icon: '🎸', label: 'Plaza de Coco (Live Theatrical Dining)', hours: '5:45 PM & 8:15 PM' },
      { icon: '👻', label: 'Haunted Mansion Parlor Lounge', hours: '3:00 PM – 12:00 AM' },
      { icon: '🗺️', label: 'Skipper Society & Periscope Pub', hours: '12:00 PM – 12:00 AM' },
      { icon: '🌊', label: 'AquaMouse: Curse of the Golden Egg', hours: '9:00 AM – 9:30 PM' }
    ]
  },
  {
    id: 'dcl_destiny',
    isCruiseShip: true,
    name: 'Disney Destiny',
    shortTab: 'DISNEY DESTINY',
    eyebrow: 'Disney Cruise Line • Wish Class',
    badge: '⚡ Heroes & Villains • Wakanda Hall',
    greeting: 'WELCOME ABOARD • DISNEY DESTINY',
    tip: 'Disney Destiny Insider: Experience Pride Lands: Feast of The Lion King, then unwind with live piano melodies at De Vil’s Piano Lounge!',
    region: 'cc',
    bgColor: '#121330',
    image: './assets/scenes/resorts/dcl_destiny.jpg?v=20261228v43',
    audioUrl: './assets/audio/resorts/dcl_destiny.mp3?v=20261228v43',
    audioTitle: 'Disney Destiny Heroes & Legends',
    sceneType: 'dcl_destiny',
    highlights: [
      { icon: '🦁', label: 'Pride Lands: Feast of The Lion King', hours: '5:45 PM & 8:15 PM' },
      { icon: '🎹', label: "De Vil's Piano Lounge & The Sanctum", hours: '4:00 PM – 12:00 AM' },
      { icon: '🏴‍☠️', label: 'Cask & Cannon Pirate Tavern', hours: '12:00 PM – 12:00 AM' },
      { icon: '🎭', label: 'Disney Hercules (Live Stage Show)', hours: '6:15 PM & 8:30 PM' }
    ]
  },
  {
    id: 'dcl_adventure',
    isCruiseShip: true,
    name: 'Disney Adventure',
    shortTab: 'DISNEY ADVENTURE',
    eyebrow: 'Disney Cruise Line • Singapore',
    badge: '🌺 Imagination Garden & Ironcycle',
    greeting: 'WELCOME ABOARD • DISNEY ADVENTURE',
    tip: 'Disney Adventure Insider: Take a twilight spin on Ironcycle Test Run—the longest roller coaster at sea—high above Marvel Landing!',
    region: 'sg',
    bgColor: '#0e1736',
    image: './assets/scenes/resorts/dcl_adventure.jpg?v=20261228v43',
    audioUrl: './assets/audio/resorts/dcl_adventure.mp3?v=20261228v43',
    audioTitle: 'Disney Adventure Marina Bay Symphony',
    sceneType: 'dcl_adventure',
    highlights: [
      { icon: '🏰', label: 'Disney Imagination Garden & Stage', hours: 'Open 24 Hours • Live Shows' },
      { icon: '🎢', label: 'Ironcycle Test Run (Marvel Landing)', hours: '9:00 AM – 9:30 PM' },
      { icon: '🏮', label: 'San Fransokyo Street & Wayfinder Bay', hours: '10:00 AM – 11:00 PM' },
      { icon: '🍽️', label: 'Navigator’s Club & Animator’s Table', hours: '5:45 PM & 8:15 PM' }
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
    image: './assets/scenes/riverside.jpg?v=20261228v39',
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
