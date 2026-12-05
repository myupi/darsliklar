Агент: редактор узбекского · Область: Урок 26 JS «Меняем классы и вид» (`lessons/javascript/14q2-dom-2.jsx`, n: 14, часть k: 2), этап «сценарий», шаг 2 «В0»
Запуск: 05.12.2026 · Версия: тексты к черновику методиста v1

**Файлы** (прочитаны, ничего не менял):
- `docs/resheniya-js/urok-26/01-metodist.md` — целиком;
- для сверки — мои `urok-25/02` (мост E1 Урока 25, на который отвечает H2), `urok-24/03`, `urok-23/03` (ключи по прошлому чтению);
- курс CSS — `tools/css2/c2.src.jsx` («class nomi», «class atributi», «CSS qoidasi», «id qoidasi», «chiziqcha»), `tools/css6/c6.src.jsx` («o'lchov birligi», «birligi esa px»), `tools/css9/c9.src.jsx` (none — «yashirin», «yuz ellik piksel»);
- JS Урок 1 — `tools/js1/j1.src.jsx` («CSS saytning kiyimi»).

Языки: uz/ru/en · Итог: тексты готовы.
- Шесть мест черновика оказались бы неправдой на части ввода, два противоречат Уроку 25 или загадке (раздел 2).
- Пятнадцать правок механики и данных (раздел 4, A–O) подтверждает методист.

**Охват:**
- экраны H2, S1–S7, E2, а также `UI`, `JE_UI`, `OUT`;
- показы S1 и S3: все остановки и помощь 1-2-3;
- S2: реакции трёх раундов, `why`, `twin.why` всех близнецов, `riddle`;
- S4: причины R1 и R2;
- S5: ключи сборки по местам;
- S6: `fixNo`, `msgOk`, `why`, подсказки трёх раундов;
- S7: все причины до и после запуска, чек-лист, карточки;
- E2: плашки, речь, мост.

**Не проверено:**
- как v4 turbo читает «classList», «backgroundColor», «style.css», «px» внутри узбекской фразы — это покажет только прогон с сервисом;
- вывод `tekshir.mjs`: исходника ещё нет;
- сверка с `urok-25/03`: оно пишется параллельно. Если там поменяют подачу изменённой страницы или формат `UI.next`, затронуты правки A и N.

## 1. Ответы на вопросы методиста

**1. `classList`** звучит как написан. Пояснение — один раз, в H2 `say[0]`: «classList, ya'ni elementning class nomlari to'plami».
- Именно **«to'plam»**, а не «ro'yxat». «Ro'yxat» с Урока 24 занят под NodeList, а в S5 звучит «Ro'yxatda classList yo'q». Если classList тоже назвать «ro'yxat», эта фраза запутает.
- «To'plam» к тому же честно передаёт, что повторный `add` ничего не добавляет.
- RU — «набор имён классов» («список» занят NodeList), EN — “the set of its class names”.

**2. Глаголы:** `add` — «class qo'shadi», `remove` — «olib tashlaydi». Глагол «yechadi» оставляю только для образа одежды («kiyimni yechadi»).
- Аффикс к `class` не клеим, как в курсе CSS: «class nomini», «level nomli class olib tashlandi», «locked degan class beramiz», «class kimga beriladi».
- Пишем не «classni», не «class'ni», не «classlar», а «class nomlari».

**3. Образ одежды** подходит: в JS Урока 1 сказано «CSS saytning kiyimi». В уроке звучат «kiyimni CSS kiydiradi», «tugma oltin rangga kirdi», «menyu noto'g'ri kiyintirilgan», «do'kon yangi kiyimda».

**4. «CSS qoidasi»** — так в CSS 2: «CSS qoidasi … nuqta orqali qidirib topadi», «sport qoidasi», «id qoidasi». В уроке говорим «active qoidasi», «style.css faylidagi qoida».
- Аффикс к имени файла не клеим: не «style.css da», а «style.css faylida».

**5. camelCase** — «qo'shib yoziladi, keyingi so'z katta harf bilan boshlanadi», дефис — «chiziqcha», как в CSS 2.
- В S3 конкретно: «chiziqcha olib tashlanadi, Color so'zi katta harf bilan boshlanadi».
- Оговорка: в Уроке 25 словом «chiziqcha» назван прочерк на табло. Разные уроки, путаницы на экране нет.

**6. Единицы** — «o'lchov birligi», «birligi esa px», как в CSS 6. В речи число словами, а px называется как пишется: «yigirma to'rt, keyin px». Так ясно, что px пишут буквами.

**7. Остальные слова:**
- «ko'rinish» — да;
- «yopiq daraja» — да;
- «joriy daraja» — книжно, лучше **«hozirgi daraja»** (правка O).

**8. `OUT`:**
- карточки «Hammasi sotildi» / «Chegirma» / «Do'kon yopiq», RU «Всё продано» / «Скидка» / «Лавка закрыта», EN “Sold out” / “Sale” / “Shop closed” — подходят;
- скрытые элементы — «Kalit» / «Ключ» / «Key», «Almashish» / «Обмен» / “Trade”;
- цели S4–S6 — в разделе 3;
- страницы — меню Урока 23 и лавка Урока 24 без изменений. Кнопка `#start` в RU/EN — из `OUT` Урока 23 («Старт» / “Start”).

**9. Урок 27** (печатно) — uz «27-dars. Bosish: addEventListener», ru «Урок 27. Клик: addEventListener», en “Lesson 27. Click: addEventListener”.
- В uz «bosish», потому что курс везде говорит «tugmani bosing»; «Klik» тоже понятно — решает методист.
- В голосе моста названия нет. Про номер в `UI.next` — правка N.

**10. Зачины** — новые, не из Уроков 13–25:
- H2 `say[0]` — **«Shu savol bilan xayrlashgan edik»** (отвечает мосту 25);
- H2 `say[1]` — **«Ish oson ekan-ku!»**;
- S2 `riddle` — **«Adashgan joyim shu ekan!»**;
- S4 — **«Gal sizda!»**;
- S6 — **«Menyuning uch joyi noto'g'ri kiyintirilgan»**;
- S7 — **«Do'kon yangi kiyim kutyapti, namuna esa yo'q!»**;
- E2 `riddle` — **«Endi o'zimga kulaman»**;
- мост кончается **«Keyingi darsda sahifani quloq solishga o'rgatamiz!»**.

Похвалы:
- S2 — «Mo'ljalga tegdi / Ko'rib turgandek aytdingiz / Rosa to'g'ri»;
- S6 — «Ustasiz-ku / Topdingiz-u tuzatdingiz / Mana bu ish».

**11. Образы:**
- бейдж «Navbatchi» (S1) подходит;
- маркер на тетради (S3) заменяю: тетради уже были в Уроке 25 (S5). Новый образ — футбольная форма (class — весь комплект одежды команды) и повязка капитана (style — одна вещь одному игроку). Это продолжает образ одежды.

**12. Bootstrap:**
- в S1 `say` оставить — строку `link` учили именно там;
- в S1 `steps[0]` убрать: ключевое объяснение должно стоять само, «два слова в class» видно на экране.

## 2. Замечания к замыслу

1. **Урок 25 учил: «index.html fayli o'zgarmaydi, brauzerdagi sahifa o'zgaradi»** (S2 `steps[2]`, плашка E1). Если живой HTML Урока 26 показать во вкладке `index.html`, урок противоречит прошлому.
   - Живой HTML — во вкладке **Elements** окна Chrome, рядом с «Konsol». Вкладка `index.html` остаётся файлом (правка A).
   - В речи — «Elements bo'limi» / «вкладка Elements» / “the Elements tab”.
2. **Загадка раскрывается раньше времени.** Черновик даёт S1 `steps[0]` слова «Сам JavaScript ничего не красил». Это ответ на загадку, и Коди произносит его до S2 R2, а в S2 говорит «вот где я ошибся».
   - В тексте ниже S1 называет только факты: слово дописалось, правило `active` загорелось.
   - Мысль «JS только вешает имя» звучит впервые в разгадке S2 R2.
3. **S1, запуск 3** — удобная опора: «класс всем найденным» показан, а образец цикла знаком по Урокам 24–25.
4. **S1, запуск 2:** «Кнопка снова серая» — неточно. Каждый запуск идёт от файла, и до `remove` кнопка голубая (`.level`), а не серая. В тексте — «kulrang bo'ldi».
5. **S1, запуск 1.** Перечёркнутый бледный фон `.level` на экране виден, но не объяснён. Даю одно придаточное без причины: «ikki fondan active qoidasidagisi ustun keldi». Порядок правил при этом не объясняем. Если методист против — убрать, остальное предложение стоит само.
6. **S3, запуск 3:** нет `let start = …`, будет ReferenceError (правка B).
7. **S2 R2:** после любого ответа звучит `riddle`. Если реакции `r2.*` длинные, они повторят разгадку. Даю их короткими (правка L).
8. **S6 R3 `why`** «значение для style — всегда строка в кавычках» — неправда: `start.style.backgroundColor = color` с коробкой работает. Пишу «Rang nomi — matn, shuning uchun qo'shtirnoqda».
9. **E2, плашка `style`** — «qiymat qo'shtirnoqda» в паре с примером `"gold"` правдива.
10. **`className` в речи.** Черновик говорит «не называем», но в S7 есть причина `className`. Это не противоречие: причина звучит, только когда ученик сам написал `className`. Это слово курса, а не ввод — `sayHide` не нужен.
11. **RU без рода ученика** проверен во всех строках. Род есть только у Коди («я думал»). «Угадай!», «Смотри» — без рода.
12. **Символов в речи нет:**
    - «tenglik belgisi», «nuqta», «kvadrat qavsda i», «minus» — словом;
    - `24px` — «yigirma to'rt, keyin px»;
    - `display: none` в речи не звучит, только «yo'qoldi».
13. **Риски длины на 360×640:**
    - плашка E2 `css` и `style` — по две строки;
    - S7 `checklist[2]` — две строки;
    - S1 `say` — 50 слов, в норме.

## 3. Тексты

Узбекский идёт первым, затем RU на «ты» без рода, затем EN на “you”.

### UI, JE_UI, OUT
```
UI.next → L3('27-dars. Bosish: addEventListener', 'Урок 27. Клик: addEventListener', 'Lesson 27. Click: addEventListener')
UI.elements → 'Elements'                       // вкладка окна Chrome рядом с «Konsol» (правка A)
UI.styleTab → 'style.css'
UI.nEls → L3('{n} ta element', 'Элементов: {n}', 'Items: {n}')     // таблица прогонов S5; как в Уроке 24, если ключ есть
JE_UI.styleIgnored → L3('brauzer qabul qilmadi', 'браузер не принял', 'not accepted by the browser')
UI.expected, UI.nextLesson, UI.twinNext, UI.mem, UI.conEmpty, UI.got, UI.finish, UI.run, UI.target, UI.unchecked — как в Уроках 23–25.
OUT — меню Урока 23 и лавка Урока 24 без изменений; новые:
OUT.lvl4 / lvl5 → L3('4-daraja', '4-й уровень', 'Level 4') · L3('5-daraja', '5-й уровень', 'Level 5')     // форма — как у трёх уровней Урока 23
OUT.key → L3('Kalit', 'Ключ', 'Key')
OUT.trade → L3('Almashish', 'Обмен', 'Trade')
C.s7.cards → [L3('Hammasi sotildi', 'Всё продано', 'Sold out'), L3('Chegirma', 'Скидка', 'Sale'), L3("Do'kon yopiq", 'Лавка закрыта', 'Shop closed')]
```

### H2 — «Кнопка в новой одежде»
```
C.h2.eyebrow → L3('Tugmaning yangi kiyimi', 'Кнопка в новой одежде', 'The button’s new outfit')
C.h2.ask → L3("Tugma va uning class atributi qanday bo'lishini tanlang", 'Выбери, какими станут кнопка и её class', 'Pick what the button and its class will become')
C.h2.say[0] → L3("Tugmani koddan boshqa rangga bo'yash mumkinmi? Shu savol bilan xayrlashgan edik. Har bir elementda classList bor, ya'ni elementning class nomlari to'plami. add buyrug'i bu to'plamga yangi class qo'shadi. Tugma nima bo'ladi, class atributi-chi? Taxmin qiling!",
 'Можно ли из кода перекрасить кнопку? На этом вопросе мы и расстались. У каждого элемента есть classList — то есть набор имён его классов. Команда add добавляет в этот набор новый класс. Что станет с кнопкой и с её атрибутом class? Угадай!',
 'Can code repaint a button? That’s the question we ended on. Every element has a classList: the set of its class names. The add command puts a new class into that set. What happens to the button, and to its class attribute? Take a guess!')
C.h2.right → L3("Dadil javob! Qani, kod nima derkin.", 'Смелый ответ! Посмотрим, что скажет код.', 'A bold answer! Let’s see what the code says.')
C.h2.wrong → L3("Qiziq taxmin! Kod o'zi javob bersin.", 'Интересная догадка! Пусть код ответит сам.', 'An interesting guess! Let the code answer for itself.')
C.h2.say[1] → L3("level nomli class joyida qoldi, yoniga active qo'shildi, tugma esa oltin rangga kirdi! Demak, uni JavaScript bo'yadi. Unda istalgan class bo'yaydi: gold degan class yozsam, tugma oltin bo'ladi. Ish oson ekan-ku!",
 'Класс level остался, к нему добавился active — и кнопка стала золотой! Значит, её покрасил JavaScript. Тогда любой класс перекрасит: напишу класс gold — и кнопка станет золотой. Проще простого!',
 'The level class stayed, active joined it, and the button turned gold! So JavaScript painted it. Then any class will repaint it: if I write a class called gold, the button turns gold. Easy as pie!')
C.h2.askDone → L3("Topishmoq: style.css faylida class uchun qoida bo'lmasa ham, tugma o'zgaradimi?", 'Загадка: если в style.css нет правила для класса — кнопка всё равно поменяется?', 'Riddle: if style.css has no rule for a class, will the button still change?')
```
Варианты H2 подписей не требуют: картинка кнопки и строка `class`.

### S1 — показ «Класс — имя, вид — в CSS»
```
C.s1.eyebrow → L3("Class — nom, ko'rinish — CSS kodida", 'Класс — имя, вид — в CSS', 'Class is a name, the look is in CSS')
C.s1.ask → L3("Kuzating: class atributida nima o'zgaradi va style.css faylida nima yonadi?", 'Следи: что меняется в class и что загорается в style.css?', 'Keep watching: what changes in class, and what lights up in style.css?')
C.s1.askDone → L3("add — class qo'shadi, remove — olib tashlaydi; ko'rinish — style.css faylidagi qoidadan", 'add — добавить класс, remove — снять; вид — из правила в style.css', 'add: add a class; remove: take it off; the look comes from the rule in style.css')
C.s1.say → L3("Tugmaga bu kiyim qayerdan keldi? Kodni yana ishga tushiramiz. Uch joyni kuzating: tugmani, brauzerdagi Elements bo'limini va style.css faylini. Elements sahifaning hozirgi kodini ko'rsatadi, index.html fayli esa o'zgarmaydi. Ko'rinish alohida faylda turadi: uni link qatori ulaydi, xuddi Bootstrap darslaridagidek.",
 'Откуда у кнопки эта одежда? Запустим код ещё раз. Следи за тремя местами: кнопкой, вкладкой Elements в браузере и файлом style.css. Elements показывает код страницы прямо сейчас, а файл index.html не меняется. А вид лежит в отдельном файле: его подключает строка link, как на уроках Bootstrap.',
 'Where did the button get this outfit? Let’s run the code again. Watch three places: the button, the Elements tab in the browser, and the style.css file. Elements shows the page’s code right now, while the index.html file doesn’t change. The look lives in a separate file: the link line connects it, just like in the Bootstrap lessons.')
C.s1.steps[0] → L3("JavaScript class atributiga active so'zini qo'shdi: endi unda ikkita so'z, level va active. style.css faylida active qoidasi yondi va tugmaga oltin fon bilan to'q sariq ramka berdi. level qoidasidagi fon xiralashdi: ikki fondan active qoidasidagisi ustun keldi.",
 'JavaScript дописал в атрибут class слово active: теперь там два слова, level и active. В style.css загорелось правило active и дало кнопке золотой фон и оранжевую рамку. Фон из правила level побледнел: из двух фонов победил фон active.',
 'JavaScript added the word active to the class attribute: now it holds two words, level and active. In style.css the active rule lit up and gave the button a gold background and an orange border. The background from the level rule faded: of the two backgrounds, active won.')
C.s1.steps[1] → L3("remove class nomini olib tashlaydi. level nomli class olib tashlandi, uning qoidasi ham o'chdi. Tugma kulrang bo'ldi: endi unga faqat hamma tugmalar uchun umumiy qoida ishlayapti.",
 'remove снимает класс. Снят level — и его правило погасло. Кнопка стала серой: теперь на неё действует только общее правило для всех кнопок.',
 'remove takes a class off. The level class is gone, and its rule went dark too. The button turned grey: now only the general rule for all buttons applies to it.')
C.s1.steps[2] → L3("Hamma darajalarni yopish uchun har bir topilgan tugmaga locked degan class beramiz, o'tgan darslardagi o'sha sikl bilan.",
 'Чтобы закрыть все уровни, даём класс locked каждой найденной кнопке — тем же циклом, что в прошлых уроках.',
 'To close all the levels, we give the locked class to each button we found, with the same loop as in earlier lessons.')
C.s1.steps[3] → L3("Uch aylanish — uchta yopiq daraja. style.css faylidagi qoida esa hammasi uchun bitta.",
 'Три круга — три закрытых уровня. А правило в style.css одно на всех.',
 'Three rounds, three closed levels. And the rule in style.css is the same one for all of them.')
C.s1.help[0] → L3("class atributiga nima qo'shildi? style.css faylida qaysi qoidalar yondi?", 'Что дописалось в class? Какие правила загорелись в style.css?', 'What was added to class? Which rules lit up in style.css?')
C.s1.help[1] → L3("classList nuqta add elementga class qo'shadi, remove esa olib tashlaydi. Ko'rinishni CSS kodidagi shu class qoidasi beradi.", 'classList точка add добавляет элементу класс, remove — снимает. Вид даёт правило этого класса в CSS.', 'classList dot add gives an element a class; remove takes it off. The look comes from that class’s rule in CSS.')
C.s1.help[2] → L3("Hayotda ham shunday: maktabdagi «Navbatchi» nishoni. Navbatchi nima qilishi maktab qoidalarida yozilgan. Nishonni taqdingiz — qoidalar sizga ham tegishli, yechdingiz — endi tegishli emas.",
 'В жизни так же: бейдж «Дежурный» в школе. Что делает дежурный, записано в школьных правилах. Надел бейдж — правила касаются и тебя, снял — уже нет.',
 'Same in life: a “Monitor” badge at school. What a monitor does is written in the school rules. Pin on the badge and the rules apply to you; take it off and they don’t.')
```
RU `help[2]` «Надел бейдж» — глагол о человеке вообще (обобщённо-личное), не о самом ученике. Если строгий редактор против, вариант: «С бейджем правила касаются и тебя, без него — уже нет».

### S2 — «Какой станет страница?»
```
C.s2.eyebrow → L3("Sahifa qanday bo'ladi?", 'Какой станет страница?', 'What will the page look like?')
C.s2.ask → L3("Sahifaning yangi ko'rinishini tanlang", 'Выбери новый вид страницы', 'Pick the page’s new look')
C.s2.say → L3("Uchta qator, uchta taxmin. Ikkinchisida mening gold degan classim bor. Qani, sahifa qanday bo'ladi?", 'Три строки — три догадки. Во второй — мой класс gold. Ну, какой станет страница?', 'Three lines, three guesses. The second one has my gold class. So, what will the page look like?')
C.s2.right → [L3("Mo'ljalga tegdi!", 'В яблочко!', 'Bull’s-eye!'), L3("Ko'rib turgandek aytdingiz!", 'Точнее не скажешь!', 'Couldn’t be more exact!'), L3("Rosa to'g'ri!", 'Как по нотам!', 'Spot on!')]
C.s2.twinNo → L3("Sahifaga bir qarang.", 'Посмотри на страницу.', 'Take a look at the page.')

// R1 — add("locked") у #start
C.s2.rounds[0].no.same → L3("style.css faylida locked uchun qoida bor: class qo'shilishi bilan u ishladi.", 'В style.css есть правило для locked: как только класс добавился, оно сработало.', 'style.css has a rule for locked: as soon as the class was added, it kicked in.')
C.s2.rounds[0].no.gold → L3("Oltin fon active qoidasidan keladi, qo'shilgani esa locked.", 'Золотой фон даёт правило active, а добавили locked.', 'The gold background comes from the active rule, but locked was added.')
C.s2.rounds[0].why → L3("locked qoidasi ishladi: tugma kulrang, matni ustidan chizilgan.", 'Сработало правило locked: кнопка серая, текст зачёркнут.', 'The locked rule kicked in: the button is grey, its text crossed out.')
C.s2.rounds[0].twin.why → L3("hidden qoidasi ishladi: maslahat sahifadan yo'qoldi.", 'Сработало правило hidden: подсказка исчезла со страницы.', 'The hidden rule kicked in: the hint vanished from the page.')

// R2 — add("gold"), разгадка
C.s2.rounds[1].no.gold → L3("Men ham xuddi shunday o'ylagandim! Lekin tugma o'zgarmadi.", 'Я думал точно так же! Но кнопка не поменялась.', 'I thought exactly the same! But the button didn’t change.')
C.s2.rounds[1].no.err → L3("Qizil xabar yo'q: istalgan classni qo'shsa bo'ladi, qoidasi bo'lmasa ham.", 'Красного нет: добавить можно любой класс, даже без правила.', 'No red message: you can add any class, even one with no rule.')
C.s2.riddle → L3("Adashgan joyim shu ekan! gold degan class qo'shildi, Elements bo'limida u turibdi, ko'rinish esa o'sha-o'sha: style.css faylida gold qoidasi yo'q. JavaScript hech narsani bo'yamaydi, u faqat nom qo'shadi. Kiyimni esa CSS kiydiradi, nomga mos qoida bo'lsagina.",
 'Вот где я ошибся! Класс gold добавился, во вкладке Elements он есть, а вид прежний: в style.css нет правила gold. JavaScript ничего не красит, он только добавляет имя. А одежду надевает CSS — если для этого имени есть правило.',
 'So that’s where I went wrong! The gold class was added, it’s right there in the Elements tab, but the look is the same: style.css has no gold rule. JavaScript doesn’t paint anything; it only adds a name. CSS puts on the outfit, but only if there’s a rule for that name.')
C.s2.rounds[1].twin.why → L3("style.css faylida blue qoidasi yo'q: tugma o'zgarmadi.", 'В style.css нет правила blue — кнопка не поменялась.', 'style.css has no blue rule, so the button didn’t change.')

// R3 — remove("level")
C.s2.rounds[2].no.gone → L3("Element hidden qoidasidan yo'qoladi. Bu yerda esa faqat level nomli class olib tashlandi.", 'Исчезает элемент от правила hidden. А здесь сняли только level.', 'An element vanishes because of the hidden rule. Here only the level class was taken off.')
C.s2.rounds[2].no.same → L3("Tugmadan level nomli class olib tashlandi, shu bilan uning qoidasi ham ishlamay qoldi.", 'Кнопка потеряла класс level — и его правило перестало действовать.', 'The button lost the level class, and with it, its rule stopped working.')
C.s2.rounds[2].why → L3("Class yo'q — uning qoidasi ham yo'q.", 'Нет класса — нет и его правила.', 'No class, no rule.')
C.s2.rounds[2].twin.why → L3("Faqat bor narsani olib tashlash mumkin: Boshlash tugmasida active yo'q edi, hech narsa o'zgarmadi.", 'Снять можно только то, что есть: у Старт не было active — ничего не поменялось.', 'You can only take off what’s there: Start didn’t have active, so nothing changed.')

C.s2.hints[0] → L3("Qaysi class qo'shildi yoki olib tashlandi? style.css faylida unga qoida bormi?", 'Какой класс добавили или сняли? Есть ли для него правило в style.css?', 'Which class was added or taken off? Is there a rule for it in style.css?')
C.s2.hints[1] → L3("Ko'rinish faqat style.css faylidagi qoidadan keladi. Qoida yo'q — o'zgarish ham yo'q.", 'Вид даёт только правило в style.css. Нет правила — нет и перемены.', 'The look comes only from a rule in style.css. No rule, no change.')
C.s2.hint3 → L3("style.css faylidan shu class nomini qidiring.", 'Найди имя этого класса в style.css.', 'Look for this class name in style.css.')
C.s2.ok → L3("Qaysi class qaysi kiyimni yoqishini endi bir qarashda aytasiz.", 'Теперь ты с одного взгляда скажешь, какой класс какую одежду включит.', 'Now you can tell at a glance which class switches on which outfit.')
```
В RU/EN «Boshlash» — текст кнопки из `OUT` Урока 23 («Старт» / “Start”).

### S3 — показ «style — одно свойство прямо в элемент»
```
C.s3.eyebrow → L3("style — bitta xususiyat", 'style — одно свойство', 'style: one property')
C.s3.ask → L3("Kuzating: Elements bo'limida nima paydo bo'ladi, style.css faylida-chi?", 'Следи: что появится во вкладке Elements, а что — в style.css?', 'Keep watching: what appears in the Elements tab, and what about style.css?')
C.s3.askDone → L3('el.style.backgroundColor = "gold" — bitta xususiyat to\'g\'ridan-to\'g\'ri elementga', 'el.style.backgroundColor = "gold" — одно свойство прямо в элемент', 'el.style.backgroundColor = "gold": one property right on the element')
C.s3.say → L3("style.css faylida qoida yo'q bo'lsa-yu, bitta mayda narsani o'zgartirish kerak bo'lsa-chi? Buning uchun elementda style bor.", 'А если нужно поменять одну мелочь, а правила в style.css нет? Для этого у элемента есть style.', 'What if you need to change one small thing, and there’s no rule in style.css? For that, an element has style.')
C.s3.steps[0] → L3("style xususiyatni to'g'ridan-to'g'ri elementga yozadi: Elements bo'limida tugmaga style atributi qo'shildi, style.css fayli esa yonmadi. CSS kodidagi background-color nomini JavaScript kodida qo'shib yozamiz: chiziqcha olib tashlanadi, Color so'zi katta harf bilan boshlanadi. Chiziqcha qolsa, JavaScript uni minus deb o'qiydi.",
 'style пишет свойство прямо в элемент: во вкладке Elements у кнопки появился атрибут style, а style.css не загорелся. Имя background-color из CSS в JavaScript пишут слитно: дефис убирают, слово Color начинают с большой буквы. Останется дефис — JavaScript прочтёт его как минус.',
 'style writes a property right onto the element: in the Elements tab the button got a style attribute, and style.css didn’t light up. The CSS name background-color is written as one word in JavaScript: the dash goes away, and the word Color starts with a capital. If the dash stays, JavaScript reads it as a minus.')
C.s3.steps[1] → L3("Qiymat — qo'shtirnoq ichidagi matn, o'lchov birligi bilan, xuddi CSS kodidagidek: yigirma to'rt, keyin px. Maslahat kattalashdi.",
 'Значение — текст в кавычках, с единицей, как в CSS: двадцать четыре, потом px. Подсказка стала крупнее.',
 'The value is text in quotes, with a unit, just like in CSS: twenty-four, then px. The hint got bigger.')
C.s3.steps[2] → L3("Taqqoslang: class butun qoidani birdaniga yoqdi — fonni ham, ramkani ham, uni olib tashlash ham oson. style esa bir qatorda bitta xususiyatni o'zgartirdi, faqat fonni. Ko'rinish ko'p bo'lsa yoki takrorlansa — class, bitta mayda narsa — style.",
 'Сравни: класс включил всё правило сразу — и фон, и рамку, и снять его легко. А style за строку поменял одно свойство — только фон. Много вида или он повторяется — класс, одна мелочь — style.',
 'Compare: the class switched on the whole rule at once, background and border, and it’s easy to take off. style changed one property in one line, just the background. Lots of look, or it repeats: a class; one small thing: style.')
C.s3.help[0] → L3("Tugmaning Elements bo'limidagi qatorida nima paydo bo'ldi? style.css faylida biror narsa yondimi?", 'Что появилось у кнопки во вкладке Elements? Загорелось ли что-то в style.css?', 'What appeared on the button’s line in the Elements tab? Did anything light up in style.css?')
C.s3.help[1] → L3("Element, nuqta, style, nuqta, xususiyat nomi, tenglik belgisi, qo'shtirnoqdagi qiymat. Nom qo'shib yoziladi, keyingi so'z katta harf bilan; qiymat o'lchov birligi bilan.", 'Элемент, точка, style, точка, имя свойства, знак равно, значение в кавычках. Имя слитно, следующее слово с большой буквы; значение — с единицей.', 'The element, a dot, style, a dot, the property name, an equals sign, the value in quotes. The name is one word, the next word starts with a capital; the value has a unit.')
C.s3.help[2] → L3("Hayotda ham shunday: futbol jamoasi bir xil forma kiyadi — bu class, hammaga bir xil kiyim to'plami. Sardor esa qo'liga bitta tasma bog'laydi — bu style, bitta odamga bitta narsa.",
 'В жизни так же: футбольная команда носит одну форму — это класс, один комплект одежды на всех. А капитан повязывает на руку одну повязку — это style, одна вещь одному человеку.',
 'Same in life: a football team wears one kit: that’s a class, one set of clothes for everyone. The captain ties one armband on: that’s style, one thing for one person.')
```

### S4 — «Оформи меню»
```
C.s4.eyebrow → L3("Menyuni bezang", 'Оформи меню', 'Style the menu')
C.s4.say → L3("Gal sizda! style.css faylidan oltin fon va to'q sariq ramka beradigan qoidani toping.", 'Теперь ты! Найди в style.css правило, которое даёт золотой фон и оранжевую рамку.', 'Your turn! Find the rule in style.css that gives a gold background and an orange border.')
C.s4.msgs.other → L3("Natija boshqacha chiqdi. Punktirdagi namuna bilan solishtiring.", 'Вышло не то. Сравни с пунктиром.', 'The result is off. Compare it with the dotted outline.')

// R1 — имя класса
C.s4.rounds[0].ph → L3('class', 'класс', 'class')
C.s4.rounds[0].ask → L3("Birinchi darajani hozirgi daraja qiladigan class nomini yozing", 'Впиши класс, который сделает первый уровень текущим', 'Type the class that makes the first level the current one')
C.s4.rounds[0].goal → L3("Kerak: birinchi daraja — hozirgi daraja", 'Нужно: первый уровень — текущий', 'Goal: the first level is the current one')
C.s4.rounds[0].msgs.empty → L3("Qo'shtirnoq ichiga class nomini yozing.", 'Впиши имя класса в кавычки.', 'Type the class name inside the quotes.')
C.s4.rounds[0].msgs.cyrCls → L3("Class nomida rus harflari bor. style.css faylidagi nomlar lotin harflarida yozilgan.", 'В имени класса русские буквы. В style.css имена написаны латиницей.', 'The class name has Cyrillic letters. The names in style.css are in Latin letters.')     // правка D
C.s4.rounds[0].msgs.whole → L3("Qo'shtirnoq ichiga faqat class nomi yoziladi: qolgani allaqachon bor.", 'В кавычки — только имя класса: остальное уже есть.', 'Only the class name goes in the quotes: the rest is already there.')
C.s4.rounds[0].msgs.space → L3("Konsolda qizil xabar: class nomida bo'sh joy bo'lmaydi. Bitta class — bitta so'z.", 'В консоли красное: в имени класса пробелов не бывает. Один класс — одно слово.', 'A red message in the console: a class name can’t have spaces. One class, one word.')     // общий, его берёт и S7
C.s4.rounds[0].msgs.dot → L3("Class nomi nuqta bilan qo'shildi, Elements bo'limida ko'rinib turibdi, ko'rinish esa o'zgarmadi. Nuqta faqat CSS selektorida turadi, class nomida nuqta yo'q.", 'Класс добавился с точкой — во вкладке Elements это видно, — а вид прежний. Точка стоит только в селекторе CSS, в имени класса её нет.', 'The class was added with a dot, you can see it in the Elements tab, but the look didn’t change. The dot only goes in a CSS selector; a class name has no dot.')     // общий, его берёт и S7
C.s4.rounds[0].msgs.hash → L3("Class nomi panjara belgisi bilan qo'shildi, ko'rinish esa o'zgarmadi. Panjara belgisi selektordagi id uchun, class nomi hech qanday belgisiz yoziladi.", 'Класс добавился с решёткой, а вид прежний. Решётка — для id в селекторе, имя класса пишут без знаков.', 'The class was added with a hash sign, but the look didn’t change. The hash sign is for an id in a selector; a class name has no signs.')     // общий, его берёт и S7
C.s4.rounds[0].msgs.case → L3("Class qo'shildi, ko'rinish esa o'zgarmadi: style.css faylidagi nom kichik harflar bilan yozilgan. Katta-kichik harflar mos kelishi kerak.", 'Класс добавился, а вид прежний: в style.css имя написано маленькими буквами. Большие и маленькие буквы должны совпасть.', 'The class was added, but the look didn’t change: in style.css the name is in small letters. The capital and small letters must match.')     // общий, его берёт и S7
C.s4.rounds[0].msgs.already → L3("Bu class tugmada allaqachon bor: ikkinchi marta qo'shilmaydi.", 'Этот класс у кнопки уже есть — второй раз он не добавится.', 'The button already has this class, so it won’t be added a second time.')
C.s4.rounds[0].msgs.otherLook → L3("Bu class boshqa qoidani yoqdi. style.css faylidan oltin fonli qoidani toping.", 'Этот класс включил другое правило. Найди в style.css правило с золотым фоном.', 'This class switched on a different rule. Find the rule with the gold background in style.css.')
C.s4.rounds[0].msgs.noRule → L3("Class qo'shildi, Elements bo'limiga qarang, ko'rinish esa o'zgarmadi: style.css faylida bunday class uchun qoida yo'q.", 'Класс добавился — посмотри во вкладку Elements, — а вид прежний: в style.css нет правила для такого класса.', 'The class was added, check the Elements tab, but the look didn’t change: style.css has no rule for that class.')     // общий, его берёт и S7
C.s4.rounds[0].hints[0] → L3("style.css faylidagi qaysi qoida oltin fon va ramka beradi?", 'Какое правило в style.css даёт золотой фон и рамку?', 'Which rule in style.css gives the gold background and border?')
C.s4.rounds[0].hints[1] → L3("Shu qoidadagi class nomini nuqtasiz yozing: nuqta faqat CSS kodida turadi.", 'Впиши класс из этого правила без точки: точка — только в CSS.', 'Type the class from that rule without the dot: the dot is only for CSS.')
C.s4.rounds[0].hints[2] → L3("Namunaga qarang: boshqa element, boshqa class.", 'Посмотри на образец: другой элемент, другой класс.', 'Look at the example: a different element, a different class.')
C.s4.rounds[0].example → 'card.classList.add("big");'
C.s4.rounds[0].right → L3("Daraja yondi!", 'Уровень загорелся!', 'The level lit up!')

// R2 — имя свойства
C.s4.rounds[1].say → L3("Endi Boshlash tugmasi. Unga butun qoida emas, faqat oltin fon kerak.", 'Теперь кнопка Старт. Ей нужно не целое правило, а только золотой фон.', 'Now the Start button. It doesn’t need a whole rule, just a gold background.')
C.s4.rounds[1].ph → L3('xususiyat', 'свойство', 'property')
C.s4.rounds[1].ask → L3("Tugma fonini oltin rangga bo'yaydigan xususiyatni yozing", 'Впиши свойство, которое сделает фон кнопки золотым', 'Type the property that makes the button’s background gold')
C.s4.rounds[1].goal → L3("Kerak: Boshlash tugmasining foni oltin rangda", 'Нужно: у кнопки Старт золотой фон', 'Goal: the Start button has a gold background')
C.s4.rounds[1].msgs.empty → L3("Bo'sh joyga xususiyat nomini yozing.", 'Впиши имя свойства в пропуск.', 'Type a property name into the gap.')
C.s4.rounds[1].msgs.cyr → CYR_JS
C.s4.rounds[1].msgs.whole3 → L3("Bu yerga faqat xususiyat nomi yoziladi: style, tenglik belgisi va qiymat allaqachon bor.", 'Сюда — только имя свойства: style, знак равно и значение уже есть.', 'Only the property name goes here: style, the equals sign and the value are already there.')
C.s4.rounds[1].msgs.dash → L3("Konsolda qizil xabar: chiziqchani JavaScript minus deb o'qidi. Nom qo'shib yoziladi, har bir keyingi so'z katta harf bilan boshlanadi.", 'В консоли красное: дефис JavaScript прочёл как минус. Имя пишут слитно, каждое следующее слово — с большой буквы.', 'A red message in the console: JavaScript read the dash as a minus. Write the name as one word, with each next word starting with a capital.')
C.s4.rounds[1].msgs.syntax4 → L3("JavaScript qatorni tushunmadi. Xususiyat nomi bitta so'z bo'lib, bo'sh joysiz yoziladi.", 'JavaScript не понял строку. Имя свойства — одно слово, без пробелов.', 'JavaScript didn’t understand the line. A property name is one word, with no spaces.')     // правка E
C.s4.rounds[1].msgs.camel → L3("Brauzer xususiyatni tanimadi: ko'rinish o'zgarmadi, qizil xabar ham yo'q. Harflarni tekshiring: birinchi so'z kichik harflar bilan, keyingi har bir so'z katta harf bilan boshlanadi.", 'Браузер не узнал свойство: вид прежний, красного нет. Проверь буквы: первое слово — маленькими, каждое следующее — с большой.', 'The browser didn’t recognise the property: the look didn’t change, and there’s no red message. Check the letters: the first word in small letters, each next word starting with a capital.')     // правка F
C.s4.rounds[1].msgs.textColor → L3("Oltin rangga matn bo'yaldi: color — matn rangi. Fon rangi kerak.", 'Золотым стал текст: color — цвет текста. Нужен цвет фона.', 'The text turned gold: color is the text colour. You need the background colour.')
C.s4.rounds[1].msgs.otherProp → L3("Bu xususiyat fon rangiga javob bermaydi. Punktirdagi namunaga qarang: fon oltin rangda bo'lishi kerak.", 'Это свойство не отвечает за цвет фона. Посмотри на пунктир: фон должен быть золотым.', 'That property isn’t in charge of the background colour. Look at the dotted outline: the background should be gold.')     // правка F
C.s4.rounds[1].msgs.noProp → L3("Bunday CSS xususiyati yo'q: ko'rinish o'zgarmadi. Fon rangi CSS kodida background-color, JavaScript kodida uni qo'shib yozamiz.", 'Такого CSS-свойства нет — вид прежний. Цвет фона в CSS — background-color, в JavaScript его пишут слитно.', 'There’s no such CSS property, so the look didn’t change. The background colour in CSS is background-color; in JavaScript you write it as one word.')
C.s4.rounds[1].hints[0] → L3("CSS kodida fon rangi qanday ataladi?", 'Как в CSS называется цвет фона?', 'What’s the background colour called in CSS?')
C.s4.rounds[1].hints[1] → L3("JavaScript kodida CSS nomi qo'shib yoziladi: chiziqcha olib tashlanadi, keyingi so'z katta harf bilan boshlanadi.", 'В JavaScript CSS-имя пишут слитно: дефис убирают, следующее слово начинают с большой буквы.', 'In JavaScript a CSS name is written as one word: the dash goes, and the next word starts with a capital.')
C.s4.rounds[1].hints[2] → L3("Namunaga qarang: boshqa element, boshqa xususiyat.", 'Посмотри на образец: другой элемент, другое свойство.', 'Look at the example: a different element, a different property.')
C.s4.rounds[1].example → 'title.style.fontSize = "30px";'
C.s4.rounds[1].right → L3("Boshlash oltin rangda!", 'Старт золотой!', 'Start is gold!')
C.s4.ok → L3("Hozirgi daraja class bilan yondi, Boshlash esa style ichidagi bitta xususiyat bilan.", 'Текущий уровень подсвечен классом, а Старт — одним свойством style.', 'The current level is lit by a class, and Start by one style property.')
```

### S5 — «Закрой все уровни»
```
C.s5.eyebrow → L3("Hamma darajalarni yoping", 'Закрой все уровни', 'Close all the levels')
C.s5.ask → L3("Har bir topilgan darajani yopadigan qatorni yig'ing", 'Собери строку, которая закроет каждый найденный уровень', 'Build the line that closes each level found')
C.s5.goal → L3("Kerak: hamma daraja tugmalari yopiq", 'Нужно: все кнопки уровней закрыты', 'Goal: all the level buttons are closed')
C.s5.say → L3("O'yin yangidan boshlandi: hamma darajalar yopiq bo'lishi kerak. Har bir topilgan darajani yopadigan qatorni yig'ing.", 'Игра началась заново: все уровни должны быть закрыты. Собери строку, которая закроет каждый найденный уровень.', 'The game has restarted: all the levels must be closed. Build the line that closes each level found.')
C.s5.msgs.wholeList → L3("Ro'yxatda classList yo'q: qizil xabar chiqadi. Class shu aylanishdagi elementga beriladi.", 'У списка нет classList — будет красное. Класс получает элемент этого круга.', 'A list has no classList, so you’d get a red message. The class goes to this round’s element.')
C.s5.msgs.zeroOnly → L3("Har aylanishda faqat birinchi tugma yopiladi. Shu aylanishdagi tugma kerak.", 'Каждый круг будет закрывать только первую кнопку. Нужна кнопка этого круга.', 'Every round would close only the first button. You need this round’s button.')
C.s5.msgs.idxOnly → L3("i — son, sonda classList yo'q: qizil xabar chiqadi. Indeksi i bo'lgan tugma kerak.", 'i — число, у числа нет classList — будет красное. Нужна кнопка с индексом i.', 'i is a number, and a number has no classList, so you’d get a red message. You need the button at index i.')
C.s5.msgs.p1 → L3("Bu aylanishda class kimga beriladi?", 'Кому даём класс на этом круге?', 'Who gets the class this round?')
C.s5.msgs.dot → L3("Nuqtali class qo'shiladi, qoida uni tanimaydi: ko'rinish o'zgarmaydi.", 'Добавится класс с точкой, правило его не узнает — вид прежний.', 'A class with a dot gets added, the rule won’t recognise it, so the look stays the same.')
C.s5.msgs.noQuotes → L3("Qo'shtirnoqsiz JavaScript locked degan qutini qidiradi, bunday quti esa yo'q: qizil xabar chiqadi. Class nomi qo'shtirnoqda yoziladi.", 'Без кавычек JavaScript ищет коробку locked, а её нет — будет красное. Имя класса пишут в кавычках.', 'Without quotes, JavaScript looks for a box called locked, and there isn’t one, so you’d get a red message. A class name goes in quotes.')
C.s5.msgs.case → L3("style.css faylida nom kichik harflar bilan yozilgan: harflar mos kelishi kerak.", 'В style.css имя написано маленькими буквами — буквы должны совпасть.', 'In style.css the name is in small letters: the letters must match.')
C.s5.msgs.p2 → L3("Darajani qaysi class yopadi? style.css fayliga qarang.", 'Какой класс закрывает уровень? Посмотри в style.css.', 'Which class closes a level? Look in style.css.')
C.s5.hintLit → L3("Yonib turgan bo'lakchani bosing.", 'Нажми подсвеченный кусочек.', 'Tap the highlighted piece.')
C.s5.hints[0] → L3("Har bir aylanishda class kimga beriladi va qaysi class?", 'Кому даём класс на каждом круге — и какой?', 'Who gets the class each round, and which class?')
C.s5.hints[1] → L3("Shu aylanishdagi element — levels, kvadrat qavsda i. Class — style.css faylidagi nom, qo'shtirnoqda, nuqtasiz.", 'Элемент этого круга — levels с индексом i. Класс — имя из style.css в кавычках, без точки.', 'This round’s element is levels at index i. The class is the name from style.css, in quotes, with no dot.')
C.s5.hints[2] → L3("Namunaga qarang: boshqa nomlar.", 'Посмотри на образец: другие имена.', 'Look at the example: different names.')
C.s5.ok → L3("Darajalar uchta bo'ladimi, beshtami — har biri yopildi.", 'Уровней хоть три, хоть пять — закрыт каждый.', 'Three levels or five, every one is closed.')
```

### S6 — «Найди и почини»
```
C.s6.eyebrow → L3("Menyuni tuzating", 'Почини меню', 'Fix the menu')
C.s6.ask / askFix, below, hint3Line, hint3 → как в Уроке 25, S7
C.s6.say → L3("Menyuning uch joyi noto'g'ri kiyintirilgan. Ba'zan qizil xabar umuman yo'q — nosozlikni toping!", 'Три места меню одеты не так. Где-то красного нет вовсе — найди поломку!', 'Three spots in the menu are dressed wrong. Somewhere there’s no red message at all: find the bug!')
C.s6.right → [L3('Ustasiz-ku!', 'Мастерски!', 'Masterful!'), L3("Topdingiz-u tuzatdingiz!", 'Нашлось и починилось!', 'Found and fixed!'), L3('Mana bu ish!', 'Вот это работа!', 'Now that’s work!')]
C.s6.r1say → L3("Qizil xabar yo'q, birinchi daraja esa avvalgidek. Nosozlik qayerda?", 'Красного нет, а первый уровень прежний. Где поломка?', 'No red message, but the first level is the same. Where’s the bug?')
C.s6.r2say → L3("Konsol jim, maslahat esa kattalashmadi. Nosozlik qayerda?", 'Консоль молчит, а подсказка не выросла. Где поломка?', 'The console is quiet, but the hint didn’t get bigger. Where’s the bug?')
C.s6.r3say → L3("Ikkinchi qatorda qizil xabar. Nosozlik qayerda?", 'Красное на второй строке. Где поломка?', 'A red message on the second line. Where’s the bug?')

// R1 — класс с точкой
C.s6.rounds[0].goal → L3("Kerak: birinchi daraja oltin rangda", 'Нужно: первый уровень золотой', 'Goal: the first level is gold')
C.s6.rounds[0].fixNo.case → L3("Endi nuqta yo'q, lekin A harfi katta, style.css faylida esa kichik.", 'Теперь без точки, но буква A большая, а в style.css — маленькая.', 'No dot now, but the A is a capital, and in style.css it’s small.')
C.s6.rounds[0].fixNo.remove → L3("remove class nomini olib tashlaydi, bu yerda esa qo'shish kerak.", 'remove снимает класс, а его нужно добавить.', 'remove takes a class off, but here it needs adding.')
C.s6.rounds[0].msgOk → L3("Bu qator to'g'ri: qutida birinchi daraja tugmasi.", 'Эта строка верна: в коробке первая кнопка уровня.', 'This line is right: the box holds the first level button.')
C.s6.rounds[0].why → L3("Qizil xabar yo'q edi: nuqtali class qo'shildi, lekin active qoidasi nuqtasiz nomni qidiradi. Nuqta faqat CSS selektorida turadi.", 'Красного не было: класс с точкой добавился, но правило active ищет имя без точки. Точка — только в селекторе CSS.', 'There was no red message: a class with a dot was added, but the active rule looks for the name without a dot. The dot belongs only in a CSS selector.')
C.s6.rounds[0].hint1 → L3("class atributiga nima qo'shildi? Uni style.css faylidagi qoida bilan solishtiring.", 'Что дописалось в class? Сравни с правилом в style.css.', 'What was added to class? Compare it with the rule in style.css.')
C.s6.rounds[0].hint2 → L3("Nuqta qayerda turadi: CSS kodidami yoki class nomidami?", 'Где ставят точку — в CSS или в имени класса?', 'Where does the dot go: in CSS or in the class name?')

// R2 — значение без единиц
C.s6.rounds[1].goal → L3("Kerak: maslahat yirik — yigirma to'rt piksel", 'Нужно: подсказка крупная — 24 пикселя', 'Goal: the hint is big, 24 pixels')
C.s6.rounds[1].fixNo.num → L3("Birliksiz sonni brauzer bu yerda ham qabul qilmadi: o'lcham o'sha-o'sha.", 'Число без единицы браузер тоже не принял — размер прежний.', 'The browser didn’t accept a number without a unit here either: the size is the same.')
C.s6.rounds[1].fixNo.gap → L3("Son bilan px orasida bo'sh joy bo'lsa, qiymat qabul qilinmaydi.", 'С пробелом между числом и px значение не принимается.', 'With a space between the number and px, the value isn’t accepted.')
C.s6.rounds[1].msgOk → L3("Bu qator to'g'ri: qutida maslahat.", 'Эта строка верна: в коробке подсказка.', 'This line is right: the box holds the hint.')
C.s6.rounds[1].why → L3("Qizil xabar yo'q edi: brauzer qiymatni shunchaki qabul qilmadi. O'lcham qo'shtirnoqda, birligi bilan, qo'shib yoziladi: yigirma to'rt, keyin px.", 'Красного не было: браузер просто не принял значение. Размер пишут в кавычках, с единицей, слитно: двадцать четыре, потом px.', 'There was no red message: the browser simply didn’t accept the value. A size goes in quotes, with its unit, written together: twenty-four, then px.')
C.s6.rounds[1].hint1 → L3("Qizil xabar yo'q, o'lcham esa o'sha-o'sha. Qiymatga nima yetishmayapti?", 'Красного нет, а размер прежний. Чего не хватает значению?', 'No red message, but the size is the same. What’s the value missing?')
C.s6.rounds[1].hint2 → L3("CSS kodida shrift o'lchami pikselda qanday yoziladi?", 'Как в CSS пишут размер шрифта в пикселях?', 'How do you write a font size in pixels in CSS?')

// R3 — значение без кавычек
C.s6.rounds[2].goal → L3("Kerak: Boshlash foni oltin rangda", 'Нужно: фон Старт золотой', 'Goal: Start has a gold background')
C.s6.rounds[2].fixNo.oneQuote → L3("Qo'shtirnoq bitta: matn yopilmadi, konsolda yana qizil xabar.", 'Кавычка одна — текст не закрылся, в консоли снова красное.', 'Only one quote: the text isn’t closed, and the console shows red again.')
C.s6.rounds[2].fixNo.badValue → L3("Brauzer bunday rangni bilmaydi: fon o'zgarmadi.", 'Такого цвета браузер не знает — фон прежний.', 'The browser doesn’t know that colour, so the background didn’t change.')
C.s6.rounds[2].msgOk → L3("Bu qator to'g'ri: qutida Boshlash tugmasi.", 'Эта строка верна: в коробке кнопка Старт.', 'This line is right: the box holds the Start button.')
C.s6.rounds[2].why → L3("Qo'shtirnoqsiz gold — bu quti nomi, bunday quti esa yo'q. Rang nomi — matn, shuning uchun qo'shtirnoqda yoziladi.", 'Без кавычек gold — имя коробки, а такой коробки нет. Имя цвета — текст, поэтому его пишут в кавычках.', 'Without quotes, gold is a box name, and there’s no such box. A colour name is text, so it goes in quotes.')
C.s6.rounds[2].hint1 → L3("Qo'shtirnoqsiz so'z haqida JavaScript nima deb o'ylaydi?", 'Что JavaScript думает о слове без кавычек?', 'What does JavaScript think a word without quotes is?')
C.s6.rounds[2].hint2 → L3("Rang nomi qanday yoziladi: qo'shtirnoq bilanmi, qo'shtirnoqsizmi?", 'Как пишут имя цвета — в кавычках или без?', 'How is a colour name written: with quotes or without?')
C.s6.ok → L3("Menyu yana chiroyli kiyindi!", 'Меню снова одето как надо!', 'The menu is dressed right again!')
```

### S7 — «Лавка в новой одежде»
```
C.s7.eyebrow → L3("Do'konning yangi kiyimi", 'Лавка в новой одежде', 'The shop’s new outfit')
C.s7.ask → L3("Kartochkani tanlang, elementlarni toping va har biriga class bering", 'Выбери карточку, найди элементы и дай каждому класс', 'Pick a card, find the elements and give each one a class')
C.s7.goal → L3("Kerak: kartochkadagi har bir elementga style.css faylidagi class, element nechta bo'lmasin", 'Нужно: каждому элементу с карточки — класс из style.css, сколько бы их ни было', 'Goal: each element on the card gets a class from style.css, however many there are')
C.s7.say → L3("Do'kon yangi kiyim kutyapti, namuna esa yo'q! Kartochkani tanlang, kerakli hamma narsani bitta qidiruv bilan toping va har bir topilgan elementga style.css faylidagi class bering.",
 'Лавка ждёт новую одежду, а образца нет! Выбери карточку, найди всё нужное одним поиском и дай каждому найденному элементу класс из style.css.',
 'The shop is waiting for a new outfit, and there’s no example! Pick a card, find everything you need with one search, and give each element you found a class from style.css.')
C.s7.ph1 → L3('quti nomi', 'имя коробки', 'box name') · ph2 → L3('qidiruv', 'поиск', 'search') · ph3 → L3('class', 'класс', 'class')
C.s7.checklist[0] → L3("Qutining nomi bor", 'У коробки есть имя', 'The box has a name')
C.s7.checklist[1] → L3("Kartochkadagi hamma narsa querySelectorAll bilan topildi", 'Всё с карточки найдено через querySelectorAll', 'Everything on the card was found with querySelectorAll')
C.s7.checklist[2] → L3("Har bir topilgan elementda kartochkadagi class bor, qolgani o'zgarmadi", 'У каждого найденного — класс с карточки, остальное не тронуто', 'Each element found has the card’s class; nothing else changed')
C.s7.checklist[3] → L3("Element bittaga ko'p bo'lganda ham to'g'ri, qizil xabar yo'q", 'И при одном лишнем элементе верно, красного нет', 'Still right with one more element, no red message')

// до запуска
C.s7.msgs.empty1 → L3("Qutiga nom bering.", 'Дай коробке имя.', 'Give the box a name.')
C.s7.msgs.empty2 → L3("Kerakli hamma narsani topadigan qidiruvni yozing.", 'Напиши поиск, который найдёт всё нужное.', 'Write the search that finds everything you need.')
C.s7.msgs.empty3 → L3("Bu yerga class qo'shadigan buyruqni yozing.", 'Впиши сюда команду, которая добавит класс.', 'Write the command that adds a class here.')
C.s7.msgs.cyr → CYR_JS · cyrSel (¤2) → = Урок 23 · cyrCls (¤3) → = C.s4.rounds[0].msgs.cyrCls     // правка D
C.s7.msgs.nameI / nameBusy / nameBad → = Урок 24
C.s7.msgs.whole2 → = Урок 23 · otherMethod / noQsa → = Урок 24
C.s7.msgs.whole4 → L3("Qatorning boshi allaqachon yozilgan: bu yerga faqat classList.add va qavs ichida class nomi kerak.", 'Начало строки уже есть: сюда — только classList.add и имя класса в скобках.', 'The start of the line is already there: only classList.add and the class name in brackets go here.')
C.s7.msgs.useClass → L3("Kartochka style.css faylidagi class bilan bajariladi: bitta class butun qoidani birdaniga yoqadi. Bu yerda classList kerak.", 'Карточка делается классом из style.css: один класс включает всё правило сразу. Здесь нужен classList.', 'The card is done with a class from style.css: one class switches on the whole rule at once. You need classList here.')
C.s7.msgs.noClassList → L3("Class shunday qo'shiladi: classList, nuqta, add va qavs ichida, qo'shtirnoqda class nomi.", 'Класс добавляют так: classList, точка, add и имя класса в скобках, в кавычках.', 'Here’s how a class is added: classList, a dot, add, and the class name in brackets, in quotes.')

// после запуска
C.s7.msgs.noQuotesSel → = Урок 23
C.s7.msgs.dotNoQuotes → L3("Class nomi qo'shtirnoqda va nuqtasiz yoziladi.", 'Имя класса пишут в кавычках и без точки.', 'A class name goes in quotes, with no dot.')
C.s7.msgs.syntax → L3("JavaScript qatorni tushunmadi. Har bir maydonni tekshiring: qavs va qo'shtirnoqlar juft-juft turishi kerak.", 'JavaScript не понял строку. Проверь каждое поле: скобки и кавычки должны стоять парами.', 'JavaScript didn’t understand the line. Check each field: brackets and quotes must come in pairs.')
C.s7.msgs.docCase / noQuotes2 / name / badSel → как в S7 Урока 24 (тексты Уроков 23–24) · qsaName / notDoc → = Урок 24
C.s7.msgs.oneEl / oneNull / notList / noMark / dotId2 / hashCls2 / caseA / emptyOther2 / wrongSet / hidden → = Урок 24
C.s7.msgs.noQuotesCls → L3("Qavs ichida qo'shtirnoqsiz so'z bor: JavaScript uni quti nomi deb o'yladi. Class nomi qo'shtirnoqda yoziladi.", 'В скобках слово без кавычек — JavaScript принял его за имя коробки. Имя класса пишут в кавычках.', 'There’s a word without quotes in the brackets, so JavaScript took it for a box name. A class name goes in quotes.')
C.s7.msgs.name3 → L3("Bunday quti yo'q. Nomini harfma-harf tekshiring.", 'Такой коробки нет. Проверь имя буква за буквой.', 'There’s no such box. Check the name letter by letter.')     // правка K
C.s7.msgs.clCase → L3("Nom harfma-harf yoziladi: classList, c harfi kichik, L harfi katta.", 'Имя пишут буква в букву: classList — c маленькая, L большая.', 'The name is written letter for letter: classList, a small c and a capital L.')
C.s7.msgs.addCase → L3("Buyruq nomi kichik harflar bilan yoziladi.", 'Имя команды пишут маленькими буквами.', 'A command name is written in small letters.')
C.s7.msgs.cnAdd → L3("add buyrug'i classList ichida bor: classList, nuqta, add.", 'Команда add есть у classList: classList, точка, add.', 'The add command belongs to classList: classList, a dot, add.')     // правка H
C.s7.msgs.space → = C.s4.rounds[0].msgs.space
C.s7.msgs.emptyTok → L3("Konsolda qizil xabar: class nomi bo'sh. Qo'shtirnoq ichiga nomni yozing.", 'В консоли красное: имя класса пустое. Впиши его в кавычки.', 'A red message in the console: the class name is empty. Type it inside the quotes.')
C.s7.msgs.noneAdded → L3("Hech bir elementga yangi class qo'shilmadi. Qavs ichiga, qo'shtirnoqda class nomini yozing.", 'Ни одному элементу новый класс не добавился. Впиши имя класса в скобки, в кавычках.', 'No element got a new class. Put the class name in the brackets, in quotes.')     // правка I
C.s7.msgs.removeNo → L3("remove class nomini olib tashlaydi, kartochka esa qo'shishni so'rayapti.", 'remove снимает класс, а карточка просит добавить.', 'remove takes a class off, but the card asks you to add one.')
C.s7.msgs.className → L3("className hamma class nomlarini birdaniga almashtirdi: avvalgi class yo'qoldi. classList nuqta add esa bitta nom qo'shadi, qolganiga tegmaydi.", 'className заменил все классы сразу — прежний класс пропал. А classList точка add добавляет один и остальные не трогает.', 'className replaced all the classes at once, so the old class is gone. classList dot add adds one name and leaves the rest alone.')
C.s7.msgs.dot / hash / case / noRule → = тексты S4 R1
C.s7.msgs.extraCls → L3("Ortiqcha class qo'shildi: kartochka bitta class so'raydi.", 'Добавлен лишний класс: карточка просит один.', 'An extra class was added: the card asks for just one.')     // правка J
C.s7.msgs.otherLook7 → L3("Bu class boshqa qoidani yoqdi. Ko'rinishni punktirdagi namuna bilan solishtiring.", 'Этот класс включил другое правило. Сравни вид с пунктиром.', 'This class switched on a different rule. Compare the look with the dotted outline.')
C.s7.msgs.other → L3("Sahifada kutilgan natija chiqmadi. To'rtta «tayyor» shartini birma-bir tekshiring.", 'На странице не то. Проверь четыре условия «готово» по одному.', 'The page doesn’t show what’s expected. Check the four “done” conditions one by one.')
C.s7.hints[0] → L3("Kartochkadagi elementlarning umumiy tomoni nima? style.css faylidagi qaysi qoida ularga shu ko'rinishni beradi?", 'Что общего у элементов с карточки? Какое правило в style.css даёт им этот вид?', 'What do the elements on the card have in common? Which rule in style.css gives them this look?')
C.s7.hints[1] → L3("Tenglik belgisidan o'ngda: document, nuqta, querySelectorAll va qo'shtirnoqda selektor. Sikl qatorida: classList, nuqta, add va qo'shtirnoqda, nuqtasiz class nomi.", 'Справа от знака равно: document, точка, querySelectorAll и селектор в кавычках. В строке цикла: classList, точка, add и имя класса в кавычках, без точки.', 'Right of the equals sign: document, a dot, querySelectorAll and a selector in quotes. In the loop line: classList, a dot, add and the class name in quotes, with no dot.')
C.s7.hints[2] → L3("Namunaga qarang: boshqa nomlar, boshqa class. Uni o'z kartochkangizga moslang.", 'Посмотри на образец: другие имена, другой класс. Подгони под свою карточку.', 'Look at the example: different names, a different class. Adapt it to your card.')
C.s7.ok → L3("Do'kon yangi kiyimda: har bir topilgan elementga class berildi, ular nechta bo'lmasin!", 'Лавка одета: каждый найденный элемент получил свой класс — сколько бы их ни было!', 'The shop is dressed: every element found got its class, however many there are!')
```

### E2 — итог
```
C.e2.eyebrow → L3('Xulosa', 'Итог', 'Summary')
C.e2.ask → L3("Class va ko'rinish", 'Классы и вид', 'Classes and looks')
C.e2.roles.cls → L3('classList.add("…") / remove("…") — class qo\'shish yoki olib tashlash', 'classList.add("…") / remove("…") — включить или снять класс', 'classList.add("…") / remove("…"): add or take off a class')
C.e2.roles.css → L3("class — nom, ko'rinish — style.css faylidagi qoida; qoida yo'q — ko'rinish o'zgarmaydi; nom nuqtasiz", 'класс — имя, вид — правило в style.css; нет правила — вид прежний; имя без точки', 'a class is a name, the look is a rule in style.css; no rule, no change; no dot in the name')
C.e2.roles.style → L3('style.backgroundColor = "gold" — bitta xususiyat: nom qo\'shib, qiymat qo\'shtirnoqda, birligi bilan', 'style.backgroundColor = "gold" — одно свойство: имя слитно, значение в кавычках, с единицей', 'style.backgroundColor = "gold": one property; name as one word, value in quotes, with a unit')
C.e2.roles.loop → L3("siklda har bir topilgan elementga class", 'в цикле — класс каждому найденному', 'in a loop: a class for each element found')
C.e2.say[k:'riddle'] → L3("Endi o'zimga kulaman: JavaScript tugmani o'zi bo'yaydi deb o'ylagan ekanman! U faqat nom qo'shadi, kiyimni esa CSS kiydiradi.", 'Теперь самому смешно: я думал, что JavaScript красит кнопку сам! Он только добавляет имя, а одежду надевает CSS.', 'Now I laugh at myself: I thought JavaScript painted the button by itself! It only adds a name; CSS puts on the outfit.')
C.e2.say[k:'cls'] → L3("classList nuqta add class qo'shadi, remove esa olib tashlaydi. Boshqa class nomlari joyida qoladi.", 'classList точка add добавляет класс, remove снимает. Остальные классы остаются на месте.', 'classList dot add adds a class; remove takes it off. The other class names stay put.')
C.e2.say[k:'css'] → L3("Class — shunchaki nom. Kiyimni style.css faylidagi qoida beradi: qoida bo'lmasa, ko'rinish o'zgarmaydi. Class nomi nuqtasiz yoziladi.", 'Класс — просто имя. Одежду даёт правило в style.css: нет правила — вид не меняется. Имя класса пишут без точки.', 'A class is just a name. The outfit comes from a rule in style.css: no rule, no change. A class name has no dot.')
C.e2.say[k:'style'] → L3("style bitta xususiyatni to'g'ridan-to'g'ri elementga yozadi: nomi qo'shib yoziladi, qiymati qo'shtirnoqda, o'lchov birligi bilan.", 'style пишет одно свойство прямо в элемент: имя слитно, значение в кавычках, с единицей.', 'style writes one property right onto the element: the name as one word, the value in quotes, with a unit.')
C.e2.say[k:'loop'] → L3("Siklda har bir topilgan elementga class bittadan beriladi, ular nechta bo'lmasin.", 'В цикле класс получает каждый найденный элемент — сколько бы их ни было.', 'In a loop, each element found gets the class, however many there are.')
C.e2.say[k:'own'] → L3("Mana do'koningiz: har bir topilgan elementda style.css faylidagi class bor.", 'А вот твоя лавка: у каждого найденного элемента — класс из style.css.', 'And here’s your shop: every element found has a class from style.css.')
C.e2.say[k:'ownKodi'] → L3("Mana mening do'konim: hamma narsa sotildi, har biriga sold degan class berildi.", 'А вот моя лавка: всё продано, каждой вещи дан класс sold.', 'And here’s my shop: everything is sold, and each thing got the sold class.')
C.e2.say[k:null] → L3("Sahifa endi o'zgaryapti: matni ham, class nomlari ham, rangi ham. Lekin bularning hammasi faqat «Ishga tushirish» bosilganda bo'ladi. Haqiqiy o'yinda esa menyu o'yinchi daraja tugmasini o'zi bosganda javob beradi. Sahifa bosilishni qanday kutsin? Keyingi darsda sahifani quloq solishga o'rgatamiz!",
 'Страница уже меняется: текст, классы, цвет. Но всё это происходит, только когда нажат запуск. А в настоящей игре меню отвечает, когда игрок сам нажимает кнопку уровня. Как странице дождаться нажатия? На следующем уроке научим страницу слушать!',
 'The page changes now: its text, classes and colour. But all of that only happens when Run is pressed. In a real game, the menu answers when the player taps a level button. How can the page wait for a tap? Next lesson, we’ll teach the page to listen!')
```
- В голосе моста нет addEventListener, событий и названия урока. Слово «слушать» готовит к listener.
- «Ishga tushirish» в uz — текст `UI.run`. В RU/EN — «запуск» / “Run”, по своему `UI.run`.
- `UI.nextLesson` + `UI.next` — печатно.

## 4. Правки, которые меняют механику или данные (на подтверждение методисту)

**A. Живой HTML — во вкладке Elements окна Chrome, рядом с «Konsol», а не во вкладке `index.html`.**
- Вкладка `index.html` остаётся файлом и от записи не меняется, как в Уроке 25.
- `is-new` и прокрутка вбок — в Elements.
- Строка консоли с элементом — по-прежнему текущий вид.

**B. S3, запуск 3:** первой строкой добавить `let start = document.querySelector("#start");`. Иначе ReferenceError на третьей строке.

**C. S4 R1, порядок причин:** empty → `cyrCls` → whole → **space** → dot → hash → other-error → case → already → otherLook → noRule.
- `space` ставится раньше `dot` / `hash`. Иначе «. active» услышит «класс добавился с точкой» при красной ошибке.
- В S7 тексты `dot` / `hash` / `case` / `noRule` звучат только в группе 13, после ошибок, — там это правда.

**D. Кириллица в кавычках класса** (S4 R1, S7 ¤3) → свой `cyrCls`. `cyrSel` говорит о селекторе, он остаётся только для ¤2 в S7.

**E. S4 R2:** любая SyntaxError, кроме дефиса (пробел в имени, цифра в начале), → `syntax4`, сразу после `dash`.
- Иначе `noProp` скажет «вид прежний» при красной строке.
- Другая ошибка выполнения → `other`.

**F. S4 R2, регистр:**
- поле, которое отличается только регистром от любого известного camelCase-имени (`Color`, `Background`, `BackgroundColor`), → `camel`;
- `textColor` и `otherProp` — только при точном регистре: известность имени проверять по `name in el.style`, а не по `CSS.supports` (он регистр не различает);
- текст `otherProp` не утверждает, что именно меняет свойство. На `backgroundImage = "gold"` фраза «меняет другое, не фон» была бы неправдой.

**G. S7 `whole4`:** `;` считать, только если он стоит вне кавычек. Иначе `add("sold;")` услышит «начало строки уже есть».

**H. S7, строка 3, TypeError «… is not a function»:** если в ¤3 есть `className.add(` или `className.remove(` → `cnAdd`. Иначе — `addCase`, как в черновике, затем `other`.

**I. S7, группа 13, первым пунктом:** ни у одного элемента классы не изменились (`add()`, `contains`, `ClassName = …`, повтор `add("item")`) → `noneAdded`. Без этого такие случаи уходят в общий `other`.

**J. S7 `extraCls`** не утверждает «вид не как на карточке». При лишнем классе без правила вид совпадает.

**K. S7, строка 3, «другой is not defined»** → свой `name3` (текст `name` Урока 23 написан для строки поиска).

**L. S2 R2:** реакции `no.gold` / `no.err` — короткие, разгадку несёт `riddle`. Порядок: реакция → `riddle` → близнец.

**M. S1 `steps[0]`** — только факты: слово дописалось, правило загорелось. Слова «JavaScript сам ничего не красил» впервые звучат в `C.s2.riddle`, иначе загадка раскрыта до S2.

**N. Формат `UI.next` с номером** («27-dars. …» / «Урок 27. …» / “Lesson 27. …”). В моём `urok-25/02` `UI.next` дан без номера. Если номер теперь входит в `UI.next`, Уроку 25 нужен «26-dars. Elementning class va ko'rinishini o'zgartiramiz» / «Урок 26. Меняем классы и вид» / “Lesson 26. Changing classes and appearance”. Сверить с `urok-25/03`.

**O. Данные печатных строк:**
- цель S4 R1 — «hozirgi daraja», а не «joriy daraja»;
- в RU/EN у кнопки `#start` — текст из `OUT` своего языка («Старт» / “Start”);
- образ помощи S3 — футбольная форма и повязка капитана (тетради уже были в Уроке 25).

**Проверить исполнителю по всему уроку:**
- «ya'ni» один раз — у classList (H2);
- «ro'yxat» — только NodeList, classList — «to'plam»;
- аффикс не клеится к `class`, именам файлов и коду: «class nomini», «style.css faylida», «Elements bo'limida», «JavaScript kodida»;
- «xato» в речи нет;
- RU без рода ученика;
- тексты страниц, карточек и образцов — из `OUT` своего языка, имена class и id английские;
- ни одна третья ступень (`card.classList.add("big")`, `title.style.fontSize = "30px"`, `cards[k]…`) не совпадает с ответом.

## 5. Сверка с подтверждением Урока 25

**Что сверено** (`docs/resheniya-js/urok-25/03-metodist-podtverzhdenie.md` прочитан целиком):
- п. 1: решения по правкам A–J и название Урока 26;
- п. 3: порядок причин;
- п. 4: новые ключи и общий `noQuote8`;
- п. 5: expando, `is-ch` / `is-old` / `is-new`, «Hisob», «Память», решение G;
- п. 6.2: мостик E1;
- п. 6.3 (1)–(9);
- отклонённые `below` и `whole2`.

**Итог.** По трём из шести пунктов задания расхождения есть:
- стык H2 с мостиком (5.1);
- страница H2 (5.1);
- формат `UI.next` (5.2).

Ещё найдено:
- в S6 ссылка на `below`, который 25/03 отклонил (5.7);
- три места, где принцип 25/03 «причины про страницу — только после чистого запуска» уточняет мои правки (5.6).

Остальное сходится.

### 5.1. H2 и мостик E1 Урока 25 (п. 6.2, п. 6.3 (4)–(5))

**(а) Текст.** Мостик спрашивал «bo'yash **yoki yashirish** mumkinmi?». Мой H2 `say[0]` повторяет только «bo'yash». Возвращаю вопрос целиком и связываю лавку с меню.

Было:
- uz «Tugmani koddan boshqa rangga bo'yash mumkinmi? Shu savol bilan xayrlashgan edik. Har bir elementda classList bor, …»
- ru «Можно ли из кода перекрасить кнопку? На этом вопросе мы расстались. У каждого элемента …»
- en “Can code repaint a button? That’s the question we ended on. Every element …”

Стало (дальше без изменений, с «Har bir elementda classList bor…»):
```
C.h2.say[0] → L3("Tugmani koddan boshqa rangga bo'yash yoki yashirish mumkinmi? Shu savol bilan xayrlashgan edik. Do'konga keyinroq qaytamiz, oldin o'yin menyusida sinab ko'ramiz. Har bir elementda classList bor, ya'ni elementning class nomlari to'plami. add buyrug'i bu to'plamga yangi class qo'shadi. Tugma nima bo'ladi, class atributi-chi? Taxmin qiling!",
 'Можно ли из кода перекрасить кнопку или спрятать её? На этом вопросе мы и расстались. В лавку вернёмся позже, а сначала попробуем в меню игры. У каждого элемента есть classList — то есть набор имён его классов. Команда add добавляет в этот набор новый класс. Что станет с кнопкой и с её атрибутом class? Угадай!',
 'Can code repaint a button, or hide it? That’s the question we ended on. We’ll get back to the shop later; first let’s try it in the game menu. Every element has a classList: the set of its class names. The add command puts a new class into that set. What happens to the button, and to its class attribute? Take a guess!')
```

**(б) Страница H2 — на подтверждение методисту.**
- 25/03 п. 6.3 (5) говорит, что H2 Урока 26 берёт лавку в исходном виде («Tangalar: 50»).
- `urok-26/01` и мои тексты H2–S6 построены на меню Урока 23 (`.level`, `.active`, загадка про `gold`). Мой H2 лавку не берёт.
- Рекомендую оставить меню. Если перенести на лавку только H2, сломается S1 («Kodni yana ishga tushiramiz» — запуск 1 S1 повторяет код H2), а за ним и весь `style.css` меню.
- Стык с мостиком держит фраза в (а): «Do'konga keyinroq qaytamiz…». Лавка возвращается в S7 («Do'kon yangi kiyim kutyapti»).
- Если методист решит перенести H2 на лавку, нужны новые код и тексты H2 и запуска 1 S1. Напишу отдельно.

**(в) Обещание «yashirish» на основном пути — на подтверждение методисту.**
- Скрытие элемента ученик сейчас видит только в близнеце S2 R1, то есть только при промахе.
- Предлагаю поменять местами основной раунд и близнеца S2 R1:
  - основной: `document.querySelector(".hint").classList.add("hidden");`;
  - близнец: `document.querySelector("#start").classList.add("locked");`.
- Варианты основного: верный «подсказка исчезла»; «без изменений» → `same`; «подсказка серая и зачёркнутая» → `locked` (вместо `gold`).

Было → стало:
```
C.s2.rounds[0].no.same → L3("style.css faylida hidden uchun qoida bor: class qo'shilishi bilan u ishladi.", 'В style.css есть правило для hidden: как только класс добавился, оно сработало.', 'style.css has a rule for hidden: as soon as the class was added, it kicked in.')
C.s2.rounds[0].no.locked (вместо no.gold) → L3("Kulrang va ustidan chizilgan ko'rinishni locked qoidasi beradi, qo'shilgani esa hidden.", 'Серый и зачёркнутый вид даёт правило locked, а добавили hidden.', 'The grey, crossed-out look comes from the locked rule, but hidden was added.')
C.s2.rounds[0].why → L3("hidden qoidasi ishladi: maslahat sahifadan yo'qoldi. Mana, element yashirindi!", 'Сработало правило hidden: подсказка исчезла со страницы. Вот элемент и спрятан!', 'The hidden rule kicked in: the hint vanished from the page. There, the element is hidden!')
C.s2.rounds[0].twin.why → L3("locked qoidasi ishladi: Boshlash tugmasi kulrang, matni ustidan chizilgan.", 'Сработало правило locked: кнопка Старт серая, текст зачёркнут.', 'The locked rule kicked in: the Start button is grey, its text crossed out.')
```

**(г) E2 закрывает обещание** (текст, не механика).

Было: uz «Class — shunchaki nom. Kiyimni style.css faylidagi qoida beradi: qoida bo'lmasa, ko'rinish o'zgarmaydi. …»

Стало:
```
C.e2.say[k:'css'] → L3("Class — shunchaki nom. Kiyimni style.css faylidagi qoida beradi: u tugmani bo'yaydi ham, yashiradi ham. Qoida bo'lmasa, ko'rinish o'zgarmaydi. Class nomi nuqtasiz yoziladi.",
 'Класс — просто имя. Одежду даёт правило в style.css: оно и красит кнопку, и прячет. Нет правила — вид не меняется. Имя класса пишут без точки.',
 'A class is just a name. The outfit comes from a rule in style.css: it can paint a button or hide it. No rule, no change. A class name has no dot.')
```

### 5.2. Название Урока 26 и `UI.next` (п. 1, п. 6.2, п. 6.3 (9))

**META** в 26/02 не была выписана. Добавляю — совпадает с 25/03 и с моим ответом 10 в `urok-25/02`. Номер — по формату META курса:
```
META.lessonTitle → L3("26-dars. Elementning class va ko'rinishini o'zgartiramiz", 'Урок 26. Меняем классы и вид', 'Lesson 26. Changing classes and appearance')
```

**`UI.next`** — по 25/03 п. 6.2 печатно идёт «UI.nextLesson + UI.next», название без номера. Так же устроено «Следующий урок: <название>» в `jfix.css`. Чтобы два урока совпадали, убираю номер.

Было:
```
UI.next → L3('27-dars. Bosish: addEventListener', 'Урок 27. Клик: addEventListener', 'Lesson 27. Click: addEventListener')
```

Стало:
```
UI.next → L3('Bosish: addEventListener', 'Клик: addEventListener', 'Click: addEventListener')
```

Моя правка N (добавить номер в `UI.next` Урока 25) снимается.
- Если координатор держится за номер «Урок 27.» в задании, номер нужен и Уроку 25, вопреки 25/03.
- Выбор формата — на подтверждение методисту.

### 5.3. Подача изменённой страницы, вкладки, «Hisob» (п. 6.3 (1), (2), (6), (7), п. 5.6–5.8)

**Правка A согласована с п. 6.3 (1).** В Уроке 25 панели Elements нет, `index.html` не меняется. Урок 26 вводит Elements одной фразой и опирается на «index.html fayli o'zgarmaydi».

Уточнение: вкладки Elements и `style.css` впервые загораются уже в H2, раньше S1. Поэтому знакомство с Elements переношу в H2 `say[1]`, а S1 только напоминает (текст):
```
C.h2.say[1] → L3("Brauzerning Elements bo'limiga qarang, u sahifaning hozirgi kodini ko'rsatadi. level nomli class joyida qoldi, yoniga active qo'shildi, tugma esa oltin rangga kirdi! Demak, uni JavaScript bo'yadi. Unda istalgan class bo'yaydi: gold degan class yozsam, tugma oltin bo'ladi. Ish oson ekan-ku!",
 'Посмотри во вкладку Elements в браузере — она показывает код страницы прямо сейчас. Класс level остался, к нему добавился active — и кнопка стала золотой! Значит, её покрасил JavaScript. Тогда любой класс перекрасит: напишу класс gold — и кнопка станет золотой. Проще простого!',
 'Look at the Elements tab in the browser: it shows the page’s code right now. The level class stayed, active joined it, and the button turned gold! So JavaScript painted it. Then any class will repaint it: if I write a class called gold, the button turns gold. Easy as pie!')
C.s1.say → L3("Tugmaga bu kiyim qayerdan keldi? Kodni yana ishga tushiramiz. Uch joyni kuzating: tugmani, Elements bo'limini va style.css faylini. Elements o'zgaradi, index.html fayli esa avvalgidek o'zgarmaydi. Ko'rinish alohida faylda turadi: uni link qatori ulaydi, xuddi Bootstrap darslaridagidek.",
 'Откуда у кнопки эта одежда? Запустим код ещё раз. Следи за тремя местами: кнопкой, вкладкой Elements и файлом style.css. Elements меняется, а файл index.html, как и раньше, — нет. А вид лежит в отдельном файле: его подключает строка link, как на уроках Bootstrap.',
 'Where did the button get this outfit? Let’s run the code again. Watch three places: the button, the Elements tab, and the style.css file. Elements changes, while the index.html file stays the same, just like before. The look lives in a separate file: the link line connects it, just like in the Bootstrap lessons.')
```

**Остальное:**
- **`is-ch` / `is-old` / `is-new`:** мои тексты вспышку и зачёркнутый прежний текст не описывают. Слова «level qoidasidagi fon xiralashdi» — о перекрытом объявлении в `style.css`, не про `is-old`. Расхождений нет.
- **Вкладка `style.css`:** в Уроке 25 её нет, фраза в S1 нужна и стоит. Расхождений нет.
- **«Hisob» и «Память»:** в моих звучащих текстах их нет, `JE_UI.styleIgnored` подходит к любой записи.
- **К сведению методиста (не моя область):** `urok-26/01` пишет «Hisob» как `… → class="level active"`, а 25/03 п. 6.3 (7) — как `button.level.style.backgroundColor ← "gold"`. Свести в одну форму при подтверждении Урока 26.

### 5.4. `noQuote8` (п. 4.4, п. 6.3 (8))

**Дублей нет.** Мои «значение без кавычек» — это частные тексты своих мест:
- S5 `noQuotes` — кусочек `locked` в скобках;
- S6 R3 `why` — разбор после исправления `gold`;
- S7 `noQuotesCls` — слово в скобках `add(…)`.

Все три говорят то же, что `noQuote8` («такой коробки нет, текст — в кавычки»), и ему не противоречат.

**Расхождение одно — на подтверждение методисту.** В S7, строка 3, мой новый `name3` («Bunday quti yo'q. Nomini harfma-harf tekshiring.») на `className = sold` правдив, но слабее общего ключа. По образцу 25/03 (S8, строки 4–5) меняю ветку.

Было (правка K):
- «другой is not defined» в строке 3 → `name3`.

Стало, ReferenceError в строке 3:
- имя внутри скобок ¤3 → `noQuotesCls`;
- имя стоит перед `.` → `boxName` (Урок 25, ссылкой);
- иначе → `noQuote8` (Урок 25, ссылкой).

Ключ `name3` убирается.

### 5.5. Страница H2

См. 5.1 (б): мой H2 берёт меню Урока 23 по `urok-26/01`, а не лавку. Нужно решение методиста.

### 5.6. Ввод, который в Уроке 25 обрабатывался иначе (п. 3, п. 5.4, решение G)

**(а) Принцип 25/03 «причины, которые говорят о странице, — только после чистого запуска».** Он уточняет мои правки C и E. Без него, например, на `.active\` (обратная черта ломает строку) `dot` сказал бы «класс добавился», а там SyntaxError. На подтверждение методисту.

S4 R1, было (правка C): empty → `cyrCls` → whole → space → dot → hash → other-error → case → already → otherLook → noRule.

S4 R1, стало:
- `empty` → `cyrCls` → `whole`;
- запуск: InvalidCharacterError → `space`, любая другая ошибка, в том числе ранняя SyntaxError, → `other`;
- только без ошибки: `dot` → `hash` → `case` → `already` → `otherLook` → `noRule` → `other`.

S4 R2, стало:
- `empty` → `CYR_JS` → `whole3`;
- запуск: ранняя SyntaxError и в поле есть `-` → `dash`; другая ранняя SyntaxError → `syntax4`; ошибка выполнения → `other`;
- только без ошибки: `camel` → `textColor` → `otherProp` → `noProp` → `other`.

**(б) Настоящий `classList` в Уроке 26** (в Уроке 25 он был expando). В Chrome запись `el.classList = "sold"` и `el.classList.value = "sold"` заменяет весь `class`.
- Движку — повторить это; `test/cases.mjs` — оба случая.
- В S7 тогда прежний класс пропадает без слова `className`, и мой ключ `className` («className заменил…») не подходит.
- На подтверждение методисту, новая ветка в группе 13 после `className`: у элементов набора пропал прежний класс, а в ¤3 нет `className`, → `lostCls`:
```
C.s7.msgs.lostCls → L3("Avvalgi class yo'qoldi: bu yozuv hamma class nomlarini birdaniga almashtirdi. classList nuqta add esa bitta nom qo'shadi, qolganiga tegmaydi.", 'Прежний класс пропал: такая запись заменила все классы сразу. А classList точка add добавляет один и остальные не трогает.', 'The old class is gone: that line replaced all the classes at once. classList dot add adds one name and leaves the rest alone.')
```

**(в) Решение G** (`window.name` и другие глобальные имена не повторяются).
- На `classList.add(name)` в S7 движок даст ReferenceError → `noQuotesCls` («JavaScript принял слово за имя коробки»). Это правда на пути движка.
- В Chrome вышло бы `add("")` → `emptyTok`, тоже правдиво.
- Записать случай в `test/cases.mjs`. Тексты не меняются.

**(г) `id`, `hidden`, `style` настоящие.** Мои тексты не врут ни при expando, ни при настоящих свойствах:
- в S4 R2 `start.style.hidden` → `noProp` («такого CSS-свойства нет»);
- в S7 `hidden = true` → `noClassList` и `style.display = "none"` → `useClass` — оба до запуска, о странице не говорят;
- `className = "item sold"` при настоящем `className` — успех, при expando — `noneAdded` («новый класс не добавился»). Оба пути правдивы.

### 5.7. `below` в S6 (25/03, «Что отклоняю»)

Текст `below` Урока 11 говорит о синтаксической ошибке, ниже которой ничего не выполнялось. В S6 Урока 26 код из двух строк:
- R1 и R2 — без ошибки;
- R3 — ошибка выполнения в последней строке, ниже строк нет.

Было: «C.s6.ask / askFix, below, hint3Line, hint3 → как в Уроке 25, S7».

Стало: «C.s6.ask / askFix, hint3Line, hint3 → как в Уроке 25, S7; `below` в уроке не используется». `endOk` не нужен: строки `}` в S6 нет.

### Сходится без правок

- стык «запись в каждый элемент списка циклом» (п. 6.3 (3)) с S1 `steps[2]` («o'tgan darslardagi o'sha sikl bilan»);
- `whole2` Урока 23 в S7 («Ikkinchi joyga faqat qidiruv…») — правда: в Уроке 26 ¤2 действительно второе место строки `let ¤1 = ¤2`;
- ссылки S7 на Урок 24 (`nameI`, `nameBusy`, `nameBad`, `otherMethod`, `noQsa`, `oneEl`, `oneNull`, `notList`, пустой список, `wrongSet`, `hidden`);
- `OUT.hello` («Привет») в Уроке 26 не используется;
- RU без рода ученика — в новых строках раздела 5 тоже;
- символов в звучащих строках раздела 5 нет.
