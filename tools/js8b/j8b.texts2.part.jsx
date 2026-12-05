// Правки редактора (раздел 5 + 5.3) и решения методиста 03 (раздел 4) поверх авто-текстов из 02-redaktor.md.
// rp — замена куска строки (апостроф ’ и ' считаются одним), падает, если кусок не найден.
const getp = (root, path) => path.replace(/\[(\d+)\]/g, '.$1').split('.').reduce((o, k) => o[k], root);
const rp = (root, path, lang, was, now) => {
  const o = getp(root, path);
  const hit = (s) => (o[lang].indexOf(s) >= 0 ? s : null);
  const w = hit(was) || hit(was.replace(/'/g, '’'));
  if (!w) throw new Error('rp: не найдено ' + path + ' ' + lang + ': ' + was);
  o[lang] = o[lang].replace(w, lang === 'en' ? now.replace(/'/g, '’') : now);
};
// ── 5.2 замены ──
tx(C, 'e2.ask', L3("return: funksiya javob qaytaradi", 'return: функция отдаёт ответ', 'return: the function gives an answer back'));
tx(C, 'h2.say[0]', L3("Salom! O'tgan dars oxirida so'radim: funksiya javobni dasturga qaytarib bersa-chi? Menimcha, bonus funksiyasi buni allaqachon qiladi. Qarang: to'rtinchi qatorda uni to'g'ridan-to'g'ri console.log qavslari ichida chaqiryapman. Funksiya o'ttiz tanga deb yozadi, demak, uning javobi shu! Tashqaridagi console.log esa shu javobni yana bir marta ko'rsatadi: konsolda ikki marta o'ttiz tanga chiqadi! Sizningcha-chi? Taxmin qiling.",
  'Привет! В конце прошлого урока я спросил: а если функция отдаст ответ обратно в программу? По-моему, bonus это уже умеет. Смотри: в четвёртой строке я вызываю её прямо в скобках console.log. Функция напишет «тридцать монет» — значит, это и есть её ответ! А внешний console.log покажет этот ответ ещё раз: в консоли будет два раза «тридцать монет»! А ты как думаешь? Угадай.',
  'Hi! At the end of last lesson I asked: what if a function could hand its answer back to the program? I think bonus already does that. Look: on line four I’m calling it right inside the brackets of console.log. The function will print thirty coins, so that must be its answer! And the outer console.log will show that answer once more: the console will show thirty coins twice! What do you think? Make a guess.'));
rp(C, 'h2.say[1]', 'uz', "Ishonchim komil edi…", "Men esa ikki marta o'ttiz tanga chiqadi, deb turgandim…");
rp(C, 'h2.say[1]', 'ru', "Я был уверен…", "А я ждал два раза «тридцать монет»…");
rp(C, 'h2.say[1]', 'en', "I was so sure…", "And I was expecting thirty coins twice…");
rp(C, 's3.rounds[0].no.kodi', 'uz', "Men ham shunday o'ylagandim!", "Men ham xuddi shuni tanlagan bo'lardim!");
rp(C, 's3.rounds[0].no.kodi', 'ru', "Так думал и я!", "Я бы тоже это выбрал!");
rp(C, 's3.rounds[0].no.kodi', 'en', "That's what I thought too!", "I'd have picked that too!");
rp(C, 's3.riddle', 'uz', "Mana, qayerda adashgan ekanman!", "Endi tushundim, qayerda adashibman!");
rp(C, 's3.riddle', 'ru', "Вот где я ошибся!", "Теперь понятно, где я ошибся!");
rp(C, 's3.riddle', 'en', "So that's where I went wrong!", "Now I see where I went wrong!");
rp(C, 'e2.say[0].text', 'uz', "Bu gal ham adashgan ekanman!", "O'shanda qattiq adashgan ekanman!");
rp(C, 'e2.say[0].text', 'ru', "Опять ошибся!", "Тогда я здорово ошибся!");
rp(C, 'e2.say[0].text', 'en', "Wrong again!", "I got that badly wrong back then!");
rp(C, 's3.say', 'uz', "Birinchi kod topishmog'imni tekshiradi: funksiya ichida return yo'q, faqat console.log bor.", "Birinchi kod bilan topishmog'imni sinab ko'ramiz: funksiya ichida return yo'q, faqat console.log turibdi.");
rp(C, 's3.say', 'ru', "Первый код проверяет мою загадку: в функции нет return, есть только console.log.", "Первым кодом проверим мою загадку: в функции нет return, есть только console.log.");
rp(C, 's3.say', 'en', "The first code tests my riddle: there's no return in the function, only console.log.", "The first code puts my riddle to the test: there's no return in the function, only console.log.");
rp(C, 's7.ok', 'uz', "Mana, tuzaldi! Uchala kod ham ishladi:", "Do'kon yana ishlayapti! Uchala kod ham ishladi:");
rp(C, 's7.ok', 'ru', "Вот, исправлено! Все три кода работают:", "Лавка снова работает! Все три кода работают:");
rp(C, 's7.ok', 'en', "There, fixed! All three codes work:", "The shop's working again! All three codes work:");
rp(C, 's1.steps[3]', 'uz', "Bu yerda matnga qo'shib, konsolga chiqardi.", "Bu yerda uni matnga yopishtirib, konsolga chiqardi.");
rp(C, 's1.help[0]', 'uz', "qaytish qadamida chaqirish yonida javob paydo bo'ladi", "qaytish qadamida chaqiradigan qator yonida javob paydo bo'ladi");
tx(C, 's5.msgs.name', L3("Bunday nomli funksiya yo'q. Birinchi qatordagi nomga qarang: katta-kichik harflari ham bir xil bo'lsin.",
  'Функции с таким именем нет. Посмотри на имя в первой строке: большие и маленькие буквы тоже должны совпасть.',
  'There’s no function with that name. Look at the name on line one: capital and small letters must match too.'));
tx(C, 's2.msgs.name', L3("Funksiya ichida bunday quti yo'q. Tangalar coins parametrida turibdi: birinchi qatorga qarang.",
  'Такой коробки внутри функции нет. Монеты лежат в параметре coins — посмотри на первую строку.',
  'There’s no such box inside the function. The coins are in the coins parameter: look at line one.'));
tx(C, 's8.hints[2]', L3("Namunaga qarang: cakes funksiyasi tortlar narxini qaytaradi. O'zingiznikini tanlagan mahsulotingiz uchun yozing.",
  'Посмотри на образец: функция cakes отдаёт цену тортов. Свою напиши для выбранного товара.',
  'Look at the example: the cakes function returns the price of cakes. Write yours for the item you picked.'));
// ── 5.3 и решение 03 (раздел 4): новые причины и ключи ──
tx(C, 's2.rounds[0].msgs.dup', L3("Ko'paytirish kodda allaqachon bor. Bo'sh joyga faqat bitta so'z yozing.", 'Умножение уже есть в коде. В пропуск впиши только одно слово.', 'The multiplication is already in the code. Type just one word into the gap.'));
tx(C, 's2.rounds[1].msgs.hidden', L3("Yigirma besh bilan to'g'ri chiqdi, lekin yetti bilan o'n to'rt chiqishi kerak edi. Jadvalga qarang.", 'С двадцатью пятью вышло верно, а с семью должно было выйти четырнадцать. Посмотри на таблицу.', 'It worked with twenty-five, but with seven it should have been fourteen. Look at the table.'));
tx(C, 's2.rounds[1].msgs.extra', L3("Konsolda ortiqcha qator bor. Funksiya javobni faqat qaytarsin, ko'rsatish shart emas.", 'В консоли лишняя строка. Пусть функция только отдаёт ответ, показывать не нужно.', 'There’s an extra line in the console. The function only needs to return the answer, not show it.'));
tx(C, 's5.rounds[0].msgs.other', C.s5.msgs.other);
tx(C, 's5.rounds[1].msgs.count', C.s5.rounds[0].msgs.count);
tx(C, 's5.rounds[0].example', L3('speed(2)', 'speed(2)', 'speed(2)'));
tx(C, 's8.msgs.noBox', L3("Bu yerda bunday quti yo'q. Qavs ichiga sonning o'zini yozing.", 'Здесь такой коробки нет. В скобки впиши само число.', 'There’s no such box here. Put the number itself in the brackets.'));
tx(C, 's8.msgs.other', L3("Konsolda qizil xabar chiqdi. Ikkala bo'sh joyni tekshiring: ichida return va hisob, pastda nom va qavs ichida son.", 'В консоли красное сообщение. Проверь оба пропуска: внутри — return и расчёт, внизу — имя и число в скобках.', 'There’s a red message in the console. Check both gaps: return and a calculation inside, a name with a number in brackets below.'));
rp(C, 'e2.say[6].text', 'uz', "o'qlar", "kalitlar");
rp(C, 'e2.say[6].text', 'ru', "стрелы", "ключи");
rp(C, 'e2.say[6].text', 'en', "arrows", "keys");
// ── решения Урока 11, на которые ссылается решение: below, hint3, hint3Line ──
tx(C, 's7.below', L3("Bu qator umuman ishga tushmadi: kodda shunday xato bo'lsa, JavaScript birorta qatorni ham bajarmaydi. Qizil xabar yonidagi raqamga qarang.",
  'Эта строка даже не запустилась: при такой ошибке JavaScript не выполняет ни одной строки. Посмотри на номер у красного сообщения.',
  'This line didn’t even run: with an error like this, JavaScript runs no lines at all. Look at the number next to the red message.'));
tx(C, 's7.hint3', L3("Yonib turgan tuzatishni tanlang.", 'Выбери подсвеченное исправление.', 'Pick the highlighted fix.'));
tx(C, 's7.hint3Line', L3("Yonib turgan qatorni bosing.", 'Нажми подсвеченную строку.', 'Tap the highlighted line.'));
