// =============================================================================
// УРОК 1 КУРСА «TELEGRAM-БОТ», ЧАСТЬ 1 «Что такое бот и какие боты бывают» (15.12.2026, заказчик: «Да, урок 1»).
// Сборка: node tools/tg1/build.mjs → lessons/telegram/01q1-chto-takoe-bot.jsx
// Решение — docs/resheniya-tg/urok-01/reshenie.md. Кода нет: Telegram — симулятор, бот показан карточкой правил.
// =============================================================================
/*@CANON@*/
// =============================================================================
// ===== УРОК 1 · Telegram-бот: что такое бот =====
//
// ЗАМЫСЕЛ. Ночью бот Kodi Quiz ответил за секунду. Загадка (Коди ошибается): «за ботом сидит быстрый человек». Бот — программа
// с правилами «если написали X → ответ Y»; троим отвечает сразу; приметы бота (бот под именем, username на bot, START, Меню);
// виды ботов и выбор бота под дело. Дуга: крючок → показ «правила» → предсказание «трое сразу» → показ «приметы» →
// «бот или человек?» → показ «виды» → «какой бот нужен?» → «какие username — боты?» → вывод.
// =============================================================================
const META = {
  lessonId: 'telegram-01q1-chto-takoe-bot',
  module: 'telegram-m1',
  lessonTitle: {
    uz: "1-dars. Bot nima va qanday botlar bor",
    ru: 'Урок 1. Что такое бот и какие боты бывают',
    en: 'Lesson 1. What a bot is and what kinds there are'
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
/*@FILE:t1a-texts.part.jsx@*/

/*@L2_HELPERS@*/

// Ключи реплик урока — для прогрева озвучки (heroLines).
Object.assign(SPOKEN, { steps: 1, help: 1, hints: 1, no: 1, right: 1, rounds: 1, hit: 1 });
Object.assign(NOT_SPOKEN_IN, { rounds: { a: 1, q: 1, msgs: 1, who: 1, opts: 1 } });

/*@FILE:gen/b16-chrome.jsx@*/

/*@FILE:gen/p17-skin.jsx@*/

/*@FILE:gen/kollazh-paper-data.jsx@*/

/*@FILE:gen/kollazh-paper.jsx@*/

/*@FILE:gen/kollazh-kit.jsx@*/

/*@FILE:gen/kollazh-trans.jsx@*/

/*@FILE:tg-kit.jsx@*/

/*@FILE:t1a-screens.jsx@*/

/*@FILE:tg-root.part.jsx@*/

const LESSON_CSS = CANON_SCREEN_CSS + `
/*@L2_CSS@*/
/*@FILE:gen/kollazh.css@*/
/*@FILE:gen/b16.css@*/
/*@FILE:gen/p17.css@*/
/*@FILE:gen/r28.css@*/
/*@FILE:tg1.css@*/
`;
