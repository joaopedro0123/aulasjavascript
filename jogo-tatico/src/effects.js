// Partículas, decalques, traçantes, cápsulas e destroços.
import * as THREE from 'three';

class ParticlePool {
  constructor(scene, tex, N, additive) {
    this.N = N;
    this.pos = new Float32Array(N * 3); this.vel = new Float32Array(N * 3);
    this.col = new Float32Array(N * 4); this.size = new Float32Array(N);
    this.life = new Float32Array(N); this.max = new Float32Array(N);
    this.grow = new Float32Array(N); this.grav = new Float32Array(N); this.drag = new Float32Array(N); this.a0 = new Float32Array(N);
    this.rot = new Float32Array(N);
    this.next = 0;
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3));
    g.setAttribute('color', new THREE.BufferAttribute(this.col, 4));
    g.setAttribute('size', new THREE.BufferAttribute(this.size, 1));
    g.setAttribute('rot', new THREE.BufferAttribute(this.rot, 1));
    this.mat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false,
      blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
      uniforms: { map: { value: tex }, scale: { value: 600 } },
      vertexShader: `attribute float size; attribute vec4 color; attribute float rot; varying vec4 vC; varying float vR; uniform float scale;
        void main(){ vC = color; vR = rot; vec4 mv = modelViewMatrix*vec4(position,1.); gl_PointSize = size*scale/max(0.1,-mv.z); gl_Position = projectionMatrix*mv; }`,
      fragmentShader: `uniform sampler2D map; varying vec4 vC; varying float vR;
        void main(){ vec2 p = gl_PointCoord - 0.5; float c = cos(vR), s = sin(vR); p = mat2(c,-s,s,c)*p + 0.5; vec4 t = texture2D(map, p); gl_FragColor = vec4(vC.rgb*t.rgb, vC.a*t.a); if (gl_FragColor.a < 0.003) discard; }`,
    });
    this.points = new THREE.Points(g, this.mat);
    this.points.frustumCulled = false;
    this.points.renderOrder = additive ? 11 : 10;
    scene.add(this.points);
    for (let i = 0; i < N; i++) this.pos[i * 3 + 1] = -100;
  }
  spawn(x, y, z, vx, vy, vz, life, size, grow, r, g, b, a, grav = 0, drag = 0) {
    const i = this.next; this.next = (this.next + 1) % this.N;
    this.pos.set([x, y, z], i * 3); this.vel.set([vx, vy, vz], i * 3);
    this.col.set([r, g, b, a], i * 4);
    this.life[i] = life; this.max[i] = life; this.size[i] = size; this.grow[i] = grow; this.grav[i] = grav; this.drag[i] = drag; this.a0[i] = a;
    this.rot[i] = Math.random() * 6.28;
    return i;
  }
  update(dt) {
    for (let i = 0; i < this.N; i++) {
      if (this.life[i] <= 0) continue;
      this.life[i] -= dt;
      if (this.life[i] <= 0) { this.pos[i * 3 + 1] = -100; this.col[i * 4 + 3] = 0; continue; }
      const k = i * 3, dr = Math.max(0, 1 - this.drag[i] * dt);
      this.vel[k] *= dr; this.vel[k + 1] = this.vel[k + 1] * dr - this.grav[i] * dt; this.vel[k + 2] *= dr;
      this.pos[k] += this.vel[k] * dt; this.pos[k + 1] += this.vel[k + 1] * dt; this.pos[k + 2] += this.vel[k + 2] * dt;
      if (this.pos[k + 1] < 0.01 && this.grav[i] > 0) { this.pos[k + 1] = 0.01; this.vel[k + 1] *= -0.3; this.vel[k] *= 0.6; this.vel[k + 2] *= 0.6; }
      this.size[i] += this.grow[i] * dt;
      const t = this.life[i] / this.max[i];
      this.col[i * 4 + 3] = this.a0[i] * Math.min(1, t * 3) * (t < 1 ? 1 : 1);
      this.rot[i] += dt * 0.3;
    }
    const g = this.points.geometry;
    g.attributes.position.needsUpdate = g.attributes.color.needsUpdate = g.attributes.size.needsUpdate = g.attributes.rot.needsUpdate = true;
  }
}

export class Effects {
  constructor(scene, T, M, world) {
    this.scene = scene; this.T = T; this.world = world;
    this.add = new ParticlePool(scene, T.glow, 1500, true);
    this.smoke = new ParticlePool(scene, T.smoke, 1800, false);
    this.fire = new ParticlePool(scene, T.flash, 500, true);
    // decalques
    this.decals = [];
    const dg = new THREE.PlaneGeometry(1, 1);
    this.holeMat = new THREE.MeshStandardMaterial({ map: T.bulletHole, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, roughness: 1 });
    this.bloodMat = new THREE.MeshStandardMaterial({ map: T.blood, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, roughness: 0.3 });
    this.scorchMat = new THREE.MeshBasicMaterial({ map: T.scorch, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 });
    for (let i = 0; i < 260; i++) { const m = new THREE.Mesh(dg, this.holeMat); m.visible = false; scene.add(m); this.decals.push(m); }
    this.di = 0;
    // traçantes
    this.tracers = [];
    const tg = new THREE.BoxGeometry(0.012, 0.012, 1); tg.translate(0, 0, -0.5);
    const tm = new THREE.MeshBasicMaterial({ color: 0xffd08a, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false });
    for (let i = 0; i < 40; i++) { const m = new THREE.Mesh(tg, tm.clone()); m.visible = false; scene.add(m); this.tracers.push({ m, t: 0, from: new THREE.Vector3(), to: new THREE.Vector3(), len: 0 }); }
    // clarões de boca de cano (mundo)
    this.flashes = [];
    for (let i = 0; i < 12; i++) {
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: T.flash, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
      s.visible = false; scene.add(s); this.flashes.push({ s, t: 0 });
    }
    // cápsulas
    this.shells = [];
    const sg = new THREE.CylinderGeometry(0.0045, 0.0045, 0.03, 6); sg.rotateZ(Math.PI / 2);
    const brass = new THREE.MeshStandardMaterial({ color: 0xc8a050, metalness: 1, roughness: 0.25 });
    for (let i = 0; i < 40; i++) { const m = new THREE.Mesh(sg, brass); m.visible = false; scene.add(m); this.shells.push({ m, v: new THREE.Vector3(), t: 0, w: new THREE.Vector3() }); }
    // destroços
    this.chunks = [];
    const cg = new THREE.BoxGeometry(1, 1, 1);
    for (let i = 0; i < 90; i++) { const m = new THREE.Mesh(cg, M.drywall); m.castShadow = true; m.visible = false; scene.add(m); this.chunks.push({ m, v: new THREE.Vector3(), w: new THREE.Vector3(), t: 0 }); }
    this.ci = 0; this.si = 0; this.ti = 0; this.fi = 0;
  }
  decal(p, n, kind = 'hole', size = 0.09) {
    const m = this.decals[this.di]; this.di = (this.di + 1) % this.decals.length;
    m.material = kind === 'blood' ? this.bloodMat : kind === 'scorch' ? this.scorchMat : this.holeMat;
    m.position.set(p.x + n.x * 0.006, p.y + n.y * 0.006, p.z + n.z * 0.006);
    m.lookAt(p.x + n.x, p.y + n.y, p.z + n.z);
    m.rotateZ(Math.random() * 6.28);
    m.scale.setScalar(size * (0.8 + Math.random() * 0.4));
    m.visible = true;
  }
  clearDecals() { for (const d of this.decals) d.visible = false; }
  impact(p, n, kind) {
    const sp = kind === 'metal' ? 14 : kind === 'wood' ? 4 : 8;
    for (let i = 0; i < sp; i++) {
      const v = new THREE.Vector3(n.x + (Math.random() - 0.5) * 1.4, n.y + (Math.random() - 0.5) * 1.4 + 0.3, n.z + (Math.random() - 0.5) * 1.4).multiplyScalar(2 + Math.random() * 4);
      this.add.spawn(p.x, p.y, p.z, v.x, v.y, v.z, 0.15 + Math.random() * 0.25, 0.025, -0.05, 1, 0.75, 0.4, 1, 9.8, 1);
    }
    const dustC = kind === 'wood' ? [0.45, 0.35, 0.25] : [0.55, 0.53, 0.5];
    for (let i = 0; i < 5; i++) {
      this.smoke.spawn(p.x + n.x * 0.05, p.y + n.y * 0.05, p.z + n.z * 0.05, n.x * (0.5 + Math.random()) + (Math.random() - 0.5) * 0.5, n.y * 0.5 + Math.random() * 0.4, n.z * (0.5 + Math.random()) + (Math.random() - 0.5) * 0.5, 0.7 + Math.random() * 0.6, 0.12, 0.6, dustC[0], dustC[1], dustC[2], 0.45, -0.1, 2);
    }
    for (let i = 0; i < 3; i++) this.chunk(p, n, 0.015 + Math.random() * 0.02, 1.2);
  }
  blood(p, dir) {
    for (let i = 0; i < 14; i++) {
      this.smoke.spawn(p.x, p.y, p.z, dir.x * (1 + Math.random() * 2) + (Math.random() - 0.5), dir.y + (Math.random() - 0.3), dir.z * (1 + Math.random() * 2) + (Math.random() - 0.5), 0.35 + Math.random() * 0.3, 0.08, 0.5, 0.45, 0.02, 0.02, 0.85, 3, 3);
    }
  }
  muzzle(pos, dir, big = 1) {
    const f = this.flashes[this.fi]; this.fi = (this.fi + 1) % this.flashes.length;
    f.s.position.copy(pos); f.s.scale.setScalar(0.35 * big * (0.8 + Math.random() * 0.4)); f.s.material.rotation = Math.random() * 6.28;
    f.s.visible = true; f.t = 0.045;
    for (let i = 0; i < 3; i++) this.smoke.spawn(pos.x, pos.y, pos.z, dir.x * 1.5 + (Math.random() - 0.5) * 0.3, dir.y * 1.5 + 0.3, dir.z * 1.5 + (Math.random() - 0.5) * 0.3, 0.6, 0.06, 0.5, 0.7, 0.7, 0.72, 0.18, -0.2, 2.5);
    this.world.flash(pos, 0xffb060, 18 * big, 0.06, 8);
  }
  tracer(from, to) {
    const tr = this.tracers[this.ti]; this.ti = (this.ti + 1) % this.tracers.length;
    tr.from.copy(from); tr.to.copy(to); tr.len = from.distanceTo(to); tr.t = 0;
    tr.m.position.copy(from); tr.m.lookAt(to); tr.m.visible = true;
    tr.speed = 320;
  }
  shell(pos, vel) {
    const s = this.shells[this.si]; this.si = (this.si + 1) % this.shells.length;
    s.m.position.copy(pos); s.v.copy(vel); s.w.set(Math.random() * 20, Math.random() * 20, Math.random() * 20); s.t = 2.5; s.m.visible = true; s.bounced = false;
  }
  chunk(p, n, size, speed, mat) {
    const c = this.chunks[this.ci]; this.ci = (this.ci + 1) % this.chunks.length;
    c.m.position.copy(p); c.m.scale.set(size * (0.5 + Math.random()), size * (0.5 + Math.random()), size * (0.5 + Math.random()));
    if (mat) c.m.material = mat;
    c.v.set(n.x * speed + (Math.random() - 0.5) * speed, n.y * speed + Math.random() * speed, n.z * speed + (Math.random() - 0.5) * speed);
    c.w.set(Math.random() * 10, Math.random() * 10, Math.random() * 10);
    c.t = 4; c.m.visible = true;
  }
  explosion(p, scale = 1) {
    for (let i = 0; i < 40 * scale; i++) {
      const a = Math.random() * 6.28, b = Math.random() * 3.14, s = 4 + Math.random() * 8;
      this.fire.spawn(p.x, p.y + 0.2, p.z, Math.cos(a) * Math.sin(b) * s, Math.abs(Math.cos(b)) * s * 0.7, Math.sin(a) * Math.sin(b) * s, 0.25 + Math.random() * 0.3, 0.5, 2.5, 1, 0.7, 0.35, 1, 0, 6);
    }
    for (let i = 0; i < 60 * scale; i++) {
      const a = Math.random() * 6.28, s = Math.random() * 5;
      this.add.spawn(p.x, p.y + 0.2, p.z, Math.cos(a) * s * 2, Math.random() * 7, Math.sin(a) * s * 2, 0.6 + Math.random() * 0.8, 0.03, 0, 1, 0.7, 0.3, 1, 9.8, 0.5);
    }
    for (let i = 0; i < 30 * scale; i++) {
      const a = Math.random() * 6.28, s = 0.5 + Math.random() * 2.5;
      this.smoke.spawn(p.x, p.y + 0.4, p.z, Math.cos(a) * s, 0.4 + Math.random() * 1.2, Math.sin(a) * s, 3 + Math.random() * 3, 0.8, 1.2, 0.18, 0.17, 0.16, 0.8, -0.05, 0.9);
    }
    this.world.flash(p.clone().setY(p.y + 0.6), 0xff9040, 400 * scale, 0.5, 16);
  }
  smokeCloud(p) {
    // fumaça densa de granada (emitida ao longo do tempo pelo jogo)
    for (let i = 0; i < 6; i++) {
      const a = Math.random() * 6.28, s = 0.4 + Math.random() * 1.4;
      this.smoke.spawn(p.x + (Math.random() - 0.5) * 0.4, 0.3 + Math.random() * 0.6, p.z + (Math.random() - 0.5) * 0.4, Math.cos(a) * s, 0.12 + Math.random() * 0.4, Math.sin(a) * s, 7 + Math.random() * 3, 1.3, 0.55, 0.72, 0.73, 0.75, 0.75, -0.02, 0.55);
    }
  }
  fireArea(p, r) {
    for (let i = 0; i < 3; i++) {
      const a = Math.random() * 6.28, d = Math.sqrt(Math.random()) * r;
      this.fire.spawn(p.x + Math.cos(a) * d, 0.05, p.z + Math.sin(a) * d, (Math.random() - 0.5) * 0.3, 1.2 + Math.random() * 1.5, (Math.random() - 0.5) * 0.3, 0.4 + Math.random() * 0.5, 0.35, 0.6, 1, 0.55, 0.2, 0.9, -1, 1);
    }
    if (Math.random() < 0.4) this.smoke.spawn(p.x + (Math.random() - 0.5) * r, 1.2, p.z + (Math.random() - 0.5) * r, 0, 1, 0, 2.5, 0.6, 1, 0.08, 0.07, 0.07, 0.6, -0.2, 0.5);
  }
  sparkle(p, color) {
    for (let i = 0; i < 24; i++) {
      const a = Math.random() * 6.28;
      this.add.spawn(p.x, p.y, p.z, Math.cos(a) * 3, Math.random() * 3, Math.sin(a) * 3, 0.5, 0.05, -0.05, color[0], color[1], color[2], 1, 5, 2);
    }
  }
  ring(p, color, maxR = 15) {
    // onda de varredura (pulso/sensor)
    this.rings = this.rings || [];
    const m = new THREE.Mesh(new THREE.RingGeometry(0.9, 1, 64), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false, side: THREE.DoubleSide }));
    m.rotation.x = -Math.PI / 2; m.position.set(p.x, 0.1, p.z); m.renderOrder = 998;
    this.scene.add(m);
    this.rings.push({ m, t: 0, maxR });
  }
  update(dt, camera) {
    this.add.update(dt); this.smoke.update(dt); this.fire.update(dt);
    const sc = camera ? (window.innerHeight * 0.5) / Math.tan(THREE.MathUtils.degToRad(camera.fov * 0.5)) : 600;
    this.add.mat.uniforms.scale.value = this.smoke.mat.uniforms.scale.value = this.fire.mat.uniforms.scale.value = sc * 0.5;
    for (const f of this.flashes) if (f.t > 0) { f.t -= dt; if (f.t <= 0) f.s.visible = false; }
    for (const tr of this.tracers) {
      if (!tr.m.visible) continue;
      tr.t += dt * tr.speed;
      const segLen = Math.min(3, tr.len);
      const head = Math.min(tr.len, tr.t);
      const tail = Math.max(0, head - segLen);
      tr.m.position.copy(tr.from).lerp(tr.to, tail / tr.len);
      tr.m.scale.set(1, 1, Math.max(0.01, head - tail));
      if (tr.t > tr.len + segLen) tr.m.visible = false;
    }
    for (const s of this.shells) {
      if (s.t <= 0) continue;
      s.t -= dt;
      s.v.y -= 9.8 * dt;
      s.m.position.addScaledVector(s.v, dt);
      s.m.rotation.x += s.w.x * dt; s.m.rotation.y += s.w.y * dt;
      if (s.m.position.y < 0.01) { s.m.position.y = 0.01; s.v.y *= -0.35; s.v.x *= 0.5; s.v.z *= 0.5; s.w.multiplyScalar(0.5); if (!s.bounced) { s.bounced = true; this.onShellBounce && this.onShellBounce(s.m.position); } }
      if (s.t <= 0) s.m.visible = false;
    }
    for (const c of this.chunks) {
      if (c.t <= 0) continue;
      c.t -= dt;
      c.v.y -= 9.8 * dt;
      c.m.position.addScaledVector(c.v, dt);
      c.m.rotation.x += c.w.x * dt; c.m.rotation.z += c.w.z * dt;
      const hy = c.m.scale.y * 0.5;
      if (c.m.position.y < hy) { c.m.position.y = hy; c.v.y *= -0.25; c.v.x *= 0.6; c.v.z *= 0.6; c.w.multiplyScalar(0.6); }
      if (c.t <= 0) c.m.visible = false;
    }
    if (this.rings) {
      for (let i = this.rings.length - 1; i >= 0; i--) {
        const r = this.rings[i];
        r.t += dt;
        const s = 0.5 + r.t * r.maxR;
        r.m.scale.set(s, s, s);
        r.m.material.opacity = Math.max(0, 1 - r.t);
        if (r.t > 1) { this.scene.remove(r.m); r.m.geometry.dispose(); r.m.material.dispose(); this.rings.splice(i, 1); }
      }
    }
  }
}
