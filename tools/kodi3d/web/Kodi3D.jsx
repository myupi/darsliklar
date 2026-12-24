// Коди в 3D для React.   npm i three
// Файл kodi-web.glb положить в папку public, затем:
//   const Kodi3D = lazy(() => import('./Kodi3D.jsx'));
//   <Suspense fallback={null}><Kodi3D face="Joy" play height={320} /></Suspense>
//
// src    — адрес модели
// face   — лицо: Smile, Joy, Sad, Star, Wow, Think, Talk, Talk2
// play   — играть анимацию «Salom» (машет рукой); false — стоит спокойно
// turn   — поворот вокруг себя в градусах
import { useEffect, useRef } from 'react';
import {
  AnimationMixer, DirectionalLight, HemisphereLight, NeutralToneMapping, PerspectiveCamera, PMREMGenerator, Scene, WebGLRenderer,
} from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const FACE = /^Kodi_(Smile|Joy|Sad|Star|Wow|Think|Talk2?)_(Eyes|Mouth|Halo)$/;

export default function Kodi3D({ src = '/kodi-web.glb', face = 'Smile', play = true, turn = -14, height = 320, onReady }) {
  const box = useRef(null);
  const api = useRef(null);
  const now = useRef(null);
  now.current = { face, play, turn, onReady };

  useEffect(() => {
    const el = box.current;
    let gl;
    try { gl = new WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' }); } catch { return undefined; } // нет WebGL — место остаётся пустым
    let dead = false, raf = 0, last = 0, seen = false, mixer = null, root = null, action = null;
    gl.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2)); // больше двух — лишняя работа для телефона
    gl.toneMapping = NeutralToneMapping;
    gl.domElement.style.cssText = 'display:block;width:100%;height:100%';
    el.appendChild(gl.domElement);

    const scene = new Scene();
    const cam = new PerspectiveCamera(24, 1, 0.1, 60);
    cam.position.set(0, 2.15, 10.4);
    cam.lookAt(0, 1.72, 0);
    const pm = new PMREMGenerator(gl);
    const room = new RoomEnvironment();
    const env = pm.fromScene(room, 0.04);
    scene.environment = env.texture;
    scene.environmentIntensity = 0.55;
    room.dispose(); pm.dispose();
    const sun = new DirectionalLight('#fff2e2', 2.1);
    sun.position.set(-3, 5, 6);
    scene.add(sun, new HemisphereLight('#ffffff', '#c9b9a6', 0.7));

    const draw = () => gl.render(scene, cam);
    const tick = (t) => {
      raf = requestAnimationFrame(tick);
      if (t - last < 32) return; // 30 кадров в секунду достаточно, батарея целее
      const dt = Math.min((t - last) / 1000, 0.1);
      last = t;
      mixer.update(dt);
      draw();
    };
    const run = () => { // рисуем только видимого и движущегося Коди
      cancelAnimationFrame(raf);
      if (!root || dead) return;
      if (now.current.play && seen && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(tick); } else draw();
    };
    const apply = () => {
      if (!root) return;
      const p = now.current;
      root.traverse((o) => { const m = FACE.exec(o.name); if (m) o.visible = m[1] === p.face; });
      root.rotation.y = (p.turn * Math.PI) / 180;
      if (!p.play) { action.time = 0; mixer.update(0); }
      run();
    };
    api.current = apply;

    const fit = () => {
      const w = el.clientWidth, h = el.clientHeight;
      if (!w || !h) return;
      gl.setSize(w, h, false);
      cam.aspect = w / h;
      cam.updateProjectionMatrix();
      if (root) draw();
    };
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; run(); });
    io.observe(el);
    document.addEventListener('visibilitychange', run);

    new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).load(src, (g) => {
      if (dead) return;
      root = g.scene;
      scene.add(root);
      mixer = new AnimationMixer(root);
      action = mixer.clipAction(g.animations[0]);
      action.play();
      fit();
      apply();
      now.current.onReady?.();
    }, undefined, (e) => console.error('Kodi3D: модель не загрузилась', e));

    return () => {
      dead = true;
      api.current = null;
      cancelAnimationFrame(raf);
      ro.disconnect(); io.disconnect();
      document.removeEventListener('visibilitychange', run);
      root?.traverse((o) => {
        if (!o.isMesh) return;
        o.geometry.dispose();
        [].concat(o.material).forEach((m) => { Object.values(m).forEach((v) => v?.isTexture && v.dispose()); m.dispose(); });
      });
      env.dispose(); gl.dispose(); gl.forceContextLoss(); gl.domElement.remove();
    };
  }, [src]);

  useEffect(() => { api.current?.(); }, [face, play, turn]);

  return <div ref={box} role="img" aria-label="Kodi" style={{ width: '100%', height }} />;
}
