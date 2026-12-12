// =============================================================================
// МОДУЛЬ «ИИ» · Урок 5 — «Как сайт должен вести себя?»
// (облик «промпт в поле ИИ-приложения» поверх рамки CoddyCamp; 12.11.2026). Дети 11–14, проходят сами.
// Один самодостаточный JSX: канон курса (до пометки «УРОК») + урок.
// Сборка: node tools/ai5/build.mjs → lessons/ai/05-kak-vedet-sebya.jsx
// =============================================================================
/*@CANON@*/
// =============================================================================
// ===== УРОК 5 · «Как сайт должен вести себя?» · модуль ai-m1-sayt =====
//
// ЗАМЫСЕЛ (план заказчика: каждый урок добавляет в промпт новый кусок; темы урока — hover, анимации, адаптивность,
// реакции элементов). Коди пишет для семейного кафе «jonli va qiziqarli bo'lsin», и ИИ делает сайт, где всё прыгает и
// крутится, а кнопка «Заказать» убегает от мыши. Урок учит шестому вопросу формулы «Qanday ishlaydi?»: поведение =
// когда (ustiga kelganda, bosilganda, sahifa ochilganda, telefonda) + что + что делает. Загадка (без имён): Коди думает,
// что чем больше движения, тем сайт живее и лучше. Разгадка: движение должно помогать — кнопка говорит «нажми меня»,
// после нажатия сайт отвечает, на телефоне меню находится; когда прыгает всё, глаза устают и кнопку не нажать.
//
// ДУГА (18 экранов):
//   s1 крючок (шесть строк, «Qanday ishlaydi?» = «jonli va qiziqarli bo'lsin» → всё прыгает, кнопка убегает; загадка)
//   наведение: s2 показ (пусто → цвет → цвет и рост → карточки поднимаются) · s3 сам (пиццерия: карточки меню растут) ·
//              s4 что точнее (раунды)
//   нажатие: s5 показ (пусто → «Rahmat» → вопрос раскрывается) · s6 сам (книжный: «Savatga qo'shildi») ·
//            s7 когда это сработало (раунды)
//   открытие и телефон: s8 показ (сразу → по очереди → заголовок сверху → кнопка мигает) · s9 сам (выставка) ·
//            s10 показ (компьютер → телефон: меню пропало → ☰ → кнопка внизу) · s11 сам (лагерь: ☰)
//   думать промптом: g1 «когда?» (Коди: «tugma kattalashsin» → кнопка всегда большая) · det детектив (какая строка дала
//            поведение) · s12 почини «jonli va qiziqarli» Коди (кафе) · s13 три поведения · s14 свой сайт
//   итог: q1 верно или нет · fin вывод с разгадкой, свой промпт из шести строк и сайт, домашка.
//
// ОСОБЫЕ ПРАВИЛА УРОКА
//   · ИИ — симулятор (tools/ai1/ai1-kit.jsx, aiSite с pr.beh, behOf, behCss, behEls): настоящие :hover, transition,
//     @keyframes, @media на странице. Курсор показа (одобрен заказчиком 07.11.2026) сам наводит, нажимает, окно
//     сужается до телефона — сайт честно отвечает; без поведения — ничего не происходит. Нет «когда» — просто вид
//     (кнопка всегда большая); нет «что делает» — догадка ИИ («Taxmin»); «jonli» — всё прыгает. Метки «Qanday ishlaydi?»
//     (янтарные) — у того, что ведёт себя.
//   · Промпт ученика уходит ИИ всегда; проверка называет, чего не хватает.
//   · Узбекский — по /uzbekcha; в речи нет символов (☰ — «uch chiziqli tugma»).
//
// СИСТЕМА СЛОВ: ustiga kelganda — при наведении (hover, ya'ni sichqoncha ustiga kelganda); bosilganda — при нажатии;
// sahifa ochilganda — при открытии страницы; telefonda — на телефоне; animatsiya (ya'ni silliq harakat); moslashuvchan
// sayt (ya'ni telefon ekraniga moslashadi); xabar — сообщение.
//
// ОБРАЩЕНИЕ: UZ — Siz, RU — «ты» без рода, EN — «you».
// =============================================================================
const META = {
  lessonId: 'ai-05-kak-vedet-sebya',
  module: 'ai-m1-sayt',
  lessonTitle: {
    uz: '5-dars. Sayt qanday ishlaydi?',
    ru: 'Урок 5. Как сайт должен вести себя?',
    en: 'Lesson 5. How should the site behave?'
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
  send: L3('Yuborish', 'Отправить', 'Send'),
  thinking: L3('Yozyapti…', 'Пишет…', 'Typing…'),
  gen: L3("Sun'iy intellekt sayt yaratyapti", 'ИИ создаёт сайт', 'The AI is building the site'),
  kodi: L3('Kodi', 'Коди', 'Kodi'),
  hw: L3('Uyga vazifa', 'Домашнее задание', 'Homework'),
  copy: L3('Nusxalash', 'Копировать', 'Copy'),
  copied: L3('Nusxalandi', 'Скопировано', 'Copied'),
  finish: L3('Darsni tugatish', 'Завершить урок', 'Finish the lesson'),
  nextLesson: L3('Keyingi dars', 'Следующий урок', 'Next lesson'),
  next: L3('Aniq talablar qanday beriladi?', 'Как дать ИИ точные требования?', 'How to give the AI exact requirements?'),
  hintN: L3('Yordam', 'Подсказка', 'Hint')
};
// «Когда» — для выбора по раундам.
const TRIG_L = {
  hover: L3('Ustiga kelganda', 'При наведении', 'On hover'),
  click: L3('Bosilganda', 'При нажатии', 'On click'),
  load: L3('Sahifa ochilganda', 'При открытии страницы', 'When the page opens'),
  phone: L3('Telefonda', 'На телефоне', 'On a phone')
};

// ─────────────────────────────────────────────────────────────────────────────
// ТЕКСТЫ. Звучат: say, says, magic, done, ok, msgs, hints, help, why, hint1, hint2 …; печатаются: eyebrow, ask, card,
// строки промптов.
// ─────────────────────────────────────────────────────────────────────────────
const BUY = L3('Buyurtma', 'Заказ', 'Request');
// Общие ответы проверки «Qanday ishlaydi?».
const M = {
  empty: L3("«Qanday ishlaydi?» qatori hali bo'm-bo'sh-ku. Unga uch narsani yozing: qachon, nima va nima bo'ladi.", 'Напиши в строку «Как ведёт себя?»: когда, что и что происходит?', 'Write in the “How it behaves?” line: when, what and what happens?'),
  vague: L3("«Jonli», «qiziqarli» degan so'zlarni har kim har xil tushunadi-da. Aniqroq yozing: qachon bo'lsin, masalan, ustiga kelgandami yoki bosilgandami, keyin nima va u bilan nima bo'lsin.", '«Живой», «интересный» каждый понимает по-своему. Напиши точно: когда (например, при наведении или нажатии), что и что происходит.', '“Lively” and “fun” mean different things to everyone. Be precise: when (for example on hover or on click), what and what happens.'),
  chaos: L3("Hamma narsa birdan sakrasa, ko'z tez charchaydi, tugmani esa bosib bo'lmaydi. Shuning uchun faqat kerakli harakatning o'zini yozing.", 'Если прыгает всё, глаза устают, а кнопку не нажать. Напиши только нужное движение.', 'If everything jumps, eyes get tired and the button can’t be pressed. Write only the movement that’s needed.'),
  none: L3("Sun'iy intellekt bu so'zlardan qanaqa harakat kerakligini tushunmadi. Masalan, shunday yozib ko'ring: tugma ustiga kelganda rangi o'zgarsin.", 'ИИ не узнал по этим словам поведение. Например: кнопка меняет цвет при наведении.', 'The AI didn’t recognise a behaviour. For example: the button changes colour on hover.'),
  still: L3("Qatorda «qachon?» yo'q ekan, shuning uchun sun'iy intellekt tugmani doim shunday qilib qo'ydi. Qachon ishlashini ham yozing: ustiga kelgandami yoki bosilgandami.", 'Нет «когда?» — и ИИ просто сделал кнопку такой всегда. Напиши, когда это происходит: при наведении или при нажатии.', 'There’s no “when?”, so the AI simply made the button like that all the time. Write when it happens: on hover or on click.')
};
const C = {
  s1: {
    eyebrow: L3('Sayt qanday ishlaydi?', 'Как ведёт себя сайт?', 'How does it behave?'),
    say: L3("Bugun oilaviy kafe sayti! Oltinchi qator yangi — «Qanday ishlaydi?». Men «jonli va qiziqarli bo'lsin» dedim. «Yuborish»ni bosing!",
           'Сегодня сайт семейного кафе! Шестая строка новая — «Как работает?». Я написал «пусть будет живо и интересно». Нажми «Отправить»!',
           'Today it’s a family café site! The sixth line is new: “How does it work?”. I wrote “make it lively and fun”. Tap “Send”!'),
    what: L3('Oilaviy kafe sayti', 'Сайт семейного кафе', 'A family cafe site'),
    why: L3('odamlar ovqat buyurtma qilsin', 'чтобы люди заказывали еду', 'get people to order food'),
    who: L3('mahalladagi oilalar', 'семьи нашего района', 'families in our neighbourhood'),
    inside: L3('menyu, narxlar, aloqa', 'меню, цены, контакты', 'menu, prices, contact'),
    look: L3("iliq, to'q sariq va oq", 'тёплый, оранжевый и белый', 'warm, orange and white'),
    beh: L3("jonli va qiziqarli bo'lsin", 'пусть будет живым и интересным', 'make it lively and fun'),
    empty: L3("Bu yerda sun'iy intellekt yaratgan sayt chiqadi", 'Здесь появится сайт, который сделает ИИ', 'The site the AI makes will appear here'),
    magic: L3("Voy-voy, hamma narsa sakrayapti! «Buyurtma berish» tugmasi sichqonchadan qochib ketyapti!",
           'Ой-ой, всё прыгает! Кнопка «Заказать» убегает от мышки!',
           'Whoa, everything’s jumping! The “Order” button runs away from the mouse!'),
    done: L3("Mijoz «Boshim aylanib ketdi» debdi. Menimcha, qancha ko'p qimirlasa, shuncha zo'r! Siz-chi?",
           'Гость написал: «У меня голова закружилась». А по-моему, чем больше движется, тем круче! А ты как думаешь?',
           'A visitor wrote, “My head is spinning.” I think the more it moves, the better! What about you?'),
    seen: { h: L3('Mijozlar nima dedi', 'Что сказали посетители', 'What the customers said'), t: L3("«Boshim aylanib ketdi! Buyurtma tugmasi qochib yuribdi, bosolmadim!»", '«У меня закружилась голова! Кнопка заказа убегает, я не смог нажать!»', '“My head is spinning! The order button keeps running away, I couldn’t press it!”') },
    ask: L3('«Yuborish»ni bosing', 'Нажми «Отправить»', 'Tap “Send”'),
    askDone: L3("«Jonli» degan so'z kafega mos chiqmadi", '«Живой» кафе не подошёл', '“Lively” didn’t suit the cafe')
  },
  s2: {
    eyebrow: L3('Ustiga kelganda', 'При наведении', 'On hover'),
    help: [
      L3("Oltinchi qatorga bir qarang-chi, keyin sichqoncha ustiga kelgan tugmaga ham. Qator o'zgargan sari tugma ham sichqonchaga boshqacha javob beryapti.", 'Посмотри на строку промпта и на кнопку под мышкой.', 'Look at the prompt line and at the button under the mouse.'),
      L3("Sichqoncha ustiga kelgan bu payt hover deyiladi, ya'ni ustiga kelish degani. Shu payt tugma o'zgarsa, odam «Buni bosish mumkin ekan», deb darrov tushunadi.", 'Hover — это когда мышь наведена на элемент. Кнопка меняется — и человек понимает, что её можно нажать.', 'Hover means the mouse is over an element. When the button changes, people understand it can be pressed.'),
      L3("O'yinda qahramon tanlaydigan menyu esingizdami? Qahramon ustiga borsangiz, u yorishib, kattalashib ketadi, siz esa kimni tanlayotganingizni darrov bilasiz. Saytdagi hover ham xuddi shunday ishlaydi.", 'В меню игры выбранный герой подсвечивается и становится больше. Ты сразу видишь, кого выбираешь.', 'In a game menu the hero you point at lights up and grows. You see at once who you’re picking.')
    ],
    say: L3("Odam saytda biror narsa qilsa, sayt qanday javob beradi? Hozir qator bo'sh — sichqoncha keldi, hech narsa bo'lmadi.",
             'Что делает сайт, когда человек что-то делает на нём? Сейчас строка пустая — мышка навелась, ничего не случилось.',
             'When a person does something on the site, how does it respond? The line is empty now: the mouse came over, and nothing happened.'),
    what: L3('Suzish klubi sayti', 'Сайт клуба плавания', 'A swimming club site'),
    why: L3('bolalar klubga yozilsin', 'чтобы дети записывались в клуб', 'get kids to sign up for the club'),
    who: L3('8–12 yoshli bolalar', 'дети 8–12 лет', 'kids aged 8–12'),
    inside: L3('narxlar, rasmlar, aloqa', 'цены, фото, контакты', 'prices, photos, contact'),
    look: L3("zamonaviy, ko'k va oq", 'современный, синий и белый', 'modern, blue and white'),
    b1: L3("tugma ustiga sichqoncha kelganda rangi o'zgarsin", 'кнопка меняет цвет при наведении мыши', 'the button changes colour when the mouse is over it'),
    b2: L3("tugma ustiga sichqoncha kelganda rangi o'zgarsin va kattalashsin", 'кнопка меняет цвет и увеличивается при наведении мыши', 'the button changes colour and grows when the mouse is over it'),
    b3: L3("tugma ustiga sichqoncha kelganda rangi o'zgarsin va kattalashsin, kartochkalar ustiga kelganda ko'tarilsin", 'кнопка меняет цвет и увеличивается при наведении мыши, карточки приподнимаются при наведении', 'the button changes colour and grows when the mouse is over it, cards lift up on hover'),
    says: [
      L3("«Ustiga kelganda rangi o'zgarsin» — tugma sap-sariq bo'ldi!", '«Пусть меняет цвет при наведении» — кнопка стала ярко-жёлтой!', '“Change colour on hover”: the button turned bright yellow!'),
      L3("«Kattalashsin»ni qo'shdik — endi u o'sadi ham.", 'Добавили «пусть растёт» — теперь она ещё и растёт.', 'We added “grow”, so now it grows too.'),
      L3("Kartochkalar ham javob beradi — sal ko'tarilyapti, sezdingizmi?", 'Карточки тоже отвечают — видишь, чуть приподнимаются?', 'The cards respond too: they lift a little, did you notice?')
    ],
    done: L3("Bu hover, ya'ni ustiga kelish. Qatorga uch narsa yozamiz: qachon, nima va nima bo'ladi.", 'Это hover, то есть наведение. В строку пишем три вещи: когда, что и что происходит.', 'This is hover, that is, mousing over. We write three things: when, what, and what happens.'),
    asks: [L3("Qarang: hozir hech narsa bo'lmaydi", 'Смотри: сейчас ничего не происходит', 'Watch: nothing happens now'), L3("Qarang: rangi o'zgaradi", 'Смотри: меняется цвет', 'Watch: the colour changes'),
      L3('Qarang: kattalashadi', 'Смотри: растёт', 'Watch: it grows'), L3("Qarang: kartochka ko'tariladi", 'Смотри: карточка приподнимается', 'Watch: the card lifts')],
    askDone: L3('Ustiga kelganda sayt javob beradi', 'При наведении сайт отвечает', 'The site responds on hover')
  },
  s3: {
    eyebrow: L3('Ustiga kelganda', 'При наведении', 'On hover'),
    card: { h: BUY, t: L3("Pitsa do'koni: menyu kartochkasi ustiga sichqoncha kelganda u kattalashsin. Mijoz qaysi pitsani tanlayotganini ko'rsin.", 'Пиццерия: пусть карточка меню увеличивается при наведении мыши. Пусть покупатель видит, какую пиццу выбирает.', 'Pizza shop: let a menu card grow when the mouse is over it, so customers see which pizza they’re choosing.') },
    say: L3("Pitsa do'konidan buyurtma! Buyurtmaga qarang-da, qachon, nima va nima bo'lishini yozing.",
         'Заказ от пиццерии! Посмотри на заказ и напиши: когда, что и что происходит.',
         'An order from the pizza shop! Look at the order and write when, what, and what happens.'),
    what: L3("Pitsa do'koni sayti", 'Сайт пиццерии', 'A pizza shop site'),
    why: L3('odamlar pitsa buyurtma qilsin', 'чтобы люди заказывали пиццу', 'get people to order pizza'),
    who: L3("pitsani yaxshi ko'radigan talabalar", 'студенты, которые любят пиццу', 'students who love pizza'),
    inside: L3('menyu, narxlar, aloqa', 'меню, цены, контакты', 'menu, prices, contact'),
    look: L3('zamonaviy, qizil va oq', 'современный, красный и белый', 'modern, red and white'),
    ph: L3("qachon? nima? nima bo'ladi?", 'когда? что? что происходит?', 'when? what? what happens?'),
    msgs: {
      noHover: L3("Qachon bo'lishi yozilmabdi-ku. Buyurtmaga qarang: kartochka sichqoncha ustiga kelganda o'zgarishi kerak.", 'Когда? В заказе: при наведении мыши.', 'When? The request says: when the mouse is over it.'),
      notCard: L3("Bu harakat tugmada ishlab ketdi. Buyurtmada esa tugma emas, menyu kartochkasi so'ralgan.", 'Это сработало на кнопке. А в заказе — карточка меню.', 'That worked on the button. The request is about the menu cards.'),
      noGrow: L3("Kartochka nima qilishi kerak? Buyurtmani yana bir o'qing-chi: u kattalashishi kerak ekan.", 'Что делает карточка? В заказе: увеличивается.', 'What should the card do? The request says: grow.')
    },
    hints: [
      L3("Buyurtmani sekin o'qib chiqing: unda qachon, nima va nima bo'lishi yozilgan.", 'В заказе три вещи: когда, что и что происходит.', 'The request has three things: when, what and what happens.'),
      L3("Qachon? Sichqoncha ustiga kelganda. Nima? Menyu kartochkasi. Nima bo'ladi? Kattalashadi. Shularni bitta qatorga yozing.", 'При наведении мыши карточка меню увеличивается.', 'When the mouse is over it, the menu card grows.'),
      L3("Pastda namuna chiqdi. Shuni qatorga yozing-da, «Yuborish»ni bosing.", 'Напиши как в образце и нажми «Отправить».', 'Write it like the example and tap Send.')
    ],
    sample: L3('menyu kartochkasi ustiga sichqoncha kelganda kattalashsin', 'карточка меню увеличивается при наведении мыши', 'menu cards grow when the mouse is over them'),
    ok: L3("Ishlayapti! Sichqoncha kelishi bilan kartochka kattalashdi. Endi mijoz qaysi pitsani tanlayotganini darrov ko'radi.", 'Огонь! Мышь навелась — карточка выросла. Покупатель видит, какую пиццу выбирает!', 'Awesome! The mouse came over and the card grew. Customers see which pizza they’re choosing!'),
    ask: L3("«Qanday ishlaydi?»ga yozing", 'Напиши в «Как ведёт себя?»', 'Write in “How it behaves?”')
  },
  s4: {
    eyebrow: L3('Qaysi biri aniqroq?', 'Что точнее?', 'Which is clearer?'),
    say: L3("Endi ikkita «Qanday ishlaydi?» qatorini solishtiramiz. Ulardan qaysi biri sun'iy intellektga ko'proq yordam berarkin? O'ylab ko'ring-da, tanlang.", 'Теперь проверь себя. Какое из двух «Как ведёт себя?» больше поможет ИИ?', 'Now check yourself. Which of the two “How it behaves?” lines helps the AI more?'),
    card: L3('Savol', 'Вопрос', 'Question'),
    q: L3("Qaysi «Qanday ishlaydi?» aniqroq?", 'Какое «Как ведёт себя?» точнее?', 'Which “How it behaves?” is clearer?'),
    ask: L3('Aniqroq javobni tanlang', 'Выбери более точный вариант', 'Pick the clearer one'),
    hint1: L3("Ikkalasini ham o'qib chiqing-chi: qaysi birida qachon, nima va nima bo'lishi aytilgan?", 'Где сказано, когда, что и что происходит?', 'Which one says when, what and what happens?'),
    hint2: L3("«Jonli», «qiziqarli» degan so'zlar hech narsani aniq aytmaydi. «Qachon?» yozilmasa esa harakat ham bo'lmaydi.", '«Живой», «интересный» ничего точно не говорят. Без «когда?» нет и движения.', '“Lively” and “fun” say nothing precise. Without “when?” there’s no behaviour.'),
    items: [
      { a: L3("jonli bo'lsin", 'пусть будет живым', 'make it lively'), b: L3("tugma ustiga kelganda rangi o'zgarsin", 'кнопка меняет цвет при наведении', 'the button changes colour on hover'), right: 'b',
        why: L3("Ikkinchi qatorda hammasi bor: qachon, nima va nima bo'lishi.", 'Во втором есть «когда», «что» и «что происходит».', 'The second has when, what and what happens.') },
      { a: L3("kartochkalar ustiga kelganda ko'tarilsin", 'карточки приподнимаются при наведении', 'cards lift up on hover'), b: L3('qiziqarli ishlasin', 'пусть интересно работает', 'make it work in a fun way'), right: 'a',
        why: L3("Birinchi qatorda hammasi aniq yozilgan: kartochkalar ustiga kelganda ko'tariladi.", 'Первый точный: карточки, при наведении, приподнимаются.', 'The first is precise: cards, on hover, lift up.') },
      { a: L3('tugma kattalashsin', 'кнопка увеличивается', 'the button grows'), b: L3('tugma ustiga sichqoncha kelganda kattalashsin', 'кнопка увеличивается при наведении мыши', 'the button grows when the mouse is over it'), right: 'b',
        why: L3("Birinchi qatorda «qachon?» yo'q, shuning uchun tugma doim katta bo'lib qolaveradi.", 'В первом нет «когда?»: кнопка просто всегда будет большой.', 'The first has no “when?”: the button would just stay big all the time.') }
    ],
    right: L3("To'ppa-to'g'ri!", 'Точно!', 'Exactly!'),
    ok: L3("Uchala safar ham aniq qatorni topdingiz! Endi bo'sh so'zni aniq harakatdan bemalol ajratasiz.", 'Всё верно! Ты отличаешь «живой» от точного поведения.', 'All correct! You can tell “lively” from a precise behaviour.')
  },
  s5: {
    eyebrow: L3('Bosilganda', 'При нажатии', 'On click'),
    help: [
      L3("Tugma bilan sichqonchaga diqqat qiling-chi: sichqoncha bosgandan keyin ekranda nima paydo bo'lyapti?", 'Посмотри на кнопку и мышь: что появляется после нажатия?', 'Look at the button and the mouse: what appears after the click?'),
      L3("Bu payt «bosilganda» deyiladi: odam sichqoncha bilan bosadimi yoki telefonda barmog'ini tekkizadimi, farqi yo'q. Shunda sayt javob qaytarsa, odam hammasi ishlaganini biladi.", 'При нажатии — то есть когда щёлкают мышью или касаются пальцем на телефоне. Сайт ответил — и человек знает, что всё сработало.', 'On click means pressing with the mouse or tapping with a finger on a phone. When the site answers, people know it worked.'),
      L3("Liftning tugmasini bossangiz, u darrov yonib qoladi-ku. Demak, lift sizni eshitdi. Saytdagi tugma ham bosilganda xuddi shunday javob berishi kerak.", 'Нажимаешь кнопку лифта — она загорается. Значит, лифт тебя услышал.', 'Press a lift button and it lights up. That means the lift heard you.')
    ],
    say: L3("Ikkinchi holat — bosilganda. Sichqoncha tugmani bosdi, hech narsa chiqmadi. Yozildimi yoki yo'qmi?",
             'Второй случай — при нажатии. Мышка нажала кнопку, ничего не вышло. Записался или нет?',
             'Second case: on click. The mouse clicked the button, and nothing showed up. Signed up or not?'),
    what: L3("Shaxmat to'garagi sayti", 'Сайт шахматного кружка', 'A chess club site'),
    why: L3("o'quvchilar to'garakka yozilsin", 'чтобы школьники записывались в кружок', 'get students to sign up for the club'),
    who: L3("10–14 yoshli o'quvchilar", 'школьники 10–14 лет', 'students aged 10–14'),
    inside: L3('jadval, savol-javob, aloqa', 'расписание, вопросы и ответы, контакты', 'schedule, FAQ, contact'),
    look: L3('minimalist, qora va oq', 'минимализм, чёрный и белый', 'minimal, black and white'),
    c1: L3("tugma bosilganda «Rahmat, siz yozildingiz!» xabari chiqsin", 'при нажатии на кнопку появляется сообщение «Спасибо, ты записан!»', 'when the button is pressed, show the message “Thanks, you’re signed up!”'),
    c2: L3("tugma bosilganda «Rahmat, siz yozildingiz!» xabari chiqsin, savol bosilganda javob ochilsin", 'при нажатии на кнопку появляется сообщение «Спасибо, ты записан!», при нажатии на вопрос открывается ответ', 'when the button is pressed, show the message “Thanks, you’re signed up!”, clicking a question opens its answer'),
    says: [
      L3("Bosilganda «Rahmat» chiqsin, dedik — ana, xabar paydo bo'ldi!", 'Написали: при нажатии пусть появится «Спасибо» — вот и сообщение!', 'We wrote: show “Thanks” on click. There’s the message!'),
      L3("Savol bosilganda javobi ochildi — sahifa toza turadi.", 'Нажали на вопрос — открылся ответ, страница остаётся чистой.', 'Clicking a question opens its answer, and the page stays tidy.')
    ],
    done: L3("Odam bosganda sayt jim turmasin: xabar chiqarsin yoki biror narsani ochsin.", 'Когда человек нажимает, сайт не молчит: показывает сообщение или что-то открывает.', 'When someone clicks, the site shouldn’t stay silent: show a message or open something.'),
    asks: [L3("Qarang: bosildi, lekin javob yo'q", 'Смотри: нажали, а ответа нет', 'Watch: clicked, but no answer'), L3('Qarang: «Rahmat» xabari', 'Смотри: сообщение «Спасибо»', 'Watch: the thank-you message'),
      L3('Qarang: savol ochiladi', 'Смотри: вопрос раскрывается', 'Watch: the question opens')],
    askDone: L3('Bosilganda sayt javob beradi', 'При нажатии сайт отвечает', 'The site answers on click')
  },
  s6: {
    eyebrow: L3('Bosilganda', 'При нажатии', 'On click'),
    card: { h: BUY, t: L3("Kitob do'koni: tugma bosilganda «Savatga qo'shildi» degan xabar chiqsin. Shunda mijoz kitob qo'shilganini biladi.", 'Книжный магазин: при нажатии на кнопку пусть появляется сообщение «Добавлено в корзину». Тогда покупатель знает, что книга добавлена.', 'Book shop: when the button is pressed, show the message “Added to the cart”. Then customers know the book was added.') },
    say: L3("Kitob do'koni mijozlari kitob qo'shildimi, bilmay qolyapti. Buyurtmani o'qing-da, qatorni yozing.",
         'Покупатели книжного не понимают, добавилась ли книга. Прочитай заказ и напиши строку.',
         'The bookshop’s customers can’t tell if a book was added. Read the order and write the line.'),
    what: L3("Kitob do'koni sayti", 'Сайт книжного магазина', 'A book shop site'),
    why: L3('odamlar kitob buyurtma qilsin', 'чтобы люди заказывали книги', 'get people to order books'),
    who: L3("kitob o'qishni yaxshi ko'radigan o'smirlar", 'подростки, которые любят читать', 'teens who love reading'),
    inside: L3('narxlar, sharhlar, aloqa', 'цены, отзывы, контакты', 'prices, reviews, contact'),
    look: L3('sokin, binafsha va oq', 'спокойный, фиолетовый и белый', 'calm, purple and white'),
    ph: L3("qachon? nima? nima bo'ladi?", 'когда? что? что происходит?', 'when? what? what happens?'),
    msgs: {
      noClick: L3("Tugma qachon ishlashi aytilmadi. Buyurtmada esa aniq yozilgan: tugma bosilganda.", 'Когда? В заказе: при нажатии на кнопку.', 'When? The request says: when the button is pressed.'),
      hover: L3("Bunisi sichqoncha ustiga kelganda ishlaydi-ku. Buyurtmada esa bosilgandagi harakat so'ralgan.", 'Это сработает при наведении. А в заказе — при нажатии.', 'That works on hover. The request says: on click.'),
      noMsg: L3("Tugma bosildi, keyin-chi? Buyurtmaga qarang: xabar chiqishi kerak.", 'Что происходит при нажатии? В заказе: появляется сообщение.', 'What happens on click? The request says: show a message.')
    },
    hints: [
      L3("Bu safar buyurtmada qachon ishlashi ham, nima bo'lishi ham yozilgan: tugma bosilganda xabar chiqadi.", 'В заказе: когда (при нажатии) и что происходит (появляется сообщение).', 'The request has: when (on click) and what happens (a message appears).'),
      L3("Qatorga shunday yozish mumkin: tugma bosilganda «Savatga qo'shildi» xabari chiqsin.", 'При нажатии на кнопку появляется сообщение «Добавлено в корзину».', 'When the button is pressed, show the message “Added to the cart”.'),
      L3("Tayyor qatorni namunada ko'rasiz. Uni oltinchi qatorga yozib, «Yuborish»ni bosing.", 'Напиши как в образце и нажми «Отправить».', 'Write it like the example and tap Send.')
    ],
    sample: L3("tugma bosilganda «Savatga qo'shildi» xabari chiqsin", 'при нажатии на кнопку появляется сообщение «Добавлено в корзину»', 'when the button is pressed, show the message “Added to the cart”'),
    ok: L3("Ajoyib! Sichqoncha bosishi bilan «Savatga qo'shildi» degan xabar chiqdi. Endi mijoz kitob qo'shilganini aniq biladi!", 'Класс! Нажали — и появилось «Добавлено в корзину». Теперь покупатель точно знает, что книга добавлена!', 'Great! A click, and “Added to the cart” appeared. Now customers know for sure the book was added!'),
    ask: L3("Bosilganda nima bo'lishini yozing", 'Напиши, что происходит при нажатии', 'Write what happens on click')
  },
  s7: {
    eyebrow: L3('Qachon ishladi?', 'Когда сработало?', 'When did it work?'),
    say: L3("Endi «qachon?» savoliga javob qidiramiz. Kartochkada saytda nima bo'lgani yozilgan. O'qing-da, tanlang: bu harakat qachon ishlagan?", 'Теперь найдём «когда?». Я рассказываю, что случилось на сайте, а ты выбираешь: когда это сработало?', 'Now let’s find the “when?”. I tell you what happened on the site, and you choose: when did it work?'),
    card: L3('Saytda', 'На сайте', 'On the site'),
    ask: L3('Qachon ishladi?', 'Когда сработало?', 'When did it work?'),
    hint1: L3("Odam aynan nima qildi-chi? Sichqonchani olib keldimi, bosdimi yoki saytni endigina ochdimi?", 'Что сделал человек: навёл мышь, нажал или только открыл сайт?', 'What did the person do: move the mouse over, click, or just open the site?'),
    hint2: L3("Odam faqat sichqonchani olib kelsa, bu ustiga kelganda bo'ladi, bossa, bosilganda. Hech narsa qilmasa-yu, sayt o'zi o'zgarsa, sahifa ochilganda. Ekran kichkina bo'lsa, telefonda.", 'Только навёл — при наведении. Нажал — при нажатии. Ничего не делал — при открытии страницы. Маленький экран — на телефоне.', 'Only moved over: on hover. Pressed: on click. Did nothing: when the page opens. A small screen: on a phone.'),
    items: [
      { t: L3("Odam kartochkaga sichqonchani olib keldi, hali bosmadi. Kartochka ko'tarildi.", 'Человек навёл мышь на карточку, но ещё не нажал. Карточка приподнялась.', 'Someone moved the mouse over a card but didn’t click. The card lifted up.'), opts: ['hover', 'click', 'load'], right: 'hover',
        why: L3("Odam hali bosmadi, sichqonchani faqat ustiga olib keldi, xolos. Bunday paytni «ustiga kelganda» deymiz.", 'Не нажимал, только навёл. Это при наведении.', 'No click, just moved over. That’s on hover.') },
      { t: L3("Odam «Yuborish» ni bosdi va «Rahmat!» chiqdi.", 'Человек нажал «Отправить», и появилось «Спасибо!».', 'Someone pressed “Send” and “Thank you!” appeared.'), opts: ['load', 'click', 'phone'], right: 'click',
        why: L3("«Rahmat!» yozuvi odam bosgandan keyingina chiqdi. Bu esa «bosilganda» bo'ladi.", 'Появилось после нажатия. Это при нажатии.', 'It appeared after the press. That’s on click.') },
      { t: L3("Saytga kirishingiz bilan bloklar bittalab paydo bo'ldi.", 'Как только открыл сайт, блоки появились по очереди.', 'As soon as you opened the site, the blocks appeared one by one.'), opts: ['click', 'hover', 'load'], right: 'load',
        why: L3("Odam hech narsani bosmadi, sahifa shunchaki ochildi, xolos. Bloklar aynan shu payt, sahifa ochilganda chiqdi.", 'Ничего не нажимали, страница просто открылась. Это при открытии страницы.', 'Nothing was pressed, the page just opened. That’s when the page opens.') },
      { t: L3("Kichkina ekranda menyu uch chiziqli tugmaga yig'ildi.", 'На маленьком экране меню свернулось в кнопку с тремя полосками.', 'On a small screen the menu folded into a three-line button.'), opts: ['phone', 'hover', 'load'], right: 'phone',
        why: L3("Kichkina ekran telefonda bo'ladi-ku. Menyu ham aynan telefonda shunday yig'iladi.", 'Маленький экран — значит, телефон. Это на телефоне.', 'A small screen means a phone. That’s on a phone.') },
      { t: L3("Savolni bosdingiz va uning javobi ochildi.", 'Ты нажал на вопрос, и открылся ответ.', 'You clicked a question and its answer opened.'), opts: ['hover', 'click', 'phone'], right: 'click',
        why: L3("Javob faqat savolni bosganingizdan keyin ochildi-ku. Bu yana o'sha «bosilganda» bo'ladi.", 'Нажал — и открылось. Это при нажатии.', 'You clicked, then it opened. That’s on click.') }
    ],
    right: L3("Topdingiz!", 'Точно!', 'Exactly!'),
    ok: L3("Endi har bir harakat qachon ishlashini bir qarashda topasiz!", 'Класс! Ты находишь, когда срабатывает каждое поведение.', 'Great! You can tell when each behaviour works.')
  },
  s8: {
    eyebrow: L3('Ochilganda va telefonda', 'При открытии и на телефоне', 'On open and on a phone'),
    help: [
      L3("Sahifa ochilayotgan paytni kuzating-chi: sarlavha bilan bloklar qanday chiqib kelyapti?", 'Посмотри на момент открытия страницы: как появляются заголовок и блоки?', 'Watch the moment the page opens: how do the heading and blocks appear?'),
      L3("Bunday silliq harakatni animatsiya deyishadi. U ko'zni kerakli joyga boshlab boradi: oldin sarlavhaga, keyin bloklarga, oxirida tugmaga.", 'Анимация — это плавное движение. Она ведёт взгляд: сначала заголовок, потом блоки, потом кнопка.', 'Animation means smooth movement. It guides the eyes: first the heading, then the blocks, then the button.'),
      L3("Teatrda parda birdan emas, asta-sekin ochiladi-ku. Sayt ham animatsiya bilan xuddi shunday ochilsa, ko'zga yoqimli bo'ladi.", 'В театре занавес открывается медленно, а не рывком. Если сайт открывается так же — это приятно.', 'In a theatre the curtain opens slowly, not all at once. When a site opens like that, it feels nice.')
    ],
    say: L3("Yana ikki holat: sahifa ochilganda va telefonda. Hozir sayt bir zumda, harakatsiz chiqdi.",
             'Ещё два случая: при открытии страницы и на телефоне. Сейчас сайт появился сразу, без движения.',
             'Two more cases: when the page opens and on a phone. Right now the site appeared at once, without motion.'),
    what: L3('Musiqa festivali sayti', 'Сайт музыкального фестиваля', 'A music festival site'),
    why: L3('yoshlar festivalga kelsin', 'чтобы молодёжь пришла на фестиваль', 'get young people to come to the festival'),
    who: L3('14–18 yoshli yoshlar', 'молодёжь 14–18 лет', 'young people aged 14–18'),
    inside: L3('rasmlar, jadval, narxlar', 'фото, расписание, цены', 'photos, schedule, prices'),
    look: L3('zamonaviy, binafsha va pushti', 'современный, фиолетовый и розовый', 'modern, purple and pink'),
    l1: L3("sahifa ochilganda bloklar birin-ketin silliq paydo bo'lsin", 'при открытии страницы блоки плавно появляются по очереди', 'when the page opens, blocks fade in one by one'),
    l2: L3("sahifa ochilganda bloklar birin-ketin silliq paydo bo'lsin, sarlavha tepadan sirpanib tushsin", 'при открытии страницы блоки плавно появляются по очереди, заголовок выезжает сверху', 'when the page opens, blocks fade in one by one, the title slides in from the top'),
    l3: L3("sahifa ochilganda bloklar birin-ketin silliq paydo bo'lsin, sarlavha tepadan sirpanib tushsin, asosiy tugma lipillab tursin", 'при открытии страницы блоки плавно появляются по очереди, заголовок выезжает сверху, главная кнопка мигает', 'when the page opens, blocks fade in one by one, the title slides in from the top, the main button pulses'),
    says: [
      L3("«Bloklar birin-ketin silliq chiqsin» — ko'z ham ularning ortidan boradi.", '«Пусть блоки появляются по очереди» — и взгляд идёт за ними.', '“Blocks appear one by one”: and your eyes follow them.'),
      L3("Faqat asosiy tugma lipillaydi — u «Meni bosing!» deydi. Bu animatsiya, ya'ni silliq harakat.", 'Мигает только главная кнопка — она зовёт «Нажми меня!». Это анимация, то есть плавное движение.', 'Only the main button blinks: it says “Click me!”. This is animation, that is, smooth motion.'),
      L3("Endi telefon: oyna toraydi — menyu yo'qoldi! «Telefonda menyu uch chiziqli tugmaga yig'ilsin».", 'Теперь телефон: окно узкое — меню пропало! «На телефоне меню прячется в кнопку с тремя полосками».', 'Now a phone: the window narrows, and the menu is gone! “On a phone, fold the menu into a three-line button.”'),
      L3("Yozilish tugmasi doim pastda — barmoq darrov topadi.", 'Кнопка записи всегда внизу — палец сразу находит её.', 'The sign-up button stays at the bottom, so a finger finds it right away.')
    ],
    done: L3("Telefonda sichqoncha yo'q, ekran tor — shuning uchun telefonda nima bo'lishini alohida yozamiz.", 'На телефоне нет мышки, экран узкий — поэтому что будет на телефоне, пишем отдельно.', 'A phone has no mouse and a narrow screen, so we write what happens on a phone separately.'),
    asks: [L3('Qarang: sayt birdan chiqadi', 'Смотри: сайт появляется сразу', 'Watch: the site appears at once'), L3('Qarang: birin-ketin', 'Смотри: по очереди', 'Watch: one by one'),
      L3('Qarang: sarlavha sirpanadi', 'Смотри: заголовок выезжает', 'Watch: the title slides in'), L3('Qarang: tugma lipillaydi', 'Смотри: кнопка мигает', 'Watch: the button pulses')],
    askDone: L3('Sayt ochilganda ham, telefonda ham javob beradi', 'Сайт отвечает и при открытии, и на телефоне', 'The site responds on open and on a phone')
  },
  s10: {
    eyebrow: L3('Telefonda', 'На телефоне', 'On a phone'),
    help: [
      L3("Oynaning eniga qarang-chi, keyin saytning menyusiga ham. Oyna torayganda menyu qayoqqa ketyapti?", 'Посмотри на ширину окна и на меню сайта.', 'Look at the window width and at the site’s menu.'),
      L3("Bunday sayt moslashuvchan sayt deyiladi, ya'ni telefon ekraniga moslasha oladigan sayt degani. Unda menyu uch chiziqli tugmaga yig'iladi, kerakli tugma esa doim qo'l ostida turadi.", 'Адаптивный сайт подстраивается под экран телефона: меню сворачивается в кнопку с тремя полосками, нужная кнопка всегда под рукой.', 'A responsive site adapts to a phone screen: the menu folds into a three-line button, and the key button is always at hand.'),
      L3("Kiyimni ham har kimning bo'yiga moslab tikishadi-ku, aks holda u yo tor, yo keng keladi. Moslashuvchan sayt ham har bir ekranga xuddi shunday mos keladi.", 'Одежду шьют по росту. Пусть и сайт подходит каждому экрану.', 'Clothes are made to fit. Let a site fit every screen too.')
    ],
    say: L3("To'rtinchi holat telefonda bo'ladi. Hozircha sayt kompyuterda ochilgan: menyu tepada turibdi, tugma esa sichqoncha kelganda rangini o'zgartiryapti. Lekin ko'pchilik saytni telefondan ochadi-ku!", 'Четвёртый случай — на телефоне. Сейчас сайт на компьютере. Меню наверху, кнопка меняет цвет при наведении. Но многие открывают сайт с телефона.', 'The fourth case is on a phone. Right now the site is on a computer. The menu is at the top, and the button changes colour on hover. But lots of people open sites on a phone.'),
    what: L3('Robot kursi sayti', 'Сайт курса роботов', 'A robot course site'),
    why: L3("o'quvchilar kursga yozilsin", 'чтобы школьники записывались на курс', 'get students to sign up for the course'),
    who: L3("12–14 yoshli o'quvchilar", 'школьники 12–14 лет', 'students aged 12–14'),
    inside: L3('jadval, narxlar, aloqa', 'расписание, цены, контакты', 'schedule, prices, contact'),
    look: L3('zamonaviy, yashil va oq', 'современный, зелёный и белый', 'modern, green and white'),
    p0: L3("tugma ustiga sichqoncha kelganda rangi o'zgarsin", 'кнопка меняет цвет при наведении мыши', 'the button changes colour when the mouse is over it'),
    p2: L3("tugma ustiga sichqoncha kelganda rangi o'zgarsin, telefonda menyu ☰ tugmasiga yig'ilsin", 'кнопка меняет цвет при наведении мыши, на телефоне меню сворачивается в кнопку ☰', 'the button changes colour when the mouse is over it, on a phone the menu collapses into a ☰ button'),
    p3: L3("tugma ustiga sichqoncha kelganda rangi o'zgarsin, telefonda menyu ☰ tugmasiga yig'ilsin, telefonda yozilish tugmasi pastda doim ko'rinib tursin", 'кнопка меняет цвет при наведении мыши, на телефоне меню сворачивается в кнопку ☰, на телефоне кнопка записи всегда видна внизу', 'the button changes colour when the mouse is over it, on a phone the menu collapses into a ☰ button, on a phone the sign-up button always stays at the bottom'),
    says: [
      L3("Endi shu saytni telefonda ochdik, oyna ham torayib qoldi. Voy, menyu qayoqqa ketdi? Endi jadval bilan narxlarga qanday o'tamiz?", 'Теперь откроем этот сайт на телефоне. Окно стало узким. Ой, меню пропало! Как попасть в расписание и цены?', 'Now let’s open the site on a phone. The window got narrow. Oops, the menu is gone! How do we get to the schedule and prices?'),
      L3("Shuning uchun qatorga qo'shdik: telefonda menyu uch chiziqli tugmaga yig'ilsin. Qarang, tepada shunday tugma paydo bo'ldi! Barmoq uni bosishi bilan menyu ochilib ketdi.", 'Пишем: на телефоне меню сворачивается в кнопку с тремя полосками. Смотри: наверху появилась такая кнопка. Палец нажал — и меню открылось!', 'We write: on a phone the menu folds into a three-line button. Look: that button appeared at the top. A finger tapped it, and the menu opened!'),
      L3("Yana bitta qism qo'shdik: yozilish tugmasi doim pastda tursin. Endi sahifani qancha pastga tushirsangiz ham, barmog'ingiz uni darrov topadi.", 'А кнопка записи пусть всегда будет внизу. Как бы далеко ни листал страницу, палец сразу её находит.', 'And let the sign-up button always stay at the bottom. However far you scroll, your finger finds it at once.')
    ],
    done: L3("Demak, telefonda sayt boshqacha ishlaydi, chunki u yerda sichqoncha yo'q, ekran ham tor. Shuning uchun promptga telefonda nima bo'lishini ham alohida yozamiz.", 'Значит, на телефоне сайт ведёт себя иначе: мыши нет, экран узкий. Поэтому пишем и то, что происходит на телефоне.', 'So on a phone a site behaves differently: there’s no mouse and the screen is narrow. That’s why we also write what happens on a phone.'),
    asks: [L3('Qarang: kompyuterda', 'Смотри: на компьютере', 'Watch: on a computer'), L3("Qarang: telefonda menyu yo'q", 'Смотри: на телефоне меню нет', 'Watch: no menu on the phone'),
      L3('Qarang: menyu ☰ tugmada', 'Смотри: меню в кнопке ☰', 'Watch: the menu is in the ☰ button'), L3('Qarang: tugma pastda', 'Смотри: кнопка внизу', 'Watch: the button at the bottom')],
    askDone: L3('Telefonda ham sayt qulay', 'И на телефоне сайт удобный', 'The site is easy to use on a phone too')
  },
  det: {
    eyebrow: L3('Detektiv', 'Детектив', 'Detective'),
    say: L3("Detektiv o'yini! Sichqoncha nima qilayotganini kuzating: qaysi qator bu saytni bergan?",
         'Игра в детектива! Следи за мышкой: какая строка дала этот сайт?',
         'Detective game! Watch the mouse: which line gave this site?'),
    ask: L3('Saytga qarab toping', 'Найди по сайту', 'Work it out from the site'),
    qWhich: L3("Qaysi «Qanday ishlaydi?» shu saytni berdi?", 'Какое «Как ведёт себя?» дало этот сайт?', 'Which “How it behaves?” gave this site?'),
    hint1: L3("Saytga yaxshilab qarang-chi: sichqoncha nima qildi-yu, sayt unga nima qildi?", 'Смотри на сайт: что сделала мышь и что сделал сайт?', 'Watch the site: what did the mouse do, and what did the site do?'),
    hint2: L3("Sayt nimaga javob beryapti, shunga qarang: sichqonchaning kelishigami, bosishigami, sahifaning ochilishigami yoki tor oynagami?", 'Только навели — при наведении. Нажали — при нажатии. Появилось само — при открытии страницы. Узкое окно — на телефоне.', 'Only moved over: on hover. Clicked: on click. Appeared by itself: when the page opens. A narrow window: on a phone.'),
    items: [
      { beh: L3("tugma bosilganda «Rahmat!» xabari chiqsin", 'при нажатии на кнопку появляется сообщение «Спасибо!»', 'when the button is pressed, show the message “Thank you!”'),
        a: L3("tugma ustiga kelganda rangi o'zgarsin", 'кнопка меняет цвет при наведении', 'the button changes colour on hover'), b: L3("tugma bosilganda «Rahmat!» xabari chiqsin", 'при нажатии на кнопку появляется сообщение «Спасибо!»', 'when the button is pressed, show the message “Thank you!”'),
        c: L3("sahifa ochilganda bloklar silliq paydo bo'lsin", 'при открытии страницы блоки плавно появляются', 'when the page opens, blocks fade in'),
        right: 'b', why: L3("Sichqoncha tugmani bosgandan keyingina «Rahmat!» xabari chiqdi. Bu B qatoridagi harakat.", 'Мышь нажала — и появилось «Спасибо!». Это B.', 'The mouse clicked and “Thank you!” appeared. That’s B.') },
      { beh: L3("kartochkalar ustiga kelganda ko'tarilsin", 'карточки приподнимаются при наведении', 'cards lift up on hover'),
        a: L3("kartochkalar ustiga kelganda ko'tarilsin", 'карточки приподнимаются при наведении', 'cards lift up on hover'), b: L3("kartochkalar sahifa ochilganda paydo bo'lsin", 'карточки появляются при открытии страницы', 'cards appear when the page opens'),
        c: L3('tugma lipillab tursin', 'кнопка мигает', 'the button pulses'),
        right: 'a', why: L3("Sichqoncha kartochkani bosmadi ham, faqat ustiga keldi, kartochka esa ko'tarildi. Buni A qatori so'ragan.", 'Мышь навелась — карточка приподнялась, даже без нажатия. Это A.', 'The mouse came over and the card lifted, without a click. That’s A.') },
      { beh: L3("sahifa ochilganda bloklar birin-ketin silliq paydo bo'lsin", 'при открытии страницы блоки плавно появляются по очереди', 'when the page opens, blocks fade in one by one'),
        a: L3("tugma bosilganda xabar chiqsin", 'при нажатии на кнопку появляется сообщение', 'when the button is pressed, show a message'), b: L3('kartochkalar ustiga kelganda kattalashsin', 'карточки увеличиваются при наведении', 'cards grow on hover'),
        c: L3("sahifa ochilganda bloklar birin-ketin silliq paydo bo'lsin", 'при открытии страницы блоки плавно появляются по очереди', 'when the page opens, blocks fade in one by one'),
        right: 'c', why: L3("Hech kim hech narsani bosmadi, bloklar esa o'zi bittalab chiqib keldi. Bunday harakat C qatorida yozilgan.", 'Ничего не нажимали, блоки сами появились по очереди. Это C.', 'Nothing was pressed, the blocks appeared one by one by themselves. That’s C.') },
      { beh: L3("telefonda menyu ☰ tugmasiga yig'ilsin", 'на телефоне меню сворачивается в кнопку ☰', 'on a phone the menu collapses into a ☰ button'),
        a: L3('tugma ustiga kelganda kattalashsin', 'кнопка увеличивается при наведении', 'the button grows on hover'), b: L3("telefonda menyu ☰ tugmasiga yig'ilsin", 'на телефоне меню сворачивается в кнопку ☰', 'on a phone the menu collapses into a ☰ button'),
        c: L3('savol bosilganda javob ochilsin', 'при нажатии на вопрос открывается ответ', 'clicking a question opens its answer'),
        right: 'b', why: L3("Oyna telefonnikidek tor, menyu esa uch chiziqli tugmaga yig'ilib olgan. Buni B qatori qilgan.", 'Окно узкое, как телефон, а меню — в кнопке с тремя полосками. Это B.', 'The window is narrow like a phone, and the menu is in the three-line button. That’s B.') }
    ],
    right: L3("Xuddi shunday!", 'Точно!', 'Exactly!'),
    ok: L3("Haqiqiy detektiv bo'ldingiz! Endi saytga bir qarashda qaysi qator ishlaganini topa olasiz.", 'Класс! По сайту ты находишь, какая строка сработала.', 'Great! You can tell from the site which line did the work.')
  },
  s13: {
    eyebrow: L3("To'liq «Qanday ishlaydi?»", 'Всё поведение', 'The full behaviour'),
    card: { h: BUY, t: L3("Sport musobaqasi: tugma ustiga kelganda kattalashsin; telefonda menyu ☰ tugmasiga yig'ilsin.", 'Спортивные соревнования: кнопка увеличивается при наведении; на телефоне меню сворачивается в кнопку ☰.', 'Sports contest: the button grows on hover; on a phone the menu folds into a ☰ button.') },
    say: L3("Sport musobaqasi ikkita holatni so'rayapti: biri kompyuterda, biri telefonda. Ikkalasini bitta qatorga yozing.",
         'Спортивные соревнования просят два случая: один на компьютере, другой на телефоне. Напиши оба в одну строку.',
         'The sports competition asks for two cases: one on a computer, one on a phone. Write both in one line.'),
    what: L3('Sport musobaqasi sayti', 'Сайт спортивных соревнований', 'A sports contest site'),
    why: L3("o'quvchilar musobaqaga yozilsin", 'чтобы школьники записывались на соревнования', 'get students to sign up for the contest'),
    who: L3("11–14 yoshli o'quvchilar", 'школьники 11–14 лет', 'students aged 11–14'),
    inside: L3('jadval, savol-javob, aloqa', 'расписание, вопросы и ответы, контакты', 'schedule, FAQ, contact'),
    look: L3("zamonaviy, to'q sariq va oq", 'современный, оранжевый и белый', 'modern, orange and white'),
    ph: L3('ikkita holatni yozing', 'напиши два случая', 'write the two cases'),
    msgs: {
      hover: L3("Buyurtmaga ko'ra, sichqoncha ustiga kelganda tugma kattalashishi kerak. Shu holatni ham yozing.", 'Что происходит при наведении? В заказе: кнопка увеличивается.', 'What happens on hover? The request says: the button grows.'),
      faq: L3("Savol bosilganda nima bo'lishi kerak? Buyurtmaga qarasangiz, uning javobi ochilishi kerak ekan.", 'Что происходит при нажатии на вопрос? В заказе: открывается ответ.', 'What happens when a question is clicked? The request says: its answer opens.'),
      phone: L3("Telefonda nima bo'lsin? Buyurtmada menyu uch chiziqli tugmaga yig'ilishi so'ralgan.", 'Что происходит на телефоне? В заказе: меню сворачивается в кнопку ☰.', 'What happens on a phone? The request says: the menu collapses into a ☰ button.')
    },
    hints: [
      L3("Bu buyurtmada ikkita holat bor: ustiga kelganda va telefonda.", 'В заказе два случая: при наведении и на телефоне.', 'The request has two cases: on hover and on a phone.'),
      L3("Ikkalasini vergul bilan ketma-ket yozing. Har birida qachon, nima va nima bo'lishi turishi kerak.", 'Напиши их через запятую: в каждом — когда, что и что происходит.', 'Write them one after another with commas: each with when, what and what happens.'),
      L3("Ikkala holat namunada vergul bilan yozilgan. Xuddi shunday yozing-da, «Yuborish»ni bosing.", 'Напиши как в образце и нажми «Отправить».', 'Write it like the example and tap Send.')
    ],
    sample: L3("tugma ustiga kelganda kattalashsin, telefonda menyu ☰ tugmasiga yig'ilsin", 'кнопка увеличивается при наведении, на телефоне меню сворачивается в кнопку ☰', 'the button grows on hover, on a phone the menu folds into a ☰ button'),
    ok: L3("Barakalla! Ikkita holatga ikkita javob yozdingiz. Endi sayt sichqonchaga ham, telefonga ham javob qaytaradi!", 'Молодец! Два случая — два ответа. Теперь сайт отвечает и мышке, и телефону!', 'Well done! Two cases, two answers. Now the site responds to the mouse and to a phone!'),
    ask: L3('Ikkita holatni yozing', 'Напиши два случая', 'Write the two cases')
  },
  s14: {
    eyebrow: L3("O'z saytingiz", 'Твой сайт', 'Your site'),
    say: L3("Endi o'z saytingiz! Oltita qatorni yozing. «Qanday ishlaydi?»ga bir-ikkita holat kifoya.",
         'Теперь твой сайт! Напиши шесть строк. В «Как работает?» хватит одного-двух случаев.',
         'Now it’s your site! Write all six lines. One or two cases in “How does it work?” are enough.'),
    phWhat: L3('nima yaratasiz?', 'что создаёшь?', 'what are you making?'),
    phWhy: L3('sayt nima qilishi kerak?', 'что должен сделать сайт?', 'what should the site do?'),
    phWho: L3('sayt kim uchun?', 'для кого сайт?', 'who is the site for?'),
    phIn: L3('saytda qanday bloklar?', 'какие блоки на сайте?', 'which blocks?'),
    phLook: L3("sayt qanday ko'rinsin?", 'каким будет сайт?', 'how should it look?'),
    phBeh: L3("qachon? nima? nima bo'ladi?", 'когда? что? что происходит?', 'when? what? what happens?'),
    msgs: {
      noWhat: L3("Oldin «Nima?» qatorini to'ldiring: qanday sayt yaratmoqchisiz?", 'Напиши строку «Что?»: какой сайт создаёшь?', 'Write the “What?” line: what site are you making?'),
      kind: L3("Bu hali faqat mavzu-ku. Aniq narsani yozing: masalan, klub, server, do'kon yoki bayram sayti.", 'Это только тема. Напиши конкретную вещь: сайт клуба, сервера, магазина или праздника.', 'That’s just a topic. Write a specific thing: a club, server, shop or party site.'),
      noWhy: L3("Endi «Nega?» qatoriga o'ting: bu sayt nima qilishi kerak?", 'Теперь напиши строку «Зачем?»: что должен сделать сайт?', 'Now write the “Why?” line: what should the site do?'),
      goal: L3("Saytning maqsadi hali ko'rinmayapti. Odamlar nima qilsin: yozilsinmi, buyurtma qilsinmi yoki kelsinmi?", 'Напиши цель: чтобы записывались, заказывали или приходили?', 'Write the goal: should people sign up, order or come?'),
      noWho: L3("«Kim uchun?» qatori bo'sh qolibdi. Saytni kimlar ko'radi?", 'Теперь напиши строку «Для кого?»: кто будет смотреть сайт?', 'Now write the “Who for?” line: who will look at the site?'),
      who: L3("Sun'iy intellekt sayt kimlar uchunligini tushunmadi. Ularning yoshini yoki kimligini yozing.", 'ИИ не понял, для кого. Напиши возраст или кто они.', 'The AI couldn’t tell who. Write their age or who they are.'),
      noIn: L3("«Ichida nima?» qatori qoldi: saytda qanaqa bloklar bo'ladi?", 'Теперь напиши строку «Что внутри?»: какие блоки на сайте?', 'Now write the “What’s inside?” line: which blocks?'),
      inNone: L3("«Ichida nima?» qatorida sun'iy intellekt bitta ham blok topmadi. Masalan, shunday yozing: rasmlar, narxlar, aloqa.", 'В «Что внутри?» не найдено блоков. Например: фото, цены, контакты.', 'No blocks found in “What’s inside?”. For example: photos, prices, contact.'),
      noLook: L3("«Ko'rinishi?» qatorini ham yozing: sayt qanaqa ko'rinishda bo'lsin?", 'Теперь напиши строку «Как выглядит?»: каким будет сайт?', 'Now write the “How it looks?” line: how should it look?'),
      look: L3("«Ko'rinishi?» qatoriga uslub bilan ranglarni yozing. Masalan: zamonaviy, ko'k va oq.", 'В «Как выглядит?» напиши стиль и цвета. Например: современный, синий и белый.', 'In “How it looks?” write a style and colours. For example: modern, blue and white.'),
      noBeh: L3("Oxirgi qator, «Qanday ishlaydi?» qoldi: qachon, nima va nima bo'ladi?", 'Теперь напиши строку «Как ведёт себя?»: когда, что и что происходит?', 'Now write the “How it behaves?” line: when, what and what happens?')
    },
    hints: [
      L3("Har bir qator o'z savoliga javob beradi: nima, nega, kim uchun, ichida nima, ko'rinishi va qanday ishlaydi.", 'Шесть вопросов: что, зачем, для кого, что внутри, как выглядит, как ведёт себя.', 'Six questions: what, why, who for, what’s inside, how it looks, how it behaves.'),
      L3("«Qanday ishlaydi?» qatoriga bir-ikkita holat yetadi. Masalan: tugma ustiga kelganda kattalashsin.", 'В «Как ведёт себя?» напиши один-два случая. Например: кнопка увеличивается при наведении.', 'In “How it behaves?” write one or two cases. For example: the button grows on hover.'),
      L3("Pastdagi namunada futbol klubining sayti bor. Siz ham o'z saytingiz uchun xuddi shunday oltita qator yozing-da, yuboring.", 'Напиши как в образце и нажми «Отправить».', 'Write it like the example and tap Send.')
    ],
    sample: L3("Futbol klubimiz sayti · bolalar klubga yozilsin · 11–13 yoshli bolalar · rasmlar, jadval, aloqa · zamonaviy, yashil va oq · tugma ustiga kelganda kattalashsin, bosilganda «Rahmat!» chiqsin",
      'Сайт нашего футбольного клуба · чтобы ребята записывались · дети 11–13 лет · фото, расписание, контакты · современный, зелёный и белый · кнопка увеличивается при наведении, при нажатии появляется «Спасибо!»',
      'Our football club site · get kids to sign up · kids aged 11–13 · photos, schedule, contact · modern, green and white · the button grows on hover, and when pressed shows “Thank you!”'),
    ok: L3("Voy, zo'r chiqibdi! Mana, sizning olti qatorli promptingiz tayyor. Uyda uni haqiqiy sun'iy intellektga yuborib ko'rasiz.", 'Ого, классно! Это твой промпт из шести строк. Дома отправишь его настоящему ИИ.', 'Wow, great! That’s your six-line prompt. At home you’ll send it to a real AI.'),
    ask: L3("O'z saytingiz uchun oltita qatorni yozing", 'Напиши шесть строк для своего сайта', 'Write six lines for your own site')
  },
  fin: {
    eyebrow: L3('Xulosa', 'Вывод', 'Summary'),
    say: [
      { text: L3("Mijoz haq chiqdi! Hamma narsa sakrasa, ko'z charchaydi, tugmani bosib bo'lmaydi. Yaxshi harakat yordam beradi.",
             'Гость оказался прав! Когда прыгает всё, глаза устают и кнопку не нажать. Хорошее движение помогает.',
             'The visitor was right! When everything jumps, your eyes get tired and you can’t click the button. Good motion helps.'), k: 'riddle' },
      { text: L3("Mana olti qatorli promptingiz va saytingiz!", 'Вот твой промпт из шести строк и сайт!', 'Here’s your six-line prompt and your site!'), k: 'own' },
      { text: L3("«Qanday ishlaydi?» — qachon, nima va nima bo'ladi: ustiga kelganda, bosilganda, ochilganda, telefonda.", '«Как работает?» — когда, что и что происходит: при наведении, нажатии, открытии, на телефоне.', '“How does it work?”: when, what and what happens — on hover, on click, on open, on a phone.'), k: 'beh' },
      { text: L3("Uyga: promptni haqiqiy sun'iy intellektga yuboring. Keyingi dars — qanday qoidalar?",
             'Дома отправь промпт настоящему ИИ. На следующем уроке — какие правила?',
             'At home, send the prompt to a real AI. Next lesson: what rules?') }
    ],
    roles: { what: L3("aniq narsa: kafe, klub, do'kon", 'конкретная вещь: кафе, клуб, магазин', 'a specific thing: cafe, club, shop'), why: L3('maqsad: sayt nima qilsin', 'цель: что сделает сайт', 'the goal: what the site should do'),
      who: L3("auditoriya: yoshi, kimligi, nimani yaxshi ko'radi", 'аудитория: возраст, кто они, что любят', 'the audience: age, who they are, what they love'),
      in: L3("bloklar: qaysi, qanday tartibda, haqiqiy ma'lumot bilan", 'блоки: какие, в каком порядке, с настоящими данными', 'blocks: which, in what order, with real details'),
      look: L3('uslub, ranglar, burchaklar, soyalar, shrift', 'стиль, цвета, углы, тени, шрифт', 'style, colours, corners, shadows, font'),
      beh: L3("qachon, nima, nima bo'ladi: ustiga kelganda, bosilganda, telefonda", 'когда, что, что происходит: при наведении, при нажатии, на телефоне', 'when, what, what happens: on hover, on click, on a phone') },
    hw: L3("Promptingizni haqiqiy sun'iy intellektga yuboring va saytingizni yarating.", 'Отправь свой промпт настоящему ИИ и сделай свой сайт.', 'Send your prompt to a real AI and make your site.'),
    ask: L3('Promptingiz va saytingizga qarang', 'Посмотри на свой промпт и сайт', 'Look at your prompt and your site')
  },
  qz: {
    eyebrow: L3("Tezkor tekshiruv", 'Быстрая проверка', 'Quick check'),
    say: L3("Tezkor tekshiruv! Qaysi qator aniqroq va harakat qachon ishlagan?",
             'Быстрая проверка! Какая строка точнее и когда сработало движение?',
             'Quick check! Which line is more exact, and when did the action happen?')
  }
};

/*@L2_HELPERS@*/

// Ключи реплик урока — для прогрева озвучки (heroLines).
Object.assign(SPOKEN, { help: 1, says: 1, magic: 1, msgs: 1, hint1: 1, hint2: 1, why: 1, items: 1, right: 1 });
Object.assign(NOT_SPOKEN_IN, { items: { a: 1, b: 1, c: 1, beh: 1, right: 1, opts: 1, type: 1 } });

/*@FILE:gen/b16-chrome.jsx@*/

/*@FILE:gen/p17-skin.jsx@*/

/*@FILE:gen/kollazh-paper-data.jsx@*/

/*@FILE:gen/kollazh-paper.jsx@*/

/*@FILE:gen/kollazh-kit.jsx@*/

/*@FILE:gen/kollazh-trans.jsx@*/

/*@FILE:../ai1/ai1-engine.jsx@*/

/*@FILE:../ai1/ai1-kit.jsx@*/

/*@FILE:../ai1/ai-common.jsx@*/

/*@FILE:ai5-screens.jsx@*/

const LESSON_CSS = CANON_SCREEN_CSS + `
/*@L2_CSS@*/
/*@FILE:gen/kollazh.css@*/
/*@FILE:gen/b16.css@*/
/*@FILE:gen/p17.css@*/
/*@FILE:gen/r28.css@*/
/*@FILE:../css17/c17.css@*/
/*@FILE:../ai1/ai1.css@*/
/*@FILE:../ai4/ai4.css@*/
/*@FILE:ai5.css@*/
`;
