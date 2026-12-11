// Partida em rede: o anfitrião simula tudo (bots, balística, dano); convidados enviam entradas
// e recebem instantâneos (~15/s) + eventos (efeitos, sons, destruição, mortes, mensagens de interface).
import * as THREE from 'three';
import { C } from './map.js';

const R2 = (v) => Math.round(v * 100) / 100;
const R3 = (v) => Math.round(v * 1000) / 1000;
const vec = (v) => (v && typeof v.x === 'number' ? [R3(v.x), R3(v.y || 0), R3(v.z)] : null);
const unvec = (a) => (Array.isArray(a) ? new THREE.Vector3(+a[0] || 0, +a[1] || 0, +a[2] || 0) : null);

// Quais argumentos de cada chamada são vetores (para serializar)
const FX_SPEC = { decal: [0, 1], impact: [0, 1], blood: [0, 1], muzzle: [0, 1], tracer: [0, 1], shell: [0, 1], chunk: [0, 1], explosion: [0], sparkle: [0], ring: [0] };
const SOUND_OK = new Set(['step', 'stepWet', 'reload', 'bolt', 'shell', 'empty', 'hit', 'headshot', 'impactWall', 'impactWood', 'ricochet', 'glass', 'wood', 'explosion', 'flashbang', 'pin', 'bounce', 'smoke', 'beep', 'beepFast', 'pulse', 'heartbeat', 'emp', 'zap', 'fire', 'plant', 'reinforce', 'melee', 'grunt', 'bandage']);
const OWN_DROP = new Set(['reload', 'bolt', 'step', 'stepWet', 'melee', 'empty', 'bandage']);
const UI_OK = new Set(['toast', 'banner', 'radio', 'hitMarker', 'onPlayerHit', 'flashed', 'flashHud', 'uiSound', 'onDeath']);
const HSTATE = ['kneel', 'follow', 'dead', 'extracted'];
const GTYPES = ['frag', 'flash', 'smoke', 'emp', 'fire'];
const ACT_OK = new Set(['fire', 'melee', 'ability', 'gadget', 'bandage', 'pick', 'drop', 'takeover', 'order']);

export class NetGame {
  // opts: { role: 'host'|'client', link, roster: [{ id, name, op }], me }
  constructor(game, opts) {
    this.g = game;
    Object.assign(this, opts);
    this.depth = 0; this.mute = 0;
    this.events = []; // para todos
    this.priv = new Map(); // peer -> eventos privados
    this.tickT = 0; this.inT = 0; this.seq = 0;
    this.inputs = new Map(); // peer -> última entrada
    this.mats = new Map(); this.matNames = new Map();
    for (const [k, m] of Object.entries(game.wmats)) if (m && m.isMaterial) { this.mats.set(k, m); this.matNames.set(m, k); }
    this.gmesh = { g: new Map(), c: new Map(), tr: new Map(), cm: new Map() };
    this.wrap();
    game.net = this;
    this.onMsg = (from, d) => this.receive(from, d);
    this.link.on('msg', this.onMsg);
  }
  dispose() {
    this.link.off('msg', this.onMsg);
    for (const [o, n, f] of this.wrapped || []) o[n] = f;
    this.g.net = null;
  }
  idx(a) { return a ? this.g.agents.indexOf(a) : -1; }

  // ---------- intercepta efeitos/sons para replicar (anfitrião) ou silenciar (convidado) ----------
  wrap() {
    const g = this.g, self = this;
    this.wrapped = [];
    const hook = (obj, name, rec) => {
      const orig = obj[name];
      this.wrapped.push([obj, name, orig]);
      obj[name] = function (...args) {
        if (self.mute) return undefined;
        if (self.role === 'host' && self.depth === 0 && rec) rec(args);
        self.depth++;
        try { return orig.apply(obj, args); } finally { self.depth--; }
      };
    };
    const src = () => this.idx(g.recSrc);
    for (const [name, vs] of Object.entries(FX_SPEC)) {
      hook(g.fx, name, (args) => {
        const out = args.map((v, i) => (vs.includes(i) ? vec(v) : v && v.isMaterial ? 'm:' + (this.matNames.get(v) || '') : typeof v === 'number' ? R3(v) : Array.isArray(v) ? v.map(R3) : typeof v === 'string' ? v : null));
        this.event(['F', name, out, src()], false);
      });
    }
    const hostPos = () => (g.player ? [R2(g.player.x), R2(g.player.eyeY), R2(g.player.z)] : null);
    hook(g.sound, 'shot', (a) => this.event(['S', a[0], a[1] ? vec(a[1]) : hostPos(), src()], false));
    hook(g.sound, 'play', (a) => { if (SOUND_OK.has(a[0])) this.event(['P', a[0], a[1] ? vec(a[1]) : hostPos(), R2(a[3] ?? 1), src()], false); });
    hook(g.world, 'flash', (a) => this.event(['W', vec(a[0]), a[1], R2(a[2]), R2(a[3]), R2(a[4] ?? 9), src()], false));
    for (const name of ['breakCell', 'destroyWall', 'reinforceCell']) hook(g, name, (a) => this.event(['C', name, a[0] | 0, a[1] | 0]));
  }
  // evento para todos (important = não pode se perder)
  event(e, important = true) {
    if (this.role !== 'host') return;
    this.events.push(important ? e : e);
    if (!important) this.fxCount = (this.fxCount || 0) + 1;
  }
  ui(peer, fn, args) {
    if (this.role !== 'host' || !UI_OK.has(fn)) return;
    const a = fn === 'radio' ? [this.idx(args[0]), String(args[1])] : args.map((v) => (typeof v === 'number' ? R3(v) : v));
    if (!this.priv.has(peer)) this.priv.set(peer, []);
    this.priv.get(peer).push(['U', fn, a]);
  }
  act(type, data = {}) { if (this.role === 'client') this.link.send({ k: 'act', a: type, ...data }, '*', true); }

  // ---------- ANFITRIÃO ----------
  onRoundStart() {
    const g = this.g;
    this.event(['R', g.round, g.agents.map((a) => [R2(a.x), R2(a.z), R2(a.yaw)])]);
    this.flush(true);
  }
  hostTick(realDt) {
    this.tickT -= realDt;
    if (this.tickT > 0) return;
    this.tickT = 1 / this.link.rate;
    this.flush(false);
  }
  flush() {
    const g = this.g;
    if (this.events.length) {
      // efeitos em excesso (rajadas longas) são descartados para não saturar a rede
      let ev = this.events;
      if (ev.length > 160) ev = ev.filter((e, i) => e[0] !== 'F' && e[0] !== 'P' || i > ev.length - 120);
      this.sendChunks(ev, '*');
      this.events = [];
    }
    for (const [peer, list] of this.priv) if (list.length) { this.sendChunks(list, peer); this.priv.set(peer, []); }
    this.link.setState(this.snapshot());
    void g;
  }
  sendChunks(list, to) {
    const max = this.link.kind === 'room' ? 2200 : 60000;
    let chunk = [], size = 0;
    const push = () => { if (chunk.length) { const imp = chunk.some((e) => e[0] !== 'F' && e[0] !== 'P' && e[0] !== 'S' && e[0] !== 'W'); this.link.send({ k: 'ev', e: chunk }, to, imp); } chunk = []; size = 0; };
    for (const e of list) {
      const s = JSON.stringify(e).length;
      if (size + s > max) push();
      chunk.push(e); size += s;
    }
    push();
  }
  snapshot() {
    const g = this.g;
    const A = g.agents.map((a) => {
      const f = (a.alive ? 1 : 0) | (a.crouch ? 2 : 0) | (a.sprinting ? 4 : 0) | (a.reloadT > 0 ? 8 : 0) | (a.carrying ? 16 : 0) | (a.human ? 32 : 0) | (a.pendingCharge ? 64 : 0);
      const w0 = a.weapons[0], w1 = a.weapons[1];
      return [R2(a.x), R2(a.z), R2(a.yaw), R2(a.pitch), f, R2(a.leanT), a.wi, Math.round(a.hp), R2(a.reveal.atk), R2(a.reveal.def), R2(a.speedNow),
        R2(a.bleed), R2(a.stun), R2(a.blind), a.charges, a.gadgets, a.bandages, R2(a.injury.leg), R2(a.injury.arm), a.kills, a.deaths, a.hs || 0,
        w0.mag, w0.reserve, w1.mag, w1.reserve, R2(a.suppress), R2(a.bandageT)];
    });
    const h = g.hostage;
    return {
      k: 's', n: ++this.seq, ph: g.phase === 'action' ? 1 : 0, t: R2(g.phaseT), sc: [g.score.atk, g.score.def], r: g.round, ro: g.roundOver ? 1 : 0,
      jam: R2(Math.max(0, (g.jammedUntil || 0) - g.time)), a: A,
      h: [R2(h.x), R2(h.z), R2(h.yaw), HSTATE.indexOf(h.state), R2(h.walk), this.idx(h.follower)],
      g: g.grenades.map((o) => [o.id, GTYPES.indexOf(o.type), R2(o.p.x), R2(o.p.y), R2(o.p.z)]),
      c: g.charges.map((o) => [o.id, R2(o.mesh.position.x), R2(o.mesh.position.y), R2(o.mesh.position.z), R2(o.mesh.rotation.y)]),
      tr: g.traps.map((o) => [o.id, R2(o.x), R2(o.z)]),
      cm: g.cameras.map((o) => [o.id, R2(o.x), R2(o.y), R2(o.z), R2(o.yaw)]),
      sm: g.smokes.map((o) => [R2(o.x), R2(o.z), R2(o.r), R2(o.t), R2(o.age)]),
      fi: g.fires.map((o) => [R2(o.x), R2(o.z), R2(o.r), R2(o.t)]),
    };
  }
  agentOf(peer) { return this.g.agents.find((a) => a.remote === peer); }
  updateRemote(a, dt) {
    const I = this.inputs.get(a.remote);
    if (!I) { a.speedNow = 0; return; }
    const g = this.g;
    let x = +I.x, z = +I.z;
    if (Number.isFinite(x) && Number.isFinite(z)) {
      // validação simples: sem atravessar paredes nem teleportar
      if (Math.hypot(x - a.x, z - a.z) < 6 && !g.map.isBlockingAt(x, z)) { a.x = x; a.z = z; }
    }
    if (Number.isFinite(+I.yaw)) a.yaw = +I.yaw;
    if (Number.isFinite(+I.pitch)) a.pitch = Math.max(-1.5, Math.min(1.5, +I.pitch));
    a.crouch = !!I.c; a.sprinting = !!I.s; a.lean = Math.max(-1, Math.min(1, +I.l || 0));
    a.speedNow = Math.max(0, Math.min(7, +I.sp || 0));
    a.vx = a.vz = 0;
    const wi = I.wi === 1 ? 1 : 0;
    if (wi !== a.wi && !(a.carrying && wi === 0)) { a.wi = wi; a.parts.setWeapon(a.weapon.key); }
    if (Array.isArray(I.am)) a.weapons.forEach((w, i) => { w.mag = Math.max(0, Math.min(w.w.mag, I.am[i * 2] | 0)); w.reserve = Math.max(0, Math.min(w.w.mag * w.w.mags, I.am[i * 2 + 1] | 0)); });
    a.reloadT = I.rl ? 0.5 : 0;
  }
  // mensagens recebidas
  receive(from, d) {
    if (!d || typeof d !== 'object') return;
    if (this.role === 'host') {
      const a = this.agentOf(from);
      if (d.k === 'in') { this.inputs.set(from, d); return; }
      if (d.k === 'act' && a && ACT_OK.has(d.a)) this.hostAct(a, from, d);
      return;
    }
    if (from !== this.link.hostId) return;
    if (d.k === 's') this.applySnapshot(d);
    else if (d.k === 'ev' && Array.isArray(d.e)) for (const e of d.e) this.applyEvent(e);
  }
  hostAct(a, peer, d) {
    const g = this.g;
    if (d.a === 'takeover') {
      if (a.alive) return;
      const next = g.agents.find((b) => b.alive && b.team === a.team && !b.human);
      if (!next) return;
      a.remote = null;
      next.remote = peer; next.human = true; next.pname = a.pname; next.order = null; next.target = null; next.path = null;
      this.inputs.delete(peer);
      this.priv.has(peer) || this.priv.set(peer, []);
      this.priv.get(peer).push(['N', this.idx(next)]);
      g.updateTeamBar();
      return;
    }
    if (!a.alive || g.roundOver && d.a !== 'order') return;
    switch (d.a) {
      case 'fire': if (Array.isArray(d.o) && Array.isArray(d.d)) g.fireRemote(a, d.o, d.d); break;
      case 'melee': g.meleeAttack(a); break;
      case 'ability': g.useAbility(a); break;
      case 'gadget': g.throwGadget(a); break;
      case 'bandage': if (a.bandages > 0 && a.bandageT <= 0) { a.bandages--; a.bandageT = 3; g.sound.play('bandage', g.v3(a.x, 1.2, a.z), false, 0.6); } break;
      case 'pick': { const h = g.hostage; if (h.state === 'kneel' && a.team === 'atk' && g.phase === 'action' && Math.hypot(h.x - a.x, h.z - a.z) < 2.3) g.pickHostage(a); break; }
      case 'drop': if (g.hostage.follower === a) g.dropHostage(); break;
      case 'order': {
        const b = g.agents[d.i | 0];
        if (!b || !b.alive || b.team !== a.team || b.human || !d.o || typeof d.o !== 'object') return;
        const o = { type: String(d.o.type), x: +d.o.x || 0, z: +d.o.z || 0 };
        if (!['move', 'hold', 'follow', 'breach', 'throw', 'heal'].includes(o.type)) return;
        if (d.o.face) o.face = { x: +d.o.face.x || 0, z: +d.o.face.z || 0 };
        if (o.type === 'breach') { o.cx = d.o.cx | 0; o.cz = d.o.cz | 0; }
        if (o.type === 'throw') o.kind = d.o.kind === 'gadget' ? 'gadget' : 'ability';
        if (o.type === 'heal') { o.target = g.agents[d.o.target | 0]; if (!o.target) return; }
        if (o.type === 'follow') o.leader = a;
        g.setOrder(b, o);
        break;
      }
    }
  }

  // ---------- CONVIDADO ----------
  applySnapshot(s) {
    const g = this.g;
    if (!g.agents || s.n <= (this.lastN || 0)) return;
    this.lastN = s.n;
    g.phase = s.ph ? 'action' : 'prep';
    if (Math.abs(g.phaseT - s.t) > 0.5) g.phaseT = s.t;
    g.score.atk = s.sc[0]; g.score.def = s.sc[1];
    g.roundOver = !!s.ro;
    g.jammedUntil = g.time + (s.jam || 0);
    (s.a || []).forEach((v, i) => {
      const a = g.agents[i];
      if (!a || !Array.isArray(v)) return;
      const f = v[4];
      const me = a === g.player;
      if (!me) {
        a.net = { x: v[0], z: v[1], yaw: v[2], pitch: v[3] };
        if (a.netFirst === undefined) { a.x = v[0]; a.z = v[1]; a.yaw = v[2]; a.netFirst = false; }
        a.crouch = !!(f & 2); a.sprinting = !!(f & 4); a.lean = v[5]; a.speedNow = v[10];
        a.reloadT = f & 8 ? 0.5 : 0;
        if (v[6] !== a.wi) { a.wi = v[6]; a.parts.setWeapon(a.weapon.key); }
        a.weapons[0].mag = v[22]; a.weapons[0].reserve = v[23]; a.weapons[1].mag = v[24]; a.weapons[1].reserve = v[25];
        a.bandageT = v[27];
      }
      a.hp = v[7]; a.reveal.atk = v[8]; a.reveal.def = v[9];
      a.bleed = v[11]; a.stun = v[12]; a.blind = v[13]; a.charges = v[14]; a.gadgets = v[15]; a.bandages = v[16];
      a.injury.leg = v[17]; a.injury.arm = v[18]; a.kills = v[19]; a.deaths = v[20]; a.hs = v[21]; a.suppress = Math.max(a.suppress, v[26]);
      a.carrying = f & 16 ? g.hostage : null;
      a.human = !!(f & 32) || a === g.player;
      a.pendingCharge = f & 64 ? {} : null;
      const alive = !!(f & 1);
      if (!alive && a.alive) { a.fallDir = 1; a.deathT = 0; g.killVisual(a, null, false); }
      else if (alive && !a.alive) { a.alive = true; a.parts.root.rotation.set(0, a.yaw, 0); a.parts.root.position.y = 0; a.parts.root.visible = a !== g.player; }
    });
    if (s.h) {
      const h = g.hostage;
      h.net = { x: s.h[0], z: s.h[1], yaw: s.h[2] };
      h.state = HSTATE[s.h[3]] || 'kneel';
      h.walk = s.h[4];
      h.follower = s.h[5] >= 0 ? g.agents[s.h[5]] : null;
    }
    this.syncGadgets(s);
    g.smokes = (s.sm || []).map((o, i) => { const old = g.smokes[i]; return { x: o[0], z: o[1], r: o[2], t: o[3], age: old && Math.abs(old.x - o[0]) < 0.01 ? old.age : o[4] }; });
    g.fires = (s.fi || []).map((o) => ({ x: o[0], z: o[1], r: o[2], t: o[3] }));
    if (!this.started) this.started = true;
  }
  syncGadgets(s) {
    const g = this.g;
    const sync = (key, list, make, place) => {
      const map = this.gmesh[key], seen = new Set();
      for (const o of list || []) {
        seen.add(o[0]);
        let m = map.get(o[0]);
        if (!m) { m = make(o); g.dyn.add(m); map.set(o[0], m); place(m, o, true); }
        else place(m, o, false);
      }
      for (const [id, m] of map) if (!seen.has(id)) { g.dyn.remove(m); map.delete(id); }
    };
    sync('g', s.g, (o) => g.meshGrenade(GTYPES[o[1]]), (m, o, first) => { m.userData.target = new THREE.Vector3(o[2], o[3], o[4]); if (first) m.position.copy(m.userData.target); });
    sync('c', s.c, () => g.meshCharge(), (m, o) => { m.position.set(o[1], o[2], o[3]); m.rotation.y = o[4]; });
    sync('tr', s.tr, () => g.meshTrap(), (m, o) => m.position.set(o[1], 0, o[2]));
    sync('cm', s.cm, () => g.meshCamera(), (m, o) => { m.position.set(o[1], o[2], o[3]); m.rotation.y = o[4]; });
    // listas usadas pelo HUD/marcadores
    g.cameras = (s.cm || []).map((o) => ({ id: o[0], x: o[1], y: o[2], z: o[3], yaw: o[4] }));
    g.traps = (s.tr || []).map((o) => ({ id: o[0], x: o[1], z: o[2] }));
  }
  clearGadgets() { for (const map of Object.values(this.gmesh)) { for (const m of map.values()) this.g.dyn.remove(m); map.clear(); } }
  applyEvent(e) {
    const g = this.g;
    if (!Array.isArray(e)) return;
    const own = g.player ? this.idx(g.player) : -1;
    const camP = g.camera.position;
    const occ = (p) => !g.map.los(camP.x, camP.y, camP.z, p.x, p.y + 0.1, p.z);
    try {
      switch (e[0]) {
        case 'F': {
          const name = e[1], vs = FX_SPEC[name];
          if (!vs || !Array.isArray(e[2])) return;
          if (e[3] === own && (name === 'muzzle' || name === 'shell')) return;
          const args = e[2].map((v, i) => (vs.includes(i) ? unvec(v) : typeof v === 'string' && v.startsWith('m:') ? this.mats.get(v.slice(2)) || g.wmats.concrete : v));
          if (name === 'explosion') {
            const p = args[0], cd = camP.distanceTo(p);
            g.camShake = Math.max(g.camShake, Math.max(0, Math.min(1.4, 1.6 - cd / 12)));
            if (cd < 8) g.sound.deafen(1 - cd / 8, 2.5);
          }
          g.fx[name](...args);
          break;
        }
        case 'S': { if (e[3] === own) return; const p = unvec(e[2]); if (p) { g.sound.shot(String(e[1]), p, occ(p), false); const a = g.agents[e[3]]; if (a && a.team !== g.player.team) g.soundCue(p.x, p.z, 'shot', occ(p)); } break; }
        case 'P': { if (!SOUND_OK.has(e[1])) return; if (e[4] === own && OWN_DROP.has(e[1])) return; const p = unvec(e[2]); g.sound.play(e[1], p, p ? occ(p) : false, +e[3] || 1); if (p && (e[1] === 'step' || e[1] === 'stepWet')) { const a = g.agents[e[4]]; if (a && a.team !== g.player.team && g.player.alive) g.soundCue(p.x, p.z, 'step', occ(p)); } break; }
        case 'W': { if (e[6] === own) return; const p = unvec(e[1]); if (p) g.world.flash(p, e[2], e[3], e[4], e[5]); break; }
        case 'C': { if (!['breakCell', 'destroyWall', 'reinforceCell'].includes(e[1])) return; this.mute++; try { g[e[1]](e[2] | 0, e[3] | 0); } finally { this.mute--; } break; }
        case 'K': { const a = g.agents[e[1]], by = g.agents[e[2]] || null; if (a && a.alive) { a.fallDir = Math.random() < 0.5 ? 1 : -1; a.deathT = 0; g.killVisual(a, by, !!e[3]); } break; }
        case 'R': this.clientRound(e[1] | 0, e[2]); break;
        case 'E': g.roundOver = true; g.toggleCommand(false); g.lastRoundEnd = { winner: e[1], reason: e[2] }; g.countRescue(e[1], String(e[2])); g.updateTeamBar(); break;
        case 'M': g.score.atk = e[1]; g.score.def = e[2]; g.running = false; g.onMatchEnd && g.onMatchEnd(g.score[g.player.team] >= 3); break;
        case 'N': this.takeControl(e[1] | 0); break;
        case 'U': {
          if (!UI_OK.has(e[1]) || !Array.isArray(e[2])) return;
          const args = e[1] === 'radio' ? [g.agents[e[2][0]] || null, String(e[2][1])] : e[2];
          g[e[1]](...args);
          break;
        }
      }
    } catch (err) { if (!this.warned) { this.warned = true; console.warn('evento de rede ignorado', e[0], err); } }
  }
  takeControl(i) {
    const g = this.g, next = g.agents[i];
    if (!next || !next.alive) return;
    next.x = next.net ? next.net.x : next.x; next.z = next.net ? next.net.z : next.z;
    g.becomePlayer(next);
  }
  clientRound(round, spawns) {
    const g = this.g;
    this.clearGadgets();
    g.round = round - 1;
    g.startRound();
    if (Array.isArray(spawns)) spawns.forEach((s, i) => { const a = g.agents[i]; if (a && Array.isArray(s)) { a.x = s[0]; a.z = s[1]; a.yaw = s[2]; a.net = null; a.netFirst = undefined; } });
    g.cmd.pan.set(g.player.x, 0, g.player.z);
  }
  // laço do convidado: só o próprio jogador é simulado localmente
  clientUpdate(realDt) {
    const g = this.g;
    const dt = Math.min(0.05, realDt);
    g.time += dt;
    g.timeScale = 1;
    if (g.cmd.on && g.phase === 'action') { g.cmd.energy -= realDt / 9; if (g.cmd.energy <= 0) { g.cmd.energy = 0; g.toggleCommand(false); } }
    else if (!g.cmd.on) g.cmd.energy = Math.min(1, g.cmd.energy + realDt / 25);
    g.cmd.t += ((g.cmd.on ? 1 : 0) - g.cmd.t) * Math.min(1, realDt * 6);
    if (!g.roundOver) g.phaseT = Math.max(0, g.phaseT - dt);
    const p = g.player;
    if (p.alive) { g.updatePlayer(p, dt); this.ownStatus(p, dt); }
    const k = Math.min(1, dt * 14);
    for (const a of g.agents) {
      if (a !== p && a.net && a.alive) {
        if (Math.hypot(a.net.x - a.x, a.net.z - a.z) > 4) { a.x = a.net.x; a.z = a.net.z; }
        a.x += (a.net.x - a.x) * k; a.z += (a.net.z - a.z) * k;
        let dy = (a.net.yaw - a.yaw) % (Math.PI * 2); if (dy > Math.PI) dy -= Math.PI * 2; if (dy < -Math.PI) dy += Math.PI * 2;
        a.yaw += dy * k; a.pitch += (a.net.pitch - a.pitch) * k;
      }
      if (!a.alive) { g.updateCorpse(a, dt); continue; }
      a.crouchT += ((a.crouch ? 1 : 0) - a.crouchT) * Math.min(1, dt * 10);
      a.leanT += (a.lean - a.leanT) * Math.min(1, dt * 10);
      a.reveal.atk = Math.max(0, a.reveal.atk - dt); a.reveal.def = Math.max(0, a.reveal.def - dt);
      a.suppress = Math.max(0, a.suppress - dt * 0.8);
      g.updateModel(a, dt);
    }
    // refém
    const h = g.hostage;
    if (h.net) { h.x += (h.net.x - h.x) * k; h.z += (h.net.z - h.z) * k; h.yaw = h.net.yaw; if (Math.hypot(h.net.x - h.x, h.net.z - h.z) > 4) { h.x = h.net.x; h.z = h.net.z; } }
    g.hostageVisual();
    // granadas em voo (suavização)
    for (const m of this.gmesh.g.values()) { if (m.userData.target) m.position.lerp(m.userData.target, k); m.rotation.x += dt * 8; m.rotation.z += dt * 5; }
    for (const m of this.gmesh.c.values()) if (m.userData.led) m.userData.led.visible = Math.sin(g.time * 12) > 0;
    for (const m of this.gmesh.tr.values()) if (m.userData.led) m.userData.led.visible = Math.sin(g.time * 4) > 0.6;
    // fumaça e fogo (visual local)
    for (const s of g.smokes) { s.age += dt; if (s.t > 2 && Math.random() < dt * 30) g.fx.smokeCloud(s); }
    let fireNear = 0;
    for (const f of g.fires) { g.fx.fireArea(f, f.r); fireNear = 1; g.world.fireLight.position.set(f.x, 0.8, f.z); if (p.alive && Math.hypot(p.x - f.x, p.z - f.z) < f.r) g.damageT = Math.min(1, g.damageT + dt * 2); }
    g.world.fireLight.intensity = fireNear ? 25 + Math.random() * 15 : 0;
    g.updateIntel(dt);
    g.updateCamera(realDt, dt);
    g.fx.update(dt, g.camera);
    g.world.update(dt, g.time, g.camera.position);
    g.updateHUD(realDt);
    // envia a entrada (~20/s)
    this.inT -= realDt;
    if (this.inT <= 0 && this.started) {
      this.inT = 1 / (this.link.kind === 'room' ? 15 : 20);
      this.link.setState({ k: 'in', x: R2(p.x), z: R2(p.z), yaw: R3(p.yaw), pitch: R3(p.pitch), c: p.crouch ? 1 : 0, s: p.sprinting ? 1 : 0, l: R2(p.lean), sp: R2(p.speedNow), wi: p.wi, rl: p.reloadT > 0 ? 1 : 0, am: [p.weapons[0].mag, p.weapons[0].reserve, p.weapons[1].mag, p.weapons[1].reserve] });
    }
  }
  // estado local do jogador convidado (munição, recarga, passos)
  ownStatus(a, dt) {
    const g = this.g;
    a.fireCD -= dt; a.melee -= dt;
    a.crouchT += ((a.crouch ? 1 : 0) - a.crouchT) * Math.min(1, dt * 10);
    a.leanT += (a.lean - a.leanT) * Math.min(1, dt * 10);
    if (a.switchT > 0) a.switchT -= dt;
    if (a.reloadT > 0) {
      a.reloadT -= dt;
      const wpn = a.weapon;
      if (wpn.w.perShell) {
        if (a.reloadT <= 0 && wpn.mag < wpn.w.mag && wpn.reserve > 0) {
          wpn.mag++; wpn.reserve--;
          g.sound.play('reload', null, false, 0.35);
          if (wpn.mag < wpn.w.mag && wpn.reserve > 0 && !g.mouse.left) a.reloadT = wpn.w.reload;
        }
      } else if (a.reloadT <= 0) { const take = Math.min(wpn.w.mag - wpn.mag, wpn.reserve); wpn.mag += take; wpn.reserve -= take; }
    }
    if (a.bandageT > 0) a.bandageT -= dt;
    if (a.speedNow > 1.8 && !a.crouch) {
      const ph = Math.floor(a.walkPhase / Math.PI);
      if (ph !== a.lastStep) { a.lastStep = ph; g.sound.play(g.map.roof[Math.floor(a.z) * 46 + Math.floor(a.x)] ? 'step' : 'stepWet', null, false, 0.18); }
    }
  }
}

// Monta o elenco de agentes a partir do lobby: quem controla cada operador
export function applyRoster(game, roster, myId, role) {
  for (const a of game.agents) {
    const r = roster.find((x) => x.op === a.op.id);
    a.homeRemote = role === 'host' && r && r.id !== myId ? r.id : null;
    a.homeHuman = !!r;
    a.pname = r ? r.name : null;
  }
  void C;
}
