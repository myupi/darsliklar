Агент: редактор узбекского · Область: Урок 21 JS «Объекты: свойства через точку» (`lessons/javascript/12q1-obekty.jsx`, n: 12, часть k: 1), этап «сценарий»
Запуск: 04.12.2026 · Версия: тексты к черновику методиста v1
Файлы (прочитаны, ничего не менял):
- черновик методиста `docs/resheniya-js/urok-21/01-metodist.md` — целиком: S1–S8, E1, payload, движок, допущения, 11 вопросов;
- `docs/resheniya-js/urok-19/03-metodist-podtverzhdenie.md` — целиком: «darsimiz», «ko'pi bilan», RU без рода, `hintLit` сборки по кусочкам;
- `docs/resheniya-js/urok-17/03-metodist-podtverzhdenie.md`, точечно: `dupText`, `noFn`, `gtEq`, `typo2`, `noProp2`;
- мой `docs/resheniya-js/urok-17/02-redaktor.md`, точечно: `whole`;
- `docs/resheniya-js/urok-16/03-metodist-podtverzhdenie.md`, точечно: `apos`.

Без перечитывания, по памяти этой сессии:
- `docs/resheniya-js/urok-18/03-metodist-podtverzhdenie.md`;
- мой `docs/resheniya-js/urok-20/02-redaktor.md` с разделом 5 — рабочее решение Урока 20.

Языки: uz/ru/en · Итог: тексты готовы. Шесть текстов черновика были бы неправдой на части ввода или содержали род в RU (раздел 2, п. 1–6); в разделе 3 они заменены. Девять правок трогают механику, данные или ключи (раздел 4: A–I), их подтверждает методист.

**Охват:**
- экраны: S1–S8, E1; `UI`, `JE_UI`, `OUT`;
- показы S2 и S5: все остановки и помощь 1-2-3;
- S3: все `no` трёх раундов, `why`, три `twin.why`, `riddle`, подсказки;
- S4: все причины R1 (14) и R2 (10);
- S6: все ключи таблицы промахов;
- S7: `fixNo`, «не та строка» и `why` трёх раундов;
- S8: все 19 групп причин;
- E1: плашки, семь реплик, «Keyingi dars».

**Не проверено:**
- как голос v4 turbo читает «hero nuqta coins», «minus teng», «ikki nuqta» внутри узбекской фразы. Это покажет только прогон с сервисом озвучки;
- вывод `tekshir.mjs`: исходника урока ещё нет, прогнать после сборки.

## 1. Ответы на вопросы методиста

**1. Термины.**
- «obyekt» — по действующей орфографии (не «ob'ekt», не «ob'yekt»).
- Свойство — «xususiyat»; имя свойства — «xususiyat nomi», значение — «qiymati».
- Ввод двух терминов в S2 — по одному «ya'ni» на термин:
  - «obyekt, ya'ni ichida nomli ma'lumotlar saqlanadigan bitta quti degani»;
  - «xususiyat, ya'ni nom va qiymat juftligi degani».
- «imzolangan ma'lumotlar» не беру: «imzo» — подпись под документом, звучит чужеродно. Говорю «nomlari yozilgan».
- «kalit» не беру — согласен: в игре это ключ из сумки.

**2. `hero.coins` в речи — «hero nuqta coins»**, точка вслух на всех трёх языках (RU «hero точка coins», EN “hero dot coins”).
- В Уроке 17 «inv.length» звучало слитно. Здесь точка — главное правило урока, её надо слышать.
- В разборах поясняю смыслом: «hero ichidagi coins», «tangalar hero ichida».

**3. Знаки:**
- `:` — «ikki nuqta»;
- `{ }` — «jingalak qavslar», одна — «jingalak qavs»;
- `-=` — «minus teng», в пару к «plyus teng» Урока 19;
- `=` — «tenglik belgisi»;
- «присвоить через точку» — «nuqta orqali yangi qiymat beramiz». «nuqta orqali» — послелог, аффикса к коду нет.

**4. Разница двух действий:** «bitta xususiyatni o'zgartiramiz» и «butun obyektni almashtiramiz». Подходит, держу во всём уроке.
- Итог замены: «yangi obyekt qo'yiladi, eski xususiyatlar yo'qoladi».
- Новое свойство: «yangi xususiyat qo'shiladi».

**5. Зачины.** Не повторяю обороты Уроков 13–20, в том числе Уроков 19–20: «Hisobim to'g'rimi?», «Uf, shoshib qolibman», «Mana, qoqilgan joyim», «Men ham … kutgandim», «Yodimda, … mo'ralagan ekanman», «Siz qaysi javobga ovoz berasiz?», «Topqirligingizga gap yo'q», «Kodning fikri boshqacha ekan», «Javobi keyingi darsda». Новые:
- S1 `say` открывается «O'tgan darsdagi savolga javob izlaymiz»;
- S1 `riddle` — **«Menda zo'r g'oya bor!»**, вопрос **«Shunday emasmi?»**;
- S3 `riddle` — **«Endi ko'rdim: coins qutining ichida yashirinib turgan ekan!»**;
- S3 R1 `no.kodi` — **«Men ham shu javobni bosgandim!»**;
- E1 `riddle` — **«Bugungi topishmog'im kulgili chiqdi…»**;
- мостик кончается **«Bu sirni keyingi darsda yechamiz!»**.

**6. «Подпись внутри коробки» — «quti ichidagi nom»** («hero qutisi ichida nomlar yozilgan»). «yorliq» не беру: в словаре курса это вкладка браузера.

**7. Две беды — одна фраза:** «Quti yo'q — qizil xabar. Quti bor, lekin bunday xususiyat yo'q — undefined.» Вместо «qizil xato» — «qizil xabar», как в курсе: «xato» не говорим о том, что видит ученик.

**8. `OUT` и карточки.**
- `OUT` подходят. Имя меча на экране — «Qilich» с большой буквы. Карточки «Uy hayvoni / Mashina / Futbolchi» подходят.
- Запасная программа E1, без апострофа: имя питомца **«Momiq»** (RU «Пушок», EN “Fluffy”), цвет **«oq»** («белый», “white”).
- Образец S4 R2 «Ertak» — в `OUT`: «Сказка» / “Fairy tale”.
- Имя героя в коде RU-урока — «Коди»: кириллица в кавычках разрешена (`CYR_JS` смотрит только вне кавычек).

**9. Название Урока 22:** «Obyektlar massivi» / «Массив объектов» / “An array of objects”. Печатно. В мостике этих слов нет.

**10. Образы.** Подходят:
- S2 — анкета в игре: «o'yindagi anketa: «Ism» katagi, «Tangalar» katagi»;
- S5 — профиль: «avatarni almashtirsangiz — ism va daraja qoladi; profilni o'chirib, yangisini ochsangiz — hammasi yo'qoladi».

**11. Аффиксы.** Подходят все четыре: «hero obyektida», «coins xususiyatiga», «sword obyektining power xususiyati», «potion obyektidagi narx». Аффикс стоит у «obyekt», «xususiyat», «quti».
- Не пишется: «hero'da», «coins'ga», «Coins ni».
- Ещё допустимо: «hero ichida», «hero qutisi», «coins nomi».

## 2. Замечания к замыслу

1. **S7 R1, `fixNo.eq` — текст черновика неправда.** В исправлении `{ name = "Kodi", lives: 3, coins: 50 }` запятая уже стоит, поэтому «Запятой по-прежнему нет» ложно. Даю: «Vergul joyida, lekin nom bilan qiymat orasida tenglik belgisi turibdi: u yerda ikki nuqta bo'ladi».
2. **S6, промах `set` на месте 2 — «станет двадцать» неизвестно.** Место 3 к этому моменту ещё не выбрано (как `start0` Урока 19). Даю правдивый текст без числа.
3. **S4 R1 и S8 `hidden` — текст Урока 18 говорит «boshqa sumka»**, а здесь сумки нет. Даю свои: «boshqa qahramon» (S4), «boshqa obyekt» (S8). Правка C.
4. **RU с родом ученика:**
   - S5 `help[2]` «Сменил аватар… Удалил профиль…» → «Меняешь аватар… Удаляешь профиль…»;
   - S8 `say` «Теперь сам!» → «Дальше — твой объект, образца нет».
5. **S3 R1 вариант «hero.coins», ключ `text`.** Реакция черновика «Кавычек нет — значит, это не текст» верна, но не о том, что выбрал ученик: он ждёт, что консоль напечатает запись. Даю: «console.log ichida coins qo'shtirnoqsiz: bu matn emas, quti nomi. Bunday quti esa yo'q».
6. **S3 R3 — `>=` в речи «kamida»** (Урок 12): «hero.coins kamida oltmishmi?». «katta yoki teng» не звучит.
7. **«Hisob», «Xotira», «qizil xabar» — слова курса**, держу их.
8. **Похвалы и зачины разнесены:**
   - S3: «A'lo / Yashang / Javob joyida»;
   - S4: «Endi navbat sizga!» — один раз на урок;
   - S7: «Nishonga tegdi / Ana o'zi / Iz topildi»;
   - S7 `say`: «Profilni yangilagandim, endi uch joyda nimadir chatoq»;
   - S7 `ok`: «Profil tiklandi»;
   - S8 `ok`: «Obyektingiz jonlandi»;
   - мостик: «Zo'r ish!».
9. **Слово, имя и число ученика не звучат.** Числа в речи — из кодов экранов и карточек, словами. `sayHide` не нужен.
10. **Риски длины на 360×640:**
    - `C.s4.rounds[0].goal`, `C.s6.goal`, `C.s8.checklist[0]` и `[1]` — две строки;
    - на uz `C.s8.checklist[1]` с шагом карточки длиннее ru примерно на 15%;
    - `C.e1.roles.add` — две строки.
11. **Новые слова** (draft, требуют валидации узбекским методистом курса): obyekt; xususiyat; xususiyat nomi; nomli ma'lumotlar; nom va qiymat juftligi; ikki nuqta; minus teng; hero nuqta coins; butun obyektni almashtirish; quti ichidagi nom; anketa; profil, avatar; Momiq; chatoq; nishonga tegdi; xarid.

## 3. Тексты

Узбекский написан первым. RU — на «ты», без рода ученика, EN — на “you”.

### UI, JE_UI и OUT
```
UI.next → L3('Obyektlar massivi', 'Массив объектов', 'An array of objects')
UI.objType → L3('obyekt', 'объект', 'object')     // правка A: Object.assign(JE_UI, { objType: UI.objType })
UI.nextLesson, UI.unchecked, UI.twinNext, UI.mem, UI.memEmpty, UI.conEmpty, UI.expected, UI.got, UI.finish, UI.run, UI.err — как в Уроке 11.
Таблица прогонов: заголовок столбца — печатно из кода (`hero.coins`, `potion.price`, `pet.age` …), правка D.
OUT.redErr → L3('Qizil xato', 'Красная ошибка', 'A red error')
OUT.kodi → L3('Kodi', 'Коди', 'Kodi')
OUT.swordName → L3('Qilich', 'Меч', 'Sword')
OUT.potionName → L3('Eliksir', 'Зелье', 'Potion')
OUT.coins → L3('Tangalar: ', 'Монеты: ', 'Coins: ')
OUT.noCoins → L3('Tanga yetmaydi', 'Монет не хватает', 'Not enough coins')
OUT.bought → L3('Qilich sotib olindi', 'Меч куплен', 'Sword bought')
OUT.goOn → L3("O'yin davom etadi", 'Игра продолжается', 'The game goes on')
OUT.over → L3("O'yin tugadi", 'Игра окончена', 'Game over')
OUT.petName → L3('Momiq', 'Пушок', 'Fluffy')
OUT.white → L3('oq', 'белый', 'white')
OUT.tale → L3('Ertak', 'Сказка', 'Fairy tale')     // образцы S4 R2, S8
```

### S1 — «Три коробки героя»
```
C.s1.eyebrow → L3('Qahramonning uch qutisi', 'Три коробки героя', 'The hero’s three boxes')
C.s1.ask → L3('Kodni ishga tushiring', 'Запусти код', 'Run the code')
C.s1.say → L3("Salom! O'tgan darsdagi savolga javob izlaymiz. Qahramonning ismi, joni va tangalari bor. Hozircha ularni shunday saqlayapman. Ishga tushiring!",
 'Привет! Ищем ответ на вопрос прошлого урока. У героя есть имя, жизни и монеты. Пока я храню их так. Запусти!',
 'Hi! Let’s look for the answer to last lesson’s question. The hero has a name, lives and coins. For now I keep them like this. Run it!')
C.s1.two → L3("Faqat qahramonning o'ziga uchta quti. Qilichning kuchi bor, eliksirning davosi bor, har bir narsaning o'z ma'lumoti bor. Qutilar yuzta bo'lib ketadi, qaysi biri kimniki ekanini topib bo'lmaydi.",
 'Три коробки только для героя. А у меча сила, у зелья лечение, у каждой вещи что-то своё. Коробок станет сто, и не поймёшь, что чьё.',
 'Three boxes just for the hero. The sword has strength, the potion heals, every thing has something of its own. There’ll be a hundred boxes, and you won’t know what belongs to whom.')
C.s1.riddle → L3("Menda zo'r g'oya bor! Bitta hero qutisi, ichida esa qahramon haqidagi hamma narsa: jingalak qavslar ichida name, lives va coins. coins quti ichida yotibdi, demak, uni shunchaki nomi bilan chaqirsa bo'ladi: console.log, qavsda coins, ellikni chiqaradi. Shunday emasmi?",
 'У меня отличная идея! Одна коробка hero, а в ней всё про героя: в фигурных скобках name, lives и coins. Раз coins лежит внутри, его можно просто позвать по имени: console.log с coins выведет пятьдесят. Ведь так?',
 'I’ve got a great idea! One hero box, with everything about the hero inside: name, lives and coins in curly brackets. Since coins is inside, you can just call it by name: console.log with coins will print fifty. Right?')
C.s1.askDone → L3("Topishmoq: console.log(coins) 50 ni chiqaradimi?", 'Загадка: console.log(coins) выведет 50?', 'Riddle: will console.log(coins) print 50?')
```
`askDone` печатный; «50 ni» в печатной строке допустим (число цифрами). Если нужно без аффикса: «Topishmoq: console.log(coins) konsolga 50 chiqaradimi?».

### S2 — показ «Одна коробка, внутри подписи»
```
C.s2.eyebrow → L3("Bitta quti, ichida nomlar", 'Одна коробка, внутри подписи', 'One box, names inside')
C.s2.ask → L3("Kuzatib turing: hero qutisi ichida nima bor?", 'Следи: что внутри коробки hero?', 'Keep watching: what’s inside the hero box?')
C.s2.askDone → L3("Obyekt — { nom: qiymat }, xususiyat — hero.coins", 'Объект — { имя: значение }, свойство — hero.coins', 'An object is { name: value }, a property is hero.coins')
C.s2.say → L3("Oldin bunday quti qanday yasalishini va undan qanday olinishini ko'ramiz. Xotiraga qarab turing.",
 'Сначала посмотрим, как такую коробку делают и как из неё достают. Следи за «Памятью».',
 'First let’s see how a box like this is made and how you take things out of it. Watch Memory.')
C.s2.steps[0] → L3("Qahramonni massivga ham solsa bo'ladi. Lekin hero, kvadrat qavsda ikki, nima o'zi: tangami yoki jonmi? Raqam hech narsa demaydi, tartibni yodda tutish kerak.",
 'Можно сложить героя в массив. Но что такое hero с индексом два — монеты или жизни? Номер ничего не говорит, надо помнить порядок.',
 'You could put the hero in an array. But what is hero at index two: coins or lives? The number tells you nothing; you have to remember the order.')
C.s2.steps[1] → L3("Endi esa obyekt: jingalak qavslar, ichida juftliklar. Chapda nom, keyin ikki nuqta, o'ngda qiymat. Juftliklar vergul bilan ajratiladi. Bunday quti obyekt, ya'ni ichida nomli ma'lumotlar saqlanadigan bitta quti degani. Har bir juftlik esa xususiyat, ya'ni nom va qiymat juftligi degani.",
 'А так — объект: фигурные скобки, внутри пары. Слева имя, потом двоеточие, справа значение. Пары разделены запятыми. Такая коробка — объект, то есть одна коробка с подписанными сведениями. А каждая пара — свойство, то есть имя и значение.',
 'And this is an object: curly brackets with pairs inside. The name on the left, then a colon, the value on the right. The pairs are separated by commas. A box like this is an object: one box that keeps named information. Each pair is a property: a name and a value.')
C.s2.steps[2] → L3("Xotirada bitta hero qutisi, ichida esa nomlar yozilgan: name, lives, coins. Konsol obyektni jingalak qavslarda ko'rsatadi.",
 'В «Памяти» одна коробка hero, а внутри подписи: name, lives, coins. Консоль показывает объект в фигурных скобках.',
 'Memory has one hero box with names written inside: name, lives, coins. The console shows the object in curly brackets.')
C.s2.steps[3] → L3("Bitta xususiyatni olish uchun obyekt nomi, nuqta va xususiyat nomi yoziladi: hero nuqta coins. Raqam emas, tushunarli so'z.",
 'Чтобы достать одно свойство, пишут имя объекта, точку и имя свойства: hero точка coins. Не номер, а понятное слово.',
 'To take out one property, you write the object’s name, a dot and the property’s name: hero dot coins. Not a number, but a clear word.')
C.s2.help[0] → L3("Xotiradagi hero qutisiga qarang: ichida nima yozilgan? Qaysi juftlik yonyapti?", 'Смотри на коробку hero в «Памяти»: что написано внутри? Какая пара горит?', 'Look at the hero box in Memory: what’s written inside? Which pair lights up?')
C.s2.help[1] → L3("Obyekt — nomli xususiyatlari bor bitta quti. Xususiyat: nom, ikki nuqta, qiymat. Uni nuqta orqali olishadi: obyekt nomi, nuqta, xususiyat nomi.", 'Объект — одна коробка с подписанными свойствами. Свойство: имя, двоеточие, значение. Достают через точку: имя объекта, точка, имя свойства.', 'An object is one box with named properties. A property: a name, a colon, a value. You take it out with a dot: the object’s name, a dot, the property’s name.')
C.s2.help[2] → L3("Hayotda ham shunday: o'yindagi anketani eslang. «Ism» katagi, «Tangalar» katagi bor. Kerakli narsani qator raqami bilan emas, nomi bilan topasiz.", 'В жизни так же: анкета в игре — поле «Имя», поле «Монеты». Ищешь не по номеру строки, а по подписи.', 'Same in life: think of a profile form in a game. There’s a “Name” field and a “Coins” field. You find things by their label, not by a line number.')
```

### S3 — «Что выведет консоль?»
```
C.s3.eyebrow → L3("Quti bormi, xususiyat bormi?", 'Есть коробка? Есть свойство?', 'Is there a box? Is there a property?')
C.s3.ask → L3('Konsolda nima chiqadi?', 'Что появится в консоли?', 'What will the console show?')
C.s3.say → L3("Endi taxminni siz qilasiz! Birinchi kod — mening topishmog'im.", 'Угадывай ты! Первый код — моя загадка.', 'Now you make the guess! The first code is my riddle.')
C.s3.right → [L3("A'lo!", 'Блестяще!', 'Excellent!'), L3('Yashang!', 'Так держать!', 'Way to go!'), L3('Javob joyida!', 'Ответ что надо!', 'Spot-on answer!')]
C.s3.riddle → L3("Endi ko'rdim: coins qutining ichida yashirinib turgan ekan! Xususiyat alohida quti emas. Xotirada quti bitta, hero, coins esa uning ichidagi nom. Shuning uchun JavaScript coins degan qutini topa olmadi. Tangalarni olish uchun oldin obyekt nomi, keyin nuqta yoziladi: hero nuqta coins.",
 'Теперь вижу: coins прятался внутри коробки! Свойство — не отдельная коробка. В «Памяти» коробка одна — hero, а coins — подпись внутри неё. Поэтому JavaScript и не нашёл коробку coins. Чтобы достать монеты, сначала называют объект, потом точку: hero точка coins.',
 'Now I see it: coins was hiding inside the box! A property isn’t a separate box. Memory has one box, hero, and coins is a name inside it. That’s why JavaScript couldn’t find a box called coins. To take out the coins, you write the object’s name first, then a dot: hero dot coins.')

// R1 — разгадка (opts: 50 · undefined · OUT.redErr · hero.coins; верный 2)
C.s3.rounds[0].no.kodi → L3("Men ham shu javobni bosgandim! Lekin xotirada quti bitta, hero. coins — uning ichidagi nom, alohida coins qutisi yo'q.", 'Я тоже выбрал этот ответ! Но в «Памяти» одна коробка — hero. coins — подпись внутри неё, отдельной коробки coins нет.', 'I picked that one too! But Memory has one box, hero. coins is a name inside it; there’s no separate coins box.')
C.s3.rounds[0].no.und → L3("undefined obyektda bunday xususiyat bo'lmaganda chiqadi. Bu yerda esa JavaScript coins degan qutini qidiradi va topmaydi: qizil xabar.", 'undefined бывает, когда у объекта нет такого свойства. А здесь JavaScript ищет коробку coins и не находит её — красная ошибка.', 'undefined comes out when an object has no such property. Here JavaScript looks for a box called coins and can’t find it: a red message.')
C.s3.rounds[0].no.text → L3("console.log ichida coins qo'shtirnoqsiz: bu matn emas, quti nomi. Bunday quti esa yo'q.", 'В console.log coins стоит без кавычек: это не текст, а имя коробки. А такой коробки нет.', 'In console.log, coins has no quotes: it isn’t text, it’s a box name. And there’s no such box.')
C.s3.rounds[0].why → L3("coins hero ichida yotibdi. Uni faqat hero va nuqta orqali olsa bo'ladi.", 'coins лежит внутри hero. Достать его можно только через hero и точку.', 'coins is inside hero. You can only get it through hero and a dot.')
C.s3.rounds[0].twin.why → L3("Alohida power qutisi yo'q: kuch sword ichida. sword nuqta power kerak.", 'Отдельной коробки power нет: сила лежит внутри sword. Нужно sword точка power.', 'There’s no separate power box: the strength is inside sword. You need sword dot power.')

// R2 — точное имя (opts: undefined · 50 · OUT.redErr · Coins; верный 0)
C.s3.rounds[1].no.case → L3("Katta C bilan bu allaqachon boshqa nom. hero ichida coins bor, Coins esa yo'q.", 'Большая C — уже другое имя. У hero есть coins, а Coins нет.', 'A capital C makes it a different name. hero has coins, but not Coins.')
C.s3.rounds[1].no.err → L3("hero qutisi bor, shuning uchun qizil xabar yo'q. Faqat unda bunday xususiyat yo'q: undefined.", 'Коробка hero есть, поэтому красной ошибки нет. У неё просто нет такого свойства — undefined.', 'The hero box exists, so there’s no red message. It just has no such property: undefined.')
C.s3.rounds[1].no.text → L3("Qo'shtirnoqsiz bu matn emas, xususiyat nomi.", 'Без кавычек это не текст, а имя свойства.', 'Without quotes, it isn’t text, it’s a property name.')
C.s3.rounds[1].why → L3("Xususiyat nomi aniq yoziladi: coins va Coins — boshqa-boshqa nomlar. Quti yo'q — qizil xabar. Quti bor, lekin bunday xususiyat yo'q — undefined.", 'Имя свойства пишут точно: coins и Coins — разные имена. Нет коробки — красная ошибка. Коробка есть, а свойства нет — undefined.', 'A property name is written exactly: coins and Coins are different names. No box: a red message. The box is there but the property isn’t: undefined.')
C.s3.rounds[1].twin.why → L3("sword ichida power bor, Power esa yo'q: undefined.", 'У sword есть power, а Power нет — undefined.', 'sword has power, but not Power: undefined.')

// R3 — свойство в условии (opts: OUT.bought · OUT.noCoins · обе строки · OUT.redErr; верный 1)
C.s3.rounds[2].no.buy → L3("hero nuqta coins — ellik. Ellik kamida oltmishmi? Yo'q, false.", 'hero.coins — пятьдесят, а пятьдесят меньше шестидесяти: false.', 'hero dot coins is fifty. Is fifty at least sixty? No, false.')
C.s3.rounds[2].no.both → L3("if va else dan faqat bitta yo'l bajariladi.", 'Из if и else выполняется только одна ветка.', 'Only one branch of if and else runs.')
C.s3.rounds[2].no.err → L3("hero nuqta coins oddiy son, uni solishtirsa bo'ladi.", 'hero.coins — обычное число, его можно сравнивать.', 'hero dot coins is an ordinary number; you can compare it.')
C.s3.rounds[2].why → L3("Shartdagi xususiyat oddiy son: ellik oltmishdan kam, shuning uchun else ishlaydi.", 'Свойство в условии — обычное число: пятьдесят меньше шестидесяти, поэтому работает else.', 'The property in the condition is an ordinary number: fifty is less than sixty, so else runs.')
C.s3.rounds[2].twin.why → L3("hero nuqta lives — uch, uch noldan katta: true.", 'hero.lives — три, три больше нуля: true.', 'hero dot lives is three, and three is greater than zero: true.')

C.s3.hints[0] → L3("Xotirada shunday nomli quti bormi? Obyektda shunday xususiyat bormi?", 'Есть ли в «Памяти» коробка с таким именем? Есть ли у объекта такое свойство?', 'Is there a box with that name in Memory? Does the object have that property?')
C.s3.hints[1] → L3("Xususiyat obyekt va nuqta orqali olinadi. Quti yo'q — qizil xabar. Quti bor, lekin xususiyat yo'q — undefined.", 'Свойство достают через объект и точку. Нет коробки — красная ошибка. Коробка есть, а свойства нет — undefined.', 'You get a property through the object and a dot. No box: a red message. The box is there but the property isn’t: undefined.')
C.s3.hint3 → L3("Qaysi qutilar borligiga va hero ichida qaysi nomlar yozilganiga qarang.", 'Посмотри, какие коробки есть и какие подписи внутри hero.', 'Look at which boxes there are and which names are written inside hero.')
C.s3.ok → L3("Endi bilasiz: xususiyat obyekt ichida yashaydi, unga nuqta orqali boriladi.", 'Теперь ты знаешь: свойство живёт внутри объекта, а путь к нему — через точку.', 'Now you know: a property lives inside the object, and you reach it with a dot.')     // правка B
```

### S4 — «Профиль героя»
```
C.s4.eyebrow → L3('Qahramon profili', 'Профиль героя', 'The hero’s profile')
C.s4.say → L3("Endi navbat sizga! Qahramon paneliga tangalar kerak. Ularni obyektdan oling.", 'Теперь ты! Панели героя нужны монеты — достань их из объекта.', 'Your turn! The hero panel needs the coins. Take them out of the object.')
C.s4.msgs.cyr → CYR_JS (вне кавычек)

// R1 — прочитай свойство
C.s4.rounds[0].ph → L3('qiymat', 'значение', 'value')
C.s4.rounds[0].ask → L3("Panel qahramonning tangalarini ko'rsatsin", 'Пусть панель покажет монеты героя', 'Make the panel show the hero’s coins')
C.s4.rounds[0].goal → L3("Kerak: «Tangalar: 50», son qahramon tangalari bilan birga o'zgarsin", 'Нужно: «Монеты: 50» — и число меняется вместе с монетами героя', 'Goal: “Coins: 50”, and the number changes with the hero’s coins')
C.s4.rounds[0].right → L3("Panel tangalarni to'g'ridan-to'g'ri qahramondan olyapti.", 'Панель берёт монеты прямо из героя.', 'The panel takes the coins straight from the hero.')
C.s4.rounds[0].hints[0] → L3("Qahramonning tangalari qayerda? Ularga qanday yetib boriladi?", 'Где лежат монеты героя? Как туда добраться?', 'Where are the hero’s coins? How do you get to them?')
C.s4.rounds[0].hints[1] → L3("Obyekt nomi, nuqta, xususiyat nomi.", 'Имя объекта, точка, имя свойства.', 'The object’s name, a dot, the property’s name.')
C.s4.rounds[0].hints[2] → L3("Namunaga qarang: boshqa obyekt va boshqa xususiyat.", 'Посмотри на образец: другой объект и другое свойство.', 'Look at the example: a different object and a different property.')
C.s4.rounds[0].example → 'cat.age'
C.s4.rounds[0].msgs.empty → L3("Bo'sh joyga qiymat yozing.", 'Впиши значение в пропуск.', 'Type a value into the gap.')
C.s4.rounds[0].msgs.whole → = Урок 17 C.s3.rounds[0].msgs.whole
C.s4.rounds[0].msgs.dupText → L3("«Tangalar: » matni kodda allaqachon bor. Faqat undan keyin turadigan narsani yozing.", 'Текст «Монеты: » уже есть в коде. Впиши только то, что встанет после него.', 'The text “Coins: ” is already in the code. Type only what goes after it.')     // подпись своего языка (OUT.coins), не ввод ученика
C.s4.rounds[0].msgs.byHand → L3("Koddagi son o'zi o'zgarmaydi, o'yindagi tangalar esa o'zgaradi. Son obyektdan olinsin.", 'Число в коде само не меняется, а монеты в игре меняются. Пусть число берётся из объекта.', 'A number in the code doesn’t change by itself, but the coins in the game do. Let the number come from the object.')
C.s4.rounds[0].msgs.call → L3("Xususiyat nomidan keyin oddiy qavslar kerak emas: u funksiya emas, qiymat.", 'После имени свойства круглые скобки не нужны: это не функция, а значение.', 'You don’t need round brackets after a property name: it isn’t a function, it’s a value.')
C.s4.rounds[0].msgs.noObj → L3("Alohida coins qutisi yo'q, topishmoq esingizdami? Tangalar hero ichida: hero, nuqta, coins.", 'Отдельной коробки coins нет — помнишь загадку? Монеты лежат внутри hero: hero, точка, coins.', 'There’s no separate coins box: remember the riddle? The coins are inside hero: hero, a dot, coins.')
C.s4.rounds[0].msgs.wholeObj → L3("Butun obyekt chiqdi, matnga yopishganda esa u [object Object] bo'lib qoladi. Bitta xususiyat kerak, nuqta orqali.", 'Вышел весь объект, а с текстом он склеивается как [object Object]. Нужно одно свойство — через точку.', 'The whole object came out, and glued to text it turns into [object Object]. You need one property, with a dot.')
C.s4.rounds[0].msgs.idx → L3("Obyektda raqamlar yo'q, unda nomlar bor. Nuqta orqali: hero, nuqta, xususiyat nomi.", 'У объекта нет номеров, у него имена. Через точку: hero, точка, имя свойства.', 'An object has no numbers; it has names. With a dot: hero, a dot, the property’s name.')
C.s4.rounds[0].msgs.wrongKey → L3("Qahramonning boshqa xususiyati chiqdi. Tangalar coins ichida.", 'Вышло другое свойство героя. Монеты лежат в coins.', 'A different property of the hero came out. The coins are in coins.')
C.s4.rounds[0].msgs.typoKey → L3("undefined chiqdi: hero ichida bunday nomli xususiyat yo'q. Nomni harfma-harf tekshiring: kichik lotin harflari bilan.", 'Вышло undefined: у hero нет свойства с таким именем. Проверь имя буква за буквой: маленькими латинскими буквами.', 'undefined came out: hero has no property with that name. Check the name letter by letter, in small English letters.')
C.s4.rounds[0].msgs.noProp → L3("undefined chiqdi: hero ichida bunday xususiyat yo'q. Xotiraga qarang: hero ichida qaysi nomlar yozilgan?", 'Вышло undefined: у hero нет такого свойства. Посмотри в «Память»: какие подписи внутри hero?', 'undefined came out: hero has no such property. Look at Memory: which names are written inside hero?')
C.s4.rounds[0].msgs.name → L3("Bunday quti yo'q. Qahramonning nomi hero.", 'Такой коробки нет. Герой называется hero.', 'There’s no such box. The hero is called hero.')
C.s4.rounds[0].msgs.syntax → L3("JavaScript qatorni tushunmadi. Bu yerga obyekt nomi, nuqta va xususiyat nomi yoziladi.", 'JavaScript не понял строку. Сюда пишут имя объекта, точку и имя свойства.', 'JavaScript didn’t understand the line. The object’s name, a dot and the property’s name go here.')
C.s4.rounds[0].msgs.hidden → L3("Boshqa qahramon bilan sinab ko'rdik: kerakli javob chiqmadi. Jadvalga qarang.", 'Мы проверили с другим героем — вышло не то. Посмотри на таблицу.', 'We tried another hero, and the right answer didn’t come out. Look at the table.')     // правка C
C.s4.rounds[0].msgs.other → L3("Konsolda boshqa natija. «Kerak» kartochkasiga qarang.", 'В консоли другой результат. Посмотри на карточку «Нужно».', 'The console shows something else. Check the Goal card.')

// R2 — собери объект меча
C.s4.rounds[1].say → L3("Endi obyektni o'zingiz yasang: nomi va kuchi bor qilich.", 'Теперь сделай объект сам — меч с именем и силой.', 'Now make an object yourself: a sword with a name and strength.')
C.s4.rounds[1].ph → L3('obyekt', 'объект', 'object')
C.s4.rounds[1].ask → L3("Qilich obyektini yarating", 'Создай объект меча', 'Create the sword object')
C.s4.rounds[1].goal → L3("Kerak: «Qilich: 7»", 'Нужно: «Меч: 7»', 'Goal: “Sword: 7”')
C.s4.rounds[1].hints[0] → L3("Qilichga nima kerak? Ikkinchi qator qaysi xususiyat nomlarini so'rayapti?", 'Что нужно мечу? Какие имена свойств спрашивает вторая строка?', 'What does the sword need? Which property names does line two ask for?')
C.s4.rounds[1].hints[1] → L3("Jingalak qavslar. Ichida: name, ikki nuqta, qo'shtirnoqdagi matn; vergul; power, ikki nuqta, son.", 'Фигурные скобки. Внутри: name, двоеточие, текст в кавычках; запятая; power, двоеточие, число.', 'Curly brackets. Inside: name, a colon, text in quotes; a comma; power, a colon, a number.')
C.s4.rounds[1].hints[2] → L3("Namunaga qarang: boshqa nomlar.", 'Посмотри на образец: другие имена.', 'Look at the example: different names.')
C.s4.rounds[1].example → '{ title: "Ertak", pages: 40 }' (title — из OUT.tale)
C.s4.rounds[1].msgs.empty → L3("Bo'sh joyga obyekt yozing.", 'Впиши объект в пропуск.', 'Type an object into the gap.')
C.s4.rounds[1].msgs.whole2 → L3("Qator allaqachon bor. Faqat tenglik belgisidan keyingisini yozing.", 'Строка уже есть. Впиши только то, что после знака равно.', 'The line is already there. Type only what goes after the equals sign.')
C.s4.rounds[1].msgs.arrNot → L3("Kvadrat qavslar — massiv, unda raqamlar bo'ladi. Obyektda jingalak qavslar va nomlar.", 'Квадратные скобки — массив, в нём номера. У объекта фигурные скобки и имена.', 'Square brackets make an array, with numbers. An object has curly brackets and names.')
C.s4.rounds[1].msgs.round → L3("Obyekt oddiy qavslarda emas, jingalak qavslarda yoziladi.", 'Объект пишут не в круглых, а в фигурных скобках.', 'An object goes in curly brackets, not round ones.')
C.s4.rounds[1].msgs.noCurly → L3("Obyekt jingalak qavs bilan boshlanadi.", 'Объект начинается с фигурной скобки.', 'An object starts with a curly bracket.')
C.s4.rounds[1].msgs.noClose → L3("Obyektni jingalak qavs bilan yoping.", 'Закрой объект фигурной скобкой.', 'Close the object with a curly bracket.')
C.s4.rounds[1].msgs.eqNot → L3("Xususiyat nomi bilan qiymat orasida tenglik belgisi emas, ikki nuqta turadi.", 'Между именем свойства и значением — двоеточие, а не знак равно.', 'Between a property’s name and its value there’s a colon, not an equals sign.')
C.s4.rounds[1].msgs.semiNot → L3("Xususiyatlar nuqtali vergul bilan emas, vergul bilan ajratiladi.", 'Свойства разделяют запятой, а не точкой с запятой.', 'Properties are separated by commas, not semicolons.')
C.s4.rounds[1].msgs.comma → L3("Xususiyatlar orasida vergul yo'q.", 'Между свойствами нет запятой.', 'There’s no comma between the properties.')
C.s4.rounds[1].msgs.syntax → L3("JavaScript obyektni tushunmadi. Tekshiring: nom, ikki nuqta, qiymat; xususiyatlar orasida vergul.", 'JavaScript не понял объект. Проверь: имя, двоеточие, значение; между свойствами запятая.', 'JavaScript didn’t understand the object. Check: a name, a colon, a value; a comma between properties.')
C.s4.rounds[1].msgs.noQuote → L3("Qo'shtirnoqsiz so'zni JavaScript quti nomi deb o'ylaydi, bunday quti esa yo'q. Matnni qo'shtirnoqda, sonni raqamlar bilan yozing.", 'Слово без кавычек JavaScript считает именем коробки, а такой коробки нет. Текст пиши в кавычках, число — цифрами.', 'JavaScript thinks a word without quotes is a box name, and there’s no such box. Put text in quotes and write numbers in digits.')
C.s4.rounds[1].msgs.keyMiss → L3("undefined chiqdi: qilichda ikkinchi qator so'rayotgan xususiyat yo'q. Xususiyat nomlari ikkinchi qatordagidek bo'ladi: name va power.", 'Вышло undefined: у меча нет свойства, которое спрашивает вторая строка. Имена свойств — как во второй строке: name и power.', 'undefined came out: the sword is missing a property that line two asks for. Use the property names from line two: name and power.')
C.s4.rounds[1].msgs.val → L3("Xususiyatlar joyida, qiymatlari esa boshqa. «Kerak» bilan solishtiring.", 'Свойства на месте, но значения не те. Сравни с «Нужно».', 'The properties are there, but the values are different. Compare with the Goal.')
C.s4.ok → L3("Qilich tayyor: bitta quti, ichida ham nomi, ham kuchi.", 'Меч готов: одна коробка, а в ней и имя, и сила.', 'The sword is ready: one box with both its name and its strength inside.')
```

### S5 — показ «Изменить, прибавить, добавить»
```
C.s5.eyebrow → L3("O'zgartirish va qo'shish", 'Изменить и добавить', 'Change and add')
C.s5.ask → L3("Kuzatib turing: har qatorda qaysi juftlik o'zgaradi?", 'Следи: какая пара меняется на каждой строке?', 'Keep watching: which pair changes on each line?')
C.s5.askDone → L3("hero.coins = … — bitta xususiyat; hero = { … } — butun obyekt", 'hero.coins = … — одно свойство; hero = { … } — весь объект', 'hero.coins = … is one property; hero = { … } is the whole object')
C.s5.say → L3("Qahramon o'ynayapti: tanga topadi, yangi darajaga o'tadi. Obyekt qanday o'zgarishini ko'ramiz.", 'Герой играет: находит монеты, переходит на новый уровень. Посмотрим, как меняется объект.', 'The hero is playing: finding coins, reaching a new level. Let’s see how the object changes.')
C.s5.steps[0] → L3("Bitta xususiyatni o'zgartirish uchun: obyekt nomi, nuqta, xususiyat, tenglik belgisi, yangi qiymat. Faqat bitta juftlik o'zgardi, qolganlari joyida.",
 'Чтобы поменять одно свойство: имя объекта, точка, свойство, равно, новое значение. Поменялась только одна пара, остальные на месте.',
 'To change one property: the object’s name, a dot, the property, an equals sign, the new value. Only one pair changed; the rest stayed put.')
C.s5.steps[1] → L3("Plyus teng xususiyat bilan ham ishlaydi: yetmishga o'n qo'shildi.",
 'Плюс равно работает и со свойством: к семидесяти прибавилось десять.',
 'Plus equals works with a property too: ten was added to seventy.')
C.s5.steps[2] → L3("level degan xususiyat esa yo'q edi. Nuqta orqali qiymat bersak, u paydo bo'ladi. Obyekt o'sib boryapti.",
 'А свойства level не было. Если присвоить его через точку, оно появится. Объект растёт.',
 'There was no level property. Give it a value with a dot, and it appears. The object is growing.')
C.s5.steps[3] → L3("hero, tenglik belgisi va yangi jingalak qavslar yozsak-chi? Qutiga yangi obyekt tushdi, ism bilan jon esa yo'qoldi!",
 'А если написать hero, равно и новые фигурные скобки? В коробку лёг новый объект, а имя и жизни пропали!',
 'What if we write hero, an equals sign and new curly brackets? A new object landed in the box, and the name and lives are gone!')
C.s5.steps[4] → L3("Shuning uchun bitta xususiyatni o'zgartirmoqchi bo'lsak, butun obyektni almashtirmaymiz, faqat nuqta orqali o'zgartiramiz.",
 'Поэтому, чтобы поменять одно свойство, весь объект заново не пишут — только через точку.',
 'So when you want to change one property, you don’t replace the whole object: you change it with a dot.')
C.s5.help[0] → L3("Har qatorda qaysi juftlik o'zgarishiga va qutining oxirida nima paydo bo'lishiga qarang.", 'Смотри, какая пара меняется на каждой строке и что появляется в конце коробки.', 'Look at which pair changes on each line and what appears at the end of the box.')
C.s5.help[1] → L3("Obyekt nomi, nuqta, xususiyat, tenglik belgisi — bitta xususiyatni o'zgartiradi yoki yangisini qo'shadi. Obyekt nomi, tenglik belgisi, jingalak qavslar — butun obyektni almashtiradi.", 'Имя объекта, точка, свойство, равно — меняет одно свойство или добавляет новое. Имя объекта, равно, фигурные скобки — заменяет весь объект.', 'The object’s name, a dot, a property, an equals sign: changes one property or adds a new one. The object’s name, an equals sign, curly brackets: replaces the whole object.')
C.s5.help[2] → L3("Hayotda ham shunday: o'yindagi profilni eslang. Avatarni almashtirsangiz, ism ham, daraja ham qoladi. Profilni o'chirib, yangisini ochsangiz, hammasi yo'qoladi.", 'В жизни так же: профиль в игре. Меняешь аватар — имя и уровень остаются. Удаляешь профиль и заводишь новый — всё пропадает.', 'Same in life: think of a game profile. Change the avatar, and the name and level stay. Delete the profile and make a new one, and everything is gone.')
```

### S6 — «Покупка в лавке»
```
C.s6.eyebrow → L3("Do'kondan xarid", 'Покупка в лавке', 'Shopping')
C.s6.ask → L3("Eliksir uchun to'laydigan qatorni yig'ing", 'Собери строку, которая платит за зелье', 'Build the line that pays for the potion')
C.s6.goal → L3("Kerak: «Tangalar: 30», har qanday narxda ham to'g'ri", 'Нужно: «Монеты: 30» — и при любой цене', 'Goal: “Coins: 30”, and right at any price')
C.s6.say → L3("Do'kon! Qahramon eliksir sotib oladi: uning narxi qahramon tangalaridan ayriladi. Xarid qatorini bo'lakchalardan yig'ing.", 'Лавка! Герой покупает зелье: его цена уходит из монет героя. Собери строку покупки.', 'The shop! The hero buys a potion: its price comes out of the hero’s coins. Build the purchase line from the pieces.')
C.s6.msgs.noObj → L3("Alohida coins qutisi yo'q. Tangalar qahramon ichida.", 'Отдельной коробки coins нет. Монеты — внутри героя.', 'There’s no separate coins box. The coins are inside the hero.')
C.s6.msgs.swap → L3("Oldin o'zgaradigan narsa yoziladi: qahramonning tangalari.", 'Сначала то, что меняется: монеты героя.', 'First comes what changes: the hero’s coins.')
C.s6.msgs.wholeObj → L3("Bu butun qahramon. Faqat uning tangalari o'zgaradi.", 'Это весь герой. Меняются только его монеты.', 'That’s the whole hero. Only his coins change.')
C.s6.msgs.noKey → L3("Qahramonda narx yo'q. Uning tangalari o'zgaradi.", 'У героя нет цены. Меняются его монеты.', 'The hero has no price. His coins change.')
C.s6.msgs.p1 → L3("Xariddan keyin nima o'zgaradi?", 'Что меняется после покупки?', 'What changes after the purchase?')
C.s6.msgs.set → L3("Bitta tenglik belgisi tangalar o'rniga yangi son qo'yadi: yig'ilgan tangalar yo'qoladi. Bor tangalardan ayirish kerak.", 'Один знак равно положит новое число вместо монет — накопленное пропадёт. Нужно вычесть из того, что есть.', 'A single equals sign puts a new number in place of the coins, and the saved coins are lost. You need to subtract from what’s there.')     // правка E
C.s6.msgs.minusOnly → L3("Minus faqat hisoblaydi, qahramon tangalariga hech narsa solmaydi.", 'Минус только считает, а в hero.coins ничего не кладёт.', 'Minus only calculates; it puts nothing into the hero’s coins.')
C.s6.msgs.p2 → L3("Bor narsadan ayiradigan belgi kerak.", 'Нужен знак, который вычитает из того, что уже есть.', 'You need the sign that subtracts from what’s already there.')
C.s6.msgs.handNum → L3("Narx o'zgarishi mumkin. Uni eliksirning o'zidan oling.", 'Цена может поменяться. Возьми её у зелья.', 'The price can change. Take it from the potion itself.')
C.s6.msgs.noKey3 → L3("Qahramonda price degan xususiyat yo'q. Narx eliksirda.", 'У героя нет свойства price. Цена — у зелья.', 'The hero has no price property. The price belongs to the potion.')
C.s6.msgs.wholeObj3 → L3("Bu butun eliksir. Faqat uning narxi kerak.", 'Это всё зелье. Нужна только его цена.', 'That’s the whole potion. You need only its price.')
C.s6.msgs.p3 → L3("Qancha ayiriladi?", 'Сколько вычесть?', 'How much to subtract?')
C.s6.hintLit → L3("Yonib turgan bo'lakchani bosing.", 'Нажми подсвеченный кусочек.', 'Tap the highlighted piece.')     // как в Уроках 19–20
C.s6.hints[0] → L3("Nima o'zgaradi va qanchaga?", 'Что меняется — и на сколько?', 'What changes, and by how much?')
C.s6.hints[1] → L3("Qahramon tangalari, minus teng, eliksir narxi — hammasi nuqta orqali.", 'Монеты героя, минус равно, цена зелья — всё через точку.', 'The hero’s coins, minus equals, the potion’s price: all with dots.')
C.s6.hints[2] → L3("Namunaga qarang: boshqa obyektlar.", 'Посмотри на образец: другие объекты.', 'Look at the example: different objects.')
C.s6.example → 'cat.food -= bowl.size;'
C.s6.ok → L3("Xarid ishlayapti, narx qanday bo'lsa ham: son eliksirning o'zidan olinadi.", 'Покупка работает при любой цене: число берётся прямо из зелья.', 'The purchase works at any price: the number comes straight from the potion.')
```
`C.s6.msgs.minusOnly`: в ru «hero.coins» печатно — допустимо, в голосе прочитается как запись. Для единообразия можно «в монеты героя».

### S7 — «Найди и почини»
```
C.s7.eyebrow → L3("Profilni tuzating", 'Почини профиль', 'Fix the profile')
C.s7.ask → L3("Buzuq qatorni bosing, keyin tuzatishni tanlang", 'Нажми сломанную строку, потом выбери исправление', 'Tap the broken line, then pick the fix')
C.s7.askFix → L3("To'g'ri tuzatishni tanlang", 'Выбери верное исправление', 'Pick the right fix')
C.s7.say → L3("Profilni yangilagandim, endi uch joyda nimadir chatoq. Har bir kodda buzuq qatorni topib, tuzatib bering.", 'Я обновил профиль — и теперь в трёх местах что-то не так. Найди поломку в каждом коде и почини.', 'I updated the profile, and now something’s off in three places. Find the broken line in each code and fix it.')

// R1 — строка 1, нет запятой (SyntaxError)
C.s7.rounds[0].goal → L3("Kerak: «Kodi: 50»", 'Нужно: «Коди: 50»', 'Goal: “Kodi: 50”')
C.s7.r1say → L3("Konsol qizarib ketdi, hech narsa chiqmadi. Qizil xabarda qaysi qator raqami turibdi?", 'Консоль покраснела, и ничего не вышло. Какой номер строки в красном сообщении?', 'The console turned red, and nothing came out. Which line number is in the red message?')
C.s7.rounds[0].fixNo.semi → L3("Konsol yana qizardi: xususiyatlar nuqtali vergul bilan emas, vergul bilan ajratiladi.", 'Консоль снова красная: свойства разделяют запятой, а не точкой с запятой.', 'The console is red again: properties are separated by commas, not semicolons.')
C.s7.rounds[0].fixNo.eq → L3("Vergul joyida, lekin nom bilan qiymat orasida tenglik belgisi turibdi: u yerda ikki nuqta bo'ladi.", 'Запятая на месте, но между именем и значением стоит знак равно, а там нужно двоеточие.', 'The comma is in place, but there’s an equals sign between the name and the value: a colon goes there.')     // правка F
C.s7.below → дословно C.s7.below Урока 11 (строка 2)
C.s7.rounds[0].why → L3("Obyektdagi xususiyatlar vergul bilan ajratiladi. Vergulsiz JavaScript name qayerda tugab, lives qayerda boshlanishini tushunmadi.", 'Свойства в объекте разделяют запятыми. Без запятой JavaScript не понял, где кончается name и начинается lives.', 'Properties in an object are separated by commas. Without a comma, JavaScript couldn’t tell where name ends and lives begins.')
C.s7.rounds[0].hint1 → L3("Qizil xabar qaysi qatorni ko'rsatyapti?", 'Какую строку называет красное сообщение?', 'Which line does the red message point to?')
C.s7.rounds[0].hint2 → L3("Jingalak qavslar ichidagi xususiyatlar nima bilan ajratilgan?", 'Чем разделены свойства в фигурных скобках?', 'What separates the properties inside the curly brackets?')

// R2 — строка 2, coins без hero (ReferenceError)
C.s7.rounds[1].goal → L3("Kerak: «Tangalar: 60»", 'Нужно: «Монеты: 60»', 'Goal: “Coins: 60”')
C.s7.r2say → L3("Qahramon o'nta tanga topdi, konsol esa qizarib ketdi. Qatorni toping.", 'Герой нашёл десять монет — и консоль покраснела. Найди строку.', 'The hero found ten coins, and the console turned red. Find the line.')
C.s7.rounds[1].fixNo.set → L3("Tenglik belgisi elliknining o'rniga o'nni qo'ydi. Qo'shish kerak.", 'Знак равно положил десять вместо пятидесяти. Нужно прибавить.', 'The equals sign put ten in place of fifty. You need to add.')
C.s7.rounds[1].fixNo.case → L3("Katta C bilan bu boshqa nom: JavaScript Coins degan yangi xususiyat ochdi, coins esa o'zgarmadi. Xotiraga qarang.", 'Большая C — другое имя: JavaScript завёл новое свойство Coins, а coins не изменился. Посмотри в «Память».', 'A capital C makes a different name: JavaScript created a new property called Coins, and coins didn’t change. Look at Memory.')
C.s7.rounds[1].objOk → L3("Obyekt joyida: ism, jon, tangalar.", 'Объект в порядке: имя, жизни, монеты.', 'The object is fine: name, lives, coins.')
C.s7.rounds[1].belowRt → L3("Navbat bu qatorga yetib kelmadi: ikkinchi qatorda qizil xabar.", 'До этой строки очередь не дошла: на второй строке красная ошибка.', 'This line never got its turn: there’s a red message on line two.')
C.s7.rounds[1].why → L3("Alohida coins qutisi yo'q, tangalar hero ichida. Qo'shish hero nuqta coins ga" ,
 '…', '…')
```
`C.s7.rounds[1].why` выше обрезан при вёрстке, и в нём аффикс к коду. Окончательный текст R2 `why`, затем R3 и общие ключи:
```
C.s7.rounds[1].why → L3("Alohida coins qutisi yo'q, tangalar hero ichida. O'nta tanga hero nuqta coins xususiyatiga qo'shiladi.", 'Отдельной коробки coins нет — монеты внутри hero. Прибавлять нужно к hero точка coins.', 'There’s no separate coins box: the coins are inside hero. The ten coins get added to the hero dot coins property.')
C.s7.rounds[1].hint1 → L3("Qizil xabar qaysi qatorni ko'rsatyapti?", 'Какую строку называет красное сообщение?', 'Which line does the red message point to?')
C.s7.rounds[1].hint2 → L3("Tangalar qayerda? Alohida coins qutisi bormi?", 'Где лежат монеты? Есть ли отдельная коробка coins?', 'Where are the coins? Is there a separate coins box?')

// R3 — строка 2, объект переписан (красного нет)
C.s7.rounds[2].goal → L3("Kerak: «Kodi: 60»", 'Нужно: «Коди: 60»', 'Goal: “Kodi: 60”')
C.s7.r3say → L3("Tangalar o'zgardi, ism o'rnida esa undefined. Qizil xabar yo'q. Nosozlik qayerda?", 'Монеты поменялись, а вместо имени undefined. Красной ошибки нет. Где поломка?', 'The coins changed, but there’s undefined instead of the name. No red message. Where’s the bug?')
C.s7.rounds[2].fixNo.cmp → L3("Ikkita tenglik belgisi faqat solishtiradi: tangalar o'sha-o'sha qoldi.", 'Два знака равно только сравнивают — монеты остались прежними.', 'Two equals signs only compare: the coins stayed the same.')
C.s7.rounds[2].fixNo.obj → L3("Tangalar o'rniga butun obyekt tushdi. Oddiy son kerak.", 'В монеты лёг целый объект. Нужно просто число.', 'A whole object landed in the coins. You need just a number.')
C.s7.rounds[2].objOk → = C.s7.rounds[1].objOk
C.s7.rounds[2].msgOk → L3("Bu qator to'g'ri: u hero ichida endi ism yo'qligini halol ko'rsatdi.", 'Эта строка верна: она честно показала, что имени у hero больше нет.', 'This line is right: it honestly showed that hero has no name anymore.')
C.s7.rounds[2].why → L3("hero, tenglik belgisi va jingalak qavslar qutiga yangi obyekt qo'yadi, faqat tangalari bilan. Ism ham, jon ham yo'qoldi. Bitta xususiyat nuqta orqali o'zgartiriladi.", 'hero, равно и фигурные скобки кладут в коробку новый объект — с одними монетами. Имя и жизни пропали. Одно свойство меняют через точку.', 'hero, an equals sign and curly brackets put a new object in the box, with only the coins. The name and lives are gone. You change one property with a dot.')
C.s7.rounds[2].hint1 → L3("Ikkinchi qatordan keyin xotiraga qarang: hero ichida nima qoldi?", 'Посмотри в «Память» после второй строки: что осталось в hero?', 'Look at Memory after line two: what’s left in hero?')
C.s7.rounds[2].hint2 → L3("Bitta xususiyat o'zgaryaptimi yoki butun obyekt almashyaptimi?", 'Меняется одно свойство или весь объект?', 'Is one property changing, or the whole object?')

C.s7.hint3Line, C.s7.hint3 → как в Уроке 11
C.s7.right → [L3('Nishonga tegdi!', 'В яблочко!', 'Bullseye!'), L3("Ana o'zi!", 'Вот он!', 'That’s it!'), L3('Iz topildi!', 'След найден!', 'Found the trail!')]
C.s7.ok → L3("Profil tiklandi: ism ham, tangalar ham o'z o'rnida!", 'Профиль восстановлен: имя и монеты на своих местах!', 'The profile is back: the name and the coins are where they belong!')
```

### S8 — «Свой объект»
```
C.s8.eyebrow → L3("O'z obyektingiz", 'Свой объект', 'Your own object')
C.s8.ask → L3("Obyekt yarating, sonni o'zgartiring va yangi xususiyat qo'shing", 'Создай объект, измени число и добавь новое свойство', 'Create an object, change the number and add a new property')
C.s8.cards → [L3('Uy hayvoni', 'Питомец', 'Pet'), L3('Mashina', 'Машина', 'Car'), L3('Futbolchi', 'Футболист', 'Footballer')]
C.s8.goals → [L3("Kerak: tug'ilgan kun — age bittaga oshsin", 'Нужно: день рождения — age на один больше', 'Goal: a birthday, age goes up by one'), L3("Kerak: tezlashish — speed o'ntaga oshsin", 'Нужно: ускорение — speed на десять больше', 'Goal: speeding up, speed goes up by ten'), L3("Kerak: gol — goals bittaga oshsin", 'Нужно: гол — goals на один больше', 'Goal: a goal scored, goals goes up by one')]
C.s8.ph1 → L3('obyekt', 'объект', 'object')
C.s8.ph2 → L3("sonni o'zgartiring", 'измени число', 'change the number')
C.s8.ph3 → L3("yangi xususiyat", 'новое свойство', 'new property')
C.s8.say → L3("Bu safar obyektni o'zingiz yaratasiz! Kimning obyekti bo'lishini tanlang. Uni ismi va soni bilan yarating, sonni kartochkada aytilganidek o'zgartiring va yana bitta o'z xususiyatingizni qo'shing. Namuna yo'q.",
 'Дальше — твой объект, образца нет! Выбери, чей он. Создай его с именем и числом, поменяй число, как просит карточка, и добавь ещё одно своё свойство.',
 'This time you create the object yourself! Pick whose object it is. Create it with a name and a number, change the number as the card says, and add one more property of your own. No example.')
C.s8.checklist[0] → L3("Obyektda name (matn) va kartochkadagi son bor", 'В объекте есть name (текст) и число из карточки', 'The object has name (text) and the number from the card')
C.s8.checklist[1] → L3("Son kartochkada aytilganidek o'zgardi", 'Число изменилось, как просит карточка', 'The number changed as the card asks')
C.s8.checklist[2] → L3("Yangi xususiyat paydo bo'ldi", 'Появилось новое свойство', 'A new property appeared')
C.s8.checklist[3] → L3("Qizil xabar ham, undefined ham yo'q", 'Нет красной ошибки и нет undefined', 'No red message and no undefined')
C.s8.msgs.empty1 → L3("Birinchi qatorga obyektni yozing.", 'Впиши объект в первую строку.', 'Type the object into line one.')
C.s8.msgs.empty2 → L3("Ikkinchi qatorda sonni o'zgartiring.", 'Во второй строке измени число.', 'Change the number on line two.')
C.s8.msgs.empty3 → L3("Uchinchi qatorga yangi xususiyat qo'shing.", 'В третьей строке добавь новое свойство.', 'Add a new property on line three.')
C.s8.msgs.cyr → CYR_JS (во всех полях, вне кавычек)
C.s8.msgs.arrNot / round / noCurly / noClose / eqNot / semiNot / comma → = C.s4.rounds[1].msgs.*
C.s8.msgs.newBox → L3("Yangi quti kerak emas: bor obyektni o'zgartiramiz. Uning nomi, nuqta, xususiyat.", 'Новая коробка не нужна: меняем объект, который уже есть, — его имя, точка, свойство.', 'You don’t need a new box: we change the object that’s already there. Its name, a dot, the property.')
C.s8.msgs.rewrite → L3("Obyekt nomidan keyingi tenglik belgisi yangi obyekt qo'yadi, eski xususiyatlar yo'qoladi. Bitta xususiyat nuqta orqali o'zgartiriladi.", 'Знак равно после имени объекта кладёт новый объект, и старые свойства пропадут. Одно свойство меняют через точку.', 'An equals sign after the object’s name puts in a new object, and the old properties will be lost. You change one property with a dot.')
C.s8.msgs.noObj → L3("Alohida quti yo'q: son obyekt ichida yotibdi. Obyekt nomi, nuqta, xususiyat.", 'Отдельной коробки нет: число лежит внутри объекта. Имя объекта, точка, свойство.', 'There’s no separate box: the number is inside the object. The object’s name, a dot, the property.')
C.s8.msgs.apos → = Урок 16 C.s8.msgs.apos (urok-16/03, п. 4), дословно
C.s8.msgs.syntax1 → = C.s4.rounds[1].msgs.syntax
C.s8.msgs.syntax → L3("JavaScript qatorni tushunmadi. Tekshiring: obyekt nomi, nuqta, xususiyat, belgi, qiymat.", 'JavaScript не понял строку. Проверь: имя объекта, точка, свойство, знак, значение.', 'JavaScript didn’t understand the line. Check: the object’s name, a dot, the property, a sign, a value.')
C.s8.msgs.noQuote → = C.s4.rounds[1].msgs.noQuote
C.s8.msgs.objName → L3("Bunday nom yo'q. Obyekt birinchi qatordagi nom bilan ataladi.", 'Такого имени нет. Объект зовут так, как в первой строке.', 'There’s no such name. The object is called what it’s called in line one.')
C.s8.msgs.call → = C.s4.rounds[0].msgs.call
C.s8.msgs.needName → L3("Obyektda qo'shtirnoqdagi matnli name xususiyati bo'lishi kerak.", 'В объекте нужно свойство name с текстом в кавычках.', 'The object needs a name property with text in quotes.')
C.s8.msgs.needNum → L3("Obyektda kartochkadagi sonli xususiyat bo'lishi kerak: to'rtinchi qator so'rayotgani.", 'В объекте нужно числовое свойство из карточки — то, что спрашивает четвёртая строка.', 'The object needs the number property from the card: the one line four asks for.')
C.s8.msgs.noChange → L3("Son o'zgarmadi. Uni nuqta orqali, plyus teng bilan o'zgartiring.", 'Число не изменилось. Поменяй его через точку и плюс равно.', 'The number didn’t change. Change it with a dot and plus equals.')
C.s8.msgs.wrongStep → L3("Son kartochkada aytilgancha o'zgarmadi.", 'Число изменилось не на столько, сколько просит карточка.', 'The number didn’t change by as much as the card asks.')
C.s8.msgs.noNew → L3("Yangi xususiyat yo'q. Uni xuddi o'zgartirgandek qo'shing: obyekt nomi, nuqta, yangi nom, tenglik belgisi, qiymat.", 'Нового свойства нет. Добавь его так же, как меняют: имя объекта, точка, новое имя, равно, значение.', 'There’s no new property. Add it the same way you change one: the object’s name, a dot, a new name, an equals sign, a value.')
C.s8.msgs.handNum → L3("Son qo'lda yozilgan: boshqa obyekt bilan kerakli javob chiqmadi. Bor songa qo'shing.", 'Число вписано руками: с другим объектом вышло не то. Прибавь к тому, что уже есть.', 'The number is typed by hand: with a different object the right answer didn’t come out. Add to what’s already there.')
C.s8.msgs.hidden → L3("Boshqa obyekt bilan sinab ko'rdik: kerakli javob chiqmadi. Jadvalga qarang.", 'Мы проверили с другим объектом — вышло не то. Посмотри на таблицу.', 'We tried another object, and the right answer didn’t come out. Look at the table.')     // правка C
C.s8.msgs.other → L3("Konsolda kutilgan natija chiqmadi. Ro'yxatdagi to'rt shartni birma-bir tekshiring.", 'В консоли не то. Проверь четыре условия из списка по одному.', 'The console doesn’t show what’s expected. Check the four conditions in the list one by one.')     // правка G
C.s8.hints[0] → L3("Oldin obyekt: jingalak qavslar, name va kartochkadagi son. Keyin sonni o'zgartiring. Keyin o'z xususiyatingizni qo'shing.", 'Сначала объект: фигурные скобки, name и число из карточки. Потом поменяй число. Потом добавь своё свойство.', 'First the object: curly brackets, name and the number from the card. Then change the number. Then add your own property.')
C.s8.hints[1] → L3("Obyekt: nom, ikki nuqta, qiymat, vergul bilan. O'zgartirish: obyekt nomi, nuqta, xususiyat, plyus teng. Qo'shish: obyekt nomi, nuqta, yangi nom, tenglik belgisi, qiymat.", 'Объект: имя, двоеточие, значение, через запятую. Изменить: имя объекта, точка, свойство, плюс равно. Добавить: имя объекта, точка, новое имя, равно, значение.', 'The object: a name, a colon, a value, separated by commas. Change: the object’s name, a dot, the property, plus equals. Add: the object’s name, a dot, a new name, an equals sign, a value.')
C.s8.hints[2] → L3("Namunaga qarang: boshqa obyekt. Uni tanlagan kartochkangizga moslang.", 'Посмотри на образец: другой объект. Подгони его под свою карточку.', 'Look at the example: a different object. Adapt it to the card you picked.')
C.s8.example → 'let book = { title: "Ertak", pages: 40 };' · 'book.pages += 10;' · 'book.read = true;' (title — из OUT.tale)
C.s8.ok → L3("Obyektingiz jonlandi: son o'zgardi, yangi xususiyat paydo bo'ldi!", 'Твой объект ожил: число поменялось, новое свойство появилось!', 'Your object came to life: the number changed, and a new property appeared!')
```

### E1 — итог
```
C.e1.eyebrow → L3('Xulosa', 'Итог', 'Summary')
C.e1.ask → L3('Obyektlar: xususiyatlar va nuqta', 'Объекты: свойства через точку', 'Objects: properties with a dot')
C.e1.roles.obj → L3('{ name: "Kodi", coins: 50 } — obyekt: nom, ikki nuqta, qiymat, vergul bilan', '{ name: "Kodi", coins: 50 } — объект: имя, двоеточие, значение, через запятую', '{ name: "Kodi", coins: 50 } is an object: name, colon, value, separated by commas')
C.e1.roles.dot → L3("hero.coins — xususiyat nuqta orqali; alohida coins qutisi yo'q", 'hero.coins — свойство через точку; отдельной коробки coins нет', 'hero.coins is a property with a dot; there’s no separate coins box')
C.e1.roles.set → L3("hero.coins += 10 — bitta xususiyat o'zgaradi, qolganlari joyida", 'hero.coins += 10 — меняется одно свойство, остальные на месте', 'hero.coins += 10 changes one property; the rest stay put')
C.e1.roles.add → L3("hero.level = 2 — yangi xususiyat; hero = { … } — hammasini almashtiradi", 'hero.level = 2 — новое свойство; hero = { … } — заменит всё', 'hero.level = 2 adds a property; hero = { … } replaces everything')
C.e1.say[k:'riddle'] → L3("Bugungi topishmog'im kulgili chiqdi: men coins xususiyatini xuddi alohida qutidek chaqirgandim. Bunday quti yo'q, tangalar hero ichida yashaydi. Ularga faqat nuqta orqali boriladi.",
 'Смешная вышла у меня загадка: я позвал coins, как будто это отдельная коробка. Такой коробки нет — монеты живут внутри hero. Путь к ним — только через точку.',
 'My riddle today turned out funny: I called coins as if it were a separate box. There’s no such box: the coins live inside hero. The only way to them is with a dot.')
C.e1.say[k:'obj'] → L3("Obyekt — bitta quti, ichida nomli xususiyatlar: nom, ikki nuqta, qiymat, xususiyatlar orasida vergul.", 'Объект — одна коробка с подписанными свойствами: имя, двоеточие, значение, между свойствами запятая.', 'An object is one box with named properties: a name, a colon, a value, and commas between properties.')
C.e1.say[k:'dot'] → L3("Xususiyatni olish uchun obyekt nomi, nuqta va xususiyat nomi yoziladi: hero nuqta coins. Nom aniq yoziladi, harfi ham, katta-kichikligi ham.", 'Чтобы достать свойство, пишут имя объекта, точку и имя свойства: hero точка coins. Имя пишут точно, буква в букву.', 'To get a property, you write the object’s name, a dot and the property’s name: hero dot coins. The name is written exactly, letter for letter.')
C.e1.say[k:'set'] → L3("Nuqta orqali bitta xususiyatni o'zgartiramiz: tenglik belgisi yangi qiymat beradi, plyus teng yoki minus teng bor qiymatni o'zgartiradi. Qolgan xususiyatlar joyida qoladi.", 'Через точку меняют одно свойство: равно даёт новое значение, плюс равно или минус равно меняют то, что есть. Остальные свойства остаются на месте.', 'With a dot you change one property: an equals sign gives a new value, plus equals or minus equals change what’s there. The other properties stay put.')
C.e1.say[k:'add'] → L3("Yo'q xususiyatga nuqta orqali qiymat bersak, u qo'shiladi. Obyekt nomidan keyin tenglik belgisi va jingalak qavslar esa butun obyektni almashtiradi.", 'Если присвоить через точку свойство, которого не было, оно добавится. А имя объекта, равно и фигурные скобки заменяют весь объект.', 'Give a value with a dot to a property that wasn’t there, and it gets added. But the object’s name, an equals sign and curly brackets replace the whole object.')
C.e1.say[k:'own'] → L3("Mana, sizning obyektingiz: bitta quti, son o'zgardi, yangi xususiyat esa oxiriga qo'shildi.", 'А вот твой объект: одна коробка, число поменялось, а новое свойство встало в конец.', 'And here’s your object: one box, the number changed, and the new property went in at the end.')
C.e1.say[k:'ownKodi'] → L3("Mana, mening uy hayvonim: yoshi bittaga oshdi, rangi esa yangi xususiyat bo'lib qo'shildi.", 'А вот мой питомец: возраст стал на год больше, а цвет добавился новым свойством.', 'And here’s my pet: its age went up by one, and its colour was added as a new property.')     // правка H
C.e1.say[k:null] → L3("Zo'r ish! Endi qahramonning bitta tartibli qutisi bor. Lekin qahramonlar butun bir jamoa bo'lsa-chi? Yoki sumkada o'nta narsa bo'lsa, har birining o'z kuchi va narxi bilan? Shunday qutilarni qanday birga saqlaymiz va ularni qanday aylanib chiqamiz? Bu sirni keyingi darsda yechamiz!",
 'Отличная работа! Теперь у героя одна аккуратная коробка. А если героев целая команда? Или в сумке десять вещей, и у каждой своя сила и цена? Как хранить много таких коробок вместе и пройти по ним? Эту загадку разгадаем на следующем уроке!',
 'Great work! Now the hero has one tidy box. But what if there’s a whole team of heroes? Or ten things in the bag, each with its own strength and price? How do we keep lots of boxes like that together and go through them? We’ll crack that one next lesson!')
```
- `UI.nextLesson` + `UI.next` = «Obyektlar massivi» печатно. В голосе мостика нет ни «obyektlar massivi», ни «massiv».
- «aylanib chiqamiz» в мостике — слово Урока 20, ученик его знает.
- `C.e1.ask` повторяет тему урока; если в META название другое — взять оттуда.

## 4. Правки, которые меняют механику или данные (на подтверждение методисту)

**A. `UI.objType` — подпись типа объекта** «obyekt» / «объект» / “object” через `Object.assign(JE_UI, { objType: UI.objType })`, как предлагает методист (раздел 5, п. 3, по образцу `arrType`). Текстом поддерживаю.

**B. Ключ `C.s3.ok`** — итог после трёх раундов Predict, как в Уроках 19–20.

**C. `hidden` в S4 R1 и S8 — свои тексты** («boshqa qahramon», «boshqa obyekt») вместо ссылки на Урок 18: там «boshqa sumka», а сумки в этом уроке нет.

**D. Таблица прогонов: заголовок столбца — печатно из кода** (`hero.coins` в S4 R1; `potion.price` и `hero.coins` в S6; `pet.age` / `car.speed` / `player.goals` в S8), плюс `UI.expected`, `UI.got`. Подпись «сумка» Урока 20 здесь не подходит.

**E. S6, промах `set` на месте 2 — текст без числа.** «Станет двадцать» верно, только если на место 3 потом встанет `potion.price`, а оно ещё не выбрано. Новый текст правдив при любом третьем кусочке.

**F. S7 R1, `fixNo.eq` — новый текст.** В этом исправлении запятая уже стоит: «Vergul joyida, lekin … tenglik belgisi…».

**G. S8 `other` — свой текст** про четыре условия чек-листа. Ссылка на S4 R1 `other` («Kerak» kartochkasiga qarang») неточна: в S8 цель — карточка-задание с чек-листом, а не строка консоли.

**H. E1 `ownKodi`** — текст под запасную программу `pet` (age, color): «Mana, mening uy hayvonim…». Данные запасной программы — `OUT.petName`, `OUT.white` (Momiq, oq).

**I. Проверить исполнителю по всему уроку:**
- точка в речи — «hero nuqta coins» / «hero точка coins» / “hero dot coins”;
- `:` — «ikki nuqta», `{ }` — «jingalak qavslar», `-=` — «minus teng», `+=` — «plyus teng», `==` — «ikkita tenglik belgisi»;
- `>=` в узбекском — «kamida»;
- аффикс не клеится к коду: нет «hero'da», «coins ga», «Coins ni», «hero nuqta coins ga». Можно: «hero ichida», «hero qutisi», «coins xususiyatiga»;
- «xato» в речи нет, только «qizil xabar»;
- «obyekt» и «xususiyat» вводятся через «ya'ni» один раз (S2 `steps[1]`), дальше без него;
- RU без рода ученика: S5 `help[2]` «Меняешь… Удаляешь…», S8 `say` «Дальше — твой объект»;
- числа в речи — словами;
- имя, значение и число ученика не звучат ни в одном ключе S4 и S8;
- вещи и имена RU- и EN-урока — из `OUT`, в коде, вариантах, целях и образцах тоже;
- в мостике E1 нет «obyektlar massivi»;
- у `C.s7.rounds[1].why` в разделе 3 два блока: брать окончательный, под пометкой «обрезан при вёрстке», первый не переносить.
