// Тексты Урока 38, часть 1: подписи, страницы, OUT, H2, S1, S2 (docs/resheniya-js/urok-38: 03 > 02 разд. 5 > 4 > 3 > 01; тексты — из 02 раздел 3). Подписи экранов, поля ask / askDone и тексты, которых нет в 02 (right, why, fixNo, msgOk), — добавлены исполнителем.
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
tx(JEX, 'notOnPage', L3("sahifada emas edi — hech narsa o'zgarmadi", 'его и так не было на странице — ничего не изменилось', 'it wasn’t on the page, so nothing changed'));tx(UI, 'next', L3("Tasodifiy sonlar: Math.random va Math.floor", 'Случайные числа: Math.random и Math.floor', 'Random numbers: Math.random and Math.floor'));
tx(UI, 'plusToo', L3("Plyus bilan ham ishlaydi, lekin shablon qisqaroq", 'С плюсом тоже работает, но шаблон короче', 'Pluses work too, but a template is shorter'));
tx(UI, 'slot', L3("qo'yish joyi", 'место вставки', 'slot'));
tx(UI, 'hiddenRows', L3("Boshqa ma'lumot", 'Другие данные', 'Other data'));
tx(UI, 'didWhat', L3('Nima chiqdi', 'Что вышло', 'What came out'));
tx(UI, 'pickTable', L3('Tekshiruvlar jadvali', 'Таблица проверок', 'Checks table'));
tx(OUT, 'tourH1', L3('Kodi Run', 'Kodi Run', 'Kodi Run'));
tx(OUT, 'cardH1', L3('Kartochka', 'Карточка', 'Card'));
tx(OUT, 'shopH1', L3("Do'kon", 'Лавка', 'Shop'));
tx(OUT, 'boardH1', L3('Tablo', 'Табло', 'Scoreboard'));
tx(OUT, 'vali', L3('Vali', 'Ваня', 'Ben'));
tx(OUT, 'sara', L3('Sara', 'Аня', 'Amy'));
tx(OUT, 'kodi', L3('Kodi', 'Коди', 'Kodi'));
tx(OUT, 'madina', L3('Madina', 'Маша', 'Mia'));
tx(OUT, 'sardor', L3('Sardor', 'Саша', 'Sam'));
tx(OUT, 'item', L3('Qilich', 'Меч', 'Sword'));
tx(OUT, 'key', L3('Kalit', 'Ключ', 'Key'));
tx(OUT, 'apple', L3('Olma', 'Яблоко', 'Apple'));
tx(OUT, 'bread', L3('Non', 'Хлеб', 'Bread'));
tx(OUT, 'hello', L3("Salom, {n}! Sizda {c} tanga.", 'Привет, {n}! У тебя {c} монет.', 'Hi, {n}! You have {c} coins.'));
tx(OUT, 'check', L3("Siz {k} ta {t} oldingiz: {s} tanga", 'Куплено: {t}, {k} шт., {s} монет', 'You bought {k} {t}: {s} coins'));
tx(OUT, 'profile', L3("{n} · {l}-daraja · {c} tanga", '{n} · уровень {l} · {c} монет', '{n} · level {l} · {c} coins'));
tx(OUT, 'receipt', L3("{k} ta {t} = {s} tanga", '{t}: {k} шт. = {s} монет', '{k} {t} = {s} coins'));
tx(OUT, 'greet', L3("Tug'ilgan kuning bilan, {n}! Endi {a} yoshdasan", 'С днём рождения, {n}! Тебе уже {a}', 'Happy birthday, {n}! You are {a} now'));
tx(OUT, 'toLevel', L3("Keyingi darajagacha: {x}", 'До следующего уровня: {x}', 'To the next level: {x}'));
tx(OUT, 'total', L3("Jami: {x}", 'Итого: {x}', 'Total: {x}'));
tx(OUT, 'ta', L3("{x}ta", '{x}шт', '{x}pcs'));
tx(OUT, 'hi', L3("Salom, {n}!", 'Привет, {n}!', 'Hi, {n}!'));
tx(OUT, 'coinsLine', L3("Tangalar: {x}", 'Монеты: {x}', 'Coins: {x}'));
tx(OUT, 'powerLine', L3("{n}: {p} kuch", '{n}: сила {p}', '{n}: power {p}'));
tx(OUT, 'daraja', L3("Daraja: {x}", 'Уровень: {x}', 'Level: {x}'));
tx(OUT, 'som', L3("so'm", 'сум', 'coins'));
// ── Подписи экранов ──
[['h2', L3("Qo'shtirnoqda?", 'В кавычках?', 'In quotes?')], ['s1', L3("Bitta narsa o'zgardi", 'Одно изменение', 'One change')], ['s2', L3('Nima chiqadi?', 'Что выйдет?', 'What comes out?')],
  ['s3', L3("Kartochka yozamiz", 'Пишем карточку', 'Writing a card')], ['s4', L3("Shablon qayerda?", 'Где шаблон?', 'Where it goes')], ['s5', L3("Do'kon cheki", 'Чек лавки', 'Shop receipt')],
  ['s6', L3('Topib tuzating', 'Найди и почини', 'Find and fix')], ['s7', L3("Sizning kartochkangiz", 'Твоя карточка', 'Your card')], ['e2', L3('Xulosa', 'Итог', 'Summary')]].forEach((x) => tx(C, x[0] + '.eyebrow', x[1]));

// ── H2 · мост E2 Урока 37 ──
tx(C, 'h2.say[0]', L3("Qutini to'g'ridan-to'g'ri matn ichiga, pluslarsiz qo'yib bo'lmaydimi? Men pluslarsiz yozib ko'rdim: qutilar nomini dollar belgisi va figurali qavs ichiga qo'ydim. Konsolda nima chiqadi? Qani, o'ylab ko'ring!",
  'А можно вставить коробку прямо в текст, без плюсов? Я попробовал без плюсов: имена коробок поставил в знак доллара и фигурные скобки. Что выйдет в консоли? Ну-ка, подумай!',
  'Can we put a box right inside the text, without pluses? I tried it without pluses: I put the box names inside a dollar sign and curly braces. What comes out in the console? Go on, think about it!'));
tx(C, 'h2.ask', L3("Konsolga nima chiqishini tanlang", 'Выбери, что появится в консоли', 'Pick what the console will show'));
tx(C, 'h2.right', L3("Topdingiz: matn qanday bo'lsa, shunday chiqdi.", 'Верно: текст вышел как есть.', 'Right: the text came out as it is.'));
tx(C, 'h2.wrong', L3("Konsolda matn qanday yozilgan bo'lsa, shunday chiqdi.", 'В консоли текст вышел ровно как написан.', 'The console shows the text exactly as written.'));
tx(C, 'h2.say[1]', L3("Ism ham, son ham qo'yilmadi! Dollar belgisi shundoq turibdi. Nega ishlamadi?", 'Ни имя, ни число не вставились! Знак доллара так и стоит. Почему не сработало?', 'Neither the name nor the number went in! The dollar sign is just sitting there. Why didn’t it work?'));
tx(C, 'h2.askDone', L3("Topishmoq: qo'yish joyi har qanday qo'shtirnoqda ishlaydimi?", 'Загадка: место вставки работает в любых кавычках?', 'Riddle: does a slot work in any quotes?'));

// ── S1 · показ ──
tx(C, 's1.say', L3("Keling, bitta narsani o'zgartiramiz — qo'shtirnoqni.", 'Давай поменяем одно — кавычки.', 'Let’s change one thing: the quotes.'));
tx(C, 's1.ask', L3("Qo'shtirnoq turiga va konsolga qarang", 'Смотри на вид кавычек и консоль', 'Watch the kind of quotes and the console'));
tx(C, 's1.askDone', L3("Qo'yish joyi teskari qo'shtirnoqda ishlaydi", 'Место вставки работает в обратных кавычках', 'A slot works inside backticks'));
tx(C, 's1.riddle', L3("Mana! Endi Vali ham, ellik ham joyida. Qo'yish joyi faqat teskari qo'shtirnoq ichida ishlaydi. Oddiy qo'shtirnoqda dollar belgisi — oddiy harf, xolos.",
  'Вот! Теперь и Ваня, и пятьдесят на месте. Место вставки работает только в обратных кавычках. В обычных кавычках знак доллара — просто символ.',
  'There! Now Ben and fifty are both in place. A slot only works inside backticks. In ordinary quotes, a dollar sign is just a character.'));
tx(C, 's1.steps[0]', L3("Plyus bilan va shablon bilan — natija bir xil. Shablonda plyus ham, ortiqcha qo'shtirnoq ham yo'q.", 'С плюсом и шаблоном — результат одинаковый. В шаблоне нет ни плюсов, ни лишних кавычек.', 'With pluses and with a template, the result is the same. The template has no pluses and no extra quotes.'));
tx(C, 's1.steps[1]', L3("Qo'yish joyiga hisob ham yozsa bo'ladi: yuzdan tangalarni ayirdik. Obyektning xususiyati ham sig'adi.", 'В место вставки можно написать и расчёт: из ста вычли монеты. И свойство объекта тоже помещается.', 'You can put a calculation in a slot too: we took the coins away from a hundred. An object’s property fits as well.'));
tx(C, 's1.steps[2]', C.s1.riddle);
tx(C, 's1.help[0]', L3("Qo'shtirnoqlarga va konsolga qarang.", 'Смотри на кавычки и консоль.', 'Look at the quotes and the console.'));
tx(C, 's1.help[1]', L3("Teskari qo'shtirnoq ichida qo'yish joyi qiymat bilan almashadi. Oddiy qo'shtirnoqda — yo'q.", 'В обратных кавычках место вставки заменяется значением. В обычных — нет.', 'Inside backticks, a slot is replaced by the value. In ordinary quotes, it isn’t.'));
tx(C, 's1.help[2]', L3("Hayotda: bo'sh kataklari bor blanka. «Ism» katagiga ismni yozasiz — tayyor.", 'В жизни: бланк с пустыми клетками. Вписываешь имя в клетку «Имя» — готово.', 'In real life: a form with empty boxes. You write your name in the “Name” box, and it’s done.'));

// ── S2 · что выйдет ──
tx(C, 's2.say', L3("Endi siz ayting: konsolda nima chiqadi?", 'Теперь ты скажи: что выйдет в консоли?', 'Now you say: what comes out in the console?'));
tx(C, 's2.ask', L3("Konsol nima chiqarishini tanlang", 'Выбери, что выведет консоль', 'Pick what the console will show'));
tx(C, 's2.rounds[0].right', L3("To'g'ri: so'zlar yopishdi!", 'Верно: слова слиплись!', 'Right: the words stuck together!'));
tx(C, 's2.rounds[0].no.space', L3("Qo'yish joylari orasida bo'sh joy yo'q — so'zlar yopishib ketadi.", 'Между местами вставки нет пробела — слова слипаются.', 'There’s no space between the slots, so the words stick together.'));
tx(C, 's2.rounds[0].no.raw', L3("Bu teskari qo'shtirnoq — qo'yish joylari ishlaydi.", 'Это обратные кавычки — места вставки работают.', 'These are backticks, so the slots work.'));
tx(C, 's2.rounds[0].no.err', L3("Qizil xabar yo'q: ikkala quti ham bor.", 'Красного нет: обе коробки есть.', 'No red message: both boxes exist.'));
tx(C, 's2.rounds[0].twin.why', L3("Son va «ta» orasida bo'sh joy yo'q edi.", 'Между числом и текстом не было пробела.', 'There was no space between the number and the text.'));
tx(C, 's2.rounds[0].hints[0]', L3("Qo'yish joylari orasida nima bor?", 'Что между местами вставки?', 'What’s between the slots?'));
tx(C, 's2.rounds[0].hints[1]', L3("Bo'sh joyni kim qo'yadi?", 'Кто ставит пробел?', 'Who puts in the space?'));
tx(C, 's2.rounds[1].right', L3("To'g'ri: hisob bajarildi!", 'Верно: расчёт выполнился!', 'Right: the calculation ran!'));
tx(C, 's2.rounds[1].no.text', L3("Qo'yish joyi ichida JavaScript hisoblaydi — matn emas.", 'Внутри места вставки JavaScript считает — это не текст.', 'Inside a slot, JavaScript calculates; it isn’t text.'));
tx(C, 's2.rounds[1].no.glue', L3("Bu yerda ikkalasi ham son — ko'paytiriladi.", 'Здесь оба — числа, они умножаются.', 'Both are numbers here, so they multiply.'));
tx(C, 's2.rounds[1].no.raw', L3("Teskari qo'shtirnoq — qo'yish joyi ishlaydi.", 'Обратные кавычки — место вставки работает.', 'Backticks, so the slot works.'));
tx(C, 's2.rounds[1].twin.why', L3("Ellikka o'n qo'shildi — oltmish.", 'К пятидесяти прибавили десять — шестьдесят.', 'Ten was added to fifty: sixty.'));
tx(C, 's2.rounds[1].hints[0]', L3("Qo'yish joyi ichida nima yozilgan?", 'Что написано внутри места вставки?', 'What’s written inside the slot?'));
tx(C, 's2.rounds[1].hints[1]', L3("JavaScript buni matn deb oladimi yoki hisoblaydimi?", 'JavaScript берёт это как текст или считает?', 'Does JavaScript treat it as text, or calculate it?'));
tx(C, 's2.rounds[2].right', L3("To'g'ri: matn qanday bo'lsa, shunday!", 'Верно: текст как есть!', 'Right: the text as it is!'));
tx(C, 's2.rounds[2].no.works', L3("Bu bittalik qo'shtirnoq — qo'yish joyi ishlamaydi.", 'Это одинарные кавычки — место вставки не работает.', 'These are single quotes, so the slot doesn’t work.'));
tx(C, 's2.rounds[2].no.err', L3("Qizil xabar yo'q: bu shunchaki matn.", 'Красного нет: это просто текст.', 'No red message: it’s just text.'));
tx(C, 's2.rounds[2].no.empty', L3("Hech narsa o'chmaydi: matn qanday bo'lsa, shunday chiqadi.", 'Ничего не пропадает: текст выходит как есть.', 'Nothing disappears: the text comes out as it is.'));
tx(C, 's2.rounds[2].twin.why', L3("Oddiy qo'shtirnoqda ham qo'yish joyi ishlamaydi.", 'В обычных кавычках место вставки тоже не работает.', 'A slot doesn’t work in ordinary quotes either.'));
tx(C, 's2.rounds[2].hints[0]', L3("Qanday qo'shtirnoq turibdi?", 'Какие стоят кавычки?', 'What kind of quotes are there?'));
tx(C, 's2.rounds[2].hints[1]', L3("Qo'yish joyi qaysi qo'shtirnoqda ishlaydi?", 'В каких кавычках работает место вставки?', 'Which quotes make a slot work?'));
tx(C, 's2.rounds[0].why', L3("Bo'sh joyni shablon o'zi qo'ymaydi: nima yozsangiz, shu chiqadi.", 'Пробел шаблон сам не ставит: что написал, то и выйдет.', 'A template doesn’t add a space for you: what you write is what comes out.'));
tx(C, 's2.rounds[1].why', L3("Qo'yish joyi ichida JavaScript hisoblaydi: narx ikkiga ko'paytirildi.", 'Внутри места вставки JavaScript считает: цену умножили на два.', 'Inside a slot, JavaScript calculates: the price was doubled.'));
tx(C, 's2.rounds[2].why', L3("Oddiy qo'shtirnoqda dollar belgisi — oddiy harf.", 'В обычных кавычках знак доллара — просто символ.', 'In ordinary quotes, a dollar sign is just a character.'));
tx(C, 's2.twinNo', L3("Qo'shtirnoq turiga va Hisobga qarang.", 'Посмотри на вид кавычек и «Расчёт».', 'Look at the kind of quotes and at Calculation.'));
tx(C, 's2.hint3', L3("Yonib turgan bashoratga qarang va unga kodning qaysi qatori olib kelishini toping.", 'Посмотри на подсвеченное предсказание и найди, какая строка кода к нему ведёт.', 'Look at the highlighted prediction and find which line of code leads to it.'));
tx(C, 's2.ok', L3("Qo'yish joyining sirini bilasiz!", 'Теперь ты знаешь секрет места вставки!', 'Now you know the secret of the slot!'));
