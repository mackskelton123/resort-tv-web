/**
 * VIP View — Persisted Main Street Bandstand Mixer, One-Click Presets,
 * Riverside Audio Level & 2-Screen Multiview
 */
import { PARKS } from '../config/parks.js?v=20261228v17';
import { RESORT_MOODS, resolveActiveMood } from '../config/moods.js?v=20261228v17';
import { appState, saveSettings } from '../state.js?v=20261228v17';
import { getEl, setText, escapeHtml } from '../utils/dom.js?v=20261228v17';
import {
  mainStreetEngine,
  getMasterVolume,
  setMasterVolume,
  getRiversideVolume,
  setRiversideVolume,
  syncAmbientAudio,
  setMusicMood,
  setSleepTimer,
  updateSleepTimerUI
} from '../audio/audio-manager.js?v=20261228v17';
import { getParkLiveInfo } from '../services/themeparks.js?v=20261228v17';
import { restartResortCycleTimer } from './resort-view.js?v=20261228v17';
import { refreshResortSky } from '../fx/fx-director.js?v=20261228v17';
import { normalizeSkyOverride } from '../fx/sky-engine.js?v=20261228v17';
import { applySettingsUI } from '../ui/settings-modal.js?v=20261228v17';
import { replayMonorailSplash } from '../ui/splash.js?v=20261228v17';

const MIXER_PRESETS = {
  classic: { master: 0.75, piano: 0.85, bass: 0.85, calliope: 0.65, percussion: 0.55 },
  lobby: { master: 0.50, piano: 0.80, bass: 0.55, calliope: 0.30, percussion: 0.25 },
  parade: { master: 0.85, piano: 0.90, bass: 0.95, calliope: 0.90, percussion: 0.75 }
};

function applyMixerValues(m, persist = true) {
  const setSlider = (id, valId, val) => {
    const el = getEl(id);
    if (el) el.value = String(val);
    setText(valId, `${Math.round(val * 100)}%`);
  };

  setSlider('mixMaster', 'mixMasterVal', m.master);
  setSlider('vipMoodVol', 'vipMoodVolVal', m.master);
  setSlider('mixPiano', 'mixPianoVal', m.piano);
  setSlider('mixBass', 'mixBassVal', m.bass);
  setSlider('mixCalliope', 'mixCalliopeVal', m.calliope);
  setSlider('mixPerc', 'mixPercVal', m.percussion);

  mainStreetEngine.setMasterVolume(m.master);
  mainStreetEngine.setChannelVolume('piano', m.piano);
  mainStreetEngine.setChannelVolume('bass', m.bass);
  mainStreetEngine.setChannelVolume('calliope', m.calliope);
  mainStreetEngine.setChannelVolume('percussion', m.percussion);

  if (persist) {
    saveSettings({ mixer: m });
  }
}

export function renderVipMoodGrid() {
  const grid = getEl('vipMoodGrid');
  if (!grid) return;
  const setting = appState.settings.musicMood || 'auto';
  const resolved = resolveActiveMood(setting);

  grid.innerHTML = RESORT_MOODS.map((m) => {
    const isSelected = m.id === setting;
    const isResolvedNow = setting === 'auto' && m.id === resolved.id;
    const badge = isSelected
      ? `<span class="text-[9px] font-black uppercase px-2 py-0.5 rounded-full bg-[#F5C542] text-[#050d24]">ACTIVE</span>`
      : isResolvedNow
        ? `<span class="text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-emerald-400/25 text-emerald-200 border border-emerald-400/50">PLAYING</span>`
        : '';
    return `
      <button type="button" data-mood="${escapeHtml(m.id)}" class="vip-mood-btn tv-focusable text-left p-3 rounded-xl border transition-all cursor-pointer ${
        isSelected
          ? 'bg-[#F5C542]/18 border-[#F5C542] shadow-[0_0_18px_rgba(245,197,66,0.28)]'
          : isResolvedNow
            ? 'bg-emerald-500/10 border-emerald-400/45 hover:bg-white/10'
            : 'bg-white/5 border-white/12 hover:bg-white/12'
      }">
        <div class="flex items-center justify-between gap-1.5 mb-1">
          <span class="text-lg leading-none">${m.icon}</span>
          ${badge}
        </div>
        <div class="text-xs sm:text-sm font-extrabold text-white leading-tight">${escapeHtml(m.name)}</div>
        <div class="text-[11px] text-blue-200/75 leading-snug mt-0.5">${escapeHtml(m.subtitle)}</div>
      </button>
    `;
  }).join('');

  grid.querySelectorAll('.vip-mood-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      setMusicMood(btn.dataset.mood, true);
      renderVipMoodGrid();
    });
  });
}

export async function renderVipMultiview() {
  renderVipMoodGrid();
  const cyc = getEl('vipCycleSelect');
  if (cyc) cyc.value = String(appState.settings.cycleSpeed);
  const th = getEl('vipThemeSelect');
  if (th) th.value = appState.settings.theme || 'wdw-navy';
  const sky = getEl('vipSkyPreviewSelect');
  if (sky) sky.value = normalizeSkyOverride(appState.settings.skyOverride);

  const hrs = getEl('vipHoursList');
  if (hrs) {
    hrs.innerHTML = PARKS.map((p) => `
      <div class="flex items-center justify-between px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-sm">
        <span class="font-bold text-white">${p.icon} ${escapeHtml(p.name)}</span>
        <span class="font-semibold text-[#F5C542]">${escapeHtml(appState.parkDataCache[p.id]?.hours || p.defaultHours)}</span>
      </div>
    `).join('');
  }

  const ap = PARKS[appState.resortParkIdx];
  setText('vipTopParkName', ap.name);
  const d = await getParkLiveInfo(ap);
  const top = d.rides
    .filter((r) => r.status === 'OPERATING' && typeof r.wait === 'number')
    .sort((a, b) => b.wait - a.wait)
    .slice(0, 6);

  const listEl = getEl('vipTopWaitsList');
  if (listEl) {
    listEl.innerHTML = top.map((r) => `
      <div class="flex items-center justify-between px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-sm">
        <span class="font-semibold text-white truncate pr-2">${escapeHtml(r.name)}</span>
        <span class="font-black text-emerald-300 shrink-0">${r.wait} min</span>
      </div>
    `).join('');
  }
}

export function initVipView() {
  // Restore persisted mixer settings into sliders
  applyMixerValues(appState.settings.mixer, false);
  renderVipMoodGrid();
  window.addEventListener('resort:mood-updated', renderVipMoodGrid);

  const mVol = getMasterVolume();
  const moodVolEl = getEl('vipMoodVol');
  if (moodVolEl) moodVolEl.value = String(mVol);
  setText('vipMoodVolVal', `${Math.round(mVol * 100)}%`);
  moodVolEl?.addEventListener('input', (e) => {
    setMasterVolume(Number(e.target.value));
  });

  const rivVol = getRiversideVolume();
  const rivEl = getEl('mixRiverside');
  if (rivEl) rivEl.value = String(rivVol);
  setText('mixRiversideVal', `${Math.round(rivVol * 100)}%`);

  getEl('vipTrackSelect')?.addEventListener('change', (e) => mainStreetEngine.setTrack(Number(e.target.value)));

  getEl('vipAutoRotateBtn')?.addEventListener('click', (e) => {
    mainStreetEngine.autoRotate = !mainStreetEngine.autoRotate;
    e.currentTarget.textContent = `Auto-Rotate: ${mainStreetEngine.autoRotate ? 'ON' : 'OFF'}`;
  });

  getEl('vipCycleSelect')?.addEventListener('change', (e) => {
    const s = Number(e.target.value);
    saveSettings({ cycleSpeed: s });
    appState.isAutoCycleOn = s > 0;
    restartResortCycleTimer();
  });

  document.querySelectorAll('.vip-preset-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const preset = MIXER_PRESETS[btn.dataset.preset];
      if (preset) applyMixerValues(preset, true);
    });
  });

  const bindMixer = (id, valId, key, fn) => {
    getEl(id)?.addEventListener('input', (e) => {
      const v = Number(e.target.value);
      setText(valId, `${Math.round(v * 100)}%`);
      fn(v);
      saveSettings({ mixer: { [key]: v } });
    });
  };

  getEl('mixMaster')?.addEventListener('input', (e) => {
    setMasterVolume(Number(e.target.value));
  });
  bindMixer('mixPiano', 'mixPianoVal', 'piano', (v) => mainStreetEngine.setChannelVolume('piano', v));
  bindMixer('mixBass', 'mixBassVal', 'bass', (v) => mainStreetEngine.setChannelVolume('bass', v));
  bindMixer('mixCalliope', 'mixCalliopeVal', 'calliope', (v) => mainStreetEngine.setChannelVolume('calliope', v));
  bindMixer('mixPerc', 'mixPercVal', 'percussion', (v) => mainStreetEngine.setChannelVolume('percussion', v));

  getEl('mixRiverside')?.addEventListener('input', (e) => {
    setRiversideVolume(Number(e.target.value));
  });

  // Cozy Layered Ambient Soundscapes (Rain, Bayou Crickets, Lagoon Breeze)
  const amb = appState.settings.ambient || { rain: 0, crickets: 0, breeze: 0, autoRain: true };
  const restoreAmb = (id, valId, val) => {
    const el = getEl(id);
    if (el) el.value = String(val);
    setText(valId, `${Math.round(val * 100)}%`);
  };
  restoreAmb('ambRain', 'ambRainVal', amb.rain || 0);
  restoreAmb('ambCrickets', 'ambCricketsVal', amb.crickets || 0);
  restoreAmb('ambBreeze', 'ambBreezeVal', amb.breeze || 0);

  const updateAutoRainBtn = () => {
    const btn = getEl('ambAutoRainBtn');
    if (!btn) return;
    const on = Boolean(appState.settings.ambient?.autoRain);
    btn.textContent = on ? '🌧️ Auto-Rain w/ Weather: ON' : '🌧️ Auto-Rain w/ Weather: OFF';
    btn.className = on
      ? 'tv-focusable px-3 py-1.5 rounded-xl bg-sky-500/25 border border-sky-400/50 text-sky-200 font-bold text-xs cursor-pointer'
      : 'tv-focusable px-3 py-1.5 rounded-xl bg-white/10 border border-white/20 text-blue-100 font-bold text-xs cursor-pointer';
  };
  updateAutoRainBtn();

  const bindAmbient = (id, valId, key) => {
    getEl(id)?.addEventListener('input', (e) => {
      const v = Number(e.target.value);
      setText(valId, `${Math.round(v * 100)}%`);
      saveSettings({ ambient: { [key]: v } });
      syncAmbientAudio();
    });
  };
  bindAmbient('ambRain', 'ambRainVal', 'rain');
  bindAmbient('ambCrickets', 'ambCricketsVal', 'crickets');
  bindAmbient('ambBreeze', 'ambBreezeVal', 'breeze');

  getEl('ambAutoRainBtn')?.addEventListener('click', () => {
    const cur = Boolean(appState.settings.ambient?.autoRain);
    saveSettings({ ambient: { autoRain: !cur } });
    updateAutoRainBtn();
    syncAmbientAudio();
  });

  // Quick Theme, Sky/Weather Preview & Monorail Welcome Replay
  const themeSel = getEl('vipThemeSelect');
  if (themeSel) {
    themeSel.value = appState.settings.theme || 'wdw-navy';
    themeSel.addEventListener('change', (e) => {
      saveSettings({ theme: e.target.value });
      applySettingsUI();
    });
  }

  const skySel = getEl('vipSkyPreviewSelect');
  if (skySel) {
    skySel.value = normalizeSkyOverride(appState.settings.skyOverride);
    skySel.addEventListener('change', (e) => {
      saveSettings({ skyOverride: e.target.value });
      refreshResortSky(true);
      syncAmbientAudio();
    });
  }

  getEl('vipReplayMonorailBtn')?.addEventListener('click', () => {
    replayMonorailSplash();
  });

  // Cozy Sleep Timer buttons (Off / 30m / 60m / 90m)
  document.querySelectorAll('.vip-sleep-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      setSleepTimer(Number(btn.dataset.sleep || 0));
    });
  });
  updateSleepTimerUI();
}
