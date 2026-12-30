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

export const DEFAULT_AMBIENT = {
  rain: 0,
  crickets: 0,
  breeze: 0,
  autoRain: true
};

export const DEFAULT_CHECKLIST = [
  { id: 'c1', text: 'Link tickets & MagicBands in My Disney Experience', done: false },
  { id: 'c2', text: 'Book 60-day Advanced Dining Reservations (ADRs)', done: false },
  { id: 'c3', text: 'Plan 7-day Resort Guest Lightning Lane picks', done: false },
  { id: 'c4', text: 'Pack rain ponchos, portable chargers & cooling towels', done: false },
  { id: 'c5', text: 'Pack Mickey ears, comfy walking shoes & sunscreen', done: false },
  { id: 'c6', text: 'Request Port Orleans / Resort room area in app', done: false }
];

export const DEFAULT_SETTINGS = {
  familyName: 'Kenzie & Nik',
  vacTitle: 'Next Magic Kingdom Trip',
  vacDate: getDefaultDateStr(),
  cycleSpeed: 12,
  fxIntensity: 'normal',
  skyMode: 'realtime',
  skyOverride: 'auto', // 'auto' | 'dawn' | 'day' | 'golden' | 'twilight' | 'night' | 'rain' | 'storm'
  theme: 'wdw-navy',   // 'wdw-navy' | 'royal-amethyst' | 'bayou-gold'
  musicMood: 'auto',   // 'auto' | 'castle-dreams' | 'sunny-morning' | 'seven-seas-sunset' | 'starlight-lullaby' | 'main-street-stroll' | 'classic-synth'
  homeResort: 'por',
  seasonOverride: 'auto', // 'auto' | 'winter' | 'halloween' | 'spring' | 'festive' | 'none'
  soundEffects: true,
  hotelGuideMode: false,
  wakeupEnabled: false,
  wakeupTime: '07:00',
  triviaScore: 0,
  triviaBestStreak: 0,
  showCharacters: true,
  channelMode: false,
  isMuted: false,
  pinnedRides: [],
  savedSnacks: [],
  foundMickeys: [],
  waitAlerts: {},      // { "parkId::rideName": thresholdMinutes }
  tripChecklist: DEFAULT_CHECKLIST.map((i) => ({ ...i })),
  mixer: { ...DEFAULT_MIXER },
  ambient: { ...DEFAULT_AMBIENT }
};

function loadInitialSettings() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    return {
      ...DEFAULT_SETTINGS,
      ...raw,
      pinnedRides: Array.isArray(raw.pinnedRides) ? raw.pinnedRides : [],
      savedSnacks: Array.isArray(raw.savedSnacks) ? raw.savedSnacks : [],
      foundMickeys: Array.isArray(raw.foundMickeys) ? raw.foundMickeys : [],
      waitAlerts: raw.waitAlerts && typeof raw.waitAlerts === 'object' ? raw.waitAlerts : {},
      tripChecklist: Array.isArray(raw.tripChecklist) && raw.tripChecklist.length
        ? raw.tripChecklist
        : DEFAULT_CHECKLIST.map((i) => ({ ...i })),
      mixer: { ...DEFAULT_MIXER, ...(raw.mixer || {}) },
      ambient: { ...DEFAULT_AMBIENT, ...(raw.ambient || {}) }
    };
  } catch {
    return {
      ...DEFAULT_SETTINGS,
      tripChecklist: DEFAULT_CHECKLIST.map((i) => ({ ...i })),
      mixer: { ...DEFAULT_MIXER },
      ambient: { ...DEFAULT_AMBIENT }
    };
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
  finaleUntilMs: 0,
  parkDataCache: {}
};

appState.isAutoCycleOn = appState.settings.cycleSpeed > 0;

export function saveSettings(next) {
  appState.settings = {
    ...appState.settings,
    ...next,
    mixer: next.mixer ? { ...appState.settings.mixer, ...next.mixer } : appState.settings.mixer,
    ambient: next.ambient ? { ...appState.settings.ambient, ...next.ambient } : appState.settings.ambient,
    waitAlerts: next.waitAlerts ? { ...appState.settings.waitAlerts, ...next.waitAlerts } : appState.settings.waitAlerts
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

export function getRideAlertThreshold(parkId, rideName) {
  const key = `${parkId}::${rideName}`;
  const val = appState.settings.waitAlerts?.[key];
  return typeof val === 'number' && val > 0 ? val : 0;
}

export function cycleRideAlertThreshold(parkId, rideName) {
  const steps = [0, 20, 30, 45, 60];
  const curr = getRideAlertThreshold(parkId, rideName);
  const next = steps[(steps.indexOf(curr) + 1) % steps.length];
  const key = `${parkId}::${rideName}`;
  const updated = { ...(appState.settings.waitAlerts || {}) };
  if (next === 0) delete updated[key];
  else updated[key] = next;
  appState.settings = { ...appState.settings, waitAlerts: updated };
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(appState.settings)); } catch {}
  return next;
}

export function toggleChecklistItem(id) {
  const next = (appState.settings.tripChecklist || []).map((item) =>
    item.id === id ? { ...item, done: !item.done } : item
  );
  saveSettings({ tripChecklist: next });
  return next;
}

export function addChecklistItem(text) {
  const clean = String(text || '').trim().slice(0, 72);
  if (!clean) return appState.settings.tripChecklist || [];
  const next = [
    ...(appState.settings.tripChecklist || []),
    { id: `u_${Date.now()}`, text: clean, done: false }
  ];
  saveSettings({ tripChecklist: next });
  return next;
}

export function removeChecklistItem(id) {
  const next = (appState.settings.tripChecklist || []).filter((item) => item.id !== id);
  saveSettings({ tripChecklist: next });
  return next;
}

export function isSnackSaved(snackId) {
  return Array.isArray(appState.settings.savedSnacks) && appState.settings.savedSnacks.includes(snackId);
}

export function toggleSavedSnack(snackId) {
  const list = Array.isArray(appState.settings.savedSnacks) ? [...appState.settings.savedSnacks] : [];
  const idx = list.indexOf(snackId);
  if (idx >= 0) list.splice(idx, 1);
  else list.push(snackId);
  saveSettings({ savedSnacks: list });
  return idx < 0;
}

export function isMickeyFound(sceneId) {
  return Array.isArray(appState.settings.foundMickeys) && appState.settings.foundMickeys.includes(sceneId);
}

export function markMickeyFound(sceneId) {
  const list = Array.isArray(appState.settings.foundMickeys) ? [...appState.settings.foundMickeys] : [];
  if (list.includes(sceneId)) return false;
  list.push(sceneId);
  saveSettings({ foundMickeys: list });
  return true;
}
