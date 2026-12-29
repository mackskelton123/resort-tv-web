/**
 * Main Street, U.S.A. Web Audio Engine (4-Instrument Lookahead Scheduler)
 */
export class MainStreetAudioEngine {
  constructor(options = {}) {
    this.audioCtx = null;
    this.masterGain = null;
    this.compressor = null;
    this.noiseBuffer = null;
    this.channels = {
      piano: { gainNode: null, volume: 0.85 },
      bass: { gainNode: null, volume: 0.85 },
      calliope: { gainNode: null, volume: 0.65 },
      percussion: { gainNode: null, volume: 0.55 }
    };
    this.masterVolume = typeof options.masterVolume === 'number' ? options.masterVolume : 0.75;
    this.autoRotate = options.autoRotate !== undefined ? options.autoRotate : true;
    this.onTrackChange = typeof options.onTrackChange === 'function' ? options.onTrackChange : null;

    this.isPlaying = false;
    this.currentTrackIndex = 0;
    this.currentStep = 0;
    this.loopsCompleted = 0;
    this.nextNoteTime = 0;
    this.schedulerTimerId = null;
    this.lookaheadMs = 25;
    this.scheduleAheadSec = 0.12;
    this.tracks = MainStreetAudioEngine.buildTracks();
  }

  static noteToFreq(note) {
    if (!note || note === '-') return null;
    const map = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
    const m = /^([A-G])([#b]?)(-?\d)$/.exec(note);
    if (!m) return null;
    const semi = map[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0);
    const midi = (parseInt(m[3], 10) + 1) * 12 + semi;
    return 440 * Math.pow(2, (midi - 69) / 12);
  }

  static buildTracks() {
    const t1Chords = [
      { root: 'C2', fifth: 'G2', pah: ['E3', 'G3', 'C4'] }, { root: 'C2', fifth: 'G2', pah: ['E3', 'G3', 'C4'] },
      { root: 'G2', fifth: 'D2', pah: ['F3', 'G3', 'B3'] }, { root: 'C2', fifth: 'G2', pah: ['E3', 'G3', 'C4'] },
      { root: 'F2', fifth: 'C2', pah: ['F3', 'A3', 'C4'] }, { root: 'C2', fifth: 'G2', pah: ['E3', 'G3', 'C4'] },
      { root: 'D2', fifth: 'A2', pah: ['F#3', 'A3', 'C4'] }, { root: 'G2', fifth: 'D2', pah: ['F3', 'G3', 'B3'] },
      { root: 'C2', fifth: 'G2', pah: ['E3', 'G3', 'C4'] }, { root: 'C2', fifth: 'G2', pah: ['E3', 'Bb3', 'C4'] },
      { root: 'F2', fifth: 'C2', pah: ['F3', 'A3', 'C4'] }, { root: 'F2', fifth: 'C2', pah: ['F3', 'Ab3', 'C4'] },
      { root: 'C2', fifth: 'G2', pah: ['E3', 'G3', 'C4'] }, { root: 'A2', fifth: 'E2', pah: ['G3', 'C#4', 'E4'] },
      { root: 'D2', fifth: 'G2', pah: ['F3', 'A3', 'B3'] }, { root: 'C2', fifth: 'G2', pah: ['E3', 'G3', 'C4'] }
    ];
    const t1Mel = [
      ['E4', null, 'G4', 'A4', null, 'G4', 'E4', null], ['C4', null, 'D4', 'E4', null, 'G4', 'E4', null],
      ['D4', null, 'F4', 'A4', null, 'G4', 'F4', null], ['E4', null, 'G4', 'C5', null, 'G4', 'E4', null],
      ['A4', null, 'C5', 'A4', null, 'F4', 'A4', null], ['G4', null, 'E4', 'C4', null, 'E4', 'G4', null],
      ['F#4', null, 'A4', 'C5', null, 'A4', 'F#4', null], ['G4', null, 'B4', 'D5', null, 'B4', 'G4', null],
      ['E5', null, 'D5', 'C5', null, 'A4', 'G4', null], ['E5', null, 'D5', 'C5', null, 'Bb4', 'G4', null],
      ['A4', null, 'C5', 'F5', null, 'E5', 'D5', null], ['C5', null, 'Ab4', 'F4', null, 'Ab4', 'C5', null],
      ['G4', null, 'C5', 'E5', null, 'G5', 'E5', null], ['E5', null, 'C#5', 'A4', null, 'B4', 'C#5', null],
      ['D5', null, 'C5', 'B4', null, 'A4', 'B4', null], ['C5', null, 'G4', 'E4', 'C5', null, null, null]
    ];
    const t1Cal = [
      [null, null, null, null, null, null, null, null], [null, null, null, null, 'E5', null, null, null],
      [null, null, null, null, null, null, null, null], ['C5', null, 'E5', 'G5', null, null, null, null],
      ['F5', null, null, null, 'C5', null, null, null], ['E5', null, null, null, 'C5', null, null, null],
      ['D5', null, null, null, 'C5', null, null, null], ['B4', null, 'D5', null, 'G5', null, null, null],
      ['E5', null, 'G5', null, 'E5', null, 'C5', null], ['E5', null, 'G5', null, 'Bb4', null, null, null],
      ['F5', null, 'A5', null, 'F5', null, 'C5', null], ['F5', null, 'Ab5', null, 'F5', null, null, null],
      ['E5', null, 'G5', null, 'C6', null, null, null], ['E5', null, null, null, 'C#5', null, null, null],
      ['D5', null, 'F5', null, 'G5', null, null, null], ['C6', null, null, null, 'C5', null, null, null]
    ];

    const t2Chords = [
      { root: 'F2', pah: ['A3', 'C4', 'F4'] }, { root: 'F2', pah: ['A3', 'C4', 'F4'] },
      { root: 'C2', pah: ['G3', 'Bb3', 'E4'] }, { root: 'F2', pah: ['A3', 'C4', 'F4'] },
      { root: 'Bb2', pah: ['F3', 'Bb3', 'D4'] }, { root: 'F2', pah: ['A3', 'C4', 'F4'] },
      { root: 'G2', pah: ['G3', 'B3', 'D4'] }, { root: 'C2', pah: ['G3', 'Bb3', 'E4'] },
      { root: 'F2', pah: ['A3', 'C4', 'F4'] }, { root: 'A2', pah: ['A3', 'C#4', 'E4'] },
      { root: 'D2', pah: ['A3', 'D4', 'F4'] }, { root: 'Bb2', pah: ['F3', 'Bb3', 'D4'] },
      { root: 'F2', pah: ['A3', 'C4', 'F4'] }, { root: 'C2', pah: ['G3', 'Bb3', 'E4'] },
      { root: 'F2', pah: ['A3', 'C4', 'F4'] }, { root: 'F2', pah: ['A3', 'C4', 'F4'] }
    ];
    const t2Mel = [
      ['C5', null, 'A4', null, 'F4', null], ['A4', null, 'C5', null, 'F5', null],
      ['E5', null, 'D5', null, 'C5', 'Bb4'], ['A4', null, null, null, 'C5', null],
      ['D5', null, 'C5', null, 'Bb4', null], ['C5', null, 'A4', null, 'F4', null],
      ['G4', null, 'A4', null, 'B4', null], ['C5', null, null, null, null, null],
      ['F5', null, 'E5', null, 'D5', null], ['E5', null, 'C#5', null, 'A4', null],
      ['D5', null, 'E5', null, 'F5', null], ['D5', null, 'Bb4', null, 'D5', null],
      ['C5', null, 'A4', null, 'C5', null], ['E5', null, 'D5', null, 'C5', null],
      ['F5', null, null, null, 'C5', null], ['F5', null, null, null, null, null]
    ];
    const t2Cal = [
      ['F5', null, 'C5', null, 'A4', null], ['C5', null, 'F5', null, 'A5', null],
      ['G5', null, 'E5', null, 'C5', null], ['F5', null, null, null, null, null],
      ['F5', null, 'D5', null, 'Bb4', null], ['F5', null, 'C5', null, 'A4', null],
      ['D5', null, 'G5', null, 'F5', null], ['E5', null, null, null, 'C5', null],
      ['A5', null, 'G5', null, 'F5', null], ['G5', null, 'E5', null, 'C#5', null],
      ['F5', null, 'A5', null, 'D5', null], ['F5', null, 'D5', null, 'Bb4', null],
      ['F5', null, 'C5', null, 'A4', null], ['G5', null, 'E5', null, 'C5', null],
      ['A5', null, null, null, 'F5', null], ['F5', null, null, null, null, null]
    ];

    const t3Chords = [
      { root: 'G2', fifth: 'D2', pah: ['G3', 'B3', 'D4'] }, { root: 'G2', fifth: 'D2', pah: ['G3', 'B3', 'D4'] },
      { root: 'D2', fifth: 'A2', pah: ['F#3', 'A3', 'C4'] }, { root: 'G2', fifth: 'D2', pah: ['G3', 'B3', 'D4'] },
      { root: 'C2', fifth: 'G2', pah: ['G3', 'C4', 'E4'] }, { root: 'G2', fifth: 'D2', pah: ['G3', 'B3', 'D4'] },
      { root: 'A2', fifth: 'E2', pah: ['G3', 'A3', 'C#4'] }, { root: 'D2', fifth: 'A2', pah: ['F#3', 'A3', 'C4'] },
      { root: 'G2', fifth: 'D2', pah: ['G3', 'B3', 'D4'] }, { root: 'E2', fifth: 'B2', pah: ['G3', 'B3', 'E4'] },
      { root: 'C2', fifth: 'G2', pah: ['G3', 'C4', 'E4'] }, { root: 'D2', fifth: 'A2', pah: ['F#3', 'A3', 'C4'] },
      { root: 'G2', fifth: 'D2', pah: ['G3', 'B3', 'D4'] }, { root: 'C2', fifth: 'G2', pah: ['G3', 'C4', 'E4'] },
      { root: 'D2', fifth: 'A2', pah: ['F#3', 'A3', 'C4'] }, { root: 'G2', fifth: 'D2', pah: ['G3', 'B3', 'D4'] }
    ];
    const t3Mel = [
      ['D4', null, 'G4', null, 'B4', null, 'D5', null], ['B4', null, 'G4', 'A4', 'B4', null, 'G4', null],
      ['A4', null, 'F#4', 'G4', 'A4', null, 'C5', null], ['B4', null, 'G4', null, 'D4', null, null, null],
      ['E5', null, 'C5', null, 'G4', null, 'C5', null], ['D5', null, 'B4', null, 'G4', null, 'B4', null],
      ['A4', null, 'C#5', null, 'E5', null, 'C#5', null], ['D5', null, 'A4', 'B4', 'C5', null, 'A4', null],
      ['G5', null, 'F#5', 'E5', 'D5', null, 'B4', null], ['E5', null, 'D5', 'C5', 'B4', null, 'G4', null],
      ['C5', null, 'E5', null, 'G5', null, 'E5', null], ['D5', null, 'C5', 'B4', 'A4', null, 'D5', null],
      ['G5', null, 'D5', null, 'B4', null, 'G4', null], ['E5', null, 'C5', null, 'E5', null, 'G5', null],
      ['F#5', null, 'D5', null, 'A4', null, 'D5', null], ['G5', null, 'D5', 'B4', 'G5', null, null, null]
    ];
    const t3Cal = [
      ['G5', null, null, null, 'D5', null, null, null], ['G5', null, null, null, 'B4', null, null, null],
      ['F#5', null, null, null, 'A5', null, null, null], ['G5', null, 'D5', null, null, null, null, null],
      ['G5', null, 'E5', null, 'C5', null, null, null], ['G5', null, 'D5', null, 'B4', null, null, null],
      ['E5', null, null, null, 'A5', null, null, null], ['F#5', null, null, null, 'D5', null, null, null],
      ['B5', null, null, null, 'G5', null, null, null], ['G5', null, null, null, 'E5', null, null, null],
      ['E5', null, 'G5', null, 'C6', null, null, null], ['A5', null, null, null, 'F#5', null, null, null],
      ['B5', null, 'G5', null, 'D5', null, null, null], ['C6', null, 'G5', null, 'E5', null, null, null],
      ['A5', null, 'F#5', null, 'D5', null, null, null], ['G5', null, null, null, 'G5', null, null, null]
    ];

    return [
      { title: 'Trolley Down the Avenue', bpm: 108, timeSig: '2/4', stepsPerBar: 8, stepDurBeats: 0.25, bars: 16, chords: t1Chords, mel: t1Mel, cal: t1Cal },
      { title: 'Gaslamp Carousel Waltz', bpm: 128, timeSig: '3/4', stepsPerBar: 6, stepDurBeats: 0.5, bars: 16, chords: t2Chords, mel: t2Mel, cal: t2Cal },
      { title: 'Town Square Promenade', bpm: 114, timeSig: '2/4', stepsPerBar: 8, stepDurBeats: 0.25, bars: 16, chords: t3Chords, mel: t3Mel, cal: t3Cal }
    ];
  }

  initAudio() {
    if (this.audioCtx) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    this.audioCtx = new AC();
    this.masterGain = this.audioCtx.createGain();
    this.masterGain.gain.value = this.masterVolume;

    this.compressor = this.audioCtx.createDynamicsCompressor();
    this.compressor.threshold.value = -14;
    this.compressor.ratio.value = 3.5;

    this.masterGain.connect(this.compressor);
    this.compressor.connect(this.audioCtx.destination);

    Object.keys(this.channels).forEach((k) => {
      const g = this.audioCtx.createGain();
      g.gain.value = this.channels[k].volume;
      g.connect(this.masterGain);
      this.channels[k].gainNode = g;
    });

    const bufSize = this.audioCtx.sampleRate;
    this.noiseBuffer = this.audioCtx.createBuffer(1, bufSize, this.audioCtx.sampleRate);
    const data = this.noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufSize; i++) data[i] = Math.random() * 2 - 1;
  }

  playTackPiano(freq, time, dur = 0.28, vel = 0.28) {
    if (!freq || !this.audioCtx) return;
    const ctx = this.audioCtx;
    const out = this.channels.piano.gainNode;
    const o1 = ctx.createOscillator();
    const o2 = ctx.createOscillator();
    o1.type = 'triangle';
    o2.type = 'sawtooth';
    o1.frequency.setValueAtTime(freq, time);
    o2.frequency.setValueAtTime(freq * 1.004, time);
    const o2g = ctx.createGain();
    o2g.gain.setValueAtTime(0.25, time);
    const flt = ctx.createBiquadFilter();
    flt.type = 'lowpass';
    flt.frequency.setValueAtTime(3200, time);
    flt.frequency.exponentialRampToValueAtTime(1100, time + dur);
    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, time);
    env.gain.linearRampToValueAtTime(vel, time + 0.008);
    env.gain.exponentialRampToValueAtTime(0.0001, time + dur + 0.08);
    o1.connect(flt);
    o2.connect(o2g);
    o2g.connect(flt);
    flt.connect(env);
    env.connect(out);
    o1.start(time);
    o2.start(time);
    o1.stop(time + dur + 0.1);
    o2.stop(time + dur + 0.1);
  }

  playTuba(freq, time, dur = 0.24, vel = 0.42) {
    if (!freq || !this.audioCtx) return;
    const ctx = this.audioCtx;
    const out = this.channels.bass.gainNode;
    const o1 = ctx.createOscillator();
    const o2 = ctx.createOscillator();
    o1.type = 'triangle';
    o2.type = 'sawtooth';
    o1.frequency.setValueAtTime(freq, time);
    o2.frequency.setValueAtTime(freq, time);
    const sg = ctx.createGain();
    sg.gain.setValueAtTime(0.32, time);
    const flt = ctx.createBiquadFilter();
    flt.type = 'lowpass';
    flt.frequency.setValueAtTime(410, time);
    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, time);
    env.gain.linearRampToValueAtTime(vel, time + 0.02);
    env.gain.exponentialRampToValueAtTime(0.0001, time + dur);
    o1.connect(flt);
    o2.connect(sg);
    sg.connect(flt);
    flt.connect(env);
    env.connect(out);
    o1.start(time);
    o2.start(time);
    o1.stop(time + dur + 0.04);
    o2.stop(time + dur + 0.04);
  }

  playPahChord(notes, time, dur = 0.14, vel = 0.13) {
    if (!notes || !this.audioCtx) return;
    const ctx = this.audioCtx;
    const out = this.channels.bass.gainNode;
    notes.forEach((n) => {
      const f = MainStreetAudioEngine.noteToFreq(n);
      if (!f) return;
      const o = ctx.createOscillator();
      o.type = 'triangle';
      o.frequency.setValueAtTime(f, time);
      const flt = ctx.createBiquadFilter();
      flt.type = 'lowpass';
      flt.frequency.setValueAtTime(1500, time);
      const env = ctx.createGain();
      env.gain.setValueAtTime(0.0001, time);
      env.gain.linearRampToValueAtTime(vel, time + 0.008);
      env.gain.exponentialRampToValueAtTime(0.0001, time + dur);
      o.connect(flt);
      flt.connect(env);
      env.connect(out);
      o.start(time);
      o.stop(time + dur + 0.03);
    });
  }

  playCalliope(freq, time, dur = 0.32, vel = 0.16) {
    if (!freq || !this.audioCtx) return;
    const ctx = this.audioCtx;
    const out = this.channels.calliope.gainNode;
    const o1 = ctx.createOscillator();
    const o2 = ctx.createOscillator();
    const lfo = ctx.createOscillator();
    o1.type = 'sine';
    o2.type = 'triangle';
    o1.frequency.setValueAtTime(freq, time);
    o2.frequency.setValueAtTime(freq * 2, time);
    lfo.frequency.setValueAtTime(5.6, time);
    const lg = ctx.createGain();
    lg.gain.setValueAtTime(freq * 0.006, time);
    lfo.connect(lg);
    lg.connect(o1.frequency);
    const hg = ctx.createGain();
    hg.gain.setValueAtTime(0.2, time);
    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, time);
    env.gain.linearRampToValueAtTime(vel, time + 0.035);
    env.gain.exponentialRampToValueAtTime(0.0001, time + dur + 0.08);
    o1.connect(env);
    o2.connect(hg);
    hg.connect(env);
    env.connect(out);
    lfo.start(time);
    o1.start(time);
    o2.start(time);
    lfo.stop(time + dur + 0.1);
    o1.stop(time + dur + 0.1);
    o2.stop(time + dur + 0.1);
  }

  playBrush(time, vel = 0.12) {
    if (!this.audioCtx || !this.noiseBuffer) return;
    const ctx = this.audioCtx;
    const out = this.channels.percussion.gainNode;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const flt = ctx.createBiquadFilter();
    flt.type = 'bandpass';
    flt.frequency.setValueAtTime(4200, time);
    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, time);
    env.gain.linearRampToValueAtTime(vel, time + 0.006);
    env.gain.exponentialRampToValueAtTime(0.0001, time + 0.075);
    src.connect(flt);
    flt.connect(env);
    env.connect(out);
    src.start(time);
    src.stop(time + 0.09);
  }

  scheduleStep(stepIdx, time) {
    const track = this.tracks[this.currentTrackIndex];
    const barIdx = Math.floor(stepIdx / track.stepsPerBar);
    const stepInBar = stepIdx % track.stepsPerBar;
    const chord = track.chords[barIdx];
    const spb = 60 / track.bpm;

    const mNote = track.mel[barIdx][stepInBar];
    if (mNote) {
      this.playTackPiano(
        MainStreetAudioEngine.noteToFreq(mNote),
        time,
        track.timeSig === '3/4' ? spb * 0.85 : spb * 0.48,
        0.28
      );
    }

    if (track.timeSig === '2/4') {
      if (stepInBar === 0) this.playTuba(MainStreetAudioEngine.noteToFreq(chord.root), time, spb * 0.45, 0.42);
      else if (stepInBar === 2) {
        this.playPahChord(chord.pah, time, spb * 0.28, 0.13);
        this.playBrush(time, 0.12);
      } else if (stepInBar === 4) {
        this.playTuba(MainStreetAudioEngine.noteToFreq(chord.fifth || chord.root), time, spb * 0.45, 0.38);
      } else if (stepInBar === 6) {
        this.playPahChord(chord.pah, time, spb * 0.28, 0.13);
        this.playBrush(time, 0.12);
      }
    } else {
      if (stepInBar === 0) this.playTuba(MainStreetAudioEngine.noteToFreq(chord.root), time, spb * 0.72, 0.40);
      else if (stepInBar === 2) {
        this.playPahChord(chord.pah, time, spb * 0.4, 0.12);
        this.playBrush(time, 0.1);
      } else if (stepInBar === 4) {
        this.playPahChord(chord.pah, time, spb * 0.4, 0.10);
        this.playBrush(time, 0.08);
      }
    }

    const cNote = track.cal[barIdx][stepInBar];
    if (cNote) this.playCalliope(MainStreetAudioEngine.noteToFreq(cNote), time, spb * 0.55, 0.15);
  }

  advanceStep() {
    const track = this.tracks[this.currentTrackIndex];
    this.nextNoteTime += (60 / track.bpm) * track.stepDurBeats;
    this.currentStep++;
    if (this.currentStep >= track.bars * track.stepsPerBar) {
      this.currentStep = 0;
      this.loopsCompleted++;
      if (this.autoRotate && this.loopsCompleted >= 2) {
        this.loopsCompleted = 0;
        this.currentTrackIndex = (this.currentTrackIndex + 1) % this.tracks.length;
        if (this.onTrackChange) {
          this.onTrackChange(this.tracks[this.currentTrackIndex].title, this.currentTrackIndex);
        }
      }
    }
  }

  tick() {
    if (!this.isPlaying || !this.audioCtx || document.hidden) return;
    while (this.nextNoteTime < this.audioCtx.currentTime + this.scheduleAheadSec) {
      this.scheduleStep(this.currentStep, this.nextNoteTime);
      this.advanceStep();
    }
  }

  async start() {
    this.initAudio();
    if (!this.audioCtx) return false;
    if (this.audioCtx.state === 'suspended') {
      try { await this.audioCtx.resume(); } catch {}
    }
    if (this.audioCtx.state !== 'running') return false;
    if (this.isPlaying) return true;
    this.isPlaying = true;
    this.nextNoteTime = this.audioCtx.currentTime + 0.05;
    this.schedulerTimerId = setInterval(() => this.tick(), this.lookaheadMs);
    if (this.onTrackChange) {
      this.onTrackChange(this.tracks[this.currentTrackIndex].title, this.currentTrackIndex);
    }
    return true;
  }

  stop() {
    this.isPlaying = false;
    if (this.schedulerTimerId) {
      clearInterval(this.schedulerTimerId);
      this.schedulerTimerId = null;
    }
    if (this.audioCtx && this.audioCtx.state === 'running') {
      this.audioCtx.suspend().catch(() => {});
    }
  }

  setTrack(idx) {
    this.currentTrackIndex = idx % this.tracks.length;
    this.currentStep = 0;
    this.loopsCompleted = 0;
    if (this.onTrackChange) {
      this.onTrackChange(this.tracks[this.currentTrackIndex].title, this.currentTrackIndex);
    }
  }

  setMasterVolume(v) {
    this.masterVolume = v;
    if (this.masterGain && this.audioCtx) {
      this.masterGain.gain.setTargetAtTime(v, this.audioCtx.currentTime, 0.02);
    }
  }

  setChannelVolume(k, v) {
    if (!this.channels[k]) return;
    this.channels[k].volume = v;
    if (this.channels[k].gainNode && this.audioCtx) {
      this.channels[k].gainNode.gain.setTargetAtTime(v, this.audioCtx.currentTime, 0.02);
    }
  }
}
