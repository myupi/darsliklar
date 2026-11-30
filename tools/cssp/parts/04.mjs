// Практика 4 «Выходной Коди» двумя частями (tools/cssp/build-parts.mjs, 28.11.2026; по образцу пилота — практики 1).
// Деление — по частям урока 4 (tools/qism/conf-css/04.mjs):
//   часть 1 «Цвет и картинка на фоне» → хук + прежнее т1 (фон заголовка белый → жёлтый), новое т2 (фон абзацев: свойство и
//     значение в пустое правило), прежнее т3 (звёзды yulduz.png на фон body), новое т4 (два правила: небо osmon.jpg на фон
//     страницы и белая полоса под заголовком — своя страница части 1) + вывод E1;
//   часть 2 «Повтор, размер и поломки фона» → новый хук (второе «обновление», совет друга) + новое т1 (repeat → no-repeat),
//     прежнее т2 (небо накрывает весь фон — cover), прежнее т4 (две поломки — теперь т3), прежнее т5 (своя страница — теперь т4)
//     + прежний вывод Fin с новым текстом.
// В части 1 нет no-repeat, cover и запасного цвета (это часть 2 урока); в части 2 — нет ничего за пределами урока 4.
// Целая практика: lessons/css/04p-fon.jsx (tools/cssp/p04.jsx) — не меняется.
export default {
  slug: 'fon',
  parts: [
    {
      title: {
        uz: "7-amaliyot. Kodining dam olish kuni: rang va rasm",
        ru: 'Практика 7. Выходной Коди: цвет и картинка',
        en: 'Practice 7. Kodi’s day off: color and picture'
      },
      part: '04-p1.part.jsx',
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
        uz: "8-amaliyot. Kodining dam olish kuni: takrorlanish, o'lcham va fon xatolari",
        ru: 'Практика 8. Выходной Коди: повтор, размер и поломки фона',
        en: 'Practice 8. Kodi’s day off: repeat, size and broken backgrounds'
      },
      part: '04-p2.part.jsx',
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
