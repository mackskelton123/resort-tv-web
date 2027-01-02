/**
 * 5-Day Park Weather Forecast & Smart Packing Tips Modal (Orlando & Anaheim)
 */
import { PARKS } from '../config/parks.js?v=20261228v41';
import { appState } from '../state.js?v=20261228v41';
import { getEl, setText, escapeHtml } from '../utils/dom.js?v=20261228v41';
import { weatherCache, getParkPackingTip } from '../services/weather.js?v=20261228v41';

let activeRegion = 'orl';

function renderWeatherModal() {
  const w = weatherCache[activeRegion] || weatherCache.orl;
  setText('wmLocation', w.loc);
  setText('wmCurrentIcon', w.icon);
  setText('wmCurrentTemp', `${w.temp}Â°F`);
  setText('wmCurrentCond', `${w.cond} â€¢ Humidity ${w.hum}% â€¢ Wind ${w.wind} mph`);
  setText('wmPackingTip', getParkPackingTip(w));
  setText('wmLiveBadge', w.isLive ? 'LIVE OPEN-METEO' : 'SAMPLE DATA');

  const orlBtn = getEl('wmTabOrl');
  const anaBtn = getEl('wmTabAna');
  if (orlBtn) {
    orlBtn.className = activeRegion === 'orl'
      ? 'tv-focusable px-3.5 py-1.5 rounded-xl bg-[#F5C542] text-[#050d24] font-extrabold text-xs cursor-pointer'
      : 'tv-focusable px-3.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-blue-100 font-bold text-xs cursor-pointer';
  }
  if (anaBtn) {
    anaBtn.className = activeRegion === 'ana'
      ? 'tv-focusable px-3.5 py-1.5 rounded-xl bg-[#F5C542] text-[#050d24] font-extrabold text-xs cursor-pointer'
      : 'tv-focusable px-3.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-blue-100 font-bold text-xs cursor-pointer';
  }

  const grid = getEl('wmDailyGrid');
  if (!grid) return;
  const days = w.daily || [];
  grid.innerHTML = days.map((d, idx) => `
    <div class="rounded-2xl p-3 text-center border ${
      idx === 0 ? 'bg-[#F5C542]/12 border-[#F5C542]/45' : 'bg-white/5 border-white/12'
    } flex flex-col items-center justify-between gap-1.5">
      <div>
        <div class="text-xs font-extrabold ${idx === 0 ? 'text-[#F5C542]' : 'text-white'} uppercase tracking-wider">${escapeHtml(d.label)}</div>
        <div class="text-[10px] text-blue-200/70">${escapeHtml(d.dateShort)}</div>
      </div>
      <div class="text-3xl leading-none my-1">${d.icon}</div>
      <div class="text-[11px] text-blue-100/90 font-semibold leading-tight">${escapeHtml(d.cond)}</div>
      <div class="text-sm font-black text-white tabular-nums">${d.hi}Â° <span class="text-blue-200/60 font-semibold">/ ${d.lo}Â°</span></div>
      <div class="text-[10px] font-bold text-sky-300">ðŸ’§ ${d.rain}%</div>
    </div>
  `).join('');
}

export function openWeatherModal(region) {
  if (region) {
    activeRegion = region;
  } else if (appState.currentView === 'parks') {
    activeRegion = PARKS[appState.parksTabIdx]?.region || 'orl';
  } else {
    activeRegion = PARKS[appState.resortParkIdx]?.region || 'orl';
  }
  appState.isModalOpen = true;
  renderWeatherModal();
  const m = getEl('weatherModal');
  if (m) {
    m.classList.remove('hidden');
    m.classList.add('flex');
  }
}

export function closeWeatherModal() {
  const m = getEl('weatherModal');
  if (!m || m.classList.contains('hidden')) return;
  m.classList.add('hidden');
  m.classList.remove('flex');
  appState.isModalOpen = false;
}

export function initWeatherModal() {
  getEl('hdrWeatherBtn')?.addEventListener('click', () => openWeatherModal());
  getEl('resortWeatherCard')?.addEventListener('click', () => openWeatherModal());
  getEl('parksWeatherBanner')?.addEventListener('click', () => openWeatherModal());
  getEl('closeWeatherX')?.addEventListener('click', closeWeatherModal);
  getEl('weatherModal')?.addEventListener('click', (e) => {
    if (e.target.id === 'weatherModal') closeWeatherModal();
  });
  getEl('wmTabOrl')?.addEventListener('click', () => {
    activeRegion = 'orl';
    renderWeatherModal();
  });
  getEl('wmTabAna')?.addEventListener('click', () => {
    activeRegion = 'ana';
    renderWeatherModal();
  });
  window.addEventListener('resort:weather-updated', () => {
    const m = getEl('weatherModal');
    if (m && !m.classList.contains('hidden')) renderWeatherModal();
  });
}
