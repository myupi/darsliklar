// Тексты Урока 41: подписи, страницы, OUT, H2, S1, S2 (docs/resheniya-js/urok-41: 03 > 02 разд. 5 > 4 > 3 > 01; тексты — из 02 раздел 3; ключи, которых там нет (ask, askDone, названия частей страниц), дописаны по образцу Урока 40).
const lit3 = (s) => L3(s, s, s);
tx(UI, 'runRow', L3('Kod ishga tushirildi', 'Код запущен', 'Code was run'));
tx(UI, 'reloaded', L3('Sahifa qaytadan ochildi', 'Страница открылась заново', 'The page opened again'));
tx(UI, 'reloadCancelled', L3('↻ qaytadan ochilish bekor qilindi', '↻ открытие заново отменено', '↻ reopening cancelled'));
tx(UI, 'formLbl', L3('anketa', 'анкета', 'form'));
tx(UI, 'tapRow', L3('Maydon bosildi', 'Нажали на поле', 'Tapped the field'));
tx(UI, 'typedRow', L3('«{s}» yozildi', 'Напечатали «{s}»', 'Typed “{s}”'));
tx(UI, 'sendRow', L3('«{s}» bosildi', 'Нажали «{s}»', 'Tapped “{s}”'));
tx(UI, 'enterRow', L3('Enter bosildi', 'Нажали Enter', 'Enter pressed'));
tx(UI, 'events', L3('Hodisalar', 'События', 'Events'));
tx(UI, 'onPage', L3('Sahifada', 'На странице', 'On the page'));
tx(UI, 'elements', L3('Elements', 'Elements', 'Elements'));
tx(UI, 'target', L3('Kerak', 'Нужно', 'Goal'));
tx(UI, 'waiting', L3('sahifa kutyapti', 'страница ждёт', 'page is waiting'));
tx(UI, 'done', L3('Kod tugadi', 'Код закончился', 'Code finished'));
tx(UI, 'stopped', L3("Kod to'xtadi", 'Код остановился', 'Code stopped'));
tx(UI, 'clicks', L3('Hodisalar', 'События', 'Events'));
tx(UI, 'clickNo', L3('—', '—', '—'));
tx(UI, 'lenLabel', L3('length', 'length', 'length'));
tx(UI, 'pressed', L3('Bosildi', 'Нажато', 'Tapped'));
tx(UI, 'inField', L3('Maydonda', 'В поле', 'In the field'));
tx(UI, 'emptyField', L3("(bo'sh)", '(пусто)', '(empty)'));
tx(UI, 'now', L3('Darhol', 'Сразу', 'Right away'));
tx(UI, 'later', L3('Bir lahzadan keyin', 'Через миг', 'A moment later'));
tx(UI, 'colI', L3('i', 'i', 'i'));
tx(UI, 'colCond', L3('shart', 'условие', 'condition'));
tx(UI, 'tryClick', L3("Endi o'zingiz bosib ko'ring", 'Теперь нажми сам', 'Now try tapping yourself'));
tx(UI, 'callTable', L3('Chaqirishlar', 'Вызовы', 'Calls'));
tx(UI, 'callNo', L3('Nechanchi marta', 'Какой по счёту', 'Call №'));
tx(UI, 'callParam', L3('parametr', 'параметр', 'parameter'));
tx(UI, 'notCalled', L3('chaqirilmadi', 'не вызывалась', 'not called'));
tx(UI, 'calledN', L3('{n} marta chaqirildi', 'вызовов: {n}', 'calls: {n}'));
tx(UI, 'calledShort', L3('{n} marta', '{n}', '{n}'));
tx(JEX, 'prevented', L3('odatiy ish bekor qilindi', 'обычное действие отменено', 'default action cancelled'));
tx(JEX, 'styleIgnored', L3('brauzer qabul qilmadi', 'браузер не принял', 'not accepted by the browser'));
tx(JEX, 'iter', L3('{n}-aylanish', 'круг {n}', 'round {n}'));
tx(JEX, 'loopStop', L3("Sikl to'xtatildi: mingdan ortiq aylanish", 'Цикл остановлен: больше тысячи кругов', 'Loop stopped: more than a thousand rounds'));
tx(JEX, 'more', L3('… yana {n} qator', '… ещё строк: {n}', '… {n} more lines'));
tx(JEX, 'detached', L3('sahifada emas', 'не на странице', 'not on the page'));
tx(JEX, 'appended', L3("sahifaga qo'yildi", 'поставлен на страницу', 'put on the page'));
tx(JEX, 'moved', L3("qaytadan qo'yildi", 'переставлен', 'moved'));
tx(JEX, 'notCalled', L3('chaqirilmadi', 'не вызвана', 'not called'));
tx(JEX, 'removed', L3('sahifadan olib tashlandi', 'убран со страницы', 'taken off the page'));
tx(JEX, 'notOnPage', L3("sahifada emas edi — hech narsa o'zgarmadi", 'его и так не было на странице — ничего не изменилось', 'it wasn’t on the page, so nothing changed'));
tx(UI, 'next', L3("setInterval va teskari sanoq", 'setInterval и обратный отсчёт', 'setInterval and the countdown'));
tx(UI, 'time', L3('Vaqt', 'Время', 'Time'));
tx(UI, 'timers', L3('Taymerlar', 'Таймеры', 'Timers'));
tx(UI, 'tmWait', L3('kutyapti', 'ждёт', 'waiting'));
tx(UI, 'tmFired', L3('ishladi', 'сработал', 'fired'));
tx(UI, 'tmNoFn', L3("funksiya yo'q", 'нет функции', 'no function'));
tx(UI, 'tmDone', L3('Kod tugadi · taymer kutyapti', 'Код закончился · таймер ждёт', 'Code finished · timer waiting'));
tx(UI, 'numToo', L3("Qo'shtirnoqdagi son ham ishladi, lekin son qo'shtirnoqsiz yoziladi", 'Число в кавычках тоже сработало, но число пишут без кавычек', 'A number in quotes worked too, but numbers are written without quotes'));
tx(UI, 'hiddenRows', L3("Boshqa ma'lumot", 'Другие данные', 'Other data'));
tx(UI, 'didWhat', L3('Nima chiqdi', 'Что вышло', 'What came out'));
tx(UI, 'pickTable', L3('Tekshiruvlar jadvali', 'Таблица проверок', 'Checks table'));
tx(UI, 'sec', L3('s', 'с', 's'));
// ── Страницы и вывод ──
tx(OUT, 'tourH1', L3('Kodi Run', 'Kodi Run', 'Kodi Run'));
tx(OUT, 'opening', L3("Sandiq ochilmoqda...", 'Сундук открывается...', 'The chest is opening...'));
tx(OUT, 'wait', L3("Kuting!", 'Жди!', 'Wait!'));
tx(OUT, 'prize', L3("50 tanga!", '50 монет!', '50 coins!'));
tx(OUT, 'p2', L3("10 tanga!", '10 монет!', '10 coins!'));
tx(OUT, 'pkey', L3("Kalit!", 'Ключ!', 'A key!'));
tx(OUT, 'hello', L3("Salom", 'Привет', 'Hello'));
tx(OUT, 'last', L3("Oxirgi qator", 'Последняя строка', 'Last line'));
tx(OUT, 'hint', L3("Maslahat: kalitni qidiring!", 'Подсказка: ищи ключ!', 'Hint: look for the key!'));
tx(OUT, 'half', L3("Yarim soniya", 'Полсекунды', 'Half a second'));
tx(OUT, 'waitBtn', L3("Kuting...", 'Подожди...', 'Wait...'));
tx(OUT, 'sec3', L3("3 soniya...", '3 секунды...', '3 seconds...'));
tx(OUT, 'ready', L3("Tayyor?", 'Готов?', 'Ready?'));
tx(OUT, 'secretV', L3("kalit", 'ключ', 'key'));
tx(OUT, 'secretT', L3("Sir: {n}", 'Секрет: {n}', 'Secret: {n}'));
tx(OUT, 'chestH1', L3('Sandiq', 'Сундук', 'Chest'));
tx(OUT, 'openB', L3('Ochish', 'Открыть', 'Open'));
tx(OUT, 'hintH1', L3('Maslahat', 'Подсказка', 'Hint'));
tx(OUT, 'skyH1', L3('Salyut', 'Салют', 'Fireworks'));
tx(OUT, 'skyT', L3('Osmon', 'Небо', 'Sky'));
tx(OUT, 'startB', L3('Boshlash', 'Начать', 'Start'));
tx(OUT, 'lightH1', L3('Svetofor', 'Светофор', 'Traffic light'));
tx(OUT, 'lightT', L3('Chiroq', 'Свет', 'Light'));
tx(OUT, 'goB', L3('Yoqish', 'Включить', 'Turn on'));
tx(OUT, 'secH1', L3('Sirli xabar', 'Тайное послание', 'Secret message'));
// ── Подписи экранов ──
[['h2', L3("Kompyuter kutadimi?", 'Умеет ли ждать?', 'Can it wait?')], ['s1', L3("Vaqt chizig'i", 'Полоса времени', 'The time strip')], ['s2', L3('Qaysi tartibda?', 'В каком порядке?', 'In what order?')],
  ['s3', L3("Sandiqni kechiktiramiz", 'Откладываем сундук', 'Delaying the chest')], ['s4', L3("Kechikish sahifada", 'Задержка на странице', 'A delay on the page')], ['s5', L3("Salyut", 'Салют', 'Fireworks')],
  ['s6', L3('Topib tuzating', 'Найди и почини', 'Find and fix')], ['s7', L3("Sizning taymeringiz", 'Твой таймер', 'Your timer')], ['e1', L3('Xulosa', 'Итог', 'Summary')]
].forEach((x) => tx(C, x[0] + '.eyebrow', x[1]));

// ── H2 · «Код ждёт?» ──
tx(C, 'h2.say[0]', L3("Kompyuter kutishni biladimi? setTimeout funksiyani keyinroq ishga tushiradi. Men unga uch ming millisekund berdim — bu uch soniya. Konsolda qaysi tartibda chiqadi?",
  'Умеет ли компьютер ждать? setTimeout запускает функцию позже. Я дал ему три тысячи миллисекунд — это три секунды. В каком порядке всё появится в консоли?',
  'Can the computer wait? setTimeout runs a function later. I gave it three thousand milliseconds: that’s three seconds. In what order will things show up in the console?'));
tx(C, 'h2.ask', L3("Konsolda tartibni tanlang", 'Выбери порядок в консоли', 'Pick the order in the console'));
tx(C, 'h2.right', L3("Topdingiz: «Kuting!» oldin, sovg'a — keyin.", 'Верно: сначала «Жди!», приз — потом.', 'Right: “Wait!” first, the prize after.'));
tx(C, 'h2.wrong', L3("Oldin «Kuting!», uch soniyadan keyin — sovg'a.", 'Сначала «Жди!», через три секунды — приз.', 'First “Wait!”, and three seconds later, the prize.'));
tx(C, 'h2.say[1]', L3("«Kuting!» birinchi chiqdi! Men dastur uch soniya kutib, keyin davom etadi, deb o'ylagandim.", '«Жди!» вышло первым! А я думал, программа подождёт три секунды и потом пойдёт дальше.', '“Wait!” came out first! I thought the program would wait three seconds and then carry on.'));
tx(C, 'h2.askDone', L3("Topishmoq: setTimeout butun kodni to'xtatib turadimi?", 'Загадка: setTimeout останавливает весь код?', 'Riddle: does setTimeout pause all the code?'));

// ── S1 · показ: полоса времени ──
tx(C, 's1.say', L3("Keling, vaqt chizig'ida kuzatamiz.", 'Последим по полосе времени.', 'Let’s watch it on the time strip.'));
tx(C, 's1.ask', L3("Vaqt chizig'iga va konsolga qarang", 'Смотри на полосу времени и консоль', 'Watch the time strip and the console'));
tx(C, 's1.askDone', L3("setTimeout kodni to'xtatmaydi — taymer o'zi kutadi", 'setTimeout не останавливает код — ждёт сам таймер', 'setTimeout doesn’t stop the code; the timer waits'));
tx(C, 's1.riddle', L3("Mana! setTimeout kodni to'xtatmaydi. U taymer qo'yadi-yu, kod darrov davom etadi. Uch soniya o'tgach, taymer funksiyani bir marta ishga tushiradi.",
  'Вот! setTimeout не останавливает код. Он ставит таймер, а код сразу идёт дальше. Через три секунды таймер один раз запускает функцию.',
  'There! setTimeout doesn’t stop the code. It sets a timer, and the code goes straight on. After three seconds, the timer runs the function once.'));
tx(C, 's1.steps[0]', C.s1.riddle);
tx(C, 's1.steps[1]', L3("Ming millisekund — bir soniya, besh yuz — yarim soniya.", 'Тысяча миллисекунд — одна секунда, пятьсот — полсекунды.', 'A thousand milliseconds is one second; five hundred is half a second.'));
tx(C, 's1.steps[2]', L3("Qavs qo'ysak, funksiya darrov ishlab ketdi — taymerga esa hech narsa qolmadi. Xuddi tugma bosilishini kutishdagidek: funksiya nomi bilan, qavssiz beriladi.", 'Со скобками функция сработала сразу — а таймеру ничего не осталось. Как при ожидании нажатия: функцию отдают по имени, без скобок.', 'With brackets, the function ran at once, and nothing was left for the timer. Just like waiting for a click: you hand a function over by name, without brackets.'));
tx(C, 's1.help[0]', L3("Vaqt chizig'i va konsolga qarang: nima qachon chiqdi?", 'Смотри на полосу времени и консоль: что когда вышло?', 'Look at the time strip and the console: what came out when?'));
tx(C, 's1.help[1]', L3("setTimeout taymer qo'yadi va kod davom etadi. Vaqt o'tgach, funksiya bir marta ishlaydi.", 'setTimeout ставит таймер, и код идёт дальше. Когда время пройдёт, функция сработает один раз.', 'setTimeout sets a timer and the code carries on. When the time is up, the function runs once.'));
tx(C, 's1.help[2]', L3("Hayotda: plitaga budilnik qo'yasiz-u, uy vazifasini qilasiz — plita yonida turmaysiz.", 'В жизни: ставишь таймер на плите и делаешь уроки, а не стоишь у плиты.', 'In real life: you set a timer on the stove and do your homework instead of standing by the stove.'));

// ── S2 · порядок ──
tx(C, 's2.say', L3("Endi siz ayting: qaysi tartibda chiqadi?", 'Теперь ты скажи: в каком порядке?', 'Now you say: in what order?'));
tx(C, 's2.ask', L3("Konsolda nima chiqishini tanlang", 'Выбери, что появится в консоли', 'Pick what will show up in the console'));
tx(C, 's2.rounds[0].ask', L3("Konsolda qaysi tartibda chiqadi?", 'В каком порядке появится в консоли?', 'In what order will it show up in the console?'));
tx(C, 's2.rounds[1].ask', L3("Konsolda qaysi tartibda chiqadi?", 'В каком порядке появится в консоли?', 'In what order will it show up in the console?'));
tx(C, 's2.rounds[2].ask', L3("Konsolda nima chiqadi?", 'Что появится в консоли?', 'What will show up in the console?'));
tx(C, 's2.rounds[0].right', L3("To'g'ri: avval b, keyin a!", 'Верно: сначала b, потом a!', 'Right: b first, then a!'));
tx(C, 's2.rounds[0].why', L3("Qisqa taymer oldin ishlaydi — qaysi birinchi qo'yilgani muhim emas.", 'Короткий таймер срабатывает раньше — кто поставлен первым, неважно.', 'The shorter timer fires first; it doesn’t matter which was set first.'));
tx(C, 's2.rounds[0].no.order', L3("Kim birinchi qo'yilgani emas, qaysi taymer qisqaroqligi muhim.", 'Важно не кто поставлен первым, а какой таймер короче.', 'What matters isn’t which was set first, but which timer is shorter.'));
tx(C, 's2.rounds[0].no.same', L3("Vaqtlar har xil — bir vaqtda emas.", 'Время разное — не одновременно.', 'The times are different, so not at the same moment.'));
tx(C, 's2.rounds[0].no.one', L3("Ikkala taymer ham ishlaydi.", 'Срабатывают оба таймера.', 'Both timers fire.'));
tx(C, 's2.rounds[0].twin.why', L3("Besh yuz yarim soniya, ming besh yuz — undan keyin: qisqasi oldin.", 'Пятьсот — полсекунды, тысяча пятьсот — позже: короткий раньше.', 'Five hundred is half a second, fifteen hundred comes later: the shorter one first.'));
tx(C, 's2.rounds[0].hints[0]', L3("Qaysi taymer qisqaroq?", 'Какой таймер короче?', 'Which timer is shorter?'));
tx(C, 's2.rounds[0].hints[1]', L3("Vaqt chizig'ida qaysi biri oldinroq turibdi?", 'Какой из них раньше на полосе времени?', 'Which one is earlier on the time strip?'));
tx(C, 's2.rounds[1].right', L3("To'g'ri: avval «Oxirgi qator», keyin «Salom»!", 'Верно: сначала «Последняя строка», потом «Привет»!', 'Right: “Last line” first, then “Hello”!'));
tx(C, 's2.rounds[1].why', L3("Nol millisekund ham kutish: avval kod oxirigacha ishlaydi, keyin taymer.", 'Ноль миллисекунд — тоже ожидание: сначала код доходит до конца, потом таймер.', 'Zero milliseconds is still a wait: first the code runs to the end, then the timer.'));
tx(C, 's2.rounds[1].no.first', L3("Nol millisekund ham kutish: avval kod oxirigacha ishlaydi, keyin taymer.", 'Ноль миллисекунд — тоже ожидание: сначала код доходит до конца, потом таймер.', 'Zero milliseconds is still a wait: first the code runs to the end, then the timer.'));
tx(C, 's2.rounds[1].no.lost', L3("Taymer yo'qolmaydi — kod tugagach ishlaydi.", 'Таймер не пропадает — срабатывает, когда код закончится.', 'The timer doesn’t vanish: it fires when the code is done.'));
tx(C, 's2.rounds[1].no.err', L3("Qizil xabar yo'q: nol — to'g'ri vaqt.", 'Красного нет: ноль — нормальное время.', 'No red message: zero is a fine time.'));
tx(C, 's2.rounds[1].twin.why', L3("Nol bo'lsa ham, ikkala qator taymerdan oldin chiqadi.", 'Даже при нуле обе строки выходят раньше таймера.', 'Even with zero, both lines come out before the timer.'));
tx(C, 's2.rounds[1].hints[0]', L3("Taymer kod tugashidan oldin ishlay oladimi?", 'Может ли таймер сработать раньше, чем закончится код?', 'Can a timer fire before the code is done?'));
tx(C, 's2.rounds[1].hints[1]', L3("Nol millisekund bo'lsa ham, kod qayerda turadi?", 'Даже при нуле миллисекунд — где в это время код?', 'Even with zero milliseconds, where is the code at that point?'));
tx(C, 's2.rounds[2].right', L3("To'g'ri: «Salom» darrov, keyin hech narsa!", 'Верно: «Привет» сразу, потом ничего!', 'Right: “Hello” at once, then nothing!'));
tx(C, 's2.rounds[2].why', L3("Qavs funksiyani darrov ishga tushiradi, taymerga esa undefined qoladi.", 'Скобки запускают функцию сразу, а таймеру остаётся undefined.', 'The brackets run the function at once, and the timer is left with undefined.'));
tx(C, 's2.rounds[2].no.later', L3("Qavs bor — funksiya darrov ishladi, taymer kutmadi.", 'Есть скобки — функция сработала сразу, таймер не ждал.', 'There are brackets, so the function ran at once without waiting for the timer.'));
tx(C, 's2.rounds[2].no.none', L3("Qavs bilan funksiya baribir ishlaydi — faqat darrov.", 'Со скобками функция всё равно срабатывает — только сразу.', 'With brackets the function still runs, just right away.'));
tx(C, 's2.rounds[2].no.err', L3("Qizil xabar yo'q: funksiya bor, u shunchaki erta ishladi.", 'Красного нет: функция есть, она просто сработала рано.', 'No red message: the function exists; it just ran early.'));
tx(C, 's2.rounds[2].twin.why', L3("Qavs — yana darrov, taymer esa bo'sh.", 'Скобки — снова сразу, а таймер пустой.', 'Brackets again: it ran at once, and the timer is empty.'));
tx(C, 's2.rounds[2].hints[0]', L3("Funksiya nomidan keyin nima turibdi?", 'Что стоит после имени функции?', 'What comes after the function name?'));
tx(C, 's2.rounds[2].hints[1]', L3("Qavs bilan funksiya qachon ishlaydi?", 'Когда срабатывает функция со скобками?', 'When does a function with brackets run?'));
tx(C, 's2.twinNo', L3("Vaqt chizig'iga qarang.", 'Посмотри на полосу времени.', 'Look at the time strip.'));
tx(C, 's2.hint3', L3("Yonib turgan javobga qarang va unga qaysi buyruqlar olib kelishini toping.", 'Посмотри на подсвеченный ответ и найди, какие команды к нему приводят.', 'Look at the highlighted answer and find which commands lead to it.'));
tx(C, 's2.ok', L3("Taymerlarning tartibini bilasiz!", 'Ты знаешь порядок таймеров!', 'You know the order of timers!'));
