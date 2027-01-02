/**
 * Cozy Layered Web Audio Ambient Soundscapes (Zero Large Audio Downloads)
 * - Soft Florida Rain (warm pink-noise shower, optional Auto-Rain synced to live weather!)
 * - Louisiana Bayou Crickets (gentle rhythmic high-Q twilight chirps)
 * - Seven Seas Lagoon Night Breeze (soft low-frequency ocean/lagoon shimmer)
 */
import { appState } from '../state.js?v=20261228v42';
import { getActiveWeatherKind } from '../services/weather.js?v=20261228v42';

export class AmbientSoundscapeEngine {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.rainGain = null;
    this.breezeGain = null;
    this.cricketGain = null;
    this.cricketTimer = null;
    this.isRunning = false;
  }

  init() {
    if (this.ctx) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    this.ctx = new AC();
    this.master = this.ctx.createGain();
    this.master.gain.value = 1;
    this.master.connect(this.ctx.destination);

    // 3-second looping warm pink-ish noise buffer (generated once)
    const len = this.ctx.sampleRate * 3;
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const data = buf.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.997 * b0 + white * 0.029;
      b1 = 0.985 * b1 + white * 0.032;
      b2 = 0.950 * b2 + white * 0.048;
      data[i] = (b0 + b1 + b2 + white * 0.12) * 0.38;
    }

    // Channel 1: Soft Florida Rain
    const rainSrc = this.ctx.createBufferSource();
    rainSrc.buffer = buf;
    rainSrc.loop = true;
    const rainHp = this.ctx.createBiquadFilter();
    rainHp.type = 'highpass';
    rainHp.frequency.value = 650;
    const rainLp = this.ctx.createBiquadFilter();
    rainLp.type = 'lowpass';
    rainLp.frequency.value = 3400;
    this.rainGain = this.ctx.createGain();
    this.rainGain.gain.value = 0;
    rainSrc.connect(rainHp);
    rainHp.connect(rainLp);
    rainLp.connect(this.rainGain);
    this.rainGain.connect(this.master);
    rainSrc.start();

    // Channel 2: Seven Seas Lagoon Night Breeze
    const breezeSrc = this.ctx.createBufferSource();
    breezeSrc.buffer = buf;
    breezeSrc.loop = true;
    const breezeLp = this.ctx.createBiquadFilter();
    breezeLp.type = 'lowpass';
    breezeLp.frequency.value = 420;
    this.breezeGain = this.ctx.createGain();
    this.breezeGain.gain.value = 0;
    breezeSrc.connect(breezeLp);
    breezeLp.connect(this.breezeGain);
    this.breezeGain.connect(this.master);
    breezeSrc.start();

    // Channel 3: Bayou Crickets Master Bus
    this.cricketGain = this.ctx.createGain();
    this.cricketGain.gain.value = 0;
    this.cricketGain.connect(this.master);
  }

  chirpOnce() {
    if (!this.ctx || !this.cricketGain || this.cricketGain.gain.value < 0.01) return;
    const now = this.ctx.currentTime;
    const baseFreq = 3950 + Math.random() * 350;
    for (let k = 0; k < 3; k++) {
      const t0 = now + k * 0.065;
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(baseFreq, t0);
      const env = this.ctx.createGain();
      env.gain.setValueAtTime(0.0001, t0);
      env.gain.linearRampToValueAtTime(0.06, t0 + 0.012);
      env.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.052);
      osc.connect(env);
      env.connect(this.cricketGain);
      osc.start(t0);
      osc.stop(t0 + 0.06);
    }
  }

  suspendImmediate() {
    if (this.cricketTimer) {
      clearInterval(this.cricketTimer);
      this.cricketTimer = null;
    }
    if (this.ctx) {
      const now = this.ctx.currentTime;
      this.rainGain?.gain.setValueAtTime(0, now);
      this.breezeGain?.gain.setValueAtTime(0, now);
      this.cricketGain?.gain.setValueAtTime(0, now);
      if (this.ctx.state === 'running') {
        this.ctx.suspend().catch(() => {});
      }
    }
    this.isRunning = false;
  }

  async sync(forceBackgrounded = false) {
    const amb = appState.settings.ambient || { rain: 0, crickets: 0, breeze: 0, autoRain: true };
    const weatherKind = getActiveWeatherKind();
    const autoRainLevel = amb.autoRain && (weatherKind === 'rain' || weatherKind === 'storm') ? 0.35 : 0;

    const rainLvl = Math.max(amb.rain || 0, autoRainLevel);
    const cricketLvl = amb.crickets || 0;
    const breezeLvl = amb.breeze || 0;

    const mutedOrVideo =
      forceBackgrounded ||
      document.hidden ||
      appState.settings.isMuted ||
      (appState.currentView === 'terrace' && appState.terraceVideoActive);
    const wantsAny = !mutedOrVideo && (rainLvl > 0.01 || cricketLvl > 0.01 || breezeLvl > 0.01);

    if (!wantsAny) {
      if (this.ctx && this.master) {
        const now = this.ctx.currentTime;
        this.rainGain?.gain.setTargetAtTime(0, now, 0.12);
        this.breezeGain?.gain.setTargetAtTime(0, now, 0.12);
        this.cricketGain?.gain.setTargetAtTime(0, now, 0.12);
        if (forceBackgrounded || document.hidden) {
          this.suspendImmediate();
          return;
        }
      }
      if (this.cricketTimer) {
        clearInterval(this.cricketTimer);
        this.cricketTimer = null;
      }
      this.isRunning = false;
      return;
    }

    this.init();
    if (!this.ctx) return;
    if (this.ctx.state === 'suspended') {
      try { await this.ctx.resume(); } catch {}
    }
    if (this.ctx.state !== 'running') return;

    const now = this.ctx.currentTime;
    this.rainGain.gain.setTargetAtTime(rainLvl * 0.42, now, 0.25);
    this.breezeGain.gain.setTargetAtTime(breezeLvl * 0.55, now, 0.25);
    this.cricketGain.gain.setTargetAtTime(cricketLvl * 0.48, now, 0.25);

    if (cricketLvl > 0.01 && !this.cricketTimer) {
      this.cricketTimer = setInterval(() => {
        if (Math.random() < 0.72) this.chirpOnce();
      }, 950);
    } else if (cricketLvl <= 0.01 && this.cricketTimer) {
      clearInterval(this.cricketTimer);
      this.cricketTimer = null;
    }
    this.isRunning = true;
  }
}
