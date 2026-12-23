// Тексты урока 11 — дословно из docs/resheniya-git/urok-11/02-redaktor.md (tools/gitkit/texts.mjs).
const TX = {
 "meta": {
  "uz": "11-dars. GitHub Pages: havola orqali sayt",
  "ru": "Урок 11. GitHub Pages: сайт по ссылке",
  "en": "Lesson 11. GitHub Pages: a site from a link"
 },
 "ui": {
  "next": {
   "uz": "clone va pull: uyda va maktabda",
   "ru": "clone и pull: дома и в школе",
   "en": "clone and pull: at home and at school"
  },
  "live": {
   "uz": "Sayt ishlayapti",
   "ru": "Сайт работает",
   "en": "Site is live"
  },
  "building": {
   "uz": "Yig'ilmoqda",
   "ru": "Собирается",
   "en": "Building"
  }
 },
 "s1": {
  "say": [
   {
    "uz": "O'tgan darsda saytni GitHub saytiga yubordik. Men do'stimga repozitoriy havolasini yubordim. U esa: «Bu yerda fayllar ro'yxati bor, sayt qani?» deyapti.",
    "ru": "На прошлом уроке мы отправили сайт на GitHub. Я отправил другу ссылку на репозиторий. А он пишет: «Тут список файлов, а где сайт?»",
    "en": "Last lesson we sent the site to GitHub. I sent a friend the repository link. And he says: “There’s a list of files here, but where’s the site?”"
   },
   {
    "uz": "Tushunarli: saytni internetga chiqarish uchun pulga server sotib olib, dasturchi yollash kerak ekan. Boshqa yo'li yo'q, to'g'rimi? Javobini dars oxirida topamiz.",
    "ru": "Понятно: чтобы выложить сайт в интернет, нужно купить сервер и нанять программиста. Другого пути нет, так? Ответ найдём в конце урока.",
    "en": "I get it: to put a site online you have to buy a server and hire a programmer. There’s no other way, right? We’ll find out at the end of the lesson."
   }
  ],
  "askDone": {
   "uz": "Topishmoq: sayt uchun server sotib olish kerakmi?",
   "ru": "Загадка: для сайта нужно покупать сервер?",
   "en": "Riddle: do you need to buy a server for a site?"
  }
 },
 "s2": {
  "steps": [
   {
    "uz": "GitHub'da tekin xizmat bor: GitHub Pages. U ochiq, Public repozitoriydan haqiqiy sayt yasaydi. Settings, ya'ni sozlamalar, keyin Pages.",
    "ru": "На GitHub есть бесплатный сервис — GitHub Pages. Он делает сайт из открытого, Public, репозитория. Settings, то есть настройки, потом Pages.",
    "en": "GitHub has a free service: GitHub Pages. It makes a real site from a public repository. Settings, then Pages."
   },
   {
    "uz": "main branch va bosh papka, keyin Save.",
    "ru": "Ветка main и корневая папка, потом Save.",
    "en": "The main branch and the root folder, then Save."
   },
   {
    "uz": "Sariq nuqta: sayt yig'ilmoqda. Mana yashil belgi va havola.",
    "ru": "Жёлтая точка: сайт собирается. Вот зелёная галочка и ссылка.",
    "en": "A yellow dot: the site is building. Here's the green tick and the link."
   },
   {
    "uz": "Havolani ochamiz… Saytimiz internetda! Endi uni hamma ochadi.",
    "ru": "Открываем ссылку… Наш сайт в интернете! Теперь его откроет кто угодно.",
    "en": "We open the link… Our site is on the internet! Now anyone can open it."
   }
  ],
  "help": [
   {
    "uz": "Havolaga va sariq yoki yashil belgiga qarang.",
    "ru": "Смотри на ссылку и на жёлтый или зелёный значок.",
    "en": "Look at the link and the yellow or green sign."
   },
   {
    "uz": "Pages main ustidagi fayllarni olib, ularni sayt qilib ko'rsatadi.",
    "ru": "Pages берёт файлы с main и показывает их как сайт.",
    "en": "Pages takes the files on main and shows them as a site."
   },
   {
    "uz": "Rasmlar ko'rgazmasiga o'xshaydi: papkadagi rasmlarni devorga ilsangiz, hamma ko'radi.",
    "ru": "Как выставка: рисунки из папки повесили на стену — и все их видят.",
    "en": "Like an exhibition: hang the drawings from your folder on the wall, and everyone sees them."
   }
  ]
 },
 "s3": {
  "say": {
   "uz": "Endi o'zingiz yoqing! Settings, keyin Pages. Branch va papkani tanlab, saqlang.",
   "ru": "Теперь твоя очередь! Settings, потом Pages. Выбери ветку и папку и сохрани.",
   "en": "Now turn it on yourself! Settings, then Pages. Choose the branch and the folder, and save."
  },
  "no": {
   "none": [
    {
     "uz": "None tanlansa, Pages o'chiq qoladi. Ro'yxatdan main so'zini tanlang.",
     "ru": "Если выбрать None, Pages останется выключенным. Выбери main.",
     "en": "If you choose None, Pages stays off. Choose main."
    },
    {
     "uz": "Bizda docs degan papka yo'q, sayt bo'sh chiqadi. Bosh papkani tanlang.",
     "ru": "У нас нет папки docs, сайт будет пустым. Выбери корневую папку.",
     "en": "We don’t have a docs folder, so the site would be empty. Choose the root folder."
    }
   ]
  },
  "right": {
   "uz": "Barakalla! Havola tayyor.",
   "ru": "Молодец! Ссылка готова.",
   "en": "Well done! The link is ready."
  }
 },
 "s4": {
  "steps": [
   {
    "uz": "Endi saytga yangilik qo'shamiz. O'zgartirdik, add, commit va push.",
    "ru": "Теперь добавим на сайт новость. Изменили, add, commit и push.",
    "en": "Now let’s add some news to the site. Change, add, commit and push."
   },
   {
    "uz": "Havolani darrov ochsak, sayt hali eski. Qarang, belgi sariq: GitHub saytni qayta yig'yapti.",
    "ru": "Если сразу открыть ссылку, сайт ещё старый. Смотри, значок жёлтый: GitHub пересобирает сайт.",
    "en": "If we open the link right away, the site is still the old one. Look, the sign is yellow: GitHub is rebuilding the site."
   },
   {
    "uz": "Bir necha daqiqada, ba'zan o'n daqiqagacha, belgi yashil bo'ladi. Sahifani yangilaymiz: yangilik joyida! Sayt faqat push dan keyin yangilanadi.",
    "ru": "Через несколько минут, иногда до десяти, значок станет зелёным. Обновляем страницу — новость на месте! Сайт обновляется только после push.",
    "en": "In a few minutes, sometimes up to ten, the sign turns green. We refresh the page, and the news is there! The site updates only after a push."
   }
  ]
 },
 "s5": {
  "say": {
   "uz": "Qani, o'ylab ko'ring: havola nima ko'rsatadi?",
   "ru": "Ну-ка, подумай: что покажет ссылка?",
   "en": "Go on, think: what will the link show?"
  },
  "no": {
   "R1": {
    "uz": "Unday emas: Pages bosh papkadan index.html faylini qidiradi. U boshqa papkada bo'lsa, to'rt yuz to'rt, ya'ni sahifa topilmadi.",
    "ru": "Не так: Pages ищет index.html в корневой папке. Если он в другой папке — 404, «страница не найдена».",
    "en": "Not quite: Pages looks for index.html in the root folder. If it’s in another folder, you get 404, page not found."
   },
   "R2": {
    "uz": "Oz qoldi! Kompyuteringiz katta va kichik harfni kechiradi, internetdagi sayt esa kechirmaydi. Rasm buziladi.",
    "ru": "Почти! Твой компьютер прощает разницу между заглавными и маленькими буквами, а сайт в интернете — нет. Картинка сломается.",
    "en": "Almost! Your computer forgives the difference between capital and small letters, but a site on the internet doesn’t. The picture breaks."
   },
   "R3": {
    "uz": "Unday emas: commit kompyuterda qoldi. push qilinmaguncha sayt eski.",
    "ru": "Не так: commit остался на компьютере. Пока нет push, сайт старый.",
    "en": "Not quite: the commit stayed on the computer. Until you push, the site is the old one."
   }
  },
  "hints": {
   "R1": [
    {
     "uz": "Pages index.html faylini bosh papkadan qidiradi.",
     "ru": "Pages ищет index.html в главной папке репозитория.",
     "en": "Pages looks for index.html in the top folder."
    }
   ],
   "R2": [
    {
     "uz": "Internetda katta va kichik harf boshqa-boshqa.",
     "ru": "В интернете большая и маленькая буквы разные.",
     "en": "Online, capital and small letters are different."
    }
   ],
   "R3": [
    {
     "uz": "Pages saytni GitHub'dan oladi. commit u yerga yetib bordimi?",
     "ru": "Pages берёт сайт с GitHub. Дошёл ли туда commit?",
     "en": "Pages takes the site from GitHub. Did the commit get there?"
    }
   ]
  }
 },
 "s6": {
  "say": {
   "uz": "Voy, internetdagi saytimda rasm chiqmayapti! Kompyuterda esa chiqadi. Koddagi qatorni va fayl nomini solishtiring. Farq qayerda?",
   "ru": "Ой, на сайте в интернете нет картинки! А на компьютере есть. Сравни строку кода и имя файла. Где разница?",
   "en": "Oh no, the picture doesn’t show on my site online! But it does on the computer. Compare the code line with the file name. Where’s the difference?"
  },
  "ask": {
   "uz": "Mos kelmaydigan joyni bosing",
   "ru": "Нажми место, где не совпадает",
   "en": "Tap the place that doesn’t match"
  },
  "no": {
   "uz": "Bu qism mos keladi. Harflarni birma-bir solishtiring.",
   "ru": "Эта часть совпадает. Сравни буквы по одной.",
   "en": "This part matches. Compare the letters one by one."
  },
  "fix": {
   "uz": "Endi to'g'ri tuzatishni tanlang.",
   "ru": "Теперь выбери правильное исправление.",
   "en": "Now choose the right fix."
  },
  "right": {
   "uz": "Topdingiz! Kodda katta K, fayl nomida esa kichik k. Internet ularni boshqa-boshqa fayl deb biladi.",
   "ru": "Нашёл! В коде заглавная K, а в имени файла маленькая k. Для интернета это разные файлы.",
   "en": "You found it! The code has a capital K, but the file name has a small k. To the internet they’re different files."
  }
 },
 "s7": {
  "say": {
   "uz": "Yana uchta sayt ochilmayapti. Har birida nima qilish kerak? To'g'ri tuzatishni tanlang.",
   "ru": "Ещё три сайта не открываются. Что делать в каждом? Выбери правильное исправление.",
   "en": "Three more sites won’t open. What should you do in each? Choose the right fix."
  },
  "why": {
   "R1": {
    "uz": "Bosh sahifa nomi kichik harflar bilan bo'lishi kerak: index.html.",
    "ru": "Имя главной страницы должно быть маленькими буквами: index.html.",
    "en": "The main page name must be in lowercase: index.html."
   },
   "R2": {
    "uz": "Pages bosh sahifani faqat index.html nomi bilan taniydi.",
    "ru": "Pages узнаёт главную страницу только по имени index.html.",
    "en": "Pages only recognises the main page by the name index.html."
   },
   "R3": {
    "uz": "Stil fayli nomida katta harf bor, fayl esa kichik harf bilan.",
    "ru": "В имени файла стилей заглавная буква, а файл назван маленькими.",
    "en": "The style file name has a capital letter, but the file is in lowercase."
   }
  },
  "hints": {
   "R1": [
    {
     "uz": "Fayl nomini index.html bilan harfma-harf solishtiring.",
     "ru": "Сравни имя файла с index.html по буквам.",
     "en": "Compare the file name with index.html letter by letter."
    }
   ],
   "R2": [
    {
     "uz": "Pages bosh sahifani bitta nom bilan taniydi. Qaysi nom?",
     "ru": "Pages узнаёт главную страницу по одному имени. По какому?",
     "en": "Pages knows the home page by one name. Which one?"
    }
   ],
   "R3": [
    {
     "uz": "Koddagi nom va fayl nomini solishtiring: katta harf qayerda?",
     "ru": "Сравни имя в коде и имя файла: где большая буква?",
     "en": "Compare the name in the code and the file name: where is the capital letter?"
    }
   ]
  }
 },
 "s8": {
  "say": {
   "uz": "Endi o'zingiz: pastdagi tugma bilan saytga bitta yangilik qo'shing va uni internetda chiqaring. Keyin havolani ochib tekshiring.",
   "ru": "Теперь твоя очередь: добавь на сайт новинку кнопкой внизу и опубликуй её. Потом открой ссылку и проверь.",
   "en": "Now on your own: add something new to the site with a button below and publish it. Then open the link and check."
  },
  "check": [
   {
    "uz": "Commit qilindi",
    "ru": "Commit сделан",
    "en": "Committed"
   },
   {
    "uz": "Push qilindi",
    "ru": "Push выполнен",
    "en": "Pushed"
   },
   {
    "uz": "Belgi yashil",
    "ru": "Значок зелёный",
    "en": "The sign is green"
   },
   {
    "uz": "Yangilik saytda ko'rinyapti",
    "ru": "Новинка видна на сайте",
    "en": "The update shows on the site"
   }
  ],
  "right": {
   "uz": "Ajoyib! Saytingizni endi istalgan odam havola orqali ochadi.",
   "ru": "Отлично! Теперь твой сайт откроет любой по ссылке.",
   "en": "Great! Now anyone can open your site from the link."
  },
  "hints": [
   {
    "uz": "Oldin pastdagi tugma bilan yangilik qo'shing. Keyin uni GitHub'ga yetkazing.",
    "ru": "Сначала добавь новинку кнопкой внизу. Потом доставь её на GitHub.",
    "en": "First add something new with a button below. Then get it to GitHub."
   },
   {
    "uz": "add, nomi bilan commit va push. Keyin sayt yig'ilishini kuting.",
    "ru": "add, commit с подписью и push. Потом подожди, пока сайт соберётся.",
    "en": "add, commit with a message, and push. Then wait for the site to build."
   }
  ]
 },
 "e1": {
  "say": [
   {
    "uz": "Darsning boshida men server sotib olish kerak degan edim. Endi bilamiz: shart emas. GitHub Pages saytni tekin ko'rsatadi, faqat yoqib qo'yish kerak.",
    "ru": "В начале урока я думал, что нужно купить сервер. Теперь знаем: не нужно. GitHub Pages показывает сайт бесплатно, его надо только включить.",
    "en": "At the start I thought you had to buy a server. Now we know you don’t. GitHub Pages shows the site for free; you just have to turn it on."
   },
   {
    "uz": "Demak, index.html bosh papkada, nomlarda katta va kichik harflar mos, yangilash esa push bilan. Endi bir savol: saytni uyda yaratdingiz. Ertaga maktabda boshqa kompyuterda davom ettirmoqchisiz. Qanday? Keyingi darsda!",
    "ru": "Итак: index.html в корне, буквы в именах совпадают, а обновление — через push. А теперь вопрос: сайт ты сделал дома. Завтра в школе хочешь продолжить на другом компьютере. Как? На следующем уроке!",
    "en": "So: index.html in the root, the letters in names match, and updates go through push. Now a question: you made the site at home. Tomorrow at school you want to keep going on another computer. How? In the next lesson!"
   }
  ],
  "roles": [
   {
    "uz": "Settings → Pages",
    "ru": "Settings → Pages",
    "en": "Settings → Pages",
    "one": true
   },
   {
    "uz": "main va bosh papka",
    "ru": "main va bosh papka",
    "en": "main va bosh papka",
    "one": true
   },
   {
    "uz": "index.html — bosh sahifa",
    "ru": "index.html — bosh sahifa",
    "en": "index.html — bosh sahifa",
    "one": true
   },
   {
    "uz": "yangilash — push",
    "ru": "yangilash — push",
    "en": "yangilash — push",
    "one": true
   }
  ],
  "eyebrow": {
   "uz": "Keyingi dars: clone va pull: uyda va maktabda",
   "ru": "Следующий урок: clone и pull: дома и в школе",
   "en": "Next lesson: clone and pull: at home and at school"
  }
 }
};
