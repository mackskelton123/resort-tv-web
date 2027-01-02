/**
 * RESORT Home Screen View â€” 6 Cross-Fading Scenic Park Layers, Dynamic Sky Sync,
 * Authentic Resort TV Ticker & Auto-Cycle
 */
import { PARKS, SAMPLE_RIDES } from '../config/parks.js?v=20261228v41';
import { buildResortTickerItems } from '../config/resort-tips.js?v=20261228v41';
import { getHomeResort } from '../config/resorts.js?v=20261228v41';
import { appState, isRidePinned, saveSettings, markMickeyFound } from '../state.js?v=20261228v41';
import { HIDDEN_MICKEYS, getHiddenMickeyInfo } from '../scenes/hidden-mickeys.js?v=20261228v41';
import { getEl, setText, escapeHtml } from '../utils/dom.js?v=20261228v41';
import { buildParkSceneSVG } from '../scenes/park-scenes.js?v=20261228v41';
import { getParkLiveInfo } from '../services/themeparks.js?v=20261228v41';
import { updateWeatherDisplays, weatherCache } from '../services/weather.js?v=20261228v41';
import { refreshResortSky } from '../fx/fx-director.js?v=20261228v41';
import { triggerFireworksFinale } from '../fx/resort-sky.js?v=20261228v41';
import { checkWaitAlerts, showResortToast, showCharacterBubble } from '../ui/alerts.js?v=20261228v41';
import { syncAmbientAudio } from '../audio/audio-manager.js?v=20261228v41';
import { playHarpGlissando, playPixieSparkle, playPageantFanfare } from '../audio/sfx-engine.js?v=20261228v41';
import { triggerWaterPageant } from '../fx/water-pageant.js?v=20261228v41';
import { spawnPixieBurst } from '../fx/pixie-burst.js?v=20261228v41';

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
    setText('resortThirdLabel', pinnedTop ? 'â˜… Pinned Favorite Wait' : 'Featured Wait');
    setText('resortThirdValue', `${top.name} â€¢ ${top.wait} min`);
  } else {
    setText('resortThirdLabel', 'Special Event');
    setText('resortThirdValue', park.specialEvent);
  }
}

export function renderHotelGuidePanel() {
  const park = PARKS[appState.resortParkIdx] || PARKS[0];
  const data = appState.parkDataCache[park.id];
  const rides = data?.rides || SAMPLE_RIDES[park.id] || [];
  const w = weatherCache[park.region] || weatherCache.orl;

  setText('guideWeatherMini', `${w.icon} ${w.temp}Â°F â€¢ ${w.cond} (${w.rain}% rain)`);

  const hrsEl = getEl('guideHoursList');
  if (hrsEl) {
    hrsEl.innerHTML = PARKS.map((p, idx) => {
      const active = idx === appState.resortParkIdx;
      const hrs = appState.parkDataCache[p.id]?.hours || p.defaultHours;
      return `
        <div class="flex items-center justify-between gap-2 px-2 py-1 rounded-lg text-[11px] ${
          active ? 'bg-[#F5C542]/20 border border-[#F5C542]/50 text-white' : 'bg-white/5 text-blue-100/90'
        }">
          <span class="font-bold truncate">${p.icon} ${escapeHtml(p.short)}</span>
          <span class="font-extrabold text-[#F5C542] shrink-0 tabular-nums">${escapeHtml(hrs)}</span>
        </div>
      `;
    }).join('');
  }

  const waitsEl = getEl('guideWaitsList');
  if (waitsEl) {
    const open = rides
      .filter((r) => r.status === 'OPERATING' && typeof r.wait === 'number')
      .sort((a, b) => {
        const ap = isRidePinned(park.id, a.name) ? 1 : 0;
        const bp = isRidePinned(park.id, b.name) ? 1 : 0;
        if (ap !== bp) return bp - ap;
        return b.wait - a.wait;
      })
      .slice(0, 4);
    waitsEl.innerHTML = open.map((r) => {
      const pinned = isRidePinned(park.id, r.name);
      const badgeCls = r.wait <= 25 ? 'text-emerald-300' : r.wait <= 55 ? 'text-amber-300' : 'text-rose-300';
      return `
        <div class="flex items-center justify-between gap-2 px-2 py-1 rounded-lg bg-white/5 text-[11px]">
          <span class="font-semibold text-white truncate">${pinned ? 'â˜… ' : ''}${escapeHtml(r.name)}</span>
          <span class="font-black ${badgeCls} shrink-0 tabular-nums">${r.wait}m</span>
        </div>
      `;
    }).join('');
  }

  const home = getHomeResort(appState.settings.homeResort);
  setText('guideTipText', home.tip || `${park.short} Tonight: ${park.specialEvent}`);
}

export function applyHotelGuideMode() {
  const on = Boolean(appState.settings.hotelGuideMode);
  const guidePanel = getEl('resortHotelGuide');
  const weatherCard = getEl('resortWeatherCard');
  const btn = getEl('resortGuideBtn');

  if (guidePanel) guidePanel.classList.toggle('hidden', !on);
  if (weatherCard) weatherCard.classList.toggle('hidden', on);
  if (btn) {
    btn.className = on
      ? 'tv-focusable px-3 py-1.5 rounded-full bg-[#F5C542] text-[#050d24] border border-[#F5C542] text-[11px] sm:text-xs font-extrabold tracking-wider flex items-center gap-1 cursor-pointer shadow-[0_0_14px_rgba(245,197,66,0.5)]'
      : 'tv-focusable px-3 py-1.5 rounded-full bg-black/40 hover:bg-black/60 border border-white/25 text-[11px] sm:text-xs font-semibold tracking-wider text-white flex items-center gap-1 cursor-pointer';
  }
  if (on) renderHotelGuidePanel();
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
    renderHotelGuidePanel();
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
    renderHotelGuidePanel();
  }
}

export function restartResortCycleTimer() {
  if (resortCycleTimer) clearInterval(resortCycleTimer);
  const dot = getEl('resortCycleDot');
  if (appState.isAutoCycleOn && appState.settings.cycleSpeed > 0) {
    if (dot) dot.className = 'w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]';
    setText('resortCycleLabel', `AUTO â€¢ ${appState.settings.cycleSpeed}s`);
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
    playHarpGlissando();
    triggerFireworksFinale(15000);
    showResortToast('ðŸŽ† FIREWORKS FINALE', 'Enjoy a 15-second Disney Resort Fireworks Finale!', 5500);
  });
  getEl('resortPageantBtn')?.addEventListener('click', () => {
    if (appState.resortParkIdx !== 0) showResortPark(0, true);
    triggerWaterPageant(42000);
    playPageantFanfare();
    showResortToast('ðŸŒŠ ELECTRICAL WATER PAGEANT', 'Illuminated barges are gliding across Seven Seas Lagoon!', 6000);
  });
  getEl('resortGuideBtn')?.addEventListener('click', () => {
    const next = !Boolean(appState.settings.hotelGuideMode);
    saveSettings({ hotelGuideMode: next });
    applyHotelGuideMode();
  });

  // Interactive Tap-Anywhere Golden Pixie Dust & Sensational Six Speech Bubbles!
  getEl('view-resort')?.addEventListener('click', (e) => {
    if (e.target.closest('button, a, input, select, label, #resortHoursBlock, #resortWeatherCard, #resortHotelGuide, #resortTickerBar')) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width && rect.height) {
      spawnPixieBurst('resort', (e.clientX - rect.left) / rect.width, (e.clientY - rect.top) / rect.height);
    }
    const hits = document.elementsFromPoint ? document.elementsFromPoint(e.clientX, e.clientY) : [];
    let mickeyEl = null;
    let charEl = null;
    for (const h of hits) {
      if (!mickeyEl) {
        const hm = h.closest?.('[data-hidden-mickey]');
        if (hm && hm.closest('.park-scene-layer.active')) mickeyEl = hm;
      }
      if (!charEl) {
        const c = h.closest?.('[data-char]');
        if (c && c.closest('.park-scene-layer.active')) charEl = c;
      }
    }
    if (mickeyEl) {
      const mId = mickeyEl.getAttribute('data-hidden-mickey');
      const isNew = markMickeyFound(mId);
      const inner = mickeyEl.querySelector('g');
      if (inner) {
        inner.setAttribute('fill', '#F5C542');
        inner.setAttribute('opacity', '0.95');
      }
      const totalFound = (appState.settings.foundMickeys || []).length;
      const info = getHiddenMickeyInfo(mId);
      playHarpGlissando();
      window.dispatchEvent(new CustomEvent('resort:mickeys-updated'));
      if (totalFound >= HIDDEN_MICKEYS.length) {
        showResortToast('ðŸ† MASTER IMAGINEER!', `You found ALL ${HIDDEN_MICKEYS.length} Hidden Mickeys across every park & resort!`, 8000);
      } else {
        showResortToast(
          isNew ? 'ðŸ”Ž HIDDEN MICKEY FOUND!' : 'âœ¨ HIDDEN MICKEY!',
          `${info?.label || 'Park'} Hidden Mickey discovered! (${totalFound} / ${HIDDEN_MICKEYS.length} found)`,
          5500
        );
      }
    } else if (charEl) {
      showCharacterBubble(charEl.getAttribute('data-char'), e.clientX, e.clientY);
    } else {
      playPixieSparkle();
    }
  });

  applyHotelGuideMode();
  startResortTicker();
}
