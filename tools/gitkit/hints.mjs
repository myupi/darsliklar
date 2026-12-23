// Наводящие подсказки лампочки курса «Git и GitHub» (23.12.2026, проверка курса, пп. 7 и 9: раньше первое же нажатие
// показывало готовую команду, а на экранах «угадай» и «по порядку» лампочка молчала).
// Ступени: 1 — куда смотреть, 2 — что сделать, 3 — образец (cfg.sample) или первая строка порядка (cfg.first).
// Массив — на весь экран; { R1: […], R2: […], R2t: […] } — по раундам (t — раунд-близнец). [узбекский, русский, английский]
export const HINTS = {
  '02': {
    s3: [
      ["Satr boshidagi yo'lga qarang: hozir qaysi papkadasiz?", 'Посмотри на путь в начале строки: в какой ты папке?', 'Look at the path at the start of the line: which folder are you in?'],
      ["ls ichidagini ko'rsatadi, cd ichkariga kiradi, ikki nuqta bir pog'ona tepaga chiqaradi.", 'ls показывает содержимое, cd входит внутрь, две точки поднимают на ступень.', 'ls shows what is inside, cd goes in, two dots go one step up.']
    ],
    s5: [
      ["Daraxtdan rasmlar papkasini toping: u qaysi papkaning ichida?", 'Найди в дереве папку rasmlar: внутри какой папки она лежит?', 'Find the rasmlar folder in the tree: which folder is it inside?'],
      ["Oldin sayt papkasiga, keyin rasmlar papkasiga kiring. Oxirida ls yozing.", 'Сначала зайди в sayt, потом в rasmlar. В конце напиши ls.', 'First go into sayt, then into rasmlar. Type ls at the end.']
    ],
    s8: [
      ["portfolio papkasi loyihalar ichida. loyihalar esa daraxtda qayerda?", 'portfolio лежит внутри loyihalar. А где в дереве сама loyihalar?', 'portfolio is inside loyihalar. And where is loyihalar in the tree?'],
      ["Oldin loyihalar papkasiga, keyin portfolio papkasiga kiring. Oxirida ls yozing.", 'Сначала зайди в loyihalar, потом в portfolio. В конце напиши ls.', 'First go into loyihalar, then into portfolio. Type ls at the end.']
    ]
  },
  '03': {
    s3: {
      R1: [["Ismni qo'shtirnoq ichiga yozing.", 'Впиши имя между кавычками.', 'Type the name between the quotes.'], ["Ism ikki so'zdan bo'lsa ham, qo'shtirnoq bitta juft.", 'Даже если в имени два слова, кавычки одни на всё имя.', 'Even a two-word name goes inside one pair of quotes.']],
      R2: [["O'ylab topilgan pochta ham bo'ladi, faqat @ belgisi kerak.", 'Подойдёт и придуманная почта, только нужен знак @.', 'A made-up email is fine, it just needs the @ sign.'], ["Oldin ism, keyin @ belgisi, keyin example.com.", 'Сначала имя, потом знак @, потом example.com.', 'First a name, then the @ sign, then example.com.']],
      R3: [["Qator oxirida asosiy branch nomi yetishmayapti.", 'В конце строки не хватает имени основной ветки.', 'The name of the main branch is missing at the end of the line.'], ["Asosiy branch nomi: main.", 'Имя основной ветки: main.', 'The name of the main branch: main.']]
    },
    s5: {
      R1: [["init papkani kuzatishni boshlaydi, xolos. Hali commit qilganmizmi?", 'init только начинает следить за папкой. А commit мы уже делали?', 'init only starts watching the folder. Have we made a commit yet?']],
      R1t: [[".git papkasi allaqachon bor. Git uni o'chirib yuboradimi?", 'Папка .git уже есть. Станет ли Git её стирать?', 'The .git folder is already there. Would Git erase it?']],
      R2: [["Fayllar bor, lekin add hali bo'lmagan. Git ularni qaysi rangda ko'rsatadi?", 'Файлы есть, но add ещё не было. Каким цветом Git их покажет?', 'The files are there, but there was no add yet. What colour will Git show them in?']],
      R3: [["Satr boshidagi yo'lga qarang: Git siz turgan papkani kuzatadi.", 'Посмотри на путь в начале строки: Git следит за папкой, где ты стоишь.', 'Look at the path at the start of the line: Git watches the folder you are in.']]
    },
    s6: {
      R1: [["Terminal hozir ish stolida turibdi. Oldin qayerga kirish kerak?", 'Терминал сейчас на рабочем столе. Куда нужно зайти сначала?', 'The terminal is on the desktop now. Where do you need to go first?'], ["Oldin sayt papkasiga kiring, keyin git init yozing.", 'Сначала зайди в папку sayt, потом напиши git init.', 'First go into the sayt folder, then type git init.']],
      R2: [["Git'dan ahvolni so'raydigan buyruq kerak.", 'Нужна команда, которая спрашивает у Git, как дела.', 'You need the command that asks Git how things are.'], ["git so'zidan keyin status deb yozing.", 'После слова git напиши status.', 'After the word git, type status.']]
    }
  },
  '04': {
    s2: {
      R1: [["add qutiga faqat nomi yozilgan faylni soladi.", 'add кладёт в коробку только тот файл, чьё имя написано.', 'add puts only the named file into the box.']],
      R2: [["commit faqat qutidagi fayllarni saqlaydi. Qutida nima bor?", 'commit сохраняет только то, что в коробке. Что там лежит?', 'commit saves only what is in the box. What is in there?']],
      R2t: [["Git nomsiz versiya saqlamaydi. U nomni qayerdan oladi?", 'Без подписи Git версию не сохранит. Откуда он её возьмёт?', "Git won't save a version without a message. Where will it get one?"]],
      R3: [["Fayl o'zgardi, lekin add hali bo'lmadi.", 'Файл изменился, но add ещё не было.', 'The file changed, but there was no add yet.']]
    },
    s3: {
      R1: [["Qaysi buyruq fayllarni qutiga soladi?", 'Какая команда кладёт файлы в коробку?', 'Which command puts the files into the box?'], ["git add va nuqta. Nuqta hamma fayllar degani.", 'git add и точка. Точка значит «все файлы».', 'git add and a dot. The dot means all files.']],
      R2: [["Qo'shtirnoq ichiga nom yozing: bu qanday versiya?", 'Впиши подпись между кавычками: что это за версия?', 'Type a message between the quotes: what version is this?'], ["Masalan, Add first version: birinchi versiya.", 'Например, Add first version: первая версия.', 'For example, Add first version.']],
      R3: [["Qadamlar o'sha: oldin quti, keyin versiya.", 'Шаги те же: сначала коробка, потом версия.', 'The same steps: first the box, then the version.'], ["Oldin git add style.css, keyin git commit va nom.", 'Сначала git add style.css, потом git commit с подписью.', 'First git add style.css, then git commit with a message.']]
    },
    s5: [
      ["Oldin nima bo'ladi: buyruqmi yoki fayldagi o'zgarishmi?", 'Что бывает раньше: команда или правка в файле?', 'What comes first: a command or a change in the file?'],
      ["O'zgarish, status, add, commit va oxirida yana status.", 'Правка, status, add, commit и в конце снова status.', 'The change, status, add, commit, and status again at the end.']
    ],
    s7: [
      ["Oldin pastdagi tugmani bosing, keyin qaysi fayl qizarganiga qarang.", 'Сначала нажми кнопку внизу, потом посмотри, какой файл покраснел.', 'First press a button below, then look which file turned red.'],
      ["Keyin git add va nuqta, so'ng git commit. Nomda nima qo'shilgani aytilsin.", 'Дальше git add и точка, потом git commit. В подписи скажи, что добавилось.', 'Then git add and a dot, then git commit. Say in the message what was added.']
    ]
  },
  '05': {
    s3: {
      R1: [["Qisqa log'da har bir commit bitta qator egallaydi.", 'В коротком log каждый commit занимает одну строку.', 'In the short log each commit takes one line.']],
      R2: [["log eng yangi versiyadan boshlanadi.", 'log начинается с самой новой версии.', 'log starts with the newest version.']],
      R3: [["HEAD hozir qayerda turganingizni ko'rsatadi.", 'HEAD показывает, где ты сейчас стоишь.', 'HEAD shows where you are now.']]
    },
    s5: {
      R1: [["Muallif Author so'zi bilan boshlanadigan qatorda yozilgan.", 'Автор записан в строке, которая начинается со слова Author.', 'The author is on the line that starts with the word Author.'], ["Oxirgi commit eng tepada turadi: eng yuqoridagi Author qatori kerak.", 'Последний commit стоит сверху: нужна самая верхняя строка Author.', 'The latest commit is on top: you need the topmost Author line.']],
      R2: [["Nomlar inglizcha: colour rang degani.", 'Подписи по-английски: colour значит «цвет».', 'Look at the messages: which one is about colour?'], ["Change colour yozilgan qatorni toping.", 'Найди строку с подписью Change colour.', 'Find the line that says Change colour.']]
    },
    s7: {
      R1: [["Minus oldin nima bo'lganini, plyus endi nima borligini ko'rsatadi.", 'Минус показывает, что было, а плюс, что стало.', 'Minus shows what was there, plus shows what is there now.']],
      R2: [["diff papkani quti bilan solishtiradi. O'zgarish esa hozir qayerda?", 'diff сравнивает папку с коробкой. А где сейчас изменение?', 'diff compares the folder with the box. And where is the change now?']]
    }
  },
  '06': {
    s2: {
      R1: [["restore faylni o'zgartiradi. Tarixga tegadimi?", 'restore меняет файл. А историю он трогает?', 'restore changes the file. Does it touch the history?']],
      R2: [["restore faylni butunlay oxirgi commit holatiga qaytaradi.", 'restore возвращает весь файл к последнему commit.', 'restore brings the whole file back to the last commit.']],
      R2t: [["Buyruqda qaysi fayl nomi yozilgan?", 'Имя какого файла написано в команде?', 'Which file name is in the command?']],
      R3: [["Fayl oxirgi commit'dan beri o'zgarganmi?", 'Менялся ли файл после последнего commit?', 'Has the file changed since the last commit?']]
    },
    s5: {
      R1: [["O'zgarish yomon va saqlanmagan. Faylni qaysi buyruq qaytaradi?", 'Правка плохая и не сохранена. Какая команда возвращает файл?', 'The change is bad and not saved. Which command brings the file back?']],
      R2: [["Bu o'zgarish yaxshi. Uni bekor qilamizmi yoki saqlaymizmi?", 'Эта правка хорошая. Отменяем её или сохраняем?', 'This change is good. Do we undo it or save it?']],
      R3: [["Buzuq fayl qutiga tushib bo'lgan. Uni oldin u yerdan chiqarish kerak.", 'Сломанный файл уже в коробке. Сначала его надо оттуда достать.', 'The broken file is already in the box. First take it out of there.']]
    },
    s7: [
      ["Qaysi fayl buzilgan, qaysi biri yaxshilangan? Ularni alohida ko'ring.", 'Какой файл сломан, а какой стал лучше? Разбирай их по отдельности.', 'Which file is broken and which got better? Handle them separately.'],
      ["Oldin index.html uchun restore, keyin style.css uchun add va commit.", 'Сначала restore для index.html, потом add и commit для style.css.', 'First restore for index.html, then add and commit for style.css.']
    ]
  },
  '07': {
    s4: {
      R1: [["Qora fon qaysi branchda saqlangan?", 'На какой ветке сохранён тёмный фон?', 'On which branch is the dark background saved?']],
      R2: [["Yulduzcha siz turgan branchni ko'rsatadi.", 'Звёздочка показывает ветку, на которой ты стоишь.', 'The star shows the branch you are on.']],
      R3: [["Git saqlanmagan ishingizni yo'qotishni xohlamaydi.", 'Git не хочет потерять твою несохранённую работу.', "Git doesn't want to lose your unsaved work."]]
    },
    s6: [
      ["Ishlab turgan saytga tegmaslik kerak. commit qaysi branchga tushishi lozim?", 'Рабочий сайт трогать нельзя. На какую ветку должен попасть commit?', "The working site must stay as it is. Which branch should the commit go to?"],
      ["Yangi branch, o'zgarish, add, commit va oxirida main'ga qaytish.", 'Новая ветка, правка, add, commit и в конце назад на main.', 'A new branch, the change, add, commit, and back to main at the end.']
    ],
    s8: [
      ["Tajriba uchun alohida branch kerak. Unga o'zingiz nom bering.", 'Для эксперимента нужна отдельная ветка. Придумай ей имя.', 'The experiment needs its own branch. Give it a name.'],
      ["Oldin git switch -c va nom, keyin tugma, add va commit, oxirida git switch main.", 'Сначала git switch -c и имя, потом кнопка, add и commit, в конце git switch main.', 'First git switch -c and a name, then a button, add and commit, and git switch main at the end.']
    ]
  },
  '08': {
    s3: {
      R1: [["merge branchni siz turgan joyga olib keladi. Hozir qayerdasiz?", 'merge приносит ветку туда, где ты стоишь. А где ты сейчас?', 'merge brings a branch to where you are. And where are you now?']],
      R2: [["merge branchlarni birlashtiradi, lekin o'chirmaydi.", 'merge соединяет ветки, но не удаляет их.', "merge joins branches but doesn't delete them."]],
      R3: [["Kichik -d faqat birlashtirilgan branchni o'chiradi.", 'Маленькая -d удаляет только слитую ветку.', 'The small -d deletes only a merged branch.']]
    },
    s5: [
      ["Branchni qabul qilish uchun qayerda turish kerak?", 'Где нужно стоять, чтобы принять ветку?', 'Where do you need to be to receive the branch?'],
      ["Oldin main'ga o'tamiz, keyin birlashtiramiz, undan keyin branchni o'chiramiz.", 'Сначала перейти на main, потом слить, после этого удалить ветку.', 'First switch to main, then merge, and after that delete the branch.']
    ],
    s7: [
      ["Siz katta-tugma ustidasiz. Uni esa main qabul qilishi kerak.", 'Ты на katta-tugma. А принять её должен main.', 'You are on katta-tugma. But main has to receive it.'],
      ["Oldin main'ga o'ting, keyin merge, oxirida branch -d.", 'Сначала перейди на main, потом merge, в конце branch -d.', 'First switch to main, then merge, and branch -d at the end.']
    ]
  },
  '09': {
    s3: {
      R1: [["HEAD siz turgan branch degani.", 'HEAD значит «ветка, на которой ты стоишь».', 'HEAD means the branch you are on.']],
      R2: [["Git uchun bu belgilar fayldagi oddiy matn.", 'Для Git эти метки просто текст в файле.', 'To Git these markers are just text in the file.']],
      R3: [["Ikki branch bitta joyni o'zgartirdimi yoki har xil joylarnimi?", 'Ветки поменяли одно и то же место или разные?', 'Did the branches change the same place or different places?']]
    },
    s7: {
      R1: [["O'ngdagi saytga qarang: u yerda nima ortiqcha?", 'Посмотри на сайт справа: что на нём лишнее?', "Look at the site on the right: what doesn't belong there?"], ["Faylda tenglik belgilaridan iborat qator qolgan. O'shani bosing.", 'В файле осталась строка из знаков «равно». Нажми её.', 'A line of equals signs is left in the file. Tap it.']]
    }
  },
  '10': {
    s4: {
      R1: [["push faqat commit'larni yuboradi. Bu o'zgarish commit qilinganmi?", 'push отправляет только commit. А эта правка сохранена в commit?', 'push sends only commits. Is this change in a commit?']],
      R2: [["-u qayerga yuborishni eslab qolgan.", '-u уже запомнил, куда отправлять.', '-u has already remembered where to send.']],
      R3: [["git remote add origin'dan keyin nima yozgan edik?", 'Что мы писали после git remote add origin?', 'What did we type after git remote add origin?']]
    },
    s6: [
      ["push commit'ni yuboradi. Demak, oldin u paydo bo'lishi kerak.", 'push отправляет commit. Значит, сначала он должен появиться.', 'push sends a commit. So the commit has to appear first.'],
      ["O'zgarish, add, commit, push.", 'Правка, add, commit, push.', 'The change, add, commit, push.']
    ],
    s8: [
      ["Oldin pastdagi tugmani bosing: faylda yangilik paydo bo'lsin.", 'Сначала нажми кнопку внизу: пусть в файле появится новинка.', 'First press a button below so something new appears in the file.'],
      ["Keyin add, nomi bilan commit va push.", 'Потом add, commit с подписью и push.', 'Then add, commit with a message, and push.']
    ]
  },
  '11': {
    s5: {
      R1: [["Pages index.html faylini bosh papkadan qidiradi.", 'Pages ищет index.html в главной папке репозитория.', 'Pages looks for index.html in the top folder.']],
      R2: [["Internetda katta va kichik harf boshqa-boshqa.", 'В интернете большая и маленькая буквы разные.', 'Online, capital and small letters are different.']],
      R3: [["Pages saytni GitHub'dan oladi. commit u yerga yetib bordimi?", 'Pages берёт сайт с GitHub. Дошёл ли туда commit?', 'Pages takes the site from GitHub. Did the commit get there?']]
    },
    s7: {
      R1: [["Fayl nomini index.html bilan harfma-harf solishtiring.", 'Сравни имя файла с index.html по буквам.', 'Compare the file name with index.html letter by letter.']],
      R2: [["Pages bosh sahifani bitta nom bilan taniydi. Qaysi nom?", 'Pages узнаёт главную страницу по одному имени. По какому?', 'Pages knows the home page by one name. Which one?']],
      R3: [["Koddagi nom va fayl nomini solishtiring: katta harf qayerda?", 'Сравни имя в коде и имя файла: где большая буква?', 'Compare the name in the code and the file name: where is the capital letter?']]
    },
    s8: [
      ["Oldin pastdagi tugma bilan yangilik qo'shing. Keyin uni GitHub'ga yetkazing.", 'Сначала добавь новинку кнопкой внизу. Потом доставь её на GitHub.', 'First add something new with a button below. Then get it to GitHub.'],
      ["add, nomi bilan commit va push. Keyin sayt yig'ilishini kuting.", 'add, commit с подписью и push. Потом подожди, пока сайт соберётся.', 'add, commit with a message, and push. Then wait for the site to build.']
    ]
  },
  '12': {
    s3: {
      R1: [["clone hamma narsani oladi. GitHub manzilini ham olarmikan?", 'clone забирает всё. А адрес GitHub он тоже запоминает?', 'clone takes everything. Does it also remember the GitHub address?']],
      R2: [["Yangilik GitHub'da turibdi. Uni uyga kim olib keladi?", 'Новинка лежит на GitHub. Кто принесёт её домой?', 'The new part is on GitHub. Who brings it home?']],
      R3: [["GitHub'da uydagi kompyuterda yo'q commit bor.", 'На GitHub есть commit, которого дома нет.', 'GitHub has a commit that home does not have.']]
    },
    s6: [
      ["Kecha boshqa kompyuterda ishlagan bo'lsak, kunni nimadan boshlaymiz?", 'Если вчера работали на другом компьютере, с чего начать день?', 'If we worked on another computer yesterday, how do we start the day?'],
      ["pull, o'zgarish, add, commit, push.", 'pull, правка, add, commit, push.', 'pull, the change, add, commit, push.']
    ],
    s8: [
      ["Maktab kompyuterida sayt hali yo'q. Uni qaysi buyruq olib keladi?", 'На школьном компьютере сайта ещё нет. Какая команда его скачает?', 'The school computer has no site yet. Which command downloads it?'],
      ["Maktabda clone, cd, yangilik, add, commit, push. Uyda esa pull.", 'В школе clone, cd, новинка, add, commit, push. А дома pull.', 'At school: clone, cd, something new, add, commit, push. At home: pull.']
    ]
  },
  '13': {
    s4: {
      R1: [["So'rov hali iltimos, xolos. Merge bosilganmi?", 'Запрос пока только просьба. Нажимали ли Merge?', 'The request is only a request so far. Was Merge clicked?']],
      R2: [["So'rov bitta commit'ga emas, butun branchga bog'langan.", 'Запрос связан со всей веткой, а не с одним commit.', 'The request is tied to the whole branch, not to one commit.']],
      R3: [["Merge GitHub'da bo'ldi. Uydagi kompyuter buni biladimi?", 'Merge был на GitHub. Знает ли об этом домашний компьютер?', 'The merge was on GitHub. Does the home computer know about it?']]
    },
    s6: [
      ["So'rovni faqat GitHub'ga yuborilgan branch uchun ochish mumkin.", 'Запрос открывают только для ветки, которая уже на GitHub.', 'A request can be opened only for a branch that is already on GitHub.'],
      ["Branch, commit, push, so'rov, Merge va oxirida pull.", 'Ветка, commit, push, запрос, Merge и в конце pull.', 'A branch, commit, push, the request, Merge, and pull at the end.']
    ],
    s8: [
      ["Oldin o'z branchingizni yarating, keyin pastdagi tugma bilan yangilik qo'shing.", 'Сначала создай свою ветку, потом добавь новинку кнопкой внизу.', 'First create your own branch, then add something new with a button below.'],
      ["push'dan keyin so'rov oching. Izohga yangi commit bilan javob bering, keyin Merge.", 'После push открой запрос. На комментарий ответь новым commit, потом Merge.', 'After push, open a request. Answer the comment with a new commit, then Merge.']
    ]
  },
  '14': {
    s4: {
      R1: [["Vercel saytni GitHub'dan oladi. commit u yerga yetib bordimi?", 'Vercel берёт сайт с GitHub. Дошёл ли туда commit?', 'Vercel takes the site from GitHub. Did the commit get there?']],
      R2: [["Asosiy sayt qaysi branchdan yig'iladi?", 'Из какой ветки собирается основной сайт?', 'Which branch is the main site built from?']],
      R3: [["Merge'dan keyin main'da yangi commit paydo bo'ladi.", 'После Merge в main появляется новый commit.', 'After Merge, main gets a new commit.']]
    },
    s6: [
      ["Vercel repozitoriyni qachon ko'radi: kirishdan oldinmi yoki keyinmi?", 'Когда Vercel видит репозиторий: до входа или после?', 'When does Vercel see the repository: before signing in or after?'],
      ["Kirish, Import, Deploy, keyin commit va push.", 'Вход, Import, Deploy, потом commit и push.', 'Sign in, Import, Deploy, then commit and push.']
    ],
    s8: [
      ["Oldin alohida branch yarating va unda yangilik qiling.", 'Сначала создай отдельную ветку и сделай в ней новинку.', 'First create a separate branch and make something new in it.'],
      ["Branchni push qiling, Preview'ni ko'ring, keyin so'rov ochib, Merge bosing.", 'Отправь ветку, посмотри Preview, потом открой запрос и нажми Merge.', 'Push the branch, look at the Preview, then open a request and click Merge.']
    ]
  },
  '15': {
    s2: {
      R1: [["Daraxtga qarang: papkaning nomi nima?", 'Посмотри на дерево: как называется папка?', 'Look at the tree: what is the folder called?'], ["Papkaga cd va uning nomi bilan kiramiz.", 'В папку входят командой cd и её именем.', 'You go into a folder with cd and its name.']],
      R2: [["Git papkani kuzatishni qaysi buyruqdan boshlaydi?", 'С какой команды Git начинает следить за папкой?', 'Which command makes Git start watching a folder?'], ["git so'zidan keyin init deb yozing.", 'После слова git напиши init.', 'After the word git, type init.']]
    },
    s3: {
      R1: [["commit'dan oldin fayllar qayerga tushadi?", 'Куда попадают файлы перед commit?', 'Where do the files go before a commit?'], ["git add va nuqta yozing.", 'Напиши git add и точку.', 'Type git add and a dot.']],
      R2: [["Endi versiyani saqlaymiz. Unga nom ham kerak.", 'Теперь сохраняем версию. Ей нужна и подпись.', 'Now we save the version. It needs a message too.'], ["git commit, keyin -m va qo'shtirnoq ichida nom.", 'git commit, потом -m и подпись в кавычках.', 'git commit, then -m and a message in quotes.']]
    },
    s4: {
      R1: [["Qaysi buyruq minus va plyus qatorlarni ko'rsatadi?", 'Какая команда показывает строки с минусом и плюсом?', 'Which command shows the minus and plus lines?'], ["git so'zidan keyin diff deb yozing.", 'После слова git напиши diff.', 'After the word git, type diff.']],
      R2: [["Buzuq o'zgarish saqlanmagan. Uni nima bilan bekor qilamiz?", 'Плохая правка не сохранена. Чем её отменить?', 'The bad change is not saved. How do we undo it?'], ["git restore va fayl nomini yozing.", 'Напиши git restore и имя файла.', 'Type git restore and the file name.']]
    },
    s5: [
      ["Tajribani main ustida qilmaymiz. Oldin nima kerak?", 'Эксперимент делают не на main. Что нужно сначала?', "We don't experiment on main. What do we need first?"],
      ["Yangi branch, add, commit, main'ga qaytish va merge.", 'Новая ветка, add, commit, назад на main и merge.', 'A new branch, add, commit, back to main, and merge.']
    ],
    s6: {
      R1: [["Topshiriqni o'qing: qaysi sarlavha qolishi kerak?", 'Прочитай задание: какой заголовок должен остаться?', 'Read the task: which title should stay?'], ["U tepada, hozirgi versiyada: Accept Current Change.", 'Он сверху, в текущей версии: Accept Current Change.', 'It is on top, in the current version: Accept Current Change.']],
      R2: [["Fayl tayyor. Buni Git'ga aytish kerak.", 'Файл готов. Об этом нужно сказать Git.', 'The file is ready. Git has to be told.'], ["Faylni qutiga soladigan buyruqni yozing.", 'Напиши команду, которая кладёт файл в коробку.', 'Type the command that puts the file into the box.']],
      R3: [["Birlashtirish hali tugamadi: versiya saqlanmagan.", 'Слияние ещё не закончено: версия не сохранена.', "The merge isn't finished yet: the version isn't saved."], ["git commit, keyin -m va qo'shtirnoq ichida nom.", 'git commit, потом -m и подпись в кавычках.', 'git commit, then -m and a message in quotes.']]
    },
    s8: {
      R1: [["So'rovning qaysi bo'limi o'zgargan fayllarni ko'rsatadi?", 'Какая вкладка запроса показывает изменённые файлы?', 'Which tab of the request shows the changed files?']],
      R2: [["Do'st o'sha branchga yana commit yubordi. So'rov buni ko'radimi?", 'Друг отправил ещё один commit в ту же ветку. Видит ли это запрос?', 'The friend pushed one more commit to the same branch. Does the request see it?']],
      R3: [["Yangilik GitHub'da, kompyuterda esa yo'q.", 'Новое есть на GitHub, а на компьютере его нет.', "The new part is on GitHub but not on the computer."]]
    },
    s9: [["Ish qayoqqa boryapti: GitHub'gami, GitHub'danmi yoki kompyuterda qoladimi?", 'Куда идёт работа: на GitHub, с GitHub или остаётся на компьютере?', 'Which way does the work go: to GitHub, from GitHub, or does it stay on the computer?']],
    s10: [
      ["Yo'l o'sha: yangilik, quti, versiya, GitHub.", 'Путь тот же: новинка, коробка, версия, GitHub.', 'The same path: something new, the box, a version, GitHub.'],
      ["Pastdagi tugma, keyin add, nomi bilan commit va push.", 'Кнопка внизу, потом add, commit с подписью и push.', 'A button below, then add, commit with a message, and push.']
    ]
  }
};
const L = ([uz, ru, en]) => ({ uz, ru, en });
// Добавить подсказки к текстам урока (свои подсказки решения редактора остаются главнее).
export function withHints(nn, T) {
  const h = HINTS[nn] || {};
  Object.keys(h).forEach((id) => {
    const v = Array.isArray(h[id]) ? h[id].map(L) : Object.fromEntries(Object.keys(h[id]).map((k) => [k, h[id][k].map(L)]));
    T[id] = Object.assign({}, T[id], T[id] && T[id].hints ? {} : { hints: v });
  });
  return T;
}
