// Mapa "Armazém Corvo" — resgate de refém. Grade de 1 m, colisões, linha de visão, A* e geometria.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

export const C = {
  OUT: 0, FLOOR: 1, HARD: 2, SOFT: 3, BARRICADE: 4, WINDOW: 5, PROP: 6, REINF: 8, RUBBLE: 9, WINOPEN: 10, BOUND: 11,
};
export const W = 46, H = 35;
export const WALL_H = 3.2;

export const ROOMS = [
  { name: 'Garagem', x0: 6, z0: 4, x1: 14, z1: 11, floor: 'concrete', light: 0xffc27a, li: 30 },
  { name: 'Cativeiro', x0: 16, z0: 4, x1: 26, z1: 11, floor: 'wood', light: 0xff9a50, li: 0 },
  { name: 'Escritório', x0: 28, z0: 4, x1: 37, z1: 11, floor: 'carpet', light: 0xbfd8ff, li: 28 },
  { name: 'Corredor', x0: 6, z0: 13, x1: 37, z1: 14, floor: 'wood', light: 0xd8f0ff, li: 0 },
  { name: 'Depósito', x0: 6, z0: 16, x1: 14, z1: 23, floor: 'concrete', light: 0xffd9a0, li: 20 },
  { name: 'Recepção', x0: 16, z0: 16, x1: 26, z1: 23, floor: 'marble', light: 0xffe2b8, li: 34 },
  { name: 'Cozinha', x0: 28, z0: 16, x1: 37, z1: 23, floor: 'tiles', light: 0xe8fff4, li: 30 },
];

export const SPOTS = {
  hostage: { x: 21.5, z: 7.5 },
  extraction: { x0: 1, z0: 29, x1: 5, z1: 33 },
  attackSpawn: [[20.5, 31.5], [22.5, 31.5], [24.5, 31.5], [21.5, 32.8], [23.5, 32.8]],
  defendSpawn: [[19.5, 9.5], [23.5, 9.5], [19.5, 5.5], [24.5, 6.5], [21.5, 10.5]],
  // Posições defensivas: [x, z, direção de vigia (x,z)]
  anchors: [
    [17.2, 10.6, 1, 0.2], [25.6, 4.8, -1, 0.6], [33.5, 10.5, 0, 1], [11.5, 5.5, -1, 0.3], [21.5, 17.0, 0, 1],
    [26.0, 10.8, -0.3, 1], [16.8, 4.8, 1, 0.6], [30.0, 22.0, 0, -1], [8.5, 22.0, 1, -0.5],
  ],
  // Pontos de entrada atacantes [x,z] (exterior -> interior)
  entries: [
    { name: 'Porta principal', out: [21.5, 26.5], in: [21.5, 22] },
    { name: 'Portão da garagem', out: [3, 8.5], in: [7.5, 8.5] },
    { name: 'Porta da cozinha', out: [40.5, 19.5], in: [36.5, 19.5] },
    { name: 'Janela do depósito', out: [10.5, 26.5], in: [10.5, 22.5] },
    { name: 'Janela do escritório', out: [41, 7.5], in: [36.5, 7.5] },
    { name: 'Corredor oeste', out: [3, 14], in: [7, 14] },
  ],
  breachWall: { x: 15, z: 7 }, // parede macia entre garagem e cativeiro
};

// Acabamento de parede por cômodo: cor da tinta, rodapé, lambri/azulejo
const FINISH = {
  'Garagem': { paint: 0xb3b0a8, skirt: 'curb' },
  'Cativeiro': { paint: 0x9c8f72, skirt: 'curb', stain: 1 },
  'Escritório': { paint: 0xc2ccd6, skirt: 'wood', rail: 1 },
  'Corredor': { paint: 0xd6cbb4, skirt: 'wood', rail: 1 },
  'Depósito': { paint: 0xaeb6a6, skirt: 'curb' },
  'Recepção': { paint: 0xe4d6ba, skirt: 'wood', wainscot: 1 },
  'Cozinha': { paint: 0xd4e2da, skirt: 'wood', tiles: 1 },
};
const _c = new THREE.Color();
function paintGeo(geo, hex, grime = 0.72) {
  _c.set(hex);
  const p = geo.attributes.position, n = p.count, col = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const y = p.getY(i), k = grime + (1 - grime) * Math.min(1, y / 1.4);
    col[i * 3] = _c.r * k; col[i * 3 + 1] = _c.g * k; col[i * 3 + 2] = _c.b * k;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return geo;
}
// Peça de acabamento colada numa face de parede (fx,fz = normal da face)
function trimGeo(x, z, fx, fz, y0, h, t, scale = 1.5) {
  const g = new THREE.BoxGeometry(1.0, h, t);
  g.rotateY(Math.atan2(fx, fz));
  g.translate(x + 0.5 + fx * (0.5 + t / 2), y0 + h / 2, z + 0.5 + fz * (0.5 + t / 2));
  worldUV(g, scale);
  return g;
}

export class GameMap {
  constructor() {
    this.type = new Uint8Array(W * H);
    this.h = new Float32Array(W * H);
    this.hp = new Float32Array(W * H);
    this.roof = new Uint8Array(W * H);
    this.meshes = new Map();
    this.layout();
    this.orig = { type: this.type.slice(), h: this.h.slice(), hp: this.hp.slice() };
  }
  // Restaura destruição/reforços entre rodadas
  reset() {
    for (let i = 0; i < this.type.length; i++) {
      if (this.type[i] === this.orig.type[i] && this.hp[i] === this.orig.hp[i]) continue;
      const m = this.meshes.get(i);
      if (m) {
        if (m.isMesh) { m.visible = true; m.material = this.softMats; }
        else { m.planks.visible = true; m.planks.children.forEach((c) => { c.visible = true; }); }
      }
    }
    this.type.set(this.orig.type); this.h.set(this.orig.h); this.hp.set(this.orig.hp);
    if (this.ceilingGroup) this.ceilingGroup.visible = true;
  }
  idx(x, z) { return z * W + x; }
  inb(x, z) { return x >= 0 && z >= 0 && x < W && z < H; }
  get(x, z) { return this.inb(x, z) ? this.type[z * W + x] : C.BOUND; }
  set(x, z, t, h) {
    const i = this.idx(x, z);
    this.type[i] = t;
    this.h[i] = h !== undefined ? h : ({ [C.HARD]: WALL_H, [C.SOFT]: WALL_H, [C.REINF]: WALL_H, [C.BARRICADE]: WALL_H, [C.WINDOW]: WALL_H, [C.BOUND]: 4.5, [C.WINOPEN]: 0.9 })[t] || 0;
    if (t === C.BARRICADE || t === C.WINDOW) this.hp[i] = t === C.BARRICADE ? 260 : 120;
    if (t === C.SOFT) this.hp[i] = 1;
  }
  rect(x0, z0, x1, z1, t, h) { for (let z = z0; z <= z1; z++) for (let x = x0; x <= x1; x++) this.set(x, z, t, h); }

  layout() {
    this.rect(0, 0, W - 1, H - 1, C.OUT);
    // limites (contêineres)
    for (let x = 0; x < W; x++) { this.set(x, 0, C.BOUND); this.set(x, H - 1, C.BOUND); }
    for (let z = 0; z < H; z++) { this.set(0, z, C.BOUND); this.set(W - 1, z, C.BOUND); }
    // prédio
    this.rect(5, 3, 38, 24, C.FLOOR);
    for (let x = 5; x <= 38; x++) { this.set(x, 3, C.HARD); this.set(x, 24, C.HARD); }
    for (let z = 3; z <= 24; z++) { this.set(5, z, C.HARD); this.set(38, z, C.HARD); }
    for (let z = 3; z <= 24; z++) for (let x = 5; x <= 38; x++) this.roof[this.idx(x, z)] = 1;
    // paredes internas macias
    for (let x = 6; x <= 37; x++) { this.set(x, 12, C.SOFT); this.set(x, 15, C.SOFT); }
    for (let z = 4; z <= 11; z++) { this.set(15, z, C.SOFT); this.set(27, z, C.SOFT); }
    for (let z = 16; z <= 23; z++) { this.set(15, z, C.SOFT); this.set(27, z, C.SOFT); }
    for (const [x, z] of [[15, 12], [15, 15], [27, 12], [27, 15]]) this.set(x, z, C.HARD);
    // paredes externas destrutíveis
    for (let x = 17; x <= 25; x++) this.set(x, 3, C.SOFT);
    for (let z = 5; z <= 10; z++) this.set(38, z, C.SOFT);
    // portas e janelas externas
    this.set(21, 24, C.BARRICADE); this.set(22, 24, C.BARRICADE);
    for (let z = 7; z <= 9; z++) this.set(5, z, C.BARRICADE);
    this.set(38, 19, C.BARRICADE);
    this.set(5, 13, C.BARRICADE); this.set(5, 14, C.BARRICADE); this.set(38, 14, C.BARRICADE);
    for (const [x, z] of [[10, 24], [32, 3], [38, 7], [17, 24], [25, 24], [33, 24], [10, 3], [21, 3]]) this.set(x, z, C.WINDOW);
    // aberturas internas
    for (const [x, z] of [[10, 12], [32, 12], [10, 15], [18, 15], [24, 15], [32, 15], [15, 19], [27, 18], [27, 8]]) this.set(x, z, C.FLOOR);
    this.set(21, 12, C.BARRICADE); this.set(22, 12, C.BARRICADE);
    // objetos
    this.props = [];
    const prop = (x0, z0, x1, z1, h, kind) => { this.rect(x0, z0, x1, z1, C.PROP, h); this.props.push({ x0, z0, x1, z1, h, kind }); };
    prop(8, 6, 10, 9, 1.45, 'car');
    prop(12, 5, 13, 5, 1.0, 'crate'); prop(13, 10, 13, 10, 1.0, 'crate');
    prop(18, 5, 18, 6, 1.0, 'crate'); prop(25, 10, 25, 10, 1.0, 'crate'); prop(23, 5, 24, 5, 0.8, 'table');
    prop(30, 6, 31, 6, 2.1, 'rack'); prop(34, 6, 35, 6, 2.1, 'rack');
    prop(30, 9, 31, 9, 0.8, 'desk'); prop(34, 9, 35, 9, 0.8, 'desk');
    prop(8, 17, 8, 20, 2.2, 'shelf'); prop(12, 17, 12, 21, 2.2, 'shelf'); prop(7, 22, 8, 22, 1.0, 'crate');
    prop(19, 18, 23, 18, 1.1, 'counter');
    prop(17, 21, 17, 21, WALL_H, 'pillar'); prop(25, 21, 25, 21, WALL_H, 'pillar');
    prop(23, 22, 24, 22, 0.8, 'sofa');
    prop(29, 16, 34, 16, 1.0, 'kitchen'); prop(31, 20, 33, 20, 1.0, 'kitchen');
    prop(12, 28, 14, 29, 2.4, 'van'); prop(30, 29, 32, 30, 2.4, 'van');
    prop(18, 27, 18, 27, 1.0, 'barrier'); prop(25, 27, 25, 27, 1.0, 'barrier'); prop(8, 26, 8, 26, 1.0, 'barrier'); prop(36, 27, 36, 27, 1.0, 'barrier');
    prop(2, 10, 3, 11, 1.5, 'dumpster'); prop(41, 16, 41, 17, 1.5, 'dumpster');
    prop(41, 26, 42, 26, 1.0, 'crate'); prop(6, 30, 6, 30, 1.0, 'barrier');
    // mobiliário extra (detalhe + cobertura)
    prop(7, 4, 9, 4, 0.95, 'workbench'); prop(6, 11, 6, 11, 0.9, 'tires'); prop(14, 4, 14, 4, 1.15, 'toolcab');
    prop(28, 4, 29, 4, 1.35, 'filing'); prop(37, 11, 37, 11, 1.3, 'cooler');
    prop(37, 16, 37, 16, 1.95, 'fridge'); prop(35, 22, 36, 22, 0.78, 'dining');
    prop(6, 16, 6, 16, 0.6, 'pallets'); prop(14, 16, 14, 16, 1.2, 'pallets');
    prop(16, 16, 16, 16, 1.2, 'plant'); prop(26, 16, 26, 16, 1.2, 'plant'); prop(16, 23, 16, 23, 1.2, 'plant'); prop(26, 23, 26, 23, 1.2, 'plant');
    prop(39, 11, 39, 12, 1.1, 'ac'); prop(4, 20, 4, 21, 1.1, 'ac');
    prop(16, 27, 16, 27, 0.75, 'sandbags'); prop(27, 27, 27, 27, 0.75, 'sandbags');
    prop(43, 21, 43, 22, 1.4, 'generator');
  }

  isWalk(x, z) {
    const t = this.get(x, z);
    return t === C.OUT || t === C.FLOOR || t === C.RUBBLE || t === C.WINOPEN;
  }
  isBlockingAt(wx, wz) { return !this.isWalk(Math.floor(wx), Math.floor(wz)); }
  roomAt(wx, wz) {
    for (const r of ROOMS) if (wx >= r.x0 && wx < r.x1 + 1 && wz >= r.z0 && wz < r.z1 + 1) return r.name;
    return this.roof[this.idx(Math.floor(wx) | 0, Math.floor(wz) | 0)] ? 'Interior' : 'Exterior';
  }
  inExtraction(x, z) { const e = SPOTS.extraction; return x >= e.x0 && x <= e.x1 + 1 && z >= e.z0 && z <= e.z1 + 1; }

  // Colisão de círculo contra a grade; retorna posição corrigida
  collide(px, pz, r) {
    const cx = Math.floor(px), cz = Math.floor(pz);
    for (let z = cz - 1; z <= cz + 1; z++) for (let x = cx - 1; x <= cx + 1; x++) {
      if (this.isWalk(x, z)) continue;
      const nx = Math.max(x, Math.min(px, x + 1)), nz = Math.max(z, Math.min(pz, z + 1));
      const dx = px - nx, dz = pz - nz, d2 = dx * dx + dz * dz;
      if (d2 < r * r) {
        const d = Math.sqrt(d2) || 0.0001;
        if (d2 === 0) { px += 0.01; continue; }
        px = nx + (dx / d) * r; pz = nz + (dz / d) * r;
      }
    }
    return [px, pz];
  }

  // Raio 3D em DDA pela grade. Retorna {t, x, y, z, nx, ny, nz, cx, cz, kind}
  ray(ox, oy, oz, dx, dy, dz, maxT, ignore) {
    const hl = Math.hypot(dx, dz);
    let cx = Math.floor(ox), cz = Math.floor(oz);
    const stepX = dx > 0 ? 1 : -1, stepZ = dz > 0 ? 1 : -1;
    const tdx = Math.abs(dx) > 1e-9 ? Math.abs(1 / dx) : Infinity;
    const tdz = Math.abs(dz) > 1e-9 ? Math.abs(1 / dz) : Infinity;
    let tmx = Math.abs(dx) > 1e-9 ? ((dx > 0 ? cx + 1 - ox : ox - cx) * tdx) : Infinity;
    let tmz = Math.abs(dz) > 1e-9 ? ((dz > 0 ? cz + 1 - oz : oz - cz) * tdz) : Infinity;
    let tEnter = 0, axis = -1;
    for (let it = 0; it < 200; it++) {
      const tExit = Math.min(tmx, tmz, maxT);
      const i = this.inb(cx, cz) ? cz * W + cx : -1;
      const ch = i < 0 ? 5 : this.h[i];
      const y0 = oy + dy * tEnter, y1 = oy + dy * tExit;
      // piso
      if (dy < 0 && y1 <= 0) {
        const t = -oy / dy;
        if (ch <= 0 || (ignore && ignore(cx, cz))) return this._hit(t, ox, oy, oz, dx, dy, dz, 0, 1, 0, cx, cz, 'floor');
      }
      // teto
      if (i >= 0 && this.roof[i] && dy > 0 && y1 >= WALL_H) {
        const t = (WALL_H - oy) / dy;
        if (t >= tEnter) return this._hit(t, ox, oy, oz, dx, dy, dz, 0, -1, 0, cx, cz, 'ceiling');
      }
      if (ch > 0 && !(ignore && ignore(cx, cz))) {
        if (y0 < ch && axis >= 0) {
          return this._hit(tEnter, ox, oy, oz, dx, dy, dz, axis === 0 ? -stepX : 0, 0, axis === 1 ? -stepZ : 0, cx, cz, 'wall');
        }
        if (axis < 0 && y0 < ch) return this._hit(0, ox, oy, oz, dx, dy, dz, 0, 1, 0, cx, cz, 'wall');
        if (y1 < ch && dy < 0) {
          const t = (ch - oy) / dy;
          return this._hit(t, ox, oy, oz, dx, dy, dz, 0, 1, 0, cx, cz, 'wall');
        }
      }
      if (tExit >= maxT) break;
      tEnter = tExit;
      if (tmx < tmz) { cx += stepX; tmx += tdx; axis = 0; } else { cz += stepZ; tmz += tdz; axis = 1; }
      if (hl < 1e-6) break;
    }
    // sem colisão horizontal; checar piso/teto restantes
    if (dy < 0) { const t = -oy / dy; if (t < maxT) return this._hit(t, ox, oy, oz, dx, dy, dz, 0, 1, 0, cx, cz, 'floor'); }
    return null;
  }
  _hit(t, ox, oy, oz, dx, dy, dz, nx, ny, nz, cx, cz, kind) {
    return { t, x: ox + dx * t, y: oy + dy * t, z: oz + dz * t, nx, ny, nz, cx, cz, kind, type: this.get(cx, cz) };
  }

  // Linha de visão de olho a alvo (paredes bloqueiam; objetos baixos só se abaixo da altura)
  los(ax, ay, az, bx, by, bz) {
    const dx = bx - ax, dy = by - ay, dz = bz - az;
    const L = Math.hypot(dx, dy, dz);
    if (L < 0.01) return true;
    const h = this.ray(ax, ay, az, dx / L, dy / L, dz / L, L);
    return !h || h.t >= L - 0.05;
  }

  // Linha de caminhada (para suavizar caminhos)
  walkable(ax, az, bx, bz, r = 0.3) {
    const L = Math.hypot(bx - ax, bz - az);
    const n = Math.ceil(L / 0.25);
    for (let i = 0; i <= n; i++) {
      const t = i / n, x = ax + (bx - ax) * t, z = az + (bz - az) * t;
      for (const [ox, oz] of [[r, 0], [-r, 0], [0, r], [0, -r], [r * 0.7, r * 0.7], [-r * 0.7, r * 0.7], [r * 0.7, -r * 0.7], [-r * 0.7, -r * 0.7]]) {
        if (!this.isWalk(Math.floor(x + ox), Math.floor(z + oz))) return false;
      }
    }
    return true;
  }

  // A* com custos (barricadas = quebráveis, fogo = evitar)
  path(sx, sz, gx, gz, opts = {}) {
    const start = this.idx(Math.floor(sx), Math.floor(sz));
    let goal = this.idx(Math.floor(gx), Math.floor(gz));
    if (!this.passCost(goal % W, (goal / W) | 0, opts)) {
      // procurar célula transitável mais próxima
      let best = -1, bd = 1e9;
      const gx0 = Math.floor(gx), gz0 = Math.floor(gz);
      for (let z = gz0 - 3; z <= gz0 + 3; z++) for (let x = gx0 - 3; x <= gx0 + 3; x++) {
        if (this.inb(x, z) && this.isWalk(x, z)) { const d = (x - gx0) ** 2 + (z - gz0) ** 2; if (d < bd) { bd = d; best = this.idx(x, z); } }
      }
      if (best < 0) return null;
      goal = best;
    }
    const N = W * H;
    const g = new Float32Array(N).fill(Infinity);
    const came = new Int32Array(N).fill(-1);
    const closed = new Uint8Array(N);
    const heap = [];
    const push = (i, f) => { heap.push([f, i]); let k = heap.length - 1; while (k > 0) { const p = (k - 1) >> 1; if (heap[p][0] <= heap[k][0]) break; [heap[p], heap[k]] = [heap[k], heap[p]]; k = p; } };
    const pop = () => { const top = heap[0]; const last = heap.pop(); if (heap.length) { heap[0] = last; let k = 0; for (;;) { const l = 2 * k + 1, r = l + 1; let m = k; if (l < heap.length && heap[l][0] < heap[m][0]) m = l; if (r < heap.length && heap[r][0] < heap[m][0]) m = r; if (m === k) break; [heap[m], heap[k]] = [heap[k], heap[m]]; k = m; } } return top; };
    const hx = goal % W, hz = (goal / W) | 0;
    g[start] = 0;
    push(start, 0);
    const dirs = [[1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1], [1, 1, 1.414], [1, -1, 1.414], [-1, 1, 1.414], [-1, -1, 1.414]];
    let found = false;
    while (heap.length) {
      const [, cur] = pop();
      if (closed[cur]) continue;
      closed[cur] = 1;
      if (cur === goal) { found = true; break; }
      const cx = cur % W, cz = (cur / W) | 0;
      for (const [ddx, ddz, dc] of dirs) {
        const nx = cx + ddx, nz = cz + ddz;
        if (!this.inb(nx, nz)) continue;
        const pc = this.passCost(nx, nz, opts);
        if (!pc) continue;
        if (ddx && ddz && (!this.isWalk(cx + ddx, cz) || !this.isWalk(cx, cz + ddz))) continue;
        const ni = nz * W + nx;
        const ng = g[cur] + dc * pc;
        if (ng < g[ni]) { g[ni] = ng; came[ni] = cur; push(ni, ng + Math.hypot(nx - hx, nz - hz)); }
      }
    }
    if (!found) return null;
    const cells = [];
    for (let c = goal; c !== -1; c = came[c]) cells.push(c);
    cells.reverse();
    let pts = cells.map((c) => ({ x: (c % W) + 0.5, z: ((c / W) | 0) + 0.5, cell: c }));
    if (pts.length) { pts[pts.length - 1] = { x: gx, z: gz, cell: goal }; if (!this.isWalk(Math.floor(gx), Math.floor(gz))) pts[pts.length - 1] = { x: (goal % W) + 0.5, z: ((goal / W) | 0) + 0.5, cell: goal }; }
    // suavização (string pulling), sem atravessar barricadas
    const out = [pts[0]];
    let i = 0;
    while (i < pts.length - 1) {
      let j = pts.length - 1;
      while (j > i + 1 && !(this.walkable(pts[i].x, pts[i].z, pts[j].x, pts[j].z, 0.32) && !this.anyCost(pts, i, j))) j--;
      out.push(pts[j]);
      i = j;
    }
    return out;
  }
  anyCost(pts, i, j) { for (let k = i; k <= j; k++) { const t = this.type[pts[k].cell]; if (t === C.BARRICADE || t === C.WINDOW || t === C.SOFT) return true; } return false; }
  passCost(x, z, opts) {
    const t = this.get(x, z);
    let c = 0;
    if (t === C.OUT || t === C.FLOOR || t === C.RUBBLE) c = 1;
    else if (t === C.WINOPEN) c = 2.5;
    else if ((t === C.BARRICADE || t === C.WINDOW) && opts.breakable) c = t === C.WINDOW ? 7 : 5;
    else if (t === C.SOFT && opts.breachSoft) c = 4;
    if (c && opts.danger) c += opts.danger(x, z);
    return c;
  }

  // ---------- Geometria 3D ----------
  build(scene, T, mats) {
    this.group = new THREE.Group();
    this.ceilingGroup = new THREE.Group();
    scene.add(this.group);
    scene.add(this.ceilingGroup);
    const drywallGeo = [], brickGeo = [], boundGeo = [];
    this.trim = {};
    const interiorSide = (x, z) => this.inb(x, z) && this.roof[this.idx(x, z)] && this.isInteriorCell(x, z);
    // paredes duras estáticas (faces visíveis apenas)
    for (let z = 0; z < H; z++) for (let x = 0; x < W; x++) {
      const t = this.get(x, z);
      if (t === C.HARD) this.emitCell(x, z, WALL_H, interiorSide, drywallGeo, brickGeo, true);
      if (t === C.BOUND) {
        const g = new THREE.BoxGeometry(1, 4.5, 1); g.translate(x + 0.5, 2.25, z + 0.5); worldUV(g, 2.6); boundGeo.push(g);
      }
    }
    const add = (geos, mat, cast = true) => {
      if (!geos.length) return null;
      const m = new THREE.Mesh(mergeGeometries(geos), mat);
      m.castShadow = cast; m.receiveShadow = true;
      this.group.add(m);
      return m;
    };
    add(drywallGeo, mats.paint);
    add(brickGeo, mats.brick);
    add(boundGeo, mats.container);
    // batentes e vergas nas passagens internas
    const frame = this.trim.skirting || (this.trim.skirting = []), lintels = [];
    const wallish = (t) => t === C.SOFT || t === C.HARD || t === C.REINF || t === C.BARRICADE;
    for (let z = 4; z < 24; z++) for (let x = 6; x < 38; x++) {
      if (this.get(x, z) !== C.FLOOR) continue;
      const alongX = wallish(this.get(x - 1, z)) && wallish(this.get(x + 1, z));
      const alongZ = wallish(this.get(x, z - 1)) && wallish(this.get(x, z + 1));
      if (!alongX && !alongZ) continue;
      const box = (w, h, d, px, py, pz) => { const g = new THREE.BoxGeometry(w, h, d); g.translate(px, py, pz); worldUV(g, 1.5); return g; };
      const top = 2.25;
      if (alongX) {
        frame.push(box(0.07, top, 1.06, x + 0.035, top / 2, z + 0.5), box(0.07, top, 1.06, x + 0.965, top / 2, z + 0.5), box(1, 0.08, 1.06, x + 0.5, top + 0.04, z + 0.5));
        const l = box(1, WALL_H - top, 1, x + 0.5, top + (WALL_H - top) / 2, z + 0.5); lintels.push(paintGeo(l, 0xd8d0c0, 1));
      } else {
        frame.push(box(1.06, top, 0.07, x + 0.5, top / 2, z + 0.035), box(1.06, top, 0.07, x + 0.5, top / 2, z + 0.965), box(1.06, 0.08, 1, x + 0.5, top + 0.04, z + 0.5));
        const l = box(1, WALL_H - top, 1, x + 0.5, top + (WALL_H - top) / 2, z + 0.5); lintels.push(paintGeo(l, 0xd8d0c0, 1));
      }
      this.doorways = this.doorways || []; this.doorways.push([x, z, alongX]);
    }
    add(lintels, mats.paint);
    for (const [k, list] of Object.entries(this.trim)) add(list, mats[k], false);
    this.trim = null;
    // paredes macias (individuais, destrutíveis)
    for (let z = 0; z < H; z++) for (let x = 0; x < W; x++) {
      const t = this.get(x, z);
      if (t === C.SOFT) this.makeSoft(x, z, interiorSide, mats);
      if (t === C.BARRICADE || t === C.WINDOW) this.makeBarricade(x, z, mats, interiorSide);
    }
    // pisos
    const base = new THREE.Mesh(new THREE.PlaneGeometry(W, H), mats.asphalt);
    base.rotation.x = -Math.PI / 2; base.position.set(W / 2, 0, H / 2); base.receiveShadow = true;
    mats.asphalt.map.repeat.set(W / 6, H / 6); mats.asphalt.normalMap.repeat.copy(mats.asphalt.map.repeat); mats.asphalt.roughnessMap.repeat.copy(mats.asphalt.map.repeat);
    this.group.add(base);
    const sidewalk = new THREE.Mesh(new THREE.BoxGeometry(36, 0.12, 2), mats.concrete);
    sidewalk.position.set(22, 0.06, 26); sidewalk.receiveShadow = true;
    worldUV(sidewalk.geometry, 2);
    const bfloor = new THREE.Mesh(new THREE.PlaneGeometry(34, 22), mats.concrete);
    bfloor.rotation.x = -Math.PI / 2; bfloor.position.set(22, 0.004, 14); bfloor.receiveShadow = true;
    this.group.add(bfloor);
    for (const r of ROOMS) {
      const w = r.x1 - r.x0 + 1, d = r.z1 - r.z0 + 1;
      const geo = new THREE.PlaneGeometry(w, d);
      geo.rotateX(-Math.PI / 2); geo.translate(r.x0 + w / 2, 0.01, r.z0 + d / 2);
      worldUV(geo, r.floor === 'marble' ? 4 : r.floor === 'tiles' ? 2 : 2.5);
      const m = new THREE.Mesh(geo, mats[r.floor]);
      m.receiveShadow = true;
      this.group.add(m);
    }
    // teto e telhado
    const ceil = new THREE.Mesh(new THREE.PlaneGeometry(34, 22), mats.ceiling);
    ceil.rotation.x = Math.PI / 2; ceil.position.set(22, WALL_H, 14);
    for (const r of ROOMS) {
      const w = r.x1 - r.x0 + 1, d = r.z1 - r.z0 + 1;
      const tiles = ['Escritório', 'Recepção', 'Cozinha', 'Corredor'].includes(r.name);
      const g = new THREE.PlaneGeometry(w, d); g.rotateX(Math.PI / 2); g.translate(r.x0 + w / 2, WALL_H - 0.004, r.z0 + d / 2); worldUV(g, tiles ? 1.2 : 3);
      const cm = new THREE.Mesh(g, tiles ? mats.ceilTile : mats.ceiling); cm.receiveShadow = true; this.ceilingGroup.add(cm);
      if (!tiles) { // vigas metálicas aparentes
        const beams = [];
        for (let bx = r.x0 + 1.5; bx < r.x1 + 0.5; bx += 2.5) {
          const web = new THREE.BoxGeometry(0.06, 0.28, d); web.translate(bx, WALL_H - 0.14, r.z0 + d / 2);
          const fl = new THREE.BoxGeometry(0.2, 0.03, d); fl.translate(bx, WALL_H - 0.28, r.z0 + d / 2);
          beams.push(web, fl);
        }
        const bm = new THREE.Mesh(mergeGeometries(beams), mats.metalDark); bm.castShadow = true; this.ceilingGroup.add(bm);
      }
    }
    const roofM = new THREE.Mesh(new THREE.BoxGeometry(34.4, 0.25, 22.4), mats.roof);
    roofM.position.set(22, WALL_H + 0.14, 14); roofM.castShadow = true;
    this.ceilingGroup.add(ceil, roofM);
    // borda do telhado
    for (const [x, z, w, d] of [[22, 2.9, 34.6, 0.3], [22, 25.1, 34.6, 0.3], [4.9, 14, 0.3, 22.6], [39.1, 14, 0.3, 22.6]]) {
      const p = new THREE.Mesh(new THREE.BoxGeometry(w, 0.5, d), mats.concrete);
      p.position.set(x, WALL_H + 0.4, z); p.castShadow = true;
      this.ceilingGroup.add(p);
    }
    return this.group;
  }
  isInteriorCell(x, z) {
    // célula interna = dentro do prédio e não na casca externa
    return x > 5 && x < 38 && z > 3 && z < 24;
  }
  emitCell(x, z, h, interiorSide, dry, brick) {
    const faces = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    for (const [fx, fz] of faces) {
      const nt = this.get(x + fx, z + fz);
      if (nt === C.HARD || nt === C.BOUND) continue;
      const g = new THREE.PlaneGeometry(1, h);
      const ang = Math.atan2(fx, fz);
      g.rotateY(ang);
      g.translate(x + 0.5 + fx * 0.5, h / 2, z + 0.5 + fz * 0.5);
      worldUV(g, 3.2, true);
      if (interiorSide(x + fx, z + fz)) {
        const fin = FINISH[this.roomAt(x + fx + 0.5, z + fz + 0.5)];
        dry.push(paintGeo(g, fin ? fin.paint : 0xc8c4bc));
        if (fin && this.trim) this.addTrim(this.trim, x, z, fx, fz, fin);
      } else brick.push(g);
    }
    const top = new THREE.PlaneGeometry(1, 1); top.rotateX(-Math.PI / 2); top.translate(x + 0.5, h, z + 0.5); worldUV(top, 3.2);
    brick.push(top);
  }
  // acumula geometrias de acabamento por material
  addTrim(out, x, z, fx, fz, fin) {
    const push = (k, g) => (out[k] || (out[k] = [])).push(g);
    if (fin.skirt === 'wood') push('skirting', trimGeo(x, z, fx, fz, 0, 0.1, 0.02));
    else push('curb', trimGeo(x, z, fx, fz, 0, 0.14, 0.04, 2));
    if (fin.rail) push('skirting', trimGeo(x, z, fx, fz, 0.95, 0.05, 0.025));
    if (fin.wainscot) { push('wainscot', trimGeo(x, z, fx, fz, 0.1, 0.9, 0.018, 1.2)); push('skirting', trimGeo(x, z, fx, fz, 1.0, 0.06, 0.035)); }
    if (fin.tiles) push('walltile', trimGeo(x, z, fx, fz, 0.1, 1.3, 0.012, 1.0));
  }
  makeSoft(x, z, interiorSide, mats) {
    // parede macia: miolo de drywall com faces por lado
    const geos = [[], []], trim = {};
    const faces = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    for (const [fx, fz] of faces) {
      const nt = this.get(x + fx, z + fz);
      if (nt === C.HARD || nt === C.BOUND) continue;
      const g = new THREE.PlaneGeometry(1, WALL_H);
      g.rotateY(Math.atan2(fx, fz));
      g.translate(x + 0.5 + fx * 0.5, WALL_H / 2, z + 0.5 + fz * 0.5);
      worldUV(g, 3.2, true);
      const inside = interiorSide(x + fx, z + fz);
      const fin = inside ? FINISH[this.roomAt(x + fx + 0.5, z + fz + 0.5)] : null;
      geos[inside ? 0 : 1].push(paintGeo(g, fin ? fin.paint : inside ? 0xc8c4bc : 0xffffff, inside ? 0.72 : 1));
      if (fin) this.addTrim(trim, x, z, fx, fz, fin);
    }
    const top = new THREE.PlaneGeometry(1, 1); top.rotateX(-Math.PI / 2); top.translate(x + 0.5, WALL_H, z + 0.5); worldUV(top, 3.2);
    geos[1].push(paintGeo(top, 0xffffff, 1));
    const all = [];
    const groups = [];
    let start = 0;
    for (let k = 0; k < 2; k++) {
      if (!geos[k].length) continue;
      const mg = mergeGeometries(geos[k]);
      all.push(mg);
      groups.push([start, mg.index.count, k]);
      start += mg.index.count;
    }
    const geo = mergeGeometries(all);
    geo.clearGroups();
    for (const [s, c, k] of groups) geo.addGroup(s, c, k);
    this.softMats = [mats.paint, mats.brick];
    const m = new THREE.Mesh(geo, this.softMats);
    m.castShadow = m.receiveShadow = true;
    for (const [k, list] of Object.entries(trim)) {
      const tm = new THREE.Mesh(mergeGeometries(list), mats[k]);
      tm.receiveShadow = true; m.add(tm);
    }
    this.group.add(m);
    this.meshes.set(this.idx(x, z), m);
  }
  makeBarricade(x, z, mats, interiorSide) {
    const t = this.get(x, z);
    const g = new THREE.Group();
    const horiz = this.get(x - 1, z) !== C.FLOOR && this.get(x - 1, z) !== C.OUT && this.get(x + 1, z) !== C.FLOOR && this.get(x + 1, z) !== C.OUT;
    // horiz=true => parede corre no eixo X (abertura voltada para Z)
    const rotY = horiz ? 0 : Math.PI / 2;
    const ext = !interiorSide(x, z - 1) || !interiorSide(x, z + 1) || !interiorSide(x - 1, z) || !interiorSide(x + 1, z);
    const frameMat = ext ? mats.brick : mats.drywall;
    const top = t === C.WINDOW ? 2.2 : 2.3;
    const lintel = new THREE.Mesh(new THREE.BoxGeometry(1, WALL_H - top, 1), frameMat);
    lintel.position.set(0, top + (WALL_H - top) / 2, 0); worldUV(lintel.geometry, 3.2);
    lintel.castShadow = true;
    g.add(lintel);
    const planks = new THREE.Group();
    if (t === C.WINDOW) {
      const sill = new THREE.Mesh(new THREE.BoxGeometry(1, 0.9, 1), frameMat);
      sill.position.y = 0.45; sill.castShadow = true; worldUV(sill.geometry, 3.2);
      g.add(sill);
      const glass = new THREE.Mesh(new THREE.BoxGeometry(1, 1.3, 0.03), mats.glass);
      glass.position.y = 1.55;
      planks.add(glass);
      for (let i = 0; i < 3; i++) {
        const p = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.16, 0.05), mats.plank);
        p.position.set(0, 1.15 + i * 0.4, 0.08); p.rotation.z = (i - 1) * 0.18 + 0.05; p.castShadow = true;
        planks.add(p);
      }
    } else {
      for (let i = 0; i < 6; i++) {
        const p = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.2, 0.06), mats.plank);
        p.position.set(0, 0.25 + i * 0.37, (i % 2 ? 0.06 : -0.06)); p.rotation.z = (Math.sin(x * 7 + z * 3 + i * 11)) * 0.14;
        p.castShadow = true;
        planks.add(p);
      }
      for (const s of [-1, 1]) {
        const p = new THREE.Mesh(new THREE.BoxGeometry(0.12, 2.3, 0.12), mats.metalDark);
        p.position.set(s * 0.48, 1.15, 0); g.add(p);
      }
    }
    g.add(planks);
    g.position.set(x + 0.5, 0, z + 0.5);
    g.rotation.y = rotY;
    this.group.add(g);
    this.meshes.set(this.idx(x, z), { group: g, planks });
  }
}

// Gera UVs em espaço de mundo (tiling consistente). vertical=true mapeia altura 0..WALL_H em v.
export function worldUV(geo, scale, vertical = false) {
  const p = geo.attributes.position, n = geo.attributes.normal, uv = geo.attributes.uv;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const nx = Math.abs(n.getX(i)), ny = Math.abs(n.getY(i));
    let u, v;
    if (ny > 0.5) { u = x / scale; v = z / scale; }
    else if (nx > 0.5) { u = z / scale; v = vertical ? y / WALL_H : y / scale; }
    else { u = x / scale; v = vertical ? y / WALL_H : y / scale; }
    uv.setXY(i, u, v);
  }
  uv.needsUpdate = true;
}
