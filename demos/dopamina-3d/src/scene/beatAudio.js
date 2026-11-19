/**
 * Lightweight procedural 118 BPM synth-funk beat synced to the animation phase.
 * Starts muted by default and toggles cleanly via user action.
 */
export class BeatAudio {
  constructor() {
    this.ctx = null;
    this.enabled = false;
    this.lastStep = -1;
  }

  toggle() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return false;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    this.enabled = !this.enabled;
    this.lastStep = -1;
    return this.enabled;
  }

  stop() {
    this.enabled = false;
  }

  update(beatPhase, isPlaying) {
    if (!this.enabled || !isPlaying || !this.ctx) return;

    // 4 sixteenth-note steps per beat
    const step = Math.floor(beatPhase * 4);
    if (step === this.lastStep) return;
    this.lastStep = step;

    const now = this.ctx.currentTime;
    const stepInBar = ((step % 16) + 16) % 16;

    // Punchy cartoon kick on 0, 6, 8, 14
    if (stepInBar === 0 || stepInBar === 6 || stepInBar === 8 || stepInBar === 14) {
      this._kick(now);
    }
    // Crisp clap/snare on 4 & 12
    if (stepInBar === 4 || stepInBar === 12) {
      this._snare(now);
    }
    // Funky bass groove
    const bassNotes = {
      0: 98.0,   // G2
      3: 116.54, // Bb2
      6: 130.81, // C3
      8: 98.0,   // G2
      11: 146.83,// D3
      14: 130.81,// C3
    };
    if (bassNotes[stepInBar]) {
      this._bass(now, bassNotes[stepInBar]);
    }
  }

  _kick(t) {
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(135, t);
    osc.frequency.exponentialRampToValueAtTime(42, t + 0.11);
    gain.gain.setValueAtTime(0.24, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.14);
    osc.connect(gain).connect(this.ctx.destination);
    osc.start(t);
    osc.stop(t + 0.15);
  }

  _snare(t) {
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(220, t);
    osc.frequency.exponentialRampToValueAtTime(95, t + 0.08);
    gain.gain.setValueAtTime(0.11, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.09);
    osc.connect(gain).connect(this.ctx.destination);
    osc.start(t);
    osc.stop(t + 0.1);
  }

  _bass(t, freq) {
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(freq, t);
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(620, t);
    filter.frequency.exponentialRampToValueAtTime(220, t + 0.14);
    gain.gain.setValueAtTime(0.09, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
    osc.connect(filter).connect(gain).connect(this.ctx.destination);
    osc.start(t);
    osc.stop(t + 0.17);
  }
}
