// Тексты Урока 40: подписи, страницы, OUT, H2, S1, S2 (docs/resheniya-js/urok-40: 03 > 02 разд. 5 > 4 > 3 > 01; тексты — из 02 раздел 3; ключи, которых там нет, дописаны по образцу Урока 39). Общие подписи интерфейса — как в Уроке 39.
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
tx(UI, 'next', L3("Taymer: setTimeout", 'Таймер setTimeout', 'The setTimeout timer'));
tx(UI, 'hiddenRows', L3("Boshqa ma'lumot", 'Другие данные', 'Other data'));
tx(UI, 'didWhat', L3('Nima chiqdi', 'Что вышло', 'What came out'));
tx(UI, 'pickTable', L3('Tekshiruvlar jadvali', 'Таблица проверок', 'Checks table'));
tx(UI, 'rolls', L3('100 marta', '100 раз', '100 times'));
tx(UI, 'minMax', L3("eng kichigi {a} · eng kattasi {b}", 'самое маленькое {a} · самое большое {b}', 'smallest {a} · largest {b}'));
tx(UI, 'never', L3("{n} — hech chiqmadi", '{n} — ни разу', '{n}: never'));
tx(UI, 'fracs', L3('kasr sonlar', 'дробные числа', 'fractions'));
tx(UI, 'always', L3('doim {n}', 'всегда {n}', 'always {n}'));
tx(UI, 'orWord', L3('yoki', 'или', 'or'));
tx(UI, 'nanLbl', L3('NaN — «son emas»', 'NaN — «не число»', 'NaN: “not a number”'));
tx(UI, 'errLbl', L3('qizil xabar', 'красное сообщение', 'red message'));
tx(UI, 'strHero', L3('qahramon', 'герой', 'hero'));
// ── Страницы и вывод ──
tx(OUT, 'tourH1', L3('Kodi Run', 'Kodi Run', 'Kodi Run'));
tx(OUT, 'h1', L3('Ali', 'Аня', 'Ali'));
tx(OUT, 'h2', L3('Bek', 'Боря', 'Ben'));
tx(OUT, 'h3', L3('Zuhra', 'Зоя', 'Zoe'));
tx(OUT, 'h4', L3('Pixel', 'Пиксель', 'Pixel'));
tx(OUT, 'gold', L3("Oltin sandiq!", 'Золотой сундук!', 'Golden chest!'));
tx(OUT, 'plain', L3("Oddiy sandiq", 'Обычный сундук', 'Plain chest'));
tx(OUT, 'rps0', L3("Tosh", 'Камень', 'Rock'));
tx(OUT, 'rps1', L3("Qaychi", 'Ножницы', 'Scissors'));
tx(OUT, 'rps2', L3("Qog'oz", 'Бумага', 'Paper'));
tx(OUT, 'res0', L3("Durrang", 'Ничья', 'Draw'));
tx(OUT, 'res1', L3("Siz yutdingiz", 'Победа твоя!', 'You win'));
tx(OUT, 'res2', L3("Kodi yutdi", 'Коди победил', 'Kodi wins'));
tx(OUT, 'fort0', L3("Ha", 'Да', 'Yes'));
tx(OUT, 'fort1', L3("Yo'q", 'Нет', 'No'));
tx(OUT, 'fort2', L3("Balki", 'Может быть', 'Maybe'));
tx(OUT, 'fort3', L3("Keyinroq so'rang", 'Спроси позже', 'Ask later'));
tx(OUT, 'starts', L3("Birinchi bo'lib {n} boshlaydi!", 'Первым начинает {n}!', '{n} goes first!'));
tx(OUT, 'whoH1', L3("Kim boshlaydi?", 'Кто начинает?', 'Who goes first?'));
tx(OUT, 'whoB', L3('Tanlash', 'Выбрать', 'Pick'));
tx(OUT, 'rpsH1', L3("Tosh, qaychi, qog'oz", 'Камень, ножницы, бумага', 'Rock, paper, scissors'));
tx(OUT, 'rpsB', L3('Tosh', 'Камень', 'Rock'));
tx(OUT, 'chestH1', L3('Sandiq', 'Сундук', 'Chest'));
tx(OUT, 'openB', L3('Ochish', 'Открыть', 'Open'));
tx(OUT, 'colorH1', L3("Rang o'yini", 'Игра цветов', 'Color game'));
tx(OUT, 'boxT', L3('Rang', 'Цвет', 'Color'));
tx(OUT, 'playB', L3("O'ynash", 'Играть', 'Play'));
tx(OUT, 'fortH1', L3('Bashorat', 'Предсказание', 'Fortune'));
tx(OUT, 'askB', L3("So'rash", 'Спросить', 'Ask'));
// ── Подписи экранов ──
[['h2', L3("Kim chiqadi?", 'Кто выпадет?', 'Who comes up?')], ['s1', L3("Indekslar — yuz marta", 'Индексы — сто раз', 'Indexes, a hundred times')], ['s2', L3('Nimalar chiqadi?', 'Что выпадет?', 'What comes up?')],
  ['s3', L3("Rang o'yinini yasaymiz", 'Делаем игру цветов', 'Making the color game')], ['s4', L3("Tasodifdan o'yin", 'Игры из случайности', 'Games from chance')], ['s5', L3("Rang o'yini", 'Игра цветов', 'The color game')],
  ['s6', L3('Topib tuzating', 'Найди и почини', 'Find and fix')], ['s7', L3("Sizning mini-o'yiningiz", 'Твоя мини-игра', 'Your mini-game')], ['e2', L3('Xulosa', 'Итог', 'Summary')]
].forEach((x) => tx(C, x[0] + '.eyebrow', x[1]));

// ── H2 · «Как у кубика?» ──
tx(C, 'h2.say[0]', L3("Son emas, rang yoki qahramonni tasodifan tanlab bo'ladimi? Kubikdagi formulani massivga moslab ko'rdim: oltining o'rniga massiv uzunligi, oxirida — yana bitta qo'shdim. Konsolda kimlar chiqishi mumkin?",
  'А можно случайно выбрать не число, а цвет или героя? Я подогнал формулу кубика под массив: вместо шести — длина массива, а в конце — снова плюс один. Кто может появиться в консоли?',
  'Can we randomly pick not a number, but a color or a hero? I fitted the die formula to the array: the array’s length instead of six, and plus one at the end again. Who can show up in the console?'));
tx(C, 'h2.ask', L3("Konsolda kim chiqishini tanlang", 'Выбери, кто появится в консоли', 'Pick who will show up in the console'));
tx(C, 'h2.right', L3("Topdingiz: Bek, Zuhra yoki undefined.", 'Верно: Боря, Зоя или undefined.', 'Right: Ben, Zoe or undefined.'));
tx(C, 'h2.wrong', L3("Chiqishi mumkin: Bek, Zuhra yoki undefined.", 'Могут появиться: Боря, Зоя или undefined.', 'What can show up: Ben, Zoe or undefined.'));
tx(C, 'h2.say[1]', L3("Undefined chiqdi! Ali esa bir marta ham chiqmadi. Kubikda hammasi zo'r edi-ku!", 'Вышло undefined! А Аня ни разу не выпала. У кубика же всё было отлично!', 'undefined came out! And Ali never came up once. It all worked fine with the die!'));
tx(C, 'h2.askDone', L3("Topishmoq: massivda ham bitta qo'shish kerakmi?", 'Загадка: у массива тоже нужен плюс один?', 'Riddle: does an array need plus one too?'));

// ── S1 · показ: индексы сто раз ──
tx(C, 's1.say', L3("Keling, indekslarni yuz marta tashlab ko'ramiz.", 'Бросим индексы сто раз.', 'Let’s roll the indexes a hundred times.'));
tx(C, 's1.ask', L3("Konsolga va yuz martalik chiziqqa qarang", 'Смотри на консоль и на полосу «100 раз»', 'Watch the console and the “100 times” strip'));
tx(C, 's1.askDone', L3("Yuz marta tashladik — endi indekslar qayerga tushishi ko'rinib turibdi", 'Бросили сто раз — видно, куда падают индексы', 'A hundred rolls show where the indexes land'));
tx(C, 's1.riddle', L3("Mana gap nimada! Kubikda sonlar birdan boshlanadi — shuning uchun bitta qo'shgandik. Massivda indekslar noldan boshlanadi. Bitta qo'shsak, nol yo'qoladi — Ali chiqmaydi, oxirida esa bo'sh katak paydo bo'ladi.",
  'Вот в чём дело! У кубика числа с единицы — поэтому мы прибавляли один. А у массива индексы с нуля. Прибавим один — ноль пропадёт: Аня не выпадет, а в конце появится пустая ячейка.',
  'That’s it! On a die, numbers start at one, which is why we added one. In an array, indexes start at zero. Add one and zero disappears: Ali never comes up, and an empty cell appears at the end.'));
tx(C, 's1.steps[0]', C.s1.riddle);
tx(C, 's1.steps[1]', L3("Bitta qo'shmasak — noldan ikkigacha: uchala qahramon ham chiqadi, undefined yo'q.", 'Без плюс одного — от нуля до двух: выпадают все три героя, undefined нет.', 'Without plus one, it’s zero to two: all three heroes come up, no undefined.'));
tx(C, 's1.steps[2]', L3("Massivga yangi qahramon qo'shdik. Uch deb qo'lda yozsak, u hech chiqmaydi.", 'Добавили в массив нового героя. Если написать три руками, он не выпадет никогда.', 'We added a new hero to the array. Write three by hand and they never come up.'));
tx(C, 's1.steps[3]', L3("Massiv uzunligini yozsak — chiqadi.", 'Если же написать длину массива — выпадет.', 'Write the array’s length, and they do.'));
tx(C, 's1.help[0]', L3("Chiziqqa va Xotiradagi kataklarga qarang.", 'Смотри на полосу и ячейки в «Памяти».', 'Look at the strip and the cells in Memory.'));
tx(C, 's1.help[1]', L3("Massiv uzunligiga ko'paytirib, pastga yaxlitlasak — noldan oxirgi indeksgacha istalgan indeks chiqadi.", 'Умножим на длину массива и округлим вниз — выйдет любой индекс от нуля до последнего.', 'Multiply by the array’s length and round down, and you get any index from zero to the last.'));
tx(C, 's1.help[2]', L3("Hayotda: shapkadan qog'ozcha tortasiz — qog'ozcha qancha bo'lsa, imkoniyat ham shuncha.", 'В жизни: тянешь бумажку из шапки — сколько бумажек, столько и шансов.', 'In real life: you draw a slip from a hat. As many slips, that many chances.'));

// ── S2 · что выпадет ──
tx(C, 's2.say', L3("Endi siz ayting: nimalar chiqishi mumkin?", 'Теперь ты скажи: что может выпасть?', 'Now you say: what can come up?'));
tx(C, 's2.ask', L3("Nima chiqishi mumkinligini tanlang", 'Выбери, что может выпасть', 'Pick what can come up'));
tx(C, 's2.rounds[0].ask', L3("Konsolda nima chiqishi mumkin?", 'Что может появиться в консоли?', 'What can show up in the console?'));
tx(C, 's2.rounds[1].ask', L3("Konsolda nima chiqadi?", 'Что появится в консоли?', 'What will show up in the console?'));
tx(C, 's2.rounds[2].ask', L3("Yuz martada oltin sandiq necha marta chiqadi?", 'Сколько раз из ста выпадет золотой сундук?', 'How many times out of a hundred does the golden chest come up?'));
tx(C, 's2.rounds[0].right', L3("To'g'ri: uchta rang yoki undefined!", 'Верно: три цвета или undefined!', 'Right: three colors or undefined!'));
tx(C, 's2.rounds[0].why', L3("To'rtga ko'paytirdik — noldan uchgacha indeks, uchinchi katak esa bo'sh.", 'Умножили на четыре — индексы от нуля до трёх, а ячейка три пустая.', 'We multiplied by four: indexes zero to three, and cell three is empty.'));
tx(C, 's2.rounds[0].no.only', L3("To'rtga ko'paytirdik — uchinchi indeks ham chiqadi, u yerda esa bo'sh katak.", 'Умножили на четыре — выпадает и индекс три, а там пустая ячейка.', 'We multiplied by four, so index three comes up too, and that cell is empty.'));
tx(C, 's2.rounds[0].no.four', L3("Rang uchta — to'rtinchisi yo'q, o'rnida undefined.", 'Цветов три — четвёртого нет, вместо него undefined.', 'There are three colors, no fourth, so it’s undefined instead.'));
tx(C, 's2.rounds[0].no.err', L3("Qizil xabar yo'q: bo'sh katak shunchaki undefined beradi.", 'Красного нет: пустая ячейка просто даёт undefined.', 'No red message: an empty cell just gives undefined.'));
tx(C, 's2.rounds[0].twin.why', L3("Rang ikkita, ko'paytiruvchi uch — uchinchi indeksdagi katak yo'q.", 'Цветов два, множитель три — ячейки с индексом два нет.', 'There are two colors and the multiplier is three, so there’s no cell at index two.'));
tx(C, 's2.rounds[0].hints[0]', L3("Eng katta indeks qancha chiqadi?", 'Какой самый большой индекс выпадет?', 'What’s the biggest index that comes up?'));
tx(C, 's2.rounds[0].hints[1]', L3("Bu indeksli katak massivda bormi?", 'Есть ли в массиве ячейка с таким индексом?', 'Does the array have a cell with that index?'));
tx(C, 's2.rounds[1].right', L3("To'g'ri: doim undefined!", 'Верно: всегда undefined!', 'Right: always undefined!'));
tx(C, 's2.rounds[1].why', L3("Indeks kasr: bunday katak yo'q, shuning uchun har safar undefined.", 'Индекс дробный: такой ячейки нет, поэтому каждый раз undefined.', 'The index is a fraction: there’s no such cell, so it’s undefined every time.'));
tx(C, 's2.rounds[1].no.any', L3("floor yo'q — indeks kasr bo'lib qoladi, bunday katak yo'q.", 'floor нет — индекс дробный, такой ячейки нет.', 'There’s no floor, so the index is a fraction, and there’s no such cell.'));
tx(C, 's2.rounds[1].no.err', L3("Qizil xabar yo'q: kasr indeks shunchaki undefined beradi.", 'Красного нет: дробный индекс просто даёт undefined.', 'No red message: a fraction index just gives undefined.'));
tx(C, 's2.rounds[1].no.first', L3("Kasr indeksli katak yo'q — birinchi rang ham chiqmaydi.", 'Ячейки с дробным индексом нет — первый цвет тоже не выйдет.', 'There’s no cell with a fraction index, so the first color doesn’t come out either.'));
tx(C, 's2.rounds[1].twin.why', L3("1.5 — kasr indeks: bunday katak yo'q, yana undefined.", '1.5 — дробный индекс: такой ячейки нет, снова undefined.', '1.5 is a fraction index: there’s no such cell, so undefined again.'));
tx(C, 's2.rounds[1].hints[0]', L3("Indeks butunmi yoki kasrmi?", 'Индекс целый или дробный?', 'Is the index whole or a fraction?'));
tx(C, 's2.rounds[1].hints[1]', L3("Kasr indeksli katak bormi?", 'Бывает ли ячейка с дробным индексом?', 'Is there a cell with a fraction index?'));
tx(C, 's2.rounds[2].right', L3("To'g'ri: taxminan o'nta!", 'Верно: примерно десять!', 'Right: about ten!'));
tx(C, 's2.rounds[2].why', L3("random o'ndan birdan kichik bo'lsa — oltin sandiq: yuz martada taxminan o'n marta.", 'random меньше одной десятой — золотой сундук: примерно десять раз из ста.', 'When random is below one tenth, it’s the golden chest: about ten times out of a hundred.'));
tx(C, 's2.rounds[2].no.exact', L3("Tasodifda «roppa-rosa» bo'lmaydi — taxminan o'nta.", 'У случая не бывает «ровно» — примерно десять.', 'Chance is never exact: about ten.'));
tx(C, 's2.rounds[2].no.many', L3("Kichik ehtimol — oltin sandiq kamdan-kam chiqadi.", 'Шанс маленький — золотой сундук выпадает редко.', 'The chance is small, so the golden chest is rare.'));
tx(C, 's2.rounds[2].no.none', L3("Ehtimol kichik, lekin nol emas — ba'zan chiqadi.", 'Шанс маленький, но не ноль — иногда выпадает.', 'The chance is small but not zero, so sometimes it comes up.'));
tx(C, 's2.rounds[2].twin.why', L3("0.5 — yarim: yuz martada taxminan ellik marta.", '0.5 — половина: примерно пятьдесят раз из ста.', '0.5 is a half: about fifty times out of a hundred.'));
tx(C, 's2.rounds[2].hints[0]', L3("random qanchalik tez-tez o'ndan birdan kichik bo'ladi?", 'Как часто random меньше одной десятой?', 'How often is random below one tenth?'));
tx(C, 's2.rounds[2].hints[1]', L3("Yuz martadan taxminan nechtasi?", 'Примерно сколько из ста?', 'About how many out of a hundred?'));
tx(C, 's2.twinNo', L3("Chiziqqa va Hisobga qarang.", 'Посмотри на полосу и «Расчёт».', 'Look at the strip and Calculation.'));
tx(C, 's2.hint3', L3("Yonib turgan javobga qarang va unga qaysi buyruqlar olib kelishini toping.", 'Посмотри на подсвеченный ответ и найди, какие команды к нему приводят.', 'Look at the highlighted answer and find which commands lead to it.'));
tx(C, 's2.ok', L3("Tasodifiy tanlovni oldindan ko'rasiz!", 'Ты предсказываешь случайный выбор!', 'You can predict a random pick!'));
