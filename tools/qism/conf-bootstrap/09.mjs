// Урок 9 Bootstrap «Карусель» двумя частями (tools/qism/build.mjs 09 bootstrap): сквозные уроки 17 и 18.
// Часть 1 «Слайды и кнопки» — s1, s2, x1, g1, t1, s6, t2 (carousel → carousel-inner → carousel-item, active, карусель с сайта,
// кнопки data-bs-slide / data-bs-target и строка script) + вывод E1: разгадка загадки («для карусели нужен свой JavaScript»:
// хватает материала части 1 — классы, data-bs и одна строка script) и интрига «нет точек и сама не листается».
// Часть 2 «Точки, автопрокрутка и плавная смена» — крючок H2 (карусель из части 1 и чего ей не хватает) + s8…s18.
// riddleInE1: первая реплика итога части 2 (разгадка) убрана — она в E1. Номера старых уроков в текстах — через textFixes.
const commonEdits = [
  ["  const store = useStore();\n  const ms = store.get('myMs') || '3000', fade = !!store.get('myFade');\n", ''],
  ["  const o = carO({ car: fade ? 'carousel carousel-fade' : 'carousel slide', auto: 'true', ints: [ms, ms, ms], btns: BTNS, dots: '#' + CAR_ID });", '  const o = S1_ON;'],
  // Точек в карусели ещё нет: подпись «Кнопки», а не «Кнопки и точки».
  ["<i aria-hidden=\"true\" />{pick(c.roles[k])}", "<i aria-hidden=\"true\" />{k === 'btn' ? pick(L3('Tugmalar', 'Кнопки', 'Buttons')) : pick(c.roles[k])}"]
];

const textFixes = [
  // «Строка script с первого урока»: после деления номер урока не называем.
  ["Tugma ishlaydi, chunki pastda birinchi darsdagi script qatori bor.", "Tugma ishlaydi, chunki pastda Bootstrapni ulaganimizdagi script qatori bor."],
  ['Кнопка работает, потому что внизу есть строка script с первого урока.', 'Кнопка работает, потому что внизу есть строка script, которую мы добавили при подключении Bootstrap.'],
  ['The button works because the script line from lesson one is at the bottom.', 'The button works because the script line we added when connecting Bootstrap is at the bottom.'],
  ["Pastga birinchi darsdagi script qatorini qo'ydim.", "Pastga Bootstrapni ulaganimizdagi script qatorini qo'ydim."],
  ['Добавил внизу строку script с первого урока.', 'Добавил внизу строку script, как при подключении Bootstrap.'],
  ['I added the script line from lesson one at the bottom.', 'I added the script line from connecting Bootstrap at the bottom.'],
  // Итог части 2: не «девятый урок», а что готово; дальше — меню и окно (теперь два урока).
  ["Siz to'qqizinchi darsni tugatdingiz. Keyingi darsda menyu va oynalar yasaymiz, Bootstrapda ular Menu va Dialog deyiladi.", "Karusel tayyor, uni o'zingiz yasadingiz. Keyingi darslarda Menu va Dialog yasaymiz."],
  ['Ты прошёл девятый урок. На следующем уроке сделаем меню и окна, в Bootstrap они называются Menu и Dialog.', 'Карусель готова, ты собрал её сам. На следующих уроках сделаем Menu и Dialog.'],
  ['You finished the ninth lesson. Next time we’ll make menus and windows, called Menu and Dialog in Bootstrap.', 'The carousel is ready, and you built it yourself. Next we’ll make Menu and Dialog.'],
  // Следующий урок после деления — «Menu: выпадающее меню» (сквозной 19).
  ["next: L3('Menu va Dialog', 'Menu и Dialog', 'Menu and Dialog'),", "next: L3('Menu: ochiladigan menyu', 'Menu: выпадающее меню', 'Menu: a dropdown menu'),"]
];

export default {
  course: 'bootstrap',
  dir: 'tools/bs8',
  src: 'bs8.src.jsx',
  screens: 'bs8-screens.jsx',
  lessonId: 'bootstrap-09-karusel',
  slug: 'karusel',
  riddleInE1: true,
  achievement: 'S18',
  textFixes,
  lessonTitleParts: [
    { uz: '17-dars. Karusel: slaydlar va tugmalar', ru: 'Урок 17. Карусель: слайды и кнопки', en: 'Lesson 17. Carousel: slides and buttons' },
    { uz: "18-dars. Nuqtalar, o'z-o'zidan almashish va silliq o'tish", ru: 'Урок 18. Точки, автопрокрутка и плавная смена', en: 'Lesson 18. Dots, autoplay and fade' }
  ],
  parts: [
    { screens: `{ id: 's1', code: 'HOOK', Comp: S1 },
  { id: 's2', code: 'SHOW', Comp: S2 }, { id: 'x1', code: 'EXPERIMENT', Comp: X1 }, { id: 'g1', code: 'SHOW', Comp: G1 },
  { id: 't1', code: 'LEVEL-1', Comp: T1 }, { id: 's6', code: 'SHOW', Comp: S6 }, { id: 't2', code: 'LEVEL-2', Comp: T2 },
  { id: 'e1', code: 'ACHIEVEMENT', Comp: E1 }` },
    { screens: `{ id: 'h2', code: 'HOOK', Comp: H2 },
  { id: 's8', code: 'SHOW', Comp: S8 }, { id: 'g2', code: 'SHOW', Comp: G2 }, { id: 't3', code: 'LEVEL-2', Comp: T3 },
  { id: 's11', code: 'SHOW', Comp: S11 }, { id: 'x2', code: 'EXPERIMENT', Comp: X2 }, { id: 't4', code: 'LEVEL-2', Comp: T4 },
  { id: 'q1', code: 'CHECK', Comp: Q1 }, { id: 't6', code: 'CHECK', Comp: T6 },
  { id: 'w1', code: 'LEVEL-3', Comp: W1 },
  { id: 's18', code: 'ACHIEVEMENT', Comp: S18 }` }
  ],
  // Часть 1: в s1 обещаны и кнопки, и автопрокрутка; в этой части — только слайды и кнопки.
  s1Done: {
    uz: [["Bugun karusel yasaymiz: rasmlar tugma bilan ham, o'zi ham almashadi.", "Bugun karuselning rasmlar qatori va tugmalarini yasaymiz. Nuqtalarni va rasmlar o'zi almashishini keyingi darsda ko'ramiz."]],
    ru: [['Сегодня делаем карусель: фото листаются и кнопками, и сами.', 'Сегодня делаем карусель: ряд фото и кнопки. Точки и самолистание — в следующем уроке.']],
    en: [['Today we make a carousel: photos change with buttons and by themselves.', 'Today we build a carousel: a row of photos and buttons. Dots and autoplay come in the next lesson.']]
  },
  e1: {
    eyebrow: { uz: 'Xulosa', ru: 'Итог', en: 'Summary' },
    ask: { uz: 'Karuselga qarang', ru: 'Посмотри на карусель', en: 'Look at the carousel' },
    next: { uz: "Keyingi dars: nuqtalar va o'zi almashadigan rasmlar", ru: 'Следующий урок: точки и самолистание', en: 'Next lesson: dots and autoplay' },
    roles: true,
    say: [
      { k: 'riddle', text: { uz: "Topishmoqqa qaytamiz. Men karusel uchun uzun JavaScript kerak deb o'ylagandim. Adashibman! Biz faqat class va data-bs atributlarini yozdik, qolganini Bootstrap skripti o'zi qiladi.", ru: "Вернёмся к загадке. Я думал, для карусели нужен длинный JavaScript. Ошибся! Мы написали только class и атрибуты data-bs, остальное делает скрипт Bootstrap.", en: "Back to the riddle. I thought a carousel needed lots of JavaScript. I was wrong! We only wrote classes and data-bs attributes; the Bootstrap script does the rest." } },
      { k: 'item', text: { uz: "carousel ichida carousel-inner, unda har bir rasmga carousel-item turadi. active karusel qaysi rasmdan boshlanishini ko'rsatadi.", ru: "Внутри carousel — carousel-inner, в нём у каждого фото carousel-item. active показывает, с какого фото начать.", en: "carousel holds carousel-inner, where each photo has a carousel-item. active shows which photo comes first." } },
      { k: 'btn', text: { uz: "Tugmalarga data-bs-slide va data-bs-target kerak, kod oxirida esa script qatori turadi.", ru: "Кнопкам нужны data-bs-slide и data-bs-target, а в конце кода — строка script.", en: "Buttons need data-bs-slide and data-bs-target, and the script line sits at the end of the code." } },
      { k: null, text: { uz: "Lekin rasmlar o'zi almashmayapti. Bunga qanaqa so'z kerak? Keyingi darsda bilamiz!", ru: "Но фото сами не меняются. Какое слово для этого нужно? Узнаем на следующем уроке!", en: "But the photos don’t change by themselves. What word do we need? We’ll find out next lesson!" } }
    ]
  },
  h2: {
    eyebrow: { uz: 'Savol', ru: 'Вопрос', en: 'Question' },
    ask: { uz: 'Karuselga nima yetishmayapti?', ru: 'Чего не хватает карусели?', en: 'What does the carousel need?' },
    roles: true,
    say: [
      { k: null, text: { uz: "Mana bizning karusel: tugma bossangiz, rasm almashadi. Lekin qaysi rasmdaligimiz ko'rinmaydi, rasmlar o'zi almashmaydi ham. Karuselga yana nima kerak, sizningcha?", ru: "Вот наша карусель: нажмёшь кнопку — фото меняется. Но не видно, на каком мы фото, и сами они не меняются. Что ещё нужно карусели, как думаешь?", en: "Here’s our carousel: tap a button and the photo changes. But we can’t see which photo we’re on, and they don’t change by themselves. What else does it need?" } },
      { k: null, text: { uz: "Ha, aynan shular! Nuqtalar qaysi rasmdaligimizni ko'rsatadi, o'zi almashish uchun ham so'z bor. Qani, topamiz!", ru: "Да, именно это! Точки покажут, на каком мы фото, а для смены по кругу тоже есть слово. Давай найдём!", en: "Exactly! Dots show which photo we’re on, and there’s a word for auto-changing too. Let’s find them!" } }
    ]
  },
  e1Edits: commonEdits.concat([
    ["{['item', 'btn', 'auto', 'site'].map((k) => (", "{['item', 'btn', 'site'].map((k) => ("]
  ]),
  h2Edits: commonEdits.concat([
    ["{['item', 'btn', 'auto', 'site'].map((k) => (", "{['item', 'btn'].map((k) => ("]
  ])
};
