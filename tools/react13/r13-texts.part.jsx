// Тексты Урока 13 курса React «useState — часть 1». Узбекский — дословно из docs/resheniya-react/urok-13.md (раздел 3), русский и
// английский — тем же смыслом. Сверх решения (печатное и подсказки): eyebrow, askWait, askDone, ask показов, askTwin, подписи пары S4,
// подписи вариантов S5 (act, white, err), таблица S6, s3.hints / ph / no.other / empty / cyr / whole / syntax / noCall / amount,
// s7.hints / no.order, s8.askFix / no.fix / no.elsewhere1 / hints / last / ghost, s9.cards / hints / ph / no.empty / cyr / syntax / crash / start /
// checks, плашки итога.
const C = {
  s1: {
    eyebrow: L3("Tanga qayerda?", 'Где монеты?', 'Where are the coins?'),
    say: [
      L3("Xush kelibsiz! Menda yuzta tanga bor, qilich ellik turadi. buy funksiyasi tangani kamaytirib, konsolga yozadi. Qani, qilichni sotib oling.",
        'Добро пожаловать! У меня сто монет, меч стоит пятьдесят. Функция buy уменьшает монеты и пишет их в консоль. Ну-ка, купи меч.',
        'Welcome! I have a hundred coins, and a sword costs fifty. The buy function takes coins away and writes them to the console. Go on, buy the sword.'),
      L3("Konsolda ellik, nol, hatto minus ellik! Sahifada esa hali yuzta. Menimcha, quti o'zgardi, sahifa ham o'zgarishi kerak edi. Nimaga? Bugun topamiz.",
        'В консоли пятьдесят, ноль, даже минус пятьдесят! А на странице всё ещё сто. По-моему, коробка поменялась, и страница должна была тоже. Почему нет? Сегодня узнаем.',
        "The console says fifty, zero, even minus fifty! But the page still says a hundred. I think the box changed, so the page should have too. Why not? We'll find out today.")
    ],
    ask: L3("«Qilich» tugmasini uch marta bosing", 'Нажми кнопку «Меч» три раза', 'Click the «Sword» button three times'),
    askDone: L3("Topishmoq: qutini o'zgartirsak, sahifa o'zi yangilanadimi?", 'Загадка: если поменять коробку, страница обновится сама?', 'Riddle: if we change the box, does the page update by itself?')
  },
  // Экран «React Developer Tools» (19.12.2026, заказчик: «Все пять») — сверх решения: откуда берётся окно Components.
  dt: {
    eyebrow: L3("React Developer Tools", 'React Developer Tools', 'React Developer Tools'),
    say: [
      L3("Sahifa nimaga o'zgarmadi? Bilish uchun React ichiga qarash kerak. Buning uchun Chrome'ga React Developer Tools kengaytmasini qo'shamiz, ya'ni brauzerga qo'shiladigan kichik dastur degani. Uni Google orqali topamiz.",
        'Почему страница не поменялась? Чтобы узнать, надо заглянуть внутрь React. Для этого добавим в Chrome расширение React Developer Tools, то есть маленькую программу для браузера. Найдём его через Google.',
        "Why didn't the page change? To find out, we need to look inside React. So we'll add the React Developer Tools extension to Chrome, that is, a small program for the browser. We'll find it with Google."),
      L3("Bu Chrome Web Store, kengaytmalarning rasmiy do'koni. Nomini tekshiramiz: React Developer Tools, uni besh million kishi ishlatadi. Add to Chrome tugmasini bosamiz.",
        'Это Chrome Web Store, официальный магазин расширений. Проверяем название: React Developer Tools, им пользуются пять миллионов человек. Жмём Add to Chrome.',
        'This is the Chrome Web Store, the official extension store. We check the name: React Developer Tools, used by five million people. We click Add to Chrome.'),
      L3("Tayyor, kengaytma qo'shildi! Kengaytmalarni faqat shu rasmiy do'kondan o'rnating. Endi saytimizni ochamiz va F12 tugmasini bosamiz.",
        'Готово, расширение добавлено! Ставь расширения только из этого официального магазина. Теперь открываем наш сайт и жмём клавишу F12.',
        "Done, the extension is added! Install extensions only from this official store. Now we open our site and press the F12 key."),
      L3("DevTools'da yangi Components bo'limi paydo bo'ldi, uni kengaytma qo'shdi. Unda komponentlar ko'rinadi: App va uning ichidagi ShopButton. Keyingi ekranda holatni shu yerda ko'ramiz.",
        'В DevTools появилась новая вкладка Components, её добавило расширение. В ней видны компоненты: App и ShopButton внутри него. На следующем экране увидим здесь состояние.',
        "A new Components tab appeared in DevTools; the extension added it. It shows the components: App and ShopButton inside it. On the next screen we'll see state here.")
    ],
    help: [
      L3("Kursor qayerni bosayotganiga qarang: Google, do'kon, Add to Chrome, keyin F12 va Components.", 'Смотри, куда нажимает курсор: Google, магазин, Add to Chrome, потом F12 и Components.', 'Watch where the cursor clicks: Google, the store, Add to Chrome, then F12 and Components.'),
      L3("Kengaytma Chrome'ga yangi imkoniyat beradi. React Developer Tools sahifadagi komponentlarni va ularning holatini ko'rsatadi.", 'Расширение даёт Chrome новую возможность. React Developer Tools показывает компоненты на странице и их состояние.', 'An extension gives Chrome a new ability. React Developer Tools shows the components on the page and their state.'),
      L3("Telefonga ilova o'rnatgandek: rasmiy do'kondan olasiz, keyin telefon yangi ish qila oladi.", 'Как приложение на телефоне: берёшь его в официальном магазине, и телефон умеет новое.', 'Like an app on a phone: you get it from the official store, and the phone can do something new.')
    ],
    ask: L3("Kuzating: Kodi Chrome'ga React Developer Tools qo'shyapti", 'Смотри: Коди добавляет в Chrome React Developer Tools', 'Watch: Kodi is adding React Developer Tools to Chrome'),
    askDone: L3("Components paydo bo'ldi: endi React ichini ko'ramiz", 'Появилась вкладка Components: теперь видно, что внутри React', 'The Components tab is here: now we can see inside React')
  },
  s2: {
    eyebrow: L3("useState", 'useState', 'useState'),
    say: [
      L3("React oddiy qutini kuzatmaydi. Unga holat kerak, ya'ni komponent eslab qoladigan qiymat degani. Holatni React'dan olingan useState yaratadi.",
        'React не следит за обычной коробкой. Ему нужно состояние, то есть значение, которое компонент запоминает. Его создаёт useState из React.',
        'React does not watch an ordinary box. It needs state, that is, a value the component remembers. useState from React creates it.'),
      L3("useState bizga ikkita narsa beradi: coins qiymatini va uni o'zgartiradigan setCoins funksiyasini. buy ichida setCoins'ni chaqiramiz.",
        'useState даёт нам две вещи: значение coins и функцию setCoins, которая его меняет. Внутри buy вызываем setCoins.',
        'useState gives us two things: the coins value and the setCoins function that changes it. Inside buy we call setCoins.'),
      L3("Bosamiz va sahifada ellik! O'ngdagi Components oynasiga qarang: holat yuzdan ellikka o'zgardi, komponent qayta chizildi.",
        'Нажимаем, и на странице пятьдесят! Посмотри на окно Components справа: состояние изменилось со ста на пятьдесят, компонент перерисовался.',
        'We click, and the page shows fifty! Look at the Components window on the right: the state changed from a hundred to fifty, and the component re-rendered.')
    ],
    help: [
      L3("useState qatoriga, setCoins chaqiruviga va Components oynasiga qarang.", 'Посмотри на строку useState, на вызов setCoins и на окно Components.', 'Look at the useState line, the setCoins call and the Components window.'),
      L3("Holat faqat set funksiyasi bilan o'zgaradi, shunda React sahifani qayta chizadi.", 'Состояние меняется только функцией set, и тогда React перерисовывает страницу.', 'State changes only through the set function, and then React re-renders the page.'),
      L3("O'yinda tanga ko'payganini ekrandagi hisob darrov ko'rsatadi-ku.", 'В игре же счёт на экране сразу показывает, что монет стало больше.', 'In a game the score on the screen shows right away that you got more coins.')
    ],
    ask: L3("Kuzating: Kodi oddiy qutini holatga almashtiryapti", 'Смотри: Коди меняет обычную коробку на состояние', 'Watch: Kodi is replacing the ordinary box with state'),
    askDone: L3("Holat o'zgarsa, sahifa ham o'zgaradi", 'Меняется состояние, меняется и страница', 'When state changes, the page changes too')
  },
  s3: {
    eyebrow: L3("Holat yaratamiz", 'Создаём состояние', 'Creating state'),
    ask: [
      L3("Holat yarating: qaysi funksiya kerak, nomini yozing", 'Создай состояние: какая функция нужна, напиши её имя', 'Create state: which function do you need? Write its name'),
      L3("Endi buy ichida tangalarni ellikka kamaytiring", 'Теперь внутри buy уменьши монеты на пятьдесят', 'Now inside buy reduce the coins by fifty')
    ],
    askDone: L3("Har bosishda tangalar ellikka kamayyapti", 'С каждым нажатием монет на пятьдесят меньше', 'Each click takes fifty coins away'),
    ph: L3("funksiya", 'функция', 'function'),
    ph2: L3("tangalarni kamaytiring", 'уменьши монеты', 'reduce the coins'),
    hints: [
      [L3("Holatni qaysi funksiya yaratadi? Kodi uni yuqorida import qilgan.", 'Какая функция создаёт состояние? Коди импортировал её наверху.', 'Which function creates state? Kodi imported it at the top.'),
        L3("Birinchi qatorga qarang: jingalak qavs ichidagi nom.", 'Посмотри на первую строку: имя внутри фигурных скобок.', 'Look at the first line: the name inside the curly braces.'),
        L3("Nomi useState: use kichik harflar bilan, State katta S bilan.", 'Её имя useState: use маленькими буквами, State с большой S.', 'Its name is useState: use in small letters, State with a capital S.')],
      [L3("Holatni qaysi funksiya o'zgartiradi? Kvadrat qavsdagi ikkinchi nomga qarang.", 'Какая функция меняет состояние? Посмотри на второе имя в квадратных скобках.', 'Which function changes the state? Look at the second name in the square brackets.'),
        L3("setCoins'ni chaqiring, qavs ichiga yangi qiymatni yozing: hozirgi tangadan ellik kam.", 'Вызови setCoins и в скобках напиши новое значение: на пятьдесят меньше, чем сейчас.', 'Call setCoins and write the new value in the parentheses: fifty less than now.'),
        L3("Yozing: setCoins, qavs ichida coins minus ellik.", 'Напиши: setCoins, в скобках coins минус пятьдесят.', 'Write: setCoins, and in the parentheses coins minus fifty.')]
    ],
    no: {
      case: L3("Hechqisi yo'q! Nomdagi harflarga qarang: use kichik harflar bilan, State esa katta S bilan boshlanadi.", 'Ничего страшного! Посмотри на буквы в имени: use маленькими буквами, а State начинается с большой S.', 'No problem! Look at the letters in the name: use is in small letters, and State starts with a capital S.'),
      assign: L3("Unday emas: holatni teng belgisi bilan o'zgartirib bo'lmaydi. Uni o'zgartiradigan funksiyani chaqiring.", 'Не так: состояние нельзя менять знаком равно. Вызови функцию, которая его меняет.', 'Not like that: you cannot change state with an equals sign. Call the function that changes it.'),
      coinsCall: L3("coins bu son, funksiya emas. O'zgartiruvchi funksiyaning nomi set bilan boshlanadi.", 'coins это число, а не функция. Имя функции-изменителя начинается с set.', 'coins is a number, not a function. The name of the changing function starts with set.'),
      minus: L3("Hechqisi yo'q! Birinchi bosishda to'g'ri, ikkinchisida esa yana ellik. Hozirgi tangadan ellikni ayiring.", 'Ничего страшного! С первым нажатием верно, а со вторым снова пятьдесят. Вычти пятьдесят из текущих монет.', 'No problem! The first click is right, but on the second it is fifty again. Take fifty away from the current coins.'),
      amount: L3("Tangalar kamaydi, lekin ellikka emas. Qilich ellik tanga turadi.", 'Монет стало меньше, но не на пятьдесят. Меч стоит пятьдесят монет.', 'The coins went down, but not by fifty. The sword costs fifty coins.'),
      noCall: L3("Hechqisi yo'q! Bosildi, lekin tangalar o'zgarmadi. Funksiyani qavslar bilan chaqiring.", 'Ничего страшного! Нажали, а монеты не изменились. Вызови функцию со скобками.', 'No problem! The button was clicked, but the coins did not change. Call the function with parentheses.'),
      whole: L3("Bu yerga faqat funksiya nomini yozing: qavslar va qolgani joyida turibdi.", 'Сюда напиши только имя функции: скобки и остальное уже стоят на месте.', 'Write only the function name here: the parentheses and the rest are already in place.'),
      syntax: L3("Hechqisi yo'q! Qavslar va belgilarga qarang: nimadir ochiq qolgan.", 'Ничего страшного! Посмотри на скобки и знаки: что-то осталось незакрытым.', 'No problem! Look at the brackets and signs: something was left open.'),
      other: L3("Unday emas. Sahifaga va konsolga qarang, keyin yana urinib ko'ring.", 'Не так. Посмотри на страницу и в консоль, потом попробуй ещё раз.', 'Not like that. Look at the page and the console, then try again.'),
      empty: L3("Oldin maydonga yozing.", 'Сначала напиши в поле.', 'Write in the field first.'),
      cyr: L3("Kodda faqat lotin harflari bo'ladi. Klaviaturani almashtiring.", 'В коде только латинские буквы. Переключи клавиатуру.', 'Code uses only Latin letters. Switch your keyboard.')
    },
    ok: L3("Barakalla! Har bosishda tangalar kamayyapti.", 'Молодец! С каждым нажатием монет меньше.', 'Well done! Every click reduces the coins.')
  },
  s4: {
    eyebrow: L3("Juftlik", 'Пара', 'The pair'),
    say: [
      L3("Kvadrat qavslarga qarang. useState juftlik beradi: oldin qiymat, keyin funksiya. Kvadrat qavslar ularni tartib bilan ikkita qutiga soladi.",
        'Посмотри на квадратные скобки. useState даёт пару: сначала значение, потом функцию. Квадратные скобки раскладывают их по порядку в две коробки.',
        'Look at the square brackets. useState gives a pair: first the value, then the function. The square brackets put them in order into two boxes.'),
      L3("Nomlarni o'zingiz tanlaysiz: gold va setGold desa ham bo'ladi. Lekin odatda shunday yoziladi: nom va set bilan boshlanadigan nom.",
        'Имена выбираешь сам: можно назвать gold и setGold. Но обычно пишут так: имя и то же имя, которое начинается с set.',
        'You choose the names yourself: gold and setGold works too. But usually it is written like this: a name, and the same name starting with set.')
    ],
    help: [
      L3("Kvadrat qavsdagi ikkita nomga va useState qaytargan juftlikka qarang.", 'Посмотри на два имени в квадратных скобках и на пару, которую вернул useState.', 'Look at the two names in the square brackets and at the pair useState returned.'),
      L3("Birinchi nomga qiymat, ikkinchisiga o'zgartiruvchi funksiya tushadi.", 'В первое имя попадает значение, во второе функция-изменитель.', 'The first name gets the value, the second gets the changing function.'),
      L3("Ikki qo'lingizga ikkita narsa olgandek: chap qo'lingizga bittasi, o'ng qo'lingizga ikkinchisi.", 'Как будто берёшь две вещи в две руки: одну в левую, другую в правую.', 'It is like taking two things in your two hands: one in the left, the other in the right.')
    ],
    ask: L3("Kuzating: useState nima qaytaradi", 'Смотри: что возвращает useState', 'Watch: what useState returns'),
    askDone: L3("Birinchisi qiymat, ikkinchisi uni o'zgartiruvchi funksiya", 'Первое значение, второе функция, которая его меняет', 'The first is the value, the second is the function that changes it'),
    pair: L3("juftlik", 'пара', 'pair'),
    val: L3("qiymat", 'значение', 'value'),
    fn: L3("funksiya", 'функция', 'function')
  },
  s5: {
    eyebrow: L3("Nima bo'ladi?", 'Что будет?', 'What will happen?'),
    ask: L3("Nima bo'ladi? Variantni tanlang", 'Что будет? Выбери вариант', 'What will happen? Choose an option'),
    askTwin: L3("Yana bittasi: bu kodda nima bo'ladi?", 'Ещё один: что будет с этим кодом?', 'One more: what happens with this code?'),
    askDone: L3("Holat set orqali o'zgaradi va sahifa yangilanadi", 'Состояние меняется через set, и страница обновляется', 'State changes through set, and the page updates'),
    act: [L3("Tugma 2 marta bosiladi", 'Кнопку нажмут 2 раза', 'The button is clicked twice'), L3("Sahifa ochiladi", 'Страница открывается', 'The page opens'), L3("Tugma 1 marta bosiladi", 'Кнопку нажмут 1 раз', 'The button is clicked once')],
    white: L3("Bo'sh sahifa", 'Пустая страница', 'Blank page'),
    err: L3("konsolda xato", 'ошибка в консоли', 'error in the console'),
    right: L3("To'ppa-to'g'ri! Holat qanday o'zgarishini tushundingiz.", 'В точку! Теперь ясно, как меняется состояние.', 'Spot on! You understood how state changes.'),
    no: L3("Holat qaysi qiymatdan boshlanadi va qanday o'zgaradi?", 'С какого значения начинается состояние и как оно меняется?', 'What value does the state start from, and how does it change?')
  },
  s6: {
    eyebrow: L3("Qayta chizish", 'Перерисовка', 'Re-rendering'),
    say: [
      L3("Sir mana bunda: setCoins chaqirilsa, React komponent funksiyasini boshidan qayta ishlatadi. Hisoblagichga qarang: uch marta chizildi.",
        'Секрет вот в чём: когда вызывают setCoins, React заново запускает функцию компонента с самого начала. Посмотри на счётчик: три раза перерисован.',
        'Here is the secret: when setCoins is called, React runs the component function again from the very start. Look at the counter: re-rendered three times.'),
      L3("Oddiy let qutisi har safar yuzdan boshlanadi, useState esa oxirgi qiymatni eslaydi. Topishmoq yechildi: React oddiy qutini bilmaydi va sahifani chizmaydi.",
        'Обычная коробка let каждый раз начинается со ста, а useState помнит последнее значение. Загадка разгадана: про обычную коробку React не знает и страницу не перерисовывает.',
        "An ordinary let box starts from a hundred every time, but useState remembers the last value. Riddle solved: React doesn't know about an ordinary box and doesn't re-render the page.")
    ],
    help: [
      L3("Chizilishlar hisobiga va har safar qaytgan qiymatga qarang.", 'Посмотри на счётчик перерисовок и на значение, которое возвращается каждый раз.', 'Look at the re-render counter and at the value that comes back each time.'),
      L3("Har bir set chaqiruvi komponentni qayta chizadi, holat esa yo'qolmaydi.", 'Каждый вызов set перерисовывает компонент, а состояние не теряется.', 'Every set call re-renders the component, and the state is not lost.'),
      L3("O'yinni saqlab qo'ygandek: qayta ochsangiz ham, tangalar joyida.", 'Как сохранение в игре: откроешь заново, а монеты на месте.', 'It is like saving a game: you open it again, and the coins are still there.')
    ],
    ask: L3("Kuzating: har bosishda nima bo'lyapti", 'Смотри: что происходит при каждом нажатии', 'Watch: what happens on every click'),
    askDone: L3("set chaqirilsa, komponent qayta chiziladi, holat esa eslab qolinadi", 'Вызвали set, и компонент перерисован, а состояние запомнено', 'Calling set re-renders the component, and the state is remembered'),
    t: { open: L3("Ochilish", 'Открытие', 'Open'), click: L3("{n}-bosish", 'Нажатие {n}', 'Click {n}'), call: L3("ShopButton() chaqirildi", 'вызван ShopButton()', 'ShopButton() called') }
  },
  pk: {
    eyebrow: L3("React ichida: xotira", 'Внутри React: память', 'Inside React: memory'),
    say: [
      L3("Endi React ichiga kiramiz. Sahifa chizilganda funksiya birinchi qatordan ishlaydi: let quti yuz bilan yaratiladi, useState esa qiymatni React xotirasiga qo'yadi.",
        'Заглянем внутрь React. Когда страница рисуется, функция выполняется с первой строки: let создаёт коробку box со значением сто, а useState кладёт значение в память React.',
        "Let's look inside React. When the page is drawn, the function runs from the first line: let makes a box called box with a hundred, and useState puts the value into React memory."),
      L3("Bosamiz. quti ellik bo'ldi, lekin sahifa jim. setCoins esa ellikni React xotirasiga qo'ydi va qayta chizishni so'radi.",
        'Нажимаем. box стало пятьдесят, но страница молчит. А setCoins положил пятьдесят в память React и попросил перерисовать.',
        'We click. box became fifty, but the page stays quiet. setCoins put fifty into React memory and asked for a re-render.'),
      L3("Funksiya yana boshidan ishladi. Eski qutilar tashlandi, let quti yana yuz. coins esa xotiradan keldi: ellik! Shuning uchun holat esda qoladi.",
        'Функция снова выполнилась с начала. Старые коробки выброшены, и box опять сто. А coins пришёл из памяти: пятьдесят! Поэтому состояние и запоминается.',
        "The function ran again from the start. The old boxes were thrown away, and box is a hundred again. But coins came from memory: fifty! That's why state is remembered.")
    ],
    help: [
      L3("Koddagi yo'lakka, qutilarga va React xotirasiga qarang.", 'Смотри на полосу в коде, на коробки и на память React.', 'Watch the bar in the code, the boxes and React memory.'),
      L3("Har chizishda funksiya boshidan ishlaydi, holat esa React xotirasida saqlanadi.", 'При каждой отрисовке функция выполняется с начала, а состояние хранится в памяти React.', 'Each render runs the function from the start, while state is kept in React memory.'),
      L3("O'yinda daraja qaytadan boshlanadi, lekin saqlangan tangalar joyida qoladi.", 'В игре уровень начинается заново, а сохранённые монеты остаются.', 'In a game the level restarts, but your saved coins stay.')
    ],
    ask: L3("Kuzating: React qayta chizganda nima bo'ladi", 'Смотри: что происходит, когда React перерисовывает', 'Watch: what happens when React re-renders'),
    askDone: L3("let har safar yangi, holat React xotirasida", 'let каждый раз новый, состояние в памяти React', 'let is new every time, state lives in React memory')
  },
  s7: {
    eyebrow: L3("Layk tugmasi", 'Кнопка лайка', 'The like button'),
    ask: L3("Layk tugmasini bo'laklardan yig'ing: u har bosishda bittaga oshsin", 'Собери кнопку лайка из кусочков: пусть с каждым нажатием прибавляется один', 'Build the like button from pieces: each click should add one'),
    askDone: L3("Layk tugmasi ishlayapti", 'Кнопка лайка работает', 'The like button works'),
    hints: [
      L3("Kodning qaysi joyi bo'sh turibdi? Tepadan pastga to'ldiring.", 'Какое место в коде пустое? Заполняй сверху вниз.', 'Which place in the code is empty? Fill it from top to bottom.'),
      L3("Oldin import, keyin holat, keyin funksiya, oxirida tugma va son.", 'Сначала import, потом состояние, потом функция, в конце кнопка и число.', 'First the import, then the state, then the function, and at the end the button and the number.'),
      L3("Yonib turgan bo'lakni bosing.", 'Нажми кусочек, который светится.', 'Click the piece that is glowing.')
    ],
    no: {
      assign: L3("Holat teng belgisi bilan o'zgarmaydi. setLikes kerak.", 'Состояние не меняется знаком равно. Нужен setLikes.', 'State does not change with an equals sign. You need setLikes.'),
      badStart: L3("Hechqisi yo'q! Holat noldan boshlanishi kerak.", 'Ничего страшного! Состояние должно начинаться с нуля.', 'No problem! The state should start from zero.'),
      called: L3("Unday emas: qavs bilan funksiya darrov ishlab ketadi. Nomini qavssiz bering.", 'Не так: со скобками функция сработает сразу. Передай имя без скобок.', 'Not like that: with parentheses the function runs right away. Pass the name without parentheses.'),
      order: L3("Bu bo'lak keyinroq kerak bo'ladi. Hozir qaysi joy bo'sh?", 'Этот кусочек понадобится позже. Какое место пустое сейчас?', 'This piece is needed later. Which place is empty right now?')
    },
    ok: L3("Juda zo'r! Uch marta bosildi, uchta layk.", 'Отлично! Три нажатия, три лайка.', 'Great! Three clicks, three likes.')
  },
  s8: {
    eyebrow: L3("Topib tuzating", 'Найди и почини', 'Find and fix'),
    ask: L3("Buzilgan qatorni bosing va tuzating", 'Нажми сломанную строку и почини её', 'Click the broken line and fix it'),
    askFix: L3("To'g'ri qatorni tanlang", 'Выбери правильную строку', 'Choose the right line'),
    askDone: L3("Uchta xato tuzatildi", 'Три ошибки исправлены', 'Three bugs fixed'),
    ghost: L3("bu yerda qator yo'q", 'здесь нет строки', 'there is no line here'),
    hints: [
      L3("Sahifaga va konsoldagi qizil yozuvga qarang.", 'Посмотри на страницу и на красную запись в консоли.', 'Look at the page and the red message in the console.'),
      L3("Qizil yozuvda qaysi nom tilga olingan? U qayerda yaratilgan?", 'Какое имя названо в красной записи? Где оно создаётся?', 'Which name is in the red message? Where is it created?')
    ],
    last: [
      L3("Birinchi qatorda import yo'q: useState qayerdan kelsin?", 'В первой строке нет import: откуда взяться useState?', 'There is no import on the first line: where would useState come from?'),
      L3("likes ikki marta qo'shiladigan joy: likes'ni o'zi o'zgartirib bo'lmaydi.", 'Место, где прибавляют один: likes нельзя менять напрямую.', 'The place where one is added: likes cannot be changed directly.'),
      L3("useState addLike ichida turibdi: u komponent boshida bo'lishi kerak.", 'useState стоит внутри addLike: он должен быть в начале компонента.', 'useState is inside addLike: it must be at the start of the component.')
    ],
    no: {
      below: L3("Bu qator yaxshi. Boshqasini qarang.", 'Эта строка в порядке. Посмотри другую.', 'This line is fine. Look at another one.'),
      elsewhere1: L3("Qizil yozuv shu qatorni ko'rsatyapti, lekin sababi boshqa joyda: useState qayerdan keladi?", 'Красная запись показывает на эту строку, но причина в другом месте: откуда берётся useState?', 'The red message points at this line, but the cause is elsewhere: where does useState come from?'),
      elsewhere: L3("Qizil yozuv shu qatorni ko'rsatyapti, lekin sababi boshqa joyda: likes qayerda yaratilgan?", 'Красная запись показывает на эту строку, но причина в другом месте: где создаётся likes?', 'The red message points at this line, but the cause is elsewhere: where is likes created?'),
      fix: L3("Hechqisi yo'q! Sahifaga va konsolga qarang: hali ishlamayapti. Boshqasini tanlang.", 'Ничего страшного! Посмотри на страницу и в консоль: пока не работает. Выбери другую.', 'No problem! Look at the page and the console: it does not work yet. Choose another one.')
    },
    ok: L3("Barakalla! Hisoblagich yana ishlayapti.", 'Молодец! Счётчик снова работает.', 'Well done! The counter works again.')
  },
  s9: {
    eyebrow: L3("O'z hisoblagichingiz", 'Свой счётчик', 'Your own counter'),
    say: [
      L3("Endi o'z hisoblagichingizni yasang! Topshiriqni tanlang, boshlang'ich qiymatni, tugma bosilganda nima bo'lishini va sahifaga chiqishini yozing.",
        'Теперь сделай свой счётчик! Выбери задание и напиши начальное значение, что будет при нажатии кнопки и вывод на страницу.',
        'Now make your own counter! Choose a task and write the starting value, what happens when the button is clicked, and the output on the page.')
    ],
    ask: L3("Boshlang'ich qiymat, set chaqiruvi va chiqishni yozing", 'Напиши начальное значение, вызов set и вывод', 'Write the starting value, the set call and the output'),
    askDone: L3("Hisoblagichingiz tayyor", 'Твой счётчик готов', 'Your counter is ready'),
    cards: {
      jump: { t: L3("Sakrash", 'Прыжки', 'Jumps'), d: L3("Noldan, har bosishda bittaga oshadi", 'С нуля, каждое нажатие плюс один', 'From zero, each click adds one') },
      life: { t: L3("Jon", 'Жизни', 'Lives'), d: L3("Uchtadan, har bosishda bittaga kamayadi", 'С трёх, каждое нажатие минус один', 'From three, each click takes one away') },
      rain: { t: L3("Tanga yomg'iri", 'Дождь из монет', 'Coin rain'), d: L3("Noldan, har bosishda o'ntaga oshadi", 'С нуля, каждое нажатие плюс десять', 'From zero, each click adds ten') }
    },
    ph1: L3("son", 'число', 'number'),
    ph2: L3("set chaqiruvi", 'вызов set', 'set call'),
    ph3: L3("chiqish", 'вывод', 'output'),
    hints: [
      L3("Topshiriqni o'qing: qaysi sondan boshlanadi va har bosishda qancha o'zgaradi?", 'Прочитай задание: с какого числа начинается и на сколько меняется при каждом нажатии?', 'Read the task: what number does it start from, and how much does it change on each click?'),
      L3("Birinchi maydonga son, ikkinchisiga set funksiyasini chaqirish, uchinchisiga jingalak qavsdagi holat nomi.", 'В первое поле число, во второе вызов функции set, в третье имя состояния в фигурных скобках.', 'In the first field a number, in the second a call to the set function, in the third the state name in curly braces.'),
      L3("Pastdagi namunaga qarang va o'zingiz yozing.", 'Посмотри на образец внизу и напиши сам.', 'Look at the sample below and write it yourself.')
    ],
    no: {
      noSet: L3("Holat set funksiyasisiz o'zgarmaydi.", 'Без функции set состояние не меняется.', 'State does not change without the set function.'),
      step: L3("Hechqisi yo'q! O'zgarish topshiriqdagidek emas. Har bosishda qancha qo'shilishi yoki ayrilishini yana bir qarang.", 'Ничего страшного! Изменение не такое, как в задании. Посмотри ещё раз, сколько прибавлять или отнимать при каждом нажатии.', 'No problem! The change is not like in the task. Look again at how much to add or take away on each click.'),
      notShown: L3("Unday emas: holat o'zgaryapti, lekin sahifada ko'rinmayapti. Uni jingalak qavs bilan chiqaring.", 'Не так: состояние меняется, но на странице его не видно. Выведи его в фигурных скобках.', 'Not like that: the state changes, but it does not show on the page. Output it in curly braces.'),
      start: L3("Hechqisi yo'q! Boshlang'ich qiymatga qarang: topshiriqdagi son kerak.", 'Ничего страшного! Посмотри на начальное значение: нужно число из задания.', 'No problem! Look at the starting value: you need the number from the task.'),
      crash: L3("Sahifa oq bo'lib qoldi. Konsoldagi qizil yozuvni o'qing va nomlarni tekshiring.", 'Страница стала белой. Прочитай красную запись в консоли и проверь имена.', 'The page went blank. Read the red message in the console and check the names.'),
      syntax: L3("Hechqisi yo'q! Qavslar va belgilarga qarang: nimadir ochiq qolgan.", 'Ничего страшного! Посмотри на скобки и знаки: что-то осталось незакрытым.', 'No problem! Look at the brackets and signs: something was left open.'),
      empty: L3("Uchala maydonni ham to'ldiring.", 'Заполни все три поля.', 'Fill in all three fields.'),
      cyr: L3("Kodda faqat lotin harflari bo'ladi. Klaviaturani almashtiring.", 'В коде только латинские буквы. Переключи клавиатуру.', 'Code uses only Latin letters. Switch your keyboard.')
    },
    checks: [
      L3("Boshlang'ich son to'g'ri", 'Начальное число верное', 'The starting number is right'),
      L3("set orqali o'zgaradi", 'Меняется через set', 'Changes through set'),
      L3("Sahifada ko'rinadi", 'Видно на странице', 'Shows on the page')
    ],
    ok: L3("Ajoyib! Hisoblagichingiz ishlayapti, Components oynasi ham buni ko'rsatyapti.", 'Отлично! Твой счётчик работает, и окно Components это показывает.', 'Excellent! Your counter works, and the Components window shows it too.')
  },
  e1: {
    eyebrow: L3("Xulosa", 'Итог', 'Summary'),
    say: [
      L3("Esingizdami, quti o'zgarsa, sahifa o'zi yangilanadi degandim? Adashibman! Sahifa faqat holat set funksiyasi bilan o'zgarganda qayta chiziladi.",
        'Помнишь, я говорил, что страница обновится сама, если поменять коробку? Я ошибся! Страница перерисовывается, только когда состояние меняют функцией set.',
        'Remember I said the page would update by itself if the box changed? I was wrong! The page re-renders only when state is changed with the set function.'),
      L3("useState juftlik beradi: qiymat va uni o'zgartiruvchi funksiya. Holat komponentning boshida yaratiladi.",
        'useState даёт пару: значение и функцию, которая его меняет. Состояние создаётся в начале компонента.',
        'useState gives a pair: the value and the function that changes it. State is created at the start of the component.'),
      L3("Bitta komponentda bir nechta holat bo'lsa-chi? Masalan, tanga ham, ism ham. Keyingi darsda bilib olamiz!",
        'А если в одном компоненте несколько состояний? Например, и монеты, и имя. Узнаем на следующем уроке!',
        'What if one component has several states? For example, both coins and a name. We will find out in the next lesson!')
    ],
    ask: L3("Siz holat bilan ishlashni o'rgandingiz", 'Теперь ты умеешь работать с состоянием', 'You learned to work with state'),
    roles: {
      state: L3("holat (state)", 'состояние (state)', 'state'),
      pair: L3("[qiymat, setQiymat]", '[значение, setЗначение]', '[value, setValue]'),
      redraw: L3("qayta chizish", 'перерисовка', 're-render'),
      set: L3("faqat set orqali", 'только через set', 'only through set')
    }
  }
};
