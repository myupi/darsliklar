// =============================================================================
// ТЕСТЫ К УРОКУ 10 КУРСА CSS «Жирность, выравнивание и подчёркивание» (часть 2 урока 5 «Текст и шрифты», 29.11.2026) — 5 вопросов.
// Тема части: font-weight (bold, normal), text-decoration (underline, line-through, none), text-align (left, center, right).
// Вопросы 1 (font-weight для жирного), 3 (черта под ссылкой убирается none) и 5 (по центру — center, middle не работает) —
// прежние из l05.jsx (№ 4, № 3, № 2), 2 (что зачеркнуло цену) и 4 («font-weight: center») — новые.
// Из части 1 здесь только font-size как привычное слово; font-family не спрашивается. Верные ответы: C, B, A, C, D.
// Апостроф — только ASCII «'». Картинка — код и/или честная страница (WqVis).
// =============================================================================
const SLUG = 'tekst-i-shrifty';
const QS = [
  { id: 'css-05q2t1', target: 'css-05q2', ptype: 'CSS', tag: 'font-weight', correct: 2, mono: true,
    vis: () => <WqVis code={`p {\n  ___: bold;\n}`} file="style.css" mark={[2]} />,
    uz: { ctx: "Abzas harflari qalin bo'lishi kerak.", q: "Bo'sh joyga qaysi xususiyat yoziladi?", opts: ['font-size', 'text-decoration', 'font-weight', 'font-bold'],
      ok: "Juda zo'r! font-weight harflarning qalinligini belgilaydi: bold — qalin, normal — oddiy.", hint: "Qalinlikni o'lcham ham, chiziq ham o'zgartirmaydi. Darsda oddiy va qalin harflarni qaysi xususiyat almashtirgan edi?", alt: "Xususiyati bo'sh qolgan p qoidasi" },
    ru: { ctx: 'Буквы абзаца должны быть жирными.', q: 'Какое свойство пишется на пустое место?', opts: ['font-size', 'text-decoration', 'font-weight', 'font-bold'],
      ok: 'Отлично! font-weight задаёт толщину букв: bold — жирный, normal — обычный.', hint: 'Толщину не меняют ни размер, ни черта. Какое свойство на уроке переключало обычные и жирные буквы?', alt: 'Правило p с пустым свойством' },
    en: { ctx: 'The paragraph letters should be bold.', q: 'Which property goes in the empty spot?', opts: ['font-size', 'text-decoration', 'font-weight', 'font-bold'],
      ok: 'Great! font-weight sets letter thickness: bold is thick, normal is regular.', hint: 'Neither size nor lines change thickness. Which property in the lesson switched between regular and bold letters?', alt: 'A p rule with an empty property' } },
  { id: 'css-05q2t2', target: 'css-05q2', ptype: 'CSS', tag: 'line-through', correct: 1, mono: true,
    vis: (L) => { const T = aqL(L); return <WqVis html={`<p>${T('Eski narx', 'Старая цена', 'Old price')}: <span class="eski">50 000</span></p><p>${T('Yangi narx', 'Новая цена', 'New price')}: 35 000</p>`} css={`p{font-size:22px;margin:8px 0}.eski{text-decoration:line-through}`} />; },
    uz: { ctx: "Kodining do'kon sahifasida eski narx chizilgan.", q: "Narxni qaysi xususiyat chizdi?", opts: ['font-weight', 'text-decoration', 'font-decoration', 'text-align'],
      ok: "To'ppa-to'g'ri! Chiziqni text-decoration beradi: underline tagiga, line-through o'rtasiga chizadi.", hint: "Qalinlik va joy o'zgarmagan: so'z ustidan chiziq o'tgan. Chiziqni qaysi xususiyat chizadi?", alt: "Eski narxi chizib qo'yilgan sahifa" },
    ru: { ctx: 'Магазин Коди: старая цена перечёркнута.', q: 'Какое свойство перечеркнуло цену?', opts: ['font-weight', 'text-decoration', 'font-decoration', 'text-align'],
      ok: 'Верно! Черту задаёт text-decoration: underline рисует её под словом, а line-through — посередине.', hint: 'Толщина и положение те же: через слово прошла черта. Какое свойство рисует черту?', alt: 'Страница с перечёркнутой старой ценой' },
    en: { ctx: 'Kodi’s shop page: the old price is crossed out.', q: 'Which property crossed it out?', opts: ['font-weight', 'text-decoration', 'font-decoration', 'text-align'],
      ok: 'Right! The line comes from text-decoration: underline goes under the word, line-through crosses it out.', hint: 'The thickness and position are the same: a line runs through the word. Which property draws lines?', alt: 'A page with the old price crossed out' } },
  { id: 'css-05q2t3', target: 'css-05q2', ptype: 'CSS', tag: 'text-decoration', correct: 0, mono: true,
    vis: (L) => { const T = aqL(L); const src = `<h1>${T('Kodi blogi', 'Блог Коди', 'Kodi blog')}</h1>\n<a href="#">${T('Hammasini o\'qish', 'Читать всё', 'Read more')}</a>`; return <WqVis code={src} html={src} mark={[2]} />; },
    uz: { ctx: "Havolaning tagidagi chiziqni olib tashlash kerak.", q: "Qaysi qoida yoziladi?", opts: ['a { text-decoration: none; }', 'a { font-weight: none; }', 'a { text-decoration: underline; }', 'a { text-align: none; }'],
      ok: "Topdingiz! Chiziqni text-decoration boshqaradi, none esa uni olib tashlaydi.", hint: "Tagidagi chiziqni qaysi xususiyat chizadi? underline chiziq qo'yadi. Chiziqni olib tashlash uchun qaysi so'z kerak?", alt: "Tagi chizilgan havola" },
    ru: { ctx: 'У ссылки нужно убрать черту снизу.', q: 'Какое правило написать?', opts: ['a { text-decoration: none; }', 'a { font-weight: none; }', 'a { text-decoration: underline; }', 'a { text-align: none; }'],
      ok: 'Точно! Черту задаёт text-decoration, а none её убирает.', hint: 'Какое свойство рисует черту снизу? underline ставит черту, а чтобы убрать?', alt: 'Подчёркнутая ссылка' },
    en: { ctx: 'The line under the link has to go.', q: 'Which rule do we write?', opts: ['a { text-decoration: none; }', 'a { font-weight: none; }', 'a { text-decoration: underline; }', 'a { text-align: none; }'],
      ok: 'Got it! The line comes from text-decoration, and none removes it.', hint: 'Which property draws the line underneath? underline adds it — and to remove it?', alt: 'An underlined link' } },
  { id: 'css-05q2t4', target: 'css-05q2', ptype: 'CSS', tag: 'text-align', correct: 2,
    vis: (L) => { const T = aqL(L); return <WqVis file="style.css" code={`h1 {\n  font-weight: center;\n}`} mark={[2]}
      html={`<h1>${T('Kodining blogi', 'Блог Коди', 'Kodi’s blog')}</h1>`} css={`h1{font-weight:center}`} />; },
    uz: { ctx: "Sarlavha o'rtaga o'tmadi, chap chetda qoldi.", q: "Nimaga o'rtaga o'tmadi?", opts: ["center emas, middle so'zi kerak edi", "center qo'shtirnoqda bo'lishi kerak", "font-weight qalinlik beradi, joy emas", "center qiymatiga px qo'shish kerak"],
      ok: "Ana, topdingiz! Joyni text-align o'zgartiradi, font-weight esa harflar qalinligini boshqaradi.", hint: "weight so'zi nimaga ishora qiladi? Sarlavha joyini qaysi xususiyat o'zgartiradi?", alt: "Chap chetda qolgan sarlavha" },
    ru: { ctx: 'Заголовок остался слева, а не по центру.', q: 'Почему он не встал по центру?', opts: ['Надо писать не center, а middle', 'center нужно взять в кавычки', 'font-weight — толщина, не место', 'К center надо дописать единицу px'],
      ok: 'Так и есть! Место заголовка меняет text-align, а font-weight управляет толщиной букв.', hint: 'На что намекает слово weight в названии? Какое свойство меняет место заголовка?', alt: 'Заголовок, оставшийся у левого края' },
    en: { ctx: 'The heading stayed left instead of centered.', q: 'Why didn’t it move to the center?', opts: ['It should say middle, not center', 'The word center has to be in quotes', 'font-weight sets thickness, not place', 'center needs the unit px after it'],
      ok: 'You got it! text-align changes where the heading stands, font-weight controls letter thickness.', hint: 'What does the word weight hint at? Which property changes where the heading stands?', alt: 'A heading that stayed at the left edge' } },
  { id: 'css-05q2t5', target: 'css-05q2', ptype: 'CSS', tag: 'text-align', correct: 3, mono: true,
    vis: () => <WqVis code={`h1 {\n  text-align: ___;\n}`} file="style.css" mark={[2]} />,
    uz: { ctx: "Sarlavha sahifaning o'rtasida turishi kerak.", q: "Bo'sh joyga qaysi qiymat yoziladi?", opts: ['middle', 'left', 'right', 'center'],
      ok: "Qoyil! O'rtaga qo'yish uchun center yoziladi. middle so'zini esa brauzer tushunmaydi.", hint: "Chapga — left, o'ngga — right. O'rtaga qo'yish uchun inglizcha qaysi so'z kerak?", alt: "Qiymati bo'sh qolgan text-align qoidasi" },
    ru: { ctx: 'Заголовок должен стоять по центру страницы.', q: 'Какое значение пишется на пустое место?', opts: ['middle', 'left', 'right', 'center'],
      ok: 'Здорово! По центру ставит center. middle браузер не понимает.', hint: 'Влево — left, вправо — right. Какое английское слово ставит по центру?', alt: 'Правило text-align с пустым значением' },
    en: { ctx: 'The heading should be in the middle of the page.', q: 'Which value goes in the empty spot?', opts: ['middle', 'left', 'right', 'center'],
      ok: 'Nice work! center puts it in the middle. The browser doesn’t understand middle.', hint: 'Left is left, right is right. Which English word puts text in the middle?', alt: 'A text-align rule with an empty value' } }
];
