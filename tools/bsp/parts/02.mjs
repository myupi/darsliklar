// Практика 2 «Ranglar qaytadi» двумя частями (tools/bsp/build-parts.mjs, 29.11.2026).
// Деление — по частям урока 2 (tools/qism/conf-bootstrap/02.mjs):
//   часть 1 «Кнопки: btn-solid, btn-outline и theme-*» → хук (кнопки из старого учебника — серые) + прежнее т1 (btn-solid →
//     btn-outline), НОВОЕ т2 (слово цвета второй кнопки theme-primary → theme-danger), прежнее т3 (кнопка с сайта),
//     НОВОЕ т4 (две кнопки с сайта: btn-solid и btn-outline одного цвета; доп.: btn btn-primary → btn-solid theme-primary) + вывод E1;
//   часть 2 «Цвет текста и фона: fg-* и bg-*» → новый хук (text-primary и пустой class абзаца) + прежнее т2 → т1 (bg-warning),
//     НОВОЕ т2 (fg-success в пустой class заголовка по Colors с сайта), прежнее т4 → т3 (text-danger и btn btn-success),
//     прежнее т5 → т4 (своя страница) + прежний вывод Fin.
// Целая практика: lessons/bootstrap/02p-cveta-i-knopki.jsx (tools/bsp/p02.jsx) — не меняется.
export default {
  slug: 'cveta-i-knopki',
  parts: [
    {
      title: {
        uz: "3-amaliyot. Ranglar qaytadi: tugmalar",
        ru: 'Практика 3. Цвета возвращаются: кнопки',
        en: 'Practice 3. The colors are back: buttons'
      },
      part: '02-p1.part.jsx',
      ownTab: -1,
      screens: `{ id: 's1', code: 'HOOK', Comp: S1 },
  { id: 't1', code: 'LEVEL-1', Comp: T1 },
  { id: 't2', code: 'LEVEL-2', Comp: T2 },
  { id: 't3', code: 'LEVEL-3', Comp: T3 },
  { id: 't4', code: 'CHECK-1', Comp: T4 },
  { id: 'e1', code: 'ACHIEVEMENT', Comp: E1 }`,
      reset: "s1: ['s1'], t1: ['t1'], t2: ['t2'], t3: ['t3'], t4: ['t4', 'myDoc']"
    },
    {
      title: {
        uz: "4-amaliyot. Ranglar qaytadi: matn va fon ranglari",
        ru: 'Практика 4. Цвета возвращаются: цвет текста и фона',
        en: 'Practice 4. The colors are back: text and background color'
      },
      part: '02-p2.part.jsx',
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
