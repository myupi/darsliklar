// Тексты урока 7 — дословно из docs/resheniya-git/urok-07/02-redaktor.md (tools/gitkit/texts.mjs).
const TX = {
 "meta": {
  "uz": "7-dars. Branch: switch -c va switch main",
  "ru": "Урок 7. Ветки: switch -c и switch main",
  "en": "Lesson 7. Branches: switch -c and switch main"
 },
 "ui": {
  "next": {
   "uz": "Birlashtirish: merge",
   "ru": "Сливаем ветки: merge",
   "en": "Merging branches: merge"
  }
 },
 "s1": {
  "say": [
   {
    "uz": "Saytim ishlayapti, hamma ko'rib turibdi. Endi uni tungi temaga o'tkazmoqchiman: qora fon, yorqin harflar. Lekin buzib qo'ysam-chi?",
    "ru": "Мой сайт работает, все его смотрят. Теперь хочу сделать тёмную тему: чёрный фон, яркие буквы. А вдруг сломаю?",
    "en": "My site works and everyone can see it. Now I want a dark theme: black background, bright letters. But what if I break it?"
   },
   {
    "uz": "Bilaman nima qilishni! Butun sayt papkasini nusxalab, sayt-dizayn degan papka yasayman va o'shanda sinab ko'raman. Yangi dizayn uchun boshqa yo'l yo'q-ku, to'g'rimi? Javobini dars oxirida topamiz.",
    "ru": "Знаю, что делать! Скопирую всю папку сайта, сделаю папку sayt-dizayn и попробую там. Для нового дизайна другого способа ведь нет, так? Ответ найдём в конце урока.",
    "en": "I know what to do! I’ll copy the whole site folder into a folder called sayt-dizayn and try it there. There’s no other way for a new design, right? We’ll find out at the end of the lesson."
   }
  ],
  "askDone": {
   "uz": "Topishmoq: yangi dizayn uchun butun papkani nusxalash kerakmi?",
   "ru": "Загадка: для нового дизайна нужно копировать всю папку?",
   "en": "Riddle: do you need to copy the whole folder for a new design?"
  }
 },
 "s2": {
  "steps": [
   {
    "uz": "Endi boshqacha qilamiz. git switch, minus c va dizayn deb yozamiz. Git yangi branch yaratib, o'sha yerga o'tdi. Branch, ya'ni tarix chizig'ining alohida tarmog'i degani.",
    "ru": "Сделаем по-другому. Пишем git switch, минус c и dizayn. Git создал новую ветку и перешёл в неё. Ветка — это отдельный отросток линии истории.",
    "en": "Let’s do it differently. We type git switch, minus c and dizayn. Git created a new branch and moved onto it. A branch is a separate offshoot of the history line."
   },
   {
    "uz": "Grafga qarang: chiziq ikkiga ajraldi, belgi esa dizayn ustida. Terminal boshidagi yozuvda ham endi dizayn turibdi.",
    "ru": "Посмотри на граф: линия раздвоилась, метка — на dizayn. И в начале строки терминала теперь dizayn.",
    "en": "Look at the graph: the line split in two, and the marker is on dizayn. The start of the terminal line now says dizayn too."
   },
   {
    "uz": "Qora fon qildik, add va commit. Yangi doiracha dizayn ustida paydo bo'ldi. main esa joyidan qimirlamadi.",
    "ru": "Сделали чёрный фон, add и commit. Новый кружок появился на dizayn. А main не сдвинулся с места.",
    "en": "We made the background black, then add and commit. The new circle appeared on dizayn. main didn’t move at all."
   }
  ],
  "help": [
   {
    "uz": "Ikki chiziqqa va to'q sariq belgiga qarang.",
    "ru": "Смотри на две линии и оранжевую метку.",
    "en": "Look at the two lines and the orange marker."
   },
   {
    "uz": "Branch o'z tarixiga ega alohida chiziq. main unga tegilmaydi.",
    "ru": "Ветка — отдельная линия со своей историей. main при этом не трогается.",
    "en": "A branch is a separate line with its own history. main stays untouched."
   },
   {
    "uz": "Qoralama va oqqa ko'chirilgan daftar: qoralamada istagancha sinab ko'rasiz.",
    "ru": "Как черновик и чистовик: в черновике пробуешь сколько угодно.",
    "en": "Like a rough draft and a clean copy: you can try anything in the draft."
   }
  ]
 },
 "s3": {
  "steps": [
   {
    "uz": "Endi git switch main yozamiz. Qarang! Sayt bir zumda yana yorug' bo'ldi. Papkadagi fayllar o'zi almashdi.",
    "ru": "Теперь пишем git switch main. Смотри! Сайт мгновенно снова светлый. Файлы в папке сами поменялись.",
    "en": "Now we type git switch main. Look! The site is light again in an instant. The files in the folder swapped by themselves."
   },
   {
    "uz": "git switch dizayn: yana qora. Bitta papka, ikki xil sayt. Qaysi branch ustida tursangiz, papkada o'shaning fayllari.",
    "ru": "git switch dizayn — снова тёмный. Одна папка, два разных сайта. На какой ветке стоишь — такие файлы и в папке.",
    "en": "git switch dizayn: dark again. One folder, two different sites. Whichever branch you’re on, its files are in the folder."
   },
   {
    "uz": "Qaysi branch ustida turganimizni git branch aytadi. Yulduzcha bilan belgilangani hozirgisi.",
    "ru": "Где мы, скажет git branch. Со звёздочкой — текущая.",
    "en": "git branch tells you which branch you’re on. The one with the star is the current one."
   }
  ]
 },
 "s4": {
  "say": {
   "uz": "Qani, o'ylab ko'ring.",
   "ru": "Ну-ка, подумай.",
   "en": "Go on, think."
  },
  "no": {
   "R1": {
    "uz": "Unday emas: qora fon dizayn ustida saqlangan. main ustida sayt yorug'ligicha qoladi.",
    "ru": "Не так: чёрный фон сохранён на dizayn. На main сайт остаётся светлым.",
    "en": "Not quite: the black background is saved on dizayn. On main the site stays light."
   },
   "R2": {
    "uz": "Oz qoldi! Yulduzcha hozir turgan branch yonida bo'ladi.",
    "ru": "Почти! Звёздочка стоит у текущей ветки.",
    "en": "Almost! The star is next to the current branch."
   },
   "R3": {
    "uz": "Saqlanmagan o'zgarish bo'lsa, Git o'tishga ruxsat bermasligi mumkin, chunki u yo'qolib ketardi. Oldin commit qiling.",
    "ru": "Если есть несохранённые правки, Git может не пустить: они бы потерялись. Сначала сделай commit.",
    "en": "If there are unsaved changes, Git may not let you switch, because they’d be lost. Make a commit first."
   }
  },
  "hints": {
   "R1": [
    {
     "uz": "Qora fon qaysi branchda saqlangan?",
     "ru": "На какой ветке сохранён тёмный фон?",
     "en": "On which branch is the dark background saved?"
    }
   ],
   "R2": [
    {
     "uz": "Yulduzcha siz turgan branchni ko'rsatadi.",
     "ru": "Звёздочка показывает ветку, на которой ты стоишь.",
     "en": "The star shows the branch you are on."
    }
   ],
   "R3": [
    {
     "uz": "Git saqlanmagan ishingizni yo'qotishni xohlamaydi.",
     "ru": "Git не хочет потерять твою несохранённую работу.",
     "en": "Git doesn't want to lose your unsaved work."
    }
   ]
  }
 },
 "s5": {
  "ask": {
   "R2": {
    "uz": "Ishlab turgan saytga qayting",
    "ru": "Вернись к рабочему сайту",
    "en": "Go back to the working site"
   },
   "R3": {
    "uz": "Branch ro'yxatini ko'rsating",
    "ru": "Покажи список веток",
    "en": "Show the list of branches"
   },
   "R1": {
    "uz": "tungi degan branch yarating va unga o'ting",
    "ru": "Создай ветку tungi и перейди в неё",
    "en": "Create a branch called tungi and switch to it"
   }
  },
  "why": {
   "noC": {
    "uz": "Bunday branch hali yo'q. Yangisini yaratish uchun minus c kerak.",
    "ru": "Такой ветки ещё нет. Чтобы создать новую, нужен минус c.",
    "en": "That branch doesn’t exist yet. To create a new one, you need minus c."
   },
   "branchOnly": {
    "uz": "Branch yaratildi, lekin siz hali main ustidasiz. Endi unga o'ting.",
    "ru": "Ветка создана, но ты всё ещё на main. Теперь перейди в неё.",
    "en": "The branch was created, but you’re still on main. Now switch to it."
   },
   "spaceName": {
    "uz": "Branch nomida bo'sh joy bo'lmaydi. So'zlarni chiziqcha bilan ulang.",
    "ru": "В имени ветки не бывает пробелов. Соединяй слова дефисом.",
    "en": "A branch name can’t have spaces. Join the words with a hyphen."
   },
   "cyr": {
    "uz": "Branch nomini lotin harflari bilan yozing.",
    "ru": "Пиши имя ветки латиницей.",
    "en": "Write the branch name in Latin letters."
   },
   "oldWay": {
    "uz": "Bu ham ishlaydi, eski usul. Hozir buning uchun switch bor.",
    "ru": "Это тоже работает, старый способ. Сейчас для этого есть switch.",
    "en": "That works too; it’s the old way. Now there’s switch for this."
   }
  }
 },
 "s6": {
  "say": {
   "uz": "Katta sarlavhani sinab ko'rmoqchiman, lekin ishlab turgan saytga tegmasdan. Qatorlarni to'g'ri tartibga qo'ying.",
   "ru": "Хочу попробовать большой заголовок, не трогая рабочий сайт. Расставь строки по порядку.",
   "en": "I want to try a big heading without touching the working site. Put the lines in order."
  },
  "why": {
   "commitOnMain": {
    "uz": "commit branch yaratilishidan oldin ishladi va main ustiga tushdi.",
    "ru": "commit сделали до создания ветки, и он попал в main.",
    "en": "The commit ran before the branch was created, so it landed on main."
   },
   "addFirst": {
    "uz": "Fayl hali o'zgarmagan paytda add ishladi: qo'shadigan narsa yo'q edi.",
    "ru": "add сработал до правки: добавлять было нечего.",
    "en": "add ran before the change: there was nothing to add."
   },
   "commitFirst": {
    "uz": "commit tayyorlov qutisi bo'sh paytda ishladi: hech narsa saqlanmadi.",
    "ru": "commit сработал, когда подготовка была пустой: ничего не сохранилось.",
    "en": "commit ran while staging was empty: nothing was saved."
   },
   "switchEarly": {
    "uz": "Commit qilinmasdan turib main ustiga qaytildi: o'zgarish saqlanmadi.",
    "ru": "Вернулись на main до commit: правка не сохранилась.",
    "en": "We went back to main before the commit, so the change wasn’t saved."
   }
  },
  "hints": [
   {
    "uz": "Ishlab turgan saytga tegmaslik kerak. commit qaysi branchga tushishi lozim?",
    "ru": "Рабочий сайт трогать нельзя. На какую ветку должен попасть commit?",
    "en": "The working site must stay as it is. Which branch should the commit go to?"
   },
   {
    "uz": "Yangi branch, o'zgarish, add, commit va oxirida main'ga qaytish.",
    "ru": "Новая ветка, правка, add, commit и в конце назад на main.",
    "en": "A new branch, the change, add, commit, and back to main at the end."
   }
  ]
 },
 "s7": {
  "say": {
   "uz": "Men ham branch bilan ishladim, lekin bir qator ishlamadi. Qaysi biri? Bosib, tuzating.",
   "ru": "Я тоже работал с ветками, но одна строка не сработала. Какая? Нажми и исправь.",
   "en": "I worked with branches too, but one line didn’t work. Which one? Tap it and fix it."
  },
  "why": {
   "R1": {
    "uz": "Bunday branch yo'q edi: uni yaratish uchun minus c kerak.",
    "ru": "Такой ветки не было: чтобы создать, нужен минус c.",
    "en": "That branch didn’t exist: to create it you need minus c."
   },
   "R2": {
    "uz": "main allaqachon bor. Unga o'tish uchun minus c kerak emas.",
    "ru": "main уже есть. Чтобы перейти в неё, минус c не нужен.",
    "en": "main already exists. To switch to it you don’t need minus c."
   },
   "R3": {
    "uz": "Branch nomida bitta harf adashib qolibdi.",
    "ru": "В имени ветки перепутана буква.",
    "en": "A letter in the branch name is wrong."
   }
  }
 },
 "s8": {
  "say": {
   "uz": "Endi o'zingiz: bitta tajriba tanlang, uni yangi branch ustida qiling va main ustiga qayting. Asosiy sayt o'zgarmasligi kerak.",
   "ru": "Теперь твоя очередь: выбери эксперимент, сделай его на новой ветке и вернись на main. Основной сайт не должен измениться.",
   "en": "Now on your own: pick an experiment, do it on a new branch and go back to main. The main site mustn’t change."
  },
  "check": [
   {
    "uz": "Yangi branch yaratildi",
    "ru": "Создана новая ветка",
    "en": "A new branch is created"
   },
   {
    "uz": "Unda commit qilindi",
    "ru": "На ней сделан commit",
    "en": "A commit is made on it"
   },
   {
    "uz": "main ustiga qaytdingiz",
    "ru": "Ты вернулся на main",
    "en": "You’re back on main"
   },
   {
    "uz": "Asosiy sayt o'zgarmadi",
    "ru": "Основной сайт не изменился",
    "en": "The main site hasn’t changed"
   }
  ],
  "right": {
   "uz": "Barakalla! Tajriba o'z chizig'ida, asosiy sayt esa butun.",
   "ru": "Молодец! Эксперимент на своей линии, а основной сайт цел.",
   "en": "Well done! The experiment is on its own line, and the main site is intact."
  },
  "hints": [
   {
    "uz": "Tajriba uchun alohida branch kerak. Unga o'zingiz nom bering.",
    "ru": "Для эксперимента нужна отдельная ветка. Придумай ей имя.",
    "en": "The experiment needs its own branch. Give it a name."
   },
   {
    "uz": "Oldin git switch -c va nom, keyin tugma, add va commit, oxirida git switch main.",
    "ru": "Сначала git switch -c и имя, потом кнопка, add и commit, в конце git switch main.",
    "en": "First git switch -c and a name, then a button, add and commit, and git switch main at the end."
   }
  ]
 },
 "e1": {
  "say": [
   {
    "uz": "Darsning boshida men butun papkani nusxalayman degan edim. Endi bilamiz: shart emas. Branch o'sha papkaning ichida yashaydi, switch esa fayllarni bir zumda almashtiradi.",
    "ru": "В начале урока я собирался копировать всю папку. Теперь знаем: не нужно. Ветка живёт в той же папке, а switch меняет файлы за секунду.",
    "en": "At the start I was going to copy the whole folder. Now we know there’s no need. A branch lives inside the same folder, and switch swaps the files in a second."
   },
   {
    "uz": "Demak, switch minus c yangi branch yaratadi, switch main qaytaradi, git branch ro'yxatni ko'rsatadi. Tungi dizayn menga yoqdi. Uni ishlab turgan saytga qanday o'tkazamiz? Keyingi darsda!",
    "ru": "Итак: switch минус c создаёт ветку, switch main возвращает, git branch показывает список. Тёмный дизайн мне понравился. Как перенести его на рабочий сайт? На следующем уроке!",
    "en": "So: switch minus c creates a branch, switch main takes you back, git branch shows the list. I like the dark design. How do we move it onto the working site? In the next lesson!"
   }
  ],
  "roles": [
   {
    "uz": "switch -c nom — yangi branch",
    "ru": "switch -c nom — yangi branch",
    "en": "switch -c nom — yangi branch",
    "one": true
   },
   {
    "uz": "switch main — qaytish",
    "ru": "switch main — qaytish",
    "en": "switch main — qaytish",
    "one": true
   },
   {
    "uz": "git branch — ro'yxat",
    "ru": "git branch — ro'yxat",
    "en": "git branch — ro'yxat",
    "one": true
   },
   {
    "uz": "yulduzcha — hozirgi",
    "ru": "yulduzcha — hozirgi",
    "en": "yulduzcha — hozirgi",
    "one": true
   }
  ],
  "eyebrow": {
   "uz": "Keyingi dars: Birlashtirish: merge",
   "ru": "Следующий урок: Сливаем ветки: merge",
   "en": "Next lesson: Merging branches: merge"
  }
 }
};
