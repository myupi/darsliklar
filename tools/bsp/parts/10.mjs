// Практика 10 «Страница турнира» двумя частями (tools/bsp/build-parts.mjs, 29.11.2026).
// Деление — по частям урока 10 (tools/qism/conf-bootstrap/10.mjs):
//   часть 1 «Menu: выпадающее меню» (сквозная практика 19) → хук без окна + прежние т1 (data-bs-toggle у кнопки меню —
//     вместо «dialog» теперь «menyu», окна в части 1 нет), т2 (menu в пустой class) + НОВЫЕ т3 (меню с сайта: свои разделы
//     вместо Menu item и надпись кнопки вместо Toggle menu), т4 (menu-header у двух заголовков h6) + вывод E1;
//   часть 2 «Dialog: окно на странице» (сквозная 20) → новый хук (меню работает, у окна пропали слова) + НОВОЕ т1
//     (data-bs-toggle кнопки окна menu → dialog), прежнее т3 (окно с сайта — теперь т2), прежнее т4 (dropdown и «#» —
//     теперь т3), прежнее т5 (своя страница — теперь т4) + прежний Fin.
// Целая практика: lessons/bootstrap/10p-menu-i-dialog.jsx (tools/bsp/p10.jsx) — не меняется.
export default {
  slug: 'menu-i-dialog',
  parts: [
    {
      title: {
        uz: "19-amaliyot. Musobaqa sahifasi: ochiladigan menyu",
        ru: 'Практика 19. Страница турнира: выпадающее меню',
        en: 'Practice 19. The contest page: a dropdown menu'
      },
      part: '10-p1.part.jsx',
      ownTab: -1,
      screens: `{ id: 's1', code: 'HOOK', Comp: S1 },
  { id: 't1', code: 'LEVEL-1', Comp: T1 },
  { id: 't2', code: 'LEVEL-2', Comp: T2 },
  { id: 't3', code: 'LEVEL-3', Comp: T3 },
  { id: 't4', code: 'CHECK-1', Comp: T4 },
  { id: 'e1', code: 'ACHIEVEMENT', Comp: E1 }`,
      reset: "s1: ['s1'], t1: ['t1'], t2: ['t2'], t3: ['t3'], t4: ['t4', 'myDoc']"
    },
    {
      title: {
        uz: "20-amaliyot. Musobaqa sahifasi: sahifadagi oyna",
        ru: 'Практика 20. Страница турнира: окно на странице',
        en: 'Practice 20. The contest page: a window on the page'
      },
      part: '10-p2.part.jsx',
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
