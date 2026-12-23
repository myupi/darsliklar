// Сборка уроков по одному, вне общего графа (23.12.2026): с курсом React уроков стало 1250+, и сборка на Vercel
// не помещалась в 8 ГБ — сборщик держал все исходники (~700 МБ) в памяти сразу.
// Урок — самодостаточный файл с импортами только 'react' и '@lesson/runtime'. Поэтому в `vite build` вместо урока
// в граф попадает короткая заглушка, которая загружает готовый файл /assets/dars/<курс>-<урок>-<хеш>.js, а сам урок
// преобразуется и сжимается отдельно, по нескольку файлов за раз. React и runtime — те же экземпляры, что у плеера:
// заглушка кладёт их в globalThis.__DARS, прослойки _react / _jsx / _runtime отдают их уроку.
// Урок с другими импортами собирается по-старому, в общем графе. `npm run dev` плагин не трогает.
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';
import { transform, minify, parseSync } from 'rolldown/experimental';

const VER = '1'; // менять вместе с правилами преобразования: имя файла кешируется браузером
const TARGET = ['chrome107', 'safari16', 'firefox104', 'edge107'];
const OURS = { react: '_react', 'react/jsx-runtime': '_jsx', '@lesson/runtime': '_runtime' };
const AT_ONCE = 4;
const sha = (s) => createHash('sha256').update(VER).update(s).digest('hex').slice(0, 10);
const IMP = /^\s*(?:import|export)\b[^'";]*?\bfrom\s*(['"])([^'"]+)\1|^\s*import\s*(['"])([^'"]+)\3/gm;
const importsOf = (code) => [...code.matchAll(IMP)].map((m) => m[2] || m[4]);

function shims(root) {
  const req = createRequire(path.join(root, 'package.json'));
  const names = (o) => Object.keys(o).filter((k) => k !== 'default' && /^[A-Za-z_$][\w$]*$/.test(k));
  const rt = fs.readFileSync(path.join(root, 'src/runtime/index.js'), 'utf8');
  const rtNames = [...rt.matchAll(/^export (?:async )?(?:function|const|let|class)\s+([\w$]+)/gm)].map((m) => m[1])
    .concat([...rt.matchAll(/^export \{([^}]*)\}/gm)].flatMap((m) => m[1].split(',').map((s) => s.trim().split(/\s+as\s+/).pop()).filter(Boolean)));
  const mk = (from, list, def) => `const M=globalThis.__DARS.${from};${def ? 'export default M.default||M;' : ''}${list.map((n) => `export const ${n}=M.${n};`).join('')}\n`;
  const code = { _react: mk('react', names(req('react')), true), _jsx: mk('jsx', ['jsx', 'jsxs', 'Fragment']), _runtime: mk('runtime', rtNames) };
  return Object.fromEntries(Object.entries(code).map(([k, c]) => [k, { file: `${k}-${sha(c)}.js`, code: c }]));
}

export default function lessonsApart() {
  let root; let out; let base; let todo; let shim;
  return {
    name: 'darsliklar-lessons-apart',
    apply: 'build',
    enforce: 'pre',
    configResolved(c) { root = c.root; base = c.base; out = path.resolve(c.root, c.build.outDir, 'assets/dars'); },
    buildStart() { todo = new Map(); shim = shims(root); },
    load(id) {
      const file = id.split('?')[0];
      const m = /[\\/]lessons[\\/]([^\\/]+)[\\/]([^\\/]+)\.jsx$/.exec(file);
      if (!m || !file.startsWith(path.join(root, 'lessons'))) return null;
      const src = fs.readFileSync(file);
      if (importsOf(src.toString('utf8')).some((s) => !OURS[s])) return null;
      const name = `${m[1]}-${m[2]}-${sha(src)}.js`;
      todo.set(name, file);
      return `import * as react from 'react';
import * as jsx from 'react/jsx-runtime';
import * as runtime from '@lesson/runtime';
globalThis.__DARS = { react, jsx, runtime };
const m = await import(/* @vite-ignore */ ${JSON.stringify(base + 'assets/dars/' + name)});
export default m.default;
export const LESSON_AUDIO = m.LESSON_AUDIO;
`;
    },
    async writeBundle() {
      fs.mkdirSync(out, { recursive: true });
      for (const s of Object.values(shim)) fs.writeFileSync(path.join(out, s.file), s.code);
      const jobs = [...todo];
      const one = async ([name, file]) => {
        const bad = (r) => { if (r.errors && r.errors.length) throw new Error(`${file}: ${r.errors.map((e) => e.message || e).join('\n')}`); return r.code; };
        const js = bad(await transform(file, fs.readFileSync(file, 'utf8'), { lang: 'jsx', jsx: { runtime: 'automatic', development: false }, target: TARGET }));
        const min = bad(await minify(file, js, { module: true, compress: { target: TARGET }, mangle: true }));
        // Меняем только настоящие импорты: в уроках React текст «from 'react'» есть и внутри показываемого кода.
        let res = min;
        const imps = parseSync(file.replace(/\.jsx$/, '.js'), min, { sourceType: 'module' }).module.staticImports;
        for (const { moduleRequest: r } of [...imps].reverse()) {
          if (!OURS[r.value]) throw new Error(`${file}: неизвестный импорт «${r.value}»`);
          res = res.slice(0, r.start) + `"./${shim[OURS[r.value]].file}"` + res.slice(r.end);
        }
        fs.writeFileSync(path.join(out, name), res);
      };
      await Promise.all(Array.from({ length: AT_ONCE }, async () => { while (jobs.length) await one(jobs.shift()); }));
      this.info?.(`уроков собрано отдельно: ${todo.size}`);
    },
  };
}
