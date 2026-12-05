// Решение методиста 03 и общие куски поверх авто-текстов из 02-redaktor.md (раздел 3). Тексты — дословно.
// Образцы третьей ступени (02, раздел 3): ни один не совпадает с ответом урока.
tx(C, 's4.rounds[0].example', L3('for (let i = 0; i < 4; i++)', 'for (let i = 0; i < 4; i++)', 'for (let i = 0; i < 4; i++)'));
tx(C, 's4.rounds[1].example', L3('i <= 3', 'i <= 3', 'i <= 3'));
tx(C, 's6.example', L3('for (let i = 3; i > 0; i--)', 'for (let i = 3; i > 0; i--)', 'for (let i = 3; i > 0; i--)'));
tx(C, 's8.example', L3('for (let i = 10; i > 7; i--)   ·   console.log(i);', 'for (let i = 10; i > 7; i--)   ·   console.log(i);', 'for (let i = 10; i > 7; i--)   ·   console.log(i);'));
// gtEq — текст Урока 17 (urok-17/03, п. 4)
tx(C, 's4.rounds[1].msgs.gtEq', L3("Solishtirish belgisining qismlari o'rin almashgan: tenglik belgisi doim oxirida yoziladi.", 'В знаке сравнения части поменялись местами: знак равно всегда пишут последним.', 'The parts of the comparison sign have swapped places: the equals sign always goes last.'));
// S4 R1 forever — тот же текст, что в S4 R2 (03, п. 4)
tx(C, 's4.rounds[0].msgs.forever', C.s4.rounds[1].msgs.forever);
// S7: «не та строка» в R1 и «Найди» — дословно Урок 11 (tools/js6/j6.src.jsx)
tx(C, 's7.below', L3("Bu qator umuman ishga tushmadi: kodda shunday xato bo'lsa, JavaScript birorta qatorni ham bajarmaydi. Qizil xabar yonidagi raqamga qarang.",
 'Эта строка даже не запустилась: при такой ошибке JavaScript не выполняет ни одной строки. Посмотри на номер у красного сообщения.',
 'This line didn’t even run: with an error like this, JavaScript runs no lines at all. Look at the number next to the red message.'));
tx(C, 's7.hint3', L3("Yonib turgan tuzatishni tanlang.", 'Выбери подсвеченное исправление.', 'Pick the highlighted fix.'));
tx(C, 's7.hint3Line', L3("Yonib turgan qatorni bosing.", 'Нажми подсвеченную строку.', 'Tap the highlighted line.'));
// 03, п. 4: RU без рода ученика (uz и en — как в 02)
tx(C, 's8.say', L3("Endi sikl sizniki! Mashqni tanlang va uni chiqaradigan sikl yozing. Oldin o'zingiz urinib ko'ring.",
 'Теперь цикл твой! Выбери тренировку и напиши цикл, который её выведет. Сначала попробуй сам.',
 'Now the loop is yours! Pick a workout and write a loop that prints it. Try it yourself first.'));
// S8: общие причины — те же тексты, что в S4 R2; своё assign и новый text — решение 03, п. 4
tx(C, 's8.msgs.assign', L3("Bitta tenglik belgisi qutiga qiymat soladi, solishtirmaydi. Bu yerda solishtirish belgisi kerak.", 'Один знак равно кладёт значение в коробку, а не сравнивает. Нужен знак сравнения.', 'A single equals sign puts a value into the box; it doesn’t compare. You need a comparison sign here.'));
tx(C, 's8.msgs.gtEq', C.s4.rounds[1].msgs.gtEq);
tx(C, 's8.msgs.forever', L3("Sikl mingdan ortiq aylandi, shuning uchun darsimiz uni to'xtatdi. Shartni va qadamni tekshiring: qadam i ni shart false bo'ladigan tomonga olib borishi kerak.", 'Цикл сделал больше тысячи кругов, и наш урок его остановил. Проверь условие и шаг: шаг должен вести i туда, где условие станет false.', 'The loop went round more than a thousand times, so our lesson stopped it. Check the condition and the step: the step must move i toward where the condition becomes false.'));
tx(C, 's8.msgs.never', C.s4.rounds[1].msgs.never);
tx(C, 's8.msgs.text', L3("Aylanishlar soni to'g'ri, lekin qatordagi matn boshqa. «Kerak» kartochkasi bilan harfma-harf solishtiring.", 'Кругов сколько надо, но текст в строке не тот. Сравни с «Нужно» буква за буквой.', 'The number of rounds is right, but the text in the line is different. Compare it with the Goal card letter by letter.'));
// НОВОЕ (нет в 02; для редактора): причина S8 «в console.log меняют счётчик» — закрывает обход, когда шаг делает тело цикла
tx(C, 's8.msgs.bodyChange', L3("console.log qavsiga faqat nima chiqishi yoziladi. Hisoblagichni o'zgartirish qadamning ishi.", 'В скобках console.log пишут только то, что нужно вывести. Менять счётчик — дело шага.', 'Inside console.log you write only what to print. Changing the counter is the step’s job.'));

// Правки по оценке 05.12.2026: новые причины (для редактора — новые строки)
tx(C, 's4.rounds[1].msgs.signGap', L3("Solishtirish belgisi bitta yoziladi, ichida bo'sh joy bo'lmaydi.", 'Знак сравнения пишется слитно, без пробела внутри.', 'A comparison sign is written as one piece, with no space inside.'));
tx(C, 's8.msgs.signGap', C.s4.rounds[1].msgs.signGap);
tx(C, 's8.msgs.stepNoChange', L3("Qadamda i faqat hisoblanadi, lekin o'zgarmaydi. Qutiga yangi qiymat solinishi kerak: plyus plyus, minus minus yoki plyus teng ikki.", 'В шаге i только считается, но не меняется. В коробку должно лечь новое значение: плюс плюс, минус минус или плюс равно два.', 'In the step, i is only calculated, not changed. The new value has to go into the box: plus plus, minus minus or plus equals two.'));
tx(C, 's8.msgs.dir', L3("Sonlar to'g'ri, lekin tartibi teskari: qadam hisoblagichni boshqa tomonga olib boryapti. Boshlanishni va qadamni tekshiring.", 'Числа те же, но порядок обратный: шаг ведёт счётчик в другую сторону. Проверь начало и шаг.', 'The numbers are right, but in the opposite order: the step moves the counter the other way. Check the start and the step.'));
tx(C, 's8.msgs.stepOff', L3("Sonlar kerakli qadam bilan emas, boshqa qadam bilan ketyapti. Qadamni tekshiring.", 'Числа идут не с тем шагом, который нужен. Проверь шаг.', 'The numbers go with a different step than you need. Check the step.'));
tx(C, 's8.msgs.constChange', L3("const qiymatini keyin o'zgartirib bo'lmaydi, i esa qadamda o'zgaradi. Bu yerda let yozing.", 'Значение const потом менять нельзя, а i меняется шагом. Здесь нужен let.', 'A const value can’t be changed later, but the step changes i. Use let here.'));
