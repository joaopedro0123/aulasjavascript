// Telas de conta (login / criar conta / perfil / ranking) e multiplayer (salas, lobby, início da partida).
import { Accounts, openLink, rankFor, store } from './net.js';
import { NetGame, applyRoster } from './netgame.js';
import { ATTACKERS, DEFENDERS, ALL_OPS } from './data.js';

const $ = (id) => document.getElementById(id);
const hex = (c) => '#' + c.toString(16).padStart(6, '0');
const opName = (id) => (ALL_OPS.find((o) => o.id === id) || { name: id || '—' }).name;
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; };

export function setupOnline(ctx) {
  const { game, sound, show } = ctx;
  const acc = new Accounts();
  const out = { acc, net: null, link: null };

  // ---------------- CONTA ----------------
  let tab = 'login';
  const setMsg = (id, text, cls = '') => { const m = $(id); m.textContent = text; m.className = 'msg ' + cls; };
  const renderChip = () => {
    const p = acc.profile, r = rankFor(p.stats.xp || 0);
    $('chip-name').textContent = acc.loggedIn ? p.username : `${acc.name} (convidado)`;
    $('chip-lvl').textContent = `NV ${r.level}`;
    $('chip-dot').className = 'dot ' + (acc.loggedIn ? 'on' : '');
  };
  const renderAccount = () => {
    renderChip();
    const srv = acc.server;
    $('srv-dot').className = 'dot ' + (srv ? 'on' : acc.caps ? 'on' : 'off');
    $('srv-status').textContent = srv ? `Servidor online: ${srv}` : acc.caps ? 'Página do Claude: perfil salvo na sua conta Claude' : 'Servidor offline — jogando como convidado (dados salvos só neste aparelho)';
    if (document.activeElement !== $('srv-url')) $('srv-url').value = store.get('server', '');
    const claudeMode = !srv && (acc.caps || acc.mode === 'claude');
    $('acc-tabs').style.display = claudeMode ? 'none' : '';
    $('acc-pass-f').style.display = claudeMode ? 'none' : '';
    $('acc-pass2-f').style.display = !claudeMode && tab === 'register' ? '' : 'none';
    $('acc-user-l').textContent = claudeMode ? 'CODINOME' : 'USUÁRIO';
    $('acc-submit').textContent = claudeMode ? 'CRIAR PERFIL' : tab === 'login' ? 'ENTRAR' : 'CRIAR CONTA';
    $('acc-pass').autocomplete = tab === 'login' ? 'current-password' : 'new-password';
    $('acc-hint').textContent = claudeMode ? 'Sua identidade vem da sua conta Claude: escolha um codinome e suas estatísticas ficam salvas.'
      : srv ? (tab === 'login' ? 'Entre para salvar abates, vitórias e XP no banco de dados do servidor.' : 'Usuário de 3 a 20 caracteres; senha com pelo menos 6. A senha é guardada com hash (scrypt) — nunca em texto puro.')
        : 'Para criar conta e jogar pela Internet, rode o servidor (npm start) e informe o endereço acima. Sem servidor, seu progresso fica salvo localmente.';
    document.querySelectorAll('#acc-tabs button').forEach((b) => b.classList.toggle('on', b.dataset.tab === tab));
    const logged = acc.loggedIn;
    $('acc-forms').style.display = logged ? 'none' : '';
    $('acc-profile').style.display = 'flex';
    const p = acc.profile, s = p.stats, r = rankFor(s.xp || 0);
    $('pf-name').textContent = p.username;
    $('pf-rank').textContent = `${r.name.toUpperCase()} · NÍVEL ${r.level}` + (logged ? '' : ' · CONVIDADO');
    $('pf-xp').style.width = Math.min(100, ((s.xp - r.cur) / Math.max(1, r.next - r.cur)) * 100) + '%';
    $('pf-xpt').textContent = `${s.xp} XP · próximo nível em ${r.next - s.xp} XP`;
    $('acc-logout').style.display = logged && acc.mode === 'server' ? '' : 'none';
    const kd = s.deaths ? (s.kills / s.deaths).toFixed(2) : s.kills.toFixed(2);
    const wr = s.matches ? Math.round((s.wins / s.matches) * 100) + '%' : '—';
    const items = [[s.matches, 'Partidas'], [s.wins, 'Vitórias'], [wr, 'Taxa de vitória'], [kd, 'K/D'], [s.kills, 'Abates'], [s.deaths, 'Mortes'], [s.headshots, 'Tiros na cabeça'], [s.rescues, 'Resgates'], [opName(s.favorite), 'Operador favorito']];
    $('pf-stats').replaceChildren(...items.map(([v, l]) => { const d = el('div'); d.append(el('b', '', String(v)), el('span', '', l)); return d; }));
    const rec = p.recent || [];
    $('pf-recent').replaceChildren(...(rec.length ? rec.map((m) => {
      const d = el('div', 'li ' + (m.won ? 'win' : 'loss'));
      d.append(el('b', '', m.won ? 'VITÓRIA' : 'DERROTA'), el('span', '', `${opName(m.operator)} · ${m.side === 'atk' ? 'Ataque' : 'Defesa'} · ${m.score} · ${m.kills}/${m.deaths}`), el('small', '', `${m.mode === 'online' ? 'online' : 'bots'} · ${new Date(m.played_at).toLocaleDateString()}`));
      return d;
    }) : [el('div', 'note', 'Nenhuma partida registrada ainda.')]));
  };
  const loadBoard = async () => {
    try {
      const list = await acc.leaderboard();
      $('leaderboard').replaceChildren(...(list.length ? list.map((u, i) => {
        const d = el('div', 'li');
        d.append(el('b', '', `${i + 1}. ${u.username}`), el('span', 'note', `NV ${rankFor(u.xp).level} · ${u.wins}V · ${u.kills} abates`), el('small', '', `${u.xp} XP`));
        return d;
      }) : [el('div', 'note', 'Ranking vazio — jogue uma partida logado para aparecer aqui.')]));
    } catch { $('leaderboard').replaceChildren(el('div', 'note', acc.server || acc.caps ? 'Não foi possível carregar o ranking.' : 'O ranking global precisa do servidor online.')); }
  };
  acc.on(renderAccount);
  const ready = acc.init().then(renderAccount).catch(() => {});
  renderChip();

  const openAccount = () => { sound.init(); sound.play('ui'); show('account'); ctx.setMode('account'); renderAccount(); loadBoard(); };
  $('btn-account').onclick = openAccount;
  $('acct-chip').onclick = openAccount;
  $('acc-close').onclick = () => { sound.play('ui'); ctx.toMenu(); };
  document.querySelectorAll('#acc-tabs button').forEach((b) => b.onclick = () => { tab = b.dataset.tab; setMsg('acc-msg', ''); renderAccount(); });
  $('srv-connect').onclick = async () => {
    $('srv-status').textContent = 'Conectando…';
    const ok = await acc.setServer($('srv-url').value);
    renderAccount(); loadBoard();
    setMsg('acc-msg', ok ? 'Servidor conectado.' : 'Não foi possível alcançar o servidor nesse endereço.', ok ? 'ok' : 'err');
  };
  $('acc-form').onsubmit = async (e) => {
    e.preventDefault();
    const u = $('acc-user').value.trim(), p1 = $('acc-pass').value, p2 = $('acc-pass2').value;
    const claudeMode = !acc.server && acc.caps;
    if (!claudeMode && tab === 'register' && p1 !== p2) { setMsg('acc-msg', 'As senhas não conferem', 'err'); return; }
    $('acc-submit').disabled = true;
    setMsg('acc-msg', 'Aguarde…');
    try {
      if (claudeMode || tab === 'register') await acc.register(u, p1); else await acc.login(u, p1);
      $('acc-pass').value = $('acc-pass2').value = '';
      setMsg('acc-msg', 'Bem-vindo, ' + acc.name + '!', 'ok');
      sound.play('uiBig');
      loadBoard();
    } catch (err) { setMsg('acc-msg', err.message || 'Falha', 'err'); }
    $('acc-submit').disabled = false;
  };
  $('acc-logout').onclick = async () => { await acc.logout(); setMsg('acc-msg', 'Você saiu da conta.'); renderAccount(); };

  // resultado da partida -> perfil
  out.report = async (r) => {
    const xp = await acc.report(r);
    $('end-xp').textContent = `+${xp} XP` + (acc.loggedIn ? ` · salvo em ${acc.mode === 'server' ? 'sua conta' : 'seu perfil'}` : ' · progresso de convidado (entre numa conta para salvar online)');
  };

  // ---------------- MULTIPLAYER ----------------
  let link = null, lobby = null, myPick = { team: 'atk', op: null }, diff = store.get('difficulty', 'veterano');
  const setMp = (text, cls = '') => setMsg('mp-msg', text, cls);
  const setStatus = (on, text) => { $('mp-dot').className = 'dot ' + (on ? 'on' : 'off'); $('mp-status').textContent = text; };
  const isHost = () => link && link.isHost;

  const connect = async () => {
    if (link) return link;
    setStatus(false, 'Conectando…');
    await ready;
    if (!acc.server) await acc.detectServer();
    try {
      link = await openLink(acc);
      out.link = link;
      setStatus(true, link.kind === 'ws' ? `Conectado ao servidor ${acc.server}` : 'Conectado às salas desta página (quem abrir o mesmo link pode entrar)');
      link.on('rooms', renderRooms);
      link.on('joined', onJoined);
      link.on('error', (m) => { setMp(m, 'err'); setMsg('lb-msg', m, 'err'); });
      link.on('closed', (reason) => onClosed(reason));
      link.on('disconnect', () => { setStatus(false, 'Desconectado'); link = null; out.link = null; });
      link.on('peerJoin', () => {});
      link.on('peerLeft', (id) => onPeerLeft(id));
      link.on('msg', (from, d) => onLobbyMsg(from, d));
      link.list();
      return link;
    } catch (e) {
      link = null;
      setStatus(false, 'Sem servidor multiplayer');
      setMp(acc.server ? e.message : 'Para jogar online, rode o servidor do jogo (npm start) e informe o endereço em CONTA, ou abra a versão publicada no Claude.', 'err');
      return null;
    }
  };
  const renderRooms = (list) => {
    const box = $('mp-rooms');
    box.replaceChildren(...(list && list.length ? list.map((r) => {
      const b = el('button', 'li');
      b.append(el('b', '', r.name), el('span', 'note', `${r.hostName ? 'por ' + r.hostName + ' · ' : ''}${r.code}`), el('small', '', r.started ? 'EM JOGO' : `${r.players}/${r.max}`));
      b.disabled = r.started;
      b.onclick = async () => { const l = await connect(); if (l) { setMp('Entrando…'); l.join(r.code); } };
      return b;
    }) : [el('div', 'note', link ? 'Nenhuma sala aberta. Crie uma!' : 'Conecte-se para ver as salas.')]));
  };
  $('btn-mp').onclick = async () => {
    sound.init(); sound.play('uiBig');
    show('mp'); ctx.setMode('mp');
    $('mp-name').value = acc.name;
    $('mp-name').disabled = acc.loggedIn;
    $('mp-room').value = `Sala de ${acc.name}`;
    $('mp-help').textContent = 'Partidas 5×5: cada pessoa escolhe um operador; as vagas restantes viram bots. O criador da sala hospeda a simulação — quanto melhor a conexão dele, melhor para todos.';
    renderLobbyVisible();
    const l = await connect();
    if (l) l.list();
  };
  $('mp-close').onclick = () => { sound.play('ui'); if (lobby) leaveRoom(); ctx.toMenu(); };
  $('mp-refresh').onclick = async () => { const l = await connect(); if (l) l.list(); };
  $('mp-name').onchange = () => { if (!acc.loggedIn) acc.setGuestName($('mp-name').value.trim()); };
  $('mp-create').onclick = async () => {
    if (!acc.loggedIn) acc.setGuestName($('mp-name').value.trim());
    const l = await connect(); if (!l) return;
    if (l.rename) l.rename(acc.name, acc.token || null); else l.name = acc.name;
    setMp('Criando sala…');
    l.create($('mp-room').value.trim() || `Sala de ${acc.name}`);
  };
  $('mp-join').onclick = async () => {
    if (!acc.loggedIn) acc.setGuestName($('mp-name').value.trim());
    const code = $('mp-code').value.trim().toUpperCase();
    if (!code) { setMp('Digite o código da sala', 'err'); return; }
    const l = await connect(); if (!l) return;
    if (l.rename) l.rename(acc.name, acc.token || null); else l.name = acc.name;
    setMp('Entrando…');
    l.join(code);
  };

  // ----- lobby (o anfitrião é a autoridade) -----
  const renderLobbyVisible = () => {
    const inRoom = !!lobby;
    $('mp-lobby').style.display = inRoom ? 'flex' : 'none';
    $('mp-browse').style.display = inRoom ? 'none' : 'flex';
    $('mp-rooms-card').style.display = inRoom ? 'none' : 'flex';
  };
  const freeOp = (team, players, exceptId) => {
    const ops = team === 'atk' ? ATTACKERS : DEFENDERS;
    const taken = new Set(players.filter((p) => p.id !== exceptId).map((p) => p.op));
    const f = ops.find((o) => !taken.has(o.id));
    return f ? f.id : null;
  };
  const broadcastLobby = () => {
    if (!isHost()) return;
    link.send({ k: 'lobby', players: lobby.players, diff, name: lobby.name, code: lobby.code });
    link.info({ players: lobby.players.length, started: !!lobby.started });
    renderLobby();
  };
  const onJoined = (m) => {
    setMp('');
    lobby = { code: m.code, name: m.name, host: m.host, players: [], started: false };
    if (link.isHost) {
      myPick = { team: 'atk', op: 'vulto' };
      lobby.players.push({ id: link.id, name: acc.name, team: 'atk', op: 'vulto', host: true });
      broadcastLobby();
    } else {
      link.send({ k: 'hi', name: acc.name });
      setMsg('lb-msg', 'Aguardando o anfitrião…');
    }
    renderLobbyVisible(); renderLobby();
    sound.play('radio');
  };
  const onClosed = (reason) => {
    const wasPlaying = out.net;
    endNet();
    lobby = null;
    renderLobbyVisible();
    setMp(reason || 'A sala foi fechada', 'err');
    if (wasPlaying && ctx.getMode() !== 'mp') { ctx.abortMatch(reason || 'A sala foi fechada'); show('mp'); ctx.setMode('mp'); }
    if (link) link.list();
  };
  const onPeerLeft = (id) => {
    if (!isHost() || !lobby) return;
    lobby.players = lobby.players.filter((p) => p.id !== id);
    if (out.net) {
      const a = game.agents && game.agents.find((x) => x.remote === id || x.homeRemote === id);
      for (const ag of game.agents || []) if (ag.remote === id || ag.homeRemote === id) { ag.remote = null; ag.homeRemote = null; ag.homeHuman = false; ag.human = false; ag.pname = null; }
      if (a) game.radio(null, `${a.pname || 'Um jogador'} saiu — um bot assumiu ${a.op.name}`);
      out.net.inputs.delete(id);
    }
    broadcastLobby();
  };
  const onLobbyMsg = (from, d) => {
    if (!d || typeof d !== 'object' || !lobby) return;
    if (isHost()) {
      if (d.k === 'hi') {
        if (lobby.started) { link.send({ k: 'busy' }, from); return; }
        if (lobby.players.length >= 10) { link.send({ k: 'full' }, from); return; }
        if (lobby.players.some((p) => p.id === from)) return;
        const nAtk = lobby.players.filter((p) => p.team === 'atk').length;
        const team = nAtk <= lobby.players.length - nAtk ? 'atk' : 'def';
        const op = freeOp(team, lobby.players) || freeOp(team === 'atk' ? 'def' : 'atk', lobby.players);
        lobby.players.push({ id: from, name: String(d.name || 'Convidado').slice(0, 20), team: ATTACKERS.some((o) => o.id === op) ? 'atk' : 'def', op });
        broadcastLobby();
        game.toast && sound.play('radio');
      } else if (d.k === 'pick') {
        const p = lobby.players.find((x) => x.id === from);
        if (!p || lobby.started) return;
        applyPick(p, d.team, d.op);
        broadcastLobby();
      }
      return;
    }
    if (from !== link.hostId) return;
    if (d.k === 'lobby' && Array.isArray(d.players)) {
      lobby.players = d.players.filter((p) => p && typeof p.id === 'string').slice(0, 10).map((p) => ({ id: p.id, name: String(p.name || '?').slice(0, 20), team: p.team === 'def' ? 'def' : 'atk', op: String(p.op || ''), host: !!p.host }));
      lobby.name = String(d.name || lobby.name).slice(0, 32); lobby.code = String(d.code || lobby.code).slice(0, 8);
      diff = ['recruta', 'veterano', 'elite'].includes(d.diff) ? d.diff : 'veterano';
      const me = lobby.players.find((p) => p.id === link.id);
      if (me) myPick = { team: me.team, op: me.op };
      setMsg('lb-msg', '');
      renderLobby();
    } else if (d.k === 'busy' || d.k === 'full') {
      onClosed(d.k === 'busy' ? 'Partida já em andamento nessa sala' : 'Sala cheia');
      if (link) link.leave();
    } else if (d.k === 'start' && Array.isArray(d.roster)) {
      startMatch(d.roster, d.diff, false);
    }
  };
  const applyPick = (p, team, op) => {
    team = team === 'def' ? 'def' : 'atk';
    const ops = team === 'atk' ? ATTACKERS : DEFENDERS;
    if (!ops.some((o) => o.id === op)) op = freeOp(team, lobby.players, p.id);
    if (!op || lobby.players.some((x) => x.id !== p.id && x.op === op)) return;
    if (lobby.players.filter((x) => x.id !== p.id && x.team === team).length >= 5) return;
    p.team = team; p.op = op;
  };
  const pick = (team, op) => {
    if (!lobby) return;
    sound.play('ui');
    if (isHost()) { const me = lobby.players.find((p) => p.id === link.id); applyPick(me, team, op); myPick = { team: me.team, op: me.op }; broadcastLobby(); }
    else { myPick = { team, op }; link.send({ k: 'pick', team, op }); renderLobby(); }
  };
  const renderLobby = () => {
    if (!lobby) return;
    $('lb-name').textContent = (lobby.name || 'SALA').toUpperCase() + (isHost() ? ' · VOCÊ É O ANFITRIÃO' : '');
    $('lb-code').textContent = lobby.code;
    for (const team of ['atk', 'def']) {
      const ops = team === 'atk' ? ATTACKERS : DEFENDERS;
      $('lb-' + team).replaceChildren(...ops.map((o) => {
        const p = lobby.players.find((x) => x.op === o.id);
        const d = el('div', 'pslot' + (p ? '' : ' bot') + (p && link && p.id === link.id ? ' me' : ''));
        d.style.setProperty('--c', hex(o.color));
        d.append(el('b', '', o.name), el('span', '', p ? p.name + (p.host ? ' ★' : '') : 'BOT'));
        return d;
      }));
    }
    document.querySelectorAll('#lb-side button').forEach((b) => { b.classList.toggle('on', b.dataset.side === myPick.team); b.onclick = () => pick(b.dataset.side, freeOp(b.dataset.side, lobby.players, link.id)); });
    document.querySelectorAll('#lb-diff button').forEach((b) => { b.classList.toggle('on', b.dataset.diff === diff); b.disabled = !isHost(); b.onclick = () => { diff = b.dataset.diff; store.set('difficulty', diff); broadcastLobby(); }; });
    const ops = myPick.team === 'atk' ? ATTACKERS : DEFENDERS;
    $('lb-ops').replaceChildren(...ops.map((o) => {
      const b = el('button', o.id === myPick.op ? 'on' : '', o.name);
      b.style.setProperty('--c', hex(o.color));
      const owner = lobby.players.find((x) => x.op === o.id);
      b.disabled = !!owner && owner.id !== link.id;
      b.title = o.role;
      b.onclick = () => pick(myPick.team, o.id);
      return b;
    }));
    $('lb-start').style.display = isHost() ? '' : 'none';
    $('lb-start').disabled = !isHost() || lobby.started;
    if (!isHost()) setMsg('lb-msg', lobby.started ? 'Partida em andamento…' : 'Aguardando o anfitrião iniciar a partida…');
  };
  $('lb-leave').onclick = () => leaveRoom();
  const leaveRoom = () => {
    endNet();
    if (link) link.leave();
    lobby = null;
    renderLobbyVisible();
    if (link) link.list();
  };
  $('lb-start').onclick = () => {
    if (!isHost() || !lobby) return;
    const roster = lobby.players.filter((p) => p.op).map((p) => ({ id: p.id, name: p.name, op: p.op }));
    lobby.started = true;
    link.send({ k: 'start', roster, diff });
    broadcastLobby();
    startMatch(roster, diff, true);
  };
  const startMatch = (roster, d, host) => {
    const me = roster.find((r) => r.id === link.id);
    if (!me) { setMsg('lb-msg', 'Você não está no elenco desta partida', 'err'); return; }
    endNet();
    lobby.started = true;
    const team = ATTACKERS.some((o) => o.id === me.op) ? 'atk' : 'def';
    out.net = new NetGame(game, { role: host ? 'host' : 'client', link, roster, me: link.id });
    game.newMatch(team, me.op, ['recruta', 'veterano', 'elite'].includes(d) ? d : 'veterano', (g) => applyRoster(g, roster, link.id, host ? 'host' : 'client'));
    ctx.enterPlay('online');
  };
  const endNet = () => { if (out.net) { out.net.dispose(); out.net = null; } };
  // volta ao lobby após o fim da partida
  out.backToLobby = () => {
    endNet();
    if (lobby) { lobby.started = false; if (isHost()) broadcastLobby(); }
    show('mp'); ctx.setMode('mp');
    renderLobbyVisible(); renderLobby();
  };
  out.leaveMatch = () => { if (isHost()) { leaveRoom(); } else leaveRoom(); };
  out.inRoom = () => !!lobby;
  return out;
}
