// =============================================================================
// УРОК 2 КУРСА «TELEGRAM-БОТ», ЧАСТЬ 1 «BotFather: создаём своего бота» (15.12.2026, заказчик: «Да, урок 2»).
// Сборка: node tools/tg2/build.mjs → lessons/telegram/02q1-botfather.jsx
// Решение — docs/resheniya-tg/urok-02/reshenie.md. Кода нет: Telegram и BotFather — симулятор.
// =============================================================================
/*@CANON@*/
// =============================================================================
// ===== УРОК 3 · Telegram-бот: BotFather =====
//
// ЗАМЫСЕЛ. Робот-клубу нужен бот. Загадка (Коди ошибается): «свой бот — только для программистов, нужен код».
// BotFather — бот, который делает ботов: настоящий — с галочкой и ровно @BotFather; /newbot → имя → username на bot → токен.
// Токен — ключ от бота: не показываем, утёк — /revoke. Дуга: крючок → показ «настоящий BotFather» → «какой настоящий?» →
// показ /newbot → «какой username примут?» → свой бот (ввод) → показ «токен» → «что делать с токеном?» → вывод.
// =============================================================================
const META = {
  lessonId: 'telegram-02q1-botfather',
  module: 'telegram-m1',
  lessonTitle: {
    uz: "3-dars. BotFather: o'z botimizni yaratamiz",
    ru: 'Урок 3. BotFather: создаём своего бота',
    en: 'Lesson 3. BotFather: creating your own bot'
  }
};
const L3 = (uz, ru, en) => ({ uz: uz, ru: ru, en: en });

// ───────────────────────────────────────────────────────────────────────────
// ТЕКСТЫ. Звучат: say, steps, help, hints, no, right; печатаются: eyebrow, ask, askDone, opts, rounds.q, roles, сообщения BotFather.
// ───────────────────────────────────────────────────────────────────────────
/*@FILE:t2a-texts.part.jsx@*/

/*@L2_HELPERS@*/

Object.assign(SPOKEN, { steps: 1, help: 1, hints: 1, no: 1, right: 1, rounds: 1 });
Object.assign(NOT_SPOKEN_IN, { rounds: { a: 1, q: 1, opts: 1, items: 1 } });

/*@FILE:gen/b16-chrome.jsx@*/

/*@FILE:gen/p17-skin.jsx@*/

/*@FILE:gen/kollazh-paper-data.jsx@*/

/*@FILE:gen/kollazh-paper.jsx@*/

/*@FILE:gen/kollazh-kit.jsx@*/

/*@FILE:gen/kollazh-trans.jsx@*/

/*@FILE:../tg1/tg-kit.jsx@*/

/*@FILE:t2a-screens.jsx@*/

/*@FILE:../tg1/tg-root.part.jsx@*/

const LESSON_CSS = CANON_SCREEN_CSS + `
/*@L2_CSS@*/
/*@FILE:gen/kollazh.css@*/
/*@FILE:gen/b16.css@*/
/*@FILE:gen/p17.css@*/
/*@FILE:gen/r28.css@*/
/*@FILE:../tg1/tg1.css@*/
/*@FILE:tg2.css@*/
`;
