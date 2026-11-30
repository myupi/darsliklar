// =============================================================================
// ТЕСТЫ К УРОКУ 7 «Цвет и картинка на фоне» (часть 1 урока CSS 4 «Фон», 29.11.2026) — 5 вопросов.
// Тема части: background-color красит фон за элементом (body, h1, p; буквы красит color), selector решает, что покрасить,
// background-image: url("файл") — имя файла внутри url и скобок, без url браузер выбрасывает запись.
// Повтор (no-repeat), размер (cover) и запасной цвет — часть 2, здесь их нет.
// Вопросы 1 (что покрасил background-color) и 4 (url для fon.png) — прежние из l04.jsx (№1 и №2), 2, 3 и 5 — новые.
// Верные ответы: D, B, A, C, D. Апостроф — только ASCII «'». Файлы фона — из WQ_FILES (tog.png).
// =============================================================================
const SLUG = 'fon';
// Короткая страница: style и теги — один и тот же текст для редактора и для честного браузера.
const c4Mini = (css, body) => `<style>\n${css.split('\n').map((l) => '  ' + l).join('\n')}\n</style>\n${body}`;
const QS = [
  { id: 'css-04q1t1', target: 'css-04q1', ptype: 'CSS', tag: 'background-color', correct: 3,
    vis: (L) => { const T = aqL(L); const src = c4Mini('h1 { background-color: yellow; }', `<h1>${T('Futbol klubi', 'Футбольный клуб', 'Football club')}</h1>\n<p>${T('Har shanba o\'yin bor.', 'Игра каждую субботу.', 'A match every Saturday.')}</p>`); return <WqVis code={src} html={src} mark={[2]} />; },
    uz: { ctx: "Kod va uning natijasiga qarang.", q: "background-color nimani bo'yadi?", opts: ['Sarlavhaning harflarini', 'Butun sahifaning fonini', 'Faqat abzasning matnini', 'Sarlavhaning fonini'],
      ok: "To'ppa-to'g'ri! background-color harflar orqasidagi fonni bo'yaydi. Harflar rangini esa color beradi.", hint: "Sariq rang qayerda turibdi: harflarning o'zidami yoki ularning orqasidami?", alt: "Sariq fonli sarlavha va qoida" },
    ru: { ctx: 'Посмотри на код и на результат.', q: 'Что покрасил background-color?', opts: ['Буквы заголовка', 'Весь фон страницы', 'Только текст абзаца', 'Фон заголовка'],
      ok: 'Верно! background-color красит фон за буквами. А цвет самих букв задаёт color.', hint: 'Где виден жёлтый: на самих буквах или за ними?', alt: 'Заголовок с жёлтым фоном и правило' },
    en: { ctx: 'Look at the code and its result.', q: 'What did background-color paint?', opts: ['The heading letters', 'The page background', 'Only the paragraph text', 'The heading background'],
      ok: 'Right! background-color paints the background behind the letters. The letter color comes from color.', hint: 'Where is the yellow: on the letters themselves or behind them?', alt: 'A heading with a yellow background and the rule' } },
  { id: 'css-04q1t2', target: 'css-04q1', ptype: 'CSS', tag: 'selektor', correct: 1, mono: true,
    vis: (L) => { const T = aqL(L); return <WqVis
      html={`<h1>${T('Futbol klubi', 'Футбольный клуб', 'Football club')}</h1>\n<p>${T('Har shanba o\'yin bor.', 'Игра каждую субботу.', 'A match every Saturday.')}</p>`}
      css={`p{background-color:lightgreen}`} />; },
    uz: { ctx: "Sahifaga qarang.", q: "Qaysi qoida sahifani shunday qilgan?",
      opts: ['h1 { background-color: lightgreen; }', 'p { background-color: lightgreen; }', 'p { color: lightgreen; }', 'body { background-color: lightgreen; }'],
      ok: "Topdingiz! Fon qaysi elementga berilishini selektor hal qiladi: bu yerda p yozilgan, shuning uchun yashil faqat abzas orqasida turibdi.", hint: "Rangli joy qaysi narsaning orqasida turibdi: sarlavhaningmi yoki abzasningmi? Qoida shu narsani tanlashi kerak.", alt: "Faqat abzas orqasi yashil bo'lgan sahifa" },
    ru: { ctx: 'Посмотри на страницу.', q: 'Какое правило сделало такую страницу?',
      opts: ['h1 { background-color: lightgreen; }', 'p { background-color: lightgreen; }', 'p { color: lightgreen; }', 'body { background-color: lightgreen; }'],
      ok: 'Точно! Фон красит то, что выбрал селектор: здесь p, поэтому зелёный только за абзацем.', hint: 'За чем стоит цветная полоса: за заголовком или за абзацем? Именно это и должен выбрать селектор.', alt: 'Страница, где зелёный только за абзацем' },
    en: { ctx: 'Look at the page.', q: 'Which rule made it look like this?',
      opts: ['h1 { background-color: lightgreen; }', 'p { background-color: lightgreen; }', 'p { color: lightgreen; }', 'body { background-color: lightgreen; }'],
      ok: 'Exactly! The selector decides what gets the background: here it is p, so only the paragraph has green behind it.', hint: 'What does the colored strip sit behind: the heading or the paragraph? That is what the selector must pick.', alt: 'A page where only the paragraph has a green background' } },
  { id: 'css-04q1t3', target: 'css-04q1', ptype: 'CSS', tag: 'rang-yoki-rasm', correct: 0, mono: true,
    vis: () => <WqVis code={c4Mini('body {\n  ___\n}', '')} mark={[3]} />,
    uz: { ctx: "Sahifa foni och ko'k bo'lishi kerak, rasm esa kerak emas.", q: "Bo'sh joyga qaysi qator yoziladi?",
      opts: ['background-color: lightblue;', 'background-image: lightblue;', 'background-image: url("lightblue");', 'color: lightblue;'],
      ok: "Ajoyib! Fonga rang background-color orqali beriladi. background-image esa rasm uchun: unga url va fayl nomi kerak.", hint: "Fon rangi bilan fon rasmi bir xil xususiyat emas. Qiymatda rang nomi turibdimi yoki fayl nomi?", alt: "Fon qatori bo'sh qolgan body qoidasi" },
    ru: { ctx: 'Фон страницы должен стать светло-голубым, без картинки.', q: 'Какая строка пишется на пустое место?',
      opts: ['background-color: lightblue;', 'background-image: lightblue;', 'background-image: url("lightblue");', 'color: lightblue;'],
      ok: 'Отлично! Цвет фону даёт background-color. А background-image — для картинки: ей нужны url и имя файла.', hint: 'Цвет фона и картинка фона — разные свойства. Что стоит в значении: название цвета или имя файла?', alt: 'Правило body с пустой строкой фона' },
    en: { ctx: 'The page background should be light blue, with no picture.', q: 'Which line goes in the empty spot?',
      opts: ['background-color: lightblue;', 'background-image: lightblue;', 'background-image: url("lightblue");', 'color: lightblue;'],
      ok: 'Great! A color goes to the background with background-color. background-image is for a picture: it needs url and a file name.', hint: 'A background color and a background picture are different properties. What is in the value: a color name or a file name?', alt: 'A body rule with an empty background line' } },
  { id: 'css-04q1t4', target: 'css-04q1', ptype: 'CSS', tag: 'url', correct: 2, mono: true,
    vis: () => <WqVis code={c4Mini('body {\n  background-image: ___;\n}', '')} mark={[3]} />,
    uz: { ctx: "Sahifa fonida fon.png rasmi turishi kerak.", q: "Bo'sh joyga nima yoziladi?", opts: ['"fon.png"', 'url(fon)', 'url("fon.png")', 'src("fon.png")'],
      ok: "Qoyil! Fon rasmi url(...) ichida yoziladi, fayl nomi esa to'liq, .png bilan birga.", hint: "HTML kodida fayl nomi img tegining src atributiga yozilgan edi. CSS kodida fayl nomini qaysi so'z va qavslar o'rab turadi? Nom to'liqmi?", alt: "Fon rasmi bo'sh qolgan body qoidasi" },
    ru: { ctx: 'На фоне страницы должна быть картинка fon.png.', q: 'Что пишется на пустое место?', opts: ['"fon.png"', 'url(fon)', 'url("fon.png")', 'src("fon.png")'],
      ok: 'Здорово! Картинка фона пишется внутри слова url и скобок, а имя файла — полностью, вместе с .png.', hint: 'src был для img в HTML. Какое слово со скобками обнимает имя файла в CSS? Имя полное?', alt: 'Правило body с пустой картинкой фона' },
    en: { ctx: 'The picture fon.png should be on the page background.', q: 'What goes in the empty spot?', opts: ['"fon.png"', 'url(fon)', 'url("fon.png")', 'src("fon.png")'],
      ok: 'Nice work! A background picture goes inside the word url and brackets, with the full file name, .png included.', hint: 'src was for img in HTML. Which word with brackets wraps the file name in CSS? Is the name complete?', alt: 'A body rule with an empty background picture' } },
  { id: 'css-04q1t5', target: 'css-04q1', ptype: 'CSS', tag: 'url-yoq', correct: 3,
    vis: (L) => { const T = aqL(L); const css = 'body {\n  background-image: "tog.png";\n}'; return <WqVis code={c4Mini(css, '')} html={c4Mini(css, `<h1>${T('Tog\'lar', 'Горы', 'Mountains')}</h1>`)} mark={[3]} />; },
    uz: { ctx: "Papkada tog.png bor, lekin sahifa oppoq turibdi.", q: "Rasm nega ko'rinmayapti?",
      opts: ["Nom oldiga src yozib qo'yish kerak", "Fayl nomida .png bo'lmasligi kerak", "Bu xususiyat rasm emas, rang oladi", "Nom url(...) ichida turishi kerak"],
      ok: "Ana, tuzoq shu yerda ekan! url va qavslarsiz brauzer bu yozuvni tushunmaydi va qoidani o'tkazib yuboradi.", hint: "Qoidadagi rasm qatorini darsda yozgan qatoringiz bilan solishtiring. Fayl nomi atrofida nima turgan edi?", alt: "Oppoq sahifa va rasm nomi qo'shtirnoqda yozilgan qoida" },
    ru: { ctx: 'Картинка tog.png в папке, а страница белая.', q: 'Почему картинки не видно?',
      opts: ['Перед именем файла нужен src', 'Имя пишут без расширения .png', 'Свойству нужен цвет, не картинка', 'Имя файла берут в url и скобки'],
      ok: 'Вот где ловушка! Без url и скобок браузер не понимает запись и пропускает правило.', hint: 'Сравни строку с картинкой в правиле со строкой, которую писал в уроке. Что стояло вокруг имени файла?', alt: 'Белая страница и правило с именем файла в кавычках' },
    en: { ctx: 'tog.png is in the folder, but the page is white.', q: 'Why can’t you see the picture?',
      opts: ['The file name needs src in front', 'The name is written without .png', 'It takes a color, not a picture', 'The name goes inside url and brackets'],
      ok: 'That’s the trap! Without url and brackets the browser doesn’t understand the line and skips the rule.', hint: 'Compare the picture line in the rule with the line you wrote in the lesson. What stood around the file name?', alt: 'A white page and a rule with the file name in quotes' } }
];
