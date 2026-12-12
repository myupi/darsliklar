// =============================================================================
// МОДУЛЬ «ИИ» · Урок 6 — «Как дать ИИ точные требования?»
// (облик «промпт в поле ИИ-приложения» поверх рамки CoddyCamp; 12.11.2026). Дети 11–14, проходят сами.
// Один самодостаточный JSX: канон курса (до пометки «УРОК») + урок.
// Сборка: node tools/ai6/build.mjs → lessons/ai/06-tochnye-trebovaniya.jsx
// =============================================================================
/*@CANON@*/
// =============================================================================
// ===== УРОК 6 · «Как дать ИИ точные требования?» · модуль ai-m1-sayt =====
//
// ЗАМЫСЕЛ (план заказчика: каждый урок добавляет в промпт новый кусок; темы урока — обязательно, нельзя, должно быть,
// заказ клиента). Коди пишет в седьмую строку «hammasi tushunarli», и ИИ сам добавляет на сайт цветочного магазина
// окно подписки, «−50%» и чат, а телефон выдумывает. Клиент: «Мы не даём скидок! Что за окно? И номер не наш!». Урок
// учит седьмому вопросу формулы «Qoidalar?»: majburiy (обязательно — с настоящими данными), mumkin emas (нельзя),
// ограничения (faqat bitta tugma, ko'pi bilan 3 ta blok), и как превратить сообщение клиента в правила.
// Загадка (без имён): Коди думает, что ИИ сам знает, что можно и что нельзя. Разгадка: ИИ не знает клиента — его
// правила знаешь только ты, их нужно написать.
//
// ДУГА (18 экранов):
//   s1 крючок (семь строк, «Qoidalar?» = «hammasi tushunarli» → окно, «−50%», чат, выдуманный телефон; загадка)
//   нельзя: s2 показ (пусто → без окна → без скидки → без чата) · s3 сам (клуб плавания) · s4 что точнее (раунды)
//   обязательно: s5 показ (телефон → адрес → Telegram) · s6 сам (курс роботов: телефон и адрес) ·
//                s7 обязательно или нельзя (раунды)
//   ограничения и заказ: s8 показ (одна кнопка → не больше 3 блоков) · s9 сам (выставка) · s10 показ (сообщение
//                клиента → правила) · s11 сам (сообщение директора лагеря)
//   думать промптом: g1 «телефон» без номера (ИИ выдумал) · det детектив · s12 почини «hammasi tushunarli» Коди
//                (цветы) · s13 все правила (курс гитары) · s14 свой сайт из семи строк
//   итог: q1 верно или нет · fin вывод с разгадкой, свой промпт из семи строк и сайт, домашка.
//
// ОСОБЫЕ ПРАВИЛА УРОКА
//   · ИИ — симулятор (tools/ai1/ai1-kit.jsx, aiSite с pr.rules, rulesOf, ruleEls, ruleCss): без правил или с «hammasi
//     tushunarli» ИИ добавляет окно подписки, «−50%», чат («Taxmin»); «mumkin emas» убирает их по одному; «majburiy» —
//     строка сведений под баннером (телефон, адрес, часы, Telegram); без номера — выдуманный телефон («Taxmin»);
//     «faqat bitta tugma», «ko'pi bilan N ta blok». Метки «Qoidalar?» (малиновые) — у строки сведений.
//   · Узбекский — по /uzbekcha; в речи нет цифр и символов (номера только на экране).
//
// СИСТЕМА СЛОВ: qoida — правило; majburiy — обязательно (ya'ni albatta bo'lishi kerak); mumkin emas — нельзя;
// mijoz — клиент; buyurtma — заказ; chegirma — скидка; obuna oynasi — окно подписки.
//
// ОБРАЩЕНИЕ: UZ — Siz, RU — «ты» без рода, EN — «you».
// =============================================================================
const META = {
  lessonId: 'ai-06-tochnye-trebovaniya',
  module: 'ai-m1-sayt',
  lessonTitle: {
    uz: '6-dars. Aniq talablar qanday beriladi?',
    ru: 'Урок 6. Как дать ИИ точные требования?',
    en: 'Lesson 6. How to give the AI exact requirements?'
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
  next: L3('Natijani qanday yaxshilaymiz?', 'Как улучшить результат ИИ?', 'How to improve the AI’s result?'),
  hintN: L3('Yordam', 'Подсказка', 'Hint')
};
const SIDE_L = { must: L3('Majburiy', 'Обязательно', 'Must have'), no: L3('Mumkin emas', 'Нельзя', 'Not allowed'), lim: L3('Chegara', 'Ограничение', 'Limit') };

// ─────────────────────────────────────────────────────────────────────────────
// ТЕКСТЫ. Звучат: say, says, magic, done, ok, msgs, hints, help, why, hint1, hint2 …; печатаются: eyebrow, ask, card,
// строки промптов.
// ─────────────────────────────────────────────────────────────────────────────
const BUY = L3('Mijoz', 'Клиент', 'Client');
const NOX = L3("reklama oynasi, chegirma va chat bo'lmasin", 'без рекламного окна, скидок и чата', 'no pop-up window, discount or chat');
// Общие ответы проверки «Qoidalar?».
const M = {
  empty: L3("Qoidalar qatoriga hali hech narsa yozilmabdi. Nima majburiy-u, nima mumkin emas, shuni yozing.", 'Напиши в строку «Какие правила?»: что обязательно и что нельзя?', 'Write in the “What rules?” line: what is a must and what is not allowed?'),
  vague: L3("Bunday so'zlardan sun'iy intellekt hech narsani tushunmaydi. Aniqroq yozing: nima majburiy, nima mumkin emas.", 'Эти слова ничего не говорят ИИ. Напиши точно: что обязательно и что нельзя.', 'Those words tell the AI nothing. Be precise: what is a must and what is not allowed.'),
  none: L3("Sun'iy intellekt bu so'zlar ichidan birorta qoida topa olmadi. Masalan, shunday yozing: chegirma bo'lmasin, telefon raqami albatta bo'lsin.", 'ИИ не узнал по этим словам правило. Например: без скидок, телефон обязательно.', 'The AI didn’t recognise a rule. For example: no discount, the phone number is a must.')
};
const C = {
  s1: {
    eyebrow: L3('Qoidalar', 'Правила', 'Rules'),
    say: L3("Assalomu alaykum! Gul do'koniga sayt. Yettinchi qator yangi — qoidalar. Men «hammasi tushunarli» dedim. «Yuborish»ni bosing!",
           'Здравствуй! Сайт цветочного магазина. Седьмая строка новая — правила. Я написал «всё понятно». Нажми «Отправить»!',
           'Hello! A flower shop site. The seventh line is new: rules. I wrote “it’s all clear”. Tap “Send”!'),
    what: L3("Gul do'koni sayti", 'Сайт цветочного магазина', 'A flower shop site'),
    why: L3("odamlar bizga qo'ng'iroq qilsin", 'чтобы люди нам звонили', 'get people to call us'),
    who: L3("sovg'a qidirayotgan kattalar", 'взрослые, которые ищут подарок', 'adults looking for a gift'),
    inside: L3('rasmlar, narxlar, aloqa', 'фото, цены, контакты', 'photos, prices, contact'),
    look: L3('sokin, pushti va oq', 'спокойный, розовый и белый', 'calm, pink and white'),
    beh: L3("tugma ustiga kelganda rangi o'zgarsin", 'кнопка меняет цвет при наведении', 'the button changes colour on hover'),
    rules: L3('hammasi tushunarli', 'и так всё понятно', 'it’s all obvious'),
    empty: L3("Bu yerda sun'iy intellekt yaratgan sayt chiqadi", 'Здесь появится сайт, который сделает ИИ', 'The site the AI makes will appear here'),
    magic: L3("Voy! Hech kim so'ramagan obuna oynasi, chegirma, chat... Telefonni esa o'zi to'qibdi!",
           'Ого! Окно подписки, скидка, чат — никто не просил... А телефон он выдумал сам!',
           'Whoa! A sign-up popup, a discount, a chat nobody asked for... And it made up the phone number!'),
    done: L3("U aqlli-ku, nima mumkin emasligini o'zi biladi! Siz-chi, nima deysiz?",
           'Он же умный, сам знает, что нельзя! А ты как думаешь?',
           'It’s smart, so it knows what’s not allowed! What do you think?'),
    seen: { h: L3("Mijoz nima dedi", 'Что сказал клиент', 'What the client said'), t: L3("«Biz chegirma bermaymiz! Bu obuna oynasi nima? Telefon raqami ham bizniki emas!»", '«Мы не даём скидок! Что это за окно подписки? И номер телефона не наш!»', '“We don’t give discounts! What’s this subscribe window? And that’s not our phone number!”') },
    ask: L3('«Yuborish»ni bosing', 'Нажми «Отправить»', 'Tap “Send”'),
    askDone: L3("«Hammasi tushunarli» ishlamadi", '«И так всё понятно» не сработало', '“It’s all obvious” didn’t work')
  },
  s2: {
    eyebrow: L3('Mumkin emas', 'Нельзя', 'Not allowed'),
    help: [
      L3("Qoidalar qatoriga bir qarang-chi, keyin saytning burchaklariga ham. U yerda hech kim so'ramagan qo'shimchalar turibdi.", 'Посмотри на строку правил и на добавки по углам сайта.', 'Look at the rules line and at the extras in the site’s corners.'),
      L3("Qoidaning shu qismi «mumkin emas» deyiladi: u saytda nima bo'lmasligini aytadi. Buni aytmasangiz, sun'iy intellekt o'sha narsalarni o'zicha qo'shib yuborishi mumkin.", 'Нельзя — это то, чего на сайте быть не должно. Если не сказать, ИИ может добавить это сам.', 'Not allowed means things that must not be on the site. If you don’t say so, the AI may add them itself.'),
      L3("Oshpazga «Yong'oq solmang», deb oldindan aytasiz-ku. Aytmasangiz, u bilmaydi va solib yuboradi. Qoidadagi «mumkin emas» ham sun'iy intellektga aytilgan xuddi shunday gap.", 'Повару говоришь: «без орехов». Не скажешь — он не узнает и положит.', 'You tell a cook “no nuts”. If you don’t, they won’t know and will add them.')
    ],
    say: L3("Qoidaning birinchi qismi — «mumkin emas». Qator bo'sh, shuning uchun sun'iy intellekt o'zicha qo'shdi.",
             'Первая часть правил — «нельзя». Строка пустая, поэтому ИИ добавил своё.',
             'The first part of the rules is “not allowed”. The line is empty, so the AI added its own stuff.'),
    what: L3("Raqs to'garagi sayti", 'Сайт кружка танцев', 'A dance club site'),
    why: L3("bolalar to'garakka yozilsin", 'чтобы дети записывались в кружок', 'get kids to sign up for the club'),
    who: L3('8–12 yoshli bolalar', 'дети 8–12 лет', 'kids aged 8–12'),
    inside: L3('jadval, narxlar, aloqa', 'расписание, цены, контакты', 'schedule, prices, contact'),
    look: L3('quvnoq, pushti va sariq', 'весёлый, розовый и жёлтый', 'playful, pink and yellow'),
    beh: L3('tugma ustiga kelganda kattalashsin', 'кнопка увеличивается при наведении', 'the button grows on hover'),
    r1: L3("reklama oynasi bo'lmasin", 'без рекламного окна', 'no pop-up window'),
    r2: L3("reklama oynasi va chegirma bo'lmasin", 'без рекламного окна и скидок', 'no pop-up window or discount'),
    r3: NOX,
    says: [
      L3("«Mumkin emas: obuna oynasi» — oyna yo'qoldi!", '«Нельзя: окно подписки» — окно пропало!', '“Not allowed: sign-up popup”: the popup is gone!'),
      L3("Chegirma va chatni ham yozdik — sayt toza bo'ldi.", 'Дописали скидку и чат — сайт стал чистым.', 'We added the discount and chat, and the site got clean.')
    ],
    done: L3("«Mumkin emas»ga keraksiz narsalarni bittalab nomlab yozamiz.", 'В «нельзя» пишем лишнее, называя каждое по имени.', 'In “not allowed” we name each unwanted thing one by one.'),
    asks: [L3("Qarang: sun'iy intellekt o'zi qo'shdi", 'Смотри: ИИ добавил сам', 'Watch: the AI added things itself'), L3("Qarang: oyna yo'q", 'Смотри: окна нет', 'Watch: no window'),
      L3("Qarang: chegirma yo'q", 'Смотри: скидки нет', 'Watch: no discount'), L3("Qarang: chat yo'q", 'Смотри: чата нет', 'Watch: no chat')],
    askDone: L3("«Mumkin emas» ortiqchani olib tashlaydi", '«Нельзя» убирает лишнее', '“Not allowed” removes the extras')
  },
  s3: {
    eyebrow: L3('Mumkin emas', 'Нельзя', 'Not allowed'),
    card: { h: BUY, t: L3("Suzish klubi: «Saytda reklama oynasi ham, chegirma ham bo'lmasin. Bizda chegirma yo'q.»", 'Клуб плавания: «На сайте не должно быть ни рекламного окна, ни скидок. У нас скидок нет».', 'Swimming club: “No pop-up window and no discount on the site. We don’t do discounts.”') },
    say: L3("Suzish klubi saytda nima bo'lmasligini aytibdi. Xabarni o'qing-da, «Qoidalar?»ga yozing.",
         'Клуб плавания сказал, чего не должно быть на сайте. Прочитай сообщение и напиши в «Правила?».',
         'The swimming club said what must not be on the site. Read the message and write it in “Rules?”.'),
    what: L3('Suzish klubi sayti', 'Сайт клуба плавания', 'A swimming club site'),
    why: L3('bolalar klubga yozilsin', 'чтобы дети записывались в клуб', 'get kids to sign up for the club'),
    who: L3('8–12 yoshli bolalar', 'дети 8–12 лет', 'kids aged 8–12'),
    inside: L3('narxlar, rasmlar, aloqa', 'цены, фото, контакты', 'prices, photos, contact'),
    look: L3("zamonaviy, ko'k va oq", 'современный, синий и белый', 'modern, blue and white'),
    beh: L3("tugma ustiga kelganda rangi o'zgarsin", 'кнопка меняет цвет при наведении', 'the button changes colour on hover'),
    ph: L3("nima bo'lmasin?", 'чего быть не должно?', 'what must not be there?'),
    msgs: {
      popup: L3("Reklama oynasi hali ham chiqyapti-ku. Mijoz esa uni umuman xohlamayapti.", 'Рекламное окно ещё на месте. Клиент: без рекламного окна.', 'The pop-up window is still there. The client says: no pop-up window.'),
      sale: L3("Chegirma yozuvi hali o'z joyida turibdi. Mijoz «Bizda chegirma yo'q», degan edi-ku.", 'Скидка ещё на месте. Клиент: без скидок.', 'The discount is still there. The client says: no discount.')
    },
    hints: [
      L3("Mijozning gapini yana bir o'qing-chi: u ikkita narsani xohlamayapti.", 'Клиент запретил две вещи.', 'The client banned two things.'),
      L3("Bu ikkisi reklama oynasi bilan chegirma ekan. Ikkalasini bitta qatorga yozing: ular bo'lmasin.", 'Без рекламного окна и скидок.', 'No pop-up window and no discount.'),
      L3("Namunada mijozning ikkala istagi bor. Shuni yozing-da, «Yuborish»ni bosing.", 'Напиши как в образце и нажми «Отправить».', 'Write it like the example and tap Send.')
    ],
    sample: L3("reklama oynasi va chegirma bo'lmasin", 'без рекламного окна и скидок', 'no pop-up window or discount'),
    ok: L3("Zo'r! Oyna ham, chegirma ham yo'q bo'ldi. Sayt endi aynan mijoz xohlaganidek chiqdi!", 'Огонь! Ни окна, ни скидки. Сайт такой, как хотел клиент!', 'Awesome! No window, no discount. The site is just what the client wanted!'),
    ask: L3("Nima bo'lmasligini yozing", 'Напиши, чего быть не должно', 'Write what must not be there')
  },
  s4: {
    eyebrow: L3('Qaysi biri aniqroq?', 'Что точнее?', 'Which is clearer?'),
    say: L3("Har safar ikkita qoida chiqadi. Qaysi biri sun'iy intellekt uchun aniqroq ekan? Ikkalasini ham o'qing-da, tanlang.", 'Теперь проверь себя. Какое из двух правил понятнее ИИ?', 'Now check yourself. Which of the two rules is clearer for the AI?'),
    card: L3('Savol', 'Вопрос', 'Question'),
    q: L3("Qaysi qoida aniqroq?", 'Какое правило точнее?', 'Which rule is clearer?'),
    ask: L3('Aniqroq javobni tanlang', 'Выбери более точный вариант', 'Pick the clearer one'),
    hint1: L3("Qaysi qoidada aniq bir narsaning nomi bor: oynami, chegirmami, chatmi yoki telefonmi?", 'Где названа конкретная вещь: окно, скидка, чат или телефон?', 'Which one names a real thing: a window, discount, chat or phone?'),
    hint2: L3("«Ortiqcha», «tushunarli», «yaxshi» degan so'zlar esa sun'iy intellektga hech narsani aniq aytmaydi.", '«Лишнее», «понятно», «хорошо» ничего точно не говорят.', '“Extra”, “obvious” and “good” say nothing precise.'),
    items: [
      { a: L3("ortiqcha narsa bo'lmasin", 'ничего лишнего', 'nothing extra'), b: L3("chegirma bo'lmasin", 'без скидок', 'no discount'), right: 'b',
        why: L3("Ikkinchi qoidada aniq narsaning nomi bor: chegirma. «Ortiqcha» nima ekanini esa sun'iy intellekt bilmaydi.", 'Во втором названа вещь — скидка. Что такое «лишнее», ИИ не знает.', 'The second names a real thing: a discount. The AI doesn’t know what “extra” means.') },
      { a: L3("reklama oynasi bo'lmasin", 'без рекламного окна', 'no pop-up window'), b: L3("yaxshi bo'lsin", 'пусть будет хорошо', 'make it good'), right: 'a',
        why: L3("Birinchi qoidada hammasi aniq: saytda reklama oynasi bo'lmaydi.", 'Первое точное: рекламного окна не будет.', 'The first is precise: no pop-up window.') },
      { a: L3('hammasi tushunarli', 'и так всё понятно', 'it’s all obvious'), b: L3("chat tugmasi bo'lmasin", 'без кнопки чата', 'no chat button'), right: 'b',
        why: L3("«Hammasi tushunarli» faqat sizning o'zingizga tushunarli, sun'iy intellekt esa aniq so'zni kutadi.", '«Всё понятно» понятно только тебе. ИИ нужно написать точно.', '“It’s all obvious” is only obvious to you. Tell the AI precisely.') }
    ],
    right: L3("Juda zo'r!", 'Точно!', 'Exactly!'),
    ok: L3("Aniq qoidani bo'sh so'zdan endi bir qarashda ajrata olasiz.", 'Всё верно! Ты отличаешь точное правило от размытого.', 'All correct! You can tell a precise rule from a vague one.')
  },
  s5: {
    eyebrow: L3('Majburiy', 'Обязательно', 'Must have'),
    help: [
      L3("Qoidalar qatoriga, keyin sayt bannerining ostidagi ingichka qatorga qarang-chi. U yerda nimalar paydo bo'lyapti?", 'Посмотри на строку правил и на строку под баннером сайта.', 'Look at the rules line and at the row under the site’s banner.'),
      L3("Bu qism «majburiy» deyiladi, ya'ni saytda albatta bo'lishi kerak degani. Raqam, manzil kabi aniq ma'lumotni esa o'zingiz yozasiz, chunki sun'iy intellekt ularni bilmaydi.", 'Обязательно — то, что на сайте должно быть всегда. Точные данные пишешь ты сам: ИИ их не знает.', 'Must have means things that have to be on the site. You write the exact details yourself: the AI doesn’t know them.'),
      L3("Do'stingizga sovg'a jo'natsangiz, manzilini aniq yozasiz-ku. «Qayerdadir» desangiz, sovg'a yetib bormaydi. «Majburiy» qismdagi raqam va manzil ham shunday aniq bo'lishi kerak.", 'Отправляешь другу подарок — пишешь точный адрес. Скажешь «где-нибудь» — подарок не дойдёт.', 'When you send a friend a gift, you write the exact address. Say “somewhere”, and the gift won’t arrive.')
    ],
    say: L3("Ikkinchi qism — «majburiy». Kafe saytida telefonni sun'iy intellekt to'qibdi — mehmonlar boshqa joyga qo'ng'iroq qiladi!",
             'Вторая часть — «обязательно». Телефон кафе ИИ выдумал — гости позвонят не туда!',
             'The second part is “required”. The AI made up the café’s phone, so guests will call the wrong place!'),
    what: L3('Milliy taomlar kafesi sayti', 'Сайт кафе национальной кухни', 'A national food cafe site'),
    why: L3("odamlar bizga qo'ng'iroq qilsin", 'чтобы люди нам звонили', 'get people to call us'),
    who: L3('mahalladagi oilalar', 'семьи нашего района', 'families in our neighbourhood'),
    inside: L3('menyu, narxlar, aloqa', 'меню, цены, контакты', 'menu, prices, contact'),
    look: L3("iliq, to'q sariq va oq", 'тёплый, оранжевый и белый', 'warm, orange and white'),
    beh: L3("tugma ustiga kelganda rangi o'zgarsin", 'кнопка меняет цвет при наведении', 'the button changes colour on hover'),
    r0: NOX,
    r1: L3("reklama oynasi, chegirma va chat bo'lmasin, majburiy: telefon +998 93 555 44 33", 'без рекламного окна, скидок и чата, обязательно: телефон +998 93 555 44 33', 'no pop-up window, discount or chat, must: phone +998 93 555 44 33'),
    r2: L3("reklama oynasi, chegirma va chat bo'lmasin, majburiy: telefon +998 93 555 44 33, manzil: Chilonzor 5", 'без рекламного окна, скидок и чата, обязательно: телефон +998 93 555 44 33, адрес: Чиланзар 5', 'no pop-up window, discount or chat, must: phone +998 93 555 44 33, address: Chilonzor 5'),
    r3: L3("reklama oynasi, chegirma va chat bo'lmasin, majburiy: telefon +998 93 555 44 33, manzil: Chilonzor 5, Telegram tugmasi", 'без рекламного окна, скидок и чата, обязательно: телефон +998 93 555 44 33, адрес: Чиланзар 5, кнопка Telegram', 'no pop-up window, discount or chat, must: phone +998 93 555 44 33, address: Chilonzor 5, a Telegram button'),
    says: [
      L3("«Majburiy: telefon» va haqiqiy raqam — endi to'g'ri!", '«Обязательно: телефон» и настоящий номер — теперь верно!', '“Required: phone” with the real number: now it’s right!'),
      L3("Manzilni ham qo'shdik — saytda alohida qatorda turibdi.", 'Добавили и адрес — он встал на сайте отдельной строкой.', 'We added the address too, and it shows up as its own line.')
    ],
    done: L3("«Majburiy»ga albatta bo'lishi kerak narsalarni yozamiz — raqam va manzil bilan.", 'В «обязательно» пишем то, что точно должно быть, — с номером и адресом.', 'In “required” we write what must be there, with the number and address.'),
    asks: [L3("Qarang: raqam to'qib chiqarilgan", 'Смотри: номер выдуман', 'Watch: the number is made up'), L3("Qarang: haqiqiy raqam", 'Смотри: настоящий номер', 'Watch: the real number'),
      L3('Qarang: manzil', 'Смотри: адрес', 'Watch: the address'), L3('Qarang: Telegram', 'Смотри: Telegram', 'Watch: Telegram')],
    askDone: L3("«Majburiy» kerakli narsani qo'shadi", '«Обязательно» добавляет нужное', '“Must have” adds what’s needed')
  },
  s6: {
    eyebrow: L3('Majburiy', 'Обязательно', 'Must have'),
    card: { h: BUY, t: L3("Robot kursi: «Telefonimiz +998 90 777 88 99, manzilimiz Yunusobod 12. Ular saytda albatta bo'lsin.»", 'Курс роботов: «Наш телефон +998 90 777 88 99, адрес — Юнусабад 12. Они обязательно должны быть на сайте».', 'Robot course: “Our phone is +998 90 777 88 99, our address is Yunusobod 12. They must be on the site.”') },
    say: L3("Robot kursi telefon va manzilini yuboribdi. Ikkalasini «majburiy» qilib yozing.",
         'Курс роботов прислал телефон и адрес. Запиши оба как «обязательно».',
         'The robot course sent its phone and address. Write both as “required”.'),
    what: L3('Robot kursi sayti', 'Сайт курса роботов', 'A robot course site'),
    why: L3("o'quvchilar kursga yozilsin", 'чтобы школьники записывались на курс', 'get students to sign up for the course'),
    who: L3("12–14 yoshli o'quvchilar", 'школьники 12–14 лет', 'students aged 12–14'),
    inside: L3('jadval, narxlar, aloqa', 'расписание, цены, контакты', 'schedule, prices, contact'),
    look: L3('zamonaviy, yashil va oq', 'современный, зелёный и белый', 'modern, green and white'),
    beh: L3("tugma ustiga kelganda rangi o'zgarsin", 'кнопка меняет цвет при наведении', 'the button changes colour on hover'),
    ph: L3("nima majburiy?", 'что обязательно?', 'what is a must?'),
    msgs: {
      phone: L3("Saytdagi telefon raqami mijozniki emas yoki umuman yo'q. Robot kursining raqamini xabardan aniq ko'chirib yozing.", 'Номера нет или он другой. Напиши номер клиента точно.', 'The number is missing or different. Write the client’s number exactly.'),
      addr: L3("Manzil hali yo'q yoki boshqacha chiqdi. Mijoz Yunusobod 12 deb yozgan edi.", 'Адреса нет или он другой. Клиент: Юнусабад 12.', 'The address is missing or different. The client says: Yunusobod 12.')
    },
    hints: [
      L3("Mijozning xabarida ikkita ma'lumot bor: telefon raqami va manzil.", 'Клиент назвал две вещи: телефон и адрес.', 'The client named two things: the phone and the address.'),
      L3("Oldin «majburiy» deb yozing, keyin telefon raqami bilan manzilni xabardan ko'chirib qo'ying.", 'После «обязательно» перепиши номер телефона и адрес.', 'After “must” copy the phone number and the address.'),
      L3("Namunaga qarang-da, xuddi shunday yozing. Keyin «Yuborish»ni bosing.", 'Напиши как в образце и нажми «Отправить».', 'Write it like the example and tap Send.')
    ],
    sample: L3('majburiy: telefon +998 90 777 88 99, manzil: Yunusobod 12', 'обязательно: телефон +998 90 777 88 99, адрес: Юнусабад 12', 'must: phone +998 90 777 88 99, address: Yunusobod 12'),
    ok: L3("Ajoyib! Banner ostida haqiqiy raqam bilan manzil turibdi. Endi o'quvchilar aynan robot kursiga qo'ng'iroq qilishadi!", 'Класс! Под баннером настоящий номер и адрес. Теперь ученики позвонят куда нужно!', 'Great! The real number and address are under the banner. Now students will call the right place!'),
    ask: L3('Majburiy narsalarni yozing', 'Напиши, что обязательно', 'Write the must-haves')
  },
  s7: {
    eyebrow: L3('Majburiy yoki mumkin emas?', 'Обязательно или нельзя?', 'Must or not allowed?'),
    say: L3("Mijozlar «majburiy», «mumkin emas» deb gapirmaydi, o'z so'zlari bilan aytadi. Kartochkada mijozning gapi turibdi. O'qing-da, tanlang: bu majburiymi yoki mumkin emasmi?", 'Клиенты говорят своими словами. Я говорю фразу клиента, а ты выбираешь: это обязательно или нельзя?', 'Clients speak in their own words. I say what a client said, and you choose: is it a must or not allowed?'),
    card: L3('Mijoz', 'Клиент', 'Client'),
    ask: L3('Majburiymi yoki mumkin emasmi?', 'Обязательно или нельзя?', 'Must or not allowed?'),
    hint1: L3("O'ylab ko'ring-chi: mijoz bu narsani saytda ko'rishni xohlayaptimi yoki yo'qmi?", 'Клиент хочет видеть это на сайте или нет?', 'Does the client want this on the site or not?'),
    hint2: L3("Mijoz «albatta», «kerak» desa, bu majburiy bo'ladi. «Kerak emas», «bo'lmasin» desa, mumkin emas bo'ladi.", '«Обязательно», «нужно» — это обязательно. «Не надо», «чтобы не было» — это нельзя.', '“Definitely”, “we need” means must. “Don’t need”, “no” means not allowed.'),
    items: [
      { t: L3("«Manzilimiz albatta ko'rinib tursin.»", '«Наш адрес обязательно должен быть виден».', '“Our address must be visible.”'), right: 'must',
        why: L3("Mijoz «albatta» deyapti, shuning uchun manzil saytda bo'lishi shart.", '«Обязательно» — значит обязательно.', '“Must” means must have.') },
      { t: L3("«Bizga chat kerak emas, javob berishga vaqtimiz yo'q.»", '«Чат нам не нужен, нам некогда отвечать».', '“We don’t need a chat, we have no time to answer.”'), right: 'no',
        why: L3("«Kerak emas» deganda mijoz saytda chatni ko'rishni xohlamayapti.", '«Не нужен» — значит нельзя.', '“Don’t need” means not allowed.') },
      { t: L3("«Telegramimizga tugma qo'yinglar.»", '«Поставьте кнопку на наш Telegram».', '“Put a button to our Telegram.”'), right: 'must',
        why: L3("Mijoz Telegram tugmasini o'zi so'rayapti-ku, u saytda turishi kerak.", 'Клиент просит кнопку: обязательно.', 'The client asks for the button: must have.') },
      { t: L3("«Hech qanday chegirma va aksiya yozmang.»", '«Не пишите никаких скидок и акций».', '“Don’t write any discounts or sales.”'), right: 'no',
        why: L3("Mijoz «yozmang» deyapti: chegirma ham, aksiya ham saytga chiqmasin.", '«Не пишите» — значит нельзя.', '“Don’t write” means not allowed.') },
      { t: L3("«Mijozlarni har xil oynalar bilan bezovta qilmang.»", '«Не беспокойте клиентов всякими окнами».', '“Don’t bother customers with pop-up windows.”'), right: 'no',
        why: L3("Mijoz odamlarni har xil oynalar bilan bezovta qilishni xohlamayapti, shuning uchun ular saytda chiqmasin.", 'Окон быть не должно: нельзя.', 'No windows: not allowed.') }
    ],
    right: L3("Topdingiz!", 'Точно!', 'Exactly!'),
    ok: L3("Endi mijoz qanday gapirmasin, uning gapidan qoidani topib olasiz!", 'Класс! Ты находишь правило в словах клиента.', 'Great! You find the rule in what the client says.')
  },
  s8: {
    eyebrow: L3('Chegaralar', 'Ограничения', 'Limits'),
    help: [
      L3("Qoidalar qatoriga qarang-chi, keyin saytdagi tugmalarni va bloklarni sanab chiqing.", 'Посмотри на строку правил, на кнопки сайта и на число блоков.', 'Look at the rules line, at the site’s buttons and at how many blocks there are.'),
      L3("Bunday qoida chegara deyiladi, ya'ni narsa nechtagacha bo'lishi mumkinligi degani. Masalan, faqat bitta tugma yoki ko'pi bilan uchta blok.", 'Ограничение — это сколько чего может быть: только одна кнопка или не больше трёх блоков.', 'A limit says how many of something there can be: only one button or no more than three blocks.'),
      L3("Futbolda har bir jamoadan maydonga faqat o'n bir o'yinchi chiqadi, o'n ikkinchisini qo'shib bo'lmaydi. Promptdagi chegara ham xuddi shunday ishlaydi.", 'На футбольном поле в одной команде только одиннадцать игроков. Это тоже ограничение.', 'On a football pitch a team has only eleven players. That’s a limit too.')
    ],
    say: L3("Uchinchi qism — chegara. Shaxmat to'garagida tugma juda ko'p — qaysi birini bosish kerak?",
             'Третья часть — ограничения. У шахматного кружка слишком много кнопок — какую нажимать?',
             'The third part is limits. The chess club has way too many buttons. Which one do you press?'),
    what: L3("Shaxmat to'garagi sayti", 'Сайт шахматного кружка', 'A chess club site'),
    why: L3("o'quvchilar to'garakka yozilsin", 'чтобы школьники записывались в кружок', 'get students to sign up for the club'),
    who: L3("10–14 yoshli o'quvchilar", 'школьники 10–14 лет', 'students aged 10–14'),
    inside: L3('rasmlar, jadval, narxlar, sharhlar, aloqa', 'фото, расписание, цены, отзывы, контакты', 'photos, schedule, prices, reviews, contact'),
    look: L3('minimalist, qora va oq', 'минимализм, чёрный и белый', 'minimal, black and white'),
    beh: L3("tugma ustiga kelganda rangi o'zgarsin", 'кнопка меняет цвет при наведении', 'the button changes colour on hover'),
    r0: NOX,
    r1: L3("reklama oynasi, chegirma va chat bo'lmasin, faqat bitta tugma bo'lsin", 'без рекламного окна, скидок и чата, только одна кнопка', 'no pop-up window, discount or chat, only one button'),
    r2: L3("reklama oynasi, chegirma va chat bo'lmasin, faqat bitta tugma bo'lsin, ko'pi bilan 3 ta blok", 'без рекламного окна, скидок и чата, только одна кнопка, не больше 3 блоков', 'no pop-up window, discount or chat, only one button, at most 3 blocks'),
    says: [
      L3("«Bitta tugma» — endi faqat bittasi qoldi.", '«Одна кнопка» — теперь осталась только одна.', '“One button”: now there’s just one left.'),
      L3("«Uchtadan ko'p blok emas» — sayt qisqa va tushunarli.", '«Не больше трёх блоков» — сайт короткий и понятный.', '“No more than three blocks”: the site is short and clear.'),
      L3("Mijozlar qoidani oddiy gapirib yozadi. Ingliz tili kursi xabarida uchta qoida yashiringan — mana ular!", 'Клиенты пишут правила обычными словами. В сообщении курса английского спрятаны три правила — вот они!', 'Clients write rules in plain words. The English course’s message hides three rules: here they are!')
    ],
    done: L3("Xabardan nima majburiy, nima mumkin emas va qanday chegara borligini ajratamiz.", 'Из сообщения вытаскиваем, что обязательно, что нельзя и какие ограничения.', 'From the message we pull out what’s required, what’s not allowed, and what the limits are.'),
    asks: [L3("Qarang: tugma va blok ko'p", 'Смотри: кнопок и блоков много', 'Watch: lots of buttons and blocks'), L3('Qarang: bitta tugma', 'Смотри: одна кнопка', 'Watch: one button'),
      L3('Qarang: uchta blok', 'Смотри: три блока', 'Watch: three blocks')],
    askDone: L3("Xabardan qoidaning uchala qismi olindi", 'Из сообщения взяли все три части правил', 'All three parts of the rules came from the message')
  },
  s10: {
    eyebrow: L3('Mijoz buyurtmasi', 'Заказ клиента', 'The client’s order'),
    card: { h: L3('Mijoz xabari', 'Сообщение клиента', 'Client’s message'), t: L3("«Salom! Sayt kerak. Telefonimiz +998 99 111 22 33, manzil Sergeli 7. Chegirma yozmang, bizda yo'q. Har xil oynalar ham chiqmasin.»", '«Здравствуйте! Нужен сайт. Наш телефон +998 99 111 22 33, адрес Сергели 7. Скидок не пишите, у нас их нет. И чтобы никаких окон не выскакивало».', '“Hello! We need a site. Our phone is +998 99 111 22 33, address Sergeli 7. Don’t write discounts, we don’t have any. And no pop-up windows, please.”') },
    help: [
      L3("Mijozning xabarini o'qing, keyin qoidalar qatoriga qarang. Xabardagi har bir istak bittalab qatorga ko'chib o'tyapti.", 'Посмотри на сообщение клиента и строку правил: каждое желание из сообщения переходит в строку.', 'Look at the client’s message and the rules line: every wish in the message goes into the line.'),
      L3("Mijoz o'z so'zlari bilan yozgan bunday xabar mijoz buyurtmasi deyiladi. Biz undan majburiy va mumkin emas narsalarni ajratib olamiz.", 'Заказ клиента — это его сообщение своими словами. В нём ищем, что обязательно и что нельзя.', 'The client’s order is their message in their own words. In it we find the must-haves and the not-alloweds.'),
      L3("Bozorga ro'yxat bilan borganmisiz? Unda nima olish kerakligi, nima kerak emasligi yozilgan bo'ladi. Qoidalar qatori ham mijoz buyurtmasidan tuzilgan xuddi shunday ro'yxat.", 'В магазин идёшь со списком: что купить и что не надо. Правила — такой же список.', 'You go shopping with a list: what to buy and what not to. Rules are a list like that.')
    ],
    say: L3("To'rtinchi qism mijoz buyurtmasi haqida. Mijozlar qoidalarni qator qilib yozib bermaydi, oddiy gapirib qo'ya qoladi. Mana, ingliz tili kursi bizga xabar yubordi. Keling, undan qoidalarni birga topamiz.",
      'Четвёртая часть — заказ клиента. Клиенты не пишут правила строчкой, они просто говорят. Смотри, курс английского прислал сообщение. Найдём в нём правила.',
      'The fourth part: the client’s order. Clients don’t write rules as a line, they just talk. Look, an English course sent a message. Let’s find the rules in it.'),
    what: L3('Ingliz tili kursi sayti', 'Сайт курса английского', 'An English course site'),
    why: L3("o'quvchilar kursga yozilsin", 'чтобы школьники записывались на курс', 'get students to sign up for the course'),
    who: L3("12–16 yoshli o'quvchilar", 'школьники 12–16 лет', 'students aged 12–16'),
    inside: L3('jadval, narxlar, aloqa', 'расписание, цены, контакты', 'schedule, prices, contact'),
    look: L3("zamonaviy, ko'k va oq", 'современный, синий и белый', 'modern, blue and white'),
    beh: L3("tugma ustiga kelganda rangi o'zgarsin", 'кнопка меняет цвет при наведении', 'the button changes colour on hover'),
    r1: L3('majburiy: telefon +998 99 111 22 33', 'обязательно: телефон +998 99 111 22 33', 'must: phone +998 99 111 22 33'),
    r2: L3('majburiy: telefon +998 99 111 22 33, manzil: Sergeli 7', 'обязательно: телефон +998 99 111 22 33, адрес: Сергели 7', 'must: phone +998 99 111 22 33, address: Sergeli 7'),
    r3: L3('majburiy: telefon +998 99 111 22 33, manzil: Sergeli 7, mumkin emas: chegirma, reklama oynasi', 'обязательно: телефон +998 99 111 22 33, адрес: Сергели 7, нельзя: скидки, рекламное окно', 'must: phone +998 99 111 22 33, address: Sergeli 7, not allowed: discount, pop-up window'),
    says: [
      L3("Xabarda telefon raqami bor ekan, u majburiy. Uni qatorga ko'chirdik, sayt ham to'g'ri raqamni oldi.", 'В сообщении есть телефон. Это обязательно. Переносим в строку — и сайт получает правильный номер.', 'The message has a phone number. That’s a must. We copy it into the line, and the site gets the right number.'),
      L3("Xabarda manzil ham bor. Uni ham majburiy qilib yozdik, mana, u ham saytga chiqdi.", 'Есть и адрес. Его тоже пишем как обязательный.', 'There’s an address too. We write it as a must as well.'),
      L3("«Chegirma yozmang» bilan «oynalar chiqmasin» esa mumkin emas qismiga tushadi. Qarang, chegirma ham, oyna ham ketdi. Xabardagi hamma istak bajarildi!", '«Скидок не пишите» и «чтобы окон не было» — это нельзя. Смотри, скидка и окно ушли. Все пожелания из сообщения выполнены!', '“Don’t write discounts” and “no pop-up windows” are not allowed. Look, the discount and the window are gone. Every wish in the message is done!')
    ],
    done: L3("Demak, mijozning xabarini diqqat bilan o'qiymiz-da, undan qoidalarni ajratamiz: nima majburiy, nima mumkin emas. Birorta istakni ham tashlab ketmaymiz.", 'Значит, читаем сообщение клиента и находим в нём правила: что обязательно и что нельзя. Ничего не теряем.', 'So we read the client’s message and find the rules in it: what’s a must and what’s not allowed. We don’t skip any.'),
    asks: [L3('Qarang: mijoz xabari', 'Смотри: сообщение клиента', 'Watch: the client’s message'), L3('Qarang: telefon', 'Смотри: телефон', 'Watch: the phone'),
      L3('Qarang: manzil', 'Смотри: адрес', 'Watch: the address'), L3("Qarang: chegirma va oyna yo'q", 'Смотри: ни скидки, ни окна', 'Watch: no discount, no window')],
    askDone: L3('Xabardagi istaklar qoidaga aylandi', 'Пожелания из сообщения стали правилами', 'The wishes in the message became rules')
  },
  det: {
    eyebrow: L3('Detektiv', 'Детектив', 'Detective'),
    say: L3("Detektiv o'yini! Saytda nima bor-u, nima yo'q? Qaysi qoidalar uni bergan?",
         'Игра в детектива! Что есть на сайте, а чего нет? Какие правила его дали?',
         'Detective game! What’s on the site, and what isn’t? Which rules made it?'),
    ask: L3('Saytga qarab toping', 'Найди по сайту', 'Work it out from the site'),
    qWhich: L3("Qaysi «Qoidalar?» shu saytni berdi?", 'Какие «правила» дали этот сайт?', 'Which “What rules?” gave this site?'),
    hint1: L3("Saytni bir boshdan ko'zdan kechiring: oyna, chegirma, chat, raqam, qaysi biri bor, qaysi biri yo'q?", 'Что на сайте есть и чего нет: окно, скидка, чат, номер?', 'What’s on the site and what isn’t: a window, discount, chat, number?'),
    hint2: L3("Saytda bor narsa yo majburiy qilib yozilgan, yo umuman aytilmagan. Yo'q narsa esa «mumkin emas» qismida turibdi.", 'Что есть — обязательно или не запрещено. Чего нет — записано как «нельзя».', 'What’s there was a must or wasn’t banned. What’s missing was written as not allowed.'),
    items: [
      { rules: L3("chegirma va chat bo'lmasin", 'без скидок и чата', 'no discount or chat'),
        a: L3("reklama oynasi bo'lmasin", 'без рекламного окна', 'no pop-up window'), b: L3("chegirma va chat bo'lmasin", 'без скидок и чата', 'no discount or chat'), c: L3('hammasi tushunarli', 'и так всё понятно', 'it’s all obvious'),
        right: 'b', why: L3("Saytda oyna bor, lekin chegirma bilan chat yo'q. Bunday sayt B qoidasidan chiqadi.", 'Окно есть, а скидки и чата нет. Это B.', 'The window is there, but no discount or chat. That’s B.') },
      { rules: L3("reklama oynasi, chegirma va chat bo'lmasin, majburiy: telefon +998 90 444 55 66, Telegram tugmasi", 'без рекламного окна, скидок и чата, обязательно: телефон +998 90 444 55 66, кнопка Telegram', 'no pop-up window, discount or chat, must: phone +998 90 444 55 66, a Telegram button'),
        a: L3("majburiy: telefon raqami", 'обязательно: номер телефона', 'must: phone number'), b: L3("majburiy: manzil Chilonzor 5", 'обязательно: адрес Чиланзар 5', 'must: address Chilonzor 5'),
        c: L3("reklama oynasi, chegirma va chat bo'lmasin, majburiy: telefon +998 90 444 55 66, Telegram tugmasi", 'без рекламного окна, скидок и чата, обязательно: телефон +998 90 444 55 66, кнопка Telegram', 'no pop-up window, discount or chat, must: phone +998 90 444 55 66, a Telegram button'),
        right: 'c', why: L3("Ortiqcha narsa yo'q, haqiqiy raqam bilan Telegram tugmasi esa joyida. Bularning hammasi faqat C qoidasida yozilgan.", 'Лишнего нет, есть настоящий номер и кнопка Telegram. Это C.', 'No extras, and there’s a real number and a Telegram button. That’s C.') },
      { rules: L3("reklama oynasi, chegirma va chat bo'lmasin, faqat bitta tugma, ko'pi bilan 2 ta blok", 'без рекламного окна, скидок и чата, только одна кнопка, не больше 2 блоков', 'no pop-up window, discount or chat, only one button, at most 2 blocks'),
        a: L3("reklama oynasi, chegirma va chat bo'lmasin, faqat bitta tugma, ko'pi bilan 2 ta blok", 'без рекламного окна, скидок и чата, только одна кнопка, не больше 2 блоков', 'no pop-up window, discount or chat, only one button, at most 2 blocks'),
        b: L3("reklama oynasi bo'lmasin", 'без рекламного окна', 'no pop-up window'), c: L3("ortiqcha narsa bo'lmasin", 'ничего лишнего', 'nothing extra'),
        right: 'a', why: L3("Sayt qisqa ekan: ikkita blok, bitta tugma, ortiqcha hech narsa yo'q. Buni A qoidasi so'ragan.", 'Сайт короткий: два блока и одна кнопка, ничего лишнего. Это A.', 'The site is short: two blocks and one button, no extras. That’s A.') }
    ],
    right: L3("To'ppa-to'g'ri!", 'Точно!', 'Exactly!'),
    ok: L3("Endi saytning o'ziga qarab, promptga qanday qoidalar yozilganini topa olasiz!", 'Класс! По сайту ты находишь, какие правила были написаны.', 'Great! You can tell from a site which rules were written.')
  },
  s13: {
    eyebrow: L3("To'liq qoidalar", 'Все правила', 'All the rules'),
    card: { h: BUY, t: L3("Gitara kursi: «Telefon +998 91 600 70 80 va Telegram tugmasi albatta bo'lsin. Chat va chegirma bo'lmasin. Ko'pi bilan 3 ta blok.»", 'Курс гитары: «Телефон +998 91 600 70 80 и кнопка Telegram — обязательно. Без чата и скидок. Не больше 3 блоков».', 'Guitar course: “The phone +998 91 600 70 80 and a Telegram button are a must. No chat and no discount. At most 3 blocks.”') },
    say: L3("Gitara kursidan xabar keldi. Shoshilmay o'qing-da, qoidaning uchala qismini yozing.",
         'Пришло сообщение от курса гитары. Прочитай не спеша и напиши все три части правил.',
         'A message came from the guitar course. Read it slowly and write all three parts of the rules.'),
    what: L3('Gitara kursi sayti', 'Сайт курса гитары', 'A guitar course site'),
    why: L3("o'quvchilar kursga yozilsin", 'чтобы школьники записывались на курс', 'get students to sign up for the course'),
    who: L3("11–15 yoshli o'quvchilar", 'школьники 11–15 лет', 'students aged 11–15'),
    inside: L3('jadval, narxlar, ustozlar, sharhlar, aloqa', 'расписание, цены, наставники, отзывы, контакты', 'schedule, prices, coaches, reviews, contact'),
    look: L3("zamonaviy, to'q sariq va oq", 'современный, оранжевый и белый', 'modern, orange and white'),
    beh: L3("tugma ustiga kelganda rangi o'zgarsin", 'кнопка меняет цвет при наведении', 'the button changes colour on hover'),
    ph: L3('majburiy, mumkin emas, chegara', 'обязательно, нельзя, ограничение', 'must, not allowed, limit'),
    msgs: {
      phone: L3("Saytda kursning telefon raqami yo'q yoki boshqasi chiqdi. Xabardagi raqamni yozing.", 'Номера нет или он другой. Напиши номер курса точно.', 'The number is missing or different. Write the course’s number exactly.'),
      tg: L3("Telegram tugmasi ko'rinmayapti. Kurs esa uni «albatta bo'lsin», degan.", 'Нет кнопки Telegram. Курс: кнопка Telegram обязательно.', 'There’s no Telegram button. The course says: a Telegram button is a must.'),
      no: L3("Chat yoki chegirma hali saytda qolibdi. Kurs ikkalasini ham xohlamayapti.", 'Чат или скидка ещё на месте. Курс: их быть не должно.', 'The chat or the discount is still there. The course says: no chat, no discount.'),
      max: L3("Bloklar hali ko'p. Kursga ko'pi bilan uchta blok kerak.", 'Блоков ещё много. Курс: не больше 3 блоков.', 'Still too many blocks. The course says: at most 3 blocks.')
    },
    hints: [
      L3("Xabarda qoidaning uchala turi ham bor: majburiy, mumkin emas va chegara.", 'В сообщении три вида правил: обязательно, нельзя и ограничение.', 'The message has three kinds of rules: must, not allowed and a limit.'),
      L3("Ularni bittadan topib, vergul bilan ketma-ket yozing: oldin majburiy, keyin mumkin emas, oxirida chegara.", 'Напиши их через запятую.', 'Write them one after another with commas.'),
      L3("Namunadagi qatorni bir boshdan yozib chiqing-da, «Yuborish»ni bosing.", 'Напиши как в образце и нажми «Отправить».', 'Write it like the example and tap Send.')
    ],
    sample: L3("majburiy: telefon +998 91 600 70 80, Telegram tugmasi, chat va chegirma bo'lmasin, ko'pi bilan 3 ta blok", 'обязательно: телефон +998 91 600 70 80, кнопка Telegram, без чата и скидок, не больше 3 блоков', 'must: phone +998 91 600 70 80, a Telegram button, no chat or discount, at most 3 blocks'),
    ok: L3("Qoyil! Hamma qoida bajarildi: raqam ham, Telegram ham joyida, ortiqcha narsa yo'q, bloklar esa uchta.", 'Молодец! Все правила выполнены: номер, Telegram, ничего лишнего, три блока!', 'Well done! Every rule is followed: the number, Telegram, no extras, three blocks!'),
    ask: L3("To'liq qoidalarni yozing", 'Напиши все правила', 'Write all the rules')
  },
  s14: {
    eyebrow: L3("O'z saytingiz", 'Твой сайт', 'Your site'),
    say: L3("Endi o'z saytingiz! Yettita qatorni yozing, «Qoidalar?»ga nima majburiy va nima mumkin emasligini qo'shing.",
         'Теперь твой сайт! Напиши семь строк, а в «Правила?» — что обязательно и что нельзя.',
         'Now it’s your site! Write all seven lines, and in “Rules?” add what’s required and what’s not allowed.'),
    phWhat: L3('nima yaratasiz?', 'что создаёшь?', 'what are you making?'),
    phWhy: L3('sayt nima qilishi kerak?', 'что должен сделать сайт?', 'what should the site do?'),
    phWho: L3('sayt kim uchun?', 'для кого сайт?', 'who is the site for?'),
    phIn: L3('saytda qanday bloklar?', 'какие блоки на сайте?', 'which blocks?'),
    phLook: L3("sayt qanday ko'rinsin?", 'каким будет сайт?', 'how should it look?'),
    phBeh: L3("nima bo'ladi?", 'что происходит?', 'what happens?'),
    phRules: L3('majburiy? mumkin emas?', 'обязательно? нельзя?', 'must? not allowed?'),
    msgs: {
      noWhat: L3("«Nima?» qatoridan boshlang: qanday sayt yaratmoqchisiz?", 'Напиши строку «Что?»: какой сайт создаёшь?', 'Write the “What?” line: what site are you making?'),
      kind: L3("Bu hali mavzu, xolos. Aniqroq yozing: klub saytimi, servernikimi, do'konnikimi yoki bayramnikimi?", 'Это только тема. Напиши конкретную вещь: сайт клуба, сервера, магазина или праздника.', 'That’s just a topic. Write a specific thing: a club, server, shop or party site.'),
      noWhy: L3("«Nega?» qatori bo'sh turibdi. Sayt nima qilishi kerak?", 'Теперь напиши строку «Зачем?»: что должен сделать сайт?', 'Now write the “Why?” line: what should the site do?'),
      goal: L3("Maqsad hali aniq emas. Odamlar nima qilsin: yozilsinmi, buyurtma qilsinmi yoki kelsinmi?", 'Напиши цель: чтобы записывались, заказывали или приходили?', 'Write the goal: should people sign up, order or come?'),
      noWho: L3("Endi «Kim uchun?» qatoriga o'ting: saytni kimlar ko'radi?", 'Теперь напиши строку «Для кого?»: кто будет смотреть сайт?', 'Now write the “Who for?” line: who will look at the site?'),
      who: L3("Sayt kimlar uchunligini sun'iy intellekt tushunmadi. Ularning yoshini yoki kimligini yozing.", 'ИИ не понял, для кого. Напиши возраст или кто они.', 'The AI couldn’t tell who. Write their age or who they are.'),
      noIn: L3("«Ichida nima?» qatorini to'ldiring: saytda qanaqa bloklar bo'ladi?", 'Теперь напиши строку «Что внутри?»: какие блоки на сайте?', 'Now write the “What’s inside?” line: which blocks?'),
      inNone: L3("«Ichida nima?» qatoridan sun'iy intellekt bitta ham blok topa olmadi. Masalan: rasmlar, narxlar, aloqa.", 'В «Что внутри?» не найдено блоков. Например: фото, цены, контакты.', 'No blocks found in “What’s inside?”. For example: photos, prices, contact.'),
      noLook: L3("«Ko'rinishi?» qatori qoldi: sayt qanaqa ko'rinishda bo'lsin?", 'Теперь напиши строку «Как выглядит?»: каким будет сайт?', 'Now write the “How it looks?” line: how should it look?'),
      look: L3("«Ko'rinishi?» qatoriga uslub bilan ranglarni yozing. Masalan: zamonaviy, ko'k va oq.", 'В «Как выглядит?» напиши стиль и цвета. Например: современный, синий и белый.', 'In “How it looks?” write a style and colours. For example: modern, blue and white.'),
      noBeh: L3("«Qanday ishlaydi?» qatorini ham yozing: qachon, nima va nima bo'ladi?", 'Теперь напиши строку «Как ведёт себя?»: когда, что и что происходит?', 'Now write the “How it behaves?” line: when, what and what happens?'),
      beh: L3("«Qanday ishlaydi?» qatoriga aniq holat yozing. Masalan: tugma ustiga kelganda kattalashsin.", 'В «Как ведёт себя?» напиши точный случай. Например: кнопка увеличивается при наведении.', 'In “How it behaves?” write an exact case. For example: the button grows on hover.'),
      noRules: L3("Nihoyat, «Qoidalar?» qatoriga yetib keldik: nima majburiy-u, nima mumkin emas?", 'Теперь напиши строку «Какие правила?»: что обязательно и что нельзя?', 'Now write the “What rules?” line: what is a must and what is not allowed?')
    },
    hints: [
      L3("Promptda yettita savol bor: nima, nega, kim uchun, ichida nima, ko'rinishi, qanday ishlaydi va qoidalar. Har biriga bittadan qator.", 'Семь вопросов: что, зачем, для кого, что внутри, как выглядит, как ведёт себя, какие правила.', 'Seven questions: what, why, who for, what’s inside, how it looks, how it behaves, what rules.'),
      L3("«Qoidalar?» qatoriga hech bo'lmasa bitta majburiy va bitta mumkin emas narsa yozing.", 'В «Какие правила?» напиши одну обязательную вещь и одну запретную.', 'In “What rules?” write one must-have and one not-allowed.'),
      L3("Namunada futbol klubining yetti qatori bor. O'z saytingiz uchun xuddi shunday yozing-da, yuboring.", 'Напиши как в образце и нажми «Отправить».', 'Write it like the example and tap Send.')
    ],
    sample: L3("Futbol klubimiz sayti · bolalar klubga yozilsin · 11–13 yoshli bolalar · rasmlar, jadval, aloqa · zamonaviy, yashil va oq · tugma ustiga kelganda kattalashsin · majburiy: telefon +998 90 123 00 11, chegirma va chat bo'lmasin",
      'Сайт нашего футбольного клуба · чтобы ребята записывались · дети 11–13 лет · фото, расписание, контакты · современный, зелёный и белый · кнопка увеличивается при наведении · обязательно: телефон +998 90 123 00 11, без скидок и чата',
      'Our football club site · get kids to sign up · kids aged 11–13 · photos, schedule, contact · modern, green and white · the button grows on hover · must: phone +998 90 123 00 11, no discount or chat'),
    ok: L3("Mana bu zo'r prompt bo'ldi! Yettala qator ham joyida. Uyda uni haqiqiy sun'iy intellektga yuborib ko'rasiz.", 'Ого, классно! Это твой промпт из семи строк. Дома отправишь его настоящему ИИ.', 'Wow, great! That’s your seven-line prompt. At home you’ll send it to a real AI.'),
    ask: L3("O'z saytingiz uchun yettita qatorni yozing", 'Напиши семь строк для своего сайта', 'Write seven lines for your own site')
  },
  fin: {
    eyebrow: L3('Xulosa', 'Вывод', 'Summary'),
    say: [
      { text: L3("U aqlli, lekin mijozning istagini bilmaydi. Qoida bo'lmasa, o'zidan qo'shadi — gul do'konida shunday bo'ldi.",
             'Он умный, но желаний клиента не знает. Без правил добавляет своё — так и было с цветочным магазином.',
             'It’s smart, but it doesn’t know what the client wants. Without rules it adds its own, just like the flower shop.'), k: 'riddle' },
      { text: L3("Mana yetti qatorli promptingiz va saytingiz — formula to'liq!", 'Вот твой промпт из семи строк и сайт — формула целиком!', 'Here’s your seven-line prompt and your site: the whole formula!'), k: 'own' },
      { text: L3("«Qoidalar?» — majburiy, mumkin emas va chegara.", '«Правила?» — обязательно, нельзя и ограничения.', '“Rules?”: required, not allowed and limits.'), k: 'rules' },
      { text: L3("Uyga: promptni haqiqiy sun'iy intellektga yuboring. Keyingi dars — natijani qanday yaxshilash?",
             'Дома отправь промпт настоящему ИИ. На следующем уроке — как улучшить результат?',
             'At home, send the prompt to a real AI. Next lesson: how to improve the result?') }
    ],
    roles: { what: L3("aniq narsa: do'kon, klub, kurs", 'конкретная вещь: магазин, клуб, курс', 'a specific thing: shop, club, course'), why: L3('maqsad: sayt nima qilsin', 'цель: что сделает сайт', 'the goal: what the site should do'),
      who: L3("auditoriya: yoshi, kimligi, nimani yaxshi ko'radi", 'аудитория: возраст, кто они, что любят', 'the audience: age, who they are, what they love'),
      in: L3("bloklar: qaysi, qanday tartibda", 'блоки: какие, в каком порядке', 'blocks: which, in what order'),
      look: L3('uslub, ranglar, burchaklar, shrift', 'стиль, цвета, углы, шрифт', 'style, colours, corners, font'),
      beh: L3("qachon, nima, nima bo'ladi", 'когда, что, что происходит', 'when, what, what happens'),
      rules: L3('majburiy, mumkin emas, chegaralar', 'обязательно, нельзя, ограничения', 'must have, not allowed, limits') },
    hw: L3("Promptingizni haqiqiy sun'iy intellektga yuboring va saytingizni yarating.", 'Отправь свой промпт настоящему ИИ и сделай свой сайт.', 'Send your prompt to a real AI and make your site.'),
    ask: L3('Promptingiz va saytingizga qarang', 'Посмотри на свой промпт и сайт', 'Look at your prompt and your site')
  },
  qz: {
    eyebrow: L3("Tezkor tekshiruv", 'Быстрая проверка', 'Quick check'),
    say: L3("Tezkor tekshiruv! Qaysi qoida aniqroq? Mijozning gapi «majburiy»mi, «mumkin emas»mi yoki chegarami?",
             'Быстрая проверка! Какое правило точнее? Слова клиента — это «обязательно», «нельзя» или ограничение?',
             'Quick check! Which rule is more exact? Are the client’s words “required”, “not allowed” or a limit?'),
    ask3: L3("Majburiy, mumkin emas yoki chegara?", 'Обязательно, нельзя или ограничение?', 'Must have, not allowed or a limit?'),
    hint31: L3("O'ylab ko'ring-chi: mijoz buni so'rayaptimi, taqiqlayaptimi yoki biror narsani sanab cheklayaptimi?", 'Подумайте: клиент это просит, запрещает или ограничивает числом?', 'Think: is the client asking for it, forbidding it, or limiting it with a number?'),
    hint32: L3("«Albatta», «kerak» — majburiy. «Bo'lmasin» — mumkin emas. «Ko'pi bilan», «faqat bitta» — chegara.", '«Обязательно», «нужно» — обязательно. «Не надо» — нельзя. «Не больше», «только одна» — ограничение.', '“Must”, “need” — must have. “No” — not allowed. “At most”, “only one” — a limit.'),
    lim: { t: L3("«Saytda ko'pi bilan uchta blok bo'lsin.»", '«На сайте не больше трёх блоков.»', '«No more than three blocks on the site.»'), right: 'lim',
      why: L3("Bu yerda son cheklangan — demak, bu chegara.", 'Здесь ограничено число — значит, это ограничение.', 'A number is capped here, so it’s a limit.') }
  }
};

/*@L2_HELPERS@*/

// Ключи реплик урока — для прогрева озвучки (heroLines).
Object.assign(SPOKEN, { help: 1, says: 1, magic: 1, msgs: 1, hint1: 1, hint2: 1, why: 1, items: 1, right: 1 });
Object.assign(NOT_SPOKEN_IN, { items: { a: 1, b: 1, c: 1, rules: 1, right: 1, opts: 1, type: 1 } });

/*@FILE:gen/b16-chrome.jsx@*/

/*@FILE:gen/p17-skin.jsx@*/

/*@FILE:gen/kollazh-paper-data.jsx@*/

/*@FILE:gen/kollazh-paper.jsx@*/

/*@FILE:gen/kollazh-kit.jsx@*/

/*@FILE:gen/kollazh-trans.jsx@*/

/*@FILE:../ai1/ai1-engine.jsx@*/

/*@FILE:../ai1/ai1-kit.jsx@*/

/*@FILE:../ai1/ai-common.jsx@*/

/*@FILE:ai6-screens.jsx@*/

const LESSON_CSS = CANON_SCREEN_CSS + `
/*@L2_CSS@*/
/*@FILE:gen/kollazh.css@*/
/*@FILE:gen/b16.css@*/
/*@FILE:gen/p17.css@*/
/*@FILE:gen/r28.css@*/
/*@FILE:../css17/c17.css@*/
/*@FILE:../ai1/ai1.css@*/
/*@FILE:../ai4/ai4.css@*/
/*@FILE:../ai5/ai5.css@*/
/*@FILE:ai6.css@*/
`;
