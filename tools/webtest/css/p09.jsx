// =============================================================================
// ТЕСТЫ К УРОКУ 9 КУРСА CSS «Размер и шрифт» (часть 1 урока 5 «Текст и шрифты», 29.11.2026) — 5 вопросов.
// Тема части: font-size (число и px, большее число — крупнее буквы) и font-family (serif, sans-serif, monospace,
// имя шрифта и запасной через запятую). Вопросы 1 (font-size без px) и 5 (запасной шрифт) — прежние из l05.jsx
// (№ 1 и № 5), 2 (monospace по надписи), 3 (16px и 24px), 4 («font-family: 40px») — новые.
// Из части 2 ничего нет (font-weight, text-decoration, text-align); в вопросе 1 нет и «%» (проценты — урок 6).
// Верные ответы: B, A, C, D, B.
// Апостроф — только ASCII «'». Картинка — код и/или честная страница (WqVis).
// =============================================================================
const SLUG = 'tekst-i-shrifty';
// Короткая страница: style и теги — один и тот же текст для редактора и для честного браузера.
const c5Mini = (css, body) => `<style>\n${css.split('\n').map((l) => '  ' + l).join('\n')}\n</style>\n${body}`;
const QS = [
  { id: 'css-05q1t1', target: 'css-05q1', ptype: 'CSS', tag: 'font-size', correct: 1, mono: true,
    vis: (L) => { const T = aqL(L); const src = c5Mini('h1 { font-size: 40; }', `<h1>${T('Kodi blogi', 'Блог Коди', 'Kodi blog')}</h1>\n<p>${T('Bugun nima o\'rgandim?', 'Что я узнал сегодня?', 'What did I learn today?')}</p>`); return <WqVis code={src} html={src} mark={[2]} />; },
    uz: { ctx: "Sarlavha 40 piksel bo'lishi kerak edi, lekin kattalashmadi.", q: "Qiymatga nima qo'shish kerak?", opts: ['=', 'px', 'pixel', '#'],
      ok: "To'ppa-to'g'ri! Son yolg'iz turmaydi: brauzerga o'lchov birligi ham kerak — px.", hint: "40 nima: 40 metrmi, 40 santimetrmi? Darsda harflarning o'lchamini qaysi birlikda yozgan edik?", alt: "Kattalashmagan sarlavha va uning qoidasi" },
    ru: { ctx: 'Заголовок должен был стать 40 пикселей, но не вырос.', q: 'Что нужно добавить к значению?', opts: ['=', 'px', 'pixel', '#'],
      ok: 'Верно! Число не бывает само по себе: браузеру нужна единица измерения — px.', hint: '40 чего: метров, сантиметров? В какой единице мы на уроке писали размер букв?', alt: 'Невыросший заголовок и его правило' },
    en: { ctx: 'The heading should have been 40 pixels, but it didn’t grow.', q: 'What must be added to the value?', opts: ['=', 'px', 'pixel', '#'],
      ok: 'Right! A number can’t stand alone: the browser needs a unit — px.', hint: '40 of what: metres, centimetres? Which unit did we use for letter size in the lesson?', alt: 'A heading that didn’t grow and its rule' } },
  { id: 'css-05q1t2', target: 'css-05q1', ptype: 'CSS', tag: 'monospace', correct: 0, mono: true,
    vis: () => <WqVis html={`<p><span>iiiiiiii</span></p><p><span>mmmmmmmm</span></p>`} css={`p{font-family:monospace;font-size:24px;margin:10px 0}span{background:#FED7AA}`} />,
    uz: { ctx: "«i» va «m» harflaridan yozilgan qatorlar bir xil uzunlikda.", q: "Qaysi kod qatori shunday qildi?", opts: ['font-family: monospace;', 'font-family: serif;', 'font-family: sans-serif;', 'font-size: monospace;'],
      ok: "Mana, shunday! monospace shriftida har bir harf bir xil joy oladi: ingichka «i» ham, keng «m» ham.", hint: "Qatorlar uchiga qarang: «i» ham, «m» ham bir xil joy olibdi. Qaysi shriftda harflar bir xil kenglikda?", alt: "Bir xil uzunlikdagi ikkita qator" },
    ru: { ctx: 'Строки из узких «i» и широких «m» одной длины.', q: 'Какая строка кода так сделала?', opts: ['font-family: monospace;', 'font-family: serif;', 'font-family: sans-serif;', 'font-size: monospace;'],
      ok: 'Вот так! В monospace каждая буква занимает одинаковое место: и узкая «i», и широкая «m».', hint: 'Посмотри на концы строк: «i» заняла столько же места, сколько «m». У какого шрифта буквы одной ширины?', alt: 'Две строки одной длины' },
    en: { ctx: 'Narrow “i” and wide “m” lines are equally long.', q: 'Which line of code did this?', opts: ['font-family: monospace;', 'font-family: serif;', 'font-family: sans-serif;', 'font-size: monospace;'],
      ok: 'There you go! In monospace every letter takes the same room: the narrow “i” and the wide “m” alike.', hint: 'Look at the line ends: “i” took as much room as “m”. Which font has letters of one width?', alt: 'Two lines of the same length' } },
  { id: 'css-05q1t3', target: 'css-05q1', ptype: 'CSS', tag: 'font-size', correct: 2,
    vis: (L) => { const T = aqL(L); return <WqVis file="style.css" code={`h1 {\n  font-size: 16px;\n}\np {\n  font-size: 24px;\n}`} mark={[2, 5]}
      html={`<h1>${T('Kodining blogi', 'Блог Коди', 'Kodi’s blog')}</h1><p>${T("Bugun men o'yin yasadim.", 'Сегодня я сделал игру.', 'Today I made a game.')}</p>`} css={`h1{font-size:16px;margin:0 0 8px}p{font-size:24px;margin:0}`} />; },
    uz: { ctx: "Voy, sarlavha harflari abzasnikidan kichik!", q: "Nimaga shunday bo'ldi?", opts: ["h1 tegi harflarni doim kichik qiladi", "Brauzer qiymatni o'zi o'zgartirgan", "Sarlavha 16 px, abzas 24 px qilingan", "font-size sarlavhada ishlamaydi"],
      ok: "Xuddi shunday! Son qancha katta bo'lsa, harflar ham shuncha yirik chiqadi: 24 piksel 16 pikseldan katta.", hint: "Koddagi ikkala sonni solishtirib ko'ring. Harflarning kattaligini qaysi son belgilaydi?", alt: "Abzasdan kichik sarlavha" },
    ru: { ctx: 'Ой, буквы заголовка мельче, чем в абзаце!', q: 'Почему так получилось?', opts: ['Тег h1 всегда делает буквы мельче', 'Браузер сам поменял font-size', 'Заголовку дали 16 px, абзацу — 24', 'У заголовков font-size не работает'],
      ok: 'Именно! Чем больше число, тем крупнее буквы: 24 пикселя крупнее, чем 16.', hint: 'Сравни два числа в коде. Что определяет, насколько крупные буквы?', alt: 'Заголовок мельче абзаца' },
    en: { ctx: 'Oops, the heading is smaller than the paragraph!', q: 'Why did that happen?', opts: ['The h1 tag always shrinks letters', 'The browser changed font-size itself', 'Heading got 16 px, paragraph 24 px', 'font-size doesn’t work on headings'],
      ok: 'Exactly! The bigger the number, the bigger the letters: 24 pixels is bigger than 16.', hint: 'Compare the two numbers in the code. What decides how big the letters are?', alt: 'A heading smaller than the paragraph' } },
  { id: 'css-05q1t4', target: 'css-05q1', ptype: 'CSS', tag: 'font-family', correct: 3,
    vis: (L) => { const T = aqL(L); return <WqVis file="style.css" code={`h1 {\n  font-family: 40px;\n}`} mark={[2]}
      html={`<h1>${T('Kodining blogi', 'Блог Коди', 'Kodi’s blog')}</h1><p>${T("Bugun men o'yin yasadim.", 'Сегодня я сделал игру.', 'Today I made a game.')}</p>`} css={`h1{font-family:40px}`} />; },
    uz: { ctx: "Kodi sarlavhani 40 piksel qilmoqchi edi, lekin sarlavha o'zgarmadi.", q: "Nimaga o'zgarmadi?", opts: ["Qiymatni qo'shtirnoq ichiga olib yozish kerak", "Son bilan px o'rtasida bo'sh joy bo'lishi kerak", "Qoidaning oxirida zaxira shrift yetishmayapti", "font-family shriftni tanlaydi, o'lchamni emas"],
      ok: "Juda zo'r! font-family shriftni tanlaydi, harflarning o'lchamini esa font-size beradi.", hint: "Xususiyat nomidagi family so'zi nimani bildiradi? Darsda harflarning o'lchamini qaysi xususiyat o'zgartirgan edi?", alt: "O'zgarmagan sarlavha va uning qoidasi" },
    ru: { ctx: 'Коди хотел сделать заголовок размером 40 пикселей, но заголовок не изменился.', q: 'Почему он не изменился?', opts: ['Значение нужно записать в кавычках', 'Между числом и px должен стоять пробел', 'В конце правила не хватает запасного шрифта', 'font-family выбирает шрифт, а не размер'],
      ok: 'Отлично! font-family выбирает шрифт, а размер букв задаёт font-size.', hint: 'Что означает слово family в названии свойства? Какое свойство в уроке меняло размер букв?', alt: 'Неизменившийся заголовок и его правило' },
    en: { ctx: 'Kodi wanted the heading to be 40 pixels, but the heading didn’t change.', q: 'Why didn’t it change?', opts: ['The value has to be put in quotes', 'There has to be a space between the number and px', 'The rule is missing a backup font at the end', 'font-family picks the font, not the size'],
      ok: 'Great! font-family picks the font, and font-size sets the letter size.', hint: 'What does the word family in the property name stand for? Which property changed the letter size in the lesson?', alt: 'A heading that didn’t change and its rule' } },
  { id: 'css-05q1t5', target: 'css-05q1', ptype: 'CSS', tag: 'font-family', correct: 1,
    vis: () => <WqVis code={`p {\n  font-family: "Courier New", monospace;\n}`} file="style.css" mark={[2]} />,
    uz: { ctx: "Ba'zi kompyuterlarda Courier New shrifti yo'q.", q: "Shunday kompyuterda abzas qanday ko'rinadi?", opts: ['Brauzer serif shriftini oladi', 'Brauzer monospace shriftini oladi', "Butun qoida bekor bo'lib qoladi", "Brauzer o'zi xohlagan shriftni tanlaydi"],
      ok: "Ana, topdingiz! Verguldan keyin yozilgan shrift zaxira bo'ladi: birinchisi topilmasa, brauzer shuni oladi.", hint: "Vergul nimaga qo'yilgan? Birinchi shrift topilmasa, brauzer qayerga qaraydi?", alt: "Ikki shriftli font-family qoidasi" },
    ru: { ctx: 'На некоторых компьютерах нет шрифта Courier New.', q: 'Как будет выглядеть абзац на таком компьютере?', opts: ['Браузер возьмёт шрифт serif', 'Браузер возьмёт шрифт monospace', 'Всё правило перестанет работать', 'Браузер выберет любой шрифт, какой захочет'],
      ok: 'Так и есть! После запятой — запасной шрифт: если первого нет, браузер возьмёт его.', hint: 'Зачем стоит запятая? Куда посмотрит браузер, если первого шрифта нет?', alt: 'Правило font-family с двумя шрифтами' },
    en: { ctx: 'Some computers don’t have the Courier New font.', q: 'How will the paragraph look on such a computer?', opts: ['The browser uses serif', 'The browser uses monospace', 'The whole rule stops working', 'The browser picks any font it likes'],
      ok: 'You got it! After the comma comes the backup font: if the first one is missing, the browser takes it.', hint: 'Why is the comma there? Where does the browser look if the first font is missing?', alt: 'A font-family rule with two fonts' } }
];
