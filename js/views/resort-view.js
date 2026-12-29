/**
 * RESORT Home Screen View — 6 Cross-Fading Scenic Park Layers, Dynamic Sky Sync,
 * Authentic Resort TV Ticker & Auto-Cycle
 */
import { PARKS, SAMPLE_RIDES } from '../config/parks.js?v=20261228v19';
import { buildResortTickerItems } from '../config/resort-tips.js?v=20261228v19';
import { appState, isRidePinned } from '../state.js?v=20261228v19';
import { getEl, setText } from '../utils/dom.js?v=20261228v19';
import { buildParkSceneSVG } from '../scenes/park-scenes.js?v=20261228v19';
import { getParkLiveInfo } from '../services/themeparks.js?v=20261228v19';
import { updateWeatherDisplays } from '../services/weather.js?v=20261228v19';
import { refreshResortSky } from '../fx/fx-director.js?v=20261228v19';
import { triggerFireworksFinale } from '../fx/resort-sky.js?v=20261228v19';
import { checkWaitAlerts, showResortToast } from '../ui/alerts.js?v=20261228v19';
import { syncAmbientAudio } from '../audio/audio-manager.js?v=20261228v19';

let resortCycleTimer = null;
let tickerTimer = null;
let tickerIdx = 0;

export function mountAllParkScenes() {
  const stage = getEl('parkScenesStage');
  if (!stage) return;
  stage.innerHTML = '';
  PARKS.forEach((park, idx) => {
    const div = document.createElement('div');
    div.id = `park-scene-${park.key}`;
    div.className = `park-scene-layer ${idx === 0 ? 'active' : ''}`;
    div.innerHTML = buildParkSceneSVG(park.key);
    stage.appendChild(div);
  });
}

export function renderParkIconStrip() {
  const strip = getEl('resortParkIconStrip');
  if (!strip) return;
  strip.innerHTML = '';
  PARKS.forEach((p, i) => {
    const active = i === appState.resortParkIdx;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `tv-focusable flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border transition-all cursor-pointer ${
      active
        ? 'bg-[#F5C542] text-[#07142e] border-[#F5C542] shadow-[0_0_16px_rgba(245,197,66,0.65)] scale-105'
        : 'bg-[#07142e]/70 text-blue-100 border-white/25 hover:bg-[#07142e]/90'
    }`;
    btn.innerHTML = `<span>${p.icon}</span><span class="hidden sm:inline">${p.short}</span>`;
    btn.addEventListener('click', () => showResortPark(i, true));
    strip.appendChild(btn);
  });
}

export function renderResortTicker(animate = true) {
  const items = buildResortTickerItems();
  if (!items.length) return;
  const item = items[tickerIdx % items.length];
  const textEl = getEl('resortTickerText');
  const tagEl = getEl('resortTickerTag');
  if (!textEl || !tagEl) return;

  const apply = () => {
    tagEl.textContent = item.tag;
    textEl.textContent = item.text;
    textEl.classList.remove('fading');
  };

  if (animate) {
    textEl.classList.add('fading');
    setTimeout(apply, 160);
  } else {
    apply();
  }
}

function startResortTicker() {
  if (tickerTimer) clearInterval(tickerTimer);
  renderResortTicker(false);
  tickerTimer = setInterval(() => {
    if (appState.currentView !== 'resort' || appState.isModalOpen) return;
    tickerIdx++;
    renderResortTicker(true);
  }, 8000);
}

function applyResortParkText(park, data) {
  setText('resortParkHeadline', park.headline);
  setText('resortTodayHours', (data && data.hours) || park.defaultHours);
  setText('resortEarlyEntry', park.earlyEntry);
  const rides = (data && data.rides) || SAMPLE_RIDES[park.id] || [];
  const openRides = rides.filter((r) => r.status === 'OPERATING' && typeof r.wait === 'number');

  // Prefer user's pinned favorite ride for this park if open
  const pinnedTop = openRides
    .filter((r) => isRidePinned(park.id, r.name))
    .sort((a, b) => b.wait - a.wait)[0];
  const top = pinnedTop || [...openRides].sort((a, b) => b.wait - a.wait)[0];

  if (top) {
    setText('resortThirdLabel', pinnedTop ? '★ Pinned Favorite Wait' : 'Featured Wait');
    setText('resortThirdValue', `${top.name} • ${top.wait} min`);
  } else {
    setText('resortThirdLabel', 'Special Event');
    setText('resortThirdValue', park.specialEvent);
  }
}

export async function showResortPark(idx, animate = true) {
  appState.resortParkIdx = (idx + PARKS.length) % PARKS.length;
  const park = PARKS[appState.resortParkIdx];

  // 1. Cross-fade the full-viewport scenic SVG layer immediately
  PARKS.forEach((p, i) => {
    const el = getEl(`park-scene-${p.key}`);
    if (el) el.classList.toggle('active', i === appState.resortParkIdx);
  });
  renderParkIconStrip();
  updateWeatherDisplays();
  refreshResortSky(false);
  syncAmbientAudio();
  tickerIdx = 0;
  renderResortTicker(false);

  const textEls = [getEl('resortHeadlineWrap'), getEl('resortHoursBlock'), getEl('resortWeatherCard')].filter(Boolean);
  if (animate) textEls.forEach((el) => el.classList.add('fading'));

  // 2. Immediately populate cached/fallback text so UI NEVER stalls
  const initialData = appState.parkDataCache[park.id] || {
    hours: park.defaultHours,
    rides: SAMPLE_RIDES[park.id] || []
  };
  const reveal = (d) => {
    applyResortParkText(park, d);
    requestAnimationFrame(() => textEls.forEach((el) => el.classList.remove('fading')));
  };
  if (animate) setTimeout(() => reveal(initialData), 140);
  else reveal(initialData);

  // 3. Refresh with live API data in background if not freshly cached
  const liveData = await getParkLiveInfo(park);
  checkWaitAlerts(park, liveData.rides);
  if (PARKS[appState.resortParkIdx].id === park.id) {
    applyResortParkText(park, liveData);
    renderResortTicker(false);
  }
}

export function restartResortCycleTimer() {
  if (resortCycleTimer) clearInterval(resortCycleTimer);
  const dot = getEl('resortCycleDot');
  if (appState.isAutoCycleOn && appState.settings.cycleSpeed > 0) {
    if (dot) dot.className = 'w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]';
    setText('resortCycleLabel', `AUTO • ${appState.settings.cycleSpeed}s`);
    resortCycleTimer = setInterval(() => {
      if (appState.currentView === 'resort' && !appState.isModalOpen && appState.isAutoCycleOn) {
        showResortPark(appState.resortParkIdx + 1, true);
      }
    }, appState.settings.cycleSpeed * 1000);
  } else {
    if (dot) dot.className = 'w-2 h-2 rounded-full bg-slate-400';
    setText('resortCycleLabel', 'PAUSED');
  }
}

export function initResortView() {
  getEl('resortPrevParkBtn')?.addEventListener('click', () => showResortPark(appState.resortParkIdx - 1, true));
  getEl('resortNextParkBtn')?.addEventListener('click', () => showResortPark(appState.resortParkIdx + 1, true));
  getEl('resortCycleToggleBtn')?.addEventListener('click', () => {
    appState.isAutoCycleOn = !appState.isAutoCycleOn;
    restartResortCycleTimer();
  });
  getEl('resortFinaleBtn')?.addEventListener('click', () => {
    triggerFireworksFinale(15000);
    showResortToast('🎆 FIREWORKS FINALE', 'Enjoy a 15-second Disney Resort Fireworks Finale!', 5500);
  });
  startResortTicker();
}
