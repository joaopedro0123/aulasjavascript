// Áudio 100% procedural com espacialização HRTF, oclusão por paredes e reverb.
export class Sound {
  constructor() { this.ctx = null; this.enabled = true; }
  init() {
    if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    const ctx = this.ctx = new AC();
    this.master = ctx.createGain(); this.master.gain.value = 0.8;
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -14; comp.ratio.value = 6; comp.attack.value = 0.002; comp.release.value = 0.2;
    this.muffle = ctx.createBiquadFilter(); this.muffle.type = 'lowpass'; this.muffle.frequency.value = 20000;
    this.master.connect(this.muffle); this.muffle.connect(comp); comp.connect(ctx.destination);
    // reverb
    this.reverb = ctx.createConvolver();
    this.reverb.buffer = this.impulse(1.6, 2.6);
    this.wet = ctx.createGain(); this.wet.gain.value = 0.35;
    this.reverb.connect(this.wet); this.wet.connect(this.master);
    // ruído
    const len = ctx.sampleRate * 2;
    this.noise = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = this.noise.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    this.brown = ctx.createBuffer(1, len, ctx.sampleRate);
    const b = this.brown.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) { last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02; b[i] = last * 3.5; }
    this.startAmbient();
  }
  impulse(dur, decay) {
    const ctx = this.ctx, len = ctx.sampleRate * dur;
    const buf = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) {
      const d = buf.getChannelData(c);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay);
    }
    return buf;
  }
  setListener(p, f, u) {
    if (!this.ctx) return;
    const l = this.ctx.listener, t = this.ctx.currentTime;
    if (l.positionX) {
      l.positionX.setValueAtTime(p.x, t); l.positionY.setValueAtTime(p.y, t); l.positionZ.setValueAtTime(p.z, t);
      l.forwardX.setValueAtTime(f.x, t); l.forwardY.setValueAtTime(f.y, t); l.forwardZ.setValueAtTime(f.z, t);
      l.upX.setValueAtTime(u.x, t); l.upY.setValueAtTime(u.y, t); l.upZ.setValueAtTime(u.z, t);
    } else { l.setPosition(p.x, p.y, p.z); l.setOrientation(f.x, f.y, f.z, u.x, u.y, u.z); }
  }
  // Abafamento global (flashbang, explosão perto)
  deafen(amount, dur) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime, f = this.muffle.frequency;
    f.cancelScheduledValues(t);
    f.setValueAtTime(300 + (1 - amount) * 3000, t);
    f.exponentialRampToValueAtTime(20000, t + dur);
  }
  out(pos, occ, vol, ref = 3, wet = 0.3) {
    const ctx = this.ctx;
    const g = ctx.createGain(); g.gain.value = vol;
    let node = g;
    if (occ) {
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 650;
      g.connect(lp); node = lp; g.gain.value = vol * 0.55;
    }
    if (pos) {
      const p = ctx.createPanner();
      p.panningModel = 'HRTF'; p.distanceModel = 'inverse'; p.refDistance = ref; p.maxDistance = 200; p.rolloffFactor = 1.1;
      p.positionX ? (p.positionX.value = pos.x, p.positionY.value = pos.y, p.positionZ.value = pos.z) : p.setPosition(pos.x, pos.y, pos.z);
      node.connect(p); node = p;
    }
    node.connect(this.master);
    if (wet) { const w = ctx.createGain(); w.gain.value = wet; node.connect(w); w.connect(this.reverb); }
    return g;
  }
  noiseSrc(rate = 1) {
    const s = this.ctx.createBufferSource();
    s.buffer = this.noise; s.playbackRate.value = rate;
    return s;
  }
  env(g, t, a, peak, dec) {
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + a);
    g.gain.exponentialRampToValueAtTime(0.0001, t + a + dec);
  }
  shot(kind, pos, occ, self) {
    if (!this.ctx) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const P = {
      rifle: { f: 1400, q: 0.6, dec: 0.22, thump: 70, vol: 1.0, crack: 3800 },
      smg: { f: 1800, q: 0.8, dec: 0.13, thump: 95, vol: 0.75, crack: 3000 },
      shotgun: { f: 700, q: 0.5, dec: 0.38, thump: 50, vol: 1.2, crack: 2200 },
      dmr: { f: 1000, q: 0.5, dec: 0.35, thump: 55, vol: 1.3, crack: 4200 },
      pistol: { f: 1600, q: 0.9, dec: 0.14, thump: 110, vol: 0.7, crack: 3200 },
    }[kind] || {};
    const o = this.out(pos, occ, (self ? 0.55 : 1) * P.vol, self ? 1 : 6, 0.45);
    // estampido
    const n = this.noiseSrc(0.9 + Math.random() * 0.2);
    const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = P.f * (0.9 + Math.random() * 0.2); bp.Q.value = P.q;
    const ng = ctx.createGain();
    this.env(ng, t, 0.002, 1.4, P.dec);
    n.connect(bp); bp.connect(ng); ng.connect(o);
    n.start(t, Math.random()); n.stop(t + P.dec + 0.1);
    // estalo supersônico
    const c = this.noiseSrc(1.5);
    const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = P.crack;
    const cg = ctx.createGain();
    this.env(cg, t, 0.001, 0.9, 0.05);
    c.connect(hp); hp.connect(cg); cg.connect(o);
    c.start(t, Math.random()); c.stop(t + 0.1);
    // pancada grave
    const osc = ctx.createOscillator(); osc.type = 'sine';
    osc.frequency.setValueAtTime(P.thump * 2.2, t); osc.frequency.exponentialRampToValueAtTime(P.thump * 0.5, t + 0.15);
    const og = ctx.createGain();
    this.env(og, t, 0.002, 1.2, 0.18);
    osc.connect(og); og.connect(o);
    osc.start(t); osc.stop(t + 0.25);
    // cauda distante (eco do prédio)
    if (!self) {
      const tail = this.noiseSrc(0.5);
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 500;
      const tg = ctx.createGain();
      this.env(tg, t + 0.02, 0.03, 0.5, 0.9);
      tail.connect(lp); lp.connect(tg); tg.connect(o);
      tail.start(t, Math.random()); tail.stop(t + 1.1);
    }
  }
  play(name, pos, occ = false, vol = 1) {
    if (!this.ctx) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const o = this.out(pos, occ, vol, 2, 0.25);
    const noiseHit = (freq, type, q, a, peak, dec, rate = 1, delay = 0) => {
      const n = this.noiseSrc(rate);
      const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q;
      const g = ctx.createGain();
      this.env(g, t + delay, a, peak, dec);
      n.connect(f); f.connect(g); g.connect(o);
      n.start(t + delay, Math.random()); n.stop(t + delay + a + dec + 0.05);
    };
    const tone = (f0, f1, type, a, peak, dec, delay = 0) => {
      const s = ctx.createOscillator(); s.type = type;
      s.frequency.setValueAtTime(f0, t + delay); s.frequency.exponentialRampToValueAtTime(Math.max(1, f1), t + delay + a + dec);
      const g = ctx.createGain();
      this.env(g, t + delay, a, peak, dec);
      s.connect(g); g.connect(o);
      s.start(t + delay); s.stop(t + delay + a + dec + 0.05);
    };
    switch (name) {
      case 'step': noiseHit(500 + Math.random() * 300, 'bandpass', 1.2, 0.005, 0.5, 0.08, 0.8); noiseHit(2500, 'highpass', 1, 0.002, 0.12, 0.03, 1, 0.02); break;
      case 'stepWet': noiseHit(900, 'bandpass', 0.8, 0.005, 0.5, 0.12, 0.7); noiseHit(4000, 'highpass', 1, 0.01, 0.2, 0.1); break;
      case 'reload': noiseHit(2400, 'bandpass', 3, 0.002, 0.6, 0.04); noiseHit(1600, 'bandpass', 4, 0.002, 0.8, 0.05, 1, 0.35); tone(900, 600, 'square', 0.002, 0.05, 0.03, 0.36); break;
      case 'bolt': noiseHit(3000, 'bandpass', 5, 0.002, 0.7, 0.04); noiseHit(2000, 'bandpass', 5, 0.002, 0.7, 0.05, 1, 0.12); break;
      case 'shell': tone(5200, 4800, 'triangle', 0.001, 0.08, 0.08); tone(6100, 5900, 'triangle', 0.001, 0.05, 0.05, 0.09); break;
      case 'empty': noiseHit(3500, 'bandpass', 6, 0.001, 0.5, 0.03); break;
      case 'hit': noiseHit(300, 'lowpass', 1, 0.002, 1.2, 0.12); tone(160, 60, 'sine', 0.002, 0.8, 0.1); break;
      case 'hitmarker': tone(1800, 1700, 'square', 0.001, 0.08, 0.04); break;
      case 'headshot': tone(2600, 2400, 'square', 0.001, 0.1, 0.05); noiseHit(6000, 'highpass', 1, 0.001, 0.4, 0.06); break;
      case 'impactWall': noiseHit(1800 + Math.random() * 800, 'bandpass', 1.5, 0.001, 0.6, 0.06); break;
      case 'impactWood': noiseHit(700, 'bandpass', 2, 0.001, 0.8, 0.08); break;
      case 'ricochet': tone(3000 + Math.random() * 1500, 900, 'sine', 0.001, 0.12, 0.35); break;
      case 'glass': for (let i = 0; i < 6; i++) tone(3000 + Math.random() * 4000, 2000, 'sine', 0.001, 0.15, 0.2 + Math.random() * 0.3, i * 0.04); noiseHit(6000, 'highpass', 1, 0.002, 0.7, 0.3); break;
      case 'wood': noiseHit(400, 'bandpass', 1, 0.003, 1.2, 0.25, 0.6); noiseHit(1200, 'bandpass', 2, 0.002, 0.6, 0.15, 1, 0.05); break;
      case 'explosion': {
        const n = ctx.createBufferSource(); n.buffer = this.brown;
        const g = ctx.createGain(); this.env(g, t, 0.005, 3.5, 1.8);
        const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.setValueAtTime(3000, t); lp.frequency.exponentialRampToValueAtTime(120, t + 1.5);
        n.connect(lp); lp.connect(g); g.connect(o); n.start(t); n.stop(t + 2);
        tone(90, 25, 'sine', 0.005, 2.5, 1.2);
        noiseHit(2500, 'bandpass', 0.5, 0.001, 1.5, 0.2);
        break;
      }
      case 'flashbang': noiseHit(3000, 'highpass', 0.5, 0.001, 3, 0.25); tone(80, 30, 'sine', 0.002, 2, 0.4); break;
      case 'pin': noiseHit(5000, 'bandpass', 6, 0.001, 0.4, 0.04); tone(2800, 2700, 'triangle', 0.001, 0.08, 0.2, 0.05); break;
      case 'bounce': noiseHit(1500, 'bandpass', 3, 0.001, 0.5, 0.05); break;
      case 'smoke': { const n = this.noiseSrc(0.6); const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 1800; const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.5, t + 0.1); g.gain.exponentialRampToValueAtTime(0.0001, t + 3); n.connect(f); f.connect(g); g.connect(o); n.start(t); n.stop(t + 3); break; }
      case 'beep': tone(1900, 1900, 'square', 0.002, 0.15, 0.08); break;
      case 'beepFast': for (let i = 0; i < 4; i++) tone(2200, 2200, 'square', 0.002, 0.12, 0.05, i * 0.12); break;
      case 'pulse': tone(70, 40, 'sine', 0.01, 1.5, 0.8); tone(400, 120, 'sine', 0.01, 0.3, 0.6); break;
      case 'heartbeat': tone(60, 40, 'sine', 0.01, 1.2, 0.12); tone(55, 35, 'sine', 0.01, 0.9, 0.12, 0.2); break;
      case 'emp': tone(120, 2400, 'sawtooth', 0.02, 0.4, 0.6); noiseHit(4000, 'bandpass', 2, 0.01, 0.6, 0.5); break;
      case 'zap': tone(800, 200, 'sawtooth', 0.002, 0.5, 0.4); noiseHit(3000, 'bandpass', 1, 0.002, 0.8, 0.4); break;
      case 'fire': { const n = ctx.createBufferSource(); n.buffer = this.brown; const g = ctx.createGain(); this.env(g, t, 0.2, 1.4, 1.2); n.connect(g); g.connect(o); n.start(t); n.stop(t + 1.6); noiseHit(2000, 'bandpass', 0.5, 0.1, 0.4, 1); break; }
      case 'whiz': { const s = ctx.createOscillator(); s.type = 'sine'; const g = ctx.createGain(); s.frequency.setValueAtTime(2400, t); s.frequency.exponentialRampToValueAtTime(700, t + 0.18); this.env(g, t, 0.01, 0.25, 0.16); s.connect(g); g.connect(o); s.start(t); s.stop(t + 0.25); noiseHit(5000, 'bandpass', 2, 0.01, 0.4, 0.12); break; }
      case 'thunder': {
        const n = ctx.createBufferSource(); n.buffer = this.brown;
        const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(2.2, t + 0.15); g.gain.exponentialRampToValueAtTime(0.6, t + 1); g.gain.exponentialRampToValueAtTime(0.0001, t + 4);
        const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 400;
        n.loop = true; n.connect(lp); lp.connect(g); g.connect(o); n.start(t); n.stop(t + 4.2);
        break;
      }
      case 'ui': tone(1200, 1500, 'sine', 0.002, 0.12, 0.06); break;
      case 'uiBig': tone(300, 600, 'sawtooth', 0.005, 0.2, 0.25); tone(600, 1200, 'sine', 0.005, 0.2, 0.3, 0.1); break;
      case 'radio': noiseHit(2500, 'bandpass', 2, 0.002, 0.3, 0.12); tone(1400, 1400, 'square', 0.001, 0.08, 0.05, 0.13); break;
      case 'plant': for (let i = 0; i < 3; i++) tone(1000 + i * 300, 1000 + i * 300, 'square', 0.002, 0.12, 0.05, i * 0.1); noiseHit(800, 'bandpass', 3, 0.002, 0.6, 0.08); break;
      case 'reinforce': noiseHit(200, 'lowpass', 1, 0.01, 1.2, 0.5); tone(220, 180, 'square', 0.01, 0.15, 0.3); noiseHit(3000, 'bandpass', 4, 0.01, 0.3, 0.3, 1, 0.3); break;
      case 'melee': noiseHit(500, 'bandpass', 1, 0.002, 1.3, 0.15); break;
      case 'grunt': tone(180, 120, 'sawtooth', 0.01, 0.15, 0.15); break;
      case 'bandage': noiseHit(3000, 'bandpass', 1, 0.05, 0.3, 0.6); break;
      case 'tinnitus': { const s = ctx.createOscillator(); s.frequency.value = 4100; const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.12 * vol, t + 0.05); g.gain.exponentialRampToValueAtTime(0.0001, t + 4.5); s.connect(g); g.connect(this.ctx.destination); s.start(t); s.stop(t + 4.6); break; }
    }
  }
  startAmbient() {
    const ctx = this.ctx;
    // chuva
    const rain = ctx.createBufferSource(); rain.buffer = this.noise; rain.loop = true;
    const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 2800; f.Q.value = 0.4;
    const g = ctx.createGain(); g.gain.value = 0.09;
    rain.connect(f); f.connect(g); g.connect(this.master); rain.start();
    this.rainGain = g;
    // vento grave
    const w = ctx.createBufferSource(); w.buffer = this.brown; w.loop = true;
    const wg = ctx.createGain(); wg.gain.value = 0.12;
    const wf = ctx.createBiquadFilter(); wf.type = 'lowpass'; wf.frequency.value = 260;
    w.connect(wf); wf.connect(wg); wg.connect(this.master); w.start();
    // sirene distante
    const s = ctx.createOscillator(); s.type = 'triangle';
    const lfo = ctx.createOscillator(); lfo.frequency.value = 0.18;
    const lg = ctx.createGain(); lg.gain.value = 180;
    lfo.connect(lg); lg.connect(s.frequency); s.frequency.value = 720;
    const sg = ctx.createGain(); sg.gain.value = 0.006;
    const sf = ctx.createBiquadFilter(); sf.type = 'lowpass'; sf.frequency.value = 1200;
    s.connect(sf); sf.connect(sg); sg.connect(this.reverb); sg.connect(this.master);
    s.start(); lfo.start();
  }
  setIndoor(indoor) {
    if (!this.rainGain) return;
    this.rainGain.gain.setTargetAtTime(indoor ? 0.035 : 0.1, this.ctx.currentTime, 0.4);
  }
}
