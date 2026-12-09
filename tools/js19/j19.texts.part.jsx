// Тексты Урока 34, часть 1: подписи, страницы, H2, S1–S3 (docs/resheniya-js/urok-34: 03 > 02 разд. 5 > 4 > 3 > 01; тексты — из 02 раздел 3). Подписи экранов и поля ask / askDone — добавлены исполнителем.
const lit3 = (s) => L3(s, s, s);
tx(UI, 'next', L3('Qidiruv: find', 'Поиск: find', 'Search: find'));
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
tx(UI, 'prevLesson', L3("O'tgan dars", 'Прошлый урок', 'Last lesson'));
tx(UI, 'thisLesson', L3('Bugungi dars', 'Сегодня', 'Today'));
tx(UI, 'forEachToo34', L3("Bu ham ishladi! Har bir element bilan bir xil ish qilish uchun odatda forEach yoziladi.", 'Так тоже сработало! Чтобы сделать одно и то же с каждым элементом, обычно пишут forEach.', 'That works too! To do the same thing with each element, people usually write forEach.'));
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
tx(OUT, 'tourH1', L3('Kodi Run turniri', 'Турнир Kodi Run', 'Kodi Run tournament'));
tx(OUT, 'ali', L3('Ali', 'Аня', 'Amy'));
tx(OUT, 'madina', L3('Madina', 'Маша', 'Mia'));
tx(OUT, 'kodi', L3('Kodi', 'Коди', 'Kodi'));
tx(OUT, 'vali', L3('Vali', 'Ваня', 'Ben'));
tx(OUT, 'sardor', L3('Sardor', 'Саша', 'Sam'));
tx(OUT, 'h4a', L3('Lola', 'Лола', 'Lola'));
tx(OUT, 'h4b', L3('Timur', 'Тимур', 'Tim'));
tx(OUT, 'chatTitle', lit3('Kodi chat'));
tx(OUT, 'kodiHi', L3('Kodi: Salom!', 'Коди: Привет!', 'Kodi: Hi!'));
tx(OUT, 'aliHow', L3('Ali: Qalaysan?', 'Аня: Как дела?', 'Amy: How’s it going?'));
tx(OUT, 'spam1', L3('Sovrin yutib oling!', 'Выиграй приз!', 'Win a prize!'));
tx(OUT, 'spam2', L3('Bepul tangalar!', 'Бесплатные монеты!', 'Free coins!'));
tx(OUT, 'spam3', L3('Hoziroq bosing!', 'Жми скорее!', 'Click now!'));
tx(OUT, 'team', L3('Jamoa', 'Команда', 'Team'));
tx(OUT, 'markAll', L3('Hammasini belgilash', 'Отметить всех', 'Mark all'));
tx(OUT, 'hi', L3('Salom', 'Привет', 'Hi'));
// ── Подписи экранов (добавлены исполнителем) ──
[['h2', L3("Konsolga nima chiqadi?", 'Что выведет консоль?', 'What will the console print?')], ['s1', L3('forEach qadamma-qadam', 'forEach по шагам', 'forEach step by step')], ['s2', L3('Nima chiqadi?', 'Что выйдет?', 'What happens?')],
  ['s3', L3('Har biriga — bosganda', 'Каждому — по нажатию', 'Each one, on a tap')], ['s4', L3('Qisqaroq!', 'Короче!', 'Shorter!')], ['s5', L3('Jamoa', 'Команда', 'Team')],
  ['s6', L3('Topib tuzating', 'Найди и почини', 'Find and fix')], ['s7', L3("O'z dasturingiz", 'Твоя программа', 'Your own program')], ['e2', L3('Xulosa', 'Итог', 'Summary')]].forEach((x) => tx(C, x[0] + '.eyebrow', x[1]));

// ── H2 ──
tx(C, 'h2.say[0]', L3("«Har biriga shuni qil» deb qisqa aytib bo'lmaydimi? Men shunday so'z topdim: forEach. Massivda uchta ism bor, show funksiyasi bitta ismni konsolga chiqaradi. Oxirgi qatorda massiv nomi, nuqta, forEach, qavs ichida esa show — o'z qavslarisiz. Sizningcha, konsolga nima chiqadi?",
  'А нельзя ли короче: «сделай это с каждым»? Я нашёл такое слово: forEach. В массиве три имени, функция show выводит в консоль одно имя. В последней строке — имя массива, точка, forEach, а в скобках show — без своих скобок. Как думаешь, что появится в консоли?',
  'Couldn’t we just say “do this to each one”? I found a word for it: forEach. The array has three names, and the show function prints one name to the console. The last line has the array’s name, a dot, forEach, and show in the brackets, without its own brackets. What do you think the console will show?'));
tx(C, 'h2.ask', L3("Konsolga nima chiqishini tanlang", 'Выбери, что появится в консоли', 'Pick what the console will show'));
tx(C, 'h2.right', L3("Topdingiz: uchta qator, har birida bitta ism.", 'Верно: три строки, в каждой одно имя.', 'Right: three lines, one name in each.'));
tx(C, 'h2.wrong', L3("Konsolda uchta qator chiqdi: show har bir ism uchun alohida chaqirildi.", 'В консоли три строки: show вызвали для каждого имени отдельно.', 'The console shows three lines: show was called for each name separately.'));
tx(C, 'h2.say[1]', L3("Ana! forEach show funksiyasini har bir ism uchun chaqirdi: uch marta, har safar bitta ism bilan. Hisoblagich ham, shart ham, length ham yo'q! Lekin bu faqat o'zimiz yozgan massivda ishlaydi. querySelectorAll sahifadan topgan ro'yxat massiv emas — unda forEach ishlamaydi. Chatdagi spamni tozalashga baribir eski for kerak. Shunday-a? Ko'ramiz.",
  'Вот! forEach вызвал show для каждого имени: три раза, каждый раз с одним именем. Ни счётчика, ни условия, ни length! Но это работает только с массивом, который мы пишем сами. Список, который querySelectorAll находит на странице, — не массив, и forEach с ним не сработает. Чтобы почистить спам в чате, всё равно нужен старый for. Так ведь? Посмотрим.',
  'There! forEach called show for each name: three times, one name each time. No counter, no condition, no length! But this only works with an array we write ourselves. The list querySelectorAll finds on the page isn’t an array, so forEach won’t work with it. To clean the spam out of the chat, we still need the old for. Right? Let’s see.'));
tx(C, 'h2.askDone', L3("Topishmoq: querySelectorAll topgan ro'yxatda forEach ishlaydimi?", 'Загадка: сработает ли forEach со списком, который нашёл querySelectorAll?', 'Riddle: will forEach work with the list querySelectorAll finds?'));

// ── S1 · показ ──
tx(C, 's1.say', L3("Eski usul bilan yangisini solishtiramiz. Xotira va Hisob qismiga qarab turing.", 'Сравним старый способ и новый. Следи за «Памятью» и «Расчётом».', 'Let’s compare the old way and the new one. Keep an eye on Memory and Calculation.'));
tx(C, 's1.ask', L3("Xotira va Hisob qismiga qarang", 'Смотри на «Память» и «Расчёт»', 'Watch Memory and Calculation'));
tx(C, 's1.askDone', L3("Funksiyani forEach o'zi chaqiradi", 'Функцию вызывает сам forEach', 'forEach calls the function itself'));
tx(C, 's1.steps[0]', L3("Bu tanish for: hisoblagich i, shart, length va kvadrat qavs ichida i. Uchala ism chiqdi.", 'Это знакомый for: счётчик i, условие, length и i в квадратных скобках. Вышли все три имени.', 'This is the familiar for: the counter i, a condition, length, and i in square brackets. All three names came out.'));
tx(C, 's1.steps[1]', L3("forEach, ya'ni «har biri uchun». Massiv show funksiyasini o'zi chaqiryapti: birinchi marta Madina bilan. Ism player parametriga tushdi — Xotiraga qarang.",
  'forEach по-английски — «для каждого». Массив сам вызывает show: первый раз — с Машей. Имя попало в параметр player — посмотри в «Память».',
  'forEach means “for each”. The array calls show by itself: the first time with Mia. The name landed in the player parameter. Look at Memory.'));
tx(C, 's1.steps[2]', L3("Uchta ism — show uch marta chaqirildi. Natija for bilan bir xil, lekin hisoblagich ham, shart ham, length ham yo'q. show qavssiz yozildi: uni forEach o'zi chaqiradi, xuddi tugmadagi addEventListener singari.",
  'Три имени — три вызова show. Результат как у for, но нет ни счётчика, ни условия, ни length. show написан без скобок: его вызывает сам forEach, как addEventListener у кнопки.',
  'Three names, three calls to show. Same result as for, but no counter, no condition, no length. show is written without brackets: forEach calls it itself, like addEventListener on a button.'));
tx(C, 's1.steps[3]', L3("Funksiya bitta element bilan nima qilishni aytadi, forEach esa buni har biri bilan qiladi. Har bir ism uchun yangi band paydo bo'ldi.", 'Функция говорит, что сделать с одним элементом, а forEach делает это с каждым. Для каждого имени появился новый пункт.', 'The function says what to do with one element, and forEach does it with each one. A new item appeared for every name.'));
tx(C, 's1.help[0]', L3("Funksiya sarlavhasi yonidagi yozuvga va Xotiraga qarang: funksiya necha marta chaqirildi va parametrda nima turibdi?", 'Смотри на надпись у заголовка функции и на «Память»: сколько раз вызвана функция и что лежит в параметре?', 'Look at the label by the function’s first line and at Memory: how many times was the function called, and what’s in the parameter?'));
tx(C, 's1.help[1]', L3("forEach funksiyani har bir element uchun tartib bilan chaqiradi va elementni birinchi parametrga soladi. Funksiya nomi bilan, qavssiz beriladi.", 'forEach вызывает функцию для каждого элемента по порядку и кладёт элемент в первый параметр. Функцию отдают по имени, без скобок.', 'forEach calls the function for each element in order and puts the element into the first parameter. You hand over the function by name, without brackets.'));
tx(C, 's1.help[2]', L3("Hayotda: o'qituvchi navbatchiga «har biriga bittadan daftar ber» deydi. U «birinchisiga, ikkinchisiga» deb sanamaydi: ish bitta, har bir o'quvchi bilan takrorlanadi.", 'В жизни: учитель говорит дежурному «раздай каждому по тетради». Он не считает «первому, второму, третьему» — действие одно, а повторяется для каждого.', 'In real life: a teacher tells the class helper “give everyone a notebook”. Nobody counts “first, second, third”: it’s one action, repeated for each student.'));

// ── S2 · «Что выйдет?» ──
tx(C, 's2.say', L3("Endi siz taxmin qiling: kod ishlagach, nima bo'ladi?", 'Теперь угадываешь ты: что будет после кода?', 'Now you guess: what happens after the code runs?'));
tx(C, 's2.ask', L3("Nima chiqishini tanlang", 'Выбери, что получится', 'Pick what will happen'));
tx(C, 's2.rounds[0].right', L3("Ikkala spam ham ketdi!", 'Оба спама ушли!', 'Both spam messages are gone!'));
tx(C, 's2.rounds[0].no.kodi', L3("Qizil xabar yo'q, men esa kutgan edim. querySelectorAll topgan ro'yxatda forEach bor.", 'Красного нет — а я ждал. У списка из querySelectorAll forEach есть.', 'No red, and I was expecting it. The list from querySelectorAll has forEach.'));
tx(C, 's2.rounds[0].no.firstOnly', L3("forEach hide funksiyasini har bir topilgan xabar uchun chaqirdi — bittadan marta.", 'forEach вызвал hide для каждого найденного — по одному разу.', 'forEach called hide for every message it found, once each.'));
tx(C, 's2.rounds[0].no.nothing', L3("hide chaqirildi — funksiya sarlavhasi yonidagi yozuvga qarang: ikki marta.", 'hide вызывался — посмотри на надпись у заголовка функции: два раза.', 'hide was called. Look at the label by the function’s first line: twice.'));
tx(C, 's2.riddle', L3("Ishladi-ku! querySelectorAll topgan ro'yxat haqiqatan massiv emas, lekin unda ham forEach bor ekan. Ikkala spam ham ketdi — na hisoblagich, na length kerak bo'ldi.",
  'Сработало же! Список из querySelectorAll и правда не массив, но forEach у него тоже есть. Оба спама ушли — ни счётчик, ни length не понадобились.',
  'It worked! The list from querySelectorAll really isn’t an array, but it has forEach too. Both spam messages are gone, and we needed neither a counter nor length.'));
tx(C, 's2.rounds[0].twin.why', L3("querySelector bitta element topadi — bu ro'yxat emas, unda forEach yo'q.", 'querySelector находит один элемент — это не список, forEach у него нет.', 'querySelector finds one element. That’s not a list, so it has no forEach.'));
tx(C, 's2.rounds[0].hints[0]', L3("forEach oldida nima turibdi — bitta elementmi yoki topilganlar ro'yxatimi?", 'Что стоит перед forEach — один элемент или список найденных?', 'What’s before forEach, one element or the list of found items?'));
tx(C, 's2.rounds[0].hints[1]', L3("Ro'yxatda nechta spam bor va hide necha marta chaqiriladi?", 'Сколько спамов в списке и сколько раз вызовется hide?', 'How many spam messages are in the list, and how many times will hide be called?'));
tx(C, 's2.rounds[1].right', L3("Qavslar nima qilishini payqadingiz!", 'Верно: всё дело в скобках!', 'Right: it’s all about the brackets!'));
tx(C, 's2.rounds[1].no.parens', L3("Qavs bilan show forEach ishlashidan oldin, o'zi bir marta chaqirildi.", 'Со скобками show вызвался сам, один раз, — ещё до forEach.', 'With brackets, show was called by itself, once, before forEach even started.'));
tx(C, 's2.rounds[1].no.redOnly', L3("Oldin show bajarilib ulgurdi — ismsiz, shuning uchun konsolda undefined. Qizil xabar keyin chiqdi.", 'Сначала show успел выполниться — без имени, поэтому в консоли undefined. Красное пришло потом.', 'First, show managed to run, with no name, so the console shows undefined. The red came after.'));
tx(C, 's2.rounds[1].no.silent', L3("Konsol bo'sh emas: show bir marta, o'zi chaqirildi.", 'Консоль не пустая: show вызвался один раз, сам.', 'The console isn’t empty: show was called once, by itself.'));
tx(C, 's2.rounds[1].why', L3("forEach buyrug'iga funksiyaning o'zi beriladi — nomi bilan, qavssiz. Qavs bilan funksiya darrov bajariladi, forEach esa uning natijasini oladi — undefined.", 'forEach отдают саму функцию — по имени, без скобок. Со скобками функция выполняется сразу, а forEach получает её результат — undefined.', 'You give forEach the function itself, by name, without brackets. With brackets, the function runs right away, and forEach gets its result: undefined.'));
tx(C, 's2.rounds[1].twin.why', L3("Qo'shtirnoqda shunchaki matn turibdi, forEach esa funksiya kutadi.", 'В кавычках — просто текст, а forEach ждёт функцию.', 'In quotes, it’s just text, and forEach expects a function.'));
tx(C, 's2.rounds[1].hints[0]', L3("show nomidan keyin qavslar bormi? Ular nima qiladi?", 'Есть ли скобки после show? Что они делают?', 'Are there brackets after show? What do they do?'));
tx(C, 's2.rounds[1].hints[1]', L3("show qachon chaqiriladi — forEach ishlashidan oldinmi yoki forEach o'zi chaqirgandami?", 'Когда вызывается show — ещё до forEach или когда его вызывает сам forEach?', 'When does show get called, before forEach starts or when forEach calls it?'));
tx(C, 's2.rounds[2].right', L3("Parametrsiz ham uch marta!", 'И без параметра — три раза!', 'Three times, even without a parameter!'));
tx(C, 's2.rounds[2].no.once', L3("forEach funksiyani har bir element uchun chaqiradi, unda parametr bo'lmasa ham.", 'forEach вызывает функцию для каждого элемента, даже если параметра у неё нет.', 'forEach calls the function for each element, even if it has no parameter.'));
tx(C, 's2.rounds[2].no.noParamErr', L3("Qizil xabar yo'q: parametrsiz funksiyada elementni soladigan joy yo'q, xolos.", 'Красного нет: функции без параметра просто некуда положить элемент.', 'No red: a function without a parameter just has nowhere to put the element.'));
tx(C, 's2.rounds[2].no.silent3', L3("Uch marta chaqirildi — funksiya sarlavhasi yonidagi yozuvga qarang.", 'Вызовов три — посмотри на надпись у заголовка функции.', 'There were three calls. Look at the label by the function’s first line.'));
tx(C, 's2.rounds[2].why', L3("forEach funksiyani massivda nechta element bo'lsa, shuncha marta chaqiradi. Element bilan nima qilishni funksiyaning o'zi hal qiladi.", 'forEach вызывает функцию столько раз, сколько элементов. Что делать с элементом, решает сама функция.', 'forEach calls the function as many times as there are elements. What to do with each element is up to the function.'));
tx(C, 's2.rounds[2].twin.why', L3("Parametr nomi istalgancha bo'lishi mumkin: x ham har bir ismni navbat bilan oladi.", 'Имя параметра любое: x тоже получает каждое имя по очереди.', 'The parameter can have any name: x gets each name in turn too.'));
tx(C, 's2.rounds[2].hints[0]', L3("Massivda nechta ism bor?", 'Сколько имён в массиве?', 'How many names are in the array?'));
tx(C, 's2.rounds[2].hints[1]', L3("Funksiyada parametr bo'lmasa, forEach uni chaqirishni to'xtatadimi?", 'Если у функции нет параметра, перестанет ли forEach её вызывать?', 'If the function has no parameter, does forEach stop calling it?'));
tx(C, 's2.hint3', L3("Yonib turgan bashoratga qarang va unga kodning qaysi qatori olib kelishini toping.", 'Посмотри на подсвеченное предсказание и найди, какая строка кода к нему ведёт.', 'Look at the highlighted prediction and find which code line leads to it.'));
tx(C, 's2.twinNo', L3("Funksiya sarlavhasi yonidagi yozuvga va konsolga qarang.", 'Смотри на надпись у заголовка функции и на консоль.', 'Look at the label by the function’s first line and at the console.'));
tx(C, 's2.ok', L3("Endi forEach nima qilishini oldindan bilasiz!", 'Теперь ты заранее знаешь, что сделает forEach!', 'Now you know ahead of time what forEach will do!'));

// ── S3 · показ ──
tx(C, 's3.say', L3("Turnirda yangi tugma: «Hammasini belgilash». Bosilsa, har bir band oltin rangga kirishi kerak. Kim kimni chaqirishini kuzating.", 'На турнире новая кнопка — «Отметить всех». По нажатию каждый пункт должен стать золотым. Следи, кто кого вызывает.', 'The tournament has a new button: “Mark all”. When it’s tapped, every item should turn gold. Watch who calls whom.'));
tx(C, 's3.ask', L3("Kim kimni chaqirishini kuzating", 'Следи, кто кого вызывает', 'Watch who calls whom'));
tx(C, 's3.askDone', L3("Tugma — markAll, markAll — har bir mark", 'Кнопка — markAll, markAll — каждый mark', 'The button calls markAll, markAll calls each mark'));
tx(C, 's3.steps[0]', L3("Ikkita funksiya. mark bitta band bilan nima qilishni aytadi. markAll tugma bosilganda hamma bandlarni topadi va forEach bilan har biriga mark funksiyasini chaqiradi.", 'Две функции. mark говорит, что сделать с одним пунктом. markAll по нажатию находит все пункты и через forEach вызывает mark для каждого.', 'Two functions. mark says what to do with one item. markAll finds all the items when the button is tapped and uses forEach to call mark for each one.'));
tx(C, 's3.steps[1]', L3("Bandlarni tugma bosilganda qidiramiz — o'tgan darsdagidek, items ro'yxati har bosishda qaytadan yig'iladi.", 'Пункты ищем по нажатию — как в прошлом уроке, список items собирается заново при каждом нажатии.', 'We look for the items when the button is tapped. Like last lesson, the items list is gathered again on every tap.'));
tx(C, 's3.steps[2]', L3("Parametrga istalgan nom berish mumkin: item ham, x ham. forEach unga navbatdagi elementni soladi.", 'Имя параметра любое: item, x — forEach кладёт в него очередной элемент.', 'The parameter can have any name, item or x: forEach puts the next element into it.'));
tx(C, 's3.help[0]', L3("markAll funksiyasini kim chaqiradi, mark funksiyasini-chi?", 'Кто вызывает markAll, а кто — mark?', 'Who calls markAll, and who calls mark?'));
tx(C, 's3.help[1]', L3("Tugma markAll funksiyasini chaqiradi, markAll esa forEach orqali har bir band uchun mark funksiyasini chaqiradi.", 'Кнопка вызывает markAll, а markAll через forEach вызывает mark для каждого пункта.', 'The button calls markAll, and markAll uses forEach to call mark for each item.'));
tx(C, 's3.help[2]', L3("Hayotda: direktor sinf rahbariga «hammaga xabar bering» deydi, sinf rahbari esa har bir o'quvchiga aytib chiqadi. Tugma — direktor, markAll — sinf rahbari, mark — bitta o'quvchiga aytish.", 'В жизни: директор говорит классному руководителю «предупредите всех», а тот говорит каждому ученику. Кнопка — директор, markAll — классный руководитель, mark — сказать одному ученику.', 'In real life: the principal tells the class teacher “let everyone know”, and the teacher tells each student. The button is the principal, markAll is the teacher, and mark is telling one student.'));
