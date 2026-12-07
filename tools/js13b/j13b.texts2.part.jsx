// Замены поверх авто-текстов (j13b.texts.part.jsx): 02 раздел 5 (caseA), правка H (RU S6 say), uz C.s7.hints[1] без «ya'ni» (пометка под S7),
// 03 п. 4 (nameI, S4 R2 other, S7 lte, S6 R1 msgOk); ссылки «= Урок 23 / 19 / 17 / 11» раздела 3 — дословно из исходников этих уроков; печатные тексты страниц.
// 02 п. 5.1 — caseA
tx(C, "s4.rounds[0].msgs.caseA", L3("Ro'yxat bo'sh. Harflar HTML kodidagidek bo'lishi kerak: katta-kichigi ham.", 'Список пустой. Буквы должны совпадать с HTML — большие и маленькие тоже.', 'The list is empty. The letters must match the HTML, capitals and small letters too.'));
tx(C, "s7.msgs.caseA", C.s4.rounds[0].msgs.caseA);
// 03 п. 4.1
tx(C, "s7.msgs.nameI", L3("i nomi sikl hisoblagichiniki. Qutiga boshqa nom bering.", 'Имя i занято счётчиком цикла. Дай коробке другое имя.', 'The name i is taken by the loop’s counter. Give the box another name.'));
tx(C, "s4.rounds[1].msgs.other", L3("Konsolda kutilgan natija chiqmadi. Bo'sh joyga buyruq nomini bitta so'z qilib, harfma-harf yozing.", 'В консоли не то, что нужно. Впиши в пропуск имя команды одним словом, буква в букву.', 'The console doesn’t show what’s needed. Type the command’s name into the gap as one word, letter for letter.'));
// 03 п. 4.2
// правка H: RU S6 say — «Найди поломку!» без «сам»
// = Урок 23 (tools/js13/j13.texts.part.jsx, тексты 23/02 с правками 23/03)
tx(C, "s4.rounds[0].msgs.cyrSel", L3("Selektorda kirill harflari bor. HTML kodidagi nomlar lotin harflarida yozilgan: selektorni ham lotin harflarida yozing.", 'В селекторе русские буквы. Имена в HTML записаны латиницей — напиши селектор латинскими буквами.', 'The selector has Cyrillic letters. The names in the HTML are in English letters, so write the selector in English letters too.'));
tx(C, "s4.rounds[0].msgs.whole", L3("Qo'shtirnoq ichiga faqat selektorni yozing: qolgani kodda allaqachon bor.", 'В кавычки впиши только селектор — остальное в коде уже есть.', 'Type only the selector inside the quotes: the rest is already in the code.'));
tx(C, "s4.rounds[0].msgs.badSel", L3("Konsolda qizil xabar: brauzer bunday selektorni tushunmadi. Panjara belgisidan keyin darhol id nomi, nuqtadan keyin esa darhol class nomi yoziladi.", 'В консоли красное сообщение: браузер не понял такой селектор. После решётки сразу пишут имя id, после точки — сразу имя класса.', 'A red message in the console: the browser didn’t understand that selector. Right after a hash sign comes the id name, and right after a dot comes the class name.'));
tx(C, "s4.rounds[0].msgs.noDot", L3("Nuqtasiz bu teg selektori bo'lib qoladi, bunday teg esa yo'q. HTML kodida bu nom class sifatida yozilgan: oldiga nuqta qo'yiladi.", 'Без точки это селектор тега, а такого тега нет. В HTML это имя записано как class — перед ним ставят точку.', 'Without a dot this is a tag selector, and there’s no such tag. In the HTML this name is written as a class, so a dot goes before it.'));
tx(C, "s4.rounds[0].msgs.hashCls", L3("Panjara belgisi id uchun bo'ladi, bu nom esa HTML kodida class sifatida yozilgan. class oldiga nuqta qo'yiladi.", 'Решётка — для id, а это имя в HTML записано как class. Перед классом ставят точку.', 'A hash sign is for an id, but this name is written in the HTML as a class. A dot goes before a class.'));
tx(C, "s7.msgs.cyrSel", C.s4.rounds[0].msgs.cyrSel);
tx(C, "s7.msgs.nameBusy", L3("Bu nom JavaScript ichida band. Qutiga boshqa nom bering.", 'Это имя в JavaScript занято. Дай коробке другое имя.', 'That name is already taken in JavaScript. Give the box another name.'));
tx(C, "s7.msgs.nameBad", L3("Quti nomi lotin harflaridan iborat bo'ladi: bo'sh joysiz, belgilarsiz va raqam bilan boshlanmaydi.", 'Имя коробки — латинские буквы, без пробелов и знаков, не с цифры.', 'A box name is made of English letters: no spaces, no signs, and it doesn’t start with a digit.'));
tx(C, "s7.msgs.whole2", L3("Ikkinchi joyga faqat qidiruv yoziladi: let va quti nomi allaqachon bor.", 'Во второе место — только поиск: let и имя уже есть.', 'Only the search goes in the second spot: let and the name are already there.'));
tx(C, "s7.msgs.noQuotesSel", L3("Selektor qo'shtirnoqsiz yozilgan, JavaScript uni tushunmadi. Selektor qo'shtirnoq ichida yoziladi.", 'Селектор без кавычек — JavaScript его не понял. Селектор пишут в кавычках.', 'The selector has no quotes, so JavaScript didn’t understand it. A selector is written in quotes.'));
tx(C, "s7.msgs.noQuotes2", L3("Qavs ichida qo'shtirnoqsiz so'z turibdi: JavaScript uni quti nomi deb o'yladi. Selektor qo'shtirnoq ichida yoziladi.", 'В скобках слово без кавычек — JavaScript принял его за имя коробки. Селектор пишут в кавычках.', 'There’s a word in the brackets without quotes, so JavaScript took it for a box name. A selector is written in quotes.'));
tx(C, "s7.msgs.noMark", L3("Bunday teg yo'q: bu nom HTML kodida id yoki class sifatida yozilgan. Oldiga panjara belgisi yoki nuqta qo'ying.", 'Такого тега нет: это имя записано в HTML как id или class. Поставь перед ним решётку или точку.', 'There’s no such tag: this name is written in the HTML as an id or a class. Put a hash sign or a dot before it.'));
tx(C, "s7.msgs.dotId2", L3("Bu nom HTML kodida id sifatida yozilgan. Uning oldiga nuqta emas, panjara belgisi qo'yiladi.", 'Это имя в HTML — id. Перед ним не точка, а решётка.', 'This name is an id in the HTML. A hash sign goes before it, not a dot.'));
tx(C, "s7.msgs.hashCls2", L3("Bu nom HTML kodida class sifatida yozilgan. Uning oldiga panjara belgisi emas, nuqta qo'yiladi.", 'Это имя в HTML — class. Перед ним не решётка, а точка.', 'This name is a class in the HTML. A dot goes before it, not a hash sign.'));
tx(C, "s7.msgs.docCase", L3("JavaScript katta va kichik harflarni farqlaydi: sahifa — kichik harf bilan yozilgan document.", 'JavaScript различает большие и маленькие буквы: страница — document с маленькой буквы.', 'JavaScript tells capital and small letters apart: the page is document, with a small letter.'));
tx(C, "s7.msgs.badSel", C.s4.rounds[0].msgs.badSel);
// CYR_JS (tools/js1/j1-screens.jsx, дословно)
tx(C, "s4.rounds[1].msgs.cyr", L3("Harflar kirillchada yozilganga o'xshaydi. JavaScript buyruqlari lotin harflarida yoziladi: klaviaturani EN ga almashtiring.", 'Похоже, буквы набраны по-русски. Команды JavaScript пишут английскими буквами: переключи клавиатуру на EN.', 'Looks like some letters are Cyrillic. JavaScript commands use English letters: switch your keyboard to EN.'));
tx(C, "s7.msgs.cyr", C.s4.rounds[1].msgs.cyr);
tx(C, "s7.msgs.otherMethod", C.s4.rounds[1].msgs.otherMethod);
// = Урок 19 (tools/js11/j11.texts.part.jsx, C.s4.rounds[1].msgs.*), Урок 17 gtEq (tools/js9b/j9b.texts2.part.jsx)
tx(C, "s7.msgs.whole", L3("Bu yerga faqat shart yoziladi: boshlanish ham, qadam ham allaqachon bor.", 'Сюда — только условие: начало и шаг уже есть.', 'Only the condition goes here: the start and the step are already there.'));
tx(C, "s7.msgs.assign", L3("Bitta tenglik belgisi i qutisiga qiymat soladi, solishtirmaydi. Bu yerda solishtirish belgisi kerak.", 'Один знак равно кладёт значение в i, а не сравнивает. Нужен знак сравнения.', 'A single equals sign puts a value into i; it doesn’t compare. You need a comparison sign here.'));
tx(C, "s7.msgs.noI", L3("Shart i haqida so'rashi kerak: u qaysi songacha o'sadi?", 'Условие должно спрашивать про i: до какого числа он растёт?', 'The condition has to ask about i: how high does it grow?'));
tx(C, "s7.msgs.forever", L3("Sikl mingdan ortiq aylandi, shuning uchun darsimiz uni to'xtatdi. Shart qachon false bo'lishini tekshiring.", 'Цикл сделал больше тысячи кругов, и наш урок его остановил. Проверь, когда условие станет false.', 'The loop went round more than a thousand times, so our lesson stopped it. Check when the condition becomes false.'));
tx(C, "s7.msgs.never", L3("Shart boshidanoq false: birorta ham aylanish bo'lmadi.", 'Условие false с самого начала — ни одного круга.', 'The condition is false from the very start: not a single round.'));
tx(C, "s7.msgs.signGap", L3("Solishtirish belgisi yaxlit yoziladi: ichida bo'sh joy bo'lmaydi.", 'Знак сравнения пишется слитно, без пробела внутри.', 'A comparison sign is written as one piece, with no space inside.'));
tx(C, "s7.msgs.call", L3("length so'zidan keyin oddiy qavslar kerak emas: u buyruq emas, ro'yxat o'zi haqida biladigan son.", 'После length круглые скобки не нужны: это не команда, а число, которое список знает о себе.', 'You don’t need round brackets after length: it isn’t a command, it’s a number the list knows about itself.'));
tx(C, "s7.msgs.typo2", L3("Ro'yxatda bunday so'z yo'q, shuning uchun sikl bir marta ham aylanmadi. length so'zini harfma-harf tekshiring: faqat kichik lotin harflari.", 'У списка нет такого слова, поэтому цикл не сделал ни круга. Проверь length буква в букву — только маленькие латинские буквы.', 'The list has no such word, so the loop didn’t make a single round. Check length letter for letter: small English letters only.'));
tx(C, "s7.msgs.noProp2", L3("Ro'yxatda bunday so'z yo'q, shuning uchun sikl bir marta ham aylanmadi. Elementlar sonini length so'zi biladi.", 'У списка нет такого слова, поэтому цикл не сделал ни круга. Число элементов знает length.', 'The list has no such word, so the loop didn’t make a single round. length knows the number of elements.'));
tx(C, "s7.msgs.gtEq",L3("Solishtirish belgisining qismlari o'rin almashgan: tenglik belgisi doim oxirida yoziladi.", 'В знаке сравнения части поменялись местами: знак равно всегда пишут последним.', 'The parts of the comparison sign have swapped places: the equals sign always goes last.'));
tx(C, "s6.rounds[2].bodyOk", C.s6.rounds[1].bodyOk);
tx(C, "s6.rounds[2].wrong", C.s6.rounds[1].wrong);
// S6: «не та строка» и третья ступень — дословно Урок 11 (как в Уроке 23, tools/js13/j13.texts2.part.jsx)
tx(C, "s6.below", L3("Bu qator umuman ishga tushmadi: kodda shunday xato bo'lsa, JavaScript birorta qatorni ham bajarmaydi. Qizil xabar yonidagi raqamga qarang.", 'Эта строка даже не запустилась: при такой ошибке JavaScript не выполняет ни одной строки. Посмотри на номер у красного сообщения.', 'This line didn’t even run: with an error like this, JavaScript runs no lines at all. Look at the number next to the red message.'));
tx(C, "s6.hint3", L3("Yonib turgan tuzatishni tanlang.", 'Выбери подсвеченное исправление.', 'Pick the highlighted fix.'));
tx(C, "s6.hint3Line", L3("Yonib turgan qatorni bosing.", 'Нажми подсвеченную строку.', 'Tap the highlighted line.'));
const S7_EX = 'let cards = document.querySelectorAll(".card");\nfor (let k = 0; k < cards.length; k++) …';
tx(C, "s7.example", L3(S7_EX, S7_EX, S7_EX));
// Печатные тексты страниц: меню — OUT Урока 23 без изменений; лавка и скрытые прогоны — 02 раздел 3; строка «Darajalar: » — правка G
tx(OUT, "title", L3('Kodi Run', 'Kodi Run', 'Kodi Run'));
tx(OUT, "score", L3('Ochko: 0', 'Очки: 0', 'Score: 0'));
tx(OUT, "hint", L3('Darajani tanlang', 'Выбери уровень', 'Choose a level'));
tx(OUT, "level1", L3('1-daraja', 'Уровень 1', 'Level 1'));
tx(OUT, "level2", L3('2-daraja', 'Уровень 2', 'Level 2'));
tx(OUT, "level3", L3('3-daraja', 'Уровень 3', 'Level 3'));
tx(OUT, "start", L3('Boshlash', 'Старт', 'Start'));
tx(OUT, "level4", L3('4-daraja', 'Уровень 4', 'Level 4'));
tx(OUT, "level5", L3('5-daraja', 'Уровень 5', 'Level 5'));
tx(OUT, "sword", L3('Qilich', 'Меч', 'Sword'));
tx(OUT, "shield", L3('Qalqon', 'Щит', 'Shield'));
tx(OUT, "potion", L3('Eliksir', 'Зелье', 'Potion'));
tx(OUT, "buyBtn", L3('Sotib olish', 'Купить', 'Buy'));
tx(OUT, "sellBtn", L3('Sotish', 'Продать', 'Sell'));
tx(OUT, "levelsLabel", L3('Darajalar: ', 'Уровней: ', 'Levels: '));
// 03 п. 6 (RU без рода ученика): «попробуй сам» → «попробуй»
// Подписи вида цикла и таблицы кругов — как в Уроках 19–20 (j11.texts.part.jsx); length в «Памяти» — как в Уроке 17
tx(UI, 'colI', L3('i', 'i', 'i'));
tx(UI, 'colCond', L3('shart', 'условие', 'condition'));
tx(UI, 'lenLabel', L3('length', 'length', 'length'));
tx(JEX, 'iter', L3('{n}-aylanish', 'круг {n}', 'round {n}'));
tx(JEX, 'loopStop', L3("Sikl to'xtatildi: mingdan ortiq aylanish", 'Цикл остановлен: больше тысячи кругов', 'Loop stopped: more than a thousand rounds'));
tx(JEX, 'more', L3('… yana {n} qator', '… ещё строк: {n}', '… {n} more lines'));
