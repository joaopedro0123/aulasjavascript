// Rede: contas de usuário e transporte das salas multiplayer.
// Dois backends:
//  - Servidor próprio (server/server.mjs): REST + SQLite para contas, WebSocket para as salas (jogo pela Internet).
//  - Página publicada no Claude: capacidades `db`/`user` (perfil salvo) e `room` (salas entre quem abriu a página).
// Sem nenhum dos dois, o jogo funciona offline contra bots com perfil local de convidado.

const LS = {
  get(k, d) { try { const v = localStorage.getItem('lv_' + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem('lv_' + k, JSON.stringify(v)); } catch { /* armazenamento indisponível */ } },
  del(k) { try { localStorage.removeItem('lv_' + k); } catch { /* idem */ } },
};
export const store = LS;

const EMPTY_STATS = () => ({ matches: 0, wins: 0, rounds: 0, kills: 0, deaths: 0, headshots: 0, rescues: 0, xp: 0, favorite: null, ops: {} });
export const xpFor = (r) => 100 + (r.won ? 250 : 0) + r.kills * 50 + r.headshots * 25 + r.rescues * 150 + r.roundsWon * 40;
export const rankFor = (xp) => {
  const ranks = ['Recruta', 'Soldado', 'Cabo', 'Sargento', 'Subtenente', 'Tenente', 'Capitão', 'Major', 'Coronel', 'Lenda'];
  const lvl = Math.floor(Math.sqrt(xp / 120));
  return { level: lvl + 1, name: ranks[Math.min(ranks.length - 1, Math.floor(lvl / 3))], next: Math.pow(lvl + 1, 2) * 120, cur: Math.pow(lvl, 2) * 120 };
};

// Acesso às capacidades da página publicada (só existe dentro do Claude)
let capPromise = null;
export function claudeCaps() {
  if (capPromise) return capPromise;
  const c = typeof window !== 'undefined' && window.claude && typeof window.claude.use === 'function' ? window.claude : null;
  if (!c) return (capPromise = Promise.resolve(null));
  const t = (p) => Promise.race([p.catch(() => null), new Promise((r) => setTimeout(() => r(null), 15000))]);
  capPromise = Promise.all([t(c.use('db')), t(c.use('user')), t(c.use('room'))]).then(([db, user, room]) => ({ db, user, room }));
  return capPromise;
}

async function http(base, path, method = 'GET', body, token) {
  const ctl = new AbortController();
  const to = setTimeout(() => ctl.abort(), 8000);
  try {
    const r = await fetch(base.replace(/\/$/, '') + path, {
      method, signal: ctl.signal,
      headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: 'Bearer ' + token } : {}) },
      body: body ? JSON.stringify(body) : undefined,
    });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw Object.assign(new Error(j.error || 'Erro ' + r.status), { status: r.status });
    return j;
  } finally { clearTimeout(to); }
}

// ---------------- CONTAS ----------------
export class Accounts {
  constructor() {
    this.mode = 'guest'; // guest | server | claude
    this.server = null; // URL do servidor quando disponível
    this.user = null; // { username, stats, recent }
    this.listeners = new Set();
    this.guest = LS.get('guest', null) || { username: 'Convidado', stats: EMPTY_STATS(), recent: [] };
  }
  on(fn) { this.listeners.add(fn); return () => this.listeners.delete(fn); }
  emit() { for (const f of this.listeners) f(this); }
  get name() { return this.user ? this.user.username : this.guest.username; }
  get profile() { return this.user || this.guest; }
  get loggedIn() { return !!this.user; }

  // Descobre o servidor: a própria origem (se servida pelo server.mjs) ou a URL configurada
  async detectServer() {
    const cands = [];
    const saved = LS.get('server', '');
    if (saved) cands.push(saved);
    if (location.protocol.startsWith('http') && !location.hostname.endsWith('claude.ai') && !location.hostname.endsWith('claudeusercontent.com')) cands.push(location.origin);
    for (const u of cands) {
      try { const h = await http(u, '/api/health'); if (h && h.name === 'linha-vermelha') { this.server = u; return u; } } catch { /* próximo */ }
    }
    this.server = null;
    return null;
  }
  async setServer(url) {
    url = String(url || '').trim().replace(/\/$/, '');
    if (url && !/^https?:\/\//.test(url)) url = 'http://' + url;
    LS.set('server', url);
    await this.detectServer();
    if (this.server) await this.restore();
    this.emit();
    return this.server;
  }
  async init() {
    await this.detectServer();
    await this.restore();
    if (!this.user) {
      const caps = await claudeCaps();
      if (caps && caps.db && caps.user) {
        this.caps = caps;
        try {
          this.uid = await caps.user.id();
          const snap = await caps.db.doc('players/' + this.uid).get();
          if (snap.exists) { const d = snap.data(); this.user = { username: d.name, stats: { ...EMPTY_STATS(), ...d.stats }, recent: d.recent || [] }; this.mode = 'claude'; }
          else this.claudeAvailable = true;
        } catch { /* sem acesso ao banco */ }
      }
    }
    this.emit();
  }
  async restore() {
    const tok = LS.get('token', null);
    if (!tok || !this.server) return;
    try { const r = await http(this.server, '/api/me', 'GET', null, tok); this.user = r.user; this.token = tok; this.mode = 'server'; }
    catch (e) { if (e.status === 401) LS.del('token'); }
  }
  async register(username, password) {
    if (this.server) {
      const r = await http(this.server, '/api/register', 'POST', { username, password });
      this.token = r.token; LS.set('token', r.token); this.user = r.user; this.mode = 'server';
    } else if (this.caps && this.uid) {
      username = String(username || '').trim().slice(0, 20);
      if (username.length < 3) throw new Error('O codinome precisa de 3 a 20 caracteres');
      const stats = { ...EMPTY_STATS(), ...this.guest.stats };
      await this.caps.db.doc('players/' + this.uid).set({ name: username, stats, xp: stats.xp, recent: [], created: Date.now() });
      this.user = { username, stats, recent: [] }; this.mode = 'claude';
    } else throw new Error('Servidor offline: configure o endereço do servidor para criar uma conta');
    this.emit();
  }
  async login(username, password) {
    if (!this.server) throw new Error('Servidor offline: configure o endereço do servidor para entrar');
    const r = await http(this.server, '/api/login', 'POST', { username, password });
    this.token = r.token; LS.set('token', r.token); this.user = r.user; this.mode = 'server';
    this.emit();
  }
  async logout() {
    if (this.mode === 'server' && this.token) { try { await http(this.server, '/api/logout', 'POST', {}, this.token); } catch { /* ignora */ } }
    LS.del('token'); this.token = null;
    if (this.mode === 'server') { this.user = null; this.mode = 'guest'; }
    this.emit();
  }
  setGuestName(n) { this.guest.username = String(n || 'Convidado').slice(0, 20) || 'Convidado'; LS.set('guest', this.guest); this.emit(); }
  // Registra o resultado de uma partida no perfil
  async report(r) {
    const xp = xpFor(r);
    const apply = (p) => {
      const s = p.stats;
      s.matches++; s.wins += r.won ? 1 : 0; s.rounds += r.roundsWon; s.kills += r.kills; s.deaths += r.deaths; s.headshots += r.headshots; s.rescues += r.rescues; s.xp += xp;
      s.ops = s.ops || {}; s.ops[r.operator] = (s.ops[r.operator] || 0) + 1;
      s.favorite = Object.entries(s.ops).sort((a, b) => b[1] - a[1])[0][0];
      p.recent = [{ played_at: Date.now(), mode: r.mode, side: r.side, operator: r.operator, won: r.won ? 1 : 0, score: r.score, kills: r.kills, deaths: r.deaths, headshots: r.headshots }, ...(p.recent || [])].slice(0, 10);
    };
    try {
      if (this.mode === 'server') { const res = await http(this.server, '/api/match', 'POST', r, this.token); this.user = res.user; }
      else if (this.mode === 'claude') {
        apply(this.user);
        await this.caps.db.doc('players/' + this.uid).set({ name: this.user.username, stats: this.user.stats, xp: this.user.stats.xp, recent: this.user.recent, updated: Date.now() });
      } else { apply(this.guest); LS.set('guest', this.guest); }
    } catch (e) { apply(this.guest); LS.set('guest', this.guest); }
    this.emit();
    return xp;
  }
  async leaderboard() {
    if (this.server) return (await http(this.server, '/api/leaderboard')).players;
    if (this.caps && this.caps.db) {
      const snap = await this.caps.db.collection('players').limit(200).get();
      return snap.docs.map((d) => d.data()).filter((d) => d && d.stats).map((d) => ({ username: String(d.name || '?'), xp: d.stats.xp | 0, matches: d.stats.matches | 0, wins: d.stats.wins | 0, kills: d.stats.kills | 0, deaths: d.stats.deaths | 0 }))
        .sort((a, b) => b.xp - a.xp).slice(0, 20);
    }
    return [];
  }
}

// ---------------- TRANSPORTE: WebSocket (servidor próprio) ----------------
class Emitter {
  constructor() { this.h = {}; }
  on(ev, fn) { (this.h[ev] = this.h[ev] || []).push(fn); }
  off(ev, fn) { if (!fn) delete this.h[ev]; else if (this.h[ev]) this.h[ev] = this.h[ev].filter((f) => f !== fn); }
  fire(ev, ...a) { for (const f of this.h[ev] || []) f(...a); }
}

export class WsLink extends Emitter {
  constructor(base) { super(); this.base = base; this.kind = 'ws'; this.rate = 15; }
  connect(name, token) {
    return new Promise((resolve, reject) => {
      const url = this.base.replace(/^http/, 'ws');
      let ws;
      try { ws = new WebSocket(url); } catch (e) { reject(e); return; }
      this.ws = ws;
      const to = setTimeout(() => { reject(new Error('Tempo de conexão esgotado')); try { ws.close(); } catch { /* */ } }, 8000);
      ws.onmessage = (ev) => {
        let m; try { m = JSON.parse(ev.data); } catch { return; }
        switch (m.t) {
          case 'welcome': this.id = m.id; ws.send(JSON.stringify({ t: 'hello', name, token })); break;
          case 'hello': clearTimeout(to); this.name = m.name; resolve(this); break;
          case 'rooms': this.fire('rooms', m.list); break;
          case 'joined': this.code = m.code; this.roomName = m.name; this.hostId = m.host; this.isHost = m.host === this.id; this.fire('joined', m); break;
          case 'peer-join': this.fire('peerJoin', m.id); break;
          case 'peer-left': this.fire('peerLeft', m.id); break;
          case 'closed': this.code = null; this.fire('closed', m.reason); break;
          case 'error': this.fire('error', m.error); break;
          case 'msg': this.fire('msg', m.from, m.data); break;
        }
      };
      ws.onerror = () => { clearTimeout(to); reject(new Error('Não foi possível conectar ao servidor')); };
      ws.onclose = () => { if (this.code) this.fire('closed', 'Conexão com o servidor perdida'); this.code = null; this.fire('disconnect'); };
    });
  }
  raw(m) { if (this.ws && this.ws.readyState === 1) this.ws.send(JSON.stringify(m)); }
  list() { this.raw({ t: 'list' }); }
  rename(name, token) { this.raw({ t: 'hello', name, token }); }
  create(name) { this.raw({ t: 'create', name }); }
  join(code) { this.raw({ t: 'join', code }); }
  leave() { this.raw({ t: 'leave' }); this.code = null; }
  info(o) { this.raw({ t: 'info', ...o }); }
  kick(id) { this.raw({ t: 'kick', id }); }
  send(data, to = '*') { this.raw({ t: 'msg', to, data }); }
  setState(obj) { this.send(obj, '*'); }
  close() { try { this.ws.close(); } catch { /* */ } }
}

// ---------------- TRANSPORTE: salas da página publicada (capacidade room) ----------------
// Usa apenas `presence` (permitido a todos): cada página publica seu estado atual (s) e uma fila
// circular de mensagens numeradas (q). Quem recebe processa as mensagens novas de cada remetente.
const BUDGET = 3700;
export class RoomLink extends Emitter {
  constructor(room) {
    super();
    this.room = room; this.kind = 'room'; this.rate = 12;
    this.seq = 0; this.ring = []; this.state = null; this.seen = new Map(); this.lastState = new Map();
    this.known = new Set();
  }
  async connect(name) {
    this.name = name;
    this.unsubLobby = this.room.onPeers((ch) => {
      const me = ch.peers.find((p) => p.isMe && p.sameTab);
      if (me) this.id = me.peer;
      this.fire('rooms', this.rooms());
    });
    await this.room.presence({ lv: { name: String(name).slice(0, 20) } });
    for (let i = 0; i < 40 && !this.id; i++) await new Promise((r) => setTimeout(r, 100));
    if (!this.id) { const me = this.room.peers().find((p) => p.isMe && p.sameTab); if (me) this.id = me.peer; }
    return this;
  }
  rooms() {
    return this.room.peers().filter((p) => p.presence && p.presence.lv && p.presence.lv.host).map((p) => {
      const h = p.presence.lv;
      return { code: String(h.host).slice(0, 8), name: String(h.room || 'Sala').slice(0, 32), players: h.n | 0, max: 10, started: !!h.st, hostName: String(h.name || '').slice(0, 20) };
    });
  }
  list() { this.fire('rooms', this.rooms()); }
  async enter(code, host) {
    this.g = await this.room.join('lv-' + code.toLowerCase());
    this.code = code; this.isHost = host;
    this.seq = 0; this.ring = []; this.state = null; this.seen.clear(); this.lastState.clear(); this.known.clear();
    await this.g.presence({ name: String(this.name).slice(0, 20), h: host ? 1 : 0, q: [] });
    this.unsubGroup = this.g.onPeers((ch) => this.onGroup(ch));
  }
  async create(name) {
    const code = Array.from(crypto.getRandomValues(new Uint8Array(5)), (b) => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[b % 32]).join('');
    try {
      await this.enter(code, true);
      this.roomName = name; this.hostId = this.id;
      this.lobbyInfo = { room: String(name).slice(0, 32), n: 1, st: 0 };
      await this.room.presence({ lv: { name: this.name, host: code, ...this.lobbyInfo } });
      this.fire('joined', { code, name, host: this.id, you: this.id });
    } catch (e) { this.fire('error', 'Não foi possível criar a sala (' + (e.code || e.message) + ')'); }
  }
  async join(code) {
    code = String(code || '').toUpperCase().trim();
    try {
      await this.enter(code, false);
      let host = null;
      for (let i = 0; i < 60 && !host; i++) { host = this.g.peers().find((p) => p.presence && p.presence.h === 1 && !p.isMe); if (!host) await new Promise((r) => setTimeout(r, 100)); }
      if (!host) { await this.leave(); this.fire('error', 'Sala não encontrada'); return; }
      this.hostId = host.peer;
      this.fire('joined', { code, name: code, host: host.peer, you: this.id });
    } catch (e) { this.fire('error', 'Não foi possível entrar na sala (' + (e.code || e.message) + ')'); }
  }
  async leave() {
    const g = this.g; this.g = null; this.code = null;
    if (this.unsubGroup) this.unsubGroup();
    if (g) { try { await g.leave(); } catch { /* */ } }
    try { await this.room.presence({ lv: { name: this.name } }); } catch { /* */ }
  }
  info(o) {
    if (!this.isHost || !this.lobbyInfo) return;
    if (o.players !== undefined) this.lobbyInfo.n = o.players;
    if (o.started !== undefined) this.lobbyInfo.st = o.started ? 1 : 0;
    this.room.presence({ lv: { name: this.name, host: this.code, ...this.lobbyInfo } }).catch(() => {});
  }
  kick() { /* sem autoridade de expulsão nesta modalidade */ }
  onGroup(ch) {
    for (const p of ch.left) {
      if (p.isMe) continue;
      this.known.delete(p.peer);
      if (p.peer === this.hostId && !this.isHost) { this.fire('closed', 'O anfitrião saiu da sala'); this.leave(); return; }
      if (this.isHost) this.fire('peerLeft', p.peer);
    }
    for (const p of [...ch.joined, ...ch.updated]) {
      if (p.isMe || !p.presence) continue;
      if (this.isHost && !this.known.has(p.peer)) { this.known.add(p.peer); this.fire('peerJoin', p.peer); }
      // só aceitamos mensagens do anfitrião (convidado) ou de convidados (anfitrião)
      if (!this.isHost && p.peer !== this.hostId) continue;
      const pr = p.presence;
      if (pr.s && pr.s !== this.lastState.get(p.peer)) { this.lastState.set(p.peer, pr.s); this.fire('msg', p.peer, pr.s); }
      if (Array.isArray(pr.q)) {
        const last = this.seen.get(p.peer) || 0;
        let max = last;
        for (const e of pr.q) {
          if (!Array.isArray(e) || !(e[0] > last)) continue;
          max = Math.max(max, e[0]);
          if (e[1] === '*' || e[1] === this.id) this.fire('msg', p.peer, e[2]);
        }
        this.seen.set(p.peer, max);
      }
    }
  }
  send(data, to = '*', important = true) {
    this.ring.push([++this.seq, to, data, important ? 1 : 0]);
    this.schedule();
  }
  setState(obj) { this.state = obj; this.schedule(); }
  schedule() {
    if (this.flushT) return;
    this.flushT = setTimeout(() => { this.flushT = null; this.flush(); }, 45);
  }
  flush() {
    if (!this.g) return;
    const base = JSON.stringify({ name: this.name, h: this.isHost ? 1 : 0, s: this.state }).length;
    let size = base + JSON.stringify(this.ring).length;
    while (size > BUDGET && this.ring.length) {
      let i = this.ring.findIndex((e) => !e[3]);
      if (i < 0) i = 0;
      size -= JSON.stringify(this.ring[i]).length + 1;
      this.ring.splice(i, 1);
    }
    if (this.ring.length > 60) this.ring.splice(0, this.ring.length - 60);
    this.g.presence({ name: this.name, h: this.isHost ? 1 : 0, s: this.state, q: this.ring.map((e) => [e[0], e[1], e[2]]) }).catch(() => {});
  }
  close() { this.leave(); if (this.unsubLobby) this.unsubLobby(); }
}

// Escolhe o melhor transporte disponível
export async function openLink(accounts) {
  if (accounts.server) {
    const l = new WsLink(accounts.server);
    await l.connect(accounts.name, accounts.token || null);
    return l;
  }
  const caps = await claudeCaps();
  if (caps && caps.room) {
    const l = new RoomLink(caps.room);
    await l.connect(accounts.name);
    return l;
  }
  throw new Error('Nenhum servidor multiplayer disponível');
}
