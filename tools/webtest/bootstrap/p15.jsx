// =============================================================================
// ТЕСТЫ К УРОКУ 15 «form-control и form-label» (часть 1 урока Bootstrap 8 «Формы», 30.11.2026) — 5 вопросов.
// Тема части: form-control — у input, select и textarea (одно слово на все поля; form-select — имя версии 5), подпись —
// form-label, пример поля с сайта — Forms → Form control (там же textarea и select; отдельных страниц у них нет).
// Галочка, кружок и переключатель — часть 2, здесь их нет.
// Вопросы 1 (form-control у input), 2 (select) и 3 (form-label) — прежние из l08.jsx (t1, t2, t3), 4 (где на сайте пример
// большого поля) и 5 (загадка части: одно слово на три поля) — новые.
// Верные ответы: C, A, D, B, A. Страница — честная (bs={BS_CSS}). Апостроф — только ASCII «'».
// =============================================================================
const SLUG = 'formy';
const f15Name = (T) => T('Ismingiz', 'Ваше имя', 'Your name');
const f15Opt = (t) => `<option>${t}</option>`;
const f15Days = (T) => f15Opt(T('Dushanba', 'Понедельник', 'Monday')) + f15Opt(T('Shanba', 'Суббота', 'Saturday'));
const QS = [
  { id: 'bootstrap-08q1t1', target: 'bootstrap-08q1', ptype: 'Bootstrap', tag: 'form-control', correct: 2, mono: true,
    vis: (L) => { const T = aqL(L); return <WqVis code={`<input type="text" class="___"\n       placeholder="${f15Name(T)}">`} html={`<input type="text" class="form-control" placeholder="${f15Name(T)}">`} bs={BS_CSS} mark={[1]} />; },
    uz: { ctx: "Ism maydoni sahifadagidek bo'lishi kerak: butun kenglikda, burchaklari yumaloq.", q: "Bo'sh joyga qaysi so'z yoziladi?", opts: ['form-input', 'input-control', 'form-control', 'form-label'],
      ok: "To'ppa-to'g'ri! form-control maydonni chiroyli qiladi: butun kenglik, ramka va ichida bo'sh joy paydo bo'ladi.", hint: "So'z form bilan boshlanadi. form-label esa nimaga kerak edi?", alt: "Chiroyli ism maydoni" },
    ru: { ctx: 'Поле имени должно стать как на странице: во всю ширину, со скруглёнными углами.', q: 'Какое слово пишется на пустое место?', opts: ['form-input', 'input-control', 'form-control', 'form-label'],
      ok: 'Верно! form-control делает поле красивым: вся ширина, рамка и отступы внутри.', hint: 'Слово начинается с form. А для чего было form-label?', alt: 'Красивое поле имени' },
    en: { ctx: 'The name field should look like the one on the page: full width, rounded corners.', q: 'Which word goes in the empty spot?', opts: ['form-input', 'input-control', 'form-control', 'form-label'],
      ok: 'Right! form-control makes the field nice: full width, a border and space inside.', hint: 'The word starts with form. And what was form-label for?', alt: 'A nice name field' } },
  { id: 'bootstrap-08q1t2', target: 'bootstrap-08q1', ptype: 'Bootstrap', tag: 'select', correct: 0, mono: true,
    vis: (L) => { const T = aqL(L); return <WqVis code={`<select class="___">\n  ${f15Opt(T('Dushanba', 'Понедельник', 'Monday'))}\n  ${f15Opt(T('Shanba', 'Суббота', 'Saturday'))}\n</select>`} html={`<select class="form-control">${f15Days(T)}</select>`} bs={BS_CSS} mark={[1]} />; },
    uz: { ctx: "Kun tanlanadigan ro'yxat boshqa maydonlar bilan bir xil ko'rinishi kerak.", q: "select tegiga qaysi so'z yoziladi?", opts: ['form-control', 'form-select', 'select-control', 'form-option'],
      ok: "Qoyil! Oltinchi versiyada select tegiga ham form-control yoziladi. form-select esa eski misollarda uchraydi.", hint: "Darsdagi topishmoq esingizdami? Har bir maydonga o'z so'zi kerakmi yoki bitta so'z hammasiga yetadimi?", alt: "Chiroyli kun tanlash ro'yxati" },
    ru: { ctx: 'Список выбора дня должен выглядеть так же, как другие поля.', q: 'Какое слово пишется у select?', opts: ['form-control', 'form-select', 'select-control', 'form-option'],
      ok: 'Здорово! В Bootstrap 6 и у select пишут form-control. А form-select встречается в старых примерах.', hint: 'Вспомни загадку урока: каждому полю своё слово или одно слово на всех?', alt: 'Красивый список выбора дня' },
    en: { ctx: 'The day picker should look the same as the other fields.', q: 'Which word goes on the select?', opts: ['form-control', 'form-select', 'select-control', 'form-option'],
      ok: 'Nice work! In Bootstrap 6 a select gets form-control too. form-select shows up in old examples.', hint: 'Remember the lesson’s riddle: does each field need its own word, or does one word cover them all?', alt: 'A nice day picker' } },
  { id: 'bootstrap-08q1t3', target: 'bootstrap-08q1', ptype: 'Bootstrap', tag: 'form-label', correct: 3, mono: true,
    vis: (L) => { const T = aqL(L); return <WqVis code={`<label for="ism" class="___">\n  ${f15Name(T)}\n</label>\n<input id="ism" class="form-control">`} html={`<label for="ism" class="form-label">${f15Name(T)}</label><input id="ism" class="form-control">`} bs={BS_CSS} mark={[1]} />; },
    uz: { ctx: "Maydon ustidagi yozuv sahifadagidek, pastida ozgina bo'sh joy bilan turishi kerak.", q: "label tegiga qaysi so'z yoziladi?", opts: ['form-text', 'label-control', 'form-control', 'form-label'],
      ok: "Xuddi shunday! form-label maydon yozuviga yoziladi, form-control esa maydonning o'ziga.", hint: "Maydonning o'zida form-control turibdi. Yozuv inglizchada label bo'ladi. Ikkalasini qo'shib ko'ring.", alt: "Yozuvli ism maydoni" },
    ru: { ctx: 'Подпись над полем должна стоять как на странице: с небольшим отступом снизу.', q: 'Какое слово пишется у label?', opts: ['form-text', 'label-control', 'form-control', 'form-label'],
      ok: 'Именно! form-label — для подписи поля. А form-control пишут самому полю.', hint: 'У самого поля стоит form-control. Подпись по-английски — label. Соедини.', alt: 'Поле имени с подписью' },
    en: { ctx: 'The label above the field should look like on the page: with a little space below.', q: 'Which word goes on the label?', opts: ['form-text', 'label-control', 'form-control', 'form-label'],
      ok: 'Exactly! form-label is for a field’s label. form-control goes on the field itself.', hint: 'The field already has form-control. The caption is a label in English. Put them together.', alt: 'A name field with a label' } },
  { id: 'bootstrap-08q1t4', target: 'bootstrap-08q1', ptype: 'Bootstrap', tag: 'site', correct: 1,
    vis: (L) => { const T = aqL(L); return <WqVis html={`<label for="izoh" class="form-label">${T('Izoh', 'Комментарий', 'Comment')}</label><textarea id="izoh" class="form-control" rows="3"></textarea>`} bs={BS_CSS} />; },
    uz: { ctx: "Formaga izoh uchun katta maydon kerak: textarea. Namunani getbootstrap.com saytidan olasiz.", q: "Saytning qaysi sahifasini ochasiz?", opts: ['Forms → Textarea', 'Forms → Form control', 'Forms → Checkbox', 'Components → Card'],
      ok: "Ajoyib! Form control sahifasida input, textarea va select misollari bor. Textarea degan alohida sahifa yo'q.", hint: "Saytda har bir maydonga alohida sahifa bormi? Darsda ism maydonini qayerdan olgan edik?", alt: "Izoh uchun katta maydon" },
    ru: { ctx: 'В форму нужно большое поле для комментария, textarea. Пример возьмёшь на getbootstrap.com.', q: 'Какую страницу сайта откроешь?', opts: ['Forms → Textarea', 'Forms → Form control', 'Forms → Checkbox', 'Components → Card'],
      ok: 'Точно! На странице Form control есть примеры input, textarea и select. Отдельной страницы Textarea нет.', hint: 'Есть ли на сайте своя страница у каждого поля? Откуда мы брали поле имени в уроке?', alt: 'Большое поле для комментария' },
    en: { ctx: 'The form needs a big comment field, a textarea. You’ll take the example from getbootstrap.com.', q: 'Which page of the site do you open?', opts: ['Forms → Textarea', 'Forms → Form control', 'Forms → Checkbox', 'Components → Card'],
      ok: 'Spot on! The Form control page has examples of input, textarea and select. There’s no separate Textarea page.', hint: 'Does every field have its own page on the site? Where did we take the name field from in the lesson?', alt: 'A big comment field' } },
  { id: 'bootstrap-08q1t5', target: 'bootstrap-08q1', ptype: 'Bootstrap', tag: 'form-control', correct: 0,
    vis: (L) => { const T = aqL(L); return <WqVis html={`<input class="form-control" placeholder="${f15Name(T)}"><br><select class="form-control">${f15Days(T)}</select><br><textarea class="form-control" rows="2" placeholder="${T('Izoh', 'Комментарий', 'Comment')}"></textarea>`} bs={BS_CSS} />; },
    uz: { ctx: "Uchta maydon bir xil chiroyli: ism, kun tanlash va izoh.", q: "Ularning class so'zlari qanday?", opts: ['Uchalasida ham form-control', "Har birining o'z so'zi bor", 'Faqat input tegida form-control', "class kerak emas, o'zi chiroyli"],
      ok: "Juda zo'r! input, select va textarea teglariga bitta so'z yoziladi: form-control. Yodlash uchun bitta so'z yetadi.", hint: "Darsda ism maydoniga va kun ro'yxatiga qaysi so'z yozilgan edi?", alt: "Ism, kun va izoh maydonlari" },
    ru: { ctx: 'Три поля одинаково красивые: имя, выбор дня и комментарий.', q: 'Какие у них слова в class?', opts: ['У всех трёх — form-control', 'У каждого своё слово', 'form-control только у input', 'class не нужен, само красиво'],
      ok: 'Отлично! У input, select и textarea одно слово — form-control. Учить нужно всего одно слово.', hint: 'Вспомни урок: какое слово писали полю имени и списку дней?', alt: 'Поля имени, дня и комментария' },
    en: { ctx: 'Three fields look equally nice: a name, a day picker and a comment.', q: 'What are their class words?', opts: ['All three: form-control', 'Each has its own word', 'form-control only on input', 'No class, it’s nice by itself'],
      ok: 'Great! input, select and textarea all take one word: form-control. There’s just one word to learn.', hint: 'Remember the lesson: which word went on the name field and the day list?', alt: 'Name, day and comment fields' } }
];
