// Практика 2 «Кинотеатр Коди» двумя частями (tools/cssp/build-parts.mjs, 28.11.2026; к уроку 2 «Как выбрать элемент
// для стилизации», части урока — tools/qism/conf-css/02.mjs). Сквозные номера практик — как у частей урока: 3 и 4.
// Деление — по частям урока 2 (класс и id: как выбрать нужное | класс или id: поломки и своя страница):
//   часть 1 «Выбираем по class и id» → хук + прежние т1 (p → .yangi), т2 (вписать цвет в правило по #hit),
//     т3 (правило целиком по .kech) + новое т4 (три селектора на одной странице: тег — готовое правило, id и class —
//     два своих правила) + вывод E1;
//   часть 2 «class или id и своя страница» → новый хук (вопрос Коди: зал — class или id?) + новые т1 (знак у
//     селектора: у заголовка id, правило с точкой), т2 (правило по id целиком) + прежние т4 (две поломки — теперь т3)
//     и т5 (своя страница — теперь т4) + прежний вывод Fin (с новым текстом).
// Целая практика: lessons/css/02p-selektory.jsx (tools/cssp/p02.jsx) — не меняется.
export default {
  slug: 'selektory',
  parts: [
    {
      title: {
        uz: "3-amaliyot. Kodining kinoteatri: class va id bilan tanlash",
        ru: 'Практика 3. Кинотеатр Коди: выбираем по class и id',
        en: 'Practice 3. Kodi’s cinema: picking by class and id'
      },
      part: '02-p1.part.jsx',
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
        uz: "4-amaliyot. Kodining kinoteatri: class yoki id va o'z sahifangiz",
        ru: 'Практика 4. Кинотеатр Коди: class или id и своя страница',
        en: 'Practice 4. Kodi’s cinema: class or id and your own page'
      },
      part: '02-p2.part.jsx',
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
