// =============================================================================
// ТЕСТЫ К УРОКУ 4 «Цвет текста и фона: fg-* и bg-*» (часть 2 урока Bootstrap 2 «Цвета и кнопки», 30.11.2026) — 5 вопросов.
// Тема части: цвет текста — fg-* (text-* — имя версии 5), фон — bg-*; оба слова — на сайте в Utilities (страницы Colors и
// Background); имена цветов одни для всех вещей (theme-accent у кнопки → fg-accent у текста); theme само фон не даёт.
// Вопросы 1 (fg-danger) и 2 (что сделал bg-warning) — прежние из l02.jsx (t3 и t4), 3 (раздел Utilities),
// 4 (fg и bg вместе) и 5 (одна семья слов: fg-accent) — новые.
// Верные ответы: C, B, D, B, A. Страница — честная (bs={BS_CSS}). Апостроф — ASCII «'».
// =============================================================================
const SLUG = 'cveta-i-knopki';
const b2Btn = (T) => T('Yozilish', 'Записаться', 'Sign up');
const b2Title = (T) => T("Robot to'garagi", 'Кружок роботов', 'Robot club');
const b2H1 = (T, cls) => `<h1${cls ? ` class="${cls}"` : ''}>${b2Title(T)}</h1>`;
const b2Few = (T) => T('Joylar kam!', 'Мест мало!', 'Few places left!');
const QS = [
  { id: 'bootstrap-02q2t1', target: 'bootstrap-02q2', ptype: 'Bootstrap', tag: 'fg', correct: 2, mono: true,
    vis: (L) => { const T = aqL(L); return <WqVis code={`<h1 class="___">\n  ${b2Title(T)}\n</h1>`} html={b2H1(T, 'fg-danger')} bs={BS_CSS} mark={[1]} />; },
    uz: { ctx: "Sarlavha harflari sahifadagidek qizil bo'lishi kerak.", q: "Bo'sh joyga qaysi so'z yoziladi?", opts: ['text-danger', 'bg-danger', 'fg-danger', 'theme-red'],
      ok: "Xuddi shunday! Matn rangi fg bilan boshlanadi: fg-danger — qizil harflar. text-danger esa eski misollarda uchraydi.", hint: "Bu yerda fon emas, harflarning rangi kerak. Darsda matn rangi qaysi qisqa so'z bilan boshlanardi?", alt: "class qismi bo'sh sarlavha va qizil sarlavha" },
    ru: { ctx: 'Буквы заголовка должны стать красными, как на странице.', q: 'Какое слово пишется на пустое место?', opts: ['text-danger', 'bg-danger', 'fg-danger', 'theme-red'],
      ok: 'Именно! Цвет текста начинается с fg: fg-danger — красные буквы. А text-danger встречается в старых примерах.', hint: 'Здесь нужен не фон, а цвет букв. С какого короткого слова в уроке начинался цвет текста?', alt: 'Заголовок с пустым class и красный заголовок' },
    en: { ctx: 'The heading letters should turn red, like on the page.', q: 'Which word goes in the empty spot?', opts: ['text-danger', 'bg-danger', 'fg-danger', 'theme-red'],
      ok: 'Exactly! Text color starts with fg: fg-danger means red letters. text-danger shows up in old examples.', hint: 'We need the color of the letters, not the background. Which short word started text colors in the lesson?', alt: 'A heading with an empty class and a red heading' } },
  { id: 'bootstrap-02q2t2', target: 'bootstrap-02q2', ptype: 'Bootstrap', tag: 'bg', correct: 1,
    vis: (L) => { const T = aqL(L); const src = `${b2H1(T)}\n<p class="bg-warning">${T("Mashg'ulot shanba kuni", 'Занятие в субботу', 'Class is on Saturday')}</p>`; return <WqVis code={src} html={src} bs={BS_CSS} mark={[2]} />; },
    uz: { ctx: 'Abzasga bg-warning yozildi.', q: "Bu so'z abzasda nimani o'zgartirdi?", opts: ["Harflarning o'zini sariq rangga bo'yadi", 'Abzasning fonini sariq qildi', 'Abzas atrofiga sariq chegara chizdi', 'Harflarni qalin va kattaroq qildi'],
      ok: "Juda zo'r! bg — background, ya'ni fon degani. bg-warning abzas ortini sariq qiladi, harflar esa o'z rangida qoladi.", hint: "Sahifaga qarang: sariq rang qayerda — harflardami yoki ularning ortidami? bg so'zi nimaning qisqartmasi?", alt: 'Foni sariq abzas va uning kodi' },
    ru: { ctx: 'Абзацу написали bg-warning.', q: 'Что это слово изменило у абзаца?', opts: ['Покрасило буквы в жёлтый цвет', 'Сделало жёлтым фон за абзацем', 'Нарисовало жёлтую рамку вокруг', 'Сделало буквы жирными и крупнее'],
      ok: 'Отлично! bg — background, то есть фон. bg-warning делает жёлтым фон, а буквы остаются своего цвета.', hint: 'Посмотри на страницу: где жёлтый — в буквах или за ними? Сокращением какого слова является bg?', alt: 'Абзац с жёлтым фоном и его код' },
    en: { ctx: 'The paragraph got bg-warning.', q: 'What did this word change in the paragraph?', opts: ['It painted the letters yellow', 'It made the background yellow', 'It drew a yellow border around it', 'It made the letters bold and bigger'],
      ok: 'Great! bg stands for background. bg-warning makes the background yellow, and the letters keep their color.', hint: 'Look at the page: where is the yellow — in the letters or behind them? What word is bg short for?', alt: 'A paragraph with a yellow background and its code' } },
  { id: 'bootstrap-02q2t3', target: 'bootstrap-02q2', ptype: 'Bootstrap', tag: 'docs', correct: 3, mono: true,
    vis: (L) => { const T = aqL(L); return <WqVis html={`${b2H1(T, 'fg-success')}\n<p class="bg-warning">${T("Mashg'ulot shanba kuni", 'Занятие в субботу', 'Class is on Saturday')}</p>`} bs={BS_CSS} />; },
    uz: { ctx: "Yashil harflar va sariq fon so'zlari getbootstrap.com saytida bor.", q: "Saytning qaysi bo'limida ularni topasiz?", opts: ['Components', 'Getting started', 'Layout', 'Utilities'],
      ok: "Topdingiz! Ular Utilities ichida turadi: fg so'zlari Colors sahifasida, bg so'zlari Background sahifasida.", hint: "Tayyor qismlar Components ichida. Rang so'zlari esa yordamchi so'zlar. Ular qaysi bo'limda?", alt: 'Yashil sarlavha va sariq fonli abzas' },
    ru: { ctx: 'Слова для зелёных букв и жёлтого фона есть на getbootstrap.com.', q: 'В каком разделе сайта ты их найдёшь?', opts: ['Components', 'Getting started', 'Layout', 'Utilities'],
      ok: 'Точно! Это Utilities: на странице Colors — слова fg, на Background — bg.', hint: 'Готовые детали — в Components. А слова цвета — слова-помощники. В каком они разделе?', alt: 'Зелёный заголовок и абзац на жёлтом фоне' },
    en: { ctx: 'The words for green letters and a yellow background are on getbootstrap.com.', q: 'In which section of the site will you find them?', opts: ['Components', 'Getting started', 'Layout', 'Utilities'],
      ok: 'Got it! It’s Utilities: the Colors page has fg words, Background has bg.', hint: 'Ready-made parts are in Components. Color words are helper words. Which section holds those?', alt: 'A green heading and a paragraph on a yellow background' } },
  { id: 'bootstrap-02q2t4', target: 'bootstrap-02q2', ptype: 'Bootstrap', tag: 'fg-bg', correct: 1, mono: true,
    vis: (L) => { const T = aqL(L); return <WqVis code={`<p class="___">\n  ${b2Few(T)}\n</p>`} html={`<p class="fg-danger bg-warning">${b2Few(T)}</p>`} bs={BS_CSS} mark={[1]} />; },
    uz: { ctx: "Abzas sahifadagidek bo'lsin: harflari qizil, foni sariq.", q: "Bo'sh joyga nima yoziladi?", opts: ['fg-warning bg-danger', 'fg-danger bg-warning', 'text-danger bg-warning', 'fg-danger theme-warning'],
      ok: "Qoyil! fg-danger harflarni qizil qiladi, bg-warning esa ortini sariq qiladi. Ikkala so'z bitta class ichida turadi.", hint: "Ikkita so'z kerak: biri harflar uchun, biri fon uchun. Qaysi biri qaysi rangda bo'lishi kerak?", alt: "class qismi bo'sh abzas va sariq fonli qizil yozuv" },
    ru: { ctx: 'Абзац должен стать как на странице: красные буквы на жёлтом фоне.', q: 'Что пишется на пустое место?', opts: ['fg-warning bg-danger', 'fg-danger bg-warning', 'text-danger bg-warning', 'fg-danger theme-warning'],
      ok: 'Здорово! fg-danger красит буквы в красный, а bg-warning — фон в жёлтый. Оба слова стоят в одном class.', hint: 'Нужно два слова: одно для букв, другое для фона. Какое из них какого цвета?', alt: 'Абзац с пустым class и красная надпись на жёлтом фоне' },
    en: { ctx: 'The paragraph should look like the one on the page: red letters on a yellow background.', q: 'What goes in the empty spot?', opts: ['fg-warning bg-danger', 'fg-danger bg-warning', 'text-danger bg-warning', 'fg-danger theme-warning'],
      ok: 'Nice work! fg-danger makes the letters red, and bg-warning makes the background yellow. Both sit in one class.', hint: 'You need two words: one for the letters, one for the background. Which color goes where?', alt: 'A paragraph with an empty class and red text on a yellow background' } },
  { id: 'bootstrap-02q2t5', target: 'bootstrap-02q2', ptype: 'Bootstrap', tag: 'family', correct: 0, mono: true,
    vis: (L) => { const T = aqL(L); const al = `<div class="alert theme-accent" role="alert">${b2Few(T)}</div>`; const bt = `<button class="btn-solid theme-accent">${b2Btn(T)}</button>`;
      return <WqVis code={`<h1 class="___">${b2Title(T)}</h1>\n${al}\n${bt}`} html={`${b2H1(T)}\n${al}\n${bt}`} bs={BS_CSS} mark={[1]} />; },
    uz: { ctx: "E'lon va tugmada theme-accent turibdi, bu binafsha rang. Sarlavha harflari ham shu rangda bo'lsin.", q: "h1 tegidagi class ichiga nima yoziladi?", opts: ['fg-accent', 'fg-purple', 'text-accent', 'theme-accent'],
      ok: "Ofarin! Rang nomi o'sha-o'sha — accent, faqat harflar uchun oldiga fg qo'shiladi. Hammasi bitta oilaning so'zlari!", hint: "theme tugma va e'lonning rangini tanlaydi. Harflar rangi qaysi qisqa so'z bilan boshlanadi? Rang nomi-chi?", alt: "Binafsha e'lon va tugma, sarlavhasi oddiy sahifa" },
    ru: { ctx: 'У объявления и кнопки theme-accent, то есть фиолетовый. Пусть буквы заголовка будут того же цвета.', q: 'Что пишется в class у тега h1?', opts: ['fg-accent', 'fg-purple', 'text-accent', 'theme-accent'],
      ok: 'Так держать! Имя цвета то же — accent, только для букв впереди fg. Это одна семья слов!', hint: 'theme выбирает цвет у кнопки и объявления. С какого слова начинается цвет букв? А имя цвета?', alt: 'Фиолетовые объявление и кнопка, обычный заголовок' },
    en: { ctx: 'The alert and the button use theme-accent, which is purple. Make the heading letters the same color.', q: 'What goes in the h1 class?', opts: ['fg-accent', 'fg-purple', 'text-accent', 'theme-accent'],
      ok: 'Spot on! The color name stays accent, and for letters it gets fg in front. It’s one family of words!', hint: 'theme picks the color of buttons and alerts. Which word starts a letter color? And the color name?', alt: 'A purple alert and button, and a plain heading' } }
];
