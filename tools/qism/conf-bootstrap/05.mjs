// Урок 5 курса Bootstrap «Карточки» двумя частями (tools/qism/build.mjs 05 bootstrap): сквозные уроки 9 и 10.
// Часть 1 «Карточка: card и card-body» — s1, s2, x1, g1, s5, t1, t2 + вывод E1 (разгадка загадки: карточку держат
// card и card-body, а card-title и card-text — просто имена; страница — одна карточка, которую ученик уже собрал;
// вопрос-интрига «а как покрасить и поставить три в ряд»).
// Часть 2 «Цвет карточки и ряд карточек» — крючок H2 (карточка одна и обычная — а роботов три) + s8…s18.
// Разгадка в E1 (riddleInE1): она целиком на материале части 1 (опыт x1); из итога части 2 первая реплика уходит.
// Экраны части 2 от части 1 не зависят: store.get в W1 и S18 — с запасными значениями.
const PAGE = ["<SitePage pick={pick} body={rowH(pick, 'd-flex gap-5', cards)} vw={WIDE} title={pick(UI.mySite)} />",
  "<SitePage pick={pick} body={cardH(pick, Object.assign({}, FULL, { src: 'robot2.jpg', name: pick(C.site.name2), desc: pick(C.site.desc2), btn: 'theme-success' }))} title={pick(UI.mySite)} />"];
const CHIPS = ["{['parts', 'copy', 'color', 'row'].map((k) => (", "{['parts', 'copy'].map((k) => ("];
const commonEdits = [PAGE, CHIPS];

// Ссылки на старые номера уроков: после деления номера сквозные — говорим по теме, без номера.
const textFixes = [
  // s2 (часть 1): flex и gap — урок про flex
  ["xuddi o'tgan darsdagidek!", "xuddi flex darsidagidek!"],
  ['flex и gap, как на прошлом уроке!', 'flex и gap, как на уроке про flex!'],
  ['inside there’s flex and gap, just like last lesson!', 'inside there’s flex and gap, just like in the flex lesson!'],
  // s5 (часть 1): theme-success — урок про кнопки
  ["Bu ikkinchi darsdan tanish!", "Bu tugmalar darsidan tanish!"],
  ['Это знакомо со второго урока!', 'Это знакомо с урока про кнопки!'],
  ['You know this from lesson two!', 'You know this from the buttons lesson!'],
  // s11 (часть 2): d-flex и gap — урок про flex
  ["Bu so'zlarni o'tgan darsda o'rgangansiz!", "Bu so'zlarni flex darsida o'rgangansiz!"],
  ['расстояние даёт gap: прошлый урок!', 'расстояние даёт gap: слова с урока про flex!'],
  ['gap adds space: last lesson!', 'gap adds space: words from the flex lesson!'],
  ["Hammasi o'tgan darsdan tanish.", "Hammasi flex darsidan tanish."],
  ['Всё знакомо с прошлого урока.', 'Всё знакомо с урока про flex.'],
  ['All familiar from last lesson.', 'All familiar from the flex lesson.'],
  // t5 (часть 2)
  ["so'z o'tgan darsda edi.", "so'z flex darsida edi."],
  ['было на прошлом уроке.', 'было на уроке про flex.'],
  ['was in last lesson.', 'was in the flex lesson.'],
  ["O'tgan darsdagi bilim bu yerda ham ishladi.", "Flex darsidagi bilim bu yerda ham ishladi."],
  ['Знания с прошлого урока пригодились и здесь.', 'Знания с урока про flex пригодились и здесь.'],
  ['What you learned last lesson worked here too.', 'What you learned in the flex lesson worked here too.'],
  // s18 (часть 2): поздравление — без номера урока
  ["Siz beshinchi darsni tugatdingiz.", "Siz kartochkalar darsini tugatdingiz."],
  ['Ты прошёл пятый урок.', 'Ты прошёл урок про карточки.'],
  ['You finished the fifth lesson.', 'You finished the cards lesson.']
];

export default {
  textFixes,
  course: 'bootstrap',
  dir: 'tools/bs5',
  src: 'bs5.src.jsx',
  screens: 'bs5-screens.jsx',
  lessonId: 'bootstrap-05-kartochki',
  slug: 'kartochki',
  riddleInE1: true,
  achievement: 'S18',
  lessonTitleParts: [
    { uz: '9-dars. Kartochka: card va card-body', ru: 'Урок 9. Карточка: card и card-body', en: 'Lesson 9. The card: card and card-body' },
    { uz: '10-dars. Kartochka rangi va kartochkalar qatori', ru: 'Урок 10. Цвет карточки и ряд карточек', en: 'Lesson 10. Card color and a row of cards' }
  ],
  parts: [
    { screens: `{ id: 's1', code: 'HOOK', Comp: S1 },
  { id: 's2', code: 'SHOW', Comp: S2 }, { id: 'x1', code: 'EXPERIMENT', Comp: X1 }, { id: 'g1', code: 'SHOW', Comp: G1 }, { id: 's5', code: 'SHOW', Comp: S5 },
  { id: 't1', code: 'LEVEL-1', Comp: T1 }, { id: 't2', code: 'LEVEL-2', Comp: T2 },
  { id: 'e1', code: 'ACHIEVEMENT', Comp: E1 }` },
    { screens: `{ id: 'h2', code: 'HOOK', Comp: H2 },
  { id: 's8', code: 'SHOW', Comp: S8 }, { id: 'g2', code: 'SHOW', Comp: G2 }, { id: 't3', code: 'LEVEL-2', Comp: T3 },
  { id: 's11', code: 'SHOW', Comp: S11 }, { id: 't5', code: 'LEVEL-2', Comp: T5 }, { id: 't4', code: 'LEVEL-2', Comp: T4 },
  { id: 'q1', code: 'CHECK', Comp: Q1 }, { id: 't6', code: 'CHECK', Comp: T6 },
  { id: 'w1', code: 'LEVEL-3', Comp: W1 },
  { id: 's18', code: 'ACHIEVEMENT', Comp: S18 }` }
  ],
  // Часть 1: в крючке сказано про цвет и ряд, а в этой части их нет.
  s1Done: {
    uz: [["Bugun kartochkalar yasaymiz: saytdan olamiz, o'zimizga moslaymiz, bo'yaymiz va qatorga teramiz.", "Bugun kartochka yasaymiz: uni saytdan olamiz va o'zimizga moslaymiz."]],
    ru: [['Сегодня делаем карточки: берём с сайта, настраиваем, красим и ставим в ряд.', 'Сегодня делаем карточку: берём с сайта и настраиваем под себя.']],
    en: [['Today we make cards: take them from the site, adjust them, color them and line them up.', 'Today we make a card: take it from the site and adjust it.']]
  },
  e1: {
    eyebrow: { uz: 'Xulosa', ru: 'Итог', en: 'Summary' },
    ask: { uz: 'Tayyor kartochkaga qarang', ru: 'Посмотри на готовую карточку', en: 'Look at the finished card' },
    next: { uz: 'Keyingi dars: kartochka rangi va kartochkalar qatori', ru: 'Следующий урок: цвет карточки и ряд карточек', en: 'Next lesson: card color and a row of cards' },
    roles: true,
    say: [
      { k: 'riddle', text: {
        uz: "Endi topishmoqqa qaytamiz. Esingizdami, men har bir bo'lakka alohida class kerak, aks holda kartochka buziladi deb o'ylagandim? Afsuski, adashibman. Kartochkani ikkita class ushlab turadi: card va card-body. card-title va card-text esa oltinchi versiyada shunchaki nom bo'lib qolgan. Buni tajribada o'z ko'zimiz bilan ko'rdik.",
        ru: 'Вернёмся к загадке. Помнишь, я думал, что каждому кусочку нужен свой class, иначе карточка развалится? Увы, я ошибся. Карточку держат два class: card и card-body. А card-title и card-text в шестой версии — просто имена, мы видели это в опыте.',
        en: 'Back to our riddle. Remember, I thought every piece needed its own class or the card would fall apart? Sadly, I was wrong. Two classes hold a card together: card and card-body. And in version six card-title and card-text are just names, as we saw in the experiment.' } },
      { k: 'parts', text: {
        uz: "Kartochkada card ramka beradi, card-img-top rasmni tepaga qo'yadi, card-body esa ichkarida joy qoldiradi.",
        ru: 'Карточка: card — рамка, card-img-top — фото, card-body — место внутри.',
        en: 'A card: card is the frame, card-img-top the photo, card-body the inner space.' } },
      { k: 'copy', text: {
        uz: "Saytdan nusxalab, src, matn va tugma rangini o'zimizga moslaymiz.",
        ru: 'Копируем с сайта и подгоняем src, текст и цвет кнопки под себя.',
        en: 'We copy from the site and adapt src, the text and the button color.' } },
      { k: null, text: {
        uz: "Lekin hozircha kartochka bitta, ramkasi ham oddiy. Saytimizda uchta robot bor-ku! Sizningcha, kartochkani qanday bo'yash mumkin? Uchalasini yonma-yon qanday qo'yamiz? Keyingi darsda shuni ko'ramiz.",
        ru: 'Но пока карточка одна, и рамка у неё обычная. А на сайте три робота! Как думаешь, как покрасить карточку? И как поставить все три рядом? Узнаем в следующий раз.',
        en: 'But for now there’s just one card, with a plain frame. And the site has three robots! How do you think we can color a card? And how do we put all three side by side? We’ll see next time.' } }
    ]
  },
  h2: {
    eyebrow: { uz: 'Bitta kartochka', ru: 'Одна карточка', en: 'Just one card' },
    ask: { uz: 'Kartochka hali oddiy', ru: 'Карточка пока обычная', en: 'The card is still plain' },
    roles: true,
    say: [
      { k: null, text: {
        uz: "Mana, kartochkamiz tayyor! Rasmi, nomi va yashil tugmasi ham o'zimizniki. Lekin u yolg'iz-ku. Saytda uchta robot bor, hammasi bir xil oq ramkada tursa, zerikarli bo'ladi. Sizningcha, ularni qanday ajratib ko'rsatamiz?",
        ru: 'Вот наша карточка готова! И фото, и имя, и зелёная кнопка — свои. Но она одна. На сайте три робота, и если все стоят в одинаковых белых рамках, это скучно. Как думаешь, как их выделить?',
        en: 'Here’s our card, all done! The photo, the name and the green button are all ours. But there’s only one. The site has three robots, and if they all sit in the same white frames, it’s boring. How do you think we can make them stand out?' } },
      { k: null, text: {
        uz: "Yana bir savol: uchalasini bir qatorga qanday tizamiz? Balki o'rgangan so'zlarimiz yordam berar. Qani, ko'ramiz!",
        ru: 'И ещё вопрос: как поставить их все в один ряд? Может, слова, которые мы уже знаем, нам помогут. Давай посмотрим!',
        en: 'One more question: how do we put them all in one row? Maybe the words we already know will help. Let’s see!' } }
    ]
  },
  e1Edits: commonEdits,
  h2Edits: commonEdits
};
