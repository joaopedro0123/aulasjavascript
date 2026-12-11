// Núcleo do jogo: rodadas, jogador, bots, balística, habilidades, Modo Comando e HUD.
import * as THREE from 'three';
import { GameMap, C, SPOTS, WALL_H, W as MW } from './map.js';
import { WEAPONS, ATTACKERS, DEFENDERS } from './data.js';
import { Agent } from './agent.js';
import { makeSoldier, animateSoldier, makeHostage, makeWeapon, makeViewArms, opMaterials } from './models.js';

const DIFF = {
  recruta: { react: 0.6, err0: 0.13, errMin: 0.035, head: 0.08, turn: 4.0 },
  veterano: { react: 0.38, err0: 0.08, errMin: 0.02, head: 0.18, turn: 6.5 },
  elite: { react: 0.24, err0: 0.05, errMin: 0.011, head: 0.3, turn: 9.0 },
};
const $ = (id) => document.getElementById(id);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const angDiff = (a, b) => { let d = (b - a) % (Math.PI * 2); if (d > Math.PI) d -= Math.PI * 2; if (d < -Math.PI) d += Math.PI * 2; return d; };
const yawTo = (dx, dz) => Math.atan2(-dx, -dz);
const ABILITY_THROW = { smoke: 'smoke', emp: 'emp', fire: 'fire' };

export class Game {
  constructor(ctx) {
    Object.assign(this, ctx);
    this.keys = {};
    this.mouse = { left: false, right: false, pressed: false, dx: 0, dy: 0 };
    this.settings = { sens: 1, fov: 78, difficulty: 'veterano', volume: 0.8 };
    this.time = 0;
    this.running = false;
    this.grenades = []; this.charges = []; this.traps = []; this.cameras = []; this.fires = []; this.smokes = [];
    this.dyn = new THREE.Group(); this.scene.add(this.dyn);
    this.killfeed = [];
    this.cmd = { on: false, t: 0, energy: 1, sel: new Set(), mode: 'move', pan: new THREE.Vector3(), zoom: 26 };
    this.intel = { atk: new Map(), def: new Map() };
    this.soundRings = [];
    this.markers = [];
    this.gid = 0;
    this.raycaster = new THREE.Raycaster();
    this.tmpV = new THREE.Vector3();
    this.setupView();
    this.hostageModel = makeHostage(this.mats);
    this.scene.add(this.hostageModel.root);
    this.fx.onShellBounce = (p) => this.sound.play('shell', p, false, 0.5);
    this.world.onThunder = () => this.sound.play('thunder', null, false, 0.8);
  }

  // ---------------- VIEWMODEL ----------------
  setupView() {
    const vs = this.viewScene;
    this.vmHemi = new THREE.HemisphereLight(0xbfd4ff, 0x302820, 1.1);
    this.vmKey = new THREE.DirectionalLight(0xfff0dd, 1.4); this.vmKey.position.set(0.5, 1, 0.3);
    this.vmFlash = new THREE.PointLight(0xffb060, 0, 3, 2); this.vmFlash.position.set(0.1, 0, -0.6);
    this.vmRim = new THREE.DirectionalLight(0x9db6ff, 2); this.vmRim.position.set(-1, 0.4, -1);
    vs.add(this.vmHemi, this.vmKey, this.vmFlash, this.vmRim);
    this.vm = new THREE.Group(); vs.add(this.vm);
    this.vmFlashSprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.T.flash, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
    this.vmFlashSprite.visible = false;
    this.vmState = { kick: 0, swayX: 0, swayY: 0, ads: 0, equip: 0 };
    this.flashlight = new THREE.SpotLight(0xfff2dd, 0, 26, Math.PI / 7, 0.4, 1.4);
    this.flashlight.position.set(0, 0, 0);
    this.camera.add(this.flashlight);
    this.flashlight.target.position.set(0, 0, -1); this.camera.add(this.flashlight.target);
    this.scene.add(this.camera);
  }
  setViewWeapon(agent) {
    while (this.vm.children.length) this.vm.remove(this.vm.children[0]);
    const wkey = agent.weapon.key;
    const wm = makeWeapon(wkey, WEAPONS, this.mats, { view: true });
    const sleeve = opMaterials(agent.op, agent.team, this.mats).camo;
    const arms = makeViewArms(this.mats, sleeve);
    const holder = new THREE.Group();
    holder.add(wm.group);
    if (WEAPONS[wkey].type === 'pistol') { arms.position.set(0, -0.03, 0.06); arms.scale.setScalar(0.9); }
    holder.add(arms);
    wm.group.add(this.vmFlashSprite);
    this.vmFlashSprite.position.copy(wm.muzzle.position).add(new THREE.Vector3(0, 0, -0.04));
    this.vm.add(holder);
    this.vmModel = wm; this.vmHolder = holder;
    this.vmState.equip = 1;
  }

  // ---------------- PARTIDA / RODADA ----------------
  newMatch(side, opId, difficulty, setup) {
    this.side = side;
    this.settings.difficulty = difficulty;
    this.score = { atk: 0, def: 0 };
    this.round = 0;
    if (this.agents) for (const a of this.agents) this.scene.remove(a.parts.root);
    this.agents = [];
    ATTACKERS.forEach((op, i) => this.agents.push(new Agent(this, op, 'atk', i)));
    DEFENDERS.forEach((op, i) => this.agents.push(new Agent(this, op, 'def', i)));
    for (const a of this.agents) {
      a.parts = makeSoldier(a.op, a.team, this.mats, WEAPONS);
      this.scene.add(a.parts.root);
    }
    this.playerHome = this.agents.find((a) => a.op.id === opId);
    for (const a of this.agents) { a.homeRemote = null; a.homeHuman = false; a.pname = null; a.hs = 0; }
    this.rescues = 0;
    if (setup) setup(this);
    this.startRound();
  }
  startRound() {
    this.round++;
    this.map.reset();
    this.fx.clearDecals();
    for (const list of [this.grenades, this.charges, this.traps, this.cameras, this.fires, this.smokes]) {
      for (const o of list) if (o.mesh) this.dyn.remove(o.mesh);
      list.length = 0;
    }
    while (this.dyn.children.length) this.dyn.remove(this.dyn.children[0]);
    this.intel.atk.clear(); this.intel.def.clear();
    this.killfeed = []; this.renderKillfeed();
    const def = DEFENDERS.length;
    // embaralha âncoras defensivas
    const pool = [2, 3, 4, 7, 8].sort(() => Math.random() - 0.5);
    const anchors = [Math.random() < 0.5 ? 0 : 6, Math.random() < 0.5 ? 1 : 5, pool[0], pool[1], pool[2]];
    void def;
    for (const a of this.agents) {
      const sp = a.team === 'atk' ? SPOTS.attackSpawn[a.slot] : SPOTS.defendSpawn[a.slot];
      a.isPlayer = a === this.playerHome;
      a.remote = a.homeRemote || null;
      a.human = a.isPlayer || !!a.homeHuman;
      a.reset(sp[0], sp[1], a.team === 'atk' ? 0 : Math.PI);
      a.anchor = SPOTS.anchors[anchors[a.slot]];
      a.stage = 0;
      a.entry = SPOTS.entries[[0, 1, 0, 2, 4][a.slot]];
      if (a.team === 'atk' && Math.random() < 0.35) a.entry = SPOTS.entries[[3, 5][Math.floor(Math.random() * 2)]];
      if (a.op.id === 'trovao') a.entry = SPOTS.entries[1];
      a.roamer = a.team === 'def' && (a.slot === 4 || a.slot === 2);
    }
    this.player = this.playerHome;
    this.player.parts.root.visible = false;
    this.setDefenderTasks();
    this.hostage = { x: SPOTS.hostage.x, z: SPOTS.hostage.z, state: 'kneel', follower: null, hp: 100, yaw: 0, walk: 0 };
    this.phase = 'prep'; this.phaseT = 25;
    this.timeScale = 1;
    this.roundOver = false;
    this.cmd.energy = 1; this.cmd.on = false; this.cmd.sel.clear();
    this.cmd.pan.set(this.player.x, 0, this.player.z);
    this.stamina = 1; this.adsT = 0;
    this.camShake = 0; this.flashT = 0; this.damageT = 0; this.deadCam = null;
    this.interactT = 0; this.progress = null;
    this.setViewWeapon(this.player);
    this.running = true;
    this.lastRecoil = 0; this.recoilAcc = 0;
    this.stats = this.stats || {};
    this.banner(`RODADA ${this.round}`, this.player.team === 'atk' ? 'Preparação: planeje a invasão com [T] — Modo Comando' : 'Preparação: fortifique o cativeiro. Os invasores chegam em 25 s', 4);
    this.sound.play('radio');
    this.updateTeamBar();
    if (this.net && this.net.role === 'host') this.net.onRoundStart();
  }
  setDefenderTasks() {
    const by = (id) => this.agents.find((a) => a.op.id === id);
    const m = by('muralha'), ar = by('arapuca'), se = by('sentinela');
    if (m && !m.isPlayer) m.tasks = [[15, 7, 14.5 + 1.5, 7.5], [15, 6, 16.5, 6.5], [15, 8, 16.5, 8.5], [21, 3, 21.5, 4.5], [24, 3, 24.5, 4.5], [18, 3, 18.5, 4.5]].map(([cx, cz, x, z]) => ({ kind: 'reinforce', cx, cz, x, z }));
    if (ar && !ar.isPlayer) ar.tasks = [[21.5, 13.8], [26.5, 8.5], [10.5, 14]].map(([x, z]) => ({ kind: 'trap', x, z }));
    if (se && !se.isPlayer) se.tasks = [{ kind: 'camera', x: 7, z: 14, cam: [6.06, 2.5, 14, -Math.PI / 2] }, { kind: 'camera', x: 21.5, z: 22.6, cam: [21.5, 2.6, 23.94, 0] }];
  }

  // ---------------- LOOP ----------------
  update(realDt) {
    if (!this.running) return;
    if (this.net && this.net.role === 'client') { this.net.clientUpdate(realDt); return; }
    const cmdSlow = this.cmd.on && this.phase === 'action' && !this.net;
    this.timeScale += ((cmdSlow ? 0.12 : 1) - this.timeScale) * Math.min(1, realDt * 8);
    const dt = Math.min(0.05, realDt) * this.timeScale;
    this.time += dt;
    this.dtReal = realDt;
    if (this.cmd.on && this.phase === 'action') {
      this.cmd.energy -= realDt / 9;
      if (this.cmd.energy <= 0) { this.cmd.energy = 0; this.toggleCommand(false); }
    } else if (!this.cmd.on) this.cmd.energy = Math.min(1, this.cmd.energy + realDt / 25);
    this.cmd.t += ((this.cmd.on ? 1 : 0) - this.cmd.t) * Math.min(1, realDt * 6);
    // fases
    if (!this.roundOver) {
      this.phaseT -= dt;
      if (this.phase === 'prep' && this.phaseT <= 0) {
        this.phase = 'action'; this.phaseT = 180;
        this.tellEach((v) => ['banner', 'AÇÃO', v.team === 'atk' ? 'Resgate o refém e leve-o até a zona de extração' : 'Defenda o refém. Não deixe sair do prédio', 2.5]);
        this.tellEach(() => ['uiSound', 'uiBig']);
      } else if (this.phase === 'action' && this.phaseT <= 0) this.endRound('def', 'Tempo esgotado');
    } else {
      this.endT -= realDt;
      if (this.endT <= 0) this.afterRound();
    }
    // jogador
    const p = this.player;
    if (p.alive) this.updatePlayer(p, dt);
    for (const a of this.agents) {
      if (!a.alive) { this.updateCorpse(a, dt); continue; }
      this.updateStatus(a, dt);
      if (a.remote) this.net.updateRemote(a, dt);
      else if (!a.isPlayer) this.updateBot(a, dt);
      this.updateModel(a, dt);
    }
    this.updateHostage(dt);
    this.updateGadgets(dt);
    this.updateIntel(dt);
    this.updateCamera(realDt, dt);
    this.fx.update(dt, this.camera);
    this.world.update(dt, this.time, this.camera.position);
    this.updateHUD(realDt);
    if (this.net) this.net.hostTick(realDt);
  }

  // ---------------- ROTEAMENTO DE INTERFACE (local / jogadores remotos) ----------------
  // Chama um método de interface para quem controla o agente `a` (jogador local ou convidado remoto).
  tell(a, fn, ...args) {
    if (!a) return;
    if (a.isPlayer) this[fn](...args);
    else if (a.remote && this.net) this.net.ui(a.remote, fn, args);
  }
  // Para cada pessoa na partida: fn(agenteDela) -> [método, ...args] | null
  tellEach(fn) {
    const r = fn(this.player);
    if (r) this[r[0]](...r.slice(1));
    if (!this.net) return;
    for (const a of this.agents) if (a.remote) { const q = fn(a); if (q) this.net.ui(a.remote, q[0], q.slice(1)); }
  }
  tellTeam(team, fn, ...args) { this.tellEach((v) => (v.team === team ? [fn, ...args] : null)); }
  radioTeam(team, a, msg) { this.tellEach((v) => (v.team === team && v !== a ? ['radio', a, msg] : null)); }

  updateStatus(a, dt) {
    if (a.bleed > 0) {
      a.hp -= a.bleed * dt;
      if (a.hp <= 0) { a.hp = 0; this.kill(a, a.lastHitBy, false, true); return; }
    }
    a.stun = Math.max(0, a.stun - dt);
    a.blind = Math.max(0, a.blind - dt);
    a.suppress = Math.max(0, a.suppress - dt * 0.8);
    a.reveal.atk = Math.max(0, a.reveal.atk - dt);
    a.reveal.def = Math.max(0, a.reveal.def - dt);
    a.fireCD -= dt; a.abilityCD -= dt; a.melee -= dt;
    a.crouchT += ((a.crouch ? 1 : 0) - a.crouchT) * Math.min(1, dt * 10);
    a.leanT += (a.lean - a.leanT) * Math.min(1, dt * 10);
    if (a.switchT > 0) a.switchT -= dt;
    if (a.reloadT > 0 && !a.remote) {
      a.reloadT -= dt;
      const wpn = a.weapon;
      if (wpn.w.perShell) {
        if (a.reloadT <= 0) {
          if (wpn.mag < wpn.w.mag && wpn.reserve > 0) {
            wpn.mag++; wpn.reserve--;
            this.sound.play('reload', a.isPlayer ? null : this.v3(a.x, 1.2, a.z), false, 0.35);
            if (wpn.mag < wpn.w.mag && wpn.reserve > 0 && !(a.isPlayer && this.mouse.left)) a.reloadT = wpn.w.reload;
          }
        }
      } else if (a.reloadT <= 0) {
        const need = wpn.w.mag - wpn.mag, take = Math.min(need, wpn.reserve);
        wpn.mag += take; wpn.reserve -= take;
      }
    }
    if (a.bandageT > 0) {
      a.bandageT -= dt;
      if (a.bandageT <= 0 && a.remote) this.net.ui(a.remote, 'toast', ['Torniquete aplicado']);
      if (a.bandageT <= 0) { a.bleed = 0; a.hp = Math.min(100, a.hp + 10); a.injury.leg *= 0.5; a.injury.arm *= 0.5; }
    }
    // passos
    if (a.speedNow > 1.8 && !a.crouch) {
      const ph = Math.floor(a.walkPhase / Math.PI);
      if (ph !== a.lastStep) {
        a.lastStep = ph;
        this.recSrc = a;
        const pos = this.v3(a.x, 0.1, a.z);
        const loud = a.sprinting ? 1 : 0.55;
        if (!a.isPlayer) {
          const occ = !this.map.los(this.camera.position.x, this.camera.position.y, this.camera.position.z, a.x, 1, a.z);
          const outside = !this.map.roof[Math.floor(a.z) * MW + Math.floor(a.x)];
          this.sound.play(outside ? 'stepWet' : 'step', pos, occ, loud * 0.9);
          if (a.team !== this.player.team && this.player.alive) this.soundCue(a.x, a.z, 'step', occ);
        } else this.sound.play(this.map.roof[Math.floor(a.z) * MW + Math.floor(a.x)] ? 'step' : 'stepWet', null, false, 0.18);
        this.noise(a.x, a.z, a.sprinting ? 10 : 5, a.team, 'step');
        this.recSrc = null;
      }
    }
  }

  // ---------------- JOGADOR ----------------
  updatePlayer(p, dt) {
    const k = this.keys;
    const inCmd = this.cmd.on;
    const locked = this.phase === 'prep' && p.team === 'atk';
    // olhar
    if (!inCmd) {
      const sens = 0.0022 * this.settings.sens * (1 - this.adsT * 0.45);
      const swayInj = p.injury.arm * 0.6;
      p.yaw -= this.mouse.dx * sens;
      p.pitch = clamp(p.pitch - this.mouse.dy * sens, -1.45, 1.45);
      this.vmState.swayX += this.mouse.dx * 0.00012; this.vmState.swayY += this.mouse.dy * 0.00012;
      // oscilação da respiração (maior com ferimentos no braço e cansaço)
      const br = (0.0006 + swayInj * 0.002 + (1 - this.stamina) * 0.0015) * (this.adsT > 0.5 && k.ShiftLeft ? 0.15 : 1);
      p.yaw += Math.sin(this.time * 1.3) * br * dt * 4; p.pitch += Math.cos(this.time * 1.7) * br * dt * 3;
    }
    this.mouse.dx = this.mouse.dy = 0;
    // movimento
    let ix = 0, iz = 0;
    if (!inCmd && !locked) { ix = (k.KeyD ? 1 : 0) - (k.KeyA ? 1 : 0); iz = (k.KeyW ? 1 : 0) - (k.KeyS ? 1 : 0); }
    const tm = this.touchMove;
    if (!inCmd && !locked && tm && Math.hypot(tm.x, tm.y) > 0.12) { ix = tm.x; iz = -tm.y; }
    const ads = this.mouse.right && !inCmd && p.reloadT <= 0 && !p.sprinting;
    this.adsT += ((ads ? 1 : 0) - this.adsT) * Math.min(1, dt * 12);
    p.crouch = !!k.KeyC && !inCmd;
    p.sprinting = !!k.ShiftLeft && iz > 0 && !p.crouch && this.adsT < 0.3 && this.stamina > 0.05 && p.reloadT <= 0 && p.injury.leg < 1;
    this.stamina = clamp(this.stamina + (p.sprinting ? -0.14 : 0.18) * dt, 0, 1);
    let sp = p.sprinting ? 5.3 : p.crouch ? 1.5 : k.AltLeft ? 1.4 : 3.0;
    sp *= p.speedMul * (1 - this.adsT * 0.4);
    const len = Math.max(1, Math.hypot(ix, iz));
    const fx = -Math.sin(p.yaw), fz = -Math.cos(p.yaw), rx = Math.cos(p.yaw), rz = -Math.sin(p.yaw);
    const tvx = (fx * iz + rx * ix) / len * sp, tvz = (fz * iz + rz * ix) / len * sp;
    const acc = Math.min(1, dt * 9);
    p.vx += (tvx - p.vx) * acc; p.vz += (tvz - p.vz) * acc;
    this.moveAgent(p, dt);
    // inclinar
    p.lean = inCmd ? 0 : (k.KeyE ? 1 : 0) - (k.KeyQ ? 1 : 0);
    if (p.lean) {
      const lx = p.x + rx * p.lean * 0.45, lz = p.z + rz * p.lean * 0.45;
      if (this.map.isBlockingAt(lx, lz)) p.lean *= 0.3;
    }
    if (inCmd) return;
    // armas
    const wpn = p.weapon;
    if (this.mouse.left && p.reloadT > 0 && wpn.w.perShell && wpn.mag > 0) p.reloadT = 0;
    const canFire = p.fireCD <= 0 && p.reloadT <= 0 && p.switchT <= 0 && !p.sprinting && p.bandageT <= 0 && !locked;
    if ((this.mouse.left || this.mouse.pressed) && canFire && (wpn.w.auto || this.mouse.pressed)) {
      if (wpn.mag > 0) this.fire(p);
      else if (this.mouse.pressed) { this.sound.play('empty', null, false, 0.6); this.reload(p); }
    }
    this.mouse.pressed = false;
    if (!this.mouse.left || p.fireCD < -0.12) {
      const rec = this.recoilAcc * Math.min(1, dt * 5);
      p.pitch -= rec * 0.55; this.recoilAcc -= rec;
    }
    p.spreadBloom = Math.max(0, p.spreadBloom - dt * 0.12);
    // interação (refém)
    const h = this.hostage;
    const near = h.state === 'kneel' && p.team === 'atk' && Math.hypot(h.x - p.x, h.z - p.z) < 1.7 && this.phase === 'action';
    this.canInteract = near ? 'Segure [X] para soltar e escoltar o refém' : (h.follower === p ? '[X] liberar refém aqui' : null);
    if (k.KeyX && near) {
      this.interactT += dt;
      this.progress = { t: this.interactT / 1.4, label: 'Soltando o refém…' };
      if (this.interactT >= 1.4) { if (this.net && this.net.role === 'client') this.net.act('pick'); else this.pickHostage(p); this.interactT = 0; this.progress = null; k.KeyX = false; }
    } else if (k.KeyX && h.follower === p && !this.xLatch) { if (this.net && this.net.role === 'client') this.net.act('drop'); else this.dropHostage(); this.xLatch = true; }
    else { if (!k.KeyX) { this.xLatch = false; } if (this.interactT > 0) { this.interactT = 0; this.progress = null; } }
    if (p.bandageT > 0) this.progress = { t: 1 - p.bandageT / 3, label: 'Aplicando torniquete…' };
    else if (this.progress && this.progress.label.startsWith('Aplicando')) this.progress = null;
  }
  // tecla pressionada (eventos discretos)
  onKey(code) {
    const p = this.player;
    if (!this.running) return;
    if (code === 'KeyT') { this.toggleCommand(!this.cmd.on); return; }
    if (this.cmd.on) { this.commandKey(code); return; }
    if (!p.alive) { if (code === 'Space') this.takeOver(); return; }
    const cl = this.net && this.net.role === 'client';
    if (code === 'KeyR') this.reload(p);
    if (code === 'Digit1') this.switchWeapon(p, 0);
    if (code === 'Digit2') this.switchWeapon(p, 1);
    if (code === 'KeyF') { if (cl) this.net.act('ability'); else this.useAbility(p); }
    if (code === 'KeyG') { if (cl) this.net.act('gadget'); else this.throwGadget(p); }
    if (code === 'KeyV') this.meleeAttack(p);
    if (code === 'KeyH' && p.bandages > 0 && p.bandageT <= 0 && (p.bleed > 0 || p.hp < 100)) { p.bandages--; p.bandageT = 3; this.sound.play('bandage'); if (cl) this.net.act('bandage'); }
    if (code === 'KeyL') { this.flashOn = !this.flashOn; this.sound.play('ui'); }
  }
  onWheel(d) {
    if (this.cmd.on) { this.cmd.zoom = clamp(this.cmd.zoom + d * 0.02, 12, 40); return; }
    if (this.player.alive) this.switchWeapon(this.player, this.player.wi ? 0 : 1);
  }
  switchWeapon(a, i) {
    if (a.wi === i || a.switchT > 0) return;
    if (a.carrying && i === 0) return;
    a.wi = i; a.switchT = 0.55; a.reloadT = 0;
    a.parts.setWeapon(a.weapon.key);
    if (a.isPlayer) { this.setViewWeapon(a); this.sound.play('bolt', null, false, 0.4); }
  }
  reload(a) {
    const w = a.weapon;
    if (a.reloadT > 0 || w.mag >= w.w.mag || w.reserve <= 0) return;
    a.reloadT = w.w.reload * (w.mag === 0 && !w.w.perShell ? 1.15 : 1) * (1 + a.injury.arm * 0.3);
    a.reloadTotal = a.reloadT;
    this.recSrc = a;
    this.sound.play('reload', a.isPlayer ? null : this.v3(a.x, 1.2, a.z), false, a.isPlayer ? 0.6 : 0.4);
    this.recSrc = null;
    if (!a.isPlayer && !(this.net && this.net.role === 'client')) this.noise(a.x, a.z, 6, a.team, 'reload');
  }

  // ---------------- TIRO / BALÍSTICA ----------------
  fire(a, aimErr = 0) {
    const wpn = a.weapon, w = wpn.w;
    wpn.mag--; a.shots++;
    a.fireCD = 60 / w.rpm;
    if (!a.isPlayer && !w.auto) a.fireCD = Math.max(a.fireCD, 0.22 + Math.random() * 0.25);
    const ads = a.isPlayer ? this.adsT : 0.85;
    const moving = Math.min(1, Math.hypot(a.vx, a.vz) / 3);
    let spread = THREE.MathUtils.lerp(w.spread, w.ads, ads) + moving * 0.02 * (1 - ads * 0.6) + a.spreadBloom + a.injury.arm * 0.008 + (a.crouch ? -0.002 : 0);
    spread = Math.max(0.0005, spread) + aimErr;
    a.spreadBloom = Math.min(0.03, a.spreadBloom + (w.auto ? 0.0018 : 0.004) * (1 - ads * 0.5));
    let origin;
    const d = a.dir();
    if (a.isPlayer) origin = this.camera.position.clone();
    else origin = this.v3(a.x, a.eyeY - 0.05, a.z);
    const muzzleW = new THREE.Vector3();
    if (a.isPlayer) {
      const right = new THREE.Vector3(Math.cos(a.yaw), 0, -Math.sin(a.yaw));
      muzzleW.copy(origin).addScaledVector(new THREE.Vector3(d.x, d.y, d.z), 0.7).addScaledVector(right, 0.1 * (1 - this.adsT)).add(new THREE.Vector3(0, -0.1 * (1 - this.adsT) - 0.03, 0));
    } else if (a.parts.muzzle) a.parts.muzzle.getWorldPosition(muzzleW);
    const pellets = w.pellets || 1;
    let hitAny = false, head = false;
    const dirs = [];
    for (let i = 0; i < pellets; i++) {
      const r = Math.sqrt(Math.random()) * spread, th = Math.random() * Math.PI * 2;
      const yaw = a.yaw + Math.cos(th) * r, pitch = a.pitch + Math.sin(th) * r;
      const cp = Math.cos(pitch);
      dirs.push({ x: -Math.sin(yaw) * cp, y: Math.sin(pitch), z: -Math.cos(yaw) * cp });
    }
    const client = this.net && this.net.role === 'client';
    if (client) this.net.act('fire', { o: [origin.x, origin.y, origin.z], d: dirs.map((q) => [q.x, q.y, q.z]) });
    else {
      this.recSrc = a;
      dirs.forEach((dir, i) => {
        const res = this.trace(a, origin, dir, w, i === 0 || Math.random() < 0.3, muzzleW);
        if (res.hit) { hitAny = true; if (res.head) head = true; }
      });
      if (hitAny) { this.tell(a, 'hitMarker', head); a.hits++; }
    }
    this.recSrc = a;
    // som e efeitos
    const occ = !a.isPlayer && !this.map.los(this.camera.position.x, this.camera.position.y, this.camera.position.z, a.x, a.eyeY, a.z);
    this.sound.shot(w.type, a.isPlayer ? null : this.v3(a.x, a.eyeY, a.z), occ, a.isPlayer);
    if (!client) this.noise(a.x, a.z, 38, a.team, 'shot');
    if (!a.isPlayer && a.team !== this.player.team) this.soundCue(a.x, a.z, 'shot', occ);
    if (a.isPlayer) {
      this.vmState.kick = 1;
      this.vmFlashSprite.visible = true; this.vmFlashSprite.material.rotation = Math.random() * 6.28;
      this.vmFlashSprite.scale.setScalar(w.type === 'shotgun' ? 0.28 : 0.18); this.vmFlashT = 0.04;
      this.vmFlash.intensity = 8;
      this.world.flash(muzzleW, 0xffb060, 14, 0.06, 7);
      const kick = w.recoil * (1 - this.adsT * 0.45) * (a.crouch ? 0.8 : 1) * (1 + a.injury.arm * 0.6);
      a.pitch += kick; this.recoilAcc += kick;
      a.yaw += (Math.random() - 0.45) * w.hrecoil * 2;
      this.camShake = Math.max(this.camShake, w.type === 'shotgun' || w.type === 'dmr' ? 0.5 : 0.18);
      const right = new THREE.Vector3(Math.cos(a.yaw), 0, -Math.sin(a.yaw));
      if (w.type !== 'shotgun' || w.curved) this.fx.shell(muzzleW.clone().addScaledVector(new THREE.Vector3(d.x, d.y, d.z), -0.4), right.multiplyScalar(2 + Math.random()).add(new THREE.Vector3(0, 2, 0)));
    } else {
      this.fx.muzzle(muzzleW, new THREE.Vector3(d.x, d.y, d.z), w.type === 'shotgun' ? 1.5 : 1);
    }
    if (w.type === 'shotgun' && !w.curved && wpn.mag > 0) setTimeout(() => this.sound.play('bolt', a.isPlayer ? null : this.v3(a.x, 1.2, a.z), false, 0.4), 260);
    this.recSrc = null;
    if (wpn.mag === 0 && !a.isPlayer) this.reload(a);
  }
  // Tiro de um convidado remoto (o anfitrião calcula a balística)
  fireRemote(a, o, ds) {
    if (!a.alive || !Array.isArray(ds)) return;
    const w = a.weapon.w;
    a.shots++;
    let origin = this.v3(+o[0] || 0, +o[1] || 0, +o[2] || 0);
    if (!(Math.hypot(origin.x - a.x, origin.z - a.z) < 1.5) || !(origin.y > 0 && origin.y < 2.2)) origin = this.v3(a.x, a.eyeY, a.z);
    const dirs = ds.slice(0, w.pellets || 1).map((q) => { const v = this.v3(+q[0] || 0, +q[1] || 0, +q[2] || 0); if (v.lengthSq() < 1e-6) v.set(0, 0, -1); return v.normalize(); });
    if (!dirs.length) return;
    const muzzleW = origin.clone().addScaledVector(dirs[0], 0.7);
    let hitAny = false, head = false;
    this.recSrc = a;
    dirs.forEach((dir, i) => { const r = this.trace(a, origin, dir, w, i === 0 || Math.random() < 0.3, muzzleW); if (r.hit) { hitAny = true; if (r.head) head = true; } });
    if (hitAny) { this.tell(a, 'hitMarker', head); a.hits++; }
    const occ = !this.map.los(this.camera.position.x, this.camera.position.y, this.camera.position.z, a.x, a.eyeY, a.z);
    this.sound.shot(w.type, this.v3(a.x, a.eyeY, a.z), occ, false);
    this.noise(a.x, a.z, 38, a.team, 'shot');
    if (a.team !== this.player.team) this.soundCue(a.x, a.z, 'shot', occ);
    this.fx.muzzle(muzzleW, dirs[0], w.type === 'shotgun' ? 1.5 : 1);
    this.recSrc = null;
  }
  uiSound(name) { this.sound.play(name); }
  countRescue(winner, reason) { if (winner === 'atk' && /extra/i.test(reason) && this.playerHome.team === 'atk') this.rescues = (this.rescues || 0) + 1; }
  flashed(blind) { this.flashT = Math.max(this.flashT, blind); this.sound.play('tinnitus', null, false, clamp(blind / 3, 0.2, 1)); this.sound.deafen(clamp(blind / 4, 0.3, 1), blind); }
  // Traço de projétil com penetração em paredes macias
  trace(shooter, origin, dir, w, showTracer, muzzleW) {
    let ox = origin.x, oy = origin.y, oz = origin.z;
    let dmgMul = 1, travelled = 0;
    const out = { hit: false, head: false };
    let endPoint = null;
    for (let seg = 0; seg < 3; seg++) {
      const maxT = 140 - travelled;
      const wh = this.map.ray(ox, oy, oz, dir.x, dir.y, dir.z, maxT);
      const wt = wh ? wh.t : maxT;
      // agentes
      let best = null;
      for (const b of this.agents) {
        if (b === shooter || !b.alive) continue;
        for (const s of b.hitSpheres()) {
          const t = raySphere(ox, oy, oz, dir, s[0], s[1], s[2], s[3]);
          if (t !== null && t < wt && (!best || t < best.t)) {
            let zone = s[4];
            if (zone === 'torso') {
              const hx = ox + dir.x * t - b.x, hz = oz + dir.z * t - b.z;
              if (Math.hypot(hx, hz) > 0.19 && Math.random() < 0.6) zone = 'arm';
            }
            best = { t, b, zone };
          }
        }
      }
      // refém
      const hs = this.hostageSpheres();
      for (const s of hs) {
        const t = raySphere(ox, oy, oz, dir, s[0], s[1], s[2], s[3]);
        if (t !== null && t < wt && (!best || t < best.t)) best = { t, hostage: true, zone: s[4] };
      }
      // câmeras e minas
      for (const c of this.cameras) {
        const t = raySphere(ox, oy, oz, dir, c.x, c.y, c.z, 0.14);
        if (t !== null && t < wt && (!best || t < best.t)) best = { t, camera: c };
      }
      this.whizCheck(shooter, ox, oy, oz, dir, best ? best.t : wt);
      const falloff = travelled + (best ? best.t : wt) > w.range ? (w.type === 'shotgun' ? 0.45 : 0.82) : 1;
      if (best) {
        const hp = this.v3(ox + dir.x * best.t, oy + dir.y * best.t, oz + dir.z * best.t);
        endPoint = hp;
        if (best.camera) { this.destroyCamera(best.camera); out.hit = true; break; }
        if (best.hostage) {
          this.fx.blood(hp, dir);
          this.hostage.hp -= w.dmg * dmgMul * (best.zone === 'head' ? 4 : 1);
          if (this.hostage.hp <= 0 && this.hostage.state !== 'dead') this.killHostage(shooter);
          break;
        }
        const b = best.b;
        b.hits = (b.hits || 0);
        this.fx.blood(hp, dir);
        if (best.zone === 'head') this.sound.play('headshot', hp, false, 0.4);
        else this.sound.play('hit', hp, false, 0.6);
        b.damage(w.dmg * dmgMul * falloff, best.zone, shooter, -dir.x, -dir.z);
        b.suppress = Math.min(1, b.suppress + 0.4);
        out.hit = true; out.head = best.zone === 'head';
        // decalque de sangue na parede atrás
        const bh = this.map.ray(hp.x, hp.y, hp.z, dir.x, dir.y, dir.z, 2.5);
        if (bh) this.fx.decal(bh, { x: bh.nx, y: bh.ny, z: bh.nz }, 'blood', 0.5);
        break;
      }
      if (!wh) { endPoint = this.v3(ox + dir.x * maxT, oy + dir.y * maxT, oz + dir.z * maxT); break; }
      const hp = this.v3(wh.x, wh.y, wh.z), n = { x: wh.nx, y: wh.ny, z: wh.nz };
      endPoint = hp;
      const t = wh.type;
      const kind = t === C.BARRICADE || t === C.WINDOW ? 'wood' : t === C.REINF || t === C.PROP ? 'metal' : 'wall';
      this.fx.decal(hp, n, 'hole', t === C.REINF ? 0.06 : 0.09);
      this.fx.impact(hp, n, kind);
      const occ = !this.map.los(this.camera.position.x, this.camera.position.y, this.camera.position.z, hp.x + n.x * 0.1, hp.y + n.y * 0.1, hp.z + n.z * 0.1);
      this.sound.play(kind === 'wood' ? 'impactWood' : 'impactWall', hp, occ, 0.5);
      if (kind === 'metal' && Math.random() < 0.3) this.sound.play('ricochet', hp, occ, 0.4);
      if (t === C.BARRICADE || t === C.WINDOW) this.damageCell(wh.cx, wh.cz, w.dmg * dmgMul, false, dir);
      // penetração: paredes macias e barricadas
      const pen = (t === C.SOFT || t === C.BARRICADE || t === C.WINDOW) && wh.kind === 'wall' && seg < 2;
      if (!pen) break;
      dmgMul *= w.type === 'dmr' ? 0.7 : w.type === 'rifle' ? 0.55 : 0.35;
      travelled += wh.t;
      // atravessa a célula
      let k = 0.02;
      while (k < 1.6) { const px = wh.x + dir.x * k, pz = wh.z + dir.z * k; if (Math.floor(px) !== wh.cx || Math.floor(pz) !== wh.cz) break; k += 0.02; }
      ox = wh.x + dir.x * (k + 0.01); oy = wh.y + dir.y * (k + 0.01); oz = wh.z + dir.z * (k + 0.01);
      const exitN = { x: -dir.x, y: 0, z: -dir.z };
      this.fx.decal(this.v3(ox - dir.x * 0.012, oy, oz - dir.z * 0.012), { x: Math.abs(n.x) > 0 ? -n.x : 0, y: 0, z: Math.abs(n.z) > 0 ? -n.z : 0 }, 'hole', 0.12);
      void exitN;
    }
    if (showTracer && endPoint && muzzleW && (shooter.isPlayer ? Math.random() < 0.35 : true)) this.fx.tracer(muzzleW, endPoint);
    return out;
  }
  whizCheck(shooter, ox, oy, oz, dir, tMax) {
    const p = this.player;
    if (!p.alive || shooter === p) return;
    const cx = this.camera.position.x - ox, cy = this.camera.position.y - oy, cz = this.camera.position.z - oz;
    const t = cx * dir.x + cy * dir.y + cz * dir.z;
    if (t < 0 || t > tMax) return;
    const dx = ox + dir.x * t - this.camera.position.x, dy = oy + dir.y * t - this.camera.position.y, dz = oz + dir.z * t - this.camera.position.z;
    const d = Math.hypot(dx, dy, dz);
    if (d < 1.6) {
      this.sound.play('whiz', this.v3(ox + dir.x * t, oy + dir.y * t, oz + dir.z * t), false, 0.8);
      p.suppress = Math.min(1, p.suppress + 0.25);
    }
  }
  hostageSpheres() {
    const h = this.hostage;
    if (h.state === 'dead' || h.state === 'extracted') return [];
    if (h.state === 'kneel') return [[h.x, 1.05, h.z, 0.14, 'head'], [h.x, 0.7, h.z, 0.25, 'torso']];
    return [[h.x, 1.62, h.z, 0.14, 'head'], [h.x, 1.25, h.z, 0.25, 'torso'], [h.x, 0.6, h.z, 0.2, 'torso']];
  }
  meleeAttack(a) {
    if (a.melee > 0) return;
    a.melee = 0.7;
    this.recSrc = a;
    this.sound.play('melee', a.isPlayer ? null : this.v3(a.x, 1.2, a.z), false, 0.7);
    this.recSrc = null;
    if (a.isPlayer) this.vmState.kick = 1.6;
    if (this.net && this.net.role === 'client' && a.isPlayer) { this.net.act('melee'); return; }
    const d = a.dir();
    for (const b of this.agents) {
      if (b === a || !b.alive) continue;
      const dx = b.x - a.x, dz = b.z - a.z, dist = Math.hypot(dx, dz);
      if (dist < 1.4 && (dx * d.x + dz * d.z) / dist > 0.6) { b.damage(55, 'torso', a, -d.x, -d.z); this.tell(a, 'hitMarker', false); return; }
    }
    const wh = this.map.ray(a.x, a.eyeY - 0.4, a.z, d.x, 0, d.z, 1.5);
    if (wh && (wh.type === C.BARRICADE || wh.type === C.WINDOW)) this.damageCell(wh.cx, wh.cz, 95, false, d);
  }

  // ---------------- DESTRUIÇÃO ----------------
  damageCell(cx, cz, amount, explosive, dir) {
    const m = this.map, i = m.idx(cx, cz), t = m.type[i];
    if (t === C.BARRICADE || t === C.WINDOW) {
      m.hp[i] -= amount;
      const mesh = m.meshes.get(i);
      if (mesh && mesh.planks) mesh.planks.children.forEach((p, k) => { if (Math.random() < 0.3 && m.hp[i] < 140 - k * 30) p.visible = false; });
      if (m.hp[i] <= 0) this.breakCell(cx, cz, dir);
    } else if ((t === C.SOFT && explosive) || (t === C.REINF && explosive === 'breach')) this.destroyWall(cx, cz);
  }
  breakCell(cx, cz) {
    const m = this.map, i = m.idx(cx, cz), t = m.type[i];
    const mesh = m.meshes.get(i);
    if (mesh && mesh.planks) mesh.planks.visible = false;
    const pos = this.v3(cx + 0.5, 1.2, cz + 0.5);
    if (t === C.WINDOW) { m.set(cx, cz, C.WINOPEN); this.sound.play('glass', pos, false, 0.9); for (let k = 0; k < 10; k++) this.fx.chunk(pos, { x: 0, y: 0.3, z: 0 }, 0.05, 2, this.wmats.glass); }
    else { m.set(cx, cz, C.FLOOR); this.sound.play('wood', pos, false, 1); }
    for (let k = 0; k < 8; k++) this.fx.chunk(pos, { x: 0, y: 0.5, z: 0 }, 0.12, 2.5, this.wmats.plank);
    this.noise(cx, cz, 12, 'none', 'break');
  }
  destroyWall(cx, cz) {
    const m = this.map, i = m.idx(cx, cz);
    const mesh = m.meshes.get(i);
    if (mesh && mesh.isMesh) mesh.visible = false;
    if (m.reinfMesh && m.reinfMesh.get(i)) m.reinfMesh.get(i).visible = false;
    m.set(cx, cz, C.RUBBLE);
    const pos = this.v3(cx + 0.5, 1.4, cz + 0.5);
    for (let k = 0; k < 14; k++) this.fx.chunk(pos.clone().add(this.v3((Math.random() - 0.5) * 0.8, (Math.random() - 0.5) * 2, (Math.random() - 0.5) * 0.8)), { x: (Math.random() - 0.5), y: 0.4, z: (Math.random() - 0.5) }, 0.08 + Math.random() * 0.15, 4, this.wmats.drywall);
    for (let k = 0; k < 4; k++) {
      const r = new THREE.Mesh(new THREE.BoxGeometry(0.2 + Math.random() * 0.3, 0.1 + Math.random() * 0.15, 0.2 + Math.random() * 0.3), this.wmats.concrete);
      r.position.set(cx + 0.2 + Math.random() * 0.6, 0.07, cz + 0.2 + Math.random() * 0.6); r.rotation.y = Math.random() * 3; r.castShadow = true;
      this.dyn.add(r);
    }
    for (let k = 0; k < 10; k++) this.fx.smoke.spawn(pos.x, 0.5 + Math.random() * 2, pos.z, (Math.random() - 0.5) * 2, 0.3, (Math.random() - 0.5) * 2, 3 + Math.random() * 2, 0.9, 0.9, 0.6, 0.58, 0.55, 0.6, -0.02, 0.8);
  }

  // ---------------- HABILIDADES ----------------
  useAbility(a, target) {
    const key = a.op.ability.key;
    if (a.abilityCD > 0) return false;
    if (key === 'breach' && a.pendingCharge) { this.detonateCharge(a.pendingCharge); a.pendingCharge = null; return true; }
    if (a.charges <= 0) { this.tell(a, 'toast', 'Sem cargas de habilidade'); return false; }
    if (this.phase === 'prep' && a.team === 'atk') { this.tell(a, 'toast', 'Aguarde a fase de ação'); return false; }
    const d = a.dir();
    const eye = this.v3(a.x, a.eyeY, a.z);
    const ok = (() => {
      switch (key) {
        case 'pulse': {
          this.sound.play('pulse', a.isPlayer ? null : eye, false, 0.9);
          this.fx.ring(eye, 0x2fd3ff, 15);
          let n = 0;
          for (const b of this.agents) if (b.alive && b.team === 'def' && Math.hypot(b.x - a.x, b.z - a.z) < 15) { b.reveal.atk = 5; this.setIntel('atk', b); n++; }
          this.tellTeam(a.team, 'toast', `Pulso sísmico: ${n} defensor(es) detectado(s)`);
          a.abilityCD = 6;
          return true;
        }
        case 'heartbeat': {
          this.sound.play('heartbeat', a.isPlayer ? null : eye, false, 1);
          this.fx.ring(eye, 0xa36bff, 20);
          let n = 0;
          for (const b of this.agents) if (b.alive && b.team === 'atk' && Math.hypot(b.x - a.x, b.z - a.z) < 20 && !(this.jammedUntil > this.time)) { b.reveal.def = 4; this.setIntel('def', b); n++; }
          this.tellTeam(a.team, 'toast', this.jammedUntil > this.time ? 'Sensor bloqueado por EMP!' : `Batimentos: ${n} invasor(es) a menos de 20 m`);
          a.abilityCD = 12;
          return true;
        }
        case 'breach': case 'reinforce': case 'camera': {
          const wh = this.map.ray(eye.x, eye.y, eye.z, d.x, d.y, d.z, key === 'camera' ? 3 : 2.3);
          if (!wh || wh.kind !== 'wall') { this.tell(a, 'toast', 'Mire numa parede próxima'); return false; }
          if (key === 'reinforce') {
            if (wh.type !== C.SOFT) { this.tell(a, 'toast', 'Só paredes macias podem ser reforçadas'); return false; }
            this.reinforceCell(wh.cx, wh.cz); a.abilityCD = 1.2; return true;
          }
          if (key === 'breach') {
            if (![C.SOFT, C.REINF, C.BARRICADE, C.WINDOW].includes(wh.type)) { this.tell(a, 'toast', 'A carga só funciona em paredes macias, reforçadas ou barricadas'); return false; }
            a.pendingCharge = this.placeCharge(a, wh);
            this.tell(a, 'toast', 'Carga fixada — afaste-se e pressione [F] para detonar');
            a.abilityCD = 0.6;
            return true;
          }
          if (key === 'camera') {
            if (wh.ny !== 0) { this.tell(a, 'toast', 'Fixe a câmera numa parede'); return false; }
            this.placeCamera(a, wh.x + wh.nx * 0.06, clamp(wh.y, 1.8, 2.7), wh.z + wh.nz * 0.06, yawTo(wh.nx, wh.nz) + Math.PI);
            return true;
          }
          return false;
        }
        case 'trap': {
          const x = a.x + d.x * 0.7, z = a.z + d.z * 0.7;
          if (!this.map.isWalk(Math.floor(x), Math.floor(z))) return false;
          this.placeTrap(a, x, z);
          return true;
        }
        case 'stim': {
          let tgt = a;
          for (const b of this.agents) {
            if (b === a || !b.alive || b.team !== a.team) continue;
            const dx = b.x - a.x, dz = b.z - a.z, dist = Math.hypot(dx, dz);
            if (target ? b === target && dist < 3.5 : dist < 3 && (dx * d.x + dz * d.z) / dist > 0.7) { tgt = b; break; }
          }
          if (tgt.hp >= 100 && tgt.bleed <= 0) { this.tell(a, 'toast', 'Ninguém ferido à frente'); return false; }
          tgt.heal(45);
          this.sound.play('bandage', this.v3(tgt.x, 1.2, tgt.z), false, 1);
          this.fx.sparkle(this.v3(tgt.x, 1.3, tgt.z), [0.4, 1, 0.5]);
          this.tell(a, 'toast', tgt === a ? 'Estimulante aplicado em si' : `Estimulante aplicado em ${tgt.op.name}`); if (tgt !== a) this.tell(tgt, 'toast', `${a.op.name} aplicou um estimulante em você`);
          a.abilityCD = 1;
          return true;
        }
        default:
          if (ABILITY_THROW[key]) { this.throwGrenade(a, ABILITY_THROW[key], target); a.abilityCD = 1; return true; }
      }
      return false;
    })();
    if (ok) { a.charges--; this.tell(a, 'flashHud', 'ability'); }
    return ok;
  }
  throwGadget(a, target) {
    if (a.gadgets <= 0) { this.tell(a, 'toast', 'Sem granadas'); return; }
    if (this.phase === 'prep' && a.team === 'atk') return;
    a.gadgets--;
    this.throwGrenade(a, a.op.gadget, target);
  }
  throwGrenade(a, type, target) {
    const d = a.dir();
    const p = this.v3(a.x + d.x * 0.4, a.eyeY - 0.1, a.z + d.z * 0.4);
    let v;
    if (target) {
      const dx = target.x - p.x, dz = target.z - p.z, dist = Math.hypot(dx, dz);
      const T = clamp(dist / 11, 0.35, 1.2);
      v = this.v3(dx / T, (0.3 - p.y + 0.5 * 9.8 * T * T) / T, dz / T);
    } else v = this.v3(d.x * 13, d.y * 13 + 2.5, d.z * 13);
    const mesh = this.meshGrenade(type);
    this.dyn.add(mesh);
    this.grenades.push({ id: ++this.gid, type, p, v, fuse: { frag: 2.6, flash: 1.6, smoke: 1.4, emp: 1.5, fire: 1.4 }[type], owner: a, mesh });
    this.sound.play('pin', a.isPlayer ? null : p, false, 0.6);
    this.radioTeam(a.team, a, { frag: 'Granada!', flash: 'Flash na sala!', smoke: 'Lançando fumaça!', emp: 'EMP lançado!', fire: 'Incendiária!' }[type]);
  }
  meshGrenade(type) {
    const colors = { frag: 0x3a4a2a, flash: 0x30343a, smoke: 0x8a8d90, emp: 0x2050ff, fire: 0xaa3010 };
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.11, 10), new THREE.MeshStandardMaterial({ color: colors[type] || 0x333333, metalness: 0.6, roughness: 0.4 }));
    mesh.castShadow = true;
    return mesh;
  }
  meshCharge() {
    const mesh = new THREE.Group();
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.7, 0.06), new THREE.MeshStandardMaterial({ color: 0x3b3f2a, roughness: 0.8 }));
    const led = new THREE.Mesh(new THREE.SphereGeometry(0.02, 8, 6), new THREE.MeshBasicMaterial({ color: 0xff2010 }));
    led.position.set(0.15, 0.25, 0.04);
    const cord = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.02, 0.07), new THREE.MeshStandardMaterial({ color: 0xffd23f }));
    cord.position.y = -0.2;
    mesh.add(body, led, cord);
    mesh.userData.led = led;
    return mesh;
  }
  meshTrap() {
    const mesh = new THREE.Group();
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, 0.04, 16), new THREE.MeshStandardMaterial({ color: 0x1d1f1a, roughness: 0.8 }));
    disc.position.y = 0.02;
    const led = new THREE.Mesh(new THREE.SphereGeometry(0.012, 6, 4), new THREE.MeshBasicMaterial({ color: 0xff2020 }));
    led.position.y = 0.05;
    mesh.add(disc, led);
    mesh.userData.led = led;
    return mesh;
  }
  meshCamera() {
    const mesh = new THREE.Group();
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.09, 14, 10), new THREE.MeshStandardMaterial({ color: 0x202224, metalness: 0.7, roughness: 0.3 }));
    const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.06, 12), new THREE.MeshStandardMaterial({ color: 0x050505, metalness: 1, roughness: 0.05 }));
    lens.rotation.x = Math.PI / 2; lens.position.z = -0.08;
    const led = new THREE.Mesh(new THREE.SphereGeometry(0.012, 6, 4), new THREE.MeshBasicMaterial({ color: 0x45ffd2 }));
    led.position.set(0.05, 0.06, -0.05);
    mesh.add(b, lens, led);
    mesh.userData.led = led;
    return mesh;
  }
  placeCharge(a, wh) {
    const mesh = this.meshCharge(), led = mesh.userData.led;
    mesh.position.set(wh.x + wh.nx * 0.035, clamp(wh.y, 0.9, 1.6), wh.z + wh.nz * 0.035);
    mesh.rotation.y = Math.atan2(wh.nx, wh.nz);
    this.dyn.add(mesh);
    this.sound.play('plant', a.isPlayer ? null : mesh.position, false, 0.8);
    const c = { id: ++this.gid, cx: wh.cx, cz: wh.cz, nx: wh.nx, nz: wh.nz, mesh, led, owner: a, t: 0 };
    this.charges.push(c);
    return c;
  }
  detonateCharge(c) {
    const i = this.charges.indexOf(c);
    if (i < 0) return;
    this.charges.splice(i, 1);
    this.dyn.remove(c.mesh);
    const p = c.mesh.position.clone();
    this.explode(p, 'breach', c.owner, 3.4, 110);
    // abre 3 células ao longo da parede
    const along = c.nx !== 0 ? [0, 1] : [1, 0];
    for (const k of [0, -1, 1]) {
      const x = c.cx + along[0] * k, z = c.cz + along[1] * k;
      const t = this.map.get(x, z);
      if (t === C.SOFT || t === C.REINF) this.destroyWall(x, z);
      else if (t === C.BARRICADE || t === C.WINDOW) this.breakCell(x, z);
    }
  }
  reinforceCell(cx, cz) {
    const m = this.map, i = m.idx(cx, cz);
    if (m.type[i] !== C.SOFT) return;
    m.set(cx, cz, C.REINF);
    const mesh = m.meshes.get(i);
    if (mesh && mesh.isMesh) mesh.material = [this.wmats.reinforced, this.wmats.reinforced];
    const pos = this.v3(cx + 0.5, 1.5, cz + 0.5);
    this.sound.play('reinforce', pos, false, 0.9);
    this.fx.sparkle(pos, [1, 0.8, 0.4]);
  }
  placeTrap(a, x, z) {
    const mesh = this.meshTrap(), led = mesh.userData.led;
    mesh.position.set(x, 0, z);
    this.dyn.add(mesh);
    this.traps.push({ id: ++this.gid, x, z, mesh, led, owner: a, armT: 1 });
    this.sound.play('plant', a.isPlayer ? null : this.v3(x, 0.2, z), false, 0.6);
  }
  placeCamera(a, x, y, z, yaw) {
    const mesh = this.meshCamera(), led = mesh.userData.led;
    mesh.position.set(x, y, z); mesh.rotation.y = yaw;
    this.dyn.add(mesh);
    this.cameras.push({ id: ++this.gid, x, y, z, yaw, mesh, led, owner: a, scanT: 0 });
    this.sound.play('plant', a.isPlayer ? null : mesh.position, false, 0.6);
  }
  destroyCamera(c) {
    const i = this.cameras.indexOf(c);
    if (i < 0) return;
    this.cameras.splice(i, 1);
    this.dyn.remove(c.mesh);
    this.fx.impact(this.v3(c.x, c.y, c.z), { x: 0, y: 1, z: 0 }, 'metal');
    this.sound.play('zap', this.v3(c.x, c.y, c.z), false, 0.6);
    this.tellTeam('def', 'toast', 'Uma câmera foi destruída');
  }
  explode(p, type, owner, radius, maxDmg) {
    this.fx.explosion(p, type === 'breach' ? 1.3 : 1);
    const occ = !this.map.los(this.camera.position.x, this.camera.position.y, this.camera.position.z, p.x, p.y + 0.3, p.z);
    this.sound.play('explosion', p, occ, 1.2);
    this.noise(p.x, p.z, 50, owner ? owner.team : 'none', 'explosion');
    const cd = this.camera.position.distanceTo(p);
    this.camShake = Math.max(this.camShake, clamp(1.6 - cd / 12, 0, 1.4));
    if (cd < 8) this.sound.deafen(1 - cd / 8, 2.5);
    this.fx.decal(this.v3(p.x, 0.01, p.z), { x: 0, y: 1, z: 0 }, 'scorch', radius * 0.7);
    for (const b of this.agents) {
      if (!b.alive) continue;
      const d = Math.hypot(b.x - p.x, 1 - p.y, b.z - p.z);
      if (d > radius) continue;
      const blocked = type !== 'breach' && !this.map.los(p.x, p.y + 0.3, p.z, b.x, b.eyeY - 0.4, b.z);
      if (blocked) continue;
      const dmg = maxDmg * Math.pow(1 - d / radius, 1.1);
      b.damage(dmg, 'torso', owner, (b.x - p.x) / d, (b.z - p.z) / d);
      b.stun = Math.max(b.stun, 1.5);
    }
    const h = this.hostage;
    if (h.state !== 'dead' && h.state !== 'extracted') {
      const d = Math.hypot(h.x - p.x, h.z - p.z);
      if (d < radius && (type === 'breach' || this.map.los(p.x, p.y + 0.3, p.z, h.x, 0.8, h.z))) {
        h.hp -= maxDmg * Math.pow(1 - d / radius, 1.1);
        if (h.hp <= 0) this.killHostage(owner);
      }
    }
    // barricadas próximas
    for (let z = Math.floor(p.z - 2); z <= Math.floor(p.z + 2); z++) for (let x = Math.floor(p.x - 2); x <= Math.floor(p.x + 2); x++) {
      if (Math.hypot(x + 0.5 - p.x, z + 0.5 - p.z) < 1.8) this.damageCell(x, z, 300, type === 'breach' ? 'breach' : false);
    }
  }

  updateGadgets(dt) {
    // granadas
    for (let i = this.grenades.length - 1; i >= 0; i--) {
      const g = this.grenades[i];
      g.fuse -= dt;
      g.v.y -= 9.8 * dt;
      const ox = g.p.x, oz = g.p.z;
      const nx = g.p.x + g.v.x * dt, ny = g.p.y + g.v.y * dt, nz = g.p.z + g.v.z * dt;
      const blockAt = (x, y, z) => { const t = this.map.get(Math.floor(x), Math.floor(z)); const h = this.map.h[this.map.idx(Math.floor(x), Math.floor(z))] || (t === C.BOUND ? 5 : 0); return y < h; };
      let bounced = false;
      if (blockAt(nx, ny, oz)) { g.v.x *= -0.35; bounced = true; } else g.p.x = nx;
      if (blockAt(g.p.x, ny, nz)) { g.v.z *= -0.35; bounced = true; } else g.p.z = nz;
      g.p.y = ny;
      if (g.p.y < 0.05) { g.p.y = 0.05; if (g.v.y < -1) bounced = true; g.v.y *= -0.3; g.v.x *= 0.6; g.v.z *= 0.6; }
      const roofed = this.map.roof[Math.floor(g.p.z) * MW + Math.floor(g.p.x)];
      if (roofed && g.p.y > WALL_H - 0.1) { g.p.y = WALL_H - 0.1; g.v.y = -Math.abs(g.v.y) * 0.3; bounced = true; }
      if (bounced && Math.hypot(g.v.x, g.v.y, g.v.z) > 1.5) this.sound.play('bounce', g.p, false, 0.5);
      void ox;
      g.mesh.position.copy(g.p);
      g.mesh.rotation.x += dt * 8; g.mesh.rotation.z += dt * 5;
      if (g.fuse <= 0) {
        this.grenades.splice(i, 1);
        this.dyn.remove(g.mesh);
        this.detonateGrenade(g);
      }
    }
    // cargas (LED piscando)
    for (const c of this.charges) { c.t += dt; c.led.visible = Math.sin(c.t * 12) > 0; }
    // minas
    for (let i = this.traps.length - 1; i >= 0; i--) {
      const t = this.traps[i];
      t.armT -= dt;
      t.led.visible = Math.sin(this.time * 4 + i) > 0.6;
      if (t.armT > 0 || this.phase !== 'action') continue;
      for (const b of this.agents) {
        if (!b.alive || b.team === t.owner.team) continue;
        if (Math.hypot(b.x - t.x, b.z - t.z) < 0.85) {
          this.traps.splice(i, 1); this.dyn.remove(t.mesh);
          this.sound.play('zap', this.v3(t.x, 0.3, t.z), false, 1);
          this.fx.sparkle(this.v3(t.x, 0.3, t.z), [0.5, 0.7, 1]);
          b.damage(35, 'leg', t.owner, 0, 0);
          b.stun = 3.5; b.reveal.def = 6; this.setIntel('def', b);
          this.tell(b, 'toast', 'Você pisou numa mina de choque!');
          this.tellTeam(t.owner.team, 'toast', `Mina acionada: ${b.op.name} atordoado`);
          break;
        }
      }
    }
    // câmeras
    for (const c of this.cameras) {
      c.scanT -= dt;
      if (c.scanT > 0) continue;
      c.scanT = 0.3;
      const fx = -Math.sin(c.yaw), fz = -Math.cos(c.yaw);
      for (const b of this.agents) {
        if (!b.alive || b.team !== 'atk') continue;
        const dx = b.x - c.x, dz = b.z - c.z, d = Math.hypot(dx, dz);
        if (d > 16 || (dx * fx + dz * fz) / d < 0.5) continue;
        if (this.map.los(c.x, c.y, c.z, b.x, b.eyeY - 0.2, b.z) && !this.smokeBlocks(c.x, c.y, c.z, b.x, b.eyeY, b.z)) { b.reveal.def = Math.max(b.reveal.def, 1); this.setIntel('def', b); }
      }
    }
    // fumaça
    for (let i = this.smokes.length - 1; i >= 0; i--) {
      const s = this.smokes[i];
      s.t -= dt; s.age += dt;
      if (s.t > 2 && Math.random() < dt * 30) this.fx.smokeCloud(s);
      if (s.t <= 0) this.smokes.splice(i, 1);
    }
    // fogo
    let fireNear = 0;
    for (let i = this.fires.length - 1; i >= 0; i--) {
      const f = this.fires[i];
      f.t -= dt;
      this.fx.fireArea(f, f.r);
      fireNear = Math.max(fireNear, f.t > 0 ? 1 : 0);
      this.world.fireLight.position.set(f.x, 0.8, f.z);
      for (const b of this.agents) {
        if (!b.alive) continue;
        if (Math.hypot(b.x - f.x, b.z - f.z) < f.r) { b.hp -= 14 * dt; b.lastHitBy = f.owner; if (b.hp <= 0) { b.hp = 0; this.kill(b, f.owner, false); } if (b.isPlayer) this.damageT = Math.min(1, this.damageT + dt * 2); }
      }
      if (f.t <= 0) this.fires.splice(i, 1);
    }
    this.world.fireLight.intensity = fireNear ? 25 + Math.random() * 15 : 0;
  }
  detonateGrenade(g) {
    const p = g.p;
    switch (g.type) {
      case 'frag': this.explode(p, 'frag', g.owner, 6, 150); break;
      case 'flash': {
        this.sound.play('flashbang', p, false, 1.2);
        this.fx.explosion(p, 0.15);
        this.world.flash(p, 0xffffff, 600, 0.25, 18);
        for (const b of this.agents) {
          if (!b.alive) continue;
          const d = Math.hypot(b.x - p.x, b.z - p.z);
          if (d > 14 || !this.map.los(p.x, p.y + 0.2, p.z, b.x, b.eyeY, b.z)) continue;
          const dir = b.dir(); const dx = (p.x - b.x) / (d || 1), dz = (p.z - b.z) / (d || 1);
          const facing = 0.35 + 0.65 * clamp((dx * dir.x + dz * dir.z + 0.2), 0, 1);
          const blind = 5.5 * (1 - d / 14) * facing;
          b.blind = Math.max(b.blind, blind);
          this.tell(b, 'flashed', blind);
        }
        break;
      }
      case 'smoke': this.smokes.push({ x: p.x, z: p.z, r: 3.4, t: 15, age: 0 }); this.sound.play('smoke', p, false, 0.8); break;
      case 'fire': this.fires.push({ x: p.x, z: p.z, r: 2.6, t: 10, owner: g.owner }); this.sound.play('fire', p, false, 1); break;
      case 'emp': {
        this.sound.play('emp', p, false, 1);
        this.fx.ring(p, 0x4080ff, 8);
        let n = 0;
        for (const c of [...this.cameras]) if (Math.hypot(c.x - p.x, c.z - p.z) < 8) { this.destroyCamera(c); n++; }
        for (let i = this.traps.length - 1; i >= 0; i--) { const t = this.traps[i]; if (Math.hypot(t.x - p.x, t.z - p.z) < 8) { this.dyn.remove(t.mesh); this.traps.splice(i, 1); this.fx.sparkle(this.v3(t.x, 0.2, t.z), [0.4, 0.6, 1]); n++; } }
        this.jammedUntil = this.time + 12;
        this.tellTeam(g.owner.team, 'toast', `EMP: ${n} dispositivo(s) inimigo(s) destruído(s)`);
        break;
      }
    }
  }
  smokeBlocks(ax, ay, az, bx, by, bz) {
    for (const s of this.smokes) {
      if (s.age < 0.8 || s.t < 1) continue;
      const r = s.r * Math.min(1, s.age / 2.5);
      const dx = bx - ax, dy = by - ay, dz = bz - az;
      const L2 = dx * dx + dy * dy + dz * dz;
      let t = ((s.x - ax) * dx + (1.2 - ay) * dy + (s.z - az) * dz) / L2;
      t = clamp(t, 0, 1);
      const px = ax + dx * t - s.x, py = ay + dy * t - 1.2, pz = az + dz * t - s.z;
      if (px * px + py * py * 0.5 + pz * pz < r * r * 0.7) return true;
    }
    return false;
  }

  // ---------------- MOVIMENTO / MODELOS ----------------
  moveAgent(a, dt) {
    let nx = a.x + a.vx * dt, nz = a.z + a.vz * dt;
    [nx, nz] = this.map.collide(nx, nz, 0.3);
    // separação entre agentes
    for (const b of this.agents) {
      if (b === a || !b.alive) continue;
      const dx = nx - b.x, dz = nz - b.z, d = Math.hypot(dx, dz);
      if (d < 0.55 && d > 0.001) { nx = b.x + dx / d * 0.55; nz = b.z + dz / d * 0.55; }
    }
    [nx, nz] = this.map.collide(nx, nz, 0.3);
    a.speedNow = Math.hypot(nx - a.x, nz - a.z) / Math.max(dt, 1e-4);
    a.x = nx; a.z = nz;
  }
  updateModel(a, dt) {
    const p = a.parts;
    p.root.position.set(a.x, 0, a.z);
    p.root.rotation.y = a.yaw;
    animateSoldier(p, a, dt);
    const show = a.team !== this.player.team ? a.reveal[this.player.team] > 0 || (this.player.op.id === 'nevoa' && this.thermalSees(a)) : this.cmd.t > 0.5 || (!this.player.alive);
    p.xray.visible = show && !a.isPlayer;
    if (p.xray.visible) p.xmat.opacity = 0.35 + Math.sin(this.time * 8) * 0.15;
    p.cone.visible = !this.cmd.on;
  }
  thermalSees(b) {
    const p = this.player;
    if (!p.alive) return false;
    const d = Math.hypot(b.x - p.x, b.z - p.z);
    if (d > 25) return false;
    const inSmoke = this.smokeBlocks(this.camera.position.x, this.camera.position.y, this.camera.position.z, b.x, b.eyeY - 0.3, b.z);
    return inSmoke && this.map.los(this.camera.position.x, this.camera.position.y, this.camera.position.z, b.x, b.eyeY - 0.3, b.z);
  }
  updateCorpse(a, dt) {
    if (a.deathT < 1) {
      a.deathT += dt * 2.2;
      const t = Math.min(1, a.deathT);
      const p = a.parts;
      p.root.rotation.set(-(t * t) * (Math.PI / 2) * a.fallDir, a.yaw, 0, 'YXZ');
      p.root.position.y = t * 0.15;
      p.xray.visible = false; p.cone.visible = false;
    }
  }

  // ---------------- BOTS (IA) ----------------
  updateBot(a, dt) {
    const D = DIFF[this.settings.difficulty];
    a.thinkT -= dt;
    // percepção
    if (a.thinkT <= 0) {
      a.thinkT = 0.12 + Math.random() * 0.05;
      this.perceive(a, D);
      this.think(a);
    }
    a.vx *= 0.8; a.vz *= 0.8;
    const tgt = a.target;
    let moveSpeed = 0;
    if (a.blind > 0 || a.stun > 0.5) {
      a.yaw += Math.sin(this.time * 3 + a.slot) * dt * 1.5;
      if (a.blind > 0 && tgt && Math.random() < dt * 2 && a.weapon.mag > 0 && a.fireCD <= 0) this.fire(a, 0.15);
      this.moveAgent(a, dt);
      return;
    }
    if (tgt && tgt.b.alive && tgt.visible) {
      // combate
      const b = tgt.b;
      const aimHead = tgt.head;
      const tx = b.x, ty = aimHead ? b.eyeY + 0.02 : b.eyeY - 0.4, tz = b.z;
      const dx = tx - a.x, dz = tz - a.z, dist = Math.hypot(dx, dz);
      const wy = yawTo(dx, dz), wp = Math.atan2(ty - a.eyeY + 0.05, dist);
      const turn = D.turn * dt;
      const dyaw = angDiff(a.yaw, wy);
      a.yaw += clamp(dyaw, -turn, turn);
      a.pitch += clamp(wp - a.pitch, -turn, turn);
      a.reactT -= dt;
      a.aimErr = Math.max(D.errMin * (1 + a.injury.arm + a.suppress), a.aimErr - dt * 0.05);
      const err = Math.abs(dyaw) + Math.abs(wp - a.pitch);
      if (a.reactT <= 0 && err < 0.08 && a.fireCD <= 0 && a.reloadT <= 0 && a.switchT <= 0) {
        if (a.weapon.mag <= 0) { if (a.weapon.reserve > 0) this.reload(a); else this.switchWeapon(a, 1); }
        else if (this.lineSafe(a, b)) {
          if (a.burstPause > 0) a.burstPause -= dt;
          else {
            this.fire(a, a.aimErr);
            if (a.weapon.w.auto) { a.burst++; if (a.burst > 3 + Math.random() * 5) { a.burst = 0; a.burstPause = 0.2 + Math.random() * 0.35; } }
          }
        }
      }
      // movimento de combate
      if (a.team === 'atk' && dist > 4) {
        const side = Math.sin(this.time * 1.3 + a.slot * 2) > 0 ? 1 : -1;
        a.vx = Math.cos(a.yaw) * side * 1.2; a.vz = -Math.sin(a.yaw) * side * 1.2;
      }
      a.crouch = a.team === 'def' ? (a.slot % 2 === 0) : dist > 10 && (a.slot % 2 === 1);
      if (a.hp < 45 && a.op.ability.key === 'stim' && a.charges > 0) this.useAbility(a);
      this.moveAgent(a, dt);
      return;
    }
    a.burst = 0;
    // sem alvo: ir para o objetivo
    a.crouch = false;
    if (a.facePoint && (!a.path || a.state === 'hold')) {
      const wy = yawTo(a.facePoint.x - a.x, a.facePoint.z - a.z);
      a.yaw += clamp(angDiff(a.yaw, wy), -3 * dt, 3 * dt);
      a.pitch *= 0.9;
    }
    if (a.path) {
      moveSpeed = a.runSpeed ? 4.4 : 2.7;
      const done = this.followPath(a, dt, moveSpeed * a.speedMul);
      if (done) { a.path = null; a.arrived = true; }
    }
    if (a.weapon.mag < a.weapon.w.mag * 0.5 && a.reloadT <= 0 && !a.target) this.reload(a);
    this.moveAgent(a, dt);
    this.botAbilities(a, dt);
  }
  lineSafe(a, b) {
    // não atirar se aliado ou refém estiver na linha
    const dx = b.x - a.x, dz = b.z - a.z, L = Math.hypot(dx, dz);
    const check = (x, z, r) => {
      const t = ((x - a.x) * dx + (z - a.z) * dz) / (L * L);
      if (t < 0 || t > 1) return false;
      return Math.hypot(a.x + dx * t - x, a.z + dz * t - z) < r;
    };
    for (const c of this.agents) if (c !== a && c.alive && c.team === a.team && check(c.x, c.z, 0.5)) return false;
    const h = this.hostage;
    if ((h.state === 'kneel' || h.state === 'follow') && check(h.x, h.z, 0.6)) return false;
    return true;
  }
  canSee(a, b) {
    const dx = b.x - a.x, dz = b.z - a.z, d = Math.hypot(dx, dz);
    if (d > 55) return false;
    const fx = -Math.sin(a.yaw), fz = -Math.cos(a.yaw);
    if (d > 2.5 && (dx * fx + dz * fz) / d < Math.cos(1.15)) return false;
    // agachado e parado em local escuro é mais difícil de notar a distância
    if (b.crouch && b.speedNow < 0.5 && d > 18 && Math.random() < 0.5) return false;
    const ey = a.eyeY;
    for (const ty of [b.eyeY, b.eyeY - 0.45]) {
      if (this.map.los(a.x, ey, a.z, b.x, ty, b.z) && (a.op.id === 'nevoa' || !this.smokeBlocks(a.x, ey, a.z, b.x, ty, b.z))) return true;
    }
    // inclinação: cabeça deslocada
    if (b.leanT && Math.abs(b.leanT) > 0.3) {
      const lx = b.x + Math.cos(b.yaw) * b.leanT * 0.4, lz = b.z - Math.sin(b.yaw) * b.leanT * 0.4;
      if (this.map.los(a.x, ey, a.z, lx, b.eyeY, lz)) return true;
    }
    return false;
  }
  perceive(a, D) {
    let best = null, bd = 1e9;
    for (const b of this.agents) {
      if (!b.alive || b.team === a.team) continue;
      const d = Math.hypot(b.x - a.x, b.z - a.z);
      if (d >= bd) continue;
      if (this.canSee(a, b)) { best = b; bd = d; }
    }
    if (best) {
      this.setIntel(a.team, best);
      if (!a.target || a.target.b !== best || !a.target.visible) {
        const fresh = !a.target || a.target.b !== best;
        a.target = { b: best, visible: true, head: Math.random() < D.head, last: { x: best.x, z: best.z }, t: this.time };
        if (fresh) {
          a.reactT = D.react * (0.7 + Math.random() * 0.6) + bd * 0.006 + (best.crouch ? 0.08 : 0);
          a.aimErr = D.err0 * (1 + Math.min(1, bd / 25));
          if (Math.random() < 0.5) this.radioTeam(a.team, a, `Contato! ${best.op.name} — ${this.map.roomAt(best.x, best.z)}`);
        }
      } else { a.target.last = { x: best.x, z: best.z }; a.target.t = this.time; a.target.visible = true; if (Math.random() < 0.05) a.target.head = Math.random() < D.head; }
    } else if (a.target) {
      a.target.visible = false;
      if (this.time - a.target.t > 6 || !a.target.b.alive) a.target = null;
    }
  }
  think(a) {
    // decide objetivo quando não está em combate visível
    if (a.target && a.target.visible) return;
    const h = this.hostage;
    let goal = null, face = null, run = false, hold = false;
    // ordens do comandante (jogador)
    if (a.order) {
      const o = a.order;
      if (o.type === 'move') { goal = o; if (Math.hypot(o.x - a.x, o.z - a.z) < 0.8) { hold = true; face = o.face; } }
      else if (o.type === 'hold') { hold = true; face = o.face || null; }
      else if (o.type === 'follow') { const L = o.leader || this.player; const p = L.alive ? L : null; if (p) { const off = (a.slot - 2) * 0.9; goal = { x: p.x + Math.cos(p.yaw) * off + Math.sin(p.yaw) * 1.4, z: p.z - Math.sin(p.yaw) * off + Math.cos(p.yaw) * 1.4 }; run = Math.hypot(p.x - a.x, p.z - a.z) > 5; if (Math.hypot(goal.x - a.x, goal.z - a.z) < 1.2) { hold = true; face = { x: p.x - Math.sin(p.yaw) * 10, z: p.z - Math.cos(p.yaw) * 10 }; } } }
      else if (o.type === 'breach') { this.botBreachTask(a, o); return; }
      else if (o.type === 'throw') {
        if (Math.hypot(o.x - a.x, o.z - a.z) < 12 && this.map.los(a.x, a.eyeY, a.z, o.x, 0.8, o.z)) {
          a.yaw = yawTo(o.x - a.x, o.z - a.z);
          if (o.kind === 'gadget') this.throwGadget(a, o); else this.useAbility(a, o);
          a.order = { type: 'hold' };
          return;
        }
        goal = o;
      } else if (o.type === 'heal') {
        const t = o.target;
        if (!t.alive) { a.order = null; return; }
        if (Math.hypot(t.x - a.x, t.z - a.z) < 2.5) { this.useAbility(a, t); a.order = { type: 'follow' }; return; }
        goal = { x: t.x, z: t.z }; run = true;
      }
      if (a.order.type !== 'move' && a.order.type !== 'throw' && a.order.type !== 'heal' && !hold) { /* follow */ }
    }
    if (this.phase === 'prep' && a.team === 'atk') { a.path = null; a.facePoint = { x: 21.5, z: 20 }; return; }
    if (!goal && !hold) {
      if (a.team === 'atk') {
        const recent = this.nearestIntel(a, 'atk', 14, 5);
        if (h.follower === a) { goal = { x: 3, z: 31 }; run = false; }
        else if (h.state === 'follow' && h.follower) { const f = h.follower; goal = { x: f.x + Math.sin(a.slot) * 1.5, z: f.z + Math.cos(a.slot) * 1.5 }; run = Math.hypot(f.x - a.x, f.z - a.z) > 4; }
        else if (recent && a.slot !== 1) { goal = recent; face = recent; }
        else if (a.op.id === 'trovao' && !a.flags.breached && this.map.get(15, 7) !== C.RUBBLE && this.phase === 'action') { this.botBreachTask(a, { cx: 15, cz: 7, from: { x: 13.6, z: 7.5 } }); return; }
        else {
          if (a.stage === 0) { goal = { x: a.entry.out[0], z: a.entry.out[1] }; run = true; if (Math.hypot(goal.x - a.x, goal.z - a.z) < 1.2 && this.phaseT < 168) { a.stage = 1; if (a.op.id === 'nevoa' && a.charges > 0) { a.yaw = yawTo(a.entry.in[0] - a.x, a.entry.in[1] - a.z); this.useAbility(a, { x: a.entry.in[0], z: a.entry.in[1] }); } } }
          else if (a.stage === 1) { goal = { x: a.entry.in[0], z: a.entry.in[1] }; if (Math.hypot(goal.x - a.x, goal.z - a.z) < 1.2) a.stage = 2; }
          else {
            goal = { x: h.x + Math.cos(a.slot * 1.3) * 1.4, z: h.z + Math.sin(a.slot * 1.3) * 1.4 };
            if (h.state === 'kneel' && Math.hypot(h.x - a.x, h.z - a.z) < 1.8 && !this.nearestIntel(a, 'atk', 8, 3)) {
              a.rescueT = (a.rescueT || 0) + 0.15;
              if (a.rescueT > 1.4) this.pickHostage(a);
            }
          }
        }
      } else {
        // defensores
        const alarm = h.state === 'follow' && h.follower;
        const recent = this.nearestIntel(a, 'def', a.roamer ? 16 : 7, a.roamer ? 6 : 3);
        if (this.phase === 'prep' && a.tasks.length) { this.botTask(a); return; }
        if (alarm) { goal = { x: h.follower.x, z: h.follower.z }; run = true; }
        else if (recent) { goal = recent; face = recent; }
        else if (a.heard && this.time - a.heard.t < 4 && a.roamer) { goal = a.heard; face = a.heard; }
        else {
          goal = { x: a.anchor[0], z: a.anchor[1] };
          if (Math.hypot(goal.x - a.x, goal.z - a.z) < 0.8) { hold = true; face = { x: a.anchor[0] + a.anchor[2] * 5, z: a.anchor[1] + a.anchor[3] * 5 }; if (a.heard && this.time - a.heard.t < 5) face = a.heard; }
        }
      }
    }
    if (a.heard && this.time - a.heard.t < 2.5 && !face) face = a.heard;
    a.runSpeed = run;
    a.facePoint = face;
    if (hold) { a.path = null; a.state = 'hold'; if (!face && a.order && a.order.face) a.facePoint = a.order.face; return; }
    a.state = 'move';
    if (goal) this.setGoal(a, goal.x, goal.z);
  }
  setGoal(a, x, z) {
    a.repath -= 0.15;
    if (a.goal && Math.hypot(a.goal.x - x, a.goal.z - z) < 1 && a.path && a.repath > 0) return;
    a.goal = { x, z };
    a.repath = 1.5;
    const danger = (cx, cz) => { let c = 0; for (const f of this.fires) if (Math.hypot(cx + 0.5 - f.x, cz + 0.5 - f.z) < f.r + 0.5) c += 30; return c; };
    a.path = this.map.path(a.x, a.z, x, z, { breakable: true, danger: this.fires.length ? danger : null });
    a.pi = 1;
    a.arrived = false;
  }
  followPath(a, dt, speed) {
    const path = a.path;
    if (!path || a.pi >= path.length) return true;
    const wp = path[a.pi];
    const cx = Math.floor(wp.x), cz = Math.floor(wp.z), t = this.map.get(cx, cz);
    const dx = wp.x - a.x, dz = wp.z - a.z, d = Math.hypot(dx, dz);
    if ((t === C.BARRICADE || t === C.WINDOW) && d < 1.5) {
      a.yaw = yawTo(dx, dz); a.pitch = -0.2;
      if (a.melee <= 0) this.meleeAttack(a);
      return false;
    }
    if (d < 0.35) { a.pi++; return a.pi >= path.length; }
    if (!a.target || !a.target.visible) {
      const wy = yawTo(dx, dz);
      if (!a.facePoint || a.runSpeed) a.yaw += clamp(angDiff(a.yaw, wy), -5 * dt, 5 * dt);
      a.pitch *= 0.9;
    }
    a.vx = dx / d * speed; a.vz = dz / d * speed;
    a.sprinting = speed > 4;
    // destravar
    if (a.speedNow < 0.2) { a.stuckT += dt; if (a.stuckT > 1.2) { a.stuckT = 0; a.path = null; a.goal = null; a.x += (Math.random() - 0.5) * 0.2; a.z += (Math.random() - 0.5) * 0.2; } } else a.stuckT = 0;
    return false;
  }
  nearestIntel(a, team, maxD, maxAge) {
    let best = null, bd = maxD;
    for (const [, v] of this.intel[team]) {
      if (this.time - v.t > maxAge || !v.agent.alive) continue;
      const d = Math.hypot(v.x - a.x, v.z - a.z);
      if (d < bd) { bd = d; best = v; }
    }
    return best;
  }
  botTask(a) {
    const t = a.tasks[0];
    if (Math.hypot(t.x - a.x, t.z - a.z) > 0.6) { a.state = 'move'; this.setGoal(a, t.x, t.z); a.facePoint = null; return; }
    a.path = null;
    a.taskT += 0.15;
    if (t.kind === 'reinforce') { a.yaw = yawTo(t.cx + 0.5 - a.x, t.cz + 0.5 - a.z); if (a.taskT > 1.2) { this.reinforceCell(t.cx, t.cz); a.charges--; a.tasks.shift(); a.taskT = 0; } }
    else if (t.kind === 'trap') { if (a.taskT > 0.8) { this.placeTrap(a, t.x, t.z); a.charges--; a.tasks.shift(); a.taskT = 0; } }
    else if (t.kind === 'camera') { if (a.taskT > 0.8) { const [x, y, z, yaw] = t.cam; this.placeCamera(a, x, y, z, yaw); a.charges--; a.tasks.shift(); a.taskT = 0; } }
  }
  botBreachTask(a, o) {
    const cx = o.cx, cz = o.cz;
    const tt = this.map.get(cx, cz);
    if (![C.SOFT, C.REINF, C.BARRICADE, C.WINDOW].includes(tt)) { a.flags.breached = true; if (a.order && a.order.type === 'breach') a.order = null; return; }
    if (a.pendingCharge) {
      // afastar-se e detonar
      const c = a.pendingCharge;
      const bx = cx + 0.5 + c.nx * 3.5, bz = cz + 0.5 + c.nz * 3.5;
      if (Math.hypot(bx - a.x, bz - a.z) > 1 && !a.flags.backT) { this.setGoal(a, bx, bz); a.runSpeed = true; a.flags.backT = 0; return; }
      a.flags.backT = (a.flags.backT || 0) + 0.15;
      if (a.flags.backT > 0.6) {
        this.useAbility(a); a.flags.breached = true; a.flags.backT = 0;
        if (a.order && a.order.type === 'breach') a.order = { type: 'hold' };
        a.stage = 2;
        this.radioTeam(a.team, a, 'Brecha aberta!');
      }
      return;
    }
    if (a.charges <= 0) { a.flags.breached = true; return; }
    // posição de fixação: célula livre adjacente mais próxima
    let from = o.from;
    if (!from) {
      let bd = 1e9;
      for (const [ddx, ddz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const x = cx + ddx, z = cz + ddz;
        if (!this.map.isWalk(x, z)) continue;
        const pth = this.map.path(a.x, a.z, x + 0.5, z + 0.5, { breakable: true });
        const L = pth ? pth.length : 1e9;
        if (L < bd) { bd = L; from = { x: x + 0.5 + ddx * 0.1, z: z + 0.5 + ddz * 0.1 }; }
      }
      o.from = from;
    }
    if (!from) { a.flags.breached = true; return; }
    if (Math.hypot(from.x - a.x, from.z - a.z) > 0.5) { this.setGoal(a, from.x, from.z); a.runSpeed = this.phase === 'action'; return; }
    a.path = null;
    a.yaw = yawTo(cx + 0.5 - a.x, cz + 0.5 - a.z); a.pitch = -0.1;
    if (this.useAbility(a)) this.radioTeam(a.team, a, 'Carga fixada. Afastem-se!');
    else a.flags.breached = true;
  }
  botAbilities(a, dt) {
    if (this.phase !== 'action' || a.abilityCD > 0) return;
    const key = a.op.ability.key;
    a.abTimer = (a.abTimer || 0) + dt;
    if (key === 'pulse' && a.charges > 0 && a.abTimer > 14 && this.map.roof[Math.floor(a.z) * MW + Math.floor(a.x)] !== undefined && Math.hypot(a.x - SPOTS.hostage.x, a.z - SPOTS.hostage.z) < 20) { this.useAbility(a); a.abTimer = 0; }
    if (key === 'heartbeat' && a.charges > 0 && a.abTimer > 16) { this.useAbility(a); a.abTimer = 0; }
    if (key === 'stim' && a.charges > 0) {
      for (const b of this.agents) if (b.alive && b.team === a.team && b.hp < 55 && Math.hypot(b.x - a.x, b.z - a.z) < 3) { a.yaw = yawTo(b.x - a.x, b.z - a.z); this.useAbility(a, b); break; }
    }
    if (key === 'emp' && a.charges > 0 && !a.flags.emp && Math.hypot(a.x - 21.5, a.z - 14) < 7) {
      a.flags.emp = true; a.yaw = yawTo(21.5 - a.x, 11 - a.z); this.useAbility(a, { x: 21.5, z: 13.5 });
    }
    if (key === 'fire' && a.charges > 0 && a.abTimer > 6) {
      const tgt = this.nearestIntel(a, 'def', 14, 2);
      if (tgt && Math.hypot(tgt.x - a.x, tgt.z - a.z) > 4 && Math.hypot(tgt.x - this.hostage.x, tgt.z - this.hostage.z) > 4 && this.map.los(a.x, a.eyeY, a.z, tgt.x, 1.0, tgt.z)) { a.yaw = yawTo(tgt.x - a.x, tgt.z - a.z); this.useAbility(a, tgt); a.abTimer = 0; }
    }
    // granadas utilitárias
    if (a.gadgets > 0 && !a.flags.gThrown) {
      if (a.team === 'atk' && a.op.gadget === 'flash' && a.stage >= 2 && Math.hypot(a.x - SPOTS.hostage.x, a.z - SPOTS.hostage.z) < 9 && this.map.los(a.x, a.eyeY, a.z, SPOTS.hostage.x, 1, SPOTS.hostage.z - 1.5)) {
        a.flags.gThrown = true; a.yaw = yawTo(SPOTS.hostage.x - a.x, SPOTS.hostage.z - 1.5 - a.z); this.throwGadget(a, { x: SPOTS.hostage.x, z: SPOTS.hostage.z - 1.5 });
      }
      if (a.team === 'def' && a.op.gadget === 'frag') {
        const tgt = this.nearestIntel(a, 'def', 13, 1.5);
        if (tgt && Math.hypot(tgt.x - a.x, tgt.z - a.z) > 6 && Math.hypot(tgt.x - this.hostage.x, tgt.z - this.hostage.z) > 7.5 && this.map.los(a.x, a.eyeY, a.z, tgt.x, 1.0, tgt.z)) {
          a.flags.gThrown = true; a.yaw = yawTo(tgt.x - a.x, tgt.z - a.z); this.throwGadget(a, tgt);
        }
      }
    }
  }

  // ---------------- INTELIGÊNCIA / SOM ----------------
  setIntel(team, b) { this.intel[team].set(b.id, { x: b.x, z: b.z, t: this.time, agent: b }); }
  updateIntel() {
    // revelações mantêm a inteligência atualizada
    for (const b of this.agents) {
      if (!b.alive) continue;
      if (b.reveal.atk > 0) this.setIntel('atk', b);
      if (b.reveal.def > 0) this.setIntel('def', b);
    }
  }
  noise(x, z, radius, team, kind) {
    for (const a of this.agents) {
      if (!a.alive || a.isPlayer || a.team === team) continue;
      const d = Math.hypot(a.x - x, a.z - z);
      if (d > radius) continue;
      const occ = !this.map.los(a.x, a.eyeY, a.z, x, 1.2, z);
      if (occ && d > radius * 0.55) continue;
      a.heard = { x: x + (Math.random() - 0.5) * 2, z: z + (Math.random() - 0.5) * 2, t: this.time };
      if (kind === 'shot' && d < 18) this.intel[a.team].set('noise' + Math.floor(x) + '_' + Math.floor(z), { x, z, t: this.time - 2.5, agent: { alive: true }, noise: true });
    }
  }
  soundCue(x, z, kind, occ) {
    // eco visual: indicador direcional de sons inimigos
    const p = this.player;
    const d = Math.hypot(x - p.x, z - p.z);
    if (d > (kind === 'shot' ? 40 : 9)) return;
    this.soundRings.push({ x, z, t: kind === 'shot' ? 1.4 : 0.8, kind, occ });
    if (this.soundRings.length > 12) this.soundRings.shift();
  }

  // ---------------- REFÉM ----------------
  pickHostage(a) {
    const h = this.hostage;
    if (h.state !== 'kneel') return;
    h.state = 'follow'; h.follower = a; a.carrying = h;
    this.sound.play('radio');
    this.tellEach((v) => ['banner', '', v.team === a.team ? `${a.op.name} está escoltando o refém — leve-o à extração (ponto verde)` : 'ALERTA: os invasores estão levando o refém!', 2.5]);
    for (const b of this.agents) if (b.team === 'def') this.setIntel('def', a);
    if (a.wi === 0) this.switchWeapon(a, 1);
  }
  dropHostage() {
    const h = this.hostage;
    if (h.follower) h.follower.carrying = null;
    h.follower = null; h.state = 'kneel';
  }
  killHostage(by) {
    const h = this.hostage;
    if (h.follower) h.follower.carrying = null;
    h.state = 'dead'; h.follower = null;
    this.sound.play('grunt', this.v3(h.x, 1, h.z));
    if (!this.roundOver) this.endRound(by && by.team === 'atk' ? 'def' : 'atk', 'O refém foi morto');
  }
  updateHostage(dt) {
    const h = this.hostage, m = this.hostageModel;
    m.root.visible = h.state !== 'extracted';
    if (h.state === 'follow') {
      const f = h.follower;
      if (!f || !f.alive) { this.dropHostage(); }
      else {
        const bx = f.x + Math.sin(f.yaw) * 0.9, bz = f.z + Math.cos(f.yaw) * 0.9;
        const dx = bx - h.x, dz = bz - h.z, d = Math.hypot(dx, dz);
        if (d > 0.15) {
          const sp = Math.min(4.2, d * 3.5);
          let nx = h.x + dx / d * sp * dt, nz = h.z + dz / d * sp * dt;
          [nx, nz] = this.map.collide(nx, nz, 0.25);
          h.walk += sp * dt * 3;
          h.x = nx; h.z = nz;
          h.yaw = yawTo(dx, dz);
        }
        if (d > 6) { h.x = bx; h.z = bz; }
        if (this.map.inExtraction(h.x, h.z) && !this.roundOver) { h.state = 'extracted'; f.carrying = null; this.endRound('atk', 'Refém extraído com vida'); }
      }
    }
    this.hostageVisual();
  }
  hostageVisual() {
    const h = this.hostage, m = this.hostageModel;
    m.root.visible = h.state !== 'extracted';
    m.root.position.set(h.x, 0, h.z);
    m.root.rotation.y = h.yaw;
    const standing = h.state === 'follow';
    m.kneel.visible = !standing && h.state !== 'dead';
    m.stand.visible = standing;
    m.upper.position.y = standing ? 1.25 : 0.72;
    m.legL.rotation.x = Math.sin(h.walk) * 0.4; m.legR.rotation.x = -Math.sin(h.walk) * 0.4;
    if (h.state === 'dead') { m.root.rotation.x = -Math.PI / 2 * 0.9; m.root.position.y = 0.2; } else m.root.rotation.x = 0;
    const cp = this.camera.position;
    m.xray.visible = h.state !== 'dead' && h.state !== 'extracted' && (this.cmd.t > 0.5 || (this.player.team === 'atk' && !this.map.los(cp.x, cp.y, cp.z, h.x, 0.9, h.z)));
    m.xray.material.opacity = 0.16 + Math.sin(this.time * 3) * 0.06;
  }

  // ---------------- MORTE / RODADA ----------------
  kill(a, by, head) {
    if (!a.alive) return;
    a.alive = false; a.deaths++; a.deathT = 0;
    a.fallDir = Math.random() < 0.5 ? 1 : -1;
    a.parts.root.visible = true;
    if (a.carrying) this.dropHostage();
    if (a.pendingCharge) { this.dyn.remove(a.pendingCharge.mesh); this.charges.splice(this.charges.indexOf(a.pendingCharge), 1); a.pendingCharge = null; }
    if (by && by !== a) { if (by.team !== a.team) { by.kills++; if (head) by.hs = (by.hs || 0) + 1; } else by.kills--; }
    this.sound.play('grunt', this.v3(a.x, 1.2, a.z), false, 0.6);
    if (this.net) this.net.event(['K', this.agents.indexOf(a), by ? this.agents.indexOf(by) : -1, head ? 1 : 0]);
    this.killVisual(a, by, head);
    this.radioTeam(a.team, null, `${a.op.name} abatido!`);
    if (a.remote) this.net.ui(a.remote, 'onDeath', []);
    if (!this.roundOver) {
      if (!this.agents.some((b) => b.alive && b.team === 'atk')) this.endRound('def', 'Invasores neutralizados');
      else if (!this.agents.some((b) => b.alive && b.team === 'def')) this.endRound('atk', 'Defensores neutralizados');
    }
  }
  // efeitos locais de uma morte (feed, câmera de morte) — também usado pelos convidados
  killVisual(a, by, head) {
    a.alive = false; a.deathT = a.deathT || 0;
    a.parts.root.visible = true;
    this.killfeed.unshift({ by: by && by !== a ? by : null, v: a, head, t: 6, w: by ? by.weapon.key : null });
    if (this.killfeed.length > 5) this.killfeed.pop();
    this.renderKillfeed();
    if (a.isPlayer) this.onDeath();
    this.updateTeamBar();
  }
  onDeath() {
    const a = this.player;
    this.toggleCommand(false);
    this.vm.visible = false;
    this.deadCam = { t: 0, x: a.x, z: a.z, y: a.eyeY, yaw: a.yaw };
    const next = this.agents.find((b) => b.alive && b.team === a.team && !b.human);
    this.banner('VOCÊ FOI ABATIDO', next ? '[ESPAÇO] Transferência de comando: assuma um operador vivo do esquadrão' : 'Aguarde o fim da rodada', 3);
  }
  takeOver() {
    const old = this.player;
    if (this.net && this.net.role === 'client') { this.net.act('takeover'); return; }
    const next = this.agents.find((b) => b.alive && b.team === old.team && !b.human);
    if (!next) return;
    this.becomePlayer(next);
  }
  // passa o controle local para outro agente (assumir operador)
  becomePlayer(next) {
    const old = this.player;
    old.isPlayer = false; old.human = false;
    this.player = next; next.isPlayer = true; next.human = true; next.order = null; next.target = null; next.path = null;
    next.parts.root.visible = false;
    this.vm.visible = true;
    this.deadCam = null;
    this.adsT = 0; this.recoilAcc = 0;
    this.setViewWeapon(next);
    this.banner('', `Você agora é ${next.op.name} — ${next.op.ability.name} [F]`, 2.5);
    this.sound.play('radio');
    this.updateTeamBar();
  }
  endRound(winner, reason) {
    if (this.roundOver) return;
    this.roundOver = true;
    this.score[winner]++;
    this.endT = 6;
    this.toggleCommand(false);
    if (this.net) this.net.event(['E', winner, reason]);
    this.tellEach((v) => { const won = winner === v.team; return ['banner', won ? 'RODADA VENCIDA' : 'RODADA PERDIDA', reason, 5.5, won ? 'win' : 'lose']; });
    this.tellEach(() => ['uiSound', 'uiBig']);
    this.lastRoundEnd = { winner, reason };
    this.countRescue(winner, reason);
    this.updateTeamBar();
  }
  afterRound() {
    if (this.score.atk >= 3 || this.score.def >= 3) {
      this.running = false;
      if (this.net) this.net.event(['M', this.score.atk, this.score.def]);
      this.onMatchEnd && this.onMatchEnd(this.score[this.player.team] >= 3);
      return;
    }
    this.startRound();
  }

  // ---------------- MODO COMANDO ----------------
  toggleCommand(on) {
    if (on === this.cmd.on) return;
    if (on && (!this.player.alive || this.roundOver)) return;
    if (on && this.cmd.energy < 0.1 && this.phase === 'action') { this.toast('Foco tático recarregando…'); return; }
    this.cmd.on = on;
    this.cmd.pan.set(this.player.x, 0, this.player.z);
    $('cmd-sub').textContent = (this.settings.touch ? 'Toque num operador e depois no mapa · arraste para mover a câmera' : 'Selecione operadores e clique no mapa') + (this.net ? ' · tempo real (partida online)' : ' · tempo a 12%');
    this.map.ceilingGroup.visible = !on;
    document.body.classList.toggle('cmd', on);
    this.sound.play(on ? 'uiBig' : 'ui');
    this.onCommandToggle && this.onCommandToggle(on);
    if (on && !this.cmd.sel.size) for (const a of this.squad()) this.cmd.sel.add(a);
    this.renderSquad();
  }
  squad() { return this.agents.filter((a) => a.team === this.player.team && !a.human && a.alive); }
  commandKey(code) {
    const sq = this.agents.filter((a) => a.team === this.player.team && !a.human);
    const n = { Digit1: 0, Digit2: 1, Digit3: 2, Digit4: 3 }[code];
    if (n !== undefined && sq[n] && sq[n].alive) { if (this.keys.ShiftLeft) { this.cmd.sel.has(sq[n]) ? this.cmd.sel.delete(sq[n]) : this.cmd.sel.add(sq[n]); } else { this.cmd.sel.clear(); this.cmd.sel.add(sq[n]); } }
    if (code === 'Digit5' || code === 'KeyX') { this.cmd.sel.clear(); for (const a of this.squad()) this.cmd.sel.add(a); }
    const modes = { KeyM: 'move', KeyB: 'breach', KeyG: 'gadget', KeyF: 'ability' };
    if (modes[code]) this.cmd.mode = modes[code];
    if (code === 'KeyH') this.issueOrder({ type: 'hold' });
    if (code === 'KeyY') this.issueOrder({ type: 'follow' });
    if (code === 'Escape') this.toggleCommand(false);
    this.renderSquad();
  }
  commandClick(ndcX, ndcY, right) {
    this.raycaster.setFromCamera({ x: ndcX, y: ndcY }, this.camera);
    const r = this.raycaster.ray;
    if (r.direction.y >= 0) return;
    const t = -r.origin.y / r.direction.y;
    const x = r.origin.x + r.direction.x * t, z = r.origin.z + r.direction.z * t;
    // clique perto de um membro do esquadrão o seleciona
    for (const a of this.squad()) if (Math.hypot(a.x - x, a.z - z) < 0.9) { this.cmd.sel.clear(); this.cmd.sel.add(a); this.renderSquad(); this.sound.play('ui'); return; }
    if (right) { this.issueOrder({ type: 'hold', face: { x, z } }); return; }
    const mode = this.cmd.mode;
    if (mode === 'breach') {
      // célula de parede mais próxima do clique
      let best = null, bd = 1.6;
      for (let cz = Math.floor(z) - 1; cz <= Math.floor(z) + 1; cz++) for (let cx = Math.floor(x) - 1; cx <= Math.floor(x) + 1; cx++) {
        const tt = this.map.get(cx, cz);
        if (![C.SOFT, C.REINF, C.BARRICADE, C.WINDOW].includes(tt)) continue;
        const d = Math.hypot(cx + 0.5 - x, cz + 0.5 - z);
        if (d < bd) { bd = d; best = { cx, cz }; }
      }
      if (!best) { this.toast('Clique sobre uma parede destrutível ou barricada'); return; }
      const tro = [...this.cmd.sel].find((a) => a.op.ability.key === 'breach' && a.charges > 0) || this.squad().find((a) => a.op.ability.key === 'breach' && a.charges > 0);
      if (!tro) { this.toast('Ninguém do esquadrão tem carga de brecha'); return; }
      this.setOrder(tro, { type: 'breach', cx: best.cx, cz: best.cz, x: best.cx + 0.5, z: best.cz + 0.5 });
      this.radio(tro, 'Entendido, vou abrir essa parede.');
      this.markers.push({ x: best.cx + 0.5, z: best.cz + 0.5, t: 3, label: 'BRECHA' });
      return;
    }
    if (mode === 'gadget' || mode === 'ability') {
      const sel = [...this.cmd.sel];
      const thrower = sel.find((a) => mode === 'gadget' ? a.gadgets > 0 : (ABILITY_THROW[a.op.ability.key] && a.charges > 0)) ||
        (mode === 'ability' ? sel.find((a) => a.op.ability.key === 'stim' && a.charges > 0) : null);
      if (!thrower) { this.toast(mode === 'gadget' ? 'Selecionados sem granadas' : 'Selecionados sem habilidade arremessável'); return; }
      if (thrower.op.ability.key === 'stim' && mode === 'ability') {
        let tgt = null, bd = 2;
        for (const a of this.agents) if (a.alive && a.team === thrower.team && Math.hypot(a.x - x, a.z - z) < bd) { tgt = a; bd = Math.hypot(a.x - x, a.z - z); }
        if (!tgt) { this.toast('Clique sobre o aliado a ser curado'); return; }
        this.setOrder(thrower, { type: 'heal', target: tgt });
        this.radio(thrower, `Indo curar ${tgt.op.name}.`);
        return;
      }
      this.setOrder(thrower, { type: 'throw', kind: mode, x, z });
      this.markers.push({ x, z, t: 3, label: mode === 'gadget' ? thrower.op.gadget.toUpperCase() : thrower.op.ability.name.toUpperCase() });
      this.radio(thrower, 'Copiado, arremessando.');
      return;
    }
    this.issueOrder({ type: 'move', x, z });
  }
  setOrder(a, o) {
    if (this.net && this.net.role === 'client') { this.net.act('order', { i: this.agents.indexOf(a), o: { ...o, target: o.target ? this.agents.indexOf(o.target) : undefined } }); a.order = o; return; }
    a.order = o;
    a.goal = null; a.path = null; a.flags.backT = 0;
    if (o.type === 'breach') a.flags.breached = false;
  }
  issueOrder(o) {
    const sel = [...this.cmd.sel].filter((a) => a.alive);
    if (!sel.length) { this.toast('Nenhum operador selecionado'); return; }
    sel.forEach((a, i) => {
      const off = sel.length > 1 && o.type === 'move' ? { x: Math.cos(i * 2.1) * 0.8 * (i ? 1 : 0), z: Math.sin(i * 2.1) * 0.8 * (i ? 1 : 0) } : { x: 0, z: 0 };
      this.setOrder(a, { ...o, x: (o.x || 0) + off.x, z: (o.z || 0) + off.z });
    });
    if (o.type === 'move') this.markers.push({ x: o.x, z: o.z, t: 2.5, label: 'MOVER' });
    this.radio(sel[0], { move: 'Movendo.', hold: 'Segurando posição.', follow: 'Com você.' }[o.type] || 'Copiado.');
    this.sound.play('radio');
  }

  // ---------------- CÂMERA ----------------
  updateCamera(realDt, dt) {
    const cam = this.camera, p = this.player;
    this.camShake = Math.max(0, this.camShake - realDt * 3);
    this.flashT = Math.max(0, this.flashT - realDt);
    this.damageT = Math.max(0, this.damageT - realDt * 0.8);
    if (this.cmd.t > 0.01) {
      // visão tática aérea
      const k = this.keys, ps = realDt * 14;
      if (this.cmd.on) {
        if (k.KeyW) this.cmd.pan.z -= ps; if (k.KeyS) this.cmd.pan.z += ps;
        if (k.KeyA) this.cmd.pan.x -= ps; if (k.KeyD) this.cmd.pan.x += ps;
      }
      const target = new THREE.Vector3(this.cmd.pan.x, this.cmd.zoom, this.cmd.pan.z + this.cmd.zoom * 0.45);
      const fp = this.fpPos();
      cam.position.lerpVectors(fp, target, this.ease(this.cmd.t));
      const q1 = new THREE.Quaternion().setFromEuler(new THREE.Euler(p.pitch, p.yaw, 0, 'YXZ'));
      const m = new THREE.Matrix4().lookAt(target, new THREE.Vector3(this.cmd.pan.x, 0, this.cmd.pan.z), new THREE.Vector3(0, 1, 0));
      const q2 = new THREE.Quaternion().setFromRotationMatrix(m);
      cam.quaternion.slerpQuaternions(q1, q2, this.ease(this.cmd.t));
      cam.fov = THREE.MathUtils.lerp(this.settings.fov, 50, this.cmd.t);
      cam.updateProjectionMatrix();
      this.vm.visible = this.cmd.t < 0.3 && p.alive;
    } else if (!p.alive) {
      // espectador: segue um aliado vivo
      const f = this.agents.find((b) => b.alive && b.team === p.team);
      if (f) {
        const back = new THREE.Vector3(f.x + Math.sin(f.yaw) * 2.2 + Math.cos(f.yaw) * 0.6, 2.1, f.z + Math.cos(f.yaw) * 2.2 - Math.sin(f.yaw) * 0.6);
        const [cx, cz] = this.map.collide(back.x, back.z, 0.2);
        back.x = cx; back.z = cz;
        cam.position.lerp(back, Math.min(1, realDt * 5));
        cam.lookAt(f.x - Math.sin(f.yaw) * 5, 1.4, f.z - Math.cos(f.yaw) * 5);
      } else if (this.deadCam) {
        cam.position.set(this.deadCam.x, 0.5, this.deadCam.z);
      }
      this.vm.visible = false;
    } else {
      cam.position.copy(this.fpPos());
      cam.rotation.set(p.pitch, p.yaw, -p.leanT * 0.2, 'YXZ');
      const fov = THREE.MathUtils.lerp(this.settings.fov, p.weapon.w.fov, this.adsT);
      cam.fov = fov; cam.updateProjectionMatrix();
      this.vm.visible = true;
    }
    if (this.camShake > 0) {
      cam.rotation.x += (Math.random() - 0.5) * this.camShake * 0.02;
      cam.rotation.y += (Math.random() - 0.5) * this.camShake * 0.02;
    }
    const f = new THREE.Vector3(0, 0, -1).applyQuaternion(cam.quaternion);
    const u = new THREE.Vector3(0, 1, 0).applyQuaternion(cam.quaternion);
    this.sound.setListener(cam.position, f, u);
    const indoor = this.map.roof[Math.floor(cam.position.z) * MW + Math.floor(cam.position.x)];
    if (indoor !== this.lastIndoor) { this.lastIndoor = indoor; this.sound.setIndoor(!!indoor); }
    this.flashlight.intensity = this.flashOn && p.alive && !this.cmd.on ? 45 : 0;
    this.updateViewModel(realDt, dt);
  }
  fpPos() {
    const p = this.player;
    const rx = Math.cos(p.yaw), rz = -Math.sin(p.yaw);
    const bob = p.speedNow > 0.5 ? Math.sin(p.walkPhase * 2) * 0.025 * Math.min(1, p.speedNow / 3) * (1 - this.adsT * 0.8) : 0;
    return new THREE.Vector3(p.x + rx * p.leanT * 0.4, p.eyeY + bob - Math.abs(p.leanT) * 0.06, p.z + rz * p.leanT * 0.4);
  }
  ease(t) { return t * t * (3 - 2 * t); }
  updateViewModel(realDt, dt) {
    const p = this.player, s = this.vmState;
    if (!this.vmHolder || !p.alive) return;
    p.walkPhase += dt * (p.speedNow > 0.3 ? 2 + p.speedNow * 1.3 : 0);
    s.kick = Math.max(0, s.kick - realDt * 10);
    s.swayX *= Math.max(0, 1 - realDt * 8); s.swayY *= Math.max(0, 1 - realDt * 8);
    s.equip = Math.max(0, s.equip - realDt * 3);
    const w = p.weapon.w, wm = this.vmModel;
    const ads = this.adsT;
    const sy = wm.sight.position.y;
    const hip = new THREE.Vector3(w.type === 'pistol' ? 0.14 : 0.17, w.type === 'pistol' ? -0.16 : -0.2, w.type === 'pistol' ? -0.34 : -0.33);
    const adsP = new THREE.Vector3(0, -sy, w.type === 'pistol' ? -0.32 : -0.2 + (w.optic === 'acog' ? 0.02 : 0));
    const pos = hip.lerp(adsP, this.ease(ads));
    const moving = Math.min(1, p.speedNow / 3);
    const bobA = (1 - ads * 0.85) * moving;
    pos.x += Math.sin(p.walkPhase) * 0.012 * bobA - s.swayX * (1 - ads * 0.7);
    pos.y += -Math.abs(Math.cos(p.walkPhase)) * 0.012 * bobA + s.swayY * (1 - ads * 0.7) - s.equip * 0.3;
    pos.z += s.kick * (w.type === 'shotgun' || w.type === 'dmr' ? 0.07 : 0.035);
    let rx = s.kick * 0.05 + s.swayY * 0.5, ry = s.swayX * 0.6, rz = 0;
    if (p.sprinting) { pos.x -= 0.06; pos.y -= 0.05; ry += 0.75; rx -= 0.25; }
    if (p.reloadT > 0) {
      const tt = 1 - p.reloadT / (p.reloadTotal || 1);
      const k = Math.sin(Math.min(1, tt * 1.15) * Math.PI);
      rx -= 0.35 * k; rz += 0.5 * k; pos.y -= 0.06 * k;
      if (wm.mag && wm.magHome && !w.perShell) {
        const mt = tt < 0.5 ? tt / 0.5 : 1 - (tt - 0.5) / 0.5;
        wm.mag.position.copy(wm.magHome).add(new THREE.Vector3(0, -0.25 * Math.min(1, mt * 1.5), 0.05 * mt));
        wm.mag.visible = !(tt > 0.35 && tt < 0.55);
      }
    } else if (wm.mag && wm.magHome) { wm.mag.position.copy(wm.magHome); wm.mag.visible = true; }
    if (p.bandageT > 0) { pos.y -= 0.25; rx -= 0.5; }
    if (p.carrying) { rz -= 0.2; }
    rz += -p.leanT * 0.1;
    this.vmHolder.position.copy(pos);
    this.vmHolder.rotation.set(rx, ry, rz);
    this.vmHolder.visible = p.switchT <= 0.3;
    if (this.vmFlashT > 0) { this.vmFlashT -= realDt; if (this.vmFlashT <= 0) { this.vmFlashSprite.visible = false; this.vmFlash.intensity = 0; } }
    // iluminação do viewmodel acompanha o ambiente
    const indoor = this.map.roof[Math.floor(p.z) * MW + Math.floor(p.x)];
    const tgt = indoor ? 1.5 : 1.0;
    this.vmHemi.intensity += (tgt - this.vmHemi.intensity) * Math.min(1, realDt * 3);
    this.vmKey.intensity = (indoor ? 2.2 : 1.4) + this.world.lightning * 4;
    this.vmRim.intensity = indoor ? 1.2 : 2.0;
    const viewCam = this.viewCam;
    viewCam.fov = THREE.MathUtils.lerp(62, w.type === 'pistol' ? 55 : 48, ads);
    viewCam.updateProjectionMatrix();
  }

  // ---------------- DANO NO JOGADOR ----------------
  onPlayerHit(dmg, dx, dz) {
    this.damageT = Math.min(1, this.damageT + dmg / 45);
    this.camShake = Math.max(this.camShake, 0.6);
    const p = this.player;
    const ang = Math.atan2(dx, dz) - Math.atan2(-Math.sin(p.yaw), -Math.cos(p.yaw));
    this.hitDirs = this.hitDirs || [];
    this.hitDirs.push({ a: ang, t: 1.2 });
    this.sound.play('hit', null, false, 0.6);
  }
  hitMarker(head) {
    const el = $('hitmarker');
    el.classList.remove('show', 'head'); void el.offsetWidth;
    el.classList.add('show'); if (head) el.classList.add('head');
    this.sound.play(head ? 'headshot' : 'hitmarker', null, false, 0.5);
  }

  // ---------------- HUD ----------------
  v3(x, y, z) { return new THREE.Vector3(x, y, z); }
  toast(msg) {
    const el = $('toast');
    el.textContent = msg; el.classList.remove('show'); void el.offsetWidth; el.classList.add('show');
  }
  radio(a, msg) {
    const box = $('radio');
    const d = document.createElement('div');
    d.className = 'rline';
    const who = document.createElement('b');
    who.textContent = a ? a.op.name : 'RÁDIO';
    if (a) who.style.color = '#' + a.op.color.toString(16).padStart(6, '0');
    d.append(who, document.createTextNode(' ' + msg));
    box.prepend(d);
    while (box.children.length > 4) box.lastChild.remove();
    setTimeout(() => d.remove(), 5000);
    this.sound.play('radio', null, false, 0.25);
  }
  banner(title, sub, dur = 3, cls = '') {
    const el = $('banner');
    el.querySelector('h2').textContent = title;
    el.querySelector('p').textContent = sub;
    el.className = 'show ' + cls;
    clearTimeout(this.bannerTO);
    this.bannerTO = setTimeout(() => { el.className = ''; }, dur * 1000);
  }
  flashHud(id) { const el = $(id); if (!el) return; el.classList.remove('pulse'); void el.offsetWidth; el.classList.add('pulse'); }
  renderKillfeed() {
    const el = $('killfeed');
    el.replaceChildren(...this.killfeed.map((k) => {
      const d = document.createElement('div');
      d.className = 'kf ' + (k.v.team === this.player.team ? 'ally' : 'enemy');
      const by = document.createElement('span'); by.className = k.by ? (k.by.team === 'atk' ? 'atk' : 'def') : '';
      by.textContent = k.by ? k.by.op.name : '';
      const wn = k.by ? WEAPONS[k.w || k.by.weapon.key].name : '';
      const w = document.createElement('i'); w.textContent = k.by ? (k.head ? ` ${wn} ✛ ` : ` ${wn} `) : 'sangramento ';
      const v = document.createElement('span'); v.className = k.v.team; v.textContent = k.v.op.name;
      d.append(by, w, v);
      return d;
    }));
  }
  updateTeamBar() {
    for (const team of ['atk', 'def']) {
      const el = $('team-' + team);
      el.replaceChildren(...this.agents.filter((a) => a.team === team).map((a) => {
        const d = document.createElement('div');
        d.className = 'tm' + (a.alive ? '' : ' dead') + (a === this.player ? ' me' : '');
        d.textContent = a.op.name.slice(0, 3);
        d.style.setProperty('--c', '#' + a.op.color.toString(16).padStart(6, '0'));
        return d;
      }));
    }
    $('score-atk').textContent = this.score.atk; $('score-def').textContent = this.score.def;
    $('round-no').textContent = 'RODADA ' + this.round;
  }
  renderSquad() {
    const el = $('squad');
    const sq = this.agents.filter((a) => a.team === this.player.team && !a.human);
    const orderName = (a) => !a.alive ? 'ABATIDO' : !a.order ? 'Plano padrão' : ({ move: 'Movendo', hold: 'Segurando', follow: 'Seguindo você', breach: 'Abrindo brecha', throw: 'Arremessando', heal: 'Curando' }[a.order.type]);
    el.replaceChildren(...sq.map((a, i) => {
      const d = document.createElement('button');
      d.className = 'sqc' + (this.cmd.sel.has(a) ? ' sel' : '') + (a.alive ? '' : ' dead');
      d.style.setProperty('--c', '#' + a.op.color.toString(16).padStart(6, '0'));
      const n = document.createElement('b'); n.textContent = `${i + 1} · ${a.op.name}`;
      const o = document.createElement('small'); o.textContent = orderName(a);
      const hp = document.createElement('div'); hp.className = 'sqhp'; hp.style.width = a.hp + '%';
      d.append(n, o, hp);
      d.onclick = (e) => { e.stopPropagation(); if (!a.alive) return; if (e.shiftKey) { this.cmd.sel.has(a) ? this.cmd.sel.delete(a) : this.cmd.sel.add(a); } else { this.cmd.sel.clear(); this.cmd.sel.add(a); } this.renderSquad(); };
      return d;
    }));
    document.querySelectorAll('#cmdmodes button').forEach((b) => b.classList.toggle('on', b.dataset.mode === this.cmd.mode));
  }
  updateHUD(realDt) {
    const p = this.player;
    // tempo / fase
    const t = Math.max(0, Math.ceil(this.phaseT));
    $('timer').textContent = `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`;
    $('phase').textContent = this.roundOver ? 'FIM DA RODADA' : this.phase === 'prep' ? 'PREPARAÇÃO' : 'AÇÃO';
    $('timer').classList.toggle('low', this.phase === 'action' && t < 30);
    // operador
    $('op-name').textContent = p.op.name;
    $('op-role').textContent = `${p.op.role} · ${p.team === 'atk' ? 'Ataque' : 'Defesa'}`;
    $('hp-num').textContent = Math.ceil(p.hp);
    $('hp-bar').style.width = p.hp + '%';
    $('hp-bar').classList.toggle('low', p.hp < 35);
    $('bleed').classList.toggle('on', p.bleed > 0 && p.alive);
    $('inj-leg').classList.toggle('on', p.injury.leg > 0);
    $('inj-arm').classList.toggle('on', p.injury.arm > 0);
    $('stamina').style.width = this.stamina * 100 + '%';
    $('ab-name').textContent = p.op.ability.name;
    $('ab-count').textContent = p.pendingCharge ? 'DETONAR' : '×' + p.charges;
    $('gd-name').textContent = { flash: 'Flashbang', frag: 'Granada de fragmentação', smoke: 'Granada de fumaça' }[p.op.gadget];
    $('gd-count').textContent = '×' + p.gadgets;
    $('bd-count').textContent = '×' + p.bandages;
    const wpn = p.weapon;
    $('w-name').textContent = wpn.w.name;
    $('w-cal').textContent = wpn.w.cal + (wpn.w.auto ? ' · AUTO' : ' · SEMI');
    $('ammo').textContent = wpn.mag;
    $('reserve').textContent = wpn.reserve;
    $('ammo').classList.toggle('low', wpn.mag <= wpn.w.mag * 0.25);
    $('reloading').classList.toggle('on', p.reloadT > 0);
    // mira
    const ch = $('crosshair');
    const spread = THREE.MathUtils.lerp(wpn.w.spread, wpn.w.ads, this.adsT) + Math.min(1, Math.hypot(p.vx, p.vz) / 3) * 0.02 + p.spreadBloom;
    const px = Math.max(3, spread / Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2)) * innerHeight / 2);
    ch.style.setProperty('--g', px.toFixed(1) + 'px');
    ch.style.opacity = this.adsT > 0.6 || !p.alive || this.cmd.t > 0.2 || p.sprinting ? 0 : 1;
    // prompt e progresso
    const pr = $('prompt');
    pr.textContent = this.canInteract && p.alive ? this.canInteract : '';
    const pb = $('progress');
    if (this.progress) { pb.classList.add('on'); pb.querySelector('i').style.width = clamp(this.progress.t, 0, 1) * 100 + '%'; pb.querySelector('span').textContent = this.progress.label; } else pb.classList.remove('on');
    // pós-processamento
    const fin = this.post.fin.uniforms;
    fin.time.value = this.time;
    fin.damage.value = Math.max(this.damageT * 0.8, p.alive ? clamp((40 - p.hp) / 40, 0, 1) * 0.5 : 0.6);
    fin.flash.value = clamp(this.flashT / 1.5, 0, 1);
    fin.command.value = this.cmd.t;
    fin.suppress.value = p.suppress;
    fin.stun.value = clamp(p.stun / 2, 0, 1);
    fin.thermal.value = p.op.id === 'nevoa' && p.alive && this.smokes.some((s) => Math.hypot(s.x - p.x, s.z - p.z) < 12) ? 1 : 0;
    // batimento quando ferido
    if (p.alive && p.hp < 35) { this.hbT = (this.hbT || 0) - realDt; if (this.hbT <= 0) { this.hbT = 0.85; this.sound.play('heartbeat', null, false, 0.5); } }
    // bússola
    const deg = ((-p.yaw * 180 / Math.PI) % 360 + 360) % 360;
    $('compass-strip').style.transform = `translateX(${-deg * 3}px)`;
    $('compass-deg').textContent = Math.round(deg) + '°';
    $('room').textContent = this.map.roomAt(p.x, p.z);
    // indicadores de dano
    this.hitDirs = (this.hitDirs || []).filter((h) => (h.t -= realDt) > 0);
    const hd = $('hitdirs');
    while (hd.children.length < this.hitDirs.length) hd.append(document.createElement('i'));
    [...hd.children].forEach((e, i) => { const h = this.hitDirs[i]; e.style.display = h ? 'block' : 'none'; if (h) { e.style.transform = `rotate(${h.a}rad)`; e.style.opacity = Math.min(1, h.t); } });
    // ecos sonoros
    this.soundRings = this.soundRings.filter((s) => (s.t -= realDt) > 0);
    const sr = $('sounds');
    while (sr.children.length < this.soundRings.length) sr.append(document.createElement('i'));
    [...sr.children].forEach((e, i) => {
      const s = this.soundRings[i];
      e.style.display = s ? 'block' : 'none';
      if (!s) return;
      const a = Math.atan2(s.x - p.x, s.z - p.z) - Math.atan2(-Math.sin(p.yaw), -Math.cos(p.yaw));
      e.className = s.kind;
      e.style.transform = `rotate(${-a}rad)`;
      e.style.opacity = Math.min(1, s.t) * (s.occ ? 0.6 : 1);
    });
    // comando
    $('cmd-energy').style.width = this.cmd.energy * 100 + '%';
    $('dead-hint').classList.toggle('on', !p.alive && !this.roundOver && this.agents.some((b) => b.alive && b.team === p.team));
    this.updateMarkers(realDt);
    this.kfT = (this.kfT || 0) + realDt;
    if (this.kfT > 1) { this.kfT = 0; const before = this.killfeed.length; this.killfeed = this.killfeed.filter((k) => (k.t -= 1) > 0); if (before !== this.killfeed.length) this.renderKillfeed(); if (this.cmd.on) this.renderSquad(); }
  }
  updateMarkers(realDt) {
    this.markers = (this.markers || []).filter((m) => (m.t -= realDt) > 0);
    const layer = $('markers');
    const items = [];
    const proj = (x, y, z) => { const v = this.v3(x, y, z).project(this.camera); return v.z < 1 ? { x: (v.x + 1) / 2 * innerWidth, y: (1 - v.y) / 2 * innerHeight } : null; };
    if (this.cmd.t > 0.4) {
      const sq = this.agents.filter((a) => a.team === this.player.team);
      for (const a of sq) {
        if (!a.alive) continue;
        const s = proj(a.x, 2.1, a.z);
        if (!s) continue;
        const idx = sq.filter((b) => !b.human).indexOf(a);
        items.push({ ...s, cls: 'mk ally' + (this.cmd.sel.has(a) ? ' sel' : '') + (a.isPlayer ? ' me' : ''), text: a.isPlayer ? 'VOCÊ' : a.human ? `${a.pname || 'Aliado'} · ${a.op.name}` : `${idx + 1} ${a.op.name}`, color: a.op.color });
        if (a.order && (a.order.type === 'move' || a.order.type === 'throw' || a.order.type === 'breach')) {
          const s2 = proj(a.order.x, 0.1, a.order.z);
          if (s2) items.push({ ...s2, cls: 'mk order', text: '◆' });
        }
      }
      const enemyTeam = this.player.team;
      for (const [, v] of this.intel[enemyTeam]) {
        const age = this.time - v.t;
        if (age > 12 || (v.agent && v.agent.alive === false)) continue;
        const s = proj(v.x, 1.2, v.z);
        if (s) items.push({ ...s, cls: 'mk enemy' + (v.noise ? ' noise' : ''), text: v.noise ? '◉ tiro' : `${v.agent.op ? v.agent.op.name : '?'} ${age < 1 ? '' : Math.floor(age) + 's'}`, op: Math.max(0.25, 1 - age / 12) });
      }
      const h = this.hostage;
      if (h.state !== 'dead' && h.state !== 'extracted') { const s = proj(h.x, 1.6, h.z); if (s) items.push({ ...s, cls: 'mk hostage', text: 'REFÉM' }); }
      const e = SPOTS.extraction; const se = proj((e.x0 + e.x1 + 1) / 2, 0.5, (e.z0 + e.z1 + 1) / 2); if (se) items.push({ ...se, cls: 'mk extract', text: 'EXTRAÇÃO' });
      for (const c of this.cameras) if (this.player.team === 'def') { const s = proj(c.x, c.y, c.z); if (s) items.push({ ...s, cls: 'mk cam', text: '◎ câmera' }); }
      for (const t of this.traps) if (this.player.team === 'def') { const s = proj(t.x, 0.2, t.z); if (s) items.push({ ...s, cls: 'mk cam', text: '✕ mina' }); }
    } else if (this.player.alive && this.player.team === 'atk' && this.phase === 'action') {
      const h = this.hostage;
      if (h.state === 'follow' && h.follower === this.player) { const e = SPOTS.extraction; const se = proj((e.x0 + e.x1 + 1) / 2, 1.5, (e.z0 + e.z1 + 1) / 2); if (se) items.push({ ...se, cls: 'mk extract', text: `EXTRAÇÃO ${Math.round(Math.hypot(3 - this.player.x, 31 - this.player.z))} m` }); }
    }
    for (const m of this.markers) { const s = proj(m.x, 0.3, m.z); if (s) items.push({ ...s, cls: 'mk ping', text: m.label }); }
    while (layer.children.length < items.length) layer.append(document.createElement('div'));
    [...layer.children].forEach((el, i) => {
      const it = items[i];
      if (!it) { el.style.display = 'none'; return; }
      el.style.display = 'block';
      el.className = it.cls;
      el.textContent = it.text;
      el.style.transform = `translate(${it.x.toFixed(0)}px, ${it.y.toFixed(0)}px)`;
      el.style.opacity = it.op ?? 1;
      if (it.color) el.style.setProperty('--c', '#' + it.color.toString(16).padStart(6, '0'));
    });
  }
}

function raySphere(ox, oy, oz, d, cx, cy, cz, r) {
  const lx = cx - ox, ly = cy - oy, lz = cz - oz;
  const tca = lx * d.x + ly * d.y + lz * d.z;
  if (tca < 0) return null;
  const d2 = lx * lx + ly * ly + lz * lz - tca * tca;
  if (d2 > r * r) return null;
  return tca - Math.sqrt(r * r - d2);
}
