// Detalhes do mapa: objetos de parede, entulho no chão, fachada, telhado e rua.
// Tudo estático é achatado por material no fim (poucos draw calls). Itens pendurados em
// paredes destrutíveis viram filhos da malha da parede e somem junto com ela.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { C, W, H, WALL_H } from './map.js';
import { mergeStatic } from './merge.js';

const rnd = (() => { let s = 98765; return () => ((s = (s * 16807) % 2147483647) / 2147483647); })();
function canvasTex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}

export function buildDetails(world) {
  const M = world.M, map = world.map;
  const root = new THREE.Group();
  const roofG = new THREE.Group();
  const mesh = (geo, mat, x, y, z, rx = 0, ry = 0, rz = 0, parent = root) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.set(rx, ry, rz); if (!geo.boundingSphere) geo.computeBoundingSphere(); m.castShadow = geo.boundingSphere.radius > 0.15; m.receiveShadow = true; parent.add(m); return m; };
  const box = (w, h, d, mat, x, y, z, rx, ry, rz, parent) => mesh(new THREE.BoxGeometry(w, h, d), mat, x, y, z, rx, ry, rz, parent);
  const rbox = (w, h, d, r, mat, x, y, z, rx, ry, rz, parent) => mesh(new RoundedBoxGeometry(w, h, d, 1, Math.min(r, w / 2 - 0.001, h / 2 - 0.001, d / 2 - 0.001)), mat, x, y, z, rx, ry, rz, parent);
  const cyl = (r1, r2, h, mat, x, y, z, rx, ry, rz, seg = 14, parent) => mesh(new THREE.CylinderGeometry(r1, r2, h, seg), mat, x, y, z, rx, ry, rz, parent);
  const flat = (w, h, mat, x, y, z, ry = 0, parent = root) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.set(x, y, z); m.rotation.set(-Math.PI / 2, 0, ry); m.receiveShadow = true; parent.add(m); return m; };

  // ---------- objetos de parede ----------
  // (x,z) = ponto na face; (nx,nz) = normal apontando para dentro do cômodo
  const hang = (obj, x, z, nx, nz) => {
    obj.position.x = x; obj.position.z = z;
    obj.rotation.y = Math.atan2(nx, nz);
    const cx = Math.floor(x - nx * 0.3), cz = Math.floor(z - nz * 0.3);
    const t = map.get(cx, cz);
    const wm = map.meshes.get(map.idx(cx, cz));
    if (t === C.SOFT && wm && wm.isMesh) { obj.traverse((o) => { if (o.isMesh) o.castShadow = false; }); mergeStatic(obj, { deep: true }); wm.add(obj); }
    else root.add(obj);
    return obj;
  };
  const frameArt = (w, h, tex, x, y, z, nx, nz, frameMat = M.skirting) => {
    const g = new THREE.Group(); g.position.y = y;
    mesh(new THREE.BoxGeometry(w + 0.08, h + 0.08, 0.03), frameMat, 0, 0, 0.015, 0, 0, 0, g);
    const pic = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.5 }));
    pic.position.z = 0.032; g.add(pic);
    return hang(g, x, z, nx, nz);
  };
  const paintingTex = (seed, mood) => canvasTex(256, 192, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, mood[0]); g.addColorStop(0.6, mood[1]); g.addColorStop(1, mood[2]);
    c.fillStyle = g; c.fillRect(0, 0, w, h);
    let s = seed; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    c.fillStyle = 'rgba(20,30,20,0.7)'; c.beginPath(); c.moveTo(0, h * 0.7); for (let x = 0; x <= w; x += 16) c.lineTo(x, h * (0.55 + r() * 0.15)); c.lineTo(w, h); c.lineTo(0, h); c.fill();
    for (let i = 0; i < 400; i++) { c.fillStyle = `rgba(255,255,255,${r() * 0.05})`; c.fillRect(r() * w, r() * h, 3, 3); }
  });
  const poster = (text, sub, bg, fg) => canvasTex(192, 256, (c, w, h) => {
    c.fillStyle = bg; c.fillRect(0, 0, w, h);
    c.fillStyle = fg; c.font = 'bold 30px sans-serif'; c.textAlign = 'center';
    text.split('\n').forEach((t, i) => c.fillText(t, w / 2, 70 + i * 36));
    c.font = '15px sans-serif'; sub.split('\n').forEach((t, i) => c.fillText(t, w / 2, 170 + i * 20));
    c.strokeStyle = fg; c.lineWidth = 6; c.strokeRect(8, 8, w - 16, h - 16);
  });
  const clockTex = canvasTex(128, 128, (c, w) => {
    c.fillStyle = '#f2f0ea'; c.beginPath(); c.arc(64, 64, 60, 0, 7); c.fill();
    c.strokeStyle = '#222'; c.lineWidth = 3; for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; c.beginPath(); c.moveTo(64 + Math.cos(a) * 48, 64 + Math.sin(a) * 48); c.lineTo(64 + Math.cos(a) * 56, 64 + Math.sin(a) * 56); c.stroke(); }
    c.lineWidth = 5; c.beginPath(); c.moveTo(64, 64); c.lineTo(64 + 28 * Math.cos(-2.3), 64 + 28 * Math.sin(-2.3)); c.stroke();
    c.lineWidth = 3; c.beginPath(); c.moveTo(64, 64); c.lineTo(64 + 44 * Math.cos(-0.4), 64 + 44 * Math.sin(-0.4)); c.stroke();
    c.strokeStyle = '#c01818'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(64, 64); c.lineTo(64 + 50 * Math.cos(1.2), 64 + 50 * Math.sin(1.2)); c.stroke(); void w;
  });
  const clock = (x, y, z, nx, nz) => {
    const g = new THREE.Group(); g.position.y = y;
    mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.05, 24), M.blackPlastic, 0, 0, 0.025, Math.PI / 2, 0, 0, g);
    const f = new THREE.Mesh(new THREE.CircleGeometry(0.15, 24), new THREE.MeshStandardMaterial({ map: clockTex, roughness: 0.3 })); f.position.z = 0.052; g.add(f);
    return hang(g, x, z, nx, nz);
  };
  const sconce = (x, y, z, nx, nz) => {
    const g = new THREE.Group(); g.position.y = y;
    mesh(new THREE.BoxGeometry(0.14, 0.2, 0.03), M.steel, 0, 0, 0.015, 0, 0, 0, g);
    mesh(new THREE.CylinderGeometry(0.07, 0.11, 0.16, 14, 1, true), M.wallLamp, 0, 0.02, 0.1, 0, 0, 0, g);
    return hang(g, x, z, nx, nz);
  };
  const outlet = (x, y, z, nx, nz) => { const g = new THREE.Group(); g.position.y = y; mesh(new THREE.BoxGeometry(0.08, 0.12, 0.012), M.plasticWhite, 0, 0, 0.006, 0, 0, 0, g); return hang(g, x, z, nx, nz); };
  const sign = (tex, w, h, x, y, z, nx, nz, mat) => { const g = new THREE.Group(); g.position.y = y; const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat || new THREE.MeshStandardMaterial({ map: tex, roughness: 0.6, transparent: true })); p.position.z = 0.012; g.add(p); mesh(new THREE.BoxGeometry(w, h, 0.01), M.metalDark, 0, 0, 0.004, 0, 0, 0, g); return hang(g, x, z, nx, nz); };

  // corredor: arandelas, quadros, mangueira de incêndio, câmeras
  for (const x of [11.5, 19.5, 29.5, 35.5]) sconce(x, 2.15, 14.999, 0, -1);
  for (const x of [8.2, 23.5, 34.5]) outlet(x, 0.3, 13.001, 0, 1);
  frameArt(0.9, 0.62, paintingTex(11, ['#6a8ab8', '#d8b878', '#3a4a2a']), 13.0, 1.6, 13.001, 0, 1);
  frameArt(0.7, 0.5, paintingTex(23, ['#2a2a40', '#8a4a3a', '#1a1a1a']), 29.0, 1.6, 13.001, 0, 1);
  frameArt(0.6, 0.8, poster('CORVO\nLOGÍSTICA', 'segurança em\nprimeiro lugar', '#1c2a3a', '#f0c030'), 21.5, 1.55, 14.999, 0, -1);
  { const g = new THREE.Group(); g.position.y = 1.3; mesh(new THREE.BoxGeometry(0.6, 0.75, 0.16), M.plasticRed, 0, 0, 0.08, 0, 0, 0, g); mesh(new THREE.BoxGeometry(0.5, 0.6, 0.01), M.glass, 0, 0, 0.165, 0, 0, 0, g); mesh(new THREE.TorusGeometry(0.17, 0.045, 8, 20), M.plasticRed, 0, 0.02, 0.08, 0, 0, 0, g); hang(g, 15.5, 13.001, 0, 1); }
  const camG = (x, z, ry) => { const g = new THREE.Group(); g.position.set(x, WALL_H - 0.15, z); g.rotation.y = ry; mesh(new THREE.BoxGeometry(0.06, 0.12, 0.06), M.plasticWhite, 0, 0.05, 0, 0, 0, 0, g); const b = mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.22, 12), M.plasticWhite, 0, -0.03, 0.1, Math.PI / 2 - 0.4, 0, 0, g); void b; mesh(new THREE.SphereGeometry(0.012, 6, 4), M.ledRed, 0.03, -0.0, 0.2, 0, 0, 0, g); root.add(g); };
  camG(6.15, 13.1, Math.PI * 0.75); camG(37.85, 14.9, -Math.PI * 0.25); camG(16.2, 16.2, Math.PI * 0.25); camG(37.8, 4.2, -Math.PI * 0.75);

  // recepção: letreiro, quadros, relógio, tapete
  const logo = canvasTex(512, 128, (c, w, h) => { c.clearRect(0, 0, w, h); c.fillStyle = '#d9b25a'; c.font = 'bold 74px serif'; c.textAlign = 'center'; c.fillText('CORVO', w / 2, 72); c.font = '26px sans-serif'; c.fillText('L O G Í S T I C A   &   T R A N S P O R T E S', w / 2, 112); });
  sign(logo, 2.4, 0.6, 21.5, 2.35, 16.001, 0, 1, new THREE.MeshStandardMaterial({ map: logo, transparent: true, metalness: 0.7, roughness: 0.3, emissive: 0x2a1c00, emissiveMap: logo }));
  frameArt(1.0, 0.7, paintingTex(41, ['#c86a3a', '#e8c890', '#2a3a2a']), 16.001, 1.7, 21.3, 1, 0);
  frameArt(1.0, 0.7, paintingTex(57, ['#3a5a8a', '#a8c8e8', '#1a2a1a']), 26.999, 1.7, 21.0, -1, 0);
  clock(26.999, 2.4, 17.0, -1, 0);
  const rugT = canvasTex(256, 160, (c, w, h) => { c.fillStyle = '#5a1c1c'; c.fillRect(0, 0, w, h); c.strokeStyle = '#c8a060'; c.lineWidth = 6; c.strokeRect(10, 10, w - 20, h - 20); c.lineWidth = 2; c.strokeRect(22, 22, w - 44, h - 44); for (let i = 0; i < 6; i++) { c.beginPath(); c.arc(w / 2, h / 2, 10 + i * 9, 0, 7); c.stroke(); } });
  flat(2.6, 1.7, new THREE.MeshStandardMaterial({ map: rugT, roughness: 1 }), 23.5, 0.013, 22.45);
  for (const [x, z] of [[18.5, 17.3], [22.8, 19.5], [20.2, 19.2]]) flat(0.21, 0.29, M.paper, x, 0.014, z, rnd() * 3);

  // escritório: calendário, mapa, relógio, quadro de cortiça, lixeiras, papéis no chão
  frameArt(0.4, 0.55, poster('JUN', '1 2 3 4 5 6 7\n8 9 10 11 12 13\n14 15 16 17 18', '#f4f4f0', '#222'), 36.2, 1.6, 4.001, 0, 1, M.plasticWhite);
  frameArt(1.2, 0.8, canvasTex(256, 170, (c, w, h) => { c.fillStyle = '#c8c0a0'; c.fillRect(0, 0, w, h); c.strokeStyle = '#4a6a8a'; c.lineWidth = 3; for (let i = 0; i < 8; i++) { c.beginPath(); c.moveTo(0, 20 + i * 20); c.bezierCurveTo(80, 10 + i * 22, 160, 40 + i * 18, w, 25 + i * 20); c.stroke(); } c.fillStyle = '#c0151b'; for (let i = 0; i < 6; i++) { c.beginPath(); c.arc(30 + i * 37, 40 + (i * 53) % 110, 5, 0, 7); c.fill(); } }), 28.001, 1.6, 5.8, 1, 0);
  clock(28.001, 2.45, 10.2, 1, 0);
  const cork = canvasTex(256, 192, (c, w, h) => { c.fillStyle = '#a07a50'; c.fillRect(0, 0, w, h); for (let i = 0; i < 1200; i++) { c.fillStyle = `rgba(60,40,20,${Math.random() * 0.4})`; c.fillRect(Math.random() * w, Math.random() * h, 2, 2); } for (let i = 0; i < 7; i++) { c.fillStyle = ['#fff8a0', '#f0f0f0', '#a0e0ff'][i % 3]; c.fillRect(15 + (i % 4) * 58, 15 + Math.floor(i / 4) * 85, 48, 60); } });
  frameArt(0.9, 0.65, cork, 37.999, 1.55, 8.0, -1, 0, M.wood);
  for (const [x, z] of [[33.2, 4.35], [37.6, 9.4]]) { cyl(0.15, 0.12, 0.32, M.metalDark, x, 0.16, z, 0, 0, 0, 12); flat(0.2, 0.2, M.paper, x, 0.31, z, 0.3); }
  for (let i = 0; i < 10; i++) flat(0.21, 0.29, M.paper, 29 + rnd() * 7.5, 0.014 + i * 0.0005, 7.3 + rnd() * 1.2, rnd() * 6);

  // cozinha: relógio, cardápio, lixeira, balde de esfregão, cacos
  clock(29.6, 2.3, 23.999, 0, -1);
  frameArt(0.45, 0.6, poster('LAVE AS\nMÃOS', 'higiene é\nobrigatória', '#e8f4f0', '#1a6a4a'), 37.999, 1.55, 22.2, -1, 0, M.plasticWhite);
  cyl(0.16, 0.14, 0.45, M.steel, 35.6, 0.225, 16.3); cyl(0.165, 0.165, 0.03, M.steel, 35.6, 0.46, 16.3);
  cyl(0.17, 0.15, 0.3, M.plasticYellow, 28.5, 0.15, 22.6); cyl(0.012, 0.012, 1.2, M.wood, 28.55, 0.7, 22.55, 0.15, 0, 0.1, 6);
  for (let i = 0; i < 6; i++) mesh(new THREE.CircleGeometry(0.04 + rnd() * 0.05, 3), M.plasticWhite, 32 + rnd() * 1.2, 0.014, 21.3 + rnd() * 0.8, -Math.PI / 2, 0, rnd() * 6).castShadow = false;

  // garagem: talha de corrente, galões, vassoura, ralo, faixa de risco, manchas de óleo
  { const x = 9.5, z = 7.5; box(0.3, 0.2, 0.25, M.plasticYellow, x, WALL_H - 0.42, z); for (let i = 0; i < 16; i++) mesh(new THREE.TorusGeometry(0.025, 0.007, 4, 8), M.steel, x + 0.05, WALL_H - 0.56 - i * 0.045, z, 0, i % 2 ? Math.PI / 2 : 0, Math.PI / 2); mesh(new THREE.TorusGeometry(0.05, 0.012, 6, 12, Math.PI * 1.4), M.steel, x + 0.05, WALL_H - 1.3, z, 0, 0, Math.PI * 0.8); }
  for (const [x, z, c] of [[13.6, 6.3, M.plasticRed], [13.3, 6.4, M.green], [6.4, 10.0, M.plasticRed]]) { rbox(0.18, 0.38, 0.3, 0.02, c, x, 0.19, z, 0, rnd(), 0); box(0.04, 0.06, 0.04, M.blackPlastic, x, 0.4, z); }
  cyl(0.012, 0.012, 1.3, M.wood, 6.15, 0.65, 5.5, 0, 0, 0.25, 6); rbox(0.25, 0.08, 0.06, 0.02, M.plasticRed, 6.3, 0.05, 5.5);
  flat(0.5, 0.5, M.steel, 11.5, 0.012, 8.6);
  const hazard = canvasTex(256, 32, (c, w, h) => { for (let i = -2; i < 20; i++) { c.fillStyle = i % 2 ? '#111' : '#e8b810'; c.beginPath(); c.moveTo(i * 16, 0); c.lineTo(i * 16 + 16, 0); c.lineTo(i * 16, h); c.lineTo(i * 16 - 16, h); c.fill(); } });
  const hazM = new THREE.MeshStandardMaterial({ map: hazard, roughness: 0.6 });
  { const m = flat(3.0, 0.22, hazM, 6.25, 0.012, 8.5, Math.PI / 2); m.castShadow = false; }
  for (const [x, z, r] of [[9.3, 7.2, 0.6], [8.6, 9.8, 0.4], [12.2, 9.0, 0.3]]) { const m = new THREE.Mesh(new THREE.CircleGeometry(r, 20), M.stain); m.rotation.x = -Math.PI / 2; m.position.set(x, 0.013, z); m.scale.set(1, 0.7 + rnd() * 0.4, 1); root.add(m); }
  sign(canvasTex(256, 128, (c, w, h) => { c.fillStyle = '#c01818'; c.fillRect(0, 0, w, h); c.fillStyle = '#fff'; c.font = 'bold 40px sans-serif'; c.textAlign = 'center'; c.fillText('PROIBIDO', w / 2, 52); c.fillText('FUMAR', w / 2, 100); }), 0.5, 0.25, 6.001, 2.0, 5.5, 1, 0);

  // cativeiro: colchão, baldes, garrafas, correntes, tripé com câmera, marcas na parede, latas
  { const g = new THREE.Group(); g.position.set(24.1, 0, 8.6); g.rotation.y = 0.15; root.add(g); rbox(0.95, 0.18, 1.95, 0.06, M.mattress, 0, 0.09, 0, 0, 0, 0, g); rbox(0.5, 0.1, 0.3, 0.04, M.plasticWhite, 0, 0.21, -0.7, 0.1, 0, 0, g); flat(0.9, 1.2, M.fabricBlue, 0.05, 0.19, 0.3, 0.2, g); }
  cyl(0.15, 0.12, 0.3, M.blueLight === undefined ? M.plasticBlue : M.plasticBlue, 16.6, 0.15, 8.6); cyl(0.15, 0.12, 0.3, M.steel, 16.5, 0.15, 9.1);
  for (let i = 0; i < 7; i++) { const x = 19.6 + rnd() * 0.5, z = 4.3 + rnd() * 0.3; cyl(0.035, 0.035, 0.24, new THREE.MeshPhysicalMaterial({ color: 0x9ac8e8, roughness: 0.05, transparent: true, opacity: 0.5 }), x, i < 5 ? 0.12 : 0.03, z, i < 5 ? 0 : Math.PI / 2, 0, 0, 8); }
  for (let i = 0; i < 12; i++) mesh(new THREE.TorusGeometry(0.035, 0.009, 4, 8), M.steel, 22.0 + i * 0.05, 0.012, 7.0 + Math.sin(i) * 0.06, i % 2 ? Math.PI / 2 : 0, 0, 0);
  { const g = new THREE.Group(); g.position.set(19.4, 0, 7.6); g.rotation.y = -Math.PI / 2; root.add(g); for (let i = 0; i < 3; i++) { const a = i / 3 * Math.PI * 2; cyl(0.01, 0.01, 1.4, M.metalDark, Math.cos(a) * 0.22, 0.66, Math.sin(a) * 0.22, Math.sin(a) * 0.3, 0, -Math.cos(a) * 0.3, 6, g); } rbox(0.18, 0.12, 0.24, 0.02, M.blackPlastic, 0, 1.4, 0, 0, 0, 0, g); cyl(0.04, 0.045, 0.1, M.blackPlastic, 0, 1.4, -0.15, Math.PI / 2, 0, 0, 12, g); mesh(new THREE.SphereGeometry(0.012, 6, 4), M.ledRed, 0.06, 1.48, -0.1, 0, 0, 0, g); }
  const tally = canvasTex(256, 128, (c, w, h) => { c.clearRect(0, 0, w, h); c.strokeStyle = 'rgba(30,25,20,0.8)'; c.lineWidth = 4; for (let gI = 0; gI < 4; gI++) { for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(20 + gI * 58 + i * 10, 30); c.lineTo(22 + gI * 58 + i * 10, 95); c.stroke(); } c.beginPath(); c.moveTo(14 + gI * 58, 80); c.lineTo(60 + gI * 58, 40); c.stroke(); } });
  sign(tally, 0.8, 0.4, 16.001, 1.0, 6.2, 1, 0, new THREE.MeshStandardMaterial({ map: tally, transparent: true, depthWrite: false, roughness: 1 }));
  for (let i = 0; i < 5; i++) cyl(0.035, 0.035, 0.1, M.steel, 25.0 + rnd() * 0.6, i < 3 ? 0.05 : 0.035, 9.0 + rnd() * 0.5, i < 3 ? 0 : Math.PI / 2, 0, 0, 10);
  rbox(0.4, 0.04, 0.4, 0.01, M.cardboard, 25.4, 0.02, 9.4, 0, 0.4, 0);

  // depósito: paleteira, faixas de corredor no chão, escada, placa de área restrita
  { const g = new THREE.Group(); g.position.set(13.4, 0, 22.7); g.rotation.y = Math.PI / 2; root.add(g); for (const sx of [-0.2, 0.2]) box(0.16, 0.06, 1.1, M.orange, sx, 0.06, -0.1, 0, 0, 0, g); box(0.55, 0.3, 0.2, M.orange, 0, 0.2, 0.5, 0, 0, 0, g); cyl(0.015, 0.015, 1.1, M.metalDark, 0, 0.75, 0.75, -0.35, 0, 0, 6, g); box(0.3, 0.03, 0.03, M.blackPlastic, 0, 1.25, 0.95, 0, 0, 0, g); for (const sx of [-0.2, 0.2]) cyl(0.04, 0.04, 0.05, M.blackPlastic, sx, 0.04, -0.6, 0, 0, Math.PI / 2, 8, g); }
  const yl = new THREE.MeshStandardMaterial({ color: 0xe0b010, roughness: 0.7 });
  for (const x of [9.1, 10.9]) { const m = flat(0.08, 6.8, yl, x, 0.013, 19.6); m.castShadow = false; }
  { const g = new THREE.Group(); g.position.set(6.25, 0, 19.0); g.rotation.z = -0.22; root.add(g); for (const sz of [-0.2, 0.2]) box(0.05, 2.4, 0.05, M.steel, 0.25, 1.2, sz, 0, 0, 0, g); for (let i = 0; i < 7; i++) box(0.03, 0.03, 0.4, M.steel, 0.25, 0.25 + i * 0.3, 0, 0, 0, 0, g); }
  sign(canvasTex(256, 128, (c, w, h) => { c.fillStyle = '#f0c020'; c.fillRect(0, 0, w, h); c.fillStyle = '#111'; c.font = 'bold 34px sans-serif'; c.textAlign = 'center'; c.fillText('ÁREA', w / 2, 52); c.fillText('RESTRITA', w / 2, 96); }), 0.5, 0.25, 6.001, 2.0, 20.5, 1, 0);

  // ---------- fachada ----------
  // rodapé de concreto, peitoris, calhas, luminárias externas, quadro de luz
  const plinth = [], sills = [];
  for (let z = 3; z <= 24; z++) for (let x = 5; x <= 38; x++) {
    const t = map.get(x, z);
    if (!(t === C.HARD || t === C.SOFT || t === C.WINDOW)) continue;
    for (const [fx, fz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nt = map.get(x + fx, z + fz);
      if (nt !== C.OUT && nt !== C.PROP) continue;
      if (map.roof[map.idx(x + fx, z + fz)]) continue;
      const g = new THREE.BoxGeometry(1.0, 0.45, 0.06); g.rotateY(Math.atan2(fx, fz)); g.translate(x + 0.5 + fx * 0.53, 0.225, z + 0.5 + fz * 0.53);
      plinth.push(g);
      if (t === C.WINDOW) for (const s of [1, -1]) { const sg = new THREE.BoxGeometry(1.12, 0.06, 0.14); sg.rotateY(Math.atan2(fx, fz)); sg.translate(x + 0.5 + fx * s * 0.55, 0.9, z + 0.5 + fz * s * 0.55); sills.push(sg); }
    }
  }
  const pm = new THREE.Mesh(mergeG(plinth), M.concrete); pm.receiveShadow = true; pm.castShadow = true; root.add(pm);
  if (sills.length) { const sm = new THREE.Mesh(mergeG(sills), M.concrete); sm.castShadow = true; root.add(sm); }
  for (const [x, z] of [[4.9, 2.9], [39.1, 2.9], [4.9, 25.1], [39.1, 25.1], [21.5 - 4, 25.05], [30.5, 25.05]]) { cyl(0.06, 0.06, WALL_H + 0.5, M.metalDark, x, (WALL_H + 0.5) / 2, z, 0, 0, 0, 10); for (let i = 1; i < 4; i++) box(0.16, 0.03, 0.03, M.metalDark, x, i * 0.9, z); cyl(0.09, 0.06, 0.2, M.metalDark, x, 0.1, z + (z > 20 ? 0.1 : -0.1), 0.6 * (z > 20 ? 1 : -1), 0, 0, 10); }
  const extLamp = (x, z, nx, nz) => { const g = new THREE.Group(); g.position.y = 2.6; mesh(new THREE.BoxGeometry(0.3, 0.18, 0.12), M.metalDark, 0, 0, 0.06, 0, 0, 0, g); mesh(new THREE.BoxGeometry(0.24, 0.1, 0.02), M.wallLamp, 0, -0.02, 0.125, 0, 0, 0, g); g.position.x = x; g.position.z = z; g.rotation.y = Math.atan2(nx, nz); root.add(g); };
  extLamp(22.0, 24.999 + 0.0, 0, 1); extLamp(38.999 + 0.001, 20.6, 1, 0); extLamp(5.0 - 0.001, 6.4, -1, 0); extLamp(5.0 - 0.001, 15.4, -1, 0);
  { const g = new THREE.Group(); g.position.set(39.0, 1.3, 22.5); g.rotation.y = Math.PI / 2; root.add(g); rbox(0.5, 0.7, 0.18, 0.02, M.steel, 0, 0, 0.09, 0, 0, 0, g); box(0.2, 0.2, 0.01, M.darkGlass, 0, 0.1, 0.185, 0, 0, 0, g); cyl(0.03, 0.03, 2.0, M.metalDark, 0.15, 1.35, 0.05, 0, 0, 0, 8, g); }
  // fiação: do poste até a fachada (catenária)
  const wire = (ax, ay, az, bx, by, bz, sag) => { const pts = []; for (let i = 0; i <= 12; i++) { const t = i / 12; pts.push(new THREE.Vector3(ax + (bx - ax) * t, ay + (by - ay) * t - Math.sin(t * Math.PI) * sag, az + (bz - az) * t)); } const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 16, 0.012, 4), M.blackPlastic); m.castShadow = false; root.add(m); };
  wire(42.5, 6.3, 9, 39.0, 3.1, 11.5, 0.5); wire(42.5, 6.1, 9, 39.0, 3.0, 12.0, 0.6); wire(9, 6.3, 27, 12.0, 3.1, 25.0, 0.4); wire(35, 6.3, 27, 31, 3.1, 25.0, 0.4);

  // ---------- telhado (some com o teto no modo comando) ----------
  for (const [x, z] of [[12, 8], [31, 19], [33.5, 7]]) { const g = new THREE.Group(); g.position.set(x, WALL_H + 0.27, z); roofG.add(g); rbox(1.2, 0.6, 0.9, 0.03, M.plasticWhite, 0, 0.3, 0, 0, 0, 0, g); cyl(0.32, 0.32, 0.04, M.metalDark, 0, 0.62, 0, 0, 0, 0, 20, g); box(1.24, 0.06, 0.94, M.metalDark, 0, 0.03, 0, 0, 0, 0, g); }
  for (const [x, z] of [[18, 6], [24, 20], [9, 19], [35, 13]]) { const g = new THREE.Group(); g.position.set(x, WALL_H + 0.27, z); roofG.add(g); cyl(0.12, 0.12, 0.5, M.steel, 0, 0.25, 0, 0, 0, 0, 12, g); cyl(0.2, 0.2, 0.12, M.steel, 0, 0.52, 0, 0, 0, 0, 12, g); }
  { const g = new THREE.Group(); g.position.set(27, WALL_H + 0.27, 5.5); roofG.add(g); cyl(0.75, 0.75, 1.3, M.plasticBlue, 0, 0.85, 0, 0, 0, 0, 20, g); cyl(0.78, 0.7, 0.12, M.plasticBlue, 0, 1.56, 0, 0, 0, 0, 20, g); for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) box(0.06, 0.25, 0.06, M.steel, sx * 0.5, 0.12, sz * 0.5, 0, 0, 0, g); }
  { const g = new THREE.Group(); g.position.set(8, WALL_H + 0.27, 4.5); roofG.add(g); cyl(0.02, 0.03, 3.2, M.steel, 0, 1.6, 0, 0, 0, 0, 6, g); for (let i = 0; i < 4; i++) box(0.9 - i * 0.15, 0.02, 0.02, M.steel, 0, 2.2 + i * 0.25, 0, 0, 0, 0, g); mesh(new THREE.SphereGeometry(0.035, 6, 4), M.redLight, 0, 3.22, 0, 0, 0, 0, g); }
  for (let x = 6; x < 38; x += 3) box(0.04, 0.06, 0.3, M.metalDark, x + 0.5, WALL_H + 0.3, 14);

  // ---------- rua ----------
  const tapeT = canvasTex(512, 32, (c, w, h) => { c.fillStyle = '#f2c200'; c.fillRect(0, 0, w, h); c.fillStyle = '#111'; c.font = 'bold 22px sans-serif'; for (let i = 0; i < 3; i++) c.fillText('POLÍCIA  NÃO ULTRAPASSE', 6 + i * 170, 24); });
  const tapeM = new THREE.MeshStandardMaterial({ map: tapeT, roughness: 0.6, side: THREE.DoubleSide });
  const tape = (ax, az, bx, bz, y = 0.9) => { const l = Math.hypot(bx - ax, bz - az); const m = new THREE.Mesh(new THREE.PlaneGeometry(l, 0.07), tapeM); m.position.set((ax + bx) / 2, y - 0.04, (az + bz) / 2); m.rotation.set(0, -Math.atan2(bz - az, bx - ax), 0.02); tapeT.repeat.set(1, 1); root.add(m); };
  tape(18.5, 27.5, 25.5, 27.5); tape(8.5, 26.5, 12.2, 28.2); tape(32.8, 29.5, 36.5, 27.5); tape(16.5, 27.5, 18.5, 27.5);
  const cone = (x, z) => { cyl(0.03, 0.17, 0.55, M.orange, x, 0.3, z, 0, 0, 0, 14); box(0.38, 0.04, 0.38, M.orange, x, 0.02, z); cyl(0.105, 0.13, 0.08, M.plasticWhite, x, 0.28, z, 0, 0, 0, 14); };
  for (const [x, z] of [[15.6, 28.0], [15.8, 30.2], [29.0, 28.4], [33.6, 31.2], [19.6, 25.6], [24.4, 25.6]]) cone(x, z);
  for (const [x, z] of [[2.4, 12.7], [3.5, 12.5], [3.0, 13.0], [41.6, 18.6], [40.9, 18.4]]) { const m = mesh(new THREE.SphereGeometry(0.32, 10, 8), M.trash, x, 0.22, z); m.scale.set(1, 0.75, 0.9); m.rotation.y = rnd() * 3; mesh(new THREE.ConeGeometry(0.08, 0.14, 6), M.trash, x, 0.5, z); }
  for (const [x, z] of [[21.5, 30.5], [9.5, 32]]) { cyl(0.42, 0.42, 0.03, M.metalDark, x, 0.015, z, 0, 0, 0, 24).castShadow = false; for (let i = -2; i <= 2; i++) box(0.6 - Math.abs(i) * 0.1, 0.005, 0.03, M.blackPlastic, x, 0.033, z + i * 0.12); }
  const lineM = new THREE.MeshStandardMaterial({ color: 0xdcdcd0, roughness: 0.6, transparent: true, opacity: 0.8 });
  for (let x = 3; x < 44; x += 3) { const m = flat(1.6, 0.12, lineM, x, 0.012, 31.6); m.castShadow = false; }
  for (let i = 0; i < 6; i++) { const m = flat(0.45, 2.0, lineM, 19.2 + i * 0.85, 0.012, 28.2); m.castShadow = false; }
  { const m = new THREE.Mesh(new THREE.BoxGeometry(36, 0.16, 0.18), M.concrete); m.position.set(22, 0.08, 27.0); m.receiveShadow = true; root.add(m); }

  mergeStatic(root, { deep: true });
  mergeStatic(roofG, { deep: true });
  map.group.add(root);
  map.ceilingGroup.add(roofG);
}

function mergeG(list) {
  // pequeno atalho local (evita importar BufferGeometryUtils de novo aqui)
  const pos = [], nor = [], uv = [], idx = [];
  let base = 0;
  for (const g of list) {
    const p = g.attributes.position, n = g.attributes.normal, u = g.attributes.uv;
    for (let i = 0; i < p.count; i++) { pos.push(p.getX(i), p.getY(i), p.getZ(i)); nor.push(n.getX(i), n.getY(i), n.getZ(i)); uv.push(p.getX(i) / 2 + p.getZ(i) / 2, p.getY(i) / 2); }
    const ix = g.index.array; for (let i = 0; i < ix.length; i++) idx.push(ix[i] + base);
    base += p.count;
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  out.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  out.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  out.setIndex(idx);
  return out;
}
void W; void H;
