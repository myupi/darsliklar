// Тексты Урока 14 курса React «useState — часть 2». Узбекский — дословно из docs/resheniya-react/urok-14.md (раздел 3), русский и
// английский — тем же смыслом. Сверх решения (печатное и подсказки): eyebrow, askDone, ask показов, askTwin, подписи типов S2,
// подписи нажатий S5, ленты «Navbat» S6, s3.hints / ph / no.caseName / isTrue / other / empty / cyr / syntax, s7.hints / ph /
// no.noFn / stuck / noArrow2 / other / empty / cyr / syntax, s8.askFix / no.fix / no.elsewhere / hints / last, s9.hints / ph /
// no.noQuotes / noName / bonusOther / noFn / assign / crash / syntax / empty / cyr / checks, плашки итога.
const C = {
  s1: {
    eyebrow: L3("Ikki marta bonus", 'Двойной бонус', 'Double bonus'),
    say: [
      L3("Qahramon profilida yuzta tanga bor. Bonus tugmasini yasadim: ikki marta o'n tanga qo'shadi, jami yigirma.",
        'В профиле героя сто монет. Я сделал кнопку бонуса: она два раза прибавляет по десять монет, всего двадцать.',
        'The hero profile has a hundred coins. I made a bonus button: it adds ten coins twice, twenty in total.'),
      L3("Menimcha, setCoins'ni ikki marta yozdim, demak, ikki marta qo'shiladi. Qani, bonusni bosib ko'ring.",
        'Думаю, раз я написал setCoins два раза, то и прибавится два раза. Ну-ка, нажми бонус.',
        'I think that since I wrote setCoins twice, it will add twice. Go on, click the bonus.'),
      L3("Yuz o'n, keyin yuz yigirma. Har safar faqat o'n! Ikkinchi qator qayerga ketdi? Dars davomida topamiz.",
        'Сто десять, потом сто двадцать. Каждый раз только десять! Куда делась вторая строка? Выясним по ходу урока.',
        'A hundred and ten, then a hundred and twenty. Only ten each time! Where did the second line go? We will find out during the lesson.')
    ],
    ask: L3("«Bonus» tugmasini ikki marta bosing", 'Нажми кнопку «Bonus» два раза', 'Click the «Bonus» button twice'),
    askDone: L3("Topishmoq: setCoins ikki marta yozilsa, ikki marta qo'shiladimi?", 'Загадка: если setCoins написан дважды, прибавится два раза?', 'Riddle: if setCoins is written twice, does it add twice?')
  },
  s2: {
    eyebrow: L3("Bir nechta holat", 'Несколько состояний', 'Several states'),
    say: [
      L3("Oldin oddiyroq narsa. Profilda uchta ma'lumot bor: ism, tangalar va qalqon. Har biriga o'z useState holati.",
        'Сначала что попроще. В профиле три сведения: имя, монеты и щит. У каждого своё состояние useState.',
        'First something simpler. The profile has three pieces of data: the name, the coins and the shield. Each gets its own useState.'),
      L3("Ism matn, shuning uchun qo'shtirnoq ichida. Tanga son. Qalqon esa yo'q yoki bor, ya'ni false yoki true degani.",
        'Имя это текст, поэтому оно в кавычках. Монеты это число. А щит либо есть, либо нет, то есть false или true.',
        'The name is text, so it is in quotes. The coins are a number. And the shield is either there or not, that is, false or true.'),
      L3("Har bir tugma faqat o'z holatini o'zgartiradi. Components oynasida uchta holat alohida turibdi.",
        'Каждая кнопка меняет только своё состояние. В окне Components три состояния стоят отдельно.',
        'Each button changes only its own state. In the Components window the three states sit separately.')
    ],
    help: [
      L3("Uchta useState qatoriga va Components oynasidagi uchta holatga qarang.", 'Посмотри на три строки useState и на три состояния в окне Components.', 'Look at the three useState lines and the three states in the Components window.'),
      L3("Har bir qiymat o'z holatida yashaydi va o'z set funksiyasi bilan o'zgaradi.", 'Каждое значение живёт в своём состоянии и меняется своей функцией set.', 'Each value lives in its own state and changes with its own set function.'),
      L3("Ryukzakdagi har xil cho'ntaklar kabi: har birida o'z narsasi.", 'Как разные карманы рюкзака: в каждом своя вещь.', 'Like the different pockets of a backpack: each holds its own thing.')
    ],
    ask: L3("Kuzating: profilda uchta holat", 'Смотри: в профиле три состояния', 'Watch: the profile has three states'),
    askDone: L3("Har bir ma'lumotga o'z holati", 'У каждого сведения своё состояние', 'Each piece of data gets its own state'),
    types: { str: L3("matn", 'текст', 'text'), num: L3("son", 'число', 'number'), bool: L3("boolean", 'boolean', 'boolean') }
  },
  s3: {
    eyebrow: L3("Boshlang'ich qiymat", 'Начальное значение', 'Starting value'),
    ask: [
      L3("Ism holati Kodi bilan boshlansin: boshlang'ich qiymatni yozing", 'Пусть состояние имени начинается с Kodi: напиши начальное значение', 'Let the name state start with Kodi: write the starting value'),
      L3("Qalqon holati boshida yo'q bo'lsin", 'Пусть щита в начале нет', 'Let the shield state start as absent')
    ],
    askDone: L3("Turlar to'g'ri: matn, son, boolean", 'Типы верные: текст, число, boolean', 'The types are right: text, number, boolean'),
    ph: L3("qiymat", 'значение', 'value'),
    hints: [
      [L3("Ism qaysi turga kiradi: son, matn yoki boolean?", 'К какому типу относится имя: число, текст или boolean?', 'Which type is a name: number, text or boolean?'),
        L3("Matn qo'shtirnoq ichida yoziladi.", 'Текст пишется в кавычках.', 'Text is written in quotes.'),
        L3("Yozing: qo'shtirnoq, Kodi, qo'shtirnoq.", 'Напиши: кавычки, Kodi, кавычки.', 'Write: a quote, Kodi, a quote.')],
      [L3("Yo'q yoki bor: bu qaysi tur?", 'Есть или нет: это какой тип?', 'There or not: which type is that?'),
        L3("Boolean qiymat qo'shtirnoqsiz yoziladi: true yoki false.", 'Значение boolean пишется без кавычек: true или false.', 'A boolean value is written without quotes: true or false.'),
        L3("Qalqon yo'q, demak, false. Kichik harflar bilan, qo'shtirnoqsiz.", 'Щита нет, значит, false. Маленькими буквами, без кавычек.', 'No shield means false. In small letters, without quotes.')]
    ],
    no: {
      noQuotes: L3("Qo'shtirnoqsiz Kodi quti nomi bo'lib qoldi. Ism matn, qo'shtirnoq ichida yoziladi.", 'Без кавычек Kodi стал именем коробки. Имя это текст, оно пишется в кавычках.', 'Without quotes, Kodi became the name of a box. A name is text, written in quotes.'),
      strBool: L3("Hechqisi yo'q! Qo'shtirnoq ichida bu matn, boolean emas. Components oynasiga qarang: qiymat qo'shtirnoq ichida turibdi.", 'Ничего страшного! В кавычках это текст, а не boolean. Посмотри в окно Components: значение стоит в кавычках.', 'No problem! In quotes it is text, not a boolean. Look at the Components window: the value is in quotes.'),
      case: L3("Unday emas: false kichik harflar bilan yoziladi.", 'Не так: false пишется маленькими буквами.', 'Not like that: false is written in small letters.'),
      caseName: L3("Ism katta harf bilan boshlanadi: Kodi.", 'Имя начинается с большой буквы: Kodi.', 'The name starts with a capital letter: Kodi.'),
      isTrue: L3("Unday emas: true bu bor degani. Boshida qalqon yo'q.", 'Не так: true значит «есть». А в начале щита нет.', 'Not like that: true means it is there. At the start there is no shield.'),
      other: L3("Unday emas. Topshiriqni yana bir o'qing va Components oynasiga qarang.", 'Не так. Прочитай задание ещё раз и посмотри в окно Components.', 'Not like that. Read the task again and look at the Components window.'),
      syntax: L3("Hechqisi yo'q! Qo'shtirnoq va qavslarga qarang: nimadir ochiq qolgan.", 'Ничего страшного! Посмотри на кавычки и скобки: что-то осталось незакрытым.', 'No problem! Look at the quotes and brackets: something was left open.'),
      empty: L3("Oldin maydonga yozing.", 'Сначала напиши в поле.', 'Write in the field first.'),
      cyr: L3("Kodda faqat lotin harflari bo'ladi. Klaviaturani almashtiring.", 'В коде только латинские буквы. Переключи клавиатуру.', 'Code uses only Latin letters. Switch your keyboard.')
    },
    okNum: L3("Ishladi! Lekin yo'q yoki bor uchun false yozish aniqroq.", 'Сработало! Но для «есть или нет» точнее писать false.', 'It worked! But for there or not, writing false is clearer.'),
    ok: L3("Barakalla! Turlar to'g'ri: matn, son, boolean.", 'Молодец! Типы верные: текст, число, boolean.', 'Well done! The types are right: text, number, boolean.')
  },
  s4: {
    eyebrow: L3("Kiyib-yechish", 'Переключатель', 'The toggle'),
    say: [
      L3("Qalqonni kiyib-yechadigan tugma yasaymiz. Undov belgisi teskari degani: false bo'lsa true, true bo'lsa false bo'ladi.",
        'Сделаем кнопку, которая надевает и снимает щит. Восклицательный знак значит «наоборот»: был false, станет true, был true, станет false.',
        'Let us make a button that puts the shield on and takes it off. The exclamation mark means the opposite: false becomes true, true becomes false.'),
      L3("Bosamiz: Components'da false, true, false. Sahifaga chiqaraman. Voy, bo'm-bo'sh! React true va false'ni yozmaydi. Ko'rsatishni keyingi darsda o'rganamiz.",
        'Нажимаем: в Components false, true, false. Выведу на страницу. Ой, пусто! React не пишет true и false. Как их показать, узнаем на следующем уроке.',
        "We click: Components shows false, true, false. Let me put it on the page. Oh, it's empty! React doesn't write true and false. We'll learn how to show them next lesson.")
    ],
    help: [
      L3("Undov belgisiga va Components oynasida qiymat almashishiga qarang.", 'Посмотри на восклицательный знак и на то, как меняется значение в окне Components.', 'Look at the exclamation mark and at how the value switches in the Components window.'),
      L3("Undov belgisi boolean qiymatni teskarisiga aylantiradi.", 'Восклицательный знак превращает значение boolean в обратное.', 'The exclamation mark turns a boolean value into its opposite.'),
      L3("Chiroq tugmasi kabi: bir bosish yoqadi, yana bir bosish o'chiradi.", 'Как выключатель света: одно нажатие включает, ещё одно выключает.', 'Like a light switch: one press turns it on, another turns it off.')
    ],
    ask: L3("Kuzating: qalqon tugmasi", 'Смотри: кнопка щита', 'Watch: the shield button'),
    askDone: L3("Undov belgisi qiymatni teskarisiga almashtiradi", 'Восклицательный знак меняет значение на обратное', 'The exclamation mark flips the value'),
    flip: L3("shield qiymati", 'значение shield', 'shield value')
  },
  s5: {
    eyebrow: L3("Nima chiqadi?", 'Что выйдет?', 'What comes out?'),
    ask: L3("Nima chiqadi? Variantni tanlang", 'Что выйдет? Выбери вариант', 'What comes out? Choose an option'),
    askTwin: L3("Yana bittasi: bu kodda nima chiqadi?", 'Ещё один: что выйдет с этим кодом?', 'One more: what comes out with this code?'),
    askDone: L3("Turni va set necha marta chaqirilishini kuzating", 'Следи за типом и за тем, сколько раз вызван set', 'Watch the type and how many times set is called'),
    act: L3("Tugma {n} marta bosiladi", 'Кнопку нажмут {n} раз', 'The button is clicked {n} times'),
    right: L3("To'ppa-to'g'ri! Holat turlarini va o'zgarishini tushundingiz.", 'В точку! Теперь ясны и типы состояния, и то, как оно меняется.', 'Spot on! You understood the state types and how state changes.'),
    no: L3("Boshlang'ich qiymat turiga va set nechta marta chaqirilishiga qarang.", 'Посмотри на тип начального значения и на то, сколько раз вызывается set.', 'Look at the type of the starting value and how many times set is called.')
  },
  s6: {
    eyebrow: L3("Navbat", 'Очередь', 'The queue'),
    say: [
      L3("Endi topishmoq. coins qutisi shu chizilish uchun qotib qolgan: unda yuz. Ikkala qator ham yuz qo'shuv o'n deydi, demak, ikkalasi ham yuz o'n so'raydi.",
        'Теперь загадка. Коробка coins застыла на эту отрисовку: в ней сто. Обе строки говорят «сто плюс десять», значит, обе просят сто десять.',
        'Now the riddle. The coins box is frozen for this render: it holds a hundred. Both lines say a hundred plus ten, so both ask for a hundred and ten.'),
      L3("Yechim: set funksiyasiga son emas, kichik strelkali funksiya beramiz. React unga eng so'nggi qiymatni beradi. Birinchisi yuz o'n qiladi, ikkinchisi yuz yigirma.",
        'Решение: даём функции set не число, а маленькую стрелочную функцию. React передаёт ей самое свежее значение. Первая делает сто десять, вторая сто двадцать.',
        'The fix: we give the set function not a number but a small arrow function. React passes it the newest value. The first makes a hundred and ten, the second a hundred and twenty.')
    ],
    help: [
      L3("Navbatga qarang: har bir funksiya oldingisining natijasini oladi.", 'Посмотри на очередь: каждая функция получает результат предыдущей.', 'Look at the queue: each function gets the result of the one before.'),
      L3("Yangi qiymat eskisidan hisoblansa, set ichiga funksiya beramiz.", 'Если новое значение считается из старого, в set передаём функцию.', 'If the new value is calculated from the old one, we pass a function into set.'),
      L3("Navbatda turgandek: har kim oldingi odamdan keyin kiradi.", 'Как в очереди: каждый заходит после предыдущего.', 'Like standing in a queue: each person goes in after the one before.')
    ],
    ask: L3("Kuzating: navbatda nima bo'lyapti", 'Смотри: что происходит в очереди', 'Watch: what happens in the queue'),
    askDone: L3("set ichidagi funksiya eng so'nggi qiymatni oladi", 'Функция внутри set получает самое свежее значение', 'The function inside set gets the newest value'),
    q: { res: L3("Natija", 'Итог', 'Result'), num: L3("son", 'число', 'number'), fn: L3("funksiya", 'функция', 'function'), got: L3("oldi", 'получила', 'got') }
  },
  s7: {
    eyebrow: L3("Funksiya bilan", 'Через функцию', 'With a function'),
    ask: [
      L3("Ikki marta bonus ishlasin: set ichiga strelkali funksiya yozing", 'Пусть двойной бонус работает: напиши в set стрелочную функцию', 'Make the double bonus work: write an arrow function inside set'),
      L3("Qalqon tugmasini ham funksiya bilan yozing", 'Кнопку щита тоже напиши через функцию', 'Write the shield button with a function too')
    ],
    askDone: L3("Bonus ham, qalqon ham funksiya bilan ishlayapti", 'И бонус, и щит работают через функцию', 'Both the bonus and the shield work with a function'),
    ph: L3("funksiya", 'функция', 'function'),
    hints: [
      [L3("set ichiga son emas, funksiya kerak. U nimani oladi?", 'В set нужно не число, а функция. Что она получает?', 'set needs a function, not a number. What does it get?'),
        L3("Funksiya eng so'nggi qiymatni parametr qilib oladi va o'n qo'shib qaytaradi.", 'Функция получает самое свежее значение параметром и возвращает его плюс десять.', 'The function gets the newest value as a parameter and returns it plus ten.'),
        L3("Yozing: qavsda c, strelka, c qo'shuv o'n.", 'Напиши: в скобках c, стрелка, c плюс десять.', 'Write: c in parentheses, an arrow, c plus ten.')],
      [L3("Qalqonni teskarisiga aylantiradigan funksiya kerak.", 'Нужна функция, которая переворачивает щит.', 'You need a function that flips the shield.'),
        L3("Funksiya hozirgi qiymatni oladi va undov belgisi bilan qaytaradi.", 'Функция получает текущее значение и возвращает его с восклицательным знаком.', 'The function gets the current value and returns it with an exclamation mark.'),
        L3("Yozing: qavsda s, strelka, undov belgisi va s.", 'Напиши: в скобках s, стрелка, восклицательный знак и s.', 'Write: s in parentheses, an arrow, an exclamation mark and s.')]
    ],
    no: {
      noArrow: L3("c degan quti yo'q. Uni strelkali funksiyaning parametri qilib yozing.", 'Коробки c нет. Сделай её параметром стрелочной функции.', 'There is no box called c. Make it the parameter of an arrow function.'),
      old: L3("Hechqisi yo'q! coins qutisi eski qiymatni beryapti, shuning uchun faqat o'n qo'shildi. Funksiya parametrini ishlating.", 'Ничего страшного! Коробка coins даёт старое значение, поэтому прибавилось только десять. Используй параметр функции.', 'No problem! The coins box gives the old value, so only ten was added. Use the function parameter.'),
      str: L3("Unday emas: o'n qo'shtirnoq ichida, son yopishib qoldi.", 'Не так: десять в кавычках, и число приклеилось.', 'Not like that: ten is in quotes, so the number got glued on.'),
      noFn: L3("Natija to'g'ri, lekin har bir qator o'n qo'shishi kerak. set ichiga strelkali funksiya yozing.", 'Итог верный, но каждая строка должна прибавлять десять. Напиши в set стрелочную функцию.', 'The result is right, but each line should add ten. Write an arrow function inside set.'),
      stuck: L3("Hechqisi yo'q! Qalqon almashmayapti. Funksiya teskarisini qaytarayaptimi?", 'Ничего страшного! Щит не переключается. Функция возвращает обратное значение?', 'No problem! The shield does not switch. Does the function return the opposite?'),
      noArrow2: L3("Bunday quti yo'q. Uni strelkali funksiyaning parametri qilib yozing.", 'Такой коробки нет. Сделай её параметром стрелочной функции.', 'There is no such box. Make it the parameter of an arrow function.'),
      other: L3("Unday emas. Sahifaga va Components oynasiga qarang, keyin yana urinib ko'ring.", 'Не так. Посмотри на страницу и в окно Components, потом попробуй ещё раз.', 'Not like that. Look at the page and the Components window, then try again.'),
      syntax: L3("Hechqisi yo'q! Qavslar va strelkaga qarang: nimadir ochiq qolgan.", 'Ничего страшного! Посмотри на скобки и стрелку: что-то осталось незакрытым.', 'No problem! Look at the brackets and the arrow: something was left open.'),
      empty: L3("Oldin maydonga yozing.", 'Сначала напиши в поле.', 'Write in the field first.'),
      cyr: L3("Kodda faqat lotin harflari bo'ladi. Klaviaturani almashtiring.", 'В коде только латинские буквы. Переключи клавиатуру.', 'Code uses only Latin letters. Switch your keyboard.')
    },
    okBang: L3("Ishladi! Bitta set bo'lsa, shunday yozsa ham bo'ladi.", 'Сработало! Когда set один, можно писать и так.', 'It worked! With just one set, you can write it this way too.'),
    ok: L3("Barakalla! Endi bonus haqiqatan ikki marta.", 'Молодец! Теперь бонус и правда двойной.', 'Well done! Now the bonus really is double.')
  },
  s8: {
    eyebrow: L3("Topib tuzating", 'Найди и почини', 'Find and fix'),
    ask: L3("Buzilgan qatorni bosing va tuzating", 'Нажми сломанную строку и почини её', 'Click the broken line and fix it'),
    askFix: L3("To'g'ri qatorni tanlang", 'Выбери правильную строку', 'Choose the right line'),
    askDone: L3("Uchta xato tuzatildi", 'Три ошибки исправлены', 'Three bugs fixed'),
    hints: [
      L3("Sahifaga, konsolga va Components oynasiga qarang.", 'Посмотри на страницу, в консоль и в окно Components.', 'Look at the page, the console and the Components window.'),
      L3("Qaysi holat noto'g'ri turda yoki o'zgarmayapti?", 'Какое состояние не того типа или не меняется?', 'Which state has the wrong type or does not change?')
    ],
    last: [
      L3("Ism holatida qo'shtirnoq yo'q.", 'В состоянии имени нет кавычек.', 'The name state has no quotes.'),
      L3("toggle ichida qalqon teskarisiga aylanmayapti.", 'Внутри toggle щит не переворачивается.', 'Inside toggle the shield is not flipped.'),
      L3("Tanga holati matn bo'lib qolgan: qo'shtirnoqqa qarang.", 'Состояние монет стало текстом: посмотри на кавычки.', 'The coins state has become text: look at the quotes.')
    ],
    no: {
      below: L3("Bu qator yaxshi. Boshqasini qarang.", 'Эта строка в порядке. Посмотри другую.', 'This line is fine. Look at another one.'),
      elsewhere: L3("Bu qator birni to'g'ri qo'shyapti. Tanga qayerda matn bo'lib qolgan?", 'Эта строка прибавляет единицу правильно. Где монеты стали текстом?', 'This line adds one correctly. Where did the coins become text?'),
      fix: L3("Hechqisi yo'q! Sahifaga va Components oynasiga qarang: hali to'g'ri emas. Boshqasini tanlang.", 'Ничего страшного! Посмотри на страницу и в окно Components: пока неверно. Выбери другую.', 'No problem! Look at the page and the Components window: not right yet. Choose another one.')
    },
    ok: L3("Barakalla! Profil yana to'g'ri.", 'Молодец! Профиль снова в порядке.', 'Well done! The profile is right again.')
  },
  s9: {
    eyebrow: L3("O'z profilingiz", 'Свой профиль', 'Your own profile'),
    say: [
      L3("Endi o'z profilingizni yasang! O'z ismingizni holatga yozing. Super bonus uch marta besh tanga qo'shsin. Qalqon tugmasi esa kiyib-yechsin.",
        'Теперь сделай свой профиль! Запиши в состояние своё имя. Пусть супербонус три раза прибавляет по пять монет. А кнопка щита надевает и снимает его.',
        'Now make your own profile! Put your own name into state. Let the super bonus add five coins three times. And let the shield button put it on and take it off.')
    ],
    ask: L3("Ism holatini, super bonusni va qalqon tugmasini yozing", 'Напиши состояние имени, супербонус и кнопку щита', 'Write the name state, the super bonus and the shield button'),
    askDone: L3("Profilingiz tayyor", 'Твой профиль готов', 'Your profile is ready'),
    ph1: L3("ism", 'имя', 'name'),
    ph2: L3("funksiya", 'функция', 'function'),
    ph3: L3("qalqon", 'щит', 'shield'),
    hints: [
      L3("Uchta maydon: ism, bonus va qalqon. Har biri qanday turda?", 'Три поля: имя, бонус и щит. Какого они типа?', 'Three fields: the name, the bonus and the shield. What type is each?'),
      L3("Ism qo'shtirnoqda. Bonus uchun set ichiga funksiya, u besh qo'shadi. Qalqon undov belgisi bilan teskarisiga.", 'Имя в кавычках. Для бонуса в set функция, которая прибавляет пять. Щит переворачивается восклицательным знаком.', 'The name goes in quotes. For the bonus, a function inside set that adds five. The shield flips with an exclamation mark.'),
      L3("Pastdagi namunaga qarang va o'zingiz yozing.", 'Посмотри на образец внизу и напиши сам.', 'Look at the sample below and write it yourself.')
    ],
    no: {
      bonusOld: L3("Super bonus faqat besh qo'shdi. Har bir qo'shishga funksiya bering.", 'Супербонус прибавил только пять. Дай функцию каждому прибавлению.', 'The super bonus added only five. Give each addition a function.'),
      shieldStuck: L3("Hechqisi yo'q! Qalqon almashmayapti. Undov belgisi joyidami?", 'Ничего страшного! Щит не переключается. Восклицательный знак на месте?', 'No problem! The shield does not switch. Is the exclamation mark in place?'),
      noQuotes: L3("Qo'shtirnoqsiz ism quti nomi bo'lib qoldi. Ismni qo'shtirnoq ichida yozing.", 'Без кавычек имя стало названием коробки. Напиши имя в кавычках.', 'Without quotes the name became the name of a box. Write the name in quotes.'),
      noName: L3("Hechqisi yo'q! Ism matn bo'lsin: qo'shtirnoq ichida bir nechta harf.", 'Ничего страшного! Имя должно быть текстом: несколько букв в кавычках.', 'No problem! The name should be text: a few letters in quotes.'),
      bonusOther: L3("Unday emas: har bir qator besh qo'shsin, jami o'n besh.", 'Не так: пусть каждая строка прибавляет пять, всего пятнадцать.', 'Not like that: each line should add five, fifteen in total.'),
      noFn: L3("Natija to'g'ri, lekin har bir qator besh qo'shishi kerak. set ichiga funksiya yozing.", 'Итог верный, но каждая строка должна прибавлять пять. Напиши в set функцию.', 'The result is right, but each line should add five. Write a function inside set.'),
      assign: L3("Unday emas: holatni teng belgisi bilan o'zgartirib bo'lmaydi. set funksiyasini chaqiring.", 'Не так: состояние нельзя менять знаком равно. Вызови функцию set.', 'Not like that: you cannot change state with an equals sign. Call the set function.'),
      crash: L3("Konsolda qizil yozuv chiqdi. Uni o'qing va nomlarni tekshiring.", 'В консоли появилась красная запись. Прочитай её и проверь имена.', 'A red message appeared in the console. Read it and check the names.'),
      syntax: L3("Hechqisi yo'q! Qavslar va qo'shtirnoqlarga qarang: nimadir ochiq qolgan.", 'Ничего страшного! Посмотри на скобки и кавычки: что-то осталось незакрытым.', 'No problem! Look at the brackets and quotes: something was left open.'),
      empty: L3("Uchala maydonni ham to'ldiring.", 'Заполни все три поля.', 'Fill in all three fields.'),
      cyr: L3("Kodda faqat lotin harflari bo'ladi. Klaviaturani almashtiring.", 'В коде только латинские буквы. Переключи клавиатуру.', 'Code uses only Latin letters. Switch your keyboard.')
    },
    checks: [
      L3("Ism matn", 'Имя это текст', 'The name is text'),
      L3("Bonus o'n besh qo'shadi", 'Бонус прибавляет пятнадцать', 'The bonus adds fifteen'),
      L3("Qalqon almashadi", 'Щит переключается', 'The shield switches')
    ],
    ok: L3("Ajoyib! Profilingiz to'liq ishlayapti.", 'Отлично! Твой профиль полностью работает.', 'Excellent! Your profile fully works.')
  },
  e1: {
    eyebrow: L3("Xulosa", 'Итог', 'Summary'),
    say: [
      L3("Esingizdami, set ikki marta yozilsa, ikki marta qo'shiladi degandim? Adashibman! Ikkalasi eski qiymatni ko'rdi. Eskisidan hisoblansa, set'ga funksiya beramiz.",
        'Помнишь, я говорил, что два set прибавят два раза? Я ошибся! Оба видели старое значение. Если новое считается из старого, в set даём функцию.',
        'Remember I said two set calls would add twice? I was wrong! Both saw the old value. If the new value comes from the old one, we give set a function.'),
      L3("Har bir ma'lumotga o'z holati: matn qo'shtirnoqda, son va false esa qo'shtirnoqsiz. Undov belgisi bilan qiymat teskarisiga almashadi.",
        'У каждого сведения своё состояние: текст в кавычках, а число и false без кавычек. Восклицательный знак меняет значение на обратное.',
        'Each piece of data has its own state: text in quotes, numbers and false without quotes. The exclamation mark flips the value to its opposite.'),
      L3("Qalqon bor-yo'qligini sahifada qanday ko'rsatamiz? Keyingi darsda shartli ko'rsatishni o'rganamiz!",
        'Как показать на странице, есть щит или нет? На следующем уроке изучим условный рендеринг!',
        'How do we show on the page whether there is a shield? In the next lesson we will learn conditional rendering!')
    ],
    ask: L3("Siz bir nechta holat bilan ishlashni o'rgandingiz", 'Теперь ты умеешь работать с несколькими состояниями', 'You learned to work with several states'),
    roles: {
      many: L3("bir nechta holat", 'несколько состояний', 'several states'),
      types: L3("\"matn\" / false / 100", '"текст" / false / 100', '"text" / false / 100'),
      bang: L3("!qiymat", '!значение', '!value'),
      fn: L3("(c) => c + 10", '(c) => c + 10', '(c) => c + 10')
    }
  }
};
