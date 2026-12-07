// Замены поверх авто-текстов (j14b.texts.part.jsx): 02 раздел 5 (5.1 (а), (в), (г); 5.2; 5.3; 5.6 (б)), 03 п. 4.1–4.2;
// ключи «= Урок 23 / 24 / 25» — дословно из их исходников (tools/js13b/j13b.texts*.part.jsx) и решений (urok-25/02 с правками 25/03).
const txkSet = (root, path, k, v) => { const it = path.split('.').reduce((o, x) => o[x], root).find((x) => x.k === k); if (it) it.text = v; };

// 02 п. 5.2 / 03 п. 1 (5.2): название следующего урока — без номера
tx(UI, 'next', L3('Bosish: addEventListener', 'Клик: addEventListener', 'Click: addEventListener'));
// 03 п. 4.3: таблица прогонов — UI.runs Урока 24 (дословно по 03 п. 1)
tx(UI, 'runs', L3('{n} ta element', '{n} элем.', '{n} items'));

// 02 п. 5.1 (а)
tx(C, 'h2.say[0]', L3("Tugmani koddan boshqa rangga bo'yash yoki yashirish mumkinmi? Shu savol bilan xayrlashgan edik. Do'konga keyinroq qaytamiz, oldin o'yin menyusida sinab ko'ramiz. Har bir elementda classList bor, ya'ni elementning class nomlari to'plami. add buyrug'i bu to'plamga yangi class qo'shadi. Tugma nima bo'ladi, class atributi-chi? Taxmin qiling!",
  'Можно ли из кода перекрасить кнопку или спрятать её? На этом вопросе мы и расстались. В лавку вернёмся позже, а сначала попробуем в меню игры. У каждого элемента есть classList — то есть набор имён его классов. Команда add добавляет в этот набор новый класс. Что станет с кнопкой и с её атрибутом class? Угадай!',
  'Can code repaint a button, or hide it? That’s the question we ended on. We’ll get back to the shop later; first let’s try it in the game menu. Every element has a classList: the set of its class names. The add command puts a new class into that set. What happens to the button, and to its class attribute? Take a guess!'));
// 02 п. 5.3
tx(C, 'h2.say[1]', L3("Brauzerning Elements bo'limiga qarang, u sahifaning hozirgi kodini ko'rsatadi. level nomli class joyida qoldi, yoniga active qo'shildi, tugma esa oltin rangga kirdi! Demak, uni JavaScript bo'yadi. Unda istalgan class tugmani bo'yay oladi: gold degan class yozsam, tugma oltin bo'ladi. Ish oson ekan-ku!",
  'Посмотри во вкладку Elements в браузере — она показывает код страницы прямо сейчас. Класс level остался, к нему добавился active — и кнопка стала золотой! Значит, её покрасил JavaScript. Тогда любой класс перекрасит: напишу класс gold — и кнопка станет золотой. Проще простого!',
  'Look at the Elements tab in the browser: it shows the page’s code right now. The level class stayed, active joined it, and the button turned gold! So JavaScript painted it. Then any class will repaint it: if I write a class called gold, the button turns gold. Easy as pie!'));
tx(C, 's1.say', L3("Tugmaga bu kiyim qayerdan keldi? Kodni yana ishga tushiramiz. Uch joyni kuzating: tugmani, Elements bo'limini va style.css faylini. Elements o'zgaradi, index.html fayli esa avvalgidek o'zgarmaydi. Ko'rinish alohida faylda turadi: uni link qatori ulaydi, xuddi Bootstrap darslaridagidek.",
  'Откуда у кнопки эта одежда? Запустим код ещё раз. Следи за тремя местами: кнопкой, вкладкой Elements и файлом style точка css. Elements меняется, а файл index точка html, как и раньше, — нет. А вид лежит в отдельном файле: его подключает строка link, как на уроках Bootstrap.',
  'Where did the button get this outfit? Let’s run the code again. Watch three places: the button, the Elements tab, and the style dot css file. Elements changes, while the index dot html file stays the same, just like before. The look lives in a separate file: the link line connects it, just like in the Bootstrap lessons.'));

// 02 п. 5.1 (в) + 03 п. 4.1 (why)
tx(C, 's2.rounds[0].no.same', L3("style.css faylida hidden uchun qoida bor: class qo'shilishi bilan u ishladi.", 'В style точка css есть правило для hidden: как только класс добавился, оно сработало.', 'style dot css has a rule for hidden: as soon as the class was added, it kicked in.'));
tx(C, 's2.rounds[0].no.locked', L3("Kulrang va ustidan chizilgan ko'rinishni locked qoidasi beradi, qo'shilgani esa hidden.", 'Серый и зачёркнутый вид даёт правило locked, а добавили hidden.', 'The grey, crossed-out look comes from the locked rule, but hidden was added.'));
tx(C, 's2.rounds[0].why', L3("hidden qoidasi ishladi: maslahat sahifadan yo'qoldi, Elements bo'limida esa joyida turibdi. Mana, element yashirindi!", 'Сработало правило hidden: подсказка исчезла со страницы, а во вкладке Elements она на месте. Вот элемент и спрятан!', 'The hidden rule kicked in: the hint vanished from the page, but it’s still there in the Elements tab. There, the element is hidden!'));
tx(C, 's2.rounds[0].twin.why', L3("locked qoidasi ishladi: Boshlash tugmasi kulrang, matni ustidan chizilgan.", 'Сработало правило locked: кнопка Старт серая, текст зачёркнут.', 'The locked rule kicked in: the Start button is grey, its text crossed out.'));

// 03 п. 4.2
tx(C, 's2.say', L3("Uchta qator, uchta taxmin. Ikkinchisida men o'ylab topgan gold degan class bor. Qani, sahifa qanday bo'ladi?", C.s2.say.ru, C.s2.say.en));
tx(C, 's2.rounds[1].no.err', L3("Qizil xabar yo'q: istalgan class nomini qo'shsa bo'ladi, qoidasi bo'lmasa ham.", C.s2.rounds[1].no.err.ru, C.s2.rounds[1].no.err.en));
tx(C, 's2.riddle', L3("Adashgan joyim shu ekan! gold degan class qo'shildi, Elements bo'limida u turibdi, ko'rinish esa o'sha-o'sha: style.css faylida gold qoidasi yo'q. add buyrug'i hech narsani bo'yamaydi, u faqat nom qo'shadi. Kiyimni esa CSS kiydiradi, nomga mos qoida bo'lsagina.",
  'Вот где я ошибся! Класс gold добавился, во вкладке Elements он есть, а вид прежний: в style точка css нет правила gold. Команда add ничего не красит, она только добавляет имя. А одежду надевает CSS — если для этого имени есть правило.',
  'So that’s where I went wrong! The gold class was added, it’s right there in the Elements tab, but the look is the same: style dot css has no gold rule. The add command doesn’t paint anything; it only adds a name. CSS puts on the outfit, but only if there’s a rule for that name.'));
tx(C, 's3.steps[1]', L3("Qiymat qo'shtirnoq ichidagi matn bo'ladi. O'lcham bo'lsa, xuddi CSS kodidagidek o'lchov birligi bilan yoziladi: yigirma to'rt, keyin px. Maslahat kattalashdi.",
  'Значение — текст в кавычках. Если это размер — с единицей, как в CSS: двадцать четыре, потом px. Подсказка стала крупнее.',
  'The value is text in quotes. If it’s a size, it has a unit, just like in CSS: twenty-four, then px. The hint got bigger.'));
tx(C, 's3.help[1]', L3("Element, nuqta, style, nuqta, xususiyat nomi, tenglik belgisi, qo'shtirnoqdagi qiymat. Nom qo'shib yoziladi, keyingi so'z katta harf bilan; o'lcham bo'lsa, birligi bilan.",
  'Элемент, точка, style, точка, имя свойства, знак равно, значение в кавычках. Имя слитно, следующее слово с большой буквы; размер — с единицей.',
  'The element, a dot, style, a dot, the property name, an equals sign, the value in quotes. The name is one word, the next word starts with a capital; a size has a unit.'));
C.s1.help[2] = L3(C.s1.help[2].uz, 'В жизни так же: бейдж «Дежурный» в школе. Что делает дежурный, записано в школьных правилах. С бейджем правила касаются и тебя, без него — уже нет.', C.s1.help[2].en);
tx(C, 's7.msgs.dotNoQuotes', L3("Class nomi qo'shtirnoqda yoziladi, oldida nuqta ham, panjara belgisi ham bo'lmaydi.", 'Имя класса пишут в кавычках, без точки и без решётки.', 'A class name goes in quotes, with no dot and no hash sign.'));
tx(C, 'e2.roles.style', L3('style.backgroundColor = "gold" — bitta xususiyat: nom qo\'shib, qiymat qo\'shtirnoqda, o\'lcham birligi bilan', 'style.backgroundColor = "gold" — одно свойство: имя слитно, значение в кавычках, размер — с единицей', 'style.backgroundColor = "gold": one property; name as one word, value in quotes, a size with its unit'));
txkSet(C, 'e2.say', 'style', L3("style bitta xususiyatni to'g'ridan-to'g'ri elementga yozadi: nomi qo'shib yoziladi, qiymati qo'shtirnoqda, o'lcham esa birligi bilan.", 'style пишет одно свойство прямо в элемент: имя слитно, значение в кавычках, а размер — с единицей.', 'style writes one property right onto the element: the name as one word, the value in quotes, and a size with its unit.'));
txkSet(C, 'e2.say', 'riddle', L3("Endi o'zimga kulaman: class qo'shsam, tugmani JavaScript o'zi bo'yaydi deb o'ylagan ekanman! add faqat nom qo'shadi, kiyimni esa CSS kiydiradi.",
  'Теперь самому смешно: я думал, что стоит добавить класс — и JavaScript сам покрасит кнопку! add только добавляет имя, а одежду надевает CSS.',
  'Now I laugh at myself: I thought that if I added a class, JavaScript would paint the button by itself! add only adds a name; CSS puts on the outfit.'));
// 02 п. 5.1 (г)
txkSet(C, 'e2.say', 'css', L3("Class bu shunchaki nom. Kiyimni style.css faylidagi qoida beradi: u tugmani bo'yaydi ham, yashiradi ham. Qoida bo'lmasa, ko'rinish o'zgarmaydi. Class nomi nuqtasiz yoziladi.",
  'Класс — просто имя. Одежду даёт правило в style точка css: оно и красит кнопку, и прячет. Нет правила — вид не меняется. Имя класса пишут без точки.',
  'A class is just a name. The outfit comes from a rule in style dot css: it can paint a button or hide it. No rule, no change. A class name has no dot.'));
// 02 п. 5.6 (б)
tx(C, 's7.msgs.lostCls', L3("Avvalgi class yo'qoldi: bu yozuv hamma class nomlarini birdaniga almashtirdi. classList nuqta add esa bitta nom qo'shadi, qolganiga tegmaydi.", 'Прежний класс пропал: такая запись заменила все классы сразу. А classList точка add добавляет один и остальные не трогает.', 'The old class is gone: that line replaced all the classes at once. classList dot add adds one name and leaves the rest alone.'));

// 02 раздел 3 — строка ph1 · ph2 · ph3 (авто-разбор взял только ph1)
tx(C, 's7.ph2', L3('qidiruv', 'поиск', 'search'));
tx(C, 's7.ph3', L3('class', 'класс', 'class'));
// Общие тексты S4 R1 в S7 (02 раздел 3: «= C.s4.rounds[0].msgs.…»)
['cyrCls', 'space', 'dot', 'hash', 'case', 'noRule'].forEach((k) => tx(C, 's7.msgs.' + k, C.s4.rounds[0].msgs[k]));

// ── «= Урок 23 / 24» — дословно из tools/js13b/j13b.texts*.part.jsx ──────────────────────────────────────────────
// CYR_JS (tools/js1/j1-screens.jsx, дословно — через Урок 24)
tx(C, 's4.rounds[1].msgs.cyr', L3("Harflar kirillchada yozilganga o'xshaydi. JavaScript buyruqlari lotin harflarida yoziladi: klaviaturani inglizcha rejimga o'tkazing.", 'Похоже, буквы набраны по-русски. Команды JavaScript пишут английскими буквами: переключи клавиатуру на английскую раскладку.', 'Looks like some letters are Cyrillic. JavaScript commands use English letters: switch your keyboard to English.'));
tx(C, 's7.msgs.cyr', C.s4.rounds[1].msgs.cyr);
tx(C, 's7.msgs.cyrSel', L3("Selektorda kirill harflari bor. HTML kodidagi nomlar lotin harflarida yozilgan: selektorni ham lotin harflarida yozing.", 'В селекторе русские буквы. Имена в HTML записаны латиницей — напиши селектор латинскими буквами.', 'The selector has Cyrillic letters. The names in the HTML are in English letters, so write the selector in English letters too.'));
tx(C, 's7.msgs.nameI', L3("i nomi sikl hisoblagichiniki. Qutiga boshqa nom bering.", 'Имя i занято счётчиком цикла. Дай коробке другое имя.', 'The name i is taken by the loop’s counter. Give the box another name.'));
tx(C, 's7.msgs.nameBusy', L3("Bu nom JavaScript ichida band. Qutiga boshqa nom bering.", 'Это имя в JavaScript занято. Дай коробке другое имя.', 'That name is already taken in JavaScript. Give the box another name.'));
tx(C, 's7.msgs.nameBad', L3("Quti nomi lotin harflaridan iborat bo'ladi: bo'sh joysiz, belgilarsiz va raqam bilan boshlanmaydi.", 'Имя коробки — латинские буквы, без пробелов и знаков, не с цифры.', 'A box name is made of English letters: no spaces, no signs, and it doesn’t start with a digit.'));
tx(C, 's7.msgs.whole2', L3("Ikkinchi joyga faqat qidiruv yoziladi: let va quti nomi allaqachon bor.", 'Во второе место — только поиск: let и имя уже есть.', 'Only the search goes in the second spot: let and the name are already there.'));
tx(C, 's7.msgs.otherMethod', L3("Bunday buyruq ham bor, lekin bugun biz querySelectorAll buyrug'ini o'rganyapmiz: u CSS selektorlarini tushunadi.", 'Такая команда тоже есть, но сегодня мы учим querySelectorAll — он понимает селекторы CSS.', 'That command exists too, but today we’re learning querySelectorAll: it understands CSS selectors.'));
tx(C, 's7.msgs.noQsa', L3("Hammasini yig'ish uchun document, nuqta, querySelectorAll va qavs ichida qo'shtirnoqdagi selektor kerak.", 'Чтобы собрать всё: document, точка, querySelectorAll и в скобках селектор в кавычках.', 'To collect everything: document, a dot, querySelectorAll, and a selector in quotes inside the brackets.'));
tx(C, 's7.msgs.noQuotesSel', L3("Selektor qo'shtirnoqsiz yozilgan, JavaScript uni tushunmadi. Selektor qo'shtirnoq ichida yoziladi.", 'Селектор без кавычек — JavaScript его не понял. Селектор пишут в кавычках.', 'The selector has no quotes, so JavaScript didn’t understand it. A selector is written in quotes.'));
tx(C, 's7.msgs.docCase', L3("JavaScript katta va kichik harflarni farqlaydi: sahifa — kichik harf bilan yozilgan document.", 'JavaScript различает большие и маленькие буквы: страница — document с маленькой буквы.', 'JavaScript tells capital and small letters apart: the page is document, with a small letter.'));
tx(C, 's7.msgs.noQuotes2', L3("Qavs ichida qo'shtirnoqsiz so'z turibdi: JavaScript uni quti nomi deb o'yladi. Selektor qo'shtirnoq ichida yoziladi.", 'В скобках слово без кавычек — JavaScript принял его за имя коробки. Селектор пишут в кавычках.', 'There’s a word in the brackets without quotes, so JavaScript took it for a box name. A selector is written in quotes.'));
tx(C, 's7.msgs.name', L3("JavaScript bunday so'zni bilmaydi. Sahifa kichik harflar bilan document deb yoziladi.", 'Такого слова JavaScript не знает. Страница — document, маленькими буквами.', 'JavaScript doesn’t know that word. The page is document, in small letters.'));
tx(C, 's7.msgs.badSel', L3("Konsolda qizil xabar: brauzer bunday selektorni tushunmadi. Panjara belgisidan keyin darhol id nomi, nuqtadan keyin esa darhol class nomi yoziladi.", 'В консоли красное сообщение: браузер не понял такой селектор. После решётки сразу пишут имя id, после точки — сразу имя класса.', 'A red message in the console: the browser didn’t understand that selector. Right after a hash sign comes the id name, and right after a dot comes the class name.'));
tx(C, 's7.msgs.qsaName', L3("document obyektida bunday buyruq yo'q. querySelectorAll harfma-harf yoziladi: S va A harflari katta.", 'У document нет такой команды. querySelectorAll — буква в букву: S и A большие.', 'document has no such command. querySelectorAll is written letter for letter, with capital S and A.'));
tx(C, 's7.msgs.notDoc', L3("Sahifani document biladi: qidiruv document nuqta querySelectorAll bilan boshlanadi.", 'Страницу знает document: поиск начинается с document, точки и querySelectorAll.', 'document knows the page: the search starts with document dot querySelectorAll.'));
tx(C, 's7.msgs.oneEl', L3("Qutida bitta element: querySelector birinchisini oldi. Hammasini yig'ish uchun querySelectorAll kerak.", 'В коробке один элемент — querySelector взял первый. Чтобы собрать все, нужен querySelectorAll.', 'The box holds one element: querySelector took the first. To collect them all, you need querySelectorAll.'));
tx(C, 's7.msgs.oneNull', L3("querySelector hech narsa topmadi, qutida null, shuning uchun qizil xabar chiqdi. Hammasini yig'ish uchun querySelectorAll kerak.", 'querySelector ничего не нашёл — в коробке null, отсюда красное сообщение. Чтобы собрать все, нужен querySelectorAll.', 'querySelector found nothing, so the box holds null, which is why there’s a red message. To collect them all, you need querySelectorAll.'));
tx(C, 's7.msgs.notList', L3("Qutiga topilganlar ro'yxati tushmadi. Faqat document nuqta querySelectorAll va qavsdagi selektorni qoldiring.", 'В коробку попал не список найденного. Оставь только document, точку, querySelectorAll и селектор в скобках.', 'What went into the box isn’t a list of found elements. Leave just document dot querySelectorAll with the selector in brackets.'));
tx(C, 's7.msgs.noMark', L3("Bunday teg yo'q: bu nom HTML kodida id yoki class sifatida yozilgan. Oldiga panjara belgisi yoki nuqta qo'ying.", 'Такого тега нет: это имя записано в HTML как id или class. Поставь перед ним решётку или точку.', 'There’s no such tag: this name is written in the HTML as an id or a class. Put a hash sign or a dot before it.'));
tx(C, 's7.msgs.dotId2', L3("Bu nom HTML kodida id sifatida yozilgan. Uning oldiga nuqta emas, panjara belgisi qo'yiladi.", 'Это имя в HTML — id. Перед ним не точка, а решётка.', 'This name is an id in the HTML. A hash sign goes before it, not a dot.'));
tx(C, 's7.msgs.hashCls2', L3("Bu nom HTML kodida class sifatida yozilgan. Uning oldiga panjara belgisi emas, nuqta qo'yiladi.", 'Это имя в HTML — class. Перед ним не решётка, а точка.', 'This name is a class in the HTML. A dot goes before it, not a hash sign.'));
tx(C, 's7.msgs.caseA', L3("Ro'yxat bo'sh. Harflar HTML kodidagidek bo'lishi kerak: katta-kichigi ham.", 'Список пустой. Буквы должны совпадать с HTML — большие и маленькие тоже.', 'The list is empty. The letters must match the HTML, capitals and small letters too.'));
tx(C, 's7.msgs.emptyOther2', L3("Hech narsa topilmadi: ro'yxat bo'sh. Nomni HTML kodi bilan harfma-harf solishtiring.", 'Ничего не нашлось — список пустой. Сравни имя с HTML буква за буквой.', 'Nothing was found: the list is empty. Compare the name with the HTML letter by letter.'));
tx(C, 's7.msgs.wrongSet', L3("Topilganlar kartochkadagilar bilan bir xil emas: ko'k ramkalarni punktir bilan solishtiring.", 'Найденное не совпадает с карточкой: сравни синие рамки с пунктиром.', 'What was found doesn’t match the card: compare the blue frames with the dashed ones.'));
tx(C, 's7.msgs.hidden', L3("Sahifaga yana bitta element qo'shib tekshirdik: natija boshqacha chiqdi. Jadvalga qarang.", 'Мы добавили на страницу ещё один элемент и проверили — вышло не то. Посмотри на таблицу.', 'We added one more element to the page and checked: the result was off. Look at the table.'));
// ── «= Урок 25» — дословно urok-25/02 (S8 boxName, noQuote8; S7 ask, askFix) с правками 25/03; hint3, hint3Line — Урок 11 ──
tx(C, 's7.msgs.boxName', L3("Bunday quti yo'q. Qutilarning nomi tepadagi qatorlarda: harfma-harf solishtiring.", 'Такой коробки нет. Имена коробок — в строках выше: сравни буква за буквой.', 'There’s no such box. The box names are in the lines above: compare letter by letter.'));
tx(C, 's7.msgs.noQuote8', L3("Bunday quti yo'q. Agar bu matn bo'lsa, uni qo'shtirnoqqa oling.", 'Такой коробки нет. Если это текст, возьми его в кавычки.', 'There’s no such box. If it’s text, put it in quotes.'));
tx(C, 's6.ask', L3("Buzuq qatorni bosing, keyin tuzatishni tanlang", 'Нажми сломанную строку, потом выбери исправление', 'Tap the broken line, then pick the fix'));
tx(C, 's6.askFix', L3("To'g'ri tuzatishni tanlang", 'Выбери верное исправление', 'Pick the right fix'));
tx(C, 's6.hint3', L3("Yonib turgan tuzatishni tanlang.", 'Выбери подсвеченное исправление.', 'Pick the highlighted fix.'));
tx(C, 's6.hint3Line', L3("Yonib turgan qatorni bosing.", 'Нажми подсвеченную строку.', 'Tap the highlighted line.'));

// ── Печатные тексты страниц: меню — OUT Урока 23 (через Урок 24), уровни 4–5 — Урок 24 (03 п. 1); лавка — Урок 24; Kalit, Almashish — 02 ──
tx(OUT, 'title', L3('Kodi Run', 'Kodi Run', 'Kodi Run'));
tx(OUT, 'score', L3('Ochko: 0', 'Очки: 0', 'Score: 0'));
tx(OUT, 'hint', L3('Darajani tanlang', 'Выбери уровень', 'Choose a level'));
tx(OUT, 'level1', L3('1-daraja', 'Уровень 1', 'Level 1'));
tx(OUT, 'level2', L3('2-daraja', 'Уровень 2', 'Level 2'));
tx(OUT, 'level3', L3('3-daraja', 'Уровень 3', 'Level 3'));
tx(OUT, 'level4', L3('4-daraja', 'Уровень 4', 'Level 4'));
tx(OUT, 'level5', L3('5-daraja', 'Уровень 5', 'Level 5'));
tx(OUT, 'start', L3('Boshlash', 'Старт', 'Start'));
tx(OUT, 'shop', L3("Do'kon", 'Лавка', 'Shop'));
tx(OUT, 'coins', L3('Tangalar: 50', 'Монеты: 50', 'Coins: 50'));
tx(OUT, 'sword', L3('Qilich', 'Меч', 'Sword'));
tx(OUT, 'shield', L3('Qalqon', 'Щит', 'Shield'));
tx(OUT, 'potion', L3('Eliksir', 'Зелье', 'Potion'));
tx(OUT, 'buyBtn', L3('Sotib olish', 'Купить', 'Buy'));
tx(OUT, 'sellBtn', L3('Sotish', 'Продать', 'Sell'));
// Подписи вида цикла и таблицы кругов — как в Уроке 24
tx(UI, 'colI', L3('i', 'i', 'i'));
tx(UI, 'colCond', L3('shart', 'условие', 'condition'));
tx(UI, 'lenLabel', L3('length', 'length', 'length'));
tx(JEX, 'iter', L3('{n}-aylanish', 'круг {n}', 'round {n}'));
tx(JEX, 'loopStop', L3("Sikl to'xtatildi: mingdan ortiq aylanish", 'Цикл остановлен: больше тысячи кругов', 'Loop stopped: more than a thousand rounds'));
tx(JEX, 'more', L3('… yana {n} qator', '… ещё строк: {n}', '… {n} more lines'));
// Ярлык пунктира цели — как в Уроках 23–25 (03 п. 4.4: «как в Уроках 23–25»)
tx(UI, 'target', L3('Kerak', 'Нужно', 'Goal'));
// Образцы третьей ступени S5 и S7 — код из 01 (S5 «Подсказки» 3, S7 «Подсказки» 3), одинаковый на трёх языках
tx(C, 's5.example', L3('for (let k = 0; k < cards.length; k++) {\n  cards[k].classList.add("big");\n}', 'for (let k = 0; k < cards.length; k++) {\n  cards[k].classList.add("big");\n}', 'for (let k = 0; k < cards.length; k++) {\n  cards[k].classList.add("big");\n}'));
tx(C, 's7.example', L3('let cards = document.querySelectorAll(".card");\ncards[i].classList.add("big");', 'let cards = document.querySelectorAll(".card");\ncards[i].classList.add("big");', 'let cards = document.querySelectorAll(".card");\ncards[i].classList.add("big");'));

// ── Пакет правок по независимой оценке (07.12.2026): новые строки исполнителя (редактор не успел — Я-М1; М2) ──────────
// Я-М1: S5, место 2 — кусочек "active" и кусочек места 1 на месте 2
tx(C, 's5.msgs.active', L3("active degan class oltin fon va ramka beradi, darajani esa yopmaydi. Yopiq daraja qanday ko'rinishini style.css faylidan qarang.", 'Класс active даёт золотой фон и рамку, а уровень не закрывает. Посмотри в style точка css, какой вид у закрытого уровня.', 'The active class gives a gold background and a border, but it doesn’t close the level. Look in style dot css to see what a closed level looks like.'));
tx(C, 's5.msgs.p2wrong', L3("Bu yerga qo'shtirnoq ichida class nomi kerak.", 'Здесь нужно имя класса в кавычках.', 'This spot needs a class name in quotes.'));
// М2: S6 — вторая верная строка-сосед в R2 и R3
tx(C, 's6.rounds[1].msgOk2', L3("Bu qator to'g'ri: u o'lchamni size qutisidan oladi. Qutida nima turibdi?", 'Эта строка верна: она берёт размер из коробки size. А что лежит в коробке?', 'This line is right: it takes the size from the size box. So what’s in the box?'));
tx(C, 's6.rounds[2].msgOk2', L3("Bu qator to'g'ri: u Boshlash tugmasini konsolga chiqaradi.", 'Эта строка верна: она выводит кнопку Старт в консоль.', 'This line is right: it shows the Start button in the console.'));
