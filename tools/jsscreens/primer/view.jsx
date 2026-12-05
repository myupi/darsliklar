// Сверка копии Урока 12 с настоящим уроком в браузере (dev-сервер проекта, свой файл, не просмотрщик):
//   /tools/jsscreens/primer/view.html?v=copy|orig&lang=uz&start=N
// Проба механик Урока 11 (показ фазами, угадай вывод, порядок): &u=11 — copy = primer/out/proba11.jsx (экраны 0 s2,
// 1 s3, 2 s5; proba11.src.jsx), orig = lessons/javascript/06q1-usloviya-2.jsx (s2 = 1, s3 = 2, s5 = 4).
// copy — сборка primer/out/urok12.jsx (сначала node tools/jsscreens/primer/build.mjs),
// orig — lessons/javascript/06q2-usloviya-2.jsx. Голоса нет (ttsApiBase пустой) — реплики проходят по таймеру.
import React from 'react';
import { createRoot } from 'react-dom/client';
import Copy from './out/urok12.jsx';
import Orig from '../../../lessons/javascript/06q2-usloviya-2.jsx';
import Copy11 from './out/proba11.jsx';
import Orig11 from '../../../lessons/javascript/06q1-usloviya-2.jsx';
const q = new URLSearchParams(location.search);
const u11 = q.get('u') === '11';
const L = q.get('v') === 'orig' ? (u11 ? Orig11 : Orig) : (u11 ? Copy11 : Copy);
try { Object.defineProperty(window, 'speechSynthesis', { value: undefined, configurable: true }); } catch (e) { /* no-op */ }
window.__fin = [];
createRoot(document.getElementById('root')).render(
  <L lang={q.get('lang') || 'uz'} startAt={+(q.get('start') || 0)} ttsApiBase="" onFinished={(p) => { window.__fin.push(p); }} />,
);
