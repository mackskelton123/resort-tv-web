/**
 * Ultra-Lightweight Web Audio Disney Resort UI Chimes & Distant Park Sound Easter Eggs
 * Zero audio file downloads, respects global mute & document.hidden automatically!
 */
import { appState } from '../state.js?v=20261228v43';

let sfxCtx = null;
let easterEggTimer = null;

function canPlaySfx() {
  return (
    !document.hidden &&
    !appState.settings.isMuted &&
    appState.settings.soundEffects !== false &&
    !(appState.currentView === 'terrace' && appState.terraceVideoActive)
  );
}

function getCtx() {
  if (!sfxCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    sfxCtx = new AC();
  }
  if (sfxCtx.state === 'suspended') {
    sfxCtx.resume().catch(() => {});
  }
  return sfxCtx.state === 'running' ? sfxCtx : null;
}

export function suspendSfxContext() {
  if (sfxCtx && sfxCtx.state === 'running') {
    sfxCtx.suspend().catch(() => {});
  }
}

/** Delicate ascending golden Disney harp glissando (Hidden Mickey, Finale, Magic Wheel win!) */
export function playHarpGlissando() {
  if (!canPlaySfx()) return;
  const ctx = getCtx();
  if (!ctx) return;
  const notes = [523.25, 659.25, 783.99, 987.77, 1174.66, 1567.98];
  const now = ctx.currentTime;
  notes.forEach((freq, i) => {
    const t0 = now + i * 0.055;
    const osc = ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, t0);
    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, t0);
    env.gain.linearRampToValueAtTime(0.09, t0 + 0.015);
    env.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.72);
    osc.connect(env);
    env.connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + 0.76);
  });
}

/** Soft warm marimba ping when pinning a favorite ride or snack */
export function playPinChime() {
  if (!canPlaySfx()) return;
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  [659.25, 987.77].forEach((freq, i) => {
    const t0 = now + i * 0.06;
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, t0);
    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, t0);
    env.gain.linearRampToValueAtTime(0.075, t0 + 0.01);
    env.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.34);
    osc.connect(env);
    env.connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + 0.36);
  });
}

/** Warm distant WDW Railroad steam train chord whistle (two gentle toots) */
export function playSteamWhistle() {
  if (!canPlaySfx()) return;
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  const chord = [440, 554.37, 659.25];
  [0, 0.58].forEach((offset, idx) => {
    const dur = idx === 0 ? 0.42 : 0.95;
    chord.forEach((f, ci) => {
      const osc = ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f * 0.98, now + offset);
      osc.frequency.linearRampToValueAtTime(f, now + offset + 0.09);
      const flt = ctx.createBiquadFilter();
      flt.type = 'lowpass';
      flt.frequency.value = 1150;
      const env = ctx.createGain();
      env.gain.setValueAtTime(0.0001, now + offset);
      env.gain.linearRampToValueAtTime(ci === 0 ? 0.038 : 0.024, now + offset + 0.08);
      env.gain.exponentialRampToValueAtTime(0.0001, now + offset + dur);
      osc.connect(flt);
      flt.connect(env);
      env.connect(ctx.destination);
      osc.start(now + offset);
      osc.stop(now + offset + dur + 0.05);
    });
  });
}

/** Soft distant Seven Seas Lagoon / Sassagoula River ferry horn */
export function playFerryHorn() {
  if (!canPlaySfx()) return;
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  [146.83, 220.0].forEach((f, idx) => {
    const osc = ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(f, now);
    const flt = ctx.createBiquadFilter();
    flt.type = 'lowpass';
    flt.frequency.value = 380;
    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(idx === 0 ? 0.045 : 0.025, now + 0.16);
    env.gain.setValueAtTime(idx === 0 ? 0.042 : 0.022, now + 0.85);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 1.45);
    osc.connect(flt);
    flt.connect(env);
    env.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 1.5);
  });
}

/** Bright brass Red Car Trolley double bell */
export function playTrolleyBell() {
  if (!canPlaySfx()) return;
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  [0, 0.24].forEach((offset) => {
    [1318.5, 2637.0].forEach((f, idx) => {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now + offset);
      const env = ctx.createGain();
      env.gain.setValueAtTime(0.0001, now + offset);
      env.gain.linearRampToValueAtTime(idx === 0 ? 0.055 : 0.022, now + offset + 0.008);
      env.gain.exponentialRampToValueAtTime(0.0001, now + offset + 0.55);
      osc.connect(env);
      env.connect(ctx.destination);
      osc.start(now + offset);
      osc.stop(now + offset + 0.58);
    });
  });
}

/** Delicate sparkling 3-note fairy pixie-dust chime (Tap-anywhere sparkles & character wave!) */
export function playPixieSparkle() {
  if (!canPlaySfx()) return;
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  [1046.5, 1318.5, 1567.98].forEach((freq, i) => {
    const t0 = now + i * 0.042;
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, t0);
    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, t0);
    env.gain.linearRampToValueAtTime(0.055, t0 + 0.01);
    env.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.36);
    osc.connect(env);
    env.connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + 0.38);
  });
}

/** Playful nostalgic 1971 Electrical Water Pageant synth arpeggio fanfare! */
export function playPageantFanfare() {
  if (!canPlaySfx()) return;
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  const melody = [
    [523.25, 0.00], [659.25, 0.13], [783.99, 0.26], [1046.5, 0.39],
    [987.77, 0.54], [783.99, 0.67], [880.00, 0.80], [659.25, 0.93],
    [783.99, 1.08], [659.25, 1.21], [587.33, 1.34], [523.25, 1.50]
  ];
  melody.forEach(([freq, off]) => {
    const t0 = now + off;
    const osc = ctx.createOscillator();
    osc.type = 'square';
    osc.frequency.setValueAtTime(freq, t0);
    const flt = ctx.createBiquadFilter();
    flt.type = 'lowpass';
    flt.frequency.value = 1800;
    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, t0);
    env.gain.linearRampToValueAtTime(0.042, t0 + 0.012);
    env.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.22);
    osc.connect(flt);
    flt.connect(env);
    env.connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + 0.24);
  });
}

/** Iconic 7-Note Disney Cruise Line Brass Ship Horn ("When You Wish Upon a Star")! */
export function playCruiseShipHorn() {
  if (!canPlaySfx()) return;
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  // Classic 7 notes: G3 -> G4 -> F#4 -> E4 -> D4 -> B3 -> D4 (in deep ocean-liner brass register!)
  const notes = [
    [196.00, 0.00, 0.62],
    [392.00, 0.64, 0.56],
    [369.99, 1.22, 0.48],
    [329.63, 1.72, 0.48],
    [293.66, 2.22, 0.52],
    [246.94, 2.76, 0.52],
    [293.66, 3.30, 1.15]
  ];
  notes.forEach(([freq, off, dur]) => {
    const t0 = now + off;
    [1, 0.5].forEach((mult, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx === 0 ? 'sawtooth' : 'triangle';
      osc.frequency.setValueAtTime(freq * mult * 0.992, t0);
      osc.frequency.linearRampToValueAtTime(freq * mult, t0 + 0.07);
      const flt = ctx.createBiquadFilter();
      flt.type = 'lowpass';
      flt.frequency.setValueAtTime(idx === 0 ? 740 : 420, t0);
      const env = ctx.createGain();
      const peak = idx === 0 ? 0.068 : 0.052;
      env.gain.setValueAtTime(0.0001, t0);
      env.gain.linearRampToValueAtTime(peak, t0 + 0.09);
      env.gain.setValueAtTime(peak * 0.92, t0 + Math.max(0.12, dur - 0.18));
      env.gain.exponentialRampToValueAtTime(0.0001, t0 + dur + 0.12);
      osc.connect(flt);
      flt.connect(env);
      env.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + dur + 0.16);
    });
  });
}

/** Gentle occasional ambient sound Easter eggs (~every 75 seconds while enjoying RESORT or RIVERSIDE) */
export function startAmbientSoundEasterEggs() {
  if (easterEggTimer) return;
  easterEggTimer = setInterval(() => {
    if (!canPlaySfx()) return;
    if (Math.random() > 0.45) return;
    if (appState.currentView === 'riverside') {
      if (String(appState.settings.homeResort || '').startsWith('dcl_')) {
        playCruiseShipHorn();
      } else {
        playFerryHorn();
      }
    } else if (appState.currentView === 'resort') {
      const idx = appState.resortParkIdx;
      if (idx === 0 || idx === 4) {
        if (Math.random() < 0.5) playSteamWhistle();
        else playFerryHorn();
      } else if (idx === 5) {
        playTrolleyBell();
      } else if (idx === 1) {
        playFerryHorn();
      }
    }
  }, 55000);
}
