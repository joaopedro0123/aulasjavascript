// Cenário: objetos, iluminação, céu, chuva, relâmpagos e pós-processamento.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';
import { ROOMS, WALL_H, SPOTS, worldUV } from './map.js';

export function makeWorldMaterials(T) {
  const std = (o) => new THREE.MeshStandardMaterial(o);
  const tex = (t, extra = {}) => std({ map: t.map, normalMap: t.normalMap, roughnessMap: t.roughnessMap, roughness: 1, ...extra });
  const M = {
    concrete: tex(T.concrete, { color: 0xb0b0b0 }),
    asphalt: tex(T.asphalt, { normalScale: new THREE.Vector2(0.6, 0.6), envMapIntensity: 1.6 }),
    drywall: tex(T.drywall, { normalScale: new THREE.Vector2(0.4, 0.4) }),
    brick: tex(T.brick, { color: 0xa8a0a0 }),
    wood: tex(T.wood, { envMapIntensity: 0.7 }),
    tiles: tex(T.tiles, { envMapIntensity: 1.2 }),
    marble: tex(T.marble, { envMapIntensity: 1.6 }),
    carpet: tex(T.carpet),
    container: tex(T.container, { metalness: 0.5 }),
    plank: tex(T.crate),
    crate: tex(T.crate),
    ceiling: std({ color: 0x55575a, roughness: 0.95, map: T.concrete.map }),
    roof: std({ color: 0x1f2022, roughness: 0.6 }),
    glass: new THREE.MeshPhysicalMaterial({ color: 0x9fb8c8, metalness: 0, roughness: 0.04, transparent: true, opacity: 0.22, envMapIntensity: 2 }),
    metalDark: std({ color: 0x2a2c2f, metalness: 0.8, roughness: 0.45 }),
    metal: std({ color: 0x8a8d90, metalness: 0.9, roughness: 0.3 }),
    reinforced: std({ color: 0x5d6166, metalness: 0.85, roughness: 0.35, map: T.concrete.map }),
    blackPlastic: std({ color: 0x111214, roughness: 0.5 }),
    vanWhite: std({ color: 0xd8dade, metalness: 0.4, roughness: 0.25, envMapIntensity: 1.4 }),
    vanBlack: std({ color: 0x141518, metalness: 0.4, roughness: 0.3 }),
    carRed: new THREE.MeshPhysicalMaterial({ color: 0x5a0d10, metalness: 0.6, roughness: 0.25, clearcoat: 1, clearcoatRoughness: 0.08 }),
    tire: std({ color: 0x0c0c0c, roughness: 0.9 }),
    darkGlass: new THREE.MeshPhysicalMaterial({ color: 0x0a0d12, metalness: 0.2, roughness: 0.02, clearcoat: 1 }),
    green: std({ color: 0x1e3b2a, metalness: 0.5, roughness: 0.6 }),
    fabric: std({ color: 0x3b2f2a, roughness: 1 }),
    cardboard: std({ color: 0x9c7a4f, roughness: 0.95 }),
    tubeOn: new THREE.MeshBasicMaterial({ color: 0xf4fbff }),
    tubeWarm: new THREE.MeshBasicMaterial({ color: 0xffd9a0 }),
    bulb: new THREE.MeshBasicMaterial({ color: 0xffb070 }),
    sodium: new THREE.MeshBasicMaterial({ color: 0xffa040 }),
    redLight: new THREE.MeshBasicMaterial({ color: 0xff1020 }),
    blueLight: new THREE.MeshBasicMaterial({ color: 0x1040ff }),
    screen: new THREE.MeshBasicMaterial({ map: T.screen }),
    led: new THREE.MeshBasicMaterial({ color: 0x20ff80 }),
    ledRed: new THREE.MeshBasicMaterial({ color: 0xff2020 }),
    extraction: new THREE.MeshBasicMaterial({ color: 0x3cff9a, transparent: true, opacity: 0.18, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending }),
  };
  for (const k of ['crate', 'plank']) { M[k].map = T.crate.map; }
  return M;
}

function volumeCone(color, radius, height, strength = 0.12) {
  const m = new THREE.Mesh(new THREE.ConeGeometry(radius, height, 28, 1, true), new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    uniforms: { color: { value: new THREE.Color(color) }, strength: { value: strength } },
    vertexShader: 'varying float vY; varying vec3 vN; varying vec3 vV; void main(){ vY = uv.y; vec4 mv = modelViewMatrix*vec4(position,1.); vN = normalize(normalMatrix*normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }',
    fragmentShader: 'uniform vec3 color; uniform float strength; varying float vY; varying vec3 vN; varying vec3 vV; void main(){ float edge = pow(abs(dot(vN, vV)), 1.6); gl_FragColor = vec4(color, pow(vY,1.6)*strength*edge); }',
  }));
  m.renderOrder = 5;
  return m;
}

export class World {
  constructor(scene, map, T, M) {
    this.scene = scene; this.map = map; this.T = T; this.M = M;
    this.flicker = [];
    this.policeLights = [];
    this.leds = [];
    this.lightning = 0;
    this.nextLightning = 6 + Math.random() * 10;
    this.buildProps();
    this.buildDecor();
    this.buildLights();
    this.buildSky();
    this.buildRain();
  }
  add(m, x, y, z, ry = 0, parent = this.map.group) {
    m.position.set(x, y, z); m.rotation.y = ry;
    m.traverse((o) => { if (o.isMesh) { o.castShadow = o.castShadow !== false; o.receiveShadow = true; } });
    parent.add(m);
    return m;
  }
  box(w, h, d, mat) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.castShadow = true; m.receiveShadow = true; return m; }

  buildProps() {
    const M = this.M;
    for (const p of this.map.props) {
      const w = p.x1 - p.x0 + 1, d = p.z1 - p.z0 + 1, cx = p.x0 + w / 2, cz = p.z0 + d / 2;
      const g = new THREE.Group();
      switch (p.kind) {
        case 'crate': {
          for (let i = 0; i < w * d; i++) {
            const c = this.box(0.95, 0.95, 0.95, M.crate);
            c.position.set((i % w) - (w - 1) / 2, 0.475, Math.floor(i / w) - (d - 1) / 2); c.rotation.y = (Math.random() - 0.5) * 0.2; g.add(c);
            const band = this.box(0.97, 0.06, 0.97, M.metalDark); band.position.copy(c.position); band.position.y = 0.2; g.add(band);
          }
          if (Math.random() > 0.4) { const s = this.box(0.6, 0.45, 0.6, M.crate); s.position.set(0.1, 1.18, 0); s.rotation.y = 0.5; g.add(s); }
          break;
        }
        case 'table': case 'desk': {
          const top = this.box(w - 0.1, 0.05, d - 0.1, p.kind === 'desk' ? M.wood : M.metalDark); top.position.y = 0.76; g.add(top);
          for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const l = this.box(0.05, 0.74, 0.05, M.metalDark); l.position.set(sx * (w / 2 - 0.12), 0.37, sz * (d / 2 - 0.12)); g.add(l); }
          if (p.kind === 'desk') {
            for (let i = 0; i < w; i++) {
              const mon = this.box(0.55, 0.34, 0.04, M.blackPlastic); mon.position.set(i - (w - 1) / 2, 1.0, 0.15); g.add(mon);
              const sc = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.29), M.screen); sc.position.set(i - (w - 1) / 2, 1.0, 0.128); sc.rotation.y = Math.PI; g.add(sc);
              const st = this.box(0.05, 0.22, 0.05, M.blackPlastic); st.position.set(i - (w - 1) / 2, 0.86, 0.18); g.add(st);
            }
          } else {
            // laptop, rádio e mapa da operação dos sequestradores
            const lap = this.box(0.35, 0.02, 0.25, M.blackPlastic); lap.position.set(-0.3, 0.8, 0); g.add(lap);
            const lsc = new THREE.Mesh(new THREE.PlaneGeometry(0.33, 0.22), M.screen); lsc.position.set(-0.3, 0.92, 0.12); lsc.rotation.x = -0.3; g.add(lsc);
            const rad = this.box(0.08, 0.2, 0.06, M.blackPlastic); rad.position.set(0.4, 0.88, 0.1); g.add(rad);
          }
          break;
        }
        case 'car': {
          const body = this.box(2.0, 0.7, 4.2, M.carRed); body.position.y = 0.55; g.add(body);
          const cab = this.box(1.75, 0.55, 2.2, M.darkGlass); cab.position.set(0, 1.15, 0.2); g.add(cab);
          const roofc = this.box(1.7, 0.06, 1.9, M.carRed); roofc.position.set(0, 1.44, 0.25); g.add(roofc);
          for (const [sx, sz] of [[-1, -1.35], [1, -1.35], [-1, 1.35], [1, 1.35]]) {
            const t = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.25, 18), M.tire); t.rotation.z = Math.PI / 2; t.position.set(sx * 0.92, 0.34, sz); t.castShadow = true; g.add(t);
            const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.26, 10), M.metal); rim.rotation.z = Math.PI / 2; rim.position.copy(t.position); g.add(rim);
          }
          for (const sx of [-0.7, 0.7]) { const hl = this.box(0.35, 0.12, 0.05, M.tubeWarm); hl.position.set(sx, 0.7, -2.1); g.add(hl); const tl = this.box(0.35, 0.1, 0.05, M.redLight); tl.position.set(sx, 0.7, 2.1); g.add(tl); }
          break;
        }
        case 'rack': {
          for (let i = 0; i < w; i++) {
            const r = this.box(0.9, 2.05, 0.95, M.blackPlastic); r.position.set(i - (w - 1) / 2, 1.025, 0); g.add(r);
            for (let k = 0; k < 14; k++) {
              const led = new THREE.Mesh(new THREE.PlaneGeometry(0.03, 0.015), Math.random() > 0.85 ? M.ledRed : M.led);
              led.position.set(i - (w - 1) / 2 - 0.3 + Math.random() * 0.6, 0.25 + k * 0.12, 0.48);
              g.add(led);
              this.leds.push(led);
              const led2 = led.clone(); led2.position.z = -0.48; led2.rotation.y = Math.PI; g.add(led2); this.leds.push(led2);
            }
          }
          break;
        }
        case 'shelf': {
          const len = Math.max(w, d), alongZ = d > w;
          for (let lvl = 0; lvl < 4; lvl++) {
            const sh = this.box(alongZ ? 0.9 : len - 0.05, 0.04, alongZ ? len - 0.05 : 0.9, M.metalDark); sh.position.y = 0.15 + lvl * 0.62; g.add(sh);
            for (let k = 0; k < len * 2; k++) if (Math.random() > 0.3) {
              const s = 0.3 + Math.random() * 0.25;
              const b = this.box(s, s * 0.8, s, M.cardboard);
              const off = -len / 2 + 0.3 + k * 0.5;
              b.position.set(alongZ ? (Math.random() - 0.5) * 0.3 : off, 0.17 + lvl * 0.62 + s * 0.4, alongZ ? off : (Math.random() - 0.5) * 0.3);
              b.rotation.y = Math.random() * 0.4; g.add(b);
            }
          }
          for (const s of [-1, 1]) for (const e of [-1, 1]) { const post = this.box(0.05, 2.2, 0.05, M.metalDark); post.position.set(alongZ ? s * 0.42 : e * (len / 2 - 0.05), 1.1, alongZ ? e * (len / 2 - 0.05) : s * 0.42); g.add(post); }
          break;
        }
        case 'counter': case 'kitchen': {
          const c = this.box(w - 0.02, 0.95, d - 0.1, p.kind === 'counter' ? M.wood : M.metal); c.position.y = 0.475; g.add(c);
          const top = this.box(w, 0.05, d, p.kind === 'counter' ? M.marble : M.concrete); top.position.y = 0.97; g.add(top);
          if (p.kind === 'counter') { const pc = this.box(0.5, 0.35, 0.05, M.blackPlastic); pc.position.set(0, 1.18, 0); g.add(pc); const sc = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.3), M.screen); sc.position.set(0, 1.18, 0.03); g.add(sc); }
          break;
        }
        case 'pillar': { const c = this.box(0.8, WALL_H, 0.8, M.concrete); c.position.y = WALL_H / 2; worldUV(c.geometry, 2); g.add(c); break; }
        case 'sofa': { const s = this.box(w - 0.1, 0.45, 0.9, M.fabric); s.position.y = 0.3; g.add(s); const b = this.box(w - 0.1, 0.5, 0.2, M.fabric); b.position.set(0, 0.7, 0.35); g.add(b); break; }
        case 'van': {
          const alongX = w > d;
          const vg = new THREE.Group();
          const body = this.box(2.1, 1.9, 4.8, M.vanWhite); body.position.y = 1.25; vg.add(body);
          const stripe = this.box(2.12, 0.35, 4.82, M.vanBlack); stripe.position.y = 1.0; vg.add(stripe);
          const ws = this.box(1.9, 0.7, 0.05, M.darkGlass); ws.position.set(0, 1.75, -2.41); vg.add(ws);
          for (const [sx, sz] of [[-1, -1.6], [1, -1.6], [-1, 1.6], [1, 1.6]]) {
            const t = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.3, 18), M.tire); t.rotation.z = Math.PI / 2; t.position.set(sx * 1.0, 0.4, sz); t.castShadow = true; vg.add(t);
          }
          const bar = this.box(1.4, 0.12, 0.3, M.blackPlastic); bar.position.set(0, 2.26, -1.8); vg.add(bar);
          const r = this.box(0.6, 0.12, 0.28, M.redLight); r.position.set(-0.4, 2.32, -1.8); vg.add(r);
          const b = this.box(0.6, 0.12, 0.28, M.blueLight); b.position.set(0.4, 2.32, -1.8); vg.add(b);
          this.policeLights.push({ r, b });
          for (const sx of [-0.75, 0.75]) { const hl = this.box(0.3, 0.18, 0.05, M.tubeOn); hl.position.set(sx, 0.85, -2.42); vg.add(hl); }
          vg.rotation.y = alongX ? Math.PI / 2 + (p.x0 > 20 ? Math.PI : 0) : 0;
          g.add(vg);
          break;
        }
        case 'barrier': { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.4, 0.95, 4, 1), M.concrete); b.scale.set(1, 1, 2.6); b.rotation.y = Math.PI / 4; b.position.y = 0.475; b.castShadow = true; const s = this.box(0.15, 0.95, 1.6, M.concrete); s.position.y = 0.475; g.add(s, b); break; }
        case 'dumpster': { const b = this.box(w - 0.1, 1.3, d - 0.1, M.green); b.position.y = 0.7; g.add(b); const l = this.box(w, 0.06, d, M.green); l.position.set(0, 1.4, 0); l.rotation.x = 0.12; g.add(l); break; }
      }
      this.add(g, cx, 0, cz);
    }
    // zona de extração
    const e = SPOTS.extraction;
    const ex = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.4, 3, 40, 1, true), M.extraction);
    ex.position.set((e.x0 + e.x1 + 1) / 2, 1.5, (e.z0 + e.z1 + 1) / 2);
    this.map.group.add(ex);
    this.extraction = ex;
    const ring = new THREE.Mesh(new THREE.RingGeometry(2.2, 2.4, 48), M.extraction);
    ring.rotation.x = -Math.PI / 2; ring.position.set(ex.position.x, 0.03, ex.position.z);
    this.map.group.add(ring);
    // cadeira do refém, cordas e lâmpada pendurada
    const chair = new THREE.Group();
    const seat = this.box(0.45, 0.05, 0.45, M.metalDark); seat.position.y = 0.45; chair.add(seat);
    const back = this.box(0.45, 0.5, 0.04, M.metalDark); back.position.set(0, 0.72, 0.22); chair.add(back);
    for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const l = this.box(0.03, 0.45, 0.03, M.metalDark); l.position.set(sx * 0.2, 0.22, sz * 0.2); chair.add(l); }
    this.add(chair, SPOTS.hostage.x + 0.9, 0, SPOTS.hostage.z - 0.6, 0.6);
    // tambor de óleo + cabos
    for (const [x, z] of [[16.7, 10.4], [26.3, 4.6], [6.8, 4.8], [37.2, 22.5], [42, 30], [3, 25]]) {
      const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.9, 16), M.green); drum.position.set(x, 0.45, z); drum.castShadow = true; this.map.group.add(drum);
    }
  }

  buildDecor() {
    const M = this.M, G = this.map.group;
    const canvasTex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
    const plane = (w, h, mat, x, y, z, ry) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.set(x, y, z); m.rotation.y = ry; G.add(m); return m; };
    // placas de saída
    const exitTex = canvasTex(256, 96, (c, w, h) => { c.fillStyle = '#0c7a3c'; c.fillRect(0, 0, w, h); c.fillStyle = '#eaffef'; c.font = 'bold 54px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('SAÍDA ➜', w / 2, h / 2 + 3); });
    const exitMat = new THREE.MeshBasicMaterial({ map: exitTex });
    for (const [x, y, z, ry] of [[22, 2.65, 23.97, Math.PI], [6.03, 2.65, 14, Math.PI / 2], [37.97, 2.65, 19.5, -Math.PI / 2]]) plane(0.42, 0.16, exitMat, x, y, z, ry);
    // dutos de ar no corredor e na garagem
    const duct = (x0, x1, z, y) => { const d = this.box(x1 - x0, 0.32, 0.5, M.metal); d.position.set((x0 + x1) / 2, y, z); d.castShadow = false; G.add(d); for (let x = x0 + 1; x < x1; x += 2.5) { const r = this.box(0.04, 0.36, 0.54, M.metalDark); r.position.set(x, y, z); G.add(r); } };
    duct(6, 37.9, 13.35, 2.92); duct(6, 14.9, 4.5, 2.9);
    // tubulação
    for (const [z, y, c] of [[14.75, 2.98, 0x8c2a1f], [14.6, 2.75, 0x2f4f6a]]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 31.8, 8), new THREE.MeshStandardMaterial({ color: c, roughness: 0.5, metalness: 0.4 })); p.rotation.z = Math.PI / 2; p.position.set(22, y, z); G.add(p); }
    // extintores
    for (const [x, z] of [[6.2, 13.2], [37.8, 14.8], [27.8, 22.8], [14.8, 4.2]]) { const e = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.5, 12), new THREE.MeshStandardMaterial({ color: 0xb01010, roughness: 0.35, metalness: 0.3 })); e.position.set(x, 0.55, z); e.castShadow = true; G.add(e); }
    // quadro de planejamento dos sequestradores (cativeiro)
    const board = canvasTex(512, 320, (c, w, h) => {
      c.fillStyle = '#8a6a44'; c.fillRect(0, 0, w, h);
      for (let i = 0; i < 400; i++) { c.fillStyle = `rgba(60,40,20,${Math.random() * 0.3})`; c.fillRect(Math.random() * w, Math.random() * h, 2, 2); }
      const pins = [];
      for (let i = 0; i < 9; i++) { const x = 30 + (i % 3) * 160 + Math.random() * 30, y = 30 + Math.floor(i / 3) * 95 + Math.random() * 15; c.save(); c.translate(x, y); c.rotate((Math.random() - 0.5) * 0.2); c.fillStyle = i % 4 ? '#e9e4d6' : '#d8d2bf'; c.fillRect(0, 0, 110, 70); c.fillStyle = '#333'; for (let k = 0; k < 4; k++) c.fillRect(8, 10 + k * 13, 40 + Math.random() * 50, 4); c.restore(); pins.push([x + 55, y + 6]); }
      c.strokeStyle = '#c0151b'; c.lineWidth = 2; c.beginPath(); pins.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke();
      c.fillStyle = '#c0151b'; for (const [x, y] of pins) { c.beginPath(); c.arc(x, y, 5, 0, 7); c.fill(); }
    });
    plane(1.6, 1.0, new THREE.MeshStandardMaterial({ map: board, roughness: 0.9 }), 21.5, 1.7, 4.03, 0);
    // quadro branco do escritório
    const wb = canvasTex(512, 256, (c, w, h) => { c.fillStyle = '#eef0f0'; c.fillRect(0, 0, w, h); c.strokeStyle = '#1a3fa0'; c.lineWidth = 3; c.font = '28px sans-serif'; c.fillStyle = '#1a3fa0'; c.fillText('TURNO 02h-06h', 24, 44); c.strokeRect(30, 70, 180, 120); c.beginPath(); c.moveTo(210, 130); c.lineTo(330, 130); c.lineTo(330, 200); c.stroke(); c.fillStyle = '#b01818'; c.fillText('NÃO ABRIR', 300, 90); });
    plane(1.8, 0.9, new THREE.MeshStandardMaterial({ map: wb, roughness: 0.2 }), 32.5, 1.6, 4.03, 0);
    // pichação na fachada
    const tag = canvasTex(512, 256, (c, w, h) => { c.clearRect(0, 0, w, h); c.font = 'italic 900 120px sans-serif'; c.fillStyle = 'rgba(230,40,60,0.85)'; c.shadowColor = 'rgba(230,40,60,0.6)'; c.shadowBlur = 10; c.fillText('CORVO', 30, 160); c.font = '700 40px sans-serif'; c.fillStyle = 'rgba(240,240,240,0.7)'; c.fillText('zona 7', 330, 220); });
    plane(3, 1.5, new THREE.MeshStandardMaterial({ map: tag, transparent: true, depthWrite: false, roughness: 0.8 }), 30, 1.5, 24.02, 0);
    // painel elétrico e caixas de força
    for (const [x, z, ry] of [[14.97, 9.5, -Math.PI / 2], [37.97, 11, -Math.PI / 2]]) { const b = this.box(0.6, 0.8, 0.12, M.metalDark); b.position.set(x - Math.sin(ry) * 0.06 * -1, 1.6, z); b.rotation.y = ry; G.add(b); }
  }

  buildLights() {
    const s = this.scene, M = this.M;
    this.hemi = new THREE.HemisphereLight(0x6f86b0, 0x16120e, 0.35);
    s.add(this.hemi);
    // luar
    const moon = new THREE.DirectionalLight(0x9db6ff, 0.55);
    moon.position.set(-30, 45, -20); moon.target.position.set(22, 0, 17);
    moon.castShadow = true;
    moon.shadow.mapSize.set(2048, 2048);
    Object.assign(moon.shadow.camera, { left: -32, right: 32, top: 32, bottom: -32, near: 10, far: 120 });
    moon.shadow.bias = -0.0006; moon.shadow.normalBias = 0.03;
    s.add(moon, moon.target);
    this.moon = moon;
    // luzes dos cômodos
    for (const r of ROOMS) {
      const cx = (r.x0 + r.x1 + 1) / 2, cz = (r.z0 + r.z1 + 1) / 2;
      const w = r.x1 - r.x0 + 1, d = r.z1 - r.z0 + 1;
      if (r.name === 'Cativeiro') {
        // lâmpada nua balançando
        const pivot = new THREE.Group(); pivot.position.set(SPOTS.hostage.x, WALL_H, SPOTS.hostage.z);
        const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 1.1), M.blackPlastic); cord.position.y = -0.55; pivot.add(cord);
        const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.06, 12, 8), M.bulb); bulb.position.y = -1.12; pivot.add(bulb);
        const shade = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.16, 16, 1, true), M.metalDark); shade.position.y = -1.06; shade.material = M.metalDark.clone(); shade.material.side = THREE.DoubleSide; pivot.add(shade);
        const L = new THREE.SpotLight(0xffa860, 60, 14, Math.PI / 2.6, 0.6, 1.6);
        L.position.y = -1.1; L.castShadow = true; L.shadow.mapSize.set(1024, 1024); L.shadow.bias = -0.001; L.shadow.camera.near = 0.2;
        const tgt = new THREE.Object3D(); tgt.position.y = -5; pivot.add(tgt); L.target = tgt;
        pivot.add(L);
        const fill = new THREE.PointLight(0xff8040, 4, 9, 1.8); fill.position.y = -1.3; pivot.add(fill);
        const cone = volumeCone(0xffa860, 2.4, 2.2, 0.08); cone.position.y = -2.2; pivot.add(cone);
        this.map.ceilingGroup.add(pivot);
        this.swingLamp = pivot;
        this.flicker.push({ light: L, base: 60, mat: M.bulb, rate: 0.03, fill, fillBase: 4 });
        continue;
      }
      const n = r.name === 'Corredor' ? 4 : 2;
      for (let i = 0; i < n; i++) {
        const along = w > d;
        const fx = along ? r.x0 + (w / n) * (i + 0.5) : cx, fz = along ? cz : r.z0 + (d / n) * (i + 0.5);
        const tube = this.box(along ? 1.2 : 0.18, 0.05, along ? 0.18 : 1.2, r.name === 'Garagem' || r.name === 'Depósito' ? M.tubeWarm : M.tubeOn);
        tube.position.set(fx, WALL_H - 0.04, fz); tube.castShadow = false;
        this.map.ceilingGroup.add(tube);
        const housing = this.box(along ? 1.3 : 0.26, 0.04, along ? 0.26 : 1.3, M.metalDark); housing.position.set(fx, WALL_H - 0.01, fz); this.map.ceilingGroup.add(housing);
      }
      const intensity = r.name === 'Corredor' ? 14 : r.li;
      const L = new THREE.PointLight(r.light, intensity, Math.max(w, d) * 0.95, 1.7);
      L.position.set(cx, WALL_H - 0.35, cz);
      s.add(L);
      if (r.name === 'Corredor') {
        const L2 = new THREE.PointLight(r.light, 10, 12, 1.7); L2.position.set(12, WALL_H - 0.35, 14); s.add(L2);
        const L3 = new THREE.PointLight(r.light, 10, 12, 1.7); L3.position.set(32, WALL_H - 0.35, 14); s.add(L3);
        this.flicker.push({ light: L3, base: 10, rate: 0.12, mat: null });
      }
      if (r.name === 'Escritório') { const ser = new THREE.PointLight(0x30ff90, 3, 5, 2); ser.position.set(32.5, 1.4, 7.4); s.add(ser); }
    }
    // postes de rua (vapor de sódio)
    for (const [x, z, ry] of [[9, 27, 0], [21.5, 33.3, Math.PI], [35, 27, 0], [2.5, 18, Math.PI / 2], [42.5, 9, -Math.PI / 2]]) {
      const pole = new THREE.Group();
      const p = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.1, 6.5, 10), M.metalDark); p.position.y = 3.25; p.castShadow = true; pole.add(p);
      const arm = this.box(0.08, 0.08, 1.6, M.metalDark); arm.position.set(0, 6.4, -0.75); pole.add(arm);
      const head = this.box(0.35, 0.12, 0.6, M.metalDark); head.position.set(0, 6.35, -1.45); pole.add(head);
      const lens = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.5), M.sodium); lens.rotation.x = Math.PI / 2; lens.position.set(0, 6.28, -1.45); pole.add(lens);
      const L = new THREE.SpotLight(0xff9a3c, 140, 22, Math.PI / 3.2, 0.55, 1.5);
      L.position.set(0, 6.2, -1.45);
      const t = new THREE.Object3D(); t.position.set(0, 0, -2.4); pole.add(t); L.target = t;
      pole.add(L);
      const cone = volumeCone(0xff9a3c, 3.6, 6.2, 0.09); cone.position.set(0, 3.1, -1.7); pole.add(cone);
      this.add(pole, x, 0, z, ry, this.scene);
    }
    // giroflex das viaturas
    for (const pl of this.policeLights) {
      const wp = new THREE.Vector3(); pl.r.getWorldPosition(wp);
      const red = new THREE.PointLight(0xff1020, 0, 16, 1.6); red.position.copy(wp).add(new THREE.Vector3(0, 0.3, 0));
      const blue = new THREE.PointLight(0x2050ff, 0, 16, 1.6); blue.position.copy(red.position);
      this.scene.add(red, blue);
      pl.red = red; pl.blue = blue; pl.phase = Math.random() * 10;
    }
    // holofote da viatura apontado para a fachada
    const flood = new THREE.SpotLight(0xdfe8ff, 260, 40, Math.PI / 9, 0.45, 1.3);
    flood.position.set(13, 2.6, 27.3);
    flood.target.position.set(21.5, 1.2, 24);
    flood.castShadow = true; flood.shadow.mapSize.set(1024, 1024); flood.shadow.bias = -0.0008;
    this.scene.add(flood, flood.target);
    const fc = volumeCone(0xdfe8ff, 2.8, 10, 0.07);
    fc.position.copy(flood.position).lerp(flood.target.position, 0.5);
    fc.lookAt(flood.target.position); fc.rotateX(-Math.PI / 2);
    this.scene.add(fc);
    // luzes dinâmicas reutilizáveis (clarão de disparo, explosões, fogo)
    this.dyn = [];
    for (let i = 0; i < 4; i++) { const l = new THREE.PointLight(0xffb060, 0, 9, 2); this.scene.add(l); this.dyn.push({ l, t: 0, dur: 0, peak: 0 }); }
    this.fireLight = new THREE.PointLight(0xff6a20, 0, 10, 1.8); this.scene.add(this.fireLight);
  }
  flash(pos, color, peak, dur, dist = 9) {
    let best = this.dyn[0];
    for (const d of this.dyn) if (d.t <= 0) { best = d; break; } else if (d.t < best.t) best = d;
    best.l.position.copy(pos); best.l.color.setHex(color); best.l.distance = dist;
    best.t = dur; best.dur = dur; best.peak = peak;
  }

  buildSky() {
    const sky = new THREE.Mesh(new THREE.SphereGeometry(180, 32, 16), new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false,
      uniforms: { time: { value: 0 }, flash: { value: 0 } },
      vertexShader: 'varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }',
      fragmentShader: `uniform float time; uniform float flash; varying vec3 vP;
        float h(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
        float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x), f.y); }
        float fbm(vec2 p){ float s=0., a=.5; for(int i=0;i<5;i++){ s+=a*n(p); p*=2.1; a*=.5; } return s; }
        void main(){
          float y = max(vP.y, 0.);
          vec3 col = mix(vec3(0.07,0.075,0.09), vec3(0.012,0.016,0.03), pow(y, 0.5));
          vec2 uv = vP.xz/(vP.y+0.25)*1.6 + vec2(time*0.012, time*0.004);
          float c = fbm(uv);
          col = mix(col, vec3(0.09,0.095,0.11) + flash*vec3(0.55,0.6,0.8), smoothstep(0.35, 0.8, c) * smoothstep(0.0, 0.3, y));
          col += vec3(0.14,0.09,0.05) * pow(1.-y, 6.) * 0.8; // brilho alaranjado da cidade
          col += flash * 0.15 * vec3(0.6,0.7,1.0);
          gl_FragColor = vec4(col, 1.);
        }`,
    }));
    sky.position.set(22, 0, 17);
    this.scene.add(sky);
    this.sky = sky;
    // silhueta da cidade ao fundo
    const city = new THREE.Group();
    const winMat = new THREE.MeshBasicMaterial({ color: 0xffc070 });
    const bmat = new THREE.MeshStandardMaterial({ color: 0x0a0b0e, roughness: 1 });
    for (let i = 0; i < 70; i++) {
      const a = (i / 70) * Math.PI * 2, r = 70 + Math.random() * 40;
      const h = 8 + Math.random() * 40, w = 6 + Math.random() * 10;
      const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, w), bmat);
      b.position.set(22 + Math.cos(a) * r, h / 2, 17 + Math.sin(a) * r);
      city.add(b);
      for (let k = 0; k < 6; k++) if (Math.random() > 0.4) {
        const wn = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 1.1), winMat);
        const side = Math.floor(Math.random() * 4);
        const ang = side * Math.PI / 2;
        wn.position.set(b.position.x + Math.sin(ang) * (w / 2 + 0.02) + Math.cos(ang) * (Math.random() - 0.5) * w * 0.8, 2 + Math.random() * (h - 4), b.position.z + Math.cos(ang) * (w / 2 + 0.02) - Math.sin(ang) * (Math.random() - 0.5) * w * 0.8);
        wn.rotation.y = ang;
        city.add(wn);
      }
      if (h > 35) { const red = new THREE.Mesh(new THREE.SphereGeometry(0.4, 6, 4), new THREE.MeshBasicMaterial({ color: 0xff2020 })); red.position.set(b.position.x, h + 0.5, b.position.z); city.add(red); }
    }
    this.scene.add(city);
  }

  buildRain() {
    const N = typeof matchMedia !== 'undefined' && matchMedia('(pointer: coarse)').matches ? 3500 : 9000;
    const pos = new Float32Array(N * 6);
    this.rainData = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      this.rainData[i * 3] = Math.random() * 60 - 30;
      this.rainData[i * 3 + 1] = Math.random() * 20;
      this.rainData[i * 3 + 2] = Math.random() * 60 - 30;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    this.rain = new THREE.LineSegments(geo, new THREE.LineBasicMaterial({ color: 0x9fb0c8, transparent: true, opacity: 0.32, depthWrite: false }));
    this.rain.frustumCulled = false;
    this.scene.add(this.rain);
    // respingos
    const sp = new Float32Array(600 * 3);
    const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(sp, 3));
    this.splash = new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xbfd0e8, size: 0.05, transparent: true, opacity: 0.6, depthWrite: false }));
    this.splash.frustumCulled = false;
    this.scene.add(this.splash);
  }

  update(dt, time, camPos) {
    // chuva acompanha a câmera; não cai dentro do prédio
    const p = this.rain.geometry.attributes.position.array, d = this.rainData;
    const N = d.length / 3;
    for (let i = 0; i < N; i++) {
      d[i * 3 + 1] -= dt * 16;
      d[i * 3] -= dt * 1.5;
      if (d[i * 3 + 1] < 0) { d[i * 3 + 1] += 20; d[i * 3] = Math.random() * 60 - 30; d[i * 3 + 2] = Math.random() * 60 - 30; }
      let x = camPos.x + d[i * 3], z = camPos.z + d[i * 3 + 2], y = d[i * 3 + 1];
      const ix = Math.floor(x), iz = Math.floor(z);
      if (ix >= 0 && iz >= 0 && ix < 46 && iz < 35 && this.map.roof[iz * 46 + ix] && y < WALL_H + 0.3) y = -50;
      p[i * 6] = x; p[i * 6 + 1] = y; p[i * 6 + 2] = z;
      p[i * 6 + 3] = x + 0.03; p[i * 6 + 4] = y + 0.42; p[i * 6 + 5] = z;
    }
    this.rain.geometry.attributes.position.needsUpdate = true;
    const sp = this.splash.geometry.attributes.position.array;
    for (let i = 0; i < sp.length; i += 3) {
      const x = camPos.x + Math.random() * 30 - 15, z = camPos.z + Math.random() * 30 - 15;
      const ix = Math.floor(x), iz = Math.floor(z);
      const roofed = ix >= 0 && iz >= 0 && ix < 46 && iz < 35 && this.map.roof[iz * 46 + ix];
      sp[i] = x; sp[i + 1] = roofed ? -50 : Math.random() * 0.06; sp[i + 2] = z;
    }
    this.splash.geometry.attributes.position.needsUpdate = true;
    // relâmpagos
    this.nextLightning -= dt;
    if (this.nextLightning < 0) {
      this.lightning = 1;
      this.nextLightning = 12 + Math.random() * 20;
      this.thunderIn = 0.6 + Math.random() * 1.5;
    }
    if (this.thunderIn !== undefined) { this.thunderIn -= dt; if (this.thunderIn < 0) { this.thunderIn = undefined; this.onThunder && this.onThunder(); } }
    const flick = this.lightning > 0 ? (Math.random() > 0.3 ? this.lightning : 0.1) : 0;
    this.lightning = Math.max(0, this.lightning - dt * 1.8);
    this.moon.intensity = 0.55 + flick * 6;
    this.hemi.intensity = 0.35 + flick * 1.2;
    this.sky.material.uniforms.flash.value = flick;
    this.sky.material.uniforms.time.value = time;
    // giroflex
    for (const pl of this.policeLights) {
      const ph = (time * 2.2 + pl.phase) % 2;
      const on = Math.sin(time * 30) > 0;
      pl.red.intensity = ph < 1 && on ? 40 : 0;
      pl.blue.intensity = ph >= 1 && on ? 55 : 0;
      pl.r.material.color.setHex(ph < 1 && on ? 0xff1020 : 0x300004);
      pl.b.material.color.setHex(ph >= 1 && on ? 0x1040ff : 0x020830);
    }
    // lâmpadas piscando
    for (const f of this.flicker) {
      const off = Math.random() < f.rate;
      f.light.intensity = off ? f.base * 0.1 : f.base * (0.9 + Math.random() * 0.1);
      if (f.fill) f.fill.intensity = off ? 0.3 : f.fillBase;
      if (f.mat) f.mat.color.setHex(off ? 0x402010 : 0xffb070);
    }
    if (this.swingLamp) { this.swingLamp.rotation.z = Math.sin(time * 1.3) * 0.18; this.swingLamp.rotation.x = Math.sin(time * 0.9) * 0.1; }
    for (const d of this.dyn) {
      if (d.t > 0) { d.t -= dt; d.l.intensity = Math.max(0, d.t / d.dur) ** 2 * d.peak; } else d.l.intensity = 0;
    }
    if (Math.random() < 0.05) for (const led of this.leds) if (Math.random() < 0.2) led.visible = !led.visible;
    if (this.extraction) this.extraction.material.opacity = 0.12 + Math.sin(time * 3) * 0.05;
  }
}

// ---------- Pós-processamento ----------
const FinalShader = {
  uniforms: {
    tDiffuse: { value: null }, time: { value: 0 }, damage: { value: 0 }, flash: { value: 0 }, command: { value: 0 },
    vignette: { value: 0.9 }, grain: { value: 0.03 }, aberration: { value: 0.0015 }, suppress: { value: 0 }, thermal: { value: 0 }, stun: { value: 0 },
    resolution: { value: new THREE.Vector2(1, 1) },
  },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }',
  fragmentShader: `
    uniform sampler2D tDiffuse; uniform float time, damage, flash, command, vignette, grain, aberration, suppress, thermal, stun; uniform vec2 resolution;
    varying vec2 vUv;
    float rand(vec2 c){ return fract(sin(dot(c, vec2(12.9898,78.233)))*43758.5453); }
    void main(){
      vec2 uv = vUv;
      if (stun > 0.0) uv += vec2(sin(uv.y*20.+time*9.), cos(uv.x*17.+time*7.))*0.006*stun;
      vec2 dc = uv - 0.5;
      float r2 = dot(dc, dc);
      float ab = aberration + damage*0.006 + suppress*0.004 + stun*0.01;
      vec3 col;
      col.r = texture2D(tDiffuse, uv + dc*ab*2.).r;
      col.g = texture2D(tDiffuse, uv).g;
      col.b = texture2D(tDiffuse, uv - dc*ab*2.).b;
      // desfoque radial por supressão
      if (suppress > 0.01) {
        vec3 b = vec3(0.);
        for (int i=1;i<6;i++){ b += texture2D(tDiffuse, uv - dc*float(i)*0.008*suppress).rgb; }
        col = mix(col, b/5., smoothstep(0.02, 0.2, r2)*suppress);
      }
      // gradação cinematográfica (sombras frias, altas quentes)
      float l = dot(col, vec3(0.2126,0.7152,0.0722));
      col = mix(col, col*vec3(0.86,0.96,1.12), (1.-smoothstep(0.0,0.45,l))*0.55);
      col = mix(col, col*vec3(1.08,1.0,0.9), smoothstep(0.4,1.0,l)*0.4);
      col = mix(vec3(l), col, 1.06);
      // modo comando: holograma tático
      if (command > 0.0) {
        vec3 holo = vec3(0.05,0.35,0.42)*l*2.2 + vec3(0.0,0.06,0.08);
        float scan = 0.85 + 0.15*sin(uv.y*resolution.y*1.2 + time*30.);
        col = mix(col, holo*scan + col*0.35, command*0.65);
      }
      // visor térmico
      if (thermal > 0.0) {
        vec3 th = mix(vec3(0.02,0.02,0.15), vec3(0.4,0.1,0.6), smoothstep(0.0,0.3,l));
        th = mix(th, vec3(1.0,0.6,0.1), smoothstep(0.3,0.8,l));
        col = mix(col, th, thermal*0.35);
      }
      // dano
      col = mix(col, col*vec3(1.3,0.4,0.4), damage*smoothstep(0.05,0.35,r2));
      col *= 1.0 - damage*0.3*smoothstep(0.1,0.5,r2);
      // vinheta
      col *= 1.0 - smoothstep(0.18, 0.75, r2*vignette*1.6)*0.75;
      // grão
      col += (rand(uv*resolution + time*61.) - 0.5) * grain;
      // atordoamento por flashbang
      col = mix(col, vec3(1.0), clamp(flash,0.,1.));
      gl_FragColor = vec4(col, 1.);
    }`,
};

export function makeComposer(renderer, scene, camera, viewScene, viewCam, quality) {
  const size = renderer.getSize(new THREE.Vector2());
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  let gtao = null;
  if (quality === 'ultra') {
    gtao = new GTAOPass(scene, camera, size.x, size.y);
    gtao.output = GTAOPass.OUTPUT.Default;
    gtao.blendIntensity = 0.9;
    gtao.updateGtaoMaterial({ radius: 0.6, distanceExponent: 1, thickness: 1, scale: 1, samples: 12 });
    composer.addPass(gtao);
  }
  const vp = new RenderPass(viewScene, viewCam);
  vp.clear = false; vp.clearDepth = true;
  composer.addPass(vp);
  const bloom = new UnrealBloomPass(new THREE.Vector2(size.x, size.y), quality === 'low' ? 0.45 : 0.62, 0.55, 0.72);
  composer.addPass(bloom);
  const fin = new ShaderPass(FinalShader);
  composer.addPass(fin);
  composer.addPass(new OutputPass());
  return { composer, fin, bloom, gtao };
}
