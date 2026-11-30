// Практика 8 «Магазин игр Коди» двумя частями (tools/cssp/build-parts.mjs, 28.11.2026).
// Деление — по частям урока 8 «Красивые карточки» (tools/qism/conf-css/08.mjs):
//   часть 1 «Скруглённые углы и тени» → хук + прежние т1 (углы 16px, рамка в строке), т2 (тень только снизу, рамка)
//     + новые т3 (аватар-квадрат → круг: border-radius в процентах, правило целиком) и т4 (одно правило с двумя строками:
//     углы 20px и тень снизу) + вывод E1;
//   часть 2 «Границы по сторонам и поломки карточек» → новый хук (второе «обновление») + новое т1 (красная линия сверху:
//     border-top, рамка в пустой строке правила), прежнее т3 (полоса слева у хита через #id — теперь т2), прежнее т4
//     (две поломки — теперь т3), прежнее т5 (своя карточка — теперь т4) + новый вывод Fin.
// Целая практика: lessons/css/08p-kartochki.jsx (tools/cssp/p08.jsx) — не меняется.
export default {
  slug: 'kartochki',
  parts: [
    {
      title: {
        uz: "15-amaliyot. Kodining o'yinlar do'koni: burchak va soya",
        ru: 'Практика 15. Магазин игр Коди: углы и тени',
        en: 'Practice 15. Kodi’s game store: corners and shadows'
      },
      part: '08-p1.part.jsx',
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
        uz: "16-amaliyot. Kodining o'yinlar do'koni: chiziqlar va buzilgan qoidalar",
        ru: 'Практика 16. Магазин игр Коди: линии по сторонам и поломки',
        en: 'Practice 16. Kodi’s game store: lines on the sides and broken rules'
      },
      part: '08-p2.part.jsx',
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
