Агент: редактор узбекского · Область: Урок 16 JS «Массивы и индексы» (`lessons/javascript/09q1-massivy.jsx`, n: 9, часть k: 1), этап «сценарий»
Запуск: 04.12.2026 · Версия: тексты к черновику методиста v1
Файлы (прочитаны, ничего не менял):
- черновик методиста `docs/resheniya-js/urok-16/01-metodist.md` — целиком;
- Урок 15: `docs/resheniya-js/urok-15/02-redaktor.md` (разделы 1–5) и `03-metodist-podtverzhdenie.md` — целиком;
- Урок 14: `docs/resheniya-js/urok-14/02-redaktor.md` (разделы 1–3 до S7, раздел 5.3) и `03-metodist-podtverzhdenie.md` — целиком; образец формата — тот же `urok-14/02`;
- Урок 13: `docs/resheniya-js/urok-13/02-redaktor.md` — выборочно (зачины загадки и признаний, «oddiy qavslar» / «jingalak qavslar», `hintLit`, `below`);
- оценка урока 11 и ответ на неё: `docs/resheniya-js/urok-11/07-ocenka-uzbek.md`, `09-redaktor-po-ocenke.md`;
- термины собранных уроков: `tools/js6/j6.src.jsx` (`UI.mem` «Xotira», `UI.memEmpty` «quti», `UI.unchecked` «so'ralmadi», `UI.nextLesson` «Keyingi dars», `C.s7.below`), `tools/jsengine/ui.part.jsx` (`JE_UI`: «parametr», «bo'sh», «uzunligi», «{fn} ichida»; «Hisob»), `CYR_JS` из `tools/js6/j6-screens.jsx`;
- план `lessons/javascript/_course.js` (урок 9, части 1–2);
- навык `/uzbekcha`: `SKILL.md`, `uslub.md`, `hikoya.md`, `qoliplar.md`, `lugat.md`, `ovoz.md`;
- поиск по курсу: «kvadrat qavs» в JS ещё не встречалось, «oddiy qavslar» и «jingalak qavslar» — слова Уроков 13–14.

Языки: uz/ru/en · Итог: тексты готовы. Девять правок трогают механику, данные или ключи (раздел 4), их подтверждает методист.

**Охват.**
- Экраны: S1–S8, E1; `UI`, `OUT`.
- Все причины S4 (R1, R2), S6 (все ключи таблицы промахов), S7 (`fixNo`, «не та строка», `why`), S8 (18 причин); по три ступени подсказки везде; близнецы S3 — все три `twin.why`; помощь 1-2-3 у S2 и S5; плашки и речь итога, мостик и «Keyingi dars».
- Добавлены вступительные `say` у S2, S5, S6 и `rounds[1].say` у S4 (в черновике их нет).

**Не проверено:**
- как голос v4 turbo читает «inv», «undefined», «eliksir», «kvadrat qavsda nol» внутри узбекской фразы. Это покажет только прогон с сервисом озвучки;
- вывод `tekshir.mjs`: исходника урока ещё нет, прогнать после сборки.

## 1. Ответы на вопросы методиста

**1. «Массив».** Согласен, как с «parametr»: в речи и на экране — узбекское написание **«massiv»**. Английского `array` ученик в коде не видит, поэтому «array, ya'ni massiv» был бы пустым повтором.
- Ввод — S2 `steps[0]`, по правилу «ya'ni … degani»: «Bunday quti massiv deyiladi. Massiv, ya'ni bitta qutida bir nechta qiymat degani.»
- Дальше — «massiv», с именем: «inv massivi», «inv massividan olamiz», «massiv nomi».
- **Подпись типа в «Памяти» — не «array», а «massiv» / «массив» / “array”** (раздел 4, A). Причина: подписи типов string / number / boolean — это значения `typeof`, а у массива `typeof` даёт `object`. «array» на uz-экране — английское слово, которое ученик нигде больше не слышит. Подпись параметра в Уроке 14 тоже узбекская («parametr»).

**2. «element» и «narsa».** Принимаю предложение методиста.
- Термин — **«element»**, вводится один раз в S2 `steps[0]`: «Massivdagi har bir qiymat element deyiladi, ya'ni massivning bir bo'lagi degani.»
- Где говорится правило (S2 `steps[3]`, S4 `ok`, S5 `steps[0]`, S7 R1 `why`, плашки E1), звучит «element». Где речь про сюжет (сумка, сундук, рука героя), звучит **«narsa»**: «ikkinchi narsa», «narsani oling».
- «predmet», «buyum» не беру: «narsa» уже стоит в мостике E2 Урока 15 («o'yinda narsalar juda ko'p»).

**3. «Ячейка» — «katak».** Подходит и по-детски не звучит: «katakli daftar», «shaxmat katagi», «tuxum qutisining kataklari». С этим словом получаются все нужные обороты: «massivda to'rtta katak bor», «katak raqami», «bunday katak yo'q». «uya» не беру: оно ближе к «гнезду» и путается с «uy» из образов урока 1 HTML.

**4. «Индекс».**
- **«tartib raqami» не беру**, методист прав: это «порядковый номер», и он толкает к счёту с единицы.
- Ввод: «Bu indeks, ya'ni katak raqami degani» (S2 `steps[2]`). Объяснение нуля — через шаги: «Indeks nechanchi ekanini emas, boshidan necha qadam ekanini aytadi» (S3 `riddle`).
- **Как сказать «индекс один».** Порядковых форм у индекса нет нигде: «birinchi indeks», «ikkinchi indeks», «nolinchi katak», «1-katak» (читается «birinchi katak») не используются. Обороты «bir raqamli katak», «uch raqamli katak» тоже не беру: «uch raqamli son» по-узбекски значит «трёхзначное число». Остаются три оборота:
  - у вещи: **«qalqonning indeksi bir»**, «kalitning indeksi uch»;
  - у ячейки: **«indeksi bir bo'lgan katak»**, «raqami nol bo'lgan katak»;
  - сказуемым: «katak raqami ikki».
- **Как развести счёт и индекс.** Порядковое числительное — только про «какая по счёту»: «to'rtinchi narsa», «ikkinchi narsa». Индекс — только количественным числом. Главная разводящая фраза: **«Kalit to'rtinchi narsa, uning indeksi esa uch.»** (S4 R1 `right`), в S6 — «Kalit ikkinchi bo'lib turibdi, indeksi bir».

**5. Озвучка `[ ]` и `inv[0]`.**
- `[ ]` — **«kvadrat qavslar»**; одна — «kvadrat qavs». Так квадратные скобки называют в школьной математике. `()` — «oddiy qavslar», `{}` — «jingalak qavslar», как в Уроках 13–14.
- `inv[0]` в речи — **«inv, kvadrat qavsda nol»**. Где код читать не нужно, говорю о вещи: «indeksi nol bo'lgan narsa». «inv nol» на слух непонятно, «inv nolinchi katak» даёт порядковое слово.
- RU — «inv с индексом ноль»; в загадке Коди разговорно «inv с единицей». EN — “inv at index zero”.

**6. «noldan boshlanadi».** Беру **«Indekslar noldan boshlanadi»**: это живее, чем «noldan sanaladi», и не путается с «sanash» из загадки. Фраза методиста с тире в голосе разорвётся (тире уходит в сервис точкой), поэтому делю её на два уровня:
- объяснение (S3 `riddle`, E1 `riddle`): «Indeks boshidan necha qadam ekanini aytadi. Birinchi narsa eng boshida turadi, unga yetish uchun qadam kerak emas: indeksi nol»;
- **главная фраза для повторов** (S3 `hints[1]`, S4 `fromOne`, S7 R2 `why`, S8, E1 `idx`): **«Indekslar noldan boshlanadi: birinchi narsaning indeksi nol.»**

**7. Аффиксы.**
- Подходят: «inv massivi», «inv massividan olamiz», «hand qutisiga».
- Не подходят:
  - «nolinchi katakda» (порядковое) → «indeksi nol bo'lgan katakda»;
  - «uch raqamli katak» (= «трёхзначный») → «indeksi uch bo'lgan katak»;
  - «chest[1] da» (аффикс к коду) → «chest, kvadrat qavsda bir» или «sandiqning indeksi bir bo'lgan katagi».
- К `undefined` аффикс не клею: «undefined chiqdi», «qo'lda undefined», «undefined bo'lib chiqdi».

**8. За краем.** Формулу Урока 14 повторять не нужно: Урок 15 уже говорит «undefined» без нового «ya'ni». Беру две части:
- первая встреча с ошибкой ученика (S4 R1 `edge`): «undefined chiqdi, ya'ni u yerda hech narsa yo'q»;
- показ S5 `steps[2]` — напоминание Урока 14: «JavaScript shunchaki undefined beradi, esingizdami, qiymat yo'q degani»;
- дальше коротко: «bunday katak yo'q, u yerda undefined».

**9. Образы помощи.** Методист прав: этажи и шкафчики в Узбекистане считают с единицы, «шкафчики от нуля» прозвучат выдумкой. Предлагаю так:
- **S2 `help[2]` — коробка для яиц** вместо рюкзака: «quti bitta, kataklari ko'p, har katakda bitta tuxum». Само слово «katak» живёт в этом образе, ноль он не обещает;
- **ноль — линейка**, и не в подсказке, а в разгадке S3 `riddle`: «Chizg'ichni eslang: u ham birdan emas, noldan boshlanadi.» Это настоящий предмет, который ученик видел;
- **S5 `help[2]` — та же коробка для яиц**: просишь пятое яйцо из коробки на четыре — ячейки нет, в руку ничего не попадает, коробка не ломается и никто не ругается. Шкафчики убираю.

**10. Строки `OUT`.** Все — в разделе 3. Вещи без апострофа на всех языках. Строки консоли с апострофом («Qo'limda: », «Yo'l davom etadi») — не элементы массива, их Chrome печатает без кавычек, так что они в порядке.

**11. Название Урока 17:** «length va oxirgi element» / «length и последний элемент» / “length and the last element”. В голос оно не идёт (`UI.next` — печатная строка), поэтому слово `length` до Урока 17 не звучит.

**12. Загадка и признания без повторов Уроков 13–15.**
- **Загадка (S1 `riddle`).** Зачин «Eshitdim, … ekan» стоит в Уроках 13–14, вопрос «Nima deysiz, to'g'ri aytyapmanmi?» — там же, «Sizningcha-chi?» — в Уроке 15. Новые обороты:
  - зачин «Aytishlaricha, … ekan»;
  - убедительный довод: «Odamlar doim birdan sanaydi-ku: birinchi daraja, musobaqada birinchi o'rin»;
  - концовка «Siz ham shunday deysizmi? Buni dars davomida tekshiramiz.»
- **Разгадка (S3 `riddle`).** Уже были «Mana, qayerda adashgan ekanman!» (13, 14) и «Endi tushundim, qayerda adashibman!» (15). Новое: **«Voy, men odamlardek sanagan ekanman!»** «Voy» в начале даёт голосу смущение `[embarrassed]`.
- **`no.kodi` в S3 R1.** Уже были «Men ham shunday o'ylagandim!» (13), «Men ham shunga ishongandim!» (14), «Men ham xuddi shuni tanlagan bo'lardim!» (15). Новое: **«Mening javobim ham shu edi!»** / «Мой ответ был таким же!» / “That was my answer too!”. У методиста RU «Так думал и я!» дословно стоит в Уроке 13.
- **E1.** Уже были «Bu safar ham adashibman!» (13), «Yana adashibman!» (14), «O'shanda qattiq adashgan ekanman!» (15), зачин «Esingizdami, men …, degandim?» (13, 15). Новое: «Dars boshida men … deb turib olgandim. **Sanoqda yanglishibman!**» / «Я просчитался!» / “I miscounted!”. Игра слов: Коди ошибся именно в счёте.

## 2. Замечания к замыслу

1. **Вещи в RU и EN-речи — слова своего языка.** В черновике русские реакции говорят «qilich», «qalqon», «eliksir», а в консоли русского урока будут `OUT`-слова «меч», «щит», «зелье». В моих текстах RU-речь говорит «меч, щит, зелье, ключ, карта, яблоко, рубин, изумруд», EN — “sword, shield, potion…”. Разборы так не врут ни на одном языке.
2. **S1 `riddle` называет `inv` до того, как ученик его увидел.** Добавил одну фразу: «Sumkani inv deb ataymiz, ya'ni inventar.» Слово «inventar» ученику-игроку знакомо.
3. **Род в RU:**
   - S1 `two` «Нашёл карту» → «А вот нашлась карта» (непонятно, кто нашёл: Коди или герой);
   - «ты справился» нигде не стоит;
   - формы Коди («я считал», «я просчитался») оставляю — это сам Коди.
4. **RU: «круглые скобки», а не «обычные», как в Уроках 13–14.** Здесь рядом три вида скобок, и «круглые / квадратные / фигурные» по-русски различаются сразу. В uz — «oddiy qavslar»: это слово курса, и рядом с «kvadrat» и «jingalak» оно понятно.
5. **S2 `steps[1]`, одинарные кавычки Chrome.** «yakka qo'shtirnoq» по-узбекски неестественно. Пишу: «Chrome matnni boshqacharoq qo'shtirnoqda ko'rsatadi», а знак видно на экране. RU и EN называют «одинарные кавычки» прямо.
6. **S4 R2 и S7: цель с двоеточием внутри.** «Kerak: Qo'limda: qalqon» читается как два ярлыка подряд. Строка консоли взята в «ёлочки», как в Уроке 15: «Kerak: «Qo'limda: qalqon»».
7. **S4 `say` не повторяет S2 Урока 15.** Там «Bo'sh joyga nima yozasiz? Yozing-da, ishga tushiring.». Здесь — «Kvadrat qavs ichiga qaysi son yoziladi? Toping-da, ishga tushiring.» «Endi navbat sizga!» стоит в уроке один раз (S4).
8. **S6: «кусочки» — «bo'lakchalar».** «kartochkalar» в Уроках 13–14 — целые строки, а здесь мелкие части строки. Подсветка — `C.s6.hintLit` «Yonib turgan bo'lakchani bosing.» (раздел 4, C).
9. **S6 `keyPlace` — один текст на места 2 и 4.** Он верен в обоих случаях: «shart kalitni indeksi bir bo'lgan katakdan qidiradi. Bu ikkinchi katak, kalit aynan shu yerda tursin.»
10. **S7 `say` и `ok` не повторяют Урок 15** («Voy, do'konim uch joyda buzilib qolibdi!», «Do'kon yana ishlayapti!»). Здесь «Ana xolos, sumka buzilibdi…» и «Sumka yana joyida!». Похвалы `right` в S3 и S7 — новые тройки, не те, что в Уроках 14–15.
11. **Повторы в уроке разнесены:**
    - похвалы: Barakalla (S4 R2) → Zo'r (S4 R1) → Ana shunaqa / To'g'ri topdingiz / Aynan o'zi (S3) → Ofarin (S3 `ok`) → Sandiq ochildi (S6) → Shu qator / Ko'zingiz o'tkir / Aynan shu (S7) → Sumka yana joyida (S7) → Ana, sumkangiz tayyor (S8) → Barakalla (E1, мостик);
    - зачины разборов: Qarang, Shoshilmang, Hechqisi yo'q, Unday emas, Yo'q, … -ku, Gap … da emas;
    - «Diqqat qiling:» — один раз (S5 `steps[3]`).
12. **Слово ученика не звучит нигде.** В S8 ни одна причина не называет вещь, имя или число ученика. Числа в разборах — из фиксированных кодов экранов (`fromOne` S4 R2 называет «третью вещь», вывод гарантирует «eliksir»). `sayHide` в этом уроке не нужен. Если исполнитель захочет показать вещь ученика в причине, она ставится только в метки.
13. **Риски длины на телефоне 360×640:**
    - `C.s6.goal` — uz 62 знака, ru 58, en 55: на 360 px две строки;
    - `C.s8.checklist[1]` и `[2]` — uz длиннее ru на ~15%;
    - коробка `inv` с пятью ячейками-словами и призраком (S5 запуск 2) — риск ширины, не текста; «eliksir» (7 букв) — самое длинное слово в ячейке;
    - подпись типа «massiv» (6 знаков) короче прежней «object · array».
14. **Новые слова** (draft, требуют валидации узбекским методистом курса): massiv; element («massivning bir bo'lagi»); katak; indeks; kvadrat qavs; inventar; bo'lakcha (кусочек сборки); yanglishmoq («sanoqda yanglishibman»); tuxum qutisi; chizg'ich; sandiq; xarita; cho'ntak; yoqut, zumrad, olmos.

## 3. Тексты

Узбекский написан первым. RU — на «ты», без рода ученика (формы Коди — его собственные), EN — на “you”. Вещи в RU и EN-речи — `OUT`-слова своего языка (раздел 2, п. 1).

### UI и OUT
```
UI.arrType → L3('massiv', 'массив', 'array')          // подпись типа массива в «Памяти», правка A
UI.next → L3('length va oxirgi element', 'length и последний элемент', 'length and the last element')
UI.nextLesson, UI.unchecked, UI.twinNext, UI.mem, UI.memEmpty, UI.conEmpty, UI.expected, UI.got, UI.finish, UI.run, UI.err — как в Уроке 11.
UI.inside, UI.paramKind — не нужны (функций в уроке нет).
```
```
OUT.redErr → L3('Qizil xato', 'Красная ошибка', 'A red error')      // как в Уроках 12–15
// вещи (элементы массивов) — без апострофа
OUT.sword → L3('qilich', 'меч', 'sword')
OUT.shield → L3('qalqon', 'щит', 'shield')
OUT.potion → L3('eliksir', 'зелье', 'potion')
OUT.key → L3('kalit', 'ключ', 'key')
OUT.map → L3('xarita', 'карта', 'map')
OUT.apple → L3('olma', 'яблоко', 'apple')
// самоцветы близнецов S3
OUT.ruby → L3('yoqut', 'рубин', 'ruby')
OUT.emerald → L3('zumrad', 'изумруд', 'emerald')
OUT.diamond → L3('olmos', 'алмаз', 'diamond')
// образцы третьих ступеней
OUT.stone → L3('tosh', 'камень', 'stone')              // S6: let box = ["tosh", "qum"];
OUT.sand → L3('qum', 'песок', 'sand')
OUT.white → L3('oq', 'белая', 'white')                 // S8: let cups = ["oq", "qizil", "sariq"];
OUT.red → L3('qizil', 'красная', 'red')
OUT.yellow → L3('sariq', 'жёлтая', 'yellow')
// подписи консоли
OUT.hand → L3("Qo'limda: ", 'В руке: ', 'In hand: ')
OUT.door → L3('Eshik ochildi!', 'Дверь открылась!', 'The door opened!')
OUT.chest → L3('Sandiq ochildi!', 'Сундук открыт!', 'The chest is open!')
OUT.road → L3("Yo'l davom etadi", 'Путь продолжается', 'The journey goes on')
OUT.bag → L3('Sumkada:', 'В сумке:', 'In the bag:')
OUT.firstItem → L3('Birinchi narsa: ', 'Первая вещь: ', 'First item: ')
OUT.go → L3("Yo'lga chiqdik!", 'В путь!', 'Off we go!')
OUT.first → L3('Birinchi: ', 'Первая: ', 'First: ')
OUT.third → L3('Uchinchi: ', 'Третья: ', 'Third: ')
OUT.second → L3('Ikkinchi: ', 'Вторая: ', 'Second: ')     // образец S8
```
Подписи RU «Первая / Третья / Вторая» — в женском роде по скрытому «вещь» («чашка» в образце). С числами («Первая: 5») по-русски допустимо.

### S1 — «Коробок без счёта»
```
C.s1.eyebrow → L3("Qutilar ko'payib ketdi", 'Коробок без счёта', 'Boxes everywhere')
C.s1.ask → L3('Kodni ishga tushiring', 'Запусти код', 'Run the code')
C.s1.say → L3("Salom! O'tgan dars oxirida so'radim: ko'p qiymatni bitta qutiga solsa bo'lmaydimi? Oldin qahramonim narsalarini hozir qanday saqlayotganini ko'ring. Qani, ishga tushiring!",
 'Привет! В конце прошлого урока я спросил: а можно положить много значений в одну коробку? Сначала посмотри, как герой хранит свои вещи сейчас. Ну-ка, запусти!',
 'Hi! At the end of last lesson I asked: could we put lots of values in one box? First, look at how my hero keeps his things right now. Go on, run it!')
C.s1.two → L3("Har bir narsaga alohida quti: to'rtta narsa, to'rtta quti. Mana, xarita ham topildi, yana bitta quti! Narsalar yuzta bo'lsa-chi? Yuzta quti ochib, har birini nomi bilan qidirib yurasizmi?",
 'Каждой вещи — своя коробка: четыре вещи, четыре коробки. А вот нашлась карта — и снова новая коробка! А если вещей будет сто? Сто коробок, и каждую искать по имени?',
 'Every thing gets its own box: four things, four boxes. And look, a map turned up, so that’s one more box! What if there were a hundred things? A hundred boxes, and you’d have to find each one by name?')
C.s1.riddle → L3("Aytishlaricha, hamma narsani bitta qutiga solsa bo'lar ekan: kvadrat qavslar ichiga, vergul bilan. Sumkani inv deb ataymiz, ya'ni inventar. Narsani esa raqami bilan olishadi, raqam ham kvadrat qavsga yoziladi. Bu yog'i oson: birinchi narsaning raqami bir bo'ladi. Odamlar doim birdan sanaydi-ku: birinchi daraja, musobaqada birinchi o'rin. Demak, birinchi narsani olish uchun inv, kvadrat qavsda bir deb yozaman. Siz ham shunday deysizmi? Buni dars davomida tekshiramiz.",
 'Говорят, все вещи можно сложить в одну коробку: в квадратные скобки, через запятую. Сумку назовём inv, то есть инвентарь. А вещь достают по номеру, номер тоже пишут в квадратных скобках. Ну, тут всё просто: у первой вещи номер один. Люди же всегда считают с одного: первый уровень, первое место на турнире. Значит, чтобы достать первую вещь, я напишу inv с единицей в квадратных скобках. Ты тоже так думаешь? Проверим по ходу урока.',
 'I’ve heard you can put all the things in one box: inside square brackets, with commas. We’ll call the bag inv, short for inventory. And you take a thing out by its number, which also goes in square brackets. That part’s easy: the first thing is number one. People always count from one, right? Level one, first place in a tournament. So to get the first thing, I’ll write inv with a one in square brackets. Do you agree? We’ll check it during the lesson.')
C.s1.askDone → L3('Topishmoq: birinchi narsa inv[1] bo\'ladimi?', 'Загадка: первая вещь — это inv[1]?', 'Riddle: is the first thing inv[1]?')
```
В коде урока строку `askDone` с `'` писать в двойных кавычках: `L3("Topishmoq: birinchi narsa inv[1] bo'ladimi?", …)`.

### S2 — показ «Одна коробка — много вещей»
```
C.s2.eyebrow → L3("Bitta quti, ko'p narsa", 'Одна коробка — много вещей', 'One box, many things')
C.s2.ask → L3('Kuzatib turing: narsalar qayerga tushadi?', 'Следи: куда попадают вещи?', 'Keep watching: where do the things go?')
C.s2.askDone → L3('Massiv kvadrat qavslarda, narsa indeks bilan olinadi', 'Массив — в квадратных скобках, вещь берут по индексу', 'An array goes in square brackets; you take a thing by its index')
C.s2.say → L3("Mana, hamma narsalar bitta qatorda. Qani, bu qanday ishlarkin? Kuzatib turing.",
 'Вот все вещи в одной строке. Как же это работает? Следи.',
 'Here are all the things on one line. So how does it work? Keep watching.')
C.s2.steps[0] → L3("Xotiraga qarang: quti bitta, inv, lekin ichida to'rtta katak bor. Bunday quti massiv deyiladi. Massiv, ya'ni bitta qutida bir nechta qiymat degani. U kvadrat qavslar ichida yoziladi, qiymatlar o'rtasida vergul turadi. Matn esa, odatdagidek, qo'shtirnoqda bo'ladi. Massivdagi har bir qiymat element deyiladi, ya'ni massivning bir bo'lagi degani.",
 'Смотри в «Память»: коробка одна, inv, а внутри четыре ячейки. Такая коробка называется массив. Массив — это несколько значений в одной коробке. Его пишут в квадратных скобках, а между значениями ставят запятую. Текст, как всегда, в кавычках. Каждое значение в массиве называется элемент, то есть кусочек массива.',
 'Look at Memory: there’s one box, inv, but it has four cells inside. A box like this is called an array. An array means several values in one box. It’s written inside square brackets, with a comma between the values. Text, as usual, goes in quotes. Each value in an array is called an element: one piece of the array.')
C.s2.steps[1] → L3("console.log butun massivni ko'rsatdi. Narsalar kodda qanday tartibda bo'lsa, konsolda ham shunday. Chrome matnni boshqacharoq qo'shtirnoqda ko'rsatadi. Qavs ichidagi to'rt esa narsalar soni, bu haqda keyingi darsda gaplashamiz.",
 'console.log показал весь массив. Порядок тот же, что в коде. Chrome пишет текст в одинарных кавычках, а четыре в скобках — это сколько вещей. О нём поговорим на следующем уроке.',
 'console.log showed the whole array. The order is the same as in the code. Chrome writes text in single quotes, and the four in brackets is how many things there are. We’ll talk about that next lesson.')
C.s2.steps[2] → L3("Endi bitta narsani olamiz. Nomdan keyin kvadrat qavs, ichida son. Bu indeks, ya'ni katak raqami degani. Xotirada har bir katakning ostida uning raqami yozilgan. Indeks ikki, demak, raqami ikki bo'lgan katakdan eliksir chiqdi.",
 'А теперь достанем одну вещь. После имени — квадратные скобки, в них число. Это индекс, то есть номер ячейки. В «Памяти» под каждой ячейкой написан её номер. Индекс два — значит, из ячейки с номером два вышло зелье.',
 'Now let’s take out one thing. After the name come square brackets with a number inside. That’s the index, meaning the cell’s number. In Memory, each cell has its number written underneath. Index two, so the potion came out of the cell numbered two.')
C.s2.steps[3] → L3("Demak, massiv bitta quti, unda ko'p element bor. Bittasi kerak bo'lsa, massiv nomini va kvadrat qavsda katak raqamini yozamiz.",
 'Итак: массив — одна коробка, в ней много элементов. Нужен один — пишем имя массива и номер ячейки в квадратных скобках.',
 'So: an array is one box with many elements. If you need one of them, write the array’s name and the cell number in square brackets.')
C.s2.help[0] → L3("Xotiraga qarang: quti bitta, unda kataklar bor. Kataklarning ostida kichkina sonlar turibdi.",
 'Смотри в «Память»: коробка одна, в ней ячейки. Под ячейками — маленькие числа.',
 'Look at Memory: one box with cells in it. Under the cells there are small numbers.')
C.s2.help[1] → L3("Massiv bitta qutidagi bir nechta qiymat bo'ladi: kvadrat qavslar ichida, vergul bilan. Katak ostidagi son indeks bo'ladi. inv, kvadrat qavsda ikki, raqami ikki bo'lgan katakdagi elementni oladi.",
 'Массив — несколько значений в одной коробке, в квадратных скобках через запятую. Число под ячейкой — индекс. inv с индексом два берёт элемент из ячейки с номером два.',
 'An array is several values in one box, in square brackets with commas. The number under a cell is its index. inv at index two takes the element from the cell numbered two.')
C.s2.help[2] → L3("Hayotda ham shunday: tuxum qutisini eslang. Quti bitta, kataklari ko'p, har bir katakda bitta tuxum. Kataklarga raqam yozib qo'ysangiz, kerakli tuxumni raqami bilan olasiz.",
 'В жизни так же: вспомни коробку для яиц. Коробка одна, ячеек много, в каждой по яйцу. Подпиши ячейки номерами — и нужное яйцо достанешь по номеру.',
 'Same in life: think of an egg box. One box, lots of cells, one egg in each. Write numbers on the cells, and you can take the egg you need by its number.')
```

### S3 — «Что достанет индекс?»
```
C.s3.eyebrow → L3('Taxmin qiling', 'Угадай', 'Guess')
C.s3.ask → L3('Konsolda nima chiqadi?', 'Что появится в консоли?', 'What will the console show?')
C.s3.say → L3("Endi taxmin qilish galingiz. Boshlanishiga topishmoqning o'zi: kodda inv, kvadrat qavsda bir turibdi. Bu qaysi narsa ekan?",
 'Теперь угадывать тебе. Начнём с самой загадки: в коде inv с единицей в квадратных скобках. Какая же это вещь?',
 'Now it’s your turn to guess. Let’s start with the riddle itself: the code has inv with a one in square brackets. Which thing is that?')
C.s3.right → [L3('Ana shunaqa!', 'Так и есть!', 'That’s it!'), L3("To'g'ri topdingiz!", 'Есть!', 'Got it!'), L3("Aynan o'zi!", 'Оно самое!', 'Exactly that!')]
C.s3.riddle → L3("Voy, men odamlardek sanagan ekanman: birinchi, ikkinchi… Indeks esa nechanchi ekanini emas, boshidan necha qadam ekanini aytadi. Birinchi narsa eng boshida turadi, unga yetish uchun qadam kerak emas. Uning indeksi nol. Chizg'ichni eslang: u ham birdan emas, noldan boshlanadi. Demak, birinchi narsa inv, kvadrat qavsda nol, inv, kvadrat qavsda bir esa ikkinchi narsa.",
 'Ой, я считал, как люди: первая, вторая… А индекс говорит не «какая по счёту», а «сколько шагов от начала». Первая вещь стоит в самом начале, до неё шагать не нужно. Её индекс — ноль. Вспомни линейку: она тоже начинается не с единицы, а с нуля. Значит, первая вещь — inv с индексом ноль, а inv с индексом один — уже вторая.',
 'Oops, I was counting like a person: first, second… But an index doesn’t say which one in line, it says how many steps from the start. The first thing sits right at the start; you don’t need any steps to reach it. Its index is zero. Think of a ruler: it starts at zero too, not one. So the first thing is inv at index zero, and inv at index one is already the second thing.')

// R1 — загадка (opts: OUT.sword · OUT.shield · '1' · OUT.redErr; верный 1)
C.s3.rounds[0].no.kodi → L3("Mening javobim ham shu edi! Lekin Xotiraga qarang: qilich raqami nol bo'lgan katakda turibdi.", 'Мой ответ был таким же! Но смотри в «Память»: меч лежит в ячейке с номером ноль.', 'That was my answer too! But look at Memory: the sword is in the cell numbered zero.')
C.s3.rounds[0].no.idx → L3("Kvadrat qavsdagi son katak raqami bo'ladi. Konsolga raqamning o'zi emas, katakda turgan narsa chiqadi.", 'Число в квадратных скобках — номер ячейки. В консоль выходит не сам номер, а то, что лежит в ячейке.', 'The number in square brackets is the cell number. What comes out is not the number itself, but what’s in the cell.')
C.s3.rounds[0].no.err → L3("Qizil xabar chiqmaydi: massiv nomi ham, kvadrat qavsdagi son ham to'g'ri yozilgan.", 'Красной ошибки нет: и имя массива, и число в квадратных скобках написаны верно.', 'There’s no red error: the array’s name and the number in square brackets are both written correctly.')
C.s3.rounds[0].why → L3("Qilichning indeksi nol, qalqonning indeksi bir. Shuning uchun qalqon chiqdi.", 'У меча индекс ноль, у щита — один. Поэтому вышел щит.', 'The sword’s index is zero, the shield’s is one. That’s why the shield came out.')
C.s3.rounds[0].twin.why → L3("Yoqutning indeksi nol, zumradniki bir. Shuning uchun zumrad chiqdi.", 'У рубина индекс ноль, у изумруда — один. Поэтому вышел изумруд.', 'The ruby’s index is zero, the emerald’s is one. That’s why the emerald came out.')

// R2 (opts: 'undefined' · OUT.redErr · OUT.sword · OUT.shield; верный 2)
C.s3.rounds[1].no.zeroNone → L3("Nol ham haqiqiy raqam, u eng birinchi katakniki. U yerda qilich turibdi.", 'Ноль — настоящий номер, он у самой первой ячейки. Там лежит меч.', 'Zero is a real number: it belongs to the very first cell. The sword is there.')
C.s3.rounds[1].no.err → L3("Qizil xabar yo'q: massivda bitta narsa bo'lsa ham, raqami nol bo'lgan katak bor.", 'Красной ошибки нет: если в массиве есть хоть одна вещь, ячейка с номером ноль у него есть.', 'There’s no red error: if an array has even one thing, it has a cell numbered zero.')
C.s3.rounds[1].no.plusOne → L3("Qalqon boshidan bir qadam narida. Nol esa eng boshi.", 'Щит — в одном шаге от начала. А ноль — это самое начало.', 'The shield is one step from the start. Zero is the very start.')
C.s3.rounds[1].why → L3("Indeks nol eng birinchi katakni oladi, unda qilich turibdi.", 'Индекс ноль берёт самую первую ячейку, а в ней меч.', 'Index zero takes the very first cell, and the sword is in it.')
C.s3.rounds[1].twin.why → L3("Indeks nol eng birinchi katak: yoqut.", 'Индекс ноль — самая первая ячейка: рубин.', 'Index zero is the very first cell: the ruby.')

// R3 (opts: '100' · '20' · '2' · 'undefined'; верный 0)
C.s3.rounds[2].no.fromOne → L3("Yigirmaning indeksi bir. Indeksi ikki bo'lgan katak undan keyin keladi.", 'У двадцати индекс один. Ячейка с индексом два — следующая.', 'Twenty has index one. The cell with index two comes after it.')
C.s3.rounds[2].no.idx → L3("Ikki bu katak raqami. Konsolga katakda turgan son chiqadi.", 'Два — это номер ячейки. В консоль выходит число, которое в ней лежит.', 'Two is the cell number. What comes out is the number inside that cell.')
C.s3.rounds[2].no.edge → L3("Indeksi ikki bo'lgan katak bor: nol, bir, ikki, jami uchta katak. Ikki oxirgisi.", 'Ячейка с индексом два есть: ноль, один, два — всего три ячейки. Два — последняя.', 'There is a cell with index two: zero, one, two, three cells in all. Two is the last one.')
C.s3.rounds[2].why → L3("Ellikning indeksi nol, yigirmaning indeksi bir, yuzning indeksi ikki.", 'У пятидесяти индекс ноль, у двадцати — один, у ста — два.', 'Fifty has index zero, twenty has index one, a hundred has index two.')
C.s3.rounds[2].twin.why → L3("Indeks bir ikkinchi elementni oladi: yetti.", 'Индекс один берёт второй элемент: семь.', 'Index one takes the second element: seven.')

C.s3.hints[0] → L3("Massiv boshidan kerakli katakkacha necha qadam bor?", 'Сколько шагов от начала массива до нужной ячейки?', 'How many steps is it from the start of the array to the cell you need?')
C.s3.hints[1] → L3("Indeks katak raqami bo'ladi. Indekslar noldan boshlanadi: birinchi elementning indeksi nol, ikkinchisiniki bir. Konsolga raqam emas, katakdagi narsa chiqadi.", 'Индекс — номер ячейки. Индексы начинаются с нуля: у первого элемента индекс ноль, у второго — один. В консоль выходит не номер, а то, что в ячейке.', 'An index is a cell number. Indexes start at zero: the first element has index zero, the second has index one. What comes out is what’s in the cell, not the number.')
C.s3.hint3 → L3("Har bir element ustida uning indeksi paydo bo'ldi. Kvadrat qavsdagisini toping.", 'Над каждым элементом появился его индекс. Найди тот, что в квадратных скобках.', 'Each element now shows its index above it. Find the one in the square brackets.')
C.s3.ok → L3("Ofarin! Endi indeksni to'g'ri o'qiyapsiz: indekslar noldan boshlanadi, konsolga esa katakdagi narsa chiqadi.",
 'Отлично! Теперь ты читаешь индекс правильно: индексы начинаются с нуля, а в консоль выходит то, что лежит в ячейке.',
 'Well played! Now you read indexes correctly: they start at zero, and what comes out is what’s in the cell.')
```

### S4 — «Достань нужную вещь»
```
C.s4.eyebrow → L3("Kerakli narsani oling", 'Достань нужную вещь', 'Get the right thing')
C.s4.say → L3("Endi navbat sizga! Sumkada to'rtta narsa bor, sizga esa bittasi kerak. Kvadrat qavs ichiga qaysi son yoziladi? Toping-da, ishga tushiring.",
 'Теперь твоя очередь! В сумке четыре вещи, а нужна одна. Какое число встанет в квадратные скобки? Найди и запусти.',
 'Your turn! There are four things in the bag, and you need one. Which number goes in the square brackets? Work it out and run.')

// R1 — пропуск внутри inv[¤]
C.s4.rounds[0].ph → L3('son', 'число', 'number')
C.s4.rounds[0].ask → L3('Sumkadan kalitni oling', 'Достань из сумки ключ', 'Get the key out of the bag')
C.s4.rounds[0].goal → L3('Kerak: «kalit»', 'Нужно: «ключ»', 'Goal: “key”')
C.s4.rounds[0].right → L3("Zo'r! Kalit to'rtinchi narsa, uning indeksi esa uch.", 'Супер! Ключ — четвёртая вещь, а его индекс — три.', 'Awesome! The key is the fourth thing, but its index is three.')
C.s4.rounds[0].hints[0] → L3("Massivda kalitni toping. Unga boshidan necha qadam?", 'Найди ключ в массиве. Сколько до него шагов от начала?', 'Find the key in the array. How many steps from the start is it?')
C.s4.rounds[0].hints[1] → L3("Kvadrat qavsga indeks, ya'ni katak raqami yoziladi. Indekslar noldan boshlanadi.", 'В квадратные скобки пишут индекс, то есть номер ячейки. Индексы начинаются с нуля.', 'The square brackets hold the index, the cell number. Indexes start at zero.')
C.s4.rounds[0].hints[2] → L3("Namunaga qarang: bu boshqa massivdan beshinchi rangni oladi.", 'Посмотри на образец: он берёт пятый цвет из другого массива.', 'Look at the example: it takes the fifth colour from a different array.')
C.s4.rounds[0].example → L3('colors[4]', 'colors[4]', 'colors[4]')
C.s4.rounds[0].msgs.empty → L3("Kvadrat qavs ichiga son yozing.", 'Впиши число в квадратные скобки.', 'Type a number into the square brackets.')
C.s4.rounds[0].msgs.whole → L3("Massiv nomi ham, kvadrat qavslar ham kodda allaqachon bor. Faqat katak raqamini yozing.", 'Имя массива и квадратные скобки уже есть в коде. Впиши только номер ячейки.', 'The array’s name and the square brackets are already in the code. Type only the cell number.')
C.s4.rounds[0].msgs.byName → L3("Kvadrat qavsga narsa ham, so'z ham emas, katak raqami yoziladi. Uni raqam bilan yozing.", 'В квадратные скобки пишут не вещь и не слово, а номер ячейки. Напиши его цифрами.', 'The square brackets take a cell number, not a thing and not a word. Write it in digits.')
C.s4.rounds[0].msgs.syntax → L3("JavaScript qavs ichidagini tushunmadi. Faqat son yozing.", 'JavaScript не понял, что в скобках. Впиши только число.', 'JavaScript didn’t understand what’s in the brackets. Type just a number.')
C.s4.rounds[0].msgs.edge → L3("Bunday raqamli katak yo'q, shuning uchun undefined chiqdi, ya'ni u yerda hech narsa yo'q. Xotiraga qarang: kalitning ostida qaysi raqam turibdi?", 'Ячейки с таким номером нет, поэтому вышло undefined, то есть там ничего нет. Посмотри в «Память»: какой номер под ключом?', 'There’s no cell with that number, so undefined came out, meaning there’s nothing there. Look at Memory: which number is under the key?')
C.s4.rounds[0].msgs.other → L3("Boshqa narsa chiqdi. Xotiradan kalitni toping: uning ostida qaysi raqam bor?", 'Вышла другая вещь. Найди ключ в «Памяти»: какой номер под ним?', 'A different thing came out. Find the key in Memory: which number is under it?')

// R2 — пропуск после let hand =
C.s4.rounds[1].say → L3("Endi qahramon bitta narsani qo'liga olsin. Bu safar butun qiymatni o'zingiz yozasiz: massiv nomi va indeks.",
 'Теперь пусть герой возьмёт одну вещь в руку. На этот раз всё значение пишешь сам: имя массива и индекс.',
 'Now let the hero pick up one thing. This time you write the whole value yourself: the array’s name and the index.')
C.s4.rounds[1].ph → L3('kod', 'код', 'code')
C.s4.rounds[1].ask → L3("Ikkinchi narsani qo'lga oling", 'Возьми в руку вторую вещь', 'Pick up the second thing')
C.s4.rounds[1].goal → L3("Kerak: «Qo'limda: qalqon»", 'Нужно: «В руке: щит»', 'Goal: “In hand: shield”')
C.s4.rounds[1].hints[0] → L3("Ikkinchi narsa qaysi? Uning indeksi nechchi?", 'Какая вещь вторая? Какой у неё индекс?', 'Which thing is second? What’s its index?')
C.s4.rounds[1].hints[1] → L3("Oldin massiv nomi, keyin kvadrat qavsda indeks. Ikkinchi narsaga boshidan bir qadam.", 'Сначала имя массива, потом индекс в квадратных скобках. До второй вещи — один шаг от начала.', 'First the array’s name, then the index in square brackets. The second thing is one step from the start.')
C.s4.rounds[1].hints[2] → L3("Namunaga qarang: u boshqa massivdan birinchi elementni oladi.", 'Посмотри на образец: он берёт первый элемент из другого массива.', 'Look at the example: it takes the first element from a different array.')
C.s4.rounds[1].example → L3('pets[0]', 'pets[0]', 'pets[0]')
C.s4.rounds[1].msgs.empty → L3("Bo'sh joyga kod yozing.", 'Впиши код в пропуск.', 'Type some code into the gap.')
C.s4.rounds[1].msgs.whole2 → L3("Bu qator kodda allaqachon bor. hand qutisiga nima tushishini yozing, xolos.", 'Эта строка уже есть в коде. Впиши только то, что ляжет в hand.', 'That line is already in the code. Type only what goes into hand.')
C.s4.rounds[1].msgs.literal → L3("Bu qo'lda yozilgan matn, sumkadan olingan narsa emas. Narsani inv massividan indeks bilan oling.", 'Это текст, написанный руками, а не вещь из сумки. Достань её из массива inv по индексу.', 'That’s text typed by hand, not a thing from the bag. Take it out of the inv array by its index.')
C.s4.rounds[1].msgs.dotIdx → L3("Katak raqami nuqta bilan emas, kvadrat qavsda yoziladi.", 'Номер ячейки пишут не через точку, а в квадратных скобках.', 'The cell number goes in square brackets, not after a dot.')
C.s4.rounds[1].msgs.roundBr → L3("Oddiy qavslar funksiyani chaqiradi. Katak raqami kvadrat qavslarda yoziladi.", 'Круглые скобки вызывают функцию. Номер ячейки пишут в квадратных.', 'Round brackets call a function. The cell number goes in square brackets.')
C.s4.rounds[1].msgs.noClose → L3("Kvadrat qavsni yopish kerak.", 'Квадратную скобку нужно закрыть.', 'The square bracket needs closing.')
C.s4.rounds[1].msgs.name → L3("Bunday quti yo'q. Sumkaning nomi inv, kichik harflar bilan.", 'Такой коробки нет. Сумка называется inv, маленькими буквами.', 'There’s no such box. The bag is called inv, in small letters.')
C.s4.rounds[1].msgs.syntax2 → L3("JavaScript yozganingizni tushunmadi. Tekshiring: massiv nomi, keyin kvadrat qavsda son.", 'JavaScript не понял запись. Проверь: имя массива, потом число в квадратных скобках.', 'JavaScript didn’t understand what you wrote. Check: the array’s name, then a number in square brackets.')
C.s4.rounds[1].msgs.wholeArr → L3("Qo'lga butun sumka tushib qoldi. Kvadrat qavsda katak raqamini qo'shing.", 'В руку попала вся сумка. Добавь номер ячейки в квадратных скобках.', 'The whole bag ended up in hand. Add the cell number in square brackets.')
C.s4.rounds[1].msgs.fromOne → L3("Uchinchi narsa chiqdi. Topishmoqni eslang: indekslar noldan boshlanadi. Ikkinchi narsaning indeksi nechchi?", 'Вышла третья вещь. Вспомни загадку: индексы начинаются с нуля. Какой индекс у второй вещи?', 'The third thing came out. Remember the riddle: indexes start at zero. What’s the second thing’s index?')
C.s4.rounds[1].msgs.edge2 → L3("Bunday raqamli katak yo'q: qo'lda undefined.", 'Ячейки с таким номером нет — в руке undefined.', 'There’s no cell with that number: undefined is in hand.')
C.s4.rounds[1].msgs.other2 → L3("Qo'lda boshqa narsa. «Kerak» kartochkasiga qarang.", 'В руке другая вещь. Посмотри на карточку «Нужно».', 'There’s a different thing in hand. Check the Goal card.')
C.s4.msgs.cyr → CYR_JS (общий курса, кириллица только вне кавычек)

C.s4.ok → L3("Barakalla! Qalqon qo'lda! Element hand qutisiga tushdi va matnga yopishdi, xuddi oddiy qiymatdek.",
 'Ура! Щит в руке! Элемент лёг в коробку hand и склеился с текстом, как обычное значение.',
 'Hooray! The shield is in hand! The element dropped into the hand box and joined the text, just like an ordinary value.')
```

### S5 — показ «Ключ из сумки и ячейка, которой нет»
```
C.s5.eyebrow → L3('Sumkadagi kalit', 'Ключ из сумки', 'The key from the bag')
C.s5.ask → L3('Kuzatib turing: eshik ochiladimi?', 'Следи: откроется ли дверь?', 'Keep watching: will the door open?')
C.s5.askDone → L3("Element shartda ham ishlaydi, yo'q katak undefined beradi", 'Элемент работает и в условии, ячейки нет — undefined', 'An element works in a condition too; a missing cell gives undefined')
C.s5.say → L3("Esingizdami, sirli eshik faqat kalit bo'lsa ochilardi? Endi kalit sumkada. Qani, eshik uni topa olarmikin?",
 'Помнишь таинственную дверь, которая открывалась только с ключом? Теперь ключ в сумке. Интересно, найдёт ли его дверь?',
 'Remember the mysterious door that only opened with a key? Now the key is in the bag. Will the door find it?')
C.s5.steps[0] → L3("Element oddiy qiymat, uni shartda ham solishtirsa bo'ladi. inv, kvadrat qavsda uch, bu kalit. Kalit kalitga teng, demak, true.",
 'Элемент — обычное значение, его можно сравнить и в условии. inv с индексом три — это ключ. Ключ равен «ключу» — значит, true.',
 'An element is an ordinary value, so you can compare it in a condition too. inv at index three is the key. The key equals “key”, so it’s true.')
C.s5.steps[1] → L3("Eshik ochildi, yo'l davom etyapti.", 'Дверь открылась, путь продолжается.', 'The door opened, and the journey goes on.')
C.s5.steps[2] → L3("Endi indeksi to'rt bo'lgan katakni so'raymiz. Bunday katak yo'q: indekslar noldan uchgacha. Qizil xabar chiqmaydi. JavaScript shunchaki undefined beradi, esingizdami, qiymat yo'q degani. undefined esa kalitga teng emas, demak, false.",
 'А теперь спросим ячейку с индексом четыре. Такой нет: индексы от нуля до трёх. Красной ошибки не будет. JavaScript просто даёт undefined — помнишь, это значит «значения нет». А undefined не равен «ключу» — значит, false.',
 'Now let’s ask for the cell with index four. There isn’t one: the indexes go from zero to three. No red error comes up. JavaScript just gives undefined, which, remember, means no value. And undefined doesn’t equal “key”, so it’s false.')
C.s5.steps[3] → L3("Eshik ochilmadi, lekin dastur davom etdi. Diqqat qiling: qizil xabar yo'q, shuning uchun bunday buzilishni sezmay qolish oson. Narsa topilmasa, oldin indeksni tekshiring.",
 'Дверь не открылась, но программа пошла дальше. Заметь: красной ошибки нет, поэтому такую поломку легко не заметить. Если вещь не нашлась, сначала проверь индекс.',
 'The door didn’t open, but the program carried on. Notice: there’s no red error, so it’s easy to miss a bug like this. If a thing isn’t found, check the index first.')
C.s5.help[0] → L3("Xotiradagi kataklarga qarang: shart tekshirilganda qaysi biri yonadi? Ikkinchi ishga tushirishda esa uzuq chiziqli katak paydo bo'ladi.", 'Смотри на ячейки в «Памяти»: какая горит, когда проверяется условие? А во втором запуске появляется пунктирная ячейка.', 'Look at the cells in Memory: which one lights up when the condition is checked? And on the second run, a dotted cell appears.')
C.s5.help[1] → L3("Elementni qiymat kerak bo'lgan har qanday joyga qo'ysa bo'ladi: qutiga, matnga, shartga. Massivda yo'q indeks qizil xabarsiz undefined beradi.", 'Элемент можно ставить везде, где нужно значение: в коробку, в текст, в условие. Индекс, которого нет в массиве, даёт undefined без красной ошибки.', 'You can put an element anywhere a value is needed: in a box, in text, in a condition. An index that isn’t in the array gives undefined with no red error.')
C.s5.help[2] → L3("Hayotda ham shunday: to'rt katakli tuxum qutisidan beshinchi tuxumni so'rasangiz-chi? Bunday katak yo'q, qo'lingizga hech narsa tushmaydi. Lekin quti ham sinmaydi, hech kim urishmaydi ham.", 'В жизни так же: попроси пятое яйцо из коробки на четыре ячейки. Такой ячейки нет, в руку ничего не попадёт. Но и коробка не сломается, и ругать никто не станет.', 'Same in life: ask for the fifth egg from a box with four cells. There’s no such cell, so nothing lands in your hand. But the box doesn’t break, and nobody tells you off either.')
```

### S6 — «Сундук, который откроется»
```
C.s6.eyebrow → L3('Ochiladigan sandiq', 'Сундук, который откроется', 'A chest that will open')
C.s6.ask → L3("Sandiq uchun massiv yig'ing", 'Собери массив для сундука', 'Build the array for the chest')
C.s6.goal → L3("Kerak: sandiqda olma, kalit va xarita, konsolda «Sandiq ochildi!»", 'Нужно: в сундуке яблоко, ключ и карта, в консоли «Сундук открыт!»', 'Goal: an apple, a key and a map in the chest, and “The chest is open!” in the console')
C.s6.say → L3("Bu sandiq faqat kalit kerakli katakda tursa ochiladi. Ikkinchi qatorga qarang-da, massivni bo'lakchalardan yig'ing. Ba'zi bo'lakchalar ortiqcha, aldanib qolmang.",
 'Этот сундук откроется, только если ключ лежит в нужной ячейке. Посмотри на вторую строку и собери массив из кусочков. Некоторые кусочки лишние, не попадись.',
 'This chest opens only if the key is in the right cell. Look at line two and build the array from the pieces. Some pieces are extra, so don’t get caught out.')
C.s6.msgs.round → L3("Oddiy qavslar funksiyani chaqirish uchun. Massiv kvadrat qavslarda yoziladi.", 'Круглые скобки — для вызова функции. Массив пишут в квадратных.', 'Round brackets are for calling a function. An array goes in square brackets.')
C.s6.msgs.curly → L3("Jingalak qavslar blok uchun. Massiv kvadrat qavslarda yoziladi.", 'Фигурные скобки — для блока. Массив пишут в квадратных.', 'Curly brackets are for a block. An array goes in square brackets.')
C.s6.msgs.p1 → L3("Oldin massivni oching: kvadrat qavs.", 'Сначала открой массив: квадратная скобка.', 'Open the array first: a square bracket.')
C.s6.msgs.noQuote → L3("Qo'shtirnoqsiz kalit quti nomi bo'lib qoladi, bunday quti esa yo'q. Matn qo'shtirnoqda yoziladi.", 'Без кавычек ключ — это имя коробки, а такой коробки нет. Текст пишут в кавычках.', 'Without quotes, key is a box name, and there’s no such box. Text goes in quotes.')
C.s6.msgs.keyPlace → L3("Ikkinchi qatorga qarang: shart kalitni indeksi bir bo'lgan katakdan qidiradi. Bu ikkinchi katak, kalit aynan shu yerda tursin.", 'Посмотри на вторую строку: условие ищет ключ в ячейке с индексом один. Это вторая ячейка — ключ должен лежать именно там.', 'Look at line two: the condition looks for the key in the cell with index one. That’s the second cell, so the key must go exactly there.')
C.s6.msgs.emptyItem → L3("Bu yerga narsa kerak. Vergul narsalarning o'rtasida turadi.", 'Здесь нужна вещь. Запятая стоит между вещами.', 'A thing goes here. A comma goes between things.')
C.s6.msgs.comma → L3("Elementlar o'rtasida vergul kerak.", 'Между элементами нужна запятая.', 'You need a comma between elements.')
C.s6.msgs.semi → L3("Nuqtali vergul qatorni tugatadi. Elementlar o'rtasiga oddiy vergul qo'yiladi.", 'Точка с запятой закончит строку. Между элементами ставят обычную запятую.', 'A semicolon ends the line. Between elements you put a plain comma.')
C.s6.msgs.early → L3("Yopishga shoshilmang: sandiqqa uchta narsa kerak.", 'Не спеши закрывать: в сундуке должны быть три вещи.', 'Don’t close it yet: the chest needs three things.')
C.s6.msgs.bracket → L3("Massiv kvadrat qavs bilan ochildi. Bu yerda boshqa qavslar kerak emas.", 'Массив уже открыт квадратной скобкой. Скобки другого вида здесь не нужны.', 'The array is already open with a square bracket. Other brackets aren’t needed here.')
C.s6.msgs.close → L3("Narsalar uchta bo'ldi, endi massivni yoping.", 'Вещей уже три, теперь закрой массив.', 'That’s three things now, so close the array.')
C.s6.hintLit → L3("Yonib turgan bo'lakchani bosing.", 'Нажми подсвеченный кусочек.', 'Tap the highlighted piece.')
C.s6.hints[0] → L3("Ikkinchi qator kalitni qaysi katakdan qidiryapti? Massivda bu katak qayerda?", 'В какой ячейке вторая строка ищет ключ? Где эта ячейка в массиве?', 'Which cell does line two look in for the key? Where is that cell in the array?')
C.s6.hints[1] → L3("Massiv: kvadrat qavs, qo'shtirnoqdagi narsalar vergul bilan, yana kvadrat qavs. Indeks bir, bu ikkinchi katak.", 'Массив: квадратная скобка, вещи в кавычках через запятую, снова квадратная скобка. Индекс один — это вторая ячейка.', 'An array: a square bracket, things in quotes with commas, another square bracket. Index one is the second cell.')
C.s6.hints[2] → L3("Namunaga qarang: narsalar boshqa, yozilishi esa bir xil.", 'Посмотри на образец: вещи другие, а записано так же.', 'Look at the example: different things, but written the same way.')
C.s6.example → L3('let box = ["tosh", "qum"];', 'let box = ["камень", "песок"];', 'let box = ["stone", "sand"];')
C.s6.ok → L3("Sandiq ochildi! Kalit ikkinchi bo'lib turibdi, indeksi bir: shart aynan shu katakka qaraydi.",
 'Сундук открыт! Ключ стоит вторым, его индекс — один: именно туда смотрит условие.',
 'The chest is open! The key is second, at index one: exactly where the condition looks.')
```
Кусочки `"olma"`, `"kalit"`, `"xarita"`, `kalit` — из `OUT` языка урока (в RU-уроке `"яблоко"`, `"ключ"`, `"карта"`, `ключ`).

### S7 — «Найди и почини»
```
C.s7.eyebrow → L3('Sumkani tuzating', 'Почини инвентарь', 'Fix the inventory')
C.s7.ask → L3("Buzuq qatorni bosing, keyin tuzatishni tanlang", 'Нажми сломанную строку, потом выбери исправление', 'Tap the broken line, then pick the fix')
C.s7.askFix → L3("To'g'ri tuzatishni tanlang", 'Выбери верное исправление', 'Pick the right fix')
C.s7.say → L3("Ana xolos, sumka buzilibdi, yana uch joyda! Bu safar buzilishlar ham uch xil. Har bir kodda buzuq qatorni toping-da, tuzating.",
 'Вот беда: инвентарь сломался, да ещё в трёх местах! И поломки все разные. В каждом коде найди сломанную строку и почини.',
 'Oh no, the bag’s broken, and in three places! And this time the bugs are all different. Find the broken line in each code and fix it.')

// R1 — строка 1, нет запятой (SyntaxError)
C.s7.rounds[0].goal → L3("Kerak: «Sumkada:», keyin «qilich»", 'Нужно: «В сумке:», потом «меч»', 'Goal: “In the bag:”, then “sword”')
C.s7.r1say → L3("Konsol qizarib ketdi, hatto «Sumkada» xabari ham chiqmadi. Qizil xabar qaysi qatorni ko'rsatyapti, o'qing-chi.", 'Консоль покраснела, и даже «В сумке» не вышло. Прочитай, какую строку называет красное сообщение.', 'The console turned red, and not even “In the bag” came out. Read which line the red message points to.')
C.s7.rounds[0].fixNo.plus → L3("Qo'shish belgisi ikki narsani bittaga yopishtirib qo'ydi. Narsalarni vergul ajratadi.", 'Плюс склеил две вещи в одну. Вещи разделяет запятая.', 'The plus sign glued two things into one. Things are separated by a comma.')
C.s7.rounds[0].fixNo.semi → L3("Nuqtali vergul qatorni massivning o'rtasida tugatib qo'yadi. Narsalar o'rtasida vergul turadi.", 'Точка с запятой закончила бы строку посреди массива. Между вещами стоит запятая.', 'A semicolon would end the line in the middle of the array. A comma goes between things.')
C.s7.below → дословно C.s7.below Урока 11 (строки 2 и 3 в R1)
C.s7.rounds[0].why → L3("Massiv elementlari o'rtasida vergul turadi. Usiz JavaScript bir narsa qayerda tugab, keyingisi qayerda boshlanishini bilmadi.", 'Между элементами массива стоит запятая. Без неё JavaScript не понял, где кончается одна вещь и начинается другая.', 'A comma goes between the elements of an array. Without it, JavaScript couldn’t tell where one thing ends and the next begins.')
C.s7.rounds[0].hint1 → L3("Qizil xabar yonidagi raqamga qarang: qaysi qator?", 'Посмотри на номер рядом с красным сообщением: какая строка?', 'Look at the number next to the red message: which line?')
C.s7.rounds[0].hint2 → L3("Massivda narsalar o'rtasida nima turadi? Birinchi ikkitasini qolganlari bilan solishtiring.", 'Что стоит между вещами в массиве? Сравни первые две с остальными.', 'What goes between things in an array? Compare the first two with the rest.')

// R2 — строка 2, inv[1] вместо inv[0] (без красной ошибки)
C.s7.rounds[1].goal → L3("Kerak: «Birinchi narsa: qilich»", 'Нужно: «Первая вещь: меч»', 'Goal: “First item: sword”')
C.s7.r2say → L3("Birinchi narsa qalqon deb chiqdi. Qizil xabar yo'q. Buzilish qayerda?", 'Первой вещью назван щит. Красной ошибки нет. Где поломка?', 'The shield came out as the first item. There’s no red error. Where’s the bug?')
C.s7.rounds[1].fixNo.byName → L3("Kvadrat qavsga narsa emas, katak raqami yoziladi. Bunday katak yo'q, shuning uchun undefined chiqdi.", 'В квадратные скобки пишут не вещь, а номер ячейки. Такой ячейки нет, поэтому вышло undefined.', 'The square brackets take a cell number, not a thing. There’s no such cell, so undefined came out.')
C.s7.rounds[1].fixNo.round → L3("Oddiy qavslar funksiyani chaqiradi, inv esa massiv. Shuning uchun konsol qizardi. Raqam kvadrat qavsda yoziladi.", 'Круглые скобки вызывают функцию, а inv — массив. Поэтому консоль покраснела. Номер пишут в квадратных скобках.', 'Round brackets call a function, but inv is an array. That’s why the console turned red. The number goes in square brackets.')
C.s7.rounds[1].arrOk → L3("Sumka joyida: qilich ham bor, indeksi nol. Muammo narsani oladigan qatorda.", 'Сумка в порядке: меч на месте, его индекс ноль. Беда в строке, которая достаёт вещь.', 'The bag is fine: the sword is there, at index zero. The trouble is in the line that takes the thing out.')
C.s7.rounds[1].wrong → L3("Bu qator joyida. Qaysi narsa chiqdi? Uni qaysi qator oldi?", 'Эта строка в порядке. Какая вещь вышла? Какая строка её достала?', 'This line is fine. Which thing came out? Which line took it?')     // строка 3
C.s7.rounds[1].why → L3("Indekslar noldan boshlanadi: birinchi narsa inv, kvadrat qavsda nol. Bir esa ikkinchi narsa.", 'Индексы начинаются с нуля: первая вещь — inv с индексом ноль. А один — это уже вторая.', 'Indexes start at zero: the first thing is inv at index zero. One is already the second thing.')
C.s7.rounds[1].hint1 → L3("Birinchi narsa o'rniga qaysi narsa chiqdi? Uni qaysi qator oldi?", 'Какая вещь вышла вместо первой? Какая строка её достала?', 'Which thing came out instead of the first? Which line took it?')
C.s7.rounds[1].hint2 → L3("Kvadrat qavsdagi raqamga qarang. Indekslar qaysi sondan boshlanadi?", 'Посмотри на номер в квадратных скобках. С какого числа начинаются индексы?', 'Look at the number in the square brackets. Which number do indexes start from?')

// R3 — строка 2, inv[3] за краем в условии
C.s7.rounds[2].goal → L3("Kerak: «Eshik ochildi!», keyin «Yo'l davom etadi»", 'Нужно: «Дверь открылась!», потом «Путь продолжается»', 'Goal: “The door opened!”, then “The journey goes on”')
C.s7.r3say → L3("Kalit sumkada bor, eshik esa ochilmadi. Buzuq qatorni toping.", 'Ключ в сумке есть, а дверь не открылась. Найди сломанную строку.', 'The key is in the bag, but the door didn’t open. Find the broken line.')
C.s7.rounds[2].fixNo.value → L3("Gap so'zda emas. Indeksi uch bo'lgan katak yo'q, u yerda undefined, shart yana false.", 'Дело не в слове. Ячейки с индексом три нет — там undefined, и условие снова false.', 'It’s not about the word. There’s no cell with index three: it’s undefined there, so the condition is false again.')
C.s7.rounds[2].fixNo.quote → L3("Qo'shtirnoqsiz kalit quti nomi bo'lib qoladi, bunday quti yo'q. Shuning uchun konsol qizardi. Matn qo'shtirnoqda yoziladi.", 'Без кавычек ключ — имя коробки, а такой нет. Поэтому консоль покраснела. Текст пишут в кавычках.', 'Without quotes, key is a box name, and there’s no such box. That’s why the console turned red. Text goes in quotes.')
C.s7.rounds[2].arrOk → L3("Sumkada uchta narsa bor, kalit oxirgisi. Shart qaysi katakni so'rayotganiga qarang.", 'В сумке три вещи, ключ — последний. Посмотри, какую ячейку спрашивает условие.', 'There are three things in the bag, and the key is the last. Look at which cell the condition asks for.')
C.s7.rounds[2].doorOk → L3("Bu qator joyida, unga shunchaki navbat kelmadi: shart false bo'ldi.", 'Эта строка в порядке, просто до неё не дошла очередь: условие дало false.', 'This line is fine; it just never got its turn: the condition came out false.')
C.s7.rounds[2].wrong → L3("Bu qator joyida. Shart qaysi katakni so'rayapti?", 'Эта строка в порядке. Какую ячейку спрашивает условие?', 'This line is fine. Which cell is the condition asking for?')     // строки 4, 5
C.s7.rounds[2].why → L3("Sumkada uchta katak bor: nol, bir, ikki. Indeksi uch bo'lgan katak yo'q, u yerda undefined, shuning uchun shart har doim false edi.", 'В сумке три ячейки: ноль, один, два. Ячейки с индексом три нет, там undefined, поэтому условие всегда было false.', 'The bag has three cells: zero, one, two. There’s no cell with index three; it’s undefined there, so the condition was always false.')
C.s7.rounds[2].hint1 → L3("Shart qaysi katakni so'rayapti? Sumkada shunday katak bormi?", 'Какую ячейку спрашивает условие? Есть ли такая в сумке?', 'Which cell does the condition ask for? Is there such a cell in the bag?')
C.s7.rounds[2].hint2 → L3("Katak raqamlarini noldan sanang. Kalitning indeksi nechchi?", 'Посчитай номера ячеек от нуля. Какой индекс у ключа?', 'Count the cell numbers from zero. What’s the key’s index?')

C.s7.hint3Line, C.s7.hint3 → как в Уроке 11 («Yonib turgan qatorni bosing.» / «Yonib turgan tuzatishni tanlang.»)
C.s7.right → [L3('Shu qator!', 'Она!', 'That line!'), L3("Ko'zingiz o'tkir ekan!", 'Зоркий глаз!', 'Sharp eyes!'), L3('Aynan shu!', 'Точно она!', 'That’s the one!')]
C.s7.ok → L3("Sumka yana joyida! Vergul o'z joyiga qaytdi, birinchi narsa indeks nol bilan olindi, eshik esa kalitni topdi.",
 'Инвентарь снова в строю! Запятая на месте, первая вещь берётся по индексу ноль, а дверь нашла ключ.',
 'The bag is back in order! The comma is back, the first thing is taken at index zero, and the door found the key.')
```

### S8 — «Своя сумка»
```
C.s8.eyebrow → L3("O'z sumkangiz", 'Своя сумка', 'Your own bag')
C.s8.ask → L3("Massiv yarating, birinchi va uchinchi narsani oling", 'Создай массив и достань первую и третью вещь', 'Create an array and take out the first and third things')
C.s8.cards → [L3('Sumka', 'Сумка', 'Bag'), L3("Cho'ntak", 'Карман', 'Pocket'), L3("Do'kon", 'Лавка', 'Shop')]     // bag, pocket, shop
C.s8.ph1 → L3('massiv', 'массив', 'array')
C.s8.ph2 → L3('element', 'элемент', 'element')
C.s8.ph3 → L3('element', 'элемент', 'element')
C.s8.say → L3("Mana, sumka endi sizniki! Tepada uning turini tanlang va ichiga o'z narsalaringizni soling, kamida uchta. Keyin birinchi va uchinchi narsani indeks bilan oling. Namuna yo'q, hammasini o'zingiz o'ylaysiz!",
 'Теперь сумка твоя! Выбери сверху, что это будет, и положи внутрь свои вещи, не меньше трёх. Потом достань первую и третью по индексу. Образца нет, всё придумываешь сам!',
 'Now the bag is yours! Pick what it is at the top and put your own things in it, at least three. Then take out the first and third things by index. No example this time: you think it all up yourself!')
C.s8.checklist[0] → L3("Massivda kamida uchta element, vergul bilan", 'В массиве не меньше трёх элементов через запятую', 'At least three elements in the array, with commas')
C.s8.checklist[1] → L3("«Birinchi:» qatorida birinchi element, indeks bilan olingan", 'В строке «Первая:» — первый элемент, взятый по индексу', 'The “First:” line shows the first element, taken by index')
C.s8.checklist[2] → L3("«Uchinchi:» qatorida uchinchi element, indeks bilan olingan", 'В строке «Третья:» — третий элемент, взятый по индексу', 'The “Third:” line shows the third element, taken by index')
C.s8.checklist[3] → L3("Konsolda qizil xabar ham, undefined ham yo'q", 'В консоли нет ни красной ошибки, ни undefined', 'No red error and no undefined in the console')
C.s8.msgs.empty1 → L3("Birinchi qatorga massiv yozing.", 'Впиши массив в первую строку.', 'Type an array into line one.')
C.s8.msgs.empty2 → L3("Ikkinchi qatordagi bo'sh joyga birinchi narsani oladigan kod yozing.", 'Впиши во вторую строку код, который достаёт первую вещь.', 'Type the code that takes out the first thing into line two.')
C.s8.msgs.empty3 → L3("Uchinchi qatordagi bo'sh joyga uchinchi narsani oladigan kod yozing.", 'Впиши в третью строку код, который достаёт третью вещь.', 'Type the code that takes out the third thing into line three.')
C.s8.msgs.cyr → CYR_JS (вне кавычек)
C.s8.msgs.round → L3("Massiv oddiy qavslarda emas, kvadrat qavslarda yoziladi.", 'Массив пишут не в круглых, а в квадратных скобках.', 'An array goes in square brackets, not round ones.')
C.s8.msgs.curly → L3("Massiv jingalak qavslarda emas, kvadrat qavslarda yoziladi.", 'Массив пишут не в фигурных, а в квадратных скобках.', 'An array goes in square brackets, not curly ones.')
C.s8.msgs.noBracket → L3("Massiv kvadrat qavs bilan boshlanadi.", 'Массив начинается с квадратной скобки.', 'An array starts with a square bracket.')
C.s8.msgs.noClose → L3("Massivni kvadrat qavs bilan yoping.", 'Закрой массив квадратной скобкой.', 'Close the array with a square bracket.')
C.s8.msgs.comma → L3("Narsalar o'rtasida vergul yo'q. Konsoldagi qizil xabar ham birinchi qatorni ko'rsatyapti.", 'Между вещами нет запятой. Красное сообщение в консоли тоже указывает на первую строку.', 'There’s no comma between the things. The red message in the console points to line one too.')
C.s8.msgs.syntax1 → L3("Konsolda qizil xabar chiqdi: JavaScript massivni tushunmadi. Shaklini tekshiring: kvadrat qavs, qo'shtirnoqdagi narsalar vergul bilan, yana kvadrat qavs.", 'В консоли красное сообщение: JavaScript не понял массив. Проверь вид: квадратная скобка, вещи в кавычках через запятую, снова квадратная скобка.', 'There’s a red message in the console: JavaScript didn’t understand the array. Check its shape: a square bracket, things in quotes with commas, another square bracket.')
C.s8.msgs.noQuote → L3("Qo'shtirnoqsiz narsa quti nomi bo'lib qoladi, bunday quti esa yo'q. Matnni qo'shtirnoqda yozing.", 'Вещь без кавычек — это имя коробки, а такой коробки нет. Текст пиши в кавычках.', 'A thing without quotes is a box name, and there’s no such box. Put text in quotes.')
C.s8.msgs.few → L3("Sumkada uchtadan kam narsa bor, indeksi ikki bo'lgan katak yo'q.", 'В сумке меньше трёх вещей — ячейки с индексом два нет.', 'There are fewer than three things in the bag, so there’s no cell with index two.')
C.s8.msgs.roundBr → L3("Oddiy qavslar funksiyani chaqiradi. Katak raqami kvadrat qavsda yoziladi.", 'Круглые скобки вызывают функцию. Номер ячейки пишут в квадратных скобках.', 'Round brackets call a function. The cell number goes in square brackets.')
C.s8.msgs.arrName → L3("Sumkaning nomi birinchi qatordagidek bo'ladi.", 'Сумку зовут так, как в первой строке.', 'The bag is called what it says on line one.')
C.s8.msgs.syntax → L3("Konsolda qizil xabar chiqdi: JavaScript pastdagi qatorni tushunmadi. Tekshiring: massiv nomi, keyin kvadrat qavsda son.", 'В консоли красное сообщение: JavaScript не понял нижнюю строку. Проверь: имя массива, потом число в квадратных скобках.', 'There’s a red message in the console: JavaScript didn’t understand a line below. Check: the array’s name, then a number in square brackets.')
C.s8.msgs.literal → L3("Bu qo'lda yozilgan matn. Narsani sumkadan indeks bilan oling.", 'Это текст, написанный руками. Достань вещь из сумки по индексу.', 'That’s text typed by hand. Take the thing out of the bag by its index.')
C.s8.msgs.wholeArr → L3("Bu qatorga butun sumka chiqdi. Massiv nomidan keyin kvadrat qavsda indeksni qo'shing.", 'В эту строку вышла вся сумка. Добавь после имени массива индекс в квадратных скобках.', 'The whole bag came out on that line. Add the index in square brackets after the array’s name.')
C.s8.msgs.edge → L3("Narsalardan biri undefined bo'lib chiqdi: bunday katak yo'q. Indekslar noldan boshlanadi.", 'Одна из вещей вышла undefined: такой ячейки нет. Индексы начинаются с нуля.', 'One of the things came out as undefined: there’s no such cell. Indexes start at zero.')
C.s8.msgs.fromOne1 → L3("Birinchi bo'lib boshqa narsa chiqdi. Esingizda bo'lsin: birinchi narsaning indeksi nol.", 'Первой вышла не первая вещь. Помни: у первой вещи индекс ноль.', 'The first line shows a different thing. Remember: the first thing has index zero.')
C.s8.msgs.fromOne3 → L3("Uchinchi bo'lib boshqa narsa chiqdi. Indekslar noldan boshlanadi: uchinchi narsaga boshidan ikki qadam.", 'Третьей вышла не третья вещь. Индексы начинаются с нуля: до третьей вещи два шага от начала.', 'The third line shows a different thing. Indexes start at zero: the third thing is two steps from the start.')
C.s8.msgs.hidden → L3("Boshqa narsalar solingan sumka bilan sinab ko'rdik: kerakli narsalar chiqmadi. Indekslarni tekshiring.", 'Мы проверили с сумкой, где другие вещи, — вышли не те. Проверь индексы.', 'We tried it with a bag of different things, and the wrong ones came out. Check the indexes.')
C.s8.msgs.other → L3("Konsolda boshqa narsa chiqdi. Uchala qatorni tekshiring: tepada massiv, pastda massiv nomi va kvadrat qavsda indeks.", 'В консоли вышло другое. Проверь все три строки: наверху массив, ниже — имя массива и индекс в квадратных скобках.', 'Something else came out. Check all three lines: the array at the top, and below it the array’s name with an index in square brackets.')
C.s8.hints[0] → L3("Oldin narsalarni kvadrat qavslar ichiga soling. Keyin birinchi va uchinchi narsani indeks bilan oling.", 'Сначала сложи вещи в квадратные скобки. Потом достань первую и третью по индексу.', 'First put the things inside square brackets. Then take out the first and third by index.')
C.s8.hints[1] → L3("Narsalar qo'shtirnoqda, vergul bilan yoziladi. Indeks boshidan necha qadam ekanini aytadi: birinchi narsaga nol qadam.", 'Вещи — в кавычках, через запятую. Индекс говорит, сколько шагов от начала: до первой вещи ноль шагов.', 'Things go in quotes, with commas. The index says how many steps from the start: the first thing is zero steps away.')
C.s8.hints[2] → L3("Namunaga qarang: cups massividan ikkinchi element olingan. O'zingiznikini tanlagan sumkangiz uchun yozing.", 'Посмотри на образец: из массива cups взят второй элемент. Свою напиши для выбранной сумки.', 'Look at the example: the second element is taken from the cups array. Write yours for the bag you picked.')
C.s8.example → L3('let cups = ["oq", "qizil", "sariq"];   ·   console.log("Ikkinchi: " + cups[1]);', 'let cups = ["белая", "красная", "жёлтая"];   ·   console.log("Вторая: " + cups[1]);', 'let cups = ["white", "red", "yellow"];   ·   console.log("Second: " + cups[1]);')
C.s8.ok → L3("Ana, sumkangiz tayyor! Birinchi va uchinchi narsani indeks bilan oldingiz.",
 'Вот и готова твоя сумка! Первая и третья вещь взяты по индексу.',
 'There, your bag is ready! You took out the first and third things by index.')
```

### E1 — итог
```
C.e1.eyebrow → L3('Xulosa', 'Итог', 'Summary')
C.e1.ask → L3('Massivlar va indekslar', 'Массивы и индексы', 'Arrays and indexes')
C.e1.roles.arr → L3("[ ] massiv: bitta qutida ko'p qiymat, vergul bilan", '[ ] массив: много значений в одной коробке, через запятую', '[ ] an array: many values in one box, with commas')
C.e1.roles.idx → L3("inv[0] indeks: katak raqami, noldan boshlanadi", 'inv[0] индекс: номер ячейки, счёт с нуля', 'inv[0] the index: the cell number, starting at zero')
C.e1.roles.val → L3("Element oddiy qiymat: qutida, matnda, shartda", 'Элемент — обычное значение: в коробке, в тексте, в условии', 'An element is an ordinary value: in a box, in text, in a condition')
C.e1.roles.edge → L3("Katak yo'q: undefined, qizil xabar yo'q", 'Ячейки нет — undefined, красной ошибки нет', 'No cell: undefined, no red error')
C.e1.say[k:'riddle'] → L3("Dars boshida men birinchi narsaning raqami bir, deb turib olgandim. Sanoqda yanglishibman! Indeks boshidan necha qadam ekanini aytadi. Birinchi narsa eng boshida turadi, uning indeksi nol.",
 'В начале урока я стоял на своём: у первой вещи номер один. Я просчитался! Индекс говорит, сколько шагов от начала. Первая вещь стоит в самом начале, её индекс ноль.',
 'At the start of the lesson I insisted the first thing was number one. I miscounted! The index says how many steps from the start. The first thing sits right at the start, so its index is zero.')
C.e1.say[k:'arr'] → L3("Massiv bitta quti, unda ko'p qiymat bor. Ular kvadrat qavslar ichida, vergul bilan yoziladi.",
 'Массив — одна коробка, в ней много значений. Их пишут в квадратных скобках через запятую.',
 'An array is one box holding many values. They’re written inside square brackets, with commas.')
C.e1.say[k:'idx'] → L3("Narsa katak raqami bilan olinadi, bu raqam indeks bo'ladi. Indekslar noldan boshlanadi.",
 'Вещь берут по номеру ячейки, этот номер — индекс. Индексы начинаются с нуля.',
 'You take a thing by its cell number, and that number is the index. Indexes start at zero.')
C.e1.say[k:'val'] → L3("Olingan element oddiy qiymat: uni qutiga solsa ham, matnga yopishtirsa ham, shartda solishtirsa ham bo'ladi.",
 'Взятый элемент — обычное значение: его можно положить в коробку, склеить с текстом или сравнить в условии.',
 'An element you take out is an ordinary value: you can put it in a box, join it to text or compare it in a condition.')
C.e1.say[k:'edge'] → L3("Massivda yo'q katakni so'rasangiz, undefined chiqadi, qizil xabar esa chiqmaydi. Shuning uchun narsa topilmasa, indeksni tekshiring.",
 'Спросишь ячейку, которой в массиве нет, — выйдет undefined, а красной ошибки не будет. Поэтому, если вещь не нашлась, проверь индекс.',
 'Ask for a cell that isn’t in the array and you get undefined, with no red error. So if a thing isn’t found, check the index.')
C.e1.say[k:'own'] → L3("Mana, sizning sumkangiz: narsalar bitta qutida, har birini raqami bilan olasiz.",
 'А вот твоя сумка: вещи в одной коробке, и каждую ты достаёшь по номеру.',
 'And here’s your bag: the things are in one box, and you take each one out by its number.')
C.e1.say[k:null] → L3("Barakalla! Hozir sumkada uchta narsa bor, oxirgisini topish oson. Narsalar yigirmata bo'lsa-chi? Yoki o'yin davomida sumka o'zgarib tursa? Unda nechta narsa borligini va oxirgisi qaysi ekanini qanday bilamiz? Buni keyingi darsda ochamiz!",
 'Ура! Сейчас в сумке три вещи, и последнюю найти легко. А если их будет двадцать? Или сумка будет меняться по ходу игры? Как тогда узнать, сколько в ней вещей и какая последняя? Это откроем на следующем уроке!',
 'Hooray! Right now there are three things in the bag, so the last one is easy to find. What if there were twenty? Or the bag kept changing during the game? How would we know how many things are in it and which one is last? We’ll find out next lesson!')
```
`UI.nextLesson` + `UI.next` = «length va oxirgi element» — печатно. В голосе слова `length` нет.

## 4. Правки, которые меняют механику (на подтверждение методисту)

**A. Подпись типа массива — `UI.arrType` L3('massiv', 'массив', 'array'), а не «array» на всех языках.**
- `JE_UI.arrType` урок задаёт через `Object.assign(JE_UI, …)`, движок не меняется.
- Почему: подписи string / number / boolean — значения `typeof`, а у массива `typeof` — `object`. Английское «array» на uz и ru-экране было бы единственным словом, которого ученик не слышит в речи. Подпись параметра в Уроке 14 тоже на языке урока («parametr»).

**B. Вещи в RU и EN-текстах — `OUT`-слова своего языка** (раздел 2, п. 1). Это не механика, а данные: исполнителю нельзя копировать узбекские вещи из черновика в RU и EN. Близнецы S3, кусочки S6, образцы `example` — тоже из `OUT` своего языка.

**C. S6: новый ключ `C.s6.hintLit`** «Yonib turgan bo'lakchani bosing.» — подсветка нужного кусочка на четвёртом промахе. В Уроках 13–14 так же, только там «kartochka».

**D. S3: свой массив `C.s3.right`** — новая тройка похвал, не та, что в Уроках 14–15.

**E. S4: `rounds[1].say`** — вступление ко второму раунду (новая ситуация: «взять в руку», всё значение пишет ученик). Подсказки, образцы и сообщения S4 — по раундам (`rounds[i].hints`, `rounds[i].example`, `rounds[i].msgs`), как в S2 Урока 15. `CYR_JS` — общий `C.s4.msgs.cyr`.

**F. Ключи `ph`:** `C.s4.rounds[0].ph` «son», `C.s4.rounds[1].ph` «kod», `C.s8.ph1` «massiv», `C.s8.ph2` / `ph3` «element».

**G. S8: подписи карточек `C.s8.cards`** — «Sumka» / «Cho'ntak» / «Do'kon» (ru «Сумка» / «Карман» / «Лавка», en “Bag” / “Pocket” / “Shop”). Имена массивов `bag`, `pocket`, `shop` — как у методиста.

**H. Вступительные `say` у показов S2 и S5** (в черновике их нет), как в показах Уроков 13–15: остановки и их число не меняются. `C.s6.say` — тоже новый, он предупреждает о лишних кусочках.

**I. Проверить исполнителю по всему уроку:**
- у индекса нигде нет порядковых слов: «birinchi indeks», «ikkinchi indeks», «nolinchi katak», «N-katak»;
- обороты «bir raqamli / uch raqamli katak» (= «однозначный / трёхзначный») не встречаются;
- аффикс не клеится к коду и к `undefined`: «inv massividan», «hand qutisiga», «undefined chiqdi»;
- строки консоли в речи — словами, числа R3 S3 («ellik», «yigirma», «yuz») — словами;
- `[ ]` в речи — «kvadrat qavslar», `()` — «oddiy qavslar» (RU «круглые»), `{}` — «jingalak qavslar»;
- слово ученика не звучит ни в одном ключе S8.
