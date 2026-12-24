# Живой 3D-Коди на сайте

- `Kodi3D.jsx` — React-компонент (нужен пакет `three`), модель — `public/kodi-3d/kodi-web.glb`.
- `exp.py` → `full.glb` (Blender, все лица) → `opt.mjs` → облегчённая модель.
- `demo.jsx` — показ в настоящем уроке: `/kodi-3d/index.html` (сборка: `esbuild demo.jsx --bundle --minify --jsx=automatic --outfile=public/kodi-3d/app.js`; `three`, `react`, `react-dom` ставить во временную папку, в проект не добавлять).
- В уроки CRM так вставить нельзя: импорт только `react` и `@lesson/runtime`, лимит 400 КБ, `fetch(` запрещён.

## Лёгкий Коди — `Kodi3D-mini.jsx` (29 КБ gzip, без библиотек)

Один файл: импорт только `react`, рисует WebGL браузера, без `fetch` — по весу и импортам подходит урокам CRM.
`mini/dump.py` (Blender → dump.json) → `mini/enc.mjs` (упрощение и сжатие тела → kodi.b64) → `mini/kodi-geo.mjs` (голова по формулам) + `mini/kodi-core.mjs` (распаковка, движения, лица, рисование). `demo.jsx` — показ на нём.
