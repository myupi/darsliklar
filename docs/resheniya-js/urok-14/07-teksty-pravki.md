Редактор узбекского · Урок 14, правки по оценке (до решения методиста) · 04.12.2026 · файлы не менял

Прошёл все 12 правок и три мелочи: 9 принял как есть, 3 изменил (3, 4, 5), отклонённых нет. Мелочи принял все. Похвалы и концовки сверил с итогами Уроков 11–13:
- Урок 11 — «Barakalla!», Урок 12 — «Qoyil!», Урок 13 — «Zo'r!».
- Концовки: «Keyingi darsda bilib olamiz!» — Уроки 11 и 12, «Buni keyingi darsda ko'ramiz!» — Урок 13.

## Правки

**1 — принято.** `C.s9.say`, последняя фраза:
L3("Funksiya sizniki: parametr nomini o'zingiz o'ylab toping.", 'Функция твоя: имя параметра придумай сам.', 'The function is yours: make up the parameter name.')

**2 — принято, RU и EN тоже поправлены.** `C.s3.ok`:
L3("Juda soz! Bitta funksiya ikki xil sovrin berdi. Son chaqiradigan qatorda o'zgaradi, funksiyaning o'ziga tegish shart emas.", 'Отлично! Одна функция дала два разных приза. Число меняется в вызове, а саму функцию трогать не нужно.', "Nice work! One function gave two different prizes. The number changes in the call; you don't have to touch the function itself.")

**3 — принято, RU и EN под новый смысл.** `C.s9.ok`:
L3("Ana, o'yinda yangi sovrinlar bor! Funksiyangiz har safar boshqa sovrin berdi. Bitta funksiya hamma darajalarga yetadi!", 'Вот и новые награды в игре! Твоя функция каждый раз давала другую награду. Одной функции хватает на все уровни!', 'Look, new rewards in the game! Your function gave a different reward each time. One function is enough for every level!')

**4 — изменено.** Предложенное «Uchala kod ham ishladi!» дословно стоит в `C.s8.ok` Урока 13 («Hammasi joyiga tushdi! Uchala kod ham ishladi…»). Беру новый зачин. В RU не «Молодец!», потому что это заголовок плашки. `C.s8.ok`:
L3("Ofarin! Bo'sh qavs, harfi tushib qolgan nom, o'rni almashgan sonlar: uchalasini ham topdingiz.", 'Блестяще! Пустые скобки, имя без буквы, переставленные числа: все три поломки найдены.', 'Sharp eyes! Empty brackets, a name missing a letter, swapped numbers: you found all three.')

**5 — изменено.** «Buni keyingi darsda ko'ramiz!» уже стоит в Уроке 13. Нужна своя концовка. `C.e1.say[6]`, последняя фраза:
L3("Bu haqda keyingi darsda gaplashamiz!", 'Об этом — на следующем уроке!', "That's coming up next lesson!")

**6 — принято.** `C.s2.help[0]`, вторая фраза: L3("Chaqiradigan qatordagi Hisob qatoriga ham qarang.", …). RU и EN без изменений.

**7 — принято.** `C.s3.rounds[0].right`:
L3("Zo'r! Qavsda ellik turibdi, amount qutisiga ham ellik tushdi.", 'Супер! В скобках пятьдесят, и в коробку amount попало пятьдесят.', 'Awesome! Fifty in the brackets, and fifty landed in the amount box.')

**8 — принято.** Только узбекский, RU и EN без изменений:
- `C.s7.steps[0]`, вторая фраза: «Chaqiradigan qatorda ham ikkita qiymat bor, ular ham vergul bilan ajratilgan.»
- `C.s7.steps[1]`: L3("Ellik tanga va besh yulduz chiqdi, xuddi xohlagandek.", 'Вышло пятьдесят монет и пять звёзд, как и хотели.', 'Out came fifty coins and five stars, just as we wanted.')

**9 — принято.** `C.s4.rounds[1].why`:
L3("Ikkinchi chaqirishda qavs bo'sh edi, qutiga undefined tushdi. Shuning uchun undefined tanga chiqdi.", 'Во втором вызове скобки были пустые, в коробку попало undefined. Поэтому вышло «undefined монет».', "On the second call the brackets were empty, so undefined landed in the box. That's why it says undefined coins.")

**10 — принято и дополнено.** Во второй фразе сказуемого тоже не было. `C.s9.hints[1]`:
L3("Parametr sarlavhaning qavsida turadi, blokda esa o'sha nom qo'shtirnoqsiz yoziladi. Chaqirishda funksiya nomi va qavs ichida son bo'ladi. Ikkala chaqirishning o'rtasiga nuqtali vergul qo'yiladi.", 'Параметр стоит в скобках заголовка, а в блоке то же имя пишется без кавычек. В вызове — имя функции и число в скобках. Между двумя вызовами ставится точка с запятой.', "The parameter goes in the header's brackets; in the block, the same name is written without quotes. A call has the function's name and a number in brackets. A semicolon goes between the two calls.")

**11 — принято.** RU и EN без изменений:
- `C.s8.rounds[0].fnOk`: «Funksiya joyida: birinchi sovrin to'g'ri chiqdi. Muammo uni chaqiradigan joyda ekan.»
- `C.s8.rounds[2].fnOk`: «Funksiya joyida: u nima olsa, shuni chiqaradi. Muammo uni chaqiradigan qatorda ekan.»

**12 — принято.** `C.s6.say`, первая фраза: «Funksiyani chaqirganda qavsga faqat son emas, matn ham qo'yish mumkin, lekin u qo'shtirnoq ichida yoziladi.» RU и EN без изменений.

## Мелочи — приняты все
- `C.s5.hints[1]`: «Tartib: parametrli sarlavha, «Kerak» kartochkasidagi kabi blok qatorlari, yopuvchi jingalak qavs. Blokda parametr qo'shtirnoqsiz yoziladi.» RU и EN без изменений.
- `C.s1.riddle`: из третьей фразы убрать «bonus, qavs ichida yigirma». Так же убрать «bonus, в скобках двадцать» и "bonus, with twenty inside". Реплика станет примерно на 6 слов короче на каждом языке. Стало:
  - uz: «Chaqirganda esa qavsga son qo'yiladi.»
  - ru: «А при вызове в скобки ставят число.»
  - en: "And when you call it, you put a number in the brackets."
- `C.s4.say`, первая фраза: L3("Endi navbat sizga: taxmin qiling.", 'Теперь твоя очередь: угадай.', "Now it's your turn: make a guess."). Остальная реплика прежняя.

Тексты под решение методиста допишу, когда оно придёт.

---

Редактор узбекского · Урок 14, новые строки по решению методиста (`plan14/06-reshenie-pravki.md`) · 04.12.2026 · файлы не менял

Ниже готовые строки для всех новых ключей Урока 14 с местами вставки в `tools/js8/j8.src.jsx`. Ключи сверены со структурой `C` и с данными экранов `tools/js8/j8.data.jsx`.

Где таблица методиста расходится с файлом, ключ подогнан под файл:
- **S8 R3.** Подсказки в файле лежат как `hint1` / `hint2` у раунда, а не массивом `hints[0..2]`. Даю `hint1`, `hint2` и новый `hint3`.
- **S8 R3 — пример третьей ступени.** Предлагаю другое имя функции: `bag(toys, candies)` вместо `gift(...)`. В S6 `gift` — имя параметра, ученик спутает.
- **S5 `litWhy`.** Мест в `S5_ORDER` четыре: `A B C D`. Вызов после второго уровня (`S5_TAIL`) — готовая строка, а не место. Отдельной фразы про вызов не нужно.
- **S4.** Ступень 2 сейчас общая (`C.s4.hints[1]`). Теперь у каждого раунда свой `hint2`, близнец берёт подсказку своего раунда. В тексте нет `amount` и `n`.

Слово ученика в эти тексты не попадает, `sayHide` не нужен. Знаков в речи нет. `undefined`, `coins`, `stars`, `console.log` записаны как в коде.

## C.s3 (строки 159–264)
`C.s3.msgs.noCall` — вставить после `noParens`, строка 244:
```
noCall: L3("Ikkinchi darajadan keyin sovrin chiqmadi: bu qatorda funksiya chaqirilmagan. Sovrinni funksiya beradi, demak uni chaqirish kerak.", 'После второго уровня приза нет: в этой строке функцию не вызвали. Приз выдаёт функция, значит, её нужно вызвать.', "No prize after level two: nothing on this line calls the function. The function gives the prize, so it has to be called."),
```
`C.s3.ok` — заменить строки 261–263:
```
ok: L3("Juda soz! Ikkinchi darajaga yuz tangalik sovrin chiqdi. Bir daqiqa, mening topishmog'im-chi? Uni hozir tekshirib ko'ramiz.", 'Отлично! Второй уровень получил сто монет. Постой, а моя загадка? Сейчас её проверим.', "Nice work! Level two got a hundred coins. Wait, what about my riddle? Let's check it right now."),
```
Вывода «одна функция — разные призы» больше нет. Разгадка остаётся за S4 R1 («Birinchi savolda topishmoqni tekshiramiz»).

## C.s4 — новый `hint2` в каждом раунде
Вставить в `rounds[0]`, `rounds[1]`, `rounds[2]` после `why` (или после `twin`).
```
rounds[0].hint2: L3("Chaqiradigan qatorlarga navbat bilan qarang: birinchi safar qavsda nima bor, ikkinchi safar-chi?", 'Посмотри на вызовы по очереди: что в скобках в первый раз, а что во второй?', "Look at the calls one at a time: what's in the brackets the first time, and the second?")
rounds[1].hint2: L3("Ikkinchi chaqirishga qarang: uning qavsida nima turibdi?", 'Посмотри на второй вызов: что стоит в его скобках?', "Look at the second call: what's in its brackets?")
rounds[2].hint2: L3("Blokdagi console.log qatoriga qarang: parametr nomi qo'shtirnoq ichidami, tashqarisidami?", 'Посмотри на строку console.log в блоке: имя параметра в кавычках или без?', 'Look at the console.log line in the block: is the parameter name in quotes or not?')
```
- Код должен брать `c.rounds[r].hint2`, а если его нет — `c.hints[1]`.
- В `rounds[2].hint2` нет слова «yoki»: вопрос «…ichidami, tashqarisidami?».

## C.s5.litWhy — новый массив после `hintLit` (строка 406)
Место 0 — карточка A, 1 — B, 2 — C, 3 — D.
```
litWhy: [
  L3("Oldin sarlavha keladi: function so'zi, bonus nomi va qavs ichida amount parametri.", 'Сначала заголовок: слово function, имя bonus и параметр amount в скобках.', 'The header comes first: the word function, the name bonus, and the amount parameter in brackets.'),
  L3("Blokda birinchi bo'lib «Daraja tugadi!» xabari chiqadi: «Kerak» kartochkasida ham u birinchi.", 'Первым в блоке выходит «Уровень пройден!» — на карточке «Нужно» он тоже первый.', 'Level complete! comes out first in the block — it’s first on the Goal card too.'),
  L3("Keyin sovrin qatori keladi: amount qo'shtirnoqsiz turibdi, shuning uchun qutidagi son chiqadi.", 'Потом строка приза: amount без кавычек, поэтому выходит число из коробки.', 'Next is the prize line: amount has no quotes, so the number from the box comes out.'),
  L3("Oxirida yopuvchi jingalak qavs keladi: blok shu yerda tugaydi.", 'В конце — закрывающая фигурная скобка: здесь блок кончается.', 'Last comes the closing curly brace: this is where the block ends.')
],
```
`[3]` написан иначе, чем `litWhy[3]` Урока 13, чтобы не повторять ту же фразу.

## C.s8 — раунд 3 с полем (строки 518–607)
`C.s8.r3say` — заменить строки 518–520:
```
r3say: L3("Oxirgi kodda men prize funksiyasini chaqirdim, lekin tanga bilan yulduz almashib qolibdi. Funksiyani o'zgartirmaymiz: uni boshqa darajalar ham chaqiradi. Qavsga qiymatlarni o'zingiz yozing: ellik tanga va besh yulduz chiqsin.", 'В последнем коде я вызвал prize, а монеты и звёзды перепутались. Функцию не меняем: её вызывают и другие уровни. Впиши значения в скобки сам, чтобы вышло пятьдесят монет и пять звёзд.', "In the last code I called prize, but the coins and stars got mixed up. We're not changing the function: other levels call it too. Type the values into the brackets yourself so you get fifty coins and five stars."),
```
`C.s8.rounds[2].goal` — заменить строки 581–583. Фраза «Funksiya o'zgarmaydi» переехала в `r3say`.
```
goal: L3('Kerak: «50 tanga» va «5 yulduz»', 'Нужно: «50 монет» и «5 звёзд»', 'Goal: “50 coins” and “5 stars”'),
```
`C.s8.rounds[2].why` — заменить строки 584–586. Звучит после верного ответа.
```
why: L3("Endi ellik coins qutisiga, besh esa stars qutisiga tushdi. Qiymatlar parametrlarga tartib bilan tushadi: JavaScript ma'noga emas, o'ringa qaraydi.", 'Теперь пятьдесят попало в coins, а пять — в stars. Значения встают в параметры по порядку: JavaScript смотрит не на смысл, а на место.', "Now fifty went into coins and five into stars. Values fill the parameters in order: JavaScript looks at position, not meaning."),
```
`C.s8.rounds[2].msgs` — новый объект вместо `fixNo` (строки 587–594). Ключи в порядке причин из решения: `empty` → `words` → `cyr` → `assign` → `nameOut` → `comma` → `syntax` → `swap` → `one` → `extra` → `num`.
```
msgs: {
  empty: L3("Qavsga ikkita qiymat yozing.", 'Впиши в скобки два значения.', 'Type two values into the brackets.'),
  words: L3("Qavsga faqat sonlar yoziladi. tanga va yulduz so'zlarini funksiya o'zi qo'shadi.", 'Пиши только числа: слова «монет» и «звёзд» функция допишет сама.', 'Only numbers go in the brackets: the function adds the words for coins and stars itself.'),
  cyr: L3("Kodda rus harflari bor. Qavsga raqamlar bilan sonlarni yozing.", 'В коде есть русские буквы. Впиши в скобки числа цифрами.', 'There are Russian letters in the code. Type the numbers as digits.'),
  assign: L3("Chaqiradigan qatordagi qavsda tenglik belgisi bo'lmaydi: u yerga faqat qiymatlar yoziladi.", 'В скобках вызова знака равно не бывает: туда пишут только значения.', 'There’s no equals sign in a call’s brackets: only values go there.'),
  nameOut: L3("coins va stars parametrlarning nomi: ular faqat funksiya ichida yashaydi. Chaqirganda qiymatlarning o'zi kerak.", 'coins и stars — имена параметров: они живут только внутри функции. При вызове нужны сами значения.', 'coins and stars are parameter names: they only live inside the function. A call needs the values themselves.'),
  comma: L3("Konsol qizardi: qiymatlar o'rtasida vergul kerak. Vergulsiz JavaScript chaqirishni tushunmaydi.", 'Консоль покраснела: между значениями нужна запятая. Без неё JavaScript не понимает вызов.', 'The console turned red: you need a comma between the values. Without it, JavaScript doesn’t understand the call.'),
  syntax: L3("Konsolda qizil xabar chiqdi: JavaScript qavsdagi narsani tushunmadi. Qavsga ikkita son yozing, o'rtasiga vergul qo'ying.", 'В консоли красное сообщение: JavaScript не понял, что в скобках. Впиши два числа через запятую.', "There's a red message in the console: JavaScript didn't understand what's in the brackets. Type two numbers with a comma between them."),
  swap: L3("Tanga beshta, yulduz ellikta chiqdi: birinchi qiymat coins qutisiga tushdi, u yerga esa ellik kerak. Tartib muhim.", 'Монет пять, звёзд пятьдесят: первое значение попало в coins, а туда нужно пятьдесят. Порядок важен.', 'Five coins and fifty stars: the first value went into coins, but coins needs fifty. Order matters.'),
  one: L3("Yulduz o'rniga undefined chiqdi: ikkinchi qiymat berilmadi, stars qutisiga hech narsa tushmadi.", 'Вместо звёзд undefined: второе значение не дали, в коробку stars ничего не попало.', 'It says undefined instead of stars: no second value was given, so nothing landed in the stars box.'),
  extra: L3("Natija to'g'ri chiqdi, lekin bitta qiymat ortiqcha. Parametr ikkita, demak qiymat ham ikkita bo'ladi: ortiqchasini funksiya hech qayerga qo'ymaydi.", 'Результат верный, но одно значение лишнее. Параметров два, значит, и значений два: лишнее функции некуда положить.', 'The result is right, but there’s one value too many. Two parameters means two values: the function has nowhere to put the extra one.'),
  num: L3("Boshqa sonlar chiqdi. «Kerak» kartochkasiga qarang: ellik tanga va besh yulduz.", 'Вышли другие числа. Посмотри на «Нужно»: пятьдесят монет и пять звёзд.', 'Different numbers came out. Check the Goal card: fifty coins and five stars.')
},
```
- `empty`, `cyr`, `assign`, `syntax` в таблице методиста не названы, но стоят в его порядке причин. Тексты к ним дал.
- Сообщения `extra` и `num` заменить на `sayHide`, если исполнитель решит вставить в текст число ученика. В моём тексте его нет.

Подсказки раунда 3 — заменить строки 598–603 и добавить `hint3`:
```
hint1: L3("Sarlavhaga qarang: qaysi parametr birinchi turibdi?", 'Посмотри на заголовок: какой параметр стоит первым?', 'Look at the header: which parameter comes first?'),
hint2: L3("Birinchi qiymat birinchi parametrga, ikkinchisi ikkinchisiga tushadi.", 'Первое значение попадает в первый параметр, второе — во второй.', 'The first value goes into the first parameter, the second into the second.'),
hint3: L3("Boshqa funksiyadan misol: bag funksiyasining parametrlari o'yinchoq va konfet. Ikki va to'qqiz bilan chaqirsak, ikkita o'yinchoq va to'qqizta konfet chiqadi.", 'Пример с другой функцией: у bag параметры — игрушки и конфеты. Вызов с двумя и девятью даёт две игрушки и девять конфет.', 'An example with another function: bag has the parameters toys and candies. Calling it with two and nine gives two toys and nine candies.'),
example: 'bag(2, 9);'
```

Ключи, которые в раунде 3 больше не нужны, потому что строку не ищут:
- `fixNo` (`comma`, `one`) — его заменяют `msgs`;
- `headKeep` и `fnOk` раунда 3;
- в `S8_RD[2]` в `j8.data.jsx` — `notes` и `fixes`.

## C.s9.msgs.log — вставить после `none` (строка 695)
```
log: L3("Bu yozuvni console.log o'zi chiqardi, funksiyangiz esa ishga tushmadi. Uni chaqiring, kamida ikki marta.", 'Эту строку вывел сам console.log, а твоя функция не сработала. Вызови её — хотя бы два раза.', 'console.log printed that by itself, and your function didn’t run. Call it, at least twice.'),
```
Текст нарочно не дословно как `C.s9.msgs.log` Урока 13.

---

Доп. строки (04.12.2026): C.s8.rounds[2].task, C.s9.msgs.logCall — см. j8.src.jsx.
