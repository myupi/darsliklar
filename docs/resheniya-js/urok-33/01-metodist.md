Агент: методист · Область: Урок 33 JS «Удаляем элементы: remove» (`lessons/javascript/18q2-sozdanie-elementov.jsx`, в `_course.js` n: 18, часть k: 2, тема «remove()»), черновик
Запуск: 07.12.2026 · Версия: черновик v1, до текстов редактора

**На что опирается черновик:**
- **Свой черновик `urok-32/01`** (часть 1, не подтверждён):
  - `createElement`, `textContent`, `append`;
  - «перед точкой — куда ставим, в скобках — что ставим»;
  - пунктирная коробка и `JE_UI.detached` («sahifada emas»);
  - перестановка, `JE_UI.moved`;
  - мост E1 (намётка), `store.j18Prog`;
  - ключи `caseAppend`, `hier8`, `notLast`, `table32`, `wholeArr32`.
- **Окончательные решения:**
  - `urok-30/03` п. 5 — форма, «Hodisalar», таблица `UI.pickTable`;
  - `urok-29/03` — общий компонент таблицы; тексты причин держатся на поведении, одинаковом на любом устройстве;
  - `urok-28/03` — `value`, серия ввода `type`;
  - `urok-27/03`:
    - события, `clickSeries`, кадр «<имя> ichida»;
    - ключи `runNow`, `clickType`, `name27`, `syntax8`, `other8`;
  - `urok-26/03` — `classList.add` / `remove`, `.hidden` (`display: none`), `.active`; Elements показывает, что спрятанный элемент на месте;
  - `urok-25/03` — `textContent`; `innerHTML` разбирает теги; `index.html` от записи не меняется;
  - `urok-24/03` п. 5 — NodeList, перебор найденного, `runSet`, сброс;
  - `urok-23/03` п. 4.3 — слой DOM, `null`;
  - Урок 17 — `length - 1`; Урок 13 — имя без скобок — не вызов; Урок 10 — `assign`.

Ничего не менял.

**Номера уроков** — сквозные:
- Урок 13 — функции;
- Урок 17 — последний элемент;
- Уроки 23–26 — DOM;
- Урок 27 — клик;
- Урок 28 — `value`;
- Урок 32 — «Создаём элементы: createElement и append» (часть 1 этого урока);
- **Урок 33** — этот (часть 2, начинается с H2 `h2Guess`);
- Урок 34 — «forEach».

**Языки и устройства:**
- uz/ru/en; в приоритете телефон 360×640, затем телефон с открытой клавиатурой.
- Поле кода — в S4 и S7, поле на странице — в S7, карточка «Chiqish».

**Итог:** passed — черновик готов, нужны тексты редактора.

## 1. Паспорт

**Что ученик уже знает:**
- **Урок 32:**
  - новый элемент сначала только в «Памяти»;
  - `append` ставит внутрь, в конец, а уже стоящий элемент переставляет;
  - коробка хранит сам элемент;
  - один `createElement` — один элемент;
- **DOM (Уроки 23–26):**
  - `querySelector` с `#id`, тегом, `.class`; `null`;
  - `querySelectorAll` — список найденных, `length`, перебор циклом;
  - `classList.remove("класс")`, `.hidden`;
- **события и ввод (Уроки 27–28):**
  - `addEventListener("click", имя)`;
  - коробка до функции живёт между нажатиями;
  - строка вне функции выполняется один раз, при запуске (урок 28: `value`, прочитанный при запуске);
  - `value` поля;
- **условия и массивы:** `if`, `===`, индекс с нуля, `length - 1`.

**Чего ещё не знает, здесь не учим:**
- **`event.target` и анонимная функция** — не вводятся (п. 7). Поэтому кнопки «убрать» у каждого пункта нет. Удаление по нажатию — через кнопки страницы:
  - «убрать последнего»;
  - «убрать по имени из поля»;
  - «отменить».
- **`removeChild`** — засчитывается по результату. Одна фраза `okRemoveChild` — только если ученик написал его сам.
- **`innerHTML = ""` / `textContent = ""`** — одна фраза-причина в S7, если ученик стёр так вместо `remove`.
- **`replaceChildren`, `firstElementChild`, `children`, `closest`** — не учим. Движок честный.
- **`forEach`** — Урок 34.

**Цели — после урока ученик сможет:**
1. Убрать элемент со страницы: `vali.remove();`. Объясняет:
   - скобки пустые — уходит тот, кто перед точкой;
   - `list.remove()` уберёт весь список, сколько ни пиши в скобках.
2. Отличить `remove()` от `classList.remove(...)` и от класса `hidden`:
   - `classList.remove` убирает только класс, элемент остаётся;
   - `hidden` прячет, но в Elements элемент на месте;
   - `remove` убирает элемент и из Elements.
3. Объяснить, что после `remove` коробка помнит элемент: его текст читается, и `append` возвращает его на страницу. `index.html` не меняется, новый запуск возвращает всё.
4. Убирать по нажатию:
   - найти и убрать в одной строке: `document.querySelector("#sardor").remove()`;
   - убрать последний: `items[items.length - 1].remove()`;
   - список найденных собирать **внутри** функции — при каждом нажатии свежий.
5. Найти и починить:
   - `list.remove(vali)` — пропал весь список;
   - `querySelectorAll` вне функции — второе нажатие молчит;
   - `vali.remove` без скобок — ничего не происходит.

**Затруднения → где в уроке:**
- **«remove — как append: список, убери пункт» → «remove убирает только всё сразу»** (загадка) → H2 → разгадка в S1 R1 (+ близнец) → S4 R1–R2 → S6 R1 → E2.
- **`classList.remove` вместо `remove`; `hidden` вместо `remove`** → S1 R2 (+ близнец: `hidden` снят — пункт появился) → S2, запуск 2 → S4 R1 `whole33`.
- **«remove уничтожает навсегда»** → S1 R3 → S2, запуск 1 → S7 «Bekor qilish».
- **Список найденных при запуске, а не при нажатии** → S3, запуск 2 → S5 (функция целиком) → S6 R2.
- **Номер последнего** (`length` без `- 1`, число руками, `0`) → S3 → S4 R3.
- **Селектор без `#`, первый найденный** → S4 R2 `noHash`, `firstLi`.
- **У списка найденных нет `remove`** → S5 `wholeList`, `zeroOnly` → S7 `wholeList33`.
- **`remove` без скобок** → S6 R3.

**Ситуация и роль:**
- Мост Урока 32: игрок ушёл с турнира, в чате лишнее сообщение — как убрать элемент со страницы?
- Список участников турнира «Kodi Run» должен не только расти, но и уменьшаться:
  - Vali вышел, кто-то сдался последним;
  - спам в чате;
  - задачу можно отметить сделанной — и вернуть.
- Ученик — программист игры:
  - разбирается, куда пропал весь список;
  - убирает по одному;
  - делает кнопки «убрать последнего» и «очистить»;
  - чинит три кнопки;
  - собирает свою по карточке.
- Коди уверен:
  - сначала: «remove — как append: список, убери пункт Vali»;
  - увидев, что пропал весь список, — «remove по одному не умеет, убирает только всё сразу».

**Финал (payload):**
- своя программа S7 — карточка и код (текстом, в голос не идёт);
- что ученик напечатал в поле «Chiqish», нигде не сохраняется;
- по каждому заданию — сам / с помощью / не сделал.

## 2. Дуга (9 экранов)

| Экран | Тип | Что |
|---|---|---|
| H2 | HOOK | угадай, что станет со страницей после `list.remove(vali)` (`h2Guess`); пропал весь список; загадка — «remove убирает только всё сразу?» |
| S1 | повторение | «Что станет со страницей / что выведет консоль?» — 3 раунда + близнецы; разгадка в R1 |
| S2 | показ | убрали — не уничтожили: коробка помнит, `append` возвращает; `hidden` против `remove`; новый запуск возвращает всё (2 запуска) |
| S3 | показ | кнопка «Oxirgisini chiqarish»: свежий список внутри функции против списка при запуске (2 запуска, курсор) |
| S4 | сам | Fill, 3 раунда: команда `remove`, селектор в `querySelector(...).remove()`, номер последнего |
| S5 | закрепление | «Tozalash»: собери функцию очистки (сборка, 2 места, скрытая страница) |
| S6 | перенос | найди и почини (FixLine, 3 раунда: пропал весь список; второе нажатие молчит; ничего не происходит) |
| S7 | самостоятельно | своя кнопка по карточке («Chiqish» / «Bekor qilish» / «Spam»), без образца, видимые условия «готово», скрытая проверка |
| E2 | итог | «Keyingi dars: <Урок 34 «forEach»>» |

- **Тройки:**
  - «кто перед точкой — тот уходит»: H2 → S1 R1 → S4 R1–R2 → S6 R1, перенос — S7;
  - «`remove` ≠ `classList.remove` ≠ `hidden`»: S1 R2 → S2, запуск 2 → S4 R1;
  - «коробка помнит»: S1 R3 → S2, запуск 1, перенос — S7 «Bekor qilish»;
  - «свежий список при нажатии»: S3 → S4 R3 → S5 → S6 R2, перенос — S7 «Chiqish».
- **Типы заданий:** угадайка (H2) → выбор мини-страницы и мини-консоли (S1) → Fill (S4) → сборка (S5) → Debug & Fix (S6) → своя работа (S7). Соседние задания одного типа не повторяются.
- **Разгадка** — в S1 R1, на втором экране из девяти. Догадка Коди родилась из того, что ученик сам видел в H2, а S1 R1 сразу проверяет её прямым опытом. Ждать до третьего экрана незачем: S2–S3 строятся на правильной модели.

## 3. Карточки экранов

### Общее для всех экранов

**Раскладка** — как в Уроке 32:
- вкладки `index.html` · `style.css` · `script.js`;
- окно Chrome;
- DevTools: Elements · Konsol · Hodisalar (Hodisalar — на экранах с событиями: S3, S4 R3, S5, S6 R2, S7);
- «Память»;
- «Hisob».

**Страницы** (uz). Тексты — из `OUT`, `id` и `class` — английские во всех языках. Каждая страница — вариант `runSet`, сбрасывается при входе и при запуске.
- «Ishtirokchilar» (H2, S1, S2, S4 R1–R2, S6 R1, R3):
  ```
  <h1>Kodi Run turniri</h1>
  <ul id="players">
    <li id="madina">Madina</li>
    <li id="vali">Vali</li>
    <li id="sardor">Sardor</li>
  </ul>
  ```
  В S1 R2 у Vali — `class="active"` (золотой); у близнеца R2 есть ещё `<li id="lola" class="hidden">Lola</li>`.
- «Chiqish tugmasi» (S3, S4 R3, S6 R2) — тот же список без `id` у пунктов и `<button id="out">Oxirgisini chiqarish</button>` под ним.
- «Tozalash» (S5) и страницы карточек S7 — в их карточках.

**`style.css`** — меню Урока 26 (`.active`, `.hidden`).

**Новое на экране:**
- **`remove`:**
  - пункт на странице гаснет и схлопывается (`is-old`, 400 мс);
  - в Elements строка зачёркнута (`is-old`), затем исчезает;
  - коробка элемента в «Памяти» снова **пунктирная** с `JE_UI.detached` (вид Урока 32). Коробки вложенных элементов — тоже (в H2 `vali` внутри ушедшего списка).
- **`remove` у элемента, которого нет на странице** — ничего не меняется. «Hisob» — `JE_UI.notOnPage`.
- **«Hisob»:**
  - `li#vali.remove()` + `JE_UI.removed` («sahifadan olindi» / «убран со страницы» / “taken off the page”);
  - при пустом действии — `li#sardor.remove()` + `JE_UI.notOnPage` («sahifada emas edi — hech narsa o'zgarmadi» / «его и так не было на странице — ничего не изменилось» / “it wasn’t on the page — nothing changed”);
  - имя без скобок — `vali.remove` + `JE_UI.notCalled` (Урок 13 «chaqirilmadi»).
- **Автопереключение DevTools:** изменились дети элемента → Elements (правило Урока 32).

**Кто действует:**
- **H2, S2, S3** — строки идут сами; в S3 курсор нажимает кнопку страницы.
- **Задания с кнопкой** — серия нажатий (`clickSeries`), в S7 «Chiqish» — ещё ввод (`type`, `erase` Урока 28). Затем таблица `UI.pickTable`: в «получилось» — пункты списка по порядку.
- **Задания без событий** — запуск, при неудаче — таблица из одной строки `UI.runRow` (Урок 32).
- **После проверок с событиями** страница живая (`UI.tryClick`).

**Голос:**
- символов нет; `remove`, `classList`, `hidden`, `append`, `length` — как написаны;
- «длина минус один» — словами;
- «со скобками / без скобок» — слова Урока 13;
- напечатанное учеником не звучит.

**Сброс:** каждый запуск и вход на экран начинаются с файла.

**Раунды:** `lad.clear()`, `zwOdd`.

**Поля:**
- «успех до причин»; успех — по странице после запуска (и серии);
- `v` — после trim, «;» в конце срезается, «умные» кавычки — как обычные;
- `CYR_JS`, `cyrSel`;
- «Cannot access … before initialization» и другие ошибки выполнения вне названных случаев → `other` / `other8`.

### H2 · HOOK «Куда делся список?» (`h2Guess({ trace: true, calc: true, name: 'H2', key: 'h2' })`; варианты — мини-страницы)

**Код:**
```
let list = document.querySelector("#players");
let vali = document.querySelector("#vali");
list.remove(vali);
```

| № | Мини-страница | Ключ |
|---|---|---|
| 0 | Madina · Sardor | `one` |
| 1 | только заголовок, списка нет | **верный, a = 1** |
| 2 | красная строка | `error` |
| 3 | Madina · Vali · Sardor | `silent` |

**Ход:**
1. `say[0]`, выбор.
2. `right` или `wrong`.
3. Запуск по строкам:
   - на строке 3 весь список гаснет, в Elements `ul` зачёркнут и исчезает;
   - коробки `list` и `vali` становятся пунктирными;
   - «Hisob» `ul#players.remove()` + `JE_UI.removed`.
4. `say[1]`, `askDone`.

**Реплики:**
- `say[0]` (первая фраза — вопрос моста Урока 32):
  - uz «Elementni sahifadan qanday olib tashlaymiz? Shu savol bilan o'tgan darsni tugatgandik. Vali turnirdan chiqdi. Men xuddi append'dagidek qildim: ro'yxat, Vali'ni olib tashla. Sahifa qanday bo'ladi? Topib ko'ring!»
  - ru «Как убрать элемент со страницы? Этим вопросом закончился прошлый урок. Vali вышел из турнира. Я сделал как с append: список, убери Vali. Какой станет страница? Угадай!»
  - en “How do we take an element off the page? That’s the question we ended the last lesson with. Vali left the tournament. I did it like append: list, remove Vali. What will the page look like? Take a guess!”
- `right`: «Верно: пропал весь список.»
- `wrong`: «Пропал не Vali — пропал весь список.»
- `say[1]` — неверная догадка Коди:
  - uz «Butun ro'yxat yo'qoldi! Ko'rinishidan, remove bittalab olib tashlay olmaydi — faqat hammasini birdan. Mayli: ro'yxatni olib tashlayman, qolganlarni esa append bilan qaytadan qo'shaman. Mantiqan to'g'ri!»
  - ru «Пропал весь список! Видно, remove по одному не умеет — убирает только всё сразу. Ладно: уберу список, а остальных добавлю заново через append. Логично!»
  - en “The whole list is gone! Looks like remove can’t do them one at a time — only everything at once. Fine: I’ll remove the list and add the rest back with append. Makes sense!”
- `askDone` (печатно): «Topishmoq: remove faqat hammasini birdan olib tashlaydimi?» / «Загадка: remove убирает только всё сразу — по одному нельзя?» / “Riddle: does remove only take everything at once — never one by one?”

**Почему тексты не врут:**
- `Element.remove()` в Chrome не смотрит на аргументы: `list.remove(vali)` убирает сам список, ошибки нет;
- `right` / `wrong` — по выбору; `say[1]` правдив при любом выборе.

**Журнал:** `hook-guess` (ответ, совпал ли).

### S1 · PREDICT «Что уйдёт?» (выбор мини-страницы / мини-консоли + `useTwins`; разгадка в R1)

**Что видно:** код раунда, четыре мини-картинки, `ask`: «Выбери, что получится». После выбора — запуск, затем реакция.

**R1 — у самого пункта** (разгадка):
```
let vali = document.querySelector("#vali");
vali.remove();
```

| № | Мини-страница | Ключ |
|---|---|---|
| 0 | только заголовок | `allGone` |
| 1 | Madina · Sardor | **верный** |
| 2 | красная строка | `error` |
| 3 | Madina · Vali · Sardor | `none` |

- `no.allGone`: «Перед точкой — Vali, а не список: уходит он один.»
- `no.error`: «Красного нет: пустые скобки — это нормально.»
- `no.none`: «Команда со скобками выполнилась — Vali ушёл.»
- `riddle` (при любом выборе):
  - uz «Mana qayerda adashganman! remove'ga qavs ichida hech narsa kerak emas: nuqtadan oldin kim tursa, o'sha ketadi. Men ro'yxatning o'zini yozgandim — ro'yxat ketdi. Vali'ning o'zini yozsak — faqat Vali ketadi.»
  - ru «Вот где я ошибся! remove в скобках ничего не нужно: уходит тот, кто перед точкой. Я написал перед точкой список — и ушёл список. Пишем самого Vali — уходит только Vali.»
  - en “So that’s where I went wrong! remove needs nothing in the brackets: whoever stands before the dot is the one who goes. I put the list before the dot, so the list went. Put Vali himself there, and only Vali goes.”
- **Близнец:** `let sardor = document.querySelector("#sardor"); sardor.remove();` → Madina · Vali (**верный**) · только заголовок · красное · без изменений. `twin.why`: «Перед точкой Sardor — уходит Sardor.»

**R2 — `classList.remove`** (у Vali `class="active"`):
```
let vali = document.querySelector("#vali");
vali.classList.remove("active");
```

| № | Мини-страница | Ключ |
|---|---|---|
| 0 | Madina · Sardor | `gone` |
| 1 | Madina · Vali (не золотой) · Sardor | **верный** |
| 2 | только заголовок | `allGone2` |
| 3 | красная строка | `error` |

- `no.gone`: «classList.remove убирает только класс. Сам пункт остаётся.»
- `no.allGone2`: «Список никто не трогал — меняется только класс у Vali.»
- `no.error`: «Красного нет: класс active у Vali был, его и сняли.»
- `why`: «classList.remove снимает одежду — класс. А remove у самого элемента убирает элемент целиком.»
- **Близнец:** `let lola = document.querySelector("#lola"); lola.classList.remove("hidden");` → Lola **появилась** (**верный**) · Lola убрана · без изменений · красное. `twin.why`: «Сняли класс hidden — и Lola появилась. classList.remove меняет класс, а не убирает элемент.»

**R3 — коробка после `remove`** (мини-консоли):
```
let vali = document.querySelector("#vali");
vali.remove();
console.log(vali.textContent);
```

| № | Мини-консоль | Ключ |
|---|---|---|
| 0 | `Vali` | **верный** |
| 1 | `null` | `null` |
| 2 | красная строка | `error` |
| 3 | пустая строка | `empty` |

- `no.null`: «Коробка не опустела: в ней тот же элемент, только не на странице.»
- `no.error`: «Красного нет: читать элемент можно и после remove.»
- `no.empty`: «Текст никто не стирал — remove только снял пункт со страницы.»
- `why`:
  - uz «Band sahifadan ketdi, lekin vali qutisi uni eslab qoldi: matni joyida. Xotiraga qarang — quti yana punktir chiziqda, xuddi createElement'dan keyingidek.»
  - ru «Пункт ушёл со страницы, но коробка vali его помнит: текст на месте. Посмотри в «Память» — коробка снова пунктирная, как после createElement.»
  - en “The item left the page, but the vali box remembers it: the text is still there. Look at Memory — the box is dashed again, just like after createElement.”
- **Близнец:** `let sardor = document.querySelector("#sardor"); sardor.remove(); console.log(sardor.id);` → `sardor` (**верный**) · `null` · красное · пусто.

**Почему тексты не врут:**
- варианты фиксированы, реакция привязана к выбранной картинке;
- `remove` правда не трогает класс, текст и `id`;
- `classList.remove("hidden")` у элемента с `display: none` по правилу `.hidden` правда его показывает.

**Журнал:** `predict-remove`: `riddleAnswer` (R1), `twinMisses`, по раундам `firstTry`.

### S2 · SHOW «Убрали — не уничтожили» (RunShow, 2 запуска, `useShowHelp` → `C.s2.help`)

`say`:
- uz «remove so'zi bizga tanish: classList'da u klassni olib tashlardi. Endi u butun elementni olib tashlaydi. Element qayerga ketadi? Kuzatamiz.»
- ru «Слово remove нам знакомо: у classList оно снимало класс. Теперь оно убирает элемент целиком. Куда он девается? Следим.»
- en “We know the word remove: on classList it took off a class. Now it takes away the whole element. Where does it go? Let’s watch.”

**Запуск 1:**
```
let list = document.querySelector("#players");
let vali = document.querySelector("#vali");
vali.remove();
list.append(vali);
```
- строка 3 — Vali гаснет, коробка пунктирная, «sahifada emas»;
- строка 4 — перелёт из «Памяти», Vali встаёт в конец: Madina · Sardor · Vali.

**Запуск 2** — сначала страница снова из файла (все трое на местах, Vali — второй), затем:
```
let madina = document.querySelector("#madina");
let vali = document.querySelector("#vali");
madina.classList.add("hidden");
vali.remove();
```
- строка 3 — Madina пропадает со страницы, в Elements остаётся `<li id="madina" class="hidden">` (`is-new` у класса);
- строка 4 — Vali пропадает и со страницы, и из Elements. Итог на странице: Sardor.

**Остановки и речь:**

| Запуск | Остановка | Ключ | uz | ru | en |
|---|---|---|---|---|---|
| 1 | после строки 3 | `steps[0]` | «Vali sahifadan ketdi, lekin yo'q bo'lib ketmadi: u Xotirada, «sahifada emas» belgisi bilan turibdi.» | «Vali ушёл со страницы, но не исчез: он в «Памяти», с пометкой «не на странице».» | “Vali left the page, but he didn’t vanish: he’s in Memory, marked ‘not on the page’.” |
| 1 | после строки 4 | `steps[1]` | «Qutida element turibdi — demak, uni qaytarish mumkin: append Vali'ni ro'yxatning oxiriga qaytardi.» | «В коробке есть элемент — значит, его можно вернуть: append поставил Vali обратно, в конец списка.» | “The box still holds the element, so it can come back: append put Vali back at the end of the list.” |
| 2 | в начале | `steps[2]` | «Yangi ishga tushirish — va hamma yana joyida. remove index.html faylini o'zgartirmaydi: u faqat hozirgi sahifani o'zgartiradi.» | «Новый запуск — и все снова на местах. remove не меняет файл index.html, он меняет только страницу сейчас.» | “A new run, and everyone’s back. remove doesn’t change the index.html file; it only changes the page right now.” |
| 2 | после строки 4 | `steps[3]` | «Farqini ko'ring: hidden klassi Madina'ni yashirdi, lekin Elements bo'limida u joyida. remove esa Vali'ni Elements'dan ham olib tashladi.» | «Сравни: класс hidden спрятал Madina, но в Elements она на месте. А remove убрал Vali и из Elements.» | “Compare: the hidden class hid Madina, but she’s still in Elements. remove took Vali out of Elements too.” |

**Помощь 1-2-3** (`C.s2.help`):
1. «Смотри на «Память» и Elements после remove: где Vali?»
2. «remove снимает элемент со страницы. Коробка его помнит, и append может вернуть его. Класс hidden только прячет: в Elements элемент остаётся.»
3. «В жизни: книгу сняли с полки и положили в рюкзак. На полке её нет, но она цела — можно поставить обратно.»

**Журнал:** нет.

### S3 · SHOW «Кнопка "Oxirgisini chiqarish"» (RunShow + курсор, 2 запуска, `useShowHelp` → `C.s3.help`)

`say` (смысл): «Кто сдался последним — уходит. Научим кнопку убирать последнего игрока. Следи за «Памятью» при каждом нажатии.»

**Запуск 1:**
```
let btn = document.querySelector("#out");
function out() {
  let items = document.querySelectorAll("li");
  items[items.length - 1].remove();
}
btn.addEventListener("click", out);
```
- запуск: метка `click`, статус «sahifa kutyapti»;
- курсор нажимает дважды. В кадре «out ichida» — список `items` (ячейки, «length: 3», затем «length: 2»); «Hisob» `items[items.length - 1] → items[2]`. Уходят Sardor, затем Vali.

**Запуск 2** — строка 3 вынесена до функции (`is-new`):
```
let btn = document.querySelector("#out");
let items = document.querySelectorAll("li");
function out() {
  items[items.length - 1].remove();
}
btn.addEventListener("click", out);
```
- Нажатие 1 — уходит Sardor.
- Нажатие 2 — ничего: «Hisob» `li.remove()` + `JE_UI.notOnPage`; в «Памяти» у `items` по-прежнему «length: 3», ячейка 2 — пунктирный Sardor.

**Остановки и речь:**

| Запуск | Остановка | Ключ | Смысл |
|---|---|---|---|
| 1 | после нажатия 1 | `steps[0]` | «Нажатие — и функция заново собирает список найденных: три пункта. Последний — номер длина минус один — уходит.» |
| 1 | после нажатия 2 | `steps[1]` | «Снова свежий список — теперь два пункта. Ушёл Vali.» |
| 2 | после нажатия 2 | `steps[2]` | «Тишина! Список собран один раз, при запуске, и в нём навсегда три пункта. Последний — Sardor, но его уже нет на странице, и remove ничего не меняет.» |
| 2 | конец | `steps[3]` | «Ищи заново внутри функции — тогда список свежий при каждом нажатии.» |

Тексты на трёх языках — от редактора; паузы без речи — не больше ~6 с.

**Помощь 1-2-3** (`C.s3.help`):
1. «Сколько пунктов в items при втором нажатии — в первом запуске и во втором?»
2. «querySelectorAll запоминает то, что нашёл, в момент своей строки. Строка внутри функции выполняется при каждом нажатии, а вне функции — один раз.»
3. «В жизни: список продуктов, написанный утром. Вечером в холодильнике уже не то — список надо писать заново.»

**Журнал:** нет.

### S4 · LEVEL-1 «Игроки уходят» (Fill, GapTask, 3 раунда; проверка — запуск, в R3 — серия нажатий)

`say` (смысл): «Теперь ты! Каждый раз одно пустое место — и уйти должен ровно тот, кто нужен.»

**R1 — команда.**
```
let vali = document.querySelector("#vali");
vali.¤();
```
- `goal`: «Kerak: Vali ro'yxatdan chiqdi». `ask`: «Впиши команду, которая убирает элемент».
- **Успех:** на странице Madina · Sardor, ошибки нет.
- **Причины по порядку:**
  1. `empty`;
  2. `CYR_JS`;
  3. в поле есть `.`, `(`, `)`, кавычка, `=`, `;` или пробел → `whole33`: «Сюда — только имя команды: vali с точкой и скобки уже есть. Класс тут ни при чём — уходит сам элемент»;
  4. без учёта регистра — `remove`, но не ровно → `caseRemove`: «Красное: команду пишут маленькими буквами — remove»;
  5. `pop`, `shift`, `splice` → `arrCmd`: «Это команда массива, у элемента её нет — красное. Элемент со страницы убирает другая команда»;
  6. TypeError «… argument(s) required» (`removeChild`, `removeAttribute`, `toggleAttribute`) → `moreArgs33`: «Эта команда ждёт что-то в скобках — красное. Нужна та, что убирает элемент с пустыми скобками»;
  7. TypeError «… is not a function» (`delete`, `hide`, `clear` …) → `noMethod33`: «У элемента нет такой команды — красное. Нужна та, что убирает со страницы»;
  8. команда выполнилась без ошибки, Vali на месте (`click`, `focus`, `blur`, `normalize`) → `nothing33`: «Команда выполнилась, но Vali на месте. Нужна та, что убирает со страницы»;
  9. `other`.
- **Подсказки:**
  1. «Какой командой мы убирали элемент на прошлых экранах?»
  2. «Какое слово у classList снимало класс — и что будет, если сказать его самому элементу?»
  3. Образец `card.remove();`.

**R2 — найти и убрать в одной строке.**
```
document.querySelector("¤").remove();
```
- `goal`: «Kerak: Sardor ro'yxatdan chiqdi». `ask`: «Впиши селектор пункта Sardor».
- **Успех:** Madina · Vali, ошибки нет. Засчитываются `#sardor`, `li#sardor`, `li:last-child` и любой селектор с этим результатом.
- **Причины по порядку:**
  1. `empty`;
  2. `cyrSel`;
  3. в поле есть кавычка, `(`, `)` или `;` → `whole33b`: «Сюда — только селектор: кавычки и скобки уже есть»;
  4. ровно `sardor` → `noHash`: «Без решётки браузер ищет тег sardor — такого нет: null, и убирать некого — красное. id ищут с решёткой»;
  5. без учёта регистра — `#sardor`, но не ровно → `caseSel33`: «Красное: такого id нет — null. id пишут буква в букву, как в index.html»;
  6. ровно `.sardor` → `dotNotHash`: «Точка ищет класс, а у Sardor такого класса нет: null — красное. Посмотри в index.html, что у него есть»;
  7. ушёл первый пункт (`li`) → `firstLi`: «querySelector отдаёт первый найденный — ушла Madina. Нужен селектор только для Sardor»;
  8. ушёл весь список (`ul`, `#players`) → `listGone`: «Ушёл весь список: селектор нашёл сам список, а не пункт»;
  9. ушёл другой пункт → `otherOne`: «Ушёл не тот игрок. Посмотри id Sardor в index.html»;
  10. SyntaxError селектора → `badSel` (Урок 23);
  11. другой null → `nullSel`: «Такого на странице нет — null, и убирать некого — красное»;
  12. `other`.
- **Подсказки:**
  1. «Что есть у пункта Sardor в index.html, чего нет у других?»
  2. «Каким знаком в селекторе ищут по id?»
  3. Образец `document.querySelector("#hint").remove();`.

**R3 — номер последнего** (страница «Chiqish tugmasi»):
```
let btn = document.querySelector("#out");
function out() {
  let items = document.querySelectorAll("li");
  items[¤].remove();
}
btn.addEventListener("click", out);
```
- `goal`: «Kerak: har bosishda oxirgi o'yinchi chiqadi». `ask`: «Впиши номер последнего пункта».
- **Проверка:**
  - видимая серия — 3 нажатия (уходят Sardor, Vali, Madina);
  - скрытая — страница из 5 игроков (`OUT`), 5 нажатий.
- **Успех:** после каждого нажатия ушёл последний, ошибок нет. Засчитываются `items.length - 1`, `items.length-1`, `(items.length - 1)`.
- **Причины по порядку:**
  1. `empty`;
  2. `CYR_JS`;
  3. в поле есть `[`, `]`, `;` или `remove` → `whole33c`: «Сюда — только номер: квадратные скобки и remove уже есть» (печатно; в голосе — «скобки для номера»);
  4. в поле `length` без `items.` перед ним → `noArr33`: «length — у списка: items, точка, length»;
  5. красное при первом нажатии, в поле `items.length` без вычитания → `edge33`: «Номер «длина» — за краем: там undefined, и убирать некого — красное. Последний стоит на один номер раньше»;
  6. при первом нажатии ушёл первый пункт → `first33`: «Ушёл первый, а не последний: номер ноль — начало списка»;
  7. поле — число, на каком-то нажатии красное → `byHandIdx`: «Номер записан руками: пунктов становится меньше, и он уходит за край — красное. Номер последнего бери из длины списка»;
  8. поле — отрицательное число → `negIdx`: «Номеров с минусом у списка нет — там undefined, и убирать некого. Считай от длины списка»;
  9. другое красное при нажатии → `clickType` (Урок 27);
  10. иначе видимая серия не та → `table33`: «Ушли не те. Посмотри на таблицу нажатий»;
  11. видимая верна, скрытая нет → `hidden33`: «Мы проверили на списке подлиннее — вышло не то. Посмотри на таблицу»;
  12. `other`.
- **Подсказки:**
  1. «Какой номер у последнего пункта, если их три? А если пять?»
  2. «Как получить номер последнего из длины списка — что от неё отнять?»
  3. Образец `cards[cards.length - 1].textContent = "Oxirgi";`.
- **После R3:** `C.s4.ok`: «Уходит ровно тот, кто нужен, — хоть по одному, хоть по нажатию!»

**Почему тексты не врут:**
- `noHash` / `caseSel33` / `dotNotHash` / `nullSel` — `querySelector` правда отдаёт `null`, а `null.remove()` — TypeError;
- `edge33` и `negIdx` — `items[N]` за краем `undefined`, TypeError «reading 'remove'»;
- `byHandIdx` — только когда красное правда было;
- `nothing33` — по странице;
- `moreArgs33` — по тексту ошибки Chrome.

**Журнал:** `fill-remove`; по раундам `firstTry`, `depth`, `attempts`.

### S5 · LEVEL-2 «Tozalash» (сборка — `BuildTokens`, 2 места; серия и скрытая страница)

**Страница:** список «Ishtirokchilar» без `id` у пунктов + `<button id="clear">Tozalash</button>`.

**Код:**
```
1 let clearBtn = document.querySelector("#clear");
2 function clearAll() {
3   let items = document.querySelectorAll(▢);
4   for (let i = 0; i < items.length; i++) {
5     ▢.remove();
6   }
7 }
8 clearBtn.addEventListener("click", clearAll);
```
- `goal`: «Kerak: «Tozalash» bosilsa, ro'yxat bo'shaydi, lekin ro'yxatning o'zi qoladi». `ask`: «Собери функцию очистки».
- **Кусочки:** `"li"`, `items[i]`; лишние — `"#players"`, `"players"`, `li`, `items`, `items[0]`, `i`.
- **Ответ:** место 1 `"li"`, место 2 `items[i]`.

**Промахи:**

| Место | Кусочек | Ключ | Смысл |
|---|---|---|---|
| 1 | `"#players"` | `listSel` | «Найдётся сам список — и уйдёт целиком. Потом новых игроков некуда будет ставить» |
| 1 | `"players"` | `noTag` | «Тега players нет — найдётся пустой список, и ничего не уйдёт» |
| 1 | `li` | `boxNotSel` | «Без кавычек li — имя коробки, а такой нет — будет красное. Селектор пишут в кавычках» |
| 1 | другие | `p1` | «Что ищем — каждый пункт списка?» |
| 2 | `items` | `wholeList` | «У списка найденных нет remove — будет красное. Убирают каждый пункт по одному» |
| 2 | `items[0]` | `zeroOnly` | «Каждый круг будет убирать первый найденный — уйдёт только Madina» |
| 2 | `i` | `idxOnly` | «i — число, его не уберёшь — будет красное. Нужен пункт с номером i» |
| 2 | другие | `p2` | «Кого убираем в этом круге?» |

- Второй промах на месте → `hints[1]`, третий → `hints[2]`, четвёртый → `hintLit`.
- **Подсказки:**
  1. «Что ищем и кого убираем в каждом круге?»
  2. «Какой селектор найдёт все пункты, но не сам список? Как достать пункт этого круга из items?»
  3. Образец:
     ```
     let ads = document.querySelectorAll(".ad");
     for (let k = 0; k < ads.length; k++) {
       ads[k].remove();
     }
     ```
- **После сборки:**
  - запуск: метка `click`;
  - серия: одно нажатие → список пуст, `ul` в Elements на месте;
  - скрытая: страница из 5 игроков, одно нажатие;
  - таблица зелёная;
  - `ok`: «Чисто! Пункты ушли по одному, а сам список остался — ждёт новых игроков.»

**Почему тексты не врут:**
- NodeList статичен: `items[0]` после первого круга — уже убранная Madina, повторный `remove` ничего не делает;
- `items.remove` и `i.remove` — TypeError «… is not a function»;
- `querySelectorAll("players")` — пустой список, цикл не крутится;
- `li` без кавычек — ReferenceError «li is not defined» при нажатии.

**Журнал:** `build-clear`: `missesByPlace[2]`, `firstTry`, `depth`.

### S6 · CHECK «Найди и почини» (FixLine Уроков 11–32; 3 раунда)

**Ход:**
1. ученик нажимает строку;
2. выбирает одно из трёх исправлений;
3. запуск (в R2 — и серия из 2 нажатий).

`why` звучит после верного исправления. В R2 исправление — перенос строки (как S7 Урока 32).

`say` (смысл): «Три кнопки убирают не так. Красного почти нет — ищи по странице и Elements!»

**R1 — весь список (тихо).**
```
1 let list = document.querySelector("#players");
2 let vali = document.querySelector("#vali");
3 list.remove(vali);
```
- `goal`: «Kerak: faqat Vali chiqadi».
- **Исправления строки 3:**
  - верное: `vali.remove();`;
  - `list.remove();` → `fixNo.list`: «Перед точкой всё ещё список — он и уходит»;
  - `vali.classList.remove();` → `fixNo.cls`: «Это снимает классы, а Vali остаётся на месте».
- Строки 1–2 → `msgOk`.
- `why`: «remove не смотрит в скобки: уходит тот, кто перед точкой. Список перед точкой — уходит список.»

**R2 — второе нажатие молчит (тихо)** (страница «Chiqish tugmasi»):
```
1 let btn = document.querySelector("#out");
2 let items = document.querySelectorAll("li");
3 function out() {
4   items[items.length - 1].remove();
5 }
6 btn.addEventListener("click", out);
```
- Нажатие 1 — уходит Sardor; нажатие 2 — ничего. `goal`: «Kerak: har bosishda oxirgisi chiqadi».
- **Исправления строки 2:**
  - верное: «перенести внутрь функции, перед строкой 4»;
  - «перенести после функции» → `fixNo.after`: «Всё равно один раз — при запуске: второе нажатие опять молчит»;
  - `let items = document.querySelectorAll("ul");` → `fixNo.ul`: «Теперь в списке найденных сам список — уйдёт целиком».
- Строка 4 → `msgOk4`: «Эта строка верна: номер последнего — длина минус один. Когда собирается список?»
- Строки 1, 3, 5–6 → `msgOk`.
- `why`: «Список найденных собирается, когда выполняется его строка. Вне функции — один раз, при запуске, и в нём навсегда остался ушедший Sardor. Внутри функции список свежий при каждом нажатии.»

**R3 — без скобок (тихо).**
```
1 let vali = document.querySelector("#vali");
2 vali.remove;
```
- `goal`: «Kerak: Vali chiqadi». Страница без изменений, «Hisob» `vali.remove` + `JE_UI.notCalled`.
- **Исправления строки 2:**
  - верное: `vali.remove();`;
  - `vali.Remove();` → `fixNo.case` (красное): «Команду пишут маленькими буквами»;
  - `remove(vali);` → `fixNo.bare` (красное «remove is not defined»): «Само по себе слово remove JavaScript не знает — команду пишут через точку у элемента».
- Строка 1 → `msgOk`.
- `why`: «Без скобок команда не выполняется — это только её имя, как с функциями. Скобки — и Vali уходит.»

**Подсказки:**

| Раунд | hint1 | hint2 |
|---|---|---|
| R1 | «Кто ушёл со страницы — и кто стоит перед точкой?» | «Кого нужно поставить перед remove, чтобы ушёл только Vali?» |
| R2 | «Сколько пунктов в items при втором нажатии? Посмотри в «Память».» | «Когда выполняется строка с querySelectorAll — при запуске или при нажатии?» |
| R3 | «Красного нет — а команда вообще выполнилась?» | «Чем вызов отличается от имени команды?» |

**Сверено:**
- R1 — `Element.remove()` игнорирует аргументы;
- R2 — NodeList статичен, `remove` у элемента вне страницы ничего не делает;
- R3 — выражение `vali.remove;` без вызова молчит; глобального `remove` нет;
- исходы раундов разные.

После R3 — `ok`: «Все три кнопки снова убирают как надо!»

**Журнал:** `fix-remove`: `lineMisses`, `fixMisses` по раундам.

### S7 · TRANSFER «Своя кнопка» (OwnFn; поля по карточке; образца нет до третьей ступени)

**Карточки** (предложение, вопрос 6):

| Карточка | Страница | Что нужно | Поля |
|---|---|---|---|
| «Chiqish» | поле `#name` (placeholder «Ism»), кнопка `#out` «Chiqarish», список Madina · Vali · Sardor | нажатие убирает игрока, чьё имя напечатано в поле; остальные на месте | ¤1 — тело цикла, до 3 строк |
| «Bekor qilish» | список `#tasks` (Darslar · Sport · Kitob), кнопки `#done` «Bajarildi» и `#undo» «Qaytarish» | «Bajarildi» убирает первую задачу; «Qaytarish» возвращает последнюю убранную в конец | ¤1 — тело `done`, до 2 строк; ¤2 — тело `undo`, до 2 строк |
| «Spam» | чат `#chat`: «Kodi: Salom!», `p.spam` «Yutib oling!», «Ali: Qalaysan?», `p.spam` «Bepul tanga!» | при запуске уходят все сообщения с классом `spam`, остальные на месте | ¤1 — найти, 1 строка; ¤2 — убрать, до 3 строк |

**Печатный код:**
- «Chiqish»:
  ```
  let nameInp = document.querySelector("#name");
  let btn = document.querySelector("#out");
  function out() {
    let items = document.querySelectorAll("li");
    for (let i = 0; i < items.length; i++) {
      ¤1
    }
  }
  btn.addEventListener("click", out);
  ```
- «Bekor qilish»:
  ```
  let list = document.querySelector("#tasks");
  let doneBtn = document.querySelector("#done");
  let undoBtn = document.querySelector("#undo");
  let last = null;
  function done() {
    ¤1
  }
  function undo() {
    ¤2
  }
  doneBtn.addEventListener("click", done);
  undoBtn.addEventListener("click", undo);
  ```
- «Spam»: `¤1`, затем `¤2`.

`say` (смысл): «Твоя кнопка — образца нет! Выбери карточку и сделай так, чтобы уходило ровно то, что нужно.»

**Условия «готово»:**
- ☐ в коде элемент убирают командой `remove`;
- ☐ уходит именно то, что на карточке, остальное на месте;
- ☐ «Chiqish» — имя берётся из поля; «Bekor qilish» — «Qaytarish» возвращает убранное; «Spam» — все сообщения `spam`;
- ☐ и при второй проверке тоже.

**Проверка:**
- «Chiqish»:
  - видимая серия — напечатать «Vali», нажать → Madina · Sardor; стереть, напечатать «Kodi», нажать → без изменений;
  - скрытая — страница из 5 игроков, имена «Lola», затем «Madina».
- «Bekor qilish»:
  - видимая серия: «Bajarildi» → Sport · Kitob; «Bajarildi» → Kitob; «Qaytarish» → Kitob · Sport;
  - скрытая: Bajarildi, Qaytarish, Bajarildi, Bajarildi, Qaytarish → Darslar · Kitob.

  Пустой список в сериях не наступает.
- «Spam»: запуск; скрытая страница — три спам-сообщения в других местах.

**Успех:**
- ошибок нет;
- в полях есть `remove` (`removeChild` тоже);
- после каждого шага серий содержимое списка (чата) — как в ожидании, остальная страница прежняя;
- обе проверки.

Засчитываются `removeChild` (после — `okRemoveChild`: «removeChild — старый способ: родитель убирает ребёнка. remove короче: элемент уходит сам»), `trim()`, `==`.

**Причины по порядку.**

*До запуска:*
1. `empty1` / `empty2`.
2. `CYR_JS`; `cyrSel`.
3. Ни в одном поле нет `remove` ни в каком регистре:
   - есть `innerHTML` или `textContent` с пустой строкой → `innerEmpty33`: «Пустая строка в innerHTML или textContent стирает всё содержимое разом — и нужное тоже. В этом уроке убирают элементы командой remove»;
   - иначе → `noRemove`: «В этом уроке элемент убирают так: элемент, точка, remove и пустые скобки».
4. «Chiqish»: в условии `if` один знак равно → `assign` (Урок 10).

*При запуске и нажатиях:*

5. SyntaxError → `syntax8`.
6. ReferenceError «is not defined» → `name27`; иначе → `other8`.
7. TypeError:
   - «Cannot read properties of null / undefined (reading 'remove')» → `nobody33`: «Красное: перед remove оказалось пусто — null или undefined. Проверь, что коробка нашла элемент»;
   - «….remove is not a function»:
     - коробка — список найденных → `wholeList33`: «У списка найденных нет remove — красное. Убирают каждый элемент по одному, в цикле»;
     - иначе, `remove` в другом регистре → `caseRemove`;
   - `append` в другом регистре → `caseAppend` (Урок 32);
   - при нажатии, иначе → `clickType`;
   - иначе → `other8`.
8. NotFoundError (`removeChild` не у родителя) → `notChild33`: «Этот элемент не внутри того, кто перед точкой, — красное. Проще: элемент, точка, remove».
9. HierarchyRequestError → `hier8` (Урок 32).
10. Другая ошибка → `other8`.

*После видимой проверки:*

11. «Chiqish»:
    - после «Vali» никто не ушёл → `noMatch33`: «Имя совпало, а пункт на месте. Проверь условие: текст пункта сравнивают с value поля»;
    - ушли все → `allGone33`: «Ушли все, а нужен только тот, чьё имя в поле. Убирай внутри условия»;
    - после «Kodi» кто-то ушёл → `wrongOut33`: «Такого игрока нет, а кто-то всё равно ушёл. Убирай только при совпадении имени».
12. «Bekor qilish»:
    - ¤1 содержит `let last` → `localLast`: «В done заведена новая коробка last, а undo смотрит в общую — там null. Пиши в общую коробку, без let» (в списке правда появляется текст «null» — `append(null)`);
    - «Bajarildi» не убрал первую → `table33`;
    - задача ушла, «Qaytarish» ничего не вернул → `noBack33`: «Задача ушла, а «Qaytarish» её не вернул. Убранное лежит в коробке last — поставь его в список»;
    - вернулась в начало → `notLast` (Урок 32);
    - в ¤2 есть `querySelector`, в конец переехала задача со страницы → `moveNotBack33`: «Вместо убранной задачи в конец переехала другая — та, что была на странице. Возвращать нужно ту, что в коробке last».
13. «Spam»:
    - ушёл весь чат → `listGone`;
    - остались спам-сообщения → `fewSpam`: «Ушли не все спам-сообщения. Найди все и убери каждое, в цикле»;
    - ушли и обычные → `wrongMsg`: «Ушли и обычные сообщения. Ищи только с классом spam».
14. Иначе → `table33`.

*Скрытая проверка:*

15. Видимая верна, скрытая нет:
    - «Chiqish»: в коде строка в кавычках, равная «Vali» из `OUT` → `byHand33`: «Мы напечатали другое имя, а ушёл прежний: имя записано руками. Сравнивай с value поля»;
    - иначе → `hidden33`.
16. `other8`.

**Таблица** — `UI.pickTable`: строки — нажатия (`UI.clickRow`), у «Chiqish» с напечатанным (`UI.typedRow`), у «Spam» — `UI.runRow`. В «получилось» — пункты по порядку. Скрытые строки — ниже, помечены.

**Почему тексты не врут:**
- `noRemove` — по всем полям;
- `localLast` — `let` правда заводит новую коробку внутри `done`, общая `last` остаётся `null`, а `append(null)` добавляет текст «null»;
- `moveNotBack33` — `append` правда переставляет найденный элемент;
- `byHand33` — по признаку в коде при верной видимой серии;
- `nobody33` — по тексту ошибки;
- напечатанное ученику, его тексты и код не звучат.

**Чек-лист** — по условиям [0]–[3].

**Подсказки:**
1. «Что именно должно уйти — и как его найти на странице?»
2. «Какая строка находит, какая проверяет (если нужно) и какая убирает? А где лежит то, что ушло, — если его надо вернуть?»
3. Образец **другой карточки**:
   - ученику «Chiqish»: `let ads = document.querySelectorAll(".ad");` / `for (let k = 0; k < ads.length; k++) { ads[k].remove(); }`;
   - ученикам «Bekor qilish» и «Spam»: `if (cards[k].textContent === searchInp.value) { cards[k].remove(); }`.

**После успеха:**
- `ok`: «Кнопка убирает ровно то, что нужно!»;
- `okRemoveChild`, если в коде `removeChild`;
- `store.j18bProg = { card, code }` — только при успехе.

**Журнал:** `own-remove`: `card`, `code` (текстом), `firstTry`, `depth`, `hiddenFail`.

### E2 · ACHIEVEMENT

**Видно:** страница карточки и программа ученика из `j18bProg`:
- «Chiqish» — курсор печатает имя из `OUT` и нажимает;
- «Bekor qilish» — «Bajarildi», затем «Qaytarish»;
- «Spam» — запуск.

Если `j18bProg` нет — запасная программа Коди «Spam», вместо `own` звучит `ownKodi`.

**Плашки** (`finalKeys`, печатно):

| Плашка | Цвет | Текст |
|---|---|---|
| `remove` | `#7C3AED` | «vali.remove() — элемент уходит со страницы; скобки пустые» |
| `who` | `#FA4F28` | «уходит тот, кто перед точкой: list.remove() уберёт весь список» |
| `box` | `#0FA38E` | «после remove коробка помнит элемент — append вернёт его» |
| `fresh` | `#B45309` | «querySelectorAll внутри функции — свежий список при каждом нажатии» |

**Речь** по порядку: `riddle` → четыре плашки → `own` (или `ownKodi`) → мост.
- `riddle`:
  - uz «Esingizdami, men remove faqat hammasini birdan olib tashlaydi degandim? Yo'q: nuqtadan oldin kim tursa, o'sha ketadi. Men ro'yxatni yozgandim — ro'yxat ketgandi.»
  - ru «Помнишь, я решил, что remove убирает только всё сразу? Нет: уходит тот, кто перед точкой. Я написал список — и ушёл список.»
  - en “Remember how I decided remove only takes everything at once? Nope: whoever stands before the dot is the one who goes. I wrote the list there, so the list went.”
- `own` (смысл): «Вот твоя кнопка: уходит ровно то, что нужно, а остальное на месте.»
- **Мост** (`bridge`; в голосе нет номера урока и слова forEach):
  - uz «Ko'p marta har bir element uchun for yozdik: har bir ism uchun band yaratdik, har bir bandni olib tashladik. Hisoblagich, shart, length — har safar o'sha-o'sha. «Buni har biri bilan qil» deb qisqaroq aytib bo'lmaydimi? Buni keyingi darsda bilib olamiz!»
  - ru «Мы много раз писали for для каждого элемента: создавали пункт для каждого имени, убирали каждый пункт. Счётчик, условие, length — каждый раз одно и то же. А нельзя ли короче: «сделай это с каждым»? Узнаем на следующем уроке!»
  - en “We’ve written a for loop for every element many times: made an item for each name, removed each item. Counter, condition, length — the same every time. Couldn’t we just say ‘do this with each one’? We’ll find out in the next lesson!”

**Внизу:**
- `UI.nextLesson` + `UI.next` (печатно): «forEach» на всех языках (название плана — «forEach»);
- кнопка «Завершить урок» → `p.finish`.

**META:** uz «33-dars. Elementlarni o'chirish: remove» (от редактора) / ru «Урок 33. Удаляем элементы: remove» / en “Lesson 33. Removing elements: remove”.

## 4. Итоговые данные (payload)
- **По каждому заданию** (S1, S4, S5, S6, S7) — `solved`:
  - **сам** — без промахов;
  - **с помощью** — наибольшая ступень 1–3 или был близнец;
  - **не сделал** — ушёл после третьей ступени без верного ответа.

  Плюс число попыток и причины по ключам.
- **H2** — `hook-guess` (не оценка).
- **S1** — `riddleAnswer`, `twinMisses`.
- **S7** — `hiddenFail`, `ownRemove` { `card`, `code` — текстом }.
- **`artifact`:** `{ type: 'js-remove-element', code }`.
- **`store.j18bProg = { card, code }`** — только при успехе S7.
- Напечатанное в поле «Chiqish» — ни в журнал, ни в payload, ни в голос.

## 5. Движок и экраны

**Основа:** слой DOM Уроков 23–30 и дополнения Урока 32 (элемент вне страницы, пунктирная коробка, вставка, перестановка), события Урока 27, ввод Урока 28.

**Дополнительно нужно:**
1. **`Element.remove()`:**
   - снимает элемент (и текстовый узел) с родителя;
   - у элемента вне страницы — ничего, без ошибки;
   - аргументы не смотрит; возвращает `undefined`.
2. **NodeList из `querySelectorAll` — статичный:** хранит убранные элементы, `length` не меняется.
3. **«Память»:** после `remove` коробка элемента и коробки всех его потомков — пунктир + `JE_UI.detached`.
4. **Elements и страница:** убранный узел — `is-old`, затем исчезает (400 мс); у списка, ушедшего целиком, — так же.
5. **«Hisob»:**
   - `<ярлык>.remove()` + `JE_UI.removed`;
   - пустое действие — `JE_UI.notOnPage`;
   - `vali.remove` без вызова — `JE_UI.notCalled`.
6. **Ошибки, как в Chrome:**
   - `null.remove()` → «Cannot read properties of null (reading 'remove')», так же с `undefined`;
   - `items.remove()` → «items.remove is not a function»;
   - `document.remove()` → «document.remove is not a function»;
   - `remove(vali)` → «remove is not defined»;
   - `removeChild()` → «Failed to execute 'removeChild' on 'Node': 1 argument required, but only 0 present.»;
   - `removeChild(не ребёнок)` → «NotFoundError: Failed to execute 'removeChild' on 'Node': The node to be removed is not a child of this node.»
7. **`innerHTML = ""`, `textContent = ""`** у списка — честно убирают детей (слой Урока 25).
8. **`append(null)`** — текстовый узел «null» (Урок 32).
9. **Снимок для проверок** — дети цели после запуска и каждого шага серии; шаги `type` / `erase` (Урок 28) и `click`.
10. **Строки `UI` / `JE_UI`:** `JE_UI.removed`, `JE_UI.notOnPage`, `JE_UI.notCalled` (есть с Урока 13), `UI.runRow`, `UI.clickRow`, `UI.typedRow`.
11. **Случаи для `test/cases.mjs`:**
    - `vali.remove()` — уходит один пункт;
    - `list.remove(vali)` — уходит весь список, ошибки нет;
    - `remove` дважды — второй ничего не делает;
    - после `remove`: `textContent` и `id` читаются; `append` возвращает в конец;
    - `classList.remove("active")` — элемент на месте; `classList.remove("hidden")` — элемент виден;
    - `classList.add("hidden")` — элемент в Elements, `remove` — нет;
    - `querySelectorAll` вне функции + удаление последнего: второе нажатие без изменений;
    - то же внутри функции — уходят по одному;
    - `items[items.length]` → TypeError reading 'remove';
    - очистка циклом: `items[i]` — все, `items[0]` — только первый;
    - `vali.remove;` — без изменений;
    - `remove(vali)` → ReferenceError;
    - `removeChild` у родителя — работает; не у родителя — NotFoundError; без аргумента — TypeError;
    - `document.querySelector("sardor").remove()` → TypeError null;
    - `let last` внутри функции + `list.append(last)` в другой — текст «null» в списке;
    - новый запуск возвращает страницу из `index.html`.

**Нужно из экранов курса:**
- `h2Guess` с мини-страницами;
- Predict с мини-страницами и мини-консолями, близнецы (S1);
- RunShow с перелётом (S2), с курсором и кадром функции (S3);
- GapTask с запуском (R1–R2) и с серией нажатий (R3), таблица;
- `BuildTokens` с серией и скрытой страницей (S5);
- FixLine с переносом строки (S6 R2);
- OwnFn со сменой страницы, печатных строк и числа полей по карточке, сериями с вводом и нажатиями двух кнопок, чек-листом и `store.j18bProg` (S7);
- E2 с `finalKeys` и курсором.

**Раскладка 360×640.** CSS урока — после CSS Урока 32, последним — `../js1/jfix.css`. Риски:
- **Исчезающий пункт:** схлопывание не должно дёргать окно страницы — высота окна постоянна.
- **H2:** после ухода списка на странице только заголовок; «Память» с двумя пунктирными коробками в одну строку.
- **S1:** мини-картинки 2×2, у R3 — мини-консоли.
- **S3, S6 R2:** код из 6 строк, кадр «out ichida» с ячейками `items` — коробка `items` компактная (ячейки в строку, «length: N»).
- **S5:** код из 8 строк и 8 кусочков в две строки.
- **S7 «Bekor qilish»:** 12 строк кода и два поля — окно кода листается к активному полю, страница (список и две кнопки) — над кодом. С клавиатурой видны поле и кнопка проверки, остальное прячется.
- **S7 «Chiqish»:** поле на странице и поле кода. Серия печатает в поле страницы без настоящей клавиатуры. Свободное нажатие после проверки — с настоящей клавиатурой: над ней поле, кнопка и список.
- **Таблица S7:** строка нажатия — две строки в первой ячейке (что напечатано, что нажато).
- **Новые причины в панели:** `localLast`, `moveNotBack33`, `why` S6 R2 — самые длинные.

## 6. Что жду от предыдущих уроков (сверить при подтверждении)

**Урок 32** (мой черновик, у редактора):
1. **Мост E1 → H2 `say[0]`.** H2 опирается на намётку: «Как убрать элемент со страницы?» (и «игрок ушёл с турнира»). Если редактор изменит вопрос моста, меняется только первая фраза `say[0]`; Vali остаётся «игроком, который ушёл».
2. **Вид элемента вне страницы:** пунктир и `JE_UI.detached`, перелёт. Урок 33 берёт этот вид и для убранного элемента.
3. **Формула «перед точкой — куда ставим»** — на неё опирается разгадка («перед точкой — тот, кто уходит»). Если редактор найдёт другую формулу, тексты H2, S1, S6, E2 подстраиваются под неё.
4. **Ключи ссылкой:** `caseAppend`, `hier8`, `notLast`, `listGone`; `UI.runRow`.
5. **Список «Ishtirokchilar»** — в Уроке 32 без `id`; здесь у пунктов есть `id` (новые строки `index.html`).

**Урок 28:** `value`, шаги `type` / `erase`, `UI.typedRow`.

**Урок 27:** `clickSeries`, `clickType`, `name27`, `syntax8`, `other8`, `UI.tryClick`, кадр функции.

**Урок 26:** `.hidden`, `.active`, «Elements показывает спрятанное» — на это опираются S1 R2 и S2, запуск 2.

**Урок 24:** NodeList, перебор; статичность NodeList — новый факт этого урока (S3, S6 R2).

**Урок 13:** «имя без скобок — не вызов», `JE_UI.notCalled` — S6 R3.

**Урок 10:** `assign` — S7 «Chiqish».

**Что передаю Уроку 34 «forEach»:**
- **Мост E2** — дословно выше: «сделай это с каждым», без слова forEach.
- **Повторяющиеся циклы, которые `forEach` перепишет:**
  - пункт для каждого имени (Урок 32 S4, «Jamoa»);
  - очистка списка (Урок 33 S5);
  - «Spam» и «Chiqish» (Урок 33 S7).

  Урок 34 может показать один и тот же код «до и после».
- **Важно для Урока 34:** анонимную функцию и стрелку **не учили**. Ближайшее известное — «отдать функцию по имени, без скобок» (`addEventListener("click", имя)`, Урок 27). `forEach(имя)` с именованной функцией продолжает эту мысль. У NodeList из `querySelectorAll` тоже есть `forEach`.
- **Известно:**
  - `remove()`; уходит тот, кто перед точкой;
  - коробка помнит убранный элемент, `append` возвращает;
  - NodeList статичен; искать внутри функции.
- **Не учили:** `event.target`, `removeChild` (только фраза), `innerHTML = ""` (только фраза), `children`, `closest`.
- **Payload:** `store.j18bProg = { card, code }`.

## 7. Допущения и вопросы редактору

**Допущения:**
- **Загадка двухступенчатая:**
  1. Коди переносит формулу `append` на `remove` (`list.remove(vali)`);
  2. увидев, что ушёл весь список, делает неверный вывод: «remove убирает только всё сразу».

  Неверный вывод вырос из того, что ученик сам видел. Разгадка в S1 R1 прямо его опровергает и даёт главное правило: «уходит тот, кто перед точкой».
- **Кнопки «убрать» у каждого пункта нет.** Для неё нужен либо `event.target` (не учили), либо своя функция для каждого пункта внутри функции, которая его создаёт (замыкание — тоже новая идея). Обе слишком велики для части урока из 9 экранов. Удаление по нажатию покрыто кнопками страницы:
  - «последний» — `length - 1`;
  - «по имени из поля» — цикл, `if`, `value`;
  - «отменить» — коробка помнит.

  Значок «✕» на кнопках не ставлю (канон: ни ✓, ни ★): надписи кнопок — слова из `OUT`.
- **`removeChild`** — засчитывается, одна фраза `okRemoveChild`, только на вводе ученика: он встречается в старых примерах.
- **`innerHTML = ""` / `textContent = ""`** — причина `innerEmpty33` в S7: урок требует `remove` (как Урок 32 требовал `createElement`).
- **Статичность NodeList** — вводится (S3, S6 R2). Без неё кнопка «убрать последнего» молча ломается, а «искать внутри функции» продолжает мысль Урока 28 о строке, выполненной при запуске.
- **`ya'ni` в уроке не нужен:** слово `remove` знакомо по `classList` (Урок 26). Новое — только что оно у самого элемента. S2 `say` говорит это прямо.
- **9 экранов** — в норме темы JS.

**Вопросы редактору:**
1. **remove у элемента** — «olib tashlaydi» («sahifadan olib tashlaydi»)? Совпадает ли со словом, которым в Уроке 26 говорили про `classList.remove` («klassni olib tashlaydi»)? Нужно ли развести: класс — «yechadi», элемент — «olib tashlaydi»?
2. **«Уходит тот, кто перед точкой»** — «nuqtadan oldin kim tursa, o'sha ketadi» — звучит естественно? Совпадёт ли с формулой Урока 32?
3. **«sahifadan olindi» / «sahifada emas edi — hech narsa o'zgarmadi»** — подходят печатно?
4. **«Список найденных»** (NodeList) — какое слово было в Уроке 24 («topilganlar ro'yxati»)? И «свежий список» — «yangi ro'yxat» или «har safar qaytadan yig'iladi»?
5. **Надписи кнопок и тексты страниц в `OUT`:** «Oxirgisini chiqarish», «Tozalash», «Chiqarish», «Bajarildi», «Qaytarish», задачи «Darslar», «Sport», «Kitob», спам «Yutib oling!», «Bepul tanga!»; их RU и EN.
6. **Мост E2** — «Buni har biri bilan qil» — естественно, без слова forEach?
7. **META и `UI.next`** на узбекском: Урок 33 и «forEach».
8. **H2 `say[0]`** — первая фраза сверяется с мостом E1 Урока 32 после его текстов.

Вопросы редактору: (1) remove — «olib tashlaydi», и отличать ли его от `classList.remove` («yechadi»); (2) формула «nuqtadan oldin kim tursa, o'sha ketadi» и её стык с Уроком 32; (3) «sahifadan olindi» / «sahifada emas edi» печатно; (4) слово для NodeList и «свежий список»; (5) надписи и тексты страниц в `OUT` на трёх языках; (6) мост E2 «har biri bilan qil» без forEach; (7) uz-названия в META и `UI.next`; (8) первая фраза H2 — сверка с мостом E1 Урока 32.
