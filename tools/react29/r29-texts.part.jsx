// ТЕКСТЫ УРОКА 29 «Сайт в интернете: GitHub и Vercel». Узбекский — дословно из решения (docs/resheniya-react/urok-29.md,
// раздел 3; раунд — urok-29/), русский и английский — тем же смыслом. Отступления по правде: s3.say[0] — настоящие числа
// node_modules (150 МБ, около 1 800 файлов; в решении «80 МБ, 30 000» — решение просило сверить); s10.r[0].say — «Git»
// вместо «git status» (git status показывает папку одной строкой node_modules/, тысячу файлов показывает панель Git в
// VS Code); s7: вопрос загадки — в ask, разгадка — в askDone. Сверх решения (печатное и подсказки): eyebrow, ask показов,
// askDone, чат друга, подписи сервера, s4.hints / no.empty, s9.hints, s10.goal / askFix / hints / last / no.fix / ghost,
// e1.ask / roles, s4.no.missed2 (без README и .oxlintrc.json сайт соберётся — «usiz sayt yig'ilmaydi» про них неправда).
Object.assign(UI, {
  slot: L3("Bu yerga", 'Сюда', 'Here'),
  friend: L3("Do'stim", 'Друг', 'Friend'),
  errT: L3("Bu saytga ulanib bo'lmadi", 'Не удается получить доступ к сайту', 'This site can’t be reached'),
  errD: L3("localhost ulanishni rad etdi.", 'Сайт localhost не позволяет установить соединение.', 'localhost refused to connect.'),
  srvT: L3("Serverda: dist", 'На сервере: dist', 'On the server: dist'),
  noFile: L3("shop degan fayl yo'q", 'файла shop нет', 'no file called shop'),
  order: L3("Tartib", 'Порядок', 'Order'),
  pool: L3("Qadamlar", 'Шаги', 'Steps'),
  scm: L3("Git ko'rayotgan fayllar", 'Файлы, которые видит Git', 'Files Git sees'),
  pc: L3("Kodining kompyuteri", 'Компьютер Коди', "Kodi's computer"),
  friendPh: L3("Do'stimning telefoni", 'Телефон друга', "Friend's phone"),
  ghWill: L3("GitHub'ga ketadi", 'Уйдёт на GitHub', 'Goes to GitHub'),
  ghEmpty: L3("Hali bo'sh", 'Пока пусто', 'Empty for now'),
  noNm: L3("node_modules bu yerda yo'q", 'node_modules здесь нет', 'node_modules is not here'),
  privNote: L3("Repozitoriyni hamma ko'radi: parol va shaxsiy fayl qo'ymang", 'Репозиторий видят все: пароли и личные файлы не кладём', 'Everyone sees the repository: no passwords or personal files'),
  files: L3("fayl", 'файлов', 'files'),
  vcBuild: L3("Vercel yig'yapti", 'Vercel собирает', 'Vercel is building')
});
const C = {
  s1: {
    eyebrow: L3("Havola", 'Ссылка', 'The link'),
    say: [
      L3("Saytimiz tayyor: qidiruv, sahifalar, uch til va serverdan mehmonlar. Do'stimga localhost havolasini yubordim. Qani, uni do'stimning telefonida oching.", 'Наш сайт готов: поиск, страницы, три языка и гости с сервера. Я отправил другу ссылку localhost. Ну-ка, открой её на телефоне друга.', "Our site is ready: search, pages, three languages and guests from the server. I sent my friend the localhost link. Come on, open it on my friend's phone."),
      L3("Ulanib bo'lmadi! localhost bu shu kompyuter degani. Do'stimning telefoni uchun localhost uning telefonining o'zi. Sayt internetda bo'lishi kerak.", 'Не удалось подключиться! localhost значит «этот компьютер». Для телефона друга localhost это сам его телефон. Сайт должен быть в интернете.', "Couldn't connect! localhost means this computer. For my friend's phone, localhost is the phone itself. The site has to be on the internet.")
    ],
    ask: L3("Do'stning telefonida havolani bosing", 'Нажми ссылку на телефоне друга', "Tap the link on the friend's phone"),
    askDone: L3("localhost bu shu kompyuter: sayt internetga chiqishi kerak", 'localhost это этот компьютер: сайт должен выйти в интернет', 'localhost is this computer: the site has to go online'),
    chat: L3("Saytingga havola tashla!", 'Скинь ссылку на свой сайт!', 'Send me a link to your site!')
  },
  s2: {
    eyebrow: L3("Saytni yig'ish", 'Сборка сайта', 'Building the site'),
    say: [
      L3("Brauzer JSX'ni bilmaydi. npm run build buyrug'i saytni yig'adi va oddiy JavaScript'ga aylantiradi. Natija dist papkasida: bitta index.html va siqilgan fayllar.", 'Браузер не знает JSX. Команда npm run build собирает сайт и превращает его в обычный JavaScript. Результат в папке dist: один index.html и сжатые файлы.', "The browser doesn't know JSX. The npm run build command builds the site and turns it into plain JavaScript. The result is in the dist folder: one index.html and compressed files."),
      L3("Internetga aynan dist chiqadi. Yig'ilgan saytni npm run preview bilan ko'rsa ham bo'ladi.", 'В интернет идёт именно dist. Собранный сайт можно посмотреть и через npm run preview.', 'Exactly dist goes online. You can also view the built site with npm run preview.')
    ],
    ask: L3("Kodi saytni yig'adi", 'Коди собирает сайт', 'Kodi builds the site'),
    askDone: L3("Internetga dist papkasi chiqadi", 'В интернет идёт папка dist', 'The dist folder goes online'),
    help: [
      L3("Terminal yozuvlariga va paydo bo'lgan dist papkasiga qarang.", 'Посмотри на строки терминала и на появившуюся папку dist.', 'Look at the terminal lines and at the dist folder that appeared.'),
      L3("build loyihani brauzer tushunadigan fayllarga aylantiradi.", 'build превращает проект в файлы, которые понимает браузер.', 'build turns the project into files the browser understands.'),
      L3("Retseptdan pishgan tort kabi: do'konga retsept emas, tort boradi.", 'Как торт по рецепту: в магазин везут не рецепт, а торт.', 'Like a cake from a recipe: the shop gets the cake, not the recipe.')
    ]
  },
  s3: {
    eyebrow: L3("gitignore", '.gitignore', '.gitignore'),
    say: [
      L3("node_modules'ga qarang: yuz ellik megabayt, qariyb ikki ming fayl! Uni GitHub'ga yuklamaymiz. package.json xaridlar ro'yxati: npm install hammasini shu ro'yxatdan o'zi yuklaydi.", 'Посмотри на node_modules: сто пятьдесят мегабайт, почти две тысячи файлов! На GitHub её не загружаем. package.json — список покупок: npm install сам всё скачает по нему.', "Look at node_modules: one hundred fifty megabytes, almost two thousand files! We don't upload it to GitHub. package.json is a shopping list: npm install downloads everything from it by itself."),
      L3("Git kursida aytgan edik: gitignore React'da bo'ladi. Mana u! Vite uni o'zi yaratgan, ichida node_modules va dist bor. git status ularni ko'rmayapti.", 'В курсе Git мы говорили: gitignore будет в React. Вот он! Vite создал его сам, внутри есть node_modules и dist. git status их не видит.', 'In the Git course we said gitignore would come in React. Here it is! Vite created it by itself, and it has node_modules and dist inside. git status does not see them.')
    ],
    ask: L3("node_modules va gitignore'ga qarang", 'Посмотри на node_modules и .gitignore', 'Look at node_modules and .gitignore'),
    askDone: L3("node_modules va dist Git'ga qo'shilmaydi", 'node_modules и dist не попадают в Git', 'node_modules and dist do not go into Git'),
    help: [
      L3("gitignore ichidagi qatorlarga va git status ro'yxatiga qarang.", 'Посмотри на строки внутри .gitignore и на список git status.', 'Look at the lines inside .gitignore and at the git status list.'),
      L3("gitignore'dagi papka va fayllar Git'ga qo'shilmaydi.", 'Папки и файлы из .gitignore не попадают в Git.', 'Folders and files in .gitignore do not go into Git.'),
      L3("Sayohatga ro'yxat olasiz, butun do'konni emas.", 'В поездку берёшь список, а не весь магазин.', 'On a trip you take a list, not the whole shop.')
    ]
  },
  s4: {
    eyebrow: L3("Nima ketadi?", 'Что уйдёт?', 'What goes?'),
    ask: L3("GitHub'ga ketadigan narsalarni belgilang", 'Отметь, что уйдёт на GitHub', 'Mark what goes to GitHub'),
    askDone: L3("GitHub'ga faqat kerakli fayllar ketadi", 'На GitHub уходят только нужные файлы', 'Only the needed files go to GitHub'),
    hints: [
      L3("Qaysi papka juda katta va qayta yuklanadi? Qaysi birini Vercel o'zi yig'adi?", 'Какая папка огромная и скачивается заново? Какую соберёт Vercel сам?', 'Which folder is huge and gets downloaded again? Which one will Vercel build by itself?'),
      L3("gitignore'dagi ikki papkadan boshqa hammasi ketadi.", 'Уходит всё, кроме двух папок из .gitignore.', 'Everything goes except the two folders from .gitignore.'),
      L3("node_modules va dist'dan boshqa hammasini belgilang.", 'Отметь всё, кроме node_modules и dist.', 'Mark everything except node_modules and dist.')
    ],
    no: {
      modules: L3("node_modules juda katta, u gitignore'da. Uni npm install qayta yuklaydi.", 'node_modules огромная, она в .gitignore. Её заново скачает npm install.', 'node_modules is huge, it is in .gitignore. npm install downloads it again.'),
      dist: L3("Hechqisi yo'q! dist'ni Vercel o'zi yig'adi, GitHub'ga u kerak emas.", 'Ничего страшного! dist Vercel соберёт сам, на GitHub она не нужна.', "No problem! Vercel builds dist by itself, GitHub doesn't need it."),
      missed: L3("Unday emas: bu fayl kerak. Usiz sayt yig'ilmaydi.", 'Не так: этот файл нужен. Без него сайт не соберётся.', "Not quite: this file is needed. Without it the site won't build."),
      missed2: L3("Bu fayl ham loyihaniki, u ham GitHub'ga ketadi.", 'Этот файл тоже часть проекта, он тоже уходит на GitHub.', 'This file is part of the project too, it goes to GitHub as well.'),
      empty: L3("Oldin GitHub'ga ketadiganlarni belgilang.", 'Сначала отметь, что уйдёт на GitHub.', 'First mark what goes to GitHub.')
    },
    ok: L3("Barakalla! GitHub'ga faqat kerakli fayllar ketadi.", 'Молодец! На GitHub уходят только нужные файлы.', 'Well done! Only the needed files go to GitHub.')
  },
  s5: {
    eyebrow: L3("GitHub'ga", 'На GitHub', 'To GitHub'),
    say: [
      L3("Endi Git kursidagidek: git init, hammasini qo'shamiz va commit qilamiz. GitHub'da kodi-run repozitoriyini ochamiz.", 'Теперь как в курсе Git: git init, добавляем всё и делаем commit. На GitHub создаём репозиторий kodi-run.', 'Now just like in the Git course: git init, we add everything and commit. On GitHub we create the kodi-run repository.'),
      L3("remote qo'shamiz va push. GitHub'da fayllarimiz bor, node_modules yo'q. Repozitoriyni hamma ko'radi: parol va shaxsiy fayllarni unga qo'ymang.", 'Добавляем remote и push. На GitHub наши файлы, а node_modules нет. Репозиторий видят все: пароли и личные файлы туда не кладём.', "We add remote and push. Our files are on GitHub, and node_modules isn't. Everyone can see the repository: never put passwords or personal files in it.")
    ],
    ask: L3("Kodi kodni GitHub'ga yuklaydi", 'Коди загружает код на GitHub', 'Kodi uploads the code to GitHub'),
    askDone: L3("Kod GitHub'da, node_modules'siz", 'Код на GitHub, без node_modules', 'The code is on GitHub, without node_modules'),
    help: [
      L3("Terminal buyruqlariga va GitHub'dagi fayllar ro'yxatiga qarang.", 'Посмотри на команды терминала и на список файлов на GitHub.', 'Look at the terminal commands and at the file list on GitHub.'),
      L3("Kod GitHub'da saqlanadi, endi uni Vercel ola oladi.", 'Код хранится на GitHub, теперь его может взять Vercel.', 'The code is stored on GitHub, now Vercel can take it.'),
      L3("Kitobingizni kutubxonaga topshirgandek.", 'Как будто сдать книгу в библиотеку.', 'Like handing your book in to the library.')
    ]
  },
  s6: {
    eyebrow: L3("Vercel", 'Vercel', 'Vercel'),
    say: [
      L3("Vercel'da yangi loyiha, kodi-run'ni import qilamiz. Vercel o'zi bildi: bu Vite loyihasi. Buyruq npm run build, natija dist.", 'В Vercel новый проект, импортируем kodi-run. Vercel сам понял: это проект Vite. Команда npm run build, результат dist.', 'A new project in Vercel, we import kodi-run. Vercel figured it out by itself: this is a Vite project. The command is npm run build, the result is dist.'),
      L3("Deploy! Vercel npm install qilyapti, keyin saytni yig'yapti. Tayyor! Havolani ochamiz: bosh sahifa ishlayapti, menyudan do'konga o'tamiz, u ham ishlayapti.", 'Deploy! Vercel делает npm install, потом собирает сайт. Готово! Открываем ссылку: главная работает, через меню переходим в магазин, он тоже работает.', "Deploy! Vercel runs npm install, then builds the site. Done! We open the link: the home page works, we go to the shop through the menu, it works too.")
    ],
    ask: L3("Kodi saytni Vercel'ga chiqaradi", 'Коди выкладывает сайт на Vercel', 'Kodi puts the site on Vercel'),
    askDone: L3("Sayt internetda: kodi-run.vercel.app", 'Сайт в интернете: kodi-run.vercel.app', 'The site is online: kodi-run.vercel.app'),
    help: [
      L3("Framework Preset qatoriga va yig'ish yozuvlariga qarang.", 'Посмотри на строку Framework Preset и на записи сборки.', 'Look at the Framework Preset line and at the build log.'),
      L3("Vercel kodni GitHub'dan olib, o'zi yig'adi va internetga chiqaradi.", 'Vercel берёт код с GitHub, сам собирает и выкладывает в интернет.', 'Vercel takes the code from GitHub, builds it by itself and puts it online.'),
      L3("Tortni do'kon o'zi pishiradi, siz faqat retseptni berasiz.", 'Торт печёт сам магазин, ты даёшь только рецепт.', 'The shop bakes the cake itself, you only give the recipe.')
    ]
  },
  s7: {
    eyebrow: L3("404", '404', '404'),
    say: [
      L3("Do'stim do'kon havolasini to'g'ridan-to'g'ri ochdi. O'ylashimcha, localhost'da ishladi, demak, internetda ham ishlaydi. Qani, ko'ramiz.", 'Друг открыл ссылку на магазин напрямую. Думаю, раз на localhost работало, значит, и в интернете заработает. Давай посмотрим.', "My friend opened the shop link directly. I think since it worked on localhost, it will work online too. Let's see."),
      L3("To'rt yuz to'rt! Serverda shop degan fayl yo'q, faqat bitta index.html bor. localhost'da esa Vite har qanday manzilga index.html berar edi.", 'Четыреста четыре! На сервере нет файла shop, есть только один index.html. А на localhost Vite отдавал index.html на любой адрес.', 'Four hundred four! There is no file called shop on the server, only one index.html. And on localhost, Vite gave index.html for any address.'),
      L3("Topishmoq yechildi: localhost va internet bir xil emas. Menyu orqali Router ishlaydi, to'g'ridan-to'g'ri ochilganda esa server javob beradi.", 'Загадка решена: localhost и интернет — не одно и то же. Через меню работает Router, а при прямом открытии отвечает сервер.', 'Riddle solved: localhost and the internet are not the same. Through the menu Router works, but when opened directly, the server answers.')
    ],
    ask: L3("Topishmoq: localhost'da ishlagan sayt internetda ham xuddi shunday ishlaydimi?", 'Загадка: сайт, который работал на localhost, так же заработает в интернете?', 'Riddle: will a site that worked on localhost work the same way online?'),
    askDone: L3("localhost va internet bir xil emas: to'g'ridan-to'g'ri ochilganda server javob beradi", 'localhost и интернет не одно и то же: при прямом открытии отвечает сервер', 'localhost and the internet are not the same: when opened directly, the server answers'),
    chat: L3("Do'kon havolasini tashla!", 'Скинь ссылку на магазин!', 'Send me the shop link!'),
    help: [
      L3("Manzil satriga va to'rt yuz to'rt sahifasiga qarang.", 'Посмотри на адресную строку и на страницу четыреста четыре.', 'Look at the address bar and at the four hundred four page.'),
      L3("Server manzilga mos fayl qidiradi, Router esa faqat sahifa ochilgandan keyin ishlaydi.", 'Сервер ищет файл под адрес, а Router работает только после того, как страница открылась.', 'The server looks for a file matching the address, and Router works only after the page has opened.'),
      L3("Bino eshigida qo'riqchi xona raqamini bilmasa, ichkariga kiritmaydi.", 'Если охранник у входа не знает номер комнаты, он не пустит внутрь.', "If the guard at the door doesn't know the room number, they won't let you in.")
    ]
  },
  s8: {
    eyebrow: L3("vercel.json", 'vercel.json', 'vercel.json'),
    say: [
      L3("Yechim tayyor fayl: vercel.json. U serverga aytadi: har qanday manzilga index.html ber, qolganini Router hal qiladi.", 'Решение — готовый файл vercel.json. Он говорит серверу: на любой адрес отдавай index.html, остальное решит Router.', 'The fix is a ready-made file: vercel.json. It tells the server: give index.html for any address, Router will handle the rest.'),
      L3("Faylni qo'shamiz, commit va push. Vercel o'zi yig'di. Do'kon havolasi endi to'g'ridan-to'g'ri ochildi, yo'q manzilda esa o'zimizning to'rt yuz to'rt sahifamiz chiqdi.", 'Добавляем файл, commit и push. Vercel всё собрал сам. Магазин теперь открывается напрямую, а несуществующий адрес показывает нашу страницу четыреста четыре.', 'We add the file, commit and push. Vercel built it by itself. The shop now opens directly, and a missing address shows our own four hundred four page.')
    ],
    ask: L3("Kodi vercel.json qo'shadi", 'Коди добавляет vercel.json', 'Kodi adds vercel.json'),
    askDone: L3("Har qanday manzil index.html'ga, sahifani Router tanlaydi", 'Любой адрес — на index.html, страницу выбирает Router', 'Every address goes to index.html, Router picks the page'),
    help: [
      L3("vercel.json ichidagi source va destination'ga qarang.", 'Посмотри на source и destination внутри vercel.json.', 'Look at source and destination inside vercel.json.'),
      L3("Hamma manzil index.html'ga yo'naltiriladi va sahifani Router tanlaydi.", 'Все адреса направляются на index.html, а страницу выбирает Router.', 'Every address is sent to index.html, and Router picks the page.'),
      L3("Qo'riqchiga «hammani qabulxonaga yubor» deb aytilgandek.", 'Как будто охраннику сказали: «всех отправляй в приёмную».', 'As if the guard was told: send everyone to reception.')
    ]
  },
  s9: {
    eyebrow: L3("Saytni yangilash", 'Обновить сайт', 'Updating the site'),
    ask: L3("Saytni yangilash qadamlarini tartib bilan bosing", 'Нажми шаги обновления сайта по порядку', 'Tap the steps for updating the site in order'),
    askDone: L3("Har bir push saytning yangi versiyasi", 'Каждый push — новая версия сайта', 'Every push is a new version of the site'),
    hints: [
      L3("Birinchi o'zgarish qayerda bo'ladi: kompyuterdami yoki internetda?", 'Где первое изменение: на компьютере или в интернете?', 'Where is the first change: on the computer or online?'),
      L3("Oldin kompyuterda, keyin Git, oxirida Vercel.", 'Сначала компьютер, потом Git, в конце Vercel.', 'First the computer, then Git, finally Vercel.'),
      L3("Tartib: src, npm run dev, add, commit, push, Building, yangi sayt.", 'Порядок: src, npm run dev, add, commit, push, Building, новый сайт.', 'Order: src, npm run dev, add, commit, push, Building, new site.')
    ],
    no: {
      order: L3("Bu qadam hali erta. Oldingi qadam nima edi?", 'Этот шаг ещё рано. Какой был шаг перед ним?', 'This step is too early. What was the step before it?'),
      modules: L3("Hechqisi yo'q! node_modules hech qachon yuklanmaydi.", 'Ничего страшного! node_modules никогда не загружают.', 'No problem! node_modules is never uploaded.'),
      dist: L3("Unday emas: dist'ni Vercel o'zi yig'adi.", 'Не так: dist Vercel собирает сам.', 'Not quite: Vercel builds dist by itself.')
    },
    ok: L3("Barakalla! Har bir push saytning yangi versiyasi.", 'Молодец! Каждый push — новая версия сайта.', 'Well done! Every push is a new version of the site.')
  },
  s10: {
    eyebrow: L3("Toping va tuzating", 'Найди и почини', 'Find and fix'),
    ask: L3("Muammoli joyni bosing va tuzating", 'Нажми проблемное место и почини', 'Tap the problem spot and fix it'),
    askFix: L3("Endi tuzatishni tanlang", 'Теперь выбери исправление', 'Now choose the fix'),
    askDone: L3("Sayt yana internetda", 'Сайт снова в интернете', 'The site is online again'),
    r: [
      { say: L3("Git mingdan ortiq fayl ko'rsatyapti, hammasi node_modules ichidan! Commit qilishdan oldin to'xtaymiz. Nimasi yetishmayapti?", 'Git показывает больше тысячи файлов, и все из node_modules! Остановимся до коммита. Чего не хватает?', 'Git is showing over a thousand files, all from node_modules! We stop before the commit. What is missing?') },
      { say: null },
      { say: L3("Vercel yig'ishda to'xtadi. Kompyuteringizda hammasi ishlagan edi-ku. Yozuvni o'qing: qaysi faylni topa olmadi?", 'Vercel остановился на сборке. А ведь на твоём компьютере всё работало. Прочитай запись: какой файл он не нашёл?', 'Vercel stopped while building. But everything worked on your computer. Read the log: which file could it not find?') }
    ],
    goal: [
      L3("Git mingdan ortiq faylni ko'ryapti", 'Git видит больше тысячи файлов', 'Git sees over a thousand files'),
      L3("Do'kon havolasi to'g'ridan-to'g'ri ochilmayapti: 404", 'Ссылка на магазин напрямую не открывается: 404', "The shop link doesn't open directly: 404"),
      L3("Vercel: Build Failed", 'Vercel: Build Failed', 'Vercel: Build Failed')
    ],
    ghost: L3("bu yerda qator yo'q", 'здесь нет строки', 'no line here'),
    hints: [
      L3("Natijaga qarang: Git, server yoki Vercel nima deyapti?", 'Посмотри на результат: что говорит Git, сервер или Vercel?', 'Look at the result: what do Git, the server or Vercel say?'),
      L3("Qaysi fayl bunga javob beradi: gitignore, vercel.json yoki import qatori?", 'Какой файл за это отвечает: .gitignore, vercel.json или строка import?', 'Which file is in charge of this: .gitignore, vercel.json or the import line?')
    ],
    last: [
      L3("gitignore'da node_modules qatori yo'q. Bo'sh joyni bosing va uni qaytaring.", 'В .gitignore нет строки node_modules. Нажми пустое место и верни её.', 'The node_modules line is missing in .gitignore. Tap the empty spot and bring it back.'),
      L3("destination'da index.html'ning oxirgi harfi yo'q. Shu qatorni bosing.", 'В destination у index.html не хватает последней буквы. Нажми эту строку.', 'The last letter of index.html is missing in destination. Tap that line.'),
      L3("Fayl Shop.jsx katta harf bilan, importda esa kichik harf. Import qatorini bosing.", 'Файл Shop.jsx с большой буквы, а в import — с маленькой. Нажми строку import.', 'The file Shop.jsx starts with a capital letter, but the import has a small one. Tap the import line.')
    ],
    no: {
      below: L3("Bu joy yaxshi. Boshqasini qarang.", 'Это место в порядке. Посмотри другое.', 'This spot is fine. Look at another one.'),
      fix: L3("Bu tuzatish yordam bermadi. Natijaga qarang va boshqasini tanlang.", 'Это исправление не помогло. Посмотри на результат и выбери другое.', 'This fix did not help. Look at the result and choose another one.')
    },
    ok: L3("Barakalla! Sayt yana internetda.", 'Молодец! Сайт снова в интернете.', 'Well done! The site is online again.')
  },
  e1: {
    eyebrow: L3("Xulosa", 'Итог', 'Summary'),
    say: [
      L3("Esingizdami, localhost'da ishlagani internetda ham ishlaydi degandim? Adashibman! Internetda server bor, unga vercel.json yo'l ko'rsatadi.", 'Помнишь, я говорил, что если работает на localhost, то заработает и в интернете? Я ошибся! В интернете есть сервер, и путь ему показывает vercel.json.', 'Remember I said that what works on localhost will work online too? I was wrong! Online there is a server, and vercel.json shows it the way.'),
      L3("build saytni yig'adi, node_modules va dist gitignore'da. GitHub'ga push qilamiz, Vercel o'zi yig'adi va internetga chiqaradi. Har bir push yangi versiya.", 'build собирает сайт, node_modules и dist в .gitignore. Делаем push на GitHub, Vercel сам собирает и выкладывает в интернет. Каждый push — новая версия.', 'build builds the site, node_modules and dist are in .gitignore. We push to GitHub, Vercel builds it by itself and puts it online. Every push is a new version.'),
      L3("Siz endi React saytini noldan internetgacha yetkaza olasiz! Yakuniy loyihada o'z saytingizni yasaymiz va internetga chiqaramiz.", 'Теперь ты умеешь довести сайт на React от нуля до интернета! В финальном проекте сделаем твой собственный сайт и выложим его в интернет.', 'Now you can take a React site from zero all the way online! In the final project we will build your own site and put it online.')
    ],
    ask: L3("Sayt internetda", 'Сайт в интернете', 'The site is online'),
    roles: {
      build: L3("build va dist", 'build и dist', 'build and dist'),
      gi: L3(".gitignore", '.gitignore', '.gitignore'),
      push: L3("push → Vercel", 'push → Vercel', 'push → Vercel'),
      vj: L3("vercel.json", 'vercel.json', 'vercel.json'),
      ver: L3("har push yangi versiya", 'каждый push — новая версия', 'every push is a new version')
    }
  }
};
