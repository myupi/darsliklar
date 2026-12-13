// Урок 1 модуля Bootstrap «Введение в Bootstrap» двумя частями (tools/qism/build.mjs 01 bootstrap): сквозные уроки 1 и 2.
// Часть 1 «Что такое Bootstrap и как его подключить» — s1, s2, x1, g1, s9, sc, t1 + вывод E1 (разгадка: ничего не
// устанавливали, хватило одной строки link; страница с подключённым Bootstrap и e'lon, которое ученик видел в t1);
// часть 2 «Alert: своё объявление и поломки» — крючок H2 (Alert до сих пор брал Коди, ученик только смотрел) + t2, w1, t4, s16.
// Разгадка в E1 (riddleInE1): загадка «Bootstrap — программа, которую надо установить» целиком отвечается подключением
// ссылкой (g1, s9, t1 — часть 1); из S16 части 2 первая реплика (разгадка) убирается.
// Итог части 2 — «Следующий урок: Цвета и кнопки» (UI.next); итог E1 — следующая часть.
// Ссылки на «первый урок» заменены по смыслу (textFixes): после деления сквозные номера сдвинулись.

// Страница, которую ученик видел в части 1 (t1): сайт кружка с подключённым Bootstrap и объявлением theme-success; свой
// цвет и текст (w1, часть 2) в E1 и H2 не показываются. Чипы ролей — только пройденное (без «edit»).
const pageEdits = [
  ["  const store = useStore();\n  const theme = store.get('myTheme') || 'theme-success';\n  const text = store.get('myText2') || store.get('myText') || pick(C.site.mine);\n",
    "  const theme = 'theme-success';\n  const text = pick(C.site.mine);\n"],
  ["title={pick(UI.mySite)} />", "title={pick(C.site.title)} />"],
  ["{['lib', 'site', 'cdn', 'edit'].map((k) => (", "{['lib', 'site', 'cdn'].map((k) => ("]
];

const textFixes = [
  // Итог части 2 — про то, что ученик сделал в этой части.
  ["Siz Bootstrapning birinchi darsini tugatdingiz.", "Siz e'lonni o'zingiz olib, o'zingizniki qildingiz."],
  ['Ты прошёл первый урок Bootstrap.', 'Ты сам взял объявление и сделал его своим.'],
  ['You finished the first Bootstrap lesson.', 'You took the notice yourself and made it yours.'],
  // Разгадка загадки ушла в вывод части 1: итог части 2 открывается своим словом.
  ["Qarang, mana sizning e'loningiz, o'zingiz tanlagan rangda turibdi!", "Qarang, sizning e'loningiz o'zingiz tanlagan rangda turibdi!"],
  ['Смотри, это твоё объявление в цвете, который ты выбрал сам!', 'Смотри, это твоё объявление в цвете, который ты выбрал сам!'],
  ['Look, this is your notice in the color you picked yourself!', 'Look, this is your notice in the color you picked yourself!']
];

export default {
  textFixes,
  course: 'bootstrap',
  dir: 'tools/bs1',
  src: 'bs1.src.jsx',
  screens: 'bs1-screens.jsx',
  lessonId: 'bootstrap-01-vvedenie',
  slug: 'vvedenie',
  riddleInE1: true,
  achievement: 'S16',
  lessonTitleParts: [
    { uz: "1-dars. Bootstrap nima va uni qanday ulaymiz", ru: 'Урок 1. Что такое Bootstrap и как его подключить', en: 'Lesson 1. What Bootstrap is and how to connect it' },
    { uz: "2-dars. Alert: o'z e'loningiz va buzilgan joylar", ru: 'Урок 2. Alert: своё объявление и поломки', en: 'Lesson 2. Alert: your own notice and what breaks' }
  ],
  parts: [
    { screens: `{ id: 's1', code: 'HOOK', Comp: S1 },
  { id: 's2', code: 'SHOW', Comp: S2 }, { id: 'x1', code: 'EXPERIMENT', Comp: X1 },
  { id: 'g1', code: 'SHOW', Comp: G1 }, { id: 's9', code: 'SHOW', Comp: S9 }, { id: 'sc', code: 'SHOW', Comp: SC },
  { id: 't1', code: 'LEVEL-1', Comp: T1 },
  { id: 'e1', code: 'ACHIEVEMENT', Comp: E1 }` },
    { screens: `{ id: 'h2', code: 'HOOK', Comp: H2 },
  { id: 't2', code: 'LEVEL-2', Comp: T2 }, { id: 'w1', code: 'LEVEL-3', Comp: W1 },
  { id: 't4', code: 'CHECK', Comp: T4 },
  { id: 's16', code: 'ACHIEVEMENT', Comp: S16 }` }
  ],
  // Часть 1 не обещает «настроишь под себя»: своё e'lon — в части 2. Загадка остаётся в S1.
  s1Done: {
    uz: [[", nusxalaysiz va o'zingizga moslaysiz", " va uni sahifangizga ulaysiz"]],
    ru: [[', скопируешь и настроишь под себя', ' и подключишь его к своей странице']],
    en: [[', copy it and make it your own', ' and connect it to your page']]
  },
  e1: {
    eyebrow: { uz: 'Xulosa', ru: 'Итог', en: 'Summary' },
    ask: { uz: 'Bootstrap ulandi', ru: 'Bootstrap подключён', en: 'Bootstrap is connected' },
    next: { uz: "Keyingi dars: Alert, o'z e'loningiz va buzilgan joylar", ru: 'Следующий урок: Alert, своё объявление и поломки', en: 'Next lesson: Alert, your own notice and what breaks' },
    roles: true,
    say: [
      { k: 'riddle', text: { uz: "Topishmoqqa qaytamiz. Men Bootstrapni o'rnatiladigan katta dastur deb o'ylagandim. Adashibman! Hech narsa o'rnatilmadi: bitta link qatori faylni internetdan o'zi oldi.", ru: "Вернёмся к загадке. Я думал, Bootstrap — большая программа, которую надо устанавливать. Ошибся! Ничего не установили: одна строка link сама взяла файл из интернета.", en: "Back to the riddle. I thought Bootstrap was a big program you have to install. I was wrong! Nothing got installed: one link line fetched the file from the internet." } },
      { k: 'lib', text: { uz: "CSS qoidalari tayyor, biz faqat class nomini qo'yamiz.", ru: "Правила CSS готовы, мы только ставим имя class.", en: "The CSS rules are ready; we just add the class name." } },
      { k: 'site', text: { uz: "Sayt: Google, getbootstrap.com, Read the docs.", ru: "Сайт: Google, getbootstrap.com, Read the docs.", en: "The site: Google, getbootstrap.com, Read the docs." } },
      { k: 'cdn', text: { uz: "link head ichida, script esa body oxirida turadi.", ru: "link — в head, а script — в конце body.", en: "link sits in head, script at the end of body." } },
      { k: null, text: { uz: "E'lonni hozircha men olib berdim. Keyingi darsda uni o'zingiz olasiz. Uddalaysizmi?", ru: "Объявление пока взял я. На следующем уроке возьмёшь его сам. Справишься?", en: "I took the notice for now. Next lesson you’ll take it yourself. Can you?" } }
    ]
  },
  h2: {
    eyebrow: { uz: 'Navbat sizda', ru: 'Твой ход', en: 'Your turn' },
    ask: { uz: "E'lonni o'zingiz olasiz", ru: 'Объявление возьмёшь сам', en: 'You’ll take the notice yourself' },
    roles: true,
    say: [
      { k: null, text: { uz: "Yana salom! O'tgan safar Bootstrapni o'zingiz uladingiz. Faqat e'lonni saytdan men olib bergandim.", ru: "Снова привет! В прошлый раз ты сам подключил Bootstrap. Только объявление с сайта взял я.", en: "Hi again! Last time you connected Bootstrap yourself. But I was the one who took the notice from the site." } },
      { k: null, text: { uz: "Endi navbat sizga: Alert sahifasini o'zingiz topasiz, e'lonni nusxalab, o'zingizniki qilasiz. Oxirida esa buzilgan sahifani tuzatamiz. Boshladik!", ru: "Теперь твоя очередь: сам найдёшь страницу Alert, скопируешь объявление и сделаешь своим. А в конце починим сломанную страницу. Поехали!", en: "Now it’s your turn: you’ll find the Alert page yourself, copy the notice and make it yours. And at the end we’ll fix a broken page. Let’s go!" } }
    ]
  },
  e1Edits: pageEdits,
  h2Edits: pageEdits
};
