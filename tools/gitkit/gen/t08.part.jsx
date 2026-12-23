// Тексты урока 8 — дословно из docs/resheniya-git/urok-08/02-redaktor.md (tools/gitkit/texts.mjs).
const TX = {
 "meta": {
  "uz": "8-dars. Birlashtirish: merge",
  "ru": "Урок 8. Сливаем ветки: merge",
  "en": "Lesson 8. Merging branches: merge"
 },
 "ui": {
  "next": {
   "uz": "Konflikt: o'qiymiz va hal qilamiz",
   "ru": "Конфликт: прочитать и решить",
   "en": "Conflict: read it and resolve it"
  }
 },
 "h2": {
  "say": [
   {
    "uz": "Tungi dizayn tayyor! Uni ishlab turgan saytga o'tkazish uchun git merge buyrug'i bor. Men dizayn ustida turib, git merge dizayn deb yozdim. Nima bo'ladi deb o'ylaysiz?",
    "ru": "Тёмный дизайн готов! Чтобы перенести его на рабочий сайт, есть команда git merge. Я, стоя на dizayn, написал git merge dizayn. Как думаешь, что будет?",
    "en": "The dark design is ready! To move it onto the working site there’s a git merge command. Standing on dizayn, I typed git merge dizayn. What do you think will happen?"
   },
   {
    "uz": "Git hammasi allaqachon bor deyapti. Lekin main hali ham yorug'-ku! Men baribir shunday o'ylayman: merge qayerda yozilsa ham, dizayn main ustiga o'tishi kerak. Nimaga o'tmadi? Javobini dars oxirida topamiz.",
    "ru": "Git говорит, что всё уже есть. Но main-то всё ещё светлый! А я думаю: где бы ни написать merge, dizayn должен перейти на main. Почему не перешёл? Ответ найдём в конце урока.",
    "en": "Git says it’s already up to date. But main is still light! I still think: wherever you type merge, dizayn should move onto main. So why didn’t it? We’ll find out at the end of the lesson."
   }
  ],
  "opts": [
   {
    "uz": "main ham qora bo'ladi",
    "ru": "main тоже станет тёмным",
    "en": "main turns dark too"
   },
   {
    "uz": "Git: hammasi allaqachon bor",
    "ru": "Git: всё уже есть (Already up to date)",
    "en": "Git: Already up to date"
   },
   {
    "uz": "dizayn branchi o'chib ketadi",
    "ru": "Ветка dizayn удалится",
    "en": "The dizayn branch is deleted"
   },
   {
    "uz": "Qizil xato xabari chiqadi",
    "ru": "Появится красное сообщение об ошибке",
    "en": "A red error message appears"
   }
  ],
  "askDone": {
   "uz": "Topishmoq: merge qayerda yozilsa ham ishlaydimi?",
   "ru": "Загадка: merge работает, где его ни напиши?",
   "en": "Riddle: does merge work wherever you type it?"
  }
 },
 "s1": {
  "steps": [
   {
    "uz": "Oldin qabul qiladigan branch ustiga o'tamiz: git switch main. Sayt hali yorug'.",
    "ru": "Сначала встаём на ветку, которая принимает: git switch main. Сайт пока светлый.",
    "en": "First we switch to the branch that receives: git switch main. The site is still light."
   },
   {
    "uz": "Endi git merge dizayn. Merge, ya'ni ikki branchni birlashtirish degani. Qarang: main yorlig'i oldinga surilib, dizayn doirachasiga yetdi. Sayt qora bo'ldi!",
    "ru": "Теперь git merge dizayn. Merge — это слияние двух веток. Смотри: ярлык main проехал вперёд до кружка dizayn. Сайт стал тёмным!",
    "en": "Now git merge dizayn. Merge means joining two branches. Look: the main label slid forward to the dizayn circle. The site turned dark!"
   },
   {
    "uz": "git log tekshiramiz: Dark theme eng tepada, yonida main ham, dizayn ham. Ikkalasi endi bitta joyda.",
    "ru": "Проверим git log: Dark theme сверху, рядом и main, и dizayn. Обе теперь в одном месте.",
    "en": "Let’s check git log: Dark theme is at the top, with both main and dizayn next to it. Both are now in the same place."
   }
  ],
  "help": [
   {
    "uz": "main yorlig'iga qarang: u qayerga surildi?",
    "ru": "Смотри на ярлык main: куда он переехал?",
    "en": "Look at the main label: where did it move?"
   },
   {
    "uz": "merge boshqa branch ustidagi o'zgarishlarni hozirgi branch ustiga olib keladi.",
    "ru": "merge приносит изменения другой ветки в текущую.",
    "en": "merge brings another branch’s changes into the current one."
   },
   {
    "uz": "Muvaffaqiyatli qoralamani oqqa ko'chirishga o'xshaydi.",
    "ru": "Как переписать удачный черновик в чистовик.",
    "en": "Like copying a good draft into the clean copy."
   }
  ]
 },
 "s2": {
  "steps": [
   {
    "uz": "Endi qiyinroq holat. Biz dizayn ustida ishlayotganimizda, main ustiga ham yangi commit qo'shildi: sayt pastiga futer.",
    "ru": "Теперь случай посложнее. Пока мы работали на dizayn, на main тоже появился commit: футер внизу сайта.",
    "en": "Now a trickier case. While we worked on dizayn, a new commit landed on main too: a footer at the bottom of the site."
   },
   {
    "uz": "Bu safar Git ikkalasini birlashtiradigan yangi commit yasaydi va nom so'raydi. Minus m bilan yozamiz, shunda muharrir ochilmaydi.",
    "ru": "На этот раз Git делает новый commit, который соединяет обе, и просит подпись. Пишем с минус m, тогда редактор не откроется.",
    "en": "This time Git makes a new commit that joins both, and it asks for a message. We write it with minus m, so the editor doesn’t open."
   },
   {
    "uz": "Mana, yangi doiracha: unga ikkita strelka keladi, biri main tomondan, biri dizayn tomondan. Saytda qora fon ham, futer ham bor.",
    "ru": "Вот новый кружок: к нему идут две стрелки — от main и от dizayn. На сайте и тёмный фон, и футер.",
    "en": "Here’s the new circle: two arrows lead to it, one from main and one from dizayn. The site has both the dark background and the footer."
   }
  ]
 },
 "s3": {
  "say": {
   "uz": "Qani, o'ylab ko'ring.",
   "ru": "Ну-ка, подумай.",
   "en": "Go on, think."
  },
  "no": {
   "R1": {
    "uz": "Unday emas: dizayn ustida turib dizaynni birlashtirsangiz, olib keladigan narsa yo'q.",
    "ru": "Не так: стоя на dizayn, сливать dizayn нечего — приносить нечего.",
    "en": "Not quite: standing on dizayn, there’s nothing to bring in from dizayn."
   },
   "R2": {
    "uz": "Hechqisi yo'q! merge branchni o'chirmaydi. Ikkalasi ham ro'yxatda qoladi.",
    "ru": "Почти! merge ветку не удаляет. Обе остаются в списке.",
    "en": "Almost! merge doesn’t delete the branch. Both stay on the list."
   },
   "R3": {
    "uz": "Unday emas: Git birlashtirilmagan branchni o'chirmaydi. U ishingizni himoya qiladi.",
    "ru": "Не так: Git не удаляет не слитую ветку. Он защищает твою работу.",
    "en": "Not quite: Git won’t delete a branch that hasn’t been merged. It protects your work."
   }
  },
  "hints": {
   "R1": [
    {
     "uz": "merge branchni siz turgan joyga olib keladi. Hozir qayerdasiz?",
     "ru": "merge приносит ветку туда, где ты стоишь. А где ты сейчас?",
     "en": "merge brings a branch to where you are. And where are you now?"
    }
   ],
   "R2": [
    {
     "uz": "merge branchlarni birlashtiradi, lekin o'chirmaydi.",
     "ru": "merge соединяет ветки, но не удаляет их.",
     "en": "merge joins branches but doesn't delete them."
    }
   ],
   "R3": [
    {
     "uz": "Kichik -d faqat birlashtirilgan branchni o'chiradi.",
     "ru": "Маленькая -d удаляет только слитую ветку.",
     "en": "The small -d deletes only a merged branch."
    }
   ]
  }
 },
 "s4": {
  "ask": {
   "R2": {
    "uz": "Tungi dizaynni olib keling",
    "ru": "Принеси тёмный дизайн",
    "en": "Bring in the dark design"
   },
   "R3": {
    "uz": "Keraksiz bo'lgan branchni o'chiring",
    "ru": "Удали ненужную ветку",
    "en": "Delete the branch you no longer need"
   },
   "R1": {
    "uz": "Qabul qiladigan branch ustiga o'ting",
    "ru": "Перейди на ветку, которая принимает",
    "en": "Switch to the branch that receives"
   }
  },
  "why": {
   "mergeHere": {
    "uz": "Siz dizayn ustidasiz. Oldin main ustiga o'ting.",
    "ru": "Ты на dizayn. Сначала перейди на main.",
    "en": "You’re on dizayn. Switch to main first."
   },
   "mergeMain": {
    "uz": "Siz main ustidasiz. Bu yerga boshqa branchni olib kelamiz: dizayn.",
    "ru": "Ты на main. Сюда приносим другую ветку — dizayn.",
    "en": "You’re on main. We bring the other branch here: dizayn."
   },
   "deleteCurrent": {
    "uz": "Hozir turgan branchni o'chirib bo'lmaydi. O'chiradiganimiz dizayn.",
    "ru": "Нельзя удалить ветку, на которой стоишь. Удаляем dizayn.",
    "en": "You can’t delete the branch you’re on. We’re deleting dizayn."
   },
   "notMergeable": {
    "uz": "Bunday branch yo'q. Nomini git branch ro'yxatidan tekshiring.",
    "ru": "Такой ветки нет. Сверь имя по списку git branch.",
    "en": "There’s no such branch. Check the name in the git branch list."
   },
   "noDash": {
    "uz": "d harfi oldida minus kerak.",
    "ru": "Перед d нужен минус.",
    "en": "The d needs a minus in front."
   }
  }
 },
 "s5": {
  "say": {
   "uz": "Katta sarlavha ham yoqdi! Uni main ustiga olib kelib, branchni tozalaymiz. Qatorlarni tartibga qo'ying.",
   "ru": "Большой заголовок тоже понравился! Принесём его на main и уберём ветку. Расставь строки по порядку.",
   "en": "I like the big heading too! Let’s bring it onto main and clean up the branch. Put the lines in order."
  },
  "why": {
   "deleteFirst": {
    "uz": "Branch birlashtirilmasdan oldin o'chirilmoqchi bo'ldi, Git ruxsat bermadi.",
    "ru": "Ветку пытались удалить до слияния — Git не дал.",
    "en": "The branch was deleted before merging, and Git refused."
   },
   "mergeBeforeSwitch": {
    "uz": "merge hali katta-sarlavha ustida turganda yozildi: olib keladigan narsa yo'q.",
    "ru": "merge написали, ещё стоя на katta-sarlavha: приносить нечего.",
    "en": "merge ran while still on katta-sarlavha: nothing to bring in."
   }
  },
  "hints": [
   {
    "uz": "Branchni qabul qilish uchun qayerda turish kerak?",
    "ru": "Где нужно стоять, чтобы принять ветку?",
    "en": "Where do you need to be to receive the branch?"
   },
   {
    "uz": "Oldin main'ga o'tamiz, keyin birlashtiramiz, undan keyin branchni o'chiramiz.",
    "ru": "Сначала перейти на main, потом слить, после этого удалить ветку.",
    "en": "First switch to main, then merge, and after that delete the branch."
   }
  ]
 },
 "s6": {
  "say": {
   "uz": "Men ham birlashtirmoqchi bo'ldim, lekin chiqmadi. Qaysi qator aybdor? Bosib, tuzating.",
   "ru": "Я тоже пытался слить, но не вышло. Какая строка виновата? Нажми и исправь.",
   "en": "I tried to merge too, but it didn’t work. Which line is to blame? Tap it and fix it."
  },
  "why": {
   "R1": {
    "uz": "merge to'g'ri, lekin u dizayn ustida yozildi. Birinchi qator boshqa branchga o'tishi kerak edi.",
    "ru": "merge верный, но его написали на dizayn. Первая строка должна была перейти на другую ветку.",
    "en": "The merge is right, but it was typed on dizayn. The first line should have switched to the other branch."
   },
   "R2": {
    "uz": "Branch nomida harflar o'rni almashib qolibdi.",
    "ru": "В имени ветки буквы поменялись местами.",
    "en": "The letters in the branch name got swapped."
   },
   "R3": {
    "uz": "main o'chirilmaydi: siz uning ustida turibsiz va u asosiy branch.",
    "ru": "main не удалить: ты на ней, и это основная ветка.",
    "en": "You can’t delete main: you’re on it, and it’s the main branch."
   }
  }
 },
 "s7": {
  "say": {
   "uz": "Endi o'zingiz! Siz katta-tugma degan tayyor branch ustidasiz: unda tugma kattaroq. Uni ishlab turgan saytga olib keling va branchni o'chiring.",
   "ru": "Теперь твоя очередь! Ты на готовой ветке katta-tugma: в ней кнопка больше. Принеси её на рабочий сайт и удали ветку.",
   "en": "Now on your own! You’re on a ready branch called katta-tugma: the button is bigger there. Bring it onto the working site and delete the branch."
  },
  "check": [
   {
    "uz": "main ustidasiz",
    "ru": "Ты на main",
    "en": "You’re on main"
   },
   {
    "uz": "Tajriba birlashtirildi",
    "ru": "Эксперимент слит",
    "en": "The experiment is merged"
   },
   {
    "uz": "Branch o'chirildi",
    "ru": "Ветка удалена",
    "en": "The branch is deleted"
   }
  ],
  "right": {
   "uz": "Ajoyib! Tajribangiz endi asosiy saytda.",
   "ru": "Отлично! Твой эксперимент теперь на основном сайте.",
   "en": "Great! Your experiment is now on the main site."
  },
  "hints": [
   {
    "uz": "Siz katta-tugma ustidasiz. Uni esa main qabul qilishi kerak.",
    "ru": "Ты на katta-tugma. А принять её должен main.",
    "en": "You are on katta-tugma. But main has to receive it."
   },
   {
    "uz": "Oldin main'ga o'ting, keyin merge, oxirida branch -d.",
    "ru": "Сначала перейди на main, потом merge, в конце branch -d.",
    "en": "First switch to main, then merge, and branch -d at the end."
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
    "uz": "Birlashtirish uchun qabul qiladigan branch ustida turish kerak",
    "ru": "Сливают, стоя на принимающей ветке",
    "en": "You merge while standing on the receiving branch",
    "mark": true
   },
   {
    "uz": "Birlashtirilgan branch o'zi o'chib ketadi",
    "ru": "Слитая ветка удаляется сама",
    "en": "A merged branch deletes itself",
    "mark": false
   },
   {
    "uz": "Minus d birlashtirilmagan branchni o'chirmaydi",
    "ru": "Минус d не удалит не слитую ветку",
    "en": "Minus d won’t delete an unmerged branch",
    "mark": true
   },
   {
    "uz": "Already up to date — olib keladigan narsa yo'q degani",
    "ru": "Already up to date — значит, приносить нечего",
    "en": "Already up to date means there’s nothing to bring in",
    "mark": true
   }
  ]
 },
 "e2": {
  "say": [
   {
    "uz": "Darsning boshida men merge qayerda yozilsa ham ishlaydi degan edim. Endi bilamiz: unday emas. merge boshqa branchni hozirgi branch ustiga olib keladi. Shuning uchun oldin main ustiga o'tamiz.",
    "ru": "В начале урока я сказал, что merge работает, где его ни напиши. Теперь знаем: это не так. merge приносит другую ветку в текущую. Поэтому сначала встаём на main.",
    "en": "At the start I said merge works wherever you type it. Now we know that’s not true. merge brings another branch into the current one. That’s why we switch to main first."
   },
   {
    "uz": "Demak, switch main, keyin merge, oxirida git branch, minus d. Lekin ikkala branch ham aynan bitta qatorni o'zgartirgan bo'lsa-chi? Git qaysi birini tanlaydi? Keyingi darsda!",
    "ru": "Итак: switch main, потом merge, в конце git branch, минус d. А если обе ветки поменяли одну и ту же строку? Что выберет Git? На следующем уроке!",
    "en": "So: switch main, then merge, and finally git branch, minus d. But what if both branches changed the very same line? Which one will Git choose? In the next lesson!"
   }
  ],
  "roles": [
   {
    "uz": "switch main → merge",
    "ru": "switch main → merge",
    "en": "switch main → merge",
    "one": true
   },
   {
    "uz": "merge — olib keladi",
    "ru": "merge — olib keladi",
    "en": "merge — olib keladi",
    "one": true
   },
   {
    "uz": "ikki strelkali doiracha — birlashtirish",
    "ru": "ikki strelkali doiracha — birlashtirish",
    "en": "ikki strelkali doiracha — birlashtirish",
    "one": true
   },
   {
    "uz": "branch -d — tozalash",
    "ru": "branch -d — tozalash",
    "en": "branch -d — tozalash",
    "one": true
   }
  ],
  "eyebrow": {
   "uz": "Keyingi dars: Konflikt: o'qiymiz va hal qilamiz",
   "ru": "Следующий урок: Конфликт: прочитать и решить",
   "en": "Next lesson: Conflict: read it and resolve it"
  }
 }
};
