Агент: методист · Область: Урок 14 JS «Параметры функции», ответ на тексты редактора (`docs/resheniya-js/urok-14/02-redaktor.md`) с учётом окончательного решения Урока 13 (`urok-13/02-redaktor.md`, `03-metodist-podtverzhdenie.md`) · Итог: passed. Файлы не менял.

**1. Правки редактора.**
- **Раздел 4 — принимаю все правки:**
  - **A** — в S9 `CYR_JS` для ¤3 ищет кириллицу только вне кавычек. Значение-текст по-русски (`gems("много")`) верное. В ¤1 и ¤2 проверка прежняя.
  - **B** — подписи S9 в единственном числе: «Olmos: », «Medal: », «Kalit: »; ru «Алмазы: », «Медали: », «Ключи: »; en «Gems: », «Medals: », «Keys: ». Образец третьей ступени — «Yurak: » / «Сердца: » / «Hearts: ».
  - **C** — образец S3 R2 `xp(40);`. Прежний `gems(40)` подсказывал ответ к S9.
  - **D** — `words` и `twice` проверяют слово из `OUT.coin` своего языка.
  - **E** — `twin.why` у близнецов R2 и R3 в S4.
  - **F, G** — сняты: их решил Урок 13. Метка — «{n} marta chaqirildi» / «вызовов: {n}» / “calls: {n}”; слова «sarlavha» и «nuqtali vergul».
  - **H** — в S5 две реплики. `ok` звучит после сборки и первого запуска. `swap` начинается вместе с печатью «100» в строке 8, второй запуск идёт под неё.
  - **I** — в S9 `noParens` срабатывает только при пустом выводе; новый `halfParens` встаёт перед `once`.
  - **J** — в S6 `semi` срабатывает только при слове `function` (или похожем на него). Иначе «;» срезается, и проверка идёт дальше.
  - **K** — переименования ключей: `rounds[1].belowRt`, `rounds[0].wrong`, `headBody`, `hintLit`, `OUT.redErr`, `OUT.lvl1/lvl2`.
- **Разделы 1–2 — принимаю:**
  - «parametr» узбекским написанием, определение через «ya'ni … degani»; «argument» не вводим;
  - «funksiyaga son beramiz», «qutiga tushadi», «JavaScript o'zi soladi»;
  - «undefined, ya'ni qiymat yo'q degani»;
  - главные фразы темы:
    - «Har bir chaqirishda parametr qutisi yangidan paydo bo'ladi va qavsdagi qiymatni oladi»;
    - «JavaScript ma'noga qaramaydi, tartibga qaraydi…»;
  - образ «третий дом, квартира десять» вместо спортивного;
  - отсылка к загадке про `"coins"` в R3 S4;
  - имена `amout` / `amount` не звучат.
- **Раздел 5 — принимаю целиком:**
  - «chaqiruv» → «chaqirish» / «chaqiradigan qator» во всех ключах из 5.2;
  - “Goal: …” в EN;
  - «pilaf»;
  - новые зачины `no.kodi` и E1 «Yana adashibman!»;
  - `fnOk` «Muammo…»;
  - `belowRt` с номером строки;
  - тексты `semi`, `noKw`, `kwTypo`;
  - ключи `ph`;
  - `checklist[2]`;
  - `hints[2]` S9;
  - `halfParens`.

**2. Опора на Урок 13 — что меняется в механике Урока 14.**
- FixLine (S8): у каждого раунда свой `wrong`, свой `belowRt`, свой `fnOk` (см. п. 4); `why` — после верного исправления.
- BuildFn (S5): промахи X1/X3 на местах 2–3 → `headBody`, на месте 4 → `headClose`; четвёртый промах на месте → `hintLit` с подсветкой.
- Авто-показ S5 — две реплики `ok` / `swap`, как S6 Урока 13.
- S6: `semi` — только при слове `function`, как S7 Урока 13; `noKw` — со второй фразой про красное на строке 1.
- `noParens` везде срабатывает только при пустом выводе (в S3 R2 — нет новой строки после «2-daraja»); при одном вызове из двух — `halfParens` (S9).
- OwnFn (S9): есть `none` (функция не вызвана, а консоль может быть не пустой) — текст в п. 4.
- Подсказки полей `ph` у всех полей ввода (S3 R1/R2, S6, S9 ×3).
- Метки: `UI.calledN` «{n} marta chaqirildi», если тесно — под строку или короче; ru `UI.notCalled` «не вызывалась»; подпись варианта — `OUT.redErr`.
- Карточки цели: «Kerak: …» / «Нужно: …» / “Goal: …”.
- Запасная программа E1 подбирается под выбранное событие (как в Уроке 13): `gems(n)`, «Olmos: », вызовы 5 и 10.

**3. Окончательный порядок причин для исполнителя.**
Обозначения:
- `v` — ввод после trim;
- «вывод» — строки консоли прогона;
- «одиночный `=`» — `=`, у которого рядом нет `=`, `!`, `<`, `>`;
- «C» — слово из `OUT.coin` своего языка.

S3, R1 (`bonus(¤);`, нужно «50 tanga»). Молча засчитываются `50`, `"50"`, `(50)`:
1. `empty`
2. `CYR_JS` — кириллица вне кавычек
3. `whole` — в `v` есть `bonus`
4. `assignArg` — в `v` одиночный `=`
5. `nameOut` — ReferenceError, и неизвестное имя — `amount`
6. `notNum` — другая ReferenceError
7. `words` — SyntaxError, и в `v` есть буквы
8. `syntax` — другая SyntaxError
9. `twice` — вывод кончается на C, повторённое два раза
10. `num` — вывод не «50 C»

S3, R2 (вся строка, нужно [lvl1, 20 C, lvl2, 100 C]). «;» в конце срезается:
1. `empty2`
2. `CYR_JS` — вне кавычек
3. `decl` — в `v` есть `function`
4. `brace` — `{` или `}`
5. `log` — в `v` есть `console.log` (в том числе `console.log(bonus(100))`)
6. `assignArg` — одиночный `=` внутри скобок вызова. `let x = bonus(100)` даёт верный вывод и засчитывается молча.
7. `nameOut` — ReferenceError `amount`
8. `name` — другая ReferenceError
9. `syntax2` (новый, п. 4) — SyntaxError
10. `noParens` — нет ошибки, строк вывода 3, в `v` имя без `(`
11. `many` — строк вывода больше 4
12. `noArg` — последняя строка «undefined C»
13. `same` — последняя строка «20 C»
14. `num` — иначе

S4 — причина выбирается по индексу варианта, порядка нет:
- R1: 0 `kodi`, 2 `last`, 3 `word` (верный 1). После любого ответа R1: реакция → `C.s4.riddle` → при промахе близнец (верный 3).
- R2: 0 `remember`, 1 `err`, 3 `skip` (верный 2). Близнец — верный 0.
- R3: 1 `value`, 2 `und`, 3 `err` (верный 0). Близнец — верный 2.
- Промах в близнеце — его `twin.why`, в журнал `correct: false`.
- Третья ступень — подсветка пары «значение ↔ параметр», в R3 — подсветка кавычек.

S5 — причина по месту и карточке; второй промах на месте → `hints[1]`, третий → `hints[2]`, четвёртый → `hintLit`:

| Место | Карточка | Ключ |
|---|---|---|
| любое | X2 | `quoted` |
| 1 | B или C | `p1Body` |
| 1 | D | `p1Close` |
| 1 | X1 | `noParam` |
| 1 | X3 | `valueInHead` |
| 2 | C | `order` |
| 2–3 | D | `early` |
| 2–3 | X1 или X3 | `headBody` |
| 4 | X1 или X3 | `headClose` |

S6 (`¤ {`). `{` в конце срезается:
1. `empty`
2. `CYR_JS`
3. `semi` — кончается на «;», и первое слово `function` или похоже на него (как в п. 6). Иначе «;» срезается.
4. `brace` — после среза остались `{` или `}`
5. `kwTypo` — первое слово ≠ `function`, но совпадает без учёта регистра или отличается не больше чем на 2 буквы
6. `noKw` — первое слово другое
7. `noParen` — после имени нет `(`
8. `valueInHead` — внутри скобок заголовка первым идёт кавычка или цифра
9. `syntax` — другая SyntaxError
10. `name` — ReferenceError `chest is not defined` (строка 4)
11. `noParam` — ReferenceError `gift` (строка 2), скобки заголовка пустые
12. `paramName` — ReferenceError `gift` (строка 2), в скобках другое имя
13. `other`

S8, R1 (строка 7 `bonus();`):
- нажатие на строку: 1–3 → `rounds[0].fnOk`, 5 → `rounds[0].wrongLine5`, 4 и 6 → `rounds[0].wrong`;
- исправления: `bonus(50);` — верное, `bonus(amount);` → `fixNo.nameOut`, `function bonus(50);` → `fixNo.decl`.

S8, R2 (строка 2 `console.log(amout + " tanga");`):
- нажатие на строку: 1 → `rounds[1].headOk`, 3 → `rounds[1].wrong` (новый, п. 4), 4 → `rounds[1].callLine`, 5 → `rounds[1].belowRt`;
- исправления: `console.log(amount + " tanga");` — верное, `console.log("amout" + " tanga");` → `fixNo.quote`, `console.log(20 + " tanga");` → `fixNo.fixed`.

S8, R3 (строка 5 `prize(5, 50);`):
- нажатие на строку: 1 → `rounds[2].headKeep`, 2–4 → `rounds[2].fnOk` (новый, п. 4);
- исправления: `prize(50, 5);` — верное, `prize(50 5);` → `fixNo.comma` (вместо `prize(5 50);`, п. 4), `prize(50);` → `fixNo.one`.

S9:
- ¤1 — trim, срезаются `(` / `)` по краям; ¤2 и ¤3 — trim. Л — подпись выбранной карточки без пробела в конце («Olmos:»).
- Причины:
1. `empty1` / `empty2` / `empty3`
2. `CYR_JS` — в ¤1, ¤2; в ¤3 — только вне кавычек
3. `badName` — ¤1 не подходит под `^[A-Za-z_$][A-Za-z0-9_$]*$` или служебное слово из списка Урока 13
4. `prefix` (новый) — в ¤2 есть Л
5. `quoted` — ¤2 начинается с кавычки
6. `decl` — в ¤3 есть `function`
7. `sep` — SyntaxError, и в ¤3 два вызова без «;» между ними
8. `syntax` — другая SyntaxError
9. `mismatch` — ReferenceError на строке 2
10. `fnName` — ReferenceError на строке 4, и за неизвестным именем стоит `(`
11. `nameOut` — ReferenceError на строке 4, и неизвестное имя = ¤1
12. `noBox` (новый) — другая ReferenceError на строке 4
13. `noParens` — нет ошибки, вывод пуст, в ¤3 имя функции без `(`
14. `none` (новый) — нет ошибки, строк с Л в выводе нет
15. `noUse` (новый) — нет ошибки, и в ¤2 нет имени ¤1 как отдельного слова (`5`, имя функции)
16. `noArg` — в выводе есть «undefined»
17. `halfParens` — строка с Л одна, в ¤3 имя функции без `(`
18. `once` — строка с Л одна
19. `sameVal` — все строки с Л одинаковые
- Успех — ошибки нет, строк с Л не меньше двух, они разные, undefined нет. Сохраняется `store.j8Prog` = { param, kind, calls, distinct }.

**4. Что ещё поменять.**
- **S3 R2: `syntax` из R1 врёт.** «JavaScript qavsdagi narsani tushunmadi» не подходит, когда ученик пишет всю строку (`bonus 100`, `bonus(100`). Новый ключ `C.s3.msgs.syntax2`: «Konsolda qizil xabar chiqdi: JavaScript bu qatorni tushunmadi. Shaklini tekshiring: funksiya nomi, qavs ichida son.» / «В консоли красное сообщение: JavaScript не понял эту строку. Проверь вид: имя функции и число в скобках.» / "There's a red message in the console: JavaScript didn't understand this line. Check its shape: the function's name with a number in brackets."
- **S3 `num` врёт на тексте.** На `"пятьдесят"` или `"yuz"` вышло не «другое число», а слово. Новый текст (оба раунда): «Konsolda boshqa sovrin chiqdi. «Kerak» kartochkasiga qarang.» / «В консоли другой приз. Посмотри на «Нужно».» / "A different prize came out. Check the Goal card."
- **S8 R3: общий `fnOk` врёт.** «birinchi sovrin to'g'ri chiqdi» — в R3 приз как раз неверный. Нынешний текст переносится в `C.s8.rounds[0].fnOk`. Новый `C.s8.rounds[2].fnOk`: «Funksiya joyida: u nima olsa, shuni chiqaradi. Muammo uni chaqiradigan qatorda.» / «Функция в порядке: что получила, то и вывела. Поломка в строке, где её вызывают.» / "The function is fine: it prints whatever it gets. The bug is in the line that calls it."
- **S8 R2, строка 3 (`}`).** `headOk` («Заголовок в порядке») к ней не подходит. Новый `C.s8.rounds[1].wrong`: «Bu qator faqat blokni yopadi. Qizil xabar qaysi qatorni ko'rsatyapti?» / «Эта строка только закрывает блок. Какую строку называет красное сообщение?» / "This line only closes the block. Which line does the red message point to?"
- **S8 R3, неверное исправление** — `prize(50 5);` вместо `prize(5 50);`. Порядок в нём верный, ошибка только в запятой, поэтому текст `fixNo.comma` попадает точно. Сообщение консоли — `SyntaxError: missing ) after argument list` :5, не выполняется ничего.
- **S9 `noUse` (новый).** Если в ¤2 число, ученик слышал бы `sameVal` («дай разные значения»), хотя значения он дал разные. Текст: «Blokda parametr yo'q, shuning uchun har safar bir xil narsa chiqyapti. Ikkinchi bo'sh joyga parametr nomini yozing.» / «В блоке нет параметра, поэтому каждый раз выходит одно и то же. Во второй пропуск впиши имя параметра.» / "The parameter isn't in the block, so the same thing comes out every time. Type the parameter name into the second gap."
- **S9 `noBox` (новый).** `nameOut` («параметр — коробка внутри функции») врёт на `gems(besh)`. Текст: «Bunday quti yo'q. Qavsga qiymatning o'zini yozing: son yoki qo'shtirnoqdagi matn.» / «Такой коробки нет. В скобки впиши само значение: число или текст в кавычках.» / "There's no such box. Put the value itself in the brackets: a number or text in quotes."
- **S9 `prefix` (новый).** Если ученик повторил подпись (`"Olmos: " + n`), выйдет «Olmos: Olmos: 5». Текст: «Bu yozuv kodda allaqachon bor. Ikkinchi bo'sh joyga faqat parametr nomini yozing.» / «Эта надпись уже есть в коде. Во второй пропуск впиши только имя параметра.» / "That label is already in the code. Type only the parameter name into the second gap."
- **S9 `none` (новый, по Уроку 13).** Текст: «Funksiyangiz hali bir marta ham chaqirilmadi: blokdagi xabar konsolda yo'q.» / «Функцию ещё ни разу не вызвали: сообщения из блока в консоли нет.» / "Your function hasn't been called even once: the block's message isn't in the console."
- **Сверено, править не нужно:**
  - номера строк в `steps`, `no`, `why`, `callLine`, `belowRt`, `wrongLine5`, `swap` («последняя строка» — это строка 8) совпадают с кодами черновика;
  - `same` («yigirma») и `wrongLine5` называют число, которое срабатывание гарантирует;
  - `{n}` в текстах нет;
  - образцы третьей ступени (`star(7)`, `xp(40)`, `function star(n)`, `function door(color)`, `hearts`) не совпадают с ответами своих экранов;
  - слово ученика не звучит ни в одном ключе;
  - русские числа (20, 30, 50, 100 монет; 5, 10, 50 звёзд) согласуются.

Открытых вопросов нет.
