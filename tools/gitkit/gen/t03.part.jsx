// Тексты урока 3 — дословно из docs/resheniya-git/urok-03/02-redaktor.md (tools/gitkit/texts.mjs).
const TX = {
 "meta": {
  "uz": "3-dars. Birinchi repozitoriy: config, init, status",
  "ru": "Урок 3. Первый репозиторий: config, init, status",
  "en": "Lesson 3. First repository: config, init, status"
 },
 "ui": {
  "next": {
   "uz": "Versiyani saqlaymiz: add va commit",
   "ru": "Сохраняем версию: add и commit",
   "en": "Saving a version: add and commit"
  },
  "noCommits": {
   "uz": "Hali commit yo'q",
   "ru": "Commit пока нет",
   "en": "No commits yet"
  },
  "hidden": {
   "uz": "yashirin",
   "ru": "скрытая",
   "en": "hidden"
  },
  "author": {
   "uz": "Muallif",
   "ru": "Автор",
   "en": "Author"
  }
 },
 "s1": {
  "say": [
   {
    "uz": "Terminal sayt papkasida turibdi. Endi Gitni ulaymiz! Buning uchun git init buyrug'i bor. Men yozdim… Ana, Git javob berdi!",
    "ru": "Терминал стоит в папке sayt. Подключаем Git! Для этого есть команда git init. Я написал… Вот, Git ответил!",
    "en": "The terminal is in the sayt folder. Let’s connect Git! There’s a git init command for that. I typed it… There, Git answered!"
   },
   {
    "uz": "Demak, saytim endi vaqt mashinasida saqlandi, to'g'rimi? Men shunday deb o'ylayman. Lekin Tarix chizig'iga qarang-chi… Siz nima deysiz? Javobini dars oxirida topamiz.",
    "ru": "Значит, мой сайт уже сохранён в машине времени, так? Я так думаю. Но посмотри на линию истории… А ты как думаешь? Ответ найдём в конце урока.",
    "en": "So my site is now saved in the time machine, right? That’s what I think. But look at the history line… What do you think? We’ll find out at the end of the lesson."
   }
  ],
  "askDone": {
   "uz": "Topishmoq: git init saytni saqlaydimi?",
   "ru": "Загадка: git init сохраняет сайт?",
   "en": "Riddle: does git init save the site?"
  }
 },
 "s2": {
  "steps": [
   {
    "uz": "Oldin Git siz bilan tanishishi kerak. Har bir commit o'z muallifi bilan saqlanadi, shuning uchun Git ismingizni so'raydi.",
    "ru": "Сначала Git должен с тобой познакомиться. Каждый commit сохраняется с автором, поэтому Git спрашивает твоё имя.",
    "en": "First, Git needs to get to know you. Every commit is saved with its author, so Git asks for your name."
   },
   {
    "uz": "Bu git config buyrug'i. Birinchi qator ismni, ikkinchisi pochtani yozib qo'yadi. Ism ikki so'zdan bo'lsa, qo'shtirnoq ichida yoziladi.",
    "ru": "Это команда git config. Первая строка записывает имя, вторая — почту. Если имя из двух слов, его пишут в кавычках.",
    "en": "This is the git config command. The first line saves your name, the second your email. If the name has two words, write it in quotes."
   },
   {
    "uz": "Uchinchi qator asosiy branch nomini main qiladi. Branch nima ekanini keyinroq bilib olamiz, hozircha nomi main.",
    "ru": "Третья строка делает имя основной ветки main. Что такое ветка, узнаем позже, пока просто имя — main.",
    "en": "The third line makes the main branch name main. We’ll learn what a branch is later; for now the name is main."
   },
   {
    "uz": "Bu sozlash kompyuterda bir marta qilinadi. Uni qilmasangiz, Git commit qilishga ruxsat bermaydi: kimligingizni bilmaydi-ku.",
    "ru": "Эту настройку делают на компьютере один раз. Без неё Git не даст сделать commit: он ведь не знает, кто ты.",
    "en": "You do this setup once per computer. Without it, Git won’t let you make a commit: it doesn’t know who you are."
   }
  ],
  "help": [
   {
    "uz": "Muallif kartochkasiga qarang: Git nimani eslab qoldi?",
    "ru": "Смотри на карточку автора: что запомнил Git?",
    "en": "Look at the author card: what did Git remember?"
   },
   {
    "uz": "Git har bir yangi commit ostiga ism va pochtani yozadi. Sozlash bir marta qilinadi.",
    "ru": "Git подписывает каждый commit именем и почтой. Настройка — один раз.",
    "en": "Git signs every commit with your name and email. You set it once."
   },
   {
    "uz": "Daftardagi imzoga o'xshaydi: kim yozganini darrov bilasiz.",
    "ru": "Как подпись в тетради: сразу видно, кто писал.",
    "en": "Like a signature in a notebook: you see right away who wrote it."
   }
  ]
 },
 "s3": {
  "ask": {
   "R2": {
    "uz": "Pochtangizni yozing",
    "ru": "Напиши свою почту",
    "en": "Write your email"
   },
   "R3": {
    "uz": "Asosiy branch nomini main qiling",
    "ru": "Сделай имя основной ветки main",
    "en": "Make the main branch name main"
   },
   "R1": {
    "uz": "Gitga ismingizni yozing",
    "ru": "Напиши Git своё имя",
    "en": "Tell Git your name"
   }
  },
  "why": {
   "empty": {
    "uz": "Qo'shtirnoq ichi bo'sh qoldi.",
    "ru": "В кавычках пусто.",
    "en": "The quotes are empty."
   },
   "noQuotes2": {
    "uz": "Ism ikki so'zdan iborat: qo'shtirnoq ichiga oling, aks holda Git faqat birinchi so'zni oladi.",
    "ru": "Имя из двух слов — возьми его в кавычки, иначе Git возьмёт только первое слово.",
    "en": "The name has two words: put it in quotes, or Git will take only the first word."
   },
   "noAt": {
    "uz": "Pochtada @ belgisi bo'lishi kerak.",
    "ru": "В почте должен быть знак @.",
    "en": "An email needs an @ sign."
   },
   "spaces": {
    "uz": "Pochtada bo'sh joy bo'lmaydi.",
    "ru": "В почте не бывает пробелов.",
    "en": "An email has no spaces."
   },
   "master": {
    "uz": "Oldin shunday atashgan. Bizning kursda asosiy branch nomi main.",
    "ru": "Раньше её так называли. В нашем курсе основная ветка — main.",
    "en": "It used to be called that. In our course the main branch is main."
   },
   "case": {
    "uz": "Kichik harflar bilan yozing: main.",
    "ru": "Пиши маленькими буквами: main.",
    "en": "Use lowercase: main."
   }
  },
  "right": {
   "uz": "Barakalla! Git sizni eslab qoldi.",
   "ru": "Молодец! Git тебя запомнил.",
   "en": "Well done! Git remembers you."
  }
 },
 "s4": {
  "steps": [
   {
    "uz": "Endi sayt papkasiga kirib, git init yozamiz. Git javob berdi: bo'sh repozitoriy yaratildi. Repozitoriy, ya'ni Git kuzatadigan papka degani.",
    "ru": "Теперь заходим в папку sayt и пишем git init. Git ответил: создан пустой репозиторий. Репозиторий — это папка, за которой следит Git.",
    "en": "Now we go into the sayt folder and type git init. Git answered: an empty repository was created. A repository is a folder that Git watches."
   },
   {
    "uz": "Daraxtga qarang: sayt ichida .git degan papka paydo bo'ldi. U yashirin, oddiy ls uni ko'rsatmaydi. ls, bo'sh joy, minus a esa ko'rsatadi.",
    "ru": "Посмотри на дерево: внутри sayt появилась папка .git. Она скрытая, обычный ls её не показывает. А ls, пробел, минус a — показывает.",
    "en": "Look at the tree: a folder called .git appeared inside sayt. It’s hidden; plain ls won’t show it. But ls, space, minus a will."
   },
   {
    "uz": "Git butun tarixni shu .git ichida saqlaydi. Diqqat: uni qo'l bilan o'chirmang, aks holda tarix ham yo'qoladi.",
    "ru": "Всю историю Git хранит внутри .git. Внимание: не удаляй её руками, иначе пропадёт и история.",
    "en": "Git keeps the whole history inside .git. Careful: don’t delete it by hand, or the history goes with it."
   },
   {
    "uz": "Terminal boshidagi yozuvda qavs ichida main chiqdi. Bu Git shu papkani kuzatayotganining belgisi.",
    "ru": "В начале строки в скобках появилось main. Это знак, что Git следит за этой папкой.",
    "en": "At the start of the line, main appeared in brackets. That’s the sign Git is watching this folder."
   }
  ]
 },
 "s5": {
  "say": {
   "uz": "Qani, o'ylab ko'ring: nima bo'ladi?",
   "ru": "Ну-ка, подумай: что будет?",
   "en": "Go on, think: what will happen?"
  },
  "no": {
   "R1": {
    "uz": "Unday emas: init faqat repozitoriy yaratadi. Commit hali yo'q, chiziq bo'sh.",
    "ru": "Не так: init только создаёт репозиторий. Commit ещё нет, линия пустая.",
    "en": "Not quite: init only creates the repository. There are no commits yet; the line is empty."
   },
   "R2": {
    "uz": "Oz qoldi! Fayllar hali saqlanmagan, shuning uchun Git ularni qizil bilan ko'rsatadi.",
    "ru": "Почти! Файлы ещё не сохранены, поэтому Git показывает их красным.",
    "en": "Almost! The files aren’t saved yet, so Git shows them in red."
   },
   "R3": {
    "uz": "Unday emas: uy papkasida init qilsangiz, Git butun uy papkasini kuzata boshlaydi. Shuning uchun init faqat loyiha papkasida qilinadi.",
    "ru": "Не так: если сделать init в домашней папке, Git начнёт следить за всей домашней папкой. Поэтому init делают только в папке проекта.",
    "en": "Not quite: if you run init in the home folder, Git starts watching the whole home folder. That’s why you run init only in the project folder."
   }
  },
  "twin": {
   "uz": "Ikkinchi marta init qilsangiz, Git «Reinitialized» deydi va tarixni o'chirmaydi.",
   "ru": "Если сделать init второй раз, Git скажет «Reinitialized» и историю не сотрёт.",
   "en": "If you run init a second time, Git says “Reinitialized” and doesn’t erase the history."
  }
 },
 "s6": {
  "ask": {
   "R2": {
    "uz": "Git papka haqida nima deyishini bilib oling",
    "ru": "Узнай, что Git думает о папке",
    "en": "Find out what Git thinks about the folder"
   },
   "R1": {
    "uz": "Gitni sayt papkasiga ulang",
    "ru": "Подключи Git к папке sayt",
    "en": "Connect Git to the sayt folder"
   }
  },
  "why": {
   "wrongPlace": {
    "uz": "To'xtang! Siz hali sayt papkasida emassiz. Bu yerda init qilsangiz, Git boshqa papkalarni ham kuzatadi. Oldin sayt papkasiga kiring.",
    "ru": "Стоп! Ты ещё не в папке sayt. Если сделать init здесь, Git будет следить и за другими папками. Сначала зайди в sayt.",
    "en": "Stop! You’re not in the sayt folder yet. Running init here would make Git watch other folders too. Go into sayt first."
   },
   "glued": {
    "uz": "git va buyruq orasida bo'sh joy kerak.",
    "ru": "Между git и командой нужен пробел.",
    "en": "You need a space between git and the command."
   },
   "typo": {
    "uz": "Git bu so'zni tanimadi va o'xshashini taklif qildi. Uning javobini o'qing.",
    "ru": "Git не узнал слово и предложил похожее. Прочитай его ответ.",
    "en": "Git didn’t recognise the word and suggested a similar one. Read its answer."
   },
   "case": {
    "uz": "Kichik harflar bilan yozing: git.",
    "ru": "Пиши маленькими: git.",
    "en": "Use lowercase: git."
   }
  }
 },
 "s7": {
  "steps": [
   {
    "uz": "Endi git status javobini qatorma-qator o'qiymiz. Birinchi qator: biz main degan branchdamiz.",
    "ru": "Теперь прочитаем ответ git status по строкам. Первая строка: мы на ветке main.",
    "en": "Now let’s read the git status answer line by line. First line: we’re on the main branch."
   },
   {
    "uz": "Keyin: hali commit yo'q. Tarix chizig'i shuning uchun bo'sh.",
    "ru": "Дальше: commit пока нет. Поэтому линия истории пустая.",
    "en": "Next: no commits yet. That’s why the history line is empty."
   },
   {
    "uz": "Qizil fayllar: Git ularni ko'radi, lekin hali saqlamaydi. Ular hali versiyaga kirmagan.",
    "ru": "Красные файлы: Git их видит, но пока не хранит. Они ещё не попали в версию.",
    "en": "Red files: Git sees them but doesn’t keep them yet. They’re not in a version yet."
   },
   {
    "uz": "Eng pastda Git o'zi maslahat beradi: git add. Bu keyingi qadam, uni keyingi darsda qilamiz.",
    "ru": "В самом низу Git сам подсказывает: git add. Это следующий шаг, сделаем его на следующем уроке.",
    "en": "At the very bottom, Git gives a tip itself: git add. That’s the next step; we’ll do it in the next lesson."
   }
  ]
 },
 "s8": {
  "say": {
   "uz": "Men ham buyruqlar yozdim, lekin Git meni tushunmadi. Qaysi qatorda muammo bor? Bosib, tuzating.",
   "ru": "Я тоже написал команды, но Git меня не понял. В какой строке проблема? Нажми и исправь.",
   "en": "I typed commands too, but Git didn’t understand me. Which line has the problem? Tap it and fix it."
  },
  "why": {
   "R1": {
    "uz": "Buyruq nomida bitta harf tushib qolibdi.",
    "ru": "В названии команды пропала буква.",
    "en": "A letter is missing from the command name."
   },
   "R2": {
    "uz": "Harflar o'rni almashib qolibdi.",
    "ru": "Буквы поменялись местами.",
    "en": "The letters got swapped."
   },
   "R3": {
    "uz": "Buyruq to'g'ri, lekin papka boshqa: terminal maktab papkasida turibdi.",
    "ru": "Команда верная, но папка не та: терминал стоит в maktab.",
    "en": "The command is right, but it’s the wrong folder: the terminal is in maktab."
   },
   "below": {
    "uz": "Bu qator to'g'ri. Muammo tepadagi qatorda.",
    "ru": "Эта строка верная. Проблема в строке выше.",
    "en": "This line is right. The problem is in the line above."
   }
  }
 },
 "e1": {
  "say": [
   {
    "uz": "Darsning boshida men git init saytni saqlaydi degan edim. Endi bilamiz: unday emas. git init faqat bo'sh repozitoriy yaratdi. Tarix chizig'i bo'sh, fayllar esa qizil.",
    "ru": "В начале урока я сказал, что git init сохраняет сайт. Теперь знаем: это не так. git init только создал пустой репозиторий. Линия истории пустая, а файлы красные.",
    "en": "At the start I said git init saves the site. Now we know that’s not true. git init only created an empty repository. The history line is empty, and the files are red."
   },
   {
    "uz": "Demak, config Gitni siz bilan tanishtiradi, init papkani Gitga ulaydi, status esa Git nima ko'rayotganini aytadi. Fayllar qizil. Ularni qanday saqlaymiz? Keyingi darsda!",
    "ru": "Итак: config знакомит Git с тобой, init подключает папку к Git, а status говорит, что Git видит. Файлы красные. Как их сохранить? На следующем уроке!",
    "en": "So: config introduces you to Git, init connects the folder to Git, and status tells you what Git sees. The files are red. How do we save them? In the next lesson!"
   }
  ],
  "roles": [
   {
    "uz": "config — ism va pochta",
    "ru": "config — ism va pochta",
    "en": "config — ism va pochta",
    "one": true
   },
   {
    "uz": "init — repozitoriy yaratadi",
    "ru": "init — repozitoriy yaratadi",
    "en": "init — repozitoriy yaratadi",
    "one": true
   },
   {
    "uz": ".git — tarix shu yerda",
    "ru": ".git — tarix shu yerda",
    "en": ".git — tarix shu yerda",
    "one": true
   },
   {
    "uz": "status — Git nima ko'ryapti",
    "ru": "status — Git nima ko'ryapti",
    "en": "status — Git nima ko'ryapti",
    "one": true
   }
  ],
  "eyebrow": {
   "uz": "Keyingi dars: Versiyani saqlaymiz: add va commit",
   "ru": "Следующий урок: Сохраняем версию: add и commit",
   "en": "Next lesson: Saving a version: add and commit"
  }
 }
};
