Агент: методист · Область: Урок 32 JS «Создаём элементы: createElement и append» (`lessons/javascript/18q1-sozdanie-elementov.jsx`, n: 18, часть k: 1), шаг 3 «В0» — подтверждение
Запуск: 07.12.2026 · Версия: подтверждение к `01-metodist.md` (v1) и `02-redaktor.md` (разделы 1–5, правки A–R)

**Прочитано** (ничего не менял, ничего не коммитил):
- `urok-32/02-redaktor.md` — целиком;
- `urok-31/03-metodist-podtverzhdenie.md` — п. 4.5, 5, 6.2, 7;
- свои `urok-32/01-metodist.md` и `urok-33/01-metodist.md`.

**Главенство текстов:** это подтверждение > `02` раздел 5 > раздел 4 > раздел 3 > `01`.

**Итог:** passed — сценарий подтверждён, исполнителю можно собирать. Есть уточнения к трём строкам редактора (п. 4.2) и правки к черновику Урока 33 (п. 4.5 (7)).

## 1. Правки редактора

### Раздел 4 (A–R)

**A — S5, нейтральные тексты: принимаю.**
- `caseCreate` «faqat E harfi katta» и `caseProp` «faqat C harfi katta» правдивы на любом регистре: в верном имени большая только эта буква.
- `valueLi`: у `li` в Chrome `value` правда есть (число), поэтому «value не меняет текст внутри элемента» верно и для Chrome, и для движка.
- `emptyLi`: «это свойство не поменяло текст внутри» проверяемо по странице.
- `caseAppend`: нейтральный текст правдив и на `AppendChild`.

**B — S1: принимаю.**
- Ярлык «Hodisalar» — `UI.formLbl` («anketa»), как в 30/03.
- `say[1]` «yuborildi»: отправка отменена `preventDefault`, «ketdi» было бы неправдой.
- Новый зачин `riddle`.
- Часть B про `say[0]` снята правкой R.

**C — S2: принимаю.**
- Одно «ya'ni» на `createElement`; `append` — «… degani» (оборот Урока 17).
- Формула «Nuqtadan oldin — qayerga qo'yamiz, qavs ichida — nimani qo'yamiz».
- «hech narsa o'zgarmadi»: в Elements весь документ, «ничего нет» было бы неправдой.
- Образ — фотоальбом: «отправить» в Уроках 30–31 — это отправка анкеты.

**D — S3: принимаю.**
- Разгадка «Band Xotirada qolib ketgan ekan!», без слова «belgi».
- Добавлены `twin.why` R2 и R3, подсказки раундов, `hint3` (текст Урока 29), `twinNo` — в `01` их не было.

**E — `JE_UI.moved` «qaytadan qo'yildi»: принимаю.** В S4 (запуск 2) пункт встаёт на то же место, «joyi o'zgardi» было бы неправдой.

**F — S4 RU «вместо Ани теперь Ваня»: принимаю** — без рода у превращения.

**G — `OUT`: принимаю.**
- RU: Аня / Ваня / Саша, Маша вместо Madina (`OUT.madina` Урока 28).
- EN: Amy / Ben / Sam, Mia.
- Скрытые имена: Lola / Timur / Nodira / Jasur и их пары.
- Тексты «Urinishlar», «Medal»; скрытая страница «Medal» — «Ishtirok · Bronza · Kumush».

**H — S8, пустота: принимаю.**
- До запуска только `emptyAll32` — оба поля пусты.
- Одно пустое поле — запуск и суд по странице: «Medal» и «Jamoa» честно решаются в одном поле.

**I — S8, ошибки: принимаю с уточнением.**
- `boxNotTag8` ловит и TDZ, когда имя стоит аргументом `createElement`.
- У «Urinishlar» при нажатии — `clickName` / `clickNull` Урока 27, при запуске — `name27` / `nullParent`.
- **Уточнение к `nullParent`.** Нейтральный текст всё ещё говорит «селектор ничего не нашёл». Поэтому он звучит, только если `null` в коробку положил вызов поиска (`querySelector`, `getElementById`) — это видно по трассе. Иначе — `other8` (при нажатии — `clickType`).

**J — `runNow8` вместо `runNow`: принимаю.** Текст S5 Урока 27 говорит о консоли и «имени без скобок» — здесь это неправда.

**K — S8, порядок и число: принимаю с уточнением условия `notLast`.**
- `notLast` срабатывает по журналу вставок: хотя бы одна вставка в список с карточки в момент вставки встала не в конец (`prepend`, `before`, `insertBefore`). Тогда и обратный порядок «Jamoa», и вставка в середину у «Medal» правдиво описываются словами «не в конце».
- RU-строку правлю (п. 4.2).
- `oneLoop` / `oneClick` — только если `createElement` выполнился ровно один раз (журнал), иначе `table32`.

**L — `docInside` «document obyektini»: принимаю.**

**M — S7, аффиксы к узбекскому слову: принимаю** («createElement buyrug'ida», «HTML tilidagidek», «append buyrug'ida»).

**N — цель «Jamoa» «names massividagi»: принимаю.**

**O — E1: принимаю.** Новый зачин `riddle`; конец моста — «Bu haqda keyingi darsda!», без повтора Урока 31.

**P — `wholeArr32`, `byHand32` по формуле Урока 17: принимаю.**

**Q — названия: принимаю.**
- META — «32-dars. Elementlar yaratamiz: createElement va append»;
- `UI.next` — «Elementlarni o'chiramiz: remove» / «Удаляем элементы: remove» / “Removing elements: remove”.

**R — S1 `say[0]` из 31/03 п. 6.2 дословно: принимаю** (п. 4.2).

### Раздел 1 (9 ответов): согласен со всеми
- «yangi element yaratadi»; «oxiriga qo'yadi» вместо «qo'shadi» — стыкуется с «sahifaga qo'yildi».
- «sahifada emas» — печатно; в речи — «hali sahifada yo'q», «faqat Xotirada».
- «band», «ro'yxat bandi», «nuqta».
- Формула п. 1.4.
- Реплика к перелёту не нужна — пауза не растёт.
- Мост без remove и без «o'chirish».

### Раздел 2 (24 места): согласен со всеми
- Пункты 1–19 — тексты и условия, неправдивые на части ввода. Внесены правками A–P.
- Пункты 20–24 — повторы зачинов (`riddle` S1, S3, E1, конец моста, «Endi navbat sizga!»). Внесены.
- Замечание о третьей ступени S5 R1 и R3 (образец показывает имя команды) принимаю как неизбежное, по M Урока 30: слот — одно слово, образец — целая другая строка с другой коробкой.

### Раздел 5 (сверка с 31/03): согласен со всеми 8 пунктами
- 5.1 = правка R.
- 5.3–5.5: Урок 32 не опирается ни на `length` текста, ни на проверку `if`; ключей Урока 31 не берёт; `table32` — свой.
- 5.8: строки «Rahmat» (`#msg`) на странице S1 **нет** (решение п. 2), `say[1]` правдив.

### «Не проверено» у редактора
- **Ошибки Chrome** (InvalidCharacterError, HierarchyRequestError, `"chat".append`, `li.value`, неизвестный элемент в `ul`) — проверить прогоном в Chrome при сборке движка (п. 5.12). Если текст ошибки Chrome отличается, меняется только ожидание в случаях. Тексты причин опираются на тип ошибки и на страницу, а не на дословное сообщение.
- **Как v4 turbo читает «createElement», «append», «textContent»** — на общем прослушивании, как в Уроках 13–31.

## 2. Что меняется в механике по сравнению с `01`
1. **S1:**
   - `say[0]` — вопрос моста Урока 31 дословно (R);
   - ярлык формы в «Hodisalar» — `UI.formLbl` «anketa»: печатно `submit · anketa → send`;
   - строки `#msg` на странице нет. «Память» и «Hisob» свёрнуты, как в `01`.
2. **S3** — у каждого раунда `hints[0..1]`; общий `hint3` (текст Урока 29); `twinNo`; `twin.why` у всех трёх близнецов.
3. **S5** — тексты причин нейтральные (A). Условия и порядок прежние.
4. **S8:**
   - `empty1` / `empty2` заменены одним `emptyAll32` (H);
   - `boxNotTag8` + TDZ (I);
   - ошибки при нажатии у «Urinishlar» — `clickName` / `clickNull` / `clickType`; `nullParent` — с условием по трассе (п. 1, I);
   - `runNow8` вместо `runNow` (J);
   - `notLast` — по журналу вставок, `oneLoop` / `oneClick` — по числу выполненных `createElement` (K).
5. **`JE_UI.moved`** — «qaytadan qo'yildi» (E).
6. **`OUT`** — имена и тексты на трёх языках (G). Список «Ishtirokchilar» в RU: «Маша · Коди», в EN: “Mia · Kodi”.
7. **E1** — новые `riddle` и конец моста (O).

## 3. Окончательный порядок причин

Общее:
- успех до причин;
- `v` — после trim, «;» в конце срезается, «умные» кавычки — как обычные;
- `CYR_JS`, `cyrTag` / `cyrSel`;
- «Cannot access … before initialization» вне названных случаев → `other` / `other8`.

### S1, S2, S4 — без ввода
S1 — любая отправка засчитывается. S2, S4 — показы.

### S3 — выбор мини-страницы
Реакция — по выбранной картинке (ключи `01`, тексты `02`). Промах → `no.<ключ>` и близнец; повтор той же картинки — `zwOdd`.

### S5 R1 — `document.¤("li")`
0. **Успех:** Madina · Kodi · Ali (новый `li`), ошибки нет.
1. `empty`.
2. `CYR_JS`.
3. Кавычка, `(`, `)`, `.`, `;` или пробел → `whole32`.
4. Без учёта регистра `createelement`, не ровно → `caseCreate`.
5. Ровно `querySelector` → `qsFound`.
6. `querySelectorAll`, `getElementById`, `getElementsByTagName`, `getElementsByClassName`, `getElementsByName` → `findNotMake`.
7. Ровно `createTextNode` → `textNode`.
8. Другой TypeError «… is not a function» → `noMethod32`.
9. `other`.

### S5 R2 — `li.¤ = "Vali";`
0. **Успех:** последний пункт — `OUT.vali`. Сюда входят `textContent`, `innerText`, `innerHTML`.
1. `empty`.
2. `CYR_JS`.
3. `=`, кавычка, `(`, `;`, `.` или пробел → `whole32b`.
4. Без учёта регистра `textcontent`, не ровно → `caseProp`.
5. Ровно `value` → `valueLi`.
6. `id`, `className`, `classList`, `title` → `attrNotText`.
7. Иначе пункт пуст → `emptyLi`.
8. `other`.

### S5 R3 — `list.¤(li);`
0. **Успех:** `OUT.sardor` последним, старые пункты на месте. Сюда входят `append` и `appendChild` (после второго — `okChild`).
1. `empty`.
2. `CYR_JS`.
3. `(`, `)`, `.`, кавычка, `;` или пробел → `whole32c`.
4. Ровно `prepend` → `top32`.
5. Ровно `before` → `before32`.
6. Ровно `after` → `after32`.
7. По странице пропали старые пункты (`replaceChildren`, `replaceWith`) → `lostItems`.
8. Без учёта регистра `append` / `appendchild`, не ровно → `caseAppend`.
9. Ровно `push` → `push32`.
10. Ровно `textContent` → `propCall32`.
11. TypeError «… arguments required» → `moreArgs32`.
12. Другой TypeError «… is not a function» → `noMethod32c`.
13. `other`.

### S6 — сборка (место × кусочек)
Места заполняются по порядку, тексты описывают итог при верных остальных.

| Место | Кусочек → ключ |
|---|---|
| 1 | `p` → `boxNotTag` · `"<p>"` → `angle` · `"chat"` → `tagChat` · другие → `p1` |
| 2 | `document` → `docAppend` · `p` → `selfAppend` · `btn` → `btnAppend` · `"chat"` → `strAppend` · другие → `p2` |
| 3 | `"<p>"`, `"chat"` → `strChild` · `chat` → `selfAppend2` · `btn` → `btnMove` · `document` → `docInside` · другие → `p3` |

Второй промах на месте → `hints[1]`, третий → `hints[2]`, четвёртый → `hintLit`. После сборки:
- запуск;
- видимая серия — 3 нажатия;
- скрытая — 5 нажатий;
- таблица.

### S7 — FixLine

| Раунд | Строка с поломкой | Верно | Неверные | Другие строки |
|---|---|---|---|---|
| R1 | 4 `li.append(list);` | `list.append(li);` | `li.append(li);` → `fixNo.self` · `document.append(li);` → `fixNo.doc` | 1–3 → `msgOk` |
| R2 | 2 `createElement("il")` | `createElement("li")` | `"ul"` → `fixNo.ul` · `"<li>"` → `fixNo.angle` | 1, 3 → `msgOk` · 4 → `msgOk4` |
| R3 | 3 `let li = …` до цикла | перенести в цикл перед строкой 5 | после цикла → `fixNo.after` · `querySelector("li")` → `fixNo.qs` | 5 → `msgOk5` · 6 → `msgOk6` · 1, 2, 4 → `msgOk` |

`why` — после верного исправления; третья ступень — `hint3Line` / `hint3` Урока 25.

### S8 — свой список

*До запуска:*
1. Оба поля пусты → `emptyAll32`.
2. `CYR_JS`; `cyrTag` — кириллица в кавычках `createElement(…)` или `querySelector(…)`.
3. Ни в одном поле нет `createElement` ни в каком регистре:
   - есть `innerHTML` → `innerHtml32`;
   - иначе → `noCreate`.

*При запуске и нажатиях:*

4. SyntaxError → `syntax8`.
5. ReferenceError:
   - неизвестное имя (или TDZ) стоит аргументом `createElement` → `boxNotTag8`;
   - иначе «is not defined»: при запуске → `name27`, при нажатии → `clickName`;
   - иначе → `other8`.
6. TypeError:
   - «Cannot read properties of null / undefined», а `null` в коробку положил вызов поиска (трасса): при запуске → `nullParent`, при нажатии → `clickNull`;
   - `createElement` в другом регистре «is not a function» → `caseCreate`;
   - `append` в другом регистре → `caseAppend`;
   - `.push is not a function` → `push32`;
   - при нажатии, иначе → `clickType`;
   - иначе → `other8`.
7. InvalidCharacterError → `angle8`.
8. HierarchyRequestError → `hier8`.
9. Другая ошибка → `other8`.

*После видимой проверки:*

10. «Urinishlar»: после запуска, до нажатий, список не пуст → `runNow8`.
11. Созданный элемент так и не попал на страницу, список с карточки прежний → `notAppended`.
12. Новые элементы не внутри списка с карточки → `wrongParent`.
13. Журнал вставок: вставка в список встала не в конец → `notLast`.
14. Тег новых не `li` → `wrongTag`.
15. Число:
    - «Jamoa»: один новый пункт с последним именем и `createElement` выполнен ровно один раз → `oneLoop`;
    - «Urinishlar»: после трёх нажатий один пункт и `createElement` выполнен один раз → `oneClick`;
    - иначе → `table32`.
16. Тексты:
    - все пустые → `emptyText`;
    - «Jamoa»: каждый — `String(names)` → `wholeArr32`;
    - «Urinishlar»: все «… 1», в ¤2 есть `let` → `resetInside` (Урок 27);
    - совпадают без учёта регистра и пробелов → `textNear`;
    - иначе → `table32`.
17. «Medal»: текст верен, нет класса `active` → `noClass32`.
18. Иначе → `table32`.

*Скрытая проверка:*

19. Видимая верна, скрытая нет:
    - «Jamoa»: тексты скрытой — прежние имена → `byHand32`;
    - иначе → `hidden32`.
20. `other8`.

### Почему тексты не врут
- **S5** — условия по строке поля и по странице после чистого запуска; `qsFound` описывает первый `li` этой страницы.
- **S6** — тексты места описывают итог с верными соседними кусочками; ошибки — типы Chrome (п. 5).
- **S7** — исходы раундов разные, каждый виден на странице или в Elements.
- **S8:**
  - `notAppended`, `notLast`, `oneLoop` / `oneClick` и `nullParent` — по журналу движка, который ученик видит в «Памяти», Elements и таблице;
  - `textNear` — только когда отличие действительно в регистре или пробелах;
  - `byHand32` — по признаку скрытой проверки.
- Ввод, тексты и код ученика не звучат, `sayHide` не нужен.

## 4. Ключи

### 4.1. Принимаются
Все ключи раздела 3 `02` с правками A–R и строками из п. 4.2.

### 4.2. Изменённые
```
C.s1.say[0] → L3("Kod har bir o'yinchi uchun sahifada yangi elementni o'zi yarata oladimi? O'tgan darsni shu savol bilan tugatgandik. Mana turnir sahifasi, endi unda ishtirokchilar ro'yxati bor. Yangi o'yinchi shu ro'yxatda paydo bo'lishi kerak. Ismingizni yozib, anketani yuboring!",
 'Может ли код сам создать на странице новый элемент для каждого игрока? Этим вопросом закончился прошлый урок. Вот страница турнира, теперь на ней есть список участников. Новый игрок должен появиться в этом списке. Напиши имя и отправь анкету!',
 'Can the code create a new element on the page for each player by itself? That’s the question the last lesson ended with. Here’s the tournament page, and now it has a list of players. A new player has to show up in that list. Type a name and send the form!')

C.s3.rounds[0].right → L3("Ro'yxat o'zgarmasligini payqadingiz!", 'Верно: список не изменился!', 'Right: the list didn’t change!')

C.s5.rounds[0].msgs.qsFound → L3("querySelector yangi narsa yaratmaydi, tayyorini topadi: u Madina bandini topdi, matnini almashtirdi va oxiriga ko'chirdi. Madina yo'qoldi. Yangi elementni boshqa buyruq yaratadi.",
 'querySelector не делает новое, а находит готовое: он нашёл пункт «Маша», переписал его текст и переставил в конец. Маша пропала. Новый элемент делает другая команда.',
 'querySelector doesn’t make anything new, it finds what’s already there: it found the Mia item, rewrote its text and moved it to the end. Mia is gone. A different command makes a new element.')

C.s6.msgs.docInside → L3("document obyektini element ichiga qo'yib bo'lmaydi — qizil xabar chiqadi.", 'document нельзя поставить внутрь элемента — будет красное.', 'You can’t put document inside an element, so there’ll be red.')

C.s7.rounds[0].hint2 → L3("append buyrug'ida nuqtadan oldin kim turibdi — yangi bandni kim qabul qilishi kerak?", 'Кто стоит перед точкой у append — и кто должен принимать новый пункт?', 'Who stands before the dot with append, and who should receive the new item?')

C.s7.rounds[1].why → L3("il degan teg yo'q — brauzer notanish element yaratdi, uning nuqtasi yo'q. createElement buyrug'ida teg nomi HTML tilidagidek aniq yoziladi: li.",
 'Тега il нет — браузер сделал непонятный элемент, и точки у него нет. Имя тега в createElement пишут точно, как в HTML: li.',
 'There’s no il tag, so the browser made an unknown element with no dot. The tag name in createElement is written exactly as in HTML: li.')

C.s8.msgs.notLast → L3("Yangi elementlar oxirida emas: kartochka bo'yicha ular ro'yxatning oxiriga qo'yiladi.",
 'Новые элементы встали не в конец, а по карточке их место — в конце списка.',
 'The new elements didn’t go at the end, but the card wants them at the end of the list.')

C.s8.msgs.noClass32 → L3("Band joyida, lekin oltin rangli bo'lmadi: unda active klassi yo'q. classList buyrug'ini eslang.", 'Пункт на месте, а золотым не стал: у него нет класса active. Вспомни classList.', 'The item is in place but didn’t turn golden: it has no active class. Remember classList.')
```
- Что изменено:
  - `say[0]` — правка R;
  - `right` RU — поправка самого редактора;
  - `docInside`, `hint2`, `why` R2, `noClass32` — uz по его же пометкам L / M (в разделе 3 остались прежние строки);
  - `qsFound` RU — имя в кавычках: «нашёл пункт Маша» читалось как сбой согласования;
  - `notLast` RU и EN — без обрыва «а по карточке — в конец».
- Новых ключей нет.

### 4.3. Не используются
- `empty1`, `empty2` (Урок 28), `runNow` (Урок 27, S5) — заменены `emptyAll32`, `runNow8`.
- Все ключи Урока 31 (31/03 п. 4.5 (5)), включая `table31`.
- `UI.sendTable`.

### 4.4. Ссылкой
- **Общие:** `empty`, `CYR_JS`.
- **Урок 23:** `OUT.title`.
- **Уроки 25–27:** `hint3Line` / `hint3` (S7); `syntax8`, `name27`, `clickName`, `clickNull`, `clickType`, `runNow8`, `resetInside`, `other8`; `UI.clickRow`, `UI.tryClick`, `UI.waiting`.
- **Урок 28:** `C.e1.eyebrow`, `C.s8.hints[2]`, `C.s6.hintLit`; `OUT.ali`, `OUT.madina`, `OUT.kodi`.
- **Урок 29:** `C.s2.hint3` (текст `C.s3.hint3`).
- **Урок 30:** `OUT.tourTitle`, `OUT.send`, `OUT.namePh`, `UI.formLbl`.
- **Уроки 23–30:** `UI.pickTable`, `UI.didWhat`, `UI.expected`, `UI.got`, `UI.unchecked`, `UI.nextLesson`, `UI.finish`, `UI.typedRow`, `UI.sendRow`, `UI.enterRow`.

### 4.5. Что затрагивает Урок 33 «Удаляем элементы: remove»

1. **Мост E1** (дословно из `02`):
   - uz «Endi sahifa o'zi o'sadi: yangi elementlar koddan paydo bo'ladi. Lekin o'yinchi turnirdan chiqib ketsa-chi? Yoki chatda ortiqcha xabar qolsa-chi? Elementni sahifadan qanday olib tashlaymiz? Bu haqda keyingi darsda!»
   - ru «Теперь страница растёт сама: новые элементы появляются из кода. А если игрок ушёл с турнира? Или в чате лишнее сообщение? Как убрать элемент со страницы? Об этом — в следующем уроке!»
   - en “Now the page grows by itself: new elements appear from code. But what if a player leaves the tournament? Or there’s an extra message in the chat? How do we take an element off the page? That’s for the next lesson!”

   H2 Урока 33 (`h2Guess`) начинается вопросом «Elementni sahifadan qanday olib tashlaymiz?» / «Как убрать элемент со страницы?» / “How do we take an element off the page?” дословно.
2. **Название** печатно — `UI.next`: «Elementlarni o'chiramiz: remove» / «Удаляем элементы: remove» / “Removing elements: remove”. META Урока 33 — с номером: «33-dars. …» / «Урок 33. …» / “Lesson 33. …”.
3. **Урок 33 может считать известным:**
   - `document.createElement("тег")`: новый элемент сначала только в «Памяти» — пунктирная коробка, печатно «sahifada emas», в речи «hali sahifada yo'q» / «faqat Xotirada»;
   - запись `textContent` / `classList` в новый элемент и до, и после `append`;
   - `родитель.append(элемент)` — внутрь, в самый конец; формула «Nuqtadan oldin — qayerga qo'yamiz, qavs ichida — nimani qo'yamiz»;
   - элемент, который уже стоит на странице, `append` переставляет, а не копирует (`JE_UI.moved` «qaytadan qo'yildi»);
   - один `createElement` — один элемент; много — в цикле или в функции-слушателе;
   - `appendChild` засчитывался по результату (`okChild`).
4. **Не учили:**
   - `remove`, `removeChild`;
   - `prepend`, `before`, `after`, `replaceChildren` — только как причины на вводе ученика;
   - `innerHTML` со строкой тегов — только причина `innerHtml32`;
   - `cloneNode`, `document.body`, `event.target`, анонимная функция.
5. **Подача:**
   - список «Ishtirokchilar» (uz Madina · Kodi; RU «Маша · Коди»; EN “Mia · Kodi”);
   - имена `OUT.vali` (Ваня / Ben), `OUT.sardor` (Саша / Sam), `OUT.hidden4`;
   - чат «Kodi chat»;
   - `JE_UI.detached` / `appended` / `moved`, перелёт в показах, `UI.runRow`.
6. **Ключи ссылкой.**
   - **Годятся** (с их условиями):
     - `notAppended`, `wrongParent`, `wrongTag`, `emptyText`, `textNear`;
     - `notLast` — по журналу вставок;
     - `nullParent` — с условием по трассе (п. 1, I);
     - `boxNotTag8`, `caseCreate`, `caseAppend`, `angle8`, `hier8`, `push32`, `okChild`.
   - **Не годятся** (привязаны к раунду, странице или карточке Урока 32):
     - реакции S3, кусочки S6, `fixNo` и `why` S7;
     - `whole32` / `whole32b` / `whole32c`;
     - `qsFound`, `top32`, `before32`, `after32`, `lostItems` (называют «Маша» / «Саша»);
     - `oneLoop`, `oneClick`, `wholeArr32`, `byHand32`, `noClass32`, `emptyAll32` (говорит о «строках, которые находят список и делают новый пункт»), `noCreate`, `innerHtml32` (говорят «в этом уроке новый элемент делают через createElement»), `table32`, `hidden32`.
7. **Сверка черновика `urok-33/01` с окончательным мостом и текстами Урока 32 — что поправить в `urok-33/01`** (до текстов его редактора):
   1. **H2 `say[0]`** — первая фраза уже совпадает с вопросом моста на трёх языках, вторая («O'tgan darsni shu savol bilan tugatgandik») годится. В RU и EN имена Vali / Sardor / Madina — по `OUT` Урока 32: «Ваня», «Саша», «Маша»; “Ben”, “Sam”, “Mia”. Это касается всех реплик 33, где имена звучат: H2, S1, S2, S6.
   2. **H2 `say[0]` uz «Men xuddi append'dagidek qildim»** — аффикс к коду (правило M). Заменить на «append buyrug'idagidek».
   3. **«belgi» про пометку не брать** (D): S2 `steps[0]` uz «"sahifada emas" belgisi bilan turibdi» → «yonida «sahifada emas» deb yozib qo'yilgan»; в речи — «endi sahifada yo'q».
   4. **META Урока 33** — «33-dars. Elementlarni o'chiramiz: remove» (= `UI.next` Урока 32), а не «Elementlarni o'chirish».
   5. **E2 `riddle` «Esingizdami, men … degandim?»** — зачин Уроков 13, 15 (замечание 22 редактора 32). Нужен новый.
   6. **Конец моста E2 «Buni keyingi darsda bilib olamiz!»** — повтор Урока 31 (замечание 23). Нужна своя концовка, не «Bu haqda keyingi darsda!» (она уже у Урока 32).
   7. **Формула 33 «nuqtadan oldin kim tursa, o'sha ketadi»** стыкуется с формулой 32. Разгадка S1 R1 может прямо сопоставить обе («append'da nuqtadan oldin — qayerga qo'yamiz; remove'da — kim ketadi») — решит редактор 33.
   8. **Раздел 6 черновика 33, п. 1–5:**
      - п. 1 — мост сверен, правок нет, кроме имён;
      - п. 2 — вид элемента вне страницы подтверждён;
      - п. 3 — формула подтверждена;
      - п. 4 — `caseAppend` теперь с нейтральным текстом, годится; `listGone` — свой ключ 33, ссылки на 32 нет — убрать из «ключей ссылкой»;
      - п. 5 — без изменений.
   9. **`nullParent`** в 33 — только с условием по трассе (п. 1, I).
   10. **`JE_UI.moved`** — «qaytadan qo'yildi». В 33 S2 (запуск 1) убранный элемент возвращается `append` уже вне страницы, поэтому там `JE_UI.appended`, а не `moved`.
8. **Payload:** `store.j18Prog = { card, code }` — только при успехе S8. Урок 33 может его читать (например, в E2), но не обязан.

## 5. Что нужно движку сверх слоя Уроков 23–31
По `01` п. 5, с дополнениями:
1. **`document.createElement`:**
   - строчные буквы;
   - HTMLUnknownElement — `inline`;
   - InvalidCharacterError на `<…>`, `""` и пробел;
   - без аргумента — TypeError.
2. **Элемент вне документа** — полный объект, признак «на странице».
3. **Вставка:**
   - `append(...)` — строки и `String(не-узла)`;
   - перенос элемента со старого места;
   - `appendChild`, `prepend`, `before`, `after`, `replaceChildren`, `replaceWith`, `insertBefore` / `insertAdjacentElement` (2 аргумента);
   - HierarchyRequestError в трёх видах;
   - `createTextNode`, текстовые узлы в Elements.
4. **«Память»:**
   - пунктир + `JE_UI.detached` («sahifada emas»), сплошная рамка после `append`;
   - новая коробка `let` на каждом круге;
   - большой вложенный элемент — «…».
5. **Elements:** `is-new` / `is-old`, перенос, исчезновение списка (S7 R1).
6. **«Hisob»:** `createElement(…) → <тег></тег>` + `detached`; `.append(…)` + `JE_UI.appended` / `JE_UI.moved` («qaytadan qo'yildi»).
7. **Перелёт** в показах (S2, S4), 400–600 мс; в заданиях — `is-ch`.
8. **Автопереключение DevTools:** изменились дети → Elements.
9. **Журналы для проверок S8** (новое к `01`, правки I и K):
   - **журнал вставок** в каждый элемент: кто вставлен, на какое место, было ли место последним в момент вставки;
   - **счётчик выполненных `createElement`** за проверку (по вызовам, а не по строкам кода);
   - **происхождение `null`:** коробка получила `null` из вызова поиска (`querySelector`, `getElementById`, …);
   - снимок детей цели после запуска и каждого нажатия; список созданных элементов с признаком «на странице».
10. **`HTMLLIElement.value`** — числом, как в Chrome, или expando с записью отличия в случаях: текст пункта пуст в обоих вариантах.
11. **Строки:** `UI.runRow`, `JE_UI.detached`, `JE_UI.appended`, `JE_UI.moved`; `UI.formLbl` «anketa» (30/03).
12. **Прогон в Chrome перед случаями** (отметка редактора «не проверено»):
    - тексты InvalidCharacterError и трёх HierarchyRequestError;
    - `"chat".append is not a function`;
    - `li.value = "Vali"` → атрибут `value="0"`;
    - `<il>` в `ul` — строкой без маркера;
    - `appendChild("x")` и `insertBefore(li)` — тексты TypeError.

    Расхождение меняет ожидания случаев, а не тексты причин.
13. **Случаи для `test/cases.mjs`** — список `01` п. 5.12, плюс:
    - `prepend` в пустой список в цикле — обратный порядок; журнал вставок отмечает «не в конец»;
    - `before(kumush)` у «Medal» — новый пункт в середине;
    - `createElement` в ¤1 у «Jamoa» — счётчик 1, один пункт «Sardor»;
    - три `createElement` без `append` у одного из них — один элемент «не на странице»;
    - `let list = document.querySelector("#tem")` + `list.append(li)` — TypeError, `null` из поиска (`nullParent`);
    - `let li = document.createElement(li)` — ReferenceError TDZ (`boxNotTag8`);
    - `append(null)` — текстовый узел «null» (нужно Уроку 33).

**Экраны** — по `01` п. 5 без изменений:
- живой код S1 с настоящей отправкой;
- RunShow с перелётом (S2) и `LoopCode` (S4);
- Predict с мини-страницами и близнецами (S3);
- GapTask с таблицей из одной строки (S5);
- `BuildTokens` с серией (S6);
- FixLine с переносом (S7 R3);
- OwnFn с двумя полями, сменой страницы, чек-листом и `store.j18Prog` (S8);
- E1 с `finalKeys`.

## 6. Сверки

### 6.1. S1 ↔ мост E2 Урока 31 (31/03 п. 4.5 (1), п. 6.2)
- **Сходится дословно на трёх языках:** `say[0]` начинается вопросом моста — «Kod har bir o'yinchi uchun sahifada yangi elementni o'zi yarata oladimi?» / «Может ли код сам создать на странице новый элемент для каждого игрока?» / “Can the code create a new element on the page for each player by itself?”.
- **«Сто пустых мест заранее»** отвечает `say[1]` («index.html faylida faqat ikkita band bor, ro'yxat esa o'z-o'zidan o'smaydi») и S4 `steps[1]` («Ism yuzta bo'lsa ham, kod o'sha-o'sha»).
- **«Список игроков нигде не виден»** отвечает «Mana turnir sahifasi, endi unda ishtirokchilar ro'yxati bor».
- **Известное из Урока 31:** `submit` и `preventDefault` — без нового объяснения. `length` текста и проверка `if` не используются.
- **`UI.next` Урока 31** = META Урока 32 без номера.

### 6.2. E1 ↔ Урок 33
- В голосе моста нет номера урока, слова remove и «o'chirish».
- Оба вопроса моста (ушёл игрок; лишнее сообщение в чате) годятся для H2 Урока 33. Черновик 33 берёт первый (Vali ушёл) — сходится.
- `UI.next` = название Урока 33 в `_course.js` («Удаляем элементы: remove»).
- Что Урок 33 берёт и что поправить в его черновике — п. 4.5 (3)–(7).

## 7. Итог для исполнителя
- **Экраны:** S1–S8, E1 — 9 экранов. Тексты — `02` раздел 3 с заменами п. 4.2; условия — п. 2–3.
- **Payload:**
  - `solved` (сам / с помощью / не сделал) по S3, S5, S6, S7, S8;
  - `hook-send32` (S1, не оценка);
  - `riddleAnswer`, `twinMisses` (S3);
  - `usedChild` (S5);
  - `hiddenFail` (S8);
  - `ownCreate` { `card`, `code` — текстом };
  - `artifact: { type: 'js-create-element', code }`;
  - `store.j18Prog = { card, code }` — только при успехе S8;
  - напечатанное в поле S1 — ни в журнал, ни в payload, ни в голос.
- **Проверить по всему уроку:**
  - «ya'ni» — один раз, S2 `steps[0]` (`createElement`); `append` — «… degani»;
  - «xato» в речи нет; «javob» / «ответ» / “answer” — ни в одной строке;
  - в речи «anketa», «forma» — нигде; ярлык «Hodisalar» — `UI.formLbl`;
  - «band», «ro'yxat bandi», «nuqta»; «quti» — только про переменные;
  - аффикс не клеится к коду: «createElement buyrug'ida», «append buyrug'ida», «document obyektini», «names massividagi», «classList buyrug'ini», «HTML tilidagidek»;
  - «oldin», а не «avval»;
  - RU на «ты», без рода ученика; род — только у Коди и у персонажей («Аня появилась»);
  - номера урока в речи нет;
  - символов `+ = < > / { } ( ) ;` и квадратных скобок в звучащих строках нет (`goal`, `cardGoal`, `E1.roles`, `UI.*`, `JE_UI.*` — печатные);
  - тексты страниц и строк в коде — из `OUT` своего языка, `id` и `class` — английские;
  - третья ступень — другая коробка, тег или карточка, не ответ.
- **Раунды:** `lad.clear()` при новом раунде, `zwOdd`.
- **Раскладка 360×640** — по `01` п. 5 и рискам `02`:
  - `qsFound` (~30 слов uz), `riddle` S1 (~50 слов), `oneLoop` — проверить, что помещаются в панель;
  - цель «Urinishlar» в uz — три строки;
  - плашки E1 `text` и `one` в RU — по две строки;
  - окно страницы держит высоту и доезжает до нового пункта (до 6 пунктов);
  - S6 — 8 строк кода и 7 кусочков в две строки.
- **Клавиатура:**
  - S5 (одно поле) и S8 (два поля) — видны поле и кнопка проверки, «Память», DevTools, чек-лист и карточки прячутся;
  - S1 — над клавиатурой поле и кнопка, после отправки поле теряет фокус.
- **CSS урока** — после CSS Урока 31, последним — `../js1/jfix.css`.
- **Движок:** журналы п. 5.9 нужны до сборки S8. Прогон ошибок в Chrome (п. 5.12) — до записи случаев.

### Дополнение (сверка с Уроком 33, правка S редактора 33/02 п. 5.10)
Принято: в узбекских строках Урока 32 «active klassi» → «active nomli class», «klass» → «class», как во всём Уроке 33. RU и EN не меняются.

C.s8.msgs.noClass32 → «Band joyida, lekin oltin rangli bo'lmadi: unda active nomli class yo'q. classList buyrug'ini eslang.»
C.s3.rounds[0].twin.why → «active nomli class ham elementni sahifaga qo'ymaydi: append bo'lmasa, xabar Xotirada qoladi.»
C.s8.cardGoal[2] → «Kerak: #medals oxirida yangi band — «Oltin», oltin rangli (active nomli class)»
C.s3.rounds[2].twin.why → «p qutisida o'sha element turibdi: class sahifadagi xabarning o'ziga qo'shildi.»

После замены — пересобрать Урок 32.

Открытых вопросов нет.
