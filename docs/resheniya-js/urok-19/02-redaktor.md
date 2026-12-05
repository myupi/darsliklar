Агент: редактор узбекского · Область: Урок 19 JS «Цикл for» (`lessons/javascript/11q1-cikly.jsx`, n: 11, часть k: 1), этап «сценарий»
Запуск: 04.12.2026 · Версия: тексты к черновику методиста v1
Файлы (прочитаны, ничего не менял):
- черновик методиста `docs/resheniya-js/urok-19/01-metodist.md` — целиком (S1–S8, E1, payload, движок, допущения, 12 вопросов);
- окончательное решение Урока 18 `docs/resheniya-js/urok-18/03-metodist-podtverzhdenie.md` — целиком: «успех до причин», общий `hintLit`, карточки, «for sikli»;
- в контексте и не перечитывались: мои `urok-16/02`, `urok-17/02`, `urok-18/02`; `urok-16/03`, `urok-17/03`;
- знаки в собранных уроках, точечно:
  - `tools/js4/j4.src.jsx`: «plyus», «minus», «katta belgisi», «kichik belgisi», «teng», «uchta tenglik belgisi», «beshdan kichik»;
  - `tools/js6b/j6b.src.jsx`, шапка: `>=` — «kamida», `<=` — «ko'pi bilan», а не «katta yoki teng»: «yoki» в Уроке 12 — термин;
  - `tools/js6/j6.src.jsx`: «kamida bitta jon»;
  - `tools/js2/j2.src.jsx`: `++`, `+=`, `--` в репликах нет, слово «plyus» есть;
- `docs/resheniya-js/urok-12/03-metodist-podtverzhdenie.md`: «kamida» и «ko'pi bilan» вместо «katta yoki teng»;
- `gtEq` — текст из `urok-17/03`, п. 4.

Языки: uz/ru/en · Итог: тексты готовы. Девять правок трогают механику, данные или ключи (раздел 4: A–I), их подтверждает методист.

**Охват.**
- Экраны: S1–S8, E1; `UI`, `OUT`, `JE_UI` (метка круга, остановка цикла, «ещё N строк», столбцы таблицы кругов).
- Показы S2 и S5: все остановки и помощь 1-2-3.
- S3: все `no` трёх раундов, `why`, три `twin.why`, `riddle`.
- S4: все причины R1 (8) и R2 (13).
- S6: все ключи таблицы промахов.
- S7: `fixNo`, «не та строка» и `why` трёх раундов.
- S8: все 14 причин.
- E1: плашки, семь реплик, «Keyingi dars».

**Не проверено:**
- как голос v4 turbo читает «i plyus plyus», «i minus minus», «for» внутри узбекской фразы. Это покажет только прогон с сервисом озвучки;
- вывод `tekshir.mjs`: исходника урока ещё нет, прогнать после сборки.

## 1. Ответы на вопросы методиста

**1. «sikl».** Да, во всём уроке «sikl» — так в узбекской латинице, «tsikl» — русское написание. Обороты: «for sikli», «sikl tugadi», «sikl aylanadi», «sikl to'xtadi». Про `i` — не «sikl qutisi», а «hisoblagich» (п. 5).

**2. `i++` и `i--` — одна форма на урок: читаем знаки, смысл — сказуемым.**
- Как пишется: «i plyus plyus», «i minus minus». «plyus» и «minus» — слова курса из Урока 4.
- Что делает: «i bittaga oshadi», «i bittaga kamayadi».
- Ввод — S2 `steps[2]`: «Uchinchi qism qadam: i plyus plyus. U i ni…» — нет, без аффикса к коду: «i plyus plyus yozilsa, i bittaga oshadi». Вариант «i ni bittaga oshiramiz» не беру: аффикс клеится к коду.
- «ya'ni» здесь не ставлю: в курсе оно только для терминов, а `++` — не термин, а запись.

**3. `i += 2` — «i plyus teng ikki», смысл — «i ikkitaga oshadi».**
- «i ga ikki qo'shiladi» не беру: аффикс к коду.
- «qo'shadi» в Уроке 18 убран только у push. Здесь он не нужен: «ikkitaga oshadi» короче и встаёт в пару с «bittaga oshadi».

**4. Знаки сравнения — как в собранных уроках:**
- `<` — «kichik»: «i beshdan kichik» (аффикс к числу словом);
- `>` — «katta»: «i noldan katta»;
- `<=` — **«ko'pi bilan»**: «i ko'pi bilan uch». Это слово Урока 12, там «kichik yoki teng» и «katta yoki teng» сняты: «yoki» — термин `||`;
- название знака там, где оно нужно (S4 R2 подсказка, S7 R2): «kichik-teng belgisi» не беру — неестественно. Говорю смыслом: «i ko'pi bilan besh bo'lsa, besh ham mos keladi»;
- `;` — «nuqtali vergul» (Уроки 16–18).

**5. Три части — «boshlanish», «shart», «qadam».**
- Подходят. «qadam» уже стоит в Уроке 16 («boshidan necha qadam»), и это на пользу: в Уроке 20 `i` станет индексом, и «har qadamda i bittaga oshadi» свяжет оба значения.
- `i` — **«hisoblagich»**, вводится один раз: «i hisoblagich, ya'ni aylanishlarni sanaydigan quti degani». Дальше «hisoblagich» или «i qutisi».

**6. Один круг — «aylanish», в паре с «sikl».**
- Глагол «sikl aylanadi», счёт «besh marta aylanadi».
- «takror» хуже: «takrorlaydi» стоит в загадке Коди как «повторяет строки».
- Метка у строки `for` — порядковая: «3-aylanish» (читается «uchinchi aylanish»). У кругов порядковое слово уместно, это не индекс.
- «Тело цикла» — «sikl tanasi», вводится один раз: «sikl tanasi, ya'ni jingalak qavslar ichidagi qatorlar degani».

**7. Остановка.** «тренажёр» по-узбекски — «trenajyor», а в курсе так называется отдельный раздел просмотрщика. Ученик решит, что речь о нём. В речи говорю **«darsimiz»**:
- S5 `steps[4]`: «Haqiqiy brauzerda sahifa qotib qolardi. Bizning darsimiz esa siklni ming aylanishdan keyin o'zi to'xtatdi»;
- RU — «наш урок сам его остановил», EN — “our lesson stopped it by itself”;
- `JE_UI.loopStop` (печатно): «Sikl to'xtatildi: mingdan ortiq aylanish»;
- «cheksiz sikl» — честное название, звучит один раз в показе S5. Разборы S4, S7, S8 говорят «mingdan ortiq aylanish», как просит методист.

**8. Загадка и признания.** Уже были: «Eshitdim…», «Aytishlaricha…», «Javobini topdim!», «Lekin … bilib oldim», «Siz bunga qo'shilasizmi?», «Siz-chi, qaysi javobni tanlaysiz?», «Siz ham shunday deysizmi?», «Nima deysiz…», «Sizningcha-chi?»; признания «Mana / Ana, gap nimada ekan», «Endi tushundim», «Voy, men odamlardek…», «Qarang-a!», «bekorga ayblagan ekanman», «Sanoqda yanglishibman», «Bor-yo'g'i bitta katakka oshib ketibman», «pop haqida bekorga yomon o'ylabman»; `no.kodi` «Mening javobim ham shu edi», «Men ham shunday o'ylagandim», «Men ham shunga ishongandim», «Men ham xuddi shuni tanlagan bo'lardim». Новые обороты:
- **S1 `riddle`:** опора «Men for degan buyruqni o'rganib oldim» → счёт Коди вслух «nol, bir, ikki, uch, to'rt, besh» → вопрос **«Hisobim to'g'rimi? Tekshirib ko'ramiz.»**;
- **S3 R1 `no.kodi`:** **«Men ham beshni sanab qo'ygandim!»** / «Я тоже посчитал пятёрку!» / “I counted the five too!”;
- **S3 `riddle`:** **«Uf, shoshib qolibman!»** — затем правило «shart har bir aylanishdan oldin so'raladi»;
- **E1 `riddle`:** **«Shart aylanishdan oldin so'ralishini unutib qo'yibman!»**.

**9. Строки `OUT` и карточки.**
- `OUT` подходят: «Sakrash », «Mashq tugadi», «Tangalar: », «Start!», «Raund ». «Raund» по-узбекски привычно (бокс, игры).
- RU: «Прыжок », «Тренировка окончена», «Монеты: », «Старт!», «Раунд ». EN: “Jump ”, “Workout over”, “Coins: ”, “Go!”, “Round ”.
- Карточки: «Raketa», «Juft sonlar», «Mashq» (ru «Ракета», «Чётные числа», «Тренировка»; en “Rocket”, “Even numbers”, “Workout”).

**10. Название Урока 20:** «Massivni sikl bilan aylanib chiqish» / «Перебор массива циклом» / “Looping through an array”. «aylanib chiqish» — так «перебор» и говорят, и слово перекликается с «aylanish». Строка печатная; в мостике нет ни «for», ни «sikl».

**11. Образы.**
- Тренер на стадионе — «stadiondagi murabbiy» — подходит.
- Зарядка — по-узбекски **«badantarbiya»** («o'n marta o'tirib-turish»). Подходит, и концовка «badantarbiya hech tugamaydi» живая.

**12. Аффиксы.**
- Аффикс к `i` не клею. Обороты:
  - «i bittaga oshadi», «i ikkitaga oshadi»;
  - «i qutisi», «i qutisidagi son»;
  - «hisoblagich nol bo'ldi».
- «for sikliga», «for siklida», «shart false bo'ldi» — нормально: аффикс стоит к «sikl».
- «i ga», «i ni», «i dan» не используются. «beshdan kichik» — аффикс к числу словом, это можно.

## 2. Замечания к замыслу

1. **S6, промах `start0` (место 1, кусочек `let i = 0`): текст неправда.** «первым выйдет ноль» неверно: с `i > 0` после `let i = 0` не выйдет ничего. На месте 1 остальные кусочки ещё не выбраны. Даю правдивый текст: «Sanoq beshdan boshlanadi, i ham beshdan boshlansin».
2. **S2 `steps[2]`:** «ya'ni i becomes one more» — «ya'ni» в курсе только для терминов. Смысл `++` дан сказуемым (п. 2).
3. **«Тренажёр» в речи → «darsimiz»** (п. 7). В `JE_UI.loopStop` (печатно) — безличное «Sikl to'xtatildi». Правка B.
4. **Метка круга — «3-aylanish», а не «aylanish 3»** (правка A). Так естественнее по-узбекски.
5. **RU без рода ученика:** «Теперь сам!» (S8 `say` черновика) → «Теперь твоя очередь — без образца!». Прошедшего времени второго лица нет. «посчитал», «скопировал» — формы Коди.
6. **Не повторяю дословно соседние уроки:**
   - «Endi navbat sizga!» — один раз (S4);
   - «Tekshirib ko'ramiz» в S1 — новое;
   - концовка мостика — «Buni keyingi darsda sinab ko'ramiz!», а не концовки Уроков 15–18;
   - похвалы S3 и S7 — новые тройки.
7. **Повторы в уроке разнесены:**
   - похвалы: Zo'r (S4 R1) → Barakalla (S4 `ok`) → Bopladingiz / Xuddi o'zi / Ana endi (S3) → Ajoyib (S3 `ok`) → Start! (S6) → Topildi / Shu yerda / Ha, shunisi (S7) → Mashq yana ishlayapti (S7) → Qoyil (S8) → Barakalla (E1, мостик);
   - зачины разборов: Qarang, Shoshilmang, Hechqisi yo'q, Gap … da emas.
8. **Слово ученика нигде не звучит.** Числа в разборах — из кодов экранов и фиксированных целей (S4 R1 «yetti», S4 R2 «besh»). Число строк ученика не называется. `sayHide` не нужен.
9. **Риски длины на 360×640:**
   - `C.s4.rounds[0].goal`: uz 50 знаков, ru 52 — две строки;
   - `C.s6.goal` и `C.s7.rounds[0].goal` с перечнем строк консоли — две строки;
   - метка «3-aylanish» вместе с меткой true / false у строки `for` — риск ширины, не текста;
   - `C.s8.checklist[2]`: uz длиннее ru примерно на 10%.
10. **Новые слова** (draft, требуют валидации узбекским методистом курса): sikl; for sikli; aylanish / aylanadi; hisoblagich; sikl tanasi; boshlanish, shart, qadam (части for); cheksiz sikl; ko'pi bilan (в цикле); bittaga oshadi / kamayadi; sakrash; badantarbiya; murabbiy; qotib qolmoq (о странице); bopladingiz.

## 3. Тексты

Узбекский написан первым. RU — на «ты», без рода ученика, EN — на “you”.

### UI, JE_UI и OUT
```
UI.next → L3('Massivni sikl bilan aylanib chiqish', 'Перебор массива циклом', 'Looping through an array')
UI.colI → L3('i', 'i', 'i')                          // таблица кругов: столбцы
UI.colCond → L3('shart', 'условие', 'condition')
UI.colOut → L3('konsol', 'вывод', 'output')
UI.nextLesson, UI.unchecked, UI.twinNext, UI.mem, UI.memEmpty, UI.conEmpty, UI.expected, UI.got, UI.finish, UI.run, UI.err — как в Уроке 11.
JE_UI.iter → L3('{n}-aylanish', 'круг {n}', 'round {n}')     // метка у строки for (правка A)
JE_UI.loopStop → L3("Sikl to'xtatildi: mingdan ortiq aylanish", 'Цикл остановлен: больше тысячи кругов', 'Loop stopped: more than a thousand rounds')     // правка B
JE_UI.more → L3('… yana {n} qator', '… ещё строк: {n}', '… {n} more lines')
```
```
OUT.redErr → L3('Qizil xato', 'Красная ошибка', 'A red error')
OUT.jump → L3('Sakrash ', 'Прыжок ', 'Jump ')
OUT.done → L3('Mashq tugadi', 'Тренировка окончена', 'Workout over')
OUT.coins → L3('Tangalar: ', 'Монеты: ', 'Coins: ')
OUT.start → L3('Start!', 'Старт!', 'Go!')
OUT.round → L3('Raund ', 'Раунд ', 'Round ')
```

### S1 — «Пять одинаковых строк»
```
C.s1.eyebrow → L3('Besh xil qator', 'Пять одинаковых строк', 'Five lines alike')
C.s1.ask → L3('Kodni ishga tushiring', 'Запусти код', 'Run the code')
C.s1.say → L3("Salom! O'tgan dars savol bilan tugadi: yigirmata narsa uchun yigirmata console.log yozamizmi? Mana, qahramonning mashqi: beshta sakrash. Qani, ishga tushiring!",
 'Привет! Прошлый урок закончился вопросом: двадцать вещей — двадцать строк console.log? Вот тренировка героя: пять прыжков. Ну-ка, запусти!',
 'Hi! Last lesson ended with a question: twenty things, twenty console.log lines? Here’s the hero’s workout: five jumps. Go on, run it!')
C.s1.two → L3("Beshta sakrash, beshta qator. Ular deyarli bir xil, faqat son o'zgaradi. Sakrash yuzta bo'lsa-chi? Yuzta qatorni ko'chirib, har birida sonni o'zgartirib chiqasizmi?",
 'Пять прыжков — пять строк, почти одинаковых: меняется только число. А если прыжков сто? Сто строк копировать и в каждой менять число?',
 'Five jumps, five lines. They’re almost the same; only the number changes. What if there were a hundred jumps? Copy a hundred lines and change the number in each one?')
C.s1.riddle → L3("Lekin men for degan buyruqni o'rganib oldim: u qatorlarni o'zi takrorlaydi. Yozilishi shunday: for, qavs ichida let i teng nol, i beshdan kichik va i plyus plyus. Hisoblab chiqdim: i noldan boshlanib, beshgacha boradi. Nol, bir, ikki, uch, to'rt, besh, demak, olti marta aylanadi. Hisobim to'g'rimi? Tekshirib ko'ramiz.",
 'Но я выучил команду for: она сама повторяет строки. Пишут так: for, а в скобках let i равно ноль, i меньше пяти и i плюс плюс. Я посчитал: i начинается с нуля и идёт до пяти. Ноль, один, два, три, четыре, пять — значит, шесть кругов. Верно я посчитал? Проверим.',
 'But I’ve learned a command called for: it repeats lines by itself. You write it like this: for, and in brackets let i equal zero, i less than five and i plus plus. I worked it out: i starts at zero and goes up to five. Zero, one, two, three, four, five, so six rounds. Did I count right? Let’s check.')
C.s1.askDone → L3("Topishmoq: i < 5 bo'lsa, sikl olti marta aylanadimi?", 'Загадка: при i < 5 цикл сделает шесть кругов?', 'Riddle: with i < 5, will the loop go round six times?')
```

### S2 — показ «Три части и круг за кругом»
```
C.s2.eyebrow → L3('Uch qism va aylanishlar', 'Три части и круги', 'Three parts and rounds')
C.s2.ask → L3("Kuzatib turing: i qanday o'zgaradi?", 'Следи: как меняется i?', 'Keep watching: how does i change?')
C.s2.askDone → L3("Boshlanish bir marta, keyin: shart, tana, qadam", 'Начало — один раз, потом: условие, тело, шаг', 'Start once, then: condition, body, step')
C.s2.say → L3("Keling, for ichida nima bo'layotganini ko'ramiz. for dan keyingi qavslarga va i qutisiga qarab turing.",
 'Посмотрим, как for работает внутри. Следи за скобками после for и за коробкой i.',
 'Let’s see what happens inside for. Watch the brackets after for and the i box.')
C.s2.steps[0] → L3("for dan keyingi qavs ichida uchta qism bor, ular nuqtali vergul bilan ajratiladi. Birinchisi boshlanish: let i teng nol. U faqat bir marta, eng boshida ishlaydi. Xotirada i qutisi paydo bo'ldi. i hisoblagich, ya'ni aylanishlarni sanaydigan quti degani.",
 'В скобках после for три части через точку с запятой. Первая — начало: let i равно ноль. Она работает один раз, в самом начале: появилась коробка i. i — это счётчик, то есть коробка, которая считает круги.',
 'Inside the brackets after for there are three parts, separated by semicolons. The first is the start: let i equal zero. It runs only once, at the very beginning: the i box appeared in Memory. i is a counter, a box that counts the rounds.')
C.s2.steps[1] → L3("Ikkinchi qism shart. JavaScript uni har bir aylanishdan oldin so'raydi: nol uchdan kichikmi? true, demak, aylanish bo'ladi.",
 'Вторая часть — условие. JavaScript спрашивает его перед каждым кругом: ноль меньше трёх? true — значит, круг будет.',
 'The second part is the condition. JavaScript asks it before every round: is zero less than three? true, so there will be a round.')
C.s2.steps[2] → L3("Jingalak qavslar ichidagi qatorlar bajarildi, bu birinchi aylanish. Ularni sikl tanasi deyishadi. Uchinchi qism qadam: i plyus plyus. Bunday yozilsa, i bittaga oshadi. Qadam har bir aylanishning oxirida ishlaydi.",
 'Строки в фигурных скобках выполнились — это первый круг. Их называют телом цикла. Третья часть — шаг: i плюс плюс. Так i становится на один больше. Шаг работает в конце каждого круга.',
 'The lines in curly brackets ran: that’s the first round. They’re called the loop body. The third part is the step: i plus plus. Written like that, i goes up by one. The step runs at the end of every round.')
C.s2.steps[3] → L3("Uch uchdan kichikmi? Yo'q, false. Sikl tugadi, i qutisi ham yo'qoldi. Endi jingalak qavsdan keyingi qator ishlaydi.",
 'Три меньше трёх? Нет, false. Цикл закончился, и коробки i больше нет. Дальше идёт строка после фигурной скобки.',
 'Is three less than three? No, false. The loop is over, and the i box is gone. Now the line after the curly bracket runs.')
C.s2.steps[4] → L3("Men ko'chirgan o'sha beshta sakrash, kod esa atigi uch qator. Yuzta sakrash kerakmi? Faqat bitta son o'zgaradi.",
 'Те же пять прыжков, что я копировал, — а строк кода три. Нужно сто прыжков? Меняется одно число.',
 'The same five jumps I copied, but only three lines of code. Need a hundred jumps? You change just one number.')
C.s2.help[0] → L3("Qavs ichidagi qaysi qism yonayotganiga va i qutisiga qarang.", 'Смотри, какая часть в скобках горит, и на коробку i.', 'Look at which part in the brackets lights up, and at the i box.')
C.s2.help[1] → L3("Boshlanish bir marta ishlaydi. Keyin aylana bo'ylab: shart, tana, qadam. Shart false bo'lishi bilan sikl tugaydi.", 'Начало — один раз. Потом по кругу: условие, тело, шаг. Как только условие false, цикл кончается.', 'The start runs once. Then round and round: condition, body, step. As soon as the condition is false, the loop ends.')
C.s2.help[2] → L3("Hayotda ham shunday: stadiondagi murabbiyni eslang. Har bir aylanishdan oldin u hisobga qaraydi: uchtadan kam bo'lsa, yana yuguring. Aylanishdan keyin hisob bittaga oshadi. Uchta bo'ldimi, bas.", 'В жизни так же: вспомни тренера на стадионе. Перед каждым кругом он смотрит на счёт: меньше трёх — беги ещё. После круга счёт на один больше. Три — хватит.', 'Same in life: think of a coach at the stadium. Before every lap he checks the count: fewer than three, run again. After the lap, the count goes up by one. Three? That’s enough.')
```

### S3 — «Что выведет консоль?»
```
C.s3.eyebrow → L3('Necha marta aylanadi?', 'Сколько кругов?', 'How many rounds?')
C.s3.ask → L3('Konsolda nima chiqadi?', 'Что появится в консоли?', 'What will the console show?')
C.s3.say → L3("Endi siz taxmin qilasiz! Birinchi kod mening topishmog'im.", 'Угадывай ты! Первый код — моя загадка.', 'Now you guess! The first code is my riddle.')
C.s3.right → [L3('Bopladingiz!', 'В точку!', 'Nailed it!'), L3("Xuddi o'zi!", 'Оно самое!', 'That’s the one!'), L3('Ana endi!', 'Вот так!', 'There you go!')]
C.s3.riddle → L3("Uf, shoshib qolibman! Shart har bir aylanishdan oldin so'raladi. i besh bo'lganda, besh beshdan kichikmi, deb so'raladi. Javob false, shuning uchun oltinchi aylanish yo'q. Sikl besh marta aylandi: noldan to'rtgacha. Noldan boshlanib, beshdan kichik bo'lsa, roppa-rosa besh marta.",
 'Ох, поторопился я! Условие проверяется перед каждым кругом. Когда i стал пять, спрашивается: пять меньше пяти? Ответ false, поэтому шестого круга нет. Кругов пять: от нуля до четырёх. С нуля и «меньше пяти» — ровно пять раз.',
 'Ugh, I rushed it! The condition is checked before every round. When i became five, it asks: is five less than five? The answer is false, so there’s no sixth round. There were five rounds: zero to four. Starting at zero with “less than five” means exactly five times.')

// R1 — разгадка (opts: '0 1 2 3 4 5' · '1 2 3 4 5' · '0 1 2 3 4' · '0 1 2 3'; верный 2)
C.s3.rounds[0].no.kodi → L3("Men ham beshni sanab qo'ygandim! Lekin i besh bo'lganda, besh beshdan kichikmi, degan savolga javob false. Sikl beshni chiqarishdan oldin tugadi.", 'Я тоже посчитал пятёрку! Но когда i стал пять, на вопрос «пять меньше пяти?» ответ false. Цикл закончился раньше, чем дошло до пятёрки.', 'I counted the five too! But when i became five, “is five less than five?” gives false. The loop ended before it could print the five.')
C.s3.rounds[0].no.fromOne → L3("Boshlanish let i teng nol. Birinchi aylanishda nol chiqadi.", 'Начало — let i равно ноль. В первом круге выходит ноль.', 'The start is let i equal zero. The first round prints zero.')
C.s3.rounds[0].no.oneLess → L3("i to'rt bo'lganda, to'rt beshdan kichik: true. Demak, to'rt ham chiqadi.", 'При i четыре: четыре меньше пяти — true. Значит, четвёрка тоже выходит.', 'When i is four, four is less than five: true. So four comes out too.')
C.s3.rounds[0].why → L3("Nol, bir, ikki, uch, to'rt: besh marta aylandi. i besh bo'lganda shart false.", 'Ноль, один, два, три, четыре — пять кругов. При i пять условие false.', 'Zero, one, two, three, four: five rounds. When i is five, the condition is false.')
C.s3.rounds[0].twin.why → L3("Nol, bir, ikki: uch marta aylandi. i uch bo'lganda shart false.", 'Ноль, один, два — три круга. При i три условие false.', 'Zero, one, two: three rounds. When i is three, the condition is false.')

// R2 — «ko'pi bilan» (opts: '1 2 3' · '1 2' · '0 1 2 3' · '1 2 3 4'; верный 0)
C.s3.rounds[1].no.lt → L3("Bu yerda i ko'pi bilan uch bo'lsin, deyilgan. i uch bo'lganda shart true, uch ham chiqadi.", 'Знак «меньше или равно»: при i три условие «три меньше или равно трём» — true, тройка выходит.', 'This says i can be at most three. When i is three, the condition is true, so three comes out.')
C.s3.rounds[1].no.zero → L3("Bu yerda boshlanish let i teng bir. Nol chiqmaydi.", 'Здесь начало — let i равно один. Ноль не выходит.', 'Here the start is let i equal one. Zero doesn’t come out.')
C.s3.rounds[1].no.over → L3("i to'rt bo'lganda, to'rt ko'pi bilan uchmi? Yo'q, false: to'rt chiqmaydi.", 'При i четыре: «четыре меньше или равно трём»? Нет, false — четвёрки нет.', 'When i is four: is four at most three? No, false: four doesn’t come out.')
C.s3.rounds[1].why → L3("Birdan uchgacha, uch ham kiradi: uch marta aylandi.", 'От одного до трёх включительно — три круга.', 'From one to three, three included: three rounds.')
C.s3.rounds[1].twin.why → L3("Ikki, uch, to'rt: i besh bo'lganda shart false.", 'Два, три, четыре: при i пять условие false.', 'Two, three, four: when i is five, the condition is false.')

// R3 — шаг два (opts: '0 1 2 3 4 5 6 7 8 9' · '0 2 4 6 8' · '0 2 4 6 8 10' · '2 4 6 8 10'; верный 1)
C.s3.rounds[2].no.oneStep → L3("Bu yerda qadam i plyus teng ikki: har aylanishda i ikkitaga oshadi.", 'Шаг здесь — i плюс равно два: за круг i растёт на два.', 'Here the step is i plus equals two: each round, i goes up by two.')
C.s3.rounds[2].no.edge10 → L3("i o'n bo'lganda, o'n o'ndan kichikmi? Yo'q, false: o'n chiqmaydi.", 'При i десять: «десять меньше десяти»? Нет, false — десятки нет.', 'When i is ten: is ten less than ten? No, false: ten doesn’t come out.')
C.s3.rounds[2].no.skip0 → L3("Qadam aylanishning oxirida ishlaydi. Birinchi aylanishda i hali nol, nol chiqadi.", 'Шаг работает в конце круга. В первом круге i ещё ноль — ноль выходит.', 'The step runs at the end of the round. In the first round, i is still zero, so zero comes out.')
C.s3.rounds[2].why → L3("Nol, ikki, to'rt, olti, sakkiz. Keyin i o'n bo'ladi, shart false.", 'Ноль, два, четыре, шесть, восемь. Потом i десять — условие false.', 'Zero, two, four, six, eight. Then i is ten, and the condition is false.')
C.s3.rounds[2].twin.why → L3("Bir, to'rt, yetti. Keyin i o'n bo'ladi, shart false.", 'Один, четыре, семь. Потом i десять — условие false.', 'One, four, seven. Then i is ten, and the condition is false.')

C.s3.hints[0] → L3("i qaysi sondan boshlanadi? Shart qachon false bo'ladi?", 'С какого числа начинается i? Когда условие станет false?', 'Which number does i start at? When does the condition become false?')
C.s3.hints[1] → L3("Boshlanish bir marta. Har aylanishdan oldin shart: true bo'lsa aylanish bor, false bo'lsa sikl tugaydi. Qadam aylanishning oxirida.", 'Начало — один раз. Перед каждым кругом условие: true — круг есть, false — конец. Шаг — в конце круга.', 'The start runs once. Before every round, the condition: true means a round, false means the end. The step comes at the end of the round.')
C.s3.hint3 → L3("Jadvalni ko'zdan kechiring: qaysi qatorda shart false bo'ldi?", 'Пройди по таблице: в какой строке условие стало false?', 'Go through the table: on which row did the condition become false?')
C.s3.ok → L3("Ajoyib! Endi aylanishlarni to'g'ri sanaysiz: shart har aylanishdan oldin so'raladi.", 'Здорово! Теперь ты считаешь круги правильно: условие спрашивают перед каждым кругом.', 'Great! Now you count rounds correctly: the condition is asked before every round.')     // правка F
```
`C.s3.rounds[1].no.lt` ru: «знак «меньше или равно»» в RU оставляю — правило Урока 12 касается только узбекского «yoki».

### S4 — «Сколько кругов»
```
C.s4.eyebrow → L3('Nechta aylanish?', 'Сколько кругов', 'How many rounds')
C.s4.say → L3("Endi navbat sizga! Mashq kerakli marta aylanadigan qilib bering.", 'Теперь твоя очередь! Задай тренировке столько кругов, сколько нужно.', 'Your turn! Make the workout go round as many times as needed.')
C.s4.msgs.cyr → CYR_JS (общий курса, кириллица только вне кавычек)

// R1 — число в условии
C.s4.rounds[0].ph → L3('son', 'число', 'number')
C.s4.rounds[0].ask → L3("Qahramon yetti marta sakrasin", 'Сделай так, чтобы герой прыгнул семь раз', 'Make the hero jump seven times')
C.s4.rounds[0].goal → L3("Kerak: yettita sakrash, «Sakrash 0» dan «Sakrash 6» gacha", 'Нужно: семь прыжков — от «Прыжок 0» до «Прыжок 6»', 'Goal: seven jumps, from “Jump 0” to “Jump 6”')
C.s4.rounds[0].right → L3("Zo'r! Yettita sakrash, kodda esa bitta son.", 'Супер! Семь прыжков — и одна строка с числом.', 'Awesome! Seven jumps, and just one number in the code.')
C.s4.rounds[0].hints[0] → L3("Topishmoqda noldan boshlanib, beshdan kichik bo'lsa, necha marta aylangandi?", 'С нуля и «меньше пяти» — сколько было кругов в загадке?', 'In the riddle, starting at zero with “less than five”, how many rounds were there?')
C.s4.rounds[0].hints[1] → L3("Noldan boshlanib, biror sondan kichik bo'lsa, sikl roppa-rosa o'sha son marta aylanadi.", 'С нуля и «меньше N» — ровно N кругов.', 'Starting at zero with “less than N”, the loop goes round exactly N times.')
C.s4.rounds[0].hints[2] → L3("Namunaga qarang: bu sikl to'rt marta aylanadi.", 'Посмотри на образец: этот цикл делает четыре круга.', 'Look at the example: this loop goes round four times.')
C.s4.rounds[0].example → 'for (let i = 0; i < 4; i++)'
C.s4.rounds[0].msgs.empty → L3("Bo'sh joyga son yozing.", 'Впиши число в пропуск.', 'Type a number into the gap.')
C.s4.rounds[0].msgs.onlyNum → L3("Bu yerga faqat son yoziladi: i qaysi songacha o'sadi.", 'Сюда — только число: до скольки растёт i.', 'Only a number goes here: how high i grows.')
C.s4.rounds[0].msgs.syntax → L3("JavaScript bu sonni tushunmadi. Uni raqamlar bilan yozing.", 'JavaScript не понял это число. Напиши его цифрами.', 'JavaScript didn’t understand that number. Write it in digits.')
C.s4.rounds[0].msgs.name → L3("JavaScript bunday so'zni bilmaydi. Sonni raqamlar bilan yozing.", 'Такого слова JavaScript не знает. Напиши число цифрами.', 'JavaScript doesn’t know that word. Write the number in digits.')
C.s4.rounds[0].msgs.many → L3("Sakrash yettitadan ko'p chiqdi. i noldan boshlanadi: i shu sondan kichik bo'lsa, sikl necha marta aylanadi?", 'Прыжков больше семи. i начинается с нуля: сколько кругов будет при «i меньше» этого числа?', 'More than seven jumps. i starts at zero: with “i less than” this number, how many rounds are there?')
C.s4.rounds[0].msgs.few → L3("Sakrash yettitadan kam chiqdi. i noldan boshlanadi: i shu sondan kichik bo'lsa, sikl necha marta aylanadi?", 'Прыжков меньше семи. i начинается с нуля: сколько кругов будет при «i меньше» этого числа?', 'Fewer than seven jumps. i starts at zero: with “i less than” this number, how many rounds are there?')
C.s4.rounds[0].msgs.other → L3("Konsolda boshqa natija. «Kerak» kartochkasiga qarang.", 'В консоли другой результат. Посмотри на карточку «Нужно».', 'The console shows something else. Check the Goal card.')

// R2 — условие целиком
C.s4.rounds[1].say → L3("Endi raundlar odamlardek, birdan sanaladi. Beshta raund kerak.", 'Теперь раунды считаются как у людей — с одного. Нужно пять раундов.', 'Now the rounds are counted the human way, from one. You need five rounds.')
C.s4.rounds[1].ph → L3('shart', 'условие', 'condition')
C.s4.rounds[1].ask → L3("Beshta raund uchun shart yozing", 'Напиши условие для пяти раундов', 'Write the condition for five rounds')
C.s4.rounds[1].goal → L3("Kerak: «Raund 1» dan «Raund 5» gacha", 'Нужно: от «Раунд 1» до «Раунд 5»', 'Goal: from “Round 1” to “Round 5”')
C.s4.rounds[1].hints[0] → L3("i birdan boshlanadi. Oxirgi chiqadigan son qaysi?", 'i начинается с одного. Какое последнее число должно выйти?', 'i starts at one. What’s the last number that should come out?')
C.s4.rounds[1].hints[1] → L3("Besh ham mos kelishi kerak: i ko'pi bilan besh bo'lsin. Boshqacha yozsa ham bo'ladi: i oltidan kichik.", 'Пять тоже должно подходить: «меньше или равно пяти». Или «меньше шести».', 'Five has to count too: i at most five. Or you can write it another way: i less than six.')
C.s4.rounds[1].hints[2] → L3("Namunaga qarang: birdan boshlab uchta raund.", 'Посмотри на образец: три раунда с одного.', 'Look at the example: three rounds starting from one.')
C.s4.rounds[1].example → 'i <= 3'
C.s4.rounds[1].msgs.empty → L3("Bo'sh joyga shart yozing.", 'Впиши условие в пропуск.', 'Type a condition into the gap.')
C.s4.rounds[1].msgs.whole → L3("Bu yerga faqat shart yoziladi: boshlanish ham, qadam ham allaqachon bor.", 'Сюда — только условие: начало и шаг уже есть.', 'Only the condition goes here: the start and the step are already there.')
C.s4.rounds[1].msgs.assign → L3("Bitta tenglik belgisi i qutisiga qiymat soladi, solishtirmaydi. Bu yerda solishtirish belgisi kerak.", 'Один знак равно кладёт значение в i, а не сравнивает. Нужен знак сравнения.', 'A single equals sign puts a value into i; it doesn’t compare. You need a comparison sign here.')
C.s4.rounds[1].msgs.gtEq → = gtEq Урока 17 (urok-17/03, п. 4): L3("Solishtirish belgisining qismlari o'rin almashgan: tenglik belgisi doim oxirida yoziladi.", 'В знаке сравнения части поменялись местами: знак равно всегда пишут последним.', 'The parts of the comparison sign have swapped places: the equals sign always goes last.')
C.s4.rounds[1].msgs.noI → L3("Shart i haqida so'rashi kerak: u qaysi songacha o'sadi?", 'Условие должно спрашивать про i: до какого числа он растёт?', 'The condition has to ask about i: how high does it grow?')
C.s4.rounds[1].msgs.name → L3("JavaScript bunday so'zni bilmaydi. Shartda hisoblagich i, solishtirish belgisi va son bo'ladi.", 'Такого слова JavaScript не знает. В условии — счётчик i, знак сравнения и число.', 'JavaScript doesn’t know that word. The condition has the counter i, a comparison sign and a number.')
C.s4.rounds[1].msgs.syntax → L3("JavaScript shartni tushunmadi. Chapda i, keyin solishtirish belgisi va son.", 'JavaScript не понял условие. Слева i, потом знак сравнения и число.', 'JavaScript didn’t understand the condition. i on the left, then a comparison sign and a number.')
C.s4.rounds[1].msgs.forever → L3("Sikl mingdan ortiq aylandi, shuning uchun darsimiz uni to'xtatdi. Shart qachon false bo'lishini tekshiring.", 'Цикл сделал больше тысячи кругов, и наш урок его остановил. Проверь, когда условие станет false.', 'The loop went round more than a thousand times, so our lesson stopped it. Check when the condition becomes false.')
C.s4.rounds[1].msgs.never → L3("Shart boshidanoq false: birorta ham aylanish bo'lmadi.", 'Условие false с самого начала — ни одного круга.', 'The condition is false from the very start: not a single round.')
C.s4.rounds[1].msgs.short → L3("Sikl beshinchi raunddan oldin tugadi: shart juda erta false bo'ldi.", 'Цикл кончился раньше пятого раунда: условие стало false слишком рано.', 'The loop ended before round five: the condition became false too early.')
C.s4.rounds[1].msgs.lt → L3("Beshinchi raund yo'q: i besh bo'lganda shart allaqachon false. Besh ham mos kelishi kerak.", 'Пятого раунда нет: при i пять условие уже false. Пять тоже должно подходить.', 'There’s no round five: when i is five, the condition is already false. Five has to count too.')
C.s4.rounds[1].msgs.over → L3("Beshinchi raunddan keyin ham sikl davom etdi: shart beshdan keyin false bo'lishi kerak.", 'После пятого раунда цикл пошёл дальше: условие должно стать false после пяти.', 'The loop kept going after round five: the condition should become false after five.')
C.s4.rounds[1].msgs.other → L3("Konsolda boshqa natija. «Kerak» kartochkasiga qarang.", 'В консоли другой результат. Посмотри на карточку «Нужно».', 'The console shows something else. Check the Goal card.')

C.s4.ok → L3("Barakalla! Beshta raund. Birdan boshlansa, ko'pi bilan besh. Noldan boshlansa, beshdan kichik.",
 'Ура! Пять раундов! С одного — «меньше или равно». С нуля — «меньше».',
 'Hooray! Five rounds! Starting from one: at most five. Starting from zero: less than five.')
```

### S5 — показ «Что повторяется, а что нет»
```
C.s5.eyebrow → L3('Nima takrorlanadi?', 'Что повторяется', 'What repeats')
C.s5.ask → L3("Kuzatib turing: qaysi qator har aylanishda ishlaydi?", 'Следи: какая строка работает каждый круг?', 'Keep watching: which line runs every round?')
C.s5.askDone → L3("Tana har aylanishda, } dan keyingisi bir marta", 'Тело — каждый круг, после } — один раз', 'The body every round, after } just once')
C.s5.say → L3("Sikl faqat konsolga yozmaydi. Qahramon tanga yig'ishini kuzating.", 'Цикл может не только печатать. Посмотри, как герой собирает монеты.', 'A loop can do more than print. Watch the hero collect coins.')
C.s5.steps[0] → L3("Jingalak qavslar ichidagi qator takrorlanyapti: har aylanishda o'nta tanga qo'shiladi. Men bu qatorni ko'chirmadim.",
 'Тело в фигурных скобках повторяется: каждый круг плюс десять монет. Строку я не копировал.',
 'The line inside the curly brackets repeats: each round adds ten coins. I didn’t copy that line.')
C.s5.steps[1] → L3("console.log esa jingalak qavsdan keyin turibdi, shuning uchun bir marta, sikl tugaganda ishladi. Qavs ichidagisi takrorlanadi, qavsdan keyingisi bir marta ishlaydi.",
 'А console.log стоит после фигурной скобки, поэтому сработал один раз — когда цикл закончился. Внутри скобок — повторяется, после — один раз.',
 'But console.log comes after the curly bracket, so it ran once, when the loop was over. Inside the brackets it repeats; after them it runs once.')
C.s5.steps[2] → L3("Teskari sanoq: boshlanish uch, shart i noldan katta, qadam i minus minus. Bunday yozilsa, i bittaga kamayadi.",
 'Обратный отсчёт: начало три, условие «i больше нуля», шаг i минус минус — i становится на один меньше.',
 'A countdown: the start is three, the condition is i greater than zero, the step is i minus minus. Written like that, i goes down by one.')
C.s5.steps[3] → L3("Qadamni adashtirsak-chi? i o'sib boryapti: to'rt, besh, olti… i noldan katta degan shart doim true.",
 'А если перепутать шаг? i растёт: четыре, пять, шесть… Условие «больше нуля» всегда true.',
 'What if we mix up the step? i keeps growing: four, five, six… The condition i greater than zero is always true.')
C.s5.steps[4] → L3("Bunday sikl hech qachon tugamaydi, uni cheksiz sikl deyishadi. Haqiqiy brauzerda sahifa qotib qolardi. Bizning darsimiz esa siklni ming aylanishdan keyin o'zi to'xtatdi. Qadam i ni" ,
 '…', '…')
```
`C.s5.steps[4]` выше обрезан при вёрстке. Окончательный текст:
```
C.s5.steps[4] → L3("Bunday sikl hech qachon tugamaydi, uni cheksiz sikl deyishadi. Haqiqiy brauzerda sahifa qotib qolardi. Bizning darsimiz esa siklni ming aylanishdan keyin o'zi to'xtatdi. Qadam hisoblagichni shart false bo'ladigan tomonga olib borishi kerak.",
 'Такой цикл не кончается никогда, его называют бесконечным. В настоящем браузере страница бы зависла. А наш урок сам остановил его после тысячи кругов. Шаг должен вести счётчик туда, где условие станет false.',
 'A loop like this never ends: it’s called an infinite loop. In a real browser, the page would freeze. Our lesson stopped it by itself after a thousand rounds. The step has to move the counter toward where the condition becomes false.')
C.s5.help[0] → L3("Har aylanishda qaysi qatorlar yonayotganiga, oxirida qaysi biri bir marta yonishiga qarang.", 'Смотри, какие строки горят каждый круг, а какая — один раз в конце.', 'Look at which lines light up every round, and which one lights up once at the end.')
C.s5.help[1] → L3("Sikl tanasi, ya'ni jingalak qavslar ichidagi qatorlar har aylanishda bajariladi. Yopuvchi qavsdan keyingi qator bir marta ishlaydi. Qadam false tomonga olib bormasa, sikl tugamaydi.", 'Тело — то, что в фигурных скобках, — выполняется каждый круг. Строка после закрывающей скобки — один раз. Шаг должен вести к false, иначе цикл не кончится.', 'The loop body, the lines in curly brackets, runs every round. The line after the closing bracket runs once. If the step doesn’t lead to false, the loop won’t end.')
C.s5.help[2] → L3("Hayotda ham shunday: badantarbiyani eslang. O'n marta o'tirib turasiz, har birini sanaysiz. Keyin bir marta «Tayyor!». Lekin orqaga sanayotganda son o'sib borsa, badantarbiya hech tugamaydi.", 'В жизни так же: зарядка — десять приседаний, считаешь каждое. Потом один раз «Готово!». А если считать назад, но число растёт, — зарядка не кончится никогда.', 'Same in life: think of morning exercises. Ten squats, counting each one. Then “Done!” once. But if you count down and the number keeps growing, the exercises never end.')
```
«sikl tanasi, ya'ni …» вводится в `C.s2.steps[2]` словом «sikl tanasi deyishadi». В `help[1]` S5 «ya'ni» — повтор ввода для тех, кто открыл помощь. Если исполнитель хочет одно «ya'ni» на урок, в `help[1]` заменить «Sikl tanasi, ya'ni jingalak qavslar ichidagi qatorlar» на «Jingalak qavslar ichidagi qatorlar».

### S6 — «Обратный отсчёт до старта»
```
C.s6.eyebrow → L3('Startgacha sanoq', 'Отсчёт до старта', 'Countdown to the start')
C.s6.ask → L3("Teskari sanoq sarlavhasini yig'ing", 'Собери заголовок обратного отсчёта', 'Build the countdown header')
C.s6.goal → L3("Kerak: 5 · 4 · 3 · 2 · 1 · «Start!»", 'Нужно: 5 · 4 · 3 · 2 · 1 · «Старт!»', 'Goal: 5 · 4 · 3 · 2 · 1 · “Go!”')
C.s6.say → L3("Yangi daraja, poyga! Startdan oldin orqaga sanaymiz: besh, to'rt, uch, ikki, bir, start! for dan keyingi qavs ichini bo'lakchalardan yig'ing.",
 'Новый уровень — гонка! Перед стартом считаем назад: пять, четыре, три, два, один — старт! Собери, что стоит в скобках после for.',
 'New level: a race! Before the start we count down: five, four, three, two, one, go! Build what goes in the brackets after for from the pieces.')
C.s6.msgs.start0 → L3("Sanoq beshdan boshlanadi, i ham beshdan boshlansin.", 'Отсчёт начинается с пяти — пусть и i начнётся с пяти.', 'The countdown starts at five, so let i start at five too.')     // правка C
C.s6.msgs.p1 → L3("Oldin boshlanish: i qaysi sondan boshlanadi?", 'Сначала начало: с какого числа начинается i?', 'First the start: which number does i start at?')
C.s6.msgs.comma → L3("for qavsidagi qismlar vergul bilan emas, nuqtali vergul bilan ajratiladi.", 'Части в скобках for разделяют не запятой, а точкой с запятой.', 'The parts in for’s brackets are separated by semicolons, not commas.')
C.s6.msgs.p2 → L3("Qismdan keyin nuqtali vergul keladi.", 'После части — точка с запятой.', 'A semicolon comes after a part.')
C.s6.msgs.never → L3("i besh bo'lganda, besh noldan kichikmi? Yo'q, false: birorta ham aylanish bo'lmaydi.", 'При i пять: «пять меньше нуля»? Нет, false — ни одного круга.', 'When i is five: is five less than zero? No, false: not a single round.')
C.s6.msgs.zero → L3("Bunday bo'lsa, nol ham chiqadi, sanoq esa birda tugaydi.", 'Так выйдет и ноль, а отсчёт кончается на одном.', 'That way zero comes out too, but the countdown ends at one.')
C.s6.msgs.p3 → L3("Endi shart: sikl qachongacha aylanadi?", 'Теперь условие: до каких пор крутится цикл?', 'Now the condition: how long does the loop keep going?')
C.s6.msgs.upInf → L3("i plyus plyus hisoblagichni oshiradi: olti, yetti… Shart doim true, sikl tugamaydi. Sanoq pastga ketadi.", 'i плюс плюс увеличивает счётчик: шесть, семь… Условие всегда true, цикл не кончится. Отсчёт идёт вниз.', 'i plus plus makes the counter grow: six, seven… The condition is always true, so the loop won’t end. A countdown goes down.')
C.s6.msgs.p5 → L3("Oxirgi qism qadam: i qanday o'zgaradi?", 'Последняя часть — шаг: как меняется i?', 'The last part is the step: how does i change?')
C.s6.hintLit → L3("Yonib turgan bo'lakchani bosing.", 'Нажми подсвеченный кусочек.', 'Tap the highlighted piece.')     // как в Уроках 16–17 (сборка по кусочкам)
C.s6.hints[0] → L3("Sanoq qaysi sondan boshlanadi? Oxirgi son qaysi bo'lishi kerak?", 'С какого числа начинается отсчёт? Каким должно быть последнее число?', 'Which number does the countdown start at? What should the last number be?')
C.s6.hints[1] → L3("Boshlanish besh. Shart: i noldan katta bo'lguncha. Qadam: i minus minus. Qismlar o'rtasida nuqtali vergul.", 'Начало — пять; условие — пока i больше нуля; шаг — i минус минус. Между частями — точки с запятой.', 'The start is five. The condition: while i is greater than zero. The step: i minus minus. Semicolons between the parts.')
C.s6.hints[2] → L3("Namunaga qarang: bu uchdan boshlangan sanoq.", 'Посмотри на образец: это отсчёт с трёх.', 'Look at the example: it’s a countdown from three.')
C.s6.example → 'for (let i = 3; i > 0; i--)'
C.s6.ok → L3("Start! Besh marta orqaga aylandi, birorta qator ko'chirilmadi.",
 'Старт! Пять кругов назад — и ни одной скопированной строки.',
 'Go! Five rounds counting down, and not a single copied line.')
```
`C.s6.hintLit` здесь — текст сборки по кусочкам из Уроков 16–17, а не общий текст порядка строк из `urok-18/03` («Bitta qator o'z joyiga qo'yildi…»). S6 этого урока — сборка, не перестановка строк.

### S7 — «Найди и почини»
```
C.s7.eyebrow → L3('Mashqni tuzating', 'Почини тренировку', 'Fix the workout')
C.s7.ask → L3("Buzuq qatorni bosing, keyin tuzatishni tanlang", 'Нажми сломанную строку, потом выбери исправление', 'Tap the broken line, then pick the fix')
C.s7.askFix → L3("To'g'ri tuzatishni tanlang", 'Выбери верное исправление', 'Pick the right fix')
C.s7.say → L3("Mashq kodi uch joyda ishlamay qoldi. Har bir kodda buzuq qatorni toping-da, tuzating.",
 'Тренировка сломалась в трёх местах. Найди поломку в каждом коде и почини.',
 'The workout code stopped working in three places. Find the broken line in each code and fix it.')

// R1 — строка 1, запятые (SyntaxError)
C.s7.rounds[0].goal → L3("Kerak: «Sakrash 0» · «Sakrash 1» · «Sakrash 2»", 'Нужно: «Прыжок 0» · «Прыжок 1» · «Прыжок 2»', 'Goal: “Jump 0” · “Jump 1” · “Jump 2”')
C.s7.r1say → L3("Konsol qizarib ketdi, birorta ham sakrash yo'q. Qizil xabar qaysi qatorni ko'rsatyapti?", 'Консоль покраснела, и ни одного прыжка. Какую строку называет красное сообщение?', 'The console turned red, and there isn’t a single jump. Which line does the red message point to?')
C.s7.rounds[0].fixNo.space → L3("Bo'sh joy bilan ham JavaScript qismlarni ajrata olmadi, konsol yana qizardi. Qismlar o'rtasida nuqtali vergul turadi.", 'Через пробелы JavaScript тоже не различил части — консоль снова красная. Между частями — точка с запятой.', 'With spaces, JavaScript couldn’t tell the parts apart either, so the console is red again. A semicolon goes between the parts.')
C.s7.rounds[0].fixNo.paren → L3("for dan keyin qismlar oddiy qavslar ichida yoziladi, konsol yana qizardi.", 'После for части пишут в круглых скобках — консоль снова покраснела.', 'After for, the parts go inside round brackets: the console turned red again.')
C.s7.below → дословно C.s7.below Урока 11 (строки 2 и 3 в R1)
C.s7.rounds[0].why → L3("for qavsidagi uch qism, ya'ni boshlanish, shart va qadam, nuqtali vergul bilan ajratiladi. Vergul bilan JavaScript ularni tushunmadi.", 'Три части в скобках for — начало, условие, шаг — разделяют точкой с запятой. С запятыми JavaScript их не понял.', 'The three parts in for’s brackets, the start, the condition and the step, are separated by semicolons. With commas, JavaScript didn’t understand them.')
C.s7.rounds[0].hint1 → L3("Qizil xabar qaysi qatorni ko'rsatyapti?", 'Какую строку называет красное сообщение?', 'Which line does the red message point to?')
C.s7.rounds[0].hint2 → L3("for qavsidagi uch qism nima bilan ajratilgan?", 'Чем разделены три части в скобках for?', 'What separates the three parts in for’s brackets?')

// R2 — строка 1, лишний круг
C.s7.rounds[1].goal → L3("Kerak: beshta sakrash, «Sakrash 0» dan «Sakrash 4» gacha", 'Нужно: пять прыжков — «Прыжок 0» … «Прыжок 4»', 'Goal: five jumps, “Jump 0” to “Jump 4”')
C.s7.r2say → L3("Beshta sakrash kerak edi, oltita chiqdi. Qizil xabar yo'q. Buzilish qayerda?", 'Нужно пять прыжков, а вышло шесть. Красной ошибки нет. Где поломка?', 'We needed five jumps, but six came out. No red error. Where’s the bug?')
C.s7.rounds[1].fixNo.six → L3("Noldan boshlanib, oltidan kichik bo'lsa ham olti marta aylanadi.", 'С нуля и «меньше шести» — тоже шесть кругов.', 'Starting at zero with “less than six” is six rounds too.')
C.s7.rounds[1].fixNo.step → L3("Endi sakrash uchta: nol, ikki, to'rt. Ketma-ket kerak edi.", 'Теперь прыжков три: ноль, два, четыре. А нужны подряд.', 'Now there are three jumps: zero, two, four. They were supposed to go one after another.')
C.s7.rounds[1].bodyOk → L3("Bu qator to'g'ri: har aylanishda bitta sakrash.", 'Эта строка верна: каждый круг — один прыжок.', 'This line is right: one jump each round.')
C.s7.rounds[1].wrong → L3("Bu qator joyida: u sikl tanasini yopadi. Sikl necha marta aylanyapti?", 'Эта строка в порядке: она закрывает тело цикла. Сколько кругов делает цикл?', 'This line is fine: it closes the loop body. How many rounds does the loop make?')     // строка 3
C.s7.rounds[1].why → L3("i ko'pi bilan besh bo'lsa, besh ham mos keladi: noldan beshgacha olti marta aylanadi. Noldan beshta aylanish uchun beshdan kichik kerak.", 'Меньше или равно пяти — пятёрка тоже подходит: с нуля до пяти шесть кругов. Для пяти с нуля нужно «меньше пяти».', 'With i at most five, five counts too: zero to five is six rounds. For five rounds from zero you need less than five.')
C.s7.rounds[1].hint1 → L3("Sikl necha marta aylanyapti? Shartga qarang.", 'Сколько кругов делает цикл? Посмотри на условие.', 'How many rounds does the loop make? Look at the condition.')
C.s7.rounds[1].hint2 → L3("Noldan boshlansa: beshdan kichik bo'lsa besh marta, ko'pi bilan besh bo'lsa olti marta.", 'С нуля: «меньше пяти» — пять кругов, «меньше или равно пяти» — шесть.', 'Starting at zero: less than five is five rounds, at most five is six.')

// R3 — строка 1, не тот шаг
C.s7.rounds[2].goal → L3("Kerak: 0 · 2 · 4 · 6", 'Нужно: 0 · 2 · 4 · 6', 'Goal: 0 · 2 · 4 · 6')
C.s7.r3say → L3("Faqat juft sonlar kerak edi, hammasi ketma-ket chiqdi. Qatorni toping.", 'Нужны только чётные числа, а вышли все подряд. Найди строку.', 'We needed only even numbers, but they all came out in a row. Find the line.')
C.s7.rounds[2].fixNo.over → L3("Endi sakkiz ham chiqyapti: i ko'pi bilan sakkiz bo'lsa, sakkiz ham mos keladi.", 'Теперь выходит и восемь: «меньше или равно восьми» пропускает его.', 'Now eight comes out too: with i at most eight, eight counts.')
C.s7.rounds[2].fixNo.plus → L3("i plyus ikki faqat hisoblaydi, natijani i qutisiga solmaydi. i doim nol bo'lib qoldi, sikl tugamadi. i plyus teng ikki kerak.", 'i плюс два только считает, но в i ничего не кладёт: i всё время ноль, и цикл не кончился. Нужно i плюс равно два.', 'i plus two only calculates; it doesn’t put the result into i. i stayed zero, and the loop didn’t end. You need i plus equals two.')
C.s7.rounds[2].bodyOk → L3("Bu qator to'g'ri: har aylanishda i ni" ,
 '…', '…')
```
`C.s7.rounds[2].bodyOk` выше обрезан при вёрстке. Окончательные тексты R3 и общие ключи:
```
C.s7.rounds[2].bodyOk → L3("Bu qator to'g'ri: har aylanishda hisoblagichni chiqaradi.", 'Эта строка верна: печатает i каждый круг.', 'This line is right: it prints the counter every round.')
C.s7.rounds[2].wrong → L3("Bu qator joyida: u sikl tanasini yopadi. i har aylanishda qanchaga o'syapti?", 'Эта строка в порядке: она закрывает тело цикла. На сколько растёт i каждый круг?', 'This line is fine: it closes the loop body. How much does i grow each round?')     // строка 3
C.s7.rounds[2].why → L3("Bitta sonni sakrab o'tish uchun qadam i plyus teng ikki bo'ladi: nol, ikki, to'rt, olti. Sakkiz chiqmaydi: sakkiz sakkizdan kichik emas, false.", 'Чтобы перепрыгивать через одно число, шаг — i плюс равно два: ноль, два, четыре, шесть. Восемь не выходит: «восемь меньше восьми» — false.', 'To skip every other number, the step is i plus equals two: zero, two, four, six. Eight doesn’t come out: eight isn’t less than eight, false.')
C.s7.rounds[2].hint1 → L3("i har aylanishda qanchaga o'syapti?", 'На сколько растёт i каждый круг?', 'How much does i grow each round?')
C.s7.rounds[2].hint2 → L3("Uch qismdan qaysi biri i qanday o'zgarishini belgilaydi?", 'Какая из трёх частей отвечает за то, как меняется i?', 'Which of the three parts decides how i changes?')

C.s7.hint3Line, C.s7.hint3 → как в Уроке 11 («Yonib turgan qatorni bosing.» / «Yonib turgan tuzatishni tanlang.»)
C.s7.right → [L3('Topildi!', 'Нашлась!', 'Found it!'), L3('Shu yerda!', 'Вот здесь!', 'Right here!'), L3('Ha, shunisi!', 'Да, эта!', 'Yes, that one!')]
C.s7.ok → L3("Mashq yana ishlayapti: kerakli marta aylanadi va o'z vaqtida tugaydi!",
 'Тренировка снова работает: столько кругов, сколько нужно, и вовремя заканчивается!',
 'The workout works again: as many rounds as needed, and it ends on time!')
```

### S8 — «Свой цикл»
```
C.s8.eyebrow → L3("O'z siklingiz", 'Свой цикл', 'Your own loop')
C.s8.ask → L3("Tanlangan mashqni chiqaradigan sikl yozing", 'Напиши цикл, который выведет выбранную тренировку', 'Write a loop that prints the workout you picked')
C.s8.cards → [L3('Raketa', 'Ракета', 'Rocket'), L3('Juft sonlar', 'Чётные числа', 'Even numbers'), L3('Mashq', 'Тренировка', 'Workout')]
C.s8.goals → [L3('Kerak: 5 · 4 · 3 · 2 · 1', 'Нужно: 5 · 4 · 3 · 2 · 1', 'Goal: 5 · 4 · 3 · 2 · 1'), L3('Kerak: 2 · 4 · 6 · 8 · 10', 'Нужно: 2 · 4 · 6 · 8 · 10', 'Goal: 2 · 4 · 6 · 8 · 10'), L3("Kerak: «Sakrash 1» · «Sakrash 2» · «Sakrash 3» · «Sakrash 4»", 'Нужно: «Прыжок 1» · «Прыжок 2» · «Прыжок 3» · «Прыжок 4»', 'Goal: “Jump 1” · “Jump 2” · “Jump 3” · “Jump 4”')]
C.s8.ph1 → L3('boshlanish', 'начало', 'start')
C.s8.ph2 → L3('shart', 'условие', 'condition')
C.s8.ph3 → L3('qadam', 'шаг', 'step')
C.s8.ph4 → L3('nima chiqsin', 'что вывести', 'what to print')
C.s8.say → L3("Endi sikl sizniki! Mashqni tanlang va uni chiqaradigan sikl yozing. Qanday yozishni o'zingiz hal qilasiz. Bu safar namuna yo'q.",
 'Теперь цикл твой! Выбери тренировку и напиши цикл, который её выведет. Как — решай сам. Образца нет.',
 'Now the loop is yours! Pick a workout and write a loop that prints it. How you do it is up to you. No example this time.')
C.s8.checklist[0] → L3("Qizil xabar yo'q", 'Нет красной ошибки', 'No red error')
C.s8.checklist[1] → L3("Sikl o'zi tugadi", 'Цикл закончился сам', 'The loop ended by itself')
C.s8.checklist[2] → L3("Aylanishlar maqsaddagi qatorlar soniga teng", 'Кругов столько, сколько строк в цели', 'As many rounds as lines in the goal')
C.s8.checklist[3] → L3("Konsoldagi natija maqsad bilan bir xil", 'Вывод совпадает с целью', 'The output matches the goal')
C.s8.msgs.empty1 → L3("Birinchi qismga boshlanishni yozing.", 'Впиши начало в первую часть.', 'Type the start into the first part.')
C.s8.msgs.empty2 → L3("Ikkinchi qismga shartni yozing.", 'Впиши условие во вторую часть.', 'Type the condition into the second part.')
C.s8.msgs.empty3 → L3("Uchinchi qismga qadamni yozing.", 'Впиши шаг в третью часть.', 'Type the step into the third part.')
C.s8.msgs.empty4 → L3("console.log qavsiga nima chiqishini yozing.", 'Впиши в скобки console.log, что выводить.', 'Type what to print into console.log’s brackets.')
C.s8.msgs.cyr → CYR_JS (вне кавычек)
C.s8.msgs.oneEach → L3("Har bir qismga bittadan narsa yoziladi. Qismlar o'rtasidagi nuqtali vergullar allaqachon bor.", 'В каждое поле — одна часть. Точки с запятой между частями уже стоят.', 'Each box takes one part. The semicolons between the parts are already there.')
C.s8.msgs.swap → L3("Shart bilan qadam o'rin almashib qolgan: o'rtada shart, oxirida qadam turadi.", 'Условие и шаг поменялись местами: в середине — условие, в конце — шаг.', 'The condition and the step have swapped places: the condition goes in the middle, the step at the end.')
C.s8.msgs.assign → = C.s4.rounds[1].msgs.assign
C.s8.msgs.gtEq → = C.s4.rounds[1].msgs.gtEq
C.s8.msgs.noStart → L3("Boshlanishda i songa ega bo'ladi: let i teng va son.", 'В начале i получает число: let i равно…', 'At the start, i gets a number: let i equal and a number.')
C.s8.msgs.syntax → L3("JavaScript siklni tushunmadi. Har bir qismni tekshiring: boshlanish, shart, qadam.", 'JavaScript не понял цикл. Проверь каждую часть: начало, условие, шаг.', 'JavaScript didn’t understand the loop. Check each part: the start, the condition, the step.')
C.s8.msgs.name → L3("Hisoblagichning nomi boshlanishdagidek bo'ladi: shartda ham, qadamda ham o'sha nom.", 'Имя коробки цикла — как в начале: в условии и в шаге то же имя.', 'The counter’s name is the same as at the start: the same name in the condition and in the step.')
C.s8.msgs.name4 → L3("console.log ichida notanish nom bor. Hisoblagich boshlanishdagidek ataladi, matn esa qo'shtirnoqda yoziladi.", 'В console.log незнакомое имя. Коробка цикла называется как в начале, а текст пишут в кавычках.', 'There’s an unknown name inside console.log. The counter is called what it was at the start, and text goes in quotes.')
C.s8.msgs.forever → = C.s4.rounds[1].msgs.forever
C.s8.msgs.never → = C.s4.rounds[1].msgs.never
C.s8.msgs.values → L3("Aylanishlar soni to'g'ri, sonlar esa boshqa. Boshlanishni va console.log nimani chiqarishini tekshiring.", 'Кругов сколько надо, а числа не те. Проверь начало и то, что печатает console.log.', 'The number of rounds is right, but the numbers are wrong. Check the start and what console.log prints.')
C.s8.msgs.many → L3("Aylanishlar kerakligidan ko'p. Shart qachon false bo'lishini tekshiring.", 'Кругов больше, чем нужно. Проверь, когда условие станет false.', 'More rounds than needed. Check when the condition becomes false.')
C.s8.msgs.few → L3("Aylanishlar kerakligidan kam. Shart qachon false bo'lishini tekshiring.", 'Кругов меньше, чем нужно. Проверь, когда условие станет false.', 'Fewer rounds than needed. Check when the condition becomes false.')
C.s8.msgs.other → L3("Konsolda boshqa natija. «Kerak» kartochkasiga qarang.", 'В консоли другой результат. Посмотри на карточку «Нужно».', 'The console shows something else. Check the Goal card.')
C.s8.hints[0] → L3("Qaysi sondan boshlaysiz? Qachon to'xtaysiz? i qanchaga o'zgaradi?", 'С какого числа начать? Когда остановиться? На сколько меняется i?', 'Which number do you start at? When do you stop? How much does i change?')
C.s8.hints[1] → L3("Boshlanish: let i teng birinchi son. Shart: oxirgi son o'tib ketmaguncha. Qadam: plyus plyus, minus minus yoki plyus teng ikki. console.log ichida i yoki i bilan matn.", 'Начало: let i равно первое число. Условие — пока не прошли последнее. Шаг: плюс плюс, минус минус или плюс равно два. В console.log — i или текст с i.', 'The start: let i equal the first number. The condition: until you pass the last number. The step: plus plus, minus minus or plus equals two. Inside console.log: i, or text with i.')
C.s8.hints[2] → L3("Namunaga qarang: o'ndan sakkizgacha orqaga sanaydi. Uni tanlagan mashqingizga moslang.", 'Посмотри на образец: он считает назад от десяти до восьми. Подгони его под свою тренировку.', 'Look at the example: it counts down from ten to eight. Adapt it to the workout you picked.')
C.s8.example → 'for (let i = 10; i > 7; i--)   ·   console.log(i);'
C.s8.ok → L3("Qoyil! Siklingiz ishlayapti, console.log qatori esa bir marta yozilgan!",
 'Твой цикл работает — и строка с console.log написана один раз!',
 'Nice! Your loop works, and the console.log line is written just once!')
```
`C.s8.hints[1]`: «yoki» здесь обычный союз, а не термин `||`. Правило Урока 12 касается только названий знаков сравнения.

### E1 — итог
```
C.e1.eyebrow → L3('Xulosa', 'Итог', 'Summary')
C.e1.ask → L3('for sikli', 'Цикл for', 'The for loop')
C.e1.roles.start → L3("let i = 0: boshlanish, bir marta", 'let i = 0 — начало: один раз', 'let i = 0: the start, once')
C.e1.roles.cond → L3("i < 5: shart, har aylanishdan oldin; false bo'lsa tugaydi", 'i < 5 — условие: перед каждым кругом; false — конец', 'i < 5: the condition, before every round; false ends it')
C.e1.roles.step → L3("i++, i += 2, i--: qadam, aylanish oxirida", 'i++, i += 2, i-- — шаг: в конце круга', 'i++, i += 2, i--: the step, at the end of a round')
C.e1.roles.count → L3("Noldan va i < 5: besh aylanish, 0 dan 4 gacha", 'с нуля и i < 5 — пять кругов: 0, 1, 2, 3, 4', 'From zero with i < 5: five rounds, 0 to 4')
C.e1.say[k:'riddle'] → L3("Dars boshida oltita aylanish sanagandim. Shart aylanishdan oldin so'ralishini unutib qo'yibman! i besh bo'lganda shart allaqachon false edi.",
 'В начале урока я насчитал шесть кругов. Забыл, что условие спрашивают перед кругом! При i пять оно уже было false.',
 'At the start of the lesson I counted six rounds. I forgot the condition is asked before the round! When i was five, it was already false.')
C.e1.say[k:'start'] → L3("Boshlanish faqat bir marta, eng boshida ishlaydi: hisoblagich o'z sonini oladi.", 'Начало работает один раз, в самом начале: счётчик получает своё число.', 'The start runs only once, at the very beginning: the counter gets its number.')
C.e1.say[k:'cond'] → L3("Shart har bir aylanishdan oldin so'raladi. true bo'lsa, yana aylanadi, false bo'lsa, sikl tugaydi.", 'Условие спрашивают перед каждым кругом. true — ещё круг, false — цикл кончается.', 'The condition is asked before every round. true means another round; false ends the loop.')
C.e1.say[k:'step'] → L3("Qadam aylanish oxirida ishlaydi: i bittaga oshadi, bittaga kamayadi yoki ikkitaga oshadi. U hisoblagichni shart false bo'ladigan tomonga olib borishi kerak.", 'Шаг работает в конце круга: i растёт на один, уменьшается на один или растёт на два. Он должен вести счётчик туда, где условие станет false.', 'The step runs at the end of a round: i goes up by one, down by one or up by two. It has to move the counter toward where the condition becomes false.')
C.e1.say[k:'count'] → L3("Noldan boshlanib, beshdan kichik bo'lsa, sikl roppa-rosa besh marta aylanadi: noldan to'rtgacha.", 'С нуля и «меньше пяти» цикл делает ровно пять кругов: от нуля до четырёх.', 'Starting at zero with less than five, the loop goes round exactly five times: zero to four.')
C.e1.say[k:'own'] → L3("Mana, sizning siklingiz: console.log bir marta yozilgan, natija esa butun mashq.",
 'А вот твой цикл: console.log написан один раз, а вышла вся тренировка.',
 'And here’s your loop: console.log is written once, and out comes the whole workout.')
C.e1.say[k:'ownKodi'] → L3("Mana, mening siklim: console.log bir marta yozilgan, natija esa butun sanoq.",
 'А вот мой цикл: console.log написан один раз, а вышел весь отсчёт.',
 'And here’s my loop: console.log is written once, and out comes the whole countdown.')     // правка G
C.e1.say[k:null] → L3("Barakalla! Qarang: i nol, bir, ikki, uch bo'lib boryapti. Bular xuddi indekslar-ku! Agar i sumkaning hamma kataklarini birma-bir aylanib chiqsa-chi? Buni keyingi darsda sinab ko'ramiz!",
 'Ура! Смотри: i — ноль, один, два, три… Это же индексы! А что если i пройдёт по всем ячейкам сумки одну за другой? Это попробуем на следующем уроке!',
 'Hooray! Look: i goes zero, one, two, three… Those are just like indexes! What if i went through every cell of the bag, one by one? We’ll try that next lesson!')
```
`UI.nextLesson` + `UI.next` = «Massivni sikl bilan aylanib chiqish» — печатно. В голосе мостика нет ни «for», ни «sikl».

## 4. Правки, которые меняют механику или данные (на подтверждение методисту)

**A. Метка круга `JE_UI.iter` — «{n}-aylanish» / «круг {n}» / “round {n}”**, а не «aylanish N». По-узбекски номер круга естественнее порядковой формой («3-aylanish», читается «uchinchi aylanish»). Метка печатная, `{n}` — цифра.

**B. Остановка цикла: `JE_UI.loopStop` = «Sikl to'xtatildi: mingdan ortiq aylanish» (ru «Цикл остановлен: больше тысячи кругов», en “Loop stopped: more than a thousand rounds”).**
- Строка вида `is-stop`, не красная.
- В речи — «darsimiz», а не «trenajyor»: «тренажёр» в курсе — отдельный раздел просмотрщика.
- `JE_UI.more` — «… yana {n} qator» / «… ещё строк: {n}» / “… {n} more lines”. В RU форма «строк: {n}» снимает выбор «строки / строк».

**C. S6, промах `start0` — новый текст** «Sanoq beshdan boshlanadi, i ham beshdan boshlansin». Текст черновика «первым выйдет ноль» неверен при следующих кусочках `i > 0`, `i--` (ни одного круга). На месте 1 они ещё не выбраны.

**D. Таблица кругов: подписи столбцов `UI.colI` / `UI.colCond` / `UI.colOut`** — «i» / «shart» / «konsol» (ru «условие», «вывод»; en “condition”, “output”). Последняя строка — «5 · false · —».

**E. S8: ключи `C.s8.goals`** — печатные карточки «Kerak» для трёх целей; вывод «Mashq» — из `OUT.jump` своего языка. Ключи `ph1`–`ph4`: «boshlanish», «shart», «qadam», «nima chiqsin».

**F. Ключ `C.s3.ok`** — итог после трёх раундов, как `C.s2.ok` Урока 17 и `C.s5.ok` Урока 18. Своя тройка `C.s3.right` и `C.s7.right`.

**G. E1: `ownKodi`** (как в Уроках 17–18) — звучит вместо `own`, если `store.j11Prog` нет и показана запасная программа (отсчёт с пяти).

**H. S6 `hintLit` — текст сборки по кусочкам Уроков 16–17** («Yonib turgan bo'lakchani bosing.»), а не общий текст порядка строк из `urok-18/03`. S6 этого урока — `BuildTokens`.

**I. Проверить исполнителю по всему уроку:**
- `++`, `--`, `+=` в речи: «i plyus plyus», «i minus minus», «i plyus teng ikki»; смысл — «bittaga oshadi», «bittaga kamayadi», «ikkitaga oshadi»;
- аффикс не клеится к `i`: «i ga», «i ni», «i dan» не встречаются;
- знаки в узбекской речи: `<` — «kichik», `>` — «katta», `<=` — «ko'pi bilan»; «kichik yoki teng», «katta yoki teng» не встречаются;
- «aylanish» — круг, «sikl tanasi» — тело, «hisoblagich» — `i`; «ya'ni» — только при вводе терминов;
- «trenajyor» в речи нет, только «darsimiz»;
- числа в речи — словами, `{n}` — только в печатных `JE_UI.iter`, `JE_UI.more`;
- в мостике E1 нет ни «for», ни «sikl»;
- RU — без рода ученика;
- слово и число ученика не звучат ни в одном ключе S4 и S8;
- в разделе 3 у `C.s5.steps[4]` и `C.s7.rounds[2].bodyOk` по два блока: брать окончательный текст под пометкой «обрезан при вёрстке», первый блок не переносить.
