// =============================================================================
// УРОК 2 КУРСА «TELEGRAM-БОТ», ЧАСТЬ 2 «Внешний вид бота» (15.12.2026, заказчик: «Да, урок 2»).
// Сборка: node tools/tg2/build.mjs → lessons/telegram/02q2-botfather.jsx
// Решение — docs/resheniya-tg/urok-02/reshenie.md. Кода нет: Telegram и BotFather — симулятор.
// =============================================================================
/*@CANON@*/
// =============================================================================
// ===== УРОК 4 · Telegram-бот: внешний вид =====
//
// ЗАМЫСЕЛ. Два бота работают одинаково, но START жмут у оформленного. Загадка (Коди ошибается): «чтобы бот стал красивым,
// его надо удалить и создать заново». Внешний вид — четыре части, у каждой своя команда BotFather: /setdescription,
// /setabouttext, /setuserpic, /setcommands (формат «команда - описание»). Дуга: крючок → показ «что где видно» →
// «какая команда?» → показ /setdescription → своё описание (ввод) → картинка → показ /setcommands → «какая строка?» → вывод.
// =============================================================================
const META = {
  lessonId: 'telegram-02q2-botfather',
  module: 'telegram-m1',
  lessonTitle: {
    uz: "4-dars. Botning tashqi ko'rinishi",
    ru: 'Урок 4. Внешний вид бота',
    en: 'Lesson 4. How your bot looks'
  }
};
const L3 = (uz, ru, en) => ({ uz: uz, ru: ru, en: en });

// ───────────────────────────────────────────────────────────────────────────
// ТЕКСТЫ. Звучат: say, steps, help, hints, no, right; печатаются: eyebrow, ask, askDone, opts, rounds.q, roles, сообщения BotFather.
// ───────────────────────────────────────────────────────────────────────────
/*@FILE:t2b-texts.part.jsx@*/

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

/*@FILE:t2b-screens.jsx@*/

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
