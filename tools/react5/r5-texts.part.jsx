// Тексты Урока 5 курса React «Компоненты». Узбекский — дословно из docs/resheniya-react/urok-05.md (раздел 3), русский и
// английский — тем же смыслом. Сверх решения (печатное и подсказки): eyebrow, askDone, askWait, askTwin, askPut, askFix, nameCard,
// s3.no.empty / cyr / lowerFn / parens / noTag, s7.no.order / retNoParen, s8.no.fix, s9.no.empty / cyr / jsx / typo / call /
// noTag, подсказки S3, S7, S8, S9, карточки и чек-лист S9, плашки итога.
const C = {
  s1: {
    eyebrow: L3("To'rtta kartochka", 'Четыре карточки', 'Four cards'),
    say: [
      L3("Xush kelibsiz! Saytga to'rtta qahramon kerak. Men kartochka kodini to'rt marta ko'chirib qo'ydim. Qarang, App qanchalik uzun bo'lib ketdi!",
        'Добро пожаловать! Сайту нужны четыре героя. Я скопировал код карточки четыре раза. Смотри, каким длинным стал App!',
        'Welcome! The site needs four heroes. I copied the card code four times. Look how long App has become!'),
      L3("Birinchi darsda komponent haqida gaplashgandik. Menimcha, kartochka komponentini to'rt marta qo'ysam, to'rtta har xil qahramon chiqadi. Tekshiramizmi?",
        'В первом уроке мы говорили о компонентах. Думаю, если поставить компонент карточки четыре раза, выйдут четыре разных героя. Проверим?',
        "In the first lesson we talked about components. I think if I place the card component four times, we'll get four different heroes. Shall we check?")
    ],
    ask: L3("Kodni pastgacha ko'rib chiqing", 'Пролистай код до конца', 'Scroll the code to the bottom'),
    askWait: L3("Kuzating: Kodi kartochkani ko'chiryapti", 'Смотри: Коди копирует карточку', 'Watch: Kodi is copying the card'),
    askDone: L3("Topishmoq: bitta komponent to'rt marta qo'yilsa, to'rtta har xil kartochka chiqadimi?", 'Загадка: один компонент, поставленный четыре раза, даст четыре разные карточки?', 'Riddle: will one component placed four times give four different cards?')
  },
  s2: {
    eyebrow: L3("O'z komponentimiz", 'Свой компонент', 'Our own component'),
    ask: L3("Kuzating: kartochka kodi funksiyaga ko'chyapti", 'Смотри: код карточки переезжает в функцию', 'Watch: the card code moves into a function'),
    askDone: L3("Komponent JSX qaytaradigan funksiya", 'Компонент — функция, которая возвращает JSX', 'A component is a function that returns JSX'),
    steps: [
      L3("Komponent bu oddiy JavaScript funksiyasi, u JSX qaytaradi. Kartochka kodini HeroCard funksiyasiga ko'chiramiz.",
        'Компонент — это обычная функция JavaScript, она возвращает JSX. Переносим код карточки в функцию HeroCard.',
        'A component is an ordinary JavaScript function that returns JSX. We move the card code into the HeroCard function.'),
      L3("App ichida esa bitta qisqa teg qoldi: HeroCard. React uni ko'rsa, funksiyani ishlatadi va qaytgan JSX'ni sahifaga chizadi.",
        'А внутри App остался один короткий тег: HeroCard. Увидев его, React запускает функцию и рисует на странице вернувшийся JSX.',
        'And inside App one short tag is left: HeroCard. When React sees it, it runs the function and draws the returned JSX on the page.')
    ],
    help: [
      L3("Tepadagi funksiyaga va App ichidagi qisqa tegga qarang.", 'Посмотри на функцию сверху и на короткий тег внутри App.', 'Look at the function at the top and the short tag inside App.'),
      L3("Komponent funksiya. Uni teg qilib yozamiz, React o'zi chaqiradi.", 'Компонент — функция. Мы пишем её тегом, React сам её вызывает.', 'A component is a function. We write it as a tag, and React calls it itself.'),
      L3("O'yindagi tayyor qahramonni bitta tugma bilan maydonga chiqargandek.", 'Как вывести готового героя на поле в игре одной кнопкой.', 'Like bringing a ready hero onto the field in a game with one button.')
    ]
  },
  s3: {
    eyebrow: L3('Nom va teg', 'Имя и тег', 'Name and tag'),
    ask: [
      L3("Funksiyaga komponent nomini yozing", 'Впиши в функцию имя компонента', 'Type the component name in the function'),
      L3("Endi komponentni App ichiga teg qilib qo'ying", 'Теперь поставь компонент в App тегом', 'Now place the component inside App as a tag')
    ],
    nameCard: L3("Shunday nomlaymiz: HeroCard", 'Назовём так: HeroCard', 'We will call it: HeroCard'),
    askDone: L3("Komponent tayyor va joyida", 'Компонент готов и стоит на месте', 'The component is ready and in place'),
    no: {
      empty: L3("Maydon bo'sh. Kodni yozing.", 'Поле пустое. Напиши код.', 'The field is empty. Type the code.'),
      cyr: L3("Klaviatura kirill harflarida yozyapti. Uni lotin harflariga o'tkazing.", 'Клавиатура печатает русскими буквами. Переключи её на английскую раскладку.', 'The keyboard is typing Cyrillic letters. Switch it to the English layout.'),
      lowerFn: L3("Funksiya nomi kichik harf bilan boshlandi, App ichidagi teg esa HeroCard. Nom katta harf bilan, tegdagidek bo'lsin.",
        'Имя функции начинается с маленькой буквы, а тег в App — HeroCard. Пусть имя будет с большой буквы, как в теге.',
        'The function name starts with a small letter, but the tag in App is HeroCard. Let the name start with a capital letter, like in the tag.'),
      parens: L3("Qavslar qatorda bor. Faqat nomni yozing.", 'Скобки в строке уже есть. Напиши только имя.', 'The brackets are already in the line. Type only the name.'),
      lower: L3("React kichik harfli tegni HTML tegi deb o'yladi. Komponent nomi katta harf bilan boshlanadi.",
        'React принял тег с маленькой буквы за тег HTML. Имя компонента начинается с большой буквы.',
        'React took the lowercase tag for an HTML tag. A component name starts with a capital letter.'),
      call: L3("Hechqisi yo'q! Komponentni oddiy funksiyadek chaqirmaymiz. Uni teg qilib yozamiz.",
        'Ничего страшного! Компонент не вызывают как обычную функцию. Его пишут тегом.',
        'No problem! We do not call a component like an ordinary function. We write it as a tag.'),
      noSlash: L3("Unday emas: teg yopilmay qoldi. Bitta tegni qiya chiziq bilan yopamiz.",
        'Не так: тег остался незакрытым. Одиночный тег закрываем косой чертой.',
        'Not like that: the tag was left open. We close a single tag with a slash.'),
      typo: L3("Hechqisi yo'q! Brauzer bunday nomni topmadi. Funksiya nomi bilan solishtirib ko'ring.",
        'Ничего страшного! Браузер не нашёл такого имени. Сравни с именем функции.',
        'No problem! The browser did not find this name. Compare it with the function name.'),
      noTag: L3("Unday emas: bu sahifaga oddiy matn bo'lib chiqdi. Komponentni burchakli qavsli teg qilib yozing.",
        'Не так: это вышло на страницу обычным текстом. Напиши компонент тегом в угловых скобках.',
        'Not like that: this came out on the page as plain text. Write the component as a tag in angle brackets.')
    },
    ok: L3("Barakalla! Kartochka joyida, App esa qisqa va toza.", 'Молодец! Карточка на месте, а App короткий и чистый.', 'Well done! The card is in place, and App is short and clean.'),
    hints: [
      L3("Funksiya nomiga va App ichidagi tegga qarang: ikkalasi bir xil.", 'Посмотри на имя функции и на тег в App: они одинаковые.', 'Look at the function name and the tag in App: they are the same.'),
      L3("Komponent nomi katta harf bilan boshlanadi. Tegni esa oxirida qiya chiziq bilan yopamiz.", 'Имя компонента начинается с большой буквы. А тег в конце закрываем косой чертой.', 'A component name starts with a capital letter. And we close the tag with a slash at the end.'),
      L3("Nom HeroCard. Teg ham HeroCard: burchakli qavs, nom, bo'sh joy, qiya chiziq va yopuvchi qavs.", 'Имя — HeroCard. Тег тоже HeroCard: угловая скобка, имя, пробел, косая черта и закрывающая скобка.', 'The name is HeroCard. The tag is HeroCard too: an angle bracket, the name, a space, a slash and the closing bracket.')
    ]
  },
  s4: {
    eyebrow: L3("Ko'p marta", 'Много раз', 'Many times'),
    ask: L3("Kuzating: HeroCard to'rt marta qo'yilyapti", 'Смотри: HeroCard ставится четыре раза', 'Watch: HeroCard is placed four times'),
    askDone: L3("Komponent har safar bir xil narsa chizadi", 'Компонент каждый раз рисует одно и то же', 'A component draws the same thing every time'),
    steps: [
      L3("Endi topishmoqni tekshiramiz: HeroCard tegini to'rt marta qo'yaman. Mana, to'rtta kartochka!",
        'Теперь проверим загадку: ставлю тег HeroCard четыре раза. Вот, четыре карточки!',
        'Now let us check the riddle: I place the HeroCard tag four times. Here they are, four cards!'),
      L3("Lekin qarang: to'rttasida ham Kodi! Komponent har safar bir xil narsani chizadi. Har biriga o'z ma'lumotini qanday beramiz? Buni ikki darsdan keyin props bilan o'rganamiz.",
        'Но смотри: во всех четырёх Kodi! Компонент каждый раз рисует одно и то же. Как дать каждому свои данные? Это мы узнаем через два урока с помощью props.',
        'But look: all four are Kodi! A component draws the same thing every time. How do we give each one its own data? We will learn that in two lessons with props.')
    ],
    help: [
      L3("To'rtta kartochkaga qarang: ism, kuch, rasm bir xil.", 'Посмотри на четыре карточки: имя, сила, картинка одинаковые.', 'Look at the four cards: the name, power and picture are the same.'),
      L3("Komponent qolip: u har safar bir xil kartochka chizadi.", 'Компонент — шаблон: он каждый раз рисует одинаковую карточку.', 'A component is a template: it draws the same card every time.'),
      L3("Muhr bosgandek: muhr bitta, iz esa hamma joyda bir xil.", 'Как печать: печать одна, а оттиск везде одинаковый.', 'Like a stamp: there is one stamp, and its print is the same everywhere.')
    ]
  },
  s5: {
    eyebrow: L3('Oldindan ayting', 'Угадай заранее', 'Guess first'),
    ask: L3("Sahifada nima chiqadi? Variantni tanlang", 'Что появится на странице? Выбери вариант', 'What will appear on the page? Pick an option'),
    askTwin: L3("Yana bittasi: sahifada nima chiqadi?", 'Ещё один: что появится на странице?', 'One more: what will appear on the page?'),
    askDone: L3("Uchchalasi topildi", 'Все три угаданы', 'All three guessed'),
    right: L3("To'ppa-to'g'ri! React qoidasini tushundingiz.", 'В точку! Правило React теперь тебе понятно.', 'Spot on! You understood the React rule.'),
    no: L3("Komponent nomiga va return so'ziga yana bir qarang.", 'Посмотри ещё раз на имя компонента и на слово return.', 'Look again at the component name and the word return.')
  },
  s6: {
    eyebrow: L3('Katta harf', 'Большая буква', 'Capital letter'),
    ask: L3("Kuzating: nom kichik harf bilan", 'Смотри: имя с маленькой буквы', 'Watch: the name starts with a small letter'),
    askDone: L3("Kichik harf HTML tegi, katta harf komponent", 'Маленькая буква — тег HTML, большая — компонент', 'A small letter is an HTML tag, a capital one is a component'),
    steps: [
      L3("Katta harf nimaga kerak? Komponent nomini kichik harf bilan yozib ko'raman. Kartochka o'rni bo'm-bo'sh, konsolda esa ogohlantirish.",
        'Зачем нужна большая буква? Попробую написать имя компонента с маленькой буквы. Место карточки совсем пустое, а в консоли предупреждение.',
        'Why do we need a capital letter? I will try writing the component name with a small letter. The card spot is completely empty, and there is a warning in the console.'),
      L3("React kichik harfli tegni oddiy HTML tegi deb biladi va brauzerdan shunday tegni qidiradi. Katta harf esa bu bizning komponentimiz degani.",
        'React считает тег с маленькой буквы обычным тегом HTML и ищет такой тег у браузера. А большая буква значит, что это наш компонент.',
        'React treats a lowercase tag as an ordinary HTML tag and looks for such a tag in the browser. And a capital letter means it is our component.')
    ],
    help: [
      L3("Elements oynasidagi bo'sh tegga va konsolga qarang.", 'Посмотри на пустой тег в окне Elements и на консоль.', 'Look at the empty tag in the Elements window and at the console.'),
      L3("Kichik harf bu HTML tegi, katta harf bu komponent.", 'Маленькая буква — тег HTML, большая — компонент.', 'A small letter is an HTML tag, a capital letter is a component.'),
      L3("Ismingiz katta harf bilan yoziladi-ku. Komponentlar ham o'z ismiga ega.", 'Твоё имя ведь пишется с большой буквы. У компонентов тоже есть своё имя.', 'Your name is written with a capital letter, right? Components have their own names too.')
    ]
  },
  s7: {
    eyebrow: L3("Header'ni yig'amiz", 'Собираем Header', 'Building Header'),
    say: [
      L3("Endi sayt shapkasi uchun Header komponentini yig'amiz. Bo'laklarni tartib bilan bosing, ortiqchalari ham bor.",
        'Теперь соберём компонент Header для шапки сайта. Нажимай кусочки по порядку, есть и лишние.',
        'Now let us build a Header component for the site header. Tap the pieces in order, there are extra ones too.')
    ],
    ask: L3("Header komponentini bo'laklardan yig'ing va uni App ichiga qo'ying", 'Собери компонент Header из кусочков и поставь его в App', 'Build the Header component from pieces and place it inside App'),
    askPut: L3("Endi Header'ni App ichiga qo'ying", 'Теперь поставь Header в App', 'Now place Header inside App'),
    askDone: L3("Shapka joyida", 'Шапка на месте', 'The header is in place'),
    no: {
      lower: L3("Bu nom kichik harf bilan. Komponentga katta harfli nom kerak.", 'Это имя с маленькой буквы. Компоненту нужно имя с большой буквы.', 'This name starts with a small letter. A component needs a name with a capital letter.'),
      noParens: L3("Hechqisi yo'q! Funksiya nomidan keyin dumaloq qavslar turadi.", 'Ничего страшного! После имени функции стоят круглые скобки.', 'No problem! Round brackets come after the function name.'),
      retNoParen: L3("Unday emas: return'dan keyin qavs ochilmasa, JSX keyingi qatorda qolib ketadi va funksiya hech narsa qaytarmaydi.",
        'Не так: если после return не открыть скобку, JSX останется на следующей строке, и функция ничего не вернёт.',
        'Not like that: if no bracket is opened after return, the JSX stays on the next line and the function returns nothing.'),
      order: L3("Bu bo'lak keyinroq keladi. Tepadan pastga, qator bo'yicha yig'amiz.", 'Этот кусочек идёт позже. Собираем сверху вниз, строка за строкой.', 'This piece comes later. We build from top to bottom, line by line.')
    },
    ok: L3("Juda zo'r! Sayt tepasida endi o'z Header komponentimiz turibdi.", 'Отлично! Вверху сайта теперь стоит наш собственный компонент Header.', 'Great! Our very own Header component now stands at the top of the site.'),
    hints: [
      L3("Har qanday funksiya function so'zidan boshlanadi.", 'Любая функция начинается со слова function.', 'Every function starts with the word function.'),
      L3("Keyin nom, qavslar va jingalak qavs. Ichida return va JSX.", 'Потом имя, скобки и фигурная скобка. Внутри return и JSX.', 'Then the name, brackets and a curly brace. Inside are return and JSX.'),
      L3("Tartib: function, Header, qavslar, jingalak qavs, return, JSX, yopuvchi qavs, jingalak qavs.", 'Порядок: function, Header, скобки, фигурная скобка, return, JSX, закрывающая скобка, фигурная скобка.', 'The order: function, Header, brackets, curly brace, return, JSX, closing bracket, curly brace.')
    ]
  },
  s8: {
    eyebrow: L3('Topib tuzating', 'Найди и почини', 'Find and fix'),
    ask: L3("Buzilgan qatorni bosing va tuzating", 'Нажми на сломанную строку и почини её', 'Tap the broken line and fix it'),
    askFix: L3("To'g'ri variantni tanlang", 'Выбери верный вариант', 'Pick the right option'),
    askDone: L3("Uchchala joy tuzatildi", 'Все три ошибки исправлены', 'All three bugs are fixed'),
    no: {
      below: L3("Bu qator yaxshi. Boshqasini qarang.", 'Эта строка в порядке. Посмотри другую.', 'This line is fine. Look at another one.'),
      fix: L3("Hechqisi yo'q! Bu variant ham ishlamaydi. Sahifaga qarang va boshqasini tanlang.", 'Ничего страшного! Этот вариант тоже не работает. Посмотри на страницу и выбери другой.', 'No problem! This option does not work either. Look at the page and pick another one.')
    },
    why: [
      L3("Kichik harfli footer bu HTML'ning o'z tegi. React bo'sh footer tegini chizdi, bizning funksiyamizni esa chaqirmadi.",
        'footer с маленькой буквы — собственный тег HTML. React нарисовал пустой тег footer, а нашу функцию не вызвал.',
        'A lowercase footer is HTML\'s own tag. React drew an empty footer tag and did not call our function.')
    ],
    ok: L3("Barakalla! Bu ham tuzaldi.", 'Молодец! И это исправлено.', 'Well done! This one is fixed too.'),
    hints: [
      L3("Sahifaga qarang: nima chiqmay qoldi yoki nima buzildi?", 'Посмотри на страницу: что не появилось или что сломалось?', 'Look at the page: what did not appear or what broke?'),
      L3("Komponent nomini, teg yopilishini va return so'zini tekshiring.", 'Проверь имя компонента, закрытие тега и слово return.', 'Check the component name, how the tag is closed and the word return.')
    ],
    last: [
      L3("Kichik harfli footer qatorini bosing va ikkala joyni katta harfli qiladigan variantni tanlang.", 'Нажми строку с footer с маленькой буквы и выбери вариант, где в обоих местах большая буква.', 'Tap the line with the lowercase footer and pick the option with a capital letter in both places.'),
      L3("Yopilmagan HeroCard tegini bosing va qiya chiziqli variantni tanlang.", 'Нажми незакрытый тег HeroCard и выбери вариант с косой чертой.', 'Tap the unclosed HeroCard tag and pick the option with a slash.'),
      L3("Qavs yolg'iz turgan qatorni bosing: u yerda return so'zi tushib qolgan.", 'Нажми строку, где скобка стоит одна: там пропало слово return.', 'Tap the line where the bracket stands alone: the word return is missing there.')
    ]
  },
  s9: {
    eyebrow: L3("O'z komponentingiz", 'Свой компонент', 'Your own component'),
    say: [
      L3("Endi o'z komponentingizni yasang! Topshiriqni tanlang, funksiyani yozing va uni App ichiga ikki marta qo'ying.",
        'Теперь сделай свой компонент! Выбери задание, напиши функцию и поставь её в App два раза.',
        'Now make your own component! Pick a task, write the function and place it inside App twice.')
    ],
    ask: L3("Komponent yozing va uni sahifaga ikki marta qo'ying", 'Напиши компонент и поставь его на страницу два раза', 'Write a component and place it on the page twice'),
    askDone: L3("Komponent ikki joyda ishlayapti", 'Компонент работает в двух местах', 'The component works in two places'),
    cards: {
      Footer: [L3("Pastki qism", 'Подвал', 'Footer'), L3("Sahifa pastidagi yozuv", 'Надпись внизу страницы', 'A line at the bottom of the page')],
      Badge: [L3("Belgi", 'Значок', 'Badge'), L3("«Yangi!» degan kichik belgi", 'Маленький значок «Новое!»', 'A small «New!» badge')],
      Banner: [L3("Banner", 'Баннер', 'Banner'), L3("Katta yozuv", 'Большая надпись', 'A big title')]
    },
    phName: L3('nom', 'имя', 'name'),
    phJsx: L3('JSX', 'JSX', 'JSX'),
    phTag: L3('teg', 'тег', 'tag'),
    checks: [
      L3("Nom katta harf bilan", 'Имя с большой буквы', 'Name starts with a capital'),
      L3("JSX to'g'ri", 'JSX без ошибок', 'JSX has no errors'),
      L3("App ichida turibdi", 'Стоит в App', 'Placed inside App'),
      L3("Sahifada 2 marta", 'На странице 2 раза', 'Twice on the page')
    ],
    no: {
      empty: L3("Hamma maydonlarni to'ldiring: nom, JSX va App ichidagi ikki joy.", 'Заполни все поля: имя, JSX и два места в App.', 'Fill in all the fields: the name, the JSX and the two places in App.'),
      cyr: L3("Klaviatura kirill harflarida yozyapti. Uni lotin harflariga o'tkazing.", 'Клавиатура печатает русскими буквами. Переключи её на английскую раскладку.', 'The keyboard is typing Cyrillic letters. Switch it to the English layout.'),
      lower: L3("Komponent nomi kichik harf bilan boshlanibdi.", 'Имя компонента начинается с маленькой буквы.', 'The component name starts with a small letter.'),
      noReturn: L3("Hechqisi yo'q! Funksiya hech narsa qaytarmayapti. return so'zini qo'shing.", 'Ничего страшного! Функция ничего не возвращает. Добавь слово return.', 'No problem! The function returns nothing. Add the word return.'),
      jsx: L3("Unday emas: JSX'da bir joy buzilgan. Plashka yoki konsolga qarang: teg yopilganmi, className to'g'rimi, ota teg bittami?",
        'Не так: в JSX ошибка. Посмотри на плашку или в консоль: закрыт ли тег, верно ли className, один ли родительский тег?',
        'Not like that: there is a mistake in the JSX. Look at the error box or the console: is the tag closed, is className right, is there one parent tag?'),
      typo: L3("Hechqisi yo'q! Brauzer bunday nomni topmadi. App ichidagi teg funksiya nomi bilan bir xil bo'lsin.", 'Ничего страшного! Браузер не нашёл такого имени. Пусть тег в App совпадает с именем функции.', 'No problem! The browser did not find this name. Let the tag in App match the function name.'),
      once: L3("Unday emas: komponent sahifada faqat bir marta turibdi. Yana bittasini qo'ying.", 'Не так: компонент стоит на странице только один раз. Поставь ещё один.', 'Not like that: the component is on the page only once. Place one more.')
    },
    ok: L3("Ajoyib! Sizning komponentingiz ikki joyda ishlayapti.", 'Здорово! Твой компонент работает в двух местах.', 'Awesome! Your component works in two places.'),
    hints: [
      L3("Kartochkadagi topshiriqqa qarang: komponent nima chizadi?", 'Посмотри на задание на карточке: что рисует компонент?', 'Look at the task on the card: what does the component draw?'),
      L3("Nom katta harf bilan, JSX bitta teg, App ichida esa ikkita bir xil teg.", 'Имя с большой буквы, JSX — один тег, а в App — два одинаковых тега.', 'A name with a capital letter, the JSX is one tag, and in App there are two identical tags.'),
      L3("Pastdagi namunaga qarang va uni o'zingizcha yozing.", 'Посмотри на образец ниже и напиши по-своему.', 'Look at the example below and write it your own way.')
    ]
  },
  e1: {
    eyebrow: L3('Xulosa', 'Итог', 'Summary'),
    ask: L3("Komponent: funksiya, katta harf, teg", 'Компонент: функция, большая буква, тег', 'A component: a function, a capital letter, a tag'),
    say: [
      L3("Esingizdami, bitta komponent har xil kartochka chizadi degandim? Adashibman! Komponent har safar bir xil narsa chizadi. Har xil ma'lumotni props beradi.",
        'Помнишь, я говорил, что один компонент нарисует разные карточки? Я ошибся! Компонент каждый раз рисует одно и то же. Разные данные даёт props.',
        'Remember I said one component would draw different cards? I was wrong! A component draws the same thing every time. Different data comes from props.'),
      L3("Bugun bildik: komponent bu JSX qaytaradigan funksiya. Nomi katta harf bilan, sahifaga esa teg qilib qo'yiladi. Komponentlar bir-birining ichida yashaydi.",
        'Сегодня мы узнали: компонент — это функция, которая возвращает JSX. Его имя с большой буквы, а на страницу его ставят тегом. Компоненты живут друг внутри друга.',
        'Today we learned: a component is a function that returns JSX. Its name starts with a capital letter, and it is placed on the page as a tag. Components live inside each other.'),
      L3("App.jsx fayli yana uzunlashyapti. Har bir komponentni o'z fayliga ko'chirsak-chi? Keyingi darsda import va export bilan shuni qilamiz!",
        'Файл App.jsx снова становится длинным. А что если перенести каждый компонент в свой файл? На следующем уроке сделаем это с помощью import и export!',
        'The App.jsx file is getting long again. What if we move each component into its own file? In the next lesson we will do that with import and export!')
    ],
    roles: {
      fn: L3('funksiya', 'функция', 'function'),
      cap: L3('katta harf', 'большая буква', 'capital letter'),
      tag: L3('<Teg />', '<Тег />', '<Tag />'),
      nest: L3("ichma-ich", 'вложенность', 'nesting')
    }
  }
};
