Методист · Область: Урок 34 JS «С каждым элементом: forEach» (`lessons/javascript/19-foreach.jsx`, n: 19, одна тема), шаг 3 «В0» — подтверждение
Запуск: 07.12.2026 · Версия: подтверждение к `01-metodist.md` (v1) и `02-redaktor.md` (разделы 1–5, правки A–Q). Написано в основной сессии без агентов (решение заказчика 07.12.2026 «перестаём использовать агентов»), поэтому кратко: всё, что не названо ниже, — как в `01` с правками `02`.

**Главенство для исполнителя:** это подтверждение > `02` раздел 5 > раздел 4 > раздел 3 > `01`.
- Тексты — дословно из `02` раздел 3, кроме одной строки п. 2.
- Механика, экраны, серии, журнал — по `01` с правками `02` разделов 2 и 4.

**Итог:** passed — сценарий подтверждён, можно собирать.

## 1. Правки редактора A–Q — все приняты

| Правка | Решение | Довод |
|---|---|---|
| A — S4 R3: общие `listCmd34`, `noParens34`, `firstOnly34`, `cls34`; `nobody33` ссылкой на `null.remove()` | принято | Тексты не называют имён и команд, которых в вводе может не быть; `document.querySelector(".Spam").remove()` получает правдивую причину вместо `other`. |
| B — `forWord` только на `for` в любом регистре | принято | На `forEvery` «это слово цикла» было бы неправдой. |
| C — S7: `emptyAll34` / `emptyFn34` / `emptyEach34` по условию; `noFunc34` только без `function` и `=>`; общие `called34`, `caseFn7`, `paramOut7`, `listCmd7`, `noParens7`, `firstOnly7`, `textArr7`; `noMethod7`; нейтральный `nullSel34` на `null` и `undefined` | принято | Решение стрелкой целиком во втором поле засчитывается — до запуска его отвергать нельзя; имена в S7 пишет ученик и звучать не могут. |
| D — без «chaqiruv»; метка `UI.calledN` Урока 13 «{n} marta chaqirildi»; `UI.callTable` «Chaqirishlar», `UI.callNo` «Nechanchi marta» | принято | Решение Урока 13; «1-marta» непонятно, что считает. |
| E — S2: зачин «Ishladi-ku!», R2 `why` про `undefined`, окончательные строки R2, подсказки, `hint3`, `twinNo`, `ok` | принято | «Ishladi-ku!» правдив при любом выборе: `forEach` у списка правда сработал. |
| F — S3 `steps[1]` по решению L Урока 33; `help[2]` «директор → классный руководитель → ученик» | принято | Образ S3 — кто кого вызывает, не повтор S1. |
| G — E2: `riddle` «Taxminimning teskarisi chiqdi»; концовка моста «Keyingi dars aynan shu haqda!»; `then` без «слева / справа» и «только короче» | принято | На телефоне блоки друг под другом; программа Урока 33 может быть без цикла. Концовка не повторяет Уроки 31–33. |
| H — H2: вторая фраза «Men shunday so'z topdim: forEach.», конец «Sizningcha, konsolga nima chiqadi?» | принято с одной правкой (п. 2) | — |
| I — имена по `OUT`: Маша / Ваня / Саша / Аня, Mia / Ben / Sam / Amy | принято | — |
| J — «uch marta chaqirildi» в S1 | принято | — |
| K — «active nomli class» в «Belgilash» | принято | Правка S Урока 33. |
| L — `UI.forEachToo34` | принято | — |
| M — META «34-dars. Har bir element bilan: forEach» / «Урок 34. С каждым элементом: forEach» / “Lesson 34. With each element: forEach” | принято | = `UI.next` Урока 33. |
| N — `UI.next` «Qidiruv: find» / «Поиск: find» / “Search: find” | принято | = META Урока 35 без номера. |
| O — `OUT.markAll`, названия карточек | принято | — |
| P — `noForEachOk34` | принято | Условие правдиво: результат верный, `.forEach(` в коде нет. |
| Q — `say` S4–S7 новые | принято | — |

Замечания раздела 2 `02` (п. 1–20) и таблица вводов приняты целиком.

## 2. Изменённая строка

`C.h2.say[0]` uz — «o'zining qavslarisiz» → «o'z qavslarisiz» (короче, звучит естественнее). Окончательно:
```
L3("«Har biriga shuni qil» deb qisqa aytib bo'lmaydimi? Men shunday so'z topdim: forEach. Massivda uchta ism bor, show funksiyasi bitta ismni konsolga chiqaradi. Oxirgi qatorda massiv nomi, nuqta, forEach, qavs ichida esa show — o'z qavslarisiz. Sizningcha, konsolga nima chiqadi?", <ru и en — без изменений из 02>)
```

## 3. Порядок причин

Как в `01` п. 3 с правками `02`:
- **S4 R1:** успех (по результату; не-`forEach` → `UI.forEachToo34`) → `empty` → `CYR_JS` → `dotTwice34` → `wholeFE` → запуск: ранняя SyntaxError `other`; TypeError: `caseFE` (`foreach` без учёта регистра) → `forWord` (только `for` в любом регистре) → `noMethod34`; → `firstOnly34` → `other`.
- **S4 R2:** успех → `empty` → `CYR_JS` → `wholeArg` → запуск: SyntaxError `other`; ReferenceError: `paramOut` (печатное имя `player`) → `caseFn34` → `noFn34`; TypeError: `strFn34` → `arrArg` → `called34` (общий текст) → `other`.
- **S4 R3:** успех (Elements; `remove`, `replaceWith`, `removeChild` + `okRemoveChild`, `document.querySelector(".spam").remove()`) → `empty` → `CYR_JS` → `whole34` → запуск: SyntaxError `other`; TypeError: `listCmd34` (у списка нет `remove`) → `caseRemove` → `nobody33` (null или undefined перед `remove`); ReferenceError: `noI34` → `bareRemove34` → `noBox34`; → `noParens34` → `cls34` → `firstOnly34` → `wrongOut34` → `other`.
- **S5, S6** — без изменений по `01`.
- **S7:** до запуска `emptyAll34` / `emptyFn34` / `emptyEach34` → `CYR_JS` / `cyrSel` → `noFunc34` (нет ни `function`, ни `=>`) → `noForEach34` (нет `foreach` ни в каком регистре); при запуске — по `01` п. 3 S7 с заменами: `caseFn7`, `paramOut7`, `listCmd7`, `noMethod7`, `nullSel34` (нейтральный); без ошибки — `insideFn34` → `emptyList34` → `noParens7` → `textArr7` → `sameText34` → `firstOnly7` → `cls7` → `wrongOut7` → `table34`; результат верный без `.forEach(` → `noForEachOk34`; скрытая — `byHand34` → `hidden33` → `other8`.

## 4. Ключи

### 4.1 Ссылкой
- Урок 33: `JE_UI.removed`, `JE_UI.notOnPage`, `caseRemove`, `nobody33`, `hidden33`, `okRemoveChild`.
- Урок 32: `JE_UI.appended`, `detached`. Урок 27: `clickSeries`, `UI.pickTable`, `UI.clickRow`, `dupBox`, `syntax8`, `name27`, `other8`. Урок 28: `hintLit`, `C.s8.hints[2]`, `C.e2.eyebrow`. Урок 14: `UI.paramKind`. Урок 13: `UI.calledN`.

### 4.2 Свои ключи Урока 34 — по `02` раздел 3.

### 4.5 Что затрагивает Урок 35 «Поиск: find» (n: 20, k: 1)

**Ученик знает к началу Урока 35:**
- `arr.forEach(имя)` и `список.forEach(имя)` с именованной функцией: вызов для каждого элемента по порядку, элемент — в первом параметре, имя параметра любое;
- функцию отдают по имени, без скобок; со скобками она вызывается сама, один раз, а метод получает `undefined`;
- метка «{n} marta chaqirildi», таблица «Chaqirishlar» (`UI.callTable`, `UI.callNo` «Nechanchi marta»), кадр «<имя> ichida» с параметром;
- у одного элемента из `querySelector` `forEach` нет;
- `forEach` ничего не отдаёт и не останавливается — идёт до конца.

**Не учили:** анонимную функцию и `=>` (засчитываются по результату, в голосе не звучат), второй параметр-индекс, `break`, `return` внутри функции для `forEach` как остановку (его нет), `map`, `filter`, `find`, `some`, `every`.

**Ключи Урока 34, которые годятся без изменений:** `strFn34`, `called34` (общий текст), `caseFn34`, `noFn34`, `arrArg` (если метод ждёт функцию), `nullSel34`, `UI.calledN`, `UI.callTable`, `UI.callNo`, `UI.paramKind`.
**Не годятся:** всё с forEach в тексте (`caseFE`, `forWord`, `noMethod34`, `noForEach34`, `noForEachOk34`, `UI.forEachToo34`, `insideFn34`), привязанное к спаму и карточкам (`listCmd*`, `cls34`, `wrongOut34`, `firstOnly*`, `textArr*`, `sameText34`, `byHand34`, `table34`, `empty*`).

**Мост дословно** (`C.e2.say.bridge`, `02` раздел 3) — последний вопрос:
- uz «Massivdan to'g'ridan-to'g'ri «menga mos keladiganini topib ber» deb so'rasa bo'ladimi?»
- ru «А можно ли прямо попросить массив: «найди мне тот, что подходит»?»
- en “Can we just ask the array: “find me the one that fits”?”

Концовка моста — «Keyingi dars aynan shu haqda!» / «Об этом — следующий урок!» / “That’s what the next lesson is about!”; концовка моста Урока 35 должна быть другой.

**Правки к черновику Урока 35** (`urok-35/01`, его «Поправки методиста» П1–П8 остаются в силе):
1. H2 `say[0]` (П1) — первая фраза совпадает с мостом дословно, менять не нужно. Вторая фраза «Bo'ladi — buning uchun find buyrug'i bor.» не повторяет «Men shunday so'z topdim: forEach.» — годится.
2. «Tekshiruv» (П4): столбец номера — `UI.callNo` «Nechanchi marta»; слово «chaqiruv» не использовать; метка у функции — `UI.calledN`.
3. «find, как и forEach, вызывает функцию для каждого» (П4) — у `find` правда не «для каждого», а до первого `true`. Фразу S1 строить так, чтобы «для каждого» не звучало как «для всех»: «find ham funksiyani elementlar uchun navbatma-navbat chaqiradi».
4. Имена RU/EN — по `OUT` (Маша / Ваня / Саша, Mia / Ben / Sam): в черновике 35 так и есть.

**Payload:** `store.j19Prog = { card, code }` — Урок 35 его не читает (П2 черновика 35).

## 5. Движок

Как `01` п. 5, с поправками: метка у заголовка — «{n} marta chaqirildi» (`UI.calledN`), не «N-marta»; таблица — `UI.callTable` / `UI.callNo`. Случаи для `test/cases.mjs` — `01` п. 5.8.

## 6. Сверки
- **H2 ↔ мост E2 Урока 33:** первая фраза `C.h2.say[0]` — вопрос моста дословно на трёх языках (`02` раздел 5 п. 1); вторая фраза не повторяет вторую фразу H2 Урока 33.
- **META ↔ `UI.next` Урока 33:** совпадает.
- **E2 ↔ Урок 35:** `UI.next` = META Урока 35 без номера; вопрос моста = первая фраза H2 Урока 35 (`urok-35/01` П1) — совпадает.

## 7. Для исполнителя
- Разборы ошибок полей проверить скриптом в node (30–60 вводов на поле, в том числе таблица вводов `02` раздела 2).
- Раскладка 360×640 — риски `02` раздела 2 (S1 `steps[2]`, S2 `riddle`, мост E2 ~55 слов, цель «Belgilash», кнопка «Hammasini belgilash», таблица до 5 строк).
- `lad.clear()` при новом раунде, `zwOdd` при повторе причины; после образца — `correct: false`.

Открытых вопросов нет.
