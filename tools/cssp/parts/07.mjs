// Практика 7 «Ремонт кинотеатра» двумя частями (tools/cssp/build-parts.mjs, 28.11.2026; по образцу пилота — 01.mjs).
// Деление — по частям урока 7 «Box Model» (tools/qism/conf-css/07.mjs):
//   часть 1 «Ichki bo'shliq va chegara: padding, border» (практика 13) → хук «открытие кинотеатра» (в хуке убрана строка margin:
//     внешнего отступа здесь ещё нет) + прежнее т1 (padding 2px → 12px) + НОВОЕ т2 (border в пустом правиле: 4px solid purple)
//     + прежнее т3 (рамка из чёрточек, правило целиком) + НОВОЕ т4 (два правила: .card с dotted и p с padding) + вывод E1;
//   часть 2 «Tashqi bo'shliq va quti kengligi: margin, box-sizing» (практика 14) → хук «утро после открытия» + НОВОЕ т1
//     (margin 4px → 24px) + прежнее т2 (билет шириной с линейку, box-sizing) + прежнее т4 (две поломки — теперь т3)
//     + прежнее т5 (своя афиша — теперь т4) + вывод Fin с новым текстом.
// Целая практика: lessons/css/07p-box-model.jsx (tools/cssp/p07.jsx) — не меняется.
export default {
  slug: 'box-model',
  parts: [
    {
      title: {
        uz: "13-amaliyot. Kinoteatrni ta'mirlash: ichki bo'shliq va chegara",
        ru: 'Практика 13. Ремонт кинотеатра: padding и рамка',
        en: 'Practice 13. Cinema repair: padding and borders'
      },
      part: '07-p1.part.jsx',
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
        uz: "14-amaliyot. Kinoteatrni ta'mirlash: tashqi bo'shliq va quti kengligi",
        ru: 'Практика 14. Ремонт кинотеатра: margin и ширина коробки',
        en: 'Practice 14. Cinema repair: margin and box width'
      },
      part: '07-p2.part.jsx',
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
