// Урок 8 модуля Bootstrap «Формы» двумя частями (tools/qism/build.mjs 08 bootstrap; папка урока — tools/bs7, по старому номеру):
// сквозные уроки 15 и 16.
// Часть 1 «form-control и form-label» — s1…t2 (форма без классов, поле и подпись, опыт со словами, поле с сайта, список select,
// дата) + вывод E1: разгадка «каждому полю своё слово» — одно form-control у обычного поля, списка и большого поля (riddleInE1),
// и вопрос-интрига «а галочка, кружок, переключатель?» — их покажет часть 2.
// Часть 2 «Галочка, кружок и переключатель» — крючок H2 (поля красивые, а галочка крошечная) + s8…w1 + итог S18 (без разгадки).
// Номера других уроков в текстах («с первого урока», «восьмой урок») заменены через textFixes: после деления номера сквозные.
const textFixes = [
  // Часть 1: в крючке только поля (галочка и кнопка — в части 2).
  ["['name', 'group', 'agree', 'send'];", "['name', 'phone', 'group'];"],
  ["hammasi bir qatorga tiqilib qolgan, galochka qo'yiladigan katakcha juda mitti, tugma esa kulrang bo'lib turibdi.", "maydonlar juda mitti, hammasi bir qatorga tiqilib qolgan."],
  ['всё набилось в одну строку, галочка крошечная, кнопка серая.', 'поля крошечные, всё набилось в одну строку.'],
  ['everything is crammed into one line, the checkbox is tiny, the button is gray.', 'the fields are tiny and everything is crammed into one line.'],
  ["maydonlar keng, galochka katta, tugma ko'k bo'ldi.", "maydonlar keng va chiroyli bo'ldi."],
  ['поля широкие, галочка крупная, кнопка синяя.', 'поля широкие и аккуратные.'],
  ['the fields are wide, the checkbox is big, the button is blue.', 'the fields are wide and neat.'],
  ["askDone: L3('form-control · form-label · check', 'form-control · form-label · check', 'form-control · form-label · check')", "askDone: L3('form-control · form-label', 'form-control · form-label', 'form-control · form-label')"],
  // Номера других уроков → темы.
  ["Bu birinchi darsdagi e'lon, esingizdami?", "Bu Alert e'loni, esingizdami?"],
  ['Это объявление с первого урока, помнишь?', 'Это объявление Alert, помнишь?'],
  ['That’s the alert from lesson one, remember?', 'That’s the Alert notice, remember?'],
  // Итог части 2: без «восьмого урока»; дальше — карусель.
  ["Tabriklayman! Siz sakkizinchi darsni tugatdingiz.", "Tabriklayman! Forma tayyor, u ishlaydi ham."],
  ['Ура! Ты прошёл восьмой урок.', 'Ура! Форма готова, и она работает.'],
  ['Hooray! You finished the eighth lesson.', 'Hooray! Your form is ready, and it works.']
];

const S18_BODY = `const body = riddle ? formH(pick, RP, FORM_FULL)
    : '<form>' + ['name', 'group'].map((pp) => formParts(pick, pp).map((r) => rowHtml(r, FORM_FULL[r.key])).join('')).join('') + (lab ? ownH(pick, lab, kind, cls) : '')
      + formParts(pick, 'agree').concat(formParts(pick, 'send')).map((r) => rowHtml(r, r.key ? FORM_FULL[r.key] : null)).join('') + '</form>';`;
const commonEdits = [
  ["  const store = useStore();\n  const lab = store.get('myLabel'), kind = store.get('myKind') || 'text', cls = store.get('myCls') || 'form-control';\n", '']
];

export default {
  textFixes,
  course: 'bootstrap',
  dir: 'tools/bs7',
  src: 'bs7.src.jsx',
  screens: 'bs7-screens.jsx',
  lessonId: 'bootstrap-08-formy',
  slug: 'formy',
  riddleInE1: true,
  achievement: 'S18',
  lessonTitleParts: [
    { uz: '15-dars. form-control va form-label', ru: 'Урок 15. form-control и form-label', en: 'Lesson 15. form-control and form-label' },
    { uz: "16-dars. Galochka, doiracha va yoqib-o'chirgich", ru: 'Урок 16. Галочка, кружок и переключатель', en: 'Lesson 16. Checkbox, radio and switch' }
  ],
  parts: [
    { screens: `{ id: 's1', code: 'HOOK', Comp: S1 },
  { id: 's2', code: 'SHOW', Comp: S2 }, { id: 'x1', code: 'EXPERIMENT', Comp: X1 }, { id: 'g1', code: 'SHOW', Comp: G1 },
  { id: 't1', code: 'LEVEL-1', Comp: T1 }, { id: 'g2', code: 'SHOW', Comp: G2 }, { id: 't2', code: 'LEVEL-2', Comp: T2 },
  { id: 'e1', code: 'ACHIEVEMENT', Comp: E1 }` },
    { screens: `{ id: 'h2', code: 'HOOK', Comp: H2 },
  { id: 's8', code: 'SHOW', Comp: S8 }, { id: 'g3', code: 'SHOW', Comp: G3 }, { id: 't3', code: 'LEVEL-2', Comp: T3 },
  { id: 's11', code: 'SHOW', Comp: S11 }, { id: 'x2', code: 'LEVEL-2', Comp: X2 }, { id: 't4', code: 'LEVEL-2', Comp: T4 },
  { id: 'q1', code: 'CHECK', Comp: Q1 }, { id: 't6', code: 'CHECK', Comp: T6 },
  { id: 'w1', code: 'LEVEL-3', Comp: W1 },
  { id: 's18', code: 'ACHIEVEMENT', Comp: S18 }` }
  ],
  // Часть 1: в крючке только поля, поэтому сегодня — про поля, без «формы целиком».
  s1Done: {
    uz: [["Bugun formalarni chiroyli qilamiz, oxirida esa formani o'zingiz to'ldirib yuborasiz.", "Bugun formadagi maydonlarni chiroyli qilamiz."]],
    ru: [['Сегодня делаем формы красивыми, а в конце ты сам заполнишь и отправишь форму.', 'Сегодня делаем красивыми поля формы.']],
    en: [['Today we make forms look good, and at the end you’ll fill in and send a form yourself.', 'Today we make the form’s fields look good.']]
  },
  e1: {
    eyebrow: { uz: 'Xulosa', ru: 'Итог', en: 'Summary' },
    ask: { uz: 'Formangizga qarang', ru: 'Посмотри на свою форму', en: 'Look at your form' },
    next: { uz: "Keyingi dars: galochka, doiracha va yoqib-o'chirgich", ru: 'Следующий урок: галочка, кружок и переключатель', en: 'Next lesson: checkbox, radio and switch' },
    roles: true,
    say: [
      { k: 'riddle', text: {
        uz: "Esingizdami, men har bir maydon turiga o'z so'zi kerak deb o'ylagandim? Mana, javob. Oddiy maydon, ro'yxat va katta maydon: uchalasida ham bitta so'z bor, form-control. Adashganimni tan olaman: yodlash uchun bitta so'z yetarli ekan!",
        ru: 'Помнишь, я думал, что каждому виду поля нужно своё слово? Вот и ответ. У обычного поля, списка и большого поля одно слово — form-control. Я ошибся: учить надо всего одно слово!',
        en: 'Remember, I thought each kind of field needed its own word? Here’s the answer. The plain field, the list and the big field all use one word, form-control. I was wrong: there’s just one word to learn!' } },
      { k: null, text: {
        uz: "Qarang, mana sizning formangiz: unda ism, telefon, guruh va izoh maydonlari bor!",
        ru: 'Смотри, вот твоя форма: имя, телефон, группа и поле для комментария!',
        en: 'Look, here’s your form: a name, a phone, a group and a comment field!' } },
      { k: 'ctl', text: {
        uz: "form-control maydonni, ro'yxatni va katta maydonni chiroyli qiladi.",
        ru: 'form-control делает красивыми поле, список и большое поле.',
        en: 'form-control styles the field, the list and the big field.' } },
      { k: 'lab', text: {
        uz: "form-label yozuv ostiga ozgina joy qo'shadi: yozuv maydonga yopishmaydi.",
        ru: 'form-label добавляет отступ под подписью: она не прилипает к полю.',
        en: 'form-label adds space under the label, so it doesn’t stick to the field.' } },
      { k: 'site', text: {
        uz: "Maydonlarni ham saytdan oldik: Forms bo'limida Form control sahifasi bor. Misolni nusxalaysiz va yozuvini o'zingizga moslaysiz.",
        ru: 'Поля мы тоже взяли с сайта: в разделе Forms есть страница Form control. Копируешь пример и подгоняешь подпись под себя.',
        en: 'We took the fields from the site too: Forms has a Form control page. You copy the example and make the label your own.' } },
      { k: null, text: {
        uz: "Lekin forma faqat maydonlardan iborat emas-ku! Unga galochka, doiracha va yoqib-o'chirgich ham kerak. Ular uchun qanaqa so'zlar bor ekan, sizningcha?",
        ru: 'Но ведь форма состоит не только из полей! Нужны ещё галочка, кружок и переключатель. Как думаешь, какие слова есть для них?',
        en: 'But a form isn’t only fields! It needs a checkbox, a radio and a switch too. What words do you think they use?' } }
    ]
  },
  h2: {
    eyebrow: { uz: 'Galochka', ru: 'Галочка', en: 'Checkbox' },
    ask: { uz: 'Galochkaga qarang', ru: 'Посмотри на галочку', en: 'Look at the checkbox' },
    roles: true,
    say: [
      { k: null, text: {
        uz: "Maydonlar tayyor, endi forma pastiga qarang! «Qoidalarga roziman» yozuvi yonidagi galochka qo'yiladigan katakcha juda mitti, xuddi brauzerning o'zinikidek. Uni bosgingiz keladimi?",
        ru: 'Поля готовы, а теперь посмотри вниз! Галочка «Согласен с правилами» крошечная, как у браузера. Хочется её нажимать?',
        en: 'The fields are ready, now look at the bottom! The “I agree to the rules” checkbox is tiny, the browser’s own. Would you want to tap it?' } },
      { k: null, text: {
        uz: "Formada galochkadan tashqari doiracha va yoqib-o'chirgich ham bo'ladi. Ularni chiroyli qilish uchun Bootstrapda qanaqa so'zlar bor ekan? Birga topamiz.",
        ru: 'А ведь ещё бывают кружок и переключатель. Какие слова есть в Bootstrap, чтобы сделать их красивыми? Найдём вместе.',
        en: 'And there are radio buttons and switches too. Which words does Bootstrap have to make them look good? Let’s find them together.' } }
    ]
  },
  e1Edits: commonEdits.concat([
    [S18_BODY, "const body = formH(pick, riddle ? RP : ['name', 'phone', 'group', 'note'], FORM_FULL);"],
    ["{['ctl', 'lab', 'chk', 'site'].map((k) => (", "{['ctl', 'lab', 'site'].map((k) => ("],
    ["i === 0 ? 'embarrassed' : 'point'", "i === 0 ? 'smile' : 'point'"]
  ]),
  h2Edits: commonEdits.concat([
    ["const RP = ['name', 'group', 'note'];", "const RP = ['name', 'group', 'agree'];\n  const FF = without(FORM_FULL, ['agree.c', 'agree.f']);"],
    [S18_BODY, 'const body = formH(pick, RP, FF);'],
    ['formLines(pick, RP, FORM_FULL, { hl: hlk, noForm: true })', 'formLines(pick, RP, FF, { hl: hlk, noForm: true })'],
    ["{['ctl', 'lab', 'chk', 'site'].map((k) => (", "{['ctl', 'lab'].map((k) => ("]
  ])
};
