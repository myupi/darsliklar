// Практика 12 «Метки и ракеты» (космический сайт Коди) двумя частями (tools/cssp/build-parts.mjs, 28.11.2026; по образцу
// пилота — tools/cssp/parts/01.mjs). Сквозные номера практик — как у частей урока: у урока 12 — 23 и 24.
// Деление — по частям урока 12 «Позиционирование» (tools/qism/conf-css/12.mjs, уроки 23 и 24):
//   часть 1 «relative и absolute» (практика 23) → хук (карточка путешествия с меткой в углу, четыре страницы) + прежние т1
//     (static → relative: карточка — якорь для метки) и т2 (ракета: bottom поднимает на 40px) + новое т3 («Do'kon»: метка
//     закрыла заголовок, поменять оба сдвига — top, left → bottom, right) и т4 («Yo'ldosh»: два правила с нуля — relative у
//     орбиты и absolute с top и left у спутника) + вывод E1. fixed и поломки с опечатками в этой части нет — их учит часть 2.
//   часть 2 «fixed, поломки и своя карточка» (практика 24) → новый хук (Коди стирает оформление сам и спрашивает, на скольких
//     из четырёх страниц что-то должно остаться в окне при прокрутке; ответ — на двух) + новое т1 (панель новостей absolute →
//     fixed, рамка на значении), прежнее т3 (кнопка «Наверх» — теперь т2), прежнее т4 (Луна без position и absolut у звезды —
//     теперь т3), прежнее т5 (своя карточка с меткой — теперь т4) + вывод Fin с новым текстом и возвратом к вопросу хука.
// Целая практика: lessons/css/12p-pozicionirovanie.jsx (tools/cssp/p12.jsx) — не меняется.
export default {
  slug: 'pozicionirovanie',
  parts: [
    {
      title: {
        uz: "23-amaliyot. Belgilar va raketalar: relative va absolute",
        ru: 'Практика 23. Метки и ракеты: relative и absolute',
        en: 'Practice 23. Badges and rockets: relative and absolute'
      },
      part: '12-p1.part.jsx',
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
        uz: "24-amaliyot. Belgilar va raketalar: fixed, nosozliklar va o'z kartochkangiz",
        ru: 'Практика 24. Метки и ракеты: fixed, поломки и своя карточка',
        en: 'Practice 24. Badges and rockets: fixed, bugs and your own card'
      },
      part: '12-p2.part.jsx',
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
