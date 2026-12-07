Агент: методист · Область: JavaScript, Урок 33 «Удаляем элементы: remove», шаг 3 «В0» — подтверждение
Запуск: поручение координатора — подтверждение Урока 33 по `docs/resheniya-js/urok-33/02-redaktor.md` (правки A–S) и дополнение к `urok-32/03`.
Прочитано: `docs/resheniya-js/urok-33/02-redaktor.md` целиком (разделы 1–5), `docs/resheniya-js/urok-33/01-metodist.md` (мой черновик), `docs/resheniya-js/urok-32/02-redaktor.md` и `urok-32/03` (мост E1, `UI.next`), `urok-31/03` (образец п. 4.5), `lessons/javascript/_course.js` (n:19 «forEach»).
Главенство: это подтверждение > 02 раздел 5 > 02 раздел 4 > 02 раздел 3 > 01.
Итог: правки A–S приняты все. Сверх них я меняю две строки: `C.e2.say.riddle` (почти дословно повторяла `C.e2.say.who`) и `C.s7.hints[1]` (скобки в звучащей строке). Обе даны ниже окончательным текстом. Вторая фраза H2 — вариант редактора. Правка S принята, блок для 32/03 — после документа.

---

# Урок 33 «Удаляем элементы: remove» — подтверждение методиста

## 1. Правки редактора

### Раздел 1 (общие решения)
- **Глаголы.** У класса — «class nomini olib tashlaydi», у элемента — «elementni sahifadan olib tashlaydi / ketadi». «yechadi» — только в «class kiyimini yechadi». RU: класс «снимает», элемент «убирает». **Принято.** Так на всех экранах видно разницу между `classList.remove` и `remove`, а раньше их легко было спутать.
- **Формула** «remove buyrug'ida nuqtadan oldin kim tursa, o'sha ketadi, qavs ichi esa bo'sh». **Принято.** Она повторяет форму формулы Урока 32 и прямо ей противопоставлена.
- **`JE_UI.removed`, `JE_UI.notOnPage`** — тексты редактора. **Принято.**
- **Слова про списки.** «topilganlar ro'yxati» звучит один раз, дальше «items ro'yxati». У `ul` — «o'yinchilar ro'yxati». «indeks», а не «номер». **Принято.** Иначе два разных «списка» сливаются.
- **«Kim chiqadi?»** — подсказка в поле «Chiqish». **Принято.**
- **META, `UI.next`, мост E2** — тексты редактора. **Принято** (P, Q — ниже).

### Раздел 2 (22 пункта правдивости)
| № | Правка | Решение и довод |
|---|---|---|
| 1 | S4 R1: `cls33` раньше `whole33` | Принято. Ввод `classList.remove` содержит точку, и `whole33` перехватил бы его с неверной причиной. |
| 2 | `otherOne` — нейтральный текст | Принято. Уйти может что угодно (h1, Ваня), а текст называет только факт. |
| 3 | `negIdx` раньше `byHandIdx` | Принято. `-1` тоже число, без этого порядка оно получило бы «записано руками». |
| 4 | `fixNo.cls` — текст D | Принято. |
| 5 | Пустое место в S7 — своя причина у каждой карточки | Принято. У «Bekor qilish» две функции, общая фраза «место пустое» указывала бы не туда. |
| 6 | `nobody33` — нейтральный | Принято (см. 5.9 ниже). |
| 7 | `noMatch33` — «Vali yozilgan edi, lekin u joyida qoldi» | Принято. Имя напечатала серия, а не ученик, поэтому оно может звучать. |
| 8 | `noBack33` нейтральный + новый `nullBack33` | Принято. Текст `null` в списке и «ничего не вернулось» — разные поломки. |
| 9 | Новый `backNotLast` | Принято. Раньше `prepend`/вставка в середину попадали в `table33` без объяснения. |
| 10 | Новый `chatGone` | Принято. Повторяет урок H2 на новой карточке. |
| 11 | `byHand33` — нейтральный | Принято. |
| 12 | `localLast` — и на `const` | Принято. `const last = …` внутри `done` ломает так же. |
| 13 | S1: подсказки, `twinNo`, `ok` | Принято. |
| 14–22 | Аффиксы и апострофы, «belgi», зачины, имена, «indeks», RU `help[1]`, META, «Kim chiqadi?», вторая фраза H2 | Принято всё (подробно — A–R). |

Таблица вводов редактора принята целиком:
- `replaceWith` в S4 R1 — успех;
- `-1` → `negIdx`;
- `2` → `byHandIdx`;
- `length - 1` → `noArr33`;
- `chat.remove()` → `chatGone`.

Про `length - 1`: глобальное `length` в Chrome равно 0, получается `items[-1]` и `undefined`. Текст `noArr33` при этом правдив.

### Раздел 4 (A–R)
- **A** — `cls33`; `caseRemove` без слова ученика. **Принято.** Слово ученика не звучит, причина правдива.
- **B** — `otherOne` нейтральный. **Принято.**
- **C** — `negIdx`; «indeks»; «kvadrat qavslar» словами в голосе `whole33c`. **Принято.** Квадратных скобок в звучащих строках нет, слово — как в Уроке 17.
- **D** — `fixNo.cls`. **Принято.**
- **E** — пустота S7 по карточке (`emptyOut`, `emptyDone`, `emptyUndo`, `emptySpam`), новые `nullBack33`, `backNotLast`, `chatGone`. **Принято.**
- **F** — S1: `hints`, `twinNo`, `ok`; исправленная строка R3 `hints[0]` без аффикса к коду. **Принято.** Окончательный текст — исправленная строка редактора: «Band sahifadan ketgach, vali qutisida nima qoladi?».
- **G** — разгадка S1 R1 (`C.s1.riddle`, текст раздела 3 полностью, вместе с «Ana gap qayerda ekan!» и концовкой «Valini yozsak, faqat Vali ketadi.»). **Принято.** Около 45 слов — в норме. Разгадка звучит ровно в ту минуту, когда ученик видит, что ушёл только Ваня.
- **H** — разные зачины (`right`, `ok`, `no.*`). **Принято.**
- **I** — аффиксы не клеятся к коду (`help[0]` S2, `innerEmpty33` — исправленные строки редактора). **Принято.** Окончательные тексты — исправленные строки под блоками S2 и S7 раздела 3.
- **J** — «deb yozilgan». **Принято.**
- **K** — глаголы (см. раздел 1). **Принято.**
- **L** — «topilganlar ro'yxati» один раз, дальше «items ro'yxati». **Принято.**
- **M** — `JE_UI.removed` «sahifadan olib tashlandi». **Принято.**
- **N** — `OUT`: новые строки и скрытые страницы. **Принято.** Длину кнопки «Oxirgisini chiqarish» проверить на 360 px (см. п. 7).
- **O** — META «33-dars. Elementlarni o'chiramiz: remove». **Принято.** Совпадает с `UI.next` Урока 32.
- **P** — `UI.next` «Har bir element bilan: forEach» / «С каждым элементом: forEach» / “With each element: forEach”. **Принято.** Правило передачи — в 4.5 и 6.2: META Урока 34 обязана совпасть с этой строкой. Если методист Урока 34 выберет другое название, меняется эта строка Урока 33, а не META Урока 34.
- **Q** — мост E2 (текст раздела 3). **Принято.** В голосе нет номера урока и слова forEach, концовка — «Keyingi darsda ko'ramiz!».
- **R** — RU на «ты» без рода ученика (род — только у Коди: «Поторопился я», «Я написал»), EN живой. **Принято.**

### Раздел 5
- **5.1, вторая фраза H2** — «O'tgan dars shu savolda to'xtagan edi.» / «На этом вопросе мы остановились.» / “That’s where we stopped last time.” **Принято.** Мой вариант «O'tgan darsni shu savol bilan tugatgandik» дословно стоит в S1 Урока 32. Два урока подряд начинались бы одной фразой.
- **5.2** — H2 без аффикса: «Men append bilan qanday yozsak, shunday yozdim: nuqtadan oldin ro'yxat, qavs ichida Vali.» **Принято.**
- **5.3** — имена: Ваня / Маша / Саша, Ben / Mia / Sam. Список — Madina · Vali · Sardor с `id`. Скрытые — Lola, Timur / Тимур / Tim. **Принято.**
- **5.6** — riddle E2 и концовка моста. **Принято, с моей правкой riddle** (окончательный текст — в 4.2). Довод: в старом riddle фраза «Nuqtadan oldin kim tursa, o'sha ketadi.» дословно повторялась следующей строкой `C.e2.say.who`.
- **5.7** — S1 R1 riddle. **Принято** в полном виде раздела 3.
- **5.8** — в S2 (запуск 1) пометка `JE_UI.appended`, в S7 у `moveNotBack33` — `JE_UI.moved`. **Принято.**
- **5.9** — `nullParent` не используется, вместо него `nobody33`. **Принято.** Текст `nobody33` не утверждает, откуда взялся `null` (селектор, индекс или `undefined` за краем), поэтому не врёт ни на каком вводе. Ссылкой — только `caseAppend` и `hier8`. Свои ключи — `listGone`, `table33`, `hidden33`, `byHand33`, `noRemove`, `innerEmpty33`, `empty*`.
- **5.10 (S)** — четыре замены «active klassi» → «active nomli class», «klass» → «class» в узбекских строках Урока 32. **Принято.** Довод: в Уроке 33 везде «… nomli class», а ученик идёт из Урока 32 в Урок 33 подряд. RU и EN не меняются. Блок — после документа.
- **5.11** — засчитываются `removeChild` (с плашкой `okRemoveChild`) и `replaceWith`. `j18Prog` не читается. **Принято.**
- **5.12** — сквозные правила. **Принято.** Найдено одно нарушение — скобки в `C.s7.hints[1]`, исправлено в 4.2.

## 2. Что меняется в механике по сравнению с 01
1. S4 R1: `cls33` проверяется раньше `whole33`; `replaceWith()` — успех по результату (Ваня ушёл), отдельной плашки нет.
2. S4 R2: `otherOne` нейтральный, срабатывает на любой другой ушедший элемент после `firstLi` и `listGone`.
3. S4 R3: новые `negIdx` (раньше `byHandIdx`) и `noArr33` для `length` без `items.`; `byHandIdx` — только число ≥ 1 и при красной ошибке в серии, иначе `table33`.
4. S7, пусто до запуска: `emptyOut` («Chiqish»), `emptyDone` и `emptyUndo` («Bekor qilish», по пустой функции), `emptySpam` («Spam»).
5. S7, «Bekor qilish»: новые `nullBack33` (текст `null` в списке без `let`/`const` внутри `done`), `backNotLast`; `localLast` срабатывает и на `const last` внутри `done`; у `moveNotBack33` в «Памяти» пометка `JE_UI.moved`.
6. S7, «Spam»: новый `chatGone` (ушёл `#chat` целиком).
7. `nullParent` убран, его место занял `nobody33`.
8. S2, запуск 1: возврат Вани через `append` — пометка `JE_UI.appended`.
9. Журнал, payload, число экранов (9), карточки и серии — без изменений по сравнению с 01: `store.j18bProg = { card, code }`, `artifact: { type: 'js-remove-element', code }`.

## 3. Окончательный порядок причин по экранам
Везде успех проверяется раньше причин. Каждая причина ниже срабатывает только тогда, когда её текст правдив для этого ввода.

- **H2** (`h2Guess`): засчитывается любой ответ; `right` / `wrong` по выбору, затем запуск, `say[1]`, `askDone`.
- **S1** (три раунда, близнецы): `no.*` по выбранному варианту; после верного — `why` (R2, R3), после R1 — `riddle`; `twin.why`; `twinNo`; `ok`.
- **S4 R1** (`vali.¤()`): успех (Ваня ушёл: `remove`, `replaceWith`) → `cls33` → `whole33` → `caseRemove` → `arrCmd` (`pop`, `shift`, `splice`…) → `moreArgs33` (`removeAttribute`, `removeChild`, `removeEventListener` с пустыми скобками — красная «argument required») → `noMethod33` (прочее «is not a function») → `nothing33` (выполнилось, Ваня на месте) → общие (`CYR_JS`, `syntax8`, `other8`).
- **S4 R2** (`document.querySelector("¤").remove()`): успех (ушёл только Саша) → `whole33b` → `noHash` (`sardor`) → `caseSel33` (`#Sardor`) → `dotNotHash` (`.sardor`) → `firstLi` (`li`) → `listGone` (`ul`, `#players`) → `otherOne` (ушёл другой элемент) → `nullSel` (прочий `null`) → общие.
- **S4 R3** (`items[¤].remove()`, видимая серия нажатий + скрытый длинный список): успех → `whole33c` → `noArr33` (`length` без `items.`) → `edge33` (`items.length`) → `first33` (`0`) → `negIdx` (отрицательное) → `byHandIdx` (число ≥ 1 и красная в серии) → `table33` → `hidden33`.
- **S5** (сборка, место 1 `"li"`, место 2 `items[i]`): место 1 — `listSel` (`"ul"`, `"#players"`) → `noTag` (`"players"`) → `boxNotSel` (`li` без кавычек) → `p1`; место 2 — `wholeList` (`items`) → `zeroOnly` (`items[0]`) → `idxOnly` (`i`) → `p2`; затем `hints`, `hintLit`, `ok`.
- **S6** (FixLine, три раунда):
  - R1: верная строка → `why`; иначе `fixNo.list` → `fixNo.cls`; нажатие на верную строку — `msgOk`;
  - R2: перенос строки `querySelectorAll` внутрь функции → `why`; иначе `fixNo.after` (строка осталась снаружи) → `fixNo.ul`; нажатие на строку с индексом — `msgOk4`;
  - R3: `vali.remove();` → `why`; иначе `fixNo.case` → `fixNo.bare`;
  - строка ниже ошибки — `below` (общая), `hint1`, `hint2`, `hint3Line`, `hint3`, `ok`.
- **S7** (своя кнопка):
  - до запуска: `emptyOut` / `emptyDone` / `emptyUndo` / `emptySpam` (по карточке) → `CYR_JS`, `cyrSel` → `innerEmpty33` → `noRemove` → `assign`;
  - при запуске и нажатиях: `syntax8` → `name27` → `caseRemove` → `caseAppend` → `nobody33` → `wholeList33` → `notChild33` → `hier8` → `clickType` → `other8`;
  - после видимой проверки, «Chiqish»: `noMatch33` → `allGone33` → `wrongOut33` → `table33`;
  - после видимой проверки, «Bekor qilish»: `localLast` (`let`/`const last` внутри `done` и текст `null` в списке) → `nullBack33` → `noBack33` → `moveNotBack33` → `backNotLast` → `table33`;
  - после видимой проверки, «Spam»: `chatGone` → `wrongMsg` → `fewSpam` → `table33`;
  - скрытая проверка: `byHand33` («Chiqish», скрытое имя Лола) → `hidden33`;
  - при успехе через `removeChild` — плашка `okRemoveChild` вместе с `ok`.
- **E2**: `roles` (печатно), `say`: riddle → remove → who → box → fresh → own / ownKodi → bridge; внизу печатно `UI.nextLesson` + `UI.next`.

## 4. Ключи

### 4.1 Принимаются в тексте раздела 3 редактора без изменений
Все ключи META / UI / JE_UI / OUT, H2, S1 (с исправленной R3 `hints[0]`), S2 (с исправленным `help[0]`), S3, S4, S5, S6, S7 (с исправленным `innerEmpty33`), E2. Исключения — две строки из 4.2.

### 4.2 Изменённые методистом — окончательный текст
`C.e2.say.riddle`:
```
L3("Shoshib xulosa chiqargan ekanman: remove bittalab ham olib tashlaydi! Men ro'yxatni yozgandim — shuning uchun ro'yxat ketgandi.",
 'Поторопился я с выводом: remove убирает и по одному! Я написал список — поэтому и ушёл список.',
 'I jumped to conclusions: remove can take them one at a time too! I wrote the list, and that’s why the list went.')
```
`C.s7.hints[1]`:
```
L3("Qaysi qator topadi, qaysi biri tekshiradi — agar kerak bo'lsa — va qaysi biri olib tashlaydi? Ketganini qaytarish kerak bo'lsa, u qayerda turadi?",
 'Какая строка находит, какая проверяет — если нужно — и какая убирает? А если ушедшее надо вернуть — где оно лежит?',
 'Which line finds, which one checks, if needed, and which one removes? And if what left has to come back, where is it kept?')
```

### 4.3 Не используются
`nullParent` (Урок 32). Никакие ключи из списков «не годятся» Уроков 31–32. Причина `innerEmpty32`, если она есть в Уроке 32, — у Урока 33 свой `innerEmpty33`.

### 4.4 Ссылкой
- `JE_UI.detached`, `appended`, `moved`, `UI.runRow`, `caseAppend`, `hier8` — Урок 32;
- `JE_UI.notCalled` — Урок 13;
- `UI.clickRow`, `UI.tryClick`, `UI.waiting`, `syntax8`, `name27`, `clickType`, `other8` — Урок 27;
- `UI.typedRow`, `OUT.madina`, `OUT.ali`, `OUT.clear`, `C.s5.hintLit`, `C.s7.hints[2]`, `C.e2.eyebrow` — Урок 28;
- `C.s1.hint3` — `C.s2.hint3` Урока 29;
- `C.s6.hint3Line`, `C.s6.hint3` — Урок 25;
- `assign` — Урок 10;
- `UI.pickTable`, `unchecked`, `expected`, `got`, `nextLesson`, `finish` — Уроки 23–30;
- `CYR_JS`, `cyrSel`, `below` — общие.

### 4.5 Что затрагивает Урок 34 «forEach» (n:19)
**Ученик знает к началу Урока 34:**
- массивы, индексы, `length`, перебор массива `for` (Уроки 16–20);
- функции с параметром (Урок 14), `return` (Урок 15);
- имя функции без скобок как обработчик (Урок 27);
- `querySelectorAll` и NodeList (Урок 24) — список статичен, искать внутри функции (Урок 33);
- `createElement` и `append` (Урок 32), `remove()` (Урок 33);
- формула «кто перед точкой — тот уходит».

Повторяющийся `for` «для каждого», на который опирается мост: 32 S4 «Jamoa», 33 S5 «Tozalash», 33 S7 «Spam» и «Chiqish».

**Не учили:**
- анонимную функцию на месте аргумента и стрелку `=>`;
- второй параметр (индекс) у обработчика;
- `event.target`, `children`, `closest`;
- `removeChild` и `innerHTML = ""` — только одной фразой (`okRemoveChild`, `innerEmpty33`).

Естественный вход в Урок 34 — `forEach(имя)` с именованной функцией: это продолжение «имя без скобок» Урока 27. У NodeList тоже есть `forEach` — сайт Урока 33 можно переписать без счётчика. Если Урок 34 вводит анонимную функцию, это новое понятие: показать → повторить → сделать самому.

**Ключи Урока 33, которые годятся без изменений:**
- `JE_UI.removed`, `JE_UI.notOnPage`;
- `caseRemove`;
- `nobody33` (если `remove` стоит внутри функции для `forEach`);
- `C.s7.msgs.hidden33` (общий текст);
- `okRemoveChild` (только на экране с удалением).

**Не годятся:**
- всё с «Bu darsda …»: `noRemove`, `innerEmpty33`;
- привязанное к раундам, карточкам и именам: `noHash`, `caseSel33`, `dotNotHash`, `firstLi`, `listGone`, `otherOne`, `chatGone`, `byHand33`, `localLast`, `nullBack33`, `noBack33`, `backNotLast`, `moveNotBack33`, `noMatch33`, `allGone33`, `wrongOut33`, `fewSpam`, `wrongMsg`, `empty*`, `C.s4.rounds[2].msgs.hidden33`, `table33` («o'yinchilar»);
- про удаление и цикл `for`, которые в Уроке 34 станут неверными: `cls33`, `whole33*`, `arrCmd`, `moreArgs33`, `noMethod33`, `nothing33`, `wholeList`, `wholeList33`, `zeroOnly`, `idxOnly`, `notChild33`.

**Мост дословно** (`C.e2.say.bridge`):
- uz «Ko'p marta har bir element uchun for yozdik: har bir ism uchun band yaratdik, har bir bandni olib tashladik. Hisoblagich, shart, length — har safar o'sha-o'sha. «Har biriga shuni qil» deb qisqa aytib bo'lmaydimi? Keyingi darsda ko'ramiz!»
- ru «Мы много раз писали for для каждого элемента: создавали пункт для каждого имени, убирали каждый пункт. Счётчик, условие, length — каждый раз одно и то же. А нельзя ли короче: «сделай это с каждым»? Посмотрим в следующем уроке!»
- en “We’ve written a for loop for every element many times: made an item for each name, removed each item. Counter, condition, length: the same every time. Couldn’t we just say “do this to each one”? We’ll see in the next lesson!”

H2 Урока 34 начинается вопросом моста дословно: «Har biriga shuni qil» deb qisqa aytib bo'lmaydimi? / «А нельзя ли короче: «сделай это с каждым»? / “Couldn’t we just say “do this to each one”?”. Номера урока в голосе нет. Вторая фраза H2 Урока 34 не повторяет вторую фразу H2 Урока 33 («O'tgan dars shu savolda to'xtagan edi.»).

**Payload:** `store.j18bProg = { card, code }`. Урок 34 может его прочитать: «твоя кнопка из прошлого урока, только короче».

## 5. Что нужно движку (`tools/jsengine`, слой DOM)
1. `el.remove()`:
   - элемент уходит со страницы и из Elements;
   - коробка в «Памяти» остаётся пунктирной (`JE_UI.detached`), плашка `JE_UI.removed`;
   - строка в журнале удалений (для проверок S7).
2. `remove()` у элемента, которого уже нет на странице, ничего не меняет, плашка `JE_UI.notOnPage`. Красной ошибки нет.
3. Удалённый элемент читается: `textContent`, `id`, `classList` прежние. `append` возвращает его в конец с пометкой `JE_UI.appended` (S2) или переставляет элемент со страницы с пометкой `JE_UI.moved` (S7).
4. Аргументы `remove` не читаются: `list.remove(vali)` убирает `list`.
5. NodeList из `querySelectorAll` статичен: удалённый элемент остаётся в `items`, `length` не меняется. У NodeList нет `remove`: TypeError «items.remove is not a function».
6. Ошибки как в Chrome:
   - `null.remove()` → «Cannot read properties of null (reading 'remove')»; то же с `undefined`;
   - `vali.Remove()` → «vali.Remove is not a function»;
   - голое `remove()` → «remove is not defined»;
   - `removeAttribute()` → «Failed to execute 'removeAttribute' on 'Element': 1 argument required, but only 0 present.»;
   - `removeEventListener()` → «2 arguments required, but only 0 present.»;
   - `removeChild()` → «1 argument required, but only 0 present.»;
   - `removeChild(не_ребёнок)` → «Failed to execute 'removeChild' on 'Node': The node to be removed is not a child of this node.»
7. `vali.remove` без скобок ничего не делает, «Hisob» показывает `JE_UI.notCalled`.
8. `removeChild(ребёнок)` работает. `replaceWith()` без аргументов убирает элемент, как в Chrome.
9. Сеттеры `innerHTML = ""` и `textContent = ""` опустошают элемент (для распознавания `innerEmpty33`).
10. Глобальное `length` равно 0, как `window.length` в Chrome (для `noArr33`).
11. Страница сбрасывается при входе и при каждом запуске (`runSet`). `remove` не меняет `index.html`. Класс `hidden` оставляет элемент в Elements.

**Случаи в `test/cases.mjs` и `test/dom*.mjs`** (сверка с Chrome):
- `vali.remove()`;
- `list.remove(vali)`;
- `vali.remove(); vali.remove()` — `notOnPage`;
- `vali.remove(); list.append(vali)`;
- `items.remove()`;
- `document.querySelector("sardor").remove()`;
- `items[items.length].remove()`;
- `items[-1].remove()`;
- `items[length - 1].remove()`;
- `vali.Remove()`;
- `remove()`;
- `vali.remove` без скобок;
- `vali.removeAttribute()`;
- `list.removeChild(vali)`;
- `list.removeChild(chat)`;
- `vali.replaceWith()`;
- `list.innerHTML = ""`;
- статичный NodeList после двух удалений;
- `vali.textContent` после `remove`;
- `vali.classList.remove("active")`.

## 6. Сверки

### 6.1 H2 Урока 33 ↔ мост E1 Урока 32
- Последний вопрос моста Урока 32: uz «Elementni sahifadan qanday olib tashlaymiz?» / ru «Как убрать элемент со страницы?» / en “How do we take an element off the page?”.
- Первая фраза `C.h2.say[0]` Урока 33: uz «Elementni sahifadan qanday olib tashlaymiz?» / ru «Как убрать элемент со страницы?» / en “How do we take an element off the page?” — **совпадает дословно на трёх языках.**
- Вторая фраза — «O'tgan dars shu savolda to'xtagan edi.» / «На этом вопросе мы остановились.» / “That’s where we stopped last time.” Она не повторяет S1 Урока 32. Номера урока нет.
- Примеры моста (игрок ушёл с турнира, лишнее в чате) раскрыты: H2 и S1–S6 — турнир, карточка S7 «Spam» — чат.
- `UI.next` Урока 32 = META Урока 33 без номера: «Elementlarni o'chiramiz: remove» / «Удаляем элементы: remove» / “Removing elements: remove” — **совпадает.**

### 6.2 E2 Урока 33 ↔ Урок 34 «forEach»
- `UI.next` Урока 33: «Har bir element bilan: forEach» / «С каждым элементом: forEach» / “With each element: forEach”. META Урока 34: «34-dars. Har bir element bilan: forEach» / «Урок 34. С каждым элементом: forEach» / “Lesson 34. With each element: forEach”. Название в `_course.js` (n:19 «forEach») не противоречит.
- Мост E2 без номера урока и без слова forEach. Вопрос моста — первая фраза H2 Урока 34 (см. 4.5).
- Тема моста («одно действие для каждого элемента») = `topics` n:19 — **совпадает.**

## 7. Итог для исполнителя
1. Тексты: раздел 3 `02-redaktor.md` с исправленными строками редактора (S1 R3 `hints[0]`, S2 `help[0]`, S7 `innerEmpty33`) и двумя строками из 4.2 этого документа.
2. Порядок причин — раздел 3 этого документа. Успех проверяется раньше причин. Причины подобраны так, что их текст правдив на каждом вводе. Разборы ошибок проверить скриптом: 30–60 вводов на поле, в том числе все вводы из таблицы раздела 2 редактора.
3. Движок — раздел 5, с тестами.
4. Слово ученика нигде не звучит. Имена в `noMatch33` и `wrongOut33` — из `OUT` (их печатает серия), им метки не нужны.
5. Раскладка 360×640 и с клавиатурой — проверить замером:
   - `localLast` (~30 слов) на панели ошибки;
   - S6 R2 `why` (~35);
   - S1 `riddle` (~45);
   - цель «Bekor qilish» — три строки;
   - плашка `who` в RU — две строки;
   - ширина кнопки «Oxirgisini chiqarish» на странице.
6. Payload и журнал — как в 01: `store.j18bProg = { card, code }`, `artifact: { type: 'js-remove-element', code }`. После образца на третьей ступени — `correct: false` (`litUsed`). `lad.clear()` при новом раунде, `zwOdd` при повторе причины.
7. После сборки — правка S в Урок 32 (блок ниже) и пересборка Урока 32.

Открытых вопросов нет.
