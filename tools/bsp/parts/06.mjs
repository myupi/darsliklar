// Практика 6 «Сетка страницы» двумя частями (tools/bsp/build-parts.mjs, 29.11.2026). Сквозные номера практик — 11 и 12.
// Деление — по частям урока 6 (tools/qism/conf-bootstrap/06.mjs):
//   часть 1 «Контейнер, ряд и колонки» → прежний хук (колонки col, без md:) + прежние т1 (col-4 → col-8) и т2 (row; доп. —
//     container), новые т3 (пример Grid с сайта: свои разделы; доп. — средняя col-6) и т4 (container и row наоборот,
//     сумма колонок 16) + вывод E1;
//   часть 2 «Адаптивные колонки: md:col-4» → новый хук (на телефоне пропали md:) + новое т1 (col-4 → md:col-4 рядом с
//     Breakpoints; доп. — lg:col-6 на планшете), прежние т3 (Grid на телефоне с md:col-4 — теперь т2), т4 (rows, col-md-6 —
//     теперь т3), т5 (своя страница — теперь т4) + Fin.
// Целая практика: lessons/bootstrap/06p-kontejner-i-setka.jsx (tools/bsp/p06.jsx) — не меняется.
export default {
  slug: 'kontejner-i-setka',
  parts: [
    {
      title: {
        uz: "11-amaliyot. Sahifa to'ri: container, row va col",
        ru: 'Практика 11. Сетка страницы: container, row и col',
        en: 'Practice 11. The page grid: container, row and col'
      },
      part: '06-p1.part.jsx',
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
        uz: "12-amaliyot. Sahifa to'ri: moslashuvchan ustunlar",
        ru: 'Практика 12. Сетка страницы: адаптивные колонки',
        en: 'Practice 12. The page grid: responsive columns'
      },
      part: '06-p2.part.jsx',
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
