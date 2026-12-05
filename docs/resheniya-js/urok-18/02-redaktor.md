Агент: редактор узбекского · Область: Урок 18 JS «Изменение массивов: push и pop» (`lessons/javascript/10-izmenenie-massivov.jsx`, n: 10, одна тема), этап «сценарий»
Запуск: 04.12.2026 · Версия: тексты к черновику методиста v1
Файлы (прочитаны, ничего не менял):
- черновик методиста `docs/resheniya-js/urok-18/01-metodist.md` — целиком (S1–S8, E1, payload, движок, допущения, 11 вопросов);
- в контексте и не перечитывались: мой `urok-16/02-redaktor.md`, мой `urok-17/02-redaktor.md`, `urok-16/03-metodist-podtverzhdenie.md`;
- глагол return: `docs/resheniya-js/urok-14/02-redaktor.md` — «funksiya javob qaytaradi», «javobni dasturga qaytarib bersa»;
- замок const: `tools/js2/j2.src.jsx` — «const ham quti ochadi, lekin qulf bilan. Qiymat bir marta solinadi», «qulfli quti», «yangi qiymat yozib bo'lmaydi».

Языки: uz/ru/en · Итог: тексты готовы. Подтверждение методиста по Уроку 17 (`urok-17/03`) ещё не готово, поэтому слова length взяты из моего `urok-17/02`. Новые правки механики и данных — в разделе 4 (A–G), они на подтверждение методисту.

**Охват.**
- Экраны: S1–S8, E1; `UI`, `OUT`.
- Показы S2 и S4: все остановки и помощь 1-2-3.
- S3: все причины R1 (19) и R2 (18).
- S5: все `no` трёх раундов, `why`, три `twin.why`, подсказки и `hint3`.
- S6: четыре причины по запуску, `hintLit`.
- S7: `fixNo`, «не та строка» и `why` трёх раундов.
- S8: все 23 причины.
- E1: плашки, семь реплик, «Keyingi dars».
- Опечатку в S2 `steps[1]` читал как «круглые скобки».

**Не проверено:**
- как голос v4 turbo читает «inv.push», «inv.pop», «undefined» внутри узбекской фразы. Это покажет только прогон с сервисом озвучки;
- вывод `tekshir.mjs`: исходника урока ещё нет, прогнать после сборки;
- расхождения с `urok-17/03`: сверить отдельным разделом, когда документ будет готов.

## 1. Ответы на вопросы методиста

**1. Как назвать push и pop.**
- Принимаю «massivning o'z funksiyasi», вызывают через точку. Слово «metod» не вводим.
- Ввод — S2 `steps[1]`: «push massivning o'z funksiyasi, shuning uchun undan keyin oddiy qavslar keladi».
- Смысл говорю сказуемым, без «ya'ni»: «push narsani massiv oxiriga qo'yadi», «pop oxirgi narsani olib chiqadi». Через «ya'ni» в курсе вводят термины, а push и pop — английские слова, их перевод ничего не даёт.
- Чтение вслух, как `console.log` и `inv.length` в Уроках 13–17 — слова кода пишутся как в коде:
  - `inv.push("xarita")` — «inv.push, qavs ichida xarita»;
  - `inv.pop()` — «inv.pop, bo'sh qavslar bilan»;
  - `let used = inv.pop()` — «let used teng inv.pop».

**2. Глагол «отдаёт».** У return в Уроках 13–14 — **«qaytaradi»** («funksiya javob qaytaradi», «javobni dasturga qaytarib bersa»). У pop беру тот же глагол, чтобы ученик узнал знакомое:
- «pop narsani tashlab yubormaydi: uni olib chiqadi va qaytaradi»;
- сравнение: «funksiya javob qaytargandek» — суффиксом «-dek», без двойного «xuddi … kabi»;
- RU — «отдаёт», EN — “gives back”, как у return.

**3. Пара глаголов.**
- **push — «oxiriga qo'yadi»** («xaritani sumkaning oxiriga qo'yadi»). Варианты методиста хуже: «qo'shadi» в курсе занят знаком плюс («qo'shish belgisi», S3 Урока 17), «soladi» — значением в коробке-переменной («qutiga soladi», Урок 2). Тогда в разборе `assignBag` оба глагола столкнулись бы в одной фразе.
- **pop — «oxirgi narsani olib chiqadi»**. «olib tashlaydi» не беру: оно почти совпадает с «tashlab yuboradi» из загадки, а разгадка держится именно на разнице «выбросил» и «вынул и отдал».
- RU: «кладёт в конец» / «вынимает последнюю». EN: “puts at the end” / “takes out the last one”.

**4. Загадка и признание.** Смысл «в мусор, а он отдаёт» передаю парой «axlatga tashlaydi» — «qaytarib beradi». Зачины Уроков 13–17 не повторяю: «Eshitdim…», «Aytishlaricha…», «Javobini topdim!», «Siz-chi, qaysi javobni tanlaysiz?», «Siz ham shunday deysizmi?», «Mana / Ana, gap nimada ekan», «Voy, men odamlardek…», «Sanoqda yanglishibman», «Bor-yo'g'i bitta katakka oshib ketibman», «Dars boshida men … deb turib olgandim», «Esingizdami, men … degandim». Новые обороты:
- **S1 `riddle`:** опора «Lekin massivning ikkita yordamchisi borligini bilib oldim» → ошибка «pop narsani axlatga tashlaydi, keyin uni qaytarib bo'lmaydi» → вывод «demak» → вопрос **«Siz bunga qo'shilasizmi?»**;
- **S4 `riddle`:** «Qarang-a! Kalit yo'qolmadi…» и **«pop funksiyasini bekorga ayblagan ekanman!»** (ru «Зря я ругал pop!», en “I blamed pop for nothing!”);
- **E1 `riddle`:** **«pop haqida bekorga yomon o'ylabman»**;
- **S5 `no.gone`** — без признания, по делу: «pop narsani tashlab yubormaydi, qaytaradi».

**5. const.** Беру слова Урока 2 — «qulf», «qulfli quti», «yangi qiymat yozib bo'lmaydi» — и одну новую мысль: **«Qulf qutining o'zida: unga tenglik belgisi bilan boshqa qiymat solib bo'lmaydi. push esa qutini almashtirmaydi, massivning ichiga narsa qo'yadi.»** Для 11–14 лет это понятно: ученик видел замок на коробке в «Памяти». Фразу «qulf ichidagi narsalarda emas» отдельно не говорю: «замок не на вещах» звучит загадкой, а «push кладёт внутрь, коробку не меняет» — понятным действием.

**6. «Посмотреть» и «забрать»:** **«Kvadrat qavslar faqat qaraydi, narsa sumkada qoladi. pop esa narsani sumkadan olib chiqadi.»** «olib oladi» — тавтология, не беру.

**7. Порядок:** «tartib», «oldin … keyin …» («avval» по словарю курса не используем): «Oldin qahramon eliksir ichadi, keyin xarita topadi».

**8. Строки `OUT`.**
- «Ishlatildi: », «Ichildi: » — подходят. RU — безличное «Использовано: », «Выпито: »: так снимается род вещи («ключ» и «зелье»). EN — “Used: ”, “Drank: ”.
- Карточку «Quti» менять: «quti» в курсе — коробка-переменная (Урок 2, «Xotira»). В разборах S8 «Quti qutisi» и «новая коробка не нужна» запутали бы. Предлагаю **«Sandiq»** (ru «Сундук», en “Chest”), имя массива `chest` (раздел 4, A).

**9. Название Урока 19:** «for sikli» / «Цикл for» / “The for loop”.
- В узбекской латинице — «sikl», «tsikl» — русское написание.
- Строка печатная. В мостике E1 нет ни «for», ни «sikl».

**10. Образы:**
- поезд, вагон в конец (S2) — подходит;
- стопка тарелок (S4) — подходит, по-узбекски «likopchalar taxlami»: верхнюю взял — она уже не в стопке, а у тебя в руке. Образ сходится с pop: убирает с конца и отдаёт в руку.

**11. Аффиксы:**
- подходят: «inv massiviga qo'yadi», «push funksiyasi», «used qutisiga», «pop qaytargan narsa», «undefined chiqdi», «pop funksiyasini» (аффикс к узбекскому слову);
- не используются: «push'ni», «pop'dan», «inv.push'ga».

## 2. Замечания к замыслу

1. **Вещи в RU- и EN-речи — `OUT`-слова своего языка** (Урок 16, правка B). RU-реакции черновика говорят «меч», «ключ» — так и оставляю. В коде RU- и EN-урока вещи тоже на своём языке.
2. **S8: образец третьей ступени** `["top", "kubik", "qo'g'irchoq"]` не годится:
   - «top» — не «мяч» (нужно «to'p»);
   - «qo'g'irchoq» с апострофом — ровно тот случай, ради которого в Уроке 16 завели причину `apos`;
   - предлагаю `["koptok", "kubik", "mashina"]` + `push("robot")`. «koptok» — «мяч» без апострофа (раздел 4, B).
3. **S7 R2, текст `fixNo.pop` черновика** («со скобками или без слова в них») запутан. Переписал: «Pop bo'sh qavslar bilan ham oxirgi narsani olib chiqadi: narsalar baribir kamaydi».
4. **S6: два верных порядка.** Разбор `pushFirst` («сначала пьёт, потом находит») верен для обоих: в обоих b раньше a.
5. **RU — без рода ученика.** Прошедшего времени второго лица нигде нет. «Теперь ты!», «Положи», «Расставь» — повелительные формы. Формы Коди («я ругал», «я переписал») — его собственные.
6. **Не повторяю дословно соседние уроки:**
   - S7 `say` — «Kimdir sumka kodiga qo'l tegizibdi…» (у Урока 17 «Panelim uch joydan ishdan chiqibdi», у 16 «Ana xolos, sumka buzilibdi»);
   - похвалы S5 и S7 — новые тройки;
   - мостик кончается «Keyingi darsda shu bilan tanishamiz!», а не концовками Уроков 15–17.
7. **Повторы в уроке разнесены:**
   - похвалы: Zo'r (S3 R1) → Barakalla (S3 `ok`) → Qoyil / Aniq / Juda to'g'ri (S5) → Ajoyib (S5 `ok`) → Tartib joyida (S6) → Ana, buzilish shu yerda / Ko'rdingiz / O'sha qator (S7) → Sumka yana ishlayapti (S7) → Sumkangiz jonlandi (S8) → Barakalla (E1, мостик);
   - «Endi navbat sizga!» — один раз (S3).
8. **Слово ученика нигде не звучит.** В S8 ни одна причина не называет вещь или число ученика. Вещи в разборах S3, S6, S7 — из фиксированных кодов, их гарантирует условие срабатывания (`pushFirst` — только карта, `countEarly` — только два). `sayHide` не нужен.
9. **Риски длины на 360×640:**
   - `C.s6.goal` и `C.s7.rounds[1].goal` с двумя строками консоли — две строки на всех языках;
   - `C.s8.checklist[1]`: uz длиннее ru примерно на 15%;
   - S2, запуск 2: пять ячеек-слов + «length: 5» — риск ширины, не текста.
10. **Новые слова** (draft, требуют валидации узбекским методистом курса): oxiriga qo'yadi; olib chiqadi; qaytarib beradi (о pop); yordamchi (о push / pop); axlatga tashlamoq; likopchalar taxlami; poyezd vagoni; sandiq (карточка S8); for sikli; ayblamoq («bekorga ayblagan ekanman»); jonlanmoq («sumkangiz jonlandi»).

## 3. Тексты

Узбекский написан первым. RU — на «ты», без рода ученика, EN — на “you”. Вещи в RU- и EN-речи и в коде — из `OUT` своего языка. Слова length — как в моём `urok-17/02`: «narsalar soni», «inv.length minus bir», «oxirgi katakdan keyin».

### UI и OUT
```
UI.lenLabel → L3('length', 'length', 'length')        // как в Уроке 17 (правка A Урока 17, ждёт urok-17/03)
UI.arrType → L3('massiv', 'массив', 'array')           // Урок 16
UI.next → L3('for sikli', 'Цикл for', 'The for loop')
UI.runBag → L3('Sumka', 'Сумка', 'Bag')                // первый столбец RunTable S3 R2, S8
UI.nItems → L3('{n} ta narsa', 'вещей: {n}', 'items: {n}')
UI.nextLesson, UI.unchecked, UI.twinNext, UI.mem, UI.memEmpty, UI.conEmpty, UI.expected, UI.got, UI.finish, UI.run, UI.err — как в Уроке 11.
```
```
OUT.redErr → L3('Qizil xato', 'Красная ошибка', 'A red error')
// вещи и самоцветы — как в Уроке 16: sword, shield, potion, key, map, apple, ruby, emerald, diamond
// подписи Урока 17: count «Sumkada: », lastFound «Oxirgi topilgan: », last «Oxirgisi: », total «Jami: »
OUT.used → L3('Ishlatildi: ', 'Использовано: ', 'Used: ')
OUT.drank → L3('Ichildi: ', 'Выпито: ', 'Drank: ')
// образцы третьих ступеней
OUT.fish → L3('baliq', 'рыбка', 'fish')                // S3: pets.push("baliq")
OUT.ball → L3('koptok', 'мяч', 'ball')                 // S8 (правка B)
OUT.cube → L3('kubik', 'кубик', 'block')
OUT.car → L3('mashina', 'машинка', 'car')
OUT.robot → L3('robot', 'робот', 'robot')
```

### S1 — «Вся сумка заново»
```
C.s1.eyebrow → L3('Sumka qaytadan', 'Вся сумка заново', 'The whole bag again')
C.s1.ask → L3('Kodni ishga tushiring', 'Запусти код', 'Run the code')
C.s1.say → L3("Salom! O'tgan dars oxirida so'radim: qahramon narsa topsa, uni o'yin davomida sumkaga qanday qo'yamiz? Hozir men buni mana bunday qilaman. Qani, ishga tushiring!",
 'Привет! В конце прошлого урока я спросил: герой нашёл вещь — как положить её в сумку прямо во время игры? Вот как я делаю сейчас. Ну-ка, запусти!',
 'Hi! At the end of last lesson I asked: when the hero finds a thing, how do we put it in the bag during the game? Here’s how I do it right now. Go on, run it!')
C.s1.two → L3("Qahramon xarita topdi, men esa butun sumkani boshidan yozib chiqdim, hamma narsani bittama-bitta. Narsalar yigirmata bo'lsa-chi? Har bir topilmaga yigirmata so'zni qaytadan yozasizmi? Bitta harf adashsa, butun sumka buziladi.",
 'Герой нашёл карту, и я переписал всю сумку заново, все вещи до одной. А если вещей двадцать? На каждую находку — двадцать слов заново? Одна опечатка — и вся сумка сломана.',
 'The hero found a map, and I rewrote the whole bag from scratch, every single thing. What if there were twenty things? Twenty words again for every find? One typo and the whole bag breaks.')
C.s1.riddle → L3("Lekin massivning ikkita yordamchisi borligini bilib oldim. push narsani sumkaning oxiriga qo'yadi, pop esa oxirgi narsani olib chiqadi. Faqat pop bilan bir muammo bor: u narsani axlatga tashlaydi, keyin uni qaytarib bo'lmaydi. Demak, qahramon eshikni kalit bilan ochsa, o'yin qaysi narsa ishlatilganini ayta olmaydi. Siz bunga qo'shilasizmi? Dars davomida tekshiramiz.",
 'Но я узнал, что у массива есть два помощника. push кладёт вещь в конец сумки, а pop вынимает последнюю. Только с pop беда: он выбрасывает вещь в мусор, и вернуть её уже нельзя. Значит, если герой открыл дверь ключом, игра не сможет сказать, какую вещь он использовал. Ты с этим согласен? Проверим по ходу урока.',
 'But I’ve learned that an array has two helpers. push puts a thing at the end of the bag, and pop takes out the last one. There’s just one problem with pop: it throws the thing in the bin, and you can’t get it back. So if the hero opens a door with a key, the game can’t say which thing was used. Do you agree? We’ll check during the lesson.')
C.s1.askDone → L3("Topishmoq: pop narsani tashlab yuboradimi, uni qaytarib bo'lmaydimi?", 'Загадка: pop выбрасывает вещь — и её уже не достать?', 'Riddle: does pop throw the thing away for good?')
```
RU «Ты с этим согласен?» — в краткой форме есть род. Заменить на **«Как думаешь, так и есть?»**. Окончательный текст `C.s1.riddle` ru кончается: «…какую вещь он использовал. Как думаешь, так и есть? Проверим по ходу урока.»

### S2 — показ «push кладёт в конец»
```
C.s2.eyebrow → L3("push oxiriga qo'yadi", 'push кладёт в конец', 'push puts it at the end')
C.s2.ask → L3('Kuzatib turing: xarita qayerga tushadi?', 'Следи: куда попадёт карта?', 'Keep watching: where will the map go?')
C.s2.askDone → L3("inv.push(…): narsa massiv oxiriga qo'yiladi", 'inv.push(…) кладёт вещь в конец массива', 'inv.push(…) puts a thing at the end of the array')
C.s2.say → L3("push bilan boshlaymiz. U xaritani qayerga qo'yarkin? Sumkaning oxiriga qarab turing.",
 'Начнём с push. Куда он положит карту? Следи за концом сумки.',
 'Let’s start with push. Where will it put the map? Watch the end of the bag.')
C.s2.steps[0] → L3("Xarita eng oxiriga, eliksirdan keyin tushdi. Boshqa narsalarga tegilmadi, hech narsani qaytadan yozish kerak emas.",
 'Карта легла в самый конец — после зелья. Остальные вещи не тронуты, переписывать ничего не нужно.',
 'The map went to the very end, after the potion. The other things weren’t touched, so nothing needs rewriting.')
C.s2.steps[1] → L3("Yozilishi shunday: massiv nomi, nuqta va push. push massivning o'z funksiyasi, shuning uchun undan keyin oddiy qavslar keladi, qavs ichida esa qo'yiladigan narsa. length esingizdami? U qavssiz, chunki u shunchaki son. push esa ish bajaradi, uni chaqiramiz.",
 'Запись такая: имя массива, точка и push. push — функция самого массива, поэтому после неё идут круглые скобки, а в скобках — то, что кладём. Помнишь length? Он без скобок, это просто число. А push — действие, его вызывают.',
 'Here’s how you write it: the array’s name, a dot and push. push is the array’s own function, so round brackets come after it, with the thing you’re putting in inside them. Remember length? It has no brackets because it’s just a number. push does a job, so you call it.')
C.s2.steps[2] → L3("length ham o'zi to'rt bo'ldi: narsalar bittaga ko'paydi.",
 'И length сам стал четыре: вещей стало на одну больше.',
 'And length became four by itself: there’s one more thing.')
C.s2.steps[3] → L3("Bir yo'la bir nechta narsani ham qo'ysa bo'ladi, vergul bilan. Ular xuddi shu tartibda oxiriga tushadi.",
 'Можно положить сразу несколько вещей через запятую — они встанут в конец в том же порядке.',
 'You can put several things in at once, with commas. They go to the end in the same order.')
C.s2.help[0] → L3("Xotirada qutining oxiriga va kataklar yonidagi songa qarang.", 'Смотри на конец коробки в «Памяти» и на число рядом с ячейками.', 'Look at the end of the box in Memory and at the number next to the cells.')
C.s2.help[1] → L3("inv.push narsani inv massivining oxiriga qo'yadi. Qolgan elementlar o'z joyida qoladi, length esa kattalashadi.", 'inv.push(…) кладёт значение в конец массива inv. Остальные элементы остаются на своих местах, а length становится больше.', 'inv.push(…) puts a value at the end of the inv array. The other elements stay where they are, and length gets bigger.')
C.s2.help[2] → L3("Hayotda ham shunday: poyezdni eslang. Yangi vagon oxiriga ulanadi, qolgan vagonlar joyida turaveradi.", 'В жизни так же: вспомни поезд. Новый вагон цепляют в конец, остальные стоят как стояли.', 'Same in life: think of a train. A new carriage is hooked on at the end, and the others stay where they were.')
```

### S3 — «Положи находку»
```
C.s3.eyebrow → L3("Topilmani qo'ying", 'Положи находку', 'Put the find in')
C.s3.say → L3("Endi navbat sizga! Qahramon xarita topdi. Uni sumkaga qo'ying, hech narsani qaytadan yozmasdan.",
 'Теперь твоя очередь! Герой нашёл карту. Положи её в сумку — без переписывания.',
 'Your turn! The hero found a map. Put it in the bag without rewriting anything.')
C.s3.msgs.cyr → CYR_JS (общий курса, кириллица только вне кавычек)

// R1 — строка 2 целиком
C.s3.rounds[0].ph → L3('kod', 'код', 'code')
C.s3.rounds[0].ask → L3("Xaritani sumkaning oxiriga qo'ying", 'Положи карту в конец сумки', 'Put the map at the end of the bag')
C.s3.rounds[0].goal → L3("Kerak: xarita sumkaning oxiriga tushsin", 'Нужно: карта легла в конец сумки', 'Goal: the map goes at the end of the bag')
C.s3.rounds[0].right → L3("Zo'r! Xarita sumkada, birorta narsa qaytadan yozilmadi.", 'Супер! Карта в сумке — и ни одна вещь не переписана.', 'Awesome! The map is in the bag, and nothing was rewritten.')
C.s3.rounds[0].hints[0] → L3("Ko'rsatuvdagidek: sumka nomi, nuqta va…?", 'Как в показе: имя сумки, точка и…?', 'Like in the demo: the bag’s name, a dot and…?')
C.s3.rounds[0].hints[1] → L3("Massiv nomi, nuqta, push va qavs ichida qo'shtirnoqdagi narsa.", 'Имя массива, точка, push и в скобках вещь в кавычках.', 'The array’s name, a dot, push, and in brackets the thing in quotes.')
C.s3.rounds[0].hints[2] → L3("Namunaga qarang: boshqa massivga boshqa narsa qo'yilgan.", 'Посмотри на образец: в другой массив положена другая вещь.', 'Look at the example: a different thing goes into a different array.')
C.s3.rounds[0].example → L3('pets.push("baliq");', 'pets.push("рыбка");', 'pets.push("fish");')
C.s3.rounds[0].msgs.empty → L3("Ikkinchi qatorga kod yozing.", 'Впиши код во вторую строку.', 'Type some code on line two.')
C.s3.rounds[0].msgs.logHere → L3("console.log uchinchi qatorda allaqachon bor. Bu yerda faqat xaritani qo'ying.", 'Вывод уже есть в третьей строке. Здесь только положи карту.', 'console.log is already on line three. Here, just put the map in.')
C.s3.rounds[0].msgs.newBox → L3("Yangi quti kerak emas: inv sumkasi allaqachon bor. Narsani unga qo'ying.", 'Новая коробка не нужна: сумка inv уже есть. Положи вещь в неё.', 'You don’t need a new box: the inv bag already exists. Put the thing in it.')
C.s3.rounds[0].msgs.rewrite → L3("Bunday qilsangiz, butun sumkani qaytadan yozasiz, men dars boshida qilgandek. Oxiriga bitta narsa qo'ying.", 'Так ты переписываешь всю сумку заново — как я в начале урока. Положи одну вещь в конец.', 'That rewrites the whole bag, like I did at the start of the lesson. Put one thing at the end.')
C.s3.rounds[0].msgs.assignBag → L3("Tenglik belgisi inv qutisiga yangi qiymat soladi, sumka esa yo'qoladi. push narsani sumkaga o'zi qo'yadi, tenglik belgisi kerak emas.", 'Знак равно кладёт в inv новое значение, и сумка пропадает. push сам кладёт вещь в сумку — знак равно не нужен.', 'The equals sign puts a new value into inv, and the bag is lost. push puts the thing in the bag by itself; no equals sign needed.')
C.s3.rounds[0].msgs.idxSet → L3("Kvadrat qavslar bilan narsa raqami bor katakka yoziladi. Sumkaning oxiriga esa push qo'yadi.", 'Через квадратные скобки вещь кладут в ячейку по номеру. А в конец сумки кладёт push.', 'Square brackets put a thing into a cell by its number. push is what puts it at the end of the bag.')
C.s3.rounds[0].msgs.noDot → L3("push qaysi massivniki? Oldin massiv nomini, keyin nuqta va push so'zini yozing.", 'Чей push? Пиши имя массива, точку и push.', 'Whose push is it? Write the array’s name, a dot and push.')
C.s3.rounds[0].msgs.noParen → L3("push ish bajaradi, uni qavslar bilan chaqiramiz. Qavs ichida qo'yiladigan narsa turadi.", 'push — действие, его вызывают со скобками. В скобках — вещь, которую кладём.', 'push does a job, so you call it with brackets. The thing you’re putting in goes inside them.')
C.s3.rounds[0].msgs.emptyPush → L3("push qavslari bo'sh, hech narsa qo'yilmadi. U yerga xaritani yozing.", 'В скобках push пусто — ничего не положилось. Впиши туда карту.', 'push’s brackets are empty, so nothing went in. Type the map there.')
C.s3.rounds[0].msgs.typo → L3("Konsol qizarib ketdi: massivda bunday funksiya yo'q. push so'zini kichik lotin harflari bilan yozing.", 'Консоль покраснела: такой функции у массива нет. Пиши push маленькими латинскими буквами.', 'The console turned red: the array has no such function. Write push in small English letters.')
C.s3.rounds[0].msgs.noFn → L3("Konsol qizarib ketdi: massivda bunday funksiya yo'q. Oxiriga qo'yishni push biladi.", 'Консоль покраснела: у массива нет такой функции. Положить в конец умеет push.', 'The console turned red: the array has no such function. The one that puts things at the end is push.')
C.s3.rounds[0].msgs.noQuote → L3("Narsa matn bo'ladi, matn esa qo'shtirnoqda yoziladi.", 'Вещь — это текст, а текст пишут в кавычках.', 'A thing is text, and text goes in quotes.')
C.s3.rounds[0].msgs.name → L3("Bunday quti yo'q. Sumkaning nomi inv.", 'Такой коробки нет. Сумка называется inv.', 'There’s no such box. The bag is called inv.')
C.s3.rounds[0].msgs.syntax → L3("JavaScript qatorni tushunmadi. Tekshiring: massiv nomi, nuqta, push va qavs ichida narsa.", 'JavaScript не понял строку. Проверь: имя массива, точка, push и вещь в скобках.', 'JavaScript didn’t understand the line. Check: the array’s name, a dot, push and the thing in brackets.')
C.s3.rounds[0].msgs.many → L3("Sumkaga bittadan ko'p narsa tushdi. Faqat xarita kerak.", 'В сумку легло больше одной вещи. Нужна только карта.', 'More than one thing went into the bag. Only the map is needed.')
C.s3.rounds[0].msgs.otherItem → L3("Oxiriga xarita emas, boshqa narsa tushdi. Qo'shtirnoqdagi so'zni tekshiring.", 'В конец легла не карта. Проверь слово в кавычках.', 'Something other than the map went to the end. Check the word in quotes.')
C.s3.rounds[0].msgs.noAdd → L3("Sumkada hamon uchta narsa: xarita tushmadi.", 'В сумке всё ещё три вещи — карта не легла.', 'There are still three things in the bag: the map didn’t go in.')
C.s3.rounds[0].msgs.fewer → L3("Narsalar kamayib qoldi, sizga esa xaritani qo'yish kerak.", 'Вещей стало меньше, а нужно положить карту.', 'There are fewer things now, but you need to put the map in.')
C.s3.rounds[0].msgs.other → L3("Sumkada boshqa narsa chiqdi. «Kerak» kartochkasiga qarang.", 'В сумке вышло другое. Посмотри на карточку «Нужно».', 'The bag came out differently. Check the Goal card.')

// R2 — console.log("Oxirgi topilgan: " + ¤);
C.s3.rounds[1].say → L3("Qahramon paneli oxirgi topilmani yozadi. Lekin qahramon har safar boshqa narsa topadi. Panel topilmani sumkaning o'zidan olsin.",
 'Панель героя пишет последнюю находку. Только герой каждый раз находит разное — пусть панель берёт находку из сумки.',
 'The hero panel shows the last find. But the hero finds something different each time, so let the panel take the find from the bag.')
C.s3.rounds[1].ph → L3('kod', 'код', 'code')
C.s3.rounds[1].ask → L3("Oxirgi topilmani qo'lda yozmasdan ko'rsating", 'Покажи последнюю находку, не вписывая её руками', 'Show the last find without typing it by hand')
C.s3.rounds[1].goal → L3("Kerak: «Oxirgi topilgan: xarita», qahramon nima topmasin", 'Нужно: «Последняя находка: карта» — что бы герой ни нашёл', 'Goal: “Last found: map”, whatever the hero finds')
C.s3.rounds[1].hints[0] → L3("push narsani qayerga qo'yadi? Oxirgi narsani qanday olardik, o'tgan dars esingizdami?", 'Куда push кладёт вещь? А как достать последнюю — помнишь прошлый урок?', 'Where does push put the thing? And how do you get the last one? Remember last lesson?')
C.s3.rounds[1].hints[1] → L3("push oxiriga qo'yadi, demak, topilma oxirgi narsa. Oxirgisi: massiv nomi, kvadrat qavslar, ichida inv.length minus bir.", 'push кладёт в конец — значит, находка последняя. Последняя: имя массива, квадратные скобки, в них inv.length минус один.', 'push puts it at the end, so the find is the last thing. The last one: the array’s name, square brackets, and inside inv.length minus one.')
C.s3.rounds[1].hints[2] → L3("Namunaga qarang: u boshqa massivdan oxirgi elementni oladi.", 'Посмотри на образец: он берёт последний элемент другого массива.', 'Look at the example: it takes the last element of a different array.')
C.s3.rounds[1].example → 'pets[pets.length - 1]'
C.s3.rounds[1].msgs.empty → L3("Bo'sh joyga kod yozing.", 'Впиши код в пропуск.', 'Type some code into the gap.')
C.s3.rounds[1].msgs.whole → L3("Bu qator kodda allaqachon bor. Faqat matndan keyin turadigan narsani yozing.", 'Эта строка уже есть в коде. Впиши только то, что встанет после текста.', 'That line is already in the code. Type only what goes after the text.')
C.s3.rounds[1].msgs.again → L3("Xarita sumkada allaqachon bor, uni ikkinchi qator qo'ydi. Bu yerda uni olish kerak.", 'Карта уже в сумке — её положила вторая строка. Здесь её нужно достать.', 'The map is already in the bag: line two put it there. Here you need to get it out.')
C.s3.rounds[1].msgs.call → L3("length so'zidan keyin oddiy qavslar kerak emas: u funksiya emas.", 'После length круглые скобки не нужны: это не функция.', 'You don’t need round brackets after length: it isn’t a function.')
C.s3.rounds[1].msgs.name → = C.s3.rounds[0].msgs.name
C.s3.rounds[1].msgs.syntax → L3("JavaScript yozganingizni tushunmadi. Massiv nomi, keyin kvadrat qavsda indeks.", 'JavaScript не понял запись. Имя массива, потом индекс в квадратных скобках.', 'JavaScript didn’t understand what you wrote. The array’s name, then an index in square brackets.')
C.s3.rounds[1].msgs.edge → L3("undefined chiqdi: bunday katak yo'q, u oxirgi katakdan keyin. Oxirgi narsaning indeksi narsalar sonidan bitta kam.", 'Вышло undefined: такой ячейки нет, она после последней. Индекс последней вещи на один меньше, чем вещей.', 'undefined came out: there’s no such cell, it’s after the last one. The last thing’s index is one less than the number of things.')
C.s3.rounds[1].msgs.idxNotItem → L3("Oxirgi katakning indeksi chiqdi, sizga esa narsaning o'zi kerak. Uni kvadrat qavsga qo'ying.", 'Вышел номер последней ячейки, а нужна сама вещь. Поставь его в квадратные скобки.', 'The last cell’s index came out, but you need the thing itself. Put it in square brackets.')
C.s3.rounds[1].msgs.len → L3("Narsalar soni chiqdi. Sizga esa oxirgi narsa kerak.", 'Вышло число вещей. А нужна последняя вещь.', 'The number of things came out. You need the last thing.')
C.s3.rounds[1].msgs.wholeArr → L3("Butun sumka chiqib qoldi. Faqat oxirgi narsa kerak.", 'Вышла вся сумка. Нужна только последняя вещь.', 'The whole bag came out. Only the last thing is needed.')
C.s3.rounds[1].msgs.byHand → L3("Qo'lda yozilgan so'z o'zgarmaydi, qahramon esa boshqa narsa topadi. Panel oxirgi narsani sumkadan olsin. Jadvalga qarang.", 'Слово, вписанное руками, не меняется, а герой найдёт другую вещь. Пусть панель возьмёт последнюю из сумки. Посмотри на таблицу.', 'A word typed by hand doesn’t change, but the hero will find something else. Let the panel take the last thing from the bag. Look at the table.')
C.s3.rounds[1].msgs.byHandIdx → L3("Qo'lda yozilgan raqam faqat bitta sumkaga to'g'ri keladi. Uni length hisoblasin. Jadvalga qarang.", 'Номер, вписанный руками, верен только для одной сумки. Пусть его посчитает length. Посмотри на таблицу.', 'A number typed by hand is right for only one bag. Let length work it out. Look at the table.')
C.s3.rounds[1].msgs.hidden → L3("Boshqa topilma bilan sinab ko'rdik: kerakli javob chiqmadi. Jadvalga qarang.", 'С другой находкой вышло не то. Посмотри на таблицу.', 'We tried it with a different find, and the right answer didn’t come out. Look at the table.')
C.s3.rounds[1].msgs.other → L3("Oxirgi topilma chiqmadi. «Kerak» kartochkasiga qarang.", 'Вышла не последняя находка. Посмотри на карточку «Нужно».', 'That’s not the last find. Check the Goal card.')

C.s3.ok → L3("Barakalla! push oxiriga qo'yadi, inv.length minus bir esa o'sha yerdan oladi. Qahramon nima topmasin, panel ko'rsatadi.",
 'Ура! push кладёт в конец, а inv.length минус один достаёт оттуда. Что бы герой ни нашёл — панель покажет.',
 'Hooray! push puts it at the end, and inv.length minus one takes it from there. Whatever the hero finds, the panel will show it.')
```

### S4 — показ «pop вынимает последнюю и отдаёт её» (разгадка)
```
C.s4.eyebrow → L3('pop oxirgisini olib chiqadi', 'pop вынимает последнюю', 'pop takes out the last one')
C.s4.ask → L3("Kuzatib turing: kalit qayerga ketadi?", 'Следи: куда денется ключ?', 'Keep watching: where will the key go?')
C.s4.askDone → L3("pop oxirgi narsani olib chiqadi va uni qaytaradi", 'pop вынимает последнюю вещь и отдаёт её', 'pop takes out the last thing and gives it back')
C.s4.say → L3("Endi pop. Qahramon eshikni kalit bilan ochdi, kalit endi kerak emas. Qani, u qayerga ketarkin?",
 'Теперь pop. Герой открыл дверь ключом, ключ больше не нужен. Посмотрим, куда он денется.',
 'Now pop. The hero opened the door with the key, so the key isn’t needed any more. Let’s see where it goes.')
C.s4.steps[0] → L3("pop oxirgi narsani, ya'ni kalitni olib chiqdi. Qavslar bo'sh: pop'ga nimani olishni aytish shart emas, u doim oxirgisini oladi. length ham o'zi uch bo'ldi.",
 'pop вынул последнюю вещь — ключ. Скобки пустые: pop не нужно говорить, что брать, он всегда берёт последнюю. И length сам стал три.',
 'pop took out the last thing: the key. The brackets are empty: you don’t have to tell pop what to take, it always takes the last one. And length became three by itself.')
C.s4.steps[1] → L3("Qavs ichiga qilichni yozsak-chi? Qarang: pop baribir kalitni olib chiqdi. Qavs ichidagini u eshitmaydi, shuning uchun qavslar bo'sh qoldiriladi.",
 'А если написать в скобках меч? Смотри: pop всё равно вынул ключ. Что в скобках, он не слушает — поэтому их оставляют пустыми.',
 'What if we write the sword in the brackets? Look: pop still took out the key. It ignores whatever is in the brackets, so they’re left empty.')
C.s4.steps[2] → L3("Kalit g'oyib bo'ldi. Aytgandim-ku, axlatga ketdi… Yoki yo'qmi? Uni qutiga tutib olishga urinib ko'raman.",
 'Ключ исчез. Я же говорил: в мусор… Или нет? Попробую поймать его в коробку.',
 'The key vanished. I told you: in the bin… Or not? Let me try to catch it in a box.')
C.s4.riddle → L3("Qarang-a! Kalit yo'qolmadi, u used qutisiga uchib o'tdi. pop narsani tashlab yubormaydi: uni sumkadan olib chiqadi va qaytaradi, funksiya javob qaytargandek. Menga faqat uni tutib olish qolgandi: let used teng inv.pop. pop funksiyasini bekorga ayblagan ekanman!",
 'Вот это да! Ключ не пропал — он перелетел в коробку used. pop не выбрасывает вещь: он вынимает её из сумки и отдаёт, как функция отдаёт ответ. Мне оставалось только поймать её: let used равно inv.pop. Зря я ругал pop!',
 'Look at that! The key didn’t vanish: it flew into the used box. pop doesn’t throw the thing away: it takes it out of the bag and gives it back, the way a function gives back an answer. All I had to do was catch it: let used equals inv.pop. I blamed pop for nothing!')
C.s4.steps[3] → L3("Endi o'yin kalit ishlatilganini biladi, sumkada esa uchta narsa qoldi.",
 'Теперь игра знает, что использован ключ, а в сумке осталось три вещи.',
 'Now the game knows the key was used, and there are three things left in the bag.')
C.s4.help[0] → L3("Oxirgi katakka qarang: u qayerga ketyapti? Yangi used qutisiga ham qarang.", 'Смотри на последнюю ячейку: куда она уходит? И на новую коробку used.', 'Look at the last cell: where is it going? And at the new used box.')
C.s4.help[1] → L3("inv.pop massivning oxirgi elementini olib chiqadi va uni qaytaradi. Qaytarilgan narsani qutiga solsa bo'ladi: let used teng inv.pop.", 'inv.pop() вынимает последний элемент массива и отдаёт его. Отданное можно положить в коробку: let used = inv.pop().', 'inv.pop() takes out the array’s last element and gives it back. You can put what it gives back into a box: let used = inv.pop().')
C.s4.help[2] → L3("Hayotda ham shunday: likopchalar taxlamini eslang. Eng ustidagisini olasiz, u endi taxlamda emas, qo'lingizda.", 'В жизни так же: вспомни стопку тарелок. Берёшь верхнюю — она уже не в стопке, а у тебя в руках.', 'Same in life: think of a stack of plates. You take the top one, and it’s no longer in the stack: it’s in your hands.')
```
`steps[0]`: аффикс «pop'ga» нарушает правило. Окончательный uz-текст: «…Qavslar bo'sh: pop funksiyasiga nimani olishni aytish shart emas, u doim oxirgisini oladi…». «ya'ni kalitni» тоже убираю — «ya'ni» в курсе только для терминов. Окончательно: «pop oxirgi narsani, kalitni olib chiqdi.»

### S5 — «Что выведет консоль?»
```
C.s5.eyebrow → L3('Sumka nima bo\'ldi?', 'Что стало с сумкой?', 'What happened to the bag?')
C.s5.ask → L3('Konsolda nima chiqadi?', 'Что появится в консоли?', 'What will the console show?')
C.s5.say → L3("Endi siz taxmin qilasiz! push va pop sumka bilan nima qilayotganini kuzating.",
 'Твоя очередь угадывать! Следи, что push и pop делают с сумкой.',
 'Your turn to guess! Watch what push and pop do to the bag.')
C.s5.right → [L3('Qoyil!', 'Здорово!', 'Nice one!'), L3('Aniq!', 'Точно!', 'Exactly!'), L3("Juda to'g'ri!", 'Совершенно верно!', 'Spot on!')]

// R1 — push, потом pop (opts: OUT.potion · 'undefined' · OUT.key · OUT.sword; верный 2)
C.s5.rounds[0].no.skipPush → L3("Oldin push kalitni oxiriga qo'ydi, oxirgi narsa kalit bo'ldi. pop eliksirni emas, kalitni olib chiqdi.", 'Сначала push положил ключ в конец — последним стал ключ. pop вынул его, а не зелье.', 'First push put the key at the end, so the key became the last thing. pop took out the key, not the potion.')
C.s5.rounds[0].no.gone → L3("pop narsani tashlab yubormaydi, uni qaytaradi: narsa used qutisiga tushdi.", 'pop не выбрасывает вещь — он её отдаёт, и она легла в коробку used.', 'pop doesn’t throw the thing away; it gives it back, and it dropped into the used box.')
C.s5.rounds[0].no.first → L3("pop oxiridan oladi, boshidan emas. Qilich birinchi turibdi, pop unga tegmaydi.", 'pop берёт с конца, а не с начала. Меч лежит первым — его pop не трогает.', 'pop takes from the end, not the start. The sword is first, so pop doesn’t touch it.')
C.s5.rounds[0].why → L3("push kalitni oxiriga qo'ydi, pop oxirgi narsani, o'sha kalitni olib chiqdi va used qutisiga qaytardi.", 'push положил ключ в конец, pop вынул последнюю вещь — этот же ключ — и отдал её в used.', 'push put the key at the end, and pop took out the last thing, that same key, and gave it to used.')
C.s5.rounds[0].twin.why → L3("push olmosni oxiriga qo'ydi, pop o'shani olib chiqdi.", 'push положил алмаз в конец, pop его же и вынул.', 'push put the diamond at the end, and pop took that same one out.')

// R2 — слово в скобках pop (opts: OUT.sword · OUT.shield · 'undefined' · OUT.redErr; верный 0)
C.s5.rounds[1].no.named → L3("pop narsani nomidan qidirmaydi. Qavs ichidagini eshitmaydi: oxirgi narsani, eliksirni olib chiqdi. Qilich joyida qoldi.", 'pop не ищет вещь по имени. Что в скобках, он не слушает: вынул последнюю — зелье. Меч остался на месте.', 'pop doesn’t look for a thing by name. It ignores what’s in the brackets: it took out the last thing, the potion. The sword stayed put.')
C.s5.rounds[1].no.allGone → L3("pop faqat bitta narsani, oxirgisini olib chiqadi. Indeksi nol bo'lgan katakda hamon qilich turibdi.", 'pop вынимает только одну вещь — последнюю. В ячейке с индексом ноль по-прежнему меч.', 'pop takes out just one thing, the last one. The cell with index zero still holds the sword.')
C.s5.rounds[1].no.err → L3("Qizil xabar yo'q: qavs ichidagi ortiqcha narsani pop shunchaki sezmaydi.", 'Красной ошибки нет: лишнее в скобках pop просто не замечает.', 'There’s no red error: pop simply ignores anything extra in the brackets.')
C.s5.rounds[1].why → L3("pop qavs ichida nima bo'lmasin, doim oxirgi narsani olib chiqadi. Shuning uchun pop qavslari bo'sh bo'ladi.", 'pop всегда вынимает последнюю вещь, что бы ни стояло в скобках. Поэтому скобки у pop пустые.', 'pop always takes out the last thing, whatever is in the brackets. That’s why pop’s brackets are empty.')
C.s5.rounds[1].twin.why → L3("pop oxirgisini, olmosni olib chiqdi. Yoqut indeksi nol bo'lgan katakda qoldi.", 'pop вынул алмаз — последний. Рубин остался в ячейке с индексом ноль.', 'pop took out the diamond, the last one. The ruby stayed in the cell with index zero.')

// R3 — const и push (opts: '2' · '3' · OUT.redErr · 'undefined'; верный 1)
C.s5.rounds[2].no.lockAll → L3("const qulfi qutining o'zida: unga tenglik belgisi bilan boshqa qiymat solib bo'lmaydi. push esa qutini almashtirmaydi, massivning ichiga narsa qo'yadi. Narsalar uchta bo'ldi.", 'Замок const — на самой коробке: в неё нельзя положить другое значение знаком равно. А push коробку не меняет, он кладёт вещь внутрь массива. Вещей стало три.', 'The const lock is on the box itself: you can’t put a different value into it with an equals sign. push doesn’t change the box; it puts a thing inside the array. Now there are three things.')
C.s5.rounds[2].no.errConst → L3("Qizil xabar inv, tenglik belgisi va yangi massiv yozsak chiqardi. push tenglik belgisini ishlatmaydi.", 'Красная ошибка была бы, если бы мы написали inv, знак равно и новый массив. push знак равно не использует.', 'A red error would come up if we wrote inv, an equals sign and a new array. push doesn’t use an equals sign.')
C.s5.rounds[2].no.und → L3("length doim son bo'ladi: massivda nechta narsa borligi. Ikkita edi, push uchinchisini qo'ydi.", 'length — всегда число: сколько вещей в массиве. Было две, push положил третью.', 'length is always a number: how many things are in the array. There were two, and push added a third.')
C.s5.rounds[2].why → L3("const qutiga tenglik belgisi bilan boshqa qiymat solishni taqiqlaydi. Massiv ichidagi narsalarni esa push ham, pop ham o'zgartira oladi.", 'const запрещает класть в коробку другое значение знаком равно. А вещи внутри массива push и pop менять могут.', 'const stops you putting a different value into the box with an equals sign. But push and pop can change the things inside the array.')
C.s5.rounds[2].twin.why → L3("push bir yo'la ikkita narsa qo'ydi: bitta edi, uchta bo'ldi. const bunga xalaqit bermaydi.", 'push положил сразу две вещи — было одна, стало три. const этому не мешает.', 'push put in two things at once: there was one, now there are three. const doesn’t get in the way.')

C.s5.hints[0] → L3("Sumkani qatorma-qator kuzating: har bir qatordan keyin unda nima bor?", 'Проследи сумку строка за строкой: что в ней после каждой строки?', 'Follow the bag line by line: what’s in it after each line?')
C.s5.hints[1] → L3("push oxiriga qo'yadi, pop oxirgisini olib chiqib qaytaradi. pop qavsida nima turgani muhim emas. const push va pop'ga xalaqit bermaydi.", 'push кладёт в конец, pop вынимает последнюю и отдаёт её. Что стоит в скобках pop, неважно. const не мешает push и pop.', 'push puts things at the end; pop takes out the last one and gives it back. What’s in pop’s brackets doesn’t matter. const doesn’t stop push and pop.')
C.s5.hint3 → L3("Mana, har bir qatordan keyingi sumka. Oxirgi qatordan oldin unda nima bor?", 'Вот сумка после каждой строки. Что в ней перед последней строкой?', 'Here’s the bag after each line. What’s in it before the last line?')
C.s5.ok → L3("Ajoyib! push bilan pop'ni endi adashtirmaysiz.", 'Здорово! Теперь push и pop не перепутаешь.', 'Great! Now you won’t mix up push and pop.')
```
Аффиксы «push va pop'ga» (`hints[1]`) и «pop'ni» (`ok`) — нарушение правила. Окончательно:
- `hints[1]`: «…const push va pop funksiyalariga xalaqit bermaydi.»;
- `ok`: «Ajoyib! Endi push bilan pop funksiyasini adashtirmaysiz.»

### S6 — «Расставь события по порядку»
```
C.s6.eyebrow → L3('Tartibni tiklang', 'Расставь по порядку', 'Put it in order')
C.s6.ask → L3("Qatorlarni tartibga keltiring va ishga tushiring", 'Расставь строки по порядку и запусти', 'Put the lines in order and run')
C.s6.goal → L3("Kerak: «Ichildi: eliksir» · «Sumkada: 3»", 'Нужно: «Выпито: зелье» · «В сумке: 3»', 'Goal: “Drank: potion” · “In the bag: 3”')
C.s6.say → L3("Qahramon oldin eliksir ichdi, keyin xarita topdi. Panel nima ichilganini va sumkada nechta narsa borligini yozadi. Lekin men qatorlarni aralashtirib yuboribman! Ularni to'g'ri tartibga keltiring-da, ishga tushiring.",
 'Герой сначала выпил зелье, а потом нашёл карту. Панель пишет, что выпито и сколько вещей в сумке. Но я перепутал строки! Расставь их как надо и запусти.',
 'The hero first drank the potion, then found a map. The panel shows what was drunk and how many things are in the bag. But I’ve mixed up the lines! Put them in the right order and run.')
C.s6.msgs.useEarly → L3("used qatori used narsa olishidan oldin ishladi. Oldin narsani oling, keyin nima ichilganini yozing.", 'Строка с used сработала раньше, чем used получил вещь. Сначала забери вещь, потом пиши, что выпито.', 'The used line ran before used got the thing. Take the thing first, then write what was drunk.')
C.s6.msgs.pushFirst → L3("pop oxirgi narsani olib chiqdi, oxirgisi esa allaqachon xarita edi. Oldin qahramon eliksir ichadi, keyin xarita topadi.", 'pop вынул последнюю вещь — а последней уже стала карта. Сначала герой пьёт зелье, потом находит карту.', 'pop took out the last thing, and the last thing was already the map. First the hero drinks the potion, then finds the map.')
C.s6.msgs.outOrder → L3("Panel oldin nima ichilganini, keyin sumkada nechta narsa borligini yozadi. «Kerak» kartochkasiga qarang.", 'Панель сначала пишет, что выпито, а потом — сколько в сумке. Посмотри на «Нужно».', 'The panel first shows what was drunk, then how many things are in the bag. Check the Goal card.')
C.s6.msgs.countEarly → L3("Sumka xarita hali yo'qligida sanaldi.", 'Сумку посчитали, когда карты в ней ещё не было.', 'The bag was counted before the map was in it.')
C.s6.hints[0] → L3("Qaysi biri oldin bo'ladi: eliksirmi yoki xarita? Qaysi qator eliksirni oladi?", 'Что происходит раньше: зелье или карта? Какая строка — зелье?', 'Which happens first: the potion or the map? Which line takes the potion?')
C.s6.hints[1] → L3("pop oxirgi narsani oladi. Xaritani oldinroq qo'ysangiz, pop o'shani olib chiqadi. Oldin pop, keyin push. Narsalar eng oxirida sanaladi.", 'pop забирает последнюю вещь. Если раньше положить карту, pop заберёт её. Сначала pop, потом push. Число вещей считают в самом конце.', 'pop takes the last thing. If you put the map in earlier, pop takes the map. pop first, then push. Count the things at the very end.')
C.s6.hint3 → L3("Bu ikki qator birinchi turadi, aynan shu tartibda.", 'Эти две строки — первыми, именно в таком порядке.', 'These two lines go first, in exactly this order.')
C.s6.hintLit → L3("Birinchi qator o'z joyiga qo'yildi. Qolganlarini davom ettiring.", 'Первая строка встала на место. Продолжай с остальными.', 'The first line is in place now. Carry on with the rest.')
C.s6.ok → L3("Tartib joyida! pop hozir oxirida turgan narsani oladi. Eliksir ichildi, xarita sumkada, narsalar uchta.",
 'Порядок на месте! pop берёт то, что последнее сейчас. Зелье выпито, карта в сумке, вещей три.',
 'The order’s right! pop takes whatever is last right now. The potion is drunk, the map is in the bag, and there are three things.')
```

### S7 — «Найди и почини»
```
C.s7.eyebrow → L3('Sumkani tuzating', 'Почини сумку', 'Fix the bag')
C.s7.ask → L3("Buzuq qatorni bosing, keyin tuzatishni tanlang", 'Нажми сломанную строку, потом выбери исправление', 'Tap the broken line, then pick the fix')
C.s7.askFix → L3("To'g'ri tuzatishni tanlang", 'Выбери верное исправление', 'Pick the right fix')
C.s7.say → L3("Kimdir sumka kodiga qo'l tegizibdi: endi u uch joyda buzuq. Har bir kodda buzuq qatorni toping-da, tuzating.",
 'Кто-то полез в код сумки — теперь она сломана в трёх местах. В каждом коде найди сломанную строку и почини.',
 'Someone messed with the bag’s code, and now it’s broken in three places. Find the broken line in each code and fix it.')

// R1 — строка 2, inv.Push → TypeError
C.s7.rounds[0].goal → L3("Kerak: «Sumkada: 4»", 'Нужно: «В сумке: 4»', 'Goal: “In the bag: 4”')
C.s7.r1say → L3("Konsol qizarib ketdi. Qizil xabar qaysi qatorni ko'rsatyapti?", 'Консоль покраснела. Какую строку называет красное сообщение?', 'The console turned red. Which line does the red message point to?')
C.s7.rounds[0].fixNo.paren → L3("Qavslarsiz JavaScript qatorni tushunmadi, konsol yana qizardi. push uchun narsa qavs ichida yoziladi.", 'Без скобок JavaScript не понял строку — консоль снова красная. Вещь для push пишут в скобках.', 'Without brackets, JavaScript didn’t understand the line, and the console is red again. The thing for push goes in brackets.')
C.s7.rounds[0].fixNo.add → L3("Massivda add degan funksiya yo'q. Oxiriga qo'yishni push biladi.", 'У массива нет функции add. Положить в конец умеет push.', 'An array has no add function. The one that puts things at the end is push.')
C.s7.rounds[0].arrOk → L3("Sumka joyida: uchta narsa, vergul bilan.", 'Сумка в порядке: три вещи через запятую.', 'The bag is fine: three things with commas.')
C.s7.rounds[0].belowRt → L3("Bu qatorga navbat yetmadi: ikkinchi qatorda qizil xabar chiqdi.", 'До этой строки очередь не дошла: на второй строке красная ошибка.', 'This line never got its turn: there’s a red error on line two.')
C.s7.rounds[0].why → L3("Katta P bilan bu boshqa so'z. Massivda bunday funksiya yo'q, shuning uchun konsol qizardi. push kichik harflar bilan yoziladi.", 'Большая P — уже другое слово. Такой функции у массива нет, вот консоль и покраснела. push пишут маленькими буквами.', 'With a capital P it’s a different word. The array has no such function, so the console turned red. push is written in small letters.')
C.s7.rounds[0].hint1 → L3("Qizil xabar qaysi qatorni ko'rsatyapti?", 'Какую строку называет красное сообщение?', 'Which line does the red message point to?')
C.s7.rounds[0].hint2 → L3("Nuqtadan keyingi so'zni harfma-harf o'qing.", 'Прочитай слово после точки буква за буквой.', 'Read the word after the dot letter by letter.')

// R2 — строка 2, pop вместо push
C.s7.rounds[1].goal → L3("Kerak: «Sumkada: 4» · «Oxirgisi: xarita»", 'Нужно: «В сумке: 4» · «Последняя: карта»', 'Goal: “In the bag: 4” · “Last: map”')
C.s7.r2say → L3("Qahramon xarita topdi, narsalar esa kamayib qoldi! Qizil xabar yo'q. Buzilish qayerda?", 'Герой нашёл карту, а вещей стало меньше! Красной ошибки нет. Где поломка?', 'The hero found a map, but there are fewer things! No red error. Where’s the bug?')
C.s7.rounds[1].fixNo.pop → L3("pop bo'sh qavslar bilan ham oxirgi narsani olib chiqadi: narsalar baribir kamaydi. Qo'yishni push biladi.", 'pop и с пустыми скобками вынимает последнюю вещь — вещей всё равно стало меньше. Класть умеет push.', 'pop takes out the last thing even with empty brackets, so there are still fewer things. The one that puts things in is push.')
C.s7.rounds[1].fixNo.quote → L3("Qo'shtirnoqsiz xaritani JavaScript quti nomi deb o'yladi va bunday qutini topmadi. Matn qo'shtirnoqda yoziladi.", 'Карта без кавычек — JavaScript ищет коробку с таким именем и не находит. Текст пишут в кавычках.', 'Without quotes, JavaScript took map for a box name and couldn’t find that box. Text goes in quotes.')
C.s7.rounds[1].arrOk → L3("Sumka joyida: uchta narsa.", 'Сумка в порядке: три вещи.', 'The bag is fine: three things.')
C.s7.rounds[1].cntOk → L3("Bu qator to'g'ri sanayapti: narsalar haqiqatan ikkita qoldi. Buzilish undan oldinroqda.", 'Эта строка честно считает: вещей и правда стало две. Беда раньше.', 'This line counts honestly: there really are two things left. The trouble is earlier.')
C.s7.rounds[1].lastOk → L3("Bu qator oxirgi narsani to'g'ri olyapti. Lekin eliksirni kim olib chiqdi?", 'Эта строка честно берёт последнюю. Но кто вынул зелье?', 'This line takes the last thing correctly. But who took out the potion?')
C.s7.rounds[1].why → L3("pop qo'ymaydi, olib chiqadi, qavs ichidagi narsani esa eshitmaydi. Xaritani oxiriga push qo'yadi.", 'pop не кладёт, а вынимает — и вещь в скобках он не слушает. Карту в конец кладёт push.', 'pop doesn’t put things in, it takes them out, and it ignores the thing in the brackets. push is what puts the map at the end.')
C.s7.rounds[1].hint1 → L3("Topilmadan keyin narsalar ko'payishi kerakmi yoki kamayishi?", 'Сколько вещей должно стать после находки — больше или меньше?', 'After a find, should there be more things or fewer?')
C.s7.rounds[1].hint2 → L3("Qaysi funksiya oxiriga qo'yadi, qaysi biri olib chiqadi?", 'Какая функция кладёт в конец, а какая вынимает?', 'Which function puts things at the end, and which one takes them out?')

// R3 — строка 2, вещь только прочитана
C.s7.rounds[2].goal → L3("Kerak: «Ichildi: eliksir» · «Sumkada: 2»", 'Нужно: «Выпито: зелье» · «В сумке: 2»', 'Goal: “Drank: potion” · “In the bag: 2”')
C.s7.r3say → L3("Eliksir ichildi, sumkada esa hamon uchta narsa. Buzuq qatorni toping.", 'Зелье выпито, а в сумке всё ещё три вещи. Найди сломанную строку.', 'The potion was drunk, but there are still three things in the bag. Find the broken line.')
C.s7.rounds[2].fixNo.edge → L3("Indeksi narsalar soniga teng katak oxirgi katakdan keyin turadi, undefined chiqdi. Narsa esa baribir sumkada qoldi.", 'Ячейка с индексом length — после последней, вышло undefined. И вещь всё равно осталась в сумке.', 'The cell whose index equals the number of things is after the last cell, so undefined came out. And the thing stayed in the bag anyway.')
C.s7.rounds[2].fixNo.idx → L3("Bu oxirgi katakning indeksi, narsaning o'zi emas. Sumkadan ham hech narsa olinmadi.", 'Это номер последней ячейки, а не вещь. И из сумки ничего не убрано.', 'That’s the last cell’s index, not the thing. And nothing was taken out of the bag.')
C.s7.rounds[2].arrOk → L3("Sumka joyida.", 'Сумка в порядке.', 'The bag is fine.')
C.s7.rounds[2].msgOk → L3("Bu qator to'g'ri: eliksir haqiqatan used qutisida.", 'Эта строка верна: зелье и правда в коробке used.', 'This line is right: the potion really is in the used box.')
C.s7.rounds[2].cntOk → L3("Bu qator to'g'ri sanayapti: sumkada uchta narsa. Eliksir nega olinmadi?", 'Эта строка честно считает: в сумке три вещи. Почему зелье не убралось?', 'This line counts honestly: three things in the bag. Why wasn’t the potion taken out?')
C.s7.rounds[2].why → L3("Kvadrat qavslar faqat qaraydi, narsa sumkada qoladi. pop esa narsani sumkadan olib chiqadi va qaytaradi.", 'Квадратные скобки только смотрят на вещь — она остаётся в сумке. pop вынимает вещь из сумки и отдаёт её.', 'Square brackets only look at the thing, so it stays in the bag. pop takes the thing out of the bag and gives it back.')
C.s7.rounds[2].hint1 → L3("Eliksir sumkadan chiqishi kerak. Qaysi qator uni oladi?", 'Зелье должно уйти из сумки. Какая строка его забирает?', 'The potion has to leave the bag. Which line takes it?')
C.s7.rounds[2].hint2 → L3("Kvadrat qavslar faqat qaraydi. Narsani kim olib chiqib, qaytaradi?", 'Квадратные скобки только смотрят. Кто вынимает вещь и отдаёт её?', 'Square brackets only look. Who takes the thing out and gives it back?')

C.s7.hint3Line, C.s7.hint3 → как в Уроке 11 («Yonib turgan qatorni bosing.» / «Yonib turgan tuzatishni tanlang.»)
C.s7.right → [L3('Ana, buzilish shu yerda!', 'Вот где поломка!', 'That’s where the bug is!'), L3("Ko'rdingiz!", 'Есть!', 'Got it!'), L3("O'sha qator!", 'Та самая строка!', 'The very line!')]
C.s7.ok → L3("Sumka yana ishlayapti: topilmalar oxiriga tushadi, ishlatilgan narsa esa chiqib ketadi.",
 'Сумка снова работает: находки ложатся в конец, а использованное уходит.',
 'The bag works again: finds go to the end, and used things leave.')
```

### S8 — «Своя сумка»
```
C.s8.eyebrow → L3("O'zgaradigan sumka", 'Сумка, которая меняется', 'A bag that changes')
C.s8.ask → L3("Oxirgi narsani oling, yangisini oxiriga qo'ying", 'Забери последнюю вещь, положи новую в конец', 'Take out the last thing, put a new one at the end')
C.s8.cards → [L3('Sumka', 'Сумка', 'Bag'), L3('Savat', 'Корзина', 'Basket'), L3('Sandiq', 'Сундук', 'Chest')]     // bag, basket, chest (правка A)
C.s8.ph1 → L3('massiv', 'массив', 'array')
C.s8.ph2 → L3('olish', 'забрать', 'take')
C.s8.ph3 → L3("qo'yish", 'положить', 'put')
C.s8.say → L3("Endi sumka sizniki! Unga o'z narsalaringizni soling, kamida uchta. Keyin qahramon oxirgi narsani ishlatadi, so'ng yangisini topadi. Natijani chiqaradigan qatorlarni men yozib qo'ydim. Bu safar namuna yo'q.",
 'Теперь сумка твоя! Положи в неё свои вещи, не меньше трёх. Потом герой использует последнюю вещь, а затем находит новую. Строки вывода я уже написал. Образца нет.',
 'Now the bag is yours! Put your own things in it, at least three. Then the hero uses the last thing and finds a new one. I’ve already written the lines that show the result. No example this time.')
C.s8.checklist[0] → L3("Massivda kamida uchta element", 'В массиве не меньше трёх элементов', 'At least three elements in the array')
C.s8.checklist[1] → L3("used qutisida oxirgi narsa, u massivdan chiqib ketgan", 'В used — последняя вещь, и она ушла из массива', 'used holds the last thing, and it has left the array')
C.s8.checklist[2] → L3("Yangi narsa oxiriga tushgan", 'Новая вещь легла в конец', 'The new thing went to the end')
C.s8.checklist[3] → L3("Konsolda qizil xabar ham, undefined ham yo'q", 'В консоли нет ни красной ошибки, ни undefined', 'No red error and no undefined in the console')
C.s8.msgs.empty1 → L3("Birinchi qatorga massiv yozing.", 'Впиши массив в первую строку.', 'Type an array into line one.')
C.s8.msgs.empty2 → L3("Ikkinchi qatorga oxirgi narsani oladigan kod yozing.", 'Впиши во вторую строку код, который забирает последнюю вещь.', 'Type the code that takes the last thing into line two.')
C.s8.msgs.empty3 → L3("Uchinchi qatorga yangi narsani qo'yadigan kod yozing.", 'Впиши в третью строку код, который кладёт новую вещь.', 'Type the code that puts a new thing in on line three.')
C.s8.msgs.cyr → CYR_JS (вне кавычек)
C.s8.msgs.round → L3("Massiv oddiy qavslarda emas, kvadrat qavslarda yoziladi.", 'Массив пишут не в круглых, а в квадратных скобках.', 'An array goes in square brackets, not round ones.')
C.s8.msgs.curly → L3("Massiv jingalak qavslarda emas, kvadrat qavslarda yoziladi.", 'Массив пишут не в фигурных, а в квадратных скобках.', 'An array goes in square brackets, not curly ones.')
C.s8.msgs.noBracket → L3("Massiv kvadrat qavs bilan boshlanadi.", 'Массив начинается с квадратной скобки.', 'An array starts with a square bracket.')
C.s8.msgs.noClose → L3("Massivni kvadrat qavs bilan yoping.", 'Закрой массив квадратной скобкой.', 'Close the array with a square bracket.')
C.s8.msgs.pushUsed → L3("Ikkinchi qatorda narsa sumkadan olinadi, push esa qo'yadi. Oxirgisini olib chiqishni pop biladi.", 'Во второй строке вещь забирают из сумки, а push кладёт. Вынуть последнюю умеет pop.', 'On line two, a thing is taken out of the bag, but push puts things in. The one that takes out the last thing is pop.')
C.s8.msgs.popNew → L3("Uchinchi qatorda yangi narsa oxiriga qo'yiladi. pop olib chiqadi, qo'yadigani esa push.", 'В третьей строке новую вещь кладут в конец. pop вынимает, а кладёт push.', 'On line three, a new thing goes at the end. pop takes things out; push is the one that puts them in.')
C.s8.msgs.newBox3 → L3("Yangi quti kerak emas. Narsani o'z sumkangizga qo'ying.", 'Новая коробка не нужна. Положи вещь в свою сумку.', 'You don’t need a new box. Put the thing in your own bag.')
C.s8.msgs.rewrite → L3("Bunday qilsangiz, butun sumkani qaytadan yozasiz. Oxiriga bitta narsa qo'ying.", 'Так ты переписываешь всю сумку заново. Положи одну вещь в конец.', 'That rewrites the whole bag. Put one thing at the end.')
C.s8.msgs.noParen → L3("push ham, pop ham ish bajaradi, ular qavslar bilan yoziladi.", 'push и pop — действия, их пишут со скобками.', 'push and pop both do a job, so they’re written with brackets.')
C.s8.msgs.emptyPush → L3("push qavslari bo'sh, hech narsa qo'yilmadi. U yerga yangi narsani yozing.", 'В скобках push пусто — ничего не положилось. Впиши туда новую вещь.', 'push’s brackets are empty, so nothing went in. Type the new thing there.')
C.s8.msgs.apos → = C.s8.msgs.apos Урока 16 (дословно, urok-16/03, п. 4)
C.s8.msgs.comma → L3("Narsalar o'rtasida vergul yo'q. Konsoldagi qizil xabar ham birinchi qatorni ko'rsatyapti.", 'Между вещами нет запятой. Красное сообщение в консоли тоже указывает на первую строку.', 'There’s no comma between the things. The red message in the console points to line one too.')
C.s8.msgs.syntax1 → L3("Konsolda qizil xabar chiqdi: JavaScript massivni tushunmadi. Shaklini tekshiring: kvadrat qavs, qo'shtirnoqdagi narsalar vergul bilan, yana kvadrat qavs.", 'В консоли красное сообщение: JavaScript не понял массив. Проверь вид: квадратная скобка, вещи в кавычках через запятую, снова квадратная скобка.', 'There’s a red message in the console: JavaScript didn’t understand the array. Check its shape: a square bracket, things in quotes with commas, another square bracket.')
C.s8.msgs.syntax → L3("Konsolda qizil xabar chiqdi: JavaScript pastdagi qatorni tushunmadi. Tekshiring: sumka nomi, nuqta, funksiya va qavslar.", 'В консоли красное сообщение: JavaScript не понял нижнюю строку. Проверь: имя сумки, точка, функция и скобки.', 'There’s a red message in the console: JavaScript didn’t understand a line below. Check: the bag’s name, a dot, the function and the brackets.')
C.s8.msgs.noQuote → L3("Qo'shtirnoqsiz narsa quti nomi bo'lib qoladi, bunday quti esa yo'q. Matnni qo'shtirnoqda yozing.", 'Вещь без кавычек — это имя коробки, а такой коробки нет. Текст пиши в кавычках.', 'A thing without quotes is a box name, and there’s no such box. Put text in quotes.')
C.s8.msgs.few → L3("Sumkada uchtadan kam narsa bor.", 'В сумке меньше трёх вещей.', 'There are fewer than three things in the bag.')
C.s8.msgs.noFn → L3("Konsol qizarib ketdi: massivda bunday funksiya yo'q. Nuqtadan keyingi so'zni tekshiring: push yoki pop, kichik lotin harflari bilan.", 'Консоль покраснела: такой функции у массива нет. Проверь слово после точки: push или pop, маленькими латинскими буквами.', 'The console turned red: the array has no such function. Check the word after the dot: push or pop, in small English letters.')
C.s8.msgs.noQuote3 → L3("Narsa matn bo'ladi, matn esa qo'shtirnoqda yoziladi.", 'Вещь — это текст, а текст пишут в кавычках.', 'A thing is text, and text goes in quotes.')
C.s8.msgs.arrName → L3("Sumkaning nomi birinchi qatordagidek bo'ladi.", 'Сумку зовут так, как в первой строке.', 'The bag is called what it says on line one.')
C.s8.msgs.readOnly → L3("Narsa olindi, lekin sumkada qolib ketdi. Uni sumkadan olib chiqishni pop biladi.", 'Вещь взяли, но она осталась в сумке. Вынуть её оттуда умеет pop.', 'The thing was taken, but it stayed in the bag. The one that takes it out of the bag is pop.')
C.s8.msgs.notLast → L3("used qutisiga oxirgi narsa tushmadi. Oxirgisini oling.", 'В used попала не последняя вещь. Забери последнюю.', 'used didn’t get the last thing. Take the last one.')
C.s8.msgs.noAdd → L3("Yangi narsa sumkaga tushmadi. Uni oxiriga push bilan qo'ying.", 'Новая вещь в сумку не легла. Положи её в конец — push.', 'The new thing didn’t go into the bag. Put it at the end with push.')
C.s8.msgs.notEnd → L3("Narsa oxiriga emas, boshqa joyga tushdi. Oxiriga push qo'yadi.", 'Вещь легла не в конец. В конец кладёт push.', 'The thing went somewhere other than the end. push is what puts it at the end.')
C.s8.msgs.und → L3("Bitta qatorda undefined chiqdi. Nimani qo'yayotganingizni va nimani olayotganingizni tekshiring.", 'В одной строке вышло undefined. Проверь, что ты кладёшь и что забираешь.', 'One line came out as undefined. Check what you’re putting in and what you’re taking out.')
C.s8.msgs.hidden → L3("Boshqa sumka bilan sinab ko'rdik: kerakli javob chiqmadi. Jadvalga qarang.", 'Мы проверили с другой сумкой — вышло не то. Посмотри на таблицу.', 'We tried another bag, and the right answer didn’t come out. Look at the table.')
C.s8.msgs.other → L3("Konsolda boshqa narsa chiqdi. Uchala qatorni tekshiring: tepada massiv, keyin oxirgisini olish, keyin yangisini qo'yish.", 'В консоли вышло другое. Проверь все три строки: наверху массив, потом забрать последнюю, потом положить новую.', 'Something else came out. Check all three lines: the array at the top, then taking the last thing, then putting a new one in.')
C.s8.hints[0] → L3("Oldin narsalarni kvadrat qavslar ichiga soling. Keyin oxirgisini oling, so'ng yangisini qo'ying.", 'Сначала положи вещи в квадратные скобки. Потом забери последнюю, потом положи новую.', 'First put the things inside square brackets. Then take out the last one, then put a new one in.')
C.s8.hints[1] → L3("Oxirgisini olib, tutib olish: let used teng sumka nomi, nuqta, pop va bo'sh qavslar. Oxiriga qo'yish: sumka nomi, nuqta, push va qavs ichida narsa.", 'Забрать последнюю и поймать её — let used равно имя.pop со скобками. Положить в конец — имя.push и вещь в скобках.', 'To take the last thing out and catch it: let used equals the name, a dot, pop and empty brackets. To put one at the end: the name, a dot, push and the thing in brackets.')
C.s8.hints[2] → L3("Namunaga qarang: boshqa massiv, yozilishi esa bir xil. O'zingiznikini tanlagan sumkangiz uchun yozing.", 'Посмотри на образец: массив другой, а записано так же. Свой напиши для выбранной сумки.', 'Look at the example: a different array, written the same way. Write yours for the bag you picked.')
C.s8.example → L3('let toys = ["koptok", "kubik", "mashina"];   ·   let used = toys.pop();   ·   toys.push("robot");', 'let toys = ["мяч", "кубик", "машинка"];   ·   let used = toys.pop();   ·   toys.push("робот");', 'let toys = ["ball", "block", "car"];   ·   let used = toys.pop();   ·   toys.push("robot");')     // правка B
C.s8.ok → L3("Sumkangiz jonlandi: ishlatilgan narsa chiqib ketdi, topilma oxiriga tushdi, o'yin esa hammasini biladi!",
 'Сумка живёт: использованное ушло, находка легла в конец — и игра всё про это знает!',
 'Your bag has come to life: the used thing left, the find went to the end, and the game knows all about it!')
```

### E1 — итог
```
C.e1.eyebrow → L3('Xulosa', 'Итог', 'Summary')
C.e1.ask → L3("Massivlarni o'zgartirish: push va pop", 'Изменение массивов: push и pop', 'Changing arrays: push and pop')
C.e1.roles.push → L3('inv.push("xarita"): oxiriga qo\'yadi, length bittaga oshadi', 'inv.push("карта") — кладёт в конец; length +1', 'inv.push("map"): puts it at the end; length goes up by one')
C.e1.roles.pop → L3("inv.pop(): oxirgisini olib chiqadi, qavslar bo'sh", 'inv.pop() — вынимает последнюю; скобки пустые', 'inv.pop(): takes out the last one; the brackets are empty')
C.e1.roles.catch → L3("let used = inv.pop(): pop olgan narsasini qaytaradi", 'let used = inv.pop() — pop отдаёт вынутую вещь', 'let used = inv.pop(): pop gives back the thing it took out')
C.e1.roles.paren → L3("push va pop qavslar bilan, length qavssiz", 'push и pop — со скобками, length — без', 'push and pop have brackets, length doesn’t')
C.e1.say[k:'riddle'] → L3("pop haqida bekorga yomon o'ylabman! U narsani axlatga tashlamaydi, balki qaytarib beradi. Faqat uni qutiga tutib olishga ulguring!",
 'Зря я плохо думал о pop! Он не выбрасывает вещь в мусор, а отдаёт её. Только успевай ловить в коробку!',
 'I was wrong to think badly of pop! It doesn’t throw the thing in the bin; it gives it back. Just make sure you catch it in a box!')
C.e1.say[k:'push'] → L3("push narsani massiv oxiriga qo'yadi. Qolgan narsalarga tegmaydi, length esa o'zi bittaga oshadi.",
 'push кладёт вещь в конец массива. Остальные вещи не трогает, а length сам становится на один больше.',
 'push puts a thing at the end of the array. It doesn’t touch the other things, and length goes up by one by itself.')
C.e1.say[k:'pop'] → L3("pop doim oxirgi narsani olib chiqadi. Qavs ichida nima yozilmasin, u eshitmaydi, shuning uchun qavslar bo'sh bo'ladi.",
 'pop всегда вынимает последнюю вещь. Что ни напиши в скобках, он не слушает — поэтому скобки пустые.',
 'pop always takes out the last thing. Whatever you write in the brackets, it ignores, so they stay empty.')
C.e1.say[k:'catch'] → L3("pop olgan narsasini qaytaradi, funksiya javob qaytargandek. Uni let bilan qutiga solsangiz, keyin chiqarsa ham, solishtirsa ham bo'ladi.",
 'pop отдаёт вынутую вещь, как функция отдаёт ответ. Положи её через let в коробку — и потом можно вывести её или сравнить.',
 'pop gives back the thing it took out, the way a function gives back an answer. Put it in a box with let, and then you can show it or compare it.')
C.e1.say[k:'paren'] → L3("push va pop ish bajaradi, shuning uchun qavslar bilan yoziladi. length esa shunchaki son, u qavssiz.",
 'push и pop — действия, поэтому их пишут со скобками. А length — просто число, он без скобок.',
 'push and pop do a job, so they’re written with brackets. length is just a number, so it has none.')
C.e1.say[k:'own'] → L3("Mana, sizning sumkangiz: ishlatilgan narsa chiqib ketdi, topilma oxiriga tushdi.",
 'А вот твоя сумка: использованное ушло, находка легла в конец.',
 'And here’s your bag: the used thing left, and the find went to the end.')
C.e1.say[k:null] → L3("Barakalla! Endi sumka o'yin davomida o'zgaradi. Agar undagi har bir narsani ekranga chiqarish kerak bo'lsa-chi? Yigirmata narsa uchun yigirmata console.log yozamizmi? JavaScript barcha kataklarni o'zi aylanib chiqadigan usul bor. Keyingi darsda shu bilan tanishamiz!",
 'Ура! Теперь сумка меняется прямо во время игры. А если нужно показать каждую вещь в ней? Двадцать вещей — двадцать строк console.log? Есть способ, чтобы JavaScript сам прошёл по всем ячейкам. Познакомимся с ним на следующем уроке!',
 'Hooray! Now the bag changes during the game. What if you need to show every thing in it? Twenty things, twenty console.log lines? There’s a way for JavaScript to go through every cell by itself. We’ll meet it next lesson!')
```
`UI.nextLesson` + `UI.next` = «for sikli» — печатно. В голосе нет ни «for», ни «sikl».

## 4. Правки, которые меняют механику или данные (на подтверждение методисту)

**A. S8: карточка «Sandiq» / «Сундук» / “Chest”, имя массива `chest`, вместо «Quti» / `box`.**
- Причина: «quti» в курсе — коробка-переменная.
- С карточкой «Quti» разборы `newBox3` («Yangi quti kerak emas»), `noQuote` («quti nomi»), `arrName` звучали бы двусмысленно.

**B. S8: образец третьей ступени — `toys = ["koptok", "kubik", "mashina"]` + `toys.push("robot")`** (ru «мяч», «кубик», «машинка», «робот»; en “ball”, “block”, “car”, “robot”). Вместо `["top", "kubik", "qo'g'irchoq"]`: «top» — не «мяч», а апостроф в элементах вызывает причину `apos`.

**C. S6: ключ `C.s6.hintLit`** — текст для четвёртого промаха, когда первая строка встаёт на место сама. В черновике ступень названа, текста нет.

**D. Своя тройка `C.s5.right` и `C.s7.right`.** Ключ `C.s5.ok` — итог после трёх раундов, как в S2 Урока 17. Если Predict без `ok`, ключ не нужен.

**E. Ключи по раундам S3** — `rounds[i].ph / ask / goal / right / hints / example / msgs`, плюс `rounds[1].say`, как в S3 Урока 17. `CYR_JS` — общий `C.s3.msgs.cyr`.

**F. Подписи `OUT.used` / `OUT.drank` в RU — безличные «Использовано: », «Выпито: »**, чтобы не было рода вещи. С «ключ» по-русски это звучит естественно.

**G. Ключи `ph` S8:** «massiv», «olish», «qo'yish» (ru «массив», «забрать», «положить»; en “array”, “take”, “put”). Поле подсказывает действие строки, а не готовое слово кода.

**H. Проверить исполнителю по всему уроку:**
- аффикс не клеится к push, pop, length: «pop funksiyasiga», «push va pop funksiyalariga»; «pop'ga», «pop'ni» не встречаются. В разделе 3 они исправлены пометками под S4 и S5;
- у push везде «oxiriga qo'yadi», у pop — «olib chiqadi» и «qaytaradi»; «qo'shadi», «soladi» (про push) и «olib tashlaydi» не встречаются;
- «tashlab yuboradi» / «axlatga» — только в загадке Коди и в разборах, которые её опровергают (S4, S5 `gone`, E1);
- «ya'ni» — только для терминов, не перед вещами;
- `oldin … keyin`, не «avval»;
- RU — без рода ученика, итоговый текст S1 ru кончается «Как думаешь, так и есть?»;
- вещи в RU- и EN-уроке — из `OUT` своего языка, в коде, вариантах, кусочках и образцах тоже;
- слово, вещь и число ученика не звучат ни в одном ключе S8 и E1.

## 5. Сверка с решением Урока 17

Источник — `docs/resheniya-js/urok-17/03-metodist-podtverzhdenie.md`, прочитан целиком. Этот раздел главнее раздела 3: где они расходятся, исполнитель берёт текст отсюда.

**Итог сверки.**
- Слова Урока 17 в текстах Урока 18 совпадают с решением:
  - подпись «length: N»;
  - «uzunlik» не звучит;
  - формула «Oxirgi narsaning indeksi narsalar sonidan bitta kam»;
  - чтение «inv.length minus bir»;
  - «oxirgi katakdan keyin»;
  - подписи `OUT`.
- Меняется вот что:
  - S1 дословно повторяет зачин H2 Урока 17 (5.2);
  - правило Урока 17 «успех до причин» переносится в Урок 18 (5.1);
  - в S3 R2 и S8 не хватает причин. Урок 17 закрыл их у себя, без них тексты Урока 18 солгали бы на тех же вводах (5.3, 5.4);
  - в E1 нужен `ownKodi` (5.5).

### 5.1. Механика: что берём из Урока 17

- **Успех проверяется до причин — во всех полях Урока 18** (S3 R1, S3 R2, S8).
  - Сначала выполняются все прогоны. Если вывод и сумка верны во всех и ошибки нет, задание засчитано. Только потом по порядку проверяются причины.
  - Так снимаются конфликты черновика:
    - S3 R1: `let x = inv.push("xarita");` засчитывается, `newBox` не звучит;
    - S3 R1: `inv.push ("xarita")` засчитывается, `noParen` не звучит;
    - S8: `A[A.length] = "x"` засчитывается по результату.
  - «;» в конце срезается во всех полях — как было.
- **Подпись длины.** `Object.assign(JE_UI, { len: UI.lenLabel, arrType: UI.arrType })`, `UI.lenLabel` = «length» на всех языках, «: N» `JeVal` дописывает сам. Пометку «ждёт urok-17/03» в `UI.lenLabel` раздела 3 снять.
- **`UI.numWord` в Уроке 18 не нужен.** Плейсхолдеров в голосе нет. `{n}` есть только в печатных строках таблиц (`UI.nItems`) и остаётся цифрой. Числа в речи раздела 3 уже записаны словами.

### 5.2. Тексты: что меняется (ключ → было → стало)

**`C.s1.say` — зачин дословно повторяет H2 Урока 17** («Salom! O'tgan dars oxirida so'radim: …» / «Привет! В конце прошлого урока я спросил: …» / “Hi! At the end of last lesson I asked: …”).
- uz было: «Salom! O'tgan dars oxirida so'radim: qahramon narsa topsa, uni o'yin davomida sumkaga qanday qo'yamiz? Hozir men buni mana bunday qilaman. Qani, ishga tushiring!»
- uz стало: «Salom! O'tgan darsni savol bilan tugatgandik: qahramon narsa topsa, uni o'yin davomida sumkaga qanday qo'yamiz? Hozir men buni mana bunday qilaman. Qani, ishga tushiring!»
- ru было: «Привет! В конце прошлого урока я спросил: герой нашёл вещь — как положить её в сумку прямо во время игры? …»
- ru стало: «Привет! Прошлый урок мы закончили вопросом: герой нашёл вещь — как положить её в сумку прямо во время игры? Вот как я делаю сейчас. Ну-ка, запусти!»
- en было: “Hi! At the end of last lesson I asked: when the hero finds a thing, …”
- en стало: “Hi! We ended last lesson with a question: when the hero finds a thing, how do we put it in the bag during the game? Here’s how I do it right now. Go on, run it!”

**`C.s3.rounds[1].msgs.whole` — сузить, как в Уроке 17** (`whole` / `dupText`).
- Было: срабатывает при `console` или при тексте `OUT.lastFound`.
- Стало: `whole` — только при `console`, текст прежний. Текст подписи без `console` даёт новый `dupText` (5.3).

**`C.s3.rounds[1].msgs.byHand` — условие сужено, как `literal` Урока 17.** Срабатывает, только если всё поле — одна строка в кавычках или `` ` ``, видимый прогон верный, скрытый нет. Текст прежний.

### 5.3. S3 R2 — новые причины и ссылки

Без них на вводах, которые Урок 17 разобрал, Урок 18 говорил бы неправду:
- `inv[inv.lenght - 1]` → в консоли undefined → `edge` («u oxirgi katakdan keyin»), хотя индекс не «за краем»: слово написано с ошибкой;
- `inv[length - 1]` → глобальное `length` = 0 → `inv[-1]` → `edge` — тоже неправда;
- `inv[len(inv) - 1]` → ReferenceError → `name` («Сумка называется inv»), хотя inv написан верно.

**Порядок причин S3 R2 (уточнение черновика):**
1. `empty`
2. `CYR_JS`
3. `whole` — в `v` есть `console`
4. `dupText` (новый) — в `v` есть текст `OUT.lastFound` языка урока без пробелов по краям, в любом регистре
5. `again` — в `v` есть `push`
6. `call` — в `v` есть `length(`
7. `noName` (новый для Урока 18) — в `v` есть `length` без `.` перед ним (пробелы не считаются)
8. в `v` есть `inv.<слово>`, где слово ≠ `length`, движок даёт на этом чтении `undefined`, ошибки нет:
   - `typo` (новый) — слово отличается от length не больше чем на 2 буквы или только регистром;
   - иначе `noProp` (новый)
9. `noFn` (новый для Урока 18) — ReferenceError, неизвестное имя стоит перед `(`
10. `name` — ReferenceError
11. `syntax` — SyntaxError
12. `edge` — вывод «… undefined»
13. `idxNotItem`, `len`, `wholeArr` — как в черновике
14. `byHand` (5.2) / `byHandIdx` / `hidden`
15. `other`

**Тексты:**
- `C.s3.rounds[1].msgs.dupText`:
  - uz: ««Oxirgi topilgan: » matni kodda allaqachon bor. Faqat undan keyin turadigan narsani yozing.»
  - ru: «Текст «Последняя находка: » уже есть в коде. Впиши только то, что встанет после него.»
  - en: “The text “Last found: ” is already in the code. Type only what goes after it.”
- `C.s3.rounds[1].msgs.noName` → ссылка на `C.s3.rounds[0].msgs.noName` Урока 17, текст дословно:
  - uz: «length qaysi massivniki? Oldin massiv nomini, keyin nuqta va length so'zini yozing.»
  - ru: «Чей это length? Сначала имя массива, потом точка и length.»
  - en: “Whose length is it? First the array’s name, then a dot and length.”
- `C.s3.rounds[1].msgs.typo` — новый текст. `typo2` Урока 17 говорит «в условии», здесь условия нет; undefined виден в «Расчёте»:
  - uz: «Hisobga qarang: massivda bunday so'z yo'q, u undefined berdi. length so'zini harfma-harf tekshiring: faqat kichik lotin harflari.»
  - ru: «Посмотри в «Расчёт»: такого слова у массива нет, оно дало undefined. Проверь слово length буква за буквой, только маленькие латинские буквы.»
  - en: “Look at the Calculation: an array has no such word, so it gave undefined. Check the word length letter by letter, small English letters only.”
- `C.s3.rounds[1].msgs.noProp` — новый текст:
  - uz: «Hisobga qarang: massivda bunday so'z yo'q, u undefined berdi. Elementlar sonini length so'zi biladi.»
  - ru: «Посмотри в «Расчёт»: такого слова у массива нет, оно дало undefined. Число элементов знает слово length.»
  - en: “Look at the Calculation: an array has no such word, so it gave undefined. The word that knows the number of elements is length.”
- `C.s3.rounds[1].msgs.noFn` → ссылка на `noFn` Урока 17 (= `C.s6.rounds[0].fixNo.len` Урока 17), текст дословно:
  - uz: «JavaScript bunday so'zni bilmaydi. Elementlar sonini massivning o'zi biladi: nom, nuqta va length.»
  - ru: «Такого слова в JavaScript нет. Число элементов знает сам массив: имя, точка, length.»
  - en: “JavaScript doesn’t know that word. The array itself knows the number of elements: name, dot, length.”

**Ссылки вместо своего текста** (тексты Урока 18 и Урока 17 совпадают дословно):
- `C.s3.rounds[1].msgs.call` → `C.s5.msgs.call` Урока 17;
- `C.s3.rounds[1].msgs.idxNotItem` → `C.s7.msgs.idxNotItem` Урока 17.

**Ключи S3 R1 Урока 18 — свои, не ссылки.** `typo` и `noFn` R1 разбирают TypeError у push («у массива нет такой функции»). Ключ `noFn` Урока 17 — про ReferenceError `len(inv)`. Имена совпадают, смысл разный: исполнителю их не путать.

### 5.4. S8 — новые причины по образцу S7 Урока 17

Без них тексты солгали бы:
- `bag(…)` во второй или третьей строке → TypeError «bag is not a function» → `noFn` («проверь слово после точки»), а точки нет;
- `pop(bag)` → ReferenceError → `arrName` («сумку зовут как в первой строке»), а имя верное;
- `bag[nol]` → ReferenceError → `arrName` — то же;
- ¤2 ровно `bag` → в used вся сумка → `notLast` — правда, но не говорит, что случилось;
- ¤2 = `"eliksir"` → `readOnly` («narsa olindi») — правда лишь наполовину, как `literal` в Уроке 17.

**Куда встают в порядке черновика S8:**
- после п. 3–4 (`round` … `noClose`):
  - `roundBr` (новый) — в ¤2 или ¤3 есть `A(`;
  - `wholeArr` (новый) — ¤2 ровно `A`;
  - `literal` (новый) — ¤2 целиком одна строка в кавычках или `` ` ``.

  Потом прежние п. 4–9 (`pushUsed` … `emptyPush`).
- п. 14–16 черновика (TypeError и ReferenceError на строке 2 или 3) — уточнение:
  - TypeError «… is not a function» → `noFn` (прежний текст Урока 18);
  - ReferenceError, неизвестное имя стоит перед `(` → `noDot` (новый);
  - ReferenceError, неизвестное имя в скобках push → `noQuote3`;
  - ReferenceError, неизвестное имя внутри `[ ]` → `idxWord` (из Урока 16, как в Уроке 17);
  - иначе → `arrName`.

**Тексты:**
- `C.s8.msgs.roundBr`:
  - uz: «Oddiy qavslar funksiyani chaqiradi, sumka esa funksiya emas. Sumka nomidan keyin nuqta va funksiya nomi keladi: pop yoki push.»
  - ru: «Круглые скобки вызывают функцию, а сумка — не функция. После имени сумки идут точка и имя функции: pop или push.»
  - en: “Round brackets call a function, and the bag isn’t a function. After the bag’s name come a dot and the function’s name: pop or push.”
- `C.s8.msgs.wholeArr`:
  - uz: «used qutisiga butun sumka tushdi. Sizga faqat oxirgi narsa kerak, uni pop olib chiqadi.»
  - ru: «В used попала вся сумка. Нужна только последняя вещь — её вынимает pop.»
  - en: “The whole bag went into used. You need only the last thing, and pop is what takes it out.”
- `C.s8.msgs.literal`:
  - uz: «Bu qo'lda yozilgan matn. Oxirgi narsani sumkaning o'zidan pop bilan oling.»
  - ru: «Это текст, написанный руками. Возьми последнюю вещь из самой сумки — через pop.»
  - en: “That’s text typed by hand. Take the last thing from the bag itself, with pop.”
- `C.s8.msgs.noDot`:
  - uz: «Bu funksiya qaysi massivniki? Oldin sumka nomini, keyin nuqta va funksiya nomini yozing.»
  - ru: «Чья это функция? Сначала имя сумки, потом точка и имя функции.»
  - en: “Whose function is it? First the bag’s name, then a dot and the function’s name.”
- `C.s8.msgs.idxWord` → дословно `C.s8.msgs.idxWord` Урока 16:
  - uz: «Kvadrat qavsga so'z emas, katak raqami yoziladi. Uni raqam bilan yozing.»
  - ru: «В квадратные скобки пишут не слово, а номер ячейки. Напиши его цифрами.»
  - en: “The square brackets take a cell number, not a word. Write it in digits.”

**`notLast` и `readOnly` S8 — правдивы и после сужения, менять не нужно.**
- `notLast` («used qutisiga oxirgi narsa tushmadi») верен на любом значении used, кроме последней вещи.
- `readOnly` после `literal` срабатывает только на чтении из сумки (`A[A.length - 1]`), где «narsa olindi, lekin sumkada qoldi» — правда целиком.

### 5.5. E1 — `ownKodi`, как в Уроке 17

Если `store.j10Prog` нет, E1 показывает запасную программу. Тогда `own` («Mana, sizning sumkangiz») был бы неправдой. Новый ключ `C.e1.say[k:'ownKodi']` звучит вместо `own`:
- uz: «Mana, mening sumkam: ishlatilgan narsa chiqib ketdi, topilma oxiriga tushdi.»
- ru: «А вот моя сумка: использованное ушло, находка легла в конец.»
- en: “And here’s my bag: the used thing left, and the find went to the end.”

### 5.6. Что сверено и не меняется

- Формула «Oxirgi narsaning indeksi narsalar sonidan bitta kam» стоит в `C.s3.rounds[1].msgs.edge`, `C.s3.rounds[1].hints[1]` — чтение «inv.length minus bir».
- «oxirgi katakdan keyin» — в `C.s3.rounds[1].msgs.edge` и `C.s7.rounds[2].fixNo.edge`. Нового «ya'ni» у undefined нет.
- «uzunlik» в Уроке 18 не звучит.
- У «length» нет аффикса: «length so'zidan», «narsalar sonidan».
- Подписи `OUT.count`, `OUT.lastFound`, `OUT.last`, `OUT.total` — как подтверждены. RU «Последняя: » в `C.s7.rounds[1].goal` («Последняя: карта») — к слову «вещь».
- Мостик E2 Урока 17 («qahramon narsa topsa, u o'zi sumkaning oxiriga tushishi kerak; eliksirni ichsa, u yo'qolishi kerak») подтверждён. Сюжет S1, S4 и S6 Урока 18 продолжает его без расхождений.
- Образец S8 (`koptok`, `kubik`, `mashina` + `robot`) пересекается с образцом S7 Урока 17 (`kubik`, `mashina`) только вещами, запись другая. По `urok-17/03`, п. 4 «Сверено» такое допустимо.
- Похвалы и зачины Урока 18 не повторяют подтверждённые Урока 17: «Sezgir ekansiz», «Ana, gap nimada ekan», «Bor-yo'g'i bitta katakka oshib ketibman», «Juda soz / Mana shu / To'g'ri payqadingiz», «Ha, mana shu / Sezdingiz / Shunisi». Единственный повтор — зачин S1 — исправлен в 5.2.

### 5.7. Как это уточняет раздел 4 Урока 18

- **D** (своя тройка похвал, `C.s5.ok`) и **E** (ключи S3 по раундам) — без изменений. В `rounds[1].msgs` S3 добавляются `dupText`, `noName`, `typo`, `noProp`, `noFn` и ссылки `call`, `idxNotItem` (5.3).
- **H** (проверка исполнителю) — дополнить:
  - успех проверяется до причин во всех полях;
  - в S3 R2 и S8 — порядок причин из 5.3 и 5.4;
  - зачин S1 — по 5.2;
  - в E1 — `ownKodi`, если программы ученика нет;
  - одинаковые имена ключей Уроков 17 и 18 (`noFn`, `typo` S3 R1) с разным смыслом не путать.
- **A, B, C, F, G** — без изменений.
