// =============================================================================
// ТЕСТЫ К УРОКУ 16 «Галочка, кружок и переключатель» (часть 2 урока Bootstrap 8 «Формы», 30.11.2026) — 5 вопросов.
// Тема части: галочка — check, кружок — radio (выбор одного), переключатель — <div class="switch"> вокруг
// input role="switch" switch, подпись рядом — обёртка form-field; пример с сайта (Forms → Switch, With form field) —
// подпись Default switch меняется на свою; form-check, form-check-input, form-switch — имена версии 5.
// Вопросы 3 (radio — один из нескольких) и 5 (form-check-input — старое имя) — прежние из l08.jsx (t4, t5),
// 1 (switch), 2 (form-field) и 4 (своя подпись в примере Switch) — новые.
// Верные ответы: D, A, B, C, C. Страница — честная (bs={BS_CSS}). Апостроф — только ASCII «'».
// =============================================================================
const SLUG = 'formy';
const f16News = (T) => T('Yangiliklarni olaman', 'Получать новости', 'Get the news');
const f16Agree = (T) => T('Qoidalarga roziman', 'Согласен с правилами', 'I agree to the rules');
const QS = [
  { id: 'bootstrap-08q2t1', target: 'bootstrap-08q2', ptype: 'Bootstrap', tag: 'switch', correct: 3, mono: true,
    vis: (L) => { const T = aqL(L); return <WqVis code={`<div class="form-field">\n  <div class="___">\n    <input type="checkbox" role="switch" switch>\n  </div>\n  <label>${f16News(T)}</label>\n</div>`} html={`<div class="form-field"><div class="switch"><input type="checkbox" role="switch" switch checked></div><label>${f16News(T)}</label></div>`} bs={BS_CSS} mark={[2]} />; },
    uz: { ctx: "Yangiliklarni olish uchun sahifadagidek yoqib-o'chirgich kerak.", q: "Bo'sh joyga qaysi so'z yoziladi?", opts: ['form-switch', 'check', 'toggle', 'switch'],
      ok: "Xuddi shunday! Oltinchi versiyada yoqib-o'chirgichni div tegidagi switch so'zi yasaydi. form-switch eski misollarda uchraydi.", hint: "Oltinchi versiyada bu so'z form bilan boshlanmaydi. input tegidagi atributlarga qarang.", alt: "Yoqilgan yoqib-o'chirgich va uning yozuvi" },
    ru: { ctx: 'Чтобы получать новости, нужен переключатель, как на странице.', q: 'Какое слово пишется на пустое место?', opts: ['form-switch', 'check', 'toggle', 'switch'],
      ok: 'Именно! В Bootstrap 6 переключатель — это switch у тега div. А form-switch встречается в старых примерах.', hint: 'В шестой версии это слово не начинается с form. Посмотри на атрибуты тега input.', alt: 'Включённый переключатель с подписью' },
    en: { ctx: 'To get the news you need a switch like the one on the page.', q: 'Which word goes in the empty spot?', opts: ['form-switch', 'check', 'toggle', 'switch'],
      ok: 'Exactly! In Bootstrap 6 a switch is switch on the div tag. form-switch shows up in old examples.', hint: 'In version six this word doesn’t start with form. Look at the input tag’s attributes.', alt: 'A switch turned on, with its label' } },
  { id: 'bootstrap-08q2t2', target: 'bootstrap-08q2', ptype: 'Bootstrap', tag: 'form-field', correct: 0, mono: true,
    vis: (L) => { const T = aqL(L); return <WqVis code={`<div class="___">\n  <input type="checkbox" class="check">\n  <label>${f16Agree(T)}</label>\n</div>`} html={`<div class="form-field"><input type="checkbox" class="check" checked><label>${f16Agree(T)}</label></div>`} bs={BS_CSS} mark={[1]} />; },
    uz: { ctx: "Galochka va uning yozuvi sahifadagidek yonma-yon, o'rtasida chiroyli joy bilan tursin.", q: "div tegidagi bo'sh joyga nima yoziladi?", opts: ['form-field', 'form-check', 'form-row', 'check-label'],
      ok: "To'ppa-to'g'ri! form-field galochka va yozuvni bir qatorga qo'yib, o'rtasida joy qoldiradi. form-check esa eski misollarda uchraydi.", hint: "Darsda galochkani yozuvi bilan birga o'ragan so'z «maydon» degan ma'noni berardi.", alt: "Galochka va «Qoidalarga roziman» yozuvi" },
    ru: { ctx: 'Пусть галочка и подпись стоят рядом, как на странице, с красивым промежутком.', q: 'Что пишется на пустое место у тега div?', opts: ['form-field', 'form-check', 'form-row', 'check-label'],
      ok: 'Верно! form-field ставит галочку и подпись в одну строку с промежутком. А form-check — старое имя.', hint: 'В уроке галочку с подписью оборачивали словом, которое значит «поле».', alt: 'Галочка и подпись «Согласен с правилами»' },
    en: { ctx: 'Let the checkbox and its label stand side by side, as on the page, with a nice gap.', q: 'What goes in the empty spot on the div tag?', opts: ['form-field', 'form-check', 'form-row', 'check-label'],
      ok: 'Right! form-field puts the checkbox and label in one line with a gap. form-check is an old name.', hint: 'In the lesson the checkbox and label were wrapped in a word that means “field”.', alt: 'A checkbox and the label I agree to the rules' } },
  { id: 'bootstrap-08q2t3', target: 'bootstrap-08q2', ptype: 'Bootstrap', tag: 'radio', correct: 1,
    vis: () => { const f = (inp, t) => `<div class="form-field">${inp}<label>${t}</label></div>`;
      return <WqVis html={[f('<input type="checkbox" class="check" checked>', 'check'), f('<input type="radio" class="radio" checked>', 'radio'), f('<div class="switch"><input type="checkbox" role="switch" switch checked></div>', 'switch'), `<input class="form-control" placeholder="form-control">`].join('')} bs={BS_CSS} />; },
    uz: { ctx: "Formada savol bor: «Qaysi kuni kelasiz?» Javob faqat bitta kun bo'ladi.", q: 'Bunday tanlov uchun qaysi maydon kerak?', opts: ['check — galochka', 'radio — doiracha', "switch — yoqib-o'chirgich", 'form-control — matn maydoni'],
      ok: "Qoyil! radio guruhdan faqat bittasini tanlatadi: boshqasini bossangiz, oldingisi o'chadi.", hint: "Galochkani bir nechta qo'yish mumkin. Qaysi maydonda bittasi tanlansa, qolgani o'chadi?", alt: "Uch xil tanlov maydoni va matn maydoni" },
    ru: { ctx: 'В анкете вопрос: «В какой день придёте?» Ответ — только один день.', q: 'Какое поле нужно для такого выбора?', opts: ['check — галочка', 'radio — кружок', 'switch — переключатель', 'form-control — текстовое поле'],
      ok: 'Здорово! radio даёт выбрать в группе только один: нажмёшь другой — прежний снимется.', hint: 'Галочек можно поставить несколько. В каком поле при выборе одного остальные снимаются?', alt: 'Три вида полей выбора и текстовое поле' },
    en: { ctx: 'The form asks: “Which day will you come?” The answer is only one day.', q: 'Which field is needed for this choice?', opts: ['check — checkbox', 'radio — round choice', 'switch — on/off toggle', 'form-control — text field'],
      ok: 'Nice work! radio lets you pick only one in a group: click another and the first is cleared.', hint: 'You can tick several checkboxes. In which field does picking one clear the rest?', alt: 'Three kinds of choice fields and a text field' } },
  { id: 'bootstrap-08q2t4', target: 'bootstrap-08q2', ptype: 'Bootstrap', tag: 'site', correct: 2,
    vis: () => { const src = '<div class="form-field">\n  <div class="switch">\n    <input type="checkbox" id="s1" role="switch" switch>\n  </div>\n  <label for="s1">Default switch</label>\n</div>'; return <WqVis code={src} html={src} bs={BS_CSS} mark={[5]} />; },
    uz: { ctx: "Saytdan Switch misolini nusxaladingiz. Uning yozuvi inglizcha: Default switch.", q: "O'z yozuvingizni qanday qo'yasiz?", opts: ["switch so'zini almashtiraman", "role atributini o'chiraman", "label ichidagi matnni yozaman", "Hech qanday: misolga tegib bo'lmaydi"],
      ok: "Ajoyib! Yozuv label ichida turadi, uni xohlaganingizcha almashtiring. switch va role esa joyida qoladi.", hint: "Default switch so'zlari kodda qayerda turibdi: class ichidami yoki teglar orasidami?", alt: "Default switch yozuvli yoqib-o'chirgich" },
    ru: { ctx: 'Ты скопировал с сайта пример Switch. Подпись в нём английская: Default switch.', q: 'Как поставить свою подпись?', opts: ['Поменять слово switch', 'Удалить атрибут role', 'Написать свой текст в label', 'Никак: пример менять нельзя'],
      ok: 'Точно! Скопированный код можно смело настраивать: слова class остаются, подпись пишешь свою.', hint: 'Где в коде стоят слова Default switch: внутри class или между тегами?', alt: 'Переключатель с подписью Default switch' },
    en: { ctx: 'You copied the Switch example from the site. Its label is in English: Default switch.', q: 'How do you put in your own label?', opts: ['Change the word switch', 'Delete the role attribute', 'Write your text in the label', 'No way: examples can’t be changed'],
      ok: 'Spot on! Copied code is yours to adjust: the class words stay, and you write your own label.', hint: 'Where are the words Default switch in the code: inside class or between the tags?', alt: 'A switch with the label Default switch' } },
  { id: 'bootstrap-08q2t5', target: 'bootstrap-08q2', ptype: 'Bootstrap', tag: 'check', correct: 2,
    vis: (L) => { const T = aqL(L); const src = `<div class="form-field">\n  <input type="checkbox" class="form-check-input">\n  <label>${f16Agree(T)}</label>\n</div>`; return <WqVis code={src} html={src} bs={BS_CSS} mark={[2]} />; },
    uz: { ctx: "Eski darslikdan olingan galochka Bootstrap ko'rinishini olmadi: oddiy brauzer katakchasi qoldi.", q: 'Nimaga shunday bo\'ldi?', opts: ["checkbox maydoniga class yozilmaydi", "Galochka faqat form ichida ishlaydi", "form-check-input — eski nom", "type=\"check\" deb yozish kerak"],
      ok: "Juda zo'r! Bu nom eski misollarda uchraydi. Oltinchi versiyada galochka shunchaki check, doiracha esa radio bo'ladi.", hint: "Bootstrap ulangan, demak, sabab class ichidagi so'zda. Belgilangan so'z qaysi versiyadan?", alt: "Oddiy brauzer galochkasi va uning kodi" },
    ru: { ctx: 'Галочка из старого учебника не получила вид Bootstrap: остался обычный квадратик браузера.', q: 'Почему так вышло?', opts: ['У checkbox не бывает class', 'Галочка работает только в form', 'form-check-input — старое имя', 'Нужно писать type="check"'],
      ok: 'Отлично! Это имя из старых примеров. В Bootstrap 6 галочка — просто check, а кружок — radio.', hint: 'Bootstrap подключён, значит, дело в слове в class. Из какой версии выделенное слово?', alt: 'Обычная галочка браузера и её код' },
    en: { ctx: 'A checkbox from an old tutorial didn’t get the Bootstrap look: it stayed a plain browser box.', q: 'Why did that happen?', opts: ['A checkbox can’t have a class', 'It only works inside a form', 'form-check-input is an old name', 'It needs type="check"'],
      ok: 'Great! That name is from old examples. In Bootstrap 6 a checkbox is just check, and the round choice is radio.', hint: 'Bootstrap is connected, so the problem is the class word. Which version is the marked word from?', alt: 'A plain browser checkbox and its code' } }
];
