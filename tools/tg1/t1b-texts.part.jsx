// Тексты урока 1, часть 2 «Как бот понимает: команды и кнопки» (15.12.2026). Решение — docs/resheniya-tg/urok-01/reshenie.md.
// Узбекский первым (живая речь, «Siz», апостроф ASCII); русский — на «ты»; английский — «you».

// Бот кружка роботов. Команда расписания на языке урока (в Telegram команда — латиница).
const CMD_J = L3('/jadval', '/jadval', '/jadval');
const KB_J = L3('Jadval', 'Расписание', 'Schedule');
const KB_N = L3('Narxlar', 'Цены', 'Prices');
const KB_M = L3('Manzil', 'Адрес', 'Address');
const SAY = {
  start: L3("Salom! Men Robot klubi botiman. Pastdagi tugmalarni bosing yoki /help yozing.", 'Привет! Я бот Робот-клуба. Нажимай кнопки внизу или напиши /help.', 'Hi! I’m the Robot Club bot. Tap the buttons below or type /help.'),
  help: L3("Men tushunadigan buyruqlar:\n/start — boshlash\n/help — yordam\n/jadval — darslar jadvali", 'Команды, которые я понимаю:\n/start — начать\n/help — помощь\n/jadval — расписание', 'Commands I understand:\n/start: start\n/help: help\n/jadval: class times'),
  jadval: L3("Darslar: dushanba, chorshanba, juma, soat 16:00.", 'Занятия: понедельник, среда, пятница, в 16:00.', 'Classes: Monday, Wednesday, Friday at 4 pm.'),
  narx: L3("Bir oy 300 000 so'm. Birinchi dars bepul!", 'Месяц стоит 300 000 сумов. Первое занятие бесплатно!', 'One month is 300,000 sum. The first class is free!'),
  manzil: L3("Manzil: Chilonzor, 9-mavze, Junior markazi.", 'Адрес: Чиланзар, 9-й квартал, центр Junior.', 'Address: Chilonzor, block 9, Junior centre.'),
  none: L3("Kechirasiz, tushunmadim. /help buyrug'ini yuboring.", 'Извини, не понял. Отправь команду /help.', 'Sorry, I didn’t understand. Send the /help command.'),
  ha: L3("Ajoyib! Birinchi dars bepul, sizni kutamiz.", 'Отлично! Первое занятие бесплатно, ждём тебя.', 'Great! The first class is free, we’re waiting for you.'),
  ask: L3("Darsga yozilasizmi?", 'Запишешься на занятие?', 'Will you sign up for a class?')
};
const KLUB_RULES = [
  { k: 'start', on: '/start', say: SAY.start, short: L3("salom va tugmalar", 'приветствие и кнопки', 'a greeting and buttons') },
  { k: 'help', on: '/help', say: SAY.help, short: L3("buyruqlar ro'yxati", 'список команд', 'the list of commands') },
  { k: 'jadval', on: [CMD_J, KB_J], btnLabel: L3('/jadval, Jadval', '/jadval, Расписание', '/jadval, Schedule'), say: SAY.jadval, short: L3('darslar jadvali', 'расписание занятий', 'class times') },
  { k: 'narx', on: KB_N, say: SAY.narx, short: L3('narxlar', 'цены', 'prices') },
  { k: 'manzil', on: KB_M, say: SAY.manzil, short: L3('manzil', 'адрес', 'the address'), off: true }
];
const KLUB = {
  name: L3('Robot klubi', 'Робот-клуб', 'Robot Club'), ini: 'RK', col: '#7B5CD6', uname: '@RobotKlubiUz_bot',
  about: L3("Robot klubi: darslar jadvali, narxlar va manzil.", 'Робот-клуб: расписание, цены и адрес.', 'Robot Club: class times, prices and the address.'),
  rules: KLUB_RULES, none: SAY.none
};
const KLUB_MENU = [
  { k: 'start', cmd: '/start', desc: L3('Boshlash', 'Начать', 'Start') },
  { k: 'help', cmd: '/help', desc: L3('Yordam', 'Помощь', 'Help') },
  { k: 'jadval', cmd: CMD_J, desc: L3('Darslar jadvali', 'Расписание занятий', 'Class times') }
];
const KLUB_KB = [{ k: 'jadval', label: KB_J }, { k: 'narx', label: KB_N }, { k: 'manzil', label: KB_M }];

const UI = {
  done: L3('Tayyor', 'Готово', 'Done'),
  finish: L3('Darsni tugatish', 'Завершить урок', 'Finish the lesson'),
  nextLesson: L3('Keyingi dars', 'Следующий урок', 'Next lesson'),
  next: L3("BotFather: o'z botimizni yaratamiz", 'BotFather: создаём своего бота', 'BotFather: creating our own bot'),
  botSub: L3('bot', 'бот', 'bot'),
  aboutT: L3('Bu bot nima qila oladi?', 'Что умеет этот бот?', 'What can this bot do?'),
  aboutL: L3('tavsif', 'описание', 'description'),
  unameL: L3('username', 'имя пользователя', 'username'),
  menuBtn: L3('Menyu', 'Меню', 'Menu'),
  msgPh: L3('Xabar', 'Сообщение', 'Message'),
  rulesT: L3('Bot qoidalari', 'Правила бота', 'Bot rules'),
  ifL: L3('agar', 'если', 'if'),
  elseL: L3('boshqa hammasi', 'всё остальное', 'anything else'),
  noneShort: L3("«tushunmadim»", '«не понял»', '“didn’t understand”'),
  youWrite: L3('Siz yozasiz', 'Ты пишешь', 'You write'),
  truthy: L3("To'g'ri", 'Верно', 'True'),
  falsy: L3("Noto'g'ri", 'Неверно', 'False'),
  goal: L3('Vazifa', 'Задание', 'Task')
};

const C = {
  h2: {
    eyebrow: L3('Kirish', 'Начало', 'Start'),
    say: [
      L3("Bu Robot klubining boti. Unga «Salom, qalaysan?» deb yozamiz. Bot nima javob beradi? Nima deb o'ylaysiz?",
        'Это бот Робот-клуба. Напишем ему «Привет, как дела?» Что ответит бот? Как думаешь?',
        'This is the Robot Club bot. Let’s write “Hi, how are you?” to it. What will the bot answer? What do you think?'),
      L3("Qiziq-a? Men bot aqlli, har qanday so'zni tushunadi deb o'ylardim. Unda nega «tushunmadim» dedi? Siz nima deysiz, bot aqllimi? Javobini dars oxirida birga topamiz.",
        'Интересно, да? Я думал, бот умный и понимает любые слова. Тогда почему он сказал «не понял»? Как думаешь, бот умный? Ответ найдём вместе в конце урока.',
        'Interesting, right? I thought the bot was smart and understood any words. Then why did it say “didn’t understand”? What do you think, is the bot smart? We’ll find the answer together at the end of the lesson.')
    ],
    msg: L3('Salom, qalaysan?', 'Привет, как дела?', 'Hi, how are you?'),
    ask: L3("Bot nima javob beradi? Tanlang", 'Что ответит бот? Выбери', 'What will the bot answer? Choose'),
    askDone: L3("Topishmoq: bot har qanday so'zni tushunadimi?", 'Загадка: бот понимает любые слова?', 'Riddle: does the bot understand any words?'),
    opts: [
      L3("Yaxshi, rahmat! O'zingiz qalaysiz?", 'Хорошо, спасибо! А у тебя?', 'Fine, thanks! And you?'),
      L3("Kechirasiz, tushunmadim", 'Извини, не понял', 'Sorry, I didn’t understand'),
      L3("Hech narsa demaydi", 'Ничего не скажет', 'It won’t say anything'),
      L3("Darslar jadvalini yuboradi", 'Пришлёт расписание', 'It sends the class times')
    ]
  },
  s1: {
    eyebrow: L3('Buyruqlar', 'Команды', 'Commands'),
    steps: [
      L3("Bot faqat o'z qoidalaridagi so'zlarni tushunadi. Ularning eng muhimi buyruqlar. Buyruq, ya'ni qiya chiziq bilan boshlanadigan so'z degani.",
        'Бот понимает только слова из своих правил. Самые важные из них — команды, то есть слова, которые начинаются с косой черты.',
        'A bot understands only the words in its rules. The most important ones are commands: words that start with a slash.'),
      L3("Masalan, help buyrug'i. Uni yuborsak, bot qoidasini topadi va yordam yozadi.",
        'Например, команда help. Если её отправить, бот найдёт правило и напишет подсказку.',
        'For example, the help command. If we send it, the bot finds the rule and writes a help message.'),
      L3("Buyruqlarni yodlab o'tirish shart emas. Pastdagi Menyu tugmasini bossangiz, ro'yxat ochiladi.",
        'Команды не нужно запоминать. Нажми внизу кнопку «Меню» — откроется список.',
        'You don’t have to memorise commands. Tap the Menu button at the bottom and a list opens.'),
      L3("Ro'yxatdan jadval buyrug'ini tanlaymiz. Bot darslar jadvalini yubordi.",
        'Выбираем из списка команду jadval, то есть «расписание». Бот прислал расписание занятий.',
        'We pick the jadval command, which means schedule, from the list. The bot sent the class times.')
    ],
    help: [
      L3("Chapda chat, o'ngda qoidalar. Buyruq yuborilsa, uning qoidasi yonadi.", 'Слева чат, справа правила. Отправили команду — загорается её правило.', 'On the left is the chat, on the right the rules. When a command is sent, its rule lights up.'),
      L3("Buyruq qiya chiziq bilan boshlanadi. Menyu barcha buyruqlarni ko'rsatadi.", 'Команда начинается с косой черты. «Меню» показывает все команды.', 'A command starts with a slash. The Menu shows all the commands.'),
      L3("Kafedagi menyuga o'xshaydi: taomni o'ylab topmaysiz, ro'yxatdan tanlaysiz.", 'Как меню в кафе: блюдо не придумываешь, а выбираешь из списка.', 'It’s like a café menu: you don’t invent a dish, you pick one from the list.')
    ],
    ask: L3("Chat va qoidalarni kuzating", 'Смотри на чат и правила', 'Watch the chat and the rules'),
    askDone: L3("Buyruq qiya chiziq bilan boshlanadi", 'Команда начинается с косой черты', 'A command starts with a slash')
  },
  s2: {
    eyebrow: L3('Qaysi buyruq?', 'Какая команда?', 'Which command?'),
    say: L3("Endi o'zingiz buyruq yuboring. Vazifani o'qing va kerakli buyruqni bosing. Bot nima javob berishini chatda ko'rasiz.",
      'Теперь твоя очередь отправить команду. Прочитай задание и нажми нужную команду. Что ответит бот, увидишь в чате.',
      'Now send a command yourself. Read the task and tap the right command. You’ll see the bot’s answer in the chat.'),
    ask: L3("Kerakli buyruqni bosing", 'Нажми нужную команду', 'Tap the right command'),
    askDone: L3("Buyruq qoidaga mos kelsa, bot javob beradi", 'Команда совпала с правилом — бот отвечает', 'When a command matches a rule, the bot answers'),
    rounds: [
      { q: L3("Botni boshidan ishga tushiring", 'Запусти бота с начала', 'Start the bot from the beginning'), a: 'start',
        opts: [{ k: 'noslash', t: 'start' }, { k: 'start', t: '/start' }, { k: 'stop', t: '/stop' }] },
      { q: L3("Bot qaysi buyruqlarni bilishini so'rang", 'Спроси, какие команды знает бот', 'Ask which commands the bot knows'), a: 'help',
        opts: [{ k: 'start', t: '/start' }, { k: 'noslash', t: 'help' }, { k: 'help', t: '/help' }] },
      { q: L3("Darslar qachon bo'lishini bilib oling", 'Узнай, когда занятия', 'Find out when the classes are'), a: 'jadval',
        opts: [{ k: 'jadval', t: CMD_J }, { k: 'help', t: '/help' }, { k: 'dars', t: L3('/dars', '/dars', '/dars') }] }
    ],
    no: {
      noslash: L3("Oz qoldi! Qiya chiziq yo'q, shuning uchun bot buni oddiy so'z deb o'yladi va tushunmadi. Buyruq qiya chiziq bilan boshlanadi.", 'Почти! Нет косой черты, поэтому бот принял это за обычное слово и не понял. Команда начинается с косой черты.', 'Almost! There’s no slash, so the bot took it as an ordinary word and didn’t understand. A command starts with a slash.'),
      stop: L3("Unday emas: bunday buyruq bu botning qoidalarida yo'q. Shuning uchun bot tushunmadi.", 'Не так: такой команды нет в правилах этого бота. Поэтому он не понял.', 'Not quite: this bot has no such command in its rules. That’s why it didn’t understand.'),
      dars: L3("Hechqisi yo'q! Bunday buyruq qoidalarda yo'q. Chatga qarang: bot yuborgan ro'yxatda kerakli buyruq bor.", 'Ничего страшного! Такой команды нет в правилах. Посмотри в чат: в списке, который прислал бот, есть нужная.', 'No worries! There’s no such command in the rules. Look at the chat: the right one is in the list the bot sent.'),
      start: L3("Bot boshidan salomlashdi. Lekin vazifa boshqa narsani so'rayapti.", 'Бот поздоровался с начала. Но задание просит другое.', 'The bot greeted you from the start. But the task asks for something else.'),
      help: L3("Bot buyruqlar ro'yxatini yubordi. Lekin vazifa boshqa narsani so'rayapti.", 'Бот прислал список команд. Но задание просит другое.', 'The bot sent the list of commands. But the task asks for something else.')
    },
    right: [L3("To'g'ri!", 'Верно!', 'Right!'), L3("Barakalla!", 'Молодец!', 'Well done!'), L3("Zo'r!", 'Здорово!', 'Awesome!'), L3("Ajoyib, uchala buyruq ishladi!", 'Отлично, все три команды сработали!', 'Great, all three commands worked!')]
  },
  s3: {
    eyebrow: L3('Tugmalar', 'Кнопки', 'Buttons'),
    steps: [
      L3("Har safar buyruq yozish noqulay. Shuning uchun botlarda tugmalar bor. Qarang, klaviatura o'rnida tugmalar paydo bo'ldi.",
        'Каждый раз писать команду неудобно. Поэтому у ботов есть кнопки. Смотри: вместо клавиатуры появились кнопки.',
        'Typing a command every time is awkward. That’s why bots have buttons. Look, buttons appeared in place of the keyboard.'),
      L3("Pastdagi tugmani bosish, ya'ni uning yozuvini botga yuborish degani. Narxlar tugmasini bosamiz: chatga shu so'z ketdi, bot esa narxni aytdi.",
        'Нажать кнопку внизу — значит отправить боту её надпись. Нажимаем «Цены»: в чат ушло это слово, а бот назвал цену.',
        'Tapping a button at the bottom means sending its label to the bot. We tap Prices: that word went to the chat, and the bot told us the price.'),
      L3("Ba'zi tugmalar esa xabarning tagida turadi. Ular chatga so'z yozmaydi, lekin bossangiz, bot baribir darrov javob beradi.",
        'А некоторые кнопки стоят под сообщением. Они не пишут слово в чат, но нажмёшь — и бот всё равно сразу ответит.',
        'And some buttons sit under a message. They don’t write a word in the chat, but tap one and the bot still answers right away.'),
      L3("Diqqat qiling: har bir tugma ham qoidaga bog'langan. Qoidasi bo'lmasa, tugma bosilsa ham bot hech narsani tushunmaydi.",
        'Обрати внимание: каждая кнопка тоже связана с правилом. Нет правила — бот ничего не поймёт, даже если кнопку нажали.',
        'Note that every button is tied to a rule too. With no rule, the bot understands nothing even when the button is tapped.')
    ],
    help: [
      L3("Pastda tugmalar, o'ngda qoidalar. Tugma bosilsa, uning qoidasi yonadi.", 'Внизу кнопки, справа правила. Нажали кнопку — загорается её правило.', 'The buttons are at the bottom, the rules on the right. When a button is tapped, its rule lights up.'),
      L3("Pastdagi tugma o'z yozuvini botga yuboradi. Bot esa shu so'zning qoidasini qidiradi.", 'Кнопка внизу отправляет боту свою надпись. А бот ищет правило для этого слова.', 'A button at the bottom sends its label to the bot. The bot looks for the rule for that word.'),
      L3("Lift tugmasiga o'xshaydi: 5 ni bossangiz, lift beshinchi qavatga boradi. Raqamni aytib o'tirmaysiz.", 'Как кнопка в лифте: нажал 5 — лифт едет на пятый этаж. Номер вслух говорить не надо.', 'It’s like a lift button: press 5 and the lift goes to the fifth floor. You don’t have to say the number.')
    ],
    ask: L3("Tugmalar va qoidalarni kuzating", 'Смотри на кнопки и правила', 'Watch the buttons and the rules'),
    askDone: L3("Pastdagi tugma o'z yozuvini botga yuboradi", 'Кнопка внизу отправляет боту свою надпись', 'A button at the bottom sends its label to the bot')
  },
  s4: {
    eyebrow: L3('Kerakli tugma', 'Нужная кнопка', 'The right button'),
    say: L3("Endi tugmalar bilan ishlaymiz. Vazifani o'qing va botdan kerakli javobni oling. Pastdagi tugmalar ham, Menyu ham bor.",
      'Теперь поработаем с кнопками. Прочитай задание и получи у бота нужный ответ. Есть и кнопки внизу, и «Меню».',
      'Now let’s work with buttons. Read the task and get the right answer from the bot. There are buttons at the bottom and the Menu too.'),
    ask: L3("Botdan kerakli javobni oling", 'Получи у бота нужный ответ', 'Get the right answer from the bot'),
    askDone: L3("Tugma yoki buyruq: bot qoidaga qarab javob beradi", 'Кнопка или команда: бот отвечает по правилу', 'Button or command: the bot answers by its rule'),
    rounds: [
      { q: L3("Bir oy qancha turishini bilib oling", 'Узнай, сколько стоит месяц', 'Find out how much a month costs'), a: 'narx',
        h3: L3("Narxlar tugmasini bosing.", 'Нажми кнопку «Цены».', 'Tap the Prices button.') },
      { q: L3("Darslar qaysi kunlari bo'lishini bilib oling", 'Узнай, в какие дни занятия', 'Find out which days the classes are on'), a: 'jadval',
        h3: L3("Jadval tugmasini bosing.", 'Нажми кнопку «Расписание».', 'Tap the Schedule button.') },
      { q: L3("Botni boshidan ishga tushiring", 'Запусти бота с начала', 'Start the bot from the beginning'), a: 'start',
        h3: L3("Menyu tugmasini bosing va start buyrug'ini tanlang.", 'Нажми «Меню» и выбери команду start.', 'Tap Menu and pick the start command.') }
    ],
    no: {
      jadval: L3("Bot darslar jadvalini yubordi. Vazifaga qarang: bu yerda boshqa narsa kerak.", 'Бот прислал расписание. Посмотри на задание: здесь нужно другое.', 'The bot sent the class times. Look at the task: something else is needed here.'),
      narx: L3("Bot narxni aytdi. Vazifaga qarang: bu yerda boshqa narsa kerak.", 'Бот назвал цену. Посмотри на задание: здесь нужно другое.', 'The bot told you the price. Look at the task: something else is needed here.'),
      help: L3("Bot buyruqlar ro'yxatini yubordi. Vazifaga qarang: bu yerda boshqa narsa kerak.", 'Бот прислал список команд. Посмотри на задание: здесь нужно другое.', 'The bot sent the list of commands. Look at the task: something else is needed here.'),
      start: L3("Bot boshidan salomlashdi. Vazifaga qarang: bu yerda boshqa narsa kerak.", 'Бот поздоровался с начала. Посмотри на задание: здесь нужно другое.', 'The bot greeted you from the start. Look at the task: something else is needed here.'),
      none: L3("Bu tugmaga hali qoida yozilmagan, shuning uchun bot tushunmadi. Buni birozdan keyin tuzatamiz.", 'Для этой кнопки ещё нет правила, поэтому бот не понял. Это мы скоро исправим.', 'This button has no rule yet, so the bot didn’t understand. We’ll fix that shortly.')
    },
    hints: [
      L3("Vazifani o'qing: bot nimani aytishi kerak?", 'Прочитай задание: что должен сказать бот?', 'Read the task: what should the bot say?'),
      L3("Tugmalarning yozuviga qarang. Kerakli tugma bo'lmasa, Menyu ichida buyruq bor.", 'Смотри на надписи кнопок. Если нужной кнопки нет, в «Меню» есть команда.', 'Look at the button labels. If the right button isn’t there, there’s a command in the Menu.')
    ],
    right: [L3("To'g'ri!", 'Верно!', 'Right!'), L3("Barakalla!", 'Молодец!', 'Well done!'), L3("Zo'r!", 'Здорово!', 'Awesome!'), L3("Ajoyib, hammasi joyida!", 'Отлично, всё получилось!', 'Great, it all worked!')]
  },
  s5: {
    eyebrow: L3('Javobni toping', 'Угадай ответ', 'Guess the answer'),
    say: L3("Endi qoidalarga qarab oldindan ayting: shu xabarga bot nima javob beradi?",
      'Теперь посмотри на правила и скажи заранее: что бот ответит на это сообщение?',
      'Now look at the rules and say in advance: what will the bot answer to this message?'),
    ask: L3("Qoidalarga qarang: bot nima javob beradi?", 'Смотри на правила: что ответит бот?', 'Look at the rules: what will the bot answer?'),
    askDone: L3("Bunday bot faqat qoidadagi so'zga javob beradi", 'Такой бот отвечает только на слово из правил', 'A bot like this answers only to a word in its rules'),
    rounds: [
      { msg: '/help', a: 0, opts: [SAY.help, SAY.none, SAY.jadval],
        no: [null, L3("Oz qoldi! help so'zi qoidalarda bor. Qoidaga qarang, u buyruqlar ro'yxatini yuboradi.", 'Почти! Слово help есть в правилах. Посмотри, оно присылает список команд.', 'Almost! The word help is in the rules. See, it sends the list of commands.'),
          L3("Unday emas: jadval boshqa buyruqqa javob. help qoidasiga qarang.", 'Не так: расписание — ответ на другую команду. Посмотри на правило help.', 'Not quite: the class times answer a different command. Look at the help rule.')] },
      { msg: KB_J, a: 1, opts: [SAY.narx, SAY.jadval, SAY.none],
        no: [L3("Gap shunda: narx boshqa tugmaning javobi. Shu so'zning qoidasini toping.", 'Дело в том, что цена — ответ другой кнопки. Найди правило для этого слова.', 'The thing is, the price is another button’s answer. Find the rule for this word.'), null,
          L3("Shoshilmang! Bu so'z qoidalarda bor. Qoidalarni yana bir ko'zdan kechiring.", 'Не спеши! Это слово есть в правилах. Просмотри правила ещё раз.', 'Not so fast! This word is in the rules. Look through the rules again.')] },
      { msg: L3('Robot qancha turadi?', 'Сколько стоит робот?', 'How much is a robot?'), a: 2,
        opts: [SAY.narx, L3("Robot 1 000 000 so'm turadi.", 'Робот стоит 1 000 000 сумов.', 'A robot costs 1,000,000 sum.'), SAY.none],
        no: [L3("Oz qoldi! Qoidalarda bunday so'z yo'q. Bot so'zni aynan solishtiradi: narx haqida bo'lsa ham, bu boshqa so'z.", 'Почти! Таких слов в правилах нет. Бот сравнивает слова точно: хоть это и про цену, слова другие.', 'Almost! There are no such words in the rules. The bot compares words exactly: even if it’s about price, the words are different.'),
          L3("Unday emas: bunday javob qoidalarda yozilmagan. Bot javobni o'zidan o'ylab topmaydi.", 'Не так: такого ответа нет в правилах. Бот не придумывает ответ сам.', 'Not quite: there’s no such answer in the rules. The bot doesn’t make up answers.'), null] }
    ],
    right: [L3("To'g'ri!", 'Верно!', 'Right!'), L3("Barakalla!", 'Молодец!', 'Well done!'), L3("Zo'r!", 'Здорово!', 'Awesome!'), L3("Ajoyib! Qoidada yo'q bo'lsa, bot tushunmaydi.", 'Отлично! Чего нет в правилах, бот не понимает.', 'Great! If it’s not in the rules, the bot doesn’t understand.')]
  },
  s6: {
    eyebrow: L3('Tuzatamiz', 'Чиним', 'Let’s fix it'),
    say: [
      L3("Esingizdami, Manzil tugmasi ishlamagan edi? Qani, uni yana bir bosib ko'ring.",
        'Помнишь, кнопка «Адрес» не работала? Давай нажми её ещё раз.',
        'Remember, the Address button didn’t work? Go on, tap it once more.'),
      L3("Yana tushunmadi. Chunki bu tugmaga qoida yo'q. Qaysi qoidani qo'shsak, bot manzilni aytadi?",
        'Опять не понял. Потому что для этой кнопки нет правила. Какое правило добавить, чтобы бот назвал адрес?',
        'It didn’t understand again. Because this button has no rule. Which rule should we add so the bot gives the address?'),
      L3("Qoida qo'shildi! Endi Manzil tugmasini yana bosing.",
        'Правило добавлено! Теперь снова нажми «Адрес».',
        'The rule is added! Now tap Address again.')
    ],
    ask0: L3("Manzil tugmasini bosing", 'Нажми кнопку «Адрес»', 'Tap the Address button'),
    ask1: L3("Qaysi qoidani qo'shamiz?", 'Какое правило добавим?', 'Which rule shall we add?'),
    ask2: L3("Manzil tugmasini yana bosing", 'Снова нажми «Адрес»', 'Tap Address again'),
    askDone: L3("Yangi qoida — yangi javob", 'Новое правило — новый ответ', 'A new rule, a new answer'),
    opts: [
      { k: 'cmd', on: L3('/manzil', '/manzil', '/manzil'), say: SAY.manzil },
      { k: 'ok', on: KB_M, say: SAY.manzil },
      { k: 'price', on: KB_M, say: SAY.narx }
    ],
    noKb: L3("Gap shunda: bu boshqa tugma. Bizga ishlamay qolgan Manzil tugmasi kerak, u pastda o'ngda.", 'Дело в том, что это другая кнопка. Нам нужна кнопка «Адрес», которая не работала, она внизу справа.', 'The thing is, that’s a different button. We need the Address button that didn’t work; it’s at the bottom right.'),
    no: {
      cmd: L3("Oz qoldi! Bu qoida qiya chiziqli buyruq uchun. Tugma esa o'z yozuvini qiya chiziqsiz yuboradi.", 'Почти! Это правило для команды с косой чертой. А кнопка отправляет свою надпись без косой черты.', 'Almost! This rule is for a slash command. The button sends its label without a slash.'),
      price: L3("Oz qoldi! So'z to'g'ri, lekin javob narx haqida. Manzil so'ralganda manzil kerak.", 'Почти! Слово верное, но ответ про цену. Когда спрашивают адрес, нужен адрес.', 'Almost! The word is right, but the answer is about the price. When someone asks for the address, they need the address.')
    },
    right: L3("Ishladi! Tugma o'z so'zini yubordi, bot yangi qoidani topdi va manzilni aytdi.", 'Работает! Кнопка отправила своё слово, бот нашёл новое правило и назвал адрес.', 'It works! The button sent its word, the bot found the new rule and gave the address.')
  },
  s7: {
    eyebrow: L3('Sinov', 'Проверка', 'Check'),
    say: L3("Qani, o'zingizni sinab ko'ring: bu gap to'g'rimi yoki noto'g'rimi?",
      'Ну-ка, проверь себя: это верно или неверно?',
      'Let’s test yourself: is this true or false?'),
    ask: L3("Gap to'g'rimi?", 'Это верно?', 'Is this true?'),
    askDone: L3("Bot qoidalar bo'yicha ishlaydi", 'Бот работает по правилам', 'A bot works by its rules'),
    rounds: [
      { q: L3("Robot klubi boti faqat qoidasida bor so'zlarga javob beradi", 'Бот Робот-клуба отвечает только на слова из своих правил', 'The Robot Club bot answers only to words in its rules'), a: 't',
        no: L3("Aslida to'g'ri: qoidada yo'q so'zga bot «tushunmadim» deydi.", 'На самом деле верно: на слово не из правил бот говорит «не понял».', 'Actually it’s true: to a word not in the rules, the bot says “didn’t understand”.') },
      { q: L3("/start va start bot uchun bir xil", '/start и start для бота одно и то же', '/start and start are the same for a bot'), a: 'f',
        no: L3("Hechqisi yo'q! Qiya chiziqsiz start oddiy so'z bo'lib qoladi va bot uni tushunmaydi.", 'Ничего страшного! Без косой черты start — обычное слово, и бот его не поймёт.', 'No worries! Without the slash, start is just an ordinary word, and the bot won’t understand it.') },
      { q: L3("Menyu tugmasi botning buyruqlar ro'yxatini ochadi", 'Кнопка «Меню» открывает список команд бота', 'The Menu button opens the bot’s list of commands'), a: 't',
        no: L3("Aslida to'g'ri: Menyu bossangiz, buyruqlar ro'yxati ochiladi.", 'На самом деле верно: нажмёшь «Меню» — откроется список команд.', 'Actually it’s true: tap Menu and the list of commands opens.') },
      { q: L3("Robot klubi boti har qanday savolga o'zi javob o'ylab topadi", 'Бот Робот-клуба сам придумывает ответ на любой вопрос', 'The Robot Club bot makes up an answer to any question by itself'), a: 'f',
        no: L3("Unday emas: bu bot javobni o'ylab topmaydi, faqat qoidadagi javobni yuboradi.", 'Не так: этот бот ответы не придумывает, а присылает ответ из правила.', 'Not quite: this bot doesn’t make up answers; it only sends the answer from a rule.') }
    ],
    right: [L3("To'g'ri!", 'Верно!', 'Right!'), L3("Barakalla!", 'Молодец!', 'Well done!'), L3("Zo'r!", 'Здорово!', 'Awesome!'), L3("Ajoyib, hammasini topdingiz!", 'Отлично, все ответы верные!', 'Great, you got them all!')]
  },
  e2: {
    eyebrow: L3('Xulosa', 'Вывод', 'Summary'),
    say: [
      { k: 'rule', text: L3("Dars boshidagi savolni eslaysizmi? Men bot aqlli, har qanday so'zni tushunadi degan edim. Endi bilamiz: unday emas. Bunday bot faqat qoidasida bor so'zni tushunadi. Qoida yo'q bo'lsa, «tushunmadim» deydi.",
        'Помнишь вопрос из начала урока? Я говорил, что бот умный и понимает любые слова. Теперь мы знаем: это не так. Такой бот понимает только слово из своих правил. Нет правила — он говорит «не понял».',
        'Remember the question from the start of the lesson? I said the bot was smart and understood any words. Now we know that’s not true. A bot like this understands only a word in its rules. If there’s no rule, it says “didn’t understand”.') },
      { k: 'cmd', text: L3("Buyruq qiya chiziq bilan boshlanadi, Menyu esa barcha buyruqlarni ko'rsatadi.",
        'Команда начинается с косой черты, а «Меню» показывает все команды.',
        'A command starts with a slash, and the Menu shows all the commands.') },
      { k: 'btn', text: L3("Pastdagi tugma o'z yozuvini botga yuboradi. Unga ham qoida kerak: Manzil tugmasini shunday tuzatdik.",
        'Кнопка внизу отправляет боту свою надпись. Ей тоже нужно правило: так мы починили кнопку «Адрес».',
        'A button at the bottom sends its label to the bot. It needs a rule too: that’s how we fixed the Address button.') },
      { k: 'next', text: L3("Bot aqlli ko'rinadi, chunki qoidalarini odam yaxshi yozgan. Keyingi darsda esa o'z botimizni yaratamiz!",
        'Бот кажется умным, потому что человек хорошо написал его правила. А на следующем уроке мы создадим своего бота!',
        'A bot seems smart because a person wrote its rules well. And in the next lesson, we’ll create our own bot!') }
    ],
    roles: {
      rule: L3("Qoidada yo'q — «tushunmadim»", 'Нет в правилах — «не понял»', 'Not in the rules: “didn’t understand”'),
      cmd: L3("Buyruq: /start, /help", 'Команда: /start, /help', 'A command: /start, /help'),
      btn: L3("Tugma o'z yozuvini yuboradi", 'Кнопка отправляет свою надпись', 'A button sends its label'),
      next: L3("Qoidalarni odam yozadi", 'Правила пишет человек', 'A person writes the rules')
    },
    ask: L3("Bugun nimani bilib oldik", 'Что мы сегодня узнали', 'What we learned today')
  }
};
