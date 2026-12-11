// LINHA VERMELHA — inicialização, menus, entrada e loop principal.
import * as THREE from 'three';
import { createTextures } from './textures.js';
import { GameMap } from './map.js';
import { makeMaterials, makeSoldier, animateSoldier } from './models.js';
import { World, makeWorldMaterials, makeComposer } from './world.js';
import { Effects } from './effects.js';
import { Sound } from './audio.js';
import { Game } from './game.js';
import { ATTACKERS, DEFENDERS, WEAPONS } from './data.js';
import { setupOnline } from './online.js';
import { setupTouch, isTouch } from './touch.js';

const $ = (id) => document.getElementById(id);
const store = {
  get(k, d) { try { const v = localStorage.getItem('lv_' + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem('lv_' + k, JSON.stringify(v)); } catch { /* sem armazenamento */ } },
};

async function boot() {
  const setLoad = (t, p) => { $('load-text').textContent = t; $('load-bar').style.width = p + '%'; };
  const tick = () => new Promise((r) => requestAnimationFrame(() => setTimeout(r, 0)));
  setLoad('Gerando materiais procedurais…', 10); await tick();

  const renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance' });
  renderer.setSize(innerWidth, innerHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  $('game').appendChild(renderer.domElement);

  const T = createTextures();
  setLoad('Erguendo o armazém…', 35); await tick();
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x10141c, 0.022);
  const camera = new THREE.PerspectiveCamera(78, innerWidth / innerHeight, 0.03, 400);
  camera.rotation.order = 'YXZ';
  const viewScene = new THREE.Scene();
  const viewCam = new THREE.PerspectiveCamera(62, innerWidth / innerHeight, 0.01, 10);

  // mapa de ambiente noturno (reflexos no asfalto molhado e metais)
  const envScene = new THREE.Scene();
  const envSky = new THREE.Mesh(new THREE.SphereGeometry(50, 32, 16), new THREE.ShaderMaterial({
    side: THREE.BackSide,
    vertexShader: 'varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: 'varying vec3 vP; void main(){ float y = vP.y; vec3 c = mix(vec3(0.05,0.045,0.04), vec3(0.03,0.04,0.07), smoothstep(-0.2,0.6,y)); c += vec3(0.25,0.14,0.06)*pow(1.-abs(y),8.); gl_FragColor = vec4(c,1.); }',
  }));
  envScene.add(envSky);
  const panel = (c, x, y, z, w, h) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); envScene.add(m); };
  panel(0xffa040, 20, 15, 10, 6, 3); panel(0xffa040, -18, 14, -12, 6, 3); panel(0xff2030, 25, 4, -20, 4, 2); panel(0x2050ff, -25, 4, 20, 4, 2); panel(0xdfe8ff, 0, 30, 0, 12, 12);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromScene(envScene, 0.04).texture;
  scene.environment = env; scene.environmentIntensity = 0.55;
  viewScene.environment = env; viewScene.environmentIntensity = 2.2;

  const mats = makeMaterials(T);
  const wmats = makeWorldMaterials(T);
  const map = new GameMap();
  map.build(scene, T, wmats);
  setLoad('Acendendo as luzes e chamando a chuva…', 60); await tick();
  const world = new World(scene, map, T, wmats);
  const fx = new Effects(scene, T, wmats, world);
  const sound = new Sound();

  let quality = store.get('quality', isTouch ? 'low' : 'high');
  const settings = { sens: store.get('sens', 1), fov: store.get('fov', 78), volume: store.get('volume', 0.8) };
  let post;
  const applyQuality = () => {
    const pr = Math.min(devicePixelRatio, quality === 'low' ? 0.75 : quality === 'ultra' ? 2 : 1.25);
    renderer.setPixelRatio(pr);
    renderer.setSize(innerWidth, innerHeight);
    renderer.shadowMap.enabled = quality !== 'low';
    scene.traverse((o) => { if (o.material) { const ms = Array.isArray(o.material) ? o.material : [o.material]; ms.forEach((m) => { m.needsUpdate = true; }); } });
    if (post) post.composer.dispose();
    post = makeComposer(renderer, scene, camera, viewScene, viewCam, quality);
    post.composer.setPixelRatio(pr);
    post.composer.setSize(innerWidth, innerHeight);
    post.fin.uniforms.resolution.value.set(innerWidth, innerHeight);
    if (game) game.post = post;
  };
  let game = null;
  applyQuality();

  game = new Game({ renderer, scene, camera, viewScene, viewCam, T, mats, wmats, map, world, fx, sound, post });
  Object.assign(game.settings, settings);
  setLoad('Pronto', 100); await tick();
  $('loading').classList.add('hide');
  $('menu').classList.add('show');

  // ---------- vitrine de operadores (fila iluminada na rua) ----------
  const lineup = new THREE.Group();
  scene.add(lineup);
  const spot = new THREE.SpotLight(0xffffff, 0, 14, Math.PI / 7, 0.5, 1.2);
  spot.position.set(22, 6, 31);
  scene.add(spot, spot.target);
  let lineupModels = [];
  const buildLineup = (side) => {
    lineup.clear();
    lineupModels = [];
    const ops = side === 'atk' ? ATTACKERS : DEFENDERS;
    ops.forEach((op, i) => {
      const p = makeSoldier(op, side, mats, WEAPONS);
      p.root.position.set(18.5 + i * 1.75, 0, 30.2);
      p.root.rotation.y = Math.PI + (i - 2) * -0.12;
      p.cone.visible = false;
      lineup.add(p.root);
      lineupModels.push(p);
    });
  };

  // ---------- estado da interface ----------
  let mode = 'menu'; // menu | select | play | paused | end
  let side = store.get('side', 'atk');
  let selOp = 0;
  let difficulty = store.get('difficulty', 'veterano');
  const show = (id) => {
    for (const s of ['menu', 'select', 'pause', 'endscreen', 'account', 'mp']) $(s).classList.toggle('show', s === id);
    document.body.classList.toggle('playing', id === null);
    document.body.classList.toggle('menu-on', id === 'menu');
  };
  let matchKind = 'solo';

  const renderOps = () => {
    const ops = side === 'atk' ? ATTACKERS : DEFENDERS;
    $('ops').replaceChildren(...ops.map((op, i) => {
      const b = document.createElement('button');
      b.className = 'opc' + (i === selOp ? ' sel' : '');
      b.style.setProperty('--c', '#' + op.color.toString(16).padStart(6, '0'));
      const n = document.createElement('b'); n.textContent = op.name;
      const r = document.createElement('small'); r.textContent = op.role;
      b.append(n, r);
      b.onclick = () => { selOp = i; sound.play('ui'); renderOps(); };
      return b;
    }));
    const op = ops[selOp];
    const pw = WEAPONS[op.primary], sw = WEAPONS[op.secondary];
    $('od-name').textContent = op.name;
    $('od-name').style.color = '#' + op.color.toString(16).padStart(6, '0');
    $('od-real').textContent = `${op.real} · ${op.origin}`;
    $('od-bio').textContent = op.bio;
    $('od-ab').textContent = op.ability.name + ` (×${op.ability.charges})`;
    $('od-abd').textContent = op.ability.desc;
    $('od-w1').textContent = `${pw.name} — ${pw.cal}`;
    $('od-w2').textContent = `${sw.name} — ${sw.cal}`;
    $('od-g').textContent = { flash: 'Flashbang ×2', frag: 'Granada de fragmentação ×1', smoke: 'Granada de fumaça ×2' }[op.gadget];
    $('od-speed').style.width = (op.speed - 0.85) / 0.25 * 100 + '%';
    $('od-armor').style.width = (1.05 - op.armor) / 0.25 * 100 + '%';
    document.querySelectorAll('#sidepick button').forEach((x) => x.classList.toggle('on', x.dataset.side === side));
    document.querySelectorAll('#diffpick button').forEach((x) => x.classList.toggle('on', x.dataset.diff === difficulty));
  };
  document.querySelectorAll('#sidepick button').forEach((b) => b.onclick = () => { side = b.dataset.side; store.set('side', side); selOp = 0; buildLineup(side); renderOps(); sound.play('ui'); });
  document.querySelectorAll('#diffpick button').forEach((b) => b.onclick = () => { difficulty = b.dataset.diff; store.set('difficulty', difficulty); renderOps(); sound.play('ui'); });

  $('btn-play').onclick = () => { sound.init(); sound.play('uiBig'); mode = 'select'; buildLineup(side); renderOps(); show('select'); };
  $('btn-help').onclick = () => { $('help').classList.toggle('show'); };
  $('btn-help2').onclick = () => { $('help').classList.toggle('show'); };
  $('help').onclick = () => $('help').classList.remove('show');
  $('btn-back').onclick = () => { mode = 'menu'; lineup.clear(); show('menu'); };
  const enterPlay = (kind) => {
    matchKind = kind;
    lineup.clear(); spot.intensity = 0;
    $('end-xp').textContent = '';
    $('btn-again').textContent = kind === 'online' ? 'VOLTAR AO LOBBY' : 'NOVA PARTIDA';
    $('btn-quit').textContent = kind === 'online' ? 'SAIR DA PARTIDA' : 'ABANDONAR PARTIDA';
    $('btn-resume').textContent = 'CONTINUAR';
    mode = 'play';
    show(null);
    lockPointer();
    if (isTouch) game.toast('Controles de toque ativos — gire o aparelho na horizontal');
  };
  $('btn-deploy').onclick = () => {
    sound.init();
    const ops = side === 'atk' ? ATTACKERS : DEFENDERS;
    game.newMatch(side, ops[selOp].id, difficulty);
    enterPlay('solo');
  };
  const toMenu = () => { mode = 'menu'; lineup.clear(); show('menu'); };
  const cleanupMatch = () => { game.running = false; document.body.classList.remove('cmd'); map.ceilingGroup.visible = true; game.cmd.on = false; resetAgentsVisual(); };
  $('btn-resume').onclick = () => { mode = 'play'; show(null); lockPointer(); };
  $('btn-quit').onclick = () => {
    cleanupMatch();
    if (matchKind === 'online') { online.leaveMatch(); mode = 'mp'; show('mp'); } else { mode = 'menu'; show('menu'); }
  };
  $('btn-again').onclick = () => {
    resetAgentsVisual();
    if (matchKind === 'online') { online.backToLobby(); return; }
    mode = 'select'; buildLineup(side); renderOps(); show('select');
  };
  const resetAgentsVisual = () => { if (game.agents) for (const a of game.agents) scene.remove(a.parts.root); game.agents = null; game.hostageModel.root.visible = true; };

  game.onMatchEnd = (won) => {
    mode = 'end';
    document.exitPointerLock && document.exitPointerLock();
    document.body.classList.remove('cmd'); map.ceilingGroup.visible = true;
    const me = game.playerHome;
    online.report({ mode: matchKind, side: me.team, operator: me.op.id, won, score: `${game.score.atk}-${game.score.def}`, kills: Math.max(0, me.kills), deaths: me.deaths, headshots: me.hs || 0, rescues: game.rescues || 0, roundsWon: game.score[me.team] });
    $('end-title').textContent = won ? 'MISSÃO CUMPRIDA' : 'MISSÃO FRACASSADA';
    $('end-title').className = won ? 'win' : 'lose';
    $('end-score').textContent = `Ataque ${game.score.atk} × ${game.score.def} Defesa`;
    fillScore($('end-table'));
    show('endscreen');
  };
  const fillScore = (tbody) => {
    const rows = [...game.agents].sort((a, b) => (a.team === b.team ? b.kills - a.kills : a.team === 'atk' ? -1 : 1));
    tbody.replaceChildren(...rows.map((a) => {
      const tr = document.createElement('tr');
      tr.className = a.team + (a === game.player || a === game.playerHome ? ' me' : '');
      const acc = a.shots ? Math.round((a.hits / a.shots) * 100) + '%' : '—';
      for (const v of [a.op.name, a.team === 'atk' ? 'Ataque' : 'Defesa', a.kills, a.deaths, a.isPlayer || a === game.playerHome ? acc : '—', a.alive ? 'vivo' : 'abatido']) {
        const td = document.createElement('td'); td.textContent = v; tr.append(td);
      }
      return tr;
    }));
  };

  // ---------- configurações ----------
  const bindRange = (id, key, fmt) => {
    const el = $(id), out = $(id + '-v');
    el.value = settings[key];
    out.textContent = fmt(settings[key]);
    el.oninput = () => { settings[key] = +el.value; game.settings[key] = +el.value; out.textContent = fmt(+el.value); store.set(key, +el.value); if (key === 'volume' && sound.master) sound.master.gain.value = +el.value; };
  };
  bindRange('set-sens', 'sens', (v) => v.toFixed(2));
  bindRange('set-fov', 'fov', (v) => v + '°');
  bindRange('set-volume', 'volume', (v) => Math.round(v * 100) + '%');
  const qsel = $('set-quality');
  qsel.value = quality;
  qsel.onchange = () => { quality = qsel.value; store.set('quality', quality); applyQuality(); };

  // ---------- entrada ----------
  const canvas = renderer.domElement;
  let wantUnlock = false;
  function lockPointer() {
    if (isTouch) return;
    const plain = () => { try { const r2 = canvas.requestPointerLock(); if (r2 && r2.catch) r2.catch(() => {}); } catch { /* ignorado */ } };
    try { const r = canvas.requestPointerLock({ unadjustedMovement: true }); if (r && r.catch) r.catch(plain); } catch { plain(); }
  }
  const online = setupOnline({
    game, sound, show, toMenu, enterPlay,
    setMode: (m) => { mode = m; }, getMode: () => mode,
    abortMatch: (reason) => { cleanupMatch(); game.toast(reason); },
  });
  setupTouch({ game, canvas, sound, getMode: () => mode, pause: () => { if (mode === 'play') { mode = 'paused'; show('pause'); } } });
  show('menu');
  game.onCommandToggle = (on) => {
    if (on) { wantUnlock = true; document.exitPointerLock(); }
    else if (mode === 'play') { wantUnlock = false; lockPointer(); }
  };
  document.addEventListener('pointerlockchange', () => {
    const locked = document.pointerLockElement === canvas;
    document.body.classList.toggle('locked', locked);
    if (!locked && mode === 'play' && !wantUnlock && !game.cmd.on) { mode = 'paused'; show('pause'); }
  });
  canvas.addEventListener('mousedown', (e) => {
    if (mode !== 'play' || isTouch) return;
    if (game.cmd.on) {
      game.commandClick((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1, e.button === 2);
      return;
    }
    if (document.pointerLockElement !== canvas && !noLock) { lockPointer(); return; }
    if (e.button === 0) { game.mouse.left = true; game.mouse.pressed = true; }
    if (e.button === 2) game.mouse.right = true;
  });
  addEventListener('mouseup', (e) => { if (e.button === 0) game.mouse.left = false; if (e.button === 2) game.mouse.right = false; });
  // se o navegador recusar o pointer lock (ex.: iframe), o mouse livre ainda controla a mira
  let noLock = false;
  document.addEventListener('pointerlockerror', () => { noLock = true; game.toast && mode === 'play' && game.toast('Mouse livre: o navegador bloqueou a captura do cursor'); });
  addEventListener('mousemove', (e) => { if ((document.pointerLockElement === canvas || (noLock && !game.cmd.on)) && mode === 'play') { game.mouse.dx += e.movementX; game.mouse.dy += e.movementY; } });
  addEventListener('contextmenu', (e) => e.preventDefault());
  addEventListener('wheel', (e) => { if (mode === 'play') game.onWheel(Math.sign(e.deltaY) * 30); }, { passive: true });
  addEventListener('keydown', (e) => {
    if (mode !== 'play') { if (e.code === 'Escape' && mode === 'paused') { mode = 'play'; show(null); lockPointer(); } return; }
    if (['Tab', 'Space', 'AltLeft', 'KeyF', 'KeyH', 'KeyG'].includes(e.code)) e.preventDefault();
    if (e.code === 'Tab') { fillScore($('sb-table')); $('scoreboard').classList.add('show'); }
    if (e.code === 'Escape' && game.cmd.on) { game.toggleCommand(false); return; }
    game.keys[e.code] = true;
    if (!e.repeat) game.onKey(e.code);
  });
  addEventListener('keyup', (e) => {
    game.keys[e.code] = false;
    if (e.code === 'Tab') $('scoreboard').classList.remove('show');
  });
  addEventListener('blur', () => { game.keys = {}; game.mouse.left = game.mouse.right = false; });
  document.querySelectorAll('#cmdmodes button').forEach((b) => b.onclick = (e) => {
    e.stopPropagation();
    const m = b.dataset.mode;
    if (m === 'hold') game.issueOrder({ type: 'hold' });
    else if (m === 'follow') game.issueOrder({ type: 'follow' });
    else if (m === 'all') { game.cmd.sel.clear(); for (const a of game.squad()) game.cmd.sel.add(a); }
    else game.cmd.mode = m;
    game.renderSquad();
    sound.play('ui');
  });
  $('cmd-exit').onclick = (e) => { e.stopPropagation(); game.toggleCommand(false); };

  addEventListener('resize', () => {
    camera.aspect = viewCam.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix(); viewCam.updateProjectionMatrix();
    renderer.setSize(innerWidth, innerHeight);
    post.composer.setSize(innerWidth, innerHeight);
    post.fin.uniforms.resolution.value.set(innerWidth, innerHeight);
  });

  // ---------- loop ----------
  let last = performance.now(), t = 0, fpsAcc = 0, fpsN = 0;
  const camTarget = new THREE.Vector3();
  function frame(now) {
    requestAnimationFrame(frame);
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    t += dt;
    fpsAcc += dt; fpsN++;
    if (fpsAcc > 0.5) { $('fps').textContent = Math.round(fpsN / fpsAcc) + ' fps'; fpsAcc = 0; fpsN = 0; }
    if (mode === 'play' || (mode === 'paused' && game.net && game.running)) {
      game.update(dt);
    } else {
      // câmera cinematográfica do menu
      if (mode === 'select') {
        const tx = 18.5 + selOp * 1.75;
        camTarget.set(tx + 0.4, 1.55, 33.0);
        camera.position.lerp(camTarget, Math.min(1, dt * 3));
        camera.fov += (38 - camera.fov) * Math.min(1, dt * 3); camera.updateProjectionMatrix();
        camera.lookAt(tx, 1.25, 30.2);
        spot.position.set(tx, 5.5, 32.5); spot.target.position.set(tx, 0.8, 30.2);
        spot.intensity = 45;
        lineupModels.forEach((p, i) => {
          const a = { crouchT: 0, speedNow: 0, walkPhase: 0, leanT: 0, sprinting: false, pitch: i === selOp ? 0.05 : -0.5, reloadT: 0 };
          animateSoldier(p, a, dt);
          p.root.rotation.y += ((i === selOp ? Math.PI + Math.sin(t * 0.6) * 0.35 : Math.PI + (i - selOp) * -0.25) - p.root.rotation.y) * Math.min(1, dt * 4);
          p.xray.visible = false;
        });
      } else if (mode === 'menu' || mode === 'end') {
        spot.intensity = 0;
        // travelling lento pela rua, em altura de olho, encarando a fachada
        const k = Math.sin(t * 0.045);
        camera.position.set(24 + k * 9, 1.45 + Math.sin(t * 0.21) * 0.08, 31.6 - Math.abs(k) * 1.2);
        camera.fov = 50; camera.updateProjectionMatrix();
        camera.lookAt(22 + k * 3.5, 2.4, 22);
      }
      if (mode !== 'paused') { fx.update(dt, camera); world.update(dt, t, camera.position); }
      game.vm.visible = false;
      post.fin.uniforms.time.value = t; post.fin.uniforms.command.value = 0; post.fin.uniforms.damage.value = 0; post.fin.uniforms.flash.value = 0; post.fin.uniforms.suppress.value = 0; post.fin.uniforms.stun.value = 0;
    }
    post.composer.render();
  }
  requestAnimationFrame(frame);
  window.__game = game;
}

boot().catch((e) => {
  console.error(e);
  const el = document.getElementById('load-text');
  if (el) el.textContent = 'Falha ao iniciar o WebGL: ' + e.message;
});
