// Практика 5 «Карточки роботов» двумя частями (tools/bsp/build-parts.mjs, 29.11.2026). Сквозные номера практик — 9 и 10.
// Деление — по частям урока 5 (tools/qism/conf-bootstrap/05.mjs):
//   часть 1 «Карточка: card и card-body» → прежний хук + новое т1 (card — рамка), прежние т2 (card-body) и т3 (карточка
//     с сайта; доп. задача новая — фото robot2.jpg), новое т4 (поломки: card-img-top, card-text вместо card-body) + вывод E1;
//   часть 2 «Цвет карточки и ряд карточек» → новый хук (цветные карточки в ряд теряют theme и d-flex) + прежнее т1
//     (theme-success), новое т2 (card-subtle с сайта, Theme variants; доп. — ряд d-flex gap-5), прежнее т4 (card-success и
//     файл без окончания — теперь т3), прежнее т5 (своя галерея; добавлено условие «цветная карточка» — теперь т4) + Fin.
// Целая практика: lessons/bootstrap/05p-kartochki.jsx (tools/bsp/p05.jsx) — не меняется.
export default {
  slug: 'kartochki',
  parts: [
    {
      title: {
        uz: '9-amaliyot. Robotlar kartochkalari: card va card-body',
        ru: 'Практика 9. Карточки роботов: card и card-body',
        en: 'Practice 9. Robot cards: card and card-body'
      },
      part: '05-p1.part.jsx',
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
        uz: '10-amaliyot. Robotlar kartochkalari: rang va qator',
        ru: 'Практика 10. Карточки роботов: цвет и ряд',
        en: 'Practice 10. Robot cards: color and a row'
      },
      part: '05-p2.part.jsx',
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
