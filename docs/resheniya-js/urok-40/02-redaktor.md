Редактор узбекского · Область: Урок 40 JS «Мини-игры со случайностью» (`lessons/javascript/23q2-sluchajnye-znacheniya.jsx`, n: 23, часть 2), шаг 2 «В0»
Запуск: 07.12.2026 · Версия: тексты к `urok-40/01-metodist.md` v1. Без агентов, кратко: ключи, которых нет ниже, — как в черновике или в Уроке 39.

## 1. Ответы методисту
1. **META** — «40-dars. Tasodif bilan mini-o'yinlar».
2. **Игры** — «Kim boshlaydi?» / «Кто начинает?» / “Who goes first?”; «Rang o'yini» / «Игра цветов» / “Color game”; «Bashorat» / «Предсказание» / “Fortune”; «Tosh, qaychi, qog'oz» / «Камень, ножницы, бумага» / “Rock, paper, scissors”.

## 2. Замечания
1. **H2:** первая фраза — мост 39 дословно; вторая — «Kubikdagi formulani massivga moslab ko'rdim.»; конец — «Konsolda kimlar chiqishi mumkin?».
2. **Цвета** в коде — английские имена CSS (`tomato`…); в речи — «qizil», «sariq», «yashil», «binafsha» не называю — говорю «ranglar».
3. **«ehtimol»** для шанса — естественно; «o'ndan bir ehtimol» — в речи без дробей.
4. **«xato», «chaqiruv», «ya'ni»** — нет.

## 3. Тексты

### META, UI, OUT
```
META.lessonTitle → L3("40-dars. Tasodif bilan mini-o'yinlar", 'Урок 40. Мини-игры со случайностью', 'Lesson 40. Mini-games with randomness')
UI.next → L3("Taymer: setTimeout", 'Таймер setTimeout', 'The setTimeout timer')
UI.rolls, minMax, never, fracs, always — Урок 39
OUT.heroes — Урок 37; OUT.gold → L3("Oltin sandiq!", 'Золотой сундук!', 'Golden chest!') · OUT.plain → L3("Oddiy sandiq", 'Обычный сундук', 'Plain chest')
OUT.rps → L3(["Tosh","Qaychi","Qog'oz"], ['Камень','Ножницы','Бумага'], ['Rock','Scissors','Paper'])
OUT.rpsRes → L3(["Durrang","Siz yutdingiz","Kodi yutdi"], ['Ничья','Победа твоя!','Коди победил'], ['Draw','You win','Kodi wins'])
OUT.fortune → L3(["Ha","Yo'q","Balki","Keyinroq so'rang"], ['Да','Нет','Может быть','Спроси позже'], ['Yes','No','Maybe','Ask later'])
OUT.starts → `Birinchi bo'lib ${name} boshlaydi!` / `Первым начинает ${name}!` / `${name} goes first!`
OUT.play → L3("O'ynash", 'Играть', 'Play')
```
RU «Победа твоя!» — без рода ученика.

### H2
```
C.h2.say[0] → L3("Son emas, rang yoki qahramonni tasodifan tanlab bo'ladimi? Kubikdagi formulani massivga moslab ko'rdim: oltining o'rniga massiv uzunligi, oxirida — yana bitta qo'shdim. Konsolda kimlar chiqishi mumkin?",
 'А можно случайно выбрать не число, а цвет или героя? Я подогнал формулу кубика под массив: вместо шести — длина массива, а в конце — снова плюс один. Кто может появиться в консоли?',
 'Can we randomly pick not a number, but a color or a hero? I fitted the die formula to the array: the array’s length instead of six, and plus one at the end again. Who can show up in the console?')
C.h2.right → L3("Topdingiz: Bek, Zuhra yoki undefined.", 'Верно: Боря, Зоя или undefined.', 'Right: Ben, Zoe or undefined.')
C.h2.wrong → L3("Chiqishi mumkin: Bek, Zuhra yoki undefined.", 'Могут появиться: Боря, Зоя или undefined.', 'What can show up: Ben, Zoe or undefined.')
C.h2.say[1] → L3("Undefined chiqdi! Ali esa bir marta ham chiqmadi. Kubikda hammasi zo'r edi-ku!", 'Вышло undefined! А Аня ни разу не выпала. У кубика же всё было отлично!', 'undefined came out! And Ali never came up once. It all worked fine with the die!')
C.h2.askDone → L3("Topishmoq: massivda ham bitta qo'shish kerakmi?", 'Загадка: у массива тоже нужен плюс один?', 'Riddle: does an array need plus one too?')
```

### S1
```
C.s1.say → L3("Keling, indekslarni yuz marta tashlab ko'ramiz.", 'Бросим индексы сто раз.', 'Let’s roll the indexes a hundred times.')
C.s1.riddle → L3("Mana gap nimada! Kubikda sonlar birdan boshlanadi — shuning uchun bitta qo'shgandik. Massivda indekslar noldan boshlanadi. Bitta qo'shsak, nol yo'qoladi — Ali chiqmaydi, oxirida esa bo'sh katak paydo bo'ladi.",
 'Вот в чём дело! У кубика числа с единицы — поэтому мы прибавляли один. А у массива индексы с нуля. Прибавим один — ноль пропадёт: Аня не выпадет, а в конце появится пустая ячейка.',
 'That’s it! On a die, numbers start at one, which is why we added one. In an array, indexes start at zero. Add one and zero disappears: Ali never comes up, and an empty cell appears at the end.')
C.s1.steps[0] → L3("Bitta qo'shmasak — noldan ikkigacha: uchala qahramon ham chiqadi, undefined yo'q.", 'Без плюс одного — от нуля до двух: выпадают все три героя, undefined нет.', 'Without plus one, it’s zero to two: all three heroes come up, no undefined.')
C.s1.steps[1] → L3("Massivga yangi qahramon qo'shdik. Uch deb qo'lda yozsak, u hech chiqmaydi. Massiv uzunligini yozsak — chiqadi.", 'Добавили в массив нового героя. Если написать три руками, он не выпадет никогда. Если длину массива — выпадет.', 'We added a new hero to the array. Write three by hand and they never come up. Write the array’s length, and they do.')
C.s1.help[0] → L3("Chiziqqa va Xotiradagi kataklarga qarang.", 'Смотри на полосу и ячейки в «Памяти».', 'Look at the strip and the cells in Memory.')
C.s1.help[1] → L3("Massiv uzunligiga ko'paytirib, pastga yaxlitlasak — noldan oxirgi indeksgacha istalgan indeks chiqadi.", 'Умножим на длину массива и округлим вниз — выйдет любой индекс от нуля до последнего.', 'Multiply by the array’s length and round down, and you get any index from zero to the last.')
C.s1.help[2] → L3("Hayotda: shapkadan qog'ozcha tortasiz — qog'ozcha qancha bo'lsa, imkoniyat ham shuncha.", 'В жизни: тянешь бумажку из шапки — сколько бумажек, столько и шансов.', 'In real life: you draw a slip from a hat. As many slips, that many chances.')
```

### S2
```
C.s2.say → L3("Endi siz ayting: nimalar chiqishi mumkin?", 'Теперь ты скажи: что может выпасть?', 'Now you say: what can come up?')
C.s2.rounds[0].no.only → L3("To'rtga ko'paytirdik — uchinchi indeks ham chiqadi, u yerda esa bo'sh katak.", 'Умножили на четыре — выпадает и индекс три, а там пустая ячейка.', 'We multiplied by four, so index three comes up too, and that cell is empty.')
C.s2.rounds[0].no.four → L3("Rang uchta — to'rtinchisi yo'q, o'rnida undefined.", 'Цветов три — четвёртого нет, вместо него undefined.', 'There are three colors, no fourth, so it’s undefined instead.')
C.s2.rounds[0].no.err → L3("Qizil xabar yo'q: bo'sh katak shunchaki undefined beradi.", 'Красного нет: пустая ячейка просто даёт undefined.', 'No red message: an empty cell just gives undefined.')
C.s2.rounds[1].no.any → L3("floor yo'q — indeks kasr bo'lib qoladi, bunday katak yo'q.", 'floor нет — индекс дробный, такой ячейки нет.', 'There’s no floor, so the index is a fraction, and there’s no such cell.')
C.s2.rounds[1].no.err → L3("Qizil xabar yo'q: kasr indeks shunchaki undefined beradi.", 'Красного нет: дробный индекс просто даёт undefined.', 'No red message: a fraction index just gives undefined.')
C.s2.rounds[1].no.first → L3("Kasr indeksli katak yo'q — birinchi rang ham chiqmaydi.", 'Ячейки с дробным индексом нет — первый цвет тоже не выйдет.', 'There’s no cell with a fraction index, so the first color doesn’t come out either.')
C.s2.rounds[2].no.exact → L3("Tasodifda «roppa-rosa» bo'lmaydi — taxminan o'nta.", 'У случая не бывает «ровно» — примерно десять.', 'Chance is never exact: about ten.')
C.s2.rounds[2].no.many → L3("Kichik ehtimol — oltin sandiq kamdan-kam chiqadi.", 'Шанс маленький — золотой сундук выпадает редко.', 'The chance is small, so the golden chest is rare.')
C.s2.rounds[2].no.none → L3("Ehtimol kichik, lekin nol emas — ba'zan chiqadi.", 'Шанс маленький, но не ноль — иногда выпадает.', 'The chance is small but not zero, so sometimes it comes up.')
C.s2.twinNo → L3("Chiziqqa va Hisobga qarang.", 'Посмотри на полосу и «Расчёт».', 'Look at the strip and Calculation.')
C.s2.hints → R1: L3("Eng katta indeks qancha chiqadi?", 'Какой самый большой индекс выпадет?', 'What’s the biggest index that comes up?') / L3("Bu indeksli katak massivda bormi?", 'Есть ли в массиве ячейка с таким индексом?', 'Does the array have a cell with that index?')
            R2: L3("Indeks butunmi yoki kasrmi?", 'Индекс целый или дробный?', 'Is the index whole or a fraction?') / L3("Kasr indeksli katak bormi?", 'Бывает ли ячейка с дробным индексом?', 'Is there a cell with a fraction index?')
            R3: L3("random qanchalik tez-tez o'ndan birdan kichik bo'ladi?", 'Как часто random меньше одной десятой?', 'How often is random below one tenth?') / L3("Yuz martadan taxminan nechtasi?", 'Примерно сколько из ста?', 'About how many out of a hundred?')
C.s2.ok → L3("Tasodifiy tanlovni oldindan ko'rasiz!", 'Ты предсказываешь случайный выбор!', 'You can predict a random pick!')
```

### S3
```
C.s3.say → L3("Endi navbat sizda! Rang o'yinini yasaymiz.", 'Теперь ты! Сделаем игру цветов.', 'Your turn! Let’s make the color game.')
C.s3.keys → `(` · `)` · `.` · `*` · `[` · `]`
C.s3.rounds[0].goal → L3("Kerak: istalgan rangning indeksi", 'Нужно: индекс любого цвета', 'Goal: the index of any color')
C.s3.rounds[0].ask → L3("random nechaga ko'paytirilishini yozing", 'Впиши, на что умножить random', 'Type what to multiply random by')
C.s3.rounds[0].msgs.byHand40 → L3("Massivni almashtirdik — noto'g'ri chiqdi: son qo'lda yozilgan. Massiv o'zi nechtaligini aytsin.", 'Мы поменяли массив — вышло не то: число вписано руками. Пусть массив сам скажет, сколько в нём.', 'We changed the array and it came out wrong: the number is typed by hand. Let the array say how many it has.')
C.s3.rounds[0].msgs.undefIn → L3("undefined chiqyapti — bo'sh katak indeksi ham tushyapti.", 'Выпадает undefined — попадает и индекс пустой ячейки.', 'undefined comes out: the index of an empty cell comes up too.')
C.s3.rounds[0].msgs.short40 → L3("Oxirgi rang hech chiqmayapti — chiziqqa qarang.", 'Последний цвет не выпадает — посмотри на полосу.', 'The last color never comes up. Look at the strip.')
C.s3.rounds[0].msgs.noArr40 → L3("length massivda bo'ladi: oldin massiv nomi, keyin nuqta — qizil xabar.", 'length бывает у массива: сначала имя массива, потом точка — красное.', 'length belongs to an array: first the array’s name, then a dot. It’s red.')
C.s3.rounds[0].hints → L3("Ranglar nechta? Kim buni biladi?", 'Сколько цветов? Кто это знает?', 'How many colors are there? Who knows that?') / L3("Massivning uzunligini qanday o'qiymiz?", 'Как прочитать длину массива?', 'How do you read an array’s length?')
C.s3.rounds[1].goal → L3("Kerak: tasodifiy qahramonning o'zi", 'Нужно: сам случайный герой', 'Goal: the random hero themselves')
C.s3.rounds[1].ask → L3("Tasodifiy tanlovni to'liq yozing", 'Напиши случайный выбор целиком', 'Write the whole random pick')
C.s3.rounds[1].msgs.plus1 → L3("undefined chiqdi, birinchisi esa yo'q — massivda bitta qo'shish kerak emas.", 'Вышел undefined, а первого нет — у массива плюс один не нужен.', 'undefined came out and the first one is missing: an array doesn’t need plus one.')
C.s3.rounds[1].msgs.noFloor40 → L3("Doim undefined — indeks kasr. Pastga yaxlitlash kerak.", 'Всегда undefined — индекс дробный. Нужно округлить вниз.', 'Always undefined: the index is a fraction. You need to round down.')
C.s3.rounds[1].msgs.idxOnly → L3("Son chiqyapti — bu indeks. Massivdan shu indeksdagi narsani oling.", 'Выходит число — это индекс. Возьми из массива то, что на этом индексе.', 'A number comes out: that’s the index. Take what’s at that index in the array.')
C.s3.rounds[1].hints → L3("Oldin indeks, keyin massivdan narsa. Ikkalasi bitta qatorda bo'lsa-chi?", 'Сначала индекс, потом вещь из массива. А если это одной строкой?', 'First the index, then the item from the array. What if it’s all on one line?') / L3("Kvadrat qavs ichiga nima yoziladi?", 'Что пишется в квадратных скобках?', 'What goes inside the square brackets?')
C.s3.rounds[1].hint3 → образец `songs[Math.floor(Math.random() * songs.length)]`
C.s3.rounds[2].goal → L3("Kerak: har bosishda tasodifiy fon rangi", 'Нужно: при каждом нажатии случайный цвет фона', 'Goal: a random background color on every click')
C.s3.rounds[2].ask → L3("Fonga nima qo'yilishini yozing", 'Впиши, что поставить в фон', 'Type what goes into the background')
C.s3.rounds[2].msgs.constOut → L3("Har safar bir xil rang — tasodif yo'q.", 'Каждый раз один цвет — случайности нет.', 'The same color every time, so there’s no chance in it.')
C.s3.rounds[2].msgs.quoted40 → L3("Qo'shtirnoq ichida — matn, rang emas: fon o'zgarmadi.", 'В кавычках — текст, а не цвет: фон не изменился.', 'In quotes it’s text, not a color, so the background didn’t change.')
C.s3.rounds[2].msgs.idxOnly → L3("Son — rang emas: fon o'zgarmadi.", 'Число — не цвет: фон не изменился.', 'A number isn’t a color, so the background didn’t change.')
C.s3.rounds[2].hints → L3("Ranglar qayerda va indeks qaysi qutida?", 'Где цвета и в какой коробке индекс?', 'Where are the colors, and which box holds the index?') / L3("Massivdan indeks bo'yicha qanday olamiz?", 'Как взять из массива по индексу?', 'How do you take something from an array by index?')
C.s3.ok → L3("Rang o'yini ishlayapti!", 'Игра цветов работает!', 'The color game works!')
```

### S4
```
C.s4.say → L3("Tasodifdan o'yin yasaymiz! Uchta misol.", 'Сделаем игры из случайности! Три примера.', 'Let’s make games from chance! Three examples.')
C.s4.steps[0] → L3("Kim boshlaydi? Bosish — va sahifada tasodifiy ism.", 'Кто начинает? Нажатие — и на странице случайное имя.', 'Who goes first? A click, and a random name on the page.')
C.s4.steps[1] → L3("Tosh, qaychi, qog'oz: siz tanlaysiz, Kodi tasodifan tanlaydi, if esa g'olibni aytadi.", 'Камень, ножницы, бумага: ты выбираешь, Коди выбирает случайно, а if называет победителя.', 'Rock, paper, scissors: you choose, Kodi picks at random, and if names the winner.')
C.s4.steps[2] → L3("Oltin sandiq — o'ndan bir ehtimol. Yigirma bosishda ikki marta chiqdi.", 'Золотой сундук — шанс один из десяти. За двадцать нажатий выпал дважды.', 'The golden chest is a one-in-ten chance. In twenty clicks it came up twice.')
C.s4.help[0] → L3("Sahifada nima yozilyapti?", 'Что пишет страница?', 'What does the page say?')
C.s4.help[1] → L3("Tasodifiy element va if — mana sizga o'yin.", 'Случайный элемент и if — вот и игра.', 'A random element plus if, and there’s your game.')
C.s4.help[2] → L3("Hayotda: stol o'yinida kartalar dastasidan bittasini olasiz.", 'В жизни: в настольной игре тянешь карту из колоды.', 'In real life: in a board game you draw a card from the deck.')
```

### S5
```
C.s5.say → L3("Rang o'yinini yig'amiz.", 'Соберём игру цветов.', 'Let’s build the color game.')
C.s5.goal → L3("Kerak: har bosishda massivdagi istalgan rang", 'Нужно: при каждом нажатии любой цвет из массива', 'Goal: any color from the array on every click')
C.s5.ask → L3("Buyruq, ko'paytiruvchi va rangni yig'ing", 'Собери команду, множитель и цвет', 'Build the command, the multiplier and the color')
C.s5.hints → L3("Qaysi buyruq yaxlitlaydi, nechaga ko'paytiramiz, fonga nima qo'yamiz?", 'Какая команда округляет, на что умножаем, что ставим в фон?', 'Which command rounds, what do we multiply by, and what goes into the background?') / L3("Massiv o'sib ketsa ham ishlashi uchun nima yozamiz?", 'Что написать, чтобы работало, даже если массив вырастет?', 'What do we write so it still works if the array grows?')
C.s5.ok → L3("Fon har safar yangi rangda!", 'Фон каждый раз нового цвета!', 'A new background color every time!')
```

### S6
```
C.s6.say → L3("Uchta o'yin buzilgan. Chiziq va konsolga qarang!", 'Три игры сломаны. Смотри на полосу и в консоль!', 'Three games are broken. Look at the strip and the console!')
C.s6.rounds[0].why → L3("Massivda indekslar noldan: bitta qo'shilsa, birinchisi yo'qoladi, oxirida bo'sh katak paydo bo'ladi.", 'У массива индексы с нуля: плюс один — и первый пропадает, а в конце появляется пустая ячейка.', 'Array indexes start at zero: add one, and the first disappears while an empty cell appears at the end.')
C.s6.rounds[1].why → L3("Indeks butun bo'lishi kerak — floor kasr qismini tashlaydi.", 'Индекс должен быть целым — floor отбрасывает дробную часть.', 'An index has to be whole: floor drops the fraction part.')
C.s6.rounds[2].why → L3("length — xususiyat, buyruq emas: qavssiz yoziladi.", 'length — свойство, а не команда: пишется без скобок.', 'length is a property, not a command, so it has no brackets.')
C.s6.hints → R1: L3("Chiziqda kim yo'q va nima ortiqcha?", 'Кого нет на полосе и что лишнее?', 'Who’s missing from the strip, and what’s extra?') / L3("Massivning birinchi indeksi qancha?", 'Какой первый индекс у массива?', 'What’s an array’s first index?')
            R2: L3("Hisobda indeks qanday chiqdi?", 'Каким вышел индекс в «Расчёте»?', 'What did the index come out as in Calculation?') / L3("Kasrni qaysi buyruq butunga aylantiradi?", 'Какая команда делает из дроби целое?', 'Which command turns a fraction into a whole number?')
            R3: L3("Qizil xabar nima deyapti?", 'Что говорит красное сообщение?', 'What does the red message say?') / L3("length dan keyin qavs kerakmi?", 'Нужны ли скобки после length?', 'Does length need brackets after it?')
C.s6.ok → L3("Uchala o'yin ishlayapti!", 'Все три игры работают!', 'All three games work!')
```

### S7
```
C.s7.say → L3("Endi o'z mini-o'yiningiz — namunasiz! Kartochkani tanlang.", 'Теперь своя мини-игра — без образца! Выбери карточку.', 'Now your own mini-game, no example! Pick a card.')
C.s7.cards → «Kim boshlaydi?» / «Кто начинает?» / “Who goes first?”; «Rang o'yini» / «Игра цветов» / “Color game”; «Bashorat» / «Предсказание» / “Fortune”
C.s7.check → ☐ L3("faqat massivdagi narsalar", 'только то, что в массиве', 'only things from the array') · ☐ L3("hammasi chiqishi mumkin", 'может выпасть любое', 'any of them can come up') · ☐ L3("undefined yo'q", 'нет undefined', 'no undefined') · ☐ L3("massiv o'ssa ham ishlaydi", 'работает, даже если массив вырос', 'it still works if the array grows')
C.s7.hints[0] → L3("Tanlov qaysi massivdan bo'ladi?", 'Из какого массива выбор?', 'Which array is the pick from?')
C.s7.hints[1] → L3("Indeksni qanday yasaysiz va massivdan qanday olasiz?", 'Как сделаешь индекс и как возьмёшь из массива?', 'How will you make the index, and how will you take from the array?')
C.s7.ok → L3("Mini-o'yiningiz tayyor!", 'Твоя мини-игра готова!', 'Your mini-game is ready!')
```
Причины — тексты S3 и Урока 39.

### E2
```
C.e2.roles.pick → L3("arr[Math.floor(Math.random() * arr.length)] — istalgan element", 'arr[Math.floor(Math.random() * arr.length)] — любой элемент', 'arr[Math.floor(Math.random() * arr.length)]: any element')
C.e2.roles.zero → L3("bitta qo'shilmaydi — indekslar noldan", 'без плюс одного — индексы с нуля', 'no plus one: indexes start at zero')
C.e2.roles.len → L3("arr.length — qo'lda son emas", 'arr.length — не число руками', 'arr.length, not a number by hand')
C.e2.roles.chance → L3("Math.random() < 0.1 — kamdan-kam ehtimol", 'Math.random() < 0.1 — редкий шанс', 'Math.random() < 0.1: a rare chance')
C.e2.say.riddle → L3("Massivga ham bitta qo'shish kerak, deb o'ylagandim. Kerak emas ekan: indekslar noldan boshlanadi.", 'Я думал, у массива тоже нужен плюс один. Не нужен: индексы начинаются с нуля.', 'I thought an array needs plus one too. It doesn’t: indexes start at zero.')
C.e2.say.pick → L3("Massiv uzunligiga ko'paytirib, pastga yaxlitlaymiz — istalgan element chiqadi, massiv o'ssa ham.", 'Умножаем на длину массива и округляем вниз — выпадает любой элемент, даже когда массив растёт.', 'Multiply by the array’s length and round down, and any element can come up, even when the array grows.')
C.e2.say.own → L3("Mana sizning mini-o'yiningiz.", 'Вот твоя мини-игра.', 'Here’s your mini-game.')
C.e2.say.ownKodi → L3("Mana mening bashoratim.", 'А вот моё предсказание.', 'And here’s my fortune game.')
C.e2.say.bridge → L3("Hozircha sovg'a darrov chiqyapti. Uni darrov emas, uch soniyadan keyin ko'rsatsak-chi — sirli bo'lsin? Kompyuter kutishni biladimi? Keyingi dars — vaqt haqida!",
 'Пока приз выпадает сразу. А если показать его не сразу, а через три секунды — для интриги? Умеет ли компьютер ждать? Следующий урок — про время!',
 'Right now the prize appears at once. What if we show it not right away, but after three seconds, for suspense? Can the computer wait? Next lesson is about time!')
```

## 4. Правки на подтверждение
- **A** — H2: вторая фраза и конец (п. 2.1).
- **B** — `OUT.rpsRes` RU «Победа твоя!» — без рода.
- **C** — мост: концовка «Keyingi dars — vaqt haqida!»; `UI.next` Урока 41 «Taymer: setTimeout» / «Таймер setTimeout» / “The setTimeout timer” (RU = `_course.js` n: 24, часть 1).

## 5. Сверка с Уроком 39
1. Первая фраза H2 = вопрос моста 39/03 п. 3.5 дословно.
2. META = `UI.next` 39.
3. Вторая фраза и конец H2, концовка моста, зачин S7 — не повторяют 31–39.
