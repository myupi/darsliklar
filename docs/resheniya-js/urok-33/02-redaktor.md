Агент: редактор узбекского · Область: Урок 33 JS «Удаляем элементы: remove» (`lessons/javascript/18q2-sozdanie-elementov.jsx`, n: 18, часть k: 2), этап «сценарий», шаг 2 «В0»
Запуск: 07.12.2026 · Версия: тексты к черновику методиста v1 (`docs/resheniya-js/urok-33/01-metodist.md`)

**Прочитано:**
- `urok-33/01-metodist.md` — целиком;
- мой `urok-32/02` и раздел 5 к нему: мост E1, `UI.next`, `JE_UI.detached`, формула «qayerga / nimani qo'yamiz», `OUT`;
- `urok-31/03` п. 4.5;
- `urok-26/02` — глаголы классов: «class nomini olib tashlaydi», «yechadi» — только для одежды;
- `urok-24/02` — «topilganlar ro'yxati», «indeks»;
- `urok-28/02` — `OUT.ali`, `OUT.madina`, `OUT.namePh`;
- `_course.js` — n: 19 «forEach».

Языки: uz/ru/en.

**Охват:**
- META, `UI.next`, `JE_UI`, `OUT`;
- H2: `say[0..1]`, `right`, `wrong`, `askDone`;
- S1: три раунда, все `no.*`, `riddle`, `why`, все `twin.why`, подсказки раундов, `hint3`, `twinNo`, `ok`;
- S2, S3: речь, все остановки, помощь 1-2-3;
- S4: три раунда целиком;
- S5: все места и кусочки;
- S6: три раунда;
- S7: карточки, страницы, цели, чек-лист, все причины, подсказки;
- E2: плашки, речь, мост.

**Не проверено:**
- как v4 turbo читает «remove», «classList», «querySelectorAll» внутри узбекской фразы;
- вывод `tekshir.mjs` — исходника ещё нет;
- ошибки Chrome, на которые опираются тексты, — по п. 5 черновика и по спецификации, без прогона;
- черновика Урока 34 нет: мост и `UI.next` сверены только с `_course.js`.

## 1. Ответы на вопросы методиста

**1. Глагол для remove — «olib tashlaydi», тот же, что в Уроке 26 у `classList.remove`.**
- Разводим не глаголом, а тем, что убирают:
  - у класса — «class nomini olib tashlaydi»;
  - у элемента — «elementni sahifadan olib tashlaydi», «sahifadan ketadi».
- «yechadi» — только в образе одежды, как решили в Уроке 26 («class kiyimini yechadi»).
- RU: класс «снимает» (как в Уроке 26), элемент «убирает».
- EN: класс “takes off”, элемент “takes … off the page”.
- «o'chirish» в речи не беру: в Уроке 26 «qoidasi o'chdi» значит «выключилось». Печатно в META — можно.

**2. Формула естественная.** Окончательно: «remove buyrug'ida nuqtadan oldin kim tursa, o'sha ketadi, qavs ichi esa bo'sh».
- С Уроком 32 стыкуется противопоставлением, и в этом же вся разгадка: «append buyrug'ida nuqtadan oldin — qayerga qo'yamiz. Men remove buyrug'ida ham shunday deb o'ylabman».
- Коди перенёс формулу `append` на `remove`.
- Аффиксы стоят на слове «buyrug'i», а не на коде.

**3. Печатно:**
- `JE_UI.removed` — «sahifadan olib tashlandi». «olindi» можно прочесть как «получено».
- `JE_UI.notOnPage` — «sahifada emas edi — hech narsa o'zgarmadi». Совпадает с `JE_UI.detached` «sahifada emas».

**4. Список найденных и «свежий список».**
- NodeList — «topilganlar ro'yxati», один раз (S3 `steps[0]`, как в Уроке 24). Дальше — «items ro'yxati».
- У `ul` — «o'yinchilar ro'yxati», «ro'yxatning o'zi». Иначе два «ro'yxat» на одном экране спутаются.
- «Свежий» — «har bosishda qaytadan yig'iladi». «yangi ro'yxat» не беру: звучит как новый `ul`.
- Номер в списке — «indeks», как в Уроках 16 и 24, не «номер».

**5. `OUT`** — раздел 3.
- Имена игроков — из Урока 32.
- Поле карточки «Chiqish» — своё: «Kim chiqadi?». `OUT.namePh` «Ismingiz» по смыслу не подходит: уходит не обязательно сам ученик.

**6. Мост.** «Buni har biri bilan qil» — калька. Беру: «Har biriga shuni qil» deb qisqa aytib bo'lmaydimi?

**7. Названия.**
- META — «33-dars. Elementlarni o'chiramiz: remove». Совпадает с `UI.next` Урока 32; «Elementlarni o'chirish» из черновика ломает ряд «yaratamiz / o'chiramiz».
- `UI.next` (Урок 34) — «Har bir element bilan: forEach» / «С каждым элементом: forEach» / “With each element: forEach”.
  - Стыкуется с мостом («har biriga shuni qil»).
  - Не повторяет «Перебор массива циклом» Урока 20.
  - Окончательное название — за методистом Урока 34; META Урока 34 должна ему равняться.

**8. Первая фраза H2 — вопрос моста E1 Урока 32 дословно:**
- «Elementni sahifadan qanday olib tashlaymiz?» / «Как убрать элемент со страницы?» / “How do we take an element off the page?”
- Вторая фраза новая. «O'tgan darsni shu savol bilan tugatgandik» уже стоит в S1 Урока 32 (по 31/03).

## 2. Замечания к замыслу

**Неправда на части ввода:**
1. **S4 R1 `whole33`, вторая фраза «Класс тут ни при чём»** — к вводу `remove()` не относится.
   - Нужна отдельная причина `cls33`: в поле есть `classList`. Она стоит перед `whole33`.
   - `vali.classList.remove()` выполняется молча.
2. **S4 R2 `otherOne` «Ушёл не тот игрок»** — на `h1`, `#players li:first-child` и пр. ушёл не игрок. Текст нейтральный: «boshqa element ketdi».
3. **S4 R3 — порядок причин.** `-1` — число и «красное», поэтому сейчас ловится `byHandIdx` («пунктов становится меньше»), а это неправда. `negIdx` должна стоять перед `byHandIdx`.
4. **S6 R1 `fixNo.cls` «снимает классы».** `classList.remove()` без аргументов не снимает ничего. Текст: «classList elementning class nomlari bilan ishlaydi».
5. **S7 `empty1` / `empty2` (Урок 28 — «нет имени функции»)** не подходят к слотам.
   - «Chiqish» — одно поле.
   - «Bekor qilish» — оба поля обязательны: это две разные функции.
   - «Spam» — пусто, только если пусты оба: найти можно и в ¤2.
6. **S7 `nobody33` «Проверь, что коробка нашла»** — на `items[i + 1]` коробка ни при чём. Текст нейтральный: селектор и индекс.
7. **S7 `noMatch33` «Имя совпало»** — совпало ли, мы не знаем. Текст: «Vali yozilgan edi, lekin u joyida qoldi».
8. **S7 `noBack33` «Убранное лежит в коробке last»** — неправда, если ученик не сохранил элемент.
   - Нужен нейтральный текст.
   - Отдельная причина `nullBack33`: в списке появился текст «null», а `let last` в ¤1 нет.
9. **S7 `notLast` (Урок 32) «Yangi elementlar»** — вернувшаяся задача не новая. Нужен свой `backNotLast`.
10. **S7 «Spam» `listGone` (S4 R2 — «селектор нашёл сам список»)** — в «Spam» уходит чат, не список. Нужен свой `chatGone`.
11. **S7 `byHand33` «ушёл прежний»** — на скрытой странице Vali может не быть, и тогда не ушёл никто. Текст нейтральный.
12. **S7 `localLast`** — то же самое и для `const last`.
13. **S1** — нет `twin.why` у R3, подсказок раундов, `hint3`, `twinNo`. Добавлены.

**Расхождения с курсом:**
14. **Апостроф перед аффиксом у кода и имён:** «append'dagidek», «Vali'ni», «remove'ga», «createElement'dan», «Elements'dan», «Madina'ni», «classList'da».
    - Имена склоняются как обычно: «Valini», «Madinani».
    - У кода аффикс уходит на узбекское слово: «append buyrug'ida», «Elements bo'limidan».
15. **S2 `steps[0]` «belgisi bilan»** — «belgi» в курсе значит «знак». Текст: «yonida «sahifada emas» deb yozilgan».
16. **Повторы зачинов Коди:**
    - S1 `riddle` «Mana qayerda adashganman!» — пятый раз;
    - E2 «Esingizdami, men …, degandim?» — Уроки 13, 15;
    - H2 «Mantiqan to'g'ri!» почти совпадает с «Mantiqan shunday-ku!» из Урока 24;
    - мост «Buni keyingi darsda bilib olamiz!» — Урок 31;
    - S6 `say` почти дословно S7 Урока 32;
    - S4 «Endi o'zingiz!» — S5 Урока 32.

    Все заменены.
17. **Имена в RU/EN.** Vali, Madina, Sardor берутся из `OUT`: Ваня / Маша / Саша, Ben / Mia / Sam.
    - Род в RU здесь у персонажа, не у ученика: «Ваня ушёл», «Маша на месте».
18. **«номер последнего»** — в курсе «indeks» / «индекс» / “index”.
19. **RU S2 `help[1]` «remove снимает элемент»** — «снимает» занято под класс. Здесь «убирает».
20. **META «Elementlarni o'chirish»** → «Elementlarni o'chiramiz», как `UI.next` Урока 32.
21. **S7 поле «Ism»** → «Kim chiqadi?» (п. 1.5).
22. **H2 `say[0]` «O'tgan darsni shu savol bilan tugatgandik»** — дословно S1 Урока 32. Заменено.

**Проверка вводов:**

| Ввод | Где | Что выходит | Причина | Правдиво |
|---|---|---|---|---|
| `remove` | S4 R1 | Madina · Sardor | успех | — |
| `replaceWith` | S4 R1 | Madina · Sardor | успех | — |
| `classList.remove` | S4 R1 | тихо, Vali на месте | `cls33` (A) | да |
| `remove()` | S4 R1 | синтаксис | `whole33` | да |
| `Remove` | S4 R1 | TypeError | `caseRemove` | да |
| `pop` | S4 R1 | TypeError | `arrCmd` | да |
| `removeChild` | S4 R1 | «1 argument required» | `moreArgs33` | да |
| `delete` | S4 R1 | not a function | `noMethod33` | да |
| `focus` | S4 R1 | тихо | `nothing33` | да |
| `#sardor`, `li:last-child` | S4 R2 | Madina · Vali | успех | — |
| `sardor` | S4 R2 | null → TypeError | `noHash` | да |
| `#Sardor` | S4 R2 | null | `caseSel33` | да |
| `.sardor` | S4 R2 | null | `dotNotHash` | да |
| `li` | S4 R2 | ушла Madina | `firstLi` | да |
| `ul` | S4 R2 | ушёл список | `listGone` | да |
| `h1` | S4 R2 | ушёл заголовок | `otherOne` (B) | да |
| `#vali` | S4 R2 | ушёл Vali | `otherOne` | да |
| `items.length - 1` | S4 R3 | по одному, и на 5 тоже | успех | — |
| `items.length` | S4 R3 | undefined → TypeError | `edge33` | да |
| `0` | S4 R3 | уходит первый | `first33` | да |
| `-1` | S4 R3 | красное на 1-м нажатии | `negIdx` (C) | да |
| `2` | S4 R3 | красное на 2-м нажатии | `byHandIdx` | да |
| `length - 1` | S4 R3 | глобальное `length` → -1 → TypeError | `noArr33` | да |
| `vali.classList.remove();` | S6 R1 | тихо | `fixNo.cls` (D) | да |
| ¤1 без сохранения, ¤2 `list.append(last)` | S7 Bekor | текст «null» | `nullBack33` (E) | да |
| `const last = …` в ¤1 | S7 Bekor | «null» | `localLast` | да |
| `=== "Vali"` | S7 Chiqish, скрыт. | не так | `byHand33` (E) | да |
| `chat.remove()` | S7 Spam | ушёл чат | `chatGone` (E) | да |

**Риски длины на 360×640:**
- `localLast` — около 30 слов uz;
- S6 R2 `why` — около 35;
- S1 R1 `riddle` — около 45;
- цель «Bekor qilish» — три строки uz;
- плашка E2 `who` в RU — две строки;
- надпись кнопки «Oxirgisini chiqarish» — проверить ширину в окне 360.

## 3. Тексты

Узбекский — первым, RU — на «ты» без рода, EN — на “you”.
- В звучащих строках нет `+ = < > / { } ( ) ;` и квадратных скобок, числа — словами.
- Ввод ученика не звучит, имена из `OUT` звучат.
- `id` и `class` — английские во всех языках.

### META, UI, JE_UI, OUT
```
META.lessonTitle → L3("33-dars. Elementlarni o'chiramiz: remove", 'Урок 33. Удаляем элементы: remove', 'Lesson 33. Removing elements: remove')
UI.next → L3('Har bir element bilan: forEach', 'С каждым элементом: forEach', 'With each element: forEach')
JE_UI.removed → L3("sahifadan olib tashlandi", 'убран со страницы', 'taken off the page')
JE_UI.notOnPage → L3("sahifada emas edi — hech narsa o'zgarmadi", 'его и так не было на странице — ничего не изменилось', 'it wasn’t on the page, so nothing changed')
Ссылкой: JE_UI.detached, appended, moved, UI.runRow (Урок 32); JE_UI.notCalled (Урок 13); UI.clickRow, UI.tryClick, UI.waiting (Урок 27); UI.typedRow (Урок 28); UI.pickTable, UI.unchecked, UI.expected, UI.got, UI.nextLesson, UI.finish (Уроки 23–30).

OUT ссылкой: madina (Урок 28: Madina / Маша / Mia); vali, sardor, hidden4, kodiHi, chatTitle (Урок 32); ali (Урок 28); kodi; clear (Урок 28 — «Tozalash»; если там другой текст — OUT.clearAll ниже).
OUT.tourH1 → L3('Kodi Run turniri', 'Турнир Kodi Run', 'Kodi Run tournament')
OUT.outLast → L3('Oxirgisini chiqarish', 'Убрать последнего', 'Remove last')
OUT.clearAll → L3('Tozalash', 'Очистить', 'Clear')
OUT.outBtn → L3('Chiqarish', 'Убрать', 'Remove')
OUT.outPh → L3('Kim chiqadi?', 'Кто уходит?', 'Who’s leaving?')
OUT.tasksH1 → L3('Vazifalar', 'Дела', 'To-do')
OUT.task1 → L3('Uy vazifasi', 'Уроки', 'Homework')   OUT.task2 → L3('Sport', 'Спорт', 'Sport')   OUT.task3 → L3('Kitob', 'Книга', 'Book')
OUT.doneBtn → L3('Bajarildi', 'Готово', 'Done')   OUT.undoBtn → L3('Qaytarish', 'Вернуть', 'Bring back')
OUT.aliHow → L3('Ali: Qalaysan?', 'Аня: Как дела?', 'Amy: How’s it going?')
OUT.spam1 → L3('Sovrin yutib oling!', 'Выиграй приз!', 'Win a prize!')
OUT.spam2 → L3('Bepul tangalar!', 'Бесплатные монеты!', 'Free coins!')
OUT.spam3 → L3('Hoziroq bosing!', 'Жми скорее!', 'Click now!')             // скрытая страница «Spam»
Скрытая страница из пяти игроков: madina, vali, sardor, hidden4[0] (Lola), hidden4[1] (Timur / Тимур / Tim). Скрытая серия «Chiqish»: hidden4[0], затем madina.
Карточки S7: L3('Chiqish', 'Выход', 'Leave'), L3('Bekor qilish', 'Отмена', 'Undo'), L3('Spam', 'Спам', 'Spam').
```

### H2 — «Куда делся список?»
```
C.h2.say[0] → L3("Elementni sahifadan qanday olib tashlaymiz? O'tgan dars shu savolda to'xtagan edi. Vali turnirdan chiqdi. Men append bilan qanday yozsak, shunday yozdim: nuqtadan oldin ro'yxat, qavs ichida Vali. Sahifa qanday bo'ladi? Taxmin qiling!",
 'Как убрать элемент со страницы? На этом вопросе мы остановились. Ваня вышел из турнира. Я написал так же, как с append: перед точкой список, в скобках Ваня. Какой станет страница? Угадай!',
 'How do we take an element off the page? That’s where we stopped last time. Ben left the tournament. I wrote it the way we write append: the list before the dot, Ben in the brackets. What will the page look like? Take a guess!')
C.h2.right → L3("Topdingiz: butun ro'yxat ketdi.", 'Верно: пропал весь список.', 'Right: the whole list is gone.')
C.h2.wrong → L3("Vali emas — butun ro'yxat ketdi.", 'Ушёл не Ваня — ушёл весь список.', 'Not just Ben: the whole list is gone.')
C.h2.say[1] → L3("Butun ro'yxat yo'qoldi! Demak, remove bittalab olib tashlay olmas ekan — faqat hammasini birdan. Mayli: ro'yxatni olib tashlayman, qolgan o'yinchilarni esa append bilan qaytadan qo'yaman. Muammo hal!",
 'Пропал весь список! Значит, remove не умеет по одному — только всё сразу. Ладно: уберу список, а остальных игроков поставлю обратно через append. Проблема решена!',
 'The whole list is gone! So remove can’t take them one at a time, only all at once. Fine: I’ll remove the list and put the other players back with append. Problem solved!')
C.h2.askDone → L3("Topishmoq: remove faqat hammasini birdan olib tashlaydimi?", 'Загадка: remove убирает только всё сразу?', 'Riddle: does remove only take everything at once?')
```

### S1 — «Что уйдёт?»
```
C.s1.say → L3("Keling, tekshiramiz: kim ketadi, kim qoladi?", 'Давай проверим: кто уйдёт, а кто останется?', 'Let’s check: who goes and who stays?')
C.s1.ask → L3("Nima chiqishini tanlang", 'Выбери, что получится', 'Pick what will happen')
// R1
C.s1.rounds[0].right → L3("Faqat Vali ketdi!", 'Ушёл только Ваня!', 'Only Ben left!')
C.s1.rounds[0].no.allGone → L3("Nuqtadan oldin ro'yxat emas, Vali turibdi: faqat u ketadi.", 'Перед точкой не список, а Ваня: уходит только он.', 'Before the dot is Ben, not the list: only he goes.')
C.s1.rounds[0].no.error → L3("Qizil xabar yo'q: remove uchun qavs ichi bo'sh bo'ladi.", 'Красного нет: у remove скобки и должны быть пустыми.', 'No red: remove’s brackets are meant to be empty.')
C.s1.rounds[0].no.none → L3("Buyruq qavs bilan yozilgan — u bajarildi, Vali ketdi.", 'Команда со скобками — она выполнилась, Ваня ушёл.', 'The command has its brackets, so it ran, and Ben left.')
C.s1.riddle → L3("Ana gap qayerda ekan! append buyrug'ida nuqtadan oldin — qayerga qo'yamiz. Men remove buyrug'ida ham shunday deb o'ylabman. Yo'q: remove buyrug'ida nuqtadan oldin kim tursa, o'sha ketadi, qavs ichi esa bo'sh. Ro'yxatni yozgandim — ro'yxat ketdi. Valini yozsak, faqat Vali ketadi.",
 'Вот оно что! У append перед точкой — куда ставим. Я решил, что у remove так же. А нет: у remove уходит тот, кто перед точкой, а скобки пустые. Написал список — ушёл список. Напишем Ваню — уйдёт только Ваня.',
 'So that’s it! With append, the part before the dot is where we put things. I thought remove worked the same way. Nope: with remove, whoever stands before the dot is the one who goes, and the brackets stay empty. I wrote the list, so the list went. Write Ben, and only Ben goes.')
C.s1.rounds[0].twin.why → L3("Nuqtadan oldin sardor qutisi turibdi — Sardor ketdi.", 'Перед точкой коробка sardor — ушёл Саша.', 'The sardor box is before the dot, so Sam left.')
C.s1.rounds[0].hints[0] → L3("remove buyrug'ida nuqtadan oldin kim turibdi?", 'Кто стоит перед точкой у remove?', 'Who stands before the dot with remove?')
C.s1.rounds[0].hints[1] → L3("Qavs ichi bo'sh. Demak, kim ketadi — ro'yxatmi yoki nuqtadan oldingi elementmi?", 'Скобки пустые. Кто же уйдёт — список или тот, кто перед точкой?', 'The brackets are empty. So who goes, the list or whoever is before the dot?')
// R2
C.s1.rounds[1].right → L3("Vali joyida, faqat oltin rangi ketdi!", 'Ваня на месте, ушёл только золотой цвет!', 'Ben is still there; only the gold color is gone!')
C.s1.rounds[1].no.gone → L3("classList bilan remove faqat class nomini olib tashlaydi. Bandning o'zi qoladi.", 'classList.remove снимает только класс. Сам пункт остаётся.', 'classList.remove only takes off a class. The item itself stays.')
C.s1.rounds[1].no.allGone2 → L3("Ro'yxatga hech kim tegmadi — faqat Valining classi o'zgardi.", 'Список никто не трогал — поменялся только класс у Вани.', 'Nobody touched the list. Only Ben’s class changed.')
C.s1.rounds[1].no.error → L3("Qizil xabar yo'q: Valida active nomli class bor edi, u olib tashlandi.", 'Красного нет: у Вани был класс active, его и сняли.', 'No red: Ben had the active class, and it was taken off.')
C.s1.rounds[1].why → L3("classList bilan remove elementdan class kiyimini yechadi. Elementning o'zidagi remove esa uni butunlay sahifadan olib tashlaydi.", 'classList.remove снимает с элемента одежду — класс. А remove у самого элемента убирает его со страницы целиком.', 'classList.remove takes the clothes, the class, off the element. remove on the element itself takes the whole element off the page.')
C.s1.rounds[1].twin.why → L3("hidden nomli class olib tashlandi — va Lola ko'rindi. classList class nomini o'zgartiradi, elementni olib tashlamaydi.", 'Сняли класс hidden — и Лола появилась. classList меняет класс, а не убирает элемент.', 'The hidden class was taken off, and Lola showed up. classList changes a class; it doesn’t remove the element.')
C.s1.rounds[1].hints[0] → L3("Bu yerda remove kimga aytilyapti — elementgami yoki uning classList qismigami?", 'Кому здесь сказано remove — элементу или его classList?', 'Who is remove said to here, the element or its classList?')
C.s1.rounds[1].hints[1] → L3("Qavs ichida qaysi class nomi turibdi va u nimani beradi?", 'Какой класс стоит в скобках и что он даёт?', 'Which class is in the brackets, and what does it do?')
// R3
C.s1.rounds[2].right → L3("Quti elementni eslab qolishini bilasiz!", 'Ты знаешь: коробка помнит элемент!', 'You know the box remembers the element!')
C.s1.rounds[2].no.null → L3("Quti bo'shamadi: unda o'sha element turibdi, faqat sahifada emas.", 'Коробка не опустела: в ней тот же элемент, только не на странице.', 'The box didn’t empty: it holds the same element, just not on the page.')
C.s1.rounds[2].no.error → L3("Qizil xabar yo'q: olib tashlangan elementni ham o'qisa bo'ladi.", 'Красного нет: убранный элемент тоже можно читать.', 'No red: you can read an element even after it’s removed.')
C.s1.rounds[2].no.empty → L3("Matnni hech kim o'chirmadi — remove bandni faqat sahifadan oldi.", 'Текст никто не стирал — remove только снял пункт со страницы.', 'Nobody erased the text. remove only took the item off the page.')
C.s1.rounds[2].why → L3("Band sahifadan ketdi, lekin vali qutisi uni eslab qoldi: matni joyida. Xotiraga qarang — quti yana punktir chiziqda, xuddi yangi yaratilgan elementdek.",
 'Пункт ушёл со страницы, но коробка vali его помнит: текст на месте. Посмотри в «Память» — коробка снова пунктирная, как у только что созданного элемента.',
 'The item left the page, but the vali box remembers it: the text is still there. Look at Memory: the box is dashed again, like a freshly created element.')
C.s1.rounds[2].twin.why → L3("sardor qutisida o'sha element turibdi: id nomi ham joyida.", 'В коробке sardor тот же элемент: и id на месте.', 'The sardor box holds the same element: the id is still there too.')
C.s1.rounds[2].hints[0] → L3("remove dan keyin vali qutisida nima qoladi?", '…', '…')   → см. правку ниже
C.s1.rounds[2].hints[1] → L3("Matn yoki id elementning qayerida turadi — sahifadami yoki elementning o'zida?", 'Где живут текст и id — на странице или в самом элементе?', 'Where do the text and the id live, on the page or in the element itself?')
C.s1.hint3 → текст C.s2.hint3 Урока 29
C.s1.twinNo → L3("Xotira va Elements bo'limiga qarang.", 'Смотри на «Память» и Elements.', 'Look at Memory and Elements.')
C.s1.ok → L3("Endi qaysi remove nimani olib tashlashini oldindan bilasiz!", 'Теперь ты заранее знаешь, что убирает каждый remove!', 'Now you know ahead of time what each remove takes away!')
```
Правильная строка R3 `hints[0]` — без аффикса к коду:
`L3("Band sahifadan ketgach, vali qutisida nima qoladi?", 'Пункт ушёл со страницы — что осталось в коробке vali?', 'Once the item leaves the page, what’s left in the vali box?')`

### S2 — «Убрали — не уничтожили»
```
C.s2.say → L3("remove so'zi bizga tanish: classList bilan u class nomini olib tashlardi. Endi u elementning o'zini olib tashlaydi. Element qayerga ketadi? Kuzatamiz.",
 'Слово remove нам знакомо: с classList оно снимало класс. Теперь оно убирает сам элемент. Куда он девается? Следим.',
 'We know the word remove: with classList, it took off a class. Now it takes away the element itself. Where does it go? Let’s watch.')
C.s2.steps[0] → L3("Vali sahifadan ketdi, lekin yo'qolib ketmadi: u Xotirada, yonida «sahifada emas» deb yozilgan.", 'Ваня ушёл со страницы, но не исчез: он в «Памяти», рядом написано «не на странице».', 'Ben left the page, but he didn’t vanish: he’s in Memory, marked “not on the page”.')
C.s2.steps[1] → L3("Qutida element turibdi — demak, uni qaytarsa bo'ladi: append Valini ro'yxatning oxiriga qaytardi.", 'В коробке есть элемент — значит, его можно вернуть: append поставил Ваню обратно, в конец списка.', 'The box still holds the element, so it can come back: append put Ben back at the end of the list.')
C.s2.steps[2] → L3("Yangidan ishga tushirdik — va hamma yana joyida. remove index.html faylini o'zgartirmaydi, faqat hozirgi sahifani o'zgartiradi.", 'Запустили заново — и все снова на местах. remove не меняет файл index.html, он меняет только страницу сейчас.', 'We ran it again, and everyone’s back. remove doesn’t change the index.html file; it only changes the page right now.')
C.s2.steps[3] → L3("Farqiga qarang: hidden nomli class Madinani yashirdi, lekin Elements bo'limida u joyida. remove esa Valini Elements bo'limidan ham olib tashladi.", 'Сравни: класс hidden спрятал Машу, но в Elements она на месте. А remove убрал Ваню и из Elements.', 'Compare: the hidden class hid Mia, but she’s still in Elements. remove took Ben out of Elements too.')
C.s2.help[0] → L3("remove dan keyin Xotira va Elements bo'limiga qarang: Vali qayerda?", …)   → см. правку ниже
C.s2.help[1] → L3("remove elementni sahifadan olib tashlaydi. Quti uni eslab qoladi, append uni qaytara oladi. hidden nomli class esa faqat yashiradi: element Elements bo'limida qoladi.", 'remove убирает элемент со страницы. Коробка его помнит, и append может его вернуть. А класс hidden только прячет: в Elements элемент остаётся.', 'remove takes the element off the page. The box remembers it, and append can bring it back. The hidden class only hides it: the element stays in Elements.')
C.s2.help[2] → L3("Hayotda: kitobni javondan olib, sumkaga soldingiz. Javonda u yo'q, lekin butun — uni qaytarib qo'ysa bo'ladi.", 'В жизни: книгу сняли с полки и положили в рюкзак. На полке её нет, но она цела — можно поставить обратно.', 'In real life: you take a book off the shelf and put it in your bag. It’s not on the shelf, but it’s fine, and you can put it back.')
```
Правильная строка `help[0]`:
`L3("Element olib tashlangach, Xotira va Elements bo'limiga qarang: Vali qayerda?", 'После remove посмотри на «Память» и Elements: где Ваня?', 'After remove, look at Memory and Elements: where is Ben?')`

### S3 — «Кнопка "Oxirgisini chiqarish"»
```
C.s3.say → L3("Turnirda yangi tugma: «Oxirgisini chiqarish». Har bosishda ro'yxatdagi oxirgi o'yinchi chiqishi kerak. Har bosishda Xotiraga qarang.",
 'На турнире новая кнопка — «Убрать последнего». Каждое нажатие должно убирать последнего игрока в списке. Следи за «Памятью» при каждом нажатии.',
 'The tournament has a new button: “Remove last”. Each tap should remove the last player in the list. Watch Memory on every tap.')
C.s3.steps[0] → L3("Bosildi — funksiya ichida querySelectorAll bandlarni qaytadan yig'di. Bu topilganlar ro'yxati, unda uchta band. Oxirgisining indeksi — length minus bir, bu yerda ikki. Sardor chiqdi.",
 'Нажатие — и querySelectorAll внутри функции заново собрал пункты. Это список найденных, в нём три пункта. Индекс последнего — length минус один, здесь два. Саша ушёл.',
 'A tap, and querySelectorAll inside the function gathered the items again. That’s the list of what was found: three items. The last one’s index is length minus one, here two. Sam left.')
C.s3.steps[1] → L3("Yana bosildi — items ro'yxati yana qaytadan yig'ildi, endi unda ikkita band. Vali chiqdi.", 'Снова нажатие — список items собрался заново, теперь в нём два пункта. Ушёл Ваня.', 'Another tap: the items list was gathered again, and now it has two items. Ben left.')
C.s3.steps[2] → L3("Jimjitlik! items ro'yxati bir marta, ishga tushganda yig'ilgan va unda hamon uchta band. Oxirgisi — Sardor, lekin u allaqachon sahifada emas, shuning uchun remove hech narsani o'zgartirmadi.",
 'Тишина! Список items собран один раз, при запуске, и в нём всё ещё три пункта. Последний — Саша, но его уже нет на странице, поэтому remove ничего не изменил.',
 'Silence! The items list was gathered once, at Run, and it still has three items. The last one is Sam, but he’s already off the page, so remove changed nothing.')
C.s3.steps[3] → L3("Bandlarni funksiya ichida qidiring — shunda items ro'yxati har bosishda qaytadan yig'iladi.", 'Ищи пункты внутри функции — тогда список items собирается заново при каждом нажатии.', 'Look for the items inside the function, so the items list is gathered again on every tap.')
C.s3.help[0] → L3("Ikkinchi bosishda items ro'yxatida nechta band bor — birinchi ishga tushirishda va ikkinchisida?", 'Сколько пунктов в items при втором нажатии — в первом запуске и во втором?', 'How many items are in items on the second tap, in the first run and in the second?')
C.s3.help[1] → L3("querySelectorAll o'z qatori bajarilgan paytda topganini eslab qoladi. Funksiya ichidagi qator har bosishda bajariladi, tashqaridagisi esa bir marta.", 'querySelectorAll запоминает то, что нашёл, в момент своей строки. Строка внутри функции выполняется при каждом нажатии, а снаружи — один раз.', 'querySelectorAll remembers what it found at the moment its line runs. A line inside the function runs on every tap; one outside runs once.')
C.s3.help[2] → L3("Hayotda: ertalab yozilgan xaridlar ro'yxati. Kechqurun muzlatkichda boshqa narsalar — ro'yxatni qaytadan yozish kerak.", 'В жизни: список покупок, написанный утром. Вечером в холодильнике уже другое — список надо писать заново.', 'In real life: a shopping list written in the morning. By evening the fridge has changed, so you need to write the list again.')
```

### S4 — «Игроки уходят»
```
C.s4.say → L3("Endi siz yozasiz! Har safar bitta bo'sh joy — va aynan kerakli o'yinchi chiqishi kerak.", 'Теперь пишешь ты! Каждый раз одно пустое место — и уйти должен ровно тот, кто нужен.', 'Now you write! One blank each time, and exactly the right player has to leave.')
// R1 — vali.¤();
C.s4.rounds[0].goal → L3("Kerak: Vali ro'yxatdan chiqdi", 'Нужно: Ваня ушёл из списка', 'Goal: Ben is out of the list')
C.s4.rounds[0].ask → L3("Elementni olib tashlaydigan buyruqni yozing", 'Впиши команду, которая убирает элемент', 'Type the command that removes an element')
C.s4.rounds[0].msgs.cls33 → L3("classList bu yerda kerak emas: class emas, Valining o'zi ketishi kerak.", 'classList тут не нужен: уйти должен не класс, а сам Ваня.', 'classList isn’t needed here: Ben himself has to go, not a class.')
C.s4.rounds[0].msgs.whole33 → L3("Bu yerga faqat buyruq nomi yoziladi: vali, nuqta va qavslar allaqachon turibdi.", 'Сюда — только имя команды: vali, точка и скобки уже есть.', 'Only the command name goes here: vali, the dot and the brackets are already there.')
C.s4.rounds[0].msgs.caseRemove → L3("Qizil xabar: bu buyruq faqat kichik harflar bilan yoziladi.", 'Красное: эту команду пишут только маленькими буквами.', 'Red: this command is written in lowercase only.')
C.s4.rounds[0].msgs.arrCmd → L3("Bu massiv buyrug'i, elementda u yo'q — qizil xabar chiqdi. Elementni sahifadan boshqa buyruq olib tashlaydi.", 'Это команда массива, у элемента её нет — красное. Элемент со страницы убирает другая команда.', 'That’s an array command; elements don’t have it, so there’s red. A different command takes an element off the page.')
C.s4.rounds[0].msgs.moreArgs33 → L3("Bu buyruq qavs ichida nimanidir kutadi — qizil xabar chiqdi. Qavs ichi bo'sh holda elementni olib tashlaydigan buyruq kerak.", 'Эта команда ждёт что-то в скобках — красное. Нужна та, что убирает элемент с пустыми скобками.', 'That command expects something in the brackets, so there’s red. You need the one that removes an element with empty brackets.')
C.s4.rounds[0].msgs.noMethod33 → L3("Elementda bunday buyruq yo'q — qizil xabar chiqdi. Sahifadan olib tashlaydigan buyruq kerak.", 'У элемента нет такой команды — красное. Нужна та, что убирает со страницы.', 'Elements have no such command, so there’s red. You need the one that takes it off the page.')
C.s4.rounds[0].msgs.nothing33 → L3("Buyruq bajarildi, lekin Vali joyida. Sahifadan olib tashlaydigan buyruq kerak.", 'Команда выполнилась, но Ваня на месте. Нужна та, что убирает со страницы.', 'The command ran, but Ben is still there. You need the one that takes it off the page.')
C.s4.rounds[0].hints[0] → L3("Oldingi ekranlarda elementni qaysi buyruq bilan olib tashladik?", 'Какой командой мы убирали элемент на прошлых экранах?', 'Which command did we use to remove an element on the last screens?')
C.s4.rounds[0].hints[1] → L3("classList bilan class nomini qaysi so'z olib tashlardi? Uni elementning o'ziga aytsak-chi?", 'Какое слово у classList снимало класс? А если сказать его самому элементу?', 'Which word took a class off with classList? What if you say it to the element itself?')
C.s4.rounds[0].hints[2] → L3("Namunaga qarang: unda boshqa quti.", 'Посмотри на образец: там другая коробка.', 'Look at the example: it uses a different box.')     // card.remove();
C.s4.rounds[0].right → L3("Vali chiqdi!", 'Ваня ушёл!', 'Ben is out!')
// R2 — document.querySelector("¤").remove();
C.s4.rounds[1].goal → L3("Kerak: Sardor ro'yxatdan chiqdi", 'Нужно: Саша ушёл из списка', 'Goal: Sam is out of the list')
C.s4.rounds[1].ask → L3("Sardor bandining selektorini yozing", 'Впиши селектор пункта Саши', 'Type the selector for Sam’s item')
C.s4.rounds[1].msgs.whole33b → L3("Bu yerga faqat selektor yoziladi: qo'shtirnoq va qavslar allaqachon turibdi.", 'Сюда — только селектор: кавычки и скобки уже есть.', 'Only the selector goes here: the quotes and brackets are already there.')
C.s4.rounds[1].msgs.noHash → L3("Panjarasiz brauzer sardor degan tegni qidiradi — bunday teg yo'q: null, olib tashlaydigan narsa yo'q, qizil xabar chiqdi. id panjara bilan qidiriladi.", 'Без решётки браузер ищет тег sardor — такого нет: null, убирать некого — красное. id ищут с решёткой.', 'Without the hash, the browser looks for a tag called sardor. There isn’t one: null, nothing to remove, so there’s red. You search for an id with a hash.')
C.s4.rounds[1].msgs.caseSel33 → L3("Qizil xabar: bunday id yo'q — null. id index.html faylidagidek, harfma-harf yoziladi.", 'Красное: такого id нет — null. id пишут буква в букву, как в index.html.', 'Red: there’s no such id, so null. Write the id letter for letter, as in index.html.')
C.s4.rounds[1].msgs.dotNotHash → L3("Nuqta class nomini qidiradi, Sardorda esa bunday class yo'q: null — qizil xabar. index.html faylida unda nima borligiga qarang.", 'Точка ищет класс, а у Саши такого класса нет: null — красное. Посмотри в index.html, что у него есть.', 'A dot looks for a class, and Sam has no such class: null, so there’s red. Check index.html to see what he has.')
C.s4.rounds[1].msgs.firstLi → L3("querySelector birinchi topilganini beradi — Madina chiqdi. Faqat Sardorga mos selektor kerak.", 'querySelector отдаёт первый найденный — ушла Маша. Нужен селектор только для Саши.', 'querySelector gives the first match, so Mia left. You need a selector that fits only Sam.')
C.s4.rounds[1].msgs.listGone → L3("Butun ro'yxat ketdi: selektor bandni emas, ro'yxatning o'zini topdi.", 'Ушёл весь список: селектор нашёл сам список, а не пункт.', 'The whole list left: the selector found the list itself, not an item.')
C.s4.rounds[1].msgs.otherOne → L3("Boshqa element ketdi, Sardor esa joyida. index.html faylida uning id nomiga qarang.", 'Ушёл другой элемент, а Саша на месте. Посмотри его id в index.html.', 'A different element left, and Sam is still there. Check his id in index.html.')
C.s4.rounds[1].msgs.nullSel → L3("Sahifada bunday narsa yo'q — null, olib tashlaydigan narsa yo'q, qizil xabar chiqdi.", 'Такого на странице нет — null, убирать некого — красное.', 'There’s nothing like that on the page: null, nothing to remove, so there’s red.')
C.s4.rounds[1].hints[0] → L3("index.html faylida Sardor bandida boshqalarda yo'q nima bor?", 'Что есть у пункта Саши в index.html, чего нет у других?', 'What does Sam’s item have in index.html that the others don’t?')
C.s4.rounds[1].hints[1] → L3("Selektorda id qaysi belgi bilan qidiriladi?", 'Каким знаком в селекторе ищут по id?', 'Which sign do you use in a selector to search by id?')
C.s4.rounds[1].hints[2] → L3("Namunaga qarang: unda boshqa id.", 'Посмотри на образец: там другой id.', 'Look at the example: a different id.')     // document.querySelector("#hint").remove();
C.s4.rounds[1].right → L3("Sardor chiqdi!", 'Саша ушёл!', 'Sam is out!')
// R3 — items[¤].remove();
C.s4.rounds[2].goal → L3("Kerak: har bosishda oxirgi o'yinchi chiqadi", 'Нужно: при каждом нажатии уходит последний игрок', 'Goal: each tap removes the last player')
C.s4.rounds[2].ask → L3("Oxirgi bandning indeksini yozing", 'Впиши индекс последнего пункта', 'Type the index of the last item')
C.s4.rounds[2].msgs.whole33c → L3("Bu yerga faqat indeks yoziladi: kvadrat qavslar va remove allaqachon turibdi.", 'Сюда — только индекс: квадратные скобки и remove уже есть.', 'Only the index goes here: the square brackets and remove are already there.')
C.s4.rounds[2].msgs.noArr33 → L3("length ro'yxatniki: items, nuqta, length.", 'length — у списка: items, точка, length.', 'length belongs to the list: items, dot, length.')
C.s4.rounds[2].msgs.edge33 → L3("length indeksi — chegaradan tashqarida: u yerda undefined, olib tashlaydigan narsa yo'q, qizil xabar chiqdi. Oxirgi band bitta indeks oldinroq turadi.", 'Индекс length — за краем: там undefined, убирать некого — красное. Последний стоит на один индекс раньше.', 'Index length is past the edge: there’s undefined there, nothing to remove, so there’s red. The last item is one index earlier.')
C.s4.rounds[2].msgs.first33 → L3("Oxirgisi emas, birinchisi chiqdi: nol indeksi — ro'yxatning boshi.", 'Ушёл первый, а не последний: индекс ноль — начало списка.', 'The first one left, not the last: index zero is the start of the list.')
C.s4.rounds[2].msgs.negIdx → L3("Ro'yxatda minusli indeks yo'q — u yerda undefined, olib tashlaydigan narsa yo'q, qizil xabar chiqdi. Ro'yxat uzunligidan hisoblang.", 'Индексов с минусом у списка нет — там undefined, убирать некого — красное. Считай от длины списка.', 'Lists have no negative indexes: there’s undefined there, nothing to remove, so there’s red. Count from the list’s length.')
C.s4.rounds[2].msgs.byHandIdx → L3("Indeks qo'lda yozilgan: bandlar kamayib boradi va u chegaradan chiqib ketadi — qizil xabar chiqdi. Oxirgisining indeksini ro'yxat uzunligidan oling.", 'Индекс записан руками: пунктов становится меньше, и он уходит за край — красное. Индекс последнего бери из длины списка.', 'The index is typed in by hand: the items keep getting fewer, and it goes past the edge, so there’s red. Get the last index from the list’s length.')
C.s4.rounds[2].msgs.table33 → L3("Kerakli o'yinchilar chiqmadi. Bosishlar jadvaliga qarang.", 'Ушли не те. Посмотри на таблицу нажатий.', 'The wrong players left. Look at the table of taps.')
C.s4.rounds[2].msgs.hidden33 → L3("Uzunroq ro'yxatda ham tekshirdik — natija boshqacha chiqdi. Jadvalga qarang.", 'Мы проверили на списке подлиннее — вышло не то. Посмотри на таблицу.', 'We checked on a longer list, and it came out different. Look at the table.')
C.s4.rounds[2].hints[0] → L3("Bandlar uchta bo'lsa, oxirgisining indeksi qanday? Beshta bo'lsa-chi?", 'Какой индекс у последнего, если пунктов три? А если пять?', 'What’s the last item’s index if there are three? And if there are five?')
C.s4.rounds[2].hints[1] → L3("Oxirgi bandning indeksini ro'yxat uzunligidan qanday olamiz — undan nimani ayiramiz?", 'Как получить индекс последнего из длины списка — что от неё отнять?', 'How do you get the last index from the list’s length? What do you subtract from it?')
C.s4.rounds[2].hints[2] → L3("Namunaga qarang: unda boshqa ro'yxat va boshqa ish.", 'Посмотри на образец: там другой список и другое действие.', 'Look at the example: a different list and a different action.')     // cards[cards.length - 1].textContent = "Oxirgi";
C.s4.rounds[2].right → L3("Har bosishda oxirgisi chiqyapti!", 'Каждое нажатие убирает последнего!', 'Every tap removes the last one!')
C.s4.ok → L3("Aynan kerakli o'yinchi chiqyapti — bittalab ham, bosganda ham!", 'Уходит ровно тот, кто нужен, — хоть по одному, хоть по нажатию!', 'Exactly the right player leaves, one at a time or on a tap!')
```
В голосе `whole33c` — «kvadrat qavslar», словами, как в Уроке 17.

### S5 — «Tozalash»
```
C.s5.say → L3("«Tozalash» tugmasi ro'yxatni bo'shatishi kerak, lekin ro'yxatning o'zi qolsin — yangi o'yinchilar uchun.", 'Кнопка «Очистить» должна опустошить список — но сам список пусть останется: для новых игроков.', 'The “Clear” button should empty the list, but the list itself should stay, for new players.')
C.s5.ask → L3("Tozalash funksiyasini yig'ing", 'Собери функцию очистки', 'Build the clear function')
C.s5.goal → L3("Kerak: «Tozalash» bosilsa, ro'yxat bo'shaydi, lekin ro'yxatning o'zi qoladi", 'Нужно: после «Очистить» список пуст, но сам список на месте', 'Goal: after “Clear”, the list is empty, but the list itself stays')
C.s5.msgs.listSel → L3("O'yinchilar ro'yxatining o'zi topiladi va butunlay ketadi. Keyin yangi o'yinchilarni qo'yadigan joy qolmaydi.", 'Найдётся сам список игроков — и уйдёт целиком. Потом новых игроков будет некуда ставить.', 'It would find the player list itself, and the whole thing would go. Then there’d be nowhere to put new players.')
C.s5.msgs.noTag → L3("players degan teg yo'q — topilganlar ro'yxati bo'sh chiqadi va hech narsa ketmaydi.", 'Тега players нет — список найденных окажется пустым, и ничего не уйдёт.', 'There’s no players tag, so the list of found items would be empty and nothing would go.')
C.s5.msgs.boxNotSel → L3("Qo'shtirnoqsiz li — quti nomi, bunday quti esa yo'q — qizil xabar chiqadi. Selektor qo'shtirnoqda yoziladi.", 'Без кавычек li — имя коробки, а такой нет — будет красное. Селектор пишут в кавычках.', 'Without quotes, li is a box name, and there’s no such box, so there’ll be red. Selectors go in quotes.')
C.s5.msgs.p1 → L3("Nimani qidiramiz — ro'yxatning har bir bandinimi?", 'Что ищем — каждый пункт списка?', 'What are we looking for? Each item in the list?')
C.s5.msgs.wholeList → L3("Topilganlar ro'yxatida remove yo'q — qizil xabar chiqadi. Har bir band bittalab olib tashlanadi.", 'У списка найденных нет remove — будет красное. Убирают каждый пункт по одному.', 'The list of found items has no remove, so there’ll be red. Each item is removed one at a time.')
C.s5.msgs.zeroOnly → L3("Har aylanishda birinchi topilgan olib tashlanadi — faqat Madina ketadi.", 'В каждом круге будет убираться первый найденный — уйдёт только Маша.', 'Every lap would remove the first item found, so only Mia would go.')
C.s5.msgs.idxOnly → L3("i — son, uni olib tashlab bo'lmaydi — qizil xabar chiqadi. i indeksidagi band kerak.", 'i — число, его не уберёшь — будет красное. Нужен пункт с индексом i.', 'i is a number, and you can’t remove it, so there’ll be red. You need the item at index i.')
C.s5.msgs.p2 → L3("Bu aylanishda kimni olib tashlaymiz?", 'Кого убираем в этом круге?', 'Who do we remove on this lap?')
C.s5.hints[0] → L3("Nimani qidiramiz va har aylanishda kimni olib tashlaymiz?", 'Что ищем и кого убираем в каждом круге?', 'What do we look for, and who do we remove on each lap?')
C.s5.hints[1] → L3("Qaysi selektor hamma bandlarni topadi, lekin ro'yxatning o'zini emas? Shu aylanishdagi bandni items ichidan qanday olamiz?", 'Какой селектор найдёт все пункты, но не сам список? Как достать пункт этого круга из items?', 'Which selector finds all the items but not the list itself? How do you get this lap’s item out of items?')
C.s5.hints[2] → L3("Namunaga qarang: unda boshqa selektor va boshqa quti.", 'Посмотри на образец: там другой селектор и другая коробка.', 'Look at the example: a different selector and a different box.')
C.s5.hintLit — Урок 28
C.s5.ok → L3("Toza! Bandlar bittalab ketdi, ro'yxatning o'zi esa qoldi — yangi o'yinchilarni kutyapti.", 'Чисто! Пункты ушли по одному, а сам список остался — ждёт новых игроков.', 'All clear! The items left one by one, and the list itself stayed, waiting for new players.')
```

### S6 — «Найди и почини»
```
C.s6.say → L3("Uchta tugma kerakli narsani olib tashlamayapti. Qizil xabar deyarli yo'q, shuning uchun sahifa va Xotiraga qarang!", 'Три кнопки убирают не то. Красного почти нет — так что смотри на страницу и «Память»!', 'Three buttons remove the wrong thing. There’s almost no red, so look at the page and Memory!')
// R1
C.s6.rounds[0].goal → L3("Kerak: faqat Vali chiqadi", 'Нужно: уходит только Ваня', 'Goal: only Ben leaves')
C.s6.rounds[0].fixNo.list → L3("Nuqtadan oldin hamon ro'yxat — o'sha ketadi.", 'Перед точкой всё ещё список — он и уходит.', 'The list is still before the dot, so it’s what goes.')
C.s6.rounds[0].fixNo.cls → L3("classList elementning class nomlari bilan ishlaydi: Vali joyida qoladi.", 'classList работает с классами элемента: Ваня остаётся на месте.', 'classList works with the element’s classes: Ben stays put.')
C.s6.msgOk → L3("Bu qator to'g'ri. Muammo elementni olib tashlaydigan joyda.", 'Эта строка верна. Беда там, где элемент убирают.', 'This line is fine. The trouble is where the element gets removed.')
C.s6.rounds[0].why → L3("remove qavs ichiga qaramaydi: nuqtadan oldin kim tursa, o'sha ketadi. Nuqtadan oldin ro'yxat — ro'yxat ketdi.", 'remove не смотрит в скобки: уходит тот, кто перед точкой. Перед точкой список — ушёл список.', 'remove doesn’t look in the brackets: whoever is before the dot goes. The list was before the dot, so the list went.')
C.s6.rounds[0].right → L3("Faqat Vali chiqdi!", 'Ушёл только Ваня!', 'Only Ben left!')
C.s6.rounds[0].hint1 → L3("Sahifadan kim ketdi — nuqtadan oldin kim turibdi?", 'Кто ушёл со страницы — и кто стоит перед точкой?', 'Who left the page, and who stands before the dot?')
C.s6.rounds[0].hint2 → L3("Faqat Vali ketishi uchun nuqtadan oldin kimni yozish kerak?", 'Кого поставить перед точкой, чтобы ушёл только Ваня?', 'Who should go before the dot so that only Ben leaves?')
// R2
C.s6.rounds[1].goal → L3("Kerak: har bosishda oxirgisi chiqadi", 'Нужно: при каждом нажатии уходит последний', 'Goal: each tap removes the last one')
C.s6.rounds[1].fixNo.after → L3("Baribir bir marta — ishga tushganda: ikkinchi bosish yana jim.", 'Всё равно один раз — при запуске: второе нажатие опять молчит.', 'Still once, at Run: the second tap is silent again.')
C.s6.rounds[1].fixNo.ul → L3("Endi topilganlar ro'yxatida ro'yxatning o'zi turibdi — u butunlay ketadi.", 'Теперь в списке найденных сам список — он уйдёт целиком.', 'Now the list of found items holds the list itself, and the whole thing would go.')
C.s6.msgOk4 → L3("Bu qator to'g'ri: oxirgisining indeksi — length minus bir. items ro'yxati qachon yig'ilyapti?", 'Эта строка верна: индекс последнего — length минус один. Когда собирается список items?', 'This line is fine: the last index is length minus one. When is the items list gathered?')
C.s6.rounds[1].why → L3("Topilganlar ro'yxati o'z qatori bajarilganda yig'iladi. Funksiyadan tashqarida — bir marta, ishga tushganda, va unda ketib bo'lgan Sardor ham qolib ketdi. Funksiya ichida esa ro'yxat har bosishda qaytadan yig'iladi.",
 'Список найденных собирается, когда выполняется его строка. Вне функции — один раз, при запуске, и в нём так и остался ушедший Саша. Внутри функции список собирается заново при каждом нажатии.',
 'The list of found items is gathered when its line runs. Outside the function, that’s once, at Run, and Sam stayed in it even after he left. Inside the function, the list is gathered again on every tap.')
C.s6.rounds[1].right → L3("Har bosishda oxirgisi chiqyapti!", 'Каждое нажатие убирает последнего!', 'Every tap removes the last one!')
C.s6.rounds[1].hint1 → L3("Ikkinchi bosishda items ro'yxatida nechta band bor? Xotiraga qarang.", 'Сколько пунктов в items при втором нажатии? Посмотри в «Память».', 'How many items are in items on the second tap? Look at Memory.')
C.s6.rounds[1].hint2 → L3("querySelectorAll qatori qachon bajariladi — ishga tushgandami yoki bosganda?", 'Когда выполняется строка с querySelectorAll — при запуске или при нажатии?', 'When does the querySelectorAll line run, at Run or on a tap?')
// R3
C.s6.rounds[2].goal → L3("Kerak: Vali chiqadi", 'Нужно: Ваня уходит', 'Goal: Ben leaves')
C.s6.rounds[2].fixNo.case → L3("Qizil xabar: bu buyruq faqat kichik harflar bilan yoziladi.", 'Красное: эту команду пишут только маленькими буквами.', 'Red: this command is written in lowercase only.')
C.s6.rounds[2].fixNo.bare → L3("Qizil xabar: remove so'zini yolg'iz o'zi JavaScript bilmaydi. Buyruq element nomidan keyin, nuqta orqali yoziladi.", 'Красное: само по себе слово remove JavaScript не знает. Команду пишут через точку после элемента.', 'Red: JavaScript doesn’t know the word remove on its own. The command goes after the element, with a dot.')
C.s6.rounds[2].why → L3("Qavssiz buyruq bajarilmaydi — bu faqat uning nomi, xuddi funksiyalardagidek. Qavslar qo'yildi — Vali chiqdi.", 'Без скобок команда не выполняется — это только её имя, как с функциями. Поставили скобки — и Ваня ушёл.', 'Without brackets the command doesn’t run; it’s just its name, as with functions. Add the brackets, and Ben leaves.')
C.s6.rounds[2].right → L3("Vali chiqdi!", 'Ваня ушёл!', 'Ben is out!')
C.s6.rounds[2].hint1 → L3("Qizil xabar yo'q — lekin buyruq umuman bajarildimi? Hisob qismiga qarang.", 'Красного нет — а команда вообще выполнилась? Посмотри в «Расчёт».', 'There’s no red, but did the command run at all? Look at Calculation.')
C.s6.rounds[2].hint2 → L3("Buyruqni chaqirish uning nomini yozishdan nimasi bilan farq qiladi?", 'Чем вызов команды отличается от её имени?', 'How is calling a command different from just writing its name?')
C.s6.hint3Line, C.s6.hint3 — Урок 25
C.s6.ok → L3("Uchala tugma yana kerakli narsani olib tashlayapti!", 'Все три кнопки снова убирают то, что нужно!', 'All three buttons remove the right thing again!')
```

### S7 — «Своя кнопка»
```
C.s7.say → L3("Endi tugmani o'zingiz yasaysiz, namunasiz! Kartochka tanlang: ortiqcha narsa ketsin, kerakli narsa joyida qolsin.", 'Теперь кнопку делаешь ты — без образца! Выбери карточку: лишнее пусть уйдёт, нужное останется.', 'Now you make the button, with no example! Pick a card: the extra stuff goes, the rest stays.')
C.s7.ask → L3("Kartochkaga qarab kerakli narsani olib tashlaydigan kodni yozing", 'Напиши код, который убирает то, что на карточке', 'Write code that removes what the card asks for')
C.s7.cards → OUT (Chiqish / Bekor qilish / Spam)
C.s7.cardGoal[0] → L3("Kerak: «Chiqarish» bosilsa, maydonda ismi yozilgan o'yinchi chiqadi, qolganlari joyida", 'Нужно: по «Убрать» уходит игрок, чьё имя в поле, остальные на месте', 'Goal: “Remove” takes out the player named in the field; the rest stay')
C.s7.cardGoal[1] → L3("Kerak: «Bajarildi» birinchi vazifani olib tashlaydi, «Qaytarish» oxirgi olib tashlanganini ro'yxat oxiriga qaytaradi", 'Нужно: «Готово» убирает первое дело, «Вернуть» ставит последнее убранное в конец списка', 'Goal: “Done” removes the first task; “Bring back” puts the last removed one at the end of the list')
C.s7.cardGoal[2] → L3("Kerak: ishga tushganda spam nomli classi bor hamma xabarlar ketadi, qolganlari joyida", 'Нужно: после запуска уходят все сообщения с классом spam, остальные на месте', 'Goal: after Run, every message with the spam class goes; the rest stay')
C.s7.checklist[0] → L3("Element remove buyrug'i bilan olib tashlanadi", 'Элемент убирают командой remove', 'The element is removed with remove')
C.s7.checklist[1] → L3("Aynan kartochkadagi narsa ketadi, qolgani joyida", 'Уходит ровно то, что на карточке, остальное на месте', 'Exactly what’s on the card goes; the rest stays')
C.s7.checklist[2] → L3("Chiqish — ism maydondan olinadi; Bekor qilish — Qaytarish olib tashlanganini qaytaradi; Spam — hamma spam xabarlar", '«Выход» — имя из поля; «Отмена» — «Вернуть» возвращает убранное; «Спам» — все спам-сообщения', 'Leave: the name comes from the field; Undo: Bring back returns what was removed; Spam: every spam message')
C.s7.checklist[3] → L3("Ikkinchi tekshiruvda ham", 'И при второй проверке тоже', 'On the second check too')
// до запуска
C.s7.msgs.emptyOut → L3("Joy bo'sh: sikl ichida nima bo'lishini yozing.", 'Место пустое: напиши, что происходит внутри цикла.', 'The spot is empty: write what happens inside the loop.')
C.s7.msgs.emptyDone → L3("done funksiyasining ichi bo'sh: «Bajarildi» bosilganda nima bo'lishini yozing.", 'Внутри done пусто: напиши, что происходит по «Готово».', 'done is empty inside: write what happens on “Done”.')
C.s7.msgs.emptyUndo → L3("undo funksiyasining ichi bo'sh: «Qaytarish» bosilganda nima bo'lishini yozing.", 'Внутри undo пусто: напиши, что происходит по «Вернуть».', 'undo is empty inside: write what happens on “Bring back”.')
C.s7.msgs.emptySpam → L3("Ikkala joy ham bo'sh: spam xabarlarni topadigan va olib tashlaydigan qatorlarni yozing.", 'Оба места пустые: впиши строки, которые находят и убирают спам.', 'Both spots are empty: write the lines that find and remove the spam.')
C.s7.msgs.CYR_JS, cyrSel — общие
C.s7.msgs.innerEmpty33 → L3("innerHTML yoki textContent ga bo'sh matn yozilsa, ichidagi hamma narsa birdan o'chadi — keraklisi ham. Bu darsda elementlar remove buyrug'i bilan olib tashlanadi.", …)   → см. правку ниже
C.s7.msgs.noRemove → L3("Bu darsda element shunday olib tashlanadi: element, nuqta, remove va bo'sh qavslar.", 'В этом уроке элемент убирают так: элемент, точка, remove и пустые скобки.', 'In this lesson, an element is removed like this: the element, a dot, remove and empty brackets.')
C.s7.msgs.assign — Урок 10
// при запуске и нажатиях — ссылкой: syntax8, name27, clickType, other8 (Урок 27); caseAppend, hier8 (Урок 32); caseRemove (S4)
C.s7.msgs.nobody33 → L3("Qizil xabar: remove oldida element emas, null yoki undefined turibdi. Selektor va indeksni tekshiring.", 'Красное: перед remove не элемент, а null или undefined. Проверь селектор и индекс.', 'Red: there’s null or undefined before remove, not an element. Check the selector and the index.')
C.s7.msgs.wholeList33 → L3("Topilganlar ro'yxatida remove yo'q — qizil xabar. Har bir element bittalab, sikl ichida olib tashlanadi.", 'У списка найденных нет remove — красное. Убирают каждый элемент по одному, в цикле.', 'The list of found items has no remove: red. Remove each element one at a time, in a loop.')
C.s7.msgs.notChild33 → L3("Bu element nuqtadan oldingi elementning ichida emas — qizil xabar. Osonrog'i: element, nuqta, remove.", 'Этот элемент не внутри того, кто перед точкой, — красное. Проще: элемент, точка, remove.', 'That element isn’t inside whatever is before the dot: red. Simpler: the element, a dot, remove.')
// после видимой проверки — «Chiqish»
C.s7.msgs.noMatch33 → L3("Vali yozilgan edi, lekin u joyida qoldi. Shartni tekshiring: bandning matni maydondagi value bilan solishtiriladi.", 'Было написано «Ваня», а он на месте. Проверь условие: текст пункта сравнивают с value поля.', '“Ben” was typed, but he’s still there. Check the condition: the item’s text is compared with the field’s value.')
C.s7.msgs.allGone33 → L3("Hamma chiqdi, kerak esa faqat maydonda ismi yozilgani. Shart ichida olib tashlang.", 'Ушли все, а нужен только тот, чьё имя в поле. Убирай внутри условия.', 'Everyone left, but only the one named in the field should. Remove inside the condition.')
C.s7.msgs.wrongOut33 → L3("Kodi degan o'yinchi yo'q, lekin baribir kimdir chiqdi. Faqat ism mos kelganda olib tashlang.", 'Игрока Kodi нет, а кто-то всё равно ушёл. Убирай только при совпадении имени.', 'There’s no player called Kodi, but someone left anyway. Remove only when the name matches.')
// «Bekor qilish»
C.s7.msgs.localLast → L3("done ichida yangi last qutisi ochildi, undo esa umumiy last qutisiga qaraydi — unda null. Shuning uchun ro'yxatga null matni tushdi. let yoki const yozmasdan, umumiy qutiga saqlang.", 'В done заведена новая коробка last, а undo смотрит в общую — там null. Поэтому в список попал текст null. Пиши в общую коробку, без let и const.', 'done made a new last box, but undo looks at the shared one, which holds null. That’s why the text null landed in the list. Store it in the shared box, without let or const.')
C.s7.msgs.nullBack33 → L3("Ro'yxatga null matni tushdi: last qutisida element emas, null turibdi. done ichida olib tashlangan vazifani last qutisiga saqlang.", 'В список попал текст null: в коробке last не элемент, а null. Сохрани убранное дело в last внутри done.', 'The text null landed in the list: the last box holds null, not an element. Inside done, store the removed task in last.')
C.s7.msgs.noBack33 → L3("Vazifa ketdi, lekin «Qaytarish» uni qaytarmadi. Olib tashlangan vazifa last qutisida turishi va undo ichida ro'yxatga qo'yilishi kerak.", 'Дело ушло, а «Вернуть» его не вернул. Убранное дело должно лежать в коробке last, а undo — ставить его в список.', 'The task left, but “Bring back” didn’t return it. The removed task should be in the last box, and undo should put it into the list.')
C.s7.msgs.backNotLast → L3("Vazifa qaytdi, lekin oxirida emas: kartochka bo'yicha u ro'yxatning oxiriga qaytadi.", 'Дело вернулось, но не в конец, а по карточке — в конец списка.', 'The task came back, but not at the end, and the card wants it at the end of the list.')
C.s7.msgs.moveNotBack33 → L3("Olib tashlangan vazifa o'rniga oxiriga sahifadagi boshqa vazifa ko'chdi. Qaytarish kerak bo'lgani — last qutisidagisi.", 'Вместо убранного дела в конец переехало другое — то, что было на странице. Возвращать нужно то, что в коробке last.', 'Instead of the removed task, another task from the page moved to the end. The one to bring back is in the last box.')
// «Spam»
C.s7.msgs.chatGone → L3("Butun chat ketdi: xabarlar emas, chatning o'zi olib tashlandi.", 'Ушёл весь чат: убрали не сообщения, а сам чат.', 'The whole chat went: the chat itself was removed, not the messages.')
C.s7.msgs.fewSpam → L3("Spam xabarlarning hammasi ketmadi. Hammasini toping va har birini sikl ichida olib tashlang.", 'Ушли не все спам-сообщения. Найди все и убери каждое, в цикле.', 'Not all the spam messages went. Find them all and remove each one, in a loop.')
C.s7.msgs.wrongMsg → L3("Oddiy xabarlar ham ketdi. Faqat spam nomli classi borlarini qidiring.", 'Ушли и обычные сообщения. Ищи только с классом spam.', 'The normal messages went too. Look only for the ones with the spam class.')
C.s7.msgs.table33 → = S4
// скрытая проверка
C.s7.msgs.byHand33 → L3("Biz boshqa ism yozdik — natija boshqacha chiqdi: kodda ism qo'lda yozilgan. Maydondagi value bilan solishtiring.", 'Мы напечатали другое имя — вышло не то: имя записано в коде руками. Сравнивай с value поля.', 'We typed a different name, and it came out wrong: the name is typed into the code by hand. Compare with the field’s value.')
C.s7.msgs.hidden33 → L3("Yana bir marta, boshqacha tekshirdik — natija boshqacha chiqdi. Jadvalga qarang.", 'Мы проверили ещё раз, по-другому, — вышло не то. Посмотри на таблицу.', 'We checked once more, a different way, and got something else. Look at the table.')
C.s7.hints[0] → L3("Aynan nima ketishi kerak — va uni sahifadan qanday topamiz?", 'Что именно должно уйти — и как его найти на странице?', 'What exactly should go, and how do you find it on the page?')
C.s7.hints[1] → L3("Qaysi qator topadi, qaysi biri tekshiradi (kerak bo'lsa) va qaysi biri olib tashlaydi? Ketganini qaytarish kerak bo'lsa, u qayerda turadi?", 'Какая строка находит, какая проверяет (если нужно) и какая убирает? А если ушедшее надо вернуть — где оно лежит?', 'Which line finds, which one checks (if needed), and which one removes? And if what left has to come back, where is it kept?')
C.s7.hints[2] — Урок 28
C.s7.ok → L3("Tugma aynan kerakli narsani olib tashlayapti!", 'Кнопка убирает ровно то, что нужно!', 'The button removes exactly what it should!')
C.s7.okRemoveChild → L3("removeChild — eski usul: ota element bolasini olib tashlaydi. remove qisqaroq: element o'zi ketadi.", 'removeChild — старый способ: родитель убирает ребёнка. remove короче: элемент уходит сам.', 'removeChild is the old way: a parent removes its child. remove is shorter: the element goes by itself.')
```
Правильная строка `innerEmpty33` — без аффикса к коду:
`L3("innerHTML yoki textContent xususiyatiga bo'sh matn yozilsa, ichidagi hamma narsa birdan yo'qoladi — keraklisi ham. Bu darsda elementlar remove buyrug'i bilan olib tashlanadi.", 'Пустая строка в innerHTML или textContent стирает всё содержимое разом — и нужное тоже. В этом уроке элементы убирают командой remove.', 'An empty string in innerHTML or textContent wipes everything inside at once, the parts you need too. In this lesson, elements are removed with remove.')`

В `noMatch33` и `wrongOut33` звучат имена из `OUT`. Их печатала серия, а не ученик.

### E2 — итог
```
C.e2.eyebrow — Урок 28
C.e2.roles.remove → L3("vali.remove() — element sahifadan ketadi; qavs ichi bo'sh", 'vali.remove() — элемент уходит со страницы; скобки пустые', 'vali.remove(): the element leaves the page; the brackets are empty')
C.e2.roles.who → L3("nuqtadan oldin kim tursa, o'sha ketadi: list.remove() butun ro'yxatni olib tashlaydi", 'уходит тот, кто перед точкой: list.remove() уберёт весь список', 'whoever is before the dot goes: list.remove() removes the whole list')
C.e2.roles.box → L3("olib tashlangan elementni quti eslab qoladi — append uni qaytaradi", 'убранный элемент коробка помнит — append вернёт его', 'the box remembers a removed element, and append brings it back')
C.e2.roles.fresh → L3("querySelectorAll funksiya ichida — ro'yxat har bosishda qaytadan yig'iladi", 'querySelectorAll внутри функции — список собирается заново при каждом нажатии', 'querySelectorAll inside the function: the list is gathered again on every tap')
C.e2.say.riddle → L3("Shoshib xulosa chiqargan ekanman: remove bittalab ham olib tashlaydi! Nuqtadan oldin kim tursa, o'sha ketadi. Men ro'yxatni yozgandim — ro'yxat ketgandi.",
 'Поторопился я с выводом: remove убирает и по одному! Уходит тот, кто перед точкой. Я написал список — и ушёл список.',
 'I jumped to conclusions: remove can take them one at a time too! Whoever is before the dot goes. I wrote the list, so the list went.')
C.e2.say.remove → L3("remove elementni sahifadan olib tashlaydi, qavs ichi esa bo'sh qoladi.", 'remove убирает элемент со страницы, а скобки остаются пустыми.', 'remove takes the element off the page, and the brackets stay empty.')
C.e2.say.who → L3("Nuqtadan oldin kim tursa, o'sha ketadi. Ro'yxatni yozsangiz, butun ro'yxat ketadi.", 'Уходит тот, кто перед точкой. Напишешь список — уйдёт весь список.', 'Whoever is before the dot goes. Write the list, and the whole list goes.')
C.e2.say.box → L3("Olib tashlangan elementni quti eslab qoladi, append esa uni sahifaga qaytaradi.", 'Убранный элемент коробка помнит, а append возвращает его на страницу.', 'The box remembers a removed element, and append puts it back on the page.')
C.e2.say.fresh → L3("Bandlarni funksiya ichida qidiring — shunda ro'yxat har bosishda qaytadan yig'iladi.", 'Ищи пункты внутри функции — тогда список собирается заново при каждом нажатии.', 'Look for the items inside the function, so the list is gathered again on every tap.')
C.e2.say.own → L3("Mana sizning tugmangiz: aynan kerakli narsa ketadi, qolgani joyida.", 'Вот твоя кнопка: уходит ровно то, что нужно, а остальное на месте.', 'Here’s your button: exactly the right thing goes, and the rest stays.')
C.e2.say.ownKodi → L3("Mana mening tugmam: spam ketdi, oddiy xabarlar joyida.", 'А вот моя кнопка: спам ушёл, обычные сообщения на месте.', 'And here’s my button: the spam is gone, and the normal messages stayed.')
C.e2.say.bridge → L3("Ko'p marta har bir element uchun for yozdik: har bir ism uchun band yaratdik, har bir bandni olib tashladik. Hisoblagich, shart, length — har safar o'sha-o'sha. «Har biriga shuni qil» deb qisqa aytib bo'lmaydimi? Keyingi darsda ko'ramiz!",
 'Мы много раз писали for для каждого элемента: создавали пункт для каждого имени, убирали каждый пункт. Счётчик, условие, length — каждый раз одно и то же. А нельзя ли короче: «сделай это с каждым»? Посмотрим в следующем уроке!',
 'We’ve written a for loop for every element many times: made an item for each name, removed each item. Counter, condition, length: the same every time. Couldn’t we just say “do this to each one”? We’ll see in the next lesson!')
```
- В голосе моста нет номера урока и слова forEach.
- Печатно внизу — `UI.nextLesson` + `UI.next`.

## 4. Правки на подтверждение методисту

**A — S4 R1:**
- новая причина `cls33` (в поле есть `classList`) перед `whole33`;
- у `whole33` нет фразы про класс;
- `caseRemove` не называет слово.

**B — S4 R2 `otherOne`:** «boshqa element ketdi» — правда и для `h1`.

**C — S4 R3:**
- `negIdx` перед `byHandIdx`;
- «indeks» вместо «номер»;
- в голосе `whole33c` — «kvadrat qavslar».

**D — S6 R1 `fixNo.cls`:** «classList elementning class nomlari bilan ishlaydi».

**E — S7:**
- пустота по карточке — `emptyOut`, `emptyDone` / `emptyUndo`, `emptySpam` (только когда пусты оба), вместо `empty1` / `empty2` Урока 28;
- `nobody33`, `noMatch33`, `noBack33`, `byHand33` — нейтральные;
- новые: `nullBack33` (текст «null» без `let last`), `backNotLast` вместо `notLast` Урока 32, `chatGone` вместо `listGone`;
- `localLast` срабатывает и на `const`.

**F — S1:** добавлены `twin.why` R3, подсказки раундов, `hint3` (Урок 29), `twinNo`, `ok`.

**G — разгадка (S1 `riddle`):** противопоставление формуле Урока 32 — «append buyrug'ida … qayerga qo'yamiz; remove buyrug'ida … kim tursa, o'sha ketadi».

**H — зачины Коди:**
- H2 `say[1]` — «Muammo hal!»;
- S1 — «Ana gap qayerda ekan!»;
- E2 — «Shoshib xulosa chiqargan ekanman»;
- мост — «Keyingi darsda ko'ramiz!»;
- H2 `say[0]` — «O'tgan dars shu savolda to'xtagan edi»;
- S4 — «Endi siz yozasiz!»;
- S6 и S7 `say` — новые.

**I — аффиксы:**
- имена склоняются как обычно: Valini, Madinani;
- к коду — через узбекское слово: «append buyrug'ida», «Elements bo'limidan», «innerHTML yoki textContent xususiyatiga»;
- в S1 R3 `hints[0]` и S2 `help[0]` — «olib tashlangach», без «remove dan».

**J — S2 `steps[0]`:** «yonida «sahifada emas» deb yozilgan», без «belgi».

**K — глаголы:**
- у элемента — «olib tashlaydi», «ketadi»;
- у класса — «class nomini olib tashlaydi»;
- «yechadi» — только «class kiyimini»;
- RU: «убирает» / «снимает»;
- «o'chirish» в голосе нет.

**L — список найденных:**
- «topilganlar ro'yxati» звучит один раз (S3 `steps[0]`), дальше «items ro'yxati»;
- у `ul` — «o'yinchilar ro'yxati»;
- «har bosishda qaytadan yig'iladi».

**M — `JE_UI.removed`:** «sahifadan olib tashlandi».

**N — `OUT`:**
- имена Урока 32;
- «Kim chiqadi?»;
- надписи кнопок, дела, спам на трёх языках (раздел 3).

**O — META:** «33-dars. Elementlarni o'chiramiz: remove».

**P — `UI.next` (Урок 34):** «Har bir element bilan: forEach» / «С каждым элементом: forEach» / “With each element: forEach”, если методист Урока 34 не даст другого.

**Q — мост E2:** «Har biriga shuni qil».

**R — RU и EN:**
- Vali, Madina, Sardor → Ваня / Маша / Саша, Ben / Mia / Sam;
- `help[1]` — «убирает».

## 5. Сверка с подтверждением Урока 32

**5.1. Мост E1 Урока 32 → H2 (32/03 п. 4.5 (1), п. 6.2).**
- Мост подтверждён в редакции моего 32/02, без изменений.
- Первая фраза H2 `say[0]` Урока 33 — вопрос моста дословно на трёх языках: «Elementni sahifadan qanday olib tashlaymiz?» / «Как убрать элемент со страницы?» / “How do we take an element off the page?”.
- Мост задаёт два вопроса, оба есть в уроке:
  - «o'yinchi turnirdan chiqib ketsa-chi?» → H2 «Vali turnirdan chiqdi»;
  - «chatda ortiqcha xabar» → карточка S7 «Spam».
- **Вторая фраза.** 32/03 (п. 4.5 (7) 1) считает, что «O'tgan darsni shu savol bilan tugatgandik» годится. Но это дословно S1 `say[0]` Урока 32 (правка R), и два урока подряд начинались бы одной фразой.
  - Оставляю свою: «O'tgan dars shu savolda to'xtagan edi.» / «На этом вопросе мы остановились.» / “That’s where we stopped last time.”
  - Смысл тот же. Если методист предпочтёт фразу 32/03 — правда сохраняется, меняется только разнообразие.

**5.2. Аффикс у кода в H2 (32/03 п. 4.5 (7) 2).**
- В черновике было «append'dagidek». У меня в 33/02 — без аффикса: «Men append bilan qanday yozsak, shunday yozdim: nuqtadan oldin ro'yxat, qavs ichida Vali.»
- Вариант 32/03 «append buyrug'idagidek» тоже по правилу.
- Свой оставляю: сразу за ним идёт формула Урока 32 («nuqtadan oldin … qavs ichida …»), на ней строится разгадка S1.

**5.3. Имена (32/03 п. 4.5 (5), (7) 1).**
- По `OUT` Урока 32: Vali → Ваня / Ben, Sardor → Саша / Sam, Madina → Маша / Mia (`OUT.madina` Урока 28); скрытые — `OUT.hidden4`.
- В 33/02 так во всех звучащих строках: H2, S1, S2, S4, S6, S7, E2.
- Род в RU — только у персонажей: «Ваня ушёл», «Маша на месте», «Было написано «Ваня», а он на месте».
- Список «Ishtirokchilar» в Уроке 33 — Madina · Vali · Sardor, с `id` (новые строки `index.html`, черновик п. 6.5). В Уроке 32 он был Madina · Kodi, без `id`. Противоречия нет: страница каждого урока сбрасывается из своего файла.

**5.4. Слово «belgi» (32/03 п. 4.5 (7) 3, правка D).**
S2 `steps[0]`: «yonida «sahifada emas» deb yozilgan». В Уроке 33 «belgi» звучит только как знак: S4 R2 `hints[1]`, знак решётки в селекторе.

**5.5. Названия (32/03 п. 4.5 (2), (7) 4).**
- META — «33-dars. Elementlarni o'chiramiz: remove» / «Урок 33. Удаляем элементы: remove» / “Lesson 33. Removing elements: remove”. Совпадает с `UI.next` Урока 32, номер добавлен.
- «o'chiramiz» только печатно, в голосе — «olib tashlaymiz».
- `UI.next` Урока 33 (к Уроку 34) — моё предложение «Har bir element bilan: forEach» / «С каждым элементом: forEach» / “With each element: forEach” (правка P). Ждёт решения методиста Урока 34.

**5.6. Зачин E2 и концовка моста (32/03 п. 4.5 (7) 5–6).**
- `riddle` E2 — «Shoshib xulosa chiqargan ekanman: remove bittalab ham olib tashlaydi!» Заменяет «Esingizdami, men … degandim?».
- Концовка моста E2 — «Keyingi darsda ko'ramiz!» / «Посмотрим в следующем уроке!» / “We’ll see in the next lesson!”. Не совпадает ни с Уроком 31 («Buni keyingi darsda bilib olamiz!»), ни с Уроком 32 («Bu haqda keyingi darsda!»).

**5.7. Разгадка и формула (32/03 п. 4.5 (3), (7) 7).**
- S1 R1 `riddle` прямо сопоставляет обе формулы, аффиксы — на «buyrug'ida»: «append buyrug'ida nuqtadan oldin — qayerga qo'yamiz. Men remove buyrug'ida ham shunday deb o'ylabman. Yo'q: remove buyrug'ida nuqtadan oldin kim tursa, o'sha ketadi, qavs ichi esa bo'sh.»
- Формула Урока 32 стоит дословно и опирается на «известное» из п. 4.5 (3).

**5.8. Вид элемента и `JE_UI` (32/03 п. 4.5 (3), (5), (7) 10).**
- `JE_UI.detached` «sahifada emas» Урок 33 берёт для убранного элемента. В речи — «endi sahifada yo'q», «Xotirada».
- **S2, запуск 1:** убранный Vali возвращается через `append`, когда его уже нет на странице.
  - В «Hisob» стоит `JE_UI.appended` «sahifaga qo'yildi», не `moved`.
  - Речь `steps[1]` «append Valini ro'yxatning oxiriga qaytardi» правдива при обоих.
- **S7 «Bekor qilish», `moveNotBack33`:** в конец переезжает задача, которая стоит на странице.
  - В «Hisob» — `JE_UI.moved` «qaytadan qo'yildi».
  - Речь «sahifadagi boshqa vazifa oxiriga ko'chdi» правдива.
- `JE_UI.notOnPage` «sahifada emas edi — hech narsa o'zgarmadi» стыкуется с `detached`.

**5.9. Ключи Урока 32 (32/03 п. 4.5 (6), (7) 8–9).**
- **Беру ссылкой** только из «годятся»:
  - `caseAppend` (S7) — нейтральный текст, правдив и на `AppendChild`;
  - `hier8` (S7).
- **Своими ключами Урока 33 заменены:**
  - `notLast` → `backNotLast`: «Yangi elementlar» неправда, когда возвращается старая задача;
  - `listGone` — свой текст в S4 R2 («Butun ro'yxat ketdi: selektor bandni emas, ro'yxatning o'zini topdi»). Из «ключей ссылкой» черновика его убрать (32/03 п. 4.5 (7) 8);
  - `chatGone` — свой, для «Spam».
- **`nullParent` в Уроке 33 не используется.** Вместо него `nobody33`: «remove oldida element emas, null yoki undefined turibdi. Selektor va indeksni tekshiring.»
  - Текст не утверждает, откуда взялся `null`, поэтому правдив и без трассы.
  - Условие 32/03 (I) «только если `null` дал вызов поиска» для `nobody33` не нужно.
  - Если методист Урока 33 всё же возьмёт `nullParent` — только с этим условием, иначе `other8` / `clickType`.
- **Из «не годятся» ни один ключ не взят:** `whole32*`, `qsFound`, `top32`, `before32`, `after32`, `lostItems`, `oneLoop`, `oneClick`, `wholeArr32`, `byHand32`, `noClass32`, `emptyAll32`, `noCreate`, `innerHtml32`, `table32`, `hidden32`.
  - У Урока 33 свои: `table33`, `hidden33`, `byHand33`, `noRemove`, `innerEmpty33`, `emptyOut` / `emptyDone` / `emptyUndo` / `emptySpam`.
  - Пустота «Spam» — только когда пусты оба поля, как правка H Урока 32. Своим текстом: `emptyAll32` говорит о «новом пункте».

**5.10. Поправка к тексту Урока 32 (п. 5.5 прежнего раздела; в 32/03 не внесена).**

В строках Урока 32 осталось «active klassi». В Уроках 24 и 26 пишут «class» латиницей и без аффикса — «level nomli class», «class nomini» (`urok-26/02`, п. 2). Уроку 33 это важно: в S1 R2 и S2 звучит «active nomli class», «hidden nomli class», и два урока подряд не должны писать по-разному. Точные замены для `urok-32/02` и 32/03 п. 4.2:

| Ключ | Было (uz, дословно) | Стало (uz) |
|---|---|---|
| `C.s8.msgs.noClass32` | «Band joyida, lekin oltin rangli bo'lmadi: unda active klassi yo'q. classList buyrug'ini eslang.» | «Band joyida, lekin oltin rangli bo'lmadi: unda active nomli class yo'q. classList buyrug'ini eslang.» |
| `C.s3.rounds[0].twin.why` | «active klassi ham elementni sahifaga qo'ymaydi: append bo'lmasa, xabar Xotirada qoladi.» | «active nomli class ham elementni sahifaga qo'ymaydi: append bo'lmasa, xabar Xotirada qoladi.» |
| `C.s8.cardGoal[2]` | «Kerak: #medals oxirida yangi band — «Oltin», oltin rangli (active klassi)» | «Kerak: #medals oxirida yangi band — «Oltin», oltin rangli (active nomli class)» |
| `C.s3.rounds[2].twin.why` | «p qutisida o'sha element turibdi: klass sahifadagi xabarning o'ziga qo'shildi.» | «p qutisida o'sha element turibdi: class sahifadagi xabarning o'ziga qo'shildi.» |

RU и EN не меняются.

**5.11. «Известное» и «не учили» (32/03 п. 4.5 (3)–(4)).**
- **Тексты Урока 33 опираются только на известное:**
  - `createElement`;
  - пунктир «sahifada emas»;
  - `append` — внутрь, в конец; уже стоящий элемент переставляет;
  - запись `textContent` / `classList` и до, и после вставки;
  - один `createElement` — один элемент;
  - из Уроков 24–28: `querySelectorAll`, `length`, `classList`, `hidden`, `value`, подписка на нажатие.
- **Не учили — в текстах не называется:**
  - `prepend`, `before`, `after`, `replaceChildren`, `cloneNode`, `document.body`, `event.target`, анонимная функция;
  - `backNotLast` и `moveNotBack33` описывают результат на странице, а не команду.
- **Засчитываются по результату:**
  - `removeChild` — с одной фразой `okRemoveChild`, как `okChild` в Уроке 32;
  - `replaceWith` в S4 R1.
- `store.j18Prog` Урок 33 не читает. E2 показывает свою программу `j18bProg` (32/03 п. 4.5 (8) — «может, но не обязан»).

**5.12. Сквозные правила 32/03 п. 7** (проверено по разделу 3 Урока 33):
- «ya'ni» в Уроке 33 нет:
  - remove знаком по Уроку 26 («class nomini olib tashlaydi»);
  - «topilganlar ro'yxati» — повтор Урока 24, звучит один раз (S3 `steps[0]`);
- «xato» нет; «javob» / «ответ» / “answer” — ни в одной строке;
- «anketa» / «forma» — анкеты в уроке нет;
- «band», «ro'yxat bandi»; у `ul` — «o'yinchilar ro'yxati», у NodeList — «items ro'yxati»;
- «quti» — только про переменные (vali, items, last);
- к коду аффиксы не клеятся: «append buyrug'ida», «remove buyrug'i bilan», «Elements bo'limidan», «innerHTML yoki textContent xususiyatiga», «olib tashlangach» вместо «remove dan»;
- «oldin», а не «avval»;
- RU — на «ты», род только у Коди и персонажей;
- номера урока, remove в мосте и forEach в голосе нет;
- «o'chirish» в голосе нет — только печатно в META.

**5.13. Правка на подтверждение (к разделу 4):**
- **S** — `urok-32/02` и 32/03 п. 4.2: четыре замены «klass» → «class» / «active nomli class» (п. 5.10). Узбекский Урока 32, только эти строки.
