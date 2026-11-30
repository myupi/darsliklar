// Практика 3 «Galereya» модуля Bootstrap двумя частями (tools/bsp/build-parts.mjs, 29.11.2026).
// Деление — по частям урока 3 (tools/qism/conf-bootstrap/03.mjs):
//   часть 1 «Картинки: img-fluid и круглые углы» (сквозной номер 5) → прежний хук + прежние т1 (rounded → rounded-circle),
//     т2 (img-fluid в пустой class) + новые т3 (пример Images с сайта: src="..." → robot.jpg, rounded) и т4 (альбом: два
//     пустых class — img-fluid rounded и rounded-circle) + вывод E1;
//   часть 2 «Spinner и placeholder: сайт загружается» (сквозной номер 6) → новый хук (пропали спиннер и полоска) + новое т1
//     (рамка: spinner-border → spinner-grow), прежнее т3 (спиннер с сайта — теперь т2), прежнее т4 (img-responsive и
//     placeholder без col — теперь т3), прежнее т5 (своя страница — теперь т4) + прежний вывод Fin.
// Целая практика: lessons/bootstrap/03p-zagruzka-i-izobrazheniya.jsx (tools/bsp/p03.jsx) — не меняется.
export default {
  slug: 'zagruzka-i-izobrazheniya',
  parts: [
    {
      title: {
        uz: "5-amaliyot. Galereya: img-fluid va yumaloq burchaklar",
        ru: 'Практика 5. Галерея: img-fluid и круглые углы',
        en: 'Practice 5. The gallery: img-fluid and rounded corners'
      },
      part: '03-p1.part.jsx',
      ownTab: -1,
      screens: `{ id: 's1', code: 'HOOK', Comp: S1 },
  { id: 't1', code: 'LEVEL-1', Comp: T1 },
  { id: 't2', code: 'LEVEL-2', Comp: T2 },
  { id: 't3', code: 'LEVEL-3', Comp: T3 },
  { id: 't4', code: 'CHECK-1', Comp: T4 },
  { id: 'e1', code: 'ACHIEVEMENT', Comp: E1 }`,
      reset: "s1: ['s1'], t1: ['t1'], t2: ['t2'], t3: ['t3'], t4: ['t4', 'myDoc', 'myName']"
    },
    {
      title: {
        uz: "6-amaliyot. Galereya: spinner va placeholder",
        ru: 'Практика 6. Галерея: spinner и placeholder',
        en: 'Practice 6. The gallery: spinner and placeholder'
      },
      part: '03-p2.part.jsx',
      ownTab: 3,
      screens: `{ id: 's1', code: 'HOOK', Comp: S1 },
  { id: 't1', code: 'LEVEL-1', Comp: T1 },
  { id: 't2', code: 'LEVEL-2', Comp: T2 },
  { id: 't3', code: 'CHECK-1', Comp: T3 },
  { id: 't4', code: 'LEVEL-4', Comp: T4 },
  { id: 'fin', code: 'ACHIEVEMENT', Comp: Fin }`,
      reset: "s1: ['s1'], t1: ['t1'], t2: ['t2'], t3: ['t3'], t4: ['t4', 'myDoc', 'myName']"
    }
  ]
};
