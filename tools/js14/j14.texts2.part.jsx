// Новые ключи 03 (п. 4.1), ссылки «= Урок 23 / 11» раздела 3 (дословно из исходников этих уроков), CYR_JS, печатные тексты страниц.
// 03 п. 4.1
tx(C, "s7.rounds[2].endOk", L3("Bu qator siklni yopadi, xolos: unda tuzatadigan narsa yo'q.", 'Эта строка только закрывает цикл — чинить в ней нечего.', 'This line only closes the loop: there’s nothing to fix in it.'));
tx(C, "s8.msgs.whole8", L3("Bo'sh joyga faqat qidiruv yoziladi: let va quti nomi allaqachon bor.", 'В пропуск — только поиск: let и имя коробки уже есть.', 'Only the search goes in the gap: let and the box name are already there.'));
tx(C, "s8.msgs.outer8", L3("Bu xususiyat element ichidagi matnni emas, butun elementni almashtiradi. Element ichidagi matn uchun xususiyat: textContent.", 'Это свойство заменит весь элемент, а не только текст в нём. Текст внутри элемента — textContent.', 'That property would replace the whole element, not just its text. The text inside an element is textContent.'));
tx(C, "s8.msgs.syntaxQ", L3("JavaScript qidiruv qatorini tushunmadi. Tekshiring: document, nuqta, querySelector, qo'shtirnoq ichidagi selektor va yopilgan qavslar.", 'JavaScript не понял строку поиска. Проверь: document, точка, querySelector, селектор в кавычках и закрытые скобки.', 'JavaScript didn’t understand the search line. Check: document, a dot, querySelector, the selector in quotes and closed brackets.'));
tx(C, "s8.msgs.noCmd", L3("Bu yerda bunday buyruq yo'q. Element matni qavssiz o'zgartiriladi: quti, nuqta, textContent, tenglik belgisi, qiymat.", 'Такой команды здесь нет. Текст элемента меняют без скобок: коробка, точка, textContent, знак равно, значение.', 'There’s no such command here. An element’s text is changed without brackets: the box, a dot, textContent, an equals sign, the value.'));
// CYR_JS (tools/js1/j1-screens.jsx, дословно)
const CYR_JS3 = L3("Harflar kirillchada yozilganga o'xshaydi. JavaScript buyruqlari lotin harflarida yoziladi: klaviaturani EN ga almashtiring.", 'Похоже, буквы набраны по-русски. Команды JavaScript пишут английскими буквами: переключи клавиатуру на EN.', 'Looks like some letters are Cyrillic. JavaScript commands use English letters: switch your keyboard to EN.');
tx(C, "s4.msgs.cyr", CYR_JS3);
tx(C, "s8.msgs.cyr", CYR_JS3);
// = Урок 23 (tools/js13/j13.texts.part.jsx и j13.texts2.part.jsx: тексты 23/02 с правками 23/03)
tx(C, "s8.msgs.cyrSel", L3("Selektorda kirill harflari bor. HTML kodidagi nomlar lotin harflarida yozilgan: selektorni ham lotin harflarida yozing.", 'В селекторе русские буквы. Имена в HTML записаны латиницей — напиши селектор латинскими буквами.', 'The selector has Cyrillic letters. The names in the HTML are in English letters, so write the selector in English letters too.'));
tx(C, "s8.msgs.noQuotesSel", L3("Selektor qo'shtirnoqsiz yozilgan, JavaScript uni tushunmadi. Selektor qo'shtirnoq ichida yoziladi.", 'Селектор без кавычек — JavaScript его не понял. Селектор пишут в кавычках.', 'The selector has no quotes, so JavaScript didn’t understand it. A selector is written in quotes.'));
tx(C, "s8.msgs.docCase", L3("JavaScript katta va kichik harflarni farqlaydi: sahifaning nomi document, uni kichik harflar bilan yozing.", 'JavaScript различает большие и маленькие буквы: страница — document с маленькой буквы.', 'JavaScript tells capital and small letters apart: the page is document, with a small letter.'));
tx(C, "s8.msgs.badSel", L3("Konsolda qizil xabar: brauzer bunday selektorni tushunmadi. Panjara belgisidan keyin bo'shliqsiz id nomi, nuqtadan keyin esa bo'shliqsiz class nomi yoziladi.", 'В консоли красное сообщение: браузер не понял такой селектор. После решётки сразу пишут имя id, после точки — сразу имя класса.', 'A red message in the console: the browser didn’t understand that selector. Right after a hash sign comes the id name, and right after a dot comes the class name.'));
tx(C, "s8.msgs.noQuotes2", L3("Qavs ichida qo'shtirnoqsiz so'z turibdi: JavaScript uni quti nomi deb o'yladi. Selektor qo'shtirnoq ichida yoziladi.", 'В скобках слово без кавычек — JavaScript принял его за имя коробки. Селектор пишут в кавычках.', 'There’s a word in the brackets without quotes, so JavaScript took it for a box name. A selector is written in quotes.'));
tx(C, "s8.msgs.name", L3("JavaScript bunday so'zni bilmaydi. Sahifaning nomi document, u kichik harflar bilan yoziladi.", 'Такого слова JavaScript не знает. Страница — document, маленькими буквами.', 'JavaScript doesn’t know that word. The page is document, in small letters.'));
tx(C, "s8.msgs.notDoc", L3("Sahifani document biladi: qidiruv document nuqta querySelector bilan boshlanadi.", 'Страницу знает document: поиск начинается с document точка querySelector.', 'document knows the page: the search starts with document dot querySelector.'));
// = Урок 11 (tools/js11/j11.texts2.part.jsx): третья ступень S7
tx(C, "s7.hint3", L3("Yonib turgan tuzatishni tanlang.", 'Выбери подсвеченное исправление.', 'Pick the highlighted fix.'));
tx(C, "s7.hint3Line", L3("Yonib turgan qatorni bosing.", 'Нажми подсвеченную строку.', 'Tap the highlighted line.'));
// Образец третьей ступени S8 (02 раздел 3: «Narx: » — из OUT своего языка); подпись «Jonlar: » образца S4 R2 — в j14.texts.part.jsx
tx(OUT, "price", L3('Narx: ', 'Цена: ', 'Price: '));
const S8_EX = (l) => 'let box = document.querySelector("#price");\nnameEl.textContent = toy.title;\nbox.textContent = "' + OUT.price[l] + '" + toy.price;';
tx(C, "s8.example", L3(S8_EX('uz'), S8_EX('ru'), S8_EX('en')));
// Печатные тексты страниц: лавка — OUT Урока 24 без изменений
tx(OUT, "title", L3('Kodi Run', 'Kodi Run', 'Kodi Run'));
tx(OUT, "shop", L3("Do'kon", 'Лавка', 'Shop'));
tx(OUT, "coins", L3('Tangalar: 50', 'Монеты: 50', 'Coins: 50'));
tx(OUT, "sword", L3('Qilich', 'Меч', 'Sword'));
tx(OUT, "shield", L3('Qalqon', 'Щит', 'Shield'));
tx(OUT, "potion", L3('Eliksir', 'Зелье', 'Potion'));
tx(OUT, "buyBtn", L3('Sotib olish', 'Купить', 'Buy'));
tx(OUT, "sellBtn", L3('Sotish', 'Продать', 'Sell'));
// Подписи «Памяти» и вида цикла — как в Уроке 24
tx(UI, 'lenLabel', L3('length', 'length', 'length'));
tx(JEX, 'iter', L3('{n}-aylanish', 'круг {n}', 'round {n}'));
tx(JEX, 'loopStop', L3("Sikl to'xtatildi: mingdan ortiq aylanish", 'Цикл остановлен: больше тысячи кругов', 'Loop stopped: more than a thousand rounds'));
tx(JEX, 'more', L3('… yana {n} qator', '… ещё строк: {n}', '… {n} more lines'));
