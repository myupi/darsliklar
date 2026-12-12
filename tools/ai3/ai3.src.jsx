// =============================================================================
// МОДУЛЬ «ИИ» · Урок 3 — «Что должно быть на сайте?»
// (облик «промпт в поле ИИ-приложения» поверх рамки CoddyCamp; 12.11.2026). Дети 11–14, проходят сами.
// Один самодостаточный JSX: канон курса (до пометки «УРОК») + урок.
// Сборка: node tools/ai3/build.mjs → lessons/ai/03-chto-na-sajte.jsx
// =============================================================================
/*@CANON@*/
// =============================================================================
// ===== УРОК 3 · «Что должно быть на сайте?» · модуль ai-m1-sayt =====
//
// ЗАМЫСЕЛ (план заказчика: каждый урок добавляет в промпт новый кусок; темы урока — структура страницы, блоки, контент,
// лендинг). Промпт Коди из трёх строк (пиццерия для студентов) даёт сайт с тремя общими карточками-заглушками, а
// гость ищет фото пицц, отзывы и адрес. Урок учит четвёртому вопросу формулы «Ichida nima?»: какие блоки на странице, в
// каком порядке (лендинг — одна страница, блоки рассказывают по порядку: что есть → доверие → действие) и какой
// контент внутри (настоящие цена и телефон — иначе ИИ придумает свои). Загадка (без имён): Коди думает, что ИИ сам
// знает, какие блоки нужны, — «он видел тысячи сайтов». Разгадка: ИИ ставит общий шаблон и выдумывает цифры; что
// нужно гостю, знаешь ты.
//
// ДУГА (17 экранов):
//   s1 крючок (промпт Коди без «Ichida nima?» → карточки-заглушки; карточка «гость ищет меню, отзывы, адрес»; загадка)
//   блоки: s2 показ (пусто → меню → + фото → + отзывы и адрес) · s3 сам (футбольный клуб: расписание, тренеры, адрес) ·
//          s4 что точнее (раунды «hamma narsa» / конкретные блоки)
//   порядок: s5 показ (адрес первым → по порядку рассказа → + цены; лендинг) · s6 сам — собрать порядок нажатиями
//          (курс плавания) · s7 вопрос гостя → блок (раунды)
//   перенос и контент: s8 сам (сервер Minecraft: фото, правила, вопросы) · s9 показ (ИИ выдумал цену и телефон —
//          «Taxmin» → настоящая цена → настоящий телефон) · s10 сам (кружок роботов: настоящие цена и телефон)
//   думать промптом: g1 лишние блоки (книжный магазин: оставить нужные) · det детектив (какой порядок дал сайт; какого
//          блока не хватает гостю) · s12 почини «hamma narsa» Коди · s13 четыре строки с нуля · s14 свой сайт
//   итог: q1 верно или нет · fin вывод с разгадкой, свой промпт и сайт, домашка.
//
// ОСОБЫЕ ПРАВИЛА УРОКА
//   · ИИ — симулятор (tools/ai1/ai1-kit.jsx, aiSite с pr.inside, insOf, blockEl): блоки вместо карточек-заглушек, ровно в
//     написанном порядке; «3 ta sharh» — число; цена и телефон из промпта, иначе придуманные с меткой «Taxmin».
//     Метки «Ichida nima?» (розовые) — у первых трёх блоков.
//   · Промпт ученика уходит ИИ всегда; проверка называет, чего не хватает.
//   · Узбекский — по /uzbekcha; в речи нет символов и цифр через тире.
//
// СИСТЕМА СЛОВ: blok — блок (ya'ni «sahifaning bir bo'limi»); lending — лендинг (ya'ni «bitta sahifali sayt»);
// kontent — контент (ya'ni «bloklar ichidagi ma'lumot»); sharh — отзыв; savol-javob — вопросы и ответы.
//
// ОБРАЩЕНИЕ: UZ — Siz, RU — «ты» без рода, EN — «you».
// =============================================================================
const META = {
  lessonId: 'ai-03-chto-na-sajte',
  module: 'ai-m1-sayt',
  lessonTitle: {
    uz: "3-dars. Saytda nima bo'ladi?",
    ru: 'Урок 3. Что должно быть на сайте?',
    en: 'Lesson 3. What goes on the site?'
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
  check: L3('Tekshirish', 'Проверить', 'Check'),
  erase: L3("O'chirish", 'Стереть', 'Erase'),
  clear: L3('Tozalash', 'Очистить', 'Clear'),
  send: L3('Yuborish', 'Отправить', 'Send'),
  thinking: L3('Yozyapti…', 'Пишет…', 'Typing…'),
  gen: L3("Sun'iy intellekt sayt yaratyapti", 'ИИ создаёт сайт', 'The AI is building the site'),
  kodi: L3('Kodi', 'Коди', 'Kodi'),
  hw: L3('Uyga vazifa', 'Домашнее задание', 'Homework'),
  copy: L3('Nusxalash', 'Копировать', 'Copy'),
  copied: L3('Nusxalandi', 'Скопировано', 'Copied'),
  finish: L3('Darsni tugatish', 'Завершить урок', 'Finish the lesson'),
  nextLesson: L3('Keyingi dars', 'Следующий урок', 'Next lesson'),
  next: L3("Sayt qanday ko'rinadi?", 'Как должен выглядеть сайт?', 'How should the site look?'),
  width: L3('Oyna kengligi', 'Ширина окна', 'Window width'),
  pc: L3('Kompyuter', 'Компьютер', 'Computer'),
  phone: L3('Telefon', 'Телефон', 'Phone'),
  hintN: L3('Yordam', 'Подсказка', 'Hint')
};

// ─────────────────────────────────────────────────────────────────────────────
// ТЕКСТЫ. Звучат: say, says, magic, done, ok, msgs, hints, help, why, hint1, hint2 …; печатаются: eyebrow, ask, card,
// строки промптов.
// ─────────────────────────────────────────────────────────────────────────────
const BUY = L3('Buyurtma', 'Заказ', 'Request');
// Общие ответы проверки «Ichida nima?».
const M = {
  empty: L3("«Ichida nima?» qatori hali bo'sh turibdi. Saytda qanday bloklar bo'lishini shu yerga yozing.", 'Напиши в строку «Что внутри?»: какие блоки будут на сайте?', 'Write in the “What’s inside?” line: which blocks go on the site?'),
  vague: L3("«Hamma narsa» deb yozsangiz, sun'iy intellekt umumiy shablon qo'yib qo'yadi. Bloklarni nomma-nom yozing, masalan, menyu, rasmlar, aloqa.", 'Если написать «всё», ИИ поставит общий шаблон. Назови блоки по именам: меню, фото, контакты.', 'If you write “everything”, the AI uses a generic template. Name the blocks: menu, photos, contact.'),
  none: L3("Sun'iy intellekt bu so'zlardan birorta ham blokni tanimadi. Masalan, rasmlar, narxlar, sharhlar, jadval yoki aloqa deb yozib ko'ring.", 'ИИ не узнал по этим словам ни одного блока. Например: фото, цены, отзывы, расписание, контакты.', 'The AI didn’t recognise any blocks. For example: photos, prices, reviews, schedule, contact.')
};
const C = {
  s1: {
    eyebrow: L3("Saytda nima bo'ladi?", 'Что на сайте?', 'What goes on it?'),
    say: L3("Salom! Bugun pitsa do'koniga sayt yasaymiz. Uchta qator tayyor — sayt zo'r chiqishi kerak! «Yuborish»ni bosing.",
           'Привет! Сегодня делаем сайт пиццерии. Три строки готовы — сайт должен выйти отличным! Нажми «Отправить».',
           'Hi! Today we build a site for a pizza shop. Three lines are ready, so the site should be great! Tap “Send”.'),
    what: L3("Pitsa do'koni sayti", 'Сайт пиццерии', 'A pizza shop site'),
    why: L3('odamlar pitsa buyurtma qilsin', 'чтобы люди заказывали пиццу', 'get people to order pizza'),
    who: L3("pitsani yaxshi ko'radigan talabalar", 'студенты, которые любят пиццу', 'students who love pizza'),
    empty: L3("Bu yerda sun'iy intellekt yaratgan sayt chiqadi", 'Здесь появится сайт, который сделает ИИ', 'The site the AI makes will appear here'),
    magic: L3("Chiroyli-ku, lekin ichida uchta umumiy kartochka, xolos. Mehmon pitsa rasmlari, fikrlar va manzilni qidiryapti!",
           'Красиво, но внутри только три общие карточки. А гость ищет фото пицц, отзывы и адрес!',
           'Pretty, but there are just three generic cards inside. The visitor is looking for pizza photos, reviews and the address!'),
    done: L3("Menimcha, sun'iy intellekt kerakli bloklarni o'zi biladi — minglab saytlarni ko'rgan-ku! Siz-chi, rozimisiz?",
           'По-моему, ИИ сам знает, какие блоки нужны, — он видел тысячи сайтов! А ты как думаешь?',
           'I think the AI knows the right blocks itself; it’s seen thousands of sites! Do you agree?'),
    seen: { h: L3('Mehmon nima dedi', 'Что сказал гость', 'What the visitor said'), t: L3("Talaba: «Pitsalar qanday ko'rinadi? Boshqalar nima deydi? Do'kon qayerda?»", 'Студент: «Как выглядят пиццы? Что говорят другие? Где пиццерия?»', 'A student: “What do the pizzas look like? What do others say? Where’s the shop?”') },
    ask: L3('«Yuborish»ni bosing', 'Нажми «Отправить»', 'Tap “Send”'),
    askDone: L3("Saytda mehmonga kerakli bloklar yo'q", 'На сайте нет нужных гостю блоков', 'The site lacks the blocks the visitor needs')
  },
  s2: {
    eyebrow: L3('Ichida nima?', 'Что внутри?', 'What’s inside?'),
    help: [
      L3("Promptning eng pastki qatoriga bir qarang-chi, keyin saytdagi bloklarning sarlavhalariga ham. Qatorga qanday so'z yozilsa, saytda xuddi shunday blok chiqyapti.", 'Посмотри на строку промпта и на заголовки блоков сайта.', 'Look at the prompt line and at the block titles on the site.'),
      L3("Saytning har bir shunday bo'limi blok deyiladi. «Ichida nima?» qatoriga qaysi bloklar kerakligini bittalab sanab chiqamiz, sun'iy intellekt esa ularni saytga qo'yib beradi.", 'Блок — это одна часть страницы. В строке «Что внутри?» перечисляем нужные блоки.', 'A block is one part of the page. In the “What’s inside?” line we list the blocks we need.'),
      L3("Kitobning mundarijasi bor-ku: boblar ro'yxatiga qarab, kitob ichida nima borligini darrov bilib olasiz. «Ichida nima?» qatori ham saytning mundarijasi bo'ladi.", 'Как оглавление книги: по списку глав сразу видно, что внутри.', 'It’s like a book’s table of contents: the chapter list shows what’s inside.')
    ],
    say: L3("To'rtinchi savol: saytning ichida nima? Sayt bloklardan yig'iladi, ya'ni bo'limlardan. Hozir bu qator bo'sh.",
             'Четвёртый вопрос: что внутри сайта? Сайт собирается из блоков, то есть разделов. Сейчас эта строка пустая.',
             'Fourth question: what’s inside the site? A site is built from blocks, that is, sections. This line is empty now.'),
    i1: L3('menyu', 'меню', 'menu'),
    i2: L3('menyu, rasmlar', 'меню, фото', 'menu, photos'),
    i3: L3('menyu, rasmlar, sharhlar va manzil', 'меню, фото, отзывы и адрес', 'menu, photos, reviews and address'),
    says: [
      L3("«Menyu» deb yozdik — ana, pitsalar va narxlar chiqdi!", 'Написали «меню» — вот пиццы и цены!', 'We wrote “menu”: here are the pizzas and prices!'),
      L3("Sharhlar va manzilni qo'shdik — har bir so'z alohida blok bo'ldi.", 'Добавили отзывы и адрес — каждое слово стало отдельным блоком.', 'We added reviews and the address: each word became its own block.')
    ],
    done: L3("«Ichida nima?»ga qaysi bloklar kerakligini yozamiz.", 'В «Что внутри?» пишем, какие блоки нужны.', 'In “What’s inside?” we write which blocks we need.'),
    asks: [L3("Qarang: umumiy kartochkalar", 'Смотри: общие карточки', 'Watch: generic cards'), L3('Qarang: menyu', 'Смотри: меню', 'Watch: a menu'),
      L3("Qarang: rasmlar qo'shildi", 'Смотри: добавились фото', 'Watch: photos added'), L3('Qarang: sharhlar va manzil', 'Смотри: отзывы и адрес', 'Watch: reviews and address')],
    askDone: L3("«Ichida nima?» — saytning bloklari", '«Что внутри?» — это блоки сайта', '“What’s inside?” is the site’s blocks')
  },
  s3: {
    eyebrow: L3('Qanday bloklar?', 'Какие блоки?', 'Which blocks?'),
    card: { h: BUY, t: L3("Ota-onalar doim so'raydi: «Mashg'ulotlar qachon? Murabbiylar kim? Klub qayerda?»", 'Родители всегда спрашивают: «Когда тренировки? Кто тренеры? Где клуб?»', 'Parents always ask: “When are practices? Who are the coaches? Where’s the club?”') },
    say: L3("Futbol klubi buyurtmasida ota-onalarning uchta savoli bor. Har biriga javob beradigan blokni yozing.",
         'В заказе футбольного клуба три вопроса родителей. Напиши блок, который отвечает на каждый.',
         'The football club order has three questions from parents. Write a block that answers each one.'),
    what: L3('Futbol klubimiz sayti', 'Сайт нашего футбольного клуба', 'Our football club site'),
    why: L3('bolalar klubga yozilsin', 'чтобы дети записывались в клуб', 'get kids to sign up for the club'),
    who: L3("futbolni yaxshi ko'radigan 10–12 yoshli bolalar", 'дети 10–12 лет, которые любят футбол', 'kids aged 10–12 who love football'),
    ph: L3('saytda qanday bloklar?', 'какие блоки на сайте?', 'which blocks?'),
    msgs: {
      schedule: L3("Ota-onalar «Mashg'ulotlar qachon?» deb so'rayapti-ku. Bu savolga jadval bloki javob beradi.", 'Когда тренировки? На это отвечает расписание.', 'When are practices? The schedule answers that.'),
      team: L3("«Murabbiylar kim?» degan savol hali javobsiz qoldi. Murabbiylar uchun ham alohida blok kerak.", 'Кто тренеры? Для них тоже нужен блок.', 'Who are the coaches? They need a block too.'),
      contact: L3("Klub qayerdaligini sayt hali aytmayapti. Buning uchun manzil yoki aloqa bloki kerak.", 'Где клуб? Нужен блок с адресом или контактами.', 'Where’s the club? You need an address or contact block.')
    },
    hints: [
      L3("Buyurtmani yana bir o'qing-chi: ota-onalar nechta savol beryapti? Har bir savolga bittadan blok kerak bo'ladi.", 'В заказе три вопроса. На каждый — свой блок.', 'The request has three questions. One block for each.'),
      L3("«Qachon?» degan savolga jadval javob beradi, «Kim?» degan savolga murabbiylar bloki, «Qayerda?» degan savolga esa manzil.", '«Когда» — это расписание. «Кто» — тренеры. «Где» — адрес.', '“When” is the schedule. “Who” is the coaches. “Where” is the address.'),
      L3("Pastda namuna chiqdi. Uchta blokni xuddi shunday, vergul bilan yozing-da, «Yuborish»ni bosing.", 'Напиши как в образце и нажми «Отправить».', 'Write it like the example and tap Send.')
    ],
    sample: L3('jadval, murabbiylar, manzil', 'расписание, тренеры, адрес', 'schedule, coaches, address'),
    ok: L3("Zo'r! Saytda jadval, murabbiylar va manzil chiqdi. Endi ota-onalar qaysi savolni bermasin, javobini shu yerdan topadi.", 'Огонь! На сайте появились расписание, тренеры и адрес. Теперь родители найдут ответ на каждый вопрос.', 'Awesome! The schedule, coaches and address blocks appeared. Now parents can answer every question.'),
    ask: L3("«Ichida nima?» qatorini yozing", 'Напиши строку «Что внутри?»', 'Write the “What’s inside?” line')
  },
  s4: {
    eyebrow: L3('Qaysi biri aniqroq?', 'Что точнее?', 'Which is clearer?'),
    say: L3("Bir xil sayt uchun ikki kishi «Ichida nima?» qatorini ikki xil yozibdi. Qaysi biri sun'iy intellektga ko'proq yordam berarkin? Har safar aniqrog'ini tanlang.", 'Теперь проверь себя. Какое из двух «Что внутри?» больше поможет ИИ?', 'Now check yourself. Which of the two “What’s inside?” lines helps the AI more?'),
    card: L3('Savol', 'Вопрос', 'Question'),
    q: L3("Qaysi «Ichida nima?» aniqroq?", 'Какое «Что внутри?» точнее?', 'Which “What’s inside?” is clearer?'),
    ask: L3('Aniqroq javobni tanlang', 'Выбери более точный вариант', 'Pick the clearer one'),
    hint1: L3("Qaysi variantda bloklar nomma-nom aytilgan-u, qaysi birida shunchaki umumiy so'z turibdi?", 'Где блоки названы по именам?', 'Which one names the blocks?'),
    hint2: L3("«Hamma narsa» yoki «zo'r bo'limlar» degan so'zlar juda umumiy. Sun'iy intellekt ulardan blok yasay olmaydi.", '«Всё», «крутые разделы» — слишком общие: из них ИИ блоки не сделает.', '“Everything” or “cool sections” are too general: the AI can’t make blocks from them.'),
    items: [
      { a: L3('hamma narsa', 'всё', 'everything'), b: L3('menyu, narxlar, manzil', 'меню, цены, адрес', 'menu, prices, address'), right: 'b',
        why: L3("Ikkinchi variantda har bir blokning nomi aniq yozilgan: menyu, narxlar va manzil.", 'Во втором назван каждый блок.', 'The second one names every block.') },
      { a: L3('rasmlar, sharhlar, aloqa', 'фото, отзывы, контакты', 'photos, reviews, contact'), b: L3("zo'r bo'limlar", 'крутые разделы', 'cool sections'), right: 'a',
        why: L3("Birinchi variantda uchta blok bittalab sanab o'tilgan. «Zo'r bo'limlar» esa sun'iy intellektga hech narsa aytmaydi.", 'Первый точный: перечислены три блока.', 'The first one is precise: three blocks are listed.') },
      { a: L3('kerakli narsalar', 'всё нужное', 'all the necessary stuff'), b: L3("jadval, ustozlar, savol-javob", 'расписание, наставники, вопросы и ответы', 'schedule, teachers, FAQ'), right: 'b',
        why: L3("«Kerakli narsalar» nima ekanini faqat siz bilasiz, sun'iy intellekt buni bilmaydi. Ikkinchi variantda esa ular nomma-nom yozilgan.", 'Что именно нужно — знаешь только ты. Во втором это написано.', 'Only you know what’s needed. The second one says it.') }
    ],
    right: L3("Xuddi shunday!", 'Точно!', 'Exactly!'),
    ok: L3("Uchala savolda ham aniq variantni tanladingiz. Endi «hamma narsa» degan so'z sizni aldolmaydi!", 'Всё верно! Ты отличаешь общее слово от точных блоков.', 'All correct! You can tell a general word from precise blocks.')
  },
  s5: {
    eyebrow: L3('Bloklar tartibi', 'Порядок блоков', 'Block order'),
    help: [
      L3("Promptdagi so'zlar qaysi tartibda turganiga qarang-chi. Keyin saytdagi bloklarni tepadan pastga sanab chiqing: tartibi bir xilmi?", 'Посмотри на порядок слов в строке промпта и на порядок блоков на сайте.', 'Look at the word order in the prompt line and the block order on the site.'),
      L3("Bunday bitta sahifali saytni lending deyishadi. Lending xuddi hikoyaga o'xshaydi: oldin mehmonga nima borligini ko'rsatadi, keyin uni ishontiradi, oxirida esa nima qilishni aytadi.", 'Лендинг — одностраничный сайт — похож на рассказ: сначала что у нас есть, потом доверие, в конце действие.', 'A landing page, that is, a one-page site, is like a story: first what we offer, then trust, and finally action.'),
      L3("Do'stingizga kino haqida gapirib bersangiz, oxiridan boshlamaysiz-ku! Saytni ham mehmon tepadan pastga, xuddi hikoyadek o'qiydi.", 'Рассказывая другу про фильм, ты не начинаешь с конца. Сайт тоже читают сверху вниз.', 'When you tell a friend about a film, you don’t start at the end. A site is read top to bottom too.')
    ],
    say: L3("Bloklar tartibi ham muhim. Men aloqani birinchi yozdim — mehmon lagerni ko'rmay turib telefonni ko'ryapti.",
             'Порядок блоков тоже важен. Я написал контакты первыми — гость видит телефон, ещё не увидев лагерь.',
             'Block order matters too. I wrote contacts first, so the visitor sees the phone before seeing the camp.'),
    what: L3('Yozgi lager sayti', 'Сайт летнего лагеря', 'A summer camp site'),
    why: L3('bolalar lagerga yozilsin', 'чтобы детей записывали в лагерь', 'get kids signed up for camp'),
    who: L3('8–12 yoshli bolalar', 'дети 8–12 лет', 'kids aged 8–12'),
    o0: L3('aloqa, sharhlar, rasmlar', 'контакты, отзывы, фото', 'contact, reviews, photos'),
    o1: L3('rasmlar, sharhlar, aloqa', 'фото, отзывы, контакты', 'photos, reviews, contact'),
    o2: L3('rasmlar, narxlar, sharhlar, aloqa', 'фото, цены, отзывы, контакты', 'photos, prices, reviews, contact'),
    says: [
      L3("O'rnini almashtirdik — saytdagi bloklar ham joy almashdi!", 'Поменяли местами — и блоки на сайте поменялись!', 'We swapped them, and the blocks on the site swapped too!'),
      L3("Narxlarni qo'shdik — sayt hikoyadek bo'ldi. Bunday bir sahifali sayt — lending.", 'Добавили цены — сайт стал как рассказ. Такой одностраничный сайт — лендинг.', 'We added prices, and the site reads like a story. A one-page site like this is a landing page.')
    ],
    done: L3("Oldin nima borligini ko'rsatamiz, keyin ishontiramiz, oxirida nima qilishni aytamiz.", 'Сначала показываем, что есть, потом убеждаем, в конце говорим, что делать.', 'First show what there is, then convince, and finally say what to do.'),
    asks: [L3('Qarang: aloqa birinchi', 'Смотри: контакты первыми', 'Watch: contact first'), L3("Qarang: to'g'ri tartib", 'Смотри: правильный порядок', 'Watch: the right order'), L3('Qarang: lending', 'Смотри: лендинг', 'Watch: a landing page')],
    askDone: L3('Bloklar yozilgan tartibda chiqadi', 'Блоки идут в написанном порядке', 'Blocks follow the written order')
  },
  s6: {
    eyebrow: L3("Tartibni yig'ing", 'Собери порядок', 'Build the order'),
    card: { h: BUY, t: L3("Mehmon oldin hovuz rasmlarini ko'rsin, keyin narxni bilsin, keyin boshqa ota-onalar fikrini o'qisin, oxirida qo'ng'iroq qilsin.", 'Пусть гость сначала увидит фото бассейна, потом узнает цену, потом прочитает отзывы других родителей, а в конце позвонит.', 'The visitor should first see photos of the pool, then learn the price, then read other parents’ reviews, and finally call.') },
    say: L3("Suzish kursi tartibni aniq yozibdi. Bloklarni buyurtmadagi tartibda bosing.",
         'Курс плавания точно написал порядок. Нажимай блоки в порядке из заказа.',
         'The swimming course wrote the order exactly. Tap the blocks in the order from the request.'),
    what: L3('Suzish kursi sayti', 'Сайт курса плавания', 'A swimming course site'),
    why: L3('bolalar kursga yozilsin', 'чтобы детей записывали на курс', 'get kids signed up for the course'),
    who: L3('6–9 yoshli bolalar va ularning ota-onalari', 'дети 6–9 лет и их родители', 'kids aged 6–9 and their parents'),
    chips: { reviews: L3('Sharhlar', 'Отзывы', 'Reviews'), contact: L3('Aloqa', 'Контакты', 'Contact'), gallery: L3('Rasmlar', 'Фото', 'Photos'), prices: L3('Narxlar', 'Цены', 'Prices') },
    ph: L3('bloklarni tartib bilan bosing', 'нажимай блоки по порядку', 'tap the blocks in order'),
    msgs: {
      empty: L3("Qator hali bo'm-bo'sh. Prompt ostidagi bloklarni bosing, ular shu yerga tushadi.", 'Нажимай блоки: они попадут в строку «Что внутри?».', 'Tap the blocks: they go into the “What’s inside?” line.'),
      short: L3("Oz qoldi! Buyurtmada to'rtta narsa so'ralgan, qatorda esa hali hammasi yo'q.", 'Ещё не все блоки: в заказе четыре вещи.', 'Not all the blocks yet: the request has four things.'),
      order: L3("Bloklarning hammasi bor, lekin tartibi buyurtmadagidek emas. Buyurtmani yana bir o'qib ko'ring-chi: mehmon eng oldin nimani ko'rishi kerak?", 'Блоки есть, но порядок другой. Перечитай заказ: что гость видит сначала?', 'The blocks are there, but the order is different. Re-read the request: what does the visitor see first?')
    },
    hints: [
      L3("Buyurtmada «oldin», «keyin», «oxirida» degan so'zlar bor. Ular sizga tartibni aytib turibdi.", 'Смотри на слова в заказе: сначала, потом, в конце.', 'Look at the words in the request: first, then, finally.'),
      L3("Eng oldin hovuzning rasmlari keladi, eng oxirida aloqa turadi. O'rtada narxlar bilan sharhlar bo'ladi, qaysi biri oldin ekanini buyurtmadan toping.", 'Сначала фото, в конце контакты. В середине цены и отзывы.', 'Photos first, contact last. Prices and reviews in between.'),
      L3("Bloklarning to'g'ri tartibi pastdagi namunada turibdi. Ularni shu tartibda bittalab tanlang-da, «Yuborish»ni bosing.", 'Нажми блоки как в образце и нажми «Отправить».', 'Tap the blocks in the example’s order and tap Send.')
    ],
    sample: L3('rasmlar, narxlar, sharhlar, aloqa', 'фото, цены, отзывы, контакты', 'photos, prices, reviews, contact'),
    ok: L3("Ajoyib! Bloklar buyurtmadagidek terildi: rasmlar, narxlar, sharhlar va aloqa. Mana sizga haqiqiy lending!", 'Класс! Блоки ровно в порядке заказа: фото, цены, отзывы и контакты. Настоящий лендинг!', 'Great! The blocks are in the exact order of the request: photos, prices, reviews and contact. A real landing page!'),
    ask: L3('Bloklarni tartib bilan bosing', 'Нажми блоки по порядку', 'Tap the blocks in order')
  },
  s7: {
    eyebrow: L3('Qaysi blok?', 'Какой блок?', 'Which block?'),
    say: L3("Sezdingizmi, har bir blok mehmonning bitta savoliga javob beradi. Kartochkada mehmonning savoli yozilgan: uni o'qing-da, shu savolga qaysi blok javob berishini tanlang.", 'Каждый блок отвечает на один вопрос гостя. Я говорю вопрос, а ты выбираешь, какой блок на него отвечает.', 'Each block answers one visitor question. I say a question, and you choose which block answers it.'),
    card: L3('Mehmon savoli', 'Вопрос гостя', 'Visitor’s question'),
    ask: L3('Javob beradigan blokni tanlang', 'Выбери блок, который отвечает', 'Pick the block that answers'),
    hint1: L3("Savolning boshidagi so'zga qarang-chi: «qancha», «qayerda», «qachon» yoki «qanday»? Kerakli blokni aynan shu so'z aytib beradi.", 'Смотри на слово в вопросе: сколько, где, когда, кто?', 'Look at the question word: how much, where, when, who?'),
    hint2: L3("«Qancha?» deb so'rasa, narxlar bloki kerak bo'ladi. «Qayerda?» deb so'rasa, aloqa, «Qachon?» deb so'rasa, jadval. Boshqalarning fikrini esa sharhlar aytadi.", '«Сколько» — цены. «Где» — контакты. «Когда» — расписание. «Что говорят другие» — отзывы.', '“How much” is prices. “Where” is contact. “When” is the schedule. “What do others say” is reviews.'),
    items: [
      { t: L3('Qancha turadi?', 'Сколько стоит?', 'How much is it?'), opts: ['prices', 'gallery', 'reviews'], right: 'prices', why: L3("Biror narsa qancha turishini narxlar bloki aytib beradi.", 'Цену показывает блок цен.', 'The prices block shows the cost.') },
      { t: L3("Manzili qayerda?", 'Где это находится?', 'Where is it?'), opts: ['schedule', 'contact', 'team'], right: 'contact', why: L3("Manzil bilan telefon raqami aloqa blokida turadi.", 'Адрес — в блоке контактов.', 'The address is in the contact block.') },
      { t: L3('Boshqalar nima deydi?', 'Что говорят другие?', 'What do others say?'), opts: ['faq', 'prices', 'reviews'], right: 'reviews', why: L3("Boshqa odamlar nima deganini sharhlar blokida o'qiymiz.", 'Мнения других — в отзывах.', 'Other people’s opinions are in the reviews.') },
      { t: L3("Mashg'ulot qachon?", 'Когда занятия?', 'When are the classes?'), opts: ['schedule', 'gallery', 'contact'], right: 'schedule', why: L3("Mashg'ulot qaysi kuni va soat nechada bo'lishi jadvalda yoziladi.", 'Дни и время — в расписании.', 'Days and times are in the schedule.') },
      { t: L3("Qanday ko'rinadi?", 'Как это выглядит?', 'What does it look like?'), opts: ['team', 'rules', 'gallery'], right: 'gallery', why: L3("Biror narsa qanday ko'rinishini so'z bilan emas, rasmlar bilan ko'rsatamiz.", 'Как выглядит — показывают фото.', 'Photos show what it looks like.') }
    ],
    right: L3("To'ppa-to'g'ri!", 'Точно!', 'Exactly!'),
    ok: L3("Beshala savolga ham kerakli blokni topdingiz. Endi mehmon nima deb so'rasa ham, qaysi blok kerakligini darrov bilasiz!", 'Класс! Ты находишь блок на каждый вопрос.', 'Great! You find the right block for every question.')
  },
  s9: {
    eyebrow: L3('Kontent', 'Контент', 'Content'),
    help: [
      L3("Narx bilan telefon raqamining yonida kulrang «Taxmin» degan belgi turibdi. Shunga bir qarang-chi.", 'Посмотри на серые метки «Догадка» у цены и телефона.', 'Look at the grey “Guess” labels next to the price and phone.'),
      L3("Bloklar ichidagi ma'lumotni kontent deyishadi. Promptda raqam yozilmasa, sun'iy intellekt kontentni o'zi to'qib chiqaradi, «Taxmin» belgisi aynan shuni bildiradi.", 'Контент — это то, что внутри блоков. Не написанные цифры ИИ придумывает сам.', 'Content is what’s inside the blocks. Numbers you don’t write, the AI makes up.'),
      L3("Do'stingizga telefon raqamingizni aytmasangiz, u taxmin qilib terib ko'radi-yu, boshqa odamga tushib qoladi. Sun'iy intellekt ham raqamni bilmasa, xuddi shunday taxmin qiladi.", 'Не скажешь другу свой номер — он наберёт наугад и попадёт не туда.', 'If you don’t tell a friend your number, they’ll guess and call the wrong one.')
    ],
    say: L3("Blok ichidagi ma'lumot — kontent. Men faqat «narxlar va aloqa» deb yozdim. Raqamlarni sun'iy intellekt o'zi to'qibdi!",
             'То, что внутри блока, — контент. Я написал только «цены и контакты». Цифры ИИ выдумал сам!',
             'What’s inside a block is content. I only wrote “prices and contacts”. The AI made up the numbers itself!'),
    what: L3('Rasm kursi sayti', 'Сайт курса рисования', 'A drawing course site'),
    why: L3('bolalar kursga yozilsin', 'чтобы дети записывались на курс', 'get kids to sign up for the course'),
    who: L3('9–12 yoshli bolalar', 'дети 9–12 лет', 'kids aged 9–12'),
    c0: L3('narxlar va aloqa', 'цены и контакты', 'prices and contact'),
    c1: L3("narxlar: oyiga 150 000 so'm, aloqa", 'цены: 150 000 сум в месяц, контакты', 'prices: 150,000 sum a month, contact'),
    c2: L3("narxlar: oyiga 150 000 so'm, aloqa: +998 90 555 11 22", 'цены: 150 000 сум в месяц, контакты: +998 90 555 11 22', 'prices: 150,000 sum a month, contact: +998 90 555 11 22'),
    says: [
      L3("Haqiqiy narxni yozdik — «Taxmin» belgisi yo'qoldi.", 'Написали настоящую цену — метка «Догадка» пропала.', 'We wrote the real price, and the “Guess” label disappeared.'),
      L3("Telefonni ham qo'shdik — endi hamma raqam haqiqiy.", 'Добавили и телефон — теперь все цифры настоящие.', 'We added the phone too: now every number is real.')
    ],
    done: L3("Narx, telefon, manzilni o'zimiz yozamiz. Aks holda sun'iy intellekt ularni to'qib chiqaradi.", 'Цену, телефон и адрес пишем сами. Иначе ИИ их выдумает.', 'We write the price, phone and address ourselves. Otherwise the AI makes them up.'),
    asks: [L3("Qarang: raqamlar o'ylab topilgan", 'Смотри: цифры придуманы', 'Watch: made-up numbers'), L3('Qarang: haqiqiy narx', 'Смотри: настоящая цена', 'Watch: the real price'), L3('Qarang: haqiqiy telefon', 'Смотри: настоящий телефон', 'Watch: the real phone')],
    askDone: L3("Aniq ma'lumotni o'zingiz yozing", 'Точные данные пиши сам', 'Write exact details yourself')
  },
  s10: {
    eyebrow: L3("Haqiqiy ma'lumot", 'Настоящие данные', 'Real details'),
    card: { h: BUY, t: L3("Robot kursi: oyiga 200 000 so'm, telefon +998 91 234 56 78. Saytda narx va aloqa bo'lsin, raqamlar to'g'ri bo'lsin.", 'Курс роботов: 200 000 сум в месяц, телефон +998 91 234 56 78. На сайте нужны цены и контакты — с правильными цифрами.', 'Robot course: 200,000 sum a month, phone +998 91 234 56 78. The site needs prices and contact, with the right numbers.') },
    say: L3("Robot kursi narx va telefonni yozibdi. Bloklar yoniga buyurtmadagi haqiqiy raqamlarni qo'shing.",
         'Курс роботов написал цену и телефон. Рядом с блоками добавь настоящие цифры из заказа.',
         'The robot course wrote its price and phone. Next to the blocks, add the real numbers from the order.'),
    what: L3('Robot kursi sayti', 'Сайт курса роботов', 'A robot course site'),
    why: L3("o'quvchilar kursga yozilsin", 'чтобы школьники записывались на курс', 'get students to sign up for the course'),
    who: L3("12–14 yoshli o'quvchilar", 'школьники 12–14 лет', 'students aged 12–14'),
    ph: L3('bloklar va ularning ichidagi raqamlar', 'блоки и цифры внутри', 'blocks and the numbers inside'),
    msgs: {
      blocks: L3("Buyurtmada narx bilan telefon so'ralgan-ku. Shuning uchun qatorda narxlar va aloqa bloklari bo'lishi kerak.", 'Нужны блоки цен и контактов: прочитай заказ.', 'You need prices and contact blocks: read the request.'),
      noPrice: L3("Narxlar bloki chiqdi, lekin narxning o'zi yozilmabdi, shuning uchun sun'iy intellekt uni o'zi o'ylab topdi. Buyurtmadagi narxni ham qo'shing.", 'Блок цен есть, но цена не написана — ИИ её придумал. Напиши цену из заказа.', 'There’s a prices block, but no price: the AI made one up. Write the price from the request.'),
      badPrice: L3("Saytdagi narx buyurtmadagi bilan mos kelmayapti. Raqamlarni buyurtma bilan bir solishtirib ko'ring.", 'Эта цена отличается от заказа. Проверь ещё раз.', 'That price doesn’t match the request. Check again.'),
      noPhone: L3("Aloqa bloki ham bor, lekin telefon raqami yozilmabdi. Qarang, sun'iy intellekt uni ham o'zidan to'qib qo'ydi. Buyurtmadagi raqamni yozing.", 'Блок контактов есть, но телефона нет — ИИ его придумал. Напиши номер из заказа.', 'There’s a contact block, but no phone: the AI made one up. Write the number from the request.'),
      badPhone: L3("Telefon raqamida qaysidir raqam boshqacha chiqdi. Buyurtmadagi raqam bilan bittalab solishtirib ko'ring.", 'Номер отличается от заказа. Проверь цифры.', 'The number doesn’t match the request. Check the digits.')
    },
    hints: [
      L3("Buyurtmaga qarang-chi: unda ikkita raqam bor. Biri narx, ikkinchisi telefon.", 'В заказе две цифры: цена и телефон.', 'The request has two numbers: the price and the phone.'),
      L3("Oldin blokning nomini yozing, keyin ikki nuqta qo'yib, uning raqamini. Masalan, narxlar so'zidan keyin narxning o'zi keladi.", 'После названия блока поставь двоеточие и напиши цифры.', 'After the block name put a colon and write the number.'),
      L3("Raqamlar adashib ketmasin deb, namunani pastga qo'yib qo'ydim. Undan ko'chirib yozing-da, «Yuborish»ni bosing.", 'Напиши как в образце и нажми «Отправить».', 'Write it like the example and tap Send.')
    ],
    sample: L3("narxlar: oyiga 200 000 so'm, aloqa: +998 91 234 56 78", 'цены: 200 000 сум в месяц, контакты: +998 91 234 56 78', 'prices: 200,000 sum a month, contact: +998 91 234 56 78'),
    ok: L3("Barakalla! Saytda haqiqiy narx bilan telefon turibdi, «Taxmin» belgilari ham yo'qoldi. Endi ota-onalar kursga bemalol qo'ng'iroq qila oladi.", 'Молодец! На сайте настоящие цена и телефон, меток «Догадка» нет. Теперь родители позвонят по правильному номеру.', 'Well done! The site shows the real price and phone, with no “Guess” labels. Now parents will call the right number.'),
    ask: L3('Narx va telefonni yozing', 'Напиши цену и телефон', 'Write the price and phone')
  },
  det: {
    eyebrow: L3('Detektiv', 'Детектив', 'Detective'),
    say: L3("Detektiv o'yini! Bloklarga qarang: qaysi «Ichida nima?» bu saytni yasagan?",
         'Игра в детектива! Посмотри на блоки: какое «Что внутри?» сделало этот сайт?',
         'Detective game! Look at the blocks: which “What’s inside?” made this site?'),
    ask: L3('Saytga qarab toping', 'Найди по сайту', 'Work it out from the site'),
    qWhich: L3("Qaysi «Ichida nima?» shu saytni yaratdi?", 'Какое «Что внутри?» дало этот сайт?', 'Which “What’s inside?” made this site?'),
    qMiss: L3('Mehmonga qaysi blok yetishmaydi?', 'Какого блока не хватает гостю?', 'Which block is the visitor missing?'),
    wantH: L3('Mehmon savoli', 'Вопрос гостя', 'Visitor’s question'),
    hint1: L3("Saytdagi bloklarning sarlavhalarini tepadan pastga bittalab o'qib chiqing.", 'Прочитай заголовки блоков сверху вниз.', 'Read the block titles from top to bottom.'),
    hint2: L3("Saytdagi bloklar promptdagi tartibda turishini unutmang. Agar mehmonning savoliga javob beradigan blok saytda bo'lmasa, aynan o'shani qo'shish kerak.", 'Порядок на сайте такой же, как в промпте. Если на вопрос гостя нет блока — его и нужно добавить.', 'The order on the site matches the prompt. If no block answers the visitor’s question, that’s the one to add.'),
    items: [
      { type: 'which', site: { what: L3("Pitsa do'koni sayti", 'Сайт пиццерии', 'A pizza shop site'), why: L3('odamlar pitsa buyurtma qilsin', 'чтобы люди заказывали пиццу', 'get people to order pizza'), inside: L3('rasmlar, menyu, aloqa', 'фото, меню, контакты', 'photos, menu, contact') },
        a: L3('menyu, rasmlar, aloqa', 'меню, фото, контакты', 'menu, photos, contact'), b: L3('rasmlar, menyu, aloqa', 'фото, меню, контакты', 'photos, menu, contact'), c: L3('rasmlar, sharhlar, aloqa', 'фото, отзывы, контакты', 'photos, reviews, contact'),
        right: 'b', why: L3("Saytda oldin rasmlar, keyin menyu, eng oxirida aloqa turibdi. Promptda xuddi shu tartib B variantda yozilgan.", 'На сайте сначала фото, потом меню, в конце контакты. Это B.', 'The site has photos first, then the menu, then contact. That’s B.') },
      { type: 'miss', site: { what: L3("Pitsa do'koni sayti", 'Сайт пиццерии', 'A pizza shop site'), why: L3('odamlar pitsa buyurtma qilsin', 'чтобы люди заказывали пиццу', 'get people to order pizza'), inside: L3('menyu, rasmlar', 'меню, фото', 'menu, photos') },
        want: L3("Mijoz: «Do'koningiz qayerda?»", 'Клиент: «А где находится пиццерия?»', 'A customer: “Where is your shop?”'), opts: ['contact', 'reviews', 'prices'], right: 'contact',
        why: L3("Bu saytda manzil hech qayerda ko'rinmayapti. Mijozga javob berish uchun aloqa blokini qo'shish kerak.", 'Адреса нет: нужно добавить блок контактов.', 'There’s no address: add a contact block.') },
      { type: 'which', site: { what: L3('Yozgi lager sayti', 'Сайт летнего лагеря', 'A summer camp site'), why: L3('bolalar lagerga yozilsin', 'чтобы детей записывали в лагерь', 'get kids signed up for camp'), inside: L3('jadval, narxlar, aloqa', 'расписание, цены, контакты', 'schedule, prices, contact') },
        a: L3('jadval, narxlar, aloqa', 'расписание, цены, контакты', 'schedule, prices, contact'), b: L3('narxlar, jadval, aloqa', 'цены, расписание, контакты', 'prices, schedule, contact'), c: L3('jadval, rasmlar, aloqa', 'расписание, фото, контакты', 'schedule, photos, contact'),
        right: 'a', why: L3("Bu yerda oldin jadval, keyin narxlar keladi, aloqa esa eng pastda. Shu tartib A variantda turibdi.", 'Сначала расписание, потом цены, в конце контакты. Это A.', 'Schedule first, then prices, then contact. That’s A.') },
      { type: 'miss', site: { what: L3('Suzish kursi sayti', 'Сайт курса плавания', 'A swimming course site'), why: L3('bolalar kursga yozilsin', 'чтобы детей записывали на курс', 'get kids signed up for the course'), inside: L3('rasmlar, narxlar, aloqa', 'фото, цены, контакты', 'photos, prices, contact') },
        want: L3("Ona: «Boshqa ota-onalar bu kurs haqida nima deydi?»", 'Мама: «А что говорят о курсе другие родители?»', 'A mum: “What do other parents say about this course?”'), opts: ['schedule', 'reviews', 'gallery'], right: 'reviews',
        why: L3("Saytda boshqa ota-onalarning fikri yo'q ekan. Onaning savoliga sharhlar bloki javob beradi.", 'Мнений других нет: нужен блок отзывов.', 'There are no opinions from others: a reviews block is needed.') }
    ],
    right: L3("Topdingiz!", 'Точно!', 'Exactly!'),
    ok: L3("Haqiqiy detektiv ekansiz! Saytning o'zidan promptni ham, yetishmayotgan blokni ham topib oldingiz.", 'Класс! Ты читаешь блоки сайта и находишь, чего не хватает.', 'Great! You read a site’s blocks and spot what’s missing.')
  },
  s14: {
    eyebrow: L3("O'z saytingiz", 'Твой сайт', 'Your site'),
    say: L3("Endi buyurtmachi — siz! To'rtala qatorni yozing, bloklarni mehmon o'qiydigan tartibda qo'ying.",
         'Теперь заказчик — ты! Напиши четыре строки, а блоки поставь в том порядке, как их читает гость.',
         'Now you’re the client! Write all four lines and put the blocks in the order a visitor reads them.'),
    phWhat: L3('nima yaratasiz?', 'что создаёшь?', 'what are you making?'),
    phWhy: L3('sayt nima qilishi kerak?', 'что должен сделать сайт?', 'what should the site do?'),
    phWho: L3('sayt kim uchun?', 'для кого сайт?', 'who is the site for?'),
    phIn: L3('saytda qanday bloklar?', 'какие блоки на сайте?', 'which blocks?'),
    msgs: {
      noWhat: L3("«Nima?» qatoridan boshlaymiz: qanday sayt yaratmoqchisiz?", 'Напиши строку «Что?»: какой сайт создаёшь?', 'Write the “What?” line: what site are you making?'),
      kind: L3("Bu hali faqat mavzu. Aniq bir narsani tanlang: klub, server, do'kon yoki bayram sayti.", 'Это только тема. Напиши конкретную вещь: сайт клуба, сервера, магазина или праздника.', 'That’s just a topic. Write a specific thing: a club, server, shop or party site.'),
      noWhy: L3("Endi «Nega?» qatorini to'ldiring: saytingiz nima ish qilib berishi kerak?", 'Теперь напиши строку «Зачем?»: что должен сделать сайт?', 'Now write the “Why?” line: what should the site do?'),
      pretty: L3("Bu ko'proq istakka o'xshaydi, maqsad emas. Sayt mehmon uchun aynan nima qilsin?", 'Это пожелание, а не цель. Что сайт должен сделать для гостя?', 'That’s a wish, not a goal. What should the site do for a visitor?'),
      goal: L3("Maqsadni aniq yozing: odamlar yozilsinmi, buyurtma qilsinmi yoki kelsinmi?", 'Напиши цель: чтобы записывались, заказывали или приходили?', 'Write the goal: should people sign up, order or come?'),
      noWho: L3("«Kim uchun?» qatorini ham unutmang: saytingizni kimlar ochadi?", 'Теперь напиши строку «Для кого?»: кто будет смотреть сайт?', 'Now write the “Who for?” line: who will look at the site?'),
      noIn: L3("Endi bugungi yangi qator, «Ichida nima?»: saytingizda qanday bloklar bo'ladi?", 'Теперь напиши строку «Что внутри?»: какие блоки на сайте?', 'Now write the “What’s inside?” line: which blocks?'),
      few: L3("Bitta blok bilan sayt juda bo'sh chiqadi. Mehmonga kerak bo'ladigan yana bir-ikkita blok qo'shing.", 'Одного блока мало. Добавь ещё один-два нужных гостю.', 'One block isn’t enough. Add one or two more the visitor needs.')
    },
    hints: [
      L3("Promptda to'rtta savol bor: «Nima?», «Nega?», «Kim uchun?» va «Ichida nima?». Har biriga bittadan qator ajratilgan.", 'Что? Зачем? Для кого? Что внутри? На каждый — строка.', 'What? Why? Who for? What’s inside? One line each.'),
      L3("Mehmon saytingizga kirganda nimani so'rashi mumkin? «Ichida nima?» qatoriga shu savollarga javob beradigan bloklarni yozing.", 'В «Что внутри?» напиши блоки, которые отвечают на вопросы гостя.', 'In “What’s inside?” write the blocks that answer the visitor’s questions.'),
      L3("Pastda futbol klubining namunasi bor. Xuddi shunday, lekin o'z saytingiz haqida yozing-da, «Yuborish»ni bosing.", 'Напиши как в образце и нажми «Отправить».', 'Write it like the example and tap Send.')
    ],
    sample: L3("Futbol klubimiz sayti · bolalar klubga yozilsin · 11–13 yoshli bolalar · rasmlar, jadval, aloqa", 'Сайт нашего футбольного клуба · чтобы ребята записывались в клуб · дети 11–13 лет · фото, расписание, контакты', 'Our football club site · get kids to sign up for the club · kids aged 11–13 · photos, schedule, contact'),
    ok: L3("Voy, zo'r chiqdi-ku! Bu to'rt qatorli prompt butunlay sizniki. Uyda uni haqiqiy sun'iy intellektga yuborib, nima chiqishini ko'rasiz.", 'Ого, классно! Это твой промпт из четырёх строк. Дома отправишь его настоящему ИИ.', 'Wow, great! That’s your four-line prompt. At home you’ll send it to a real AI.'),
    ask: L3("O'z saytingiz uchun to'rtta qatorni yozing", 'Напиши четыре строки для своего сайта', 'Write four lines for your own site')
  },
  fin: {
    eyebrow: L3('Xulosa', 'Вывод', 'Summary'),
    say: [
      { text: L3("Bahsda kim yutdi? Bloklarni yozmasak, sun'iy intellekt shablon qo'yadi va raqamlarni to'qiydi. Mehmonga nima kerakligini siz bilasiz!",
             'Кто выиграл спор? Без блоков ИИ ставит шаблон и выдумывает цифры. Что нужно гостю, знаешь ты!',
             'Who won the argument? Without blocks, the AI uses a template and makes up numbers. You know what the visitor needs!'), k: 'riddle' },
      { text: L3("Mana to'rt qatorli promptingiz va saytingiz!", 'Вот твой промпт из четырёх строк и сайт!', 'Here’s your four-line prompt and your site!'), k: 'own' },
      { text: L3("«Ichida nima?» — kerakli bloklar, to'g'ri tartib va haqiqiy raqamlar. Keraksiz blok yozmaymiz.", '«Что внутри?» — нужные блоки, верный порядок и настоящие цифры. Лишних блоков не пишем.', '“What’s inside?”: the right blocks, the right order and real numbers. No extra blocks.'), k: 'in' },
      { text: L3("Uyga: promptni haqiqiy sun'iy intellektga yuboring. Keyingi dars — sayt qanday ko'rinadi?",
             'Дома отправь промпт настоящему ИИ. На следующем уроке — как выглядит сайт?',
             'At home, send the prompt to a real AI. Next lesson: how does the site look?') }
    ],
    roles: { what: L3("aniq narsa: turnir, klub, do'kon", 'конкретная вещь: турнир, клуб, магазин', 'a specific thing: tournament, club, shop'), why: L3('maqsad: sayt nima qilsin', 'цель: что сделает сайт', 'the goal: what the site should do'),
      who: L3("auditoriya: yoshi, kimligi, nimani yaxshi ko'radi", 'аудитория: возраст, кто они, что любят', 'the audience: age, who they are, what they love'),
      in: L3("bloklar: qaysi, qanday tartibda, haqiqiy ma'lumot bilan", 'блоки: какие, в каком порядке, с настоящими данными', 'blocks: which, in what order, with real details') },
    hw: L3("Promptingizni haqiqiy sun'iy intellektga yuboring va saytingizni yarating.", 'Отправь свой промпт настоящему ИИ и сделай свой сайт.', 'Send your prompt to a real AI and make your site.'),
    ask: L3('Promptingiz va saytingizga qarang', 'Посмотри на свой промпт и сайт', 'Look at your prompt and your site')
  },
  qz: {
    eyebrow: L3("Tezkor tekshiruv", 'Быстрая проверка', 'Quick check'),
    say: L3("Tezkor tekshiruv! Qaysi qator aniqroq va mehmonning savoliga qaysi blok javob beradi?",
             'Быстрая проверка! Какая строка точнее и какой блок отвечает на вопрос гостя?',
             'Quick check! Which line is more exact, and which block answers the visitor’s question?')
  }
};

/*@L2_HELPERS@*/

// Ключи реплик урока — для прогрева озвучки (heroLines).
Object.assign(SPOKEN, { help: 1, says: 1, magic: 1, msgs: 1, hint1: 1, hint2: 1, why: 1, items: 1, right: 1 });
Object.assign(NOT_SPOKEN_IN, { items: { a: 1, b: 1, c: 1, site: 1, right: 1, opts: 1, want: 1 } });

/*@FILE:gen/b16-chrome.jsx@*/

/*@FILE:gen/p17-skin.jsx@*/

/*@FILE:gen/kollazh-paper-data.jsx@*/

/*@FILE:gen/kollazh-paper.jsx@*/

/*@FILE:gen/kollazh-kit.jsx@*/

/*@FILE:gen/kollazh-trans.jsx@*/

/*@FILE:../ai1/ai1-engine.jsx@*/

/*@FILE:../ai1/ai1-kit.jsx@*/

/*@FILE:../ai1/ai-common.jsx@*/

/*@FILE:ai3-screens.jsx@*/

const LESSON_CSS = CANON_SCREEN_CSS + `
/*@L2_CSS@*/
/*@FILE:gen/kollazh.css@*/
/*@FILE:gen/b16.css@*/
/*@FILE:gen/p17.css@*/
/*@FILE:gen/r28.css@*/
/*@FILE:../css17/c17.css@*/
/*@FILE:../ai1/ai1.css@*/
/*@FILE:ai3.css@*/
`;
