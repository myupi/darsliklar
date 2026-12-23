// ТЕКСТЫ УРОКА 24 «Сайт на нескольких языках». Узбекский — дословно из решения (docs/resheniya-react/urok-24.md, раздел 3,
// с правкой редактора Р1: «useTranslation'dan» без слова «hook»; по П1 причина noT — в S9), русский и английский — тем же
// смыслом. Сверх решения (печатное и подсказки): eyebrow, ask показов, askDone, s4.ph / hints / no (wrongKey, noQuotes2,
// other, other2, syntax, white, empty, cyr), s6.askTwin / askDone / opts, s7.askDone / hints / no.place, s8.askFix /
// askDone / hints / last / no.fix, s9.askDone / ph / hints / checks / card / no (fill, cyr, syntax, dictSyntax, dictQuotes,
// noQuotes, noI18n, white), e1.ask / roles.
Object.assign(UI, {
  price: L3("Narx o'zgardi", 'Цена изменилась', 'Price changed'),
  copy: L3("nusxa", 'копия', 'copy'),
  slot: L3("Bu yerga", 'Сюда', 'Here'),
  press: L3("Kursor {q} tugmasini bosadi", 'Курсор нажмёт {q}', 'The cursor will press {q}'),
  open: L3("Sahifa ochiladi", 'Страница откроется', 'The page will open'),
  lkCall: L3("Chaqiruv", 'Вызов', 'Call'),
  lkLang: L3("Joriy til", 'Текущий язык', 'Current language'),
  lkDict: L3("Lug'at", 'Словарь', 'Dictionary'),
  lkWord: L3("Natija", 'Результат', 'Result'),
  hangT: L3("Page Unresponsive", 'Page Unresponsive', 'Page Unresponsive'),
  hangD: L3("You can wait for it to become responsive or exit the page.", 'You can wait for it to become responsive or exit the page.', 'You can wait for it to become responsive or exit the page.'),
  hangA: L3("Exit page", 'Exit page', 'Exit page'),
  hangB: L3("Wait", 'Wait', 'Wait')
});
const NO_SYNTAX = L3("Hechqisi yo'q! Qizil oyna chiqdi: Vite faylni o'qiy olmadi. Qavslar va qo'shtirnoqlar juftini tekshiring.", 'Ничего страшного! Вышло красное окно: Vite не смог прочитать файл. Проверь, у всех ли скобок и кавычек есть пара.', 'No problem! A red window came up: Vite could not read the file. Check that every bracket and quote has its pair.');
const NO_EMPTY = L3("Oldin maydonga yozing.", 'Сначала напиши в поле.', 'First write in the field.');
const NO_CYR = L3("Hechqisi yo'q! Kodda faqat lotin harflari bo'ladi.", 'Ничего страшного! В коде только латинские буквы.', 'No problem! Code uses only Latin letters.');
const NO_WHITE = L3("Hechqisi yo'q! Oq sahifa chiqdi. Konsoldagi qizil yozuvni o'qing: u qaysi nom topilmaganini aytadi.", 'Ничего страшного! Страница побелела. Прочитай красную строку в консоли: она подскажет, какое имя не нашлось.', 'No problem! The page went white. Read the red line in the console: it tells you which name was not found.');
const C = {
  s1: {
    eyebrow: L3("Uch tilda sayt", 'Сайт на трёх языках', 'A site in three languages'),
    say: [
      L3("Moskva va Londondagi do'stlarim ham saytimizni o'qimoqchi. Butun papkani nusxalab, rus tilidagi nusxasini qo'lda tarjima qilyapman.", 'Мои друзья из Москвы и Лондона тоже хотят читать наш сайт. Копирую всю папку и перевожу русскую копию вручную.', 'My friends in Moscow and London want to read our site too. I am copying the whole folder and translating the Russian copy by hand.'),
      L3("Menga shunday tuyuladi: uch til uchun saytning uchta nusxasi kerak. Qani, qilich narxini o'zgartiring-chi.", 'Мне кажется, для трёх языков нужны три копии сайта. Ну-ка, поменяй цену меча.', "I think three languages need three copies of the site. Go on, change the sword's price."),
      L3("O'zbekcha saytda oltmish, ruscha nusxada esa hali ham ellik! Har bir o'zgarishni uch joyda qilish kerak ekan. Boshqa yo'li bormi? Bugun ko'ramiz.", 'На узбекском сайте шестьдесят, а в русской копии всё ещё пятьдесят! Каждое изменение придётся делать в трёх местах. Есть ли другой путь? Сегодня узнаем.', 'The Uzbek site says sixty, but the Russian copy still says fifty! Every change has to be made in three places. Is there another way? Today we find out.')
    ],
    ask: L3("«Narx o'zgardi» tugmasini bosing", 'Нажми «Цена изменилась»', 'Press «Price changed»'),
    askDone: L3("Topishmoq: uch til uchun saytning uch nusxasi kerakmi?", 'Загадка: для трёх языков нужны три копии сайта?', 'Riddle: do three languages need three copies of the site?')
  },
  s2: {
    eyebrow: L3("O'rnatish va lug'atlar", 'Установка и словари', 'Installing and dictionaries'),
    say: [
      L3("Tillar uchun tayyor kutubxona bor: react-i18next. Terminalda ikkita paketni o'rnatamiz.", 'Для языков есть готовая библиотека: react-i18next. В терминале ставим два пакета.', 'There is a ready library for languages: react-i18next. In the terminal we install two packages.'),
      L3("i18n.js faylida lug'atlar: har bir tilda bir xil kalitlar, qiymatlari esa o'z tilida. buy kalitining o'zbekchasi Sotib olish, ruschasi esa kupit.", 'В файле i18n.js словари: в каждом языке одни и те же ключи, а значения на своём языке. У ключа buy по-узбекски Sotib olish, а по-русски купить.', 'The i18n.js file holds the dictionaries: every language has the same keys, and the values are in its own language. The key buy is Sotib olish in Uzbek and kupit in Russian.'),
      L3("lng boshlang'ich til, fallbackLng esa zaxira til. Bu fayl main.jsx ichida import qilinadi, ishga tushishi uchun.", 'lng это начальный язык, а fallbackLng запасной язык. Этот файл импортируется в main.jsx, чтобы он выполнился.', 'lng is the starting language, and fallbackLng is the fallback language. This file is imported in main.jsx so that it runs.')
    ],
    help: [
      L3("Uchta lug'atdagi bir xil kalitlarga qarang.", 'Посмотри на одинаковые ключи в трёх словарях.', 'Look at the same keys in the three dictionaries.'),
      L3("Kalit bitta, har bir tilda unga o'z so'zi bog'langan.", 'Ключ один, к нему в каждом языке привязано своё слово.', 'The key is one, and each language ties its own word to it.'),
      L3("Uch tilli lug'at kitobi kabi: so'z bitta, tarjimasi uchta.", 'Как трёхъязычный словарь: слово одно, переводов три.', 'Like a three-language dictionary: one word, three translations.')
    ],
    ask: L3("Qarang: lug'atlar alohida faylda", 'Смотри: словари в отдельном файле', 'Watch: the dictionaries live in their own file'),
    askDone: L3("Uch tilga uchta lug'at, kalitlar bir xil", 'Три словаря, ключи одинаковые', 'Three dictionaries, the same keys')
  },
  s3: {
    eyebrow: L3("t funksiyasi", 'Функция t', 'The t function'),
    say: [
      L3("Komponentda useTranslation'dan t funksiyasini olamiz. Matn o'rniga t va qavs ichida kalit yoziladi.", 'В компоненте берём функцию t из useTranslation. Вместо текста пишем t и в скобках ключ.', 'In the component we take the t function from useTranslation. Instead of the text we write t with the key in brackets.'),
      L3("t kalitni joriy tildagi lug'atdan qidiradi va so'zni qaytaradi. Tilni ruschaga almashtiramiz: tugmada endi ruscha so'z. Narx esa bitta, kodda bitta joyda.", 't ищет ключ в словаре текущего языка и возвращает слово. Переключаем язык на русский: на кнопке теперь русское слово. А цена одна, в коде в одном месте.', "t looks the key up in the current language's dictionary and returns the word. We switch the language to Russian: the button now shows the Russian word. And the price is one, in one place in the code."),
      L3("Topishmoq yechildi: sayt bitta, lug'at uchta. Nusxalar kerak emas.", 'Загадка разгадана: сайт один, словарей три. Копии не нужны.', 'Riddle solved: one site, three dictionaries. No copies needed.')
    ],
    help: [
      L3("t chaqiruviga va lug'atdan kelgan so'zga qarang.", 'Посмотри на вызов t и на слово, которое пришло из словаря.', 'Look at the t call and at the word that came from the dictionary.'),
      L3("Matn kodda emas, lug'atda. Kodda faqat kalit turadi.", 'Текст не в коде, а в словаре. В коде стоит только ключ.', 'The text is not in the code but in the dictionary. Only the key stays in the code.'),
      L3("Muzeydagi audiogid kabi: eksponat bitta, tilni tanlaysiz.", 'Как аудиогид в музее: экспонат один, а язык ты выбираешь.', 'Like an audio guide in a museum: one exhibit, and you choose the language.')
    ],
    ask: L3("Qarang: t so'zni lug'atdan oladi", 'Смотри: t берёт слово из словаря', 'Watch: t takes the word from the dictionary'),
    askDone: L3("Topishmoq yechildi: sayt bitta, lug'at uchta", 'Загадка разгадана: сайт один, словарей три', 'Riddle solved: one site, three dictionaries')
  },
  s4: {
    eyebrow: L3("Kalitni yozamiz", 'Пишем ключ', 'Writing a key'),
    ask: [
      L3("Sarlavha lug'atdan olinsin: t va sarlavha kalitini yozing", 'Пусть заголовок берётся из словаря: напиши t и ключ заголовка', 'Make the heading come from the dictionary: write t and the heading key'),
      L3("Rus lug'atida buy kalitiga so'z bering", 'Дай слово ключу buy в русском словаре', 'Give the key buy a word in the Russian dictionary')
    ],
    askDone: L3("Uchala tilda to'g'ri", 'На всех трёх языках верно', 'Right in all three languages'),
    ph: [L3("t va kalit", 't и ключ', 't and a key'), L3("ruscha so'z", 'русское слово', 'a Russian word')],
    hints: [
      [
        L3("Sarlavha so'zi lug'atdagi qaysi kalitda turibdi?", 'Под каким ключом в словаре лежит слово заголовка?', 'Which key in the dictionary holds the heading word?'),
        L3("ShopItem'dagi tugmaga qarang: u yerda t va qo'shtirnoqdagi kalit.", 'Посмотри на кнопку в ShopItem: там t и ключ в кавычках.', 'Look at the button in ShopItem: there is t and a key in quotes.'),
        L3("Yozing: t, qavs ichida qo'shtirnoqda title.", 'Напиши: t, в скобках в кавычках title.', 'Write: t, with title in quotes inside the brackets.')
      ],
      [
        L3("Rus sahifasida tugmada qaysi so'z bo'lishi kerak?", 'Какое слово должно быть на кнопке русской страницы?', 'Which word should the button show on the Russian page?'),
        L3("So'z ruscha, kirill harflarida va qo'shtirnoq ichida.", 'Слово русское, кириллицей и в кавычках.', 'The word is Russian, in Cyrillic letters, inside quotes.'),
        L3("Ikkita qo'shtirnoq yozing, orasiga kursorni qo'ying va pastdagi Купить tugmasini bosing.", 'Напиши две кавычки, поставь между ними курсор и нажми внизу слово Купить.', 'Type two quotes, put the cursor between them and press the word Купить below.')
      ]
    ],
    no: {
      str: L3("Bu shunchaki so'z bo'lib qoldi. Kalitni t funksiyasiga bering.", 'Это получилось просто слово. Отдай ключ функции t.', 'That is just a word. Give the key to the t function.'),
      noQuotes: L3("Hechqisi yo'q! Kalit matn, qo'shtirnoqqa oling.", 'Ничего страшного! Ключ это текст, возьми его в кавычки.', 'No problem! The key is text, put it in quotes.'),
      typo: L3("Sahifada kalitning o'zi chiqdi, demak, lug'atda bunday kalit yo'q. Harflarni solishtiring.", 'На странице вышел сам ключ, значит, такого ключа в словаре нет. Сравни буквы.', 'The key itself showed up on the page, so the dictionary has no such key. Compare the letters.'),
      wrongKey: L3("Bu boshqa kalit. Sarlavha so'zi title kalitida turibdi.", 'Это другой ключ. Слово заголовка лежит под ключом title.', 'That is a different key. The heading word sits under the key title.'),
      key: L3("Bu kalitning o'zi. Rus tilidagi so'zni yozing.", 'Это сам ключ. Напиши слово на русском.', 'That is the key itself. Write the word in Russian.'),
      uzWord: L3("Hechqisi yo'q! Rus lug'atida o'zbekcha so'z turibdi.", 'Ничего страшного! В русском словаре стоит узбекское слово.', 'No problem! The Russian dictionary has an Uzbek word.'),
      noQuotes2: L3("Hechqisi yo'q! So'z matn, uni qo'shtirnoqqa oling.", 'Ничего страшного! Слово это текст, возьми его в кавычки.', 'No problem! The word is text, put it in quotes.'),
      other: L3("Hechqisi yo'q! Sarlavhada lug'atdagi so'z chiqmadi. t va kalitni yozing.", 'Ничего страшного! В заголовке не вышло слово из словаря. Напиши t и ключ.', 'No problem! The heading did not show the word from the dictionary. Write t and the key.'),
      other2: L3("Rus sahifasida tugma ruscha bo'lishi kerak: kirill harflarida.", 'На русской странице кнопка должна быть по-русски, кириллицей.', 'On the Russian page the button must be in Russian, in Cyrillic letters.'),
      syntax: NO_SYNTAX,
      white: NO_WHITE,
      empty: NO_EMPTY,
      cyr: NO_CYR
    },
    ok: L3("Barakalla! Uchala tilda ham to'g'ri chiqyapti.", 'Молодец! На всех трёх языках выходит верно.', 'Great job! It comes out right in all three languages.')
  },
  s5: {
    eyebrow: L3("Til almashtirgich", 'Переключатель языка', 'Language switcher'),
    say: [
      L3("Endi tilni almashtirish tugmalari. useTranslation'dan t bilan birga i18n ham olinadi. Tugma bosilganda changeLanguage chaqiriladi.", 'Теперь кнопки смены языка. Из useTranslation вместе с t берём и i18n. По нажатию вызывается changeLanguage.', 'Now the buttons that switch the language. From useTranslation we take i18n together with t. A press calls changeLanguage.'),
      L3("RU bosamiz: butun sayt ruscha. EN: inglizcha. Do'konga o'tamiz, til saqlanib qoldi, tangalar ham joyida.", 'Жмём RU: весь сайт по-русски. EN: по-английски. Переходим в магазин: язык сохранился, монеты тоже на месте.', 'We press RU: the whole site is in Russian. EN: in English. We go to the shop: the language stayed, and the coins are still there.')
    ],
    help: [
      L3("Tugmalardagi changeLanguage chaqiruviga qarang.", 'Посмотри на вызов changeLanguage в кнопках.', 'Look at the changeLanguage call in the buttons.'),
      L3("Til almashsa, t ishlatgan hamma komponent o'zi qayta chiziladi.", 'Когда язык меняется, каждый компонент с t перерисовывается сам.', 'When the language changes, every component that uses t redraws by itself.'),
      L3("Televizorda subtitr tilini almashtirgandek.", 'Как сменить язык субтитров в телевизоре.', 'Like switching the subtitle language on a TV.')
    ],
    ask: L3("Qarang: tugma tilni almashtiradi", 'Смотри: кнопка меняет язык', 'Watch: a button changes the language'),
    askDone: L3("Til butun saytda almashdi", 'Язык сменился на всём сайте', 'The language changed across the whole site')
  },
  s6: {
    eyebrow: L3("Sahifada nima chiqadi?", 'Что будет на странице?', 'What will the page show?'),
    ask: L3("Sahifada nima chiqadi? Variantni tanlang", 'Что будет на странице? Выбери вариант', 'What will the page show? Pick an option'),
    askTwin: L3("Yana bittasi: bu yerda nima chiqadi?", 'Ещё один: что будет здесь?', 'One more: what will it show here?'),
    askDone: L3("Lug'at qanday ishlashini bilasiz", 'Ты знаешь, как работает словарь', 'You know how the dictionary works'),
    right: L3("To'ppa-to'g'ri! Lug'at qanday ishlashini tushundingiz.", 'В точку! Ты понимаешь, как работает словарь.', 'Spot on! You understand how the dictionary works.'),
    why: L3("Qiziq-a? Inglizcha lug'atda bu kalit yo'q, shuning uchun zaxira til ishladi.", 'Интересно, правда? В английском словаре нет этого ключа, поэтому сработал запасной язык.', "Interesting, right? The English dictionary does not have this key, so the fallback language kicked in."),
    whyT: L3("Qiziq-a? Ruscha lug'atda bu kalit yo'q, shuning uchun zaxira til ishladi.", 'Интересно, правда? В русском словаре нет этого ключа, поэтому сработал запасной язык.', 'Interesting, right? The Russian dictionary does not have this key, so the fallback language kicked in.'),
    no: L3("Kalit lug'atda bormi? Bu til uchun lug'at bormi?", 'Есть ли этот ключ в словаре? Есть ли словарь для этого языка?', 'Is the key in the dictionary? Is there a dictionary for this language?'),
    opts: {
      empty: L3("Bo'sh tugma", 'Пустая кнопка', 'An empty button'),
      emptyH: L3("Bo'sh sarlavha", 'Пустой заголовок', 'An empty heading'),
      white: L3("Oq sahifa, qizil yozuv", 'Белая страница, красная строка', 'A white page, a red line'),
      uzP: L3("Sahifa o'zbekcha: Sotib olish", 'Страница на узбекском: Sotib olish', 'The page in Uzbek: Sotib olish'),
      de: L3("Sahifa nemischa: Kaufen", 'Страница на немецком: Kaufen', 'The page in German: Kaufen'),
      fr: L3("Sahifa fransuzcha: Acheter", 'Страница на французском: Acheter', 'The page in French: Acheter'),
      keys: L3("Kalitlar chiqadi: buy", 'Выйдут ключи: buy', 'Keys show up: buy')
    }
  },
  s7: {
    eyebrow: L3("Menyu lug'ati", 'Словарь меню', 'The menu dictionary'),
    ask: L3("Menyu uchun rus va ingliz lug'atlarini yig'ing", 'Собери для меню русский и английский словари', 'Build the Russian and English dictionaries for the menu'),
    askDone: L3("Menyu uch tilda", 'Меню на трёх языках', 'The menu in three languages'),
    hints: [
      L3("Yonib turgan joyga qarang: qaysi til lug'ati?", 'Посмотри на горящее место: словарь какого языка?', 'Look at the glowing spot: which language dictionary is it?'),
      L3("Kalitlar o'zbekcha lug'atdagidek: home, shop, profile. So'zlar esa shu tilda.", 'Ключи такие же, как в узбекском словаре: home, shop, profile. А слова на этом языке.', 'The keys are the same as in the Uzbek dictionary: home, shop, profile. The words are in this language.'),
      L3("Rus joyiga ruscha so'zlar, ingliz joyiga inglizcha, menyuga t va qo'shtirnoqdagi kalit.", 'В русское место русские слова, в английское английские, в меню t и ключ в кавычках.', 'Russian words go in the Russian spot, English words in the English one, and t with a quoted key in the menu.')
    ],
    no: {
      sameWord: L3("Qiymat kalitning o'zi bo'lib qoldi. Tilga mos so'zni oling.", 'Значение получилось самим ключом. Возьми слово этого языка.', 'The value turned out to be the key itself. Take the word in this language.'),
      ruKey: L3("Hechqisi yo'q! Kalitlar hamma tilda bir xil va lotincha bo'ladi.", 'Ничего страшного! Ключи во всех языках одинаковые и латинские.', 'No problem! Keys are the same in every language, in Latin letters.'),
      noQuotes: L3("Unday emas: qo'shtirnoqsiz kalit quti nomi bo'lib qoldi.", 'Не так: без кавычек ключ стал именем коробки.', 'Not quite: without quotes the key became a box name.'),
      place: L3("Bu bo'lak boshqa joyniki. Yonib turgan joyga qarang.", 'Этот кусочек для другого места. Посмотри на горящее место.', 'This piece belongs to another spot. Look at the glowing spot.')
    },
    ok: L3("Juda zo'r! Menyu uch tilda gapiryapti.", 'Очень круто! Меню говорит на трёх языках.', 'Really cool! The menu speaks three languages.')
  },
  s8: {
    eyebrow: L3("Tarjima buzildi", 'Перевод сломался', 'The translation broke'),
    ask: L3("Buzilgan qatorni bosing va tuzating", 'Нажми сломанную строку и исправь', 'Press the broken line and fix it'),
    askFix: L3("Tuzatishni tanlang", 'Выбери исправление', 'Pick the fix'),
    askDone: L3("Uchala buzuqlik tuzatildi", 'Все три поломки исправлены', 'All three breaks are fixed'),
    ghost: L3("bu yerda qator yo'q", 'здесь нет строки', 'no line here'),
    hints: [
      L3("Sahifa va konsolga qarang: nima noto'g'ri chiqyapti?", 'Посмотри на страницу и консоль: что выходит не так?', 'Look at the page and the console: what comes out wrong?'),
      L3("Kerakli faylni oching: main.jsx, App.jsx yoki i18n.js.", 'Открой нужный файл: main.jsx, App.jsx или i18n.js.', 'Open the right file: main.jsx, App.jsx or i18n.js.')
    ],
    last: [
      L3("main.jsx'da lug'at fayli import qilinmagan. Bo'sh qatorni bosing.", 'В main.jsx не импортирован файл словарей. Нажми пустую строку.', 'In main.jsx the dictionary file is not imported. Press the empty line.'),
      L3("App.jsx'da menyuning Profil qatoridagi kalitga qarang.", 'В App.jsx посмотри на ключ в строке меню Profil.', 'In App.jsx look at the key on the Profil menu line.'),
      L3("App.jsx'da EN tugmasi qatoriga qarang: qavs bor, strelka yo'q.", 'В App.jsx посмотри на строку кнопки EN: скобки есть, стрелки нет.', 'In App.jsx look at the EN button line: there are brackets but no arrow.')
    ],
    no: {
      below: L3("Bu qator yaxshi. Boshqasini qarang.", 'Эта строка в порядке. Посмотри другую.', 'This line is fine. Look at another one.'),
      fix: L3("Unday emas: sahifa hali ham buzuq. Boshqa tuzatishni tanlang.", 'Не так: страница всё ещё сломана. Выбери другое исправление.', 'Not quite: the page is still broken. Pick another fix.')
    },
    ok: L3("Barakalla! Tarjima yana ishlayapti.", 'Молодец! Перевод снова работает.', 'Great job! The translation works again.'),
    ok3: L3("Barakalla! Qavs bilan til darrov almashardi. Strelka bilan esa faqat bosilganda almashadi.", 'Молодец! Со скобками язык менялся бы сразу. А со стрелкой он меняется только по нажатию.', 'Great job! With brackets the language would change right away. With the arrow it changes only on a press.')
  },
  s9: {
    eyebrow: L3("Profilingiz uch tilda", 'Твой профиль на трёх языках', 'Your profile in three languages'),
    say: [
      L3("Endi profilingizni uch tilda gapirtiring! Uchta matn uchun kalitlar, uchala lug'at va tugmalar.", 'Теперь пусть твой профиль заговорит на трёх языках! Ключи для трёх текстов, все три словаря и кнопки.', 'Now make your profile speak three languages! Keys for three texts, all three dictionaries and the buttons.')
    ],
    ask: L3("Kalitlarni, lug'atlarni va t chaqiruvlarini yozing", 'Напиши ключи, словари и вызовы t', 'Write the keys, the dictionaries and the t calls'),
    askDone: L3("Profil uch tilda gapiryapti", 'Профиль говорит на трёх языках', 'The profile speaks three languages'),
    card: L3("Kalitlar: name, coins, lives", 'Ключи: name, coins, lives', 'Keys: name, coins, lives'),
    ph: {
      uz: L3('name: "…", coins: "…", lives: "…"', 'name: "…", coins: "…", lives: "…"', 'name: "…", coins: "…", lives: "…"'),
      ru: L3('name: "…", coins: "…", lives: "…"', 'name: "…", coins: "…", lives: "…"', 'name: "…", coins: "…", lives: "…"'),
      en: L3('name: "…", coins: "…", lives: "…"', 'name: "…", coins: "…", lives: "…"', 'name: "…", coins: "…", lives: "…"'),
      hook: L3("t va i18n", 't и i18n', 't and i18n'),
      name: L3("t va kalit", 't и ключ', 't and a key')
    },
    hints: [
      L3("Kartaga qarang: kalitlar name, coins, lives.", 'Посмотри на карточку: ключи name, coins, lives.', 'Look at the card: the keys are name, coins, lives.'),
      L3("Har bir lug'atda uchala kalit bo'lsin, so'zlar o'z tilida. useTranslation qatorida jingalak qavs ichida t va i18n, sarlavhada esa t va qo'shtirnoq ichida kalit.", 'Пусть в каждом словаре будут все три ключа, а слова на своём языке. В строке useTranslation — t и i18n в фигурных скобках, в заголовке — t и ключ в кавычках.', 'Every dictionary needs all three keys, with words in its own language. In the useTranslation line, t and i18n go in curly braces; in the heading, t and the key in quotes.'),
      L3("Boshida useTranslation'dan t va i18n oling, sahifada t va qavsda name kaliti.", 'В начале возьми t и i18n из useTranslation, на странице t и в скобках ключ name.', 'At the start take t and i18n from useTranslation, and on the page t with the key name in brackets.')
    ],
    checks: [
      L3("Uch til", 'Три языка', 'Three languages'),
      L3("Kalit ko'rinmaydi", 'Ключей не видно', 'No keys showing'),
      L3("Qayta yuklanmaydi", 'Без перезагрузки', 'No reload'),
      L3("Kalit yo'q bo'lsa, o'zbekcha", 'Нет ключа, значит, узбекский', 'Missing key, then Uzbek')
    ],
    no: {
      keyShown: L3("Sahifada kalit ko'rinyapti. Lug'atda shunday kalit bormi?", 'На странице виден ключ. Есть ли такой ключ в словаре?', 'A key shows on the page. Is there such a key in the dictionary?'),
      sameLang: L3("Hechqisi yo'q! Til almashdi, lekin matn o'zgarmadi.", 'Ничего страшного! Язык сменился, а текст остался прежним.', 'No problem! The language changed, but the text stayed the same.'),
      noT: L3("Unday emas: t funksiyasi useTranslation'dan olinmagan.", 'Не так: функция t не взята из useTranslation.', 'Not quite: the t function was not taken from useTranslation.'),
      noI18n: L3("Tugma bosilganda konsolda qizil yozuv chiqdi: useTranslation'dan i18n ham oling.", 'По нажатию в консоли вышла красная строка: возьми из useTranslation и i18n.', 'A press put a red line in the console: take i18n from useTranslation too.'),
      noQuotes: L3("Hechqisi yo'q! Kalit matn, qo'shtirnoqqa oling.", 'Ничего страшного! Ключ это текст, возьми его в кавычки.', 'No problem! The key is text, put it in quotes.'),
      dictSyntax: L3("Hechqisi yo'q! Qizil oyna chiqdi: lug'atda vergul yoki qo'shtirnoq tushib qolgan.", 'Ничего страшного! Вышло красное окно: в словаре пропала запятая или кавычка.', 'No problem! A red window came up: a comma or a quote is missing in the dictionary.'),
      dictQuotes: L3("Hechqisi yo'q! Lug'atdagi so'zlar qo'shtirnoq ichida bo'ladi.", 'Ничего страшного! Слова в словаре пишутся в кавычках.', 'No problem! Words in the dictionary go inside quotes.'),
      fill: L3("Oldin hamma maydonni to'ldiring.", 'Сначала заполни все поля.', 'First fill in every field.'),
      syntax: NO_SYNTAX,
      white: NO_WHITE,
      cyr: NO_CYR
    },
    ok: L3("Ajoyib! Profilingiz endi uch tilda.", 'Супер! Твой профиль теперь на трёх языках.', 'Awesome! Your profile is now in three languages.')
  },
  e1: {
    eyebrow: L3("Xulosa", 'Итог', 'Summary'),
    say: [
      L3("Esingizdami, uch til uchun uch nusxa kerak degandim? Adashibman! Sayt bitta, so'zlar lug'atda. Kodda faqat kalit turadi.", 'Помнишь, я говорил, что для трёх языков нужны три копии? Я ошибся! Сайт один, слова в словаре. В коде стоит только ключ.', 'Remember I said three languages need three copies? I was wrong! The site is one, the words live in the dictionary. Only the key stays in the code.'),
      L3("t kalitni joriy tildan qidiradi, topmasa zaxira tildan oladi. changeLanguage esa butun saytni bir zumda boshqa tilga o'tkazadi.", 't ищет ключ в текущем языке, а если не находит, берёт из запасного. А changeLanguage за миг переводит весь сайт на другой язык.', 't looks the key up in the current language, and if it is not there, takes it from the fallback language. And changeLanguage switches the whole site to another language in a flash.'),
      L3("Sahifa ochilishi bilan biror ish qilish kerak bo'lsa-chi? Masalan, xabar chiqarish yoki ma'lumot so'rash. Keyingi darsda useEffect!", 'А если при открытии страницы нужно что-то сделать? Например, показать сообщение или запросить данные. На следующем уроке useEffect!', 'What if something has to happen as soon as the page opens? Say, showing a message or asking for data. Next lesson: useEffect!')
    ],
    ask: L3("Bir nechta tilli sayt tayyor", 'Сайт на нескольких языках готов', 'A multilingual site is ready'),
    roles: {
      key: L3("kalit", 'ключ', 'key'),
      t: L3('t("kalit")', 't("ключ")', 't("key")'),
      change: L3("changeLanguage", 'changeLanguage', 'changeLanguage'),
      fb: L3("zaxira til", 'запасной язык', 'fallback language')
    }
  }
};
