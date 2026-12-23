// Тексты урока 2, часть 1 «BotFather: создаём своего бота» (15.12.2026). Решение — docs/resheniya-tg/urok-02/reshenie.md.
// Сообщения BotFather — по-английски, как в настоящем Telegram, под ними перевод (tr). Узбекский первым, апостроф ASCII.

const FATHER = {
  name: 'BotFather', ini: 'BF', col: '#3390EC', verified: true, uname: '@BotFather',
  about: L3("Botlarni yaratadigan va boshqaradigan rasmiy bot.", 'Официальный бот, который создаёт ботов и управляет ими.', 'The official bot that creates and manages bots.')
};
// Слова BotFather (сверены с настоящим, 2025); tr — перевод под сообщением.
const F = {
  start: { text: "I can help you create and manage Telegram bots.\n\nYou can control me by sending these commands:\n\n/newbot - create a new bot\n/mybots - edit your bots\n\nEdit Bots\n/setname - change a bot's name\n/setdescription - change bot description\n/setabouttext - change bot about info\n/setuserpic - change bot profile photo\n/setcommands - change the list of commands",
    tr: L3("Men botlar yaratishga va ularni boshqarishga yordam beraman. Yangi bot uchun newbot buyrug'i.", 'Я помогаю создавать ботов и управлять ими. Новый бот — команда newbot.', '') },
  name: { text: "Alright, a new bot. How are we going to call it? Please choose a name for your bot.",
    tr: L3("Yaxshi, yangi bot. Uni nima deb ataymiz? Botga nom tanlang.", 'Хорошо, новый бот. Как его назовём? Выбери имя для бота.', '') },
  uname: { text: "Good. Now let's choose a username for your bot. It must end in `bot`. Like this, for example: TetrisBot or tetris_bot.",
    tr: L3("Endi username tanlang. U «bot» bilan tugashi shart, masalan: TetrisBot yoki tetris_bot.", 'Теперь выбери username. Он должен заканчиваться на «bot», например: TetrisBot или tetris_bot.', '') },
  end: { text: "Sorry, the username must end in 'bot'. E.g. 'Tetris_bot' or 'Tetrisbot'",
    tr: L3("Username «bot» bilan tugashi kerak.", 'Username должен заканчиваться на «bot».', '') },
  bad: { text: "Sorry, this username is invalid.",
    tr: L3("Bunday username bo'lmaydi.", 'Такой username нельзя.', '') },
  taken: { text: "Sorry, this username is already taken. Please try something different.",
    tr: L3("Bu username band. Boshqasini o'ylab toping.", 'Этот username занят. Придумай другой.', '') },
  done: { text: "Done! Congratulations on your new bot. You will find it at t.me/{u}.\n\nUse this token to access the HTTP API:\n{t}\nKeep your token secure and store it safely, it can be used by anyone to control your bot.",
    tr: L3("Tayyor! Yangi bot bilan tabriklaymiz. Mana uning tokeni. Tokenni sir saqlang: uni bilgan har kim botingizni boshqara oladi.", 'Готово! Поздравляем с новым ботом. Вот его токен. Храни токен в секрете: кто его знает, тот может управлять ботом.', '') },
  pickRevoke: { text: "Choose a bot to generate a new token.",
    tr: L3("Yangi token kerak bo'lgan botni tanlang.", 'Выбери бота, которому нужен новый токен.', '') },
  revoke: { text: "Your token was replaced with a new one. You can use this token to access HTTP API:\n{t}",
    tr: L3("Eski token o'chirildi. Mana yangisi.", 'Старый токен отключён. Вот новый.', '') }
};
// Английскому уроку перевод не нужен: tr с пустым en не показывается (сообщения BotFather и так по-английски).
const KODI_TOKEN = '7412589630:AAHq3mZtW8vLpK2nRx9sYdF5uCe1bGkXq';
const KODI_TOKEN2 = '7412589630:AAFw7uJpQ4zNcV6hTk2mLs8rYbD3eHnPa';

// Поиск «BotFather»: настоящий и поддельные (s2, s3).
const FAKES = {
  real: { k: 'real', name: 'BotFather', uname: '@BotFather', ini: 'BF', col: '#3390EC', verified: true, sub: L3('bot', 'бот', 'bot') },
  rr: { k: 'rr', name: 'BotFather', uname: '@BotFatherr', ini: 'BF', col: '#5BA7E8', sub: L3('bot', 'бот', 'bot') },
  pro: { k: 'pro', name: 'BotFather Pro', uname: '@BotFatherPro_bot', ini: 'BP', col: '#7B5CD6', sub: L3('bot', 'бот', 'bot') },
  uz: { k: 'uz', name: 'Bot Father UZ', uname: '@BotFather_uz_bot', ini: 'BF', col: '#12A150', sub: L3('bot', 'бот', 'bot') },
  off: { k: 'off', name: 'BotFather Official', uname: '@official_botfather_bot', ini: 'BO', col: '#E5484D', sub: L3('bot', 'бот', 'bot') }
};

const UI = {
  done: L3('Tayyor', 'Готово', 'Done'),
  finish: L3('Darsni tugatish', 'Завершить урок', 'Finish the lesson'),
  nextLesson: L3('Keyingi dars', 'Следующий урок', 'Next lesson'),
  next: L3("Botning tashqi ko'rinishi", 'Внешний вид бота', 'How your bot looks'),
  botSub: L3('bot', 'бот', 'bot'),
  aboutT: L3('Bu bot nima qila oladi?', 'Что умеет этот бот?', 'What can this bot do?'),
  aboutL: L3('tavsif', 'описание', 'description'),
  unameL: L3('username', 'имя пользователя', 'username'),
  menuBtn: L3('Menyu', 'Меню', 'Menu'),
  msgPh: L3('Xabar', 'Сообщение', 'Message'),
  noMsgs: L3("Hali xabar yo'q", 'Сообщений пока нет', 'No messages yet'),
  searchRes: L3('Qidiruv natijalari', 'Результаты поиска', 'Search results'),
  phName: L3('Bot nomi', 'Имя бота', 'Bot name'),
  phUname: L3('username …bot', 'username …bot', 'username …bot'),
  token: L3('Token', 'Токен', 'Token'),
  tokenOk: L3("faqat sizda", 'только у тебя', 'only you have it'),
  tokenLeak: L3("chatga tushib qoldi", 'попал в чат', 'leaked into a chat'),
  tokenNew: L3("yangi kalit", 'новый ключ', 'a new key'),
  tokenOld: L3("ishlamaydi", 'не работает', 'doesn’t work'),
  shot: L3('skrinshot', 'скриншот', 'screenshot'),
  goal: L3('Vaziyat', 'Ситуация', 'Situation'),
  ifL: L3('agar', 'если', 'if')
};

const C = {
  s1: {
    eyebrow: L3('Kirish', 'Начало', 'Start'),
    say: [
      L3("Robot klubimizga ham bot kerak: jadval va narxlarni aytsin. Faqat bir muammo bor. Menimcha, o'z botingizni qilish uchun dasturchi bo'lish va uzoq kod yozish kerak. Siz nima deb o'ylaysiz? Keling, oldin BotFather degan botni ochamiz. START tugmasini bosing.",
        'Нашему Робот-клубу тоже нужен бот: пусть называет расписание и цены. Только есть проблема. Мне кажется, чтобы сделать своего бота, надо быть программистом и долго писать код. Как думаешь? Давай сначала откроем бота BotFather. Нажми START.',
        'Our Robot Club needs a bot too, to tell people the class times and prices. There’s just one problem. I think you have to be a programmer and write code for ages to make your own bot. What do you think? Let’s open a bot called BotFather first. Tap START.'),
      L3("Qarang, bu ham bot! U boshqa botlarni yaratadi. BotFather, ya'ni botlarning otasi degani. Rostdan ham kod kerakmi? Dars oxirida bilib olamiz.",
        'Смотри, это тоже бот! Он создаёт других ботов. BotFather — значит «отец ботов». Правда ли нужен код? Узнаем в конце урока.',
        'Look, this is a bot too! It creates other bots. BotFather means “the father of bots”. Do we really need code? We’ll find out at the end of the lesson.')
    ],
    ask: L3("BotFather chatida START tugmasini bosing", 'Нажми START в чате BotFather', 'Tap START in the BotFather chat'),
    askDone: L3("Topishmoq: bot qilish uchun kod kerakmi?", 'Загадка: нужен ли код, чтобы сделать бота?', 'Riddle: do you need code to make a bot?')
  },
  s2: {
    eyebrow: L3('Haqiqiy BotFather', 'Настоящий BotFather', 'The real BotFather'),
    steps: [
      L3("Telegram qidiruviga BotFather deb yozsak, bir nechta bot chiqadi. Ularning faqat bittasi haqiqiy. Qanday topamiz?",
        'Если написать в поиске Telegram «BotFather», найдётся несколько ботов. Настоящий только один. Как его найти?',
        'If we search Telegram for BotFather, several bots come up. Only one of them is real. How do we find it?'),
      L3("Birinchi belgi: nomi yonida ko'k galochka. Bu Telegram'ning o'zi tasdiqlagan degani.",
        'Первая примета: синяя галочка рядом с именем. Значит, его подтвердил сам Telegram.',
        'The first sign: a blue check mark next to the name. It means Telegram itself has verified it.'),
      L3("Ikkinchisi: username aynan BotFather, ortiqcha harf va qo'shimchasiz. Diqqat qiling: oxirida bot yo'q, chunki bu Telegram'ning o'z boti. Bu istisno: odatda botning username'i bot bilan tugaydi, sizniki ham shunday bo'ladi.",
        'Вторая: username ровно BotFather, без лишних букв и добавок. Обрати внимание: «bot» в конце нет — это собственный бот Telegram. Это исключение: обычно username бота заканчивается на bot, и у твоего будет так же.',
        'The second: the username is exactly BotFather, with no extra letters or additions. Notice there’s no “bot” at the end, because it’s Telegram’s own bot. It’s an exception: usually a bot’s username ends in bot, and yours will too.'),
      L3("Qolganlari soxta. Ular tokeningizni o'g'irlab, botingizni boshqarib olishi mumkin. Shuning uchun faqat galochkali BotFather'ga yozamiz.",
        'Остальные — подделки. Они могут украсть токен и начать управлять твоим ботом. Поэтому пишем только BotFather с галочкой.',
        'The rest are fakes. They could steal your token and start controlling your bot. So we only write to the BotFather with the check mark.')
    ],
    help: [
      L3("Qidiruv natijalariga qarang: Kodi gapirgan qator yonadi.", 'Смотри на результаты поиска: загорается строка, о которой говорит Коди.', 'Look at the search results: the row Kodi talks about lights up.'),
      L3("Haqiqiy BotFather: ko'k galochka va username aynan BotFather.", 'Настоящий BotFather: синяя галочка и username ровно BotFather.', 'The real BotFather: a blue check mark and the username exactly BotFather.'),
      L3("Pul banknotiga o'xshaydi: haqiqiysida maxsus belgi bor, soxtasida yo'q.", 'Как с купюрой: на настоящей есть особый знак, на подделке — нет.', 'It’s like a banknote: the real one has a special mark, the fake doesn’t.')
    ],
    ask: L3("Qidiruv natijalarini kuzating", 'Смотри на результаты поиска', 'Watch the search results'),
    askDone: L3("Haqiqiysida ko'k galochka bor", 'У настоящего — синяя галочка', 'The real one has a blue check mark')
  },
  s3: {
    eyebrow: L3('Qaysi biri?', 'Который?', 'Which one?'),
    say: L3("Endi o'zingiz toping. Har safar ro'yxatda faqat bitta haqiqiy BotFather bor. Uni bosing.",
      'Теперь твоя очередь. В каждом списке только один настоящий BotFather. Нажми на него.',
      'Now find it yourself. Each list has only one real BotFather. Tap it.'),
    ask: L3("Haqiqiy BotFather'ni bosing", 'Нажми на настоящий BotFather', 'Tap the real BotFather'),
    askDone: L3("Galochka va aynan BotFather", 'Галочка и ровно BotFather', 'A check mark and exactly BotFather'),
    rounds: [{ items: ['rr', 'real', 'pro'] }, { items: ['uz', 'off', 'real'] }, { items: ['real', 'rr', 'uz'] }],
    no: {
      rr: L3("Diqqat qiling: username oxirida ortiqcha r harfi bor, galochka ham yo'q. Bu soxta.", 'Обрати внимание: в конце username лишняя буква r, и галочки нет. Это подделка.', 'Look closely: there’s an extra r at the end of the username, and no check mark. It’s a fake.'),
      pro: L3("Unday emas: nomiga Pro qo'shilgan, galochka yo'q. Bu soxta.", 'Не так: к имени добавили Pro, галочки нет. Это подделка.', 'Not quite: Pro was added to the name, and there’s no check mark. It’s a fake.'),
      uz: L3("Gap shunda: galochka yo'q, username ham boshqacha. Bu soxta.", 'Дело в том, что галочки нет, и username другой. Это подделка.', 'The thing is, there’s no check mark and the username is different. It’s a fake.'),
      off: L3("Oz qoldi! Nomida «Official» deb yozilgan, lekin galochka yo'q. Rasmiylikni so'z emas, galochka ko'rsatadi.", 'Почти! В имени написано «Official», но галочки нет. Настоящего показывает галочка, а не слово.', 'Almost! The name says “Official”, but there’s no check mark. The check mark proves it’s real, not a word.')
    },
    right: [L3("To'g'ri!", 'Верно!', 'Right!'), L3("Barakalla!", 'Молодец!', 'Well done!'), L3("Ajoyib, soxtasiga aldanmadingiz!", 'Отлично, подделка тебя не обманула!', 'Great, the fakes didn’t fool you!')]
  },
  s4: {
    eyebrow: L3('Yangi bot', 'Новый бот', 'A new bot'),
    steps: [
      L3("Endi Robot klubi uchun bot yaratamiz. BotFather'ga newbot, ya'ni «yangi bot» buyrug'ini yuboramiz.",
        'Теперь создадим бота для Робот-клуба. Отправляем BotFather команду newbot — «новый бот».',
        'Now let’s create a bot for the Robot Club. We send BotFather the newbot command.'),
      L3("BotFather nom so'radi. Nom, ya'ni chat tepasida ko'rinadigan ism degani. Unda bo'sh joy va istalgan harflar bo'lishi mumkin.",
        'BotFather спросил имя. Имя — это то, что видно вверху чата. В нём могут быть пробелы и любые буквы.',
        'BotFather asked for a name. The name is what shows at the top of the chat. It can have spaces and any letters.'),
      L3("Endi username so'radi. Username, ya'ni botning manzili degani. RobotKlubiUz deb yozib ko'ramiz.",
        'Теперь он спросил username. Username — это адрес бота. Попробуем написать RobotKlubiUz.',
        'Now it asks for a username. The username is the bot’s address. Let’s try RobotKlubiUz.'),
      L3("BotFather rad etdi: username bot bilan tugashi shart. Oxiriga pastki chiziq va bot qo'shamiz: RobotKlubiUz_bot.",
        'BotFather отказал: username обязан заканчиваться на bot. Добавляем в конец подчёркивание и bot: RobotKlubiUz_bot.',
        'BotFather said no: the username must end in bot. Let’s add an underscore and bot at the end: RobotKlubiUz_bot.'),
      L3("Tayyor! Bot yaratildi. Pastdagi uzun qator esa token. Bu juda muhim narsa, uni birozdan keyin o'rganamiz.",
        'Готово! Бот создан. А длинная строка внизу — токен. Это очень важная вещь, разберём её чуть позже.',
        'Done! The bot is created. The long line at the bottom is the token. It’s very important, and we’ll look at it shortly.')
    ],
    help: [
      L3("Chatda siz va BotFather navbat bilan yozasiz: u so'raydi, siz javob berasiz.", 'В чате ты и BotFather пишете по очереди: он спрашивает, ты отвечаешь.', 'In the chat you and BotFather take turns: it asks, you answer.'),
      L3("Nom istalgan bo'lishi mumkin. Username esa manzil, oxiri bot bilan tugaydi.", 'Имя — любое. Username — адрес, заканчивается на bot.', 'The name can be anything. The username is the address and ends in bot.'),
      L3("Telefon raqam olishga o'xshaydi: raqamni boshqa odam band qilgan bo'lsa, boshqasini tanlaysiz.", 'Как с номером телефона: если номер занят, выбираешь другой.', 'It’s like getting a phone number: if the number is taken, you pick another.')
    ],
    ask: L3("BotFather bilan suhbatni kuzating", 'Смотри на разговор с BotFather', 'Watch the chat with BotFather'),
    askDone: L3("Nom, username, token", 'Имя, username, токен', 'Name, username, token')
  },
  s5: {
    eyebrow: L3('Username', 'Username', 'Username'),
    say: L3("Qaysi username'ni BotFather qabul qiladi? Tanlang: u BotFather'ga ketadi va javobini ko'rasiz.",
      'Какой username примет BotFather? Выбери: он уйдёт BotFather, и ты увидишь ответ.',
      'Which username will BotFather accept? Choose one: it goes to BotFather, and you’ll see the answer.'),
    ask: L3("BotFather qabul qiladigan username'ni tanlang", 'Выбери username, который примет BotFather', 'Pick a username BotFather will accept'),
    askDone: L3("Lotin harflari, raqam, _ va oxirida bot", 'Латиница, цифры, _ и bot в конце', 'Latin letters, digits, _ and bot at the end'),
    rounds: [
      { opts: [{ k: 'end', u: 'robotklub' }, { k: 'space', u: 'robot klub bot' }, { k: 'ok', u: 'RobotKlubiUz_bot' }] },
      { opts: [{ k: 'ok', u: 'KodiQuiz2026_bot' }, { k: 'dash', u: 'kodi-quiz-bot' }, { k: 'end', u: 'kodi_quiz' }] },
      { opts: [{ k: 'taken', u: 'robot_bot' }, { k: 'cyr', u: L3('робот_bot', 'робот_bot', 'робот_bot') }, { k: 'ok', u: 'Super_robot_bot' }] }
    ],
    no: {
      end: L3("BotFather rad etdi: username oxirida bot yo'q.", 'BotFather отказал: в конце username нет bot.', 'BotFather said no: the username doesn’t end in bot.'),
      space: L3("Gap shunda: username'da bo'sh joy bo'lmaydi. So'zlarni pastki chiziq bilan ulaymiz.", 'Дело в том, что в username не бывает пробелов. Слова соединяют подчёркиванием.', 'The thing is, a username can’t have spaces. Words are joined with an underscore.'),
      dash: L3("Unday emas: chiziqcha bo'lmaydi. Faqat lotin harflari, raqam va pastki chiziq.", 'Не так: дефис нельзя. Только латинские буквы, цифры и подчёркивание.', 'Not quite: hyphens aren’t allowed. Only Latin letters, digits and underscores.'),
      cyr: L3("Gap shunda: username faqat lotin harflari bilan yoziladi.", 'Дело в том, что username пишется только латинскими буквами.', 'The thing is, a username is written in Latin letters only.'),
      taken: L3("Oz qoldi! Qoidaga mos, lekin bu username'ni kimdir allaqachon olgan.", 'Почти! По правилам подходит, но этот username кто-то уже занял.', 'Almost! It follows the rules, but someone has already taken this username.')
    },
    right: [L3("To'g'ri! BotFather qabul qildi.", 'Верно! BotFather принял.', 'Right! BotFather accepted it.'), L3("Barakalla!", 'Молодец!', 'Well done!'), L3("Ajoyib, endi username qoidasini bilasiz!", 'Отлично, теперь ты знаешь правило username!', 'Great, now you know the username rule!')]
  },
  s6: {
    eyebrow: L3("O'z botingiz", 'Свой бот', 'Your own bot'),
    say: [
      L3("Endi navbat sizga! O'z botingizni yarating. BotFather nom so'rayapti: botingizga ism o'ylab toping va pastdagi maydonga yozing.",
        'Теперь твоя очередь! Создай своего бота. BotFather спрашивает имя: придумай имя бота и напиши его в поле внизу.',
        'Now it’s your turn! Create your own bot. BotFather is asking for a name: think of a name for your bot and type it in the field below.'),
      L3("Zo'r nom! Endi username o'ylab toping. Esingizda bo'lsin: lotin harflari, raqam, pastki chiziq va oxirida bot. Username'ni hamma ko'radi, shuning uchun unda ismingiz, familiyangiz, maktabingiz va tug'ilgan yilingiz bo'lmasin.",
        'Отличное имя! Теперь придумай username. Помни: латинские буквы, цифры, подчёркивание и bot в конце. Username видят все, поэтому в нём не должно быть твоего имени, фамилии, школы и года рождения.',
        'Great name! Now think of a username. Remember: Latin letters, digits, underscores and bot at the end. Everyone can see the username, so it mustn’t have your name, surname, school or birth year.')
    ],
    no: {
      end: L3("BotFather rad etdi: username bot bilan tugashi kerak. Oxiriga bot qo'shing.", 'BotFather отказал: username должен заканчиваться на bot. Добавь bot в конец.', 'BotFather said no: the username must end in bot. Add bot at the end.'),
      bad: L3("BotFather qabul qilmadi. Tekshiring: faqat lotin harflari, raqam va pastki chiziq, bo'sh joysiz.", 'BotFather не принял. Проверь: только латинские буквы, цифры и подчёркивание, без пробелов.', 'BotFather didn’t accept it. Check: only Latin letters, digits and underscores, no spaces.'),
      len: L3("BotFather qabul qilmadi: username juda qisqa. Kamida beshta belgi bo'lsin.", 'BotFather не принял: username слишком короткий. Нужно хотя бы пять знаков.', 'BotFather didn’t accept it: the username is too short. It needs at least five characters.'),
      long: L3("BotFather qabul qilmadi: username juda uzun. Ko'pi bilan 32 ta belgi bo'lsin.", 'BotFather не принял: username слишком длинный. Можно не больше 32 знаков.', 'BotFather didn’t accept it: the username is too long. It can have at most 32 characters.'),
      first: L3("BotFather qabul qilmadi: username harf bilan boshlanishi kerak, raqam yoki pastki chiziq bilan emas.", 'BotFather не принял: username должен начинаться с буквы, а не с цифры или подчёркивания.', 'BotFather didn’t accept it: a username must start with a letter, not a digit or underscore.'),
      taken: L3("Bu username band ekan. Boshqasini o'ylab toping: masalan, oxiridagi bot so'zidan oldin helper yoki club so'zini qo'shing.", 'Этот username занят. Придумай другой: например, вставь слово helper или club перед bot в конце.', 'That username is taken. Think of another: for example, put the word helper or club right before bot at the end.')
    },
    hints: [
      L3("Username oxiriga qarang: bot bilan tugayaptimi?", 'Посмотри на конец username: он заканчивается на bot?', 'Look at the end of the username: does it end in bot?'),
      L3("Faqat lotin harflari, raqam va pastki chiziq ishlatiladi. Bo'sh joy va chiziqcha bo'lmaydi.", 'Только латинские буквы, цифры и подчёркивание. Без пробелов и дефисов.', 'Only Latin letters, digits and underscores. No spaces or hyphens.'),
      L3("Shu ko'rinishda yozing: harflar, keyin pastki chiziq, oxirida bot. Masalan: RoboFan_bot. O'zingiznikini o'ylab toping.", 'Пиши так: буквы, потом подчёркивание, в конце bot. Например: RoboFan_bot. Придумай свой.', 'Write it like this: letters, then an underscore, then bot at the end. For example: RoboFan_bot. Make up your own.')
    ],
    askName: L3("Botingiz nomini yozing va yuboring", 'Напиши имя бота и отправь', 'Type your bot’s name and send it'),
    askUname: L3("Botingiz username'ini yozing va yuboring", 'Напиши username бота и отправь', 'Type your bot’s username and send it'),
    askDone: L3("Botingiz tayyor!", 'Твой бот готов!', 'Your bot is ready!'),
    right: L3("Voy, botingiz tayyor! BotFather sizni tabrikladi va token berdi. Tokenni hozircha hech kimga ko'rsatmang.", 'Ура, твой бот готов! BotFather поздравил тебя и дал токен. Пока никому токен не показывай.', 'Wow, your bot is ready! BotFather congratulated you and gave you a token. Don’t show the token to anyone for now.')
  },
  s6s: {
    eyebrow: L3('Xavfsiz bot', 'Безопасный бот', 'A safe bot'),
    say: L3("Botingiz tayyor! Endi muhim gap. Botni hamma ko'radi: nomini, username'ini, tavsifini va rasmini. Shuning uchun uchta qoida bor. Birinchisi: Telegram akkauntini kattalar bilan birga ochamiz. Ikkinchisi: botda ismingiz, familiyangiz, maktabingiz, telefoningiz va manzilingiz bo'lmaydi. Uchinchisi: botga oyingizga ko'rsatishdan uyalmaydigan narsanigina yozamiz.",
      'Твой бот готов! Теперь важное. Бота видят все: его имя, username, описание и картинку. Поэтому есть три правила. Первое: аккаунт Telegram заводим вместе со взрослым. Второе: в боте нет твоего имени, фамилии, школы, телефона и адреса. Третье: пишем в бота только то, что не стыдно показать маме.',
      'Your bot is ready! Now something important. Everyone can see a bot: its name, username, description and picture. So there are three rules. One: we set up the Telegram account together with an adult. Two: the bot has no name, surname, school, phone number or address of yours. Three: we only put in the bot what we’d happily show our mum.'),
    ask: L3("Qaysi biri xavfsiz? Tanlang", 'Что из этого безопасно? Выбери', 'Which one is safe? Choose'),
    askDone: L3("Botda shaxsiy ma'lumot yo'q", 'В боте нет личных данных', 'The bot has no personal data'),
    rules: [
      L3("Akkaunt kattalar bilan birga ochiladi", 'Аккаунт заводим со взрослым', 'Set up the account with an adult'),
      L3("Ism, maktab, telefon, manzil yozilmaydi", 'Без имени, школы, телефона и адреса', 'No name, school, phone or address'),
      L3("Botni hamma ko'radi", 'Бота видят все', 'Everyone can see the bot')
    ],
    rounds: [
      { q: L3("Botingizga username tanlang", 'Выбери username для бота', 'Pick a username for your bot'), a: 2,
        opts: ['Lola_Karimova_bot', 'Maktab45_Lola_bot', 'RoboFan_bot'],
        no: [L3("Unday emas: bu yerda ism va familiya bor. Username'ni hamma ko'radi va qidiruvda topadi.", 'Не так: тут имя и фамилия. Username видят все и находят через поиск.', 'Not quite: this has a first name and a surname. Everyone sees a username and can find it in search.'),
          L3("Oz qoldi! Bu yerda maktab raqami va ism bor. Shunda sizni osongina topishadi.", 'Почти! Тут номер школы и имя. По ним тебя легко найти.', 'Almost! This has a school number and a name. That makes you easy to find.')] },
      { q: L3("Bot tavsifiga qaysi gap mos?", 'Какая фраза подойдёт для описания бота?', 'Which line fits the bot’s description?'), a: 0,
        opts: [L3("Robotlar haqida qiziq faktlar", 'Интересные факты о роботах', 'Fun facts about robots'), L3("Men Lola, 45-maktabda o'qiyman", 'Я Лола, учусь в школе № 45', 'I’m Lola, I go to School 45'), L3("Menga yozing: 90 123 45 67", 'Пиши мне: 90 123 45 67', 'Write to me: 90 123 45 67')],
        no: [null, L3("Shoshilmang! Tavsifni hamma o'qiydi: unda ism va maktab bo'lmaydi.", 'Не спеши! Описание читают все: в нём не бывает имени и школы.', 'Not so fast! Everyone reads the description: it never has your name or school.'),
          L3("Gap shunda: telefon raqamini begonalar ham ko'radi. Uni botga yozmaymiz.", 'Дело в том, что номер телефона увидят и чужие люди. Его в бота не пишем.', 'The thing is, strangers would see the phone number too. We don’t put it in the bot.')] },
      { q: L3("Bot uchun Telegram akkaunti kerak. Nima qilasiz?", 'Для бота нужен аккаунт Telegram. Что сделаешь?', 'You need a Telegram account for the bot. What do you do?'), a: 1,
        opts: [L3("Yoshimni kattaroq qilib yozaman", 'Напишу, что я старше', 'I say I’m older than I am'), L3("Ota-onam yoki ustozim bilan birga ochaman", 'Заведу вместе с родителями или учителем', 'I set it up with a parent or teacher'), L3("Begona odamning raqami bilan ochaman", 'Заведу на номер чужого человека', 'I use a stranger’s phone number')],
        no: [L3("Unday emas: yoshni yolg'on yozmaymiz. Akkauntni kattalar bilan birga ochamiz.", 'Не так: возраст не обманываем. Аккаунт заводим вместе со взрослым.', 'Not quite: we don’t lie about our age. We set up the account together with an adult.'),
          null,
          L3("Hechqisi yo'q, lekin begona raqam bo'lmaydi: akkaunt o'sha odamniki bo'lib qoladi. Kattalar bilan birga ochamiz.", 'Ничего страшного, но чужой номер нельзя: аккаунт станет того человека. Заводим со взрослым.', 'No worries, but not a stranger’s number: the account would be theirs. We set it up with an adult.')] }
    ],
    right: [L3("To'g'ri!", 'Верно!', 'Right!'), L3("Barakalla!", 'Отлично!', 'Well done!'), L3("Ajoyib, botingiz xavfsiz!", 'Отлично, бот в безопасности!', 'Great, your bot is safe!')]
  },
  s7: {
    eyebrow: L3('Token', 'Токен', 'Token'),
    steps: [
      L3("Token, ya'ni botning kaliti degani. Kimda token bo'lsa, o'sha botni boshqara oladi: uning nomidan xabar yozadi va sozlamalarini o'zgartiradi.",
        'Токен — это ключ от бота. У кого токен, тот и управляет ботом: пишет от его имени и меняет настройки.',
        'A token is the key to your bot. Whoever has the token controls the bot: they can write as the bot and change its settings.'),
      L3("Shuning uchun tokenni do'stlarga ham, notanish botlarga ham bermaymiz. Faqat bir marta, keyingi darslarda, kattalar bilan birga uni o'zimiz tanlagan konstruktorga beramiz. Skrinshot yuborsangiz, token qatorini bo'yab yashiring.",
        'Поэтому токен не даём ни друзьям, ни незнакомым ботам. Только один раз, на следующих уроках, вместе со взрослым отдадим его конструктору, который выберем сами. Если отправляешь скриншот, закрась строку с токеном.',
        'That’s why we never give the token to friends or to unknown bots. Only once, in a later lesson, will we give it, together with an adult, to a builder we choose ourselves. If you send a screenshot, paint over the token line.'),
      L3("Token tasodifan chatga tushib qolsa, qo'rqmang. BotFather'ga revoke, ya'ni «bekor qilish» buyrug'ini yuboramiz.",
        'Если токен случайно попал в чат, не бойся. Отправляем BotFather команду revoke — «отозвать».',
        'If the token accidentally ends up in a chat, don’t panic. We send BotFather the revoke command.'),
      L3("BotFather eski tokenni o'chirdi va yangisini berdi. Eski kalit endi ishlamaydi, botingiz yana xavfsiz.",
        'BotFather отключил старый токен и выдал новый. Старый ключ больше не работает, бот снова в безопасности.',
        'BotFather switched off the old token and gave you a new one. The old key no longer works, and your bot is safe again.')
    ],
    help: [
      L3("O'ngda token kartochkasi. Kodi gapirganda uning holati o'zgaradi.", 'Справа карточка токена. Когда говорит Коди, её состояние меняется.', 'On the right is the token card. Its state changes as Kodi talks.'),
      L3("Token bu kalit. Uni yashiramiz, chiqib ketsa revoke bilan almashtiramiz.", 'Токен — ключ. Прячем его, а если утёк — меняем через revoke.', 'The token is a key. We hide it, and if it leaks, we replace it with revoke.'),
      L3("Uy kalitiga o'xshaydi: begonaga bermaysiz. Yo'qolsa, qulfni almashtirasiz.", 'Как ключ от дома: чужому не даёшь. Потерял — меняешь замок.', 'It’s like a house key: you don’t give it to strangers. If you lose it, you change the lock.')
    ],
    ask: L3("Token kartochkasini kuzating", 'Смотри на карточку токена', 'Watch the token card'),
    askDone: L3("Token — botning kaliti", 'Токен — ключ от бота', 'A token is your bot’s key')
  },
  s8: {
    eyebrow: L3('Token xavfsizligi', 'Безопасность токена', 'Token safety'),
    say: L3("Qani, tekshiramiz: har bir vaziyatda token bilan nima qilasiz?",
      'Давай проверим: что ты сделаешь с токеном в каждой ситуации?',
      'Let’s check: what do you do with the token in each situation?'),
    ask: L3("Vaziyatda nima qilasiz?", 'Что ты сделаешь в этой ситуации?', 'What do you do in this situation?'),
    askDone: L3("Tokenni hech kimga bermaymiz", 'Токен никому не даём', 'We never give the token to anyone'),
    rounds: [
      { q: L3("Do'stingiz yozdi: «Tokeningni ber, botingni chiroyli qilib beraman»", 'Друг пишет: «Дай токен, я тебе бота красиво настрою»', 'A friend writes: “Give me your token and I’ll make your bot look nice”'), a: 1,
        opts: [L3("Tokenni yuboraman", 'Отправлю токен', 'I send the token'), L3("Bermayman, botni o'zim sozlayman", 'Не дам, бота я настрою без него', 'I won’t, I’ll set up the bot myself'), L3("Yarmini yuboraman", 'Отправлю половину', 'I send half of it')],
        no: [L3("Shoshilmang! Token bilan do'stingiz botni to'liq boshqara oladi. Botni o'zingiz sozlay olasiz.", 'Не спеши! С токеном друг сможет полностью управлять ботом. А настроить бота можно и без него.', 'Not so fast! With the token, your friend can fully control the bot. You can set it up yourself.'), null,
          L3("Unday emas: tokenning bir qismini ham bermaymiz. Kalit kalitligicha qoladi.", 'Не так: даже часть токена не даём. Ключ есть ключ.', 'Not quite: we don’t give even part of the token. A key is a key.')] },
      { q: L3("Guruhga skrinshot yubormoqchisiz, unda token ko'rinib turibdi", 'Хочешь отправить в группу скриншот, на нём виден токен', 'You want to send a screenshot to a group, and the token is visible on it'), a: 2,
        opts: [L3("Shundayligicha yuboraman", 'Отправлю как есть', 'I send it as it is'), L3("Token atrofiga ramka chizaman", 'Обведу токен рамкой', 'I draw a frame around the token'), L3("Token qatorini bo'yab yashiraman", 'Закрашу строку с токеном', 'I paint over the token line')],
        no: [L3("Gap shunda: guruhdagi har kim tokenni ko'chirib olishi mumkin.", 'Дело в том, что любой в группе может переписать токен.', 'The thing is, anyone in the group could copy the token.'),
          L3("Oz qoldi! Ramka tokenni yashirmaydi, aksincha ko'rsatadi. Uni bo'yash kerak.", 'Почти! Рамка не прячет токен, а наоборот выделяет. Его нужно закрасить.', 'Almost! A frame doesn’t hide the token, it highlights it. You need to paint over it.'), null] },
      { q: L3("Token tasodifan sinf guruhiga ketib qoldi", 'Токен случайно ушёл в чат класса', 'The token accidentally went to your class group chat'), a: 2,
        opts: [L3("Hech narsa qilmayman", 'Ничего не сделаю', 'I do nothing'), L3("Xabarni o'chiraman, bo'ldi", 'Удалю сообщение, и всё', 'I delete the message, that’s all'), L3("BotFather'da revoke qilib, yangi token olaman", 'Сделаю revoke в BotFather и получу новый токен', 'I use revoke in BotFather and get a new token')],
        no: [L3("Hechqisi yo'q! Tokenni kimdir ko'rib qolgan bo'lishi mumkin. Uni almashtirish kerak.", 'Ничего страшного! Токен уже мог кто-то увидеть. Его надо заменить.', 'No worries! Someone may already have seen the token. It needs to be replaced.'),
          L3("Oz qoldi! O'chirguncha kimdir ko'chirib olgan bo'lishi mumkin. Eski kalitni revoke bilan o'chiramiz.", 'Почти! Пока сообщение не удалено, кто-то мог его переписать. Старый ключ отключаем через revoke.', 'Almost! Someone could have copied it before you deleted it. We switch off the old key with revoke.'), null] }
    ],
    right: [L3("To'g'ri!", 'Верно!', 'Right!'), L3("Barakalla!", 'Молодец!', 'Well done!'), L3("Ajoyib, tokeningiz xavfsiz!", 'Отлично, твой токен в безопасности!', 'Great, your token is safe!')]
  },
  e1: {
    eyebrow: L3('Xulosa', 'Вывод', 'Summary'),
    say: [
      { k: 'father', text: L3("Dars boshidagi savolni eslaysizmi? Men bot qilish uchun uzoq kod yozish kerak degan edim. Endi bilamiz: unday emas. BotFather bilan bot bir daqiqada tayyor bo'ldi, bitta qator kod ham yozmadik.",
        'Помнишь вопрос из начала урока? Я говорил, что для бота надо долго писать код. Теперь мы знаем: это не так. С BotFather бот был готов за минуту, и мы не написали ни строчки кода.',
        'Remember the question from the start of the lesson? I said you had to write code for ages to make a bot. Now we know that’s not true. With BotFather the bot was ready in a minute, and we didn’t write a single line of code.') },
      { k: 'newbot', text: L3("Yo'li oddiy: haqiqiy BotFather, newbot buyrug'i, keyin nom va username.",
        'Путь простой: настоящий BotFather, команда newbot, потом имя и username.',
        'The path is simple: the real BotFather, the newbot command, then a name and a username.') },
      { k: 'token', text: L3("Token esa botning kaliti: uni hech kimga bermaymiz, chiqib ketsa revoke qilamiz.",
        'А токен — ключ от бота: никому не даём, а если утёк — делаем revoke.',
        'And the token is the bot’s key: we never give it away, and if it leaks, we use revoke.') },
      { k: 'end', text: L3("Lekin botlarimiz hozircha juda oddiy: rasmi ham, tavsifi ham yo'q. Darslarda Robot klubi botini birga sozlaymiz, xuddi shuni o'z botingizda ham uyda, kattalar bilan birga qila olasiz. Keyingi darsda uni chiroyli qilamiz!",
        'Но наши боты пока совсем простые: ни картинки, ни описания. Дальше мы вместе настроим бота Робот-клуба, а всё то же самое можно сделать и со своим ботом дома, вместе со взрослым. На следующем уроке сделаем его красивым!',
        'But our bots are still very plain: no picture, no description. Next we’ll set up the Robot Club bot together, and you can do the same with your own bot at home, together with an adult. In the next lesson we’ll make it look great!') }
    ],
    roles: {
      father: L3("BotFather — botlarni yaratadi", 'BotFather создаёт ботов', 'BotFather creates bots'),
      newbot: L3("newbot: nom va username", 'newbot: имя и username', 'newbot: a name and a username'),
      uname: L3("Username oxirida bot", 'Username заканчивается на bot', 'A username ends in bot'),
      token: L3("Token — botning kaliti", 'Токен — ключ от бота', 'A token is the bot’s key')
    },
    ask: L3("Bugun nimani bilib oldik", 'Что мы сегодня узнали', 'What we learned today')
  }
};
