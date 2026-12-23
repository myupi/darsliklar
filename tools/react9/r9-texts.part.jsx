// Тексты Урока 9 курса React «React Icons и npm». Узбекский — дословно из docs/resheniya-react/urok-09.md (раздел 3),
// русский и английский — тем же смыслом. Сверх решения (печатное и подсказки): eyebrow, askWait, askDone, askNew, askTwin, askFix,
// askPick, ask S2, S4, S5, подписи сайта, вариантов S7, карточки S4 и чек-листа S9, s3.no.empty / noName / other / cyr,
// s6.no.empty / cyr / braces / quotes / other / other2 / casePath, s8.no.fix, s9.no.empty / cyr / noBraces / pathTypo / noSub /
// notChosen / noTag / tagName / lower / noSize / sizeBad / syntax / other, подсказки S3, S6, S8, S9, подписи итога.
const C = {
  s1: {
    eyebrow: L3("Yulduzcha kodi", 'Код звёздочки', 'The star code'),
    say: [
      L3("Salom! Do'kon tugmalariga yulduzcha ikonkasini qo'shmoqchiman. Mana, bitta yulduzchaning kodi. O'n ikki qator, hammasi qandaydir raqamlar!",
        'Привет! Хочу добавить на кнопки лавки иконку-звёздочку. Вот код одной звёздочки. Двенадцать строк, и сплошь какие-то числа!',
        'Hi! I want to add a star icon to the shop buttons. Here is the code of one star. Twelve lines, and all of them are some numbers!'),
      L3("Har bir ikonkani shunday chizamizmi? Yo'q! Esingizdami, npm do'koni bor edi. U yerda tayyor ikonkalar to'plami turibdi: React Icons.",
        'Каждую иконку так рисовать? Нет! Помнишь, есть магазин npm. Там лежит готовый набор иконок: React Icons.',
        'Draw every icon like this? No! Remember the npm store. It has a ready set of icons: React Icons.'),
      L3("Ishonchim komil: paketni o'rnatsam, ikonkalar saytimizda o'zi paydo bo'ladi. Rostdanmi? Dars davomida ko'ramiz.",
        'Я уверен: поставлю пакет, и иконки сами появятся на нашем сайте. Правда? Посмотрим по ходу урока.',
        'I am sure: once I install the package, the icons will appear on our site by themselves. Really? We will see during the lesson.')
    ],
    askWait: L3("Kuzating: Kodi kod yozyapti", 'Смотри: Коди пишет код', 'Watch: Kodi is writing code'),
    ask: L3("Yulduzcha kodini oxirigacha ko'rib chiqing", 'Просмотри код звёздочки до конца', 'Look through the star code to the end'),
    askDone: L3("Topishmoq: paket o'rnatilsa, ikonkalar sahifaga o'zi chiqadimi?", 'Загадка: если поставить пакет, иконки сами появятся на странице?', 'Riddle: if you install the package, will the icons appear on the page by themselves?')
  },
  s2: {
    eyebrow: L3("React Icons sayti", 'Сайт React Icons', 'The React Icons site'),
    say: [
      L3("Google'da react icons deb qidiramiz va kutubxona saytiga kiramiz. Tepada o'rnatish buyrug'i yozilgan: npm install react-icons.",
        'Ищем в Google react icons и заходим на сайт библиотеки. Наверху написана команда установки: npm install react-icons.',
        'We search Google for react icons and open the library site. At the top there is the install command: npm install react-icons.'),
      L3("Qidiruvga star deb yozamiz. Mana, yuzlab yulduzchalar! Bittasini bosamiz va sayt uning nomini nusxaladi: FaStar.",
        'Пишем в поиск star. Вот, сотни звёздочек! Нажимаем на одну, и сайт скопировал её имя: FaStar.',
        'We type star into the search. Look, hundreds of stars! We click one, and the site copied its name: FaStar.'),
      L3("Nomning boshiga qarang: Fa. Bu ikonkalar to'plami. Tepada yozilibdi: bu to'plamdan react-icons qiya chiziq fa orqali olinadi.",
        'Посмотри на начало имени: Fa. Это набор иконок. Наверху написано: из этого набора берут через react-icons косая черта fa.',
        'Look at the start of the name: Fa. This is an icon set. At the top it says: from this set you import through react-icons slash fa.')
    ],
    help: [
      L3("Qidiruvga, ikonka nomiga va to'plamning import qatoriga qarang.", 'Смотри на поиск, на имя иконки и на строку import набора.', 'Look at the search, the icon name and the import line of the set.'),
      L3("Ikonka nomining boshi to'plamni bildiradi. import yo'li ham shu to'plam bilan tugaydi.", 'Начало имени иконки говорит о наборе. Путь import тоже заканчивается этим набором.', 'The start of the icon name tells the set. The import path also ends with that set.'),
      L3("Kutubxonada kitob qidirgandek: oldin javon, keyin kitob nomi.", 'Как искать книгу в библиотеке: сначала полка, потом название книги.', 'Like finding a book in a library: first the shelf, then the book title.')
    ],
    ask: L3("Kuzating: Kodi saytda ikonka qidiryapti", 'Смотри: Коди ищет иконку на сайте', 'Watch: Kodi is looking for an icon on the site'),
    askDone: L3("Ikonka nomi FaStar, uning to'plami fa", 'Имя иконки FaStar, её набор fa', 'The icon name is FaStar, its set is fa'),
    copied: L3("Nusxalandi", 'Скопировано', 'Copied')
  },
  s3: {
    eyebrow: L3("Paketni o'rnatamiz", 'Ставим пакет', 'Installing the package'),
    say: [
      L3("Birinchi terminal band: u saytni ishlatyapti, uni to'xtatmaymiz. Plyus tugmasini bosib, yangi terminal ochamiz.",
        'Первый терминал занят: он запускает сайт, его мы не останавливаем. Нажимаем кнопку плюс и открываем новый терминал.',
        'The first terminal is busy: it runs the site, we do not stop it. We press the plus button and open a new terminal.')
    ],
    ask: L3("Yangi terminal oching va react-icons paketini o'rnating", 'Открой новый терминал и поставь пакет react-icons', 'Open a new terminal and install the react-icons package'),
    askNew: L3("Yangi terminalga buyruqni yozing va Enter'ni bosing", 'Напиши команду в новом терминале и нажми Enter', 'Type the command in the new terminal and press Enter'),
    askDone: L3("Paket o'rnatildi, sayt esa ishlashda davom etyapti", 'Пакет поставлен, а сайт продолжает работать', 'The package is installed, and the site keeps running'),
    no: {
      busy: L3("Hechqisi yo'q! Bu terminal saytni ishlatish bilan band, u buyruqni eshitmaydi. Plyus bilan yangisini oching.",
        'Ничего страшного! Этот терминал занят сайтом, он команду не слышит. Открой новый плюсом.',
        'No problem! This terminal is busy running the site, it does not hear the command. Open a new one with the plus.'),
      typo: L3("npm do'konida bunday paket topilmadi. Nomini saytdagidek, harfma-harf yozing.",
        'В магазине npm такого пакета не нашлось. Напиши имя как на сайте, буква в букву.',
        'The npm store has no such package. Write the name as on the site, letter by letter.'),
      noInstall: L3("Unday emas: paketni olish buyrug'ida install so'zi bo'ladi.",
        'Не так: в команде получения пакета есть слово install.',
        'Not quite: the command to get a package has the word install.'),
      empty: L3("Oldin buyruqni yozing, keyin Enter'ni bosing.", 'Сначала напиши команду, потом нажми Enter.', 'First type the command, then press Enter.'),
      noName: L3("npm install yozildi, paket nomi esa yo'q. Oxiriga react-icons deb qo'shing.",
        'npm install есть, а имени пакета нет. Допиши в конце react-icons.',
        'npm install is there, but the package name is missing. Add react-icons at the end.'),
      other: L3("Bunday buyruq ishlamadi. Buyruq npm so'zi bilan boshlanadi.", 'Такая команда не сработала. Команда начинается со слова npm.', 'That command did not work. The command starts with the word npm.'),
      cyr: L3("Buyruqda rus harflari bor. Klaviaturani lotin harflariga o'tkazing.", 'В команде русские буквы. Переключи клавиатуру на латиницу.', 'There are Russian letters in the command. Switch the keyboard to Latin letters.')
    },
    hints: [
      L3("Pastdagi terminal panelining o'ng tomoniga qarang.", 'Посмотри на правую часть панели терминала внизу.', 'Look at the right side of the terminal panel at the bottom.'),
      L3("Plyus tugmasi yangi terminal ochadi. Unda npm install va paket nomini yozing.", 'Кнопка плюс открывает новый терминал. В нём напиши npm install и имя пакета.', 'The plus button opens a new terminal. In it, type npm install and the package name.'),
      L3("Plyusni bosing va yozing: npm install react-icons", 'Нажми плюс и напиши: npm install react-icons', 'Press the plus and type: npm install react-icons')
    ],
    ok: L3("Barakalla! Terminal yozdi: bitta paket qo'shildi.", 'Молодец! Терминал написал: добавлен один пакет.', 'Well done! The terminal wrote: one package added.')
  },
  s4: {
    eyebrow: L3("Nima o'zgardi?", 'Что изменилось?', 'What changed?'),
    say: [
      L3("Nima o'zgardi? package.json faylida yangi qator paydo bo'ldi: react-icons va uning versiyasi. Bu loyihaga kerakli paketlar ro'yxati.",
        'Что изменилось? В файле package.json появилась новая строка: react-icons и его версия. Это список пакетов, нужных проекту.',
        'What changed? A new line appeared in the package.json file: react-icons and its version. This is the list of packages the project needs.'),
      L3("Paketning o'zi node_modules papkasiga tushdi. Boshqa kompyuterda npm install qilsak, npm shu ro'yxatga qarab hammasini qayta olib keladi.",
        'Сам пакет попал в папку node_modules. На другом компьютере делаем npm install, и npm по этому списку снова принесёт всё.',
        'The package itself went into the node_modules folder. On another computer we run npm install, and npm brings everything back by this list.'),
      L3("Bitta maslahat: paket nomini taxmin qilib yozmang. Do'konda o'xshash nomli begona paket bo'lishi mumkin. Nomni doim saytdan oling.",
        'Один совет: не пиши имя пакета наугад. В магазине может быть чужой пакет с похожим именем. Имя всегда бери с сайта.',
        'One tip: do not guess the package name. The store may have a stranger package with a similar name. Always take the name from the site.')
    ],
    help: [
      L3("package.json faylidagi yangi qatorga va node_modules ichidagi papkaga qarang.", 'Посмотри на новую строку в файле package.json и на папку внутри node_modules.', 'Look at the new line in the package.json file and the folder inside node_modules.'),
      L3("package.json paketlar ro'yxati, node_modules esa paketlarning o'zi.", 'В package.json список пакетов, а в node_modules сами пакеты.', 'package.json is the list of packages, and node_modules holds the packages themselves.'),
      L3("Xarid ro'yxati va sumkadagi narsalar kabi.", 'Как список покупок и вещи в сумке.', 'Like a shopping list and the things in your bag.')
    ],
    ask: L3("Kuzating: loyihada nima o'zgardi", 'Смотри: что изменилось в проекте', 'Watch: what changed in the project'),
    askDone: L3("package.json ro'yxat, node_modules esa paketlarning o'zi", 'package.json — список, node_modules — сами пакеты', 'package.json is the list, node_modules is the packages'),
    site: L3("saytdan", 'с сайта', 'from the site'),
    guess: L3("taxmin", 'наугад', 'a guess'),
    stranger: L3("begona paket bo'lishi mumkin", 'может оказаться чужой пакет', 'may be a stranger package')
  },
  s5: {
    eyebrow: L3("import va teg", 'import и тег', 'import and the tag'),
    say: [
      L3("Paket o'rnatildi, yulduzcha esa hali yo'q. Topishmoqning javobi shu: paket node_modules ichida turibdi, sahifaga esa uni o'zimiz chaqiramiz.",
        'Пакет поставлен, а звёздочки всё ещё нет. Вот и ответ на загадку: пакет лежит в node_modules, а на страницу его зовём мы сами.',
        'The package is installed, but there is still no star. That is the answer to the riddle: the package sits in node_modules, and we call it onto the page ourselves.'),
      L3("Tugma fayliga import yozamiz: FaStar'ni react-icons qiya chiziq fa yo'lidan olamiz. Keyin tugma ichiga FaStar tegini qo'yamiz. Mana, yulduzcha!",
        'Пишем import в файл кнопки: берём FaStar из пути react-icons косая черта fa. Потом ставим тег FaStar внутрь кнопки. Вот и звёздочка!',
        'We write an import in the button file: we take FaStar from the path react-icons slash fa. Then we put the FaStar tag inside the button. Here is the star!'),
      L3("Ikonka ham komponent, uning ham props'i bor: size bilan o'lchamini, color bilan rangini beramiz. Oltin rangli yulduzcha tayyor.",
        'Иконка тоже компонент, у неё тоже есть props: size задаёт размер, color задаёт цвет. Золотая звёздочка готова.',
        'An icon is a component too, it has props too: size sets the size, color sets the colour. The golden star is ready.')
    ],
    help: [
      L3("Tepadagi import qatoriga va tugma ichidagi tegga qarang.", 'Посмотри на строку import наверху и на тег внутри кнопки.', 'Look at the import line at the top and the tag inside the button.'),
      L3("Paket o'rnatiladi, ikonka esa import va teg bilan sahifaga chiqadi.", 'Пакет ставится, а иконка выходит на страницу через import и тег.', 'The package gets installed, and the icon comes to the page through an import and a tag.'),
      L3("Do'kondan bo'yoq olib keldingiz, endi uni chiziq tortish uchun qo'lga olasiz.", 'Ты принёс краску из магазина, теперь берёшь её в руку, чтобы провести линию.', 'You brought paint from the shop, now you take it in your hand to draw a line.')
    ],
    ask: L3("Kuzating: yulduzcha qanday paydo bo'ladi", 'Смотри: как появится звёздочка', 'Watch: how the star appears'),
    askDone: L3("Ikonka sahifaga import va teg bilan chiqadi", 'Иконка выходит на страницу через import и тег', 'The icon comes to the page through an import and a tag')
  },
  s6: {
    eyebrow: L3("Ikonka nomi va yo'li", 'Имя и путь иконки', 'Icon name and path'),
    ask: [
      L3("Yulduzcha ikonkasining nomini import qatoriga yozing", 'Напиши имя иконки-звёздочки в строку import', 'Write the star icon name in the import line'),
      L3("Qilich ikonkasi Gi to'plamida. Import yo'lining oxirini yozing", 'Иконка меча в наборе Gi. Напиши конец пути import', 'The sword icon is in the Gi set. Write the end of the import path')
    ],
    askDone: L3("Ikkala ikonka joyida", 'Обе иконки на месте', 'Both icons are in place'),
    no: {
      prefix: L3("Bu to'plamda bunday ikonka yo'q. Nomning boshidagi harflar to'plamni aytadi.",
        'В этом наборе такой иконки нет. Буквы в начале имени говорят о наборе.',
        'There is no such icon in this set. The letters at the start of the name tell the set.'),
      case: L3("Hechqisi yo'q! Ikonka nomidagi katta harflar saytdagidek bo'lsin.",
        'Ничего страшного! Большие буквы в имени иконки пусть будут как на сайте.',
        'No problem! Keep the capital letters in the icon name as on the site.'),
      casePath: L3("Hechqisi yo'q! Yo'l oxiri kichik harflar bilan yoziladi, saytdagi import qatoriga qarang.",
        'Ничего страшного! Конец пути пишется маленькими буквами, посмотри на строку import на сайте.',
        'No problem! The end of the path is written in small letters, look at the import line on the site.'),
      noBraces: L3("Unday emas: ikonka nomli eksport, u jingalak qavs ichida olinadi.",
        'Не так: иконка — именованный экспорт, её берут в фигурных скобках.',
        'Not quite: an icon is a named export, it is taken inside curly braces.'),
      fullPath: L3("Maydonga faqat yo'lning oxirini yozing, boshi allaqachon turibdi.",
        'Пиши в поле только конец пути, начало уже стоит.',
        'Type only the end of the path in the field, the start is already there.'),
      empty: L3("Oldin maydonga yozing, keyin «Tekshirish»ni bosing.", 'Сначала напиши в поле, потом нажми «Проверить».', 'First type in the field, then press «Check».'),
      cyr: L3("Maydonda rus harflari bor. Klaviaturani lotin harflariga o'tkazing.", 'В поле русские буквы. Переключи клавиатуру на латиницу.', 'There are Russian letters in the field. Switch the keyboard to Latin letters.'),
      braces: L3("Jingalak qavslar allaqachon turibdi. Maydonga faqat nomni yozing.", 'Фигурные скобки уже стоят. Пиши в поле только имя.', 'The curly braces are already there. Type only the name in the field.'),
      quotes: L3("Qo'shtirnoqlar allaqachon turibdi. Maydonga faqat yo'l oxirini yozing.", 'Кавычки уже стоят. Пиши в поле только конец пути.', 'The quotes are already there. Type only the end of the path in the field.'),
      other: L3("Bu nom bilan ikonka chiqmadi. Nomni saytdagidek yozing.", 'С таким именем иконка не появилась. Напиши имя как на сайте.', 'No icon appeared with that name. Write the name as on the site.'),
      other2: L3("Bu yo'l bilan ikonka chiqmadi. Ikonka nomining boshiga qarang.", 'С таким путём иконка не появилась. Посмотри на начало имени иконки.', 'No icon appeared with that path. Look at the start of the icon name.')
    },
    hints: [
      [
        L3("Sayt nusxalagan nom esingizdami?", 'Помнишь имя, которое скопировал сайт?', 'Do you remember the name the site copied?'),
        L3("Nom Fa bilan boshlanadi, keyin yulduzcha degan inglizcha so'z keladi.", 'Имя начинается с Fa, дальше идёт английское слово «звезда».', 'The name starts with Fa, then comes the English word for star.'),
        L3("Yozing: FaStar", 'Напиши: FaStar', 'Type: FaStar')
      ],
      [
        L3("Ikonka nomining boshiga qarang.", 'Посмотри на начало имени иконки.', 'Look at the start of the icon name.'),
        L3("GiBroadsword nomi Gi bilan boshlanadi. Yo'lda shu ikki harf kichik bo'lib turadi.", 'Имя GiBroadsword начинается с Gi. В пути эти две буквы стоят маленькими.', 'The name GiBroadsword starts with Gi. In the path these two letters are lowercase.'),
        L3("Yozing: gi", 'Напиши: gi', 'Type: gi')
      ]
    ],
    ok: L3("Barakalla! Ikonka tugmada paydo bo'ldi.", 'Молодец! Иконка появилась на кнопке.', 'Well done! The icon appeared on the button.')
  },
  s7: {
    eyebrow: L3("Oldindan ayting", 'Угадай заранее', 'Predict it'),
    ask: L3("Nima bo'ladi? Variantni tanlang", 'Что будет? Выбери вариант', 'What will happen? Choose an option'),
    askTwin: L3("Yana bitta xuddi shunday: nima bo'ladi?", 'Ещё один такой же: что будет?', 'One more like that: what will happen?'),
    askDone: L3("Uchala savolga javob berildi", 'Ответ на все три вопроса дан', 'All three questions answered'),
    right: L3("To'ppa-to'g'ri! npm, import va teg qoidalarini bilasiz.", 'В точку! Ты знаешь правила npm, import и тега.', 'Spot on! You know the rules of npm, import and the tag.'),
    no: L3("Paket o'rnatilganmi, nom qanday yozilgan, shularga qarang.", 'Посмотри, поставлен ли пакет и как написано имя.', 'Look whether the package is installed and how the name is written.'),
    opt: {
      ov: L3("Vite plashkasi", 'Плашка Vite', 'Vite overlay'),
      white: L3("Sahifa oppoq, konsolda xato", 'Страница белая, в консоли ошибка', 'White page, error in the console'),
      big: L3("Katta ikonka", 'Большая иконка', 'A big icon'),
      small: L3("Kichik ikonka", 'Маленькая иконка', 'A small icon'),
      warn: L3("Ikonka yo'q, konsolda xabar", 'Иконки нет, в консоли сообщение', 'No icon, a message in the console'),
      none: L3("Ikonka yo'q, xabar ham yo'q", 'Иконки нет, сообщений тоже нет', 'No icon and no message'),
      shown: L3("Ikonka chiqadi", 'Иконка появится', 'The icon appears')
    },
    pkg: L3("package.json: dependencies", 'package.json: dependencies', 'package.json: dependencies'),
    noPkg: L3("react-icons o'rnatilmagan", 'react-icons не поставлен', 'react-icons is not installed'),
    yesPkg: L3("react-icons o'rnatilgan", 'react-icons поставлен', 'react-icons is installed')
  },
  s8: {
    eyebrow: L3("Topib tuzating", 'Найди и почини', 'Find and fix'),
    ask: L3("Buzilgan qatorni bosing va tuzating", 'Нажми на сломанную строку и почини её', 'Tap the broken line and fix it'),
    askFix: L3("To'g'ri tuzatishni tanlang", 'Выбери верное исправление', 'Choose the right fix'),
    askDone: L3("Uchta buzuqlik tuzatildi", 'Три поломки починены', 'Three bugs fixed'),
    no: {
      below: L3("Bu qator yaxshi. Boshqasini qarang.", 'Эта строка в порядке. Посмотри на другую.', 'This line is fine. Look at another one.'),
      fix: L3("Bu tuzatish ishlamadi: sahifaga qarang. Boshqasini tanlang.", 'Это исправление не сработало: посмотри на страницу. Выбери другое.', 'This fix did not work: look at the page. Choose another one.')
    },
    hints: [
      L3("Sahifaga va konsolga qarang: nima chiqmadi?", 'Посмотри на страницу и в консоль: что не появилось?', 'Look at the page and the console: what did not appear?'),
      L3("Ikonka bilan bog'liq qatorlarni qarang: import va teg.", 'Посмотри на строки, связанные с иконкой: import и тег.', 'Look at the lines about the icon: the import and the tag.')
    ],
    last: [
      L3("Yo'lda bitta harf yetishmaydi: react-icons. Birinchi qatorni bosing.", 'В пути не хватает одной буквы: react-icons. Нажми на первую строку.', 'One letter is missing in the path: react-icons. Tap the first line.'),
      L3("Ikonka nomi jingalak qavssiz olingan. Birinchi qatorni bosing.", 'Имя иконки взято без фигурных скобок. Нажми на первую строку.', 'The icon name is taken without curly braces. Tap the first line.'),
      L3("size'ga big so'zi yozilgan, unga son kerak. Tugma qatorini bosing.", 'В size написано слово big, а нужно число. Нажми на строку кнопки.', 'size has the word big, but it needs a number. Tap the button line.')
    ],
    ok: L3("Barakalla! Ikonka joyida.", 'Молодец! Иконка на месте.', 'Well done! The icon is in place.')
  },
  s9: {
    eyebrow: L3("O'z tugmangiz", 'Своя кнопка', 'Your own button'),
    say: [
      L3("Endi o'z tugmangizga ikonka tanlang! To'rttasidan birini bosing, import qatorini yozing va tegini o'lchami, rangi bilan qo'ying.",
        'Теперь выбери иконку для своей кнопки! Нажми на одну из четырёх, напиши строку import и поставь тег с размером и цветом.',
        'Now choose an icon for your button! Tap one of the four, write the import line and put the tag with a size and a colour.')
    ],
    ask: L3("Ikonkani tanlang, import qatorini va tegni yozing", 'Выбери иконку, напиши строку import и тег', 'Choose an icon, write the import line and the tag'),
    askPick: L3("Oldin to'rtta ikonkadan birini tanlang", 'Сначала выбери одну из четырёх иконок', 'First choose one of the four icons'),
    askDone: L3("Tugmangiz ikonkali", 'Твоя кнопка с иконкой', 'Your button has an icon'),
    phImp: L3('import { … } fr\u006Fm "…"', 'import { … } fr\u006Fm "…"', 'import { … } fr\u006Fm "…"'),
    phTag: L3('<Ikonka size={…} color="…" />', '<Иконка size={…} color="…" />', '<Icon size={…} color="…" />'),
    checks: [
      L3("Yo'l nomning boshiga mos", 'Путь по началу имени', 'The path matches the name start'),
      L3("Nom jingalak qavs ichida", 'Имя в фигурных скобках', 'The name is in curly braces'),
      L3("Ikonka ko'rinadi", 'Иконка видна', 'The icon is visible'),
      L3("O'lcham berilgan", 'Размер задан', 'The size is set')
    ],
    no: {
      prefix: L3("Import yo'li ikonka nomining boshiga mos emas.", 'Путь import не подходит к началу имени иконки.', 'The import path does not match the start of the icon name.'),
      empty: L3("Ikkala maydonni to'ldiring, keyin «Saqlash»ni bosing.", 'Заполни оба поля, потом нажми «Сохранить».', 'Fill in both fields, then press «Save».'),
      cyr: L3("Kodda rus harflari bor. Klaviaturani lotin harflariga o'tkazing.", 'В коде русские буквы. Переключи клавиатуру на латиницу.', 'There are Russian letters in the code. Switch the keyboard to Latin letters.'),
      noBraces: L3("Unday emas: ikonka nomli eksport, u jingalak qavs ichida olinadi.", 'Не так: иконка — именованный экспорт, её берут в фигурных скобках.', 'Not quite: an icon is a named export, it is taken inside curly braces.'),
      pathTypo: L3("Vite bunday paketni topmadi. Yo'l boshida react-icons bo'lsin, saytdagidek.", 'Vite не нашёл такой пакет. В начале пути пусть будет react-icons, как на сайте.', 'Vite did not find such a package. Start the path with react-icons, as on the site.'),
      noSub: L3("Yo'l oxirida to'plam nomi kichik harflar bilan turadi: fa yoki gi.", 'В конце пути стоит имя набора маленькими буквами: fa или gi.', 'The end of the path is the set name in small letters: fa or gi.'),
      case: L3("Hechqisi yo'q! Ikonka nomidagi katta harflar saytdagidek bo'lsin.", 'Ничего страшного! Большие буквы в имени иконки пусть будут как на сайте.', 'No problem! Keep the capital letters in the icon name as on the site.'),
      notChosen: L3("Siz boshqa ikonkani tanlagan edingiz. Tanlangan ikonka nomini yozing.", 'Это не та иконка, что выбрана. Напиши имя выбранной иконки.', 'You chose another icon. Write the name of the chosen icon.'),
      noTag: L3("Import bor, teg esa yo'q. Tugma ichiga ikonka tegini qo'ying.", 'import есть, а тега нет. Поставь тег иконки внутрь кнопки.', 'The import is there, but the tag is not. Put the icon tag inside the button.'),
      tagName: L3("Teg nomi import'dagi nom bilan bir xil bo'lsin.", 'Имя тега пусть совпадает с именем в import.', 'The tag name should be the same as the name in the import.'),
      lower: L3("Teg kichik harf bilan boshlandi, React uni oddiy HTML teg deb o'yladi. Nomni katta harf bilan yozing.", 'Тег начался с маленькой буквы, и React принял его за обычный тег HTML. Напиши имя с большой буквы.', 'The tag starts with a small letter, so React took it for a plain HTML tag. Write the name with a capital letter.'),
      noSize: L3("Ikonka chiqdi! Endi tegga size bilan o'lcham qo'shing.", 'Иконка появилась! Теперь добавь в тег размер через size.', 'The icon appeared! Now add a size to the tag with size.'),
      sizeBad: L3("size'ga so'z yozildi, unga son kerak. Sonni jingalak qavs ichida yozing.", 'В size написано слово, а нужно число. Напиши число в фигурных скобках.', 'size has a word, but it needs a number. Write the number in curly braces.'),
      syntax: L3("Kod yozilishida nimadir tushib qoldi: plashkaga qarang. Qavslar va qo'shtirnoqlarni tekshiring.", 'В записи кода что-то пропало: посмотри на плашку. Проверь скобки и кавычки.', 'Something is missing in how the code is written: look at the overlay. Check the brackets and quotes.'),
      other: L3("Ikonka chiqmadi. Sahifaga va konsolga qarang.", 'Иконка не появилась. Посмотри на страницу и в консоль.', 'The icon did not appear. Look at the page and the console.')
    },
    okNote: {
      sizeText: L3("Ishladi! Lekin sonni jingalak qavs ichida yozamiz, shunda u haqiqiy son bo'ladi.", 'Сработало! Но число мы пишем в фигурных скобках, тогда это настоящее число.', 'It worked! But we write the number in curly braces, then it is a real number.')
    },
    hints: [
      L3("Tanlangan ikonka nomiga qarang: uning boshi qaysi to'plam?", 'Посмотри на имя выбранной иконки: с какого набора оно начинается?', 'Look at the chosen icon name: which set does it start with?'),
      L3("Import qatorida nom jingalak qavs ichida, yo'l qo'shtirnoq ichida. Tegda size va color props'lari.", 'В строке import имя в фигурных скобках, путь в кавычках. В теге props size и color.', 'In the import line the name is in curly braces, the path is in quotes. In the tag, the size and color props.'),
      L3("Saqlash tugmasi yonidagi namunaga qarang va o'zingiznikini yozing.", 'Посмотри на образец рядом с кнопкой «Сохранить» и напиши свой.', 'Look at the sample next to the «Save» button and write your own.')
    ],
    ok: L3("Ajoyib! Tugmangiz endi ikonkali.", 'Отлично! Теперь твоя кнопка с иконкой.', 'Great! Your button now has an icon.')
  },
  e1: {
    eyebrow: L3("Xulosa", 'Итог', 'Summary'),
    say: [
      L3("Esingizdami, paket o'rnatilsa, ikonkalar o'zi chiqadi degandim? Adashibman! npm paketni node_modules'ga olib keladi, sahifaga esa import va teg bilan qo'yamiz.",
        'Помнишь, я говорил, что иконки появятся сами после установки? Я ошибся! npm приносит пакет в node_modules, а на страницу мы ставим его через import и тег.',
        'Remember I said the icons would appear by themselves after installing? I was wrong! npm brings the package into node_modules, and we put it on the page with an import and a tag.'),
      L3("Ikonka nomini saytdan olamiz, nomning boshi to'plamni aytadi. Ikonka ham komponent: o'lcham va rang props bilan beriladi.",
        'Имя иконки берём с сайта, начало имени говорит о наборе. Иконка тоже компонент: размер и цвет задаются через props.',
        'We take the icon name from the site, the start of the name tells the set. An icon is a component too: size and colour are given with props.'),
      L3("Tugmalarimiz hali oddiy ko'rinyapti. React loyihasida CSS qanday ulanadi? Keyingi darsda bilib olamiz!",
        'Наши кнопки пока выглядят просто. Как подключить CSS в проекте React? Узнаем на следующем уроке!',
        'Our buttons still look plain. How do you connect CSS in a React project? We will find out in the next lesson!')
    ],
    ask: L3("Dars tugadi: ikonkalar import va teg bilan chiqadi", 'Урок окончен: иконки выходят через import и тег', 'Lesson over: icons come through an import and a tag'),
    roles: {
      npm: L3("npm install", 'npm install', 'npm install'),
      pkg: L3("package.json", 'package.json', 'package.json'),
      imp: L3("import { Ikonka }", 'import { Иконка }', 'import { Icon }'),
      props: L3("size va color", 'size и color', 'size and color')
    }
  }
};
