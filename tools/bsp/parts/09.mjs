// Практика 9 «Выставка роботов» двумя частями (tools/bsp/build-parts.mjs, 29.11.2026).
// Деление — по частям урока 9 (tools/qism/conf-bootstrap/09.mjs):
//   часть 1 «Карусель: слайды и кнопки» (сквозная практика 17) → хук без точек + прежние т1 (data-bs-slide prev → next),
//     т2 (carousel-inner), т3 (карусель с сайта, свои файлы) + НОВОЕ т4 (кнопки Bottom controls с сайта: data-bs-target
//     ведёт к чужой карусели → свой #korgazma) + вывод E1;
//   часть 2 «Точки, автопрокрутка и плавная смена» (сквозная 18) → новый хук (точки, автопрокрутка и fade пропали) +
//     НОВОЕ т1 (data-bs-slide-to первой точки 1 → 0), НОВОЕ т2 (carousel-fade с карточки сайта), прежнее т4 (data-bs-ride
//     и data-bs-target без «#» — теперь т3), прежнее т5 (свой альбом, + условие data-bs-autoplay — теперь т4) + прежний Fin.
// Целая практика: lessons/bootstrap/09p-karusel.jsx (tools/bsp/p09.jsx) — не меняется.
export default {
  slug: 'karusel',
  parts: [
    {
      title: {
        uz: "17-amaliyot. Robotlar ko'rgazmasi: slaydlar va tugmalar",
        ru: 'Практика 17. Выставка роботов: слайды и кнопки',
        en: 'Practice 17. The robot show: slides and buttons'
      },
      part: '09-p1.part.jsx',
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
        uz: "18-amaliyot. Robotlar ko'rgazmasi: nuqtalar, avtomat va silliq o'tish",
        ru: 'Практика 18. Выставка роботов: точки, автопрокрутка и плавная смена',
        en: 'Practice 18. The robot show: dots, autoplay and fade'
      },
      part: '09-p2.part.jsx',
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
