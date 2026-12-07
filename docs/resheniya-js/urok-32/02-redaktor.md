Агент: редактор узбекского · Область: Урок 32 JS «Создаём элементы: createElement и append» (`lessons/javascript/18q1-sozdanie-elementov.jsx`, n: 18, часть k: 1), этап «сценарий», шаг 2 «В0»
Запуск: 07.12.2026 · Версия: тексты к черновику методиста v1 (`docs/resheniya-js/urok-32/01-metodist.md`)

**Файлы** — прочитаны, ничего не менял, ничего не коммитил:
- `urok-32/01-metodist.md` — целиком;
- мой `urok-31/02-redaktor.md` — мост E2, `UI.next`, `OUT`;
- `urok-30/03` — п. 4.5 и 5;
- `urok-27/02` — тексты S8 `runNow8`, `clickName`, `clickNull`, `clickType`, `resetInside`, `name27`, `other8`;
- `urok-17/02` — «length», «kvadrat qavsda»;
- `tools/royxat3/z3.src.jsx` — курс HTML, тема 5: li — «band», «ro'yxat bandi», ul — «nuqtali ro'yxat», маркер — «nuqta»;
- `urok-12–16/02` — зачины Коди, чтобы не повторяться.

Языки: uz/ru/en · Итог: тексты готовы.
- 24 места в черновике были бы неправдой на части ввода или расходятся с курсом (раздел 2).
- Правки A–Q ждут подтверждения методиста (раздел 4).
- Раздел 5 сверен с моими текстами Урока 31 и с 30/03. Подтверждения Урока 31 (31/03) пока нет — допишу раздел, когда оно появится.

**Охват:**
- META, `UI`, `JE_UI`, `OUT`;
- S1: `ask`, `say[0..2]`, `riddle`, `askDone`;
- S2, S4: речь, остановки, помощь 1-2-3;
- S3: реакции трёх раундов, `riddle`, `why`, все `twin.why`, подсказки раундов, `hint3`, `twinNo`, похвалы — подсказок и части `twin.why` в черновике нет;
- S5: три раунда целиком, `okChild`;
- S6: все места и кусочки;
- S7: три раунда;
- S8: карточки, цели, чек-лист, все причины, подсказки;
- E1: плашки, речь, мост.

**Не проверено:**
- как v4 turbo читает внутри узбекской фразы «createElement», «append», «textContent»;
- вывод `tekshir.mjs` — исходника ещё нет;
- ошибки Chrome, на которые опираются тексты (п. 5 черновика), — по исходникам и спецификации, без прогона;
- черновик Урока 33: мост сверен только с названием.

## 1. Ответы на вопросы методиста

**1. Слова для двух команд.**
- `createElement` — «yangi element yaratadi».
- `append` — «oxiriga qo'yadi», «ichiga, eng oxiriga qo'yadi». «qo'shadi» не беру: «qo'yadi» стыкуется с «sahifaga qo'yildi» и с формулой п. 4.
- Перевод названий звучит один раз:
  - `createElement` — с единственным «ya'ni» урока: «createElement, ya'ni «element yarat»»;
  - `append` — оборотом Урока 17: «append inglizchada «oxiriga qo'sh» degani».
  
  Второе «ya'ni» на том же экране звучало бы как формула.

**2. Пометка элемента вне страницы.**
- Печатно `JE_UI.detached` — «sahifada emas».
- В речи — «hali sahifada yo'q», «faqat Xotirada».
- `JE_UI.appended` — «sahifaga qo'yildi».
- `JE_UI.moved` — «qaytadan qo'yildi», а не «joyi o'zgardi». В S4 (запуск 2) пункт встаёт на то же место, и «место изменилось» было бы неправдой. RU «переставлен» и EN “moved” правдивы и так.

**3. Пункт и маркер — «band», «ro'yxat bandi», маркер — «nuqta»,** как в теме 5 курса HTML («Har bir li oldida nuqta paydo bo'ldi»).

**4. Формула «перед точкой — куда, в скобках — что»:** **«Nuqtadan oldin — qayerga qo'yamiz, qavs ichida — nimani qo'yamiz.»**
- RU «Перед точкой — куда ставим, в скобках — что ставим».
- EN “Before the dot: where we put it; in the brackets: what we put”.
- Звучит в S2 `steps[2]`, S7 R1 `why` и E1. Термин «родитель» не вводим — согласен.

**5. Имена и тексты `OUT`** — раздел 3:
- Ali / Vali / Sardor → «Аня / Ваня / Саша», “Amy / Ben / Sam”. «Аня» — `OUT.ali` Урока 28.
- Скрытые: «Lola / Timur / Nodira / Jasur» → «Лола / Тимур / Нина / Олег», “Lola / Tim / Nina / Jack”. «Лола», «Тимур» — Урок 22.
- В скрытой странице «Medal» три пункта: третий — «Ishtirok» / «Участие» / “Participation” (стоит перед «Бронзой»).

**6. Реплика к перелёту не нужна.** Хватает `steps[2]` («Ana endi Ali sahifada ham…»), а новая фраза растянула бы паузу сверх ~6 с.

**7. Мост E1 — «olib tashlaymiz», без remove и без «o'chirish».** Печатное `UI.next` всё равно называет remove — это нормально, как в прошлых уроках.

**8. Названия (печатно).**
- META — «32-dars. Elementlar yaratamiz: createElement va append» = `UI.next` Урока 31.
- `UI.next` (Урок 33) — «Elementlarni o'chiramiz: remove» / «Удаляем элементы: remove» / “Removing elements: remove”. Форма глагола та же, что у «yaratamiz».

**9. Первая фраза S1 = вопрос моста E2 Урока 31 дословно:**
- «Kod har bir o'yinchi uchun sahifada yangi elementni o'zi yarata oladimi?»
- RU «Может ли код сам создать на странице новый элемент для каждого игрока?»
- EN “Can the code create a new element on the page for each player by itself?”

Дальше S1 объясняет, откуда в турнире список.
- Мост Урока 31 говорил: «o'yinchilar ro'yxati hech qayerda ko'rinmaydi».
- Поэтому S1: «Turnir sahifasiga ishtirokchilar ro'yxatini qo'shdik».

К п. 6.3: код проверки в S1 не нужен. Загадке он не помогает, а код хука удлиняет.

## 2. Замечания к замыслу

**Неправда на части ввода или на экране:**

1. **S1 «Hodisalar» `submit · forma → send`.** По 30/03 (J) ярлык формы — `UI.formLbl` «anketa» без `#id`.
2. **S1 `say[1]` «Anketa ketdi».** С `preventDefault` отправка отменена. Текст: «Anketa yuborildi, sahifa joyida qoldi» — про действие ученика.
3. **S2 `steps[0]` «в Elements пока ничего нет».** В Elements весь документ. Текст: «hozircha hech narsa o'zgarmadi».
4. **S5 R1 `caseCreate` «createElement, E большая».** На `CreateElement` не так ещё и C. Текст по образцу `caseCmd` Урока 30: «bu buyruq nomida faqat E harfi katta».
5. **S5 R2 `valueLi` «value бывает у полей ввода».** У `li` в Chrome `value` тоже есть — число. Текст: «value element ichidagi matnni o'zgartirmaydi».
6. **S5 R2 `emptyLi` «у этого свойства текста нет»** — непроверяемо. Текст: «bu xususiyat ichidagi matnni o'zgartirmadi».
7. **S5 R3 `caseAppend` «пишут маленькими буквами — append».** На `AppendChild` неправда: там нужна большая C. Текст нейтральный: «nomni harfma-harf tekshiring».
8. **S8 `empty1` (Урок 28) «Funksiya nomi yozilmagan».** Здесь ¤1 — строки поиска, имени функции в слоте нет. Кроме того, проверка пустоты до запуска отвергла бы верное решение «Medal» или «Jamoa», где всё написано в одном поле. Отсюда:
   - до запуска — только оба поля пусты (`emptyAll32`);
   - иначе — запуск и суд по странице (правка H).
9. **S8 `boxNotTag8` не ловит `let li = document.createElement(li)`.** Это ReferenceError «Cannot access 'li' before initialization», а не «is not defined». Текст правдив и тут — включить этот случай, когда имя стоит аргументом `createElement` (I).
10. **S8 `runNow` (Урок 27) — текст S5 Урока 27 про консоль и «имя без скобок».** У «Urinishlar» подписка печатная, а пункт до нажатий появляется от кода в ¤1. Нужен `runNow8` Урока 27: «kodning bir qismi ishga tushganda bajarildi» (J).
11. **S8 `notLast` «встают в начало».** На вставке в середину (`before(kumush)`, `insertBefore` с двумя аргументами) неправда. Текст: «oxirida emas» (K).
12. **S8 `oneLoop` / `oneClick` «Один createElement — один элемент».** Верно, только если `createElement` выполнился один раз — условие по журналу. Иначе `table32` (K).
13. **S8 `nullParent` «Коробка списка пуста».** Null может быть и в другой коробке, которую ученик завёл сам. Текст нейтральный: «qutida null» (I).
14. **S4 RU «Ali превратился в Vali».** В RU «Аня → Ваня» — род. Текст: «вместо Ани теперь Ваня».
15. **S6 «Чат молчит» — «javob» не звучит**, «javob» — только результат вызова.
16. **S2 `help[2]` «открытка… отправить — это append».** «yuborish / отправить» в Уроках 30–31 — отправка анкеты. Образ — фотоальбом: «oxirgi sahifaga yopishtirish», с «концом».
17. **S2 `steps[3]` uz «Yaratish mumkin istalgan tegni»** — калька порядка слов. Текст: «Istalgan tegni yaratib, istalgan elementga qo'yish mumkin».
18. **S8 `wholeArr32` «names с индексом i».** В голосе — формула Урока 17: «names, kvadrat qavsda i».
19. **S8 цель «Jamoa»** — «names dagi» был бы аффикс к коду. Текст: «names massividagi».

**Расхождения с курсом и зачинами:**

20. **S1 `riddle`:**
    - «Men aminman» — дословно S1 Урока 27;
    - «Dars davomida tekshiramiz» — Уроки 27, 30.
    
    Новое: «Bunga yuz foiz ishonaman!» и «Tekshirib ko'ramizmi?».
21. **S3 `riddle` «Mana qayerda adashganman!»** — пятый раз (Уроки 12–15). Новое: **«Band Xotirada qolib ketgan ekan!»**. Слово «belgi» (знак) про пометку не беру: «yonida «sahifada emas» deb yozib qo'yilgan».
22. **E1 `riddle` «Esingizdami, men …, degandim?»** — Уроки 13, 15. Новое: «Men bandni sahifaning pastidan qidirgandim — u esa Xotiradan chiqmagan ekan!».
23. **E1 мост «Buni keyingi darsda bilib olamiz!»** — дословно конец моста Урока 31. Новое: «Bu haqda keyingi darsda!».
24. **S5 `say` «Endi navbat sizga!»** — частая формула. Новое: «Endi o'zingiz!».
    - Образцы третьей ступени S5 R1 и R3 (`document.createElement("div")`, `chat.append(msg)`) показывают имя команды. Это неизбежно, как M Урока 30: слот — одно слово, образец — целая другая строка.

**Проверка вводов:**

| Ввод | Где | Что выходит | Причина | Правдиво |
|---|---|---|---|---|
| `createElement` | S5 R1 | Madina · Kodi · Ali | успех | — |
| `createelement`, `CreateElement` | S5 R1 | TypeError | `caseCreate` (A) | да |
| `querySelector` | S5 R1 | Madina переименована и перенесена | `qsFound` | да |
| `querySelectorAll` | S5 R1 | в конце текст «[object NodeList]» | `findNotMake` | да |
| `getElementById` | S5 R1 | null → красное | `findNotMake` | да |
| `createTextNode` | S5 R1 | «Ali» без точки | `textNode` | да |
| `createElemnt` | S5 R1 | TypeError | `noMethod32` | да |
| `textContent` / `innerText` / `innerHTML` | S5 R2 | Vali | успех | — |
| `textcontent` | S5 R2 | пустой пункт | `caseProp` (A) | да |
| `value` | S5 R2 | пустой, атрибут value="0" | `valueLi` (A) | да |
| `id`, `className`, `title` | S5 R2 | пустой, новый атрибут | `attrNotText` | да |
| `nodeValue` | S5 R2 | пустой | `emptyLi` (A) | да |
| `append` / `appendChild` | S5 R3 | Sardor в конце | успех + `okChild` | — |
| `prepend` | S5 R3 | Sardor первый | `top32` | да |
| `before` / `after` | S5 R3 | вне `ul` | `before32` / `after32` | да |
| `replaceChildren` / `replaceWith` | S5 R3 | старые пропали | `lostItems` | да |
| `Append`, `AppendChild` | S5 R3 | TypeError | `caseAppend` (A) | да |
| `push` / `textContent` | S5 R3 | TypeError | `push32` / `propCall32` | да |
| `insertBefore` | S5 R3 | «2 arguments required» | `moreArgs32` | да |
| `"<p>"` на месте 1 | S6 | InvalidCharacterError | `angle` | да |
| `"chat"` на месте 1 | S6 | `<chat>` в строку | `tagChat` | да |
| `btn` на месте 3 | S6 | кнопка переезжает в чат | `btnMove` | да |
| всё в одном поле «Medal» | S8 | верно | успех (H) | — |
| `createElement(li)` в `let li` | S8 | ReferenceError TDZ | `boxNotTag8` (I) | да |
| `createElement` в ¤1 у «Jamoa» | S8 | один пункт «Sardor» | `oneLoop` | да |
| `createElement` в ¤1 у «Urinishlar» | S8 | один пункт | `oneClick` | да |
| пункт в ¤1 у «Urinishlar» | S8 | пункт до нажатий | `runNow8` (J) | да |
| `prepend` у «Jamoa» | S8 | обратный порядок | `notLast` (K) | да |
| `innerHTML` без `createElement` | S8 | — | `innerHtml32` | да |
| `textContent = names` | S8 | «Ali,Vali,Sardor» | `wholeArr32` | да |
| `"Ali"` руками | S8 скрыт. | прежние имена | `byHand32` | да |

**Риски длины на 360×640:**
- `qsFound` — около 30 слов uz, самая длинная причина;
- S1 `riddle` — около 50 слов;
- `oneLoop` — около 25 слов;
- цель «Urinishlar» в uz — три строки;
- плашки E1 `text` и `one` в RU — по две строки.

## 3. Тексты

Узбекский — первым, RU — на «ты» без рода, EN — на “you”.
- В звучащих строках нет `+ = < > / { } ( ) ;` и квадратных скобок, числа — словами.
- Ввод ученика не звучит, имена из `OUT` звучат.
- Тексты страниц и строк в коде — на языке урока; `id` и `class` — английские.

### META, UI, JE_UI, OUT
```
META.lessonTitle → L3('32-dars. Elementlar yaratamiz: createElement va append', 'Урок 32. Создаём элементы: createElement и append', 'Lesson 32. Creating elements: createElement and append')
UI.next → L3("Elementlarni o'chiramiz: remove", 'Удаляем элементы: remove', 'Removing elements: remove')
UI.runRow → L3('Kod ishga tushirildi', 'Код запущен', 'Code was run')
JE_UI.detached → L3('sahifada emas', 'не на странице', 'not on the page')
JE_UI.appended → L3("sahifaga qo'yildi", 'поставлен на страницу', 'put on the page')
JE_UI.moved → L3("qaytadan qo'yildi", 'переставлен', 'moved')
Ссылкой: UI.clickRow, UI.tryClick, UI.waiting (Урок 27); UI.pickTable, UI.didWhat, UI.expected, UI.got, UI.unchecked, UI.nextLesson, UI.finish, UI.formLbl, UI.typedRow, UI.sendRow, UI.enterRow (Уроки 23–30).

OUT ссылкой: tourTitle, send, namePh (Урок 30); ali, madina, kodi (Урок 28); title (Урок 23).
OUT.vali → L3('Vali', 'Ваня', 'Ben')          OUT.sardor → L3('Sardor', 'Саша', 'Sam')
OUT.hidden4 → [L3('Lola','Лола','Lola'), L3('Timur','Тимур','Tim'), L3('Nodira','Нина','Nina'), L3('Jasur','Олег','Jack')]
OUT.year → ' 2026' (все языки)
OUT.chatTitle → 'Kodi chat' (все языки)
OUT.kodiHi → L3('Kodi: Salom!', 'Коди: Привет!', 'Kodi: Hi!')
OUT.youHi → L3('Siz: Salom, Kodi!', 'Ты: Привет, Коди!', 'You: Hi, Kodi!')
OUT.p1 → L3('Siz: Salom!', 'Ты: Привет!', 'You: Hi!')                    // близнец S3
OUT.team → L3('Jamoa', 'Команда', 'Team')
OUT.triesTitle → L3('Urinishlar', 'Попытки', 'Tries')
OUT.tryBtn → L3('Urinish', 'Попытка', 'Try')
OUT.tryPre → L3('Urinish ', 'Попытка ', 'Try ')                       // «Urinish 1», «Urinish 2»…
OUT.medalsTitle → L3('Medallar', 'Медали', 'Medals')
OUT.bronze → L3('Bronza', 'Бронза', 'Bronze')    OUT.silver → L3('Kumush', 'Серебро', 'Silver')    OUT.gold → L3('Oltin', 'Золото', 'Gold')
OUT.part → L3('Ishtirok', 'Участие', 'Participation')                  // скрытая страница «Medal»: Ishtirok · Bronza · Kumush
Образцы третьей ступени: OUT.cardNew → L3('Yangi', 'Новая', 'New'); 'Yangi karta' / 'Новая карта' / 'New card'; 'Bosildi ' / 'Нажато ' / 'Tapped '.
```

### S1 — «Новый игрок не появился»
```
C.s1.ask[0] → L3("Ism yozing va anketani yuboring", 'Напиши имя и отправь анкету', 'Type a name and send the form')
C.s1.ask[1] → L3("Kodni ishga tushiring", 'Запусти код', 'Run the code')
C.s1.ask[2] → L3("Anketani yana yuboring", 'Отправь анкету ещё раз', 'Send the form again')
C.s1.say[0] → L3("Kod har bir o'yinchi uchun sahifada yangi elementni o'zi yarata oladimi? Bugun shuni bilib olamiz. Turnir sahifasiga ishtirokchilar ro'yxatini qo'shdik. Yangi o'yinchi shu ro'yxatda paydo bo'lishi kerak. Ismingizni yozib, anketani yuboring!",
 'Может ли код сам создать на странице новый элемент для каждого игрока? Сегодня это и узнаем. Мы добавили на страницу турнира список участников. Новый игрок должен появиться в этом списке. Напиши имя и отправь анкету!',
 'Can the code create a new element on the page for each player by itself? Today we’ll find out. We added a list of players to the tournament page. A new player should show up in that list. Type a name and send the form!')
C.s1.say[1] → L3("Anketa yuborildi, sahifa joyida qoldi — buni bilamiz. Lekin ro'yxatda yangi o'yinchi yo'q. index.html faylida faqat ikkita band bor, ro'yxat esa o'z-o'zidan o'smaydi.",
 'Анкету отправили, страница на месте — это мы умеем. Но в списке новичка нет. В index.html всего два пункта, а сам список не вырастет.',
 'The form was sent and the page stayed put. We know that part. But there’s no new player in the list. index.html has only two items, and the list won’t grow by itself.')
C.s1.say[2] → L3("Mana mening kodim. createElement yangi element yaratadi. Yangi li bandini yarataman va unga ismni yozaman. Ishga tushiring!",
 'А вот мой код. createElement создаёт новый элемент. Создаю новый пункт li и пишу в него имя. Запусти!',
 'Here’s my code. createElement creates a new element. I make a new li item and write the name into it. Run it!')
C.s1.riddle → L3("Yana jimjitlik… Ro'yxat o'sha-o'sha. Hmm, band yaratildi-ku! Demak, u sahifada bor, faqat qayerdadir eng pastda, ko'rinmay qolgan. createElement elementni to'g'ridan-to'g'ri sahifada yaratadi — bunga yuz foiz ishonaman! Tekshirib ko'ramizmi?",
 'Опять тишина… Список прежний. Хм, но пункт-то создан! Значит, он на странице, просто где-то в самом низу, за краем. createElement создаёт элемент прямо на странице — ручаюсь! Проверим?',
 'Silence again… The list hasn’t changed. Hmm, but the item was created! So it’s on the page, just somewhere way down at the bottom, out of sight. createElement creates the element right on the page. I’d bet on it! Shall we check?')
C.s1.askDone → L3("Topishmoq: createElement yangi elementni o'zi sahifaga qo'yadimi?", 'Загадка: createElement сам ставит новый элемент на страницу?', 'Riddle: does createElement put the new element on the page by itself?')
```

### S2 — «Создать, подписать, поставить»
```
C.s2.say → L3("Keling, kodni qatorma-qator ko'ramiz. Har qatordan keyin qarang: yangi band qayerda — Xotiradami, sahifadami yoki Elements bo'limidami?",
 'Разберём код по строкам. После каждой смотри: где новый пункт — в «Памяти», на странице или в Elements?',
 'Let’s go through the code line by line. After each one, look: where is the new item, in Memory, on the page, or in Elements?')
C.s2.steps[0] → L3("createElement, ya'ni «element yarat». Qavs ichida, qo'shtirnoqda, teg nomi: li, ro'yxat bandi. Qarang: Xotirada yangi band paydo bo'ldi. Sahifada va Elements bo'limida esa hozircha hech narsa o'zgarmadi.",
 'createElement — то есть «создай элемент». В скобках, в кавычках, — имя тега: li, пункт списка. Смотри: в «Памяти» появился новый пункт. А на странице и в Elements пока ничего не изменилось.',
 'createElement means “create an element”. In the brackets, in quotes, is the tag name: li, a list item. Look: a new item appeared in Memory. But on the page and in Elements, nothing has changed yet.')
C.s2.steps[1] → L3("textContent bizga tanish: bandga Ali deb yozildi. Lekin band hamon faqat Xotirada turibdi.",
 'textContent нам знаком: в пункте теперь Аня. Но пункт всё ещё только в «Памяти».',
 'We know textContent: the item now says Amy. But it’s still only in Memory.')
C.s2.steps[2] → L3("append inglizchada «oxiriga qo'sh» degani. Nuqtadan oldin — qayerga qo'yamiz, qavs ichida — nimani qo'yamiz. Ro'yxat yangi bandni o'z ichiga, eng oxiriga oldi. Ana endi Ali sahifada ham, Elements bo'limida ham bor!",
 'append по-английски — «добавь в конец». Перед точкой — куда ставим, в скобках — что ставим. Список взял новый пункт внутрь, в самый конец. Вот теперь Аня и на странице, и в Elements!',
 'append means “add to the end”. Before the dot: where we put it; in the brackets: what we put. The list took the new item inside, at the very end. Now Amy is on the page and in Elements too!')
C.s2.steps[3] → L3("Istalgan tegni yaratib, istalgan elementga qo'yish mumkin. append yangisini ichkariga, eng oxiriga joylaydi: yil sarlavhaning oxirida chiqdi.",
 'Создать можно любой тег, а поставить — в любой элемент. append кладёт новое внутрь, в самый конец: год встал в конце заголовка.',
 'You can create any tag and put it into any element. append places the new one inside, at the very end: the year landed at the end of the heading.')
C.s2.help[0] → L3("Har qatordan keyin Xotira va Elements bo'limiga qarang: yangi band qayerda?", 'Смотри на «Память» и Elements после каждой строки: где новый пункт?', 'Look at Memory and Elements after each line: where is the new item?')
C.s2.help[1] → L3("createElement yangi element yaratadi — hozircha faqat Xotirada. textContent unga matn yozadi. append uni nuqtadan oldingi elementning ichiga, eng oxiriga qo'yadi.",
 'createElement делает новый элемент — пока только в «Памяти». textContent пишет в него текст. append ставит его внутрь того, кто перед точкой, в самый конец.',
 'createElement makes a new element, for now only in Memory. textContent writes text into it. append puts it inside whatever is before the dot, at the very end.')
C.s2.help[2] → L3("Hayotda: rasm chiqardingiz, orqasiga ism yozdingiz — lekin albomga yopishtirmaguningizcha, uni albomda hech kim ko'rmaydi. Albomning oxirgi sahifasiga yopishtirish — bu append.",
 'В жизни: напечатал фото, подписал — но пока не вклеишь его в альбом, там его никто не увидит. Вклеить на последнюю страницу альбома — это append.',
 'In real life: you print a photo and write a name on the back, but until you stick it into the album, nobody sees it there. Sticking it onto the album’s last page is append.')
```

### S3 — «Что будет на странице?»
```
C.s3.say → L3("Endi siz taxmin qilasiz: kod ishlagach, ro'yxat qanday bo'ladi?", 'Теперь угадываешь ты: каким станет список после кода?', 'Now you guess: what will the list look like after the code?')
C.s3.ask → L3("Sahifa qanday bo'lishini tanlang", 'Выбери, какой станет страница', 'Pick what the page will look like')
// R1 — без append
C.s3.rounds[0].right → L3("Ro'yxat o'zgarmasligini payqadingiz!", 'Ты заметил… — нет: верно, список не изменился!', 'Right: the list didn’t change!')
C.s3.rounds[0].no.atEnd → L3("Band yaratildi va unga ism yozildi, lekin kodda uni ro'yxatga qo'yadigan qator yo'q.", 'Пункт создан и подписан, но в коде нет строки, которая ставит его в список.', 'The item was created and named, but the code has no line that puts it into the list.')
C.s3.rounds[0].no.atTop → L3("Band hech qayerga qo'yilmadi — boshiga ham, oxiriga ham.", 'Пункт никуда не поставили — ни в начало, ни в конец.', 'The item wasn’t put anywhere, not at the start and not at the end.')
C.s3.rounds[0].no.error → L3("Qizil xabar yo'q: element yaratish va unga matn yozish sahifasiz ham bo'ladi.", 'Красного нет: создать элемент и записать текст можно и без страницы.', 'No red: you can create an element and write text into it without the page.')
C.s3.rounds[0].hints[0] → L3("Kodda yangi bandni ro'yxatga qo'yadigan qator bormi?", 'Есть ли в коде строка, которая ставит пункт в список?', 'Is there a line in the code that puts the item into the list?')
C.s3.rounds[0].hints[1] → L3("Band yaratildi. U hozir qayerda turibdi — Xotiradami yoki sahifada?", 'Пункт создан. Где он сейчас — в «Памяти» или на странице?', 'The item was created. Where is it now, in Memory or on the page?')
C.s3.riddle → L3("Band Xotirada qolib ketgan ekan! createElement elementni faqat yaratadi: Xotirada uning yonida «sahifada emas» deb yozib qo'yilgan. Elements bo'limida u yo'q, demak, sahifaning pastida ham yo'q. Sahifaga u faqat append qo'yganda chiqadi.",
 'Пункт-то застрял в «Памяти»! createElement только создаёт элемент: в «Памяти» рядом с ним написано «не на странице». В Elements его нет — значит, и внизу страницы тоже. На страницу он попадёт, только когда его поставит append.',
 'The item was stuck in Memory! createElement only creates the element: in Memory, it’s marked “not on the page”. It isn’t in Elements, so it’s not at the bottom of the page either. It gets onto the page only when append puts it there.')
C.s3.rounds[0].twin.why → L3("active klassi ham elementni sahifaga qo'ymaydi: append bo'lmasa, xabar Xotirada qoladi.", 'Даже класс active не ставит элемент на страницу: без append сообщение остаётся в «Памяти».', 'Even the active class doesn’t put the element on the page: without append, the message stays in Memory.')
// R2 — list.append(li)
C.s3.rounds[1].right → L3("append qayerga qo'yishini bilasiz!", 'Ты знаешь, куда ставит append!', 'You know where append puts things!')
C.s3.rounds[1].no.atTop → L3("append oxiriga qo'yadi — oxirgi banddan keyin.", 'append ставит в конец — после последнего пункта.', 'append puts it at the end, after the last item.')
C.s3.rounds[1].no.replace → L3("append hech narsani almashtirmaydi: eski bandlar qoladi, yangisi ulardan keyin turadi.", 'append ничего не заменяет: старые пункты остаются, новый встаёт после них.', 'append doesn’t replace anything: the old items stay, and the new one goes after them.')
C.s3.rounds[1].no.outside → L3("append nuqtadan oldingi elementning ichiga qo'yadi — ro'yxatning ichiga. Shuning uchun Ali oldida nuqta bor.", 'append ставит внутрь того, кто перед точкой, — внутрь списка, поэтому у Ани есть точка.', 'append puts it inside whatever is before the dot, inside the list, so Amy has a dot.')
C.s3.rounds[1].why → L3("Yangi band oxirgi bo'lib turdi: append eng oxiriga qo'yadi.", 'Новый пункт встал последним: append — в самый конец.', 'The new item ended up last: append goes to the very end.')
C.s3.rounds[1].twin.why → L3("Yangi xabar chatning ichiga, eng oxiriga tushdi — «Kodi: Salom!» xabaridan keyin.", 'Новое сообщение встало внутрь чата, в самый конец — после «Коди: Привет!».', 'The new message went inside the chat, at the very end, after “Kodi: Hi!”.')
C.s3.rounds[1].hints[0] → L3("append yangi bandni qayerga qo'yadi — boshigami yoki oxirigami?", 'Куда append ставит новый пункт — в начало или в конец?', 'Where does append put the new item, at the start or the end?')
C.s3.rounds[1].hints[1] → L3("Nuqtadan oldin ro'yxat turibdi. Yangi band uning ichida bo'ladimi yoki tashqarisida?", 'Перед точкой — список. Новый пункт окажется внутри него или снаружи?', 'The list is before the dot. Will the new item end up inside it or outside?')
// R3 — текст после append
C.s3.rounds[2].right → L3("Quti elementning o'zini saqlashini bilasiz!", 'Ты знаешь: в коробке сам элемент!', 'You know the box holds the element itself!')
C.s3.rounds[2].no.emptyLi → L3("Band bir lahzagina bo'sh turdi: keyingi qator sahifadagi o'sha elementga matn yozdi.", 'Пустым пункт был только миг: следующая строка записала текст в тот же элемент, что уже стоит на странице.', 'The item was empty only for a moment: the next line wrote text into the same element that was already on the page.')
C.s3.rounds[2].no.none → L3("append bandni uchinchi qatordayoq qo'ygan edi.", 'append поставил пункт ещё в третьей строке.', 'append already put the item in on the third line.')
C.s3.rounds[2].no.error → L3("Qizil xabar yo'q: qutida o'sha element, unga append dan keyin ham yozsa bo'ladi.", 'Красного нет: в коробке тот же элемент, писать в него можно и после append.', 'No red: the box holds the same element, and you can write into it after append too.')
C.s3.rounds[2].why → L3("li qutisida elementning o'zi turibdi. U allaqachon sahifada, shuning uchun keyin yozilgan matn ham shu yerda ko'rinadi.",
 'В коробке li лежит сам элемент. Он уже на странице, поэтому текст, записанный после, виден там же.',
 'The li box holds the element itself. It’s already on the page, so text written afterwards shows up right there.')
C.s3.rounds[2].twin.why → L3("p qutisida o'sha element turibdi: klass sahifadagi xabarning o'ziga qo'shildi.", 'В коробке p тот же элемент: класс добавился самому сообщению на странице.', 'The p box holds the same element: the class was added to the message on the page itself.')
C.s3.rounds[2].hints[0] → L3("Matn yozilgan paytda band qayerda edi?", 'Где был пункт, когда в него записали текст?', 'Where was the item when the text was written into it?')
C.s3.rounds[2].hints[1] → L3("li qutisida nima turibdi — elementning nusxasimi yoki o'zi?", 'Что в коробке li — копия элемента или сам элемент?', 'What’s in the li box, a copy of the element or the element itself?')
C.s3.hint3 → текст C.s2.hint3 Урока 29 («Yonib turgan bashoratga qarang va unga kodning qaysi qatori olib kelishini toping.»)
C.s3.twinNo → L3("Xotira va Elements bo'limiga qarang.", 'Смотри на «Память» и Elements.', 'Look at Memory and Elements.')
C.s3.ok → L3("Endi yangi element qayerga tushishini oldindan bilasiz!", 'Теперь ты заранее знаешь, куда попадёт новый элемент!', 'Now you know ahead of time where a new element will land!')
```
**Поправка к R1 `right` RU:** правильная строка — `'Верно: список не изменился!'`, без многоточия.

### S4 — «Список из массива»
```
C.s4.say → L3("Turnirga birdaniga uch o'yinchi yozildi. Ularni bittalab qo'lda qo'shamizmi? Yo'q — sikl bor!", 'На турнир записались сразу трое. Добавлять каждого руками? Нет — есть цикл!', 'Three players signed up at once. Add each one by hand? No, we have a loop!')
C.s4.steps[0] → L3("Birinchi aylanish: yangi band, massivdan ism — va ro'yxatning oxiriga.", 'Первый круг: новый пункт, имя из массива — и в конец списка.', 'First lap: a new item, a name from the array, and onto the end of the list.')
C.s4.steps[1] → L3("Uch aylanish — uchta createElement — uchta yangi band. Ism yuzta bo'lsa ham, kod o'sha-o'sha.", 'Три круга — три createElement — три новых пункта. Хоть сто имён — код тот же.', 'Three laps, three createElement calls, three new items. Even with a hundred names, the code stays the same.')
C.s4.steps[2] → L3("Qarang: yangi band yo'q — bandda Ali o'rniga endi Vali turibdi. Quti bitta, undagi element ham bitta.", 'Смотри: нового пункта нет — в нём вместо Ани теперь Ваня. Коробка одна, и элемент в ней один.', 'Look: no new item. The same item now says Ben instead of Amy. There’s one box, and one element in it.')
C.s4.steps[3] → L3("Bitta createElement — bitta element. append uni nusxalamaydi: element faqat bitta joyda tura oladi. Yangi band kerakmi — yangi createElement kerak.", 'Один createElement — один элемент. append его не копирует: элемент может стоять только в одном месте. Нужен новый пункт — нужен новый createElement.', 'One createElement, one element. append doesn’t copy it: an element can be in only one place. Need a new item? You need a new createElement.')
C.s4.help[0] → L3("createElement qatori necha marta bajarildi va nechta yangi band paydo bo'ldi?", 'Сколько раз выполнилась строка с createElement — и сколько новых пунктов появилось?', 'How many times did the createElement line run, and how many new items appeared?')
C.s4.help[1] → L3("Har bir createElement — yangi element. append elementni joyiga qo'yadi, u allaqachon turgan bo'lsa — nusxalamaydi, qaytadan qo'yadi.", 'Каждый createElement — новый элемент. append ставит элемент на место, а если он уже стоит — переставляет, а не копирует.', 'Each createElement is a new element. append puts the element in place, and if it’s already there, it moves it rather than copying it.')
C.s4.help[2] → L3("Hayotda: stulni xonadan xonaga ko'chirsa bo'ladi, lekin u ikki xonada birdaniga turmaydi. Uchta stul kerakmi — uchtasini oling.", 'В жизни: стул можно носить из комнаты в комнату, но в двух комнатах сразу его не будет. Нужно три стула — бери три.', 'In real life: you can carry a chair from room to room, but it can’t be in two rooms at once. Need three chairs? Take three.')
```

### S5 — «Новый игрок в списке»
```
C.s5.say → L3("Endi o'zingiz! Har safar bitta bo'sh joy — va yangi o'yinchi ro'yxatga kirishi kerak.", 'Теперь ты! Каждый раз одно пустое место — и новый игрок должен попасть в список.', 'Your turn! One blank each time, and a new player has to get into the list.')
// R1 — document.¤("li")
C.s5.rounds[0].ask → L3("Element yaratadigan buyruqni yozing", 'Впиши команду, которая создаёт элемент', 'Type the command that creates an element')
C.s5.rounds[0].goal → L3("Kerak: ro'yxat oxirida yangi o'yinchi — Ali", 'Нужно: в конце списка новый игрок — Аня', 'Goal: a new player at the end of the list: Amy')
C.s5.rounds[0].msgs.whole32 → L3("Bu yerga faqat buyruq nomi yoziladi: document, nuqta va qavslar allaqachon turibdi.", 'Сюда — только имя команды: document с точкой и скобки уже есть.', 'Only the command name goes here: document, the dot and the brackets are already there.')
C.s5.rounds[0].msgs.caseCreate → L3("Qizil xabar: bunday buyruq yo'q. Bu buyruq nomida faqat E harfi katta.", 'Красное: такой команды нет. В этой команде большая только E.', 'Red: there’s no such command. In this command, only the E is a capital.')
C.s5.rounds[0].msgs.qsFound → L3("querySelector yangi narsa yaratmaydi, tayyorini topadi: u Madina bandini topdi, matnini almashtirdi va oxiriga ko'chirdi. Madina yo'qoldi. Yangi elementni boshqa buyruq yaratadi.",
 'querySelector не делает новое, а находит готовое: он нашёл пункт Маша, переписал его текст и переставил в конец. Маша пропала. Новый элемент делает другая команда.',
 'querySelector doesn’t make anything new, it finds what’s already there: it found the Mia item, rewrote its text and moved it to the end. Mia is gone. A different command makes a new element.')
C.s5.rounds[0].msgs.findNotMake → L3("Bu buyruq sahifada bor narsani qidiradi, yangisini yaratmaydi. Element yaratadigan buyruq kerak.", 'Эта команда ищет то, что уже есть на странице, а не делает новое. Нужна команда, которая создаёт элемент.', 'That command looks for what’s already on the page; it doesn’t make anything new. You need the command that creates an element.')
C.s5.rounds[0].msgs.textNode → L3("Bu buyruq matn bo'lagini yaratadi, band emas: Ali oldida nuqta yo'q. li bandini boshqa buyruq yaratadi.", 'Это команда для кусочка текста, а не для пункта: у Ани нет точки. Пункт li делает другая команда.', 'That command makes a piece of text, not an item: Amy has no dot. A different command makes an li item.')
C.s5.rounds[0].msgs.noMethod32 → L3("document da bunday buyruq yo'q — qizil xabar chiqdi. Element yaratadigan buyruq kerak.", 'У document нет такой команды — красное. Нужна та, что создаёт элемент.', 'document has no such command, so there’s red. You need the one that creates an element.')
C.s5.rounds[0].hints[0] → L3("Qaysi buyruq tayyorini qidirmaydi, yangi element yaratadi?", 'Какая команда не ищет готовое, а делает новый элемент?', 'Which command doesn’t look for what’s there, but makes a new element?')
C.s5.rounds[0].hints[1] → L3("«Element yarat» inglizchada qanday bo'ladi — ikki so'z qo'shib yozilsa, ikkinchisi katta harf bilan?", 'Как по-английски «создай элемент» — двумя словами слитно, второе с большой буквы?', 'How do you say “create element” in English, as two words joined together, the second with a capital?')
C.s5.rounds[0].hints[2] → L3("Namunaga qarang: unda boshqa quti va boshqa teg.", 'Посмотри на образец: там другая коробка и другой тег.', 'Look at the example: a different box and a different tag.')     // let card = document.createElement("div");
C.s5.rounds[0].right → L3("Yangi band yaratildi!", 'Новый пункт создан!', 'The new item was created!')
// R2 — li.¤ = "Vali"
C.s5.rounds[1].ask → L3("Matn yoziladigan xususiyatni yozing", 'Впиши свойство для текста', 'Type the property for the text')
C.s5.rounds[1].goal → L3("Kerak: ro'yxat oxirida Vali", 'Нужно: в конце списка Ваня', 'Goal: Ben at the end of the list')
C.s5.rounds[1].msgs.whole32b → L3("Bu yerga faqat xususiyat nomi yoziladi: tenglik belgisi va matn allaqachon turibdi.", 'Сюда — только имя свойства: знак равно и текст уже есть.', 'Only the property name goes here: the equals sign and the text are already there.')
C.s5.rounds[1].msgs.caseProp → L3("Band bo'sh chiqdi: boshqa harf bilan JavaScript o'z xususiyatini ochib qo'ydi. Bu nomda faqat C harfi katta.", 'Пункт появился пустым: с другой буквой JavaScript заводит своё свойство. В этом имени большая только C.', 'The item came out empty: with a different letter, JavaScript makes its own property. In this name, only the C is a capital.')
C.s5.rounds[1].msgs.valueLi → L3("Band bo'sh chiqdi: value element ichidagi matnni o'zgartirmaydi. Ichidagi matn boshqa xususiyat bilan yoziladi.", 'Пункт появился пустым: value не меняет текст внутри элемента. Текст внутри пишут другим свойством.', 'The item came out empty: value doesn’t change the text inside an element. The text inside is written with a different property.')
C.s5.rounds[1].msgs.attrNotText → L3("Band bo'sh chiqdi, Elements bo'limida esa unda yangi atribut paydo bo'ldi. Ichidagi matn boshqa xususiyat bilan yoziladi.", 'Пункт появился пустым, а в Elements у него новый атрибут. Текст внутри пишут другим свойством.', 'The item came out empty, and in Elements it has a new attribute. The text inside is written with a different property.')
C.s5.rounds[1].msgs.emptyLi → L3("Band paydo bo'ldi, lekin bo'sh: bu xususiyat ichidagi matnni o'zgartirmadi. Sahifaga matnni qaysi xususiyat bilan yozganimizni eslang.", 'Пункт появился, но пустой: это свойство не поменяло текст внутри. Вспомни, каким свойством писали текст на страницу.', 'The item appeared, but empty: that property didn’t change the text inside. Remember which property we used to write text on the page.')
C.s5.rounds[1].hints[0] → L3("Band paydo bo'ladi — o'yinchi unda nimani o'qiydi?", 'Пункт появится — а что в нём прочитает игрок?', 'The item will appear, but what will the player read in it?')
C.s5.rounds[1].hints[1] → L3("Matn darsida sahifadagi elementga matnni qaysi xususiyat bilan yozgan edik?", 'Каким свойством мы писали текст в элемент на странице — в уроке про текст?', 'Which property did we use to write text into an element in the text lesson?')
C.s5.rounds[1].hints[2] → L3("Namunaga qarang: unda boshqa quti va boshqa matn.", 'Посмотри на образец: там другая коробка и другой текст.', 'Look at the example: a different box and different text.')     // card.textContent = "Yangi";
C.s5.rounds[1].right → L3("Bandda ism bor!", 'В пункте есть имя!', 'The item has a name!')
// R3 — list.¤(li)
C.s5.rounds[2].ask → L3("Bandni oxiriga qo'yadigan buyruqni yozing", 'Впиши команду, которая ставит пункт в конец', 'Type the command that puts the item at the end')
C.s5.rounds[2].goal → L3("Kerak: Sardor — ro'yxat oxirida", 'Нужно: Саша — в конце списка', 'Goal: Sam at the end of the list')
C.s5.rounds[2].msgs.whole32c → L3("Bu yerga faqat buyruq nomi yoziladi: li turgan qavslar allaqachon bor.", 'Сюда — только имя команды: скобки с li уже есть.', 'Only the command name goes here: the brackets with li are already there.')
C.s5.rounds[2].msgs.top32 → L3("prepend boshiga qo'yadi: Sardor birinchi bo'lib qoldi. Topshiriq bo'yicha — oxiriga.", 'prepend ставит в начало: Саша встал первым. По заданию — в конец.', 'prepend puts it at the start: Sam ended up first. The task says the end.')
C.s5.rounds[2].msgs.before32 → L3("before bandni ro'yxatning ichiga emas, undan oldin qo'yadi — Elements bo'limiga qarang.", 'before ставит пункт не внутрь списка, а перед ним — посмотри в Elements.', 'before puts the item in front of the list, not inside it. Look at Elements.')
C.s5.rounds[2].msgs.after32 → L3("after bandni ro'yxatning ichiga emas, undan keyin qo'yadi — Elements bo'limiga qarang.", 'after ставит пункт не внутрь списка, а после него — посмотри в Elements.', 'after puts the item after the list, not inside it. Look at Elements.')
C.s5.rounds[2].msgs.lostItems → L3("Sardor sahifada, lekin eski bandlar yo'qoldi: bu buyruq bor narsani almashtirdi. Oxiriga qo'shadigan buyruq kerak.", 'Саша на странице, но старые пункты пропали: эта команда заменила то, что было. Нужна та, что добавляет в конец.', 'Sam is on the page, but the old items are gone: that command replaced what was there. You need the one that adds to the end.')
C.s5.rounds[2].msgs.caseAppend → L3("Qizil xabar: harflar boshqacha, ro'yxatda bunday buyruq yo'q. Nomni harfma-harf tekshiring.", 'Красное: буквы не те, у списка такой команды нет. Проверь имя буква в букву.', 'Red: the letters are off, and the list has no such command. Check the name letter by letter.')
C.s5.rounds[2].msgs.push32 → L3("push — massiv buyrug'i, elementda u yo'q — qizil xabar chiqdi. Bandni ro'yxat oxiriga boshqa buyruq qo'yadi.", 'push — команда массива, у элемента её нет — красное. Пункт в конец списка ставит другая команда.', 'push is an array command; elements don’t have it, so there’s red. A different command puts the item at the end of the list.')
C.s5.rounds[2].msgs.propCall32 → L3("textContent — xususiyat, uni qavs bilan chaqirishmaydi — qizil xabar chiqdi. Bandni qo'yadigan buyruq kerak.", 'textContent — свойство, его не вызывают со скобками — красное. Нужна команда, которая ставит пункт.', 'textContent is a property, and you don’t call it with brackets, so there’s red. You need a command that puts the item in.')
C.s5.rounds[2].msgs.moreArgs32 → L3("Bunday buyruq bor, lekin unga bitta bandning o'zi yetmaydi — qizil xabar chiqdi. Bitta bandning o'zi yetadigan buyruq kerak.", 'Такая команда есть, но ей мало одного пункта — красное. Нужна та, которой хватает одного.', 'That command exists, but one item isn’t enough for it, so there’s red. You need one that works with just one.')
C.s5.rounds[2].msgs.noMethod32c → L3("Ro'yxatda bunday buyruq yo'q — qizil xabar chiqdi. Ichiga, oxiriga qo'yadigan buyruq kerak.", 'У списка нет такой команды — красное. Нужна та, что ставит внутрь, в конец.', 'The list has no such command, so there’s red. You need the one that puts things inside, at the end.')
C.s5.rounds[2].hints[0] → L3("Band tayyor — lekin u hozir qayerda? Uni ro'yxatga kim qo'yadi?", 'Пункт готов — но где он сейчас? Кто поставит его в список?', 'The item is ready, but where is it now? Who will put it into the list?')
C.s5.rounds[2].hints[1] → L3("«Oxiriga qo'sh» inglizchada bitta qisqa so'z bilan qanday bo'ladi?", 'Как по-английски «добавь в конец» — одним коротким словом?', 'How do you say “add to the end” in English, in one short word?')
C.s5.rounds[2].hints[2] → L3("Namunaga qarang: unda boshqa ro'yxat va boshqa element.", 'Посмотри на образец: там другой список и другой элемент.', 'Look at the example: a different list and a different element.')     // chat.append(msg);
C.s5.rounds[2].right → L3("O'yinchi ro'yxatda!", 'Игрок в списке!', 'The player is in the list!')
C.s5.okChild → L3("appendChild — eskiroq buyruq, u ham ishlaydi. append qisqaroq va ko'proq narsa qila oladi.", 'appendChild — более старая команда, она тоже работает. append короче и умеет больше.', 'appendChild is an older command, and it works too. append is shorter and can do more.')
C.s5.ok → L3("Yaratdik, yozdik, qo'ydik — uch qadam, va o'yinchi ro'yxatda!", 'Создали, подписали, поставили — три шага, и игрок в списке!', 'Created, named, put in: three steps, and the player is in the list!')
```

### S6 — «Чат Коди»
```
C.s6.say → L3("Kodi chati jim turibdi. Uchta joyni to'ldiring — har bosishda chatga yangi xabar tushsin.", 'Чат Коди молчит. Заполни три места — пусть каждое нажатие добавляет сообщение.', 'Kodi’s chat is quiet. Fill in three spots so each tap adds a message.')
C.s6.ask → L3("Funksiyani yig'ing: har bosish — chatda yangi xabar", 'Собери функцию: каждое нажатие — новое сообщение в чате', 'Build the function: each tap adds a new chat message')
C.s6.goal → L3("Kerak: har bosishda chatda yangi xabar", 'Нужно: при каждом нажатии в чате новое сообщение', 'Goal: a new chat message on every tap')
C.s6.msgs.boxNotTag → L3("Qo'shtirnoqsiz p — quti nomi, uni esa aynan shu qator endi ochyapti — qizil xabar chiqadi. Teg nomi qo'shtirnoqda yoziladi.", 'Без кавычек p — имя коробки, а её эта же строка только заводит — будет красное. Имя тега пишут в кавычках.', 'Without quotes, p is a box name, and this very line is only just making that box, so there’ll be red. Tag names go in quotes.')
C.s6.msgs.angle → L3("Teg nomi burchakli qavssiz yoziladi — brauzer buni qabul qilmaydi, qizil xabar chiqadi.", 'Имя тега пишут без уголков — такое браузер не примет, будет красное.', 'Tag names are written without angle brackets. The browser won’t accept that, so there’ll be red.')
C.s6.msgs.tagChat → L3("chat — bu id, teg emas. Brauzer shunday nomli notanish element yaratadi, bizga esa abzas kerak.", 'chat — это id, а не тег. Браузер сделает непонятный элемент с таким именем, а нужен абзац.', 'chat is an id, not a tag. The browser makes an unknown element with that name, but we need a paragraph.')
C.s6.msgs.p1 → L3("Chatdagi xabarning tegi qanday? index.html fayliga qarang.", 'Какой тег у сообщения в чате? Посмотри в index.html.', 'What tag does a chat message have? Look in index.html.')
C.s6.msgs.docAppend → L3("Sahifada faqat bitta bosh element bo'ladi — qizil xabar chiqadi. Xabar chatga qo'yiladi.", 'У страницы может быть только один главный элемент — будет красное. Сообщение ставят в чат.', 'A page can have only one main element, so there’ll be red. The message goes into the chat.')
C.s6.msgs.selfAppend → L3("Abzasni o'zining ichiga qo'yib bo'lmaydi — qizil xabar chiqadi.", 'Абзац нельзя поставить в самого себя — будет красное.', 'You can’t put a paragraph inside itself, so there’ll be red.')
C.s6.msgs.btnAppend → L3("Xabar tugmaning ichiga tushadi — tugma cho'zilib ketadi. Xabarni chatga qo'yish kerak.", 'Сообщение окажется внутри кнопки — кнопка вытянется. Ставить нужно в чат.', 'The message would end up inside the button, and the button would stretch. It needs to go into the chat.')
C.s6.msgs.strAppend → L3("Qo'shtirnoqdagi matnda append yo'q — qizil xabar chiqadi. Chat qutisi kerak.", 'У текста в кавычках нет append — будет красное. Нужна коробка чата.', 'Text in quotes has no append, so there’ll be red. You need the chat box.')
C.s6.msgs.p2 → L3("Yangi xabarni kim qabul qilishi kerak?", 'Кто должен принять новое сообщение?', 'Who should receive the new message?')
C.s6.msgs.strChild → L3("Chatga yangi abzas emas, qo'shtirnoqdagi matn tushadi. Abzas turgan qutini qo'yish kerak.", 'В чат попадёт текст из кавычек, а не новый абзац. Ставить нужно коробку с абзацем.', 'The text in quotes would land in the chat, not a new paragraph. You need to put in the box holding the paragraph.')
C.s6.msgs.selfAppend2 → L3("Chatni o'zining ichiga qo'yib bo'lmaydi — qizil xabar chiqadi.", 'Чат нельзя поставить в самого себя — будет красное.', 'You can’t put the chat inside itself, so there’ll be red.')
C.s6.msgs.btnMove → L3("Tugma chatga ko'chib o'tadi: append uni qaytadan qo'yadi. Yangi abzasni qo'yish kerak.", 'Кнопка переедет в чат: append переставит её. Ставить нужно новый абзац.', 'The button would move into the chat: append would move it. You need to put in the new paragraph.')
C.s6.msgs.docInside → L3("document ni element ichiga qo'yib bo'lmaydi — qizil xabar chiqadi.", 'document нельзя поставить внутрь элемента — будет красное.', 'You can’t put document inside an element, so there’ll be red.')
C.s6.msgs.p3 → L3("Nimani qo'yamiz — yangi xabar qaysi qutida turibdi?", 'Что ставим — какая коробка хранит новое сообщение?', 'What do we put in? Which box holds the new message?')
C.s6.hints[0] → L3("Nimani yangi yaratamiz, qayerga qo'yamiz va nimani qo'yamiz?", 'Что делаем новым, куда ставим и что ставим?', 'What do we make new, where do we put it, and what do we put?')
C.s6.hints[1] → L3("Abzas tegining nomi qanday va u qo'shtirnoqdami? append da nuqtadan oldin kim, qavs ichida kim turadi?", 'Какое имя тега у абзаца — и в кавычках ли оно? Кто стоит перед точкой у append, а кто — в скобках?', 'What’s the paragraph’s tag name, and is it in quotes? With append, who stands before the dot and who goes in the brackets?')
C.s6.hints[2] → L3("Namunaga qarang: unda boshqa funksiya, boshqa teg va boshqa quti.", 'Посмотри на образец: там другая функция, другой тег и другая коробка.', 'Look at the example: a different function, a different tag and a different box.')
C.s6.hintLit — Урок 28
C.s6.ok → L3("Har bosish — yangi abzas: createElement funksiya ichida turibdi va har bosishda ishlaydi.", 'Каждое нажатие — новый абзац: createElement стоит внутри функции и работает при каждом нажатии.', 'Every tap is a new paragraph: createElement is inside the function and runs on every tap.')
```
В голосе `docInside` «document ni» — аффикс к коду. Правильная строка: «document obyektini element ichiga qo'yib bo'lmaydi — qizil xabar chiqadi.» Слово «obyekt» знакомо с Урока 21.

### S7 — «Найди и почини»
```
C.s7.say → L3("Uchta ishtirokchilar ro'yxati buzilgan. Qizil xabar deyarli chiqmaydi — buzilishni sahifa va Elements bo'limidan qidiring!", 'Три списка участников сломались. Красного почти нигде нет — ищи поломку по странице и Elements!', 'Three player lists are broken. There’s almost no red, so look for the problem on the page and in Elements!')
C.s7.rounds[0].goal → L3("Kerak: ro'yxat oxirida Ali", 'Нужно: в конце списка Аня', 'Goal: Amy at the end of the list')
C.s7.rounds[1].goal → = rounds[0].goal
C.s7.rounds[2].goal → L3("Kerak: uchta yangi o'yinchi — Ali, Vali, Sardor", 'Нужно: три новых игрока — Аня, Ваня, Саша', 'Goal: three new players: Amy, Ben, Sam')
// R1 — li.append(list)
C.s7.rounds[0].fixNo.self → L3("Bandni o'zining ichiga qo'yib bo'lmaydi — qizil xabar.", 'Пункт нельзя поставить в самого себя — красное.', 'You can’t put the item inside itself: red.')
C.s7.rounds[0].fixNo.doc → L3("Sahifada bitta bosh element bo'ladi — joy band.", 'У страницы один главный элемент — место занято.', 'A page has one main element, and that spot is taken.')
C.s7.msgOk → L3("Bu qator to'g'ri. Muammo bandni sahifaga qo'yadigan joyda.", 'Эта строка верна. Беда там, где пункт ставят на страницу.', 'This line is fine. The trouble is where the item is put on the page.')
C.s7.rounds[0].why → L3("Ro'yxat yo'qoldi: append butun ro'yxatni yangi bandning ichiga qo'ydi, band esa sahifada emas. Nuqtadan oldin — qayerga qo'yamiz, qavs ichida — nimani qo'yamiz.", 'Список пропал: append поставил весь список внутрь нового пункта, а пункт не на странице. Перед точкой — куда ставим, в скобках — что ставим.', 'The list vanished: append put the whole list inside the new item, and the item isn’t on the page. Before the dot: where we put it; in the brackets: what we put.')
C.s7.rounds[0].right → L3("Ro'yxat qaytib keldi!", 'Список вернулся!', 'The list is back!')
C.s7.rounds[0].hint1 → L3("Butun ro'yxat qayoqqa ketdi? Elements bo'limiga qarang.", 'Куда делся весь список? Посмотри в Elements.', 'Where did the whole list go? Look in Elements.')
C.s7.rounds[0].hint2 → L3("append da nuqtadan oldin kim turibdi — yangi bandni kim qabul qilishi kerak?", 'Кто стоит перед точкой у append — и кто должен принимать новый пункт?', 'Who stands before the dot with append, and who should receive the new item?')
// R2 — createElement("il")
C.s7.rounds[1].fixNo.ul → L3("Endi bu butun yangi ro'yxat — Ali oldida baribir nuqta yo'q.", 'Теперь это целый новый список — точки у Ани всё равно нет.', 'Now that’s a whole new list, and Amy still has no dot.')
C.s7.rounds[1].fixNo.angle → L3("Teg nomidagi burchakli qavslarni brauzer qabul qilmaydi.", 'Уголки в имени тега браузер не принимает.', 'The browser doesn’t accept angle brackets in a tag name.')
C.s7.msgOk4 → L3("Bu qator to'g'ri: append bandni oxiriga qo'yadi. Elements bo'limiga qarang — qanday element yaratilgan?", 'Эта строка верна: append ставит пункт в конец. Посмотри в Elements, какой элемент создан.', 'This line is fine: append puts the item at the end. Look in Elements to see what element was created.')
C.s7.rounds[1].why → L3("il degan teg yo'q — brauzer notanish element yaratdi, uning nuqtasi yo'q. createElement da teg nomi HTML dagidek aniq yoziladi: li.", 'Тега il нет — браузер сделал непонятный элемент, и точки у него нет. Имя тега в createElement пишут точно, как в HTML: li.', 'There’s no il tag, so the browser made an unknown element with no dot. The tag name in createElement is written exactly as in HTML: li.')
C.s7.rounds[1].right → L3("Ali oldida nuqta bor!", 'У Ани есть точка!', 'Amy has a dot!')
C.s7.rounds[1].hint1 → L3("Ali chiqdi — u boshqalardan nimasi bilan farq qiladi?", 'Аня появилась — чем она не похожа на остальных?', 'Amy appeared. How is she different from the others?')
C.s7.rounds[1].hint2 → L3("Elements bo'limida bandlarning tegi qanday — ikkinchi qator esa qaysi tegni yaratyapti?", 'Какой тег у пунктов в Elements — и какой создаёт строка два?', 'What tag do the items have in Elements, and which one does line two create?')
// R3 — один createElement до цикла
C.s7.rounds[2].fixNo.after → L3("Endi band sikldan keyin ochiladi, sikl esa unga oldinroq murojaat qiladi — qizil xabar.", 'Теперь пункт заводится после цикла, а цикл обращается к нему раньше — красное.', 'Now the item is made after the loop, but the loop uses it earlier: red.')
C.s7.rounds[2].fixNo.qs → L3("Endi qutida tayyor Madina bandi: uning matni o'zgaradi, o'zi esa oxiriga ko'chadi. Yangi bandlar yo'q.", 'Теперь в коробке готовый пункт Маша: его текст меняется, а сам он переезжает в конец. Новых пунктов нет.', 'Now the box holds the existing Mia item: its text changes and it moves to the end. No new items.')
C.s7.msgOk5 → L3("Bu qator to'g'ri: har aylanishga o'z ismi. Nechta band yaratilyapti?", 'Эта строка верна: каждому кругу — своё имя. Сколько пунктов создаётся?', 'This line is fine: each lap gets its own name. How many items are being created?')
C.s7.msgOk6 → L3("Bu qator to'g'ri: append bandni oxiriga qo'yadi. Band necha marta yaratilyapti?", 'Эта строка верна: append ставит пункт в конец. Сколько раз создаётся пункт?', 'This line is fine: append puts the item at the end. How many times is the item created?')
C.s7.rounds[2].why → L3("createElement bitta edi — demak, band ham bitta: append uni faqat qaytadan qo'ydi, matn esa almashib turdi. Yangi band — har aylanishda yangi createElement.", 'createElement был один — значит, и пункт один: append только переставлял его, а текст менялся. Новый пункт — новый createElement в каждом круге.', 'There was one createElement, so there was one item: append only moved it, and the text kept changing. A new item means a new createElement on every lap.')
C.s7.rounds[2].right → L3("Uchala o'yinchi ro'yxatda!", 'Все трое в списке!', 'All three players are in the list!')
C.s7.rounds[2].hint1 → L3("Nechta yangi band paydo bo'ldi — aylanishlar esa nechta edi?", 'Сколько новых пунктов появилось — и сколько было кругов?', 'How many new items appeared, and how many laps were there?')
C.s7.rounds[2].hint2 → L3("createElement qatori necha marta bajariladi?", 'Сколько раз выполняется строка с createElement?', 'How many times does the createElement line run?')
C.s7.hint3Line, C.s7.hint3 — Урок 25
C.s7.ok → L3("Uchala ro'yxat yana kerakdek o'syapti!", 'Все три списка снова растут как надо!', 'All three lists grow the right way again!')
```
- Два места с аффиксом к коду:
  - R2 `why`: «createElement da», «HTML dagidek» → «createElement buyrug'ida teg nomi HTML tilidagidek aniq yoziladi: li.»;
  - R1 `hint2`: «append da» → «append buyrug'ida nuqtadan oldin kim turibdi…».
- В RU `hint1` R2 про Аню — женский род правдив: это персонаж, а не ученик.

### S8 — «Свой список»
```
C.s8.say → L3("Endi ro'yxatni o'zingiz tuzasiz — namunasiz! Kartochka tanlang va yangi bandlar o'zi paydo bo'ladigan qiling.", 'Теперь список собираешь ты — без образца! Выбери карточку и сделай так, чтобы новое появлялось само.', 'Now you build the list, with no example! Pick a card and make new items appear by themselves.')
C.s8.ask → L3("Kartochkaga qarab ro'yxatni o'stiradigan kodni yozing", 'Напиши код, который растит список по карточке', 'Write code that grows the list the way the card shows')
C.s8.cards → [L3('Jamoa', 'Команда', 'Team'), L3('Urinishlar', 'Попытки', 'Tries'), L3('Medal', 'Медаль', 'Medal')]
C.s8.cardGoal[0] → L3("Kerak: ishga tushganda #team ichida names massividagi har bir ism uchun bittadan band, tartib bilan", 'Нужно: после запуска в #team по пункту на каждое имя из names, по порядку', 'Goal: after Run, one item in #team for each name in names, in order')
C.s8.cardGoal[1] → L3("Kerak: ishga tushganda ro'yxat bo'sh; har bosishda oxiriga yangi band — «Urinish 1», «Urinish 2»…", 'Нужно: после запуска список пуст; каждое нажатие — новый пункт в конце: «Попытка 1», «Попытка 2»…', 'Goal: empty list after Run; each tap adds a new item at the end: “Try 1”, “Try 2”…')
C.s8.cardGoal[2] → L3("Kerak: #medals oxirida yangi band — «Oltin», oltin rangli (active klassi)", 'Нужно: в конце #medals новый пункт «Золото», золотой (класс active)', 'Goal: a new “Gold” item at the end of #medals, golden (the active class)')
C.s8.checklist[0] → L3("Yangi element createElement bilan yaratiladi", 'Новый элемент делается через createElement', 'The new element is made with createElement')
C.s8.checklist[1] → L3("U kartochkadagi ro'yxatda, oxirida turadi", 'Он стоит в списке с карточки — в конце', 'It’s in the card’s list, at the end')
C.s8.checklist[2] → L3("Matni (Medalda — klassi ham) kartochkadagidek", 'Текст (у «Медали» — и класс) как на карточке', 'Its text (and for Medal, its class) matches the card')
C.s8.checklist[3] → L3("Bandlar soni kartochkadagidek — ikkinchi tekshiruvda ham", 'Пунктов столько, сколько на карточке, — и при второй проверке тоже', 'The number of items matches the card, on the second check too')
// до запуска
C.s8.msgs.emptyAll32 → L3("Ikkala joy ham bo'sh: ro'yxatni topadigan va yangi bandni yaratadigan qatorlarni yozing.", 'Оба места пустые: впиши строки, которые находят список и делают новый пункт.', 'Both spots are empty: write the lines that find the list and make a new item.')
C.s8.msgs.CYR_JS — общий
C.s8.msgs.cyrTag → L3("Teg nomida yoki selektorda rus harflari bor. Teglar va id lotin harflarida yoziladi.", 'В имени тега или в селекторе русские буквы. Теги и id пишут латиницей.', 'There are Cyrillic letters in the tag name or the selector. Tags and ids are written in Latin letters.')
C.s8.msgs.innerHtml32 → L3("innerHTML ham sahifani o'zgartiradi, lekin matnni tegga aylantiradi — sahifani buzib qo'yish oson. Bu darsda yangi element createElement bilan yaratiladi.", 'innerHTML тоже меняет страницу, но превращает текст в теги — так легко сломать страницу. В этом уроке новый элемент делают через createElement.', 'innerHTML changes the page too, but it turns text into tags, which makes it easy to break the page. In this lesson, new elements are made with createElement.')
C.s8.msgs.noCreate → L3("Bu darsda yangi element shunday yaratiladi: document, nuqta, createElement, qavs ichida qo'shtirnoqda teg nomi.", 'В этом уроке новый элемент делают так: document, точка, createElement, в скобках имя тега в кавычках.', 'In this lesson, a new element is made like this: document, a dot, createElement, and the tag name in quotes inside the brackets.')
// запуск и нажатия — ссылкой: syntax8, name27, clickName, clickType, other8 (Урок 27); runNow8 (Урок 27, правка J)
C.s8.msgs.boxNotTag8 → L3("createElement qavsida qo'shtirnoqsiz nom turibdi — JavaScript shunday qutini qidiryapti. Teg nomi qo'shtirnoqda yoziladi.", 'В скобках createElement имя без кавычек — JavaScript ищет такую коробку. Имя тега пишут в кавычках.', 'The name in createElement’s brackets has no quotes, so JavaScript looks for a box with that name. Tag names go in quotes.')
C.s8.msgs.nullParent → L3("Qutida null: selektor sahifadan hech narsa topmadi. Uni index.html faylidagi id bilan solishtiring.", 'В коробке null: селектор ничего не нашёл на странице. Сравни его с id в index.html.', 'The box holds null: the selector found nothing on the page. Compare it with the id in index.html.')
C.s8.msgs.caseCreate, caseAppend, push32 → = S5
C.s8.msgs.angle8 → L3("Bunday teg nomini brauzer qabul qilmaydi: faqat teg harflari yoziladi, burchakli qavslar va probelsiz.", 'Такое имя тега браузер не принимает: пишут только буквы тега, без уголков и пробелов.', 'The browser doesn’t accept that tag name: write only the tag’s letters, with no angle brackets or spaces.')
C.s8.msgs.hier8 → L3("Elementni o'zining ichiga yoki to'g'ridan-to'g'ri document ga qo'yib bo'lmaydi. Yangi element ro'yxat qutisiga qo'yiladi.", 'Элемент нельзя поставить в самого себя или прямо в document. Новый элемент ставят в коробку списка.', 'You can’t put an element inside itself or straight into document. The new element goes into the list’s box.')
// после видимой проверки
C.s8.msgs.notAppended → L3("Yangi element yaratildi, lekin sahifaga chiqmadi: uni hech qayerga qo'yishmadi. Uni ro'yxatga qo'ying.", 'Новый элемент создан, но на страницу так и не попал: его никуда не поставили. Поставь его в список.', 'A new element was created, but it never made it onto the page: nobody put it anywhere. Put it into the list.')
C.s8.msgs.wrongParent → L3("Yangi element boshqa joyda chiqdi: uning o'rni — kartochkadagi ro'yxatning ichi. Elements bo'limiga qarang.", 'Новый элемент появился не там: его место — внутри списка с карточки. Посмотри в Elements.', 'The new element showed up in the wrong place: it belongs inside the card’s list. Look in Elements.')
C.s8.msgs.notLast → L3("Yangi elementlar oxirida emas: kartochka bo'yicha ular ro'yxatning oxiriga qo'yiladi.", 'Новые элементы стоят не в конце, а по карточке — в конец списка.', 'The new elements aren’t at the end, but the card wants them at the end of the list.')
C.s8.msgs.wrongTag → L3("Yangi elementlar joyida, lekin tegi ro'yxat bandlarinikidek emas. Elements bo'limiga qarang.", 'Новые элементы на месте, но тег у них не тот, что у пунктов списка. Посмотри в Elements.', 'The new elements are in place, but their tag isn’t the list items’ tag. Look in Elements.')
C.s8.msgs.oneLoop → L3("Ro'yxatda bitta yangi band — oxirgi ism bilan. Bitta createElement — bitta element: append uni faqat qaytadan qo'ygan. Har aylanishda yangi band yarating.", 'В списке один новый пункт — с последним именем. Один createElement — один элемент: append лишь переставлял его. Делай новый пункт в каждом круге.', 'There’s one new item in the list, with the last name. One createElement, one element: append only moved it around. Make a new item on every lap.')
C.s8.msgs.oneClick → L3("Bosish uchta bo'ldi, ro'yxatda esa bitta band. Bitta createElement — bitta element: append uni faqat qaytadan qo'ygan. Har bosishda yangi band yarating — funksiya ichida.", 'В списке один пункт, хотя нажатий было три. Один createElement — один элемент: append лишь переставлял его. Новый пункт делай при каждом нажатии — внутри функции.', 'There were three taps, but the list has one item. One createElement, one element: append only moved it around. Make a new item on every tap, inside the function.')
C.s8.msgs.emptyText → L3("Bandlar bo'sh chiqdi: ularga matn yozilmadi.", 'Пункты появились пустыми: текст в них не записали.', 'The items came out empty: no text was written into them.')
C.s8.msgs.wholeArr32 → L3("Har bir bandda butun massiv turibdi. Bitta ism kerak: names, kvadrat qavsda i.", 'В каждом пункте весь массив сразу. Нужно одно имя: names с индексом i.', 'Each item holds the whole array. You need one name: names with index i.')
C.s8.msgs.resetInside — Урок 27
C.s8.msgs.textNear → L3("Deyarli: matn kartochkadagidan bitta harf yoki probel bilan farq qiladi. Kartochka bilan solishtiring.", 'Почти: текст отличается от карточки буквой или пробелом. Сравни с карточкой.', 'Almost: the text differs from the card by a letter or a space. Compare it with the card.')
C.s8.msgs.noClass32 → L3("Band joyida, lekin oltin rangli bo'lmadi: unda active klassi yo'q. classList ni eslang.", 'Пункт на месте, а золотым не стал: у него нет класса active. Вспомни classList.', 'The item is in place but didn’t turn golden: it has no active class. Remember classList.')
C.s8.msgs.table32 → L3("Natija kartochkadagidek chiqmadi. Jadvalga qarang.", 'Вышло не как на карточке. Посмотри на таблицу.', 'It didn’t come out like the card. Look at the table.')
// скрытая проверка
C.s8.msgs.byHand32 → L3("Biz boshqa ismlarni qo'ydik, ro'yxatda esa oldingilari qoldi: ismlar qo'lda yozilgan. Ismni names massividan, i indeksi bo'yicha oling.", 'Мы подставили другие имена, а в списке остались прежние: имена записаны руками. Бери имя из names по индексу i.', 'We put in other names, but the list still has the old ones: the names are typed in by hand. Take each name from names by index i.')
C.s8.msgs.hidden32 → L3("Yana bir marta, boshqacha tekshirdik — natija boshqacha chiqdi. Jadvalga qarang.", 'Мы проверили ещё раз, по-другому, — вышло не то. Посмотри на таблицу.', 'We checked once more, a different way, and got something else. Look at the table.')
C.s8.hints[0] → L3("Sahifada yangi band paydo bo'lishi uchun qaysi uch qadam kerak?", 'Какие три шага нужны, чтобы на странице появился новый пункт?', 'Which three steps does it take for a new item to appear on the page?')
C.s8.hints[1] → L3("Qaysi qator ro'yxatni topadi, qaysi biri yangisini yaratadi, qaysi biri matn yozadi va qaysi biri oxiriga qo'yadi? Bandlar kerakli miqdorda bo'lishi uchun createElement qayerda turishi kerak?", 'Какая строка находит список, какая делает новое, какая пишет текст и какая ставит в конец? И где должен стоять createElement, чтобы пунктов было столько, сколько нужно?', 'Which line finds the list, which makes the new one, which writes the text, and which puts it at the end? And where should createElement go so you get as many items as you need?')
C.s8.hints[2] — Урок 28 («Namuna boshqa kartochka uchun yozilgan. Undan o'z kartochkangizga kerakli qismini oling.»)
C.s8.ok → L3("Ro'yxat o'zi o'syapti — ma'lumotdan ham, bosishdan ham!", 'Список растёт сам — по данным или по нажатиям!', 'The list grows by itself, from data or from taps!')
C.s8.okChild → = C.s5.okChild
```
В `noClass32` правильная строка: «classList buyrug'ini eslang.» — без «classList ni».

### E1 — итог
```
C.e1.eyebrow — Урок 28 («Xulosa»)
C.e1.roles.create → L3('document.createElement("li") — yangi element, hozircha faqat Xotirada', 'document.createElement("li") — новый элемент, пока только в «Памяти»', 'document.createElement("li"): a new element, for now only in Memory')
C.e1.roles.text → L3('li.textContent = "Ali" — yangi element matni, append dan oldin ham, keyin ham', 'li.textContent = "Аня" — текст нового элемента, хоть до append, хоть после', 'li.textContent = "Amy": the new element’s text, before or after append')
C.e1.roles.append → L3("list.append(li) — element ichiga, eng oxiriga qo'yiladi", 'list.append(li) — элемент встаёт внутрь, в самый конец', 'list.append(li): the element goes inside, at the very end')
C.e1.roles.one → L3("bitta createElement — bitta element; ko'pi — siklda yoki bosishda", 'один createElement — один элемент; много — в цикле или по нажатию', 'one createElement, one element; many come from a loop or from taps')
C.e1.say.riddle → L3("Men bandni sahifaning pastidan qidirgandim — u esa Xotiradan chiqmagan ekan! createElement elementni faqat yaratadi. Sahifaga esa uni append qo'yadi.",
 'А я-то искал пункт внизу страницы — а он и не выходил из «Памяти»! createElement только создаёт элемент. А на страницу его ставит append.',
 'And I was looking for the item at the bottom of the page, when it never left Memory! createElement only creates the element. append is what puts it on the page.')
C.e1.say.create → L3("createElement yangi element yaratadi — hozircha faqat Xotirada.", 'createElement делает новый элемент — пока только в «Памяти».', 'createElement makes a new element, for now only in Memory.')
C.e1.say.text → L3("textContent unga matn yozadi — sahifaga qo'yishdan oldin ham, keyin ham.", 'textContent пишет в него текст — и до того, как поставить на страницу, и после.', 'textContent writes text into it, before it goes on the page or after.')
C.e1.say.append → L3("append uni nuqtadan oldingi elementning ichiga, eng oxiriga qo'yadi.", 'append ставит его внутрь того, кто перед точкой, в самый конец.', 'append puts it inside whatever is before the dot, at the very end.')
C.e1.say.one → L3("Bitta createElement — bitta element. Ko'p band kerak bo'lsa, createElement siklda yoki funksiya ichida turadi.", 'Один createElement — один элемент. Нужно много пунктов — createElement стоит в цикле или внутри функции.', 'One createElement, one element. Need many items? createElement goes inside a loop or a function.')
C.e1.say.own → L3("Mana sizning ro'yxatingiz: kod bitta, yangi bandlar esa o'zi paydo bo'lyapti.", 'Вот твой список: код один, а новые пункты появляются сами.', 'Here’s your list: one piece of code, and new items appear by themselves.')
C.e1.say.ownKodi → L3("Mana mening jamoa ro'yxatim: ismlar massivdan, bandlar sikldan.", 'А вот мой список команды: имена из массива, пункты из цикла.', 'And here’s my team list: names from the array, items from the loop.')
C.e1.say.bridge → L3("Endi sahifa o'zi o'sadi: yangi elementlar koddan paydo bo'ladi. Lekin o'yinchi turnirdan chiqib ketsa-chi? Yoki chatda ortiqcha xabar qolsa-chi? Elementni sahifadan qanday olib tashlaymiz? Bu haqda keyingi darsda!",
 'Теперь страница растёт сама: новые элементы появляются из кода. А если игрок ушёл с турнира? Или в чате лишнее сообщение? Как убрать элемент со страницы? Об этом — в следующем уроке!',
 'Now the page grows by itself: new elements appear from code. But what if a player leaves the tournament? Or there’s an extra message in the chat? How do we take an element off the page? That’s for the next lesson!')
```
- В голосе моста нет номера урока, слова remove и «o'chirish».
- Внизу печатно `UI.nextLesson` + `UI.next`.

## 4. Правки на подтверждение методисту

**A — S5:**
- `caseCreate` — «faqat E harfi katta»;
- `caseProp` — «faqat C harfi katta»;
- `valueLi` и `emptyLi` — нейтральные;
- `caseAppend` — без «маленькими — append»: правдиво и на `AppendChild`.

**B — S1:**
- ярлык «Hodisalar» — `UI.formLbl` «anketa»;
- `say[0]` начинается вопросом моста Урока 31 дословно;
- `say[1]` — «yuborildi»;
- зачин `riddle` — новый.

**C — S2:**
- одно «ya'ni» (createElement); `append` — «… degani»;
- формула п. 1.4;
- «hech narsa o'zgarmadi»;
- образ — фотоальбом.

**D — S3:**
- разгадка «Band Xotirada qolib ketgan ekan!», без «belgi»;
- добавить `twin.why` R2 и R3, подсказки раундов, `hint3` (текст Урока 29), `twinNo`.

**E — `JE_UI.moved` — «qaytadan qo'yildi».**

**F — S4 RU:** «вместо Ани теперь Ваня» — без согласования по роду.

**G — `OUT`** (п. 1.5):
- имена на трёх языках;
- тексты «Urinishlar» и «Medal»;
- скрытая страница «Medal» — «Ishtirok · Bronza · Kumush».

**H — S8, пустота.**
- До запуска — только когда оба поля пусты (`emptyAll32`).
- `empty1` Урока 28 («нет имени функции») не годится.
- Одно пустое поле — запуск и суд по странице: «Medal» и «Jamoa» можно решить в одном поле.

**I — S8, ошибки:**
- `boxNotTag8` ловит и ReferenceError «Cannot access … before initialization», когда имя стоит аргументом `createElement`;
- `nullParent` нейтральный;
- для «Urinishlar» при нажатии — `clickName` / `clickNull` Урока 27 (говорят «при нажатии»), при запуске — `name27` / `nullParent`.

**J — S8 «Urinishlar»:** пункт до нажатий → `runNow8` Урока 27, а не `runNow` (S5 Урока 27 — консоль и «имя без скобок»).

**K — S8, порядок и число:**
- `notLast` — «oxirida emas»;
- `oneLoop` / `oneClick` — только если `createElement` выполнился один раз (журнал), иначе `table32`.

**L — S6 `docInside`:** «document obyektini» — без аффикса к коду.

**M — S7:** «createElement buyrug'ida», «HTML tilidagidek», «append buyrug'ida» — аффикс к узбекскому слову.

**N — S8 цель «Jamoa»:** «names massividagi».

**O — E1:**
- зачин `riddle` — новый;
- конец моста — «Bu haqda keyingi darsda!», не повтор Урока 31.

**P — `wholeArr32` и `byHand32`:** формула Урока 17 «names, kvadrat qavsda i» / «i indeksi bo'yicha».

**Q — названия:**
- META — «32-dars. Elementlar yaratamiz: createElement va append»;
- `UI.next` — «Elementlarni o'chiramiz: remove».

## 5. Сверка с подтверждением Урока 31

**5.1. Первая фраза S1 и мост E2 Урока 31 (31/03 п. 4.5 (1), п. 6.2).**

Мост E2 Урока 31 подтверждён дословно по моим текстам 31/02. `say[0]` S1 Урока 32 беру целиком в редакции методиста из 31/03 п. 6.2: вопрос моста стоит в начале дословно на трёх языках.

Окончательный текст. Меняет мою строку `C.s1.say[0]` в разделе 3 (правка R):
```
C.s1.say[0] → L3("Kod har bir o'yinchi uchun sahifada yangi elementni o'zi yarata oladimi? O'tgan darsni shu savol bilan tugatgandik. Mana turnir sahifasi, endi unda ishtirokchilar ro'yxati bor. Yangi o'yinchi shu ro'yxatda paydo bo'lishi kerak. Ismingizni yozib, anketani yuboring!",
 'Может ли код сам создать на странице новый элемент для каждого игрока? Этим вопросом закончился прошлый урок. Вот страница турнира, теперь на ней есть список участников. Новый игрок должен появиться в этом списке. Напиши имя и отправь анкету!',
 'Can the code create a new element on the page for each player by itself? That’s the question the last lesson ended with. Here’s the tournament page, and now it has a list of players. A new player has to show up in that list. Type a name and send the form!')
```
- **Что убираю из своей редакции:**
  - «Bugun shuni bilib olamiz»: сразу после моста с концовкой «Buni keyingi darsda bilib olamiz!» оборот «bilib olamiz» звучал бы два раза подряд;
  - «Turnir sahifasiga … qo'shdik»: у методиста «Mana turnir sahifasi, endi unda … bor» живее.
- Фразы «Anketani yuborishni ham, tekshirishni ham o'rgandik…» нет и в моей редакции.
- `say[1]` и `say[2]` остаются как в разделе 3.
  - `say[1]` («index.html faylida faqat ikkita band bor, ro'yxat esa o'z-o'zidan o'smaydi») отвечает на «sahifaga oldindan yuzta bo'sh joy» моста: два пункта `ul#players`, записанные руками, и есть «заранее приготовленные места» (31/03 п. 6.2).
  - S4 `steps[1]` («Ism yuzta bo'lsa ham, kod o'sha-o'sha») отвечает образу «yuz birinchi o'yinchi».
- Проверка строки:
  - апостроф ASCII;
  - в голосе нет символов, номера урока, createElement и append;
  - «anketa» звучит в речи;
  - RU без рода.

**5.2. Название (31/03 п. 4.5 (2)).**
`UI.next` Урока 31 — «Elementlar yaratamiz: createElement va append» / «Создаём элементы: createElement и append» / “Creating elements: createElement and append”. META Урока 32 в моём разделе 3 совпадает с ним, номер добавлен: «32-dars. …» / «Урок 32. …» / “Lesson 32. …”.

**5.3. Что Урок 32 считает известным (31/03 п. 4.5 (3)).**
- Тексты S1–E1 опираются только на это:
  - `textContent` (S2 `steps[1]`, S5 R2 `hints[1]`);
  - `submit` и `preventDefault` без нового объяснения (S1 `say[1]`: «Anketa yuborildi, sahifa joyida qoldi — buni bilamiz»);
  - `classList` (S8 `noClass32`);
  - `for` и `names[i]` (S4, S7 R3, S8);
  - функция-обработчик (S6, S8 «Urinishlar»).
- `length` текста и проверку через `if` / `else if` Урок 32 не использует. Это согласуется с 31/03 п. 6.2.

**5.4. Чего не учили (31/03 п. 4.5 (4)).**
Ни одна причина и подсказка Урока 32 не называет `trim()`, `required`, `type="email"`, `FormData`, `form.elements`, `event.target`. Список принятых анкет — тема Урока 32, на страницах Урока 31 его нет. Значит, S1 честно показывает первый список.

**5.5. Ключи Урока 31 (31/03 п. 4.5 (5)).**
- Ни один ключ из «не годятся» в Уроке 32 не стоит:
  - реакции S2;
  - `dotTwice31`, `wholeLen`, `nearLen`, `edge`, `dir`, `never`, `always` и прочие причины S4;
  - кусочки S5, `fixNo` S6;
  - `orderEmpty`, `dishText`, `shortPass31`, `longPass31`, `okRejected31`, `dir31`.
- Из «годятся» в Уроке 32 нужен только один кандидат — `table31`. Но таблица Урока 32 — по запускам и нажатиям, а не по отправкам, поэтому вместо него свой `table32`. Остальные ключи привязаны к проверке анкеты, а в S8 Урока 32 анкеты нет.
- Payload `store.j17bProg` Урок 32 не читает (31/03 п. 4.5 (6)). Свой — `store.j18Prog`.

**5.6. Сквозные правила из 31/03 п. 7** (проверено по разделу 3 Урока 32):
- «ya'ni» — один раз: S2 `steps[0]`, createElement; append — оборотом «… degani»;
- «xato» в речи нет;
- «anketa» звучит в речи, «forma» — нигде (ярлык «Hodisalar» — `UI.formLbl`, правка B);
- ветка — «yo'l»: в Уроке 32 веток нет;
- «oldin», а не «avval»;
- к коду аффиксы не клеятся — правки L и M («document obyektini», «createElement buyrug'ida», «append buyrug'ida», «HTML tilidagidek»), в S8 — «classList buyrug'ini eslang».

**5.7. `OUT` (31/03 п. 4.4: `OUT.ali`, `OUT.madina`, `OUT.namePh` — ссылкой на Урок 28).**
Мои RU/EN имена Урока 32 («Аня», «Маша»; “Amy”, “Mia”) — из Урока 28. С 31/03 сходится. Новые имена (`OUT.vali`, `OUT.sardor`, `OUT.hidden4`) с ними не пересекаются.

**5.8. Страница «Turnir».**
31/03 в п. 4.4 даёт `OUT` «Turnir» ссылкой на Урок 30 и не меняет его. Кнопка `OUT.send` и поле `OUT.namePh` в Уроке 32 — те же.
- Мост Урока 31 говорит о строке «Rahmat», которая встаёт на место прошлой.
- Если исполнитель оставит её на странице S1 Урока 32, текст `say[1]` остаётся правдивым («sahifa joyida qoldi»), менять ничего не нужно.

**Правка на подтверждение (к разделу 4):**
- **R — S1 `say[0]`** — текст методиста из 31/03 п. 6.2 дословно (п. 5.1). Заменяет мою редакцию в разделе 3. Правка B в части `say[0]` снимается.
