// Тексты Урока 2 курса React «Первый проект React». Узбекский — дословно из решения (docs/resheniya-react/urok-02.md, раздел 3);
// длинные реплики показов разбиты на куски по месту действия (слова те же). Русский (на «ты») и английский — тот же смысл.
// Отступления от решения (отчёт): s9.say[0] — «Get started» вместо «Vite plus React» (живой шаблон create-vite 9.4.1);
// подсказки s3, s6, s7, s9, причины s3 (wrongNode, wrongNpm, other, cyr, empty), s7.auto, s10.say и s10.why[3], похвалы раундов.
const C = {
  s1: {
    eyebrow: L3('Kodining papkasi', 'Папка Коди', "Kodi's folder"),
    say: [
      L3("O'tgan darsda React loyihasining ichini ko'rdik. Mana, o'sha App.jsx fayli. Qani, uni brauzerda ochib ko'ring-chi.",
        'В прошлом уроке мы заглянули внутрь React-проекта. Вот тот самый файл App.jsx. Ну-ка, открой его в браузере.',
        "Last lesson we looked inside a React project. Here is that App.jsx file. Go on, open it in the browser."),
      L3("Voy, brauzer saytni emas, kodni ko'rsatyapti! index.html esa bo'm-bo'sh. Demak, brauzerga React kodini tushuntiradigan yordamchi kerak ekan.",
        'Ой, браузер показывает не сайт, а код! А index.html вообще пустой. Значит, браузеру нужен помощник, который объяснит ему код React.',
        "Whoa, the browser shows code, not a site! And index.html is completely empty. So the browser needs a helper that explains React code to it."),
      L3("Bugun yordamchini o'rnatib, saytni ishga tushiramiz. Menimcha, shu zahoti do'stlarim ham uni telefonidan ochadi. Siz nima deysiz?",
        'Сегодня поставим помощника и запустим сайт. Думаю, друзья сразу откроют его со своих телефонов. А ты как думаешь?',
        "Today we'll install the helper and start the site. I think my friends will open it on their phones right away. What do you think?")
    ],
    ask: L3("App.jsx va index.html fayllarini bittalab oching", 'Открой по очереди файлы App.jsx и index.html', 'Open App.jsx and index.html one by one'),
    askDone: L3("Topishmoq: sayt ishga tushsa, do'stlarimiz ham ko'radimi?", 'Загадка: когда сайт запустится, его увидят и друзья?', 'Riddle: once the site runs, will our friends see it too?'),
    opened: L3('ochildi', 'открыт', 'opened')
  },
  s2: {
    eyebrow: L3("Node.js'ni o'rnatamiz", 'Ставим Node.js', 'Installing Node.js'),
    ask: L3("Kuzating: Node.js qanday o'rnatiladi", 'Смотри, как ставится Node.js', 'Watch how Node.js is installed'),
    askDone: L3("Node.js o'rnatildi", 'Node.js установлен', 'Node.js is installed'),
    steps: [
      L3("Birinchi yordamchi Node.js deyiladi, ya'ni JavaScript'ni brauzerdan tashqarida, kompyuterning o'zida ishlatadigan dastur degani. Keling, uni o'rnatamiz.",
        'Первый помощник называется Node.js, то есть программа, которая запускает JavaScript не в браузере, а прямо на компьютере. Давай его поставим.',
        "The first helper is called Node.js, that is, a program that runs JavaScript outside the browser, right on the computer. Let's install it."),
      L3("Google'da nodejs deb yozamiz va nodejs.org saytini ochamiz.",
        'Пишем в Google «nodejs» и открываем сайт nodejs.org.',
        'We type nodejs into Google and open the nodejs.org site.'),
      L3("Mana, yashil tugma: LTS, ya'ni uzoq qo'llab-quvvatlanadigan, eng ishonchli versiya degani. Shuni bosamiz.",
        'Вот зелёная кнопка: LTS, то есть версия с долгой поддержкой, самая надёжная. Её и нажимаем.',
        "Here is the green button: LTS, that is, the long-term support version, the most reliable one. That's the one we click."),
      L3("Fayl yuklandi, uni ochamiz. Keyin «Next»ni bosib boramiz.",
        'Файл скачался, открываем его. Дальше жмём «Next».',
        'The file has downloaded, so we open it. Then we keep clicking «Next».'),
      L3("Bu sahifadagi qo'shimcha asboblar belgisini qo'ymaymiz, bizga kerak emas.",
        'Галочку дополнительных инструментов на этой странице не ставим, они нам не нужны.',
        "On this page we don't tick the extra tools box, we don't need them."),
      L3("«Install», keyin «Finish».", '«Install», потом «Finish».', '«Install», then «Finish».'),
      L3("Tayyor! Endi VS Code'ni yopib, qaytadan ochamiz, shunda terminal Node.js dasturini taniydi.",
        'Готово! Теперь закрываем VS Code и открываем снова, тогда терминал узнает Node.js.',
        'Done! Now we close VS Code and open it again, so the terminal recognises Node.js.')
    ],
    help: [
      L3("Yashil LTS tugmasiga va o'rnatish sahifalariga qarang.", 'Посмотри на зелёную кнопку LTS и на страницы установки.', 'Look at the green LTS button and the setup pages.'),
      L3("Node.js JavaScript'ni kompyuterning o'zida ishlatadi. React loyihasi aynan shu bilan ishga tushadi.", 'Node.js запускает JavaScript прямо на компьютере. Именно с ним запускается React-проект.', 'Node.js runs JavaScript right on the computer. That is exactly what starts a React project.'),
      L3("O'yin uchun oldin o'yin dasturini o'rnatasiz-ku. Bu ham shunday: oldin Node.js, keyin loyiha.", 'Чтобы поиграть, сначала ставишь саму игру. Здесь так же: сначала Node.js, потом проект.', 'To play a game, you install the game first. Same here: first Node.js, then the project.')
    ]
  },
  s3: {
    eyebrow: L3('Tekshiramiz', 'Проверяем', "Let's check"),
    say: [L3("Node.js o'rnatildimi, yo'qmi? Buni terminal aytib beradi. Versiyani shunday so'raymiz: node, bo'sh joy, chiziqcha va v harfi. Qani, yozib ko'ring.",
      'Node.js поставился или нет? Это скажет терминал. Версию спрашивают так: node, пробел, чёрточка и буква v. Ну-ка, напиши.',
      'Did Node.js install or not? The terminal will tell us. We ask for the version like this: node, a space, a dash and the letter v. Go on, type it.')],
    ask: {
      R1: L3("Terminalga node -v buyrug'ini yozing: u Node.js versiyasini aytadi", 'Напиши в терминале node -v: эта команда скажет версию Node.js', 'In the terminal, type node -v: this command tells the Node.js version'),
      R2: L3("Endi xuddi shunday npm versiyasini so'rang", 'Теперь так же спроси версию npm', 'Now ask for the npm version the same way')
    },
    askDone: L3('Node.js va npm joyida', 'Node.js и npm на месте', 'Node.js and npm are in place'),
    why: {
      space: L3("Buyruq nomi va chiziqcha o'rtasida bo'sh joy bo'lishi kerak.", 'Между именем команды и чёрточкой нужен пробел.', 'There must be a space between the command name and the dash.'),
      noDash: L3("Unday emas: versiyani so'rash uchun harf oldidan chiziqcha qo'yiladi.", 'Не так: чтобы спросить версию, перед буквой ставится чёрточка.', 'Not quite: to ask for the version, a dash goes before the letter.'),
      wrongNode: L3("Bu npm versiyasi chiqdi. Hozir Node.js versiyasini so'rang.", 'Это вышла версия npm. Сейчас спроси версию Node.js.', 'That is the npm version. Right now, ask for the Node.js version.'),
      wrongNpm: L3("Bu Node.js versiyasi. Endi npm versiyasini so'rang.", 'Это версия Node.js. Теперь спроси версию npm.', 'That is the Node.js version. Now ask for the npm version.'),
      cyr: L3("Klaviatura kirill harflarida yozyapti. Uni lotin harflariga o'tkazing.", 'Клавиатура печатает русскими буквами. Переключи её на английскую раскладку.', 'The keyboard is typing Cyrillic letters. Switch it to the English layout.'),
      empty: L3('Oldin buyruqni yozing, keyin Enter bosing.', 'Сначала напиши команду, потом нажми Enter.', 'Type the command first, then press Enter.'),
      other: L3("Bu buyruq versiyani ko'rsatmadi. Dastur nomini, keyin chiziqcha va v harfini yozing.", 'Эта команда не показала версию. Напиши имя программы, потом чёрточку и букву v.', "This command didn't show the version. Type the program name, then a dash and the letter v.")
    },
    caseOk: L3("Ishladi! Lekin buyruqlarni doim kichik harf bilan yozing: boshqa kompyuterlarda katta harf ishlamaydi.", 'Сработало! Но пиши команды всегда маленькими буквами: на других компьютерах заглавные не сработают.', "It worked! But always type commands in small letters: on other computers capitals won't work."),
    right: [
      L3("Barakalla! Raqam chiqdi, demak, Node.js joyida.", 'Молодец! Появилось число, значит, Node.js на месте.', 'Well done! A number appeared, so Node.js is in place.'),
      L3("Juda zo'r! npm ham bor. U Node.js bilan birga keldi.", 'Отлично! npm тоже есть. Он пришёл вместе с Node.js.', 'Great! npm is here too. It came together with Node.js.')
    ],
    hints: [
      L3("Oldin dastur nomini yozing, keyin versiyani so'raydigan belgini.", 'Сначала имя программы, потом знак, который спрашивает версию.', 'First the program name, then the sign that asks for the version.'),
      L3("Versiyani chiziqcha va v harfi so'raydi. Dastur nomi bilan ular o'rtasida bo'sh joy bor.", 'Версию спрашивают чёрточка и буква v. Между ними и именем программы стоит пробел.', 'A dash and the letter v ask for the version. There is a space between them and the program name.')
    ]
  },
  s4: {
    eyebrow: L3("npm do'koni", 'Магазин npm', 'The npm store'),
    ask: L3('Kuzating: npm nima', 'Смотри, что такое npm', 'Watch what npm is'),
    askDone: L3('Paketlar node_modules papkasida', 'Пакеты лежат в node_modules', 'Packages live in node_modules'),
    steps: [
      L3("npm nima ekan? Tasavvur qiling: dasturchilar uchun ulkan do'kon. Unda millionlab tayyor kod paketlari turibdi, hammasi bepul.",
        'Что такое npm? Представь огромный магазин для программистов. В нём миллионы готовых пакетов кода, и все бесплатные.',
        'What is npm? Imagine a huge store for programmers. It holds millions of ready-made code packages, and they are all free.'),
      L3("Qidiruvga axios deb yozamiz. Mana u, birinchi turibdi: uni har hafta yuz millionlab marta yuklab olishadi. Paketni loyihaga olish uchun npm install va paket nomini yozamiz.",
        'Пишем в поиске axios. Вот он, первый в списке: его скачивают сотни миллионов раз в неделю. Чтобы взять пакет в проект, пишем npm install и имя пакета.',
        'We type axios into the search. Here it is, first in the list: people download it hundreds of millions of times a week. To take a package into a project, we type npm install and the package name.'),
      L3("Olingan paketlar loyihadagi node_modules papkasiga tushadi. Bu papka juda katta, uni qo'lda ochmaymiz va o'zgartirmaymiz.",
        'Взятые пакеты попадают в папку проекта node_modules. Эта папка очень большая, руками её не открываем и не меняем.',
        "The packages we take land in the project's node_modules folder. This folder is very big, we don't open or change it by hand.")
    ],
    help: [
      L3("Qidiruv natijalariga qarang: har bir qator bu bitta paket.", 'Посмотри на результаты поиска: каждая строка — один пакет.', 'Look at the search results: each row is one package.'),
      L3('npm paketlarni olib keladi, ular node_modules papkasida yashaydi.', 'npm приносит пакеты, они живут в папке node_modules.', 'npm brings packages, and they live in the node_modules folder.'),
      L3("Telefonga ilova yuklagandek: do'kondan olasiz va u telefonda turadi.", 'Как приложение на телефон: берёшь в магазине, и оно остаётся в телефоне.', 'Like an app on your phone: you get it from the store and it stays on the phone.')
    ],
    nmTag: L3('tegmaymiz', 'не трогаем', "don't touch")
  },
  s5: {
    eyebrow: L3('Loyiha yaratamiz', 'Создаём проект', 'Creating a project'),
    ask: L3('Kuzating: loyiha qanday yaratiladi', 'Смотри, как создаётся проект', 'Watch how a project is created'),
    askDone: L3('Endi variantni tanlash kerak', 'Теперь нужно выбрать вариант', 'Now a variant must be chosen'),
    steps: [
      L3("Endi loyihani yaratamiz. Terminal ish stolida turibdi. npm create vite buyrug'ini yozamiz. Vite bu React loyihasini tez yig'ib beradigan asbob.",
        'Теперь создаём проект. Терминал стоит на рабочем столе. Пишем команду npm create vite. Vite — инструмент, который быстро собирает React-проект.',
        'Now we create the project. The terminal is on the desktop. We type the npm create vite command. Vite is a tool that quickly puts a React project together.'),
      L3("Terminal savol beryapti: loyiha nomi nima? Yozamiz: kodi-run. Bo'sh joysiz, kichik harflar bilan.",
        'Терминал задаёт вопрос: как назвать проект? Пишем: kodi-run. Без пробелов и маленькими буквами.',
        "The terminal asks: what is the project's name? We type: kodi-run. No spaces, small letters."),
      L3("Keyingi savol: qaysi kutubxona? Strelkalar bilan React'ga tushamiz va Enter bosamiz.",
        'Следующий вопрос: какая библиотека? Стрелками спускаемся до React и жмём Enter.',
        'Next question: which library? We go down to React with the arrows and press Enter.'),
      L3("Diqqat qiling, mana muhim joy! Endi variant so'ralyapti. To'g'risini o'zingiz tanlaysiz.",
        'Внимание, вот важное место! Теперь спрашивают вариант. Правильный выберешь сам.',
        "Careful, here's the important part! Now it asks for a variant. You'll choose the right one yourself.")
    ],
    help: [
      L3("Terminaldagi savollarga qarang: nom, kutubxona, variant.", 'Посмотри на вопросы в терминале: имя, библиотека, вариант.', 'Look at the questions in the terminal: name, library, variant.'),
      L3("create vite bo'sh React loyihasini tayyorlab beradi: papkalar, fayllar, sozlamalar.", 'create vite готовит пустой React-проект: папки, файлы, настройки.', 'create vite prepares an empty React project: folders, files, settings.'),
      L3("Yangi o'yinda qahramon yaratgandek: nomini yozasiz, turini tanlaysiz, o'yin tayyor.", 'Как создать героя в новой игре: пишешь имя, выбираешь вид, и игра готова.', 'Like creating a hero in a new game: you type a name, choose a type, and the game is ready.')
    ]
  },
  s6: {
    eyebrow: L3('Variant', 'Вариант', 'Variant'),
    say: [L3("Strelkalar bilan JavaScript variantini tanlang va Enter bosing", 'Стрелками выбери вариант JavaScript и нажми Enter', 'Use the arrows to choose JavaScript and press Enter')],
    ask: L3("Strelkalar bilan JavaScript variantini tanlang va Enter bosing", 'Стрелками выбери вариант JavaScript и нажми Enter', 'Use the arrows to choose JavaScript and press Enter'),
    askDone: L3('Loyiha tayyor: kodi-run', 'Проект готов: kodi-run', 'The project is ready: kodi-run'),
    no: {
      ts: L3("Unday emas: TypeScript boshqa til. Unda fayllar boshqacha bo'ladi. Biz JavaScript bilan yozamiz.", 'Не так: TypeScript — другой язык, файлы в нём другие. Мы пишем на JavaScript.', 'Not quite: TypeScript is a different language with different files. We write in JavaScript.'),
      extra: L3("Bu qo'shimcha asbobli variant. Bizga oddiy JavaScript kerak.", 'Это вариант с дополнительным инструментом. Нам нужен обычный JavaScript.', 'This variant comes with an extra tool. We need plain JavaScript.'),
      router: L3("Hechqisi yo'q! Bu tayyor sahifalari bor katta loyiha. Sahifalarni keyinroq o'zimiz qo'shamiz.", 'Ничего страшного! Это большой проект с готовыми страницами. Страницы мы потом добавим сами.', "No problem! This is a big project with ready-made pages. We'll add pages ourselves later.")
    },
    ok: L3("Xuddi shunday! Terminal yozdi: loyiha tayyor, endi uchta buyruqni bajaring.", 'Именно так! Терминал написал: проект готов, теперь выполни три команды.', 'Exactly! The terminal says: the project is ready, now run three commands.'),
    hints: [
      L3("Ro'yxatda ikki til bor: TypeScript va JavaScript. Bizga qaysi biri kerak?", 'В списке два языка: TypeScript и JavaScript. Какой нам нужен?', 'The list has two languages: TypeScript and JavaScript. Which one do we need?'),
      L3("Oddiy JavaScript kerak, qo'shimchasiz. Strelka bilan unga tushing.", 'Нужен обычный JavaScript, без добавок. Спустись к нему стрелкой.', 'We need plain JavaScript, with nothing added. Go down to it with the arrow.'),
      L3("Uchinchi qator: JavaScript. Ikki marta pastga strelka, keyin Enter.", 'Третья строка: JavaScript. Два раза стрелка вниз, потом Enter.', 'Third line: JavaScript. Press the down arrow twice, then Enter.')
    ],
    keys: L3('Klaviatura', 'Клавиатура', 'Keyboard'),
    desk: L3('Ish stoli', 'Рабочий стол', 'Desktop')
  },
  s7: {
    eyebrow: L3('Buyruqlar tartibi', 'Порядок команд', 'Command order'),
    say: [L3("Terminal bizga uchta buyruq berdi. Ularni qaysi tartibda yozamiz? O'ylab ko'ring-chi.", 'Терминал дал нам три команды. В каком порядке их писать? Подумай-ка.', 'The terminal gave us three commands. In what order do we type them? Have a think.')],
    ask: L3('Buyruqlarni bajariladigan tartibda bosing', 'Нажми команды в том порядке, в каком их выполняют', 'Tap the commands in the order they are run'),
    askDone: L3('Sayt ishga tushdi: localhost:5173', 'Сайт запущен: localhost:5173', 'The site is running: localhost:5173'),
    why: {
      devFirst: L3("Hechqisi yo'q! Oldin loyiha papkasiga kirish kerak. Terminal hali ish stolida, u yerda loyiha yo'q-ku.", 'Ничего страшного! Сначала надо войти в папку проекта. Терминал пока на рабочем столе, а там проекта нет.', "No problem! First we must go into the project folder. The terminal is still on the desktop, and there's no project there."),
      installFirst: L3("Paketlarni loyiha papkasining ichida o'rnatamiz. Oldin cd bilan kiramiz.", 'Пакеты ставим внутри папки проекта. Сначала заходим туда командой cd.', 'We install packages inside the project folder. First we go in with cd.'),
      devBeforeInstall: L3("Unday emas: saytni ishga tushirish uchun Vite kerak, u hali o'rnatilmagan. Oldin npm install.", 'Не так: чтобы запустить сайт, нужен Vite, а он ещё не установлен. Сначала npm install.', "Not quite: to start the site we need Vite, and it isn't installed yet. npm install comes first.")
    },
    right: [L3("Barakalla! Paketlar o'rnatildi, mana, node_modules papkasi ham paydo bo'ldi. Terminal manzil berdi: localhost:5173.", 'Молодец! Пакеты установлены, и вот появилась папка node_modules. Терминал дал адрес: localhost:5173.', "Well done! The packages are installed, and here's the node_modules folder. The terminal gave an address: localhost:5173.")],
    hints: [
      L3("Terminal hozir qayerda turibdi? Loyiha papkasi esa qayerda?", 'Где сейчас стоит терминал? А где папка проекта?', 'Where is the terminal right now? And where is the project folder?'),
      L3("Oldin papkaga kiramiz, keyin paketlarni o'rnatamiz, oxirida ishga tushiramiz.", 'Сначала заходим в папку, потом ставим пакеты, в конце запускаем.', 'First we go into the folder, then install the packages, and start it at the end.'),
      L3("Birinchi cd, ikkinchi npm install, uchinchi npm run dev. Shu tartibda bosing.", 'Первая — cd, вторая — npm install, третья — npm run dev. Нажми их в этом порядке.', "First cd, second npm install, third npm run dev. Tap them in this order.")
    ],
    auto: L3("Mana, to'g'ri tartib: oldin cd bilan papkaga kiramiz, keyin npm install, oxirida npm run dev.", 'Вот правильный порядок: сначала cd в папку, потом npm install, в конце npm run dev.', 'Here is the right order: first cd into the folder, then npm install, and npm run dev at the end.')
  },
  s8: {
    eyebrow: L3('Loyiha ochildi', 'Проект открыт', 'The project is open'),
    ask: L3('Kuzating: sayt va loyiha papkasi', 'Смотри: сайт и папка проекта', 'Watch: the site and the project folder'),
    askDone: L3('Biz App.jsx faylida ishlaymiz', 'Мы работаем в файле App.jsx', 'We work in the App.jsx file'),
    steps: [
      L3("Manzilni Ctrl bosib turib bosamiz va brauzerda birinchi React saytimiz ochildi! Tugmani bosib ko'ramiz: son o'zi oshyapti.",
        'Жмём на адрес, держа Ctrl, и в браузере открылся наш первый React-сайт! Нажмём кнопку: число растёт само.',
        'We click the address while holding Ctrl, and our first React site opens in the browser! Let’s click the button: the number grows by itself.'),
      L3("Endi topishmoqqa qaytamiz. localhost bu sizning kompyuteringiz degani. Bu manzil faqat shu kompyuterda ochiladi, do'stingizning telefonida emas.",
        'А теперь вернёмся к загадке. localhost — это твой компьютер. Этот адрес открывается только на этом компьютере, а не на телефоне друга.',
        "Now back to the riddle. localhost means your computer. This address opens only on this computer, not on a friend's phone."),
      L3("Loyiha papkasiga qarang. node_modules papkasiga tegmaymiz.",
        'Посмотри на папку проекта. Папку node_modules не трогаем.',
        "Look at the project folder. We don't touch the node_modules folder."),
      L3("package.json ichida paketlar ro'yxati turibdi.",
        'В package.json лежит список пакетов.',
        'package.json holds the list of packages.'),
      L3("src papkasidagi App.jsx faylida esa biz ishlaymiz.",
        'А работаем мы в файле App.jsx в папке src.',
        'And we work in the App.jsx file in the src folder.')
    ],
    help: [
      L3("Brauzerdagi manzilga va chapdagi papkalarga qarang.", 'Посмотри на адрес в браузере и на папки слева.', 'Look at the address in the browser and the folders on the left.'),
      L3("npm run dev ishlab turgan paytda sayt sizning kompyuteringizda ochiladi.", 'Пока работает npm run dev, сайт открывается на твоём компьютере.', 'While npm run dev is running, the site opens on your computer.'),
      L3("Shaxsiy kundalikka o'xshaydi: u faqat sizning stolingizda turadi.", 'Как личный дневник: он лежит только на твоём столе.', 'Like a personal diary: it stays only on your desk.')
    ],
    tags: {
      nm: L3('tegmaymiz', 'не трогаем', "don't touch"),
      pkg: L3("paketlar ro'yxati", 'список пакетов', 'list of packages'),
      main: L3("App'ni ishga tushiradi", 'запускает App', 'starts App'),
      app: L3('shu yerda ishlaymiz', 'работаем здесь', 'we work here')
    }
  },
  // Внутри проекта (21.12.2026, решение — docs/resheniya-react/urok-02/05-loyiha-tuzilishi.md)
  s8b: {
    eyebrow: L3('Loyiha ichida', 'Внутри проекта', 'Inside the project'),
    ask: L3("Kuzating: har bir faylning o'z ishi bor", 'Смотри: у каждого файла своя работа', 'Watch: every file has its own job'),
    askDone: L3('Zanjir: index.html, main.jsx, App.jsx', 'Цепочка: index.html, main.jsx, App.jsx', 'The chain: index.html, main.jsx, App.jsx'),
    // 21.12.2026 (docs/resheniya-react/ujatie-rechi.md): речь ужата — цепочка index.html · root → main.jsx → App.jsx
    // целиком, второстепенное одной фразой; подписи у файлов на экране прежние.
    steps: [
      L3("Loyiha papkasini to'liq ochamiz. Har bir faylning o'z ishi bor.",
        'Откроем папку проекта целиком. У каждого файла своя работа.',
        "Let's open the whole project folder. Every file has its own job."),
      L3("index.html ichida faqat root degan bo'sh div bor. Sayt aynan shu qutiga chiziladi.",
        'В index.html только пустой div с id root. Сайт рисуется как раз в эту коробку.',
        'index.html holds only an empty div with the id root. The site is drawn right into this box.'),
      L3("Bu qutiga App'ni kim qo'yadi? main.jsx! U root qutisini topadi va ichiga App'ni chizadi.",
        'Кто кладёт App в эту коробку? main.jsx! Он находит коробку root и рисует в ней App.',
        'Who puts App into this box? main.jsx! It finds the root box and draws App inside it.'),
      L3("App.jsx esa sahifaning o'zi. Biz shu faylda ishlaymiz.",
        'А App.jsx — это сама страница. Мы работаем в этом файле.',
        'And App.jsx is the page itself. We work in this file.'),
      L3("Ko'rinish CSS fayllarda: App.css App uchun, index.css butun sahifa uchun.",
        'Внешний вид — в CSS-файлах: App.css для App, index.css для всей страницы.',
        'The look lives in CSS files: App.css is for App, index.css is for the whole page.'),
      L3("Rasmlar assets papkasida turadi.",
        'Картинки лежат в папке assets.',
        'Pictures live in the assets folder.'),
      L3("public'dagi fayllar brauzerga o'zgarmasdan beriladi, masalan varaqdagi belgi.",
        'Файлы из public браузер получает как есть, например значок на вкладке.',
        'Files in public go to the browser as they are, like the icon on the tab.'),
      L3("Qolgan fayllar sozlamalar, ularga hozircha tegmaymiz.",
        'Остальные файлы — настройки, их пока не трогаем.',
        "The other files are settings, we don't touch them for now.")
    ],
    help: [
      L3("Ko'k chiziq qaysi faylda turibdi? O'sha faylning ishini tinglang.", 'На каком файле горит подсветка? Послушай, какая у него работа.', 'Which file is highlighted? Listen to what its job is.'),
      L3("Zanjirga qarang: index.html, main.jsx, App.jsx va sahifa. Qolgan fayllar sozlamalar, node_modules'ga esa umuman tegmaymiz.", 'Посмотри на цепочку: index.html, main.jsx, App.jsx и страница. Остальные файлы — настройки, а node_modules не трогаем вовсе.', 'Look at the chain: index.html, main.jsx, App.jsx and the page. The other files are settings, and we never touch node_modules.'),
      L3("Uyga o'xshaydi: index.html bo'sh xona, main.jsx kalit, App.jsx esa xonadagi narsalar.", 'Как дом: index.html — пустая комната, main.jsx — ключ, а App.jsx — вещи в комнате.', 'Like a house: index.html is an empty room, main.jsx is the key, and App.jsx is the things in the room.')
    ],
    tags: {
      index: L3("bo'sh quti: root", 'пустая коробка root', 'empty root box'),
      appCss: L3("App ko'rinishi", 'вид App', "App's look"),
      indexCss: L3("sahifa ko'rinishi", 'вид страницы', 'page look'),
      assets: L3('kod uchun rasmlar', 'картинки для кода', 'pictures for code'),
      pub: L3("o'zgarmasdan beriladi", 'отдаётся как есть', 'served as is'),
      cfg: L3('sozlama', 'настройка', 'settings'),
      readme: L3('loyiha haqida', 'о проекте', 'about'),
      lock: L3('aniq versiyalar', 'точные версии', 'exact versions')
    },
    chain: [L3('index.html · root', 'index.html · root', 'index.html · root'), L3('main.jsx', 'main.jsx', 'main.jsx'), L3('App.jsx', 'App.jsx', 'App.jsx'), L3('sahifa', 'страница', 'page')]
  },
  s8c: {
    eyebrow: L3('Faylni toping', 'Найди файл', 'Find the file'),
    say: [L3("Endi o'zingiz toping. Papkadagi kerakli faylni bosing.", 'Теперь найди сам. Нажми на нужный файл в папке.', 'Now find it yourself. Tap the right file in the folder.')],
    ask: L3('Sahifa kodi yoziladigan faylni bosing', 'Нажми на файл, в котором пишется код страницы', 'Tap the file where the page code is written'),
    askDone: L3('Zanjir tayyor: index.html, main.jsx, App.jsx', 'Цепочка готова: index.html, main.jsx, App.jsx', 'The chain is ready: index.html, main.jsx, App.jsx'),
    rounds: [
      { q: L3('Sahifa kodi yoziladigan faylni bosing', 'Нажми на файл, в котором пишется код страницы', 'Tap the file where the page code is written'),
        right: L3("Ha, App.jsx sahifaning o'zi.", 'Да, App.jsx — это сама страница.', 'Yes, App.jsx is the page itself.'),
        hints: [
          L3("Biz qaysi faylda ishlaymiz? Oldingi ekranni eslang.", 'В каком файле мы работаем? Вспомни прошлый экран.', 'Which file do we work in? Remember the last screen.'),
          L3("U src papkasida, nomi App, kengaytmasi jsx.", 'Он в папке src, называется App, расширение jsx.', "It's in the src folder, named App, with the jsx extension."),
          L3("App.jsx faylini bosing.", 'Нажми на файл App.jsx.', 'Tap the App.jsx file.')
        ] },
      { q: L3("App'ni root qutisiga qo'yadigan faylni bosing", 'Нажми на файл, который кладёт App в коробку root', 'Tap the file that puts App into the root box'),
        right: L3("To'g'ri, main.jsx saytni ishga tushiradi.", 'Верно, main.jsx запускает сайт.', 'Right, main.jsx starts the site.'),
        hints: [
          L3("Qaysi fayl saytni ishga tushiradi?", 'Какой файл запускает сайт?', 'Which file starts the site?'),
          L3("U ham src papkasida, nomi main.", 'Он тоже в папке src, называется main.', "It's also in the src folder, named main."),
          L3("main.jsx faylini bosing.", 'Нажми на файл main.jsx.', 'Tap the main.jsx file.')
        ] },
      { q: L3("Bo'sh root qutisi turgan faylni bosing", 'Нажми на файл, где стоит пустая коробка root', 'Tap the file that holds the empty root box'),
        hints: [
          L3("Brauzer birinchi bo'lib qaysi faylni ochadi?", 'Какой файл браузер открывает первым?', 'Which file does the browser open first?'),
          L3("U src ichida emas, loyiha papkasining o'zida. Kengaytmasi html.", 'Он не в src, а прямо в папке проекта. Расширение html.', "It's not in src but right in the project folder. The extension is html."),
          L3("index.html faylini bosing.", 'Нажми на файл index.html.', 'Tap the index.html file.')
        ] }
    ],
    empty: L3('Faylni bosing, u shu yerda ochiladi', 'Нажми на файл, и он откроется здесь', 'Tap a file and it opens here'),
    ok: L3("Zanjir tayyor! Brauzer index.html'ni ochadi, main.jsx esa App'ni root qutisiga qo'yadi.", 'Цепочка готова! Браузер открывает index.html, а main.jsx кладёт App в коробку root.', 'The chain is ready! The browser opens index.html, and main.jsx puts App into the root box.'),
    what: {
      index: L3("Bu index.html: unda faqat bo'sh root qutisi bor.", 'Это index.html: в нём только пустая коробка root.', 'This is index.html: it only has the empty root box.'),
      main: L3("Bu main.jsx: u App'ni root qutisiga qo'yadi.", 'Это main.jsx: он кладёт App в коробку root.', 'This is main.jsx: it puts App into the root box.'),
      app: L3("Bu App.jsx: sahifa kodi shu yerda.", 'Это App.jsx: здесь код страницы.', 'This is App.jsx: the page code is here.'),
      css: L3("Bu CSS fayl: unda faqat ko'rinish, kod yo'q.", 'Это CSS-файл: в нём только внешний вид, кода нет.', 'This is a CSS file: it holds only the look, no code.'),
      src: L3("Bu src papkasi. Kerakli faylni uning ichidan yoki tashqarisidan qidiring.", 'Это папка src. Ищи нужный файл внутри неё или рядом.', 'This is the src folder. Look for the right file inside it or next to it.'),
      assets: L3("Bu assets: bu yerda rasmlar turadi.", 'Это assets: тут лежат картинки.', 'This is assets: pictures live here.'),
      pub: L3("Bu public: fayllar brauzerga o'zgarmasdan beriladi.", 'Это public: файлы отдаются браузеру как есть.', 'This is public: files go to the browser as they are.'),
      nm: L3("Bu node_modules: paketlar shu yerda, unga tegmaymiz.", 'Это node_modules: здесь пакеты, его не трогаем.', "This is node_modules: packages live here, we don't touch it."),
      pkg: L3("Bu paketlar ro'yxati, sahifa emas.", 'Это список пакетов, а не страница.', 'This is the list of packages, not the page.'),
      cfg: L3("Bu sozlama fayli: uni hozircha o'zgartirmaymiz.", 'Это файл настроек: его пока не меняем.', "This is a settings file: we don't change it for now."),
      readme: L3("Bu README: loyiha haqida qisqa yozuv.", 'Это README: короткое описание проекта.', 'This is README: a short description of the project.')
    }
  },
  s9: {
    eyebrow: L3("Birinchi o'zgarish", 'Первая правка', 'First edit'),
    say: [L3("Endi saytni o'zimizniki qilamiz! App.jsx faylida sarlavha qatori bor. Unda hozir Get started deb yozilgan.",
      'Теперь сделаем сайт своим! В файле App.jsx есть строка заголовка. Сейчас там написано Get started.',
      "Now let's make the site our own! The App.jsx file has a heading line. Right now it says Get started.")],
    ask: L3("Sarlavhaga o'z saytingiz nomini yozing va «Saqlash»ni bosing", 'Напиши в заголовке название своего сайта и нажми «Сохранить»', "Write your site's name in the heading and press «Save»"),
    askDone: L3("Sarlavha o'zgardi, sahifa o'zi yangilandi", 'Заголовок поменялся, страница обновилась сама', 'The heading changed and the page updated itself'),
    no: {
      empty: L3("Sarlavha bo'sh qoldi. Unga biror nom yozing.", 'Заголовок остался пустым. Напиши в нём какое-нибудь название.', 'The heading is empty. Write some name in it.'),
      same: L3("Bu hali eski nom. O'z saytingiz nomini yozing.", 'Это ещё старое название. Напиши название своего сайта.', "That's still the old name. Write your own site's name."),
      tags: L3("Hechqisi yo'q! Teglar allaqachon turibdi. Ular o'rtasiga faqat nomni yozing.", 'Ничего страшного! Теги уже стоят. Между ними пиши только название.', 'No problem! The tags are already there. Write only the name between them.')
    },
    ok: L3("Voy-voy, qarang! Saqladik va brauzer o'zi yangilandi. Hech narsani qayta ochmadik!", 'Ух ты, смотри! Мы сохранили, и браузер обновился сам. Ничего не открывали заново!', "Wow, look! We saved and the browser updated by itself. We didn't reopen anything!"),
    hints: [
      L3("h1 teglari orasidagi so'zni o'zgartiring.", 'Поменяй слова между тегами h1.', 'Change the words between the h1 tags.'),
      L3("Get started so'zlarini o'chirib, o'z saytingiz nomini yozing. Keyin «Saqlash»ni bosing.", 'Сотри Get started и напиши название своего сайта. Потом нажми «Сохранить».', "Delete Get started and type your site's name. Then press «Save»."),
      L3("Masalan: Kodi Run. Shuni yozib, «Saqlash»ni bosing.", 'Например: Kodi Run. Напиши это и нажми «Сохранить».', 'For example: Kodi Run. Type it and press «Save».')
    ],
    fresh: L3("o'zi yangilandi", 'обновилось само', 'updated by itself')
  },
  s10: {
    eyebrow: L3("To'g'rimi?", 'Верно?', 'True?'),
    say: [L3("Endi to'rtta gapni tekshiramiz. Qaysi biri to'g'ri, qaysi biri yo'q?", 'Теперь проверим четыре утверждения. Отличи верное от неверного.', "Now let's check four statements. Tell the true ones from the false ones.")],
    ask: L3("Gap to'g'rimi? «Ha» yoki «Yo'q»ni bosing", 'Утверждение верное? Нажми «Да» или «Нет»', 'Is the statement true? Tap «Yes» or «No»'),
    askDone: L3("Hammasi to'g'ri topildi", 'Всё найдено верно', 'All answered correctly'),
    items: [
      Object.assign(L3("Terminalni yopsak ham, sayt ishlayveradi.", 'Даже если закрыть терминал, сайт будет работать.', 'Even if we close the terminal, the site keeps running.'), { mark: false }),
      Object.assign(L3("node_modules papkasini o'zimiz qo'lda yozamiz.", 'Папку node_modules мы пишем сами, руками.', 'We write the node_modules folder ourselves, by hand.'), { mark: false }),
      Object.assign(L3("Do'stim localhost:5173 manzilini o'z telefonida ochadi.", 'Друг откроет адрес localhost:5173 на своём телефоне.', 'My friend will open localhost:5173 on their phone.'), { mark: false }),
      Object.assign(L3("Faylni saqlasak, brauzer o'zi yangilanadi.", 'Если сохранить файл, браузер обновится сам.', 'If we save the file, the browser updates by itself.'), { mark: true })
    ],
    why: [
      L3("npm run dev to'xtasa, sayt ham to'xtaydi. Ishlayotganda terminalni yopmaymiz.", 'Если npm run dev остановится, остановится и сайт. Пока он работает, терминал не закрываем.', "If npm run dev stops, the site stops too. While it runs, we don't close the terminal."),
      L3("Bu papkani npm install o'zi to'ldiradi.", 'Эту папку сама заполняет команда npm install.', 'The npm install command fills this folder by itself.'),
      L3("localhost bu o'z kompyuteringiz. Internetga keyinroq chiqaramiz.", 'localhost — это твой собственный компьютер. В интернет сайт выложим позже.', "localhost is your own computer. We'll put the site on the internet later."),
      L3("Vite saqlangan faylni sezadi va sahifani o'zi yangilaydi.", 'Vite замечает сохранённый файл и сам обновляет страницу.', 'Vite notices the saved file and updates the page by itself.')
    ],
    right: [
      L3("To'g'ri!", 'Верно!', 'Right!'),
      L3("Zo'r!", 'Отлично!', 'Great!'),
      L3('Topdingiz!', 'В точку!', 'Spot on!'),
      L3("Barakalla, to'rttasi ham to'g'ri!", 'Молодец, все четыре верно!', 'Well done, all four are right!')
    ]
  },
  e1: {
    eyebrow: L3('Xulosa', 'Итог', 'Summary'),
    say: [
      L3("Esingizdami, do'stlarim ham ko'radi degandim? Adashibman! localhost faqat o'z kompyuterimizda ochiladi. Internetga chiqarishni kurs oxirida o'rganamiz.",
        'Помнишь, я говорил, что друзья тоже увидят сайт? Я ошибся! localhost открывается только на нашем компьютере. Выкладывать в интернет научимся в конце курса.',
        "Remember I said my friends would see it too? I was wrong! localhost opens only on our own computer. We'll learn to put it online at the end of the course."),
      L3("Bugun Node.js va npm o'rnatdik, create vite bilan loyiha yaratdik, uni npm run dev bilan ishga tushirdik. Ishimiz esa App.jsx faylida bo'ladi.",
        'Сегодня мы поставили Node.js и npm, создали проект через create vite и запустили его командой npm run dev. А работать будем в файле App.jsx.',
        'Today we installed Node.js and npm, created a project with create vite and started it with npm run dev. And our work will happen in the App.jsx file.'),
      L3("App.jsx ichidagi HTML teglariga o'xshagan kod qanday ishlaydi? Keyingi darsda JSX bilan tanishamiz!",
        'Как работает код в App.jsx, похожий на HTML-теги? На следующем уроке познакомимся с JSX!',
        "How does the code in App.jsx that looks like HTML tags work? Next lesson we'll meet JSX!")
    ],
    ask: L3('Birinchi React loyihangiz ishlayapti', 'Твой первый React-проект работает', 'Your first React project is running'),
    roles: [L3('Node.js', 'Node.js', 'Node.js'), L3('npm', 'npm', 'npm'), L3('create vite', 'create vite', 'create vite'), L3('npm run dev', 'npm run dev', 'npm run dev'), L3('App.jsx', 'App.jsx', 'App.jsx')]
  }
};
