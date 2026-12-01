// =============================================================================
// КУРС «CSS» · Урок 9 — «Как элементы ведут себя на странице»
// (облик «Редактор», как уроки курса HTML; 06.11.2026). Дети 11–14, проходят сами.
// Один самодостаточный JSX: канон курса (до пометки «УРОК») + урок.
// Сборка: node tools/css9/build.mjs → lessons/css/09-display.jsx
// =============================================================================
/*@CANON@*/
// =============================================================================
// ===== УРОК 9 · «Как элементы ведут себя на странице» · модуль css-m1-osnovy =====
//
// ЗАМЫСЕЛ (06.11.2026). Уроки 1–8: правило, селекторы, цвета, фон, текст, размеры, Box Model, карточки. Коди хочет
// меню из одинаковых кнопок, а ссылки крошечные и разные. Ученик узнаёт два новых тега — div (пустая коробка) и span
// (кусочек текста), блочные (block: вся строка, друг под другом) и строчные (inline: по тексту, рядом) элементы,
// свойство display (block, inline, none) и inline-block (рядом и с размерами). «Инспектор» меряет каждый тег.
// Загадка (без имён): Коди даёт ссылкам только width 120px и ждёт равные кнопки. Разгадка: строчный элемент width не
// берёт; нужен display: inline-block.
//
// ДУГА (17 экранов; минимум 17 — заказчик, 05.11.2026). Типы заданий — по разделу 3а навыка:
//   s1 крючок (ссылки разные → inline-block, width, padding; загадка про width)
//   block/inline: s2 показ (div — вся строка, span — рядом; узкий div всё равно на своей строке) · s3 вписать block (Fill) · s4 тег → block или inline (Sort)
//   display:      s5 показ (div inline · span block · div none) · s6 вписать none (Fill) · s7 какое правило у страницы (выбор)
//   inline-block: s8 показ (width у ссылки не действует → inline-block → height) · s9 вписать inline-block (Fill) · s10 какой display у меню (Sort)
//   поломки:      s11 показ (blok, inlineblock, width у span) · s12 исправить «inline block» (Debug & Fix) · s13 найти правило, которое не работает
//   w1 правило целиком: a { display: block; } (перенос: меню столбиком) · s14 своё меню: display, ширина, фон («Готово»)
//   итог: q1 верно или нет · s15 вывод с разгадкой.
//
// ОСОБЫЕ ПРАВИЛА УРОКА
//   · Честный браузер: на странице настоящие теги со своим display по умолчанию; верная ли запись — решает Chrome
//     (CSS.supports): «blok» и «inlineblock» не принимаются; width у строчного элемента честно не действует.
//   · Узбекский — по /uzbekcha; в речи нет символов, числа словами.
//
// СИСТЕМА СЛОВ: div — bo'sh quti / пустая коробка; span — matn bo'lagi / кусочек текста; block — ustma-ust / друг под
// другом; inline — yonma-yon / рядом; none — yashirin / спрятан. В речи названия тегов, свойств и значений — по-английски.
//
// ОБРАЩЕНИЕ: UZ — Siz, RU — «ты» без рода, EN — «you».
// =============================================================================
const META = {
  lessonId: 'css-09-display',
  module: 'css-m1-osnovy',
  lessonTitle: {
    uz: '9-dars. Elementlar sahifada qanday turadi',
    ru: 'Урок 9. Как элементы ведут себя на странице',
    en: 'Lesson 9. How elements behave on a page'
  }
};
const L3 = (uz, ru, en) => ({ uz: uz, ru: ru, en: en });
const fillL = (node, vars) => {
  const out = {};
  LANGS.forEach((l) => {
    let s = node[l] !== undefined ? node[l] : node.ru;
    Object.keys(vars || {}).forEach((k) => {
      const v = vars[k];
      s = s.split('{' + k + '}').join(v && typeof v === 'object' ? (v[l] !== undefined ? v[l] : v.ru) : v);
    });
    out[l] = s;
  });
  return out;
};

const UI = {
  inspector: L3('Qoida', 'Правило', 'Rule'),
  check: L3('Tekshirish', 'Проверить', 'Check'),
  erase: L3("O'chirish", 'Стереть', 'Erase'),
  goal: L3('Vazifa', 'Задание', 'Task'),
  save: L3('Saqlash', 'Сохранить', 'Save'),
  saved: L3('Saqlandi', 'Сохранено', 'Saved'),
  author: L3('Muallif', 'Автор', 'Author'),
  code: L3('Kod', 'Код', 'Code'),
  result: L3('Natija', 'Результат', 'Result'),
  nextLesson: L3('Keyingi dars', 'Следующий урок', 'Next lesson'),
  next: L3("Flexbox: elementlarni joylashtirish", 'Flexbox: расположение элементов', 'Flexbox: arranging elements'),
  turn: L3('Aylantirish', 'Превратить', 'Transform'),
  ready: L3('Tayyor', 'Готово', 'Done'),
  tab: L3('Yorliq', 'Вкладка', 'Tab'),
  win: L3('Oyna', 'Окно', 'Window'),
  mySite: L3('Mening saytim', 'Мой сайт', 'My site'),
  hello: L3('Salom, dunyo!', 'Привет, мир!', 'Hello, world!'),
  play: L3("O'ynash", 'Играть', 'Play'),
  noTags: L3("Bu yerga faqat so'z yozing, burchakli qavslar kerak emas.", 'Здесь нужны только слова, без угловых скобок.', 'Only words here, no angle brackets.'),
  hintN: L3('Yordam', 'Подсказка', 'Hint'),
  up: L3('Yuqoriga', 'Вверх', 'Up'),
  down: L3('Pastga', 'Вниз', 'Down'),
  finish: L3('Darsni tugatish', 'Завершить урок', 'Finish the lesson')
};

// ─────────────────────────────────────────────────────────────────────────────
// ТЕКСТЫ. Звучат: say, done, ok, msgs, hints, why, miss …; печатаются: eyebrow, ask, card, site.
// ─────────────────────────────────────────────────────────────────────────────
const C = {
  // Сайт Коди и страница коробок (не звучат).
  site: {
    title: L3("Kodining sayti", 'Сайт Коди', 'Kodi’s site'),
    a1: L3("Bosh sahifa", 'Главная', 'Home'),
    a2: L3("O'yinlar", 'Игры', 'Games'),
    a3: L3("Aloqa", 'Контакты', 'Contact'),
    p1: L3("Bugun ", 'Сегодня играем в ', 'Today we play '),
    pSpan: L3("futbol", 'футбол', 'football'),
    p2: L3(" o'ynaymiz!", '!', '!')
  },
  box: {
    d1: L3("Birinchi quti", 'Первая коробка', 'First box'),
    d2: L3("Ikkinchi quti", 'Вторая коробка', 'Second box'),
    s1: L3("olma", 'яблоко', 'apple'),
    s2: L3("nok", 'груша', 'pear')
  },
  s1: {
    eyebrow: L3("Menyu", 'Меню', 'The menu'),
    say: L3("Menyum tayyor, unda uchta havola bor. Men ularni bir xil kenglikdagi chiroyli tugmalarga aylantirmoqchi edim, lekin havolalar mitti-mitti bo'lib qolibdi, kengligi ham har xil. Inspektorning raqamlari ham shuni aytyapti. «Aylantirish»ni bosing-da, nima bo'lishini ko'ring.",
      'Привет! Я сделал на сайте меню из трёх ссылок. Хочу, чтобы это были красивые кнопки одной ширины. Но смотри: они крошечные и разные. Инспектор это тоже показывает. Нажми «Превратить».',
      'Hi! I made a menu on my site: three links. I want them to be nice buttons of the same width. But look: they’re tiny and all different. The Inspector shows it too. Tap “Transform”.'),
    magic: L3("Oho, havolalar tugmalarga aylanib qoldi-ku! Kengligi bir xil, uchalasi ham yonma-yon turibdi.", 'Вот! Ссылки стали кнопками одной ширины и стоят рядом.', 'There! The links became buttons of the same width, standing side by side.'),
    magicP: L3("Buni display xususiyati qildi: u elementning sahifada o'zini qanday tutishini aytib turadi. Kodga qarang: biz havolalarga display inline-block qo'ydik.", 'Это сделало свойство display, то есть то, как элемент ведёт себя на странице. Его значение — inline-block.', 'The display property did it, meaning how an element behaves on the page. Its value is inline-block.'),
    done: L3("Bugun elementlar sahifada o'zini qanday tutishini bilib olasiz. Menda esa bitta savol bor. Kecha internetda bir maslahat o'qidim: «Tugmalar bir xil bo'lishi uchun hamma havolaga bir xil width bering, tamom». Juda oddiy ko'rinadi-ku! Men shunday qilaman: har biriga faqat width yuz yigirma piksel yozaman, boshqa hech narsa yozmayman. Sizningcha, bu maslahatga ishonsa bo'ladimi? Bir ozdan keyin Inspektorning o'zi ko'rsatadi.",
      'Сегодня ты узнаешь, как элементы ведут себя на странице. Но сначала загадка. Вчера в интернете я прочитал совет: «Чтобы кнопки стали одинаковыми, дай всем ссылкам одинаковый width — и всё». Выглядит очень просто! Я так и сделаю: дам каждой ссылке только width сто двадцать пикселей и больше ничего не напишу. Как думаешь, этому совету можно верить? Скоро Инспектор сам всё покажет.',
      'Today you’ll learn how elements behave on a page. But first, a riddle. Yesterday I read a tip online: “To make the buttons equal, give all the links the same width, and that’s it.” It looks very simple! I’ll do exactly that: I’ll give each link only width one hundred twenty pixels and write nothing else. Do you think this tip can be trusted? The Inspector will show us very soon.'),
    ask: L3('«Aylantirish» tugmasini bosing', 'Нажми «Превратить»', 'Tap “Transform”'),
    askDone: L3("display: inline-block", 'display: inline-block', 'display: inline-block')
  },
  s2: {
    eyebrow: L3("Blok va qator", 'Блок и строка', 'Block and inline'),
    help: [
      L3("Inspektorga bir qarang-chi: div teglari butun qator bo'ylab cho'zilib turibdi, span teglari esa faqat o'z matnicha joy olgan.", 'Посмотри на div и span в Инспекторе: div занимает всю строку, а span — только ширину своего текста.', 'Look at div and span in the Inspector: div takes the whole line, span only the width of its text.'),
      L3("div teglari block elementlar, shuning uchun har biri butun qatorni egallab, biri ostida biri turadi. span esa inline element, u matndagi so'zlar kabi yonma-yon turaveradi.", 'Блочные элементы стоят друг под другом, даже если они узкие. А строчные стоят рядом, как слова в тексте.', 'Block elements stack one under another, even when they’re narrow. Inline elements sit side by side, like words in text.'),
      L3("Qutilarni bir-birining ustiga taxlab qo'yasiz-ku, gapdagi so'zlarni esa bir qatorga yonma-yon yozasiz. div xuddi shunday quti, span esa gapdagi bitta so'z.", 'Коробки на полке стоят друг на друге, а слова в предложении — рядом. div — как коробка, span — как слово.', 'Boxes on a shelf stack on top of each other, while words in a sentence sit side by side. div is like a box, span is like a word.')
    ],
    say: L3("Birinchi tegimiz div, u xuddi bo'sh qutiga o'xshaydi: ichiga xohlagan narsani solsa bo'ladi. Ikkinchisi span, u matnning bir bo'lagini o'rab turadi. Endi sahifaga qarang: div teglari butun qatorni band qilib, biri ostida biri turibdi. Bunday elementlar block deyiladi. span teglari-chi? Ular faqat o'z matnicha joy oladi va yonma-yon turaveradi. Shuning uchun ularni inline deyishadi, bu so'z inglizchada «qator ichida» degani.",
      'На этой странице два новых тега. div, то есть пустая коробка: в неё можно положить что угодно. А span — кусочек текста. Смотри: div занимают всю строку и стоят друг под другом. Это блочные элементы, block. А span занимают место только по своему тексту и стоят рядом. Это строчные элементы, inline.',
      'This page has two new tags. div, meaning an empty box: you can put anything inside it. And span is a piece of text. Look: the divs take the whole line and stand one under another. They’re block elements. The spans take only as much room as their text and stand side by side. They’re inline elements.'),
    sayDiv: L3("Endi div tegiga width yuz ellik piksel beramiz. div torayib qoldi, lekin baribir o'z qatorida turibdi: ikkinchi div uning yoniga chiqmadi. Nega deysizmi? Chunki block element doim yangi qatordan boshlanadi.",
      'Теперь дадим div width сто пятьдесят пикселей. Смотри, div стал уже, но всё равно стоит на своей строке: второй не встал рядом. Блочный элемент всегда начинается с новой строки.',
      'Now let’s give the div width one hundred fifty pixels. Look, the div got narrower, but it still stands on its own line: the second one didn’t move next to it. A block element always starts on a new line.'),
    done: L3("Xullas, block elementlar biri ostida biri turadi: div, abzas va sarlavha mana shunday turadi. inline elementlar esa so'zlardek yonma-yon turadi: span bilan havola mana shunday.", "Значит, блочные элементы стоят друг под другом: так стоят div, абзац p и заголовок h1. А строчные стоят рядом, как слова в тексте: так стоят span и ссылка a.", "So block elements stack one under another: that’s div, the paragraph p and the heading h1. And inline elements sit side by side, like words in a text: that’s span and the link a."),
    askStart: L3("Qarang: div — block, span — inline", 'Смотри: div — block, span — inline', 'Watch: div is block, span is inline'),
    askDiv: L3("Qarang: tor div ham o'z qatorida", 'Смотри: узкий div тоже на своей строке', 'Watch: a narrow div is still on its own line'),
    askDone: L3("block — ustma-ust, inline — yonma-yon", 'block — друг под другом, inline — рядом', 'block stacks, inline sits side by side')
  },
  s3: {
    eyebrow: L3("Har biri yangi qatorda", 'Каждый с новой строки', 'Each on a new line'),
    say: L3("Dars boshida display havolalarni tugmaga aylantirgan edi-ku, endi uni o'zingiz ishlatasiz. Sahifada ikkita span bor: olma va nok. Hozir ular yonma-yon turibdi, siz esa ularni div kabi qilib qo'yasiz: har biri o'z qatoriga tushsin. Qani, span teglariga display qiymatini yozing!",
      'Теперь твоя очередь. Яблоко и груша стоят рядом. Пусть каждый стоит на своей строке, как коробка: впиши значение display для span.',
      'Now it’s your turn. The apple and the pear stand side by side. Let each one stand on its own line, like a box: type the display value for span.'),
    msgs: {
      empty: L3("Maydon bo'sh qolgan, bitta so'z yozib qo'ying.", 'Впиши значение: одно слово.', 'Type the value: one word.'),
      dash: L3("inline-block ularni baribir yonma-yon qoldiradi. div tegi esa qaysi qiymat bilan biri ostida biri turadi, esingizdami?", "inline-block оставит их рядом. Здесь нужно одно слово — как у коробки div.", "inline-block would keep them side by side. Here you need one word, like the div box."),
      bad: L3("Brauzer bunday so'zni bilmaydi, shuning uchun qoidani o'tkazib yubordi. Maydondagi so'zni harfma-harf tekshirib ko'ring.", 'Браузер не узнал это слово. Проверь слово для display.', 'The browser didn’t recognize that word. Check the word for display.'),
      inline: L3("inline bilan olma va nok hozirgidek yonma-yon qolaveradi. Bizga esa har birining o'z qatori kerak.", 'С inline они так и останутся рядом. А нужно каждый с новой строки.', 'With inline they stay side by side. Each one should be on a new line.'),
      'inline-block': L3("inline-block ham ularni yonma-yon qoldiradi, u bilan keyingi darsda tanishamiz. Hozir esa ular biri ostida biri tursin.", 'С inline-block они тоже остаются рядом. Нужно как у коробки.', 'With inline-block they still sit side by side. We need them like a box.'),
      none: L3("none bilan olma ham, nok ham sahifadan butunlay yo'qolib qoldi-ku! Ular ko'rinib tursin, faqat har biri o'z qatorida.", 'С none они совсем пропали. Пусть будут видны, просто каждый на своей строке.', 'With none they disappeared. Keep them visible, just each on its own line.'),
      other: L3("Bu qiymat bilan olma bilan nok biri ostida biri turmayapti. span ham div kabi tursin.", 'Это другое значение. Нужно как у коробки.', 'That’s a different value. We need it like a box.')
    },
    hints: [
      L3("O'ylab ko'ring-chi: qaysi elementlar doim yangi qatordan boshlanadi?", 'Какие элементы всегда начинаются с новой строки?', 'Which elements always start on a new line?'),
      L3("span ham div kabi tursin, div esa block element.", 'Пусть будут как div: он блочный, block.', 'Make them like div: it’s a block element.'),
      L3("Maydonga block deb yozing-da, «Tekshirish»ni bosing.", 'Впиши block и нажми «Проверить».', 'Type block and tap Check.')
    ],
    ok: L3("Zo'r! Olma ham, nok ham o'z qatoriga tushdi, xuddi div kabi. span teglari endi block kabi turibdi.", 'Огонь! Теперь яблоко и груша — каждый на своей строке, как коробки.', 'Awesome! Now the apple and the pear are each on their own line, like boxes.'),
    ask: L3("span teglari har biri yangi qatorda bo'lsin", 'Пусть каждый span будет с новой строки', 'Put each span on a new line')
  },
  s4: {
    eyebrow: L3("Block yoki inline?", 'Block или inline?', 'Block or inline?'),
    say: L3("Keling, bir o'ynab olamiz! Kartochkada bitta teg chiqadi. U sahifada odatda qanday turadi, o'ylab ko'ring-da, block yoki inline tugmasini bosing.",
      'Теперь проверь себя. Я покажу тег, а ты выбери, как он обычно стоит на странице: block или inline?',
      'Now check yourself. I’ll show a tag, and you pick how it normally stands on a page: block or inline?'),
    ask: L3("Bu teg qaysi biri: block yoki inline?", 'Этот тег block или inline?', 'Is this tag block or inline?'),
    card: L3('Teg', 'Тег', 'Tag'),
    hint1: L3("Abzas bilan sarlavhani sahifada qanday ko'rgandik, esingizdami? Ular butun qatorni band qiladi. Havola bilan span esa matnning ichida turadi.", "Вспомни: абзац и заголовок занимают всю строку, а ссылка и span стоят внутри текста.", "Remember: a paragraph and a heading take the whole line, while a link and span sit inside the text."),
    hint2: L3("Butun qatorni band qiladigan teg block bo'ladi, matn ichida turadigani esa inline.", 'Абзац и заголовки занимают всю строку. А span и ссылка стоят внутри текста.', 'Paragraphs and headings take the whole line. span and links sit inside the text.'),
    items: [
      { tag: 'p', right: 'block', why: L3("Abzasning yonida boshqa gap turmaydi-ku: butun qator uniki. Bunday tegni block deymiz.", 'Абзац занимает всю строку: block.', 'A paragraph takes the whole line: block.') },
      { tag: 'a', right: 'inline', why: L3("Havola matnning ichida, so'zlar bilan bir qatorda turadi. Bunday teg inline bo'ladi.", 'Ссылка стоит внутри текста: inline.', 'A link sits inside the text: inline.') },
      { tag: 'h1', right: 'block', why: L3("Sarlavha ham o'z qatorini boshqa hech kimga bermaydi, u ham block element.", 'Заголовок занимает всю строку: block.', 'A heading takes the whole line: block.') },
      { tag: 'span', right: 'inline', why: L3("span gapning ichida bitta so'zdek turadi, shuning uchun u inline.", 'span — кусочек текста: inline.', 'span is a piece of text: inline.') }
    ],
    right: L3("Aynan shu!", 'Точно!', 'Exactly!'),
    ok: L3("Barakalla! Qutilar bilan so'zlarni adashmay ajratdingiz. Endi qaysi teg block, qaysi teg inline ekanini bir qarashda bilasiz.", 'Всё верно! Ты делишь теги на block и inline.', 'All correct! You sort tags into block and inline.')
  },
  s5: {
    eyebrow: L3("display", 'display', 'display'),
    help: [
      L3("Kodda display qiymatiga, keyin qutilar bilan mevalarga bir qarang. Qiymat o'zgarishi bilan ular yo yonma-yon, yo biri ostida biri bo'lib qoladi.", 'Посмотри на значение display и на то, как стоят элементы: меняется значение — они встают рядом или друг под другом.', 'Look at the display value and how the elements are placed: when it changes, they go side by side or one under another.'),
      L3("display elementning qanday turishini aytib turadi: block qo'ysangiz, biri ostida biri turadi, inline qo'ysangiz, yonma-yon turadi, none bilan esa umuman ko'rinmay qoladi.", 'display говорит, как стоит элемент: block — друг под другом, inline — рядом, none — его совсем не видно.', 'display says how an element sits: block one under another, inline side by side, none means you can’t see it at all.'),
      L3("Bir xil piyolalarni stolga yonma-yon terish mumkin, bir-birining ustiga taxlash ham mumkin, shkafga yashirib qo'yish ham. Piyolalar o'sha-o'sha, faqat turishi boshqa. display ham elementlarga xuddi shunday turish usulini tanlab beradi.", 'Чашки можно поставить на стол в ряд, сложить стопкой или убрать в шкаф. Чашки те же, меняется только то, как они стоят. display так же выбирает, как разместить элементы.', 'You can put the same cups on a table in a row, stack them in a pile, or hide them in a cupboard. The cups are the same, only the way they stand changes. display chooses how to place elements the same way.')
    ],
    say: L3("Har bir teg sahifada o'z odati bilan turadi. Lekin bu odatni display bilan o'zgartirsa bo'ladi. Siz u bilan allaqachon tanishsiz-ku. Endi uning uchala qiymatini birma-bir ko'ramiz: block, inline va none. Qutilarimiz nima qilarkin?",
      'Обычное поведение элемента можно поменять свойством display. Значения: block, inline и none. Давай посмотрим.',
      'You can change an element’s normal behavior with the display property. The values are block, inline and none. Let’s see.'),
    sayInline: L3("Oldin div tegiga display inline beramiz. Qutilar endi so'zlarga aylandi-ya: yonma-yon turibdi, olma bilan nok ham ularning qatoriga chiqib oldi.", 'div — display inline. Смотри: коробки теперь стоят рядом, как текст, в одной строке с яблоком и грушей.', 'display inline for div. Look: the boxes now sit side by side like text, on one line with the apple and the pear.'),
    sayBlock: L3("Endi aksincha qilamiz: span tegiga display block beramiz. Olma bilan nok qutilarga o'xshab qoldi: har biri o'z qatoriga tushdi.", 'А span — display block. Теперь яблоко и груша каждый на своей строке, как коробки.', 'And display block for span. Now the apple and the pear are each on their own line, like boxes.'),
    sayNone: L3("Eng qizig'i none bilan bo'ladi. div tegiga display none bersak-chi? Qutilar butunlay g'oyib bo'ldi, hatto o'rni ham qolmadi!", 'И последнее — none. Если дать div display none, коробки совсем пропадут, даже места не останется.', 'The last one is none. If we give div display none, the boxes vanish completely, leaving no space.'),
    done: L3("Shunday qilib, element qanday turishini display hal qiladi: block bilan biri ostida biri, inline bilan yonma-yon turadi, none bilan esa umuman ko'rinmaydi.", 'Значит, display говорит, как стоит элемент: block — друг под другом, inline — рядом, а none — его совсем не видно.', 'So display says how an element stands: block stacks, inline sits side by side, and none isn’t shown at all.'),
    askStart: L3("Qarang: display o'zgartiradi", 'Смотри: display меняет поведение', 'Watch: display changes behavior'),
    askInline: L3("Qarang: div — inline", 'Смотри: div — inline', 'Watch: div is inline'),
    askBlock: L3("Qarang: span — block", 'Смотри: span — block', 'Watch: span is block'),
    askNone: L3("Qarang: div — none", 'Смотри: div — none', 'Watch: div is none'),
    askDone: L3("display: block · inline · none", 'display: block · inline · none', 'display: block · inline · none')
  },
  s6: {
    eyebrow: L3("Abzasni yashiring", 'Спрячь абзац', 'Hide the paragraph'),
    say: L3("Bu abzas hozircha ortiqcha: u faqat joy egallab turibdi. Keling, uni ko'zdan yashiramiz: p uchun display qiymatini yozing.",
      'Теперь ты. Абзац пока не нужен, спрячь его со страницы: впиши значение display для p.',
      'Your turn. The paragraph isn’t needed for now; hide it from the page: type the display value for p.'),
    msgs: {
      empty: L3("Qiymat hali yozilmagan. Abzasni yashirish uchun bitta qisqa so'z kifoya.", 'Впиши значение: одно слово.', 'Type the value: one word.'),
      hidden: L3("display bunday so'zni bilmaydi. Yashirish uchun boshqa so'z kerak, u inglizchada «hech narsa» degani.", 'У display нет такого слова. Чтобы спрятать, нужно другое слово: по-английски «ничего».', 'display has no such word. To hide, you need another word: the English for nothing.'),
      dash: L3("Bu yerga ikki so'zli qiymat kerak emas. Yashirish uchun bitta qisqa so'zning o'zi yetadi.", 'Тут не нужны два слова. Чтобы спрятать, нужно одно короткое слово.', 'Not two words here. To hide, you need one short word.'),
      bad: L3("Brauzer bu so'zni tanimadi, shuning uchun abzas joyidan qimirlamadi. Harflarni bittalab tekshirib chiqing.", 'Браузер не узнал это слово. Проверь слово для display.', 'The browser didn’t recognize that word. Check the word for display.'),
      block: L3("Hechqisi yo'q! block bilan abzas joyida qolaveradi. Uni ko'zdan yashiradigan so'z kerak.", 'С block абзац виден. А его нужно спрятать.', 'With block the paragraph is visible. It needs to be hidden.'),
      inline: L3("Unday emas: inline abzasni faqat qator ichiga o'tkazadi, lekin yashirmaydi. Abzas sahifadan yo'qolishi kerak.", 'С inline абзац виден. А его нужно спрятать.', 'With inline the paragraph is visible. It needs to be hidden.'),
      'inline-block': L3("inline-block bilan ham abzas ko'rinib turibdi-ku. Uni butunlay yashirish kerak.", 'С inline-block абзац виден. А его нужно спрятать.', 'With inline-block the paragraph is visible. It needs to be hidden.'),
      other: L3("Abzas hali ham sahifada turibdi. Uni yashiradigan so'zni yozing.", 'Абзац всё ещё виден. Нужно слово, которое прячет.', 'The paragraph is still visible. We need the word that hides it.')
    },
    hints: [
      L3("Qutilarni ko'rsatganimda qaysi qiymat ularni butunlay g'oyib qilgan edi, esingizdami?", 'Какое значение совсем не показывает элемент?', 'Which value doesn’t show the element at all?'),
      L3("Bu so'z inglizchada «hech narsa» degani.", 'Это слово по-английски значит «ничего».', 'The word means nothing in English.'),
      L3("none so'zini yozib, «Tekshirish»ni bosing.", 'Впиши none и нажми «Проверить».', 'Type none and tap Check.')
    ],
    ok: L3("Mana, g'oyib bo'ldi! Abzas sahifadan yo'qoldi, uning o'rnida hech narsa qolmadi. none mana shunday yashiradi.", 'Молодец! Абзац спрятан, и места от него не осталось.', 'Well done! The paragraph is hidden, and no space is left.'),
    ask: L3("Abzasni yashiring", 'Спрячь абзац', 'Hide the paragraph')
  },
  s7: {
    eyebrow: L3("Qaysi kod?", 'Какой код?', 'Which code?'),
    say: L3("Sahifani men ko'rsataman, qoidani esa siz topasiz. Qutilar bilan mevalar qanday turganiga qarang-da, uchta qoidadan mosini tanlang.",
      'Теперь проверь себя. Я покажу страницу, а ты выбери, какое правило сделало её такой.',
      'Now check yourself. I’ll show the page, and you pick which rule made it look like that.'),
    ask: L3("Sahifani qaysi qoida shunday qildi?", 'Какое правило сделало страницу такой?', 'Which rule made the page look like this?'),
    hint1: L3("Qutilar bilan mevalarga bir qarang-chi: qaysilari biri ostida biri, qaysilari yonma-yon, qaysilari esa umuman yo'q?", 'Посмотри на коробки и фрукты: кто друг под другом, кто рядом, кого нет?', 'Look at the boxes and the fruit: what stacks, what sits side by side, what’s missing?'),
    hint2: L3("block qo'yilsa, elementlar biri ostida biri turadi, inline bilan yonma-yon turadi, none esa ularni yashirib qo'yadi.", 'block — друг под другом, inline — рядом, none — прячет.', 'block stacks, inline sits side by side, none hides.'),
    rounds: [
      { want: 'span { display: block; }', opts: ['span { display: inline; }', 'span { display: block; }', 'span { display: none; }'],
        why: L3("Olma bilan nok har biri o'z qatoriga tushibdi. Buni span uchun yozilgan display block qilgan.", 'Яблоко и груша каждый на своей строке: span стал block.', 'The apple and the pear are each on their own line: span became block.') },
      { want: 'div { display: inline; }', opts: ['div { display: inline; }', 'div { display: block; }', 'div { display: none; }'],
        why: L3("Qutilar mevalar bilan bitta qatorga chiqib olibdi, chunki div endi inline bo'lgan.", 'Коробки в одной строке с фруктами: div стал inline.', 'The boxes are on one line with the fruit: div became inline.') },
      { want: 'div { display: none; }', opts: ['div { display: block; }', 'div { display: inline; }', 'div { display: none; }'],
        why: L3("Qutilar g'oyib bo'libdi, sahifada faqat mevalar qolgan. Bu display none ishi, div teglari yashirilgan.", 'Коробок нет, остались только фрукты: div стал none.', 'The boxes are gone, only the fruit is left: div became none.') }
    ],
    right: L3("Topdingiz!", 'Точно!', 'Exactly!'),
    ok: L3("Ajoyib! Sahifaga qarab, display qiymatini aniq aytib berdingiz.", 'Всё верно! Ты читаешь display прямо по странице.', 'All correct! You read display right from the page.')
  },
  s8: {
    eyebrow: L3("inline-block", 'inline-block', 'inline-block'),
    help: [
      L3("Inspektorda havolalarning o'lchamiga qarab turing: width yozilganda raqamlar joyidan qimirlamaydi, inline-block qo'yilgandan keyin esa darrov o'zgaradi.", 'Посмотри на размеры ссылок в Инспекторе: от width они не меняются, а после inline-block меняются.', 'Look at the link sizes in the Inspector: width doesn’t change them, but after inline-block it does.'),
      L3("Havola va span kabi inline elementlar width bilan height xususiyatlarini qabul qilmaydi, surat esa qabul qiladi. inline-block esa elementni yonma-yon qoldiradi-yu, o'lchamni ham qabul qiladi.", 'Строчные элементы, такие как ссылка и span, не принимают width и height, а картинка принимает. А с inline-block элемент стоит рядом и принимает размеры.', 'Inline elements like links and span don’t accept width and height, though a picture does. With inline-block, an element sits side by side and accepts sizes too.'),
      L3("Klaviaturadagi tugmalarni ko'z oldingizga keltiring: ular qatorda yonma-yon turadi, lekin har birining o'z o'lchami bor. inline-block bilan yasalgan tugmalar ham ana shunday bo'ladi.", 'Вспомни клавиши на клавиатуре: они стоят рядом, но у каждой свой размер. Кнопки с inline-block — такие же.', 'Think of keyboard keys: they sit side by side, but each has its own size. inline-block buttons are like that.')
    ],
    say: L3("Xo'sh, maslahatni sinab ko'ramiz. Menyudagi havolalar inline elementlar-ku. Havola bilan span tegining bitta sirli odati bor: width bilan height xususiyatlarini umuman qabul qilmaydi. Surat esa boshqacha: unga o'lchamni o'lchamlar mavzusida bemalol bergandik. Hozir havolalarda o'zingiz ko'rasiz.",
      'Проверим совет. Ссылки в меню — строчные элементы, а у ссылок и span есть секрет: они не принимают width и height. Картинка — другое дело: ей размер мы давали в теме про размеры. Сейчас сам увидишь на ссылках.',
      'Let’s test the tip. The links in the menu are inline elements, and links and span have a secret: they don’t accept width and height. A picture is different: we gave it a size in the topic about sizes. You’ll see it on the links in a moment.'),
    sayWidth: L3("Havolalarning hammasiga width beramiz, xuddi maslahatda aytilgandek. Inspektorga qarang: hech narsa o'zgarmadi! Chunki havolalar inline, kenglik ularga ta'sir qilmaydi.", 'Ссылкам width сто десять пикселей. Смотри, в Инспекторе ничего не изменилось! Ссылки строчные, ширина на них не действует.', 'Links get width one hundred ten pixels. Look, nothing changed in the Inspector! Links are inline, width doesn’t work on them.'),
    sayIB: L3("Mana, kerakli qiymat: display inline-block! Nomi aytib turibdi-ku: unda inline ham, block ham bor edi. Shuning uchun u ikkalasining yaxshi tomonini oladi: havolalar so'zlardek yonma-yon qolaveradi, kenglik bilan balandlik esa block kabi ishlaydi. Inspektor ham tasdiqlayapti: uchalasining kengligi bir xil bo'lib qoldi!", 'Теперь display inline-block. Он соединяет оба мира: ссылки стоят рядом, а ширина работает. Каждая — сто десять пикселей!', 'Now display inline-block. It combines both: the links stay side by side, and width works. Each one is one hundred ten pixels!'),
    sayHeight: L3("Endi height ham ishlaydi: qirq piksel beramiz. Qarang, bular endi haqiqiy tugmalarga o'xshab qoldi!", 'Теперь работает и height: сорок пикселей. Это настоящие кнопки!', 'Now height works too: forty pixels. These are real buttons!'),
    done: L3("Menyu tugmalariga aynan inline-block kerak edi: u elementni yonma-yon qoldiradi, o'lchamni ham qabul qiladi.", 'Значит, inline-block стоит рядом и принимает размеры. Для кнопок меню нужно именно это.', 'So inline-block sits side by side and accepts sizes. That’s exactly what menu buttons need.'),
    askStart: L3("Qarang: havolalar — inline", 'Смотри: ссылки — inline', 'Watch: links are inline'),
    askWidth: L3("Qarang: width ishlamadi", 'Смотри: width не сработал', 'Watch: width didn’t work'),
    askIB: L3("Qarang: inline-block — ishladi", 'Смотри: inline-block — сработал', 'Watch: inline-block works'),
    askHeight: L3("Qarang: height ham ishlaydi", 'Смотри: height тоже работает', 'Watch: height works too'),
    askDone: L3("inline-block: yonma-yon va o'lcham bilan", 'inline-block: рядом и с размерами', 'inline-block: side by side, with sizes')
  },
  s9: {
    eyebrow: L3("Teng tugmalar", 'Равные кнопки', 'Equal buttons'),
    say: L3("Menyumga yana bir qarang: havolalarga width yozilgan, lekin u ishlamayapti. Tugmalar yonma-yon qolsin-u, kengligi ham ishlasin. Buning uchun display qiymatini o'zingiz yozing.",
      'Теперь ты. У ссылок есть width, но он не работает. Пусть они останутся рядом и ширина заработает: впиши значение для display.',
      'Your turn. The links have width, but it doesn’t work. Let them stay side by side and make the width work: type the value for display.'),
    msgs: {
      empty: L3("Maydon bo'sh qolibdi. Tugmalar yonma-yon tursin, kengligi ham ishlasin: bunday qiymat bitta so'zdan emas, ikkitadan yasaladi.", 'Впиши значение: два слова через чёрточку.', 'Type the value: two words joined by a dash.'),
      dash: L3("Ikki so'z bo'sh joysiz, chiziqcha bilan ulanib yoziladi: oldin inline, keyin chiziqcha, keyin block.", 'Два слова пишутся через чёрточку, без пробела: inline, чёрточка, block.', 'Two words are joined by a dash, with no space: inline, dash, block.'),
      bad: L3("Bu so'z brauzerga notanish ekan. display uchun yozganingizni harfma-harf tekshirib ko'ring.", 'Браузер не узнал это слово. Проверь слово для display.', 'The browser didn’t recognize that word. Check the word for display.'),
      block: L3("Kenglik ishladi-ku, lekin tugmalar endi biri ostida biri turib qoldi. Ular yonma-yon tursin.", 'Ширина заработала, но кнопки встали друг под другом. А нужно рядом.', 'The width works, but the buttons stacked up. They need to be side by side.'),
      inline: L3("inline bilan width baribir ishlamaydi, tugmalar hali ham har xil. Bu yerga boshqa qiymat kerak.", 'С inline ширина не работает. Нужно другое значение.', 'With inline, width doesn’t work. We need another value.'),
      none: L3("none menyuni butunlay yashirib qo'ydi! Tugmalar ko'rinib turishi kerak.", 'С none меню пропало. Кнопки должны быть видны.', 'With none the menu disappeared. The buttons should be visible.'),
      other: L3("Bu qiymat bilan tugmalar biz xohlagandek turmadi. Ular ham yonma-yon tursin, ham kengligini olsin.", 'Это другое значение. Нужно рядом и с шириной.', 'That’s a different value. We need side by side, with width.')
    },
    hints: [
      L3("Qaysi qiymat bilan element yonma-yon turadi-yu, width xususiyatini ham qabul qiladi?", 'Какое значение стоит рядом и принимает width?', 'Which value sits side by side and accepts width?'),
      L3("Javob ikki so'zdan yasalgan: inline bilan block.", 'Два слова вместе: inline и block.', 'Two words together: inline and block.'),
      L3("inline-block deb yozing, keyin «Tekshirish»ni bosing.", 'Впиши inline-block и нажми «Проверить».', 'Type inline-block and tap Check.')
    ],
    ok: L3("Zo'r! Tugmalar bir xil kenglikda va yonma-yon turibdi: aynan men xohlagandek!", 'Отлично! Кнопки равные и стоят рядом.', 'Great! The buttons are equal and side by side.'),
    ask: L3("Tugmalar yonma-yon va teng bo'lsin", 'Сделай кнопки рядом и одинаковыми', 'Make the buttons side by side and equal')
  },
  s10: {
    eyebrow: L3("Qaysi display?", 'Какой display?', 'Which display?'),
    say: L3("Kodda display qiymatining o'rnida so'roq belgisi turibdi. Menyuga qarang-da, toping-chi: u yerda block, inline yoki inline-block yozilganmi?",
      'Теперь проверь себя. В коде значение display спрятано. Посмотри на меню и реши: block, inline или inline-block?',
      'Now check yourself. The display value is hidden in the code. Look at the menu and decide: block, inline or inline-block?'),
    ask: L3("Bu menyuda qaysi display?", 'Какой display у этого меню?', 'Which display does this menu have?'),
    hint1: L3("Tugmalar yonma-yon turibdimi yoki ustma-ust? Ularning kengligi ishlayaptimi?", 'Кнопки рядом или друг под другом? Работает ли ширина?', 'Are the buttons side by side or stacked? Does the width work?'),
    hint2: L3("block bilan tugmalar ustma-ust turadi, kengligi ishlaydi. inline bilan yonma-yon turadi, lekin kengligi ishlamaydi. inline-block bilan esa ham yonma-yon turadi, ham kengligi ishlaydi.", 'block — друг под другом и с шириной; inline — рядом, без ширины; inline-block — рядом и с шириной.', 'block stacks with width; inline sits side by side without width; inline-block sits side by side with width.'),
    items: [
      { right: 'inline-block', why: L3("Tugmalar yonma-yon turibdi, kengligi ham bir xil. Bunday menyuni faqat inline-block qila oladi.", 'Кнопки рядом и одинаковые: inline-block.', 'The buttons are side by side and equal: inline-block.') },
      { right: 'block', why: L3("Tugmalar biri ostida biri, har biri o'z qatorida turibdi. Bunday menyu block bilan bo'ladi.", 'Кнопки друг под другом: block.', 'The buttons are stacked: block.') },
      { right: 'inline', why: L3("Tugmalar yonma-yon turibdi, lekin kengligi har xil: width ularga ta'sir qilmagan. Bu inline ishi.", 'Кнопки рядом, но разные, ширина не сработала: inline.', 'The buttons are side by side but different; the width didn’t work: inline.') }
    ],
    right: L3("Xuddi shunday!", 'Точно!', 'Exactly!'),
    ok: L3("Topdingiz! Menyuga qarab, qaysi display ekanini aniq aytdingiz. Uchala qiymatning farqi endi sizga tushunarli.", 'Всё верно! Ты различаешь все три значения с одного взгляда.', 'All correct! You tell all three values apart at a glance.')
  },
  s11: {
    eyebrow: L3("Qachon ishlamaydi", 'Когда не работает', 'When it doesn’t work'),
    help: [
      L3("Oldin koddagi so'zni tekshiring: harflari joyidami? Keyin olma bilan nokka qarang: ular qanday turibdi?", 'Каждый раз смотри на код: слово написано верно? Потом смотри, как стоят фрукты.', 'Each time, look at the code: is the word spelled right? Then see how the fruits are placed.'),
      L3("display so'zlarida bitta harf ham muhim, chunki brauzer ularni harfma-harf tekshiradi. span kabi inline elementga esa width baribir ishlamaydi, qoida to'g'ri yozilgan bo'lsa ham.", 'Слова display пишутся буква в букву. А на строчный элемент вроде span width не действует, даже если правило верное.', 'display words must be spelled letter for letter. And width doesn’t work on an inline element like span, even when the rule is correct.'),
      L3("Telefon parolida bitta harfni adashtirsangiz, telefon ochilmaydi-ku. CSS so'zlari ham xuddi parol kabi aniq yozilishi kerak.", 'Если в пароле ошибиться на одну букву, дверь не откроется. Слова CSS тоже надо писать так же точно.', 'If one letter in a password is wrong, the door won’t open. CSS words must be just as exact.')
    ],
    say: L3("display bilan adashish juda oson. Esingizdami, olma bilan nok? Hozir span teglariga display block yozilgan, shuning uchun ular har biri o'z qatorida turibdi. Endi shu qoidani ataylab buzamiz va uchta tuzoqni birma-bir ko'ramiz.",
      'И с display бывают ошибки. Давай посмотрим на три. Сейчас span дали display block, поэтому каждый на своей строке.',
      'display has mistakes too. Let’s look at three. Right now the spans are given display block, so each is on its own line.'),
    sayTypo: L3("Birinchi tuzoq: block so'zini o'zbekchasiga blok deb yozdim. Brauzer bunday so'zni tanimaydi, shuning uchun butun qoidani tashlab ketdi. Qarang, mevalar yana yonma-yon bo'lib qoldi!", 'Первая: в слове block ошибка, написано blok. Браузер выбросил правило, фрукты снова рядом.', 'The first: block is misspelled as blok. The browser threw the rule away, the fruit is side by side again.'),
    sayDash: L3("Ikkinchi tuzoqda inline-block so'zini chiziqchasiz, qo'shib yozdim. Brauzer buni ham tanimadi, qoida yana ishlamay qoldi. Qarang, menyu avvalgi holiga qaytdi!", 'Вторая: inline-block написан без чёрточки. Это тоже чужое слово, браузер его не знает.', 'The second: inline-block is written without the dash. That’s a different word too, the browser doesn’t know it.'),
    sayWidth: L3("Uchinchi tuzoqda display umuman yo'q: span teglariga faqat width beramiz. Hammasi to'g'ri yozilgan, lekin display yozilmasa, span yana o'zining inline holiga qaytadi, kenglik esa unga baribir ishlamaydi.", 'Третья — не ошибка, а ловушка: убираем display и даём span только width. Правило верное, но без display span снова строчный, и ширина на него не действует.', 'The third isn’t a mistake but a trap: we drop display and give span only a width. The rule is right, but without display span is inline again, so width doesn’t work on it.'),
    done: L3("Xo'sh, nimani eslab qolamiz? Display so'zlarini harfma-harf aniq yozamiz, span yoki havola kabi inline elementga esa width baribir ishlamaydi. Shu ikkitasi esingizda bo'lsin.", 'Значит, слова display пишутся точно, а на строчный элемент вроде span или ссылки width не действует.', 'So display words must be written exactly, and width doesn’t work on an inline element like span or a link.'),
    askStart: L3("Qarang: span tegiga block berilgan", 'Смотри: span дали block', 'Watch: span is given block'),
    askTypo: L3("Qarang: blok — xato so'z", 'Смотри: blok — ошибка в слове', 'Watch: blok is a typo'),
    askDash: L3("Qarang: chiziqcha yo'q", 'Смотри: нет чёрточки', 'Watch: no dash'),
    askWidth: L3("Qarang: inline span width olmaydi", 'Смотри: на строчный span width не действует', 'Watch: width doesn’t work on inline span'),
    askDone: L3("So'z aniq, span width olmaydi", 'Точное слово, у span нет width', 'Exact words, no width for span')
  },
  s12: {
    eyebrow: L3("Tuzating", 'Исправь', 'Fix it'),
    say: L3("Menyumni tayyorlab, display qiymatini shoshib yozib qo'ydim: tugmalar hali ham har xil kenglikda turibdi. Qarang, maydonda men yozgan qiymat turibdi-ku. Xatom qayerdaligini topib, tuzatib bera olasizmi?",
      'Ой, я написал display для кнопок, а они всё равно разные! В поле — моё значение. Найди ошибку и исправь.',
      'Oops, I wrote display for the buttons, but they’re still different! My value is in the field. Find the mistake and fix it.'),
    msgs: {
      empty: L3("Qiymatni o'chirib qo'ydingiz-ku. Ikki so'zni chiziqcha bilan ulab yozing.", 'Впиши значение: два слова через чёрточку.', 'Type the value: two words joined by a dash.'),
      dash: L3("So'zlar o'rtasida hali ham bo'sh joy turibdi. O'sha bo'sh joy o'rniga chiziqcha qo'ying.", 'Между словами всё ещё пробел. Поставь вместо него чёрточку.', 'There’s still a space between the words. Put a dash in its place.'),
      bad: L3("Brauzer bu so'zni tanimadi. inline bilan block so'zlari chiziqcha orqali ulanib yoziladi.", 'Браузер не узнал это слово. inline и block пишутся через чёрточку.', 'The browser didn’t recognize that word. inline and block are joined by a dash.'),
      block: L3("Ana, kenglik ishladi, lekin tugmalar ustma-ust taxlanib qoldi. Ular yonma-yon tursin.", 'Ширина работает, но кнопки друг под другом. Нужно рядом.', 'The width works, but the buttons are stacked. They need to be side by side.'),
      inline: L3("Faqat inline qoldirsangiz, width ishlamaydi. Ikkala so'z ham kerak edi.", 'С inline ширина не работает. Нужны были два слова.', 'With inline, width doesn’t work. We needed two words.'),
      none: L3("none bilan menyudan nom-nishon qolmadi-ku. Tugmalar ko'rinib tursin.", 'С none меню пропало. Кнопки должны быть видны.', 'With none the menu disappeared. The buttons should be visible.'),
      other: L3("Qiymatni butunlay almashtirish shart emas. Bo'sh joy o'rniga chiziqcha qo'ysangiz, bas.", 'Это другое значение. Просто поставь чёрточку вместо пробела.', 'That’s a different value. Just put a dash instead of the space.')
    },
    hints: [
      L3("inline bilan block o'rtasida nima turibdi?", 'Что стоит между словами?', 'What’s between the words?'),
      L3("U yerda bo'sh joy emas, chiziqcha bo'lishi kerak.", 'Нужна не пробел, а чёрточка.', 'Not a space, a dash is needed.'),
      L3("Bo'sh joyni o'chiring-da, o'rniga chiziqcha qo'yib, «Tekshirish»ni bosing.", 'Сотри пробел, поставь чёрточку и нажми «Проверить».', 'Delete the space, put a dash, then tap Check.')
    ],
    ok: L3("Tugmalarim yana bir xil kenglikda, menyum joyiga tushdi! Rahmat, siz bo'lmasangiz topolmasdim.", 'Ура, заработало! Кнопки одинаковые.', 'Hooray, it works! The buttons are equal.'),
    ask: L3("Qiymatni tuzating", 'Исправь значение', 'Fix the value')
  },
  s13: {
    eyebrow: L3('Xatoni toping', 'Найди ошибку', 'Find the bug'),
    say: L3("Menyuga uchta qoida yozib chiqdim, lekin sahifa ulardan bittasiga quloq solmayapti. Sahifa bilan Inspektorga qarab, qaysi qoida ish bermayotganini toping, keyin o'sha qatorni bosing.",
      'Теперь проверь себя. В коде три правила, но одно не работает. Посмотри на страницу и Инспектор и нажми это правило.',
      'Now check yourself. There are three rules in the code, but one doesn’t work. Look at the page and the Inspector, then tap that rule.'),
    say2: L3("Birinchi qoida topildi, endi qutilar sahifasiga o'tamiz. Bu yerda ham uchta qoida bor, sahifa esa yana bittasini eshitmayapti. Qaysi biri?", 'Класс, первая найдена! Теперь другая страница. Какое правило не работает?', 'Great, the first one is found! Now another page. Which rule doesn’t work?'),
    ask: L3('Ishlamayotgan qoidani bosing', 'Нажми правило, которое не работает', 'Tap the rule that doesn’t work'),
    fine: L3("Sahifada bu qoidaning izi bor, demak, u ishlayapti. Muammoni boshqa qatordan qidiring.", 'Это правило работает: на странице видно, что оно сделало. Что не так, как в коде?', 'This rule works: you can see what it did on the page. What doesn’t match the code?'),
    found: {
      dash: L3("Mana u! inline-block so'zida chiziqcha yo'q, shuning uchun havolalar tugmaga aylanmadi.", 'Есть! inline-block был написан без чёрточки.', 'Found it! inline-block was written without the dash.'),
      inline: L3("Mana, ikkinchisi ham topildi: span inline element, kenglik unga ta'sir qilmaydi. Qarang, inline-block bo'lgach, kenglik ham ishladi!", 'Есть! span строчный, ширина на него не действует. С inline-block заработало.', 'Found it! span is inline, width doesn’t work on it. With inline-block it works.')
    },
    hint1: L3("Qaysi narsa kodda yozilgandek chiqmagan? Har bir quti bilan har bir havolaga yaxshilab qarang.", 'Посмотри на страницу: что не так, как в коде?', 'Look at the page: what doesn’t match the code?'),
    hint2: {
      dash: L3("Menyudagi havolalar tugmaga o'xshamayapti-ku. Display qiymatini bir tekshirib ko'ring-chi.", 'Похожи ли ссылки на кнопки? Проверь значение display.', 'Do the links look like buttons? Check the display value.'),
      inline: L3("Inspektorda span tegining kengligi qancha ekan? Kodda-chi?", 'Какая ширина у span в Инспекторе? А в коде?', 'What width does the Inspector show for span? And the code?')
    },
    hint3: {
      dash: L3("Ikkinchi qoidaga qarang: inline-block so'zining chiziqchasi yo'q. Ustiga bosing.", 'Ошибка во втором правиле: нет чёрточки. Нажми эту строку.', 'The bug is in the second rule: no dash. Tap that line.'),
      inline: L3("Uchinchi qoida ishlamayapti, chunki span inline element. Uni bosing.", 'Не работает третье правило: span строчный. Нажми эту строку.', 'The third rule doesn’t work: span is inline. Tap that line.')
    },
    ok: L3("Menyu ham, qutilar ham endi kodda yozilganidek turibdi! Sahifa kodga o'xshamay qolsa, sababini endi o'zingiz topa olasiz.", 'Супер! Оба найдены. Ты проверяешь страницу как настоящий разработчик.', 'Super! Both found. You check the page like a real developer.')
  },
  w1: {
    eyebrow: L3("Qoidani o'zingiz yozing", 'Напиши правило целиком', 'Write the rule yourself'),
    say: L3("Telefon ekrani tor-ku, shuning uchun u yerda menyum ustma-ust tursin: har bir havola o'z qatorida. Qoidani endi noldan o'zingiz yozasiz, selektori a bo'ladi.",
      'Теперь напиши правило целиком. Пусть на телефоне меню стоит столбиком: каждая ссылка на своей строке. Селектор — a.',
      'Now write the whole rule yourself. On a phone, let the menu stand in a column: each link on its own line. The selector is a.'),
    msgs: {
      empty: L3("Qoida hali yozilmabdi. Boshida selektor turadi, so'ng jingalak qavslar ochiladi va ularning ichiga xususiyat bilan qiymat yoziladi.", 'Напиши правило: сначала селектор, потом в фигурных скобках свойство и значение.', 'Write the rule: first the selector, then the property and value inside curly braces.'),
      braces: L3("Jingalak qavs tushib qolibdi: qoida bittasi bilan ochiladi, ikkinchisi bilan yopiladi.", 'Правилу нужны фигурные скобки: открывающая и закрывающая.', 'The rule needs curly braces: an opening one and a closing one.'),
      colon: L3("Xususiyat bilan qiymatni ikki nuqta ajratib turadi, uni yozishni unutibsiz.", 'Между свойством и значением нет двоеточия.', 'There’s no colon between the property and the value.'),
      sel: L3("Havolalarni a selektori tanlaydi, qoida shu harf bilan boshlansin.", 'Для ссылок нужен селектор a.', 'The links need the a selector.'),
      prop: L3("Elementning qanday turishini display xususiyati hal qiladi, shuni yozing.", 'Как стоит элемент, задаёт свойство display.', 'The display property sets how an element stands.'),
      bad: L3("display bunday qiymatni bilmaydi. So'zni yana bir tekshirib ko'ring.", 'Браузер не узнал это слово. Проверь слово для display.', 'The browser didn’t recognize that word. Check the word for display.'),
      row: L3("Havolalar hali ham yonma-yon turibdi. Har biri o'z qatoriga tushsin.", 'Ссылки всё ещё рядом. Нужно, чтобы каждая была на своей строке.', 'The links are still side by side. Each should be on its own line.'),
      none: L3("none qo'yilsa, havolalar sahifadan yo'qolib qoladi. Ular ko'rinib tursin.", 'С none меню пропало. Ссылки должны быть видны.', 'With none the menu disappeared. The links should be visible.'),
      other: L3("Havolalar hali ustma-ust turmayapti. Har biri yangi qatordan boshlanishi kerak.", 'Это другое значение. Нужно, чтобы каждая была на своей строке.', 'That’s a different value. Each should be on its own line.')
    },
    hints: [
      L3("Havolalarni qaysi selektor tanlaydi-yu, qaysi qiymat har birini yangi qatordan boshlaydi?", 'Какой селектор выбирает ссылки? Какое значение начинает каждую с новой строки?', 'Which selector picks the links? Which value starts each one on a new line?'),
      L3("Selektor a bo'ladi, xususiyat display, qiymati esa block.", 'Селектор a, свойство display, значение block.', 'Selector a, property display, value block.'),
      L3("Namuna kod ostida turibdi. Uni harfma-harf maydonga ko'chiring va «Tekshirish»ni bosing.", "Образец появился под кодом. Перепиши его в поле и нажми «Проверить».", "An example appeared under the code. Copy it into the field and tap Check.")
    ],
    ok: L3("Menyu endi telefondagidek ustma-ust turibdi, qoidaning har bir harfini esa o'zingiz yozdingiz!", 'Отлично! Меню стоит столбиком, как на телефоне. Правило написано тобой целиком.', 'Great! The menu stands in a column, just like on a phone. You wrote the whole rule yourself.'),
    ask: L3("Havolalar ustma-ust tursin", 'Поставь ссылки столбиком', 'Stack the links in a column')
  },
  s14: {
    eyebrow: L3("O'z menyungiz", 'Своё меню', 'Your own menu'),
    say: L3("Menyuni endi o'zingizga topshiraman: havolalar qanday turishini, qanchalik keng bo'lishini va qaysi rangga bo'yalishini o'zingiz hal qiling. Uchalasini yozib, «Tayyor»ni bosing.",
      'Теперь сделай своё меню. Впиши для ссылок display, ширину и цвет фона. Потом нажми «Готово».',
      'Now make your own menu. Type display, a width and a background color for the links. Then tap “Done”.'),
    msgs: {
      disp: L3("display uchun bunday so'z yo'q: \u2063{w}\u2064. block, inline yoki inline-block deb yozib ko'ring.", 'Браузер не узнал такое слово для display: \u2063{w}\u2064. Впиши block, inline или inline-block.', 'The browser didn’t recognize this word for display: \u2063{w}\u2064. Type block, inline or inline-block.'),
      none: L3("none tanlasangiz, menyu ko'rinmay qoladi-ku. Ko'rinadigan qiymatni tanlang.", 'С none меню пропадёт. Выбери видимое значение.', 'With none the menu disappears. Pick a visible value.'),
      width: L3("Kenglikni bunday yozib bo'lmaydi: \u2063{w}\u2064. Oldin son yozing, keyin hech qanday bo'sh joysiz px qo'shing.", 'Браузер не узнал такую ширину: \u2063{w}\u2064. Напиши число и px без пробела.', 'The browser didn’t recognize this width: \u2063{w}\u2064. Write a number and px with no space.'),
      color: L3("Bunday rang nomi brauzerga notanish ekan: \u2063{w}\u2064. orange yoki gold kabi inglizcha nom yozing.", 'Браузер не узнал такой цвет: \u2063{w}\u2064. Напиши название или код цвета.', 'The browser didn’t recognize this color: \u2063{w}\u2064. Write a color name or code.')
    },
    hints: [
      L3("Uchala maydonga bittadan qiymat yozing.", 'В каждое поле — одно значение.', 'One value in each field.'),
      L3("display uchun block, inline yoki inline-block tanlang. Kenglikka son bilan px, fonga esa rang yozing.", 'Для display — block, inline или inline-block; ширина — число и px; для фона — цвет.', 'For display, block, inline or inline-block; the width is a number and px; a color for the background.'),
      L3("Masalan, inline-block, yuz piksel va gold yozsangiz bo'ladi. Keyin «Tayyor»ni bosing.", 'Например: inline-block, сто пикселей и gold. Потом нажми «Готово».', 'For example: inline-block, one hundred pixels and gold. Then tap “Done”.')
    ],
    ok: L3("Menyu butunlay sizning didingizga ko'ra chiqdi! Har bir qiymatni o'zingiz tanladingiz.", 'Ого, как красиво! Это твоё меню.', 'Wow, how pretty! This is your menu.'),
    okInline: L3("Menyu tayyor! Faqat inline bilan kenglik ishlamasligini unutmang: shuning uchun tugmalar har xil bo'lib qoldi. Mayli, bu ham sizning tanlovingiz.", 'Готово! Помнишь, с inline ширина не работает, поэтому кнопки разные. Это тоже твой выбор.', 'Done! Remember, with inline the width doesn’t work, so the buttons are different. That’s your choice too.'),
    ask: L3("Uchta qiymatni yozing, «Tayyor»ni bosing", 'Впиши три значения и нажми «Готово»', 'Type three values, tap “Done”')
  },
  q1: {
    eyebrow: L3("To'g'rimi?", 'Верно или нет?', 'True or false?'),
    say: L3("Endi kartochkada gaplar chiqadi: ba'zisi rost, ba'zisi yolg'on. Har birini o'qib, «To'g'ri» yoki «Noto'g'ri» tugmasini bosing.", 'Теперь быстрая проверка. Я говорю фразу, а ты выбери: верно или неверно.', 'Now a quick check. I say a sentence, and you choose: true or false.'),
    ask: L3("To'g'rimi yoki noto'g'rimi?", 'Верно или неверно?', 'True or false?'),
    card: L3('Gap', 'Фраза', 'Statement'),
    yes: L3("To'g'ri", 'Верно', 'True'),
    no: L3("Noto'g'ri", 'Неверно', 'False'),
    right: L3('Barakalla!', 'Точно!', 'Exactly!'),
    hint1: L3("Bu gap kimning odati haqida: block, inline, inline-block yoki none?", 'О каком значении фраза: block, inline, inline-block или none?', 'Which value is the sentence about: block, inline, inline-block or none?'),
    hint2: L3("block bilan elementlar ustma-ust turadi, inline bilan yonma-yon turadi-yu, kenglik olmaydi. inline-block yonma-yon turib kenglikni ham oladi, none esa yashirib qo'yadi.", 'Вспомни: block — друг под другом, inline — рядом и без ширины, inline-block — рядом и с шириной, а none прячет.', 'Remember: block stacks, inline sits side by side without width, inline-block sits side by side with width, and none hides.'),
    items: [
      { t: L3("div odatda butun qator bo'ylab cho'zilib turadi.", 'div обычно занимает всю строку.', 'A div normally takes the whole line.'), right: true,
        why: L3("div block element, shuning uchun u butun qatorni o'ziga oladi.", 'Верно: div — блочный элемент.', 'Right: div is a block element.') },
      { t: L3("Bu qoida span tegini kengroq qiladi.", 'Это правило делает span шире.', 'This rule makes the span wider.'), right: false, code: 'span',
        why: L3("Aslida span inline element, shuning uchun width unga ta'sir qilmaydi.", 'На самом деле span строчный, ширина на него не действует.', 'Actually span is inline, width doesn’t work on it.') },
      { t: L3("display none elementni sahifadan yashiradi.", 'display none прячет элемент со страницы.', 'display none hides the element from the page.'), right: true,
        why: L3("none qo'yilgan element ko'rinmaydi, sahifada joy ham egallamaydi.", 'Верно: с none элемента не видно, и места он не занимает.', 'Right: with none the element isn’t shown and takes no space.') },
      { t: L3("Bu qoida havolalarni bitta qatorga teradi.", 'Это правило ставит ссылки в одну строку.', 'This rule puts the links in one row.'), right: false, code: 'row',
        why: L3("block har bir havolani yangi qatordan boshlaydi, shuning uchun ular bitta qatorda emas, ustma-ust turadi.", 'На самом деле block ставит каждую ссылку на новую строку: они стоят столбиком.', 'Actually block puts each link on a new line: they stand in a column.') }
    ],
    ok: L3("Rost bilan yolg'onni ajratib oldingiz! Teglarning odatini endi yoddan bilasiz.", 'Всё верно! Ты отлично разбираешься в display.', 'All correct! You know display really well.')
  },
  s15: {
    eyebrow: L3('Xulosa', 'Вывод', 'Summary'),
    say: [
      { text: L3("Dars boshidagi maslahat esingizdami? «Hamma havolaga bir xil width bering, tamom». Men shunday qilib, havolalarga faqat width yuz yigirma piksel bergan edim. Inspektorga qarang: kenglik bir pikselga ham o'zgarmadi. Maslahat yarimta ekan: havolalar inline element, kenglik esa ularga umuman ta'sir qilmaydi.",
        'Вернёмся к загадке. Помнишь, по совету из интернета я дал ссылкам только width сто двадцать пикселей? Смотри: ничего не изменилось, Инспектор это тоже показывает. Совет оказался неполным! Ссылки строчные, ширина на них не действует.',
        'Back to our riddle. Remember, following the tip from the internet I gave the links only width one hundred twenty pixels? Look: nothing changed, the Inspector shows it too. The tip was only half the story! Links are inline, width doesn’t work on them.'), k: 'riddle' },
      { text: L3("Maslahatda aytilmay qolgan qism esa display inline-block: u bilan kenglik ishlay boshladi, tugmalar esa yonma-yon qolaverdi!", 'Недостающая часть совета — display inline-block: с ним ширина заработала, а кнопки остались рядом.', 'The missing part of the tip is display inline-block: with it the width works, and the buttons stay side by side.'), k: 'riddle2' },
      { text: L3("Mana, o'zingiz bezagan menyu ham shu yerda: display ham, kenglik ham, rang ham sizning tanlovingiz.", 'Смотри, это твоё меню с твоими собственными значениями!', 'Look, this is your menu with the values you picked yourself!'), k: 'own' },
      { text: L3("Endi sahifadagi narsalarni birma-bir sanab o'tamiz: div, abzas va sarlavha kabi block elementlar butun qatorni band qiladi, shuning uchun biri ostida biri turadi.", 'Блочные элементы, например div, абзац и заголовок, занимают всю строку.', 'Block elements, like div, paragraphs and headings, take the whole line.'), k: 'blk' },
      { text: L3("span bilan havola esa inline elementlar: ular matndagi so'zlar kabi yonma-yon turadi.", 'Строчные элементы, например span и ссылка, стоят рядом, как текст.', 'Inline elements, like span and links, sit side by side like text.'), k: 'inl' },
      { text: L3("inline-block ikkalasining yaxshi tomonini oladi: yonma-yon ham turadi, o'lchamni ham qabul qiladi.", 'inline-block стоит рядом и принимает размеры.', 'inline-block sits side by side and accepts sizes.'), k: 'ib' },
      { text: L3("none esa boshqalarga o'xshamaydi: u elementni butunlay yashirib qo'yadi.", 'А none прячет элемент.', 'And none hides the element.'), k: 'none' },
      { text: L3("Menyum endi tayyor: tugmalar teng, yonma-yon, hammasi joyida! Endi elementlar sahifada qanday turishini o'zingiz belgilay olasiz. Keyingi darsda Flexbox bilan tanishamiz: u elementlarni qatorga yoki ustunga juda oson terib beradi.",
        'Ура! Теперь ты знаешь, как элементы стоят на странице. На следующем уроке изучим Flexbox: он очень легко расставляет элементы в ряд или в столбик. До встречи!',
        'Hooray! Now you know how elements stand on a page. Next lesson we’ll learn Flexbox: it lines elements up in a row or a column very easily. See you!') }
    ],
    roles: {
      blk: L3("block — butun qator", 'block — вся строка', 'block — the whole line'),
      inl: L3("inline — matn kabi", 'inline — как текст', 'inline — like text'),
      ib: L3("inline-block — yonma-yon va o'lcham", 'inline-block — рядом и с размером', 'inline-block — side by side, with size'),
      none: L3("none — yashirin", 'none — спрятан', 'none — hidden')
    },
    ask: L3('Sahifangizga qarang', 'Посмотри на свою страницу', 'Look at your page')
  }
};

/*@L2_HELPERS@*/

// Ключи реплик урока — для прогрева озвучки (heroLines).
Object.assign(SPOKEN, { help: 1, hint1: 1, hint2: 1, hint3: 1, why: 1, magic: 1, magicP: 1, msgs: 1, sayDiv: 1, sayInline: 1, sayBlock: 1, sayNone: 1,
  sayWidth: 1, sayIB: 1, sayHeight: 1, sayTypo: 1, sayDash: 1, okInline: 1, miss: 1, say2: 1, fine: 1, found: 1, items: 1, right: 1, rounds: 1, pairOk: 1 });
Object.assign(NOT_SPOKEN_IN, { items: { code: 1, css: 1, right: 1, tag: 1 }, rounds: { want: 1, opts: 1 } });

/*@FILE:gen/b16-chrome.jsx@*/

/*@FILE:gen/p17-skin.jsx@*/

/*@FILE:gen/kollazh-paper-data.jsx@*/

/*@FILE:gen/kollazh-paper.jsx@*/

/*@FILE:gen/kollazh-kit.jsx@*/

/*@FILE:gen/kollazh-trans.jsx@*/

/*@FILE:c9-screens.jsx@*/

const LESSON_CSS = CANON_SCREEN_CSS + `
/*@L2_CSS@*/
/*@FILE:gen/kollazh.css@*/
/*@FILE:gen/b16.css@*/
/*@FILE:gen/p17.css@*/
/*@FILE:gen/r28.css@*/
/*@FILE:c9.css@*/
`;
