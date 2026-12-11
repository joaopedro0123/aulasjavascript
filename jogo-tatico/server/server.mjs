// Servidor do LINHA VERMELHA: arquivos do jogo, contas (SQLite) e salas multiplayer (WebSocket).
// Uso: npm start  (porta padrão 8080; defina PORT para mudar)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';
import { WebSocketServer } from 'ws';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PORT = Number(process.env.PORT) || 8080;
const DB_PATH = process.env.DB_PATH || path.join(ROOT, 'server', 'linha-vermelha.db');

// ---------------- banco de dados ----------------
const db = new DatabaseSync(DB_PATH);
db.exec(`
  PRAGMA journal_mode = WAL;
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT NOT NULL UNIQUE COLLATE NOCASE,
    pass_hash TEXT NOT NULL,
    salt TEXT NOT NULL,
    created_at INTEGER NOT NULL,
    last_login INTEGER,
    matches INTEGER NOT NULL DEFAULT 0,
    wins INTEGER NOT NULL DEFAULT 0,
    rounds INTEGER NOT NULL DEFAULT 0,
    kills INTEGER NOT NULL DEFAULT 0,
    deaths INTEGER NOT NULL DEFAULT 0,
    headshots INTEGER NOT NULL DEFAULT 0,
    rescues INTEGER NOT NULL DEFAULT 0,
    xp INTEGER NOT NULL DEFAULT 0,
    settings TEXT NOT NULL DEFAULT '{}'
  );
  CREATE TABLE IF NOT EXISTS sessions (
    token TEXT PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    created_at INTEGER NOT NULL,
    expires_at INTEGER NOT NULL
  );
  CREATE TABLE IF NOT EXISTS matches (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    played_at INTEGER NOT NULL,
    mode TEXT NOT NULL,
    side TEXT NOT NULL,
    operator TEXT NOT NULL,
    won INTEGER NOT NULL,
    score TEXT NOT NULL,
    kills INTEGER NOT NULL,
    deaths INTEGER NOT NULL,
    headshots INTEGER NOT NULL
  );
  CREATE INDEX IF NOT EXISTS idx_matches_user ON matches(user_id, played_at DESC);
`);

const SESSION_DAYS = 30;
const now = () => Date.now();
const hashPass = (pass, salt) => crypto.scryptSync(pass, salt, 64, { N: 16384, r: 8, p: 1 }).toString('hex');
const q = {
  userByName: db.prepare('SELECT * FROM users WHERE username = ?'),
  userById: db.prepare('SELECT * FROM users WHERE id = ?'),
  insertUser: db.prepare('INSERT INTO users (username, pass_hash, salt, created_at) VALUES (?, ?, ?, ?)'),
  touchLogin: db.prepare('UPDATE users SET last_login = ? WHERE id = ?'),
  insertSession: db.prepare('INSERT INTO sessions (token, user_id, created_at, expires_at) VALUES (?, ?, ?, ?)'),
  session: db.prepare('SELECT * FROM sessions WHERE token = ? AND expires_at > ?'),
  deleteSession: db.prepare('DELETE FROM sessions WHERE token = ?'),
  purgeSessions: db.prepare('DELETE FROM sessions WHERE expires_at <= ?'),
  insertMatch: db.prepare('INSERT INTO matches (user_id, played_at, mode, side, operator, won, score, kills, deaths, headshots) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'),
  addStats: db.prepare('UPDATE users SET matches = matches + 1, wins = wins + ?, rounds = rounds + ?, kills = kills + ?, deaths = deaths + ?, headshots = headshots + ?, rescues = rescues + ?, xp = xp + ? WHERE id = ?'),
  recent: db.prepare('SELECT played_at, mode, side, operator, won, score, kills, deaths, headshots FROM matches WHERE user_id = ? ORDER BY played_at DESC LIMIT 10'),
  favOp: db.prepare('SELECT operator, COUNT(*) AS n FROM matches WHERE user_id = ? GROUP BY operator ORDER BY n DESC LIMIT 1'),
  setSettings: db.prepare('UPDATE users SET settings = ? WHERE id = ?'),
  leaderboard: db.prepare('SELECT username, xp, matches, wins, kills, deaths FROM users WHERE matches > 0 ORDER BY xp DESC, kills DESC LIMIT 20'),
};
setInterval(() => q.purgeSessions.run(now()), 3600e3).unref();

function publicUser(u) {
  const fav = q.favOp.get(u.id);
  let settings = {};
  try { settings = JSON.parse(u.settings); } catch { /* vazio */ }
  return {
    username: u.username, createdAt: u.created_at,
    stats: { matches: u.matches, wins: u.wins, rounds: u.rounds, kills: u.kills, deaths: u.deaths, headshots: u.headshots, rescues: u.rescues, xp: u.xp, favorite: fav ? fav.operator : null },
    recent: q.recent.all(u.id), settings,
  };
}
function newSession(userId) {
  const token = crypto.randomBytes(32).toString('base64url');
  q.insertSession.run(token, userId, now(), now() + SESSION_DAYS * 864e5);
  return token;
}
function authUser(req) {
  const h = req.headers.authorization || '';
  const token = h.startsWith('Bearer ') ? h.slice(7) : null;
  if (!token) return null;
  const s = q.session.get(token, now());
  return s ? q.userById.get(s.user_id) : null;
}

// limite simples de tentativas de login/cadastro por IP
const attempts = new Map();
function limited(ip) {
  const t = now(), a = attempts.get(ip) || [];
  const recent = a.filter((x) => t - x < 60e3);
  recent.push(t); attempts.set(ip, recent);
  return recent.length > 12;
}

// ---------------- HTTP ----------------
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.png': 'image/png', '.json': 'application/json', '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json' };
const STATIC = new Set(['/index.html', '/dist/game.js', '/manifest.webmanifest']);

function send(res, code, obj) {
  const body = JSON.stringify(obj);
  res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(body);
}
function readBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0; const chunks = [];
    req.on('data', (c) => { size += c.length; if (size > 64e3) { reject(new Error('too big')); req.destroy(); } else chunks.push(c); });
    req.on('end', () => { try { resolve(chunks.length ? JSON.parse(Buffer.concat(chunks).toString('utf8')) : {}); } catch (e) { reject(e); } });
    req.on('error', reject);
  });
}
const NAME_RE = /^[A-Za-z0-9_\-.]{3,20}$/;
const clampInt = (v, lo, hi) => Math.max(lo, Math.min(hi, Math.round(Number(v) || 0)));

async function api(req, res, url) {
  const ip = req.socket.remoteAddress || '?';
  const route = `${req.method} ${url.pathname}`;
  if (route === 'GET /api/health') return send(res, 200, { ok: true, name: 'linha-vermelha', rooms: rooms.size, online: wss.clients.size });
  if (route === 'POST /api/register' || route === 'POST /api/login') {
    if (limited(ip)) return send(res, 429, { error: 'Muitas tentativas. Aguarde um minuto.' });
    const b = await readBody(req);
    const username = String(b.username || '').trim(), password = String(b.password || '');
    if (!NAME_RE.test(username)) return send(res, 400, { error: 'Nome de usuário: 3 a 20 caracteres (letras, números, _ - .)' });
    if (password.length < 6 || password.length > 128) return send(res, 400, { error: 'A senha precisa ter de 6 a 128 caracteres' });
    if (route === 'POST /api/register') {
      if (q.userByName.get(username)) return send(res, 409, { error: 'Esse nome de usuário já existe' });
      const salt = crypto.randomBytes(16).toString('hex');
      const r = q.insertUser.run(username, hashPass(password, salt), salt, now());
      const u = q.userById.get(Number(r.lastInsertRowid));
      q.touchLogin.run(now(), u.id);
      return send(res, 201, { token: newSession(u.id), user: publicUser(u) });
    }
    const u = q.userByName.get(username);
    const ok = u && crypto.timingSafeEqual(Buffer.from(hashPass(password, u.salt), 'hex'), Buffer.from(u.pass_hash, 'hex'));
    if (!ok) return send(res, 401, { error: 'Usuário ou senha incorretos' });
    q.touchLogin.run(now(), u.id);
    return send(res, 200, { token: newSession(u.id), user: publicUser(u) });
  }
  if (route === 'GET /api/leaderboard') return send(res, 200, { players: q.leaderboard.all() });
  const u = authUser(req);
  if (!u) return send(res, 401, { error: 'Sessão inválida ou expirada' });
  if (route === 'GET /api/me') return send(res, 200, { user: publicUser(u) });
  if (route === 'POST /api/logout') { q.deleteSession.run((req.headers.authorization || '').slice(7)); return send(res, 200, { ok: true }); }
  if (route === 'POST /api/settings') {
    const b = await readBody(req);
    const s = JSON.stringify(b.settings || {});
    if (s.length > 4000) return send(res, 400, { error: 'Configurações grandes demais' });
    q.setSettings.run(s, u.id);
    return send(res, 200, { ok: true });
  }
  if (route === 'POST /api/match') {
    const b = await readBody(req);
    const won = b.won ? 1 : 0;
    const kills = clampInt(b.kills, 0, 200), deaths = clampInt(b.deaths, 0, 50), hs = clampInt(b.headshots, 0, kills);
    const rounds = clampInt(b.roundsWon, 0, 10), rescues = clampInt(b.rescues, 0, 10);
    const xp = 100 + won * 250 + kills * 50 + hs * 25 + rescues * 150 + rounds * 40;
    q.insertMatch.run(u.id, now(), String(b.mode || 'solo').slice(0, 12), b.side === 'def' ? 'def' : 'atk', String(b.operator || '?').slice(0, 20), won, String(b.score || '').slice(0, 10), kills, deaths, hs);
    q.addStats.run(won, rounds, kills, deaths, hs, rescues, xp, u.id);
    return send(res, 200, { xp, user: publicUser(q.userById.get(u.id)) });
  }
  return send(res, 404, { error: 'Rota inexistente' });
}

const server = http.createServer(async (req, res) => {
  // CORS: permite abrir o index.html local (file://) ou de outro host e usar este servidor
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  if (req.method === 'OPTIONS') { res.writeHead(204); return res.end(); }
  const url = new URL(req.url, 'http://x');
  try {
    if (url.pathname.startsWith('/api/')) return await api(req, res, url);
    let p = url.pathname === '/' ? '/index.html' : url.pathname;
    if (!STATIC.has(p)) { res.writeHead(404); return res.end('404'); }
    const file = path.join(ROOT, p);
    fs.readFile(file, (err, data) => {
      if (err) { res.writeHead(404); return res.end('404'); }
      res.writeHead(200, { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-cache' });
      res.end(data);
    });
  } catch (e) {
    send(res, 400, { error: 'Requisição inválida' });
  }
});

// ---------------- salas (WebSocket) ----------------
// O anfitrião da sala roda a simulação; o servidor só repassa mensagens entre ele e os convidados.
const wss = new WebSocketServer({ server, maxPayload: 256 * 1024 });
const rooms = new Map(); // code -> { code, name, host, peers: Map(id -> ws), info }
const genCode = () => { let c; do { c = Array.from(crypto.randomBytes(4), (b) => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[b % 32]).join(''); } while (rooms.has(c)); return c; };
const out = (ws, m) => { if (ws.readyState === 1) ws.send(JSON.stringify(m)); };
const roomList = () => [...rooms.values()].filter((r) => r.info.public !== false).map((r) => ({ code: r.code, name: r.name, players: r.peers.size, max: 10, started: !!r.info.started, hostName: r.hostName }));

function leaveRoom(ws) {
  const r = ws.room && rooms.get(ws.room);
  ws.room = null;
  if (!r) return;
  r.peers.delete(ws.id);
  if (r.host === ws.id) {
    for (const p of r.peers.values()) { out(p, { t: 'closed', reason: 'O anfitrião saiu da sala' }); p.room = null; }
    rooms.delete(r.code);
  } else {
    const h = r.peers.get(r.host);
    if (h) out(h, { t: 'peer-left', id: ws.id });
  }
}

wss.on('connection', (ws, req) => {
  ws.id = crypto.randomBytes(6).toString('hex');
  ws.name = 'Convidado';
  ws.alive = true;
  ws.on('pong', () => { ws.alive = true; });
  let budget = 120; // mensagens por segundo
  const refill = setInterval(() => { budget = 120; }, 1000);
  out(ws, { t: 'welcome', id: ws.id });
  ws.on('message', (raw) => {
    if (--budget < 0) return;
    let m; try { m = JSON.parse(raw); } catch { return; }
    if (!m || typeof m.t !== 'string') return;
    switch (m.t) {
      case 'hello': {
        const tok = typeof m.token === 'string' ? m.token : null;
        const s = tok && q.session.get(tok, now());
        const u = s && q.userById.get(s.user_id);
        ws.user = u ? u.username : null;
        ws.name = u ? u.username : String(m.name || 'Convidado').replace(/[^\p{L}\p{N}_\-. ]/gu, '').slice(0, 20) || 'Convidado';
        out(ws, { t: 'hello', id: ws.id, name: ws.name, account: !!u });
        break;
      }
      case 'list': out(ws, { t: 'rooms', list: roomList() }); break;
      case 'create': {
        leaveRoom(ws);
        const code = genCode();
        const name = String(m.name || `Sala de ${ws.name}`).slice(0, 32);
        rooms.set(code, { code, name, host: ws.id, hostName: ws.name, peers: new Map([[ws.id, ws]]), info: { public: m.public !== false } });
        ws.room = code;
        out(ws, { t: 'joined', code, name, host: ws.id, you: ws.id });
        break;
      }
      case 'join': {
        const r = rooms.get(String(m.code || '').toUpperCase());
        if (!r) return out(ws, { t: 'error', error: 'Sala não encontrada' });
        if (r.peers.size >= 10) return out(ws, { t: 'error', error: 'Sala cheia' });
        leaveRoom(ws);
        r.peers.set(ws.id, ws); ws.room = r.code;
        out(ws, { t: 'joined', code: r.code, name: r.name, host: r.host, you: ws.id });
        out(r.peers.get(r.host), { t: 'peer-join', id: ws.id, name: ws.name, account: !!ws.user });
        break;
      }
      case 'leave': leaveRoom(ws); break;
      case 'info': { // anfitrião atualiza dados da sala
        const r = rooms.get(ws.room);
        if (r && r.host === ws.id) r.info = { ...r.info, started: !!m.started, public: m.public !== false };
        break;
      }
      case 'kick': {
        const r = rooms.get(ws.room);
        if (r && r.host === ws.id && r.peers.has(m.id) && m.id !== ws.id) { const p = r.peers.get(m.id); out(p, { t: 'closed', reason: 'Removido pelo anfitrião' }); leaveRoom(p); }
        break;
      }
      case 'msg': { // repasse: convidado -> anfitrião, anfitrião -> um ou todos
        const r = rooms.get(ws.room);
        if (!r) return;
        const pkt = JSON.stringify({ t: 'msg', from: ws.id, data: m.data });
        if (ws.id !== r.host) { const h = r.peers.get(r.host); if (h && h.readyState === 1) h.send(pkt); return; }
        if (m.to && m.to !== '*') { const p = r.peers.get(m.to); if (p && p.readyState === 1) p.send(pkt); return; }
        for (const p of r.peers.values()) if (p !== ws && p.readyState === 1) p.send(pkt);
        break;
      }
    }
  });
  ws.on('close', () => { clearInterval(refill); leaveRoom(ws); });
});
setInterval(() => { for (const ws of wss.clients) { if (!ws.alive) { ws.terminate(); continue; } ws.alive = false; ws.ping(); } }, 15000).unref();

server.listen(PORT, () => {
  console.log(`LINHA VERMELHA — servidor em http://localhost:${PORT}`);
  console.log(`Banco de dados: ${DB_PATH}`);
});
