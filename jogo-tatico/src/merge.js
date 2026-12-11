// Junta malhas estáticas que compartilham material (menos draw calls, mais detalhe pelo mesmo custo).
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const ATTRS = ['position', 'normal', 'uv'];
const tmp = new THREE.Matrix4(), inv = new THREE.Matrix4();

function prep(mesh, matrix) {
  const g = mesh.geometry.clone();
  if (!g.index) { const n = g.attributes.position.count, idx = new (n > 65535 ? Uint32Array : Uint16Array)(n); for (let i = 0; i < n; i++) idx[i] = i; g.setIndex(new THREE.BufferAttribute(idx, 1)); }
  const keep = mesh.material.vertexColors ? [...ATTRS, 'color'] : ATTRS;
  for (const k of Object.keys(g.attributes)) if (!keep.includes(k)) g.deleteAttribute(k);
  if (!g.attributes.uv) return null;
  g.morphAttributes = {};
  g.clearGroups();
  g.applyMatrix4(matrix);
  return g;
}

// deep=false: cada Group junta só os filhos diretos (preserva articulações animadas).
// deep=true: todos os descendentes são achatados no root (decoração totalmente estática).
export function mergeStatic(root, { deep = false, skip = null } = {}) {
  const canMerge = (o) => o.isMesh && !o.isInstancedMesh && !o.isSkinnedMesh && !Array.isArray(o.material) && !o.userData.keep && !(skip && skip(o)) && o.children.every((c) => c.isMesh);
  const flush = (parent, list) => {
    const buckets = new Map();
    for (const it of list) {
      const k = it.mesh.material.uuid + (it.mesh.castShadow ? '|s' : '') + (it.mesh.renderOrder ? '|' + it.mesh.renderOrder : '');
      if (!buckets.has(k)) buckets.set(k, []);
      buckets.get(k).push(it);
    }
    for (const items of buckets.values()) {
      if (items.length < 2) continue;
      const geos = [];
      let ok = true;
      for (const it of items) { const g = prep(it.mesh, it.matrix); if (g) geos.push(g); else { ok = false; break; } }
      const merged = ok ? mergeGeometries(geos) : null;
      if (!merged) continue;
      for (const it of items) it.mesh.parent && it.mesh.parent.remove(it.mesh);
      const m = new THREE.Mesh(merged, items[0].mesh.material);
      m.castShadow = items[0].mesh.castShadow; m.receiveShadow = true;
      m.renderOrder = items[0].mesh.renderOrder;
      parent.add(m);
      geos.forEach((g) => g.dispose());
    }
  };
  if (deep) {
    root.updateMatrixWorld(true);
    inv.copy(root.matrixWorld).invert();
    const list = [];
    const walk = (o) => {
      for (const c of o.children) {
        if (c.userData.keep || (skip && skip(c))) continue;
        if (canMerge(c) && !c.children.length) list.push({ mesh: c, matrix: tmp.multiplyMatrices(inv, c.matrixWorld).clone() });
        else walk(c);
      }
    };
    walk(root);
    flush(root, list);
  } else {
    const visit = (g) => {
      if (g.userData.keep || (skip && skip(g))) return;
      const list = [];
      for (const c of [...g.children]) {
        if (canMerge(c) && !c.children.length) { c.updateMatrix(); list.push({ mesh: c, matrix: c.matrix.clone() }); }
        else visit(c);
      }
      flush(g, list);
    };
    visit(root);
  }
  return root;
}
