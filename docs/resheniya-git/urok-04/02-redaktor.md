Редактор узбекского · Область: Урок 4 «Сохраняем версию: add и commit», шаг 2 «В0»
Запуск: 11.12.2026 · Без агентов. Правила — `/uzbekcha`.

## 1. Слова
- Подготовка (staging area) — **«tayyorlov qutisi»**, на экране — «Tayyorlov». Первый раз: «tayyorlov qutisi, ya'ni versiyaga kiradigan fayllar turgan joy degani».
- «-m» в речи — «minus m»; кавычки — «qo'shtirnoq».
- Подписи commit на экране — английские («Add menu»), в речи их не читаем как английское предложение: «Add menu degan nom bilan».

## 2. Замечания (A–C)
- **A.** H2: загадка — ошибка Коди «commit hamma narsani o'zi saqlaydi», ответ в E2.
- **B.** Подпись ученика в S3 и S7 — его ввод: на экране да, в речи нет (`sayHide`).
- **C.** S7 «yaxshi nom» — проверка мягкая: короткие или общие подписи не «xato», а «Oz qoldi! Nima o'zgarganini yozing».

## 3. Тексты (uz / ru / en)

**META:** «4-dars. Versiyani saqlaymiz: add va commit» / «Урок 4. Сохраняем версию: add и commit» / “Lesson 4. Saving a version: add and commit”
**UI.next:** «Tarix: log va diff» / «История: log и diff» / “History: log and diff”
**UI:** folder «Papka» / «Папка» / “Folder” · stage «Tayyorlov» / «Подготовка» / “Staging” · history «Tarix» / «История» / “History” · change «O'zgartirish» / «Изменить» / “Make a change”

**H2.say[0]:** «Fayllar qizil edi. Ularni saqlash uchun commit qilish kerak, buni bilaman! Men git commit, minus m va nomni yozdim. Nima bo'ladi deb o'ylaysiz?» / «Файлы были красные. Чтобы их сохранить, нужен commit, это я знаю! Я написал git commit, минус m и подпись. Как думаешь, что будет?» / “The files were red. To save them you make a commit, I know that! I typed git commit, minus m and a message. What do you think will happen?”
**H2.opts:** «Tarixda doiracha paydo bo'ladi» / «В истории появится кружок» / “A circle appears in the history” · «Git: hech narsa qo'shilmagan, fayllar kuzatilmayapti» / «Git: ничего не добавлено, файлы не отслеживаются» / “Git: nothing added, files untracked” · «Fayllar o'chib ketadi» / «Файлы удалятся» / “The files get deleted” · «Qizil fatal xabari» / «Красное сообщение fatal» / “A red fatal message”
**H2.say[1]:** «Voy, Git hech narsa saqlamadi! Lekin men baribir shunday o'ylayman: commit hamma fayllarni o'zi saqlashi kerak. Nimaga saqlamadi ekan? Javobini dars oxirida topamiz.» / «Ой, Git ничего не сохранил! Но я всё равно думаю: commit должен сам сохранять все файлы. Почему же не сохранил? Ответ найдём в конце урока.» / “Oh, Git didn’t save anything! But I still think commit should save all the files by itself. So why didn’t it? We’ll find out at the end of the lesson.”
**H2.askDone:** «Topishmoq: commit hamma fayllarni o'zi saqlaydimi?» / «Загадка: commit сам сохраняет все файлы?» / “Riddle: does commit save all the files by itself?”

**S1.steps[0]:** «Saqlash ikki qadam. Birinchisi git add: faylni tayyorlov qutisiga soladi, ya'ni versiyaga kiradigan fayllar joyi degani. index.html yashil bo'ldi.» / «Сохранение — два шага. Первый — git add: кладёт файл в подготовку, то есть место для файлов будущей версии. index.html стал зелёным.» / “Saving is two steps. First, git add: it puts a file into staging, that is, the place for files of the next version. index.html turned green.”
**S1.steps[1]:** «Nuqta bilan git add papkadagi hamma narsani qo'shadi.» / «git add с точкой добавляет всё в папке.» / “git add with a dot adds everything in the folder.”
**S1.steps[2]:** «Ikkinchi qadam git commit, minus m va qo'shtirnoq ichida nom. Tarixda birinchi doiracha!» / «Второй шаг — git commit, минус m и подпись в кавычках. В истории первый кружок!» / “The second step is git commit, minus m and a message in quotes. The first circle in the history!”
**S1.steps[3]:** «git status: hammasi saqlangan, tayyorlov qutisi yana bo'sh.» / «git status: всё сохранено, подготовка снова пустая.» / “git status: everything's saved, staging is empty again.”
**S1.help:** «Uchta qismga qarang: Papka, Tayyorlov va Tarix.» / «Смотри на три зоны: Папка, Подготовка и История.» / “Look at the three zones: Folder, Staging and History.” · «add faylni tayyorlov qutisiga soladi. commit qutidagini versiya qilib saqlaydi.» / «add кладёт файл в подготовку. commit сохраняет подготовленное как версию.» / “add puts a file into staging. commit saves what’s staged as a version.” · «Pochta posilkasiga o'xshaydi: oldin narsalarni qutiga solasiz, keyin yopib, ustiga yozasiz.» / «Как посылка: сначала кладёшь вещи в коробку, потом заклеиваешь и подписываешь.» / “Like a parcel: first you put things in the box, then you seal it and write on it.”

**S2.say:** «Qani, o'ylab ko'ring: endi nima bo'ladi?» / «Ну-ка, подумай: что будет теперь?» / “Go on, think: what happens now?”
**S2.no.R1:** «Unday emas: add faqat ko'rsatilgan faylni soladi. Qolganlari qizilligicha qoladi.» / «Не так: add кладёт только указанный файл. Остальные остаются красными.» / “Not quite: add only puts in the file you named. The rest stay red.”
**S2.no.R2:** «Oz qoldi! Versiyaga faqat tayyorlov qutisidagi fayl kiradi.» / «Почти! В версию попадает только то, что в подготовке.» / “Almost! Only what’s in staging goes into the version.”
**S2.no.R3:** «Unday emas: faylni o'zgartirdik, Git buni darrov sezadi va qizil bilan modified deb ko'rsatadi.» / «Не так: мы изменили файл, Git сразу это замечает и показывает красным modified.» / “Not quite: we changed the file, Git notices straight away and shows it in red as modified.”
**S2.twin:** «Minus m ni unutsangiz, Git nom uchun alohida muharrir ochadi. Shuning uchun biz har doim minus m yozamiz.» / «Если забыть минус m, Git откроет отдельный редактор для подписи. Поэтому мы всегда пишем минус m.» / “If you forget minus m, Git opens a separate editor for the message. That’s why we always write minus m.”

**S3.ask.R1:** «Hamma fayllarni tayyorlov qutisiga soling» / «Положи все файлы в подготовку» / “Put all the files into staging” · **R2:** «Versiyani nom bilan saqlang» / «Сохрани версию с подписью» / “Save the version with a message” · **R3:** «style.css o'zgardi. Yangi versiyani saqlang» / «style.css изменился. Сохрани новую версию» / “style.css changed. Save the new version”
**S3.why:** noM «Oz qoldi! Nomdan oldin minus m kerak, aks holda Git uni fayl nomi deb o'ylaydi.» / «Почти! Перед подписью нужен минус m, иначе Git думает, что это имя файла.» / “Almost! You need minus m before the message, or Git thinks it’s a file name.” · noQuotes «Nom bir necha so'zdan iborat. Uni qo'shtirnoq ichiga oling.» / «Подпись из нескольких слов. Возьми её в кавычки.» / “The message has several words. Put it in quotes.” · emptyMsg «Qo'shtirnoq ichi bo'sh. Git nomsiz commit qilmaydi.» / «В кавычках пусто. Без подписи Git commit не сделает.» / “The quotes are empty. Git won’t commit without a message.” · noAdd «Tayyorlov qutisi bo'sh. Oldin git add qiling.» / «Подготовка пустая. Сначала сделай git add.» / “Staging is empty. Do git add first.” · addNothing «git add qaysi faylni solishni bilmadi. Fayl nomini yoki nuqta yozing.» / «git add не знает, какой файл класть. Напиши имя файла или точку.» / “git add doesn’t know which file to add. Write a file name or a dot.” · glued «add va nuqta orasida bo'sh joy kerak.» / «Между add и точкой нужен пробел.» / “You need a space between add and the dot.”
**S3.right:** «Barakalla! Yangi doiracha Tarixda.» / «Молодец! Новый кружок в истории.» / “Well done! A new circle in the history.”

**S4.steps[0]:** «Endi saytga menyu qo'shamiz. Qarang, index.html qizarib ketdi: Git o'zgarishni sezdi.» / «Теперь добавим на сайт меню. Смотри, index.html покраснел: Git заметил изменение.» / “Now let’s add a menu to the site. Look, index.html turned red: Git noticed the change.”
**S4.steps[1]:** «Keyin add: fayl yashil bo'ldi. Keyin commit: Add menu nomi bilan ikkinchi doiracha.» / «Потом add: файл позеленел. Потом commit: второй кружок с подписью Add menu.» / “Then add: the file turns green. Then commit: a second circle with the message Add menu.”
**S4.steps[2]:** «Rangni o'zgartirdik, yana o'sha uch qadam. Mana, uchinchi doiracha.» / «Поменяли цвет — снова те же три шага. Вот третий кружок.» / “We changed the colour, and it’s the same three steps again. Here’s the third circle.”
**S4.steps[3]:** «Eslab qoling: o'zgartirdik, add, commit. Dasturchilar kun bo'yi shu ritmda ishlaydi.» / «Запомни: изменил, add, commit. Программисты весь день работают в этом ритме.» / “Remember: change, add, commit. Programmers work in this rhythm all day.”

**S5.say:** «Saytga «Aloqa» bo'limini qo'shmoqchiman. Qatorlar aralashib ketibdi. Ularni o'qchalar bilan to'g'ri tartibga qo'ying.» / «Хочу добавить раздел «Контакты». Строки перемешались. Расставь их стрелками в правильном порядке.» / “I want to add a Contact section. The lines got mixed up. Put them in the right order with the arrows.”
**S5.why:** commitFirst «commit tayyorlov qutisi bo'sh paytda ishladi: hech narsa saqlanmadi.» / «commit сработал, когда подготовка была пустой: ничего не сохранилось.» / “commit ran while staging was empty: nothing was saved.” · addFirst «Fayl hali o'zgarmagan paytda add qilindi. Qo'shadigan narsa yo'q edi.» / «add сделали до изменения. Добавлять было нечего.» / “add ran before the change. There was nothing to add.” · statusEnd «Oxirgi status hammasi saqlanganini ko'rsatishi kerak, shuning uchun u eng oxirida turadi.» / «Последний status должен показать, что всё сохранено, поэтому он в самом конце.» / “The last status should show that everything is saved, so it goes at the very end.”

**S6.say:** «Men ham saqlamoqchi bo'ldim, lekin bir qator ishlamadi. Qaysi biri? Bosib, tuzating.» / «Я тоже пытался сохранить, но одна строка не сработала. Какая? Нажми и исправь.» / “I tried to save too, but one line didn’t work. Which one? Tap it and fix it.”
**S6.why:** R1 «Nomdan oldin minus m tushib qolibdi.» / «Перед подписью пропал минус m.» / “The minus m before the message is missing.” · R2 «add nimani solishni bilmaydi: nuqta yoki fayl nomi kerak.» / «add не знает, что класть: нужна точка или имя файла.» / “add doesn’t know what to add: it needs a dot or a file name.” · R3 «Buyruq nomida bitta harf yetishmayapti.» / «В названии команды не хватает буквы.» / “The command name is missing a letter.” · below «Bu qator to'g'ri. Muammo tepada.» / «Эта строка верная. Проблема выше.» / “This line is right. The problem is higher up.”

**S7.say:** «Endi o'zingiz: saytga bitta narsa qo'shing va uni yaxshi nom bilan saqlang.» / «Теперь сам: добавь на сайт одну вещь и сохрани её с хорошей подписью.» / “Now on your own: add one thing to the site and save it with a good message.”
**S7.check:** «Fayl tayyorlov qutisida» / «Файл в подготовке» / “The file is staged” · «Commit nom bilan qilindi» / «Commit сделан с подписью» / “Commit made with a message” · «Nom nima o'zgarganini aytadi» / «Подпись говорит, что изменилось» / “The message says what changed” · «Status: hammasi saqlangan» / «Status: всё сохранено» / “Status: everything saved”
**S7.why:** weakMsg «Oz qoldi! Nom juda umumiy. Nima qo'shilganini yozing.» / «Почти! Подпись слишком общая. Напиши, что добавилось.» / “Almost! The message is too general. Say what was added.”
**S7.right:** «Ajoyib! Bu versiyani o'zingiz saqladingiz.» / «Отлично! Эту версию ты сохранил сам.» / “Great! You saved this version yourself.”

**E2.say[0]:** «Darsning boshida men commit hamma fayllarni o'zi saqlaydi degan edim. Endi bilamiz: unday emas. Commit faqat tayyorlov qutisidagini saqlaydi. Quti bo'sh bo'lsa, saqlaydigan narsa yo'q.» / «В начале урока я сказал, что commit сам сохраняет все файлы. Теперь знаем: это не так. Commit сохраняет только то, что в подготовке. Если она пустая, сохранять нечего.» / “At the start I said commit saves all the files by itself. Now we know that’s not true. Commit saves only what’s in staging. If it’s empty, there’s nothing to save.”
**E2.say[1]:** «Demak, o'zgartirdik, add, commit. Doirachalar ko'payib boryapti. Kim, qachon va nimani o'zgartirganini qanday ko'ramiz? Keyingi darsda!» / «Итак: изменил, add, commit. Кружков становится всё больше. Как посмотреть, кто, когда и что поменял? На следующем уроке!» / “So: change, add, commit. The circles keep adding up. How do we see who changed what and when? In the next lesson!”
**E2.roles:** «add — tayyorlov qutisiga» · «commit -m — versiya va nom» · «status — nima o'zgardi» · «o'zgartir → add → commit» (ru/en — тот же смысл)
**E2.eyebrow:** «Keyingi dars: Tarix: log va diff» / «Следующий урок: История: log и diff» / “Next lesson: History: log and diff”

## 4. Итог
passed — правки A–C предлагаю принять.
