// =============================================================================
// ТЕСТЫ К УРОКУ 18 «inline-block и поломки display» (часть 2 урока 9 курса CSS «Как элементы ведут себя на странице», 29.11.2026) — 5 вопросов.
// Тема части: inline-block (рядом и с размерами), width не действует на строчный элемент, block / inline / inline-block по виду меню,
// слова display пишутся точно (blok, inlineblock). Вопросы 1 (width у span), 2 (inline-block на пустом месте) и 5 (inlineblock без чёрточки) — прежние
// из l09.jsx (№ 2, 3 и 5); 3 (ссылки столбиком с шириной — block) и 4 (что браузер делает с неизвестным словом) — новые.
// Верные ответы: A, C, D, A, B. Апостроф — только ASCII «'». Картинка — WqVis (код и/или честная страница).
// =============================================================================
const SLUG = 'display';
const BOX18 = 'body{margin:0;padding:10px;font:700 16px Arial}span{background:#CCFBF1;padding:2px 4px}a{background:#FA4F28;color:#fff;text-decoration:none;padding:6px;margin:0 4px 4px 0}';
const QS = [
  { id: 'css-09q2t1', target: 'css-09q2', ptype: 'CSS', tag: 'inline-width', correct: 0,
    vis: (L) => { const T = aqL(L); return <WqVis file="style.css" code={`span {\n  width: 200px;\n}`} mark={[2]}
      html={`<p>${T('Mening', 'Мой', 'My')} <span>${T('mushugim', 'кот', 'cat')}</span> ${T('uxlayapti.', 'спит.', 'is asleep.')}</p>`} css={BOX18 + 'p{margin:0}span{width:200px}'} />; },
    uz: { ctx: "span tegining kengligi 200 piksel bo'lishi kerak edi, lekin u o'zgarmadi.", q: "Nimaga width ishlamadi?",
      opts: ["span inline bo'lgani uchun width ishlamaydi", "width faqat height bilan birga ishlaydi", "span tegi uchun width o'rniga font-size yoziladi", "Qoidaning oxirida nuqtali vergul ortiqcha turibdi"],
      ok: "Qoyil! Matn ichidagi inline elementga width va height ta'sir qilmaydi. Buning uchun inline-block kerak.", hint: "span qanday element: butun qatorni egallaydimi yoki gap ichida turadimi?", alt: "Abzas ichidagi span" },
    ru: { ctx: 'span должен был стать шириной 200 пикселей, но не изменился.', q: 'Почему width не сработал?',
      opts: ['span строчный, width на него не влияет', 'width работает только вместе с height', 'Для span вместо width пишут font-size', 'В конце правила лишняя точка с запятой'],
      ok: 'Здорово! На строчный элемент в тексте width и height не действуют. Для этого нужен inline-block.', hint: 'Какой элемент span: занимает всю строку или стоит внутри текста?', alt: 'span внутри абзаца' },
    en: { ctx: 'The span was meant to be 200 pixels wide, but it didn’t change.', q: 'Why didn’t width work?',
      opts: ['span is inline, width doesn’t affect it', 'width only works together with height', 'For span you write font-size instead of width', 'The rule has an extra semicolon at the end'],
      ok: 'Nice work! width and height don’t affect an inline element in text. You need inline-block for that.', hint: 'What kind of element is span: a whole line or inside text?', alt: 'A span inside a paragraph' } },
  { id: 'css-09q2t2', target: 'css-09q2', ptype: 'CSS', tag: 'inline-block', correct: 2, mono: true,
    vis: () => <WqVis file="style.css" code={`a {\n  display: ___;\n  width: 110px;\n}`} mark={[2]} />,
    uz: { ctx: "Menyu havolalari yonma-yon tursin va har biri 110 piksel bo'lsin.", q: "Bo'sh joyga nima yoziladi?", opts: ['block', 'inline', 'inline-block', 'none'],
      ok: "Xuddi shunday! inline-block yonma-yon qoldiradi va o'lcham berishga ruxsat beradi.", hint: "block havolalarni ustma-ust qo'yadi, inline esa o'lchamni qabul qilmaydi. Ikkisining yaxshi tomonini qaysi qiymat oladi?", alt: "Bo'sh joyli havola qoidasi" },
    ru: { ctx: 'Ссылки меню должны стоять рядом, и каждая — шириной 110 пикселей.', q: 'Что написать на пустое место?', opts: ['block', 'inline', 'inline-block', 'none'],
      ok: 'Именно! inline-block оставляет рядом и разрешает задать размер.', hint: 'block ставит ссылки друг под другом, а inline не принимает размер. Какое значение берёт лучшее от обоих?', alt: 'Правило ссылок с пустым местом' },
    en: { ctx: 'The menu links must sit side by side, each 110 pixels wide.', q: 'What goes in the empty spot?', opts: ['block', 'inline', 'inline-block', 'none'],
      ok: 'Exactly! inline-block keeps them side by side and lets you set a size.', hint: 'block stacks the links, and inline ignores the size. Which value takes the best of both?', alt: 'A link rule with an empty spot' } },
  { id: 'css-09q2t3', target: 'css-09q2', ptype: 'CSS', tag: 'block-width', correct: 3, mono: true,
    vis: (L) => { const T = aqL(L); return <WqVis file="style.css" code={`a {\n  display: ___;\n  width: 90px;\n}`} mark={[2]}
      html={`<a>${T('Uy', 'Дом', 'Home')}</a><a>${T("O'yin", 'Игры', 'Play')}</a><a>${T('Aloqa', 'Связь', 'Contact')}</a>`} css={BOX18 + 'a{display:block;width:90px}'} />; },
    uz: { ctx: "Havolalar biri ostida biri turibdi, har birining kengligi 90 piksel.", q: "Bo'sh joyda qaysi qiymat turibdi?", opts: ['inline-block', 'inline', 'none', 'block'],
      ok: "Ana, topdingiz! block havolalarni ustma-ust qo'yadi, kengligini esa qabul qiladi.", hint: "Havolalar o'z qatorida turibdi, kengligi esa ishlayapti. Qaysi qiymatlar elementni yangi qatordan boshlaydi?", alt: "Ustma-ust turgan havolalar va kod" },
    ru: { ctx: 'Ссылки стоят друг под другом, и у каждой ширина 90 пикселей.', q: 'Какое значение на пустом месте?', opts: ['inline-block', 'inline', 'none', 'block'],
      ok: 'Есть! block ставит ссылки друг под другом и принимает ширину.', hint: 'Каждая ссылка на своей строке, а ширина работает. Какие значения начинают элемент с новой строки?', alt: 'Ссылки друг под другом и код' },
    en: { ctx: 'The links stand one under another, each 90 pixels wide.', q: 'Which value is in the empty spot?', opts: ['inline-block', 'inline', 'none', 'block'],
      ok: 'There it is! block stacks the links and accepts a width.', hint: 'Each link is on its own line, and the width works. Which values start an element on a new line?', alt: 'Stacked links and code' } },
  { id: 'css-09q2t4', target: 'css-09q2', ptype: 'CSS', tag: 'unknown-word', correct: 0,
    vis: (L) => { const T = aqL(L); return <WqVis file="style.css" code={`span {\n  display: blok;\n}`} mark={[2]}
      html={`<span>${T('olma', 'яблоко', 'apple')}</span> <span>${T('nok', 'груша', 'pear')}</span>`} css={BOX18 + 'span{display:blok}'} />; },
    uz: { ctx: "Kodi span teglarini block qilmoqchi edi, lekin olma bilan nok hali ham yonma-yon turibdi.", q: "Brauzer blok so'zi bilan nima qildi?",
      opts: ["Butun qoidani tashlab yubordi", "block deb o'qib oldi", "span teglarini yashirib qo'ydi", "Faqat birinchi span tegini block qildi"],
      ok: "Ajoyib! Brauzer so'zlarni harfma-harf tekshiradi: blok so'zini tanimadi-yu, qoidani tashlab ketdi.", hint: "Kodda qiymatga bir qarang-chi: u haqiqiy so'zga o'xshaydimi? Brauzer o'zi tanimagan so'z bilan nima qiladi?", alt: "Yonma-yon turgan span teglari va kod" },
    ru: { ctx: 'Коди хотел сделать span блочными, но яблоко и груша всё равно стоят рядом.', q: 'Что браузер сделал со словом blok?',
      opts: ['Выбросил правило целиком', 'Прочитал его как block', 'Спрятал оба span', 'Сделал block только первый span'],
      ok: 'Точно! Браузер проверяет слова буква в букву: слово blok он не узнал и выбросил правило.', hint: 'Посмотри на значение: похоже ли оно на настоящее слово? Что браузер делает со словом, которого не знает?', alt: 'span рядом и код' },
    en: { ctx: 'Kodi wanted to make the spans block, but the apple and the pear still sit side by side.', q: 'What did the browser do with the word blok?',
      opts: ['Threw the whole rule away', 'Read it as block', 'Hid both spans', 'Made only the first span block'],
      ok: 'Spot on! The browser checks words letter by letter: it didn’t know blok and dropped the rule.', hint: 'Look at the value: does it look like a real word? What does a browser do with a word it doesn’t know?', alt: 'Spans side by side and code' } },
  { id: 'css-09q2t5', target: 'css-09q2', ptype: 'CSS', tag: 'debug', correct: 1, mono: true,
    vis: (L) => { const T = aqL(L); return <WqVis file="style.css" code={`a {\n  display: inlineblock;\n  width: 100px;\n}`} mark={[2]}
      html={`<a>${T('Bosh sahifa', 'Главная', 'Home')}</a><a>${T('Aloqa', 'Контакты', 'Contact')}</a>`} css={BOX18 + 'a{display:inlineblock;width:100px}'} />; },
    uz: { ctx: "Havolalarning eni 100 piksel bo'lmadi: qoida ishlamayapti.", q: "Qiymatni qanday tuzatamiz?", opts: ['inline block', 'inline-block', 'inline_block', 'inlineBlock'],
      ok: "To'ppa-to'g'ri! inline va block o'rtasida chiziqcha bo'ladi: inline-block.", hint: "Darsdagi qiymat esingizdami? Unda ikkita so'z bor edi, ular nima bilan ulangan edi?", alt: "Kichkina havolalar va kod" },
    ru: { ctx: 'Ссылки не стали по 100 пикселей: правило не работает.', q: 'Как исправить значение?', opts: ['inline block', 'inline-block', 'inline_block', 'inlineBlock'],
      ok: 'Верно! Между inline и block стоит чёрточка: inline-block.', hint: 'Вспомни значение с урока: там два слова. Чем они соединены?', alt: 'Маленькие ссылки и код' },
    en: { ctx: 'The links didn’t become 100 pixels wide: the rule doesn’t work.', q: 'How do we fix the value?', opts: ['inline block', 'inline-block', 'inline_block', 'inlineBlock'],
      ok: 'Right! There’s a hyphen between inline and block: inline-block.', hint: 'Remember the value from the lesson: two words. What joins them?', alt: 'Small links and code' } }
];
