/**
 * Park Configuration, Themes, Terrace Nighttime Spectaculars,
 * and Realistic Fallback Data (Rides & Live Showtimes)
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

export const TERRACE_SHOWS = [
  {
    yt: 'ypp4iuJUW2I',
    title: 'Happily Ever After',
    parkLabel: '🏰 Magic Kingdom',
    parkColor: 'text-[#F5C542]',
    subtitle: 'Nightly Fireworks • 9:00 PM ET',
    orlHour: 21,
    orlMin: 0
  },
  {
    yt: 'fgDsi9dUQp8',
    title: 'Disney Starlight Parade',
    parkLabel: '✨ Magic Kingdom',
    parkColor: 'text-sky-300',
    subtitle: 'Nighttime Parade • 8:00 PM ET',
    orlHour: 20,
    orlMin: 0
  },
  {
    yt: 'Fb7uwyGj4OE',
    title: 'Luminous: The Symphony of Us',
    parkLabel: '🌐 EPCOT',
    parkColor: 'text-fuchsia-300',
    subtitle: 'World Showcase Lagoon • 9:00 PM ET',
    orlHour: 21,
    orlMin: 0
  },
  {
    yt: '0V34o4m_2T0',
    title: 'Fantasmic!',
    parkLabel: '🎬 Hollywood Studios',
    parkColor: 'text-amber-300',
    subtitle: 'Sunset Blvd Amphitheater • 8:30 PM ET',
    orlHour: 20,
    orlMin: 30
  }
];

export const SAMPLE_RIDES = {
  '75ea578a-adc8-4116-a54d-dccb60765ef9': [
    { name: 'Seven Dwarfs Mine Train', status: 'OPERATING', wait: 75, ll: 'ILL' },
    { name: 'TRON Lightcycle / Run', status: 'OPERATING', wait: 65, ll: 'ILL' },
    { name: "Tiana's Bayou Adventure", status: 'OPERATING', wait: 60, ll: 'LL' },
    { name: 'Space Mountain', status: 'OPERATING', wait: 50, ll: 'LL' },
    { name: "Peter Pan's Flight", status: 'OPERATING', wait: 55, ll: 'LL' },
    { name: 'Jungle Cruise', status: 'OPERATING', wait: 40, ll: 'LL' },
    { name: 'Haunted Mansion', status: 'OPERATING', wait: 35, ll: 'LL' },
    { name: 'Pirates of the Caribbean', status: 'OPERATING', wait: 30, ll: 'LL' },
    { name: 'Big Thunder Mountain Railroad', status: 'OPERATING', wait: 35, ll: 'LL' },
    { name: 'Tomorrowland Transit Authority PeopleMover', status: 'OPERATING', wait: 15 }
  ],
  '47f90d2c-e191-4239-a466-5892ef59a88b': [
    { name: 'Guardians of the Galaxy: Cosmic Rewind', status: 'OPERATING', wait: 70, ll: 'ILL' },
    { name: "Remy's Ratatouille Adventure", status: 'OPERATING', wait: 65, ll: 'LL' },
    { name: 'Frozen Ever After', status: 'OPERATING', wait: 60, ll: 'LL' },
    { name: 'Test Track', status: 'OPERATING', wait: 50, ll: 'LL', sr: true },
    { name: "Soarin' Around the World", status: 'OPERATING', wait: 35, ll: 'LL' },
    { name: 'Mission: SPACE', status: 'OPERATING', wait: 25, ll: 'LL' },
    { name: 'Spaceship Earth', status: 'OPERATING', wait: 20, ll: 'LL' },
    { name: 'Living with the Land', status: 'OPERATING', wait: 15 },
    { name: 'The Seas with Nemo & Friends', status: 'OPERATING', wait: 10 }
  ],
  '288747d1-8b4f-4a64-867e-ea7c9b27bad8': [
    { name: 'Star Wars: Rise of the Resistance', status: 'OPERATING', wait: 85, ll: 'ILL' },
    { name: 'Slinky Dog Dash', status: 'OPERATING', wait: 75, ll: 'LL' },
    { name: 'The Twilight Zone Tower of Terror', status: 'OPERATING', wait: 60, ll: 'LL' },
    { name: "Rock 'n' Roller Coaster", status: 'OPERATING', wait: 55, ll: 'LL', sr: true },
    { name: "Mickey & Minnie's Runaway Railway", status: 'OPERATING', wait: 45, ll: 'LL' },
    { name: 'Millennium Falcon: Smugglers Run', status: 'OPERATING', wait: 40, ll: 'LL', sr: true },
    { name: 'Toy Story Mania!', status: 'OPERATING', wait: 35, ll: 'LL' },
    { name: 'Alien Swirling Saucers', status: 'OPERATING', wait: 25, ll: 'LL' },
    { name: 'Star Tours – The Adventures Continue', status: 'OPERATING', wait: 15, ll: 'LL' }
  ],
  '1c84a229-8862-4648-9c71-378ddd2c7693': [
    { name: 'Avatar Flight of Passage', status: 'OPERATING', wait: 80, ll: 'ILL' },
    { name: "Na'vi River Journey", status: 'OPERATING', wait: 55, ll: 'LL' },
    { name: 'Kilimanjaro Safaris', status: 'OPERATING', wait: 45, ll: 'LL' },
    { name: 'Expedition Everest', status: 'OPERATING', wait: 35, ll: 'LL', sr: true },
    { name: 'Kali River Rapids', status: 'OPERATING', wait: 30, ll: 'LL' },
    { name: 'DINOSAUR', status: 'OPERATING', wait: 20, ll: 'LL' },
    { name: 'Festival of the Lion King', status: 'OPERATING', wait: 15 },
    { name: 'Wildlife Express Train', status: 'OPERATING', wait: 10 }
  ],
  '7340550b-c14d-4def-80bb-acdb51d49a66': [
    { name: 'Star Wars: Rise of the Resistance', status: 'OPERATING', wait: 70, ll: 'ILL' },
    { name: 'Indiana Jones Adventure', status: 'OPERATING', wait: 60, ll: 'LL' },
    { name: 'Space Mountain', status: 'OPERATING', wait: 50, ll: 'LL', sr: true },
    { name: 'Matterhorn Bobsleds', status: 'OPERATING', wait: 40, ll: 'LL', sr: true },
    { name: "Mickey & Minnie's Runaway Railway", status: 'OPERATING', wait: 35, ll: 'LL' },
    { name: 'Haunted Mansion', status: 'OPERATING', wait: 30, ll: 'LL' },
    { name: 'Pirates of the Caribbean', status: 'OPERATING', wait: 25 },
    { name: 'Big Thunder Mountain Railroad', status: 'OPERATING', wait: 30, ll: 'LL' },
    { name: "it's a small world", status: 'OPERATING', wait: 20, ll: 'LL' }
  ],
  '832fcd51-ea19-4e77-85c7-75d5843b127c': [
    { name: 'Radiator Springs Racers', status: 'OPERATING', wait: 85, ll: 'ILL', sr: true },
    { name: 'Guardians of the Galaxy – Mission: BREAKOUT!', status: 'OPERATING', wait: 65, ll: 'LL' },
    { name: 'Toy Story Midway Mania!', status: 'OPERATING', wait: 45, ll: 'LL' },
    { name: 'Incredicoaster', status: 'OPERATING', wait: 40, ll: 'LL', sr: true },
    { name: 'WEB SLINGERS: A Spider-Man Adventure', status: 'OPERATING', wait: 35, ll: 'LL', sr: true },
    { name: "Soarin' Around the World", status: 'OPERATING', wait: 35, ll: 'LL' },
    { name: 'Grizzly River Run', status: 'OPERATING', wait: 25, ll: 'LL', sr: true },
    { name: 'Pixar Pal-A-Round', status: 'OPERATING', wait: 20 },
    { name: "The Little Mermaid ~ Ariel's Undersea Adventure", status: 'OPERATING', wait: 10 }
  ]
};

export const SAMPLE_SHOWS = {
  '75ea578a-adc8-4116-a54d-dccb60765ef9': [
    { name: 'Disney Festival of Fantasy Parade', status: 'OPERATING', times: ['12:00 PM', '3:00 PM'] },
    { name: "Mickey's Magical Friendship Faire", status: 'OPERATING', times: ['10:00 AM', '11:15 AM', '1:00 PM', '2:00 PM', '4:00 PM'] },
    { name: 'Disney Starlight Parade', status: 'OPERATING', times: ['8:00 PM'] },
    { name: 'Happily Ever After Fireworks', status: 'OPERATING', times: ['9:00 PM'] }
  ],
  '47f90d2c-e191-4239-a466-5892ef59a88b': [
    { name: 'JAMMitors', status: 'OPERATING', times: ['11:15 AM', '12:15 PM', '1:15 PM', '2:45 PM', '3:45 PM'] },
    { name: 'Voices of Liberty', status: 'OPERATING', times: ['11:15 AM', '12:00 PM', '12:45 PM', '1:30 PM', '2:30 PM', '3:15 PM'] },
    { name: 'Luminous: The Symphony of Us', status: 'OPERATING', times: ['9:00 PM'] }
  ],
  '288747d1-8b4f-4a64-867e-ea7c9b27bad8': [
    { name: 'Indiana Jones Epic Stunt Spectacular!', status: 'OPERATING', times: ['10:45 AM', '12:00 PM', '1:15 PM', '3:15 PM', '4:30 PM'] },
    { name: 'Beauty and the Beast – Live on Stage', status: 'OPERATING', times: ['11:00 AM', '1:00 PM', '2:00 PM', '4:00 PM', '5:00 PM'] },
    { name: 'For the First Time in Forever: Frozen Sing-Along', status: 'OPERATING', times: ['10:30 AM', '11:30 AM', '12:30 PM', '2:30 PM', '4:30 PM'] },
    { name: 'Fantasmic!', status: 'OPERATING', times: ['8:30 PM'] }
  ],
  '1c84a229-8862-4648-9c71-378ddd2c7693': [
    { name: 'Festival of the Lion King', status: 'OPERATING', times: ['10:00 AM', '11:00 AM', '12:00 PM', '2:00 PM', '3:00 PM', '4:00 PM'] },
    { name: 'Finding Nemo: The Big Blue... and Beyond!', status: 'OPERATING', times: ['10:30 AM', '11:30 AM', '1:30 PM', '2:30 PM', '3:30 PM'] },
    { name: 'Feathered Friends in Flight!', status: 'OPERATING', times: ['10:30 AM', '11:30 AM', '1:30 PM', '3:30 PM'] }
  ],
  '7340550b-c14d-4def-80bb-acdb51d49a66': [
    { name: 'Dapper Dans on Main Street', status: 'OPERATING', times: ['10:00 AM', '11:15 AM', '12:30 PM', '2:00 PM'] },
    { name: 'Magic Happens Parade', status: 'OPERATING', times: ['3:30 PM', '5:30 PM'] },
    { name: 'Disneyland Fireworks Spectacular', status: 'OPERATING', times: ['9:30 PM'] }
  ],
  '832fcd51-ea19-4e77-85c7-75d5843b127c': [
    { name: 'Avengers Campus Stunt Show', status: 'OPERATING', times: ['11:30 AM', '1:15 PM', '2:45 PM', '4:15 PM'] },
    { name: 'World of Color – ONE', status: 'OPERATING', times: ['9:00 PM', '10:15 PM'] }
  ]
};
