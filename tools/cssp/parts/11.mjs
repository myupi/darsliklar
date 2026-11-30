// Практика 11 «Полки с афишами» (кинотеатр Коди) двумя частями (tools/cssp/build-parts.mjs, 28.11.2026; по образцу
// пилота — tools/cssp/parts/01.mjs). Сквозные номера практик — как у частей урока: у урока 11 — 21 и 22.
// Деление — по частям урока 11 «Flexbox: выравнивание» (tools/qism/conf-css/11.mjs):
//   часть 1 «justify-content и align-items» (практика 21) → хук (четыре страницы, афиши в середине полки) + прежние
//     т1 (flex-start → center: афиши в середину), т2 (вписать align-items: flex-end: на дно полки) и т3 (правило целиком:
//     display: flex и space-between, сеансы от края до края; классы коробки и времени переименованы в jadval и soat,
//     чтобы на слух не путались) + новое т4 (починить: значения justify-content и align-items поменялись местами —
//     значки возраста должны быть в верхнем правом углу) + вывод E1. gap и flex-wrap в этой части нет — их учит часть 2.
//   часть 2 «gap, flex-wrap и своя полка» (практика 22) → новый хук (вопрос Коди: поместятся ли шесть афиш) + новые
//     т1 (gap: 0 → 16px, рамка на значении) и т2 (вписать flex-wrap: wrap в пустое правило), прежнее т4 (две поломки:
//     centre и gap без px — теперь т3), прежнее т5 (своя полка из шести жанров — теперь т4) + вывод Fin с новым текстом.
// Целая практика: lessons/css/11p-flexbox-vyravnivanie.jsx (tools/cssp/p11.jsx) — не меняется.
export default {
  slug: 'flexbox-vyravnivanie',
  parts: [
    {
      title: {
        uz: "21-amaliyot. Afisha javonlari: justify-content va align-items",
        ru: 'Практика 21. Полки с афишами: justify-content и align-items',
        en: 'Practice 21. Poster shelves: justify-content and align-items'
      },
      part: '11-p1.part.jsx',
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
        uz: "22-amaliyot. Afisha javonlari: gap, flex-wrap va o'z javoningiz",
        ru: 'Практика 22. Полки с афишами: gap, flex-wrap и своя полка',
        en: 'Practice 22. Poster shelves: gap, flex-wrap and your own shelf'
      },
      part: '11-p2.part.jsx',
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
