/**
 * Unified Audio Manager — Main Street Synth, Port Orleans MP3/IDB/Bayou Synth, & Global Mute
 */
import { appState, saveSettings } from '../state.js';
import { getEl, setText } from '../utils/dom.js';
import { savePorMp3ToDB, loadPorMp3FromDB, clearPorMp3FromDB } from '../services/storage.js';
import { MainStreetAudioEngine } from './mainstreet-synth.js';
import { BayouJazzAudioEngine } from './bayou-synth.js';

const POR_LOCAL_MP3_URL = './port-orleans.mp3';

let porLocalMp3Available = false;
let porMp3ObjectUrl = null;
let porMp3FileName = null;
let porAudioMode = 'bayou';

export const mainStreetEngine = new MainStreetAudioEngine({
  masterVolume: 0.75,
  autoRotate: true,
  onTrackChange: (title, idx) => {
    const sel = getEl('vipTrackSelect');
    if (sel) sel.value = String(idx);
    if (appState.currentView !== 'riverside') updateGlobalAudioUI(title);
  }
});

export const bayouEngine = new BayouJazzAudioEngine();

function getRiversideAudioEl() {
  return getEl('riversideAudioEl');
}

export async function checkLocalPortOrleansMp3() {
  try {
    const res = await fetch(POR_LOCAL_MP3_URL, { method: 'HEAD' });
    const ct = (res.headers.get('content-type') || '').toLowerCase();
    if (res.ok && !ct.includes('text/html')) {
      porLocalMp3Available = true;
      return true;
    }
  } catch {}
  porLocalMp3Available = false;
  return false;
}

export function updateGlobalAudioUI(trackTitle) {
  const btn = getEl('globalMuteBtn');
  if (trackTitle) setText('globalTrackLabel', trackTitle);
  if (appState.settings.isMuted) {
    if (btn) {
      btn.className = 'tv-focusable flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-1.5 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 border border-rose-400/45 text-rose-200 transition-all cursor-pointer';
    }
    setText('globalMuteIcon', '🔇');
    setText('globalMuteStatus', 'MUTED');
  } else {
    if (btn) {
      btn.className = 'tv-focusable flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-1.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/45 text-emerald-200 transition-all cursor-pointer';
    }
    setText('globalMuteIcon', '🔊');
    setText('globalMuteStatus', 'SOUND ON');
  }
}

export function updateRiversidePlayerUI() {
  const clearBtn = getEl('porClearMp3Btn');
  if (porAudioMode === 'local') {
    setText('porAudioModeBadge', 'Folder MP3');
    setText('porAudioTrackName', 'Playing: port-orleans.mp3');
    if (clearBtn) clearBtn.classList.add('hidden');
  } else if (porAudioMode === 'idb' && porMp3FileName) {
    setText('porAudioModeBadge', 'Saved MP3');
    setText('porAudioTrackName', `Playing: ${porMp3FileName}`);
    if (clearBtn) clearBtn.classList.remove('hidden');
  } else {
    setText('porAudioModeBadge', 'Bayou Synth');
    setText('porAudioTrackName', 'Bayou Synth — drop port-orleans.mp3 in folder to auto-play');
    if (clearBtn) clearBtn.classList.add('hidden');
  }
}

export function pauseAllBackgroundAudio() {
  mainStreetEngine.stop();
  bayouEngine.stop();
  const el = getRiversideAudioEl();
  if (el) el.pause();
}

export async function syncActiveAudio() {
  const banner = getEl('audioUnlockBanner');
  const riversideAudioEl = getRiversideAudioEl();

  if (appState.settings.isMuted || (appState.currentView === 'terrace' && appState.terraceVideoActive)) {
    pauseAllBackgroundAudio();
    if (banner) banner.classList.add('hidden');
    updateGlobalAudioUI();
    return;
  }

  if (appState.currentView === 'riverside') {
    mainStreetEngine.stop();
    let ok = false;
    if (porLocalMp3Available && riversideAudioEl) {
      porAudioMode = 'local';
      bayouEngine.stop();
      if (!riversideAudioEl.src.endsWith('port-orleans.mp3')) riversideAudioEl.src = POR_LOCAL_MP3_URL;
      try { await riversideAudioEl.play(); ok = true; } catch {}
    } else if (porMp3ObjectUrl && riversideAudioEl) {
      porAudioMode = 'idb';
      bayouEngine.stop();
      if (riversideAudioEl.src !== porMp3ObjectUrl) riversideAudioEl.src = porMp3ObjectUrl;
      try { await riversideAudioEl.play(); ok = true; } catch {}
    } else {
      porAudioMode = 'bayou';
      if (riversideAudioEl) riversideAudioEl.pause();
      ok = await bayouEngine.start();
    }
    updateRiversidePlayerUI();
    const hdrName =
      porAudioMode === 'local' ? 'port-orleans.mp3'
      : porAudioMode === 'idb' ? porMp3FileName
      : 'Sassagoula Bayou Jazz';
    updateGlobalAudioUI(hdrName);
    if (banner) banner.classList.toggle('hidden', ok);
  } else {
    bayouEngine.stop();
    if (riversideAudioEl) riversideAudioEl.pause();
    const ok = await mainStreetEngine.start();
    updateGlobalAudioUI(mainStreetEngine.tracks[mainStreetEngine.currentTrackIndex].title);
    if (banner) banner.classList.toggle('hidden', ok);
  }
}

export function toggleGlobalMute() {
  saveSettings({ isMuted: !appState.settings.isMuted });
  syncActiveAudio();
}

export async function handlePorMp3File(file) {
  if (!file) return;
  await savePorMp3ToDB(file, file.name);
  if (porMp3ObjectUrl) URL.revokeObjectURL(porMp3ObjectUrl);
  porMp3ObjectUrl = URL.createObjectURL(file);
  porMp3FileName = file.name;
  porAudioMode = 'idb';
  bayouEngine.stop();
  updateRiversidePlayerUI();
  if (appState.currentView === 'riverside' && !appState.settings.isMuted) syncActiveAudio();
}

export async function clearPorMp3() {
  await clearPorMp3FromDB();
  if (porMp3ObjectUrl) URL.revokeObjectURL(porMp3ObjectUrl);
  porMp3ObjectUrl = null;
  porMp3FileName = null;
  porAudioMode = porLocalMp3Available ? 'local' : 'bayou';
  const riversideAudioEl = getRiversideAudioEl();
  if (riversideAudioEl) {
    riversideAudioEl.pause();
    riversideAudioEl.removeAttribute('src');
  }
  updateRiversidePlayerUI();
  if (appState.currentView === 'riverside' && !appState.settings.isMuted) syncActiveAudio();
}

export function initAudioControls() {
  getEl('globalMuteBtn')?.addEventListener('click', toggleGlobalMute);
  getEl('audioUnlockBtn')?.addEventListener('click', () => syncActiveAudio());

  function unlockOnGesture() {
    if (!appState.settings.isMuted) syncActiveAudio();
    window.removeEventListener('click', unlockOnGesture);
    window.removeEventListener('keydown', unlockOnGesture);
    window.removeEventListener('touchstart', unlockOnGesture);
  }
  window.addEventListener('click', unlockOnGesture);
  window.addEventListener('keydown', unlockOnGesture);
  window.addEventListener('touchstart', unlockOnGesture);
}

export async function initRiversideAudioSources() {
  await checkLocalPortOrleansMp3();
  const savedPor = await loadPorMp3FromDB();
  if (savedPor?.blob) {
    porMp3ObjectUrl = URL.createObjectURL(savedPor.blob);
    porMp3FileName = savedPor.fileName || 'Port Orleans Riverside.mp3';
  }
  if (porLocalMp3Available) porAudioMode = 'local';
  else if (porMp3ObjectUrl) porAudioMode = 'idb';
  else porAudioMode = 'bayou';
  updateRiversidePlayerUI();
}
