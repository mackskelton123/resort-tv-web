/**
 * Classic Disney Resort TV Ticker Messages, WDW Trivia & Personalized Countdown Callouts
 */
import { PARKS, SAMPLE_RIDES } from './parks.js?v=20261228v41';
import { getHomeResort } from './resorts.js?v=20261228v41';
import { DISNEY_TRIVIA } from './trivia.js?v=20261228v41';
import { MUST_DO_DISNEY } from './must-dos.js?v=20261228v41';
import { appState, isRidePinned, getDefaultDateStr } from '../state.js?v=20261228v41';
import { weatherCache } from '../services/weather.js?v=20261228v41';

const STATIC_RESORT_TIPS = [
  { tag: 'TRANSPORT', text: 'Walt Disney World Monorail Resort Loop operates from 30 min before Early Entry until 1 hr after park close.' },
  { tag: 'SKYLINER', text: 'Disney Skyliner connects EPCOT International Gateway & Hollywood Studios with Riviera, Caribbean Beach & Pop Century.' },
  { tag: 'PORT ORLEANS', text: 'Sassagoula River Cruise departs Port Orleans â€“ Riverside & French Quarter daily for Disney Springs (10:00 AM â€“ 11:00 PM).' },
  { tag: 'WDW TRIVIA', text: 'Cinderella Castle stands 189 feet tallâ€”just under 200 feet so no red FAA aviation beacon is required on its spires!' },
  { tag: 'WDW TRIVIA', text: 'Spaceship Earth is covered in 11,324 silver-alloy triangular facets engineered to channel Florida rain smoothly into the lagoon.' },
  { tag: 'BAYOU TIP', text: 'At Port Orleans â€“ Riverside, catch Yehaa Bob Jackson live at River Roost Lounge Wedâ€“Sat nights at 8:30 PM!' },
  { tag: 'RESORT PERK', text: 'Disney Resort hotel guests enjoy 30-Minute Early Theme Park Entry across all four Walt Disney World theme parks every day.' },
  { tag: 'MAGIC TIP', text: 'Tap ðŸŽ† Finale on RESORT or TERRACE anytime (or catch the top of every hour) for a 15-second Mickey fireworks barrage!' }
];

function buildCountdownTip() {
  const p = (appState.settings.vacDate || getDefaultDateStr()).split('-');
  const target = new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]), 0, 0, 0);
  const now = new Date();
  const todayMid = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const days = Math.ceil((target.getTime() - todayMid.getTime()) / 86400000);
  const tripName = appState.settings.vacTitle || 'your Disney Trip';
  if (isNaN(days)) return null;
  if (days <= 0) return { tag: 'ðŸŽ‰ VACATION', text: `It's time for ${tripName}! Have a magical Disney vacation, ${appState.settings.familyName}!` };
  if (days === 1) return { tag: 'âœ¨ TOMORROW', text: `Only 1 sleep until ${tripName} â€” time for Mickey Beignets, Dole Whip & Happily Ever After!` };
  return { tag: 'âœ¨ COUNTDOWN', text: `Only ${days} days until ${tripName} â€” Dole Whip, Mickey Beignets & Happily Ever After await!` };
}

export function buildResortTickerItems() {
  const park = PARKS[appState.resortParkIdx] || PARKS[0];
  const data = appState.parkDataCache[park.id];
  const rides = data?.rides || SAMPLE_RIDES[park.id] || [];
  const openWaits = rides
    .filter((r) => r.status === 'OPERATING' && typeof r.wait === 'number')
    .sort((a, b) => b.wait - a.wait);

  const items = [];

  const pinnedOpen = openWaits.filter((r) => isRidePinned(park.id, r.name));
  if (pinnedOpen.length) {
    const summary = pinnedOpen.slice(0, 2).map((r) => `${r.name} (${r.wait} min)`).join(' â€¢ ');
    items.push({ tag: 'â˜… FAVORITES', text: `${park.short} Pinned Waits: ${summary}` });
  }

  if (openWaits.length) {
    const top = openWaits[0];
    const low = openWaits[openWaits.length - 1];
    items.push({
      tag: 'LIVE WAITS',
      text: `${park.short}: Longest wait is ${top.name} (${top.wait} min) â€¢ Walk-on pick: ${low.name} (${low.wait} min)`
    });
  }

  const countdownTip = buildCountdownTip();
  if (countdownTip) items.push(countdownTip);

  items.push({
    tag: 'TONIGHT',
    text: `${park.short} Featured Spectacular: ${park.specialEvent} â€¢ Park Hours: ${data?.hours || park.defaultHours}`
  });

  const w = weatherCache[park.region] || weatherCache.orl;
  items.push({
    tag: 'WEATHER',
    text: `${w.loc}: Currently ${w.temp}Â°F & ${w.cond} (High ${w.hi}Â° / Low ${w.lo}Â° â€¢ ${w.rain}% rain chance)`
  });

  const home = getHomeResort(appState.settings.homeResort);
  if (home.tip) {
    items.push({
      tag: 'HOME RESORT',
      text: home.tip
    });
  }

  const triviaPick = DISNEY_TRIVIA[(appState.resortParkIdx * 5 + new Date().getMinutes()) % DISNEY_TRIVIA.length];
  if (triviaPick) {
    items.push({
      tag: 'ðŸ§  TRIVIA',
      text: `${triviaPick.q} â€” Answer: ${triviaPick.choices[triviaPick.answer]}! (Play more in VIP)`
    });
  }

  const mustDoPick = MUST_DO_DISNEY[(appState.resortParkIdx + new Date().getHours()) % MUST_DO_DISNEY.length];
  if (mustDoPick) {
    items.push({
      tag: 'ðŸ“º MUST-DO #' + mustDoPick.rank,
      text: `${mustDoPick.icon} ${mustDoPick.title} (${mustDoPick.parkName}) â€” ${mustDoPick.tagline}`
    });
  }

  const tipOffset = appState.resortParkIdx % STATIC_RESORT_TIPS.length;
  items.push(STATIC_RESORT_TIPS[tipOffset]);
  items.push(STATIC_RESORT_TIPS[(tipOffset + 3) % STATIC_RESORT_TIPS.length]);

  return items;
}
