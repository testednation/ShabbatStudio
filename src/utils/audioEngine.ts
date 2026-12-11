import { MelodyArrangement } from '../types/zemirot';

const NOTE_SEMITONES: Record<string, number> = {
  C: 0,
  'C#': 1,
  Db: 1,
  D: 2,
  'D#': 3,
  Eb: 3,
  E: 4,
  F: 5,
  'F#': 6,
  Gb: 6,
  G: 7,
  'G#': 8,
  Ab: 8,
  A: 9,
  'A#': 10,
  Bb: 10,
  B: 11
};

const CHROMATIC_NAMES = ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'];

export function pitchToFrequency(pitch: string, transposeSemitones = 0): number | null {
  if (!pitch || pitch === 'R') return null;
  const match = pitch.match(/^([A-G][#b]?)(\d)$/);
  if (!match) return null;
  const semitone = NOTE_SEMITONES[match[1]];
  const octave = parseInt(match[2], 10);
  if (semitone === undefined) return null;
  const midi = (octave + 1) * 12 + semitone + transposeSemitones;
  return 440 * Math.pow(2, (midi - 69) / 12);
}

export function transposeKeyLabel(keySignature: string, semitones: number): string {
  if (!semitones) return keySignature;
  const match = keySignature.match(/^([A-G][#b]?)(.*)$/);
  if (!match) return keySignature;
  const baseIdx = NOTE_SEMITONES[match[1]];
  if (baseIdx === undefined) return keySignature;
  const nextIdx = (((baseIdx + semitones) % 12) + 12) % 12;
  return `${CHROMATIC_NAMES[nextIdx]}${match[2]}`;
}

export function getMelodyDurationSec(melody: MelodyArrangement, speedMultiplier = 1): number {
  const secPerBeat = 60 / (melody.tempoBpm * speedMultiplier);
  const totalBeats = melody.notes.reduce((sum, n) => sum + n.beats, 0);
  return totalBeats * secPerBeat;
}

export function formatDuration(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export interface PlaybackState {
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  activeNoteIndex: number;
  progressRatio: number;
}

class ShabbatMelodyEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private reverbNode: ConvolverNode | null = null;
  private activeNodes: AudioNode[] = [];
  private timerId: number | null = null;
  private rafId: number | null = null;
  private startCtxTime = 0;
  private offsetSec = 0;
  private currentMelody: MelodyArrangement | null = null;
  private speedMultiplier = 1;
  private transposeSemitones = 0;
  private loop = true;
  private isPlaying = false;
  private onUpdate: ((state: PlaybackState) => void) | null = null;

  private ensureContext(): AudioContext {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.72;

      // Create subtle warm wooden hall impulse response
      this.reverbNode = this.ctx.createConvolver();
      const length = this.ctx.sampleRate * 1.35;
      const impulse = this.ctx.createBuffer(2, length, this.ctx.sampleRate);
      for (let ch = 0; ch < 2; ch++) {
        const data = impulse.getChannelData(ch);
        for (let i = 0; i < length; i++) {
          const decay = Math.pow(1 - i / length, 2.8);
          data[i] = (Math.random() * 2 - 1) * decay * 0.28;
        }
      }
      this.reverbNode.buffer = impulse;

      const wetGain = this.ctx.createGain();
      wetGain.gain.value = 0.24;

      this.masterGain.connect(this.ctx.destination);
      this.masterGain.connect(this.reverbNode);
      this.reverbNode.connect(wetGain);
      wetGain.connect(this.ctx.destination);
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private clearScheduled() {
    if (this.timerId !== null) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }
    if (this.rafId !== null) {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    for (const node of this.activeNodes) {
      try {
        if ('stop' in node && typeof (node as OscillatorNode).stop === 'function') {
          (node as OscillatorNode).stop();
        }
        node.disconnect();
      } catch {
        // Ignore already stopped oscillators
      }
    }
    this.activeNodes = [];
  }

  private scheduleNote(
    ctx: AudioContext,
    freq: number,
    startTime: number,
    duration: number,
    profile: MelodyArrangement['instrumentProfile'],
    isBass = false
  ) {
    if (!this.masterGain) return;

    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    if (isBass) {
      osc1.type = 'triangle';
      osc2.type = 'sine';
      osc1.frequency.setValueAtTime(freq, startTime);
      osc2.frequency.setValueAtTime(freq * 2, startTime);
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(520, startTime);

      const peak = 0.14;
      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.linearRampToValueAtTime(peak, startTime + 0.045);
      gain.gain.exponentialRampToValueAtTime(peak * 0.45, startTime + Math.max(0.12, duration * 0.7));
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration + 0.18);
    } else if (profile === 'andalusian-oud') {
      osc1.type = 'triangle';
      osc2.type = 'sawtooth';
      osc1.frequency.setValueAtTime(freq, startTime);
      osc2.frequency.setValueAtTime(freq * 2, startTime);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(2200, startTime);
      filter.frequency.exponentialRampToValueAtTime(620, startTime + Math.min(duration, 0.55));

      const osc2Gain = ctx.createGain();
      osc2Gain.gain.value = 0.16;
      osc2.connect(osc2Gain);
      osc2Gain.connect(filter);
      osc1.connect(filter);

      const peak = 0.24;
      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.linearRampToValueAtTime(peak, startTime + 0.012);
      gain.gain.exponentialRampToValueAtTime(peak * 0.22, startTime + Math.max(0.1, duration * 0.85));
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration + 0.12);

      filter.connect(gain);
      gain.connect(this.masterGain);
      osc1.start(startTime);
      osc2.start(startTime);
      osc1.stop(startTime + duration + 0.16);
      osc2.stop(startTime + duration + 0.16);
      this.activeNodes.push(osc1, osc2, filter, gain, osc2Gain);
      return;
    } else if (profile === 'cantorial-strings') {
      osc1.type = 'triangle';
      osc2.type = 'sine';
      osc1.frequency.setValueAtTime(freq, startTime);
      osc2.frequency.setValueAtTime(freq * 1.003, startTime); // warm chorus detune

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1450, startTime);

      const peak = 0.2;
      const attack = Math.min(0.11, duration * 0.25);
      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.linearRampToValueAtTime(peak, startTime + attack);
      gain.gain.setValueAtTime(peak * 0.85, startTime + Math.max(attack, duration * 0.78));
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration + 0.2);
    } else if (profile === 'warm-piano') {
      osc1.type = 'triangle';
      osc2.type = 'sine';
      osc1.frequency.setValueAtTime(freq, startTime);
      osc2.frequency.setValueAtTime(freq * 2, startTime);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1850, startTime);
      filter.frequency.exponentialRampToValueAtTime(880, startTime + duration);

      const peak = 0.22;
      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.linearRampToValueAtTime(peak, startTime + 0.018);
      gain.gain.exponentialRampToValueAtTime(peak * 0.42, startTime + duration * 0.8);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration + 0.16);
    } else {
      // chamber-harp default
      osc1.type = 'triangle';
      osc2.type = 'sine';
      osc1.frequency.setValueAtTime(freq, startTime);
      osc2.frequency.setValueAtTime(freq * 2, startTime);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1700, startTime);
      filter.frequency.exponentialRampToValueAtTime(750, startTime + duration);

      const peak = 0.22;
      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.linearRampToValueAtTime(peak, startTime + 0.016);
      gain.gain.exponentialRampToValueAtTime(peak * 0.35, startTime + duration * 0.82);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration + 0.22);
    }

    const harmonicGain = ctx.createGain();
    harmonicGain.gain.value = isBass ? 0.15 : 0.22;
    osc1.connect(filter);
    osc2.connect(harmonicGain);
    harmonicGain.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    osc1.start(startTime);
    osc2.start(startTime);
    osc1.stop(startTime + duration + 0.25);
    osc2.stop(startTime + duration + 0.25);

    this.activeNodes.push(osc1, osc2, filter, gain, harmonicGain);
  }

  public play(
    melody: MelodyArrangement,
    options: {
      startOffsetSec?: number;
      speed?: number;
      transpose?: number;
      loop?: boolean;
      onUpdate?: (state: PlaybackState) => void;
    } = {}
  ) {
    this.clearScheduled();
    const ctx = this.ensureContext();
    this.currentMelody = melody;
    this.speedMultiplier = options.speed ?? this.speedMultiplier;
    this.transposeSemitones = options.transpose ?? this.transposeSemitones;
    this.loop = options.loop ?? this.loop;
    this.onUpdate = options.onUpdate ?? this.onUpdate;

    const totalDuration = getMelodyDurationSec(melody, this.speedMultiplier);
    const startOffset = Math.min(Math.max(0, options.startOffsetSec ?? 0), Math.max(0, totalDuration - 0.05));
    this.offsetSec = startOffset;
    this.startCtxTime = ctx.currentTime + 0.04;
    this.isPlaying = true;

    const secPerBeat = 60 / (melody.tempoBpm * this.speedMultiplier);
    let cursorSec = 0;

    for (const note of melody.notes) {
      const noteDur = note.beats * secPerBeat;
      const noteEnd = cursorSec + noteDur;

      if (noteEnd > startOffset) {
        const relativeStart = Math.max(0, cursorSec - startOffset);
        const playableDur = Math.max(0.06, noteEnd - Math.max(cursorSec, startOffset));
        const scheduleAt = this.startCtxTime + relativeStart;

        const leadFreq = pitchToFrequency(note.pitch, this.transposeSemitones);
        if (leadFreq) {
          this.scheduleNote(ctx, leadFreq, scheduleAt, playableDur * 0.94, melody.instrumentProfile, false);
        }
        if (note.bass) {
          const bassFreq = pitchToFrequency(note.bass, this.transposeSemitones);
          if (bassFreq) {
            this.scheduleNote(ctx, bassFreq, scheduleAt, playableDur * 1.15, melody.instrumentProfile, true);
          }
        }
      }
      cursorSec = noteEnd;
    }

    const remainingMs = Math.max(50, (totalDuration - startOffset) * 1000 + 60);
    this.timerId = window.setTimeout(() => {
      if (!this.isPlaying || !this.currentMelody) return;
      if (this.loop) {
        this.play(this.currentMelody, {
          startOffsetSec: 0,
          speed: this.speedMultiplier,
          transpose: this.transposeSemitones,
          loop: this.loop,
          onUpdate: this.onUpdate ?? undefined
        });
      } else {
        this.stop();
      }
    }, remainingMs);

    const tick = () => {
      if (!this.isPlaying || !this.ctx || !this.currentMelody) return;
      const elapsed = Math.max(0, this.ctx.currentTime - this.startCtxTime);
      const currentTime = Math.min(totalDuration, this.offsetSec + elapsed);

      // Compute active note index
      let acc = 0;
      let activeIdx = 0;
      for (let i = 0; i < this.currentMelody.notes.length; i++) {
        const dur = this.currentMelody.notes[i].beats * secPerBeat;
        if (currentTime >= acc && currentTime < acc + dur) {
          activeIdx = i;
          break;
        }
        acc += dur;
        activeIdx = i;
      }

      this.onUpdate?.({
        isPlaying: true,
        currentTime,
        duration: totalDuration,
        activeNoteIndex: activeIdx,
        progressRatio: totalDuration > 0 ? Math.min(1, currentTime / totalDuration) : 0
      });

      this.rafId = window.requestAnimationFrame(tick);
    };

    this.rafId = window.requestAnimationFrame(tick);
  }

  public pause(): number {
    if (!this.isPlaying || !this.ctx || !this.currentMelody) return this.offsetSec;
    const totalDuration = getMelodyDurationSec(this.currentMelody, this.speedMultiplier);
    const elapsed = Math.max(0, this.ctx.currentTime - this.startCtxTime);
    const pausedAt = Math.min(totalDuration, this.offsetSec + elapsed);
    this.isPlaying = false;
    this.offsetSec = pausedAt;
    this.clearScheduled();
    this.onUpdate?.({
      isPlaying: false,
      currentTime: pausedAt,
      duration: totalDuration,
      activeNoteIndex: -1,
      progressRatio: totalDuration > 0 ? pausedAt / totalDuration : 0
    });
    return pausedAt;
  }

  public stop() {
    const duration = this.currentMelody
      ? getMelodyDurationSec(this.currentMelody, this.speedMultiplier)
      : 0;
    this.isPlaying = false;
    this.offsetSec = 0;
    this.clearScheduled();
    this.onUpdate?.({
      isPlaying: false,
      currentTime: 0,
      duration,
      activeNoteIndex: -1,
      progressRatio: 0
    });
  }

  public setSpeed(speed: number) {
    if (!this.currentMelody) {
      this.speedMultiplier = speed;
      return;
    }
    const wasPlaying = this.isPlaying;
    const oldDuration = getMelodyDurationSec(this.currentMelody, this.speedMultiplier);
    const currentPos = wasPlaying ? this.pause() : this.offsetSec;
    const ratio = oldDuration > 0 ? currentPos / oldDuration : 0;
    this.speedMultiplier = speed;
    const newDuration = getMelodyDurationSec(this.currentMelody, speed);
    const newOffset = ratio * newDuration;
    this.offsetSec = newOffset;
    if (wasPlaying) {
      this.play(this.currentMelody, {
        startOffsetSec: newOffset,
        speed,
        transpose: this.transposeSemitones,
        loop: this.loop,
        onUpdate: this.onUpdate ?? undefined
      });
    } else {
      this.onUpdate?.({
        isPlaying: false,
        currentTime: newOffset,
        duration: newDuration,
        activeNoteIndex: -1,
        progressRatio: newDuration > 0 ? newOffset / newDuration : 0
      });
    }
  }

  public setTranspose(semitones: number) {
    const clamped = Math.max(-6, Math.min(6, Math.round(semitones)));
    this.transposeSemitones = clamped;
    if (!this.currentMelody) return;
    if (this.isPlaying) {
      const currentPos = this.pause();
      this.play(this.currentMelody, {
        startOffsetSec: currentPos,
        speed: this.speedMultiplier,
        transpose: clamped,
        loop: this.loop,
        onUpdate: this.onUpdate ?? undefined
      });
    }
  }
}

export const melodyEngine = new ShabbatMelodyEngine();
