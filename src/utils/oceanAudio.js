// Procedural Web Audio API Underwater Sound Engine
// Zero external MP3 assets, zero network fetches, default OFF for recruiter politeness.
// Synthesizes gentle deep-ocean ambient currents, soft sonar pings, and subtle bubble pops.

class OceanAudioEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.ambientGain = null;
    this.enabled = false;
    this.initialized = false;
  }

  ensureInit() {
    if (this.initialized || typeof window === 'undefined') return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    this.ctx = new AudioCtx();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = 0;
    this.masterGain.connect(this.ctx.destination);

    // Filtered brown-ish noise for calm underwater ambience
    const bufferSize = this.ctx.sampleRate * 3;
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    let lastOut = 0.0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      output[i] = (lastOut + 0.02 * white) / 1.02;
      lastOut = output[i];
      output[i] *= 2.2;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = noiseBuffer;
    noise.loop = true;

    const lpFilter = this.ctx.createBiquadFilter();
    lpFilter.type = 'lowpass';
    lpFilter.frequency.value = 210;
    lpFilter.Q.value = 1.6;

    // Slow LFO gently breathing the underwater filter cutoff
    const lfo = this.ctx.createOscillator();
    const lfoGain = this.ctx.createGain();
    lfo.frequency.value = 0.14;
    lfoGain.gain.value = 75;
    lfo.connect(lfoGain);
    lfoGain.connect(lpFilter.frequency);
    lfo.start();

    this.ambientGain = this.ctx.createGain();
    this.ambientGain.gain.value = 0.22;

    noise.connect(lpFilter);
    lpFilter.connect(this.ambientGain);
    this.ambientGain.connect(this.masterGain);
    noise.start();

    this.initialized = true;
  }

  async toggle(nextEnabled) {
    if (nextEnabled) {
      this.ensureInit();
      if (!this.ctx || !this.masterGain) return false;
      if (this.ctx.state === 'suspended') {
        await this.ctx.resume().catch(() => {});
      }
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
      this.masterGain.gain.linearRampToValueAtTime(0.65, now + 0.55);
      this.enabled = true;
      this.playBubblePop();
      return true;
    } else {
      if (this.ctx && this.masterGain) {
        const now = this.ctx.currentTime;
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
        this.masterGain.gain.linearRampToValueAtTime(0.0, now + 0.35);
      }
      this.enabled = false;
      return false;
    }
  }

  playSonarPing() {
    if (!this.enabled || !this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1120, now);
    osc.frequency.exponentialRampToValueAtTime(840, now + 0.75);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.09, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.15);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 1.2);
  }

  playBubblePop() {
    if (!this.enabled || !this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(320, now);
    osc.frequency.exponentialRampToValueAtTime(760, now + 0.09);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.08, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.16);
  }

  // Layered realistic bubble burst: elastic pop + micro-spray hiss + subtle sonar ripple chime
  playBubbleBurst() {
    if (!this.enabled || !this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;

    // 1. Hollow liquid pop transient
    const popOsc = this.ctx.createOscillator();
    const popGain = this.ctx.createGain();
    popOsc.type = 'sine';
    popOsc.frequency.setValueAtTime(240, now);
    popOsc.frequency.exponentialRampToValueAtTime(980, now + 0.075);
    popOsc.frequency.exponentialRampToValueAtTime(420, now + 0.14);
    popGain.gain.setValueAtTime(0.0001, now);
    popGain.gain.exponentialRampToValueAtTime(0.14, now + 0.012);
    popGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
    popOsc.connect(popGain);
    popGain.connect(this.masterGain);
    popOsc.start(now);
    popOsc.stop(now + 0.18);

    // 2. Band-passed water droplet spray noise burst
    const len = Math.floor(this.ctx.sampleRate * 0.22);
    const sprayBuf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const data = sprayBuf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 1.8);
    }
    const spray = this.ctx.createBufferSource();
    spray.buffer = sprayBuf;
    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(2400, now);
    bp.frequency.exponentialRampToValueAtTime(950, now + 0.2);
    bp.Q.value = 1.1;
    const sprayGain = this.ctx.createGain();
    sprayGain.gain.setValueAtTime(0.0001, now);
    sprayGain.gain.exponentialRampToValueAtTime(0.11, now + 0.018);
    sprayGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
    spray.connect(bp);
    bp.connect(sprayGain);
    sprayGain.connect(this.masterGain);
    spray.start(now);

    // 3. Delicate sonar wave harmonic echo
    const pingOsc = this.ctx.createOscillator();
    const pingGain = this.ctx.createGain();
    pingOsc.type = 'sine';
    pingOsc.frequency.setValueAtTime(1180, now + 0.04);
    pingOsc.frequency.exponentialRampToValueAtTime(880, now + 0.85);
    pingGain.gain.setValueAtTime(0.0001, now + 0.04);
    pingGain.gain.exponentialRampToValueAtTime(0.055, now + 0.07);
    pingGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.92);
    pingOsc.connect(pingGain);
    pingGain.connect(this.masterGain);
    pingOsc.start(now + 0.04);
    pingOsc.stop(now + 0.95);
  }
}

export const oceanAudio = new OceanAudioEngine();
