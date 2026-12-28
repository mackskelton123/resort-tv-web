/**
 * Park Configuration, Themes, and Realistic Fallback Data (8-10 Rides per Park)
 */
export const PARKS = [
  {
    id: '75ea578a-adc8-4116-a54d-dccb60765ef9',
    key: 'mk',
    icon: '🏰',
    short: 'Magic Kingdom',
    region: 'orl',
    tz: 'America/New_York',
    name: 'Magic Kingdom',
    headline: 'Magic Kingdom Park Hours',
    defaultHours: '8:00 AM - 10:00 PM',
    earlyEntry: '7:30 AM - 8:00 AM',
    specialEvent: 'Happily Ever After • 9:00 PM'
  },
  {
    id: '47f90d2c-e191-4239-a466-5892ef59a88b',
    key: 'epcot',
    icon: '🌐',
    short: 'EPCOT',
    region: 'orl',
    tz: 'America/New_York',
    name: 'EPCOT',
    headline: 'EPCOT Park Hours',
    defaultHours: '9:00 AM - 9:00 PM',
    earlyEntry: '8:30 AM - 9:00 AM',
    specialEvent: 'Luminous Fireworks • 9:00 PM'
  },
  {
    id: '288747d1-8b4f-4a64-867e-ea7c9b27bad8',
    key: 'hs',
    icon: '🎬',
    short: 'Hollywood Studios',
    region: 'orl',
    tz: 'America/New_York',
    name: "Disney's Hollywood Studios",
    headline: "Disney's Hollywood Studios Park Hours",
    defaultHours: '9:00 AM - 9:00 PM',
    earlyEntry: '8:30 AM - 9:00 AM',
    specialEvent: 'Fantasmic! • 8:30 PM'
  },
  {
    id: '1c84a229-8862-4648-9c71-378ddd2c7693',
    key: 'ak',
    icon: '🌳',
    short: 'Animal Kingdom',
    region: 'orl',
    tz: 'America/New_York',
    name: "Disney's Animal Kingdom",
    headline: "Disney's Animal Kingdom Park Hours",
    defaultHours: '8:00 AM - 7:00 PM',
    earlyEntry: '7:30 AM - 8:00 AM',
    specialEvent: 'Tree of Life Awakenings • Dusk'
  },
  {
    id: '7340550b-c14d-4def-80bb-acdb51d49a66',
    key: 'dl',
    icon: '✨',
    short: 'Disneyland',
    region: 'ana',
    tz: 'America/Los_Angeles',
    name: 'Disneyland Park',
    headline: 'Disneyland Park Hours',
    defaultHours: '8:00 AM - 12:00 AM',
    earlyEntry: '7:30 AM - 8:00 AM',
    specialEvent: 'Fireworks Spectacular • 9:30 PM'
  },
  {
    id: '832fcd51-ea19-4e77-85c7-75d5843b127c',
    key: 'dca',
    icon: '🎡',
    short: 'CA Adventure',
    region: 'ana',
    tz: 'America/Los_Angeles',
    name: 'Disney California Adventure',
    headline: 'Disney California Adventure Park Hours',
    defaultHours: '8:00 AM - 10:00 PM',
    earlyEntry: '7:30 AM - 8:00 AM',
    specialEvent: 'World of Color • 9:00 PM'
  }
];

export const PARK_THEMES = {
  mk: 'from-[#0e2a66] via-[#1b459c] to-[#081633] border-sky-400/35',
  epcot: 'from-[#2e1065] via-[#1e3a8a] to-[#081633] border-fuchsia-400/35',
  hs: 'from-[#4c0519] via-[#7f1d1d] to-[#081633] border-amber-400/35',
  ak: 'from-[#064e3b] via-[#065f46] to-[#081633] border-emerald-400/35',
  dl: 'from-[#1e3a8a] via-[#6d28d9] to-[#081633] border-pink-400/35',
  dca: 'from-[#7c2d12] via-[#b45309] to-[#081633] border-amber-300/35'
};

export const SAMPLE_RIDES = {
  '75ea578a-adc8-4116-a54d-dccb60765ef9': [
    { name: 'Seven Dwarfs Mine Train', status: 'OPERATING', wait: 75 },
    { name: 'TRON Lightcycle / Run', status: 'OPERATING', wait: 65 },
    { name: "Tiana's Bayou Adventure", status: 'OPERATING', wait: 60 },
    { name: 'Space Mountain', status: 'OPERATING', wait: 50 },
    { name: "Peter Pan's Flight", status: 'OPERATING', wait: 55 },
    { name: 'Jungle Cruise', status: 'OPERATING', wait: 40 },
    { name: 'Haunted Mansion', status: 'OPERATING', wait: 35 },
    { name: 'Pirates of the Caribbean', status: 'OPERATING', wait: 30 },
    { name: 'Big Thunder Mountain Railroad', status: 'OPERATING', wait: 35 },
    { name: 'Tomorrowland Transit Authority PeopleMover', status: 'OPERATING', wait: 15 }
  ],
  '47f90d2c-e191-4239-a466-5892ef59a88b': [
    { name: 'Guardians of the Galaxy: Cosmic Rewind', status: 'OPERATING', wait: 70 },
    { name: "Remy's Ratatouille Adventure", status: 'OPERATING', wait: 65 },
    { name: 'Frozen Ever After', status: 'OPERATING', wait: 60 },
    { name: 'Test Track', status: 'OPERATING', wait: 50 },
    { name: "Soarin' Around the World", status: 'OPERATING', wait: 35 },
    { name: 'Mission: SPACE', status: 'OPERATING', wait: 25 },
    { name: 'Spaceship Earth', status: 'OPERATING', wait: 20 },
    { name: 'Living with the Land', status: 'OPERATING', wait: 15 },
    { name: 'The Seas with Nemo & Friends', status: 'OPERATING', wait: 10 }
  ],
  '288747d1-8b4f-4a64-867e-ea7c9b27bad8': [
    { name: 'Star Wars: Rise of the Resistance', status: 'OPERATING', wait: 85 },
    { name: 'Slinky Dog Dash', status: 'OPERATING', wait: 75 },
    { name: 'The Twilight Zone Tower of Terror', status: 'OPERATING', wait: 60 },
    { name: "Rock 'n' Roller Coaster", status: 'OPERATING', wait: 55 },
    { name: "Mickey & Minnie's Runaway Railway", status: 'OPERATING', wait: 45 },
    { name: 'Millennium Falcon: Smugglers Run', status: 'OPERATING', wait: 40 },
    { name: 'Toy Story Mania!', status: 'OPERATING', wait: 35 },
    { name: 'Alien Swirling Saucers', status: 'OPERATING', wait: 25 },
    { name: 'Star Tours – The Adventures Continue', status: 'OPERATING', wait: 15 }
  ],
  '1c84a229-8862-4648-9c71-378ddd2c7693': [
    { name: 'Avatar Flight of Passage', status: 'OPERATING', wait: 80 },
    { name: "Na'vi River Journey", status: 'OPERATING', wait: 55 },
    { name: 'Kilimanjaro Safaris', status: 'OPERATING', wait: 45 },
    { name: 'Expedition Everest', status: 'OPERATING', wait: 35 },
    { name: 'Kali River Rapids', status: 'OPERATING', wait: 30 },
    { name: 'DINOSAUR', status: 'OPERATING', wait: 20 },
    { name: 'Festival of the Lion King', status: 'OPERATING', wait: 15 },
    { name: 'Wildlife Express Train', status: 'OPERATING', wait: 10 }
  ],
  '7340550b-c14d-4def-80bb-acdb51d49a66': [
    { name: 'Star Wars: Rise of the Resistance', status: 'OPERATING', wait: 70 },
    { name: 'Indiana Jones Adventure', status: 'OPERATING', wait: 60 },
    { name: 'Space Mountain', status: 'OPERATING', wait: 50 },
    { name: 'Matterhorn Bobsleds', status: 'OPERATING', wait: 40 },
    { name: "Mickey & Minnie's Runaway Railway", status: 'OPERATING', wait: 35 },
    { name: 'Haunted Mansion', status: 'OPERATING', wait: 30 },
    { name: 'Pirates of the Caribbean', status: 'OPERATING', wait: 25 },
    { name: 'Big Thunder Mountain Railroad', status: 'OPERATING', wait: 30 },
    { name: "it's a small world", status: 'OPERATING', wait: 20 }
  ],
  '832fcd51-ea19-4e77-85c7-75d5843b127c': [
    { name: 'Radiator Springs Racers', status: 'OPERATING', wait: 85 },
    { name: 'Guardians of the Galaxy – Mission: BREAKOUT!', status: 'OPERATING', wait: 65 },
    { name: 'Toy Story Midway Mania!', status: 'OPERATING', wait: 45 },
    { name: 'Incredicoaster', status: 'OPERATING', wait: 40 },
    { name: 'WEB SLINGERS: A Spider-Man Adventure', status: 'OPERATING', wait: 35 },
    { name: "Soarin' Around the World", status: 'OPERATING', wait: 35 },
    { name: 'Grizzly River Run', status: 'OPERATING', wait: 25 },
    { name: 'Pixar Pal-A-Round', status: 'OPERATING', wait: 20 },
    { name: "The Little Mermaid ~ Ariel's Undersea Adventure", status: 'OPERATING', wait: 10 }
  ]
};
