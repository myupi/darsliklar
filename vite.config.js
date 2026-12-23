import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import ttsService from './tools/vite-tts-service.mjs';
import lessonTitles from './tools/vite-lesson-titles.mjs';
import lessonsApart from './tools/vite-lessons-apart.mjs';

const r = (p) => fileURLToPath(new URL(p, import.meta.url));

// Память сборки (10.12.2026): с практиками JS 11–42 сборка на Vercel снова упала по памяти (8 ГБ, OOM на «rendering chunks»).
// Целые уроки и практики, разделённые в плане на части (parts / practiceParts в _course.js), в списке просмотрщика
// не показываются (src/shared/catalog.js) — в сборке для Vercel вместо них заглушка (~97 МБ исходников, 73 файла).
// В `npm run dev` они открываются как раньше; сами файлы не трогаются (их грузят в CRM).
function hiddenWholeFiles() {
  const hide = new Set();
  const root = r('./lessons');
  for (const c of readdirSync(root)) {
    const plan = join(root, c, '_course.js');
    if (!existsSync(plan)) continue;
    const src = readFileSync(plan, 'utf8');
    // Строки плана: { n: 6, slug: 'usloviya-2', … parts: [ … ] … practiceParts: [ … ] } — по одной строке урока до следующего «{ n:».
    const rows = src.split(/\{\s*n:\s*(?=\d)/).slice(1);
    for (const row of rows) {
      const m = /^(\d+)\s*,\s*slug:\s*'([^']+)'/.exec(row);
      if (!m) continue;
      const nn = m[1].padStart(2, '0');
      const head = row.replace(/\/\/.*$/gm, '');
      if (/\bparts:\s*\[/.test(head)) hide.add(join(root, c, `${nn}-${m[2]}.jsx`));
      if (/\bpracticeParts:\s*\[/.test(head)) hide.add(join(root, c, `${nn}p-${m[2]}.jsx`));
    }
  }
  return hide;
}

function stubWholeLessons() {
  let hide = new Set();
  return {
    name: 'darsliklar-stub-whole-lessons',
    apply: 'build',
    enforce: 'pre',
    buildStart() { hide = hiddenWholeFiles(); },
    load(id) {
      if (!hide.has(id.split('?')[0])) return null;
      return "export default function WholeLesson() { return 'Bu dars qismlarga bo\\'lingan: ro\\'yxatdan qismini oching. / Урок разделён на части: откройте часть в списке.'; }\n";
    },
  };
}

export default defineConfig({
  // ttsService — сервис озвучки для уроков, которые говорят по ttsApiBase.
  // lessonsApart — уроки собираются по одному, вне общего графа (память сборки на Vercel, 23.12.2026).
  // lessonTitles — названия уроков на трёх языках из META уроков (шапка просмотрщика).
  plugins: [stubWholeLessons(), lessonsApart(), react(), ttsService(), lessonTitles()],
  resolve: {
    // Уроки импортируют платформу как '@lesson/runtime'. В просмотрщике её
    // заменяет локальная эмуляция из src/runtime.
    alias: { '@lesson/runtime': r('./src/runtime/index.js') },
  },
  server: { port: 5173 },
  build: {
    // Файлы уроков большие (до 600 КБ) — это нормально, не предупреждаем.
    chunkSizeWarningLimit: 4000,
    // Память сборки (24.11.2026): уроков 300+, исходников ~175 МБ — сборка на Rollup не помещалась в память контейнера Vercel
    // (OOM, SIGKILL). Сборщик — rolldown-vite (тот же Vite, ядро на Rust); размер в gzip для отчёта не считаем.
    reportCompressedSize: false,
    sourcemap: false,
    rollupOptions: {
      // demo-mir — проба «живого мира» урока 17 (заказчик открывает её на Vercel по тому же пути).
      input: { main: r('./index.html'), player: r('./player.html'), trainer: r('./trainer.html'), 'demo-mir': r('./tools/problemitas17/demo/mir.html'),
        'demo-zhivoy': r('./tools/problemitas17/demo/zhivoy.html') },
    },
  },
});
