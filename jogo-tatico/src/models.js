// Modelos procedurais: armas reais, operadores e refém.
import * as THREE from 'three';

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
export function makeViewArms(M, sleeveMat) {
  const g = new THREE.Group();
  const limb = (a, b, r, mat) => {
    const d = new THREE.Vector3().subVectors(b, a);
    const m = new THREE.Mesh(new THREE.CapsuleGeometry(r, d.length(), 4, 10), mat);
    m.position.copy(a).addScaledVector(d, 0.5);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
    g.add(m);
    return m;
  };
  // mão direita na empunhadura, esquerda no guarda-mão
  limb(new THREE.Vector3(0.2, -0.28, 0.35), new THREE.Vector3(0.06, -0.12, 0.12), 0.045, sleeveMat);
  limb(new THREE.Vector3(0.06, -0.12, 0.12), new THREE.Vector3(0.0, -0.07, 0.04), 0.036, M.glove);
  const hr = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.07, 0.08), M.glove); hr.position.set(0, -0.06, 0.04); g.add(hr);
  limb(new THREE.Vector3(-0.22, -0.3, 0.2), new THREE.Vector3(-0.08, -0.12, -0.12), 0.045, sleeveMat);
  limb(new THREE.Vector3(-0.08, -0.12, -0.12), new THREE.Vector3(-0.015, -0.02, -0.25), 0.036, M.glove);
  const hl = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.045, 0.09), M.glove); hl.position.set(-0.01, -0.005, -0.27); g.add(hl);
  g.traverse((o) => { if (o.isMesh) o.castShadow = false; });
  return g;
}

// ---------- OPERADORES ----------
export function makeSoldier(op, team, M, W) {
  const atk = team === 'atk';
  const camo = atk ? M.camoTan : M.camoBlack;
  const plate = atk ? M.plateTan : M.plateBlack;
  const helmet = atk ? M.helmetTan : M.helmetBlack;
  const accent = new THREE.MeshStandardMaterial({ color: op.color, emissive: op.color, emissiveIntensity: 0.35, roughness: 0.5 });
  const root = new THREE.Group();
  const hips = new THREE.Group(); hips.position.y = 0.95; root.add(hips);
  const parts = { root, hips };
  const mk = (geo, mat, parent, x, y, z) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; parent.add(m); return m; };
  // pelvis
  mk(new THREE.BoxGeometry(0.34, 0.18, 0.2), camo, hips, 0, 0, 0);
  // pernas
  const leg = (side) => {
    const thigh = new THREE.Group(); thigh.position.set(side * 0.1, -0.05, 0); hips.add(thigh);
    mk(new THREE.CapsuleGeometry(0.075, 0.32, 4, 10), camo, thigh, 0, -0.22, 0);
    const shin = new THREE.Group(); shin.position.set(0, -0.44, 0); thigh.add(shin);
    mk(new THREE.CapsuleGeometry(0.065, 0.32, 4, 10), camo, shin, 0, -0.2, 0);
    mk(new THREE.BoxGeometry(0.11, 0.12, 0.08), plate, shin, 0, -0.02, -0.06); // joelheira
    mk(new THREE.BoxGeometry(0.11, 0.1, 0.26), M.boot, shin, 0, -0.42, -0.05);
    // coldre
    if (side > 0) mk(new THREE.BoxGeometry(0.05, 0.16, 0.08), M.gunPoly, thigh, 0.08, -0.12, 0);
    return { thigh, shin };
  };
  const L = leg(-1), R = leg(1);
  Object.assign(parts, { thighL: L.thigh, shinL: L.shin, thighR: R.thigh, shinR: R.shin });
  // tronco
  const torso = new THREE.Group(); torso.position.y = 0.08; hips.add(torso); parts.torso = torso;
  mk(new THREE.CapsuleGeometry(0.17, 0.3, 4, 12), camo, torso, 0, 0.25, 0).scale.set(1.05, 1, 0.75);
  mk(new THREE.BoxGeometry(0.38, 0.38, 0.27), plate, torso, 0, 0.3, 0); // colete
  for (let i = 0; i < 3; i++) mk(new THREE.BoxGeometry(0.09, 0.13, 0.06), plate, torso, -0.11 + i * 0.11, 0.2, -0.16); // porta-carregadores
  mk(new THREE.BoxGeometry(0.2, 0.22, 0.1), plate, torso, 0, 0.3, 0.18); // mochila de hidratação
  const radio = mk(new THREE.BoxGeometry(0.06, 0.14, 0.05), M.gunPoly, torso, 0.17, 0.42, 0.1);
  radio.add(new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.3), M.gunPoly)).position.y = 0.2;
  mk(new THREE.BoxGeometry(0.1, 0.06, 0.02), accent, torso, 0.12, 0.42, -0.14); // emblema operador
  // braçadeira do time
  const band = new THREE.MeshStandardMaterial({ color: atk ? 0x2a7cff : 0xd12a2a, emissive: atk ? 0x0a2a88 : 0x550000, emissiveIntensity: 0.6 });
  // cabeça
  const head = new THREE.Group(); head.position.y = 0.6; torso.add(head); parts.head = head;
  mk(new THREE.SphereGeometry(0.105, 16, 12), M.balaclava, head, 0, 0.04, 0);
  mk(new THREE.BoxGeometry(0.17, 0.05, 0.04), M.visor, head, 0, 0.06, -0.09); // óculos balísticos
  const hel = mk(new THREE.SphereGeometry(0.128, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.55), helmet, head, 0, 0.065, 0.005);
  hel.scale.set(1, 0.95, 1.08);
  mk(new THREE.BoxGeometry(0.04, 0.05, 0.03), M.nvg, head, 0, 0.17, -0.11); // suporte NVG
  mk(new THREE.BoxGeometry(0.05, 0.03, 0.03), accent, head, 0, 0.19, 0.12); // strobe IFF
  mk(new THREE.BoxGeometry(0.03, 0.07, 0.08), M.nvg, head, 0.125, 0.04, 0); // fone ativo
  mk(new THREE.BoxGeometry(0.03, 0.07, 0.08), M.nvg, head, -0.125, 0.04, 0);
  // braços + arma num pivô de mira
  const aim = new THREE.Group(); aim.position.y = 0.42; torso.add(aim); parts.aim = aim;
  const limb = (a, b, r, mat) => {
    const d = new THREE.Vector3().subVectors(b, a);
    const m = new THREE.Mesh(new THREE.CapsuleGeometry(r, d.length(), 4, 8), mat);
    m.position.copy(a).addScaledVector(d, 0.5);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
    m.castShadow = true;
    aim.add(m);
    return m;
  };
  const sR = new THREE.Vector3(0.21, 0.02, 0.02), eR = new THREE.Vector3(0.21, -0.2, -0.12), hR = new THREE.Vector3(0.07, -0.13, -0.27);
  const sL = new THREE.Vector3(-0.21, 0.02, 0.02), eL = new THREE.Vector3(-0.17, -0.18, -0.28), hL = new THREE.Vector3(-0.01, -0.08, -0.52);
  limb(sR, eR, 0.06, camo); limb(eR, hR, 0.05, camo);
  limb(sL, eL, 0.06, camo); limb(eL, hL, 0.05, camo);
  const bandM = new THREE.Mesh(new THREE.CylinderGeometry(0.066, 0.066, 0.06, 10), band);
  bandM.position.copy(sL).lerp(eL, 0.35); bandM.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3().subVectors(eL, sL).normalize()); aim.add(bandM);
  const bandR = bandM.clone(); bandR.position.copy(sR).lerp(eR, 0.35); bandR.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3().subVectors(eR, sR).normalize()); aim.add(bandR);
  for (const p of [hR, hL]) mk(new THREE.SphereGeometry(0.045, 8, 6), M.glove, aim, p.x, p.y, p.z);
  // arma
  const wmount = new THREE.Group(); wmount.position.set(0.06, -0.06, -0.22); aim.add(wmount); parts.wmount = wmount;
  parts.setWeapon = (key) => {
    while (wmount.children.length) wmount.remove(wmount.children[0]);
    const wm = makeWeapon(key, W, M);
    wm.group.scale.setScalar(1.1);
    wmount.add(wm.group);
    parts.muzzle = wm.muzzle;
  };
  parts.setWeapon(op.primary);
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
  const xb = new THREE.Mesh(new THREE.CapsuleGeometry(0.22, 0.9, 4, 10), xmat); xb.position.y = 1.0; xray.add(xb);
  const xh = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 8), xmat); xh.position.y = 1.72; xray.add(xh);
  xray.renderOrder = 999; xb.renderOrder = xh.renderOrder = 999;
  xray.visible = false;
  root.add(xray); parts.xray = xray; parts.xmat = xmat;
  return parts;
}

// Animação procedural do soldado
export function animateSoldier(p, a, dt) {
  const crouch = a.crouchT;
  const moving = a.speedNow > 0.3;
  a.walkPhase += dt * (moving ? 2.2 + a.speedNow * 1.4 : 0);
  const s = Math.sin(a.walkPhase * 2);
  const amp = moving ? Math.min(1, a.speedNow / 3.5) * 0.55 : 0;
  p.hips.position.y = 0.95 - crouch * 0.38 + (moving ? Math.abs(Math.cos(a.walkPhase * 2)) * 0.03 : 0);
  p.thighL.rotation.x = s * amp - crouch * 1.25;
  p.thighR.rotation.x = -s * amp - crouch * 0.6;
  p.shinL.rotation.x = Math.max(0, -s) * amp * 1.2 + crouch * 1.75;
  p.shinR.rotation.x = Math.max(0, s) * amp * 1.2 + crouch * 1.6;
  p.thighR.position.z = crouch * 0.05;
  p.torso.rotation.x = -crouch * 0.18 + (a.sprinting ? -0.12 : 0);
  p.torso.rotation.z = a.leanT * 0.25;
  p.aim.rotation.x = a.sprinting ? -0.7 : a.pitch + crouch * 0.18;
  p.aim.rotation.y = a.sprinting ? 0.6 : 0;
  p.head.rotation.x = a.pitch * 0.6;
  if (a.reloadT > 0) { p.aim.rotation.x = -0.45; p.aim.rotation.z = 0.3; } else p.aim.rotation.z = 0;
}

// ---------- REFÉM ----------
export function makeHostage(M) {
  const root = new THREE.Group();
  const mk = (geo, mat, parent, x, y, z, rx = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.x = rx; m.castShadow = true; parent.add(m); return m; };
  const body = new THREE.Group(); root.add(body);
  // ajoelhado
  const kneel = new THREE.Group(); body.add(kneel);
  mk(new THREE.CapsuleGeometry(0.075, 0.3, 4, 8), M.jeans, kneel, -0.1, 0.1, 0.05, Math.PI / 2);
  mk(new THREE.CapsuleGeometry(0.075, 0.3, 4, 8), M.jeans, kneel, 0.1, 0.1, 0.05, Math.PI / 2);
  mk(new THREE.CapsuleGeometry(0.075, 0.3, 4, 8), M.jeans, kneel, -0.1, 0.32, -0.1, 0.25);
  mk(new THREE.CapsuleGeometry(0.075, 0.3, 4, 8), M.jeans, kneel, 0.1, 0.32, -0.1, 0.25);
  // em pé (andando)
  const stand = new THREE.Group(); body.add(stand); stand.visible = false;
  const legL = mk(new THREE.CapsuleGeometry(0.075, 0.7, 4, 8), M.jeans, stand, -0.1, 0.45, 0);
  const legR = mk(new THREE.CapsuleGeometry(0.075, 0.7, 4, 8), M.jeans, stand, 0.1, 0.45, 0);
  const upper = new THREE.Group(); body.add(upper);
  mk(new THREE.CapsuleGeometry(0.17, 0.35, 4, 10), M.shirt, upper, 0, 0.0, 0).scale.set(1, 1, 0.7);
  mk(new THREE.CapsuleGeometry(0.05, 0.3, 4, 8), M.shirt, upper, -0.17, -0.05, 0.1, -0.5);
  mk(new THREE.CapsuleGeometry(0.05, 0.3, 4, 8), M.shirt, upper, 0.17, -0.05, 0.1, -0.5);
  mk(new THREE.TorusGeometry(0.06, 0.012, 6, 12), M.rope, upper, 0, -0.15, 0.2);
  mk(new THREE.SphereGeometry(0.12, 14, 10), M.burlap, upper, 0, 0.36, 0).scale.set(1, 1.15, 1); // saco na cabeça
  const xmat = new THREE.MeshBasicMaterial({ color: 0xffe14a, transparent: true, opacity: 0.45, depthTest: false, depthWrite: false });
  const xray = new THREE.Mesh(new THREE.CapsuleGeometry(0.22, 0.6, 4, 8), xmat);
  xray.position.y = 0.7; xray.renderOrder = 999; root.add(xray);
  return { root, kneel, stand, upper, legL, legR, xray };
}
