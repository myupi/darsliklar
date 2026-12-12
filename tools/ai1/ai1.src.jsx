// =============================================================================
// МОДУЛЬ «ИИ» · Урок 1 — «Что создаём и зачем?»
// (облик «промпт в редакторе» поверх рамки CoddyCamp; 11.11.2026). Дети 11–14, проходят сами.
// Один самодостаточный JSX: канон курса (до пометки «УРОК») + урок.
// Сборка: node tools/ai1/build.mjs → lessons/ai/01-chto-i-zachem.jsx
// =============================================================================
/*@CANON@*/
// =============================================================================
// ===== УРОК 1 · «Что создаём и зачем?» · модуль ai-m1-sayt =====
//
// ЗАМЫСЕЛ (план заказчика 11.11.2026: каждый урок добавляет в промпт новый кусок, в конце — готовый сайт; заказчик:
// «не обязательно чтобы код был… ученик научился писать правильный промпт и увидеть его результат, думать правильно»).
// Коди пишет ИИ «Futbol haqida sayt qil» — выходит сайт ни о чём, а хотел он сайт турнира с записью. Урок учит двум
// первым вопросам формулы модуля: «Nima?» — что создаём (не тема, а конкретная вещь: турнир, кружок, магазин) и
// «Nega?» — зачем, то есть что сайт должен сделать для гостя (рассказать, записать, позвонить, заказать). Загадка (без
// имён): Коди думает, что ИИ умный и сам догадается. Разгадка: ИИ не читает мысли — делает то, что написано.
//
// ДУГА (17 экранов; минимум 17 — заказчик, 05.11.2026; 11.11.2026 по мнению «пары цель ↔ кнопка» и два детектива заменены
// на «ИИ угадал не то» и «одна строка — две цели» — заказчик: «да, делай замену»):
//   s1 крючок («Yuborish» промпта Коди → красивый, но «не тот» сайт; карточка «что хотел Коди»; загадка)
//   «Nima?»: s2 показ (тема → турнир, клуб, магазин) · s3 сам (шахматный кружок) · s4 что точнее (раунды)
//   «Nega?»: s5 показ (нет цели · рассказать · записаться · позвонить) · s6 сам (кружок: записаться) ·
//            s7 цель или пожелание (раунды) · s8 сам, перенос (пиццерия: заказать) · s8b две цели в одной строке
//   думать промптом: s9 показ (каждая строка оставляет след) · g1 ИИ угадал не то (без «Nega?» ИИ додумал «билеты») ·
//            det детектив (какой промпт дал сайт · какой строки не хватает) · s12 почини промпт Коди («chiroyli bo'lsin») ·
//            s13 обе строки с нуля (выставка книг) · s14 свой сайт
//   итог: q1 верно или нет · fin вывод с разгадкой, свой промпт и сайт, домашка (скопировать в настоящий ИИ).
//
// ОСОБЫЕ ПРАВИЛА УРОКА
//   · ИИ — симулятор: честно собирает сайт из того, что написано в промпте (ai1-kit.jsx, aiSite); метки «Nima?» и
//     «Nega?» у частей сайта показывают, какая строка что дала. Кода ИИ в уроке нет (заказчик, 11.11.2026).
//   · Промпт ученика уходит ИИ всегда — даже неверный: ученик видит, что вышло, проверка называет, чего не хватает.
//   · Ученик пишет на языке урока; проверка ищет смысл (вид продукта, тип цели) по словам на uz / ru / en.
//   · Узбекский — по /uzbekcha; в речи нет символов.
//
// СИСТЕМА СЛОВ: prompt — промпт (ya'ni «sun'iy intellektga topshiriq»); sun'iy intellekt — ИИ; maqsad — цель;
// mavzu — тема; buyurtma — заказ (карточка «что хочет заказчик»).
//
// ОБРАЩЕНИЕ: UZ — Siz, RU — «ты» без рода, EN — «you».
// =============================================================================
const META = {
  lessonId: 'ai-01-chto-i-zachem',
  module: 'ai-m1-sayt',
  lessonTitle: {
    uz: '1-dars. Nima yaratamiz va nega?',
    ru: 'Урок 1. Что создаём и зачем?',
    en: 'Lesson 1. What are we making and why?'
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
  next: L3('Kim uchun yaratamiz?', 'Для кого создаём?', 'Who is it for?'),
  width: L3('Oyna kengligi', 'Ширина окна', 'Window width'),
  pc: L3('Kompyuter', 'Компьютер', 'Computer'),
  phone: L3('Telefon', 'Телефон', 'Phone'),
  hintN: L3('Yordam', 'Подсказка', 'Hint')
};

// ─────────────────────────────────────────────────────────────────────────────
// ТЕКСТЫ. Звучат: say, says, magic, done, ok, msgs, hints, help, why, pairOk, pickFirst …; печатаются: eyebrow, ask,
// card, примеры промптов.
// ─────────────────────────────────────────────────────────────────────────────
const BUY = L3('Buyurtma', 'Заказ', 'Request');
const C = {
  s1: {
    eyebrow: L3('Nima va nega?', 'Что и зачем?', 'What and why?'),
    say: L3("Salom! Bugun saytni sun'iy intellekt bilan yaratamiz. Unga prompt, ya'ni topshiriq yozamiz. Mening promptim tayyor — «Yuborish»ni bosing!",
           'Привет! Сегодня делаем сайт вместе с ИИ. Ему пишут промпт — то есть задание. Мой промпт готов — нажми «Отправить»!',
           'Hi! Today we build a site with AI. We write it a prompt, that is, a task. My prompt is ready: tap “Send”!'),
    vague: L3('Futbol haqida sayt qil.', 'Сделай сайт про футбол.', 'Make a site about football.'),
    topic: L3('Futbol', 'Футбол', 'Football'),
    empty: L3("Bu yerda sun'iy intellekt yaratgan sayt chiqadi", 'Здесь появится сайт, который сделает ИИ', 'The site the AI makes will appear here'),
    magic: L3("Voy, chiroyli! Lekin bu futbol haqida oddiy sahifa. Menga esa turnir sayti kerak edi: o'yinchilar yozilsin!",
           'Ого, красиво! Но это просто страница про футбол. А мне нужен был сайт турнира: чтобы игроки записывались!',
           'Wow, pretty! But it’s just a page about football. I needed a tournament site where players sign up!'),
    done: L3("Sun'iy intellekt aqlli-ku, o'zi topishi kerak edi! Yoki men aybdormanmi? Bugun tekshiramiz.",
           'ИИ же умный, мог сам догадаться! Или виноват я? Сегодня проверим.',
           'The AI is smart, it should have guessed! Or is it my fault? Let’s find out today.'),
    wanted: { h: L3('Kodi aslida nimani xohlagan edi', 'Что на самом деле хотел Коди', 'What Kodi actually wanted'), t: L3("Maktab futbol turniri sayti. O'yinchilar ro'yxatdan o'tsin.", 'Сайт школьного футбольного турнира. Чтобы игроки записывались.', 'A site for the school football tournament. Players should sign up.') },
    ask: L3('«Yuborish»ni bosing', 'Нажми «Отправить»', 'Tap “Send”'),
    askDone: L3('Bu Kodi xohlagan sayt emas', 'Это не тот сайт, что хотел Коди', 'This isn’t the site Kodi wanted')
  },
  s2: {
    eyebrow: L3('Nima?', 'Что?', 'What?'),
    help: [
      L3("Prompt qatoriga bir qarang-chi, keyin sayt nomi bilan kartochkalarga ham. Sezdingizmi? Qatordagi so'zlar o'zgarishi bilan ular ham o'zgarib qoladi.", 'Посмотри на строку промпта, название сайта и карточки: меняется строка — меняются и они.', 'Look at the prompt line, the site name and the cards: when the line changes, they change too.'),
      L3("Nega shunday bo'lyapti? Chunki «Nima?» qatori sun'iy intellektga saytimiz aynan nima ekanini aytadi: turnirmi, klubmi yoki do'konmi. Shuning uchun faqat mavzuni yozish yetmaydi.", '«Что?» — это для чего сайт: турнир, клуб или магазин. Одной темы мало.', '“What?” is the thing the site is for: a tournament, a club or a shop. A topic alone isn’t enough.'),
      L3("Novvoyxonaga kirib «Non bering» desangiz, sotuvchi qaysi nonni berishini bilmay qoladi. «Bitta patir bering» desangiz, darrov tushunadi. Sun'iy intellektga ham nima kerakligini «Nima?» qatorida shunday aniq aytamiz.", 'Скажешь продавцу «дайте хлеб» — он не знает, какой. Скажешь «один чёрный хлеб» — всё понятно.', 'Tell a shopkeeper “give me bread” and they don’t know which. Say “one loaf of rye bread” and it’s clear.')
    ],
    say: L3("Birinchi savol: nima yaratamiz? Men faqat mavzuni yozdim — futbol. Endi qatorni o'zgartiramiz.",
             'Первый вопрос: что создаём? Я написал только тему — футбол. Теперь поменяем строку.',
             'First question: what are we making? I only wrote the topic: football. Now let’s change the line.'),
    p0: L3('Futbol haqida sayt', 'Сайт про футбол', 'A site about football'),
    p1: L3('Futbol turniri sayti', 'Сайт футбольного турнира', 'A football tournament site'),
    p2: L3('Futbol klubi sayti', 'Сайт футбольного клуба', 'A football club site'),
    p3: L3("Futbol formasi do'koni sayti", 'Сайт магазина футбольной формы', 'A football kit shop site'),
    says: [
      L3("Ana, turnir sayti: o'yinlar jadvali, jamoalar, sovrinlar!", 'Вот сайт турнира: расписание игр, команды, призы!', 'Here’s a tournament site: match schedule, teams, prizes!'),
      L3("Klub sayti esa butunlay boshqa: mashg'ulotlar va ustoz.", 'А сайт клуба — совсем другой: тренировки и тренер.', 'A club site is totally different: practices and a coach.'),
      L3("Do'kon sayti — mahsulotlar va narxlar. Mavzu bitta, saytlar uch xil!", 'Сайт магазина — товары и цены. Тема одна, а сайты три разных!', 'A shop site: products and prices. One topic, three different sites!')
    ],
    done: L3("Demak, «Nima?» qatoriga mavzu emas, aniq narsa yoziladi.", 'Значит, в строку «Что?» пишут не тему, а конкретную вещь.', 'So the “What?” line needs a specific thing, not a topic.'),
    asks: [L3('Qarang: faqat mavzu', 'Смотри: только тема', 'Watch: just a topic'), L3('Qarang: turnir sayti', 'Смотри: сайт турнира', 'Watch: a tournament site'),
      L3('Qarang: klub sayti', 'Смотри: сайт клуба', 'Watch: a club site'), L3("Qarang: do'kon sayti", 'Смотри: сайт магазина', 'Watch: a shop site')],
    askDone: L3("«Nima?» — aniq narsa, faqat mavzu emas", '«Что?» — конкретная вещь, а не только тема', '“What?” is a specific thing, not just a topic')
  },
  s3: {
    eyebrow: L3('Nima yaratamiz?', 'Что создаём?', 'What are we making?'),
    card: { h: BUY, t: L3("Maktabimizdagi shaxmat to'garagi sayt so'rayapti. Bolalar to'garakka yozilsin.", 'Шахматный кружок нашей школы просит сайт. Чтобы дети записывались в кружок.', 'Our school chess club wants a site. Kids should sign up for the club.') },
    say: L3("Birinchi buyurtma keldi! Buyurtmaga qarang-da, «Nima?» qatoriga aniq yozing.",
         'Пришёл первый заказ! Посмотри на заказ и точно напиши строку «Что?».',
         'The first order is here! Look at the order and write the “What?” line exactly.'),
    why: L3("bolalar to'garakka yozilsin", 'чтобы дети записывались в кружок', 'get kids to sign up for the club'),
    ph: L3('nima yaratamiz?', 'что создаём?', 'what are we making?'),
    msgs: {
      empty: L3("«Nima?» qatori hali bo'm-bo'sh-ku. Qanday sayt yaratamiz, shuni yozing.", 'Напиши в строку «Что?»: какой сайт создаём?', 'Write in the “What?” line: what site are we making?'),
      topic: L3("Buyurtmaga bir qarang-chi: bu shaxmat to'garagi-ku. Demak, sayt ham shaxmat haqida bo'lishi kerak.", 'Сайт должен быть про шахматы: прочитай заказ.', 'The site should be about chess: read the request.'),
      kind: L3("Hozircha faqat mavzuni yozibsiz. Shaxmatning nimasi: turnirmi, to'garakmi yoki do'konmi? Shuni aniq yozing.", 'Это только тема. Что именно про шахматы: турнир, кружок, магазин? Напиши точно.', 'That’s just a topic. What exactly about chess: a tournament, a club, a shop? Be specific.'),
      other: L3("Buyurtmada to'garak haqida gap ketyapti-ku. Shuning uchun sayt ham aynan to'garakniki bo'lishi kerak.", 'В заказе сказано «кружок». Пусть сайт будет именно кружка.', 'The request says club. Make it the club’s site.')
    },
    hints: [
      L3("Buyurtmani o'qib chiqing-chi: saytni kim so'rayapti?", 'Прочитай заказ: кто просит сайт?', 'Read the request: who is asking for the site?'),
      L3("Shaxmat faqat mavzu bo'ladi. Sayt esa shaxmat to'garagi uchun kerak.", 'Шахматы — тема. А сайт — для шахматного кружка.', 'Chess is the topic. The site is for the chess club.'),
      L3("Pastdagi namunani «Nima?» qatoriga ko'chirib yozing-da, «Yuborish»ni bosing.", 'Напиши как в образце и нажми «Отправить».', 'Write it like the example and tap Send.')
    ],
    sample: L3("Shaxmat to'garagi sayti", 'Сайт шахматного кружка', 'Chess club website'),
    ok: L3("Zo'r! Mana endi bu haqiqiy to'garak sayti: nomi ham, mashg'ulotlar ham, ustoz ham bor. Sun'iy intellekt nima yaratishni aniq bilib oldi.", 'Огонь! Теперь это сайт кружка: название, занятия, наставник. ИИ точно понял, что создавать.', 'Awesome! Now it’s a club site: the name, classes, a coach. The AI knew exactly what to make.'),
    ask: L3("«Nima?» qatoriga aniq yozing", 'Точно напиши строку «Что?»', 'Write the “What?” line precisely')
  },
  s4: {
    eyebrow: L3('Qaysi biri aniqroq?', 'Что точнее?', 'Which is clearer?'),
    say: L3("Endi har gal ikkita prompt ko'rsataman. Qani, toping-chi: qaysi biridan sun'iy intellekt nima yaratishni darrov tushunadi?",
      'Теперь проверь себя. Какой из двух промптов точнее, то есть по какому ИИ поймёт, что создавать?',
      'Now check yourself. Which of the two prompts is clearer, that is, which one tells the AI what to make?'),
    card: L3('Savol', 'Вопрос', 'Question'),
    q: L3("Qaysi «Nima?» aniqroq?", 'Какое «Что?» точнее?', 'Which “What?” is clearer?'),
    ask: L3('Aniqroq promptni tanlang', 'Выбери более точный промпт', 'Pick the clearer prompt'),
    hint1: L3("Qaysi birida faqat mavzu turibdi-yu, qaysi birida aniq narsa bor?", 'Где только тема, а где конкретная вещь?', 'Which one is just a topic, and which one is a specific thing?'),
    hint2: L3("Aniq narsa deganda turnir, do'kon, server yoki to'garakni tushunamiz.", 'Конкретная вещь — турнир, магазин, сервер, кружок.', 'A specific thing: a tournament, a shop, a server, a club.'),
    items: [
      { a: L3("O'yin haqida sayt", 'Сайт про игры', 'A site about games'), b: L3('Minecraft serverimiz sayti', 'Сайт нашего сервера Minecraft', 'Our Minecraft server site'), right: 'b',
        why: L3("Ikkinchisida aniq narsa turibdi: bizning Minecraft serverimiz. «O'yin» esa shunchaki mavzu, xolos.", 'Во втором есть конкретная вещь: сервер Minecraft.', 'The second one has a specific thing: a Minecraft server.') },
      { a: L3("Oyimning pitsa do'koni sayti", 'Сайт маминой пиццерии', 'My mum’s pizza shop site'), b: L3('Ovqat haqida sayt', 'Сайт про еду', 'A site about food'), right: 'a',
        why: L3("Birinchisi aniqroq, chunki unda oyimning pitsa do'koni aytilgan. «Ovqat» esa juda keng mavzu.", 'Первый точный: пиццерия.', 'The first one is specific: a pizza shop.') },
      { a: L3('Sport haqida sayt', 'Сайт про спорт', 'A site about sport'), b: L3('Maktab futbol turniri sayti', 'Сайт школьного футбольного турнира', 'A school football tournament site'), right: 'b',
        why: L3("Maktab futbol turniri aniq narsa bo'ladi, «sport» esa faqat mavzu.", 'Турнир — конкретная вещь, а спорт — только тема.', 'A tournament is a specific thing; sport is just a topic.') }
    ],
    right: L3("To'ppa-to'g'ri!", 'Точно!', 'Exactly!'),
    ok: L3("Server, pitsa do'koni, futbol turniri: har safar aniq narsani topdingiz! Endi mavzu qayerda-yu, aniq narsa qayerda, bir qarashda ajratasiz.", 'Всё верно! Ты отличаешь тему от конкретной вещи.', 'All correct! You can tell a topic from a specific thing.')
  },
  s5: {
    eyebrow: L3('Nega?', 'Зачем?', 'Why?'),
    help: [
      L3("«Nega?» qatorini kuzatib turing, keyin saytdagi katta tugmaga va eng pastki bo'limga qarang. Qator o'zgarsa, ular ham boshqacha bo'lib qoladi.", 'Посмотри на строку «Зачем?», на большую кнопку сайта и на нижний раздел.', 'Look at the “Why?” line, the big button on the site and the section at the bottom.'),
      L3("Bu qator saytning maqsadini aytadi: sayt mehmon uchun nima qiladi? Biror narsani aytib beradimi, ro'yxatga yozib oladimi yoki qo'ng'iroq qilishga chaqiradimi?", 'Цель — что сайт делает для гостя: рассказывает, записывает или просит позвонить.', 'The goal is what the site does for a visitor: tells them something, signs them up or gets them to call.'),
      L3("Do'kon eshigiga «Marhamat, kiring!» deb yozib qo'yishadi. Bu yozuvning maqsadi bor: odam ichkariga kirsin. Saytda bunday yozuv qaysi? Albatta, katta tugma: u mehmonni kerakli ishga chaqiradi.", 'Надпись «Входите!» на двери магазина — тоже цель: чтобы человек вошёл. Сайт — так же.', 'A “Come in!” sign on a shop door is a goal too: so people walk in. A site works the same way.')
    ],
    say: L3("Ikkinchi savol: nega? Ya'ni sayt mehmon uchun nima qiladi. Hozir maqsad yo'q — tugma hech qayerga olib bormaydi.",
             'Второй вопрос: зачем? То есть что сайт делает для гостя. Сейчас цели нет — кнопка никуда не ведёт.',
             'Second question: why? That is, what the site does for a visitor. There’s no goal now, so the button leads nowhere.'),
    what: L3('Futbol turniri sayti', 'Сайт футбольного турнира', 'A football tournament site'),
    g0: null,
    g1: L3('turnir haqida aytib bersin', 'рассказать о турнире', 'tell about the tournament'),
    g2: L3("o'yinchilar ro'yxatdan o'tsin", 'чтобы игроки записались', 'get players to sign up'),
    g3: L3("ota-onalar tashkilotchiga qo'ng'iroq qilsin", 'чтобы родители позвонили организатору', 'get parents to call the organiser'),
    says: [
      L3("Ana, pastda «Qachon va qayerda» bo'limi chiqdi.", 'Вот, внизу появился раздел «Когда и где».', 'Look, a “When and where” section appeared below.'),
      L3("Voy, tugma «Ro'yxatdan o'tish» bo'ldi, pastda forma paydo bo'ldi!", 'Ого, кнопка стала «Записаться», а внизу появилась форма!', 'Wow, the button says “Sign up” now, and a form appeared below!'),
      L3("Endi tugmada «Qo'ng'iroq qilish», pastda telefon raqami.", 'Теперь на кнопке «Позвонить», а внизу номер телефона.', 'Now the button says “Call”, and the phone number is below.')
    ],
    done: L3("«Nega?» saytning vazifasini aytadi. Tugma va bo'lim shunga qarab chiqadi.", '«Зачем?» говорит, какая у сайта задача. Кнопка и раздел выходят по ней.', '“Why?” states the site’s job. The button and section follow from it.'),
    asks: [L3("Qarang: maqsad yo'q", 'Смотри: цели нет', 'Watch: no goal'), L3('Qarang: aytib bersin', 'Смотри: рассказать', 'Watch: tell about it'),
      L3("Qarang: ro'yxatdan o'tsin", 'Смотри: записаться', 'Watch: sign up'), L3("Qarang: qo'ng'iroq qilsin", 'Смотри: позвонить', 'Watch: call')],
    askDone: L3("«Nega?» — sayt nima qilishi kerak", '«Зачем?» — что должен сделать сайт', '“Why?” is what the site should do')
  },
  s6: {
    eyebrow: L3('Nega kerak?', 'Зачем нужен?', 'Why is it needed?'),
    card: { h: BUY, t: L3("To'garak rahbari: «Bolalar to'garakka yozilsin».", 'Руководитель кружка: «Пусть дети записываются в кружок».', 'The club leader: “Kids should sign up for the club.”') },
    say: L3("To'garak rahbari yana yozdi. Uning maqsadini «Nega?» qatoriga o'z so'zlaringiz bilan yozing.",
         'Руководитель кружка написал ещё раз. Напиши его цель в строку «Зачем?» своими словами.',
         'The club leader wrote again. Write the leader’s goal in the “Why?” line in your own words.'),
    what: L3("Shaxmat to'garagi sayti", 'Сайт шахматного кружка', 'Chess club website'),
    ph: L3('sayt nima qilishi kerak?', 'что должен сделать сайт?', 'what should the site do?'),
    msgs: {
      empty: L3("«Nega?» qatori hali bo'sh turibdi. Sayt mehmon uchun nima qilishi kerak, shuni yozing.", 'Напиши в строку «Зачем?»: что должен сделать сайт?', 'Write in the “Why?” line: what should the site do?'),
      pretty: L3("«Chiroyli bo'lsin» saytning ko'rinishi haqida gapiradi, maqsadi haqida emas. Sayt mehmon uchun nima qilishi kerak?", '«Чтобы было красиво» — это внешний вид, а не цель. Что сайт должен сделать для гостя?', '“Make it pretty” is a look, not a goal. What should the site do for a visitor?'),
      other: L3("Bu ham maqsad bo'la oladi, lekin rahbar boshqa narsani xohlayapti: bolalar to'garakka yozilsin.", 'Это тоже цель, но руководитель хочет другого: чтобы дети записывались.', 'That’s a goal too, but the leader wants something else: kids signing up.'),
      vague: L3("Sun'iy intellekt bu so'zlardan sayt nima qilishi kerakligini tushunmadi. Kim nima qilsin, shuni aniq yozing.", 'ИИ не понял: что должен сделать сайт? Напиши, кто что должен сделать.', 'The AI didn’t get it: what should the site do? Write who should do what.')
    },
    hints: [
      L3("Buyurtmaga qarang-chi: rahbar nima deb yozibdi?", 'Прочитай слова руководителя в заказе.', 'Read the leader’s words in the request.'),
      L3("Rahbarning maqsadi oddiy: bolalar to'garakka yozilsin, ro'yxatdan o'tsin.", 'Цель: чтобы дети записывались в кружок, то есть регистрировались.', 'The goal: kids sign up for the club, that is, register.'),
      L3("Pastdagi namunaga qarab «Nega?» qatorini yozing, keyin «Yuborish»ni bosing.", 'Напиши как в образце и нажми «Отправить».', 'Write it like the example and tap Send.')
    ],
    sample: L3("bolalar to'garakka yozilsin", 'чтобы дети записывались в кружок', 'get kids to sign up for the club'),
    ok: L3("Ajoyib! Saytda ro'yxatdan o'tish tugmasi ham, formasi ham paydo bo'ldi. Ularni siz yozgan maqsad olib keldi.", 'Отлично! На сайте появились кнопка и форма записи. Их поставила цель.', 'Great! A sign-up button and form appeared on the site. The goal put them there.'),
    ask: L3("«Nega?» qatoriga maqsadni yozing", 'Напиши цель в строку «Зачем?»', 'Write the goal in the “Why?” line')
  },
  s7: {
    eyebrow: L3('Maqsadmi?', 'Это цель?', 'Is it a goal?'),
    say: L3("Odamlar sayt so'raganda har xil narsa aytishadi. Kartochkadagi gapni o'qing-da, toping-chi: bu saytning maqsadimi yoki shunchaki istakmi?",
      'Теперь проверь себя. Я говорю фразу, а ты выбираешь: это цель сайта или просто пожелание?',
      'Now check yourself. I say a phrase, and you choose: is it the site’s goal or just a wish?'),
    card: L3('Gap', 'Фраза', 'Phrase'),
    ask: L3('Maqsadmi yoki istak?', 'Цель или пожелание?', 'Goal or wish?'),
    opts: { goal: L3('Maqsad', 'Цель', 'Goal'), wish: L3('Istak', 'Пожелание', 'Wish') },
    hint1: L3("Bu gap sayt mehmon uchun nima qilishini aytyaptimi?", 'Говорит ли фраза, что сайт делает для гостя?', 'Does the phrase say what the site does for a visitor?'),
    hint2: L3("Maqsad «kim nima qilsin?» degan savolga javob beradi. Istak esa faqat sayt qanaqa bo'lsin, deydi.", 'Цель — кто что должен сделать. Пожелание — каким быть сайту.', 'A goal is who should do what. A wish is what the site should be like.'),
    items: [
      { t: L3("o'yinchilar turnirga yozilsin", 'чтобы игроки записались на турнир', 'players sign up for the tournament'), right: 'goal', why: L3("Bu gapda sayt bajaradigan ish bor: o'yinchilar turnirga yozilsin. Bu maqsad bo'ladi.", 'Это цель: чтобы игроки записались.', 'That’s a goal: players sign up.') },
      { t: L3("sayt chiroyli bo'lsin", 'чтобы сайт был красивым', 'the site should be pretty'), right: 'wish', why: L3("«Chiroyli» so'zi faqat ko'rinish haqida gapiradi. Sayt mehmon uchun nima qilishini u aytmaydi-ku.", 'Красивый — это внешний вид. Он не говорит, что сайт делает для гостя.', 'Pretty is a look. It doesn’t say what the site does for a visitor.') },
      { t: L3("mijozlar pitsa buyurtma qilsin", 'чтобы клиенты заказывали пиццу', 'customers order pizza'), right: 'goal', why: L3("Bu yerda ham aniq ish bor: mijozlar sayt orqali pitsa buyurtma qilsin. Shuning uchun bu maqsad bo'ladi.", 'Это цель: чтобы клиенты заказывали.', 'That’s a goal: customers place orders.') },
      { t: L3("zo'r sayt bo'lsin", 'чтобы сайт был крутым', 'it should be a cool site'), right: 'wish', why: L3("«Zo'r sayt» degan gap shunchaki istak, xolos. Sayt nima qilishi kerakligi unda aytilmagan.", '«Крутой» — пожелание. Что делать — не сказано.', '“Cool” is a wish. It doesn’t say what to do.') },
      { t: L3("ko'rgazma qachon va qayerdaligini aytsin", 'рассказать, когда и где выставка', 'tell when and where the fair is'), right: 'goal', why: L3("Bu gap saytga vazifa beryapti: odamlarga ko'rgazmaning vaqti va joyini aytib bersin.", 'Это цель: рассказать людям время и место.', 'That’s a goal: tell people the time and place.') }
    ],
    right: L3("Topdingiz!", 'Точно!', 'Exactly!'),
    ok: L3("Zo'r! Endi «chiroyli bo'lsin» kabi istak maqsadga o'xshab ko'rinsa ham, sizni aldolmaydi.", 'Всё верно! Ты отличаешь цель от пожелания.', 'All correct! You can tell a goal from a wish.')
  },
  s9: {
    eyebrow: L3('Har bir qator — iz', 'Каждая строка — след', 'Every line leaves a mark'),
    help: [
      L3("Prompt qatorlari yonidagi rangli belgilarga qarang-chi. Saytda ham xuddi shunday belgilar bor.", 'Посмотри на метки у строк промпта и такие же метки на сайте.', 'Look at the labels next to the prompt lines and the matching labels on the site.'),
      L3("Bu belgilar saytning har bir qismi qaysi qatordan kelganini ko'rsatib turadi.", 'Каждая метка показывает, какая часть сайта пришла из какой строки.', 'Each label shows which part of the site came from which line.'),
      L3("Tort retseptidan shakarni olib tashlasangiz, tort shirin chiqmaydi. Promptdan bitta qatorni olib tashlasangiz ham, saytdan nimadir yo'qolib qoladi.", 'Убери из рецепта сахар — и торт не будет сладким. Убери строку из промпта — и с сайта что-то пропадёт.', 'Take sugar out of a recipe and the cake isn’t sweet. Take a line out of a prompt and something disappears from the site.')
    ],
    say: L3("Bir sirni ochaman: har bir qator saytda iz qoldiradi. Mana, rasm kursining sayti.",
             'Открою секрет: каждая строка оставляет след на сайте. Вот сайт курса рисования.',
             'Here’s a secret: every line leaves a trace on the site. Here’s an art course site.'),
    what: L3('Rasm chizish kursi sayti', 'Сайт курса рисования', 'A drawing course site'),
    why: L3("bolalar kursga yozilsin", 'чтобы дети записывались на курс', 'get kids to sign up for the course'),
    says: [
      L3("Belgilarga qarang: nom «Nima?»dan, yozilish formasi «Nega?»dan keldi.", 'Посмотри на метки: название — из «Что?», форма записи — из «Зачем?».', 'Look at the labels: the name came from “What?”, the sign-up form from “Why?”.'),
      L3("«Nega?»ni olib tashladik — forma g'oyib bo'ldi!", 'Убрали «Зачем?» — форма пропала!', 'We removed “Why?”, and the form vanished!'),
      L3("«Nima?»siz-chi? Sayt umumiy shablonga aylandi.", 'А без «Что?»? Сайт стал общим шаблоном.', 'And without “What?”? The site turned into a generic template.'),
      L3("Ikkalasini qaytardik — sayt yana butun. Bittasi ham ortiqcha emas!", 'Вернули обе — сайт снова целый. Ни одна не лишняя!', 'We put both back, and the site is whole again. Neither one is extra!')
    ],
    done: L3("Qator bo'lmasa, saytda uning izi ham bo'lmaydi.", 'Нет строки — нет и её следа на сайте.', 'No line, no trace of it on the site.'),
    asks: [L3("Qarang: ikki qatorli prompt", 'Смотри: промпт из двух строк', 'Watch: a two-line prompt'), L3('Qarang: qayerdan keldi', 'Смотри: что откуда', 'Watch: where it came from'),
      L3("Qarang: «Nega?» siz", 'Смотри: без «Зачем?»', 'Watch: without “Why?”'), L3("Qarang: «Nima?» siz", 'Смотри: без «Что?»', 'Watch: without “What?”'), L3('Qarang: ikkalasi bilan', 'Смотри: с обеими', 'Watch: with both')],
    askDone: L3("Har bir qator — saytda iz", 'Каждая строка — след на сайте', 'Every line leaves a mark on the site')
  },
  g1: {
    eyebrow: L3('Taxmin', 'Догадка ИИ', 'The AI’s guess'),
    card: { h: BUY, t: L3("Murabbiy: «Bolalar jamoaga yozilsin».", 'Тренер: «Пусть ребята записываются в команду».', 'The coach: “Kids should sign up for the team.”') },
    say: L3("Men faqat «Nima?»ni yozdim. Sun'iy intellekt maqsadni taxmin qildi: chipta sotish! Murabbiyga esa yozilish kerak — «Nega?»ni yozing.",
         'Я написал только «Что?». ИИ сам угадал цель: продавать билеты! А тренеру нужна запись — напиши «Зачем?».',
         'I only wrote “What?”. The AI guessed a goal: selling tickets! But the coach needs sign-ups, so write “Why?”.'),
    what: L3('Futbol jamoamiz sayti', 'Сайт нашей футбольной команды', 'Our football team site'),
    guess: L3('muxlislar chipta buyurtma qilsin', 'чтобы болельщики заказывали билеты', 'get fans to order tickets'),
    guessTag: L3('Taxmin', 'Догадка', 'Guess'),
    ph: L3('sayt nima qilishi kerak?', 'что должен сделать сайт?', 'what should the site do?'),
    msgs: {
      empty: L3("«Nega?» qatori bo'sh qolsa, sun'iy intellekt yana taxmin qiladi. Murabbiyning maqsadini yozing.", 'Напиши в строку «Зачем?»: что должен сделать сайт?', 'Write in the “Why?” line: what should the site do?'),
      pretty: L3("Bu gap faqat istak bo'ldi. Murabbiyning o'zi nima deyapti?", 'Это пожелание, а не цель. Чего хочет тренер?', 'That’s a wish, not a goal. What does the coach want?'),
      guess: L3("Chipta sotishni sun'iy intellektning o'zi taxmin qilgan edi-ku. Murabbiy esa boshqa narsani so'rayapti.", 'Это была догадка ИИ — билеты. А тренер хочет другого.', 'That was the AI’s guess: tickets. The coach wants something else.'),
      other: L3("Bunaqa maqsad ham bor, lekin murabbiy bolalar jamoaga yozilishini istayapti.", 'Это тоже цель, но тренер хочет, чтобы ребята записывались в команду.', 'That’s a goal too, but the coach wants kids to sign up for the team.'),
      vague: L3("Bu so'zlardan kim nima qilishi kerakligi chiqmayapti. Murabbiyning so'zlarini o'qing-chi.", 'ИИ не понял: кто что должен сделать? Прочитай заказ.', 'The AI didn’t get it: who should do what? Read the request.')
    },
    hints: [
      L3("Sun'iy intellekt nimani taxmin qildi-yu, murabbiy aslida nimani xohlaydi?", 'Что додумал ИИ? А чего хочет тренер?', 'What did the AI guess? And what does the coach want?'),
      L3("Murabbiy bitta narsani so'rayapti: bolalar jamoaga yozilsin.", 'Цель: чтобы ребята записывались в команду.', 'The goal: kids sign up for the team.'),
      L3("Taxmin o'rniga namunadagi maqsadni yozing-da, «Yuborish»ni bosing.", 'Напиши как в образце и нажми «Отправить».', 'Write it like the example and tap Send.')
    ],
    sample: L3("bolalar jamoaga yozilsin", 'чтобы ребята записывались в команду', 'get kids to sign up for the team'),
    ok: L3("Mana bu boshqa gap! Chipta g'oyib bo'ldi, o'rniga jamoaga yozilish chiqdi. Maqsadni o'zingiz aytsangiz, sun'iy intellekt taxmin qilib o'tirmaydi.", 'Огонь! Билеты пропали, теперь есть запись в команду. Скажи цель — и ИИ не будет гадать.', 'Awesome! The tickets are gone, now there’s team sign-up. State the goal and the AI won’t guess.'),
    ask: L3("Taxminni to'g'ri maqsad bilan almashtiring", 'Замени догадку ИИ настоящей целью', 'Replace the AI’s guess with the real goal')
  },
  det: {
    eyebrow: L3('Detektiv', 'Детектив', 'Detective'),
    say: L3("Detektiv o'yini! Saytga qarang va toping: uni qaysi prompt yaratgan?",
         'Игра в детектива! Посмотри на сайт и найди: какой промпт его сделал?',
         'Detective game! Look at the site and find which prompt made it.'),
    ask: L3('Saytga qarab promptni toping', 'Найди промпт по сайту', 'Work out the prompt from the site'),
    qWhich: L3('Qaysi prompt shu saytni yaratdi?', 'Какой промпт создал этот сайт?', 'Which prompt made this site?'),
    qMiss: L3('Promptda qaysi qator yetishmaydi?', 'Какой строки не хватает в промпте?', 'Which line is missing from the prompt?'),
    wantH: BUY,
    hint1: L3("Saytning nomiga, kartochkalariga va katta tugmasiga diqqat bilan qarang.", 'Посмотри на название, карточки и большую кнопку.', 'Look at the name, the cards and the big button.'),
    hint2: L3("Nom bilan kartochkalar «Nima?» qatoridan keladi, tugma bilan pastki bo'lim esa «Nega?» qatoridan. Sayt umumiy shablonga o'xshasa, promptda «Nima?» qatori yo'q degani.", 'Название и карточки — из «Что?», кнопка и нижний раздел — из «Зачем?». Сайт — общий шаблон: нет «Что?».', 'The name and cards come from “What?”, the button and bottom section from “Why?”. A generic template means no “What?”.'),
    items: [
      { type: 'which', site: { what: L3("Robot to'garagi sayti", 'Сайт кружка робототехники', 'Robotics club site'), why: L3("bolalar to'garakka yozilsin", 'чтобы дети записывались в кружок', 'get kids to sign up for the club') },
        a: { what: L3("Robot to'garagi sayti", 'Сайт кружка робототехники', 'Robotics club site'), why: L3("bolalar to'garakka yozilsin", 'чтобы дети записывались в кружок', 'get kids to sign up for the club') },
        b: { what: L3("Robot to'garagi sayti", 'Сайт кружка робототехники', 'Robotics club site'), why: L3("ota-onalar qo'ng'iroq qilsin", 'чтобы родители позвонили', 'get parents to call us') },
        c: { what: L3("Robot do'koni sayti", 'Сайт магазина роботов', 'Robot shop site'), why: L3("bolalar to'garakka yozilsin", 'чтобы дети записывались в кружок', 'get kids to sign up for the club') },
        right: 'a', why: L3("Saytning nomi bilan kartochkalari to'garakniki, tugmasi esa ro'yxatga yozadi. Bu ikkalasi faqat A variantida birga keladi.", 'Название и карточки — кружка, кнопка — запись. Оба — в A.', 'The name and cards are the club’s, the button is sign-up. Both are in A.') },
      { type: 'miss', want: L3("Futbol jamoasi: «O'yinchilar jamoaga yozilsin».", 'Футбольная команда: «Пусть игроки записываются в команду».', 'Football team: “Players should sign up for the team.”'),
        pr: { what: L3('Futbol jamoasi sayti', 'Сайт футбольной команды', 'Football team site'), why: null }, right: 'why',
        why: L3("Saytda yozilish tugmasi ham, formasi ham yo'q, faqat umumiy «Batafsil» turibdi. Maqsad yozilmasa, ana shunday bo'ladi.", 'На сайте нет кнопки и формы записи, только «Подробнее»: цель не написана.', 'There’s no sign-up button or form, just “Learn more”: the goal wasn’t written.') },
      { type: 'which', site: { what: L3("Kitob ko'rgazmasi sayti", 'Сайт книжной выставки', 'Book fair site'), why: L3("ko'rgazma qachon va qayerdaligini aytsin", 'рассказать, когда и где выставка', 'tell when and where the fair is') },
        a: { what: L3("Kitob do'koni sayti", 'Сайт книжного магазина', 'Bookshop site'), why: L3("ko'rgazma qachon va qayerdaligini aytsin", 'рассказать, когда и где выставка', 'tell when and where the fair is') },
        b: { what: L3("Kitob ko'rgazmasi sayti", 'Сайт книжной выставки', 'Book fair site'), why: L3("mehmonlar chipta buyurtma qilsin", 'чтобы гости заказали билеты', 'get visitors to order tickets') },
        c: { what: L3("Kitob ko'rgazmasi sayti", 'Сайт книжной выставки', 'Book fair site'), why: L3("ko'rgazma qachon va qayerdaligini aytsin", 'рассказать, когда и где выставка', 'tell when and where the fair is') },
        right: 'c', why: L3("Saytning nomida kitob ko'rgazmasi turibdi, pastida «Qachon va qayerda» bo'limi bor, buyurtma tugmasi esa yo'q. Bu sayt faqat aytib beradi. Aynan shu maqsad C variantida yozilgan.", 'Название — книжная выставка, внизу раздел «Когда и где», заказа нет: цель — рассказать. Это C.', 'The name is the book fair, there’s a “When and where” section and no ordering: the goal is to tell. That’s C.') },
      { type: 'miss', want: L3("Kafe: «Mijozlar stol buyurtma qilsin».", 'Кафе: «Пусть клиенты бронируют столик».', 'Café: “Customers should book a table.”'),
        pr: { what: null, why: L3('mijozlar stol buyurtma qilsin', 'чтобы клиенты заказывали столик', 'get customers to order a table') }, right: 'what',
        why: L3("Sayt umumiy shablonga o'xshab qolgan: unda kafening nomi ham, menyusi ham yo'q. Sun'iy intellekt bu kafe ekanini bilmagan.", 'Сайт — общий шаблон, нет названия кафе и меню: ИИ не знает, что это кафе.', 'The site is a generic template with no café name or menu: the AI doesn’t know it’s a café.') }
    ],
    right: L3('Barakalla!', 'Точно!', 'Exactly!'),
    ok: L3("Haqiqiy detektiv ekansiz! Saytga bir qarab, uning promptini topa olyapsiz. Demak, prompt bilan sayt qanday bog'langanini yaxshi tushunasiz.", 'Класс! Ты находишь промпт по сайту — значит, понимаешь, как они связаны.', 'Great! You can work out the prompt from the site, so you understand how they’re connected.')
  },
  s14: {
    eyebrow: L3("O'z saytingiz", 'Свой сайт', 'Your own site'),
    say: L3("Endi o'z saytingiz! Mavzuni o'zingiz tanlang: o'yin, klub yoki bayram. Ikki qatorni yozing.",
              'Теперь твой сайт! Тему выбери сам: игра, клуб или праздник. Напиши две строки.',
              'Now it’s your site! Pick the topic yourself: a game, a club or a party. Write both lines.'),
    phWhat: L3('nima yaratamiz?', 'что создаём?', 'what are we making?'),
    phWhy: L3('sayt nima qilishi kerak?', 'что должен сделать сайт?', 'what should the site do?'),
    msgs: {
      noWhat: L3("Saytingiz nima bo'ladi? Shuni «Nima?» qatoriga yozing.", 'Напиши строку «Что?»: какой сайт?', 'Write the “What?” line: what site?'),
      kind: L3("Hozircha bu mavzu, xolos. Aniqroq qilib yozing: turnir saytimi, klub, do'kon yoki server saytimi?", 'Это только тема. Напиши точнее: сайт турнира, клуба, магазина или сервера.', 'That’s just a topic. Be more specific: a tournament, club, shop or server site.'),
      noWhy: L3("Saytingiz mehmon uchun nima qiladi? Buni «Nega?» qatoriga yozing.", 'Теперь напиши строку «Зачем?»: что должен сделать сайт?', 'Now write the “Why?” line: what should the site do?'),
      pretty: L3("Bu istak bo'lib qoldi. Saytingizga kelgan mehmon nima qilsin?", 'Это пожелание, а не цель. Что сайт должен сделать для гостя?', 'That’s a wish, not a goal. What should the site do for a visitor?'),
      goal: L3("Maqsad hali tushunarsiz. Sayt nima qilsin: biror narsani aytib bersinmi, ro'yxatga yozib olsinmi, qo'ng'iroq qilishga chaqirsinmi yoki buyurtma olsinmi?", 'Цель неясна. Что делает сайт: рассказывает, записывает, просит позвонить или принимает заказы?', 'The goal isn’t clear. Should the site tell, sign people up, get them to call or take orders?')
    },
    hints: [
      L3("Oldin o'zingizga yoqqan mavzuni tanlang, keyin aniq narsani: turnirmi, klubmi yoki do'konmi.", 'Сначала выбери тему, потом конкретную вещь: турнир, клуб или магазин.', 'First pick a topic, then a specific thing: a tournament, club or shop.'),
      L3("Maqsadda kim nima qilishini yozing: yozilsin, kelsin yoki buyurtma qilsin. Maqsad ikkita bo'lsa ham bo'ladi.",
              'В цели напиши, кто что делает: записывается, приходит или заказывает. Можно и две цели.',
              'In the goal, write who does what: signs up, comes or orders. Two goals are fine too.'),
      L3("Namunadagi kabi yozsangiz ham bo'ladi, o'zingiznikini yozsangiz ham. Keyin «Yuborish»ni bosing.", 'Напиши как в образце или своё и нажми «Отправить».', 'Write it like the example or your own, and tap Send.')
    ],
    sample: L3("Roblox klubimiz sayti · o'yinchilar klubga yozilsin", 'Сайт нашего Roblox-клуба · чтобы игроки записывались в клуб', 'Our Roblox club site · get players to join the club'),
    ok: L3("Voy-voy, qanday zo'r sayt chiqdi! Mavzuni ham, maqsadni ham o'zingiz o'ylab topdingiz. Bu endi butunlay sizning promptingiz!", 'Ого, классно! Это твой первый правильный промпт. Дома отправишь его настоящему ИИ.', 'Wow, great! That’s your first proper prompt. At home you’ll send it to a real AI.'),
    ask: L3("O'z saytingiz uchun ikki qatorni yozing", 'Напиши две строки для своего сайта', 'Write two lines for your own site')
  },
  fin: {
    eyebrow: L3('Xulosa', 'Вывод', 'Summary'),
    say: [
      { text: L3("Kim aybdor ekan? Sun'iy intellekt fikrni o'qimaydi — faqat yozilganini qiladi. Demak, aybdor men ekanman!",
             'Так кто виноват? ИИ не читает мысли — он делает только написанное. Значит, виноват я!',
             'So whose fault was it? The AI can’t read minds; it only does what’s written. So it was my fault!'), k: 'riddle' },
      { text: L3("Mana sizning promptingiz va saytingiz!", 'Вот твой промпт и твой сайт!', 'Here’s your prompt and your site!'), k: 'own' },
      { text: L3("«Nima?» — aniq narsa, «Nega?» — sayt nima qilishi.", '«Что?» — конкретная вещь, «Зачем?» — что делает сайт.', '“What?” is a specific thing, “Why?” is what the site does.'), k: 'what' },
      { text: L3("Uyga: promptni haqiqiy sun'iy intellektga yuboring. Keyingi dars — sayt kim uchun?",
             'Дома отправь промпт настоящему ИИ. На следующем уроке — для кого сайт?',
             'At home, send your prompt to a real AI. Next lesson: who is the site for?') }
    ],
    roles: { what: L3("aniq narsa: turnir, klub, do'kon", 'конкретная вещь: турнир, клуб, магазин', 'a specific thing: tournament, club, shop'), why: L3('maqsad: sayt nima qilsin', 'цель: что сделает сайт', 'the goal: what the site should do') },
    hw: L3("Promptingizni haqiqiy sun'iy intellektga yuboring va saytingizni yarating.", 'Отправь свой промпт настоящему ИИ и сделай свой сайт.', 'Send your prompt to a real AI and make your site.'),
    ask: L3('Promptingiz va saytingizga qarang', 'Посмотри на свой промпт и сайт', 'Look at your prompt and your site')
  },
  qz: {
    eyebrow: L3("Tezkor tekshiruv", 'Быстрая проверка', 'Quick check'),
    say: L3("Tezkor tekshiruv! Qaysi prompt aniqroq va bu maqsadmi yoki istak — topamiz.",
             'Быстрая проверка! Найдём, какой промпт точнее и где цель, а где пожелание.',
             'Quick check! Let’s find which prompt is more exact and what’s a goal or just a wish.')
  }
};

/*@L2_HELPERS@*/

// Ключи реплик урока — для прогрева озвучки (heroLines).
Object.assign(SPOKEN, { help: 1, says: 1, magic: 1, msgs: 1, hint1: 1, hint2: 1, why: 1, items: 1, right: 1, pairOk: 1, pickFirst: 1 });
Object.assign(NOT_SPOKEN_IN, { items: { a: 1, b: 1, c: 1, site: 1, pr: 1, want: 1, right: 1 } });

/*@FILE:gen/b16-chrome.jsx@*/

/*@FILE:gen/p17-skin.jsx@*/

/*@FILE:gen/kollazh-paper-data.jsx@*/

/*@FILE:gen/kollazh-paper.jsx@*/

/*@FILE:gen/kollazh-kit.jsx@*/

/*@FILE:gen/kollazh-trans.jsx@*/

/*@FILE:ai1-engine.jsx@*/

/*@FILE:ai1-kit.jsx@*/

/*@FILE:ai-common.jsx@*/

/*@FILE:ai1-screens.jsx@*/

const LESSON_CSS = CANON_SCREEN_CSS + `
/*@L2_CSS@*/
/*@FILE:gen/kollazh.css@*/
/*@FILE:gen/b16.css@*/
/*@FILE:gen/p17.css@*/
/*@FILE:gen/r28.css@*/
/*@FILE:../css17/c17.css@*/
/*@FILE:ai1.css@*/
`;
