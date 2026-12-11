// Objetos do mapa modelados em detalhe (carros, móveis, cozinha, oficina...).
// Cada objeto é montado num Group local (frente = +z) e depois achatado por material.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { WALL_H, C } from './map.js';

const rb = (w, h, d, r) => new RoundedBoxGeometry(w, h, d, 1, Math.max(0.001, Math.min(r, w / 2 - 0.001, h / 2 - 0.001, d / 2 - 0.001)));
const rnd = (() => { let s = 1337; return () => ((s = (s * 16807) % 2147483647) / 2147483647); })();

function kit(g) {
  const put = (geo, mat, x, y, z, rx = 0, ry = 0, rz = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.set(rx, ry, rz); if (!geo.boundingSphere) geo.computeBoundingSphere(); m.castShadow = geo.boundingSphere.radius > 0.12; m.receiveShadow = true; g.add(m); return m; };
  return {
    put,
    box: (w, h, d, mat, x, y, z, rx, ry, rz) => put(new THREE.BoxGeometry(w, h, d), mat, x, y, z, rx, ry, rz),
    rbox: (w, h, d, r, mat, x, y, z, rx, ry, rz) => put(rb(w, h, d, r), mat, x, y, z, rx, ry, rz),
    cyl: (r1, r2, h, mat, x, y, z, rx, ry, rz, seg = 16) => put(new THREE.CylinderGeometry(r1, r2, h, seg), mat, x, y, z, rx, ry, rz),
    sph: (r, mat, x, y, z, ws = 12, hs = 8) => put(new THREE.SphereGeometry(r, ws, hs), mat, x, y, z),
    tor: (r, t, mat, x, y, z, rx, ry, rz, arc = Math.PI * 2) => put(new THREE.TorusGeometry(r, t, 8, 20, arc), mat, x, y, z, rx, ry, rz),
    plane: (w, h, mat, x, y, z, rx, ry, rz) => { const m = put(new THREE.PlaneGeometry(w, h), mat, x, y, z, rx, ry, rz); m.castShadow = false; return m; },
  };
}

function canvasTex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
const texCache = {};
function label(key, w, h, draw) { return texCache[key] || (texCache[key] = new THREE.MeshStandardMaterial({ map: canvasTex(w, h, draw), roughness: 0.6, transparent: true })); }

// Direção da parede mais próxima: devolve rotação que vira a frente (+z) para longe dela
export function facing(map, p) {
  const blocked = (x, z) => { const t = map.get(x, z); return t !== C.FLOOR && t !== C.OUT && t !== C.PROP && t !== C.RUBBLE && t !== C.WINOPEN; };
  const side = (cells) => cells.filter(([x, z]) => blocked(x, z)).length;
  const xs = [], zs = [];
  for (let x = p.x0; x <= p.x1; x++) xs.push(x);
  for (let z = p.z0; z <= p.z1; z++) zs.push(z);
  const n = side(xs.map((x) => [x, p.z0 - 1])), s = side(xs.map((x) => [x, p.z1 + 1]));
  const wv = side(zs.map((z) => [p.x0 - 1, z])), e = side(zs.map((z) => [p.x1 + 1, z]));
  const best = Math.max(n, s, wv, e);
  if (best === 0) return 0;
  if (best === n) return 0;
  if (best === s) return Math.PI;
  if (best === wv) return Math.PI / 2;
  return -Math.PI / 2;
}

export function buildProp(world, p, g) {
  const M = world.M, k = kit(g);
  const w = p.x1 - p.x0 + 1, d = p.z1 - p.z0 + 1;
  const ry = facing(world.map, p);
  const rotated = Math.abs(Math.abs(ry) - Math.PI / 2) < 0.01;
  const Lx = rotated ? d : w, Dz = rotated ? w : d; // comprimento ao longo da parede e profundidade
  const inner = new THREE.Group(); inner.rotation.y = ry; g.add(inner);
  const q = kit(inner);
  switch (p.kind) {
    case 'crate': {
      for (let i = 0; i < w * d; i++) {
        const c = new THREE.Group(); c.position.set((i % w) - (w - 1) / 2, 0, Math.floor(i / w) - (d - 1) / 2); c.rotation.y = (rnd() - 0.5) * 0.2; g.add(c);
        const ck = kit(c);
        ck.box(0.92, 0.92, 0.92, M.crate, 0, 0.47, 0);
        for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) ck.box(0.07, 0.95, 0.07, M.plank, sx * 0.45, 0.475, sz * 0.45); // quinas
        for (const y of [0.04, 0.9]) { ck.box(0.96, 0.07, 0.07, M.plank, 0, y, 0.45); ck.box(0.96, 0.07, 0.07, M.plank, 0, y, -0.45); ck.box(0.07, 0.07, 0.96, M.plank, 0.45, y, 0); ck.box(0.07, 0.07, 0.96, M.plank, -0.45, y, 0); }
        ck.box(0.9, 0.06, 0.04, M.plank, 0, 0.47, 0.465, 0, 0, 0.8); ck.box(0.9, 0.06, 0.04, M.plank, 0, 0.47, -0.465, 0, 0, -0.8); // travessas em X
        const st = label('stencil', 256, 128, (c2, W, H) => { c2.clearRect(0, 0, W, H); c2.fillStyle = 'rgba(20,20,20,0.75)'; c2.font = 'bold 44px monospace'; c2.fillText('FRÁGIL', 40, 60); c2.font = '28px monospace'; c2.fillText('▲▲  LOTE 7-C', 40, 104); });
        ck.plane(0.5, 0.25, st, 0.12, 0.62, 0.502); ck.plane(0.5, 0.25, st, -0.12, 0.62, -0.502, 0, Math.PI, 0);
      }
      if (rnd() > 0.4) { k.rbox(0.6, 0.45, 0.6, 0.02, M.crate, 0.1, 1.18, 0, 0, 0.5); k.box(0.62, 0.04, 0.62, M.metalDark, 0.1, 1.2, 0, 0, 0.5); }
      break;
    }
    case 'table': {
      q.box(Lx - 0.1, 0.04, Dz - 0.15, M.metalDark, 0, 0.76, 0);
      for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) q.cyl(0.02, 0.02, 0.74, M.steel, sx * (Lx / 2 - 0.14), 0.37, sz * (Dz / 2 - 0.16), 0, 0, 0, 8);
      q.box(Lx - 0.3, 0.03, 0.03, M.steel, 0, 0.2, 0);
      // laptop aberto, rádio, mapa, cinzeiro, caneca, pistola
      q.rbox(0.34, 0.018, 0.24, 0.006, M.blackPlastic, -0.35, 0.79, 0.05);
      q.rbox(0.34, 0.22, 0.012, 0.006, M.blackPlastic, -0.35, 0.9, -0.07, -0.25);
      q.plane(0.31, 0.19, M.screen, -0.35, 0.9, -0.062, -0.25);
      q.rbox(0.07, 0.19, 0.05, 0.01, M.blackPlastic, 0.45, 0.875, -0.05); q.cyl(0.004, 0.004, 0.18, M.blackPlastic, 0.47, 1.05, -0.05, 0, 0, 0, 5);
      const mapT = label('tmap', 256, 192, (c2, W, H) => { c2.fillStyle = '#d9d2bc'; c2.fillRect(0, 0, W, H); c2.strokeStyle = '#5a4a3a'; c2.lineWidth = 2; for (let i = 0; i < 9; i++) { c2.strokeRect(20 + (i % 3) * 75, 20 + Math.floor(i / 3) * 52, 70, 48); } c2.strokeStyle = '#c0151b'; c2.lineWidth = 4; c2.beginPath(); c2.moveTo(30, 170); c2.lineTo(120, 90); c2.lineTo(200, 60); c2.stroke(); c2.fillStyle = '#c0151b'; c2.font = 'bold 22px sans-serif'; c2.fillText('X', 196, 66); });
      q.plane(0.42, 0.3, mapT, 0.08, 0.782, 0.1, -Math.PI / 2, 0, 0.2);
      q.cyl(0.04, 0.035, 0.09, M.plasticWhite, 0.3, 0.825, 0.2); q.tor(0.025, 0.007, M.plasticWhite, 0.345, 0.825, 0.2, 0, 0, Math.PI / 2);
      q.cyl(0.05, 0.05, 0.015, M.steel, 0.55, 0.785, 0.22);
      break;
    }
    case 'desk': {
      for (let i = 0; i < Lx; i++) {
        const x = i - (Lx - 1) / 2;
        q.box(0.94, 0.04, Dz - 0.15, M.wood, x, 0.75, 0);
        q.box(0.38, 0.7, Dz - 0.2, M.metalDark, x + 0.26, 0.37, 0); // gaveteiro
        for (let j = 0; j < 3; j++) { q.box(0.36, 0.005, 0.005, M.blackPlastic, x + 0.26, 0.2 + j * 0.2, (Dz - 0.2) / 2 + 0.003); q.box(0.1, 0.015, 0.02, M.steel, x + 0.26, 0.28 + j * 0.2, (Dz - 0.2) / 2 + 0.01); }
        q.box(0.03, 0.7, Dz - 0.25, M.metalDark, x - 0.44, 0.37, 0);
        q.box(0.85, 0.35, 0.02, M.metalDark, x - 0.05, 0.5, -(Dz - 0.2) / 2 + 0.02); // painel de modéstia
        // monitor com pé, teclado, mouse, papéis
        q.rbox(0.55, 0.33, 0.03, 0.008, M.blackPlastic, x, 1.0, -0.15);
        q.plane(0.51, 0.29, M.screen, x, 1.0, -0.134);
        q.box(0.05, 0.2, 0.04, M.blackPlastic, x, 0.87, -0.18); q.box(0.22, 0.01, 0.16, M.blackPlastic, x, 0.775, -0.18);
        q.rbox(0.42, 0.02, 0.14, 0.005, M.blackPlastic, x, 0.78, 0.08); q.rbox(0.06, 0.02, 0.1, 0.01, M.blackPlastic, x + 0.3, 0.78, 0.1);
        q.plane(0.21, 0.29, M.paper, x - 0.32, 0.772, 0.05, -Math.PI / 2, 0, 0.3); q.plane(0.21, 0.29, M.paper, x - 0.3, 0.774, 0.02, -Math.PI / 2, 0, -0.1);
        q.cyl(0.04, 0.035, 0.1, M.plasticRed, x + 0.38, 0.82, -0.2);
        // cadeira de escritório (entra no vão da mesa)
        const ch = new THREE.Group(); ch.position.set(x - 0.05, 0, Dz / 2 + 0.05); ch.rotation.y = (rnd() - 0.5) * 0.8; inner.add(ch);
        const ck = kit(ch);
        ck.rbox(0.46, 0.08, 0.44, 0.03, M.fabricBlue, 0, 0.47, 0);
        ck.rbox(0.44, 0.5, 0.07, 0.03, M.fabricBlue, 0, 0.78, 0.22, -0.12);
        ck.cyl(0.025, 0.025, 0.3, M.chrome, 0, 0.29, 0, 0, 0, 0, 8);
        for (let s = 0; s < 5; s++) { const a = s / 5 * Math.PI * 2; ck.box(0.28, 0.025, 0.04, M.blackPlastic, Math.cos(a) * 0.14, 0.09, Math.sin(a) * 0.14, 0, -a, 0); ck.sph(0.025, M.blackPlastic, Math.cos(a) * 0.27, 0.03, Math.sin(a) * 0.27, 6, 4); }
        for (const sx of [-1, 1]) { ck.box(0.04, 0.18, 0.04, M.blackPlastic, sx * 0.24, 0.58, 0.02); ck.box(0.06, 0.03, 0.24, M.blackPlastic, sx * 0.24, 0.67, 0.0); }
      }
      break;
    }
    case 'car': {
      const paint = M.carRed;
      k.rbox(1.86, 0.55, 4.3, 0.18, paint, 0, 0.62, 0); // carroceria
      k.rbox(1.8, 0.18, 1.15, 0.12, paint, 0, 0.86, -1.5, 0.08); // capô
      k.rbox(1.8, 0.16, 0.8, 0.12, paint, 0, 0.86, 1.72, -0.05); // tampa do porta-malas
      // cabine: vidros + colunas + teto
      k.rbox(1.62, 0.5, 2.05, 0.14, M.darkGlass, 0, 1.12, 0.15);
      k.rbox(1.58, 0.06, 1.6, 0.05, paint, 0, 1.4, 0.2);
      for (const sx of [-1, 1]) { k.box(0.05, 0.5, 0.08, paint, sx * 0.8, 1.12, -0.83, 0.5, 0, 0); k.box(0.05, 0.46, 0.08, paint, sx * 0.8, 1.12, 0.2); k.box(0.05, 0.48, 0.08, paint, sx * 0.8, 1.12, 1.12, -0.45, 0, 0); }
      for (const [sx, sz] of [[-1, -1.35], [1, -1.35], [-1, 1.38], [1, 1.38]]) {
        k.cyl(0.33, 0.33, 0.24, M.tire, sx * 0.86, 0.34, sz, 0, 0, Math.PI / 2, 20);
        k.cyl(0.21, 0.21, 0.25, M.chrome, sx * 0.86, 0.34, sz, 0, 0, Math.PI / 2, 10);
        k.cyl(0.07, 0.07, 0.26, M.metalDark, sx * 0.86, 0.34, sz, 0, 0, Math.PI / 2, 8);
        k.put(new THREE.CylinderGeometry(0.4, 0.4, 0.06, 20, 1, true, 0, Math.PI), M.vanBlack, sx * 0.94, 0.42, sz, Math.PI / 2, 0, Math.PI / 2); // caixa de roda
      }
      for (const sz of [-2.18, 2.18]) k.rbox(1.9, 0.18, 0.12, 0.05, M.vanBlack, 0, 0.42, sz); // para-choques
      k.box(0.9, 0.16, 0.03, M.metalDark, 0, 0.62, -2.16); // grade
      for (const sx of [-0.68, 0.68]) { k.rbox(0.34, 0.12, 0.05, 0.02, M.tubeWarm, sx, 0.7, -2.14); k.rbox(0.36, 0.1, 0.05, 0.02, M.redLight, sx, 0.72, 2.15); }
      const plate = label('plate', 256, 80, (c2, W, H) => { c2.fillStyle = '#eef0f2'; c2.fillRect(0, 0, W, H); c2.fillStyle = '#1c3f9a'; c2.fillRect(0, 0, W, 18); c2.fillStyle = '#111'; c2.font = 'bold 46px monospace'; c2.fillText('CRV-7E21', 18, 66); });
      k.plane(0.4, 0.13, plate, 0, 0.45, -2.25, 0, Math.PI, 0); k.plane(0.4, 0.13, plate, 0, 0.5, 2.25);
      for (const sx of [-1, 1]) { k.rbox(0.12, 0.08, 0.16, 0.03, paint, sx * 0.98, 1.0, -0.72); for (const z of [-0.45, 0.65]) k.box(0.02, 0.02, 0.18, M.chrome, sx * 0.935, 0.78, z); k.box(0.005, 0.45, 0.005, M.vanBlack, sx * 0.932, 0.62, 0.15); }
      break;
    }
    case 'rack': {
      for (let i = 0; i < Lx; i++) {
        const x = i - (Lx - 1) / 2;
        q.rbox(0.62, 2.05, 0.95, 0.02, M.blackPlastic, x, 1.025, 0);
        q.box(0.56, 1.9, 0.02, M.metalDark, x, 1.03, 0.48); // porta perfurada
        for (let kk = 0; kk < 14; kk++) {
          q.box(0.5, 0.08, 0.01, M.steel, x, 0.2 + kk * 0.125, 0.492);
          const led = new THREE.Mesh(new THREE.PlaneGeometry(0.03, 0.015), rnd() > 0.85 ? M.ledRed : M.led);
          led.position.set(x - 0.2 + rnd() * 0.4, 0.22 + kk * 0.125, 0.498); led.userData.keep = true; inner.add(led); world.leds.push(led);
        }
        for (let c = 0; c < 4; c++) q.cyl(0.012, 0.012, 1.6, c % 2 ? M.plasticBlue : M.plasticYellow, x - 0.25 + c * 0.03, 1.2, -0.47, 0, 0, 0, 6); // cabos
      }
      break;
    }
    case 'shelf': {
      const len = Math.max(w, d), alongZ = d > w;
      const sg = new THREE.Group(); if (alongZ) sg.rotation.y = Math.PI / 2; g.add(sg);
      const s = kit(sg);
      for (let lvl = 0; lvl < 4; lvl++) {
        const y = 0.15 + lvl * 0.62;
        s.box(len - 0.05, 0.035, 0.9, M.metalDark, 0, y, 0);
        s.box(len - 0.05, 0.08, 0.03, M.orange, 0, y + 0.02, 0.45); s.box(len - 0.05, 0.08, 0.03, M.orange, 0, y + 0.02, -0.45);
        for (let kk = 0; kk < len * 2; kk++) if (rnd() > 0.28) {
          const sz = 0.28 + rnd() * 0.26, off = -len / 2 + 0.3 + kk * 0.5;
          const bx = s.box(sz, sz * 0.8, sz, M.cardboard, off, y + 0.02 + sz * 0.4, (rnd() - 0.5) * 0.3, 0, rnd() * 0.4, 0);
          s.box(sz * 0.2, 0.005, sz + 0.002, M.tape, bx.position.x, bx.position.y + sz * 0.4 + 0.002, bx.position.z, 0, bx.rotation.y, 0);
        }
      }
      for (const e of [-1, 1]) for (const sd of [-1, 1]) s.box(0.06, 2.2, 0.06, M.orange, e * (len / 2 - 0.05), 1.1, sd * 0.43);
      for (const e of [-1, 1]) { s.box(0.03, 1.9, 0.03, M.steel, e * (len / 2 - 0.05), 1.1, 0, 0.42, 0, 0); s.box(0.03, 1.9, 0.03, M.steel, e * (len / 2 - 0.05), 1.1, 0, -0.42, 0, 0); }
      break;
    }
    case 'counter': {
      q.rbox(Lx - 0.02, 0.95, Dz - 0.15, 0.02, M.wood, 0, 0.475, 0);
      for (let i = 0; i < Lx; i++) q.box(0.84, 0.7, 0.015, M.wainscot || M.wood, i - (Lx - 1) / 2, 0.5, -(Dz - 0.15) / 2 - 0.006);
      q.rbox(Lx + 0.06, 0.05, Dz + 0.04, 0.015, M.marble, 0, 0.98, 0);
      q.rbox(Lx - 0.2, 0.06, 0.25, 0.01, M.marble, 0, 1.17, -Dz / 2 + 0.06); // balcão alto
      for (const x of [-Lx / 2 + 0.2, Lx / 2 - 0.2]) q.box(0.04, 0.16, 0.2, M.wood, x, 1.08, -Dz / 2 + 0.06);
      q.rbox(0.5, 0.33, 0.04, 0.01, M.blackPlastic, 0, 1.2, 0.15); q.plane(0.46, 0.29, M.screen, 0, 1.2, 0.172);
      q.rbox(0.2, 0.06, 0.16, 0.02, M.blackPlastic, 0.6, 1.035, 0.2); // telefone
      q.sph(0.04, M.chrome, -0.7, 1.24, -Dz / 2 + 0.06, 10, 6); // campainha
      q.plane(0.21, 0.29, M.paper, -0.3, 1.008, 0.25, -Math.PI / 2, 0, 0.2);
      break;
    }
    case 'kitchen': {
      const island = Dz <= 1 && !rotated && p.z0 > 18;
      q.box(Lx - 0.02, 0.88, Dz - 0.12, M.plasticWhite, 0, 0.47, 0);
      q.box(Lx - 0.04, 0.08, Dz - 0.2, M.blackPlastic, 0, 0.04, 0.02); // rodapé recuado
      q.rbox(Lx, 0.05, Dz, 0.012, M.concrete, 0, 0.94, 0);
      const nd = Math.round(Lx / 0.6);
      for (let i = 0; i < nd; i++) {
        const x = -Lx / 2 + (i + 0.5) * (Lx / nd);
        q.box(Lx / nd - 0.02, 0.8, 0.02, M.plasticWhite, x, 0.47, (Dz - 0.12) / 2 + 0.012);
        q.box(0.14, 0.02, 0.02, M.chrome, x, 0.78, (Dz - 0.12) / 2 + 0.035);
        if (island) { q.box(Lx / nd - 0.02, 0.8, 0.02, M.plasticWhite, x, 0.47, -(Dz - 0.12) / 2 - 0.012); q.box(0.14, 0.02, 0.02, M.chrome, x, 0.78, -(Dz - 0.12) / 2 - 0.035); }
      }
      if (!island) {
        // pia + torneira, fogão com bocas, micro-ondas, armários superiores
        q.box(0.6, 0.02, 0.42, M.chrome, -Lx / 2 + 0.9, 0.955, 0.02); q.box(0.5, 0.12, 0.34, M.steel, -Lx / 2 + 0.9, 0.9, 0.02);
        q.cyl(0.015, 0.015, 0.25, M.chrome, -Lx / 2 + 0.9, 1.08, -0.2, 0, 0, 0, 8); q.cyl(0.012, 0.012, 0.18, M.chrome, -Lx / 2 + 0.9, 1.2, -0.13, Math.PI / 2, 0, 0, 8);
        q.box(0.62, 0.02, 0.56, M.blackPlastic, 0.4, 0.97, 0);
        for (const [bx, bz] of [[-0.14, -0.13], [0.14, -0.13], [-0.14, 0.13], [0.14, 0.13]]) q.tor(0.065, 0.008, M.metalDark, 0.4 + bx, 0.985, bz, Math.PI / 2, 0, 0);
        q.rbox(0.5, 0.3, 0.38, 0.02, M.steel, Lx / 2 - 0.5, 1.12, -0.05); q.box(0.32, 0.2, 0.01, M.darkGlass, Lx / 2 - 0.56, 1.12, 0.145);
        q.cyl(0.07, 0.08, 0.2, M.steel, -0.6, 1.07, 0.05);
        q.box(Lx - 0.02, 0.7, 0.35, M.plasticWhite, 0, 1.95, -Dz / 2 + 0.17); // armários superiores
        for (let i = 0; i < nd; i++) { const x = -Lx / 2 + (i + 0.5) * (Lx / nd); q.box(Lx / nd - 0.02, 0.66, 0.015, M.plasticWhite, x, 1.95, -Dz / 2 + 0.355); q.box(0.02, 0.12, 0.02, M.chrome, x + 0.2, 1.72, -Dz / 2 + 0.37); }
        q.box(0.7, 0.1, 0.4, M.steel, 0.4, 1.55, -Dz / 2 + 0.2); // coifa
      } else {
        for (let i = 0; i < 3; i++) { q.cyl(0.18, 0.18, 0.05, M.leather, -0.8 + i * 0.8, 0.72, Dz / 2 + 0.35); q.cyl(0.02, 0.02, 0.7, M.chrome, -0.8 + i * 0.8, 0.36, Dz / 2 + 0.35, 0, 0, 0, 8); q.tor(0.16, 0.01, M.chrome, -0.8 + i * 0.8, 0.25, Dz / 2 + 0.35, Math.PI / 2, 0, 0); }
        q.cyl(0.14, 0.1, 0.08, M.plasticWhite, 0.3, 1.0, 0); for (let i = 0; i < 3; i++) q.sph(0.04, i ? M.plasticYellow : M.plasticRed, 0.27 + i * 0.03, 1.05, (i - 1) * 0.04, 8, 6);
      }
      break;
    }
    case 'pillar': {
      const c = k.box(0.8, WALL_H, 0.8, M.concrete, 0, WALL_H / 2, 0); worldUV2(c.geometry);
      k.box(0.88, 0.12, 0.88, M.skirting || M.metalDark, 0, 0.06, 0);
      k.box(0.9, 0.12, 0.9, M.concrete, 0, WALL_H - 0.06, 0);
      for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) k.box(0.04, WALL_H - 0.3, 0.04, M.steel, sx * 0.41, WALL_H / 2, sz * 0.41);
      break;
    }
    case 'sofa': {
      q.rbox(Lx - 0.1, 0.25, 0.9, 0.05, M.fabric, 0, 0.2, 0);
      for (let i = 0; i < 2; i++) { const x = (i - 0.5) * (Lx - 0.5) / 2; q.rbox((Lx - 0.5) / 2 - 0.02, 0.14, 0.7, 0.06, M.fabric, x, 0.39, 0.05); q.rbox((Lx - 0.5) / 2 - 0.02, 0.45, 0.18, 0.07, M.fabric, x, 0.66, -0.33, -0.15); }
      for (const sx of [-1, 1]) q.rbox(0.2, 0.55, 0.9, 0.07, M.fabric, sx * (Lx / 2 - 0.15), 0.38, 0);
      q.rbox(0.38, 0.32, 0.12, 0.06, M.plasticRed, -Lx / 2 + 0.5, 0.58, -0.18, -0.3, 0.4, 0);
      for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) q.cyl(0.025, 0.02, 0.08, M.wood, sx * (Lx / 2 - 0.12), 0.04, sz * 0.38, 0, 0, 0, 6);
      // mesa de centro com revistas
      q.rbox(1.0, 0.04, 0.5, 0.01, M.darkGlass, 0, 0.42, 0.95); for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) q.box(0.03, 0.4, 0.03, M.chrome, sx * 0.46, 0.2, 0.95 + sz * 0.21);
      q.plane(0.22, 0.3, M.paper, 0.2, 0.445, 0.95, -Math.PI / 2, 0, 0.4);
      break;
    }
    case 'van': {
      const alongX = w > d;
      const vg = new THREE.Group(); g.add(vg);
      const v = kit(vg);
      v.rbox(2.1, 1.75, 4.9, 0.14, M.vanWhite, 0, 1.3, 0.05);
      v.rbox(2.0, 0.85, 1.1, 0.2, M.vanWhite, 0, 0.82, -2.35); // frente/capô
      v.rbox(1.92, 0.72, 0.06, 0.03, M.darkGlass, 0, 1.72, -1.8, -0.35); // para-brisa
      for (const sx of [-1, 1]) { v.box(0.03, 0.55, 0.9, M.darkGlass, sx * 1.055, 1.72, -1.2); v.box(0.03, 0.4, 1.6, M.darkGlass, sx * 1.055, 1.78, 0.9); v.rbox(0.08, 0.2, 0.12, 0.03, M.vanBlack, sx * 1.13, 1.5, -1.75); }
      v.rbox(2.14, 0.38, 4.94, 0.05, M.vanBlack, 0, 0.98, 0.05); // faixa
      v.rbox(2.04, 0.2, 0.14, 0.05, M.vanBlack, 0, 0.45, -2.92); v.rbox(2.04, 0.2, 0.14, 0.05, M.vanBlack, 0, 0.45, 2.52);
      v.box(1.2, 0.22, 0.03, M.metalDark, 0, 0.78, -2.91);
      for (const [sx, sz] of [[-1, -1.7], [1, -1.7], [-1, 1.7], [1, 1.7]]) {
        v.cyl(0.4, 0.4, 0.3, M.tire, sx * 1.0, 0.4, sz, 0, 0, Math.PI / 2, 20);
        v.cyl(0.24, 0.24, 0.31, M.steel, sx * 1.0, 0.4, sz, 0, 0, Math.PI / 2, 10);
      }
      const decal = label('policia', 512, 128, (c2, W, H) => { c2.clearRect(0, 0, W, H); c2.fillStyle = '#e8ecf2'; c2.font = 'bold 92px sans-serif'; c2.fillText('POLÍCIA', 40, 96); });
      for (const sx of [-1, 1]) v.plane(1.9, 0.48, decal, sx * 1.072, 0.98, 0.3, 0, sx * Math.PI / 2, 0);
      const bar = v.rbox(1.4, 0.12, 0.3, 0.04, M.blackPlastic, 0, 2.24, -1.5);
      const r = v.rbox(0.6, 0.12, 0.28, 0.04, M.redLight, -0.4, 2.31, -1.5); r.userData.keep = true;
      const b = v.rbox(0.6, 0.12, 0.28, 0.04, M.blueLight, 0.4, 2.31, -1.5); b.userData.keep = true;
      void bar;
      world.policeLights.push({ r, b });
      for (const sx of [-0.75, 0.75]) v.rbox(0.3, 0.18, 0.05, 0.03, M.tubeOn, sx, 0.95, -2.9);
      for (const sx of [-0.85, 0.85]) v.rbox(0.18, 0.3, 0.05, 0.03, M.redLight, sx, 1.1, 2.53);
      v.box(1.0, 0.04, 2.6, M.steel, 0, 2.2, 0.8); // rack de teto
      vg.rotation.y = alongX ? Math.PI / 2 + (p.x0 > 20 ? Math.PI : 0) : 0;
      break;
    }
    case 'barrier': {
      const shape = new THREE.Shape();
      shape.moveTo(-0.3, 0); shape.lineTo(0.3, 0); shape.lineTo(0.3, 0.08); shape.lineTo(0.12, 0.3); shape.lineTo(0.08, 0.95); shape.lineTo(-0.08, 0.95); shape.lineTo(-0.12, 0.3); shape.lineTo(-0.3, 0.08); shape.closePath();
      const geo = new THREE.ExtrudeGeometry(shape, { depth: 1.8, bevelEnabled: false }); geo.translate(0, 0, -0.9);
      const bm = k.put(geo, M.concrete, 0, 0, 0);
      bm.rotation.y = rnd() * 0.3 - 0.15;
      k.box(0.25, 0.12, 0.02, M.orange, 0.0, 0.7, 0.91); k.box(0.25, 0.12, 0.02, M.orange, 0.0, 0.7, -0.91);
      k.box(0.18, 0.12, 0.5, M.orange, 0, 0.6, 0.0, 0, 0, 0).scale.set(1, 1, 0.02);
      break;
    }
    case 'dumpster': {
      q.put(new THREE.CylinderGeometry(0.71, 0.6, 1.25, 4, 1), M.green, 0, 0.75, 0, 0, Math.PI / 4, 0).scale.set(Lx / 1.0, 1, Dz / 1.0 * 0.95);
      q.rbox(Lx + 0.05, 0.06, Dz + 0.05, 0.02, M.green, 0, 1.42, -0.02, -0.14);
      q.box(Lx + 0.1, 0.08, 0.08, M.metalDark, 0, 1.3, Dz / 2);
      for (const sx of [-1, 1]) { q.cyl(0.09, 0.09, 0.06, M.tire, sx * (Lx / 2 - 0.2), 0.09, Dz / 2 - 0.2, 0, 0, Math.PI / 2, 12); q.cyl(0.09, 0.09, 0.06, M.tire, sx * (Lx / 2 - 0.2), 0.09, -Dz / 2 + 0.2, 0, 0, Math.PI / 2, 12); q.box(0.04, 0.04, Dz * 0.8, M.metalDark, sx * (Lx / 2 + 0.04), 1.0, 0); }
      for (let i = 0; i < 3; i++) q.sph(0.25, M.trash, -0.4 + i * 0.4, 1.38, 0.2, 10, 8).scale.set(1, 0.7, 1);
      break;
    }
    case 'workbench': {
      q.rbox(Lx - 0.05, 0.06, Dz - 0.2, 0.01, M.pallet, 0, 0.92, 0.05);
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) q.box(0.05, 0.9, 0.05, M.steel, sx * (Lx / 2 - 0.1), 0.45, 0.05 + sz * 0.3);
      q.box(Lx - 0.2, 0.03, Dz - 0.3, M.metalDark, 0, 0.25, 0.05);
      q.box(Lx - 0.1, 1.0, 0.02, M.cardboard, 0, 1.55, -Dz / 2 + 0.06); // pegboard
      for (let i = 0; i < 9; i++) { const x = -Lx / 2 + 0.3 + i * (Lx - 0.6) / 8; q.box(0.025, 0.2 + (i % 3) * 0.06, 0.015, i % 2 ? M.plasticRed : M.steel, x, 1.6 - (i % 2) * 0.2, -Dz / 2 + 0.08, 0, 0, (i % 3 - 1) * 0.2); }
      q.box(0.18, 0.12, 0.12, M.metalDark, -Lx / 2 + 0.3, 1.01, 0.2); q.box(0.04, 0.04, 0.22, M.steel, -Lx / 2 + 0.3, 1.04, 0.28); // morsa
      q.rbox(0.5, 0.22, 0.24, 0.02, M.plasticRed, 0.4, 1.06, 0.0); q.box(0.3, 0.03, 0.03, M.blackPlastic, 0.4, 1.19, 0.0);
      q.cyl(0.11, 0.11, 0.3, M.steel, Lx / 2 - 0.3, 0.17, 0.25); q.cyl(0.11, 0.11, 0.02, M.plasticRed, Lx / 2 - 0.3, 0.33, 0.25); // galão de óleo
      q.cyl(0.06, 0.08, 0.1, M.metalDark, -0.2, 1.75, -0.05, 0.6, 0, 0); q.box(0.02, 0.4, 0.02, M.metalDark, -0.2, 1.45, -0.2, 0.4, 0, 0); // luminária
      break;
    }
    case 'tires': {
      for (let i = 0; i < 4; i++) { k.tor(0.3, 0.12, M.tire, (rnd() - 0.5) * 0.08, 0.12 + i * 0.22, (rnd() - 0.5) * 0.08, Math.PI / 2, 0, 0); k.cyl(0.19, 0.19, 0.06, M.metalDark, 0, 0.12 + i * 0.22, 0, 0, 0, 0, 12); }
      break;
    }
    case 'toolcab': {
      q.rbox(Lx - 0.1, 0.95, Dz - 0.35, 0.02, M.plasticRed, 0, 0.55, 0);
      for (let i = 0; i < 6; i++) { q.box(Lx - 0.16, 0.005, 0.01, M.blackPlastic, 0, 0.2 + i * 0.13, (Dz - 0.35) / 2 + 0.004); q.box(Lx * 0.6, 0.02, 0.025, M.chrome, 0, 0.26 + i * 0.13, (Dz - 0.35) / 2 + 0.015); }
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) q.cyl(0.04, 0.04, 0.03, M.blackPlastic, sx * (Lx / 2 - 0.15), 0.04, sz * 0.15, 0, 0, Math.PI / 2, 10);
      q.rbox(Lx - 0.2, 0.06, Dz - 0.4, 0.01, M.steel, 0, 1.05, 0);
      q.rbox(0.36, 0.06, 0.1, 0.01, M.plasticYellow, 0.3, 1.11, 0.05, 0, 0.4, 0); // furadeira
      break;
    }
    case 'filing': {
      for (let i = 0; i < Lx; i++) {
        const x = i - (Lx - 1) / 2;
        q.rbox(0.46, 1.3, 0.62, 0.015, M.steel, x, 0.65, -0.1);
        for (let j = 0; j < 4; j++) { q.box(0.42, 0.29, 0.015, M.steel, x, 0.18 + j * 0.31, 0.215); q.box(0.14, 0.025, 0.03, M.chrome, x, 0.27 + j * 0.31, 0.235); q.box(0.08, 0.03, 0.005, M.paper, x, 0.22 + j * 0.31, 0.226); }
      }
      q.rbox(0.3, 0.12, 0.24, 0.01, M.cardboard, -0.2, 1.36, -0.1);
      q.cyl(0.08, 0.06, 0.16, M.soil, 0.25, 1.38, -0.1); for (let i = 0; i < 6; i++) q.plane(0.08, 0.25, M.leaf, 0.25, 1.55, -0.1, 0.2, i, 0.25);
      break;
    }
    case 'cooler': {
      q.rbox(0.36, 1.0, 0.36, 0.03, M.plasticWhite, 0, 0.5, 0);
      q.cyl(0.14, 0.14, 0.36, new THREE.MeshPhysicalMaterial({ color: 0x5aa0e0, roughness: 0.05, transmission: 0.3, transparent: true, opacity: 0.6 }), 0, 1.18, 0);
      q.cyl(0.05, 0.14, 0.06, M.plasticBlue, 0, 1.39, 0);
      for (const sx of [-0.07, 0.07]) q.box(0.03, 0.04, 0.04, sx < 0 ? M.plasticBlue : M.plasticRed, sx, 0.72, 0.19);
      q.box(0.2, 0.02, 0.1, M.metalDark, 0, 0.55, 0.15);
      q.cyl(0.04, 0.035, 0.09, M.paper, 0.12, 1.05, 0.12);
      break;
    }
    case 'fridge': {
      q.rbox(0.8, 1.9, 0.72, 0.03, M.steel, 0, 0.95, -0.1);
      q.box(0.78, 0.005, 0.01, M.blackPlastic, 0, 1.35, 0.265);
      q.box(0.03, 0.5, 0.04, M.chrome, 0.33, 1.6, 0.29); q.box(0.03, 0.4, 0.04, M.chrome, 0.33, 1.0, 0.29);
      const ma = label('fmag', 128, 128, (c2, W, H) => { c2.fillStyle = '#f4efe4'; c2.fillRect(0, 0, W, H); c2.fillStyle = '#222'; c2.font = '16px sans-serif'; ['leite', 'pão', 'café', 'pilhas AA', 'fita silver'].forEach((t, i) => c2.fillText('- ' + t, 10, 26 + i * 20)); });
      q.plane(0.16, 0.2, ma, -0.15, 1.55, 0.267);
      break;
    }
    case 'dining': {
      q.rbox(Lx - 0.3, 0.04, Dz - 0.2, 0.01, M.wood, 0, 0.76, 0);
      for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) q.box(0.05, 0.74, 0.05, M.wood, sx * (Lx / 2 - 0.25), 0.37, sz * (Dz / 2 - 0.2));
      for (const [x, z, r] of [[-0.45, 0.62, 0], [0.45, 0.62, 0.15], [-0.45, -0.62, Math.PI], [0.45, -0.62, Math.PI - 0.2]]) {
        const c = new THREE.Group(); c.position.set(x, 0, z * Dz / 1.4); c.rotation.y = r; inner.add(c); const ck = kit(c);
        ck.box(0.4, 0.04, 0.4, M.wood, 0, 0.45, 0);
        for (const [a, b2] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) ck.box(0.03, 0.45, 0.03, M.wood, a * 0.17, 0.225, b2 * 0.17);
        ck.box(0.4, 0.45, 0.03, M.wood, 0, 0.7, 0.19);
      }
      q.cyl(0.1, 0.08, 0.03, M.plasticWhite, -0.2, 0.79, 0.1); q.cyl(0.1, 0.08, 0.03, M.plasticWhite, 0.25, 0.79, -0.15);
      q.cyl(0.03, 0.03, 0.22, new THREE.MeshPhysicalMaterial({ color: 0x2a6a2a, roughness: 0.05, transparent: true, opacity: 0.7 }), 0.05, 0.89, 0);
      break;
    }
    case 'pallets': {
      const levels = p.h > 1 ? 2 : 1;
      for (let lv = 0; lv < levels; lv++) {
        const y = lv * 0.62;
        for (let s2 = 0; s2 < 3; s2++) k.box(0.95, 0.025, 0.12, M.pallet, 0, y + 0.135, -0.4 + s2 * 0.4);
        for (let s2 = 0; s2 < 5; s2++) k.box(0.1, 0.025, 0.95, M.pallet, -0.42 + s2 * 0.21, y + 0.15, 0);
        for (let s2 = 0; s2 < 3; s2++) for (let s3 = 0; s3 < 3; s3++) k.box(0.1, 0.1, 0.1, M.pallet, -0.42 + s3 * 0.42, y + 0.07, -0.42 + s2 * 0.42);
        for (let i = 0; i < 4; i++) k.box(0.42, 0.42, 0.42, M.cardboard, -0.22 + (i % 2) * 0.44, y + 0.38, -0.22 + Math.floor(i / 2) * 0.44, 0, rnd() * 0.1, 0);
        k.box(0.92, 0.46, 0.92, new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.15, transparent: true, opacity: 0.18, depthWrite: false }), 0, y + 0.39, 0); // filme stretch
      }
      break;
    }
    case 'plant': {
      k.cyl(0.24, 0.18, 0.45, M.blackPlastic, 0, 0.225, 0, 0, 0, 0, 18);
      k.cyl(0.22, 0.22, 0.02, M.soil, 0, 0.43, 0, 0, 0, 0, 16);
      k.cyl(0.025, 0.03, 0.9, M.wood, 0, 0.85, 0, 0.05, 0, 0.04, 6);
      for (let i = 0; i < 26; i++) {
        const a = i * 2.4, r = 0.12 + rnd() * 0.22, y = 0.7 + rnd() * 0.75;
        k.put(new THREE.PlaneGeometry(0.1, 0.18), M.leaf, Math.cos(a) * r, y, Math.sin(a) * r, -0.6 + rnd() * 0.4, -a, rnd() * 0.5).castShadow = true;
      }
      break;
    }
    case 'ac': {
      const n = Math.max(1, Math.round(Lx));
      for (let i = 0; i < n; i++) {
        const x = (i - (n - 1) / 2) * 0.95;
        q.rbox(0.82, 0.75, 0.42, 0.02, M.plasticWhite, x, 0.5, 0);
        q.cyl(0.26, 0.26, 0.02, M.metalDark, x, 0.52, 0.21, Math.PI / 2, 0, 0, 20);
        q.cyl(0.05, 0.05, 0.03, M.steel, x, 0.52, 0.22, Math.PI / 2, 0, 0, 10);
        for (let j = 0; j < 6; j++) q.box(0.52, 0.01, 0.01, M.steel, x, 0.32 + j * 0.075, 0.225);
        q.box(0.86, 0.12, 0.44, M.metalDark, x, 0.06, 0);
        q.cyl(0.02, 0.02, 1.8, M.chrome, x + 0.32, 1.7, -0.15, 0, 0, 0, 6); q.cyl(0.015, 0.015, 1.8, M.blackPlastic, x + 0.36, 1.7, -0.15, 0, 0, 0, 6);
      }
      break;
    }
    case 'sandbags': {
      for (let row = 0; row < 3; row++) for (let i = 0; i < 3 - (row === 2 ? 1 : 0); i++) {
        k.put(rb(0.55, 0.2, 0.32, 0.09), M.sandbag, -0.3 + i * 0.3 + (row % 2) * 0.15 + (row === 2 ? 0.0 : 0), 0.1 + row * 0.2, (rnd() - 0.5) * 0.06, 0, (rnd() - 0.5) * 0.3 + Math.PI / 2, 0).scale.set(1, 1, 1);
      }
      break;
    }
    case 'generator': {
      q.box(0.7, 0.55, 0.5, M.plasticYellow, 0, 0.45, 0);
      for (const sx of [-1, 1]) { q.box(0.04, 0.04, 0.6, M.metalDark, sx * 0.38, 0.12, 0); q.box(0.04, 0.75, 0.04, M.metalDark, sx * 0.38, 0.45, 0.28); q.box(0.04, 0.75, 0.04, M.metalDark, sx * 0.38, 0.45, -0.28); q.box(0.04, 0.04, 0.6, M.metalDark, sx * 0.38, 0.8, 0); }
      q.cyl(0.15, 0.15, 0.06, M.metalDark, 0, 0.45, 0.26, Math.PI / 2, 0, 0, 16);
      q.cyl(0.08, 0.08, 0.2, M.metalDark, -0.25, 0.8, 0.0, 0, 0, Math.PI / 2, 10);
      q.rbox(0.3, 0.3, 0.16, 0.03, M.plasticRed, 0.6, 0.15, 0.3); // galão
      q.tor(0.5, 0.015, M.blackPlastic, -0.2, 0.02, 0.6, Math.PI / 2, 0, 0, Math.PI * 1.2); // cabo no chão
      break;
    }
  }
}

function worldUV2(geo) {
  const p = geo.attributes.position, n = geo.attributes.normal, uv = geo.attributes.uv;
  for (let i = 0; i < p.count; i++) {
    const ax = Math.abs(n.getX(i)), ay = Math.abs(n.getY(i));
    uv.setXY(i, ay > 0.5 ? p.getX(i) / 2 : ax > 0.5 ? p.getZ(i) / 2 : p.getX(i) / 2, ay > 0.5 ? p.getZ(i) / 2 : p.getY(i) / 2);
  }
}
