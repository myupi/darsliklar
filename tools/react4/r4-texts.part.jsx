// Тексты Урока 4 курса React «Данные в JSX». Узбекский — дословно из docs/resheniya-react/urok-04.md (раздел 3), русский и
// английский — тем же смыслом. Сверх решения (печатное и подсказки): eyebrow, askDone, askTwin, askWait, s4.no.empty / other,
// s5–s6 ask, s7.no.place, s8.askFix / no.fix / ok3, s9.no.* кроме byHand, подсказки S4, S7, S8, S9, чек-лист, плашки итога.
const C = {
  s1: {
    eyebrow: L3('Ism qutida', 'Имя в коробке', 'The name in a box'),
    say: [
      L3("Kartochkamiz tayyor, lekin ism qo'lda yozilgan. Qahramon o'zgarsa, kodni qidirib yuramizmi? Ismni qutiga solib qo'ydim: name qutisi.",
        'Карточка готова, но имя написано вручную. Если герой сменится, будем искать его по всему коду? Я положил имя в коробку: коробка name.',
        'Our card is ready, but the name is typed by hand. If the hero changes, will we hunt for it all over the code? I put the name in a box: the name box.'),
      L3("Sarlavhaga esa name deb yozdim. Men aniq bilaman: React qutini o'zi topadi va ichidagi ismni chiqaradi. Qani, «Saqlash»ni bosib ko'ring-chi.",
        'А в заголовок написал name. Я точно знаю: React сам найдёт коробку и покажет имя из неё. Ну-ка, нажми «Сохранить».',
        'And in the heading I wrote name. I know for sure: React will find the box itself and show the name inside. Go on, press «Save».'),
      L3("Voy, sahifada name so'zining o'zi chiqdi! React buni oddiy matn deb o'yladi. Qutini qanday chaqiramiz? Hozir ko'ramiz.",
        'Ой, на странице появилось само слово name! React решил, что это обычный текст. Как позвать коробку? Сейчас увидим.',
        'Oops, the word name itself showed up on the page! React thought it was plain text. How do we call the box? Let us see.')
    ],
    ask: L3("«Saqlash»ni bosing", 'Нажми «Сохранить»', 'Press «Save»'),
    askWait: L3("Kuzating: Kodi ismni qutiga solyapti", 'Смотри: Коди кладёт имя в коробку', 'Watch: Kodi is putting the name in a box'),
    askDone: L3("Topishmoq: React teg ichidagi name so'zini quti deb biladimi?", 'Загадка: React считает слово name в теге коробкой?', 'Riddle: does React treat the word name inside a tag as the box?')
  },
  s2: {
    eyebrow: L3('Jingalak qavs', 'Фигурные скобки', 'Curly braces'),
    ask: L3("Kuzating: name so'zi qavs ichida", 'Смотри: слово name в скобках', 'Watch: the word name in braces'),
    askDone: L3("Jingalak qavs ichida quti, qavssiz so'z matn", 'В фигурных скобках коробка, без скобок слово — текст', 'In curly braces it is the box, without them it is text'),
    steps: [
      L3("Qutini chaqirish uchun JSX'da jingalak qavslar bor. name so'zini ular ichiga olamiz va mana, sahifada Kodi chiqdi!",
        'Чтобы позвать коробку, в JSX есть фигурные скобки. Берём слово name в них, и вот, на странице появился Kodi!',
        'To call the box, JSX has curly braces. We put the word name inside them, and there, Kodi appeared on the page!'),
      L3("Endi qutidagi ismni Robo qilaman. Kartochka o'zi o'zgardi! Demak, topishmoqning javobi shu: qavssiz so'z oddiy matn, jingalak qavs ichida esa quti.",
        'Теперь меняю имя в коробке на Robo. Карточка поменялась сама! Значит, ответ на загадку такой: слово без скобок — обычный текст, а в фигурных скобках — коробка.',
        'Now I change the name in the box to Robo. The card changed by itself! So here is the answer to the riddle: a word without braces is plain text, and inside curly braces it is the box.')
    ],
    help: [
      L3("Sarlavhadagi jingalak qavslarga va sahifadagi ismga qarang.", 'Посмотри на фигурные скобки в заголовке и на имя на странице.', 'Look at the curly braces in the heading and at the name on the page.'),
      L3("Jingalak qavs ichida JavaScript ishlaydi: React qutining qiymatini qo'yadi.", 'Внутри фигурных скобок работает JavaScript: React ставит значение коробки.', 'Inside curly braces JavaScript works: React puts in the value of the box.'),
      L3("Telefondagi o'yin hisobi kabi: so'z o'sha, raqam esa o'zgarib turadi.", 'Как счёт в игре на телефоне: слово то же, а число меняется.', 'Like the score in a phone game: the word stays, the number keeps changing.')
    ]
  },
  s3: {
    eyebrow: L3('Oldindan ayting', 'Угадай заранее', 'Guess first'),
    ask: L3("Sahifada nima chiqadi? Variantni tanlang", 'Что появится на странице? Выбери вариант', 'What will appear on the page? Pick an option'),
    askTwin: L3("Yana bittasi: sahifada nima chiqadi?", 'Ещё один: что появится на странице?', 'One more: what will appear on the page?'),
    askDone: L3("Uchchalasi topildi", 'Все три угаданы', 'All three guessed'),
    right: L3("To'ppa-to'g'ri! Jingalak qavs ichidagi ifoda hisoblanadi, natijasi sahifaga chiqadi.", 'В точку! Выражение в фигурных скобках вычисляется, результат появляется на странице.', 'Spot on! The expression in curly braces is calculated, and the result appears on the page.'),
    no: L3("Qavs bormi, yo'qmi, shunga qarang: qavssiz so'z matn bo'lib chiqadi.", 'Смотри, есть ли скобки: слово без скобок выходит текстом.', 'Check whether there are braces: a word without braces comes out as text.')
  },
  s4: {
    eyebrow: L3('Qutini chaqiramiz', 'Зовём коробку', 'Calling the box'),
    ask: [
      L3("Sarlavhaga name qutisidagi ismni chiqaring", 'Выведи в заголовок имя из коробки name', 'Show the name from the name box in the heading'),
      L3("Endi kuchni power qutisidan chiqaring", 'Теперь выведи силу из коробки power', 'Now show the power from the power box')
    ],
    askDone: L3("Ism ham, kuch ham qutidan keldi", 'И имя, и сила пришли из коробок', 'Both the name and the power came from the boxes'),
    no: {
      empty: L3("Maydon bo'sh. Qutini chaqiradigan kodni yozing.", 'Поле пустое. Напиши код, который зовёт коробку.', 'The field is empty. Type the code that calls the box.'),
      cyr: L3("Klaviatura kirill harflarida yozyapti. Uni lotin harflariga o'tkazing.", 'Клавиатура печатает русскими буквами. Переключи её на английскую раскладку.', 'The keyboard is typing Cyrillic letters. Switch it to the English layout.'),
      noBraces: L3("Qavssiz yozilgan so'z sahifaga matn bo'lib chiqdi. Qutini jingalak qavs bilan chaqiring.", 'Слово без скобок вышло на страницу текстом. Позови коробку фигурными скобками.', 'The word without braces came out on the page as text. Call the box with curly braces.'),
      dollar: L3("Hechqisi yo'q! Dollar belgisi teskari qo'shtirnoqli shablonda kerak edi. JSX'da u sahifaga oddiy belgi bo'lib chiqdi.", 'Ничего страшного! Знак доллара нужен был в шаблоне с обратными кавычками. В JSX он вышел на страницу обычным знаком.', 'No problem! The dollar sign was needed in a template with backticks. In JSX it came out on the page as a plain character.'),
      quotes: L3("Unday emas: qo'shtirnoqlar ham sahifaga chiqib qoldi. Faqat jingalak qavs yetarli.", 'Не так: кавычки тоже вышли на страницу. Хватит одних фигурных скобок.', 'Not like that: the quotes came out on the page too. Curly braces alone are enough.'),
      caseName: L3("Hechqisi yo'q! Brauzer bunday qutini topmadi. Katta va kichik harfga qarang.", 'Ничего страшного! Браузер не нашёл такую коробку. Посмотри на большие и маленькие буквы.', 'No problem! The browser did not find such a box. Look at capital and small letters.'),
      byHand: L3("Siz qiymatni qo'lda yozdingiz. Quti o'zgarsa, sahifa eski qoladi. Qutining nomini yozing.", 'Здесь значение вписано вручную. Если коробка изменится, страница останется старой. Напиши имя коробки.', 'You typed the value by hand. If the box changes, the page stays old. Type the name of the box.'),
      other: L3("Unday emas: sahifada boshqa narsa chiqdi. Qutining nomini jingalak qavs ichiga yozing.", 'Не так: на странице вышло другое. Напиши имя коробки внутри фигурных скобок.', 'Not like that: something else came out on the page. Type the name of the box inside curly braces.')
    },
    ok: L3("Barakalla! Qutidagi qiymat sahifaga chiqdi.", 'Молодец! Значение из коробки появилось на странице.', 'Well done! The value from the box appeared on the page.'),
    hints: [
      L3("Oldingi ekranda name so'zi nima ichida turgan edi?", 'Внутри чего стояло слово name на прошлом экране?', 'What was the word name inside on the last screen?'),
      L3("Qutining nomini jingalak qavs ichiga yozing.", 'Напиши имя коробки внутри фигурных скобок.', 'Type the name of the box inside curly braces.'),
      L3("Kod ostidagi namunaga qarang: jingalak qavs, qutining nomi, yana jingalak qavs. Shuni yozing.", 'Посмотри на образец под кодом: фигурная скобка, имя коробки, ещё фигурная скобка. Напиши это.', "Look at the sample under the code: a curly brace, the name of the box, another curly brace. Type that.")
    ]
  },
  s5: {
    eyebrow: L3('Obyekt va ifodalar', 'Объект и выражения', 'Object and expressions'),
    ask: L3("Kuzating: obyekt nuqta bilan o'qiladi", 'Смотри: объект читаем через точку', 'Watch: we read the object with a dot'),
    askDone: L3("Qavsga aniq qiymat beradigan ifoda yoziladi", 'В скобки пишут выражение, которое даёт значение', 'In the braces we write an expression that gives a value'),
    steps: [
      L3("Qahramon haqida ma'lumot ko'p bo'lsa, obyekt qulay. Esingizdami, JavaScript'da nuqta bilan o'qirdik? JSX'da ham xuddi shunday: hero nuqta name.",
        'Если о герое много данных, удобен объект. Помнишь, в JavaScript мы читали через точку? В JSX так же: hero точка name.',
        'When there is a lot of data about a hero, an object is handy. Remember how we read it with a dot in JavaScript? In JSX it is the same: hero dot name.'),
      L3("Qavs ichida hisoblasa ham bo'ladi: kuchni ikkiga ko'paytiramiz, tangalarga yigirma qo'shamiz. Natija darrov sahifada.",
        'В скобках можно и считать: умножаем силу на два, к монетам прибавляем двадцать. Результат сразу на странице.',
        'You can calculate inside the braces too: we multiply the power by two and add twenty to the coins. The result is on the page at once.'),
      L3("Lekin obyektni butunligicha qo'ysak, sahifa oppoq bo'lib qoladi, konsolda esa qizil xato chiqadi. React obyektni sahifaga chiza olmaydi, unga aniq qiymat kerak.",
        'Но если поставить объект целиком, страница станет белой, а в консоли появится красная ошибка. React не умеет рисовать объект на странице, ему нужно конкретное значение.',
        'But if we put the whole object, the page turns white and a red error appears in the console. React cannot draw an object on the page, it needs a specific value.')
    ],
    help: [
      L3("Nuqtadan keyingi so'zga qarang: obyektdan aynan shu qiymat olinadi.", 'Посмотри на слово после точки: из объекта берётся именно это значение.', 'Look at the word after the dot: exactly that value is taken from the object.'),
      L3("Jingalak qavsga matn yoki son beradigan ifoda yoziladi.", 'В фигурные скобки пишут выражение, которое даёт текст или число.', 'In curly braces we write an expression that gives text or a number.'),
      L3("Ryukzakni emas, ichidan bitta narsani olib ko'rsatgandek.", 'Как будто показываешь не весь рюкзак, а одну вещь из него.', 'Like showing not the whole backpack, but one thing taken out of it.')
    ]
  },
  s6: {
    eyebrow: L3('Atributlar', 'Атрибуты', 'Attributes'),
    ask: L3("Kuzating: src atributi va qo'shtirnoq", 'Смотри: атрибут src и кавычки', 'Watch: the src attribute and quotes'),
    askDone: L3("Atributga ma'lumot qavs bilan, qo'shtirnoqsiz beriladi", 'Данные в атрибут дают в скобках, без кавычек', 'Data goes into an attribute in braces, without quotes'),
    steps: [
      L3("Atributlar ham ma'lumotdan olinadi. Rasm manzilini src atributiga jingalak qavs bilan beramiz. Qo'shtirnoq kerak emas.",
        'Атрибуты тоже берут из данных. Адрес картинки даём атрибуту src в фигурных скобках. Кавычки не нужны.',
        'Attributes can come from data too. We give the picture address to the src attribute in curly braces. No quotes needed.'),
      L3("Qo'shtirnoq qo'ysam-chi? Rasm sindi! Brauzer hero.photo degan faylni qidirdi. Qavsni qo'shtirnoq ichiga olsam ham, xuddi shunday sinadi.",
        'А если поставить кавычки? Картинка сломалась! Браузер искал файл с именем hero.photo. Если взять скобки в кавычки, она сломается так же.',
        'What if I add quotes? The picture broke! The browser looked for a file called hero.photo. If I put the braces inside quotes, it breaks the same way.')
    ],
    help: [
      L3("src atributiga qarang: qavs bor, qo'shtirnoq yo'q.", 'Посмотри на атрибут src: скобки есть, кавычек нет.', 'Look at the src attribute: there are braces, there are no quotes.'),
      L3("Qo'shtirnoq bu matn degani, jingalak qavs esa JavaScript.", 'Кавычки значат текст, а фигурные скобки — JavaScript.', 'Quotes mean text, and curly braces mean JavaScript.'),
      L3("Manzil o'rniga «manzil» so'zini yozib yuborgandek.", 'Как будто вместо адреса написать само слово «адрес».', 'Like writing the word «address» instead of the address itself.')
    ]
  },
  s7: {
    eyebrow: L3("Rasmni yig'amiz", 'Собираем картинку', 'Building the picture'),
    ask: L3("Rasm tegini to'g'ri bo'laklar bilan yig'ing", 'Собери тег картинки из верных кусочков', 'Build the picture tag from the right pieces'),
    askDone: L3("Rasm ham, alt ham obyektdan keldi", 'И картинка, и alt пришли из объекта', 'Both the picture and the alt came from the object'),
    no: {
      quoted: L3("Hechqisi yo'q! Qo'shtirnoq ichida bu oddiy matn bo'lib qoldi. Jingalak qavsli bo'lakni tanlang.", 'Ничего страшного! В кавычках это осталось обычным текстом. Выбери кусочек с фигурными скобками.', 'No problem! Inside quotes it stayed plain text. Pick a piece with curly braces.'),
      caseKey: L3("Obyektda bunday xususiyat yo'q, katta harfga qarang.", 'В объекте нет такого свойства, посмотри на большую букву.', 'The object has no such property, look at the capital letter.'),
      dollar: L3("Unday emas: dollar belgisi JSX atributida kerak emas.", 'Не так: знак доллара в атрибуте JSX не нужен.', 'Not like that: the dollar sign is not needed in a JSX attribute.'),
      place: L3("Bo'lak to'g'ri, faqat joyi boshqa: src'ga rasm manzili, alt'ga ism kerak.", 'Кусочек верный, но место другое: в src нужен адрес картинки, а в alt — имя.', 'The piece is right, but its place is different: src needs the picture address, and alt needs the name.')
    },
    ok: L3("Juda zo'r! Rasm ham, alt matni ham obyektdan keldi.", 'Отлично! И картинка, и текст alt пришли из объекта.', 'Great! Both the picture and the alt text came from the object.'),
    hints: [
      L3("Qaysi bo'laklarda jingalak qavs bor, qo'shtirnoq yo'q?", 'В каких кусочках есть фигурные скобки и нет кавычек?', 'Which pieces have curly braces and no quotes?'),
      L3("src'ga hero.photo, alt'ga hero.name kerak.", 'В src нужен hero.photo, в alt — hero.name.', 'src needs hero.photo, alt needs hero.name.'),
      L3("Oldin jingalak qavsli hero.photo bo'lagini bosing, keyin jingalak qavsli hero.name bo'lagini.", 'Сначала нажми кусочек hero.photo в фигурных скобках, потом hero.name в фигурных скобках.', "First tap the piece hero.photo in curly braces, then hero.name in curly braces.")
    ],
    srcSlot: L3('src uchun bo\'lak', 'кусочек для src', 'piece for src'),
    altSlot: L3('alt uchun bo\'lak', 'кусочек для alt', 'piece for alt')
  },
  s8: {
    eyebrow: L3('Topib tuzating', 'Найди и почини', 'Find and fix'),
    ask: L3("Buzilgan qatorni bosing va tuzating", 'Нажми сломанную строку и почини её', 'Tap the broken line and fix it'),
    askFix: L3("To'g'ri variantni tanlang", 'Выбери верный вариант', 'Pick the right option'),
    askDone: L3("Uchchala qator tuzatildi", 'Все три строки исправлены', 'All three lines are fixed'),
    r: [
      null,
      null,
      { say: L3("Qarang, tangalar umuman chiqmayapti, qizil oyna ham yo'q. Bunday jimlik xatodan ham xavfliroq. Obyektda coin degan xususiyat bormi?",
        'Смотри, монеты вообще не выводятся, и красного окна тоже нет. Такая тишина опаснее ошибки. Есть ли в объекте свойство coin?',
        'Look, the coins do not show at all, and there is no red window either. Such silence is more dangerous than an error. Does the object have a coin property?') }
    ],
    no: {
      below: L3("Bu qator yaxshi ishlayapti. Boshqasini qarang.", 'Эта строка работает хорошо. Посмотри другую.', 'This line works fine. Look at another one.'),
      fix: L3("Hechqisi yo'q! Bu variant ham ishlamaydi. Sahifaga qarang va boshqasini tanlang.", 'Ничего страшного! Этот вариант тоже не работает. Посмотри на страницу и выбери другой.', 'No problem! This option does not work either. Look at the page and pick another.')
    },
    ok: L3("Barakalla! Endi hammasi joyida.", 'Молодец! Теперь всё на месте.', 'Well done! Now everything is in place.'),
    hints: [
      L3("Sahifada nima g'alati ko'rinyapti: so'z, singan rasm yoki bo'sh joy?", 'Что на странице выглядит странно: слово, сломанная картинка или пустое место?', 'What looks odd on the page: a word, a broken picture or an empty spot?'),
      L3("Shu narsani chiqaradigan qatorni kodda bosing.", 'Нажми в коде строку, которая это выводит.', 'Tap the line in the code that shows it.')
    ],
    last: [
      L3("h2 turgan qatorni bosing. Keyin hero.name faqat jingalak qavs ichida turgan variantni tanlang.", 'Нажми строку с h2. Потом выбери вариант, где hero.name стоит только в фигурных скобках.', "Tap the line with h2. Then pick the option where hero.name is only in curly braces."),
      L3("img turgan qatorni bosing. Keyin src'da qo'shtirnoq yo'q, faqat jingalak qavs bor variantni tanlang.", 'Нажми строку с img. Потом выбери вариант, где в src нет кавычек, только фигурные скобки.', "Tap the line with img. Then pick the option where src has no quotes, only curly braces."),
      L3("Tanga turgan qatorni bosing. Keyin hero.coins kichik harf bilan yozilgan variantni tanlang.", 'Нажми строку с монетами. Потом выбери вариант, где hero.coins написано маленькими буквами.', "Tap the line with the coins. Then pick the option where hero.coins is in small letters.")
    ]
  },
  s9: {
    eyebrow: L3("O'z qahramoningiz", 'Твой герой', 'Your hero'),
    say: [L3("Endi o'z qahramoningizni yarating! Obyektga ism, kuch va tangalarni yozing, keyin kartochkaga ulardan ism va tangani chiqaring.",
      'Теперь создай своего героя! Впиши в объект имя, силу и монеты, а потом выведи на карточку имя и монеты из него.',
      'Now create your own hero! Write a name, power and coins into the object, then show the name and coins from it on the card.')],
    ask: L3("Obyektni to'ldiring va kartochkaga ism bilan tangani chiqaring", 'Заполни объект и выведи на карточку имя и монеты', 'Fill in the object and show the name and coins on the card'),
    askDone: L3("Qahramon tayyor", 'Герой готов', 'The hero is ready'),
    no: {
      empty: L3("Hamma maydonlarni to'ldiring: ism, kuch, tangalar va kartochkadagi ikki qator.", 'Заполни все поля: имя, сила, монеты и две строки на карточке.', 'Fill in all the fields: name, power, coins and the two lines on the card.'),
      quote: L3("Qo'shtirnoq allaqachon turibdi, ism maydoniga faqat ismni yozing.", 'Кавычки уже стоят, в поле имени пиши только имя.', 'The quotes are already there, type only the name in the name field.'),
      noBraces: L3("Qavssiz yozilgan so'z sahifaga matn bo'lib chiqdi. Obyektni jingalak qavs bilan chaqiring.", 'Слово без скобок вышло на страницу текстом. Позови объект фигурными скобками.', 'The word without braces came out on the page as text. Call the object with curly braces.'),
      dollar: L3("Hechqisi yo'q! Dollar belgisi JSX'da kerak emas, u sahifaga oddiy belgi bo'lib chiqdi.", 'Ничего страшного! Знак доллара в JSX не нужен, он вышел на страницу обычным знаком.', 'No problem! The dollar sign is not needed in JSX, it came out on the page as a plain character.'),
      empty2: L3("Kartochkada bo'sh joy qoldi: obyektda bunday xususiyat yo'q. Nuqtadan keyingi so'zga qarang.", 'На карточке осталось пустое место: в объекте нет такого свойства. Посмотри на слово после точки.', 'An empty spot is left on the card: the object has no such property. Look at the word after the dot.'),
      broke: L3("Hechqisi yo'q! Brauzer bunday qutini topmadi va sahifa oqarib qoldi. Obyekt nomi hero, undan nuqta bilan oling.", 'Ничего страшного! Браузер не нашёл такую коробку, и страница опустела. Объект называется hero, бери из него через точку.', 'No problem! The browser did not find such a box and the page went blank. The object is called hero, take from it with a dot.'),
      wrongKey: L3("Bu boshqa xususiyat. Sarlavhaga ism, pastki qatorga tangalar kerak.", 'Это другое свойство. В заголовок нужно имя, в нижнюю строку — монеты.', 'That is a different property. The heading needs the name, and the bottom line needs the coins.'),
      byHand: L3("Kartochkada son qo'lda yozilgan. Obyekt o'zgarsa, u eskicha qoladi. Obyektdan nuqta bilan oling.", 'На карточке число написано вручную. Если объект изменится, оно останется старым. Бери из объекта через точку.', 'The number on the card is typed by hand. If the object changes, it stays old. Take it from the object with a dot.')
    },
    ok: L3("Ajoyib! Obyektni o'zgartirsangiz, kartochka ham o'zgaradi.", 'Здорово! Изменишь объект — изменится и карточка.', 'Awesome! Change the object, and the card changes too.'),
    hints: [
      L3("Kartochkaga ma'lumotni obyektdan oling: hero, nuqta va xususiyat nomi.", 'Бери данные на карточку из объекта: hero, точка и имя свойства.', 'Take the data for the card from the object: hero, a dot and the property name.'),
      L3("Sarlavhaga hero.name, tangalarga hero.coins, ikkalasi ham jingalak qavs ichida.", 'В заголовок hero.name, в монеты hero.coins, оба в фигурных скобках.', 'The heading gets hero.name, the coins get hero.coins, both inside curly braces.'),
      L3("Kod ostidagi namunaga qarang va ikkala qatorni xuddi shunday yozing.", 'Посмотри на образец под кодом и напиши обе строки так же.', "Look at the sample under the code and type both lines the same way.")
    ],
    checks: [
      L3("Ism obyektdan", 'имя из объекта', 'name from the object'),
      L3("Tangalar obyektdan", 'монеты из объекта', 'coins from the object'),
      L3("Qo'lda yozilgan son yo'q", 'нет чисел вручную', 'no numbers typed by hand')
    ],
    phName: L3('ism', 'имя', 'name'),
    phNum: L3('son', 'число', 'number'),
    phJsx: L3('kod', 'код', 'code'),
    test: L3("Sinov: boshqa qahramon", 'Проверка: другой герой', 'Test: another hero')
  },
  e1: {
    eyebrow: L3('Xulosa', 'Итог', 'Summary'),
    say: [
      L3("Esingizdami, React name so'zini o'zi quti deb biladi degandim? Adashibman! Qutini jingalak qavs bilan chaqiramiz, qavssiz so'z esa oddiy matn.",
        'Помнишь, я говорил, что React сам поймёт, что слово name — это коробка? Я ошибся! Коробку зовём фигурными скобками, а слово без скобок — обычный текст.',
        'Remember I said React would know the word name is the box? I was wrong! We call the box with curly braces, and a word without them is plain text.'),
      L3("Qavs ichida hisoblash mumkin, obyektdan nuqta bilan olish mumkin. Atributga ham qavs bilan beramiz, qo'shtirnoqsiz.",
        'В скобках можно считать, из объекта можно брать через точку. В атрибут тоже даём в скобках, без кавычек.',
        'Inside the braces you can calculate and take from an object with a dot. Attributes get them in braces too, without quotes.'),
      L3("Endi to'rtta qahramon kerak bo'lsa-chi? Kodni to'rt marta ko'chiramizmi? Keyingi darsda o'z komponentimizni yasaymiz!",
        'А если нужно четыре героя? Скопируем код четыре раза? На следующем уроке сделаем свой компонент!',
        'And what if we need four heroes? Copy the code four times? Next lesson we will make our own component!')
    ],
    ask: L3("Kartochkangiz ma'lumotdan chizilyapti", 'Твоя карточка рисуется из данных', 'Your card is drawn from data'),
    roles: {
      braces: L3('jingalak qavs', 'фигурные скобки', 'curly braces'),
      expr: L3('ifoda', 'выражение', 'expression'),
      attr: L3('atribut', 'атрибут', 'attribute'),
      empty: L3("bo'sh joy", 'пустое место', 'empty spot')
    }
  }
};
