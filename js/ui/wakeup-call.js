/**
 * Tabletop Disney Resort Wake-Up Call (Perfect for Galaxy Tab S6 Lite & Google TV!)
 * Triggers at user-selected morning time (or via instant Test button):
 *   1. Gently shifts to a warm Dawn Sunrise sky on RESORT
 *   2. Plays studio natural neural voice greeting (./assets/audio/wakeup-call.mp3)
 *   3. Starts Sunny Florida Morning Lyria soundtrack
 *   4. Displays cozy Good Morning Resort Card (Live Weather, Packing Tip, Park Hours & Countdown)
 */
import { PARKS } from '../config/parks.js?v=20261228v41';
import { getHomeResort } from '../config/resorts.js?v=20261228v41';
import { appState, saveSettings, getDefaultDateStr } from '../state.js?v=20261228v41';
import { getEl, setText } from '../utils/dom.js?v=20261228v41';
import { weatherCache, getParkPackingTip } from '../services/weather.js?v=20261228v41';
import { setMusicMood, syncActiveAudio } from '../audio/audio-manager.js?v=20261228v41';
import { refreshResortSky } from '../fx/fx-director.js?v=20261228v41';
import { playHarpGlissando } from '../audio/sfx-engine.js?v=20261228v41';

const WAKEUP_AUDIO_URL = './assets/audio/wakeup-call.mp3?v=20261228v29';

let wakeupAudioEl = null;
let lastFiredDateKey = '';
let switchViewCallback = null;
let savedPriorSkyOverride = null;

function format12Hour(hhmm) {
  const parts = String(hhmm || '07:00').split(':');
  let h = parseInt(parts[0], 10);
  const m = parseInt(parts[1], 10) || 0;
  if (isNaN(h)) h = 7;
  const ampm = h >= 12 ? 'PM' : 'AM';
  const h12 = h % 12 || 12;
  return `${h12}:${String(m).padStart(2, '0')} ${ampm}`;
}

export function updateWakeupHeaderUI() {
  const on = Boolean(appState.settings.wakeupEnabled);
  const timeStr = format12Hour(appState.settings.wakeupTime || '07:00');
  const pill = getEl('hdrWakeupPill');
  if (pill) {
    pill.textContent = `â° ${timeStr}`;
    pill.classList.toggle('hidden', !on);
  }
  const toggleBtn = getEl('vipWakeupToggleBtn');
  if (toggleBtn) {
    toggleBtn.textContent = on ? `ðŸŒ… Wake-Up Call: ON (${timeStr})` : 'ðŸŒ… Wake-Up Call: OFF';
    toggleBtn.className = on
      ? 'tv-focusable px-3 py-1.5 rounded-xl bg-amber-400/25 border border-amber-300/60 text-amber-100 font-extrabold text-xs cursor-pointer'
      : 'tv-focusable px-3 py-1.5 rounded-xl bg-white/10 border border-white/20 text-blue-100 font-bold text-xs cursor-pointer';
  }
  const timeInput = getEl('vipWakeupTime');
  if (timeInput && timeInput.value !== (appState.settings.wakeupTime || '07:00')) {
    timeInput.value = appState.settings.wakeupTime || '07:00';
  }
}

export function dismissWakeupOverlay() {
  appState.isModalOpen = false;
  const el = getEl('wakeupOverlay');
  if (el) {
    el.classList.add('hidden');
    el.classList.remove('flex');
  }
  if (wakeupAudioEl && !wakeupAudioEl.paused) {
    wakeupAudioEl.pause();
  }
  if (savedPriorSkyOverride !== null) {
    saveSettings({ skyOverride: savedPriorSkyOverride });
    savedPriorSkyOverride = null;
    refreshResortSky(true);
  }
}

export async function triggerWakeupCall(isTest = false) {
  if (switchViewCallback && appState.currentView !== 'resort') {
    switchViewCallback('resort');
  }

  // Temporarily shift into a warm golden Dawn sunrise sky while the Wake-Up card is open
  if (savedPriorSkyOverride === null) {
    savedPriorSkyOverride = appState.settings.skyOverride || 'auto';
  }
  saveSettings({ skyOverride: 'dawn', isMuted: false });
  refreshResortSky(true);

  // Switch background music to cheerful Sunny Florida Morning
  setMusicMood('sunny-morning', false);
  syncActiveAudio();

  // Populate Good Morning Wake-Up Card
  const home = getHomeResort(appState.settings.homeResort);
  const w = weatherCache[home.region || 'orl'] || weatherCache.orl;
  const mk = PARKS[0];
  const mkHours = appState.parkDataCache[mk.id]?.hours || mk.defaultHours;

  const p = (appState.settings.vacDate || getDefaultDateStr()).split('-');
  const target = new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]), 0, 0, 0);
  const now = new Date();
  const todayMid = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const days = Math.ceil((target.getTime() - todayMid.getTime()) / 86400000);
  const countStr = isNaN(days) ? '' : days <= 0 ? 'ðŸŽ‰ Vacation Time!' : `${days} day${days === 1 ? '' : 's'} until ${appState.settings.vacTitle}`;

  setText('wakeupGreetingTitle', `Good Morning, ${appState.settings.familyName}!`);
  setText('wakeupResortSub', `${home.name} â€¢ ${isTest ? 'Preview Wake-Up Call' : 'Morning Wake-Up Call'}`);
  setText('wakeupWeatherSummary', `${w.icon} ${w.temp}Â°F â€¢ ${w.cond} (High ${w.hi}Â° / Low ${w.lo}Â°)`);
  setText('wakeupPackingTip', getParkPackingTip(w));
  setText('wakeupHoursSummary', `ðŸ° Magic Kingdom Today: ${mkHours}`);
  setText('wakeupCountdownLine', countStr);

  const overlay = getEl('wakeupOverlay');
  if (overlay) {
    appState.isModalOpen = true;
    overlay.classList.remove('hidden');
    overlay.classList.add('flex');
    setTimeout(() => getEl('wakeupDismissBtn')?.focus(), 50);
  }

  // Play warm harp chime + natural neural Wake-Up Call voice greeting!
  playHarpGlissando();
  try {
    if (!wakeupAudioEl) {
      wakeupAudioEl = new Audio(WAKEUP_AUDIO_URL);
      wakeupAudioEl.preload = 'auto';
    }
    wakeupAudioEl.currentTime = 0;
    wakeupAudioEl.volume = 0.95;
    setTimeout(() => {
      if (!document.hidden && !appState.settings.isMuted) {
        wakeupAudioEl.play().catch(() => {});
      }
    }, 350);
  } catch {}
}

export function checkWakeupAlarm(now = new Date()) {
  if (!appState.settings.wakeupEnabled) return;
  const target = appState.settings.wakeupTime || '07:00';
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  const curHHMM = `${hh}:${mm}`;
  const dateKey = `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}-${curHHMM}`;
  if (curHHMM === target && now.getSeconds() <= 3 && lastFiredDateKey !== dateKey) {
    lastFiredDateKey = dateKey;
    triggerWakeupCall(false);
  }
}

export function initWakeupCall(switchViewFn) {
  switchViewCallback = switchViewFn;
  updateWakeupHeaderUI();

  getEl('wakeupDismissBtn')?.addEventListener('click', dismissWakeupOverlay);
  getEl('wakeupOverlay')?.addEventListener('click', (e) => {
    if (e.target.id === 'wakeupOverlay') dismissWakeupOverlay();
  });
  getEl('hdrWakeupPill')?.addEventListener('click', () => {
    if (switchViewCallback) switchViewCallback('vip');
  });
  getEl('vipWakeupToggleBtn')?.addEventListener('click', () => {
    const next = !Boolean(appState.settings.wakeupEnabled);
    saveSettings({ wakeupEnabled: next });
    updateWakeupHeaderUI();
  });
  getEl('vipWakeupTime')?.addEventListener('change', (e) => {
    const val = e.target.value || '07:00';
    saveSettings({ wakeupTime: val, wakeupEnabled: true });
    updateWakeupHeaderUI();
  });
  getEl('vipTestWakeupBtn')?.addEventListener('click', () => {
    triggerWakeupCall(true);
  });
}
