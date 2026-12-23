// =============================================================================
// УРОК 1 КУРСА REACT «Что такое React» (14.12.2026, заказчик: «начнём делать уроки?»).
// Сборка: node tools/react1/build.mjs → lessons/react/01q1-chto-takoe-react.jsx
// Решение — docs/resheniya-react/urok-01.md (методист, редактор узбекского, программист; раунд — urok-01/). Кода ученик не пишет.
// =============================================================================
/*@CANON@*/
// =============================================================================
// ===== УРОК 1 · React: что это =====
//
// ЗАМЫСЕЛ. Коди делает сайт игры «Kodi Run»; звёздочку на 4 карточки ученик ставит руками, а героев становится 20.
// Загадка (Коди ошибается): «React — новый язык, HTML и JavaScript надо забыть». Компонент HeroCard — один кусок на все
// карточки: звёздочка в образце меняет все 20. KodiGram — найти одинаковые посты (Post) и предсказать, сколько изменится.
// React — библиотека JavaScript (Instagram, Facebook, Netflix), обновляет нужное место сам. Дерево компонентов App → Header,
// HeroList → HeroCard, Footer. Внутри проекта — функция JS, JSX и CSS. Разгадка: React — библиотека, всё знакомое на месте.
// Дуга: крючок → показ «компонент» → найди одинаковые → предсказание → показ «React» → дерево → показ «внутри проекта» →
// верно или нет → вывод и мост к первому проекту.
// =============================================================================
const META = {
  lessonId: 'react-01q1-chto-takoe-react',
  module: 'react-m1',
  lessonTitle: {
    uz: "1-dars. React nima?",
    ru: 'Урок 1. Что такое React',
    en: 'Lesson 1. What is React'
  }
};
const L3 = (uz, ru, en) => ({ uz: uz, ru: ru, en: en });
const fillL = (node, vars) => {
  const out = {};
  LANGS.forEach((l) => {
    let s = node[l] !== undefined ? node[l] : node.ru;
    Object.keys(vars || {}).forEach((k) => {
      const v = vars[k];
      s = s.split('{' + k + '}').join(v && typeof v === 'object' ? (v[l] !== undefined ? v[l] : v.ru) : v);
    });
    out[l] = s;
  });
  return out;
};

const UI = {
  done: L3('Tayyor', 'Готово', 'Done'),
  finish: L3('Darsni tugatish', 'Завершить урок', 'Finish the lesson'),
  nextLesson: L3('Keyingi dars', 'Следующий урок', 'Next lesson'),
  next: L3("Birinchi React loyihasi", 'Первый проект React', 'Your first React project'),
  stars: L3("Yulduzcha: 4 tadan {n} tasi", 'Звёздочки: {n} из 4', 'Stars: {n} of 4'),
  found: L3("Topildi: 3 tadan {n} tasi", 'Найдено: {n} из 3', 'Found: {n} of 3'),
  power: L3("Kuch", 'Сила', 'Power'),
  siteMenu: [L3("Qahramonlar", 'Герои', 'Heroes'), L3("Do'kon", 'Лавка', 'Shop'), L3("Yangiliklar", 'Новости', 'News')],
  gramMenu: [L3("Bosh sahifa", 'Главная', 'Home'), L3("Do'stlar", 'Друзья', 'Friends'), L3("Xabarlar", 'Сообщения', 'Messages')]
};

// ───────────────────────────────────────────────────────────────────────────
// ТЕКСТЫ. Звучат: say, steps, help, hints, no, ok, right, rounds.why; печатаются: eyebrow, ask, askDone, askWait, opts, rounds.q, roles.
// ───────────────────────────────────────────────────────────────────────────
/*@FILE:r1-texts.part.jsx@*/

/*@L2_HELPERS@*/

// Ключи реплик урока — для прогрева озвучки (heroLines).
Object.assign(SPOKEN, { steps: 1, help: 1, hints: 1, no: 1, ok: 1, right: 1, rounds: 1, why: 1 });
Object.assign(NOT_SPOKEN_IN, { rounds: { a: 1, q: 1 } });

/*@FILE:gen/b16-chrome.jsx@*/

/*@FILE:gen/p17-skin.jsx@*/

/*@FILE:gen/kollazh-paper-data.jsx@*/

/*@FILE:gen/kollazh-paper.jsx@*/

/*@FILE:gen/kollazh-kit.jsx@*/

/*@FILE:gen/kollazh-trans.jsx@*/

/*@FILE:r1-screens.jsx@*/

const LESSON_CSS = CANON_SCREEN_CSS + `
/*@L2_CSS@*/
/*@FILE:gen/kollazh.css@*/
/*@FILE:gen/b16.css@*/
/*@FILE:gen/p17.css@*/
/*@FILE:gen/r28.css@*/
/*@FILE:r1.css@*/
`;
