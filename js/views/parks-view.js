/**
 * PARKS 2.0 View â€” Live Wait Times, Wait-Time Trends, Lightning Lane Badges,
 * Pinned Favorites (â˜…), Low-Wait Alert Thresholds (ðŸ””) & Live Showtimes
 */
import { PARKS, PARK_THEMES } from '../config/parks.js?v=20261228v41';
import { PARK_DINING } from '../config/dining.js?v=20261228v41';
import { isIndoorRide, RAINY_DAY_LOUNGES } from '../config/indoor-rides.js?v=20261228v41';
import {
  appState,
  isRidePinned,
  togglePinnedRide,
  isSnackSaved,
  toggleSavedSnack,
  getRideAlertThreshold,
  cycleRideAlertThreshold
} from '../state.js?v=20261228v41';
import { getEl, setText, escapeHtml } from '../utils/dom.js?v=20261228v41';
import { getParkLiveInfo } from '../services/themeparks.js?v=20261228v41';
import { updateWeatherDisplays, weatherCache } from '../services/weather.js?v=20261228v41';
import { refreshResortSky } from '../fx/fx-director.js?v=20261228v41';
import { checkWaitAlerts } from '../ui/alerts.js?v=20261228v41';
import { playPinChime } from '../audio/sfx-engine.js?v=20261228v41';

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

function updateSubTabButtons() {
  document.querySelectorAll('.parks-subtab-btn').forEach((btn) => {
    const active = btn.dataset.subtab === appState.parksSubTab;
    btn.className = active
      ? 'parks-subtab-btn tv-focusable px-3 py-1 rounded-lg text-xs font-extrabold bg-[#F5C542] text-[#081633] cursor-pointer'
      : 'parks-subtab-btn tv-focusable px-3 py-1 rounded-lg text-xs font-bold bg-white/10 hover:bg-white/20 text-blue-100 cursor-pointer';
  });
}

function renderGamePlanGrid(grid, park, data) {
  grid.innerHTML = '';
  const open = (data.rides || [])
    .filter((r) => r.status === 'OPERATING' && typeof r.wait === 'number')
    .sort((a, b) => a.wait - b.wait);

  const rideNow = open[0] || null;
  const rideSecond = open[1] || null;
  const peakRide = open.length ? open[open.length - 1] : null;
  const snacks = PARK_DINING[park.key] || [];
  const favSnack = snacks.find((s) => isSnackSaved(s.id)) || snacks[0] || null;
  const nextShow = (data.shows || [])[0] || null;

  setText('parksRideCount', `Live Smart Strategy for ${park.short}`);

  const cards = [
    {
      border: 'border-l-emerald-400',
      tag: 'âš¡ RIDE RIGHT NOW',
      tagCls: 'bg-emerald-500/20 text-emerald-300 border-emerald-400/40',
      title: rideNow ? `${rideNow.name} (${rideNow.wait} min)` : 'Check Open Attractions',
      detail: rideSecond
        ? `Best low-wait value right now! Follow it up with ${rideSecond.name} (${rideSecond.wait} min) for a smooth back-to-back run.`
        : 'Great time to knock out short-line classics while crowds are elsewhere.'
    },
    {
      border: 'border-l-rose-400',
      tag: 'â³ SAVE FOR LATER',
      tagCls: 'bg-rose-500/20 text-rose-300 border-rose-400/40',
      title: peakRide ? `${peakRide.name} (${peakRide.wait} min)` : 'Headline Attraction',
      detail: 'Currently at peak standby waitâ€”revisit during the parade, fireworks, or final 45 minutes before park close for a much shorter queue!'
    },
    {
      border: 'border-l-[#F5C542]',
      tag: 'ðŸ¥¨ MUST-TRY SNACK BREAK',
      tagCls: 'bg-[#F5C542]/20 text-[#F5C542] border-[#F5C542]/45',
      title: favSnack ? favSnack.name : 'Iconic Park Treat',
      detail: favSnack ? `ðŸ“ ${favSnack.loc} â€” ${favSnack.desc}` : 'Take a cozy shaded snack break and hydrate!'
    },
    {
      border: 'border-l-sky-400',
      tag: 'ðŸŽ­ NEXT SHOW & EVENING',
      tagCls: 'bg-sky-500/20 text-sky-200 border-sky-400/40',
      title: nextShow ? `${nextShow.name} (${nextShow.times?.[0] || 'Today'})` : park.specialEvent,
      detail: `Tonightâ€™s featured spectacular: ${park.specialEvent}. Grab a viewing spot 25â€“30 minutes early for the best view!`
    }
  ];

  cards.forEach((c) => {
    const el = document.createElement('div');
    el.className = `rounded-2xl p-4 bg-gradient-to-br from-[#0e1a42]/95 to-[#060f29]/95 border border-white/15 border-l-4 ${c.border} shadow-lg space-y-2`;
    el.innerHTML = `
      <span class="inline-block text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${c.tagCls}">${c.tag}</span>
      <div class="text-base sm:text-lg font-extrabold text-white leading-snug">${escapeHtml(c.title)}</div>
      <p class="text-xs sm:text-sm text-blue-100/85 leading-relaxed">${escapeHtml(c.detail)}</p>
    `;
    grid.appendChild(el);
  });
}

function renderDiningGrid(grid, park, q) {
  grid.innerHTML = '';
  const allItems = PARK_DINING[park.key] || [];
  let items = allItems.filter((item) => {
    if (!q) return true;
    return `${item.name} ${item.loc} ${item.type} ${item.desc}`.toLowerCase().includes(q);
  });

  items = [...items].sort((a, b) => {
    const as = isSnackSaved(a.id) ? 1 : 0;
    const bs = isSnackSaved(b.id) ? 1 : 0;
    return bs - as;
  });

  setText('parksRideCount', `${items.length} Must-Try Dining & Snack Pick${items.length === 1 ? '' : 's'}`);

  if (!items.length) {
    grid.innerHTML = `
      <div class="col-span-full text-center py-10 text-blue-200/75 text-sm bg-[#081633]/60 rounded-2xl border border-white/10">
        No snacks or dining picks match your filter.
      </div>
    `;
    return;
  }

  items.forEach((item) => {
    const saved = isSnackSaved(item.id);
    const card = document.createElement('div');
    card.className = `rounded-xl p-4 bg-gradient-to-br from-[#0e1a42]/95 to-[#060f29]/95 border ${
      saved ? 'border-[#F5C542]/65' : 'border-white/15'
    } border-l-4 ${saved ? 'border-l-[#F5C542]' : 'border-l-amber-400/75'} shadow-lg flex flex-col justify-between gap-2.5`;

    card.innerHTML = `
      <div class="flex items-start justify-between gap-2">
        <div class="min-w-0">
          <div class="flex flex-wrap items-center gap-1.5 mb-1">
            <span class="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-amber-400/20 text-amber-200 border border-amber-300/35">${escapeHtml(item.type)}</span>
            <span class="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-white/10 text-blue-100">${escapeHtml(item.price)}</span>
          </div>
          <div class="text-sm sm:text-base font-extrabold text-white leading-snug">${escapeHtml(item.name)}</div>
          <div class="text-[11px] font-semibold text-[#F5C542]/90 mt-0.5">ðŸ“ ${escapeHtml(item.loc)}</div>
        </div>
        <button type="button" class="snack-save-btn tv-focusable shrink-0 px-2.5 py-1 rounded-lg text-[11px] font-extrabold border transition-all cursor-pointer ${
          saved
            ? 'bg-[#F5C542] text-[#050d24] border-[#F5C542]'
            : 'bg-white/10 text-blue-100 border-white/15 hover:bg-white/20'
        }">
          ${saved ? 'â˜… Must-Try' : 'â˜† Save'}
        </button>
      </div>
      <p class="text-xs text-blue-100/85 leading-relaxed">${escapeHtml(item.desc)}</p>
    `;

    card.querySelector('.snack-save-btn')?.addEventListener('click', () => {
      const nowSaved = toggleSavedSnack(item.id);
      if (nowSaved) playPinChime();
      loadParksDashboard(false);
    });

    grid.appendChild(card);
  });
}

function renderShowsGrid(grid, shows) {
  grid.innerHTML = '';
  if (!shows.length) {
    grid.innerHTML = `
      <div class="col-span-full text-center py-10 text-blue-200/75 text-sm bg-[#081633]/60 rounded-2xl border border-white/10">
        No scheduled showtimes posted right now for this park.
      </div>
    `;
    return;
  }

  shows.forEach((show) => {
    const card = document.createElement('div');
    card.className = 'rounded-xl p-4 bg-gradient-to-br from-[#0e1a42]/95 to-[#060f29]/95 border border-white/15 border-l-4 border-l-[#F5C542] shadow-lg flex flex-col justify-between gap-2.5';
    const timesHtml = show.times
      .map(
        (t, idx) =>
          `<span class="px-2.5 py-1 rounded-lg text-xs font-extrabold tabular-nums ${
            idx === 0
              ? 'bg-[#F5C542]/25 text-[#F5C542] border border-[#F5C542]/50'
              : 'bg-white/10 text-blue-100 border border-white/10'
          }">${escapeHtml(t)}</span>`
      )
      .join('');

    card.innerHTML = `
      <div class="flex items-start justify-between gap-2">
        <div class="text-sm sm:text-base font-extrabold text-white leading-snug">ðŸŽ­ ${escapeHtml(show.name)}</div>
        <span class="shrink-0 text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/35">Today</span>
      </div>
      <div class="flex flex-wrap gap-1.5">${timesHtml}</div>
    `;
    grid.appendChild(card);
  });
}

export async function loadParksDashboard(force = false) {
  const park = PARKS[appState.parksTabIdx];
  setText('parksActiveTitle', park.name);
  setText('parksHeroIcon', park.icon);
  updateSubTabButtons();

  const hero = getEl('parksHeroBanner');
  if (hero) {
    hero.className = `relative overflow-hidden rounded-2xl px-4 sm:px-6 py-4 border shadow-2xl shrink-0 bg-gradient-to-r ${PARK_THEMES[park.key] || PARK_THEMES.mk}`;
  }
  updateWeatherDisplays();
  refreshResortSky(false);

  const grid = getEl('parksWaitGrid');
  if (!grid) return;

  const data = await getParkLiveInfo(park, force);
  checkWaitAlerts(park, data.rides);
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

  const w = weatherCache[park.region] || weatherCache.orl;
  const ov = appState.settings.skyOverride || 'auto';
  const isRainyNow = ov === 'rain' || ov === 'storm' || w.conditionKind === 'rain' || w.conditionKind === 'storm' || w.rain >= 45;
  const rainyAlert = getEl('parksRainyAlertBtn');
  if (rainyAlert) {
    rainyAlert.classList.toggle('hidden', !isRainyNow || appState.parksSubTab === 'rainy');
  }

  const q = (getEl('parksSearchInput')?.value || '').trim().toLowerCase();
  const pinnedCount = data.rides.filter((r) => isRidePinned(park.id, r.name)).length;
  const savedSnacksCount = (PARK_DINING[park.key] || []).filter((s) => isSnackSaved(s.id)).length;
  setText('parksPinnedCount', pinnedCount ? `â˜… Pinned (${pinnedCount})` : 'â˜… Pinned');
  setText('parksShowsCount', `ðŸŽ­ Shows (${(data.shows || []).length})`);
  setText('parksDiningCount', savedSnacksCount ? `ðŸ¥¨ Dining (${savedSnacksCount}â˜…)` : 'ðŸ¥¨ Dining');

  if (appState.parksSubTab === 'plan') {
    renderGamePlanGrid(grid, park, data);
    return;
  }

  if (appState.parksSubTab === 'dining') {
    renderDiningGrid(grid, park, q);
    return;
  }

  if (appState.parksSubTab === 'shows') {
    const filteredShows = (data.shows || []).filter((s) => !q || s.name.toLowerCase().includes(q));
    setText('parksRideCount', `${filteredShows.length} Live Show${filteredShows.length === 1 ? '' : 's'} Today`);
    renderShowsGrid(grid, filteredShows);
    return;
  }

  const sortMode = getEl('parksSortSelect')?.value || 'wait-desc';
  let list = data.rides.filter((r) => !q || r.name.toLowerCase().includes(q));
  if (appState.parksSubTab === 'pinned') {
    list = list.filter((r) => isRidePinned(park.id, r.name));
  } else if (appState.parksSubTab === 'rainy') {
    list = list
      .filter((r) => isIndoorRide(park.key, r.name))
      .sort((a, b) => {
        const aw = a.status === 'OPERATING' && typeof a.wait === 'number' ? a.wait : 9999;
        const bw = b.status === 'OPERATING' && typeof b.wait === 'number' ? b.wait : 9999;
        return aw - bw;
      });
  } else if (appState.parksSubTab === 'best') {
    list = list
      .filter((r) => r.status === 'OPERATING' && typeof r.wait === 'number')
      .map((r) => {
        let score = 100 - r.wait;
        let reason = 'âœ¨ Great Wait Now';
        if (r.wait <= 15) { score += 35; reason = 'âš¡ Walk-On Gem'; }
        else if (r.trend === 'down' && r.delta < 0) { score += 28; reason = `ðŸ“‰ Dropping (${r.delta}m)`; }
        else if (r.wait <= 30) { score += 16; reason = 'âœ¨ Short Line Now'; }
        if (r.ll) score += 10;
        return { ...r, _bestScore: score, _bestReason: reason };
      })
      .sort((a, b) => b._bestScore - a._bestScore)
      .slice(0, 6);
  }

  if (appState.parksSubTab !== 'best' && appState.parksSubTab !== 'rainy') {
    list.sort((a, b) => {
      const ap = isRidePinned(park.id, a.name) ? 1 : 0;
      const bp = isRidePinned(park.id, b.name) ? 1 : 0;
      if (ap !== bp) return bp - ap;

      const aw = a.status === 'OPERATING' && typeof a.wait === 'number' ? a.wait : -1;
      const bw = b.status === 'OPERATING' && typeof b.wait === 'number' ? b.wait : -1;
      if (sortMode === 'name') return a.name.localeCompare(b.name);
      if (sortMode === 'wait-asc') return (aw < 0 ? 9999 : aw) - (bw < 0 ? 9999 : bw);
      return bw - aw;
    });
  }

  setText(
    'parksRideCount',
    appState.parksSubTab === 'best'
      ? `Top ${list.length} Must-Do Low Waits Right Now`
      : appState.parksSubTab === 'rainy'
        ? `â˜‚ï¸ ${list.length} Indoor / Covered Attractions (Shortest First)`
        : `${data.rides.filter((r) => r.status === 'OPERATING').length} of ${data.rides.length} Open`
  );

  grid.innerHTML = '';
  if (appState.parksSubTab === 'rainy') {
    const tipBanner = document.createElement('div');
    tipBanner.className = 'col-span-full rounded-xl px-4 py-3 bg-sky-500/15 border border-sky-400/40 text-xs sm:text-sm font-semibold text-sky-100 flex items-center gap-2';
    tipBanner.innerHTML = `<span class="text-lg">â˜‚ï¸</span><span>${escapeHtml(RAINY_DAY_LOUNGES[park.key] || 'Enjoy 100% indoor & covered attractions while the Florida shower passes!')}</span>`;
    grid.appendChild(tipBanner);
  }
  if (!list.length) {
    grid.innerHTML = `
      <div class="col-span-full text-center py-10 text-blue-200/75 text-sm bg-[#081633]/60 rounded-2xl border border-white/10">
        ${appState.parksSubTab === 'pinned' ? 'No pinned rides for this park yet. Tap â˜… on any attraction to pin it here & set Low-Wait Alerts!' : 'No attractions match your filter.'}
      </div>
    `;
    return;
  }

  list.forEach((ride) => {
    const pinned = isRidePinned(park.id, ride.name);
    const alertMin = pinned ? getRideAlertThreshold(park.id, ride.name) : 0;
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

    let trendBadge = '';
    if (ride.trend === 'up' && ride.delta > 0) {
      trendBadge = `<span class="text-[10px] font-extrabold px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-300 border border-rose-400/30">â–² +${ride.delta}m</span>`;
    } else if (ride.trend === 'down' && ride.delta < 0) {
      trendBadge = `<span class="text-[10px] font-extrabold px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">â–¼ ${ride.delta}m</span>`;
    }

    const bestBadge = ride._bestReason
      ? `<span class="text-[10px] font-black px-1.5 py-0.5 rounded bg-emerald-400/20 text-emerald-200 border border-emerald-400/45">${escapeHtml(ride._bestReason)}</span>`
      : '';
    const llBadge = ride.ll
      ? `<span class="text-[10px] font-extrabold px-1.5 py-0.5 rounded bg-sky-500/20 text-sky-200 border border-sky-400/35">âš¡ ${escapeHtml(ride.ll)}</span>`
      : '';
    const srBadge = ride.sr
      ? `<span class="text-[10px] font-bold px-1.5 py-0.5 rounded bg-purple-500/20 text-purple-200 border border-purple-400/30">SR</span>`
      : '';
    const alertBtn = pinned
      ? `<button type="button" class="alert-ride-btn tv-focusable text-[10px] font-extrabold px-1.5 py-0.5 rounded border cursor-pointer transition-all ${
          alertMin > 0
            ? 'bg-[#F5C542]/25 text-[#F5C542] border-[#F5C542]/55'
            : 'bg-white/5 text-blue-200/70 border-white/15 hover:bg-white/15'
        }" title="Cycle Low-Wait Alert Threshold">${alertMin > 0 ? `ðŸ”” â‰¤${alertMin}m` : 'ðŸ”” Alert'}</button>`
      : '';

    const card = document.createElement('div');
    card.className = `rounded-xl p-3.5 bg-gradient-to-br from-[#0b193d]/95 to-[#060f29]/95 border ${
      pinned ? 'border-[#F5C542]/55' : 'border-white/12'
    } border-l-4 ${accentBorder} flex items-center justify-between gap-2.5 shadow-lg`;

    card.innerHTML = `
      <div class="min-w-0 flex-1">
        <div class="flex items-center gap-1.5">
          <button type="button" class="pin-ride-btn tv-focusable shrink-0 w-6 h-6 rounded-lg flex items-center justify-center text-sm transition-all cursor-pointer ${
            pinned ? 'text-[#F5C542] bg-[#F5C542]/15' : 'text-blue-200/45 hover:text-[#F5C542] hover:bg-white/10'
          }" title="${pinned ? 'Unpin Favorite' : 'Pin Favorite'}" aria-label="Pin ${escapeHtml(ride.name)}">
            ${pinned ? 'â˜…' : 'â˜†'}
          </button>
          <div class="text-sm sm:text-base font-bold text-white truncate">${escapeHtml(ride.name)}</div>
        </div>
        <div class="flex flex-wrap items-center gap-1.5 mt-1 pl-0.5">
          <span class="text-[11px] font-semibold ${ride.status === 'OPERATING' ? 'text-blue-200/80' : 'text-slate-400'}">${ride.status === 'OPERATING' ? 'â— Operating' : escapeHtml(ride.status)}</span>
          ${bestBadge}
          ${trendBadge}
          ${llBadge}
          ${srBadge}
          ${alertBtn}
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

    card.querySelector('.pin-ride-btn')?.addEventListener('click', () => {
      const nowPinned = togglePinnedRide(park.id, ride.name);
      if (nowPinned) playPinChime();
      loadParksDashboard(false);
    });

    card.querySelector('.alert-ride-btn')?.addEventListener('click', () => {
      cycleRideAlertThreshold(park.id, ride.name);
      loadParksDashboard(false);
    });

    grid.appendChild(card);
  });
}

export function initParksView() {
  getEl('parksSearchInput')?.addEventListener('input', () => loadParksDashboard(false));
  getEl('parksSortSelect')?.addEventListener('change', () => loadParksDashboard(false));
  getEl('parksRefreshBtn')?.addEventListener('click', () => loadParksDashboard(true));
  getEl('parksRainyAlertBtn')?.addEventListener('click', () => {
    appState.parksSubTab = 'rainy';
    loadParksDashboard(false);
  });
  document.querySelectorAll('.parks-subtab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      appState.parksSubTab = btn.dataset.subtab || 'rides';
      loadParksDashboard(false);
    });
  });
}
