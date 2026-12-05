# Урок 17 JS «length и последний элемент»: подтверждение методиста

Агент: методист · Область: Урок 17 JS «length и последний элемент» (`lessons/javascript/09q2-massivy.jsx`, n: 9, часть k: 2). Документ отвечает на тексты редактора (`docs/resheniya-js/urok-17/02-redaktor.md`, разделы 1–4) к черновику `01-metodist.md` · Итог: passed. Файлы не менял.

**Что главнее чего для исполнителя:** `03` > `02` > `01`.
- Тексты — дословно из раздела 3 файла `02`. Исключение — ключи, которые этот документ меняет или добавляет (п. 4).
- Механика и порядок причин — по п. 3 этого документа.
- Экраны, коды, остановки показов, журнал и движок — по `01` (разделы 3–5), с поправками ниже.

## 1. Правки редактора

### Раздел 4 — правки A–I: принимаю все, две с поправкой

- **A — принимаю.** Подпись длины в «Памяти» — «length: 4» на всех языках.
  - `JeVal` сам дописывает «: N» после `JE_UI.len`. Поэтому шаблон с `{n}` не нужен, достаточно `Object.assign(JE_UI, { len: UI.lenLabel, arrType: UI.arrType })`.
  - CSS Урока 16, который прячет `.je-len`, в этот урок не переносится.
- **B — принимаю.** Близнец S2 R2 — `stars = [3, 7, 6, 9, 4]`, варианты прежние: 5 · 9 · 4 (верный) · undefined. Теперь 5 означает только «сколько чисел», и `twin.why` говорит правду.
- **C — принимаю с поправкой.** Запасная программа E2 — `[shield, key, map]`, вещи из `OUT` языка урока.
  - Какую вещь дописывает `grow`: `OUT.apple`. Если последняя вещь ученика по тексту совпадает с `OUT.apple` языка урока, дописывается `OUT.potion`. Иначе смена последней вещи будет незаметна, а ученик может сам положить «olma».
  - Если программы ученика нет, E2 показывает запасную, и `own` («Mana, sizning omboringiz») стал бы неправдой. Для этого случая новый ключ `ownKodi` (п. 4).
- **D — принимаю.** Образец третьей ступени S7: `toys = ["kubik", "mashina"]` (ru «кубик», «машинка», en “block”, “car”).
- **E — принимаю с поправкой.** Причины `roundBr` и `literal` в S7 правдивы только для ¤3: они говорят про «номер ячейки» и «достань вещь».
  - Для ¤2 нужны свои ключи `roundBr2` и `literal2` (п. 4).
  - `literal` срабатывает, только если всё поле — одна строка в кавычках. На записи `"x" + A[…]` текст «это текст, написанный руками» был бы правдой лишь наполовину.
  - Условия `cntHand` и `lastHand` сужены ещё сильнее, чем предлагает редактор (п. 3, S7).
- **F — принимаю.** `C.s2.ok` звучит после трёх раундов.
- **G — принимаю.** `UI.runBag`, `UI.runLv`, `UI.runStore`, `UI.nItems`, `UI.nLevels`. Это печатные строки, `{n}` в них остаётся цифрой.
- **H — принимаю.** Ключи S3 — по раундам. Общие тексты R2 и S7 даются ссылкой на R1.
- **I — принимаю.** Проверку по всему уроку беру в список исполнителя (п. 5).

### Раздел 1 — ответы на мои вопросы: согласен со всеми

- В речи остаётся «length». «uzunlik» звучит один раз, в S1 `steps[2]`. Дальше в сюжете — «narsalar soni», в правиле — «elementlar soni».
- `inv.length` пишется в реплике как в коде. `- 1` — «minus bir». Арифметика — через запятые.
- Формула на весь урок — «Oxirgi narsaning indeksi narsalar sonidan bitta kam.» Аффикс ставится к «soni», не к коду.
- Чтение кода: «inv, kvadrat qavsda inv.length minus bir». RU — «inv с индексом inv.length минус один», EN — “inv at index inv.length minus one”.
- Разводящая фраза — «Narsa to'rtta, oxirgisining indeksi esa uch.»
- «u funksiya emas, uni chaqirmaymiz»; скобки — «oddiy qavslar».
- «За краем» → «oxirgi katakdan keyin», в паре с «bunday katak yo'q, u yerda undefined». Нового «ya'ni» нет.
- «oxirgi element» — в правиле, «oxirgi narsa» — в сюжете; «oxirgisidan oldingi narsa».
- Новые зачины: «Javobini topdim!», «Bitta katak o'tib ketibman shekilli…», «Sezgir ekansiz!» / «Bu gal ikkalamiz ham adashdik!», «Ana, gap nimada ekan!», «Bor-yo'g'i bitta katakka oshib ketibman!».
- Строки `OUT` подтверждаю целиком. RU «Последняя: » — к слову «вещь». Хранилище в речи — «ombor».
- Название Урока 18 — «Massivlarni o'zgartirish: push va pop» / «Изменение массивов: push и pop» / “Changing arrays: push and pop”.
- Образы помощи: галерея телефона (S1) вместо корзины, очередь (S4).
- «kamida beshta narsa bo'lsa», «katta yoki teng belgisi».
- Аффиксы — по п. 12 редактора.

### Раздел 2 — замечания к замыслу: принимаю целиком

- Ложь в `twin.why` S2 R2 → правка B.
- Повтор вещи в E2 → правка C.
- «top» вместо «to'p» → правка D.
- `cntHand` / `lastHand` на строке в кавычках → правка E.
- RU без рода ученика: «а код остался прежним», «В яблочко!».
- Нет дословных повторов соседних уроков. Похвалы и зачины разнесены.
- Новые слова — с пометкой draft.
- Риски длины строк — в раскладку (п. 5).
- **Одна поправка к п. 8 редактора.** `{n}` в S3 R2 `early` и правда берётся из фиксированных прогонов. Но по правилу курса числа в речи звучат словами, поэтому `{n}` подставляется словом (`UI.numWord`, п. 4), а не цифрой.

## 2. Что меняется в механике по сравнению с `01`

- **Во всех полях урока сначала проверяется успех.** Сначала выполняются все прогоны. Если вывод верен во всех и ошибки нет, задание засчитано. Только потом по порядку проверяются причины.
  - Без этого причина «по тексту» могла бы сработать на верном ответе. Пример — `inv.length - 1 + 1`.
  - «;» в конце ввода срезается во всех полях.
- **«Память»:** подпись «length: N» видна. Порядок в ряду: ячейки → ячейка-призрак → подпись.
- **S2:** близнец R2 — `[3, 7, 6, 9, 4]`; `C.s2.ok` звучит после R3.
- **S3 R1:**
  - `whole` срабатывает только при `console`. Текст подписи без `console` даёт новый `dupText`.
  - `item` срабатывает только при `[` сразу после имени. На `[inv].length` текст «скобки достают вещь» был бы неправдой.
  - `minus` срабатывает только при `length - 1`.
  - Новые ключи `noInv` и `noFn`.
  - `typo` / `noProp` — только при чтении `inv.<слово>`, которое движок даёт как `undefined`, и без ошибки. На `ivn.lenght` или `inv.lenght()` фраза «вышло undefined» была бы неправдой.
- **S3 R2:**
  - `typo2` / `noProp2` проверяются раньше `noLen`. Иначе на `inv.lenght >= 5` прозвучало бы «условию нужно число вещей», хотя ученик его просил.
  - Их текст говорит про «Hisob»: в консоли этого урока undefined нет, он виден только в расчёте.
  - Новые `gtEq` (`=>`, `=<`) и `noFn`.
  - `{n}` в `early` — словом.
  - По прогонам 3 / 4 / 5 / 7 все 16 сочетаний разобраны: `early` / `late` / `exact` / `never` / успех. Поэтому `other2` остаётся только для ошибки выполнения.
- **S5:** механика прежняя, тексты «за краем» заменены на «после последней ячейки».
- **S7:**
  - новые `roundBr2`, `literal2`, `wholeArr3`, `noFn`; `idxWord` — из Урока 16;
  - `literal` — только если всё поле одна строка;
  - `notLast` — только если вышла другая вещь самого ученика;
  - `cntHand` — только если в ¤2 нет букв;
  - `lastHand` — только если ¤3 имеет вид `A[…]` без букв внутри;
  - всё остальное на скрытом прогоне → `hidden`.
- **E2:** запасная программа `[shield, key, map]`; правило выбора вещи для `grow`; `ownKodi`.
- **Движок:** без изменений с `01`, раздел 5, кроме подписи (A).
  - Из `01`: подсветка чтения `length`, ряд счёта, глобальное `length` = 0 как в Chrome, `at()`.
  - `arrType` — из Урока 16.

## 3. Окончательный порядок причин для исполнителя

**Обозначения:**
- `v` — ввод после trim, без «;» в конце.
- «Буквы» — латиница или кириллица.
- `CYR_JS` — кириллица вне кавычек.
- «Ошибка» — красная строка консоли после прогона.
- Причины проверяются только при неуспехе (п. 2) и строго по порядку. Срабатывает первая подходящая.

### S2 — Predict: причина по индексу варианта, порядка нет

Код запускается сразу после ответа, реакция звучит после запуска.

| Раунд | Варианты (верный выделен) | Причины по индексу | Близнец (верный) |
|---|---|---|---|
| R1 | eliksir · undefined · **kalit** · 3 | 0 → `lenIsLast`, 1 → `edge`, 3 → `idx` | `gems[gems.length - 1]` (3, olmos) |
| R2 | **xarita** · eliksir · 6 · undefined | 1 → `same3`, 2 → `len`, 3 → `edge` | `[3, 7, 6, 9, 4]` (2, число 4) |
| R3 | eliksir · **2** · 3 · undefined | 0 → `item`, 2 → `len`, 3 → `und` | `prizes.length - 1` (0, число 3) |

- После любого ответа в R1: запуск → реакция → `C.s2.riddle` с рядом счёта над ячейками → при промахе близнец.
- Промах в близнеце: звучит его `twin.why`, в журнал пишется `correct: false`.
- Третья ступень — ряд счёта и индексы над элементами, текст `C.s2.hint3`.
- **Сверено:** `same3` верен при массиве R2 из `01` (`["olma", "qilich", "qalqon", "eliksir", "kalit", "xarita"]`): eliksir лежит под индексом 3, xarita — под 5.

### S3 R1 — `console.log(OUT.count + ¤);`

**Прогоны:** четыре вещи (видимый), шесть и две (скрытые). Молча засчитываются `(inv.length)` и `inv .length`.

1. `empty`
2. `CYR_JS`
3. `whole` — в `v` есть `console`
4. `dupText` (новый, п. 4) — в `v` есть текст `OUT.count` языка урока без пробелов по краям, в любом регистре
5. `call` — в `v` есть `length(`
6. `byHand` — в `v` есть цифра и нет букв (`4`, `"4"`, `2 + 2`). После него — таблица прогонов
7. `noName` — в `v` есть `length` без `.` перед ним (пробелы не считаются)
8. `item` — в `v` есть имя и сразу `[`
9. `minus` — в `v` есть `length - 1`
10. `wholeArr` — `v` ровно `inv`
11. `noInv` (новый, п. 4) — в `v` есть буквы и нет `inv` ни в каком регистре
12. в `v` есть `inv.<слово>`, где слово ≠ `length`, движок даёт на этом чтении `undefined`, ошибки нет:
    - `typo` — слово отличается от length не больше чем на 2 буквы или только регистром;
    - иначе `noProp`
13. `noFn` (новый, п. 4) — ReferenceError, неизвестное имя стоит перед `(` (`len(inv)`)
14. `name` — ReferenceError
15. `syntax` — SyntaxError
16. `hidden` — видимый прогон верный, скрытый нет. После него — таблица прогонов
17. `other`

### S3 R2 — `if (¤) { … }`

**Прогоны:** 3, 4, 5 (видимый) и 7 вещей. Из `v` срезаются `}` в начале и `{` в конце. Молча засчитываются `> 4`, `5 <= inv.length` и внешние скобки.

1. `empty`
2. `CYR_JS`
3. `whole2` — в `v` есть `if` или `console`
4. `call` (ссылка на R1) — в `v` есть `length(`
5. `gtEq` (новый, п. 4) — в `v` есть `=>` или `=<`
6. `assign` — в `v` есть одиночный `=`: рядом нет `=`, `!`, `<`, `>`
7. в `v` есть `inv.<слово>`, где слово ≠ `length`, движок даёт `undefined`, ошибки нет:
   - `typo2` (новый, п. 4) — слово похоже на length (≤ 2 буквы или регистр);
   - иначе `noProp2` (новый, п. 4)
8. `noLen` — в `v` нет `length`
9. `noName` — в `v` есть `length` без `.` перед ним
10. `noFn` — ReferenceError, неизвестное имя стоит перед `(`
11. `name` — ReferenceError
12. `syntax2` — SyntaxError
13. `other2` — другая ошибка выполнения
14. По прогонам:
    - `early` — сообщение есть при 3 или 4 вещах; `{n}` — наименьший такой размер, словом;
    - `late` — при 5 нет, при 7 есть;
    - `exact` — при 5 есть, при 7 нет;
    - `never` — нет ни в одном прогоне.

### S5 — сборка: причина по месту и кусочку

Таблица `01` без изменений, ключи и тексты — из `02`.
- Второй промах на месте → `hints[1]`, третий → `hints[2]`, четвёртый → `hintLit` с подсветкой нужного кусочка.
- После сборки — скрытые прогоны: 5 уровней и 1 уровень, затем таблица.
- Сверено: тексты `edgeClose` (место 4, `]`), `zero` (место 5, `0`) и `plus` (место 4, `+`) верны при любом числе уровней.

### S6 — найди и почини

Как в `01`, тексты — из `02`.

| Раунд | Что сломано | Нажатие на другую строку | Неверные исправления |
|---|---|---|---|
| R1 | строка 2, `inv.length()`, TypeError :2 | 1 → `arrOk`, 3 → `belowRt` | `inv.Length` → `fixNo.case` (вывод «… undefined»); `len(inv)` → `fixNo.len` (ReferenceError :2) |
| R2 | строка 3, `inv[inv.length]`, красного нет | 1 → `arrOk`, 2 → `lenOk` | `+ 1` → `fixNo.plus` (undefined); `- 2` → `fixNo.minus2` (вывод eliksir — вещь перед последней) |
| R3 | строка 2, `inv.lenght >= 5`, красного нет | 1 → `arrOk`, 3 → `msgOk`, 4 и 5 → `wrong` | `inv.lenght > 4` → `fixNo.sign`; `inv.length() >= 5` → `fixNo.call` (TypeError :2) |

- `why` звучит после верного исправления. Третья ступень — `hint3Line` / `hint3`.
- В R3 `why` звучит «lenght». Это слово из кода урока, а не ввод ученика, поэтому его можно произносить.

### S7 — своё хранилище

**Код:** `let A = ¤1; console.log(T + ¤2); console.log(L + ¤3);`
- `A` — имя массива выбранной карточки (`shelf` / `basket` / `pack`);
- `arr` — массив ученика после строки 1;
- `T`, `L` — подписи `OUT.total`, `OUT.last`.

**Скрытые прогоны строки 1:** `["P", "Q"]` и `["P", "Q", "R", "S", "T", "U"]`.

**Успех:** ошибки нет; вывод ровно [T + `arr.length`, L + `arr[arr.length - 1]`]; оба скрытых прогона верны. Числа вместо текста засчитываются; `A.at(-1)` засчитывается, если движок его знает.

1. `empty1` / `empty2` / `empty3`
2. `CYR_JS` — во всех полях
3. ¤1:
   - начинается с `(` → `round`;
   - с `{` → `curly`;
   - не с `[` → `noBracket`
4. ¤1 не кончается на `]` → `noClose`
5. ¤2 или ¤3: есть `length(` → `call`
6. ¤2 или ¤3: есть `length` без `.` перед ним → `noName`
7. ¤3: есть `A(` → `roundBr`; ¤2: есть `A(` → `roundBr2` (новый)
8. ¤3 целиком — одна строка в кавычках или `` ` `` → `literal`; то же для ¤2 → `literal2` (новый)
9. ¤2 ровно `A` → `wholeArr`; ¤3 ровно `A` → `wholeArr3` (новый)
10. SyntaxError на строке 1:
    - апостроф между буквами внутри вещи в одинарных кавычках → `apos`;
    - иначе `Unexpected string` / `identifier` / `number` → `comma`;
    - иначе → `syntax1`
11. SyntaxError на строке 2 или 3 → `syntax`
12. ReferenceError на строке 1 → `noQuote`
13. В `arr` меньше трёх элементов → `few`
14. ReferenceError на строке 2 или 3:
    - неизвестное имя стоит перед `(` → `noFn`;
    - неизвестное имя стоит внутри `[ ]` → `idxWord` (из Урока 16);
    - иначе → `arrName`
15. ¤3 вида `A[-1]` → `neg`
16. ¤3 вида `A[A.length]` → `edge`
17. В ¤2 или ¤3 есть `A.<слово>`, где слово ≠ `length`, движок даёт `undefined`, и строка вывода этого поля содержит `undefined`:
    - слово похоже на length → `typo`;
    - иначе `noProp`
18. Строка L — L + число `arr.length - 1`, в ¤3 нет `[` → `idxNotItem`
19. Строка T или L содержит `undefined`, и в `arr` нет текста «undefined» → `und`
20. Видимый прогон: строка T ≠ T + `arr.length` → `cnt`
21. Видимый прогон: строка L = L + `arr[k]`, где `arr[k] ≠ arr[arr.length - 1]` → `notLast`
22. Видимый верный, скрытый «Jami» неверен, в ¤2 нет букв → `cntHand`
23. Видимый верный, скрытый «Oxirgisi» неверен, ¤3 вида `A[…]` без букв внутри скобок → `lastHand`
24. Видимый верный, скрытый нет → `hidden`
25. `other` — в том числе другая ошибка выполнения и строка L, где последней вещи нет среди вещей ученика

**Почему тексты не врут:**
- «Son o'zgarmadi, qo'lda yozilgan» (`cntHand`) звучит, только если в ¤2 нет букв. Тогда число правда вписано руками и правда не поменялось на другом хранилище.
- «Indeks qo'lda yozilgan» (`lastHand`) звучит, только если индекс записан без букв.
- «Oxirgi narsa chiqmadi» (`notLast`) звучит, только если вышла другая вещь ученика.
- `neg` говорит «minus bir undefined beradi» только на `A[-1]`. Другие отрицательные индексы уходят в `und`.

**Чек-лист:**
- [0] — в `arr` не меньше трёх элементов;
- [1] — строка T верна во всех трёх прогонах;
- [2] — строка L верна во всех трёх прогонах;
- [3] — ошибки нет и нет `undefined`.

Сохранение — `store.j9bProg`. Вещи, имя и число ученика не звучат ни в одном ключе, `sayHide` не нужен.

## 4. Что ещё поменять

### Новые ключи (uz первым)

**S3 R1, `dupText`** — подпись своего языка (`OUT.count`), не ввод ученика:
- uz: ««Sumkada: » matni kodda allaqachon bor. Faqat undan keyin turadigan narsani yozing.»
- ru: «Текст «В сумке: » уже есть в коде. Впиши только то, что встанет после него.»
- en: "The text “In the bag: ” is already in the code. Type only what goes after it."

**S3 R1, `noInv`:**
- uz: «Bu yerga sumkadagi narsalar soni kerak: massiv nomi inv, nuqta va length.»
- ru: «Здесь нужно число вещей в сумке: имя массива inv, точка и length.»
- en: "This needs the number of things in the bag: the array name inv, a dot and length."

**S3 R1, S3 R2, S7 — `noFn`:** ссылка на `C.s6.rounds[0].fixNo.len`, текст дословно:
- uz: «JavaScript bunday so'zni bilmaydi. Elementlar sonini massivning o'zi biladi: nom, nuqta va length.»
- ru: «Такого слова в JavaScript нет. Число элементов знает сам массив: имя, точка, length.»
- en: "JavaScript doesn't know that word. The array itself knows the number of elements: name, dot, length."

**S3 R2, `gtEq`:**
- uz: «Solishtirish belgisining qismlari o'rin almashgan: tenglik belgisi doim oxirida yoziladi.»
- ru: «В знаке сравнения части поменялись местами: знак равно всегда пишут последним.»
- en: "The parts of the comparison sign have swapped places: the equals sign always goes last."

**S3 R2, `typo2`:**
- uz: «Hisobga qarang: shartda undefined chiqdi, massivda bunday so'z yo'q. length so'zini harfma-harf tekshiring: faqat kichik lotin harflari.»
- ru: «Посмотри в «Расчёт»: в условии вышло undefined, такого слова у массива нет. Проверь слово length буква за буквой, только маленькие латинские буквы.»
- en: "Look at the Calculation: undefined came out in the condition, because an array has no such word. Check the word length letter by letter, small English letters only."

**S3 R2, `noProp2`:**
- uz: «Hisobga qarang: shartda undefined chiqdi, massivda bunday so'z yo'q. Elementlar sonini length so'zi biladi.»
- ru: «Посмотри в «Расчёт»: в условии вышло undefined, такого слова у массива нет. Число элементов знает слово length.»
- en: "Look at the Calculation: undefined came out in the condition, because an array has no such word. The word that knows the number of elements is length."

**S3 R2, `early`** — правка подстановки: `{n}` словом из `UI.numWord`:
- uz: «Ogohlantirish sumkada {n} narsa bo'lganda chiqdi, sumka esa hali to'la emas.»
- ru и en — как в `02`.
- `UI.numWord`: 3 → L3("uchta", 'три', 'three'), 4 → L3("to'rtta", 'четыре', 'four').

**S7, `roundBr2`:**
- uz: «Oddiy qavslar funksiyani chaqiradi, ombor esa funksiya emas. Narsalar soni: ombor nomi, nuqta va length.»
- ru: «Круглые скобки вызывают функцию, а хранилище — не функция. Число вещей — имя хранилища, точка и length.»
- en: "Round brackets call a function, and the storage isn't a function. The number of things: the storage's name, a dot and length."

**S7, `literal2`:**
- uz: «Bu qo'lda yozilgan matn. Narsalar sonini omborning o'zidan so'rang: nom, nuqta va length.»
- ru: «Это текст, написанный руками. Спроси число вещей у самого хранилища: имя, точка и length.»
- en: "That's text typed by hand. Ask the storage itself for the number of things: name, dot and length."

**S7, `wholeArr3`:**
- uz: ««Oxirgisi» qatoriga butun ombor chiqdi. Sizga faqat oxirgi narsa kerak.»
- ru: «В «Последняя» вышло всё хранилище. Нужна только последняя вещь.»
- en: "The whole storage came out in “Last”. You need only the last thing."

**S7, `idxWord`:** дословно `C.s8.msgs.idxWord` Урока 16 (uz «Kvadrat qavsga so'z emas, katak raqami yoziladi. Uni raqam bilan yozing.»).

**E2, `ownKodi`** — звучит вместо `own`, если `store.j9bProg` нет:
- uz: «Mana, mening omborim. Qarang: bitta narsa qo'shildi, kod esa o'sha-o'sha. Narsalar soni ham, oxirgisi ham o'zi yangilandi.»
- ru: «А вот моё хранилище. Смотри: добавилась вещь, а код остался прежним. Число вещей и последняя обновились сами.»
- en: "And here's my storage. Look: a thing was added, but the code stayed the same. The number of things and the last one updated by themselves."

### Данные

- Близнец S2 R2 — `[3, 7, 6, 9, 4]`.
- Запасная программа E2 — `let <имя карточки или shelf> = [shield, key, map];` из `OUT` языка урока.
- Вещь для `grow` — `OUT.apple`, а если последняя вещь ученика совпадает с ней по тексту — `OUT.potion`.
- Образец S7 — `toys = [cube, car]` из `OUT`.

### Движок

Всё по `01`, раздел 5:
- подсветка чтения `length`;
- ряд счёта `countRow`;
- глобальное `length` = 0 как в Chrome, случай — в `test/steps.mjs`;
- `at()`;
- `arrType` (Урок 16).

Подпись «length: N» задаёт урок через `JE_UI.len`, сам движок не меняется. Случаи для `test/cases.mjs`:
- `inv.length()`;
- `inv.Length` / `inv.lenght` / `inv.count`;
- `inv[inv.length]` / `inv[inv.length + 1]` / `inv[-1]`;
- `len(inv)`;
- `inv.lenght >= 5` в «Hisob».

### Сверено, править не нужно

- Номера строк в `r1say`–`r3say`, `arrOk`, `lenOk`, `msgOk`, `belowRt`, `wrong` совпадают с кодами S6 из `01`.
- Вещи и числа в речи взяты из кодов экранов: S2 (все `no`, `why`, `twin.why` после правки B), S4 `steps`, S6 `why`, `goal`.
- H2 `wrong` («ikkalamiz ham adashdik») верен при любом неверном выборе: Коди тоже ошибся.
- S3 R1 `right` (4 → 4, 6 → 6) совпадает с прогонами.
- В S4 `steps[2]` таблица на 2, 4, 5 и 6 вещах совпадает со словами «с двумя undefined, с пятью и шестью не та вещь».
- Образцы третьих ступеней (`pets.length`, `cups.length >= 3`, `cars[cars.length - 1]`, `toys`) не совпадают ни с одним ответом урока. `pets` и `cups` встречались в Уроке 16 в другой записи — это допустимо.

## 5. Итог для исполнителя

- **Главнее всего — этот документ:**
  - успех проверяется до причин;
  - порядок причин — по п. 3;
  - новые ключи и данные — по п. 4.
- **Затем `02`, раздел 3** — все тексты дословно. Раздел 4 подтверждён здесь: A–I, C и E с поправками.
- **Затем `01`** — коды экранов, остановки показов, журнал, payload (`artifact: { type: 'js-array-length', code }`), раздел 5 о движке.
- **Проверить по всему уроку** (из `02`, раздел 4, I):
  - у «length» в узбекском нет аффикса;
  - «uzunlik» звучит только в S1 `steps[2]`;
  - арифметика — через запятые;
  - у индекса нет порядковых слов;
  - «oxirgisidan oldingi»;
  - RU — без прошедшего времени второго лица, «круглые» / «квадратные»;
  - вещи в RU- и EN-уроке — из `OUT`, в коде, вариантах и образцах тоже;
  - числа в речи — словами, `{n}` — из `UI.numWord`;
  - слово, вещь и число ученика не звучат.
- **Раскладка на 360×640:**
  - H2 после запуска: ячейки, призрак и «length: 4»;
  - S1 запуск 2 и S2 R2: шесть ячеек;
  - S4 с `RunTable2`;
  - таблицы прогонов S3, S5, S7;
  - `C.s3.rounds[0].goal` и `C.s6.rounds[*].goal` в две строки — допустимо;
  - `C.s7.checklist[2]` на uz;
  - клавиатура (`is-kbd`) — S3, S7.

Открытых вопросов нет.
