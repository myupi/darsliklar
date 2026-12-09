// Тексты Урока 42: подписи, страницы, OUT, H2, S1, S2 (docs/resheniya-js/urok-42: 03 > 02 разд. 5 > 4 > 3 > 01; тексты — из 02 раздел 3; ключи, которых там нет (ask, askDone, right, why, названия экранов, подписи страниц), дописаны по образцу Урока 41).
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
tx(UI, 'next', L3("Yakuniy loyiha", 'Финальный проект', 'Final project'));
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
tx(UI, 'tmEvery', L3('har {ms} ms', 'каждые {ms} мс', 'every {ms} ms'));
tx(UI, 'tmRunning', L3('ishlayapti', 'работает', 'running'));
tx(UI, 'tmStopped', L3("to'xtadi", 'остановлен', 'stopped'));
tx(UI, 'tmEndless', L3("Interval to'xtatilmadi — kuzatishni biz to'xtatdik", 'Интервал не остановлен — мы просто перестали смотреть', 'The interval wasn’t stopped; we just stopped watching'));
// ── Страницы и вывод ──
tx(OUT, 'tourH1', L3('Kodi Run', 'Kodi Run', 'Kodi Run'));
tx(OUT, 'ready', L3('Tayyor?', 'Готов?', 'Ready?'));
tx(OUT, 'startB', L3('Boshlash', 'Начать', 'Start'));
tx(OUT, 'start', L3('Start!', 'Старт!', 'Go!'));
tx(OUT, 'secT', L3('{n} soniya', '{n} сек.', '{n} s'));
tx(OUT, 'timeUp', L3('Vaqt tugadi! {n} ochko', 'Время вышло! {n} очков', 'Time’s up! {n} points'));
tx(OUT, 'flew', L3('Uchdik!', 'Полетели!', 'Liftoff!'));
tx(OUT, 'done', L3('Tayyor!', 'Готово!', 'Done!'));
tx(OUT, 'full', L3("To'ldi!", 'Полно!', 'Full!'));
tx(OUT, 'click', L3("Tezroq bosing!", 'Жми быстрее!', 'Click fast!'));
tx(OUT, 'tapB', L3('Bos!', 'Жми!', 'Tap!'));
tx(OUT, 'swH1', L3('Sekundomer', 'Секундомер', 'Stopwatch'));
tx(OUT, 'lampH1', L3('Chiroq', 'Лампа', 'Lamp'));
tx(OUT, 'lampT', L3('Chiroq', 'Лампа', 'Lamp'));
tx(OUT, 'rocketH1', L3('Raketa', 'Ракета', 'Rocket'));
tx(OUT, 'coinH1', L3("Tanga yomg'iri", 'Монетный дождь', 'Coin rain'));
// ── Подписи экранов ──
[['h2', L3("Avtomatik to'xtaydimi?", 'Остановится сам?', 'Will it stop by itself?')], ['s1', L3("Takrorlanuvchi taymer", 'Повторяющийся таймер', 'A repeating timer')], ['s2', L3("Taymer qanday ishlaydi?", 'Как сработает таймер?', 'How will the timer behave?')],
  ['s3', L3("Poyga oldidan sanoq", 'Отсчёт перед гонкой', 'The countdown before the race')], ['s4', L3("O'yinda interval", 'Интервал в игре', 'An interval in a game')], ['s5', L3("Start sanog'i", 'Отсчёт до старта', 'The countdown to the start')],
  ['s6', L3('Topib tuzating', 'Найди и почини', 'Find and fix')], ['s7', L3("Sizning intervalingiz", 'Твой интервал', 'Your interval')], ['e2', L3('Xulosa', 'Итог', 'Summary')]
].forEach((x) => tx(C, x[0] + '.eyebrow', x[1]));

// ── H2 · «Остановится сам?» ──
tx(C, 'h2.say[0]', L3("Bir marta emas, har soniyada takrorlansa-chi — masalan, o'n, to'qqiz, sakkiz…? Buning uchun setInterval bor: u funksiyani har safar qaytadan ishga tushiradi. Men uchdan sanadim. Olti soniyadan keyin konsolda nima bo'ladi?",
  'А если повторять не один раз, а каждую секунду — например, десять, девять, восемь…? Для этого есть setInterval: он запускает функцию снова и снова. Я начал с трёх. Что будет в консоли через шесть секунд?',
  'What if it repeats every second instead of once, like ten, nine, eight…? That’s what setInterval is for: it runs the function again and again. I started from three. What will the console show after six seconds?'));
tx(C, 'h2.ask', L3("Konsolda nima bo'lishini tanlang", 'Выбери, что будет в консоли', 'Pick what the console will show'));
tx(C, 'h2.right', L3("Topdingiz: nol ham, minus sonlar ham chiqdi.", 'Верно: вышли и ноль, и минусы.', 'Right: zero and negative numbers came out too.'));
tx(C, 'h2.wrong', L3("Konsolda nol ham, minus sonlar ham bor.", 'В консоли и ноль, и минусы.', 'The console shows zero and negative numbers too.'));
tx(C, 'h2.say[1]', L3("Minus bir, minus ikki… U to'xtamayapti! Men birda o'zi to'xtaydi, deb o'ylagandim.", 'Минус один, минус два… Он не останавливается! А я думал, на единице он сам остановится.', 'Minus one, minus two… It won’t stop! I thought it would stop by itself at one.'));
tx(C, 'h2.askDone', L3("Topishmoq: setInterval o'zi to'xtaydimi?", 'Загадка: setInterval останавливается сам?', 'Riddle: does setInterval stop by itself?'));

// ── S1 · показ: полоса времени, номер, страница ──
tx(C, 's1.say', L3("Vaqt chizig'iga qarang — taymer necha marta ishlaydi?", 'Смотри на полосу времени — сколько раз сработает таймер?', 'Look at the time strip: how many times will the timer fire?'));
tx(C, 's1.ask', L3("Vaqt chizig'i va konsolga qarang", 'Смотри на полосу времени и консоль', 'Watch the time strip and the console'));
tx(C, 's1.askDone', L3("setInterval o'zi to'xtamaydi — uni raqami bilan to'xtatamiz", 'setInterval сам не останавливается — его останавливаем по номеру', 'setInterval doesn’t stop by itself; we stop it by its number'));
tx(C, 's1.riddle', L3("Mana! setInterval o'zi hech qachon to'xtamaydi — u har soniyada funksiyani qayta-qayta ishga tushiraveradi. Uni biz to'xtatishimiz kerak.",
  'Вот! setInterval сам никогда не останавливается — он запускает функцию каждую секунду снова и снова. Остановить его должны мы.',
  'There! setInterval never stops by itself: it keeps running the function every second. We have to stop it.'));
tx(C, 's1.steps[0]', C.s1.riddle);
tx(C, 's1.steps[1]', L3("setInterval taymer raqamini beradi — uni id qutisiga soldik. Nolni ko'rsatgach, clearInterval shu raqam bilan taymerni to'xtatdi.", 'setInterval отдаёт номер таймера — мы положили его в коробку id. Когда показали ноль, clearInterval остановил таймер по этому номеру.', 'setInterval gives back a timer number, and we put it in the id box. After showing zero, clearInterval stopped the timer by that number.'));
tx(C, 's1.steps[2]', L3("Endi sahifa sanaydi: besh, to'rt, uch, ikki, bir, nol — va «Start!».", 'Теперь считает страница: пять, четыре, три, два, один, ноль — и «Старт!».', 'Now the page counts: five, four, three, two, one, zero, and “Go!”.'));
tx(C, 's1.help[0]', L3("Vaqt chizig'i, Xotiradagi raqam va taymerlar ro'yxatiga qarang.", 'Смотри на полосу времени, номер в «Памяти» и список таймеров.', 'Look at the time strip, the number in Memory and the timer list.'));
tx(C, 's1.help[1]', L3("setInterval to'xtatilguncha takrorlaydi. To'xtatish uchun uning raqami kerak — clearInterval ga beriladi.", 'setInterval повторяет, пока его не остановят. Чтобы остановить, нужен его номер — его отдают clearInterval.', 'setInterval repeats until it’s stopped. To stop it you need its number, which you give to clearInterval.'));
tx(C, 's1.help[2]', L3("Hayotda: metronom to'xtatmaguningizcha chiqillayveradi.", 'В жизни: метроном тикает, пока его не остановишь.', 'In real life: a metronome keeps ticking until you stop it.'));

// ── S2 · предсказание ──
tx(C, 's2.say', L3("Endi siz ayting: taymer qanday ishlaydi?", 'Теперь ты скажи: как сработает таймер?', 'Now you say: how will the timer behave?'));
tx(C, 's2.ask', L3("Taymer nima qilishini tanlang", 'Выбери, что сделает таймер', 'Pick what the timer will do'));
tx(C, 's2.rounds[0].ask', L3("Ikki soniyada necha marta ishlaydi?", 'Сколько раз он сработает за две секунды?', 'How many times will it fire in two seconds?'));
tx(C, 's2.rounds[1].ask', L3("Taymer to'xtaydimi?", 'Остановится ли таймер?', 'Will the timer stop?'));
tx(C, 's2.rounds[2].ask', L3("Taymer nima qiladi?", 'Что сделает таймер?', 'What will the timer do?'));
tx(C, 's2.rounds[0].right', L3("To'g'ri: to'rt marta!", 'Верно: четыре раза!', 'Right: four times!'));
tx(C, 's2.rounds[0].why', L3("Har yarim soniyada bir marta: 0,5 — 1 — 1,5 — 2 soniyada.", 'Раз в полсекунды: на 0,5, 1, 1,5 и 2 секунде.', 'Once every half second: at 0.5, 1, 1.5 and 2 seconds.'));
tx(C, 's2.rounds[0].no.two', L3("Yarim soniyada bir marta — bir soniyada ikki marta, ikki soniyada to'rt marta.", 'Раз в полсекунды — за секунду два раза, за две секунды четыре.', 'Once every half second: twice a second, four times in two seconds.'));
tx(C, 's2.rounds[0].no.one', L3("setInterval bir marta emas — takrorlaydi.", 'setInterval — не один раз, он повторяет.', 'setInterval isn’t just once; it repeats.'));
tx(C, 's2.rounds[0].no.inf', L3("Ikki soniyada — cheksiz emas, sanab bo'ladi.", 'За две секунды — не бесконечно, можно посчитать.', 'In two seconds it isn’t endless; you can count them.'));
tx(C, 's2.rounds[0].twin.why', L3("Har soniyada bir marta: ikki soniyada ikki marta.", 'Раз в секунду: за две секунды два раза.', 'Once every second: twice in two seconds.'));
tx(C, 's2.rounds[0].hints[0]', L3("Bir soniyada necha marta?", 'Сколько раз за секунду?', 'How many times a second?'));
tx(C, 's2.rounds[0].hints[1]', L3("Ikki soniyada-chi?", 'А за две секунды?', 'And in two seconds?'));
tx(C, 's2.rounds[1].right', L3("To'g'ri: to'xtamaydi!", 'Верно: не остановится!', 'Right: it won’t stop!'));
tx(C, 's2.rounds[1].why', L3("clearInterval ga funksiya nomi emas, taymer raqami beriladi.", 'clearInterval отдают не имя функции, а номер таймера.', 'You give clearInterval the timer number, not the function name.'));
tx(C, 's2.rounds[1].no.stops', L3("clearInterval taymer raqamini kutadi, funksiya nomini emas — taymer ishlayveradi.", 'clearInterval ждёт номер таймера, а не имя функции — таймер продолжает работать.', 'clearInterval wants the timer number, not the function name, so the timer keeps going.'));
tx(C, 's2.rounds[1].no.err', L3("Qizil xabar yo'q: clearInterval begona narsani shunchaki e'tiborsiz qoldiradi.", 'Красного нет: clearInterval просто не замечает чужое.', 'No red message: clearInterval just ignores something that isn’t a timer number.'));
tx(C, 's2.rounds[1].no.later', L3("Taymer umuman to'xtamaydi.", 'Таймер вообще не останавливается.', 'The timer doesn’t stop at all.'));
tx(C, 's2.rounds[1].twin.why', L3("Qo'shtirnoq ichida — matn, raqam emas: taymer to'xtamaydi.", 'В кавычках — текст, а не номер: таймер не останавливается.', 'In quotes it’s text, not a number, so the timer doesn’t stop.'));
tx(C, 's2.rounds[1].hints[0]', L3("clearInterval ga nima berilgan?", 'Что отдали clearInterval?', 'What was given to clearInterval?'));
tx(C, 's2.rounds[1].hints[1]', L3("Taymer raqami qaysi qutida?", 'В какой коробке номер таймера?', 'Which box holds the timer number?'));
tx(C, 's2.rounds[2].right', L3("To'g'ri: bir marta darrov, keyin hech narsa!", 'Верно: один раз сразу, потом ничего!', 'Right: once at once, then nothing!'));
tx(C, 's2.rounds[2].why', L3("Qavs funksiyani darrov ishga tushiradi, taymerga esa undefined qoladi.", 'Скобки запускают функцию сразу, а таймеру остаётся undefined.', 'The brackets run the function at once, and the timer is left with undefined.'));
tx(C, 's2.rounds[2].no.every', L3("Qavs bor — funksiya darrov bir marta ishladi, takrorlanadigan narsa qolmadi.", 'Есть скобки — функция сработала сразу один раз, повторять нечего.', 'There are brackets, so the function ran once at once, and nothing is left to repeat.'));
tx(C, 's2.rounds[2].no.err', L3("Qizil xabar yo'q: funksiya bor, u erta ishladi.", 'Красного нет: функция есть, она сработала рано.', 'No red message: the function exists; it ran early.'));
tx(C, 's2.rounds[2].no.none', L3("Bir marta baribir ishladi — darrov.", 'Один раз всё же сработала — сразу.', 'It did run once, right away.'));
tx(C, 's2.rounds[2].twin.why', L3("Qavs — yana darrov, taymer esa bo'sh.", 'Скобки — снова сразу, а таймер пустой.', 'Brackets again: it ran at once, and the timer is empty.'));
tx(C, 's2.rounds[2].hints[0]', L3("Funksiya nomidan keyin nima turibdi?", 'Что стоит после имени функции?', 'What comes after the function name?'));
tx(C, 's2.rounds[2].hints[1]', L3("Qavs bilan funksiya qachon ishlaydi?", 'Когда срабатывает функция со скобками?', 'When does a function with brackets run?'));
tx(C, 's2.twinNo', L3("Vaqt chizig'i va taymerlar ro'yxatiga qarang.", 'Посмотри на полосу времени и список таймеров.', 'Look at the time strip and the timer list.'));
tx(C, 's2.hint3', L3("Yonib turgan javobga qarang va unga qaysi buyruqlar olib kelishini toping.", 'Посмотри на подсвеченный ответ и найди, какие команды к нему приводят.', 'Look at the highlighted answer and find which commands lead to it.'));
tx(C, 's2.ok', L3("Takrorlanuvchi taymerni bilasiz!", 'Ты знаешь повторяющийся таймер!', 'You know the repeating timer!'));
