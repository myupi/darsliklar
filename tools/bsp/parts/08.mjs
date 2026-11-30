// Практика 8 «Анкета записи» двумя частями (tools/bsp/build-parts.mjs, 29.11.2026).
// Деление — по частям урока 8 (tools/qism/conf-bootstrap/08.mjs), сквозные номера практик 15 и 16:
//   часть 1 «form-control и form-label» → хук (только поля и подписи) + прежние т1 (form-label у подписи), т2 (form-control у
//     textarea, доп. — у select) + новые т3 (поле почты с сайта Form control, своя подпись) и т4 (анкета для родителей:
//     шесть пустых class) + вывод E1;
//   часть 2 «Галочка, кружок и переключатель» → новый хук (поле цело, у галочки, переключателя и кнопки нет слов) + новое т1
//     (check у галочки, слова Checkbox · Radio с сайта) + прежние т3 (Switch с сайта — теперь т2), т4 (имена версии 5 — т3),
//     т5 (своя анкета — т4) + прежний вывод Fin.
// Целая практика: lessons/bootstrap/08p-formy.jsx (tools/bsp/p08.jsx) — не меняется.
export default {
  slug: 'formy',
  parts: [
    {
      title: {
        uz: "15-amaliyot. Ro'yxat formasi: maydonlar va yozuvlar",
        ru: 'Практика 15. Анкета записи: поля и подписи',
        en: 'Practice 15. The sign-up form: fields and labels'
      },
      part: '08-p1.part.jsx',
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
        uz: "16-amaliyot. Ro'yxat formasi: galochka, tanlov va yoqib-o'chirgich",
        ru: 'Практика 16. Анкета записи: галочка, кружок и переключатель',
        en: 'Practice 16. The sign-up form: checkbox, radio and switch'
      },
      part: '08-p2.part.jsx',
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
