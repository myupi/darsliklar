// Тексты Урока 7 курса React «Props: основы». Узбекский — дословно из docs/resheniya-react/urok-07.md (раздел 3), русский и
// английский — тем же смыслом. Отступления: s3.no.this без слова «usul» (словарь курса, 00-obshchee.md). Сверх решения (печатное и
// подсказки): eyebrow, askWait, askDone, askTwin, askFix, ask S2 и S4, подписи вариантов S5, s3.no.empty / cyr / wrongKey / other,
// s6.no.order, s7.no.fix, s8.no.empty / cyr / quote / miss / caseKey / other, подсказки S3, S6, S7, S8, поля и чек-лист S8,
// подписи итога, ярлык панели props.
const C = {
  s1: {
    eyebrow: L3("Tegdagi ism", 'Имя в теге', 'A name in the tag'),
    say: [
      L3("Qaytganingizdan xursandman! To'rtta kartochka bor, lekin hammasida Kodi. Ikkinchisiga boshqa ism beraman: tegiga name teng Robo deb yozdim.",
        'Рад тебя видеть! Здесь четыре карточки, но на всех Kodi. Дам второй другое имя: в её тег я написал name равно Robo.',
        'Glad you are back! There are four cards, but all of them say Kodi. I will give the second one another name: in its tag I wrote name equals Robo.'),
      L3("Taxminim bunday: tegga ism yozdim, demak, kartochka o'zi Robo bo'ladi. Qani, «Saqlash»ni bosing-chi.",
        'Моя догадка такая: я написал имя в тег, значит, карточка сама станет Robo. Ну-ка, нажми «Сохранить».',
        'My guess is this: I wrote a name in the tag, so the card will become Robo by itself. Go on, press «Save».'),
      L3("Hech narsa o'zgarmadi! Ism tegda turibdi, kartochka esa baribir Kodi. Ism qayerda yo'qolib qoldi? Kuzatamiz.",
        'Ничего не изменилось! Имя стоит в теге, а карточка всё равно Kodi. Куда пропало имя? Сейчас посмотрим.',
        'Nothing changed! The name is in the tag, but the card still says Kodi. Where did the name get lost? Let us watch.')
    ],
    askWait: L3("Kuzating: Kodi ikkinchi tegga ism yozyapti", 'Смотри: Коди пишет имя во второй тег', 'Watch: Kodi is writing a name in the second tag'),
    ask: L3("«Saqlash»ni bosing", 'Нажми «Сохранить»', 'Press «Save»'),
    askDone: L3("Topishmoq: tegga yozilgan ism kartochkaga o'zi tushadimi?", 'Загадка: попадёт ли имя из тега на карточку само?', 'Riddle: will the name in the tag get onto the card by itself?')
  },
  s2: {
    eyebrow: L3("props nima?", 'Что такое props?', 'What are props?'),
    say: [
      L3("Tegga yozilgan narsalar props deyiladi, ya'ni komponentga beriladigan ma'lumotlar degani. React ularni bitta obyektga yig'ib, funksiyaga beradi.",
        'То, что написано в теге, называется props, то есть данные, которые отдают компоненту. React собирает их в один объект и отдаёт функции.',
        'What you write in the tag is called props, which means the data given to a component. React gathers them into one object and gives it to the function.'),
      L3("Funksiya ularni props parametri orqali oladi. Lekin o'zi ishlatmaydi! Sarlavhaga props nuqta name deb yozish kerak. Mana, kartochka Robo bo'ldi.",
        'Функция получает их через параметр props. Но сама их не использует! В заголовок нужно написать props точка name. Вот, карточка стала Robo.',
        'The function receives them through the props parameter. But it does not use them by itself! In the heading we must write props dot name. Look, the card became Robo.'),
      L3("Har bir tegga o'z ismini beramiz va to'rtta har xil qahramon chiqadi. Topishmoq yechildi: komponent props'ni o'zi o'qishi kerak ekan.",
        'Дадим каждому тегу своё имя, и получатся четыре разных героя. Загадка разгадана: компонент должен сам прочитать props.',
        'We give every tag its own name, and we get four different heroes. Riddle solved: the component has to read props by itself.')
    ],
    ask: L3("Kuzating: props tegdan funksiyaga boradi", 'Смотри: props идут из тега в функцию', 'Watch: props go from the tag into the function'),
    askDone: L3("Teg props beradi, komponent props nuqta orqali o'qiydi", 'Тег отдаёт props, компонент читает их через props точка', 'The tag gives props, the component reads them with props dot'),
    help: [
      L3("Tegdagi name va funksiyadagi props nuqta name yozuviga qarang.", 'Посмотри на name в теге и на запись props точка name в функции.', 'Look at name in the tag and at props dot name in the function.'),
      L3("Ota komponent props beradi, komponent esa ularni props nuqta orqali o'qiydi.", 'Родительский компонент отдаёт props, а компонент читает их через props точка.', 'The parent component gives props, and the component reads them with props dot.'),
      L3("Funksiyani chaqirganda qavs ichida qiymat berganingiz kabi: JavaScript'da ham shunday edi.", 'Как будто ты передаёшь значение в скобках, когда вызываешь функцию: в JavaScript было так же.', 'Just like giving a value in brackets when you call a function: it was the same in JavaScript.')
    ]
  },
  s3: {
    eyebrow: L3("props nuqta", 'props точка', 'props dot'),
    ask: [
      L3("Sarlavhaga props ichidagi ismni chiqaring", 'Выведи в заголовок имя из props', 'Show the name from props in the heading'),
      L3("Endi App ichida uchinchi kartochkaga ism bering: atribut nomini yozing", 'Теперь в App дай третьей карточке имя: напиши название атрибута', 'Now in App give the third card a name: write the attribute name')
    ],
    askDone: L3("Har bir kartochka o'z ismini o'qiydi", 'Каждая карточка читает своё имя', 'Every card reads its own name'),
    no: {
      empty: L3("Oldin maydonga yozing, keyin «Tekshirish»ni bosing.", 'Сначала напиши в поле, потом нажми «Проверить».', 'First type in the field, then press «Check».'),
      cyr: L3("Kodda faqat lotin harflari ishlatiladi. Klaviaturani inglizchaga almashtiring.", 'В коде только латинские буквы. Переключи клавиатуру на английский.', 'Code uses only Latin letters. Switch the keyboard to English.'),
      bare: L3("Komponentda name degan quti yo'q. Ism props obyektining ichida turibdi.", 'В компоненте нет коробки name. Имя лежит внутри объекта props.', 'There is no box called name in the component. The name sits inside the props object.'),
      caseKey: L3("Hechqisi yo'q! Sarlavha bo'sh qoldi: bunday nom props ichida yo'q. Katta va kichik harfga qarang.", 'Ничего страшного! Заголовок остался пустым: такого имени в props нет. Посмотри на большие и маленькие буквы.', 'No problem! The heading stayed empty: there is no such name in props. Look at capital and small letters.'),
      wrongKey: L3("Hechqisi yo'q! Sarlavha bo'sh qoldi: props ichida bunday nom yo'q. Tegdagi atribut nomiga qarang.", 'Ничего страшного! Заголовок остался пустым: такого имени в props нет. Посмотри на название атрибута в теге.', 'No problem! The heading stayed empty: there is no such name in props. Look at the attribute name in the tag.'),
      this: L3("Unday emas: funksiyada this yo'q. Props parametrning o'zidan olinadi.", 'Не так: в функции нет this. Props берутся прямо из параметра.', 'Not like that: a function has no this. Props come straight from the parameter.'),
      byHand: L3("Ism qo'lda yozildi, endi hamma kartochka bir xil. Uni props ichidan oling.", 'Имя написано вручную, теперь все карточки одинаковые. Возьми его из props.', 'The name is typed by hand, now all cards are the same. Take it from props.'),
      noProps: L3("Hechqisi yo'q! Butun obyekt sahifaga sig'maydi. Nuqtadan keyin kerakli nomni yozing.", 'Ничего страшного! Целый объект на страницу не помещается. После точки напиши нужное имя.', 'No problem! A whole object does not fit on the page. After the dot, write the name you need.'),
      otherKey: L3("Komponent name nomli props'ni o'qiydi. Atribut nomi aynan shunday bo'lsin.", 'Компонент читает props с именем name. Пусть атрибут называется именно так.', 'The component reads the prop called name. The attribute must be called exactly that.'),
      braces: L3("Unday emas: atribut nomi jingalak qavssiz yoziladi, qavs faqat qiymat uchun.", 'Не так: название атрибута пишется без фигурных скобок, скобки нужны только для значения.', 'Not like that: the attribute name is written without curly braces, braces are only for the value.'),
      other: L3("Unday emas: qavs ichida props, nuqta va atribut nomi bo'lishi kerak.", 'Не так: в скобках должны быть props, точка и название атрибута.', 'Not like that: inside the braces there should be props, a dot and the attribute name.')
    },
    ok: L3("Barakalla! Har bir kartochka o'z ismini ko'rsatyapti.", 'Молодец! Каждая карточка показывает своё имя.', 'Well done! Every card shows its own name.'),
    hints: [
      [
        L3("Ism qayerda turibdi? Funksiya qavsidagi parametrga qarang.", 'Где лежит имя? Посмотри на параметр в скобках функции.', 'Where is the name? Look at the parameter in the function brackets.'),
        L3("Parametr nomi, nuqta va tegdagi atribut nomi kerak.", 'Нужны имя параметра, точка и название атрибута из тега.', 'You need the parameter name, a dot and the attribute name from the tag.'),
        L3("props, nuqta, name. Pastdagi namunaga qarang.", 'props, точка, name. Посмотри на образец ниже.', 'props, dot, name. Look at the example below.')
      ],
      [
        L3("Komponent qaysi nomni o'qiydi? HeroCard faylidagi props nuqtadan keyingi so'zga qarang.", 'Какое имя читает компонент? Посмотри на слово после props точка в файле HeroCard.', 'Which name does the component read? Look at the word after props dot in the HeroCard file.'),
        L3("Atribut nomi kichik harflar bilan, qavssiz va qo'shtirnoqsiz yoziladi.", 'Название атрибута пишется маленькими буквами, без скобок и кавычек.', 'The attribute name is written in small letters, without braces or quotes.'),
        L3("name. Pastdagi namunaga qarang.", 'name. Посмотри на образец ниже.', 'name. Look at the example below.')
      ]
    ]
  },
  s4: {
    eyebrow: L3("Matnmi yoki sonmi?", 'Текст или число?', 'Text or number?'),
    say: [
      L3("Endi kuchni ham props bilan beraman: power teng qo'shtirnoq ichida to'qson. Kartochkada kuchga o'n qo'shaman va qarang: yuz emas, to'qqiz ming o'n chiqdi!",
        'Теперь дам и силу через props: power равно девяносто в кавычках. На карточке прибавляю к силе десять и смотри: не сто, а девять тысяч десять!',
        'Now I give the power through props too: power equals ninety in quotes. On the card I add ten to the power and look: not one hundred, but nine thousand and ten!'),
      L3("Esingizdami, JavaScript'da matn va son yopishib qolardi? Qo'shtirnoqdagi to'qson matn ekan. Sonni jingalak qavs bilan beramiz: mana, yuz.",
        'Помнишь, в JavaScript текст и число склеивались? Девяносто в кавычках — это текст. Даём число в фигурных скобках: вот, сто.',
        'Remember how in JavaScript text and a number got glued? Ninety in quotes is text. We give the number in curly braces: here, one hundred.')
    ],
    ask: L3("Kuzating: qo'shtirnoq va jingalak qavs", 'Смотри: кавычки и фигурные скобки', 'Watch: quotes and curly braces'),
    askDone: L3("Matn qo'shtirnoqda, son jingalak qavsda", 'Текст — в кавычках, число — в фигурных скобках', 'Text in quotes, a number in curly braces'),
    help: [
      L3("power atributiga qarang: qo'shtirnoqmi yoki jingalak qavsmi?", 'Посмотри на атрибут power: кавычки или фигурные скобки?', 'Look at the power attribute: quotes or curly braces?'),
      L3("Qo'shtirnoq bu matn. Son, true va false jingalak qavs ichida beriladi.", 'Кавычки — это текст. Число, true и false дают в фигурных скобках.', 'Quotes mean text. A number, true and false are given in curly braces.'),
      L3("Telefon raqami ham raqamdan iborat, lekin uni qo'shmaymiz-ku. U matn.", 'Номер телефона тоже из цифр, но мы же его не складываем. Это текст.', 'A phone number is made of digits too, but we never add it up. It is text.')
    ]
  },
  s5: {
    eyebrow: L3("Oldindan ayting", 'Угадай заранее', 'Predict it'),
    ask: L3("Kartochkada nima chiqadi? Variantni tanlang", 'Что появится на карточке? Выбери вариант', 'What will the card show? Choose an option'),
    askTwin: L3("Yana bitta xuddi shunday: nima chiqadi?", 'Ещё один такой же: что появится?', 'One more of the same kind: what will it show?'),
    askDone: L3("Uchchalasi topildi", 'Все три угаданы', 'All three found'),
    white: L3("Sahifa oppoq, konsolda xato", 'Страница белая, в консоли ошибка', 'White page, an error in the console'),
    empty: L3("bo'sh", 'пусто', 'empty'),
    right: L3("To'ppa-to'g'ri! Props qoidalarini yaxshi tushundingiz.", 'В точку! Правила props теперь тебе понятны.', 'Spot on! You understand the props rules well.'),
    no: L3("Atribut nomi va qiymat turiga qarang: qo'shtirnoqmi, qavsmi?", 'Посмотри на название атрибута и вид значения: кавычки или скобки?', 'Look at the attribute name and the kind of value: quotes or braces?')
  },
  s6: {
    eyebrow: L3("Uchta qahramon", 'Три героя', 'Three heroes'),
    say: [
      L3("Endi uchta qahramonni o'zingiz yig'ing! Har bir kartochkaga ism va kuch bering. Kartochkada kuchga o'n qo'shiladi, shuning uchun son haqiqiy son bo'lsin.",
        'Теперь собери трёх героев сам! Дай каждой карточке имя и силу. На карточке к силе прибавляется десять, поэтому число должно быть настоящим числом.',
        'Now build three heroes yourself! Give every card a name and a power. The card adds ten to the power, so the number must be a real number.')
    ],
    ask: L3("Har bir kartochkaga ism va kuch bo'lagini qo'ying", 'Поставь каждой карточке кусочки с именем и силой', 'Put a name piece and a power piece on every card'),
    askDone: L3("Uch qahramon tayyor", 'Три героя готовы', 'Three heroes are ready'),
    goal: L3("Kerak", 'Нужно', 'Goal'),
    no: {
      strNum: L3("Kuch qo'shtirnoq ichida, shuning uchun son yopishib qoldi. Jingalak qavsli bo'lakni oling.", 'Сила в кавычках, поэтому число склеилось. Возьми кусочек с фигурными скобками.', 'The power is in quotes, so the number got glued. Take the piece with curly braces.'),
      bareWord: L3("Hechqisi yo'q! Jingalak qavs ichida Robo degan quti qidirildi va topilmadi. Ism matn, u qo'shtirnoq ichida bo'ladi.", 'Ничего страшного! В фигурных скобках искали коробку Robo и не нашли. Имя — это текст, оно пишется в кавычках.', 'No problem! Inside the curly braces React looked for a box called Robo and did not find it. A name is text, it goes in quotes.'),
      order: L3("Bu kartochkada boshqa qahramon turishi kerak. «Kerak» rasmiga qarang.", 'На этой карточке должен быть другой герой. Посмотри на картинку «Нужно».', 'A different hero belongs on this card. Look at the «Goal» picture.')
    },
    ok: L3("Juda zo'r! Uchta qahramon, uchta ism, kuchlar to'g'ri hisoblandi.", 'Отлично! Три героя, три имени, сила посчитана верно.', 'Great! Three heroes, three names, and the power is counted right.'),
    hints: [
      L3("Yonib turgan joyga qarang: bu qaysi kartochka? «Kerak» rasmida unda kim turibdi?", 'Посмотри на мигающее место: какая это карточка? Кто на ней в картинке «Нужно»?', 'Look at the blinking spot: which card is it? Who is on it in the «Goal» picture?'),
      L3("Ism qo'shtirnoq ichida, kuch jingalak qavs ichida bo'lsin.", 'Имя — в кавычках, сила — в фигурных скобках.', 'The name goes in quotes, the power in curly braces.'),
      L3("Birinchi kartochka: name teng Kodi va power teng to'qson, jingalak qavsda.", 'Первая карточка: name равно Kodi и power равно девяносто в фигурных скобках.', 'The first card: name equals Kodi and power equals ninety in curly braces.')
    ]
  },
  s7: {
    eyebrow: L3("Topib tuzating", 'Найди и почини', 'Find and fix'),
    ask: L3("Buzilgan qatorni bosing va tuzating", 'Нажми сломанную строку и почини', 'Tap the broken line and fix it'),
    askFix: L3("Tuzatishni tanlang", 'Выбери исправление', 'Choose the fix'),
    askDone: L3("Uchchala kartochka tuzatildi", 'Все три карточки починены', 'All three cards are fixed'),
    no: {
      below: L3("Bu qator yaxshi. Boshqasini qarang.", 'Эта строка в порядке. Посмотри другую.', 'This line is fine. Look at another one.'),
      fix: L3("Bu variant ham ishlamadi. Kartochkaga qarang, boshqasini tanlang.", 'Этот вариант тоже не сработал. Посмотри на карточку и выбери другой.', 'This option did not work either. Look at the card and choose another one.')
    },
    ok: L3("Barakalla! Kartochka endi to'g'ri.", 'Молодец! Теперь карточка верная.', 'Well done! The card is right now.'),
    hints: [
      L3("Kartochkada nima noto'g'ri? Ism bo'shmi yoki kuch g'alatimi?", 'Что не так на карточке? Пустое имя или странная сила?', 'What is wrong on the card? An empty name or a strange power?'),
      L3("Ism bo'sh bo'lsa, HeroCard faylini qarang; kuch noto'g'ri bo'lsa, App'dagi tegni qarang.", 'Если имя пустое, смотри файл HeroCard; если сила неверная, смотри тег в App.', 'If the name is empty, look at the HeroCard file; if the power is wrong, look at the tag in App.')
    ],
    last: [
      L3("Sarlavhadagi name qatorini bosing: props nuqta yetishmayapti.", 'Нажми строку с name в заголовке: не хватает props точка.', 'Tap the line with name in the heading: props dot is missing.'),
      L3("App'dagi tegni bosing: atribut nomida bitta harf tushib qolgan.", 'Нажми тег в App: в названии атрибута пропала одна буква.', 'Tap the tag in App: one letter is missing from the attribute name.'),
      L3("App'dagi tegni bosing: kuch qo'shtirnoq ichida.", 'Нажми тег в App: сила стоит в кавычках.', 'Tap the tag in App: the power is in quotes.')
    ]
  },
  s8: {
    eyebrow: L3("Medal", 'Медаль', 'Medal'),
    say: [
      L3("Endi o'z komponentingiz! Medal komponenti tayyor turibdi, unga props'dan nom va o'rin chiqaring. Keyin App ichida ikkita har xil medal qo'ying.",
        'Теперь твой компонент! Компонент Medal готов, выведи в нём из props название и место. Потом поставь в App две разные медали.',
        'Now your own component! The Medal component is ready, show the title and the place from props in it. Then put two different medals in App.')
    ],
    ask: L3("Medal ichiga props'ni chiqaring va App ichiga ikkita medal qo'ying", 'Выведи props в Medal и поставь в App две медали', 'Show props in Medal and put two medals in App'),
    askDone: L3("Bitta komponent, ikki xil medal", 'Один компонент, две разные медали', 'One component, two different medals'),
    phRead: L3("props nuqta …", 'props точка …', 'props dot …'),
    phTag: L3("title va place", 'title и place', 'title and place'),
    checks: [
      L3("Ikki medal har xil", 'Две медали разные', 'The two medals are different'),
      L3("place son", 'place — число', 'place is a number'),
      L3("Props'dan o'qiladi", 'Читаются из props', 'Read from props')
    ],
    no: {
      empty: L3("Oldin to'rtta maydonni to'ldiring, keyin «Saqlash»ni bosing.", 'Сначала заполни все четыре поля, потом нажми «Сохранить».', 'First fill in all four fields, then press «Save».'),
      cyr: L3("Kodda faqat lotin harflari ishlatiladi. Klaviaturani inglizchaga almashtiring.", 'В коде только латинские буквы. Переключи клавиатуру на английский.', 'Code uses only Latin letters. Switch the keyboard to English.'),
      same: L3("Ikkala medal bir xil. Har biriga o'z nomini bering.", 'Обе медали одинаковые. Дай каждой своё название.', 'Both medals are the same. Give each one its own title.'),
      strPlace: L3("Hechqisi yo'q! O'rin son bo'lishi kerak. Uni jingalak qavs bilan bering.", 'Ничего страшного! Место должно быть числом. Дай его в фигурных скобках.', 'No problem! The place must be a number. Give it in curly braces.'),
      byHand: L3("Unday emas: medal ichida qiymat qo'lda yozilgan. Uni props ichidan oling.", 'Не так: в медали значение написано вручную. Возьми его из props.', 'Not like that: the value in the medal is typed by hand. Take it from props.'),
      quote: L3("Hechqisi yo'q! Nom matn, u qo'shtirnoq ichida bo'ladi. Jingalak qavsda quti qidiriladi.", 'Ничего страшного! Название — это текст, оно пишется в кавычках. В фигурных скобках ищут коробку.', 'No problem! The title is text, it goes in quotes. Curly braces look for a box.'),
      miss: L3("Bitta medalda nom yoki o'rin bo'sh. Har bir tegga title va place bering.", 'На одной медали пустое название или место. Дай каждому тегу title и place.', 'One medal has an empty title or place. Give every tag a title and a place.'),
      caseKey: L3("Hechqisi yo'q! Medalda bo'sh joy qoldi: props ichida bunday nom yo'q. Tegdagi atribut nomlari bilan solishtiring.", 'Ничего страшного! На медали осталось пустое место: такого имени в props нет. Сравни с названиями атрибутов в теге.', 'No problem! The medal has an empty spot: there is no such name in props. Compare it with the attribute names in the tag.'),
      other: L3("Unday emas: Vite xato ko'rsatdi. Tegni tekshiring: title teng qo'shtirnoqda matn, place teng jingalak qavsda son.", 'Не так: Vite показал ошибку. Проверь тег: title равно текст в кавычках, place равно число в фигурных скобках.', 'Not like that: Vite showed an error. Check the tag: title equals text in quotes, place equals a number in curly braces.')
    },
    ok: L3("Ajoyib! Bitta komponent, ikki xil medal.", 'Замечательно! Один компонент, две разные медали.', 'Wonderful! One component, two different medals.'),
    hints: [
      L3("Medal ichida nima chiqishi kerak? Tegdagi title va place nomlariga qarang.", 'Что должно появиться в медали? Посмотри на названия title и place в теге.', 'What should appear in the medal? Look at the names title and place in the tag.'),
      L3("Medal ichida props nuqta title va props nuqta place. Tegda title qo'shtirnoqda, place jingalak qavsda.", 'В медали props точка title и props точка place. В теге title в кавычках, place в фигурных скобках.', 'In the medal: props dot title and props dot place. In the tag: title in quotes, place in curly braces.'),
      L3("Pastdagi namunaga qarang, keyin o'zingizning nomingizni yozing.", 'Посмотри на образец ниже, потом напиши свои названия.', 'Look at the example below, then write your own titles.')
    ]
  },
  e1: {
    eyebrow: L3("Xulosa", 'Итог', 'Summary'),
    say: [
      L3("Esingizdami, tegga ism yozsam, kartochka o'zi o'zgaradi degandim? Adashibman! Atributlar props bo'lib keladi, komponent ularni props nuqta bilan o'qiydi.",
        'Помнишь, я говорил, что карточка изменится сама, если написать имя в тег? Я ошибся! Атрибуты приходят как props, и компонент читает их через props точка.',
        'Remember I said the card would change by itself if I wrote a name in the tag? I was wrong! Attributes come in as props, and the component reads them with props dot.'),
      L3("Matn qo'shtirnoq ichida, son esa jingalak qavs ichida beriladi. Kerakli props berilmasa, sahifada bo'sh joy qoladi.",
        'Текст даётся в кавычках, а число — в фигурных скобках. Если нужный prop не дали, на странице остаётся пустое место.',
        'Text is given in quotes, and a number in curly braces. If a needed prop is not given, an empty spot stays on the page.'),
      L3("Hamma joyda props nuqta deb yozish biroz uzun-a? Keyingi darsda qisqaroq yo'lini va yana bir sirli props'ni ko'ramiz!",
        'Писать везде props точка немного длинно, правда? На следующем уроке увидим короткий путь и ещё один загадочный prop!',
        'Writing props dot everywhere is a bit long, right? Next lesson we will see a shorter way and one more mysterious prop!')
    ],
    ask: L3("Darsni tugating", 'Заверши урок', 'Finish the lesson'),
    roles: {
      props: L3('props', 'props', 'props'),
      dot: L3('props.name', 'props.name', 'props.name'),
      type: L3('"matn" va {son}', '"текст" и {число}', '"text" and {number}'),
      empty: L3("yo'q bo'lsa, bo'sh", 'нет — пусто', 'missing means empty')
    }
  }
};
