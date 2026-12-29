/**
 * Customize Resort TV Settings Modal
 */
import { appState, DEFAULT_SETTINGS, saveSettings } from '../state.js';
import { getEl, setText } from '../utils/dom.js';
import { updateClocks } from './clocks.js';
import { updateGlobalAudioUI } from '../audio/audio-manager.js';
import { restartResortCycleTimer } from '../views/resort-view.js?v=20261228v5';
import { refreshResortSky } from '../fx/fx-director.js';
import { setChannelMode, updateChannelModeUI } from './channel-mode.js';

export function applySettingsUI() {
  setText('headerFamilyName', appState.settings.familyName);
  setText('vacTitle', appState.settings.vacTitle);
  appState.isAutoCycleOn = appState.settings.cycleSpeed > 0;
  restartResortCycleTimer();
  updateClocks();
  updateGlobalAudioUI();
  refreshResortSky(true);
  updateChannelModeUI();
}

export function openSettings() {
  appState.isModalOpen = true;
  const fn = getEl('setFamilyName'); if (fn) fn.value = appState.settings.familyName;
  const vt = getEl('setVacTitle'); if (vt) vt.value = appState.settings.vacTitle;
  const vd = getEl('setVacDate'); if (vd) vd.value = appState.settings.vacDate;
  const cs = getEl('setCycleSpeed'); if (cs) cs.value = String(appState.settings.cycleSpeed);
  const fx = getEl('setFxIntensity'); if (fx) fx.value = appState.settings.fxIntensity;
  const sm = getEl('setSkyMode'); if (sm) sm.value = appState.settings.skyMode || 'realtime';
  const cm = getEl('setChannelMode'); if (cm) cm.value = appState.settings.channelMode ? 'on' : 'off';

  const m = getEl('settingsModal');
  if (m) {
    m.classList.remove('hidden');
    m.classList.add('flex');
  }
  setTimeout(() => fn?.focus(), 40);
}

export function closeSettings() {
  appState.isModalOpen = false;
  const m = getEl('settingsModal');
  if (m) {
    m.classList.add('hidden');
    m.classList.remove('flex');
  }
}

export function initSettingsModal() {
  getEl('navSettingsBtn')?.addEventListener('click', openSettings);
  getEl('headerCustomizeBtn')?.addEventListener('click', openSettings);
  getEl('closeSettingsX')?.addEventListener('click', closeSettings);
  getEl('cancelSettingsBtn')?.addEventListener('click', closeSettings);
  getEl('settingsModal')?.addEventListener('click', (e) => {
    if (e.target.id === 'settingsModal') closeSettings();
  });
  getEl('settingsForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const channelEnabled = (getEl('setChannelMode')?.value || 'off') === 'on';
    saveSettings({
      familyName: (getEl('setFamilyName')?.value || '').trim() || DEFAULT_SETTINGS.familyName,
      vacTitle: (getEl('setVacTitle')?.value || '').trim() || DEFAULT_SETTINGS.vacTitle,
      vacDate: getEl('setVacDate')?.value || DEFAULT_SETTINGS.vacDate,
      cycleSpeed: Number(getEl('setCycleSpeed')?.value ?? 12),
      fxIntensity: getEl('setFxIntensity')?.value || 'normal',
      skyMode: getEl('setSkyMode')?.value || 'realtime'
    });
    setChannelMode(channelEnabled);
    applySettingsUI();
    closeSettings();
  });
}
