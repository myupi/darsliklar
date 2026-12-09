// Тексты Урока 37, часть 1: подписи, страницы, OUT, H2, S1, S2 (docs/resheniya-js/urok-37: 03 > 02 разд. 5 > 4 > 3 > 01; тексты — из 02 раздел 3). Подписи экранов, поля ask / askDone и тексты, которых нет в 02 (right, why, fixNo, msgOk), — добавлены исполнителем.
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
tx(UI, 'next', L3("Shablon stringlar", 'Шаблонные строки', 'Template strings'));
tx(UI, 'checkTable', L3('Tekshiruv', 'Проверка', 'Check'));
tx(UI, 'itemCol', L3('Element', 'Элемент', 'Element'));
tx(UI, 'ansCol', L3('Javob', 'Ответ', 'Answer'));
tx(UI, 'hiddenRows', L3("Boshqa ma'lumot", 'Другие данные', 'Other data'));
tx(UI, 'didWhat', L3('Nima chiqdi', 'Что вышло', 'What came out'));
tx(UI, 'pickTable', L3('Tekshiruvlar jadvali', 'Таблица проверок', 'Checks table'));
tx(UI, 'same', L3("o'zgarmadi", 'не изменился', 'unchanged'));
tx(UI, 'result', L3('natija', 'результат', 'result'));
tx(UI, 'newArr', L3('yangi massiv', 'новый массив', 'new array'));
tx(OUT, 'tourH1', L3('Kodi Run lavkasi', 'Лавка Kodi Run', 'Kodi Run shop'));
tx(OUT, 'boardH1', L3('Tablo', 'Табло', 'Scoreboard'));
tx(OUT, 'shopH1', OUT.tourH1);
tx(OUT, 'madina', L3('Madina', 'Маша', 'Mia'));
tx(OUT, 'vali', L3('Vali', 'Ваня', 'Ben'));
tx(OUT, 'sardor', L3('Sardor', 'Саша', 'Sam'));
tx(OUT, 'ali', L3('Ali', 'Аня', 'Amy'));
tx(OUT, 'kodi', L3('Kodi', 'Коди', 'Kodi'));
tx(OUT, 'h1', L3('Ali', 'Аня', 'Ali'));
tx(OUT, 'h2', L3('Bek', 'Боря', 'Ben'));
tx(OUT, 'h3', L3('Zuhra', 'Зоя', 'Zoe'));
tx(OUT, 'h4', L3('Pixel', 'Пиксель', 'Pixel'));
tx(OUT, 'som', L3("so'm", 'сум', 'coins'));
// ── Подписи экранов ──
[['h2', L3("Map nima beradi?", 'Что даст map?', 'What will map give?')], ['s1', L3("Har bir o'rinda — javob", 'На месте каждого — ответ', 'In each place, an answer')], ['s2', L3('Nima beradi?', 'Что отдаст?', 'What will it give?')],
  ['s3', L3("Tablo yasaymiz", 'Делаем табло', 'Making a scoreboard')], ['s4', L3("Yangi massiv bilan", 'С новым массивом', 'With the new array')], ['s5', L3('Qahramonlar tablosi', 'Табло героев', 'Hero scoreboard')],
  ['s6', L3('Topib tuzating', 'Найди и почини', 'Find and fix')], ['s7', L3("Sizning tabloingiz", 'Твоё табло', 'Your scoreboard')], ['e2', L3('Xulosa', 'Итог', 'Summary')]].forEach((x) => tx(C, x[0] + '.eyebrow', x[1]));

// ── H2 · мост E2 Урока 36 — первая фраза дословно ──
tx(C, 'h2.say[0]', L3("Massivdan yangi ma'lumotni qanday olamiz? Har biridan yangisini yasaydigan buyruq bor — map. Men unga boylarni tekshiradigan funksiyani berdim. Konsolga nima chiqadi? Qaysi javobni tanlaysiz?",
  'Как получить из массива новые данные? Есть команда, которая из каждого делает новое, — map. Я дал ей функцию, которая проверяет богатых. Что появится в консоли? Какой ответ выберешь?',
  'How do we get new data out of an array? There’s a command that makes something new from each one: map. I gave it the function that checks for rich players. What shows up in the console? Which answer do you pick?'));
tx(C, 'h2.ask', L3("Konsolga nima chiqishini tanlang", 'Выбери, что появится в консоли', 'Pick what the console will show'));
tx(C, 'h2.right', L3("Topdingiz: to'rtta true va false.", 'Верно: четыре true и false.', 'Right: four trues and falses.'));
tx(C, 'h2.wrong', L3("Konsolda to'rtta javob: true va false.", 'В консоли четыре ответа: true и false.', 'The console shows four answers: true and false.'));
tx(C, 'h2.say[1]', L3("Boylar o'rniga true va false chiqdi! Men map ham filter kabi tanlaydi, deb o'ylagandim.", 'Вместо богатых — true и false! А я думал, map выбирает, как filter.', 'Instead of the rich players, it’s true and false! I thought map picks, like filter.'));
tx(C, 'h2.askDone', L3("Topishmoq: map ham tanlaydimi?", 'Загадка: map тоже выбирает?', 'Riddle: does map pick too?'));

// ── S1 · показ ──
tx(C, 's1.say', L3("Keling, map nima qilganini jadvalda ko'ramiz.", 'Посмотрим в таблице, что сделал map.', 'Let’s see in the table what map did.'));
tx(C, 's1.ask', L3("Jadval va Xotiraga qarang", 'Смотри на таблицу и «Память»', 'Watch the table and Memory'));
tx(C, 's1.askDone', L3("map yangi massiv beradi", 'map отдаёт новый массив', 'map gives back a new array'));
tx(C, 's1.riddle', L3("Mana gap nimada! map hech kimni tanlamaydi. U har bir o'yinchini funksiyaga beradi va uning o'rniga javobni qo'yadi. Funksiya true yoki false aytdi — yangi massivda ham shular. O'yinchi to'rtta — javob ham to'rtta.",
  'Вот в чём дело! map никого не выбирает. Он отдаёт каждого игрока функции и ставит на его место ответ. Функция сказала true или false — в новом массиве они и есть. Игроков четыре — ответов тоже четыре.',
  'That’s it! map doesn’t pick anyone. It gives each player to the function and puts the answer in that player’s place. The function said true or false, so that’s what the new array holds. Four players, four answers.'));
tx(C, 's1.steps[0]', L3("Endi funksiya o'yinchining ismini qaytaradi. map har biridan ism yasadi: to'rtta ism. team massivi esa joyida.", 'Теперь функция возвращает имя игрока. map сделал из каждого имя: четыре имени. А team на месте.', 'Now the function returns the player’s name. map made a name from each: four names. And team is still there.'));
tx(C, 's1.steps[1]', L3("Chegirma! Har bir narx ikki baravar. Yangi massivda yangi narxlar, eskisi o'zgarmadi.", 'Распродажа! Каждая цена вдвое. В новом массиве новые цены, старый не изменился.', 'A sale! Every price doubled. The new array has new prices; the old one didn’t change.'));
tx(C, 's1.steps[2]', C.s1.riddle);
tx(C, 's1.help[0]', L3("Ikki qutini va jadvalni solishtiring: nechta qator, nechta katak?", 'Сравни две коробки и таблицу: сколько строк, сколько ячеек?', 'Compare the two boxes and the table: how many rows, how many cells?'));
tx(C, 's1.help[1]', L3("map yangi massiv beradi: uzunligi o'sha-o'sha, har bir o'rinda — funksiyaning javobi. Eskisi o'zgarmaydi.", 'map отдаёт новый массив: длина та же, на каждом месте — ответ функции. Старый не меняется.', 'map gives a new array: same length, and in each place the function’s answer. The old one doesn’t change.'));
tx(C, 's1.help[2]', L3("Hayotda: tarjimon har bir so'zga bitta so'z topadi. So'zlar soni o'sha-o'sha, faqat har biri yangi.", 'В жизни: переводчик на каждое слово подбирает слово. Слов столько же, только каждое новое.', 'In real life: a translator finds a word for each word. Same number of words, just each one new.'));

// ── S2 · что выведет консоль ──
tx(C, 's2.say', L3("Endi siz ayting: map nima beradi?", 'Теперь ты скажи: что отдаст map?', 'Now you say: what will map give back?'));
tx(C, 's2.ask', L3("Konsol nima chiqarishini tanlang", 'Выбери, что выведет консоль', 'Pick what the console will show'));
tx(C, 's2.rounds[0].right', L3("To'g'ri: to'rtta!", 'Верно: четыре!', 'Right: four!'));
tx(C, 's2.rounds[0].no.picked', L3("Ikkita — bu filter bo'lardi. map hech kimni tashlab ketmaydi.", 'Два — это был бы filter. map никого не пропускает.', 'Two would be filter. map doesn’t leave anyone out.'));
tx(C, 's2.rounds[0].no.one', L3("Bitta — bu find. map hammasidan so'raydi.", 'Один — это find. map спрашивает всех.', 'One is find. map asks everyone.'));
tx(C, 's2.rounds[0].no.und', L3("map massiv beradi, massivda esa length bor.", 'map отдаёт массив, а у массива есть length.', 'map gives an array, and an array has length.'));
tx(C, 's2.rounds[0].hints[0]', L3("Jadvalda nechta qator bor?", 'Сколько строк в таблице?', 'How many rows are in the table?'));
tx(C, 's2.rounds[0].hints[1]', L3("map kimnidir tashlab ketadimi?", 'map кого-нибудь пропускает?', 'Does map leave anyone out?'));
tx(C, 's2.rounds[0].twin.why', L3("Massivda beshta element — yangisida ham beshta.", 'В массиве пять элементов — в новом тоже пять.', 'Five elements in the array, so five in the new one.'));
tx(C, 's2.rounds[1].right', L3("To'g'ri: prices joyida!", 'Верно: prices на месте!', 'Right: prices is untouched!'));
tx(C, 's2.rounds[1].no.doubled', L3("Yangi narxlar sale massivida. prices massiviga map tegmaydi.", 'Новые цены — в sale. prices map не трогает.', 'The new prices are in sale. map doesn’t touch prices.'));
tx(C, 's2.rounds[1].no.empty', L3("map hech narsani o'chirmaydi.", 'map ничего не стирает.', 'map doesn’t erase anything.'));
tx(C, 's2.rounds[1].no.err', L3("Qizil xabar yo'q: prices joyida.", 'Красного нет: prices на месте.', 'No red message: prices is right there.'));
tx(C, 's2.rounds[1].why', L3("map yangi massiv beradi, eskisini esa o'zgartirmaydi.", 'map отдаёт новый массив, а старый не меняет.', 'map gives back a new array and doesn’t change the old one.'));
tx(C, 's2.rounds[1].hints[0]', L3("Yangi narxlar qaysi qutida?", 'В какой коробке новые цены?', 'Which box holds the new prices?'));
tx(C, 's2.rounds[1].hints[1]', L3("map eski massivni o'zgartiradimi?", 'map меняет старый массив?', 'Does map change the old array?'));
tx(C, 's2.rounds[1].twin.why', L3("map ismlarni yangi massivga yig'di, team massividagi o'yinchilar o'sha-o'sha.", 'map собрал имена в новый массив, игроки в team те же.', 'map gathered the names into a new array; the players in team are the same.'));
tx(C, 's2.rounds[2].right', L3("To'g'ri: uchta undefined!", 'Верно: три undefined!', 'Right: three undefineds!'));
tx(C, 's2.rounds[2].no.doubled', L3("Funksiyada return yo'q — u hisoblaydi, lekin javob bermaydi.", 'В функции нет return — она считает, но не отвечает.', 'The function has no return: it calculates but doesn’t answer.'));
tx(C, 's2.rounds[2].no.empty', L3("Bo'sh emas: o'rinlar uchta, lekin har birida undefined.", 'Не пустой: мест три, но на каждом undefined.', 'Not empty: three places, but each holds undefined.'));
tx(C, 's2.rounds[2].no.err', L3("Qizil xabar yo'q: javobsiz funksiya undefined beradi.", 'Красного нет: функция без ответа даёт undefined.', 'No red message: a function with no answer gives undefined.'));
tx(C, 's2.rounds[2].why', L3("Funksiya javob bermasa, map har bir o'rinda undefined qo'yadi.", 'Если функция не отвечает, map ставит на каждое место undefined.', 'If the function doesn’t answer, map puts undefined in every place.'));
tx(C, 's2.rounds[2].hints[0]', L3("Funksiya nimani qaytaryapti?", 'Что функция возвращает?', 'What does the function return?'));
tx(C, 's2.rounds[2].hints[1]', L3("Javobsiz funksiya nima beradi?", 'Что даёт функция без ответа?', 'What does a function with no answer give?'));
tx(C, 's2.rounds[2].twin.why', L3("console.log ko'rsatadi, lekin javob bermaydi — massivda undefined.", 'console.log показывает, но не отвечает — в массиве undefined.', 'console.log shows, but doesn’t answer, so the array holds undefined.'));
tx(C, 's2.twinNo', L3("Jadval va Xotiraga qarang.", 'Посмотри на таблицу и «Память».', 'Look at the table and Memory.'));
tx(C, 's2.hint3', L3("Yonib turgan bashoratga qarang va unga kodning qaysi qatori olib kelishini toping.", 'Посмотри на подсвеченное предсказание и найди, какая строка кода к нему ведёт.', 'Look at the highlighted prediction and find which code line leads to it.'));
tx(C, 's2.ok', L3("map nima berishini endi bilasiz!", 'Теперь ты знаешь, что отдаёт map!', 'Now you know what map gives back!'));
