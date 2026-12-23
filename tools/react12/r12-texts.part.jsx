// Тексты Урока 12 курса React «События». Узбекский — дословно из docs/resheniya-react/urok-12.md (раздел 3), русский и английский —
// тем же смыслом. Сверх решения (печатное и подсказки): eyebrow, askWait, askDone, ask показов, askTwin, подписи частей onClick S2,
// метки полосы времени S4, подписи вариантов S5, подписи стрелки S6, причины полей s3.no.caseOn / otherEv / whole / typo / braces /
// syntax / other / empty / cyr, s7.no.item / bare / noArrow / quoted / braces / syntax / typo / empty / cyr, s8.askFix / no.fix / hints /
// last, s9.no.empty / cyr / swap / noCall / otherName / silent1 / bare / quoted / syntax / typo, чек-лист S9, плашки итога; подсказки
// S3, S7, S8, S9. Отступление: s3.ok — «yozuv ikki marta chiqdi» вместо «ikki qator» (Chrome склеивает одинаковые строки в одну
// со счётчиком 2).
const C = {
  s1: {
    eyebrow: L3("Tugma ishlasin", 'Пусть кнопка работает', 'Make the button work'),
    say: [
      L3("Do'kon tugmasi chiroyli, endi uni ishlatamiz. buy funksiyasini yozdim: u konsolga sotib olindi deb yozadi. Tugmaga onClick bilan berdim.",
        'Кнопка лавки красивая, теперь заставим её работать. Я написал функцию buy: она пишет в консоль «куплен». Дал её кнопке через onClick.',
        'The shop button looks nice, now let us make it work. I wrote the buy function: it writes «bought» to the console. I gave it to the button with onClick.'),
      L3("Menga shunday tuyuladi: funksiyani qavslar bilan chaqirdim, demak, tugma bosilganda ishlaydi. Qani, «Saqlash»ni bosing, keyin tugmani ham bosib ko'ring.",
        'Мне кажется так: я вызвал функцию со скобками, значит, она сработает, когда нажмут кнопку. Ну-ка, нажми «Сохранить», а потом нажми и кнопку.',
        'Here is what I think: I called the function with parentheses, so it will run when the button is clicked. Come on, press «Save», and then click the button too.'),
      L3("G'alati! Hech kim bosmasidan konsolda yozuv chiqdi. Tugmani bossak esa hech narsa bo'lmayapti. Nimaga shunday? Dars davomida topamiz.",
        'Странно! Никто не нажимал, а в консоли появилась запись. А когда жмём кнопку, ничего не происходит. Почему так? Разберёмся по ходу урока.',
        'Strange! Nobody clicked, yet an entry appeared in the console. And when we click the button, nothing happens. Why is that? We will find out during the lesson.')
    ],
    askWait: L3("Kuzating: Kodi tugmaga funksiya beryapti", 'Смотри: Коди даёт кнопке функцию', 'Watch: Kodi is giving the button a function'),
    ask: L3("«Saqlash»ni bosing, keyin «Sotib olish» tugmasini bosing", 'Нажми «Сохранить», потом нажми кнопку «Купить»', 'Press «Save», then click the «Buy» button'),
    askDone: L3("Topishmoq: qavsli buy tugma bosilganda ishlaydimi?", 'Загадка: buy со скобками сработает при нажатии?', 'Riddle: does buy with parentheses run on a click?')
  },
  s2: {
    eyebrow: L3("onClick", 'onClick', 'onClick'),
    say: [
      L3("React'da hodisa JSX'ning o'zida yoziladi: onClick, ya'ni bosilganda degani. Click so'zi katta harf bilan boshlanadi.",
        'В React событие пишется прямо в JSX: onClick, то есть «при нажатии». Слово Click начинается с большой буквы.',
        'In React an event is written right in JSX: onClick, that is, «on a click». The word Click starts with a capital letter.'),
      L3("Jingalak qavs ichiga funksiya nomini qavssiz yozamiz. Kuzatib turing: har bosishda konsolda yangi qator chiqyapti.",
        'Внутри фигурных скобок пишем имя функции без скобок. Следи: при каждом нажатии в консоли новая строка.',
        'Inside the curly braces we write the function name without parentheses. Watch: every click adds a new line to the console.')
    ],
    help: [
      L3("onClick atributiga va konsoldagi qatorlarga qarang.", 'Смотри на атрибут onClick и на строки в консоли.', 'Look at the onClick attribute and at the lines in the console.'),
      L3("onClick atributiga funksiya beriladi, React uni har bosishda chaqiradi.", 'Атрибуту onClick передают функцию, и React вызывает её при каждом нажатии.', 'The onClick attribute gets a function, and React calls it on every click.'),
      L3("Eshik qo'ng'irog'iga o'xshaydi: tugmani bosganingizda jiringlaydi.", 'Это как дверной звонок: нажал кнопку, и он зазвенел.', 'It is like a doorbell: you press the button, and it rings.')
    ],
    ask: L3("Kuzating: tugma bosilyapti", 'Смотри: кнопку нажимают', 'Watch: the button is being clicked'),
    askDone: L3("onClick'ga funksiya nomi qavssiz beriladi", 'onClick получает имя функции без скобок', 'onClick gets the function name without parentheses'),
    part: {
      on: L3("boshlanishi", 'начало', 'start'),
      click: L3("katta C", 'большая C', 'capital C'),
      fn: L3("funksiya nomi", 'имя функции', 'function name')
    },
    more: L3("Boshqa hodisalar ham bor:", 'Есть и другие события:', 'There are other events too:')
  },
  s3: {
    eyebrow: L3("Bosish hodisasi", 'Событие нажатия', 'The click event'),
    ask: [
      L3("Tugmaga bosish hodisasini bering: atribut nomini yozing", 'Дай кнопке событие нажатия: напиши имя атрибута', 'Give the button a click event: write the attribute name'),
      L3("Endi bosilganda ishlaydigan funksiyani bering", 'Теперь передай функцию, которая сработает при нажатии', 'Now pass the function that runs on a click')
    ],
    askDone: L3("Tugma bosilganda ishlayapti", 'Кнопка работает при нажатии', 'The button works when clicked'),
    hints: [
      [L3("Hodisa nomi qaysi so'z bilan boshlanadi?", 'С какого слова начинается имя события?', 'Which word does the event name start with?'),
        L3("on, keyin Click: ikkinchi so'z katta harf bilan.", 'on, потом Click: второе слово с большой буквы.', 'on, then Click: the second word starts with a capital letter.'),
        L3("Atribut nomi: onClick. Shuni yozing.", 'Имя атрибута: onClick. Напиши его.', 'The attribute name: onClick. Write it.')],
      [L3("Tugma bosilganda qaysi funksiya ishlashi kerak?", 'Какая функция должна работать при нажатии?', 'Which function should run on a click?'),
        L3("Funksiya nomini qavssiz yozing.", 'Напиши имя функции без скобок.', 'Write the function name without parentheses.'),
        L3("Funksiya nomi: buy. Uni qavssiz yozing.", 'Имя функции: buy. Пиши его без скобок.', 'The function name: buy. Write it without parentheses.')]
    ],
    no: {
      lower: L3("React'da hodisa nomidagi ikkinchi so'z katta harf bilan yoziladi. Konsol ham shuni so'rayapti.",
        'В React второе слово в имени события пишется с большой буквы. Консоль тоже об этом просит.',
        'In React the second word of an event name starts with a capital letter. The console asks for it too.'),
      click: L3("Hechqisi yo'q! Hodisa nomi on so'zi bilan boshlanadi.", 'Ничего страшного! Имя события начинается со слова on.', 'No problem! The event name starts with the word on.'),
      ael: L3("Unday emas: JSX'da addEventListener kerak emas, hodisa atribut bo'lib yoziladi.", 'Не так: в JSX addEventListener не нужен, событие пишется атрибутом.', 'Not like that: JSX does not need addEventListener, the event is written as an attribute.'),
      called: L3("Qavslar bilan funksiya darrov, sahifa chizilayotganda ishlab ketdi. Faqat nomini yozing.",
        'Со скобками функция сработала сразу, пока страница рисовалась. Напиши только имя.',
        'With parentheses the function ran right away, while the page was being drawn. Write only the name.'),
      quoted: L3("Hechqisi yo'q! Qo'shtirnoq ichida bu matn, React esa funksiyani kutyapti.", 'Ничего страшного! В кавычках это текст, а React ждёт функцию.', 'No problem! In quotes it is text, and React expects a function.'),
      caseOn: L3("on kichik harflar bilan, Click esa katta harf bilan yoziladi.", 'on пишется маленькими буквами, а Click с большой буквы.', 'on is written in small letters, and Click starts with a capital letter.'),
      otherEv: L3("Bu boshqa hodisa. Bizga bosilganda ishlaydigani kerak.", 'Это другое событие. Нам нужно то, что работает при нажатии.', 'That is a different event. We need the one that works on a click.'),
      whole: L3("Qolgani allaqachon yozilgan. Faqat atribut nomini yozing.", 'Остальное уже написано. Напиши только имя атрибута.', 'The rest is already written. Write only the attribute name.'),
      typo: L3("Hechqisi yo'q! Bunday funksiya yo'q, sahifa oppoq bo'lib qoldi. Nomini tekshiring.", 'Ничего страшного! Такой функции нет, страница стала белой. Проверь имя.', 'No problem! There is no such function, and the page went white. Check the name.'),
      braces: L3("Jingalak qavslar allaqachon bor. Ichiga faqat funksiya nomini yozing.", 'Фигурные скобки уже есть. Внутри напиши только имя функции.', 'The curly braces are already there. Write only the function name inside.'),
      syntax: L3("Kodda xato bor: Vite plashkasiga qarang.", 'В коде ошибка: посмотри на плашку Vite.', 'There is a mistake in the code: look at the Vite overlay.'),
      other: L3("Unday emas: tugma bosilganda konsolda yozuv chiqmadi.", 'Не так: при нажатии в консоли ничего не появилось.', 'Not like that: nothing appeared in the console on a click.'),
      empty: L3("Oldin yozing, keyin tekshiramiz.", 'Сначала напиши, потом проверим.', 'Write first, then we will check.'),
      cyr: L3("Kodda faqat lotin harflari ishlaydi. Klaviaturani inglizchaga o'tkazing.", 'В коде работают только латинские буквы. Переключи клавиатуру на английский.', 'Only Latin letters work in code. Switch the keyboard to English.')
    },
    ok: L3("Barakalla! Ikki marta bosildi, konsolda yozuv ikki marta chiqdi.", 'Молодец! Два нажатия, и запись в консоли вышла дважды.', 'Well done! Two clicks, and the console entry came out twice.'),
    ph: L3("atribut", 'атрибут', 'attribute'),
    ph2: L3("funksiya", 'функция', 'function')
  },
  s4: {
    eyebrow: L3("Qavslar siri", 'Секрет скобок', 'The secret of the parentheses'),
    say: [
      L3("Endi topishmoq. Qavslar bor joyda funksiya shu zahoti ishlaydi, React sahifani chizayotgan paytda. U hech narsa qaytarmaydi, onClick esa bo'sh qoladi.",
        'Теперь загадка. Где есть скобки, функция срабатывает тут же, пока React рисует страницу. Она ничего не возвращает, и onClick остаётся пустым.',
        'Now the riddle. Where there are parentheses, the function runs at once, while React is drawing the page. It returns nothing, and onClick stays empty.'),
      L3("Qavssiz nom bersak, React funksiyani eslab qoladi va bosilgandagina chaqiradi. JavaScript'dagi addEventListener ham shunday edi.",
        'Если дать имя без скобок, React запоминает функцию и вызывает её только при нажатии. Так же было с addEventListener в JavaScript.',
        'If we give the name without parentheses, React remembers the function and calls it only on a click. It was the same with addEventListener in JavaScript.'),
      L3("Yana bir sir: React yozuvni ikki marta chiqardi. Ishlab chiqish rejimida u komponentni ikki marta chizib tekshiradi. Batafsil keyinroq.",
        'И ещё секрет: React вывел запись дважды. В режиме разработки он рисует компонент два раза для проверки. Подробнее — позже.',
        'One more secret: React printed the entry twice. In development mode it draws a component twice to check it. More on that later.')
    ],
    help: [
      L3("Vaqt chizig'iga qarang: qavsli funksiya chizish paytida ishladi.", 'Смотри на полосу времени: функция со скобками сработала во время рисования.', 'Look at the timeline: the function with parentheses ran while drawing.'),
      L3("Qavs funksiyani hozir ishga tushiradi. Qavssiz nom esa uni faqat bosilganda ishga tushirishni aytadi.", 'Скобки запускают функцию сейчас. А имя без скобок говорит запустить её только при нажатии.', 'Parentheses start the function now. A name without them says to start it only on a click.'),
      L3("Do'stingizga «qo'ng'iroq qilsam, kel» deysiz. Qavs qo'ysangiz, u darrov kelib qoladi.", 'Ты говоришь другу: «приходи, когда я позвоню». Поставишь скобки, и он придёт сразу.', 'You tell a friend: «come when I call». Add parentheses, and they come right away.')
    ],
    ask: L3("Kuzating: funksiya qachon ishlayapti?", 'Смотри: когда срабатывает функция?', 'Watch: when does the function run?'),
    askDone: L3("Qavs bilan darrov ishlaydi, qavssiz esa bosilganda", 'Со скобками срабатывает сразу, без скобок при нажатии', 'With parentheses it runs at once, without them on a click'),
    t: {
      draw: L3("Sahifa chizilganda", 'Когда рисуется страница', 'While the page is drawn'),
      click: L3("Bosilganda", 'При нажатии', 'On a click'),
      called: L3("buy() darrov ishladi", 'buy() сработала сразу', 'buy() ran right away'),
      undef: L3("onClick bo'sh qoldi", 'onClick остался пустым', 'onClick stayed empty'),
      silent: L3("hech narsa", 'ничего', 'nothing'),
      kept: L3("React buy'ni eslab qoldi", 'React запомнил buy', 'React remembered buy'),
      runs: L3("buy ishladi", 'buy сработала', 'buy ran'),
      twice: L3("2 marta chizildi", 'нарисовано 2 раза', 'drawn 2 times')
    }
  },
  s5: {
    eyebrow: L3("Nechta yozuv?", 'Сколько записей?', 'How many entries?'),
    ask: L3("Sahifa ochilib, tugma ikki marta bosilgandan keyin konsolda «Sotib olindi!» yozuvi necha marta chiqadi?",
      'Страница открылась, кнопку нажали два раза. Сколько раз в консоли выйдет «Куплено!»?',
      'The page opened and the button was clicked twice. How many times will «Bought!» appear in the console?'),
    askTwin: L3("Yana bittasi: bu kodda-chi?", 'Ещё один: а в этом коде?', 'One more: and in this code?'),
    askDone: L3("Qavs va hodisa nomi hammasini hal qiladi", 'Скобки и имя события решают всё', 'Parentheses and the event name decide everything'),
    right: L3("To'ppa-to'g'ri! Qavslarning sirini bilasiz.", 'В точку! Ты знаешь секрет скобок.', 'Spot on! You know the secret of the parentheses.'),
    no: L3("Funksiya nomidan keyin qavs bormi? Hodisa nomi to'g'rimi?", 'После имени функции есть скобки? Имя события правильное?', 'Are there parentheses after the function name? Is the event name right?'),
    load: L3("Ochilganda", 'При открытии', 'On open'),
    clicks: L3("2 bosishda", 'За 2 нажатия', 'In 2 clicks')
  },
  s6: {
    eyebrow: L3("Strelkali funksiya", 'Стрелочная функция', 'Arrow function'),
    say: [
      L3("Do'konda uchta narsa bor: qilich, qalqon va kalit. buy funksiyasiga nima sotib olinganini aytish kerak. Lekin qavs bilan yozsam, yana darrov ishlab ketadi.",
        'В лавке три вещи: меч, щит и ключ. Функции buy нужно сказать, что купили. Но если написать со скобками, она снова сработает сразу.',
        'The shop has three items: a sword, a shield and a key. The buy function needs to know what was bought. But if I write it with parentheses, it runs right away again.'),
      L3("Yechim: chaqiruvni boshqa funksiyaga o'raymiz. JavaScript'da buni qisqa yozish mumkin: bo'sh qavs, strelka va bajariladigan ish. Bu strelkali funksiya deyiladi.",
        'Решение: обернём вызов в другую функцию. В JavaScript это можно записать коротко: пустые скобки, стрелка и то, что выполнить. Это называется стрелочная функция.',
        'The solution: we wrap the call in another function. In JavaScript you can write it short: empty parentheses, an arrow and the work to do. This is called an arrow function.'),
      L3("Endi har bir tugma o'z narsasini beradi. Qilichni bosdik: qilich sotib olindi. Qalqonni bosdik: qalqon sotib olindi.",
        'Теперь каждая кнопка передаёт свою вещь. Нажали меч: «меч куплен». Нажали щит: «щит куплен».',
        'Now each button passes its own item. We clicked the sword: «sword bought». We clicked the shield: «shield bought».')
    ],
    help: [
      L3("Bo'sh qavsga, strelkaga va undan keyingi chaqiruvga qarang.", 'Смотри на пустые скобки, на стрелку и на вызов после неё.', 'Look at the empty parentheses, the arrow and the call after it.'),
      L3("Strelkali funksiya bosilganda ishlaydi va ichidagi buy'ni kerakli narsa bilan chaqiradi.", 'Стрелочная функция срабатывает при нажатии и вызывает внутри buy с нужной вещью.', 'The arrow function runs on a click and calls buy inside with the right item.'),
      L3("Do'konda «qilichni bering» deb aniq aytgandek.", 'Как в лавке сказать точно: «дайте мне меч».', 'Like saying exactly in a shop: «give me the sword».')
    ],
    ask: L3("Kuzating: Kodi tugmalarga narsa beryapti", 'Смотри: Коди передаёт кнопкам вещь', 'Watch: Kodi is passing an item to the buttons'),
    askDone: L3("Strelka chaqiruvni bosishgacha saqlab turadi", 'Стрелка откладывает вызов до нажатия', 'The arrow holds the call until the click'),
    lab: {
      par: L3("parametr yo'q", 'параметров нет', 'no parameters'),
      arrow: L3("strelka", 'стрелка', 'arrow'),
      body: L3("nima bajariladi", 'что выполнить', 'what to run')
    }
  },
  s7: {
    eyebrow: L3("Qalqon va kalit", 'Щит и ключ', 'Shield and key'),
    ask: [
      L3("Qalqon tugmasiga strelkali funksiya yozing: u qalqonni sotib olsin", 'Напиши кнопке щита стрелочную функцию: пусть она покупает щит', 'Write an arrow function for the shield button: let it buy the shield'),
      L3("Endi kalit tugmasiga onClick qiymatini butunlay o'zingiz yozing", 'Теперь кнопке ключа напиши значение onClick целиком сам', 'Now write the whole onClick value for the key button yourself')
    ],
    askDone: L3("Har bir tugma o'z narsasini beradi", 'Каждая кнопка передаёт свою вещь', 'Each button passes its own item'),
    hints: [
      [L3("Qilich tugmasiga qarang: u qanday yozilgan?", 'Посмотри на кнопку меча: как она записана?', 'Look at the sword button: how is it written?'),
        L3("Bo'sh qavs, strelka, keyin buy chaqiruvi: qavs ichida narsa nomi.", 'Пустые скобки, стрелка, потом вызов buy: в скобках имя вещи.', 'Empty parentheses, an arrow, then the buy call: the item name in the parentheses.'),
        L3("Pastdagi namunaga qarang va shunday yozing.", 'Посмотри на образец внизу и напиши так же.', 'Look at the sample below and write it the same way.')],
      [L3("Kalit tugmasi ham qalqon tugmasiga o'xshaydi.", 'Кнопка ключа похожа на кнопку щита.', 'The key button is like the shield button.'),
        L3("Faqat qavs ichidagi narsa nomi boshqa: kalit.", 'Другое только имя вещи в скобках: ключ.', 'Only the item name in the parentheses is different: key.'),
        L3("Pastdagi namunaga qarang va shunday yozing.", 'Посмотри на образец внизу и напиши так же.', 'Look at the sample below and write it the same way.')]
    ],
    no: {
      called: L3("Funksiya sahifa ochilishi bilan ishlab ketdi. Uni strelkali funksiyaga o'rang.", 'Функция сработала, как только открылась страница. Оберни её в стрелочную функцию.', 'The function ran as soon as the page opened. Wrap it in an arrow function.'),
      noParens: L3("Hechqisi yo'q! Strelkadan oldin bo'sh qavslar turadi.", 'Ничего страшного! Перед стрелкой стоят пустые скобки.', 'No problem! Empty parentheses go before the arrow.'),
      gt: L3("Unday emas: strelka teng belgisi va katta belgisidan iborat.", 'Не так: стрелка состоит из знака равно и знака больше.', 'Not like that: the arrow is made of an equals sign and a greater-than sign.'),
      noArg: L3("buy funksiyasiga narsa nomi berilmadi, konsolda undefined chiqdi.", 'Функции buy не передали имя вещи, в консоли вышло undefined.', 'The buy function did not get the item name, so the console shows undefined.'),
      ref: L3("Hechqisi yo'q! Strelkadan keyin funksiya nomi bor, lekin u chaqirilmagan. Qavs ichida narsa nomini yozing.", 'Ничего страшного! После стрелки есть имя функции, но её не вызвали. В скобках напиши имя вещи.', 'No problem! After the arrow there is the function name, but it is not called. Write the item name in parentheses.'),
      item: L3("Qavs ichida aynan shu tugmaning narsasi bo'lsin.", 'В скобках должна быть вещь именно этой кнопки.', 'The parentheses need the item of this very button.'),
      bare: L3("Hechqisi yo'q! Narsa nomi matn: uni qo'shtirnoq ichida yozing.", 'Ничего страшного! Имя вещи это текст: напиши его в кавычках.', 'No problem! The item name is text: write it in quotes.'),
      noArrow: L3("buy'ga narsa o'rniga hodisa keldi. Strelkali funksiya yozing.", 'В buy пришло событие, а не вещь. Напиши стрелочную функцию.', 'buy got the event instead of the item. Write an arrow function.'),
      notEmpty: L3("Strelkadan oldingi qavslar bo'sh qoladi, narsa nomi esa buy'ning qavsiga yoziladi.", 'Скобки перед стрелкой остаются пустыми, а имя вещи пишется в скобках buy.', 'The parentheses before the arrow stay empty, and the item name goes in the parentheses of buy.'),
      typoFn: L3("Hechqisi yo'q! Bunday nomli funksiya yo'q, konsolda xato chiqdi. Nomini tekshiring.", 'Ничего страшного! Функции с таким именем нет, в консоли ошибка. Проверь имя.', 'No problem! There is no function with that name, and the console shows an error. Check the name.'),
      quoted: L3("Hechqisi yo'q! Qo'shtirnoq ichida bu matn, React esa funksiyani kutyapti.", 'Ничего страшного! В кавычках это текст, а React ждёт функцию.', 'No problem! In quotes it is text, and React expects a function.'),
      braces: L3("Jingalak qavslar allaqachon bor. Ichiga faqat strelkali funksiyani yozing.", 'Фигурные скобки уже есть. Внутри напиши только стрелочную функцию.', 'The curly braces are already there. Write only the arrow function inside.'),
      syntax: L3("Kodda xato bor: Vite plashkasiga qarang.", 'В коде ошибка: посмотри на плашку Vite.', 'There is a mistake in the code: look at the Vite overlay.'),
      typo: L3("Hechqisi yo'q! Bunday funksiya yo'q, sahifa oppoq bo'lib qoldi. Nomini tekshiring.", 'Ничего страшного! Такой функции нет, страница стала белой. Проверь имя.', 'No problem! There is no such function, and the page went white. Check the name.'),
      empty: L3("Oldin yozing, keyin tekshiramiz.", 'Сначала напиши, потом проверим.', 'Write first, then we will check.'),
      cyr: L3("Kodda faqat lotin harflari ishlaydi. Klaviaturani inglizchaga o'tkazing.", 'В коде работают только латинские буквы. Переключи клавиатуру на английский.', 'Only Latin letters work in code. Switch the keyboard to English.')
    },
    ok: L3("Barakalla! Har bir tugma o'z narsasini sotib oldi.", 'Молодец! Каждая кнопка купила свою вещь.', 'Well done! Each button bought its own item.'),
    ph: L3("() => ...", '() => ...', '() => ...')
  },
  s8: {
    eyebrow: L3("Buzilgan tugmalar", 'Сломанные кнопки', 'Broken buttons'),
    ask: L3("Buzilgan qatorni bosing va tuzating", 'Нажми сломанную строку и исправь её', 'Press the broken line and fix it'),
    askFix: L3("Endi to'g'ri qatorni tanlang", 'Теперь выбери правильную строку', 'Now pick the right line'),
    askDone: L3("Uchala tugma ham ishlayapti", 'Все три кнопки работают', 'All three buttons work'),
    hints: [
      L3("Konsolga qarang: sahifa ochilganda yoki bosilganda nima chiqdi?", 'Посмотри в консоль: что вышло при открытии или при нажатии?', 'Look at the console: what came out on open or on a click?'),
      L3("onClick qatorini toping: unga nima berilgan?", 'Найди строку с onClick: что ей передано?', 'Find the onClick line: what is passed to it?')
    ],
    last: [
      L3("Qavs funksiyani darrov ishlatyapti: onClick qatorini bosing.", 'Скобки запускают функцию сразу: нажми строку с onClick.', 'The parentheses run the function right away: press the onClick line.'),
      L3("Kalit tugmasida strelkadan keyin chaqiruv yo'q: shu qatorni bosing.", 'У кнопки ключа после стрелки нет вызова: нажми эту строку.', 'The key button has no call after the arrow: press that line.'),
      L3("Qo'shtirnoq ichida funksiya emas, matn turibdi: onClick qatorini bosing.", 'В кавычках стоит текст, а не функция: нажми строку с onClick.', 'There is text in the quotes, not a function: press the onClick line.')
    ],
    no: {
      below: L3("Bu qator yaxshi. Boshqasini qarang.", 'Эта строка в порядке. Посмотри другую.', 'This line is fine. Look at another one.'),
      fix: L3("Bu ham ishlamadi. Konsolga qarang.", 'Это тоже не работает. Посмотри в консоль.', 'This does not work either. Look at the console.')
    },
    ok: L3("Barakalla! Tugma endi to'g'ri ishlayapti.", 'Молодец! Кнопка теперь работает правильно.', 'Well done! The button works correctly now.')
  },
  s9: {
    eyebrow: L3("O'z tugmalaringiz", 'Твои кнопки', 'Your buttons'),
    say: [
      L3("Endi o'z tugmalaringizni yozing! Birinchisi hello funksiyasini nomi bilan chaqirsin. Ikkinchisi greet funksiyasiga Kodi ismini strelka orqali bersin.",
        'Теперь напиши свои кнопки! Первая пусть вызывает функцию hello по имени. Вторая пусть передаёт функции greet имя Kodi через стрелку.',
        'Now write your own buttons! Let the first call the hello function by its name. Let the second pass the name Kodi to the greet function with an arrow.')
    ],
    ask: L3("Ikkala tugmaga onClick qiymatini yozing", 'Напиши значение onClick для обеих кнопок', 'Write the onClick value for both buttons'),
    askDone: L3("Ikkala tugma ham bosilganda ishlaydi", 'Обе кнопки работают при нажатии', 'Both buttons work on a click'),
    hints: [
      L3("Birinchi tugmaga funksiya nomini qavssiz yozing.", 'Первой кнопке напиши имя функции без скобок.', 'For the first button, write the function name without parentheses.'),
      L3("Ikkinchisiga strelkali funksiya: ichida greet chaqiruvi va Kodi ismi.", 'Второй нужна стрелочная функция: внутри вызов greet и имя Kodi.', 'The second needs an arrow function: inside, the greet call and the name Kodi.'),
      L3("Pastdagi namunaga qarang.", 'Посмотри на образец внизу.', 'Look at the sample below.')
    ],
    no: {
      onLoad: L3("Sahifa ochilishi bilan konsolda yozuv chiqdi. Qaysi tugmada qavs qolib ketdi?", 'Как только страница открылась, в консоли появилась запись. У какой кнопки остались скобки?', 'As soon as the page opened, an entry appeared in the console. Which button still has parentheses?'),
      noName: L3("Hechqisi yo'q! greet funksiyasiga ism yetib kelmadi.", 'Ничего страшного! Имя не дошло до функции greet.', 'No problem! The name did not reach the greet function.'),
      empty: L3("Ikkala maydonni ham to'ldiring.", 'Заполни оба поля.', 'Fill in both fields.'),
      cyr: L3("Kodda faqat lotin harflari ishlaydi. Klaviaturani inglizchaga o'tkazing.", 'В коде работают только латинские буквы. Переключи клавиатуру на английский.', 'Only Latin letters work in code. Switch the keyboard to English.'),
      swap: L3("Tugmalar almashib qoldi: Salom tugmasi hello'ni, Kodi tugmasi greet'ni chaqirsin.", 'Кнопки перепутались: пусть «Привет» вызывает hello, а Kodi вызывает greet.', 'The buttons got swapped: let «Hello» call hello, and Kodi call greet.'),
      noCall: L3("Hechqisi yo'q! Kodi bosilganda hech narsa chiqmadi. Strelkadan keyin funksiyani chaqiring.", 'Ничего страшного! При нажатии Kodi ничего не вышло. После стрелки вызови функцию.', 'No problem! Nothing came out when Kodi was clicked. Call the function after the arrow.'),
      otherName: L3("greet funksiyasiga aynan Kodi ismini bering.", 'Передай функции greet именно имя Kodi.', 'Give the greet function exactly the name Kodi.'),
      silent1: L3("Salom tugmasi bosilganda konsol jim qoldi. Unga hello funksiyasini bering.", 'При нажатии «Привет» консоль молчит. Дай этой кнопке функцию hello.', 'The console stays silent when «Hello» is clicked. Give that button the hello function.'),
      bare: L3("Hechqisi yo'q! Ism matn: uni qo'shtirnoq ichida yozing.", 'Ничего страшного! Имя это текст: напиши его в кавычках.', 'No problem! The name is text: write it in quotes.'),
      typoFn: L3("Hechqisi yo'q! Bunday nomli funksiya yo'q, konsolda xato chiqdi. Nomini tekshiring.", 'Ничего страшного! Функции с таким именем нет, в консоли ошибка. Проверь имя.', 'No problem! There is no function with that name, and the console shows an error. Check the name.'),
      quoted: L3("Hechqisi yo'q! Qo'shtirnoq ichida bu matn, React esa funksiyani kutyapti.", 'Ничего страшного! В кавычках это текст, а React ждёт функцию.', 'No problem! In quotes it is text, and React expects a function.'),
      syntax: L3("Kodda xato bor: Vite plashkasiga qarang.", 'В коде ошибка: посмотри на плашку Vite.', 'There is a mistake in the code: look at the Vite overlay.'),
      typo: L3("Hechqisi yo'q! Bunday funksiya yo'q, sahifa oppoq bo'lib qoldi. Nomini tekshiring.", 'Ничего страшного! Такой функции нет, страница стала белой. Проверь имя.', 'No problem! There is no such function, and the page went white. Check the name.')
    },
    ok: L3("Ajoyib! Sahifa ochilganda jim, bosilganda esa har bir tugma o'z ishini qiladi.", 'Отлично! При открытии страница молчит, а при нажатии каждая кнопка делает своё дело.', 'Great! The page is quiet when it opens, and on a click each button does its own job.'),
    checks: [
      L3("Ochilganda konsol bo'sh", 'При открытии консоль пустая', 'The console is empty on open'),
      L3("Salom tugmasi «Salom!» yozadi", 'Кнопка «Привет» пишет «Привет!»', 'The «Hello» button writes «Hello!»'),
      L3("Kodi tugmasi greet'ga Kodi ismini beradi", 'Кнопка Kodi передаёт greet имя Kodi', 'The Kodi button gives greet the name Kodi'),
      L3("Ikkinchi tugmada strelka bor", 'У второй кнопки есть стрелка', 'The second button has an arrow')
    ],
    ph1: L3("funksiya", 'функция', 'function'),
    ph2: L3("() => ...", '() => ...', '() => ...')
  },
  e1: {
    eyebrow: L3("Xulosa", 'Итог', 'Summary'),
    say: [
      L3("Esingizdami, qavsli buy bosilganda ishlaydi degandim? Adashibman! Qavs bilan funksiya darrov ishlaydi. onClick'ga nomini qavssiz beramiz.",
        'Помнишь, я говорил, что buy со скобками сработает при нажатии? Я ошибся! Со скобками функция срабатывает сразу. В onClick даём имя без скобок.',
        'Remember I said buy with parentheses runs on a click? I was wrong! With parentheses a function runs right away. In onClick we give the name without parentheses.'),
      L3("Narsa nomini berish kerak bo'lsa, strelkali funksiya yozamiz: bo'sh qavs, strelka va chaqiruv.",
        'Если нужно передать имя вещи, пишем стрелочную функцию: пустые скобки, стрелка и вызов.',
        'If we need to pass an item name, we write an arrow function: empty parentheses, an arrow and the call.'),
      L3("Konsol sotib olindi deyapti, lekin sahifadagi tangalar kamaymayapti. Sahifani qanday o'zgartiramiz? Keyingi darsda useState bilan tanishamiz!",
        'Консоль пишет «куплен», но монеты на странице не уменьшаются. Как изменить страницу? На следующем уроке познакомимся с useState!',
        'The console says «bought», but the coins on the page do not go down. How do we change the page? In the next lesson we will meet useState!')
    ],
    ask: L3("Darsni tugating", 'Заверши урок', 'Finish the lesson'),
    roles: {
      on: L3("onClick", 'onClick', 'onClick'),
      name: L3("nomi bilan, qavssiz", 'по имени, без скобок', 'by name, no parentheses'),
      arrow: L3("() =>", '() =>', '() =>'),
      arg: L3("argument", 'аргумент', 'argument')
    }
  }
};
