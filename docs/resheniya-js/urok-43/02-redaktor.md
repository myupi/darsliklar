Редактор узбекского · Область: Урок 43 JS «Финальный проект» (`lessons/javascript/25-final-proekt.jsx`, n: 25, `final: true`), шаг 2 «В0»
Запуск: 07.12.2026 · Версия: тексты к `urok-43/01-metodist.md` v1. Без агентов, кратко: причины, которых нет ниже, — тексты уроков, откуда они взяты (`01`, таблица станций).

## 1. Ответы методисту
1. **META** — «43-dars. Yakuniy loyiha»; игра — «Tanga ovi» / «Охота за монетами» / “Coin Hunt”.
2. **Станции** — «Ma'lumotlar», «Kataklar», «Tasodifiy katak», «Tanga», «Bosish», «Ochko», «Vaqt» (RU/EN — раздел 3).
3. **Финальная фраза** — «Endi o'z o'yiningizni o'zingiz yasay olasiz!» / «Теперь ты можешь сделать свою игру — от первой строки до последней!» / “Now you can make your own game!”.

## 2. Замечания
1. **S1:** первая фраза — мост 42 дословно. Загадка — мнение, обе кнопки засчитываются; ответ «Bilganlarimiz yetadi» хвалить не сразу — в S12.
2. **Станции** — речь короткая (одна-две фразы): тема станции названа словами курса, а не номером урока.
3. **S12** — без названий других модулей и без «keyingi dars».
4. **«xato», «chaqiruv», «ya'ni»** — нет.

## 3. Тексты

### META, UI, OUT
```
META.lessonTitle → L3("43-dars. Yakuniy loyiha", 'Урок 43. Финальный проект', 'Lesson 43. Final project')
UI.game → L3("Tanga ovi", 'Охота за монетами', 'Coin Hunt')
UI.stations → L3(["Ma'lumotlar","Kataklar","Tasodifiy katak","Tanga","Bosish","Ochko","Vaqt"], ['Данные','Клетки','Случайная клетка','Монета','Нажатие','Очки','Время'], ['Data','Cells','Random cell','Coin','Click','Score','Time'])
UI.stationDone → L3("Bekat tayyor", 'Станция готова', 'Station done')
UI.again → L3("Yana o'ynash", 'Сыграть ещё', 'Play again')
UI.topics → L3(["qutilar","shartlar","funksiyalar","massivlar va sikllar","obyektlar","sahifa","hodisalar","massiv buyruqlari","shablonlar","tasodif","taymerlar"], ['коробки','условия','функции','массивы и циклы','объекты','страница','события','команды массивов','шаблоны','случайность','таймеры'], ['boxes','conditions','functions','arrays and loops','objects','the page','events','array commands','templates','chance','timers'])
OUT.score → `Ochko: ${score}` / `Очки: ${score}` / `Score: ${score}`
OUT.time → `Vaqt: ${time}` / `Время: ${time}` / `Time: ${time}`
OUT.over → `O'yin tugadi! ${score} ochko` / `Игра окончена! Очков: ${score}` / `Game over! ${score} points`
OUT.opt → L3(["Kerak — yangi buyruqlar","Bilganlarimiz yetadi"], ['Нужны новые команды','Хватит того, что знаем'], ['We need new commands','What we know is enough'])
```

### S1
```
C.s1.say[0] → L3("Endi hamma bilganlarimizni bitta o'yinga yig'sak-chi? Mana mening o'yinim — «Tanga ovi». Tanga har soniyada boshqa katakka sakraydi. Ulgursangiz — ochko. O'n soniya! Ko'ring!",
 'А что, если собрать всё, что мы знаем, в одну игру? Вот моя игра — «Охота за монетами». Монета каждую секунду прыгает в другую клетку. Успел нажать — очко. Десять секунд! Смотри!',
 'What if we put everything we know into one game? Here’s my game: Coin Hunt. Every second the coin jumps to a different cell. Catch it, and you score. Ten seconds! Watch!')
C.s1.say[1] → L3("Voy! O'yin kodi sochilib ketdi — sahifa bo'm-bo'sh. Uni qaytarishimiz kerak. Lekin menimcha, haqiqiy o'yin uchun yangi, qiyin buyruqlar kerak. Siz nima deysiz?",
 'Ой! Код игры рассыпался — страница пустая. Нужно его вернуть. Но, по-моему, для настоящей игры нужны новые, сложные команды. А ты как думаешь?',
 'Oops! The game’s code fell apart, and the page is empty. We need to bring it back. But I think a real game needs new, hard commands. What do you think?')
C.s1.after → L3("Ko'ramiz! Yetti bekatdan o'tib, o'yinni qaytaramiz.", 'Посмотрим! Пройдём семь станций и вернём игру.', 'We’ll see! Let’s go through seven stations and bring the game back.')
C.s1.askDone → L3("Topishmoq: o'yin uchun yangi buyruqlar kerakmi?", 'Загадка: нужны ли для игры новые команды?', 'Riddle: does a game need new commands?')
```

### Станции (`say` · `goal` · `ask` · вторая ступень · `ok`)
```
S2 say → L3("Birinchi bekat — ma'lumotlar. O'yin nimani eslab qolishi kerak?", 'Первая станция — данные. Что игра должна помнить?', 'First station: data. What does the game need to remember?')
S2 R1 goal → L3("Kerak: o'yin boshida ochko nol", 'Нужно: в начале игры ноль очков', 'Goal: zero points at the start')
S2 R2 goal → L3("Kerak: o'yin o'n soniya davom etsin", 'Нужно: игра длится десять секунд', 'Goal: the game lasts ten seconds')
S2 ask → L3("Qutiga boshlang'ich qiymatni yozing", 'Впиши начальное значение коробки', 'Type the box’s starting value')
S2 msgs.quotedNum → L3("Qo'shtirnoqda — matn: keyin ochko qo'shilmaydi, yopishadi.", 'В кавычках — текст: потом очки не сложатся, а склеятся.', 'In quotes it’s text: later the points won’t add, they’ll stick together.')
S2 msgs.constLet → L3("Vaqt kamayadi — const qutini o'zgartirib bo'lmaydi, qizil xabar.", 'Время уменьшается — коробку const менять нельзя — красное.', 'The time goes down, and a const box can’t change, so it’s red.')
S2 hint2 → L3("O'yin boshida ochko qancha? Necha soniya o'ynaymiz?", 'Сколько очков в начале игры? Сколько секунд играем?', 'How many points at the start? How many seconds do we play?')
S2 ok → L3("O'yin endi ochko va vaqtni eslaydi!", 'Теперь игра помнит очки и время!', 'Now the game remembers the score and the time!')

S3 say → L3("Ikkinchi bekat — kataklar. To'qqizta katakni qo'lda yozmaymiz — sikl yasaydi.", 'Вторая станция — клетки. Девять клеток руками не пишем — их делает цикл.', 'Second station: cells. We don’t write nine cells by hand; a loop makes them.')
S3 goal → L3("Kerak: maydonda to'qqizta katak", 'Нужно: на поле девять клеток', 'Goal: nine cells on the board')
S3 ask → L3("Sikl necha marta aylanishini yozing", 'Впиши, сколько раз повторится цикл', 'Type how many times the loop runs')
S3 msgs.cells → L3("Maydonda {n} ta katak chiqdi — to'qqizta kerak.", 'На поле вышло клеток: {n} — нужно девять.', '{n} cells came out on the board; you need nine.')
S3 hint2 → L3("i noldan boshlanadi. To'qqiz marta aylanishi uchun shart qanday bo'ladi?", 'i начинается с нуля. Какое условие даст девять кругов?', 'i starts at zero. What condition gives nine laps?')
S3 ok → L3("To'qqizta katak tayyor!", 'Девять клеток готовы!', 'Nine cells are ready!')

S4 say → L3("Uchinchi bekat — tasodif. Tanga qaysi katakka sakraydi?", 'Третья станция — случайность. В какую клетку прыгнет монета?', 'Third station: chance. Which cell will the coin jump to?')
S4 goal → L3("Kerak: istalgan katak tasodifan", 'Нужно: любая клетка случайно', 'Goal: any cell, at random')
S4 ask → L3("Tasodifiy katakni yozing", 'Впиши случайную клетку', 'Type the random cell')
S4 hint2 → L3("Kataklar qaysi ro'yxatda? Tasodifiy indeksni qanday yasaymiz?", 'В каком списке клетки? Как сделать случайный индекс?', 'Which list holds the cells? How do we make a random index?')
S4 ok → L3("Tanga endi istalgan katakka sakraydi!", 'Теперь монета прыгает в любую клетку!', 'Now the coin jumps to any cell!')

S5 say → L3("To'rtinchi bekat — tanga. Yangi tanga chiqishidan oldin eskisini olib tashlash kerak.", 'Четвёртая станция — монета. Прежде чем появится новая, старую надо убрать.', 'Fourth station: the coin. Before a new one appears, the old one has to go.')
S5 goal → L3("Kerak: maydonda doim bitta tanga", 'Нужно: на поле всегда одна монета', 'Goal: always one coin on the board')
S5 ask → L3("forEach ga funksiyani bering", 'Отдай forEach функцию', 'Give forEach the function')
S5 msgs.twoCoins → L3("Tangalar ko'payib ketdi — eskilari olib tashlanmayapti.", 'Монет становится больше — старые не убираются.', 'The coins are multiplying: the old ones aren’t being removed.')
S5 hint2 → L3("Har bir katakdan tangani qaysi funksiya oladi?", 'Какая функция убирает монету с каждой клетки?', 'Which function removes the coin from each cell?')
S5 ok → L3("Maydonda doim bitta tanga!", 'На поле всегда одна монета!', 'Always one coin on the board!')

S6 say → L3("Beshinchi bekat — bosish. Ochko faqat tangani bosganda qo'shilsin.", 'Пятая станция — нажатие. Очко — только за нажатие на монету.', 'Fifth station: the click. A point only for clicking the coin.')
S6 goal → L3("Kerak: tangani bosish — ochko, boshqa katak — yo'q", 'Нужно: нажал на монету — очко, на другую клетку — нет', 'Goal: clicking the coin scores, any other cell doesn’t')
S6 ask → L3("Shartni yozing", 'Впиши условие', 'Type the condition')
S6 msgs.anyClick → L3("Ochko istalgan katak uchun qo'shilyapti — shart tangani tekshirmayapti.", 'Очко даётся за любую клетку — условие не проверяет монету.', 'Any cell scores: the condition doesn’t check for the coin.')
S6 msgs.never6 → L3("Tangani bossangiz ham ochko yo'q — shart hech qachon true emas.", 'Даже за монету очков нет — условие ни разу не true.', 'Even the coin doesn’t score: the condition is never true.')
S6 msgs.noEvent → L3("target hodisada bo'ladi: event, nuqta, target — qizil xabar.", 'target бывает у события: event, точка, target — красное.', 'target belongs to the event: event, dot, target. It’s red.')
S6 hint2 → L3("Qaysi katak bosildi va tanga qaysi katakda?", 'Какую клетку нажали и в какой клетке монета?', 'Which cell was clicked, and which cell has the coin?')
S6 ok → L3("Ochko faqat tanga uchun!", 'Очко — только за монету!', 'Points only for the coin!')

S7 say → L3("Oltinchi bekat — ochko sahifada. Shablonni eslang!", 'Шестая станция — очки на странице. Вспомни шаблон!', 'Sixth station: the score on the page. Remember templates!')
S7 goal → L3("Kerak: sahifada «Ochko: N»", 'Нужно: на странице «Очки: N»', 'Goal: “Score: N” on the page')
S7 ask → L3("Sahifaga nima yozilishini yozing", 'Впиши, что написать на странице', 'Type what goes on the page')
S7 hint2 → L3("Qaysi qo'shtirnoq qo'yish joyini ishlatadi? Ochko qaysi qutida?", 'Какие кавычки включают место вставки? В какой коробке очки?', 'Which quotes make a slot work? Which box holds the score?')
S7 ok → L3("Ochko sahifada!", 'Очки на странице!', 'The score is on the page!')

S8 say → L3("Oxirgi bekat — vaqt. O'yin nolda tugashi kerak.", 'Последняя станция — время. Игра должна закончиться на нуле.', 'Last station: time. The game has to end at zero.')
S8 R1 goal → L3("Kerak: vaqt nolga yetganda o'yin tugaydi", 'Нужно: когда время дойдёт до нуля, игра кончится', 'Goal: the game ends when the time reaches zero')
S8 R1 ask → L3("Shartdagi belgini yozing", 'Впиши знак в условии', 'Type the sign in the condition')
S8 R2 goal → L3("Kerak: o'yin tugagach tanga sakramasin", 'Нужно: после конца игры монета не прыгает', 'Goal: the coin stops jumping when the game ends')
S8 R2 ask → L3("Tanga taymerini to'xtating", 'Останови таймер монеты', 'Stop the coin’s timer')
S8 hint2 → R1: L3("Vaqt qaysi songa yetganda tugaydi?", 'На каком числе время кончается?', 'At what number does time run out?') / R2: L3("Tanga taymerining raqami qaysi qutida?", 'В какой коробке номер таймера монеты?', 'Which box holds the coin timer’s number?')
S8 ok → L3("O'yin o'z vaqtida tugaydi!", 'Игра кончается вовремя!', 'The game ends on time!')
```
Третья ступень у станций — образец на другой игре (свои имена), как в уроках.

### S9
```
C.s9.say → L3("O'yin qaytdi! Endi siz o'ynaysiz — o'n soniya. Boshladikmi?", 'Игра вернулась! Теперь играешь ты — десять секунд. Начинаем?', 'The game is back! Now you play, for ten seconds. Shall we start?')
C.s9.end → L3("{n} ochko! Zo'r!", 'Очков: {n}! Здорово!', '{n} points! Great!')
C.s9.endZero → L3("Bu safar ochko yo'q — yana bir bor urinib ko'ring!", 'В этот раз очков нет — попробуй ещё раз!', 'No points this time. Give it another go!')
```

### S10
```
C.s10.say → L3("Uchta o'yin buzilgan — har birida ikki mavzu to'qnashgan. Topa olasizmi?", 'Три игры сломаны — в каждой столкнулись две темы. Найдёшь?', 'Three games are broken, and each one mixes two topics. Can you find the problem?')
C.s10.rounds[0].goal → L3("Kerak: tangani bosganda ochko o'ssin", 'Нужно: за нажатие на монету очки растут', 'Goal: the score goes up when you click the coin')
C.s10.rounds[0].why → L3("score + 1 faqat hisoblaydi, qutiga yozmaydi. score++ yoki += kerak.", 'score + 1 только считает, в коробку не записывает. Нужно score++ или +=.', 'score + 1 only calculates; it doesn’t write to the box. You need score++ or +=.')
C.s10.rounds[1].goal → L3("Kerak: tanga har doim maydonda", 'Нужно: монета всегда на поле', 'Goal: the coin is always on the board')
C.s10.rounds[1].why → L3("Indekslar noldan: bitta qo'shilsa, bo'sh katak tushadi — undefined da classList yo'q.", 'Индексы с нуля: плюс один — и выпадает пустая ячейка, а у undefined нет classList.', 'Indexes start at zero: add one and an empty cell comes up, and undefined has no classList.')
C.s10.rounds[2].goal → L3("Kerak: o'yin tugagach tanga to'xtasin", 'Нужно: после конца игры монета останавливается', 'Goal: the coin stops when the game ends')
C.s10.rounds[2].why → L3("Har bir interval o'z raqami bilan to'xtatiladi — ikkalasini ham to'xtatish kerak.", 'Каждый интервал останавливают его номером — нужно остановить оба.', 'Each interval is stopped by its own number, so both have to be stopped.')
C.s10.hints → R1: L3("Ochko qutisida nima bo'lyapti?", 'Что происходит в коробке очков?', 'What’s happening in the score box?') / L3("Qaysi yozuv qutiga qiymat yozadi?", 'Какая запись кладёт значение в коробку?', 'Which way of writing puts a value into the box?')
              R2: L3("Chiziqda qaysi indeks ortiqcha?", 'Какой индекс на полосе лишний?', 'Which index on the strip is extra?') / L3("Massivning birinchi indeksi qancha?", 'Какой первый индекс у массива?', 'What’s an array’s first index?')
              R3: L3("Nechta taymer ishlayapti va nechtasi to'xtadi?", 'Сколько таймеров работает и сколько остановлено?', 'How many timers are running, and how many stopped?') / L3("Tanga taymerining raqami qaysi qutida?", 'В какой коробке номер таймера монеты?', 'Which box holds the coin timer’s number?')
C.s10.ok → L3("Uchala o'yin ishlayapti!", 'Все три игры работают!', 'All three games work!')
```

### S11
```
C.s11.say → L3("Endi o'yin sizniki! Vaqtni, tezlikni va yakuniy yozuvni o'zingiz tanlang.", 'Теперь игра твоя! Выбери время, скорость и итоговую надпись.', 'Now the game is yours! Choose the time, the speed and the final message yourself.')
C.s11.check → ☐ L3("vaqt — besh soniyadan o'ttiz soniyagacha", 'время — от пяти до тридцати секунд', 'time: from five to thirty seconds') · ☐ L3("tezlik — to'rt yuzdan ming besh yuz millisekundgacha", 'скорость — от четырёхсот до полутора тысяч миллисекунд', 'speed: from four hundred to fifteen hundred milliseconds') · ☐ L3("yakuniy yozuvda ochko bor", 'в итоговой надписи есть очки', 'the final message shows the score') · ☐ L3("o'yin boshlanadi va tugaydi", 'игра начинается и кончается', 'the game starts and ends')
C.s11.msgs.tooShort → L3("Juda qisqa — o'ynab ulgurmaysiz.", 'Слишком коротко — не успеешь поиграть.', 'Too short: there’s no time to play.')
C.s11.msgs.tooLongT → L3("Juda uzoq — zerikib qolasiz. O'ttiz soniyagacha.", 'Слишком долго — станет скучно. До тридцати секунд.', 'Too long: it’ll get boring. Up to thirty seconds.')
C.s11.msgs.tooFast → L3("Tanga juda tez — bosib bo'lmaydi.", 'Монета слишком быстрая — не нажать.', 'The coin is too fast to click.')
C.s11.msgs.tooSlow → L3("Tanga juda sekin — o'yin oson bo'lib qoladi.", 'Монета слишком медленная — игра станет лёгкой.', 'The coin is too slow, so the game gets too easy.')
C.s11.msgs.noScore → L3("Yakuniy yozuvda ochko yo'q — qo'yish joyiga ochko qutisini qo'ying.", 'В итоговой надписи нет очков — поставь коробку очков в место вставки.', 'The final message has no score. Put the score box in a slot.')
C.s11.hints[0] → L3("Qancha o'ynashni va tanga qanchalik tez sakrashini xohlaysiz?", 'Сколько хочешь играть и как быстро должна прыгать монета?', 'How long do you want to play, and how fast should the coin jump?')
C.s11.hints[1] → L3("Vaqt soniyada, tezlik millisekundda. Yakuniy yozuvga ochkoni qanday qo'yasiz?", 'Время — в секундах, скорость — в миллисекундах. Как поставишь очки в итоговую надпись?', 'Time is in seconds, speed is in milliseconds. How will you put the score in the final message?')
C.s11.ok → L3("Bu endi sizning o'yiningiz!", 'Теперь это твоя игра!', 'Now it’s your game!')
```
`seconds`, `plainQuotes`, `syntax8`, `other8` — тексты уроков 41, 38, 27.

### S12
```
C.s12.say.riddle → L3("Yangi buyruqlar kerak, deb o'ylagandim. Qarang: o'yinning har bir qatori — biz o'rgangan mavzulardan. Bitta ham yangi buyruq yo'q!",
 'Я думал, нужны новые команды. Смотри: каждая строка игры — из тем, которые мы прошли. Ни одной новой команды!',
 'I thought we needed new commands. Look: every line of the game comes from topics we’ve learned. Not a single new command!')
C.s12.say.topics → L3("Qutilar va shartlar, funksiyalar, massivlar va sikllar, sahifa va hodisalar, shablonlar, tasodif va taymerlar — hammasi bitta o'yinda.",
 'Коробки и условия, функции, массивы и циклы, страница и события, шаблоны, случайность и таймеры — всё в одной игре.',
 'Boxes and conditions, functions, arrays and loops, the page and events, templates, chance and timers: all in one game.')
C.s12.say.own → L3("Mana sizning o'yiningiz — o'zingiz sozlagan.", 'Вот твоя игра — с твоими настройками.', 'Here’s your game, set up by you.')
C.s12.say.end → L3("Siz JavaScript kursini tugatdingiz! Endi o'z o'yiningizni o'zingiz yasay olasiz!", 'Курс JavaScript пройден! Теперь ты можешь сделать свою игру — от первой строки до последней!', 'You’ve finished the JavaScript course! Now you can make your own game, from the first line to the last!')
```

## 4. Правки на подтверждение
- **A** — S1: загадка-мнение, обе кнопки засчитываются, ответ — в S12.
- **B** — RU без рода: S9 «Начинаем?», S12 `say.end` «Курс JavaScript пройден! … от первой строки до последней!» .
- **C** — S11 причины вне пределов — с правдивой причиной «играть невозможно / скучно».
- **D** — S12 без моста и названий модулей.

## 5. Сверка с Уроком 42
1. Первая фраза S1 = вопрос моста 42/03 п. 3.5 дословно.
2. META = `UI.next` 42.
3. Финал курса — моста нет, `UI.next` нет.
