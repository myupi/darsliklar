// Тексты Урока 36, часть 1: подписи, страницы, OUT, H2, S1, S2 (docs/resheniya-js/urok-36: 03 > 02 разд. 5 > 4 > 3 > 01 с П9–П13; тексты — из 02 раздел 3). Подписи экранов и поля ask / askDone — добавлены исполнителем.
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
tx(UI, 'pickTable', L3('Harakatlar jadvali', 'Таблица действий', 'Actions table'));
tx(UI, 'didWhat', L3('Nima qilindi', 'Что сделали', 'What was done'));
tx(UI, 'hiddenRows', L3('Boshqa sahifa', 'Другая страница', 'Another page'));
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
tx(UI, 'next', L3("Massivdan yangi massiv: map", 'Преобразование массива: map', 'Transforming an array: map'));
tx(UI, 'checkTable', L3('Tekshiruv', 'Проверка', 'Check'));
tx(UI, 'itemCol', L3('Element', 'Элемент', 'Element'));
tx(UI, 'ansCol', L3('Javob', 'Ответ', 'Answer'));
tx(UI, 'found', L3('topildi', 'найдено', 'found'));
tx(UI, 'hiddenRows', L3("Boshqa ma'lumot", 'Другие данные', 'Other data'));
tx(UI, 'didWhat', L3('Nima chiqdi', 'Что вышло', 'What came out'));
tx(UI, 'pickTable', L3('Tekshiruvlar jadvali', 'Таблица проверок', 'Checks table'));
tx(UI, 'tablePre', L3('Chiqdi', 'Вышло', 'Result'));
tx(UI, 'taken', L3('olindi', 'взято', 'taken'));
tx(UI, 'same', L3("o'zgarmadi", 'не изменился', 'unchanged'));
tx(UI, 'result', L3('natija', 'результат', 'result'));
tx(OUT, 'tourH1', L3('Kodi Run lavkasi', 'Лавка Kodi Run', 'Kodi Run shop'));
tx(OUT, 'olma', L3('olma', 'яблоко', 'apple'));
tx(OUT, 'qalqon', L3('qalqon', 'щит', 'shield'));
tx(OUT, 'kalit', L3('kalit', 'ключ', 'key'));
tx(OUT, 'qilich', L3('qilich', 'меч', 'sword'));
tx(OUT, 'non', L3('non', 'хлеб', 'bread'));
tx(OUT, 'madina', L3('Madina', 'Маша', 'Mia'));
tx(OUT, 'vali', L3('Vali', 'Ваня', 'Ben'));
tx(OUT, 'sardor', L3('Sardor', 'Саша', 'Sam'));
tx(OUT, 'ali', L3('Ali', 'Аня', 'Amy'));
tx(OUT, 'kodi', L3('Kodi', 'Коди', 'Kodi'));
tx(OUT, 'noFree', L3("Tekin narsa yo'q", 'Бесплатных вещей нет', 'No free things'));
tx(OUT, 'nothing', L3("Hech narsa yo'q", 'Ничего нет', 'Nothing here'));
tx(OUT, 'noMedal', L3("Hali medal yo'q", 'Медалей пока нет', 'No medals yet'));
tx(OUT, 'remove', L3('Chiqarish', 'Убрать', 'Remove'));
tx(OUT, 'noRich', L3("Boy o'yinchi yo'q", 'Богатых игроков нет', 'No rich players'));
tx(OUT, 'strongTitle', L3('Kuchlilar', 'Сильные', 'The strong ones'));
tx(OUT, 'heroesH1', OUT.strongTitle);
tx(OUT, 'teamH1', L3('Jamoa', 'Команда', 'Team'));
tx(OUT, 'shopH1', OUT.tourH1);
tx(OUT, 'contestH1', L3('Musobaqa', 'Соревнование', 'Contest'));
tx(OUT, 'runH1', L3('Kodi Run', 'Kodi Run', 'Kodi Run'));
tx(OUT, 'namePh', L3('Ism', 'Имя', 'Name'));
// ── Подписи экранов (добавлены исполнителем) ──
[['h2', L3("Lavkada nechta narsa?", 'Сколько вещей в лавке?', 'How many things in the shop?')], ['s1', L3('Moslarni kuzating', 'Следи за отбором', 'Watch the picking')], ['s2', L3('Nima beradi?', 'Что отдаст?', 'What will it give?')],
  ['s3', L3("Boylarni ajratamiz", 'Отбираем богатых', 'Pick the rich')], ['s4', L3("Ajratilganlar bilan", 'С отобранными', 'With the picked ones')], ['s5', L3('Kuchlilar', 'Сильные', 'The strong ones')],
  ['s6', L3('Topib tuzating', 'Найди и почини', 'Find and fix')], ['s7', L3("O'z ajratishingiz", 'Твой отбор', 'Your own filter')], ['e2', L3('Xulosa', 'Итог', 'Summary')]].forEach((x) => tx(C, x[0] + '.eyebrow', x[1]));

// ── H2 · мост E1 Урока 35 — первая фраза дословно ──
tx(C, 'h2.say[0]', L3("Mos kelganlarning hammasini qanday yig'ib olamiz? Men filter degan buyruqni sinab ko'rdim. Lavkada faqat arzon narsalar qolsin, dedim. Endi lavkada nechta narsa bor? Nima deb o'ylaysiz?",
  'Как собрать все подходящие? Я попробовал команду filter. Решил: пусть в лавке останутся только дешёвые вещи. Сколько теперь вещей в лавке? Как думаешь?',
  'How do we collect all the ones that match? I tried a command called filter. I wanted only the cheap things left in the shop. How many things are in the shop now? What do you think?'));
tx(C, 'h2.ask', L3("Konsolga nima chiqishini tanlang", 'Выбери, что появится в консоли', 'Pick what the console will show'));
tx(C, 'h2.right', L3("Topdingiz: hamon uchta.", 'Верно: по-прежнему три.', 'Right: still three.'));
tx(C, 'h2.wrong', L3("Lavkada hamon uchta narsa.", 'В лавке всё ещё три вещи.', 'The shop still has three things.'));
tx(C, 'h2.say[1]', L3("Uchta! Lavka o'zgarmadi. Demak, filter hech narsa qilmas ekan — bekorga yozibman.",
  'Три! Лавка не изменилась. Значит, filter ничего не делает — зря я его написал.',
  'Three! The shop didn’t change. So filter does nothing; I wrote it for nothing.'));
tx(C, 'h2.askDone', L3("Topishmoq: filter hech narsa qilmaydimi?", 'Загадка: filter ничего не делает?', 'Riddle: does filter do nothing?'));

// ── S1 · показ ──
tx(C, 's1.say', L3("Keling, filter nima qilganini ko'ramiz. Xotiradagi qutilarni kuzating.", 'Посмотрим, что сделал filter. Следи за коробками в «Памяти».', 'Let’s see what filter did. Watch the boxes in Memory.'));
tx(C, 's1.ask', L3("Xotiradagi qutilarga qarang", 'Смотри на коробки в «Памяти»', 'Watch the boxes in Memory'));
tx(C, 's1.askDone', L3("filter yangi massiv beradi", 'filter отдаёт новый массив', 'filter gives back a new array'));
tx(C, 's1.steps[0]', L3("filter — inglizcha «elak» degani. U ham tekshiruvchi funksiyadan so'raydi, lekin to'xtamaydi: har bir narsani tekshirib chiqadi.",
  'filter — по-английски «сито». Он тоже спрашивает функцию-проверку, но не останавливается: проверяет каждую вещь.',
  'filter means a sieve. It also asks the check function, but it doesn’t stop: it checks every thing.'));
tx(C, 's1.riddle', L3("Ana gap qayerda! filter ishlagan: har bir narsadan so'radi, moslarini yangi massivga yig'di. Lavkaga esa tegmaydi. Men o'sha yangi massivni hech qayerga saqlamagan ekanman.",
  'Вот оно что! filter работал: спросил каждую вещь и сложил подходящие в новый массив. А лавку он не трогает. Я просто никуда не сохранил этот новый массив.',
  'So that’s it! filter did work: it asked every thing and gathered the matches into a new array. It doesn’t touch the shop. I just never saved that new array anywhere.'));
tx(C, 's1.steps[1]', L3("Endi bepul narsalarni yig'amiz. Hech kim mos kelmadi — bo'sh massiv, uzunligi nolga teng. find bunday paytda undefined bergan edi.",
  'Теперь собираем бесплатные вещи. Никто не подошёл — пустой массив, длина ноль. find в таком случае давал undefined.',
  'Now we gather the free things. Nobody fits: an empty array, length zero. In that case find gave undefined.'));
tx(C, 's1.steps[2]', L3("find bitta narsa beradi. filter esa massiv beradi — hatto bittasi mos kelsa ham. Massivda name yo'q: oldin indeks, keyin name.",
  'find отдаёт одну вещь. А filter — массив, даже если подошла одна. У массива нет name: сначала индекс, потом name.',
  'find gives back one thing. filter gives back an array, even if only one fits. An array has no name: first the index, then name.'));
tx(C, 's1.steps[4]', C.s1.riddle);
tx(C, 's1.help[0]', L3("Xotiradagi shop va arzon qutilarini solishtiring.", 'Сравни коробки shop и arzon в «Памяти».', 'Compare the shop and arzon boxes in Memory.'));
tx(C, 's1.help[1]', L3("filter har bir narsadan so'raydi va moslarini yangi massivga soladi. Eskisi o'zgarmaydi — shuning uchun natijani qutiga qo'yish kerak.", 'filter спрашивает каждую вещь и складывает подходящие в новый массив. Старый не меняется — поэтому результат надо положить в коробку.', 'filter asks every thing and puts the matches in a new array. The old one doesn’t change, so the result has to go in a box.'));
tx(C, 's1.help[2]', L3("Hayotda: savatdan pishgan olmalarni yangi idishga terasiz. Savat qanday bo'lsa, shunday qoladi, pishganlari esa idishda.", 'В жизни: выбираешь из корзины спелые яблоки в новую миску. Корзина какой была, такой и осталась, а спелые — в миске.', 'In real life: you pick the ripe apples out of a basket into a new bowl. The basket stays as it was, and the ripe ones are in the bowl.'));

// ── S2 · что выведет консоль ──
tx(C, 's2.say', L3("Endi siz ayting: filter nima beradi?", 'Теперь ты скажи: что отдаст filter?', 'Now you say: what will filter give back?'));
tx(C, 's2.ask', L3("Konsol nima chiqarishini tanlang", 'Выбери, что выведет консоль', 'Pick what the console will show'));
tx(C, 's2.rounds[0].right', L3("Aynan shunday: ikkita!", 'Верно: двое!', 'Right: two!'));
tx(C, 's2.rounds[0].no.findLike', L3("Bitta — bu find. filter true degan hammasini oladi.", 'Один — это find. filter берёт всех, о ком услышал true.', 'One is find. filter takes everyone it heard true about.'));
tx(C, 's2.rounds[0].no.all', L3("To'rtta — butun jamoa. Hammasi ham mos kelmadi.", 'Четыре — вся команда. Подошли не все.', 'Four is the whole team. Not all of them fit.'));
tx(C, 's2.rounds[0].no.ans', L3("filter funksiyaning javobini emas, massivni beradi.", 'filter отдаёт массив, а не ответ функции.', 'filter gives back an array, not the function’s answer.'));
tx(C, 's2.rounds[0].hints[0]', L3("Jadvalda nechta qator «olindi» bo'ldi?", 'Сколько строк в таблице «взято»?', 'How many rows in the table say “taken”?'));
tx(C, 's2.rounds[0].hints[1]', L3("filter birinchisida to'xtaydimi yoki hammasidan so'raydimi?", 'filter останавливается на первом или спрашивает всех?', 'Does filter stop at the first one or ask everyone?'));
tx(C, 's2.rounds[0].twin.why', L3("Bu safar uchta o'yinchi true dedi — yangi massivda uchta.", 'В этот раз true сказали трое — в новом массиве трое.', 'This time three players said true, so the new array has three.'));
tx(C, 's2.rounds[1].right', L3("To'g'ri: to'rtta!", 'Верно: четыре!', 'Right: four!'));
tx(C, 's2.rounds[1].no.cut', L3("filter team ga tegmaydi — unda hamon hamma bor.", 'team filter не трогает — в нём по-прежнему все.', 'filter doesn’t touch team; everyone is still in it.'));
tx(C, 's2.rounds[1].no.zero', L3("Nol — bo'sh massivniki. team esa o'zgarmadi.", 'Ноль — у пустого массива. А team не изменился.', 'Zero is for an empty array. team didn’t change.'));
tx(C, 's2.rounds[1].no.err', L3("Qizil xabar yo'q: team joyida turibdi.", 'Красного нет: team на месте.', 'No red message: team is right there.'));
tx(C, 's2.rounds[1].why', L3("Yangi massiv alohida qutida turadi, eskisi esa butun qoladi.", 'Новый массив лежит в отдельной коробке, а старый остаётся целым.', 'The new array sits in a separate box, and the old one stays whole.'));
tx(C, 's2.rounds[1].hints[0]', L3("filter team massivini o'zgartiradimi yoki yangisini beradimi?", 'filter меняет массив team или отдаёт новый?', 'Does filter change the team array or give back a new one?'));
tx(C, 's2.rounds[1].hints[1]', L3("Xotiradagi team qutisiga qarang: unda nechta element qoldi?", 'Посмотри в «Памяти» на коробку team: сколько в ней элементов?', 'Look at the team box in Memory: how many elements are in it?'));
tx(C, 's2.rounds[1].twin.why', L3("filter hech narsa topmadi, lekin lavkaga baribir tegmadi.", 'filter ничего не нашёл, но лавку всё равно не тронул.', 'filter found nothing, but it still didn’t touch the shop.'));
tx(C, 's2.rounds[2].right', L3("Shunday: undefined!", 'Верно: undefined!', 'Right: undefined!'));
tx(C, 's2.rounds[2].no.findLike', L3("Ism find bergan narsada bo'lardi. Massivda name yo'q.", 'Имя было бы у того, что отдал find. У массива нет name.', 'A name would be on what find gave back. An array has no name.'));
tx(C, 's2.rounds[2].no.err', L3("Qizil xabar yo'q: massivda bunday xususiyat shunchaki yo'q — undefined.", 'Красного нет: у массива просто нет такого свойства — undefined.', 'No red message: the array just doesn’t have that property, so it’s undefined.'));
tx(C, 's2.rounds[2].no.names', L3("filter ismlarni yig'maydi — narsalarni butunligicha beradi.", 'filter не собирает имена — он отдаёт вещи целиком.', 'filter doesn’t collect names; it gives back whole things.'));
tx(C, 's2.rounds[2].why', L3("Massivda name yo'q: oldin indeks, keyin name.", 'У массива нет name: сначала индекс, потом name.', 'An array has no name: first the index, then name.'));
tx(C, 's2.rounds[2].hints[0]', L3("b — bitta narsami yoki massivmi? Massivda name bormi?", 'b — одна вещь или массив? Есть ли у массива name?', 'Is b one thing or an array? Does an array have a name?'));
tx(C, 's2.rounds[2].hints[1]', L3("Xotiradagi b qutisiga qarang: unda nima turibdi?", 'Посмотри в «Памяти» на коробку b: что в ней лежит?', 'Look at the b box in Memory: what’s in it?'));
tx(C, 's2.rounds[2].twin.why', L3("Indeks bilan oldin narsani oldik, keyin uning nomini.", 'По индексу сначала взяли вещь, потом её имя.', 'With the index we took the thing first, then its name.'));
tx(C, 's2.twinNo', L3("Tekshiruv jadvali va Xotiraga qarang.", 'Посмотри в «Проверку» и «Память».', 'Look at the Check table and Memory.'));
tx(C, 's2.hint3', L3("Yonib turgan bashoratga qarang va unga kodning qaysi qatori olib kelishini toping.", 'Посмотри на подсвеченное предсказание и найди, какая строка кода к нему ведёт.', 'Look at the highlighted prediction and find which code line leads to it.'));
tx(C, 's2.ok', L3("Endi filter nima berishini bilasiz!", 'Теперь ты знаешь, что отдаёт filter!', 'Now you know what filter gives back!'));
