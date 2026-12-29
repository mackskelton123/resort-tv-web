/**
 * VIP View — Persisted Main Street Bandstand Mixer, One-Click Presets,
 * Riverside Audio Level & 2-Screen Multiview
 */
import { PARKS } from '../config/parks.js?v=20261228v10';
import { appState, saveSettings } from '../state.js?v=20261228v10';
import { getEl, setText, escapeHtml } from '../utils/dom.js?v=20261228v10';
import {
  mainStreetEngine,
  getRiversideVolume,
  setRiversideVolume,
  syncAmbientAudio
} from '../audio/audio-manager.js?v=20261228v10';
import { getParkLiveInfo } from '../services/themeparks.js?v=20261228v10';
import { restartResortCycleTimer } from './resort-view.js?v=20261228v10';
import { refreshResortSky } from '../fx/fx-director.js?v=20261228v10';
import { applySettingsUI } from '../ui/settings-modal.js?v=20261228v10';
import { replayMonorailSplash } from '../ui/splash.js?v=20261228v10';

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

export async function renderVipMultiview() {
  const cyc = getEl('vipCycleSelect');
  if (cyc) cyc.value = String(appState.settings.cycleSpeed);
  const th = getEl('vipThemeSelect');
  if (th) th.value = appState.settings.theme || 'wdw-navy';
  const sky = getEl('vipSkyPreviewSelect');
  if (sky) sky.value = appState.settings.skyOverride || 'auto';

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

  bindMixer('mixMaster', 'mixMasterVal', 'master', (v) => mainStreetEngine.setMasterVolume(v));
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
    skySel.value = appState.settings.skyOverride || 'auto';
    skySel.addEventListener('change', (e) => {
      saveSettings({ skyOverride: e.target.value });
      refreshResortSky(true);
      syncAmbientAudio();
    });
  }

  getEl('vipReplayMonorailBtn')?.addEventListener('click', () => {
    replayMonorailSplash();
  });
}
