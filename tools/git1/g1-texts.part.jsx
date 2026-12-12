// Тексты Урока 1 курса «Git и GitHub» — дословно из решения docs/resheniya-git/urok-01/02-redaktor.md (раздел 3) и
// 03-reshenie.md. Подписи заданий (eyebrow, ask, askDone), которых в решении нет, — короткие, по смыслу экрана.
const M = {
  m1: L3("Sayt ochildi", 'Сайт создан', 'Site created'),
  m2: L3("Menyu qo'shildi", 'Добавлено меню', 'Menu added'),
  m3: L3("Rasm qo'shildi", 'Добавлено фото', 'Photo added'),
  m4: L3("Rang o'zgardi", 'Изменён цвет', 'Colour changed'),
  m5: L3("Tuzatildi", 'Исправлено', 'Fixed'),
  m6: L3("Aloqa bo'limi qo'shildi", 'Добавлен раздел «Контакты»', 'Added the Contact section')
};

const C = {
  s1: {
    eyebrow: L3('Kirish', 'Начало', 'Start'),
    say: [
      L3("Salom! Bu mening saytim. Kecha uni chiroyliroq qilmoqchi bo'ldim: rangini almashtirdim, menyuni sal o'zgartirdim… Voy, qarang! Menyu yo'qolib, rasm ham chiqmay qolibdi.",
        'Привет! Это мой сайт. Вчера я хотел сделать его красивее: поменял цвет, чуть переделал меню… Ой, смотри! Меню пропало, и картинка тоже не показывается.',
        'Hi! This is my site. Yesterday I wanted to make it prettier: I changed the colour, reworked the menu a bit… Oh, look! The menu is gone, and the picture won’t show either.'),
      L3("Lekin qo'rqmang, men nusxalarini saqlab qo'yganman! Papkaga qarang: sayt-final, sayt-final-2 va yana boshqalar. Menyu ishlagan versiya shulardan birida bo'lishi kerak. Qani, nusxalarni bittalab ochib ko'ring.",
        'Но не бойся — я сохранял копии! Посмотри в папку: sayt-final, sayt-final-2 и другие. Версия, где меню работало, должна быть среди них. Давай, открой копии по одной.',
        'But don’t worry, I saved copies! Look in the folder: sayt-final, sayt-final-2 and more. The version where the menu worked must be one of them. Go on, open the copies one by one.'),
      L3("Voy, chalkashib ketdim! Qaysi nusxada nima o'zgarganini nomidan bilib bo'lmas ekan. Baribir men shunday o'ylayman: nusxa qancha ko'p bo'lsa, shuncha xavfsiz. Siz nima deysiz, men haqmanmi? Javobini dars oxirida birga topamiz.",
        'Ой, я запутался! По названию не понять, что в какой копии поменялось. И всё-таки я думаю так: чем больше копий, тем надёжнее. Как думаешь, я прав? Ответ найдём вместе в конце урока.',
        'Oops, I’m lost! You can’t tell from the name what changed in which copy. Still, here’s what I think: the more copies, the safer. What do you think, am I right? We’ll find the answer together at the end of the lesson.')
    ],
    ask: L3("Papkadagi nusxalarni bosib, menyu ham, rasm ham bor versiyani qidiring", 'Открывай копии в папке и ищи версию, где есть и меню, и фото', 'Open the copies in the folder and look for the version with both the menu and the photo'),
    askWait: L3("Kodi saytini kuzating", 'Смотри на сайт Коди', 'Watch Kodi’s site'),
    askDone: L3("Topishmoq: nusxa qancha ko'p bo'lsa, shuncha xavfsizmi?", 'Загадка: чем больше копий, тем надёжнее?', 'Riddle: the more copies, the safer?'),
    files: {
      final: L3("Bu nusxada menyu yo'q.", 'В этой копии нет меню.', 'This copy has no menu.'),
      final2: L3("Menyu bor, lekin rasm eski.", 'Меню есть, но фото старое.', 'The menu is there, but the photo is old.'),
      yangi: L3("Rasm bor, lekin menyu yo'q.", 'Фото есть, а меню нет.', 'The photo is there, but no menu.'),
      rostdan: L3("Bu nusxa bo'm-bo'sh ekan!", 'А эта копия вообще пустая!', 'This copy is completely empty!')
    }
  },
  s2: {
    eyebrow: L3('Vaqt mashinasi', 'Машина времени', 'Time machine'),
    steps: [
      L3("Endi boshqacha qilamiz. Papka bitta: sayt papkasi. Nusxalar o'rniga Git degan dastur ishlaydi. U saytingizning tarixini saqlaydi, xuddi vaqt mashinasidek.",
        'Теперь сделаем по-другому. Папка одна — папка сайта. Вместо копий работает программа Git. Она хранит историю твоего сайта — как машина времени.',
        'Now let’s do it differently. There’s one folder, the site folder. Instead of copies, a program called Git does the work. It keeps your site’s history, like a time machine.'),
      L3("Sayt tayyor bo'lganda, Git uning suratini olib qo'yadi. Bunday surat commit deyiladi. Commit, ya'ni saqlangan versiya degani. Har bir commit o'z nomi bilan saqlanadi: mana, «Sayt ochildi».",
        'Когда сайт готов, Git делает его снимок. Такой снимок называется commit. Commit — это сохранённая версия. Каждый commit хранится со своей подписью: вот, «Сайт создан».',
        'When the site is ready, Git takes a snapshot of it. That snapshot is called a commit. A commit is a saved version. Each commit is kept with its own message: here, “Site created”.'),
      L3("Menyu qo'shdik. Mana, yana bitta commit. Uning nomi: «Menyu qo'shildi». Sezdingizmi? Oldingi doiracha joyida qoldi.",
        'Добавили меню — ещё один commit. Подпись: «Добавлено меню». Заметил? Прежний кружок остался на месте.',
        'We added a menu, so that’s one more commit. Its message: “Menu added”. Did you notice? The earlier circle stayed where it was.'),
      L3("Rangni o'zgartirdik. Bu uchinchi commit. Doirachalar bitta chiziqqa tizilyapti, eskisi chapda, yangisi o'ngda. Bu saytning tarixi.",
        'Поменяли цвет — третий commit. Кружки выстраиваются в одну линию: старые слева, новые справа. Это история сайта.',
        'We changed the colour: the third commit. The circles line up: older on the left, newer on the right. This is the site’s history.'),
      L3("Eng qizig'i shu: istalgan doirachaga qaytish mumkin. Mana, birinchi versiya, xuddi o'sha kundagidek. Hech narsa yo'qolmagan!",
        'А самое интересное: можно вернуться к любому кружку. Вот первая версия — точно такая, как в тот день. Ничего не пропало!',
        'And here’s the best part: you can go back to any circle. Here’s the first version, exactly as it was that day. Nothing is lost!')
    ],
    help: [
      L3("O'ngdagi tarix chizig'iga qarang: har bir doiracha bitta commit.", 'Смотри на линию истории справа: каждый кружок — один commit.', 'Look at the history line on the right: each circle is one commit.'),
      L3("Commit saytning nomlangan surati. Yangi commit eskisini o'chirmaydi, chiziq oxiriga qo'shiladi.", 'Commit — снимок сайта с подписью. Новый commit не стирает старый, он встаёт в конец линии.', 'A commit is a snapshot of the site with a message. A new commit doesn’t erase the old one; it goes at the end of the line.'),
      L3("O'yindagi saqlash nuqtasiga o'xshaydi: yutqazsangiz, saqlangan joydan davom etasiz.", 'Как точка сохранения в игре: проиграл — продолжаешь с сохранённого места.', 'It’s like a save point in a game: if you lose, you carry on from where you saved.')
    ],
    def: L3("saytning nomlangan surati, ya'ni saqlangan versiya. Har bir doiracha bitta commit.", 'снимок сайта с подписью, то есть сохранённая версия. Каждый кружок — один commit.', 'a snapshot of the site with a message, that is, a saved version. Each circle is one commit.'),
    ask: L3("Tarix chizig'ini kuzating", 'Смотри на линию истории', 'Watch the history line'),
    askDone: L3("Har bir commit saqlangan versiya", 'Каждый commit — сохранённая версия', 'Every commit is a saved version')
  },
  s3: {
    eyebrow: L3("Versiyaga qaytish", 'Возврат к версии', 'Going back'),
    say: L3("Mana, mening saytimning tarixi. Oxirgi versiyada menyu yo'qolgan. Saytni menyu ham, rasm ham bor paytga qaytaramizmi? Doirachalar nomiga qarab tanlang.",
      'Вот история моего сайта. В последней версии меню пропало. Вернём сайт туда, где есть и меню, и фото? Выбирай по подписям кружков.',
      'Here’s my site’s history. In the latest version the menu is gone. Shall we take the site back to when it had both the menu and the photo? Choose by the circles’ messages.'),
    ask: L3("Menyu ham, rasm ham bor versiyaning doirachasini bosing", 'Нажми кружок версии, где есть и меню, и фото', 'Tap the circle of the version that has both the menu and the photo'),
    askDone: L3("Sayt qaytdi: menyu ham, rasm ham joyida", 'Сайт вернулся: и меню, и фото на месте', 'The site is back: the menu and the photo are in place'),
    no: {
      m1: L3("Hechqisi yo'q! Bu eng birinchi versiya: hali menyu ham, rasm ham yo'q. Keyingi doirachalarga qarang.", 'Ничего! Это самая первая версия: ещё нет ни меню, ни фото. Посмотри на следующие кружки.', 'No problem! This is the very first version: no menu and no photo yet. Look at the next circles.'),
      m2: L3("Oz qoldi! Menyu bor, lekin rasm hali qo'shilmagan.", 'Почти! Меню есть, а фото ещё не добавили.', 'Almost! The menu is there, but the photo hasn’t been added yet.'),
      m4: L3("Unday emas: bu oxirgi versiya, menyu aynan shu yerda yo'qolgan.", 'Не так: это последняя версия, меню пропало как раз здесь.', 'Not quite: this is the latest version, and that’s exactly where the menu disappeared.')
    },
    hints: [
      L3("Doirachalar ostidagi nomlarni o'qing.", 'Прочитай подписи под кружками.', 'Read the messages under the circles.'),
      L3("Rasm qaysi commit bilan qo'shilgan? O'sha paytda menyu allaqachon bor edi.", 'С каким commit добавили фото? Меню к тому времени уже было.', 'Which commit added the photo? By then the menu was already there.'),
      L3("«Rasm qo'shildi» doirachasini toping va bosing.", 'Найди кружок «Добавлено фото» и нажми его.', 'Find the “Photo added” circle and tap it.')
    ],
    right: L3("Barakalla! Sayt qaytdi: menyu ham, rasm ham joyida. Nusxa qidirib o'tirmadik, nomiga qarab topdik.", 'Молодец! Сайт вернулся: и меню, и фото на месте. Мы не искали копию — нашли по подписи.', 'Well done! The site is back: the menu and the photo are both in place. We didn’t hunt for a copy; we found it by its message.')
  },
  s4: {
    eyebrow: L3('Yangi commit', 'Новый commit', 'A new commit'),
    say: L3("Saytni tuzatdim, endi saqlab qo'yaman. Yangi commit qilsak, tarix chizig'ida nima bo'ladi? Nima deb o'ylaysiz?",
      'Я починил сайт, теперь сохраню. Если сделать новый commit, что станет с линией истории? Как думаешь?',
      'I’ve fixed the site, and now I’ll save it. If we make a new commit, what happens to the history line? What do you think?'),
    ask: L3("Yangi commit qilsak, tarix chizig'ida nima bo'ladi?", 'Что станет с линией истории после нового commit?', 'What happens to the history line after a new commit?'),
    askDone: L3("Yangi commit chiziq oxiriga qo'shildi", 'Новый commit встал в конец линии', 'The new commit went to the end of the line'),
    opts: [
      L3("Chiziq oxiriga beshinchi doiracha qo'shiladi", 'В конец линии встанет пятый кружок', 'A fifth circle is added at the end of the line'),
      L3("To'rtinchi doiracha o'chib, o'rniga yangisi turadi", 'Четвёртый кружок сотрётся, на его месте будет новый', 'The fourth circle is erased and the new one takes its place'),
      L3("Hamma doirachalar o'chib, bittasi qoladi", 'Все кружки сотрутся, останется один', 'All the circles are erased and only one is left'),
      L3("Chiziqda hech narsa o'zgarmaydi", 'На линии ничего не изменится', 'Nothing changes on the line')
    ],
    right: L3("To'ppa-to'g'ri! Yangi commit chiziq oxiriga qo'shildi, eski to'rttasi joyida.", 'Точно! Новый commit встал в конец, четыре старых на месте.', 'Exactly! The new commit went to the end, and the four old ones are still there.'),
    no: [
      null,
      L3("Unday emas: Git eski versiyani o'chirmaydi. Qarang, to'rtinchi doiracha ham joyida.", 'Не так: Git не стирает старую версию. Смотри — четвёртый кружок тоже на месте.', 'Not quite: Git doesn’t erase an old version. Look, the fourth circle is still there.'),
      L3("Unday emas: tarix o'chib ketsa, vaqt mashinasi ham bo'lmasdi-ku. Qarang, hammasi joyida.", 'Не так: если бы история стиралась, машины времени бы не было. Смотри — всё на месте.', 'Not quite: if the history were erased, there’d be no time machine. Look, everything is still there.'),
      L3("Unday emas: har bir saqlash yangi doiracha. Qarang, u paydo bo'ldi.", 'Не так: каждое сохранение — новый кружок. Смотри, он появился.', 'Not quite: every save is a new circle. Look, it has appeared.')
    ]
  },
  s5: {
    eyebrow: L3('Commit nomi', 'Подпись commit', 'Commit message'),
    say: L3("Saytga «Aloqa» bo'limini qo'shdim, u yashil bilan belgilangan. Endi commit qilamiz. Uning nomi qanday bo'lsa, bir oydan keyin ham nima o'zgarganini darrov tushunamiz?",
      'Я добавил на сайт раздел «Контакты» — он выделен зелёным. Теперь сделаем commit. Какая подпись поможет и через месяц сразу понять, что изменилось?',
      'I added a “Contact” section to the site; it’s highlighted in green. Now let’s make a commit. Which message will tell us straight away, even a month from now, what changed?'),
    ask: L3("Bu commit uchun eng yaxshi nomni tanlang", 'Выбери лучшую подпись для этого commit', 'Choose the best message for this commit'),
    askDone: L3("Yaxshi nom nima o'zgarganini aytadi", 'Хорошая подпись говорит, что изменилось', 'A good message says what changed'),
    opts: {
      change: L3("o'zgarish", 'изменения', 'changes'),
      asdf: L3('asdf', 'asdf', 'asdf'),
      good: L3("Aloqa bo'limi qo'shildi", 'Добавлен раздел «Контакты»', 'Added the Contact section'),
      newver: L3("yangi versiya", 'новая версия', 'new version')
    },
    no: {
      change: L3("Unday emas: har bir commit o'zi o'zgarish-ku. Bir oydan keyin bu nomdan nima o'zgarganini bilib bo'lmaydi.", 'Не так: любой commit — это изменение. Через месяц по этой подписи не понять, что поменялось.', 'Not quite: every commit is a change. A month from now, this message won’t tell you what changed.'),
      asdf: L3("Hechqisi yo'q! Lekin bu shunchaki harflar. Ular hech narsa aytmaydi.", 'Ничего! Но это просто буквы — они ничего не говорят.', 'No problem! But these are just letters; they don’t say anything.'),
      newver: L3("Oz qoldi! Har bir commit yangi versiya. Aynan nima qo'shildi?", 'Почти! Каждый commit — новая версия. А что именно добавилось?', 'Almost! Every commit is a new version. What exactly was added?')
    },
    right: L3("Ajoyib! Nomdan darrov bilinadi: «Aloqa» bo'limi qo'shilgan. Yaxshi nom nima o'zgarganini aytadi.", 'Отлично! По подписи сразу ясно: добавлен раздел «Контакты». Хорошая подпись говорит, что изменилось.', 'Great! The message tells you right away: the Contact section was added. A good message says what changed.')
  },
  s6: {
    eyebrow: L3('Tartib bilan', 'По порядку', 'In order'),
    say: L3("Bu yerda saytimning to'rtta versiyasi aralashib ketibdi. Qaysi biri oldin bo'lgan? Ularni tarix chizig'iga tartib bilan qo'yib chiqing. Eng eskisidan boshlang.",
      'Тут четыре версии моего сайта перемешались. Какая была раньше? Расставь их на линии истории по порядку — начиная с самой старой.',
      'Four versions of my site got mixed up here. Which came first? Put them on the history line in order, starting with the oldest.'),
    ask: L3("Versiyalarni eng eskisidan boshlab bittalab bosing", 'Нажимай версии по очереди, начиная с самой старой', 'Tap the versions one by one, starting with the oldest'),
    askDone: L3("Eskisi chapda, yangisi o'ngda", 'Старые слева, новые справа', 'Older on the left, newer on the right'),
    no: L3("Oz qoldi! Bu versiyadan oldin ichida kamroq narsa bo'lgan versiya bor edi. Eng kam narsali versiyani toping.", 'Почти! До этой версии была версия, где было ещё меньше. Найди версию, где меньше всего.', 'Almost! Before this one there was a version with even less in it. Find the version with the least.'),
    hints: [
      L3("Sayt asta-sekin o'sgan: har bir versiyaga bitta narsa qo'shilgan.", 'Сайт рос постепенно: в каждой версии добавлялось что-то одно.', 'The site grew step by step: each version added one thing.'),
      L3("Eng eskisida faqat sarlavha bor. Keyin menyu, keyin rasm qo'shilgan.", 'В самой старой только заголовок. Потом добавилось меню, потом фото.', 'The oldest has only a heading. Then the menu was added, then the photo.'),
      L3("Tartib: sarlavha → menyu → rasm → «Aloqa». Shu tartibda bosing.", 'Порядок: заголовок → меню → фото → «Контакты». Нажимай в этом порядке.', 'The order: heading → menu → photo → Contact. Tap them in that order.')
    ],
    right: L3("Zo'r! Tarix chizig'ini to'g'ri yig'dingiz: eskisi chapda, yangisi o'ngda.", 'Здорово! Ты правильно собрал линию истории: старые слева, новые справа.', 'Awesome! You put the history line together correctly: older on the left, newer on the right.')
  },
  s7: {
    eyebrow: L3('Git va GitHub', 'Git и GitHub', 'Git and GitHub'),
    steps: [
      L3("Endi ikkita o'xshash nomni ajratib olamiz: Git va GitHub. Ko'pchilik ularni bitta narsa deb o'ylaydi.", 'Теперь разберём два похожих названия: Git и GitHub. Многие думают, что это одно и то же.', 'Now let’s tell two similar names apart: Git and GitHub. Many people think they’re the same thing.'),
      L3("Git kompyuteringizdagi dastur. Sayt papkasi ham, uning tarixi ham shu yerda yashaydi. Internet bo'lmasa ham, Git ishlayveradi.", 'Git — программа на твоём компьютере. Папка сайта и её история живут здесь. Даже без интернета Git работает.', 'Git is a program on your computer. The site folder and its history live here. Git keeps working even without the internet.'),
      L3("GitHub esa internetdagi sayt. Unga loyihangizning nusxasini tarixi bilan birga yuborasiz. Mana, strelka uni olib ketyapti.", 'А GitHub — сайт в интернете. Туда отправляют копию проекта вместе с историей. Вот, стрелка её уносит.', 'GitHub, on the other hand, is a website on the internet. You send a copy of your project there, history and all. Look, the arrow is carrying it away.'),
      L3("Nimaga kerak? Kompyuter buzilsa ham loyiha saqlanib qoladi, do'stlaringiz uni ko'ra oladi, saytingiz esa havola orqali ochiladi. Buni keyingi darslarda o'zimiz qilamiz.", 'Зачем это нужно? Даже если компьютер сломается, проект сохранится, друзья смогут его увидеть, а сайт откроется по ссылке. Это мы сделаем сами в следующих уроках.', 'Why do we need it? Even if your computer breaks, the project stays safe, your friends can see it, and your site opens from a link. We’ll do this ourselves in later lessons.')
    ],
    help: [
      L3("Chapda kompyuter, o'ngda GitHub. Strelka nima ketayotganini ko'rsatadi.", 'Слева — компьютер, справа — GitHub. Стрелка показывает, что куда уходит.', 'On the left is the computer, on the right is GitHub. The arrow shows what goes where.'),
      L3("Git tarixni kompyuterda saqlaydi. GitHub esa shu tarixning nusxasini internetda saqlaydi.", 'Git хранит историю на компьютере. А GitHub хранит копию этой истории в интернете.', 'Git keeps the history on your computer. GitHub keeps a copy of that history on the internet.'),
      L3("Telefondagi rasmlar va ularning bulutdagi nusxasiga o'xshaydi: telefon yo'qolsa ham, rasmlar bulutda qoladi.", 'Как фото в телефоне и их копия в облаке: даже если телефон потеряется, фото останутся в облаке.', 'It’s like the photos on your phone and their copy in the cloud: even if you lose the phone, the photos stay in the cloud.')
    ],
    pc: L3("Git dasturi: tarix shu yerda, internetsiz ham ishlaydi", 'Программа Git: история здесь, работает и без интернета', 'The Git program: the history is here, works offline too'),
    gh: L3("Internetdagi nusxa: do'stlar ko'radi, kompyuter buzilsa ham qoladi", 'Копия в интернете: видят друзья, остаётся, даже если компьютер сломается', 'A copy online: friends can see it, and it stays even if the computer breaks'),
    ask: L3("Kompyuter va GitHub saytini kuzating", 'Смотри на компьютер и на GitHub', 'Watch the computer and GitHub'),
    askDone: L3("Git kompyuterda, GitHub internetda", 'Git — на компьютере, GitHub — в интернете', 'Git is on the computer, GitHub is online')
  },
  s8: {
    eyebrow: L3('Sinov', 'Проверка', 'Check'),
    say: L3("Qani, o'zingizni sinab ko'ring: har bir gap Git haqidami yoki GitHub haqida?", 'Ну-ка, проверь себя: каждая фраза про Git или про GitHub?', 'Let’s test yourself: is each sentence about Git or about GitHub?'),
    ask: L3("Gap Git haqidami yoki GitHub haqida? Tugmani bosing", 'Фраза про Git или про GitHub? Нажми кнопку', 'Is the sentence about Git or GitHub? Tap a button'),
    askDone: L3("Git kompyuterda, GitHub internetda", 'Git — на компьютере, GitHub — в интернете', 'Git is on the computer, GitHub is online'),
    rounds: [
      { q: L3("Kompyuterda saytning versiyalarini saqlaydi", 'Хранит версии сайта на компьютере', 'Keeps the site’s versions on your computer'), a: 'git',
        no: L3("Unday emas: versiyalarni kompyuterda Git saqlaydi. GitHub esa internetdagi nusxa.", 'Не так: версии на компьютере хранит Git. GitHub — копия в интернете.', 'Not quite: Git keeps the versions on your computer. GitHub is the copy on the internet.') },
      { q: L3("Internetsiz ham ishlaydi", 'Работает и без интернета', 'Works without the internet too'), a: 'git',
        no: L3("Unday emas: GitHub internetdagi sayt, internetsiz u ochilmaydi. Internetsiz Git ishlayveradi.", 'Не так: GitHub — сайт в интернете, без интернета он не откроется. А Git работает и без него.', 'Not quite: GitHub is a website, so it won’t open without the internet. Git works without it.') },
      { q: L3("Loyihani do'stlarga ko'rsatish mumkin", 'Можно показать проект друзьям', 'You can show the project to friends'), a: 'github',
        no: L3("Oz qoldi! Git faqat sizning kompyuteringizda. Do'stlar loyihani GitHub saytida ko'radi.", 'Почти! Git — только на твоём компьютере. Друзья увидят проект на GitHub.', 'Almost! Git lives only on your computer. Friends see the project on GitHub.') },
      { q: L3("Kompyuter buzilsa ham, loyiha nusxasi saqlanib qoladi", 'Даже если компьютер сломается, копия проекта сохранится', 'Even if the computer breaks, a copy of the project is kept'), a: 'github',
        no: L3("Oz qoldi! Git kompyuter ichida, u kompyuter bilan birga buziladi. Nusxa internetda, GitHub saytida qoladi.", 'Почти! Git внутри компьютера — сломается вместе с ним. Копия останется в интернете, на GitHub.', 'Almost! Git is inside the computer, so it breaks along with it. The copy stays on the internet, on GitHub.') }
    ],
    right: [L3("To'g'ri!", 'Верно!', 'Right!'), L3("Barakalla!", 'Молодец!', 'Well done!'), L3("Zo'r!", 'Здорово!', 'Awesome!'), L3("Ajoyib, hammasini topdingiz!", 'Отлично, всё угадал!', 'Great, you got them all!')]
  },
  e1: {
    eyebrow: L3('Xulosa', 'Вывод', 'Summary'),
    say: [
      { k: 'history', text: L3("Darsning boshidagi savolni eslaysizmi? Men «nusxa qancha ko'p bo'lsa, shuncha xavfsiz» degan edim. Endi bilamiz: unday emas. Nusxalar ko'p edi, lekin kerakli versiya ularning hech birida yo'q edi. Nomidan ham hech narsani bilib bo'lmasdi.",
        'Помнишь вопрос из начала урока? Я говорил: «чем больше копий, тем надёжнее». Теперь мы знаем: это не так. Копий было много, но нужной версии не оказалось ни в одной, а по названиям ничего нельзя было понять.',
        'Remember the question from the start of the lesson? I said, “the more copies, the safer”. Now we know that’s not true. There were lots of copies, but none of them had the version we needed, and the names told us nothing.') },
      { k: 'commit', text: L3("Git bilan papka bitta, tarix esa tartibli: har bir commit o'z nomi bilan saqlangan versiya, va istalgan paytga qaytish mumkin. GitHub esa shu tarixning nusxasini internetda saqlaydi.",
        'С Git папка одна, а история по порядку: каждый commit — сохранённая версия со своей подписью, и можно вернуться в любой момент. А GitHub хранит копию этой истории в интернете.',
        'With Git there’s one folder and an orderly history: each commit is a saved version with its own message, and you can go back to any moment. GitHub keeps a copy of that history on the internet.') },
      { k: 'git', text: L3("Lekin Git tugma bilan emas, buyruqlar bilan ishlaydi. Buyruqlar esa terminalga yoziladi. Terminal nima ekan? Keyingi darsda ko'ramiz!",
        'Но Git работает не кнопкой, а командами. А команды пишут в терминал. Что такое терминал? Увидим на следующем уроке!',
        'But Git doesn’t work with buttons; it works with commands. And commands are typed into the terminal. What’s a terminal? We’ll see in the next lesson!') }
    ],
    roles: {
      commit: L3("commit — saqlangan versiya, nomi bilan", 'commit — сохранённая версия с подписью', 'commit: a saved version with a message'),
      history: L3("Tarix — eskisi chapda, yangisi o'ngda", 'История — старые слева, новые справа', 'History: older on the left, newer on the right'),
      git: L3("Git — kompyuterdagi dastur", 'Git — программа на компьютере', 'Git: a program on your computer'),
      github: L3("GitHub — internetdagi nusxa", 'GitHub — копия в интернете', 'GitHub: a copy on the internet')
    },
    ask: L3("Bugun nimani bilib oldik", 'Что мы сегодня узнали', 'What we learned today')
  }
};
