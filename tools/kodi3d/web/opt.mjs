// Облегчённая модель для сайта: full.glb (все лица, exp.py) -> c.glb (kodi-web.glb). Пакеты ставить во временную папку: npm i @gltf-transform/core @gltf-transform/extensions @gltf-transform/functions meshoptimizer sharp
import { NodeIO } from '@gltf-transform/core'; import { ALL_EXTENSIONS } from '@gltf-transform/extensions'; import { dedup, prune, weld, simplifyPrimitive, meshopt, resample, textureCompress } from '@gltf-transform/functions'; import { MeshoptEncoder, MeshoptDecoder, MeshoptSimplifier } from 'meshoptimizer'; import sharp from 'sharp';
await Promise.all([MeshoptEncoder.ready, MeshoptDecoder.ready, MeshoptSimplifier.ready]);
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.encoder': MeshoptEncoder, 'meshopt.decoder': MeshoptDecoder });
const d = await io.read('full.glb');
for (const m of d.getRoot().listMaterials()) { const s = m.getExtension('KHR_materials_sheen'); if (s) m.setExtension('KHR_materials_sheen', null); }
await d.transform(dedup(), weld(), resample());
// детали с бликом (ободок, уши, шлем, стекло) держим плотнее
const R = (n) => /Rim|Ear/.test(n) ? [.5, .0002] : /Helmet|Screen/.test(n) ? [.3, .0006] : /Eyes|Mouth|Text|Label/.test(n) ? [.35, .0005] : /Halo/.test(n) ? [.02, .01] : [.1, .003];
let t = 0;
for (const n of d.getRoot().listNodes()) { const m = n.getMesh(); if (!m) continue; const [ratio, error] = R(n.getName()); for (const p of m.listPrimitives()) { simplifyPrimitive(p, { simplifier: MeshoptSimplifier, ratio, error, lockBorder: false }); t += p.getIndices().getCount() / 3; } }
await d.transform(prune(), textureCompress({ encoder: sharp, targetFormat: 'webp', resize: [256, 256] }), meshopt({ encoder: MeshoptEncoder, level: 'medium' }));
await io.write('c.glb', d); console.log('треугольников', t);
