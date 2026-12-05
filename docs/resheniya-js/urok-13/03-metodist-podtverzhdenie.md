Агент: методист · Область: Урок 13 JS «Функции: создание и вызов», ответ на тексты редактора (`docs/resheniya-js/urok-13/02-redaktor.md`) · Итог: passed. Файлы не менял.

**1. Правки редактора.**
- Принимаю все правки раздела 4:
  - **A** — `hint3None` в S5. Условие: в коде раунда нет ни одной строки-вызова. Это R3 и близнец R3.
  - **B** — в S6 две реплики. `ok` звучит после сборки и запуска. `swap` начинается вместе с печатью «+30», второй запуск идёт под неё. `okOne` не нужен.
  - **C** — в S8 у каждого раунда свой `wrong`. В R3 все строки 2–5 дают `below`.
  - **D** — в S3 свои `say`, `hints` и `example` на раунд.
  - **E** — метка `UI.calledN`. Если она не помещается рядом с заголовком, она уходит под строку. Если и там тесно — сокращается до «{n} marta» / «{n}».
  - **F** — образец S6 `console.log("Parvoz!")`. В речи числа из `OUT` звучат словами.
  - **G** — подпись карточки события S9 — первая строка события.
  - **H** — проверка терминов по всему уроку.
- Принимаю существенные замечания раздела 2:
  - «funksiya» — понятие, «function so'zi» — слово в коде;
  - «yaratish» и «chaqirish», в том числе как существительное; «chaqiruv» и «e'lon» не используются;
  - «blok»;
  - «nuqtali vergul»;
  - «sarlavha» для заголовка функции, с определением в S2 `steps[0]`;
  - регистр букв в речи — словами («katta B harfi»);
  - «Kerak: …» на карточках цели;
  - RU без рода;
  - в S9 — «funksiyaga nom o'ylab toping».
- Замену в S9 `hints[2]` беру сразу. Риск, о котором пишет сам редактор в п. 11, реальный. Новый текст: «Namunaga qarang: wave funksiyasi yaratilgan va ikki marta chaqirilgan. O'zingiznikini boshqa nom bilan yozing.» / «Посмотри на образец: функция wave создана и вызвана два раза. Свою напиши с другим именем.» / "Look at the example: the wave function is created and called twice. Write yours with a different name."
- В моём черновике ключи назывались «call / chaqiruv». В текстах и метках теперь «chaqirish», имена ключей в коде остаются прежними.

**2. Порядок причин для исполнителя.**
Обозначения: `v` — ввод после trim; «на выходе» — строки консоли прогона; «блок» — строки блока функции этого экрана.

S3, R1 (`bonus`). В конце ввода «;» срезается.
1. `empty`
2. `cyr`
3. `decl` — в `v` есть слово `function`
4. `brace` — в `v` есть `{` или `}`
5. `log` — в `v` есть `console.log`
6. `noParens` — нет ошибки и вывод пуст
7. `name` — ReferenceError
8. `syntax` — SyntaxError
9. `extra1` (новый) — вывод — блок, повторённый два раза и больше
10. `other`

S3, R2 (`jump`):
1. `empty`
2. `cyr`
3. `decl`
4. `brace`
5. `log`
6. `sep` — SyntaxError, и в `v` два вызова `jump(` без «;» между ними
7. `oldName` — в `v` есть `bonus`
8. `name` — ReferenceError
9. `syntax`
10. `noParens` — нет ошибки и вывод пуст
11. `halfParens` (новый) — нет ошибки, один «Hop!», в `v` есть `jump` без `(`
12. `once` — один «Hop!»
13. `many` — три «Hop!» и больше, `{n}` — число из прогона; при `n > 5` — `manyX`
14. `other`

S5. Причина выбирается по индексу варианта, порядка нет:
- R1: 0 `kodi`, 2 `twice`, 3 `none`. После любого ответа R1: реакция → `C.s5.riddle` → при промахе близнец.
- R2: 0 `grouped`, 1 `after`, 3 `once`.
- R3: 1 `call`, 2 `err`, 3 `top`.
- Промах в близнеце — его `twin.why`, в журнал `correct: false`.
- Третья ступень: `hint3`, или `hint3None`, если строк-вызовов нет.

S6. Причина — по месту и карточке; повторный промах на том же месте → `hints[1]`, затем `hints[2]`, затем `hintLit` с подсветкой:

| Место | Карточка | Ключ |
|---|---|---|
| 1 | B или C | `p1Body` |
| 1 | D | `p1Close` |
| 1 | X1 | `noKw` |
| 1 | X2 | `noParen` |
| любое | X3 | `call` |
| 2 | C | `order` |
| 2–3 | D | `early` |
| 2–3 | X1 или X2 | `headBody` |
| 4 | X1 или X2 | `headClose` |

S7 (`chest`). `{` в конце срезается:
1. `empty`
2. `cyr`
3. `semi` — ввод кончается на «;», **и** первое слово — `function` или похоже на него (как в п. 5). Иначе «;» срезается и проверка идёт дальше.
4. `brace` — после среза остались `{` или `}`
5. `kwTypo` — первое слово не равно `function`, но совпадает с ним без учёта регистра или отличается не больше чем на 2 буквы
6. `noKw` — первое слово другое
7. `noParen` — вид `function имя` без скобок
8. `syntax` — другая SyntaxError
9. `name` — ReferenceError `chest is not defined`
10. `other`

S8, R1 (строка 7 `bonus;`):
- нажатие на строку: 1–3 → `fnOk`, 5 → `rounds[0].wrongLine5`, 4 и 6 → `rounds[0].wrong`;
- исправления: `bonus();` — верное, `bonus{}` → `fixNo.brace`, `function bonus();` → `fixNo.decl`.

S8, R2 (строка 5 `Bonus();`):
- нажатие на строку: 1–3 → `fnOk`, 4 → `rounds[1].wrong`, 6 → `rounds[1].belowRt`;
- исправления: `bonus();` — верное, `Bonus;` → `fixNo.caps`, `bonus;` → `fixNo.noParens`.

S8, R3 (строка 1 `function bonus {`):
- нажатие на строку: 2–5 → `below` урока 11;
- исправления: `function bonus() {` — верное, `bonus() {` → `fixNo.noKw`, `function () {` → `fixNo.noName`.

`why` во всех раундах звучит после верного исправления.

S9. В поле 1 срезаются `function ` в начале и `()` / `(` в конце:
1. `empty1` / `empty2`
2. `cyr`
3. `badName` — имя не подходит под `^[A-Za-z_$][A-Za-z0-9_$]*$` или входит в {function, if, else, let, const, var, true, false, typeof, return, console}
4. `decl` — во втором поле есть `function`
5. `sep` — SyntaxError, и во втором поле два вызова без «;» между ними
6. `syntax`
7. `name` — ReferenceError
8. `noParens` — нет ошибки, вывод пуст, во втором поле есть имя без `(`
9. `none` — нет ошибки, строк блока на выходе нет
10. `halfParens` (новый) — блок вышел один раз, во втором поле есть имя без `(`
11. `once` — блок вышел один раз

Успех — ошибки нет, блок вышел не меньше двух раз. `{n}` в `ok` — число вызовов из трассы; при `n > 5` — `okMany`.

**3. Что ещё поменять.**
- **S3 `ask` общий на оба раунда.** Текст «bonus funksiyasi ishlasin…» в R2 неправда: там функция `jump`. Новый текст: «Funksiya ishlasin: bo'sh joyni to'ldiring va ishga tushiring» / «Пусть функция сработает: заполни пропуск и запусти» / "Make the function work: fill the gap and run".
- **S3 и S9: `noParens` только при пустом выводе.** В текстах стоит «konsol bo'sh». На вводе `jump(); jump` один «Hop!» уже вышел, поэтому для этого случая нужны новые ключи:
  - S3 `halfParens`: «Qarang: «Hop!» bir marta chiqdi: ikkinchi nom qavssiz turibdi, qavssiz funksiya chaqirilmaydi.» / «Смотри: «Хоп!» вышел один раз: второе имя стоит без скобок, а без скобок функция не вызывается.» / "Look: Hop! came out once: the second name has no brackets, and without them the function isn't called."
  - S9 `halfParens`: «Blok bir marta ishladi: pastdagi ikkinchi nom qavssiz turibdi, qavssiz funksiya chaqirilmaydi.» / «Блок сработал один раз: второе имя внизу стоит без скобок, а без скобок функция не вызывается.» / "The block ran once: the second name below has no brackets, and without them the function isn't called."
- **S3 R1, новый ключ `extra1`.** На двух вызовах текст `other` («faqat chaqiradigan kod qolsin») не попадает в ошибку. Новый текст: «Blok bir necha marta bajarildi, «Kerak» kartochkasida esa bir marta. Bitta chaqirish yetadi.» / «Блок выполнился несколько раз, а на карточке «Нужно» — один. Хватит одного вызова.» / "The block ran several times, but the Goal card shows it once. One call is enough."
- **S9 `none` переписать.** Если во втором поле, например, `console.log("…")`, консоль не пустая, и «Konsol bo'sh» — неправда. Новый текст: «Funksiyangiz hali bir marta ham chaqirilmadi: blokdagi xabarlar konsolda yo'q.» / «Функцию ещё ни разу не вызвали: сообщений из блока в консоли нет.» / "Your function hasn't been called even once: the block's messages aren't in the console."
- **S7 `semi` только при слове `function`** (условие — в п. 2). Иначе на вводе `chest();` ученик услышал бы про «скобки заголовка», которых он не писал. Такой ввод уходит в `noKw`, текст которого верен: красное сообщение действительно на строке 1.
- **S5 R2, `twin.why`: в тексте неверные номера строк.** В коде близнеца «Zarba!» выводят строки 4 и 6, а ответ босса — строка 5. Новый текст: «To'rtinchi qator «Zarba!», beshinchisi bossning javobini, oltinchisi yana «Zarba!» chiqardi.» / «Четвёртая строка — «Удар!», пятая — ответ босса, шестая — снова «Удар!».» / "Line four gave Hit!, line five the boss's reply, and line six Hit! again."
- **E1, запасная программа** (если `j7Prog` нет): имя `chest`, событие 1, 2 вызова. Имя `bonus` с телом «Sandiq topildi!» не вязалось бы с событием.
- **Сверено, править не нужно:**
  - номера строк в `no`, `why`, `steps`, `r2say`, `r3say` совпадают с кодами черновика (кроме близнеца R2 выше);
  - образцы третьей ступени (`fly`, `dance`, `wave`, `Parvoz!`) не совпадают ни с одним раундом;
  - все `{n}` берутся из прогона;
  - слово ученика не звучит нигде;
  - S6 `swap` верно называет третью строку: в собранном коде «+20» стоит в строке 3.

Открытых вопросов нет.
