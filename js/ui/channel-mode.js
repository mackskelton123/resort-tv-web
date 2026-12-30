/**
 * Hands-Free Resort TV Channel / Screensaver Auto-Rotate Mode
 * Gently rotates: RESORT (2 parks) -> PARKS -> RIVERSIDE -> VACATION -> RESORT
 * Ideal for Google TV living-room display & 10.4" Galaxy Tab S6 Lite tabletop frame.
 */
import { appState, saveSettings } from '../state.js?v=20261228v31';
import { getEl, setText } from '../utils/dom.js?v=20261228v31';

const CHANNEL_SEQUENCE = [
  { view: 'resort', durationMs: 26000 },
  { view: 'parks', durationMs: 18000 },
  { view: 'riverside', durationMs: 20000 },
  { view: 'vacation', durationMs: 16000 }
];

let channelTimer = null;
let stepIdx = 0;
let switchViewFn = null;

function clearChannelTimer() {
  if (channelTimer) {
    clearTimeout(channelTimer);
    channelTimer = null;
  }
}

export function updateChannelModeUI() {
  const on = Boolean(appState.settings.channelMode);
  const resortBtn = getEl('resortChannelModeBtn');
  if (resortBtn) {
    resortBtn.className = on
      ? 'tv-focusable px-3 py-1.5 rounded-full bg-[#F5C542] text-[#07142e] border border-[#F5C542] text-[11px] sm:text-xs font-extrabold tracking-wider flex items-center gap-1.5 cursor-pointer shadow-[0_0_14px_rgba(245,197,66,0.6)]'
      : 'tv-focusable px-3 py-1.5 rounded-full bg-black/40 hover:bg-black/60 border border-white/25 text-[11px] sm:text-xs font-semibold tracking-wider text-white flex items-center gap-1.5 cursor-pointer';
  }
  setText('resortChannelModeLabel', on ? 'TV CHANNEL: ON' : 'TV CHANNEL');

  const hdrPill = getEl('hdrChannelPill');
  if (hdrPill) hdrPill.classList.toggle('hidden', !on);
}

function scheduleNextHop() {
  clearChannelTimer();
  if (!appState.settings.channelMode || !switchViewFn) return;

  const currentStep = CHANNEL_SEQUENCE[stepIdx % CHANNEL_SEQUENCE.length];
  channelTimer = setTimeout(() => {
    if (!appState.settings.channelMode) return;
    // Never interrupt settings modal or active Terrace YouTube playback
    if (appState.isModalOpen || appState.terraceVideoActive) {
      scheduleNextHop();
      return;
    }
    stepIdx = (stepIdx + 1) % CHANNEL_SEQUENCE.length;
    const next = CHANNEL_SEQUENCE[stepIdx];
    switchViewFn(next.view);
    scheduleNextHop();
  }, currentStep.durationMs);
}

export function setChannelMode(enabled) {
  saveSettings({ channelMode: Boolean(enabled) });
  updateChannelModeUI();
  clearChannelTimer();
  if (enabled) {
    const idx = CHANNEL_SEQUENCE.findIndex((s) => s.view === appState.currentView);
    stepIdx = idx >= 0 ? idx : 0;
    scheduleNextHop();
  }
}

export function toggleChannelMode() {
  setChannelMode(!appState.settings.channelMode);
}

export function initChannelMode(switchView) {
  switchViewFn = switchView;
  getEl('resortChannelModeBtn')?.addEventListener('click', toggleChannelMode);
  getEl('hdrChannelPill')?.addEventListener('click', () => setChannelMode(false));
  updateChannelModeUI();
  if (appState.settings.channelMode) {
    scheduleNextHop();
  }
}
