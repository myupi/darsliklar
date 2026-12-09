// Тексты Урока 39, часть 2: S3–S7 и итог (docs/resheniya-js/urok-39/02 раздел 3 с поправками 03; общие ключи Уроков 27, 37, 38 — копиями).
tx(C, 'cyrJs', L3("Kodda kirill harflari bor. Kod lotin harflarida yoziladi.", 'В коде русские буквы. Код пишут латиницей.', 'There are Russian letters in the code. Code is written in Latin letters.'));
tx(C, 'syntaxC', L3("JavaScript kodni tushunmadi. Qavslarni, oddiy va figuralisini, hamda qo'shtirnoqlarni tekshiring: ular juft-juft turadi.", 'JavaScript не понял код. Проверь скобки, круглые и фигурные, и кавычки: они стоят парами.', 'JavaScript couldn’t read the code. Check the brackets, round and curly, and the quotes: they come in pairs.'));
tx(C, 'otherC', L3("Boshqacha chiqdi. Yuz martalik chiziqqa qarang: qaysi sonlar chiqdi?", 'Вышло не то. Посмотри на полосу «100 раз»: какие числа выпали?', 'Something else came out. Look at the “100 times” strip: which numbers came up?'));
const each = (rs, k, v) => rs.forEach((r) => tx(C, 's3.rounds[' + r + '].msgs.' + k, v));
const MSG = {
  over: L3("Kubikda bo'lmaydigan son chiqdi — chiziqqa qarang.", 'Выпало число, которого нет на кубике, — посмотри на полосу.', 'A number that isn’t on a die came up. Look at the strip.'),
  short: L3("Eng kattasi kerakligidan kichik chiqdi — chiziqqa qarang.", 'Самое большое вышло меньше нужного — посмотри на полосу.', 'The largest came out smaller than needed. Look at the strip.'),
  fraction: L3("Kasr sonlar chiqyapti — butun son kerak.", 'Выходят дробные — нужно целое.', 'Fractions are coming out, but you need a whole number.'),
  constOut: L3("Har safar bir xil son — tasodif yo'q.", 'Каждый раз одно и то же число — случайности нет.', 'The same number every time, so there’s no chance in it.'),
  notDef39: L3("Bu so'zni JavaScript bilmaydi — qizil xabar. Bu yerga son yozing.", 'Это слово JavaScript не знает — красное. Впиши сюда число.', 'JavaScript doesn’t know this word, so it’s red. Type a number here.'),
  caseF39: L3("Bunday buyruq yo'q — harflar katta-kichikligi boshqa, qizil xabar.", 'Такой команды нет — регистр букв другой — красное.', 'There’s no such command: the capital letters are different, so it’s red.')
};
each([0, 1, 2], 'fraction', MSG.fraction); each([0, 1, 2], 'short', MSG.short); each([0, 1, 2], 'over', MSG.over); each([0, 1, 2], 'constOut', MSG.constOut);
each([0, 1], 'notDef39', MSG.notDef39); each([2], 'notDef39', L3("Bu so'zni JavaScript bilmaydi — qizil xabar. Kodni qaytadan ko'rib chiqing.", 'Это слово JavaScript не знает — красное. Посмотри код ещё раз.', 'JavaScript doesn’t know this word, so it’s red. Look at the code again.'));
each([1, 2], 'caseF39', MSG.caseF39);
tx(C, 's3.rounds[2].msgs.short', L3("Eng kattasi yuzdan kichik chiqdi — chiziqqa qarang.", 'Самое большое вышло меньше ста — посмотри на полосу.', 'The largest came out below a hundred. Look at the strip.'));
tx(C, 's3.rounds[2].msgs.over', L3("Yuzdan katta son chiqdi — chiziqqa qarang.", 'Выпало число больше ста — посмотри на полосу.', 'A number above a hundred came up. Look at the strip.'));
each([0, 1, 2], 'other', C.otherC);

// ── S3 · впиши ──
tx(C, 's3.say', L3("Endi navbat sizda! Kodiga kubik yasaymiz.", 'Теперь ты! Сделаем Коди кубик.', 'Your turn! Let’s make Kodi a die.'));
tx(C, 's3.rounds[0].goal', L3("Kerak: birdan oltigacha butun son", 'Нужно: целое от одного до шести', 'Goal: a whole number from one to six'));
tx(C, 's3.rounds[0].ask', L3("random nechaga ko'paytirilishini yozing", 'Впиши, на сколько умножить random', 'Type what to multiply random by'));
tx(C, 's3.rounds[0].ph', L3('son', 'число', 'number'));
tx(C, 's3.rounds[0].empty', L3("Sonni yozing.", 'Впиши число.', 'Type a number.'));
tx(C, 's3.rounds[0].msgs.whole39', L3("Bu yerga faqat son: qolgani bor.", 'Сюда — только число: остальное уже есть.', 'Only a number goes here: the rest is already there.'));
tx(C, 's3.rounds[0].msgs.nan', L3("NaN chiqdi — bu «son emas». Bu yerga son yozing.", 'Вышло NaN — это «не число». Впиши сюда число.', 'NaN came out: it means “not a number”. Type a number here.'));
tx(C, 's3.rounds[0].msgs.zeroIn', L3("Nol chiqyapti, kubikda esa nol yo'q — oxiriga qarang.", 'Выпадает ноль, а на кубике нуля нет — посмотри на конец.', 'Zero comes up, but a die has no zero. Look at the ending.'));
tx(C, 's3.rounds[0].hints[0]', L3("Kubikda nechta son bor?", 'Сколько чисел на кубике?', 'How many numbers are on a die?'));
tx(C, 's3.rounds[0].hints[1]', L3("Pastga yaxlitlab, bitta qo'shilsa, eng kattasi qancha bo'ladi?", 'Если округлить вниз и прибавить один, какое будет самое большое?', 'If you round down and add one, what’s the largest?'));
tx(C, 's3.rounds[0].example', lit3('let n = Math.floor(Math.random() * 10) + 1;'));
tx(C, 's3.rounds[0].right', L3("Kubik tayyor — birdan oltigacha!", 'Кубик готов — от одного до шести!', 'The die is ready: one to six!'));
tx(C, 's3.rounds[1].goal', L3("Kerak: kasr emas, butun son", 'Нужно: не дробь, а целое', 'Goal: a whole number, not a fraction'));
tx(C, 's3.rounds[1].ask', L3("Pastga yaxlitlaydigan buyruqni yozing", 'Впиши команду, которая округляет вниз', 'Type the command that rounds down'));
tx(C, 's3.rounds[1].ph', L3('buyruq', 'команда', 'command'));
tx(C, 's3.rounds[1].empty', L3("Buyruq nomini yozing.", 'Впиши имя команды.', 'Type the command name.'));
tx(C, 's3.rounds[1].msgs.notMath', L3("Bu buyruq yaxlitlamaydi — yana kasr sonlar chiqdi.", 'Эта команда не округляет — снова дробные.', 'That command doesn’t round, so fractions came out again.'));
tx(C, 's3.rounds[1].msgs.noMethod39', L3("Math da bunday buyruq yo'q — qizil xabar.", 'У Math нет такой команды — красное.', 'Math has no such command, so it’s red.'));
tx(C, 's3.rounds[1].hints[0]', L3("Qaysi buyruq kasr qismini tashlab yuboradi?", 'Какая команда отбрасывает дробную часть?', 'Which command drops the fraction part?'));
tx(C, 's3.rounds[1].hints[1]', L3("Ko'rsatuvda kasr qismini qaysi buyruq tashlab yubordi?", 'Какая команда в показе отбрасывала дробную часть?', 'Which command dropped the fraction part in the demo?'));
tx(C, 's3.rounds[1].example', lit3('let n = Math.floor(Math.random() * 3) + 1;'));
tx(C, 's3.rounds[1].right', L3("Mana — pastga yaxlitlaydigan buyruq!", 'Вот она — команда, что округляет вниз!', 'There it is, the command that rounds down!'));
tx(C, 's3.rounds[2].goal', L3("Kerak: sandiqda birdan yuzgacha tanga", 'Нужно: в сундуке от одного до ста монет', 'Goal: one to a hundred coins in the chest'));
tx(C, 's3.rounds[2].ask', L3("Tasodifiy sonni o'zingiz to'liq yozing", 'Напиши случайное число целиком', 'Write the whole random number yourself'));
tx(C, 's3.rounds[2].ph', L3('kod', 'код', 'code'));
tx(C, 's3.rounds[2].empty', L3("Butun ifodani yozing.", 'Впиши всё выражение.', 'Type the whole expression.'));
tx(C, 's3.rounds[2].msgs.mathCase', L3("Math katta harf bilan yoziladi — qizil xabar.", 'Math пишется с большой буквы — красное.', 'Math starts with a capital letter, so it’s red.'));
tx(C, 's3.rounds[2].msgs.nan', L3("NaN chiqdi: random dan keyin qavslar yo'q, son o'rniga buyruqning o'zi turibdi.", 'Вышло NaN: после random нет скобок, вместо числа — сама команда.', 'NaN came out: there are no brackets after random, so the command itself is there instead of a number.'));
tx(C, 's3.rounds[2].msgs.zeroIn', L3("Nol chiqyapti, yuz esa yo'q — oxirida nimadir yetishmayapti.", 'Выпадает ноль, а ста нет — в конце чего-то не хватает.', 'Zero comes up but a hundred never does: something’s missing at the end.'));
tx(C, 's3.rounds[2].hints[0]', L3("Kubikdagi formulani eslang. Nima o'zgaradi?", 'Вспомни формулу кубика. Что поменяется?', 'Remember the die formula. What changes?'));
tx(C, 's3.rounds[2].hints[1]', L3("Nechaga ko'paytiramiz va oxirida nima qo'shamiz?", 'На сколько умножить и что прибавить в конце?', 'What do we multiply by, and what do we add at the end?'));
tx(C, 's3.rounds[2].example', lit3('Math.floor(Math.random() * 12) + 1'));
tx(C, 's3.rounds[2].right', L3("Sandiq to'ldi — birdan yuzgacha!", 'Сундук наполнился — от одного до ста!', 'The chest is full: one to a hundred!'));
tx(C, 's3.ok', L3("Kubik ham, sandiq ham tayyor!", 'И кубик, и сундук готовы!', 'The die and the chest are both ready!'));

// ── S4 · показ ──
tx(C, 's4.say', L3("Tasodifiy son qayerda asqotadi? Uchta misol.", 'Где пригодится случайное число? Три примера.', 'Where does a random number come in handy? Three examples.'));
tx(C, 's4.ask', L3("Konsolga, sahifaga va chiziqqa qarang", 'Смотри на консоль, страницу и полосу', 'Watch the console, the page and the strip'));
tx(C, 's4.askDone', L3("Tasodifiy sonni tekshirsa ham, ko'rsatsa ham bo'ladi", 'Случайное число можно и проверять, и показывать', 'A random number can be checked and shown'));
tx(C, 's4.steps[0]', L3("Kubik to'rt marta tashlandi. Olti chiqqanda — «Omad!».", 'Кубик бросили четыре раза. Когда выпала шестёрка — «Удача!».', 'The die was rolled four times. When six came up: “Lucky!”.'));
tx(C, 's4.steps[1]', L3("Har bir bosishda — yangi son sahifada.", 'Каждое нажатие — новое число на странице.', 'Each click puts a new number on the page.'));
tx(C, 's4.steps[2]', L3("Tanga: random yarimdan kichik bo'lsa — gerb, bo'lmasa — raqam. Yuz martada taxminan teng.", 'Монетка: random меньше половины — орёл, иначе — решка. За сто раз примерно поровну.', 'A coin: if random is below a half, heads; otherwise, tails. Over a hundred times, about even.'));
tx(C, 's4.help[0]', L3("Konsol, sahifa va chiziqqa qarang.", 'Смотри на консоль, страницу и полосу.', 'Look at the console, the page and the strip.'));
tx(C, 's4.help[1]', L3("Tasodifiy sonni if bilan tekshirsa va bosishda ko'rsatsa bo'ladi.", 'Случайное число можно проверить в if и показать по нажатию.', 'You can check a random number with if and show it on a click.'));
tx(C, 's4.help[2]', L3("Hayotda: tanga tashladingiz — nima tushishini bilmaysiz, lekin ikkisidan biri ekanini bilasiz.", 'В жизни: подбросил монетку — не знаешь, что выпадет, но знаешь, что одно из двух.', 'In real life: you flip a coin. You don’t know which side, but you know it’s one of two.'));

// ── S5 · «Сундук» ──
tx(C, 's5.say', L3("Sandiqni yig'amiz: har ochilganda yangi sovg'a.", 'Соберём сундук: каждый раз новый приз.', 'Let’s build the chest: a new prize every time.'));
tx(C, 's5.goal', L3("Kerak: birdan yigirmagacha tanga", 'Нужно: от одного до двадцати монет', 'Goal: one to twenty coins'));
tx(C, 's5.ask', L3("Buyruq, son va oxirini yig'ing", 'Собери команду, число и конец', 'Build the command, the number and the ending'));
tx(C, 's5.msgs.notMath', C.s3.rounds[1].msgs.notMath);
tx(C, 's5.msgs.caseF39', C.s3.rounds[1].msgs.caseF39);
tx(C, 's5.msgs.short', MSG.short);
tx(C, 's5.msgs.over', L3("Yigirmadan ortiq tanga chiqdi — songa qarang.", 'Выпало больше двадцати монет — посмотри на число.', 'More than twenty coins came up. Look at the number.'));
tx(C, 's5.msgs.zeroIn', L3("Nol yoki undan kichik chiqdi — oxiriga qarang.", 'Выпал ноль или меньше — посмотри на конец.', 'Zero or less came up. Look at the ending.'));
tx(C, 's5.hints[0]', L3("Qaysi buyruq yaxlitlaydi, nechaga ko'paytiramiz, oxirida nima?", 'Какая команда округляет, на сколько умножаем, что в конце?', 'Which command rounds, what do we multiply by, and what goes at the end?'));
tx(C, 's5.hints[1]', L3("Kubikda olti edi — yigirmada nima o'zgaradi?", 'У кубика было шесть — что поменяется для двадцати?', 'The die had six. What changes for twenty?'));
tx(C, 's5.hints[2]', L3("Kubikdagi formulaga qarang va shunga o'xshash yig'ing.", 'Посмотри на формулу кубика и собери так же.', 'Look at the die formula and build it the same way.'));
tx(C, 's5.example', lit3('Math.floor(Math.random() * 6) + 1'));
tx(C, 's5.hintLit', L3("Yonib turgan bo'lakni joyiga qo'ying.", 'Поставь подсвеченный кусочек на место.', 'Put the highlighted piece in place.'));
tx(C, 's5.ok', L3("Sandiq ochilyapti — har safar boshqacha!", 'Сундук открывается — каждый раз по-новому!', 'The chest opens, different every time!'));
tx(C, 's5.right', L3("Sandiq yig'ildi!", 'Сундук собран!', 'The chest is built!'));

// ── S6 · найди и почини ──
tx(C, 's6.say', L3("Uchta tasodif buzilgan. Konsol va chiziqqa qarang!", 'Три случайности сломаны. Смотри в консоль и на полосу!', 'Three random lines are broken. Look at the console and the strip!'));
tx(C, 's6.ask', L3("Ishlamayotgan qatorni toping", 'Найди неверную строку', 'Find the wrong line'));
tx(C, 's6.askFix', L3("Qatorni tuzating", 'Исправь строку', 'Fix the line'));
tx(C, 's6.msgOk', L3("Bu qator to'g'ri. Konsol va chiziqqa qarang: qaysi qatorda muammo?", 'Эта строка верна. Посмотри на консоль и полосу: в какой строке проблема?', 'This line is fine. Look at the console and the strip: which line has the problem?'));
tx(C, 's6.rounds[0].goal', L3("Kerak: birdan oltigacha butun son", 'Нужно: целое от одного до шести', 'Goal: a whole number from one to six'));
tx(C, 's6.rounds[0].why', L3("random buyruq — uni qavslar bilan chaqirish kerak. Qavssiz u son emas, ko'paytirsa NaN chiqadi.", 'random — команда, её нужно вызвать со скобками. Без скобок это не число, и умножение даёт NaN.', 'random is a command, and you run it with brackets. Without them it isn’t a number, so multiplying gives NaN.'));
tx(C, 's6.rounds[0].hint1', L3("NaN nimani anglatadi?", 'Что значит NaN?', 'What does NaN mean?'));
tx(C, 's6.rounds[0].hint2', L3("random dan keyin nima yetishmayapti?", 'Чего не хватает после random?', 'What’s missing after random?'));
tx(C, 's6.rounds[0].right', L3("NaN yo'qoldi!", 'NaN пропало!', 'The NaN is gone!'));
tx(C, 's6.rounds[0].fixNo.arg', L3("Oltini qavsga yozib bo'lmaydi: random baribir birdan kichik kasr beradi — har safar bir chiqadi.", 'Шесть в скобки не вписать: random всё равно даёт дробь меньше единицы — каждый раз выходит один.', 'You can’t put six in the brackets: random still gives a fraction below one, so one comes out every time.'));
tx(C, 's6.rounds[0].fixNo.plus', L3("Ko'paytirish plyusga almashdi, random esa hamon qavssiz — yana NaN.", 'Умножение стало плюсом, а random всё ещё без скобок — снова NaN.', 'Multiplying became a plus, and random is still without brackets, so NaN again.'));
tx(C, 's6.rounds[1].goal', L3("Kerak: birdan oltigacha butun son", 'Нужно: целое от одного до шести', 'Goal: a whole number from one to six'));
tx(C, 's6.rounds[1].why', L3("JavaScript katta-kichik harfni farqlaydi: floor kichik harf bilan.", 'JavaScript различает большие и маленькие буквы: floor — с маленькой.', 'JavaScript tells capital and small letters apart: floor is lowercase.'));
tx(C, 's6.rounds[1].hint1', L3("Qizil xabar nima deyapti?", 'Что говорит красное сообщение?', 'What does the red message say?'));
tx(C, 's6.rounds[1].hint2', L3("Buyruq nomini harfma-harf solishtiring.", 'Сравни имя команды буква за буквой.', 'Compare the command name letter by letter.'));
tx(C, 's6.rounds[1].right', L3("Qizil xabar yo'qoldi!", 'Красное исчезло!', 'The red message is gone!'));
tx(C, 's6.rounds[1].fixNo.lowM', L3("Math katta harf bilan boshlanadi: «math» deganda yana qizil xabar.", 'Math начинается с большой буквы: на «math» снова красное.', 'Math starts with a capital letter: “math” is red again.'));
tx(C, 's6.rounds[1].fixNo.randCap', L3("random ham kichik harf bilan yoziladi — qizil xabar hamon bor.", 'random тоже пишется с маленькой — красное осталось.', 'random is lowercase too, so the red message is still there.'));
tx(C, 's6.rounds[2].goal', L3("Kerak: kubik — birdan oltigacha", 'Нужно: кубик — от одного до шести', 'Goal: a die, one to six'));
tx(C, 's6.rounds[2].why', L3("Bitta qo'shilmasa, sonlar noldan boshlanadi va olti chiqmaydi.", 'Без плюс одного числа начинаются с нуля, и шестёрка не выпадает.', 'Without adding one, the numbers start at zero and six never comes up.'));
tx(C, 's6.rounds[2].hint1', L3("Chiziqda qaysi son ortiqcha, qaysi biri yo'q?", 'Какое число на полосе лишнее, а какого нет?', 'Which number on the strip is extra, and which is missing?'));
tx(C, 's6.rounds[2].hint2', L3("Sonlarni bittaga qanday surish mumkin?", 'Как сдвинуть числа на один?', 'How can you shift the numbers by one?'));
tx(C, 's6.rounds[2].right', L3("Kubik to'g'ri — birdan oltigacha!", 'Кубик верный — от одного до шести!', 'The die is right: one to six!'));
tx(C, 's6.rounds[2].fixNo.seven', L3("Nol hamon chiqadi, endi esa olti ham chiqadi — kubikda ular yo'q.", 'Ноль всё ещё выпадает, а теперь ещё и шесть — это не по кубику.', 'Zero still comes up, and now six too: that isn’t right for a die.'));
tx(C, 's6.rounds[2].fixNo.minus', L3("Bu sonlarni pastga suradi: minus bir ham chiqadi.", 'Так числа сдвигаются вниз: выпадает даже минус один.', 'That shifts the numbers down: even minus one comes up.'));
tx(C, 's6.hint3Line', L3("Yonib turgan qatorni bosing.", 'Нажми подсвеченную строку.', 'Tap the highlighted line.'));
tx(C, 's6.hint3', L3("Yonib turgan tuzatishni tanlang.", 'Выбери подсвеченное исправление.', 'Pick the highlighted fix.'));
tx(C, 's6.ok', L3("Uchala tasodif ishlayapti!", 'Все три случайности работают!', 'All three random lines work!'));

// ── S7 · своя кнопка ──
tx(C, 's7.say', L3("Endi o'z tugmangiz — namunasiz! Kartochkani tanlang.", 'Теперь своя кнопка — без образца! Выбери карточку.', 'Now your own button, no example! Pick a card.'));
tx(C, 's7.ask', L3("Kartochkani tanlang va sonni yozing", 'Выбери карточку и напиши число', 'Pick a card and write the number'));
tx(C, 's7.cards[0]', L3('Kubik', 'Кубик', 'Die'));
tx(C, 's7.cards[1]', L3('Sandiq', 'Сундук', 'Chest'));
tx(C, 's7.cards[2]', L3("Omadli raqam", 'Счастливое число', 'Lucky number'));
tx(C, 's7.ph', L3('kod', 'код', 'code'));
tx(C, 's7.cardGoal[0]', L3("Kerak: bosilganda birdan oltigacha son", 'Нужно: по нажатию число от одного до шести', 'Goal: a number from one to six on each click'));
tx(C, 's7.cardGoal[1]', L3("Kerak: bosilganda birdan elliktagacha tanga", 'Нужно: по нажатию от одного до пятидесяти монет', 'Goal: one to fifty coins on each click'));
tx(C, 's7.cardGoal[2]', L3("Kerak: bosilganda birdan o'ngacha son", 'Нужно: по нажатию число от одного до десяти', 'Goal: a number from one to ten on each click'));
tx(C, 's7.checklist', [L3("butun sonlar", 'целые числа', 'whole numbers'), L3("eng kichigi — bir", 'самое маленькое — один', 'the smallest is one'), L3("eng kattasi — kartochkadagidek", 'самое большое — как на карточке', 'the largest matches the card'), L3("har bosishda yangi son", 'каждое нажатие — новое число', 'a new number on each click')]);
tx(C, 's7.msgs.empty', L3("Ifoda uchun joy bo'sh.", 'Место для выражения пустое.', 'The spot for the expression is empty.'));
tx(C, 's7.msgs.cyrJs', C.cyrJs);
tx(C, 's7.msgs.syntax8', C.syntaxC);
tx(C, 's7.msgs.other8', C.otherC);
tx(C, 's7.msgs.cardMax', L3("Sonlar to'g'ri, lekin boshqa kartochkaniki — eng kattasini solishtiring.", 'Числа верные, но для другой карточки — сравни самое большое.', 'The numbers are right, but for another card. Compare the largest.'));
tx(C, 's7.msgs.mathCase', C.s3.rounds[2].msgs.mathCase);
tx(C, 's7.msgs.caseF39', MSG.caseF39);
tx(C, 's7.msgs.nan', C.s3.rounds[2].msgs.nan);
tx(C, 's7.msgs.constOut', MSG.constOut);
tx(C, 's7.msgs.fraction', MSG.fraction);
tx(C, 's7.msgs.zeroIn', L3("Nol chiqyapti — eng kichigi bir bo'lishi kerak. Oxirida nimadir yetishmayapti.", 'Выпадает ноль — самое маленькое должно быть один. В конце чего-то не хватает.', 'Zero comes up, but the smallest should be one. Something’s missing at the end.'));
tx(C, 's7.msgs.short', L3("Eng kattasi kartochkadagidan kichik chiqdi — chiziqqa qarang.", 'Самое большое вышло меньше, чем на карточке, — посмотри на полосу.', 'The largest came out smaller than on the card. Look at the strip.'));
tx(C, 's7.msgs.over', L3("Eng kattasi kartochkadagidan katta chiqdi — chiziqqa qarang.", 'Самое большое вышло больше, чем на карточке, — посмотри на полосу.', 'The largest came out bigger than on the card. Look at the strip.'));
tx(C, 's7.msgs.notDef39', C.s3.rounds[2].msgs.notDef39);
tx(C, 's7.hints[0]', L3("Kartochkada eng katta son qancha?", 'Какое самое большое число на карточке?', 'What’s the largest number on the card?'));
tx(C, 's7.hints[1]', L3("Nechaga ko'paytirasiz, qanday yaxlitlaysiz va qanday surasiz?", 'На сколько умножишь, как округлишь и как сдвинешь?', 'What will you multiply by, how will you round, and how will you shift?'));
tx(C, 's7.hints[2]', L3("Namunadagi son boshqa kartochka uchun. Formulani oling, sonni o'zgartiring.", 'Число в образце — для другой карточки. Возьми формулу и поменяй число.', 'The number in the example is for another card. Take the formula and change the number.'));
tx(C, 's7.example[0]', lit3('Math.floor(Math.random() * 20) + 1'));
tx(C, 's7.example[1]', lit3('Math.floor(Math.random() * 6) + 1'));
tx(C, 's7.example[2]', lit3('Math.floor(Math.random() * 100) + 1'));
tx(C, 's7.ok', L3("Tugmangiz har safar yangi son beradi!", 'Твоя кнопка каждый раз даёт новое число!', 'Your button gives a new number every time!'));

// ── E1 · итог ──
tx(C, 'e1.ask', L3("Hammasini birga ko'ring", 'Посмотри на всё вместе', 'See it all together'));
tx(C, 'e1.roles.random', L3("Math.random() — noldan birgacha kasr", 'Math.random() — дробь от нуля до единицы', 'Math.random(): a fraction from zero to one'));
tx(C, 'e1.roles.mul', L3("* N — cho'zadi: noldan N gacha", '* N — растягивает: от нуля до N', '* N stretches it: zero to N'));
tx(C, 'e1.roles.floor', L3("Math.floor — pastga, butungacha", 'Math.floor — вниз, до целого', 'Math.floor: down to a whole number'));
tx(C, 'e1.roles.plus', L3("+ 1 — birdan boshlaydi", '+ 1 — начинает с единицы', '+ 1: starts at one'));
tx(C, 'e1.say.riddle', L3("Math.random butun son beradi, deb o'ylagandim. U kasr berar ekan — butun sonni esa o'zimiz yasaymiz.", 'Я думал, Math.random даёт целое. А он даёт дробь — целое мы делаем сами.', 'I thought Math.random gives a whole number. It gives a fraction, and we make the whole number ourselves.'));
tx(C, 'e1.say.recipe', L3("Ko'paytiramiz, pastga yaxlitlaymiz, bitta qo'shamiz — va birdan N gacha tasodifiy son tayyor.", 'Умножаем, округляем вниз, прибавляем один — и случайное число от одного до N готово.', 'Multiply, round down, add one, and a random number from one to N is ready.'));
tx(C, 'e1.say.own', L3("Mana sizning tugmangiz va uning yuz martalik chizig'i.", 'Вот твоя кнопка и её полоса «100 раз».', 'Here’s your button and its “100 times” strip.'));
tx(C, 'e1.say.ownKodi', L3("Mana mening kubigim.", 'А вот мой кубик.', 'And here’s my die.'));
tx(C, 'e1.say.bridge', L3("Hozircha faqat son tanladik. Son emas, rang yoki qahramonni tasodifan tanlab bo'ladimi? Buni keyingi darsda o'ynab ko'ramiz!",
  'Пока мы выбирали только числа. А можно случайно выбрать не число, а цвет или героя? Сыграем в это в следующем уроке!',
  'So far we only picked numbers. Can we randomly pick not a number, but a color or a hero? We’ll play with that next lesson!'));
