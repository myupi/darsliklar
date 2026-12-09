// Тексты Урока 28 — дополнение: подписи экранов, образцы, плейсхолдеры, ключи без готового текста (придуманы исполнителем, помечены в отчёте).
tx(UI, 'elements', L3('Elements', 'Elements', 'Elements'));
tx(UI, 'runs', L3('{n} ta element', '{n} элем.', '{n} items'));
tx(UI, 'target', L3('Kerak', 'Нужно', 'Goal'));
tx(UI, 'lenLabel', L3('length', 'length', 'length'));
tx(UI, 'clickNo', L3('—', '—', '—'));
tx(UI, 'pressed', L3('Bosildi', 'Нажато', 'Tapped'));
tx(JEX, 'styleIgnored', L3('brauzer qabul qilmadi', 'браузер не принял', 'not accepted by the browser'));
tx(JEX, 'iter', L3('{n}-aylanish', 'круг {n}', 'round {n}'));
tx(JEX, 'loopStop', L3("Sikl to'xtatildi: mingdan ortiq aylanish", 'Цикл остановлен: больше тысячи кругов', 'Loop stopped: more than a thousand rounds'));
tx(JEX, 'more', L3('… yana {n} qator', '… ещё строк: {n}', '… {n} more lines'));
tx(OUT, 'title', L3('Kodi Run', 'Kodi Run', 'Kodi Run'));
tx(OUT, 'kodi', L3('Kodi', 'Kodi', 'Kodi'));
tx(OUT, 'ok', L3('Ok', 'Ok', 'Ok'));
tx(OUT, 'two', L3('2', '2', '2'));
tx(OUT, 'cityLabel', L3('Shahar: ', 'Город: ', 'City: '));
tx(OUT, 'hidden', L3('yashirin', 'спрятана', 'hidden'));
tx(OUT, 'shown', L3("ko'rinadi", 'видна', 'shown'));
['s1', 's2', 's3', 's4', 's5', 's6', 's7', 's8'].forEach((k, i) => tx(C, k + '.eyebrow', [
  L3('Maydon jim', 'Поле молчит', 'The field is silent'), L3('Maydon eshitadi', 'Поле слышит', 'The field hears'), L3("Sahifada nima bo'ladi?", 'Что будет на странице?', 'What will the page show?'),
  L3('value ichida nima?', 'Что лежит в value', 'What is in value'), L3('Salomlashish eshitadi', 'Приветствие слушает', 'The greeting listens'),
  L3('Kartochka takrorlaydi', 'Карточка повторяет', 'The card repeats'), L3('Topib tuzating', 'Найди и почини', 'Find and fix'), L3('Maydon javob beradi', 'Поле отвечает', 'The field replies')][i]));
tx(C, 's2.ask', L3("Maydon yozilganda nima bo'lishini kuzating", 'Смотри, что будет, пока печатают', 'Watch what happens while someone types'));
tx(C, 's2.askDone', L3("Tushunarli! Endi oldindan ayting.", 'Понятно! Теперь скажи заранее.', 'Got it! Now say it ahead of time.'));
tx(C, 's4.ask', L3("Xotiradagi value yozuviga qarang", 'Смотри на строку value в «Памяти»', 'Watch the value line in Memory'));
tx(C, 's4.askDone', L3("Tushunarli! Endi o'zingiz yozing.", 'Понятно! Теперь пиши сам.', 'Got it! Now write it yourself.'));
tx(C, 's5.msgs.cyrJs', L3("Kodda kirill harflari bor. Kod lotin harflarida yoziladi.", 'В коде русские буквы. Код пишут латиницей.', 'There are Russian letters in the code. Code is written in Latin letters.'));
tx(C, 's8.msgs.cyrJs', C.s5.msgs.cyrJs);
tx(C, 's8.msgs.dupBox', L3("Bu nom bilan quti allaqachon ochilgan. Qutini ikkinchi marta let bilan ochib bo'lmaydi.", 'Коробка с таким именем уже заведена. Второй раз открывать её через let нельзя.', 'A box with this name already exists. You can’t open it a second time with let.'));
tx(C, 's5.rounds[1].goal', C.s5.rounds[0].goal);
['dotTwice', 'callValue', 'whole'].forEach((k) => tx(C, 's5.rounds[2].msgs.' + k, C.s5.rounds[0].msgs[k]));
tx(C, 's5.rounds[0].ph', L3('xususiyat', 'свойство', 'property'));
tx(C, 's5.rounds[1].ph', L3('hodisa', 'событие', 'event'));
tx(C, 's5.rounds[2].ph', L3('xususiyat', 'свойство', 'property'));
tx(C, 's5.rounds[0].empty', L3('Xususiyat nomini yozing.', 'Впиши имя свойства.', 'Type the property name.'));
tx(C, 's5.rounds[1].empty', L3("Qo'shtirnoq ichiga hodisa nomini yozing.", 'Впиши имя события в кавычки.', 'Type the event name in the quotes.'));
tx(C, 's5.rounds[2].empty', L3('Xususiyat nomini yozing.', 'Впиши имя свойства.', 'Type the property name.'));
tx(C, 's5.rounds[0].example', L3('function copy() {\n  preview.textContent = "Shahar: " + cityInp.value;\n}', 'function copy() {\n  preview.textContent = "Shahar: " + cityInp.value;\n}', 'function copy() {\n  preview.textContent = "Shahar: " + cityInp.value;\n}'));
tx(C, 's5.rounds[1].example', L3('area.addEventListener("input", count);', 'area.addEventListener("input", count);', 'area.addEventListener("input", count);'));
tx(C, 's5.rounds[2].example', L3('cityInp.value = "";', 'cityInp.value = "";', 'cityInp.value = "";'));
tx(C, 's6.example', L3('function copy() {\n  preview.textContent = "Shahar: " + cityInp.value;\n}\ncityInp.addEventListener("input", copy);', 'function copy() {\n  preview.textContent = "Shahar: " + cityInp.value;\n}\ncityInp.addEventListener("input", copy);', 'function copy() {\n  preview.textContent = "Shahar: " + cityInp.value;\n}\ncityInp.addEventListener("input", copy);'));
tx(C, 's6.msgs.other', L3("Natija kutilganidek emas. Jadvalga qarang.", 'Результат не тот, что нужен. Посмотри на таблицу.', 'The result isn’t what we need. Look at the table.'));
tx(C, 's7.ask', L3('Buzuq qatorni bosing, keyin tuzatishni tanlang', 'Нажми сломанную строку, потом выбери исправление', 'Tap the broken line, then pick the fix'));
tx(C, 's7.askFix', L3("To'g'ri tuzatishni tanlang", 'Выбери верное исправление', 'Pick the right fix'));
tx(C, 's7.hint3', L3('Yonib turgan tuzatishni tanlang.', 'Выбери подсвеченное исправление.', 'Pick the highlighted fix.'));
tx(C, 's7.hint3Line', L3('Yonib turgan qatorni bosing.', 'Нажми подсвеченную строку.', 'Tap the highlighted line.'));
tx(C, 's3.hint3', L3("Yonib turgan variantga qarang va unga qaysi qator olib kelishini toping.", 'Посмотри на подсвеченный вариант и найди строку, которая к нему ведёт.', 'Look at the highlighted option and find the line that leads to it.'));
tx(C, 's8.ph[0]', L3('nom', 'имя', 'name'));
tx(C, 's8.ph[1]', L3('nima qilish kerak', 'что делать', 'what to do'));
tx(C, 's8.ph[2]', L3('quloq solish', 'слушать ввод', 'listen'));
// S8: тексты событий — те же, что в S5 R2 (нейтральные, подходят всем карточкам); callValue — из S5 R1.
['onPrefix28', 'caseEv28', 'early', 'keyupEv', 'changeEv', 'clickEv', 'otherEvent28', 'noEvent28'].forEach((k) => tx(C, 's8.msgs.' + k, C.s5.rounds[1].msgs[k]));
tx(C, 's8.msgs.callValue', C.s5.rounds[0].msgs.callValue);
tx(C, 's8.cm', L3('', '', ''));
// Замена п. 4.2 документа 03: без «maydon» / «поле» (слушатель на document тоже засчитывается).
tx(C, 's8.msgs.strFn', L3("Qizil xabar chiqdi: qo'shtirnoq ichida shunchaki matn, addEventListener esa funksiya kutadi. Funksiya nomi qo'shtirnoqsiz yoziladi.", 'В консоли красное: в кавычках — просто текст, а addEventListener ждёт функцию. Имя функции пишут без кавычек.', 'Red in the console: in quotes it’s just text, but addEventListener expects a function. A function name goes without quotes.'));
tx(C, 's8.msgs.called28', L3("Qavs bilan funksiya darhol, ishga tushganda bajarildi va addEventListener funksiyaning o'zini emas, uning javobini oldi. Funksiya nomi qavssiz beriladi.", 'Со скобками функция выполнилась сразу, при запуске, и addEventListener получил не саму функцию, а её ответ. Имя функции отдают без скобок.', 'With brackets, the function ran right away, on Run, and addEventListener got its answer, not the function itself. Give the function name without brackets.'));
// Из Урока 27: подписи статуса страницы.
tx(UI, 'waiting', L3('sahifa kutyapti', 'страница ждёт', 'page is waiting'));
tx(UI, 'done', L3('Kod tugadi', 'Код закончился', 'Code finished'));
tx(UI, 'stopped', L3("Kod to'xtadi", 'Код остановился', 'Code stopped'));
tx(UI, 'clicks', L3('Hodisalar', 'События', 'Events'));
tx(C, 's8.cards[0]', L3('Salomlashish', 'Приветствие', 'Greeting'));
tx(C, 's8.cards[1]', L3('Laqab', 'Ник', 'Nickname'));
tx(C, 's8.cards[2]', L3('Maslahat', 'Подсказка', 'Hint'));
