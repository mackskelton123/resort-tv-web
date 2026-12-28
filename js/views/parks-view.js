/**
 * PARKS View — Live ThemeParks.wiki Wait Times Dashboard + Park-Themed Hero Banner
 */
import { PARKS, PARK_THEMES } from '../config/parks.js';
import { appState } from '../state.js';
import { getEl, setText, escapeHtml } from '../utils/dom.js';
import { getParkLiveInfo } from '../services/themeparks.js';
import { updateWeatherDisplays } from '../services/weather.js';

export function renderParksTabBar() {
  const bar = getEl('parksTabBar');
  if (!bar) return;
  bar.innerHTML = '';
  PARKS.forEach((p, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `tv-focusable shrink-0 px-3 py-1.5 rounded-xl text-xs sm:text-sm font-bold border transition-all cursor-pointer ${
      i === appState.parksTabIdx
        ? 'bg-[#F5C542] text-[#081633] border-[#F5C542]'
        : 'bg-[#081633]/80 text-blue-100 border-white/15 hover:bg-white/15'
    }`;
    b.textContent = `${p.icon} ${p.short}`;
    b.addEventListener('click', () => {
      appState.parksTabIdx = i;
      renderParksTabBar();
      loadParksDashboard(false);
    });
    bar.appendChild(b);
  });
}

export async function loadParksDashboard(force = false) {
  const park = PARKS[appState.parksTabIdx];
  setText('parksActiveTitle', park.name);
  setText('parksHeroIcon', park.icon);

  const hero = getEl('parksHeroBanner');
  if (hero) {
    hero.className = `relative overflow-hidden rounded-2xl px-4 sm:px-6 py-4 border shadow-2xl shrink-0 bg-gradient-to-r ${PARK_THEMES[park.key] || PARK_THEMES.mk}`;
  }
  updateWeatherDisplays();

  const grid = getEl('parksWaitGrid');
  if (!grid) return;

  const data = await getParkLiveInfo(park, force);
  setText('parksActiveHours', `Today: ${data.hours}`);

  const badge = getEl('parksDataBadge');
  if (badge) {
    badge.textContent = data.isFallback ? 'Sample Data' : 'Live API';
    badge.className = data.isFallback
      ? 'text-[10px] sm:text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-400/40'
      : 'text-[10px] sm:text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/25 text-emerald-300 border border-emerald-400/45';
  }

  const openWaits = data.rides
    .filter((r) => r.status === 'OPERATING' && typeof r.wait === 'number')
    .map((r) => r.wait);

  if (openWaits.length) {
    const avg = Math.round(openWaits.reduce((a, b) => a + b, 0) / openWaits.length);
    setText('parksStatAvg', `${avg}m`);
    setText('parksStatLow', `${Math.min(...openWaits)}m`);
    setText('parksStatHigh', `${Math.max(...openWaits)}m`);
  } else {
    setText('parksStatAvg', '--');
    setText('parksStatLow', '--');
    setText('parksStatHigh', '--');
  }

  const q = (getEl('parksSearchInput')?.value || '').trim().toLowerCase();
  const sortMode = getEl('parksSortSelect')?.value || 'wait-desc';
  const list = data.rides.filter((r) => !q || r.name.toLowerCase().includes(q));
  list.sort((a, b) => {
    const aw = a.status === 'OPERATING' && typeof a.wait === 'number' ? a.wait : -1;
    const bw = b.status === 'OPERATING' && typeof b.wait === 'number' ? b.wait : -1;
    if (sortMode === 'name') return a.name.localeCompare(b.name);
    if (sortMode === 'wait-asc') return (aw < 0 ? 9999 : aw) - (bw < 0 ? 9999 : bw);
    return bw - aw;
  });

  setText('parksRideCount', `${data.rides.filter((r) => r.status === 'OPERATING').length} of ${data.rides.length} Open`);

  grid.innerHTML = '';
  list.forEach((ride) => {
    let st = 'bg-slate-700/70 text-slate-300 border-slate-500/40';
    let barColor = 'bg-slate-500';
    let accentBorder = 'border-l-slate-500';
    let lbl = 'Closed';
    let sub = '';
    let pct = 0;

    if (ride.status === 'OPERATING') {
      if (typeof ride.wait === 'number') {
        lbl = `${ride.wait}`;
        sub = 'MIN';
        pct = Math.min(100, Math.max(8, Math.round((ride.wait / 90) * 100)));
        if (ride.wait <= 25) {
          st = 'bg-emerald-500/20 text-emerald-300 border-emerald-400/50';
          barColor = 'bg-emerald-400';
          accentBorder = 'border-l-emerald-400';
        } else if (ride.wait <= 55) {
          st = 'bg-amber-500/20 text-amber-300 border-amber-400/50';
          barColor = 'bg-amber-400';
          accentBorder = 'border-l-amber-400';
        } else {
          st = 'bg-rose-500/20 text-rose-300 border-rose-400/50';
          barColor = 'bg-rose-400';
          accentBorder = 'border-l-rose-400';
        }
      } else {
        lbl = 'Open';
        st = 'bg-emerald-500/20 text-emerald-300 border-emerald-400/40';
        barColor = 'bg-emerald-400';
        accentBorder = 'border-l-emerald-400';
        pct = 15;
      }
    }

    const card = document.createElement('div');
    card.className = `rounded-xl p-3.5 bg-gradient-to-br from-[#0e224d]/95 to-[#081533]/95 border border-white/12 border-l-4 ${accentBorder} flex items-center justify-between gap-3 shadow-lg`;
    card.innerHTML = `
      <div class="min-w-0 flex-1">
        <div class="text-sm sm:text-base font-bold text-white truncate">${escapeHtml(ride.name)}</div>
        <div class="flex items-center gap-2 mt-1">
          <span class="text-[11px] font-semibold ${ride.status === 'OPERATING' ? 'text-blue-200/80' : 'text-slate-400'}">${ride.status === 'OPERATING' ? '● Operating' : escapeHtml(ride.status)}</span>
        </div>
        <div class="w-full h-1.5 bg-white/10 rounded-full overflow-hidden mt-2">
          <div class="h-full ${barColor} rounded-full" style="width: ${pct}%"></div>
        </div>
      </div>
      <div class="shrink-0 min-w-[68px] h-[54px] px-2 rounded-xl border flex flex-col items-center justify-center ${st}">
        <span class="${sub ? 'text-2xl font-black leading-none tabular-nums' : 'text-xs font-extrabold uppercase'}">${lbl}</span>
        ${sub ? `<span class="text-[10px] font-bold tracking-widest opacity-85">${sub}</span>` : ''}
      </div>
    `;
    grid.appendChild(card);
  });
}

export function initParksView() {
  getEl('parksSearchInput')?.addEventListener('input', () => loadParksDashboard(false));
  getEl('parksSortSelect')?.addEventListener('change', () => loadParksDashboard(false));
  getEl('parksRefreshBtn')?.addEventListener('click', () => loadParksDashboard(true));
}
