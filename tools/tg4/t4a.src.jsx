// =============================================================================
// УРОК 4 КУРСА «TELEGRAM-БОТ», ЧАСТЬ 1 «Кнопка, которая открывает свой сайт» (15.12.2026, заказчик: «Да, урок 4»).
// Сборка: node tools/tg4/build.mjs → lessons/telegram/04q1-menyu-bota.jsx
// Решение — docs/resheniya-tg/urok-04/reshenie.md. Кода нет: Telegram и Manybot — симулятор.
// =============================================================================
/*@CANON@*/
// =============================================================================
// ===== УРОК 7 · Telegram-бот: кнопка-сайт =====
//
// ЗАМЫСЕЛ. У клуба есть сайт, а в боте его нет. Загадка (Коди ошибается): «чтобы сайт открылся внутри Telegram, нужен программист».
// BotFather /setmenubutton: бот, ссылка https://, название — у поля ввода кнопка, сайт поднимается внутри Telegram.
// Дуга: крючок → показ → «какая ссылка?» → своя кнопка (ввод) → показ «что видит друг» → «какая команда?» → «почему не вышло?» →
// верно или нет → вывод.
// =============================================================================
const META = {
  lessonId: 'telegram-04q1-menyu-bota',
  module: 'telegram-m1',
  lessonTitle: {
    uz: "7-dars. O'z saytini ochadigan tugma",
    ru: 'Урок 7. Кнопка, которая открывает свой сайт',
    en: 'Lesson 7. A button that opens your own website'
  }
};
const L3 = (uz, ru, en) => ({ uz: uz, ru: ru, en: en });

// ───────────────────────────────────────────────────────────────────────────
// ТЕКСТЫ. Звучат: say, steps, help, hints, no, right; печатаются: eyebrow, ask, askDone, opts, rounds.q, roles, сообщения BotFather.
// ───────────────────────────────────────────────────────────────────────────
/*@FILE:t4a-texts.part.jsx@*/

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

/*@FILE:t4a-screens.jsx@*/

/*@FILE:../tg1/tg-root.part.jsx@*/

const LESSON_CSS = CANON_SCREEN_CSS + `
/*@L2_CSS@*/
/*@FILE:gen/kollazh.css@*/
/*@FILE:gen/b16.css@*/
/*@FILE:gen/p17.css@*/
/*@FILE:gen/r28.css@*/
/*@FILE:../tg1/tg1.css@*/
/*@FILE:../tg3/tg3.css@*/
/*@FILE:tg4.css@*/
`;
