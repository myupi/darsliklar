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
  ["Siz to'qqizinchi darsni tugatdingiz. Keyingi darsda menyu va oynalar yasaymiz, Bootstrapda ular Menu va Dialog deyiladi.", "Karusel tayyor, uni boshdan oxirigacha o'zingiz yasadingiz. Keyingi darslarda menyu va oyna yasaymiz, Bootstrapda ular Menu va Dialog deyiladi."],
  ['Ты прошёл девятый урок. На следующем уроке сделаем меню и окна, в Bootstrap они называются Menu и Dialog.', 'Карусель готова, ты собрал её от начала до конца. В следующих уроках сделаем меню и окно, в Bootstrap они называются Menu и Dialog.'],
  ['You finished the ninth lesson. Next time we’ll make menus and windows, called Menu and Dialog in Bootstrap.', 'The carousel is ready, and you built it from start to finish. In the next lessons we’ll make a menu and a window, called Menu and Dialog in Bootstrap.'],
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
      { k: 'riddle', text: {
        uz: "Endi topishmoqqa qaytamiz. Esingizdami, karusel uchun uzun JavaScript yozish kerak deb o'ylagandim? Adashgan ekanman! Qarang: biz bitta ham JavaScript qatori yozmadik. Faqat class va data-bs atributlarini yozdik, pastda esa Bootstrapni ulaganimizdagi script qatori turibdi. Qolganini Bootstrap skripti o'zi qiladi!",
        ru: 'Вернёмся к загадке. Помнишь, я думал, что для карусели нужно писать длинный JavaScript? Я ошибся! Смотри: мы не написали ни одной строки JavaScript. Только class и атрибуты data-bs, а внизу стоит строка script, которую мы добавили при подключении Bootstrap. Остальное скрипт Bootstrap делает сам!',
        en: 'Back to the riddle. Remember, I thought a carousel needed a long JavaScript program? I was wrong! Look: we didn’t write a single line of JavaScript. Just class and data-bs attributes, and at the bottom the script line we added when we connected Bootstrap. Bootstrap’s script does the rest by itself!' } },
      { k: 'item', text: {
        uz: "Esingizda bo'lsin: carousel ichida carousel-inner turadi, uning ichida esa har bir rasm uchun carousel-item bor. active so'zi karusel qaysi rasmdan boshlanishini ko'rsatadi.",
        ru: 'Запомни: внутри carousel стоит carousel-inner, а в нём — по одному carousel-item на каждое фото. active — фото, с которого начинаем.',
        en: 'Remember: carousel-inner goes inside carousel, and each photo gets its own carousel-item. active marks the photo we start from.' } },
      { k: 'btn', text: {
        uz: "Tugmalarga data-bs-slide va data-bs-target atributlari kerak, kod oxirida esa script qatori turishi shart. Ularsiz tugma ishlamaydi.",
        ru: 'Кнопкам нужны data-bs-slide и data-bs-target, а в конце кода — строка script. Без них кнопка не работает.',
        en: 'Buttons need data-bs-slide and data-bs-target, and the code needs the script line at the end. Without them the button doesn’t work.' } },
      { k: null, text: {
        uz: "Lekin rasmlar hali o'zi almashmayapti, qaysi rasmda turganimiz ham ko'rinmayapti. Sizningcha, buning uchun Bootstrap yana qanaqa so'zlarni bilarkin? Keyingi darsda bilib olamiz!",
        ru: 'Но карусель пока сама не листается, и не видно, на каком мы фото. Как думаешь, какие ещё слова для этого знает Bootstrap? Узнаем в следующем уроке!',
        en: 'But the carousel doesn’t slide by itself yet, and you can’t see which photo you’re on. What other words do you think Bootstrap knows for that? We’ll find out next lesson!' } }
    ]
  },
  h2: {
    eyebrow: { uz: 'Savol', ru: 'Вопрос', en: 'Question' },
    ask: { uz: 'Karuselga nima yetishmayapti?', ru: 'Чего не хватает карусели?', en: 'What does the carousel need?' },
    roles: true,
    say: [
      { k: null, text: {
        uz: "Qarang, mana bizning karusel! Tugmalar bor, bossangiz rasm almashadi. Lekin menga ikkita narsa yoqmayapti: qaysi rasmda turganimiz ko'rinmaydi, rasmlar esa o'zi umuman almashmaydi. Sizningcha, karuselga yana nima kerak?",
        ru: 'Смотри, наша карусель! Кнопки есть, фото меняются. Но мне кое-что не нравится: не видно, на каком мы фото, а сама она вообще не листается. Как думаешь, чего ей не хватает?',
        en: 'Look at our carousel! The buttons work and the photos change. But something bugs me: you can’t tell which photo we’re on, and it never slides by itself. What do you think it needs?' } },
      { k: null, text: {
        uz: "Ha, aynan shular! Rasm ostida nuqtalar bo'lsa, qaysi rasmdaligimiz ko'rinib turadi, kerakli rasmga ham darrov o'tamiz. Rasmlar o'zi almashishi uchun ham Bootstrapda alohida so'z bor. Qani, topamiz!",
        ru: 'Да, именно этого! Если под фото будут точки, сразу видно, на каком мы фото, и можно перейти к нужному. Для самолистания у Bootstrap тоже есть своё слово. Давай найдём!',
        en: 'Yes, exactly that! With dots under the photo you can see which photo you’re on and jump to the one you want. For sliding by itself Bootstrap has a word too. Let’s find it!' } }
    ]
  },
  e1Edits: commonEdits.concat([
    ["{['item', 'btn', 'auto', 'site'].map((k) => (", "{['item', 'btn', 'site'].map((k) => ("]
  ]),
  h2Edits: commonEdits.concat([
    ["{['item', 'btn', 'auto', 'site'].map((k) => (", "{['item', 'btn'].map((k) => ("]
  ])
};
