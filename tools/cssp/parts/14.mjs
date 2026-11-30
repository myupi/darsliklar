// Практика 14 «Кинотеатр Коди» двумя частями (tools/cssp/build-parts.mjs, 28.11.2026).
// Деление — по частям урока 14 «Плавные эффекты» (tools/qism/conf-css/14.mjs, уроки 27 и 28):
//   часть 1 «transition: время и свойства» → хук (первое обновление, сохранилась запасная копия с правилами hover) +
//     прежние т1 (заменить время в готовом правиле: 3s → полсекунды) и т2 (вписать transition: all в пустое правило
//     карточки) + новые т3 (правило целиком: свойство по имени — background-color у мест в зале) и т4 (transition внутри
//     hover → в собственное правило плаката: разгадка части 1 урока) + вывод E1;
//   часть 2 «s и ms, linear и ease, поломки» → новый хук (Коди ищет подходящее время для кнопки игры) + новое т1
//     (миллисекунды: 1s → 200ms), прежнее т3 (теперь т2: ведёрко попкорна, transform 1s linear), прежнее т4 (теперь т3:
//     две поломки — «0,5s» и transfrom), прежнее т5 (теперь т4: своя кнопка) + новый вывод Fin.
// Целая практика: lessons/css/14p-transition.jsx (tools/cssp/p14.jsx) — не меняется.
export default {
  slug: 'transition',
  parts: [
    {
      title: {
        uz: "27-amaliyot. Kinoning silliq effektlari: vaqt va xususiyat",
        ru: 'Практика 27. Плавные эффекты кино: время и свойства',
        en: 'Practice 27. Smooth cinema effects: time and properties'
      },
      part: '14-p1.part.jsx',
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
        uz: "28-amaliyot. Kinoning silliq effektlari: tezlik va o'z tugmangiz",
        ru: 'Практика 28. Плавные эффекты кино: скорость и своя кнопка',
        en: 'Practice 28. Smooth cinema effects: speed and your own button'
      },
      part: '14-p2.part.jsx',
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
