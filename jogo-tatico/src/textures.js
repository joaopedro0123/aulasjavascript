// Texturas procedurais (geradas em canvas) com mapas de normal derivados da altura.
import * as THREE from 'three';

function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Ruído de valor 2D com várias oitavas, periódico (para tiling perfeito)
function makeNoise(size, seed, octaves = 5, base = 4) {
  const r = rng(seed);
  const out = new Float32Array(size * size);
  let amp = 1, total = 0;
  for (let o = 0; o < octaves; o++) {
    const g = base << o;
    const grid = new Float32Array(g * g);
    for (let i = 0; i < grid.length; i++) grid[i] = r();
    for (let y = 0; y < size; y++) {
      const fy = (y / size) * g, y0 = Math.floor(fy), ty = fy - y0;
      const sy = ty * ty * (3 - 2 * ty);
      for (let x = 0; x < size; x++) {
        const fx = (x / size) * g, x0 = Math.floor(fx), tx = fx - x0;
        const sx = tx * tx * (3 - 2 * tx);
        const a = grid[(y0 % g) * g + (x0 % g)], b = grid[(y0 % g) * g + ((x0 + 1) % g)];
        const c = grid[((y0 + 1) % g) * g + (x0 % g)], d = grid[((y0 + 1) % g) * g + ((x0 + 1) % g)];
        out[y * size + x] += amp * ((a * (1 - sx) + b * sx) * (1 - sy) + (c * (1 - sx) + d * sx) * sy);
      }
    }
    total += amp;
    amp *= 0.5;
  }
  for (let i = 0; i < out.length; i++) out[i] /= total;
  return out;
}

function canvas(size) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  return c;
}

function heightToNormal(h, size, strength) {
  const c = canvas(size);
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(size, size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const l = h[y * size + ((x - 1 + size) % size)], r = h[y * size + ((x + 1) % size)];
      const u = h[((y - 1 + size) % size) * size + x], d = h[((y + 1) % size) * size + x];
      let nx = (l - r) * strength, ny = (u - d) * strength, nz = 1;
      const len = Math.hypot(nx, ny, nz);
      const i = (y * size + x) * 4;
      img.data[i] = (nx / len * 0.5 + 0.5) * 255;
      img.data[i + 1] = (ny / len * 0.5 + 0.5) * 255;
      img.data[i + 2] = (nz / len * 0.5 + 0.5) * 255;
      img.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return c;
}

function toTex(c, srgb = true, repeat = 1) {
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeat, repeat);
  t.anisotropy = 8;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Gera albedo, normal e rugosidade a partir de uma função de pixel
function build(size, seed, fn, normalStrength = 3) {
  const n1 = makeNoise(size, seed, 6, 4);
  const n2 = makeNoise(size, seed + 99, 4, 16);
  const col = canvas(size), rough = canvas(size);
  const cctx = col.getContext('2d'), rctx = rough.getContext('2d');
  const ci = cctx.createImageData(size, size), ri = rctx.createImageData(size, size);
  const h = new Float32Array(size * size);
  const r = rng(seed + 7);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const i = y * size + x;
      const o = fn(x / size, y / size, n1[i], n2[i], r);
      ci.data[i * 4] = o.c[0]; ci.data[i * 4 + 1] = o.c[1]; ci.data[i * 4 + 2] = o.c[2]; ci.data[i * 4 + 3] = 255;
      const rv = Math.max(0, Math.min(255, o.r * 255));
      ri.data[i * 4] = ri.data[i * 4 + 1] = ri.data[i * 4 + 2] = rv; ri.data[i * 4 + 3] = 255;
      h[i] = o.h;
    }
  }
  cctx.putImageData(ci, 0, 0);
  rctx.putImageData(ri, 0, 0);
  return { map: toTex(col), normalMap: toTex(heightToNormal(h, size, normalStrength), false), roughnessMap: toTex(rough, false) };
}

const clamp = (v) => Math.max(0, Math.min(255, v));
const mix = (a, b, t) => a + (b - a) * t;

export function createTextures() {
  const T = {};

  // Concreto
  T.concrete = build(256, 11, (u, v, n, m, r) => {
    const g = 105 + n * 70 + (m - 0.5) * 25 + (r() - 0.5) * 14;
    const stain = Math.max(0, n - 0.62) * 120;
    return { c: [clamp(g - stain), clamp(g - stain * 0.9), clamp(g + 4 - stain)], r: 0.75 + m * 0.2, h: n + m * 0.3 };
  });

  // Asfalto molhado com poças (rugosidade baixa nas poças)
  T.asphalt = build(512, 23, (u, v, n, m, r) => {
    const grain = r() * 30;
    const g = 38 + grain + m * 18;
    const puddle = n > 0.56 ? 1 : n > 0.52 ? (n - 0.52) / 0.04 : 0;
    const d = mix(g, 22, puddle);
    return { c: [clamp(d), clamp(d + 1), clamp(d + 5)], r: mix(0.55 + m * 0.2, 0.04, puddle), h: (1 - puddle) * (grain / 30) * 0.6 };
  }, 2.5);

  // Parede interna pintada com rodapé escuro
  T.drywall = build(256, 31, (u, v, n, m, r) => {
    const lower = v > 0.72;
    let c = lower ? [70, 74, 72] : [176, 172, 160];
    const dirt = (n - 0.5) * 30 + (r() - 0.5) * 6;
    const grime = lower ? 0 : Math.max(0, (v - 0.45)) * 25 * n;
    c = c.map((x) => clamp(x + dirt - grime));
    if (Math.abs(v - 0.72) < 0.008) c = [40, 40, 40];
    return { c, r: lower ? 0.5 : 0.85, h: n * 0.4 + (Math.abs(v - 0.72) < 0.01 ? 1 : 0) };
  }, 2);

  // Tijolo externo
  T.brick = build(256, 47, (u, v, n, m, r) => {
    const rows = 12, cols = 6;
    const row = Math.floor(v * rows);
    const off = row % 2 ? 0.5 / cols : 0;
    const bu = ((u + off) * cols) % 1, bv = (v * rows) % 1;
    const mortar = bu < 0.05 || bv < 0.09;
    const id = Math.floor((u + off) * cols) * 31 + row * 17;
    const tint = ((Math.sin(id * 12.9898) * 43758.5453) % 1 + 1) % 1;
    let c = mortar ? [92, 88, 82] : [mix(110, 150, tint), mix(48, 66, tint), mix(36, 46, tint)];
    c = c.map((x) => clamp(x + (n - 0.5) * 40 + (r() - 0.5) * 10));
    return { c, r: mortar ? 0.95 : 0.8, h: mortar ? 0 : 0.6 + m * 0.4 };
  }, 4);

  // Piso de madeira
  T.wood = build(256, 59, (u, v, n, m, r) => {
    const planks = 5;
    const p = Math.floor(u * planks);
    const pu = (u * planks) % 1;
    const tint = ((Math.sin(p * 78.233) * 43758.5453) % 1 + 1) % 1;
    const grain = Math.sin((v * 40 + n * 8 + p * 3)) * 0.5 + 0.5;
    let c = [mix(96, 140, tint) + grain * 22, mix(62, 90, tint) + grain * 14, mix(38, 52, tint) + grain * 8];
    if (pu < 0.025 || (v + p * 0.37) % 1 < 0.008) c = [30, 22, 16];
    c = c.map((x) => clamp(x + (r() - 0.5) * 8));
    return { c, r: 0.42 + grain * 0.2, h: pu < 0.025 ? 0 : 0.5 + grain * 0.3 };
  }, 2);

  // Cerâmica (cozinha / banheiro)
  T.tiles = build(256, 71, (u, v, n, m, r) => {
    const t = 4;
    const tu = (u * t) % 1, tv = (v * t) % 1;
    const grout = tu < 0.04 || tv < 0.04;
    const check = (Math.floor(u * t) + Math.floor(v * t)) % 2;
    let c = grout ? [70, 70, 66] : check ? [196, 194, 186] : [150, 160, 158];
    c = c.map((x) => clamp(x + (n - 0.5) * 30));
    return { c, r: grout ? 0.9 : 0.18 + m * 0.15, h: grout ? 0 : 1 };
  }, 4);

  // Mármore polido (lobby)
  T.marble = build(512, 83, (u, v, n, m, r) => {
    const vein = Math.abs(Math.sin((u + v) * 9 + n * 14 + m * 3));
    const vv = Math.pow(1 - vein, 18);
    const t = 4;
    const grout = (u * t) % 1 < 0.006 || (v * t) % 1 < 0.006;
    let base = 34 + n * 20;
    let c = [base + vv * 90, base + vv * 86, base + 4 + vv * 80];
    if (grout) c = [18, 18, 18];
    return { c: c.map(clamp), r: 0.08 + m * 0.08, h: grout ? 0 : 1 };
  }, 1);

  // Carpete (escritório)
  T.carpet = build(256, 97, (u, v, n, m, r) => {
    const f = r();
    const g = 52 + f * 26 + n * 14;
    return { c: [clamp(g * 0.55), clamp(g * 0.62), clamp(g * 0.85)], r: 0.98, h: f };
  }, 1.5);

  // Contêiner corrugado
  T.container = build(256, 113, (u, v, n, m, r) => {
    const rib = Math.sin(u * Math.PI * 24);
    const rust = Math.max(0, n - 0.55) * 4;
    let c = [mix(255, 120, rust) * 0.55 + rib * 10, mix(255, 60, rust) * 0.18 + rib * 6, mix(255, 30, rust) * 0.12];
    return { c: c.map((x) => clamp(x + (m - 0.5) * 20)), r: 0.5 + rust * 0.4, h: rib * 0.5 + 0.5 };
  }, 4);

  // Madeira de caixote / barricada
  T.crate = build(256, 131, (u, v, n, m, r) => {
    const boards = 4;
    const bv = (v * boards) % 1;
    const gap = bv < 0.04;
    const grain = Math.sin(u * 60 + n * 10) * 0.5 + 0.5;
    let c = gap ? [28, 20, 12] : [130 + grain * 30, 96 + grain * 22, 58 + grain * 10];
    return { c: c.map((x) => clamp(x + (n - 0.5) * 40)), r: 0.85, h: gap ? 0 : 0.6 + grain * 0.4 };
  }, 3);

  // Camuflagem (tecido)
  T.camoTan = camo(141, [[120, 104, 78], [92, 80, 60], [140, 124, 96], [70, 62, 48]]);
  T.camoBlack = camo(151, [[40, 42, 44], [58, 60, 62], [30, 30, 32], [72, 74, 70]]);
  T.camoGreen = camo(161, [[74, 82, 60], [56, 62, 46], [96, 100, 76], [44, 46, 36]]);

  // Céu noturno (gradiente)
  T.sky = (() => {
    const c = canvas(512);
    const ctx = c.getContext('2d');
    const g = ctx.createLinearGradient(0, 0, 0, 512);
    g.addColorStop(0, '#05070c');
    g.addColorStop(0.45, '#0b1220');
    g.addColorStop(0.75, '#1c2430');
    g.addColorStop(1, '#2b2a2c');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 512, 512);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  })();

  // Sprites (clarão, fumaça, faísca)
  T.flash = radialSprite([[0, 'rgba(255,250,220,1)'], [0.25, 'rgba(255,200,90,0.9)'], [0.6, 'rgba(255,120,20,0.25)'], [1, 'rgba(0,0,0,0)']], true);
  T.smoke = smokeSprite();
  T.glow = radialSprite([[0, 'rgba(255,255,255,1)'], [0.3, 'rgba(255,255,255,0.35)'], [1, 'rgba(255,255,255,0)']]);
  T.bulletHole = bulletHole();
  T.blood = bloodSplat();
  T.scorch = radialSprite([[0, 'rgba(0,0,0,0.95)'], [0.5, 'rgba(10,8,6,0.7)'], [1, 'rgba(0,0,0,0)']]);
  T.screen = screenTex();
  return T;
}

function camo(seed, cols) {
  const size = 256;
  const a = makeNoise(size, seed, 4, 3), b = makeNoise(size, seed + 5, 4, 5);
  const c = canvas(size);
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(size, size);
  const r = rng(seed);
  for (let i = 0; i < size * size; i++) {
    let k = 0;
    if (a[i] > 0.55) k = 1;
    if (b[i] > 0.58) k = 2;
    if (a[i] < 0.38 && b[i] < 0.45) k = 3;
    const col = cols[k];
    const f = (r() - 0.5) * 12;
    img.data[i * 4] = clamp(col[0] + f); img.data[i * 4 + 1] = clamp(col[1] + f); img.data[i * 4 + 2] = clamp(col[2] + f); img.data[i * 4 + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  return toTex(c, true, 2);
}

function radialSprite(stops, star = false) {
  const c = canvas(128);
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  for (const [o, col] of stops) g.addColorStop(o, col);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  if (star) {
    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 6; i++) {
      ctx.save();
      ctx.translate(64, 64);
      ctx.rotate((i / 6) * Math.PI * 2 + 0.3);
      const lg = ctx.createLinearGradient(0, 0, 64, 0);
      lg.addColorStop(0, 'rgba(255,220,150,0.9)');
      lg.addColorStop(1, 'rgba(255,120,0,0)');
      ctx.fillStyle = lg;
      ctx.beginPath();
      ctx.moveTo(0, -6); ctx.lineTo(60, 0); ctx.lineTo(0, 6);
      ctx.fill();
      ctx.restore();
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function smokeSprite() {
  const size = 128;
  const n = makeNoise(size, 777, 5, 4);
  const c = canvas(size);
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(size, size);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const i = y * size + x;
    const d = Math.hypot(x - 64, y - 64) / 64;
    const a = Math.max(0, 1 - d) ** 1.5 * (0.4 + n[i] * 0.9);
    img.data[i * 4] = img.data[i * 4 + 1] = img.data[i * 4 + 2] = 200 + n[i] * 55;
    img.data[i * 4 + 3] = clamp(a * 255);
  }
  ctx.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function bulletHole() {
  const c = canvas(64);
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, 'rgba(0,0,0,1)');
  g.addColorStop(0.18, 'rgba(10,10,10,1)');
  g.addColorStop(0.3, 'rgba(60,55,50,0.8)');
  g.addColorStop(0.6, 'rgba(40,35,30,0.25)');
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  ctx.strokeStyle = 'rgba(20,20,20,0.6)';
  for (let i = 0; i < 7; i++) {
    const a = Math.random() * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(32, 32);
    ctx.lineTo(32 + Math.cos(a) * (12 + Math.random() * 14), 32 + Math.sin(a) * (12 + Math.random() * 14));
    ctx.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function bloodSplat() {
  const c = canvas(128);
  const ctx = c.getContext('2d');
  const r = rng(5);
  for (let i = 0; i < 40; i++) {
    const a = r() * Math.PI * 2, d = r() * 50;
    ctx.fillStyle = `rgba(${70 + r() * 40},0,0,${0.5 + r() * 0.5})`;
    ctx.beginPath();
    ctx.arc(64 + Math.cos(a) * d * r(), 64 + Math.sin(a) * d * r(), 2 + r() * 14 * (1 - d / 60), 0, Math.PI * 2);
    ctx.fill();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function screenTex() {
  const c = canvas(128);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#021a12';
  ctx.fillRect(0, 0, 128, 128);
  ctx.fillStyle = '#29ff9a';
  ctx.font = '9px monospace';
  for (let i = 0; i < 14; i++) ctx.fillText(Math.random().toString(16).slice(2, 18), 4, 10 + i * 9);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// ---------- Camuflagens por operador (padrões reais) ----------
const camoCache = new Map();
export function camoTexture(pattern, cols, seed = 1) {
  const key = pattern + JSON.stringify(cols) + seed;
  if (camoCache.has(key)) return camoCache.get(key);
  const size = 256;
  const a = makeNoise(size, seed, 4, 3), b = makeNoise(size, seed + 5, 4, 5), d = makeNoise(size, seed + 11, 3, 8);
  const c = canvas(size), ctx = c.getContext('2d');
  const img = ctx.createImageData(size, size);
  const h = new Float32Array(size * size);
  const r = rng(seed);
  // pontos do flecktarn
  const dots = [];
  if (pattern === 'flecktarn') for (let i = 0; i < 520; i++) dots.push([r() * size, r() * size, 2 + r() * 5, 1 + Math.floor(r() * 3)]);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const i = y * size + x;
      let k = 0;
      if (pattern === 'multicam') {
        if (a[i] > 0.53) k = 1;
        if (b[i] > 0.6) k = 2;
        if (d[i] > 0.66 && a[i] < 0.5) k = 3;
      } else if (pattern === 'woodland') {
        const q = a[i] * 0.7 + d[i] * 0.3;
        k = q > 0.6 ? 1 : q < 0.4 ? 2 : 0;
        if (b[i] > 0.63) k = 3;
      } else if (pattern === 'tiger') {
        const w = Math.sin((y / size) * Math.PI * 22 + a[i] * 12 + (x / size) * 4 * Math.PI);
        k = w > 0.55 ? 1 : 0;
        if (w > 0.8 && b[i] > 0.5) k = 3;
        if (w < -0.85) k = 2;
      } else if (pattern === 'digital' || pattern === 'urban') {
        const px = pattern === 'digital' ? 6 : 10;
        const j = Math.floor(y / px) * px * size + Math.floor(x / px) * px;
        k = a[j] > 0.56 ? 1 : b[j] > 0.58 ? 2 : (a[j] < 0.4 && d[j] > 0.5) ? 3 : 0;
      } else if (pattern === 'arctic') {
        k = a[i] > 0.6 ? 1 : b[i] > 0.62 ? 3 : 0;
        if (d[i] > 0.7) k = 2;
      } else if (pattern === 'flecktarn') {
        k = a[i] > 0.62 ? 2 : 0;
      } // solid: k = 0
      if (pattern === 'flecktarn') {
        for (const p of dots) {
          const dx = Math.min(Math.abs(x - p[0]), size - Math.abs(x - p[0])), dy = Math.min(Math.abs(y - p[1]), size - Math.abs(y - p[1]));
          if (dx * dx + dy * dy < p[2] * p[2] * (0.7 + d[i] * 0.6)) { k = p[3]; break; }
        }
      }
      const col = cols[k];
      // trama do tecido (rip-stop)
      const weave = (Math.sin(x * Math.PI) * Math.sin(y * Math.PI * 1.0 + 1.57)) * 0.5 + 0.5;
      const rip = (x % 16 === 0 || y % 16 === 0) ? 1 : 0;
      const f = (r() - 0.5) * 10 + (weave - 0.5) * 10 - rip * 6 + (d[i] - 0.5) * 18;
      img.data[i * 4] = clamp(col[0] + f); img.data[i * 4 + 1] = clamp(col[1] + f); img.data[i * 4 + 2] = clamp(col[2] + f); img.data[i * 4 + 3] = 255;
      h[i] = weave * 0.4 + rip * 0.5 + d[i] * 0.3;
    }
  }
  ctx.putImageData(img, 0, 0);
  const out = { map: toTex(c, true, 2), normalMap: toTex(heightToNormal(h, size, 2.2), false, 2) };
  camoCache.set(key, out);
  return out;
}

// Fitas MOLLE/PALS (colete): albedo em tons de cinza multiplicado pela cor do colete + relevo
let webbingCache = null;
export function webbingTexture() {
  if (webbingCache) return webbingCache;
  const size = 128;
  const c = canvas(size), ctx = c.getContext('2d');
  const img = ctx.createImageData(size, size);
  const h = new Float32Array(size * size);
  const r = rng(4242);
  const n = makeNoise(size, 91, 4, 6);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const i = y * size + x;
      const row = y % 32; // tiras de 1" a cada 1,5"
      const strap = row >= 4 && row < 18;
      const tack = strap && (x % 32 < 3); // costura de travamento
      const edge = strap && (row === 4 || row === 17);
      let v = strap ? 0.92 : 0.78;
      if (edge) v = 0.6;
      if (tack) v = 0.68;
      if (strap && (x + row) % 2 === 0) v -= 0.04; // trama
      v += (n[i] - 0.5) * 0.18 + (r() - 0.5) * 0.05;
      const g = Math.max(0, Math.min(255, v * 255));
      img.data[i * 4] = img.data[i * 4 + 1] = img.data[i * 4 + 2] = g; img.data[i * 4 + 3] = 255;
      h[i] = (strap ? 0.8 : 0.2) - (edge ? 0.3 : 0) - (tack ? 0.2 : 0) + n[i] * 0.15;
    }
  }
  ctx.putImageData(img, 0, 0);
  webbingCache = { map: toTex(c, true, 1), normalMap: toTex(heightToNormal(h, size, 3), false, 1) };
  return webbingCache;
}

// Placas de forro de teto (escritório/recepção)
export function ceilingTileTexture() {
  const size = 256;
  const c = canvas(size), ctx = c.getContext('2d');
  const img = ctx.createImageData(size, size);
  const h = new Float32Array(size * size);
  const n = makeNoise(size, 17, 5, 16), r = rng(5);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const i = y * size + x;
    const grid = x % 128 < 3 || y % 128 < 3;
    const pore = r() < 0.06 ? -18 : 0;
    const v = grid ? 120 : 200 + (n[i] - 0.5) * 22 + pore;
    img.data[i * 4] = v; img.data[i * 4 + 1] = v; img.data[i * 4 + 2] = v * 0.97; img.data[i * 4 + 3] = 255;
    h[i] = grid ? 0 : 0.6 + n[i] * 0.2 + pore / 60;
  }
  ctx.putImageData(img, 0, 0);
  return { map: toTex(c), normalMap: toTex(heightToNormal(h, size, 2.5), false) };
}
