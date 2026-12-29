/**
 * Selectable Disney "Home Resort" Welcome Greetings & Custom Insider Ticker Tips
 */
export const HOME_RESORTS = [
  {
    id: 'por',
    name: 'Port Orleans – Riverside',
    greeting: 'WELCOME HOME • PORT ORLEANS – RIVERSIDE',
    tip: 'Riverside Insider: Hop the Sassagoula River Cruise at twilight for a breezy, lantern-lit ride straight to Disney Springs.'
  },
  {
    id: 'pofq',
    name: 'Port Orleans – French Quarter',
    greeting: 'WELCOME HOME • PORT ORLEANS – FRENCH QUARTER',
    tip: 'French Quarter Insider: Warm Mickey-shaped beignets from Scat Cat’s Club Café are a morning must-do!'
  },
  {
    id: 'poly',
    name: 'Polynesian Village Resort',
    greeting: 'ALOHA • POLYNESIAN VILLAGE RESORT',
    tip: 'Polynesian Insider: Watch Happily Ever After right from the Seven Seas Lagoon beach with synchronized soundtrack audio.'
  },
  {
    id: 'gf',
    name: 'Grand Floridian Resort & Spa',
    greeting: 'WELCOME HOME • GRAND FLORIDIAN RESORT',
    tip: 'Grand Floridian Insider: Stroll the scenic walkway from your resort straight to Magic Kingdom in just 12 minutes.'
  },
  {
    id: 'contemp',
    name: 'Contemporary Resort',
    greeting: 'WELCOME HOME • CONTEMPORARY RESORT',
    tip: 'Contemporary Insider: Grab a coffee at Contemporary Grounds and watch the Mark VI Monorails glide right through the Grand Canyon Concourse.'
  },
  {
    id: 'wl',
    name: 'Wilderness Lodge',
    greeting: 'WELCOME HOME • WILDERNESS LODGE',
    tip: 'Wilderness Lodge Insider: Catch the Red Flag launch across Bay Lake for the coziest morning arrival at Magic Kingdom.'
  },
  {
    id: 'akl',
    name: 'Animal Kingdom Lodge',
    greeting: 'JAMBO • ANIMAL KINGDOM LODGE',
    tip: 'AKL Insider: Pick up Zebra Domes from The Mara and step out to the Arusha Rock overlook at dusk.'
  },
  {
    id: 'bw',
    name: 'BoardWalk Inn',
    greeting: 'WELCOME HOME • BOARDWALK INN',
    tip: 'BoardWalk Insider: Enter EPCOT through the International Gateway in 5 minutes—just steps from France & the Skyliner!'
  },
  {
    id: 'riv',
    name: 'Riviera Resort',
    greeting: 'BONJOUR • DISNEY’S RIVIERA RESORT',
    tip: 'Riviera Insider: Start your morning with a honey-almond latte at Le Petit Café before gliding to EPCOT on the Skyliner.'
  },
  {
    id: 'dlh',
    name: 'Disneyland Hotel',
    greeting: 'WELCOME HOME • DISNEYLAND HOTEL',
    tip: 'Disneyland Hotel Insider: Board the Disneyland Monorail right in Downtown Disney for a classic glide straight into Tomorrowland.'
  },
  {
    id: 'none',
    name: 'Classic Welcome (No Resort)',
    greeting: 'WELCOME',
    tip: ''
  }
];

export function getHomeResort(id = 'por') {
  return HOME_RESORTS.find((r) => r.id === id) || HOME_RESORTS[0];
}
