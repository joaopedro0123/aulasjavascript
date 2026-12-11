// Controles de toque para celular/tablet: analógico virtual, arrastar para mirar e botões de ação.
const $ = (id) => document.getElementById(id);
export const isTouch = typeof matchMedia !== 'undefined' && (matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window) && !matchMedia('(pointer: fine)').matches;

const BUTTONS = [
  // id, rótulo, posição (classe), código de tecla ou ação
  ['t-fire', 'FOGO', 'fire', 'fire'],
  ['t-fire2', 'FOGO', 'fire2', 'fire'],
  ['t-ads', 'MIRA', 'ads', 'ads'],
  ['t-reload', 'R', 'reload', 'KeyR'],
  ['t-crouch', 'AGACH.', 'crouch', 'toggle:KeyC'],
  ['t-jump', 'CORRER', 'sprint', 'toggle:ShiftLeft'],
  ['t-ability', 'HAB.', 'ability', 'KeyF'],
  ['t-gadget', 'GRAN.', 'gadget', 'KeyG'],
  ['t-swap', '⇄', 'swap', 'swap'],
  ['t-melee', 'FACA', 'melee', 'KeyV'],
  ['t-interact', 'REFÉM', 'interact', 'hold:KeyX'],
  ['t-bandage', '✚', 'bandage', 'KeyH'],
  ['t-leanl', '◀', 'leanl', 'hold:KeyQ'],
  ['t-leanr', '▶', 'leanr', 'hold:KeyE'],
  ['t-cmd', 'COMANDO', 'cmd', 'KeyT'],
  ['t-light', '☀', 'light', 'KeyL'],
  ['t-score', 'PLACAR', 'score', 'score'],
  ['t-pause', 'II', 'pause', 'pause'],
  ['t-takeover', 'ASSUMIR OPERADOR', 'takeover', 'Space'],
];

export function setupTouch({ game, canvas, sound, getMode, pause }) {
  if (!isTouch) return;
  document.body.classList.add('touch');
  const root = document.createElement('div');
  root.id = 'touch';
  root.innerHTML = '<div id="t-stick"><i></i></div>';
  for (const [id, label, cls] of BUTTONS) {
    const b = document.createElement('button');
    b.id = id; b.className = 'tb ' + cls; b.textContent = label; b.type = 'button';
    b.setAttribute('aria-label', label);
    root.append(b);
  }
  document.body.append(root);
  const vib = (ms) => { try { navigator.vibrate && navigator.vibrate(ms); } catch { /* sem vibração */ } };

  // ---- analógico (metade esquerda) ----
  const stick = $('t-stick'), knob = stick.querySelector('i');
  let stickId = null, sx = 0, sy = 0;
  const R = 60;
  const setMove = (dx, dy) => {
    const len = Math.hypot(dx, dy), k = len > R ? R / len : 1;
    dx *= k; dy *= k;
    knob.style.transform = `translate(${dx}px, ${dy}px)`;
    const nx = dx / R, ny = dy / R;
    game.keys.KeyW = ny < -0.3; game.keys.KeyS = ny > 0.3; game.keys.KeyA = nx < -0.3; game.keys.KeyD = nx > 0.3;
    // empurrar até a borda para frente = correr
    if (!sprintToggle) game.keys.ShiftLeft = ny < -0.92 && len >= R;
    game.touchMove = { x: nx, y: ny };
  };
  // ---- olhar (arrastar no resto da tela) ----
  const looks = new Map();
  let sprintToggle = false;
  const sens = () => 2.2 * (game.settings.touchSens || 1);
  const onDown = (e) => {
    if (getMode() !== 'play') return;
    const t = e.target;
    if (t.closest && t.closest('.tb')) return;
    if (game.cmd.on) return; // modo comando usa toque como clique
    if (e.clientX < innerWidth * 0.4 && stickId === null) {
      stickId = e.pointerId; sx = e.clientX; sy = e.clientY;
      stick.style.left = sx - 70 + 'px'; stick.style.top = sy - 70 + 'px'; stick.classList.add('on');
      setMove(0, 0);
    } else looks.set(e.pointerId, { x: e.clientX, y: e.clientY });
    e.preventDefault();
  };
  const onMove = (e) => {
    if (e.pointerId === stickId) { setMove(e.clientX - sx, e.clientY - sy); e.preventDefault(); return; }
    const l = looks.get(e.pointerId);
    if (l) {
      game.mouse.dx += (e.clientX - l.x) * sens(); game.mouse.dy += (e.clientY - l.y) * sens();
      l.x = e.clientX; l.y = e.clientY;
      e.preventDefault();
    }
  };
  const onUp = (e) => {
    if (e.pointerId === stickId) { stickId = null; setMove(0, 0); stick.classList.remove('on'); game.touchMove = null; }
    looks.delete(e.pointerId);
  };
  canvas.addEventListener('pointerdown', onDown, { passive: false });
  addEventListener('pointermove', onMove, { passive: false });
  addEventListener('pointerup', onUp);
  addEventListener('pointercancel', onUp);

  // ---- botões ----
  const toggles = new Set();
  for (const [id, , , act] of BUTTONS) {
    const b = $(id);
    let lookId = null, lx = 0, ly = 0;
    b.addEventListener('pointerdown', (e) => {
      e.preventDefault(); e.stopPropagation();
      if (getMode() !== 'play') return;
      sound.init();
      b.classList.add('down');
      b.setPointerCapture && b.setPointerCapture(e.pointerId);
      if (act === 'fire') { game.mouse.left = true; game.mouse.pressed = true; lookId = e.pointerId; lx = e.clientX; ly = e.clientY; vib(8); }
      else if (act === 'ads') { game.mouse.right = !game.mouse.right; b.classList.toggle('on', game.mouse.right); }
      else if (act === 'swap') game.onWheel(30);
      else if (act === 'score') document.getElementById('scoreboard').classList.toggle('show');
      else if (act === 'pause') pause();
      else if (act.startsWith('toggle:')) {
        const k = act.slice(7);
        const on = !toggles.has(k); on ? toggles.add(k) : toggles.delete(k);
        game.keys[k] = on; b.classList.toggle('on', on);
        if (k === 'ShiftLeft') sprintToggle = on;
      } else if (act.startsWith('hold:')) game.keys[act.slice(5)] = true;
      else { game.keys[act] = true; game.onKey(act); setTimeout(() => { game.keys[act] = false; }, 80); vib(12); }
    });
    // o botão de fogo também mira ao arrastar (atirar e corrigir a mira com o mesmo dedo)
    b.addEventListener('pointermove', (e) => {
      if (lookId !== e.pointerId) return;
      game.mouse.dx += (e.clientX - lx) * sens(); game.mouse.dy += (e.clientY - ly) * sens();
      lx = e.clientX; ly = e.clientY;
    });
    const up = (e) => {
      b.classList.remove('down');
      if (act === 'fire') { game.mouse.left = false; lookId = null; }
      else if (act.startsWith('hold:')) game.keys[act.slice(5)] = false;
      void e;
    };
    b.addEventListener('pointerup', up); b.addEventListener('pointercancel', up);
  }

  // ---- modo comando: toque = clique, arrastar = mover a câmera ----
  let cmdTouch = null;
  canvas.addEventListener('pointerdown', (e) => { if (getMode() === 'play' && game.cmd.on) cmdTouch = { x: e.clientX, y: e.clientY, moved: 0, id: e.pointerId }; });
  addEventListener('pointermove', (e) => {
    if (!cmdTouch || cmdTouch.id !== e.pointerId || !game.cmd.on) return;
    const dx = e.clientX - cmdTouch.x, dy = e.clientY - cmdTouch.y;
    cmdTouch.moved += Math.abs(dx) + Math.abs(dy);
    game.cmd.pan.x -= dx * game.cmd.zoom / innerHeight * 1.2; game.cmd.pan.z -= dy * game.cmd.zoom / innerHeight * 1.2;
    cmdTouch.x = e.clientX; cmdTouch.y = e.clientY;
  });
  addEventListener('pointerup', (e) => {
    if (!cmdTouch || cmdTouch.id !== e.pointerId) return;
    if (cmdTouch.moved < 12 && game.cmd.on) game.commandClick((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1, false);
    cmdTouch = null;
  });

  // ---- estado dos botões contextuais ----
  setInterval(() => {
    const p = game.player;
    if (!p || getMode() !== 'play') return;
    document.body.classList.toggle('t-dead', !p.alive);
    document.body.classList.toggle('t-near', !!game.canInteract);
    document.body.classList.toggle('t-hurt', p.alive && (p.bleed > 0 || p.hp < 60) && p.bandages > 0);
    const ab = $('t-ability');
    ab.textContent = p.pendingCharge ? 'DETONAR' : (p.op.ability.name.split(' ')[0].toUpperCase().slice(0, 9));
  }, 250);

  // tela cheia e orientação no primeiro toque
  const fs = () => {
    const d = document.documentElement;
    if (!document.fullscreenElement && d.requestFullscreen) d.requestFullscreen({ navigationUI: 'hide' }).then(() => { try { screen.orientation.lock('landscape').catch(() => {}); } catch { /* */ } }).catch(() => {});
  };
  document.addEventListener('pointerdown', (e) => { if (e.target.closest && e.target.closest('#btn-play,#btn-deploy,#lb-start,#btn-mp')) fs(); }, true);
  game.settings.touch = true;
}
