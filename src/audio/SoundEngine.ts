import type { SoundEventType } from '../types/game';

const MUSIC_STORAGE_KEY = 'bejgli_music_on';
const SFX_STORAGE_KEY = 'bejgli_sfx_on';

// Gentle festive C-major / A-minor winter music-box waltz (MIDI -> Hz)
function midiToHz(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

const MELODY_NOTES: (number | null)[] = [
  76, 79, 81, 79, 76, 74, 72, null,
  74, 76, 79, 74, 72, null, 71, null,
  72, 76, 79, 84, 83, 81, 79, null,
  77, 76, 74, 76, 72, null, null, null,
  79, 79, 81, 79, 76, 74, 72, null,
  77, 77, 79, 77, 74, null, 71, null,
  72, 74, 76, 79, 81, 79, 76, 74,
  72, null, null, null, null, null, null, null,
];

const BASS_NOTES: (number | null)[] = [
  48, null, null, null, 52, null, null, null,
  50, null, null, null, 55, null, null, null,
  48, null, null, null, 57, null, null, null,
  53, null, 55, null, 48, null, null, null,
  48, null, null, null, 52, null, null, null,
  53, null, null, null, 55, null, null, null,
  48, null, 53, null, 55, null, 55, null,
  48, null, null, null, null, null, null, null,
];

const THROTTLE_MS: Partial<Record<SoundEventType, number>> = {
  shot: 90,
  soothe: 75,
  sanity_hit: 140,
};

export class SoundEngine {
  private ctx: AudioContext | null = null;
  private musicGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private musicTimer: number | null = null;
  private stepIdx = 0;
  private lastPlayed: Partial<Record<SoundEventType, number>> = {};

  musicEnabled: boolean;
  sfxEnabled: boolean;

  constructor() {
    this.musicEnabled = this.readFlag(MUSIC_STORAGE_KEY, true);
    this.sfxEnabled = this.readFlag(SFX_STORAGE_KEY, true);

    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
          this.stopMusicLoop();
        } else if (this.musicEnabled && this.ctx?.state === 'running') {
          this.startMusicLoop();
        }
      });
    }
  }

  private readFlag(key: string, fallback: boolean): boolean {
    try {
      const val = window.localStorage.getItem(key);
      if (val === '0') return false;
      if (val === '1') return true;
    } catch {
      // ignore storage errors
    }
    return fallback;
  }

  private saveFlag(key: string, enabled: boolean): void {
    try {
      window.localStorage.setItem(key, enabled ? '1' : '0');
    } catch {
      // ignore storage errors
    }
  }

  unlock(): void {
    if (typeof window === 'undefined') return;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();
      this.musicGain = this.ctx.createGain();
      this.musicGain.gain.value = 0.065;
      this.musicGain.connect(this.ctx.destination);

      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.value = 0.16;
      this.sfxGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    if (this.musicEnabled) {
      this.startMusicLoop();
    }
  }

  toggleMusic(): boolean {
    this.musicEnabled = !this.musicEnabled;
    this.saveFlag(MUSIC_STORAGE_KEY, this.musicEnabled);
    if (this.musicEnabled) {
      this.unlock();
      this.startMusicLoop();
    } else {
      this.stopMusicLoop();
    }
    return this.musicEnabled;
  }

  toggleSfx(): boolean {
    this.sfxEnabled = !this.sfxEnabled;
    this.saveFlag(SFX_STORAGE_KEY, this.sfxEnabled);
    if (this.sfxEnabled) {
      this.unlock();
      this.play('build');
    }
    return this.sfxEnabled;
  }

  private startMusicLoop(): void {
    if (this.musicTimer !== null || typeof window === 'undefined') return;
    this.musicTimer = window.setInterval(() => {
      if (!this.musicEnabled || !this.ctx || !this.musicGain || this.ctx.state !== 'running') return;
      const now = this.ctx.currentTime;
      const mel = MELODY_NOTES[this.stepIdx];
      const bass = BASS_NOTES[this.stepIdx];
      if (mel !== null) this.musicBoxNote(midiToHz(mel), now, 0.42, 0.65);
      if (bass !== null) this.warmBassNote(midiToHz(bass), now, 0.72, 0.35);
      this.stepIdx = (this.stepIdx + 1) % MELODY_NOTES.length;
    }, 265);
  }

  private stopMusicLoop(): void {
    if (this.musicTimer !== null && typeof window !== 'undefined') {
      window.clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
  }

  private musicBoxNote(freq: number, start: number, dur: number, vol: number): void {
    if (!this.ctx || !this.musicGain) return;
    const osc = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const env = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, start);
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 2, start);
    const overtone = this.ctx.createGain();
    overtone.gain.value = 0.25;

    env.gain.setValueAtTime(0.0001, start);
    env.gain.exponentialRampToValueAtTime(vol, start + 0.015);
    env.gain.exponentialRampToValueAtTime(0.0001, start + dur);

    osc.connect(env);
    osc2.connect(overtone);
    overtone.connect(env);
    env.connect(this.musicGain);

    osc.start(start);
    osc2.start(start);
    osc.stop(start + dur + 0.03);
    osc2.stop(start + dur + 0.03);
  }

  private warmBassNote(freq: number, start: number, dur: number, vol: number): void {
    if (!this.ctx || !this.musicGain) return;
    const osc = this.ctx.createOscillator();
    const env = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, start);
    env.gain.setValueAtTime(0.0001, start);
    env.gain.exponentialRampToValueAtTime(vol, start + 0.03);
    env.gain.exponentialRampToValueAtTime(0.0001, start + dur);
    osc.connect(env);
    env.connect(this.musicGain);
    osc.start(start);
    osc.stop(start + dur + 0.04);
  }

  private tone(
    freqStart: number,
    freqEnd: number,
    dur: number,
    type: OscillatorType = 'sine',
    vol = 0.45,
    delay = 0,
  ): void {
    if (!this.ctx || !this.sfxGain) return;
    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const env = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(Math.max(40, freqStart), now);
    if (freqEnd !== freqStart) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), now + dur);
    }
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(vol, now + 0.012);
    env.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(env);
    env.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  play(event: SoundEventType): void {
    if (!this.sfxEnabled || !this.ctx || this.ctx.state !== 'running') return;
    const nowMs = performance.now();
    const minGap = THROTTLE_MS[event] ?? 0;
    const prev = this.lastPlayed[event] ?? 0;
    if (minGap > 0 && nowMs - prev < minGap) return;
    this.lastPlayed[event] = nowMs;

    switch (event) {
      case 'build':
        this.tone(360, 520, 0.09, 'triangle', 0.45);
        this.tone(540, 720, 0.09, 'sine', 0.3, 0.04);
        break;
      case 'upgrade':
        this.tone(523, 523, 0.09, 'triangle', 0.4, 0);
        this.tone(659, 659, 0.09, 'triangle', 0.4, 0.07);
        this.tone(784, 1046, 0.16, 'sine', 0.45, 0.14);
        break;
      case 'sell':
        this.tone(660, 880, 0.08, 'sine', 0.35);
        this.tone(880, 620, 0.09, 'triangle', 0.28, 0.06);
        break;
      case 'shot':
        this.tone(420, 210, 0.055, 'triangle', 0.16);
        break;
      case 'soothe':
        this.tone(680, 960, 0.07, 'sine', 0.18);
        break;
      case 'walker_greet':
        this.tone(587, 587, 0.09, 'sine', 0.4, 0);
        this.tone(784, 988, 0.18, 'triangle', 0.42, 0.08);
        break;
      case 'burnout':
        this.tone(320, 140, 0.22, 'sawtooth', 0.25);
        break;
      case 'miracle':
        this.tone(523, 784, 0.14, 'triangle', 0.45, 0);
        this.tone(659, 988, 0.14, 'triangle', 0.45, 0.07);
        this.tone(784, 1318, 0.28, 'sine', 0.5, 0.14);
        break;
      case 'wave_start':
        this.tone(392, 523, 0.12, 'triangle', 0.38);
        this.tone(523, 659, 0.16, 'triangle', 0.4, 0.09);
        break;
      case 'wave_clear':
        this.tone(523, 523, 0.1, 'triangle', 0.4, 0);
        this.tone(659, 659, 0.1, 'triangle', 0.4, 0.08);
        this.tone(784, 1046, 0.24, 'sine', 0.48, 0.16);
        break;
      case 'boss_spawn':
        this.tone(150, 92, 0.34, 'sawtooth', 0.35, 0);
        this.tone(196, 110, 0.36, 'triangle', 0.32, 0.14);
        break;
      case 'sanity_hit':
        this.tone(220, 120, 0.14, 'square', 0.22);
        break;
      case 'dilemma':
        this.tone(440, 587, 0.1, 'sine', 0.34, 0);
        this.tone(659, 784, 0.16, 'sine', 0.36, 0.08);
        break;
      case 'victory':
        [523, 659, 784, 1046, 1318].forEach((n, i) => {
          this.tone(n, n, 0.26, i % 2 === 0 ? 'triangle' : 'sine', 0.45, i * 0.09);
        });
        break;
      case 'burnout_end':
        [392, 349, 311, 261].forEach((n, i) => {
          this.tone(n, n * 0.96, 0.24, 'triangle', 0.38, i * 0.14);
        });
        break;
    }
  }
}
