// Тексты Урока 42, часть 2: S3–S7 и итог (docs/resheniya-js/urok-42/02 раздел 3 с правками 03; ключи, которых в 02 нет (ph, empty, right, goal и fixNo S6, notId, example, msgOk и др.), дописаны по образцу Урока 41).
tx(C, 'cyrJs', L3("Kodda kirill harflari bor. Kod lotin harflarida yoziladi.", 'В коде русские буквы. Код пишут латиницей.', 'There are Russian letters in the code. Code is written in Latin letters.'));
tx(C, 'syntaxC', L3("JavaScript kodni tushunmadi. Qavslarni, oddiy, kvadrat va figuralisini, hamda qo'shtirnoqlarni tekshiring: ular juft-juft turadi.", 'JavaScript не понял код. Проверь скобки, круглые, квадратные и фигурные, и кавычки: они стоят парами.', 'JavaScript didn’t understand the code. Check the brackets, round, square and curly, and the quotes: they come in pairs.'));
tx(C, 'otherC', L3("Boshqacha chiqdi. Vaqt chizig'iga qarang: nima qachon chiqdi?", 'Вышло не то. Посмотри на полосу времени: что когда вышло?', 'Something else came out. Look at the time strip: what came out when?'));
const M = {
  seconds: L3("Juda tez ochildi: bu ikki millisekund. Vaqt millisekundda yoziladi.", 'Открылся слишком быстро: это две миллисекунды. Время пишут в миллисекундах.', 'It opened too fast: that’s two milliseconds. Time is written in milliseconds.'),
  tooLong: L3("Juda uzoq kutildi — chiziqqa qarang. Bir soniyada necha millisekund?", 'Ждали слишком долго — посмотри на полосу. Сколько миллисекунд в секунде?', 'It waited too long. Look at the strip. How many milliseconds are in a second?'),
  unit: L3("Bu yerga faqat son yoziladi, so'zsiz.", 'Сюда пишут только число, без слов.', 'Only a number goes here, no words.'),
  wrongTime: L3("Oraliq boshqa chiqdi — chiziqqa qarang.", 'Промежуток вышел другой — посмотри на полосу.', 'The gap came out different. Look at the strip.'),
  parens41: L3("Qavs bilan funksiya darrov ishladi — taymerga hech narsa qolmadi.", 'Со скобками функция сработала сразу — таймеру ничего не осталось.', 'With brackets the function ran at once, so nothing was left for the timer.'),
  caseST: L3("Bunday buyruq yo'q — harflar katta-kichikligiga qarang, qizil xabar.", 'Такой команды нет — посмотри на большие и маленькие буквы — красное.', 'There’s no such command. Check the capital and small letters. It’s red.'),
  swap: L3("Vaqt o'tdi, lekin hech narsa bo'lmadi: birinchi funksiya, keyin vaqt.", 'Время прошло, но ничего не случилось: сначала функция, потом время.', 'The time passed, but nothing happened: the function goes first, then the time.'),
  noTime: L3("Vaqt yozilmagan — natija deyarli darrov chiqdi.", 'Время не задано — результат вышел почти сразу.', 'No time is given, so the result came out almost at once.'),
  notDef: L3("Bunday quti yoki funksiya yo'q — qizil xabar. Koddagi nomlarga qarang.", 'Такой коробки или функции нет — красное. Посмотри на имена в коде.', 'There’s no such box or function, so it’s red. Check the names in the code.'),
  fnName: L3("Bu funksiya nomi — taymer to'xtamadi. Taymer raqami kerak.", 'Это имя функции — таймер не остановился. Нужен номер таймера.', 'That’s the function name, so the timer didn’t stop. You need the timer number.'),
  quotedId: L3("Qo'shtirnoq ichida — matn, raqam emas: taymer to'xtamadi.", 'В кавычках — текст, а не номер: таймер не остановился.', 'In quotes it’s text, not a number, so the timer didn’t stop.'),
  called42: L3("Qavs bilan funksiya yana bir marta ishladi, taymer esa to'xtamadi.", 'Со скобками функция сработала ещё раз, а таймер не остановился.', 'With brackets the function ran one more time, and the timer didn’t stop.'),
  notId: L3("Bu — sanoq qutisi, taymer raqami emas: taymer to'xtamadi.", 'Это коробка со счётом, а не номер таймера: таймер не остановился.', 'That’s the counting box, not the timer number, so the timer didn’t stop.'),
  stopEarly: L3("Nol chiqmadi — taymer bir qadam erta to'xtadi.", 'Ноль не вышел — таймер остановился на шаг раньше.', 'Zero didn’t come out: the timer stopped one step early.'),
  stopLate: L3("Minus bir chiqdi — taymer bir qadam kech to'xtadi.", 'Вышел минус один — таймер остановился на шаг позже.', 'Minus one came out: the timer stopped one step late.'),
  never42: L3("Taymer to'xtamadi — shart hech qachon true bo'lmadi.", 'Таймер не остановился — условие ни разу не стало true.', 'The timer didn’t stop: the condition never became true.'),
  assign42: L3("Bitta teng belgisi yozib qo'yadi: n buzildi.", 'Один знак равно записывает: n испорчен.', 'One equals sign writes, so n got ruined.'),
  stopNow: L3("Darrov «Start!» — shart birinchi soniyadayoq true bo'ldi.", 'Сразу «Старт!» — условие стало true в первую же секунду.', 'Straight to “Go!”: the condition was true from the very first second.'),
  wrongStep: L3("Sonlar boshqa qadam bilan o'zgaryapti — kartochkaga qarang.", 'Числа меняются с другим шагом — посмотри на карточку.', 'The numbers change by a different step. Check the card.'),
  noFinal: L3("Taymer to'xtadi, lekin oxirgi yozuv chiqmadi.", 'Таймер остановился, но итоговая надпись не появилась.', 'The timer stopped, but the final message didn’t appear.'),
  listener: L3("Bu buyruq bosishni kutadi, vaqtni emas.", 'Эта команда ждёт нажатия, а не времени.', 'That command waits for a click, not for time.')
};
const put = (path, keys) => keys.forEach((k) => tx(C, path + '.msgs.' + k, M[k]));
const other = C.otherC;
// ── S3 · впиши ──
tx(C, 's3.say', L3("Endi navbat sizda! Poyga oldidan sanoq.", 'Теперь ты! Отсчёт перед гонкой.', 'Your turn! The countdown before the race.'));
tx(C, 's3.rounds[0].goal', L3("Kerak: har soniyada bir marta", 'Нужно: раз в секунду', 'Goal: once every second'));
tx(C, 's3.rounds[0].ask', L3("Vaqtni yozing", 'Впиши время', 'Type the time'));
tx(C, 's3.rounds[0].ph', L3('son', 'число', 'number'));
tx(C, 's3.rounds[0].empty', L3("Vaqtni yozing.", 'Впиши время.', 'Type the time.'));
put('s3.rounds[0]', ['seconds', 'tooLong', 'unit', 'wrongTime']);
tx(C, 's3.rounds[0].msgs.other', other);
tx(C, 's3.rounds[0].hints[0]', L3("Bir soniya necha millisekund?", 'Сколько миллисекунд в секунде?', 'How many milliseconds are in a second?'));
tx(C, 's3.rounds[0].hints[1]', L3("O'tgan darsdagi taymerda vaqtni qanday yozgandik?", 'Как мы писали время у таймера в прошлом уроке?', 'How did we write the time for the timer last lesson?'));
tx(C, 's3.rounds[0].example', lit3('let id = setInterval(tick, 500);'));
tx(C, 's3.rounds[0].right', L3("Taymer har soniyada ishlayapti!", 'Таймер срабатывает каждую секунду!', 'The timer fires every second!'));
tx(C, 's3.rounds[1].goal', L3("Kerak: taymer to'xtasin", 'Нужно: таймер остановится', 'Goal: the timer stops'));
tx(C, 's3.rounds[1].ask', L3("clearInterval ga nima berilishini yozing", 'Впиши, что отдать clearInterval', 'Type what to give clearInterval'));
tx(C, 's3.rounds[1].ph', L3('quti', 'коробка', 'box'));
tx(C, 's3.rounds[1].empty', L3("clearInterval ga beriladigan narsani yozing.", 'Впиши, что отдать clearInterval.', 'Type what to give clearInterval.'));
put('s3.rounds[1]', ['fnName', 'quotedId', 'called42', 'notDef', 'notId']);
tx(C, 's3.rounds[1].msgs.other', other);
tx(C, 's3.rounds[1].hints[0]', L3("setInterval nimani qaytaradi va u qayerda saqlangan?", 'Что возвращает setInterval и где это хранится?', 'What does setInterval give back, and where is it kept?'));
tx(C, 's3.rounds[1].hints[1]', L3("Birinchi qatorda qaysi quti ochilgan?", 'Какая коробка открыта в первой строке?', 'Which box is made in the first line?'));
tx(C, 's3.rounds[1].example', lit3('clearInterval(t);'));
tx(C, 's3.rounds[1].right', L3("Taymer raqami bilan to'xtadi!", 'Таймер остановился по номеру!', 'The timer stopped by its number!'));
tx(C, 's3.rounds[2].goal', L3("Kerak: beshdan nolgacha, keyin to'xtash", 'Нужно: от пяти до нуля, потом стоп', 'Goal: five down to zero, then stop'));
tx(C, 's3.rounds[2].ask', L3("Qachon to'xtash kerakligini yozing", 'Впиши, когда остановиться', 'Type when to stop'));
tx(C, 's3.rounds[2].ph', L3('shart', 'условие', 'condition'));
tx(C, 's3.rounds[2].empty', L3("To'xtash shartini yozing.", 'Впиши условие остановки.', 'Type the stop condition.'));
put('s3.rounds[2]', ['stopEarly', 'stopLate', 'never42', 'assign42', 'notDef']);
tx(C, 's3.rounds[2].msgs.gtEq', L3("Taqqoslash belgisi aksincha yozilgan: avval katta yoki kichik belgisi, keyin teng.", 'Знак сравнения написан наоборот: сначала больше или меньше, потом равно.', 'The comparison sign is written backwards: first greater or less, then equals.'));
tx(C, 's3.rounds[2].msgs.syntax8', C.syntaxC);
tx(C, 's3.rounds[2].msgs.other', other);
tx(C, 's3.rounds[2].hints[0]', L3("Nolni ko'rsatgandan keyin n nechaga teng bo'ladi?", 'Чему равно n после того, как показали ноль?', 'What is n after zero has been shown?'));
tx(C, 's3.rounds[2].hints[1]', L3("Qanday shart aynan o'sha paytda true bo'ladi?", 'Какое условие станет true именно тогда?', 'Which condition becomes true at exactly that moment?'));
tx(C, 's3.rounds[2].example', lit3('if (k > 10) { clearInterval(t); }'));
tx(C, 's3.rounds[2].right', L3("Sanoq nolda to'xtadi!", 'Отсчёт остановился на нуле!', 'The countdown stopped at zero!'));
tx(C, 's3.ok', L3("Sanoq to'g'ri to'xtaydi!", 'Отсчёт останавливается вовремя!', 'The countdown stops right on time!'));

// ── S4 · показ: интервал в игре ──
tx(C, 's4.say', L3("O'yinda setInterval nima qiladi? Uchta misol.", 'Что делает setInterval в игре? Три примера.', 'What does setInterval do in a game? Three examples.'));
tx(C, 's4.ask', L3("Sahifa va taymerlar ro'yxatiga qarang", 'Смотри на страницу и список таймеров', 'Watch the page and the timer list'));
tx(C, 's4.askDone', L3("Interval — o'yin soati", 'Интервал — часы игры', 'An interval is the game clock'));
tx(C, 's4.steps[0]', L3("Sekundomer: Boshlash bosildi — har soniyada bitta qo'shiladi, to'rtda esa to'xtaydi.", 'Секундомер: нажали «Начать» — каждую секунду прибавляется один, а на четырёх он останавливается.', 'A stopwatch: “Start” was pressed, one is added every second, and at four it stops.'));
tx(C, 's4.steps[1]', L3("Chiroq har yarim soniyada yonib-o'chadi, olti martadan keyin to'xtaydi.", 'Лампа мигает каждые полсекунды и после шести раз останавливается.', 'The lamp blinks every half second and stops after six times.'));
tx(C, 's4.steps[2]', L3("Besh soniyada qancha ko'p bosasiz? Interval vaqtni sanaydi, bosish — ochkoni.", 'Сколько нажмёшь за пять секунд? Интервал считает время, нажатие — очки.', 'How many clicks in five seconds? The interval counts time; clicks count points.'));
tx(C, 's4.help[0]', L3("Sahifa va taymerlar ro'yxatiga qarang.", 'Смотри на страницу и список таймеров.', 'Look at the page and the timer list.'));
tx(C, 's4.help[1]', L3("Interval — o'yin soati, bosish — o'yinchining harakati, clearInterval — o'yin tugadi.", 'Интервал — часы игры, нажатие — ход игрока, clearInterval — конец игры.', 'The interval is the game clock, a click is the player’s move, and clearInterval is the end of the game.'));
tx(C, 's4.help[2]', L3("Hayotda: sekundomerli hakam.", 'В жизни: судья с секундомером.', 'In real life: a referee with a stopwatch.'));

// ── S5 · сборка «Отсчёт перед стартом» ──
tx(C, 's5.say', L3("Startdan oldin sanoqni yig'amiz.", 'Соберём отсчёт перед стартом.', 'Let’s build the countdown before the start.'));
tx(C, 's5.goal', L3("Kerak: sahifada beshdan nolgacha, keyin «Start!»", 'Нужно: на странице от пяти до нуля, потом «Старт!»', 'Goal: five down to zero on the page, then “Go!”'));
tx(C, 's5.ask', L3("Vaqt, shart va raqamni yig'ing", 'Собери время, условие и номер', 'Build the time, the condition and the number'));
put('s5', ['stopEarly', 'stopNow', 'wrongTime', 'seconds', 'fnName', 'notId']);
tx(C, 's5.msgs.seconds', M.seconds);
tx(C, 's5.hints[0]', L3("Qancha kutamiz, qachon to'xtaymiz, nima bilan to'xtatamiz?", 'Сколько ждём, когда стоп, чем останавливаем?', 'How long do we wait, when do we stop, and what do we stop it with?'));
tx(C, 's5.hints[1]', L3("Nol ko'rsatilgach n nechaga teng? Taymer raqami qaysi qutida?", 'Чему равно n после нуля? В какой коробке номер таймера?', 'What is n after zero? Which box holds the timer number?'));
tx(C, 's5.hints[2]', L3("Vaqt — 1000. Shart — n noldan o'tganda. To'xtatish — id bilan.", 'Время — 1000. Условие — когда n прошёл ноль. Остановка — через id.', 'The time is 1000. The condition is once n passes zero. The stop goes through id.'));
tx(C, 's5.hintLit', L3("Yonib turgan bo'lakni joyiga qo'ying.", 'Поставь подсвеченный кусочек на место.', 'Put the highlighted piece in place.'));
tx(C, 's5.example', lit3('let t = setInterval(go, 2000);'));
tx(C, 's5.ok', L3("Start!", 'Старт!', 'Go!'));

// ── S6 · найди и почини ──
tx(C, 's6.say', L3("Uchta sanoq buzilgan. Vaqt chizig'iga qarang!", 'Три отсчёта сломаны. Смотри на полосу времени!', 'Three countdowns are broken. Look at the time strip!'));
tx(C, 's6.ask', L3("Ishlamayotgan qatorni toping", 'Найди неверную строку', 'Find the wrong line'));
tx(C, 's6.askFix', L3("Qatorni tuzating", 'Исправь строку', 'Fix the line'));
tx(C, 's6.msgOk', L3("Bu qator to'g'ri. Vaqt chizig'i va konsolga qarang: qaysi qatorda muammo?", 'Эта строка верна. Посмотри на полосу времени и страницу: в какой строке проблема?', 'That line is fine. Look at the time strip and the page: which line has the problem?'));
tx(C, 's6.rounds[0].goal', L3("Kerak: sanoq nolda to'xtasin", 'Нужно: отсчёт остановится на нуле', 'Goal: the countdown stops at zero'));
tx(C, 's6.rounds[0].hint1', L3("Taymerlar ro'yxati nima deyapti?", 'Что говорит список таймеров?', 'What does the timer list say?'));
tx(C, 's6.rounds[0].hint2', L3("clearInterval ga nima berilgan?", 'Что отдали clearInterval?', 'What was given to clearInterval?'));
tx(C, 's6.rounds[0].why', L3("clearInterval ga funksiya nomi emas, taymer raqami beriladi.", 'clearInterval отдают не имя функции, а номер таймера.', 'You give clearInterval the timer number, not the function name.'));
tx(C, 's6.rounds[0].right', L3("Topdingiz!", 'Нашёл!', 'Found it!'));
tx(C, 's6.rounds[0].fixNo.quoted', L3("Qo'shtirnoq ichida — matn: taymer to'xtamaydi.", 'В кавычках — текст: таймер не останавливается.', 'In quotes it’s text, so the timer doesn’t stop.'));
tx(C, 's6.rounds[0].fixNo.num', L3("n — sanoq qutisi, taymer raqami emas: taymer to'xtamaydi.", 'n — коробка со счётом, а не номер таймера: таймер не останавливается.', 'n is the counting box, not the timer number, so the timer doesn’t stop.'));
tx(C, 's6.rounds[1].goal', L3("Kerak: sanoq nolda to'xtasin", 'Нужно: отсчёт остановится на нуле', 'Goal: the countdown stops at zero'));
tx(C, 's6.rounds[1].hint1', L3("Qizil xabar nima deyapti?", 'Что говорит красное сообщение?', 'What does the red message say?'));
tx(C, 's6.rounds[1].hint2', L3("id qutisi qayerda ochilishi kerak edi?", 'Где должна была появиться коробка id?', 'Where should the id box have been made?'));
tx(C, 's6.rounds[1].why', L3("Raqamni to'xtatish uchun uni oldin qutiga saqlash kerak.", 'Чтобы остановить по номеру, его сначала нужно сохранить в коробку.', 'To stop by number, you first have to save the number in a box.'));
tx(C, 's6.rounds[1].right', L3("Topdingiz!", 'Нашёл!', 'Found it!'));
tx(C, 's6.rounds[1].fixNo.parens', L3("Qavs funksiyani darrov ishlatdi — taymerga hech narsa qolmadi.", 'Скобки запустили функцию сразу — таймеру ничего не осталось.', 'The brackets ran the function at once, so nothing was left for the timer.'));
tx(C, 's6.rounds[1].fixNo.fast', L3("Quti bor, lekin taymer endi bir millisekundda ishlayapti — vaqt chizig'iga qarang.", 'Коробка есть, но таймер теперь срабатывает за одну миллисекунду — посмотри на полосу.', 'The box is there, but the timer now fires every millisecond. Look at the strip.'));
tx(C, 's6.rounds[2].goal', L3("Kerak: sanoq nolda to'xtasin", 'Нужно: отсчёт остановится на нуле', 'Goal: the countdown stops at zero'));
tx(C, 's6.rounds[2].hint1', L3("Sonlar qayoqqa ketyapti?", 'Куда идут числа?', 'Which way are the numbers going?'));
tx(C, 's6.rounds[2].hint2', L3("n har safar qanday o'zgaryapti?", 'Как каждый раз меняется n?', 'How does n change each time?'));
tx(C, 's6.rounds[2].why', L3("Teskari sanoqda n kamayishi kerak — aks holda nolga hech yetmaydi.", 'В обратном отсчёте n должен уменьшаться — иначе до нуля не дойти.', 'In a countdown n has to go down; otherwise it never reaches zero.'));
tx(C, 's6.rounds[2].right', L3("Topdingiz!", 'Нашёл!', 'Found it!'));
tx(C, 's6.rounds[2].fixNo.same', L3("n o'zgarmayapti — nol hech chiqmaydi.", 'n не меняется — ноль так и не выйдет.', 'n doesn’t change, so zero never comes.'));
tx(C, 's6.rounds[2].fixNo.up', L3("Hali ham o'syapti — nolga yetmaydi.", 'Всё ещё растёт — до нуля не дойти.', 'It still goes up, so it never reaches zero.'));
tx(C, 's6.hint3Line', L3("Yonib turgan qatorni bosing.", 'Нажми подсвеченную строку.', 'Tap the highlighted line.'));
tx(C, 's6.hint3', L3("Yonib turgan tuzatishni tanlang.", 'Выбери подсвеченное исправление.', 'Pick the highlighted fix.'));
tx(C, 's6.ok', L3("Uchala sanoq to'xtaydi!", 'Все три отсчёта останавливаются!', 'All three countdowns stop!'));

// ── S7 · свой интервал ──
tx(C, 's7.say', L3("Endi o'z intervalingiz — namunasiz! Kartochkani tanlang.", 'Теперь свой интервал — без образца! Выбери карточку.', 'Now your own interval, no example! Pick a card.'));
tx(C, 's7.ask', L3("Kartochkani tanlang va ikkala qatorni yozing", 'Выбери карточку и напиши обе строки', 'Pick a card and write both lines'));
tx(C, 's7.cards[0]', L3("Raketa", 'Ракета', 'Rocket'));
tx(C, 's7.cards[1]', L3("Sekundomer", 'Секундомер', 'Stopwatch'));
tx(C, 's7.cards[2]', L3("Tanga yomg'iri", 'Монетный дождь', 'Coin rain'));
tx(C, 's7.ph[0]', L3('setInterval', 'setInterval', 'setInterval'));
tx(C, 's7.ph[1]', L3('tick ichida', 'внутри tick', 'inside tick'));
tx(C, 's7.cardGoal[0]', L3("Kerak: o'ndan nolgacha har soniyada, keyin «Uchdik!»", 'Нужно: от десяти до нуля каждую секунду, потом «Полетели!»', 'Goal: ten down to zero every second, then “Liftoff!”'));
tx(C, 's7.cardGoal[1]', L3("Kerak: noldan beshgacha har soniyada, keyin «Tayyor!»", 'Нужно: от нуля до пяти каждую секунду, потом «Готово!»', 'Goal: zero up to five every second, then “Done!”'));
tx(C, 's7.cardGoal[2]', L3("Kerak: har yarim soniyada bitta tanga, o'nta bo'lganda «To'ldi!»", 'Нужно: каждые полсекунды одна монета, на десяти — «Полно!»', 'Goal: one coin every half second, and “Full!” at ten'));
tx(C, 's7.checklist', [L3("qadam kartochkadagidek", 'шаг как на карточке', 'the step matches the card'), L3("oraliq kartochkadagidek", 'промежуток как на карточке', 'the gap matches the card'), L3("oxirida — kartochkadagi yozuv", 'в конце — надпись с карточки', 'at the end: the card’s message'), L3("taymer to'xtadi", 'таймер остановлен', 'the timer stopped')]);
tx(C, 's7.msgs.empty', L3("Ikkala qatorni yozing.", 'Впиши обе строки.', 'Type both lines.'));
tx(C, 's7.msgs.cyrJs', C.cyrJs);
tx(C, 's7.msgs.syntax8', C.syntaxC);
tx(C, 's7.msgs.other8', other);
tx(C, 's7.msgs.notDef7', M.notDef);
['caseST', 'parens41', 'swap', 'noTime', 'seconds', 'never42', 'fnName', 'wrongStep', 'noFinal'].forEach((k) => tx(C, 's7.msgs.' + k, M[k]));
tx(C, 's7.msgs.wrongTime', L3("Sonlar boshqa oraliqda chiqdi — vaqt chizig'iga va kartochkaga qarang.", 'Числа вышли с другим промежутком — посмотри на полосу времени и карточку.', 'The numbers came out with a different gap. Look at the time strip and the card.'));
tx(C, 's7.msgs.stopEarly', L3("Taymer erta to'xtadi — kartochkadagi oxirgi son chiqmadi.", 'Таймер остановился раньше — последнее число с карточки не вышло.', 'The timer stopped early, so the last number on the card didn’t come out.'));
tx(C, 's7.msgs.stopLate', L3("Taymer kech to'xtadi — sonlar kartochkadagi chegaradan o'tib ketdi.", 'Таймер остановился позже — числа вышли за границу с карточки.', 'The timer stopped late, so the numbers went past the limit on the card.'));
tx(C, 's7.hints[0]', L3("Har safar n qanday o'zgaradi va qachon to'xtash kerak?", 'Как каждый раз меняется n и когда остановиться?', 'How does n change each time, and when should it stop?'));
tx(C, 's7.hints[1]', L3("Taymer raqamini qayerga saqlaysiz? To'xtagach sahifaga nima yoziladi?", 'Куда сохранишь номер таймера? Что написать на странице после остановки?', 'Where will you save the timer number? What goes on the page once it stops?'));
tx(C, 's7.hints[2]', L3("Namunadagi vaqt boshqa kartochka uchun. Buyruqni oling, vaqtni o'zgartiring.", 'Время в образце — для другой карточки. Возьми команду и поменяй время.', 'The time in the example is for another card. Take the command and change the time.'));
tx(C, 's7.example[0]', lit3('setInterval(tick, 2000);\nn++; if (n > 3) { clearInterval(id); out.textContent = "Boom!"; }'));
tx(C, 's7.example[1]', lit3('setInterval(tick, 500);\nn--; if (n < 0) { clearInterval(id); out.textContent = "Boom!"; }'));
tx(C, 's7.example[2]', lit3('setInterval(tick, 1000);\nn--; if (n === 0) { clearInterval(id); out.textContent = "Boom!"; }'));
tx(C, 's7.ok', L3("Intervalingiz o'z vaqtida to'xtaydi!", 'Твой интервал останавливается вовремя!', 'Your interval stops right on time!'));

// ── E2 · итог ──
tx(C, 'e2.ask', L3("Hammasini birga ko'ring", 'Посмотри на всё вместе', 'See it all together'));
tx(C, 'e2.roles.si', L3("setInterval(funksiya, ms) — qayta-qayta", 'setInterval(функция, мс) — снова и снова', 'setInterval(function, ms): again and again'));
tx(C, 'e2.roles.id', L3("id — taymer raqami", 'id — номер таймера', 'id: the timer number'));
tx(C, 'e2.roles.ci', L3("clearInterval(id) — to'xta", 'clearInterval(id) — стоп', 'clearInterval(id): stop'));
tx(C, 'e2.roles.cond', L3("to'xtash sharti — funksiya ichida", 'условие остановки — внутри функции', 'the stop condition goes inside the function'));
tx(C, 'e2.say.riddle', L3("setInterval o'zi to'xtaydi, deb o'ylagandim. To'xtamas ekan — uni raqami bilan biz to'xtatamiz.", 'Я думал, setInterval сам остановится. А он не останавливается — его останавливаем мы, по номеру.', 'I thought setInterval would stop by itself. It doesn’t; we stop it by its number.'));
tx(C, 'e2.say.si', L3("setInterval funksiyani har safar qayta ishga tushiradi va taymer raqamini beradi. clearInterval shu raqam bilan uni to'xtatadi.", 'setInterval запускает функцию снова и снова и отдаёт номер таймера. clearInterval по этому номеру его останавливает.', 'setInterval runs the function again and again and gives back a timer number. clearInterval stops it by that number.'));
tx(C, 'e2.say.own', L3("Mana sizning intervalingiz.", 'Вот твой интервал.', 'Here’s your interval.'));
tx(C, 'e2.say.ownKodi', L3("Mana mening raketam.", 'А вот моя ракета.', 'And here’s my rocket.'));
tx(C, 'e2.say.bridge', L3("Biz qutilar, shartlar, funksiyalar, massivlar, sahifa, bosishlar, tasodif va taymerlarni o'rgandik. Endi hamma bilganlarimizni bitta o'yinga yig'sak-chi? Bu — oxirgi, eng katta darsimiz!",
  'Мы изучили коробки, условия, функции, массивы, страницу, нажатия, случайность и таймеры. А что, если собрать всё, что мы знаем, в одну игру? Это наш последний и самый большой урок!',
  'We’ve learned boxes, conditions, functions, arrays, the page, clicks, chance and timers. What if we put everything we know into one game? That’s our last and biggest lesson!'));
