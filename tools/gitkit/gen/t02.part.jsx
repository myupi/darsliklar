// Тексты урока 2 — дословно из docs/resheniya-git/urok-02/02-redaktor.md (tools/gitkit/texts.mjs).
const TX = {
 "meta": {
  "uz": "2-dars. Terminal: papkalar, cd va ls",
  "ru": "Урок 2. Терминал: папки, cd и ls",
  "en": "Lesson 2. The terminal: folders, cd and ls"
 },
 "ui": {
  "next": {
   "uz": "Birinchi repozitoriy: config, init, status",
   "ru": "Первый репозиторий: config, init, status",
   "en": "First repository: config, init, status"
  },
  "here": {
   "uz": "Siz shu yerdasiz",
   "ru": "Ты здесь",
   "en": "You are here"
  },
  "cur": {
   "uz": "Hozirgi papka",
   "ru": "Текущая папка",
   "en": "Current folder"
  },
  "run": {
   "uz": "Enter",
   "ru": "Enter",
   "en": "Enter",
   "one": true
  },
  "notFound": {
   "uz": "bunday buyruq yo'q",
   "ru": "такой команды нет",
   "en": "no such command"
  }
 },
 "h2": {
  "say": [
   {
    "uz": "Esingizdami? Git tugma bilan emas, buyruqlar bilan ishlaydi. Buyruqlar mana shu oynaga yoziladi: bu terminal. Men ls deb yozdim. Terminal nima javob beradi deb o'ylaysiz?",
    "ru": "Помнишь? Git работает не кнопками, а командами. Команды пишут вот в это окно — это терминал. Я написал ls. Как думаешь, что ответит терминал?",
    "en": "Remember? Git works with commands, not buttons. Commands go into this window: the terminal. I typed ls. What do you think the terminal will answer?"
   },
   {
    "uz": "Ana! Terminal papkalar ro'yxatini ko'rsatdi. Endi men shunday deb o'ylayman: git buyrug'ini qayerda yozsam ham, u baribir sayt papkasida ishlaydi. Shundaymi? Javobini dars oxirida topamiz.",
    "ru": "Вот! Терминал показал список папок. А теперь я думаю так: где бы я ни написал команду git, она всё равно сработает в папке сайта. Так? Ответ найдём в конце урока.",
    "en": "There! The terminal showed a list of folders. Now here’s what I think: wherever I type a git command, it’ll still work in the site folder. Right? We’ll find out at the end of the lesson."
   }
  ],
  "opts": [
   {
    "uz": "Desktop Documents Downloads loyihalar",
    "ru": "Desktop Documents Downloads loyihalar",
    "en": "Desktop Documents Downloads loyihalar",
    "one": true
   },
   {
    "uz": "Sayt brauzerda ochiladi",
    "ru": "Сайт откроется в браузере",
    "en": "The site opens in the browser"
   },
   {
    "uz": "Kompyuterdagi hamma fayllar ro'yxati",
    "ru": "Список всех файлов компьютера",
    "en": "A list of every file on the computer"
   },
   {
    "uz": "Qizil xato xabari chiqadi",
    "ru": "Появится красное сообщение об ошибке",
    "en": "A red error message appears"
   }
  ],
  "askDone": {
   "uz": "Topishmoq: git buyrug'i istalgan joyda sayt papkasida ishlaydimi?",
   "ru": "Загадка: команда git где угодно сработает в папке сайта?",
   "en": "Riddle: does a git command work in the site folder from anywhere?"
  }
 },
 "s1": {
  "steps": [
   {
    "uz": "Bu VS Code ichidagi terminal. Unga buyruq yozamiz, Enter tugmasini bosamiz, javob esa pastda chiqadi.",
    "ru": "Это терминал внутри VS Code. В него пишут команду, нажимают Enter, а ответ появляется ниже.",
    "en": "This is the terminal inside VS Code. You type a command, press Enter, and the answer appears below."
   },
   {
    "uz": "Terminalning boshidagi yozuvga qarang. U siz hozir qaysi papkada turganingizni ko'rsatadi. To'lqin belgisi uy papkasi degani.",
    "ru": "Посмотри на надпись в начале строки. Она показывает, в какой папке ты сейчас стоишь. Значок-волна значит домашняя папка.",
    "en": "Look at the text at the start of the line. It shows which folder you’re in right now. The wave sign means the home folder."
   },
   {
    "uz": "O'ngda papkalar daraxti. To'q sariq belgi xuddi shu papkada turibdi. Diqqat qiling: terminal har doim bitta papkada turadi, buyruqlar ham o'sha yerda ishlaydi.",
    "ru": "Справа — дерево папок. Оранжевая метка стоит в той же папке. Внимание: терминал всегда стоит в одной папке, и команды работают именно там.",
    "en": "On the right is the folder tree. The orange marker is in the same folder. Note: the terminal always stands in one folder, and commands work right there."
   }
  ],
  "help": [
   {
    "uz": "Terminal boshidagi yozuvga va daraxtdagi belgiga qarang.",
    "ru": "Смотри на надпись в начале строки и на метку в дереве.",
    "en": "Look at the text at the start of the line and the marker in the tree."
   },
   {
    "uz": "Terminal bitta papkada turadi. Buyruq o'sha papkada bajariladi.",
    "ru": "Терминал стоит в одной папке. Команда выполняется в ней.",
    "en": "The terminal stands in one folder. A command runs in that folder."
   },
   {
    "uz": "Savdo markazidagi «Siz shu yerdasiz» xaritasiga o'xshaydi.",
    "ru": "Как схема «Вы здесь» в торговом центре.",
    "en": "Like the “You are here” map in a shopping mall."
   }
  ]
 },
 "s2": {
  "steps": [
   {
    "uz": "ls buyrug'i hozirgi papkada nima borligini ko'rsatadi. Mana: Desktop, Documents, loyihalar va boshqalar. Saytimiz Desktop'da, ya'ni ish stolida turibdi.",
    "ru": "Команда ls показывает, что лежит в текущей папке. Вот: Desktop, Documents, loyihalar и другие. Наш сайт лежит в Desktop, то есть на рабочем столе.",
    "en": "The ls command shows what’s in the current folder. Here: Desktop, Documents, loyihalar and more. Our site is in Desktop, that is, on the desktop."
   },
   {
    "uz": "cd buyrug'i papkaga kiradi. cd Desktop deb yozdik — belgi Desktop papkasiga ko'chdi, terminal boshidagi yozuv ham o'zgardi. Endi cd sayt bilan sayt papkasiga kiramiz.",
    "ru": "Команда cd входит в папку. Написали cd Desktop — метка переехала в папку Desktop, и надпись в начале строки тоже изменилась. Теперь cd sayt — и мы в папке sayt.",
    "en": "The cd command goes into a folder. We typed cd Desktop: the marker moved into Desktop, and the text at the start of the line changed too. Now cd sayt takes us into sayt."
   },
   {
    "uz": "Endi ls sayt ichini ko'rsatadi: index.html, style.css va rasmlar papkasi.",
    "ru": "Теперь ls показывает, что внутри sayt: index.html, style.css и папку rasmlar.",
    "en": "Now ls shows what’s inside sayt: index.html, style.css and the rasmlar folder."
   },
   {
    "uz": "Orqaga qanday chiqamiz? cd, bo'sh joy va ikki nuqta. Ikki nuqta bitta pog'ona yuqoridagi papka degani.",
    "ru": "А как выйти обратно? cd, пробел и две точки. Две точки значат папку на ступень выше.",
    "en": "How do we get back out? cd, a space and two dots. Two dots mean the folder one step up."
   }
  ]
 },
 "s3": {
  "say": {
   "uz": "Qani, o'ylab ko'ring: buyruqdan keyin nima bo'ladi?",
   "ru": "Ну-ка, подумай: что будет после команды?",
   "en": "Go on, think: what happens after the command?"
  },
  "right": [
   {
    "uz": "To'g'ri!",
    "ru": "Верно!",
    "en": "Right!"
   },
   {
    "uz": "Barakalla!",
    "ru": "Молодец!",
    "en": "Well done!"
   },
   {
    "uz": "Zo'r, belgini to'g'ri topdingiz!",
    "ru": "Здорово, метку угадал верно!",
    "en": "Great, you got the marker right!"
   }
  ],
  "no": {
   "R1": {
    "uz": "Unday emas: ls hozirgi papkani ko'rsatadi, biz esa sayt ichida turibmiz.",
    "ru": "Не так: ls показывает текущую папку, а мы стоим внутри sayt.",
    "en": "Not quite: ls shows the current folder, and we’re inside sayt."
   },
   "R2": {
    "uz": "Oz qoldi! cd rasmlar sayt ichidagi rasmlar papkasiga kiradi.",
    "ru": "Почти! cd rasmlar входит в папку rasmlar внутри sayt.",
    "en": "Almost! cd rasmlar goes into the rasmlar folder inside sayt."
   },
   "R3": {
    "uz": "Unday emas: ikki nuqta faqat bitta pog'ona yuqoriga chiqaradi.",
    "ru": "Не так: две точки поднимают только на одну ступень.",
    "en": "Not quite: two dots take you up just one step."
   }
  },
  "hints": [
   {
    "uz": "Satr boshidagi yo'lga qarang: hozir qaysi papkadasiz?",
    "ru": "Посмотри на путь в начале строки: в какой ты папке?",
    "en": "Look at the path at the start of the line: which folder are you in?"
   },
   {
    "uz": "ls ichidagini ko'rsatadi, cd ichkariga kiradi, ikki nuqta bir pog'ona tepaga chiqaradi.",
    "ru": "ls показывает содержимое, cd входит внутрь, две точки поднимают на ступень.",
    "en": "ls shows what is inside, cd goes in, two dots go one step up."
   }
  ]
 },
 "s4": {
  "ask": {
   "R1": {
    "uz": "Bu papkada nima borligini ko'rsating",
    "ru": "Покажи, что лежит в этой папке",
    "en": "Show what’s in this folder"
   },
   "R2": {
    "uz": "sayt papkasiga kiring",
    "ru": "Войди в папку sayt",
    "en": "Go into the sayt folder"
   },
   "R3": {
    "uz": "Bitta pog'ona yuqoriga chiqing",
    "ru": "Поднимись на одну ступень выше",
    "en": "Go up one step"
   }
  },
  "why": {
   "empty": {
    "uz": "Terminalga buyruq yozing-da, Enter bosing.",
    "ru": "Напиши команду в терминал и нажми Enter.",
    "en": "Type a command in the terminal and press Enter."
   },
   "cyr": {
    "uz": "Klaviatura rus tilida qolibdi. Tilni almashtiring.",
    "ru": "Клавиатура осталась на русском. Переключи язык.",
    "en": "The keyboard is still on Russian. Switch the language."
   },
   "glued": {
    "uz": "Oz qoldi! Buyruq bilan papka o'rtasida bo'sh joy kerak.",
    "ru": "Почти! Между командой и папкой нужен пробел.",
    "en": "Almost! You need a space between the command and the folder."
   },
   "case": {
    "uz": "Terminal katta harfni boshqa buyruq deb tushunadi. Kichik harflar bilan yozing.",
    "ru": "Терминал считает заглавную букву другой командой. Пиши маленькими.",
    "en": "The terminal treats a capital letter as a different command. Use lowercase."
   },
   "noDir": {
    "uz": "Bunday papka yo'q ekan. Daraxtdan nomini tekshiring.",
    "ru": "Такой папки нет. Сверь название по дереву.",
    "en": "There’s no such folder. Check the name in the tree."
   },
   "wrongCmd": {
    "uz": "Terminal bu so'zni bilmaydi. Papkaga kirish buyrug'i cd.",
    "ru": "Терминал не знает этого слова. Вход в папку — команда cd.",
    "en": "The terminal doesn’t know that word. The command for going into a folder is cd."
   },
   "lsArg": {
    "uz": "Hechqisi yo'q! Bu boshqa papkani ko'rsatadi. Hozirgi papka uchun ls yolg'iz o'zi yetadi.",
    "ru": "Почти! Так покажется другая папка. Для текущей хватит одного ls.",
    "en": "Almost! That shows a different folder. For the current one, ls on its own is enough."
   },
   "tooMany": {
    "uz": "cd bir vaqtda faqat bitta yo'lni oladi. Papkalarni qiya chiziq bilan ulang yoki bittalab kiring.",
    "ru": "cd принимает только один путь. Соедини папки косой чертой или входи по одной.",
    "en": "cd takes only one path. Join the folders with a slash or go in one at a time."
   },
   "dirToo": {
    "uz": "dir ham ishlaydi, lekin kursda ls ishlatamiz.",
    "ru": "dir тоже работает, но в курсе пользуемся ls.",
    "en": "dir works too, but in this course we use ls."
   }
  },
  "hints": [
   {
    "uz": "Terminal boshidagi yozuvga qarang: qayerda turibsiz?",
    "ru": "Посмотри на начало строки: где ты стоишь?",
    "en": "Look at the start of the line: where are you?"
   },
   {
    "uz": "Ko'rish — ls, kirish — cd va papka nomi, chiqish — cd va ikki nuqta.",
    "ru": "Посмотреть — ls, войти — cd и имя папки, выйти — cd и две точки.",
    "en": "To look: ls. To go in: cd and the folder name. To go out: cd and two dots."
   }
  ]
 },
 "s5": {
  "say": {
   "uz": "Saytdagi rasmlar qayerda turibdi? rasmlar papkasiga yetib boring va ichini ko'ring. Bittalab ham, birdaniga ham bo'ladi.",
   "ru": "Где лежат картинки сайта? Дойди до папки rasmlar и посмотри, что внутри. Можно по шагам, можно сразу.",
   "en": "Where are the site’s pictures? Get to the rasmlar folder and look inside. Step by step or all at once."
  },
  "ask": {
   "uz": "rasmlar papkasiga boring va ls bilan ichini ko'ring",
   "ru": "Дойди до папки rasmlar и посмотри ls, что внутри",
   "en": "Get to the rasmlar folder and look inside with ls"
  },
  "right": {
   "uz": "Ajoyib! Siz rasmlar ichidasiz: kodi.png va fon.jpg shu yerda ekan.",
   "ru": "Отлично! Ты внутри rasmlar: kodi.png и fon.jpg здесь.",
   "en": "Great! You’re inside rasmlar: kodi.png and fon.jpg are here."
  },
  "tip": {
   "uz": "Bilasizmi? cd sayt/rasmlar bitta buyruqda ikki pog'ona kiradi.",
   "ru": "Знаешь? cd sayt/rasmlar заходит на две ступени одной командой.",
   "en": "Did you know? cd sayt/rasmlar goes two steps in with one command."
  },
  "hints": [
   {
    "uz": "Daraxtdan rasmlar papkasini toping: u qaysi papkaning ichida?",
    "ru": "Найди в дереве папку rasmlar: внутри какой папки она лежит?",
    "en": "Find the rasmlar folder in the tree: which folder is it inside?"
   },
   {
    "uz": "Oldin sayt papkasiga, keyin rasmlar papkasiga kiring. Oxirida ls yozing.",
    "ru": "Сначала зайди в sayt, потом в rasmlar. В конце напиши ls.",
    "en": "First go into sayt, then into rasmlar. Type ls at the end."
   }
  ]
 },
 "s6": {
  "say": {
   "uz": "Men ham buyruq yozdim, lekin bittasi ishlamadi. Qaysi qator? Uni bosib, tuzating.",
   "ru": "Я тоже написал команды, но одна не сработала. Какая строка? Нажми её и исправь.",
   "en": "I typed some commands too, but one didn’t work. Which line? Tap it and fix it."
  },
  "why": {
   "R1": {
    "uz": "Buyruq bilan papka yopishib qolibdi.",
    "ru": "Команда слиплась с папкой.",
    "en": "The command got stuck to the folder."
   },
   "R2": {
    "uz": "Bunday papka yo'q: nomi to'liq emas.",
    "ru": "Такой папки нет: имя неполное.",
    "en": "There’s no such folder: the name isn’t complete."
   },
   "R3": {
    "uz": "cd va ikki nuqta o'rtasida bo'sh joy yo'q.",
    "ru": "Между cd и двумя точками нет пробела.",
    "en": "There’s no space between cd and the two dots."
   },
   "below": {
    "uz": "Bu qator hali ishga tushmadi ham. Muammo tepada.",
    "ru": "Эта строка даже не запустилась. Проблема выше.",
    "en": "This line didn’t even run. The problem is higher up."
   }
  }
 },
 "s7": {
  "steps": [
   {
    "uz": "Endi Git bilan sinab ko'ramiz. Uy papkasida git status deb yozdik. Git aytyapti: bu papka unga tanish emas.",
    "ru": "Теперь попробуем с Git. В домашней папке написали git status. Git говорит: эта папка ему не знакома.",
    "en": "Now let’s try with Git. In the home folder we typed git status. Git says it doesn’t know this folder."
   },
   {
    "uz": "sayt papkasiga kirib, yana yozamiz. Javob hozircha o'sha: Git bu papkani ham hali tanimaydi. Uni Gitga keyingi darsda tanishtiramiz.",
    "ru": "Зайдём в sayt и напишем снова. Ответ пока тот же: Git и эту папку ещё не знает. Познакомим её с Git на следующем уроке.",
    "en": "Let’s go into sayt and type it again. The answer is the same for now: Git doesn’t know this folder yet either. We’ll introduce it to Git in the next lesson."
   },
   {
    "uz": "Eslab qoling: buyruq terminal turgan papkada ishlaydi. Shuning uchun oldin cd bilan kerakli papkaga kiramiz.",
    "ru": "Запомни: команда работает в той папке, где стоит терминал. Поэтому сначала заходим в нужную папку через cd.",
    "en": "Remember: a command works in the folder where the terminal stands. That’s why we first go into the right folder with cd."
   }
  ]
 },
 "s8": {
  "say": {
   "uz": "Endi o'zingiz: portfolio papkasini toping. U loyihalar ichida. Ichida nima bor ekan?",
   "ru": "Теперь твоя очередь: найди папку portfolio. Она внутри loyihalar. Что же в ней?",
   "en": "Now on your own: find the portfolio folder. It’s inside loyihalar. What’s in it?"
  },
  "check": [
   {
    "uz": "portfolio papkasiga yetdingiz",
    "ru": "Папка portfolio найдена",
    "en": "You reached the portfolio folder"
   },
   {
    "uz": "ls bilan ichini ko'rdingiz",
    "ru": "Содержимое показано через ls",
    "en": "You looked inside with ls"
   }
  ],
  "right": {
   "uz": "Barakalla! Yo'lni o'zingiz topdingiz.",
   "ru": "Молодец! Дорога найдена.",
   "en": "Well done! You found the way yourself."
  },
  "hints": [
   {
    "uz": "portfolio papkasi loyihalar ichida. loyihalar esa daraxtda qayerda?",
    "ru": "portfolio лежит внутри loyihalar. А где в дереве сама loyihalar?",
    "en": "portfolio is inside loyihalar. And where is loyihalar in the tree?"
   },
   {
    "uz": "Oldin loyihalar papkasiga, keyin portfolio papkasiga kiring. Oxirida ls yozing.",
    "ru": "Сначала зайди в loyihalar, потом в portfolio. В конце напиши ls.",
    "en": "First go into loyihalar, then into portfolio. Type ls at the end."
   }
  ]
 },
 "e2": {
  "say": [
   {
    "uz": "Darsning boshida men git buyrug'i qayerda yozilsa ham sayt papkasida ishlaydi degan edim. Endi bilamiz: unday emas. Terminal har doim bitta papkada turadi, buyruq ham o'sha yerda ishlaydi.",
    "ru": "В начале урока я сказал, что команда git сработает в папке сайта, где бы её ни написали. Теперь знаем: это не так. Терминал всегда стоит в одной папке, и команда работает там.",
    "en": "At the start I said a git command works in the site folder wherever you type it. Now we know that’s not true. The terminal always stands in one folder, and the command works there."
   },
   {
    "uz": "Demak, ls ko'rsatadi, cd kiradi, cd va ikki nuqta chiqaradi. Mana, biz sayt papkasida turibmiz. Gitni bu papkaga qanday ulaymiz? Keyingi darsda!",
    "ru": "Итак: ls показывает, cd входит, cd с двумя точками выходит. Вот, мы стоим в папке sayt. Как подключить к ней Git? На следующем уроке!",
    "en": "So: ls shows, cd goes in, cd with two dots goes out. Here we are in the sayt folder. How do we connect Git to it? In the next lesson!"
   }
  ],
  "roles": [
   {
    "uz": "terminal — buyruqlar oynasi",
    "ru": "terminal — buyruqlar oynasi",
    "en": "terminal — buyruqlar oynasi",
    "one": true
   },
   {
    "uz": "ls — papkada nima bor",
    "ru": "ls — papkada nima bor",
    "en": "ls — papkada nima bor",
    "one": true
   },
   {
    "uz": "cd papka — kirish",
    "ru": "cd papka — kirish",
    "en": "cd papka — kirish",
    "one": true
   },
   {
    "uz": "cd .. — yuqoriga",
    "ru": "cd .. — yuqoriga",
    "en": "cd .. — yuqoriga",
    "one": true
   }
  ],
  "eyebrow": {
   "uz": "Keyingi dars: Birinchi repozitoriy: config, init, status",
   "ru": "Следующий урок: Первый репозиторий: config, init, status",
   "en": "Next lesson: First repository: config, init, status"
  }
 }
};
