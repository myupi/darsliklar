// Практика 16 «Футбольный клуб Коди» двумя частями (tools/cssp/build-parts.mjs, 28.11.2026; по образцу пилота — 01.mjs).
// Сквозные номера практик — как у частей урока: у урока 16 — 31 и 32.
// Деление — по частям урока 16 «Адаптивность» (tools/qism/conf-css/16.mjs, уроки 31 и 32):
//   часть 1 «px и % на телефоне, @media» (практика 31) → хук (CSS для телефона стёрся; четыре страницы) + прежние т1 (баннер
//     700px → 100%) и т2 (вписать flex-direction: column в пустое правило внутри media) + новые т3 (починить условие:
//     max-width: 300px не подходит окну 360px, число выбирает ученик в границах 360…799) и т4 (два правила с нуля: баннер 100%
//     и media с column для карточек билетов) + вывод E1. Про display: none, порядок правил и поломки условия — часть 2.
//   часть 2 «Скрытие на телефоне и порядок правил» (практика 32) → новый хук (спонсор: реклама на компьютере остаётся,
//     на телефоне прячется) + прежнее т3 (правило media целиком: спрятать рекламу — теперь т1), новое т2 (media стоит выше
//     обычного правила и проигрывает — переставить), прежнее т4 (две поломки в магазине — теперь т3), прежнее т5 (свой клуб —
//     теперь т4) + прежний вывод Fin с новым текстом.
// Все задания идут в окне телефона 360px (vw: 360; @media браузер проверяет по ширине рамки); хук — тоже 360px.
// Целая практика: lessons/css/16p-adaptivnost.jsx (tools/cssp/p16.jsx) — не меняется.
export default {
  slug: 'adaptivnost',
  parts: [
    {
      title: {
        uz: "31-amaliyot. Kodining futbol klubi: foiz va media qoidasi",
        ru: 'Практика 31. Футбольный клуб Коди: проценты и media',
        en: 'Practice 31. Kodi’s football club: percent and media'
      },
      part: '16-p1.part.jsx',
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
        uz: "32-amaliyot. Kodining futbol klubi: telefonda yashirish va qoidalar tartibi",
        ru: 'Практика 32. Футбольный клуб Коди: скрытие на телефоне и порядок правил',
        en: 'Practice 32. Kodi’s football club: hiding on a phone and rule order'
      },
      part: '16-p2.part.jsx',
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
