/**
 * Bayou Dixieland Jazz Engine (Port Orleans â€“ Riverside Fallback Synth)
 */
import { MainStreetAudioEngine } from './mainstreet-synth.js?v=20261228v41';

export class BayouJazzAudioEngine {
  constructor() {
    this.audioCtx = null;
    this.masterGain = null;
    this.noiseBuffer = null;
    this.isPlaying = false;
    this.step = 0;
    this.nextTime = 0;
    this.timerId = null;
    this.bassWalk = [
      'Bb1', 'D2', 'F2', 'G2', 'Bb1', 'D2', 'F2', 'G2', 'Eb2', 'G2', 'Bb2', 'G2', 'Bb1', 'D2', 'F2', 'F#2',
      'G2', 'Bb2', 'D2', 'F2', 'C2', 'E2', 'G2', 'Bb2', 'F2', 'A2', 'C2', 'Eb2', 'Bb1', 'F2', 'Bb1', 'F2'
    ];
    this.banjoChords = [
      ['D3', 'F3', 'Bb3'], ['D3', 'F3', 'Bb3'], ['Eb3', 'G3', 'Bb3'], ['D3', 'F3', 'Bb3'],
      ['D3', 'G3', 'Bb3'], ['E3', 'G3', 'C4'], ['Eb3', 'A3', 'C4'], ['D3', 'F3', 'Bb3']
    ];
    this.clarinetBars = [
      ['F4', null, 'G4', 'Bb4', null, 'C5', 'D5', null], ['C5', null, 'Bb4', 'G4', 'F4', null, null, null],
      ['G4', null, 'Bb4', 'Eb5', null, 'D5', 'C5', null], ['Bb4', null, 'G4', 'F4', 'D4', null, null, null],
      ['D5', null, 'C5', 'Bb4', null, 'G4', 'Bb4', null], ['C5', null, 'G4', 'E4', 'G4', null, 'C5', null],
      ['A4', null, 'C5', 'Eb5', null, 'D5', 'C5', null], ['Bb4', null, 'F4', 'D4', 'Bb4', null, null, null]
    ];
  }

  init() {
    if (this.audioCtx) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    this.audioCtx = new AC();
    this.masterGain = this.audioCtx.createGain();
    this.masterGain.gain.value = 0.65;
    this.masterGain.connect(this.audioCtx.destination);
    const bs = this.audioCtx.sampleRate;
    this.noiseBuffer = this.audioCtx.createBuffer(1, bs, bs);
    const d = this.noiseBuffer.getChannelData(0);
    for (let i = 0; i < bs; i++) d[i] = Math.random() * 2 - 1;
  }

  playUprightBass(freq, time) {
    if (!freq || !this.audioCtx) return;
    const ctx = this.audioCtx;
    const o = ctx.createOscillator();
    o.type = 'triangle';
    o.frequency.setValueAtTime(freq, time);
    const flt = ctx.createBiquadFilter();
    flt.type = 'lowpass';
    flt.frequency.setValueAtTime(340, time);
    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, time);
    env.gain.linearRampToValueAtTime(0.45, time + 0.015);
    env.gain.exponentialRampToValueAtTime(0.0001, time + 0.38);
    o.connect(flt);
    flt.connect(env);
    env.connect(this.masterGain);
    o.start(time);
    o.stop(time + 0.42);
  }

  playBanjoStrum(notes, time) {
    if (!this.audioCtx) return;
    notes.forEach((n, idx) => {
      const f = MainStreetAudioEngine.noteToFreq(n);
      if (!f) return;
      const ctx = this.audioCtx;
      const t = time + idx * 0.012;
      const o = ctx.createOscillator();
      o.type = 'sawtooth';
      o.frequency.setValueAtTime(f, t);
      const flt = ctx.createBiquadFilter();
      flt.type = 'bandpass';
      flt.frequency.setValueAtTime(1600, t);
      flt.Q.value = 1.4;
      const env = ctx.createGain();
      env.gain.setValueAtTime(0.0001, t);
      env.gain.linearRampToValueAtTime(0.11, t + 0.004);
      env.gain.exponentialRampToValueAtTime(0.0001, t + 0.14);
      o.connect(flt);
      flt.connect(env);
      env.connect(this.masterGain);
      o.start(t);
      o.stop(t + 0.16);
    });
  }

  playClarinet(freq, time) {
    if (!freq || !this.audioCtx) return;
    const ctx = this.audioCtx;
    const o = ctx.createOscillator();
    o.type = 'square';
    o.frequency.setValueAtTime(freq, time);
    const flt = ctx.createBiquadFilter();
    flt.type = 'lowpass';
    flt.frequency.setValueAtTime(1450, time);
    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, time);
    env.gain.linearRampToValueAtTime(0.14, time + 0.03);
    env.gain.exponentialRampToValueAtTime(0.0001, time + 0.42);
    o.connect(flt);
    flt.connect(env);
    env.connect(this.masterGain);
    o.start(time);
    o.stop(time + 0.46);
  }

  playBrush(time) {
    if (!this.audioCtx || !this.noiseBuffer) return;
    const ctx = this.audioCtx;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const flt = ctx.createBiquadFilter();
    flt.type = 'bandpass';
    flt.frequency.setValueAtTime(3600, time);
    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, time);
    env.gain.linearRampToValueAtTime(0.09, time + 0.01);
    env.gain.exponentialRampToValueAtTime(0.0001, time + 0.11);
    src.connect(flt);
    flt.connect(env);
    env.connect(this.masterGain);
    src.start(time);
    src.stop(time + 0.13);
  }

  schedule(stepIdx, time) {
    const bar = Math.floor(stepIdx / 8) % 8;
    const sub = stepIdx % 8;
    if (sub % 2 === 0) {
      this.playUprightBass(MainStreetAudioEngine.noteToFreq(this.bassWalk[bar * 4 + sub / 2]), time);
    }
    if (sub === 2 || sub === 6) {
      this.playBanjoStrum(this.banjoChords[bar], time);
      this.playBrush(time);
    }
    const cNote = this.clarinetBars[bar][sub];
    if (cNote) this.playClarinet(MainStreetAudioEngine.noteToFreq(cNote), time);
  }

  async start() {
    this.init();
    if (!this.audioCtx) return false;
    if (this.audioCtx.state === 'suspended') {
      try { await this.audioCtx.resume(); } catch {}
    }
    if (this.audioCtx.state !== 'running') return false;
    if (this.isPlaying) return true;
    this.isPlaying = true;
    this.nextTime = this.audioCtx.currentTime + 0.05;
    this.timerId = setInterval(() => {
      if (!this.isPlaying || !this.audioCtx || document.hidden) return;
      while (this.nextTime < this.audioCtx.currentTime + 0.12) {
        this.schedule(this.step, this.nextTime);
        this.nextTime += (60 / 98) * (this.step % 2 === 0 ? 0.58 : 0.42);
        this.step = (this.step + 1) % 64;
      }
    }, 25);
    return true;
  }

  stop() {
    this.isPlaying = false;
    if (this.timerId) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
    if (this.audioCtx && this.audioCtx.state === 'running') {
      this.audioCtx.suspend().catch(() => {});
    }
  }
}
