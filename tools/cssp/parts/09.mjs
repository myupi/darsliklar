// Практика 9 «Кнопки кинотеатра» двумя частями (tools/cssp/build-parts.mjs, 28.11.2026).
// Деление — по частям урока 9 (tools/qism/conf-css/09.mjs):
//   часть 1 «div и span: block, inline и none» → новый хук (вопрос «почему меню стоит столбиком») + прежнее т1 (спрятать
//     рекламу), новое т2 (места зала div в один ряд), прежнее т3 (блюда span на свои строки), новое т4 (два зеркальных
//     правила на странице сеансов) + вывод E1;
//   часть 2 «inline-block и поломки display» → новый хук (кассир пишет, что сайт сломан, а у Коди старая копия) + новое т1
//     (inline → inline-block в правиле кнопок), прежнее т2 (метки жанров span — теперь т2), прежнее т4 (две поломки —
//     теперь т3), прежнее т5 (своя страница — теперь т4) + новый вывод Fin.
// Целая практика: lessons/css/09p-display.jsx (tools/cssp/p09.jsx) — не меняется.
export default {
  slug: 'display',
  parts: [
    {
      title: {
        uz: "17-amaliyot. Kinoteatr tugmalari: block, inline va none",
        ru: 'Практика 17. Кнопки кинотеатра: block, inline и none',
        en: 'Practice 17. Cinema buttons: block, inline and none'
      },
      part: '09-p1.part.jsx',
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
        uz: "18-amaliyot. Kinoteatr tugmalari: inline-block va buzilgan display",
        ru: 'Практика 18. Кнопки кинотеатра: inline-block и поломки display',
        en: 'Practice 18. Cinema buttons: inline-block and broken display'
      },
      part: '09-p2.part.jsx',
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
