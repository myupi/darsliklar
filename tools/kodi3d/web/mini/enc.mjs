// Сжатие тела Коди в свой формат: dump.json -> строка base64 для kodi-mini. Шлем, ободок, стекло, уши и лица строит сам компонент по формулам.
import fs from 'fs'; import * as THREE from 'three'; import { MeshBVH } from 'three-mesh-bvh'; import { MeshoptSimplifier as S } from 'meshoptimizer';
import { headParts } from './kodi-geo.mjs';
await S.ready;
const D = JSON.parse(fs.readFileSync('dump.json')).m, K = +(process.argv[2] || 1);
const TRI = { Legs: 1500, Shirt: 1700, Sleeve_R: 800, Hand_R: 620, Palm_R: 820, Label: 70, Text_Junior: 420, Text_Akademiya: 420 };
// ── затенение углов (AO) по полной модели в спокойной позе
const geo = (p, t) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(Float32Array.from(p), 3)); g.setIndex(Array.from(t)); return g; };
const mir = (m) => ({ p: m.p.map((v, i) => i % 3 ? v : -v), t: m.t });
const merge = (l) => { const p = [], t = []; for (const m of l) { const o = p.length / 3; for (const v of m.p) p.push(v); for (const i of m.t) t.push(i + o); } return new MeshBVH(geo(p, t)); };
const head = headParts(); const body = [D.Legs, D.Shirt, ...head]; const all = merge([...body, D.Sleeve_R, mir(D.Sleeve_R), D.Hand_R, mir(D.Hand_R)]), still = merge(body);
const dirs = Array.from({ length: 96 }, (_, i) => { const z = 1 - 2 * (i + .5) / 96, a = i * 2.39996, r = Math.sqrt(1 - z * z); return new THREE.Vector3(r * Math.cos(a), r * Math.sin(a), z); });
const ray = new THREE.Ray(); const ao = (bvh, p, n, far) => { let s = 0, w = 0; for (const d of dirs) { const c = d.dot(n); if (c <= .05) continue; w += c; ray.origin.copy(p).addScaledVector(n, .012); ray.direction.copy(d); if (!bvh.raycastFirst(ray, THREE.DoubleSide, 0, far)) s += c; } return s / w; };
const V = (a, i) => new THREE.Vector3(a[i * 3], a[i * 3 + 1], a[i * 3 + 2]);
// ── подготовка сеток: убрать невидимое, упростить
const out = {}; let total = 0;
for (const [n, m] of Object.entries(D)) {
  let t = m.t; const text = n.startsWith('Text') || n === 'Label';
  if (text) t = t.filter((_, i) => { const k = i - i % 3, [a, b, c] = [0, 1, 2].map((j) => V(m.p, m.t[k + j])); return b.sub(a).cross(c.sub(a)).normalize().y < -.55; });
  if (n === 'Legs' || n === 'Shirt') { const vis = new Map(), see = (i) => { if (!vis.has(i)) vis.set(i, ao(still, V(m.p, i), V(m.n, i), 3)); return vis.get(i); }; const r = []; for (let k = 0; k < t.length; k += 3) if ((n === 'Legs' && [0, 1, 2].some((j) => { const z = m.p[t[k + j] * 3 + 2]; return z < 1.2 || (z > 9); })) || Math.max(see(t[k]), see(t[k + 1]), see(t[k + 2])) > .012) r.push(t[k], t[k + 1], t[k + 2]); t = r; }
  // склейка вершин по месту
  const id = new Map(), P = [], N = [], w = []; const map = t.map((i) => { const k = [0, 1, 2].map((j) => Math.round(m.p[i * 3 + j] * 2e4)).join(); if (!id.has(k)) { id.set(k, P.length / 3); for (let j = 0; j < 3; j++) { P.push(m.p[i * 3 + j]); N.push(m.n[i * 3 + j]); } w.push(m.w ? m.w[i] : 0); } return id.get(k); });
  const full = map.length / 3; const pos = new Float32Array(P);
  const [r, err] = S.simplifyWithAttributes(new Uint32Array(map), pos, 3, new Float32Array(N), 3, text ? [0, 0, 0] : [.35, .35, .35], null, Math.min(full, Math.round(TRI[n] * K)) * 3, 1, text ? ['LockBorder'].slice(1) : []);
  const g = { p: [], n: [], w: [], a: [], t: [] }, u = new Map();
  for (const i of r) { if (!u.has(i)) { u.set(i, g.w.length); const p = V(P, i), q = V(N, i); g.p.push(p.x, p.y, p.z); g.n.push(q.x, q.y, q.z); g.w.push(w[i]); g.a.push(text ? 1 : ao(n.startsWith('Palm') ? merge([D.Shirt]) : n.startsWith('Hand') ? all : all, p, q, 1.1)); } g.t.push(u.get(i)); }
  out[n] = g; total += g.t.length / 3; console.log(n.padEnd(15), 'было', String(m.t.length / 3).padStart(6), 'видно', String(full).padStart(6), 'стало', String(g.t.length / 3).padStart(5), 'вершин', String(g.w.length).padStart(5), 'погрешность', err.toFixed(4));
}
console.log('треугольников', total);
// ── двоичный адаптивный кодер (как в LZMA)
class Enc { constructor() { this.lo = 0n; this.r = 0xffffffff; this.c = 0; this.n = 1; this.o = []; this.m = {}; }
  sh() { if (this.lo < 0xff000000n || this.lo > 0xffffffffn) { const cy = Number(this.lo >> 32n); let t = this.c; do { this.o.push((t + cy) & 255); t = 255; } while (--this.n); this.c = Number((this.lo >> 24n) & 255n); } this.n++; this.lo = (this.lo & 0xffffffn) << 8n; }
  bit(k, b) { const p = this.m[k] ?? 2048, x = Math.floor(this.r / 4096) * p; if (!b) { this.r = x; this.m[k] = p + ((4096 - p) >> 4); } else { this.lo += BigInt(x); this.r -= x; this.m[k] = p - (p >> 4); } while (this.r < 0x1000000) { this.r = (this.r * 256) % 4294967296; this.sh(); } }
  tree(k, v, n) { let q = 1; for (let i = n - 1; i >= 0; i--) { const b = (v >> i) & 1; this.bit(k + q, b); q = q * 2 + b; } }
  int(k, v) { const a = Math.abs(v), c = a ? 32 - Math.clz32(a) : 0; this.tree(k + 'c', c, 4); for (let i = c - 2; i >= 0; i--) this.bit(k + 'm' + c + '_' + i + (i === c - 2 ? '' : 'x'), (a >> i) & 1); if (a) this.bit(k + 's', v < 0 ? 1 : 0); }
  end() { for (let i = 0; i < 5; i++) this.sh(); return Uint8Array.from(this.o.slice(1)); } }
export const Q = 2048; const E = new Enc(); const st = {};
const NAMES = ['Legs', 'Shirt', 'Sleeve_R', 'Hand_R', 'Palm_R', 'Label', 'Text_Junior', 'Text_Akademiya'];
const geoN = (P, T) => { const N = new Float32Array(P.length); for (let k = 0; k < T.length; k += 3) { const [a, b, c] = [T[k] * 3, T[k + 1] * 3, T[k + 2] * 3], u = [0, 1, 2].map((j) => P[b + j] - P[a + j]), v = [0, 1, 2].map((j) => P[c + j] - P[a + j]), x = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; for (const i of [a, b, c]) for (let j = 0; j < 3; j++) N[i + j] += x[j]; } return N; };
for (const n of NAMES) {
  const g = out[n], T = g.t, nt = T.length / 3, ed = new Map(); const q = g.p.map((v) => Math.round(v * 640)), b0 = E.o.length;
  for (let f = 0; f < nt; f++) for (let j = 0; j < 3; j++) ed.set(T[f * 3 + j] + '_' + T[f * 3 + (j + 1) % 3], f);
  const done = new Uint8Array(nt), re = new Map(), ord = []; let fifo = [], cnt = 0, left = nt, last = [0, 0, 0], lw = [0, 0], scan = 0;
  E.int('T', nt); const X = n[0] === 'T' || n === 'Label' ? 't' : '';
  const vert = (v, pr, wp) => { if (re.has(v)) { E.bit(X + 'nw' + (wp.k), 0); E.int(X + 'old', cnt - 1 - re.get(v)); return; } E.bit(X + 'nw' + (wp.k), 1); re.set(v, cnt++); ord.push(v); for (let j = 0; j < 3; j++) E.int(X + 'p' + j, q[v * 3 + j] - pr[j]); if (!X) { const a = Math.round(g.a[v] * 15); E.int('a', a - wp.a); if (n === 'Sleeve_R') E.int('w', Math.round(g.w[v] * 15) - wp.w); } };
  const at = (v) => [q[v * 3], q[v * 3 + 1], q[v * 3 + 2]], A = (v) => Math.round(g.a[v] * 15), Wt = (v) => Math.round(g.w[v] * 15);
  while (left) {
    let hit = -1, f = -1; for (let i = 0; i < fifo.length && hit < 0; i++) { const e = ed.get(fifo[i][1] + '_' + fifo[i][0]); if (e !== undefined && !done[e]) { hit = i; f = e; } }
    if (hit >= 0) { E.tree(X + 'e', hit, 5); const [a, b, c] = fifo[hit], x = [0, 1, 2].map((j) => T[f * 3 + j]).find((v) => v !== a && v !== b); const [pa, pb, pc] = [at(a), at(b), at(c)];
      vert(x, pa.map((v, j) => v + pb[j] - pc[j]), { k: 1, a: (A(a) + A(b)) >> 1, w: (Wt(a) + Wt(b)) >> 1 }); fifo.splice(hit, 1); fifo.unshift([a, x, b], [x, b, a]); last = at(x); lw = [A(x), Wt(x)]; }
    else { while (done[scan]) scan++; f = scan; E.tree(X + 'e', 31, 5); const [a, b, c] = [T[f * 3], T[f * 3 + 1], T[f * 3 + 2]]; for (const v of [a, b, c]) { vert(v, last, { k: 0, a: lw[0], w: lw[1] }); last = at(v); lw = [A(v), Wt(v)]; } fifo.unshift([a, b, c], [b, c, a], [c, a, b]); }
    fifo.length = Math.min(fifo.length, 31); done[f] = 1; left--;
  }
  st[n] = E.o.length - b0;
}
const bin = E.end(); console.log('байт по частям', st, 'всего', bin.length); fs.writeFileSync('kodi.bin', bin); fs.writeFileSync('kodi.b64', Buffer.from(bin).toString('base64'));
