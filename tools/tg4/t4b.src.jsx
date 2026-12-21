// =============================================================================
// УРОК 4 КУРСА «TELEGRAM-БОТ», ЧАСТЬ 2 «Кнопки меню и ключевые слова» (15.12.2026, заказчик: «Да, урок 4»).
// Сборка: node tools/tg4/build.mjs → lessons/telegram/04q2-menyu-bota.jsx
// Решение — docs/resheniya-tg/urok-04/reshenie.md. Кода нет: Telegram и Manybot — симулятор.
// =============================================================================
/*@CANON@*/
// =============================================================================
// ===== УРОК 8 · Telegram-бот: кнопки меню и ключевые слова =====
//
// ЗАМЫСЕЛ. Друг пишет слово без косой черты — бот молчит. Загадка (Коди ошибается): «команды надо учить наизусть».
// Manybot: Config. Main Menu → Add Menu Item — кнопка внизу отправляет своё слово (ключевое слово), бот отвечает только на точное
// слово; Greeting — приветствие после START. Дуга: крючок → показ → «что будет?» → своя кнопка → показ приветствия → своё
// приветствие → «ответит ли?» → «где это делают?» → вывод: бот готов, курс пройден.
// =============================================================================
const META = {
  lessonId: 'telegram-04q2-menyu-bota',
  module: 'telegram-m1',
  lessonTitle: {
    uz: "8-dars. Menyu tugmalari va kalit so'zlar",
    ru: 'Урок 8. Кнопки меню и ключевые слова',
    en: 'Lesson 8. Menu buttons and keywords'
  }
};
const L3 = (uz, ru, en) => ({ uz: uz, ru: ru, en: en });

// ───────────────────────────────────────────────────────────────────────────
// ТЕКСТЫ. Звучат: say, steps, help, hints, no, right; печатаются: eyebrow, ask, askDone, opts, rounds.q, roles, сообщения Manybot.
// ───────────────────────────────────────────────────────────────────────────
/*@FILE:t4b-texts.part.jsx@*/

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

/*@FILE:t4b-screens.jsx@*/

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
