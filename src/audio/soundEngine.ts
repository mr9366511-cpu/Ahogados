/**
 * Procedural Web Audio API sound & cheerful menu music synthesizer for Ahogado.
 * Zero external audio files required.
 */
class SoundEngine {
  private ctx: AudioContext | null = null;
  private muted: boolean = false;
  private lastBubbleTime: number = 0;

  // Cheerful menu music scheduler state
  private menuMusicPlaying: boolean = false;
  private menuTimerId: number | null = null;
  private menuStep: number = 0;
  private menuGainNode: GainNode | null = null;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private getActiveContext(): AudioContext | null {
    if (this.muted) return null;
    return this.ensureContext();
  }

  public unlock(): boolean {
    const ctx = this.ensureContext();
    return Boolean(ctx && ctx.state === 'running');
  }

  public setMuted(muted: boolean): void {
    this.muted = muted;
    if (muted) {
      this.stopMenuMusic();
    }
  }

  public isMuted(): boolean {
    return this.muted;
  }

  /**
   * Starts a cheerful, bouncy marimba/chiptune loop for the Title Screen.
   * Automatically stops cleanly when stopMenuMusic() is called.
   */
  public startMenuMusic(): void {
    if (this.muted || this.menuMusicPlaying) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    this.menuMusicPlaying = true;
    this.menuStep = 0;

    // Master gain for menu music so stopping cuts cleanly
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.9, ctx.currentTime);
    masterGain.connect(ctx.destination);
    this.menuGainNode = masterGain;

    // 16-step cheerful C-major / F-major / G7 marimba melody (MIDI-like Hz)
    const melody: (number | null)[] = [
      523.25, // C5
      659.25, // E5
      783.99, // G5
      659.25, // E5
      880.0,  // A5
      783.99, // G5
      659.25, // E5
      null,
      698.46, // F5
      880.0,  // A5
      783.99, // G5
      659.25, // E5
      587.33, // D5
      659.25, // E5
      523.25, // C5
      null,
      523.25, // C5
      659.25, // E5
      783.99, // G5
      1046.5, // C6
      880.0,  // A5
      783.99, // G5
      698.46, // F5
      659.25, // E5
      587.33, // D5
      698.46, // F5
      659.25, // E5
      587.33, // D5
      523.25, // C5
      null,
      783.99, // G5
      null,
    ];

    const bass: (number | null)[] = [
      130.81, null, 196.0, null, // C3, G3
      174.61, null, 130.81, null, // F3, C3
      174.61, null, 220.0, null, // F3, A3
      196.0,  null, 130.81, null, // G3, C3
      130.81, null, 196.0, null, // C3, G3
      174.61, null, 220.0, null, // F3, A3
      196.0,  null, 146.83, null, // G3, D3
      130.81, null, 196.0, null, // C3, G3
    ];

    const playStep = () => {
      if (!this.menuMusicPlaying || this.muted || !this.ctx || !this.menuGainNode) {
        return;
      }
      if (this.ctx.state !== 'running') {
        void this.ctx.resume();
        return;
      }

      const now = this.ctx.currentTime;
      const stepIdx = this.menuStep % melody.length;
      const melFreq = melody[stepIdx];
      const bassFreq = bass[stepIdx];

      // Marimba lead note (soft triangle + harmonic sine ping)
      if (melFreq) {
        const osc = this.ctx.createOscillator();
        const overtone = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(melFreq, now);

        overtone.type = 'sine';
        overtone.frequency.setValueAtTime(melFreq * 2, now);

        const overtoneGain = this.ctx.createGain();
        overtoneGain.gain.setValueAtTime(0.18, now);

        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.095, now + 0.012);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);

        osc.connect(gain);
        overtone.connect(overtoneGain);
        overtoneGain.connect(gain);
        gain.connect(this.menuGainNode);

        osc.start(now);
        overtone.start(now);
        osc.stop(now + 0.22);
        overtone.stop(now + 0.22);
      }

      // Bouncy chiptune/marimba bass note
      if (bassFreq) {
        const bOsc = this.ctx.createOscillator();
        const bGain = this.ctx.createGain();
        bOsc.type = 'sine';
        bOsc.frequency.setValueAtTime(bassFreq, now);

        bGain.gain.setValueAtTime(0.001, now);
        bGain.gain.linearRampToValueAtTime(0.08, now + 0.015);
        bGain.gain.exponentialRampToValueAtTime(0.001, now + 0.26);

        bOsc.connect(bGain);
        bGain.connect(this.menuGainNode);
        bOsc.start(now);
        bOsc.stop(now + 0.28);
      }

      this.menuStep = (this.menuStep + 1) % melody.length;
    };

    // Play first note immediately, then 185ms per 8th-note (~162 BPM upbeat)
    playStep();
    this.menuTimerId = window.setInterval(playStep, 185);
  }

  public stopMenuMusic(): void {
    this.menuMusicPlaying = false;
    if (this.menuTimerId !== null) {
      window.clearInterval(this.menuTimerId);
      this.menuTimerId = null;
    }
    if (this.menuGainNode && this.ctx) {
      try {
        const now = this.ctx.currentTime;
        this.menuGainNode.gain.cancelScheduledValues(now);
        this.menuGainNode.gain.setValueAtTime(0.0001, now);
        this.menuGainNode.disconnect();
      } catch {
        // Ignore disconnect errors if context already closed
      }
      this.menuGainNode = null;
    }
  }

  public isMenuMusicPlaying(): boolean {
    return this.menuMusicPlaying;
  }

  /**
   * Bright crystalline chime for a correct letter guess.
   */
  public playCorrect(): void {
    const ctx = this.getActiveContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const notes = [587.33, 880]; // D5 -> A5

    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.055);
      osc.frequency.exponentialRampToValueAtTime(
        freq * 1.04,
        now + i * 0.055 + 0.14
      );

      gain.gain.setValueAtTime(0.001, now + i * 0.055);
      gain.gain.linearRampToValueAtTime(0.14, now + i * 0.055 + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.055 + 0.19);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now + i * 0.055);
      osc.stop(now + i * 0.055 + 0.21);
    });
  }

  /**
   * Error alert tone paired with water surge/splash filtered noise.
   */
  public playWrongSplash(): void {
    const ctx = this.getActiveContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    const alertOsc = ctx.createOscillator();
    const alertGain = ctx.createGain();
    alertOsc.type = 'triangle';
    alertOsc.frequency.setValueAtTime(210, now);
    alertOsc.frequency.exponentialRampToValueAtTime(115, now + 0.22);

    alertGain.gain.setValueAtTime(0.001, now);
    alertGain.gain.linearRampToValueAtTime(0.18, now + 0.015);
    alertGain.gain.exponentialRampToValueAtTime(0.001, now + 0.26);

    alertOsc.connect(alertGain);
    alertGain.connect(ctx.destination);
    alertOsc.start(now);
    alertOsc.stop(now + 0.28);

    this.playSplashNoise(ctx, now, 0.34, 0.24);
  }

  /**
   * Sound for Extra Hint wildcard: sparkle chime + heavy +10% water splash.
   */
  public playHintPenalty(): void {
    const ctx = this.getActiveContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    // Sparkle reveal notes
    [659.25, 987.77].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.045);

      gain.gain.setValueAtTime(0.001, now + i * 0.045);
      gain.gain.linearRampToValueAtTime(0.12, now + i * 0.045 + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.045 + 0.18);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.045);
      osc.stop(now + i * 0.045 + 0.2);
    });

    // +10% water splash
    this.playSplashNoise(ctx, now + 0.08, 0.36, 0.26);
  }

  private playSplashNoise(
    ctx: AudioContext,
    startTime: number,
    duration: number,
    volume: number
  ): void {
    const bufferSize = Math.floor(ctx.sampleRate * duration);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.45));
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(420, startTime);
    filter.frequency.exponentialRampToValueAtTime(1350, startTime + 0.16);
    filter.frequency.exponentialRampToValueAtTime(580, startTime + duration);
    filter.Q.value = 1.6;

    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.001, startTime);
    noiseGain.gain.linearRampToValueAtTime(volume, startTime + 0.03);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

    noise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(ctx.destination);
    noise.start(startTime);

    const glug = ctx.createOscillator();
    const glugGain = ctx.createGain();
    glug.type = 'sine';
    glug.frequency.setValueAtTime(260, startTime + 0.08);
    glug.frequency.exponentialRampToValueAtTime(640, startTime + 0.22);

    glugGain.gain.setValueAtTime(0.001, startTime + 0.08);
    glugGain.gain.linearRampToValueAtTime(0.11, startTime + 0.11);
    glugGain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.24);

    glug.connect(glugGain);
    glugGain.connect(ctx.destination);
    glug.start(startTime + 0.08);
    glug.stop(startTime + 0.25);
  }

  /**
   * Synthetic bubble "bloop" played periodically when water is in the danger zone (>75%).
   */
  public playDangerBubble(): void {
    const ctx = this.getActiveContext();
    if (!ctx) return;

    const nowMs = performance.now();
    if (nowMs - this.lastBubbleTime < 420) return;
    this.lastBubbleTime = nowMs;

    const now = ctx.currentTime;
    const baseFreq = 320 + Math.random() * 240;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(baseFreq, now);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 2.1, now + 0.09);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.085, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.11);
  }

  /**
   * Cheerful victory fanfare + soft water drain sound.
   */
  public playVictory(): void {
    const ctx = this.getActiveContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5];

    notes.forEach((freq, idx) => {
      const start = now + idx * 0.09;
      const dur = idx === notes.length - 1 ? 0.5 : 0.22;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, start);

      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.15, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, start + dur);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + dur + 0.02);
    });

    const dur = 0.85;
    const bufferSize = Math.floor(ctx.sampleRate * dur);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1100, now + 0.1);
    filter.frequency.exponentialRampToValueAtTime(180, now + 0.1 + dur);

    const nGain = ctx.createGain();
    nGain.gain.setValueAtTime(0.001, now + 0.1);
    nGain.gain.linearRampToValueAtTime(0.11, now + 0.2);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.1 + dur);

    noise.connect(filter);
    filter.connect(nGain);
    nGain.connect(ctx.destination);
    noise.start(now + 0.1);
  }

  /**
   * Muffled underwater defeat chord.
   */
  public playDefeat(): void {
    const ctx = this.getActiveContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const notes = [329.63, 293.66, 246.94, 174.61];

    notes.forEach((freq, idx) => {
      const start = now + idx * 0.13;
      const dur = idx === notes.length - 1 ? 0.65 : 0.26;

      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, start);
      osc.frequency.linearRampToValueAtTime(freq * 0.94, start + dur);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(520, start);
      filter.frequency.exponentialRampToValueAtTime(190, start + dur);

      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.12, start + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, start + dur);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + dur + 0.02);
    });
  }
}

export const soundEngine = new SoundEngine();
