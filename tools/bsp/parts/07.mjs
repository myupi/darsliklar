// Практика 7 «Навигация сайта» двумя частями (tools/bsp/build-parts.mjs, 29.11.2026).
// Деление — по частям урока 7 (tools/qism/conf-bootstrap/07.mjs), сквозные номера практик 13 и 14:
//   часть 1 «Navbar: строка меню» → хук (только меню) + прежние т1 (data-bs-theme dark), т2 (nav-link), т3 (Navbar с сайта),
//     т4 (md:navbar-expand и «#» в data-bs-target); дополнительные задачи у т2–т4 новые (были про номера) + вывод E1;
//   часть 2 «Pagination: номера страниц» → новый хук (меню цело, номера без слов) + новые т1 (pagination), т2
//     (justify-content-center из Alignment), т3 (Pagination с сайта, свои слова и active) + прежнее т5 (своя страница — теперь т4)
//     + прежний вывод Fin.
// Целая практика: lessons/bootstrap/07p-navbar-i-pagination.jsx (tools/bsp/p07.jsx) — не меняется.
export default {
  slug: 'navbar-i-pagination',
  parts: [
    {
      title: {
        uz: "13-amaliyot. Sayt menyusi: Navbar satri",
        ru: 'Практика 13. Навигация сайта: строка меню',
        en: 'Practice 13. Site navigation: the menu bar'
      },
      part: '07-p1.part.jsx',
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
        uz: "14-amaliyot. Sayt menyusi: sahifa raqamlari",
        ru: 'Практика 14. Навигация сайта: номера страниц',
        en: 'Practice 14. Site navigation: page numbers'
      },
      part: '07-p2.part.jsx',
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
