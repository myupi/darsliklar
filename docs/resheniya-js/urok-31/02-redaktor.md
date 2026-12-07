Агент: редактор узбекского · Область: Урок 31 JS «Простая проверка формы» (`lessons/javascript/17q2-formy.jsx`, n: 17, часть k: 2), этап «сценарий», шаг 2 «В0»
Запуск: 07.12.2026 · Версия: тексты к черновику методиста v1 (`docs/resheniya-js/urok-31/01-metodist.md`)

**Файлы** — прочитаны, ничего не менял, ничего не коммитил:
- `urok-31/01-metodist.md` — целиком;
- `urok-30/03-metodist-podtverzhdenie.md`:
  - п. 1, 2, 3 (порядок причин S5, S8), 4.1–4.5, 5, 6, 7;
- мой `urok-30/02-redaktor.md`, раздел 3;
- `urok-17/02-redaktor.md` — слово «length», «u funksiya emas», «uzunlik»;
- `urok-12/02`, `urok-13–16/02` — зачины Коди;
- `urok-23/02` — `OUT.title` «Kodi Run» на всех языках;
- `urok-28/02` — `OUT.nickPh`;
- `tools/js6/j6.src.jsx` — ветка в курсе называется «yo'l» («else if: ko'p yo'l»).

Языки: uz/ru/en · Итог: тексты готовы.
- В черновике 19 мест, где текст был бы неправдой на части ввода, и 9 расхождений с Уроками 17–30 и правилами курса — раздел 2.
- Правки A–P ждут подтверждения методиста — раздел 4.

**Охват:**
- META, `UI`, `OUT`;
- H2: `say[0..1]`, `right`, `wrong`, `askDone`;
- S1, S3: речь, остановки, помощь 1-2-3;
- S2: речь, реакции трёх раундов, близнецы, `riddle`, `why`, подсказки, `hint3`, `twinNo`, похвалы;
- S4: три раунда целиком;
- S5: все места и кусочки;
- S6: три раунда, `fixNo`, `msgOk`, `why`, подсказки;
- S7: карточки, цели, чек-лист, все причины по группам, подсказки;
- E2: плашки, речь, мост.

**Не проверено:**
- голос: как v4 turbo читает «length», «value», «preventDefault» внутри узбекской фразы и «Rahmat, A!»;
- вывод `tekshir.mjs` — исходника ещё нет;
- черновик Урока 32 (мост E2 сверен только с названием в плане);
- точные ключи строки стирания и `hint3` Урока 25 — беру ссылкой, текст не переписывал.

## 1. Ответы на вопросы методиста

**1. Проверка и отказ.**
- «tekshiruv» — проверка в коде как вещь: «tekshiruv qo'shdim», «bitta tekshiruv ikkalasini ushlaydi».
- «tekshirish» — действие и печатное название урока («Formani oddiy tekshirish»).
- Отказ — «qabul qilmaymiz / qabul qilinmadi», слово моста.
- «rad etiladi» книжное — не беру. «qaytarish» не беру: в курсе оно занято `return`.
- Сообщение страницы в речи — «ogohlantirish» (слово уже было в Уроке 17).
- RU — «не принимаем», «предупреждение»; EN — “don’t accept”, “refuse” (как в мосте), “warning”.

**2. Сообщения страницы** — раздел 3, `OUT`.
- `min2` и `nickMin3` по-узбекски: «Ismda kamida 2 harf bo'lsin». Конструкция «Ism kamida 2 harf» неестественна.
- В голосе цифр нет: «sahifada ogohlantirish chiqdi».

**3. Строки серий:**
- `OUT.oneA` + `OUT.li` — «A» + «li» / «А» + «ня» / «A» + «my»;
- `OUT.short2` — «Oy» / «Ян» / «Al». «Oy» — живое детское имя-ласка, две буквы, звучит только в таблице;
- `OUT.ko` + `OUT.di` — «Ko» + «di» / «Ко» + «ди» / «Ko» + «di».

**4. Длины, посчитаны по знакам:**

| Строка | uz | ru | en |
|---|---|---|---|
| `longMsg` | 28 | 27 | 23 |
| `longMsg2` | 29 | 26 | 26 |
| `longFb` | 30 | 29 | 31 |
| `longFb2` | 29 | 27 | 27 |
| `OUT.hi`, `thanks`, `great`, `nice` (Урок 30) | 2–7 | 2–7 | 2–7 |

- Ни одна строка не равна 20 ровно.
- `OUT.title` «Kodi Run» одинаков на трёх языках, в нём 8 знаков.

**5. `length` у текста.**
- В речи «length», смысл — «harflar soni», каждый раз с оговоркой «probel ham sanaladi» (в S1 — «raqam ham»).
- Новое слово — «matn uzunligi». Единственное «ya'ni» урока стоит на нём (S1 `steps[0]`), с опорой на Урок 17: «length inglizchada «uzunlik» degani».
- **«belgilar soni» не беру:** «belgi» в курсе — знак сравнения («katta belgisi», «tenglik belgisi», «va belgisi»). В S4 R3 оба слова стояли бы рядом.
- RU — «сколько букв», «пробел тоже считается»; EN — “letters”, “spaces count too”.

**6. `UI.next` Урока 32:** «Elementlar yaratamiz: createElement va append» / «Создаём элементы: createElement и append» / “Creating elements: createElement and append”.

**7. Пробел в таблице — `UI.spaceRow`:** «Probel bosildi» / «Нажали пробел» / “Pressed space”. Строка нужна: в `UI.typedRow` ««{s}» yozildi» пробел в кавычках не виден. Вторая строка ячейки — `value: " "`.

**8. Карточки:**
- «Laqab» / «Ник» / “Nickname”;
- «Buyurtma» / «Заказ» / “Order”;
- «Fikr» / «Отзыв» / “Feedback”.

Плашки E2 — раздел 3.

**9. Живость.**
- «sezmaydi» — живое и точное («не заметит»), оставляю.
- «yuz birinchi» — оставляю, в форме «Yuz birinchi o'yinchi kelsa-chi?».
- Зачины Коди меняю:
  - «Mana, qayerda adashgan ekanman!» уже стоит в разгадках Уроков 12, 13, 14. Новое — **«Nol ham son ekan-ku!»** / «Ноль — тоже число!» / “Zero is a number too!”: шутка по теме разгадки.
  - E2 — «Nolni hisobga olmagan ekanman!» / «Про ноль-то я и забыл!» / “I forgot about zero!”.
  - H2 — «Boshqacha bo'lishi mumkin emas! Yoki adashyapmanmi? Hademay ko'ramiz.» («aminman» было в Уроке 27, «Dars davomida…» — в 27 и 30).

## 2. Замечания к замыслу

**Неправда на части ввода:**
1. **S4 R1 `callLen` на любой «… is not a function».** На `size()` (слова length нет) текст «length — не команда» не о том. Звучит, только если имя перед «(» — `length` с точностью до регистра или 1–2 букв; иначе `other` (правка A).
2. **S4 R1 `nearLen` «нужно length маленькими»** неверно на `lenght` (там все буквы маленькие). Текст нейтральный: «harfma-harf tekshiring» (A).
3. **S4 R1 `undefLen` «У текста нет такого свойства — undefined».** На `trim` и `valueOf` без скобок это неправда: свойство есть, это функция, и `function < 2` даёт false. Текст по «Hisob», без «нет свойства» (A).
4. **S4 R2 `formCond` «условие false. Пустая анкета прошла».** На `form.value == null` и `!form.value` неправда: там true, отказ всем. Текст о том, что у анкеты нет `value`, без исхода (B).
5. **S4 R2 `elCond` «Пустая анкета прошла».** На `nameInp !== ""` неправда — отказ всем. Оставляю только «maydon bo'sh matnga hech qachon teng bo'lmaydi» (B).
6. **S4 R2 `noBox31` «Поле лежит в коробке nameInp»** звучит на голом `value === ""`. Первым ставлю `bareValue30` ссылкой. `noBox31` нейтрален: «yuqori qatorlardan toping» (B).
7. **S5 `textCmp` «с двадцатью он не сравнивается».** JavaScript сравнивает, просто выходит false. На тексте из цифр было бы true. Текст: «solishtirsa, shart false chiqadi» — правда на строках серии (C).
8. **S7 `empty1` (Урок 28) «Funksiya nomi yozilmagan».** Здесь `¤1` — тело функции, а имя `check` печатное. Нужны тексты Урока 30 `empty2` / `empty3` как `emptyBody31` / `emptyListen31` (D).
9. **S7 `preventLate`** при слушателе `input` / `change` / `click` у анкеты: `preventDefault()` там выполнялся (на буквах), только не на `submit`. «Na odnih otpravkah ona ne vypolnilas'» неправда.
   - Ключи события ставлю раньше: `pressForm`, `inputForm`, `changeForm`, `keyForm`, `otherEvent30`, порядок 30/03 п. 3.
   - Условие `preventLate`: функция вызвана на каждой отправке `submit`, а `preventDefault` выполнился не на всех (E).
10. **S7 группа 11 без `pressForm`.** Слушатель `click` у анкеты с отменой первой строкой даёт «перезагрузки нет», но `#msg` меняется уже на нажатии в поле. Без `pressForm` (30/03 п. 3, группа 13) ученик получит лишь общий `table31` (F).
11. **S7 `noLen31` на `food.length`.** У `<select>` `length` есть — число вариантов, не undefined. Ключ — только у коробок полей ввода (`nickInp`, `nameInp`, `textInp`) (F).
12. **S7 `noIf31` «Проверки нет»** при тернарном `?:` или `&&` без `if` неправда. Условие: нет `if`, `?`, `switch`, и все отправки приняты (F).
13. **S7 `orderEmpty` «Проверку пустого ставят выше».** Подразумевает, что она есть. Если проверки пустого нет вовсе, исход тот же. Текст нейтральный: «bo'sh maydonga o'z ogohlantirishi kerak — uning tekshiruvi qisqalikdan oldin turadi» (F).
14. **S7 `andOr` «true, только когда пусты обе графы»** верно только для условия «оба пустых». Текст о самом знаке: «ikkala tomon true bo'lgandagina true» — правда всегда (F).
15. **S7 `dishText` «value у невыбранного пункта».** Пункт «Taomni tanlang» как раз выбран по умолчанию. Текст: ««Taomni tanlang» variantining value xususiyati — bo'sh matn» (F).
16. **S7 `edge31` в видимой серии «Laqab».** Видимая серия — пусто, «Ko», «Kodi», граница 3 в ней не проверяется: `< 4` проходит, «Ali» отвергается только в скрытой. «Три буквы уже подходят» звучало бы и на `< 5` («Kodi» отвергнут).
    - Вместо этого ключи по таблице: `shortPass31`, `longPass31`, `okRejected31`, `dir31`.
    - `okRejected31` есть и в группе скрытой серии (G).
17. **S7 `byHand31` «Проверка смотрит на одно слово».** Неправда, если слово серии вписано в сообщение («Laqabingiz: Kodi»). Текст покрывает оба случая (H).
18. **S7 «Laqab»: `form#nick` и `input#nick` — два одинаковых id.** `querySelector("#nick")` у поля вернёт форму, и вся карточка соврёт. Форма — `form#profile` (I).
19. **E2 мост «faqat haqiqiy ismlarni».** Проверка смотрит только на длину. Текст: «bo'sh va juda qisqa ismlarni qabul qilmaydi» (M).

**Расхождения с прошлыми уроками и правилами:**
- «Mana, qayerda adashgan ekanman!» — четвёртый раз; «Qani, bashorat qiling…» дословно из S3 Урока 30. Заменены (K).
- «belgilar soni» сталкивается с «belgi» = знак (п. 1.5).
- «qator» в мосте (сто пустых строк) — в курсе это строка кода. Беру «bo'sh joy» и «element» (M).
- Ветка — «yo'l», как в Уроке 11; не «tarmoq».
- «avval» → «oldin».
- Образец третьей ступени S4 R1 `cityInp.value.length > 15` показывает слово `length`. Это неизбежно, как M Урока 30: слот — одно слово, образец — целая другая строка. Отмечаю.
- «Buyurtma»: чек-лист говорит «поле очищается у «Laqab» и «Fikr»». Успех «Buyurtma» не должен смотреть на поле имени после принятия, иначе очистка «по привычке» даст ложный отказ (J).
- Строка с пробелом в таблице не видна без `UI.spaceRow` (N).
- Тексты страниц и образцов в коде — на языке урока (P).

**Проверка вводов:**

| Ввод | Где | Что выходит | Причина | Правдиво |
|---|---|---|---|---|
| `length` / `trim().length` | S4 R1 | «A» отказ, «Ali» принят | успех | — |
| `Length`, `lenght` | S4 R1 | undefined, «Rahmat, A!» | `nearLen` (A) | да |
| `length()` | S4 R1 | TypeError | `callLen` | да |
| `size()` | S4 R1 | TypeError | `other` (A) | да |
| `size`, `trim` | S4 R1 | «Rahmat, A!» | `undefLen` (A) | да |
| `.length` | S4 R1 | — | `dotTwice31` | да |
| `value.length` | S4 R1 | — | `valueTwice` | да |
| `length < 2` | S4 R1 | всегда отказ | `wholeLen` | да |
| `nameInp.value === ""`, `.length < 2`, `!nameInp.value` | S4 R2 | верно | успех | — |
| `value === ""` | S4 R2 | ReferenceError | `bareValue30` (B) | да |
| `nameInp.value = ""` | S4 R2 | поле стёрто, «Rahmat, !» | `assign` | да |
| `form.value === ""` / `form.value == null` | S4 R2 | пустое прошло / отказ всем | `formCond` (B) | да |
| `nameInp === ""` / `nameInp !== ""` | S4 R2 | пустое прошло / отказ всем | `elCond` (B) | да |
| `nameInp.value === " "` | S4 R2 | пустое прошло | `spaceStr` | да |
| `nameInp.value !== ""` | S4 R2 | наоборот | `inverted` | да |
| `nameInp.value.length < 5` | S4 R2 | «Ali» отказ | `nameCaught` | да |
| `< 2`, `<= 1`, `=== 1` | S4 R3 | верно | успех | — |
| `< 3` | S4 R3 | «Oy» короткое | `edge` | да |
| `> 2` | S4 R3 | наоборот | `dir` | да |
| `< 1` | S4 R3 | «A» прошло | `never` | да |
| `> 0` | S4 R3 | всё коротко | `always` | да |
| `= 1` | S4 R3 | тихо, всегда true | `assign3` | да |
| `=< 1` / `< = 1` | S4 R3 | — | `gtEq` / `signGap` | да |
| `textInp.value` на месте 2 | S5 | `"Kodi, …" > 20` → false | `textCmp` (C) | да |
| `nameInp.length` | S6 R1 | оба приняты | исходная поломка, `why` | да |
| `player == ""` | S6 R2 | отказ всем | `fixNo.loose` | да |
| `= ""` в `if` | S6 R3 | имя стёрто | исходная поломка, `why` | да |
| `preventDefault` только в `else` | S7 | ↻ на отказах | `preventLate` (E) | да |
| `input` у анкеты + отмена | S7 | ↻ на кнопке | `inputForm` + `evTail` (E) | да |
| `click` у анкеты + отмена | S7 | `#msg` меняется на нажатии в поле | `pressForm` (F) | да |
| `nickInp.length < 3` | S7 | короткое принято | `noLen31` | да |
| `food.length` | S7 | число вариантов | `table31` (F) | да |
| `&&` для двух граф | S7 | одна пустая — принято | `andOr` (F) | да |
| `food.value === "Taomni tanlang"` | S7 | никогда true | `dishText` | да |
| «Laqab» без проверки пустого | S7 | пустой — «kamida 3» | `orderEmpty` (F) | да |
| `< 4` в «Laqab» | S7 скрыт. | «Ali» отвергнут | `okRejected31` (G) | да |
| очистка во всех ветках | S7 | непринятая стёрта | `clearBad` | да |
| `"Ko"` в условии | S7 скрыт. | — | `byHand31` (H) | да |

**Риски длины на 360×640:**
- S2 `riddle` — около 50 слов uz, H2 `say[0]` — около 55: в норме.
- `cardGoal` «Laqab» и «Fikr» в uz и RU — по три строки.
- Плашка E2 `keep` в uz и RU — две строки.
- Таблица: «Probel bosildi» — 14 знаков; `longFb` в ячейке — переносом.

## 3. Тексты

Узбекский — первым, RU — на «ты» без рода, EN — на “you”.
- В звучащих строках нет `+ = < > / { } ( ) ;` и квадратных скобок, числа — словами.
- Ввод ученика не звучит. В голосе — только строки `OUT`.

### META, UI, OUT
```
META.lessonTitle → L3('31-dars. Formani oddiy tekshirish', 'Урок 31. Простая проверка формы', 'Lesson 31. Simple form check')
UI.spaceRow → L3('Probel bosildi', 'Нажали пробел', 'Pressed space')
UI.next → L3('Elementlar yaratamiz: createElement va append', 'Создаём элементы: createElement и append', 'Creating elements: createElement and append')
Ссылкой:
  Урок 30 — UI.pickTable, UI.didWhat, UI.tapRow, UI.typedRow, UI.sendRow, UI.pickRow, UI.enterRow, UI.reloaded, UI.formLbl, UI.trySend, UI.clickToo30, UI.now, UI.later;
  Урок 28 — строка шага erase; UI.unchecked, UI.expected, UI.got, UI.nextLesson, UI.finish — Уроки 23–27;
  JE_UI.prevented, JE_UI.reload — Урок 30; JE_UI.valueLine — Урок 28.

OUT ссылкой:
  Урок 30 — tourTitle, send, regStart, thanksPre, msgPh, lastPre, hi, thanks, orderTitle, foodLabel, osh, pizza, somsa, palov, orderBtn, noOrder, reviewTitle, reviewPh, lastReviewPre, great, nice;
  Урок 28 — namePh, ali, madina, nickPh ('Laqab' / 'Ник' / 'Nickname');
  Урок 23 — title, redErr.
OUT.needName → L3('Ismingizni yozing', 'Напиши имя', 'Type your name')
OUT.tooShort → L3('Ism juda qisqa', 'Имя слишком короткое', 'Name is too short')
OUT.min2 → L3("Ismda kamida 2 harf bo'lsin", 'В имени — хотя бы 2 буквы', 'Use at least 2 letters')
OUT.oneA → L3('A', 'А', 'A')          OUT.li → L3('li', 'ня', 'my')            // вместе = OUT.ali
OUT.short2 → L3('Oy', 'Ян', 'Al')
OUT.ko → L3('Ko', 'Ко', 'Ko')         OUT.di → L3('di', 'ди', 'di')
OUT.emptyMsg → L3("Bo'sh xabar yuborilmaydi", 'Пустое сообщение не отправить', "Empty messages can't be sent")
OUT.longWarn → L3('Xabar juda uzun', 'Сообщение слишком длинное', 'Message is too long')
OUT.longMsg → L3("Kodi, bugun birga o'ynaymiz!", 'Коди, давай сыграем вместе!', "Kodi, let's play today!")
OUT.longMsg2 → L3("Ertaga yana turnir bo'ladimi?", 'Завтра снова будет турнир?', 'Is there a match tomorrow?')
OUT.saveBtn → L3('Saqlash', 'Сохранить', 'Save')
OUT.nickPre → L3('Laqabingiz: ', 'Твой ник: ', 'Your nickname: ')            // до отправки — OUT.nickPre + "—"
OUT.needNick → L3('Laqabingizni yozing', 'Напиши ник', 'Type your nickname')
OUT.nickMin3 → L3("Laqabda kamida 3 harf bo'lsin", 'В нике — хотя бы 3 буквы', 'Use at least 3 letters')
OUT.pickFood → L3('Taomni tanlang', 'Выбери блюдо', 'Pick a dish')           // option value=""
OUT.needBoth → L3('Ismni yozing va taomni tanlang', 'Напиши имя и выбери блюдо', 'Type a name and pick a dish')
OUT.needReview → L3('Fikringizni yozing', 'Напиши отзыв', 'Write your feedback')
OUT.reviewLong → L3('Fikr juda uzun', 'Отзыв слишком длинный', 'Feedback is too long')
OUT.longFb → L3("O'yin juda qiziq ekan, rahmat!", 'Игра очень классная, спасибо!', 'The game is really fun, thanks!')
OUT.longFb2 → L3("Yangi darajalar ham qo'shing!", 'Добавьте ещё новых уровней!', 'Please add more new levels!')
Образцы третьей ступени (строки кода): «Shaharni yozing» / «Напиши город» / “Type a city”; «Juda uzun» / «Слишком длинно» / “Too long”; «Shahar: » / «Город: » / “City: ”; «Toshkent» / «Москва» / “London”.
```

### H2 — «Одна буква»
```
C.h2.say[0] → L3("O'yinchi hech narsa yozmay, darrov «Yuborish» tugmasini bossa-chi? O'tgan darsni shu savol bilan tugatgandik. Men tekshiruv qo'shdim: maydon bo'sh bo'lsa, sahifada «Ismingizni yozing» chiqadi. Ismga bitta harf yozsa-chi? Endi o'yinchi bitta harf yozib, anketani yuboradi. Sahifada nima chiqadi? Taxmin qiling!",
 'А если игрок ничего не написал и сразу нажал «Отправить»? Этим вопросом закончился прошлый урок. Я добавил проверку: если поле пустое, на странице появится «Напиши имя». А если в имени всего одна буква? Сейчас игрок напишет одну букву и отправит анкету. Что будет на странице? Угадай!',
 'But what if a player types nothing and taps Send right away? That’s the question the last lesson ended with. I added a check: if the field is empty, the page shows “Type your name”. And what if the name is just one letter? Now the player types one letter and sends the form. What will the page show? Take a guess!')
C.h2.right → L3("To'g'ri: «Rahmat, A!»", 'Верно: «Спасибо, А!»', 'Right: “Thanks, A!”')
C.h2.wrong → L3("Sahifada «Rahmat, A!» chiqdi: bitta harf ham bo'sh matn emas, tekshiruv uni o'tkazib yubordi.", 'На странице «Спасибо, А!»: одна буква — уже не пустой текст, и проверка её пропустила.', 'The page shows “Thanks, A!”: one letter isn’t empty text, so the check let it through.')
C.h2.say[1] → L3("Bo'sh anketani tekshiruv ushladi. Bitta harf esa o'tib ketdi: tekshiruv faqat bo'sh maydonni ko'radi. Demak, harflarni sanash kerak. Lekin bo'sh maydonda sanaydigan harf yo'q-ku! Harflarni sanaydigan tekshiruv bo'sh anketani sezmaydi. Shuning uchun bo'sh anketaga har doim alohida tekshiruv yozaman. Boshqacha bo'lishi mumkin emas! Yoki adashyapmanmi? Hademay ko'ramiz.",
 'Пустую анкету проверка поймала. А одна буква проскочила: проверка видит только пустое поле. Значит, буквы надо считать. Но в пустом поле считать нечего! Проверка, которая считает буквы, пустую анкету не заметит. Поэтому для пустой анкеты я всегда пишу отдельную проверку. По-другому никак! Или я ошибаюсь? Скоро увидим.',
 'The check caught the empty form. But one letter slipped through: the check only sees an empty field. So we need to count letters. But an empty field has nothing to count! A check that counts letters won’t notice an empty form. So for an empty form, I always write a separate check. No other way! Or am I wrong? We’ll soon see.')
C.h2.askDone → L3("Topishmoq: harflarni sanaydigan tekshiruv bo'sh anketani o'tkazib yuboradimi?", 'Загадка: проверка, которая считает буквы, пропустит пустую анкету?', 'Riddle: will a check that counts letters let an empty form through?')
```
В `say[0]` оба вопроса моста E1 Урока 30 стоят дословно на трёх языках.

### S1 — «Сколько букв в тексте»
```
C.s1.say → L3("Qisqa ismni ushlash uchun unda nechta harf borligini bilish kerak. Konsol va Hisobni kuzatib turing.", 'Чтобы поймать короткое имя, надо знать, сколько в нём букв. Следи за консолью и «Расчётом».', 'To catch a short name, we need to know how many letters it has. Watch the console and Calculation.')
C.s1.steps[0] → L3("Massivda length elementlar soni edi. Matnning ham length xususiyati bor, ya'ni matn uzunligi: unda nechta harf borligi. nameInp.value maydondagi matnni beradi, keyin nuqta va length. Ali ismida uchta harf, konsolda uch.",
 'У массива length — это сколько в нём элементов. У текста тоже есть length — длина текста: сколько в нём букв. nameInp.value даёт текст из поля, дальше точка и length. В имени Аня три буквы — в консоли три.',
 'For an array, length was how many elements it has. Text has a length too, the length of the text: how many letters it has. nameInp.value gives the text in the field, then a dot and length. Amy has three letters, so the console shows three.')
C.s1.steps[1] → L3("Bitta harf — bir. length so'zidan keyin qavs kerak emas: u funksiya emas, matn o'zi haqida biladigan son.", 'Одна буква — один. Скобки после length не нужны: это не функция, а число, которое текст знает о себе.', 'One letter, one. No brackets after length: it isn’t a function, it’s a number the text knows about itself.')
C.s1.steps[2] → L3("Kodi Run — sakkiz: yetti harf va o'rtadagi probel. Probel ham sanaladi, raqam bo'lsa, u ham.", 'Kodi Run — восемь: семь букв и пробел посередине. Пробел тоже считается, цифра — тоже.', 'Kodi Run is eight: seven letters and the space in the middle. Spaces count too, and so do digits.')
C.s1.steps[3] → L3("Endi harflar sonini shartga qo'yamiz: ikkitadan kam bo'lsa, anketa qabul qilinmaydi. Bitta harf ikkitadan kam, shart true. Sahifada ogohlantirish chiqdi, harf esa maydonda qoldi.",
 'Теперь число букв — в условие: меньше двух — анкету не принимаем. Одна буква меньше двух, условие true. На странице предупреждение, а буква осталась в поле.',
 'Now the number of letters goes into the condition: fewer than two, and we don’t accept the form. One letter is fewer than two, so the condition is true. The page shows a warning, and the letter stays in the field.')
C.s1.steps[4] → L3("O'yinchi ismini to'ldirib, yana yubordi. Endi uchta harf, shart false: anketa qabul qilindi.", 'Игрок дописал имя и отправил снова. Теперь три буквы, условие false — анкета принята.', 'The player finished the name and sent it again. Now it’s three letters, the condition is false, and the form is accepted.')
C.s1.help[0] → L3("Konsol va Hisobga qarang: har bir ism uchun qaysi son chiqyapti?", 'Смотри в консоль и «Расчёт»: какое число выходит для каждого имени?', 'Look at the console and Calculation: which number comes out for each name?')
C.s1.help[1] → L3("Maydondagi matn, nuqta, length — unda nechta harf bor, probel ham sanaladi. Qavs kerak emas.", 'Текст из поля, точка, length — сколько в нём букв, пробел тоже считается. Скобки не нужны.', 'The text in the field, a dot, length: how many letters it has, spaces included. No brackets.')
C.s1.help[2] → L3("Hayotda: anketada «o'n harfdan oshmasin» deyilsa, odam harflarni ko'z bilan sanaydi. Bu yerda ularni matnning o'zi sanaydi.", 'В жизни: если в анкете написано «не больше десяти букв», человек считает буквы глазами. А здесь их считает сам текст.', 'In real life: if a form says “no more than ten letters”, a person counts them by eye. Here, the text counts them itself.')
```

### S2 — «Что будет на странице?»
```
C.s2.say → L3("Endi tekshiruvning o'zini sinaymiz. Har safar oldin taxmin qiling: sahifada nima chiqadi?", 'Теперь испытаем саму проверку. Каждый раз сначала угадай: что будет на странице?', 'Now let’s test the check itself. Each time, guess first: what will the page show?')
C.s2.ask → L3("Sahifada qaysi matn chiqadi?", 'Какой текст появится на странице?', 'Which text will appear on the page?')
// R1 — length < 2, отправка пустой анкеты
C.s2.rounds[0].right → L3("Bo'sh anketa ham ushlanishini sezdingiz!", 'Заметно: пустая анкета тоже поймана!', 'You saw that the empty form gets caught too!')
C.s2.rounds[0].no.kodi → L3("Anketa qabul qilinmadi — men esa o'tib ketadi, deb o'ylagandim. Hisobga qarang: bo'sh maydonda harflar soni nechta?", 'Анкету не приняли — а я думал, проскочит. Посмотри в «Расчёт»: сколько букв у пустого поля?', 'The form wasn’t accepted, and I thought it would slip through. Look at Calculation: how many letters does an empty field have?')
C.s2.rounds[0].no.err → L3("Qizil xabar yo'q: bo'sh matnning ham length xususiyati bor.", 'Красного нет: у пустого текста тоже есть length.', 'No red: empty text has a length too.')
C.s2.rounds[0].no.none → L3("Funksiya chaqirildi — Hodisalar bo'limida submit va send chaqiruvi bor. Shart ishladi.", 'Функция вызвалась — в «Событиях» есть submit и вызов send. Условие сработало.', 'The function was called: Events shows submit and a send call. The condition worked.')
C.s2.rounds[0].twin.why → L3("Probel ham sanaladi: length bir, ikkitadan kam. Bunday maydonni bo'sh deb bo'lmaydi, lekin unda ism ham yo'q.", 'Пробел тоже считается: length один, меньше двух. Пустым такое поле не назовёшь, но и имени в нём нет.', 'A space counts too: length is one, fewer than two. You can’t call that field empty, but there’s no name in it either.')
C.s2.rounds[0].hints[0] → L3("Bo'sh maydonda harflar soni nechta? U ikkitadan kammi?", 'Сколько букв в пустом поле? Это меньше двух?', 'How many letters are in an empty field? Is that fewer than two?')
C.s2.rounds[0].hints[1] → L3("Bo'sh matnda harf yo'q. Unda uzunlik nechaga teng va bu son ikkitadan kammi?", 'В пустом тексте букв нет. Чему тогда равна длина и меньше ли это двух?', 'Empty text has no letters. So what’s its length, and is that fewer than two?')
C.s2.riddle → L3("Nol ham son ekan-ku! Bo'sh maydonning ham harflar soni bor, u nol. Nol ikkitadan kam, shart true bo'ldi — bo'sh anketa ham ushlandi. Bitta tekshiruv ikkalasini ham ushlaydi: bo'sh maydonni ham, bitta harfni ham. Ikkita tekshiruv faqat har biriga o'z ogohlantirishi kerak bo'lganda yoziladi.",
 'Ноль — тоже число! У пустого поля тоже есть число букв — ноль. Ноль меньше двух, условие true — и пустая анкета поймана. Одна проверка ловит и пустое поле, и одну букву. Две проверки пишут, только когда каждому случаю нужно своё предупреждение.',
 'Zero is a number too! An empty field has a number of letters as well: zero. Zero is fewer than two, the condition is true, and the empty form is caught. One check catches both the empty field and a single letter. You write two checks only when each case needs its own warning.')
// R2 — preventDefault только в else, пустая анкета
C.s2.rounds[1].right → L3("Yo'qolib qolgan ogohlantirishni ko'rdingiz!", 'Пропавшее предупреждение — замечено!', 'You spotted the warning that vanished!')
C.s2.rounds[1].no.stays → L3("Ogohlantirish bir lahza turdi, xolos: bu yo'lda preventDefault yo'q — sahifa qaytadan ochildi.", 'Предупреждение было лишь миг: в этой ветке нет preventDefault — страница открылась заново.', 'The warning lasted only a moment: this branch has no preventDefault, so the page opened again.')
C.s2.rounds[1].no.thanks → L3("Bo'sh maydon birinchi yo'lga tushdi — «Rahmat» matnigacha navbat kelmadi.", 'Пустое поле попало в первую ветку — до «Спасибо» дело не дошло.', 'The empty field went into the first branch, so “Thanks” never got its turn.')
C.s2.rounds[1].no.err2 → L3("Qizil xabar yo'q: bu yo'lda odatiy ishni bekor qiladigan buyruq yo'q, xolos.", 'Красного нет: просто в этой ветке нет команды, которая отменяет обычное действие.', 'No red: this branch just has no command that cancels the default action.')
C.s2.rounds[1].twin.why → L3("Ism bilan kod else yo'liga o'tdi — u yerda preventDefault bor, sahifa joyida qoldi.", 'С именем код пошёл в ветку else — там есть preventDefault, страница на месте.', 'With a name, the code went into the else branch: it has preventDefault, so the page stayed put.')
C.s2.rounds[1].why → L3("Odatiy ishni bekor qilish har qanday anketaga kerak: qabul qilinganiga ham, qilinmaganiga ham. Shuning uchun preventDefault funksiyaning eng boshida turadi. Aks holda qabul qilinmagan anketa sahifani qaytadan ochadi va ogohlantirish yo'qoladi.",
 'Отмена обычного действия нужна любой анкете — и принятой, и непринятой. Поэтому preventDefault стоит в самом начале функции. Иначе непринятая анкета открывает страницу заново, и предупреждение пропадает.',
 'Every form needs the default action cancelled, accepted or not. That’s why preventDefault goes at the very start of the function. Otherwise a refused form opens the page again, and the warning disappears.')
C.s2.rounds[1].hints[0] → L3("Bo'sh maydon qaysi yo'lga tushadi? U yerda sahifaning qaytadan ochilishini to'xtatadigan qator bormi?", 'В какую ветку попадёт пустое поле? Есть ли там строка, которая не даст странице открыться заново?', 'Which branch does the empty field go into? Is there a line there that stops the page from opening again?')
C.s2.rounds[1].hints[1] → L3("preventDefault faqat else yo'lida. Bo'sh anketada u bajariladimi?", 'preventDefault — только в ветке else. Выполнится ли он для пустой анкеты?', 'preventDefault is only in the else branch. Does it run for an empty form?')
// R3 — сначала length < 2, потом === ""
C.s2.rounds[2].right → L3("Qaysi shart birinchi turganini hisobga oldingiz!", 'Ты учёл, какое условие стоит первым!', 'You noticed which condition comes first!')
C.s2.rounds[2].no.second → L3("Birinchi shartning o'zi true bo'ldi — ikkinchisiga navbat kelmadi: u so'ralmadi.", 'Первое условие уже true — до второго очередь не дошла: оно не спрашивалось.', 'The first condition was already true, so the second never got its turn: it wasn’t asked.')
C.s2.rounds[2].no.both → L3("Faqat bitta yo'l bajariladi — sharti true bo'lgan birinchisi.", 'Выполняется только одна ветка — первая, где условие true.', 'Only one branch runs: the first one whose condition is true.')
C.s2.rounds[2].no.thanks3 → L3("Bo'sh maydon ham ikkitadan qisqa: birinchi shart true.", 'Пустое поле тоже короче двух: первое условие true.', 'An empty field is also shorter than two: the first condition is true.')
C.s2.rounds[2].twin.why → L3("Endi bo'sh maydon birinchi tekshiriladi va o'z ogohlantirishini oladi.", 'Теперь пустое поле проверяется первым и получает своё предупреждение.', 'Now the empty field is checked first and gets its own warning.')
C.s2.rounds[2].why → L3("Sharti true bo'lgan birinchi yo'l yutadi. Bo'sh maydon qisqa ham, shuning uchun unga o'z ogohlantirishi kerak bo'lsa, uni yuqoriroqda tekshiramiz.", 'Выигрывает первая ветка, где условие true. Пустое поле — ещё и короткое, поэтому, если ему нужно своё предупреждение, его проверяют выше.', 'The first branch whose condition is true wins. An empty field is also short, so if it needs its own warning, we check it higher up.')
C.s2.rounds[2].hints[0] → L3("Bo'sh maydonda birinchi shart nima beradi: true yoki false?", 'Что даёт первое условие для пустого поля: true или false?', 'What does the first condition give for an empty field: true or false?')
C.s2.rounds[2].hints[1] → L3("Bitta shart true bo'lsa, pastdagilari so'raladimi?", 'Если одно условие true, спрашиваются ли те, что ниже?', 'If one condition is true, are the ones below it asked?')
C.s2.hint3 → текст C.s2.hint3 Урока 29 («Yonib turgan bashoratga qarang va unga kodning qaysi qatori olib kelishini toping.»)
C.s2.twinNo → L3("Hisobga va sahifa oynasiga qarang.", 'Смотри на «Расчёт» и окно страницы.', 'Look at Calculation and the page window.')
C.s2.ok → L3("Endi tekshiruv nima qilishini oldindan aytib bera olasiz!", 'Теперь ты заранее скажешь, что сделает проверка!', 'Now you can tell ahead of time what the check will do!')
```

### S3 — «Проверка целиком»
```
C.s3.say → L3("Endi to'liq tekshiruvni ko'ramiz: bo'sh anketaga bitta ogohlantirish, qisqa ismga boshqasi. Shartlar yonida true yoki false chiqadi — kuzatib turing.", 'Теперь полная проверка: пустой анкете — одно предупреждение, короткому имени — другое. У условий появится true или false — следи.', 'Now the full check: one warning for an empty form, another for a short name. Watch for true or false next to the conditions.')
C.s3.steps[0] → L3("preventDefault eng tepada: anketa qabul qilinsa ham, qilinmasa ham sahifa joyida qoladi. Undan keyin uchta yo'l: bo'sh, qisqa yoki yaxshi.", 'preventDefault — в самом начале: примут анкету или нет, страница останется на месте. Дальше три пути: пусто, коротко или хорошо.', 'preventDefault comes first: whether the form is accepted or not, the page stays put. Then there are three paths: empty, short or good.')
C.s3.steps[1] → L3("Bo'sh anketa birinchi shartga tushdi va o'z ogohlantirishini oldi. Qolgan shartlar so'ralmadi.", 'Пустая анкета попала в первое условие и получила своё предупреждение. Остальные условия не спрашивались.', 'The empty form hit the first condition and got its own warning. The other conditions weren’t asked.')
C.s3.steps[2] → L3("Bitta harf bo'sh emas, birinchi shart false. Ikkinchisi true: ism juda qisqa. Yozilgan harf maydonda qoldi, o'yinchi uni tuzatib oladi.", 'Одна буква — не пусто, первое условие false. Второе true: имя слишком короткое. Буква осталась в поле — игрок её исправит.', 'One letter isn’t empty, so the first condition is false. The second is true: the name is too short. The letter stays in the field so the player can fix it.')
C.s3.steps[3] → L3("Ikkala shart false, anketa qabul qilindi. Rahmat aytdik va maydonni tozaladik — keyingi o'yinchi yozsin. Qabul qilmasak, maydonni tozalamaymiz. Qabul qilsak, tozalaymiz.", 'Оба условия false — анкета принята. Сказали «Спасибо» и очистили поле для следующего игрока. Не приняли — поле не трогаем, приняли — очищаем.', 'Both conditions are false, so the form is accepted. We said thanks and cleared the field for the next player. If we don’t accept a form, we leave the field alone; if we accept it, we clear it.')
C.s3.help[0] → L3("Shartlar yoniga qarang: har bir yuborishda qaysi biri true?", 'Смотри на условия: какое из них true на каждой отправке?', 'Look next to the conditions: which one is true on each send?')
C.s3.help[1] → L3("Odatiy ishni bekor qilish — birinchi qatorda. Bo'sh maydon qisqadan oldin tekshiriladi. Maydon faqat qabul qilingan anketada tozalanadi.", 'Отмена — первой строкой. Пустое проверяют раньше короткого. Поле очищают только у принятой анкеты.', 'Cancelling comes on the first line. Empty is checked before short. The field is cleared only for an accepted form.')
C.s3.help[2] → L3("Hayotda: kirishdagi qorovul oldin chiptangiz bor-yo'qligiga qaraydi, keyin — o'sha chiptami-yo'qmi. Chipta bo'lmasa, «chiptani ko'rsating» deydi, «chipta boshqa» demaydi.", 'В жизни: охранник на входе сначала смотрит, есть ли билет вообще, потом — тот ли он. Нет билета — «покажите билет», а не «билет не тот».', 'In real life: a guard at the door first checks whether you have a ticket at all, then whether it’s the right one. No ticket means “show your ticket”, not “wrong ticket”.')
```

### S4 — «Турнир проверяет анкету»
```
C.s4.say → L3("Endi tekshiruvni o'zingiz yozasiz: turnir bo'sh va qisqa ismlarni qabul qilmasin.", 'Теперь проверку пишешь ты: пусть турнир не принимает пустые и короткие имена.', 'Now you write the check: the tournament shouldn’t accept empty or short names.')
// R1 — if (nameInp.value.¤ < 2) {
C.s4.rounds[0].ask → L3("Maydondagi matnda nechta harf borligini beradigan so'zni yozing", 'Впиши слово, которое даёт, сколько букв в тексте поля', 'Type the word that gives how many letters the field’s text has')
C.s4.rounds[0].goal → L3("Kerak: «A» — ogohlantirish, «Ali» — «Rahmat, Ali!»", 'Нужно: «А» — предупреждение, «Аня» — «Спасибо, Аня!»', 'Goal: “A” gets a warning, “Amy” gets “Thanks, Amy!”')
C.s4.rounds[0].msgs.dotTwice31 → L3("Nuqta allaqachon turibdi. Faqat so'zning o'zini yozing.", 'Точка уже стоит. Впиши только само слово.', 'The dot is already there. Type just the word itself.')
C.s4.rounds[0].msgs.valueTwice → L3("value qatorda bor: u maydondagi matnni beradi. Nuqtadan keyin bu matnda nechta harf borligini so'rang.", 'value уже в строке — это текст из поля. После точки спроси, сколько в нём букв.', 'value is already in the line: it gives the field’s text. After the dot, ask how many letters that text has.')
C.s4.rounds[0].msgs.wholeLen → L3("Bu yerga bitta so'z yoziladi: solishtirish belgisi va son allaqachon turibdi.", 'Сюда одно слово: знак сравнения и число уже стоят.', 'One word goes here: the comparison sign and the number are already there.')
C.s4.rounds[0].msgs.callLen → L3("Qizil xabar chiqdi: harflar soni buyruq emas, son. Undan keyin qavs qo'yilmaydi — massivlardagidek.", 'Красное: число букв — не команда, а число. Скобки после него не ставят — как у массива.', 'Red: the number of letters isn’t a command, it’s a number. No brackets after it, just like with arrays.')
C.s4.rounds[0].msgs.nearLen → L3("Harflar boshqacha: matnda bunday xususiyat yo'q, undefined chiqdi, shart false bo'ldi va bitta harf o'tib ketdi. Nomni harfma-harf tekshiring — massivlar darsidagi so'z.", 'Буквы не те: у текста такого свойства нет — undefined, условие false, и одна буква прошла. Проверь имя буква в букву — это слово из урока про массивы.', 'The letters are off: text has no such property, so it’s undefined, the condition is false, and one letter slipped through. Check the name letter by letter: it’s the word from the arrays lesson.')
C.s4.rounds[0].msgs.undefLen → L3("Bitta harf o'tib ketdi: shart false bo'ldi. Hisobga qarang — ikki bilan nima solishtirildi?", 'Одна буква прошла: условие false. Посмотри в «Расчёт» — что сравнили с двумя?', 'One letter slipped through: the condition was false. Look at Calculation: what was compared with two?')
C.s4.rounds[0].hints[0] → L3("Matndan nechta harf borligini qanday so'raymiz?", 'Как спросить у текста, сколько в нём букв?', 'How do we ask text how many letters it has?')
C.s4.rounds[0].hints[1] → L3("Massivdan nechta element borligini qaysi so'z bilan so'ragan edik?", 'Каким словом мы спрашивали у массива, сколько в нём элементов?', 'Which word did we use to ask an array how many elements it has?')
C.s4.rounds[0].hints[2] → L3("Namunaga qarang: unda boshqa maydon, boshqa belgi va boshqa son.", 'Посмотри на образец: там другое поле, другой знак и другое число.', 'Look at the example: a different field, a different sign and a different number.')     // образец: if (cityInp.value.length > 15) {
C.s4.rounds[0].right → L3("Matn o'z harflarini sanadi!", 'Текст сам посчитал свои буквы!', 'The text counted its own letters!')
// R2 — if (¤) {
C.s4.rounds[1].ask → L3("Shartni yozing: maydon bo'sh", 'Впиши условие: поле пустое', 'Type the condition: the field is empty')
C.s4.rounds[1].goal → L3("Kerak: bo'sh — «Ismingizni yozing», «Ali» — «Rahmat, Ali!»", 'Нужно: пусто — «Напиши имя», «Аня» — «Спасибо, Аня!»', 'Goal: empty gets “Type your name”, “Amy” gets “Thanks, Amy!”')
C.s4.rounds[1].msgs.wholeIf → L3("Bu yerga faqat shart yoziladi: if va qavslar allaqachon turibdi.", 'Сюда — только условие: if и скобки уже стоят.', 'Only the condition goes here: if and the brackets are already there.')
C.s4.rounds[1].msgs.bareValue30 — Урок 30, дословно
C.s4.rounds[1].msgs.noBox31 → L3("Bunday quti yo'q — qizil xabar chiqdi. Maydon qaysi qutida turganini yuqori qatorlardan toping.", 'Такой коробки нет — красное. Найди в верхних строках, в какой коробке лежит поле.', 'There’s no such box, so there’s red. Find in the top lines which box holds the field.')
C.s4.rounds[1].msgs.assign → L3("Bitta tenglik belgisi solishtirmaydi, qiymat qo'yadi: shart maydonga yangi qiymat yozib qo'ydi.", 'Один знак равно не сравнивает, а кладёт: условие записало в поле новое значение.', 'One equals sign doesn’t compare, it puts a value in: the condition wrote a new value into the field.')
C.s4.rounds[1].msgs.formCond → L3("Anketaning o'zida value yo'q, u undefined beradi. Yozilgan matn maydonning value xususiyatida.", 'У самой анкеты value нет — выходит undefined. Напечатанное лежит в value поля.', 'The form itself has no value, so it gives undefined. What’s typed is in the field’s value.')
C.s4.rounds[1].msgs.elCond → L3("Bu maydonning o'zi, undagi matn emas: maydon bo'sh matnga hech qachon teng bo'lmaydi.", 'Это само поле, а не текст в нём: поле никогда не равно пустому тексту.', 'That’s the field itself, not its text: a field is never equal to empty text.')
C.s4.rounds[1].msgs.spaceStr → L3("Qo'shtirnoq ichida probel bor — bu bo'sh matn emas. Bo'sh maydonda qo'shtirnoqlar orasida hech narsa yo'q.", 'В кавычках пробел — это не пустой текст. У пустого поля между кавычками ничего нет.', 'There’s a space in the quotes, and that isn’t empty text. For an empty field, there’s nothing between the quotes.')
C.s4.rounds[1].msgs.inverted → L3("Teskari chiqdi: ismga — «Ismingizni yozing», bo'sh anketaga — «Rahmat». Shart ag'darilib qolgan.", 'Вышло наоборот: имени — «Напиши имя», пустой анкете — «Спасибо». Условие перевёрнуто.', 'It came out backwards: the name got “Type your name”, the empty form got “Thanks”. The condition is flipped.')
C.s4.rounds[1].msgs.nameCaught → L3("Ismi bor anketa ham qabul qilinmadi. Shart faqat bo'sh maydonni ushlashi kerak.", 'Не приняли и анкету с именем. Условие должно ловить только пустое поле.', 'The form with a name wasn’t accepted either. The condition should catch only an empty field.')
C.s4.rounds[1].msgs.emptyMissed → L3("Bo'sh anketa o'tib ketdi: ismsiz «Rahmat» chiqdi.", 'Пустая анкета прошла: «Спасибо» без имени.', 'The empty form slipped through: “Thanks” with no name.')
C.s4.rounds[1].hints[0] → L3("Maydon bo'sh bo'lsa, value ichida nima turadi?", 'Что лежит в value, когда поле пустое?', 'What’s in value when the field is empty?')
C.s4.rounds[1].hints[1] → L3("Qaysi belgi solishtiradi — bitta tenglikmi yoki uchta? Qo'shtirnoqlar orasida nima bo'lishi kerak?", 'Какой знак сравнивает — один знак равно или три? И что должно быть между кавычками?', 'Which sign compares: one equals sign or three? And what should be between the quotes?')
C.s4.rounds[1].hints[2] → L3("Namunaga qarang: unda boshqa maydon va boshqa matn.", 'Посмотри на образец: там другое поле и другой текст.', 'Look at the example: a different field and different text.')     // образец: if (cityInp.value === "Toshkent") {
C.s4.rounds[1].right → L3("Bo'sh anketa endi o'tmaydi!", 'Пустая анкета больше не пройдёт!', 'The empty form won’t get through anymore!')
// R3 — } else if (nameInp.value.length ¤) {
C.s4.rounds[2].ask → L3("Davom ettiring: ism ikki harfdan qisqa", 'Допиши: имя короче двух букв', 'Finish it: the name is shorter than two letters')
C.s4.rounds[2].goal → L3("Kerak: «A» — «Ism juda qisqa», ikki harf va undan ko'p — qabul", 'Нужно: «А» — «Имя слишком короткое», две буквы и больше — принимаем', 'Goal: “A” gets “Name is too short”, two letters or more are accepted')
C.s4.rounds[2].msgs.wholeLen3 → L3("Bu yerga faqat belgi va son yoziladi: harflar soni allaqachon turibdi.", 'Сюда — только знак и число: число букв уже стоит.', 'Only the sign and the number go here: the number of letters is already there.')
C.s4.rounds[2].msgs.gtEq — Урок 12; signGap — Урок 19
C.s4.rounds[2].msgs.assign3 → L3("Bitta tenglik belgisi solishtirmaydi: shart harflar sonini hech narsa bilan solishtirmadi.", 'Один знак равно не сравнивает: условие ни с чем не сравнило число букв.', 'One equals sign doesn’t compare: the condition didn’t compare the number of letters with anything.')
C.s4.rounds[2].msgs.edge → L3("Ikki harfli ism qisqa deb topildi. Qoidaga ko'ra ikki harf yetarli.", 'Имя из двух букв назвали коротким. По правилу двух букв уже хватает.', 'A two-letter name was called short. By the rule, two letters are enough.')
C.s4.rounds[2].msgs.dir → L3("Teskari chiqdi: uzun ism «qisqa» bo'ldi, bitta harf esa o'tib ketdi. Belgi qaysi tomonga qarab turibdi?", 'Наоборот: длинное имя — «короткое», а одна буква прошла. Куда смотрит знак?', 'Backwards: a long name was called “short”, and one letter slipped through. Which way is the sign pointing?')
C.s4.rounds[2].msgs.never → L3("Bitta harf o'tib ketdi: shart uni ushlamadi.", 'Одна буква прошла — условие её не поймало.', 'One letter slipped through: the condition didn’t catch it.')
C.s4.rounds[2].msgs.always → L3("Har qanday ism qisqa deb topildi.", 'Любое имя назвали коротким.', 'Every name was called short.')
C.s4.rounds[2].hints[0] → L3("Nechta harf hali kam? Qaysi sondan kam?", 'Сколько букв — ещё мало? Меньше какого числа?', 'How many letters is still too few? Fewer than what number?')
C.s4.rounds[2].hints[1] → L3("Qaysi belgi kerak — kichikmi yoki katta? Ikki harfli ism mos keladimi?", 'Какой знак нужен — «меньше» или «больше»? Подходит ли имя из двух букв?', 'Which sign do you need, less-than or greater-than? Does a two-letter name fit?')
C.s4.rounds[2].hints[2] → = R1 hints[2]     // образец: } else if (cityInp.value.length > 15) {
C.s4.rounds[2].right → L3("Chegara joyida!", 'Граница на месте!', 'The limit is right!')
C.s4.ok → L3("Turnir endi bo'sh va qisqa ismlarni qabul qilmaydi!", 'Турнир больше не принимает пустые и короткие имена!', 'The tournament no longer accepts empty or short names!')
```

### S5 — «Чат с Коди»
```
C.s5.say → L3("Kodi bilan chatga ham tekshiruv kerak: bo'sh xabar ham, juda uzun xabar ham ketmasin. Tekshiruvni bo'laklardan yig'ing.", 'Чату с Коди тоже нужна проверка: ни пустое, ни слишком длинное сообщение уходить не должно. Собери проверку из кусочков.', 'The chat with Kodi needs a check too: no empty messages and no very long ones. Build the check from pieces.')
C.s5.ask → L3("Chat tekshiruvini yig'ing", 'Собери проверку чата', 'Build the chat check')
C.s5.goal → L3("Kerak: bo'sh — yuborilmaydi, 20 harfdan uzun — yuborilmaydi, qolgani — «Oxirgi xabar: …», maydon tozalanadi", 'Нужно: пустое не отправляется, длиннее 20 букв — тоже, остальное — «Последнее сообщение: …», поле очищается', 'Goal: empty isn’t sent, longer than 20 letters isn’t sent, everything else gives “Last message: …”, and the field clears')
C.s5.msgs.lenEmpty → L3("Bu harflar soni — son. U bo'sh matnga hech qachon teng emas: bo'sh xabar ketib qolardi.", 'Это число букв — число. Пустому тексту оно не равно никогда: пустое сообщение ушло бы.', 'That’s the number of letters, a number. It’s never equal to empty text, so an empty message would go through.')
C.s5.msgs.formPiece31 → L3("Bu chatning o'zi — unda value yo'q, undefined bo'sh matnga teng emas: bo'sh xabar ketib qolardi.", 'Это сам чат — у него нет value, а undefined не равно пустому тексту: пустое сообщение ушло бы.', 'That’s the chat form itself: it has no value, and undefined isn’t equal to empty text, so an empty message would go through.')
C.s5.msgs.elPiece31 → L3("Bu maydonning o'zi: u bo'sh matnga teng bo'lmaydi, bo'sh xabar ketib qolardi.", 'Это само поле: оно не равно пустому тексту, и пустое сообщение ушло бы.', 'That’s the field itself: it isn’t equal to empty text, so an empty message would go through.')
C.s5.msgs.p1 → L3("Bo'sh matn bilan nimani solishtiramiz?", 'Что сравниваем с пустым текстом?', 'What do we compare with empty text?')
C.s5.msgs.textCmp → L3("Bu matnning o'zi, harflar soni emas: uni yigirma bilan solishtirsa, shart false chiqadi va uzun xabar ham ketib qolardi.", 'Это сам текст, а не число букв: если сравнить его с двадцатью, выйдет false, и длинное сообщение тоже ушло бы.', 'That’s the text itself, not the number of letters: compare it with twenty and you get false, so a long message would go through too.')
C.s5.msgs.elLen → L3("Maydonning o'zida length yo'q — undefined, uzun xabar ketib qolardi.", 'У самого поля нет length — undefined, и длинное ушло бы.', 'The field itself has no length: it’s undefined, so a long message would go through.')
C.s5.msgs.callPiece → L3("Qavs bilan qizil xabar chiqardi: harflar soni buyruq emas.", 'Со скобками будет красное: число букв — не команда.', 'With brackets you’d get red: the number of letters isn’t a command.')
C.s5.msgs.p2 → L3("Yigirma bilan nimani solishtiramiz?", 'Что сравниваем с двадцатью?', 'What do we compare with twenty?')
C.s5.msgs.clearMsg → L3("Bu xabarni o'chiradi, maydonni emas: «Oxirgi xabar» yo'qolardi, matn esa maydonda qolardi.", 'Это стирает сообщение, а не поле: «Последнее сообщение» пропало бы, а текст остался бы в поле.', 'That wipes the message, not the field: “Last message” would vanish, and the text would stay in the field.')
C.s5.msgs.noAssign → L3("Bu faqat o'qiydi — maydon tozalanmaydi.", 'Это только читает — поле не очистится.', 'That only reads: the field won’t clear.')
C.s5.msgs.p3 → L3("Yuborilgandan keyin maydonni qanday tozalaymiz?", 'Как очистить поле после отправки?', 'How do we clear the field after sending?')
C.s5.hints[0] → L3("Bo'sh matn bilan nima, yigirma bilan nima solishtiriladi va oxirida maydon bilan nima qilinadi?", 'Что сравнивают с пустым текстом, что — с двадцатью и что делают с полем в конце?', 'What’s compared with empty text, what’s compared with twenty, and what happens to the field at the end?')
C.s5.hints[1] → L3("Qayerda matnning o'zi, qayerda uning harflar soni? Maydonga bo'shliqni qanday qo'yamiz?", 'Где сам текст, а где число его букв? Как положить в поле пустоту?', 'Where’s the text itself, and where’s its number of letters? How do we put emptiness into the field?')
C.s5.hints[2] → L3("Namunaga qarang: unda boshqa maydon va boshqa son.", 'Посмотри на образец: там другое поле и другое число.', 'Look at the example: a different field and a different number.')
C.s5.hintLit — Урок 28
C.s5.ok → L3("Chat faqat yuborishga arziydigan xabarni o'tkazyapti!", 'Чат пропускает только то, что стоит отправить!', 'The chat only lets through what’s worth sending!')
```

### S6 — «Найди и почини»
```
C.s6.say → L3("Uchta tekshiruv o'z ishini qilmayapti. Qizil xabar chiqmaydi, shuning uchun izni jadval va Hisobdan qidiramiz!", 'Три проверки не делают свою работу. Красного не будет — ищем следы в таблице и «Расчёте»!', 'Three checks aren’t doing their job. There’s no red, so we look for clues in the table and Calculation!')
C.s6.rounds[0].goal → = C.s4.rounds[0].goal
C.s6.rounds[1].goal, rounds[2].goal → = C.s4.rounds[1].goal
// R1 — nameInp.length
C.s6.rounds[0].fixNo.call → L3("Qavs bilan qizil xabar chiqdi: length buyruq emas.", 'Со скобками — красное: length не команда.', 'With brackets there’s red: length isn’t a command.')
C.s6.rounds[0].fixNo.case → L3("Katta harf bilan ham maydonda bunday xususiyat yo'q — yana undefined.", 'С большой буквы у поля такого свойства тоже нет — снова undefined.', 'With a capital letter, the field still has no such property: undefined again.')
C.s6.msgOk → L3("Bu qator to'g'ri. Hisobga qarang: shart nimani solishtiryapti?", 'Эта строка верна. Посмотри в «Расчёт»: что сравнивает условие?', 'This line is fine. Look at Calculation: what is the condition comparing?')
C.s6.rounds[0].why → L3("Maydonning o'zida length yo'q: undefined, shart false. Harflar soni maydondagi matnda: oldin value, keyin length.", 'У самого поля нет length: undefined, условие false. Число букв — у текста в поле: сначала value, потом length.', 'The field itself has no length: undefined, so the condition is false. The number of letters belongs to the field’s text: value first, then length.')
C.s6.rounds[0].right → L3("Bitta harf endi o'tmaydi!", 'Одна буква больше не проскочит!', 'One letter won’t slip through anymore!')
C.s6.rounds[0].hint1 → L3("Bitta harf o'tib ketdi. Shart nimani solishtiryapti — Hisobga qarang.", 'Одна буква прошла. Что сравнивает условие — посмотри в «Расчёт».', 'One letter slipped through. Look at Calculation to see what the condition compares.')
C.s6.rounds[0].hint2 → L3("Maydonning o'zida length bormi? U nimada bor?", 'Есть ли length у самого поля? У чего он есть?', 'Does the field itself have a length? What does?')
// R2 — let player = nameInp.value; вне функции
C.s6.rounds[1].fixNo.loose → L3("Ikkita tenglik belgisi bilan ham player o'sha-o'sha: u bir marta, ishga tushganda o'qilgan.", 'С двумя знаками равно player тот же: его прочитали один раз, при запуске.', 'With two equals signs, player is still the same: it was read once, on Run.')
C.s6.rounds[1].fixNo.space → L3("Endi bo'sh anketaga «Rahmat» chiqadi: player bo'sh matn, probel emas.", 'Теперь пустая анкета получит «Спасибо»: player — пустой текст, а не пробел.', 'Now an empty form gets “Thanks”: player is empty text, not a space.')
C.s6.msgOk2 → L3("Bu qatorning o'zi to'g'ri: u maydonni ishga tushganda o'qiydi. Shart nimani tekshirayotganiga qarang.", 'Сама строка верна: она читает поле при запуске. Посмотри, что проверяет условие.', 'This line is fine on its own: it reads the field on Run. Look at what the condition checks.')
C.s6.rounds[1].why → L3("player maydonni bir marta, ishga tushganda o'qidi — o'shanda maydon bo'sh edi. Yuborilgan lahzada maydonda nima borligini tekshirish kerak, buni funksiya ichida qilamiz.", 'player прочитал поле один раз, при запуске, — тогда оно было пустым. Проверять надо то, что в поле в момент отправки, — внутри функции.', 'player read the field once, on Run, when it was empty. We need to check what’s in the field at the moment of sending, inside the function.')
C.s6.rounds[1].right → L3("Endi tekshiruv yuborilgan lahzadagi ismni ko'ryapti!", 'Теперь проверка видит имя в момент отправки!', 'Now the check sees the name at the moment of sending!')
C.s6.rounds[1].hint1 → L3("Hatto ismni ham qabul qilmayapti. Shart tekshirayotgan narsa qachon o'qilgan?", 'Даже имя не принимают. Когда прочитали то, что проверяет условие?', 'Even the name isn’t accepted. When was the thing the condition checks read?')
C.s6.rounds[1].hint2 → L3("Maydon qachon bo'sh edi — ishga tushgandami yoki yuborilgandami?", 'Когда поле было пустым — при запуске или при отправке?', 'When was the field empty: on Run or on sending?')
// R3 — if (nameInp.value = "") {
C.s6.rounds[2].fixNo.space3 → L3("Qo'shtirnoqda probel — bo'sh anketaga «Rahmat» chiqadi.", 'В кавычках пробел — пустая анкета получит «Спасибо».', 'There’s a space in the quotes, so an empty form gets “Thanks”.')
C.s6.rounds[2].fixNo.el → L3("Maydonning o'zi bo'sh matnga teng emas — bo'sh anketa o'tib ketadi.", 'Само поле не равно пустому тексту — пустая анкета пройдёт.', 'The field itself isn’t equal to empty text, so an empty form gets through.')
C.s6.msgOk3 → L3("Bu qator to'g'ri. Hisobga qarang: shart qatorida maydon bilan nima bo'ldi?", 'Строка верна. Посмотри в «Расчёт»: что случилось с полем на строке условия?', 'This line is fine. Look at Calculation: what happened to the field on the condition line?')
C.s6.rounds[2].why → L3("Bitta tenglik belgisi qiymat qo'yadi: shart maydonga bo'sh matn yozdi va ism yo'qoldi. Uchta tenglik belgisi bilan solishtiriladi.", 'Один знак равно кладёт значение: условие записало в поле пустоту, и имя пропало. Сравнивают тремя знаками.', 'One equals sign puts a value in: the condition wrote emptiness into the field, and the name vanished. Comparing takes three.')
C.s6.rounds[2].right → L3("Ism endi o'chmayapti!", 'Имя больше не стирается!', 'The name doesn’t get wiped anymore!')
C.s6.rounds[2].hint1 → L3("Ism maydondan yo'qoldi. Uni qaysi qator o'zgartirdi?", 'Имя исчезло из поля. Какая строка его поменяла?', 'The name vanished from the field. Which line changed it?')
C.s6.rounds[2].hint2 → L3("Nechta tenglik belgisi solishtiradi?", 'Сколько знаков равно сравнивают?', 'How many equals signs compare?')
C.s6.hint3Line, C.s6.hint3 — Урок 25
C.s6.ok → L3("Uchala tekshiruv yana halol ishlayapti!", 'Все три проверки снова честные!', 'All three checks are honest again!')
```

### S7 — «Своя проверка»
```
C.s7.say → L3("Endi tekshiruvni boshidan oxirigacha o'zingiz yozasiz. Kartochka tanlang: qaysi anketa qabul qilinadi, qaysi biriga ogohlantirish chiqadi — hammasi unda yozilgan.", 'Теперь проверку целиком пишешь ты. Выбери карточку: какую анкету принять, а какой показать предупреждение — всё на ней.', 'Now you write the whole check yourself. Pick a card: which form to accept and which gets a warning, it’s all on the card.')
C.s7.ask → L3("Kartochkaga qarab tekshiruvni yozing va anketani yuborishni eshitishga o'rgating", 'Напиши проверку по карточке и научи анкету слышать отправку', 'Write the check from the card and teach the form to hear the sending')
C.s7.cards → [L3('Laqab', 'Ник', 'Nickname'), L3('Buyurtma', 'Заказ', 'Order'), L3('Fikr', 'Отзыв', 'Feedback')]
C.s7.cardGoal[0] → L3("Kerak: bo'sh — «Laqabingizni yozing», 1–2 harf — «Laqabda kamida 3 harf bo'lsin», qolgani — «Laqabingiz: …», maydon bo'sh", 'Нужно: пусто — «Напиши ник», 1–2 буквы — «В нике — хотя бы 3 буквы», остальное — «Твой ник: …», поле пустое', 'Goal: empty gets “Type your nickname”, 1–2 letters get “Use at least 3 letters”, everything else gets “Your nickname: …”, and the field is empty')
C.s7.cardGoal[1] → L3("Kerak: ism yo'q yoki taom tanlanmagan — «Ismni yozing va taomni tanlang», aks holda — «Ali: pizza» (ism va taomning value xususiyati)", 'Нужно: нет имени или блюдо не выбрано — «Напиши имя и выбери блюдо», иначе — «Аня: pizza» (имя и value блюда)', 'Goal: no name or no dish picked gets “Type a name and pick a dish”, otherwise “Amy: pizza” (the name and the dish’s value)')
C.s7.cardGoal[2] → L3("Kerak: bo'sh — «Fikringizni yozing», 20 harfdan uzun — «Fikr juda uzun», qolgani — «Oxirgi fikr: …», maydon bo'sh", 'Нужно: пусто — «Напиши отзыв», длиннее 20 букв — «Отзыв слишком длинный», остальное — «Последний отзыв: …», поле пустое', 'Goal: empty gets “Write your feedback”, longer than 20 letters gets “Feedback is too long”, everything else gets “Latest feedback: …”, and the field is empty')
C.s7.checklist[0] → L3("Yuborilganda sahifa qaytadan ochilmaydi", 'При отправке страница не открывается заново', 'Sending doesn’t open the page again')
C.s7.checklist[1] → L3("Bo'sh anketaga — o'z ogohlantirishi", 'Пустой анкете — своё предупреждение', 'An empty form gets its own warning')
C.s7.checklist[2] → L3("Qisqa, uzun yoki taomsiz anketaga — o'z ogohlantirishi, yozilgani maydonda qoladi", 'Короткой, длинной или без блюда — своё предупреждение, написанное остаётся в поле', 'A short, long or dish-less form gets its own warning, and what’s typed stays in the field')
C.s7.checklist[3] → L3("Mos anketa qabul qilinadi («Laqab» va «Fikr»da maydon tozalanadi)", 'Подходящая анкета принимается (у «Ника» и «Отзыва» поле очищается)', 'A fitting form is accepted (for Nickname and Feedback, the field clears)')
// до запуска
C.s7.msgs.emptyBody31 → текст C.s8.msgs.empty2 Урока 30 («Funksiya ichi bo'sh: yuborilganda nima bo'lishi kerakligini yozing.»)
C.s7.msgs.emptyListen31 → текст C.s8.msgs.empty3 Урока 30 («Oxirgi qator bo'sh: anketani yuborishni eshitishga o'rgatadigan qatorni yozing.»)
C.s7.msgs: CYR_JS, cyrSel, cyrEv, noListen30 — ссылкой
// запуск и отправка — ссылкой: dupBox, syntax8, called30, noFn8, name27, other8, strFn, constBox, listenCase, notEl30, noParam30, bareCmd, bareValue30, typeName30, caseCmd, cmdNotEvent, callValue, typeNull30, typeType30
C.s7.msgs.callLen31 → L3("Qizil xabar yuborilganda chiqdi: length buyruq emas, son — undan keyin qavs qo'yilmaydi.", 'Красное появилось при отправке: length — не команда, а число, скобки после него не ставят.', 'Red appeared on sending: length isn’t a command, it’s a number, so no brackets after it.')
// не вызвана — ссылкой: called30, submitNotForm, onPrefix28, caseEv28, otherEvent30, noEvent30, silent30
// вызвана, но ↻ — ссылкой (порядок — правка E): noParens30, pressForm, inputForm, changeForm, keyForm (+ evTail), otherEvent30, stopProp, noPrevent, reload30
C.s7.msgs.preventLate → L3("preventDefault hamma yuborishda ham bajarilmadi: ba'zilarida sahifa qaytadan ochildi. Odatiy ishni bekor qilish har qanday anketaga kerak — uni funksiyaning eng boshiga qo'ying.", 'preventDefault выполнился не на всех отправках: на некоторых страница открылась заново. Отмена нужна любой анкете — ставь её в самое начало функции.', 'preventDefault didn’t run on every send: on some, the page opened again. Every form needs the cancel, so put it at the very start of the function.')
// ↻ нет, но не как на карточке
C.s7.msgs.assignIf → L3("Shartdagi bitta tenglik belgisi solishtirmaydi: u maydonga qiymat yozib qo'ydi.", 'Один знак равно в условии не сравнивает: он записал в поле значение.', 'One equals sign in the condition doesn’t compare: it wrote a value into the field.')
C.s7.msgs.noLen31 → L3("Maydonning o'zida length yo'q — undefined chiqadi. Harflar soni maydondagi matnda.", 'У самого поля нет length — выходит undefined. Число букв — у текста в поле.', 'The field itself has no length, so you get undefined. The number of letters belongs to the field’s text.')
C.s7.msgs: formValue, eventValue, elInText30 — ссылкой
C.s7.msgs.noIf31 → L3("Kodda tekshiruv yo'q: har qanday anketa qabul qilinyapti.", 'В коде нет проверки: принимается любая анкета.', 'There’s no check in the code: every form is accepted.')
C.s7.msgs.orderEmpty → L3("Bo'sh anketaga qisqa laqab haqidagi ogohlantirish chiqdi: bo'sh maydon ham qisqa. Bo'sh maydonga o'z ogohlantirishi kerak — uning tekshiruvi qisqalik tekshiruvidan oldin turadi.", 'Пустой анкете пришло предупреждение про короткий ник: пустое поле ещё и короткое. Пустому полю нужно своё предупреждение, и его проверка стоит раньше проверки длины.', 'The empty form got the short-nickname warning: an empty field is also short. An empty field needs its own warning, and its check comes before the length check.')
C.s7.msgs.andOr → L3("Ismi yo'q yoki taomi tanlanmagan anketa qabul qilindi. «va» belgisi ikkala tomon true bo'lgandagina true bo'ladi, bu yerda esa bittasi bo'sh bo'lsa ham yetarli.", 'Анкету без имени или без блюда приняли. Знак «и» true, только когда true обе стороны, а здесь хватит и одной пустой.', 'A form with no name or no dish was accepted. The “and” sign is true only when both sides are true, but here one empty part is enough.')
C.s7.msgs.dishText → L3("Variant matni o'yinchi uchun yozilgan. «Taomni tanlang» variantining value xususiyati — bo'sh matn.", 'Текст варианта — для игрока. У варианта «Выбери блюдо» value — пустой текст.', 'An option’s text is for the player. The value of the “Pick a dish” option is empty text.')
C.s7.msgs.shortPass31 → L3("Qisqa laqab qabul qilindi: shart uni ushlamadi.", 'Короткий ник приняли: условие его не поймало.', 'A short nickname was accepted: the condition didn’t catch it.')
C.s7.msgs.longPass31 → L3("Uzun fikr qabul qilindi: shart uni ushlamadi.", 'Длинный отзыв приняли: условие его не поймало.', 'A long piece of feedback was accepted: the condition didn’t catch it.')
C.s7.msgs.okRejected31 → L3("Kartochka bo'yicha mos anketa qabul qilinmadi. Chegarani tekshiring: qaysi son va qaysi belgi?", 'Подходящую по карточке анкету не приняли. Проверь границу: какое число и какой знак?', 'A form that fits the card wasn’t accepted. Check the limit: which number and which sign?')
C.s7.msgs.dir31 → L3("Teskari chiqdi: qabul qilinmasligi kerak bo'lgani o'tdi, mos kelgani esa qabul qilinmadi. Belgi qaysi tomonga qarab turibdi?", 'Вышло наоборот: то, что нельзя принимать, прошло, а подходящее — нет. Куда смотрит знак?', 'It came out backwards: what shouldn’t pass got through, and what fits didn’t. Which way is the sign pointing?')
C.s7.msgs.clearBad → L3("Qabul qilinmagan anketa tozalab tashlandi — o'yinchi hammasini qaytadan yozishi kerak bo'ladi. Maydon faqat qabul qilinganda tozalanadi.", 'Непринятую анкету очистили — игроку придётся писать всё заново. Поле очищают только у принятой.', 'A refused form was wiped, so the player has to type everything again. The field is cleared only when a form is accepted.')
C.s7.msgs.noClear31 → L3("Anketa qabul qilindi, maydon esa to'laligicha qoldi. Qabul qilingandan keyin maydonni tozalang.", 'Анкету приняли, а поле осталось заполненным. После принятия очисти поле.', 'The form was accepted, but the field stayed filled. Clear the field after accepting.')
C.s7.msgs.table31 → L3("Jadvalga qarang: qaysi yuborishda sahifa kartochkadagidek bo'lmadi?", 'Посмотри на таблицу: какая отправка вышла не как на карточке?', 'Look at the table: which send didn’t match the card?')
// скрытая серия
C.s7.msgs.byHand31 → L3("Kodda biz oldin yuborgan so'z qo'lda yozib qo'yilgan. Boshqa o'yinchilar boshqacha yozadi — maydonning value xususiyatini o'qing.", 'В коде руками вписано слово, которое мы отправляли раньше. Другие игроки пишут по-другому — читай value поля.', 'The word we sent earlier is typed into the code by hand. Other players type something else, so read the field’s value.')
C.s7.msgs.indexOrder — Урок 29; okRejected31 — см. выше (Laqab: «Ali» отвергнут)
C.s7.msgs.hidden31 → L3("Boshqa anketalar bilan tekshiruv adashdi. Jadvalning pastki qatorlariga qarang.", 'С другими анкетами проверка ошиблась. Посмотри на нижние строки таблицы.', 'With other forms, the check got it wrong. Look at the bottom rows of the table.')
C.s7.hints[0] → L3("Nimani birinchi, nimani keyin tekshiramiz? Anketa qabul qilinmasa nima yoziladi, qabul qilinsa-chi?", 'Что проверить первым, что потом? Что пишем, если анкету не приняли, а что — если приняли?', 'What do we check first, and what next? What do we write if the form is refused, and what if it’s accepted?')
C.s7.hints[1] → L3("Birinchi qator — bekor qilishmi? Bo'sh maydonni nima bilan solishtiramiz va nechta harf kam hisoblanadi?", 'Первая строка — отмена? С чем сравнить пустое и сколько букв — мало?', 'Is the first line the cancel? What do we compare empty with, and how many letters is too few?')
C.s7.hints[2] — Урок 28 C.s8.hints[2] («Namuna boshqa kartochka uchun yozilgan. Undan o'z kartochkangizga kerakli qismini oling.»)
C.s7.ok → L3("Anketangiz kimni qabul qilishni o'zi hal qilyapti — qanday ma'lumot kelmasin!", 'Твоя анкета сама решает, кого принять, — с любыми данными!', 'Your form decides by itself whom to accept, whatever the data!')
```

### E2 — итог
```
C.e2.eyebrow — Урок 28 («Xulosa»)
C.e2.roles.check → L3("if submit ichida: mos kelmasa — ogohlantirish, mos kelsa — qabul", 'if внутри submit: не подходит — предупреждение, подходит — принимаем', 'if inside submit: doesn’t fit, warning; fits, accept')
C.e2.roles.length → L3("nameInp.value.length — nechta harf; probel ham sanaladi, bo'sh matnda — 0", 'nameInp.value.length — сколько букв; пробел считается, у пустого — 0', 'nameInp.value.length: how many letters; spaces count, empty gives 0')
C.e2.roles.order → L3("Birinchi true yutadi: bo'sh — qisqadan oldin", 'Выигрывает первое true: пустое — раньше короткого', 'The first true wins: empty before short')
C.e2.roles.keep → L3("preventDefault — birinchi qator; qabul qilinmaganini tozalamaymiz, qabul qilinganini tozalaymiz", 'preventDefault — первой строкой; непринятую не очищаем, принятую очищаем', 'preventDefault goes first; don’t clear a refused form, clear an accepted one')
C.e2.say.riddle → L3("Nolni hisobga olmagan ekanman! Harflarni sanaydigan tekshiruv bo'sh anketani sezmaydi, deb o'ylagandim. Bo'sh maydonda harflar soni nol, nol esa ikkitadan kam. Bitta tekshiruv ikkalasini ham ushlaydi.", 'Про ноль-то я и забыл! Я думал, проверка числа букв пустую анкету не заметит. А у пустого поля букв ноль, и ноль меньше двух. Одна проверка ловит и то, и другое.', 'I forgot about zero! I thought a letter-counting check wouldn’t notice an empty form. But an empty field has zero letters, and zero is fewer than two. One check catches both.')
C.e2.say.check → L3("Anketa yuborilgan lahzada if bilan tekshiriladi: mos kelmasa — sahifada ogohlantirish, mos kelsa — qabul qilamiz.", 'Анкету проверяют через if в момент отправки: не подходит — на странице предупреждение, подходит — принимаем.', 'The form is checked with if at the moment of sending: if it doesn’t fit, the page shows a warning; if it fits, we accept it.')
C.e2.say.length → L3("Matnning length xususiyati unda nechta harf borligini beradi. Probel ham sanaladi, bo'sh matnda esa nol.", 'length у текста — сколько в нём букв. Пробел тоже считается, а у пустого текста — ноль.', 'A text’s length is how many letters it has. Spaces count too, and empty text has zero.')
C.e2.say.order → L3("Sharti true bo'lgan birinchi yo'l yutadi: bo'sh maydonni qisqa ismdan oldin tekshiramiz.", 'Выигрывает первая ветка, где условие true: пустое поле проверяем раньше короткого имени.', 'The first branch whose condition is true wins: we check the empty field before the short name.')
C.e2.say.keep → L3("preventDefault funksiyaning boshida turadi. Qabul qilinmagan anketa maydonda qoladi, o'yinchi uni tuzatadi. Qabul qilinganini tozalaymiz.", 'preventDefault стоит в начале функции. Непринятая анкета остаётся в поле — игрок её исправит. Принятую очищаем.', 'preventDefault goes at the start of the function. A refused form stays in the field so the player can fix it. An accepted one gets cleared.')
C.e2.say.own → L3("Mana sizning anketangiz kimni qabul qilishni qanday hal qilyapti.", 'А вот как твоя анкета решает, кого принять.', 'And here’s how your form decides whom to accept.')
C.e2.say.ownKodi → L3("Mana mening turnir tekshiruvim: bo'sh, qisqa va yaxshi ism.", 'А вот моя проверка турнира: пустое, короткое и хорошее имя.', 'And here’s my tournament check: an empty, a short and a good name.')
C.e2.say.bridge → L3("Endi turnir bo'sh va juda qisqa ismlarni qabul qilmaydi. Lekin har bir yangi «Rahmat» oldingisining o'rniga chiqadi: o'yinchilar ro'yxati hech qayerda ko'rinmaydi. Sahifaga oldindan yuzta bo'sh joy tayyorlab qo'yamizmi? Yuz birinchi o'yinchi kelsa-chi? Kod har bir o'yinchi uchun sahifada yangi elementni o'zi yarata oladimi? Buni keyingi darsda bilib olamiz!",
 'Теперь турнир не принимает пустые и слишком короткие имена. Но каждое новое «Спасибо» встаёт на место прошлого: списка игроков нигде не видно. Заранее приготовить на странице сто пустых мест? А если придёт сто первый игрок? Может ли код сам создать на странице новый элемент для каждого игрока? Узнаем в следующем уроке!',
 'Now the tournament refuses empty and very short names. But each new “Thanks” takes the place of the last one: the player list isn’t shown anywhere. Should we set up a hundred empty spots on the page in advance? What if a hundred and first player comes? Can the code create a new element on the page for each player by itself? We’ll find out in the next lesson!')
```
Внизу печатно `UI.nextLesson` + `UI.next`. В голосе моста нет номера урока, `createElement` и `append`.

## 4. Правки на подтверждение методисту

**A — S4 R1:**
- `callLen` — только если имя перед «(» — `length` с точностью до регистра или 1–2 букв; иначе `other`;
- `nearLen` — нейтральный, «harfma-harf»;
- `undefLen` — по «Hisob», без «нет свойства».

**B — S4 R2:**
- `bareValue30` (ссылкой) — раньше `noBox31`;
- `noBox31` не называет `nameInp`;
- `formCond` и `elCond` — без исхода «условие false / пустая прошла».

**C — S5 `textCmp`:** «solishtirsa, shart false chiqadi», без «не сравнивается».

**D — S7, пустые слоты:**
- вместо `empty1` Урока 28 («нет имени функции») — `emptyBody31` / `emptyListen31`, тексты Урока 30 `empty2` / `empty3`;
- `nameBadFn` / `nameBusyFn` / `nameTaken` не нужны: имя `check` печатное.

**E — S7, группа «вызвана, но перезагрузка»:**
- порядок: `noParens30` → `pressForm` / `inputForm` / `changeForm` / `keyForm` (+ `evTail`) → `otherEvent30` → `preventLate` → `stopProp` → `noPrevent` → `reload30`;
- условие `preventLate`: функция вызвана на каждой отправке `submit`, а `preventDefault` выполнился не на всех.

**F — S7, группа «без перезагрузки, не как на карточке»:**
- первым — `pressForm` (30/03 п. 3, группа 13);
- `noLen31` — только у коробок полей ввода, не у `food`;
- `noIf31` — нет `if`, `?`, `switch`, и все отправки приняты;
- `orderEmpty`, `andOr` и `dishText` — нейтральные тексты.

**G — S7, границы:**
- вместо `edge31` — ключи по таблице:
  - `shortPass31` («Laqab»: короткий принят);
  - `longPass31` («Fikr»: длинный принят);
  - `okRejected31` (подходящий не принят — и в видимой, и в скрытой серии);
  - `dir31` (оба сразу);
- у «Laqab» граница 3 проверяется только скрытой серией («Ali»), поэтому `okRejected31` стоит в группе 12 до `hidden31`.

**H — `byHand31`:** текст про слово, вписанное в код руками. Правдив и для условия, и для сообщения.

**I — «Laqab»:** форма — `form#profile`: `form#nick` повторял бы id поля `input#nick`.

**J — «Buyurtma»:** успех не проверяет поле имени после принятия. Очистка там необязательна, как и в чек-листе.

**K — зачины:**
- разгадка — «Nol ham son ekan-ku!»;
- E2 — «Nolni hisobga olmagan ekanman!»;
- конец H2 — «Boshqacha bo'lishi mumkin emas! Yoki adashyapmanmi? Hademay ko'ramiz.»;
- S2 `say` — не дословно Урок 30.

**L — термин:**
- «ya'ni» — на «matn uzunligi» (S1 `steps[0]`);
- «harflar soni» — всегда с «probel ham sanaladi»;
- «belgilar soni» не звучит.

**M — мост E2:** «bo'sh va juda qisqa», «bo'sh joy» вместо «qator», «yangi element».

**N — `UI.spaceRow`** для шага `type(" ")`.

**O — `OUT`:**
- `short2` — «Oy» / «Ян» / «Al»;
- `ko` + `di`;
- длины `longMsg*` / `longFb*` — п. 1.4.

**P — образцы третьей ступени:** строки кода на языке урока (город), параметр — `event`.

## 5. Сверка с подтверждением Урока 30

1. **Мост E1 (30/03 п. 4.5 (1))** — H2 `say[0]` берёт оба вопроса моста дословно на трёх языках:
   - «O'yinchi hech narsa yozmay, darrov «Yuborish» tugmasini bossa-chi?»;
   - «Ismga bitta harf yozsa-chi?».

   Оба случая показаны: пустое — в H2 и S2 R1, одна буква — в H2, S1 и S3.
2. **Название (п. 4.5 (2)):**
   - META — «31-dars. Formani oddiy tekshirish» / «Урок 31. Простая проверка формы» / “Lesson 31. Simple form check” = `UI.next` Урока 30 с номером;
   - «forma» звучит только в печатном названии, в речи — «anketa».
3. **Известное (п. 4.5 (3)):**
   - `submit` у анкеты, `event`, `preventDefault`, `value` в момент отправки, `value = ""`, `""` — без повторного объяснения;
   - `length` массива — опора для `length` текста.
4. **Не учили (п. 4.5 (4)):**
   - `length` текста вводится здесь;
   - `required`, `invalid`, `trim()`, `return`, `event.target` не звучат;
   - `trim()` и `return` засчитываются по результату.
5. **Подача (п. 4.5 (5)):**
   - страница «Turnir», `OUT.ali`;
   - вместо `OUT.aliAdd` здесь пара `OUT.oneA` + `OUT.li` — нужен шаг из одной буквы. `aliAdd` урок не использует;
   - таблица `UI.pickTable` со строками Урока 30 и `UI.spaceRow`;
   - «Hodisalar» с `UI.formLbl` без `#id` — на каждой странице одна форма;
   - `UI.trySend` ссылкой.
6. **Ключи ссылкой (п. 4.5 (6)):**
   - «годятся» — использованы с их условиями:
     - `noListen30` / `notEl30` — коробка анкеты везде `form`;
     - `pressForm`, `inputForm`, `changeForm`, `keyForm` — серии с нажатием в поле до кнопки (правки E, F);
     - `evTail` — только в S7, где ответ — `submit`;
   - «не годятся» (`noClear`, `whole3`, `whole30`, `dotTwice30`, `noCmd30`, `noBox30`, `table30`, `hiddenSend`, `byHand30`) — не использованы, у всех свои аналоги с суффиксом 31;
   - `empty1` Урока 28 тоже не годится (правка D).
7. **Payload:** `store.j17Prog` Урока 30 не нужен. E2 берёт `store.j17bProg` своего S7.
8. **П. 4.2 (без второго «ya'ni»):** правило соблюдено — одно «ya'ni» в S1 `steps[0]`.
9. **П. 5 движка:**
   - строки — шаги `tap` / `press` / `enter` / `type` / `erase`;
   - `type` — одной строкой `UI.typedRow` (30/03 п. 1.8), поэтому для пробела отдельный `UI.spaceRow`;
   - метки веток — `UI.unchecked` ссылкой;
   - «Hisob» `JE_UI.prevented` ссылкой; новых строк `JE_UI` не нужно.
