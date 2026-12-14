// Тексты урока 14 — дословно из docs/resheniya-git/urok-14/02-redaktor.md (tools/gitkit/texts.mjs).
const TX = {
 "meta": {
  "uz": "14-dars. Vercel: GitHub'dagi sayt bir bosishda internetda",
  "ru": "Урок 14. Vercel: сайт из GitHub одним нажатием",
  "en": "Lesson 14. Vercel: your GitHub site online in one click"
 },
 "ui": {
  "next": {
   "uz": "Yakuniy loyiha: GitHub Pages saytidagi portfolio",
   "ru": "Финальный проект: портфолио на GitHub Pages",
   "en": "Final project: a portfolio on GitHub Pages"
  }
 },
 "h2": {
  "say": [
   {
    "uz": "Saytimni Vercel degan xizmatga uladim, u endi chiroyli havolada turibdi. Hozir menyuni o'zgartirdim va git push yozaman. Vercel'dagi saytda nima bo'ladi deb o'ylaysiz?",
    "ru": "Я подключил свой сайт к службе Vercel, теперь он открывается по красивой ссылке. Сейчас я поменял меню и пишу git push. Что будет с сайтом на Vercel, как думаешь?",
    "en": "I connected my site to a service called Vercel, and now it lives at a nice link. I just changed the menu and I’m typing git push. What do you think happens to the site on Vercel?"
   },
   {
    "uz": "Ana, sayt o'zi yangilandi! Lekin bir muammo bor. Do'stim menyuni o'zgartirmoqchi. Agar u xato qilsa, buzilgan sayt darrov hammaga ko'rinadi. O'zgarishni hamma ko'rishidan oldin tekshirib bo'lmaydi. To'g'rimi? Javobini dars oxirida topamiz.",
    "ru": "Вот, сайт обновился сам! Но есть проблема. Друг хочет поменять меню. Если он ошибётся, сломанный сайт сразу увидят все. Посмотреть правку раньше всех нельзя. Так? Ответ найдём в конце урока.",
    "en": "There, the site updated by itself! But there’s a problem. My friend wants to change the menu. If he makes a mistake, everyone sees the broken site right away. You can’t check a change before everyone sees it. Right? We’ll find out at the end of the lesson."
   }
  ],
  "opts": [
   {
    "uz": "Sayt o'zi yangilanadi",
    "ru": "Сайт обновится сам",
    "en": "The site updates by itself"
   },
   {
    "uz": "Vercel'ga kirib, Deploy bosish kerak",
    "ru": "Надо зайти в Vercel и нажать Deploy",
    "en": "You have to go to Vercel and press Deploy"
   },
   {
    "uz": "Sayt o'chib qoladi",
    "ru": "Сайт пропадёт",
    "en": "The site disappears"
   },
   {
    "uz": "Faqat GitHub Pages yangilanadi",
    "ru": "Обновится только GitHub Pages",
    "en": "Only GitHub Pages updates"
   }
  ],
  "askDone": {
   "uz": "Topishmoq: o'zgarishni oldindan ko'rib bo'ladimi?",
   "ru": "Загадка: можно ли посмотреть правку заранее?",
   "en": "Riddle: can you see a change in advance?"
  }
 },
 "s1": {
  "steps": [
   {
    "uz": "Vercel'ga ulanishni boshidan ko'ramiz. Brauzerda vercel.com saytini ochamiz va Sign Up tugmasini bosamiz. Sign Up, ya'ni ro'yxatdan o'tish degani.",
    "ru": "Посмотрим подключение к Vercel с самого начала. Открываем в браузере vercel.com и нажимаем Sign Up, то есть регистрация.",
    "en": "Let’s watch connecting to Vercel from the very start. We open vercel.com in the browser and press Sign Up."
   },
   {
    "uz": "Hobby degan bepul rejani tanlaymiz. Hobby, ya'ni o'z loyihalarim uchun degani. Keyin ismni yozamiz va Continue with GitHub tugmasini bosamiz. Alohida parol kerak emas: Vercel'ga GitHub hisobingiz bilan kirasiz.",
    "ru": "Выбираем бесплатный план Hobby, то есть «для своих проектов», и пишем имя. Потом Continue with GitHub. Отдельный пароль не нужен: в Vercel входишь через свой аккаунт GitHub.",
    "en": "We pick the free Hobby plan, for personal projects, and type a name. Then Continue with GitHub. No separate password: you sign in to Vercel with your GitHub account."
   },
   {
    "uz": "GitHub ruxsat so'raydi: Authorize Vercel tugmasini bosamiz. Endi Add New, keyin Project. Ro'yxatda GitHub'dagi repozitoriylarimiz turibdi: sayt degan repozitoriy yonidagi Import tugmasini bosamiz.",
    "ru": "GitHub спрашивает разрешение: нажимаем Authorize Vercel. Теперь Add New, потом Project. В списке — наши репозитории с GitHub. Нажимаем Import рядом с sayt.",
    "en": "GitHub asks for permission: we press Authorize Vercel. Now Add New, then Project. The list shows our GitHub repositories. We press Import next to sayt."
   },
   {
    "uz": "Bu yerda hech narsani o'zgartirmaymiz: saytimiz oddiy html va css. Deploy tugmasini bosamiz. Vercel saytni GitHub'dan olib, yig'ib, internetga chiqaradi.",
    "ru": "Здесь ничего не меняем: наш сайт — обычный html и css. Нажимаем Deploy. Vercel берёт сайт с GitHub, собирает и выкладывает в интернет.",
    "en": "We don’t change anything here: our site is plain html and css. We press Deploy. Vercel takes the site from GitHub, builds it, and puts it online."
   },
   {
    "uz": "Tabriklaymiz! Sayt tayyor. Vercel unga havola berdi, uni do'stlarga yuborish mumkin. Ulash faqat bir marta kerak.",
    "ru": "Поздравляем! Сайт готов. Vercel дал ему ссылку, её можно отправить друзьям. Подключают это один раз.",
    "en": "Congratulations! The site is ready. Vercel gave it a link you can send to friends. You only connect it once."
   }
  ],
  "help": [
   {
    "uz": "Ko'rsatkich qayerni bosayotganiga qarang: Sign Up, GitHub, Import, Deploy.",
    "ru": "Смотри, куда нажимает указатель: Sign Up, GitHub, Import, Deploy.",
    "en": "Watch where the pointer clicks: Sign Up, GitHub, Import, Deploy."
   },
   {
    "uz": "Vercel saytni GitHub'dagi repozitoriydan oladi. Ulash bir marta qilinadi.",
    "ru": "Vercel берёт сайт из репозитория на GitHub. Подключают один раз.",
    "en": "Vercel takes the site from the GitHub repository. You connect it once."
   },
   {
    "uz": "Do'kon kartasiga o'xshaydi: bir marta bog'laysiz, keyin hammasi o'zi ishlaydi.",
    "ru": "Как привязать карту в магазине: один раз привязал, дальше всё само.",
    "en": "Like linking a card in a shop: you link it once, and then it all works by itself."
   }
  ]
 },
 "s2": {
  "say": {
   "uz": "Endi o'zingiz: sayt repozitoriyini Vercel'ga ulang va internetga chiqaring. Ko'rsatkich qayerni bosishni ko'rsatadi.",
   "ru": "Теперь сам: подключи репозиторий sayt к Vercel и выложи сайт. Указатель покажет, куда нажать.",
   "en": "Now on your own: connect the sayt repository to Vercel and put the site online. The pointer shows where to tap."
  },
  "hints": [
   {
    "uz": "Tepada o'ngda Add New tugmasi bor.",
    "ru": "Справа вверху есть кнопка Add New.",
    "en": "There’s an Add New button at the top right."
   },
   {
    "uz": "Add New, Project, sayt yonida Import, keyin Deploy.",
    "ru": "Add New, Project, Import рядом с sayt, потом Deploy.",
    "en": "Add New, Project, Import next to sayt, then Deploy."
   }
  ],
  "right": {
   "uz": "Zo'r! Sayt internetda, havolasi ham bor.",
   "ru": "Здорово! Сайт в интернете, и ссылка есть.",
   "en": "Great! The site is online, and it has a link."
  }
 },
 "s3": {
  "steps": [
   {
    "uz": "Endi kundalik ish. Menyuni o'zgartirdik: add, commit, push. Vercel'ni ochmaymiz ham. Qarang: Deployments ro'yxatida yangi qator, oldin Building, keyin Ready.",
    "ru": "Теперь обычная работа. Поменяли меню: add, commit, push. В Vercel даже не заходим. Смотри: в списке Deployments новая строка, сначала Building, потом Ready.",
    "en": "Now everyday work. We changed the menu: add, commit, push. We don’t even open Vercel. Look: a new row in the Deployments list, first Building, then Ready."
   },
   {
    "uz": "Sayt o'zi yangilandi. GitHub Pages ham saytni internetga chiqaradi, lekin Vercel'da yana bir qulay narsa bor. Aloqa bo'limini alohida branchda qilamiz va shu branchni yuboramiz.",
    "ru": "Сайт обновился сам. GitHub Pages тоже выкладывает сайт, но у Vercel есть ещё одна удобная вещь. Делаем раздел контактов в отдельной ветке и отправляем эту ветку.",
    "en": "The site updated by itself. GitHub Pages also puts a site online, but Vercel has one more handy thing. We make the contacts section in a separate branch and push that branch."
   },
   {
    "uz": "Qarang: yangi qatorda Preview yozuvi. Preview, ya'ni oldindan ko'rish degani. Bu branch uchun alohida havola. Asosiy sayt esa o'zgarmadi.",
    "ru": "Смотри: в новой строке написано Preview. Preview — это предварительный просмотр. Отдельная ссылка для этой ветки. А основной сайт не изменился.",
    "en": "Look: the new row says Preview. Preview means a look in advance. It’s a separate link for this branch. The main site didn’t change."
   },
   {
    "uz": "Pull Request ochamiz. Vercel so'rovga o'zi izoh yozib, Preview havolasini qo'yadi. Do'stlar ko'radi, keyin Merge qilamiz.",
    "ru": "Открываем Pull Request. Vercel сам пишет в запрос комментарий со ссылкой Preview. Друзья смотрят, потом делаем Merge.",
    "en": "We open a Pull Request. Vercel writes a comment in the request with the Preview link. Friends take a look, then we merge."
   }
  ],
  "help": [
   {
    "uz": "Deployments ro'yxatiga qarang: qaysi qator Production, qaysi Preview.",
    "ru": "Смотри на список Deployments: какая строка Production, какая Preview.",
    "en": "Look at the Deployments list: which row is Production, which is Preview."
   },
   {
    "uz": "main branchiga push qilinsa, asosiy sayt yangilanadi. Boshqa branchga push qilinsa, alohida Preview havolasi chiqadi.",
    "ru": "Push в main обновляет основной сайт. Push в другую ветку даёт отдельную ссылку Preview.",
    "en": "A push to main updates the main site. A push to another branch gives a separate Preview link."
   },
   {
    "uz": "Kiyimni kiyib ko'rish xonasiga o'xshaydi: oldin o'zingiz ko'rasiz, keyin hammaning oldiga chiqasiz.",
    "ru": "Как примерочная: сначала смотришь сам, потом выходишь ко всем.",
    "en": "Like a fitting room: first you look yourself, then you go out to everyone."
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
    "uz": "Unday emas: Vercel faqat GitHub'dagini ko'radi. push qilinmagan commit kompyuterda qoladi, sayt eski.",
    "ru": "Не так: Vercel видит только то, что на GitHub. Commit без push остаётся на компьютере, сайт старый.",
    "en": "Not quite: Vercel only sees what’s on GitHub. A commit without a push stays on the computer, so the site is the old one."
   },
   "R2": {
    "uz": "Unday emas: boshqa branchga push qilinsa, asosiy sayt o'zgarmaydi. Vercel alohida Preview havolasini beradi.",
    "ru": "Не так: push в другую ветку не меняет основной сайт. Vercel даёт отдельную ссылку Preview.",
    "en": "Not quite: a push to another branch doesn’t change the main site. Vercel gives a separate Preview link."
   },
   "R3": {
    "uz": "Unday emas: Merge GitHub'da bo'ldi, Vercel buni o'zi ko'radi. git pull kompyuter uchun kerak, sayt uchun emas.",
    "ru": "Не так: Merge был на GitHub, Vercel видит это сам. git pull нужен компьютеру, а не сайту.",
    "en": "Not quite: the merge happened on GitHub, and Vercel sees it by itself. git pull is for the computer, not the site."
   }
  }
 },
 "s5": {
  "ask": {
   "R2": {
    "uz": "Yangi rang uchun branch oching",
    "ru": "Создай ветку для нового цвета",
    "en": "Make a branch for the new colour"
   },
   "R3": {
    "uz": "Rangni oldindan ko'rish uchun branchni yuboring",
    "ru": "Отправь ветку, чтобы посмотреть цвет заранее",
    "en": "Push the branch to preview the colour"
   },
   "R1": {
    "uz": "Saytni yangilang",
    "ru": "Обнови сайт",
    "en": "Update the site"
   }
  },
  "why": {
   "notPushed": {
    "uz": "Commit kompyuterda qoldi. Vercel faqat GitHub'dagini ko'radi.",
    "ru": "Commit остался на компьютере. Vercel видит только то, что на GitHub.",
    "en": "The commit stayed on the computer. Vercel only sees what’s on GitHub."
   },
   "pushMain": {
    "uz": "Siz main degan branchni yubordingiz: rang hali boshqa branchda. Shu branch nomini yozing.",
    "ru": "Ты отправил main, а цвет в другой ветке. Напиши имя этой ветки.",
    "en": "You pushed main, but the colour is in another branch. Write that branch’s name."
   },
   "noC": {
    "uz": "Yangi branch ochish uchun switch so'zidan keyin -c kerak.",
    "ru": "Чтобы создать ветку, после switch нужен -c.",
    "en": "To create a branch, switch needs -c."
   },
   "noBranchName": {
    "uz": "origin so'zidan keyin branch nomini yozing.",
    "ru": "После origin напиши имя ветки.",
    "en": "Write the branch name after origin."
   }
  }
 },
 "s6": {
  "say": {
   "uz": "Saytni Vercel'ga ulab, birinchi o'zgarishni internetga chiqaramiz. Kartochkalarni tartibga qo'ying.",
   "ru": "Подключаем сайт к Vercel и выкладываем первую правку. Расставь карточки по порядку.",
   "en": "We connect the site to Vercel and put out the first change. Put the cards in order."
  },
  "why": {
   "importBeforeLogin": {
    "uz": "Import kirishdan oldin bo'ldi: Vercel hali repozitoriylaringizni ko'rmaydi.",
    "ru": "Import раньше входа: Vercel ещё не видит твои репозитории.",
    "en": "Import came before signing in: Vercel can’t see your repositories yet."
   },
   "pushBeforeCommit": {
    "uz": "push saqlashdan oldin ishladi: yuboradigan yangi versiya yo'q edi.",
    "ru": "push сработал до сохранения: новой версии ещё не было.",
    "en": "The push ran before saving: there was no new version to send."
   }
  }
 },
 "s7": {
  "say": {
   "uz": "Bu yerda uch kishi Vercel bilan adashibdi. Har birida qaysi qator noto'g'ri?",
   "ru": "Тут у троих сайт не обновился или что-то перепутали. Какая строка ошибочная у каждого?",
   "en": "Here, three people’s sites didn’t update, or they mixed something up. Which line is wrong in each?"
  },
  "why": {
   "R1": {
    "uz": "pull GitHub'dan olib keladi, yubormaydi. Sayt yangilanishi uchun push kerak.",
    "ru": "pull приносит с GitHub, а не отправляет. Чтобы сайт обновился, нужен push.",
    "en": "pull brings things from GitHub; it doesn’t send. For the site to update, you need push."
   },
   "R2": {
    "uz": "main yuborildi, rang branchi GitHub'ga bormadi. Preview havolasi chiqmadi.",
    "ru": "Отправили main, а ветка rang на GitHub не попала. Ссылки Preview нет.",
    "en": "They pushed main, so the rang branch never reached GitHub. No Preview link appeared."
   },
   "R3": {
    "uz": "Futer hamma uchun edi, lekin main emas, rang branchi yuborildi. Asosiy sayt uchun main yuboriladi: git push.",
    "ru": "Подвал был для всех, но отправили не main, а ветку rang. Для основного сайта отправляют main: git push.",
    "en": "The footer was for everyone, but they pushed the rang branch, not main. For the main site you push main: git push."
   }
  }
 },
 "s8": {
  "say": {
   "uz": "Endi o'zingiz: o'zgarishni oldin Preview havolasida ko'ring, keyin asosiy saytga qo'shing.",
   "ru": "Теперь сам: сначала посмотри правку по ссылке Preview, потом добавь её на основной сайт.",
   "en": "Now on your own: first look at your change on the Preview link, then add it to the main site."
  },
  "check": [
   {
    "uz": "Branch ochildi",
    "ru": "Ветка создана",
    "en": "Branch made"
   },
   {
    "uz": "Preview havolasi bor",
    "ru": "Есть ссылка Preview",
    "en": "There’s a Preview link"
   },
   {
    "uz": "So'rov ochildi",
    "ru": "Запрос открыт",
    "en": "Request opened"
   },
   {
    "uz": "Asosiy sayt yangilandi",
    "ru": "Основной сайт обновился",
    "en": "The main site updated"
   }
  ],
  "right": {
   "uz": "Ajoyib! Haqiqiy dasturchilar kabi: oldin Preview, keyin hammaga.",
   "ru": "Отлично! Как настоящие разработчики: сначала Preview, потом всем.",
   "en": "Great! Just like real developers: Preview first, then everyone."
  }
 },
 "e2": {
  "say": [
   {
    "uz": "Darsning boshida men o'zgarishni hamma ko'rishidan oldin tekshirib bo'lmaydi degan edim. Endi bilamiz: unday emas. Har bir branch va har bir so'rov uchun Vercel alohida Preview havolasini beradi. Asosiy sayt faqat main yangilanganda o'zgaradi.",
    "ru": "В начале урока я думал, что правку нельзя проверить раньше, чем её увидят все. Теперь знаем: это не так. Для каждой ветки и каждого запроса Vercel даёт отдельную ссылку Preview. Основной сайт меняется, только когда обновился main.",
    "en": "At the start of the lesson I thought you couldn’t check a change before everyone saw it. Now we know that’s not true. For every branch and every request, Vercel gives a separate Preview link. The main site only changes when main updates."
   },
   {
    "uz": "Demak, Vercel'ga GitHub orqali bir marta ulanamiz, keyin har push saytni o'zi yangilaydi. Keyingi darsda butun kursni bitta saytda yig'amiz: o'z portfolio saytingizni!",
    "ru": "Итак: подключаемся к Vercel через GitHub один раз, дальше каждый push сам обновляет сайт. На следующем уроке соберём весь курс в одном сайте — твоём портфолио!",
    "en": "So: we connect to Vercel through GitHub once, and after that every push updates the site by itself. In the next lesson we’ll bring the whole course together in one site: your portfolio!"
   }
  ],
  "roles": [
   {
    "uz": "Continue with GitHub — bir marta",
    "ru": "Continue with GitHub — bir marta",
    "en": "Continue with GitHub — bir marta",
    "one": true
   },
   {
    "uz": "Import va Deploy",
    "ru": "Import va Deploy",
    "en": "Import va Deploy",
    "one": true
   },
   {
    "uz": "main ga push — sayt o'zi yangilanadi",
    "ru": "main ga push — sayt o'zi yangilanadi",
    "en": "main ga push — sayt o'zi yangilanadi",
    "one": true
   },
   {
    "uz": "branch — Preview havolasi",
    "ru": "branch — Preview havolasi",
    "en": "branch — Preview havolasi",
    "one": true
   }
  ],
  "eyebrow": {
   "uz": "Keyingi dars: Yakuniy loyiha: GitHub Pages saytidagi portfolio",
   "ru": "Следующий урок: Финальный проект: портфолио на GitHub Pages",
   "en": "Next lesson: Final project: a portfolio on GitHub Pages"
  }
 }
};
