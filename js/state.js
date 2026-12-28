/**
 * Shared Application State & LocalStorage Persistence
 */
export const STORAGE_KEY = 'disney_resort_tv_pro_v5';

export function getDefaultDateStr() {
  const d = new Date();
  d.setDate(d.getDate() + 45);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export const DEFAULT_MIXER = {
  master: 0.75,
  piano: 0.85,
  bass: 0.85,
  calliope: 0.65,
  percussion: 0.55,
  riverside: 0.85
};

export const DEFAULT_SETTINGS = {
  familyName: 'Kenzie & Nik',
  vacTitle: 'Next Magic Kingdom Trip',
  vacDate: getDefaultDateStr(),
  cycleSpeed: 12,
  fxIntensity: 'normal',
  skyMode: 'realtime',
  channelMode: false,
  isMuted: false,
  pinnedRides: [],
  mixer: { ...DEFAULT_MIXER }
};

function loadInitialSettings() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    return {
      ...DEFAULT_SETTINGS,
      ...raw,
      pinnedRides: Array.isArray(raw.pinnedRides) ? raw.pinnedRides : [],
      mixer: { ...DEFAULT_MIXER, ...(raw.mixer || {}) }
    };
  } catch {
    return { ...DEFAULT_SETTINGS, mixer: { ...DEFAULT_MIXER } };
  }
}

export const appState = {
  settings: loadInitialSettings(),
  currentView: 'resort',
  resortParkIdx: 0,
  parksTabIdx: 0,
  parksSubTab: 'rides', // 'rides' | 'shows' | 'pinned'
  isAutoCycleOn: true,
  isModalOpen: false,
  terraceVideoActive: false,
  terraceCinemaMode: false,
  parkDataCache: {}
};

appState.isAutoCycleOn = appState.settings.cycleSpeed > 0;

export function saveSettings(next) {
  appState.settings = {
    ...appState.settings,
    ...next,
    mixer: next.mixer ? { ...appState.settings.mixer, ...next.mixer } : appState.settings.mixer
  };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appState.settings));
  } catch {}
}

export function isRidePinned(parkId, rideName) {
  const key = `${parkId}::${rideName}`;
  return appState.settings.pinnedRides.includes(key);
}

export function togglePinnedRide(parkId, rideName) {
  const key = `${parkId}::${rideName}`;
  const list = [...appState.settings.pinnedRides];
  const idx = list.indexOf(key);
  if (idx >= 0) list.splice(idx, 1);
  else list.push(key);
  saveSettings({ pinnedRides: list });
  return idx < 0;
}
