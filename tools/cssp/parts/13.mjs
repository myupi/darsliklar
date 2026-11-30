// Практика 13 «Музыкальный сайт Коди» двумя частями (tools/cssp/build-parts.mjs, 28.11.2026; по образцу пилота — 01.mjs).
// Сквозные номера практик — как у частей урока: у урока 13 — 25 и 26.
// Деление — по частям урока 13 «Hover и transform» (tools/qism/conf-css/13.mjs):
//   часть 1 «:hover и transform» (практика 25) → хук (плеер: кнопка оранжевая под мышкой, CSS стёрт, остался старый черновик)
//     + прежнее т1 (серый → оранжевый в hover-правиле) + новые т2 (вписать color: white в пустое hover-правило — буквы на тёмной
//     кнопке), т3 (правило целиком без hover: стикеры наклонены на 20 градусов) и т4 (два правила одного элемента: всегда
//     крупнее в 1.2 раза и золотой фон под мышкой) + вывод E1. Вместе hover и transform и cursor в этой части нет.
//   часть 2 «Hover и transform вместе, cursor» (практика 26) → новый хук (гость принял обложки за картинки; хватит ли одного
//     знака «на меня можно нажать») + прежние Т2–Т5 целой практики (теперь т1–т4: scale в hover-правиле, rotate правилом
//     целиком, две поломки — пробел и запятая, своя кнопка с цветом, transform и cursor) + вывод Fin с новым текстом.
// Целая практика: lessons/css/13p-hover-transform.jsx (tools/cssp/p13.jsx) — не меняется.
export default {
  slug: 'hover-transform',
  parts: [
    {
      title: {
        uz: "25-amaliyot. Kodining musiqa sayti: sichqoncha ustida rang va transform",
        ru: 'Практика 25. Музыкальный сайт Коди: цвет под мышкой и transform',
        en: 'Practice 25. Kodi’s music site: hover color and transform'
      },
      part: '13-p1.part.jsx',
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
        uz: "26-amaliyot. Kodining musiqa sayti: hover bilan transform birga, cursor",
        ru: 'Практика 26. Музыкальный сайт Коди: hover вместе с transform и cursor',
        en: 'Practice 26. Kodi’s music site: hover with transform, and cursor'
      },
      part: '13-p2.part.jsx',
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
