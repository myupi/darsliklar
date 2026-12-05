Агент: редактор узбекского · Область: Урок 29 JS «Выбор: событие change» (`lessons/javascript/16q2-vvod-i-vybor.jsx`, n: 16, часть k: 2), этап «сценарий», шаг 2 «В0»
Запуск: 05.12.2026 · Версия: тексты к черновику методиста v1, сверены с подтверждением Урока 28

**Файлы** (прочитаны, ничего не менял):
- `docs/resheniya-js/urok-29/01-metodist.md` — целиком; п. 6 — что черновик ждёт от прошлых уроков, п. 7 — вопросы ко мне.
- `docs/resheniya-js/urok-28/03-metodist-podtverzhdenie.md` — целиком. Особенно:
  - п. 4.2 — `strFn` и `called28` без «maydon»;
  - п. 4.5 — что затрагивает Урок 29;
  - п. 5 — движок, `change`, ярлык, серия, таблица;
  - п. 6.2 — сверка E1 с Уроком 29.
- Мои `urok-28/02-redaktor.md` (разделы 1–4) и `urok-27/02-redaktor.md`. Из них дословно взяты: мост E1, ключи ссылкой, занятые зачины и похвалы. В `urok-27/02` сверен `C.s3.hint3`: там «variant» означает вариант ответа.
- `urok-27/03`: п. 3 — порядок причин, п. 4.4–4.5 — ключи ссылкой.
- Как в курсе называют вещи:
  - `tools/forma7/z7.src.jsx` — «ochiladigan ro'yxat», «variant»; «anketa yuborildi… sahifa qaytadan ochildi, maydonlar tozalanib qoldi»;
  - `tools/bs7/bs7.src.jsx` — «galochka», «yoqib-o'chirgich»;
  - `tools/js9`, `tools/js10` — «katak» занят ячейками массива;
  - `tools/js5/j5.src.jsx` — «else bloki»;
  - `tools/js4/j4-engine.jsx` — «Hisob», «Xotira».
- `lessons/javascript/_course.js` — n: 16 k: 2 «Выбор: событие change», n: 17 k: 1 «Формы: submit».

Языки: uz/ru/en · Итог: тексты готовы.
- Десять мест черновика были бы неправдой на части ввода или на экране. Ещё десять расходятся с Уроками 25–28 или с правилами курса (раздел 2).
- Двенадцать правок механики и данных, A–L, ждут подтверждения методиста (раздел 4).
- Подтверждение Урока 28 учтено сразу, по каждому из семи пунктов координатора — раздел 5.

**Охват:**
- META, `UI`, `JE_UI`, `OUT`;
- карточки, цели и чек-лист S7;
- H2: `ask`, `say[0..1]`, `right`, `wrong`, `askDone`;
- S1 и S3: все остановки и помощь 1-2-3;
- S2: реакции трёх раундов, `why`, `twin.why`, `riddle`; подсказки раундов дописаны, в черновике их нет;
- S4: все причины трёх раундов, подсказки, `right`, `ok`;
- S5: ключи по местам, подсказки, `ok`;
- S6: `fixNo`, `msgOk*`, `why`, подсказки и цели трёх раундов;
- S7: все причины до запуска, при запуске, на видимой и скрытой серии; подсказки, `ok`;
- E2: плашки, речь, мост к теме форм.

**Не проверено:**
- Как v4 turbo читает внутри узбекской фразы «checked», «checkbox», «change», «hard», «easy», «sea», «warn», «save», «Enter», «index.html». Отдельный риск — «on» (S3 `steps[2]`, `valueOn`, `fixNo.on`): в узбекском рядом стоит «o'n» («десять»). Проверит только прогон с сервисом.
- Что Chrome отдаёт в `innerText` у `<select>`. Текст `allText` правдив для спецификации: тексты вариантов строками. Если Chrome отдаст другое, такой ввод уходит в `wrongProp29`, а его текст правдив всегда.
- Порядок `click` у `<select>` при выборе мышью в настоящем Chrome. Тексты `clickPiece` и `clickSel` говорят о таблице нашей серии, где `click` приходит при открытии.
- Вывод `tekshir.mjs`: исходника ещё нет.

## 1. Ответы на вопросы методиста

**1. `<select>` — «ochiladigan ro'yxat», в узбекском всегда целиком.**
- Так он звучал в курсе HTML (`tools/forma7`).
- Одно «ro'yxat» в курсе занято NodeList (27/03, 28/03 п. 4.5). Чтобы не повторять длинное имя, во второй раз в той же реплике — «u» / «uning».
- RU — «выпадающий список» при первом упоминании в реплике, дальше «список». EN — “dropdown”.

**2. `<option>` — «variant» / «вариант» / “option”.** Мост Урока 28 уже говорит «variantlar orasidan tanlashadi».
- Из этого следствие: в Уроке 29 «variant» больше не может значить вариант ответа. `C.s3.hint3` Урока 27 («Yonib turgan variantga qarang…») в S2 не берём, у S2 свой `hint3` (правка K).

**3. Видимый текст пункта — «variant matni»** (предложение 28/03 п. 4.5 (13)).
- «yozuv» уже занят трижды: метка, `placeholder`, строка «Памяти».
- Атрибут пункта — «value atributi», один раз через «ya'ni»: S1 `steps[0]` «value atributi bor, ya'ni variantning kod uchun nomi». Это единственное «ya'ni» урока.
- Свойство списка — «ochiladigan ro'yxatning value xususiyati».
- RU «текст варианта», EN “option text”.

**4. Флажок — «galochka», как в Bootstrap (тема 16).**
- Состояния: «galochka qo'yildi / olib tashlandi», «galochka turibdi».
- S3 `steps[0]` связывает его с мостом 28: «Mana o'sha ovoz yoqib-o'chirgichi. Sahifada u — galochka…».
- Отклонены:
  - «katakcha» — «katak» в Уроках 16–17 означает ячейку массива;
  - «bayroqcha» — книжно и не звучало в курсе.
- RU: элемент «флажок», «поставить / снять галочку». EN: “checkbox”, “tick / untick”. “check” не берём: в EN курса это ещё и «проверка».

**5. «true yoki false, qo'shtirnoqsiz».** Подходит. В S3 `steps[1]` добавлено «Xotirada u qo'shtirnoqsiz turibdi».

**6. `change` — «o'zgarish yakunlandi» degani; у списка — «tanlov qilindi».**
- Уход из поля в речи — «maydondan chiqib ketish», в таблице — «Maydondan chiqildi».
- RU «изменение закончено», «выбор сделан», «ушли из поля». EN “the change is finished”, “the choice is made”, “leave the field”.

**7. Печатно** (полностью — раздел 3):
- таблица — «Harakatlar jadvali» / «Таблица действий» / “Actions table”, а не «Tanlov jadvali»: в S4 R2 и S6 R2 серия — буквы и Enter (правка G);
- первый столбец — `UI.didWhat` «Nima qilindi»;
- строки: `UI.pickRow`, `UI.tickOn`, `UI.tickOff`, `UI.letterRow`, `UI.enterRow`, `UI.leaveRow`;
- живые элементы после проверок (правка H):
  - `UI.tryPick` — список;
  - `UI.tryTick` — флажок;
  - `UI.tryType` Урока 28 — поле;
  - RU без рода: «Теперь попробуй выбрать что-нибудь».
- `UI.inputToo`, `UI.clickToo`.
- `JE_UI.checkedLine` — запись кода `checked: {v}`, одинаково на трёх языках.

**8. `OUT`** (полностью — раздел 3, правка J). Три условия для текстов вариантов:
- **EN-текст не совпадает с value даже без учёта регистра.** При “Hard” ложное исправление S6 R1 `fixNo.lower` (`"hard"`) стало бы верным, а угадайка H2 потеряла бы ловушку. Поэтому:
  - сложность — “Beginner / Medium / Expert”, скрытый — “Legend”;
  - тема — “Plain / Ocean”, скрытые — “Deep ocean / Woods”.
- **EN-цвета не CSS-имена.** CSS не различает регистр, и “Gold” был бы принят. Поэтому “Stone / Golden / Mint”, скрытые — “Sky / Sunshine”.
- **RU без рода:** «Легко / Нормально / Сложно / Очень сложно»; «Обычная / Море / Синее море / Лес»; «Серый / Золотой / Зелёный / Небо / Солнце».

Ещё:
- звук в EN — “Sound: enabled / muted”: “on” спутался бы с `value` флажка;
- счётчик сохранений — uz «Saqlandi: N marta», RU «Сохранено раз: N», EN “Times saved: N”, без согласования;
- строки в коде — на языке урока; `id`, `class`, `value` — английские во всех языках.

**9. Цели S4–S7** — раздел 3, в `goal` и `cardGoal`.

**10. Карточки:** «Rang» / «Цвет» / “Color”, «Qiyinlik» / «Сложность» / “Difficulty”, «Maslahatlar» / «Подсказки» / “Hints”.

**11. META — «29-dars. Tanlov: change hodisasi».**
- Совпадает с `UI.next` Урока 28 (28/03 п. 4.5 (2)).
- «Tanlash» из поручения не берём: «Выбор» — существительное, это «tanlov», и названия должны совпадать.
- Урок 30 печатно — «Formalar: submit» / «Формы: submit» / “Forms: submit”.

**12. Мост E2 — словами курса HTML** (`tools/forma7`): «anketa tugmasi bosilsa, sahifa qaytadan ochiladi, maydonlar esa tozalanib qoladi».
- В голосе нет `submit`, номера и названия урока.
- Кнопка — «Yuborish» / «Отправить» / “Send”.

**13. Зачины** — новые, без оборотов Уроков 13–28:
- H2 `say[1]` — «Boshqacha bo'lishi mumkin emas!»;
- S2 `riddle` — «Mana qayerda adashibman!»;
- E2 `riddle` — «…deb o'ylagan ekanman»;
- S4 — «Uchta sozlama sizni kutyapti»;
- S6 — «Uchta sozlama aytganimizni qilmayapti»;
- S7 — «Oxirgi vazifa — namunasiz!»;
- мост — «Keyingi darsda shuni o'rganamiz!».

Похвалы:
- S2 — «Kod uchun nomni topdingiz! / Enter lahzasini to'g'ri ilg'adingiz! / Takror tanlovni payqadingiz!»;
- S4 — «Tanlov kodga yetib keldi! / Enter bosildi — ism saqlandi! / Galochka o'z holatini aytyapti!»;
- S6 — «Ogohlantirish chiqdi! / Endi ism bir marta saqlanyapti! / Ovoz endi galochkaga bo'ysunadi!».

**14. Образы помощи** — оба заменены (правка L).
- **S1:** заказ в кафе остаётся, но **без номера блюда**. «Номер» тянет к ошибке `selectedIndex`, а S2 R1 `index` её как раз разбирает. Новый образ: красивое название в меню — для гостя, короткое кодовое имя в чеке — для кухни.
- **S3:** выключатель света занят Уроком 27. Новый образ — строчка «Ha, xabarlar kelsin» в бумажной анкете: слова всегда те же, важно, стоит ли галочка. Анкета заодно готовит мост E2.

**15. RU:** «выпадающий список» (дальше «список»), «вариант», «флажок» — элемент, «галочка» — отметка; род ученика не звучит («выбрали», «нажали», «ушли из поля»).

## 2. Замечания к замыслу

**Неправда на части ввода или на экране:**

1. **`noEvent29` «поле молчит, красного нет»** — неправда: буквы в поле видны. Молчит функция. Текст: «funksiya chaqirilmaydi» — как в Уроке 28 (28/03, раздел 2, п. 1).
2. **S7 `bareProp` при запуске даёт неверный совет.**
   - При запуске голое `value` / `checked` может быть только в `¤3`: `addEventListener("change", checked)`, `addEventListener(value, show)`.
   - Там совет «qutining nomi, nuqta va xususiyat» уводит в сторону: нужна функция или событие.
   - Как правка B Урока 28: `bareProp` — только на событии, при запуске — `noFn8` / `name27` (правка A).
3. **S7 `silent29`** при условии «ни на одно действие не вызвана» нужно читать как «за видимую серию нет ни одного вызова» (правка B). Иначе «ni bir marta ham ishlamadi» соврёт, если функция вызывалась на других событиях.
4. **«value у флажка всегда on» как общее правило неправда:** с атрибутом `value="x"` будет «x». На страницах урока атрибута нет. Тексты говорят «bu galochkaning value xususiyati» / «у этого флажка» / “this checkbox’s” — так правдиво.
5. **H2 `wrong` «Консоль написала hard» звучит до запуска:** консоль в этот миг пустая. Тексты `right` / `wrong` — в будущем времени, с «Ishga tushirib ko'ramiz».
6. **EN-тексты вариантов** (п. 8 раздела 1):
   - при “Hard” ложное исправление `fixNo.lower` в S6 R1 даёт верный результат, и `fixNo.lower` соврёт;
   - “Gold” и “Green” браузер примет как цвет, и `colorIgnored` / `textNotValue` разойдутся с экраном (правка J).
7. **Ярлык строки «Hodisalar» по правилу 28/03** — «текст label». У списка, вложенного в `label`, текст label — «Qiyinlik Oson O'rtacha Qiyin», вместе с вариантами. Нужен свой текст label без текста самого элемента (правка F).
8. **`assignCheck` «ставит галочку — снять её не получается»** неправда для `checked = false`: там галочка снимается. Текст нейтральный: «galochkaning holatini o'zi o'zgartirib qo'yadi».
   - Причина должна стоять первой в группе флажка: иначе `checked = "true"` уйдёт в `strBool`.
   - «Kerak» флажка считается от действия серии, а не от настоящего `checked` (правка D, как E Урока 28).
9. **`caseValue` / `caseChecked`:** «Свойство пишут маленькими буквами» как общее правило неправда (`textContent`). Текст: «Bu xususiyatning nomi faqat kichik harflardan iborat» — как в Уроке 28 (28/03, раздел 2, п. 6).
10. **`textNotValue` только у «Qiyinlik».** У «Rang» тот же ход (`if (color.value === "Oltin")`) сейчас уходит в общий `table29`. Причина должна звучать у обеих карточек со списком, после `colorIgnored` (правка E).

**Расхождения с Уроками 25–28 и правилами курса:**

11. **«javob» / «ответ» / “answer” с Урока 15 — только результат вызова.** В Уроке 29 это одно место — `called28` (28/03 п. 4.2). В черновике его нарушают:
    - S3 `steps[1]` «отвечает на вопрос» → «shuni aytadi» / «говорит»;
    - S3 `steps[3]` «коробка с ответом» → «true yoki false turgan quti»;
    - S4 `ok` «отвечают как надо», S7 `say` / `ok`, E2 `own` («отвечает на выбор») → «ishlayapti», «o'zgarsin», «eshitadi».
12. **Ответ в причинах (решение D Урока 27).**
    - Ответа нет в: `caseValue`, `collection`, `undef`, `wrongProp29`, `caseChecked`, `undefBox`, `wrongPropBox`, `clickEv29`, `otherEvent29`, `otherEvent29s`, `noEvent29`, `keyEv29`.
    - Близкие промахи называют ответ, как в Уроке 28: `allText`, `allHtml`, `noText`, `index`, `checkedSel`, `valueOn`, `textOfBox`, `inputEach`, `keyEach`, `blurEv`, `clickSel`, `pressBox`, `allText7`, `colorIgnored`, `textNotValue`, `noElse`, `valueOn7`, `strBool`, `textOfBox7`, `flipBox`, `indexOrder`, `labelHidden`.
13. **«yozuv»** для текста пункта занят → «variant matni» (раздел 1, п. 3).
14. **«to'plam»** занят `classList` (26/03) → `collection`: «bir nechta narsa birga».
15. **«variant» как вариант ответа** в `C.s3.hint3` Урока 27 → у S2 свои `hint3`, `ask`, `twinNo` (правка K).
16. **Образы:** выключатель света — Урок 27; «номер блюда» ведёт к `selectedIndex` (правка L).
17. **Одно «ro'yxat»** — NodeList → «ochiladigan ro'yxat».
18. **«katakcha» для флажка** — «katak» = ячейка массива (Уроки 16–17) → «galochka».
19. **Аффиксы при коде:**
    - «index.html dagi» → «index.html faylidagi»;
    - «style ga» → «style xususiyatiga»;
    - «Enter-da» → «Enter tugmasida»;
    - «else» → «else bloki».
20. **RU «попробуй сам»** (род) → «Теперь попробуй выбрать что-нибудь».

**Проверка вводов, которые назвал координатор:**

| Ввод | Где | Что выходит | Причина | Правдиво |
|---|---|---|---|---|
| `level.value` | S4 R1, S5, S7 | value пункта | успех | — |
| `level.text` | S4 R1 | `undefined` | `noText` (называет value) | да |
| то же | S7 | «Qiyinlik: undefined» на видимой серии | `table29` | да |
| `textContent` у списка | S4 R1 / S5 / S6 R1 / S7 | тексты всех вариантов сразу | `allText` / `allText5` / `fixNo.text` / `allText7` | да |
| `innerText` у списка | S4 R1 | по спецификации — тексты строками | `allText`; иначе `wrongProp29` | да |
| `innerHTML` у списка | S4 R1, S7 | разметка вариантов | `allHtml` / `allText7` («hamma variantlarni birdaniga o'qiyapti») | да |
| `"change"` | S4 R2, S5, S7 | верно | успех | — |
| `"Change"` | S4 R2 / S6 R2 / S7 | регистрируется молча, не случается | `caseEv28` / `fixNo.case` / `caseEv28` | да |
| `"onchange"` | S4 R2, S7 | то же | `onPrefix28` | да |
| `"input"` | S4 R2 | «Saqlandi» меняется на первой букве | `inputEach` | да |
| то же | S6 R2 | три сохранения | исходная поломка, `why` | да |
| то же | S7, список и флажок | работает | успех + `UI.inputToo` | да |
| `"keydown"` | S4 R2 / S6 R2 | меняется на буквах; на «Ali» + Enter — четыре вызова | `keyEach` / `fixNo.key` | да, при `OUT.ali` из трёх букв |
| `sound.checked` | S4 R3, S6 R3, S7 | true / false | успех | — |
| `sound.value` | S4 R3 / S6 R3 / S7 | «on» в обоих состояниях | `valueOn` / `fixNo.on` / `valueOn7` | да, у флажка без атрибута `value` |
| `checked === "true"` | S6 R3 / S7 | всегда false | `fixNo.str` / `strBool` | да |
| `checked()` | S4 R3 | ловится до запуска | `callChecked` (правка C) | да |
| то же | S6 R3, S7 | TypeError на нажатии | `why` / `callProp` | да |
| `checked = true` в `if` | S7 | галочка встаёт обратно сама | `assignCheck`, нейтральный текст (правка D) | да |
| `"Qiyin"` вместо `"hard"` | S6 R1 / S5 / S7 | условие всегда false | `why` / `textPiece` / `textNotValue` (правка E) | да |
| `"qiyin"` | S6 R1 | всё равно false | `fixNo.lower` | да, при EN “Expert” (правка J) |
| пункт без `value` | S1, запуск 2; S2, близнец R1 | список отдаёт текст | `steps[2]`, `twin.why` | да |
| `selectedIndex` | S4 R1 | «Qiyinlik: 2» при «Qiyin», счёт с нуля (easy 0, normal 1, hard 2) | `index` | да |
| то же | S2 R1 | вариант «2 / 0» | `no.index` | да |
| то же | S7, скрытая серия | обратный порядок, номер другой | `indexOrder` | да |
| `level.value()` | S4 R1 | до запуска | `callValue` Урока 28 («value — buyruq emas, xususiyat») | да |
| `checked` у списка | S4 R1 / S5 | `undefined` | `checkedSel` / `checkedSel5` | да |
| `"click"` у списка | S5 / S7 | отстаёт на один выбор | `clickPiece` / `clickSel` | да, по таблице серии |
| `"click"` у флажка | S7 | работает | успех + `UI.clickToo` | да |

**Риски длины на 360×640:**
- S2 `riddle` — около 75 слов uz, в норме;
- H2 `say[0]` — около 45 слов;
- E2 мост — около 60 слов;
- S7 `cardGoal[1]` в RU, `checklist[3]` и `UI.inputToo` — по две строки;
- S4 R2 `goal` в RU — две строки;
- S7 `hints[1]` — около 35 слов, на телефоне листается в панели;
- мини-страницы S2 R2: подпись `UI.enterRow` «Enter bosildi» — 13 знаков, `UI.leaveRow` «Maydondan chiqildi» — 18; в ряд по две помещаются.

## 3. Тексты

Узбекский первым, затем RU на «ты» без рода, затем EN на “you”.
- Звучащие строки — без символов `+ = < > / { } ( ) ;` и квадратных скобок, числа словами.
- Выбор, напечатанное, имена и код ученика ни в одну строку не входят, `sayHide` не нужен.
- Тексты вариантов звучат только из `OUT`.

### META, UI, JE_UI, OUT
```
META.lessonTitle → L3('29-dars. Tanlov: change hodisasi', 'Урок 29. Выбор: событие change', 'Lesson 29. Choice: the change event')

UI.pickTable → L3('Harakatlar jadvali', 'Таблица действий', 'Actions table')                 // заголовок общей таблицы (правка G)
UI.didWhat → L3('Nima qilindi', 'Что сделали', 'What was done')                             // 1-й столбец таблицы и мини-таблицы S7; дальше UI.expected / UI.got
UI.pickRow → L3('«{s}» tanlandi', 'Выбрано «{s}»', 'Picked “{s}”')                           // {s} — текст варианта из OUT
UI.tickOn → L3("Galochka qo'yildi", 'Галочку поставили', 'Ticked')
UI.tickOff → L3('Galochka olib tashlandi', 'Галочку сняли', 'Unticked')
UI.letterRow → L3('«{s}» harfi', 'Буква «{s}»', 'Letter “{s}”')                             // буква строки серии из OUT
UI.enterRow → L3('Enter bosildi', 'Нажали Enter', 'Enter pressed')                           // и подпись мини-страницы S2 R2
UI.leaveRow → L3('Maydondan chiqildi', 'Ушли из поля', 'Left the field')                     // и подпись мини-страницы близнеца S2 R2
UI.tryPick → L3("Endi o'zingiz tanlab ko'ring", 'Теперь попробуй выбрать что-нибудь', 'Now try picking something yourself')
UI.tryTick → L3("Endi galochkani o'zingiz qo'yib ko'ring", 'Теперь попробуй поставить галочку', 'Now try ticking the box yourself')
UI.inputToo → L3("input ham ishlaydi. Tanlov uchun odatda change yoziladi.", 'input тоже работает. Для выбора обычно пишут change.', 'input works too. For choices, people usually write change.')
UI.clickToo → L3("click ham ishlaydi: bu paytda galochka almashib bo'lgan. Odatda change yoziladi.", 'click тоже работает: к этому моменту галочка уже поменялась. Обычно пишут change.', 'click works too: by then the tick has already changed. Usually people write change.')
UI.next → L3('Formalar: submit', 'Формы: submit', 'Forms: submit')                           // печатно, без номера
UI.events, UI.tryType, UI.onPage — Урок 28; UI.waiting, UI.done, UI.stopped — Урок 27; UI.nextLesson, UI.expected, UI.got, UI.mem, UI.conEmpty, UI.run, UI.finish, UI.twinNext, UI.unchecked — Уроки 23–27.

JE_UI.checkedLine → 'checked: {v}'          // запись кода, одинаково на трёх языках; {v} — true / false без кавычек
JE_UI.valueLine — Урок 28 (и у списка, и у флажка: value: "on"); JE_UI.styleIgnored — Урок 26; JE_UI.noListener, JE_UI.frame — Урок 27.

OUT.title, OUT.redErr — Урок 23; OUT.start — Урок 27; OUT.hidden / OUT.shown — Урок 27;
OUT.namePh, OUT.helloStart, OUT.helloPre, OUT.ali, OUT.cityLabel — Урок 28, без изменений.
OUT.levelLabel → L3('Qiyinlik', 'Сложность', 'Difficulty')                 // текст label; он же ярлык в «Hodisalar»
OUT.easy → L3('Oson', 'Легко', 'Beginner')                                  // value="easy"
OUT.normal → L3("O'rtacha", 'Нормально', 'Medium')                          // value="normal"
OUT.hard → L3('Qiyin', 'Сложно', 'Expert')                                  // value="hard"
OUT.hardest → L3('Juda qiyin', 'Очень сложно', 'Legend')                    // скрытая серия S7, value="hard"
OUT.luck → L3('Omad!', 'Удачи!', 'Good luck!')
OUT.careful → L3("Ehtiyot bo'ling!", 'Осторожно!', 'Careful!')
OUT.levelPre → L3('Qiyinlik: ', 'Сложность: ', 'Difficulty: ')
OUT.pickedPre → L3('Tanlandi: ', 'Выбрано: ', 'Picked: ')                   // S2 R1
OUT.choicePre → L3('Tanlov: ', 'Выбор: ', 'Choice: ')                        // S2 R3, счётчик
OUT.savedPre → L3('Saqlandi: ', 'Сохранено: ', 'Saved: ')                   // S4 R2; до Enter — OUT.savedPre + "—"
OUT.timesPre → L3('Saqlandi: ', 'Сохранено раз: ', 'Times saved: ')         // S6 R2
OUT.timesPost → L3(' marta', '', '')                                       // в коде: OUT.timesPre + n + OUT.timesPost
OUT.sound → L3('Ovoz', 'Звук', 'Sound')                                     // текст label флажка
OUT.sndPre → L3('Ovoz: ', 'Звук: ', 'Sound: ')
OUT.soundOn → L3('Ovoz: yoqiq', 'Звук: включён', 'Sound: enabled')
OUT.soundOff → L3("Ovoz: o'chiq", 'Звук: выключен', 'Sound: muted')
OUT.theme → L3('Mavzu', 'Тема', 'Theme')
OUT.plain → L3('Oddiy', 'Обычная', 'Plain')                                 // value="light"
OUT.sea → L3('Dengiz', 'Море', 'Ocean')                                     // value="sea"
OUT.deepSea → L3('Moviy dengiz', 'Синее море', 'Deep ocean')                // скрытая страница S5, value="sea"
OUT.forest → L3("O'rmon", 'Лес', 'Woods')                                   // скрытая страница S5, value="forest"
OUT.color → L3('Rang', 'Цвет', 'Color')
OUT.gray → L3('Kulrang', 'Серый', 'Stone')                                  // value="lightgray"
OUT.gold → L3('Oltin', 'Золотой', 'Golden')                                 // value="gold"
OUT.green → L3('Yashil', 'Зелёный', 'Mint')                                 // value="lightgreen"
OUT.sky → L3('Osmon', 'Небо', 'Sky')                                        // скрытая серия «Rang», value="lightblue"
OUT.sun → L3('Quyosh', 'Солнце', 'Sunshine')                                // скрытая серия «Rang», value="gold"
OUT.tips → L3('Maslahatlar', 'Подсказки', 'Hints')                          // текст label флажка «Maslahatlar»
OUT.tipText → L3("Maslahat: tangalarni yig'ing!", 'Подсказка: собирай монеты!', 'Hint: collect the coins!')     // абзац .hint
OUT.musicOn → L3('Musiqa: bor', 'Музыка: есть', 'Music: yes')               // образец третьей ступени S7
OUT.musicOff → L3("Musiqa: yo'q", 'Музыка: нет', 'Music: no')
```
- Строки в коде — на языке урока: `"Выбрано: " + level.value`, `if (level.value === "Сложно")`, `"Сохранено раз: " + n`.
- EN-тексты не совпадают с `value` ни в каком регистре, а EN-цвета — не имена CSS (правка J).

### Карточки, цели и чек-лист S7
```
C.s7.cards → [L3('Rang', 'Цвет', 'Color'), L3('Qiyinlik', 'Сложность', 'Difficulty'), L3('Maslahatlar', 'Подсказки', 'Hints')]
C.s7.cardGoal[0] → L3("Kerak: «Boshlash» tugmasining foni — tanlangan rang", 'Нужно: фон кнопки «Старт» — выбранный цвет', 'Goal: the Start button’s background is the picked color')
C.s7.cardGoal[1] → L3("Kerak: «Qiyin» tanlansa — «Ehtiyot bo'ling!», boshqasi tanlansa — «Omad!»", 'Нужно: при «Сложно» — «Осторожно!», при другом выборе — «Удачи!»', 'Goal: Expert shows “Careful!”; anything else shows “Good luck!”')
C.s7.cardGoal[2] → L3("Kerak: galochka qo'yilsa — maslahat ko'rinadi, olib tashlansa — yashirinadi", 'Нужно: галочка стоит — подсказка видна, сняли — спрятана', 'Goal: ticked, the hint shows; unticked, it hides')
C.s7.checklist[0] — Урок 28 («Funksiyaning nomi bor»)
C.s7.checklist[1] → L3("Har bir harakatda funksiya chaqiriladi (addEventListener orqali)", 'На каждое действие вызывается функция (через addEventListener)', 'Every action calls the function (through addEventListener)')
C.s7.checklist[2] → L3("Har bir harakatdan keyin sahifa kartochkadagidek, qizil xabarsiz", 'После каждого действия страница как на карточке, без красного', 'After every action, the page matches the card, with no red')
C.s7.checklist[3].pick → L3("Variantlarning tartibi va matni boshqa bo'lganda ham to'g'ri", 'И когда порядок и тексты вариантов другие — тоже верно', 'Also right when the options’ order and text are different')     // «Rang», «Qiyinlik» (правка I)
C.s7.checklist[3].box → L3("Sahifa galochka qo'yilgan holda ochilganda ham to'g'ri", 'И когда страница открылась с уже стоящей галочкой — тоже верно', 'Also right when the page opens already ticked')     // «Maslahatlar»
```
Мини-таблица карточки — `UI.didWhat` · `UI.onPage`.

### H2 — HOOK «Что выбрал игрок?»
```
C.h2.ask → L3("«Qiyin» tanlansa, konsolga nima chiqadi?", 'Что напишет консоль, если выбрать «Сложно»?', 'What will the console print if Expert is picked?')
C.h2.say[0] → L3("O'yinchi nimani tanlaganini qanday bilamiz? O'tgan dars aynan shu savolda to'xtagan edi. Mana qiyinlik tanlanadigan ochiladigan ro'yxat. Kod undagi change hodisasini kutadi va uning value xususiyatini konsolga chiqaradi. O'yinchi «Qiyin» variantini tanlaydi. Konsolga nima chiqadi? Qani, taxmin qiling!",
 'Как узнать, что выбрал игрок? Прошлый урок остановился как раз на этом вопросе. Вот выпадающий список сложности. Код ждёт у него событие change и печатает в консоль его свойство value. Игрок выбирает «Сложно». Что напишет консоль? Ну-ка, угадай!',
 'How do we know what the player picked? Last lesson stopped right at that question. Here’s the difficulty dropdown. The code waits for its change event and prints its value property to the console. The player picks Expert. What will the console print? Go on, guess!')
C.h2.opts → [OUT.hard, 'hard', UI.conEmpty, OUT.redErr]          // мини-консоли, печатно; a = 1
C.h2.right → L3("Ha, aynan hard! Ishga tushirib ko'ramiz.", 'Да, именно hard! Запустим и посмотрим.', 'Yes, exactly hard! Let’s run it and see.')
C.h2.wrong → L3("Aslida konsolga hard chiqadi — variant matni emas, boshqa so'z. Ishga tushirib ko'ramiz.", 'На самом деле консоль напишет hard — не текст варианта, а другое слово. Запустим и посмотрим.', 'Actually, the console will print hard: not the option text, but a different word. Let’s run it and see.')
C.h2.say[1] → L3("hard so'zi qayerdan keldi — buni keyingi ekranda ko'ramiz. Hozir Hodisalar bo'limiga qarang: input bilan change birga, bir lahzada keldi. Demak, bu bitta hodisaning ikki nomi! Ism maydoni ham change hodisasini kutsa, salomlashish har harfda yangilanib boraveradi. Boshqacha bo'lishi mumkin emas!",
 'Откуда взялось слово hard — посмотрим на следующем экране. А сейчас взгляни на раздел «События»: input и change пришли вместе, в один миг. Значит, это одно событие под двумя именами! Пусть и поле для имени ждёт change — приветствие будет обновляться на каждой букве. Иначе и быть не может!',
 'Where the word hard came from, we’ll see on the next screen. For now, look at the Events section: input and change came together, at the same moment. So it’s one event with two names! If the name field waits for change too, the greeting will update on every letter. It can’t be any other way!')
C.h2.askDone → L3("Topishmoq: change bilan input — bitta hodisami? Ism maydonida change har harfda keladimi?", 'Загадка: change и input — одно и то же событие? В поле для имени change придёт на каждую букву?', 'Riddle: are change and input the same event? Will change come on every letter in the name field?')
```
- Первая фраза `say[0]` — вопрос моста E1 Урока 28 дословно на трёх языках (28/03 п. 4.5 (1)).
- `right` и `wrong` звучат до запуска, поэтому они в будущем времени. Оба правдивы при любом выборе.
- Что такое `change`, `say[0]` не говорит, чтобы не выдать загадку.

### S1 — показ «Текст — для игрока, value — для кода»
```
C.s1.say → L3("hard qayerdan keldi? index.html fayliga qaraymiz. Tanlangan variantning qatorini kuzatib turing.", 'Откуда взялось hard? Заглянем в index.html. Следи за строкой выбранного варианта.', 'Where did hard come from? Let’s look in index.html. Watch the line of the picked option.')
C.s1.steps[0] → L3("Mana hard qayerdan kelgan! «Qiyin» variantida value atributi bor, ya'ni variantning kod uchun nomi. O'yinchi variant matnini ko'radi, ochiladigan ro'yxatning value xususiyati esa tanlangan variantning shu nomini beradi.",
 'Вот откуда hard! У варианта «Сложно» есть атрибут value — то есть имя варианта для кода. Игрок видит текст варианта, а свойство value у выпадающего списка отдаёт это имя выбранного варианта.',
 'So that’s where hard comes from! The Expert option has a value attribute, which is the option’s name for the code. The player sees the option text, and the dropdown’s value property gives that name of the picked option.')
C.s1.steps[1] → L3("«Oson» tanlandi — easy keldi. Variant matnini istalgan tilga tarjima qilsa bo'ladi, value esa o'zgarmaydi — kod buzilmaydi.",
 'Выбрали «Легко» — пришло easy. Тексты вариантов можно перевести на любой язык, а value останутся прежними — и код не сломается.',
 'Beginner was picked, and easy came in. Option text can be translated into any language, but the values stay the same, so the code doesn’t break.')
C.s1.steps[2] → L3("Bu variantda esa value yo'q — ochiladigan ro'yxat variant matnining o'zini berdi. Shuning uchun har bir variantga value yoziladi.",
 'А у этого варианта value нет — и список отдал сам текст варианта. Поэтому value пишут каждому варианту.',
 'This option has no value, so the dropdown gave the option text itself. That’s why every option gets a value.')
C.s1.help[0] → L3("index.html faylidagi yonib turgan qatorga va konsolga qarang: nimasi bir xil?", 'Смотри на горящую строку в index.html и на консоль: что совпало?', 'Look at the lit line in index.html and at the console: what matches?')
C.s1.help[1] → L3("Variantda ikki xil so'z bor: o'yinchi uchun matn va kod uchun value. Ochiladigan ro'yxat tanlangan variantning value atributini beradi, value bo'lmasa — matnini.",
 'У варианта два слова: текст для игрока и value для кода. Список отдаёт value выбранного варианта, а если value нет — его текст.',
 'An option has two words: text for the player and value for the code. The dropdown gives the picked option’s value, or its text if there’s no value.')
C.s1.help[2] → L3("Hayotda: kafedagi buyurtma. Mehmon menyuda chiroyli nomni o'qiydi, oshpazning chekida esa taomning qisqa kod nomi chiqadi. Chiroyli nom — mehmon uchun, kod nomi — oshxona uchun.",
 'В жизни: заказ в кафе. Гость читает в меню красивое название, а в чеке у повара — короткое кодовое имя блюда. Красивое название — для гостя, кодовое — для кухни.',
 'In real life: ordering in a café. The guest reads a fancy name on the menu, but the cook’s ticket shows the dish’s short code name. The fancy name is for the guest; the code name is for the kitchen.')
```
- «Ya'ni» — только здесь, в `steps[0]`.
- В RU и EN «перевод» виден на экране сразу: тексты другие, а `value` те же.

### S2 — PREDICT «Что будет после действий?»
```
C.s2.say → L3("Endi oldindan aytib ko'ring: kod ishga tushib, sahifada nimadir qilingach, nima chiqadi?", 'Теперь скажи заранее: что выйдет после запуска и действий на странице?', 'Now call it ahead of time: what comes out after Run and the actions on the page?')
C.s2.ask → L3("Konsolda yoki sahifada nima chiqadi?", 'Что окажется в консоли или на странице?', 'What will show up in the console or on the page?')     // без «variant» (правка K)
// R1 — "Tanlandi: " + level.value; выбор «Qiyin», «Oson»
C.s2.rounds[0].right → L3("Kod uchun nomni topdingiz!", 'Имя для кода найдено!', 'You found the code name!')
C.s2.rounds[0].no.text → L3("Konsolga variant matni emas, value chiqdi — index.html faylidagidek.", 'В консоли не текст варианта, а value — как в index.html.', 'The console shows value, not the option text, just like in index.html.')
C.s2.rounds[0].no.index → L3("value — variantning tartib raqami emas, value atributidagi so'z.", 'value — не номер варианта по порядку, а слово из атрибута value.', 'value isn’t the option’s position number; it’s the word from the value attribute.')
C.s2.rounds[0].no.err → L3("Qizil xabar yo'q: ochiladigan ro'yxatda value doim bor.", 'Красного нет: у выпадающего списка value есть всегда.', 'No red: a dropdown always has a value.')
C.s2.rounds[0].why → L3("Ochiladigan ro'yxat tanlangan variantning value atributini beradi: oldin hard, keyin easy.", 'Список отдаёт value выбранного варианта: сначала hard, потом easy.', 'The dropdown gives the picked option’s value: first hard, then easy.')
C.s2.rounds[0].twin.why → L3("Variantlarda value yo'q — ochiladigan ro'yxat ularning matnini berdi.", 'У вариантов нет value — список отдал их тексты.', 'The options have no value, so the dropdown gave their text.')
C.s2.rounds[0].hints[0] → L3("index.html faylida tanlangan variantning qatoriga qarang: unda qanday so'zlar bor?", 'Посмотри на строку выбранного варианта в index.html: какие в ней слова?', 'Look at the picked option’s line in index.html: what words are in it?')
C.s2.rounds[0].hints[1] → L3("Ochiladigan ro'yxat matnni emas, value atributidagi so'zni beradi.", 'Список отдаёт не текст, а слово из атрибута value.', 'The dropdown gives the word from the value attribute, not the text.')
// R2 — change у поля; серия OUT.ali, затем Enter
C.s2.rounds[1].right → L3("Enter lahzasini to'g'ri ilg'adingiz!", 'Момент с Enter угадан точно!', 'You caught the Enter moment exactly!')
C.s2.rounds[1].no.likeInput → L3("Harflarda change hodisasi yuz bermadi — Hodisalar bo'limida faqat input bor.", 'На буквах события change не было — в разделе «События» только input.', 'There was no change event on the letters: the Events section shows only input.')
C.s2.rounds[1].no.never → L3("change yuz berdi — Enter bosilganda.", 'change случился — когда нажали Enter.', 'change did happen, when Enter was pressed.')
C.s2.rounds[1].no.err2 → L3("Qizil xabar yo'q: change — haqiqiy hodisa, brauzer uni biladi.", 'Красного нет: change — настоящее событие, браузер его знает.', 'No red: change is a real event; the browser knows it.')
C.s2.rounds[1].twin.why → L3("Maydondan chiqildi — o'zgarish yakunlandi, change bir marta yuz berdi.", 'Ушли из поля — изменение закончено, и change случился один раз.', 'We left the field, so the change was finished, and change happened once.')
C.s2.rounds[1].hints[0] → L3("Hodisalar bo'limida harflardan keyin nima bor? Enter bosilgandan keyin-chi?", 'Что в «Событиях» после букв? А после Enter?', 'What’s in Events after the letters? And after Enter?')
C.s2.rounds[1].hints[1] → L3("Harflarda Hodisalar bo'limida faqat input paydo bo'ladi. Enter bosilganda qaysi hodisa qo'shiladi?", 'На буквах в «Событиях» появляется только input. Какое событие добавляется по Enter?', 'On letters, only input shows up in Events. Which event is added on Enter?')
C.s2.riddle → L3("Mana qayerda adashibman! Harflarda change hodisasi yuz bermadi — Hodisalar bo'limida faqat input. Enter bosilganda esa change bir marta keldi. change «o'zgarish yakunlandi» degani. Maydonda u maydon o'zgartirib bo'lingach keladi: Enter bosilganda yoki maydondan chiqib ketilganda. Ochiladigan ro'yxatda esa o'zgarish tanlov qilingan zahoti yakunlanadi — shuning uchun u yerda change input bilan birga kelgan edi.",
 'Вот где я промахнулся! На буквах события change не было — в «Событиях» только input. А когда нажали Enter, change пришёл один раз. change значит «изменение закончено». В поле он приходит, когда поле уже изменили: по Enter или когда из поля ушли. А в выпадающем списке изменение заканчивается в тот же миг, как выбрали, — поэтому там change и пришёл вместе с input.',
 'So that’s where I went wrong! There was no change event on the letters: Events shows only input. But when Enter was pressed, change came once. change means “the change is finished”. In a field, it comes once the field has been changed: on Enter or when you leave the field. In a dropdown, the change is finished the moment you pick, which is why change came together with input there.')
// R3 — счётчик change; серия «Qiyin», «Qiyin», «O'rtacha»
C.s2.rounds[2].right → L3("Takror tanlovni payqadingiz!", 'Повторный выбор не обманул!', 'The repeat pick didn’t fool you!')
C.s2.rounds[2].no.once → L3("Keyin «O'rtacha» tanlandi — bu boshqa tanlov, change yana yuz berdi.", 'Потом выбрали «Нормально» — это уже другой выбор, change случился ещё раз.', 'Then Medium was picked; that’s a different choice, so change happened again.')
C.s2.rounds[2].no.each → L3("Ikkinchi marta yana o'sha «Qiyin» tanlandi — tanlov o'zgarmadi, change hodisasi bo'lmadi.", 'Второй раз выбрали тот же «Сложно» — выбор не изменился, и события change не было.', 'The second time, the same Expert was picked; the choice didn’t change, so no change event came.')
C.s2.rounds[2].no.err3 → L3("Qizil xabar yo'q: n qutisi funksiyadan oldin ochilgan va tanlovlar orasida yashaydi.", 'Красного нет: коробка n заведена до функции и живёт между выборами.', 'No red: the n box is made before the function and lives between choices.')
C.s2.rounds[2].why → L3("change faqat tanlov boshqacha bo'lganda keladi: ikkita yangi tanlov — ikkita hodisa.", 'change приходит, только когда выбор стал другим: два новых выбора — два события.', 'change comes only when the choice becomes different: two new choices, two events.')
C.s2.rounds[2].twin.why → L3("«Oson» oldindan tanlangan edi — change bo'lmadi. «Qiyin» — yangi tanlov, bitta hodisa.", '«Легко» уже был выбран — change не было. «Сложно» — новый выбор, одно событие.', 'Beginner was already picked, so no change came. Expert is a new choice: one event.')
C.s2.rounds[2].hints[0] → L3("Har bir tanlovda variant boshqacha bo'ldimi?", 'На каждом выборе вариант стал другим?', 'Did the option become different on every pick?')
C.s2.rounds[2].hints[1] → L3("change tanlov o'zgargandagina keladi. O'sha variantni yana tanlash — o'zgarish emas.", 'change приходит, только когда выбор изменился. Выбрать тот же вариант снова — не изменение.', 'change comes only when the choice changes. Picking the same option again isn’t a change.')
C.s2.hint3 → L3("Yonib turgan bashoratga qarang va unga kodning qaysi qatori olib kelishini toping.", 'Посмотри на подсвеченное предсказание и найди, какая строка кода к нему ведёт.', 'Look at the highlighted prediction and find which code line leads to it.')     // не C.s3.hint3 Урока 27 (правка K)
C.s2.twinNo → L3("Hodisalar bo'limiga va natijaga qarang.", 'Смотри на раздел «События» и на результат.', 'Look at the Events section and the result.')
C.s2.ok → L3("change qachon kelishi endi siz uchun sir emas!", 'Когда приходит change, для тебя больше не секрет!', 'When change comes is no secret to you now!')
```
- Мини-консоли R1:
  - верный — `OUT.pickedPre` + `hard` / `easy`;
  - `text` — тексты `OUT.hard` / `OUT.easy`;
  - `index` — «2» / «0»;
  - `err` — `OUT.redErr`.
- Мини-страницы R2 — подписи из букв `OUT.ali` и `UI.enterRow`; в близнеце последняя подпись `UI.leaveRow`.
- Тексты R2 опираются на `OUT.ali` из трёх букв (правка H Урока 28).
- Порядок после R2: реакция → `riddle` при любом ответе → близнец при промахе (по 01).

### S3 — показ «Флажок: checked»
```
C.s3.say → L3("Ochiladigan ro'yxatni eshitishni o'rgandik. Galochka-chi: u qo'yilganini qanday bilamiz? Xotiraga qarab turing.", 'Слушать выпадающий список научились. А галочка — как узнать, что она стоит? Следи за «Памятью».', 'We’ve learned to listen to a dropdown. What about a tick: how do we know it’s there? Watch Memory.')
C.s3.steps[0] → L3("Mana o'sha ovoz yoqib-o'chirgichi. Sahifada u — galochka: type atributi checkbox bo'lgan input. Bir bosish galochka qo'yadi, yana bir bosish olib tashlaydi. Kod galochkada change hodisasini kutadi: galochka almashgan zahoti u keladi.",
 'Вот тот самый переключатель звука. На странице это флажок: input с type checkbox. Одно нажатие ставит галочку, ещё одно — снимает. Код ждёт у флажка событие change: оно приходит, как только галочка поменялась.',
 'Here’s that sound switch. On the page, it’s a checkbox: an input with type checkbox. One click ticks it, another click unticks it. The code waits for the change event on the checkbox: it comes as soon as the tick changes.')
C.s3.steps[1] → L3("Qo'yildi — true, olib tashlandi — false. checked galochka qo'yilganmi-yo'qmi, shuni aytadi: ha yoki yo'q. Bu matn emas: Xotirada u qo'shtirnoqsiz turibdi.",
 'Поставили — true, сняли — false. checked говорит, стоит ли галочка: да или нет. Это не текст: в «Памяти» он без кавычек.',
 'Ticked, true; unticked, false. checked tells whether the box is ticked: yes or no. It isn’t text: in Memory it has no quotes.')
C.s3.steps[2] → L3("Bu galochkaning value xususiyati esa — on: galochka qo'yilganda ham, qo'yilmaganda ham. U o'zgarmaydi. Galochka turibdimi — buni faqat checked biladi.",
 'А value у этого флажка — on: и с галочкой, и без. Он не меняется. Стоит ли галочка, знает только checked.',
 'And this checkbox’s value is on, ticked or not. It doesn’t change. Only checked knows whether the box is ticked.')
C.s3.steps[3] → L3("checked o'zi true yoki false bo'lgani uchun uni to'g'ridan-to'g'ri shartga qo'yishadi — xuddi true yoki false turgan quti kabi. Galochka qo'yildi — ovoz yoqildi, olib tashlandi — o'chdi.",
 'checked уже сам true или false, поэтому его ставят прямо в условие — как коробку с true или false. Поставили галочку — звук включён, сняли — выключен.',
 'checked is already true or false itself, so it goes straight into the condition, like a box holding true or false. Ticked, the sound is enabled; unticked, it’s muted.')
C.s3.help[0] → L3("Xotiraga qarang: galochka qo'yilganda va olib tashlanganda nima o'zgaryapti, nima o'zgarmayapti?", 'Смотри на «Память»: что меняется, когда ставят и снимают галочку, а что нет?', 'Look at Memory: what changes when the box is ticked and unticked, and what doesn’t?')
C.s3.help[1] → L3("checked — galochka qo'yilgan bo'lsa true, qo'yilmagan bo'lsa false, qo'shtirnoqsiz. Bu galochkaning value xususiyati doim on.",
 'checked — true, если галочка стоит, и false, если нет, без кавычек. value у этого флажка всегда on.',
 'checked is true if the box is ticked and false if not, with no quotes. This checkbox’s value is always on.')
C.s3.help[2] → L3("Hayotda: qog'oz anketadagi «Ha, xabarlar kelsin» bandi. Uning so'zlari doim bir xil — muhimi, yonida galochka bormi-yo'qmi.",
 'В жизни: строчка «Да, присылать новости» в бумажной анкете. Слова в ней всегда одни и те же — важно, стоит ли рядом галочка.',
 'In real life: the line “Yes, send me news” on a paper form. Its words are always the same; what matters is whether there’s a tick next to it.')
```
- «javob» / «ответ» в `steps[1]` и `steps[3]` нет (раздел 2, п. 11).
- Флажок назван «тем самым переключателем звука», как требует 28/03 п. 4.5 (1).

### S4 — Fill «Настройки слушают»
Общие ключи `empty` и `CYR_JS` — тексты Уроков 23–27; `cyrEv` — Урок 27. Ссылкой из Урока 28: `dotTwice`, `whole`, `callValue` (по правке A), `wholeEv`, `onPrefix28`, `caseEv28`.
```
C.s4.say → L3("Uchta sozlama sizni kutyapti — har birida bitta bo'sh joy.", 'Тебя ждут три настройки — в каждой по одному пропуску.', 'Three settings are waiting for you, each with one blank.')
C.s4.msgs.other — дословно C.s5.msgs.other Урока 28 («Natija «Kerak» qatoridagidek chiqmadi. Konsol va Hodisalar bo'limiga qarang.»)
// R1 — level.¤
C.s4.rounds[0].ask → L3("Tanlov turadigan xususiyatni yozing", 'Впиши свойство, в котором лежит выбор', 'Type the property that holds the choice')
C.s4.rounds[0].goal → L3("Kerak: «Qiyin» tanlansa — «Qiyinlik: hard»", 'Нужно: при «Сложно» — «Сложность: hard»', 'Goal: picking Expert gives “Difficulty: hard”')
C.s4.rounds[0].msgs.dotTwice, callValue, whole → Урок 28, дословно
C.s4.rounds[0].msgs.allText → L3("Bu butun ochiladigan ro'yxatning matni — hamma variantlar birdaniga, tanlangani emas. Tanlov value xususiyatida.", 'Это текст всего списка — все варианты сразу, а не выбранный. Выбор лежит в value.', 'That’s the text of the whole dropdown: all the options at once, not the picked one. The choice is in value.')
C.s4.rounds[0].msgs.allHtml → L3("Bu hamma variantlarning HTML kodi birdaniga, tanlov emas. Tanlov value xususiyatida.", 'Это HTML всех вариантов сразу, а не выбор. Выбор лежит в value.', 'That’s the HTML of all the options at once, not the choice. The choice is in value.')
C.s4.rounds[0].msgs.noText → L3("Ochiladigan ro'yxatda text degan xususiyat yo'q — sahifada undefined. Tanlov value xususiyatida.", 'У списка нет свойства text — на странице undefined. Выбор лежит в value.', 'A dropdown has no text property, so the page shows undefined. The choice is in value.')
C.s4.rounds[0].msgs.index → L3("Bu tanlangan variantning tartib raqami, sanoq noldan boshlanadi. Kerakligi — variantning value atributi.", 'Это номер выбранного варианта по порядку, счёт с нуля. А нужно value варианта.', 'That’s the picked option’s position number, counting from zero. What you need is the option’s value.')
C.s4.rounds[0].msgs.checkedSel → L3("checked galochkada bo'ladi, ochiladigan ro'yxatda u yo'q — sahifada undefined. Ochiladigan ro'yxatdagi tanlov value xususiyatida.", 'checked бывает у флажка, у выпадающего списка его нет — на странице undefined. Выбор списка — в value.', 'checked belongs to a checkbox; a dropdown doesn’t have it, so the page shows undefined. The dropdown’s choice is in value.')
C.s4.rounds[0].msgs.caseValue → L3("Harflar boshqacha: ochiladigan ro'yxatda bunday xususiyat yo'q, sahifada undefined chiqdi. Bu xususiyatning nomi faqat kichik harflardan iborat.", 'Буквы не те: такого свойства у списка нет, на странице undefined. Имя этого свойства пишут только маленькими буквами.', 'The letters are off: the dropdown has no such property, so the page shows undefined. This property’s name is all lowercase.')
C.s4.rounds[0].msgs.collection → L3("Bu bitta qiymat emas, bir nechta narsa birga. Tanlangan variantni boshqa xususiyat beradi.", 'Это не одно значение, а несколько вещей вместе. Выбранный вариант отдаёт другое свойство.', 'That’s not one value but several things together. A different property gives the picked option.')
C.s4.rounds[0].msgs.undef → L3("Sahifada undefined chiqdi: ochiladigan ro'yxatda bunday nomli xususiyat yo'q.", 'На странице undefined: у списка нет свойства с таким именем.', 'The page shows undefined: the dropdown has no property with that name.')
C.s4.rounds[0].msgs.wrongProp29 → L3("Bu xususiyat tanlangan variant haqida emas.", 'Это свойство не про выбранный вариант.', 'That property isn’t about the picked option.')
C.s4.rounds[0].hints[0] → L3("Ochiladigan ro'yxatning qaysi xususiyati tanlangan variantni beradi?", 'Какое свойство списка отдаёт выбранный вариант?', 'Which property of the dropdown gives the picked option?')
C.s4.rounds[0].hints[1] → L3("O'tgan darsdagi maydon kabi: level, nuqta va «hozir nima tanlangan» degan xususiyat.", 'Как у поля в прошлом уроке: level, точка и свойство «что сейчас выбрано».', 'Like the field last lesson: level, a dot, and the property for “what’s picked now”.')
C.s4.rounds[0].hints[2] → L3("Namunaga qarang: unda boshqa ochiladigan ro'yxat.", 'Посмотри на образец: там другой список.', 'Look at the example: it’s a different dropdown.')
C.s4.rounds[0].right → L3("Tanlov kodga yetib keldi!", 'Выбор дошёл до кода!', 'The choice reached the code!')
// R2 — nameInp.addEventListener("¤", save)
C.s4.rounds[1].ask → L3("Hodisani yozing: o'yinchi yozib bo'lib, Enter bosganda ism saqlansin", 'Впиши событие: имя сохраняется, когда игрок закончил и нажал Enter', 'Type the event: the name is saved when the player finishes and presses Enter')
C.s4.rounds[1].goal → L3("Kerak: harflarda — «Saqlandi: —», Enter bosilganda — «Saqlandi: Ali»", 'Нужно: на буквах — «Сохранено: —», после Enter — «Сохранено: Аня»', 'Goal: on letters, “Saved: —”; after Enter, “Saved: Amy”')
C.s4.rounds[1].msgs.wholeEv, onPrefix28, caseEv28 → Урок 28, дословно; cyrEv — Урок 27
C.s4.rounds[1].msgs.inputEach → L3("input har harfda yuz beradi — «Saqlandi» birinchi harfdayoq o'zgardi. O'zgarish yakunlanganda keladigan hodisa — change.", 'input случается на каждую букву — «Сохранено» поменялось уже на первой. Событие, когда изменение закончено, — change.', 'input happens on every letter, so “Saved” changed on the very first one. The event for “the change is finished” is change.')
C.s4.rounds[1].msgs.keyEach → L3("Bu hodisa har bir klaviatura tugmasida yuz beradi — «Saqlandi» harflardayoq o'zgardi. O'zgarish yakunlanganda — change.", 'Это событие бывает на каждой клавише — «Сохранено» менялось уже на буквах. Когда изменение закончено — change.', 'That event happens on every key, so “Saved” changed already on the letters. When the change is finished, it’s change.')
C.s4.rounds[1].msgs.blurEv → L3("Bu maydondan chiqib ketish hodisasi, tekshiruvda esa maydondan chiqilmadi — Enter bosildi, funksiya chaqirilmadi. O'zgarish yakunlanganda — change.", 'Это уход из поля, а в проверке из поля не уходили — нажали Enter, и функция не вызвалась. Когда изменение закончено — change.', 'That’s leaving the field, but nobody left the field in the check; Enter was pressed, and the function wasn’t called. When the change is finished, it’s change.')
C.s4.rounds[1].msgs.clickEv29 → L3("Bu maydonni bosish hodisasi, tekshiruvda esa maydon bosilmadi — funksiya chaqirilmadi.", 'Это нажатие на поле, а в проверке на поле не нажимали — функция не вызвалась.', 'That’s tapping the field, but nobody tapped it in the check, so the function wasn’t called.')
C.s4.rounds[1].msgs.otherEvent29 → L3("Bunday hodisa bor, lekin u yozishni tugatish haqida emas.", 'Такое событие есть, но оно не про конец ввода.', 'That event exists, but it isn’t about finishing typing.')
C.s4.rounds[1].msgs.noEvent29 → L3("Brauzer bunday hodisani bilmaydi: qizil xabar chiqmaydi, funksiya esa chaqirilmaydi.", 'Такого события браузер не знает: красного нет, а функция не вызывается.', 'The browser doesn’t know that event: there’s no red, and the function isn’t called.')
C.s4.rounds[1].hints[0] → L3("Maydondagi o'zgarish yakunlanganda qaysi hodisa yuz beradi?", 'Какое событие случается, когда изменение в поле закончено?', 'Which event happens when the change in the field is finished?')
C.s4.rounds[1].hints[1] → L3("Topishmoqdagidek: harflarda kelmaydi, Enter bosilganda yoki maydondan chiqilganda keladi. Bitta inglizcha so'z, kichik harflar bilan.", 'Как в загадке: на буквах не приходит, приходит по Enter или когда ушли из поля. Одно английское слово маленькими буквами.', 'Like in the riddle: it doesn’t come on letters; it comes on Enter or when you leave the field. One English word in lowercase.')
C.s4.rounds[1].hints[2] — дословно C.s5.rounds[1].hints[2] Урока 28 («Namunaga qarang: unda boshqa maydon va boshqa funksiya.»)
C.s4.rounds[1].right → L3("Enter bosildi — ism saqlandi!", 'Нажали Enter — имя сохранено!', 'Enter pressed, name saved!')
// R3 — sound.¤
C.s4.rounds[2].ask → L3("Galochka qo'yilganini biladigan xususiyatni yozing", 'Впиши свойство, которое знает, стоит ли галочка', 'Type the property that knows whether the box is ticked')
C.s4.rounds[2].goal → L3("Kerak: galochka qo'yilsa — «Ovoz: true», olib tashlansa — «Ovoz: false»", 'Нужно: галочка стоит — «Звук: true», сняли — «Звук: false»', 'Goal: ticked gives “Sound: true”; unticked gives “Sound: false”')
C.s4.rounds[2].msgs.dotTwice, whole → Урок 28, дословно
C.s4.rounds[2].msgs.callChecked → L3("checked — buyruq emas, xususiyat: undan keyin qavs qo'yilmaydi.", 'checked — не команда, а свойство: скобки после него не ставят.', 'checked isn’t a command, it’s a property: no brackets after it.')     // по записи, до запуска (правка C)
C.s4.rounds[2].msgs.valueOn → L3("Bu galochkaning value xususiyati doim on — galochka qo'yilganda ham, qo'yilmaganda ham: sahifada «Ovoz: on». Galochka turibdimi — buni checked biladi.", 'value у этого флажка всегда on — и с галочкой, и без: на странице «Звук: on». Стоит ли галочка, знает checked.', 'This checkbox’s value is always on, ticked or not: the page shows “Sound: on”. Whether it’s ticked, checked knows.')
C.s4.rounds[2].msgs.textOfBox → L3("Galochkaning ichida matn yo'q — «Ovoz:» so'zidan keyin hech narsa chiqmadi. Galochka turibdimi — buni checked biladi.", 'Внутри флажка текста нет — после «Звук:» пусто. Стоит ли галочка, знает checked.', 'There’s no text inside a checkbox, so nothing came after “Sound:”. Whether it’s ticked, checked knows.')
C.s4.rounds[2].msgs.caseChecked → L3("Harflar boshqacha: galochkada bunday xususiyat yo'q, sahifada undefined chiqdi. Bu xususiyatning nomi faqat kichik harflardan iborat.", 'Буквы не те: такого свойства у флажка нет, на странице undefined. Имя этого свойства пишут только маленькими буквами.', 'The letters are off: the checkbox has no such property, so the page shows undefined. This property’s name is all lowercase.')
C.s4.rounds[2].msgs.undefBox → L3("Sahifada undefined chiqdi: galochkada bunday nomli xususiyat yo'q.", 'На странице undefined: у флажка нет свойства с таким именем.', 'The page shows undefined: the checkbox has no property with that name.')
C.s4.rounds[2].msgs.wrongPropBox → L3("Bu xususiyat galochka hozir turibdimi-yo'qmi, shuni aytmaydi.", 'Это свойство не говорит, стоит ли галочка сейчас.', 'That property doesn’t tell whether the box is ticked right now.')
C.s4.rounds[2].hints[0] → L3("Galochkaning qaysi xususiyati «ha» yoki «yo'q» deydi?", 'Какое свойство флажка говорит «да» или «нет»?', 'Which property of the checkbox says yes or no?')
C.s4.rounds[2].hints[1] → L3("Ko'rsatib berilganidek: qo'yilgan bo'lsa true, qo'yilmagan bo'lsa false. value emas.", 'Как в показе: стоит — true, нет — false. Не value.', 'Like in the demo: ticked is true, not ticked is false. Not value.')
C.s4.rounds[2].hints[2] → L3("Namunaga qarang: unda boshqa galochka.", 'Посмотри на образец: там другой флажок.', 'Look at the example: it’s a different checkbox.')
C.s4.rounds[2].right → L3("Galochka o'z holatini aytyapti!", 'Флажок сообщает, стоит ли галочка!', 'The checkbox tells whether it’s ticked!')
C.s4.ok → L3("Ochiladigan ro'yxat, maydon va galochka — uchalasi ham aytilganidek ishlayapti!", 'Список, поле и флажок — все три работают как надо!', 'Dropdown, field, and checkbox: all three work just right!')
```
- Ответа нет в `caseValue`, `collection`, `undef`, `wrongProp29`, `clickEv29`, `otherEvent29`, `noEvent29`, `caseChecked`, `undefBox`, `wrongPropBox` (раздел 2, п. 12). Его дают подсказки.
- `noEvent29` по смыслу совпадает с нейтральным `noEvent28`, но стоит своим ключом (28/03 п. 4.5 (10)).
- После каждого раунда в RU живые элементы получают свою подпись: R1 — `UI.tryPick`, R2 — `UI.tryType`, R3 — `UI.tryTick` (правка H).

### S5 — сборка «Тема по выбору»
```
C.s5.say → L3("O'yinchi mavzu tanlaydi — «Dengiz» tanlansa, butun sahifa moviy bo'lsin. Kodni yig'ing.", 'Игрок выбирает тему — при «Море» вся страница должна стать голубой. Собери код.', 'The player picks a theme: with Ocean, the whole page should turn blue. Build the code.')
C.s5.ask → L3("Tanlanganda yoqiladigan mavzuni yig'ing", 'Собери тему, которая включается при выборе', 'Build a theme that turns on when picked')
C.s5.goal → L3("Kerak: «Dengiz» tanlansa — sahifa moviy, «Oddiy» — oddiy", 'Нужно: при «Море» — страница голубая, при «Обычная» — обычная', 'Goal: Ocean makes the page blue; Plain makes it plain')
C.s5.msgs.allText5 → L3("Bu hamma variantlarning matni birdaniga — u sea bilan hech qachon teng bo'lmaydi, mavzu yoqilmaydi.", 'Это тексты всех вариантов сразу — с sea они не совпадут, тема не включится.', 'That’s all the options’ text at once; it never equals sea, so the theme won’t turn on.')
C.s5.msgs.checkedSel5 → L3("checked galochkada bo'ladi, ochiladigan ro'yxatda u yo'q — mavzu yoqilmaydi.", 'checked бывает у флажка, у списка его нет — тема не включится.', 'checked belongs to a checkbox; a dropdown doesn’t have it, so the theme won’t turn on.')
C.s5.msgs.p1 → L3("Ochiladigan ro'yxatning qaysi xususiyati tanlovni beradi?", 'Какое свойство списка отдаёт выбор?', 'Which property of the dropdown gives the choice?')
C.s5.msgs.textPiece → L3("Dengiz — o'yinchi uchun matn, variantning value atributi esa sea: shart hech qachon bajarilmaydi.", '«Море» — текст для игрока, а value у варианта — sea: условие не выполнится никогда.', 'Ocean is the text for the player, but the option’s value is sea: the condition will never be true.')
C.s5.msgs.p2 → L3("Nima bilan solishtiramiz? index.html faylidagi variantning value atributiga qarang.", 'С чем сравниваем? Посмотри value варианта в index.html.', 'What do we compare with? Look at the option’s value in index.html.')
C.s5.msgs.clickPiece → L3("click — ochiladigan ro'yxatni bosish: u ochilganda bo'ladi, tanlov esa hali eskisi — mavzu bitta tanlovga kechikadi.", 'click — нажатие на список: оно бывает, когда его открывают, а выбор ещё прежний — тема отстанет на один выбор.', 'click is a tap on the dropdown: it happens when it opens, while the choice is still the old one, so the theme lags one choice behind.')
C.s5.msgs.p3 → L3("Qaysi hodisa «tanlov qilindi» degani?", 'Какое событие значит «выбор сделан»?', 'Which event means “the choice is made”?')
C.s5.hints[0] → L3("Ochiladigan ro'yxatdan nima o'qiladi, nima bilan solishtiriladi va qaysi hodisa?", 'Что читаем у списка, с чем сравниваем и какое событие?', 'What do we read from the dropdown, what do we compare it with, and which event?')
C.s5.hints[1] → L3("value o'qiladi, index.html faylidagi variantning value atributi bilan solishtiriladi, hodisa — «tanlov qilindi».", 'Читаем value, сравниваем с value варианта из index.html, событие — «выбор сделан».', 'Read value, compare it with the option’s value from index.html; the event is “the choice is made”.')
C.s5.hints[2] → L3("Namunaga qarang: unda boshqa ochiladigan ro'yxat va boshqa mavzu.", 'Посмотри на образец: там другой список и другая тема.', 'Look at the example: a different dropdown and a different theme.')
C.s5.hintLit — Урок 28 («Yonib turgan bo'lakni joyiga qo'ying.»)
C.s5.ok → L3("Mavzu tanlangan zahoti yoqiladi — variantlarning tartibi va matni boshqa bo'lsa ham!", 'Тема включается сразу, как выбрали, — даже когда порядок и тексты вариантов другие!', 'The theme turns on the moment it’s picked, even when the options’ order and text are different!')
```
- Кусочек `"Dengiz"` — из `OUT.sea` своего языка (`"Море"`, `"Ocean"`).
- Тексты места 1 описывают итог при верных местах 2–3 (по 01).

### S6 — «Найди и почини»
```
C.s6.say → L3("Uchta sozlama aytganimizni qilmayapti. Qizil xabar deyarli hech qayerda yo'q — izni jadvaldan qidiring!", 'Три настройки делают не то, что нужно. Красного почти нигде нет — ищи следы в таблице!', 'Three settings aren’t doing what they should. There’s hardly any red, so look for clues in the table!')
// R1 — сравнение с текстом варианта
C.s6.rounds[0].goal → L3("Kerak: «Qiyin» tanlansa — «Ehtiyot bo'ling!»", 'Нужно: при «Сложно» — «Осторожно!»', 'Goal: picking Expert shows “Careful!”')
C.s6.rounds[0].fixNo.lower → L3("Kichik harf bilan ham bu baribir variant matni, value emas.", 'И маленькими буквами это всё равно текст варианта, а не value.', 'Even in lowercase, it’s still the option text, not value.')
C.s6.rounds[0].fixNo.text → L3("Ochiladigan ro'yxatning textContent xususiyati — hamma variantlarning matni birdaniga: u bitta matnga teng bo'lmaydi.", 'textContent у списка — тексты всех вариантов сразу: с одним текстом он не совпадёт.', 'A dropdown’s textContent is all the options’ text at once; it won’t equal a single text.')
C.s6.msgOk → L3("Bu qator to'g'ri. Funksiya har bir tanlovda ishlayapti — muammo u nima bilan solishtirayotganida.", 'Эта строка верна. Функция срабатывает на каждый выбор — беда в том, с чем она сравнивает.', 'This line is fine. The function runs on every choice; the trouble is what it compares with.')     // R1, строки 1–3, 5–7
C.s6.msgOk8 → L3("Bu qator to'g'ri: ochiladigan ro'yxat change hodisasini kutadi, Hodisalar bo'limida warn chaqiruvi bor. Shart nima bilan solishtirayotganiga qarang.", 'Эта строка верна: список ждёт change, в «Событиях» есть вызов warn. Смотри, с чем сравнивает условие.', 'This line is fine: the dropdown waits for change, and Events shows a warn call. Look at what the condition compares with.')
C.s6.rounds[0].why → L3("Ochiladigan ro'yxat variant matnini emas, value xususiyatini beradi — hard. Solishtirish index.html faylidagi value bilan bo'ladi.", 'Список отдаёт не текст варианта, а value — hard. Сравнивают с value из index.html.', 'The dropdown gives value, hard, not the option text. You compare with the value from index.html.')
C.s6.rounds[0].right → L3("Ogohlantirish chiqdi!", 'Предупреждение на месте!', 'The warning shows up!')
C.s6.rounds[0].hint1 → L3("Hisobga qarang: ochiladigan ro'yxatdan nima o'qildi va nima bilan solishtirildi?", 'Посмотри на «Расчёт»: что прочитано у списка и с чем сравнили?', 'Look at Calculation: what was read from the dropdown, and what was it compared with?')
C.s6.rounds[0].hint2 → L3("Ochiladigan ro'yxat variant matnini beradimi yoki value? index.html faylida variantning value atributini toping.", 'Список отдаёт текст варианта или value? Найди value варианта в index.html.', 'Does the dropdown give the option text or value? Find the option’s value in index.html.')
// R2 — input вместо change
C.s6.rounds[1].goal → L3("Kerak: «Ali» yozib Enter bosilsa — «Saqlandi: 1 marta»", 'Нужно: после ввода «Аня» и Enter — «Сохранено раз: 1»', 'Goal: typing “Amy” and pressing Enter gives “Times saved: 1”')
C.s6.rounds[1].fixNo.key → L3("keydown har bir tugmada, Enter tugmasida ham yuz beradi: to'rtta saqlash.", 'keydown случается на каждой клавише, даже на Enter: четыре сохранения.', 'keydown happens on every key, even Enter: four saves.')
C.s6.rounds[1].fixNo.case → L3("Katta harf bilan bunday hodisa yo'q — bir marta ham saqlanmadi.", 'С большой буквы такого события нет — ни одного сохранения.', 'With a capital letter, there’s no such event: not a single save.')
C.s6.msgOk2 → L3("Bu qator to'g'ri. Funksiya to'g'ri sanayapti — muammo uni qanchalik tez-tez chaqirishayotganida. Hodisalar bo'limiga qarang.", 'Эта строка верна. Функция считает правильно — беда в том, как часто её вызывают. Посмотри на «События».', 'This line is fine. The function counts correctly; the trouble is how often it’s called. Look at Events.')     // R2, строки 1–7
C.s6.rounds[1].why → L3("input har harfda keladi: uchta saqlash. change esa bir marta, yozish tugaganda keladi.", 'input приходит на каждую букву: три сохранения. А change — один раз, когда ввод закончен.', 'input comes on every letter: three saves. change comes once, when typing is finished.')
C.s6.rounds[1].right → L3("Endi ism bir marta saqlanyapti!", 'Теперь имя сохраняется один раз!', 'Now the name is saved once!')
C.s6.rounds[1].hint1 → L3("Hodisalar bo'limiga qarang: save qaysi hodisada va necha marta chaqirilyapti?", 'Посмотри на «События»: на каком событии вызывается save и сколько раз?', 'Look at Events: on which event is save called, and how many times?')
C.s6.rounds[1].hint2 → L3("Bitta saqlash kerak — o'yinchi yozib bo'lganda. Qaysi hodisa shunday ishlaydi?", 'Нужно одно сохранение — когда игрок закончил. Какое событие так работает?', 'One save is needed, when the player is done. Which event works like that?')
// R3 — checked()
C.s6.rounds[2].goal → L3("Kerak: galochka qo'yilsa — «Ovoz: yoqiq», olib tashlansa — «Ovoz: o'chiq»", 'Нужно: галочка стоит — «Звук: включён», сняли — «Звук: выключен»', 'Goal: ticked shows “Sound: enabled”; unticked shows “Sound: muted”')
C.s6.rounds[2].fixNo.str → L3("Qizil xabar yo'q, lekin qo'shtirnoqdagi true — matn, checked esa qo'shtirnoqsiz true: ovoz hech qachon yoqilmaydi.", 'Красного нет, но true в кавычках — текст, а checked — true без кавычек: звук не включится никогда.', 'No red, but true in quotes is text, and checked is true without quotes: the sound will never turn on.')
C.s6.rounds[2].fixNo.on → L3("Qizil xabar yo'q, lekin bu galochkaning value xususiyati doim on — ovoz hech qachon o'chmaydi.", 'Красного нет, но value у этого флажка всегда on — звук не выключится никогда.', 'No red, but this checkbox’s value is always on, so the sound will never turn off.')
C.s6.msgOk3 → L3("Bu qator to'g'ri. Qizil xabar galochka har bosilganda chiqyapti — u qaysi qatordan kelayotganini konsol aytib turibdi.", 'Эта строка верна. Красное появляется при каждом нажатии на флажок — номер строки есть в консоли.', 'This line is fine. The red appears on every click of the checkbox, and the console tells you which line it comes from.')     // R3, строки 1–3, 5–10
C.s6.rounds[2].why → L3("checked — buyruq emas, xususiyat. Undan keyingi qavslarni JavaScript bajarishga urindi, shuning uchun har bosishda qizil xabar chiqdi.", 'checked — свойство, а не команда. Скобки после него JavaScript пытался выполнить, поэтому на каждом нажатии было красное.', 'checked is a property, not a command. JavaScript tried to run the brackets after it, so every click brought red.')
C.s6.rounds[2].right → L3("Ovoz endi galochkaga bo'ysunadi!", 'Звук теперь слушается галочки!', 'The sound obeys the tick now!')
C.s6.rounds[2].hint1 → L3("Qizil xabar qachon chiqdi: ishga tushganda yoki galochka bosilganda? Unda nima deyilgan?", 'Когда появилось красное — при запуске или при нажатии на флажок? Что в нём сказано?', 'When did the red appear: on Run or on a click of the checkbox? What does it say?')
C.s6.rounds[2].hint2 → L3("checked — buyruqmi yoki xususiyat? Undan keyin qavs kerakmi?", 'checked — команда или свойство? Нужны ли после него скобки?', 'Is checked a command or a property? Does it need brackets after it?')
C.s6.hint3Line, C.s6.hint3 — тексты Урока 25.
C.s6.ok → L3("Uchala sozlama yana safga qaytdi!", 'Все три настройки снова в строю!', 'All three settings are back in line!')
```
- `fixNo.lower` правдив, только если `OUT.hard` в нижнем регистре не равен `hard` (правка J).
- `fixNo.key` и `why` R2 опираются на `OUT.ali` из трёх букв.
- Исходы раундов подряд разные: «никогда», «слишком часто», «красное».

### S7 — «Своя настройка»
Ссылкой:
- общий `CYR_JS`;
- `cyrSel` — Урок 23, `cyrEv` — Урок 27, `cyrCls` — Урок 26;
- Урок 27: `nameBadFn`, `nameBusyFn`, `nameTaken`, `dupBox`, `syntax8`, `noFn8`, `name27`, `constBox`, `listenCase`, `other8`;
- Урок 28: `empty1`, `onPrefix28`, `caseEv28`, `strFn` и `called28` в редакции 28/03 п. 4.2.
```
C.s7.say → L3("Oxirgi vazifa — namunasiz! Sozlama tanlang: har bir tanlovdan keyin sahifa kartochkadagidek o'zgarsin. Bu safar kod butunlay sizniki.", 'Последнее задание — без образца! Выбери настройку: после каждого выбора страница должна меняться, как на карточке. На этот раз код целиком твой.', 'Last task, no example! Pick a setting: after every choice, the page should change the way the card shows. This time the code is all yours.')
C.s7.ask → L3("Sozlama tanlang va sahifani tanlovni eshitishga o'rgating", 'Выбери настройку и научи страницу слышать выбор', 'Pick a setting and teach the page to hear the choice')
// до запуска
C.s7.msgs.empty1 — Урок 28
C.s7.msgs.empty2 → L3("Funksiya ichi bo'sh: har bir harakatdan keyin nima bo'lishi kerakligini yozing.", 'Тело функции пустое: впиши, что должно происходить после каждого действия.', 'The function body is empty: write what should happen after every action.')
C.s7.msgs.empty3 → L3("Oxirgi qator bo'sh: elementni tanlovni eshitishga o'rgatadigan qatorni yozing.", 'Последняя строка пустая: впиши строку, которая научит элемент слышать выбор.', 'The last line is empty: write the line that teaches the element to hear the choice.')
C.s7.msgs.noListen29 → L3("Element shunday o'rgatiladi: uning qutisi, nuqta, addEventListener, qavs ichida hodisa va funksiya.", 'Элемент учат слушать так: его коробка, точка, addEventListener, в скобках событие и функция.', 'This is how an element learns to listen: its box, a dot, addEventListener, and in brackets the event and the function.')
// при запуске
C.s7.msgs.callProp → L3("value va checked — buyruq emas, xususiyat: ulardan keyin qavs qo'yilmaydi.", 'value и checked — не команды, а свойства: скобки после них не ставят.', 'value and checked aren’t commands, they’re properties: no brackets after them.')
C.s7.msgs.notEl29 → L3("addEventListener faqat elementda bo'ladi, nuqtadan oldin turgan narsa esa element emas. Element birinchi qatordagi qutida.", 'addEventListener бывает только у элемента, а перед точкой не элемент. Элемент лежит в коробке из первой строки.', 'Only an element has addEventListener, and what’s before the dot isn’t an element. The element is in the box from the first line.')
// событие — после чистого запуска
C.s7.msgs.clickSel → L3("Ochiladigan ro'yxat bosilishi u ochilganda bo'ladi — tanlov hali eskisi, sahifa bitta tanlovga kechikadi. Jadvalga qarang. Tanlov qilindi — bu change.", 'Нажатие на список бывает, когда его открывают, — выбор ещё прежний, и страница отстаёт на один выбор. Посмотри на таблицу. Выбор сделан — это change.', 'A click on the dropdown happens when it opens, while the choice is still the old one, so the page lags one choice behind. Look at the table. The choice is made: that’s change.')
C.s7.msgs.pressBox → L3("Bu hodisa galochka almashishidan oldin yuz beradi — sahifa teskarisini ko'rsatadi. Jadvalga qarang. Galochka almashdi — bu change.", 'Это событие бывает раньше, чем галочка поменялась, — страница показывает наоборот. Посмотри на таблицу. Галочка поменялась — это change.', 'That event happens before the tick changes, so the page shows the opposite. Look at the table. The tick changed: that’s change.')
C.s7.msgs.keyEv29 → L3("Bu klaviatura tugmasi hodisasi, tekshiruvda esa faqat bosildi — funksiya chaqirilmadi.", 'Это событие клавиш, а в проверке только нажимали — функция не вызвалась.', 'That’s a keyboard event, but the check only used clicks, so the function wasn’t called.')
C.s7.msgs.otherEvent29s → L3("Bunday hodisa bor, lekin u tanlov haqida emas.", 'Такое событие есть, но оно не про выбор.', 'That event exists, but it isn’t about the choice.')
C.s7.msgs.noEvent29 → = S4 R2
// видимая серия
C.s7.msgs.bareProp → L3("Bunday nomli alohida quti yo'q: bu elementning xususiyati. Qutining nomi, nuqta va xususiyat deb yozing.", 'Отдельной коробки с таким именем нет: это свойство элемента. Пиши имя коробки, точку и свойство.', 'There’s no separate box with that name: it’s a property of an element. Write the box name, a dot, and the property.')     // только на событии (правка A)
C.s7.msgs.typeName29 → L3("Qizil xabar tanlov paytida chiqdi: funksiya ichida JavaScript bilmaydigan nom bor. Uni koddagi qutilar bilan solishtiring.", 'Красное появилось во время выбора: внутри функции имя, которого JavaScript не знает. Сравни его с коробками в коде.', 'Red appeared during a choice: there’s a name inside the function that JavaScript doesn’t know. Compare it with the boxes in the code.')
C.s7.msgs.typeNull29 → L3("Qizil xabar tanlov paytida chiqdi: qutida null, selektor sahifadan hech narsa topmagan. Selektorni tekshiring.", 'Красное появилось во время выбора: в коробке null — селектор ничего не нашёл на странице. Проверь селектор.', 'Red appeared during a choice: the box holds null, so the selector found nothing on the page. Check the selector.')
C.s7.msgs.typeType29 → L3("Qizil xabar tanlov paytida chiqdi: funksiya ichida buyruq yoki xususiyat kerakligidek yozilmagan. Harfma-harf solishtiring.", 'Красное появилось во время выбора: в функции команда или свойство записаны не так. Сравни буква в букву.', 'Red appeared during a choice: a command or property inside the function isn’t written the way it should be. Compare letter for letter.')
C.s7.msgs.silent29 → L3("Tanlab ko'rdik, lekin funksiya bir marta ham ishlamadi. Kim eshitayotganini va qaysi hodisa berilganini tekshiring.", 'Выбирали, а функция ни разу не сработала. Проверь, кто слушает и какое событие.', 'We made choices, but the function never ran. Check who’s listening and which event it is.')     // нет ни одного вызова (правка B)
C.s7.msgs.allText7 → L3("Kod hamma variantlarni birdaniga o'qiyapti, tanlanganini emas. Tanlov value xususiyatida.", 'Код читает все варианты сразу, а не выбранный. Выбор лежит в value.', 'The code reads all the options at once, not the picked one. The choice is in value.')
C.s7.msgs.colorIgnored → L3("Brauzer rangni qabul qilmadi: style xususiyatiga CSS bilmaydigan qiymat tushdi. CSS uchun rang tanlangan variantning value atributida.", 'Браузер не принял цвет: в style попало значение, которого CSS не знает. Цвет для CSS лежит в value выбранного варианта.', 'The browser didn’t accept the color: style got a value CSS doesn’t know. The color for CSS is in the picked option’s value.')
C.s7.msgs.textNotValue → L3("Qo'shtirnoq ichida variant matni turibdi, ochiladigan ro'yxat esa value beradi. index.html faylidagi value atributiga qarang.", 'В кавычках — текст варианта, а список отдаёт value. Посмотри value в index.html.', 'In quotes there’s the option text, but the dropdown gives value. Look at value in index.html.')     // «Rang» и «Qiyinlik» (правка E)
C.s7.msgs.noElse → L3("Boshqa variant tanlanganda ham ogohlantirish qoldi: boshqa variantlar uchun alohida blok kerak — else bloki.", 'После другого выбора предупреждение осталось: для других вариантов нужен свой блок — блок else.', 'After another option was picked, the warning stayed: other options need their own block, the else block.')
C.s7.msgs.assignCheck → L3("Shartdagi bitta tenglik belgisi so'ramaydi — galochkaning holatini o'zi o'zgartirib qo'yadi. So'rash uchun shunchaki checked yetarli yoki uchta tenglik belgisi.", 'Один знак равно в условии не спрашивает — он сам меняет галочку. Чтобы спросить, хватит просто checked или трёх знаков равно.', 'One equals sign in the condition doesn’t ask; it changes the tick itself. To ask, plain checked is enough, or three equals signs.')     // первым в группе флажка (правка D)
C.s7.msgs.valueOn7 → L3("Bu galochkaning value xususiyati doim on — galochka qo'yilganda ham, qo'yilmaganda ham. Galochka turibdimi — buni checked biladi.", 'value у этого флажка всегда on — и с галочкой, и без. Стоит ли галочка, знает checked.', 'This checkbox’s value is always on, ticked or not. Whether it’s ticked, checked knows.')
C.s7.msgs.strBool → L3("Qo'shtirnoqdagi true yoki false — matn, checked esa qo'shtirnoqsiz true yoki false: ular hech qachon teng bo'lmaydi.", 'true или false в кавычках — текст, а checked — true или false без кавычек: они не совпадут никогда.', 'true or false in quotes is text, but checked is true or false without quotes: they’ll never be equal.')
C.s7.msgs.textOfBox7 → L3("Galochkaning ichida matn yo'q. Galochka turibdimi — buni checked biladi.", 'Внутри флажка текста нет. Стоит ли галочка, знает checked.', 'There’s no text inside a checkbox. Whether it’s ticked, checked knows.')
C.s7.msgs.flipBox → L3("toggle har bosishda almashtiradi va galochkaga qaramaydi. checked bo'yicha hal qiling.", 'toggle переключает на каждом нажатии и не смотрит на галочку. Решай по checked.', 'toggle flips on every click and ignores the tick. Decide by checked.')
C.s7.msgs.table29 → L3("Tanlab ko'rdik, sahifa esa kartochkadagidek o'zgarmayapti. Harakatlar jadvaliga qarang.", 'Выбирали, а страница меняется не так, как на карточке. Посмотри на таблицу действий.', 'We made choices, but the page doesn’t change the way the card shows. Look at the actions table.')
// скрытая серия
C.s7.msgs.indexOrder → L3("Variant raqami tartibga bog'liq: variantlar o'rni almashdi — raqam ham boshqa bo'ldi. Ishonchlisi — value.", 'Номер варианта зависит от порядка: варианты переставили — и номер стал другим. Надёжно — value.', 'An option’s number depends on the order: the options were rearranged, so the number changed. value is reliable.')
C.s7.msgs.labelHidden → L3("Variantlar matni o'zgardi — kod ishlamay qoldi: u matnga qarayapti. value o'zgarmaydi — unga qarang.", 'Тексты вариантов поменялись — и код перестал работать: он смотрит на текст. value не меняется — смотри на него.', 'The option text changed, and the code stopped working: it looks at the text. value doesn’t change, so look at that.')
C.s7.msgs.hiddenPick → L3("Variantlarning o'rnini va matnini o'zgartirib, yana tanlab ko'rdik — natija boshqacha chiqdi. Jadvalning oxirgi qatorlariga qarang.", 'Мы переставили варианты, поменяли их тексты и выбрали снова — вышло не то. Посмотри на последние строки таблицы.', 'We rearranged the options, changed their text, and picked again, and got something else. Look at the last rows of the table.')
C.s7.msgs.hiddenBox → L3("Sahifa galochka allaqachon qo'yilgan holda ochildi — natija boshqacha chiqdi. Jadvalning oxirgi qatorlariga qarang.", 'Страница открылась с уже стоящей галочкой — вышло не то. Посмотри на последние строки таблицы.', 'The page opened already ticked, and the result was different. Look at the last rows of the table.')
C.s7.hints[0] → L3("Tanlovdan keyin nima o'zgarishi kerak? Elementdan nima o'qiladi: ochiladigan ro'yxatda — value, galochkada — checked?", 'Что должно меняться после выбора? Что читать у элемента: у списка — value, у флажка — checked?', 'What should change after the choice? What do you read from the element: value for a dropdown, checked for a checkbox?')
C.s7.hints[1] → L3("Tanlovdan keyin bajariladigani funksiya ichiga yoziladi. Oxirgi qator: elementning qutisi, nuqta, addEventListener, qavs ichida qo'shtirnoqda change va funksiya nomi qavssiz.",
 'Что делать после выбора — внутрь функции. Последняя строка: коробка элемента, точка, addEventListener, в скобках change в кавычках и имя функции без скобок.',
 'What happens after the choice goes inside the function. The last line: the element’s box, a dot, addEventListener, and in brackets change in quotes and the function name without brackets.')
C.s7.hints[2] — дословно C.s8.hints[2] Урока 28 («Namuna boshqa kartochka uchun yozilgan. Undan o'z kartochkangizga kerakli qismini oling.»)
C.s7.ok → L3("Sozlama tanlovni eshityapti — sahifa qanday ochilmasin!", 'Настройка слышит выбор — как бы ни открылась страница!', 'The setting hears the choice, however the page opens!')
```
- `UI.inputToo` / `UI.clickToo` печатаются после успеха, если в `¤3` стоит `input` у списка или флажка, или `click` у флажка.
- `ok` правдив для обеих скрытых проверок: переставленные варианты и уже стоящая галочка.

### E2 — итог
```
C.e2.eyebrow — Урок 28 («Xulosa» / «Итог» / “Summary”)
C.e2.ask → L3('Sahifa tanlovni eshitadi', 'Страница слышит выбор', 'The page hears the choice')
C.e2.roles.value → L3('level.value — tanlangan variantning value atributi; matn — o\'yinchi uchun', 'level.value — value выбранного варианта; текст — для игрока', 'level.value: the picked option’s value; the text is for the player')
C.e2.roles.change → L3('change — tanlov qilindi: ochiladigan ro\'yxat va galochkada darhol; o\'sha variant — hodisa yo\'q', 'change — выбор сделан: у списка и флажка сразу; тот же вариант — события нет', 'change: the choice is made, right away for a dropdown and a checkbox; the same option, no event')
C.e2.roles.field → L3('maydonda: input — har harf, change — Enter yoki maydondan chiqilganda', 'в поле: input — каждая буква, change — по Enter или когда ушли из поля', 'in a field: input on every letter; change on Enter or on leaving the field')
C.e2.roles.checked → L3('sound.checked — true yoki false; value doim on', 'sound.checked — true или false; value всегда on', 'sound.checked: true or false; value is always on')
C.e2.say[k:'riddle'] → L3("change bilan input bir xil deb o'ylagan ekanman: ochiladigan ro'yxatda ular rostdan birga keladi, maydonda esa input har harfni eshitadi, change esa yozib bo'lishlarini kutadi.",
 'Я-то думал, что change и input — одно и то же: в списке они правда приходят вместе, а в поле input слышит каждую букву, change же ждёт, когда допечатают.',
 'I thought change and input were the same: in a dropdown they really do come together, but in a field input hears every letter, while change waits until the typing is done.')
C.e2.say[k:'value'] → L3("Ochiladigan ro'yxat tanlangan variantning value atributini beradi: matn — o'yinchi uchun, value — kod uchun.", 'Список отдаёт value выбранного варианта: текст — для игрока, value — для кода.', 'The dropdown gives the picked option’s value: the text is for the player, value is for the code.')
C.e2.say[k:'change'] → L3("change «tanlov qilindi» degani: ochiladigan ro'yxat va galochkada u darhol keladi, o'sha variantni yana tanlash esa hodisa bermaydi.", 'change значит «выбор сделан»: у списка и флажка он приходит сразу, а повторный выбор того же варианта события не даёт.', 'change means “the choice is made”: for a dropdown or a checkbox it comes right away, and picking the same option again gives no event.')
C.e2.say[k:'field'] → L3("Maydonda input har harfni eshitadi, change esa o'zgarish yakunlanganda keladi: Enter bosilganda yoki maydondan chiqib ketilganda.", 'В поле input слышит каждую букву, а change приходит, когда изменение закончено: по Enter или когда из поля ушли.', 'In a field, input hears every letter, and change comes when the change is finished: on Enter or when you leave the field.')
C.e2.say[k:'checked'] → L3("checked galochka turibdimi, shuni aytadi: true yoki false, qo'shtirnoqsiz. Uni to'g'ridan-to'g'ri shartga qo'yish mumkin.", 'checked говорит, стоит ли галочка: true или false, без кавычек. Его можно ставить прямо в условие.', 'checked tells whether the box is ticked: true or false, with no quotes. It can go straight into a condition.')
C.e2.say[k:'own'] → L3("Mana sizning sahifangiz tanlovni qanday eshitadi.", 'А вот как твоя страница слышит выбор.', 'And here’s how your page hears the choice.')
C.e2.say[k:'ownKodi'] → L3("Mana mening tugmam: qaysi variant tanlansa, uning value atributi rangga aylanadi.", 'А вот моя кнопка: какой вариант выбрали, его value и становится цветом.', 'And here’s my button: whichever option is picked, its value becomes the color.')
C.e2.say[k:null] → L3("Endi sahifa harflarni ham, tanlovni ham, galochkani ham eshitadi. Haqiqiy o'yinda bularning hammasi bitta anketaga yig'iladi: ism, qiyinlik, ovoz — va «Yuborish» tugmasi. HTML darslarida ko'rgandik: anketa tugmasi bosilsa, sahifa qaytadan ochiladi, maydonlar esa tozalanib qoladi. Anketani birorta so'zini yo'qotmasdan qanday yuboramiz? Keyingi darsda shuni o'rganamiz!",
 'Теперь страница слышит и буквы, и выбор, и галочки. В настоящей игре всё это собирают в одну анкету: имя, сложность, звук — и кнопка «Отправить». Мы видели это в уроках HTML: нажмёшь кнопку анкеты — страница открывается заново, а поля очищаются. Как отправить анкету и не потерять ни слова? Это узнаем в следующем уроке!',
 'Now the page hears letters, choices, and ticks. In a real game, all of this goes into one form: name, difficulty, sound, and a Send button. We saw it in the HTML lessons: press the form’s button, and the page opens again, with the fields wiped clean. How do we send the form without losing a single word? We’ll find out in the next lesson!')
```
- `riddle` — разгадка одной фразой, как требует E2 методиста.
- В голосе моста нет `submit`, номера и названия урока; тема — анкета и кнопка «Yuborish».
- «Endi sahifa harflarni ham…» перекликается с началом моста Урока 28 («Endi sahifa har bir harfni eshitadi»).
- `UI.nextLesson` + `UI.next` — печатно. В RU и EN `roles` с кодом — печатные строки.

## 4. Правки, которые меняют механику или данные (на подтверждение методисту)

**A. S7 `bareProp` — только на событии** (как правка B Урока 28). ReferenceError на `value` / `checked` при запуске идёт по общему порядку:
- `noFn8`, если неизвестное имя начинает второй аргумент `¤3`;
- иначе `name27`.

**B. S7 `silent29`:** за видимую серию в журнале нет ни одного вызова функции (как правка C Урока 28).

**C. `callChecked` (S4 R3) — по образцу `callValue` после правки A Урока 28.**
- Условие: `v` без учёта регистра подходит под «checked, необязательные пробелы, `(`»: `checked()`, `checked( )`, `checked("")`.
- Проверка — до `whole`.
- `callValue` в S4 R1 — ссылкой, в той же широкой форме.

**D. S7, флажок:**
- `assignCheck` — **первым** в группе «состояние не как на карточке» для флажка. Иначе `checked = "true"` уйдёт в `strBool`, а `checked = false` — в общий `table29`.
- Текст нейтральный: при `= false` галочка снимается, а не ставится.
- **«Kerak» у флажка считается от действия серии** («qo'yildi» → подсказка видна), а столбец таблицы показывает настоящий `checked` после обработки. Это по образцу правки E Урока 28: при `checked = true` код сам возвращает галочку.

**E. `textNotValue` — у обеих карточек со списком** («Rang» и «Qiyinlik»), после `colorIgnored`.
- `if (color.value === "Oltin")` у «Rang» — та же ошибка. Сейчас она уходит в общий `table29`.
- Порядок группы списка: `allText7` → `colorIgnored` → `textNotValue` → `noElse` → `table29`.

**F. Ярлык строки «Hodisalar» у элемента внутри `label`** — текст `label` без текста самого элемента. Иначе у списка ярлык «Qiyinlik Oson O'rtacha Qiyin». Касается общего правила 28/03 п. 5.6.

**G. Таблица — общий компонент 28/03 п. 5.9:**
- заголовок `UI.pickTable` «Harakatlar jadvali» / «Таблица действий» / “Actions table”;
- первый столбец `UI.didWhat`;
- строки: `UI.pickRow`, `UI.tickOn`, `UI.tickOff`, `UI.letterRow`, `UI.enterRow`, `UI.leaveRow`.
- «Tanlov jadvali» не берём: в S4 R2 и S6 R2 серия — буквы и Enter.

**H. Подпись живых элементов — по странице:**
- `UI.tryPick` — список: H2, S1, S2 R1/R3, S4 R1, S5, S6 R1, S7 «Rang» / «Qiyinlik»;
- `UI.tryTick` — флажок: S3, S4 R3, S6 R3, S7 «Maslahatlar»;
- `UI.tryType` Урока 28 — поле: S2 R2, S4 R2, S6 R2.

**I. `C.s7.checklist[3]` — два текста:** `.pick` для «Rang» / «Qiyinlik» и `.box` для «Maslahatlar». Скрытые проверки у них разные.

**J. `OUT` (раздел 3):**
- EN-тексты вариантов не совпадают с `value` ни в каком регистре:
  - иначе ложное `fixNo.lower` в S6 R1 даёт верный результат;
  - иначе пропадает ловушка H2.
- EN-цвета — не имена CSS. CSS не различает регистр: “Gold” приняли бы, и `colorIgnored` / `textNotValue` разошлись бы с экраном.
- RU — «Легко / Нормально / Сложно», без рода.
- Новые `OUT.timesPre` / `OUT.timesPost` — счётчик без согласования.

**K. S2 — свои ключи:**
- `C.s2.hint3`, а не `C.s3.hint3` Урока 27: там «variant» / «вариант» / “option” значит вариант ответа, а в этом уроке это пункт списка;
- `C.s2.ask`, `C.s2.twinNo`;
- у каждого раунда — `hints[0]`, `hints[1]`, в черновике подсказок нет (как правка G Урока 28).

**L. Образы помощи 1-2-3** — механика не меняется, меняются данные:
- S1 `help[2]` — заказ в кафе с кодовым именем блюда, без номера: номер ведёт к `selectedIndex`;
- S3 `help[2]` — строчка анкеты с галочкой: выключатель света занят Уроком 27.

## 5. Сверка с подтверждением Урока 28

Подтверждение пришло до того, как тексты были дописаны. Всё ниже уже учтено в разделах 1–4.

1. **Мост E1 → H2.** `say[0]` начинается с «O'yinchi nimani tanlaganini qanday bilamiz?» / «Как узнать, что выбрал игрок?» / “How do we know what the player picked?” — дословно, на трёх языках (п. 4.5 (1)).
   - Флажок в S3 `steps[0]` — «o'sha ovoz yoqib-o'chirgichi» / «тот самый переключатель звука» / “that sound switch”.
   - Пункт списка — «variant»; «ro'yxat» не звучит без «ochiladigan».
2. **Название.**
   - META — «29-dars. Tanlov: change hodisasi» / «Урок 29. Выбор: событие change» / “Lesson 29. Choice: the change event”.
   - Без номера совпадает с `UI.next` Урока 28 дословно. «Tanlash» из поручения не используется.
3. **«yozuv».** Текст пункта — «variant matni»; «yozuv» в уроке не звучит ни разу.
4. **Ключи Урока 28.**
   - Ссылкой: `whole`, `dotTwice`, `callValue`, `wholeEv`, `onPrefix28`, `caseEv28`, `strFn`, `called28` (в редакции п. 4.2, без «maydon»).
   - Моя прежняя мысль о своих `strFn29` / `called29` снята: тексты 4.2 уже нейтральные.
   - Не годятся и заменены своими: `noListen29`, `notEl29`, `bareProp`, `typeName29`, `typeNull29`, `typeType29`, `silent29`, `table29`, `hiddenPick` / `hiddenBox`, `inputEach` / `keyEach` / `blurEv`, `clickEv29`, `otherEvent29` / `otherEvent29s`, `noEvent29`.
   - Без пометки «(Урок 28)» в черновике стоят `caseValue` и `undef` — это свои ключи Урока 29 со своими текстами («ochiladigan ro'yxatda»), а не ссылки.
5. **Подача.**
   - Вкладка «Hodisalar»: `click`, `input`, `change` — всегда.
   - Ярлык — текст `label`, с уточнением правки F.
   - Серия — действия Урока 28 + `enter`, `leave`, `pick`.
   - Таблица — общий компонент: свой заголовок `UI.pickTable` и столбец `UI.didWhat` (правка G).
   - «Память» — `JE_UI.valueLine` и у списка, и у флажка (`value: "on"`), плюс `JE_UI.checkedLine`.
   - `UI.tryPick` — по образцу `UI.tryType`, RU без рода: «Теперь попробуй выбрать что-нибудь».
6. **`changeEv` Урока 28** («change har harfda emas, maydondan chiqib ketilganda yoki Enter bosilganda yuz beradi») совпадает с S2 `riddle`, E2 `riddle` и плашкой `field`. Слова те же: «maydondan chiqib ketilganda», «Enter bosilganda».
7. **Страница с полем** — без изменений: `#name` с `OUT.namePh`, `#hello` с `OUT.helloStart` / `OUT.helloPre`, строка серии `OUT.ali`.
   - S2 R2, S4 R2, S6 R2 опираются на три буквы `OUT.ali` (правка H Урока 28).
   - В S4 R2 и S6 R2 вместо `#hello` стоит `#saved` (по 01).
