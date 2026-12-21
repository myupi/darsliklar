// Сборка тестов курсов HTML и CSS (16.11.2026): node tools/webtest/build.mjs <html|css|bootstrap|all> [NN|all]
// Вопросы урока — tools/webtest/<курс>/lNN.jsx (const SLUG, const QS = [5 вопросов]); набор — tools/aitest/kit.jsx
// (AqTest, окно Chrome, облик Quiz CoddyCamp) + tools/webtest/web-kit.jsx (редактор кода и честная страница WqVis).
// Каждый вопрос — свой файл lessons/<курс>/NNtK-<slug>.jsx (K = 1…5), как тесты модуля «ИИ».
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { jsTopics } from './js-topics.mjs';
const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '../..');
const kit = readFileSync(join(here, '../aitest/kit.jsx'), 'utf8');
const web = readFileSync(join(here, 'web-kit.jsx'), 'utf8');
// Модуль Bootstrap (20.11.2026): страница вопроса — с настоящим CSS Bootstrap 6.0.0-alpha.1 (как в уроках, tools/bs1/build.mjs);
// «//» в строке записан кодом — иначе валидатор принял бы его за комментарий.
const bsCss = () => '// Bootstrap v6.0.0-alpha.1 (MIT, getbootstrap.com) — bootstrap.min.css, встраивается сборкой.\nconst BS_CSS = '
  + JSON.stringify(readFileSync(join(root, 'tools/bootstrap/vendor/bootstrap-6.0.0-alpha.1.min.css'), 'utf8').replace(/\/\*# sourceMappingURL=[^*]*\*\/\s*$/, '')).split('http://').join('http:\\u002F\\u002F').split('https://').join('https:\\u002F\\u002F') + ';\n';
const NAME = { html: 'HTML', css: 'CSS', bootstrap: 'Bootstrap', javascript: 'JavaScript' };
const wantCourse = process.argv[2] || 'all';
const want = process.argv[3] || 'all';
for (const course of ['html', 'css', 'bootstrap'].filter((c) => wantCourse === 'all' || wantCourse === c)) {
  const dir = join(here, course);
  if (!existsSync(dir)) continue;
  // HTML (27.11.2026) и CSS (29.11.2026): уроки разделены на части — тесты по частям, вопросы части — tools/webtest/<курс>/pNN.jsx
  // (NN = сквозной номер части 01…16 у HTML и 01…32 у CSS: нечётный — часть 1, чётный — часть 2 урока ceil(NN/2)); файлы lessons/<курс>/<n>q<K>t<J>-<slug>.jsx.
  const byPart = course === 'html' || course === 'css' || course === 'bootstrap';
  const files = readdirSync(dir).filter((f) => (byPart ? /^p\d\d\.jsx$/ : /^l\d\d\.jsx$/).test(f)).filter((f) => want === 'all' || f === (byPart ? 'p' : 'l') + want.padStart(2, '0') + '.jsx');
  for (const f of files) {
    const seqNo = +f.slice(1, 3);
    const nn = byPart ? String(Math.ceil(seqNo / 2)).padStart(2, '0') + 'q' + (seqNo % 2 ? 1 : 2) : f.slice(1, 3);
    const src = readFileSync(join(dir, f), 'utf8');
    const slug = /const SLUG = '([^']+)'/.exec(src)[1];
    const n = (src.match(/^\s*\{ id: /gm) || []).length;
    for (let k = 1; k <= n; k += 1) {
      const out = `// Тест ${k}/${n} к уроку ${byPart ? seqNo : +nn} курса ${NAME[course]} — один вопрос в формате CRM «JSX savol / test» (16.11.2026).
// Собрано: node tools/webtest/build.mjs ${course} ${byPart ? String(seqNo).padStart(2, '0') : nn} — вручную не править; исходник — tools/webtest/${course}/${f},
// набор — tools/aitest/kit.jsx и tools/webtest/web-kit.jsx.
import React, { useEffect, useRef, useState } from 'react';
${kit}
${web}
${course === 'bootstrap' ? bsCss() : ''}${src}
export default function ${NAME[course]}Test${nn.replace('q', 'Q')}${byPart ? 't' : 'q'}${k}(props) { return <><style>{WQ_CSS}</style><AqTest Q={QS[${k - 1}]} {...props} /></>; }
`;
      const path = join(root, 'lessons', course, `${nn}${byPart ? '' : ''}t${k}-${slug}.jsx`);
      writeFileSync(path, out);
      console.log('Собран', path.replace(root + '/', ''));
    }
  }
}

// ── JavaScript (10.12.2026, заказчик: «создай тесты для жс, так же как и в остальных модулях») ──
// Вопросы темы — tools/webtest/javascript/tNN.jsx (NN — сквозной номер темы 1…42 из _course.js); файл вопросов без JSX:
// картинку собирает wqAutoVis из полей code / con / html (её же читает проверка запуском tools/webtest/jscheck.mjs).
// Тема урока с частями — lessons/javascript/<NN>q<K>t<J>-<slug>.jsx, урок одной темой — <NN>t<J>-<slug>.jsx.
if (wantCourse === 'all' || wantCourse === 'javascript') {
  const dir = join(here, 'javascript');
  // настоящий вывод кода для консоли после верного ответа — только вопросы этой темы (con-real.json пишет jscheck.mjs)
  const conRealAll = existsSync(join(dir, 'con-real.json')) ? JSON.parse(readFileSync(join(dir, 'con-real.json'), 'utf8')) : {};
  const conRealOf = (src) => {
    const ids = [...src.matchAll(/\{ id: '([^']+)'/g)].map((m) => m[1]).filter((id) => conRealAll[id]);
    return ids.length ? 'const WQ_CON_REAL = ' + JSON.stringify(Object.fromEntries(ids.map((id) => [id, conRealAll[id]]))) + ';\nQS.forEach((q) => { if (WQ_CON_REAL[q.id]) q.conReal = WQ_CON_REAL[q.id]; });\n' : '';
  };
  const topics = await jsTopics();
  for (const t of topics) {
    const f = 't' + String(t.seq).padStart(2, '0') + '.jsx';
    if (!existsSync(join(dir, f)) || !(want === 'all' || +want === t.seq)) continue;
    const src = readFileSync(join(dir, f), 'utf8');
    const n = (src.match(/^\s*\{ id: /gm) || []).length;
    for (let k = 1; k <= n; k += 1) {
      const out = `// Тест ${k}/${n} к теме ${t.seq} курса JavaScript «${t.title}» — один вопрос в формате CRM «JSX savol / test» (10.12.2026).
// Собрано: node tools/webtest/build.mjs javascript ${t.seq} — вручную не править; исходник — tools/webtest/javascript/${f},
// набор — tools/aitest/kit.jsx и tools/webtest/web-kit.jsx.
import React, { useEffect, useRef, useState } from 'react';
${kit}
${web}
${src}
${conRealOf(src)}wqAutoVis(QS);
export default function JavaScriptTest${t.base.replace('q', 'Q')}t${k}(props) { return <><style>{WQ_CSS}</style><AqTest Q={QS[${k - 1}]} {...props} /></>; }
`;
      const path = join(root, 'lessons/javascript', `${t.base}t${k}-${t.slug}.jsx`);
      writeFileSync(path, out);
      console.log('Собран', path.replace(root + '/', ''));
    }
  }
}

// ── «Git и GitHub» (13.12.2026, заказчик: «да, делай тесты для гита») ──
// Вопросы темы — tools/webtest/git/tNN.jsx (NN — сквозной номер темы 1…14), без JSX; картинку собирает gqAutoVis
// (tools/webtest/git-kit.jsx) из того, что снял учебный Git: tools/webtest/git/real.json пишет node tools/webtest/gitcheck.mjs
// (проверку запускать до сборки). Файлы — lessons/git/<NN>q<K>t<J>-<slug>.jsx.
if (wantCourse === 'all' || wantCourse === 'git') {
  const { courseTopics } = await import('./js-topics.mjs');
  const dir = join(here, 'git');
  const gkit = readFileSync(join(here, 'git-kit.jsx'), 'utf8');
  const realAll = existsSync(join(dir, 'real.json')) ? JSON.parse(readFileSync(join(dir, 'real.json'), 'utf8')) : {};
  for (const t of await courseTopics('git')) {
    const f = 't' + String(t.seq).padStart(2, '0') + '.jsx';
    if (!existsSync(join(dir, f)) || !(want === 'all' || +want === t.seq)) continue;
    const src = readFileSync(join(dir, f), 'utf8');
    const ids = [...src.matchAll(/\{ id: '([^']+)'/g)].map((m) => m[1]);
    const miss = ids.filter((id) => !realAll[id]);
    if (miss.length) throw new Error('нет в git/real.json: ' + miss.join(', ') + ' — сначала node tools/webtest/gitcheck.mjs ' + t.seq);
    const realSrc = 'const GQ_REAL = ' + JSON.stringify(Object.fromEntries(ids.map((id) => [id, realAll[id]]))) + ';\nQS.forEach((q) => Object.assign(q, GQ_REAL[q.id]));\n';
    for (let k = 1; k <= ids.length; k += 1) {
      const out = `// Тест ${k}/${ids.length} к теме ${t.seq} курса «Git и GitHub» «${t.title}» — один вопрос в формате CRM «JSX savol / test» (13.12.2026).
// Собрано: node tools/webtest/build.mjs git ${t.seq} — вручную не править; исходник — tools/webtest/git/${f},
// набор — tools/aitest/kit.jsx и tools/webtest/git-kit.jsx; ответы терминала — учебный Git (tools/webtest/gitcheck.mjs).
import React, { useEffect, useRef, useState } from 'react';
${kit}
${gkit}
${src}
${realSrc}gqAutoVis(QS);
export default function GitTest${t.base.replace('q', 'Q')}t${k}(props) { return <><style>{GQ_CSS}</style><AqTest Q={QS[${k - 1}]} {...props} /></>; }
`;
      const path = join(root, 'lessons/git', `${t.base}t${k}-${t.slug}.jsx`);
      writeFileSync(path, out);
      console.log('Собран', path.replace(root + '/', ''));
    }
  }
}

// ── «Telegram-бот» (16.12.2026, заказчик: «теперь нужно создать тесты для этого модуля») ──
// Вопросы темы — tools/webtest/telegram/tNN.jsx (NN — сквозной номер темы 1…8), без JSX; картинку собирает tqAutoVis
// (tools/webtest/tg-kit.jsx: чат Telegram, правила бота, поиск, профиль). Файлы — lessons/telegram/<NN>q<K>t<J>-<slug>.jsx.
if (wantCourse === 'all' || wantCourse === 'telegram') {
  const { courseTopics } = await import('./js-topics.mjs');
  const dir = join(here, 'telegram');
  const tkit = readFileSync(join(here, 'tg-kit.jsx'), 'utf8');
  for (const t of await courseTopics('telegram')) {
    const f = 't' + String(t.seq).padStart(2, '0') + '.jsx';
    if (!existsSync(join(dir, f)) || !(want === 'all' || +want === t.seq)) continue;
    const src = readFileSync(join(dir, f), 'utf8');
    const n = (src.match(/^\s*\{ id: /gm) || []).length;
    for (let k = 1; k <= n; k += 1) {
      const out = `// Тест ${k}/${n} к теме ${t.seq} курса «Telegram-бот» «${t.title}» — один вопрос в формате CRM «JSX savol / test» (16.12.2026).
// Собрано: node tools/webtest/build.mjs telegram ${t.seq} — вручную не править; исходник — tools/webtest/telegram/${f},
// набор — tools/aitest/kit.jsx и tools/webtest/tg-kit.jsx.
import React, { useEffect, useRef, useState } from 'react';
${kit}
${tkit}
${src}
tqAutoVis(QS);
export default function TelegramTest${t.base.replace('q', 'Q')}t${k}(props) { return <><style>{TQ_CSS}</style><AqTest Q={QS[${k - 1}]} {...props} /></>; }
`;
      const path = join(root, 'lessons/telegram', `${t.base}t${k}-${t.slug}.jsx`);
      writeFileSync(path, out);
      console.log('Собран', path.replace(root + '/', ''));
    }
  }
}

// ── React (19.12.2026, заказчик: «давай теперь тесты создадим по реакту») ──
// Вопросы темы — tools/webtest/react/tNN.jsx (NN — сквозной номер темы 1…29), без JSX; картинку собирает rqAutoVis
// (tools/webtest/react-kit.jsx поверх web-kit.jsx) из снимка движка курса: tools/webtest/react/real.json пишет
// node tools/webtest/reactcheck.mjs (проверку запускать до сборки). Файлы — lessons/react/<база темы>t<J>-<slug>.jsx.
if (wantCourse === 'all' || wantCourse === 'react') {
  const { courseTopics } = await import('./js-topics.mjs');
  const dir = join(here, 'react');
  const rkit = readFileSync(join(here, 'react-kit.jsx'), 'utf8');
  const realAll = existsSync(join(dir, 'real.json')) ? JSON.parse(readFileSync(join(dir, 'real.json'), 'utf8')) : {};
  for (const t of await courseTopics('react')) {
    const f = 't' + String(t.seq).padStart(2, '0') + '.jsx';
    if (!existsSync(join(dir, f)) || !(want === 'all' || +want === t.seq)) continue;
    const src = readFileSync(join(dir, f), 'utf8');
    const ids = [...src.matchAll(/\{ id: '([^']+)'/g)].map((m) => m[1]);
    const miss = ids.filter((id) => !realAll[id]);
    if (miss.length) throw new Error('нет в react/real.json: ' + miss.join(', ') + ' — сначала node tools/webtest/reactcheck.mjs ' + t.seq);
    const realSrc = 'const RQ_REAL = ' + JSON.stringify(Object.fromEntries(ids.map((id) => [id, realAll[id]]))) + ';\nQS.forEach((q) => { q.real = RQ_REAL[q.id]; });\n';
    for (let k = 1; k <= ids.length; k += 1) {
      const out = `// Тест ${k}/${ids.length} к теме ${t.seq} курса React «${t.title}» — один вопрос в формате CRM «JSX savol / test» (19.12.2026).
// Собрано: node tools/webtest/build.mjs react ${t.seq} — вручную не править; исходник — tools/webtest/react/${f},
// набор — tools/aitest/kit.jsx, tools/webtest/web-kit.jsx и react-kit.jsx; страница и консоль — движок курса (tools/webtest/reactcheck.mjs).
import React, { useEffect, useRef, useState } from 'react';
${kit}
${web}
${rkit}
${src}
${realSrc}rqAutoVis(QS);
export default function ReactTest${t.base.replace('q', 'Q')}t${k}(props) { return <><style>{WQ_CSS + RQ_CSS}</style><AqTest Q={QS[${k - 1}]} {...props} /></>; }
`;
      const path = join(root, 'lessons/react', `${t.base}t${k}-${t.slug}.jsx`);
      writeFileSync(path, out);
      console.log('Собран', path.replace(root + '/', ''));
    }
  }
}
