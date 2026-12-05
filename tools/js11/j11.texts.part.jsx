// АВТО: тексты из docs/resheniya-js/urok-19/02-redaktor.md (раздел 3, окончательные блоки без обрезанных); правки решения 03 — в j11.texts2.part.jsx
tx(UI, 'next', L3('Massivni sikl bilan aylanib chiqish', 'Перебор массива циклом', 'Looping through an array'));
tx(UI, 'colI', L3('i', 'i', 'i'));
tx(UI, 'colCond', L3('shart', 'условие', 'condition'));
tx(UI, 'colOut', L3('konsol', 'вывод', 'output'));
tx(JEX, 'iter', L3('{n}-aylanish', 'круг {n}', 'round {n}'));
tx(JEX, 'loopStop', L3("Sikl to'xtatildi: mingdan ortiq aylanish", 'Цикл остановлен: больше тысячи кругов', 'Loop stopped: more than a thousand rounds'));
tx(JEX, 'more', L3('… yana {n} qator', '… ещё строк: {n}', '… {n} more lines'));
tx(OUT, 'redErr', L3('Qizil xato', 'Красная ошибка', 'A red error'));
tx(OUT, 'jump', L3('Sakrash ', 'Прыжок ', 'Jump '));
tx(OUT, 'done', L3('Mashq tugadi', 'Тренировка окончена', 'Workout over'));
tx(OUT, 'coins', L3('Tangalar: ', 'Монеты: ', 'Coins: '));
tx(OUT, 'start', L3('Start!', 'Старт!', 'Go!'));
tx(OUT, 'round', L3('Raund ', 'Раунд ', 'Round '));
tx(C, 's1.eyebrow', L3('Beshta bir xil qator', 'Пять одинаковых строк', 'Five lines alike'));
tx(C, 's1.ask', L3('Kodni ishga tushiring', 'Запусти код', 'Run the code'));
tx(C, 's1.say', L3("Salom! O'tgan dars savol bilan tugadi: yigirmata narsa uchun yigirmata console.log yozamizmi? Mana, qahramonning mashqi: beshta sakrash. Qani, ishga tushiring!",
 'Привет! Прошлый урок закончился вопросом: двадцать вещей — двадцать строк console.log? Вот тренировка героя: пять прыжков. Ну-ка, запусти!',
 'Hi! Last lesson ended with a question: twenty things, twenty console.log lines? Here’s the hero’s workout: five jumps. Go on, run it!'));
tx(C, 's1.two', L3("Beshta sakrash, beshta qator. Ular deyarli bir xil, faqat son o'zgaradi. Sakrash yuzta bo'lsa-chi? Yuzta qatorni ko'chirib, har birida sonni o'zgartirib chiqasizmi?",
 'Пять прыжков — пять строк, почти одинаковых: меняется только число. А если прыжков сто? Сто строк копировать и в каждой менять число?',
 'Five jumps, five lines. They’re almost the same; only the number changes. What if there were a hundred jumps? Copy a hundred lines and change the number in each one?'));
tx(C, 's1.riddle', L3("Lekin men for degan buyruqni o'rganib oldim: u qatorlarni o'zi takrorlaydi. Yozilishi shunday: for, qavs ichida let i teng nol, i beshdan kichik va i plyus plyus. Hisoblab chiqdim: i noldan boshlanib, beshgacha boradi. Nol, bir, ikki, uch, to'rt, besh, demak, olti marta aylanadi. Hisobim to'g'rimi? Tekshirib ko'ramiz.",
 'Но я выучил команду for: она сама повторяет строки. Пишут так: for, а в скобках let i равно ноль, i меньше пяти и i плюс плюс. Я посчитал: i начинается с нуля и идёт до пяти. Ноль, один, два, три, четыре, пять — значит, шесть кругов. Верно я посчитал? Проверим.',
 'But I’ve learned a command called for: it repeats lines by itself. You write it like this: for, and in brackets let i equal zero, i less than five and i plus plus. I worked it out: i starts at zero and goes up to five. Zero, one, two, three, four, five, so six rounds. Did I count right? Let’s check.'));
tx(C, 's1.askDone', L3("Topishmoq: i < 5 bo'lsa, sikl olti marta aylanadimi?", 'Загадка: при i < 5 цикл сделает шесть кругов?', 'Riddle: with i < 5, will the loop go round six times?'));
tx(C, 's2.eyebrow', L3('Uch qism va aylanishlar', 'Три части и круги', 'Three parts and rounds'));
tx(C, 's2.ask', L3("Kuzatib turing: i qanday o'zgaradi?", 'Следи: как меняется i?', 'Keep watching: how does i change?'));
tx(C, 's2.askDone', L3("Boshlanish bir marta, keyin: shart, tana, qadam", 'Начало — один раз, потом: условие, тело, шаг', 'Start once, then: condition, body, step'));
tx(C, 's2.say', L3("Keling, for ichida nima bo'layotganini ko'ramiz. for so'zidan keyingi qavslarga va i qutisiga qarab turing.",
 'Посмотрим, как for работает внутри. Следи за скобками после for и за коробкой i.',
 'Let’s see what happens inside for. Watch the brackets after for and the i box.'));
tx(C, 's2.steps[0]', L3("for so'zidan keyingi qavs ichida uchta qism bor, ular nuqtali vergul bilan ajratiladi. Birinchisi boshlanish: let i teng nol. U faqat bir marta, eng boshida ishlaydi. Xotirada i qutisi paydo bo'ldi. i hisoblagich, ya'ni aylanishlarni sanaydigan quti degani.",
 'В скобках после for три части через точку с запятой. Первая — начало: let i равно ноль. Она работает один раз, в самом начале: появилась коробка i. i — это счётчик, то есть коробка, которая считает круги.',
 'Inside the brackets after for there are three parts, separated by semicolons. The first is the start: let i equal zero. It runs only once, at the very beginning: the i box appeared in Memory. i is a counter, a box that counts the rounds.'));
tx(C, 's2.steps[1]', L3("Ikkinchi qism shart. JavaScript uni har bir aylanishdan oldin so'raydi: nol uchdan kichikmi? true, demak, aylanish bo'ladi.",
 'Вторая часть — условие. JavaScript спрашивает его перед каждым кругом: ноль меньше трёх? true — значит, круг будет.',
 'The second part is the condition. JavaScript asks it before every round: is zero less than three? true, so there will be a round.'));
tx(C, 's2.steps[2]', L3("Jingalak qavslar ichidagi qatorlar bajarildi, bu birinchi aylanish. Ularni sikl tanasi deyiladi. Uchinchi qism qadam: i plyus plyus. Bunday yozilsa, i bittaga oshadi. Qadam har bir aylanishning oxirida ishlaydi.",
 'Строки в фигурных скобках выполнились — это первый круг. Их называют телом цикла. Третья часть — шаг: i плюс плюс. Так i становится на один больше. Шаг работает в конце каждого круга.',
 'The lines in curly brackets ran: that’s the first round. They’re called the loop body. The third part is the step: i plus plus. Written like that, i goes up by one. The step runs at the end of every round.'));
tx(C, 's2.steps[3]', L3("Uch uchdan kichikmi? Yo'q, false. Sikl tugadi, i qutisi ham yo'qoldi. Endi jingalak qavsdan keyingi qator ishlaydi.",
 'Три меньше трёх? Нет, false. Цикл закончился, и коробки i больше нет. Дальше идёт строка после фигурной скобки.',
 'Is three less than three? No, false. The loop is over, and the i box is gone. Now the line after the curly bracket runs.'));
tx(C, 's2.steps[4]', L3("Men ko'chirgan o'sha beshta sakrash, lekin sikl atigi uch qator. Yuzta sakrash kerakmi? Faqat bitta son o'zgaradi.",
 'Те же пять прыжков, что я копировал, — а цикл занимает три строки. Нужно сто прыжков? Меняется одно число.',
 'The same five jumps I copied, but the loop takes just three lines. Need a hundred jumps? You change just one number.'));
tx(C, 's2.help[0]', L3("Qavs ichidagi qaysi qism yonayotganiga va i qutisiga qarang.", 'Смотри, какая часть в скобках горит, и на коробку i.', 'Look at which part in the brackets lights up, and at the i box.'));
tx(C, 's2.help[1]', L3("Boshlanish bir marta ishlaydi. Keyin aylana bo'ylab: shart, tana, qadam. Shart false bo'lishi bilan sikl tugaydi.", 'Начало — один раз. Потом по кругу: условие, тело, шаг. Как только условие false, цикл кончается.', 'The start runs once. Then round and round: condition, body, step. As soon as the condition is false, the loop ends.'));
tx(C, 's2.help[2]', L3("Hayotda ham shunday. Stadiondagi murabbiy esingizdami? Har bir aylanishdan oldin u hisobga qaraydi: uchtadan kam bo'lsa, yana yuguring. Aylanishdan keyin hisob bittaga oshadi. Uchta bo'ldimi, bas.", 'В жизни так же: вспомни тренера на стадионе. Перед каждым кругом он смотрит на счёт: меньше трёх — беги ещё. После круга счёт на один больше. Три — хватит.', 'Same in life: think of a coach at the stadium. Before every lap he checks the count: fewer than three, run again. After the lap, the count goes up by one. Three? That’s enough.'));
tx(C, 's3.eyebrow', L3('Necha marta aylanadi?', 'Сколько кругов?', 'How many rounds?'));
tx(C, 's3.ask', L3('Konsolda nima chiqadi?', 'Что появится в консоли?', 'What will the console show?'));
tx(C, 's3.say', L3("Qani, taxmin qilib ko'ring! Birinchi kod mening topishmog'im.", 'Ну-ка, угадай! Первый код — моя загадка.', 'Come on, guess! The first code is my riddle.'));
tx(C, 's3.right', [L3("To'ppa-to'g'ri!", 'В точку!', 'Nailed it!'), L3("Xuddi o'zi!", 'Оно самое!', 'That’s the one!'), L3('Ana endi!', 'Вот так!', 'There you go!')]);
tx(C, 's3.riddle', L3("Voy, shoshib qolibman! Shart har bir aylanishdan oldin so'raladi. i besh bo'lganda, besh beshdan kichikmi, deb so'raladi. Javob false, shuning uchun oltinchi aylanish yo'q. Sikl besh marta aylandi: noldan to'rtgacha. Noldan boshlanib, beshdan kichik bo'lsa, roppa-rosa besh marta.",
 'Ох, поторопился я! Условие проверяется перед каждым кругом. Когда i стал пять, спрашивается: пять меньше пяти? Ответ false, поэтому шестого круга нет. Кругов пять: от нуля до четырёх. С нуля и «меньше пяти» — ровно пять раз.',
 'Ugh, I rushed it! The condition is checked before every round. When i became five, it asks: is five less than five? The answer is false, so there’s no sixth round. There were five rounds: zero to four. Starting at zero with “less than five” means exactly five times.'));
tx(C, 's3.rounds[0].no.kodi', L3("Men ham beshni sanab qo'ygandim! Lekin i besh bo'lganda, besh beshdan kichikmi, degan savolga javob false. Sikl beshni chiqarishdan oldin tugadi.", 'Я тоже посчитал пятёрку! Но когда i стал пять, на вопрос «пять меньше пяти?» ответ false. Цикл закончился раньше, чем дошло до пятёрки.', 'I counted the five too! But when i became five, “is five less than five?” gives false. The loop ended before it could print the five.'));
tx(C, 's3.rounds[0].no.fromOne', L3("Boshlanish let i teng nol. Birinchi aylanishda nol chiqadi.", 'Начало — let i равно ноль. В первом круге выходит ноль.', 'The start is let i equal zero. The first round prints zero.'));
tx(C, 's3.rounds[0].no.oneLess', L3("i to'rt bo'lganda, to'rt beshdan kichik: true. Demak, to'rt ham chiqadi.", 'При i четыре: четыре меньше пяти — true. Значит, четвёрка тоже выходит.', 'When i is four, four is less than five: true. So four comes out too.'));
tx(C, 's3.rounds[0].why', L3("Nol, bir, ikki, uch, to'rt: besh marta aylandi. i besh bo'lganda shart false.", 'Ноль, один, два, три, четыре — пять кругов. При i пять условие false.', 'Zero, one, two, three, four: five rounds. When i is five, the condition is false.'));
tx(C, 's3.rounds[0].twin.why', L3("Nol, bir, ikki: uch marta aylandi. i uch bo'lganda shart false.", 'Ноль, один, два — три круга. При i три условие false.', 'Zero, one, two: three rounds. When i is three, the condition is false.'));
tx(C, 's3.rounds[1].no.lt', L3("Bu yerda i ko'pi bilan uch bo'lishi mumkin, deyilgan. i uch bo'lganda shart true, uch ham chiqadi.", 'Знак «меньше или равно»: при i три условие «три меньше или равно трём» — true, тройка выходит.', 'This says i can be at most three. When i is three, the condition is true, so three comes out.'));
tx(C, 's3.rounds[1].no.zero', L3("Bu yerda boshlanish let i teng bir. Nol chiqmaydi.", 'Здесь начало — let i равно один. Ноль не выходит.', 'Here the start is let i equal one. Zero doesn’t come out.'));
tx(C, 's3.rounds[1].no.over', L3("i to'rt bo'lganda, to'rt ko'pi bilan uchmi? Yo'q, false: to'rt chiqmaydi.", 'При i четыре: «четыре меньше или равно трём»? Нет, false — четвёрки нет.', 'When i is four: is four at most three? No, false: four doesn’t come out.'));
tx(C, 's3.rounds[1].why', L3("Birdan uchgacha, uch ham kiradi: uch marta aylandi.", 'От одного до трёх включительно — три круга.', 'From one to three, three included: three rounds.'));
tx(C, 's3.rounds[1].twin.why', L3("Ikki, uch, to'rt: i besh bo'lganda shart false.", 'Два, три, четыре: при i пять условие false.', 'Two, three, four: when i is five, the condition is false.'));
tx(C, 's3.rounds[2].no.oneStep', L3("Bu yerda qadam i plyus teng ikki: har aylanishda i ikkitaga oshadi.", 'Шаг здесь — i плюс равно два: за круг i растёт на два.', 'Here the step is i plus equals two: each round, i goes up by two.'));
tx(C, 's3.rounds[2].no.edge10', L3("i o'n bo'lganda, o'n o'ndan kichikmi? Yo'q, false: o'n chiqmaydi.", 'При i десять: «десять меньше десяти»? Нет, false — десятки нет.', 'When i is ten: is ten less than ten? No, false: ten doesn’t come out.'));
tx(C, 's3.rounds[2].no.skip0', L3("Qadam aylanishning oxirida ishlaydi. Birinchi aylanishda i hali nol, nol chiqadi.", 'Шаг работает в конце круга. В первом круге i ещё ноль — ноль выходит.', 'The step runs at the end of the round. In the first round, i is still zero, so zero comes out.'));
tx(C, 's3.rounds[2].why', L3("Nol, ikki, to'rt, olti, sakkiz. Keyin i o'n bo'ladi, shart false.", 'Ноль, два, четыре, шесть, восемь. Потом i десять — условие false.', 'Zero, two, four, six, eight. Then i is ten, and the condition is false.'));
tx(C, 's3.rounds[2].twin.why', L3("Bir, to'rt, yetti. Keyin i o'n bo'ladi, shart false.", 'Один, четыре, семь. Потом i десять — условие false.', 'One, four, seven. Then i is ten, and the condition is false.'));
tx(C, 's3.hints[0]', L3("i qaysi sondan boshlanadi? Shart qachon false bo'ladi?", 'С какого числа начинается i? Когда условие станет false?', 'Which number does i start at? When does the condition become false?'));
tx(C, 's3.hints[1]', L3("Boshlanish bir marta. Har aylanishdan oldin shart: true bo'lsa aylanish bor, false bo'lsa sikl tugaydi. Qadam aylanishning oxirida.", 'Начало — один раз. Перед каждым кругом условие: true — круг есть, false — конец. Шаг — в конце круга.', 'The start runs once. Before every round, the condition: true means a round, false means the end. The step comes at the end of the round.'));
tx(C, 's3.hint3', L3("Jadvalga qarang: qaysi qatorda shart false bo'ldi?", 'Пройди по таблице: в какой строке условие стало false?', 'Go through the table: on which row did the condition become false?'));
tx(C, 's3.ok', L3("Ajoyib! Endi aylanishlarni to'g'ri sanaysiz: shart har aylanishdan oldin so'raladi.", 'Здорово! Теперь ты считаешь круги правильно: условие спрашивают перед каждым кругом.', 'Great! Now you count rounds correctly: the condition is asked before every round.'));
tx(C, 's4.eyebrow', L3('Nechta aylanish?', 'Сколько кругов', 'How many rounds'));
tx(C, 's4.say', L3("Qani, navbat sizda! Mashq kerakli marta aylansin.", 'Теперь твоя очередь! Задай тренировке столько кругов, сколько нужно.', 'Your turn! Make the workout go round as many times as needed.'));
// ПРОПУЩЕНО: C.s4.msgs.cyr → CYR_JS (общий курса, кириллица только вне кавычек)
tx(C, 's4.rounds[0].ph', L3('son', 'число', 'number'));
tx(C, 's4.rounds[0].ask', L3("Qahramon yetti marta sakrasin", 'Сделай так, чтобы герой прыгнул семь раз', 'Make the hero jump seven times'));
tx(C, 's4.rounds[0].goal', L3("Kerak: yettita sakrash, «Sakrash 0» dan «Sakrash 6» gacha", 'Нужно: семь прыжков — от «Прыжок 0» до «Прыжок 6»', 'Goal: seven jumps, from “Jump 0” to “Jump 6”'));
tx(C, 's4.rounds[0].right', L3("Zo'r! Yettita sakrash bo'ldi, lekin kodda faqat bitta son yozdingiz.", 'Супер! Семь прыжков — и одна строка с числом.', 'Awesome! Seven jumps, and just one number in the code.'));
tx(C, 's4.rounds[0].hints[0]', L3("Topishmoqda noldan boshlanib, beshdan kichik bo'lsa, necha marta aylangandi?", 'С нуля и «меньше пяти» — сколько было кругов в загадке?', 'In the riddle, starting at zero with “less than five”, how many rounds were there?'));
tx(C, 's4.rounds[0].hints[1]', L3("Noldan boshlanib, biror sondan kichik bo'lsa, sikl roppa-rosa o'sha son marta aylanadi.", 'С нуля и «меньше N» — ровно N кругов.', 'Starting at zero with “less than N”, the loop goes round exactly N times.'));
tx(C, 's4.rounds[0].hints[2]', L3("Namunaga qarang: bu sikl to'rt marta aylanadi.", 'Посмотри на образец: этот цикл делает четыре круга.', 'Look at the example: this loop goes round four times.'));
// ПРОПУЩЕНО: C.s4.rounds[0].example → 'for (let i = 0; i < 4; i++)'
tx(C, 's4.rounds[0].msgs.empty', L3("Bo'sh joyga son yozing.", 'Впиши число в пропуск.', 'Type a number into the gap.'));
tx(C, 's4.rounds[0].msgs.onlyNum', L3("Bu yerga faqat son yoziladi: i qaysi songacha o'sadi.", 'Сюда — только число: до скольки растёт i.', 'Only a number goes here: how high i grows.'));
tx(C, 's4.rounds[0].msgs.syntax', L3("JavaScript bu sonni tushunmadi. Uni raqamlar bilan yozing.", 'JavaScript не понял это число. Напиши его цифрами.', 'JavaScript didn’t understand that number. Write it in digits.'));
tx(C, 's4.rounds[0].msgs.name', L3("JavaScript bunday so'zni bilmaydi. Sonni raqamlar bilan yozing.", 'Такого слова JavaScript не знает. Напиши число цифрами.', 'JavaScript doesn’t know that word. Write the number in digits.'));
tx(C, 's4.rounds[0].msgs.many', L3("Sakrash yettitadan ko'p chiqdi. i noldan boshlanadi: i shu sondan kichik bo'lsa, sikl necha marta aylanadi?", 'Прыжков больше семи. i начинается с нуля: сколько кругов будет при «i меньше» этого числа?', 'More than seven jumps. i starts at zero: with “i less than” this number, how many rounds are there?'));
tx(C, 's4.rounds[0].msgs.few', L3("Sakrash yettitadan kam chiqdi. i noldan boshlanadi: i shu sondan kichik bo'lsa, sikl necha marta aylanadi?", 'Прыжков меньше семи. i начинается с нуля: сколько кругов будет при «i меньше» этого числа?', 'Fewer than seven jumps. i starts at zero: with “i less than” this number, how many rounds are there?'));
tx(C, 's4.rounds[0].msgs.other', L3("Konsolda boshqa natija. «Kerak» kartochkasiga qarang.", 'В консоли другой результат. Посмотри на карточку «Нужно».', 'The console shows something else. Check the Goal card.'));
tx(C, 's4.rounds[1].say', L3("Yana bir o'zgarish: raundlar odamlardek, birdan boshlab sanaladi. Beshta raund kerak.", 'Теперь раунды считаются как у людей — с одного. Нужно пять раундов.', 'Now the rounds are counted the human way, from one. You need five rounds.'));
tx(C, 's4.rounds[1].ph', L3('shart', 'условие', 'condition'));
tx(C, 's4.rounds[1].ask', L3("Beshta raund uchun shart yozing", 'Напиши условие для пяти раундов', 'Write the condition for five rounds'));
tx(C, 's4.rounds[1].goal', L3("Kerak: «Raund 1» dan «Raund 5» gacha", 'Нужно: от «Раунд 1» до «Раунд 5»', 'Goal: from “Round 1” to “Round 5”'));
tx(C, 's4.rounds[1].hints[0]', L3("i birdan boshlanadi. Oxirgi chiqadigan son qaysi?", 'i начинается с одного. Какое последнее число должно выйти?', 'i starts at one. What’s the last number that should come out?'));
tx(C, 's4.rounds[1].hints[1]', L3("Oxirgi son ham kirishi kerak. Qaysi solishtirish belgisi oxirgi sonni ham o'tkazadi, qaysi biri o'tkazmaydi?", 'Последнее число тоже должно пройти. Какой знак сравнения пропускает последнее число, а какой — нет?', 'The last number has to get through too. Which comparison sign lets the last number in, and which one doesn’t?'));
tx(C, 's4.rounds[1].hints[2]', L3("Namunaga qarang: birdan boshlab uchta raund.", 'Посмотри на образец: три раунда с одного.', 'Look at the example: three rounds starting from one.'));
// ПРОПУЩЕНО: C.s4.rounds[1].example → 'i <= 3'
tx(C, 's4.rounds[1].msgs.empty', L3("Bo'sh joyga shart yozing.", 'Впиши условие в пропуск.', 'Type a condition into the gap.'));
tx(C, 's4.rounds[1].msgs.whole', L3("Bu yerga faqat shart yoziladi: boshlanish ham, qadam ham allaqachon bor.", 'Сюда — только условие: начало и шаг уже есть.', 'Only the condition goes here: the start and the step are already there.'));
tx(C, 's4.rounds[1].msgs.assign', L3("Bitta tenglik belgisi i qutisiga qiymat soladi, solishtirmaydi. Bu yerda solishtirish belgisi kerak.", 'Один знак равно кладёт значение в i, а не сравнивает. Нужен знак сравнения.', 'A single equals sign puts a value into i; it doesn’t compare. You need a comparison sign here.'));
// ПРОПУЩЕНО: C.s4.rounds[1].msgs.gtEq → = gtEq Урока 17 (urok-17/03, п. 4): L3("Solishtirish belgisining qismlari o'rin 
tx(C, 's4.rounds[1].msgs.noI', L3("Shart i haqida so'rashi kerak: u qaysi songacha o'sadi?", 'Условие должно спрашивать про i: до какого числа он растёт?', 'The condition has to ask about i: how high does it grow?'));
tx(C, 's4.rounds[1].msgs.name', L3("JavaScript bunday so'zni bilmaydi. Shartda hisoblagich i, solishtirish belgisi va son bo'ladi.", 'Такого слова JavaScript не знает. В условии — счётчик i, знак сравнения и число.', 'JavaScript doesn’t know that word. The condition has the counter i, a comparison sign and a number.'));
tx(C, 's4.rounds[1].msgs.syntax', L3("JavaScript shartni tushunmadi. Chapda i, keyin solishtirish belgisi va son.", 'JavaScript не понял условие. Слева i, потом знак сравнения и число.', 'JavaScript didn’t understand the condition. i on the left, then a comparison sign and a number.'));
tx(C, 's4.rounds[1].msgs.forever', L3("Sikl mingdan ortiq aylandi, shuning uchun darsimiz uni to'xtatdi. Shart qachon false bo'lishini tekshiring.", 'Цикл сделал больше тысячи кругов, и наш урок его остановил. Проверь, когда условие станет false.', 'The loop went round more than a thousand times, so our lesson stopped it. Check when the condition becomes false.'));
tx(C, 's4.rounds[1].msgs.never', L3("Shart boshidanoq false: birorta ham aylanish bo'lmadi.", 'Условие false с самого начала — ни одного круга.', 'The condition is false from the very start: not a single round.'));
tx(C, 's4.rounds[1].msgs.short', L3("Sikl beshinchi raunddan oldin tugadi: shart juda erta false bo'ldi.", 'Цикл кончился раньше пятого раунда: условие стало false слишком рано.', 'The loop ended before round five: the condition became false too early.'));
tx(C, 's4.rounds[1].msgs.lt', L3("Beshinchi raund yo'q: i besh bo'lganda shart allaqachon false. Besh ham mos kelishi kerak.", 'Пятого раунда нет: при i пять условие уже false. Пять тоже должно подходить.', 'There’s no round five: when i is five, the condition is already false. Five has to count too.'));
tx(C, 's4.rounds[1].msgs.over', L3("Beshinchi raunddan keyin ham sikl davom etdi: shart beshdan keyin false bo'lishi kerak.", 'После пятого раунда цикл пошёл дальше: условие должно стать false после пяти.', 'The loop kept going after round five: the condition should become false after five.'));
tx(C, 's4.rounds[1].msgs.other', L3("Konsolda boshqa natija. «Kerak» kartochkasiga qarang.", 'В консоли другой результат. Посмотри на карточку «Нужно».', 'The console shows something else. Check the Goal card.'));
tx(C, 's4.ok', L3("Barakalla! Beshta raund. Birdan boshlansa, ko'pi bilan besh. Noldan boshlansa, beshdan kichik.",
 'Ура! Пять раундов! С одного — «меньше или равно». С нуля — «меньше».',
 'Hooray! Five rounds! Starting from one: at most five. Starting from zero: less than five.'));
tx(C, 's5.eyebrow', L3('Nima takrorlanadi?', 'Что повторяется', 'What repeats'));
tx(C, 's5.ask', L3("Kuzatib turing: qaysi qator har aylanishda ishlaydi?", 'Следи: какая строка работает каждый круг?', 'Keep watching: which line runs every round?'));
tx(C, 's5.askDone', L3("Tana har aylanishda, yopuvchi qavsdan keyingisi bir marta", 'Тело — каждый круг, после } — один раз', 'The body every round, after } just once'));
tx(C, 's5.say', L3("Sikl faqat konsolga yozmaydi. Qahramon tanga yig'ishini kuzating.", 'Цикл может не только печатать. Посмотри, как герой собирает монеты.', 'A loop can do more than print. Watch the hero collect coins.'));
tx(C, 's5.steps[0]', L3("Jingalak qavslar ichidagi qator takrorlanyapti: har aylanishda o'nta tanga qo'shiladi. Men bu qatorni ko'chirmadim.",
 'Тело в фигурных скобках повторяется: каждый круг плюс десять монет. Строку я не копировал.',
 'The line inside the curly brackets repeats: each round adds ten coins. I didn’t copy that line.'));
tx(C, 's5.steps[1]', L3("console.log esa jingalak qavsdan keyin turibdi, shuning uchun bir marta, sikl tugaganda ishladi. Qavs ichidagisi takrorlanadi, qavsdan keyingisi bir marta ishlaydi.",
 'А console.log стоит после фигурной скобки, поэтому сработал один раз — когда цикл закончился. Внутри скобок — повторяется, после — один раз.',
 'But console.log comes after the curly bracket, so it ran once, when the loop was over. Inside the brackets it repeats; after them it runs once.'));
tx(C, 's5.steps[2]', L3("Teskari sanoq: boshlanish uch, shart i noldan katta, qadam i minus minus. Bunday yozilsa, i bittaga kamayadi.",
 'Обратный отсчёт: начало три, условие «i больше нуля», шаг i минус минус — i становится на один меньше.',
 'A countdown: the start is three, the condition is i greater than zero, the step is i minus minus. Written like that, i goes down by one.'));
tx(C, 's5.steps[3]', L3("Qadamni adashtirsak-chi? i o'sib boryapti: to'rt, besh, olti… i noldan katta degan shart doim true.",
 'А если перепутать шаг? i растёт: четыре, пять, шесть… Условие «больше нуля» всегда true.',
 'What if we mix up the step? i keeps growing: four, five, six… The condition i greater than zero is always true.'));
tx(C, 's5.steps[4]', L3("Bunday sikl hech qachon tugamaydi, uni cheksiz sikl deyiladi. Haqiqiy brauzerda sahifa qotib qolardi. Bizning darsimiz esa siklni ming aylanishdan keyin o'zi to'xtatdi. Qadam hisoblagichni shart false bo'ladigan tomonga olib borishi kerak.",
 'Такой цикл не кончается никогда, его называют бесконечным. В настоящем браузере страница бы зависла. А наш урок сам остановил его после тысячи кругов. Шаг должен вести счётчик туда, где условие станет false.',
 'A loop like this never ends: it’s called an infinite loop. In a real browser, the page would freeze. Our lesson stopped it by itself after a thousand rounds. The step has to move the counter toward where the condition becomes false.'));
tx(C, 's5.help[0]', L3("Har aylanishda qaysi qatorlar yonayotganiga, oxirida qaysi biri bir marta yonishiga qarang.", 'Смотри, какие строки горят каждый круг, а какая — один раз в конце.', 'Look at which lines light up every round, and which one lights up once at the end.'));
tx(C, 's5.help[1]', L3("Sikl tanasi, ya'ni jingalak qavslar ichidagi qatorlar har aylanishda bajariladi. Yopuvchi qavsdan keyingi qator bir marta ishlaydi. Qadam false tomonga olib bormasa, sikl tugamaydi.", 'Тело — то, что в фигурных скобках, — выполняется каждый круг. Строка после закрывающей скобки — один раз. Шаг должен вести к false, иначе цикл не кончится.', 'The loop body, the lines in curly brackets, runs every round. The line after the closing bracket runs once. If the step doesn’t lead to false, the loop won’t end.'));
tx(C, 's5.help[2]', L3("Hayotda ham shunday. Ertalabki badantarbiya esingizdami? O'n marta o'tirib turasiz, har birini sanaysiz. Keyin bir marta «Tayyor!». Lekin orqaga sanayotganda son o'sib borsa, badantarbiya hech tugamaydi.", 'В жизни так же: зарядка — десять приседаний, считаешь каждое. Потом один раз «Готово!». А если считать назад, но число растёт, — зарядка не кончится никогда.', 'Same in life: think of morning exercises. Ten squats, counting each one. Then “Done!” once. But if you count down and the number keeps growing, the exercises never end.'));
tx(C, 's6.eyebrow', L3('Startgacha sanoq', 'Отсчёт до старта', 'Countdown to the start'));
tx(C, 's6.ask', L3("Teskari sanoq sarlavhasini yig'ing", 'Собери заголовок обратного отсчёта', 'Build the countdown header'));
tx(C, 's6.goal', L3("Kerak: 5 · 4 · 3 · 2 · 1 · «Start!»", 'Нужно: 5 · 4 · 3 · 2 · 1 · «Старт!»', 'Goal: 5 · 4 · 3 · 2 · 1 · “Go!”'));
tx(C, 's6.say', L3("Yangi daraja, poyga! Startdan oldin orqaga sanaymiz: besh, to'rt, uch, ikki, bir, start! for so'zidan keyingi qavs ichini bo'lakchalardan yig'ing.",
 'Новый уровень — гонка! Перед стартом считаем назад: пять, четыре, три, два, один — старт! Собери, что стоит в скобках после for.',
 'New level: a race! Before the start we count down: five, four, three, two, one, go! Build what goes in the brackets after for from the pieces.'));
tx(C, 's6.msgs.start0', L3("Sanoq beshdan boshlanadi, i ham beshdan boshlansin.", 'Отсчёт начинается с пяти — пусть и i начнётся с пяти.', 'The countdown starts at five, so let i start at five too.'));
tx(C, 's6.msgs.p1', L3("Oldin boshlanish: i qaysi sondan boshlanadi?", 'Сначала начало: с какого числа начинается i?', 'First the start: which number does i start at?'));
tx(C, 's6.msgs.comma', L3("for qavsidagi qismlar vergul bilan emas, nuqtali vergul bilan ajratiladi.", 'Части в скобках for разделяют не запятой, а точкой с запятой.', 'The parts in for’s brackets are separated by semicolons, not commas.'));
tx(C, 's6.msgs.p2', L3("Qismdan keyin nuqtali vergul keladi.", 'После части — точка с запятой.', 'A semicolon comes after a part.'));
tx(C, 's6.msgs.never', L3("i besh bo'lganda, besh noldan kichikmi? Yo'q, false: birorta ham aylanish bo'lmaydi.", 'При i пять: «пять меньше нуля»? Нет, false — ни одного круга.', 'When i is five: is five less than zero? No, false: not a single round.'));
tx(C, 's6.msgs.zero', L3("Bunday bo'lsa, nol ham chiqadi, sanoq esa birda tugaydi.", 'Так выйдет и ноль, а отсчёт кончается на одном.', 'That way zero comes out too, but the countdown ends at one.'));
tx(C, 's6.msgs.p3', L3("Endi shart: sikl qachongacha aylanadi?", 'Теперь условие: до каких пор крутится цикл?', 'Now the condition: how long does the loop keep going?'));
tx(C, 's6.msgs.upInf', L3("i plyus plyus hisoblagichni oshiradi: olti, yetti… Shart doim true, sikl tugamaydi. Sanoq pastga ketadi.", 'i плюс плюс увеличивает счётчик: шесть, семь… Условие всегда true, цикл не кончится. Отсчёт идёт вниз.', 'i plus plus makes the counter grow: six, seven… The condition is always true, so the loop won’t end. A countdown goes down.'));
tx(C, 's6.msgs.p5', L3("Oxirgi qism qadam: i qanday o'zgaradi?", 'Последняя часть — шаг: как меняется i?', 'The last part is the step: how does i change?'));
tx(C, 's6.hintLit', L3("Yonib turgan bo'lakchani bosing.", 'Нажми подсвеченный кусочек.', 'Tap the highlighted piece.'));
tx(C, 's6.hints[0]', L3("Sanoq qaysi sondan boshlanadi? Oxirgi son qaysi bo'lishi kerak?", 'С какого числа начинается отсчёт? Каким должно быть последнее число?', 'Which number does the countdown start at? What should the last number be?'));
tx(C, 's6.hints[1]', L3("Boshlanish — sanoq boshlanadigan son. Shart: i noldan katta bo'lsa, sikl davom etadi. Qadam i ni pastga olib boradi. Qismlar o'rtasida nuqtali vergul.", 'Начало — число, с которого идёт отсчёт. Условие: пока i больше нуля, цикл продолжается. Шаг ведёт i вниз. Между частями — точки с запятой.', 'The start is the number the countdown begins at. The condition: while i is greater than zero, the loop keeps going. The step moves i down. Semicolons between the parts.'));
tx(C, 's6.hints[2]', L3("Namunaga qarang: bu uchdan boshlangan sanoq.", 'Посмотри на образец: это отсчёт с трёх.', 'Look at the example: it’s a countdown from three.'));
// ПРОПУЩЕНО: C.s6.example → 'for (let i = 3; i > 0; i--)'
tx(C, 's6.ok', L3("Start! Besh marta orqaga aylandi, birorta qator ko'chirilmadi.",
 'Старт! Пять кругов назад — и ни одной скопированной строки.',
 'Go! Five rounds counting down, and not a single copied line.'));
tx(C, 's7.eyebrow', L3('Mashqni tuzating', 'Почини тренировку', 'Fix the workout'));
tx(C, 's7.ask', L3("Buzuq qatorni bosing, keyin tuzatishni tanlang", 'Нажми сломанную строку, потом выбери исправление', 'Tap the broken line, then pick the fix'));
tx(C, 's7.askFix', L3("To'g'ri tuzatishni tanlang", 'Выбери верное исправление', 'Pick the right fix'));
tx(C, 's7.say', L3("Mashq kodi uch joyda ishlamay qoldi. Har bir kodda buzuq qatorni toping-da, tuzating.",
 'Тренировка сломалась в трёх местах. Найди поломку в каждом коде и почини.',
 'The workout code stopped working in three places. Find the broken line in each code and fix it.'));
tx(C, 's7.rounds[0].goal', L3("Kerak: «Sakrash 0» · «Sakrash 1» · «Sakrash 2»", 'Нужно: «Прыжок 0» · «Прыжок 1» · «Прыжок 2»', 'Goal: “Jump 0” · “Jump 1” · “Jump 2”'));
tx(C, 's7.r1say', L3("Konsol qizarib ketdi, birorta ham sakrash yo'q. Qizil xabar qaysi qatorni ko'rsatyapti?", 'Консоль покраснела, и ни одного прыжка. Какую строку называет красное сообщение?', 'The console turned red, and there isn’t a single jump. Which line does the red message point to?'));
tx(C, 's7.rounds[0].fixNo.space', L3("Bo'sh joy bilan ham JavaScript qismlarni ajrata olmadi, konsol yana qizardi. Qismlar o'rtasida nuqtali vergul turadi.", 'Через пробелы JavaScript тоже не различил части — консоль снова красная. Между частями — точка с запятой.', 'With spaces, JavaScript couldn’t tell the parts apart either, so the console is red again. A semicolon goes between the parts.'));
tx(C, 's7.rounds[0].fixNo.paren', L3("for so'zidan keyin qismlar oddiy qavslar ichida yoziladi, konsol yana qizardi.", 'После for части пишут в круглых скобках — консоль снова покраснела.', 'After for, the parts go inside round brackets: the console turned red again.'));
// ПРОПУЩЕНО: C.s7.below → дословно C.s7.below Урока 11 (строки 2 и 3 в R1)
tx(C, 's7.rounds[0].why', L3("for qavsidagi uch qism, ya'ni boshlanish, shart va qadam, nuqtali vergul bilan ajratiladi. Vergul bilan JavaScript ularni tushunmadi.", 'Три части в скобках for — начало, условие, шаг — разделяют точкой с запятой. С запятыми JavaScript их не понял.', 'The three parts in for’s brackets, the start, the condition and the step, are separated by semicolons. With commas, JavaScript didn’t understand them.'));
tx(C, 's7.rounds[0].hint1', L3("Qizil xabar qaysi qatorni ko'rsatyapti?", 'Какую строку называет красное сообщение?', 'Which line does the red message point to?'));
tx(C, 's7.rounds[0].hint2', L3("for qavsidagi uch qism nima bilan ajratilgan?", 'Чем разделены три части в скобках for?', 'What separates the three parts in for’s brackets?'));
tx(C, 's7.rounds[1].goal', L3("Kerak: beshta sakrash, «Sakrash 0» dan «Sakrash 4» gacha", 'Нужно: пять прыжков — «Прыжок 0» … «Прыжок 4»', 'Goal: five jumps, “Jump 0” to “Jump 4”'));
tx(C, 's7.r2say', L3("Beshta sakrash kerak edi, oltita chiqdi. Qizil xabar yo'q. Buzilish qayerda?", 'Нужно пять прыжков, а вышло шесть. Красной ошибки нет. Где поломка?', 'We needed five jumps, but six came out. No red error. Where’s the bug?'));
tx(C, 's7.rounds[1].fixNo.six', L3("Noldan boshlanib, oltidan kichik bo'lsa ham olti marta aylanadi.", 'С нуля и «меньше шести» — тоже шесть кругов.', 'Starting at zero with “less than six” is six rounds too.'));
tx(C, 's7.rounds[1].fixNo.step', L3("Endi sakrash uchta: nol, ikki, to'rt. Ketma-ket kerak edi.", 'Теперь прыжков три: ноль, два, четыре. А нужны подряд.', 'Now there are three jumps: zero, two, four. They were supposed to go one after another.'));
tx(C, 's7.rounds[1].bodyOk', L3("Bu qator to'g'ri: har aylanishda bitta sakrash.", 'Эта строка верна: каждый круг — один прыжок.', 'This line is right: one jump each round.'));
tx(C, 's7.rounds[1].wrong', L3("Bu qator joyida: u sikl tanasini yopadi. Sikl necha marta aylanyapti?", 'Эта строка в порядке: она закрывает тело цикла. Сколько кругов делает цикл?', 'This line is fine: it closes the loop body. How many rounds does the loop make?'));
tx(C, 's7.rounds[1].why', L3("i ko'pi bilan besh bo'lsa, besh ham mos keladi: noldan beshgacha olti marta aylanadi. Noldan beshta aylanish uchun beshdan kichik kerak.", 'Меньше или равно пяти — пятёрка тоже подходит: с нуля до пяти шесть кругов. Для пяти с нуля нужно «меньше пяти».', 'With i at most five, five counts too: zero to five is six rounds. For five rounds from zero you need less than five.'));
tx(C, 's7.rounds[1].hint1', L3("Sikl necha marta aylanyapti? Shartga qarang.", 'Сколько кругов делает цикл? Посмотри на условие.', 'How many rounds does the loop make? Look at the condition.'));
tx(C, 's7.rounds[1].hint2', L3("Noldan boshlansa: beshdan kichik bo'lsa besh marta, ko'pi bilan besh bo'lsa olti marta.", 'С нуля: «меньше пяти» — пять кругов, «меньше или равно пяти» — шесть.', 'Starting at zero: less than five is five rounds, at most five is six.'));
tx(C, 's7.rounds[2].goal', L3("Kerak: 0 · 2 · 4 · 6", 'Нужно: 0 · 2 · 4 · 6', 'Goal: 0 · 2 · 4 · 6'));
tx(C, 's7.r3say', L3("Faqat juft sonlar kerak edi, hammasi ketma-ket chiqdi. Qatorni toping.", 'Нужны только чётные числа, а вышли все подряд. Найди строку.', 'We needed only even numbers, but they all came out in a row. Find the line.'));
tx(C, 's7.rounds[2].fixNo.over', L3("Endi sakkiz ham chiqyapti: i ko'pi bilan sakkiz bo'lsa, sakkiz ham mos keladi.", 'Теперь выходит и восемь: «меньше или равно восьми» пропускает его.', 'Now eight comes out too: with i at most eight, eight counts.'));
tx(C, 's7.rounds[2].fixNo.plus', L3("i plyus ikki faqat hisoblaydi, natijani i qutisiga solmaydi. i doim nol bo'lib qoldi, sikl tugamadi. i plyus teng ikki kerak.", 'i плюс два только считает, но в i ничего не кладёт: i всё время ноль, и цикл не кончился. Нужно i плюс равно два.', 'i plus two only calculates; it doesn’t put the result into i. i stayed zero, and the loop didn’t end. You need i plus equals two.'));
tx(C, 's7.rounds[2].bodyOk', L3("Bu qator to'g'ri: har aylanishda hisoblagichni chiqaradi.", 'Эта строка верна: печатает i каждый круг.', 'This line is right: it prints the counter every round.'));
tx(C, 's7.rounds[2].wrong', L3("Bu qator joyida: u sikl tanasini yopadi. i har aylanishda qanchaga o'syapti?", 'Эта строка в порядке: она закрывает тело цикла. На сколько растёт i каждый круг?', 'This line is fine: it closes the loop body. How much does i grow each round?'));
tx(C, 's7.rounds[2].why', L3("Bitta sonni sakrab o'tish uchun qadam i plyus teng ikki bo'ladi: nol, ikki, to'rt, olti. Sakkiz chiqmaydi: sakkiz sakkizdan kichik emas, false.", 'Чтобы перепрыгивать через одно число, шаг — i плюс равно два: ноль, два, четыре, шесть. Восемь не выходит: «восемь меньше восьми» — false.', 'To skip every other number, the step is i plus equals two: zero, two, four, six. Eight doesn’t come out: eight isn’t less than eight, false.'));
tx(C, 's7.rounds[2].hint1', L3("i har aylanishda qanchaga o'syapti?", 'На сколько растёт i каждый круг?', 'How much does i grow each round?'));
tx(C, 's7.rounds[2].hint2', L3("Uch qismdan qaysi biri i qanday o'zgarishini belgilaydi?", 'Какая из трёх частей отвечает за то, как меняется i?', 'Which of the three parts decides how i changes?'));
// ПРОПУЩЕНО: C.s7.hint3Line → как в Уроке 11 («Yonib turgan qatorni bosing.» / «Yonib turgan tuzatishni tanlan
tx(C, 's7.right', [L3('Topildi!', 'Нашлась!', 'Found it!'), L3('Shu yerda!', 'Вот здесь!', 'Right here!'), L3('Ha, shunisi!', 'Да, эта!', 'Yes, that one!')]);
tx(C, 's7.ok', L3("Mashq yana ishlayapti: kerakli marta aylanadi va o'z vaqtida tugaydi!",
 'Тренировка снова работает: столько кругов, сколько нужно, и вовремя заканчивается!',
 'The workout works again: as many rounds as needed, and it ends on time!'));
tx(C, 's8.eyebrow', L3("O'z siklingiz", 'Свой цикл', 'Your own loop'));
tx(C, 's8.ask', L3("Tanlangan mashqni chiqaradigan sikl yozing", 'Напиши цикл, который выведет выбранную тренировку', 'Write a loop that prints the workout you picked'));
tx(C, 's8.cards', [L3('Raketa', 'Ракета', 'Rocket'), L3('Juft sonlar', 'Чётные числа', 'Even numbers'), L3('Mashq', 'Тренировка', 'Workout')]);
tx(C, 's8.goals', [L3('Kerak: 5 · 4 · 3 · 2 · 1', 'Нужно: 5 · 4 · 3 · 2 · 1', 'Goal: 5 · 4 · 3 · 2 · 1'), L3('Kerak: 2 · 4 · 6 · 8 · 10', 'Нужно: 2 · 4 · 6 · 8 · 10', 'Goal: 2 · 4 · 6 · 8 · 10'), L3("Kerak: «Sakrash 1» · «Sakrash 2» · «Sakrash 3» · «Sakrash 4»", 'Нужно: «Прыжок 1» · «Прыжок 2» · «Прыжок 3» · «Прыжок 4»', 'Goal: “Jump 1” · “Jump 2” · “Jump 3” · “Jump 4”')]);
tx(C, 's8.ph1', L3('boshlanish', 'начало', 'start'));
tx(C, 's8.ph2', L3('shart', 'условие', 'condition'));
tx(C, 's8.ph3', L3('qadam', 'шаг', 'step'));
tx(C, 's8.ph4', L3('nima chiqsin', 'что вывести', 'what to print'));
tx(C, 's8.say', L3("Endi sikl sizniki! Mashqni tanlang va uni chiqaradigan sikl yozing. Oldin o'zingiz urinib ko'ring.",
 'Теперь цикл твой! Выбери тренировку и напиши цикл, который её выведет. Сначала попробуй сам.',
 'Now the loop is yours! Pick a workout and write a loop that prints it. Try it yourself first.'));
tx(C, 's8.checklist[0]', L3("Qizil xabar yo'q", 'Нет красной ошибки', 'No red error'));
tx(C, 's8.checklist[1]', L3("Sikl o'zi tugadi", 'Цикл закончился сам', 'The loop ended by itself'));
tx(C, 's8.checklist[2]', L3("Aylanishlar maqsaddagi qatorlar soniga teng", 'Кругов столько, сколько строк в цели', 'As many rounds as lines in the goal'));
tx(C, 's8.checklist[3]', L3("Konsoldagi natija maqsad bilan bir xil", 'Вывод совпадает с целью', 'The output matches the goal'));
tx(C, 's8.msgs.empty1', L3("Birinchi qismga boshlanishni yozing.", 'Впиши начало в первую часть.', 'Type the start into the first part.'));
tx(C, 's8.msgs.empty2', L3("Ikkinchi qismga shartni yozing.", 'Впиши условие во вторую часть.', 'Type the condition into the second part.'));
tx(C, 's8.msgs.empty3', L3("Uchinchi qismga qadamni yozing.", 'Впиши шаг в третью часть.', 'Type the step into the third part.'));
tx(C, 's8.msgs.empty4', L3("console.log qavsiga nima chiqishini yozing.", 'Впиши в скобки console.log, что выводить.', 'Type what to print into console.log’s brackets.'));
// ПРОПУЩЕНО: C.s8.msgs.cyr → CYR_JS (вне кавычек)
tx(C, 's8.msgs.oneEach', L3("Har bir qismga bittadan narsa yoziladi. Qismlar o'rtasidagi nuqtali vergullar allaqachon bor.", 'В каждое поле — одна часть. Точки с запятой между частями уже стоят.', 'Each box takes one part. The semicolons between the parts are already there.'));
tx(C, 's8.msgs.swap', L3("Shart bilan qadam o'rin almashib qolgan: o'rtada shart, oxirida qadam turadi.", 'Условие и шаг поменялись местами: в середине — условие, в конце — шаг.', 'The condition and the step have swapped places: the condition goes in the middle, the step at the end.'));
// ПРОПУЩЕНО: C.s8.msgs.assign → = C.s4.rounds[1].msgs.assign
// ПРОПУЩЕНО: C.s8.msgs.gtEq → = C.s4.rounds[1].msgs.gtEq
tx(C, 's8.msgs.noStart', L3("Boshlanishda hisoblagich songa teng bo'ladi: let, nom, teng belgisi va son.", 'В начале i получает число: let i равно…', 'At the start, i gets a number: let i equals, then a number.'));
tx(C, 's8.msgs.syntax', L3("JavaScript siklni tushunmadi. Har bir qismni tekshiring: boshlanish, shart, qadam.", 'JavaScript не понял цикл. Проверь каждую часть: начало, условие, шаг.', 'JavaScript didn’t understand the loop. Check each part: the start, the condition, the step.'));
tx(C, 's8.msgs.name', L3("Hisoblagichning nomi boshlanishdagidek bo'ladi: shartda ham, qadamda ham o'sha nom.", 'Имя коробки цикла — как в начале: в условии и в шаге то же имя.', 'The counter’s name is the same as at the start: the same name in the condition and in the step.'));
tx(C, 's8.msgs.name4', L3("console.log ichida notanish nom bor. Hisoblagich boshlanishdagidek ataladi, matn esa qo'shtirnoqda yoziladi.", 'В console.log незнакомое имя. Коробка цикла называется как в начале, а текст пишут в кавычках.', 'There’s an unknown name inside console.log. The counter is called what it was at the start, and text goes in quotes.'));
// ПРОПУЩЕНО: C.s8.msgs.forever → = C.s4.rounds[1].msgs.forever
// ПРОПУЩЕНО: C.s8.msgs.never → = C.s4.rounds[1].msgs.never
tx(C, 's8.msgs.values', L3("Aylanishlar soni to'g'ri, sonlar esa boshqa. Boshlanishni, qadamni va console.log nimani chiqarishini tekshiring.", 'Кругов сколько надо, а числа не те. Проверь начало, шаг и то, что печатает console.log.', 'The number of rounds is right, but the numbers are wrong. Check the start, the step and what console.log prints.'));
tx(C, 's8.msgs.many', L3("Aylanishlar kerakligidan ko'p. Boshlanishni va shartni tekshiring: sikl qachon to'xtaydi?", 'Кругов больше, чем нужно. Проверь начало и условие: когда цикл остановится?', 'More rounds than needed. Check the start and the condition: when does the loop stop?'));
tx(C, 's8.msgs.few', L3("Aylanishlar kerakligidan kam. Boshlanishni va shartni tekshiring: sikl qachon to'xtaydi?", 'Кругов меньше, чем нужно. Проверь начало и условие: когда цикл остановится?', 'Fewer rounds than needed. Check the start and the condition: when does the loop stop?'));
tx(C, 's8.msgs.other', L3("Konsolda boshqa natija. «Kerak» kartochkasiga qarang.", 'В консоли другой результат. Посмотри на карточку «Нужно».', 'The console shows something else. Check the Goal card.'));
tx(C, 's8.hints[0]', L3("Qaysi sondan boshlaysiz? Qachon to'xtaysiz? i qanchaga o'zgaradi?", 'С какого числа начать? Когда остановиться? На сколько меняется i?', 'Which number do you start at? When do you stop? How much does i change?'));
tx(C, 's8.hints[1]', L3("Boshlanish: let i teng birinchi son. Shart: oxirgi son kirsin, undan keyingisi kirmasin. Qadam: plyus plyus, minus minus yoki plyus teng ikki. console.log ichida i yoki i bilan matn.", 'Начало: let i равно первое число. Условие: последнее число должно пройти, а следующее за ним — нет. Шаг: плюс плюс, минус минус или плюс равно два. В console.log — i или текст с i.', 'The start: let i equal the first number. The condition: the last number gets in and the one after it doesn’t. The step: plus plus, minus minus or plus equals two. Inside console.log: i, or text with i.'));
tx(C, 's8.hints[2]', L3("Namunaga qarang: o'ndan sakkizgacha orqaga sanaydi. Uni tanlagan mashqingizga moslang.", 'Посмотри на образец: он считает назад от десяти до восьми. Подгони его под свою тренировку.', 'Look at the example: it counts down from ten to eight. Adapt it to the workout you picked.'));
// ПРОПУЩЕНО: C.s8.example → 'for (let i = 10; i > 7; i--)   ·   console.log(i);'
tx(C, 's8.ok', L3("Qoyil! Siklingiz ishlayapti, console.log qatori esa bir marta yozilgan!",
 'Твой цикл работает — и строка с console.log написана один раз!',
 'Nice! Your loop works, and the console.log line is written just once!'));
tx(C, 'e1.eyebrow', L3('Xulosa', 'Итог', 'Summary'));
tx(C, 'e1.ask', L3('for sikli', 'Цикл for', 'The for loop'));
tx(C, 'e1.roles.start', L3("let i = 0: boshlanish, bir marta", 'let i = 0 — начало: один раз', 'let i = 0: the start, once'));
tx(C, 'e1.roles.cond', L3("i < 5: shart, har aylanishdan oldin; false bo'lsa tugaydi", 'i < 5 — условие: перед каждым кругом; false — конец', 'i < 5: the condition, before every round; false ends it'));
tx(C, 'e1.roles.step', L3("i++, i += 2, i--: qadam, aylanish oxirida", 'i++, i += 2, i-- — шаг: в конце круга', 'i++, i += 2, i--: the step, at the end of a round'));
tx(C, 'e1.roles.count', L3("Noldan va i < 5: besh aylanish, 0 dan 4 gacha", 'с нуля и i < 5 — пять кругов: 0, 1, 2, 3, 4', 'From zero with i < 5: five rounds, 0 to 4'));
txk(C, 'e1.say', 'riddle', L3("Dars boshida oltita aylanish sanagandim. Shart aylanishdan oldin so'ralishini unutib qo'yibman! i besh bo'lganda shart allaqachon false edi.",
 'В начале урока я насчитал шесть кругов. Забыл, что условие спрашивают перед кругом! При i пять оно уже было false.',
 'At the start of the lesson I counted six rounds. I forgot the condition is asked before the round! When i was five, it was already false.'));
txk(C, 'e1.say', 'start', L3("Boshlanish faqat bir marta, eng boshida ishlaydi: hisoblagich o'z sonini oladi.", 'Начало работает один раз, в самом начале: счётчик получает своё число.', 'The start runs only once, at the very beginning: the counter gets its number.'));
txk(C, 'e1.say', 'cond', L3("Shart har bir aylanishdan oldin so'raladi. true bo'lsa, yana aylanadi, false bo'lsa, sikl tugaydi.", 'Условие спрашивают перед каждым кругом. true — ещё круг, false — цикл кончается.', 'The condition is asked before every round. true means another round; false ends the loop.'));
txk(C, 'e1.say', 'step', L3("Qadam aylanish oxirida ishlaydi: i bittaga oshadi, bittaga kamayadi yoki ikkitaga oshadi. U hisoblagichni shart false bo'ladigan tomonga olib borishi kerak.", 'Шаг работает в конце круга: i растёт на один, уменьшается на один или растёт на два. Он должен вести счётчик туда, где условие станет false.', 'The step runs at the end of a round: i goes up by one, down by one or up by two. It has to move the counter toward where the condition becomes false.'));
txk(C, 'e1.say', 'count', L3("Noldan boshlanib, beshdan kichik bo'lsa, sikl roppa-rosa besh marta aylanadi: noldan to'rtgacha.", 'С нуля и «меньше пяти» цикл делает ровно пять кругов: от нуля до четырёх.', 'Starting at zero with less than five, the loop goes round exactly five times: zero to four.'));
txk(C, 'e1.say', 'own', L3("Mana, sizning siklingiz: console.log bir marta yozilgan, natija esa butun mashq bo'ldi.",
 'А вот твой цикл: console.log написан один раз, а вышла вся тренировка.',
 'And here’s your loop: console.log is written once, and out comes the whole workout.'));
txk(C, 'e1.say', 'ownKodi', L3("Mana, mening siklim: console.log bir marta yozilgan, natija esa butun sanoq bo'ldi.",
 'А вот мой цикл: console.log написан один раз, а вышел весь отсчёт.',
 'And here’s my loop: console.log is written once, and out comes the whole countdown.'));
txk(C, 'e1.say', null, L3("Voy, qarang: i nol, bir, ikki, uch bo'lib boryapti. Bular xuddi indekslar-ku! Agar i sumkaning hamma kataklarini birma-bir aylanib chiqsa-chi? Buni keyingi darsda sinab ko'ramiz!",
 'Смотри-ка: i — ноль, один, два, три… Это же индексы! А что если i пройдёт по всем ячейкам сумки одну за другой? Это попробуем на следующем уроке!',
 'Look at that: i goes zero, one, two, three… Those are just like indexes! What if i went through every cell of the bag, one by one? We’ll try that next lesson!'));
