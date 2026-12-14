Редактор узбекского · Область: Урок 3 «Первый репозиторий: config, init, status», шаг 2 «В0»
Запуск: 11.12.2026 · Без агентов. Правила — `/uzbekcha`.

## 1. Слова
- **repozitoriy** — узбекское написание, аффиксы клеятся: «repozitoriy yaratdi», «repozitoriyda». Первый раз: «Repozitoriy, ya'ni Git kuzatadigan papka degani».
- **Untracked** в речи не звучит: «qizil fayllar — Git ularni ko'radi, lekin hali saqlamaydi».
- `config`, `init`, `status` — как код, аффиксы через слово: «git init buyrug'i», «status javobi».
- Почта в речи — «pochta», не «email».

## 2. Замечания (A–C)
- **A.** S1: загадка — ошибка Коди «init darrov saqlaydi»; ответ только в E1.
- **B.** S3 R1: имя ученика в речи не звучит (ввод ученика — только на экране, метки `sayHide`).
- **C.** S6: защиту init в `~` объяснить спокойно, без «xato».

## 3. Тексты (uz / ru / en)

**META:** «3-dars. Birinchi repozitoriy: config, init, status» / «Урок 3. Первый репозиторий: config, init, status» / “Lesson 3. First repository: config, init, status”
**UI.next:** «Versiyani saqlaymiz: add va commit» / «Сохраняем версию: add и commit» / “Saving a version: add and commit”
**UI:** noCommits «Hali commit yo'q» / «Commit пока нет» / “No commits yet” · hidden «yashirin» / «скрытая» / “hidden” · author «Muallif» / «Автор» / “Author”

**S1.say[0]:** «Terminal sayt papkasida turibdi. Endi Gitni ulaymiz! Buning uchun git init buyrug'i bor. Men yozdim… Ana, Git javob berdi!» / «Терминал стоит в папке sayt. Подключаем Git! Для этого есть команда git init. Я написал… Вот, Git ответил!» / “The terminal is in the sayt folder. Let’s connect Git! There’s a git init command for that. I typed it… There, Git answered!”
**S1.say[1]:** «Demak, saytim endi vaqt mashinasida saqlandi, to'g'rimi? Men shunday deb o'ylayman. Lekin Tarix chizig'iga qarang-chi… Siz nima deysiz? Javobini dars oxirida topamiz.» / «Значит, мой сайт уже сохранён в машине времени, так? Я так думаю. Но посмотри на линию истории… А ты как думаешь? Ответ найдём в конце урока.» / “So my site is now saved in the time machine, right? That’s what I think. But look at the history line… What do you think? We’ll find out at the end of the lesson.”
**S1.askDone:** «Topishmoq: git init saytni saqlaydimi?» / «Загадка: git init сохраняет сайт?» / “Riddle: does git init save the site?”

**S2.steps[0]:** «Oldin Git siz bilan tanishadi: har bir commit o'z muallifi bilan saqlanadi.» / «Сначала Git знакомится с тобой: каждый commit сохраняется с автором.» / “First, Git gets to know you: every commit is saved with its author.”
**S2.steps[1]:** «Bu git config. Birinchi qator ism, ikkinchisi pochta. Ikki so'zli ism qo'shtirnoq ichida yoziladi.» / «Это git config. Первая строка — имя, вторая — почта. Имя из двух слов пишут в кавычках.» / “This is git config. The first line is your name, the second your email. A two-word name goes in quotes.”
**S2.steps[2]:** «Uchinchi qator asosiy branch nomini main qiladi.» / «Третья строка делает имя основной ветки main.» / “The third line makes the main branch name main.”
**S2.steps[3]:** «Bu bir marta qilinadi. Busiz Git commit qilishga ruxsat bermaydi: kimligingizni bilmaydi-ku.» / «Это делают один раз. Без этого Git не даст сделать commit: он ведь не знает, кто ты.» / “You do this once. Without it, Git won't let you commit: it doesn't know who you are.”
**S2.help:** «Muallif kartochkasiga qarang: Git nimani eslab qoldi?» / «Смотри на карточку автора: что запомнил Git?» / “Look at the author card: what did Git remember?” · «Git har bir yangi commit ostiga ism va pochtani yozadi. Sozlash bir marta qilinadi.» / «Git подписывает каждый commit именем и почтой. Настройка — один раз.» / “Git signs every commit with your name and email. You set it once.” · «Daftardagi imzoga o'xshaydi: kim yozganini darrov bilasiz.» / «Как подпись в тетради: сразу видно, кто писал.» / “Like a signature in a notebook: you see right away who wrote it.”

**S3.ask.R1:** «Gitga ismingizni yozing» / «Напиши Git своё имя» / “Tell Git your name” · **R2:** «Pochtangizni yozing» / «Напиши свою почту» / “Write your email” · **R3:** «Asosiy branch nomini main qiling» / «Сделай имя основной ветки main» / “Make the main branch name main”
**S3.why:** empty «Qo'shtirnoq ichi bo'sh qoldi.» / «В кавычках пусто.» / “The quotes are empty.” · noQuotes2 «Ism ikki so'zdan iborat: qo'shtirnoq ichiga oling, aks holda Git faqat birinchi so'zni oladi.» / «Имя из двух слов — возьми его в кавычки, иначе Git возьмёт только первое слово.» / “The name has two words: put it in quotes, or Git will take only the first word.” · noAt «Pochtada @ belgisi bo'lishi kerak.» / «В почте должен быть знак @.» / “An email needs an @ sign.” · spaces «Pochtada bo'sh joy bo'lmaydi.» / «В почте не бывает пробелов.» / “An email has no spaces.” · master «Oldin shunday atashgan. Bizning kursda asosiy branch nomi main.» / «Раньше её так называли. В нашем курсе основная ветка — main.» / “It used to be called that. In our course the main branch is main.” · case «Kichik harflar bilan yozing: main.» / «Пиши маленькими буквами: main.» / “Use lowercase: main.”
**S3.right:** «Barakalla! Git sizni eslab qoldi.» / «Молодец! Git тебя запомнил.» / “Well done! Git remembers you.”

**S4.steps[0]:** «Endi sayt papkasiga kirib, git init yozamiz. Git javob berdi: bo'sh repozitoriy yaratildi. Repozitoriy, ya'ni Git kuzatadigan papka degani.» / «Теперь заходим в папку sayt и пишем git init. Git ответил: создан пустой репозиторий. Репозиторий — это папка, за которой следит Git.» / “Now we go into the sayt folder and type git init. Git answered: an empty repository was created. A repository is a folder that Git watches.”
**S4.steps[1]:** «Daraxtda sayt ichida .git papkasi paydo bo'ldi. U yashirin: uni ls emas, ls minus a ko'rsatadi.» / «В дереве внутри sayt появилась папка .git. Она скрытая: её показывает не ls, а ls минус a.» / “In the tree, a .git folder appeared inside sayt. It's hidden: ls doesn't show it, but ls minus a does.”
**S4.steps[2]:** «Butun tarix shu .git ichida. Uni qo'l bilan o'chirmang, aks holda tarix ham yo'qoladi.» / «Вся история — внутри .git. Не удаляй её руками, иначе пропадёт и история.» / “The whole history is inside .git. Don't delete it by hand, or the history goes too.”
**S4.steps[3]:** «Terminal boshidagi yozuvda qavs ichida main chiqdi. Bu Git shu papkani kuzatayotganining belgisi.» / «В начале строки в скобках появилось main. Это знак, что Git следит за этой папкой.» / “At the start of the line, main appeared in brackets. That’s the sign Git is watching this folder.”

**S5.say:** «Qani, o'ylab ko'ring: nima bo'ladi?» / «Ну-ка, подумай: что будет?» / “Go on, think: what will happen?”
**S5.no.R1:** «Unday emas: init faqat repozitoriy yaratadi. Commit hali yo'q, chiziq bo'sh.» / «Не так: init только создаёт репозиторий. Commit ещё нет, линия пустая.» / “Not quite: init only creates the repository. There are no commits yet; the line is empty.”
**S5.no.R2:** «Oz qoldi! Fayllar hali saqlanmagan, shuning uchun Git ularni qizil bilan ko'rsatadi.» / «Почти! Файлы ещё не сохранены, поэтому Git показывает их красным.» / “Almost! The files aren’t saved yet, so Git shows them in red.”
**S5.no.R3:** «Unday emas: uy papkasida init qilsangiz, Git butun uy papkasini kuzata boshlaydi. Shuning uchun init faqat loyiha papkasida qilinadi.» / «Не так: если сделать init в домашней папке, Git начнёт следить за всей домашней папкой. Поэтому init делают только в папке проекта.» / “Not quite: if you run init in the home folder, Git starts watching the whole home folder. That’s why you run init only in the project folder.”
**S5.twin:** «Ikkinchi marta init qilsangiz, Git «Reinitialized» deydi va tarixni o'chirmaydi.» / «Если сделать init второй раз, Git скажет «Reinitialized» и историю не сотрёт.» / “If you run init a second time, Git says “Reinitialized” and doesn’t erase the history.”

**S6.ask.R1:** «Gitni sayt papkasiga ulang» / «Подключи Git к папке sayt» / “Connect Git to the sayt folder” · **R2:** «Git papka haqida nima deyishini bilib oling» / «Узнай, что Git думает о папке» / “Find out what Git thinks about the folder”
**S6.why:** wrongPlace «To'xtang! Siz hali sayt papkasida emassiz. Bu yerda init qilsangiz, Git boshqa papkalarni ham kuzatadi. Oldin sayt papkasiga kiring.» / «Стоп! Ты ещё не в папке sayt. Если сделать init здесь, Git будет следить и за другими папками. Сначала зайди в sayt.» / “Stop! You’re not in the sayt folder yet. Running init here would make Git watch other folders too. Go into sayt first.” · glued «git va buyruq orasida bo'sh joy kerak.» / «Между git и командой нужен пробел.» / “You need a space between git and the command.” · typo «Git bu so'zni tanimadi va o'xshashini taklif qildi. Uning javobini o'qing.» / «Git не узнал слово и предложил похожее. Прочитай его ответ.» / “Git didn’t recognise the word and suggested a similar one. Read its answer.” · case «Kichik harflar bilan yozing: git.» / «Пиши маленькими: git.» / “Use lowercase: git.”

**S7.steps[0]:** «Endi git status javobini qatorma-qator o'qiymiz. Birinchi qator: biz main degan branchdamiz.» / «Теперь прочитаем ответ git status по строкам. Первая строка: мы на ветке main.» / “Now let’s read the git status answer line by line. First line: we’re on the main branch.”
**S7.steps[1]:** «Keyin: hali commit yo'q. Tarix chizig'i shuning uchun bo'sh.» / «Дальше: commit пока нет. Поэтому линия истории пустая.» / “Next: no commits yet. That’s why the history line is empty.”
**S7.steps[2]:** «Qizil fayllar: Git ularni ko'radi, lekin hali saqlamaydi. Ular hali versiyaga kirmagan.» / «Красные файлы: Git их видит, но пока не хранит. Они ещё не попали в версию.» / “Red files: Git sees them but doesn’t keep them yet. They’re not in a version yet.”
**S7.steps[3]:** «Eng pastda Git o'zi maslahat beradi: git add. Bu keyingi qadam, uni keyingi darsda qilamiz.» / «В самом низу Git сам подсказывает: git add. Это следующий шаг, сделаем его на следующем уроке.» / “At the very bottom, Git gives a tip itself: git add. That’s the next step; we’ll do it in the next lesson.”

**S8.say:** «Men ham buyruqlar yozdim, lekin Git meni tushunmadi. Qaysi qatorda muammo bor? Bosib, tuzating.» / «Я тоже написал команды, но Git меня не понял. В какой строке проблема? Нажми и исправь.» / “I typed commands too, but Git didn’t understand me. Which line has the problem? Tap it and fix it.”
**S8.why:** R1 «Buyruq nomida bitta harf tushib qolibdi.» / «В названии команды пропала буква.» / “A letter is missing from the command name.” · R2 «Harflar o'rni almashib qolibdi.» / «Буквы поменялись местами.» / “The letters got swapped.” · R3 «Buyruq to'g'ri, lekin papka boshqa: terminal maktab papkasida turibdi.» / «Команда верная, но папка не та: терминал стоит в maktab.» / “The command is right, but it’s the wrong folder: the terminal is in maktab.” · below «Bu qator to'g'ri. Muammo tepadagi qatorda.» / «Эта строка верная. Проблема в строке выше.» / “This line is right. The problem is in the line above.”

**E1.say[0]:** «Darsning boshida men git init saytni saqlaydi degan edim. Endi bilamiz: unday emas. git init faqat bo'sh repozitoriy yaratdi. Tarix chizig'i bo'sh, fayllar esa qizil.» / «В начале урока я сказал, что git init сохраняет сайт. Теперь знаем: это не так. git init только создал пустой репозиторий. Линия истории пустая, а файлы красные.» / “At the start I said git init saves the site. Now we know that’s not true. git init only created an empty repository. The history line is empty, and the files are red.”
**E1.say[1]:** «Demak, config Gitni siz bilan tanishtiradi, init papkani Gitga ulaydi, status esa Git nima ko'rayotganini aytadi. Fayllar qizil. Ularni qanday saqlaymiz? Keyingi darsda!» / «Итак: config знакомит Git с тобой, init подключает папку к Git, а status говорит, что Git видит. Файлы красные. Как их сохранить? На следующем уроке!» / “So: config introduces you to Git, init connects the folder to Git, and status tells you what Git sees. The files are red. How do we save them? In the next lesson!”
**E1.roles:** «config — ism va pochta» · «init — repozitoriy yaratadi» · «.git — tarix shu yerda» · «status — Git nima ko'ryapti» (ru/en — тот же смысл)
**E1.eyebrow:** «Keyingi dars: Versiyani saqlaymiz: add va commit» / «Следующий урок: Сохраняем версию: add и commit» / “Next lesson: Saving a version: add and commit”

## 4. Итог
passed — правки A–C предлагаю принять.
