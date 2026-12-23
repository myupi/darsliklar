// Тексты урока 10 — дословно из docs/resheniya-git/urok-10/02-redaktor.md (tools/gitkit/texts.mjs).
const TX = {
 "meta": {
  "uz": "10-dars. GitHub: repozitoriy, kirish va push",
  "ru": "Урок 10. GitHub: репозиторий, вход и push",
  "en": "Lesson 10. GitHub: repository, sign-in and push"
 },
 "ui": {
  "next": {
   "uz": "GitHub Pages: havola orqali sayt",
   "ru": "GitHub Pages: сайт по ссылке",
   "en": "GitHub Pages: a site from a link"
  },
  "copy": {
   "uz": "Nusxalash",
   "ru": "Копировать",
   "en": "Copy"
  },
  "computer": {
   "uz": "Kompyuter",
   "ru": "Компьютер",
   "en": "Computer"
  }
 },
 "h2": {
  "say": [
   {
    "uz": "Esingizdami? GitHub internetdagi sayt, u yerda loyihaning nusxasi saqlanadi. Men GitHub saytida ro'yxatdan o'tdim! Endi git push deb yozdim. Nima bo'ladi deb o'ylaysiz?",
    "ru": "Помнишь? GitHub — сайт в интернете, там хранится копия проекта. Я зарегистрировался на GitHub! Теперь написал git push. Как думаешь, что будет?",
    "en": "Remember? GitHub is a website where a copy of the project is kept. I signed up on GitHub! Now I typed git push. What do you think will happen?"
   },
   {
    "uz": "Git qayerga yuborishni bilmayman deyapti. Qiziq, men ro'yxatdan o'tdim-ku! Menimcha, endi saytim GitHub saytiga o'zi chiqishi kerak. Shundaymi? Javobini dars oxirida topamiz.",
    "ru": "Git говорит, что не знает, куда отправлять. Странно, я же зарегистрировался! По-моему, теперь сайт должен сам появиться на GitHub. Так? Ответ найдём в конце урока.",
    "en": "Git says it doesn’t know where to push. Strange, I signed up! I think my site should now show up on GitHub by itself. Right? We’ll find out at the end of the lesson."
   }
  ],
  "opts": [
   {
    "uz": "Fayllar GitHub saytida paydo bo'ladi",
    "ru": "Файлы появятся на GitHub",
    "en": "The files appear on GitHub"
   },
   {
    "uz": "Git: qayerga yuborishni bilmayman",
    "ru": "Git: не знаю, куда отправлять",
    "en": "Git: no push destination"
   },
   {
    "uz": "Brauzer ochiladi",
    "ru": "Откроется браузер",
    "en": "A browser opens"
   },
   {
    "uz": "Hech narsa bo'lmaydi",
    "ru": "Ничего не будет",
    "en": "Nothing happens"
   }
  ],
  "askDone": {
   "uz": "Topishmoq: ro'yxatdan o'tsangiz, sayt GitHub saytiga o'zi chiqadimi?",
   "ru": "Загадка: после регистрации сайт сам появится на GitHub?",
   "en": "Riddle: once you sign up, does the site appear on GitHub by itself?"
  }
 },
 "s1": {
  "steps": [
   {
    "uz": "Bu GitHub sayti. Hisobni o'n uch yoshdan ochish mumkin. Undan kichik bo'lsangiz, ota-onangiz yoki ustozingiz bilan oching.",
    "ru": "Это сайт GitHub. Аккаунт можно завести с тринадцати лет. Если ты младше — заведи вместе с родителями или учителем.",
    "en": "This is GitHub. You can open an account from age thirteen. If you’re younger, open it with a parent or teacher."
   },
   {
    "uz": "Yangi repozitoriy uchun New tugmasini bosamiz va nomini yozamiz: sayt.",
    "ru": "Для нового репозитория нажимаем New и пишем имя: sayt.",
    "en": "For a new repository we tap New and type the name: sayt."
   },
   {
    "uz": "Public, ya'ni ochiq: uni hamma ko'radi, shuning uchun papkada parol va shaxsiy fayllar bo'lmasin. README, ya'ni loyiha haqidagi faylni qo'shmaymiz.",
    "ru": "Public — открытый: его увидят все, поэтому в папке не должно быть паролей и личных файлов. README, файл о проекте, не добавляем.",
    "en": "Public means open: everyone will see it, so keep passwords and personal files out of the folder. We don’t add a README, a file about the project."
   },
   {
    "uz": "Repozitoriy bo'm-bo'sh. GitHub uning manzilini va tayyor buyruqlarni ko'rsatyapti. Endi fayllarni kompyuterdan o'zimiz yuborishimiz kerak.",
    "ru": "Репозиторий пустой. GitHub показывает его адрес и готовые команды. Теперь файлы нужно отправить с компьютера самим.",
    "en": "The repository is empty. GitHub shows its address and ready-made commands. Now we have to send the files from the computer ourselves."
   }
  ],
  "help": [
   {
    "uz": "Yangi repozitoriyning manziliga qarang.",
    "ru": "Смотри на адрес нового репозитория.",
    "en": "Look at the new repository’s address."
   },
   {
    "uz": "GitHub saytida bo'sh repozitoriy yaratiladi, fayllar esa buyruq bilan yuboriladi.",
    "ru": "На GitHub создают пустой репозиторий, а файлы отправляют командой.",
    "en": "On GitHub you create an empty repository, and you send the files with a command."
   },
   {
    "uz": "Saqlash kamerasidagi qutiga o'xshaydi: oldin quti raqamini olasiz, keyin narsalarni solasiz.",
    "ru": "Как ячейка в камере хранения: сначала получаешь номер, потом кладёшь вещи.",
    "en": "Like a locker: first you get its number, then you put your things in."
   }
  ]
 },
 "s2": {
  "say": {
   "uz": "Endi o'zingiz: GitHub saytida sayt degan repozitoriy yarating. Ko'rsatkich qayerni bosishni ko'rsatadi.",
   "ru": "Теперь твоя очередь: создай на GitHub репозиторий sayt. Указатель покажет, куда нажать.",
   "en": "Now on your own: create a repository called sayt on GitHub. The pointer will show you where to tap."
  },
  "why": {
   "spaces": {
    "uz": "Nomda bo'sh joy bo'lmasin: GitHub ularni chiziqchaga almashtiradi. Bitta so'z yozing: sayt.",
    "ru": "В имени не должно быть пробелов: GitHub заменит их дефисами. Напиши одно слово: sayt.",
    "en": "No spaces in the name: GitHub replaces them with hyphens. Type one word: sayt."
   },
   "cyr": {
    "uz": "Nomni lotin harflari bilan yozing.",
    "ru": "Пиши имя латиницей.",
    "en": "Write the name in Latin letters."
   }
  },
  "right": {
   "uz": "Tayyor! Repozitoriy yaratildi, manzili ham bor.",
   "ru": "Готово! Репозиторий создан, и адрес есть.",
   "en": "Done! The repository is created, and it has an address."
  }
 },
 "s3": {
  "steps": [
   {
    "uz": "Avval Gitga GitHub manzilini aytamiz: git remote add origin va manzil. Remote, ya'ni uzoqdagi nusxa, origin esa uning qisqa nomi.",
    "ru": "Сначала скажем Git адрес GitHub: git remote add origin и адрес. Remote — удалённая копия, а origin — её короткое имя.",
    "en": "First we tell Git the GitHub address: git remote add origin and the address. A remote is a copy far away, and origin is its short name."
   },
   {
    "uz": "Endi yuboramiz: git push, minus u, origin, main. Push, ya'ni yuborish degani. Birinchi marta VS Code GitHub saytiga kirishni so'raydi. Brauzerda ruxsat beramiz. Parolni terminalga yozmaymiz: bu usul ikki ming yigirma birinchi yildan beri ishlamaydi.",
    "ru": "Теперь отправляем: git push, минус u, origin, main. Push — значит «отправить». В первый раз VS Code попросит войти в GitHub. Разрешаем в браузере. Пароль в терминал не пишем: так не работает с 2021 года.",
    "en": "Now we send it: git push, minus u, origin, main. Push means send. The first time, VS Code asks you to sign in to GitHub. We allow it in the browser. We don’t type a password into the terminal: that hasn’t worked since 2021."
   },
   {
    "uz": "Qarang! Doirachalar uchib, GitHub tomonga o'tdi. Sahifani yangilaymiz: fayllar ham, to'rtta commit ham o'sha yerda.",
    "ru": "Смотри! Кружки улетели на сторону GitHub. Обновляем страницу: и файлы, и все четыре кружка на месте.",
    "en": "Look! The circles flew over to GitHub. We refresh the page: the files and all four commits are there."
   },
   {
    "uz": "Commit ostidagi pochta hammaga ko'rinadi. Shuning uchun GitHub bergan yashirin pochtani yozamiz: u Settings, Emails bo'limida turadi.",
    "ru": "Почта под commit видна всем. Поэтому записываем скрытую почту от GitHub: она в разделе Settings, Emails.",
    "en": "The email under a commit is visible to everyone. So we set the hidden email GitHub gives us: it’s in Settings, Emails."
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
    "uz": "Unday emas: push faqat saqlangan versiyalarni yuboradi. Commit qilinmagan o'zgarish kompyuterda qoladi.",
    "ru": "Не так: push отправляет только commit. Несохранённая правка остаётся на компьютере.",
    "en": "Not quite: push only sends commits. An uncommitted change stays on the computer."
   },
   "R2": {
    "uz": "Oz qoldi! Minus u bir marta yetadi: Git manzilni eslab qoladi. Keyin shunchaki git push.",
    "ru": "Почти! Минус u нужен один раз: Git запоминает адрес. Дальше просто git push.",
    "en": "Almost! Minus u is needed once: Git remembers the address. After that, just git push."
   },
   "R3": {
    "uz": "Unday emas: origin GitHub manzilining qisqa nomi.",
    "ru": "Не так: origin — короткое имя адреса GitHub.",
    "en": "Not quite: origin is the short name of the GitHub address."
   }
  },
  "hints": {
   "R1": [
    {
     "uz": "push faqat commit'larni yuboradi. Bu o'zgarish commit qilinganmi?",
     "ru": "push отправляет только commit. А эта правка сохранена в commit?",
     "en": "push sends only commits. Is this change in a commit?"
    }
   ],
   "R2": [
    {
     "uz": "-u qayerga yuborishni eslab qolgan.",
     "ru": "-u уже запомнил, куда отправлять.",
     "en": "-u has already remembered where to send."
    }
   ],
   "R3": [
    {
     "uz": "git remote add origin'dan keyin nima yozgan edik?",
     "ru": "Что мы писали после git remote add origin?",
     "en": "What did we type after git remote add origin?"
    }
   ]
  }
 },
 "s5": {
  "ask": {
   "R2": {
    "uz": "Saytni GitHub saytiga yuboring",
    "ru": "Отправь сайт на GitHub",
    "en": "Send the site to GitHub"
   },
   "R1": {
    "uz": "Gitga GitHub manzilini eslab qoldiring",
    "ru": "Пусть Git запомнит адрес GitHub",
    "en": "Make Git remember the GitHub address"
   }
  },
  "why": {
   "noAdd": {
    "uz": "remote so'zidan keyin add kerak.",
    "ru": "После remote нужно слово add.",
    "en": "You need the word add after remote."
   },
   "remoteExists": {
    "uz": "origin allaqachon bor ekan. Uni qayta qo'shish shart emas, endi push qiling.",
    "ru": "origin уже есть. Добавлять снова не нужно, теперь делай push.",
    "en": "origin already exists. No need to add it again; now push."
   },
   "badUrl": {
    "uz": "GitHub bunday repozitoriyni topmadi. Manzilni nusxalash tugmasi bilan oling.",
    "ru": "GitHub не нашёл такой репозиторий. Возьми адрес кнопкой «Копировать».",
    "en": "GitHub couldn’t find that repository. Get the address with the Copy button."
   },
   "master": {
    "uz": "Bizda branch nomi main, master emas.",
    "ru": "У нас ветка называется main, а не master.",
    "en": "Our branch is called main, not master."
   },
   "noOrigin": {
    "uz": "Qayerga yuborishni yozing: origin, keyin branch nomi.",
    "ru": "Напиши, куда отправлять: origin, потом имя ветки.",
    "en": "Say where to send it: origin, then the branch name."
   },
   "password": {
    "uz": "Parol terminalda ishlamaydi. Kirish VS Code ochgan brauzer orqali bo'ladi.",
    "ru": "Пароль в терминале не работает. Вход — через браузер, который откроет VS Code.",
    "en": "A password doesn’t work in the terminal. You sign in through the browser VS Code opens."
   }
  },
  "right": {
   "uz": "Barakalla! Sayt fayllari endi GitHub saytida.",
   "ru": "Молодец! Файлы сайта теперь на GitHub.",
   "en": "Well done! The site files are now on GitHub."
  }
 },
 "s6": {
  "say": {
   "uz": "Saytga rasm qo'shdim. Uni GitHub saytiga ham yuboraylik. Qatorlarni tartibga qo'ying.",
   "ru": "Я добавил на сайт фото. Отправим его и на GitHub. Расставь строки по порядку.",
   "en": "I added a photo to the site. Let’s send it to GitHub too. Put the lines in order."
  },
  "why": {
   "pushFirst": {
    "uz": "push saqlashdan oldin ishladi: yuboradigan yangi versiya yo'q edi.",
    "ru": "push сработал до сохранения: новой версии ещё не было.",
    "en": "push ran before saving: there was no new version to send."
   },
   "commitBeforeAdd": {
    "uz": "commit tayyorlov qutisi bo'sh paytda ishladi.",
    "ru": "commit сработал при пустой подготовке.",
    "en": "commit ran while staging was empty."
   }
  },
  "hints": [
   {
    "uz": "push commit'ni yuboradi. Demak, oldin u paydo bo'lishi kerak.",
    "ru": "push отправляет commit. Значит, сначала он должен появиться.",
    "en": "push sends a commit. So the commit has to appear first."
   },
   {
    "uz": "O'zgarish, add, commit, push.",
    "ru": "Правка, add, commit, push.",
    "en": "The change, add, commit, push."
   }
  ]
 },
 "s7": {
  "say": {
   "uz": "Men ham yubormoqchi bo'ldim, lekin GitHub saytida hech narsa chiqmadi. Qaysi qator aybdor? Bosib, tuzating.",
   "ru": "Я тоже пытался отправить, но на GitHub ничего не появилось. Какая строка виновата? Нажми и исправь.",
   "en": "I tried to send it too, but nothing showed up on GitHub. Which line is to blame? Tap it and fix it."
  },
  "why": {
   "R1": {
    "uz": "Git hali GitHub manzilini bilmaydi. Oldin manzilni qo'shish kerak.",
    "ru": "Git ещё не знает адрес GitHub. Сначала добавь адрес.",
    "en": "Git doesn’t know the GitHub address yet. Add the address first."
   },
   "R2": {
    "uz": "Manzil origin emas, boshqa nom bilan saqlanibdi: harf tushib qolgan.",
    "ru": "Адрес сохранили не как origin: в имени пропала буква.",
    "en": "The address was saved under the wrong name: a letter is missing."
   },
   "R3": {
    "uz": "Branch nomi main bo'lishi kerak.",
    "ru": "Имя ветки должно быть main.",
    "en": "The branch name should be main."
   }
  }
 },
 "s8": {
  "say": {
   "uz": "Endi o'zingiz: pastdagi tugmalardan birini bosing, masalan Yangilik qo'shish: u index.html fayliga yangi bo'lim yozadi. Keyin uni saqlang va GitHub saytiga yuboring. Oxirida sahifani tekshiring.",
   "ru": "Теперь твоя очередь: нажми одну из кнопок внизу, например «Добавить новость»: она допишет в index.html новый раздел. Потом сохрани это и отправь на GitHub. В конце проверь страницу.",
   "en": "Now on your own: press one of the buttons below, for example Add news: it writes a new section into index.html. Then save it and send it to GitHub. Finally, check the page."
  },
  "check": [
   {
    "uz": "Commit nom bilan qilindi",
    "ru": "Commit сделан с подписью",
    "en": "Commit made with a message"
   },
   {
    "uz": "Push qilindi",
    "ru": "Push выполнен",
    "en": "Pushed"
   },
   {
    "uz": "GitHub saytida yangi commit nomi ko'rinyapti",
    "ru": "На GitHub видна новая подпись",
    "en": "The new message shows on GitHub"
   }
  ],
  "right": {
   "uz": "Ajoyib! Yangiligingiz endi internetda saqlanib turibdi.",
   "ru": "Отлично! Твоя новинка теперь хранится в интернете.",
   "en": "Great! Your update is now stored on the internet."
  },
  "hints": [
   {
    "uz": "Oldin pastdagi tugmani bosing: faylda yangilik paydo bo'lsin.",
    "ru": "Сначала нажми кнопку внизу: пусть в файле появится новинка.",
    "en": "First press a button below so something new appears in the file."
   },
   {
    "uz": "Keyin add, nomi bilan commit va push.",
    "ru": "Потом add, commit с подписью и push.",
    "en": "Then add, commit with a message, and push."
   }
  ]
 },
 "e2": {
  "say": [
   {
    "uz": "Darsning boshida men ro'yxatdan o'tsam, sayt GitHub saytiga o'zi chiqadi degan edim. Endi bilamiz: unday emas. Oldin manzilni ulaymiz, keyin push bilan o'zimiz yuboramiz.",
    "ru": "В начале урока я думал, что после регистрации сайт сам окажется на GitHub. Теперь знаем: это не так. Сначала подключаем адрес, потом сами отправляем через push.",
    "en": "At the start I thought that after signing up the site would land on GitHub by itself. Now we know it doesn’t. First we connect the address, then we send it ourselves with push."
   },
   {
    "uz": "Demak, kompyuter buzilsa ham, loyiha GitHub saytida turibdi. Lekin do'stlarimiz hali saytni ocha olmaydi: ular faqat fayllarni ko'radi. Saytning havolasi qani? Keyingi darsda!",
    "ru": "Значит, даже если компьютер сломается, проект есть на GitHub. Но друзья пока не могут открыть сам сайт — они видят только файлы. Где ссылка на сайт? На следующем уроке!",
    "en": "So even if the computer breaks, the project is safe on GitHub. But friends can’t open the site yet; they only see the files. Where’s the link to the site? In the next lesson!"
   }
  ],
  "roles": [
   {
    "uz": "GitHub saytida repozitoriy",
    "ru": "GitHub saytida repozitoriy",
    "en": "GitHub saytida repozitoriy",
    "one": true
   },
   {
    "uz": "remote add origin — manzil",
    "ru": "remote add origin — manzil",
    "en": "remote add origin — manzil",
    "one": true
   },
   {
    "uz": "push -u origin main — birinchi marta",
    "ru": "push -u origin main — birinchi marta",
    "en": "push -u origin main — birinchi marta",
    "one": true
   },
   {
    "uz": "keyin — git push",
    "ru": "keyin — git push",
    "en": "keyin — git push",
    "one": true
   }
  ],
  "eyebrow": {
   "uz": "Keyingi dars: GitHub Pages: havola orqali sayt",
   "ru": "Следующий урок: GitHub Pages: сайт по ссылке",
   "en": "Next lesson: GitHub Pages: a site from a link"
  }
 }
};
