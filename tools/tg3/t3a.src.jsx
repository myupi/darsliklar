// =============================================================================
// УРОК 3 КУРСА «TELEGRAM-БОТ», ЧАСТЬ 1 «Конструктор: подключаем бота» (15.12.2026, заказчик: «Да, урок 3»).
// Сборка: node tools/tg3/build.mjs → lessons/telegram/03q1-konstruktor.jsx
// Решение — docs/resheniya-tg/urok-03/reshenie.md. Кода нет: Telegram и Manybot — симулятор.
// =============================================================================
/*@CANON@*/
// =============================================================================
// ===== УРОК 5 · Telegram-бот: конструктор =====
//
// ЗАМЫСЕЛ. Красивый бот молчит: BotFather дал тело, «мозга» нет. Загадка (Коди ошибается): «подключим конструктор — бот станет
// чужим». Конструктор — готовая программа, подключается токеном (Manybot: /addbot + токен); панель хозяина видит только хозяин.
// Дуга: крючок → показ «цепочка» → «BotFather или конструктор?» → показ Manybot → «что отправить?» → показ панели →
// «какая кнопка?» → верно или нет → вывод.
// =============================================================================
const META = {
  lessonId: 'telegram-03q1-konstruktor',
  module: 'telegram-m1',
  lessonTitle: {
    uz: "5-dars. Konstruktor: botni ulaymiz",
    ru: 'Урок 5. Конструктор: подключаем бота',
    en: 'Lesson 5. A bot builder: connecting your bot'
  }
};
const L3 = (uz, ru, en) => ({ uz: uz, ru: ru, en: en });

// ───────────────────────────────────────────────────────────────────────────
// ТЕКСТЫ. Звучат: say, steps, help, hints, no, right; печатаются: eyebrow, ask, askDone, opts, rounds.q, roles, сообщения Manybot.
// ───────────────────────────────────────────────────────────────────────────
/*@FILE:t3a-texts.part.jsx@*/

/*@L2_HELPERS@*/

Object.assign(SPOKEN, { steps: 1, help: 1, hints: 1, no: 1, right: 1, rounds: 1 });
Object.assign(NOT_SPOKEN_IN, { rounds: { a: 1, q: 1, opts: 1 } });

/*@FILE:gen/b16-chrome.jsx@*/

/*@FILE:gen/p17-skin.jsx@*/

/*@FILE:gen/kollazh-paper-data.jsx@*/

/*@FILE:gen/kollazh-paper.jsx@*/

/*@FILE:gen/kollazh-kit.jsx@*/

/*@FILE:gen/kollazh-trans.jsx@*/

/*@FILE:../tg1/tg-kit.jsx@*/

/*@FILE:t3a-screens.jsx@*/

/*@FILE:../tg1/tg-root.part.jsx@*/

const LESSON_CSS = CANON_SCREEN_CSS + `
/*@L2_CSS@*/
/*@FILE:gen/kollazh.css@*/
/*@FILE:gen/b16.css@*/
/*@FILE:gen/p17.css@*/
/*@FILE:gen/r28.css@*/
/*@FILE:../tg1/tg1.css@*/
/*@FILE:tg3.css@*/
`;
