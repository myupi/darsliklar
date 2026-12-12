Редактор узбекского · Область: Урок 7 «Ветки: switch -c и switch main», шаг 2 «В0»
Запуск: 11.12.2026 · Без агентов. Правила — `/uzbekcha`.

## 1. Слова
- **branch** — английский термин (решение Урока 6); первый раз: «Branch, ya'ni tarix chizig'ining alohida tarmog'i degani». Без аффиксов: «yangi branch», «dizayn degan branch», «branch nomi». «На ветке» — «… ustida»: «dizayn ustida commit qildik», «main ustiga qaytdik».
- «-c» — «minus c»; звезда — «yulduzcha».
- «switch» в речи — «svitch».

## 2. Замечания (A–C)
- **A.** S1: загадка — Коди снова хочет копию папки (перекличка с Уроком 1), ответ в E1.
- **B.** Имя ветки ученика в речи не звучит (`sayHide`).
- **C.** S4 R3 — «Git ruxsat bermasligi mumkin» (не всегда — честно).

## 3. Тексты (uz / ru / en)

**META:** «7-dars. Branch: switch -c va switch main» / «Урок 7. Ветки: switch -c и switch main» / “Lesson 7. Branches: switch -c and switch main”
**UI.next:** «Birlashtirish: merge» / «Сливаем ветки: merge» / “Merging branches: merge”

**S1.say[0]:** «Saytim ishlayapti, hamma ko'rib turibdi. Endi uni tungi temaga o'tkazmoqchiman: qora fon, yorqin harflar. Lekin buzib qo'ysam-chi?» / «Мой сайт работает, все его смотрят. Теперь хочу сделать тёмную тему: чёрный фон, яркие буквы. А вдруг сломаю?» / “My site works and everyone can see it. Now I want a dark theme: black background, bright letters. But what if I break it?”
**S1.say[1]:** «Bilaman nima qilishni! Butun sayt papkasini nusxalab, sayt-dizayn degan papka yasayman va o'shanda sinab ko'raman. Yangi dizayn uchun boshqa yo'l yo'q-ku, to'g'rimi? Javobini dars oxirida topamiz.» / «Знаю, что делать! Скопирую всю папку сайта, сделаю папку sayt-dizayn и попробую там. Для нового дизайна другого способа ведь нет, так? Ответ найдём в конце урока.» / “I know what to do! I’ll copy the whole site folder into a folder called sayt-dizayn and try it there. There’s no other way for a new design, right? We’ll find out at the end of the lesson.”
**S1.askDone:** «Topishmoq: yangi dizayn uchun butun papkani nusxalash kerakmi?» / «Загадка: для нового дизайна нужно копировать всю папку?» / “Riddle: do you need to copy the whole folder for a new design?”

**S2.steps[0]:** «Endi boshqacha qilamiz. git switch, minus c va dizayn deb yozamiz. Git yangi branch yaratib, o'sha yerga o'tdi. Branch, ya'ni tarix chizig'ining alohida tarmog'i degani.» / «Сделаем по-другому. Пишем git switch, минус c и dizayn. Git создал новую ветку и перешёл в неё. Ветка — это отдельный отросток линии истории.» / “Let’s do it differently. We type git switch, minus c and dizayn. Git created a new branch and moved onto it. A branch is a separate offshoot of the history line.”
**S2.steps[1]:** «Grafga qarang: chiziq ikkiga ajraldi, belgi esa dizayn ustida. Terminal boshidagi yozuvda ham endi dizayn turibdi.» / «Посмотри на граф: линия раздвоилась, метка — на dizayn. И в начале строки терминала теперь dizayn.» / “Look at the graph: the line split in two, and the marker is on dizayn. The start of the terminal line now says dizayn too.”
**S2.steps[2]:** «Qora fon qildik, add va commit. Yangi doiracha dizayn ustida paydo bo'ldi. main esa joyidan qimirlamadi.» / «Сделали чёрный фон, add и commit. Новый кружок появился на dizayn. А main не сдвинулся с места.» / “We made the background black, then add and commit. The new circle appeared on dizayn. main didn’t move at all.”
**S2.help:** «Ikki chiziqqa va to'q sariq belgiga qarang.» / «Смотри на две линии и оранжевую метку.» / “Look at the two lines and the orange marker.” · «Branch o'z tarixiga ega alohida chiziq. main unga tegilmaydi.» / «Ветка — отдельная линия со своей историей. main при этом не трогается.» / “A branch is a separate line with its own history. main stays untouched.” · «Qoralama va oqqa ko'chirilgan daftar: qoralamada istagancha sinab ko'rasiz.» / «Как черновик и чистовик: в черновике пробуешь сколько угодно.» / “Like a rough draft and a clean copy: you can try anything in the draft.”

**S3.steps[0]:** «Endi git switch main yozamiz. Qarang! Sayt bir zumda yana yorug' bo'ldi. Papkadagi fayllar o'zi almashdi.» / «Теперь пишем git switch main. Смотри! Сайт мгновенно снова светлый. Файлы в папке сами поменялись.» / “Now we type git switch main. Look! The site is light again in an instant. The files in the folder swapped by themselves.”
**S3.steps[1]:** «git switch dizayn: yana qora. Bitta papka, ikki xil sayt. Qaysi branch ustida tursangiz, papkada o'shaning fayllari.» / «git switch dizayn — снова тёмный. Одна папка, два разных сайта. На какой ветке стоишь — такие файлы и в папке.» / “git switch dizayn: dark again. One folder, two different sites. Whichever branch you’re on, its files are in the folder.”
**S3.steps[2]:** «Qaysi branch ustida turganimizni git branch aytadi. Yulduzcha bilan belgilangani hozirgisi.» / «Где мы, скажет git branch. Со звёздочкой — текущая.» / “git branch tells you which branch you’re on. The one with the star is the current one.”

**S4.say:** «Qani, o'ylab ko'ring.» / «Ну-ка, подумай.» / “Go on, think.”
**S4.no.R1:** «Unday emas: qora fon dizayn ustida saqlangan. main ustida sayt yorug'ligicha qoladi.» / «Не так: чёрный фон сохранён на dizayn. На main сайт остаётся светлым.» / “Not quite: the black background is saved on dizayn. On main the site stays light.”
**S4.no.R2:** «Oz qoldi! Yulduzcha hozir turgan branch yonida bo'ladi.» / «Почти! Звёздочка стоит у текущей ветки.» / “Almost! The star is next to the current branch.”
**S4.no.R3:** «Saqlanmagan o'zgarish bo'lsa, Git o'tishga ruxsat bermasligi mumkin, chunki u yo'qolib ketardi. Oldin commit qiling.» / «Если есть несохранённые правки, Git может не пустить: они бы потерялись. Сначала сделай commit.» / “If there are unsaved changes, Git may not let you switch, because they’d be lost. Make a commit first.”

**S5.ask.R1:** «tungi degan branch yarating va unga o'ting» / «Создай ветку tungi и перейди в неё» / “Create a branch called tungi and switch to it” · **R2:** «Ishlab turgan saytga qayting» / «Вернись к рабочему сайту» / “Go back to the working site” · **R3:** «Branch ro'yxatini ko'rsating» / «Покажи список веток» / “Show the list of branches”
**S5.why:** noC «Bunday branch hali yo'q. Yangisini yaratish uchun minus c kerak.» / «Такой ветки ещё нет. Чтобы создать новую, нужен минус c.» / “That branch doesn’t exist yet. To create a new one, you need minus c.” · branchOnly «Branch yaratildi, lekin siz hali main ustidasiz. Endi unga o'ting.» / «Ветка создана, но ты всё ещё на main. Теперь перейди в неё.» / “The branch was created, but you’re still on main. Now switch to it.” · spaceName «Branch nomida bo'sh joy bo'lmaydi. So'zlarni chiziqcha bilan ulang.» / «В имени ветки не бывает пробелов. Соединяй слова дефисом.» / “A branch name can’t have spaces. Join the words with a hyphen.” · cyr «Branch nomini lotin harflari bilan yozing.» / «Пиши имя ветки латиницей.» / “Write the branch name in Latin letters.” · oldWay «Bu ham ishlaydi, eski usul. Hozir buning uchun switch bor.» / «Это тоже работает, старый способ. Сейчас для этого есть switch.» / “That works too; it’s the old way. Now there’s switch for this.”

**S6.say:** «Katta sarlavhani sinab ko'rmoqchiman, lekin ishlab turgan saytga tegmasdan. Qatorlarni to'g'ri tartibga qo'ying.» / «Хочу попробовать большой заголовок, не трогая рабочий сайт. Расставь строки по порядку.» / “I want to try a big heading without touching the working site. Put the lines in order.”
**S6.why:** commitOnMain «O'zgarish branch yaratilishidan oldin qilindi va main ustida saqlandi.» / «Правку сделали до создания ветки, и она сохранилась на main.» / “The change was made before creating the branch, so it was saved on main.” · switchEarly «Commit qilinmasdan turib main ustiga qaytildi: o'zgarish saqlanmadi.» / «Вернулись на main до commit: правка не сохранилась.» / “We went back to main before the commit, so the change wasn’t saved.”

**S7.say:** «Men ham branch bilan ishladim, lekin bir qator ishlamadi. Qaysi biri? Bosib, tuzating.» / «Я тоже работал с ветками, но одна строка не сработала. Какая? Нажми и исправь.» / “I worked with branches too, but one line didn’t work. Which one? Tap it and fix it.”
**S7.why:** R1 «Bunday branch yo'q edi: uni yaratish uchun minus c kerak.» / «Такой ветки не было: чтобы создать, нужен минус c.» / “That branch didn’t exist: to create it you need minus c.” · R2 «main allaqachon bor. Unga o'tish uchun minus c kerak emas.» / «main уже есть. Чтобы перейти в неё, минус c не нужен.» / “main already exists. To switch to it you don’t need minus c.” · R3 «Branch nomida bitta harf adashib qolibdi.» / «В имени ветки перепутана буква.» / “A letter in the branch name is wrong.”

**S8.say:** «Endi o'zingiz: bitta tajriba tanlang, uni yangi branch ustida qiling va main ustiga qayting. Asosiy sayt o'zgarmasligi kerak.» / «Теперь сам: выбери эксперимент, сделай его на новой ветке и вернись на main. Основной сайт не должен измениться.» / “Now on your own: pick an experiment, do it on a new branch and go back to main. The main site mustn’t change.”
**S8.check:** «Yangi branch yaratildi» / «Создана новая ветка» / “A new branch is created” · «Unda commit qilindi» / «На ней сделан commit» / “A commit is made on it” · «main ustiga qaytdingiz» / «Ты вернулся на main» / “You’re back on main” · «Asosiy sayt o'zgarmadi» / «Основной сайт не изменился» / “The main site hasn’t changed”
**S8.right:** «Barakalla! Tajriba o'z chizig'ida, asosiy sayt esa butun.» / «Молодец! Эксперимент на своей линии, а основной сайт цел.» / “Well done! The experiment is on its own line, and the main site is intact.”

**E1.say[0]:** «Darsning boshida men butun papkani nusxalayman degan edim. Endi bilamiz: shart emas. Branch o'sha papkaning ichida yashaydi, switch esa fayllarni bir zumda almashtiradi.» / «В начале урока я собирался копировать всю папку. Теперь знаем: не нужно. Ветка живёт в той же папке, а switch меняет файлы за секунду.» / “At the start I was going to copy the whole folder. Now we know there’s no need. A branch lives inside the same folder, and switch swaps the files in a second.”
**E1.say[1]:** «Demak, switch minus c yangi branch yaratadi, switch main qaytaradi, git branch ro'yxatni ko'rsatadi. Tungi dizayn menga yoqdi. Uni ishlab turgan saytga qanday o'tkazamiz? Keyingi darsda!» / «Итак: switch минус c создаёт ветку, switch main возвращает, git branch показывает список. Тёмный дизайн мне понравился. Как перенести его на рабочий сайт? На следующем уроке!» / “So: switch minus c creates a branch, switch main takes you back, git branch shows the list. I like the dark design. How do we move it onto the working site? In the next lesson!”
**E1.roles:** «switch -c nom — yangi branch» · «switch main — qaytish» · «git branch — ro'yxat» · «yulduzcha — hozirgi» (ru/en — тот же смысл)
**E1.eyebrow:** «Keyingi dars: Birlashtirish: merge» / «Следующий урок: Сливаем ветки: merge» / “Next lesson: Merging branches: merge”

## 4. Итог
passed — правки A–C предлагаю принять.
