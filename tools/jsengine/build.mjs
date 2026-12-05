// Собирает tools/jsengine/jsengine.jsx из ядра (jsengine-core.jsx) и вида (ui.part.jsx). Запуск: node tools/jsengine/build.mjs
import { readFileSync, writeFileSync } from 'node:fs';
const d = new URL('.', import.meta.url);
const core = readFileSync(new URL('jsengine-core.jsx', d), 'utf8');
const ui = readFileSync(new URL('ui.part.jsx', d), 'utf8');
writeFileSync(new URL('jsengine.jsx', d), '// СОБРАНО tools/jsengine/build.mjs из jsengine-core.jsx и ui.part.jsx — правки вносить туда.\n' + core + ui);
console.log('jsengine.jsx собран');
