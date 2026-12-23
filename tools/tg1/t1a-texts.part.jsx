// Тексты урока 1, часть 1 «Что такое бот и какие боты бывают» (15.12.2026). Решение — docs/resheniya-tg/urok-01/reshenie.md.
// Узбекский первым (живая речь, «Siz», апостроф ASCII); русский — на «ты»; английский — «you».

// Бот-викторина Коди. Правила: START → вопрос с кнопками; любая кнопка ответа — свой ответ.
const QUIZ = {
  name: L3('Kodi Quiz', 'Kodi Quiz', 'Kodi Quiz'), ini: 'KQ', col: '#FA4F28', uname: '@KodiQuizBot',
  about: L3("Bilimingizni sinab ko'ring: har kuni yangi savollar!", 'Проверь свои знания: каждый день новые вопросы!', 'Test what you know: new questions every day!'),
  rules: [
    { k: 'start', on: '/start', btnLabel: 'START', say: L3("Salom! 1-savol: quyosh sistemasidagi eng katta sayyora qaysi?", 'Привет! Вопрос 1: какая планета самая большая в Солнечной системе?', 'Hi! Question 1: which is the biggest planet in the Solar System?'),
      short: L3('1-savolni yuboradi', 'присылает вопрос 1', 'sends question 1'),
      btns: [{ k: 'mars', label: L3('Mars', 'Марс', 'Mars') }, { k: 'jup', label: L3('Yupiter', 'Юпитер', 'Jupiter') }, { k: 'yer', label: L3('Yer', 'Земля', 'Earth') }] },
    { k: 'jup', on: L3('Yupiter', 'Юпитер', 'Jupiter'), say: L3("To'g'ri! Sizga 1 ball. Ertaga yangi savol bo'ladi.", 'Верно! Тебе 1 балл. Завтра будет новый вопрос.', 'Correct! You get 1 point. There’ll be a new question tomorrow.'),
      short: L3("«To'g'ri!» deydi, ball beradi", 'говорит «Верно!», даёт балл', 'says “Correct!”, gives a point') },
    { k: 'other', on: [L3('Mars', 'Марс', 'Mars'), L3('Yer', 'Земля', 'Earth')], btnLabel: L3('Mars, Yer', 'Марс, Земля', 'Mars, Earth'), say: L3("Afsus! To'g'ri javob — Yupiter. Ertaga yana urinib ko'ring.", 'Увы! Правильный ответ — Юпитер. Завтра попробуй ещё.', 'Too bad! The right answer is Jupiter. Try again tomorrow.'),
      short: L3("to'g'ri javobni aytadi", 'называет правильный ответ', 'tells the right answer') }
  ],
  none: L3("Javob tugmalaridan birini bosing.", 'Нажми одну из кнопок ответа.', 'Tap one of the answer buttons.')
};

// Чаты «бот или человек» (s5) и три человека, которые пишут боту (s3).
const WHO = {
  obhavo: { name: L3('Ob-havo', 'Погода', 'Weather'), ini: 'OH', col: '#2AABEE', sub: L3('bot', 'бот', 'bot') },
  madina: { name: L3('Madina', 'Мадина', 'Madina'), ini: 'M', col: '#E17076', sub: L3('onlayn', 'в сети', 'online') },
  kurs: { name: L3('Valyuta kursi', 'Курс валют', 'Exchange rates'), ini: 'VK', col: '#7BC862', sub: L3('bot', 'бот', 'bot') },
  sardor: { name: L3('Sardor', 'Сардор', 'Sardor'), ini: 'S', col: '#6EC9CB', sub: L3("yaqinda onlayn edi", 'был(а) недавно', 'last seen recently') },
  lola: { name: L3('Lola', 'Лола', 'Lola'), ini: 'L', col: '#FAA774', sub: L3('onlayn', 'в сети', 'online') }
};

const UI = {
  done: L3('Tayyor', 'Готово', 'Done'),
  finish: L3('Darsni tugatish', 'Завершить урок', 'Finish the lesson'),
  nextLesson: L3('Keyingi dars', 'Следующий урок', 'Next lesson'),
  next: L3("Bot qanday tushunadi: buyruqlar va tugmalar", 'Как бот понимает: команды и кнопки', 'How a bot understands: commands and buttons'),
  botSub: L3('bot', 'бот', 'bot'),
  aboutT: L3('Bu bot nima qila oladi?', 'Что умеет этот бот?', 'What can this bot do?'),
  aboutL: L3('tavsif', 'описание', 'description'),
  unameL: L3('username', 'имя пользователя', 'username'),
  menuBtn: L3('Menyu', 'Меню', 'Menu'),
  msgPh: L3('Xabar', 'Сообщение', 'Message'),
  rulesT: L3('Bot qoidalari', 'Правила бота', 'Bot rules'),
  ifL: L3('agar', 'если', 'if'),
  elseL: L3('boshqa hammasi', 'всё остальное', 'anything else'),
  bot: L3('Bot', 'Бот', 'Bot'),
  person: L3('Odam', 'Человек', 'Person'),
  oneSec: L3('1 soniyada', 'за 1 секунду', 'in 1 second'),
  found: L3("3 tadan {n} ta bot topildi", 'Найдено ботов: {n} из 3', '{n} of 3 bots found'),
  writesTo: L3("Kodi Quiz'ga yozdi", 'пишет в Kodi Quiz', 'writes to Kodi Quiz'),
  youSend: L3('Siz', 'Ты', 'You'),
  botGives: L3('Bot', 'Бот', 'Bot')
};

// Шесть видов ботов (s6, s7).
const KINDS = {
  quiz: { name: L3('Viktorina boti', 'Бот-викторина', 'Quiz bot'), ico: '?', col: '#FA4F28',
    you: L3('/start', '/start', '/start'), gets: L3("Savol va javob tugmalari", 'Вопрос и кнопки ответа', 'A question and answer buttons') },
  conv: { name: L3('Konvertor bot', 'Бот-конвертер', 'Converter bot'), ico: 'PDF', col: '#E5484D',
    you: L3('rasm.jpg', 'foto.jpg', 'photo.jpg'), gets: L3('rasm.pdf', 'foto.pdf', 'photo.pdf') },
  stik: { name: L3('Stiker boti', 'Бот стикеров', 'Sticker bot'), ico: 'St', col: '#8E6CEF',
    you: L3('Rasmingiz', 'Твоё фото', 'Your photo'), gets: L3('Tayyor stiker', 'Готовый стикер', 'A ready sticker') },
  qr: { name: L3('QR bot', 'QR-бот', 'QR bot'), ico: 'QR', col: '#1F2433',
    you: L3('Sayt havolasi', 'Ссылка на сайт', 'A website link'), gets: L3('QR-kod rasmi', 'Картинка QR-кода', 'A QR code picture') },
  eng: { name: L3('Ingliz tili boti', 'Бот английского', 'English bot'), ico: 'Aa', col: '#12A150',
    you: L3('/word', '/word', '/word'), gets: L3("apple — olma", 'apple — яблоко', 'apple: a fruit') },
  ai: { name: L3("Sun'iy intellekt boti", 'Бот с ИИ', 'AI bot'), ico: 'AI', col: '#2B7FC4',
    you: L3('Savolingiz', 'Твой вопрос', 'Your question'), gets: L3('Yozilgan javob', 'Написанный ответ', 'A written answer') }
};

const C = {
  s1: {
    eyebrow: L3('Kirish', 'Начало', 'Start'),
    say: [
      L3("Salom! Kecha kechqurun uy vazifasini tugatib, Kodi Quiz degan botni ochdim. Qani, siz ham ko'ring: pastdagi START tugmasini bosing.",
        'Привет! Вчера вечером я доделал домашку и открыл бота Kodi Quiz. Давай, посмотри и ты: нажми внизу кнопку START.',
        'Hi! Yesterday evening I finished my homework and opened a bot called Kodi Quiz. Go on, have a look too: tap the START button at the bottom.'),
      L3("Voy, savol darrov keldi! Endi javob tugmalaridan birini tanlang.",
        'Ого, вопрос пришёл сразу! Теперь выбери одну из кнопок ответа.',
        'Wow, the question came right away! Now pick one of the answer buttons.'),
      L3("Ko'rdingizmi? Javob bir soniyada keldi. Menimcha, bu bot ortida juda tez yozadigan bir odam o'tiradi. Siz nima deb o'ylaysiz, men haqmanmi? Javobini dars oxirida birga topamiz.",
        'Видишь? Ответ пришёл за секунду. Мне кажется, за этим ботом сидит человек, который очень быстро печатает. Как думаешь, я прав? Ответ найдём вместе в конце урока.',
        'Did you see that? The answer came in a second. I think there’s a person behind this bot who types really fast. What do you think, am I right? We’ll find the answer together at the end of the lesson.')
    ],
    ask: L3("START tugmasini bosing", 'Нажми START', 'Tap START'),
    ask2: L3("Javob tugmalaridan birini bosing", 'Нажми одну из кнопок ответа', 'Tap one of the answer buttons'),
    askDone: L3("Topishmoq: bot ortida odam o'tiradimi?", 'Загадка: за ботом сидит человек?', 'Riddle: is there a person behind the bot?')
  },
  s2: {
    eyebrow: L3('Bot nima?', 'Что такое бот?', 'What is a bot?'),
    steps: [
      L3("Keling, botning ichiga qaraymiz. Bot, ya'ni Telegram ichida ishlaydigan dastur degani. U siz bilan xuddi odamdek yozishadi, lekin u odam emas.",
        'Давай заглянем внутрь бота. Бот — это программа, которая работает внутри Telegram. Он переписывается с тобой, как человек, но он не человек.',
        'Let’s look inside the bot. A bot is a program that runs inside Telegram. It chats with you like a person, but it isn’t a person.'),
      L3("Har bir botning qoidalari bor. Qoida shunday bo'ladi: agar foydalanuvchi mana buni yozsa, bot mana bunday javob beradi. Birinchi qoidaga qarang: START bosilsa, bot savol yuboradi.",
        'У каждого бота есть правила. Правило такое: если пользователь написал вот это, бот отвечает вот так. Смотри на первое правило: нажали START — бот присылает вопрос.',
        'Every bot has rules. A rule goes like this: if the user writes this, the bot answers like that. Look at the first rule: when START is tapped, the bot sends a question.'),
      L3("Yupiter tugmasi bosildi. Bot qoidalar ichidan shu tugmaning qoidasini topdi va javobni yubordi. O'ylab o'tirmadi: qoidani topdi, xolos.",
        'Нажали кнопку «Юпитер». Бот нашёл среди правил правило для этой кнопки и отправил ответ. Он не раздумывал: просто нашёл правило.',
        'The Jupiter button was tapped. The bot found the rule for that button and sent the answer. It didn’t think it over; it just found the rule.'),
      L3("Shuning uchun bot charchamaydi. Ertalab ham, kechqurun ham qoida bir xil ishlaydi, javob esa tez keladi.",
        'Поэтому бот не устаёт. И утром, и вечером правило работает одинаково, а ответ приходит быстро.',
        'That’s why a bot never gets tired. In the morning or in the evening, the rule works the same, and the answer comes quickly.')
    ],
    help: [
      L3("Chapda chat, o'ngda botning qoidalari. Qaysi qoida yonsa, o'sha javob chatga keladi.", 'Слева чат, справа правила бота. Какое правило загорелось, тот ответ и приходит в чат.', 'On the left is the chat, on the right the bot’s rules. Whichever rule lights up, that answer arrives in the chat.'),
      L3("Bot, ya'ni qoidalar bo'yicha javob beradigan dastur degani. Odam kerak emas.", 'Бот — программа, которая отвечает по правилам. Человек не нужен.', 'A bot is a program that answers by its rules. No person is needed.'),
      L3("Avtomat apparatga o'xshaydi: tugmani bosasiz, sharbat tushadi. Ichida sotuvchi o'tirmaydi.", 'Как автомат с напитками: нажал кнопку — выпал сок. Продавца внутри нет.', 'It’s like a vending machine: you press a button and a drink drops out. There’s no seller inside.')
    ],
    ask: L3("Chat va qoidalarni kuzating", 'Смотри на чат и правила', 'Watch the chat and the rules'),
    askDone: L3("Bot qoidalar bo'yicha javob beradi", 'Бот отвечает по правилам', 'A bot answers by its rules')
  },
  s3: {
    eyebrow: L3('Bir vaqtda', 'Одновременно', 'At the same time'),
    say: L3("Endi qiziq savol. Madina, Sardor va Lola bir vaqtda Kodi Quiz botiga START bosdi. Bot nima qiladi? Nima deb o'ylaysiz?",
      'А теперь интересный вопрос. Мадина, Сардор и Лола одновременно нажали START в боте Kodi Quiz. Что сделает бот? Как думаешь?',
      'Now an interesting question. Madina, Sardor and Lola all tapped START in the Kodi Quiz bot at the same time. What will the bot do? What do you think?'),
    ask: L3("Uch kishi bir vaqtda START bosdi. Bot nima qiladi?", 'Трое одновременно нажали START. Что сделает бот?', 'Three people tapped START at once. What will the bot do?'),
    askDone: L3("Bot hammaga bir vaqtda javob beradi", 'Бот отвечает всем сразу', 'The bot answers everyone at once'),
    opts: [
      L3("Uchalasiga bir soniyada javob beradi", 'Ответит всем троим за секунду', 'It answers all three within a second'),
      L3("Navbat bilan: oldin biriga, keyin boshqalariga", 'По очереди: сначала одному, потом остальным', 'In turn: first one, then the others'),
      L3("Faqat birinchi yozganga javob beradi", 'Ответит только тому, кто был первым', 'It answers only the first one'),
      L3("Hech kimga: bot bir vaqtda bitta odam bilan gaplashadi", 'Никому: бот говорит только с одним за раз', 'Nobody: a bot talks to one person at a time')
    ],
    right: L3("To'ppa-to'g'ri! Uchala chatga javob bir vaqtda keldi. Bitta odam buni qila olmasdi, dastur esa bemalol qiladi.", 'Точно! Ответ пришёл во все три чата одновременно. Один человек так бы не смог, а программа — запросто.', 'Exactly! The answer arrived in all three chats at once. One person couldn’t do that, but a program easily can.'),
    no: [
      null,
      L3("Unday emas, qarang: javob uchala chatga birdaniga keldi. Bot navbat kutmaydi, chunki u dastur.", 'Не так, смотри: ответ пришёл во все три чата сразу. Бот не ждёт очереди — он программа.', 'Not quite, look: the answer arrived in all three chats at once. A bot doesn’t wait in line; it’s a program.'),
      L3("Gap shunda: Sardor va Lola ham javob oldi. Qoida har bir yozganga ishlaydi.", 'Дело в том, что Сардор и Лола тоже получили ответ. Правило работает для каждого.', 'The thing is, Sardor and Lola got an answer too. The rule works for everyone who writes.'),
      L3("Hechqisi yo'q! Uchalasi ham javob oldi. Bot bir vaqtda minglab odam bilan yozisha oladi.", 'Ничего страшного! Ответ получили все трое. Бот может переписываться с тысячами людей сразу.', 'No worries! All three got an answer. A bot can chat with thousands of people at once.')
    ]
  },
  s4: {
    eyebrow: L3('Botni tanish', 'Как узнать бота', 'Spotting a bot'),
    steps: [
      L3("Botni oddiy odamdan qanday ajratamiz? Uning belgilari bor. Birinchisi: chat tepasida, nomi ostida «bot» deb yozilgan bo'ladi.",
        'Как отличить бота от человека? У него есть приметы. Первая: вверху чата, под именем, написано «бот».',
        'How do we tell a bot from a person? It has signs. The first one: at the top of the chat, under the name, it says “bot”.'),
      L3("Ikkinchisi username, ya'ni Telegram'dagi manzil degani. Botning username'i odatda «bot» so'zi bilan tugaydi. Mana: KodiQuizBot.",
        'Вторая — username, то есть адрес в Telegram. У бота username обычно заканчивается словом «bot». Вот: KodiQuizBot.',
        'The second is the username, that is, its address in Telegram. A bot’s username usually ends with the word “bot”. Here: KodiQuizBot.'),
      L3("Uchinchisi: bot bilan yozishmani START tugmasi bilan boshlaysiz. Odamga yozganda bunday tugma bo'lmaydi.",
        'Третья: переписка с ботом начинается с кнопки START. Когда пишешь человеку, такой кнопки нет.',
        'The third: a chat with a bot starts with the START button. When you write to a person, there’s no such button.'),
      L3("To'rtinchisi: ko'p botlarda pastda Menyu tugmasi bo'ladi. Unda bot nimalarni bilishi yozilgan. Buni keyingi darsda ko'ramiz.",
        'Четвёртая: у многих ботов внизу есть кнопка «Меню». В ней написано, что бот умеет. Это посмотрим на следующем уроке.',
        'The fourth: many bots have a Menu button at the bottom. It lists what the bot can do. We’ll look at it in the next lesson.')
    ],
    help: [
      L3("Telefonda bitta bot chati. Kodi gapirgan joy yonib turadi.", 'На телефоне — чат с ботом. Место, о котором говорит Коди, загорается.', 'The phone shows a bot chat. The place Kodi talks about lights up.'),
      L3("To'rtta belgi: nomi ostida «bot», username oxirida «bot», START tugmasi va Menyu.", 'Четыре приметы: «бот» под именем, «bot» в конце username, кнопка START и «Меню».', 'Four signs: “bot” under the name, “bot” at the end of the username, the START button and the Menu.'),
      L3("Maktab formasiga o'xshaydi: formadan o'quvchini darrov tanib olasiz.", 'Как школьная форма: по ней сразу узнаёшь ученика.', 'It’s like a school uniform: you recognise a student by it straight away.')
    ],
    ask: L3("Bot belgilarini kuzating", 'Смотри на приметы бота', 'Watch for the signs of a bot'),
    askDone: L3("«bot», …bot, START, Menyu", '«бот», …bot, START, Меню', '“bot”, …bot, START, Menu')
  },
  s5: {
    eyebrow: L3('Bot yoki odam?', 'Бот или человек?', 'Bot or person?'),
    say: L3("Qani, endi o'zingiz toping: kim bot, kim odam? Chatning tepasiga va xabarga qarang.",
      'Ну-ка, теперь твоя очередь: кто бот, а кто человек? Смотри на шапку чата и на сообщение.',
      'Now find out yourself: who’s a bot and who’s a person? Look at the top of the chat and at the message.'),
    ask: L3("Bu chat kimniki: bot yoki odam?", 'Чей это чат: бот или человек?', 'Whose chat is this: a bot or a person?'),
    askDone: L3("Belgilardan botni tanidingiz", 'Ботов видно по приметам', 'You spotted the bots by their signs'),
    rounds: [
      { who: 'obhavo', a: 'bot', msgs: [{ from: 'bot', text: L3("Toshkent: +5°, bulutli. Soyabon olib chiqing!", 'Ташкент: +5°, облачно. Возьми зонт!', 'Tashkent: +5°, cloudy. Take an umbrella!'), t: '07:00' }],
        no: L3("Unday emas: chat tepasida, nomi ostida «bot» deb yozilgan. Bu ob-havo boti.", 'Не так: вверху чата, под именем, написано «бот». Это бот погоды.', 'Not quite: at the top of the chat, under the name, it says “bot”. This is a weather bot.') },
      { who: 'madina', a: 'person', msgs: [{ from: 'bot', text: L3("Salom! Ertaga kitobni olib kelasanmi?", 'Привет! Принесёшь завтра книгу?', 'Hi! Will you bring the book tomorrow?'), t: '19:12' }],
        no: L3("Bu safar adashdingiz! Nomi ostida «onlayn» deb turibdi, «bot» emas. Bu sinfdoshingiz Madina.", 'В этот раз мимо! Под именем написано «в сети», а не «бот». Это одноклассница Мадина.', 'Missed this time! Under the name it says “online”, not “bot”. This is your classmate Madina.') },
      { who: 'kurs', a: 'bot', msgs: [{ from: 'bot', text: L3("Qaysi valyuta kerak?", 'Какая валюта нужна?', 'Which currency do you need?'), t: '12:30', btns: [L3('Dollar', 'Доллар', 'Dollar'), L3('Yevro', 'Евро', 'Euro')] }],
        no: L3("Shoshilmang! Nomi ostida «bot» turibdi, xabar tagida esa javob tugmalari bor. Bu bot.", 'Не спеши! Под именем — «бот», а под сообщением кнопки ответа. Это бот.', 'Not so fast! Under the name it says “bot”, and there are answer buttons under the message. It’s a bot.') },
      { who: 'sardor', a: 'person', msgs: [{ from: 'bot', text: L3("Kechirasan, kech javob berdim, futboldan endi qaytdim!", 'Прости, поздно ответил, только с футбола вернулся!', 'Sorry for the late reply, I just got back from football!'), t: '21:47' }],
        no: L3("Oz qoldi! Bot charchamaydi va futbolga bormaydi. Nomi ostida «bot» ham yo'q. Bu do'stingiz Sardor.", 'Почти! Бот не устаёт и на футбол не ходит. И «бот» под именем нет. Это твой друг Сардор.', 'Almost! A bot doesn’t get tired or go to football. And there’s no “bot” under the name. This is your friend Sardor.') }
    ],
    right: [L3("To'g'ri!", 'Верно!', 'Right!'), L3("Barakalla!", 'Молодец!', 'Well done!'), L3("Zo'r!", 'Здорово!', 'Awesome!'), L3("Ajoyib, hammasini topdingiz!", 'Отлично, все ответы верные!', 'Great, you got them all!')]
  },
  s6: {
    eyebrow: L3('Qanday botlar bor?', 'Какие бывают боты?', 'What bots are there?'),
    steps: [
      L3("Botlar juda xilma-xil. Viktorina boti savol beradi va ball hisoblaydi. Konvertor bot esa fayl turini o'zgartiradi: rasm yuborasiz, PDF qaytadi.",
        'Боты бывают самые разные. Бот-викторина задаёт вопросы и считает баллы. А бот-конвертер меняет тип файла: отправил фото — вернулся PDF.',
        'Bots come in all kinds. A quiz bot asks questions and counts points. A converter bot changes a file’s type: you send a photo, and a PDF comes back.'),
      L3("Stiker boti rasmingizdan stiker yasaydi. QR bot esa sayt havolasini QR-kodga aylantiradi: do'stingiz uni telefon kamerasi bilan ochadi.",
        'Бот стикеров делает стикер из твоего фото. А QR-бот превращает ссылку на сайт в QR-код: друг открывает его камерой телефона.',
        'A sticker bot turns your photo into a sticker. A QR bot turns a website link into a QR code: your friend opens it with the phone camera.'),
      L3("Ingliz tili boti har kuni bitta yangi so'z o'rgatadi. Sun'iy intellekt boti esa savolingizga javob yozadi. U ham dastur, odam emas. Faqat juda murakkab dastur, uni dasturchilar yozadi. Biz esa qoidalar bilan ishlaydigan oddiyroq botlar yasaymiz.",
        'Бот английского каждый день учит одному новому слову. А бот с ИИ пишет ответ на твой вопрос. Он тоже программа, а не человек. Только очень сложная программа, её пишут программисты. А мы будем делать ботов попроще, которые работают по правилам.',
        'An English bot teaches you one new word every day. An AI bot writes an answer to your question. It’s also a program, not a person. Just a very complex one, written by programmers. We’ll make simpler bots that work by rules.')
    ],
    help: [
      L3("Har bir kartochkada: siz nima yuborasiz va bot nima qaytaradi.", 'На каждой карточке: что ты отправляешь и что бот возвращает.', 'Each card shows what you send and what the bot sends back.'),
      L3("Har bir botning bitta ishi bor. Kerakli botni ishiga qarab tanlaysiz.", 'У каждого бота своё дело. Нужного бота выбирают по его делу.', 'Each bot has its own job. You pick the right bot by its job.'),
      L3("Asboblar qutisiga o'xshaydi: mix uchun bolg'a, vint uchun otvyortka.", 'Как ящик с инструментами: для гвоздя — молоток, для винта — отвёртка.', 'It’s like a toolbox: a hammer for a nail, a screwdriver for a screw.')
    ],
    ask: L3("Botlar kartochkalarini kuzating", 'Смотри на карточки ботов', 'Watch the bot cards'),
    askDone: L3("Har bir botning o'z ishi bor", 'У каждого бота своё дело', 'Each bot has its own job')
  },
  s7: {
    eyebrow: L3('Qaysi bot kerak?', 'Какой бот нужен?', 'Which bot do you need?'),
    say: L3("Endi botni ishga qarab tanlaymiz. Har bir vazifa uchun qaysi bot yordam beradi?",
      'Теперь выберем бота под задачу. Какой бот поможет с каждым делом?',
      'Now let’s pick a bot for the job. Which bot helps with each task?'),
    ask: L3("Bu ish uchun qaysi bot kerak?", 'Какой бот нужен для этого дела?', 'Which bot do you need for this job?'),
    askDone: L3("Bot ishiga qarab tanlanadi", 'Бота выбирают по его делу', 'You pick a bot by its job'),
    rounds: [
      { q: L3("Rasmingizdan stiker yasab, do'stlarga yubormoqchisiz", 'Хочешь сделать стикер из своего фото и отправить друзьям', 'You want to make a sticker from your photo and send it to friends'), a: 'stik', opts: ['qr', 'stik', 'quiz'] },
      { q: L3("Sinfga plakat osasiz: do'stlar telefon kamerasini tutib, saytingizni ochsin", 'Повесить в классе плакат: друзья наводят камеру телефона и открывают твой сайт', 'Hang a poster in class: friends point a phone camera at it and open your site'), a: 'qr', opts: ['eng', 'conv', 'qr'] },
      { q: L3("Uy vazifasi rasmini PDF qilib o'qituvchiga yubormoqchisiz", 'Хочешь отправить учителю фото домашки в виде PDF', 'You want to send a photo of your homework to the teacher as a PDF'), a: 'conv', opts: ['conv', 'stik', 'ai'] },
      { q: L3("Har kuni bitta inglizcha so'z yodlamoqchisiz", 'Хочешь каждый день учить одно английское слово', 'You want to learn one English word every day'), a: 'eng', opts: ['quiz', 'qr', 'eng'] }
    ],
    no: {
      quiz: L3("Unday emas: viktorina boti savol beradi va ball hisoblaydi. Bu ishga boshqa bot kerak.", 'Не так: бот-викторина задаёт вопросы и считает баллы. Для этого дела нужен другой бот.', 'Not quite: a quiz bot asks questions and counts points. This job needs a different bot.'),
      conv: L3("Gap shunda: konvertor bot fayl turini o'zgartiradi. Bu ishga boshqa bot kerak.", 'Дело в том, что бот-конвертер меняет тип файла. Для этого дела нужен другой бот.', 'The thing is, a converter bot changes a file’s type. This job needs a different bot.'),
      stik: L3("Shoshilmang! Stiker boti rasmdan stiker yasaydi. Bu ishga boshqa bot kerak.", 'Не спеши! Бот стикеров делает стикер из фото. Для этого дела нужен другой бот.', 'Not so fast! A sticker bot makes stickers from photos. This job needs a different bot.'),
      qr: L3("Bu safar adashdingiz! QR bot havolani QR-kodga aylantiradi. Bu ishga boshqa bot kerak.", 'В этот раз мимо! QR-бот превращает ссылку в QR-код. Для этого дела нужен другой бот.', 'Missed this time! A QR bot turns a link into a QR code. This job needs a different bot.'),
      eng: L3("Hechqisi yo'q! Ingliz tili boti so'z o'rgatadi. Bu ishga boshqa bot kerak.", 'Ничего страшного! Бот английского учит словам. Для этого дела нужен другой бот.', 'No worries! An English bot teaches words. This job needs a different bot.'),
      ai: L3("Diqqat qiling: sun'iy intellekt boti savolga javob yozadi. Bu ishga boshqa bot kerak.", 'Обрати внимание: бот с ИИ пишет ответы на вопросы. Для этого дела нужен другой бот.', 'Look closely: an AI bot writes answers to questions. This job needs a different bot.')
    },
    right: [L3("To'g'ri!", 'Верно!', 'Right!'), L3("Barakalla!", 'Молодец!', 'Well done!'), L3("Zo'r!", 'Здорово!', 'Awesome!'), L3("Ajoyib, hammasini topdingiz!", 'Отлично, всё правильно!', 'Great, all correct!')]
  },
  s8: {
    eyebrow: L3('Username', 'Username', 'Username'),
    say: L3("Do'stingiz oltita username yubordi. Ularning uchtasi bot. Qaysilari? Botlarni bittalab bosing.",
      'Друг прислал шесть username. Три из них — боты. Какие? Нажимай ботов по одному.',
      'A friend sent you six usernames. Three of them are bots. Which ones? Tap the bots one by one.'),
    ask: L3("Botlarning username'ini bosing", 'Нажми username ботов', 'Tap the bots’ usernames'),
    askDone: L3("Botning username'i «bot» bilan tugaydi", 'Username бота заканчивается на «bot»', 'A bot’s username ends with “bot”'),
    items: [
      { k: 'obhavo', u: '@ObHavoUzBot', bot: true }, { k: 'botir', u: '@botir_aka' }, { k: 'quiz', u: '@kodi_quiz_bot', bot: true },
      { k: 'madina', u: '@madina_art' }, { k: 'klub', u: '@robotlar_klubi' }, { k: 'stik', u: '@StikerYasaBot', bot: true }
    ],
    no: {
      botir: L3("Diqqat qiling: «bot» so'zi boshida turibdi. Botning username'i esa «bot» bilan tugaydi. Botir esa odamning ismi.", 'Обрати внимание: «bot» стоит в начале. А username бота заканчивается на «bot». Ботир — имя человека.', 'Look closely: “bot” is at the start. A bot’s username ends with “bot”. Botir is a person’s name.'),
      madina: L3("Unday emas: oxirida «bot» yo'q. Bu odamning username'i.", 'Не так: в конце нет «bot». Это username человека.', 'Not quite: there’s no “bot” at the end. This is a person’s username.'),
      klub: L3("Oz qoldi! «robot» so'zida «bot» bor, lekin username «klubi» bilan tugayapti. Bu bot emas.", 'Почти! В слове «robot» есть «bot», но username заканчивается на «klubi». Это не бот.', 'Almost! The word “robot” contains “bot”, but the username ends with “klubi”. It isn’t a bot.')
    },
    hints: [
      L3("Har bir username'ning oxiriga qarang.", 'Смотри на конец каждого username.', 'Look at the end of each username.'),
      L3("Bot username'ining oxirgi uchta harfi «bot» bo'ladi, katta yoki kichik harf farqi yo'q.", 'У бота последние три буквы username — «bot», большие или маленькие — неважно.', 'A bot’s username ends in the three letters “bot”, capital or small.'),
      L3("Birinchisi: ObHavoUzBot. Qolgan ikkitasini o'zingiz toping.", 'Первый: ObHavoUzBot. Остальные два найди по этой же примете.', 'The first one: ObHavoUzBot. Find the other two yourself.')
    ],
    right: L3("Zo'r! Uchala botni topdingiz: username'i «bot» bilan tugaydi.", 'Здорово! Все три бота найдены: их username заканчивается на «bot».', 'Awesome! You found all three bots: their usernames end with “bot”.'),
    hit: L3("Bu bot!", 'Это бот!', 'That’s a bot!')
  },
  e1: {
    eyebrow: L3('Xulosa', 'Вывод', 'Summary'),
    say: [
      { k: 'prog', text: L3("Dars boshidagi savolni eslaysizmi? Men bot ortida tez yozadigan odam o'tiradi degan edim. Endi bilamiz: unday emas. Bot, ya'ni dastur degani. U uch kishiga bir soniyada javob berdi, bitta odam buni qila olmasdi.",
        'Помнишь вопрос из начала урока? Я говорил, что за ботом сидит человек, который быстро печатает. Теперь мы знаем: это не так. Бот — программа. Он ответил троим за секунду, один человек так бы не смог.',
        'Remember the question from the start of the lesson? I said there was a fast-typing person behind the bot. Now we know that’s not true. A bot is a program. It answered three people in a second; one person couldn’t do that.') },
      { k: 'rules', text: L3("Bot qoidalar bo'yicha ishlaydi: agar foydalanuvchi shuni yozsa, bot shunday javob beradi. Shuning uchun u uxlamaydi va charchamaydi.",
        'Бот работает по правилам: если пользователь написал это, бот отвечает так. Поэтому он не спит и не устаёт.',
        'A bot works by rules: if the user writes this, the bot answers like that. That’s why it never sleeps or gets tired.') },
      { k: 'signs', text: L3("Botni belgilaridan tanib olasiz: nomi ostida «bot», username oxirida «bot», START va Menyu tugmalari. Turlari esa ko'p: viktorina, konvertor, stiker, QR va boshqalar.",
        'Бота узнаёшь по приметам: «бот» под именем, «bot» в конце username, кнопки START и «Меню». А видов много: викторина, конвертер, стикеры, QR и другие.',
        'You can spot a bot by its signs: “bot” under the name, “bot” at the end of the username, the START and Menu buttons. And there are lots of kinds: quiz, converter, sticker, QR and more.') },
      { k: 'kinds', text: L3("Darsdagi telefon esa o'quv telefoni, ya'ni mashq uchun. Haqiqiy botni uyda kattalar bilan birga yasaysiz. Lekin bot qoidalarni qanday tushunadi? Qiya chiziqli buyruqlar va tugmalar nima? Buni keyingi darsda ko'ramiz!",
        'А телефон в уроке — учебный, для тренировки. Настоящего бота ты сделаешь дома вместе со взрослым. Но как бот понимает правила? Что такое команды с косой чертой и кнопки? Это увидим на следующем уроке!',
        'The phone in the lesson is a practice phone. You’ll make a real bot at home together with an adult. But how does a bot understand its rules? What are slash commands and buttons? We’ll see in the next lesson!') }
    ],
    roles: {
      prog: L3("Bot — Telegram'dagi dastur", 'Бот — программа в Telegram', 'A bot: a program in Telegram'),
      rules: L3("Qoida: agar … → javob", 'Правило: если … → ответ', 'A rule: if … → answer'),
      signs: L3("Belgilar: «bot», …bot, START", 'Приметы: «бот», …bot, START', 'Signs: “bot”, …bot, START'),
      kinds: L3("Har bir botning o'z ishi bor", 'У каждого бота своё дело', 'Each bot has its own job')
    },
    ask: L3("Bugun nimani bilib oldik", 'Что мы сегодня узнали', 'What we learned today')
  }
};
