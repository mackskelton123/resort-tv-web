/**
 * Shared Application State & LocalStorage Persistence
 */
export const STORAGE_KEY = 'disney_resort_tv_pro_v5';

export function getDefaultDateStr() {
  const d = new Date();
  d.setDate(d.getDate() + 45);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export const DEFAULT_SETTINGS = {
  familyName: 'Kenzie & Nik',
  vacTitle: 'Next Magic Kingdom Trip',
  vacDate: getDefaultDateStr(),
  cycleSpeed: 12,
  fxIntensity: 'normal',
  isMuted: false
};

function loadInitialSettings() {
  try {
    return { ...DEFAULT_SETTINGS, ...JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}') };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

export const appState = {
  settings: loadInitialSettings(),
  currentView: 'resort',
  resortParkIdx: 0,
  parksTabIdx: 0,
  isAutoCycleOn: true,
  isModalOpen: false,
  terraceVideoActive: false,
  parkDataCache: {}
};

appState.isAutoCycleOn = appState.settings.cycleSpeed > 0;

export function saveSettings(next) {
  appState.settings = { ...appState.settings, ...next };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appState.settings));
  } catch {}
}
