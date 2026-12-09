// Тексты Урока 35, часть 1: подписи, страницы, OUT, H2, S1, S2 (docs/resheniya-js/urok-35: 03 > 02 разд. 5 > 4 > 3 > 01 с П1–П8; тексты — из 02 раздел 3). Подписи экранов и поля ask / askDone — добавлены исполнителем.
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
tx(UI, 'next', L3('Mosini ajratib olamiz: filter', 'Фильтрация: filter', 'Filtering: filter'));
tx(UI, 'checkTable', L3('Tekshiruv', 'Проверка', 'Check'));
tx(UI, 'itemCol', L3('Element', 'Элемент', 'Element'));
tx(UI, 'ansCol', L3('Javob', 'Ответ', 'Answer'));
tx(UI, 'found', L3('topildi', 'найдено', 'found'));
tx(UI, 'hiddenRows', L3('Boshqa sumka', 'Другая сумка', 'Another bag'));
tx(UI, 'didWhat', L3('Nima chiqdi', 'Что вышло', 'What came out'));
tx(UI, 'pickTable', L3('Tekshiruvlar jadvali', 'Таблица проверок', 'Checks table'));
tx(UI, 'tablePre', L3('Chiqdi', 'Вышло', 'Result'));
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
tx(OUT, 'enter', L3('Kirish', 'Войти', 'Enter'));
tx(OUT, 'hello', L3('Salom, ', 'Привет, ', 'Hi, '));
tx(OUT, 'notFound', L3('Topilmadi', 'Не найден', 'Not found'));
tx(OUT, 'noKey', L3("Kalit yo'q", 'Ключа нет', 'No key'));
tx(OUT, 'foundPre', L3('Topildi: ', 'Найдено: ', 'Found: '));
tx(OUT, 'search', L3('Qidirish', 'Искать', 'Search'));
tx(OUT, 'noMoney', L3('Pul yetmaydi', 'Денег не хватает', 'Not enough money'));
tx(OUT, 'winnerPre', L3("G'olib: ", 'Победитель: ', 'Winner: '));
tx(OUT, 'noWinner', L3("Hali g'olib yo'q", 'Победителя пока нет', 'No winner yet'));
tx(OUT, 'noFriend', L3("Bunday do'st yo'q", 'Такого друга нет', 'No such friend'));
tx(OUT, 'cTosh', L3('Toshkent', 'Ташкент', 'Tashkent'));
tx(OUT, 'cSam', L3('Samarqand', 'Самарканд', 'Samarkand'));
tx(OUT, 'cBux', L3('Buxoro', 'Бухара', 'Bukhara'));
tx(OUT, 'namePh', L3('Ism', 'Имя', 'Name'));
tx(OUT, 'friendsH1', L3("Do'stlar", 'Друзья', 'Friends'));
tx(OUT, 'contestH1', L3('Musobaqa', 'Соревнование', 'Contest'));
// ── Подписи экранов (добавлены исполнителем) ──
[['h2', L3("Konsolga nima chiqadi?", 'Что выведет консоль?', 'What will the console print?')], ['s1', L3('Tekshiruvni kuzating', 'Следи за проверкой', 'Watch the check')], ['s2', L3('Nima beradi?', 'Что отдаст?', 'What will it give?')],
  ['s3', L3('Kalit, topil!', 'Ключ, найдись!', 'Key, show up!')], ['s4', L3('find va forEach', 'find и forEach', 'find and forEach')], ['s5', L3('Kirish', 'Вход', 'Enter')],
  ['s6', L3('Topib tuzating', 'Найди и почини', 'Find and fix')], ['s7', L3("O'z qidiruvingiz", 'Твой поиск', 'Your own search')], ['e1', L3('Xulosa', 'Итог', 'Summary')]].forEach((x) => tx(C, x[0] + '.eyebrow', x[1]));

// ── H2 · мост E2 Урока 34 — первая фраза дословно (П1) ──
tx(C, 'h2.say[0]', L3("Massivdan to'g'ridan-to'g'ri «menga mos keladiganini topib ber» deb so'rasa bo'ladimi? Bo'ladi — buning uchun find buyrug'i bor. Menga lavkadagi arzon narsalar kerak. find buyrug'iga tekshiruvchi funksiyani berdim: u narx ellikdan kichikmi, deb so'raydi. Qani, topib ko'ring: konsolda nima chiqadi?",
  'А можно ли прямо попросить массив: «найди мне тот, что подходит»? Можно — для этого есть find. Мне нужны дешёвые вещи из лавки. Я отдал find функцию-проверку: она спрашивает, меньше ли цена пятидесяти. Ну-ка, угадай: что выведет консоль?',
  'Can we just ask the array: “find me the one that fits”? We can: that’s what find is for. I need the cheap things from the shop. I gave find a check function: it asks whether the price is less than fifty. Go on, guess: what will the console show?'));
tx(C, 'h2.ask', L3("Konsolga nima chiqishini tanlang", 'Выбери, что появится в консоли', 'Pick what the console will show'));
tx(C, 'h2.right', L3("Topdingiz: faqat olma.", 'Верно: только яблоко.', 'Right: just the apple.'));
tx(C, 'h2.wrong', L3("Konsolda bitta narsa chiqdi — olma.", 'В консоли одна вещь — яблоко.', 'The console shows one thing: the apple.'));
tx(C, 'h2.say[1]', L3("Faqat olma! Kalit ham arzon-ku. Demak, find faqat birinchi narsaga qaraydi — qolganlarini tekshirmaydi ham. Shunday-a?",
  'Только яблоко! А ключ ведь тоже дешёвый. Значит, find смотрит только первую вещь — остальные даже не проверяет. Так ведь?',
  'Just the apple! But the key is cheap too. So find only looks at the first thing; it doesn’t even check the rest. Right?'));
tx(C, 'h2.askDone', L3("Topishmoq: find faqat birinchi narsaga qaraydimi?", 'Загадка: find смотрит только первую вещь?', 'Riddle: does find only look at the first thing?'));

// ── S1 · показ ──
tx(C, 's1.say', L3("Keling, find ichkarisiga qaraymiz. Tekshiruv jadvali va Xotirani kuzating.", 'Заглянем внутрь find. Следи за таблицей «Проверка» и «Памятью».', 'Let’s look inside find. Watch the Check table and Memory.'));
tx(C, 's1.ask', L3("Tekshiruv jadvaliga qarang", 'Смотри на таблицу «Проверка»', 'Watch the Check table'));
tx(C, 's1.askDone', L3("find birinchi true da to'xtaydi", 'find встаёт на первом true', 'find stops at the first true'));
tx(C, 's1.steps[0]', L3("Bu tekshiruvchi funksiya, ya'ni javobi son emas, true yoki false bo'lgan funksiya. Shart nima desa, return o'shani qaytaradi: olma ellikdan arzon — true, qalqon qimmat — false.",
  'Это функция-проверка — так называют функцию, которая отвечает не числом, а true или false. Что скажет условие, то return и вернёт: яблоко дешевле пятидесяти — true, щит дорогой — false.',
  'This is a check function: a function whose answer isn’t a number but true or false. Whatever the condition says, return gives back: the apple costs less than fifty, true; the shield is expensive, false.'));
tx(C, 's1.steps[1]', L3("find ham forEach kabi funksiyani elementlar uchun navbatma-navbat chaqiradi va elementni parametrga soladi. Birinchi qalqon: javob false. find keyingisiga o'tdi.",
  'find, как и forEach, вызывает функцию для элементов по очереди и кладёт элемент в параметр. Первый — щит: ответ false. find пошёл к следующему.',
  'Like forEach, find calls the function for the elements one by one and puts the element in the parameter. First the shield: the answer is false. find moved on to the next one.'));
tx(C, 's1.riddle', L3("Ana gap qayerda ekan! find faqat birinchisiga qaramadi: qalqondan boshladi, false eshitdi — keyingisiga o'tdi. Olmada true eshitib, to'xtadi. Kalitdan hatto so'ramadi ham. Hozirgina olma boshida turgan edi — shuning uchun find darrov to'xtagan.",
  'Вот оно что! find смотрел не только первую: начал со щита, услышал false — пошёл дальше. На яблоке услышал true и остановился. Ключ он даже не спросил. А только что яблоко стояло первым — поэтому find сразу и остановился.',
  'So that’s it! find didn’t only look at the first one: it started with the shield, heard false, and moved on. At the apple it heard true and stopped. It didn’t even ask the key. Just now the apple was first, so find stopped right away.'));
tx(C, 's1.steps[2]', L3("Topilgan narsa butunligicha res qutisiga o'tdi — nomi ham, narxi ham.", 'Найденная вещь целиком перешла в коробку res — с именем и ценой.', 'The thing it found moved into the res box whole, with its name and price.'));
tx(C, 's1.steps[3]', L3("Endi bepul narsani qidiramiz. Hech kim true demadi — find undefined qaytaradi. Qizil xabar yo'q — shunchaki «topilmadi».",
  'Теперь ищем бесплатную вещь. Никто не сказал true — find вернул undefined. Красного нет — просто «не найдено».',
  'Now we look for a free thing. Nobody said true, so find gave back undefined. No red message, just “not found”.'));
tx(C, 's1.help[0]', L3("Tekshiruv jadvaliga qarang: birinchi yashil qator qayerda?", 'Посмотри в «Проверку»: где первая зелёная строка?', 'Look at the Check table: where is the first green row?'));
tx(C, 's1.help[1]', L3("find har bir narsani navbat bilan tekshiruvchi funksiyaga beradi va birinchi true javobida to'xtaydi. Hech kim true demasa — undefined.", 'find по очереди отдаёт каждую вещь функции-проверке и останавливается на первом ответе true. Никто не сказал true — undefined.', 'find hands each thing to the check function in turn and stops at the first true answer. If nobody says true, it’s undefined.'));
tx(C, 's1.help[2]', L3("Hayotda: sinfda kimda quvvatlagich borligini so'rab chiqasiz. Birinchi «ha» degan beradi — qolganlardan endi so'ramaysiz.", 'В жизни: спрашиваешь в классе, у кого есть зарядка. Первый, кто сказал «да», её даёт — остальных уже не спрашиваешь.', 'In real life: you ask around the class who has a charger. The first one who says “yes” gives it to you, and you stop asking the rest.'));

// ── S2 · что выведет консоль ──
tx(C, 's2.say', L3("Endi siz oldindan ayting: find nima beradi?", 'Теперь скажи заранее: что отдаст find?', 'Now you tell me first: what will find give back?'));
tx(C, 's2.ask', L3("Konsol nima chiqarishini tanlang", 'Выбери, что выведет консоль', 'Pick what the console will show'));
tx(C, 's2.rounds[0].right', L3("Aynan shunday: qilich!", 'Верно: меч!', 'Right: the sword!'));
tx(C, 's2.rounds[0].no.all', L3("find bitta narsa beradi — true degan birinchisini.", 'find отдаёт одну вещь — первую, о которой услышал true.', 'find gives back one thing: the first one it heard true about.'));
tx(C, 's2.rounds[0].no.firstEl', L3("Non false dedi — find keyingisiga o'tdi.", 'Хлеб ответил false — find пошёл дальше.', 'The bread said false, so find moved on.'));
tx(C, 's2.rounds[0].no.ans', L3("find funksiyaning javobini emas, narsaning o'zini beradi.", 'find отдаёт саму вещь, а не ответ функции.', 'find gives back the thing itself, not the function’s answer.'));
tx(C, 's2.rounds[0].hints[0]', L3("find qaysi narsadan boshlaydi va qachon to'xtaydi?", 'С какой вещи find начинает и когда останавливается?', 'Which thing does find start with, and when does it stop?'));
tx(C, 's2.rounds[0].hints[1]', L3("Kim birinchi bo'lib true deydi?", 'Кто первым ответит true?', 'Who will be the first to say true?'));
tx(C, 's2.rounds[0].twin.why', L3("Bu safar mosi uchinchi o'rinda turibdi — find unga yetib borib to'xtadi.", 'В этот раз подходящая стоит третьей — find дошёл до неё и остановился.', 'This time the match is third, and find went as far as it and stopped.'));
tx(C, 's2.rounds[1].right', L3("To'g'ri: narsaning o'zi!", 'Верно: сама вещь!', 'Right: the thing itself!'));
tx(C, 's2.rounds[1].no.ans', L3("true — funksiyaning javobi. find esa true eshitgan narsasining o'zini beradi.", 'true — это ответ функции. А find отдаёт саму вещь, о которой услышал true.', 'true is the function’s answer. find gives back the thing it heard true about.'));
tx(C, 's2.rounds[1].no.nameOnly', L3("find narsani butunligicha beradi. Faqat nomi kerak bo'lsa, res.name deb yoziladi.", 'find отдаёт вещь целиком. Только имя — это уже res.name.', 'find gives back the whole thing. Just the name would be res.name.'));
tx(C, 's2.rounds[1].no.idx', L3("find narsaning o'rnini emas, o'zini beradi.", 'find отдаёт саму вещь, а не её место.', 'find gives back the thing itself, not its place.'));
tx(C, 's2.rounds[1].why', L3("Narsa butunligicha qutiga o'tdi — nomi ham, narxi ham.", 'Вещь целиком перешла в коробку — с именем и ценой.', 'The whole thing moved into the box, name and price.'));
tx(C, 's2.rounds[1].hints[0]', L3("find true degan narsaning nimasini beradi — nomini, o'rnini yoki o'zini?", 'Что find отдаёт про вещь с ответом true — имя, место или саму вещь?', 'What does find give back about the thing that got true: its name, its place, or the thing itself?'));
tx(C, 's2.rounds[1].hints[1]', L3("Konsolga res qutisining o'zi chiqadi. Unda nima turibdi?", 'В консоль идёт сама коробка res. Что в ней лежит?', 'The console gets the res box itself. What’s in it?'));
tx(C, 's2.rounds[1].twin.why', L3("Sonlar massivida element — sonning o'zi. find yuzdan katta birinchi sonni berdi.", 'В массиве чисел элемент — само число. find отдал первое число больше ста.', 'In an array of numbers, the element is the number itself. find gave back the first number bigger than a hundred.'));
tx(C, 's2.rounds[2].right', L3("Shunday! Hech narsa topilmadi.", 'Верно: ничего не нашлось.', 'Right: nothing was found.'));
tx(C, 's2.rounds[2].no.ansF', L3("false deb funksiya javob bergan. find esa hech narsa topmadi — undefined.", 'false отвечала функция. А сам find ничего не нашёл — undefined.', 'The function answered false. find itself found nothing: undefined.'));
tx(C, 's2.rounds[2].no.err', L3("Qizil xabar yo'q: «topilmadi» degani buzilish emas.", 'Красного нет: «не найдено» — это не ошибка.', 'No red message: “not found” isn’t an error.'));
tx(C, 's2.rounds[2].no.last', L3("Qalqon sakson turadi — yuzdan arzon, javob false.", 'Щит стоит восемьдесят — дешевле ста, ответ false.', 'The shield costs eighty, less than a hundred, so the answer is false.'));
tx(C, 's2.rounds[2].hints[0]', L3("Kimdir true deydimi? Narxlar yuzdan oshadimi?", 'Кто-нибудь скажет true? Есть ли цены выше ста?', 'Will anyone say true? Are there prices above a hundred?'));
tx(C, 's2.rounds[2].hints[1]', L3("Hech kim true demasa, find nima beradi?", 'Что отдаст find, если никто не сказал true?', 'What does find give back if nobody says true?'));
tx(C, 's2.rounds[2].twin.why', L3("res qutisida undefined turibdi — shuning uchun tenglik true chiqdi.", 'В коробке res лежит undefined — поэтому сравнение вышло true.', 'The res box holds undefined, so the comparison came out true.'));
tx(C, 's2.twinNo', L3("Tekshiruv jadvali va Xotiraga qarang.", 'Посмотри в «Проверку» и «Память».', 'Look at the Check table and Memory.'));
tx(C, 's2.hint3', L3("Yonib turgan bashoratga qarang va unga kodning qaysi qatori olib kelishini toping.", 'Посмотри на подсвеченное предсказание и найди, какая строка кода к нему ведёт.', 'Look at the highlighted prediction and find which code line leads to it.'));
tx(C, 's2.ok', L3("Endi find nima berishini oldindan bilasiz!", 'Теперь ты заранее знаешь, что отдаст find!', 'Now you know in advance what find will give back!'));
