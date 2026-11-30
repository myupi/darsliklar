// Практика 15 «Полёт в космос» двумя частями (tools/cssp/build-parts.mjs, 28.11.2026).
// Деление — по частям урока 15 (tools/qism/conf-css/15.mjs):
//   часть 1 «@keyframes: кадры и повторы» → хук + прежние т1 (число повторов → infinite) и т2 (средний кадр scale)
//     + новые т3 (правило animation для кометы с нуля: имя, время, число повторов) и т4 (перезаписать план from / to
//     кадрами в процентах: луна поднимается и плавно возвращается) + вывод E1;
//   часть 2 «animation: скорость, направление и поломки» → новый хук (где застынет космонавт) + новое т1 (alternate
//     в готовой строке, рамка), прежнее т3 (правило целиком: linear и infinite — теперь т2), прежнее т4 (две поломки —
//     теперь т3), прежнее т5 (своя тарелка — теперь т4) + вывод Fin с новым текстом.
// Целая практика: lessons/css/15p-animacii.jsx (tools/cssp/p15.jsx) — не меняется.
export default {
  slug: 'animacii',
  parts: [
    {
      title: {
        uz: "29-amaliyot. Koinotga parvoz: kadrlar va takrorlar",
        ru: 'Практика 29. Полёт в космос: кадры и повторы',
        en: 'Practice 29. Flight to space: frames and repeats'
      },
      part: '15-p1.part.jsx',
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
        uz: "30-amaliyot. Koinotga parvoz: tezlik, yo'nalish va buzilgan kod",
        ru: 'Практика 30. Полёт в космос: скорость, направление и поломки',
        en: 'Practice 30. Flight to space: speed, direction and broken code'
      },
      part: '15-p2.part.jsx',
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
