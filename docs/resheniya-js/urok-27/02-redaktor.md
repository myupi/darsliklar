Агент: редактор узбекского · Область: Урок 27 JS «Клик: addEventListener» (`lessons/javascript/15-sobytiya-1.jsx`, n: 15, одна тема без частей), этап «сценарий», шаг 2 «В0»
Запуск: 05.12.2026 · Версия: тексты к черновику методиста v1

**Файлы** (прочитаны, ничего не менял):
- `docs/resheniya-js/urok-27/01-metodist.md` — целиком;
- `docs/resheniya-js/urok-25/03-metodist-podtverzhdenie.md` — целиком. Пока нет `urok-26/03`, его решения действуют. Отдельно сверены: `OUT.hello` своего языка в коде, «Hisob» со стрелкой `←`, `UI.next` без номера;
- мой `docs/resheniya-js/urok-26/02-redaktor.md`, разделы 1–5. Взяты дословно: мост E2, META, `UI.next` (п. 5.2), образы и занятые зачины;
- `docs/resheniya-js/urok-26/01-metodist.md` — правила `style.css` меню (`button`, `.level`, `.active`, `.locked`, `.hidden`);
- `docs/resheniya-js/urok-23/02-redaktor.md` — `OUT` меню: «Ochko: 0» / «Очки: 0» / “Score: 0”, «Boshlash» / «Старт» / “Start”, тексты `nameBad`, `nameBusy`, `name`, `cyrSel`.

Языки: uz/ru/en · Итог: тексты готовы.
- Двенадцать мест черновика оказались бы неправдой на части ввода. Ещё четыре расходятся с прошлыми уроками (раздел 2).
- Пятнадцать правок механики и данных, A–O, ждут подтверждения методиста (раздел 4).

**Охват:**
- `UI`, `JE_UI`, `OUT`, META;
- S1: три шага, загадка;
- S2 и S4: все остановки и помощь 1-2-3;
- S3: реакции трёх раундов, `why`, `twin.why` всех трёх близнецов, `riddle`, подсказки;
- S5: все причины трёх раундов, подсказки, `right`, `ok`;
- S6: ключи сборки по местам, подсказки, `ok`;
- S7: `fixNo`, `msgOk`, `why`, подсказки и цели трёх раундов;
- S8: все причины до запуска, при запуске, при нажатиях и в скрытой серии; чек-лист, карточки, подсказки;
- E1: плашки, речь, мост к теме «.value и событие input».

**Не проверено:**
- Как v4 turbo читает «addEventListener», «toggle», «hi», «click» внутри узбекской фразы. Это покажет только прогон с сервисом. «hi» может прозвучать как узбекское «xi»; если так, в S3 нужно имя `salom` (см. правку M).
- Вывод `tekshir.mjs`: исходника ещё нет.
- Сверка с `urok-26/03`: оно ещё пишется. Если там поменяют формат `UI.next`, подачу изменённых классов или `OUT` меню, затронуты правки L, M, O.

## 1. Ответы на вопросы методиста

**1. Событие — «hodisa», нажатие — «bosish», «har bosishda».**
- «Hodisa» — обычное узбекское слово для event, детям понятно.
- Определение звучит один раз, в S1 `say[1]`: «Hodisa — sahifada nimadir yuz berishi, masalan, bosish».
- Дальше идут «click hodisasi», «bosish hodisasi». Аффикс к `click` не клеим.

**2. «Tinglovchi» — один раз голосом, в S2 `steps[0]` («tugmada tinglovchi paydo bo'ldi»), и печатно в «Hisob» (`JE_UI.noListener` «tinglovchi yo'q»).**
- Остальная речь — «tugma bosilishini kutadi», «quloq soladi». Так продолжается мост Урока 26: «sahifani quloq solishga o'rgatamiz».

**3. Просто «funksiya». «Javob funksiyasi» — нет.**
- С Урока 15 «javob» — это то, что отдаёт `return`: фишка «javob» в «Памяти». В этом уроке разгадка как раз о нём: со скобками кнопке досталась не функция, а её ответ.
- Если назвать обработчик «javob funksiyasi», эта фраза запутает.
- Поэтому «javob» в уроке значит только результат вызова. Реакцию кнопки называю «ishlaydi», «quloq soladi», «eshityapti». В RU и EN так же: «слышит» / “hears”, а не «отвечает» (раздел 2, п. 1).
- «Обработчик» в речи не нужен.

**4. «Funksiyani tugmaga beramiz» — да.** Где важна разгадка — «funksiyaning o'zini beramiz», «nomi qavssiz beriladi».

**5. `toggle` — «yoqib-o'chiradi», про кнопку — «yonib-o'chadi».** Это продолжает «yoqib-o'chirgich» Bootstrap.
- Смысл звучит словами: «class bo'lmasa — qo'shadi, bor bo'lsa — olib tashlaydi».
- Глагол — «olib tashlaydi», как в Уроке 26.

**6. Статус и «Bosishlar» печатно подходят.**
- «Kutyapti» — разговорная форма курса.
- Нужны ещё два вида статуса (правка A): «Kod tugadi», когда слушателей нет, и «Kod to'xtadi», когда при запуске появилось красное.
- В речи — «Bosishlar bo'limi», как «Elements bo'limi» в Уроке 26.

**7. «Qavs bilan / qavssiz», «chaqiradi», «chaqirilmadi» — слова Урока 13.**
- `start()` голосом — «start nomidan keyin qavs», «start qavs bilan».
- Регистр на слух — словами: «kichik s harfi bilan», «C harfi katta».

**8. `OUT`:**
- карточки «Hisoblagich» / «Chiroq» / «Maslahat»: RU «Счётчик» / **«Лампочка»** / «Подсказка», EN “Counter” / “Light” / “Hint”.
  - «Фонарик» по-русски — переносной фонарь. А лампочку включают выключателем, это и образ помощи S4.
  - «Подсветку» не беру: на соседних карточках её легко спутать с «Подсказкой».
- сообщения — «O'yin boshlandi!» / «Игра началась!» / “Game started!”, «Salom!» / «Привет!» / “Hello!”, «Daraja tanlandi!» / «Уровень выбран!» / “Level chosen!”, «Ochko: N» / «Очки: N» / “Score: N”.
  - По 25/03 п. 7 строки в коде — на языке урока. В RU код S3: `console.log("Привет!")` (правка M).
- цели S5–S7 — в разделе 3. Целей S7 R2 и R3 в черновике нет, я их добавил.

**9. Урок 28 печатно:** uz «Kiritish: .value va input hodisasi», ru «Ввод: .value и событие input», en “Input: .value and the input event”. Номера нет (правка O). В голосе моста терминов нет.

**10. Зачины** — новые, без оборотов Уроков 13–26:
- S1 `say[0]` — «Jimjitlik.», S1 `riddle` — «Sado yo'q…»;
- S3 `riddle` — «Qavslarni bekorga qo'ygan ekanman!»;
- S5 — «Qani, endi o'zingiz!»;
- S6 — «Bitta tugma quloq solyapti.»;
- S7 — «Tugmalar gap eshitmay qoldi!»;
- S8 — «Endi Boshlash tugmasi butunlay sizga topshiriladi.»;
- E1 `riddle` — «Bu darsdan o'zim ham saboq oldim»;
- мост — «Keyingi dars aynan shu haqida!».

Похвалы:
- S3 — «Ko'zingiz o'tkir ekan! / To'ppa-to'g'ri! / Hushyor ekansiz!»;
- S5 — «Ana, tugma bosishni kutyapti! / Funksiya tugmada… / Bosildi — yondi…»;
- S7 — «Tugma yana quloq solyapti! / Hodisa endi to'g'ri nomlandi!».

**11. Образы:**
- дверной звонок (S2) подходит;
- выключатель (S4) подходит;
- **табло заменяю**: оно уже было в Уроке 25, в помощи S2. Новый образ — шагомер в телефоне. Он прибавляет по одному и помнит прошлые шаги; если бы обнулялся после каждого шага, всегда показывал бы один.

## 2. Замечания к замыслу

1. **«Javob» занято Уроком 15** (ответ 3). В черновике кнопка «отвечает», а разгадка говорит «кнопке отдали ответ функции». Получилось бы одно слово для двух разных вещей.
   - В текстах ниже «javob» / «ответ» / “answer” значит только результат вызова.
   - Реакция кнопки — «ishlaydi / quloq soladi / eshityapti», «работает / слушает / слышит», “works / listens / hears”.
   - «Sahifa bosishga javob beradi» осталось только в мосте E1 — как отклик на мост Урока 26.
2. **Стык с мостом Урока 26 сверен дословно.** Мост E2: «…faqat «Ishga tushirish» bosilganda bo'ladi. Haqiqiy o'yinda esa menyu o'yinchi daraja tugmasini o'zi bosganda javob beradi. Sahifa bosilishni qanday kutsin? Keyingi darsda sahifani quloq solishga o'rgatamiz!»
   - S1 `say[0]` повторяет вопрос дословно, называет «Ishga tushirish» и «quloq solishga o'rgatamiz».
   - Обещанные кнопки уровней возвращает фразой «Daraja tugmalariga ham navbat keladi» — они появляются в S6.
3. **Статус «Kod tugadi · sahifa kutyapti» лжёт в двух случаях** (правка A):
   - **Красное при запуске.** Код не закончился, а остановился. При этом слушатель, добавленный до ошибки, в Chrome остаётся, так что «sahifa kutyapti» может быть правдой.
   - **Слушателей нет** (`start()`): статуса нет вовсе, ученик не видит, что код закончился.
   - Предлагаю три вида: «Kod tugadi», «Kod to'xtadi», и к любому из них « · sahifa kutyapti», если есть слушатель. Тогда разница S1 / S3 R2 / S7 R1 видна печатно.
   - При `"Click"` слушатель правда зарегистрирован и страница правда ждёт. Статус честный, текст `r3.err` «brauzer … jimgina kutadi» с ним согласован. Метка у элемента должна показывать тип как в коде: `Click`, `onclick` (правка B).
4. **`start()` со скобками, S8 `called`.**
   - Черновик проверяет его до запуска, по виду кода. Но при SyntaxError в теле или ReferenceError в ¤1 функция не выполнялась вовсе, и «выполнилась сразу» — неправда.
   - «Кнопке ничего не досталось» неправда, если в теле ученика есть `return`, например `return count;`. Тогда кнопке достаётся число и появляется красный TypeError.
   - Ставлю `called` после ошибок запуска, по трассе. Текст: «кнопке досталась не функция, а её ответ» — он правдив при любом теле (правка H).
   - S8 `noEvent` тоже ставлю после ошибок, иначе «красного нет» при SyntaxError соврёт.
   - В S5 R2 и S6 `called` правдив: тело неизменное, `return` нет, поле — ровно `start()` / `pick()`.
5. **`classList.toggle`, S5 R3 `noMethod`** («у classList нет такой команды») неправда на существующих методах:
   - `replace` даёт TypeError «2 arguments required»;
   - `forEach` и `supports` дают TypeError, хотя методы есть.
   - `noMethod` — только на «… is not a function», прочие TypeError — `other` (правка F).
   - `whole6` дополняю точкой: `.toggle` и `classList.toggle` — частые случаи. Текст «nuqta ham, qavs ichidagi class ham allaqachon bor» правдив на всём, что сюда попадает.
   - Правила сверены: `.active` (gold) против `button` (lightgray); правила с id у `#start` нет, поэтому «oltin / oddiy» правдивы.
6. **Счётчик внутри и вне функции, S8:**
   - **`resetInside`** («коробка рождается заново… заведи её до функции») неправда в двух случаях:
     - ученик завёл коробку и в ¤1, и внутри (`let` затеняет внешнюю);
     - `let` в ¤3 — для другой коробки.
     - Условие делаю строже, текст — правдивый в обоих случаях (правка K).
   - **`const count`** даёт при нажатии TypeError «Assignment to constant variable». `clickType` («команда или свойство записаны не так») тут неправда. Нужен свой `constBox` (правка J).
   - **«Cannot access … before initialization»** при нажатии — по 25/03 это `other`. `clickName` («имя, которого JavaScript не знает») — только на «is not defined».
   - В S4 оба запуска правдивы: в запуске 2 внешней `count` нет.
7. **Анонимная функция не учится — тексты с этим согласованы:**
   - `noListen`, подсказки S8 и плашки говорят «funksiya», а не «funksiya nomi». Ни один текст не утверждает, что работает только имя.
   - **S5 R2 `silent`** («функция ни разу не сработала») неправда на `function(){}`: анонимная функция вызывается, журнал это покажет. Текст: «konsolga «O'yin boshlandi!» chiqmadi» (правка E).
   - S8 `silent` — «Boshlash tugmasi funksiyani bir marta ham chaqirmadi», по журналу.
8. **S5 R1:**
   - **trim:** если успех считается по обрезанной строке, а запуск — по сырой (`"click "`), серия покажет тишину при засчитанном ответе. Нужно обрезать и для запуска.
   - **`\`** в поле экранирует кавычку → SyntaxError. Тогда `noEvent` с «красного нет» соврёт. Обратную косую черту добавляю к `whole`.
   - **`onPrefix`** по «начинается с on» ловит `online` — настоящее событие. Тогда «браузер такого события не знает» неправда. Ключ — только когда остаток после on — известное событие.
   - **`touchstart` / `touchend`** под `otherEvent` («не про нажатие») — неправда. Нужен свой `touchEvent`.
   - **`cyrSel`** в Уроке 23 — текст о селекторе. Здесь свой ключ `cyrEv` (правка D).
   - `otherEvent`, `noEvent`, `onPrefix`, `case` в черновике называют ответ («Нажатие — click»), и лесенка подсказок тогда не нужна. В моих текстах ответ не назван. Исключения — `pressEvent` и `touchEvent`: ученик уже выбрал нажатие, ему нужна только договорённость.
9. **S5 R2 `noFn`** на `start(x)` (ReferenceError по `x`) говорит «Такой функции нет» — неправда. `noFn` — только когда неизвестное имя совпадает со всем полем, иначе `other` (правка E).
10. **S7 R3:** общий `msgOk` («беда там, где функцию отдают кнопке») для строки 1 спорит с `msgOk3` («строка 3 верна»). Для R3 нужен свой текст (правка G).
    - Для R1 и R2 `msgOk` переписан так, чтобы подходил обоим: «строка, где кнопку учат ждать».
11. **S8, русский урок: кириллица в кавычках.** В RU ученик пишет `"Очки: " + count` — по-русски, как на карточке. По черновику `cyrSel` («кириллица в кавычках») это отвергает.
    - Кириллицу в кавычках ловим только в аргументе `querySelector` (`cyrSel`), в событии (`cyrEv`) и в имени класса (`cyrCls` Урока 26). Строки текста свободны (правка I).
12. **S8 `nameBad` / `nameBusy`** — тексты Урока 23 о «quti nomi», а здесь назван функцию. Нужны `nameBadFn` / `nameBusyFn` (правка J).
    - `name` и `syntax` Урока 23 звучат иначе. Ключи S8 — `name27`, `syntax8`, `noFn8`, чтобы не перетереть прежние.
13. **S8, красное:**
    - `start.addEventListener(…)` — частая путаница функции с кнопкой — даёт TypeError «… is not a function» и уходит в `other`. Нужен `notEl`.
    - Null при нажатии (свой `querySelector` в ¤1 промахнулся) под `clickType` неправда. Нужен `clickNull`.
    - `clickName` со вторым предложением про коробку счёта подходит только «Hisoblagich» (правка J).
14. **S3, близнец R1:** нажатия идут на заголовок, а подпись мини-консоли «после 2 нажатий на Boshlash» — неправда. Подпись берётся из данных раунда.
    - У близнецов R1 и R3 нет `twin.why`. Дописал (правка C).
15. **Ещё:**
    - **RU с родом ученика:** «нажал — включил» (S4 `steps[3]`, плашка E1) → «нажатие — включено, ещё одно — выключено».
    - **Символы в звучащих строках:** S2 `help[1]` и S8 `hints[1]` с `addEventListener("click", имя)` → словами: «btn, nuqta, addEventListener, qavs ichida…».
    - **Номер урока в речи:** «Как в Уроке 13» → «funksiyalar haqidagi darsdagidek», как правило курса после деления.
    - **Табло** повторяло Урок 25 → шагомер (ответ 11).
16. **«Hisob»:** в черновике регистрация слушателя записана через `→`. По 25/03 шаги вычисления — `→`, присваивание — `←`. Предлагаю `button#start ← click: start`, со скобками — `start() → undefined`, затем `JE_UI.noListener` (правка L).
17. **Риски длины на 360×640:**
    - S3 `riddle` — около 75 слов uz, в норме;
    - подписи мини-консоли RU «После двух нажатий на «Kodi Run»» — две строки;
    - S8 `checklist[1]` — две строки;
    - плашки E1 `noParens` и `each` — по две строки.

## 3. Тексты

Узбекский первым, затем RU на «ты» без рода, затем EN на “you”. Звучащие строки — без символов `+ = < > / { } ( ) ;` и квадратных скобок, числа словами.

### META, UI, JE_UI, OUT
```
META.lessonTitle → L3('27-dars. Bosish: addEventListener', 'Урок 27. Клик: addEventListener', 'Lesson 27. Click: addEventListener')

UI.waiting → L3('sahifa kutyapti', 'страница ждёт', 'page is waiting')          // дописывается к UI.done / UI.stopped через « · », пока есть слушатель (правка A)
UI.done → L3('Kod tugadi', 'Код закончился', 'Code finished')
UI.stopped → L3("Kod to'xtadi", 'Код остановился', 'Code stopped')
UI.clicks → L3('Bosishlar', 'Нажатия', 'Clicks')
UI.clickNo → '—'                                                              // строка журнала: «2 · Kodi Run → —», серым
UI.clickTable → L3('Bosishlar jadvali', 'Таблица нажатий', 'Taps table')
UI.pressed → L3('Bosildi', 'Нажато', 'Tapped')                                // столбец таблицы; «Kerak», «Chiqdi» — UI.expected / UI.got Уроков 24–26
UI.worked → L3('ishladi', 'сработала', 'worked')                               // ячейки S6; без ✓ (правка N)
UI.silentCell → L3('jim', 'молчит', 'silent')
UI.atRun → L3('Ishga tushganda', 'При запуске', 'On Run')                      // половины мини-консоли S3
UI.afterTaps → L3('{t} ikki marta bosilgach', 'После двух нажатий на «{t}»', 'After two taps on {t}')     // {t} — OUT.start или OUT.title (правка C)
UI.tapN → L3('{n}-bosish', '{n}-е нажатие', 'Tap {n}')                         // мини-таблица карточки S8
UI.next → L3('Kiritish: .value va input hodisasi', 'Ввод: .value и событие input', 'Input: .value and the input event')     // без номера (правка O)
UI.nextLesson, UI.expected, UI.got, UI.target, UI.mem, UI.conEmpty, UI.run, UI.finish, UI.twinNext, UI.unchecked, UI.nEls — как в Уроках 23–26.

JE_UI.noListener → L3("tinglovchi yo'q", 'слушателя нет', 'no listener')
JE_UI.frame → '{name} ichida' — шаблон Урока 14; у анонимной функции name = 'function'

OUT — меню Урока 23 (title, score, hint, lvl1–3, start) и OUT.lvl4 / lvl5 Урока 26 без изменений; новые:
OUT.started → L3("O'yin boshlandi!", 'Игра началась!', 'Game started!')
OUT.hi → L3('Salom!', 'Привет!', 'Hello!')                                      // с «!»; OUT.hello Урока 25 — без него
OUT.picked → L3('Daraja tanlandi!', 'Уровень выбран!', 'Level chosen!')
OUT.scoreLabel → L3('Ochko: ', 'Очки: ', 'Score: ')                             // как OUT.score Урока 23
OUT.tapped → L3('Bosildi: ', 'Нажатия: ', 'Taps: ')                             // образец третьей ступени S8
OUT.gold → L3('oltin', 'золотая', 'gold') · OUT.plain → L3('oddiy', 'обычная', 'plain')
OUT.hidden → L3('yashirin', 'спрятана', 'hidden') · OUT.shown → L3("ko'rinadi", 'видна', 'shown')
C.s8.cards → [L3('Hisoblagich', 'Счётчик', 'Counter'), L3('Chiroq', 'Лампочка', 'Light'), L3('Maslahat', 'Подсказка', 'Hint')]
```
Строки в коде — на языке урока: RU `console.log("Игра началась!")`, `scoreEl.textContent = "Очки: " + count;` (правка M).

### S1 — HOOK «Мёртвая кнопка»
```
C.s1.ask[0] → L3('Sahifadagi Boshlash tugmasini bosing', 'Нажми «Старт» на странице', 'Tap Start on the page')
C.s1.say[0] → L3("Jimjitlik. O'tgan safar so'ragan edim: sahifa bosilishni qanday kutsin? Matnni ham, rangni ham o'zgartirdik, lekin faqat «Ishga tushirish» bosilganda. Bugun sahifani quloq solishga o'rgatamiz! Daraja tugmalariga ham navbat keladi, oldin esa Boshlash tugmasidan boshlaymiz.",
 'Тишина. В прошлый раз я спрашивал: как странице дождаться нажатия? Текст и цвет мы меняли, но только когда нажат запуск. Сегодня научим страницу слушать! До кнопок уровней тоже дойдём, а начнём со «Старта».',
 'Silence. Last time I asked: how can the page wait for a tap? We changed text and colour, but only when Run was pressed. Today we’ll teach the page to listen! We’ll get to the level buttons too, but first, Start.')
C.s1.say[1] → L3("Mana mening kodim. addEventListener tugmani hodisaga quloq solishga o'rgatadi. Hodisa — sahifada nimadir yuz berishi, masalan, bosish. Bosish hodisasining nomi — click. Funksiyani esa qavs bilan chaqiramiz, buni bilamiz. Shuning uchun start nomidan keyin qavs qo'ydim.",
 'Вот мой код. addEventListener учит кнопку слушать событие. Событие — это когда на странице что-то случается, например нажатие. Событие нажатия называется click. А функцию, мы знаем, вызывают со скобками. Поэтому после start я поставил скобки.',
 'Here’s my code. addEventListener teaches the button to listen for an event. An event is something that happens on the page, like a tap. The tap event is called click. And we know functions are called with brackets, so I put brackets after start.')
C.s1.ask[1] → L3('Kodni ishga tushiring', 'Запусти код', 'Run the code')
C.s1.say[2] → L3("Ishladi! Xabar allaqachon konsolda.", 'Работает! Сообщение уже в консоли.', 'It works! The message is already in the console.')
C.s1.ask[2] → L3('Endi Boshlash tugmasini bosing', 'Теперь нажми «Старт»', 'Now tap Start')
C.s1.riddle → L3("Sado yo'q… Tugma charchab qolgandir. Lekin men aminman: funksiya qavs bilan chaqiriladi, demak bu yerda ham start qavs bilan yoziladi. Haqmanmi? Dars davomida bilib olamiz.",
 'Ни звука… Наверное, кнопка устала. Но я уверен: функцию вызывают со скобками, значит, и здесь start пишется со скобками. Прав ли я? Узнаем по ходу урока.',
 'Not a sound… The button must be tired. But I’m sure: functions are called with brackets, so start gets brackets here too. Am I right? We’ll find out during the lesson.')
C.s1.askDone → L3('Topishmoq: addEventListener ichida funksiya qavs bilan yoziladimi — start()?', 'Загадка: в addEventListener функцию пишут со скобками — start()?', 'Riddle: in addEventListener, is the function written with brackets, start()?')
```
- «Ishladi!» — мнение Коди, часть загадки; по правке A статус покажет «Kod tugadi» без «sahifa kutyapti».
- `askDone` печатный.

### S2 — показ «Кнопка ждёт нажатия»
```
C.s2.say → L3("Tugmani kutishga qanday o'rgatishini ko'ramiz. Kod tugagach chiqadigan yozuvga, Bosishlar bo'limiga va konsolga e'tibor bering.",
 'Посмотрим, как учат кнопку ждать. Следи за надписью, которая появится, когда код закончится, за разделом «Нажатия» и за консолью.',
 'Let’s see how a button learns to wait. Watch the line that appears when the code finishes, the Clicks section and the console.')
C.s2.steps[0] → L3("Kod yuqoridan pastga bajarildi va tugadi. Konsol bo'sh: start hali bir marta ham chaqirilmadi. Lekin tugmada tinglovchi paydo bo'ldi: endi u click hodisasini kutadi. Shuning uchun «sahifa kutyapti» degan yozuv chiqdi.",
 'Код выполнился сверху вниз и закончился. Консоль пустая: start ещё ни разу не вызвана. Зато у кнопки появился слушатель — теперь она ждёт события click. Поэтому и появилась надпись «страница ждёт».',
 'The code ran from top to bottom and finished. The console is empty: start hasn’t been called once yet. But the button got a listener: now it waits for the click event. That’s why the line says “page is waiting”.')
C.s2.steps[1] → L3("Bosish! Tugma start funksiyasini o'zi chaqirdi: qarang, JavaScript funksiya blokiga o'tdi. Hodisa mana shu: nimadir yuz berdi, sahifa esa ishga tushdi.",
 'Нажатие! Кнопка сама вызвала start — смотри, JavaScript перешёл в блок функции. Это и есть событие: что-то случилось, и страница откликнулась.',
 'A tap! The button called start by itself: look, JavaScript jumped into the function block. That’s an event: something happened, and the page reacted.')
C.s2.steps[2] → L3("Uch bosish — uch chaqiruv. addEventListener qatori bir marta, ishga tushganda bajarildi, funksiya esa har bosishda.",
 'Три нажатия — три вызова. Строка с addEventListener выполнилась один раз, при запуске, а функция — при каждом нажатии.',
 'Three taps, three calls. The addEventListener line ran once, on Run, but the function runs on every tap.')
C.s2.steps[3] → L3("Sarlavha jim: faqat funksiya berilgan tugma quloq soladi. Yana bir narsaga e'tibor bering: start bu yerda qavssiz yozilgan. Shuni yodda tuting, tez orada kerak bo'ladi.",
 'Заголовок молчит: слушает только та кнопка, которой отдали функцию. И заметь: start здесь без скобок. Запомни — скоро пригодится.',
 'The heading stays silent: only the button that was given the function listens. And notice: start has no brackets here. Keep that in mind; it’ll come in handy soon.')
C.s2.steps[4] → L3("Funksiya biz bilgan har qanday ishni qila oladi, masalan, sahifadagi matnni almashtiradi.",
 'Функция умеет всё, что мы уже знаем: например, поменять текст на странице.',
 'The function can do anything we already know, like changing text on the page.')
C.s2.help[0] → L3("Ishga tushgandan keyin konsolda nima bor? Har bosishdan keyin-chi?", 'Что в консоли сразу после запуска? А после каждого нажатия?', 'What’s in the console right after Run? And after each tap?')
C.s2.help[1] → L3("addEventListener tugmaga funksiyani beradi. Ishga tushirish kodi tugaydi, tugma esa funksiyani har bosishda chaqiradi.",
 'addEventListener отдаёт кнопке функцию. Код запуска заканчивается, а кнопка вызывает функцию при каждом нажатии.',
 'addEventListener gives the button a function. The code that runs on Run finishes, and the button calls the function on every tap.')
C.s2.help[2] → L3("Hayotda: eshik qo'ng'irog'i. Uni bir marta o'rnatishadi, keyin har bosganlarida jiringlayveradi.",
 'В жизни: дверной звонок. Его провели один раз, а звенит он каждый раз, когда кто-то нажимает.',
 'In real life: a doorbell. It’s wired once, and it rings every time someone presses it.')
```

### S3 — PREDICT «Что будет после запуска и двух нажатий?»
```
C.s3.say → L3("Endi oldindan ayting: ishga tushirgandan keyin va tugma ikki marta bosilgach konsolda nima bo'ladi?",
 'Теперь скажи заранее: что будет в консоли после запуска и после двух нажатий?',
 'Now say it ahead of time: what will the console show after Run and after two taps?')
C.s3.ask → L3("Ishga tushirish va ikki bosishdan keyin konsolda nima bo'ladi?", 'Что будет в консоли после запуска и двух нажатий?', 'What will the console show after Run and two taps?')
// R1 — addEventListener("click", hi)
C.s3.rounds[0].right → L3("Ko'zingiz o'tkir ekan!", 'Зоркий глаз!', 'Sharp eye!')
C.s3.rounds[0].no.now → L3("Ishga tushganda hi chaqirilmadi, u faqat tugmaga berildi.", 'При запуске hi не вызывали — её только отдали кнопке.', 'On Run, hi wasn’t called; it was only given to the button.')
C.s3.rounds[0].no.both → L3("Ishga tushganda chaqiruv yo'q: funksiya faqat bosishdan ishlaydi.", 'При запуске вызова нет: функция работает только от нажатий.', 'There’s no call on Run: the function only runs on taps.')
C.s3.rounds[0].why → L3("Ishga tushganda jim, ikki bosish — ikki chaqiruv.", 'При запуске тихо, два нажатия — два вызова.', 'Quiet on Run; two taps, two calls.')
C.s3.rounds[0].twin.why → L3("Sarlavhaga funksiya berilmagan, shuning uchun uni bosish jim o'tdi.", 'Заголовку функцию не отдавали, поэтому нажатия на него прошли тихо.', 'The heading wasn’t given the function, so tapping it did nothing.')
C.s3.rounds[0].hints[0] → L3("Ishga tushganda hi chaqiriladimi yoki faqat tugmaga beriladimi?", 'При запуске hi вызывается или её только отдают кнопке?', 'On Run, is hi called, or only given to the button?')
C.s3.rounds[0].hints[1] → L3("Qavssiz nom tugmaga beriladi: funksiya faqat bosishda ishlaydi, har bosishda bir marta.", 'Имя без скобок отдают кнопке: функция работает только от нажатий, по разу на каждое.', 'A name without brackets is given to the button: the function runs only on taps, once per tap.')
// R2 — addEventListener("click", hi())
C.s3.rounds[1].right → L3("To'ppa-to'g'ri!", 'В точку!', 'Spot on!')
C.s3.rounds[1].no.wait → L3("Qavs bilan hi darhol bajarildi. Tugmaga nima tushganiga qarang.", 'Со скобками hi выполнилась сразу. Посмотри, что досталось кнопке.', 'With brackets, hi ran right away. Look at what the button got.')
C.s3.rounds[1].no.err → L3("Qizil xabar chiqmaydi: tugma shunchaki jim.", 'Красного не будет: кнопка просто молчит.', 'No red message: the button just stays silent.')
C.s3.riddle → L3("Qavslarni bekorga qo'ygan ekanman! Qavs bilan JavaScript hi funksiyasini darhol, ishga tushganda, bir marta bajardi. Tugmaga esa funksiyaning javobini berdi. hi hech narsa qaytarmaydi, uning javobi undefined. Quloq soladigan narsa yo'q, tugma jim. Qavssiz esa tugmaga funksiyaning o'zi beriladi va tugma uni har bosishda chaqiradi. Funksiyalar haqidagi darsdagidek: qavssiz nom funksiyani chaqirmaydi.",
 'Зря я ставил скобки! Со скобками JavaScript выполнил hi сразу, при запуске, один раз. А кнопке отдал ответ функции. hi ничего не возвращает, её ответ — undefined. Слушать нечего, кнопка молчит. Без скобок кнопке отдают саму функцию, и кнопка вызывает её при каждом нажатии. Как на уроке про функции: имя без скобок функцию не вызывает.',
 'I put those brackets there for nothing! With brackets, JavaScript ran hi right away, once, on Run. Then it gave the button the function’s answer. hi returns nothing, so its answer is undefined. There’s nothing to listen with, so the button stays silent. Without brackets, the button gets the function itself and calls it on every tap. Just like in the lesson on functions: a name without brackets doesn’t call the function.')
C.s3.rounds[1].twin.why → L3("hi qavs bilan chaqirilgani uchun bitta Salom ishga tushganda chiqdi, yana ikkitasi — bosishlardan.", 'Один «Привет» — от вызова hi со скобками при запуске, ещё два — от нажатий.', 'One “Hello!” came from calling hi with brackets on Run, and two more from the taps.')
C.s3.rounds[1].hints[0] → L3("hi nomidan keyin qavs bor. Qavs nima qiladi?", 'После hi стоят скобки. Что делают скобки?', 'There are brackets after hi. What do brackets do?')
C.s3.rounds[1].hints[1] → L3("Qavs bilan funksiya darhol chaqiriladi. Keyin tugmaga nima qoladi?", 'Со скобками функцию вызывают сразу. Что тогда остаётся кнопке?', 'With brackets, the function is called right away. Then what’s left for the button?')
// R3 — addEventListener("Click", hi)
C.s3.rounds[2].right → L3("Hushyor ekansiz!", 'Внимательно!', 'Well spotted!')
C.s3.rounds[2].no.works → L3("Bu yerda C harfi katta. Brauzer bunday hodisani bilmaydi, u hech qachon yuz bermaydi.", 'Здесь C — большая. Браузер такого события не знает, оно никогда не случится.', 'Here the C is a capital. The browser doesn’t know that event, so it never happens.')
C.s3.rounds[2].no.err → L3("Qizil xabar yo'q: brauzer hech qachon bo'lmaydigan hodisani jimgina kutadi.", 'Красного нет: браузер молча ждёт события, которого не бывает.', 'No red: the browser quietly waits for an event that never happens.')
C.s3.rounds[2].why → L3("Hodisa nomi kichik harflar bilan yoziladi: click.", 'Имя события пишут маленькими буквами: click.', 'Event names are lowercase: click.')
C.s3.rounds[2].twin.why → L3("Boshida on bo'lsa ham hodisa topilmaydi: hodisa nomi on harflarisiz yoziladi.", 'С on в начале событие тоже не найдётся: имя события пишут без on.', 'With on at the start, the event isn’t found either: event names are written without on.')
C.s3.rounds[2].hints[0] → L3("Hodisa nomiga diqqat bilan qarang: hamma harflari to'g'rimi?", 'Внимательно посмотри на имя события: все буквы верны?', 'Look closely at the event name: are all the letters right?')
C.s3.rounds[2].hints[1] → L3("Brauzer faqat kichik harfli click hodisasini biladi. Bilmagan hodisasini u jimgina kutadi.", 'Браузер знает только click маленькими буквами. Незнакомое событие он молча ждёт.', 'The browser only knows click in lowercase. It quietly waits for an event it doesn’t know.')
C.s3.hint3 → L3("Yonib turgan variantga qarang va unga qaysi qator olib kelishini toping.", 'Посмотри на подсвеченный вариант и найди строку, которая к нему ведёт.', 'Look at the highlighted option and find the line that leads to it.')
C.s3.twinNo → L3("Bosishlar bo'limi va konsolga qarang.", 'Смотри на раздел «Нажатия» и на консоль.', 'Look at the Clicks section and the console.')
C.s3.ok → L3("Tugma qachon ishlashini endi oldindan bilasiz!", 'Теперь ты заранее знаешь, когда кнопка сработает!', 'Now you know ahead of time when the button will work!')
```
- В RU и EN строки мини-консолей — «Привет!» / “Hello!” из `OUT.hi`.
- Порядок в R2: реакция → `riddle` → близнец (как правка L Урока 26).

### S4 — показ «Счётчик и переключатель»
```
C.s4.say → L3("Tugma necha marta bosilganini eslab qola oladi. Xotiraga qarab turing.", 'Кнопка может помнить, сколько раз её нажали. Следи за «Памятью».', 'A button can remember how many times it was tapped. Keep an eye on Memory.')
C.s4.steps[0] → L3("count qutisi funksiyadan tashqarida yashaydi, shuning uchun oldingi bosishlarni eslab qoladi. Funksiya unga faqat bir qo'shadi va hisobni sahifaga yozadi.",
 'Коробка count живёт снаружи функции, поэтому помнит прошлые нажатия. Функция только прибавляет единицу и пишет счёт на страницу.',
 'The count box lives outside the function, so it remembers earlier taps. The function only adds one and writes the score on the page.')
C.s4.steps[1] → L3("Qutini funksiya ichida ochsak-chi? U har bosishda yangidan tug'iladi, hisob esa doim birga teng. Bosishlar orasida esda qolishi kerak bo'lgan quti funksiyadan oldin ochiladi.",
 'А если завести коробку внутри функции? Она рождается заново при каждом нажатии, и счёт всегда — один. Что должно помниться между нажатиями, заводят до функции.',
 'And if we make the box inside the function? It’s born again on every tap, and the score is always one. Whatever must be remembered between taps is made before the function.')
C.s4.steps[2] → L3("toggle — yoqib-o'chirgich: class bo'lmasa — qo'shadi, bor bo'lsa — olib tashlaydi.", 'toggle — переключатель: класса нет — добавит, класс есть — снимет.', 'toggle is a switch: if the class isn’t there, it adds it; if it is, it takes it off.')
C.s4.steps[3] → L3("Bir bosish — yondi, yana bir bosish — o'chdi. add bilan esa ikkinchi bosish hech narsani o'chirmasdi.", 'Одно нажатие — включено, ещё одно — выключено. А с add второе нажатие ничего бы не выключило.', 'One tap: on. Another tap: off. With add, the second tap wouldn’t have turned anything off.')
C.s4.help[0] → L3("count qutisi qayerda yashaydi va har bosishda unga nima bo'ladi?", 'Где живёт коробка count и что с ней при каждом нажатии?', 'Where does the count box live, and what happens to it on each tap?')
C.s4.help[1] → L3("Hisoblagich — funksiyadan oldin ochilgan quti, funksiya esa uni o'zgartiradi. classList nuqta toggle class yo'q bo'lsa qo'shadi, bor bo'lsa olib tashlaydi.",
 'Счётчик — коробка, заведённая до функции, а функция её меняет. classList точка toggle добавляет класс, если его нет, и снимает, если есть.',
 'A counter is a box made before the function, and the function changes it. classList dot toggle adds the class if it’s missing and takes it off if it’s there.')
C.s4.help[2] → L3("Hayotda: telefondagi qadam sanagich har qadamda bittaga oshadi va oldingi qadamlarni eslab qoladi. Chiroq tugmasi esa: bir bosing — yonadi, yana bosing — o'chadi.",
 'В жизни: шагомер в телефоне с каждым шагом прибавляет один и помнит прошлые шаги. А выключатель света: одно нажатие — горит, ещё одно — погас.',
 'In real life: a step counter on a phone adds one with every step and remembers the earlier ones. And a light switch: one press, it’s on; another press, it’s off.')
```

### S5 — Fill «Оживи кнопку»
Общие ключи `empty`, `CYR_JS`, `other` — тексты Уроков 23–26.
```
C.s5.say → L3("Qani, endi o'zingiz! Oldin tugma qaysi hodisani kutishini yozing.", 'Теперь твоя очередь! Сначала — какое событие ждёт кнопка.', 'Your turn! First: which event does the button wait for?')
// R1 — событие
C.s5.rounds[0].ask → L3('Bosish hodisasini yozing', 'Впиши событие нажатия', 'Type the tap event')
C.s5.rounds[0].goal → L3("Kerak: har bosishda «O'yin boshlandi!»", 'Нужно: при каждом нажатии — «Игра началась!»', 'Goal: “Game started!” on every tap')
C.s5.rounds[0].msgs.cyrEv → L3("Hodisa nomida kirillcha harf bor. Hodisalar inglizcha, lotin harflarida nomlanadi.", 'В имени события есть русские буквы. События называют по-английски, латиницей.', 'The event name has Cyrillic letters. Events have English names in Latin letters.')
C.s5.rounds[0].msgs.whole → L3("Qo'shtirnoq ichiga faqat hodisa nomi yoziladi: qolgani allaqachon bor.", 'В кавычки — только имя события: остальное уже есть.', 'Only the event name goes in the quotes: the rest is already there.')
C.s5.rounds[0].msgs.onPrefix → L3("Hodisa nomi boshida on harflarisiz yoziladi. on bilan brauzer bunday hodisani bilmaydi, tugma jim.", 'Имя события пишут без on в начале. С on браузер такого события не знает — кнопка молчит.', 'The event name is written without on at the start. With on, the browser doesn’t know the event, so the button stays silent.')
C.s5.rounds[0].msgs.case → L3("Hodisa nomi kichik harflar bilan yoziladi. Katta harf bo'lsa, brauzer uni bilmaydi va tugma jim.", 'Имя события пишут маленькими буквами. С большой буквой браузер его не знает — кнопка молчит.', 'Event names are lowercase. With a capital letter, the browser doesn’t know it, so the button stays silent.')
C.s5.rounds[0].msgs.pressEvent → L3("Bu ham bosish hodisasi va u ishlaydi. Lekin darslarda click olinadi: u tugma bosilib, qo'yib yuborilganda yuz beradi.", 'Это тоже событие нажатия, и оно работает. Но в уроках берём click: это событие случается, когда кнопку нажали и отпустили.', 'This is a press event too, and it works. But in these lessons we use click: it happens when the button is pressed and released.')
C.s5.rounds[0].msgs.touchEvent → L3("Bu hodisa ekranga barmoq tekkanda yuz beradi va faqat sensorli ekranlarda bo'ladi. Darslarda click olinadi: u sichqoncha bilan ham, barmoq bilan ham ishlaydi.", 'Это событие случается, когда палец касается экрана, и бывает только на сенсорных экранах. А в уроках берём click: оно работает и с мышью, и с пальцем.', 'This event happens when a finger touches the screen, and only on touch screens. In these lessons we use click: it works with a mouse and with a finger.')
C.s5.rounds[0].msgs.otherEvent → L3("Bunday hodisa bor, lekin u oddiy bosish haqida emas.", 'Такое событие есть, но оно не про простое нажатие.', 'That event exists, but it isn’t about a simple tap.')
C.s5.rounds[0].msgs.noEvent → L3("Brauzer bunday hodisani bilmaydi. Qizil xabar chiqmaydi, tugma esa jim turaveradi.", 'Такого события браузер не знает. Красного не будет, а кнопка так и промолчит.', 'The browser doesn’t know that event. There’s no red message, and the button just stays silent.')
C.s5.rounds[0].hints[0] → L3("Bosish inglizcha qanday bo'ladi?", 'Как по-английски «нажатие»?', 'Which event did the button wait for in the demos?')
C.s5.rounds[0].hints[1] → L3("Hodisa nomi — bitta inglizcha so'z, kichik harflar bilan, boshida on yo'q.", 'Имя события — одно английское слово маленькими буквами, без on.', 'The event name is one English word in lowercase, with no on.')
C.s5.rounds[0].hints[2] → L3("Namunaga qarang: unda boshqa hodisa, ikki marta bosish. Sizga oddiy bosish kerak.", 'Посмотри на образец: там другое событие — двойное нажатие. А нужно простое.', 'Look at the example: it’s a different event, a double tap. You need a simple tap.')
C.s5.rounds[0].right → L3("Ana, tugma bosishni kutyapti!", 'Вот, кнопка ждёт нажатия!', 'There, the button waits for a tap!')
// R2 — функция
C.s5.rounds[1].ask → L3('Tugmaga funksiyani bering', 'Отдай кнопке функцию', 'Give the button the function')
C.s5.rounds[1].goal → L3("Kerak: ishga tushganda jim, har bosishda «O'yin boshlandi!»", 'Нужно: при запуске тихо, при каждом нажатии — «Игра началась!»', 'Goal: quiet on Run, “Game started!” on every tap')
C.s5.rounds[1].msgs.called → L3("Qavs bilan start darhol, ishga tushganda bajarildi. Tugmaga uning javobi tushdi, start esa javob qaytarmaydi, shuning uchun bosishlar jim. Tugmaga funksiyaning o'zini, nomini qavssiz bering.",
 'Со скобками start выполнилась сразу, при запуске. Кнопке достался её ответ, а start ничего не возвращает — поэтому нажатия молчат. Отдай кнопке саму функцию: имя без скобок.',
 'With brackets, start ran right away, on Run. The button got its answer, and start returns nothing, so the taps stay silent. Give the button the function itself: the name without brackets.')
C.s5.rounds[1].msgs.strName → L3("Qizil xabar chiqdi: qo'shtirnoq ichida shunchaki matn, tugmaga esa funksiya kerak. Funksiya nomi qo'shtirnoqsiz yoziladi.", 'В консоли красное: в кавычках — просто текст, а кнопке нужна функция. Имя функции пишут без кавычек.', 'Red in the console: in quotes it’s just text, but the button needs a function. A function name goes without quotes.')
C.s5.rounds[1].msgs.case → L3("Bunday nom yo'q: funksiya nomi function qatoridagidek yoziladi, katta-kichik harfigacha.", 'Такого имени нет: функцию называют так же, как в строке function, вплоть до больших и маленьких букв.', 'There’s no such name: write the function name exactly as in the function line, down to capital and small letters.')
C.s5.rounds[1].msgs.noFn → L3("Bunday funksiya yo'q. function qatorida u qanday nomlanganiga qarang.", 'Такой функции нет. Посмотри, как она названа в строке function.', 'There’s no such function. Look at what it’s called in the function line.')
C.s5.rounds[1].msgs.runNow → L3("Bosishdan oldin konsolda qator chiqdi: funksiya ishga tushganda bajarildi. Tugmaga nom qavssiz beriladi.", 'Ещё до нажатий в консоли строка: функция выполнилась при запуске. Кнопке отдают имя без скобок.', 'A line showed up in the console before any taps: the function ran on Run. The button gets the name without brackets.')
C.s5.rounds[1].msgs.silent → L3("Bosishlar bo'ldi, lekin konsolga «O'yin boshlandi!» chiqmadi. Tugmaga start funksiyasini bering.", 'Нажатия были, а «Игра началась!» в консоли так и не появилось. Отдай кнопке функцию start.', 'There were taps, but “Game started!” never showed up in the console. Give the button the start function.')
C.s5.rounds[1].hints[0] → L3("Tugma nimani olishi kerak: funksiyaning o'zinimi yoki uning javobinimi?", 'Что должна получить кнопка — саму функцию или её ответ?', 'What should the button get: the function itself or its answer?')
C.s5.rounds[1].hints[1] → L3("Qavs bilan funksiya shu zahoti chaqiriladi. Tugmaga nom qavssiz beriladi, chaqirishni tugma o'zi qiladi.", 'Со скобками функцию вызывают сразу. Кнопке отдают имя без скобок — вызовет она сама.', 'With brackets, the function is called on the spot. The button gets the name without brackets and does the calling itself.')
C.s5.rounds[1].hints[2] → L3("Namunaga qarang: boshqa tugma, boshqa funksiya.", 'Посмотри на образец: другая кнопка, другая функция.', 'Look at the example: a different button, a different function.')
C.s5.rounds[1].right → L3("Funksiya tugmada: har bosishda bajarilyapti!", 'Функция у кнопки — и выполняется при каждом нажатии!', 'The function is with the button, and it runs on every tap!')
// R3 — команда classList
C.s5.rounds[2].ask → L3("Tugma har bosishda yonib-o'chsin", 'Пусть кнопка включается и выключается от нажатий', 'Make the button switch on and off with each tap')
C.s5.rounds[2].goal → L3("Kerak: 1-bosish — oltin, 2-bosish — oddiy, 3-bosish — yana oltin", 'Нужно: 1-е нажатие — золотая, 2-е — обычная, 3-е — снова золотая', 'Goal: tap 1 gold, tap 2 plain, tap 3 gold again')
C.s5.rounds[2].msgs.whole6 → L3("Bu yerga faqat buyruq nomi yoziladi: nuqta ham, qavs ichidagi class nomi ham allaqachon bor.", 'Сюда — только имя команды: и точка, и класс в скобках уже есть.', 'Only the command name goes here: the dot and the class in brackets are already there.')
C.s5.rounds[2].msgs.addOnly → L3("add faqat qo'shadi: birinchi bosishda tugma oltin bo'ldi, ikkinchisi esa hech narsani olib tashlamadi. Bosishlar jadvaliga qarang.", 'add только добавляет: после первого нажатия кнопка золотая, а второе ничего не сняло. Посмотри на таблицу нажатий.', 'add only adds: after the first tap the button turned gold, and the second took nothing off. Look at the taps table.')
C.s5.rounds[2].msgs.removeOnly → L3("remove faqat olib tashlaydi: tugma bir marta ham oltin bo'lmadi. Jadvalga qarang.", 'remove только снимает — кнопка ни разу не стала золотой. Посмотри на таблицу.', 'remove only takes off: the button never turned gold. Look at the table.')
C.s5.rounds[2].msgs.askOnly → L3("contains faqat class bor-yo'qligini so'raydi va hech narsani o'zgartirmaydi. Jadvalga qarang.", 'contains только спрашивает, есть ли класс, и ничего не меняет. Посмотри на таблицу.', 'contains only asks whether the class is there and changes nothing. Look at the table.')
C.s5.rounds[2].msgs.case → L3("Qizil xabar bosishda chiqdi: buyruq nomi kichik harflar bilan yoziladi.", 'Красное появилось при нажатии: команду пишут маленькими буквами.', 'Red appeared on the tap: the command is written in lowercase.')
C.s5.rounds[2].msgs.noMethod → L3("Qizil xabar bosishda chiqdi: classList to'plamida bunday buyruq yo'q. Yoqadigan va o'chiradigan buyruq kerak.", 'Красное появилось при нажатии: в наборе classList нет такой команды. Нужна та, что включает и выключает.', 'Red appeared on the tap: classList has no such command. You need the one that switches on and off.')
C.s5.rounds[2].hints[0] → L3("Ikkinchi bosishda nima bo'lishi kerak?", 'Что должно случиться при втором нажатии?', 'What should happen on the second tap?')
C.s5.rounds[2].hints[1] → L3("Class yo'q bo'lsa qo'shadigan, bor bo'lsa olib tashlaydigan buyruq kerak.", 'Нужна команда, которая добавляет класс, если его нет, и снимает, если есть.', 'You need a command that adds the class if it’s missing and takes it off if it’s there.')
C.s5.rounds[2].hints[2] → L3("Namunaga qarang: boshqa element, boshqa class.", 'Посмотри на образец: другой элемент, другой класс.', 'Look at the example: a different element, a different class.')
C.s5.rounds[2].right → L3("Bosildi — yondi, yana bosildi — o'chdi!", 'Нажатие — включено, ещё одно — выключено!', 'One tap on, the next tap off!')
C.s5.ok → L3("Tugma bosishni kutadi, har bosishda ishlaydi va yonib-o'chadi!", 'Кнопка ждёт нажатия, срабатывает от каждого и переключается!', 'The button waits for a tap, works on every one, and switches on and off!')
```

### S6 — сборка «Пусть слушает каждая»
```
C.s6.say → L3("Bitta tugma quloq solyapti. Daraja tugmalari esa uchta! Ularni bitta sikl bilan o'rgatamiz.", 'Одна кнопка уже слушает. А кнопок уровней — три! Научим их одним циклом.', 'One button is listening. But there are three level buttons! Let’s teach them with one loop.')
C.s6.ask → L3("Har bir daraja tugmasi quloq solishi uchun qatorni yig'ing", 'Собери строку, чтобы слушала каждая кнопка уровня', 'Build the line so every level button listens')
C.s6.goal → L3("Kerak: har bir daraja tugmasi bosilganda «Daraja tanlandi!»", 'Нужно: при нажатии на каждую кнопку уровня — «Уровень выбран!»', 'Goal: “Level chosen!” when any level button is tapped')
C.s6.msgs.wholeList → L3("Ro'yxatda addEventListener yo'q, qizil xabar chiqadi. Quloq solishni element biladi: shu aylanishdagi tugma.", 'У списка нет addEventListener — будет красное. Слушать умеет элемент: кнопка этого круга.', 'A list has no addEventListener, so there will be red. An element can listen: the button for this round of the loop.')
C.s6.msgs.zeroOnly → L3("Har aylanishda funksiya faqat birinchi tugmaga beriladi, qolganlari jim qoladi.", 'Каждый круг отдаёт функцию одной первой кнопке — остальные молчат.', 'Every round gives the function to the first button only; the rest stay silent.')
C.s6.msgs.idxOnly → L3("i — bu son, son esa quloq sola olmaydi, qizil xabar chiqadi. Shu aylanishdagi tugma kerak.", 'i — это число, а число слушать не умеет — будет красное. Нужна кнопка этого круга.', 'i is a number, and a number can’t listen, so there will be red. You need this round’s button.')
C.s6.msgs.p1 → L3("Bu aylanishda kim quloq solishi kerak?", 'Кто в этом круге должен слушать?', 'Who should listen in this round?')
C.s6.msgs.called → L3("Qavs bilan pick ishga tushganda uch marta bajariladi, tugmalarga esa hech narsa tegmaydi.", 'Со скобками pick выполнится три раза прямо при запуске, а кнопкам ничего не достанется.', 'With brackets, pick runs three times right on Run, and the buttons get nothing.')
C.s6.msgs.strName → L3("Qo'shtirnoqda — matn, tugmaga esa funksiya kerak. Qizil xabar chiqadi.", 'В кавычках — текст, а кнопке нужна функция. Будет красное.', 'In quotes it’s text, but the button needs a function. There will be red.')
C.s6.msgs.p2 → L3("Tugmaga nima beramiz?", 'Что отдаём кнопке?', 'What do we give the button?')
C.s6.hints[0] → L3("Har aylanishda kim quloq soladi va unga nima beramiz?", 'Кто слушает в каждом круге и что ему отдаём?', 'Who listens in each round, and what do we give it?')
C.s6.hints[1] → L3("Shu aylanishdagi element — levels, kvadrat qavsda i. Unga funksiya nomini qavssiz beramiz.", 'Элемент этого круга — levels, в квадратных скобках i. Ему отдаём имя функции без скобок.', 'This round’s element is levels with i in square brackets. We give it the function name without brackets.')
C.s6.hints[2] → L3("Namunaga qarang: boshqa ro'yxat, boshqa funksiya.", 'Посмотри на образец: другой список, другая функция.', 'Look at the example: a different list, a different function.')
C.s6.hintLit → L3("Yonib turgan bo'lakni joyiga qo'ying.", 'Поставь подсвеченный кусочек на место.', 'Put the highlighted piece in its place.')
C.s6.ok → L3("Uchta bo'ladimi, beshtami — har bir tugma quloq soladi!", 'Хоть три кнопки, хоть пять — слушает каждая!', 'Three buttons or five, every one listens!')
```
- Таблица прогонов: `UI.nEls` «3 ta element» / «5 ta element», ячейки `UI.worked` / `UI.silentCell`.
- `idxOnly` после правки ответ не называет, его даёт `hints[1]`.

### S7 — «Найди и почини»
```
C.s7.say → L3("Tugmalar gap eshitmay qoldi! Uch joyda buzuqlik bor, ikkitasida qizil xabar ham chiqmaydi. Topib, tuzating!", 'Кнопки перестали слушаться! Поломок три, и в двух даже красного нет. Найди и почини!', 'The buttons stopped listening! There are three breakdowns, and two of them don’t even show red. Find them and fix them!')
C.s7.msgOk → L3("Bu qator to'g'ri. Muammo tugmani kutishga o'rgatadigan qatorda.", 'Эта строка верна. Беда в строке, где кнопку учат ждать нажатия.', 'This line is fine. The trouble is in the line that teaches the button to wait.')     // R1, R2 — строки 1–4
// R1 — start()
C.s7.rounds[0].goal → L3("Kerak: xabar har bosishda, ishga tushganda emas", 'Нужно: сообщение при каждом нажатии, а не при запуске', 'Goal: the message on every tap, not on Run')
C.s7.rounds[0].fixNo.str → L3("Endi qo'shtirnoq ichida matn, funksiya emas: qizil xabar chiqdi.", 'Теперь в кавычках текст, а не функция — появилось красное.', 'Now it’s text in quotes, not a function, so red appeared.')
C.s7.rounds[0].fixNo.case → L3("Bunday funksiya yo'q: uning nomi kichik s harfi bilan boshlanadi.", 'Такой функции нет: её имя начинается с маленькой s.', 'There’s no such function: its name starts with a small s.')
C.s7.rounds[0].why → L3("Qavs bilan funksiya ishga tushganda bajarildi, tugmaga esa hech narsa tegmadi. Tugmaga nom qavssiz beriladi.", 'Со скобками функция выполнилась при запуске, а кнопке ничего не досталось. Кнопке отдают имя без скобок.', 'With brackets, the function ran on Run, and the button got nothing. The button gets the name without brackets.')
C.s7.rounds[0].right → L3("Tugma yana quloq solyapti!", 'Кнопка снова слушает!', 'The button is listening again!')
C.s7.rounds[0].hint1 → L3("Konsoldagi qator qachon chiqdi: ishga tushgandami yoki bosishdami?", 'Когда появилась строка в консоли — при запуске или при нажатии?', 'When did the line appear in the console: on Run or on a tap?')
C.s7.rounds[0].hint2 → L3("Tugma nimani oladi: funksiyanimi yoki uni chaqirish natijasinimi?", 'Что получает кнопка: функцию или результат её вызова?', 'What does the button get: the function or the result of calling it?')
// R2 — "Click"
C.s7.rounds[1].goal → L3("Kerak: har bosishda «O'yin boshlandi!»", 'Нужно: при каждом нажатии — «Игра началась!»', 'Goal: “Game started!” on every tap')
C.s7.rounds[1].fixNo.on → L3("on bilan ham bunday hodisa yo'q, tugma jim.", 'С on такого события тоже нет — кнопка молчит.', 'With on, there’s no such event either, so the button stays silent.')
C.s7.rounds[1].fixNo.noEvent → L3("Bunday hodisa yo'q, tugma jim.", 'Такого события нет — кнопка молчит.', 'There’s no such event, so the button stays silent.')
C.s7.rounds[1].why → L3("Qizil xabar yo'q edi: brauzer hech qachon bo'lmaydigan hodisani jimgina kutdi. Hodisa nomi kichik harflar bilan yoziladi: click.", 'Красного не было: браузер просто ждал события, которого не бывает. Имя события — маленькими буквами: click.', 'There was no red: the browser just waited for an event that never happens. Event names are lowercase: click.')
C.s7.rounds[1].right → L3("Hodisa endi to'g'ri nomlandi!", 'Теперь событие названо верно!', 'Now the event has the right name!')
C.s7.rounds[1].hint1 → L3("Qizil xabar yo'q, tugma esa jim. U qaysi hodisani kutyapti?", 'Красного нет, а кнопка молчит. Какое событие она ждёт?', 'There’s no red, but the button is silent. Which event is it waiting for?')
C.s7.rounds[1].hint2 → L3("Bosish hodisasining nomi qanday harflar bilan yoziladi?", 'Какими буквами пишется имя события нажатия?', 'What kind of letters spell the tap event’s name?')
// R3 — querySelectorAll
C.s7.rounds[2].goal → L3("Kerak: qizil xabarsiz, har bosishda «O'yin boshlandi!»", 'Нужно: без красного, при каждом нажатии — «Игра началась!»', 'Goal: no red, “Game started!” on every tap')
C.s7.rounds[2].fixNo.list → L3("Yana ro'yxat, unda esa addEventListener yo'q.", 'Опять список — а у него нет addEventListener.', 'A list again, and a list has no addEventListener.')
C.s7.rounds[2].fixNo.null → L3("Bunday teg yo'q, qutida null.", 'Такого тега нет — в коробке null.', 'There’s no such tag, so the box holds null.')
C.s7.msgOk3 → L3("Bu qator to'g'ri: u tugmaga funksiyani beradi. Muammo qutida: unda ro'yxat, quloq solishni esa element biladi.", 'Эта строка верна: она отдаёт функцию. Беда в коробке: там список, а слушать умеет элемент.', 'This line is fine: it gives the function. The trouble is in the box: it holds a list, and only an element can listen.')
C.s7.msgOkR3 → L3("Bu qator to'g'ri: funksiya joyida. Qizil xabar qaysi qutidan kelayotganini qidiring.", 'Эта строка верна: функция на месте. Ищи, из какой коробки пришло красное.', 'This line is fine: the function is in place. Find which box the red came from.')     // R3, строка 1 (правка G)
C.s7.rounds[2].why → L3("Ro'yxatda addEventListener yo'q: bosishga element quloq soladi. Bitta tugma uchun — querySelector, topilganlarning hammasi uchun — sikl, xuddi oldingi vazifadagidek.", 'У списка нет addEventListener — слушать нажатия умеет элемент. Одна кнопка — querySelector, все найденные — цикл, как в прошлом задании.', 'A list has no addEventListener: an element listens for taps. For one button, querySelector; for everything found, a loop, like in the last task.')
C.s7.rounds[2].hint1 → L3("btn qutisida nima yotibdi: elementmi yoki ro'yxatmi?", 'Что лежит в коробке btn — элемент или список?', 'What’s in the btn box: an element or a list?')
C.s7.rounds[2].hint2 → L3("Qaysi buyruq bitta element beradi?", 'Какая команда отдаёт один элемент?', 'Which command gives back one element?')
C.s7.hint3Line, C.s7.hint3 — тексты Уроков 11 и 24.
C.s7.ok → L3("Uchala tugma yana quloq solyapti!", 'Все три кнопки снова слушают!', 'All three buttons are listening again!')
```

### S8 — «Ответ кнопки»
```
C.s8.say → L3("Endi Boshlash tugmasi butunlay sizga topshiriladi. Kartochka tanlang: tugma xuddi undagidek ishlasin. Bu safar faqat kartochka bor, qolganini o'zingiz yozasiz!",
 'Теперь «Старт» целиком на тебе. Выбери карточку — пусть кнопка работает, как на ней. В этот раз есть только карточка, остальное пишешь ты!',
 'Now Start is all yours. Pick a card and make the button work like it shows. This time there’s only the card; the rest you write yourself!')
C.s8.ask → L3("Kartochka tanlang va Boshlash tugmasini unga moslab o'rgating", 'Выбери карточку и научи «Старт» работать, как на ней', 'Pick a card and teach Start to work like it shows')
C.s8.checklist[0] → L3("Funksiyaning nomi bor", 'У функции есть имя', 'The function has a name')
C.s8.checklist[1] → L3("Boshlash click hodisasini addEventListener orqali kutadi", '«Старт» ждёт click через addEventListener', 'Start waits for click through addEventListener')
C.s8.checklist[2] → L3("Ishga tushganda sahifa o'zgarmaydi, faqat bosishdan", 'При запуске страница не меняется — только от нажатий', 'The page doesn’t change on Run, only on taps')
C.s8.checklist[3] → L3("Har bosish kartochkadagidek, besh marta bosilganda ham", 'Каждое нажатие — как на карточке, и после пяти нажатий тоже', 'Every tap matches the card, even after five taps')
// до запуска
C.s8.msgs.empty2 → L3("Funksiya nomi yozilmagan.", 'Не вписано имя функции.', 'The function name is missing.')
C.s8.msgs.empty3 → L3("Funksiya ichi bo'sh: bosishda nima bo'lishi kerakligini yozing.", 'Тело функции пустое: впиши, что должно происходить при нажатии.', 'The function body is empty: write what should happen on a tap.')
C.s8.msgs.empty4 → L3("Oxirgi qator bo'sh: tugmani bosishni kutishga o'rgatadigan qatorni yozing.", 'Последняя строка пустая: впиши строку, которая научит кнопку ждать нажатия.', 'The last line is empty: write the line that teaches the button to wait for a tap.')
C.s8.msgs.CYR_JS — общий; cyrSel — текст Урока 23 (только в querySelector); cyrEv — S5; cyrCls — Урок 26 (правка I)
C.s8.msgs.nameBadFn → L3("Funksiya nomi lotin harflaridan iborat bo'ladi: bo'sh joysiz, belgilarsiz va raqam bilan boshlanmaydi.", 'Имя функции — из латинских букв: без пробелов и значков, и не начинается с цифры.', 'A function name is made of Latin letters: no spaces, no symbols, and it doesn’t start with a digit.')
C.s8.msgs.nameBusyFn → L3("Bu nom JavaScript ichida band. Funksiyaga boshqa nom bering.", 'Это имя занято в самом JavaScript. Дай функции другое имя.', 'JavaScript already uses this name. Give the function another name.')
C.s8.msgs.nameTaken → L3("Bu nom koddagi qutida allaqachon bor. Funksiyaga o'z nomini bering.", 'Это имя уже занято коробкой в коде. Дай функции своё имя.', 'A box in the code already has this name. Give the function its own name.')
C.s8.msgs.noListen → L3("Bu darsda tugma bosishni shunday kutadi: btn, nuqta, addEventListener, qavs ichida hodisa va funksiya.", 'В этом уроке кнопку учат ждать нажатия так: btn, точка, addEventListener, в скобках событие и функция.', 'In this lesson, a button learns to wait for a tap like this: btn, a dot, addEventListener, and in brackets the event and the function.')
// при запуске
C.s8.msgs.syntax8 → L3("JavaScript kodni tushunmadi. Qavslarni, oddiy va figuralisini, hamda qo'shtirnoqlarni tekshiring: ular juft-juft turadi.", 'JavaScript не понял код. Проверь скобки, круглые и фигурные, и кавычки: они стоят парами.', 'JavaScript couldn’t read the code. Check the brackets, round and curly, and the quotes: they come in pairs.')
C.s8.msgs.noFn8 → L3("Bunday funksiya yo'q. addEventListener ichidagi nom function so'zidan keyingi nom bilan harfma-harf bir xil bo'lsin.", 'Такой функции нет. Имя в addEventListener должно совпасть с именем после function — буква в букву.', 'There’s no such function. The name in addEventListener must match the name after function, letter for letter.')
C.s8.msgs.name27 → L3("JavaScript bunday so'zni bilmaydi. Nomlarni koddagi qutilar bilan solishtiring.", 'JavaScript не знает такого слова. Сравни имена с коробками в коде.', 'JavaScript doesn’t know that word. Compare the names with the boxes in the code.')
C.s8.msgs.strName → = S5 R2
C.s8.msgs.listenCase → L3("Buyruq harfma-harf yoziladi: faqat E va L harflari katta, qolganlari kichik.", 'Команду пишут буква в букву: большие только E и L, остальные маленькие.', 'Write the command letter for letter: only E and L are capitals, the rest are lowercase.')
C.s8.msgs.notEl → L3("addEventListener faqat elementda bo'ladi, nuqtadan oldingi qutida esa element yo'q. Boshlash tugmasi btn qutisida.", 'addEventListener бывает только у элемента, а в коробке перед точкой элемента нет. Кнопка «Старт» лежит в коробке btn.', 'Only an element has addEventListener, and the box before the dot holds no element. The Start button is in the btn box.')
C.s8.msgs.constBox → L3("Qizil xabar chiqdi: const bilan ochilgan qutining qiymatini o'zgartirib bo'lmaydi. O'zgaradigan quti let bilan ochiladi.", 'Красное: значение коробки с const менять нельзя. Коробку, которая меняется, заводят через let.', 'Red message: you can’t change the value of a const box. A box that changes is made with let.')
C.s8.msgs.called8 → L3("Qavs bilan funksiya darhol, ishga tushganda bir marta bajarildi. Tugmaga esa funksiyaning o'zi emas, uning javobi tushdi. Tugmaga nom qavssiz beriladi.", 'Со скобками функция выполнилась сразу, при запуске, один раз. Кнопке досталась не сама функция, а её ответ. Кнопке отдают имя без скобок.', 'With brackets, the function ran right away, once, on Run. The button got its answer, not the function itself. The button gets the name without brackets.')
C.s8.msgs.onPrefix / case / pressEvent / touchEvent / otherEvent / noEvent → = S5 R1 (после группы ошибок, правка H)
C.s8.msgs.runNow8 → L3("Bosishdan oldin sahifa o'zgarib qoldi: kodning bir qismi ishga tushganda bajarildi. Bosishda bo'lishi kerak bo'lgan hamma narsa funksiya ichiga yoziladi.", 'Ещё до нажатий страница поменялась: часть кода выполнилась при запуске. Всё, что должно случаться от нажатия, кладут внутрь функции.', 'The page changed before any taps: part of the code ran on Run. Everything that should happen on a tap goes inside the function.')
// при нажатиях
C.s8.msgs.clickName → L3("Qizil xabar bosishda chiqdi: funksiya ichida JavaScript bilmaydigan nom bor. Uni koddagi qutilar bilan solishtiring.", 'Красное появилось при нажатии: внутри функции имя, которого JavaScript не знает. Сравни его с коробками в коде.', 'Red appeared on the tap: there’s a name inside the function that JavaScript doesn’t know. Compare it with the boxes in the code.')
C.s8.msgs.clickNameCnt → L3("Qizil xabar bosishda chiqdi: funksiya ichida JavaScript bilmaydigan nom bor. Uni koddagi qutilar bilan solishtiring. Hisobni eslab qoladigan quti funksiyadan oldin ochiladi.", 'Красное появилось при нажатии: внутри функции имя, которого JavaScript не знает. Сравни его с коробками в коде. Коробку, которая помнит счёт, заводят до функции.', 'Red appeared on the tap: there’s a name inside the function that JavaScript doesn’t know. Compare it with the boxes in the code. The box that remembers the score is made before the function.')     // только «Hisoblagich»
C.s8.msgs.clickNull → L3("Qizil xabar bosishda chiqdi: qutida null, selektor sahifadan hech narsa topmagan. Qidiruv qatoridagi selektorni tekshiring.", 'Красное появилось при нажатии: в коробке null — селектор ничего не нашёл на странице. Проверь селектор в строке поиска.', 'Red appeared on the tap: the box holds null, so the selector found nothing on the page. Check the selector in the search line.')
C.s8.msgs.clickType → L3("Qizil xabar bosishda chiqdi: funksiya ichida buyruq yoki xususiyat kerakligidek yozilmagan. Harfma-harf solishtiring.", 'Красное появилось при нажатии: в функции команда или свойство записаны не так. Сравни буква в букву.', 'Red appeared on the tap: a command or property inside the function isn’t written the way it should be. Compare letter for letter.')
C.s8.msgs.silent8 → L3("Bosishlar bo'ldi, lekin Boshlash tugmasi funksiyani bir marta ham chaqirmadi. Kim quloq solayotganini, qaysi hodisa va qaysi funksiya berilganini tekshiring.", 'Нажатия были, а «Старт» ни разу не вызвал функцию. Проверь, кто слушает, какое событие и какая функция отданы.', 'There were taps, but Start never called the function. Check who’s listening, which event, and which function were given.')
C.s8.msgs.wrongTarget → L3("Funksiya tugmadan tashqaridagi bosishda ham ishlayapti. Faqat Boshlash tugmasi quloq solishi kerak, u btn qutisida.", 'Функция срабатывает и от нажатия мимо кнопки. Слушать должна только кнопка «Старт» — она в коробке btn.', 'The function also fires when the tap misses the button. Only the Start button should listen, and it’s in the btn box.')
C.s8.msgs.resetInside → L3("Har bosishda hisob birga teng: funksiya ichidagi let qutini har safar yangidan ochadi. Hisobni eslab qoladigan quti funksiyadan oldin ochiladi, ichida esa faqat o'zgaradi.", 'При каждом нажатии счёт — один: let внутри функции каждый раз заводит коробку заново. Коробку, которая помнит счёт, заводят до функции, а внутри только меняют.', 'Every tap, the score is one: the let inside the function makes the box anew each time. The box that remembers the score is made before the function and only changed inside it.')
C.s8.msgs.onOnly → L3("Birinchi bosish class qo'shdi, ikkinchisi uni olib tashlamadi: add faqat qo'shadi. Bosishlar jadvaliga qarang.", 'Первое нажатие добавило класс, а второе его не сняло: add только добавляет. Посмотри на таблицу нажатий.', 'The first tap added the class, and the second didn’t take it off: add only adds. Look at the taps table.')
C.s8.msgs.table → L3("Bosishlar kartochkadagidek ishlamayapti. Bosishlar jadvaliga qarang.", 'Нажатия срабатывают не так, как на карточке. Посмотри на таблицу нажатий.', 'The taps don’t work the way the card shows. Look at the taps table.')
// скрытая серия
C.s8.msgs.hidden → L3("Yana bir necha marta bosib tekshirdik va natija boshqacha chiqdi. Jadvalning oxirgi qatorlariga qarang.", 'Мы нажали ещё несколько раз — и вышло не то. Посмотри на последние строки таблицы.', 'We tapped a few more times and got something else. Look at the last rows of the table.')
C.s8.msgs.other8 → L3("Natija kartochkadagidek emas. To'rtta «tayyor» shartini birma-bir tekshiring.", 'Получилось не как на карточке. Проверь четыре условия «готово» по одному.', 'The result doesn’t match the card. Check the four “done” conditions one by one.')
C.s8.hints[0] → L3("Har bosishda nima o'zgaradi? Bosishlar orasida nima esda qolishi kerak?", 'Что меняется при каждом нажатии? А что должно помниться между нажатиями?', 'What changes on each tap? And what must be remembered between taps?')
C.s8.hints[1] → L3("Bosishda bajariladigani funksiya ichiga yoziladi. Esda qoladigani — funksiyadan oldin ochilgan qutiga. Oxirgi qator: btn, nuqta, addEventListener, qavs ichida qo'shtirnoqda click va funksiya nomi qavssiz.",
 'Что делать от нажатия — внутрь функции. Что помнить — в коробку до функции. Последняя строка: btn, точка, addEventListener, в скобках click в кавычках и имя функции без скобок.',
 'What happens on a tap goes inside the function. What to remember goes in a box before the function. The last line: btn, a dot, addEventListener, and in brackets click in quotes and the function name without brackets.')
C.s8.hints[2] → L3("Namunaga qarang: bu boshqa kartochka. Uni o'zingiznikiga moslang.", 'Посмотри на образец: это другая карточка. Подгони под свою.', 'Look at the example: it’s a different card. Adapt it to yours.')
C.s8.ok → L3("Tugma o'yinchini eshityapti, necha marta bosilmasin!", 'Кнопка слышит игрока — сколько бы раз её ни нажали!', 'The button hears the player, however many times it’s tapped!')
```
Введённое учеником (имена, тексты, код) в эти строки не входит, `sayHide` не нужен.

### E1 — итог
```
C.e1.eyebrow → L3('Xulosa', 'Итог', 'Summary')
C.e1.ask → L3('Tugma bosishni kutadi', 'Кнопка ждёт нажатия', 'The button waits for a tap')
C.e1.roles.listen → L3('btn.addEventListener("click", start) — tugma bosishni kutadi', 'btn.addEventListener("click", start) — кнопка ждёт нажатия', 'btn.addEventListener("click", start): the button waits for a tap')
C.e1.roles.noParens → L3('start — funksiyaning o\'zini beramiz; start() — darhol, bir marta bajariladi', 'start — отдаём функцию; start() — выполнится сразу, один раз', 'start: hand over the function; start(): runs right away, once')
C.e1.roles.each → L3('funksiya — har bosishda; esda qoladigani — funksiyadan oldingi qutida', 'функция — при каждом нажатии; что помнить — в коробке до функции', 'the function runs on every tap; what to remember lives in a box before it')
C.e1.roles.toggle → L3('classList.toggle("…") — bir bosish yoqadi, keyingisi o\'chiradi', 'classList.toggle("…") — одно нажатие включает, следующее выключает', 'classList.toggle("…"): one tap switches on, the next switches off')
C.e1.say[k:'riddle'] → L3("Bu darsdan o'zim ham saboq oldim: start nomidan keyin qavs qo'ysam, funksiya darhol, bir marta bajariladi, tugmaga esa hech narsa tegmaydi. Tugmaga nom qavssiz beriladi.",
 'Я и сам кое-чему научился: со скобками после start функция выполняется сразу, один раз, а кнопке ничего не достаётся. Кнопке отдают имя без скобок.',
 'I learned something too: with brackets after start, the function runs right away, once, and the button gets nothing. You give the button the name without brackets.')
C.e1.say[k:'listen'] → L3("addEventListener tugmani kutishga o'rgatadi: kod bir marta bajarilib tugaydi, tugma esa bosishni kutib turadi.", 'addEventListener учит кнопку ждать: код выполняется один раз и заканчивается, а кнопка ждёт нажатия.', 'addEventListener teaches the button to wait: the code runs once and finishes, and the button waits for a tap.')
C.e1.say[k:'noParens'] → L3("Tugmaga funksiyaning o'zi beriladi, nomi qavssiz. Qavs bilan funksiya shu zahoti bajarilib bo'ladi.", 'Кнопке отдают саму функцию — имя без скобок. Со скобками функция выполнится тут же.', 'The button gets the function itself: the name without brackets. With brackets, the function runs on the spot.')
C.e1.say[k:'each'] → L3("Funksiya har bosishda bajariladi. Bosishlar orasida esda qolishi kerak bo'lgan narsa funksiyadan oldin ochilgan qutida turadi.", 'Функция выполняется при каждом нажатии. А что должно помниться между нажатиями, лежит в коробке, заведённой до функции.', 'The function runs on every tap. Whatever must be remembered between taps sits in a box made before the function.')
C.e1.say[k:'toggle'] → L3("classList nuqta toggle class bo'lmasa qo'shadi, bor bo'lsa olib tashlaydi: bir bosish yoqadi, keyingisi o'chiradi.", 'classList точка toggle добавляет класс, если его нет, и снимает, если есть: одно нажатие включает, следующее выключает.', 'classList dot toggle adds the class if it’s missing and takes it off if it’s there: one tap switches on, the next switches off.')
C.e1.say[k:'own'] → L3("Mana sizning tugmangiz: kod bir marta bajarildi, funksiya esa har bosishda ishlayapti.", 'А вот твоя кнопка: код выполнился один раз, а функция срабатывает при каждом нажатии.', 'And here’s your button: the code ran once, and the function works on every tap.')
C.e1.say[k:'ownKodi'] → L3("Mana mening tugmam: har bosishda oltin rangga kiradi va yana oddiy bo'ladi.", 'А вот моя кнопка: с каждым нажатием становится золотой и снова обычной.', 'And here’s my button: with each tap it turns gold and back to plain.')
C.e1.say[k:null] → L3("Endi sahifa bosishga javob beradi. Agar o'yinchi o'z ismini yozmoqchi bo'lsa-chi? U nima yozayotganini, harfma-harf, qanday bilamiz? Keyingi dars aynan shu haqida!",
 'Теперь страница отвечает на нажатия. А если игрок захочет написать своё имя? Как узнать, что он печатает, — буква за буквой? Об этом следующий урок!',
 'Now the page answers taps. But what if the player wants to type their name? How do we know what they’re typing, letter by letter? That’s what the next lesson is about!')
```
- В голосе моста нет `.value`, `input`, «поле», названия и номера урока.
- «Javob beradi» — отклик на мост Урока 26 («menyu … javob beradi»), единственное такое место.
- `UI.nextLesson` + `UI.next` — печатно.

## 4. Правки, которые меняют механику или данные (на подтверждение методисту)

**A. Статус после запуска — три вида** (раздел 2, п. 3):
- «Kod tugadi» — код закончился без ошибки;
- «Kod to'xtadi» — красное при запуске;
- к любому из них « · sahifa kutyapti», пока есть слушатель. Слушатели, добавленные до ошибки, остаются, как в Chrome.

**B. Метка у элемента** — тип события как в коде (`click`, `Click`, `onclick`), а не всегда `click`. В «Памяти» так же: `Click → hi`.

**C. S3:**
- подпись второй половины мини-консоли — из данных раунда: `UI.afterTaps` с `{t}` = «Boshlash» или «Kodi Run» для близнеца R1;
- `twin.why` у всех трёх близнецов.

**D. S5 R1:**
- значение обрезается и для запуска, не только для проверки;
- в `whole` — ещё обратная косая черта;
- `onPrefix` — только когда остаток после «on» (без учёта регистра) — известное событие;
- `case` — поле отличается регистром от любого известного события;
- новый `touchEvent` (`touchstart`, `touchend`, `touchmove`, `touchcancel`) перед `otherEvent`;
- `cyrEv` вместо `cyrSel`.
- `otherEvent`, `noEvent`, `onPrefix`, `case` ответ не называют.

**E. S5 R2:**
- `noFn` — только когда неизвестное имя совпадает со всем полем, иначе `other` (`start(x)`);
- `silent` — по консоли: «O'yin boshlandi!» от нажатий не появилось, потому что `function(){}` вызывается;
- своя цель раунда.

**F. S5 R3:**
- `whole6` — ещё точка в поле;
- `noMethod` — только TypeError «… is not a function»;
- прочие TypeError при нажатии (`replace`, `forEach`, `supports`) — `other`.

**G. S7:**
- `msgOk` один для R1 и R2 (текст выше);
- для строки 1 в R3 — свой `msgOkR3`;
- цели R2 и R3 добавлены.

**H. S8, порядок причин:**
1. empty → кириллица → имя → `noListen`;
2. `syntax8` → ошибки запуска (ReferenceError → `noFn8` / `name27` / before-init → `other`; TypeError → `strName` / `listenCase` / `notEl` / `constBox` / `other`);
3. `called8` — по трассе: вызов этой функции был при запуске;
4. ключи события (S5 R1);
5. `runNow8` → нажатия → скрытая серия.

Так «выполнилась сразу» и «красного нет» звучат только там, где это правда.

**I. S8, кириллица в кавычках** — только в аргументе `querySelector` (`cyrSel`), в событии (`cyrEv`) и в имени класса (`cyrCls`). Строки текста свободны: в RU ученик пишет «Очки: ».

**J. S8, новые и уточнённые ключи:**
- `nameBadFn` / `nameBusyFn` вместо текстов Урока 23 про «quti»;
- `notEl` — TypeError «X.addEventListener is not a function», `addEventListener` в верном регистре;
- `constBox` — «Assignment to constant variable», при запуске или при нажатии;
- `clickNull` — TypeError «… of null» при нажатии;
- `clickName` — только «is not defined»; у «Hisoblagich» — `clickNameCnt`;
- before-init при нажатии → `other`;
- `name27`, `syntax8`, `noFn8` — свои ключи, чтобы не перетереть ключи Урока 23.

**K. S8, точнее условия:**
- **`resetInside`:** в ¤3 есть `let <имя>` того же имени, что растёт (`<имя>++`, `+= 1`, `= <имя> + 1`). Иначе `table`.
- **`onOnly`:** текст нейтральный для обеих карточек.
- **`hidden`:** таблица нажатий показывает строки скрытой серии, текст на них ссылается.
- **`listenCase`:** сообщение TypeError содержит имя метода из ¤4.

**L. «Hisob»** — стрелки как в 25/03:
- регистрация слушателя — `button#start ← click: start`;
- со скобками — `start() → undefined`, затем `button#start ← click: undefined` и `JE_UI.noListener`.

**M. `OUT` и код по языку:**
- новые ключи (`OUT.started`, `OUT.hi`, `OUT.picked`, `OUT.scoreLabel`, `OUT.tapped`, состояния карточек);
- строки в коде — своего языка (RU `"Игра началась!"`, `"Привет!"`, `"Очки: "`), как 25/03 п. 7;
- RU-карточка «Лампочка»;
- если прогон покажет, что uz-голос читает «hi» плохо, имя функции в S3 — `salom` на всех языках.

**N. Таблицы и журнал без ✓** (правило курса): ячейки `UI.worked` / `UI.silentCell` («ishladi / jim»), пустой вызов — «—».

**O. `UI.next` без номера** — «Kiritish: .value va input hodisasi» / «Ввод: .value и событие input» / “Input: .value and the input event”.
- Так решено в 25/03 п. 6.2, так же я предложил для Урока 26 (`urok-26/02`, п. 5.2).
- Этот формат ещё ждёт подтверждения в `urok-26/03`. Если там вернут номер, здесь нужно «28-dars. …» / «Урок 28. …» / “Lesson 28. …”.
- META Урока 27 номер содержит в любом случае: «27-dars. Bosish: addEventListener».

**Проверить исполнителю по всему уроку:**
- «ya'ni» один раз — у «click, ya'ni bosish» (S1 `say[1]`);
- «javob» — только результат вызова (S3 `riddle`, S5 `called`, S8 `called8`, подсказки R2);
- «ro'yxat» — только NodeList (S6, S7 R3), classList — «to'plam»;
- аффикс не клеится к `addEventListener`, `click`, `classList`, `toggle`, `start`, `btn`, `count`, `style.css`: «click hodisasi», «start nomi», «btn qutisi», «toggle buyrug'i»;
- «xato» в речи нет, печатно — `OUT.redErr`;
- RU без рода ученика; род только у Коди («я спрашивал», «я поставил», «я уверен», «научился»);
- номер урока в речи не звучит («funksiyalar haqidagi darsdagidek»);
- ни одна третья ступень (`dblclick`, `card…zoom`, `lamp.classList.toggle("on")`, `cards[k]…`, образцы S8 другой карточки) не совпадает с ответом.

## 5. Сверка с подтверждением Урока 26

**Что сверено:** `docs/resheniya-js/urok-26/03-metodist-podtverzhdenie.md` прочитан целиком.
- шапка — порядок главенства;
- п. 1 — решения по правкам 5.1–5.7 и A–O, поправки к ответам и замечаниям;
- п. 3 — общие правила причин, «ранняя SyntaxError»;
- п. 4.1–4.5 — ключи, «ссылкой», что затрагивает Урок 27;
- п. 5 — движок: честная страница, DOMTokenList, DevTools, «Hisob», `runSet`;
- п. 6.2 — мост E2;
- п. 7 — проверки по уроку.

**Итог.** Расхождения есть по пяти местам:
- ключи Урока 24 (5.3);
- форма «Hisob» (5.4);
- разбор `\` в S5 R1 (5.6);
- ключи ссылкой в S7 и S8 (5.7);
- одна строка S4 под подачу Урока 26 (5.5).

Остальное сходится: мост и S1, META, формат `UI.next`, `style.css`, `toggle` как новое, честный DOMTokenList.

### 5.1. Мост E2 ↔ S1 (п. 6.2, п. 4.5 (5)) — сходится

Мост E2 в 26/03 п. 6.2 совпадает с моим `urok-26/02` буква в букву. Три правки п. 6.2 в моих текстах Урока 27 уже есть:

1. **S1 `say[0]` цитирует вопрос моста дословно:**
   - uz «Sahifa bosilishni qanday kutsin?»;
   - ru «как странице дождаться нажатия?»;
   - en “how can the page wait for a tap?”.
   Обещание «quloq solishga o'rgatamiz» / «научим страницу слушать» / “teach the page to listen” повторено там же.
2. **«Только по запуску» — по своему `UI.run`:**
   - uz «faqat «Ishga tushirish» bosilganda»;
   - ru «только когда нажат запуск» (как в RU-мосте);
   - en “only when Run was pressed”.
3. **S1 `say[1]` берёт глагол моста:**
   - uz «addEventListener tugmani hodisaga quloq solishga o'rgatadi»;
   - ru «учит кнопку слушать событие»;
   - en “teaches the button to listen for an event”.
   Печатное `JE_UI.noListener` — «tinglovchi yo'q» / «слушателя нет» / “no listener”, как в разделе 3.

Кнопки уровней из моста возвращает фраза S1 «Daraja tugmalariga ham navbat keladi». Сами кнопки появляются в S6.

Страница: Урок 26 кончается лавкой (E2), а Урок 27 начинается с меню. Мост сам говорит о меню и кнопке уровня, поэтому переход держится без новой фразы.

### 5.2. META и `UI.next` (п. 1, 5.2; п. 4.5) — сходится

- **META Урока 27:** «27-dars. Bosish: addEventListener» / «Урок 27. Клик: addEventListener» / “Lesson 27. Click: addEventListener” — совпадает с п. 4.5.
- **Формат `UI.next` без номера подтверждён** (п. 5.2). Правка O принята в моей редакции, условная оговорка снимается.

Было (правка O, последний пункт):
> Этот формат ещё ждёт подтверждения в `urok-26/03`. Если там вернут номер, здесь нужно «28-dars. …» / «Урок 28. …» / “Lesson 28. …”.

Стало:
> Формат подтверждён в `urok-26/03`, п. 5.2: META — с номером, `UI.next` — без номера.

### 5.3. Ключи Урока 24 вместо ключей моего `urok-26/02` (п. 1, поправки к разделу 1; п. 4.2–4.3)

26/03 не вводит `UI.nEls` и `OUT.lvl4` / `lvl5`: берутся ключи Урока 24. Урок 27 их переиспользует, поэтому меняю ссылки.

Было (раздел 3, блок UI):
```
UI.nextLesson, UI.expected, UI.got, UI.target, UI.mem, UI.conEmpty, UI.run, UI.finish, UI.twinNext, UI.unchecked, UI.nEls — как в Уроках 23–26.
OUT — меню Урока 23 (title, score, hint, lvl1–3, start) и OUT.lvl4 / lvl5 Урока 26 без изменений; новые:
```
Стало:
```
UI.nextLesson, UI.expected, UI.got, UI.target, UI.mem, UI.conEmpty, UI.run, UI.finish, UI.twinNext, UI.unchecked — как в Уроках 23–26; таблица прогонов — UI.runs Урока 24: L3('{n} ta element', '{n} элем.', '{n} items').
OUT — меню Урока 23 (title, score, hint, кнопки уровней, start) и OUT.level4 / level5 Урока 24 — L3('4-daraja', 'Уровень 4', 'Level 4') / L3('5-daraja', 'Уровень 5', 'Level 5') — без изменений; новые:
```

Было (S6, примечание под текстами):
> Таблица прогонов: `UI.nEls` «3 ta element» / «5 ta element», ячейки `UI.worked` / `UI.silentCell`.

Стало:
> Таблица прогонов: `UI.runs` Урока 24 («3 ta element» / «3 элем.» / “3 items”), ячейки `UI.worked` / `UI.silentCell`.

### 5.4. «Hisob» одной формой (п. 5.3, п. 5.9) — правка L, на подтверждение методисту

26/03 сводит все записи в страницу к одному шагу: `<ярлык до шага>.<что> ← <значение>`. Моя правка L писала слушателя иначе: `button#start ← click: start`. Привожу её к той же форме.

Было:
> **L. «Hisob»** — стрелки как в 25/03:
> - регистрация слушателя — `button#start ← click: start`;
> - со скобками — `start() → undefined`, затем `button#start ← click: undefined` и `JE_UI.noListener`.

Стало:
> **L. «Hisob»** — одна форма Урока 26 (26/03 п. 5.9):
> - регистрация слушателя — последний шаг `button#start.click ← start`;
> - со скобками — шаг вычисления `start() → undefined`, затем `button#start.click ← undefined` и печатно `JE_UI.noListener`;
> - записи внутри функции-слушателя — как в Уроках 25–26: `p#score.textContent ← "Ochko: 1"`, `button#start.class ← "active"`.

Мои тексты «Hisob» вслух не описывают, поэтому строки раздела 3 от правки L не зависят.

### 5.5. `style.css`, `toggle`, подача изменений (п. 4.5 (1)–(4), п. 5.7–5.8)

**Сходится:**
- `.active` — золотой фон и оранжевая рамка, правила с id у `#start` нет. Значит, «oltin / oddiy» в S4, S5 R3 и «Chiroq» правдивы.
- `.hidden` — `display: none`, элемент остаётся в Elements. Значит, состояния «yashirin / ko'rinadi» у «Maslahat» правдивы, и `toggle("hidden")` честно возвращает подсказку.
- `toggle` в Уроке 26 не звучит. В моих текстах S4 `steps[2]` вводит его как новое: «toggle — yoqib-o'chirgich…».
- Elements в DevTools рядом с «Konsol», `index.html` не меняется, `is-ch` на странице. Мои тексты не говорят о вкладке `index.html` и не противоречат этому.
- На телефоне вкладка переключается сама: смена `class` → Elements, вывод → Konsol. С этим согласованы ссылки в S3 `twinNo` («Bosishlar bo'limi va konsolga qarang») и S5 R3 («Bosishlar jadvaliga qarang»).

**Правка текста.** Урок 26 приучил видеть класс в Elements. В S4 на `toggle` стоит показать то же место:

Было:
```
C.s4.steps[2] → L3("toggle — yoqib-o'chirgich: class bo'lmasa — qo'shadi, bor bo'lsa — olib tashlaydi.", 'toggle — переключатель: класса нет — добавит, класс есть — снимет.', 'toggle is a switch: if the class isn’t there, it adds it; if it is, it takes it off.')
```
Стало:
```
C.s4.steps[2] → L3("toggle — yoqib-o'chirgich: class bo'lmasa — qo'shadi, bor bo'lsa — olib tashlaydi. Elements bo'limiga qarang: tugmada active paydo bo'ldi.", 'toggle — переключатель: класса нет — добавит, класс есть — снимет. Посмотри во вкладку Elements: у кнопки появился active.', 'toggle is a switch: if the class isn’t there, it adds it; if it is, it takes it off. Look at the Elements tab: the button now has active.')
```
Остановка `steps[2]` — после первого нажатия, когда класс правда появился. Фраза правдива.

**На подтверждение методисту (раскладка).** Под страницей теперь DevTools (Elements / Konsol), а черновик Урока 27 ставит туда же журнал «Bosishlar». На 360×640 это три полосы под страницей.
- Предлагаю «Bosishlar» третьей вкладкой DevTools, которая на время серии нажатий открывается сама.
- Мои тексты говорят «Bosishlar bo'limi» / «раздел «Нажатия»» / “the Clicks section” и подходят к любому варианту.

### 5.6. Движок (п. 3, п. 5.2) — правка D уточняется, на подтверждение методисту

**Сходится:**
- `classList` в 26/03 — честный DOMTokenList (`toggle`, `contains`, `replace`, `item`, `value`). На этом держится правка F: `replace("active")` даёт TypeError «2 arguments required», а не «is not a function», поэтому `noMethod` не звучит, звучит `other`.
- `askOnly` правдив: `contains` честно ничего не меняет.

**Уточняется.** По 26/03 п. 3 ранняя SyntaxError в поле (`active\` в S4 R1) уходит в `other`, а не в «лишнее в кавычках». Моя правка D добавляла `\` к `whole` S5 R1. Привожу к правилу Урока 26.

Было (правка D):
> - в `whole` — ещё обратная косая черта;

Стало:
> - ранняя SyntaxError в поле (например, `click\`) → `other`, сразу после `whole`, как `active\` в S4 R1 Урока 26 (26/03 п. 3). Так `noEvent` с «qizil xabar chiqmaydi» не звучит при красной строке;

Тексты `whole` и `noEvent` не меняются.

### 5.7. Ключи ссылкой (п. 4.4)

**(а) S7, третья ступень.** 26/03 берёт `hint3Line` / `hint3` из Урока 25.

Было:
```
C.s7.hint3Line, C.s7.hint3 — тексты Уроков 11 и 24.
```
Стало:
```
C.s7.hint3Line, C.s7.hint3 — ссылкой из Урока 25, дословно.
```

**(б) S8, совпадение имени с ключом Урока 24.**
- `hidden` в 26/03 взят ссылкой из Урока 24 с его текстом. У меня в S8 под тем же именем другой текст — про нажатия и последние строки таблицы.
- Переименовываю, чтобы не перетереть ключ Урока 24. Текст не меняется.

Было:
```
C.s8.msgs.hidden → L3("Yana bir necha marta bosib tekshirdik va natija boshqacha chiqdi. Jadvalning oxirgi qatorlariga qarang.", …)
```
Стало:
```
C.s8.msgs.hiddenTaps → L3("Yana bir necha marta bosib tekshirdik va natija boshqacha chiqdi. Jadvalning oxirgi qatorlariga qarang.", 'Мы нажали ещё несколько раз — и вышло не то. Посмотри на последние строки таблицы.', 'We tapped a few more times and got something else. Look at the last rows of the table.')
```
В правке K пункт «`hidden`: таблица нажатий показывает строки скрытой серии» читается как «`hiddenTaps`: …».

**(в) Остальные ключи ссылкой — сходится:**
- `cyrSel` — из Урока 23 дословно, в S8 только для кавычек `querySelector` (правка I);
- `cyrCls` — из Урока 26;
- `nameBad` / `nameBusy` Уроков 23–24 не переписаны: для имени функции введены новые `nameBadFn` / `nameBusyFn`;
- `name27`, `syntax8`, `noFn8` — свои ключи, `name` и `syntax` прошлых уроков не тронуты;
- `boxName` и `noQuote8` (Урок 25) в Уроке 27 не нужны: ReferenceError внутри функции-слушателя разбирают `clickName` / `clickNameCnt`, при запуске — `noFn8` / `name27`.

### 5.8. Проверки 26/03 п. 7 по моим текстам Урока 27 — сходится

- аффикса к `class` и коду нет: «class qo'shdi», «class bo'lmasa», «start nomi», «btn qutisi», «click hodisasi»;
- «не красит» в Уроке 27 не звучит;
- «birligi bilan» не звучит;
- RU без рода ученика; род только у Коди («я спрашивал», «я поставил», «я уверен», «научился»);
- «ya'ni» один раз на термин: в Уроке 26 — у classList, в Уроке 27 — у click (S1 `say[1]`);
- символов `+ = < > / { } ( ) ;` и квадратных скобок в звучащих ключах нет;
- тексты страниц — из `OUT` своего языка, кнопки уровней в RU — «Уровень N» по `OUT` Урока 24;
- слова «очков» в Уроке 27 нет.
