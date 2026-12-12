// =============================================================================
// УРОК 1 КУРСА «GIT И GITHUB» «Зачем Git: машина времени для сайта» (11.12.2026, заказчик в Telegram: «Создай первый урок»).
// Сборка: node tools/git1/build.mjs → lessons/git/01q1-zachem-git.jsx
// Решение — docs/resheniya-git/urok-01/ (01 методист, 02 редактор узбекского, 03 общее решение). Кода и команд нет.
// =============================================================================
/*@CANON@*/
// =============================================================================
// ===== УРОК 1 · Git: машина времени =====
//
// ЗАМЫСЕЛ. Коди «улучшил» сайт и сломал его; копии в папке перепутаны, нужной нет. Загадка (Коди ошибается): «чем больше
// копий, тем надёжнее». Git показан панелью «Tarix»: commit — сохранённая версия с подписью, новый встаёт в конец, к любому
// можно вернуться; хорошая подпись говорит, что изменилось; Git — на компьютере, GitHub — копия в интернете.
// Дуга: крючок (копии) → показ «машина времени» → вернуть версию → предсказание «новый commit» → подпись → порядок →
// показ «Git и GitHub» → «Git или GitHub?» → вывод и мост к терминалу.
// =============================================================================
const META = {
  lessonId: 'git-01q1-zachem-git',
  module: 'git-m1',
  lessonTitle: {
    uz: "1-dars. Git nimaga kerak: sayt uchun vaqt mashinasi",
    ru: 'Урок 1. Зачем Git: машина времени для сайта',
    en: 'Lesson 1. Why Git: a time machine for your site'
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
  next: L3("Terminal: papkalar, cd va ls", 'Терминал: папки, cd и ls', 'The terminal: folders, cd and ls'),
  history: L3("Tarix", 'История', 'History'),
  folder: L3("Papka", 'Папка', 'Folder'),
  computer: L3("Kompyuter", 'Компьютер', 'Computer'),
  opened: L3("3 tadan {n} ta nusxa ochildi", 'Открыто копий: {n} из 3', '{n} of 3 copies opened'),
  siteSub: L3("Robotlar haqida sayt", 'Сайт о роботах', 'A site about robots'),
  menu: [L3("Bosh sahifa", 'Главная', 'Home'), L3("Robotlar", 'Роботы', 'Robots'), L3("O'yinlar", 'Игры', 'Games')],
  contactT: L3("Aloqa", 'Контакты', 'Contact'),
  contactP: L3("Savollaringizni yozing, javob beraman!", 'Пиши вопросы — отвечу!', 'Send me your questions, I’ll answer!'),
  write: L3("Yozish", 'Написать', 'Write')
};

// ───────────────────────────────────────────────────────────────────────────
// ТЕКСТЫ. Звучат: say, steps, help, hints, no, files, right; печатаются: eyebrow, ask, askDone, askWait, opts, rounds.q, pc, gh, roles.
// ───────────────────────────────────────────────────────────────────────────
/*@FILE:g1-texts.part.jsx@*/

/*@L2_HELPERS@*/

// Ключи реплик урока — для прогрева озвучки (heroLines).
Object.assign(SPOKEN, { steps: 1, help: 1, hints: 1, no: 1, files: 1, right: 1, rounds: 1 });
Object.assign(NOT_SPOKEN_IN, { rounds: { a: 1, q: 1 } });

/*@FILE:gen/b16-chrome.jsx@*/

/*@FILE:gen/p17-skin.jsx@*/

/*@FILE:gen/kollazh-paper-data.jsx@*/

/*@FILE:gen/kollazh-paper.jsx@*/

/*@FILE:gen/kollazh-kit.jsx@*/

/*@FILE:gen/kollazh-trans.jsx@*/

/*@FILE:g1-screens.jsx@*/

const LESSON_CSS = CANON_SCREEN_CSS + `
/*@L2_CSS@*/
/*@FILE:gen/kollazh.css@*/
/*@FILE:gen/b16.css@*/
/*@FILE:gen/p17.css@*/
/*@FILE:gen/r28.css@*/
/*@FILE:g1.css@*/
`;
