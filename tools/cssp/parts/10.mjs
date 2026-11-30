// Практика 10 «Планеты в ряд» двумя частями (tools/cssp/build-parts.mjs, 28.11.2026).
// Деление — по частям урока 10 «Flexbox: расположение элементов» (tools/qism/conf-css/10.mjs, уроки 19 и 20):
//   часть 1 «Включаем flex: направление» → хук (эфир со стартом ракеты, CSS стёрся) + прежние т1 (block → flex), т2
//     (flex-direction row-reverse в готовом правиле), т3 (меню: flex пишут родителю nav) + новое т4 (ракета: правило из
//     двух свойств, display flex и column-reverse) + вывод E1;
//   часть 2 «Главная и поперечная оси» → новый хук (Коди проверяет догадку: что сделают карточки, если дать высоту
//     полке) + новое т1 (height у полки — карточки вытягиваются по поперечной оси), новое т2 (в черновике есть направление
//     без display flex), прежнее т4 (flexbox и colum — теперь т3), прежнее т5 (своя вселенная — теперь т4) + новый вывод Fin.
// Целая практика: lessons/css/10p-flexbox-osi.jsx (tools/cssp/p10.jsx) — не меняется.
export default {
  slug: 'flexbox-osi',
  parts: [
    {
      title: {
        uz: "19-amaliyot. Sayyoralar qatorda: flex va yo'nalish",
        ru: 'Практика 19. Планеты в ряд: flex и направление',
        en: 'Practice 19. Planets in a row: flex and direction'
      },
      part: '10-p1.part.jsx',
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
        uz: "20-amaliyot. Sayyoralar qatorda: o'qlar va o'z koinotingiz",
        ru: 'Практика 20. Планеты в ряд: оси и своя вселенная',
        en: 'Practice 20. Planets in a row: axes and your own universe'
      },
      part: '10-p2.part.jsx',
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
