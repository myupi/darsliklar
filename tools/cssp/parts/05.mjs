// Практика 5 «Книжный клуб Коди» двумя частями (tools/cssp/build-parts.mjs, 28.11.2026; по образцу пилота — tools/cssp/parts/01.mjs).
// Деление — по частям урока 5 (tools/qism/conf-css/05.mjs):
//   часть 1 «Размер и шрифт» → новый хук (страница «Новинки», размер и шрифт) + прежние т1 (размер заголовка) и т3 (шрифт
//     страницы, monospace; доп. задача другая) + новые т2 (найти, чего не хватает: «font-size: 24» без px) и т4 (два
//     правила: h1 в сорок пикселей и body со шрифтом "Courier New", monospace) + вывод E1;
//   часть 2 «Жирность, выравнивание и подчёркивание» → новый хук (второе «обновление»: копия стилей пуста) + прежнее т2
//     (стих по центру — теперь т1), новое т2 (значения normal и underline → bold и none), прежнее т4 (две поломки — теперь
//     т3), прежнее т5 (своя страница — теперь т4) + вывод Fin с новыми текстами.
// Целая практика: lessons/css/05p-tekst-i-shrifty.jsx (tools/cssp/p05.jsx) — не меняется.
export default {
  slug: 'tekst-i-shrifty',
  parts: [
    {
      title: {
        uz: "9-amaliyot. Kodining kitob klubi: o'lcham va shrift",
        ru: 'Практика 9. Книжный клуб Коди: размер и шрифт',
        en: 'Practice 9. Kodi’s book club: size and font'
      },
      part: '05-p1.part.jsx',
      ownTab: -1,
      screens: `{ id: 's1', code: 'HOOK', Comp: S1 },
  { id: 't1', code: 'LEVEL-1', Comp: T1 },
  { id: 't2', code: 'LEVEL-2', Comp: T2 },
  { id: 't3', code: 'LEVEL-3', Comp: T3 },
  { id: 't4', code: 'CHECK-1', Comp: T4 },
  { id: 'e1', code: 'ACHIEVEMENT', Comp: E1 }`,
      reset: "s1: ['s1'], t1: ['t1'], t2: ['t2'], t3: ['t3'], t4: ['t4', 'myCss', 'myName']"
    },
    {
      title: {
        uz: "10-amaliyot. Kodining kitob klubi: qalinlik, chiziq va tekislash",
        ru: 'Практика 10. Книжный клуб Коди: жирность, черта и выравнивание',
        en: 'Practice 10. Kodi’s book club: boldness, line and alignment'
      },
      part: '05-p2.part.jsx',
      ownTab: 3,
      screens: `{ id: 's1', code: 'HOOK', Comp: S1 },
  { id: 't1', code: 'LEVEL-1', Comp: T1 },
  { id: 't2', code: 'LEVEL-2', Comp: T2 },
  { id: 't3', code: 'CHECK-1', Comp: T3 },
  { id: 't4', code: 'LEVEL-4', Comp: T4 },
  { id: 'fin', code: 'ACHIEVEMENT', Comp: Fin }`,
      reset: "s1: ['s1'], t1: ['t1'], t2: ['t2'], t3: ['t3'], t4: ['t4', 'myCss', 'myName']"
    }
  ]
};
