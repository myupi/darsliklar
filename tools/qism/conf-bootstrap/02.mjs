// Урок 2 модуля Bootstrap «Цвета и кнопки» двумя частями (tools/qism/build.mjs 02 bootstrap): сквозные уроки 3 и 4.
// Часть 1 «Кнопки: btn-solid, btn-outline и theme-*» — s1, s2, x1, r1, g1, s6, t1, t2 + вывод E1 (две кнопки на странице:
// стиль и цвет; кнопку берём с сайта; в конце Коди загадывает загадку про слова цвета у объявления и заголовка);
// часть 2 «Цвет текста и фона: fg-* и bg-*» — крючок H2 (кнопка уже зелёная, а объявление серое) +
// s8, t3, s10, t4, s12, t5, q1, t6, w1, s18.
// Загадка «у каждой вещи свои слова цвета» (кнопка, объявление, текст) опирается на материал части 2 (s8 показывает одно
// слово у объявления и кнопки, s10 и s12 — fg и bg): разгадка остаётся в S18 части 2 (riddleInE1: false). S1 части 1 кончается
// обещанием урока (s1Riddle), загадку Коди загадывает в конце E1, H2 к ней возвращается.
// Проверено: в экранах s1–t2 нет работы с объявлением, fg и bg (x1 лишь называет имена цветов по смыслу).

const btnEdits = [
  ["  const store = useStore();\n  const cls = (store.get('myShape') || 'btn-solid') + ' ' + (store.get('myColor') || 'theme-success');\n  const text = store.get('myBtn') || pick(C.site.btn);\n",
    "  const cls = 'btn-solid theme-success', cls2 = 'btn-outline theme-success';\n  const text = pick(C.site.btn), text2 = pick(C.site.more);\n"],
  ["const fam = curK === 'riddle' || curK === 'theme';", "const fam = false;"]
];

// Страница, которую ученик видел в части 1: кнопки btn-solid и btn-outline одного цвета (s1, t1, t2). Чипы — только пройденное.
const e1Edits = btnEdits.concat([
  ["o={{ h1: 'fg-success', p: 'bg-warning', alert: fam ? 'alert theme-success' : null, btns: [{ cls, text }] }}", "o={{ btns: [{ cls, text }, { cls: cls2, text: text2 }] }}"],
  ["lines={[hl('h', 0, '<h1 class=\"fg-success\">…</h1>', { cls: curK === 'fg' ? 'is-read' : '' }), hl('p', 0, '<p class=\"bg-warning\">…</p>', { cls: curK === 'fg' ? 'is-read' : '' }), hl('b', 0, btnHtml(cls, text), { cls: curK === 'btn' || fam ? 'is-read' : '' })]}",
    "lines={[hl('b', 0, btnHtml(cls, text), { cls: curK === 'btn' ? 'is-read' : '' }), hl('b2', 0, btnHtml(cls2, text2), { cls: curK === 'btn' ? 'is-read' : '' })]}"],
  ["{['btn', 'theme', 'fg', 'site'].map((k) => (", "{['btn', 'site'].map((k) => ("],
  ["i === 0 ? 'embarrassed' : 'point'", "i === 0 ? 'smile' : 'point'"]
]);

// H2: кнопка готова, объявление и заголовок ещё без цвета — их предстоит покрасить.
const h2Edits = btnEdits.map((e, i) => (i === 0 ? [e[0], "  const cls = 'btn-solid theme-success';\n  const text = pick(C.site.btn);\n"] : e)).concat([
  ["o={{ h1: 'fg-success', p: 'bg-warning', alert: fam ? 'alert theme-success' : null, btns: [{ cls, text }] }}", "o={{ h1: false, alert: 'alert', btns: [{ cls, text }] }}"],
  ["lines={[hl('h', 0, '<h1 class=\"fg-success\">…</h1>', { cls: curK === 'fg' ? 'is-read' : '' }), hl('p', 0, '<p class=\"bg-warning\">…</p>', { cls: curK === 'fg' ? 'is-read' : '' }), hl('b', 0, btnHtml(cls, text), { cls: curK === 'btn' || fam ? 'is-read' : '' })]}",
    "lines={[hl('a', 0, '<div class=\"alert\" role=\"alert\">'), hl('b', 0, btnHtml(cls, text))]}"],
  ["{['btn', 'theme', 'fg', 'site'].map((k) => (", "{['btn', 'site'].map((k) => ("]
]);

const textFixes = [
  // Итог части 2 — про то, что ученик сделал в этой части.
  ["Siz ikkinchi darsni tugatdingiz.", "Siz tugmalarni ham, matn va fon ranglarini ham saytdan o'zingiz olishni o'rgandingiz."],
  ['Ты прошёл второй урок.', 'Ты научился брать с сайта и кнопки, и цвета текста и фона.'],
  ['You finished the second lesson.', 'You learned to take buttons and text and background colors from the site yourself.']
];

export default {
  textFixes,
  course: 'bootstrap',
  dir: 'tools/bs2',
  src: 'bs2.src.jsx',
  screens: 'bs2-screens.jsx',
  lessonId: 'bootstrap-02-cveta-i-knopki',
  slug: 'cveta-i-knopki',
  riddleInE1: false,
  achievement: 'S18',
  lessonTitleParts: [
    { uz: "3-dars. Tugmalar: btn-solid, btn-outline va theme-*", ru: 'Урок 3. Кнопки: btn-solid, btn-outline и theme-*', en: 'Lesson 3. Buttons: btn-solid, btn-outline and theme-*' },
    { uz: "4-dars. Matn va fon rangi: fg-* va bg-*", ru: 'Урок 4. Цвет текста и фона: fg-* и bg-*', en: 'Lesson 4. Text and background color: fg-* and bg-*' }
  ],
  parts: [
    { screens: `{ id: 's1', code: 'HOOK', Comp: S1 },
  { id: 's2', code: 'SHOW', Comp: S2 }, { id: 'x1', code: 'EXPERIMENT', Comp: X1 }, { id: 'r1', code: 'CHECK', Comp: R1 },
  { id: 'g1', code: 'SHOW', Comp: G1 }, { id: 's6', code: 'SHOW', Comp: S6 },
  { id: 't1', code: 'LEVEL-1', Comp: T1 }, { id: 't2', code: 'LEVEL-2', Comp: T2 },
  { id: 'e1', code: 'ACHIEVEMENT', Comp: E1 }` },
    { screens: `{ id: 'h2', code: 'HOOK', Comp: H2 },
  { id: 's8', code: 'SHOW', Comp: S8 }, { id: 't3', code: 'LEVEL-2', Comp: T3 },
  { id: 's10', code: 'SHOW', Comp: S10 }, { id: 't4', code: 'LEVEL-2', Comp: T4 },
  { id: 's12', code: 'SHOW', Comp: S12 }, { id: 't5', code: 'LEVEL-2', Comp: T5 },
  { id: 'q1', code: 'CHECK', Comp: Q1 }, { id: 't6', code: 'CHECK', Comp: T6 },
  { id: 'w1', code: 'LEVEL-3', Comp: W1 },
  { id: 's18', code: 'ACHIEVEMENT', Comp: S18 }` }
  ],
  // Часть 1 учит только кнопки: загадку про слова цвета у всех деталей Коди загадывает в конце вывода E1.
  s1Done: null,
  s1Riddle: {
    uz: "Bugun tugmalar bilan ishlaymiz: saytdan kerakli tugmani topasiz, nusxalaysiz va o'zingizga moslaysiz. Tugma qanday yasalishini va uning rangini qanday almashtirishni ham ko'rib chiqamiz.",
    ru: 'Сегодня работаем с кнопками: найдёшь нужную кнопку на сайте, скопируешь и настроишь под себя. А ещё разберёмся, как устроена кнопка и как поменять её цвет.',
    en: 'Today we work with buttons: you’ll find the button you need on the site, copy it and make it your own. We’ll also see how a button is built and how to change its color.'
  },
  e1: {
    eyebrow: { uz: 'Xulosa', ru: 'Итог', en: 'Summary' },
    ask: { uz: 'Ikkita tugma', ru: 'Две кнопки', en: 'Two buttons' },
    next: { uz: "Keyingi dars: matn va fon rangi", ru: 'Следующий урок: цвет текста и фона', en: 'Next lesson: text and background color' },
    roles: true,
    say: [
      { k: 'btn', text: {
        uz: "Mana, sahifamizda ikkita tugma turibdi. Birinchi so'z tugmaning uslubini beradi: btn-solid bilan uning ichi to'la bo'ladi, btn-outline bilan esa faqat chegarasi rangli. Ikkinchi so'z rangni beradi: theme-success tugmani yashil qiladi.",
        ru: 'Вот на странице две кнопки. Первое слово даёт кнопке стиль: btn-solid залита, а btn-outline только с рамкой. Второе слово даёт цвет: theme-success — зелёный.',
        en: 'Here are two buttons on the page. The first word gives a button its style: btn-solid is filled, and btn-outline has only a border. The second word gives the color: theme-success is green.' } },
      { k: 'site', text: {
        uz: "Kerakli tugmani saytdan topamiz: Components, keyin Button, keyin Variants. Qatorni belgilab, nusxalaymiz, body ichiga qo'yamiz va yozuvini o'zimizniki qilamiz.",
        ru: 'Нужную кнопку находим на сайте: Components, потом Button, потом Variants. Выделяем строку, копируем, вставляем в body и меняем надпись на свою.',
        en: 'We find the button we need on the site: Components, then Button, then Variants. We select the line, copy it, paste it into body and change the label to our own.' } },
      { k: null, text: {
        uz: "Lekin menda bir savol bor. Tugmaning rangi uchun theme-success degan so'z bor ekan. Demak, e'lon uchun boshqa so'z, sarlavha uchun yana boshqasi kerakdir? Menimcha, har bir narsaning o'z rang so'zlari bor. Siz nima deb o'ylaysiz? Javobni keyingi darsda sahifaning o'zida ko'ramiz.",
        ru: 'Но у меня есть вопрос. У кнопки цвет задаётся словом theme-success. Значит, для объявления нужно другое слово, а для заголовка третье? По-моему, у каждой вещи свои слова цвета. А ты как думаешь? Ответ увидим на самой странице в следующем уроке.',
        en: 'But I have a question. A button’s color is set by the word theme-success. So a notice needs a different word, and a heading a third one? I think every thing has its own color words. What do you think? We’ll see the answer on the page itself in the next lesson.' } }
    ]
  },
  h2: {
    eyebrow: { uz: "Bo'laklar", ru: 'Детали', en: 'Pieces' },
    ask: { uz: "Boshqa bo'laklar qanday bo'yaladi?", ru: 'Как красить другие детали?', en: 'How do we color the other pieces?' },
    roles: true,
    say: [
      { k: null, text: {
        uz: "Qarang, tugmamiz yashil bo'ldi, uni darrov payqaysiz! Lekin sahifada boshqa bo'laklar ham bor, masalan, e'lon: u hozircha kulrang. Uni ham bo'yamoqchiman.",
        ru: 'Смотри, кнопка стала зелёной, её сразу видно! Но на странице есть и другие детали, например объявление: оно пока серое. Его я тоже хочу покрасить.',
        en: 'Look, our button turned green and you notice it right away! But the page has other pieces too, like the notice: it’s still gray. I want to color it as well.' } },
      { k: null, text: {
        uz: "Esingizdami, men har bir narsaning o'z rang so'zi bor deb o'ylagandim? Agar shunday bo'lsa, e'lon uchun ham, matn uchun ham yangi so'zlarni yodlashimiz kerak. Qani, birga tekshirib ko'ramiz!",
        ru: 'Помнишь, я думал, что у каждой вещи свои слова цвета? Если так, для объявления и для текста придётся учить новые слова. Ну что, проверим вместе?',
        en: 'Remember, I thought every thing had its own color words? If so, we’d have to learn new words for the notice and for the text. Shall we check together?' } }
    ]
  },
  e1Edits,
  h2Edits
};
