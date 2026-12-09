// Тексты Урока 41, часть 2: S3–S7 и итог (docs/resheniya-js/urok-41/02 раздел 3 с правками 03; ключи, которых в 02 нет (ask, ph, right, fixNo, example, byHand41 и др.), дописаны по образцу Урока 40).
tx(C, 'cyrJs', L3("Kodda kirill harflari bor. Kod lotin harflarida yoziladi.", 'В коде русские буквы. Код пишут латиницей.', 'There are Russian letters in the code. Code is written in Latin letters.'));
tx(C, 'syntaxC', L3("JavaScript kodni tushunmadi. Qavslarni, oddiy, kvadrat va figuralisini, hamda qo'shtirnoqlarni tekshiring: ular juft-juft turadi.", 'JavaScript не понял код. Проверь скобки, круглые, квадратные и фигурные, и кавычки: они стоят парами.', 'JavaScript didn’t understand the code. Check the brackets, round, square and curly, and the quotes: they come in pairs.'));
tx(C, 'otherC', L3("Boshqacha chiqdi. Vaqt chizig'iga qarang: nima qachon chiqdi?", 'Вышло не то. Посмотри на полосу времени: что когда вышло?', 'Something else came out. Look at the time strip: what came out when?'));
const M = {
  seconds: L3("Juda tez ochildi: bu ikki millisekund. Vaqt millisekundda yoziladi.", 'Открылся слишком быстро: это две миллисекунды. Время пишут в миллисекундах.', 'It opened too fast: that’s two milliseconds. Time is written in milliseconds.'),
  tooLong: L3("Juda uzoq kutildi — chiziqqa qarang. Bir soniyada necha millisekund?", 'Ждали слишком долго — посмотри на полосу. Сколько миллисекунд в секунде?', 'It waited too long. Look at the strip. How many milliseconds are in a second?'),
  unit: L3("Bu yerga faqat son yoziladi, so'zsiz.", 'Сюда пишут только число, без слов.', 'Only a number goes here, no words.'),
  wrongT0: L3("Sandiq boshqa vaqtda ochildi — chiziqqa qarang.", 'Сундук открылся в другое время — посмотри на полосу.', 'The chest opened at a different time. Look at the strip.'),
  parens41: L3("Qavs bilan funksiya darrov ishladi — taymerga hech narsa qolmadi.", 'Со скобками функция сработала сразу — таймеру ничего не осталось.', 'With brackets the function ran at once, so nothing was left for the timer.'),
  quotedFn: L3("Qo'shtirnoq ichida — matn, funksiya emas: taymer ishladi, lekin hech narsa bo'lmadi.", 'В кавычках — текст, а не функция: таймер сработал, но ничего не случилось.', 'In quotes it’s text, not a function: the timer fired, but nothing happened.'),
  notDef: L3("Bunday funksiya yo'q — qizil xabar. Nomni harfma-harf tekshiring.", 'Такой функции нет — красное. Проверь имя буква за буквой.', 'There’s no such function, so it’s red. Check the name letter by letter.'),
  caseFn: L3("Funksiya nomi boshqa harflar bilan yozilgan — bunday funksiya yo'q.", 'Имя функции написано другими буквами — такой функции нет.', 'The function name is written with different letters, so there’s no such function.'),
  caseST: L3("Bunday buyruq yo'q — harflar katta-kichikligiga qarang, qizil xabar.", 'Такой команды нет — посмотри на большие и маленькие буквы — красное.', 'There’s no such command. Check the capital and small letters. It’s red.'),
  swap: L3("Vaqt o'tdi, lekin hech narsa bo'lmadi: birinchi funksiya, keyin vaqt.", 'Время прошло, но ничего не случилось: сначала функция, потом время.', 'The time passed, but nothing happened: the function goes first, then the time.'),
  wrongTime: L3("Maslahat boshqa vaqtda chiqdi — chiziqqa qarang.", 'Подсказка вышла в другое время — посмотри на полосу.', 'The hint came out at a different time. Look at the strip.'),
  noTime: L3("Vaqt yozilmagan — maslahat deyarli darrov chiqdi.", 'Время не задано — подсказка вышла почти сразу.', 'No time is given, so the hint came out almost at once.'),
  noLater: L3("Taymer ishladi, lekin later sahifani o'zgartirmadi.", 'Таймер сработал, но later не изменила страницу.', 'The timer fired, but later didn’t change the page.'),
  byHand41: L3("Natija qo'lda yozilgan — boshqa ma'lumot bilan ishlamaydi. Natijani qutidan oling.", 'Результат вписан руками — с другими данными не сработает. Возьми результат из коробки.', 'The result is typed by hand, so it won’t work with other data. Take the result from the box.'),
  listener: L3("Bu buyruq bosishni kutadi, vaqtni emas.", 'Эта команда ждёт нажатия, а не времени.', 'That command waits for a click, not for time.'),
  secS5: L3("Salyut deyarli darrov bo'ldi: bu uch millisekund.", 'Салют вышел почти сразу: это три миллисекунды.', 'The fireworks went off almost at once: that’s three milliseconds.')
};
const put = (path, keys) => keys.forEach((k) => tx(C, path + '.msgs.' + k, M[k]));
const other = C.otherC;
// ── S3 · впиши ──
tx(C, 's3.say', L3("Endi navbat sizda! Sandiqni kechiktirib ochamiz.", 'Теперь ты! Откроем сундук с задержкой.', 'Your turn! Let’s open the chest with a delay.'));
tx(C, 's3.rounds[0].goal', L3("Kerak: sandiq ikki soniyadan keyin ochilsin", 'Нужно: сундук откроется через две секунды', 'Goal: the chest opens after two seconds'));
tx(C, 's3.rounds[0].ask', L3("Vaqtni yozing", 'Впиши время', 'Type the time'));
tx(C, 's3.rounds[0].ph', L3('son', 'число', 'number'));
tx(C, 's3.rounds[0].empty', L3("Vaqtni yozing.", 'Впиши время.', 'Type the time.'));
put('s3.rounds[0]', ['seconds', 'tooLong', 'unit']);
tx(C, 's3.rounds[0].msgs.wrongTime', M.wrongT0);
tx(C, 's3.rounds[0].msgs.other', other);
tx(C, 's3.rounds[0].hints[0]', L3("Bir soniya necha millisekund?", 'Сколько миллисекунд в одной секунде?', 'How many milliseconds are in one second?'));
tx(C, 's3.rounds[0].hints[1]', L3("Ikki soniya-chi?", 'А в двух секундах?', 'And in two seconds?'));
tx(C, 's3.rounds[0].example', lit3('2000'));
tx(C, 's3.rounds[0].right', L3("Sandiq ikki soniyadan keyin ochildi!", 'Сундук открылся через две секунды!', 'The chest opened after two seconds!'));
tx(C, 's3.rounds[1].goal', L3("Kerak: ikki soniyadan keyin openChest ishlasin", 'Нужно: через две секунды сработает openChest', 'Goal: openChest runs after two seconds'));
tx(C, 's3.rounds[1].ask', L3("Taymerga funksiyani bering", 'Отдай таймеру функцию', 'Give the timer the function'));
tx(C, 's3.rounds[1].ph', L3('nom', 'имя', 'name'));
tx(C, 's3.rounds[1].empty', L3("Funksiya nomini yozing.", 'Впиши имя функции.', 'Type the function name.'));
put('s3.rounds[1]', ['parens41', 'quotedFn', 'notDef', 'caseFn']);
tx(C, 's3.rounds[1].msgs.other', other);
tx(C, 's3.rounds[1].hints[0]', L3("Taymer qaysi funksiyani ishga tushirsin?", 'Какую функцию должен запустить таймер?', 'Which function should the timer run?'));
tx(C, 's3.rounds[1].hints[1]', L3("Tugma bosilishini kutganda funksiyani qanday bergan edik?", 'Как мы отдавали функцию, когда ждали нажатия?', 'How did we hand over the function when we waited for a click?'));
tx(C, 's3.rounds[1].example', lit3('openChest'));
tx(C, 's3.rounds[1].right', L3("Taymer funksiyani nomi bilan oldi!", 'Таймер получил функцию по имени!', 'The timer got the function by name!'));
tx(C, 's3.rounds[2].goal', L3("Kerak: bir yarim soniyadan keyin maslahat chiqsin", 'Нужно: через полторы секунды появится подсказка', 'Goal: the hint appears after one and a half seconds'));
tx(C, 's3.rounds[2].ask', L3("Taymer qatorini to'liq yozing", 'Напиши строку таймера целиком', 'Write the whole timer line'));
tx(C, 's3.rounds[2].ph', L3('kod', 'код', 'code'));
tx(C, 's3.rounds[2].empty', L3("Taymer qatorini yozing.", 'Впиши строку таймера.', 'Type the timer line.'));
put('s3.rounds[2]', ['caseST', 'notDef', 'parens41', 'quotedFn', 'swap', 'wrongTime', 'noTime', 'seconds']);
tx(C, 's3.rounds[2].msgs.syntax8', C.syntaxC);
tx(C, 's3.rounds[2].msgs.other', other);
tx(C, 's3.rounds[2].hints[0]', L3("Qaysi buyruq, qaysi funksiya, qancha vaqt?", 'Какая команда, какая функция, сколько времени?', 'Which command, which function, how much time?'));
tx(C, 's3.rounds[2].hints[1]', L3("Bir yarim soniya — necha millisekund? Funksiya va vaqt qaysi tartibda?", 'Полторы секунды — сколько миллисекунд? В каком порядке функция и время?', 'One and a half seconds is how many milliseconds? In what order do the function and the time go?'));
tx(C, 's3.rounds[2].example', lit3('setTimeout(ring, 2500);'));
tx(C, 's3.rounds[2].right', L3("Maslahat o'z vaqtida chiqdi!", 'Подсказка вышла вовремя!', 'The hint came out right on time!'));
tx(C, 's3.ok', L3("Sandiq ham, maslahat ham o'z vaqtida!", 'И сундук, и подсказка — вовремя!', 'The chest and the hint both arrive on time!'));

// ── S4 · показ: задержка на странице ──
tx(C, 's4.say', L3("Taymer sahifani qanday o'zgartiradi? Uchta misol.", 'Как таймер меняет страницу? Три примера.', 'How does a timer change the page? Three examples.'));
tx(C, 's4.ask', L3("Sahifaga va vaqt chizig'iga qarang", 'Смотри на страницу и полосу времени', 'Watch the page and the time strip'));
tx(C, 's4.askDone', L3("Taymer sahifani keyinroq o'zgartiradi", 'Таймер меняет страницу позже', 'A timer changes the page later'));
tx(C, 's4.steps[0]', L3("Bosish — darrov «Ochilmoqda», ikki soniyadan keyin — tasodifiy sovg'a.", 'Нажатие — сразу «Открывается», через две секунды — случайный приз.', 'A click shows “Opening” at once, and two seconds later, a random prize.'));
tx(C, 's4.steps[1]', L3("Uch soniyadan keyin maslahatga class qo'shildi — u ko'rindi.", 'Через три секунды подсказке добавили class — она появилась.', 'After three seconds the hint got a class, and it appeared.'));
tx(C, 's4.steps[2]', L3("Uch, ikki, bir — uchta taymer bilan. Ishlayapti, lekin qatorlar ko'p.", 'Три, два, один — тремя таймерами. Работает, но строк много.', 'Three, two, one, with three timers. It works, but that’s a lot of lines.'));
tx(C, 's4.help[0]', L3("Sahifa qachon o'zgardi?", 'Когда изменилась страница?', 'When did the page change?'));
tx(C, 's4.help[1]', L3("Taymer sahifani keyinroq o'zgartiradi — bosishdan keyin yoki o'zi.", 'Таймер меняет страницу позже — после нажатия или сам.', 'A timer changes the page later, after a click or on its own.'));
tx(C, 's4.help[2]', L3("Hayotda: darrov emas, biroz kutib ochiladigan sovg'a qutisi.", 'В жизни: коробка с подарком, которая открывается не сразу, а немного погодя.', 'In real life: a gift box that opens not right away, but after a moment.'));

// ── S5 · сборка «Salyut» ──
tx(C, 's5.say', L3("Salyut yig'amiz: bosgandan uch soniya o'tib.", 'Соберём салют: через три секунды после нажатия.', 'Let’s build fireworks: three seconds after the click.'));
tx(C, 's5.goal', L3("Kerak: bosilgach uch soniyadan keyin salyut", 'Нужно: салют через три секунды после нажатия', 'Goal: fireworks three seconds after the click'));
tx(C, 's5.ask', L3("Buyruq, funksiya va vaqtni yig'ing", 'Собери команду, функцию и время', 'Build the command, the function and the time'));
put('s5', ['listener', 'caseST', 'parens41', 'quotedFn']);
tx(C, 's5.msgs.seconds', M.secS5);
tx(C, 's5.hints[0]', L3("Kim kutadi, kimni ishga tushiradi, qancha kutadi?", 'Кто ждёт, кого запускает, сколько ждёт?', 'Who waits, who does it run, and how long does it wait?'));
tx(C, 's5.hints[1]', L3("Uch soniya — necha millisekund? Funksiya qavslimi?", 'Три секунды — сколько миллисекунд? Функция со скобками?', 'Three seconds is how many milliseconds? Does the function have brackets?'));
tx(C, 's5.hints[2]', L3("Buyruq setTimeout, funksiya — nomi bilan, vaqt — uch ming.", 'Команда setTimeout, функция — по имени, время — три тысячи.', 'The command is setTimeout, the function goes by name, the time is three thousand.'));
tx(C, 's5.hintLit', L3("Yonib turgan bo'lakni joyiga qo'ying.", 'Поставь подсвеченный кусочек на место.', 'Put the highlighted piece in place.'));
tx(C, 's5.example', lit3('setTimeout(boom, 3000);'));
tx(C, 's5.ok', L3("Salyut o'z vaqtida!", 'Салют — вовремя!', 'Fireworks, right on time!'));

// ── S6 · найди и почини ──
tx(C, 's6.say', L3("Uchta taymer buzilgan. Vaqt chizig'iga qarang!", 'Три таймера сломаны. Смотри на полосу времени!', 'Three timers are broken. Look at the time strip!'));
tx(C, 's6.ask', L3("Ishlamayotgan qatorni toping", 'Найди неверную строку', 'Find the wrong line'));
tx(C, 's6.askFix', L3("Qatorni tuzating", 'Исправь строку', 'Fix the line'));
tx(C, 's6.msgOk', L3("Bu qator to'g'ri. Vaqt chizig'i va konsolga qarang: qaysi qatorda muammo?", 'Эта строка верна. Посмотри на полосу времени и консоль: в какой строке проблема?', 'That line is fine. Look at the time strip and the console: which line has the problem?'));
tx(C, 's6.rounds[0].goal', L3("Kerak: sovg'a uch soniyadan keyin chiqsin", 'Нужно: приз выйдет через три секунды', 'Goal: the prize comes out after three seconds'));
tx(C, 's6.rounds[0].hint1', L3("Sovg'a qachon chiqdi?", 'Когда вышел приз?', 'When did the prize come out?'));
tx(C, 's6.rounds[0].hint2', L3("Funksiya nomidan keyin nima ortiqcha?", 'Что лишнее после имени функции?', 'What’s extra after the function name?'));
tx(C, 's6.rounds[0].why', L3("Qavs funksiyani darrov ishlatadi. Taymerga funksiyaning nomi beriladi.", 'Скобки запускают функцию сразу. Таймеру отдают имя функции.', 'Brackets run the function at once. You give the timer the function’s name.'));
tx(C, 's6.rounds[0].right', L3("Topdingiz!", 'Нашёл!', 'Found it!'));
tx(C, 's6.rounds[0].fixNo.quoted', L3("Qo'shtirnoq ichida — matn: taymer ishlaydi, lekin funksiya yo'q.", 'В кавычках — текст: таймер срабатывает, но функции у него нет.', 'In quotes it’s text: the timer fires, but has no function.'));
tx(C, 's6.rounds[0].fixNo.brk', L3("Qavs hali turibdi — funksiya yana darrov ishladi.", 'Скобки всё ещё стоят — функция снова сработала сразу.', 'The brackets are still there, so the function ran at once again.'));
tx(C, 's6.rounds[1].goal', L3("Kerak: sovg'a uch soniyadan keyin chiqsin", 'Нужно: приз выйдет через три секунды', 'Goal: the prize comes out after three seconds'));
tx(C, 's6.rounds[1].hint1', L3("Qizil xabar nima deyapti?", 'Что говорит красное сообщение?', 'What does the red message say?'));
tx(C, 's6.rounds[1].hint2', L3("Buyruq nomini harfma-harf solishtiring.", 'Сравни имя команды буква за буквой.', 'Compare the command name letter by letter.'));
tx(C, 's6.rounds[1].why', L3("JavaScript harflarni farqlaydi: setTimeout — T katta harf bilan.", 'JavaScript различает буквы: setTimeout — с большой T.', 'JavaScript tells letters apart: setTimeout has a capital T.'));
tx(C, 's6.rounds[1].right', L3("Topdingiz!", 'Нашёл!', 'Found it!'));
tx(C, 's6.rounds[1].fixNo.cap0', L3("Endi s katta harf bilan — buyruq nomi boshqacha, yana qizil xabar.", 'Теперь s с большой — имя команды снова не то, опять красное.', 'Now the s is capital, so the command name is wrong again, and it’s red again.'));
tx(C, 's6.rounds[1].fixNo.capO', L3("Bu yerda O katta — buyruqda faqat T katta harf bilan.", 'Здесь большая O — а в команде с большой только T.', 'Here the O is capital, but in the command only the T is capital.'));
tx(C, 's6.rounds[2].goal', L3("Kerak: sovg'a uch soniyadan keyin chiqsin", 'Нужно: приз выйдет через три секунды', 'Goal: the prize comes out after three seconds'));
tx(C, 's6.rounds[2].hint1', L3("Taymerlar ro'yxati nima deyapti?", 'Что говорит список таймеров?', 'What does the timer list say?'));
tx(C, 's6.rounds[2].hint2', L3("Qavs ichida birinchi nima turishi kerak?", 'Что должно стоять в скобках первым?', 'What should come first inside the brackets?'));
tx(C, 's6.rounds[2].why', L3("Avval funksiya, keyin vaqt. Aks holda taymer ishlaydi, lekin funksiyasi yo'q.", 'Сначала функция, потом время. Иначе таймер срабатывает, а функции у него нет.', 'Function first, then time. Otherwise the timer fires but has no function.'));
tx(C, 's6.rounds[2].right', L3("Topdingiz!", 'Нашёл!', 'Found it!'));
tx(C, 's6.rounds[2].fixNo.syn', L3("Vergul yo'q — JavaScript qatorni tushunmadi.", 'Нет запятой — JavaScript не понял строку.', 'There’s no comma, so JavaScript didn’t understand the line.'));
tx(C, 's6.rounds[2].fixNo.swapCall', L3("Hali ham tartib teskari — va qavs ham qo'shildi.", 'Порядок всё ещё обратный — да ещё и скобки добавились.', 'The order is still reversed, and brackets got added too.'));
tx(C, 's6.hint3Line', L3("Yonib turgan qatorni bosing.", 'Нажми подсвеченную строку.', 'Tap the highlighted line.'));
tx(C, 's6.hint3', L3("Yonib turgan tuzatishni tanlang.", 'Выбери подсвеченное исправление.', 'Pick the highlighted fix.'));
tx(C, 's6.ok', L3("Uchala taymer ishlayapti!", 'Все три таймера работают!', 'All three timers work!'));

// ── S7 · свой таймер ──
tx(C, 's7.say', L3("Endi o'z taymeringiz — namunasiz! Kartochkani tanlang.", 'Теперь свой таймер — без образца! Выбери карточку.', 'Now your own timer, no example! Pick a card.'));
tx(C, 's7.ask', L3("Kartochkani tanlang va ikkala qatorni yozing", 'Выбери карточку и напиши обе строки', 'Pick a card and write both lines'));
tx(C, 's7.cards[0]', L3("Sandiq", 'Сундук', 'Chest'));
tx(C, 's7.cards[1]', L3("Svetofor", 'Светофор', 'Traffic light'));
tx(C, 's7.cards[2]', L3("Sirli xabar", 'Тайное послание', 'Secret message'));
tx(C, 's7.ph[0]', L3('later ichida', 'внутри later', 'inside later'));
tx(C, 's7.ph[1]', L3('go ichida', 'внутри go', 'inside go'));
tx(C, 's7.cardGoal[0]', L3("Kerak: bosilgach ikki soniyadan keyin tasodifiy sovg'a", 'Нужно: через две секунды после нажатия — случайный приз', 'Goal: a random prize two seconds after the click'));
tx(C, 's7.cardGoal[1]', L3("Kerak: bosilgach uch soniyadan keyin chiroq yashil", 'Нужно: через три секунды после нажатия свет зелёный', 'Goal: the light turns green three seconds after the click'));
tx(C, 's7.cardGoal[2]', L3("Kerak: bosilgach bir yarim soniyadan keyin sirli xabar", 'Нужно: через полторы секунды после нажатия — тайное послание', 'Goal: a secret message one and a half seconds after the click'));
tx(C, 's7.checklist', [L3("darrov — «Kuting...»", 'сразу — «Подожди...»', 'at once: “Wait...”'), L3("kerakli vaqtdan keyin — natija", 'через нужное время — результат', 'after the right time: the result'), L3("bir marta", 'один раз', 'once'), L3("vaqt kartochkadagidek", 'время как на карточке', 'the time matches the card')]);
tx(C, 's7.msgs.empty', L3("Ikkala qatorni yozing.", 'Впиши обе строки.', 'Type both lines.'));
tx(C, 's7.msgs.cyrJs', C.cyrJs);
tx(C, 's7.msgs.syntax8', C.syntaxC);
tx(C, 's7.msgs.other8', other);
tx(C, 's7.msgs.notDef7', L3("Bunday quti yoki funksiya yo'q — qizil xabar. Koddagi nomlarga qarang.", 'Такой коробки или функции нет — красное. Посмотри на имена в коде.', 'There’s no such box or function, so it’s red. Check the names in the code.'));
['caseST', 'parens41', 'swap', 'noTime', 'seconds', 'wrongTime', 'noLater', 'byHand41'].forEach((k) => tx(C, 's7.msgs.' + k, M[k]));
tx(C, 's7.msgs.wrongTime', L3("Natija boshqa vaqtda chiqdi — vaqt chizig'iga va kartochkaga qarang.", 'Результат вышел в другое время — посмотри на полосу времени и карточку.', 'The result came out at a different time. Look at the time strip and the card.'));
tx(C, 's7.msgs.noTime', L3("Vaqt yozilmagan — natija deyarli darrov chiqdi.", 'Время не задано — результат вышел почти сразу.', 'No time is given, so the result came out almost at once.'));
tx(C, 's7.msgs.seconds', L3("Natija deyarli darrov chiqdi: vaqt millisekundda yoziladi.", 'Результат вышел почти сразу: время пишут в миллисекундах.', 'The result came out almost at once: time is written in milliseconds.'));
tx(C, 's7.hints[0]', L3("Keyinroq nima bo'lishi kerak va qachon?", 'Что должно случиться позже и когда?', 'What should happen later, and when?'));
tx(C, 's7.hints[1]', L3("later ichida sahifani nima o'zgartiradi? go ichida taymerni qanday qo'yasiz?", 'Что меняет страницу внутри later? Как поставить таймер внутри go?', 'What changes the page inside later? How do you set the timer inside go?'));
tx(C, 's7.hints[2]', L3("Namunadagi vaqt boshqa kartochka uchun. Buyruqni oling, vaqtni o'zgartiring.", 'Время в образце — для другой карточки. Возьми команду и поменяй время.', 'The time in the example is for another card. Take the command and change the time.'));
tx(C, 's7.example[0]', lit3('setTimeout(later, 2000);'));
tx(C, 's7.example[1]', lit3('setTimeout(later, 3000);'));
tx(C, 's7.example[2]', lit3('setTimeout(later, 1500);'));
tx(C, 's7.ok', L3("Taymeringiz o'z vaqtida ishlayapti!", 'Твой таймер срабатывает вовремя!', 'Your timer fires right on time!'));

// ── E1 · итог ──
tx(C, 'e1.ask', L3("Hammasini birga ko'ring", 'Посмотри на всё вместе', 'See it all together'));
tx(C, 'e1.roles.st', L3("setTimeout(funksiya, ms) — bir marta, keyinroq", 'setTimeout(функция, мс) — один раз, позже', 'setTimeout(function, ms): once, later'));
tx(C, 'e1.roles.ms', L3("1000 ms — bir soniya", '1000 мс — одна секунда', '1000 ms: one second'));
tx(C, 'e1.roles.go', L3("kod kutmaydi — davom etadi", 'код не ждёт — идёт дальше', 'the code doesn’t wait; it carries on'));
tx(C, 'e1.roles.name', L3("funksiya — qavssiz", 'функция — без скобок', 'the function goes without brackets'));
tx(C, 'e1.say.riddle', L3("setTimeout butun kodni to'xtatadi, deb o'ylagandim. Kod kutmas ekan — taymer o'zi kutadi.", 'Я думал, setTimeout останавливает весь код. А код не ждёт — ждёт сам таймер.', 'I thought setTimeout stops all the code. The code doesn’t wait; the timer does.'));
tx(C, 'e1.say.st', L3("setTimeout funksiyani nomi bilan oladi va vaqt o'tgach bir marta ishga tushiradi. Vaqt — millisekundda.", 'setTimeout получает функцию по имени и запускает её один раз, когда пройдёт время. Время — в миллисекундах.', 'setTimeout takes a function by name and runs it once when the time is up. Time is in milliseconds.'));
tx(C, 'e1.say.own', L3("Mana sizning taymeringiz.", 'Вот твой таймер.', 'Here’s your timer.'));
tx(C, 'e1.say.ownKodi', L3("Mana mening sandig'im.", 'А вот мой сундук.', 'And here’s my chest.'));
tx(C, 'e1.say.bridge', L3("Uch, ikki, bir uchun uchta taymer qo'ydik — qatorlar ko'p. Bir marta emas, har soniyada takrorlansa-chi — masalan, o'n, to'qqiz, sakkiz…? Buni keyingi darsda sanab ko'ramiz!",
  'Для «три, два, один» мы поставили три таймера — строк много. А если повторять не один раз, а каждую секунду — например, десять, девять, восемь…? Посчитаем в следующем уроке!',
  'For three, two, one we set three timers: lots of lines. What if it repeats every second instead of once, like ten, nine, eight…? We’ll count it down next lesson!'));
