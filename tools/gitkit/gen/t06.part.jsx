// Тексты урока 6 — дословно из docs/resheniya-git/urok-06/02-redaktor.md (tools/gitkit/texts.mjs).
const TX = {
 "meta": {
  "uz": "6-dars. Buzilgan faylni qutqaramiz: restore",
  "ru": "Урок 6. Спасаем испорченный файл: restore",
  "en": "Lesson 6. Rescuing a broken file: restore"
 },
 "ui": {
  "next": {
   "uz": "Branch: switch -c va switch main",
   "ru": "Ветки: switch -c и switch main",
   "en": "Branches: switch -c and switch main"
  },
  "again": {
   "uz": "Qaytadan",
   "ru": "Заново",
   "en": "Start again"
  }
 },
 "h2": {
  "say": [
   {
    "uz": "Saytim hali ham oppoq: stil ulanadigan qator o'chib ketgan. Faylni tiklaydigan buyruq bor: git restore. Men yozdim. Nima bo'ladi deb o'ylaysiz?",
    "ru": "Мой сайт всё ещё белый: строка, подключающая стили, удалена. Есть команда, которая восстанавливает файл: git restore. Я написал. Как думаешь, что будет?",
    "en": "My site is still white: the line that links the styles was deleted. There’s a command that restores a file: git restore. I typed it. What do you think will happen?"
   },
   {
    "uz": "Sayt yana rangli! Lekin men qo'rqyapman: restore Tarixni ham o'chirgandir, oxirgi doiracha yo'qolgandir. Shundaymi? Javobini dars oxirida topamiz.",
    "ru": "Сайт снова цветной! Но я боюсь: restore, наверное, стёр и историю — последний кружок пропал. Так? Ответ найдём в конце урока.",
    "en": "The site has colour again! But I’m worried: restore probably erased the history too, and the last circle is gone. Is that right? We’ll find out at the end of the lesson."
   }
  ],
  "opts": [
   {
    "uz": "Fayl oxirgi commitdagidek bo'ladi",
    "ru": "Файл станет как в последнем commit",
    "en": "The file goes back to the last commit"
   },
   {
    "uz": "Fayl papkadan butunlay o'chib ketadi",
    "ru": "Файл совсем удалится из папки",
    "en": "The file is deleted from the folder"
   },
   {
    "uz": "Tarixdagi oxirgi commit yo'qoladi",
    "ru": "Из истории пропадёт последний commit",
    "en": "The last commit disappears from history"
   },
   {
    "uz": "Hech narsa bo'lmaydi, sayt oppoq qoladi",
    "ru": "Ничего не будет, сайт останется белым",
    "en": "Nothing happens; the site stays white"
   }
  ],
  "askDone": {
   "uz": "Topishmoq: restore Tarixni o'chiradimi?",
   "ru": "Загадка: restore стирает историю?",
   "en": "Riddle: does restore erase the history?"
  }
 },
 "s1": {
  "steps": [
   {
    "uz": "git restore faylni tiklaydi. Qarang: oxirgi doirachadan faylning nusxasi uchib chiqib, joyiga o'tirdi.",
    "ru": "git restore восстанавливает файл. Смотри: из последнего кружка вылетела копия файла и встала на место.",
    "en": "git restore restores the file. Look: a copy of the file flew out of the last circle and dropped into place."
   },
   {
    "uz": "Sayt yana chiroyli. git status esa hammasi saqlanganini aytyapti.",
    "ru": "Сайт снова красивый. А git status говорит, что всё сохранено.",
    "en": "The site looks good again. And git status says everything is saved."
   },
   {
    "uz": "Endi Tarixga qarang. Doirachalar o'sha-o'sha, to'rttasi ham joyida. restore faqat faylni oxirgi saqlangan holatga qaytardi.",
    "ru": "Теперь посмотри на историю. Кружки те же, все четыре на месте. restore только вернул файл к последнему сохранению.",
    "en": "Now look at the history. The circles are the same; all four are still there. restore only took the file back to the last save."
   }
  ],
  "help": [
   {
    "uz": "Faylga va Tarix doirachalariga qarang: nima o'zgardi, nima o'zgarmadi?",
    "ru": "Смотри на файл и на кружки истории: что изменилось, а что нет?",
    "en": "Look at the file and the history circles: what changed and what didn’t?"
   },
   {
    "uz": "restore qizil faylni oxirgi commitdan oladi. Tarix joyida qoladi.",
    "ru": "restore берёт красный файл из последнего commit. История остаётся.",
    "en": "restore takes a red file from the last commit. The history stays."
   },
   {
    "uz": "O'yinda oxirgi saqlangan joydan qayta boshlashga o'xshaydi.",
    "ru": "Как в игре загрузить последнее сохранение.",
    "en": "Like loading your last save in a game."
   }
  ]
 },
 "s2": {
  "say": {
   "uz": "Qani, o'ylab ko'ring.",
   "ru": "Ну-ка, подумай.",
   "en": "Go on, think."
  },
  "no": {
   "R1": {
    "uz": "Unday emas: restore Tarixga tegmaydi. Doirachalar o'sha to'rttasi.",
    "ru": "Не так: restore историю не трогает. Кружков те же четыре.",
    "en": "Not quite: restore doesn’t touch the history. It’s the same four circles."
   },
   "R2": {
    "uz": "Oz qoldi! restore butun faylni qaytaradi. Saqlanmagan hamma narsa, yaxshisi ham, yo'qoladi.",
    "ru": "Почти! restore возвращает весь файл. Всё несохранённое пропадёт, и хорошее тоже.",
    "en": "Almost! restore brings back the whole file. Everything unsaved is lost, the good parts too."
   },
   "R3": {
    "uz": "Unday emas: fayl o'zgarmagan bo'lsa, tiklaydigan narsa ham yo'q.",
    "ru": "Не так: если файл не менялся, восстанавливать нечего.",
    "en": "Not quite: if the file didn’t change, there’s nothing to restore."
   }
  },
  "twin": {
   "uz": "Boshqa fayldagi o'zgarish joyida qoladi: restore faqat ko'rsatilgan faylni tiklaydi.",
   "ru": "Изменение в другом файле останется: restore восстанавливает только указанный файл.",
   "en": "The change in the other file stays: restore only restores the file you name."
  },
  "hints": {
   "R1": [
    {
     "uz": "restore faylni o'zgartiradi. Tarixga tegadimi?",
     "ru": "restore меняет файл. А историю он трогает?",
     "en": "restore changes the file. Does it touch the history?"
    }
   ],
   "R2": [
    {
     "uz": "restore faylni butunlay oxirgi commit holatiga qaytaradi.",
     "ru": "restore возвращает весь файл к последнему commit.",
     "en": "restore brings the whole file back to the last commit."
    }
   ],
   "R2t": [
    {
     "uz": "Buyruqda qaysi fayl nomi yozilgan?",
     "ru": "Имя какого файла написано в команде?",
     "en": "Which file name is in the command?"
    }
   ],
   "R3": [
    {
     "uz": "Fayl oxirgi commit'dan beri o'zgarganmi?",
     "ru": "Менялся ли файл после последнего commit?",
     "en": "Has the file changed since the last commit?"
    }
   ]
  }
 },
 "s3": {
  "ask": {
   "R2": {
    "uz": "Ikkala faylni ham tiklang",
    "ru": "Восстанови оба файла",
    "en": "Restore both files"
   },
   "R1": {
    "uz": "index.html faylini avvalgi holiga qaytaring",
    "ru": "Верни index.html как было",
    "en": "Get index.html back to how it was"
   }
  },
  "why": {
   "noPath": {
    "uz": "restore qaysi faylni tiklashni bilmadi. Fayl nomini yoki nuqta yozing.",
    "ru": "restore не знает, какой файл восстановить. Напиши имя файла или точку.",
    "en": "restore doesn’t know which file to restore. Write a file name or a dot."
   },
   "pathspec": {
    "uz": "Bunday fayl yo'q. Nomini status javobidan tekshiring.",
    "ru": "Такого файла нет. Сверь имя с ответом status.",
    "en": "There’s no such file. Check the name against the status answer."
   },
   "oldWay": {
    "uz": "Bu ham ishlaydi, bu eski usul. Hozir buning uchun restore bor.",
    "ru": "Это тоже сработает, это старый способ. Сейчас для этого есть restore.",
    "en": "That works too; it’s the old way. Now there’s restore for this."
   },
   "reset": {
    "uz": "Bu boshqa buyruq. Faylni tiklash uchun restore kerak.",
    "ru": "Это другая команда. Чтобы восстановить файл, нужен restore.",
    "en": "That’s a different command. To restore a file, you need restore."
   }
  },
  "right": {
   "uz": "Barakalla! Fayl bir zumda tiklandi.",
   "ru": "Молодец! Файл восстановлен за секунду.",
   "en": "Well done! The file is restored in a second."
  }
 },
 "s4": {
  "steps": [
   {
    "uz": "Eslab qoling: restore saqlanmagan o'zgarishni butunlay o'chiradi. Shuning uchun oldin status va diff bilan tekshiramiz.",
    "ru": "Запомни: restore стирает несохранённые правки навсегда. Поэтому сначала проверяем status и diff.",
    "en": "Remember: restore erases unsaved changes for good. So we check status and diff first."
   },
   {
    "uz": "Boshqa holat: buzuq fayl add qilingan, u yashil. restore hech narsani qaytarmadi.",
    "ru": "Другой случай: сломанный файл уже в add, он зелёный. restore ничего не вернул.",
    "en": "Another case: the broken file was already added, it's green. restore brought nothing back."
   },
   {
    "uz": "Oldin uni qutidan chiqaramiz: git restore, minus minus staged. Fayl yana qizil. Endi oddiy restore uni tiklaydi.",
    "ru": "Сначала вынем его из подготовки: git restore, минус минус staged. Файл снова красный. Теперь обычный restore его восстановит.",
    "en": "First we take it out of staging: git restore, minus minus staged. The file is red again. Now a plain restore brings it back."
   }
  ]
 },
 "s5": {
  "say": {
   "uz": "Har bir holatda nima qilish kerak? To'g'ri yo'lni tanlang.",
   "ru": "Что делать в каждом случае? Выбери правильный путь.",
   "en": "What should you do in each case? Choose the right path."
  },
  "no": {
   "R1": {
    "uz": "Unday emas: buzuq faylni saqlab qo'yish kerak emas. Uni restore bilan tiklaymiz.",
    "ru": "Не так: сломанный файл сохранять не надо. Его восстанавливают через restore.",
    "en": "Not quite: you don’t save a broken file. You restore it with restore."
   },
   "R2": {
    "uz": "Oz qoldi! Yaxshi o'zgarishni tiklasangiz, u yo'qoladi. Uni saqlash kerak: add va commit.",
    "ru": "Почти! Если восстановить хорошую правку, она пропадёт. Её нужно сохранить: add и commit.",
    "en": "Almost! If you restore a good change, it’s lost. Save it instead: add and commit."
   },
   "R3": {
    "uz": "Hechqisi yo'q! Fayl tayyorlov qutisida. Oldin minus minus staged bilan chiqaring, keyin tiklang.",
    "ru": "Почти! Файл в подготовке. Сначала вынь его через минус минус staged, потом восстанови.",
    "en": "Almost! The file is staged. First take it out with minus minus staged, then restore it."
   }
  },
  "hints": {
   "R1": [
    {
     "uz": "O'zgarish yomon va saqlanmagan. Faylni qaysi buyruq qaytaradi?",
     "ru": "Правка плохая и не сохранена. Какая команда возвращает файл?",
     "en": "The change is bad and not saved. Which command brings the file back?"
    }
   ],
   "R2": [
    {
     "uz": "Bu o'zgarish yaxshi. Uni bekor qilamizmi yoki saqlaymizmi?",
     "ru": "Эта правка хорошая. Отменяем её или сохраняем?",
     "en": "This change is good. Do we undo it or save it?"
    }
   ],
   "R3": [
    {
     "uz": "Buzuq fayl qutiga tushib bo'lgan. Uni oldin u yerdan chiqarish kerak.",
     "ru": "Сломанный файл уже в коробке. Сначала его надо оттуда достать.",
     "en": "The broken file is already in the box. First take it out of there."
    }
   ]
  }
 },
 "s6": {
  "say": {
   "uz": "Men ham tiklamoqchi bo'ldim, lekin chiqmadi. Qaysi qator? Bosib, tuzating.",
   "ru": "Я тоже хотел восстановить, но не вышло. Какая строка? Нажми и исправь.",
   "en": "I tried to restore too, but it didn’t work. Which line? Tap it and fix it."
  },
  "why": {
   "R1": {
    "uz": "Qaysi faylni tiklash kerakligi yozilmagan.",
    "ru": "Не написано, какой файл восстановить.",
    "en": "It doesn’t say which file to restore."
   },
   "R2": {
    "uz": "Fayl nomida harf tushib qolibdi.",
    "ru": "В имени файла пропала буква.",
    "en": "A letter is missing from the file name."
   },
   "R3": {
    "uz": "Buzilgan fayl index.html, bu yerda esa boshqa fayl tiklanyapti.",
    "ru": "Сломан index.html, а здесь восстанавливают другой файл.",
    "en": "index.html is the broken one, but this restores a different file."
   }
  }
 },
 "s7": {
  "say": {
   "uz": "Qutqaruv operatsiyasi! index.html'da menyu yo'qolgan, style.css'da esa tugma rangi yangi va chiroyli. Oldin yomonini tiklang, keyin yaxshisini saqlang.",
   "ru": "Спасательная операция! В index.html пропало меню, а в style.css новый красивый цвет кнопки. Сначала восстанови плохое, потом сохрани хорошее.",
   "en": "A rescue mission! In index.html the menu is gone, and in style.css the button has a nice new colour. First restore the bad, then save the good."
  },
  "check": [
   {
    "uz": "index.html tiklandi",
    "ru": "index.html восстановлен",
    "en": "index.html restored"
   },
   {
    "uz": "Yangi rang commit bilan saqlandi",
    "ru": "Новый цвет сохранён в commit",
    "en": "The new colour is saved in a commit"
   },
   {
    "uz": "Status: hammasi saqlangan",
    "ru": "Status: всё сохранено",
    "en": "Status: everything saved"
   }
  ],
  "why": {
   "lostGood": {
    "uz": "Hechqisi yo'q, bu mashq! Nuqta bilan hamma fayl tiklandi, yaxshi rang ham ketdi. «Qaytadan» tugmasini bosing va faqat index.html faylini tiklang.",
    "ru": "Ничего, это тренировка! С точкой восстановились все файлы, и хороший цвет пропал. Нажми «Заново» и восстанови только index.html.",
    "en": "No problem, it’s practice! The dot restored every file, so the good colour is gone too. Tap Start again and restore only index.html."
   },
   "savedBad": {
    "uz": "Oz qoldi! Buzuq menyu ham versiyaga kirib qoldi. index.html faylini tiklang va yangi commit qiling.",
    "ru": "Почти! Сломанное меню тоже попало в версию. Восстанови index.html и сделай новый commit.",
    "en": "Almost! The broken menu got into the version too. Restore index.html and make a new commit."
   }
  },
  "right": {
   "uz": "Ajoyib! Yaxshisi saqlandi, yomoni tiklandi. Haqiqiy dasturchidek ishladingiz.",
   "ru": "Отлично! Хорошее сохранено, плохое восстановлено. Это работа настоящего программиста.",
   "en": "Great! The good is saved and the bad is restored. You worked like a real programmer."
  },
  "hints": [
   {
    "uz": "Qaysi fayl buzilgan, qaysi biri yaxshilangan? Ularni alohida ko'ring.",
    "ru": "Какой файл сломан, а какой стал лучше? Разбирай их по отдельности.",
    "en": "Which file is broken and which got better? Handle them separately."
   },
   {
    "uz": "Oldin index.html uchun restore, keyin style.css uchun add va commit.",
    "ru": "Сначала restore для index.html, потом add и commit для style.css.",
    "en": "First restore for index.html, then add and commit for style.css."
   }
  ]
 },
 "s8": {
  "say": {
   "uz": "Qani, o'zingizni sinab ko'ring: gap to'g'rimi yoki yo'q?",
   "ru": "Ну-ка, проверь себя: верно или нет?",
   "en": "Let’s test yourself: true or false?"
  },
  "items": [
   {
    "uz": "restore Tarixni o'chiradi",
    "ru": "restore стирает историю",
    "en": "restore erases the history",
    "mark": false
   },
   {
    "uz": "restore saqlanmagan o'zgarishni butunlay yo'qotadi",
    "ru": "restore навсегда стирает несохранённые правки",
    "en": "restore erases unsaved changes for good",
    "mark": true
   },
   {
    "uz": "restore qizil, add qilinmagan faylni oxirgi commitdagi holatga qaytaradi",
    "ru": "restore возвращает красный, не добавленный файл к последнему commit",
    "en": "restore takes a red, not added file back to the last commit",
    "mark": true
   },
   {
    "uz": "Tiklangan fayl yashil bo'ladi",
    "ru": "Восстановленный файл становится зелёным",
    "en": "A restored file turns green",
    "mark": false
   },
   {
    "uz": "Tiklashdan oldin diff bilan qarash foydali",
    "ru": "Перед восстановлением полезно посмотреть diff",
    "en": "It helps to check diff before restoring",
    "mark": true
   }
  ]
 },
 "e2": {
  "say": [
   {
    "uz": "Darsning boshida men restore Tarixni o'chiradi deb qo'rqqan edim. Endi bilamiz: unday emas. Doirachalar joyida qoldi, restore faqat faylni oxirgi saqlangan holatiga qaytardi.",
    "ru": "В начале урока я боялся, что restore сотрёт историю. Теперь знаем: это не так. Кружки остались на месте, restore только вернул файл к последнему сохранению.",
    "en": "At the start I was afraid restore would erase the history. Now we know it doesn’t. The circles stayed put; restore only took the file back to its last save."
   },
   {
    "uz": "Demak, yaxshisini saqlaymiz, yomonini tiklaymiz, oldin esa diff bilan qaraymiz. Endi bir savol: ishlab turgan saytga umuman tegmasdan, yangi dizaynni sinab ko'rsa bo'ladimi? Keyingi darsda!",
    "ru": "Итак: хорошее сохраняем, плохое восстанавливаем, а сначала смотрим diff. А теперь вопрос: можно ли попробовать новый дизайн, вообще не трогая рабочий сайт? На следующем уроке!",
    "en": "So: save the good, restore the bad, and check diff first. Now a question: can you try a new design without touching the working site at all? In the next lesson!"
   }
  ],
  "roles": [
   {
    "uz": "restore fayl — tiklaydi",
    "ru": "restore fayl — tiklaydi",
    "en": "restore fayl — tiklaydi",
    "one": true
   },
   {
    "uz": "restore . — hammasini",
    "ru": "restore . — hammasini",
    "en": "restore . — hammasini",
    "one": true
   },
   {
    "uz": "oldin diff",
    "ru": "oldin diff",
    "en": "oldin diff",
    "one": true
   },
   {
    "uz": "--staged — qutidan chiqaradi",
    "ru": "--staged — qutidan chiqaradi",
    "en": "--staged — qutidan chiqaradi",
    "one": true
   }
  ],
  "eyebrow": {
   "uz": "Keyingi dars: Branch: switch -c va switch main",
   "ru": "Следующий урок: Ветки: switch -c и switch main",
   "en": "Next lesson: Branches: switch -c and switch main"
  }
 }
};
