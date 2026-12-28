/**
 * Classic Disney Resort TV Ticker Messages & Dynamic Live Bulletin Builder
 */
import { PARKS, SAMPLE_RIDES } from './parks.js';
import { appState, isRidePinned } from '../state.js';
import { weatherCache } from '../services/weather.js';

const STATIC_RESORT_TIPS = [
  { tag: 'TRANSPORT', text: 'Walt Disney World Monorail Resort Loop operates from 30 min before Early Entry until 1 hr after park close.' },
  { tag: 'SKYLINER', text: 'Disney Skyliner connects EPCOT International Gateway & Hollywood Studios with Riviera, Caribbean Beach & Pop Century.' },
  { tag: 'PORT ORLEANS', text: 'Sassagoula River Cruise departs Port Orleans – Riverside & French Quarter daily for Disney Springs (10:00 AM – 11:00 PM).' },
  { tag: 'RESORT PERK', text: 'Disney Resort hotel guests enjoy 30-Minute Early Theme Park Entry across all four Walt Disney World theme parks every day.' },
  { tag: 'MAGIC TIP', text: 'Press M on your keyboard or Play/Pause on your Google TV remote anytime to toggle Resort background music.' },
  { tag: 'NIGHTTIME', text: 'Switch to the TERRACE tab to stream Happily Ever After, Disney Starlight Parade, Luminous, or Fantasmic! over Seven Seas Lagoon.' }
];

export function buildResortTickerItems() {
  const park = PARKS[appState.resortParkIdx] || PARKS[0];
  const data = appState.parkDataCache[park.id];
  const rides = data?.rides || SAMPLE_RIDES[park.id] || [];
  const openWaits = rides
    .filter((r) => r.status === 'OPERATING' && typeof r.wait === 'number')
    .sort((a, b) => b.wait - a.wait);

  const items = [];

  // 1. Pinned favorite ride highlight for this park (if any)
  const pinnedOpen = openWaits.filter((r) => isRidePinned(park.id, r.name));
  if (pinnedOpen.length) {
    const summary = pinnedOpen.slice(0, 2).map((r) => `${r.name} (${r.wait} min)`).join(' • ');
    items.push({ tag: '★ FAVORITES', text: `${park.short} Pinned Waits: ${summary}` });
  }

  // 2. Top & shortest wait in current park
  if (openWaits.length) {
    const top = openWaits[0];
    const low = openWaits[openWaits.length - 1];
    items.push({
      tag: 'LIVE WAITS',
      text: `${park.short}: Longest wait is ${top.name} (${top.wait} min) • Walk-on pick: ${low.name} (${low.wait} min)`
    });
  }

  // 3. Tonight's spectacular / special event
  items.push({
    tag: 'TONIGHT',
    text: `${park.short} Featured Spectacular: ${park.specialEvent} • Park Hours: ${data?.hours || park.defaultHours}`
  });

  // 4. Live regional weather note
  const w = weatherCache[park.region] || weatherCache.orl;
  items.push({
    tag: 'WEATHER',
    text: `${w.loc}: Currently ${w.temp}°F & ${w.cond} (High ${w.hi}° / Low ${w.lo}° • ${w.rain}% rain chance)`
  });

  // 5. Rotating classic Disney Resort tips
  const tipOffset = appState.resortParkIdx % STATIC_RESORT_TIPS.length;
  items.push(STATIC_RESORT_TIPS[tipOffset]);
  items.push(STATIC_RESORT_TIPS[(tipOffset + 2) % STATIC_RESORT_TIPS.length]);

  return items;
}
