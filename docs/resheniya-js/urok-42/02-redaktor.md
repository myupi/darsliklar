Редактор узбекского · Область: Урок 42 JS «setInterval и обратный отсчёт» (`lessons/javascript/24q2-tajmery.jsx`, n: 24, часть 2), шаг 2 «В0»
Запуск: 07.12.2026 · Версия: тексты к `urok-42/01-metodist.md` v1. Без агентов, кратко.

## 1. Ответы методисту
1. **META** — «42-dars. setInterval va teskari sanoq».
2. **Слова** — «teskari sanoq» (обратный отсчёт), «takrorlaydi», «taymer raqami» (номер таймера) — естественно; «id» в речи — «aydi».

## 2. Замечания
1. **H2:** первая фраза — мост 41 дословно; вторая — «Buning uchun setInterval bor: u funksiyani har safar qaytadan ishga tushiradi.»; конец — «Olti soniyadan keyin konsolda nima bo'ladi?».
2. **Отрицательные числа** в речи — «minus bir», «minus ikki».
3. **Серая строка** — «Interval to'xtatilmadi — kuzatishni biz to'xtatdik»: правда (предел 1000 вызовов).
4. **«xato», «chaqiruv», «ya'ni»** — нет.

## 3. Тексты

### META, UI, OUT
```
META.lessonTitle → L3("42-dars. setInterval va teskari sanoq", 'Урок 42. setInterval и обратный отсчёт', 'Lesson 42. setInterval and the countdown')
UI.next → L3("Yakuniy loyiha", 'Финальный проект', 'Final project')
UI.time, timers, waiting, fired, noFn, codeDone, numToo — Урок 41
UI.every → L3("har {ms} ms", 'каждые {ms} мс', 'every {ms} ms') · UI.running → L3("ishlayapti", 'работает', 'running') · UI.stopped → L3("to'xtadi", 'остановлен', 'stopped')
UI.timerNo → L3("raqami {n}", 'номер {n}', 'number {n}')
UI.endless → L3("Interval to'xtatilmadi — kuzatishni biz to'xtatdik", 'Интервал не остановлен — мы просто перестали смотреть', 'The interval wasn’t stopped; we just stopped watching')
OUT.start → L3("Start!", 'Старт!', 'Go!') · OUT.sec → `${sec} soniya` / `${sec} сек.` / `${sec} s`
OUT.timeUp → `Vaqt tugadi! ${score} ochko` / `Время вышло! ${score} очков` / `Time’s up! ${score} points`
OUT.flew → L3("Uchdik!", 'Полетели!', 'Liftoff!') · OUT.ready → L3("Tayyor!", 'Готово!', 'Done!') · OUT.full → L3("To'ldi!", 'Полно!', 'Full!')
OUT.click → L3("Ko'proq bos!", 'Жми быстрее!', 'Click fast!') · OUT.stop → L3("Stop", 'Стоп', 'Stop')
```

### H2
```
C.h2.say[0] → L3("Bir marta emas, har soniyada takrorlansa-chi — masalan, o'n, to'qqiz, sakkiz…? Buning uchun setInterval bor: u funksiyani har safar qaytadan ishga tushiradi. Men uchdan sanadim. Olti soniyadan keyin konsolda nima bo'ladi?",
 'А если повторять не один раз, а каждую секунду — например, десять, девять, восемь…? Для этого есть setInterval: он запускает функцию снова и снова. Я начал с трёх. Что будет в консоли через шесть секунд?',
 'What if it repeats every second instead of once, like ten, nine, eight…? That’s what setInterval is for: it runs the function again and again. I started from three. What will the console show after six seconds?')
C.h2.right → L3("Topdingiz: nol ham, minus sonlar ham chiqdi.", 'Верно: вышли и ноль, и минусы.', 'Right: zero and negative numbers came out too.')
C.h2.wrong → L3("Konsolda nol ham, minus sonlar ham bor.", 'В консоли и ноль, и минусы.', 'The console shows zero and negative numbers too.')
C.h2.say[1] → L3("Minus bir, minus ikki… U to'xtamayapti! Men birda o'zi to'xtaydi, deb o'ylagandim.", 'Минус один, минус два… Он не останавливается! А я думал, на единице он сам остановится.', 'Minus one, minus two… It won’t stop! I thought it would stop by itself at one.')
C.h2.askDone → L3("Topishmoq: setInterval o'zi to'xtaydimi?", 'Загадка: setInterval останавливается сам?', 'Riddle: does setInterval stop by itself?')
```

### S1
```
C.s1.say → L3("Vaqt chizig'iga qarang — taymer necha marta ishlaydi?", 'Смотри на полосу времени — сколько раз сработает таймер?', 'Look at the time strip: how many times will the timer fire?')
C.s1.riddle → L3("Mana! setInterval o'zi hech qachon to'xtamaydi — u har soniyada funksiyani qayta-qayta ishga tushiraveradi. Uni biz to'xtatishimiz kerak.",
 'Вот! setInterval сам никогда не останавливается — он запускает функцию каждую секунду снова и снова. Остановить его должны мы.',
 'There! setInterval never stops by itself: it keeps running the function every second. We have to stop it.')
C.s1.steps[0] → L3("setInterval taymer raqamini beradi — uni id qutisiga soldik. Nolni ko'rsatgach, clearInterval shu raqam bilan taymerni to'xtatdi.", 'setInterval отдаёт номер таймера — мы положили его в коробку id. Когда показали ноль, clearInterval остановил таймер по этому номеру.', 'setInterval gives back a timer number, and we put it in the id box. After showing zero, clearInterval stopped the timer by that number.')
C.s1.steps[1] → L3("Endi sahifa sanaydi: besh, to'rt, uch, ikki, bir, nol — va «Start!».", 'Теперь считает страница: пять, четыре, три, два, один, ноль — и «Старт!».', 'Now the page counts: five, four, three, two, one, zero, and “Go!”.')
C.s1.help[0] → L3("Vaqt chizig'i, Xotiradagi raqam va taymerlar ro'yxatiga qarang.", 'Смотри на полосу времени, номер в «Памяти» и список таймеров.', 'Look at the time strip, the number in Memory and the timer list.')
C.s1.help[1] → L3("setInterval to'xtatilguncha takrorlaydi. To'xtatish uchun uning raqami kerak — clearInterval ga beriladi.", 'setInterval повторяет, пока его не остановят. Чтобы остановить, нужен его номер — его отдают clearInterval.', 'setInterval repeats until it’s stopped. To stop it you need its number, which you give to clearInterval.')
C.s1.help[2] → L3("Hayotda: metronom to'xtatmaguningizcha chiqillayveradi.", 'В жизни: метроном тикает, пока его не остановишь.', 'In real life: a metronome keeps ticking until you stop it.')
```

### S2
```
C.s2.say → L3("Endi siz ayting: taymer qanday ishlaydi?", 'Теперь ты скажи: как сработает таймер?', 'Now you say: how will the timer behave?')
C.s2.rounds[0].no.two → L3("Yarim soniyada bir marta — bir soniyada ikki marta, ikki soniyada to'rt marta.", 'Раз в полсекунды — за секунду два раза, за две секунды четыре.', 'Once every half second: twice a second, four times in two seconds.')
C.s2.rounds[0].no.one → L3("setInterval bir marta emas — takrorlaydi.", 'setInterval — не один раз, он повторяет.', 'setInterval isn’t just once; it repeats.')
C.s2.rounds[0].no.inf → L3("Ikki soniyada — cheksiz emas, sanab bo'ladi.", 'За две секунды — не бесконечно, можно посчитать.', 'In two seconds it isn’t endless; you can count them.')
C.s2.rounds[1].no.stops → L3("clearInterval taymer raqamini kutadi, funksiya nomini emas — taymer ishlayveradi.", 'clearInterval ждёт номер таймера, а не имя функции — таймер продолжает работать.', 'clearInterval wants the timer number, not the function name, so the timer keeps going.')
C.s2.rounds[1].no.err → L3("Qizil xabar yo'q: clearInterval begona narsani shunchaki e'tiborsiz qoldiradi.", 'Красного нет: clearInterval просто не замечает чужое.', 'No red message: clearInterval just ignores something that isn’t a timer number.')
C.s2.rounds[1].no.later → L3("Taymer umuman to'xtamaydi.", 'Таймер вообще не останавливается.', 'The timer doesn’t stop at all.')
C.s2.rounds[2].no.every → L3("Qavs bor — funksiya darrov bir marta ishladi, takrorlanadigan narsa qolmadi.", 'Есть скобки — функция сработала сразу один раз, повторять нечего.', 'There are brackets, so the function ran once at once, and nothing is left to repeat.')
C.s2.rounds[2].no.err → L3("Qizil xabar yo'q: funksiya bor, u erta ishladi.", 'Красного нет: функция есть, она сработала рано.', 'No red message: the function exists; it ran early.')
C.s2.rounds[2].no.none → L3("Bir marta baribir ishladi — darrov.", 'Один раз всё же сработала — сразу.', 'It did run once, right away.')
C.s2.twinNo → L3("Vaqt chizig'i va taymerlar ro'yxatiga qarang.", 'Посмотри на полосу времени и список таймеров.', 'Look at the time strip and the timer list.')
C.s2.hints → R1: L3("Bir soniyada necha marta?", 'Сколько раз за секунду?', 'How many times a second?') / L3("Ikki soniyada-chi?", 'А за две секунды?', 'And in two seconds?')
            R2: L3("clearInterval ga nima berilgan?", 'Что отдали clearInterval?', 'What was given to clearInterval?') / L3("Taymer raqami qaysi qutida?", 'В какой коробке номер таймера?', 'Which box holds the timer number?')
            R3: L3("Funksiya nomidan keyin nima turibdi?", 'Что стоит после имени функции?', 'What comes after the function name?') / L3("Qavs bilan funksiya qachon ishlaydi?", 'Когда срабатывает функция со скобками?', 'When does a function with brackets run?')
C.s2.ok → L3("Takrorlanuvchi taymerni bilasiz!", 'Ты знаешь повторяющийся таймер!', 'You know the repeating timer!')
```

### S3
```
C.s3.say → L3("Endi navbat sizda! Poyga oldidan sanoq.", 'Теперь ты! Отсчёт перед гонкой.', 'Your turn! The countdown before the race.')
C.s3.rounds[0].goal → L3("Kerak: har soniyada bir marta", 'Нужно: раз в секунду', 'Goal: once every second')
C.s3.rounds[0].ask → L3("Vaqtni yozing", 'Впиши время', 'Type the time')
C.s3.rounds[0].msgs.seconds, tooLong, unit — Урок 41
C.s3.rounds[0].msgs.wrongTime → L3("Oraliq boshqa chiqdi — chiziqqa qarang.", 'Промежуток вышел другой — посмотри на полосу.', 'The gap came out different. Look at the strip.')
C.s3.rounds[0].hints → L3("Bir soniya necha millisekund?", 'Сколько миллисекунд в секунде?', 'How many milliseconds are in a second?') / L3("O'tgan darsdagi taymerda vaqtni qanday yozgandik?", 'Как мы писали время у таймера в прошлом уроке?', 'How did we write the time for the timer last lesson?')
C.s3.rounds[1].goal → L3("Kerak: taymer to'xtasin", 'Нужно: таймер остановится', 'Goal: the timer stops')
C.s3.rounds[1].ask → L3("clearInterval ga nima berilishini yozing", 'Впиши, что отдать clearInterval', 'Type what to give clearInterval')
C.s3.rounds[1].msgs.fnName → L3("Bu funksiya nomi — taymer to'xtamadi. Taymer raqami kerak.", 'Это имя функции — таймер не остановился. Нужен номер таймера.', 'That’s the function name, so the timer didn’t stop. You need the timer number.')
C.s3.rounds[1].msgs.quotedId → L3("Qo'shtirnoq ichida — matn, raqam emas: taymer to'xtamadi.", 'В кавычках — текст, а не номер: таймер не остановился.', 'In quotes it’s text, not a number, so the timer didn’t stop.')
C.s3.rounds[1].msgs.called42 → L3("Qavs bilan funksiya yana bir marta ishladi, taymer esa to'xtamadi.", 'Со скобками функция сработала ещё раз, а таймер не остановился.', 'With brackets the function ran one more time, and the timer didn’t stop.')
C.s3.rounds[1].hints → L3("setInterval nimani qaytaradi va u qayerda saqlangan?", 'Что возвращает setInterval и где это хранится?', 'What does setInterval give back, and where is it kept?') / L3("Birinchi qatorda qaysi quti ochilgan?", 'Какая коробка открыта в первой строке?', 'Which box is made in the first line?')
C.s3.rounds[2].goal → L3("Kerak: beshdan nolgacha, keyin to'xtash", 'Нужно: от пяти до нуля, потом стоп', 'Goal: five down to zero, then stop')
C.s3.rounds[2].ask → L3("Qachon to'xtash kerakligini yozing", 'Впиши, когда остановиться', 'Type when to stop')
C.s3.rounds[2].msgs.stopEarly → L3("Nol chiqmadi — taymer bir qadam erta to'xtadi.", 'Ноль не вышел — таймер остановился на шаг раньше.', 'Zero didn’t come out: the timer stopped one step early.')
C.s3.rounds[2].msgs.stopLate → L3("Minus bir chiqdi — taymer bir qadam kech to'xtadi.", 'Вышел минус один — таймер остановился на шаг позже.', 'Minus one came out: the timer stopped one step late.')
C.s3.rounds[2].msgs.never42 → L3("Taymer to'xtamadi — shart hech qachon true bo'lmadi.", 'Таймер не остановился — условие ни разу не стало true.', 'The timer didn’t stop: the condition never became true.')
C.s3.rounds[2].msgs.assign42 → L3("Bitta teng belgisi yozib qo'yadi: n buzildi.", 'Один знак равно записывает: n испорчен.', 'One equals sign writes, so n got ruined.')
C.s3.rounds[2].hints → L3("Nolni ko'rsatgandan keyin n nechaga teng bo'ladi?", 'Чему равно n после того, как показали ноль?', 'What is n after zero has been shown?') / L3("Qanday shart aynan o'sha paytda true bo'ladi?", 'Какое условие станет true именно тогда?', 'Which condition becomes true at exactly that moment?')
C.s3.rounds[2].hint3 → образец `if (k > 10) { clearInterval(t); }` (другой счёт)
C.s3.ok → L3("Sanoq to'g'ri to'xtaydi!", 'Отсчёт останавливается вовремя!', 'The countdown stops right on time!')
```

### S4
```
C.s4.say → L3("O'yinda setInterval nima qiladi? Uchta misol.", 'Что делает setInterval в игре? Три примера.', 'What does setInterval do in a game? Three examples.')
C.s4.steps[0] → L3("Sekundomer: har soniyada bitta qo'shiladi. Stop bosildi — to'xtadi.", 'Секундомер: каждую секунду прибавляется один. Нажали «Стоп» — остановился.', 'A stopwatch: one is added every second. “Stop” was pressed, and it stopped.')
C.s4.steps[1] → L3("Chiroq har yarim soniyada yonib-o'chadi, olti martadan keyin to'xtaydi.", 'Лампа мигает каждые полсекунды и после шести раз останавливается.', 'The lamp blinks every half second and stops after six times.')
C.s4.steps[2] → L3("Besh soniyada qancha ko'p bosasiz? Interval vaqtni sanaydi, bosish — ochkoni.", 'Сколько нажмёшь за пять секунд? Интервал считает время, нажатие — очки.', 'How many clicks in five seconds? The interval counts time; clicks count points.')
C.s4.help[0] → L3("Sahifa va taymerlar ro'yxatiga qarang.", 'Смотри на страницу и список таймеров.', 'Look at the page and the timer list.')
C.s4.help[1] → L3("Interval — o'yin soati, bosish — o'yinchining harakati, clearInterval — o'yin tugadi.", 'Интервал — часы игры, нажатие — ход игрока, clearInterval — конец игры.', 'The interval is the game clock, a click is the player’s move, and clearInterval is the end of the game.')
C.s4.help[2] → L3("Hayotda: sekundomerli hakam.", 'В жизни: судья с секундомером.', 'In real life: a referee with a stopwatch.')
```

### S5
```
C.s5.say → L3("Startdan oldin sanoqni yig'amiz.", 'Соберём отсчёт перед стартом.', 'Let’s build the countdown before the start.')
C.s5.goal → L3("Kerak: sahifada beshdan nolgacha, keyin «Start!»", 'Нужно: на странице от пяти до нуля, потом «Старт!»', 'Goal: five down to zero on the page, then “Go!”')
C.s5.ask → L3("Vaqt, shart va raqamni yig'ing", 'Собери время, условие и номер', 'Build the time, the condition and the number')
C.s5.msgs.stopNow → L3("Darrov «Start!» — shart birinchi soniyadayoq true bo'ldi.", 'Сразу «Старт!» — условие стало true в первую же секунду.', 'Straight to “Go!”: the condition was true from the very first second.')
C.s5.hints → L3("Qancha kutamiz, qachon to'xtaymiz, nima bilan to'xtatamiz?", 'Сколько ждём, когда стоп, чем останавливаем?', 'How long do we wait, when do we stop, and what do we stop it with?') / L3("Nol ko'rsatilgach n nechaga teng? Taymer raqami qaysi qutida?", 'Чему равно n после нуля? В какой коробке номер таймера?', 'What is n after zero? Which box holds the timer number?')
C.s5.ok → L3("Start!", 'Старт!', 'Go!')
```
`C.s5.ok` — одно слово, звучит; годится. `stopEarly`, `fnName`, `seconds` — тексты S3.

### S6
```
C.s6.say → L3("Uchta sanoq buzilgan. Vaqt chizig'iga qarang!", 'Три отсчёта сломаны. Смотри на полосу времени!', 'Three countdowns are broken. Look at the time strip!')
C.s6.rounds[0].why → L3("clearInterval ga funksiya nomi emas, taymer raqami beriladi.", 'clearInterval отдают не имя функции, а номер таймера.', 'You give clearInterval the timer number, not the function name.')
C.s6.rounds[1].why → L3("Raqamni to'xtatish uchun uni oldin qutiga saqlash kerak.", 'Чтобы остановить по номеру, его сначала нужно сохранить в коробку.', 'To stop by number, you first have to save the number in a box.')
C.s6.rounds[2].why → L3("Teskari sanoqda n kamayishi kerak — aks holda nolga hech yetmaydi.", 'В обратном отсчёте n должен уменьшаться — иначе до нуля не дойти.', 'In a countdown n has to go down; otherwise it never reaches zero.')
C.s6.hints → R1: L3("Taymerlar ro'yxati nima deyapti?", 'Что говорит список таймеров?', 'What does the timer list say?') / L3("clearInterval ga nima berilgan?", 'Что отдали clearInterval?', 'What was given to clearInterval?')
            R2: L3("Qizil xabar nima deyapti?", 'Что говорит красное сообщение?', 'What does the red message say?') / L3("id qutisi qayerda ochilishi kerak edi?", 'Где должна была появиться коробка id?', 'Where should the id box have been made?')
            R3: L3("Sonlar qayoqqa ketyapti?", 'Куда идут числа?', 'Which way are the numbers going?') / L3("n har safar qanday o'zgaryapti?", 'Как каждый раз меняется n?', 'How does n change each time?')
C.s6.ok → L3("Uchala sanoq to'xtaydi!", 'Все три отсчёта останавливаются!', 'All three countdowns stop!')
```

### S7
```
C.s7.say → L3("Endi o'z intervalingiz — namunasiz! Kartochkani tanlang.", 'Теперь свой интервал — без образца! Выбери карточку.', 'Now your own interval, no example! Pick a card.')
C.s7.cards → «Raketa» / «Ракета» / “Rocket”; «Sekundomer» / «Секундомер» / “Stopwatch”; «Tanga yomg'iri» / «Монетный дождь» / “Coin rain”
C.s7.cardGoal[0] → L3("Kerak: o'ndan nolgacha har soniyada, keyin «Uchdik!»", 'Нужно: от десяти до нуля каждую секунду, потом «Полетели!»', 'Goal: ten down to zero every second, then “Liftoff!”')
C.s7.cardGoal[1] → L3("Kerak: noldan beshgacha har soniyada, keyin «Tayyor!»", 'Нужно: от нуля до пяти каждую секунду, потом «Готово!»', 'Goal: zero up to five every second, then “Done!”')
C.s7.cardGoal[2] → L3("Kerak: har yarim soniyada bitta tanga, o'nta bo'lganda «To'ldi!»", 'Нужно: каждые полсекунды одна монета, на десяти — «Полно!»', 'Goal: one coin every half second, and “Full!” at ten')
C.s7.check → ☐ L3("qadam kartochkadagidek", 'шаг как на карточке', 'the step matches the card') · ☐ L3("oraliq kartochkadagidek", 'промежуток как на карточке', 'the gap matches the card') · ☐ L3("oxirida — kartochkadagi yozuv", 'в конце — надпись с карточки', 'at the end: the card’s message') · ☐ L3("taymer to'xtadi", 'таймер остановлен', 'the timer stopped')
C.s7.msgs.wrongStep → L3("Sonlar boshqa qadam bilan o'zgaryapti — kartochkaga qarang.", 'Числа меняются с другим шагом — посмотри на карточку.', 'The numbers change by a different step. Check the card.')
C.s7.msgs.noFinal → L3("Taymer to'xtadi, lekin oxirgi yozuv chiqmadi.", 'Таймер остановился, но итоговая надпись не появилась.', 'The timer stopped, but the final message didn’t appear.')
C.s7.hints[0] → L3("Har safar n qanday o'zgaradi va qachon to'xtash kerak?", 'Как каждый раз меняется n и когда остановиться?', 'How does n change each time, and when should it stop?')
C.s7.hints[1] → L3("Taymer raqamini qayerga saqlaysiz? To'xtagach sahifaga nima yoziladi?", 'Куда сохранишь номер таймера? Что написать на странице после остановки?', 'Where will you save the timer number? What goes on the page once it stops?')
C.s7.ok → L3("Intervalingiz o'z vaqtida to'xtaydi!", 'Твой интервал останавливается вовремя!', 'Your interval stops right on time!')
```
Остальные причины — тексты S3 и Урока 41; `empty`, `syntax8`, `notDef7`, `other8`, `hints[2]` — как в Уроке 41.

### E2
```
C.e2.roles.si → L3("setInterval(funksiya, ms) — qayta-qayta", 'setInterval(функция, мс) — снова и снова', 'setInterval(function, ms): again and again')
C.e2.roles.id → L3("let id = … — taymer raqami", 'let id = … — номер таймера', 'let id = …: the timer number')
C.e2.roles.ci → L3("clearInterval(id) — to'xta", 'clearInterval(id) — стоп', 'clearInterval(id): stop')
C.e2.roles.cond → L3("to'xtash sharti — funksiya ichida", 'условие остановки — внутри функции', 'the stop condition goes inside the function')
C.e2.say.riddle → L3("setInterval o'zi to'xtaydi, deb o'ylagandim. To'xtamas ekan — uni raqami bilan biz to'xtatamiz.", 'Я думал, setInterval сам остановится. А он не останавливается — его останавливаем мы, по номеру.', 'I thought setInterval would stop by itself. It doesn’t; we stop it by its number.')
C.e2.say.si → L3("setInterval funksiyani har safar qayta ishga tushiradi va taymer raqamini beradi. clearInterval shu raqam bilan uni to'xtatadi.", 'setInterval запускает функцию снова и снова и отдаёт номер таймера. clearInterval по этому номеру его останавливает.', 'setInterval runs the function again and again and gives back a timer number. clearInterval stops it by that number.')
C.e2.say.own → L3("Mana sizning intervalingiz.", 'Вот твой интервал.', 'Here’s your interval.')
C.e2.say.ownKodi → L3("Mana mening raketam.", 'А вот моя ракета.', 'And here’s my rocket.')
C.e2.say.bridge → L3("Biz qutilar, shartlar, funksiyalar, massivlar, sahifa, bosishlar, tasodif va taymerlarni o'rgandik. Endi hamma bilganlarimizni bitta o'yinga yig'sak-chi? Bu — oxirgi, eng katta darsimiz!",
 'Мы изучили коробки, условия, функции, массивы, страницу, нажатия, случайность и таймеры. А что, если собрать всё, что мы знаем, в одну игру? Это наш последний и самый большой урок!',
 'We’ve learned boxes, conditions, functions, arrays, the page, clicks, chance and timers. What if we put everything we know into one game? That’s our last and biggest lesson!')
```

## 4. Правки на подтверждение
- **A** — H2: вторая фраза и конец (п. 2.1).
- **B** — `C.s1.say` не повторяет Урок 41 (раздел 3, S1).
- **C** — `stopNow` (S5, `>`).
- **D** — мост: концовка «Bu — oxirgi, eng katta darsimiz!»; `UI.next` Урока 43 «Yakuniy loyiha» / «Финальный проект» / “Final project” (RU = `_course.js` n: 25).

## 5. Сверка с Уроком 41
1. Первая фраза H2 = вопрос моста 41/03 п. 3.5 дословно.
2. META = `UI.next` 41.
3. Вторая фраза и конец H2, концовка моста, зачин S7 — не повторяют 31–41.
