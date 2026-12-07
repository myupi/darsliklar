Агент: методист · Область: Урок 31 JS «Простая проверка формы» (`lessons/javascript/17q2-formy.jsx`, в `_course.js` n: 17, часть k: 2, тема «простая проверка»), черновик · Итог: passed — черновик готов, нужны тексты редактора. Файлы не менял.
Запуск: 07.12.2026 · Версия: черновик v1, до текстов редактора

**На что опирается черновик:**
- **Окончательные решения:**
  - `urok-30/03`:
    - п. 4.5 — что Урок 31 может считать известным, что не учили, подача; ключи ссылкой «годятся / не годятся»; мост E1 дословно;
    - п. 5 — движок формы: `submit`, Enter, перезагрузка, шаги `tap` / `press` / `enter`, таблица, «Hodisalar»;
    - п. 3 — порядок причин S8 Урока 30; это основа порядка S7 здесь;
  - `urok-30/02`, раздел 3 — `OUT`, страница «Turnir», `UI.*`;
  - `urok-29/03`, `urok-28/03`:
    - поле, `value`, пустое поле — `""` (Урок 28, S4: `=== ""` даёт true; карточка «Laqab» S8 — условие о пустом поле);
    - `erase`, таблица, `JE_UI.valueLine`;
  - `urok-17/02–03` — `length` у массива: в речи «length», смысл — «elementlar soni»; без скобок, «это не функция»;
  - `urok-12/02–03` — «va» belgisi / «yoki» belgisi; `>=` — «kamida», `<=` — «ko'pi bilan»; `gtEq`;
  - `urok-11` — `else if`, правило «первое true выигрывает»;
  - `urok-19` — `signGap`;
  - `urok-25/03` — решение G.
- **Курс HTML:** `form`, `input`, `select`, `option`, `button`. `required` и `type="email"` не проходили.

**Номера уроков** — сквозные:
- Урок 11 — `else if`;
- Урок 12 — `&&`, `||`;
- Урок 17 — `length` у массива;
- Урок 28 — `value`, `""`;
- Урок 29 — `value` списка;
- Урок 30 — `submit`, `event.preventDefault()`;
- **Урок 31** — этот;
- Урок 32 — «Создаём элементы: createElement и append».

**Языки и устройства:** uz / ru / en; в приоритете телефон 360×640, затем телефон с открытой клавиатурой. Клавиатура бывает двух видов:
- в поле кода (S4, S7);
- в поле на странице — свободная отправка после проверок, `UI.trySend`.

## 1. Паспорт

**Что ученик уже знает:**
- **анкета (Урок 30):**
  - `form.addEventListener("submit", f)`;
  - `event` — первый параметр;
  - `event.preventDefault()` в начале функции — страница не открывается заново;
  - данные — `value` поля внутри функции, у анкеты `value` нет;
  - очистка — `value = ""`;
- **поле (Урок 28):**
  - пустое поле — `""`, `=== ""` даёт true;
  - строка вне функции читает поле один раз, при запуске;
- **список (Урок 29):** `value` выбранного пункта;
- **условия:**
  - `if` / `else`, `else if` — первое true выигрывает, остальные «so'ralmadi»;
  - `===`, `<`, `>`, `<=`, `>=`;
  - `&&`, `||`;
- **`length` у массива (Урок 17)** — число элементов, без скобок.

**Чего не знает:**
- **вводим здесь:** `length` у текста — число знаков (букв, цифр и пробелов) в нём. Это одна новая вещь урока, по аналогии с Уроком 17;
- **не вводим:**
  - `required`, `type="email"`, `invalid` — на страницах их нет, движок честный;
  - `FormData`, `form.elements`, `name`, `event.target`, `reset()`;
  - **`trim()`** — решение в п. 7: засчитывается по результату, но не вводится, в сериях нет поля из одних пробелов;
  - `return` для раннего выхода — засчитывается по результату, не вводится.

**Цели — после урока ученик сможет:**
1. **Проверить анкету в момент отправки:** в функции `submit` после `event.preventDefault()` поставить `if`. Объясняет:
   - если поле не подходит, на странице появляется своё сообщение, и анкета не принимается;
   - написанное остаётся в поле, чтобы его исправили.
2. **Узнать, сколько знаков в поле:** `nameInp.value.length`. Объясняет:
   - у текста, как у массива, есть `length` без скобок;
   - пробел тоже считается;
   - у пустого поля — 0;
   - у самого поля (`nameInp.length`) `length` нет.
3. **Отбросить короткое имя:** `nameInp.value.length < 2`. Объясняет:
   - это условие ловит и пустое поле, потому что 0 меньше 2;
   - направление знака и граница: «хотя бы 2» — значит, 2 подходит.
4. **Собрать несколько проверок со своими сообщениями** (`else if`). Объясняет:
   - пустое поле проверяется первым: оно ещё и короткое;
   - `preventDefault` стоит первой строкой, а не в одной ветке;
   - поле очищается только у принятой анкеты.
5. **Найти и починить:**
   - `nameInp.length` — короткое имя проходит;
   - чтение поля вне функции — отказ всем;
   - `=` вместо `===` — имя стирается.

**Затруднения → где в уроке:**
- **«Проверка числа букв не заметит пустую анкету»** (загадка) → H2 → разгадка в S2 R1 (+ близнец: один пробел) → S3 → S4 R2 (принимается и `length < 2`) → E2.
- **`length` у текста, без скобок** → S1 → S4 R1 (`callLen`, `nearLen`) → S5, место 2 → S6 R1.
- **`length` у самого поля** → S4 R1 → S5 (`textInp.length`) → S6 R1 → S7 `noLen31`.
- **`preventDefault` только в одной ветке** → S2 R2 → S7 `preventLate`.
- **Порядок проверок** → S2 R3 → S3 → S4 R3 → S7 `orderEmpty`.
- **Граница и направление** → S1, запуск 2 → S4 R3 (`edge`, `dir`) → S7 (`edge31`, `dir31`).
- **`=` в условии** → S4 R2 (`assign`) → S6 R3 → S7 `assignIf`.
- **Чтение при запуске** → S6 R2.
- **Очистка только у принятой** → S3 → S5, место 3 → S7 (`clearBad`, `noClear31`).
- **`||` для двух граф** → S7, карточка «Buyurtma» (`andOr`).

**Ситуация и роль:**
- Мост Урока 30 спросил: пустая анкета даёт «Rahmat» без имени, а имя может быть из одной буквы — как не принять такую анкету?
- Турнир «Kodi Run» принимает записи. Ученик — программист игры: решает, какую анкету принять, а какую вернуть с подсказкой.
- Коди уверен: «Проверка, которая считает буквы, пустую анкету не заметит — там нечего считать. Для пустой нужна отдельная проверка, всегда».

**Финал (payload):**
- своя проверка S7 — карточка и код (текстом, в голос не идёт);
- напечатанное на странице нигде не сохраняется;
- по каждому заданию — сам / с помощью / не сделал.

## 2. Дуга (9 экранов)

| Экран | Тип | Что |
|---|---|---|
| H2 | HOOK | угадай, что будет на странице: проверка Коди ловит пустую анкету, а игрок пишет одну букву (`h2Guess` + курсор); загадка |
| S1 | показ | сколько знаков в тексте: `nameInp.value.length` (консоль: 3, 1, 8 — пробел считается); условие `length < 2` (2 запуска, курсор) |
| S2 | повторение | «Что будет на странице?» — мини-страницы, 3 раунда + близнецы; разгадка в R1 (пустое поле → 0 → поймано) |
| S3 | показ | полная проверка: пустое → своё сообщение, короткое → своё, хорошее → «Rahmat» и очистка; при отказе поле не трогаем (1 запуск, 3 отправки) |
| S4 | сам | Fill, 3 раунда: свойство `length`, условие пустого поля, знак и число границы |
| S5 | закрепление | чат «Kodiga xabar»: пустое не отправляется, длинное тоже; собери (сборка, 3 места, скрытая серия) |
| S6 | перенос | найди и почини (FixLine, 3 раунда: короткое проходит; отказ всем; имя стирается) |
| S7 | самостоятельно | своя проверка по карточке («Laqab» / «Buyurtma» / «Fikr»), без образца, видимые условия «готово», скрытая серия |
| E2 | итог | «Keyingi dars: <Урок 32>», мост к созданию элементов |

- **Тройки:**
  - «`length` у текста»: S1 → S2 R1 → S4 R1 → S5, место 2 → S6 R1; перенос — S7 «Laqab», «Fikr»;
  - «проверка в `submit`»: H2 → S2 R2 → S3 → S4 R2 → S5, место 1 → S6 R2–R3; перенос — S7;
  - «порядок и граница»: S2 R3 → S3 → S4 R3 → S5 (верхняя граница) → S7.
- **Типы заданий:** угадайка (H2) → выбор мини-страницы (S2) → Fill (S4) → сборка (S5) → Debug & Fix (S6) → своя работа (S7). Соседние задания одного типа не повторяются.
- **Разгадка** — в S2 R1, на третьем экране из девяти; ученик предсказывает, отправка показывает правду (как в Уроках 28–30).

## 3. Карточки экранов

### Общее для всех экранов

**Раскладка** — как в Уроке 30:
- вкладки `index.html` · `style.css` · `script.js`;
- Chrome со страницей;
- DevTools: Elements · Konsol · Hodisalar;
- «Память»;
- «Hisob»;
- таблица `UI.pickTable` после серии.

**Страница «Turnir»** — из Урока 30 без изменений:
- `OUT.tourTitle`;
- `form#reg` с `input#name` (`OUT.namePh`), `label` + `select#level`, кнопка `#send` (`OUT.send`);
- `p#msg` (`OUT.regStart`) — вне формы.

Списка на экранах этого урока нет, кроме S7 «Buyurtma». Если ради высоты 360×640 нужна страница без списка, решит исполнитель. Тексты, которые проверяются, его не касаются.

**Новое на экране:**
- **«Hisob»** читает длину по шагам: `nameInp.value.length → "Ali".length → 3`, затем условие `3 < 2 → false`.
- **Метки веток.** Строки `if` / `else if` внутри вызванной функции получают метку true / false на каждой отправке (выполнение с ветками — Урок 9). Невыполненная ветка гаснет; непроверенное условие получает метку `UI.unchecked` («so'ralmadi»). При следующей отправке метки обновляются.
- **Сообщения страницы** (`OUT`, новые):
  - `needName` «Ismingizni yozing»;
  - `tooShort` «Ism juda qisqa»;
  - `min2` «Ism kamida 2 harf bo'lsin».

  Слова — от редактора, вопрос 2.

**Кто действует:**
- **H2 и показы:** курсор `tools/mysh` — нажимает поле, печатает, стирает, нажимает «Yuborish», жмёт Enter.
- **Задания:** после проверки урок сам делает серию. Шаги и правила — 30/03 п. 5.6.
- **Таблица:** «что сделали» · `UI.expected` · `UI.got`; вторая строка первой ячейки — `value: "…"`.
- **После проверок** анкета живая: печатно `UI.trySend`, не оценивается.

**Строки серий** — из `OUT` своего языка:
- `OUT.ali` («Ali» / «Аня» / «Amy», 3 буквы во всех языках);
- `OUT.oneA` («A» / «А» / «A») + `OUT.li` («li» / «ня» / «my»), вместе — то же имя;
- `OUT.title` «Kodi Run» (8 знаков с пробелом);
- `OUT.madina`;
- `OUT.short2` — имя из двух букв (вопрос 3).

**Голос:**
- напечатанное учеником не звучит никогда;
- символов `+ = < > / { } ( ) ;` и квадратных скобок в звучащих строках нет;
- `length`, `value`, `preventDefault`, `submit` — как написаны;
- «меньше двух» — словами;
- сообщения страницы с цифрой («…2 harf…») в речи пересказываются, не цитируются.

**Сброс** — от файла, при входе и при каждом запуске.

**Раунды:** `lad.clear()`, `zwOdd`.

**Поля:**
- успех — **по результату серии** и проверяется до причин;
- `v` — после trim, «;» в конце срезается, «умные» кавычки — как обычные;
- `CYR_JS` — кириллица вне кавычек;
- ранняя SyntaxError, «Cannot access … before initialization» и другая ошибка выполнения → `other`;
- ни одна причина не повторяет ввод.

### H2 · HOOK «Одна буква» (`h2Guess({ trace: true, calc: true, name: 'H2', key: 'h2' })` + курсор + `askDone`; варианты — мини-страницы)

**Код** (страница «Turnir»):
```
let form = document.querySelector("#reg");
let nameInp = document.querySelector("#name");
let msg = document.querySelector("#msg");
function send(event) {
  event.preventDefault();
  if (nameInp.value === "") {
    msg.textContent = "Ismingizni yozing";
  } else {
    msg.textContent = "Rahmat, " + nameInp.value + "!";
  }
}
form.addEventListener("submit", send);
```

**Варианты** (текст `#msg` в мини-странице):

| № | Вариант | Ключ |
|---|---|---|
| 0 | `OUT.needName` | `caught` |
| 1 | `OUT.thanksPre` + `OUT.oneA` + «!» | **верный, a = 1** |
| 2 | `OUT.regStart` (не изменилось) | `none` |
| 3 | `OUT.redErr` | `error` |

**Ход:**
1. `say[0]`, выбор.
2. `right` или `wrong`.
3. Запуск по строкам: метка `submit` у формы, статус «· sahifa kutyapti».
4. Курсор: нажимает поле, сразу «Yuborish» → `OUT.needName`, метка true у строки 6.
5. Курсор: нажимает поле, печатает `OUT.oneA`, «Yuborish» → «Rahmat, A!», метка false. «Hisob» `nameInp.value === "" → "A" === "" → false`.
6. `say[1]`, `askDone`.

**Реплики (намётки; первая фраза `say[0]` — дословно вопрос моста Урока 30):**
- `say[0]`:
  - uz «O'yinchi hech narsa yozmay, darrov «Yuborish» tugmasini bossa-chi? Shu savol bilan o'tgan darsni tugatgandik. Men tekshiruv qo'shdim: maydon bo'sh bo'lsa, sahifada «Ismingizni yozing» chiqadi. Endi o'yinchi bitta harf yozib, anketani yuboradi. Sahifada nima chiqadi? Taxmin qiling!»
  - ru «А если игрок ничего не написал и сразу нажал «Отправить»? Этим вопросом закончился прошлый урок. Я добавил проверку: если поле пустое, на странице будет «Напиши имя». А теперь игрок пишет одну букву и отправляет анкету. Что появится на странице? Угадай!»
  - en “But what if a player types nothing and taps Send right away? That’s how the last lesson ended. I added a check: if the field is empty, the page says “Type your name”. Now the player types one letter and sends the form. What will the page show? Guess!”
- `right`: uz «To'g'ri: «Rahmat, A!»» · ru «Верно: «Спасибо, А!»» · en “Right: “Thanks, A!””.
- `wrong`: uz «Sahifada «Rahmat, A!» chiqdi: bitta harf bo'sh matn emas.» · ru «На странице «Спасибо, А!»: одна буква — это не пустой текст.» · en “The page shows “Thanks, A!”: one letter isn’t empty text.”
- `say[1]` (неверная догадка Коди):
  - uz «Bo'sh anketani tekshiruv ushladi. Bitta harf esa o'tib ketdi: tekshiruv faqat bo'sh maydonni ko'radi. Demak, harflarni sanash kerak. Lekin bo'sh maydonda sanaydigan harf yo'q-ku! Harflarni sanaydigan tekshiruv bo'sh anketani sezmaydi. Shuning uchun bo'sh anketaga har doim alohida tekshiruv yozaman. Boshqa yo'li yo'q!»
  - ru «Пустую анкету проверка поймала. А одна буква проскочила: проверка видит только пустое поле. Значит, буквы надо считать. Но в пустом поле считать нечего! Проверка, которая считает буквы, пустую анкету не заметит. Поэтому для пустой анкеты я всегда пишу отдельную проверку. По-другому никак!»
  - en “The check caught the empty form. But one letter slipped through: the check only sees an empty field. So we need to count letters. But an empty field has nothing to count! A check that counts letters won’t notice an empty form. So for an empty form I always write a separate check. No other way!”
- `askDone`: uz «Topishmoq: harflarni sanaydigan tekshiruv bo'sh anketani o'tkazib yuboradimi?» · ru «Загадка: проверка, которая считает буквы, пропустит пустую анкету?» · en “Riddle: will a check that counts letters let an empty form through?”

**Почему тексты не врут:**
- варианты фиксированы;
- у «A» правда `"A" === ""` → false;
- в голосе нет ни `length`, ни числа 0 — загадка не раскрыта;
- оба случая моста (пустое и одна буква) показаны на странице.

**Журнал:** `hook-guess` (не оценка).

### S1 · SHOW «Сколько знаков в тексте» (RunShow + курсор, 2 запуска, `useShowHelp` → `C.s1.help`)

`say` (смысл): «Чтобы поймать короткое имя, надо узнать, сколько в нём букв. Следи за консолью и «Hisob».»

**Запуск 1:**
```
let form = document.querySelector("#reg");
let nameInp = document.querySelector("#name");
function count(event) {
  event.preventDefault();
  console.log(nameInp.value.length);
}
form.addEventListener("submit", count);
```

Курсор:
1. `tap`, `OUT.ali`, `press` → `3`;
2. стереть до пустого, `OUT.oneA`, `enter` → `1`;
3. стереть, `OUT.title`, `enter` → `8`.

Пустое поле курсор **не отправляет**: иначе загадка раскроется до S2.

**Запуск 2:**
```
let form = document.querySelector("#reg");
let nameInp = document.querySelector("#name");
let msg = document.querySelector("#msg");
function send(event) {
  event.preventDefault();
  if (nameInp.value.length < 2) {
    msg.textContent = "Ism kamida 2 harf bo'lsin";
  } else {
    msg.textContent = "Rahmat, " + nameInp.value + "!";
  }
}
form.addEventListener("submit", send);
```

Курсор:
1. `tap`, `OUT.oneA`, `press` → `OUT.min2`, «A» в поле осталось, метка true;
2. `tap`, `OUT.li`, `enter` → «Rahmat, Ali!», метка false.

**Остановки и речь (намётки):**

| Запуск | Остановка | Реплика | uz / ru / en |
|---|---|---|---|
| 1 | после `3` | `steps[0]` | uz «Massivda length narsalar soni edi. Matnda ham length bor, ya'ni harflar soni. nameInp.value maydondagi matnni beradi, keyin nuqta va length yoziladi. Ali ismida uchta harf, konsolda uch.» · ru «У массива length — сколько в нём вещей. У текста тоже есть length — сколько в нём букв. nameInp.value — текст из поля, дальше точка и length. В имени Аня три буквы — в консоли три.» · en “For an array, length was how many things it has. Text has a length too: how many letters it has. nameInp.value gives the text in the field, then a dot and length. Amy has three letters, so the console shows three.” |
| 1 | после `1` | `steps[1]` | uz «Bitta harf, bir. Qavs kerak emas: length buyruq emas, matn o'zi biladigan son.» · ru «Одна буква — один. Скобки не нужны: length — не команда, а число, которое текст знает о себе.» · en “One letter, one. No brackets: length isn’t a command, it’s a number the text knows about itself.” |
| 1 | после `8` | `steps[2]` | uz «Kodi Run, sakkiz: yetti harf va o'rtadagi probel. Probel ham sanaladi.» · ru «Kodi Run — восемь: семь букв и пробел посередине. Пробел тоже считается.» · en “Kodi Run is eight: seven letters and the space in the middle. The space counts too.” |
| 2 | после `OUT.min2` | `steps[3]` | uz «Endi harflar sonini shartga qo'yamiz: ikkidan kichik bo'lsa, anketa qabul qilinmaydi. Bitta harf ikkidan kichik, shart true. Sahifada ogohlantirish chiqdi, harf esa maydonda qoldi.» · ru «Теперь число букв — в условие: меньше двух — анкету не принимаем. Одна буква меньше двух, условие true. На странице предупреждение, а буква осталась в поле.» · en “Now the number of letters goes into the condition: fewer than two, and we don’t accept the form. One letter is fewer than two, so the condition is true. The page shows a warning, and the letter stays in the field.” |
| 2 | после «Rahmat» | `steps[4]` | uz «O'yinchi ismini to'ldirib, yana yubordi. Endi uchta harf, shart false: anketa qabul qilindi.» · ru «Игрок дописал имя и отправил снова. Теперь три буквы, условие false — анкета принята.» · en “The player finished the name and sent it again. Now it’s three letters, the condition is false, and the form is accepted.” |

«ya'ni» — только здесь, в `steps[0]` («harflar soni»).

**Помощь 1-2-3:**
1. «Смотри в консоль и «Hisob»: какое число выходит для каждого имени?»
2. «Текст из поля, точка, length — сколько в нём знаков, пробел тоже. Скобки не нужны.»
3. «В жизни: в анкете «не больше 10 букв» человек считает буквы глазами. Здесь их считает сам текст.»

**Почему тексты не врут:**
- `"Kodi Run".length` правда 8;
- у «A» — 1;
- `length` у строки — свойство: со скобками была бы TypeError;
- «буква осталась в поле» — код поле не трогает.

**Журнал:** нет.

### S2 · PREDICT «Что будет на странице?» (мини-страницы + `useTwins`; разгадка в R1)

**Варианты** — мини-страницы с текстом `#msg` (и, где важно, с тем, что в поле). В R2 — мини-полосы «сразу → через миг» (`UI.now` → `UI.later`, Урок 30).

**Ход:** выбор → запуск → серия раунда → реакция.

**Основа** (строки 1–3) — как в S1, запуск 2.

| Раунд | Функция | Серия | Верно | Неверные → ключ |
|---|---|---|---|---|
| R1 | S1, запуск 2 (одно условие `length < 2`, `OUT.min2`) | `tap`, `press` (пусто) | 1 `OUT.min2` | 0 «Rahmat, !» → `kodi` · 2 `OUT.redErr` → `err` · 3 `OUT.regStart` → `none` |
| близнец R1 | то же | `tap`, пробел, `press` | 2 `OUT.min2` | 0 «Rahmat,  !» · 1 `OUT.regStart` · 3 `OUT.redErr` |
| R2 | `if (nameInp.value === "") { msg.textContent = OUT.needName; } else { event.preventDefault(); msg.textContent = "Rahmat, " + nameInp.value + "!"; }` | `tap`, `press` (пусто) | 2 `OUT.needName` → `OUT.regStart` (мелькнуло, ↻) | 0 `OUT.needName` осталось → `stays` · 1 «Rahmat, !» → `thanks` · 3 `OUT.redErr` → `err2` |
| близнец R2 | то же | `tap`, `OUT.ali`, `press` | 0 «Rahmat, Ali!» осталось | 1 мелькнуло → ↻ · 2 `OUT.needName` · 3 `OUT.redErr` |
| R3 | `if (nameInp.value.length < 2) { … OUT.tooShort } else if (nameInp.value === "") { … OUT.needName } else { … Rahmat }` | `tap`, `press` (пусто) | 1 `OUT.tooShort` | 0 `OUT.needName` → `second` · 2 сначала одно, потом другое → `both` · 3 «Rahmat, !» → `thanks3` |
| близнец R3 | порядок исправлен: `=== ""` сверху | `tap`, `press` (пусто) | 3 `OUT.needName` | 0 `OUT.tooShort` · 1 оба · 2 «Rahmat, !» |

**Смысл реакций:**
- `kodi`: «Анкету не приняли — а я думал, проскочит. Посмотри в «Hisob»: какое число у пустого поля?»
- `err`: «Красного нет: у пустого текста length тоже есть.»
- `none`: «Функция вызвалась — в журнале submit и вызов send. Условие сработало.»
- `stays`: «Предупреждение было лишь миг: в этой ветке preventDefault нет — страница открылась заново.»
- `thanks`: «Пустое поле попало в первую ветку — до «Rahmat» дело не дошло.»
- `err2`: «Красного нет: просто в этой ветке нет отмены.»
- `second`: «Первое условие уже true — до второго очередь не дошла: «so'ralmadi».»
- `both`: «Выполняется только одна ветка — первая, где условие true.»
- `thanks3`: «Пустое поле короче двух — первое условие true.»

**Близнецы:** при промахе — `twinNo` («Смотри на «Hisob» и окно страницы»), затем `twin.why`:
- R1: «Пробел — тоже знак: length один, меньше двух. Пустым такое поле не назовёшь, но и имени в нём нет.»
- R2: «С именем код идёт в else — там preventDefault, страница на месте.»
- R3: «Теперь пустое проверяется первым — и получает своё сообщение.»

**После R1** при любом ответе звучит `C.s2.riddle`. «Hisob» подсвечивает `nameInp.value.length → "".length → 0` и `0 < 2 → true`.
- uz «Mana, qayerda adashgan ekanman! Bo'sh maydonda ham harflar soni bor, u nol. Nol ikkidan kichik, shart true bo'ldi, bo'sh anketa ham ushlandi. Bitta tekshiruv ikkalasini ham ushlaydi: bo'sh maydonni ham, bitta harfni ham. Ikkita tekshiruv faqat har biriga o'z xabari kerak bo'lganda yoziladi.»
- ru «Вот где я ошибся! У пустого поля тоже есть число букв — ноль. Ноль меньше двух, условие true — и пустая анкета поймана. Одна проверка ловит и пустое поле, и одну букву. Две проверки пишут, только когда каждому случаю нужно своё сообщение.»
- en “That’s where I went wrong! An empty field has a number of letters too: zero. Zero is less than two, the condition is true, and the empty form is caught. One check catches both the empty field and a single letter. You write two checks only when each case needs its own message.”

**`why`:**
- R2: «Отмена — первая строка функции, для любой анкеты: и принятой, и непринятой. Иначе непринятая открывает страницу заново, и предупреждение пропадает.»
- R3: «Выигрывает первое условие, которое true. Пустое поле — ещё и короткое, поэтому, если ему нужно своё сообщение, его проверяют выше.»

После R3 — `C.s2.ok`.

**Почему тексты не врут:**
- `"".length` правда 0, `" ".length` — 1;
- в R2 на пустом поле `preventDefault` правда не выполняется — Chrome отправляет форму;
- в R3 `0 < 2` правда true, второе условие не проверяется;
- варианты фиксированы.

**Журнал:** `predict-check`: `rounds`, `twins`, `twinMisses`, `riddleAnswer`.

### S3 · SHOW «Проверка целиком» (RunShow + курсор, 1 запуск, 3 отправки, `useShowHelp` → `C.s3.help`)

**Код** (13 строк):
```
let form = document.querySelector("#reg");
let nameInp = document.querySelector("#name");
let msg = document.querySelector("#msg");
function send(event) {
  event.preventDefault();
  if (nameInp.value === "") {
    msg.textContent = "Ismingizni yozing";
  } else if (nameInp.value.length < 2) {
    msg.textContent = "Ism juda qisqa";
  } else {
    msg.textContent = "Rahmat, " + nameInp.value + "!";
    nameInp.value = "";
  }
}
form.addEventListener("submit", send);
```

**Ход** (курсор):
1. `tap`, `press` (пусто) → `OUT.needName`; строка 6 true, строка 8 «so'ralmadi».
2. `tap`, `OUT.oneA`, `press` → `OUT.tooShort`, «A» в поле.
3. `tap`, `OUT.li`, `enter` → «Rahmat, Ali!», поле пустое, «Hisob» `input#name.value ← ""`.

**Остановки и речь (намётки):**

| Остановка | Реплика | uz / ru / en |
|---|---|---|
| после запуска | `steps[0]` | uz «preventDefault eng tepada: anketa qabul qilinsa ham, qilinmasa ham sahifa joyida qoladi. Undan keyin uchta yo'l: bo'sh, qisqa yoki yaxshi.» · ru «preventDefault — в самом начале: примут анкету или нет, страница останется на месте. Дальше три пути: пусто, коротко или хорошо.» · en “preventDefault comes first: whether the form is accepted or not, the page stays put. Then there are three paths: empty, short or good.” |
| после пустой | `steps[1]` | uz «Bo'sh anketa birinchi shartga tushdi va o'z xabarini oldi. Qolgan shartlar so'ralmadi.» · ru «Пустая анкета попала в первое условие и получила своё сообщение. Остальные условия не спрашивались.» · en “The empty form hit the first condition and got its own message. The other conditions weren’t asked.” |
| после «A» | `steps[2]` | uz «Bitta harf bo'sh emas, birinchi shart false. Ikkinchisi true: ism juda qisqa. Yozilgan harf maydonda qoldi, o'yinchi tuzatib oladi.» · ru «Одна буква — не пусто, первое условие false. Второе true: имя слишком короткое. Буква осталась в поле — игрок её исправит.» · en “One letter isn’t empty, so the first condition is false. The second is true: the name is too short. The letter stays in the field so the player can fix it.” |
| после «Rahmat» | `steps[3]` | uz «Ikkala shart false, anketa qabul qilindi. Rahmat aytdik va maydonni tozaladik, keyingi o'yinchi yozsin. Qabul qilmasak, maydonni tozalamaymiz. Qabul qilsak, tozalaymiz.» · ru «Оба условия false — анкета принята. Сказали «Спасибо» и очистили поле для следующего игрока. Не приняли — поле не трогаем, приняли — очищаем.» · en “Both conditions are false, so the form is accepted. We said thanks and cleared the field for the next player. If we don’t accept it, we leave the field alone; if we accept it, we clear it.” |

**Помощь 1-2-3:**
1. «Смотри на метки у условий: какое true на каждой отправке?»
2. «Отмена — первой строкой. Пустое — выше короткого. Очищаем поле только у принятой анкеты.»
3. «В жизни: охранник на входе сначала смотрит, есть ли билет вообще, потом — тот ли он. Нет билета — «покажите билет», а не «не тот билет».»

**Журнал:** нет.

### S4 · LEVEL-1 «Турнир проверяет анкету» (Fill, GapTask, 3 раунда; проверка — запуск и серия)

`say` (смысл): «Теперь ты! Научи турнир не принимать пустые и короткие имена.»

#### R1 — свойство
Код — S1, запуск 2; строка 6: `  if (nameInp.value.¤ < 2) {`.
- `ask`: «Впиши, что даёт число букв в тексте поля». `goal`: «Kerak: «A» — ogohlantirish, «Ali» — «Rahmat, Ali!»».
- **Серия видимая:** `tap`, `OUT.oneA`, `press` → `OUT.min2`; `tap`, `OUT.li`, `enter` → «Rahmat, Ali!».
- **Серия скрытая** (новый запуск): `tap`, `press` (пусто) → `OUT.min2`; `tap`, `OUT.madina`, `enter` → «Rahmat, Madina!».
- **Успех:** по результату обеих серий. Засчитываются `length` и `trim().length`.
- **Причины по порядку:**
  1. `empty`;
  2. `CYR_JS`;
  3. `dotTwice31` — `v` начинается с «.»: «Точка уже стоит. Сюда — только имя свойства»;
  4. `valueTwice` — `v` без учёта регистра начинается с `value`: «value уже в строке — это текст из поля. После точки спрашивают, сколько в нём знаков»;
  5. `wholeLen` — в `v` есть пробел, `<`, `>`, `=` или `;`: «Сюда одно слово: знак сравнения и число уже стоят»;
  6. запуск и серия:
     - TypeError «… is not a function» на строке 6 → `callLen`: «Красное: length — не команда, а число. Скобки после него не ставят — как у массива»;
     - другая ошибка → `other`.

  Дальше — только без ошибки:

  7. `nearLen` — `v` отличается от `length` только регистром или на 1–2 буквы (`Length`, `lenght`, `lengh`): «Такого свойства нет — undefined, условие false, и одна буква прошла. Буквы не те: нужно length маленькими»;
  8. `undefLen` — в таблице «Rahmat, A!» (короткое прошло): «У текста нет такого свойства — undefined, условие false, и одна буква прошла»;
  9. `other`.
- **Почему тексты не врут:**
  - `"A".Length` / `.lenght` / `.size` правда undefined;
  - `undefined < 2` → false → ветка else;
  - `.length()` → TypeError «nameInp.value.length is not a function»;
  - `nameInp.value.value.length` → TypeError, но `valueTwice` срабатывает раньше запуска и о красном не говорит.
- **Подсказки:**
  1. «Что спрашивают у текста, чтобы узнать, сколько в нём букв?»
  2. «Как в уроке про массивы спрашивали, сколько в нём вещей?»
  3. Образец `if (cityInp.value.length > 15) {` — другая коробка, другой знак и число.

#### R2 — пустое поле
Строка 6: `  if (¤) {`, ветка — `OUT.needName`, else — «Rahmat».
- `ask`: «Впиши условие: поле пустое». `goal`: «Kerak: bo'sh — «Ismingizni yozing», «Ali» — «Rahmat, Ali!»».
- **Видимая серия:** `tap`, `press` (пусто); `tap`, `OUT.ali`, `enter`.
- **Скрытая серия:** `tap`, `OUT.madina`, `press` → «Rahmat, Madina!»; стереть до пустого, `enter` → `OUT.needName`.
- **Успех:** по результату. Засчитываются `nameInp.value === ""`, `== ""`, `.length === 0`, `.length < 1`, `.length < 2`, `!nameInp.value`.
- **Причины по порядку:**
  1. `empty`;
  2. `CYR_JS`;
  3. `wholeIf` — `v` начинается с `if` или в нём есть `{`: «Сюда только условие: if и скобки уже стоят»;
  4. запуск и серия:
     - ReferenceError → `noBox31`: «Такой коробки нет — красное. Поле лежит в коробке nameInp»;
     - другая ошибка → `other`.

  Дальше — только без ошибки:

  5. `assign` — трасса: условие записало значение в `nameInp.value`: «Один знак равно не сравнивает, а кладёт: условие записало в поле новое значение»;
  6. `formCond` — в `v` есть `form.value`: «У анкеты нет value — undefined не равно пустому тексту, условие false. Пустая анкета прошла»;
  7. `elCond` — `v` начинается с `nameInp` и сразу знак сравнения: «Это само поле, а не текст в нём: пустому тексту оно не равно никогда. Пустая анкета прошла»;
  8. `spaceStr` — `v` сравнивает с кавычками, в которых только пробелы: «В кавычках пробел — это не пустой текст. У пустого поля между кавычками ничего нет»;
  9. `inverted` — по таблице: при пустом поле «Rahmat», при имени `OUT.needName`: «Вышло наоборот: имени — «напиши имя», пустой анкете — «Спасибо». Условие перевёрнуто»;
  10. `nameCaught` — пустое поймано, но и имя получило `OUT.needName`: «Не приняли и анкету с именем. Условие должно ловить только пустое поле»;
  11. `emptyMissed` — пустое прошло: «Пустая анкета прошла: «Спасибо» без имени»;
  12. `other`.
- **Почему тексты не врут:**
  - присваивание правда меняет поле (видно в «Hisob» и в поле), результат присваивания — значение;
  - `form.value` — undefined;
  - элемент не равен строке;
  - `" " !== ""`;
  - ключи 9–11 описывают таблицу, которую ученик видит.
- **Подсказки:**
  1. «Что лежит в value, когда поле пустое?»
  2. «Чем сравнивают — одним знаком равно или тремя? И с чем — с какими кавычками?»
  3. Образец `if (cityInp.value === "Toshkent") {`.

#### R3 — граница
Код S3 (13 строк); строка 8: `  } else if (nameInp.value.length ¤) {`.
- `ask`: «Допиши: имя короче двух букв». `goal`: «Kerak: «A» — «Ism juda qisqa», ikki harf va undan ko'p — qabul».
- **Видимая серия:** `tap`, `press` (пусто) → `OUT.needName`; `tap`, `OUT.oneA`, `press` → `OUT.tooShort`; `tap`, `OUT.li`, `enter` → «Rahmat, Ali!», поле пустое.
- **Скрытая серия:** `tap`, `OUT.short2`, `press` → «Rahmat, <short2>!»; `tap`, `OUT.oneA`, `enter` → `OUT.tooShort`.
- **Успех:** по результату (`< 2`, `<= 1`, `=== 1`, `== 1`, `< "2"`).
- **Причины по порядку:**
  1. `empty`;
  2. `CYR_JS`;
  3. `wholeLen3` — в `v` есть `length`, `nameInp`, `)` или `{`: «Сюда только знак и число: число букв уже стоит»;
  4. `gtEq` (Урок 12, ссылкой) — `=<`, `=>`;
  5. `signGap` (Урок 19, ссылкой) — `< =`, `> =`;
  6. запуск и серия: ошибка → `other`.

  Дальше — без ошибки:

  7. `assign3` — `v` начинается с одного `=`: «Один знак равно не сравнивает — условие не сравнило число букв»;
  8. `edge` — по таблице: имя из двух букв получило `OUT.tooShort`: «Имя из двух букв назвали коротким. По правилу двух букв уже хватает»;
  9. `dir` — «A» прошло, а `OUT.ali` получило `OUT.tooShort`: «Наоборот: длинное имя — «короткое», а одна буква прошла. Посмотри, куда смотрит знак»;
  10. `never` — «A» прошло: «Одна буква прошла — условие её не поймало»;
  11. `always` — любое непустое получило `OUT.tooShort`: «Любое имя назвали коротким»;
  12. `other`.
- **Почему тексты не врут:**
  - в обычном скрипте присваивание `length` у строки тихо пропускается, выражение даёт число, условие не сравнивает;
  - ключи 8–11 — по таблице;
  - пустое поле ловит строка 6, поэтому `=== 1` честно засчитывается.
- **Подсказки:**
  1. «Сколько букв — уже мало? Меньше какого числа?»
  2. «Какой знак — «меньше» или «больше»? И подходит ли имя из двух букв?»
  3. Образец `} else if (cityInp.value.length > 15) {`.

**После R3:** `C.s4.ok`: «Турнир больше не принимает пустые и короткие имена!»

**Журнал:** `fill-check`; по раундам `firstTry`, `depth`, `attempts`.

### S5 · LEVEL-2 «Чат с Коди» (сборка — `BuildTokens`, 3 места; страница «Xabar» Урока 30)

**Страница:** `form#chat` с `input#text` (`OUT.msgPh`) и кнопкой «Yuborish»; `p#last` (`OUT.lastPre` + «—»).

**Видно:**
```
1  let chat = document.querySelector("#chat");
2  let textInp = document.querySelector("#text");
3  let last = document.querySelector("#last");
4  function post(event) {
5    event.preventDefault();
6    if (▢ === "") {
7      last.textContent = "Bo'sh xabar yuborilmaydi";
8    } else if (▢ > 20) {
9      last.textContent = "Xabar juda uzun";
10   } else {
11     last.textContent = "Oxirgi xabar: " + textInp.value;
12     ▢;
13   }
14 }
15 chat.addEventListener("submit", post);
```
- `say` (смысл): «Чат с Коди тоже нуждается в проверке: пустое сообщение не отправлять, слишком длинное — тоже. Собери.»
- `goal`: «Kerak: bo'sh — yuborilmaydi, 20 harfdan uzun — yuborilmaydi, qolgani — «Oxirgi xabar: …», maydon tozalanadi».
- **Кусочки** (8, перемешаны один раз): `textInp.value`, `textInp.value.length`, `textInp.value = ""`; лишние — `textInp.length`, `chat.value`, `textInp`, `last.textContent = ""`, `textInp.value.length()`.
- **Ответ:** 1 `textInp.value` · 2 `textInp.value.length` · 3 `textInp.value = ""`.

**Промахи** (тексты описывают итог, если остальные места верны):

| Место | Кусочек | Ключ | Смысл |
|---|---|---|---|
| 1 | `textInp.value.length` | `lenEmpty` | «Число букв — число, пустому тексту оно не равно никогда: пустое сообщение ушло бы» |
| 1 | `chat.value` | `formPiece31` | «У чата нет value — undefined не равно пустому тексту: пустое сообщение ушло бы» |
| 1 | `textInp` | `elPiece31` | «Само поле не равно пустому тексту: пустое сообщение ушло бы» |
| 1 | другие | `p1` | «Что сравнивают с пустым текстом?» |
| 2 | `textInp.value` | `textCmp` | «Это текст, а не число букв: с двадцатью он не сравнивается, и длинное ушло бы» |
| 2 | `textInp.length` | `elLen` | «У самого поля нет length — undefined, и длинное ушло бы» |
| 2 | `textInp.value.length()` | `callPiece` | «Со скобками — красное: length не команда» |
| 2 | другие | `p2` | «Что сравнивают с двадцатью?» |
| 3 | `last.textContent = ""` | `clearMsg` | «Это стирает сообщение, а не поле: «Oxirgi xabar» пропало бы, текст остался бы в поле» |
| 3 | `textInp.value` / `textInp.value.length` | `noAssign` | «Это только читает — поле не очистится» |
| 3 | другие | `p3` | «Как очистить поле после отправки?» |

- Места заполняются по порядку. Неверный кусочек не встаёт.
- Второй промах на месте → `hints[1]`, третий → `hints[2]`, четвёртый → `hintLit` (Урок 28, ссылкой).
- **Подсказки:**
  1. «Что сравнивают с пустым текстом, что — с двадцатью и что делают с полем в конце?»
  2. «Где сам текст, а где число его букв? Как в поле положить пустоту?»
  3. Образец:
     ```
     if (cityInp.value.length > 15) { note.textContent = "Juda uzun"; }
     else { note.textContent = "Shahar: " + cityInp.value; cityInp.value = ""; }
     ```
- **После сборки:**
  - запуск, метка `submit`;
  - **видимая серия:** `tap`, `press` (пусто) → `OUT.emptyMsg`; `tap`, `OUT.longMsg`, `press` → `OUT.longWarn`; стереть всё, `OUT.hi`, `enter` → `OUT.lastPre` + `OUT.hi`, поле пустое;
  - **скрытая серия:** `tap`, `OUT.thanks`, `enter` → принято; `tap`, `OUT.longMsg2`, `enter` → `OUT.longWarn`;
  - таблица;
  - `ok`: «Чат пропускает только то, что стоит отправить!»
- **Почему тексты не врут:**
  - `0 === ""` → false;
  - `undefined !== ""`;
  - `"Salom" > 20` → NaN-сравнение false;
  - `undefined > 20` → false;
  - `.length()` → TypeError;
  - `OUT.longMsg` и `OUT.longMsg2` длиннее 20 знаков во всех языках, `OUT.hi` и `OUT.thanks` — короче (вопрос 4).

**Журнал:** `build-check`: `missesByPlace[3]`, `firstTry`, `depth`.

### S6 · CHECK «Найди и почини» (FixLine; 3 раунда, страница «Turnir»)

**Ход:** строка → одно из трёх исправлений → запуск и серия раунда → `why` после верного. Третья ступень — `hint3Line` / `hint3` Урока 25.

`say` (смысл): «Три проверки работают не так. Красного нет — ищи по таблице и «Hisob»!»

#### R1 — короткое проходит
Функция S1, запуск 2, строка 6: `  if (nameInp.length < 2) {`.
- **Серия:** `tap`, `OUT.oneA`, `press`; `tap`, `OUT.li`, `press`. С поломкой обе отправки дают «Rahmat».
- `goal`: «Kerak: «A» — ogohlantirish, «Ali» — «Rahmat, Ali!»».
- **Исправления строки 6:**
  - верное: `if (nameInp.value.length < 2) {`;
  - `if (nameInp.value.length() < 2) {` → `fixNo.call`: «Со скобками — красное: length не команда»;
  - `if (nameInp.Length < 2) {` → `fixNo.case`: «С большой буквы у поля такого свойства тоже нет — снова undefined».
- Другие строки → `msgOk`: «Эта строка верна. Посмотри в «Hisob»: с чем сравнивает условие?»
- `why`: «У самого поля нет length: undefined, условие false. Число букв — у текста в поле: value, потом length.»

#### R2 — отказ всем
```
4  let player = nameInp.value;
5  function send(event) {
6    event.preventDefault();
7    if (player === "") {
8      msg.textContent = "Ismingizni yozing";
9    } else {
10     msg.textContent = "Rahmat, " + nameInp.value + "!";
11   }
12 }
13 form.addEventListener("submit", send);
```
- **Серия:** `tap`, `press` (пусто); `tap`, `OUT.ali`, `press`. С поломкой обе дают `OUT.needName`.
- **Исправления строки 7:**
  - верное: `if (nameInp.value === "") {`;
  - `if (player == "") {` → `fixNo.loose`: «С двумя знаками равно player тот же: его прочитали один раз, при запуске»;
  - `if (player === " ") {` → `fixNo.space`: «Теперь пустая анкета получит «Спасибо»: player — пустой текст, а не пробел».
- Строка 4 → `msgOk2`: «Строка сама по себе верна: она читает поле при запуске. Посмотри, что проверяет условие.»
- Другие строки → `msgOk`.
- `why`: «player прочитал поле один раз, при запуске, — тогда оно было пустым. Проверять надо то, что в поле в момент отправки, — внутри функции.»

#### R3 — имя стирается
Функция H2, строка 6: `  if (nameInp.value = "") {`.
- **Серия:** `tap`, `press` (пусто); `tap`, `OUT.ali`, `press`. С поломкой обе дают «Rahmat, !», поле пустеет.
- **Исправления строки 6:**
  - верное: `if (nameInp.value === "") {`;
  - `if (nameInp.value === " ") {` → `fixNo.space3`: «В кавычках пробел — пустая анкета получит «Спасибо»»;
  - `if (nameInp === "") {` → `fixNo.el`: «Само поле не равно пустому тексту — пустая анкета пройдёт».
- Другие строки → `msgOk3`: «Строка верна. Посмотри в «Hisob»: что случилось с полем на строке условия?»
- `why`: «Один знак равно кладёт значение: условие записало в поле пустоту, и имя пропало. Сравнивают тремя знаками.»

**Подсказки:**

| Раунд | hint1 | hint2 |
|---|---|---|
| R1 | «Одна буква прошла. Что сравнивает условие — посмотри в «Hisob».» | «Есть ли length у самого поля? У чего он есть?» |
| R2 | «Даже имя не принимают. Когда прочитали то, что проверяет условие?» | «В какой момент поле было пустым — при запуске или при отправке?» |
| R3 | «Имя исчезло из поля. Какая строка его поменяла?» | «Сколько знаков равно сравнивают?» |

**Сверено:**
- у элемента `length` правда нет;
- строка 4 выполняется до ввода;
- присваивание в условии в Chrome правда очищает поле, а `""` — ложное значение;
- исходы раундов разные: короткое прошло; отказ всем; имя стёрто.

После R3 — `ok`: «Все три проверки снова честные!»

**Журнал:** `fix-check`: `lineMisses`, `fixMisses` по раундам.

### S7 · TRANSFER «Своя проверка» (OwnFn, 2 поля; образца нет до третьей ступени)

**Карточки.** Выбор карточки меняет страницу и показывает пунктир «Kerak» и мини-таблицу «что отправили → что на странице».

| Карточка | Страница | Правило | Печатные строки |
|---|---|---|---|
| «Laqab» | `form#nick`: `input#nick` (`OUT.nickPh`), кнопка `OUT.saveBtn`; `p#msg` `OUT.nickPre` + «—» | пусто → `OUT.needNick`; 1–2 буквы → `OUT.nickMin3`; иначе `OUT.nickPre` + laqab, поле пустое | `form`, `nickInp`, `msg` |
| «Buyurtma» | `form#order`: `input#name`, `<label>Taom <select id="food">` с `option value=""` (`OUT.pickFood`) и `osh` / `pizza` / `somsa` (тексты Урока 30); кнопка `OUT.orderBtn`; `p#msg` `OUT.noOrder` | имя пустое **или** блюдо не выбрано → `OUT.needBoth`; иначе «<имя>: <value>» | `form`, `nameInp`, `food`, `msg` |
| «Fikr» | `form#review`: `input#text` (`OUT.reviewPh`), «Yuborish»; `p#msg` `OUT.lastReviewPre` + «—» | пусто → `OUT.needReview`; больше 20 знаков → `OUT.reviewLong`; иначе `OUT.lastReviewPre` + текст, поле пустое | `form`, `textInp`, `msg` |

**Код:**
```
<печатные строки карточки>
function check(event) {
¤1
}
¤2
```
- `¤1` — тело функции, до 8 строк. `¤2` — подписка.
- `ask`: «Напиши проверку по карточке и подпиши анкету».

**Чек-лист «готово»** (печатно):
- ☐ при отправке страница не открывается заново;
- ☐ пустая анкета — своё сообщение;
- ☐ короткая / длинная / без блюда — своё сообщение, написанное остаётся в поле;
- ☐ правильная принимается (у «Laqab» и «Fikr» поле очищается).

**Серии:**

| Карточка | Видимая | Скрытая |
|---|---|---|
| «Laqab» | `tap`, `press` (пусто); `tap`, `OUT.ko`, `press`; `tap`, `OUT.di`, `enter` | `tap`, `OUT.ali`, `press` (3 буквы — граница → принято); `tap`, `OUT.short2`, `enter` → `OUT.nickMin3`; `tap`, `OUT.madina`, `enter` |
| «Buyurtma» | `tap`, `OUT.ali`, `press` (блюдо не выбрано); `pick(pizza)`, `press`; стереть имя до пустого, `enter` | варианты в другом порядке, `osh` с текстом `OUT.palov`; `tap`, `OUT.madina`, `pick(osh)`, `enter`; `pick("")`, `press` |
| «Fikr» | `tap`, `press` (пусто); `tap`, `OUT.longFb`, `press`; стереть всё, `OUT.great`, `enter` | `tap`, `OUT.nice`, `enter`; `tap`, `OUT.longFb2`, `press` |

**Успех:**
- ошибок нет;
- в `¤2` есть `addEventListener(`;
- «↻» нет ни в одной отправке;
- после каждой отправки обеих серий `#msg` и поле как в мини-таблице.

Засчитываются: `||`, `else if`, отдельные `if`, `trim()`, `return`, анонимная функция, `returnValue = false`, `click` у кнопки с отменой (после успеха — `UI.clickToo30`, ссылкой).

**Порядок причин:**

*До запуска:*
1. `empty1` (Урок 28) / `empty2`.
2. `CYR_JS`; кириллица в кавычках: `cyrSel` / `cyrEv`.
3. `noListen30` (ссылкой; коробка анкеты называется `form`).

*Запуск:*

4. Ранняя SyntaxError: `dupBox` / `syntax8`.
5. Ошибка при запуске внутри вызова `check` со строки `¤2` → `called30`, путь 1.
6. ReferenceError: `noFn8` / `name27` / `other8`.
7. TypeError: `strFn` / `constBox` / `listenCase` / `notEl30` / `other8`.

*Красное при отправке:*

8. По порядку:
   - `noParam30`;
   - `bareCmd`;
   - `bareValue30`;
   - `typeName30`;
   - `constBox`;
   - `caseCmd`;
   - `cmdNotEvent`;
   - `callLen31` — «… .length is not a function»: «length — не команда: без скобок»;
   - `callValue`;
   - `typeNull30`;
   - `typeType30`;
   - `other8`.

*Функция ни разу не вызвана:*

9. По порядку: `called30` (путь 2), `submitNotForm`, `onPrefix28` / `caseEv28` / `otherEvent30` / `noEvent30`, `silent30`.

*Вызвана, но перезагрузка:*

10. По порядку:
    - `preventLate` — в `¤1` есть `preventDefault(`, но не все отправки без «↻»: «Отмена стоит не для всех анкет: на одних отправках она не выполнилась, и страница открылась заново. Отмену ставят первой строкой функции»;
    - `noParens30`;
    - `stopProp`;
    - `noPrevent`;
    - `reload30`.

*Без перезагрузки, но не как на карточке:*

11. По порядку:
    - `assignIf` — условие записало значение в поле: «Один знак равно в условии кладёт значение в поле, а не сравнивает»;
    - `noLen31` — в `¤1` `<коробка поля>.length`: «У самого поля нет length — undefined. Число знаков — у текста в поле»;
    - `formValue` (ссылкой) / `eventValue` (ссылкой) / `elInText30` (ссылкой);
    - `noIf31` — в `¤1` нет `if`, а непринятые анкеты приняты: «Проверки нет: принимается любая анкета»;
    - `orderEmpty` — «Laqab»: пустая анкета получила `OUT.nickMin3`: «Пустой анкете пришло чужое сообщение: пустое поле ещё и короткое. Проверку пустого ставят выше»;
    - `andOr` — «Buyurtma», в `¤1` есть `&&`, а анкета с одной пустой графой принята: «Знак «и» true, только когда пусты обе графы. Анкету не принимают, если пуста хотя бы одна»;
    - `dishText` — «Buyurtma», в `¤1` строка в кавычках, равная тексту пункта `OUT.pickFood`: «Надпись пункта — для игрока. value у невыбранного пункта — пустой текст»;
    - `edge31` — «Laqab»: `OUT.ali` (3 буквы) не принят: «Три буквы уже подходят»; «Fikr»: граница не проверяется;
    - `dir31` — короткое принято, а длинное — нет (или наоборот): «Знак смотрит не туда»;
    - `clearBad` — после непринятой анкеты поле пустое: «Непринятую анкету очистили — игроку придётся писать всё заново. Поле очищают только у принятой»;
    - `noClear31` — «Laqab» / «Fikr»: принято, а поле не пустое;
    - `table31` — «Посмотри на таблицу: какая отправка вышла не как на карточке?»

*Скрытая серия* (видимая верна):

12. По порядку:
    - `byHand31` — в `¤1` строка в кавычках, равная строке видимой серии (`OUT.ko`, `OUT.ali`, `OUT.great`, `pizza`): «Проверка смотрит на одно определённое слово, а игроки пишут разное»;
    - `indexOrder` (Урок 29, ссылкой) — `selectedIndex`;
    - `hidden31` — «С другими анкетами проверка ошиблась — посмотри на нижние строки таблицы».
13. `other8`.

**Подсказки:**
1. «Что проверить первым, что потом? Что пишем, если анкету не приняли, а что — если приняли?»
2. «Где первая строка — отмена? С чем сравнить пустое и сколько букв — мало?»
3. Образец функции другой анкеты:
   ```
   function keep(event) {
     event.preventDefault();
     if (cityInp.value === "") { note.textContent = "Shaharni yozing"; }
     else if (cityInp.value.length > 15) { note.textContent = "Juda uzun"; }
     else { note.textContent = "Shahar: " + cityInp.value; cityInp.value = ""; }
   }
   ```
   Плюс `cityForm.addEventListener("submit", keep);`. Для «Buyurtma» — тот же образец с `||`: `if (cityInp.value === "" || dayInp.value === "")`.

**Почему тексты не врут:**
- `preventLate` — по таблице: «↻» был только на части отправок;
- `orderEmpty` — по таблице;
- `andOr` — `"" && ""` truthy-логика: «и» true только при обеих пустых;
- `dishText` — у `option value=""` правда `value === ""`;
- `clearBad` — по полю после непринятой отправки;
- `edge31`, `dir31` — по таблице.

**Журнал:** `own-check`: `card`, `code` (текстом), `hiddenFail`, `artifact: { type: 'js-form-check', code }`, `store.j17bProg = { card, code }` — только при успехе.

### E2 · ACHIEVEMENT

**Видно:**
- страница карточки и программа ученика из `j17bProg`: запуск; курсор отправляет пустую, короткую (длинную, без блюда) и правильную анкету — страница отвечает;
- если `j17bProg` нет — код S3, вместо `own` звучит `ownKodi`.

**Плашки** (`finalKeys`):

| Плашка | Цвет | Текст (смысл, печатно) |
|---|---|---|
| `check` | `#7C3AED` | «if в submit: не подходит — своё сообщение, подходит — принимаем» |
| `length` | `#FA4F28` | «text.length — сколько знаков; пробел считается, у пустого — 0» |
| `order` | `#0FA38E` | «выигрывает первое true: пустое — выше короткого» |
| `keep` | `#B45309` | «preventDefault — первой строкой; непринятую не очищаем, принятую — очищаем» |

**Речь по порядку:** `riddle` → четыре плашки → `own` (`ownKodi`) → мост.
- `riddle`:
  - uz «Men esa harflarni sanaydigan tekshiruv bo'sh anketani sezmaydi, deb o'ylagandim! Bo'sh maydonda harflar soni nol, nol esa ikkidan kichik. Bitta tekshiruv ikkalasini ham ushlaydi.»
  - ru «А я думал, что проверка числа букв пустую анкету не заметит! У пустого поля букв ноль, а ноль меньше двух. Одна проверка ловит и то, и другое.»
  - en “And I thought a letter-counting check wouldn’t notice an empty form! An empty field has zero letters, and zero is less than two. One check catches both.”
- `own` (смысл): «А вот как твоя анкета решает, кого принять.»
- `ownKodi` (смысл): «А вот моя проверка турнира: пустое, короткое, хорошее.»
- **Мост** (в голосе нет номера урока и `createElement`):
  - uz «Endi turnir faqat haqiqiy ismlarni qabul qiladi. Lekin har bir yangi «Rahmat» oldingisining o'rniga chiqadi: o'yinchilar ro'yxati hech qayerda ko'rinmaydi. Sahifaga oldindan yuzta bo'sh qator yozib qo'yamizmi? O'yinchi yuz birinchi bo'lsa-chi? Kod sahifada har bir o'yinchi uchun yangi qatorni o'zi yarata oladimi? Buni keyingi darsda bilib olamiz!»
  - ru «Теперь турнир принимает только настоящие имена. Но каждое новое «Спасибо» встаёт на место прошлого: списка игроков нигде не видно. Заранее написать на странице сто пустых строк? А если игрок будет сто первым? Может ли код сам создать на странице новую строку для каждого игрока? Узнаем в следующем уроке!»
  - en “Now the tournament only accepts real names. But each new “Thanks” takes the place of the last one: the player list isn’t shown anywhere. Should we write a hundred empty lines on the page in advance? What if a player is the hundred and first? Can the code create a new line on the page for each player by itself? We’ll find out in the next lesson!”

**Внизу:**
- `UI.nextLesson` + `UI.next` — печатно, без номера: ru «Создаём элементы: createElement и append»; uz и en — от редактора (вопрос 6);
- «Завершить урок» → `p.finish`.

## 4. Итоговые данные (payload)
- **По каждому заданию** (S2, S4, S5, S6, S7) — `solved`:
  - **сам** — без промахов;
  - **с помощью** — ступень 1–3 или был близнец;
  - **не сделал** — ушёл после третьей ступени без верного ответа.

  Плюс число попыток и причины по ключам.
- **H2** — `hook-guess` (не оценка).
- **S2** — `riddleAnswer`, `twinMisses`.
- **S7** — `hiddenFail`, `ownCheck` { `card`, `code` — текстом }.
- **`artifact`:** `{ type: 'js-form-check', code }`.
- **`store.j17bProg = { card, code }`** — только при успехе S7.
- Напечатанное, выбранное и отправленное на странице — ни в журнал, ни в payload, ни в голос.

## 5. Что нужно движку сверх слоя Уроков 23–30
1. **`length` у строки** — свойство, только чтение:
   - `.length()` → TypeError «<путь>.length is not a function»;
   - запись `"A".length = 1` в обычном скрипте тихо пропускается, выражение даёт присвоенное;
   - «Hisob»: `nameInp.value.length → "Ali".length → 3`.
2. **`trim()` у строки** — честно (засчитывается, не вводится). Другие методы строк — честно, если нетрудно, иначе ошибка как в Chrome.
3. **Сравнения смешанных типов как в Chrome:** `undefined < 2` → false; `"Salom" > 20` → false; `"1" < "2"`; `0 === ""` → false; `element === ""` → false.
4. **Присваивание в условии:** `if (nameInp.value = "")` пишет в поле (поле на странице пустеет, `JE_UI.valueLine`), значение выражения — присвоенное. Трасса отмечает «условие записало в поле» (для `assign`, `assignIf`).
5. **Метки веток внутри вызова от события:**
   - true / false у `if` / `else if`;
   - `UI.unchecked` у непроверенных;
   - гаснущая ветка;
   - на каждой отправке заново.
6. **`option value=""`** — `food.value === ""`; шаг серии `pick("")` выбирает такой пункт.
7. **Пробел в серии** — шаг `type(" ")`; строка таблицы `UI.spaceRow` (вопрос 7), во второй строке ячейки `value: " "`.
8. **Мини-страницы для `h2Guess`** — по образцу S3 Урока 30, один кадр.
9. **Таблица:** «↻» и признак «поле после отправки» (для `clearBad`, `noClear31`).
10. **Случаи для `test/cases.mjs`:**
    - `"".length` → 0, `" ".length` → 1, `"Kodi Run".length` → 8;
    - `nameInp.length` → undefined;
    - `nameInp.value.length()` → TypeError с текстом Chrome;
    - `if (nameInp.value = "")` — поле пустеет, ветка else;
    - `if (nameInp.value.length = 1)` — тихо, ветка if;
    - `undefined < 2`, `"Salom" > 20` → false;
    - `preventDefault` только в else: пустая анкета даёт перезагрузку, с именем — нет;
    - `food.value` при `option value=""` → `""`;
    - `"" || "x"`, `"" && "x"` в условии;
    - `trim()`.

**Экраны** — библиотека `tools/jsscreens/`: `h2Guess` с курсором и мини-страницами, RunShow (S1, S3), Predict с мини-страницами и близнецами (S2), GapTask с серией и таблицей (S4), `BuildTokens` со скрытой серией (S5), FixLine с серией (S6), OwnFn с двумя полями, карточками, чек-листом и `store.j17bProg` (S7), E2 с `finalKeys`.

## 6. Что жду от предыдущих уроков (сверить при подтверждении)
- **Урок 30:**
  - `OUT` «Turnir» и «Xabar»;
  - `UI.pickTable`, `UI.tapRow`, `UI.typedRow`, `UI.sendRow`, `UI.trySend`, `UI.reloaded`, `UI.formLbl`, `UI.clickToo30`;
  - шаги `tap` / `press` / `enter`;
  - ключи ссылкой из 30/03 п. 4.5 (6), «годятся».
- **Не беру из Урока 30:** `noClear`, `whole3`, `whole30`, `dotTwice30`, `noCmd30`, `noBox30`, `table30`, `hiddenSend`, `byHand30`; у них свои аналоги с суффиксом 31.
- **Урок 28:** `empty1`, `hintLit`, `JE_UI.valueLine`, шаг `erase`.
- **Урок 29:** `indexOrder`.
- **Урок 17:** слово «length» в речи и опора «без скобок — не функция».
- **Урок 12:** `gtEq`, «va» / «yoki» belgisi. **Урок 19:** `signGap`.
- **Урок 11:** правило первого true, `UI.unchecked`.

## 7. Допущения, риски и вопросы редактору

**Допущения:**
- **`trim()` не вводим.** Новая вещь урока одна — `length` у текста. Поле из одних пробелов — третий случай, который урок не разбирает:
  - в сериях таких строк нет (один пробел в близнеце S2 R1 ловится `length < 2`);
  - причины о пробелах говорят только про `" "` в кавычках;
  - `trim()` засчитывается по результату.
- **`length` — «harflar soni»** в речи, хотя считаются все знаки. В S1 сказано прямо: «пробел тоже считается». Слово — вопрос 5.
- **`required` и `type="email"` не вводим:** проверка JavaScript, которую ученик видит по строкам, — главное умение урока. На страницах этих атрибутов нет.
- **`return` для раннего выхода не вводим:** `else if` уже знаком. `return` засчитывается.
- **Карточка «Buyurtma» — единственное место с `||`** (перенос Урока 12) и с пунктом `value=""`. Если на 360×640 не поместится, допустимо заменить её на «Yosh» (`Number(ageInp.value) < 10`). Это предложение, не решение.
- **`store.j17bProg`** — по образцу `j16bProg`.

**Риски раскладки 360×640 и клавиатуры:**
- S3 и S4 R3 — 13–15 строк кода: окно кода листается к горящей строке. Метки true / false не должны закрывать конец строки.
- S5 — 15 строк и 8 кусочков: кусочки в две строки. На низком телефоне «Память» прячется.
- S7 — тело до 8 строк в поле с клавиатурой: над клавиатурой поле и кнопка проверки; карточки, чек-лист, «Память» и DevTools прячутся (как S8 Урока 30).
- Мини-страницы S2 — столбиком; R2 — полосы из двух кадров в строку.
- Таблицы S5 и S7 — до 3+2 строк.
- `OUT.longMsg` и `OUT.longFb` в ячейке — переносом, не шире окна.
- Плашки E2 в RU (`keep`) — две строки.
- CSS урока — после CSS Урока 30, последним — `../js1/jfix.css`.

**Проверить по всему уроку:**
- «ya'ni» — один раз (S1 `steps[0]`);
- «xato» в речи нет;
- аффикс не клеится к коду («length so'zi», «value qiymati», «form qutisi»);
- RU — на «ты», без рода ученика;
- символов `+ = < > / { } ( ) ;` и квадратных скобок в звучащих строках нет;
- третья ступень ≠ ответ: образцы — анкета города;
- вторые ступени — вопросы.

**Вопросы редактору:**
1. Слова для проверки и отказа: «tekshiruv» / «tekshirish»; «qabul qilinmaydi» (как в мосте) или «rad etiladi»; ru «не принимаем», en “don’t accept”.
2. Сообщения страницы `OUT.needName`, `OUT.tooShort`, `OUT.min2`, `OUT.emptyMsg` («Bo'sh xabar yuborilmaydi»), `OUT.longWarn` («Xabar juda uzun»), `OUT.needNick`, `OUT.nickMin3`, `OUT.needBoth`, `OUT.pickFood`, `OUT.needReview`, `OUT.reviewLong`, `OUT.nickPh`, `OUT.nickPre`, `OUT.saveBtn` — на трёх языках.
3. Строки серий: `OUT.oneA` + `OUT.li` (A + li / А + ня / A + my, вместе — `OUT.ali`); `OUT.short2` — имя из двух букв (uz «Oy»? ru «Ян», en «Al»); `OUT.ko` + `OUT.di` («Ko» + «di» → Kodi / «Ко» + «ди» / «Ko» + «di»).
4. Тексты длиннее 20 знаков во всех языках: `OUT.longMsg`, `OUT.longMsg2`, `OUT.longFb`, `OUT.longFb2`. Короче 20: `OUT.hi`, `OUT.thanks`, `OUT.great`, `OUT.nice` — сверить длину.
5. `length` у текста в речи: «harflar soni» с оговоркой «probel ham sanaladi» или «belgilar soni» (ru «сколько букв» / «сколько знаков», en “how many letters” / “characters”).
6. `UI.next` Урока 32 на uz и en (ru «Создаём элементы: createElement и append»).
7. Как показать пробел в таблице: `UI.spaceRow` «Probel bosildi» / «Нажали пробел» / “Pressed space”.
8. Названия карточек S7: «Laqab» / «Buyurtma» / «Fikr» (ru «Ник» / «Заказ» / «Отзыв», en “Nickname” / “Order” / “Feedback”) и тексты плашек E2.
9. Живость намёток H2 `say[1]` и мостов (H2 `say[0]`, E2) — особенно uz «sezmaydi» и «yuz birinchi».
