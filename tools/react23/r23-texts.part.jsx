// ТЕКСТЫ УРОКА 23 «React Router — часть 2». Узбекский — дословно из решения (docs/resheniya-react/urok-23.md, раздел 3, с
// правками редактора Р1–Р4: «class», «qiya chiziq», «useParams funksiyasi», «Shamolni oching»), русский и английский — тем же
// смыслом. Сверх решения (печатное и подсказки): eyebrow, ask показов, askDone, s1.hint, s4.ph / hints / no (arr, syntax,
// crash, noQuote, other2, empty, cyr), s5.askTwin / askDone / opts, s8.askFix / askDone / hints / last / no.fix,
// s9.askDone / ph / hints / checks / no (fill, cyr, syntax, white, route, params, assign, find, noSlash, linkLost, linkNone,
// hidden), e1.ask / roles.
Object.assign(UI, {
  goTo: L3("Manzil: {q}", 'Адрес: {q}', 'Address: {q}'),
  slot: L3("Bu yerga", 'Сюда', 'Here')
});
const NO_SYNTAX = L3("Hechqisi yo'q! Qizil oyna chiqdi: Vite faylni o'qiy olmadi. Qavslar juftini tekshiring.", 'Ничего страшного! Вышло красное окно: Vite не смог прочитать файл. Проверь, у всех ли скобок есть пара.', "No problem! A red window came up: Vite couldn't read the file. Check that every bracket has its pair.");
const NO_EMPTY = L3("Oldin maydonga yozing.", 'Сначала напиши в поле.', 'First write in the field.');
const NO_CYR = L3("Hechqisi yo'q! Kodda faqat lotin harflari bo'ladi.", 'Ничего страшного! В коде только латинские буквы.', 'No problem! Code uses only Latin letters.');
const NO_WHITE = L3("Hechqisi yo'q! Oq sahifa chiqdi. Konsoldagi qizil yozuvni o'qing: u qaysi nom topilmaganini aytadi.", 'Ничего страшного! Страница побелела. Прочитай красную строку в консоли: она подскажет, какое имя не нашлось.', "No problem! The page went white. Read the red line in the console: it tells you which name wasn't found.");
const NO_PARAMS = L3("Hechqisi yo'q! useParams obyekt qaytaradi. id'ni jingalak qavs bilan oling.", 'Ничего страшного! useParams возвращает объект. Достань id в фигурных скобках.', 'No problem! useParams returns an object. Take id out with curly braces.');
const C = {
  s1: {
    eyebrow: L3("Qahramonlar sahifasi", 'Страницы героев', 'Hero pages'),
    say: [
      L3("Xush kelibsiz! Har bir qahramonga alohida sahifa yasayapman: Kodi fayli, Robo fayli va har biriga Route. To'rtta bo'ldi.", 'Привет! Делаю каждому герою отдельную страницу: файл Kodi, файл Robo и для каждого свой Route. Уже четыре.', "Welcome! I'm making a separate page for every hero: a Kodi file, a Robo file and a Route for each. That's four."),
      L3("Qani, yangi qahramon qo'shing va uning sahifasini oching-chi.", 'Ну-ка, добавь нового героя и открой его страницу.', "Go on, add a new hero and open their page."),
      L3("Shamol sahifasi bo'sh! O'ylashimcha, har bir qahramonga yana bitta fayl va Route yozish kerak. Yuzta qahramon bo'lsa, yuzta fayl. Rostdan shundaymi?", 'Страница Shamol пустая! Думаю, каждому герою нужен ещё один файл и Route. Сто героев, значит сто файлов. Правда так?', "Shamol's page is empty! I think every hero needs one more file and Route. A hundred heroes means a hundred files. Is that really so?")
    ],
    ask: L3("«Qahramon qo'shish»ni bosing, keyin Shamolni oching", 'Нажми «Добавить героя», потом открой Shamol', "Press «Add a hero», then open Shamol"),
    hint: L3("Endi menyuda Shamolni bosing", 'Теперь нажми Shamol в меню', 'Now press Shamol in the menu'),
    askDone: L3("Topishmoq: har bir qahramonga alohida sahifa fayli kerakmi?", 'Загадка: каждому герою нужен свой файл страницы?', 'Riddle: does every hero need their own page file?')
  },
  s2: {
    eyebrow: L3("Manzildagi o'zgaruvchi qism", 'Изменчивая часть адреса', 'The changing part of the address'),
    say: [
      L3("Manzilning bir qismi o'zgarishi mumkin. path ichida ikki nuqta va id yozamiz. Ikki nuqta bu joy o'zgaradi degani.", 'Часть адреса может меняться. В path пишем двоеточие и id. Двоеточие значит: это место меняется.', 'Part of an address can change. Inside path we write a colon and id. The colon means: this spot changes.'),
      L3("Sahifada useParams funksiyasi manzildagi shu qismni olib beradi. hero, keyin robo yozamiz: Qahramon robo. uchqun yozamiz: Qahramon uchqun.", 'На странице функция useParams достаёт эту часть адреса. Пишем hero, потом robo: «Герой: robo». Пишем uchqun: «Герой: uchqun».', 'On the page, the useParams function hands over that part of the address. We type hero, then robo: «Hero: robo». We type uchqun: «Hero: uchqun».')
    ],
    help: [
      L3("path'dagi ikki nuqtaga va sahifadagi useParams'ga qarang.", 'Посмотри на двоеточие в path и на useParams на странице.', 'Look at the colon in path and at useParams on the page.'),
      L3("Ikki nuqtali qism manzildan olinadi va komponentga keladi.", 'Часть с двоеточием берётся из адреса и приходит в компонент.', 'The part with the colon is taken from the address and comes into the component.'),
      L3("Konvertdagi bo'sh joy kabi: ism har safar boshqa, konvert bir xil.", 'Как пустая строка на конверте: имя каждый раз другое, конверт один и тот же.', 'Like the blank line on an envelope: the name is different each time, the envelope is the same.')
    ],
    ask: L3("Qarang: manzil o'zgaradi, sahifa bitta", 'Смотри: адрес меняется, страница одна', 'Watch: the address changes, the page is one'),
    askDone: L3("Bitta Route, istalgan qahramon nomi", 'Один Route, любое имя героя', 'One Route, any hero name')
  },
  s3: {
    eyebrow: L3("Bitta sahifa, hamma qahramon", 'Одна страница на всех героев', 'One page for every hero'),
    say: [
      L3("Endi id bo'yicha qahramonni topamiz: find, JavaScript darslaridagidek. Sahifa topilgan qahramonning kartochkasini chizadi.", 'Теперь найдём героя по id: find, как в уроках JavaScript. Страница рисует карточку найденного героя.', "Now we find the hero by id: find, just like in the JavaScript lessons. The page draws the card of the hero it found."),
      L3("Ro'yxatdagi har bir ism Link bo'ladi, manzil teskari qo'shtirnoq ichida yig'iladi. Shamol ham ishlayapti!", 'Каждое имя в списке станет Link, адрес собирается внутри обратных кавычек. И Shamol работает!', 'Each name in the list becomes a Link, and the address is put together inside backticks. Shamol works too!'),
      L3("Topishmoq yechildi: bitta komponent va bitta Route. Qahramon nechta bo'lsa, sahifa ham shuncha.", 'Загадка разгадана: один компонент и один Route. Сколько героев, столько и страниц.', 'Riddle solved: one component and one Route. However many heroes there are, that many pages.')
    ],
    help: [
      L3("find qatoriga va ro'yxatdagi Link manzillariga qarang.", 'Посмотри на строку с find и на адреса Link в списке.', 'Look at the find line and at the Link addresses in the list.'),
      L3("Bitta qolip har bir qahramon uchun o'z ma'lumotini ko'rsatadi.", 'Один шаблон показывает для каждого героя его данные.', 'One template shows each hero their own data.'),
      L3("Kutubxonada har kitobga alohida bino qurilmaydi, javonda raqami bor.", 'В библиотеке для каждой книги не строят отдельное здание: у неё есть номер на полке.', "A library doesn't build a separate building for each book: it has a number on the shelf.")
    ],
    ask: L3("Qarang: find qahramonni topadi", 'Смотри: find находит героя', 'Watch: find finds the hero'),
    askDone: L3("Topishmoq yechildi: bitta komponent yetadi", 'Загадка разгадана: хватает одного компонента', 'Riddle solved: one component is enough')
  },
  s4: {
    eyebrow: L3("Manzil va parametr", 'Адрес и параметр', 'Address and parameter'),
    ask: [
      L3("Manzildagi o'zgaruvchi qismni oling: nomini jingalak qavs ichida yozing", 'Достань изменчивую часть адреса: напиши её имя в фигурных скобках', 'Take the changing part of the address: write its name in curly braces'),
      L3("Har bir qahramon ismi uning sahifasiga olib borsin: manzilni yozing", 'Пусть каждое имя героя ведёт на его страницу: напиши адрес', "Let each hero's name lead to their page: write the address")
    ],
    askDone: L3("Har bir ism o'z sahifasini ochyapti", 'Каждое имя открывает свою страницу', 'Each name opens its own page'),
    ph: [L3("nom", 'имя', 'name'), L3("manzil", 'адрес', 'address')],
    hints: [
      [
        L3("path ichidagi ikki nuqtadan keyingi so'zga qarang.", 'Посмотри на слово после двоеточия в path.', 'Look at the word after the colon in path.'),
        L3("useParams obyekt qaytaradi: undan id'ni jingalak qavs ichida olamiz.", 'useParams возвращает объект: id из него достают в фигурных скобках.', 'useParams returns an object: we take id out of it inside curly braces.'),
        L3("Namunadagidek yozing: jingalak qavs, ichida id.", 'Напиши как в образце: фигурные скобки, внутри id.', 'Write it like the sample: curly braces with id inside.')
      ],
      [
        L3("Bosilgan ism qaysi manzilga olib borishi kerak? path'ga qarang.", 'На какой адрес должно вести нажатое имя? Посмотри на path.', 'Which address should the pressed name lead to? Look at path.'),
        L3("Manzil teskari qo'shtirnoq ichida: boshida qiya chiziq va hero, keyin dollar va jingalak qavsda hero.id.", 'Адрес в обратных кавычках: в начале косая черта и hero, потом доллар и hero.id в фигурных скобках.', 'The address goes in backticks: first a slash and hero, then a dollar sign and hero.id in curly braces.'),
        L3("Namunadagidek yozing.", 'Напиши как в образце.', 'Write it like the sample.')
      ]
    ],
    no: {
      other: L3("Nom path'da ikki nuqtadan keyin yozilgan so'z bilan bir xil bo'lishi kerak.", 'Имя должно совпадать со словом после двоеточия в path.', 'The name must match the word after the colon in path.'),
      noBraces: NO_PARAMS,
      arr: L3("Hechqisi yo'q! useParams massiv emas, obyekt qaytaradi. Kvadrat emas, jingalak qavs kerak.", 'Ничего страшного! useParams возвращает не массив, а объект. Нужны фигурные скобки, а не квадратные.', 'No problem! useParams returns an object, not an array. You need curly braces, not square ones.'),
      literal: L3("Manzil oxirida hero.id so'zining o'zi turibdi. Qiymatni dollar va jingalak qavs bilan qo'ying.", 'В конце адреса стоят сами слова hero.id. Вставь значение через доллар и фигурные скобки.', 'The address ends with the words hero.id themselves. Put the value in with a dollar sign and curly braces.'),
      plain: L3("Hechqisi yo'q! Dollar oddiy qo'shtirnoqda ishlamaydi. Teskari qo'shtirnoq kerak.", 'Ничего страшного! Доллар не работает в обычных кавычках. Нужны обратные кавычки.', "No problem! The dollar sign doesn't work in ordinary quotes. You need backticks."),
      name: L3("Ism katta harf bilan, id esa kichik. Manzilga id'ni qo'ying.", 'Имя с большой буквы, а id с маленькой. Поставь в адрес id.', 'The name starts with a capital letter, but the id is lowercase. Put the id in the address.'),
      colon: L3("Hechqisi yo'q! Ikki nuqta faqat path ichida. Link'da aniq qahramonning id qiymati kerak.", 'Ничего страшного! Двоеточие бывает только в path. В Link нужен id конкретного героя.', 'No problem! The colon belongs only in path. Link needs the id of an actual hero.'),
      noQuote: L3("Manzil bu matn: uni teskari qo'shtirnoq ichiga yozing.", 'Адрес это текст: напиши его в обратных кавычках.', 'The address is text: write it inside backticks.'),
      other2: L3("Bosilgan ism o'z qahramonining sahifasini ochmayapti. Manzil oxirida hero.id qiymati tursin.", 'Нажатое имя не открывает страницу своего героя. Пусть в конце адреса стоит значение hero.id.', "The pressed name doesn't open its hero's page. Let the address end with the value of hero.id."),
      crash: NO_WHITE,
      syntax: NO_SYNTAX,
      empty: NO_EMPTY,
      cyr: NO_CYR
    },
    okSlash: L3("Ishladi! Lekin manzilni qiya chiziq bilan boshlang: boshqa sahifadan bunday havola adashib ketadi.", 'Работает! Но начни адрес с косой черты: с другой страницы такая ссылка заблудится.', 'It works! But start the address with a slash: from another page a link like this gets lost.'),
    ok: L3("Barakalla! Har bir ism o'z sahifasini ochyapti.", 'Молодец! Каждое имя открывает свою страницу.', 'Well done! Each name opens its own page.')
  },
  s5: {
    eyebrow: L3("Nima chiqadi?", 'Что получится?', 'What will come out?'),
    ask: L3("Nima chiqadi? Variantni tanlang", 'Что получится? Выбери вариант', 'What will come out? Pick an option'),
    askTwin: L3("Yana bittasi: bu safar nima chiqadi?", 'Ещё один: что получится теперь?', 'One more: what comes out this time?'),
    askDone: L3("Manzil parametrlari tushunarli", 'С параметрами адреса разобрались', 'Address parameters: figured out'),
    right: L3("To'ppa-to'g'ri! Manzil parametrlarini yaxshi tushundingiz.", 'В точку! Параметры адреса тебе уже понятны.', "Spot on! You've got the hang of address parameters."),
    why: L3("Qiziq-a? Manzildan kelgan id doim matn. Matnli besh va son besh uchta teng belgisi bilan teng emas.", 'Интересно, да? id из адреса всегда текст. Текст пять и число пять при трёх знаках равно не равны.', 'Interesting, right? The id from the address is always text. Text five and number five are not equal with three equals signs.'),
    no: L3("Bunday qahramon bormi? Manzildan son keladimi yoki matn?", 'Есть ли такой герой? Из адреса приходит число или текст?', 'Is there such a hero? Does a number or text come from the address?'),
    opts: {
      card: L3("Kartochka: {n}", 'Карточка: {n}', 'Card: {n}'),
      none: L3("«Qahramon topilmadi» yozuvi", 'Надпись «Герой не найден»', 'The text «Hero not found»'),
      empty: L3("Bo'm-bo'sh sahifa", 'Пустая страница', 'An empty page'),
      err: L3("Oq sahifa, konsolda qizil yozuv", 'Белая страница, красная строка в консоли', 'A white page, a red line in the console')
    }
  },
  s6: {
    eyebrow: L3("404 sahifasi", 'Страница 404', 'The 404 page'),
    say: [
      L3("Manzil adashib yozilsa-chi? Masalan, kontakt: bunday sahifa yo'q, ekran bo'm-bo'sh. Oxiriga yulduzcha manzilli Route qo'shamiz, ya'ni qolgan hamma manzil degani.", 'А если адрес написан с ошибкой? Например, kontakt: такой страницы нет, экран пустой. Добавим в конец Route с адресом-звёздочкой, то есть все остальные адреса.', 'What if the address is mistyped? For example, kontakt: no such page, the screen is empty. We add a Route with a star address at the end, meaning every other address.'),
      L3("Endi «sahifa yo'q» yozuvi va bosh sahifaga havola chiqadi. Farqi: hero, ajdar yozsak, sahifa bor, qahramon yo'q. Kontakt yozsak, sahifaning o'zi yo'q.", 'Теперь выходит надпись «страницы нет» и ссылка на главную. Разница: hero, ajdar — страница есть, героя нет. kontakt — нет самой страницы.', "Now a “no such page” note and a link home show up. The difference: hero, ajdar, the page exists but the hero doesn't. kontakt, the page itself doesn't exist.")
    ],
    help: [
      L3("Yulduzcha manzilli Route'ga va NotFound sahifasiga qarang.", 'Посмотри на Route с адресом-звёздочкой и на страницу NotFound.', 'Look at the Route with the star address and at the NotFound page.'),
      L3("Hech bir Route mos kelmasa, yulduzcha ishlaydi.", 'Если не подошёл ни один Route, срабатывает звёздочка.', 'When no Route matches, the star one works.'),
      L3("Pochtachi manzilni topmasa, xatni qaytarib, sababini yozadi.", 'Если почтальон не нашёл адрес, он возвращает письмо и пишет причину.', "When the mail carrier can't find an address, they send the letter back and write why.")
    ],
    ask: L3("Qarang: noma'lum manzilga nima chiqadi", 'Смотри: что выходит по неизвестному адресу', 'Watch: what shows up at an unknown address'),
    askDone: L3("Yulduzcha Route qolgan hamma manzilni ushlaydi", 'Route со звёздочкой ловит все остальные адреса', 'The star Route catches every other address')
  },
  s7: {
    eyebrow: L3("Menyuda qayerdamiz?", 'Где мы в меню?', 'Where are we in the menu?'),
    say: [
      L3("Menyuda hozir qaysi sahifadamiz? Link o'rniga NavLink yozamiz. U joriy sahifaning havolasiga o'zi active degan class qo'yadi.", 'На какой мы сейчас странице по меню? Вместо Link пишем NavLink. Он сам ставит ссылке текущей страницы класс active.', 'Which page are we on, judging by the menu? We write NavLink instead of Link. It puts a class called active on the current page\'s link by itself.'),
      L3("CSS'da active class'iga to'q sariq rang berdik. Do'konga o'tamiz: Do'kon yondi. Profilga: Profil yondi.", 'В CSS мы дали классу active оранжевый цвет. Переходим в лавку: загорелся «Магазин». В профиль: загорелся «Профиль».', "In the CSS we gave the active class an orange color. We go to the shop: «Shop» lights up. To the profile: «Profile» lights up.")
    ],
    help: [
      L3("Elements oynasidagi active class'iga va menyu rangiga qarang.", 'Посмотри на класс active в окне Elements и на цвет меню.', 'Look at the active class in the Elements panel and at the menu color.'),
      L3("NavLink manzil mos kelsa, o'zi active class'ini qo'yadi.", 'Когда адрес совпадает, NavLink сам ставит класс active.', 'When the address matches, NavLink adds the active class by itself.'),
      L3("Xaritadagi «Siz shu yerdasiz» belgisi kabi.", 'Как значок «Вы здесь» на карте.', 'Like the «You are here» mark on a map.')
    ],
    ask: L3("Qarang: menyuda joriy sahifa yonadi", 'Смотри: в меню горит текущая страница', 'Watch: the current page lights up in the menu'),
    askDone: L3("NavLink active class'ini o'zi qo'yadi", 'NavLink сам ставит класс active', 'NavLink adds the active class by itself')
  },
  s8: {
    eyebrow: L3("Topib tuzating", 'Найди и почини', 'Find and fix'),
    ask: L3("Buzilgan qatorni bosing va tuzating", 'Нажми сломанную строку и почини её', 'Press the broken line and fix it'),
    askFix: L3("Endi to'g'ri tuzatishni tanlang", 'Теперь выбери верную правку', 'Now pick the right fix'),
    askDone: L3("Uchala buzilish tuzatildi", 'Все три поломки починены', 'All three bugs are fixed'),
    hints: [
      L3("Kursor qaysi havolani bosdi va nima chiqdi? Shunga aloqador qatorni qidiring.", 'Какую ссылку нажал курсор и что вышло? Ищи строку, которая с этим связана.', 'Which link did the cursor press and what came out? Look for the line connected to that.'),
      L3("Manzilni, path'ni va ma'lumotlarni solishtiring: farq qayerda?", 'Сравни адрес, path и данные: где разница?', 'Compare the address, path and the data: where is the difference?')
    ],
    last: [
      L3("path qatoriga qarang: o'zgaruvchi qism oldida ikki nuqta bormi?", 'Посмотри на строку с path: есть ли двоеточие перед изменчивой частью?', 'Look at the path line: is there a colon before the changing part?'),
      L3("Shamol qatoriga qarang: id son bo'lib qolgan. Manzildan esa doim matn keladi.", 'Посмотри на строку Shamol: id стал числом. А из адреса всегда приходит текст.', 'Look at the Shamol line: its id is a number. But text always comes from the address.'),
      L3("Havola qatoriga qarang: manzil qiya chiziq bilan boshlanadimi?", 'Посмотри на строку ссылки: начинается ли адрес с косой черты?', 'Look at the link line: does the address start with a slash?')
    ],
    no: {
      below: L3("Bu qator yaxshi. Boshqasini qarang.", 'Эта строка в порядке. Посмотри другую.', 'This line is fine. Look at another one.'),
      fix: L3("Bu tuzatishdan keyin ham sahifa to'g'ri ochilmadi. Boshqasini tanlang.", 'И после этой правки страница открылась неверно. Выбери другую.', "Even after this fix the page didn't open right. Pick another one.")
    },
    ok: L3("Barakalla! Sahifalar yana to'g'ri ochilyapti.", 'Молодец! Страницы снова открываются как надо.', 'Well done! The pages open correctly again.')
  },
  s9: {
    eyebrow: L3("Do'kon sahifalari", 'Страницы лавки', 'Shop pages'),
    say: [
      L3("Endi do'kondagi har bir narsaga o'z sahifasi! Manzil, useParams va find bilan topish, topilmasa xabar, noma'lum manzilga esa to'rt yuz to'rt sahifasi.", 'Теперь у каждой вещи в лавке своя страница! Адрес, useParams и поиск через find, если не нашлось, сообщение, а на неизвестный адрес страница четыреста четыре.', 'Now every item in the shop gets its own page! An address, useParams and finding with find, a message if nothing is found, and a four oh four page for an unknown address.')
    ],
    ask: L3("Besh joyni to'ldiring: ro'yxatdagi havola, ItemPage ichi va ikkita Route", 'Заполни пять мест: ссылку в списке, начинку ItemPage и два Route', 'Fill in five places: the link in the list, the inside of ItemPage and two Routes'),
    askDone: L3("Har bir narsaning o'z sahifasi bor", 'У каждой вещи своя страница', 'Every item has its own page'),
    ph: { link: L3("manzil", 'адрес', 'address'), params: L3("nom", 'имя', 'name'), find: L3("shart", 'условие', 'condition'), route: L3("path", 'path', 'path'), nf: L3("path", 'path', 'path') },
    hints: [
      L3("Kursor nima qilishini o'ylang: Do'kon, keyin Qalqon havolasi, keyin yo'q narsa va noma'lum manzil.", 'Подумай, что сделает курсор: «Магазин», потом ссылка «Щит», потом несуществующая вещь и неизвестный адрес.', "Think about what the cursor will do: «Shop», then the «Shield» link, then a missing item and an unknown address."),
      L3("Qahramonlar sahifasini eslang: manzilda ikki nuqta va id, useParams'dan id, find'da uchta teng belgisi, oxirida yulduzcha.", 'Вспомни страницу героев: в адресе двоеточие и id, id из useParams, в find три знака равно, в конце звёздочка.', 'Remember the hero page: a colon and id in the address, id from useParams, three equals signs in find, and a star at the end.'),
      L3("Namunadagidek yozing va saqlang.", 'Напиши как в образце и сохрани.', 'Write it like the sample and save.')
    ],
    checks: [
      L3("Har bir havola o'z narsasini ochadi", 'Каждая ссылка открывает свою вещь', 'Each link opens its own item'),
      L3("Yo'q narsaga xabar chiqadi", 'На несуществующую вещь выходит сообщение', 'A missing item shows a message'),
      L3("Noma'lum manzilda 404 sahifasi", 'По неизвестному адресу страница 404', 'An unknown address shows the 404 page'),
      L3("Menyu yonadi", 'Меню подсвечивается', 'The menu lights up')
    ],
    no: {
      wrongItem: L3("Havola boshqa narsaning sahifasini ochyapti.", 'Ссылка открывает страницу другой вещи.', "The link opens another item's page."),
      noMsg: L3("Hechqisi yo'q! Yo'q narsa so'ralganda sahifa jim qoldi yoki qizil yozuv chiqdi.", 'Ничего страшного! Когда спросили несуществующую вещь, страница промолчала или вышла красная строка.', 'No problem! When a missing item was asked for, the page stayed silent or a red line came up.'),
      no404: L3("Unday emas: noma'lum manzilda bo'm-bo'sh ekran.", 'Не то: по неизвестному адресу пустой экран.', 'Not that: an unknown address shows an empty screen.'),
      route: L3("Narsa sahifasi ochilmadi. Route manzilida ikki nuqta va id bormi?", 'Страница вещи не открылась. Есть ли в адресе Route двоеточие и id?', "The item page didn't open. Does the Route address have a colon and id?"),
      params: NO_PARAMS,
      assign: L3("find ichida bitta teng belgisi: u solishtirmaydi, qiymat beradi. Uchta teng belgisi kerak.", 'В find один знак равно: он не сравнивает, а присваивает. Нужно три знака равно.', "There's one equals sign inside find: it doesn't compare, it assigns. You need three equals signs."),
      find: L3("find narsani topmayapti: narsaning id'sini manzildagi id bilan solishtiring.", 'find не находит вещь: сравни id вещи с id из адреса.', "find doesn't find the item: compare the item's id with the id from the address."),
      noSlash: L3("Havola qiya chiziqsiz: do'kon sahifasidan u boshqa manzilga ketib qoldi. Manzilni qiya chiziq bilan boshlang.", 'Ссылка без косой черты: со страницы лавки она ушла на другой адрес. Начни адрес с косой черты.', 'The link has no slash: from the shop page it went to a different address. Start the address with a slash.'),
      linkLost: L3("Havola noma'lum manzilga olib ketyapti. Uni Route'dagi manzil bilan solishtiring.", 'Ссылка ведёт на неизвестный адрес. Сравни её с адресом в Route.', 'The link leads to an unknown address. Compare it with the address in the Route.'),
      linkNone: L3("Havola bosilganda «Narsa topilmadi» chiqyapti: manzilga narsaning id qiymati tushmagan.", 'По ссылке выходит «Вещь не найдена»: в адрес не попало значение id вещи.', "The link shows «Item not found»: the item's id value didn't get into the address."),
      hidden: L3("Do'konga yangi narsa qo'shilsa, uning sahifasi ochilmayapti. Narsani id bilan qidiring.", 'Если в лавку добавить новую вещь, её страница не открывается. Ищи вещь по id.', "When a new item is added to the shop, its page doesn't open. Look the item up by id."),
      white: NO_WHITE,
      syntax: NO_SYNTAX,
      fill: L3("Oldin hamma maydonni to'ldiring.", 'Сначала заполни все поля.', 'First fill in every field.'),
      cyr: NO_CYR
    },
    ok: L3("Ajoyib! Do'koningizdagi har bir narsaning o'z sahifasi bor.", 'Отлично! У каждой вещи в твоей лавке своя страница.', 'Great! Every item in your shop has its own page.')
  },
  e1: {
    eyebrow: L3("Xulosa", 'Итог', 'Summary'),
    say: [
      L3("Esingizdami, har bir qahramonga alohida fayl kerak degandim? Adashibman! Ikki nuqtali manzil va useParams bilan bitta sahifa hammaga yetadi.", 'Помнишь, я говорил, что каждому герою нужен свой файл? Я ошибся! С адресом с двоеточием и useParams одной страницы хватает всем.', 'Remember how I said every hero needs their own file? I was wrong! With a colon address and useParams, one page is enough for everyone.'),
      L3("Manzildagi qiymat doim matn. Topilmasa, xabar ko'rsatamiz. Noma'lum manzilga yulduzcha Route, menyuga esa NavLink.", 'Значение из адреса всегда текст. Если не нашлось, показываем сообщение. На неизвестный адрес Route со звёздочкой, а в меню NavLink.', "A value from the address is always text. If nothing is found, we show a message. A star Route for unknown addresses, and NavLink for the menu."),
      L3("Saytimizni turli mamlakatdagi do'stlar ham o'qisa-chi? Keyingi darsda sayt uch tilda gapiradi!", 'А что, если наш сайт будут читать друзья из разных стран? На следующем уроке сайт заговорит на трёх языках!', 'What if friends from different countries read our site too? In the next lesson the site will speak three languages!')
    ],
    ask: L3("Bugun saytda har bir narsaning o'z sahifasi paydo bo'ldi", 'Сегодня у каждой вещи на сайте появилась своя страница', 'Today every item on the site got its own page'),
    roles: {
      colon: L3(":id", ':id', ':id'),
      params: L3("useParams", 'useParams', 'useParams'),
      find: L3("find + topilmadi", 'find + не найдено', 'find + not found'),
      star: L3('path="*"', 'path="*"', 'path="*"'),
      navlink: L3("NavLink", 'NavLink', 'NavLink')
    }
  }
};
