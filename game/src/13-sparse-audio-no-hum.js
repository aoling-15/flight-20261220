// Sparse plucked notes and short effects only — no sustained low drone.
// M mutes. Audio starts on first user gesture.
FL.audio = {
  ctx: null, muted: false, timer: null,
  ensure() {
    if (this.ctx || this.muted) return;
    try { this.ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; }
    const notes = [523.25, 587.33, 659.25, 783.99, 880.0];
    const pluck = () => {
      if (!this.ctx || this.muted) return;
      const t = this.ctx.currentTime, o = this.ctx.createOscillator(), g = this.ctx.createGain();
      o.type = "triangle"; o.frequency.value = notes[Math.floor(Math.random() * notes.length)];
      g.gain.setValueAtTime(0.05, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 1.4);
      o.connect(g).connect(this.ctx.destination); o.start(t); o.stop(t + 1.5);
      this.timer = setTimeout(pluck, 2600 + Math.random() * 3200);
    };
    pluck();
  },
  blip(freq, dur, vol) {
    if (!this.ctx || this.muted) return;
    const t = this.ctx.currentTime, o = this.ctx.createOscillator(), g = this.ctx.createGain();
    o.type = "sine"; o.frequency.value = freq;
    g.gain.setValueAtTime(vol || 0.08, t); g.gain.exponentialRampToValueAtTime(0.0001, t + (dur || 0.25));
    o.connect(g).connect(this.ctx.destination); o.start(t); o.stop(t + (dur || 0.25) + 0.05);
  },
  gate() { this.blip(880, 0.3, 0.09); setTimeout(() => this.blip(1318, 0.35, 0.07), 90); },
  miss() { this.blip(220, 0.35, 0.08); },
  thump() { this.blip(140, 0.18, 0.12); },
  toggleMute() { this.muted = !this.muted; if (this.muted && this.timer) clearTimeout(this.timer); if (!this.muted) this.ensure(); return this.muted; },
};
