// Agente (jogador ou bot): estado, movimento, hitboxes e dano.
import { WEAPONS } from './data.js';

export class Agent {
  constructor(game, op, team, slot) {
    this.game = game; this.op = op; this.team = team; this.slot = slot;
    this.id = op.id;
    this.isPlayer = false;
    this.kills = 0; this.deaths = 0; this.shots = 0; this.hits = 0;
    this.parts = null;
  }
  reset(x, z, yaw) {
    const op = this.op;
    this.x = x; this.z = z; this.yaw = yaw; this.pitch = 0;
    this.vx = 0; this.vz = 0;
    this.hp = 100; this.alive = true;
    this.crouch = false; this.crouchT = 0; this.lean = 0; this.leanT = 0;
    this.sprinting = false; this.speedNow = 0; this.walkPhase = Math.random() * 3; this.lastStep = 0;
    this.weapons = [op.primary, op.secondary].map((k) => ({ key: k, w: WEAPONS[k], mag: WEAPONS[k].mag, reserve: WEAPONS[k].mag * (WEAPONS[k].mags - 1) }));
    this.wi = 0; this.fireCD = 0; this.reloadT = 0; this.reloadTotal = 0; this.switchT = 0;
    this.charges = op.ability.charges;
    this.gadgets = op.gadget === 'frag' ? 1 : 2;
    this.bandages = 2; this.bandageT = 0;
    this.injury = { leg: 0, arm: 0 };
    this.bleed = 0;
    this.stun = 0; this.blind = 0; this.suppress = 0;
    this.reveal = { atk: 0, def: 0 };
    this.carrying = null;
    this.deathT = 0;
    this.recoil = 0; this.spreadBloom = 0;
    this.lastHitBy = null;
    this.abilityCD = 0;
    this.melee = 0;
    // bot
    this.path = null; this.pi = 0; this.repath = 0; this.target = null; this.reactT = 0; this.order = null;
    this.state = 'idle'; this.stuckT = 0; this.burst = 0; this.burstPause = 0; this.aimErr = 0.1; this.thinkT = Math.random() * 0.2;
    this.heard = null; this.tasks = []; this.taskT = 0; this.flags = {};
    if (this.parts) {
      this.parts.root.visible = !this.isPlayer;
      this.parts.root.rotation.set(0, yaw, 0);
      this.parts.root.position.set(x, 0, z);
      this.parts.setWeapon(op.primary);
      this.parts.xray.visible = false;
    }
  }
  get weapon() { return this.weapons[this.wi]; }
  get eyeY() { return 1.62 - this.crouchT * 0.55; }
  get speedMul() {
    let s = this.op.speed * (1 - this.injury.leg * 0.35);
    if (this.carrying) s *= 0.72;
    if (this.stun > 0) s *= 0.45;
    return s;
  }
  dir() {
    const cp = Math.cos(this.pitch);
    return { x: -Math.sin(this.yaw) * cp, y: Math.sin(this.pitch), z: -Math.cos(this.yaw) * cp };
  }
  // esferas de acerto [x,y,z,r,zona]
  hitSpheres() {
    const e = this.eyeY, x = this.x, z = this.z;
    if (!this.alive) return [];
    const fx = -Math.sin(this.yaw) * 0.05, fz = -Math.cos(this.yaw) * 0.05;
    const lean = this.leanT * 0.3;
    const rx = Math.cos(this.yaw) * lean, rz = -Math.sin(this.yaw) * lean;
    return [
      [x + fx + rx, e + 0.02, z + fz + rz, 0.13, 'head'],
      [x + rx * 0.6, e - 0.33, z + rz * 0.6, 0.24, 'torso'],
      [x + rx * 0.3, e - 0.66, z + rz * 0.3, 0.21, 'torso'],
      [x, (e - 0.8) * 0.62, z, 0.19, 'leg'],
      [x, Math.max(0.15, (e - 0.8) * 0.22), z, 0.16, 'leg'],
    ];
  }
  damage(amount, zone, from, dirx, dirz) {
    if (!this.alive) return false;
    const g = this.game;
    let mul = zone === 'head' ? 4 : zone === 'leg' || zone === 'arm' ? 0.75 : 1;
    if (zone !== 'head') mul *= this.op.armor;
    const dmg = amount * mul;
    this.hp -= dmg;
    this.lastHitBy = from;
    if (zone === 'leg') this.injury.leg = Math.min(1, this.injury.leg + 0.5);
    if (zone === 'arm') this.injury.arm = Math.min(1, this.injury.arm + 0.5);
    if (dmg >= 18 && zone !== 'head') this.bleed = Math.min(2.5, this.bleed + 0.6);
    if (this.isPlayer) g.onPlayerHit(dmg, dirx, dirz);
    else if (this.remote && g.net) g.net.ui(this.remote, 'onPlayerHit', [dmg, dirx, dirz]);
    else if (from && from.team !== this.team) { this.heard = { x: from.x, z: from.z, t: g.time }; this.reactT = Math.min(this.reactT, 0.15); }
    if (this.hp <= 0) { this.hp = 0; g.kill(this, from, zone === 'head'); return true; }
    return false;
  }
  heal(n) {
    this.hp = Math.min(100, this.hp + n);
    this.bleed = 0; this.injury.leg = 0; this.injury.arm = 0;
  }
}
