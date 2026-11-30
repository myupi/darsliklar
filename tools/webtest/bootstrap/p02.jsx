// =============================================================================
// ТЕСТЫ К УРОКУ 2 «Alert: своё объявление и поломки» (часть 2 урока Bootstrap 1 «Введение», 30.11.2026) — 5 вопросов.
// Тема части: пример Alert берут на сайте в Components; в class два слова — alert (само объявление) и theme-* (цвет из Variants);
// текст объявления меняют смело, слово цвета и link — только как на сайте; поломки: буква в адресе link, alert-warning
// (имя версии 5 — в шестой theme-warning).
// Вопросы 1 (раздел Components), 2 (alert-warning → theme-warning) и 3 (буква в адресе link) — прежние из l01.jsx (t4, t5, t3),
// 4 (без слова alert) и 5 (что менять своими словами) — новые.
// Верные ответы: B, C, D, A, B. Страница — честная (bs={BS_CSS}); с испорченной ссылкой — голая. Апостроф — ASCII «'».
// =============================================================================
const SLUG = 'vvedenie';
const b1Doc = (head, body) => `<head>\n${head.map((l) => '  ' + l).join('\n')}\n</head>\n<body>\n${body.map((l) => '  ' + l).join('\n')}\n</body>`;
const B1_LINK = '<link href="…/bootstrap.min.css" rel="stylesheet">';
const b1Text = (T) => T("Robot to'garagiga yozilish ochiq!", 'Запись в кружок роботов открыта!', 'Robot club sign-up is open!');
const b1Alert = (T, cls) => `<div class="${cls}" role="alert">${b1Text(T)}</div>`;
const b1H1 = (T) => `<h1>${T("Robot to'garagi", 'Кружок роботов', 'Robot club')}</h1>`;
const QS = [
  { id: 'bootstrap-01q2t1', target: 'bootstrap-01q2', ptype: 'Bootstrap', tag: 'docs', correct: 1, mono: true,
    vis: (L) => { const T = aqL(L); return <WqVis html={[b1H1(T), b1Alert(T, 'alert theme-warning')].join('\n')} bs={BS_CSS} />; },
    uz: { ctx: "Saytingizga shunday e'lon kerak. Uning namunasi getbootstrap.com saytida bor.", q: "Saytning qaysi bo'limida Alert namunasini topasiz?", opts: ['Utilities', 'Components', 'Getting started', 'Customize'],
      ok: "Juda zo'r! Alert, Button, Card kabi tayyor qismlar Components bo'limida turadi. Namunani o'sha yerdan nusxalaysiz.", hint: "Alert saytning tayyor qismi, ya'ni komponent degani. Menyuda shunga o'xshash nom bormi?", alt: "Sariq e'lonli sahifa" },
    ru: { ctx: 'На твой сайт нужно такое объявление. Его пример есть на getbootstrap.com.', q: 'В каком разделе сайта ты найдёшь пример Alert?', opts: ['Utilities', 'Components', 'Getting started', 'Customize'],
      ok: 'Отлично! Готовые детали — Alert, Button, Card — лежат в разделе Components. Пример копируют оттуда.', hint: 'Alert — готовая деталь сайта, то есть компонент. Есть ли в меню похожее название?', alt: 'Страница с жёлтым объявлением' },
    en: { ctx: 'Your site needs an alert like this. Its example is on getbootstrap.com.', q: 'In which section of the site will you find the Alert example?', opts: ['Utilities', 'Components', 'Getting started', 'Customize'],
      ok: 'Great! Ready-made parts like Alert, Button and Card live in Components. You copy the example from there.', hint: 'Alert is a ready-made part of a site, a component. Is there a similar name in the menu?', alt: 'A page with a yellow alert' } },
  { id: 'bootstrap-01q2t2', target: 'bootstrap-01q2', ptype: 'Bootstrap', tag: 'theme', correct: 2, mono: true,
    vis: (L) => { const T = aqL(L); const body = [b1H1(T), b1Alert(T, 'alert alert-warning')]; return <WqVis code={b1Doc([B1_LINK], body)} html={body.join('\n')} bs={BS_CSS} mark={[6]} />; },
    uz: { ctx: "Eski misoldan olingan e'lon sariq bo'lishi kerak edi, lekin oddiy rangda chiqdi.", q: "class ichida alert-warning o'rniga nima yoziladi?", opts: ['alert-yellow', 'warning-alert', 'theme-warning', 'color-warning'],
      ok: "To'ppa-to'g'ri! alert-warning eski misollarda uchraydi, bu beshinchi versiyaning nomi. Oltinchisida rangni theme-warning beradi.", hint: "Ramka bor, demak, Bootstrap ulangan. Rang so'zi esa eski. Saytdagi Variants bo'limida rang so'zlari qanday boshlanardi?", alt: "Rangi chiqmagan e'lon va uning kodi" },
    ru: { ctx: 'Объявление из старого примера должно было стать жёлтым, но осталось обычного цвета.', q: 'Что пишется в class вместо alert-warning?', opts: ['alert-yellow', 'warning-alert', 'theme-warning', 'color-warning'],
      ok: 'Верно! alert-warning встречается в старых примерах — это имя пятой версии. В шестой цвет даёт theme-warning.', hint: 'Рамка есть — значит, Bootstrap подключён. А слово цвета старое. С чего начинались слова цвета в разделе Variants?', alt: 'Объявление без цвета и его код' },
    en: { ctx: 'An alert from an old example should be yellow, but it came out in the default color.', q: 'What goes in class instead of alert-warning?', opts: ['alert-yellow', 'warning-alert', 'theme-warning', 'color-warning'],
      ok: 'Right! alert-warning shows up in old examples: it’s a version 5 name. In version 6 the color comes from theme-warning.', hint: 'There’s a border, so Bootstrap is connected. The color word is old, though. How did color words start in Variants?', alt: 'An alert with no color and its code' } },
  { id: 'bootstrap-01q2t3', target: 'bootstrap-01q2', ptype: 'Bootstrap', tag: 'cdn', correct: 3,
    vis: (L) => { const T = aqL(L); const body = [b1Alert(T, 'alert theme-success')]; return <WqVis code={b1Doc(['<link href="…/npm/boostrap@6.0.0-alpha.1/…" rel="stylesheet">'], body)} html={body.join('\n')} mark={[2]} />; },
    uz: { ctx: 'link qatori head ichida turibdi, lekin sahifa baribir oddiy.', q: 'Bootstrap nimaga ishlamadi?', opts: ['link body ichida turishi kerak', 'rel="stylesheet" bu yerda ortiqcha', "class so'zlari katta harfda emas", 'Manzilda bitta harf tushib qolgan'],
      ok: "Xuddi shunday! boostrap so'zida t harfi yo'q, brauzer bunday faylni topolmaydi. Shuning uchun qatorni qo'lda yozmay, saytdan nusxalaymiz.", hint: "Belgilangan qatordagi manzilni harfma-harf o'qing. Paket nomi to'g'ri yozilganmi?", alt: 'Manzili buzilgan link qatori va oddiy sahifa' },
    ru: { ctx: 'Строка link стоит в head, но страница всё равно обычная.', q: 'Почему Bootstrap не сработал?', opts: ['link должна стоять в body', 'rel="stylesheet" тут лишний', 'class написан не с большой буквы', 'В адресе пропала одна буква'],
      ok: 'Именно! В boostrap нет буквы t — браузер не находит такой файл. Поэтому строку копируют с сайта, а не набирают руками.', hint: 'Прочитайте адрес в выделенной строке по буквам. Имя пакета написано верно?', alt: 'Строка link с ошибкой в адресе и обычная страница' },
    en: { ctx: 'The link line is in head, but the page is still plain.', q: 'Why didn’t Bootstrap work?', opts: ['link must be in body, not in head', 'rel="stylesheet" is extra here', 'the alert class words aren’t capitalized', 'A letter is missing in the address'],
      ok: 'Exactly! boostrap is missing a t, so the browser can’t find the file. That’s why we copy the line from the site instead of typing it.', hint: 'Read the address in the marked line letter by letter. Is the package name spelled right?', alt: 'A link line with a typo in the address and a plain page' } },
  { id: 'bootstrap-01q2t4', target: 'bootstrap-01q2', ptype: 'Bootstrap', tag: 'alert', correct: 0, mono: true,
    vis: (L) => { const T = aqL(L); return <WqVis code={`<div class="___ theme-success" role="alert">\n  ${b1Text(T)}\n</div>`} html={b1Alert(T, 'alert theme-success')} bs={BS_CSS} mark={[1]} />; },
    uz: { ctx: "E'lon sahifadagidek yashil kartochka bo'lishi kerak. Rang so'zi allaqachon yozilgan.", q: "Bo'sh joyga qaysi so'z yoziladi?", opts: ['alert', 'alert-success', 'theme-alert', 'alert-box'],
      ok: "Qoyil! alert e'lonning o'zini chizadi: ramka, ichki joy, burchaklar. theme-success esa faqat rangini tanlaydi.", hint: "class ichida ikkita so'z bo'ladi: biri e'lonning o'zi, biri rangi. Rang bor. Saytdagi namunada birinchi so'z qanaqa edi?", alt: "Birinchi so'zi bo'sh e'lon kodi va yashil e'lon" },
    ru: { ctx: 'Объявление должно стать зелёной карточкой, как на странице. Слово цвета уже есть.', q: 'Какое слово пишется на пустое место?', opts: ['alert', 'alert-success', 'theme-alert', 'alert-box'],
      ok: 'Здорово! alert рисует само объявление: рамку, место внутри, углы. А theme-success только выбирает цвет.', hint: 'В class два слова: само объявление и его цвет. Цвет есть. Каким было первое слово в примере на сайте?', alt: 'Код объявления с пустым первым словом и зелёное объявление' },
    en: { ctx: 'The alert should become a green card, like on the page. The color word is already there.', q: 'Which word goes in the empty spot?', opts: ['alert', 'alert-success', 'theme-alert', 'alert-box'],
      ok: 'Nice work! alert draws the notice itself: border, inner space, corners. theme-success only picks its color.', hint: 'class has two words: the alert itself and its color. The color is there. What was the first word in the site example?', alt: 'Alert code with an empty first word and a green alert' } },
  { id: 'bootstrap-01q2t5', target: 'bootstrap-01q2', ptype: 'Bootstrap', tag: 'copy', correct: 1,
    vis: () => <WqVis code={'<div class="alert theme-primary" role="alert">\n  <p>A simple primary alert!</p>\n</div>'} html={'<div class="alert theme-primary" role="alert"><p>A simple primary alert!</p></div>'} bs={BS_CSS} mark={[2]} />,
    uz: { ctx: "Alert namunasi saytdan nusxalandi, link head ichida turibdi. Endi e'lonni o'zimizniki qilamiz.", q: "Nimani o'z so'zlaringiz bilan bemalol almashtirasiz?", opts: ["class ichidagi alert so'zini", 'p tegi ichidagi matnni', 'theme-primary o\'rniga theme-super', 'link qatoridagi manzilni'],
      ok: "Ofarin! Matn sizniki, uni xohlaganingizcha yozasiz. Rang so'zini esa faqat Variants ro'yxatidan olasiz, link qatori saytdagidek qoladi.", hint: "Qaysi qism almashsa, Bootstrap uni tanimay qoladi? Qaysi qism esa faqat odamlar uchun yozilgan?", alt: "Saytdan nusxalangan ko'k e'lon va uning kodi" },
    ru: { ctx: 'Пример Alert скопирован с сайта, link стоит в head. Теперь делаем объявление своим.', q: 'Что можно смело менять своими словами?', opts: ['слово alert в class', 'текст внутри тега p', 'theme-primary на theme-super', 'адрес в строке link'],
      ok: 'Так держать! Текст твой, пиши что хочешь. А слово цвета — только из списка Variants, link — как на сайте.', hint: 'Что Bootstrap перестанет узнавать, если это поменять? А что написано только для людей?', alt: 'Синее объявление, скопированное с сайта, и его код' },
    en: { ctx: 'The Alert example is copied from the site, and link is in head. Now we make the alert ours.', q: 'What can you freely change to your own words?', opts: ['the word alert in class', 'the text inside the p tag', 'theme-primary to theme-super', 'the address in the link line'],
      ok: 'Spot on! The text is yours, write anything. The color word comes only from the Variants list, and link stays as on the site.', hint: 'What would Bootstrap stop recognizing if you changed it? And what is written just for people?', alt: 'A blue alert copied from the site and its code' } }
];
