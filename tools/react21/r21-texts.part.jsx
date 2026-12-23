// ТЕКСТЫ УРОКА 21 «Поиск и фильтрация». Узбекский — дословно из решения (docs/resheniya-react/urok-21.md, раздел 3, с правкой
// Р1 редактора), русский и английский — тем же смыслом. Сверх решения (печатное и подсказки): eyebrow, ask показов, askDone,
// s4.ph / hints / no (noProp, crash, other, query, other2, syntax, empty, cyr), s6.askTwin / askDone / opts, s8.askFix /
// askDone / hints / last / no.fix, s9.askDone / ph / hints / checks / no (кроме case, noMsg), e1.ask / roles.
// Полоса под окном Chrome — UI.wallets, UI.found; что сделает курсор в S6 — UI.act*.
Object.assign(UI, {
  wallets: L3("Holatlar", 'Состояния', 'States'),
  items: L3("{n} ta", '{n} шт.', '{n} items'),
  found: L3("Topildi: {n} ta", 'Найдено: {n}', 'Found: {n}'),
  actEmpty: L3("Qidiruv bo'sh", 'Поиск пустой', 'The search is empty'),
  actType: L3("Qidiruvga «{q}» yoziladi", 'В поиск напишут «{q}»', 'Someone types «{q}» into the search'),
  actErase: L3("«{q}» yoziladi, keyin o'chiriladi", 'Напишут «{q}», потом сотрут', 'Someone types «{q}», then erases it')
});
const NO_SYNTAX = L3("Hechqisi yo'q! Qizil oyna chiqdi: Vite faylni o'qiy olmadi. Qavslar va belgilarni tekshiring.", 'Ничего страшного! Вышло красное окно: Vite не смог прочитать файл. Проверь скобки и знаки.', "No problem! A red window came up: Vite couldn't read the file. Check the brackets and signs.");
const NO_EMPTY = L3("Oldin maydonga yozing.", 'Сначала напиши в поле.', 'First write in the field.');
const NO_CYR = L3("Hechqisi yo'q! Kodda faqat lotin harflari bo'ladi.", 'Ничего страшного! В коде только латинские буквы.', 'No problem! Code uses only Latin letters.');
const NO_WHITE = L3("Hechqisi yo'q! Oq sahifa chiqdi. Konsoldagi qizil yozuvni o'qing: u qaysi nom topilmaganini aytadi.", 'Ничего страшного! Страница побелела. Прочитай красную строку в консоли: она подскажет, какое имя не нашлось.', "No problem! The page went white. Read the red line in the console: it tells you which name wasn't found.");
const HINT_SAMPLE = L3("Pastdagi namunaga qarang va xuddi shunday yozing.", 'Посмотри на образец внизу и напиши так же.', 'Look at the sample below and write the same.');
const NO_RETURN = L3("Hechqisi yo'q! Jingalak qavs bilan return kerak bo'ladi. Qavssiz yozing.", 'Ничего страшного! С фигурными скобками нужен return. Напиши без скобок.', 'No problem! With curly braces you need return. Write it without the braces.');
const NO_OBJ = L3("Butun obyektda includes yo'q. Uning ismini oling.", 'У целого объекта нет includes. Возьми его имя.', "The whole object has no includes. Take its name.");
const C = {
  s1: {
    eyebrow: L3("Qidiruv", 'Поиск', 'Search'),
    say: [
      L3("Salom! Qidiruv maydoni tayyor. Yozilgan matn bo'yicha qahramonlarni ajratib olaman va ajratib olingan ro'yxatni setHeroes'ga beraman.", 'Привет! Поле поиска готово. По написанному тексту я отбираю героев и отдаю отобранный список в setHeroes.', 'Hi! The search field is ready. I filter the heroes by the typed text and give the filtered list to setHeroes.'),
      L3("Qani, qidiruvga Ro deb yozing, keyin o'chirib tashlang.", 'Ну-ка, напиши в поиске Ro, потом сотри.', 'Go on, type Ro into the search, then erase it.'),
      L3("Robo topildi. Matnni o'chirdik, qolganlar esa qaytmadi! Menimcha, ajratib olingan ro'yxatni holatga yozish to'g'ri. Siz nima deysiz? Tekshiramiz.", 'Robo нашёлся. Мы стёрли текст, а остальные не вернулись! По-моему, отобранный список правильно записывать в состояние. А ты что скажешь? Проверим.', "Robo was found. We erased the text, but the others didn't come back! I think writing the filtered list into the state is right. What do you say? Let's check.")
    ],
    ask: L3("Qidiruvga «Ro» deb yozing, keyin uni o'chiring", 'Напиши в поиске «Ro», потом сотри', 'Type «Ro» into the search, then erase it'),
    askDone: L3("Topishmoq: ajratib olingan ro'yxatni holatga yozish kerakmi?", 'Загадка: нужно ли записывать отобранный список в состояние?', 'Riddle: should the filtered list be written into the state?')
  },
  s2: {
    eyebrow: L3("includes", 'includes', 'includes'),
    say: [
      L3("Oldin yangi so'z: includes, ya'ni ichida bormi degani. Robo so'zida Ro bormi? Ha, true. Bulut so'zida-chi? Yo'q, false.", 'Сначала новое слово: includes, то есть «есть ли внутри». В слове Robo есть Ro? Да, true. А в слове Bulut? Нет, false.', 'First a new word: includes, that is, «is it inside». Is Ro inside the word Robo? Yes, true. And in the word Bulut? No, false.'),
      L3("Diqqat qiling: kichik ro bilan qidirsak, false chiqdi. includes katta va kichik harfni farqlaydi. Buni birozdan keyin hal qilamiz.", 'Внимание: если искать маленькое ro, вышло false. includes различает большие и маленькие буквы. Это мы скоро решим.', 'Look: when we searched for a small ro, it said false. includes tells big and small letters apart. We will solve this a bit later.')
    ],
    help: [
      L3("Konsoldagi uchta javobga qarang: true, false va yana false.", 'Посмотри на три ответа в консоли: true, false и снова false.', 'Look at the three answers in the console: true, false and false again.'),
      L3("includes matn ichida boshqa matn borligini tekshiradi.", 'includes проверяет, есть ли внутри текста другой текст.', 'includes checks whether another text is inside a text.'),
      L3("Kitobdan so'z qidirgandek: bor yoki yo'q.", 'Как искать слово в книге: есть или нет.', 'Like looking for a word in a book: it is there or it is not.')
    ],
    ask: L3("Kuzating: includes nima javob beradi?", 'Смотри: что отвечает includes?', 'Watch: what does includes answer?'),
    askDone: L3("includes: ichida bormi?", 'includes: есть ли внутри?', 'includes: is it inside?')
  },
  s3: {
    eyebrow: L3("Har chizishda", 'При каждой отрисовке', 'On every render'),
    say: [
      L3("Endi topishmoq. setHeroes ajratib olingan ro'yxatni eski ro'yxat o'rniga yozib qo'ydi. Qolgan qahramonlar holatdan butunlay o'chib ketdi, qaytaradigan joy yo'q.", 'Теперь загадка. setHeroes записал отобранный список вместо старого. Остальные герои совсем пропали из состояния, вернуть их неоткуда.', "Now the riddle. setHeroes wrote the filtered list in place of the old one. The other heroes vanished from the state completely, there is nowhere to bring them back from."),
      L3("To'g'ri yo'li: heroes'ga tegmaymiz. return'dan oldin shown qutisini hisoblaymiz va sahifaga shown'ni chiqaramiz.", 'Правильный путь: heroes не трогаем. Перед return считаем коробку shown и выводим на страницу shown.', "The right way: we don't touch heroes. Before return we compute the shown box and put shown on the page."),
      L3("Ro yozamiz: Robo. O'chiramiz: hammasi qaytdi! Components'da heroes doim to'rtta. Ajratilgan ro'yxat saqlanmaydi, har chizishda qayta hisoblanadi.", 'Пишем Ro: Robo. Стираем: все вернулись! В Components heroes всегда четыре. Отобранный список не хранится, он считается заново при каждой отрисовке.', "We type Ro: Robo. We erase it: everyone is back! In Components heroes is always four. The filtered list isn't stored, it's computed again on every render.")
    ],
    help: [
      L3("shown qutisiga va Components'dagi o'zgarmas heroes'ga qarang.", 'Посмотри на коробку shown и на неизменный heroes в Components.', 'Look at the shown box and at heroes in Components, which never changes.'),
      L3("Asl ma'lumot holatda qoladi, ajratib olingani esa har safar hisoblanadi.", 'Исходные данные остаются в состоянии, а отобранное считается каждый раз.', 'The original data stays in the state, and the filtered part is computed every time.'),
      L3("Javonni ko'zdan kechirgandek: kerakli kitoblarni ko'rasiz, qolganlari javonda turaveradi.", 'Как просматривать полку: видишь нужные книги, а остальные так и стоят на полке.', 'Like looking over a shelf: you see the books you need, and the rest stay on the shelf.')
    ],
    ask: L3("Kuzating: o'chirganda qahramonlar qaytadimi?", 'Смотри: вернутся ли герои, когда сотрём?', 'Watch: do the heroes come back when we erase?'),
    askDone: L3("Ajratib olingani har chizishda hisoblanadi", 'Отобранное считается при каждой отрисовке', 'The filtered part is computed on every render')
  },
  s4: {
    eyebrow: L3("Ajratish", 'Фильтрация', 'Filtering'),
    ask: [
      L3("Qahramon ismida qidiruv matni bo'lsa, u ro'yxatda qolsin: shartni yozing", 'Если в имени героя есть текст поиска, пусть он останется в списке: напиши условие', 'If the search text is in the hero\'s name, keep the hero in the list: write the condition'),
      L3("Sahifaga qaysi ro'yxatni chiqaramiz? Nomini yozing", 'Какой список выводим на страницу? Напиши его имя', 'Which list do we put on the page? Write its name')
    ],
    askDone: L3("Qidiruv to'g'ri ishlayapti", 'Поиск работает правильно', 'The search works correctly'),
    ph: [L3("hero…", 'hero…', 'hero…'), L3("…", '…', '…')],
    hints: [
      [
        L3("Har bir qahramon uchun so'raymiz: ismida qidiruv matni bormi?", 'Для каждого героя спрашиваем: есть ли в его имени текст поиска?', 'For every hero we ask: is the search text in their name?'),
        L3("hero.name, keyin nuqta va includes, qavs ichida query.", 'hero.name, потом точка и includes, в скобках query.', 'hero.name, then a dot and includes, with query in the parentheses.'),
        HINT_SAMPLE
      ],
      [
        L3("map qaysi ro'yxatni chizsin: hammasinimi yoki ajratib olinganinimi?", 'Какой список рисовать map: весь или отобранный?', 'Which list should map draw: all of it or the filtered one?'),
        L3("return'dan oldin hisoblagan qutimizning nomi kerak.", 'Нужно имя коробки, которую мы посчитали перед return.', 'You need the name of the box we computed before return.'),
        HINT_SAMPLE
      ]
    ],
    no: {
      obj: NO_OBJ,
      exact: L3("Hechqisi yo'q! Teng belgisi faqat to'liq ismni topadi. Ro yozilganda Robo topilmayapti.", 'Ничего страшного! Знак равенства находит только полное имя. Когда пишем Ro, Robo не находится.', "No problem! The equals sign only finds the full name. When we type Ro, Robo isn't found."),
      reversed: L3("Unday emas: teskari bo'lib qoldi, hatto qidiruv bo'sh bo'lsa ham hech kim chiqmayapti. Ism ichida qidiruv matni bormi, shuni so'rang.", 'Не то: получилось наоборот, даже при пустом поиске никого нет. Спроси, есть ли текст поиска внутри имени.', "Not that: it turned out backwards, even with an empty search nobody shows up. Ask whether the search text is inside the name."),
      arr: L3("heroes bu butun massiv. Strelkadagi bitta qahramonni oling.", 'heroes — это весь массив. Возьми одного героя из стрелки.', 'heroes is the whole array. Take the one hero from the arrow.'),
      noReturn: NO_RETURN,
      heroes: L3("Bu asl ro'yxat, u ajratilmagan. Ajratib olingan qutini chiqaring.", 'Это исходный список, он не отобран. Выведи отобранную коробку.', "This is the original list, it isn't filtered. Show the filtered box."),
      noProp: L3("Qahramonda bunday xususiyat yo'q. Ismi name, hammasi kichik harflar bilan.", 'У героя нет такого свойства. Имя — name, всё маленькими буквами.', 'The hero has no such property. The name is name, all in small letters.'),
      crash: NO_WHITE,
      other: L3("Ro'yxat kerakli tarzda ajratilmadi. Qahramon ismida qidiruv matni bormi, shuni so'rang.", 'Список отобрался не так, как нужно. Спроси, есть ли текст поиска в имени героя.', "The list wasn't filtered the right way. Ask whether the search text is inside the hero's name."),
      query: L3("Unday emas: query bu matn, unda map yo'q. Ajratib olingan qutini chiqaring.", 'Не то: query — это текст, у него нет map. Выведи отобранную коробку.', 'Not that: query is text, it has no map. Show the filtered box.'),
      other2: L3("Bu ajratib olingan quti emas. Uning nomini yozing.", 'Это не отобранная коробка. Напиши её имя.', "This isn't the filtered box. Write its name."),
      syntax: NO_SYNTAX,
      empty: NO_EMPTY,
      cyr: NO_CYR
    },
    ok: L3("Barakalla! Qidiruv ishlayapti va hech kim yo'qolmayapti.", 'Молодец! Поиск работает, и никто не пропадает.', 'Well done! The search works, and nobody disappears.')
  },
  s5: {
    eyebrow: L3("toLowerCase", 'toLowerCase', 'toLowerCase'),
    say: [
      L3("Endi harflar. Kimdir robo deb kichik harf bilan yozadi. Ikkala tomonni ham kichik harfga aylantiramiz: toLowerCase.", 'Теперь буквы. Кто-то пишет robo маленькими буквами. Переводим обе стороны в маленькие буквы: toLowerCase.', 'Now the letters. Someone types robo in small letters. We turn both sides into small letters: toLowerCase.'),
      L3("Ism ham, qidiruv ham kichik harflarda solishtiriladi. robo, ROBO, Robo, hammasi topiladi!", 'И имя, и поиск сравниваются маленькими буквами. robo, ROBO, Robo — всё находится!', 'Both the name and the search are compared in small letters. robo, ROBO, Robo: all of them are found!')
    ],
    help: [
      L3("Ikkala tomondagi toLowerCase'ga qarang.", 'Посмотри на toLowerCase с обеих сторон.', 'Look at toLowerCase on both sides.'),
      L3("Ikkala matn bir xil harflarda bo'lsa, katta-kichik farqi yo'qoladi.", 'Если оба текста в одинаковых буквах, разница больших и маленьких пропадает.', 'When both texts are in the same letters, the big and small difference disappears.'),
      L3("Ism yozilgan qog'ozni qanday harfda yozsangiz ham, odam o'sha.", 'Какими буквами ни напиши имя на бумажке, человек тот же.', 'Whatever letters you write a name on paper with, it is the same person.')
    ],
    ask: L3("Kuzating: kichik harfli robo topiladimi?", 'Смотри: найдётся ли robo маленькими буквами?', 'Watch: is robo in small letters found?'),
    askDone: L3("Ikkala tomon kichik harflarda", 'Обе стороны маленькими буквами', 'Both sides in small letters')
  },
  s6: {
    eyebrow: L3("Nima chiqadi?", 'Что выйдет?', 'What will show up?'),
    ask: L3("Nima chiqadi? Variantni tanlang", 'Что выйдет? Выбери вариант', 'What will show up? Choose an option'),
    askTwin: L3("Yana bittasi: nima chiqadi?", 'Ещё один: что выйдет?', 'One more: what will show up?'),
    askDone: L3("Qidiruv qoidalarini bilasiz", 'Ты знаешь правила поиска', 'You know the rules of search'),
    right: L3("To'ppa-to'g'ri! Qidiruv qoidalarini bilasiz.", 'Точно! Ты знаешь правила поиска.', 'Exactly! You know the rules of search.'),
    why: L3("Qiziq-a? Bo'sh matn har qanday so'z ichida bor. Shuning uchun bo'sh qidiruv hammani ko'rsatadi.", 'Интересно, да? Пустой текст есть внутри любого слова. Поэтому пустой поиск показывает всех.', 'Interesting, right? An empty text is inside any word. That is why an empty search shows everyone.'),
    no: L3("Harflar bir xilmi? Ro'yxat holatda saqlanganmi?", 'Одинаковые ли буквы? Сохранён ли список в состоянии?', 'Are the letters the same? Is the list stored in the state?'),
    opts: {
      all: L3("To'rttala qahramon", 'Все четыре героя', 'All four heroes'),
      none: L3("Hech kim", 'Никого', 'Nobody'),
      kodi: L3("Faqat Kodi", 'Только Kodi', 'Only Kodi'),
      uch: L3("Faqat Uchqun", 'Только Uchqun', 'Only Uchqun'),
      robo: L3("Faqat Robo", 'Только Robo', 'Only Robo'),
      err: L3("Oq sahifa, qizil yozuv", 'Белая страница, красная строка', 'A white page, a red line')
    }
  },
  s7: {
    eyebrow: L3("Hech narsa topilmadi", 'Ничего не найдено', 'Nothing found'),
    say: [
      L3("Hech kim topilmasa, sahifa bo'm-bo'sh qolmasin. shown uzunligi nolga teng bo'lsa, hech narsa topilmadi degan yozuv chiqadi.", 'Если никто не нашёлся, страница не должна оставаться пустой. Если длина shown равна нулю, появляется надпись «ничего не найдено».', "If nobody is found, the page shouldn't stay empty. When the length of shown is zero, a «nothing found» line shows up."),
      L3("Yana tepada nechta topilgani yozilgan. Foydalanuvchi doim nima bo'layotganini bilsin.", 'И ещё наверху написано, сколько найдено. Пользователь всегда должен знать, что происходит.', 'And at the top it says how many were found. The user should always know what is going on.')
    ],
    help: [
      L3("Yozuvga va topilganlar soniga qarang.", 'Посмотри на надпись и на число найденных.', 'Look at the line and at the number found.'),
      L3("Bo'sh natija uchun ham tushunarli xabar ko'rsatamiz.", 'Даже для пустого результата показываем понятное сообщение.', 'Even for an empty result we show a clear message.'),
      L3("Do'konda «bu narsa tugadi» degan yozuv bo'ladi-ku.", 'В магазине ведь бывает надпись «этот товар закончился».', 'In a shop there is a sign like «this item is sold out», right?')
    ],
    ask: L3("Kuzating: hech kim topilmasa nima chiqadi?", 'Смотри: что появится, если никто не найден?', 'Watch: what shows up when nobody is found?'),
    askDone: L3("Bo'sh natija uchun ham xabar bor", 'Для пустого результата тоже есть сообщение', 'An empty result has a message too')
  },
  s8: {
    eyebrow: L3("Buzilgan qidiruv", 'Сломанный поиск', 'A broken search'),
    ask: L3("Buzilgan qatorni bosing va tuzating", 'Нажми сломанную строку и исправь', 'Press the broken line and fix it'),
    askFix: L3("To'g'ri tuzatishni tanlang", 'Выбери правильное исправление', 'Choose the right fix'),
    askDone: L3("Uchala qidiruv ham ishlayapti", 'Все три поиска работают', 'All three searches work'),
    hints: [
      L3("Sahifaga qarang: yozganda va o'chirganda nima bo'lyapti?", 'Посмотри на страницу: что происходит, когда пишем и когда стираем?', 'Look at the page: what happens when we type and when we erase?'),
      L3("Ajratish qatoriga va holatni o'zgartiradigan qatorga qarang.", 'Посмотри на строку фильтрации и на строку, которая меняет состояние.', 'Look at the filtering line and at the line that changes the state.')
    ],
    last: [
      L3("Ajratib olingan ro'yxat setHeroes bilan holatga yozilyapti.", 'Отобранный список записывается в состояние через setHeroes.', 'The filtered list is written into the state with setHeroes.'),
      L3("Teng belgisi faqat to'liq ismni topadi.", 'Знак равенства находит только полное имя.', 'The equals sign only finds the full name.'),
      L3("toLowerCase faqat bitta tomonda turibdi.", 'toLowerCase стоит только с одной стороны.', 'toLowerCase is only on one side.')
    ],
    no: {
      below: L3("Bu qator yaxshi. Boshqasini qarang.", 'Эта строка в порядке. Посмотри другую.', 'This line is fine. Look at another one.'),
      fix: L3("Bu tuzatish ishlamadi. Sahifa va konsolga qarang, boshqasini tanlang.", 'Это исправление не сработало. Посмотри на страницу и консоль, выбери другое.', "This fix didn't work. Look at the page and the console, choose another one.")
    },
    ok: L3("Barakalla! Qidiruv yana to'g'ri ishlayapti.", 'Молодец! Поиск снова работает правильно.', 'Well done! The search works correctly again.')
  },
  s9: {
    eyebrow: L3("Do'kon qidiruvi", 'Поиск по лавке', 'Shop search'),
    say: [
      L3("Endi do'kon uchun qidiruv yozing! Katta-kichik harf farq qilmasin, matn o'chirilsa hammasi qaytsin, hech narsa topilmasa xabar chiqsin.", 'Теперь напиши поиск для лавки! Пусть большие и маленькие буквы не важны, при стирании текста всё возвращается, а если ничего не найдено, появляется сообщение.', "Now write a search for the shop! Big and small letters shouldn't matter, everything comes back when the text is erased, and if nothing is found, a message shows up.")
    ],
    ask: L3("Ajratish qatorini, chiqishni va bo'sh natija xabarini yozing", 'Напиши строку фильтрации, вывод и сообщение для пустого результата', 'Write the filtering line, the output and the empty-result message'),
    askDone: L3("Do'koningizda qidiruv ishlayapti", 'В твоей лавке работает поиск', 'The search works in your shop'),
    ph: { cond: 'item…', src: '…', emp: '… === 0' },
    hints: [
      L3("Uchta joy: ajratish sharti, chiqariladigan quti va bo'sh natija sharti.", 'Три места: условие фильтрации, коробка для вывода и условие пустого результата.', 'Three places: the filter condition, the box to show and the empty-result condition.'),
      L3("Qahramonlar qidiruvidagidek yozing: faqat item va title. Ikkala tomonda toLowerCase.", 'Пиши как в поиске героев: только item и title. С обеих сторон toLowerCase.', 'Write it like the heroes search: only item and title. toLowerCase on both sides.'),
      HINT_SAMPLE
    ],
    checks: [
      L3("Katta-kichik harf farq qilmaydi", 'Регистр не важен', "Big and small letters don't matter"),
      L3("O'chirilsa, hammasi qaytadi", 'Стёрли — всё вернулось', 'Erased, everything is back'),
      L3("Bo'sh natijada xabar bor", 'Для пустого есть сообщение', 'An empty result has a message')
    ],
    no: {
      case: L3("Hechqisi yo'q! QI deb yozilganda qilich topilmadi.", 'Ничего страшного! Когда написали МЕЧ, меч не нашёлся.', "No problem! When we typed SW, the sword wasn't found."),
      noMsg: L3("Unday emas: hech narsa topilmaganda sahifa jim qoldi.", 'Не то: когда ничего не нашлось, страница промолчала.', 'Not that: when nothing was found, the page stayed silent.'),
      msgWrong: L3("Narsalar topilganda ham xabar chiqyapti. Xabar faqat hech narsa topilmaganda chiqsin.", 'Сообщение появляется, даже когда товары нашлись. Пусть оно появляется, только когда ничего не найдено.', 'The message shows up even when items are found. Let it show up only when nothing is found.'),
      items: L3("Bu asl ro'yxat, u ajratilmagan. Ajratib olingan qutini chiqaring.", 'Это исходный список, он не отобран. Выведи отобранную коробку.', "This is the original list, it isn't filtered. Show the filtered box."),
      src: L3("Unday emas: map'ni ajratib olingan qutiga qo'llang.", 'Не то: применяй map к отобранной коробке.', 'Not that: use map on the filtered box.'),
      obj: NO_OBJ,
      arr: L3("items bu butun massiv. Strelkadagi bitta narsani oling.", 'items — это весь массив. Возьми один товар из стрелки.', 'items is the whole array. Take the one item from the arrow.'),
      noReturn: NO_RETURN,
      exact: L3("Hechqisi yo'q! Teng belgisi faqat to'liq nomni topadi.", 'Ничего страшного! Знак равенства находит только полное название.', 'No problem! The equals sign only finds the full name.'),
      reversed: L3("Unday emas: teskari bo'lib qoldi. Nom ichida qidiruv matni bormi, shuni so'rang.", 'Не то: получилось наоборот. Спроси, есть ли текст поиска внутри названия.', 'Not that: it turned out backwards. Ask whether the search text is inside the name.'),
      white: NO_WHITE,
      hidden: L3("Boshqa narsalar bilan tekshirganda qidiruv kutilgandek ishlamadi. Hamma joyni qarab chiqing.", 'С другими товарами поиск сработал не так, как ожидалось. Проверь все места.', "With other items the search didn't work as expected. Go over all the places."),
      other: L3("Qidiruv kutilgandek ishlamadi. Sahifaga qarang va ajratish shartini tekshiring.", 'Поиск сработал не так, как ожидалось. Посмотри на страницу и проверь условие фильтрации.', "The search didn't work as expected. Look at the page and check the filter condition."),
      fill: L3("Uchala joyni ham to'ldiring.", 'Заполни все три места.', 'Fill in all three places.'),
      syntax: NO_SYNTAX,
      cyr: NO_CYR
    },
    ok: L3("Ajoyib! Do'koningizda endi qulay qidiruv bor.", 'Отлично! В твоей лавке теперь удобный поиск.', 'Great! Your shop now has a handy search.')
  },
  e1: {
    eyebrow: L3("Qidiruv va ajratish", 'Поиск и фильтрация', 'Search and filtering'),
    say: [
      L3("Esingizdami, ajratib olingan ro'yxatni holatga yozamiz degandim? Adashibman! Asl ma'lumot holatda qoladi, ajratib olingani esa har chizishda hisoblanadi.", 'Помнишь, я говорил, что отобранный список записываем в состояние? Я ошибся! Исходные данные остаются в состоянии, а отобранное считается при каждой отрисовке.', 'Remember I said we write the filtered list into the state? I was wrong! The original data stays in the state, and the filtered part is computed on every render.'),
      L3("includes matn ichida qidiradi, toLowerCase harflarni tenglashtiradi. Hech narsa topilmasa, buni aytamiz.", 'includes ищет внутри текста, toLowerCase уравнивает буквы. Если ничего не найдено, говорим об этом.', 'includes searches inside a text, toLowerCase evens out the letters. If nothing is found, we say so.'),
      L3("Saytimizda bitta sahifa bor. Do'kon va qahramonlar alohida sahifalarda bo'lsa-chi? Keyingi darsda React Router bilan sahifalar yasaymiz!", 'На нашем сайте одна страница. А если лавка и герои будут на отдельных страницах? На следующем уроке сделаем страницы с React Router!', 'Our site has one page. What if the shop and the heroes were on separate pages? In the next lesson we will make pages with React Router!')
    ],
    ask: L3("Qidiruv va ajratish", 'Поиск и фильтрация', 'Search and filtering'),
    roles: {
      inc: L3("includes", 'includes', 'includes'),
      calc: L3("hisoblanadi, saqlanmaydi", 'считается, не хранится', 'computed, not stored'),
      low: L3("toLowerCase()", 'toLowerCase()', 'toLowerCase()'),
      none: L3("topilmadi", 'не найдено', 'nothing found')
    }
  }
};
