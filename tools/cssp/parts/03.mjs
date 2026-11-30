// Практика 3 «Космос Коди» двумя частями (tools/cssp/build-parts.mjs, 28.11.2026).
// Деление — по частям урока 3 «Цвета» (tools/qism/conf-css/03.mjs):
//   часть 1 «Цвет текста: названия и hex» → хук + прежние т1 (тёмное название), т2 (hex-код в пустое правило)
//     + новые т3 (правило целиком с названием light…) и т4 (два правила с двумя hex-кодами) + вывод E1;
//   часть 2 «rgb, hsl и своя палитра» → новый хук (опыт «какой способ записи переживёт обновление») + новое т1 (включить
//     синий луч в rgb), прежнее т3 (жёлтый фон через rgb — теперь т2), прежнее т4 (починить два кода — теперь т3),
//     прежнее т5 (своя планета — теперь т4) + новый вывод Fin.
// Целая практика: lessons/css/03p-cveta.jsx (tools/cssp/p03.jsx) — не меняется.
export default {
  slug: 'cveta',
  parts: [
    {
      title: {
        uz: "5-amaliyot. Kodining koinoti: rang nomlari va hex kodlar",
        ru: 'Практика 5. Космос Коди: названия и hex-коды',
        en: 'Practice 5. Kodi’s space: names and hex codes'
      },
      part: '03-p1.part.jsx',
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
        uz: "6-amaliyot. Kodining koinoti: rgb va o'z sayyorangiz",
        ru: 'Практика 6. Космос Коди: rgb и своя планета',
        en: 'Practice 6. Kodi’s space: rgb and your own planet'
      },
      part: '03-p2.part.jsx',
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
