/**
 * VIP View — Main Street Bandstand Mixer + 2-Screen Multiview
 */
import { PARKS } from '../config/parks.js';
import { appState, saveSettings } from '../state.js';
import { getEl, setText, escapeHtml } from '../utils/dom.js';
import { mainStreetEngine } from '../audio/audio-manager.js';
import { getParkLiveInfo } from '../services/themeparks.js';
import { restartResortCycleTimer } from './resort-view.js';

export async function renderVipMultiview() {
  const cyc = getEl('vipCycleSelect');
  if (cyc) cyc.value = String(appState.settings.cycleSpeed);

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

  const bindMixer = (id, valId, fn) => {
    getEl(id)?.addEventListener('input', (e) => {
      const v = Number(e.target.value);
      setText(valId, `${Math.round(v * 100)}%`);
      fn(v);
    });
  };
  bindMixer('mixMaster', 'mixMasterVal', (v) => mainStreetEngine.setMasterVolume(v));
  bindMixer('mixPiano', 'mixPianoVal', (v) => mainStreetEngine.setChannelVolume('piano', v));
  bindMixer('mixBass', 'mixBassVal', (v) => mainStreetEngine.setChannelVolume('bass', v));
  bindMixer('mixCalliope', 'mixCalliopeVal', (v) => mainStreetEngine.setChannelVolume('calliope', v));
  bindMixer('mixPerc', 'mixPercVal', (v) => mainStreetEngine.setChannelVolume('percussion', v));
}
