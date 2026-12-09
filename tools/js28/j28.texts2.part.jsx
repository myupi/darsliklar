// Тексты Урока 43 «Финальный проект»: экраны S1 (H1), станции S2–S8, S9, S10, S11, S12 (docs/resheniya-js/urok-43/02 раздел 3 с правками 03).
// Ключи, которых в 02 нет (ask, hints[0], example, ph, empty, подписи станций, причины вне списка, S10 ask и fixNo), написал исполнитель — без вычитки редактором.
const A3 = (u, r, e) => L3(u, r, e);
const sIn = (x) => L3(x, x, x);
tx(C, 'stEmpty', L3("Avval javobni yozing.", 'Сначала впиши ответ.', 'Type an answer first.'));
tx(C, 'cyrJs', L3("Kodda kirill harflari bor. Kod lotin harflarida yoziladi.", 'В коде русские буквы. Код пишут латиницей.', 'There are Russian letters in the code. Code is written in Latin letters.'));
tx(C, 'syntaxC', L3("JavaScript kodni tushunmadi. Qavslarni, oddiy, kvadrat va figuralisini, hamda qo'shtirnoqlarni tekshiring: ular juft-juft turadi.", 'JavaScript не понял код. Проверь скобки, круглые, квадратные и фигурные, и кавычки: они стоят парами.', 'JavaScript didn’t understand the code. Check the brackets, round, square and curly, and the quotes: they come in pairs.'));
tx(C, 'otherC', L3("Boshqacha chiqdi. Sahifaga va vaqt chizig'iga qarang: nima bo'ldi?", 'Вышло не то. Посмотри на страницу и полосу времени: что получилось?', 'Something else came out. Look at the page and the time strip: what happened?'));
tx(C, 'stHint3', L3("Pastdagi namunaga qarang va o'zingizning o'yiningizga moslang.", 'Посмотри на образец ниже и приспособь его к своей игре.', 'Look at the example below and adapt it to your game.'));
tx(C, 'plainQuotesC', L3("Oddiy qo'shtirnoq — qo'yish joylari matn bo'lib chiqdi. Teskari qo'shtirnoq kerak.", 'Обычные кавычки — места вставки вышли текстом. Нужны обратные кавычки.', 'Ordinary quotes, so the slots came out as text. You need backticks.'));
tx(C, 'noDollarC', L3("Figurali qavs bor, dollar belgisi yo'q — qavslar matn bo'lib chiqdi.", 'Фигурные скобки есть, знака доллара нет — скобки вышли текстом.', 'There are curly braces but no dollar sign, so the braces came out as text.'));
tx(C, 'gtEqC', L3("Taqqoslash belgisi teskari yozilgan: avval katta yoki kichik, keyin teng.", 'Знак сравнения записан наоборот: сначала больше или меньше, потом равно.', 'The comparison sign is written backwards: greater or less first, then equals.'));
tx(C, 'assignC', L3("Bitta teng belgisi yozib qo'yadi, solishtirmaydi. Solishtirish uchun uchta kerak.", 'Один знак равно записывает, а не сравнивает. Для сравнения нужно три.', 'One equals sign writes; it doesn’t compare. To compare you need three.'));
tx(C, 'noParamC', L3("Funksiyani nomi bilan bering — qavssiz: funksiya o'zi chaqiriladi.", 'Функцию отдают по имени, без скобок: её вызовут сами.', 'Give the function by its name, without brackets: it will be called by itself.'));
// ── H1 · S1: готовая игра играет сама → код рассыпался → загадка-мнение ─────────────────────────────────────────────────────────────────
[['h1', L3('Tanga ovi', 'Охота за монетами', 'Coin Hunt')], ['s2', L3("Birinchi bekat", 'Первая станция', 'First station')], ['s3', L3('Ikkinchi bekat', 'Вторая станция', 'Second station')],
  ['s4', L3('Uchinchi bekat', 'Третья станция', 'Third station')], ['s5', L3("To'rtinchi bekat", 'Четвёртая станция', 'Fourth station')], ['s6', L3('Beshinchi bekat', 'Пятая станция', 'Fifth station')],
  ['s7', L3('Oltinchi bekat', 'Шестая станция', 'Sixth station')], ['s8', L3('Oxirgi bekat', 'Последняя станция', 'Last station')], ['s9', L3("O'yin qaytdi", 'Игра вернулась', 'The game is back')],
  ['s10', L3("Nega ishlamayapti?", 'Почему не работает?', 'Why doesn’t it work?')], ['s11', L3("Sizning o'yiningiz", 'Твоя игра', 'Your game')], ['s12', L3('Kurs yakuni', 'Итог курса', 'End of the course')]
].forEach((x) => tx(C, x[0] + '.eyebrow', x[1]));
tx(C, 'h1.say[0]', L3("Endi hamma bilganlarimizni bitta o'yinga yig'sak-chi? Mana mening o'yinim — «Tanga ovi». Tanga har soniyada boshqa katakka sakraydi. Ulgursangiz — ochko. O'n soniya! Ko'ring!",
  'А что, если собрать всё, что мы знаем, в одну игру? Вот моя игра — «Охота за монетами». Монета каждую секунду прыгает в другую клетку. Успел нажать — очко. Десять секунд! Смотри!',
  'What if we put everything we know into one game? Here’s my game: Coin Hunt. Every second the coin jumps to a different cell. Catch it, and you score. Ten seconds! Watch!'));
tx(C, 'h1.say[1]', L3("Voy! O'yin kodi sochilib ketdi — sahifa bo'm-bo'sh. Uni qaytarishimiz kerak. Lekin menimcha, haqiqiy o'yin uchun yangi, qiyin buyruqlar kerak. Siz nima deysiz?",
  'Ой! Код игры рассыпался — страница пустая. Нужно его вернуть. Но, по-моему, для настоящей игры нужны новые, сложные команды. А ты как думаешь?',
  'Oops! The game’s code fell apart, and the page is empty. We need to bring it back. But I think a real game needs new, hard commands. What do you think?'));
tx(C, 'h1.ask', L3("Fikringizni tanlang", 'Выбери, как ты думаешь', 'Pick what you think'));
tx(C, 'h1.opts', [L3("Kerak — yangi buyruqlar", 'Нужны новые команды', 'We need new commands'), L3('Bilganlarimiz yetadi', 'Хватит того, что знаем', 'What we know is enough')]);
tx(C, 'h1.after', L3("Ko'ramiz! Yetti bekatdan o'tib, o'yinni qaytaramiz.", 'Посмотрим! Пройдём семь станций и вернём игру.', 'We’ll see! Let’s go through seven stations and bring the game back.'));
tx(C, 'h1.askDone', L3("Topishmoq: o'yin uchun yangi buyruqlar kerakmi?", 'Загадка: нужны ли для игры новые команды?', 'Riddle: does a game need new commands?'));
tx(C, 'h1.map', L3("Yetti bekat — yetti bo'lak", 'Семь станций — семь кусочков', 'Seven stations, seven pieces'));

// ── Станции: C.sK = { say, rounds: [{ goal, ask, ph, hints: [1, 2], example }], msgs (общие), ok } ───────────────────────────────────────────────
tx(C, 's2.say', L3("Birinchi bekat — ma'lumotlar. O'yin nimani eslab qolishi kerak?", 'Первая станция — данные. Что игра должна помнить?', 'First station: data. What does the game need to remember?'));
tx(C, 's2.rounds[0].goal', L3("Kerak: o'yin boshida ochko nol", 'Нужно: в начале игры ноль очков', 'Goal: zero points at the start'));
tx(C, 's2.rounds[1].goal', L3("Kerak: o'yin o'n soniya davom etsin", 'Нужно: игра длится десять секунд', 'Goal: the game lasts ten seconds'));
tx(C, 's2.rounds[0].ask', L3("Qutiga boshlang'ich qiymatni yozing", 'Впиши начальное значение коробки', 'Type the box’s starting value'));
tx(C, 's2.rounds[1].ask', C.s2.rounds[0].ask);
tx(C, 's2.rounds[0].ph', L3('son', 'число', 'number'));
tx(C, 's2.rounds[1].ph', C.s2.rounds[0].ph);
tx(C, 's2.msgs.quotedNum', L3("Qo'shtirnoqda — matn: keyin ochko qo'shilmaydi, yopishadi.", 'В кавычках — текст: потом очки не сложатся, а склеятся.', 'In quotes it’s text: later the points won’t add, they’ll stick together.'));
tx(C, 's2.msgs.dupDecl', L3("let va quti nomi allaqachon yozilgan — bu yerga faqat qiymat yoziladi.", 'let и имя коробки уже написаны — сюда пишут только значение.', 'let and the box name are already written. Only the value goes here.'));
tx(C, 's2.msgs.wrong0', L3("O'yin boshida ochko nol bo'lishi kerak: hali hech narsa bosilmadi.", 'В начале игры очков ноль: ничего ещё не нажато.', 'At the start the score is zero: nothing has been tapped yet.'));
tx(C, 's2.msgs.wrong10', L3("O'yin o'n soniya davom etadi — boshqa son bo'lmaydi.", 'Игра длится десять секунд — другое число не подойдёт.', 'The game lasts ten seconds, so another number won’t do.'));
tx(C, 's2.rounds[0].hints[0]', L3("Ochko qutisi o'yin boshida nimaga teng?", 'Чему равна коробка очков в начале игры?', 'What does the score box equal at the start?'));
tx(C, 's2.rounds[0].hints[1]', L3("O'yin boshida ochko qancha? Necha soniya o'ynaymiz?", 'Сколько очков в начале игры? Сколько секунд играем?', 'How many points at the start? How many seconds do we play?'));
tx(C, 's2.rounds[1].hints[0]', L3("Vaqt qutisi nimani hisoblaydi?", 'Что считает коробка времени?', 'What does the time box count?'));
tx(C, 's2.rounds[1].hints[1]', C.s2.rounds[0].hints[1]);
tx(C, 's2.rounds[0].example', sIn('let coins = 0;'));
tx(C, 's2.rounds[1].example', sIn('let lives = 3;'));
tx(C, 's2.ok', L3("O'yin endi ochko va vaqtni eslaydi!", 'Теперь игра помнит очки и время!', 'Now the game remembers the score and the time!'));

tx(C, 's3.say', L3("Ikkinchi bekat — kataklar. To'qqizta katakni qo'lda yozmaymiz — sikl yasaydi.", 'Вторая станция — клетки. Девять клеток руками не пишем — их делает цикл.', 'Second station: cells. We don’t write nine cells by hand; a loop makes them.'));
tx(C, 's3.rounds[0].goal', L3("Kerak: maydonda to'qqizta katak", 'Нужно: на поле девять клеток', 'Goal: nine cells on the board'));
tx(C, 's3.rounds[0].ask', L3("Sikl necha marta aylanishini yozing", 'Впиши, сколько раз повторится цикл', 'Type how many times the loop runs'));
tx(C, 's3.rounds[0].ph', L3('son', 'число', 'number'));
tx(C, 's3.msgs.cells', L3("Maydonda {n} ta katak chiqdi — to'qqizta kerak.", 'На поле вышло клеток: {n} — нужно девять.', '{n} cells came out on the board; you need nine.'));
tx(C, 's3.msgs.forever', L3("Sikl tugamayapti — shart hech qachon yolg'on bo'lmaydi.", 'Цикл не кончается — условие никогда не станет ложным.', 'The loop never ends: the condition never becomes false.'));
tx(C, 's3.msgs.syntax8', C.syntaxC);
tx(C, 's3.rounds[0].hints[0]', L3("Siklda i noldan boshlanadi. Birinchi katak qaysi i da?", 'В цикле i начинается с нуля. На каком i первая клетка?', 'In the loop i starts at zero. At which i is the first cell?'));
tx(C, 's3.rounds[0].hints[1]', L3("i noldan boshlanadi. To'qqiz marta aylanishi uchun shart qanday bo'ladi?", 'i начинается с нуля. Какое условие даст девять кругов?', 'i starts at zero. What condition gives nine laps?'));
tx(C, 's3.rounds[0].example', sIn('for (let i = 0; i < 5; i++) {'));
tx(C, 's3.ok', L3("To'qqizta katak tayyor!", 'Девять клеток готовы!', 'Nine cells are ready!'));

tx(C, 's4.say', L3("Uchinchi bekat — tasodif. Tanga qaysi katakka sakraydi?", 'Третья станция — случайность. В какую клетку прыгнет монета?', 'Third station: chance. Which cell will the coin jump to?'));
tx(C, 's4.rounds[0].goal', L3("Kerak: istalgan katak tasodifan", 'Нужно: любая клетка случайно', 'Goal: any cell, at random'));
tx(C, 's4.rounds[0].ask', L3("Tasodifiy katakni yozing", 'Впиши случайную клетку', 'Type the random cell'));
tx(C, 's4.rounds[0].ph', L3('katak', 'клетка', 'cell'));
tx(C, 's4.msgs.plus1', L3("undefined chiqdi, birinchisi esa yo'q — massivda bitta qo'shish kerak emas.", 'Вышел undefined, а первого нет — у массива плюс один не нужен.', 'undefined came out and the first one is missing: an array doesn’t need plus one.'));
tx(C, 's4.msgs.minus1', L3("Ba'zan undefined chiqadi, oxirgi katak esa tushmaydi — massivda bitta ayirish kerak emas.", 'Иногда выходит undefined, а последняя клетка не выпадает — у массива минус один не нужен.', 'Sometimes undefined comes out and the last cell never comes up: an array doesn’t need minus one.'));
tx(C, 's4.msgs.noFloor40', L3("Doim undefined — indeks kasr. Pastga yaxlitlash kerak.", 'Всегда undefined — индекс дробный. Нужно округлить вниз.', 'Always undefined: the index is a fraction. You need to round down.'));
tx(C, 's4.msgs.byHand40', L3("Kataklar soni o'zgardi — noto'g'ri chiqdi: son qo'lda yozilgan. Massiv o'zi nechtaligini aytsin.", 'Клеток стало больше — вышло не то: число вписано руками. Пусть массив сам скажет, сколько в нём.', 'There are more cells now and it came out wrong: the number is typed by hand. Let the array tell how many it holds.'));
tx(C, 's4.msgs.idxOnly', L3("Son chiqyapti — bu indeks. Massivdan shu indeksdagi narsani oling.", 'Выходит число — это индекс. Возьми из массива то, что на этом индексе.', 'A number comes out: that’s the index. Take what’s at that index in the array.'));
tx(C, 's4.msgs.caseF', L3("Bunday buyruq yo'q — harflar katta-kichikligiga qarang, qizil xabar.", 'Такой команды нет — посмотри на большие и маленькие буквы — красное.', 'There’s no such command. Check the capital and small letters. It’s red.'));
tx(C, 's4.msgs.syntax8', C.syntaxC);
tx(C, 's4.msgs.few', L3("Tanga hamma kataklarga tushmayapti — yana tekshiring.", 'Монета падает не во все клетки — проверь ещё раз.', 'The coin doesn’t land on every cell. Check again.'));
tx(C, 's4.rounds[0].hints[0]', L3("Tasodifiy son — Math.random, uni indeksga aylantirish kerak.", 'Случайное число — Math.random, его нужно превратить в индекс.', 'A random number is Math.random, and it has to become an index.'));
tx(C, 's4.rounds[0].hints[1]', L3("Kataklar qaysi ro'yxatda? Tasodifiy indeksni qanday yasaymiz?", 'В каком списке клетки? Как сделать случайный индекс?', 'Which list holds the cells? How do we make a random index?'));
tx(C, 's4.rounds[0].example', sIn('team[Math.floor(Math.random() * team.length)]'));
tx(C, 's4.ok', L3("Tanga endi istalgan katakka sakraydi!", 'Теперь монета прыгает в любую клетку!', 'Now the coin jumps to any cell!'));

tx(C, 's5.say', L3("To'rtinchi bekat — tanga. Yangi tanga chiqishidan oldin eskisini olib tashlash kerak.", 'Четвёртая станция — монета. Прежде чем появится новая, старую надо убрать.', 'Fourth station: the coin. Before a new one appears, the old one has to go.'));
tx(C, 's5.rounds[0].goal', L3("Kerak: maydonda doim bitta tanga", 'Нужно: на поле всегда одна монета', 'Goal: always one coin on the board'));
tx(C, 's5.rounds[0].ask', L3("forEach ga funksiyani bering", 'Отдай forEach функцию', 'Give forEach the function'));
tx(C, 's5.rounds[0].ph', L3('funksiya', 'функция', 'function'));
tx(C, 's5.msgs.twoCoins', L3("Tangalar ko'payib ketdi — eskilari olib tashlanmayapti.", 'Монет становится больше — старые не убираются.', 'The coins are multiplying: the old ones aren’t being removed.'));
tx(C, 's5.msgs.parens', L3("Qavs bilan funksiya darrov ishladi, parametrsiz — qizil xabar.", 'Со скобками функция сработала сразу, без параметра — красное.', 'With brackets the function ran at once, without a parameter, so it’s red.'));
tx(C, 's5.msgs.quotedFn', L3("Qo'shtirnoq ichida — matn, funksiya emas: forEach uni ishlata olmaydi.", 'В кавычках — текст, а не функция: forEach её не вызовет.', 'In quotes it’s text, not a function, so forEach can’t call it.'));
tx(C, 's5.msgs.notDef', L3("Bunday funksiya yo'q — qizil xabar. Nomni harfma-harf tekshiring.", 'Такой функции нет — красное. Проверь имя буква за буквой.', 'There’s no such function, so it’s red. Check the name letter by letter.'));
tx(C, 's5.msgs.syntax8', C.syntaxC);
tx(C, 's5.rounds[0].hints[0]', L3("Pastda ikkita funksiya bor: biri tanga qo'yadi, ikkinchisi oladi.", 'Ниже две функции: одна ставит монету, другая убирает.', 'Below are two functions: one puts the coin, the other removes it.'));
tx(C, 's5.rounds[0].hints[1]', L3("Har bir katakdan tangani qaysi funksiya oladi?", 'Какая функция убирает монету с каждой клетки?', 'Which function removes the coin from each cell?'));
tx(C, 's5.rounds[0].example', sIn('seats.forEach(freeSeat);'));
tx(C, 's5.ok', L3("Maydonda doim bitta tanga!", 'На поле всегда одна монета!', 'Always one coin on the board!'));

tx(C, 's6.say', L3("Beshinchi bekat — bosish. Ochko faqat tangani bosganda qo'shilsin.", 'Пятая станция — нажатие. Очко — только за нажатие на монету.', 'Fifth station: the click. A point only for clicking the coin.'));
tx(C, 's6.rounds[0].goal', L3("Kerak: tangani bosish — ochko, boshqa katak — yo'q", 'Нужно: нажал на монету — очко, на другую клетку — нет', 'Goal: clicking the coin scores, any other cell doesn’t'));
tx(C, 's6.rounds[0].ask', L3("Shartni yozing", 'Впиши условие', 'Type the condition'));
tx(C, 's6.rounds[0].ph', L3('shart', 'условие', 'condition'));
tx(C, 's6.msgs.anyClick', L3("Ochko istalgan katak uchun qo'shilyapti — shart tangani tekshirmayapti.", 'Очко даётся за любую клетку — условие не проверяет монету.', 'Any cell scores: the condition doesn’t check for the coin.'));
tx(C, 's6.msgs.never6', L3("Tangani bossangiz ham ochko yo'q — shart hech qachon true emas.", 'Даже за монету очков нет — условие ни разу не true.', 'Even the coin doesn’t score: the condition is never true.'));
tx(C, 's6.msgs.noEvent', L3("target hodisada bo'ladi: event, nuqta, target — qizil xabar.", 'target бывает у события: event, точка, target — красное.', 'target belongs to the event: event, dot, target. It’s red.'));
tx(C, 's6.msgs.assign', C.assignC);
tx(C, 's6.msgs.gtEq', C.gtEqC);
tx(C, 's6.msgs.syntax8', C.syntaxC);
tx(C, 's6.rounds[0].hints[0]', L3("Hodisa qaysi katakni bosganingizni biladi. Tanga qaysi katakda?", 'Событие знает, какую клетку нажали. В какой клетке монета?', 'The event knows which cell was tapped. In which cell is the coin?'));
tx(C, 's6.rounds[0].hints[1]', L3("Qaysi katak bosildi va tanga qaysi katakda?", 'Какую клетку нажали и в какой клетке монета?', 'Which cell was clicked, and which cell has the coin?'));
tx(C, 's6.rounds[0].example', sIn('if (event.target === button) {'));
tx(C, 's6.ok', L3("Ochko faqat tanga uchun!", 'Очко — только за монету!', 'Points only for the coin!'));

tx(C, 's7.say', L3("Oltinchi bekat — ochko sahifada. Shablonni eslang!", 'Шестая станция — очки на странице. Вспомни шаблон!', 'Sixth station: the score on the page. Remember templates!'));
tx(C, 's7.rounds[0].goal', L3("Kerak: sahifada «Ochko: N»", 'Нужно: на странице «Очки: N»', 'Goal: “Score: N” on the page'));
tx(C, 's7.rounds[0].ask', L3("Sahifaga nima yozilishini yozing", 'Впиши, что написать на странице', 'Type what goes on the page'));
tx(C, 's7.rounds[0].ph', L3('matn', 'текст', 'text'));
tx(C, 's7.msgs.plainQuotes', C.plainQuotesC);
tx(C, 's7.msgs.noDollar', C.noDollarC);
tx(C, 's7.msgs.textDiff', L3("Matn boshqacha chiqdi. Kerakli matn bilan solishtiring.", 'Текст вышел другой. Сравни с тем, что нужно.', 'The text came out different. Compare it with the goal.'));
tx(C, 's7.msgs.byHand38', L3("Ochko o'zgardi — noto'g'ri chiqdi: son qo'lda yozilgan.", 'Очки поменялись — вышло не то: число вписано руками.', 'The score changed and it came out wrong: the number is typed by hand.'));
tx(C, 's7.msgs.syntax8', C.syntaxC);
tx(C, 's7.msgs.notDef', L3("Bunday quti yo'q — qizil xabar. Koddagi nomlarga qarang.", 'Такой коробки нет — красное. Посмотри на имена в коде.', 'There’s no such box, so it’s red. Check the names in the code.'));
tx(C, 's7.rounds[0].hints[0]', L3("Matn va ochko bitta qatorda bo'lishi kerak. Qaysi qo'shtirnoq shu ishni qiladi?", 'Текст и очки должны быть в одной строке. Какие кавычки это умеют?', 'The text and the score must be in one line. Which quotes can do that?'));
tx(C, 's7.rounds[0].hints[1]', L3("Qaysi qo'shtirnoq qo'yish joyini ishlatadi? Ochko qaysi qutida?", 'Какие кавычки включают место вставки? В какой коробке очки?', 'Which quotes make a slot work? Which box holds the score?'));
tx(C, 's7.rounds[0].example', sIn('`Lives: ${lives}`'));
tx(C, 's7.ok', L3("Ochko sahifada!", 'Очки на странице!', 'The score is on the page!'));

tx(C, 's8.say', L3("Oxirgi bekat — vaqt. O'yin nolda tugashi kerak.", 'Последняя станция — время. Игра должна закончиться на нуле.', 'Last station: time. The game has to end at zero.'));
tx(C, 's8.rounds[0].goal', L3("Kerak: vaqt nolga yetganda o'yin tugaydi", 'Нужно: когда время дойдёт до нуля, игра кончится', 'Goal: the game ends when the time reaches zero'));
tx(C, 's8.rounds[0].ask', L3("Shartdagi belgini yozing", 'Впиши знак в условии', 'Type the sign in the condition'));
tx(C, 's8.rounds[0].ph', L3('belgi', 'знак', 'sign'));
tx(C, 's8.rounds[1].goal', L3("Kerak: o'yin tugagach tanga sakramasin", 'Нужно: после конца игры монета не прыгает', 'Goal: the coin stops jumping when the game ends'));
tx(C, 's8.rounds[1].ask', L3("Tanga taymerini to'xtating", 'Останови таймер монеты', 'Stop the coin’s timer'));
tx(C, 's8.rounds[1].ph', L3('quti', 'коробка', 'box'));
tx(C, 's8.msgs.stopEarly', L3("O'yin darrov tugadi — vaqt hali nolga yetmagan edi.", 'Игра кончилась сразу — время ещё не дошло до нуля.', 'The game ended at once: the time hadn’t reached zero yet.'));
tx(C, 's8.msgs.stopLate', L3("Vaqt nolni o'tib ketdi — minus chiqdi, o'yin kech tugadi.", 'Время ушло за ноль — вышел минус, игра кончилась поздно.', 'The time went past zero, a minus came out, and the game ended late.'));
tx(C, 's8.msgs.never42', L3("O'yin tugamadi — shart hech qachon true bo'lmadi.", 'Игра не кончилась — условие ни разу не стало true.', 'The game didn’t end: the condition never became true.'));
tx(C, 's8.msgs.stopCoin', L3("Taymer to'xtamadi — tanga sakrashda davom etyapti.", 'Таймер не остановился — монета продолжает прыгать.', 'The timer didn’t stop: the coin keeps jumping.'));
tx(C, 's8.msgs.fnName', L3("Bu funksiya nomi — taymer to'xtamadi. Taymer raqami kerak.", 'Это имя функции — таймер не остановился. Нужен номер таймера.', 'That’s the function name, so the timer didn’t stop. You need the timer number.'));
tx(C, 's8.msgs.quotedId', L3("Qo'shtirnoq ichida — matn, raqam emas: taymer to'xtamadi.", 'В кавычках — текст, а не номер: таймер не остановился.', 'In quotes it’s text, not a number, so the timer didn’t stop.'));
tx(C, 's8.msgs.called42', L3("Qavs bilan funksiya yana bir marta ishladi, taymer esa to'xtamadi.", 'Со скобками функция сработала ещё раз, а таймер не остановился.', 'With brackets the function ran one more time, and the timer didn’t stop.'));
tx(C, 's8.msgs.notDef', L3("Bunday quti yo'q — qizil xabar. Koddagi nomlarga qarang.", 'Такой коробки нет — красное. Посмотри на имена в коде.', 'There’s no such box, so it’s red. Check the names in the code.'));
tx(C, 's8.msgs.assign42', L3("Bitta teng belgisi yozib qo'yadi: vaqt buzildi.", 'Один знак равно записывает: время испорчено.', 'One equals sign writes, so the time got ruined.'));
tx(C, 's8.msgs.gtEq', C.gtEqC);
tx(C, 's8.msgs.syntax8', C.syntaxC);
tx(C, 's8.rounds[0].hints[0]', L3("Vaqt qutisi har soniyada kamayadi. Qachon to'xtash kerak?", 'Коробка времени уменьшается каждую секунду. Когда пора остановиться?', 'The time box goes down every second. When is it time to stop?'));
tx(C, 's8.rounds[0].hints[1]', L3("Vaqt qaysi songa yetganda tugaydi?", 'На каком числе время кончается?', 'At what number does time run out?'));
tx(C, 's8.rounds[1].hints[0]', L3("Ikkita taymer bor: bittasi vaqtni sanaydi, ikkinchisi tangani sakratadi.", 'Таймеров два: один считает время, второй прыгает монетой.', 'There are two timers: one counts the time, the other moves the coin.'));
tx(C, 's8.rounds[1].hints[1]', L3("Tanga taymerining raqami qaysi qutida?", 'В какой коробке номер таймера монеты?', 'Which box holds the coin timer’s number?'));
tx(C, 's8.rounds[0].example', sIn('if (lives === 0) {'));
tx(C, 's8.rounds[1].example', sIn('clearInterval(clockId);'));
tx(C, 's8.ok', L3("O'yin o'z vaqtida tugaydi!", 'Игра кончается вовремя!', 'The game ends on time!'));

// ── S9 · играем ──
tx(C, 's9.say', L3("O'yin qaytdi! Endi siz o'ynaysiz — o'n soniya. Boshladikmi?", 'Игра вернулась! Теперь играешь ты — десять секунд. Начинаем?', 'The game is back! Now you play, for ten seconds. Shall we start?'));
tx(C, 's9.ask', L3("Tangani bosing — o'n soniya!", 'Нажимай на монету — десять секунд!', 'Tap the coin: ten seconds!'));
tx(C, 's9.askDone', L3("O'yin tugadi — yana o'ynashingiz mumkin", 'Игра окончена — можно сыграть ещё', 'The game is over. You can play again'));
tx(C, 's9.end', L3("{n} ochko! Zo'r!", 'Очков: {n}! Здорово!', '{n} points! Great!'));
tx(C, 's9.endZero', L3("Bu safar ochko yo'q — yana bir bor urinib ko'ring!", 'В этот раз очков нет — попробуй ещё раз!', 'No points this time. Give it another go!'));

// ── S10 · «Почему не работает?» ──
tx(C, 's10.say', L3("Uchta o'yin buzilgan — har birida ikki mavzu to'qnashgan. Topa olasizmi?", 'Три игры сломаны — в каждой столкнулись две темы. Найдёшь?', 'Three games are broken, and each one mixes two topics. Can you find the problem?'));
tx(C, 's10.ask', L3("Buzilgan qatorni bosing", 'Нажми сломанную строку', 'Tap the broken line'));
tx(C, 's10.askFix', L3("To'g'ri tuzatishni tanlang", 'Выбери верное исправление', 'Pick the right fix'));
tx(C, 's10.msgOk', L3("Bu qator to'g'ri. Qaysi qator tanga yoki ochkoni buzayapti?", 'Эта строка в порядке. Какая строка ломает монету или очки?', 'That line is fine. Which line breaks the coin or the score?'));
tx(C, 's10.rounds[0].goal', L3("Kerak: tangani bosganda ochko o'ssin", 'Нужно: за нажатие на монету очки растут', 'Goal: the score goes up when you click the coin'));
tx(C, 's10.rounds[0].right', L3("To'g'ri: ochko qutisiga yangi qiymat yoziladi!", 'Верно: в коробку очков записывается новое значение!', 'Right: the score box gets a new value!'));
tx(C, 's10.rounds[0].why', L3("Bir qo'shish faqat hisoblaydi, qutiga yozmaydi. Qutiga yozadigan yozuv kerak: ikki plyus yoki qo'shib-yozish.", 'Прибавить единицу — это только посчитать, в коробку оно не записывает. Нужна запись, которая кладёт значение в коробку: два плюса или прибавить и записать.', 'Adding one only calculates; it doesn’t write to the box. You need a form that puts the value back into the box: double plus, or add-and-assign.'));
tx(C, 's10.rounds[0].fixNo.minus', L3("Ayirish ham faqat hisoblaydi: ochko o'zgarmaydi.", 'Вычитание тоже только считает: очки не меняются.', 'Subtraction also only calculates: the score doesn’t change.'));
tx(C, 's10.rounds[0].fixNo.down', L3("Bu ochkoni kamaytiradi — bizga o'sishi kerak.", 'Это уменьшает очки, а нам нужно, чтобы росли.', 'This lowers the score, and we need it to grow.'));
tx(C, 's10.rounds[0].hint1', L3("Ochko qutisida nima bo'lyapti?", 'Что происходит в коробке очков?', 'What’s happening in the score box?'));
tx(C, 's10.rounds[0].hint2', L3("Qaysi yozuv qutiga qiymat yozadi?", 'Какая запись кладёт значение в коробку?', 'Which way of writing puts a value into the box?'));
tx(C, 's10.rounds[1].goal', L3("Kerak: tanga har doim maydonda", 'Нужно: монета всегда на поле', 'Goal: the coin is always on the board'));
tx(C, 's10.rounds[1].right', L3("To'g'ri: tasodifiy indeks massiv ichida bo'ladi!", 'Верно: случайный индекс остаётся внутри массива!', 'Right: the random index stays inside the array!'));
tx(C, 's10.rounds[1].why', L3("Indekslar noldan: bitta qo'shilsa, bo'sh katak tushadi — undefined da classList yo'q.", 'Индексы с нуля: плюс один — и выпадает пустая ячейка, а у undefined нет classList.', 'Indexes start at zero: add one and an empty cell comes up, and undefined has no classList.'));
tx(C, 's10.rounds[1].fixNo.minus', L3("Nol chiqsa, minus bir bo'ladi — yana undefined.", 'Если выпадет ноль, будет минус один — снова undefined.', 'If zero comes up, it becomes minus one: undefined again.'));
tx(C, 's10.rounds[1].fixNo.inside', L3("Bitta qo'shish ko'paytirishdan keyin ham indeksni massivdan chiqaradi.", 'Плюс один внутри всё равно выводит индекс за массив.', 'Plus one inside still pushes the index out of the array.'));
tx(C, 's10.rounds[1].hint1', L3("Chiziqda qaysi indeks ortiqcha?", 'Какой индекс на полосе лишний?', 'Which index on the strip is extra?'));
tx(C, 's10.rounds[1].hint2', L3("Massivning birinchi indeksi qancha?", 'Какой первый индекс у массива?', 'What’s an array’s first index?'));
tx(C, 's10.rounds[2].goal', L3("Kerak: o'yin tugagach tanga to'xtasin", 'Нужно: после конца игры монета останавливается', 'Goal: the coin stops when the game ends'));
tx(C, 's10.rounds[2].right', L3("To'g'ri: tanga taymeri o'z raqami bilan to'xtaydi!", 'Верно: таймер монеты останавливают его номером!', 'Right: the coin timer is stopped by its own number!'));
tx(C, 's10.rounds[2].why', L3("Har bir interval o'z raqami bilan to'xtatiladi — ikkalasini ham to'xtatish kerak.", 'Каждый интервал останавливают его номером — нужно остановить оба.', 'Each interval is stopped by its own number, so both have to be stopped.'));
tx(C, 's10.rounds[2].fixNo.fn', L3("Bu funksiya nomi — taymer to'xtamadi. Taymer raqami kerak.", 'Это имя функции — таймер не остановился. Нужен номер таймера.', 'That’s the function name, so the timer didn’t stop. You need the timer number.'));
tx(C, 's10.rounds[2].fixNo.tick', L3("Bu ham funksiya nomi — tanga taymeri ishlayveradi.", 'Это тоже имя функции — таймер монеты продолжает работать.', 'That’s a function name too, so the coin timer keeps running.'));
tx(C, 's10.rounds[2].hint1', L3("Nechta taymer ishlayapti va nechtasi to'xtadi?", 'Сколько таймеров работает и сколько остановлено?', 'How many timers are running, and how many stopped?'));
tx(C, 's10.rounds[2].hint2', L3("Tanga taymerining raqami qaysi qutida?", 'В какой коробке номер таймера монеты?', 'Which box holds the coin timer’s number?'));
tx(C, 's10.hint3', L3("Yonib turgan tuzatishni tanlang.", 'Выбери подсвеченное исправление.', 'Pick the highlighted fix.'));
tx(C, 's10.hint3Line', L3("Yonib turgan qatorni bosing.", 'Нажми подсвеченную строку.', 'Tap the highlighted line.'));
tx(C, 's10.ok', L3("Uchala o'yin ishlayapti!", 'Все три игры работают!', 'All three games work!'));

// ── S11 · своя игра ──
tx(C, 's11.say', L3("Endi o'yin sizniki! Vaqtni, tezlikni va yakuniy yozuvni o'zingiz tanlang.", 'Теперь игра твоя! Выбери время, скорость и итоговую надпись.', 'Now the game is yours! Choose the time, the speed and the final message yourself.'));
tx(C, 's11.ask', L3("Vaqtni, tezlikni va yozuvni yozing", 'Впиши время, скорость и надпись', 'Type the time, the speed and the message'));
tx(C, 's11.ph', [L3('soniya', 'секунды', 'seconds'), L3('ms', 'мс', 'ms'), L3('yozuv', 'надпись', 'message')]);
tx(C, 's11.empty', L3("Avval uchala maydonni to'ldiring.", 'Сначала заполни все три поля.', 'Fill in all three fields first.'));
tx(C, 's11.checklist', [L3("vaqt — besh soniyadan o'ttiz soniyagacha", 'время — от пяти до тридцати секунд', 'time: from five to thirty seconds'), L3("tezlik — to'rt yuzdan ming besh yuz millisekundgacha", 'скорость — от четырёхсот до полутора тысяч миллисекунд', 'speed: from four hundred to fifteen hundred milliseconds'), L3('yakuniy yozuvda ochko bor', 'в итоговой надписи есть очки', 'the final message shows the score'), L3("o'yin boshlanadi va tugaydi", 'игра начинается и кончается', 'the game starts and ends')]);
tx(C, 's11.msgs.tooShort', L3("Juda qisqa — o'ynab ulgurmaysiz.", 'Слишком коротко — не успеешь поиграть.', 'Too short: there’s no time to play.'));
tx(C, 's11.msgs.tooLongT', L3("Juda uzoq — zerikib qolasiz. O'ttiz soniyagacha.", 'Слишком долго — станет скучно. До тридцати секунд.', 'Too long: it’ll get boring. Up to thirty seconds.'));
tx(C, 's11.msgs.tooFast', L3("Tanga juda tez — bosib bo'lmaydi.", 'Монета слишком быстрая — не нажать.', 'The coin is too fast to click.'));
tx(C, 's11.msgs.tooSlow', L3("Tanga juda sekin — o'yin oson bo'lib qoladi.", 'Монета слишком медленная — игра станет лёгкой.', 'The coin is too slow, so the game gets too easy.'));
tx(C, 's11.msgs.noScore', L3("Yakuniy yozuvda ochko yo'q — qo'yish joyiga ochko qutisini qo'ying.", 'В итоговой надписи нет очков — поставь коробку очков в место вставки.', 'The final message has no score. Put the score box in a slot.'));
tx(C, 's11.msgs.seconds', L3("Juda tez sakraydi: bu bir-ikki millisekund. Vaqt millisekundda yoziladi.", 'Слишком быстро прыгает: это пара миллисекунд. Время пишут в миллисекундах.', 'It jumps too fast: that’s a couple of milliseconds. Time is written in milliseconds.'));
tx(C, 's11.msgs.plainQuotes', C.plainQuotesC);
tx(C, 's11.msgs.noDollar', C.noDollarC);
tx(C, 's11.msgs.syntax8', C.syntaxC);
tx(C, 's11.msgs.other8', C.otherC);
tx(C, 's11.msgs.notNum', L3("Vaqt va tezlik — faqat son, so'zsiz.", 'Время и скорость — только число, без слов.', 'Time and speed are only numbers, no words.'));
tx(C, 's11.hints[0]', L3("Qancha o'ynashni va tanga qanchalik tez sakrashini xohlaysiz?", 'Сколько хочешь играть и как быстро должна прыгать монета?', 'How long do you want to play, and how fast should the coin jump?'));
tx(C, 's11.hints[1]', L3("Vaqt soniyada, tezlik millisekundda. Yakuniy yozuvga ochkoni qanday qo'yasiz?", 'Время — в секундах, скорость — в миллисекундах. Как поставишь очки в итоговую надпись?', 'Time is in seconds, speed is in milliseconds. How will you put the score in the final message?'));
tx(C, 's11.hint3', C.stHint3);
tx(C, 's11.example', sIn('let time = 15;\nconst coinId = setInterval(moveCoin, 800);\ninfo.textContent = `Tugadi: ${score}`;'));
tx(C, 's11.play', L3("Endi o'zingiz o'ynab ko'ring!", 'Теперь сыграй в свою игру!', 'Now play your own game!'));
tx(C, 's11.ok', L3("Bu endi sizning o'yiningiz!", 'Теперь это твоя игра!', 'Now it’s your game!'));

// ── S12 · итог курса ──
tx(C, 's12.ask', L3("Hamma qatorlarga qarang — qaysi mavzu qaerda?", 'Смотри на строки — какая тема где?', 'Look at the lines: which topic is where?'));
tx(C, 's12.say.riddle', L3("Yangi buyruqlar kerak, deb o'ylagandim. Qarang: o'yinning har bir qatori — biz o'rgangan mavzulardan. Bitta ham yangi buyruq yo'q!",
  'Я думал, нужны новые команды. Смотри: каждая строка игры — из тем, которые мы прошли. Ни одной новой команды!',
  'I thought we needed new commands. Look: every line of the game comes from topics we’ve learned. Not a single new command!'));
tx(C, 's12.say.topics', L3("Qutilar va shartlar, funksiyalar, massivlar va sikllar, sahifa va hodisalar, shablonlar, tasodif va taymerlar — hammasi bitta o'yinda.",
  'Коробки и условия, функции, массивы и циклы, страница и события, шаблоны, случайность и таймеры — всё в одной игре.',
  'Boxes and conditions, functions, arrays and loops, the page and events, templates, chance and timers: all in one game.'));
tx(C, 's12.say.own', L3("Mana sizning o'yiningiz — o'zingiz sozlagan.", 'Вот твоя игра — с твоими настройками.', 'Here’s your game, set up by you.'));
tx(C, 's12.say.end', L3("Siz JavaScript kursini tugatdingiz! Endi o'z o'yiningizni o'zingiz yasay olasiz!", 'Курс JavaScript пройден! Теперь ты можешь сделать свою игру — от первой строки до последней!', 'You’ve finished the JavaScript course! Now you can make your own game, from the first line to the last!'));
tx(C, 'stRight', L3("Bu bo'ldi! Davom etamiz.", 'Получилось! Идём дальше.', 'Done! Moving on.'));
