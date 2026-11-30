// Практика 4 «Hammasi qatorda» модуля Bootstrap двумя частями (tools/bsp/build-parts.mjs, 29.11.2026).
// Деление — по частям урока 4 (tools/qism/conf-bootstrap/04.mjs):
//   часть 1 «d-flex, justify-content и align-items» (сквозной номер 7) → свой хук (шапка и новость в ряд) + прежнее т1
//     (justify-content-start → between), новое т2 (рамка: align-items-start → center), прежнее т3 (пример Justify content
//     с сайта), новое т4 (афиша: пустой class — d-flex justify-content-center align-items-center) + вывод E1;
//   часть 2 «gap и flex-wrap» (сквозной номер 8) → новый хук (роботы слиплись и вылезли за телефон) + прежнее т2 (d-flex gap-5 —
//     теперь т1), новое т2 (рамка: flex-nowrap → flex-wrap на телефоне), прежнее т4 (justify-content-space-between и gap-16 —
//     теперь т3), прежнее т5 (своя страница — теперь т4) + прежний вывод Fin.
// Целая практика: lessons/bootstrap/04p-flex.jsx (tools/bsp/p04.jsx) — не меняется.
export default {
  slug: 'flex',
  parts: [
    {
      title: {
        uz: "7-amaliyot. Hammasi qatorda: d-flex, justify-content va align-items",
        ru: 'Практика 7. Всё в ряд: d-flex, justify-content и align-items',
        en: 'Practice 7. All in a row: d-flex, justify-content and align-items'
      },
      part: '04-p1.part.jsx',
      ownTab: -1,
      screens: `{ id: 's1', code: 'HOOK', Comp: S1 },
  { id: 't1', code: 'LEVEL-1', Comp: T1 },
  { id: 't2', code: 'LEVEL-2', Comp: T2 },
  { id: 't3', code: 'LEVEL-3', Comp: T3 },
  { id: 't4', code: 'CHECK-1', Comp: T4 },
  { id: 'e1', code: 'ACHIEVEMENT', Comp: E1 }`,
      reset: "s1: ['s1'], t1: ['t1'], t2: ['t2'], t3: ['t3'], t4: ['t4', 'myDoc', 'myName']"
    },
    {
      title: {
        uz: "8-amaliyot. Hammasi qatorda: gap va flex-wrap",
        ru: 'Практика 8. Всё в ряд: gap и flex-wrap',
        en: 'Practice 8. All in a row: gap and flex-wrap'
      },
      part: '04-p2.part.jsx',
      ownTab: 3,
      screens: `{ id: 's1', code: 'HOOK', Comp: S1 },
  { id: 't1', code: 'LEVEL-1', Comp: T1 },
  { id: 't2', code: 'LEVEL-2', Comp: T2 },
  { id: 't3', code: 'CHECK-1', Comp: T3 },
  { id: 't4', code: 'LEVEL-4', Comp: T4 },
  { id: 'fin', code: 'ACHIEVEMENT', Comp: Fin }`,
      reset: "s1: ['s1'], t1: ['t1'], t2: ['t2'], t3: ['t3'], t4: ['t4', 'myDoc', 'myName']"
    }
  ]
};
