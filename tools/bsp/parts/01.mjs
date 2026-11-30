// Практика 1 «E'lonlar qaytadi» двумя частями (tools/bsp/build-parts.mjs, 29.11.2026).
// Деление — по частям урока 1 (tools/qism/conf-bootstrap/01.mjs):
//   часть 1 «Что такое Bootstrap и как его подключить» → хук (пропала строка link) + НОВОЕ т1 (строка link с сайта — в head),
//     прежнее т1 → т2 (слово цвета theme-warning, как в показе урока), НОВОЕ т3 (строка script с сайта — в конец body:
//     крестик e'lon оживает), прежнее т4 (буква в адресе link и имя версии 5 alert-danger) + вывод E1;
//   часть 2 «Alert: своё объявление и поломки» → новый хук (Коди написал e'lonlar по памяти) + прежнее т2 → т1 (alert theme-success
//     в пустой class), НОВОЕ т2 (theme-red → theme-danger по словам Variants с сайта), прежнее т3 (пример Alert с сайта),
//     прежнее т5 → т4 (своя страница) + прежний вывод Fin.
// Целая практика: lessons/bootstrap/01p-vvedenie.jsx (tools/bsp/p01.jsx) — не меняется.
export default {
  slug: 'vvedenie',
  parts: [
    {
      title: {
        uz: "1-amaliyot. E'lonlar qaytadi: Bootstrapni ulaymiz",
        ru: 'Практика 1. Объявления возвращаются: подключаем Bootstrap',
        en: 'Practice 1. The notices are back: connecting Bootstrap'
      },
      part: '01-p1.part.jsx',
      ownTab: -1,
      screens: `{ id: 's1', code: 'HOOK', Comp: S1 },
  { id: 't1', code: 'LEVEL-1', Comp: T1 },
  { id: 't2', code: 'LEVEL-2', Comp: T2 },
  { id: 't3', code: 'LEVEL-3', Comp: T3 },
  { id: 't4', code: 'CHECK-1', Comp: T4 },
  { id: 'e1', code: 'ACHIEVEMENT', Comp: E1 }`,
      reset: "s1: ['s1'], t1: ['t1'], t2: ['t2'], t3: ['t3'], t4: ['t4', 'myDoc']",
      // Крестик e'lon (data-bs-dismiss="alert") закрывает e'lon — как скрипт Bootstrap, только при верной строке script (урок 1, s9).
      edits: [[
        "  if (!t || !t.closest) return false;\n  if (t.tagName === 'DIALOG' && t.open) {",
        "  if (!t || !t.closest) return false;\n  const dAl = t.closest('[data-bs-dismiss=\"alert\"]');\n  if (dAl) { const al = dAl.closest('.alert'); if (al) al.remove(); if (doc.__bpRefit) doc.__bpRefit(); return true; }\n  if (t.tagName === 'DIALOG' && t.open) {"
      ]]
    },
    {
      title: {
        uz: "2-amaliyot. E'lonlar qaytadi: o'z e'loningiz va buzilgan joylar",
        ru: 'Практика 2. Объявления возвращаются: своё объявление и поломки',
        en: 'Practice 2. The notices are back: your own notice and what breaks'
      },
      part: '01-p2.part.jsx',
      ownTab: 3,
      screens: `{ id: 's1', code: 'HOOK', Comp: S1 },
  { id: 't1', code: 'LEVEL-1', Comp: T1 },
  { id: 't2', code: 'LEVEL-2', Comp: T2 },
  { id: 't3', code: 'LEVEL-3', Comp: T3 },
  { id: 't4', code: 'LEVEL-4', Comp: T4 },
  { id: 'fin', code: 'ACHIEVEMENT', Comp: Fin }`,
      reset: "s1: ['s1'], t1: ['t1'], t2: ['t2'], t3: ['t3'], t4: ['t4', 'myDoc', 'myName']"
    }
  ]
};
