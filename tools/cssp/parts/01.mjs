// Практика 1 «Кафе Коди» двумя частями (tools/cssp/build-parts.mjs, 28.11.2026; пилот частей практик CSS).
// Деление — по частям урока 1 (tools/qism/conf-css/01.mjs):
//   часть 1 «Подключаем CSS: тег style и правило» → хук + прежние т1 (заменить цвет), т2 (вписать свойство и значение)
//     + новые т3 (правило целиком для h1) и т4 (два правила: h1 и p) + вывод E1;
//   часть 2 «Селектор и поломки в CSS» → новый хук (второе обновление) + прежнее т3 (фон body — теперь т1), новое т2
//     (селектор h1 → p), прежнее т4 (две поломки — теперь т3), прежнее т5 (своя страница — теперь т4) + прежний вывод Fin.
// Целая практика: lessons/css/01p-chto-takoe-css.jsx (tools/cssp/p01.jsx) — не меняется.
export default {
  slug: 'chto-takoe-css',
  parts: [
    {
      title: {
        uz: "1-amaliyot. Kodining kafesi: birinchi qoidalar",
        ru: 'Практика 1. Кафе Коди: первые правила',
        en: 'Practice 1. Kodi’s café: the first rules'
      },
      part: '01-p1.part.jsx',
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
        uz: "2-amaliyot. Kodining kafesi: selektor va buzilgan qoidalar",
        ru: 'Практика 2. Кафе Коди: селектор и поломки',
        en: 'Practice 2. Kodi’s café: the selector and broken rules'
      },
      part: '01-p2.part.jsx',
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
