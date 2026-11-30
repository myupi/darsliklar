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
  ["Siz Bootstrapning birinchi darsini tugatdingiz.", "Siz Bootstrapda e'lonni o'zingiz olib, o'zingizniki qildingiz. Sahifa nega ishlamay qolganini topishni ham o'rgandingiz."],
  ['Ты прошёл первый урок Bootstrap.', 'Ты сам взял объявление на Bootstrap, сделал его своим и научился находить поломки.'],
  ['You finished the first Bootstrap lesson.', 'You took a Bootstrap notice yourself, made it your own and learned to find what’s broken.'],
  // Разгадка загадки ушла в вывод части 1: итог части 2 открывается своим словом.
  ["Qarang, mana sizning e'loningiz, o'zingiz tanlagan rangda turibdi!", "Mana, dars ham tugab qoldi. Qarang, sizning e'loningiz o'zingiz tanlagan rangda turibdi!"],
  ['Смотри, это твоё объявление в цвете, который ты выбрал сам!', 'Вот и всё! Смотри, это твоё объявление в цвете, который ты выбрал сам!'],
  ['Look, this is your notice in the color you picked yourself!', 'And that’s a wrap! Look, this is your notice in the color you picked yourself!']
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
      { k: 'riddle', text: {
        uz: "Endi topishmoqqa qaytamiz. Esingizdami, men Bootstrapni o'rnatiladigan katta dastur deb o'ylagan edim? Afsuski, adashibman. Hech narsa o'rnatilmadi! Bitta link qatori yetarli bo'ldi: sahifa Bootstrap faylini internetdagi ombordan o'zi oldi.",
        ru: 'Вернёмся к загадке. Помнишь, я думал, что Bootstrap — это большая программа, которую надо установить? Увы, я ошибся. Ничего не устанавливали! Хватило одной строки link: страница сама взяла файл Bootstrap из хранилища в интернете.',
        en: 'Back to our riddle. Remember, I thought Bootstrap was a big program you have to install? Sadly, I was wrong. Nothing got installed! One link line was enough: the page took the Bootstrap file from a store on the internet by itself.' } },
      { k: 'lib', text: {
        uz: "Bootstrapdagi tayyor CSS qoidalarini boshqalar yozib qo'yishgan. Biz faqat ularning class nomlarini qo'yamiz.",
        ru: 'Bootstrap — готовый CSS, который написали другие. Мы только ставим имена его классов.',
        en: 'Bootstrap is ready-made CSS written by others. We just put in its class names.' } },
      { k: 'site', text: {
        uz: "Saytga Google orqali kiramiz: getbootstrap.com, keyin Read the docs. U yerda menyu, misol, kod va nusxa olish tugmasi bor.",
        ru: 'На сайт заходим через Google: getbootstrap.com, потом Read the docs. Там меню, пример, код и кнопка копирования.',
        en: 'We reach the site through Google: getbootstrap.com, then Read the docs. There you’ll find the menu, the example, the code and the copy button.' } },
      { k: 'cdn', text: {
        uz: "link head ichida, script esa yopuvchi body tegidan oldin turadi. Sahifangiz endi chinakam Bootstrap bilan ishlayapti.",
        ru: 'link — внутри head, а script — перед закрывающим тегом body. Теперь твоя страница по-настоящему работает с Bootstrap.',
        en: 'link goes inside head, and script before the closing body tag. Now your page really works with Bootstrap.' } },
      { k: null, text: {
        uz: "Lekin bu e'lonni saytdan men olib berdim, siz esa faqat qarab turdingiz. Endi uni o'zingiz topasiz, nusxalaysiz va o'zingizniki qilasiz. Sizningcha, uddalaymizmi?",
        ru: 'Но это объявление с сайта брал я, а ты только смотрел. Теперь ты сам найдёшь его, скопируешь и сделаешь своим. Как думаешь, получится?',
        en: 'But I took this notice from the site, and you only watched. Now you’ll find it yourself, copy it and make it your own. Do you think we can do it?' } }
    ]
  },
  h2: {
    eyebrow: { uz: 'Navbat sizda', ru: 'Твой ход', en: 'Your turn' },
    ask: { uz: "E'lonni o'zingiz olasiz", ru: 'Объявление возьмёшь сам', en: 'You’ll take the notice yourself' },
    roles: true,
    say: [
      { k: null, text: {
        uz: "Yana ko'rishganimizdan xursandman! O'tgan darsda Bootstrapni sahifaga o'zingiz uladingiz, sahifa esa darrov kiyindi. Faqat e'lonni saytdan hali men olib qo'ygan edim.",
        ru: 'Рад снова тебя видеть! На прошлом уроке ты сам подключил Bootstrap к странице, и она сразу оделась. Только объявление с сайта пока брал я.',
        en: 'Great to see you again! Last lesson you connected Bootstrap to the page yourself, and it got dressed right away. Only the notice from the site was still taken by me.' } },
      { k: null, text: {
        uz: "Endi navbat sizga! Oldin Alert sahifasini o'zingiz topib, misolni nusxalaysiz. Keyin e'lonni o'zingizniki qilasiz: matni ham, rangi ham sizniki bo'ladi. Oxirida esa sahifa nega ishlamay qolishini tekshiramiz. Qani, boshladik!",
        ru: 'Теперь твоя очередь! Сначала сам найдёшь на сайте страницу Alert и скопируешь пример. Потом сделаешь объявление своим: свой текст, свой цвет. А в конце проверим, почему иногда Bootstrap не работает. Поехали!',
        en: 'Now it’s your turn! First you’ll find the Alert page on the site and copy the example yourself. Then you’ll make the notice your own: your text, your color. And at the end we’ll check why Bootstrap sometimes doesn’t work. Let’s go!' } }
    ]
  },
  e1Edits: pageEdits,
  h2Edits: pageEdits
};
