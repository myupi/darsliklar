Агент: методист · Область: Урок 15 JS «return: функция отдаёт ответ», ответ на тексты редактора (`docs/resheniya-js/urok-15/02-redaktor.md`, включая раздел 5) с учётом окончательных решений Уроков 13 и 14 (`urok-13/03-metodist-podtverzhdenie.md`, `urok-14/03-metodist-podtverzhdenie.md`, `urok-14/02-redaktor.md`, раздел 5) · Итог: passed. Файлы не менял.

**1. Правки редактора.**
- **Раздел 4 — принимаю все правки:**
  - **A** — в `h2Guess` одна строка: если в `C.h2` есть `askDone`, после ответа он заменяет `ask`. Уроки без `askDone` не меняются. Варианты-мини-консоли (массив строк → мини-консоль, строка → как сейчас) — та же доработка помощника.
  - **B** — вступительные `say` в S1, S4, S6. Знакомство с лавкой переезжает в `C.s1.say`, остановки прежние.
  - **C** — в S2 тексты по раундам: `rounds[i].msgs.log/noRet/other`, `rounds[i].hints`, `rounds[i].example`, `rounds[1].say`. Столбец входа `RunTable` — `C.s2.rounds[1].colIn`. Два других столбца — `UI.expected` / `UI.got`, как в Уроке 11. `UI.colRet` не нужен, в ключи урока его не вносить.
  - **D** — `twin.why` у близнецов R2 и R3 в S3.
  - **E** — в S5 тексты по раундам. Поправка: общий `C.s5.msgs.other` («впиши только вызов») врёт в R2, где нужен вызов с вычитанием. Поэтому он становится `C.s5.rounds[0].msgs.other`, а в R2 последняя причина — `C.s5.msgs.num` (п. 4).
  - **F** — в S7 по раундам `wrong`, `callOk`, `moveLabel`; в R3 строки 4 и 6 — `below` Урока 11.
  - **G** — «O'q» → «Qilich», функция `swords`. Вслед за этим из мостика E2 убираю «o'qlar» (п. 4).
  - **H** — проверку по всему уроку беру в список исполнителя.
  - **I** — четвёртый вариант H2 — строка `OUT.redErr`, класс `is-err` ставится по совпадению с `OUT.redErr`. Так же подписан вариант «красная ошибка» в S3.
  - **J** — `OUT.tanga` → `OUT.coin`, текст тот же.
- **Раздел 2 — принимаю:**
  - глагол «qaytaradi» (в первый раз в образе — «qaytarib beradi»); «javob» — только ответ функции; про условие — «shart true bo'ldi»;
  - главная фраза «console.log ko'rsatadi, return qaytaradi»;
  - «chaqirish javobga aylanadi», «… undefined bo'lib qoldi»;
  - «return so'zidan keyin» вместо «o'ng tomonida»;
  - образы: повар отдаёт плов (S1), чек кассы (S4), финальный свисток (S6);
  - «eliksir» / «sehrli eliksir»; RU без рода; строки консоли в речи — словами.
  - Замечание 5 (S2 R1 `let` в пропуске даёт SyntaxError) — верно. `letIn` остаётся перед `syntax`: его текст правдив и при ошибке консоли.
- **Раздел 5 — принимаю целиком:** EN-название `C.e2.ask`; новые `C.h2.say[0]` (опора на вопрос из конца Урока 14) и `say[1]`; признания `no.kodi`, `riddle`, E2 `riddle` без дословных повторов Уроков 13–14; `C.s3.say`; `C.s7.ok` «Do'kon yana ishlayapti!»; «yopishtirib» в `C.s1.steps[3]`; «chaqiradigan qator» в `C.s1.help[0]`; формула регистра в `C.s5.msgs.name`; «coins parametrida» в `C.s2.msgs.name`; `C.s8.hints[2]` без «xuddi shunday».

**2. Опора на Уроки 13–14 — что меняется в механике Урока 15.**
- `CYR_JS` во всех полях (S2, S5, S8) ищет кириллицу только вне кавычек (Урок 14, правка A).
- FixLine (S7): у каждого раунда свои `wrong` и `callOk`, `why` — после верного исправления, третья ступень — `hint3Line` / `hint3`. Ошибок выполнения в S7 нет, поэтому `belowRt` не нужен; в R3 (синтаксическая) — `below` Урока 11.
- Predict (S3): промах в близнеце → `correct: false`, попытки — по нажатиям, «сам» — раунд без промахов. Третья ступень — подсветка `return` (или console.log внутри функции) и строки вызова.
- Причина `noParens` в Уроках 13–14 срабатывает только при пустом выводе: её текст говорит «konsol bo'sh». В Уроке 15 тексты `noParens` про пустую консоль не говорят, и условие остаётся текстовым (имя функции без `(`). `halfParens` не нужен: двух вызовов в одном поле нет.
- `semi` при слове `function` не нужен: поля с заголовком функции в уроке нет. «;» в конце срезается во всех полях.
- OwnFn (S8): по образцу `none` / `noUse` / `noBox` Урока 14. Аналог `none`/`noUse` — `noCall` (в ¤2 нет вызова). Добавляется `noBox` — неизвестное имя в скобках вызова (п. 4).
- `hintLit` не нужен: сборки из карточек в уроке нет.
- Ключи `ph` у всех полей (`C.s2.ph`, `C.s5.ph`, `C.s8.ph1/ph2`); карточки цели — «Kerak: …» / «Нужно: …» / “Goal: …”.
- Слова: «chaqirish», «chaqiradigan qator», «parametr» («coins parametri»), «undefined» без повторного «ya'ni»; метки `UI.calledN` «{n} marta chaqirildi», `UI.notCalled`, `UI.inside` — как в Уроках 13–14. `UI.notRun`: если рядом со строкой тесно, метка уходит под строку, как `calledN`.
- Запасная программа E2 подбирается под выбранную в S8 карточку (как в Уроке 14): `<имя>(count) { return count * 10; }`, `let total = <имя>(3);`. Без выбора — `swords`.
- `lad.clear()` при новом раунде, `zwOdd` при повторе той же причины — во всех экранах с раундами.

**3. Окончательный порядок причин для исполнителя.**
Обозначения:
- `v` — ввод после trim, «;» в конце срезается (во всех полях урока);
- «вызов» — имя, за которым стоит `(`;
- «прогон» — запуск с заменённой строкой; видимый идёт первым, его вывод на экране;
- `T` — `OUT.total` своего языка, `L` — `OUT.left`, `K` — `OUT.coins`.

H2 — причин нет. Варианты: 0 `once`, 1 `kodi`, 2 — верный, 3 — `OUT.redErr`. После нажатия звучит `right` (вариант 2) или `wrong`, затем `say[1]`. Строка задания — `askDone`.

S2, R1 (пропуск перед `count * 50;`, нужно [«T200»]). `return;` после среза «;» — это `return`, засчитывается:
1. `empty`
2. `CYR_JS`
3. `rounds[0].msgs.log` — в `v` есть `console`
4. `letIn` — в `v` есть `let` или `const`
5. `dup` (новый, п. 4) — в `v` есть `count`, `*` или `50`
6. `kwTypo` — `v` ≠ `return`, но совпадает без учёта регистра или отличается не больше чем на 2 буквы
7. `syntax` — SyntaxError
8. `rounds[0].msgs.noRet` — вывод «T» + undefined
9. `rounds[0].msgs.other`

S2, R2 (вся строка в `double`). Прогоны строки 4: 25 (видимый) → «K50», 7 → «K14», 0 → «K0». Засчитываются все записи, верные на трёх прогонах:
1. `empty`
2. `CYR_JS`
3. `rounds[1].msgs.log` — в `v` есть `console`, и видимый вывод кончается на «K» + undefined
4. `letIn` — в `v` есть `let`/`const` и нет `return`
5. `kwTypo` — первое слово похоже на `return`, но не оно
6. `retEmpty` — `v` = `return`
7. `rounds[1].msgs.noRet` — в `v` нет `return`
8. `name` — ReferenceError (в том числе `c`: «Cannot access 'c' before initialization»)
9. `syntax` — SyntaxError
10. `fixed` — видимый прогон верный, а скрытые дали ту же строку, что видимый (`return 50`)
11. `hidden` (новый, п. 4) — видимый прогон верный, скрытый дал другое неверное число (`return coins + 25`)
12. `extra` (новый, п. 4) — ответ на всех прогонах верный, но строк вывода больше одной (лишний console.log в функции)
13. `rounds[1].msgs.other` (= `num`)

После успеха и после `fixed` / `hidden` под кодом показывается `RunTable` по трём прогонам.

S3 — причина по индексу варианта, порядка нет:
- R1: 0 `kodi`, 2 `noInner`, 3 `err` (верный 1; вариант 3 — `OUT.redErr`). После любого ответа: реакция → `C.s3.riddle` → при промахе близнец (верный 2).
- R2: 0 `shows`, 1 `und`, 2 `err` (верный 3; вариант 2 — `OUT.redErr`). Близнец — верный 0.
- R3: 1 `last`, 2 `und`, 3 `shows` (верный 0). Близнец — верный 3.
- Промах в близнеце — его `twin.why`, в журнал `correct: false`.

S5, R1 (`if (¤ > coins)`). Прогоны строки 4: `coins = 200` (видимый) → [«Tanga yetmaydi»], `coins = 260` → []:
1. `empty`
2. `CYR_JS`
3. `whole` — в `v` есть `if`
4. `dupCmp` — в `v` есть `>` или `coins`
5. `decl` — в `v` есть `function`
6. `retOut` — в `v` есть `return`
7. `log` — в `v` есть `console`
8. `rounds[0].msgs.noArg` — `v` вида `price()`
9. `noParens` — в `v` есть `price` без `(` после него
10. `noCall` — в `v` нет вызова
11. `name` — ReferenceError
12. `syntax` — SyntaxError
13. `rounds[0].msgs.count` — прогон не совпал, вызов `price` есть
14. `rounds[0].msgs.other`

S5, R2 (`coins = ¤;`). Прогоны строки 4: `coins = 300` (видимый) → «L100», `coins = 500` → «L300». `coins = coins - price(4)` и `coins - price(2) - price(2)` засчитываются молча:
1. `empty`
2. `CYR_JS`
3. `decl`
4. `retOut`
5. `log`
6. `rounds[1].msgs.noArg` — в `v` есть `price()`
7. `noParens` — в `v` есть `price` без `(`
8. `noCall` — в `v` нет вызова
9. `name` — ReferenceError
10. `syntax` — SyntaxError
11. `noMinus` — в `v` нет знака `-`
12. `flip` — видимый вывод «L-100»
13. `fixedCoins` — видимый прогон верный, скрытый нет, в `v` нет `coins`
14. `rounds[1].msgs.count` (новый ключ, текст как у R1) — сумма чисел в вызовах `price` не равна 4
15. `num`

S7, R1 (строка 2 `console.log(count * 50);`):
- нажатие на строку: 1 и 3 → `rounds[0].wrong`, 4 → `rounds[0].callOk`, 5 → `rounds[0].logOk`;
- исправления: `  return count * 50;` — верное, `  console.log(return count * 50);` → `fixNo.inLog`, `  let total = count * 50;` → `fixNo.letIn`.

S7, R2 (строка 3 после `return`):
- нажатие на строку: 1, 4, 6 → `rounds[1].wrong`, 2 → `rounds[1].retOk`, 5 → `rounds[1].callOk`;
- исправления: `moveLabel` (`move: -1`) — верное, `  return "Savatga qo'shildi";` → `fixNo.twoRet`, `  console.log("Savatga qo'shildi")` → `fixNo.same`.

S7, R3 (строка 5 `let total = return price(3);`):
- нажатие на строку: 1 и 3 → `rounds[2].wrong`, 2 → `rounds[2].retOk3`, 4 и 6 → `below`;
- исправления: `let total = price(3);` — верное, `return price(3);` → `fixNo.illegal`, `let total = console.log(price(3));` → `fixNo.log`.

S8. F — имя функции выбранной карточки. Скрытые прогоны: строка 4 → `let total = F(1);` и `let total = F(2);`:
1. `empty1` / `empty2`
2. `CYR_JS` — вне кавычек
3. `retOut` — в ¤2 есть `return`
4. `decl` — в ¤2 есть `function`
5. `logNoRet` — в ¤1 есть `console` и нет `return`
6. `noRet` — в ¤1 нет `return`
7. `retEmpty` — ¤1 = `return`
8. `syntax` — SyntaxError
9. `noArg` — ¤2 вида `F()`
10. `noParens` — в ¤2 есть F без `(`
11. `noCall` — в ¤2 нет вызова
12. `paramName` — ReferenceError на строке 2
13. `fnName` — ReferenceError на строке 4, и за неизвестным именем стоит `(`
14. `noBox` (новый, п. 4) — другая ReferenceError на строке 4 (`swords(count)`, `swords(besh)`)
15. `und` — в строке с T не число (undefined, NaN, текст)
16. `fixed` — скрытые прогоны дали одинаковый ответ
17. `other` (новый, п. 4) — любая другая ошибка консоли

- Успех: ошибки нет, строка «T» + число, скрытые ответы разные. Лишние строки вывода (свой console.log в функции) не мешают.
- Чек-лист: [0] горит при `return` в ¤1 и разных скрытых ответах; [1] — при вызове F с числом без ошибки; [2] — при успехе.

**4. Что ещё поменять.**
- **S2 R1, новый `dup`.** Слабый ученик впишет всю строку `return count * 50`, получит SyntaxError и услышит общий `syntax`, который не говорит, в чём дело. Текст: «count * 50 kodda allaqachon bor. Bo'sh joyga faqat bitta so'z yozing.» / «count * 50 уже есть в коде. В пропуск впиши только одно слово.» / "count * 50 is already in the code. Type just one word into the gap."
- **S2 R2: `fixed` врёт при другом неверном числе.** «yetti bilan ham o'sha son chiqdi» неправда для `return coins + 25` (с семью вышло 32). Поэтому `fixed` срабатывает только при одинаковых ответах (п. 3), а для остального нужен новый `hidden`: «Yigirma besh bilan to'g'ri chiqdi, lekin yetti bilan o'n to'rt chiqishi kerak edi. Jadvalga qarang.» / «С двадцатью пятью вышло верно, а с семью должно было выйти четырнадцать. Посмотри на таблицу.» / "It worked with twenty-five, but with seven it should have been fourteen. Look at the table." Числа взяты из набора прогонов, а не из ввода.
- **S2 R2: `log` врёт на `console.log(coins * 2); return coins * 2;`.** Там `c` не undefined, лишняя только строка вывода. Поэтому `log` срабатывает только при undefined (п. 3), а для лишней строки — новый `extra`: «Konsolda ortiqcha qator bor. Funksiya javobni faqat qaytarsin, ko'rsatish shart emas.» / «В консоли лишняя строка. Пусть функция только отдаёт ответ, показывать не нужно.» / "There's an extra line in the console. The function only needs to return the answer, not show it."
- **S5: общий `other` врёт в R2** — ключ переезжает в `C.s5.rounds[0].msgs.other`, текст прежний. В R2 вместо него `C.s5.msgs.num`.
- **S5 R2, `count`.** `coins - price(2)` выдал бы `num` вместо понятной причины. Новый ключ `C.s5.rounds[1].msgs.count`, текст дословно как у `rounds[0].msgs.count`.
- **S5 R1: образец `speed(4)` совпадает с числом ответа R2** (`price(4)`). Замена: `C.s5.rounds[0].example` → `speed(2)` на всех языках.
- **S8, новый `noBox`.** `fnName` («функцию зовут иначе») врёт на `swords(count)` и `swords(besh)`. Текст: «Bu yerda bunday quti yo'q. Qavs ichiga sonning o'zini yozing.» / «Здесь такой коробки нет. В скобки впиши само число.» / "There's no such box here. Put the number itself in the brackets."
- **S8, новый `other`.** Текст: «Konsolda qizil xabar chiqdi. Ikkala bo'sh joyni tekshiring: ichida return va hisob, pastda nom va qavs ichida son.» / «В консоли красное сообщение. Проверь оба пропуска: внутри — return и расчёт, внизу — имя и число в скобках.» / "There's a red message in the console. Check both gaps: return and a calculation inside, a name with a number in brackets below."
- **E2, мостик: «o'qlar» после правки G.** Слово, от которого отказались в S8, не должно вернуться в итоге. В `C.e2.say[k:null]`:
  - uz: «qilich, qalqon, eliksirlar, o'qlar…» → «qilich, qalqon, eliksirlar, kalitlar…»
  - ru: «меч, щит, зелья, стрелы…» → «меч, щит, зелья, ключи…»
  - en: 'a sword, a shield, potions, arrows…' → 'a sword, a shield, potions, keys…'
- **S8, запасная программа E2** — по выбранной карточке, цена штуки 10 (п. 2). В E2 `say[k:'own']` чисел нет, поэтому тексту это не мешает.
- **Сверено, править не нужно:**
  - номера строк в `steps`, `r1say`–`r3say`, `callOk`, `retOk`, `wrong`, H2 `say[0]` («to'rtinchi qator»), S6 `steps[0]` («uchinchi qator») совпадают с кодами черновика;
  - числа в речи взяты из кодов экранов и гарантированы срабатыванием: S2 `ok` (25 → 50, 7 → 14), S4 (300 − 100, 150 > 120), S5 `right` (200 на 5 эликсиров), S7 `why` (сто пятьдесят);
  - `UI.retChip` `{v}` берётся из прогона, в голос не идёт;
  - образцы третьей ступени (`return n + 5`, `return n * 3`, `speed(2)`, `gems - cost(3)`, `cakes`) не совпадают ни с одним раундом;
  - слово, число или цена ученика не звучат ни в одном ключе, `sayHide` не нужен;
  - «chaqiruv», «beradi» про return и «o'ng tomon» в текстах редактора не встречаются.

Открытых вопросов нет.
