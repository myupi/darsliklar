// Тексты урока 3, часть 1 «Конструктор: подключаем бота» (15.12.2026). Решение — docs/resheniya-tg/urok-03/reshenie.md.
// Сообщения Manybot и BotFather — по-английски, как в настоящем Telegram, под ними перевод (tr; в английском уроке пустой).
// Manybot вживую не сверен: слова примерные, по Figma.

const KODI_U = 'RobotKlubiUz_bot';
const KODI_TOKEN = '7412589630:AAFw7uJpQ4zNcV6hTk2mLs8rYbD3eHnPa';
const KODI_DESC = L3("Robot klubi boti. Dars jadvali, kurs narxlari va klub manzilini aytaman. Boshlash uchun START tugmasini bosing!",
  'Бот Робот-клуба. Подскажу расписание, цены курсов и адрес клуба. Нажми START, чтобы начать!',
  'The Robot Club bot. I can tell you the class times, course prices and the club address. Tap START to begin!');
const KODI_CMDS = [
  { k: 'jadval', cmd: '/jadval', desc: L3('Dars jadvali', 'Расписание', 'Class times') },
  { k: 'narx', cmd: '/narx', desc: L3('Kurs narxlari', 'Цены курсов', 'Course prices') },
  { k: 'manzil', cmd: '/manzil', desc: L3('Klub manzili', 'Адрес клуба', 'Club address') }
];
const KLUB = { name: L3('Robot klubi', 'Робот-клуб', 'Robot Club'), ini: 'RK', col: '#7B5CD6', pic: 'robot', uname: '@' + KODI_U, desc: KODI_DESC };
const MANY = { name: 'Manybot', ini: 'MB', col: '#F0A030', uname: '@Manybot',
  about: L3("Kodsiz bot yasaydigan konstruktor.", 'Конструктор ботов без кода.', 'A bot builder that needs no code.') };
const FRIEND = { name: L3("Do'stingiz", 'Твой друг', 'Your friend'), ini: 'DS', col: '#12A150' };

// Слова Manybot (примерные) и BotFather; tr — перевод под сообщением.
const M = {
  // Сверено вживую 15.12.2026: язык, приветствие и кнопки после выбора языка (имя пользователя в приветствии не показываем).
  lang: { text: "Welcome! Please choose your language.", tr: L3("Xush kelibsiz! Tilni tanlang.", 'Добро пожаловать! Выбери язык.', '') },
  start: { text: "Hello!\n\nManybot can help you create your own bots. With Manybot you can send out posts to your users, create custom commands and beautiful menus.\n\nUse /addbot command to create your first bot.",
    tr: L3("Salom! Manybot o'z botingizni yasashga yordam beradi: obunachilarga xabar yuborish, o'z buyruqlaringiz va chiroyli menyu. Birinchi botni ulash uchun addbot buyrug'ini yuboring.", 'Привет! Manybot поможет сделать своего бота: рассылать сообщения подписчикам, создавать свои команды и красивое меню. Чтобы подключить первого бота, отправь команду addbot.', '') },
  // Сверено вживую 16.12.2026 (пробный бот в Telegram заказчика): инструкция из 4 пунктов, «I’ve copied the API token», токен, описание или Skip, «Your bot is ready».
  addbot: { text: "1. Go to @BotFather. Press his name to do that and then press 'Send Message' if it's needed.\n2. Create a new bot with him. To do this use the 'newbot' command inside @BotFather.\n3. Copy the API token that @BotFather will give you.\n4. Come back to @Manybot and send the copied API token here.",
    tr: L3("1. BotFather'ga kiring. 2. U yerda newbot buyrug'i bilan yangi bot yarating. 3. BotFather bergan tokenni nusxalang. 4. Manybot'ga qaytib, tokenni shu yerga yuboring.", '1. Зайди в BotFather. 2. Создай там бота командой newbot. 3. Скопируй токен, который даст BotFather. 4. Вернись в Manybot и пришли токен сюда.', '') },
  askToken: { text: "Good. Send the API token in the next message.", tr: L3("Yaxshi. Tokenni keyingi xabarda yuboring.", 'Хорошо. Пришли токен следующим сообщением.', '') },
  notToken: { text: "Invalid token. Please try again.\n\nToken looks like this: '12345678:ABCDEfgHIDUROVjkLmNOPQRSTUvw-cdEfgHI'\n\n..or /cancel",
    tr: L3("Token noto'g'ri, yana urinib ko'ring. Token mana bunday bo'ladi: raqamlar, ikki nuqta, harflar.", 'Неверный токен, попробуй ещё раз. Токен выглядит так: цифры, двоеточие, буквы.', '') },
  askDesc: { text: "Token for @{u} accepted!\n\nLast step.\n\nWrite a few words about @{u}. What does it do?\n\n..or /skip",
    tr: L3("Token qabul qilindi! Oxirgi qadam: botingiz nima qilishini bir-ikki so'z bilan yozing yoki o'tkazib yuboring.", 'Токен принят! Последний шаг: напиши пару слов о том, что делает бот, или пропусти.', '') },
  connected: { text: "Ok! You can always add a description later.\n\nCongratulations! Your bot is ready.\n\nInvite your audience to your bot using this link: http://telegram.me/{u}",
    tr: L3("Tavsifni keyin ham qo'shish mumkin. Tabriklaymiz! Botingiz tayyor. Do'stlaringizni shu havola orqali chaqiring.", 'Описание можно добавить потом. Поздравляем! Твой бот готов. Зови друзей по этой ссылке.', '') },
  owner: { text: L3("Congratulations! You subscribed to Robot klubi.\n\nUse /off to pause your subscription.", 'Congratulations! You subscribed to Робот-клуб.\n\nUse /off to pause your subscription.', 'Congratulations! You subscribed to Robot Club.\n\nUse /off to pause your subscription.'), tr: L3("Tabriklaymiz! Siz Robot klubi botiga obuna bo'ldingiz.", 'Поздравляем! Подписка на бота Робот-клуб оформлена.', '') },
};
const LANG_KB = [{ k: 'en', label: 'English' }, { k: 'es', label: 'Español' }, { k: 'it', label: 'Italiano' }, { k: 'he', label: 'עברית' }];
const START_KB = [{ k: 'new', label: 'Create a New Bot' }, { k: 'help', label: 'Help' }, { k: 'tut', label: 'Tutorials' }];
const COPIED_KB = [{ k: 'copied', label: "I've copied the API token" }];
const SKIP_KB = [{ k: 'skip', label: 'Skip' }];
// Панель хозяина — кнопки вместо клавиатуры (слова — как в Figma).
const PANEL = [{ k: 'post', label: 'Send New Post to Subscribers', tr: L3('Hammaga post', 'Пост всем', '') }, { k: 'cmds', label: 'Custom Commands', tr: L3("O'z buyruqlari", 'Свои команды', '') }, { k: 'form', label: 'Form Replies', tr: L3('Anketalar', 'Анкеты', '') }, { k: 'set', label: 'Settings', tr: L3('Sozlamalar', 'Настройки', '') }];

const UI = {
  done: L3('Tayyor', 'Готово', 'Done'),
  finish: L3('Darsni tugatish', 'Завершить урок', 'Finish the lesson'),
  nextLesson: L3('Keyingi dars', 'Следующий урок', 'Next lesson'),
  next: L3("O'z buyruqlarimiz", 'Свои команды', 'Your own commands'),
  botSub: L3('bot', 'бот', 'bot'),
  aboutT: L3('Bu bot nima qila oladi?', 'Что умеет этот бот?', 'What can this bot do?'),
  aboutL: L3('bot haqida', 'о боте', 'about'),
  unameL: L3('username', 'имя пользователя', 'username'),
  menuBtn: L3('Menyu', 'Меню', 'Menu'),
  msgPh: L3('Xabar', 'Сообщение', 'Message'),
  noMsgs: L3("Hali xabar yo'q", 'Сообщений пока нет', 'No messages yet'),
  searchRes: L3('Qidiruv natijalari', 'Результаты поиска', 'Search results'),
  rulesT: L3('Bot qoidalari', 'Правила бота', 'Bot rules'),
  ifL: L3('agar', 'если', 'if'),
  elseL: L3('boshqa hammasi', 'всё остальное', 'anything else'),
  goal: L3('Vazifa', 'Задача', 'Task'),
  stmt: L3('Gap', 'Утверждение', 'Statement'),
  yes: L3("To'g'ri", 'Верно', 'True'),
  no: L3("Noto'g'ri", 'Неверно', 'False'),
  person: L3('Odam', 'Человек', 'Person'),
  bot: L3('Bot', 'Бот', 'Bot'),
  kons: L3('Konstruktor', 'Конструктор', 'Builder'),
  bfDoes: L3('tana: nom, rasm, menyu', 'тело: имя, картинка, меню', 'the body: name, picture, menu'),
  konsDoes: L3('miya: javoblar', 'мозг: ответы', 'the brain: replies'),
  writes: L3('yozadi', 'пишет', 'writes'),
  token: L3('token', 'токен', 'token'),
  copied: L3('Token nusxalandi', 'Токен скопирован', 'Token copied'),
  ownerV: L3('Siz — egasi', 'Ты — хозяин', 'You, the owner'),
  friendV: L3("Do'stingiz ko'radi", 'Видит друг', 'What your friend sees'),
  silent: L3("javob yo'q…", 'ответа нет…', 'no reply…')
};

const C = {
  s1: {
    eyebrow: L3('Kirish', 'Начало', 'Start'),
    say: [
      L3("Botimiz endi chiroyli: rasmi, tavsifi va menyusi bor. Keling, sinab ko'ramiz! START tugmasini bosing.",
        'Наш бот теперь красивый: есть картинка, описание и меню. Давай проверим! Нажми START.',
        'Our bot looks great now: it has a picture, a description and a menu. Let’s test it! Tap START.'),
      L3("Jim turibdi! Gap shunda, BotFather botga faqat tana berdi: nom, rasm va menyu. Javob beradigan miya yo'q, uni konstruktor beradi. Lekin men xavotirdaman: konstruktorga ulasak, bot endi bizniki bo'lmay qoladimi? Dars oxirida bilib olamiz.",
        'Молчит! Дело в том, что BotFather дал боту только тело: имя, картинку и меню. Мозга, который отвечает, нет, его даёт конструктор. Но я волнуюсь: если подключим конструктор, бот перестанет быть нашим? Узнаем в конце урока.',
        'It’s silent! The thing is, BotFather only gave the bot a body: a name, a picture and a menu. There’s no brain to answer, a bot builder gives it one. But I’m worried: if we connect a builder, will the bot stop being ours? We’ll find out at the end of the lesson.')
    ],
    ask: L3("Botda START tugmasini bosing", 'Нажми START в боте', 'Tap START in the bot'),
    askDone: L3("Topishmoq: bot konstruktorniki bo'lib qoladimi?", 'Загадка: станет ли бот чужим?', 'Riddle: will the bot stop being ours?')
  },
  s2: {
    eyebrow: L3('Konstruktor', 'Конструктор', 'Bot builder'),
    steps: [
      L3("Bot qanday ishlashini ko'raylik. Odam botga yozadi, Telegram xabarni botga yetkazadi.",
        'Посмотрим, как работает бот. Человек пишет боту, Telegram доставляет сообщение боту.',
        'Let’s see how a bot works. A person writes to the bot, and Telegram delivers the message.'),
      L3("Lekin bot o'zi javob o'ylab topa olmaydi. Unga javoblarni yozib qo'yadigan dastur kerak.",
        'Но сам бот придумать ответ не может. Ему нужна программа, где записаны ответы.',
        'But the bot can’t come up with a reply on its own. It needs a program where the replies are written down.'),
      L3("Konstruktor, ya'ni tayyor dastur degani. Unda qoidalarni tugmalar bilan yozasiz, kod kerak emas. Biz Manybot konstruktorini olamiz.",
        'Конструктор — это готовая программа. В нём правила задаются кнопками, код не нужен. Мы возьмём конструктор Manybot.',
        'A bot builder is a ready-made program. You set the rules with buttons, no code needed. We’ll use a builder called Manybot.'),
      L3("Konstruktor botga token orqali ulanadi. Diqqat qiling: BotFather Telegram'ning rasmiy boti, Manybot esa tashqi xizmat. Shuning uchun tokenni faqat kattalar bilan birga beramiz va username'ni tekshiramiz: u aynan @Manybot bo'lishi kerak. Bu uyga o'zingiz chaqirgan ustaga kalit berishdek gap.",
        'Конструктор подключается к боту через токен. Обрати внимание: BotFather — официальный бот Telegram, а Manybot — внешний сервис. Поэтому токен отдаём только вместе со взрослым и проверяем username: он должен быть ровно @Manybot. Это как дать ключ мастеру, которого вы сами позвали.',
        'The builder connects to the bot with the token. Note: BotFather is Telegram’s official bot, but Manybot is an outside service. So we hand over the token only together with an adult, and we check the username: it must be exactly @Manybot. It’s like giving a key to a repairman you called yourselves.')
    ],
    help: [
      L3("Zanjirga qarang: Kodi gapirgan qism yonadi.", 'Смотри на цепочку: загорается часть, о которой говорит Коди.', 'Look at the chain: the part Kodi talks about lights up.'),
      L3("BotFather botga tana beradi, konstruktor esa miya. Ular token bilan ulanadi.", 'BotFather даёт боту тело, а конструктор — мозг. Их соединяет токен.', 'BotFather gives the bot a body, and the builder gives it a brain. The token connects them.'),
      L3("Telefon va ilovaga o'xshaydi: telefon bor, lekin ilova o'rnatmasangiz, unda o'yin bo'lmaydi.", 'Как телефон и приложение: телефон есть, но без приложения игры в нём не будет.', 'It’s like a phone and an app: you have the phone, but without the app there’s no game on it.')
    ],
    ask: L3("Zanjirni kuzating", 'Смотри на цепочку', 'Watch the chain'),
    askDone: L3("Konstruktor botga token orqali ulanadi", 'Конструктор подключается через токен', 'The builder connects with the token')
  },
  s3: {
    eyebrow: L3('Kim nima qiladi?', 'Кто что делает?', 'Who does what?'),
    say: L3("Kim nima qiladi? Har bir ish uchun tanlang: BotFather yoki konstruktor.",
      'Кто что делает? Для каждого дела выбери: BotFather или конструктор.',
      'Who does what? For each job, choose: BotFather or the builder.'),
    ask: L3("BotFather yoki konstruktor?", 'BotFather или конструктор?', 'BotFather or the builder?'),
    askDone: L3("BotFather — tana, konstruktor — miya", 'BotFather — тело, конструктор — мозг', 'BotFather is the body, the builder is the brain'),
    rounds: [
      { q: L3("Yangi bot yaratish va username berish", 'Создать нового бота и дать ему username', 'Create a new bot and give it a username'), a: 'bf' },
      { q: L3("Kimdir narx buyrug'ini yozsa, narxlarni aytish", 'Назвать цены, когда кто-то пишет команду narx', 'Tell the prices when someone sends the narx command'), a: 'kons' },
      { q: L3("Botga rasm qo'yish", 'Поставить боту картинку', 'Give the bot a picture'), a: 'bf' },
      { q: L3("Salom deb yozganga salom deb javob berish", 'Отвечать «привет» тому, кто написал «привет»', 'Reply hello to someone who says hello'), a: 'kons' }
    ],
    no: {
      bf: L3("Unday emas: BotFather botni yaratadi va ko'rinishini o'zgartiradi, lekin javob bermaydi. Javoblar konstruktorda.", 'Не так: BotFather создаёт бота и меняет его вид, но не отвечает. Ответы — в конструкторе.', 'Not quite: BotFather creates the bot and changes its look, but doesn’t reply. Replies live in the builder.'),
      kons: L3("Gap shunda: konstruktor javob beradi, lekin botni yaratish va ko'rinishi BotFather'ning ishi.", 'Дело в том, что конструктор отвечает, а создать бота и поменять его вид — дело BotFather.', 'The thing is, the builder replies, but creating the bot and its look is BotFather’s job.')
    },
    right: [L3("To'g'ri!", 'Верно!', 'Right!'), L3("Barakalla!", 'Молодец!', 'Well done!'), L3("Zo'r!", 'Отлично!', 'Great!'), L3("Ajoyib, endi kim nima qilishini bilasiz!", 'Отлично, теперь ты знаешь, кто что делает!', 'Great, now you know who does what!')]
  },
  s4: {
    eyebrow: L3('Manybot', 'Manybot', 'Manybot'),
    steps: [
      L3("Manybot ham bot. Uni Telegram qidiruvida topamiz va username aynan @Manybot ekanini tekshiramiz, keyin START bosamiz. U oldin tilni so'raydi, biz English tugmasini bosamiz.",
        'Manybot — тоже бот. Находим его в поиске Telegram, проверяем, что username ровно @Manybot, и жмём START. Сначала он спрашивает язык, жмём English.',
        'Manybot is a bot too. We find it in Telegram search, check that the username is exactly @Manybot, then tap START. First it asks for a language, so we tap English.'),
      L3("Botni ulash uchun addbot, ya'ni «bot qo'shish» buyrug'ini yuboramiz. Manybot tokenni nusxalashni aytadi, nusxalagach, pastdagi tugmani bosamiz.",
        'Чтобы подключить бота, отправляем команду addbot — «добавить бота». Manybot просит скопировать токен, а потом нажать кнопку внизу.',
        'To connect our bot, we send the addbot command. Manybot asks us to copy the token and then tap the button below.'),
      L3("Tokenni BotFather chatidan nusxalaymiz: token ustiga bosib turamiz va nusxalaymiz.",
        'Копируем токен из чата BotFather: долго нажимаем на токен и копируем.',
        'We copy the token from the BotFather chat: press and hold the token, then copy it.'),
      L3("Tokenni Manybot'ga yuboramiz. U bot haqida qisqa tavsif so'raydi, bu qadamni o'tkazib yuborsa ham bo'ladi. Tayyor! Bot ulandi, endi Manybot uning nomidan javob bera oladi.",
        'Отправляем токен в Manybot. Он просит короткое описание бота, этот шаг можно пропустить. Готово! Бот подключён, теперь Manybot может отвечать от его имени.',
        'We send the token to Manybot. It asks for a short description of the bot, and we can skip that step. Done! The bot is connected, and now Manybot can reply as our bot.')
    ],
    help: [
      L3("Manybot chatini kuzating: til, buyruq, token.", 'Смотри в чат Manybot: язык, команда, токен.', 'Watch the Manybot chat: language, command, token.'),
      L3("Tartib: START, til, addbot, token.", 'Порядок: START, язык, addbot, токен.', 'The order: START, language, addbot, token.'),
      L3("Kalitni ishonchli ustaga berganga o'xshaydi: u eshikni ochib, ishni qiladi.", 'Как дать ключ надёжному мастеру: он откроет дверь и сделает работу.', 'It’s like giving a key to a trusted repair person: they open the door and do the job.')
    ],
    ask: L3("Manybot chatini kuzating", 'Смотри в чат Manybot', 'Watch the Manybot chat'),
    askDone: L3("addbot va token — bot ulandi", 'addbot и токен — бот подключён', 'addbot and the token: connected')
  },
  s5: {
    eyebrow: L3('Nima yuboramiz?', 'Что отправить?', 'What do we send?'),
    say: L3("Manybot botni ulash uchun nima kutyapti? Tanlang: u Manybot'ga ketadi.",
      'Что ждёт Manybot, чтобы подключить бота? Выбери: это уйдёт в Manybot.',
      'What does Manybot need to connect the bot? Choose one: it goes to Manybot.'),
    ask: L3("Manybot'ga kerakli narsani yuboring", 'Отправь Manybot то, что нужно', 'Send Manybot what it needs'),
    askDone: L3("Konstruktorga token kerak", 'Конструктору нужен токен', 'The builder needs the token'),
    rounds: [{ opts: [{ k: 'uname', t: '@' + KODI_U }, { k: 'token', t: 'TOKEN' }, { k: 'name', t: L3('Robot klubi', 'Робот-клуб', 'Robot Club') }] }],
    no: {
      uname: L3("Gap shunda: username, ya'ni botning manzili degani. Manzilni hamma biladi, u bilan botni boshqarib bo'lmaydi. Kalit kerak.", 'Дело в том, что username — это адрес бота. Адрес знают все, по нему ботом не управляют. Нужен ключ.', 'The thing is, the username is the bot’s address. Everyone knows it, and you can’t control a bot with it. You need the key.'),
      name: L3("Unday emas: nom faqat chat tepasida ko'rinadi. Botni ulash uchun kalit kerak.", 'Не так: имя только видно вверху чата. Чтобы подключить бота, нужен ключ.', 'Not quite: the name just shows at the top of the chat. To connect the bot, you need the key.')
    },
    right: [L3("To'g'ri! Token kalit bo'ldi, Manybot uni qabul qildi. Endi oxirgi qadam qoldi: qisqa tavsif yozish yoki uni o'tkazib yuborish.", 'Верно! Токен — ключ, и Manybot его принял. Остался последний шаг: написать короткое описание или пропустить его.', 'Right! The token is the key, and Manybot accepted it. One last step is left: write a short description or skip it.')]
  },
  s6: {
    eyebrow: L3('Boshqaruv paneli', 'Панель управления', 'Control panel'),
    steps: [
      L3("Endi o'z botimizni ochamiz va START bosamiz. Qarang, bot bizni tanidi: siz egasisiz, deb tugmalar chiqardi. Bu boshqaruv paneli degani.",
        'Теперь открываем своего бота и жмём START. Смотри, бот нас узнал: ты хозяин, и он показал кнопки. Это панель управления.',
        'Now we open our own bot and tap START. Look, the bot recognised us: you’re the owner, so it shows buttons. This is the control panel.'),
      L3("Custom Commands, ya'ni o'z buyruqlaringiz degani. Shu yerda botga javoblarni o'rgatamiz.",
        'Custom Commands — свои команды. Здесь мы учим бота отвечать.',
        'Custom Commands are your own commands. This is where we teach the bot to reply.'),
      L3("Send New Post to Subscribers, ya'ni hamma obunachilarga post. Form Replies, ya'ni anketalar: bot javoblarni yig'adi. Bu javoblar odamlarning ma'lumoti, ularni boshqalarga ko'rsatmaymiz. Settings, ya'ni sozlamalar. Chat pastidagi tugmalar esa Custom Commands ichida, Config. Main Menu tugmasida.",
        'Send New Post to Subscribers — пост всем подписчикам. Form Replies — анкеты: бот собирает ответы. Эти ответы — данные людей, другим их не показываем. Settings — настройки. А кнопки внизу чата — внутри Custom Commands, в кнопке Config. Main Menu.',
        'Send New Post to Subscribers is a post to all subscribers. Form Replies are forms: the bot collects answers. Those answers are people’s data, so we don’t show them to others. Settings are the settings. The buttons at the bottom of the chat live inside Custom Commands, under Config. Main Menu.'),
      L3("Do'stingiz esa xuddi shu botni oddiy ko'radi: unda bu tugmalar yo'q. Panelni faqat egasi ko'radi.",
        'А твой друг видит этого же бота обычным: этих кнопок у него нет. Панель видит только хозяин.',
        'Your friend sees the same bot as a normal bot, without these buttons. Only the owner sees the panel.')
    ],
    help: [
      L3("Chapda siz, o'ngda do'stingiz. Ikkalasi bitta botni ochgan.", 'Слева ты, справа друг. Оба открыли одного бота.', 'On the left is you, on the right your friend. Both opened the same bot.'),
      L3("Panel tugmalari: xabar, buyruqlar, anketalar, sozlamalar.", 'Кнопки панели: рассылка, команды, анкеты, настройки.', 'Panel buttons: posts, commands, forms, settings.'),
      L3("Do'kon egasiga o'xshaydi: xaridor vitrinani ko'radi, egasi esa omborga ham kira oladi.", 'Как хозяин магазина: покупатель видит витрину, а хозяин может зайти и на склад.', 'It’s like a shop owner: customers see the shop window, but the owner can go into the storeroom.')
    ],
    ask: L3("Ikkala chatni kuzating", 'Смотри на оба чата', 'Watch both chats'),
    askDone: L3("Panelni faqat egasi ko'radi", 'Панель видит только хозяин', 'Only the owner sees the panel')
  },
  s7: {
    eyebrow: L3('Qaysi tugma?', 'Какая кнопка?', 'Which button?'),
    say: L3("Panelning qaysi tugmasi kerak? Vazifani o'qing va tugmani bosing.",
      'Какая кнопка панели нужна? Прочитай задачу и нажми кнопку.',
      'Which panel button do you need? Read the task and tap the button.'),
    ask: L3("Kerakli tugmani bosing", 'Нажми нужную кнопку', 'Tap the right button'),
    askDone: L3("Har bir ishga o'z tugmasi", 'У каждого дела своя кнопка', 'Each job has its own button'),
    rounds: [
      { q: L3("Hamma obunachilarga «Ertaga dars yo'q» deb yozish", 'Написать всем подписчикам «Завтра занятий нет»', 'Tell all subscribers “No class tomorrow”'), a: 'post' },
      { q: L3("Bot tavsifini yoki tilini o'zgartirish", 'Поменять описание или язык бота', 'Change the bot’s description or language'), a: 'set' },
      { q: L3("Kimdir narx buyrug'ini yozsa, bot narxlarni aytsin", 'Чтобы бот называл цены по команде narx', 'Make the bot tell prices when someone sends narx'), a: 'cmds' }
    ],
    no: {
      cmds: L3("Bu safar adashdingiz! Custom Commands buyruqlarga javob o'rgatadi.", 'В этот раз мимо! Custom Commands учит отвечать на команды.', 'Missed this time! Custom Commands teaches replies to commands.'),
      post: L3("Shoshilmang! Send New Post to Subscribers hamma obunachilarga bitta xabar yuboradi.", 'Не спеши! Send New Post to Subscribers отправляет одно сообщение всем подписчикам.', 'Not so fast! Send New Post to Subscribers sends one message to all subscribers.'),
      form: L3("Unday emas: Form Replies anketa uchun: bot savol beradi va javoblarni yig'adi.", 'Не так: Form Replies — анкеты, то есть сбор ответов на вопросы бота.', 'Not quite: Form Replies is for forms, collecting answers to the bot’s questions.'),
      set: L3("Bu safar adashdingiz! Settings umumiy sozlamalarni ochadi: tavsif, til. Kerakli tugmaning nomiga qarang.", 'В этот раз мимо! Settings — общие настройки: описание, язык. Посмотри на название нужной кнопки.', 'Missed this time! Settings is general settings: description, language. Look at the name of the button you need.')
    },
    right: [L3("To'g'ri!", 'Верно!', 'Right!'), L3("Barakalla!", 'Молодец!', 'Well done!'), L3("Ajoyib, panelni tanidingiz!", 'Отлично, с панелью всё ясно!', 'Great, you know your way around the panel!')]
  },
  s8: {
    eyebrow: L3("To'g'rimi?", 'Верно или нет?', 'True or false?'),
    say: L3("Endi tekshiramiz: har bir gap to'g'rimi yoki noto'g'ri?",
      'Теперь проверим: каждое утверждение верно или нет?',
      'Now let’s check: is each statement true or false?'),
    ask: L3("Gap to'g'rimi?", 'Это верно?', 'Is it true?'),
    askDone: L3("Konstruktor — botning miyasi", 'Конструктор — мозг бота', 'The builder is the bot’s brain'),
    rounds: [
      { q: L3("BotFather botni yaratadi, konstruktor esa unga javob berishni o'rgatadi", 'BotFather создаёт бота, а конструктор учит его отвечать', 'BotFather creates the bot, and the builder teaches it to reply'), a: 't',
        no: L3("Aslida to'g'ri: BotFather botni yaratadi, javoblarni esa konstruktorda yozamiz.", 'На самом деле верно: BotFather создаёт бота, а ответы мы пишем в конструкторе.', 'Actually it’s true: BotFather creates the bot, and we write the replies in the builder.') },
      { q: L3("Konstruktorga botning username'ini yuborsak, bot ulanadi", 'Если отправить конструктору username бота, бот подключится', 'If we send the builder the bot’s username, the bot gets connected'), a: 'f',
        no: L3("Gap shunda: username botning manzili, uni hamma biladi. Konstruktorga token kerak.", 'Дело в том, что username, то есть адрес, знают все. Конструктору нужен токен.', 'The thing is, everyone knows the username, the address. The builder needs the token.') },
      { q: L3("Boshqaruv panelini botning hamma obunachilari ko'radi", 'Панель управления видят все подписчики бота', 'All of the bot’s subscribers see the control panel'), a: 'f',
        no: L3("Unday emas: obunachi oddiy botni ko'radi. Panelni faqat egasi ko'radi.", 'Не так: подписчик видит обычного бота. Панель видит только хозяин.', 'Not quite: a subscriber sees the ordinary bot. Only the owner sees the panel.') },
      { q: L3("Konstruktor bilan javob yozish uchun kod kerak emas", 'Чтобы задать ответы в конструкторе, код не нужен', 'You don’t need code to set replies in a builder'), a: 't',
        no: L3("Aslida to'g'ri: biz tugmalarni bosdik va matn yozdik, kod yozmadik.", 'На самом деле верно: мы нажимали кнопки и писали текст, а код не писали.', 'Actually it’s true: we tapped buttons and typed text, and wrote no code.') },
      { q: L3("Tokenni so'ragan har qanday botga berish mumkin", 'Токен можно дать любому боту, который его попросит', 'You can give the token to any bot that asks for it'), a: 'f',
        no: L3("Bu safar adashdingiz! Tokenni faqat o'zimiz tanlagan konstruktorga, kattalar bilan birga beramiz. Notanish botlarga hech qachon bermaymiz.", 'В этот раз мимо! Токен даём только конструктору, который выбрали сами, и вместе со взрослым. Незнакомым ботам — никогда.', 'Missed this time! We give the token only to a builder we chose ourselves, together with an adult. Never to unknown bots.') }
    ],
    no: {
      t: L3("Aslida bu gap to'g'ri. Yana o'ylab ko'ring: kim botni yaratadi, kim javob beradi?", 'На самом деле это утверждение верно. Подумай ещё: кто создаёт бота, а кто отвечает?', 'Not quite, this one is true. Think again: who creates the bot, and who replies?'),
      f: L3("Aslida bu gap noto'g'ri. Esingizda bo'lsin: konstruktorga token kerak, panelni esa faqat egasi ko'radi.", 'На самом деле это утверждение неверно. Помни: конструктору нужен токен, а панель видит только хозяин.', 'Not quite, this one is false. Remember: the builder needs the token, and only the owner sees the panel.')
    },
    right: [L3("To'g'ri!", 'Верно!', 'Right!'), L3("Barakalla!", 'Молодец!', 'Well done!'), L3("Zo'r!", 'Отлично!', 'Great!'), L3("Ajoyib, hammasini to'g'ri topdingiz!", 'Отлично, все ответы верные!', 'Great, you got them all right!')]
  },
  e1: {
    eyebrow: L3('Xulosa', 'Вывод', 'Summary'),
    say: [
      { k: 'mine', text: L3("Dars boshidagi savolni eslaysizmi? Men konstruktorga ulasak, bot bizniki bo'lmay qoladi degan edim. Endi bilamiz: unday emas. Nomi, username va rasmi o'sha, panelni esa faqat siz ko'rasiz. Bot kerak bo'lmay qolsa, BotFather'da revoke qilasiz: eski token o'chadi va konstruktor botni boshqara olmaydi.",
        'Помнишь вопрос из начала урока? Я говорил, что после конструктора бот станет не нашим. Теперь мы знаем: это не так. Имя, username и картинка те же, а панель видишь только ты. Когда бот станет не нужен, сделай revoke в BotFather: старый токен отключится, и конструктор больше не сможет управлять ботом.',
        'Remember the question from the start of the lesson? I said the bot wouldn’t be ours after connecting a builder. Now we know that’s not true. The name, username and picture are the same, and only you see the panel. When you no longer need the bot, use revoke in BotFather: the old token stops working, and the builder can no longer control the bot.') },
      { k: 'kons', text: L3("BotFather botga tana beradi, konstruktor esa miya: u javob beradi.",
        'BotFather даёт боту тело, а конструктор — мозг: он отвечает.',
        'BotFather gives the bot a body, and the builder gives it a brain: it replies.') },
      { k: 'token', text: L3("Ular token orqali ulanadi: addbot buyrug'i va token.",
        'Их соединяет токен: команда addbot и токен.',
        'The token connects them: the addbot command and the token.') },
      { k: 'panel', text: L3("Haqiqiy botda panel ba'zan bir necha daqiqadan keyin chiqadi, shuning uchun shoshilmang. Lekin buyruqlarga botimiz hali javob bermaydi. Keyingi darsda Custom Commands orqali unga birinchi javoblarni o'rgatamiz!",
        'В настоящем боте панель иногда появляется через несколько минут, так что не спеши. Но на команды наш бот пока не отвечает. На следующем уроке научим его первым ответам через Custom Commands!',
        'In a real bot, the panel sometimes shows up a few minutes later, so don’t rush. But our bot doesn’t answer commands yet. In the next lesson we’ll teach it its first replies with Custom Commands!') }
    ],
    roles: {
      kons: L3("Konstruktor — botning miyasi", 'Конструктор — мозг бота', 'A builder is the bot’s brain'),
      token: L3("addbot va token bilan ulanadi", 'Подключается через addbot и токен', 'It connects with addbot and the token'),
      panel: L3("Panelni faqat egasi ko'radi", 'Панель видит только хозяин', 'Only the owner sees the panel'),
      mine: L3("Bot baribir sizniki", 'Бот всё равно твой', 'The bot is still yours')
    },
    ask: L3("Bugun nimani bilib oldik", 'Что мы сегодня узнали', 'What we learned today')
  }
};
