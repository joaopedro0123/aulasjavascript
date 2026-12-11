// Modelos procedurais: armas reais, operadores e refém.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { camoTexture, webbingTexture } from './textures.js';
import { mergeStatic } from './merge.js';

const box = (w, h, d, m) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
const cyl = (r1, r2, h, m, seg = 12) => new THREE.Mesh(new THREE.CylinderGeometry(r1, r2, h, seg), m);

export function makeMaterials(T) {
  const M = {};
  M.gunMetal = new THREE.MeshStandardMaterial({ color: 0x2a2c30, metalness: 0.8, roughness: 0.36 });
  M.gunPoly = new THREE.MeshStandardMaterial({ color: 0x33363c, metalness: 0.15, roughness: 0.62 });
  M.gunTan = new THREE.MeshStandardMaterial({ color: 0x8f7a5a, metalness: 0.1, roughness: 0.7 });
  M.gunWorn = new THREE.MeshStandardMaterial({ color: 0x3a3b3d, metalness: 0.9, roughness: 0.3 });
  M.glassLens = new THREE.MeshPhysicalMaterial({ color: 0x223344, metalness: 0, roughness: 0.05, transmission: 0.2, transparent: true, opacity: 0.35 });
  M.reticleRed = new THREE.MeshBasicMaterial({ color: 0xff2a1a, transparent: true, opacity: 0.95, depthWrite: false });
  M.reticleHolo = new THREE.MeshBasicMaterial({ color: 0xff3b2f, transparent: true, opacity: 0.9, depthWrite: false, side: THREE.DoubleSide });
  M.light = new THREE.MeshBasicMaterial({ color: 0xfff4e0 });
  M.skin = new THREE.MeshStandardMaterial({ color: 0x8a6048, roughness: 0.6 });
  M.glove = new THREE.MeshStandardMaterial({ color: 0x1e1e1e, roughness: 0.8 });
  M.boot = new THREE.MeshStandardMaterial({ color: 0x18150f, roughness: 0.7 });
  M.balaclava = new THREE.MeshStandardMaterial({ color: 0x141414, roughness: 0.95 });
  M.camoTan = new THREE.MeshStandardMaterial({ map: T.camoTan, roughness: 0.92 });
  M.camoBlack = new THREE.MeshStandardMaterial({ map: T.camoBlack, roughness: 0.92 });
  M.camoGreen = new THREE.MeshStandardMaterial({ map: T.camoGreen, roughness: 0.92 });
  M.plateTan = new THREE.MeshStandardMaterial({ color: 0x6b5d45, roughness: 0.85 });
  M.plateBlack = new THREE.MeshStandardMaterial({ color: 0x232527, roughness: 0.85 });
  M.helmetTan = new THREE.MeshStandardMaterial({ color: 0x5b5240, roughness: 0.6, metalness: 0.1 });
  M.helmetBlack = new THREE.MeshStandardMaterial({ color: 0x1d1f21, roughness: 0.55, metalness: 0.1 });
  M.visor = new THREE.MeshPhysicalMaterial({ color: 0x111111, metalness: 0.6, roughness: 0.05, clearcoat: 1 });
  M.nvg = new THREE.MeshStandardMaterial({ color: 0x151515, metalness: 0.6, roughness: 0.4 });
  M.jeans = new THREE.MeshStandardMaterial({ color: 0x2c3e5a, roughness: 0.9 });
  M.shirt = new THREE.MeshStandardMaterial({ color: 0xc9c2b2, roughness: 0.9 });
  M.burlap = new THREE.MeshStandardMaterial({ color: 0x8a7553, roughness: 1 });
  M.rope = new THREE.MeshStandardMaterial({ color: 0xa08a60, roughness: 1 });
  return M;
}

// ---------- ARMAS ----------
export function makeWeapon(key, W, M, opts = {}) {
  const w = W[key];
  const g = new THREE.Group();
  const L = w.len;
  const body = w.key === 'SCAR' || key === 'SCAR' ? M.gunTan : M.gunPoly;
  const muzzle = new THREE.Object3D();
  const sight = new THREE.Object3D();
  let mag;
  const add = (m, x, y, z, rx = 0, ry = 0, rz = 0) => { m.position.set(x, y, z); m.rotation.set(rx, ry, rz); m.castShadow = true; g.add(m); return m; };

  if (w.type === 'pistol') {
    add(box(0.03, 0.032, 0.19, M.gunWorn), 0, 0.05, -0.06);           // ferrolho
    add(box(0.028, 0.03, 0.17, M.gunPoly), 0, 0.02, -0.05);           // armação
    add(box(0.028, 0.11, 0.045, M.gunPoly), 0, -0.04, 0.02, 0.22);    // empunhadura
    add(box(0.006, 0.01, 0.006, M.gunMetal), 0, 0.071, -0.145);       // massa
    add(box(0.02, 0.01, 0.006, M.gunMetal), 0, 0.071, 0.025);         // alça
    add(box(0.022, 0.02, 0.03, M.gunPoly), 0, 0.0, -0.02);            // guarda-mato
    mag = add(box(0.022, 0.09, 0.035, M.gunMetal), 0, -0.05, 0.025, 0.22);
    muzzle.position.set(0, 0.05, -0.16);
    sight.position.set(0, 0.077, 0);
  } else {
    const rx = L * 0.36;
    // receptor superior/inferior
    add(box(0.05, 0.06, rx, key === 'SCAR' ? M.gunTan : M.gunMetal), 0, 0.03, -0.02);
    add(box(0.044, 0.045, rx * 0.8, body), 0, -0.02, 0.0);
    // trilho picatinny
    for (let i = 0; i < 9; i++) add(box(0.03, 0.008, 0.012, M.gunMetal), 0, 0.064, -0.11 + i * 0.022);
    // guarda-mão
    const hg = L * 0.3;
    if (w.type === 'shotgun') {
      add(cyl(0.017, 0.017, L * 0.55, M.gunMetal), 0, 0.035, -rx / 2 - L * 0.27, Math.PI / 2);
      add(cyl(0.016, 0.016, L * 0.42, M.gunMetal), 0, 0.0, -rx / 2 - L * 0.2, Math.PI / 2);
      add(box(0.05, 0.05, 0.16, body), 0, 0.005, -rx / 2 - 0.12);
    } else if (!w.bullpup) {
      add(box(0.052, 0.056, hg, key === 'AK12' ? M.gunPoly : body), 0, 0.03, -rx / 2 - hg / 2);
      for (let i = 0; i < 4; i++) add(box(0.054, 0.006, 0.03, M.gunMetal), 0, 0.06, -rx / 2 - 0.03 - i * 0.06);
      add(cyl(0.011, 0.011, L * 0.22, M.gunMetal), 0, 0.035, -rx / 2 - hg - L * 0.1, Math.PI / 2);
      add(cyl(0.016, 0.014, 0.06, M.gunMetal, 8), 0, 0.035, -rx / 2 - hg - L * 0.22, Math.PI / 2); // quebra-chamas
    }
    if (w.bullpup) {
      add(box(0.06, 0.1, L * 0.9, M.gunPoly), 0, 0.0, -0.02);
      add(box(0.05, 0.02, L * 0.6, M.gunMetal), 0, 0.055, -0.04); // carregador superior P90
      add(cyl(0.01, 0.01, 0.08, M.gunMetal), 0, 0.02, -L * 0.5, Math.PI / 2);
    }
    // empunhadura
    add(box(0.035, 0.1, 0.045, M.gunPoly), 0, -0.07, 0.05, 0.3);
    add(box(0.03, 0.035, 0.05, M.gunPoly), 0, -0.035, 0.0);
    // coronha
    if (!w.bullpup) {
      if (key === 'AK12' || key === 'SAIGA') {
        add(box(0.04, 0.07, 0.22, M.gunPoly), 0, -0.01, rx / 2 + 0.12);
        add(box(0.045, 0.11, 0.03, M.gunPoly), 0, -0.02, rx / 2 + 0.23);
      } else if (key === 'VECTOR') {
        add(box(0.03, 0.04, 0.2, M.gunPoly), 0, 0.0, rx / 2 + 0.1);
        add(box(0.04, 0.1, 0.03, M.gunPoly), 0, -0.02, rx / 2 + 0.2);
      } else {
        add(cyl(0.015, 0.015, 0.16, M.gunMetal), 0, 0.02, rx / 2 + 0.08, Math.PI / 2);
        add(box(0.045, 0.08, 0.15, key === 'SCAR' ? M.gunTan : M.gunPoly), 0, 0.0, rx / 2 + 0.15);
        add(box(0.048, 0.12, 0.025, M.gunPoly), 0, -0.01, rx / 2 + 0.235);
      }
    }
    // carregador
    if (w.type === 'shotgun' && !w.curved) {
      mag = new THREE.Object3D(); g.add(mag);
    } else if (!w.bullpup) {
      const mh = w.type === 'dmr' ? 0.1 : w.type === 'smg' ? 0.14 : 0.16;
      mag = add(box(0.026, mh, w.type === 'smg' ? 0.03 : 0.06, M.gunMetal), 0, -0.045 - mh / 2, -0.07, w.curved ? -0.35 : -0.1);
      if (key === 'VECTOR') mag.position.z = 0.0;
    } else {
      mag = new THREE.Object3D(); g.add(mag);
    }
    // lanterna tática
    add(cyl(0.012, 0.012, 0.09, M.gunMetal), 0.035, 0.03, -rx / 2 - 0.1, Math.PI / 2);
    const lens = add(cyl(0.011, 0.011, 0.004, M.light), 0.035, 0.03, -rx / 2 - 0.147, Math.PI / 2);
    lens.castShadow = false;
    // mira
    const sy = w.bullpup ? 0.1 : 0.075;
    if (w.optic === 'holo') {
      add(box(0.045, 0.006, 0.07, M.gunMetal), 0, 0.068, -0.03);
      add(box(0.006, 0.05, 0.07, M.gunMetal), 0.022, 0.095, -0.03);
      add(box(0.006, 0.05, 0.07, M.gunMetal), -0.022, 0.095, -0.03);
      add(box(0.045, 0.008, 0.07, M.gunMetal), 0, 0.122, -0.03);
      const ret = new THREE.Mesh(new THREE.RingGeometry(0.0045, 0.0055, 24), M.reticleHolo);
      ret.position.set(0, 0.095, -0.06); g.add(ret);
      const dot = new THREE.Mesh(new THREE.CircleGeometry(0.0009, 10), M.reticleHolo);
      dot.position.set(0, 0.095, -0.0605); g.add(dot);
      add(box(0.036, 0.04, 0.003, M.glassLens), 0, 0.095, -0.064);
      sight.position.set(0, 0.095, 0);
    } else if (w.optic === 'reddot' || w.optic === 'acog') {
      const len = w.optic === 'acog' ? 0.14 : 0.06;
      const r = w.optic === 'acog' ? 0.019 : 0.018;
      add(box(0.03, 0.02, 0.04, M.gunMetal), 0, 0.075, -0.03);
      const tube = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 16, 1, true), M.gunMetal);
      tube.material = M.gunMetal; tube.rotation.x = Math.PI / 2; tube.position.set(0, 0.098, -0.03);
      const tubeOuter = new THREE.Mesh(new THREE.CylinderGeometry(r + 0.003, r + 0.003, len, 16, 1, true), M.gunMetal);
      tubeOuter.rotation.x = Math.PI / 2; tubeOuter.position.copy(tube.position);
      tube.material = M.gunMetal.clone(); tube.material.side = THREE.BackSide;
      g.add(tube, tubeOuter);
      if (w.optic === 'acog') {
        const ch = new THREE.Mesh(new THREE.ConeGeometry(0.0012, 0.003, 3), M.reticleRed);
        ch.position.set(0, 0.0975, -0.08); g.add(ch);
        const lens2 = box(0.03, 0.03, 0.002, M.glassLens); lens2.position.set(0, 0.098, -0.1); g.add(lens2);
      } else {
        const dot = new THREE.Mesh(new THREE.CircleGeometry(0.0011, 10), M.reticleRed);
        dot.position.set(0, 0.098, -0.055); g.add(dot);
      }
      sight.position.set(0, 0.098, 0);
    } else {
      // ghost ring / alça e massa
      add(box(0.006, 0.03, 0.006, M.gunMetal), 0, 0.085, -L * 0.6);
      add(new THREE.Mesh(new THREE.TorusGeometry(0.008, 0.002, 6, 16), M.gunMetal), 0, 0.085, 0.0);
      sight.position.set(0, 0.085, 0);
    }
    muzzle.position.set(0, 0.035, -rx / 2 - (w.bullpup ? L * 0.55 : hg + L * 0.26));
    if (w.type === 'shotgun') muzzle.position.z = -rx / 2 - L * 0.55;
    void sy;
  }
  g.add(muzzle, sight);
  g.traverse((o) => { if (o.isMesh) o.receiveShadow = !opts.view; });
  return { group: g, muzzle, sight, mag, magHome: mag ? mag.position.clone() : null };
}

// Braços em primeira pessoa
export function makeViewArms(M, sleeveMat, O = null) {
  const g = new THREE.Group();
  const glove = O ? O.glove : M.glove, knuckle = O ? O.knuckle : M.glove;
  const dirUp = new THREE.Vector3(0, 1, 0);
  const orient = (m, a, b) => { m.quaternion.setFromUnitVectors(dirUp, new THREE.Vector3().subVectors(b, a).normalize()); };
  const limb = (a, b, r, mat) => {
    const d = new THREE.Vector3().subVectors(b, a);
    const m = new THREE.Mesh(new THREE.CapsuleGeometry(r, d.length(), 4, 12), mat);
    m.position.copy(a).addScaledVector(d, 0.5);
    orient(m, a, b);
    g.add(m);
    return m;
  };
  const at = (geo, mat, a, b, t) => { const m = new THREE.Mesh(geo, mat); m.position.copy(a).lerp(b, t); orient(m, a, b); g.add(m); return m; };
  // mão direita na empunhadura, esquerda no guarda-mão
  const rA = new THREE.Vector3(0.2, -0.28, 0.35), rW = new THREE.Vector3(0.06, -0.12, 0.12), rH = new THREE.Vector3(0.0, -0.07, 0.04);
  const lA = new THREE.Vector3(-0.22, -0.3, 0.2), lW = new THREE.Vector3(-0.08, -0.12, -0.12), lH = new THREE.Vector3(-0.015, -0.02, -0.25);
  limb(rA, rW, 0.045, sleeveMat); limb(lA, lW, 0.045, sleeveMat);
  // punho da manga com elástico
  at(new THREE.CylinderGeometry(0.05, 0.048, 0.04, 14), sleeveMat, rA, rW, 0.93);
  at(new THREE.CylinderGeometry(0.05, 0.048, 0.04, 14), sleeveMat, lA, lW, 0.93);
  limb(rW, rH, 0.036, glove); limb(lW, lH, 0.036, glove);
  const hr = new THREE.Mesh(new RoundedBoxGeometry(0.055, 0.075, 0.085, 1, 0.018), glove); hr.position.set(0, -0.06, 0.04); g.add(hr);
  const hl = new THREE.Mesh(new RoundedBoxGeometry(0.075, 0.05, 0.095, 1, 0.016), glove); hl.position.set(-0.01, -0.005, -0.27); g.add(hl);
  // proteção dos nós dos dedos, polegar e costura
  const kr = new THREE.Mesh(new RoundedBoxGeometry(0.06, 0.03, 0.05, 1, 0.01), knuckle); kr.position.set(0.024, -0.04, 0.03); g.add(kr);
  const kl = new THREE.Mesh(new RoundedBoxGeometry(0.07, 0.02, 0.06, 1, 0.008), knuckle); kl.position.set(-0.01, 0.022, -0.27); g.add(kl);
  const th = new THREE.Mesh(new THREE.CapsuleGeometry(0.013, 0.05, 3, 8), glove); th.position.set(-0.045, 0.0, -0.24); th.rotation.set(1.2, 0, 0.4); g.add(th);
  // relógio tático no pulso esquerdo
  const watch = at(new THREE.CylinderGeometry(0.041, 0.041, 0.025, 14), M.gunPoly, lW, lH, 0.12);
  void watch;
  g.traverse((o) => { if (o.isMesh) o.castShadow = false; });
  return g;
}

// ---------- OPERADORES ----------
const std = (o) => new THREE.MeshStandardMaterial(o);
const RB = (w, h, d, r = 0.012) => (Math.min(w, h, d) < 0.025 || r < 0.006 ? new THREE.BoxGeometry(w, h, d) : new RoundedBoxGeometry(w, h, d, 1, Math.max(0.001, Math.min(r, w / 2 - 0.001, h / 2 - 0.001, d / 2 - 0.001))));
const shadowSize = (geo) => { if (!geo.boundingSphere) geo.computeBoundingSphere(); return geo.boundingSphere.radius; };
// Materiais exclusivos de cada operador (camuflagem real, colete com MOLLE, pele, botas e luvas)
export function opMaterials(op, team, M) {
  M._op = M._op || {};
  if (M._op[op.id]) return M._op[op.id];
  const L = op.look || {};
  const atk = team === 'atk';
  const tex = L.camo ? camoTexture(L.camo, L.cols, op.id.length * 31 + op.id.charCodeAt(0)) : null;
  const camo = tex ? std({ map: tex.map, normalMap: tex.normalMap, normalScale: new THREE.Vector2(0.6, 0.6), roughness: 0.93 }) : (atk ? M.camoTan : M.camoBlack);
  const pants = L.pants === 'solid' ? std({ color: new THREE.Color(`rgb(${L.cols[3].join(',')})`), roughness: 0.92, normalMap: tex?.normalMap }) : camo;
  const web = webbingTexture();
  const vestColor = L.vestCol ?? (atk ? 0x6b5d45 : 0x232527);
  const vest = std({ color: vestColor, roughness: 0.86, map: web.map, normalMap: web.normalMap, normalScale: new THREE.Vector2(0.8, 0.8) });
  const pouch = std({ color: vestColor, roughness: 0.84, normalMap: tex?.normalMap, normalScale: new THREE.Vector2(0.35, 0.35) });
  const strap = std({ color: new THREE.Color(vestColor).multiplyScalar(0.62), roughness: 0.9, map: web.map });
  const headMat = std({ color: L.headCol ?? (atk ? 0x5b5240 : 0x1d1f21), roughness: L.head === 'boonie' || L.head === 'beanie' || L.head === 'hood' || L.head === 'shemagh' ? 0.95 : 0.55, metalness: 0.05, normalMap: L.head === 'boonie' || L.head === 'beanie' || L.head === 'hood' ? tex?.normalMap : null });
  const skin = std({ color: L.skin ?? 0x8a6048, roughness: 0.55 });
  const lip = std({ color: new THREE.Color(L.skin ?? 0x8a6048).multiplyScalar(0.7), roughness: 0.5 });
  const hair = std({ color: 0x1a1410, roughness: 0.9 });
  const accent = std({ color: op.color, emissive: op.color, emissiveIntensity: 0.35, roughness: 0.5 });
  const glow = new THREE.MeshBasicMaterial({ color: op.color });
  const desert = ['multicam', 'tiger', 'woodland'].includes(L.camo) && atk && L.cols && L.cols[0][0] > 80;
  const boot = std({ color: desert ? 0x6a553b : atk ? 0x3b3226 : 0x141312, roughness: 0.78 });
  const sole = std({ color: 0x0c0c0c, roughness: 0.95 });
  const glove = std({ color: desert ? 0x5a4a36 : atk ? 0x2e2a24 : 0x161616, roughness: 0.82 });
  const knuckle = std({ color: 0x0f0f0f, roughness: 0.6 });
  return (M._op[op.id] = { camo, pants, vest, pouch, strap, headMat, skin, lip, hair, accent, glow, boot, sole, glove, knuckle, L });
}

export function makeSoldier(op, team, M, W) {
  const atk = team === 'atk';
  const O = opMaterials(op, team, M);
  const L = O.L;
  const camo = O.camo, plate = O.vest, accent = O.accent, pouch = O.pouch, strap = O.strap;
  const root = new THREE.Group();
  const body = new THREE.Group(); root.add(body);
  const b = L.build || 1;
  body.scale.set(b, 1 + (b - 1) * 0.25, b);
  const hips = new THREE.Group(); hips.position.y = 0.95; body.add(hips);
  const parts = { root, hips, body };
  const mk = (geo, mat, parent, x, y, z, rx = 0, ry = 0, rz = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.set(rx, ry, rz); m.castShadow = shadowSize(geo) > 0.06; m.receiveShadow = true; parent.add(m); return m; };
  const grp = (parent, x, y, z) => { const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); return g; };
  const B = RB;
  const Cap = (r, l, s = 8) => new THREE.CapsuleGeometry(r, l, 3, s);
  const Sph = (r, ws = 12, hs = 8, ...a) => new THREE.SphereGeometry(r, ws, hs, ...a);
  const Cyl = (r1, r2, h, s = 12, open = false) => new THREE.CylinderGeometry(r1, r2, h, s, 1, open);
  const vest = L.vest || 'plate';
  const G = L.gear || [];
  // ---------- quadril + cinto de combate ----------
  mk(Cap(0.1, 0.16, 12), O.pants, hips, 0, 0, 0, 0, 0, Math.PI / 2).scale.set(1, 1, 1.05);
  mk(B(0.39, 0.075, 0.26, 0.03), strap, hips, 0, 0.07, 0);
  mk(B(0.07, 0.05, 0.02, 0.006), M.gunMetal, hips, 0, 0.07, -0.135); // fivela
  mk(B(0.13, 0.1, 0.07, 0.02), pouch, hips, 0.02, 0.03, 0.15); // IFAK
  mk(B(0.1, 0.015, 0.075, 0.005), accent, hips, 0.02, 0.085, 0.15);
  for (const sx of [-1, 1]) mk(B(0.045, 0.1, 0.06, 0.012), pouch, hips, sx * 0.17, 0.03, -0.09); // porta-carregadores de pistola
  mk(B(0.12, 0.14, 0.09, 0.03), pouch, hips, -0.15, -0.02, 0.1); // bolsa de descarte
  // ---------- pernas (coxa > canela > pé articulados) ----------
  const leg = (side) => {
    const thigh = grp(hips, side * 0.1, -0.05, 0);
    mk(Sph(0.085), O.pants, thigh, 0, 0, 0);
    mk(Cap(0.08, 0.3), O.pants, thigh, 0, -0.21, 0);
    mk(B(0.04, 0.13, 0.12, 0.012), O.pants, thigh, side * 0.078, -0.24, 0); // bolso cargo
    mk(B(0.046, 0.035, 0.13, 0.01), O.pants, thigh, side * 0.08, -0.17, 0);
    const shin = grp(thigh, 0, -0.44, 0);
    mk(Sph(0.07), O.pants, shin, 0, 0, 0);
    mk(Cap(0.066, 0.26), O.pants, shin, 0, -0.17, 0);
    if (vest === 'heavy') { mk(B(0.14, 0.28, 0.08, 0.03), plate, shin, 0, -0.14, -0.05); mk(B(0.16, 0.22, 0.09, 0.03), plate, thigh, 0, -0.2, -0.06); }
    const kp = mk(Sph(0.072, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), M.gunPoly, shin, 0, 0.0, -0.035, -Math.PI / 2); kp.scale.set(1.05, 0.9, 1.35); // joelheira
    mk(new THREE.TorusGeometry(0.07, 0.009, 4, 14), strap, shin, 0, -0.06, 0, Math.PI / 2);
    mk(Cyl(0.073, 0.07, 0.15), O.boot, shin, 0, -0.32, 0); // cano da bota
    mk(new THREE.TorusGeometry(0.073, 0.007, 4, 14), O.sole, shin, 0, -0.25, 0, Math.PI / 2);
    const foot = grp(shin, 0, -0.38, 0);
    mk(B(0.105, 0.09, 0.25, 0.035), O.boot, foot, 0, -0.03, -0.05);
    mk(B(0.115, 0.032, 0.275, 0.012), O.sole, foot, 0, -0.085, -0.052);
    mk(B(0.05, 0.012, 0.11, 0.004), O.sole, foot, 0, 0.012, -0.085, -0.28); // cadarço
    if (side > 0) { // coldre de perna
      mk(B(0.03, 0.2, 0.11, 0.01), M.gunPoly, thigh, 0.1, -0.16, 0.01);
      mk(B(0.032, 0.08, 0.045, 0.01), M.gunPoly, thigh, 0.105, -0.02, 0.03, 0.3);
      for (const y of [-0.12, -0.24]) mk(new THREE.TorusGeometry(0.084, 0.008, 4, 14), strap, thigh, 0, y, 0, Math.PI / 2);
    }
    if (side < 0 && G.includes('pouchL')) mk(B(0.05, 0.12, 0.1, 0.015), pouch, thigh, -0.09, -0.16, 0);
    return { thigh, shin, foot };
  };
  const Lg = leg(-1), Rg = leg(1);
  Object.assign(parts, { thighL: Lg.thigh, shinL: Lg.shin, footL: Lg.foot, thighR: Rg.thigh, shinR: Rg.shin, footR: Rg.foot });
  // ---------- tronco ----------
  const torso = new THREE.Group(); torso.position.y = 0.08; hips.add(torso); parts.torso = torso;
  mk(Cap(0.17, 0.3, 14), camo, torso, 0, 0.25, 0).scale.set(1.05, 1, 0.75);
  mk(new THREE.TorusGeometry(0.075, 0.022, 6, 16), camo, torso, 0, 0.54, 0.005, Math.PI / 2); // gola
  const back = vest === 'heavy' ? 0.17 : 0.14;
  const magPouches = (n, y, z, flap = true) => {
    for (let i = 0; i < n; i++) {
      const x = (i - (n - 1) / 2) * 0.095;
      mk(B(0.085, 0.13, 0.065, 0.015), pouch, torso, x, y, z);
      if (flap) mk(B(0.09, 0.03, 0.072, 0.01), pouch, torso, x, y + 0.07, z - 0.003);
      else mk(B(0.06, 0.04, 0.03, 0.006), M.gunPoly, torso, x, y + 0.08, z + 0.005); // ponta do carregador
    }
  };
  if (vest === 'heavy') {
    mk(B(0.42, 0.44, 0.1, 0.03), plate, torso, 0, 0.3, -0.11);
    mk(B(0.42, 0.46, 0.1, 0.03), plate, torso, 0, 0.3, 0.11);
    for (const sx of [-1, 1]) mk(B(0.08, 0.36, 0.26, 0.03), plate, torso, sx * 0.2, 0.27, 0);
    mk(B(0.3, 0.17, 0.06, 0.02), plate, torso, 0, 0.05, -0.16); // proteção de virilha
    for (const sx of [-1, 1]) { const sh = mk(Sph(0.125, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), plate, torso, sx * 0.25, 0.47, 0); sh.scale.set(1, 0.8, 1.15); mk(new THREE.TorusGeometry(0.12, 0.01, 4, 16), strap, torso, sx * 0.25, 0.47, 0, Math.PI / 2); }
    mk(B(0.34, 0.08, 0.3, 0.03), plate, torso, 0, 0.53, 0); // colar balístico
    magPouches(3, 0.2, -0.185);
  } else if (vest === 'rig') {
    mk(B(0.37, 0.17, 0.08, 0.025), plate, torso, 0, 0.2, -0.1); // chest rig baixo
    for (const sx of [-1, 1]) mk(B(0.05, 0.32, 0.27, 0.01), strap, torso, sx * 0.12, 0.39, 0);
    const xs = mk(B(0.05, 0.42, 0.02, 0.008), strap, torso, 0, 0.32, 0.145, 0, 0, 0.6); mk(B(0.05, 0.42, 0.02, 0.008), strap, torso, 0, 0.32, 0.146, 0, 0, -0.6); xs.name = 'x';
    magPouches(4, 0.24, -0.15, false);
  } else if (vest === 'medic') {
    mk(B(0.38, 0.36, 0.08, 0.025), plate, torso, 0, 0.31, -0.11);
    mk(B(0.38, 0.38, 0.08, 0.025), plate, torso, 0, 0.31, 0.11);
    for (const sx of [-1, 1]) mk(B(0.06, 0.2, 0.2, 0.02), strap, torso, sx * 0.185, 0.24, 0);
    const white = std({ color: 0xe8e8e8, roughness: 0.7 }), red = std({ color: 0xd01818, emissive: 0x400000, roughness: 0.6 });
    mk(B(0.12, 0.12, 0.012, 0.004), white, torso, -0.09, 0.38, -0.156);
    mk(B(0.08, 0.025, 0.012), red, torso, -0.09, 0.38, -0.163);
    mk(B(0.025, 0.08, 0.012), red, torso, -0.09, 0.38, -0.163);
    mk(Cyl(0.018, 0.018, 0.12, 8), std({ color: 0x111111, roughness: 0.6 }), torso, 0.12, 0.42, -0.16, 0, 0, 0.3); // torniquete
    magPouches(2, 0.22, -0.17);
  } else {
    mk(B(0.37, 0.37, 0.08, 0.025), plate, torso, 0, 0.31, -0.11); // placa frontal
    mk(B(0.37, 0.39, 0.08, 0.025), plate, torso, 0, 0.31, 0.11); // placa traseira
    for (const sx of [-1, 1]) mk(B(0.06, 0.2, 0.2, 0.02), strap, torso, sx * 0.185, 0.24, 0); // faixa lateral
    magPouches(3, 0.21, -0.17);
    mk(B(0.2, 0.09, 0.035, 0.012), pouch, torso, 0, 0.37, -0.165); // painel administrativo
  }
  if (vest !== 'rig') for (const sx of [-1, 1]) { mk(B(0.08, 0.035, 0.26, 0.012), strap, torso, sx * 0.11, 0.5, 0); mk(B(0.085, 0.04, 0.1, 0.015), pouch, torso, sx * 0.11, 0.51, -0.05); } // alças com almofada
  // rádio lateral + cabo + PTT
  const radio = mk(B(0.065, 0.15, 0.05, 0.012), M.gunPoly, torso, -0.2, 0.33, 0.06);
  radio.add(new THREE.Mesh(Cyl(0.005, 0.004, 0.32, 6), M.gunPoly)).position.y = 0.22;
  mk(new THREE.TorusGeometry(0.1, 0.006, 4, 12, Math.PI * 0.8), M.gunPoly, torso, -0.14, 0.4, -0.06, 0, 1.2, 0.4);
  mk(B(0.04, 0.05, 0.025, 0.008), M.gunPoly, torso, -0.08, 0.45, -0.165);
  mk(B(0.1, 0.06, 0.012, 0.004), accent, torso, 0.1, 0.44, vest === 'heavy' ? -0.165 : vest === 'rig' ? -0.12 : -0.156); // emblema do operador
  // ---------- equipamento exclusivo nas costas / cintura ----------
  if (G.includes('charges')) { // cargas de brecha
    for (let i = 0; i < 2; i++) { mk(B(0.27, 0.12, 0.07, 0.02), std({ color: 0x55603a, roughness: 0.8 }), torso, 0, 0.22 + i * 0.15, back + 0.06); mk(B(0.03, 0.03, 0.02), accent, torso, 0.09, 0.22 + i * 0.15, back + 0.1); mk(Cyl(0.006, 0.006, 0.2, 6), std({ color: 0xc8a020 }), torso, -0.05, 0.22 + i * 0.15, back + 0.1, 0, 0, Math.PI / 2); }
  } else if (G.includes('plates')) { // placas de reforço
    for (let i = 0; i < 3; i++) mk(B(0.34, 0.44, 0.02, 0.006), M.gunWorn, torso, 0, 0.3, back + 0.04 + i * 0.025);
    mk(B(0.36, 0.04, 0.1, 0.01), M.gunPoly, torso, 0, 0.53, back + 0.06);
    for (const sx of [-1, 1]) mk(B(0.02, 0.46, 0.1, 0.005), strap, torso, sx * 0.16, 0.3, back + 0.07);
  } else if (G.includes('medpack')) {
    mk(B(0.27, 0.32, 0.15, 0.04), std({ color: 0x2a3140, roughness: 0.9 }), torso, 0, 0.3, back + 0.08);
    mk(B(0.1, 0.03, 0.01), std({ color: 0xd01818 }), torso, 0, 0.36, back + 0.16); mk(B(0.03, 0.1, 0.01), std({ color: 0xd01818 }), torso, 0, 0.36, back + 0.16);
    for (const sx of [-1, 1]) mk(B(0.06, 0.2, 0.06, 0.02), std({ color: 0x2a3140, roughness: 0.9 }), torso, sx * 0.17, 0.26, back + 0.08);
  } else if (G.includes('fueltank')) { // tanque de combustível
    const tankM = std({ color: 0x8a2a14, roughness: 0.45, metalness: 0.5 });
    for (const sx of [-1, 1]) { mk(Cap(0.065, 0.32, 14), tankM, torso, sx * 0.075, 0.3, back + 0.08); mk(Cyl(0.02, 0.02, 0.04, 8), M.gunMetal, torso, sx * 0.075, 0.53, back + 0.08); }
    mk(new THREE.TorusGeometry(0.075, 0.012, 6, 14, Math.PI), M.gunMetal, torso, 0, 0.53, back + 0.08, 0, 0, 0);
    const hose = mk(new THREE.TorusGeometry(0.16, 0.014, 6, 16, Math.PI * 0.8), M.gunPoly, torso, 0.16, 0.22, back - 0.02, 0, Math.PI / 2, 0);
    hose.scale.set(1, 1.2, 1);
    for (let i = 0; i < 2; i++) mk(B(0.3, 0.03, 0.17, 0.01), strap, torso, 0, 0.18 + i * 0.25, back + 0.08);
  } else if (G.includes('backpack')) {
    mk(B(0.31, 0.35, 0.17, 0.05), pouch, torso, 0, 0.3, back + 0.08);
    mk(B(0.27, 0.11, 0.07, 0.03), pouch, torso, 0, 0.16, back + 0.18);
    mk(B(0.33, 0.02, 0.19, 0.008), strap, torso, 0, 0.38, back + 0.08);
  } else if (G.includes('dish')) { // sensor de batimentos
    mk(B(0.23, 0.27, 0.12, 0.03), pouch, torso, 0, 0.3, back + 0.06);
    const dish = mk(Sph(0.11, 16, 8, 0, Math.PI * 2, 0, Math.PI * 0.35), M.gunWorn, torso, 0.14, 0.62, back + 0.04, -0.6, 0, 0.3);
    mk(Cyl(0.008, 0.008, 0.2, 6), M.gunMetal, torso, 0.13, 0.5, back + 0.05, -0.3, 0, 0.2);
    mk(Sph(0.018, 8, 6), O.glow, torso, 0.14, 0.6, back + 0.06);
  } else if (G.includes('sensors')) { // estacas sísmicas
    mk(B(0.23, 0.25, 0.1, 0.03), pouch, torso, 0, 0.3, back + 0.05);
    for (let i = 0; i < 3; i++) { mk(Cyl(0.014, 0.004, 0.32, 6), M.gunMetal, torso, -0.07 + i * 0.07, 0.38, back + 0.1, 0.15); mk(Sph(0.016, 6, 4), O.glow, torso, -0.07 + i * 0.07, 0.55, back + 0.12); }
  } else if (!G.includes('ghillie')) {
    mk(B(0.21, 0.23, 0.1, 0.03), pouch, torso, 0, 0.3, back + 0.05); // mochila de hidratação
    mk(Cyl(0.006, 0.006, 0.25, 6), M.gunPoly, torso, 0.12, 0.42, back - 0.04, 0.3, 0, 0.2);
  }
  if (G.includes('antenna')) {
    const ant = mk(Cyl(0.005, 0.003, 0.7, 6), M.gunPoly, torso, -0.12, 0.75, back + 0.03);
    mk(Sph(0.012, 6, 4), O.glow, ant, 0, 0.36, 0);
  }
  if (G.includes('tablet')) { mk(B(0.17, 0.12, 0.015, 0.006), M.gunPoly, torso, 0, 0.19, -0.2, -0.5); mk(new THREE.PlaneGeometry(0.15, 0.1), std({ color: 0x0a1a1a, emissive: op.color, emissiveIntensity: 0.6 }), torso, 0, 0.192, -0.209, -0.5 - Math.PI, 0, Math.PI); }
  if (G.includes('canisters')) for (let i = 0; i < 3; i++) { mk(Cyl(0.03, 0.03, 0.11, 10), std({ color: 0x5d6470, roughness: 0.5, metalness: 0.4 }), hips, -0.14 + i * 0.07, 0.02, -0.13); mk(Cyl(0.012, 0.012, 0.03, 6), M.gunMetal, hips, -0.14 + i * 0.07, 0.09, -0.13); }
  if (G.includes('mines')) for (let i = 0; i < 2; i++) { mk(Cyl(0.06, 0.06, 0.03, 14), M.gunPoly, hips, -0.19 + i * 0.38, 0.0, 0.06, 0, 0, Math.PI / 2); mk(Sph(0.01, 6, 4), M.ledRed || accent, hips, -0.205 + i * 0.41, 0.0, 0.06); }
  if (G.includes('toolbelt')) { mk(B(0.08, 0.12, 0.06, 0.015), pouch, hips, -0.17, -0.02, -0.06); mk(Cyl(0.012, 0.012, 0.3, 6), M.gunWorn, hips, 0.18, -0.05, 0.06, 0, 0, 0.1); mk(B(0.05, 0.03, 0.08, 0.005), M.gunWorn, hips, 0.18, 0.1, 0.06); }
  if (G.includes('ghillie')) { // tiras de ghillie nos ombros
    const gm = std({ color: 0x6e5f3e, roughness: 1, side: THREE.DoubleSide });
    const gm2 = std({ color: 0x4f4a2e, roughness: 1, side: THREE.DoubleSide });
    for (let i = 0; i < 22; i++) { const a = (i / 22) * Math.PI * 2; mk(new THREE.PlaneGeometry(0.05, 0.22 + (i % 3) * 0.06), i % 2 ? gm : gm2, torso, Math.cos(a) * 0.21, 0.44, Math.sin(a) * 0.16 + 0.03, 0.3 * Math.sin(a), a, 0.2); }
  }
  // braçadeira do time
  const band = std({ color: atk ? 0x2a7cff : 0xd12a2a, emissive: atk ? 0x0a2a88 : 0x550000, emissiveIntensity: 0.6 });
  // ---------- cabeça ----------
  const head = new THREE.Group(); head.position.y = 0.6; torso.add(head); parts.head = head;
  const hm = O.headMat, face = L.face || 'balaclava', hg = L.head || 'helmet';
  const covered = face === 'balaclava' || face === 'skull' || face === 'gasmask';
  const faceMat = covered ? M.balaclava : O.skin;
  mk(Sph(0.105, 14, 10), faceMat, head, 0, 0.045, 0).scale.set(0.94, 1.08, 1.02);
  mk(Sph(0.08, 14, 10), faceMat, head, 0, -0.015, -0.025).scale.set(1, 0.85, 1.05); // mandíbula
  mk(Cyl(0.055, 0.065, 0.12, 12), faceMat, head, 0, -0.07, 0.005); // pescoço
  if (!['hood', 'shemagh', 'gasmask'].includes(hg) && !['helmet', 'nvg', 'faceshield', 'cap'].includes(hg)) for (const sx of [-1, 1]) mk(Sph(0.028, 8, 6), faceMat, head, sx * 0.1, 0.035, 0.01).scale.set(0.45, 1, 0.75); // orelhas
  if (!covered) {
    mk(B(0.024, 0.045, 0.035, 0.01), O.skin, head, 0, 0.03, -0.103, 0.25); // nariz
    mk(B(0.042, 0.008, 0.012, 0.003), O.lip, head, 0, -0.022, -0.098); // boca
    if (face === 'bare') {
      for (const sx of [-1, 1]) { mk(Sph(0.012, 8, 6), M.balaclava, head, sx * 0.035, 0.058, -0.093); mk(B(0.04, 0.009, 0.014, 0.003), O.hair, head, sx * 0.036, 0.077, -0.097, 0, 0, -sx * 0.12); }
      mk(Sph(0.08, 12, 8, 0, Math.PI * 2, Math.PI * 0.55, Math.PI * 0.35), O.hair, head, 0, -0.012, -0.027).scale.set(1.04, 0.9, 1.08); // barba curta
    }
  }
  if (face === 'paint') { // pintura facial
    const pm = std({ color: 0x232a18, roughness: 0.9 });
    mk(B(0.19, 0.035, 0.03, 0.01), pm, head, 0, 0.05, -0.088);
    mk(B(0.03, 0.1, 0.03, 0.01), pm, head, 0.06, 0.0, -0.088); mk(B(0.03, 0.1, 0.03, 0.01), pm, head, -0.06, 0.0, -0.088);
    mk(B(0.15, 0.03, 0.03, 0.01), M.visor, head, 0, 0.06, -0.097); // óculos de tiro
  }
  if (face === 'balaclava') { mk(B(0.17, 0.045, 0.04, 0.015), O.skin, head, 0, 0.058, -0.088); mk(B(0.16, 0.035, 0.03, 0.01), M.visor, head, 0, 0.06, -0.1); }
  if (face === 'goggles') {
    mk(B(0.19, 0.06, 0.06, 0.02), M.gunPoly, head, 0, 0.06, -0.08);
    const lens = std({ color: 0x111111, emissive: op.color, emissiveIntensity: 0.25, metalness: 0.7, roughness: 0.1 });
    mk(B(0.075, 0.045, 0.01, 0.004), lens, head, 0.045, 0.06, -0.112); mk(B(0.075, 0.045, 0.01, 0.004), lens, head, -0.045, 0.06, -0.112);
    mk(new THREE.TorusGeometry(0.108, 0.01, 6, 20), strap, head, 0, 0.06, 0, Math.PI / 2);
  }
  if (face === 'thermal') { // visor térmico monocular
    mk(B(0.17, 0.05, 0.04, 0.015), M.visor, head, 0, 0.06, -0.09);
    const tube = mk(Cyl(0.022, 0.026, 0.09, 12), M.nvg, head, 0.04, 0.07, -0.14, Math.PI / 2);
    mk(new THREE.CircleGeometry(0.02, 12), O.glow, tube, 0, -0.046, 0, Math.PI / 2);
    mk(B(0.02, 0.06, 0.02, 0.005), M.nvg, head, 0.04, 0.11, -0.12);
  }
  if (face === 'gasmask') {
    const gm = std({ color: 0x1c1c1c, roughness: 0.6 });
    mk(Sph(0.112, 16, 10, 0, Math.PI * 2, Math.PI * 0.3, Math.PI * 0.5), gm, head, 0, 0.03, -0.012).scale.set(1, 1, 1.12);
    const lensM = std({ color: 0x331208, emissive: 0xff5a10, emissiveIntensity: 0.35, metalness: 0.6, roughness: 0.1 });
    for (const sx of [-1, 1]) { mk(Cyl(0.033, 0.033, 0.02, 14), lensM, head, sx * 0.045, 0.065, -0.1, Math.PI / 2); mk(new THREE.TorusGeometry(0.034, 0.006, 4, 14), M.gunMetal, head, sx * 0.045, 0.065, -0.11); }
    mk(Cyl(0.04, 0.045, 0.07, 14), M.gunWorn, head, 0, -0.03, -0.13, Math.PI / 2 - 0.3); // filtro
    mk(Cyl(0.046, 0.046, 0.012, 14), M.gunMetal, head, 0, -0.04, -0.165, Math.PI / 2 - 0.3);
  }
  if (face === 'skull') { // máscara de placa balística
    const sm = std({ color: 0xc8c6c0, roughness: 0.4, metalness: 0.2 });
    mk(Sph(0.11, 16, 10, -Math.PI * 0.8, Math.PI * 0.6 + Math.PI, Math.PI * 0.25, Math.PI * 0.55), sm, head, 0, 0.03, -0.006, 0, Math.PI, 0);
    const eye = std({ color: 0x050505, emissive: op.color, emissiveIntensity: 0.9 });
    for (const sx of [-1, 1]) mk(B(0.045, 0.02, 0.01, 0.004), eye, head, sx * 0.04, 0.06, -0.113);
    for (let i = 0; i < 5; i++) mk(B(0.006, 0.03, 0.006), M.balaclava, head, -0.03 + i * 0.015, -0.03, -0.108); // dentes
  }
  // cobertura da cabeça
  const helmetShell = () => {
    const h = mk(Sph(0.13, 16, 8, 0, Math.PI * 2, 0, Math.PI * 0.55), hm, head, 0, 0.068, 0.005); h.scale.set(1, 0.95, 1.08);
    mk(new THREE.TorusGeometry(0.126, 0.008, 4, 24), M.gunPoly, head, 0, 0.05, 0.005, Math.PI / 2).scale.set(1, 1.08, 1); // borda
    mk(new THREE.TorusGeometry(0.128, 0.005, 4, 24), strap, head, 0, 0.12, 0.005, Math.PI / 2).scale.set(1, 1.08, 1); // elástico
    mk(B(0.085, 0.06, 0.04, 0.012), hm, head, 0, 0.11, 0.13); // contrapeso
    mk(B(0.05, 0.035, 0.008, 0.004), accent, head, 0, 0.16, 0.115, -0.6); // patch IR
    mk(new THREE.TorusGeometry(0.1, 0.005, 4, 12, Math.PI), strap, head, 0, 0.03, -0.01, 0.35, 0, Math.PI); // jugular
    return h;
  };
  const headset = (sz = 0.125) => {
    for (const sx of [-1, 1]) { mk(Cyl(0.045, 0.045, 0.04, 14), M.nvg, head, sx * sz, 0.03, 0, 0, 0, Math.PI / 2); mk(Cyl(0.03, 0.03, 0.01, 10), M.gunPoly, head, sx * (sz + 0.022), 0.03, 0, 0, 0, Math.PI / 2); }
    mk(Cyl(0.004, 0.004, 0.11, 6), M.gunPoly, head, 0.1, -0.01, -0.07, 0.3, 0, 1.15); // microfone
    mk(Sph(0.012, 6, 4), M.balaclava, head, 0.05, -0.03, -0.11);
  };
  if (hg === 'helmet' || hg === 'nvg' || hg === 'faceshield') {
    helmetShell(); headset();
    for (const sx of [-1, 1]) mk(B(0.012, 0.03, 0.13, 0.004), M.gunMetal, head, sx * 0.13, 0.1, 0.0); // trilhos ARC
    mk(B(0.055, 0.035, 0.02, 0.006), M.gunMetal, head, 0, 0.15, -0.128); // shroud
    mk(B(0.05, 0.03, 0.03, 0.008), accent, head, 0, 0.19, 0.11); // strobe IFF
  }
  if (hg === 'helmet') { mk(B(0.04, 0.05, 0.03, 0.008), M.nvg, head, 0, 0.17, -0.12); mk(Cyl(0.018, 0.02, 0.06, 10), M.gunWorn, head, 0.135, 0.1, -0.04, Math.PI / 2); } // lanterna do capacete
  if (hg === 'nvg') { // NVG quádruplo abaixado parcialmente
    mk(B(0.05, 0.04, 0.04, 0.008), M.nvg, head, 0, 0.17, -0.13);
    const q = new THREE.Group(); q.position.set(0, 0.13, -0.17); q.rotation.x = -0.9; head.add(q);
    mk(B(0.13, 0.03, 0.03, 0.008), M.nvg, q, 0, 0.02, 0.0);
    const lens = std({ color: 0x0a1a0a, emissive: 0x30ff60, emissiveIntensity: 0.8 });
    [-0.045, -0.015, 0.015, 0.045].forEach((x, i) => { const t = mk(Cyl(0.014, 0.016, 0.07, 10), M.nvg, q, x, 0, 0, Math.PI / 2, 0, (i - 1.5) * 0.12); mk(new THREE.CircleGeometry(0.013, 10), lens, t, 0, -0.036, 0, Math.PI / 2); });
    mk(B(0.04, 0.05, 0.03, 0.01), M.nvg, head, 0, 0.1, 0.14); // bateria
  }
  if (hg === 'faceshield') { // escudo facial balístico
    const shield = new THREE.Mesh(Sph(0.15, 18, 10, -Math.PI * 0.42, Math.PI * 0.84, Math.PI * 0.32, Math.PI * 0.4), new THREE.MeshPhysicalMaterial({ color: 0x1a2228, metalness: 0.3, roughness: 0.05, transmission: 0.1, transparent: true, opacity: 0.75, clearcoat: 1 }));
    shield.rotation.y = Math.PI; shield.position.set(0, 0.04, -0.01); head.add(shield);
    mk(B(0.26, 0.02, 0.05, 0.008), M.gunMetal, head, 0, 0.13, -0.1);
    for (const sx of [-1, 1]) mk(Cyl(0.014, 0.014, 0.02, 8), M.gunMetal, head, sx * 0.13, 0.12, -0.06, 0, 0, Math.PI / 2);
  }
  if (hg === 'boonie') {
    mk(Cyl(0.1, 0.115, 0.1, 18), hm, head, 0, 0.14, 0);
    mk(Cyl(0.2, 0.2, 0.012, 22), hm, head, 0, 0.095, 0).rotation.z = 0.05;
    mk(Cyl(0.117, 0.117, 0.025, 18), std({ color: 0x3a3a26, roughness: 1 }), head, 0, 0.105, 0);
    for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; mk(new THREE.PlaneGeometry(0.02, 0.06), std({ color: 0x4f5a2e, roughness: 1, side: THREE.DoubleSide }), head, Math.cos(a) * 0.115, 0.13, Math.sin(a) * 0.115, 0.3, -a, 0); } // folhagem
    mk(Cyl(0.045, 0.045, 0.04, 14), M.nvg, head, -0.115, 0.03, 0, 0, 0, Math.PI / 2); // fone único
  }
  if (hg === 'cap') {
    mk(Sph(0.115, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.5), hm, head, 0, 0.085, 0);
    mk(B(0.16, 0.012, 0.11, 0.005), hm, head, 0, 0.09, -0.13, 0.08);
    mk(B(0.04, 0.025, 0.004), accent, head, 0, 0.14, -0.111);
    mk(new THREE.TorusGeometry(0.12, 0.008, 6, 16, Math.PI), M.gunPoly, head, 0, 0.06, 0, 0, Math.PI / 2, 0); // arco do headset
    headset(0.12);
  }
  if (hg === 'hood') {
    const hood = mk(Sph(0.135, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.62), hm, head, 0, 0.03, 0.025);
    hood.scale.set(1.02, 1.12, 1.12);
    mk(new THREE.ConeGeometry(0.16, 0.2, 14, 1, true), hm, head, 0, -0.08, 0.04);
  }
  if (hg === 'beanie') {
    const bn = mk(Sph(0.114, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.5), hm, head, 0, 0.078, 0.005); bn.scale.y = 1.15;
    mk(Cyl(0.118, 0.118, 0.045, 16), hm, head, 0, 0.09, 0.005);
    headset(0.115);
  }
  if (hg === 'shemagh') {
    const sm = std({ color: 0xb4a07c, roughness: 1, map: camoTexture('digital', [[180, 160, 124], [150, 130, 96], [196, 180, 146], [120, 100, 70]], 77).map });
    const wrap = mk(Sph(0.122, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.6), sm, head, 0, 0.058, 0.0); wrap.scale.set(1, 1.1, 1.05);
    mk(Cyl(0.1, 0.12, 0.12, 14), sm, head, 0, -0.04, 0); // cobre a boca
    mk(B(0.12, 0.16, 0.03, 0.01), sm, head, 0, -0.03, 0.12, 0.3);
    mk(new THREE.TorusGeometry(0.11, 0.012, 6, 18), sm, head, 0, 0.11, 0.0, Math.PI / 2 - 0.15);
  }
  if (hg === 'gasmask') {
    const hood = mk(Sph(0.126, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.5), hm, head, 0, 0.072, 0.01); hood.scale.set(1, 1, 1.08);
    for (const sx of [-1, 1]) mk(B(0.012, 0.02, 0.17, 0.004), strap, head, sx * 0.112, 0.06, 0.0); // tiras
    mk(B(0.1, 0.012, 0.012, 0.004), strap, head, 0, 0.1, 0.12);
  }
  // ---------- braços + arma num pivô de mira ----------
  const aim = new THREE.Group(); aim.position.y = 0.42; torso.add(aim); parts.aim = aim;
  const limb = (a, b2, r, mat) => {
    const d = new THREE.Vector3().subVectors(b2, a);
    const m = new THREE.Mesh(Cap(r, d.length(), 10), mat);
    m.position.copy(a).addScaledVector(d, 0.5);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
    m.castShadow = r > 0.04;
    aim.add(m);
    return m;
  };
  const along = (a, b2, t, geo, mat, sc) => { const m = new THREE.Mesh(geo, mat); m.position.copy(a).lerp(b2, t); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3().subVectors(b2, a).normalize()); if (sc) m.scale.set(...sc); m.castShadow = shadowSize(geo) > 0.06; aim.add(m); return m; };
  const sR = new THREE.Vector3(0.21, 0.02, 0.02), eR = new THREE.Vector3(0.21, -0.2, -0.12), hR = new THREE.Vector3(0.07, -0.13, -0.27);
  const sL = new THREE.Vector3(-0.21, 0.02, 0.02), eL = new THREE.Vector3(-0.17, -0.18, -0.28), hL = new THREE.Vector3(-0.01, -0.08, -0.52);
  for (const [s0, e0, h0] of [[sR, eR, hR], [sL, eL, hL]]) {
    mk(Sph(0.075, 12, 8), camo, aim, s0.x, s0.y, s0.z).scale.set(1, 0.9, 1); // ombro
    limb(s0, e0, 0.062, camo); limb(e0, h0, 0.052, camo);
    mk(Sph(0.06, 10, 6), camo, aim, e0.x, e0.y, e0.z);
    along(e0, h0, 0.1, Sph(0.055, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), M.gunPoly, [1.05, 0.7, 1.15]); // cotoveleira
    along(e0, h0, 0.82, Cyl(0.058, 0.055, 0.06, 12), camo); // punho da manga
    along(s0, e0, 0.32, Cyl(0.066, 0.066, 0.06, 12), band); // braçadeira do time
    along(s0, e0, 0.58, B(0.09, 0.07, 0.03, 0.008), accent).translateZ(0.0); // patch de ombro
  }
  if (vest === 'heavy') for (const [s0, e0] of [[sR, eR], [sL, eL]]) limb(s0.clone().lerp(e0, 0.15), s0.clone().lerp(e0, 0.6), 0.074, plate);
  // luvas com proteção dos nós dos dedos
  for (const [h0, e0] of [[hR, eR], [hL, eL]]) {
    const gl = along(e0, h0, 1.08, B(0.06, 0.09, 0.075, 0.025), O.glove);
    const kn = along(e0, h0, 1.2, B(0.065, 0.035, 0.05, 0.01), O.knuckle); kn.translateZ(-0.02);
    void gl;
  }
  // relógio tático no pulso esquerdo
  along(eL, hL, 0.88, Cyl(0.057, 0.057, 0.025, 12), M.gunPoly);
  // arma
  const wmount = new THREE.Group(); wmount.position.set(0.06, -0.06, -0.22); aim.add(wmount); parts.wmount = wmount;
  wmount.userData.keep = true;
  parts.setWeapon = (key) => {
    while (wmount.children.length > (parts.cone ? 1 : 0)) wmount.remove(wmount.children.find((c) => c !== parts.cone));
    const wm = makeWeapon(key, W, M);
    wm.group.scale.setScalar(1.1);
    wmount.add(wm.group);
    parts.muzzle = wm.muzzle;
  };
  parts.setWeapon(op.primary);
  // bandoleira (sling) do ombro à arma
  limb(new THREE.Vector3(0.16, 0.06, 0.05), new THREE.Vector3(0.06, -0.12, -0.12), 0.008, strap);
  // cone de luz da lanterna (falso volumétrico)
  const cone = new THREE.Mesh(new THREE.ConeGeometry(0.9, 7, 20, 1, true), new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    uniforms: { color: { value: new THREE.Color(0xfff1d6) } },
    vertexShader: 'varying float vY; varying vec3 vN; varying vec3 vV; void main(){ vY = uv.y; vec4 mv = modelViewMatrix*vec4(position,1.); vN = normalize(normalMatrix*normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }',
    fragmentShader: 'uniform vec3 color; varying float vY; varying vec3 vN; varying vec3 vV; void main(){ float edge = pow(abs(dot(vN, vV)), 2.0); gl_FragColor = vec4(color, vY*vY*0.06*edge); }',
  }));
  cone.rotation.x = -Math.PI / 2; cone.position.set(0.035, 0.03, -3.8);
  wmount.add(cone); parts.cone = cone;
  // silhueta de raio-x (revelação através de paredes)
  const xmat = new THREE.MeshBasicMaterial({ color: atk ? 0x48b4ff : 0xff3030, transparent: true, opacity: 0.5, depthTest: false, depthWrite: false });
  const xray = new THREE.Group();
  xray.userData.keep = true;
  const xb = new THREE.Mesh(new THREE.CapsuleGeometry(0.22, 0.9, 4, 10), xmat); xb.position.y = 1.0; xray.add(xb);
  const xh = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 8), xmat); xh.position.y = 1.72; xray.add(xh);
  xray.renderOrder = 999; xb.renderOrder = xh.renderOrder = 999;
  xray.visible = false;
  root.add(xray); parts.xray = xray; parts.xmat = xmat;
  // junta as peças estáticas de cada articulação por material (menos draw calls)
  mergeStatic(root);
  return parts;
}

// ---------- ANIMAÇÃO PROCEDURAL ----------
// Ciclo de marcha real: fase de apoio/balanço, flexão do joelho, rolagem do pé, balanço do quadril,
// contra-rotação do tronco, estabilização da cabeça; direção do passo segue a velocidade local
// (andar de lado, de costas), corrida com fase de voo, agachado andando, ajoelhado e giro no lugar.
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export function animateSoldier(p, a, dt) {
  dt = clamp(dt || 0, 0, 0.1);
  let A = a._an;
  if (!A || A.p !== p) A = a._an = { p, t: Math.random() * 10, f: 0, r: 0, px: a.x, pz: a.z, yaw: a.yaw || 0, turn: 0, mw: 0, ph: a.walkPhase || 0, run: 0 };
  A.t += dt;
  let vx = 0, vz = 0;
  if (a.x !== undefined && dt > 0) { vx = (a.x - A.px) / dt; vz = (a.z - A.pz) / dt; A.px = a.x; A.pz = a.z; }
  if (vx * vx + vz * vz > 100) vx = vz = 0; // teleporte (nascimento)
  const yaw = a.yaw || 0, sy = Math.sin(yaw), cy = Math.cos(yaw);
  const k = 1 - Math.exp(-dt * 9);
  A.f += (-(vx * sy + vz * cy) - A.f) * k;   // componente para frente
  A.r += ((vx * cy - vz * sy) - A.r) * k;    // componente para a direita
  let dy = yaw - A.yaw; dy = Math.atan2(Math.sin(dy), Math.cos(dy)); A.yaw = yaw;
  A.turn += ((dt > 0 ? dy / dt : 0) - A.turn) * k;
  const alive = a.alive !== false;
  const spd = Math.hypot(A.f, A.r);
  const crouch = a.crouchT || 0;
  const moving = alive && spd > 0.3;
  const turning = alive && !moving && Math.abs(A.turn) > 1.6;
  const ek = (r) => 1 - Math.exp(-dt * r);
  A.mw += ((moving ? Math.min(1, spd / 1.3) : turning ? 0.45 : 0) - A.mw) * ek(7);
  A.run += ((moving && (a.sprinting || spd > 4.2) ? 1 : 0) - A.run) * ek(6);
  const mw = A.mw, run = A.run;
  const stride = (1.9 + run * 0.75) * (1 - crouch * 0.35); // metros por ciclo (2 passos)
  A.ph += dt * Math.PI * 2 * (moving ? spd / stride : turning ? 1.3 : 0);
  if (!a.isPlayer) a.walkPhase = A.ph;
  let dF = 1, dR = 0;
  if (spd > 0.15) { dF = A.f / spd; dR = A.r / spd; } else if (turning) { dF = 0; dR = Math.sign(A.turn); }
  const back = dF < -0.3 ? 1 : 0;
  const kneel = crouch * (1 - mw);
  const cwalk = crouch * mw;
  const amp = mw * (0.42 + run * 0.4) * (1 - crouch * 0.3) * (turning ? 0.5 : 1);
  const kneeAmp = mw * (0.85 + run * 0.9) * (turning ? 0.6 : 1);
  const leg = (thigh, shin, foot, phase, side) => {
    const s = Math.sin(phase), c = Math.cos(phase);
    const swing = Math.max(0, c);                // pé no ar
    const tx = s * amp * dF + run * 0.12 * mw;   // corrida: coxa mais à frente
    const tz = s * amp * dR * 0.6;
    const knee = swing * kneeAmp + Math.max(0, -c) * 0.12 * mw + (back ? swing * 0.2 : 0);
    let thX = tx + cwalk * 0.75, shX = -knee - cwalk * 1.15;
    let ftX = -(thX + shX) * 0.85 + (Math.max(0, -s * dF) * -0.35 + swing * 0.25) * mw * (1 - run * 0.3);
    // ajoelhado: perna esquerda à frente (pé apoiado), direita com joelho no chão
    if (side < 0) { thX = thX * (1 - kneel) + 1.45 * kneel; shX = shX * (1 - kneel) - 1.45 * kneel; ftX = ftX * (1 - kneel) + 0.0 * kneel; }
    else { thX = thX * (1 - kneel) + 0.12 * kneel; shX = shX * (1 - kneel) - 1.72 * kneel; ftX = ftX * (1 - kneel) + 0.95 * kneel; }
    thigh.rotation.x = thX;
    thigh.rotation.z = tz * (1 - kneel) + side * 0.03 * (1 - mw) - side * 0.06 * kneel;
    shin.rotation.x = shX;
    if (foot) foot.rotation.x = ftX;
  };
  leg(p.thighL, p.shinL, p.footL, A.ph, -1);
  leg(p.thighR, p.shinR, p.footR, A.ph + Math.PI, 1);
  const s1 = Math.sin(A.ph), c2 = Math.cos(A.ph * 2);
  const breathe = Math.sin(A.t * 1.7) * (1 - mw);
  // quadril: sobe e desce (invertido na corrida), balança lateralmente e gira com a passada
  const bob = mw * (0.024 * (1 - run) * c2 - 0.04 * run * c2) * (1 - crouch * 0.5);
  p.hips.position.y = 0.95 - crouch * 0.36 - cwalk * 0.02 + bob - (run * mw) * 0.04;
  p.hips.position.x = s1 * 0.022 * mw * (1 - run) + Math.sin(A.t * 0.45) * 0.008 * (1 - mw);
  p.hips.rotation.y = s1 * 0.13 * mw * dF;
  p.hips.rotation.z = s1 * 0.05 * mw;
  p.thighR.position.z = kneel * 0.06;
  // tronco: inclinação para frente na corrida, contra-rotação do quadril, respiração
  const leanF = -0.06 * mw * dF - run * 0.2 * mw - crouch * 0.18 + (back ? 0.05 * mw : 0);
  p.torso.rotation.x = leanF + breathe * 0.012 + (a.sprinting ? -0.06 : 0);
  p.torso.rotation.y = -p.hips.rotation.y * 0.85 - s1 * 0.06 * run;
  p.torso.rotation.z = (a.leanT || 0) * 0.25 - p.hips.rotation.z * 0.6 - dR * 0.04 * mw;
  // cabeça estabilizada (compensa o tronco) + olhar acompanha o giro
  const pitch = a.pitch || 0;
  p.head.rotation.x = pitch * 0.6 - p.torso.rotation.x * 0.7;
  p.head.rotation.y = clamp(A.turn * 0.06, -0.35, 0.35) - p.torso.rotation.y * 0.5;
  p.head.rotation.z = -p.torso.rotation.z * 0.4;
  // arma: pronta baixa na corrida (balanço dos braços), balanço leve ao andar, respiração na mira
  const sprint = a.sprinting ? 1 : 0;
  p.aim.rotation.x = sprint ? -0.7 + Math.sin(A.ph) * 0.08 : pitch + crouch * 0.18 - p.torso.rotation.x + c2 * 0.025 * mw + Math.sin(A.t * 1.7 + 0.6) * 0.008 * (1 - mw);
  p.aim.rotation.y = sprint ? 0.6 + s1 * 0.12 : -p.torso.rotation.y * 0.5;
  p.aim.position.y = 0.42 + (sprint ? Math.abs(Math.cos(A.ph)) * 0.02 : 0);
  if (a.reloadT > 0) { p.aim.rotation.x = -0.45 + Math.sin(A.t * 9) * 0.03; p.aim.rotation.z = 0.3; } else p.aim.rotation.z = sprint ? s1 * 0.1 : 0;
}

// ---------- REFÉM ----------
export function makeHostage(M) {
  const root = new THREE.Group();
  const mk = (geo, mat, parent, x, y, z, rx = 0, ry = 0, rz = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.set(rx, ry, rz); m.castShadow = true; parent.add(m); return m; };
  const body = new THREE.Group(); root.add(body);
  const shoe = M._shoe || (M._shoe = new THREE.MeshStandardMaterial({ color: 0x3a2a1e, roughness: 0.6 }));
  const tape = M._tape || (M._tape = new THREE.MeshStandardMaterial({ color: 0x8c8c88, roughness: 0.4, metalness: 0.2 }));
  // ajoelhado
  const kneel = new THREE.Group(); body.add(kneel);
  for (const sx of [-1, 1]) {
    mk(new THREE.CapsuleGeometry(0.078, 0.3, 4, 10), M.jeans, kneel, sx * 0.1, 0.09, 0.05, Math.PI / 2);
    mk(new THREE.CapsuleGeometry(0.08, 0.3, 4, 10), M.jeans, kneel, sx * 0.1, 0.32, -0.1, 0.25);
    mk(new THREE.BoxGeometry(0.09, 0.08, 0.22), shoe, kneel, sx * 0.1, 0.05, 0.3, 0.9);
  }
  // em pé (andando): pernas com pivô no quadril
  const stand = new THREE.Group(); body.add(stand); stand.visible = false;
  const mkLeg = (sx) => {
    const g = new THREE.Group(); g.position.set(sx * 0.1, 0.9, 0); stand.add(g);
    mk(new THREE.CapsuleGeometry(0.078, 0.72, 4, 10), M.jeans, g, 0, -0.44, 0);
    mk(new THREE.BoxGeometry(0.1, 0.08, 0.24), shoe, g, 0, -0.86, -0.05);
    return g;
  };
  const legL = mkLeg(-1), legR = mkLeg(1);
  const upper = new THREE.Group(); body.add(upper);
  mk(new THREE.CapsuleGeometry(0.17, 0.35, 4, 12), M.shirt, upper, 0, 0.0, 0).scale.set(1, 1, 0.7);
  for (let i = 0; i < 4; i++) mk(new THREE.SphereGeometry(0.008, 6, 4), M.rope, upper, 0, 0.12 - i * 0.08, -0.12); // botões
  mk(new THREE.CapsuleGeometry(0.05, 0.3, 4, 8), M.shirt, upper, -0.17, -0.05, 0.1, -0.5);
  mk(new THREE.CapsuleGeometry(0.05, 0.3, 4, 8), M.shirt, upper, 0.17, -0.05, 0.1, -0.5);
  for (const sx of [-1, 1]) mk(new THREE.SphereGeometry(0.045, 8, 6), M.skin, upper, sx * 0.05, -0.2, 0.2);
  mk(new THREE.TorusGeometry(0.06, 0.012, 6, 12), M.rope, upper, 0, -0.15, 0.2);
  mk(new THREE.TorusGeometry(0.05, 0.014, 6, 12), tape, upper, 0, -0.19, 0.2, 0.3);
  mk(new THREE.CylinderGeometry(0.055, 0.065, 0.1, 10), M.skin, upper, 0, 0.27, 0);
  mk(new THREE.SphereGeometry(0.12, 14, 10), M.burlap, upper, 0, 0.36, 0).scale.set(1, 1.15, 1); // saco na cabeça
  mk(new THREE.TorusGeometry(0.075, 0.01, 6, 14), M.rope, upper, 0, 0.27, 0, Math.PI / 2); // corda no pescoço do saco
  const xmat = new THREE.MeshBasicMaterial({ color: 0xffe14a, transparent: true, opacity: 0.45, depthTest: false, depthWrite: false });
  const xray = new THREE.Mesh(new THREE.CapsuleGeometry(0.22, 0.6, 4, 8), xmat);
  xray.position.y = 0.7; xray.renderOrder = 999; root.add(xray);
  return { root, kneel, stand, upper, legL, legR, xray };
}
