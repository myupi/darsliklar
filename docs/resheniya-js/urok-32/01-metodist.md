Агент: методист · Область: Урок 32 JS «Создаём элементы: createElement и append» (`lessons/javascript/18q1-sozdanie-elementov.jsx`, в `_course.js` n: 18, часть k: 1, темы «createElement()», «append()»), черновик
Запуск: 07.12.2026 · Версия: черновик v1, до текстов редактора

**На что опирается черновик:**
- **Окончательные решения:**
  - `urok-30/03`:
    - п. 4.5 — что Урок 31 считает известным; мост E1 Урока 30;
    - п. 5 — форма, отправка, `preventDefault`, «Hodisalar», таблица `UI.pickTable`;
    - п. 7 — правила текстов;
  - `urok-29/03` — общий компонент таблицы; тексты причин держатся на поведении, одинаковом на любом устройстве; невозможный шаг серии → `other8`;
  - `urok-27/03` — события, `clickSeries`, статус «Kod tugadi · sahifa kutyapti», `runNow`, `resetInside`, порядок причин OwnFn;
  - `urok-26/03` п. 4.5 и 5 — DevTools (Elements · Konsol), автопереключение вкладок, `is-new` / `is-old`, `style.css` меню с `.active`;
  - `urok-25/03` п. 3 и 5 — `textContent`; `innerText` / `innerHTML` засчитываются; `innerHTML` разбирает теги; решение G;
  - `urok-24/03` п. 5 — `runSet`, сброс страницы при входе и при запуске;
  - `urok-23/03` п. 4.3 — слой DOM, коробка-элемент в «Памяти»;
  - Уроки 19–20 — `LoopCode`, метка круга, `let` внутри цикла.
- **Урок 31** (решения ещё нет): беру только то, что `urok-30/03` п. 4.5 называет известным. Мост E2 Урока 31 → S1 сверим через редактора (п. 6).
- **Курс HTML:** `ul`, `li`, точки-маркеры (тема 5); `div` и `span` — CSS, тема 17.

Ничего не менял.

**Номера уроков** — сквозные:
- Уроки 19–22 — циклы и массивы;
- Уроки 23–26 — DOM;
- Урок 27 — клик;
- Урок 30 — `submit`;
- Урок 31 — «Простая проверка формы»;
- **Урок 32** — этот (часть 1 урока n: 18);
- Урок 33 — «Удаляем элементы: remove» (часть 2, начинается с H2 `h2Guess`).

**Языки и устройства:**
- uz/ru/en; в приоритете телефон 360×640, затем телефон с открытой клавиатурой.
- Клавиатура бывает двух видов:
  - поле кода — S5, S8;
  - поле на странице — S1, настоящий ввод имени.

**Итог:** passed — черновик готов, нужны тексты редактора.

## 1. Паспорт

**Что ученик уже знает:**
- **массивы и циклы (Уроки 16–22):**
  - индекс с нуля, `length`;
  - `for` по массиву с `names[i]`;
  - `push` у массива (Урок 18);
- **DOM (Уроки 23–26):**
  - `querySelector` / `querySelectorAll`, `null`;
  - запись `textContent`;
  - `classList.add`, `.active` в `style.css`;
  - Elements — живая страница, `index.html` не меняется;
- **события (Урок 27):**
  - `addEventListener("click", имя)`;
  - коробка до функции помнит счёт между нажатиями;
  - серия, таблица;
- **формы (Уроки 28–31):**
  - `value`;
  - `submit` у формы и `event.preventDefault()`;
  - простая проверка — по `urok-30/03` п. 4.5;
- **HTML:** `ul` / `li`, у пункта списка точка-маркер.

**Чего ещё не знает, здесь не учим:**
- **`remove()`** — Урок 33. Движок честный, в текстах его нет.
- **`prepend`, `before`, `after`, `replaceChildren`, `insertBefore`** — не учим. Называются одной фразой, только если ученик сам их написал (причины S5 R3). Движок честный.
- **`appendChild`** — не учим, засчитывается по результату. Одна печатная и звучащая фраза `okChild` после успеха — только если ученик написал его сам (п. 7).
- **`innerHTML` со строкой тегов** — не учим. Одна фраза-причина в S8, если ученик написал его вместо `createElement`. В S5 R2 `innerHTML = "Vali"` засчитывается молча, как в Уроке 25.
- **`createTextNode`, `cloneNode`, `document.body`** — не учим. Движок честный.

**Цели — после урока ученик сможет:**
1. Сделать новый элемент: `let li = document.createElement("li");`. Объясняет:
   - имя тега — текст в кавычках, без уголков;
   - новый элемент сначала есть только в «Памяти», на странице и в Elements его нет.
2. Подписать новый элемент: `li.textContent = "Ali";`. Объясняет:
   - коробка хранит сам элемент, поэтому писать в него можно и до `append`, и после.
3. Поставить элемент на страницу: `list.append(li);`. Объясняет:
   - тот, кто перед точкой, — куда ставим; в скобках — что ставим;
   - `append` ставит внутрь, в самый конец;
   - без `append` элемент на страницу не попадёт.
4. Сделать много элементов: новый `createElement` в каждом круге цикла или при каждом нажатии. Объясняет: один `createElement` — один элемент; `append` его не копирует, а переставляет.
5. Найти и починить:
   - перепутаны родитель и новый элемент (`li.append(list)`) — весь список пропал;
   - тег с опечаткой (`"il"`) — пункт без точки;
   - один `createElement` до цикла — один пункт с последним именем.

**Затруднения → где в уроке:**
- **«createElement сам ставит элемент на страницу»** (загадка) → S1 → S2, запуск 1 (после строки 2 на странице ничего) → разгадка в S3 R1 (+ близнец) → S6 → S8 `notAppended` → E1.
- **«append ставит в начало / заменяет / ставит под список»** → S3 R2 → S5 R3 (`top32`, `before32`, `after32`, `lostItems`) → S8 `notLast`.
- **«Без append текст не запишешь» / «после append элемент уже не тот»** → S3 R3 (+ близнец с классом).
- **«querySelector тоже делает элемент»** → S5 R1 `qsFound` / `findNotMake`.
- **Имя тега без кавычек, с уголками, с опечаткой** → S6, место 1 (`boxNotTag`, `angle`, `tagChat`) → S7 R2 → S8 `boxNotTag8`, `angle8`.
- **Родитель и новый элемент местами** → S6, места 2–3 → S7 R1 → S8 `hier8`.
- **Один элемент на много имён** → S4, запуск 2 → S7 R3 → S8 `oneLoop` / `oneClick`.
- **Текст в кавычках вместо коробки в `append`** → S6, место 3 `strChild`.

**Ситуация и роль:**
- Мост Урока 31 (ожидается): анкету теперь отправляют и проверяют.
- Следующий шаг турнира «Kodi Run»: принятый игрок должен **появиться в списке участников**. Но в `index.html` в списке только Madina и Kodi, а список сам не растёт.
- Ученик — программист игры:
  - разбирается, куда пропал новый пункт;
  - делает пункты и сообщения кодом;
  - строит список из массива;
  - чинит три списка;
  - собирает свой по карточке.
- Коди уверен: «createElement создаёт элемент прямо на странице — он просто где-то внизу, за краем».

**Финал (payload):**
- своя программа S8 — карточка и код (текстом, в голос не идёт);
- то, что ученик напечатал в поле страницы в S1, нигде не сохраняется;
- по каждому заданию — сам / с помощью / не сделал.

## 2. Дуга (9 экранов)

| Экран | Тип | Что |
|---|---|---|
| S1 | HOOK | турнир: анкета уходит, а новый игрок в списке не появляется; код Коди с `createElement` без `append`; загадка |
| S2 | показ | `createElement` → `textContent` → `append`: где новый пункт после каждой строки; `span` в заголовке (2 запуска) |
| S3 | повторение | «Что будет на странице?» — мини-страницы, 3 раунда + близнецы; разгадка в R1 |
| S4 | показ | список из массива: `createElement` в цикле против одного `createElement` до цикла (2 запуска) |
| S5 | сам | Fill, 3 раунда: команда `createElement`, свойство `textContent`, команда `append` |
| S6 | закрепление | чат «Kodi chat»: собери сообщение по нажатию (сборка, 3 места, скрытая серия) |
| S7 | перенос | найди и почини (FixLine, 3 раунда: весь список пропал; пункт без точки; один пункт вместо трёх) |
| S8 | самостоятельно | свой список по карточке («Jamoa» / «Urinishlar» / «Medal»), без образца, видимые условия «готово», скрытая проверка |
| E1 | итог | «Keyingi dars: <Урок 33 «Удаляем элементы: remove»>» |

- **Тройки:**
  - «`createElement` — только в «Памяти»»: S1 → S2 → S3 R1 → S5 R1 → S6 (место 1), перенос — S8;
  - «`append` — внутрь, в конец»: S2 → S3 R2 → S5 R3 → S6 (места 2–3) → S7 R1, перенос — S8;
  - «коробка хранит сам элемент»: S2 → S3 R3 → S5 R2;
  - «новый элемент — новый `createElement`»: S4 → S6 (в функции, при каждом нажатии) → S7 R3, перенос — S8 «Jamoa» и «Urinishlar».
- **Типы заданий:** живой код с настоящим вводом (S1) → выбор мини-страницы (S3) → Fill (S5) → сборка (S6) → Debug & Fix (S7) → своя работа (S8). Соседние задания одного типа не повторяются.
- **Разгадка** — в S3 R1, на третьем экране из девяти: ученик предсказывает, запуск показывает правду (как в Уроках 27–30). В S2 видно, что после строки 2 на странице ничего нет, но Коди в показе ещё не признаёт ошибку — так же S2 Урока 27 показал `start` без скобок.
- **`append` в цикле — вводится** (S4 показом, S7 R3, S8 «Jamoa»). Обоснование:
  - «страница растёт сама» по-настоящему видна только на нескольких элементах из данных;
  - цикл по массиву ученик знает с Уроков 19–20, нового синтаксиса нет;
  - ловушка «один `createElement` до цикла» — самая частая ошибка темы. Она объясняет главное свойство `append`: элемент один и переставляется, а не копируется. Это же нужно Уроку 33: `remove` убирает именно этот элемент.

  Нагрузку держим так: цикл в S4 и S8 печатный, ученик пишет только тело.

## 3. Карточки экранов

### Общее для всех экранов

**Раскладка** — как в Уроках 28–30:
- вкладки `index.html` · `style.css` · `script.js`;
- окно Chrome со страницей;
- DevTools под страницей: Elements · Konsol · Hodisalar (вкладка Hodisalar — только на экранах с событиями: S1, S6, S8 «Urinishlar»);
- «Память»;
- «Hisob».

**Страницы** (uz). Тексты — из `OUT` своего языка, `id` и `class` — английские во всех языках. Каждая страница — вариант `runSet`, сбрасывается при входе и при запуске.
- «Turnir» (S1) — анкета Урока 30 плюс список участников:
  ```
  <h1>Kodi Run turniri</h1>
  <form id="reg">
    <input id="name" placeholder="Ismingiz">
    <button id="send">Yuborish</button>
  </form>
  <ul id="players">
    <li>Madina</li>
    <li>Kodi</li>
  </ul>
  ```
  Списка сложности нет — экономим место.
- «Ishtirokchilar» (S2–S5, S7) — без анкеты:
  ```
  <h1>Kodi Run turniri</h1>
  <ul id="players">
    <li>Madina</li>
    <li>Kodi</li>
  </ul>
  ```
- «Kodi chat» (S6) и страницы карточек S8 — в их карточках.

**`style.css`** — меню Урока 26 без изменений (`.active` — золотой фон и оранжевая рамка).

**Новое на экране:**
- **Элемент вне страницы.**
  - После `createElement` в «Памяти» — коробка-элемент (синяя рамка Урока 23), но рамка **пунктирная**, рядом печатная пометка `JE_UI.detached` («sahifada emas» / «не на странице» / “not on the page”).
  - Значение — как в консоли Chrome: `<li></li>`, после записи текста — `<li>Ali</li>`.
  - Elements и страница не меняются.
- **`append`.**
  - Рамка коробки становится сплошной, пометка гаснет.
  - В Elements новая строка внутри родителя, последней, `is-new`; на странице новый пункт с `is-ch`.
  - В показах (S2, S4) — ещё и **перелёт**: копия пункта на миг летит из «Памяти» на место в списке.
- **Перестановка.** Если элемент уже на странице, `append` переносит его: прежняя строка в Elements на миг зачёркнута (`is-old`), новая — `is-new`.
- **«Hisob»:**
  - `document.createElement("li") → <li></li>` + `JE_UI.detached`;
  - `li.textContent ← "Ali"` (ярлык вне страницы — тег, с `#id` / `.class`, если они есть);
  - `ul#players.append(li)` + `JE_UI.appended` («sahifaga qo'yildi» / «поставлен на страницу» / “put on the page”);
  - при перестановке — `JE_UI.moved` («joyi o'zgardi» / «переставлен» / “moved”).
- **Автопереключение DevTools** — правило Уроков 26–30 плюс одно: изменились дети элемента (`append`, перестановка) → Elements.

**Кто действует:**
- **S1** — ученик сам, по-настоящему (печатает и отправляет).
- **Показы (S2, S4)** — строки идут сами, курсор не нужен.
- **S6 и карточка «Urinishlar»** — серия нажатий Урока 27 (`clickSeries`), затем таблица `UI.pickTable` («что сделали» · `UI.expected` · `UI.got`). В «получилось» — пункты списка (чата) по порядку.
- **Задания без событий** — после проверки один запуск; при неудаче — таблица из одной строки `UI.runRow` («Kod ishga tushirildi»): какие пункты нужны и какие вышли.
- **После проверок с событиями** страница живая (`UI.tryClick` Урока 27), не оценивается.

**Голос:**
- символов нет; `createElement`, `textContent`, `append`, `li`, `span`, `p` — как написаны;
- «перед точкой», «в скобках», «в кавычках» — словами;
- то, что напечатал ученик, не звучит никогда;
- имена из `OUT` звучат.

**Сброс:** каждый запуск и вход на экран начинаются с файла: страница, «Память», журналы пустые.

**Раунды:** `lad.clear()`, `zwOdd`.

**Поля:**
- «успех до причин»; успех — **по странице после запуска (и серии)**, а не по тексту кода;
- `v` — после trim, «;» в конце срезается, «умные» кавычки — как обычные;
- `CYR_JS` — кириллица вне кавычек;
- `cyrTag` — кириллица в кавычках `createElement(…)` или `querySelector(…)`. Тексты в других кавычках могут быть на любом языке: в RU имена русские;
- «Cannot access … before initialization» вне названных случаев и другие ошибки выполнения → `other` / `other8`.

### S1 · HOOK «Новый игрок не появился» (живой код, 3 шага по одному действию; загадка)

«Память» и «Hisob» на этом экране свёрнуты (как S1 Урока 27). Elements на ноутбуке виден, на телефоне вкладка — Hodisalar.

**Шаг 1.**
- В `script.js` уже код (печатно, известное из Урока 30):
  ```
  let form = document.querySelector("#reg");
  let nameInp = document.querySelector("#name");
  let list = document.querySelector("#players");
  function send(event) {
    event.preventDefault();
  }
  form.addEventListener("submit", send);
  ```
- Код уже запущен, статус «Kod tugadi · sahifa kutyapti».
- `ask`: «Запиши имя и отправь анкету».
- Засчитывается любая отправка — кнопкой или Enter, с именем или без. Страница остаётся, в Hodisalar `submit · forma → send`, список прежний.
- `say[0]` (стык с Уроком 31; первая фраза сверяется с мостом E2 Урока 31, п. 6):
  - uz «Anketani yuborishni ham, tekshirishni ham o'rgandik. Endi keyingi qadam: yangi o'yinchi ishtirokchilar ro'yxatida paydo bo'lishi kerak. Ismingizni yozib, anketani yuboring!»
  - ru «Отправлять анкету и проверять её мы уже умеем. Теперь следующий шаг: новый игрок должен появиться в списке участников. Напиши имя и отправь анкету!»
  - en “We can already send the form and check it. Now the next step: a new player has to show up in the list of players. Type a name and send the form!”
- `say[1]` после отправки:
  - uz «Anketa ketdi, sahifa joyida — buni bilamiz. Lekin ro'yxatda yangi o'yinchi yo'q. index.html faylida faqat ikki band bor, ro'yxat o'z-o'zidan o'smaydi.»
  - ru «Анкета ушла, страница на месте — это мы умеем. Но в списке новичка нет. В index.html всего два пункта, и сам список не вырастет.»
  - en “The form went off and the page stayed put. We know that. But there’s no new player in the list. index.html has only two items, and the list won’t grow by itself.”

**Шаг 2.**
- В функцию влетают две строки Коди (`is-new`):
  ```
    let li = document.createElement("li");
    li.textContent = nameInp.value;
  ```
- `say[2]`:
  - uz «Mana mening kodim. createElement — yangi element yaratadi. Yangi li bandini yarataman va unga ismni yozaman. Ishga tushiring!»
  - ru «А вот мой код. createElement создаёт новый элемент. Создаю новый пункт li и пишу в него имя. Запусти!»
  - en “Here’s my code. createElement creates a new element. I make a new li item and write the name into it. Run it!”
- `ask`: «Запусти код». Запуск: метка `submit` у формы.

**Шаг 3.**
- `ask`: «Отправь анкету ещё раз».
- Ученик отправляет. В Hodisalar `submit · forma → send`, строки функции горят по очереди; список прежний, Elements не меняется.
- После отправки поле теряет фокус (клавиатура закрывается). Звучит `riddle`:
  - uz «Yana jimjitlik… Ro'yxat o'sha-o'sha. Hmm, band yaratildi-ku! Demak, u sahifada bor, faqat qayerdadir eng pastda, ko'rinmay qolgandir. Men aminman: createElement elementni to'g'ridan-to'g'ri sahifada yaratadi. Haqmanmi? Dars davomida tekshiramiz.»
  - ru «Опять тишина… Список прежний. Хм, но пункт-то создан! Значит, он на странице, просто где-то в самом низу, за краем. Я уверен: createElement создаёт элемент прямо на странице. Прав ли я? Проверим по ходу урока.»
  - en “Silence again… The list hasn’t changed. Hmm, but the item was created! So it’s on the page, just somewhere way down at the bottom, out of sight. I’m sure: createElement creates the element right on the page. Am I right? Let’s check as we go.”
- `askDone` (печатно): «Topishmoq: createElement yangi elementni o'zi sahifaga qo'yadimi?» / «Загадка: createElement сам ставит новый элемент на страницу?» / “Riddle: does createElement put the new element on the page by itself?”

**Почему тексты не врут:**
- `preventDefault` уже стоит, поэтому страница правда остаётся при любой отправке;
- без `append` список правда не меняется при любом имени, в том числе пустом;
- `riddle` — неверная догадка Коди, а не утверждение урока.

**Журнал:** `hook-send32` — число отправок (не оценка; напечатанное не пишется).

### S2 · SHOW «Создать, подписать, поставить» (RunShow, 2 запуска, `useShowHelp` → `C.s2.help`)

`say`:
- uz «Keling, kodni qatorma-qator ko'ramiz. Har qatordan keyin qarang: yangi band qayerda — Xotirada, sahifada yoki Elements bo'limida?»
- ru «Разберём код по строкам. После каждой смотри: где новый пункт — в «Памяти», на странице или в Elements?»
- en “Let’s go through the code line by line. After each one, look: where is the new item — in Memory, on the page, or in Elements?”

**Запуск 1** (страница «Ishtirokchilar»):
```
let list = document.querySelector("#players");
let li = document.createElement("li");
li.textContent = "Ali";
list.append(li);
```
- строка 1 — коробка `list` (сплошная рамка);
- строка 2 — коробка `li` с пунктирной рамкой, `<li></li>`, «sahifada emas»; страница и Elements без изменений;
- строка 3 — `<li>Ali</li>`, всё ещё «sahifada emas»;
- строка 4 — перелёт: «Ali» встаёт последним в список, Elements `is-new`, рамка сплошная.

**Запуск 2** (`is-new` у строк 2–4):
```
let title = document.querySelector("h1");
let year = document.createElement("span");
year.textContent = " 2026";
title.append(year);
```
В конце заголовка появляется « 2026» (внутри `h1`, в той же строке); в Elements — `<h1>Kodi Run turniri<span> 2026</span></h1>`.

**Остановки и речь:**

| Запуск | Остановка | Ключ | uz | ru | en |
|---|---|---|---|---|---|
| 1 | после строки 2 | `steps[0]` | «createElement, ya'ni «element yarat». Qavs ichida qo'shtirnoqda teg nomi: li, ro'yxat bandi. Qarang: Xotirada yangi band paydo bo'ldi. Sahifada va Elements bo'limida esa hozircha hech narsa yo'q.» | «createElement — то есть «создай элемент». В скобках, в кавычках, — имя тега: li, пункт списка. Смотри: в «Памяти» появился новый пункт. А на странице и в Elements пока ничего.» | “createElement means ‘create an element’. In the brackets, in quotes, is the tag name: li, a list item. Look: a new item appeared in Memory. But on the page and in Elements there’s nothing yet.” |
| 1 | после строки 3 | `steps[1]` | «textContent bizga tanish: bandga Ali deb yozildi. Lekin band hamon faqat Xotirada turibdi.» | «textContent нам знаком: в пункте теперь Ali. Но пункт всё ещё только в «Памяти».» | “We know textContent: the item now says Ali. But it’s still only in Memory.” |
| 1 | после строки 4 | `steps[2]` | «append, ya'ni «qo'sh». Nuqtadan oldin kim tursa, o'sha yangi bandni oladi va uni eng oxiriga qo'yadi. Ana endi Ali sahifada ham, Elements bo'limida ham bor!» | «append — то есть «добавь». Тот, кто перед точкой, берёт новый пункт и ставит его в самый конец. Вот теперь Ali и на странице, и в Elements!» | “append means ‘add’. Whoever stands before the dot takes the new item and puts it at the very end. Now Ali is on the page and in Elements too!” |
| 2 | после строки 4 | `steps[3]` | «Yaratish mumkin istalgan tegni, qo'yish mumkin istalgan elementga. append yangisini ichkariga, eng oxiriga joylaydi: yil sarlavhaning oxirida chiqdi.» | «Создавать можно любой тег, а ставить — в любой элемент. append кладёт новое внутрь, в самый конец: год встал в конце заголовка.» | “You can create any tag and put it into any element. append places the new one inside, at the very end: the year landed at the end of the heading.” |

Паузы между репликами — не больше ~6 с анимации (`useIdleCoach`).

**Помощь 1-2-3** (`C.s2.help`):
1. «Смотри на «Память» и на Elements после каждой строки: где новый пункт?»
2. «createElement делает новый элемент — пока только в «Памяти». textContent пишет в него текст. append ставит его внутрь того, кто перед точкой, в самый конец.»
3. «В жизни: открытка. Купил, подписал — а друг её не увидит, пока не отправишь. Отправить — это append.»

**Журнал:** нет.

### S3 · PREDICT «Что будет на странице?» (выбор мини-страницы + `useTwins`; разгадка в R1)

**Что видно:** код раунда в `script.js`, четыре мини-страницы (список после запуска), `ask`: «Выбери, какой станет страница». После выбора — запуск по строкам, затем реакция.

**R1 — без `append`** (разгадка):
```
let list = document.querySelector("#players");
let li = document.createElement("li");
li.textContent = "Ali";
```

| № | Мини-страница | Ключ |
|---|---|---|
| 0 | Madina · Kodi · Ali | `atEnd` |
| 1 | Madina · Kodi | **верный** |
| 2 | Ali · Madina · Kodi | `atTop` |
| 3 | красная строка | `error` |

- `no.atEnd`: «Пункт создан и подписан, но в коде нет строки, которая ставит его в список.»
- `no.atTop`: «Пункт никуда не поставили — ни в начало, ни в конец.»
- `no.error`: «Красного нет: создать элемент и записать текст можно и без страницы.»
- `riddle` после запуска (при любом выборе):
  - uz «Mana qayerda adashganman! createElement faqat elementni yaratadi: u Xotirada, «sahifada emas» degan belgi bilan turibdi. Elements bo'limida u yo'q, demak sahifaning pastida ham yo'q. Sahifaga u faqat append qo'ygandagina chiqadi.»
  - ru «Вот где я ошибся! createElement только создаёт элемент: он в «Памяти», с пометкой «не на странице». В Elements его нет — значит, и внизу страницы тоже. На страницу он попадёт, только когда его поставит append.»
  - en “So that’s where I went wrong! createElement only creates the element: it’s in Memory, marked ‘not on the page’. It’s not in Elements, so it’s not at the bottom of the page either. It gets onto the page only when append puts it there.”
- **Близнец** (страница «Kodi chat»): `let p = document.createElement("p"); p.textContent = "Siz: Salom!"; p.classList.add("active");`. Варианты: чат прежний (**верный**) · золотое сообщение в конце · сообщение в начале · красное. `twin.why`: «Даже золотой класс не ставит элемент на страницу — без append он остаётся в «Памяти».»

**R2 — куда ставит `append`:** код R1 + строка 4 `list.append(li);`.

| № | Мини-страница | Ключ |
|---|---|---|
| 0 | Ali · Madina · Kodi | `atTop` |
| 1 | Madina · Kodi · Ali | **верный** |
| 2 | Madina · Ali | `replace` |
| 3 | список Madina · Kodi, под ним «Ali» без точки | `outside` |

- `no.atTop`: «append ставит в конец — после последнего пункта.»
- `no.replace`: «append ничего не заменяет: старые пункты остаются, новый встаёт после них.»
- `no.outside`: «append ставит внутрь того, кто перед точкой, — внутрь списка, поэтому у Ali есть точка.»
- `why`: «Новый пункт встал последним: append — в самый конец.»
- **Близнец** («Kodi chat»): `chat.append(p)` → новое сообщение под «Kodi: Salom!» (**верный**) · над ним · вместо него · вне чата.

**R3 — текст после `append`:**
```
let list = document.querySelector("#players");
let li = document.createElement("li");
list.append(li);
li.textContent = "Ali";
```

| № | Мини-страница | Ключ |
|---|---|---|
| 0 | Madina · Kodi · пустой пункт с точкой | `emptyLi` |
| 1 | Madina · Kodi · Ali | **верный** |
| 2 | Madina · Kodi | `none` |
| 3 | красная строка | `error` |

- `no.emptyLi`: «Пустым пункт был только миг: следующая строка записала текст в тот же элемент, что уже стоит на странице.»
- `no.none`: «append уже поставил пункт в строке 3.»
- `no.error`: «Красного нет: в коробке тот же элемент, писать в него можно и после append.»
- `why`:
  - uz «li qutisida elementning o'zi turibdi. U allaqachon sahifada, shuning uchun keyin yozilgan matn ham shu yerda ko'rinadi.»
  - ru «В коробке li лежит сам элемент. Он уже на странице, поэтому текст, записанный после, виден там же.»
  - en “The li box holds the element itself. It’s already on the page, so text written afterwards shows up right there.”
- **Близнец** («Kodi chat»): `chat.append(p); p.classList.add("active");` → золотое сообщение в конце (**верный**).

**Ход R3** — на мини-странице и на настоящей сначала на миг пустой пункт, затем «Ali» (`is-ch`).

**Почему тексты не врут:**
- варианты фиксированы, реакция привязана к выбранной картинке;
- без `append` Chrome правда ничего не меняет на странице;
- после `append` запись в тот же объект видна на странице;
- `atEnd` / `atTop` в R1 не утверждают, что пункт на странице.

**Журнал:** `predict-create`: `riddleAnswer` (R1), `twinMisses`, по раундам `firstTry`.

### S4 · SHOW «Список из массива» (RunShow, 2 запуска, `LoopCode` с меткой круга, `useShowHelp` → `C.s4.help`)

`say`:
- uz «Turnirga birdaniga uch o'yinchi yozildi. Ularni bittalab qo'lda qo'shamizmi? Yo'q — sikl bor!»
- ru «На турнир записались сразу трое. Добавлять каждого руками? Нет — есть цикл!»
- en “Three players signed up at once. Add each one by hand? No — we have a loop!”

**Запуск 1:**
```
let list = document.querySelector("#players");
let names = ["Ali", "Vali", "Sardor"];
for (let i = 0; i < names.length; i++) {
  let li = document.createElement("li");
  li.textContent = names[i];
  list.append(li);
}
```
На каждом круге в «Памяти» новая коробка `li` (пунктир → сплошная), перелёт, список растёт: Madina · Kodi · Ali · Vali · Sardor. Первые круги — обычным темпом, третий быстрее.

**Запуск 2** — строка `createElement` вынесена до цикла (`is-new`):
```
let list = document.querySelector("#players");
let names = ["Ali", "Vali", "Sardor"];
let li = document.createElement("li");
for (let i = 0; i < names.length; i++) {
  li.textContent = names[i];
  list.append(li);
}
```
- Круг 1 — «Ali» встаёт в конец.
- Круг 2 — тот же пункт становится «Vali» (`is-ch`); `append` переставляет его на то же место (`JE_UI.moved`, в Elements `is-old` → `is-new` на одной строке).
- Круг 3 — «Sardor». Итог: Madina · Kodi · Sardor.

**Остановки и речь:**

| Запуск | Остановка | Ключ | uz | ru | en |
|---|---|---|---|---|---|
| 1 | после круга 1 | `steps[0]` | «Birinchi aylanish: yangi band, massivdan ism — va ro'yxatning oxiriga.» | «Первый круг: новый пункт, имя из массива — и в конец списка.» | “First lap: a new item, a name from the array, and onto the end of the list.” |
| 1 | после цикла | `steps[1]` | «Uch aylanish — uchta createElement — uchta yangi band. Ism yuzta bo'lsa ham, kod o'sha-o'sha.» | «Три круга — три createElement — три новых пункта. Хоть сто имён — код тот же.» | “Three laps, three createElement calls, three new items. Even with a hundred names, the code stays the same.” |
| 2 | после круга 2 | `steps[2]` | «Qarang: yangi band yo'q — Ali Vali'ga aylandi. Quti bitta, undagi element ham bitta.» | «Смотри: нового пункта нет — Ali превратился в Vali. Коробка одна, и элемент в ней один.» | “Look: no new item — Ali turned into Vali. There’s one box, and one element in it.” |
| 2 | после цикла | `steps[3]` | «Bitta createElement — bitta element. append uni nusxalamaydi: element faqat bitta joyda tura oladi. Yangi band kerakmi — yangi createElement kerak.» | «Один createElement — один элемент. append его не копирует: элемент может стоять только в одном месте. Нужен новый пункт — нужен новый createElement.» | “One createElement, one element. append doesn’t copy it: an element can be in only one place. Need a new item? You need a new createElement.” |

**Помощь 1-2-3** (`C.s4.help`):
1. «Сколько раз выполнилась строка с createElement — и сколько новых пунктов появилось?»
2. «Каждый createElement — новый элемент. append ставит элемент на место, а если он уже стоит — переставляет, а не копирует.»
3. «В жизни: стул можно носить из комнаты в комнату, но в двух комнатах сразу его не будет. Нужно три стула — бери три.»

**Журнал:** нет.

### S5 · LEVEL-1 «Новый игрок в списке» (Fill, GapTask, 3 раунда; проверка — запуск и страница)

Страница «Ishtirokchilar». `say`:
- uz «Endi navbat sizga! Har safar bitta bo'sh joy — va yangi o'yinchi ro'yxatga kirishi kerak.»
- ru «Теперь ты! Каждый раз одно пустое место — и новый игрок должен попасть в список.»
- en “Your turn! One blank each time, and a new player has to get into the list.”

**R1 — команда создания.**
```
let list = document.querySelector("#players");
let li = document.¤("li");
li.textContent = "Ali";
list.append(li);
```
- `goal`: «Kerak: ro'yxat oxirida yangi o'yinchi — Ali». `ask`: «Впиши команду, которая создаёт элемент».
- **Успех:** в списке Madina · Kodi · Ali (новый `li`), ошибки нет.
- **Причины по порядку:**
  1. `empty`;
  2. `CYR_JS`;
  3. в поле есть кавычка, `(`, `)`, `.`, `;` или пробел → `whole32`: «Сюда — только имя команды: document с точкой и скобки уже есть»;
  4. без учёта регистра — `createelement`, но не ровно (TypeError «… is not a function») → `caseCreate`: «Красное: такой команды нет. Имя пишут буква в букву — createElement, E большая»;
  5. ровно `querySelector` → `qsFound`: «querySelector не делает новое, а находит готовое: он нашёл пункт Madina, переписал его текст и переставил в конец. Madina пропала. Новый элемент делает другая команда»;
  6. `querySelectorAll`, `getElementById`, `getElementsByTagName`, `getElementsByClassName`, `getElementsByName` → `findNotMake`: «Эта команда ищет то, что уже есть на странице, а не делает новое. Нужна команда, которая создаёт элемент»;
  7. ровно `createTextNode` → `textNode`: «Это команда для кусочка текста, а не для пункта: Ali стоит без точки. Пункт li делает другая команда»;
  8. другой TypeError «… is not a function» → `noMethod32`: «У document нет такой команды. Нужна та, что создаёт элемент»;
  9. `other`.
- **Подсказки:**
  1. «Какая команда не ищет готовое, а делает новый элемент?»
  2. «Как по-английски «создай элемент» — двумя словами слитно, второе с большой буквы?»
  3. Образец `let card = document.createElement("div");`.

**R2 — текст нового пункта.**
```
let list = document.querySelector("#players");
let li = document.createElement("li");
li.¤ = "Vali";
list.append(li);
```
- `goal`: «Kerak: ro'yxat oxirida Vali». `ask`: «Впиши свойство для текста».
- **Успех:** последний пункт — «Vali». Молча засчитываются `textContent`, `innerText`, `innerHTML` (как в Уроке 25).
- **Причины по порядку:**
  1. `empty`;
  2. `CYR_JS`;
  3. в поле есть `=`, кавычка, `(`, `;`, `.` или пробел → `whole32b`: «Сюда — только имя свойства: знак равно и текст уже есть»;
  4. без учёта регистра — `textcontent`, но не ровно → `caseProp`: «Пункт появился пустым: с другой буквой JavaScript заводит своё свойство. Имя пишут буква в букву — textContent, C большая»;
  5. ровно `value` → `valueLi`: «Пункт появился пустым: value бывает у полей ввода. Текст внутри элемента пишут другим свойством»;
  6. `id`, `className`, `classList`, `title` → `attrNotText`: «Пункт появился пустым, а в Elements у него новый атрибут. Текст внутри пишут другим свойством»;
  7. другое имя → `emptyLi`: «Пункт появился, но пустой: у этого свойства текста нет. Вспомни, каким свойством писали текст на страницу»;
  8. `other`.
- **Подсказки:**
  1. «Пункт появится — а что в нём прочитает игрок?»
  2. «Каким свойством мы писали текст в элемент на странице — в уроке про текст?»
  3. Образец `card.textContent = "Yangi";`.

**R3 — команда, которая ставит.**
```
let list = document.querySelector("#players");
let li = document.createElement("li");
li.textContent = "Sardor";
list.¤(li);
```
- `goal`: «Kerak: Sardor — ro'yxat oxirida». `ask`: «Впиши команду, которая ставит пункт в конец».
- **Успех:** Madina · Kodi · Sardor, ошибки нет. Засчитываются `append` и `appendChild`; после `appendChild` — `okChild`: «appendChild — старое имя, тоже работает. append короче и умеет больше».
- **Причины по порядку:**
  1. `empty`;
  2. `CYR_JS`;
  3. в поле есть `(`, `)`, `.`, кавычка, `;` или пробел → `whole32c`: «Сюда — только имя команды: скобки с li уже есть»;
  4. ровно `prepend` → `top32`: «prepend ставит в начало: Sardor встал первым. По заданию — в конец»;
  5. ровно `before` → `before32`: «before ставит пункт перед самим списком, а не внутрь — посмотри в Elements»;
  6. ровно `after` → `after32`: «after ставит пункт после списка, а не внутрь — посмотри в Elements»;
  7. после запуска в списке нет Madina или Kodi (`replaceChildren`, `replaceWith`) → `lostItems`: «Sardor на странице, но старые пункты пропали: эта команда заменила то, что было. Нужна та, что добавляет в конец»;
  8. без учёта регистра — `append` или `appendchild`, но не ровно → `caseAppend`: «Красное: команду пишут маленькими буквами — append»;
  9. ровно `push` → `push32`: «push — команда массива, у элемента её нет — красное. Пункт в конец списка ставит другая команда»;
  10. ровно `textContent` → `propCall32`: «textContent — свойство, его не вызывают со скобками — красное. Нужна команда, которая ставит пункт»;
  11. TypeError «… arguments required» (`insertBefore`, `insertAdjacentElement`) → `moreArgs32`: «Такая команда есть, но ей мало одного пункта — красное. Нужна та, которой хватает одного»;
  12. другой TypeError «… is not a function» → `noMethod32c`: «У списка нет такой команды. Нужна та, что ставит внутрь, в конец»;
  13. `other`.
- **Подсказки:**
  1. «Пункт готов — но где он сейчас? Кто поставит его в список?»
  2. «Как по-английски «добавь в конец» — одним коротким словом?»
  3. Образец `chat.append(msg);`.
- **После R3:** `C.s5.ok`: «Создали, подписали, поставили — три шага, и игрок в списке!»

**Почему тексты не врут:**
- решение — по строке поля и по странице после чистого запуска;
- `qsFound` описывает ровно то, что делает Chrome на этой странице: первый `li` — Madina;
- `textNode`: текстовый узел внутри `ul` правда без маркера;
- `valueLi`: у `li` Chrome хранит `value` числом, текст пуст; в движке — expando, текст тоже пуст;
- `before32` / `after32` говорят только об Elements, не о виде;
- `lostItems` — по странице;
- `moreArgs32` правдив: у `insertBefore` и `insertAdjacentElement` два обязательных аргумента.

**Журнал:** `fill-create`; по раундам `firstTry`, `depth`, `attempts`, `usedChild` (R3).

### S6 · LEVEL-2 «Чат Коди» (сборка — `BuildTokens`, 3 места; серия нажатий)

**Страница «Kodi chat»:**
```
<h1>Kodi chat</h1>
<div id="chat">
  <p>Kodi: Salom!</p>
</div>
<button id="send">Yuborish</button>
```

**Код:**
```
1 let chat = document.querySelector("#chat");
2 let btn = document.querySelector("#send");
3 function addMsg() {
4   let p = document.createElement(▢);
5   p.textContent = "Siz: Salom, Kodi!";
6   ▢.append(▢);
7 }
8 btn.addEventListener("click", addMsg);
```
- `goal`: «Kerak: har bosishda chatda yangi xabar». `ask`: «Собери функцию: каждое нажатие — новое сообщение в чате».
- `say` (смысл): «Чат Коди молчит. Собери три места — и каждое нажатие добавит сообщение.»
- **Кусочки** (перемешаны один раз, каждый — один раз): `"p"`, `chat`, `p`; лишние — `"<p>"`, `"chat"`, `btn`, `document`.
- **Ответ:** место 1 `"p"`, место 2 `chat`, место 3 `p`.

**Промахи (места заполняются по порядку; тексты описывают итог при верных остальных):**

| Место | Кусочек | Ключ | Смысл |
|---|---|---|---|
| 1 | `p` | `boxNotTag` | «Без кавычек p — имя коробки, а её эта же строка только заводит — будет красное. Имя тега пишут в кавычках» |
| 1 | `"<p>"` | `angle` | «Имя тега пишут без уголков — такое браузер не примет, будет красное» |
| 1 | `"chat"` | `tagChat` | «chat — это id, а не тег. Браузер сделает непонятный элемент с таким именем, а нужен абзац» |
| 1 | другие | `p1` | «Какой тег у сообщения в чате? Посмотри в index.html» |
| 2 | `document` | `docAppend` | «У страницы может быть только один главный элемент — будет красное. Сообщение ставят в чат» |
| 2 | `p` | `selfAppend` | «Абзац нельзя поставить в самого себя — будет красное» |
| 2 | `btn` | `btnAppend` | «Сообщение окажется внутри кнопки — кнопка вытянется. Ставить нужно в чат» |
| 2 | `"chat"` | `strAppend` | «У текста в кавычках нет append — будет красное. Нужна коробка чата» |
| 2 | другие | `p2` | «Кто должен принять новое сообщение?» |
| 3 | `"<p>"`, `"chat"` | `strChild` | «В чат попадёт текст из кавычек, а не новый абзац. Ставить нужно коробку с абзацем» |
| 3 | `chat` | `selfAppend2` | «Чат нельзя поставить в самого себя — будет красное» |
| 3 | `btn` | `btnMove` | «Кнопка переедет в чат: append переставит её. Ставить нужно новый абзац» |
| 3 | `document` | `docInside` | «document нельзя поставить внутрь элемента — будет красное» |
| 3 | другие | `p3` | «Что ставим — какая коробка хранит новое сообщение?» |

Кусочка `"p"` на месте 3 не бывает: на месте 1 он уже стоит.

- Второй промах на месте → `hints[1]`, третий → `hints[2]` (образец), четвёртый → `hintLit`.
- **Подсказки:**
  1. «Что делаем новым, куда ставим и что ставим?»
  2. «Какое имя тега у абзаца — и в кавычках ли оно? Кто стоит перед точкой у append, а кто — в скобках?»
  3. Образец:
     ```
     function addCard() {
       let card = document.createElement("div");
       card.textContent = "Yangi karta";
       board.append(card);
     }
     ```
- **После сборки:**
  - запуск: метка `click` у кнопки, статус «sahifa kutyapti», чат прежний;
  - видимая серия: 3 нажатия → 3 новых сообщения;
  - скрытая серия: 5 нажатий → 5;
  - таблица — все строки зелёные;
  - `ok`: «Каждое нажатие — новый абзац: createElement стоит внутри функции и работает при каждом нажатии.»

**Почему тексты не врут:**
- `createElement(p)` в строке `let p` правда даёт «Cannot access 'p' before initialization» при нажатии;
- `createElement("<p>")` — InvalidCharacterError;
- `createElement("chat")` — HTMLUnknownElement `<chat>`;
- `document.append(p)` — «Only one element on document allowed»;
- `p.append(p)` и `chat.append(chat)` — «The new child element contains the parent»;
- `"chat".append` — TypeError;
- `btn.append(p)` кладёт абзац в кнопку; `chat.append(btn)` переносит кнопку;
- `chat.append("<p>")` добавляет текст;
- `chat.append(document)` — HierarchyRequestError.

**Журнал:** `build-append`: `missesByPlace[3]`, `firstTry`, `depth`.

### S7 · CHECK «Найди и почини» (FixLine Уроков 11–30; 3 раунда)

**Ход:**
1. ученик нажимает строку;
2. выбирает одно из трёх исправлений;
3. запуск.

`why` звучит после верного исправления; третья ступень — `hint3Line` / `hint3`. В R3 исправление — перенос строки (как S7 Урока 15).

`say` (смысл): «Три списка участников сломались. Красного почти нигде нет — найди поломку по странице и Elements!»

Строка 1 во всех раундах — `let list = document.querySelector("#players");`.

**R1 — родитель и новый пункт местами (тихо, список пропал).**
```
2 let li = document.createElement("li");
3 li.textContent = "Ali";
4 li.append(list);
```
- Результат: весь список исчезает со страницы и из Elements; в «Памяти» `li` («sahifada emas») содержит `ul#players` (свёрнуто «…»).
- `goal`: «Kerak: ro'yxat oxirida Ali».
- **Исправления строки 4:**
  - верное: `list.append(li);`;
  - `li.append(li);` → `fixNo.self` (красное): «Пункт нельзя поставить в самого себя»;
  - `document.append(li);` → `fixNo.doc` (красное): «У страницы один главный элемент — место занято».
- Строки 1–3 → `msgOk`: «Эта строка верна. Беда там, где пункт ставят на страницу.»
- `why`: «Список пропал: append поставил весь список внутрь нового пункта, а пункт не на странице. Перед точкой — куда ставим, в скобках — что ставим.»

**R2 — опечатка в теге (тихо, пункт без точки).**
```
2 let li = document.createElement("il");
3 li.textContent = "Ali";
4 list.append(li);
```
- Результат: «Ali» в конце списка, без точки, в Elements `<il>Ali</il>`.
- **Исправления строки 2:**
  - верное: `document.createElement("li")`;
  - `document.createElement("ul")` → `fixNo.ul`: «Теперь это целый новый список — точки у Ali всё равно нет»;
  - `document.createElement("<li>")` → `fixNo.angle` (красное): «Уголки в имени тега браузер не принимает».
- Строки 1, 3 → `msgOk`; строка 4 → `msgOk4`: «Эта строка верна: append ставит пункт в конец. Посмотри в Elements, какой элемент создан.»
- `why`: «Тега il нет — браузер сделал непонятный элемент, и точки у него нет. Имя тега в createElement пишут точно, как в HTML: li.»

**R3 — один пункт на три имени (тихо).**
```
2 let names = ["Ali", "Vali", "Sardor"];
3 let li = document.createElement("li");
4 for (let i = 0; i < names.length; i++) {
5   li.textContent = names[i];
6   list.append(li);
7 }
```
- Результат: Madina · Kodi · Sardor.
- `goal`: «Kerak: uchta yangi o'yinchi — Ali, Vali, Sardor».
- **Исправления строки 3:**
  - верное: «перенести внутрь цикла, перед строкой 5» (показывается кодом);
  - «перенести после цикла» → `fixNo.after` (красное «Cannot access 'li' before initialization»): «Теперь пункт заводится после цикла, а цикл обращается к нему раньше»;
  - `let li = document.querySelector("li");` → `fixNo.qs`: «Теперь в коробке готовый пункт Madina: его текст меняется, а сам он переезжает в конец. Новых пунктов нет».
- Строка 5 → `msgOk5`: «Эта строка верна: каждому кругу — своё имя. Сколько пунктов создаётся?»
- Строка 6 → `msgOk6`: «Эта строка верна: append ставит пункт в конец. Сколько раз создаётся пункт?»
- Строки 1, 2, 4 → `msgOk`.
- `why`: «createElement был один — значит, и пункт один: append только переставлял его, а текст менялся. Новый пункт — новый createElement в каждом круге.»

**Подсказки:**

| Раунд | hint1 | hint2 |
|---|---|---|
| R1 | «Куда делся весь список? Посмотри в Elements.» | «Кто стоит перед точкой у append — и кто должен принимать новый пункт?» |
| R2 | «Ali появился — чем он не похож на остальных?» | «Какой тег у пунктов в Elements — и какой создаёт строка 2?» |
| R3 | «Сколько новых пунктов появилось — и сколько было кругов?» | «Сколько раз выполняется строка с createElement?» |

**Сверено:**
- R1: `li.append(list)` в Chrome переносит `ul` внутрь отдельного `li` без ошибки, список пропадает со страницы;
- R2: `<il>` — inline, в `ul` встаёт отдельной строкой без маркера;
- R3: `let li` после цикла — TDZ, правда красное;
- исходы раундов разные.

После R3 — `ok`: «Все три списка снова растут как надо!»

**Журнал:** `fix-append`: `lineMisses`, `fixMisses` по раундам.

### S8 · TRANSFER «Свой список» (OwnFn → 2 поля; образца нет до третьей ступени)

**Карточки** (предложение, вопрос 7). Выбор показывает пунктир «Kerak» и мини-картинку итога.

| Карточка | Страница (`index.html`) | Что нужно | Печатный код |
|---|---|---|---|
| «Jamoa» | `<h1>Jamoa</h1>`, `<ul id="team"></ul>` | после запуска в `#team` по пункту на каждое имя из `names`, по порядку | `let names = ["Ali", "Vali", "Sardor"];` · ¤1 · `for (let i = 0; i < names.length; i++) {` ¤2 `}` |
| «Urinishlar» | `<h1>Urinishlar</h1>`, `<ul id="tries"></ul>`, `<button id="go">Urinish</button>` | при запуске пусто; каждое нажатие — новый пункт «Urinish 1», «Urinish 2»… в конце | `let btn = document.querySelector("#go");` · ¤1 · `function addTry() {` ¤2 `}` · `btn.addEventListener("click", addTry);` |
| «Medal» | `<h1>Medallar</h1>`, `<ul id="medals"><li>Bronza</li><li>Kumush</li></ul>` | после запуска в конце `#medals` новый пункт «Oltin», золотой (класс `active`) | ¤1 · ¤2 |

- ¤1 — до 2 строк (найти список; в «Urinishlar» — ещё коробка счёта).
- ¤2 — до 4 строк.

`say` (смысл): «Твой список — образца нет! Выбери карточку и сделай так, чтобы новое появлялось само.»

**Условия «готово»** (печатно, по карточке):
- ☐ новый элемент делается через `createElement`;
- ☐ он стоит в списке с карточки — в конце;
- ☐ текст (у «Medal» — и класс) как на карточке;
- ☐ «Jamoa» — по пункту на каждое имя; «Urinishlar» — при запуске пусто, каждое нажатие — новый пункт; «Medal» — один новый пункт. И при второй проверке тоже.

**Проверка:**
- запуск; для «Urinishlar» — видимая серия из 3 нажатий;
- скрытая проверка:
  - «Jamoa» — печатная строка 1 подменяется на 4 других имени из `OUT`;
  - «Urinishlar» — серия из 5 нажатий;
  - «Medal» — страница, где в `#medals` три пункта.

**Успех:**
- ошибки нет ни при запуске, ни при нажатиях;
- в ¤1 или ¤2 есть `createElement`;
- дети списка после проверки — ровно как на карточке: тег `li`, тексты по порядку, у «Medal» — класс `active`;
- остальная страница прежняя;
- у «Urinishlar» после запуска список пуст;
- обе проверки.

Засчитывается любая запись с этим результатом: `appendChild`, `className`, шаблонная строка, счёт `++` внутри или `+ 1`.

**Причины по порядку.**

*До запуска:*
1. `empty1` / `empty2`.
2. `CYR_JS`; `cyrTag`: «В имени тега или в селекторе русские буквы. Теги и id пишут латиницей».
3. Нет `createElement` ни в каком регистре ни в ¤1, ни в ¤2:
   - есть `innerHTML` → `innerHtml32`: «innerHTML тоже меняет страницу, но превращает текст в теги — так легко сломать страницу. В этом уроке новый элемент делают через createElement»;
   - иначе → `noCreate`: «В этом уроке новый элемент делают так: document, точка, createElement, в скобках имя тега в кавычках».

*При запуске и нажатиях:*

4. SyntaxError → `syntax8`.
5. ReferenceError:
   - неизвестное имя стоит аргументом `createElement` → `boxNotTag8`: «В скобках createElement имя без кавычек — JavaScript ищет такую коробку. Имя тега пишут в кавычках»;
   - иначе «is not defined» → `name27`;
   - иначе → `other8`.
6. TypeError:
   - «Cannot read properties of null (reading …)» → `nullParent`: «Коробка списка пуста — null: селектор ничего не нашёл. Сравни его с id в index.html»;
   - `createElement` в другом регистре «is not a function» → `caseCreate`;
   - `append` в другом регистре «is not a function» → `caseAppend`;
   - `.push is not a function` → `push32`;
   - при нажатии, иначе → `clickType` (Урок 27);
   - иначе → `other8`.
7. InvalidCharacterError → `angle8`: «Такое имя тега браузер не принимает: пишут только буквы тега, без уголков и пробелов».
8. HierarchyRequestError → `hier8`: «Элемент нельзя поставить в самого себя или прямо в document. Новый элемент ставят в коробку списка».
9. Другая ошибка → `other8`.

*После проверки (видимой):*

10. «Urinishlar»: после запуска, до нажатий, в списке уже есть пункт → `runNow` (Урок 27).
11. Есть созданный элемент, который так и не попал на страницу, а список прежний → `notAppended`:
    - uz «Yangi element yaratildi, lekin sahifaga chiqmadi: uni hech qayerga qo'yishmadi. Uni ro'yxatga qo'ying.»
    - ru «Новый элемент создан, но на страницу так и не попал: его никуда не поставили. Поставь его в список.»
    - en “A new element was created, but it never made it onto the page: nobody put it anywhere. Put it into the list.”
12. Новые элементы появились не внутри списка с карточки → `wrongParent`: «Новый элемент появился не там: его место — внутри списка с карточки. Посмотри в Elements».
13. В списке, но порядок обратный или новый пункт не последний → `notLast`: «Новые элементы встают в начало, а по карточке — в конец».
14. В списке, но тег не `li` → `wrongTag`: «Новые элементы на месте, но тег у них не тот, что у пунктов списка. Посмотри в Elements».
15. Число пунктов:
    - «Jamoa»: один новый пункт с последним именем → `oneLoop`:
      - uz «Ro'yxatda bitta yangi band — oxirgi ism bilan. Bitta createElement — bitta element: append uni faqat joyidan siljitgan. Har aylanishda yangi band yarating.»
      - ru «В списке один новый пункт — с последним именем. Один createElement — один элемент: append лишь переставлял его. Делай новый пункт в каждом круге.»
      - en “There’s one new item in the list, with the last name. One createElement, one element: append only moved it around. Make a new item on every lap.”
    - «Urinishlar»: после трёх нажатий один пункт → `oneClick`: «В списке один пункт, хотя нажатий было три. Один createElement — один элемент: append лишь переставлял его. Новый пункт делай при каждом нажатии — внутри функции»;
    - иначе → `table32`.
16. Тексты:
    - все пустые → `emptyText`: «Пункты появились пустыми: текст в них не записали»;
    - «Jamoa»: в каждом пункте весь массив через запятую → `wholeArr32`: «В каждом пункте весь массив сразу. Нужно одно имя — names с индексом i»;
    - «Urinishlar»: все «Urinish 1», в ¤2 есть `let` → `resetInside` (Урок 27);
    - тексты совпадают с карточкой без учёта регистра и пробелов → `textNear`: «Почти: текст отличается от карточки буквой или пробелом. Сравни с карточкой»;
    - иначе → `table32`.
17. «Medal»: текст верен, класса `active` нет → `noClass32`: «Пункт на месте, а золотым не стал: у него нет класса active. Вспомни classList».
18. Иначе → `table32`: «Вышло не как на карточке. Посмотри на таблицу».

*Скрытая проверка:*

19. Видимая верна, скрытая нет:
    - «Jamoa»: тексты скрытой — прежние имена → `byHand32`: «Мы подставили другие имена, а в списке остались прежние: имена записаны руками. Бери имя из names по индексу i»;
    - иначе → `hidden32`: «Мы проверили ещё раз, по-другому, — вышло не то. Посмотри на таблицу».
20. `other8`.

**Таблица** — общий компонент `UI.pickTable`:
- «Jamoa» и «Medal» — одна строка `UI.runRow`;
- «Urinishlar» — строка на нажатие (`UI.clickRow`).

В «получилось» — тексты пунктов списка по порядку, класс; строки скрытой проверки — ниже, помечены.

**Почему тексты не врут:**
- `noCreate` — по обоим полям;
- `notAppended` — по движку: созданный элемент не подключён к документу;
- `oneLoop` / `oneClick` — только при одном новом пункте и нескольких именах (нажатиях);
- `wholeArr32` — `String(names)` правда даёт имена через запятую;
- `byHand32` — по признаку в скрытой проверке, ученик видит таблицу;
- `notLast` у «Jamoa» правдив: при `prepend` в пустой список порядок обратный;
- имена, тексты и код ученика не звучат.

**Чек-лист** — по условиям «готово» [0]–[3].

**Подсказки:**
1. «Какие три шага нужны, чтобы на странице появился новый пункт?»
2. «Какая строка находит список, какая делает новое, какая пишет текст и какая ставит в конец? И где должен стоять createElement, чтобы пунктов было столько, сколько нужно?»
3. Образец **другой карточки**:
   - ученику «Jamoa»:
     ```
     let log = document.querySelector("#log");
     let n = 0;
     ```
     и `n++; let p = document.createElement("p"); p.textContent = "Bosildi " + n; log.append(p);`;
   - ученикам «Urinishlar» и «Medal»: `let shop = document.querySelector("#shop");` и в цикле `let item = document.createElement("li"); item.textContent = goods[i]; shop.append(item);`.

**После успеха:**
- `ok`: «Список растёт сам — по данным или по нажатиям!»;
- `okChild`, если в коде `appendChild`;
- `store.j18Prog = { card, code }` — только при успехе.

**Журнал:** `own-create`: `card`, `code` (текстом, не озвучивается), `firstTry`, `depth`, `hiddenFail`.

### E1 · ACHIEVEMENT

**Видно:** страница карточки и программа ученика из `j18Prog`:
- «Jamoa» — запуск, пункты появляются по кругам;
- «Urinishlar» — курсор нажимает трижды;
- «Medal» — золотой пункт встаёт в конец.

Если `j18Prog` нет — запасная программа Коди «Jamoa», вместо `own` звучит `ownKodi`.

**Плашки** (`finalKeys`, печатно):

| Плашка | Цвет | Текст |
|---|---|---|
| `create` | `#7C3AED` | «document.createElement("li") — новый элемент, пока только в «Памяти»» |
| `text` | `#FA4F28` | «li.textContent = "Ali" — текст нового элемента, хоть до append, хоть после» |
| `append` | `#0FA38E` | «list.append(li) — элемент встаёт внутрь, в самый конец» |
| `one` | `#B45309` | «один createElement — один элемент; много — в цикле или по нажатию» |

**Речь** по порядку: `riddle` → `create` → `text` → `append` → `one` → `own` (или `ownKodi`) → мост.
- `riddle`:
  - uz «Esingizdami, men createElement elementni sahifada yaratadi degandim? Yo'q: u faqat Xotirada yaratadi. Sahifaga esa append qo'yadi.»
  - ru «Помнишь, я думал, что createElement создаёт элемент прямо на странице? Нет: только в «Памяти». А на страницу его ставит append.»
  - en “Remember how I thought createElement creates the element right on the page? Nope: only in Memory. append is what puts it on the page.”
- Плашки (речь короче печатного, без символов): «createElement yaratadi», «textContent yozadi», «append oxiriga qo'yadi», «bitta createElement — bitta element».
- `own`: «Вот твой список: код один, а новые пункты появляются сами.»
- **Мост** (`bridge`; в голосе нет номера урока и слова remove):
  - uz «Endi sahifa o'zi o'sadi: yangi elementlar koddan paydo bo'ladi. Lekin o'yinchi turnirdan chiqib ketsa-chi? Yoki chatda ortiqcha xabar qolsa? Elementni sahifadan qanday olib tashlaymiz? Buni keyingi darsda bilib olamiz!»
  - ru «Теперь страница растёт сама: новые элементы появляются из кода. А если игрок ушёл с турнира? Или в чате лишнее сообщение? Как убрать элемент со страницы? Узнаем на следующем уроке!»
  - en “Now the page grows by itself: new elements appear from code. But what if a player leaves the tournament? Or there’s an extra message in the chat? How do we take an element off the page? We’ll find out in the next lesson!”

**Внизу:**
- `UI.nextLesson` + `UI.next` (печатно): uz «Elementlarni o'chirish: remove» (от редактора) / ru «Удаляем элементы: remove» / en “Removing elements: remove”;
- кнопка «Завершить урок» → `p.finish`.

**META:** uz «32-dars. Elementlar yaratamiz: createElement va append» (от редактора) / ru «Урок 32. Создаём элементы: createElement и append» / en “Lesson 32. Creating elements: createElement and append”.

## 4. Итоговые данные (payload)
- **По каждому заданию** (S3, S5, S6, S7, S8) — `solved`:
  - **сам** — без промахов;
  - **с помощью** — наибольшая ступень 1–3 или был близнец;
  - **не сделал** — ушёл после третьей ступени без верного ответа.

  Плюс число попыток и причины ошибок по ключам.
- **S1** — `hook-send32` (не оценка).
- **S3** — `riddleAnswer`, `twinMisses`.
- **S5** — `usedChild`.
- **S8** — `hiddenFail`, `ownCreate` { `card`, `code` — текстом }.
- **`artifact`:** `{ type: 'js-create-element', code }`.
- **`store.j18Prog = { card, code }`** — только при успехе S8.
- Напечатанное в поле страницы S1 — ни в журнал, ни в payload, ни в голос.

## 5. Движок и экраны

**Основа:** слой DOM Уроков 23–30 (`dom.part.jsx`, `dom2.part.jsx`, `JE_EXT`), события и серии Урока 27, форма и `submit` Урока 30 (только S1), `LoopCode` Уроков 19–20.

**Дополнительно нужно:**
1. **`document.createElement(name)`:**
   - имя приводится к строчным (`"LI"` → `<li>`);
   - известные теги — свои элементы;
   - неизвестное допустимое имя (`il`, `chat`) — HTMLUnknownElement, `display: inline`;
   - недопустимое имя (`<li>`, `""`, с пробелом) → `Uncaught InvalidCharacterError: Failed to execute 'createElement' on 'Document': The tag name provided ('<li>') is not a valid name.` (сверить в Chrome: правила имён в 2025 смягчили, но `<` и пробел остаются недопустимыми);
   - без аргумента → `TypeError: Failed to execute 'createElement' on 'Document': 1 argument required, but only 0 present.`
2. **Элемент вне документа:**
   - полный элемент: `textContent`, `innerText`, `innerHTML`, `classList`, `style`, `id`, `append`, `addEventListener` работают;
   - `isConnected` / признак «на странице» для «Памяти» и проверок;
   - `console.log` — `<li>Ali</li>`, как у элемента на странице.
3. **Вставка, как в Chrome:**
   - `append(...nodes)` — элементы и строки (строка → текстовый узел); не-узлы — `String(x)` (`[object NodeList]`);
   - элемент уже в документе — переносится (снимается с прежнего места);
   - `appendChild(node)` — строка → `TypeError: … parameter 1 is not of type 'Node'.`;
   - `prepend`, `before`, `after`, `replaceChildren`, `replaceWith` — честно;
   - `insertBefore` / `insertAdjacentElement` с одним аргументом → «2 arguments required, but only 1 present.»;
   - HierarchyRequestError:
     - «Failed to execute 'append' on 'Element': The new child element contains the parent.» (сам в себя, предок в потомка);
     - «Failed to execute 'append' on 'Document': Only one element on document allowed.»;
     - «… Nodes of type '#document' may not be inserted inside nodes of type 'DIV'.» (сверить);
   - `createTextNode` — честно; текстовые узлы в Elements — как в Chrome (`"p"`).
4. **«Память»:**
   - коробка-элемент вне страницы — пунктир + `JE_UI.detached`;
   - на странице — сплошная;
   - у `let` внутри цикла — новая коробка на каждом круге;
   - большой вложенный элемент (`li` с `ul` внутри, S7 R1) сворачивается «…».
5. **Elements:**
   - вставленный узел — `is-new`, перенесённый — `is-old` на прежнем месте на миг;
   - пропавший целиком список (S7 R1) — строка `is-old`, затем нет.
6. **«Hisob»:** шаги `createElement → <тег></тег>` + `JE_UI.detached`; `<ярлык>.append(<имя>)` + `JE_UI.appended` / `JE_UI.moved`; запись свойства у элемента вне страницы с ярлыком по тегу.
7. **Перелёт** в показах (S2, S4): копия узла из «Памяти» к месту вставки, 400–600 мс. В заданиях — только `is-ch`.
8. **Автопереключение DevTools:** изменились дети элемента → Elements.
9. **Снимок для проверок:** у элемента-цели — дети (тег, текст, классы) по порядку; список созданных за проверку элементов с признаком «на странице»; после каждого нажатия серии — то же.
10. **`HTMLLIElement.value`** — у Chrome число (`li.value = "Vali"` → атрибут `value="0"`). Если движок держит expando, текст пункта всё равно пуст — `valueLi` правдив; отличие записать в случаях.
11. **Строки `UI`:** `UI.runRow` («Kod ishga tushirildi»), `UI.clickRow` (Урок 27), `JE_UI.detached`, `JE_UI.appended`, `JE_UI.moved`.
12. **Случаи для `test/cases.mjs`:**
    - `createElement("li")` без `append` — страница не меняется, `isConnected` false;
    - `createElement("LI")` → `<li>`; `createElement("il")` → неизвестный inline-элемент; `createElement("<li>")` / `("")` → InvalidCharacterError;
    - `append` в конец; запись `textContent` после `append` видна;
    - один элемент, `append` трижды в цикле → один пункт с последним текстом;
    - `li.append(list)` — список уходит со страницы без ошибки;
    - `li.append(li)`, `chat.append(chat)` — HierarchyRequestError contains the parent;
    - `document.append(li)` — «Only one element on document allowed»;
    - `chat.append(document)` — HierarchyRequestError #document;
    - `chat.append("p")` — текстовый узел; `list.append(document.querySelectorAll("li"))` — текст `[object NodeList]`;
    - `"chat".append(p)` — TypeError `"chat".append is not a function`;
    - `document.querySelector("li")` + `textContent` + `append` — первый пункт переименован и перенесён;
    - `createTextNode("li")` + запись `textContent` + `append` — текст без маркера;
    - `appendChild("x")` — TypeError parameter 1; `insertBefore(li)` — 2 arguments required;
    - `prepend` / `before` / `after` / `replaceChildren` / `replaceWith` — места в Elements;
    - `createElement(p)` в `let p = …` — ReferenceError before initialization;
    - `li.value = "Vali"` — текст пуст (и атрибут, если движок честен);
    - `textContent = names` → «Ali,Vali,Sardor»;
    - `createElement` внутри функции-слушателя — новый элемент на каждое нажатие.

**Нужно из экранов курса:**
- живой код S1 с настоящей отправкой (как S1 Урока 30), «Память» и «Hisob» свёрнуты;
- RunShow с перелётом (S2) и `LoopCode` (S4);
- Predict с мини-страницами-списками и близнецами (S3);
- GapTask с проверкой по странице и таблицей из одной строки (S5);
- `BuildTokens` с серией нажатий (S6);
- FixLine с переносом строки (S7 R3, как S7 Урока 15);
- OwnFn с двумя полями, сменой страницы и печатных строк по карточке, серией или скрытой страницей, чек-листом и `store.j18Prog` (S8);
- E1 с `finalKeys`.

**Раскладка 360×640.** CSS урока — после CSS Урока 31, последним — `../js1/jfix.css`. Риски:
- **Растущий список:** в S4 и S8 «Jamoa» скрытой проверки — до 6 пунктов. Окно страницы держит высоту и само доезжает до нового пункта; `h1` страницы мельче.
- **S1:** анкета, список и код из 9 строк. Окно кода листается к горящей строке. При открытой клавиатуре над ней — поле и кнопка, список свёрнут; после отправки поле теряет фокус, список снова виден.
- **«Память» с пунктирной коробкой:** пометка `JE_UI.detached` в той же строке, не переносится. В S7 R1 содержимое свёрнуто «…».
- **S3:** четыре мини-страницы по 2–3 строки — 2×2, текст не мельче 10 px.
- **S6:** код из 8 строк, чат, кнопка и 7 кусочков в две строки. Серия нажатий растит чат — окно чата листается к последнему сообщению.
- **S7 R3:** 7 строк, вариант «перенести внутрь цикла» — одной строкой.
- **S8:** до 2 + 4 строк в полях, печатные строки (до 4), карточки, чек-лист, таблица. С клавиатурой видны поле и кнопка проверки; «Память», DevTools, чек-лист и карточки прячутся.
- **Таблица S8 «Jamoa»** — в ячейке до 4 имён в строку через «·», перенос по словам.
- **Новые причины в панели:** `qsFound`, `oneLoop`, `innerHtml32`, `why` S7 R1 — самые длинные, проверить, что помещаются.

## 6. Что жду от предыдущих уроков (сверить при подтверждении)

**Урок 31 «Простая проверка формы»** (решения нет):
1. **Мост E2 Урока 31 → S1 `say[0]`.** S1 рассчитан на тему «анкета проверена и отправлена → теперь новое на странице появляется само». Первая фраза — «Отправлять анкету и проверять её мы уже умеем. Теперь следующий шаг…». Если мост Урока 31 задаёт вопрос («А куда деть принятого игрока?» и т. п.), первая фраза S1 повторяет его дословно, остальное не меняется.
2. **Страница.** S1 берёт анкету «Turnir» без списка сложности. Если Урок 31 закончил на другой странице или с другим текстом кнопки, меняется только `OUT` S1.
3. **Код проверки в S1 не показываю** (только `preventDefault`), чтобы код хука был короче. Если редактор и Урок 31 сочтут, что проверка должна остаться, — одна строка `if` в функции; на загадку это не влияет.
4. **Длина текста** (`length` у строки) — Урок 31 вводит её, если проверяет короткое имя. Урок 32 её не использует.

**Урок 30:**
1. `submit`, `event.preventDefault()`, метка `submit` у формы, «Hodisalar» — S1 берёт без объяснений.
2. Имена в `OUT` («Ali», «Madina», «Kodi»), `UI.formLbl`.

**Урок 27:** `clickSeries`, таблица, тексты `runNow`, `resetInside`, `clickType`, `name27`, `syntax8`, `other8` — ссылкой.

**Урок 26:** `.active` в `style.css` — «Medal» и близнецы S3.

**Урок 25:** `innerText` / `innerHTML` при записи засчитываются; `innerHTML` разбирает теги — это и есть основание причины `innerHtml32`.

**Уроки 18–20:** `push` у массива (причина `push32`); `LoopCode`, метка круга, `let` в цикле.

**Что передаю Уроку 33 «Удаляем элементы: remove»:**
- **Мост E1** — дословно выше: игрок ушёл с турнира, лишнее сообщение в чате. H2 Урока 33 (`h2Guess`) может опереться на любой из двух вопросов.
- **Известно:**
  - `createElement` — элемент сначала только в «Памяти» (пунктир, «sahifada emas»);
  - запись `textContent` / `classList` в новый элемент до и после `append`;
  - `append` — внутрь, в конец; переставляет, а не копирует;
  - один `createElement` — один элемент; новый — в цикле или в функции-слушателе;
  - `appendChild` засчитывался по результату.
- **Не учили:** `remove`, `prepend`, `before`, `after`, `replaceChildren`, `innerHTML` со строкой тегов, `cloneNode`, `document.body`.
- **Вид:** пунктирная коробка и `JE_UI.detached` — Урок 33 может показать, что после `remove` элемент снова «sahifada emas», если коробка его держит.
- **Payload:** `store.j18Prog = { card, code }` — для E2 Урока 33 (например, убрать пункт из своего списка).

## 7. Допущения и вопросы редактору

**Допущения:**
- **Загадка — «createElement сам ставит элемент на страницу».** Это главная мысль темы: создать и поставить — два разных шага. Разгадка — в S3 R1, по образцу Уроков 27–30. В S2 факт виден, но Коди его ещё не признаёт.
- **В S1 «Память» свёрнута** — иначе пометка «sahifada emas» сразу выдаёт ответ (как в S1 Урока 27 «Hisob» свёрнут).
- **`append` в цикле вводится** (п. 2): показ S4, починка S7 R3, карточка «Jamoa». Цикл печатный.
- **Названия других команд:**
  - `appendChild` — одна фраза `okChild` и только если ученик сам его написал. Он встречается в примерах в интернете и работает, наказывать за него нельзя;
  - `prepend` / `before` / `after` / `replaceChildren` — только как причины на вводе ученика;
  - `innerHTML` — причина в S8, где урок требует `createElement` (как Урок 27 требовал `addEventListener`); в S5 R2 молча засчитывается;
  - `insertBefore` — не называется, причина `moreArgs32` правдива без имени;
  - `remove` нигде не звучит.
- **Родитель** в речи не называется термином — «тот, кто перед точкой», «куда ставим». Термин «родитель» откладываю: в Уроке 33 у `remove` родителя перед точкой нет, поэтому термин лучше ввести там, если понадобится.
- **Проверка — по странице:** успех засчитывается по детям списка, а не по тексту кода, кроме требования `createElement` в S8.
- **9 экранов** — в норме темы JS (8–10).

**Вопросы редактору:**
1. **createElement** — «element yaratadi», «yangi element»; **append** — «qo'shadi» или «qo'yadi» («ro'yxatning oxiriga qo'yadi»)? В S2 «ya'ni «element yarat»» и «ya'ni «qo'sh»» — по одному разу на слово.
2. **Пометка «не на странице»** — печатно «sahifada emas», в речи «sahifada yo'q»? И «поставлен на страницу» — «sahifaga qo'yildi»?
3. **Пункт списка** — «ro'yxat bandi» / «band», как в HTML, теме 5? Точка-маркер — «nuqta»?
4. **«Тот, кто перед точкой — куда ставим, в скобках — что ставим»** — как сказать живо по-узбекски?
5. **Имена в `OUT`** для RU и EN (Ali, Vali, Sardor; скрытые — четыре других), «Urinish N», «Oltin», «Bronza», «Kumush»; ru «Попытка N», «Золото»; en “Try N”, “Gold”.
6. **Перелёт** в показах — нужна ли короткая фраза Коди при первом перелёте, или хватит `steps[2]`?
7. **Мост E1** — «olib tashlaymiz» без слова remove и без «o'chirish», чтобы не подсказать название следующего урока?
8. **`UI.next`** и **META** на узбекском — названия Уроков 32 и 33.
9. **S1 `say[0]`** — первую фразу сверим с мостом E2 Урока 31, когда он будет готов.

Вопросы редактору: (1) createElement / append — «yaratadi» и «qo'shadi» или «qo'yadi»; (2) «sahifada emas» печатно и в речи, «sahifaga qo'yildi»; (3) «ro'yxat bandi» / «nuqta»; (4) живая формула «перед точкой — куда ставим, в скобках — что ставим»; (5) имена и тексты `OUT` на трёх языках; (6) нужна ли реплика к перелёту; (7) мост E1 без remove и «o'chirish»; (8) uz-названия в `UI.next` и META; (9) первая фраза S1 — сверка с мостом E2 Урока 31.
