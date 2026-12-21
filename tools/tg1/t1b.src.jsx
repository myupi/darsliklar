// =============================================================================
// УРОК 1 КУРСА «TELEGRAM-БОТ», ЧАСТЬ 2 «Как бот понимает: команды и кнопки» (15.12.2026, заказчик: «Да, урок 1»).
// Сборка: node tools/tg1/build.mjs → lessons/telegram/01q2-chto-takoe-bot.jsx
// Решение — docs/resheniya-tg/urok-01/reshenie.md. Кода нет: Telegram — симулятор, бот показан карточкой правил.
// =============================================================================
/*@CANON@*/
// =============================================================================
// ===== УРОК 2 · Telegram-бот: команды и кнопки =====
//
// ЗАМЫСЕЛ. Бот Робот-клуба на «Привет, как дела?» отвечает «не понял». Загадка (Коди ошибается): «бот умный, понимает любые
// слова». Команды с косой чертой, «Меню», кнопки (надпись уходит боту), кнопки под сообщением; ответ — только по правилу;
// кнопке без правила нужно правило. Дуга: крючок-угадайка → показ «команды» → «какую команду?» → показ «кнопки» →
// «получи ответ» → «угадай ответ по правилам» → «почини кнопку» → «верно или нет» → вывод.
// =============================================================================
const META = {
  lessonId: 'telegram-01q2-chto-takoe-bot',
  module: 'telegram-m1',
  lessonTitle: {
    uz: "2-dars. Bot qanday tushunadi: buyruqlar va tugmalar",
    ru: 'Урок 2. Как бот понимает: команды и кнопки',
    en: 'Lesson 2. How a bot understands: commands and buttons'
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

// ───────────────────────────────────────────────────────────────────────────
// ТЕКСТЫ. Звучат: say, steps, help, hints, no, right, hit; печатаются: eyebrow, ask, askDone, opts, rounds.q, roles, данные ботов.
// ───────────────────────────────────────────────────────────────────────────
/*@FILE:t1b-texts.part.jsx@*/

/*@L2_HELPERS@*/

// Ключи реплик урока — для прогрева озвучки (heroLines).
Object.assign(SPOKEN, { steps: 1, help: 1, hints: 1, no: 1, right: 1, rounds: 1, hit: 1 });
Object.assign(NOT_SPOKEN_IN, { rounds: { a: 1, q: 1, msgs: 1, who: 1, opts: 1, msg: 1 } });

/*@FILE:gen/b16-chrome.jsx@*/

/*@FILE:gen/p17-skin.jsx@*/

/*@FILE:gen/kollazh-paper-data.jsx@*/

/*@FILE:gen/kollazh-paper.jsx@*/

/*@FILE:gen/kollazh-kit.jsx@*/

/*@FILE:gen/kollazh-trans.jsx@*/

/*@FILE:tg-kit.jsx@*/

/*@FILE:t1b-screens.jsx@*/

/*@FILE:tg-root.part.jsx@*/

const LESSON_CSS = CANON_SCREEN_CSS + `
/*@L2_CSS@*/
/*@FILE:gen/kollazh.css@*/
/*@FILE:gen/b16.css@*/
/*@FILE:gen/p17.css@*/
/*@FILE:gen/r28.css@*/
/*@FILE:tg1.css@*/
`;
