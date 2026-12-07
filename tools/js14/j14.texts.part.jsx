// Тексты экранов — дословно docs/resheniya-js/urok-25/02-redaktor.md (раздел 3) с правками раздела 4 и заменами 03 (п. 4).
// Ссылки «= Урок 23 / 11», новые ключи 03 п. 4.1 и печатные тексты страниц — в j14.texts2.part.jsx.
tx(UI, "next", L3("Elementning class va ko'rinishini o'zgartiramiz", 'Меняем классы и вид', 'Changing classes and appearance'));
tx(UI, "colPage", L3('Sahifada', 'На странице', 'On the page'));
tx(UI, "target", L3('Kerak', 'Нужно', 'Goal'));
tx(OUT, "redErr", L3('Qizil xato', 'Красная ошибка', 'A red error'));
// мини-страницы S3 (печатно)
tx(OUT, "pageSays", L3('Sahifada: «{t}»', 'На странице: «{t}»', 'On the page: “{t}”'));
tx(OUT, "pageSame", L3("Sahifa o'zgarmadi", 'Страница не поменялась', 'The page didn’t change'));
tx(OUT, "pEmpty", L3("Abzas bo'sh qoldi", 'Абзац опустел', 'The paragraph went blank'));
tx(OUT, "hEmpty", L3("Sarlavha bo'sh qoldi", 'Заголовок опустел', 'The heading went blank'));
tx(OUT, "pageSameQuiet", L3("Sahifa o'zgarmadi, xabar yo'q", 'Страница не поменялась, сообщений нет', 'The page didn’t change, no messages'));
tx(OUT, "conSame", L3("Konsolda: «{t}», sahifa o'zgarmadi", "В консоли: «{t}», страница не поменялась", "In the console: “{t}”, the page didn’t change"));
tx(OUT, "conSays", L3('Konsolda: «{t}»', 'В консоли: «{t}»', 'In the console: “{t}”'));
// лавка — OUT Урока 24 без изменений; новые строки
tx(OUT, "bazaar", L3('Bozor', 'Базар', 'Bazaar'));
tx(OUT, "coinsLabel", L3('Tangalar: ', 'Монеты: ', 'Coins: '));
tx(OUT, "sold", L3('Sotildi', 'Продано', 'Sold'));
tx(OUT, "hello", L3('Salom', 'Привет', 'Hello'));
tx(OUT, "records", L3('Rekordlar', 'Рекорды', 'Records'));
tx(OUT, "points", L3(' ochko', ' очков', ' points'));
tx(OUT, "dash", L3('—', '—', '—'));
// карточки S8
tx(C, "s8.cards", [L3('Uy hayvoni', 'Питомец', 'Pet'), L3('Mashina', 'Машина', 'Car'), L3('Qahramon', 'Герой', 'Hero')]);
tx(OUT, "ageLabel", L3('Yoshi: ', 'Возраст: ', 'Age: '));
tx(OUT, "speedLabel", L3('Tezlik: ', 'Скорость: ', 'Speed: '));
tx(OUT, "petName", L3('Momiq', 'Пушок', 'Fluffy'));
tx(OUT, "carName", L3('Chaqmoq', 'Молния', 'Lightning'));
tx(OUT, "heroName", L3('Kodi', 'Коди', 'Kodi'));

// S1 — HOOK «Монеты не меняются»
tx(C, "s1.eyebrow", L3("Tangalar o'zgarmayapti", 'Монеты не меняются', 'The coins won’t change'));
tx(C, "s1.ask", L3("Kodni ishga tushiring", 'Запусти код', 'Run the code'));
tx(C, "s1.askDone", L3('Topishmoq: coinsEl = "Tangalar: 60" sahifadagi matnni o\'zgartiradimi?', 'Загадка: coinsEl = "Монеты: 60" поменяет текст на странице?', 'Riddle: will coinsEl = "Coins: 60" change the text on the page?'));
tx(C, "s1.say", L3("So'zimning ustidan chiqaman: bugun sahifa biz xohlagan gapni aytadi! Qahramon qalqonni sotdi, tangalar oltmishta bo'ldi, do'kon esa hamon ellik deb yozib turibdi. Oldin tangalar abzasini topamiz. Ishga tushiring!",
  'Держу слово: сегодня страница заговорит нашими словами! Герой продал щит, монет стало шестьдесят, а лавка всё пишет пятьдесят. Сначала найдём абзац с монетами. Запускай!',
  'I keep my word: today the page will say what we want! The hero sold the shield and now has sixty coins, but the shop still says fifty. First let’s find the coins paragraph. Run it!'));
tx(C, "s1.two", L3("Abzas ko'k ramkada turibdi, xotirada esa coinsEl qutisi bor.", 'Абзац в синей рамке, а в «Памяти» — коробка coinsEl.', 'The paragraph is in a blue frame, and Memory has the coinsEl box.'));
tx(C, "s1.riddle", L3("Bu yog'i oson! Quti abzasning o'zi-ku. Unga yangi matn solaman: coinsEl, tenglik belgisi, qo'shtirnoqda Tangalar oltmish. Sahifada shu zahoti oltmish bo'ladi. Boshqacha bo'lishi mumkin emas!",
  'Дальше просто! Коробка — это и есть абзац. Положу в неё новый текст: coinsEl, знак равно, в кавычках «Монеты шестьдесят». И на странице сразу станет шестьдесят. По-другому и быть не может!',
  'The rest is easy! The box is the paragraph itself. I’ll put new text in it: coinsEl, an equals sign, and in quotes, Coins sixty. And the page will say sixty right away. It can’t be any other way!'));

// S2 — показ «Текст внутри элемента»
tx(C, "s2.eyebrow", L3("Element ichidagi matn", 'Текст внутри элемента', 'The text inside an element'));
tx(C, "s2.ask", L3("Kuzatib turing: abzasda nima o'zgaradi, qutida va index.html faylida-chi?", 'Следи: что меняется в абзаце, а что — в коробке и в index.html?', 'Keep watching: what changes in the paragraph, and what about the box and index.html?'));
tx(C, "s2.askDone", L3('coinsEl.textContent — o\'qish; coinsEl.textContent = "…" — yozish', 'coinsEl.textContent — прочитать; coinsEl.textContent = "…" — записать', 'coinsEl.textContent: read; coinsEl.textContent = "…": write'));
tx(C, "s2.say", L3("Element ichidagi matnni qanday olishni va unga yangisini qanday solishni ko'ramiz. Sahifaga, xotiraga va index.html fayliga qarab turing.", 'Посмотрим, как достают текст из элемента и как кладут новый. Следи за страницей, «Памятью» и файлом index точка html.', 'Let’s see how to take the text out of an element and how to put new text in. Watch the page, Memory and the index dot html file.'));
tx(C, "s2.steps[0]", L3("Har bir elementda textContent xususiyati bor, ya'ni element ichidagi matn degani. Uni obyekt xususiyatidek olamiz: coinsEl nuqta textContent. Konsol abzas matnini ko'rsatdi.",
  'У каждого элемента есть свойство textContent — то есть текст внутри элемента. Достают его как свойство объекта: coinsEl точка textContent. Консоль показала текст абзаца.',
  'Every element has a textContent property: the text inside the element. You get it like an object’s property: coinsEl dot textContent. The console showed the paragraph’s text.'));
tx(C, "s2.steps[1]", L3("textContent nomidan keyin tenglik belgisi va yangi matn qo'ysak, sahifadagi abzas yangi gapni aytadi. coinsEl qutisi o'sha-o'sha: element matni o'zgardi, xolos.",
  'Если после textContent поставить знак равно и новый текст, абзац на странице заговорит по-новому. Коробка coinsEl та же самая: поменялся только текст элемента.',
  'If you put an equals sign and new text after textContent, the paragraph on the page says something new. The coinsEl box is the same as before: only the element’s text changed.'));
tx(C, "s2.steps[2]", L3("index.html fayliga qarang: u yerda hamon ellik. JavaScript brauzerdagi sahifani o'zgartiradi, faylga esa tegmaydi. Har bir ishga tushirish fayldan boshlanadi.",
  'Посмотри на файл index точка html: там по-прежнему пятьдесят. JavaScript меняет страницу в браузере, а файл не трогает. Каждый запуск начинается с файла.',
  'Look at the index dot html file: it still says fifty. JavaScript changes the page in the browser but doesn’t touch the file. Every run starts from the file.'));
tx(C, "s2.steps[3]", L3("Matnni quti bilan qo'shib yozish mumkin: qutidagi son o'zgarsa, yozuv ham o'zgaradi.",
  'Текст можно склеить с коробкой: поменяется число в коробке — поменяется и надпись.',
  'You can glue text to a box: when the number in the box changes, the label changes too.'));
tx(C, "s2.help[0]", L3("Tangalar abzasiga qarang: unda nima bor edi, nima bo'ldi? Xotiradagi quti o'zgardimi?", 'Смотри на абзац с монетами: что в нём было и что стало? Поменялась ли коробка в «Памяти»?', 'Look at the coins paragraph: what did it say, and what does it say now? Did the box in Memory change?'));
tx(C, "s2.help[1]", L3("textContent element ichidagi matnni bildiradi. O'qish: element, nuqta, textContent. O'zgartirish: xuddi shunday, keyin tenglik belgisi va yangi matn.", 'textContent — текст внутри элемента. Читаем: элемент, точка, textContent. Меняем: то же, знак равно, новый текст.', 'textContent is the text inside an element. To read it: the element, a dot, textContent. To change it: the same, then an equals sign and the new text.'));
tx(C, "s2.help[2]", L3("Hayotda ham shunday: stadiondagi tablo. Tabloning o'zi joyida qoladi, faqat undagi raqamlar o'zgaradi.", 'В жизни так же: табло на стадионе. Само табло не меняют, меняют только цифры на нём.', 'Same in life: a stadium scoreboard. The board itself stays put; only the numbers on it change.'));

// S3 — «Что станет со страницей?»
tx(C, "s3.eyebrow", L3("Sahifa nima bo'ladi?", 'Что станет со страницей?', 'What happens to the page?'));
tx(C, "s3.ask", L3("Sahifada nima bo'lishini tanlang", 'Выбери, что будет на странице', 'Pick what will happen on the page'));
tx(C, "s3.say", L3("Navbat sizda, taxmin qiling! Birinchi kod esa mening topishmog'im.", 'Угадывай ты! Первый код — моя загадка.', 'Your guess now! The first code is my riddle.'));
tx(C, "s3.right", [L3('Topqir javob!', 'Находчивый ответ!', 'Clever answer!'), L3('Xuddi shunday!', 'Именно так!', 'Exactly!'), L3('Ana, aynan shu!', 'Вот оно!', 'That’s it!'), L3("To'ppa-to'g'ri!", "Точно!", "Precisely!")]);
tx(C, "s3.twinNo", L3("Qarang, sahifada nima bo'ldi.", 'Смотри, что стало со страницей.', 'Look at what happened to the page.'));
// R1 — разгадка: coinsEl = "Tangalar: 60"
tx(C, "s3.rounds[0].no.kodi", L3("Bu mening javobim edi-ku! Lekin tenglik belgisi to'g'ridan-to'g'ri quti nomidan keyin kelsa, qutiga element o'rniga yangi matn tushadi. Sahifadagi abzas buni sezmadi ham.", 'Это же мой ответ! Но знак равно сразу после имени коробки положил в неё новый текст вместо элемента. Абзац на странице этого даже не заметил.', 'That was my answer! But an equals sign right after the box’s name put new text in the box instead of the element. The paragraph on the page didn’t even notice.'));
tx(C, "s3.rounds[0].no.err", L3("Qutiga yangi qiymat solsa bo'ladi, qizil xabar yo'q. Faqat endi unda element emas, matn turibdi.", 'Положить в коробку новое значение можно, красного нет. Просто в ней теперь текст, а не элемент.', 'You can put a new value in a box, so there’s no red message. It just holds text now, not the element.'));
tx(C, "s3.rounds[0].no.empty", L3("Abzasga hech kim tegmadi: unga bir so'z ham yozilmadi.", 'Абзац никто не трогал: в него не писали ни слова.', 'Nobody touched the paragraph: not a single word was written into it.'));
tx(C, "s3.rounds[0].why", L3("Quti almashdi, sahifa emas. Element matni nuqta va textContent orqali o'zgaradi.", 'Поменялась коробка, а не страница. Текст элемента меняют через точку и textContent.', 'The box changed, not the page. You change an element’s text with a dot and textContent.'));
tx(C, "s3.riddle", L3("Sir shunda ekan! Qutida abzasning o'zi emas, unga olib boradigan yorliq turgan edi. Tenglik belgisi yorliqni chiqarib tashladi va o'rniga matn qo'ydi, sahifa esa qanday bo'lsa, shundayligicha qoldi. Abzas matnini o'zgartirish uchun unga nuqta orqali yetib borish kerak: coinsEl nuqta textContent, tenglik belgisi, yangi matn.",
  'Вот в чём секрет! В коробке лежал не сам абзац, а ярлык, который ведёт к нему. Знак равно выбросил ярлык и положил вместо него текст, а страница осталась как была. Чтобы поменять текст абзаца, до него нужно дойти через точку: coinsEl точка textContent, знак равно, новый текст.',
  'So that’s the secret! The box didn’t hold the paragraph itself, but a label that leads to it. The equals sign threw the label away and put text in its place, and the page stayed just as it was. To change the paragraph’s text, you have to reach it through a dot: coinsEl dot textContent, an equals sign, the new text.'));
tx(C, "s3.rounds[0].twin.why", L3("title qutisiga matn tushdi, sarlavha esa avvalgidek qoldi.", 'В коробку title лёг текст, а заголовок остался прежним.', 'Text went into the title box, and the heading stayed the same.'));
// R2 — регистр: coinsEl.textcontent
tx(C, "s3.rounds[1].no.case", L3("c harfi kichik bo'lsa, bu boshqa nom. JavaScript elementda jimgina yangi xususiyat ochdi, sahifadagi matnga esa tegmadi.", 'С маленькой c это уже другое имя. JavaScript молча завёл у элемента новое свойство, а текст на странице не тронул.', 'With a small c, it’s a different name. JavaScript quietly made a new property on the element and left the text on the page alone.'));
tx(C, "s3.rounds[1].no.err2", L3("Qizil xabar yo'q: yangi xususiyat ochsa bo'ladi. Faqat sahifa uchun uning hech qanday ma'nosi yo'q.", 'Красного нет: новое свойство завести можно. Просто для страницы оно ничего не значит.', 'There’s no red message: you’re allowed to make a new property. It just means nothing to the page.'));
tx(C, "s3.rounds[1].no.empty", C.s3.rounds[0].no.empty);
tx(C, "s3.rounds[1].why", L3("textContent harfma-harf yoziladi. Boshqa harflar bilan bu yangi xususiyat bo'ladi, sahifa uni ko'rmaydi.", 'textContent пишут буква в букву. С другими буквами — новое свойство, и страница его не видит.', 'textContent is written letter for letter. With other letters, it’s a new property, and the page doesn’t see it.'));
tx(C, "s3.rounds[1].twin.why", L3("T harfi katta: bu boshqa nom, sarlavha o'zgarmadi.", 'Большая T — другое имя: заголовок не поменялся.', 'A capital T makes it a different name: the heading didn’t change.'));
// R3 — null: querySelector("#msg")
tx(C, "s3.rounds[2].no.appear", L3("Sahifada id nomi msg bo'lgan element yo'q, JavaScript esa uni o'zi yaratmaydi: qidiruv null berdi.", 'На странице нет элемента с id msg, и JavaScript не создаёт его сам: поиск дал null.', 'There’s no element with the id msg on the page, and JavaScript doesn’t create it by itself: the search gave null.'));
tx(C, "s3.rounds[2].no.silent", L3("Element topilsa, hammasi jimgina o'tgan bo'lardi. Lekin qutida null, undan matnni o'zgartirib bo'lmaydi, shuning uchun qizil xabar chiqadi.", 'Тихо было бы, если бы элемент нашёлся. А в коробке null — у него текст не поменяешь: красное сообщение.', 'It would be quiet if the element had been found. But the box holds null, and you can’t change its text: a red message.'));
tx(C, "s3.rounds[2].no.con", L3("Bu matn konsolga chiqmaydi: uni faqat console.log chiqaradi, bu yerda esa u yo'q.", 'Этот текст в консоль не попадёт: туда пишет только console точка log, а его здесь нет.', 'That text won’t appear in the console: only console dot log writes there, and it isn’t here.'));
tx(C, "s3.rounds[2].why", L3("Qidiruv hech narsa topmadi, qutida null. null esa hech narsa emas: unda matn ham, xususiyat ham yo'q. Shuning uchun qizil xabar chiqadi.", 'Поиск ничего не нашёл, в коробке null. А null — это ничего: у него нет ни текста, ни свойств. Поэтому красное сообщение.', 'The search found nothing, so the box holds null. And null is nothing: it has no text and no properties. That’s why there’s a red message.'));
tx(C, "s3.rounds[2].twin.why", L3("Nuqta class qidiradi, coins esa id nomi. Qutida null, shuning uchun qizil xabar chiqadi.", 'Точка ищет класс, а coins — это id. В коробке null — красное сообщение.', 'A dot looks for a class, but coins is an id. The box holds null, so there’s a red message.'));
// R4 — чтение: console.log(coinsEl.textContent) (07.12.2026, В2 оценки)
tx(C, "s3.rounds[3].no.zero", L3("Konsolga chiqarish sahifani o'zgartirmaydi. Bu qatorda tenglik belgisi yo'q, demak, abzasga hech narsa yozilmadi.", "Вывод в консоль страницу не меняет. В этой строке нет знака равно, значит, в абзац ничего не записали.", "Printing to the console doesn’t change the page. There’s no equals sign in this line, so nothing was written into the paragraph."));
tx(C, "s3.rounds[3].no.err", L3("Qizil xabar chiqmaydi: qidiruv abzasni topdi, qutida null emas, elementning o'zi turibdi. Element matnini o'qish mumkin.", "Красного не будет: поиск нашёл абзац, в коробке не null, а сам элемент. Текст элемента читать можно.", "There’s no red message: the search found the paragraph, so the box holds the element itself, not null. You can read an element’s text."));
tx(C, "s3.rounds[3].no.empty", L3("O'qish matnni olib ketmaydi: matn abzasda joyida qoladi. Konsol uning nusxasini ko'rsatadi, xolos.", "Чтение не забирает текст: он остаётся в абзаце. Консоль только показывает его копию.", "Reading doesn’t take the text away: it stays in the paragraph. The console just shows a copy of it."));
tx(C, "s3.rounds[3].why", L3("Bu yerda coinsEl nuqta textContent tenglik belgisisiz turibdi: matn faqat o'qiladi. console.log uni konsolga chiqaradi, sahifa esa o'zgarmaydi. Matnni tenglik belgisi o'zgartiradi.", "Здесь coinsEl точка textContent стоит без знака равно: текст только читают. console точка log выводит его в консоль, а страница не меняется. Текст меняет знак равно.", "Here coinsEl dot textContent has no equals sign: the text is only read. console dot log prints it to the console, and the page doesn’t change. It’s the equals sign that changes text."));
tx(C, "s3.rounds[3].twin.why", L3("title nuqta textContent sarlavha matnini o'qidi: konsolga Do'kon so'zi chiqdi, sarlavha esa o'zgarmadi.", "title точка textContent прочитал текст заголовка: в консоли слово «Лавка», а заголовок не поменялся.", "title dot textContent read the heading’s text: the console shows the word Shop, and the heading didn’t change."));
tx(C, "s3.hints[0]", L3("Qidiruvdan keyin qutida nima turibdi? Element matni nima orqali o'zgaradi?", 'Что лежит в коробке после поиска? Через что меняют текст элемента?', 'What’s in the box after the search? What do you use to change an element’s text?'));
tx(C, "s3.hints[1]", L3("Tenglik belgisi qayerda: quti nomidan keyinmi yoki xususiyat nomidan keyinmi? Xususiyat nomi ko'rganingizdagi bilan bir xilmi? Qidiruv nima topdi?", "Где знак равно: сразу после имени коробки или после имени свойства? Совпадает ли имя свойства с показом? Что нашёл поиск?", "Where is the equals sign: right after the box’s name or after a property name? Does the property name match the demo? What did the search find?"));
tx(C, "s3.hint3", L3("Qutida nima turganiga qarang va ikkinchi qatorni harfma-harf o'qing.", 'Посмотри, что лежит в коробке, и прочитай вторую строку буква за буквой.', 'Look at what’s in the box, and read the second line letter by letter.'));
tx(C, "s3.ok", L3("Endi qachon sahifa o'zgarishini, qachon faqat quti almashishini oldindan bilasiz.", 'Теперь ты заранее знаешь, когда меняется страница, а когда только коробка.', 'Now you know in advance when the page changes and when only the box does.'));

// S4 — «Новая вывеска и монеты»
tx(C, "s4.eyebrow", L3("Yangi peshlavha va tangalar", 'Новая вывеска и монеты', 'A new sign and coins'));
tx(C, "s4.say", L3("Endi qalam sizda! Do'kon bozorga ko'chyapti, qahramonning tangalari ham ko'paydi. Sahifa buni ko'rsatsin.", 'Теперь перо у тебя! Лавка переезжает на базар, и монет у героя стало больше. Пусть страница это покажет.', 'Now the pen is yours! The shop is moving to the bazaar, and the hero has more coins. Let the page show it.'));
tx(C, "s4.msgs.other", L3("Sahifada boshqa natija. «Kerak» kartochkasiga qarang.", 'На странице не то. Посмотри на карточку «Нужно».', 'The page shows something else. Check the Goal card.'));
// R1 — имя свойства
tx(C, "s4.rounds[0].ph", L3('xususiyat', 'свойство', 'property'));
tx(C, "s4.rounds[0].ask", L3("Sarlavha matnini o'zgartiring", 'Поменяй текст заголовка', 'Change the heading’s text'));
tx(C, "s4.rounds[0].goal", L3("Kerak: sarlavhada «Bozor»", 'Нужно: в заголовке «Базар»', 'Goal: “Bazaar” in the heading'));
tx(C, "s4.rounds[0].msgs.empty", L3("Bo'sh joyga xususiyat nomini yozing.", 'Впиши имя свойства в пропуск.', 'Type a property name into the gap.'));
tx(C, "s4.rounds[0].msgs.whole4", L3("Qator allaqachon bor. Faqat xususiyat nomini yozing.", 'Строка уже есть. Впиши только имя свойства.', 'The line is already there. Type only the property name.'));
tx(C, "s4.rounds[0].msgs.outer", L3("Bu xususiyat sarlavhadagi matnni emas, butun sarlavhani almashtiradi. Element ichidagi matn uchun xususiyat: textContent.", 'Это свойство заменит весь заголовок, а не только текст в нём. Текст внутри элемента — textContent.', 'That property would replace the whole heading, not just its text. The text inside an element is textContent.'));
tx(C, "s4.rounds[0].msgs.caseProp1", L3("Katta va kichik harflar boshqa: JavaScript jimgina yangi xususiyat ochdi, sarlavha matniga tegmadi. Harfma-harf yozing: textContent.", 'Большие и маленькие буквы не те: JavaScript молча завёл новое свойство, а текст заголовка не тронул. Пиши буква в букву: textContent.', 'The capital and small letters are off: JavaScript quietly made a new property and left the heading’s text alone. Write it letter for letter: textContent.'));
tx(C, "s4.rounds[0].msgs.syntax1", L3("JavaScript qatorni tushunmadi. Bo'sh joyga bitta xususiyat nomi yoziladi: harflar orasida bo'shliq ham, qavs ham bo'lmaydi.", 'JavaScript не понял строку. В пропуск — одно имя свойства, без пробелов и скобок.', 'JavaScript didn’t understand the line. The gap takes one property name, with no spaces or brackets.'));
tx(C, "s4.rounds[0].msgs.wrongProp", L3("Matn o'zgarmadi: bu xususiyat element ichidagi matnga javob bermaydi. Element ichidagi matn uchun xususiyat: textContent.", 'Текст не поменялся: это свойство не отвечает за текст внутри элемента. Текст внутри элемента — textContent.', 'The text didn’t change: that property isn’t in charge of the text inside the element. The text inside an element is textContent.'));
tx(C, "s4.rounds[0].hints[0]", L3("«Element ichidagi matn» xususiyati qanday deyiladi?", 'Как называется свойство «текст внутри элемента»?', 'What’s the property for “the text inside an element” called?'));
tx(C, "s4.rounds[0].hints[1]", L3("Ko'rganingizdagi coinsEl qatoriga qarang: nuqtadan keyin nima turibdi?", "Посмотри на строку с coinsEl в показе: что стоит после точки?", "Look at the coinsEl line in the demo: what comes after the dot?"));
tx(C, "s4.rounds[0].hints[2]", L3("Namunaga qarang: boshqa element.", 'Посмотри на образец: другой элемент.', 'Look at the example: a different element.'));
tx(C, "s4.rounds[0].example", L3('sign.textContent', 'sign.textContent', 'sign.textContent'));
tx(C, "s4.rounds[0].right", L3("Peshlavha almashdi!", 'Вывеска поменялась!', 'The sign changed!'));
// R2 — значение из коробки
tx(C, "s4.rounds[1].say", L3("Endi tangalar. Sonni coins qutisidan oling: yozuv u bilan birga o'zgarsin.", 'А теперь монеты. Число возьми из коробки coins — пусть надпись меняется вместе с ним.', 'Now the coins. Take the number from the coins box, so the label changes along with it.'));
tx(C, "s4.rounds[1].ph", L3('qiymat', 'значение', 'value'));
tx(C, "s4.rounds[1].ask", L3("Tangalarni qutidan ko'rsating", 'Покажи монеты из коробки', 'Show the coins from the box'));
tx(C, "s4.rounds[1].goal", L3("Kerak: «Tangalar: 75», son coins bilan birga o'zgarsin", 'Нужно: «Монеты: 75» — и число меняется вместе с coins', 'Goal: “Coins: 75”, and the number changes along with coins'));
tx(C, "s4.rounds[1].msgs.empty", L3("Bo'sh joyga qiymat yozing.", 'Впиши значение в пропуск.', 'Type a value into the gap.'));
tx(C, "s4.rounds[1].msgs.whole5", L3("Qator allaqachon bor. Faqat tenglik belgisidan keyin turadigan narsani yozing.", 'Строка уже есть. Впиши только то, что встанет после знака равно.', 'The line is already there. Type only what goes after the equals sign.'));
tx(C, "s4.rounds[1].msgs.literal4", L3("Bu qo'lda yozilgan matn: tangalar o'zgarsa ham, yozuv o'zgarmaydi. Yozuvni coins qutisi bilan qo'shing.", 'Это текст, написанный руками: монеты поменяются, а надпись нет. Склей надпись с коробкой coins.', 'That’s text typed by hand: the coins can change, but the label won’t. Glue the label to the coins box.'));
tx(C, "s4.rounds[1].msgs.byHand", L3("Son qo'lda yozilgan: qutidagi son o'zgarsa ham, sahifada shu son qoladi. Sonni coins qutisidan oling.", 'Число вписано руками: даже если в коробке будет другое, на странице останется это. Возьми число из коробки coins.', 'The number is typed by hand: even if the box holds a different one, the page keeps this one. Take the number from the coins box.'));
tx(C, "s4.rounds[1].msgs.inQuotes", L3("coins qo'shtirnoq ichida turibdi: bu shunchaki harflar. Qutini qo'shtirnoqsiz yozing: qo'shtirnoqdagi yozuv, plyus, coins.", 'coins стоит внутри кавычек — это просто буквы. Коробку пишут без кавычек: надпись в кавычках, плюс, coins.', 'coins is inside the quotes, so it’s just letters. Write the box without quotes: the label in quotes, plus, coins.'));
tx(C, "s4.rounds[1].msgs.noLabel", L3("Sahifada faqat son. Qo'shtirnoqdagi yozuv va coins oldidan plyus kerak.", 'На странице только число. Нужна надпись в кавычках и плюс перед coins.', 'The page shows only the number. You need the label in quotes and a plus before coins.'));
tx(C, "s4.rounds[1].msgs.elInText", L3("Matnga elementning o'zi tushdi: sahifada uning g'alati nomi ko'rindi. Yozuv va son kerak.", 'В текст попал сам элемент: на странице видно его странное имя. Нужны надпись и число.', 'The element itself went into the text, so its odd name shows on the page. You need the label and the number.'));
tx(C, "s4.rounds[1].msgs.selfRef", L3("Yozuvda abzasning eski matni ham bor. Kerak: qo'shtirnoqdagi yozuv va qutidagi son.", 'В надписи есть и старый текст абзаца. Нужны надпись в кавычках и число из коробки.', 'The label also contains the paragraph’s old text. You need the label in quotes and the number from the box.'));
tx(C, "s4.rounds[1].msgs.syntax2", L3("JavaScript yozuvni tushunmadi. Qo'shtirnoqdagi yozuv, keyin plyus, keyin coins.", 'JavaScript не понял запись. Надпись в кавычках, потом плюс, потом coins.', 'JavaScript didn’t understand it. The label in quotes, then a plus, then coins.'));
tx(C, "s4.rounds[1].msgs.boxTypo", L3("Bunday quti yo'q. Son coins qutisida turibdi: nomini harfma-harf tekshiring.", 'Такой коробки нет. Число лежит в коробке coins — проверь имя буква за буквой.', 'There’s no such box. The number is in the coins box: check the name letter by letter.'));
tx(C, "s4.rounds[1].msgs.noQuote4", L3("Bunday quti yo'q. Agar bu matn bo'lsa, uni qo'shtirnoqqa oling. Son esa coins qutisida.", 'Такой коробки нет. Если это текст, возьми его в кавычки. А число — в коробке coins.', 'There’s no such box. If it’s text, put it in quotes. The number is in the coins box.'));
tx(C, "s4.rounds[1].msgs.format", L3("Yozuv ham, son ham joyida, oradagi bo'shliqlar esa boshqacha. «Kerak» bilan solishtiring.", 'Надпись и число на месте, но пробелы не те. Сравни с «Нужно».', 'The label and the number are there, but the spaces are off. Compare with the Goal.'));
tx(C, "s4.rounds[1].msgs.order", L3("Son va yozuv joy almashgan. Oldin yozuv, keyin son.", 'Число и надпись поменялись местами. Сначала надпись, потом число.', 'The number and the label swapped places. The label first, then the number.'));
tx(C, "s4.rounds[1].msgs.hidden", L3("Boshqa tangalar soni bilan tekshirdik: natija boshqacha chiqdi. Jadvalga qarang.", 'Мы проверили с другим числом монет — вышло не то. Посмотри на таблицу.', 'We tried a different number of coins, and the result was off. Look at the table.'));
tx(C, "s4.rounds[1].hints[0]", L3("Yozuv nimadan iborat? Sonni qayerdan olasiz?", 'Из чего состоит надпись? Откуда взять число?', 'What is the label made of? Where do you get the number from?'));
tx(C, "s4.rounds[1].hints[1]", L3("Yozuv necha bo'lakdan iborat? Qaysi biri qo'shtirnoq ichida, qaysi biri quti?", "Из скольких кусочков надпись? Какой из них в кавычках, а какой — коробка?", "How many pieces is the label made of? Which one is in quotes, and which one is a box?"));
tx(C, "s4.rounds[1].hints[2]", L3("Namunaga qarang: boshqa yozuv va boshqa quti.", 'Посмотри на образец: другая надпись и другая коробка.', 'Look at the example: a different label and a different box.'));
tx(C, "s4.rounds[1].example", L3('"Jonlar: " + lives', '"Жизни: " + lives', '"Lives: " + lives'));
tx(C, "s4.ok", L3("Yozuv jonli: tangalar o'zgarsa, u ham o'zgaradi.", 'Надпись живая: поменяются монеты — поменяется и она.', 'The label is alive: when the coins change, so does it.'));

// S5 — показ «Каждому — свой текст»
tx(C, "s5.eyebrow", L3("Har biriga o'z matni", 'Каждому — свой текст', 'Its own text for each'));
tx(C, "s5.ask", L3("Kuzatib turing: qaysi ramka yonadi va unda nima o'zgaradi?", 'Следи: какая рамка горит и что в ней меняется?', 'Keep watching: which frame lights up, and what changes in it?'));
tx(C, "s5.askDone", L3("items.textContent — sahifa sezmaydi; items[i].textContent siklda — har biriga", 'items.textContent — страница не заметит; items[i].textContent в цикле — каждому', 'items.textContent: the page won’t notice; items[i].textContent in a loop: each one'));
tx(C, "s5.say", L3("Hamma narsalarning matnini o'zgartirsak-chi? Oldin hammasiga birdaniga yozib ko'raman.", 'А если поменять текст у всех вещей? Сначала попробую всем сразу.', 'What if we change the text of all the things? First I’ll try all at once.'));
tx(C, "s5.steps[0]", L3("Hech narsa o'zgarmadi, qizil xabar ham yo'q. Ro'yxat element emas: uning sahifada o'z matni yo'q. JavaScript ro'yxatda jimgina yangi xususiyat ochdi, narsalarga esa tegmadi.",
  'Ничего не поменялось, и красного нет. Список — не элемент: своего текста на странице у него нет. JavaScript молча завёл у списка новое свойство, а вещи не тронул.',
  'Nothing changed, and there’s no red message. A list isn’t an element: it has no text of its own on the page. JavaScript quietly made a new property on the list and left the things alone.'));
tx(C, "s5.steps[1]", L3("Siklda esa har aylanishda items va kvadrat qavsdagi i bitta narsani beradi. O'ng tomonda uning eski matnini o'qiymiz va oldiga raqam qo'shamiz, chap tomonda esa chiqqanini solamiz.",
  'А в цикле на каждом круге items с индексом i — одна вещь. Справа читаем её старый текст и приклеиваем спереди номер, слева кладём то, что вышло.',
  'But in a loop, each round items at index i is one thing. On the right we read its old text and stick a number in front; on the left we put in what came out.'));
tx(C, "s5.steps[2]", L3("Uch aylanish, uchta yangi matn. Har bir elementga o'z matni, navbatma-navbat.",
  'Три круга — три новых текста. Каждому элементу свой, по очереди.',
  'Three rounds, three new texts. Each element gets its own, one by one.'));
tx(C, "s5.help[0]", L3("Har aylanishda qaysi ramka yonishiga va unda nima o'zgarishiga qarang.", 'Смотри, какая рамка горит на каждом круге и что меняется в ней.', 'Watch which frame lights up each round and what changes in it.'));
tx(C, "s5.help[1]", L3("Matn elementda bo'ladi, ro'yxatda emas. Siklda items va kvadrat qavsdagi i shu aylanishdagi elementni beradi: tenglik belgisidan o'ngda uning matni o'qiladi, chapda yoziladi.", 'Текст есть у элемента, а не у списка. В цикле items с индексом i — элемент этого круга: справа от знака равно его текст читаем, слева — записываем.', 'Text belongs to an element, not to a list. In a loop, items at index i is this round’s element: right of the equals sign we read its text, left of it we write it.'));
tx(C, "s5.help[2]", L3("Hayotda ham shunday: butun sinf daftarlariga ism yozish. Har biriga navbatma-navbat yoziladi, butun dastaga emas.", 'В жизни так же: подписать тетради всего класса. Пишут на каждой по очереди, а не на стопке целиком.', 'Same in life: labelling the whole class’s notebooks. You write on each one in turn, not on the whole stack.'));

// S6 — «Табло рекордов» (сборка)
tx(C, "s6.eyebrow", L3('Rekordlar tablosi', 'Табло рекордов', 'The high-score board'));
tx(C, "s6.ask", L3("Tablo uchun qatorni yig'ing", 'Собери строку для табло', 'Build the line for the board'));
tx(C, "s6.goal", L3("Kerak: «120 ochko», «95 ochko», «80 ochko», ochkolar qanday bo'lsa ham", 'Нужно: «120 очков», «95 очков», «80 очков» — при любых очках', 'Goal: “120 points”, “95 points”, “80 points”, whatever the scores'));
tx(C, "s6.say", L3("Yangi tablo! Ochkolar massivda bor, tabloda esa faqat chiziqchalar. Har bir tablo qatoriga ochko yozadigan kod qatorini yig'ing.", 'Новое табло! Очки есть в массиве, а на табло одни прочерки. Собери строку кода, которая пишет очки в каждую строку табло.', 'A new board! The scores are in the array, but the board only shows dashes. Build the line that writes a score into each row of the board.'));
tx(C, "s6.msgs.listWhole", L3("Bu butun ro'yxat: unga matn bersangiz, sahifa sezmaydi. Shu aylanishdagi element kerak.", 'Это весь список: ему текст не положишь, страница не заметит. Нужен элемент этого круга.', 'That’s the whole list: give it text and the page won’t notice. You need this round’s element.'));
tx(C, "s6.msgs.cellWrite", L3("Ro'yxat katagiga yozish hech narsani o'zgartirmaydi. Element matni kerak: nuqta orqali.", 'Запись в ячейку списка ничего не меняет. Нужен текст элемента — через точку.', 'Writing into a list cell changes nothing. You need the element’s text, through a dot.'));
tx(C, "s6.msgs.caseProp", L3("Harflar boshqa: bu yangi xususiyat bo'ladi, tablodagi matn esa o'zgarmaydi.", 'Буквы не те: это будет новое свойство, а текст на табло не поменяется.', 'The letters are off: that would be a new property, and the text on the board won’t change.'));
tx(C, "s6.msgs.swap", L3("Chap tomonda o'zgartiriladigan narsa turadi: tablo qatorining matni.", 'Слева — то, что меняем: текст строки табло.', 'On the left goes what we change: the board row’s text.'));
tx(C, "s6.msgs.p1", L3("Bu aylanishda nimani o'zgartiramiz?", 'Что меняем на этом круге?', 'What do we change this round?'));
tx(C, "s6.msgs.cmp", L3("Uchta tenglik belgisi faqat solishtiradi: matn o'zgarmaydi.", 'Три знака равно только сравнивают — текст не поменяется.', 'Three equals signs only compare: the text won’t change.'));
tx(C, "s6.msgs.append", L3("Plyus teng eski matnga qo'shib yozadi, chiziqcha esa almashtirish kerak.", 'Плюс равно допишет к старому тексту, а прочерк нужно заменить.', 'Plus equals adds to the old text, but the dash needs replacing.'));
tx(C, "s6.msgs.p2", L3("Yangi matnni soladigan belgi kerak.", 'Нужен знак, который кладёт новый текст.', 'You need the sign that puts in new text.'));
tx(C, "s6.msgs.wholeArr", L3("Bu ochkolarning butun massivi. Shu aylanishdagi ochko kerak.", 'Это весь массив очков. Нужны очки этого круга.', 'That’s the whole array of scores. You need this round’s score.'));
tx(C, "s6.msgs.handNum", L3("Son qo'lda yozilgan: hamma qatorda bir xil bo'ladi. Shu aylanishdagi ochkoni massivdan oling.", 'Число вписано руками: у всех строк будет одно и то же. Возьми очки этого круга из массива.', 'The number is typed by hand, so every row would be the same. Take this round’s score from the array.'));
tx(C, "s6.msgs.idx", L3("Bu hisoblagichning qiymati, ochko emas.", 'Это значение счётчика, а не очки.', 'That’s the counter’s value, not a score.'));
tx(C, "s6.msgs.p3", L3("Tablo qatoriga nima yozamiz?", 'Что пишем в строку табло?', 'What do we write into the board row?'));
tx(C, "s6.hintLit", L3("Yonib turgan bo'lakchani bosing.", 'Нажми подсвеченный кусочек.', 'Tap the highlighted piece.'));
tx(C, "s6.hints[0]", L3("Tablo qatorida nimani o'zgartiramiz va unga nima yozamiz?", 'Что меняем у строки табло — и что туда пишем?', 'What do we change in the board row, and what do we write there?'));
tx(C, "s6.hints[1]", L3("Chap tomonda nima o'zgaradi? O'ng tomonda nima turadi: butun massivmi yoki shu aylanishdagi bitta ochkomi?", "Что меняется слева? А справа — весь массив или очки этого круга?", "What changes on the left? And on the right: the whole array or this round’s score?"));
tx(C, "s6.hints[2]", L3("Namunaga qarang: boshqa nomlar.", 'Посмотри на образец: другие имена.', 'Look at the example: different names.'));
tx(C, "s6.example", L3('cards[j].textContent = names[j] + "!"', 'cards[j].textContent = names[j] + "!"', 'cards[j].textContent = names[j] + "!"'));
tx(C, "s6.ok", L3("Tablo ochkolarni massivdan o'zi oladi, ular qanday bo'lsa ham.", 'Табло само берёт очки из массива — какие бы они ни были.', 'The board takes the scores from the array by itself, whatever they are.'));

// S7 — «Найди и почини»
tx(C, "s7.eyebrow", L3("Sahifani tuzating", 'Почини страницу', 'Fix the page'));
tx(C, "s7.ask", L3("Buzuq qatorni bosing, keyin tuzatishni tanlang", 'Нажми сломанную строку, потом выбери исправление', 'Tap the broken line, then pick the fix'));
tx(C, "s7.askFix", L3("To'g'ri tuzatishni tanlang", 'Выбери верное исправление', 'Pick the right fix'));
tx(C, "s7.say", L3("Sahifa uch joyda gapga kirmayapti. Nosozlikni topib, tuzating.", 'Страница не слушается в трёх местах. Найди поломку и почини.', 'The page won’t listen in three places. Find the bug and fix it.'));
tx(C, "s7.right", [L3('Qoyilmaqom!', 'Блестяще!', 'Brilliant!'), L3('Gap mana bunda!', 'Вот в чём дело!', 'That’s what it was!'), L3('Joyida topdingiz!', 'Точно в точку!', 'Spot on!')]);
// R1 — тихо: textcontent
tx(C, "s7.r1say", L3("Kod qizil xabarsiz ishladi, peshlavha esa avvalgidek. Nosozlik qayerda?", 'Код отработал без красного, а вывеска прежняя. Где поломка?', 'The code ran with no red message, but the sign is the same. Where’s the bug?'));
tx(C, "s7.rounds[0].goal", L3("Kerak: sarlavhada «Bozor»", 'Нужно: в заголовке «Базар»', 'Goal: “Bazaar” in the heading'));
tx(C, "s7.rounds[0].fixNo.case", L3("Yana boshqa harflar: endi T harfi katta. Harfma-harf yozing: textContent.", 'Опять другие буквы: теперь большая T. Пиши буква в букву: textContent.', 'Other letters again: now the T is a capital. Write it letter for letter: textContent.'));
tx(C, "s7.rounds[0].fixNo.cmp", L3("Ikkita tenglik belgisi faqat solishtiradi: peshlavha o'zgarmadi.", 'Два знака равно только сравнивают — вывеска не поменялась.', 'Two equals signs only compare: the sign didn’t change.'));
tx(C, "s7.rounds[0].selOk", L3("Qidiruv joyida: sarlavha topildi, u ko'k ramkada turibdi.", 'Поиск в порядке: заголовок нашёлся, он в синей рамке.', 'The search is fine: the heading was found, and it’s in a blue frame.'));
tx(C, "s7.rounds[0].why", L3("c harfi kichik bo'lgani uchun bu yangi xususiyat edi, sahifa uni ko'rmadi. Element matni xususiyati textContent, harfma-harf yoziladi.", 'С маленькой c это было новое свойство, и страница его не видела. Текст элемента — textContent, буква в букву.', 'With a small c, it was a new property, and the page didn’t see it. The element’s text is textContent, letter for letter.'));
tx(C, "s7.rounds[0].hint1", L3("Xususiyat nomini ko'rganingiz bilan harfma-harf solishtiring.", 'Сравни имя свойства с показом буква за буквой.', 'Compare the property name with the demo letter by letter.'));
tx(C, "s7.rounds[0].hint2", L3("Xususiyat nomi qaysi qatorda yozilgan? Uning qaysi harfi ko'rganingizdan farq qiladi?", "В какой строке записано имя свойства? Какая его буква отличается от показа?", "Which line has the property name? Which of its letters differs from the demo?"));
// R2 — красное: null
tx(C, "s7.r2say", L3("Ikkinchi qatorda qizil xabar chiqdi. Lekin aybdor shu qatormi?", 'Красное сообщение на второй строке. Но виновата ли она?', 'A red message on the second line. But is that line to blame?'));
tx(C, "s7.rounds[1].goal", L3("Kerak: sahifada «Tangalar: 60»", 'Нужно: на странице «Монеты: 60»', 'Goal: “Coins: 60” on the page'));
tx(C, "s7.rounds[1].fixNo.dot", L3("Nuqta class qidiradi, coins esa id nomi. Yana null.", 'Точка ищет класс, а coins — id. Снова null.', 'A dot looks for a class, but coins is an id. null again.'));
tx(C, "s7.rounds[1].fixNo.tag", L3("Belgisiz JavaScript coins degan tegni qidiradi, bunday teg esa yo'q. Yana null.", 'Без знака JavaScript ищет тег coins, а такого тега нет. Снова null.', 'With no sign, JavaScript looks for a tag called coins, and there’s no such tag. null again.'));
tx(C, "s7.rounds[1].msgOk2", L3("Bu qator to'g'ri: u matnni halol o'zgartirmoqchi bo'ldi, lekin qutida null chiqib qoldi. Nosozlik qidirilgan joyda.", 'Эта строка верна: она честно попробовала поменять текст, но в коробке оказался null. Поломка там, где искали.', 'This line is right: it honestly tried to change the text, but the box turned out to hold null. The bug is where the search happened.'));
tx(C, "s7.rounds[1].why", L3("Selektordan s harfi tushib qolgan edi: qidiruv null berdi, qutida null bo'lsa esa matnni o'zgartirib bo'lmaydi. Oldin nima topilganini tekshiring.", 'В селекторе потерялась буква s — поиск дал null, а у null текст не поменяешь. Сначала проверь, что нашлось.', 'The letter s was missing from the selector, so the search gave null, and you can’t change null’s text. Check what was found first.'));
tx(C, "s7.rounds[1].hint1", L3("Birinchi qatordan keyin qutida nima turibdi? Xotiraga qarang.", 'Что лежит в коробке после первой строки? Посмотри в «Память».', 'What’s in the box after the first line? Look at Memory.'));
tx(C, "s7.rounds[1].hint2", L3("Qutida null bo'lsa, selektor hech narsa topmagan. Uni index.html fayli bilan solishtiring.", 'В коробке null — значит, селектор ничего не нашёл. Сравни его с файлом index точка html.', 'If the box holds null, the selector found nothing. Compare it with the index dot html file.'));
// R3 — тихо: список целиком
tx(C, "s7.r3say", L3("Sikl uch marta aylanyapti, narsalar esa avvalgidek. Nosozlik qayerda?", 'Цикл крутится три раза, а вещи прежние. Где поломка?', 'The loop goes round three times, but the things are the same. Where’s the bug?'));
tx(C, "s7.rounds[2].goal", L3("Kerak: uchala narsada «Sotildi»", 'Нужно: у всех трёх вещей «Продано»', 'Goal: “Sold” on all three things'));
tx(C, "s7.rounds[2].fixNo.one", L3("Faqat birinchi narsa o'zgardi: qavsda har safar bir xil son. Shu aylanishning raqami kerak: i.", 'Поменялась только первая вещь: в скобках одно и то же число. Нужен номер этого круга: i.', 'Only the first thing changed: the brackets hold the same number every time. You need this round’s number: i.'));
tx(C, "s7.rounds[2].fixNo.cell", L3("Ro'yxat katagiga yozish hech narsani o'zgartirmaydi. Element matni nuqta va textContent orqali o'zgaradi.", 'Запись в ячейку списка ничего не меняет. Текст элемента — через точку и textContent.', 'Writing into a list cell changes nothing. An element’s text changes through a dot and textContent.'));
tx(C, "s7.rounds[2].selOk3", L3("Qidiruv joyida: ro'yxatda uchta narsa.", 'Поиск в порядке: в списке три вещи.', 'The search is fine: the list has three things.'));
tx(C, "s7.rounds[2].loopOk", L3("Sikl joyida: uch aylanish.", 'Цикл в порядке: три круга.', 'The loop is fine: three rounds.'));
tx(C, "s7.rounds[2].why", L3("Matn har bir narsada bor, ro'yxatda emas. Har aylanishda: items, kvadrat qavsda i, nuqta textContent.", 'Текст есть у каждой вещи, а не у списка. На каждом круге — items с индексом i, точка, textContent.', 'Each thing has text; the list doesn’t. Each round: items at index i, dot, textContent.'));
tx(C, "s7.rounds[2].hint1", L3("Matnni kimda o'zgartiryapmiz: ro'yxatdami yoki narsadami?", 'У кого меняем текст — у списка или у вещи?', 'Whose text are we changing: the list’s or a thing’s?'));
tx(C, "s7.rounds[2].hint2", L3("textContent oldida nima turibdi: butun ro'yxatmi yoki bitta narsami? Shu aylanishdagi narsani qanday olamiz?", "Что стоит перед textContent: весь список или одна вещь? Как достать вещь этого круга?", "What comes before textContent: the whole list or one thing? How do we get this round’s thing?"));
tx(C, "s7.ok", L3("Sahifa yana gapga kiradi!", 'Страница снова слушается!', 'The page listens again!'));

// S8 — «Своя карточка»
tx(C, "s8.eyebrow", L3("O'z kartochkangiz", 'Своя карточка', 'Your own card'));
tx(C, "s8.ask", L3("Abzasni toping, sarlavhaga ism, abzasga yozuv va son qo'ying", 'Найди абзац, положи в заголовок имя, а в абзац — подпись и число', 'Find the paragraph, put the name in the heading, and the label and number in the paragraph'));
tx(C, "s8.goal", L3("Kerak: sarlavhada ism, abzasda yozuv va son, istalgan obyekt bilan", 'Нужно: в заголовке имя, в абзаце подпись и число — с любым объектом', 'Goal: the name in the heading, the label and number in the paragraph, with any object'));
tx(C, "s8.say", L3("Oxirgi vazifa: o'z kartochkangiz! Kimniki ekanini tanlang. info abzasini toping, sarlavhaga obyektdagi ismni, abzasga esa yozuv va sonni qo'ying.",
  'Последнее задание — твоя карточка! Выбери, чья она. Найди абзац info, положи в заголовок имя из объекта, а в абзац — подпись и число.',
  'The last task is your own card! Pick whose it is. Find the info paragraph, put the object’s name in the heading, and the label and number in the paragraph.'));
tx(C, "s8.ph1", L3('qidiruv', 'поиск', 'search'));
tx(C, "s8.ph2", L3('yozish', 'запись', 'write'));
tx(C, "s8.ph3", L3('yozish', 'запись', 'write'));
tx(C, "s8.checklist", [L3("Sarlavhada obyektdagi ism", 'В заголовке имя из объекта', 'The heading shows the object’s name'), L3("Abzasda obyektdagi yozuv va son", 'В абзаце подпись и число из объекта', 'The paragraph shows the label and the object’s number'), L3("Qizil xabar yo'q", 'Нет красного сообщения', 'No red message'), L3("Boshqa obyekt bilan ham to'g'ri", 'С другим объектом тоже верно', 'Right with another object too')]);
// до запуска
tx(C, "s8.msgs.empty1", L3("Abzasni topadigan qidiruvni yozing.", 'Напиши поиск, который найдёт абзац.', 'Write the search that finds the paragraph.'));
tx(C, "s8.msgs.empty2", L3("Bu qatorga matnni yozadigan buyruqni yozing.", 'Впиши сюда строку, которая запишет текст.', 'Write the text-writing line here.'));
tx(C, "s8.msgs.empty3", C.s8.msgs.empty2);
tx(C, "s8.msgs.qsaOne", L3("querySelectorAll ro'yxat beradi, bu yerda esa bitta abzas kerak: querySelector.", 'querySelectorAll отдаёт список, а здесь нужен один абзац: querySelector.', 'querySelectorAll gives back a list, but here you need one paragraph: querySelector.'));
tx(C, "s8.msgs.newBox", L3("Yangi quti kerak emas: qutidagi elementning matnini o'zgartiramiz.", 'Новая коробка не нужна: меняем текст элемента, который уже лежит в коробке.', 'You don’t need a new box: we change the text of the element already in a box.'));
tx(C, "s8.msgs.boxAssign", L3("Tenglik belgisi to'g'ridan-to'g'ri quti nomidan keyin kelsa, qutiga element o'rniga yangi qiymat tushadi, sahifa esa buni sezmaydi. Element matni nuqta orqali o'zgaradi: textContent.", 'Знак равно сразу после имени коробки кладёт в неё новое значение вместо элемента, а страница этого не заметит. Текст элемента — через точку: textContent.', 'An equals sign right after a box’s name puts a new value in the box instead of the element, and the page won’t notice. An element’s text changes through a dot: textContent.'));
tx(C, "s8.msgs.cmp", L3("Ikkita yoki uchta tenglik belgisi faqat solishtiradi: matn o'zgarmaydi. Qiymat solish uchun bittasi kerak.", 'Два или три знака равно только сравнивают — текст не меняется. Чтобы положить, нужен один.', 'Two or three equals signs only compare: the text doesn’t change. To put a value in, you need one.'));
// после запуска
tx(C, "s8.msgs.syntax", L3("JavaScript qatorni tushunmadi. Tekshiring: quti, nuqta, textContent qavssiz, tenglik belgisi, qiymat; qo'shtirnoq va plyus joyida bo'lsin.", "JavaScript не понял строку. Проверь: коробка, точка, textContent без скобок, знак равно, значение; кавычки и плюс на своих местах.", "JavaScript didn’t understand the line. Check: the box, a dot, textContent without brackets, an equals sign, the value; quotes and the plus in their places."));
tx(C, "s8.msgs.noObj", L3("Alohida quti yo'q: ism va son obyekt ichida. Obyekt nomi, nuqta, xususiyat.", 'Отдельной коробки нет: имя и число лежат внутри объекта. Имя объекта, точка, свойство.', 'There’s no separate box: the name and number are inside the object. The object’s name, a dot, the property.'));
tx(C, "s8.msgs.boxName", L3("Bunday quti yo'q. Qutilarning nomi tepadagi qatorlarda turibdi: harfma-harf solishtiring.", 'Такой коробки нет. Имена коробок — в строках выше: сравни буква за буквой.', 'There’s no such box. The box names are in the lines above: compare letter by letter.'));
tx(C, "s8.msgs.noQuote8", L3("Bunday quti yo'q. Agar bu matn bo'lsa, uni qo'shtirnoqqa oling.", 'Такой коробки нет. Если это текст, возьми его в кавычки.', 'There’s no such box. If it’s text, put it in quotes.'));
tx(C, "s8.msgs.nullEl", L3("Qutida null: qidiruv hech narsa topmadi. null esa hech narsa emas, unda matn ham, xususiyat ham yo'q. Uchinchi qatordagi selektorni tekshiring.", 'В коробке null: поиск ничего не нашёл, а у null нет ни текста, ни свойств. Проверь селектор в третьей строке.', 'The box holds null: the search found nothing, and null has no text and no properties. Check the selector on the third line.'));
tx(C, "s8.msgs.qsCase", L3("document obyektida bunday buyruq yo'q. Buyruq nomi harfma-harf yoziladi: querySelector.", 'Такой команды у document нет. Имя пишут буква в букву: querySelector.', 'document has no such command. A command’s name is written letter for letter: querySelector.'));
tx(C, "s8.msgs.callProp", L3("textContent buyruq emas, xususiyat: undan keyin qavs emas, tenglik belgisi qo'yiladi.", 'textContent — не команда, а свойство: после него не скобки, а знак равно.', 'textContent isn’t a command, it’s a property: it’s followed by an equals sign, not brackets.'));
tx(C, "s8.msgs.other", L3("Sahifada kutilgan natija chiqmadi. To'rtta «tayyor» shartini birma-bir tekshiring.", 'На странице не то. Проверь четыре условия «готово» по одному.', 'The page doesn’t show what’s expected. Check the four “done” conditions one by one.'));
tx(C, "s8.msgs.caseProp", L3("Katta va kichik harflar boshqa: JavaScript jimgina yangi xususiyat ochdi, sahifadagi matnga tegmadi. Harfma-harf yozing: textContent.", 'Большие и маленькие буквы не те: JavaScript молча завёл новое свойство, а текст на странице не тронул. Пиши буква в букву: textContent.', 'The capital and small letters are off: JavaScript quietly made a new property and left the text on the page alone. Write it letter for letter: textContent.'));
tx(C, "s8.msgs.wrongProp", C.s4.rounds[0].msgs.wrongProp);
tx(C, "s8.msgs.noTitle", L3("Sarlavha o'zgarmadi. Uning matniga obyektdagi ismni qo'ying.", 'Заголовок не поменялся. Положи в его текст имя из объекта.', 'The heading didn’t change. Put the object’s name into its text.'));
tx(C, "s8.msgs.noInfo", L3("Abzas o'zgarmadi. Uning matniga obyektdagi yozuv va sonni qo'ying.", 'Абзац не поменялся. Положи в его текст подпись и число из объекта.', 'The paragraph didn’t change. Put the label and the object’s number into its text.'));
tx(C, "s8.msgs.swap", L3("Matnlar joy almashgan: ism sarlavhaga, yozuv va son abzasga tushishi kerak.", 'Тексты перепутаны местами: имя — в заголовок, подпись и число — в абзац.', 'The texts are swapped: the name goes in the heading, the label and number in the paragraph.'));
tx(C, "s8.msgs.wholeObj", L3("Sahifaga butun obyekt tushdi: object Object degan yozuv chiqdi. Bitta xususiyat kerak: obyekt nomi, nuqta, xususiyat.", 'На страницу попал весь объект — вышла надпись object Object. Нужно одно свойство: имя объекта, точка, свойство.', 'The whole object landed on the page, so it says object Object. You need one property: the object’s name, a dot, the property.'));
tx(C, "s8.msgs.format", L3("Yozuv ham, son ham joyida, oradagi bo'shliqlar esa boshqacha. «Kerak» bilan solishtiring.", 'Подпись и число на месте, но пробелы не те. Сравни с «Нужно».', 'The label and the number are there, but the spaces are off. Compare with the Goal.'));
tx(C, "s8.msgs.noLabel2", L3("Abzasda faqat son. Qo'shtirnoqdagi yozuv va plyus kerak.", 'В абзаце только число. Нужна подпись в кавычках и плюс.', 'The paragraph shows only the number. You need the label in quotes and a plus.'));
tx(C, "s8.msgs.valTitle", L3("Sarlavhada boshqa narsa. Obyektdagi ism kerak: obyekt nomi, nuqta, name.", 'В заголовке не то. Нужно имя из объекта: имя объекта, точка, name.', 'The heading shows something else. You need the object’s name: the object’s name, a dot, name.'));
tx(C, "s8.msgs.valInfo", L3("Abzasda boshqa narsa. Obyektdagi yozuv va son kerak.", 'В абзаце не то. Нужны подпись и число из объекта.', 'The paragraph shows something else. You need the label and the object’s number.'));
tx(C, "s8.msgs.handText", L3("Ism yoki son qo'lda yozilgan: boshqa obyekt bilan natija boshqacha chiqdi. Ularni obyektdan oling. Jadvalga qarang.", 'Имя или число вписано руками: с другим объектом вышло не то. Бери их из объекта. Посмотри на таблицу.', 'The name or number is typed by hand: with another object the result was off. Take them from the object. Look at the table.'));
tx(C, "s8.msgs.hidden", L3("Boshqa obyekt bilan tekshirdik: natija boshqacha chiqdi. Jadvalga qarang.", 'Мы проверили с другим объектом — вышло не то. Посмотри на таблицу.', 'We tried another object, and the result was off. Look at the table.'));
tx(C, "s8.hints[0]", L3("Oldin abzasni toping, o'tgan darslardagidek. Keyin sarlavhaga matn qo'ying. Keyin abzasga.", 'Сначала найди абзац, как в прошлых уроках. Потом положи текст в заголовок. Потом — в абзац.', 'First find the paragraph, like in earlier lessons. Then put text in the heading. Then in the paragraph.'));
tx(C, "s8.hints[1]", L3("Qidiruv qatorida qaysi element va qaysi selektor kerak? Yozish qatorida: qaysi quti, qaysi xususiyat, qiymat qayerdan olinadi?", "Что нужно в строке поиска: какой элемент и какой селектор? В строке записи: какая коробка, какое свойство и откуда взять значение?", "What does the search line need: which element and which selector? In the writing line: which box, which property, and where does the value come from?"));
tx(C, "s8.hints[2]", L3("Namunaga qarang: boshqa obyekt, boshqa nomlar. Uni kartochkangizga moslang.", 'Посмотри на образец: другой объект, другие имена. Подгони под свою карточку.', 'Look at the example: a different object, different names. Adapt it to your card.'));
tx(C, "s8.ok", L3("Kartochka gapira boshladi, qaysi obyekt bo'lsa ham!", 'Карточка заговорила — с любым объектом!', 'The card started talking, with any object!'));

// E1 — итог
tx(C, "e1.eyebrow", L3('Xulosa', 'Итог', 'Summary'));
tx(C, "e1.ask", L3("Sahifadagi matn", 'Текст на странице', 'Text on the page'));
tx(C, "e1.roles.read", L3("el.textContent — element ichidagi matn", 'el.textContent — текст внутри элемента', 'el.textContent: the text inside an element'));
tx(C, "e1.roles.write", L3('el.textContent = "…" — sahifa yangi gapni aytadi; index.html o\'zgarmaydi', 'el.textContent = "…" — страница говорит новое; index.html прежний', 'el.textContent = "…": the page says something new; index.html stays the same'));
tx(C, "e1.roles.box", L3('el = "…" — quti almashadi, sahifa emas', 'el = "…" — меняется коробка, а не страница', 'el = "…": the box changes, not the page'));
tx(C, "e1.roles.loop", L3("items[i].textContent siklda — har biriga o'z matni", 'items[i].textContent в цикле — каждому свой текст', 'items[i].textContent in a loop: its own text for each'));
txk(C, "e1.say", 'riddle', L3("Birinchi urinishim qanday tugaganini bilasiz: matnni to'g'ridan-to'g'ri qutiga soldim. Quti almashdi, sahifa esa o'zgarmadi. Element matniga nuqta orqali yetib boramiz: textContent.",
  'Чем кончилась моя первая попытка, ты знаешь: я положил текст прямо в коробку. Поменялась коробка, а страница — нет. До текста элемента доходят через точку: textContent.',
  'You know how my first try ended: I put the text straight into the box. The box changed, but the page didn’t. You reach an element’s text through a dot: textContent.'));
txk(C, "e1.say", 'read', L3("Element nuqta textContent element ichidagi matnni beradi. Uni konsolga chiqarish mumkin.", 'элемент точка textContent — текст внутри элемента. Его можно вывести в консоль.', 'element dot textContent is the text inside the element. You can print it to the console.'));
txk(C, "e1.say", 'write', L3("textContent nomidan keyin tenglik belgisi va yangi matn qo'ysak, sahifa yangi gapni aytadi. index.html fayli esa o'zgarmaydi.", 'После textContent знак равно и новый текст — и страница говорит новое. А файл index точка html не меняется.', 'An equals sign and new text after textContent, and the page says something new. The index dot html file doesn’t change.'));
txk(C, "e1.say", 'box', L3("Tenglik belgisi to'g'ridan-to'g'ri quti nomidan keyin kelsa, quti almashadi, sahifa emas.", 'Знак равно сразу после имени коробки меняет коробку, а не страницу.', 'An equals sign right after a box’s name changes the box, not the page.'));
txk(C, "e1.say", 'loop', L3("Ro'yxatning o'z matni yo'q. Siklda har aylanishda items va kvadrat qavsdagi i har bir elementga o'z matnini yozadi.", 'У списка своего текста нет. В цикле на каждом круге items с индексом i — каждому элементу свой текст.', 'A list has no text of its own. In a loop, each round, items at index i: each element gets its own text.'));
txk(C, "e1.say", 'own', L3("Mana, sizning kartochkangiz: sarlavha ham, abzas ham obyektdagi qiymatlarni aytyapti.", 'А вот твоя карточка: и заголовок, и абзац говорят то, что лежит в объекте.', 'And here’s your card: the heading and the paragraph both say what’s in the object.'));
txk(C, "e1.say", 'ownKodi', L3("Mana, mening kartochkam: sarlavhada uy hayvonimning ismi, abzasda esa uning yoshi.", 'А вот моя карточка: в заголовке имя моего питомца, а в абзаце его возраст.', 'And here’s my card: my pet’s name in the heading, and its age in the paragraph.'));
txk(C, "e1.say", null, L3("Endi sahifa biz xohlagan gapni aytadi. Ko'rinishi esa o'sha-o'sha: ranglari ham avvalgidek. Do'kondagi tugmani koddan boshqa rangga bo'yash yoki yashirish mumkinmi? Buni keyingi darsda tekshiramiz!",
  "Теперь страница говорит нашими словами. А выглядит всё так же: цвета те же. Можно ли из кода перекрасить кнопку в лавке или спрятать её? Проверим на следующем уроке!",
  "Now the page says what we want. But it looks just the same: the same colours. Can code repaint the shop’s button or hide it? We’ll check next lesson!"));
