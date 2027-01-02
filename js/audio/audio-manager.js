/**
 * Unified Audio Manager â€” Smooth Fade Transitions, Main Street Synth,
 * Port Orleans MP3/IDB/Bayou Synth, Monorail Welcome Announcement,
 * Cozy Layered Ambient Soundscapes & Global Mute
 */
import { appState, saveSettings } from '../state.js?v=20261228v41';
import { getEl, setText } from '../utils/dom.js?v=20261228v41';
import { RESORT_MOODS, getMoodById, resolveActiveMood } from '../config/moods.js?v=20261228v41';
import { getEffectiveHomeResort } from '../config/resorts.js?v=20261228v41';
import { showResortToast } from '../ui/alerts.js?v=20261228v41';
import { savePorMp3ToDB, loadPorMp3FromDB, clearPorMp3FromDB } from '../services/storage.js?v=20261228v41';
import { MainStreetAudioEngine } from './mainstreet-synth.js?v=20261228v41';
import { BayouJazzAudioEngine } from './bayou-synth.js?v=20261228v41';
import { AmbientSoundscapeEngine } from './ambient-engine.js?v=20261228v41';
import { suspendSfxContext } from './sfx-engine.js?v=20261228v41';

const POR_LOCAL_MP3_URL = './port-orleans.mp3';
const MONORAIL_CUSTOM_MP3_URL = './monorail-welcome.mp3';
const MONORAIL_DEFAULT_WAV_URL = './assets/audio/monorail-welcome.wav?v=20261228v9';
const WELCOME_HOME_AUDIO_URL = './assets/audio/welcome-home.mp3?v=20261228v37';
const WELCOME_RESORT_VERSION = '20261228v41';

let porLocalMp3Available = false;
let porMp3ObjectUrl = null;
let porMp3FileName = null;
let porAudioMode = 'bayou';
let activeResortAudioUrl = '';
let riversideFadeTimer = null;
let moodFadeTimer = null;
let activeMoodUrl = '';
let monorailAudioEl = null;
let monorailPendingOnUnlock = false;
let welcomeHomeAudioEl = null;
let welcomeHomeDuckTimer = null;
let lastWelcomeHomeAtMs = 0;
let isAppBackgrounded = false;
let blurSuspendTimer = null;
let sleepEndsAtMs = 0;
let sleepDurationMins = 0;
let moodLoopHooked = false;

const initMix = appState.settings.mixer || {};

export const mainStreetEngine = new MainStreetAudioEngine({
  masterVolume: typeof initMix.master === 'number' ? initMix.master : 0.75,
  autoRotate: true,
  onTrackChange: (title, idx) => {
    const sel = getEl('vipTrackSelect');
    if (sel) sel.value = String(idx);
    if (appState.currentView !== 'riverside') updateGlobalAudioUI(title);
  }
});

if (typeof initMix.piano === 'number') mainStreetEngine.channels.piano.volume = initMix.piano;
if (typeof initMix.bass === 'number') mainStreetEngine.channels.bass.volume = initMix.bass;
if (typeof initMix.calliope === 'number') mainStreetEngine.channels.calliope.volume = initMix.calliope;
if (typeof initMix.percussion === 'number') mainStreetEngine.channels.percussion.volume = initMix.percussion;

export const bayouEngine = new BayouJazzAudioEngine();
export const ambientEngine = new AmbientSoundscapeEngine();

function getRiversideAudioEl() {
  return getEl('riversideAudioEl');
}

function getMoodAudioEl() {
  return getEl('resortMoodAudioEl');
}

export function getMasterVolume() {
  const v = appState.settings.mixer?.master;
  return typeof v === 'number' ? Math.max(0, Math.min(1, v)) : 0.75;
}

export function setMasterVolume(v) {
  const clamped = Math.max(0, Math.min(1, v));
  saveSettings({ mixer: { master: clamped } });
  mainStreetEngine.setMasterVolume(clamped);
  const moodEl = getMoodAudioEl();
  if (moodEl && !moodEl.paused) moodEl.volume = clamped;
  const pct = `${Math.round(clamped * 100)}%`;
  setText('mixMasterVal', pct);
  setText('vipMoodVolVal', pct);
  const m1 = getEl('mixMaster');
  if (m1 && Number(m1.value) !== clamped) m1.value = String(clamped);
  const m2 = getEl('vipMoodVol');
  if (m2 && Number(m2.value) !== clamped) m2.value = String(clamped);
}

export function getRiversideVolume() {
  const v = appState.settings.mixer?.riverside;
  return typeof v === 'number' ? Math.max(0, Math.min(1, v)) : 0.85;
}

export async function playMonorailAnnouncement() {
  if (appState.settings.isMuted || document.hidden || isAppBackgrounded) return false;
  try {
    if (!monorailAudioEl) {
      monorailAudioEl = new Audio();
      monorailAudioEl.preload = 'auto';
      // Check optional root custom override ./monorail-welcome.mp3 first, otherwise use bundled WAV
      let src = MONORAIL_DEFAULT_WAV_URL;
      try {
        const res = await fetch(MONORAIL_CUSTOM_MP3_URL, { method: 'GET', headers: { Range: 'bytes=0-1' } });
        const ct = (res.headers.get('content-type') || '').toLowerCase();
        if ((res.ok || res.status === 206) && !ct.includes('text/html')) src = MONORAIL_CUSTOM_MP3_URL;
      } catch {}
      monorailAudioEl.src = src;
    }
    monorailAudioEl.currentTime = 0;
    monorailAudioEl.volume = 0.92;
    await monorailAudioEl.play();
    monorailPendingOnUnlock = false;
    return true;
  } catch {
    // Browser blocked autoplay before user interaction â€” queue once for first tap/OK press!
    monorailPendingOnUnlock = true;
    return false;
  }
}

function restoreAfterWelcomeHomeDuck() {
  if (welcomeHomeDuckTimer) {
    clearTimeout(welcomeHomeDuckTimer);
    welcomeHomeDuckTimer = null;
  }
  if (appState.settings.isMuted || document.hidden || isAppBackgrounded) return;
  const rEl = getRiversideAudioEl();
  if (rEl && !rEl.paused) rampHtmlAudioVolume(rEl, getRiversideVolume(), 380);
  const mEl = getMoodAudioEl();
  if (mEl && !mEl.paused) rampMoodVolume(mEl, getMasterVolume(), 380);
}

export async function playWelcomeHomeGreeting(resortId = null, forceImmediate = false) {
  if (appState.settings.isMuted || document.hidden || isAppBackgrounded) return false;
  // Don't talk over the Monorail doors startup announcement
  if (monorailAudioEl && !monorailAudioEl.paused) return false;
  const now = Date.now();
  if (!forceImmediate && now - lastWelcomeHomeAtMs < 1800) return false;
  lastWelcomeHomeAtMs = now;

  const targetUrl = resortId
    ? `./assets/audio/welcomes/${encodeURIComponent(resortId)}.mp3?v=${WELCOME_RESORT_VERSION}`
    : WELCOME_HOME_AUDIO_URL;

  try {
    if (!welcomeHomeAudioEl) {
      welcomeHomeAudioEl = new Audio();
      welcomeHomeAudioEl.preload = 'auto';
      welcomeHomeAudioEl.addEventListener('ended', restoreAfterWelcomeHomeDuck);
      welcomeHomeAudioEl.addEventListener('error', () => {
        if (welcomeHomeAudioEl && welcomeHomeAudioEl.src && !welcomeHomeAudioEl.src.includes('welcome-home.mp3')) {
          welcomeHomeAudioEl.src = WELCOME_HOME_AUDIO_URL;
          welcomeHomeAudioEl.play().catch(() => restoreAfterWelcomeHomeDuck());
        } else {
          restoreAfterWelcomeHomeDuck();
        }
      });
    }

    if (!welcomeHomeAudioEl.paused) welcomeHomeAudioEl.pause();
    if (!welcomeHomeAudioEl.src || !welcomeHomeAudioEl.src.endsWith(targetUrl.replace(/^\.\//, ''))) {
      welcomeHomeAudioEl.src = targetUrl;
    }

    // Gently duck active background soundtrack while the personalized resort host greets you
    const rEl = getRiversideAudioEl();
    if (rEl && !rEl.paused) rEl.volume = Math.min(rEl.volume, getRiversideVolume() * 0.40);
    const mEl = getMoodAudioEl();
    if (mEl && !mEl.paused) mEl.volume = Math.min(mEl.volume, getMasterVolume() * 0.40);

    welcomeHomeAudioEl.currentTime = 0;
    welcomeHomeAudioEl.volume = 0.96;
    await welcomeHomeAudioEl.play();

    if (welcomeHomeDuckTimer) clearTimeout(welcomeHomeDuckTimer);
    welcomeHomeDuckTimer = setTimeout(restoreAfterWelcomeHomeDuck, 6500);
    return true;
  } catch {
    restoreAfterWelcomeHomeDuck();
    return false;
  }
}

function rampHtmlAudioVolume(el, targetVol, durationMs = 340, onDone = null) {
  if (!el) {
    if (onDone) onDone();
    return;
  }
  if (riversideFadeTimer) {
    clearInterval(riversideFadeTimer);
    riversideFadeTimer = null;
  }
  const steps = 10;
  const stepMs = Math.max(16, Math.round(durationMs / steps));
  const startVol = el.volume;
  const delta = (targetVol - startVol) / steps;
  let step = 0;

  riversideFadeTimer = setInterval(() => {
    step++;
    if (step >= steps) {
      el.volume = Math.max(0, Math.min(1, targetVol));
      clearInterval(riversideFadeTimer);
      riversideFadeTimer = null;
      if (onDone) onDone();
    } else {
      el.volume = Math.max(0, Math.min(1, startVol + delta * step));
    }
  }, stepMs);
}

function fadeOutHtmlAudio(el) {
  if (!el || el.paused) return;
  rampHtmlAudioVolume(el, 0, 260, () => {
    el.pause();
    el.volume = getRiversideVolume();
  });
}

function rampMoodVolume(el, targetVol, durationMs = 420, onDone = null) {
  if (!el) {
    if (onDone) onDone();
    return;
  }
  if (moodFadeTimer) {
    clearInterval(moodFadeTimer);
    moodFadeTimer = null;
  }
  const steps = 12;
  const stepMs = Math.max(16, Math.round(durationMs / steps));
  const startVol = el.volume;
  const delta = (targetVol - startVol) / steps;
  let step = 0;

  moodFadeTimer = setInterval(() => {
    step++;
    if (step >= steps) {
      el.volume = Math.max(0, Math.min(1, targetVol));
      clearInterval(moodFadeTimer);
      moodFadeTimer = null;
      if (onDone) onDone();
    } else {
      el.volume = Math.max(0, Math.min(1, startVol + delta * step));
    }
  }, stepMs);
}

function fadeOutMoodAudio(el) {
  if (!el || el.paused) return;
  rampMoodVolume(el, 0, 280, () => {
    el.pause();
    el.volume = getMasterVolume();
  });
}

export function updateMoodBadgeUI() {
  const setting = appState.settings.musicMood || 'auto';
  const resolved = resolveActiveMood(setting);
  const isAuto = setting === 'auto';
  setText('headerMoodIcon', isAuto ? 'âœ¨' : resolved.icon);
  setText('headerMoodLabel', isAuto ? `Auto â€¢ ${resolved.short}` : resolved.short);
  window.dispatchEvent(new CustomEvent('resort:mood-updated', { detail: { setting, resolved } }));
}

export function setMusicMood(moodId, announce = false) {
  const chosen = getMoodById(moodId);
  saveSettings({ musicMood: chosen.id });
  updateMoodBadgeUI();
  syncActiveAudio();
  if (announce) {
    const resolved = resolveActiveMood(chosen.id);
    const label = chosen.id === 'auto'
      ? `Auto-Mood â†’ ${resolved.icon} ${resolved.name} (${resolved.subtitle})`
      : `${resolved.icon} ${resolved.name} â€” ${resolved.subtitle}`;
    showResortToast('ðŸŽµ RESORT SOUNDTRACK', label, 5500);
  }
}

export function cycleMusicMood() {
  const curr = appState.settings.musicMood || 'auto';
  const idx = RESORT_MOODS.findIndex((m) => m.id === curr);
  const next = RESORT_MOODS[(idx + 1) % RESORT_MOODS.length];
  setMusicMood(next.id, true);
}

export function checkAutoMoodTransition() {
  if ((appState.settings.musicMood || 'auto') !== 'auto') return;
  if (appState.currentView === 'riverside' || appState.settings.isMuted || document.hidden || isAppBackgrounded) return;
  const resolved = resolveActiveMood('auto');
  if (resolved.url && resolved.url !== activeMoodUrl) {
    syncActiveAudio();
  }
}

export function updateSleepTimerUI() {
  const pill = getEl('hdrSleepPill');
  const statusEl = getEl('vipSleepStatus');
  if (!sleepEndsAtMs) {
    if (pill) pill.classList.add('hidden');
    if (statusEl) statusEl.textContent = 'Off';
  } else {
    const remSec = Math.max(0, Math.ceil((sleepEndsAtMs - Date.now()) / 1000));
    const mins = Math.floor(remSec / 60);
    const secs = remSec % 60;
    const label = mins >= 1 ? `${mins}m ${String(secs).padStart(2, '0')}s` : `${secs}s`;
    if (pill) {
      pill.textContent = `â±ï¸ ${mins >= 1 ? `${mins + (secs > 0 ? 1 : 0)}m` : `${secs}s`}`;
      pill.classList.remove('hidden');
    }
    if (statusEl) statusEl.textContent = `Fading out in ${label}`;
  }
  document.querySelectorAll('.vip-sleep-btn').forEach((btn) => {
    const mins = Number(btn.dataset.sleep || 0);
    const active = mins === sleepDurationMins && (mins === 0 ? !sleepEndsAtMs : Boolean(sleepEndsAtMs));
    btn.className = active
      ? 'vip-sleep-btn tv-focusable px-3 py-1.5 rounded-xl bg-[#F5C542] text-[#050d24] font-extrabold text-xs cursor-pointer'
      : 'vip-sleep-btn tv-focusable px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-blue-100 font-bold text-xs cursor-pointer';
  });
}

export function setSleepTimer(minutes) {
  const mins = Number(minutes) || 0;
  if (mins <= 0) {
    sleepEndsAtMs = 0;
    sleepDurationMins = 0;
    updateSleepTimerUI();
    showResortToast('â±ï¸ SLEEP TIMER', 'Sleep timer turned off.', 3500);
    return;
  }
  sleepDurationMins = mins;
  sleepEndsAtMs = Date.now() + mins * 60 * 1000;
  updateSleepTimerUI();
  showResortToast('ðŸŒ™ SLEEP TIMER SET', `Music & soundscapes will gently fade out in ${mins} minutes.`, 5000);
}

export function tickSleepTimer() {
  if (!sleepEndsAtMs) return;
  const remMs = sleepEndsAtMs - Date.now();
  if (remMs <= 0) {
    sleepEndsAtMs = 0;
    sleepDurationMins = 0;
    saveSettings({ isMuted: true });
    pauseAllBackgroundAudio(true);
    updateGlobalAudioUI();
    updateSleepTimerUI();
    showResortToast('ðŸŒ™ SWEET DISNEY DREAMS', 'Sleep timer finished â€” resort audio is now muted.', 6000);
    return;
  }
  // Gentle 10-second linear fade out right before timer ends
  if (remMs <= 10000 && !appState.settings.isMuted) {
    const factor = Math.max(0.02, remMs / 10000);
    const moodEl = getMoodAudioEl();
    if (moodEl && !moodEl.paused) moodEl.volume = getMasterVolume() * factor;
    const rivEl = getRiversideAudioEl();
    if (rivEl && !rivEl.paused) rivEl.volume = getRiversideVolume() * factor;
    if (mainStreetEngine.masterGain && mainStreetEngine.audioCtx) {
      mainStreetEngine.masterGain.gain.setTargetAtTime(getMasterVolume() * factor, mainStreetEngine.audioCtx.currentTime, 0.15);
    }
  }
  updateSleepTimerUI();
}

function attachMoodLoopSmoothing() {
  if (moodLoopHooked) return;
  const moodEl = getMoodAudioEl();
  if (!moodEl) return;
  moodLoopHooked = true;
  moodEl.addEventListener('timeupdate', () => {
    if (moodFadeTimer || sleepEndsAtMs && sleepEndsAtMs - Date.now() <= 10000) return;
    const dur = moodEl.duration;
    if (!dur || !isFinite(dur) || dur < 8) return;
    const t = moodEl.currentTime;
    const target = getMasterVolume();
    if (dur - t < 1.25) {
      const k = Math.max(0.08, (dur - t) / 1.25);
      moodEl.volume = target * k;
    } else if (t < 0.75) {
      const k = Math.max(0.15, t / 0.75);
      moodEl.volume = target * k;
    } else if (Math.abs(moodEl.volume - target) > 0.03) {
      moodEl.volume = target;
    }
  });
}

const synthFadeTimers = new WeakMap();

function cancelSynthFadeOut(engine) {
  const tid = synthFadeTimers.get(engine);
  if (tid) {
    clearTimeout(tid);
    synthFadeTimers.delete(engine);
    return true;
  }
  return false;
}

function fadeOutSynth(engine) {
  if (!engine || !engine.isPlaying) return;
  cancelSynthFadeOut(engine);
  if (engine.masterGain && engine.audioCtx) {
    const now = engine.audioCtx.currentTime;
    engine.masterGain.gain.cancelScheduledValues(now);
    engine.masterGain.gain.setTargetAtTime(0.0001, now, 0.06);
  }
  const tid = setTimeout(() => {
    synthFadeTimers.delete(engine);
    if (!engine.isPlaying) return;
    engine.stop();
  }, 180);
  synthFadeTimers.set(engine, tid);
}

function fadeInSynth(engine, targetVol) {
  cancelSynthFadeOut(engine);
  if (!engine?.masterGain || !engine?.audioCtx) return;
  const now = engine.audioCtx.currentTime;
  engine.masterGain.gain.cancelScheduledValues(now);
  engine.masterGain.gain.setValueAtTime(0.0001, now);
  engine.masterGain.gain.linearRampToValueAtTime(Math.max(0.001, targetVol), now + 0.35);
}

export function setRiversideVolume(v) {
  const clamped = Math.max(0, Math.min(1, v));
  saveSettings({ mixer: { riverside: clamped } });
  const el = getRiversideAudioEl();
  if (el && !el.paused) el.volume = clamped;
  if (bayouEngine.masterGain && bayouEngine.audioCtx) {
    bayouEngine.masterGain.gain.setTargetAtTime(clamped * 0.78, bayouEngine.audioCtx.currentTime, 0.03);
  }
  const pct = `${Math.round(clamped * 100)}%`;
  setText('porVolVal', pct);
  setText('mixRiversideVal', pct);
  const porSlider = getEl('porVolSlider');
  if (porSlider && Number(porSlider.value) !== clamped) porSlider.value = String(clamped);
  const vipSlider = getEl('mixRiverside');
  if (vipSlider && Number(vipSlider.value) !== clamped) vipSlider.value = String(clamped);
}

export function syncAmbientAudio() {
  ambientEngine.sync(isAppBackgrounded || document.hidden).catch(() => {});
}

export function suspendAudioForBackground() {
  isAppBackgrounded = true;
  if (riversideFadeTimer) {
    clearInterval(riversideFadeTimer);
    riversideFadeTimer = null;
  }
  if (moodFadeTimer) {
    clearInterval(moodFadeTimer);
    moodFadeTimer = null;
  }
  cancelSynthFadeOut(mainStreetEngine);
  cancelSynthFadeOut(bayouEngine);
  mainStreetEngine.stop();
  bayouEngine.stop();
  ambientEngine.suspendImmediate();
  suspendSfxContext();

  const el = getRiversideAudioEl();
  if (el && !el.paused) {
    el.pause();
  }
  const moodEl = getMoodAudioEl();
  if (moodEl && !moodEl.paused) {
    moodEl.pause();
  }
  if (monorailAudioEl && !monorailAudioEl.paused) {
    monorailAudioEl.pause();
  }
  if (welcomeHomeDuckTimer) {
    clearTimeout(welcomeHomeDuckTimer);
    welcomeHomeDuckTimer = null;
  }
  if (welcomeHomeAudioEl && !welcomeHomeAudioEl.paused) {
    welcomeHomeAudioEl.pause();
  }
}

export function resumeAudioFromBackground() {
  if (blurSuspendTimer) {
    clearTimeout(blurSuspendTimer);
    blurSuspendTimer = null;
  }
  if (document.hidden) return;
  if (!isAppBackgrounded) return;
  isAppBackgrounded = false;
  syncActiveAudio();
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
  try {
    const res = await fetch(POR_LOCAL_MP3_URL, {
      method: 'GET',
      headers: { Range: 'bytes=0-1' }
    });
    const ct = (res.headers.get('content-type') || '').toLowerCase();
    if ((res.ok || res.status === 206) && !ct.includes('text/html')) {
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
    setText('globalMuteIcon', 'ðŸ”‡');
    setText('globalMuteStatus', 'MUTED');
  } else {
    if (btn) {
      btn.className = 'tv-focusable flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-1.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/45 text-emerald-200 transition-all cursor-pointer';
    }
    setText('globalMuteIcon', 'ðŸ”Š');
    setText('globalMuteStatus', 'SOUND ON');
  }
}

export function updateRiversidePlayerUI() {
  const clearBtn = getEl('porClearMp3Btn');
  const resort = getEffectiveHomeResort(appState.settings.homeResort);

  if (porAudioMode === 'idb' && porMp3FileName) {
    setText('porAudioModeBadge', 'Saved MP3');
    setText('porAudioTrackName', `Playing: ${porMp3FileName}`);
    if (clearBtn) clearBtn.classList.remove('hidden');
  } else if (resort.id !== 'por' && resort.audioUrl) {
    setText('porAudioModeBadge', 'Lyria Resort');
    setText('porAudioTrackName', `Playing: ${resort.audioTitle}`);
    if (clearBtn) clearBtn.classList.add('hidden');
  } else if (porAudioMode === 'local' || porLocalMp3Available) {
    setText('porAudioModeBadge', 'Folder MP3');
    setText('porAudioTrackName', 'Playing: port-orleans.mp3');
    if (clearBtn) clearBtn.classList.add('hidden');
  } else {
    setText('porAudioModeBadge', 'Bayou Synth');
    setText('porAudioTrackName', 'Bayou Synth â€” drop port-orleans.mp3 in folder to auto-play');
    if (clearBtn) clearBtn.classList.add('hidden');
  }
}

export function pauseAllBackgroundAudio(immediate = false) {
  const el = getRiversideAudioEl();
  const moodEl = getMoodAudioEl();
  if (immediate) {
    if (riversideFadeTimer) {
      clearInterval(riversideFadeTimer);
      riversideFadeTimer = null;
    }
    if (moodFadeTimer) {
      clearInterval(moodFadeTimer);
      moodFadeTimer = null;
    }
    cancelSynthFadeOut(mainStreetEngine);
    cancelSynthFadeOut(bayouEngine);
    mainStreetEngine.stop();
    bayouEngine.stop();
    if (el) el.pause();
    if (moodEl) moodEl.pause();
    ambientEngine.suspendImmediate();
  } else {
    fadeOutSynth(mainStreetEngine);
    fadeOutSynth(bayouEngine);
    fadeOutHtmlAudio(el);
    fadeOutMoodAudio(moodEl);
    syncAmbientAudio();
  }
}

export async function syncActiveAudio() {
  const banner = getEl('audioUnlockBanner');
  const riversideAudioEl = getRiversideAudioEl();
  const moodAudioEl = getMoodAudioEl();

  updateMoodBadgeUI();

  if (document.hidden || isAppBackgrounded) {
    suspendAudioForBackground();
    return;
  }

  if (appState.settings.isMuted || (appState.currentView === 'terrace' && appState.terraceVideoActive)) {
    pauseAllBackgroundAudio(false);
    if (banner) banner.classList.add('hidden');
    updateGlobalAudioUI();
    return;
  }

  if (appState.currentView === 'riverside') {
    fadeOutSynth(mainStreetEngine);
    fadeOutMoodAudio(moodAudioEl);
    let ok = false;
    const targetVol = getRiversideVolume();
    const resort = getEffectiveHomeResort(appState.settings.homeResort);

    if (porMp3ObjectUrl && riversideAudioEl) {
      porAudioMode = 'idb';
      fadeOutSynth(bayouEngine);
      if (activeResortAudioUrl !== porMp3ObjectUrl) {
        activeResortAudioUrl = porMp3ObjectUrl;
        riversideAudioEl.src = porMp3ObjectUrl;
        riversideAudioEl.volume = 0.02;
      } else if (riversideAudioEl.paused) {
        riversideAudioEl.volume = 0.02;
      }
      try {
        await riversideAudioEl.play();
        rampHtmlAudioVolume(riversideAudioEl, targetVol, 420);
        ok = true;
      } catch {}
    } else if (resort.id !== 'por' && resort.audioUrl && riversideAudioEl) {
      porAudioMode = 'resort-lyria';
      fadeOutSynth(bayouEngine);
      if (activeResortAudioUrl !== resort.audioUrl) {
        activeResortAudioUrl = resort.audioUrl;
        riversideAudioEl.src = resort.audioUrl;
        riversideAudioEl.volume = 0.02;
      } else if (riversideAudioEl.paused) {
        riversideAudioEl.volume = 0.02;
      }
      try {
        await riversideAudioEl.play();
        rampHtmlAudioVolume(riversideAudioEl, targetVol, 420);
        ok = true;
      } catch {}
    } else if (porLocalMp3Available && riversideAudioEl) {
      porAudioMode = 'local';
      fadeOutSynth(bayouEngine);
      if (activeResortAudioUrl !== POR_LOCAL_MP3_URL) {
        activeResortAudioUrl = POR_LOCAL_MP3_URL;
        riversideAudioEl.src = POR_LOCAL_MP3_URL;
        riversideAudioEl.volume = 0.02;
      } else if (riversideAudioEl.paused) {
        riversideAudioEl.volume = 0.02;
      }
      try {
        await riversideAudioEl.play();
        rampHtmlAudioVolume(riversideAudioEl, targetVol, 420);
        ok = true;
      } catch {}
    } else {
      porAudioMode = 'bayou';
      activeResortAudioUrl = '';
      fadeOutHtmlAudio(riversideAudioEl);
      const wasFading = cancelSynthFadeOut(bayouEngine);
      const wasPlaying = bayouEngine.isPlaying;
      ok = await bayouEngine.start();
      if (ok && (!wasPlaying || wasFading)) fadeInSynth(bayouEngine, targetVol * 0.78);
    }

    updateRiversidePlayerUI();
    const hdrName =
      porAudioMode === 'idb' ? porMp3FileName
      : porAudioMode === 'resort-lyria' ? resort.audioTitle
      : porAudioMode === 'local' ? 'port-orleans.mp3'
      : 'Sassagoula Bayou Jazz';
    updateGlobalAudioUI(hdrName);
    if (banner) banner.classList.toggle('hidden', ok);
  } else {
    fadeOutSynth(bayouEngine);
    fadeOutHtmlAudio(riversideAudioEl);

    const moodSetting = appState.settings.musicMood || 'auto';
    const resolvedMood = resolveActiveMood(moodSetting);

    if (resolvedMood && resolvedMood.url && moodAudioEl) {
      fadeOutSynth(mainStreetEngine);
      let ok = false;
      const targetVol = getMasterVolume();
      const needsSwap = activeMoodUrl !== resolvedMood.url;

      if (needsSwap) {
        activeMoodUrl = resolvedMood.url;
        moodAudioEl.src = resolvedMood.url;
        moodAudioEl.volume = 0.02;
      } else if (moodAudioEl.paused) {
        moodAudioEl.volume = 0.02;
      }

      try {
        await moodAudioEl.play();
        rampMoodVolume(moodAudioEl, targetVol, 480);
        ok = true;
      } catch {}

      updateGlobalAudioUI(`${resolvedMood.icon} ${resolvedMood.short}`);
      if (banner) banner.classList.toggle('hidden', ok);
    } else {
      fadeOutMoodAudio(moodAudioEl);
      const wasFading = cancelSynthFadeOut(mainStreetEngine);
      const wasPlaying = mainStreetEngine.isPlaying;
      const ok = await mainStreetEngine.start();
      if (ok && (!wasPlaying || wasFading)) fadeInSynth(mainStreetEngine, mainStreetEngine.masterVolume);
      updateGlobalAudioUI(mainStreetEngine.tracks[mainStreetEngine.currentTrackIndex].title);
      if (banner) banner.classList.toggle('hidden', ok);
    }
  }

  syncAmbientAudio();
}

export function toggleGlobalMute() {
  saveSettings({ isMuted: !appState.settings.isMuted });
  if (appState.settings.isMuted && welcomeHomeAudioEl && !welcomeHomeAudioEl.paused) {
    welcomeHomeAudioEl.pause();
  }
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
  activeResortAudioUrl = '';
  updateRiversidePlayerUI();
  if (appState.currentView === 'riverside' && !appState.settings.isMuted) syncActiveAudio();
}

export function initAudioControls() {
  attachMoodLoopSmoothing();
  getEl('globalMuteBtn')?.addEventListener('click', toggleGlobalMute);
  getEl('headerMoodBtn')?.addEventListener('click', cycleMusicMood);
  getEl('hdrSleepPill')?.addEventListener('click', () => setSleepTimer(0));
  updateMoodBadgeUI();
  updateSleepTimerUI();
  getEl('audioUnlockBtn')?.addEventListener('click', () => {
    if (monorailPendingOnUnlock) playMonorailAnnouncement();
    syncActiveAudio();
  });

  function unlockOnGesture() {
    if (!appState.settings.isMuted) {
      if (monorailPendingOnUnlock) playMonorailAnnouncement();
      syncActiveAudio();
    }
    window.removeEventListener('click', unlockOnGesture);
    window.removeEventListener('keydown', unlockOnGesture);
    window.removeEventListener('touchstart', unlockOnGesture);
  }
  window.addEventListener('click', unlockOnGesture);
  window.addEventListener('keydown', unlockOnGesture);
  window.addEventListener('touchstart', unlockOnGesture);

  window.addEventListener('resort:weather-updated', () => syncAmbientAudio());

  // Immediately silence & suspend ALL audio when backing out of the app on Google TV, tablet, or phone
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      suspendAudioForBackground();
    } else {
      resumeAudioFromBackground();
    }
  });
  window.addEventListener('pagehide', suspendAudioForBackground);
  document.addEventListener('freeze', suspendAudioForBackground);
  window.addEventListener('pageshow', () => {
    if (!document.hidden) resumeAudioFromBackground();
  });
  document.addEventListener('resume', () => {
    if (!document.hidden) resumeAudioFromBackground();
  });

  // Extra safety net for Android / Google TV WebView APK wrappers that fire blur/focus on Home press
  const isAndroidOrTv = /Android|Mobile|TV|WebView|wv/i.test(navigator.userAgent || '');
  if (isAndroidOrTv) {
    window.addEventListener('blur', () => {
      if (blurSuspendTimer) clearTimeout(blurSuspendTimer);
      blurSuspendTimer = setTimeout(() => {
        blurSuspendTimer = null;
        if (document.activeElement && document.activeElement.tagName === 'IFRAME') return;
        suspendAudioForBackground();
      }, 80);
    });
    window.addEventListener('focus', () => {
      resumeAudioFromBackground();
    });
  }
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
