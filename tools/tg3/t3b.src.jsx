// =============================================================================
// УРОК 3 КУРСА «TELEGRAM-БОТ», ЧАСТЬ 2 «Свои команды» (15.12.2026, заказчик: «Да, урок 3»).
// Сборка: node tools/tg3/build.mjs → lessons/telegram/03q2-konstruktor.jsx
// Решение — docs/resheniya-tg/urok-03/reshenie.md. Кода нет: Telegram и Manybot — симулятор.
// =============================================================================
/*@CANON@*/
// =============================================================================
// ===== УРОК 6 · Telegram-бот: свои команды =====
//
// ЗАМЫСЕЛ. Бот подключён к конструктору — учим его отвечать. Загадка (Коди ошибается): «конструктор отвечает только текстом».
// Custom commands → Create command → имя (/…, латиница, без пробелов) → ответ: текст, картинка или ссылка; бот отвечает
// только на точную команду. Дуга: крючок → показ /narx → «какое имя примут?» → своя /jadval (ввод) → показ картинки и ссылки →
// «какой ответ?» → /robot с картинкой → «почему молчит?» → вывод.
// =============================================================================
const META = {
  lessonId: 'telegram-03q2-konstruktor',
  module: 'telegram-m1',
  lessonTitle: {
    uz: "6-dars. O'z buyruqlarimiz",
    ru: 'Урок 6. Свои команды',
    en: 'Lesson 6. Your own commands'
  }
};
const L3 = (uz, ru, en) => ({ uz: uz, ru: ru, en: en });

// ───────────────────────────────────────────────────────────────────────────
// ТЕКСТЫ. Звучат: say, steps, help, hints, no, right; печатаются: eyebrow, ask, askDone, opts, rounds.q, roles, сообщения Manybot.
// ───────────────────────────────────────────────────────────────────────────
/*@FILE:t3b-texts.part.jsx@*/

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

/*@FILE:t3b-screens.jsx@*/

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
