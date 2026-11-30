// Практика 6 «Игра Коди» двумя частями (tools/cssp/build-parts.mjs, 28.11.2026; по образцу пилота — 01.mjs).
// Деление — по частям урока 6 (tools/qism/conf-css/06.mjs):
//   часть 1 «Ширина в px и в процентах» (практика 11) → новый хук (четыре страницы) + прежние т1 (полоска загрузки 10% → 50%),
//     т2 (ширина кнопки, свойство и значение в правило; доп. задача — теперь про ширину, а не про height)
//     + новые т3 (полоска здоровья: правило целиком, три четверти — 75%) и т4 (два правила: карточка в процентах,
//     монетка в пикселях — единицу выбирает ученик) + вывод E1. Высоты в этой части нет — урок 6 учит её во второй.
//   часть 2 «Высота, фото и поломки размеров» (практика 12) → хук-«второе обновление» + новое т1 (фото растянуто: оставить
//     только width), прежнее т3 (герой 100 на 100 — теперь т2), прежнее т4 (две поломки в карточке — теперь т3), прежнее т5
//     (свой уровень — теперь т4) + прежний вывод Fin с новым текстом.
// Целая практика: lessons/css/06p-razmery.jsx (tools/cssp/p06.jsx) — не меняется.
export default {
  slug: 'razmery',
  parts: [
    {
      title: {
        uz: "11-amaliyot. Kodining o'yini: piksel va foiz",
        ru: 'Практика 11. Игра Коди: пиксели и проценты',
        en: 'Practice 11. Kodi’s game: pixels and percent'
      },
      part: '06-p1.part.jsx',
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
        uz: "12-amaliyot. Kodining o'yini: balandlik va buzilgan o'lchamlar",
        ru: 'Практика 12. Игра Коди: высота и поломки размеров',
        en: 'Practice 12. Kodi’s game: height and broken sizes'
      },
      part: '06-p2.part.jsx',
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
