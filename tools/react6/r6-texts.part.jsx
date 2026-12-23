// Тексты Урока 6 курса React «Import и export». Узбекский — дословно из docs/resheniya-react/urok-06.md (раздел 3), русский и
// английский — тем же смыслом. Сверх решения (печатное и подсказки): eyebrow, askWait, askDone, askTwin, askFix, also, note,
// s3.no.empty / cyr / noName / other, s7.no.fix, s8.no.fnFirst / auto, s9.no.empty / cyr / impName / syntax / braces, подсказки
// S3, S6, S7, S8, S9, шаги S8, чек-лист S9, подписи итога.
const C = {
  s1: {
    eyebrow: L3("Alohida fayl", 'Отдельный файл', 'A separate file'),
    say: [
      L3("App.jsx fayli juda uzun bo'lib ketdi. Shuning uchun HeroCard komponentini alohida faylga ko'chirdim: components papkasidagi HeroCard.jsx.",
        'Файл App.jsx стал слишком длинным. Поэтому я перенёс компонент HeroCard в отдельный файл: HeroCard.jsx в папке components.',
        'The App.jsx file got too long. So I moved the HeroCard component into a separate file: HeroCard.jsx in the components folder.'),
      L3("Menga shunday tuyuladi: fayl shu loyihada turibdi-ku, React uni o'zi topadi. Qani, «Saqlash»ni bosib ko'ring-chi.",
        'Мне кажется так: файл же лежит в этом проекте, React сам его найдёт. Ну-ка, нажми «Сохранить».',
        'I think so: the file is right here in this project, so React will find it by itself. Go on, press «Save».'),
      L3("Voy, sahifa oppoq! Konsol yozyapti: HeroCard topilmadi. Fayl yonida tursa ham, React uni ko'rmas ekan. Nimaga? Hozir bilib olamiz.",
        'Ой, страница белая! Консоль пишет: HeroCard не найден. Файл рядом, а React его не видит. Почему? Сейчас узнаем.',
        'Oops, the page is white! The console says: HeroCard was not found. The file is right next to it, but React does not see it. Why? Let us find out.')
    ],
    askWait: L3("Kuzating: Kodi komponentni alohida faylga ko'chiryapti", 'Смотри: Коди переносит компонент в отдельный файл', 'Watch: Kodi is moving the component into a separate file'),
    ask: L3("«Saqlash»ni bosing", 'Нажми «Сохранить»', 'Press «Save»'),
    askDone: L3("Topishmoq: React boshqa fayldagi komponentni o'zi topadimi?", 'Загадка: найдёт ли React компонент из другого файла сам?', 'Riddle: will React find a component from another file by itself?')
  },
  s2: {
    eyebrow: L3("Beradi va oladi", 'Отдаёт и берёт', 'Give and take'),
    say: [
      L3("Har bir fayl o'z dunyosida yashaydi. Komponentni boshqa faylga berish uchun oxirida export def\u0061ult yozamiz, ya'ni tashqariga beraman degani.",
        'Каждый файл живёт в своём мире. Чтобы отдать компонент другому файлу, в конце пишем export def\u0061ult, то есть «отдаю наружу».',
        'Every file lives in its own world. To give a component to another file, we write export def\u0061ult at the end, which means «I give it out».'),
      L3("App esa uni oladi. Tepada import qatori: HeroCard'ni components papkasidagi fayldan olamiz. Nuqta va qiya chiziq: shu papkadan qidir degani.",
        'А App его берёт. Сверху строка import: берём HeroCard из файла в папке components. Точка и косая черта значат: ищи с этой папки.',
        'And App takes it. At the top is the import line: we take HeroCard from the file in the components folder. The dot and the slash mean: search from this folder.'),
      L3("Mana, kartochka qaytdi! Topishmoqning javobi: React o'zi qidirmaydi. Bir fayl beradi, ikkinchisi oladi.",
        'Вот, карточка вернулась! Ответ на загадку: React сам не ищет. Один файл отдаёт, другой берёт.',
        'Here, the card is back! The answer to the riddle: React does not search by itself. One file gives, the other takes.')
    ],
    ask: L3("Kuzating: bir fayl beradi, ikkinchisi oladi", 'Смотри: один файл отдаёт, другой берёт', 'Watch: one file gives, the other takes'),
    askDone: L3("export beradi, import oladi", 'export отдаёт, import берёт', 'export gives, import takes'),
    path: [L3("shu papka: src", 'эта папка: src', 'this folder: src'), L3('papka', 'папка', 'folder'), L3('fayl', 'файл', 'file')],
    help: [
      L3("HeroCard faylining pastiga va App faylining tepasiga qarang.", 'Посмотри на низ файла HeroCard и на верх файла App.', 'Look at the bottom of the HeroCard file and at the top of the App file.'),
      L3("export beradi, import oladi. Ikkalasi bo'lmasa, komponent ko'rinmaydi.", 'export отдаёт, import берёт. Если нет хотя бы одного, компонента не видно.', 'export gives, import takes. Without both, the component does not show.'),
      L3("Sinfdoshingizga kitob bergandek: siz uzatasiz, u qo'liga oladi.", 'Как передать книгу однокласснику: ты протягиваешь, он берёт в руки.', 'Like giving a book to a classmate: you hand it over, they take it.')
    ]
  },
  s3: {
    eyebrow: L3("export va import", 'export и import', 'export and import'),
    ask: [
      L3("HeroCard faylida komponentni tashqariga bering: nomini yozing", 'В файле HeroCard отдай компонент наружу: напиши его имя', 'In the HeroCard file give the component out: write its name'),
      L3("Endi App faylida HeroCard faylining yo'lini yozing", 'Теперь в файле App напиши путь к файлу HeroCard', 'Now in the App file write the path to the HeroCard file')
    ],
    askDone: L3("Fayl berdi, App oldi", 'Файл отдал, App взял', 'The file gave, App took'),
    no: {
      empty: L3("Oldin maydonga yozing, keyin «Tekshirish»ni bosing.", 'Сначала напиши в поле, потом нажми «Проверить».', 'First type in the field, then press «Check».'),
      cyr: L3("Klaviatura kirill harflarida yozyapti. Uni lotin harflariga o'tkazing.", 'Клавиатура печатает русскими буквами. Переключи её на английскую раскладку.', 'The keyboard is typing Cyrillic letters. Switch it to the English layout.'),
      lower: L3("Komponent nomi katta harf bilan, xuddi funksiyadagidek.", 'Имя компонента — с большой буквы, точно как в функции.', 'The component name starts with a capital letter, exactly as in the function.'),
      call: L3("Hechqisi yo'q! Bu yerda komponentni chaqirmaymiz, faqat nomini beramiz. Qavslar kerak emas.", 'Ничего страшного! Здесь мы не вызываем компонент, а только отдаём его имя. Скобки не нужны.', 'No problem! Here we do not call the component, we only give its name. No brackets needed.'),
      noName: L3("Unday emas: bunday nom bu faylda yo'q. Tepadagi funksiya nomini yozing.", 'Не так: такого имени в этом файле нет. Напиши имя функции, что стоит сверху.', 'Not like that: there is no such name in this file. Write the name of the function at the top.'),
      noDot: L3("Unday emas: yo'l nuqta va qiya chiziq bilan boshlanadi. Shunda Vite faylni shu papkadan qidiradi.", 'Не так: путь начинается с точки и косой черты. Тогда Vite ищет файл, начиная с этой папки.', 'Not like that: the path starts with a dot and a slash. Then Vite searches for the file starting from this folder.'),
      folder: L3("Fayl components papkasida turibdi. Yo'lga papka nomini ham yozing.", 'Файл лежит в папке components. Допиши в путь и название папки.', 'The file is in the components folder. Add the folder name to the path too.'),
      case: L3("Hechqisi yo'q! Kompyuteringizda ishladi, lekin fayl nomi HeroCard. Internetdagi serverda bunday yo'l topilmay qoladi, harflar aynan bir xil bo'lsin.",
        'Ничего страшного! На твоём компьютере сработало, но файл называется HeroCard. На сервере в интернете такой путь не найдётся, буквы должны совпадать точно.',
        'No problem! It worked on your computer, but the file is called HeroCard. On a server on the internet this path will not be found, the letters must match exactly.'),
      other: L3("Hechqisi yo'q! Vite bunday faylni topmadi. Papka va fayl nomini harfma-harf tekshiring.", 'Ничего страшного! Vite не нашёл такого файла. Проверь название папки и файла буква за буквой.', 'No problem! Vite did not find such a file. Check the folder and file names letter by letter.')
    },
    ok: L3("Barakalla! Fayl berdi, App oldi, kartochka joyida.", 'Молодец! Файл отдал, App взял, карточка на месте.', 'Well done! The file gave, App took, the card is in place.'),
    hints: [
      [
        L3("Faylning yuqorisidagi funksiya nomiga qarang.", 'Посмотри на имя функции вверху файла.', 'Look at the function name at the top of the file.'),
        L3("export def\u0061ult'dan keyin o'sha nom, katta harf bilan va qavssiz.", 'После export def\u0061ult — то же имя, с большой буквы и без скобок.', 'After export def\u0061ult comes the same name, with a capital letter and no brackets.'),
        L3("export def\u0061ult, keyin HeroCard. Pastdagi namunaga qarang.", 'export def\u0061ult, потом HeroCard. Посмотри на образец ниже.', 'export def\u0061ult, then HeroCard. Look at the example below.')
      ],
      [
        L3("Fayllar ro'yxatiga qarang: HeroCard.jsx qaysi papkada turibdi?", 'Посмотри в проводник: в какой папке лежит HeroCard.jsx?', 'Look at the explorer: which folder is HeroCard.jsx in?'),
        L3("Yo'l uch qismdan iborat: nuqta va qiya chiziq, papka nomi, fayl nomi.", 'Путь из трёх частей: точка с косой чертой, название папки, название файла.', 'The path has three parts: a dot and a slash, the folder name, the file name.'),
        L3("Nuqta va qiya chiziq, keyin components papkasi, yana qiya chiziq va HeroCard. Pastdagi namunaga qarang.", 'Точка и косая черта, потом папка components, ещё косая черта и HeroCard. Посмотри на образец ниже.', 'A dot and a slash, then the components folder, another slash and HeroCard. Look at the example below.')
      ]
    ]
  },
  s4: {
    eyebrow: L3("Oldindan ayting", 'Предскажи', 'Predict'),
    ask: L3("Nima bo'ladi? Variantni tanlang", 'Что будет? Выбери вариант', 'What will happen? Pick an option'),
    askTwin: L3("Yana bitta xuddi shunday: nima bo'ladi?", 'Ещё один такой же: что будет?', 'One more just like it: what will happen?'),
    askDone: L3("Uchchalasi topildi", 'Все три разгаданы', 'All three solved'),
    opt: { card: L3('Sahifa ishlaydi', 'Страница работает', 'The page works'), white: L3("Sahifa oppoq, konsolda xato", 'Страница белая, в консоли ошибка', 'White page, an error in the console'), ov: L3('Vite plashkasi', 'Плашка Vite', 'Vite error box') },
    right: L3("To'ppa-to'g'ri! Import qoidasini yaxshi tushundingiz.", 'В точку! Правило import теперь тебе понятно.', 'Spot on! You understood the import rule well.'),
    why: L3("Qiziq-a? export def\u0061ult bilan berilgan komponentni istalgan nom bilan olsa bo'ladi.", 'Интересно, правда? Компонент, отданный через export def\u0061ult, можно взять под любым именем.', 'Interesting, right? A component given with export def\u0061ult can be taken under any name.'),
    no: L3("export qatori bormi, yo'l to'g'rimi, shularga qarang.", 'Посмотри: есть ли строка export и верен ли путь.', 'Check whether there is an export line and whether the path is right.')
  },
  s5: {
    eyebrow: L3("Jingalak qavsda", 'В фигурных скобках', 'In curly braces'),
    say: [
      L3("Komponentni boshqacha ham berish mumkin: funksiya oldiga export so'zini yozamiz. Bu nomli eksport deyiladi.",
        'Компонент можно отдать и по-другому: перед функцией пишем слово export. Это называется именованный экспорт.',
        'A component can also be given another way: we write the word export before the function. This is called a named export.'),
      L3("Uni olishda esa nom jingalak qavs ichida yoziladi va aynan o'sha nom bo'lishi kerak. Qavssiz yozsam, brauzer default eksportni qidiradi va topa olmaydi.",
        'А при импорте имя пишется в фигурных скобках, и это должно быть точно то же имя. Если написать без скобок, браузер ищет default-экспорт и не находит его.',
        'And when importing, the name goes in curly braces, and it must be exactly the same name. If I write it without braces, the browser looks for the default export and cannot find it.'),
      L3("Bu qoidani eslab qoling: tez orada ikonkalarni ham, sahifalarni ham shunday olamiz.",
        'Запомни это правило: скоро так же будем брать иконки и страницы.',
        'Remember this rule: soon we will take icons and pages the same way.')
    ],
    ask: L3("Kuzating: nomli eksport qavs ichida olinadi", 'Смотри: именованный экспорт берут в скобках', 'Watch: a named export is taken in braces'),
    askDone: L3("default qavssiz, nomli eksport qavs ichida", 'default — без скобок, именованный — в скобках', 'default without braces, named in braces'),
    also: L3("Shunday ham yozsa bo'ladi: export def\u0061ult function HeroCard()", 'Так тоже можно: export def\u0061ult function HeroCard()', 'This works too: export def\u0061ult function HeroCard()'),
    help: [
      L3("export qatoriga va import qatoridagi jingalak qavslarga qarang.", 'Посмотри на строку export и на фигурные скобки в строке import.', 'Look at the export line and at the curly braces in the import line.'),
      L3("default eksport qavssiz olinadi, nomli eksport esa qavs ichida, aynan o'z nomi bilan.", 'default-экспорт берут без скобок, а именованный — в скобках, точно по его имени.', 'A default export is taken without braces, and a named export in braces, by its exact name.'),
      L3("Do'kondan nomi bilan aniq narsani so'ragandek.", 'Как попросить в магазине вещь точно по названию.', 'Like asking for a thing in a shop by its exact name.')
    ]
  },
  s6: {
    eyebrow: L3("Qavs bilan yoki qavssiz", 'Со скобками или без', 'With braces or without'),
    ask: L3("Har bir import qatori qavs bilan yoziladimi yoki qavssiz? Fayldagi export qatoriga qarang", 'Каждую строку import пишем со скобками или без? Посмотри на строку export в файле', 'Is each import line written with braces or without? Look at the export line in the file'),
    askDone: L3("To'rttala import to'g'ri", 'Все четыре import верны', 'All four imports are right'),
    no: {
      named: L3("Hechqisi yo'q! Bu faylda funksiya oldida export turibdi, demak, nomli eksport. U qavs bilan olinadi.", 'Ничего страшного! В этом файле export стоит перед функцией, значит, это именованный экспорт. Его берут в скобках.', 'No problem! In this file export stands before the function, so it is a named export. It is taken with braces.'),
      def: L3("Bu faylda export def\u0061ult bor. Uni qavssiz olamiz.", 'В этом файле есть export def\u0061ult. Его берём без скобок.', 'This file has export def\u0061ult. We take it without braces.')
    },
    ok: L3("Juda zo'r! Endi qaysi import qanday yozilishini bilasiz.", 'Очень круто! Теперь ты знаешь, как пишется каждый import.', 'Really cool! Now you know how each import is written.'),
    hints: [
      L3("Har bir kartochkadagi export qatorini o'qing.", 'Прочитай строку export на каждой карточке.', 'Read the export line on each card.'),
      L3("export def\u0061ult bo'lsa, qavssiz. export function bo'lsa, qavs bilan.", 'Если export def\u0061ult — без скобок. Если export function — со скобками.', 'If it is export def\u0061ult, without braces. If it is export function, with braces.'),
      L3("Header va Logo fayllarida default so'zi yo'q.", 'В файлах Header и Logo нет слова default.', 'The Header and Logo files do not have the word default.')
    ]
  },
  s7: {
    eyebrow: L3("Topib tuzating", 'Найди и почини', 'Find and fix'),
    ask: L3("Buzilgan faylni va qatorni toping, keyin tuzating", 'Найди сломанный файл и строку, потом почини', 'Find the broken file and line, then fix it'),
    askFix: L3("Tuzatishni tanlang", 'Выбери исправление', 'Pick a fix'),
    askDone: L3("Uchchala joy tuzatildi", 'Все три места починены', 'All three places are fixed'),
    ghost: L3("bu yerda qator yo'q", 'здесь нет строки', 'no line here'),
    no: {
      below: L3("Bu qator yaxshi. Xabardagi fayl nomiga qarang.", 'Эта строка в порядке. Посмотри на имя файла в сообщении.', 'This line is fine. Look at the file name in the message.'),
      fix: L3("Bu variant ham ishlamadi. Sahifa va konsolga qarang, boshqasini tanlang.", 'Этот вариант тоже не сработал. Посмотри на страницу и консоль, выбери другой.', 'This option did not work either. Look at the page and the console, pick another one.')
    },
    ok: L3("Barakalla! Sahifa yana ishlayapti.", 'Молодец! Страница снова работает.', 'Well done! The page works again.'),
    hints: [
      L3("Konsol yoki plashkadagi xabarni o'qing: qaysi fayl tilga olingan?", 'Прочитай сообщение в консоли или на плашке: какой файл там назван?', 'Read the message in the console or on the error box: which file does it name?'),
      L3("Shu faylning yorlig'ini oching va export yoki import qatorini qidiring.", 'Открой вкладку этого файла и найди строку export или import.', 'Open the tab of that file and look for the export or import line.')
    ],
    last: [
      L3("Footer faylining oxirida export qatori yo'q.", 'В конце файла Footer нет строки export.', 'There is no export line at the end of the Footer file.'),
      L3("App'dagi Footer yo'li nuqta va qiya chiziqsiz yozilgan.", 'Путь к Footer в App написан без точки и косой черты.', 'The path to Footer in App is written without the dot and the slash.'),
      L3("Header nomli eksport, App esa uni qavssiz olyapti.", 'Header — именованный экспорт, а App берёт его без скобок.', 'Header is a named export, but App takes it without braces.')
    ]
  },
  s8: {
    eyebrow: L3("Footer'ni ko'chiramiz", 'Переносим Footer', 'Moving Footer'),
    ask: L3("Footer komponentini o'z fayliga ko'chirish qadamlarini tartib bilan bosing", 'Нажимай шаги переноса Footer в свой файл по порядку', 'Press the steps of moving Footer into its own file in order'),
    askDone: L3("Footer o'z faylida", 'Footer в своём файле', 'Footer is in its own file'),
    note: L3("App ichida <Footer /> allaqachon turibdi", 'В App уже стоит <Footer />', '<Footer /> is already in App'),
    steps: {
      file: L3("Footer.jsx faylini yaratish", 'Создать файл Footer.jsx', 'Create the Footer.jsx file'),
      fn: L3("Footer funksiyasini faylga ko'chirish", 'Перенести функцию Footer в файл', 'Move the Footer function into the file'),
      exp: L3("export def\u0061ult Footer yozish", 'Написать export def\u0061ult Footer', 'Write export def\u0061ult Footer'),
      imp: L3("App'ga import qatorini qo'shish", 'Добавить в App строку import', 'Add the import line to App')
    },
    no: {
      importFirst: L3("Hali fayl ham, export ham yo'q. App nimani olsin?", 'Пока нет ни файла, ни export. Что App возьмёт?', 'There is no file and no export yet. What would App take?'),
      exportFirst: L3("Hechqisi yo'q! Oldin fayl va funksiya bo'lishi kerak, keyin uni tashqariga beramiz.", 'Ничего страшного! Сначала нужны файл и функция, потом отдаём её наружу.', 'No problem! First we need the file and the function, then we give it out.'),
      fnFirst: L3("Unday emas: funksiyani ko'chirish uchun oldin fayl kerak.", 'Не так: чтобы перенести функцию, сначала нужен файл.', 'Not like that: to move the function, you need the file first.')
    },
    ok: L3("Barakalla! Footer endi o'z uyida yashaydi.", 'Молодец! Footer теперь живёт в своём доме.', 'Well done! Footer now lives in its own home.'),
    hints: [
      L3("O'zingizdan so'rang: hozir loyihada nima yo'q?", 'Спроси себя: чего сейчас нет в проекте?', 'Ask yourself: what is missing in the project right now?'),
      L3("Oldin uy quriladi, keyin unga ko'chiladi, keyin eshik ochiladi.", 'Сначала строят дом, потом в него переезжают, потом открывают дверь.', 'First you build the house, then you move in, then you open the door.'),
      L3("Tartib: fayl, funksiya, export, import.", 'Порядок: файл, функция, export, import.', 'The order: file, function, export, import.')
    ]
  },
  s9: {
    eyebrow: L3("O'z faylingiz", 'Свой файл', 'Your own file'),
    say: [
      L3("Endi o'z komponentingizni ko'chiring! Unga fayl yarating, export qiling va App ichiga import qiling.",
        'Теперь перенеси свой компонент! Создай ему файл, сделай export и импортируй его в App.',
        'Now move your own component! Create a file for it, export it and import it into App.')
    ],
    ask: L3("Fayl nomini, export qatorini va import qatorini yozing", 'Напиши имя файла, строку export и строку import', 'Write the file name, the export line and the import line'),
    askDone: L3("Komponentingiz o'z faylida", 'Твой компонент в своём файле', 'Your component is in its own file'),
    phFile: L3('fayl nomi', 'имя файла', 'file name'),
    phExp: L3('export qatori', 'строка export', 'export line'),
    phImp: L3('import qatori', 'строка import', 'import line'),
    checks: [
      L3("Fayl komponent nomi bilan", 'Файл назван как компонент', 'The file is named like the component'),
      L3("export bor", 'export есть', 'export is there'),
      L3("Yo'lda components papkasi", 'В пути — папка components', 'The path has the components folder'),
      L3("Komponent sahifada", 'Компонент на странице', 'The component is on the page')
    ],
    no: {
      empty: L3("Uchchala joyni to'ldiring: fayl nomi, export qatori va import qatori.", 'Заполни все три места: имя файла, строку export и строку import.', 'Fill in all three places: the file name, the export line and the import line.'),
      cyr: L3("Klaviatura kirill harflarida yozyapti. Uni lotin harflariga o'tkazing.", 'Клавиатура печатает русскими буквами. Переключи её на английскую раскладку.', 'The keyboard is typing Cyrillic letters. Switch it to the English layout.'),
      fileName: L3("Fayl nomi komponent nomi bilan bir xil bo'lsa, topish oson.", 'Если файл называется так же, как компонент, его легко найти.', 'If the file has the same name as the component, it is easy to find.'),
      noExport: L3("Hechqisi yo'q! Fayl komponentni hali tashqariga bermayapti.", 'Ничего страшного! Файл пока не отдаёт компонент наружу.', 'No problem! The file does not give the component out yet.'),
      path: L3("Unday emas: yo'lni tekshiring. Nuqta, qiya chiziq, papka va fayl nomi.", 'Не так: проверь путь. Точка, косая черта, папка и имя файла.', 'Not like that: check the path. The dot, the slash, the folder and the file name.'),
      impName: L3("Hechqisi yo'q! App ichidagi teg va import qatoridagi nom bir xil bo'lsin.", 'Ничего страшного! Пусть тег в App и имя в строке import совпадают.', 'No problem! Let the tag in App and the name in the import line match.'),
      syntax: L3("Unday emas: import qatori buzilgan. Tartib shunday: import, nom, from, keyin qo'shtirnoq ichida yo'l.", 'Не так: строка import сломана. Порядок такой: import, имя, from, потом путь в кавычках.', 'Not like that: the import line is broken. The order is: import, the name, from, then the path in quotes.')
    },
    ok: L3("Ajoyib! Komponentingiz o'z faylida, App esa uni olib ishlatyapti.", 'Отлично! Твой компонент в своём файле, а App берёт и использует его.', 'Excellent! Your component is in its own file, and App takes it and uses it.'),
    hints: [
      L3("Komponentingiz nomiga qarang: fayl ham shunday ataladi.", 'Посмотри на имя своего компонента: файл называется так же.', 'Look at your component name: the file is called the same.'),
      L3("Faylning oxirida export def\u0061ult va nom. App tepasida import, nom, from va yo'l.", 'В конце файла — export def\u0061ult и имя. Наверху App — import, имя, from и путь.', 'At the end of the file: export def\u0061ult and the name. At the top of App: import, the name, from and the path.'),
      L3("Pastdagi namunaga qarang.", 'Посмотри на образец ниже.', 'Look at the example below.')
    ]
  },
  e1: {
    eyebrow: L3('Xulosa', 'Итог', 'Summary'),
    say: [
      L3("Esingizdami, React yonidagi faylni o'zi topadi degandim? Adashibman! Fayl komponentni export bilan beradi, App esa import bilan oladi.",
        'Помнишь, я говорил, что React сам найдёт соседний файл? Я ошибся! Файл отдаёт компонент через export, а App берёт его через import.',
        'Remember I said React would find the file next to it by itself? I was wrong! The file gives the component with export, and App takes it with import.'),
      L3("export def\u0061ult qavssiz olinadi va nomini o'zimiz tanlaymiz. Nomli eksport esa jingalak qavs ichida, aynan o'z nomi bilan olinadi.",
        'export def\u0061ult берут без скобок, и имя выбираем сами. А именованный экспорт берут в фигурных скобках, точно по его имени.',
        'export def\u0061ult is taken without braces, and we choose the name ourselves. A named export is taken in curly braces, by its exact name.'),
      L3("Hozircha har bir kartochkada yana bir xil Kodi. Har biriga o'z ismini qanday beramiz? Keyingi darsda props bilan tanishamiz!",
        'Пока на каждой карточке снова одинаковый Коди. Как дать каждой своё имя? На следующем уроке познакомимся с props!',
        'For now every card still shows the same Kodi. How do we give each one its own name? In the next lesson we will meet props!')
    ],
    ask: L3('Darsni tugating', 'Заверши урок', 'Finish the lesson'),
    roles: {
      file: L3('bitta fayl', 'один файл', 'one file'),
      def: L3('export def\u0061ult', 'export def\u0061ult', 'export def\u0061ult'),
      imp: L3('import', 'import', 'import'),
      named: L3('{ } nomli', '{ } именованный', '{ } named')
    }
  }
};
