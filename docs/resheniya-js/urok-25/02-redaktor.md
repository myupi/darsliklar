Агент: редактор узбекского · Область: Урок 25 JS «Меняем текст на странице» (`lessons/javascript/14q1-dom-2.jsx`, n: 14, часть k: 1), этап «сценарий», шаг 2 «В0»
Запуск: 04.12.2026 · Версия: тексты к черновику методиста v1

**Файлы** (прочитаны, ничего не менял):
- `docs/resheniya-js/urok-25/01-metodist.md` — целиком: паспорт, дуга, S1–S8, E1, payload, движок, допущения, 11 вопросов;
- `docs/resheniya-js/urok-24/03-metodist-podtverzhdenie.md`, п. 4.3 — мост E2 Урока 24 дословно и `UI.next`;
- для сверки ключей, слов и зачинов — `urok-23/03` (п. 3, 4.1, 4.4 — по прошлому чтению), мои `urok-24/02` с разделом 5 и `urok-23/02`.

Языки: uz/ru/en · Итог: тексты готовы.
- Девять мест черновика оказались бы неправдой на части ввода, ломали бы русскую грамматику или ставили символы в голос (раздел 2, п. 2–10). В разделе 3 они заменены.
- Десять правок механики и данных (раздел 4, A–J) подтверждает методист.

**Охват:**
- экраны S1–S8, E1, а также `UI`, `JE_UI`, `OUT`;
- показы S2 и S5: все остановки и помощь 1-2-3;
- S3: реакции `no` трёх раундов, подписи мини-страниц, `why`, `twin.why`, `riddle`, подсказки;
- S4: причины R1 и R2;
- S6: ключи сборки по местам;
- S7: `fixNo`, «не та строка», `why`, подсказки трёх раундов;
- S8: все группы причин до и после запуска, чек-лист, карточки;
- E1: плашки, речь, мост.

**Не проверено:**
- как v4 turbo читает «textContent», «coinsEl», а также названия букв «c», «T», «s» внутри узбекской фразы. Это покажет только прогон с сервисом озвучки;
- вывод `tekshir.mjs`: исходника урока ещё нет, прогнать после сборки.

## 1. Ответы на вопросы методиста

**1. Термин `textContent`** — один раз, в S2 `steps[0]`: «textContent xususiyati bor, ya'ni element ichidagi matn». Дальше в речи — «element matni», «textContent».

**2. Чтение кода** — «coinsEl nuqta textContent», как «hero nuqta coins». В цикле — «items, kvadrat qavsda i, nuqta textContent».
- Аффикс к коду не клеим: не «textContent dan keyin», а «textContent nomidan keyin»; не «coinsEl ga», а «coinsEl qutisiga».

**3. Главное противопоставление** держится одной формулой во всём уроке:
- «Tenglik belgisi quti nomidan keyin kelsa — **quti almashadi**, sahifa o'zgarmaydi.»
- «Nuqta va textContent orqali — **element matni o'zgaradi**, sahifa ham o'zgaradi.»

Это продолжение пары Урока 21 «bitta xususiyatni o'zgartiramiz / butun obyektni almashtiramiz». RU — «меняется коробка / меняется текст элемента», EN — “the box changes / the element’s text changes”.

**4. «Файл не меняется»** — «index.html fayli o'zgarmaydi, brauzerdagi sahifa o'zgaradi». Именно «index.html fayli»: так на слух ясно, что речь о файле, а не о странице.

**5. Подпись столбца таблицы прогонов** — «Sahifada» / «На странице» / “On the page”. Подходит.

**6. Зачины.** Не повторяю обороты Уроков 13–24.
- Из Урока 24 заняты: «Savol ochiq qolgandi… Mana javob!», «Mantiqan shunday-ku!», «Fikrlashingiz ajoyib!», «Ishga tushiramiz, hammasi ayon bo'ladi!», «Taxminim puchga chiqdi!», «Qanchalik ishongandim-a…», «Qani, qo'lingizni sinab ko'ring!», «Do'kon sizga topshirildi», «Endi siz belgilaysiz!» и похвалы S2 / S6.
- Из Урока 23 заняты: «Kutilmagan natija!», «Fikrimiz bir joydan chiqdi!», «Dars boshida o'zimga juda ishongandim» и другие.
- Из Урока 22 заняты: «O'yinchilar shikoyat yozishyapti», «Ro'yxat sizniki, namuna yo'q!».

Новые:
- S1 `say` отвечает мосту 24/03 («Keyingi darsda sahifa biz xohlagan gapni ayta boshlaydi!») — **«So'zimning ustidan chiqaman: bugun sahifa biz xohlagan gapni aytadi!»**;
- S1 `riddle` — **«Bu yog'i oson!»** … **«Boshqacha bo'lishi mumkin emas!»**;
- S3 `no.kodi` — **«Bu mening javobim edi-ku!»**;
- S3 `riddle` — **«Sir shunda ekan!»**;
- S4 `say` — **«Endi qalam sizda!»**;
- S7 `say` — **«Sahifa uch joyda gapga kirmayapti»**;
- S8 `say` — **«Oxirgi vazifa — o'z kartochkangiz, namunasiz!»**;
- E1 `riddle` — **«Birinchi urinishim qanday tugaganini bilasiz:»**;
- мост кончается **«Buni keyingi darsda tekshiramiz!»**.

Похвалы:
- S3 — «Topqir javob / Xuddi shunday / Ana shu-da»;
- S7 — «Qoyilmaqom / Gap mana bunda / Joyida topdingiz».

**7. Подписи мини-страниц S3** (печатно):
- «Sahifada: «…»»;
- «Sahifa o'zgarmadi»;
- «Abzas bo'sh qoldi» / «Sarlavha bo'sh qoldi»;
- для R3 — «Sahifa o'zgarmadi, xabar yo'q» и «Konsolda: «Salom»».

RU — «На странице: «…»», «Страница не поменялась», «Абзац опустел», «Заголовок опустел», «Страница не поменялась, сообщений нет», «В консоли: «Салом»» (Salom в RU-уроке — как в `OUT`, вопрос 8).

**8. `OUT` и карточки:**
- «Bozor», «Sotildi», «Rekordlar», « ochko» — подходят;
- карточки «Uy hayvoni» / «Mashina» / «Qahramon» и подписи «Yoshi: » / «Tezlik: » / «Tangalar: » — подходят;
- RU «Питомец / Машина / Герой», «Возраст: / Скорость: / Монеты: », EN «Pet / Car / Hero», «Age: / Speed: / Coins: »;
- имена — из `OUT` Урока 22: Momiq / Пушок / Fluffy, Chaqmoq / Молния / Lightning;
- **русский хвост « очков» ломается на скрытом прогоне S6** `[7, 300, 42]`: «42 очков». Нужно другое число (правка A).

**9. Образы:**
- стадионное табло — «stadiondagi tablo: tabloning o'zi joyida qoladi, faqat undagi raqamlar o'zgaradi»;
- тетради класса — «butun sinf daftarlariga ism yozish: har biriga navbatma-navbat yoziladi, butun dastaga emas».

Оба подходят.

**10. Название Урока 26** (печатно) — uz «Elementning class va ko'rinishini o'zgartiramiz», ru «Меняем классы и вид», en «Changing classes and appearance».
- В uz «class» пишется как в курсе CSS и без аффикса.
- Более короткий вариант «Class va ko'rinishni o'zgartiramiz» хуже: имя из кода в начале с большой буквы выглядит чужим.

В голосе моста названия нет.

**11. Аффиксы:**
- подходят «coinsEl qutisidagi element», «sarlavhaning matni», «items ro'yxatidagi har bir narsa»;
- не пишем «textContent ga», «null da», «coins dan», «i ga». Нужно «hisoblagichga bir qo'shib», «null esa…».

## 2. Замечания к замыслу

1. **S1 отвечает мосту E2 Урока 24 по 24/03, п. 4.3**: обещано было, что «страница заговорит нашими словами». S1 `say` подхватывает это дословно по смыслу («So'zimning ustidan chiqaman: bugun sahifa biz xohlagan gapni aytadi!»).
2. **S6, скрытый прогон `[7, 300, 42]`.** В RU даёт «42 очков». Числа меняются на `[7, 300, 45]` (правка A); «7 очков», «300 очков», «45 очков» верны, uz «ochko» не меняется.
3. **S4 R2, ReferenceError → `noQuote` (Урок 21).** Неправда на опечатке в имени коробки (`coin`, `Coins`): там текст не «без кавычек», а коробки нет. Даю свои тексты: `boxTypo` для имени, близкого к `coins`, и общий `noQuote4`, правдивый на любом неизвестном имени (правка B).
4. **S8, ReferenceError «иначе → `noQuote`».** На `querySelector("#info")` без `document` в ¤1 сообщение «текст в кавычки» было бы неправдой. Неизвестное имя в ¤1 не внутри скобок → `name` (текст S8 Урока 23). В ¤2 / ¤3 — общий `noQuote8` (правка C).
5. **S8 `boxName`** («коробки с элементами названы во второй и третьей строке») неправда на `Pet.name`: это опечатка в имени объекта, а не коробки с элементом. Даю общий текст (правка D).
6. **S8 TypeError «is not a function» в ¤1 → `qsCase`** («у document нет такой команды») неправда на `console.querySelector(…)`. Делю, как в Уроках 23–24: вызов ровно `document.<имя>(…)` → `qsCase`, иначе → `notDoc` (правка E).
7. **`[object HTMLParagraphElement]` и `[object Object]` в голосе** — это символы. В `elInText` и `wholeObj` речь описывает словами («sahifada elementning g'alati nomi ko'rindi», «sahifada object Object degan yozuv chiqdi»), скобки остаются только на странице.
8. **S4 R1 `wrongProp` используется и в S8**, а в черновике текст говорит «текст заголовка». В S8 меняют и абзац, поэтому текст общий: «Matn o'zgarmadi…».
9. **S4 R2 `selfRef`** («старый текст приклеился к новому») неправда на `coinsEl.textContent` целиком: нового там нет. Даю «В надписи есть и старый текст абзаца» — правда на любом вводе с `coinsEl.textContent`.
10. **S3, близнецы.** Реакции основного раунда к близнецу не подходят: варианты у близнецов на других местах. Как в Уроке 23: `C.s3.twinNo`, затем `twin.why` (правка F).
11. **`name` в S8.** В настоящем Chrome `name` — это `window.name` (пустая строка), ошибки не будет, заголовок опустеет → `valTitle`. Движок по черновику даст ReferenceError → `noObj`. Оба текста правдивы для своего пути. Решить, повторяет ли движок `window.name` (правка G); тексты от этого не зависят.
12. **RU без рода ученика** проверен во всех строках. Род есть только у Коди («я положил», «я был уверен»). RU `C.s8.ok` и `own` без «сделал / собрал».
13. **Ввод ученика не звучит.** Имена, тексты, числа и селекторы в речи — только из кода экранов и `OUT`. В причинах S4 R2 и S8 нет ни слова ученика, `sayHide` не нужен.
14. **Риски длины на 360×640:**
    - подписи мини-страниц S3 на uz длиннее ru — «Sahifa o'zgarmadi, xabar yo'q» в две строки;
    - `C.s4.rounds[1].goal` и `C.s8.checklist[1]` — две строки;
    - плашка E1 `write` — две строки.
15. **Новые слова** — draft, нужна проверка узбекским методистом курса: element matni, quti almashadi, index.html fayli, gapga kirmayapti, tablo, chiziqcha (прочерк), yozuv (надпись), g'alati nomi.

## 3. Тексты

Узбекский идёт первым, затем RU на «ты» без рода ученика, затем EN на “you”. Каждый ключ дан один раз, окончательно.

### UI, JE_UI, OUT
```
UI.next → L3("Elementning class va ko'rinishini o'zgartiramiz", 'Меняем классы и вид', 'Changing classes and appearance')
UI.colPage → L3('Sahifada', 'На странице', 'On the page')     // столбец таблицы прогонов
UI.expected, UI.nextLesson, UI.unchecked, UI.twinNext, UI.mem, UI.memEmpty, UI.conEmpty, UI.got, UI.finish, UI.run, UI.err, UI.target — как в Уроках 11 и 23.
JE_UI.elType, JE_UI.nullType («hech narsa»), JE_UI.listType, JE_UI.len — как в Уроках 23–24; строка в коробке — подпись типа строки Урока 3.
OUT.redErr → L3('Qizil xato', 'Красная ошибка', 'A red error')

// мини-страницы S3 (печатно)
OUT.pageSays → L3('Sahifada: «{t}»', 'На странице: «{t}»', 'On the page: “{t}”')     // {t} — текст из OUT экрана
OUT.pageSame → L3("Sahifa o'zgarmadi", 'Страница не поменялась', 'The page didn’t change')
OUT.pEmpty → L3("Abzas bo'sh qoldi", 'Абзац опустел', 'The paragraph went blank')
OUT.hEmpty → L3("Sarlavha bo'sh qoldi", 'Заголовок опустел', 'The heading went blank')
OUT.pageSameQuiet → L3("Sahifa o'zgarmadi, xabar yo'q", 'Страница не поменялась, сообщений нет', 'The page didn’t change, no messages')
OUT.conSays → L3('Konsolda: «{t}»', 'В консоли: «{t}»', 'In the console: “{t}”')

// лавка — OUT Урока 24 без изменений; новые строки
OUT.bazaar → L3('Bozor', 'Базар', 'Bazaar')
OUT.coinsLabel → L3('Tangalar: ', 'Монеты: ', 'Coins: ')
OUT.sold → L3('Sotildi', 'Продано', 'Sold')
OUT.hello → L3('Salom', 'Привет', 'Hello')     // S3 R3
OUT.records → L3('Rekordlar', 'Рекорды', 'Records')
OUT.points → L3(' ochko', ' очков', ' points')
OUT.dash → '—'

// карточки S8
C.s8.cards → [L3('Uy hayvoni', 'Питомец', 'Pet'), L3('Mashina', 'Машина', 'Car'), L3('Qahramon', 'Герой', 'Hero')]
OUT.ageLabel / speedLabel / coinsLabel → L3('Yoshi: ', 'Возраст: ', 'Age: ') · L3('Tezlik: ', 'Скорость: ', 'Speed: ') · OUT.coinsLabel
OUT.petName / carName / heroName → L3('Momiq', 'Пушок', 'Fluffy') · L3('Chaqmoq', 'Молния', 'Lightning') · 'Kodi' (RU 'Коди')
```

### S1 — HOOK «Монеты не меняются»
```
C.s1.eyebrow → L3("Tangalar o'zgarmayapti", 'Монеты не меняются', 'The coins won’t change')
C.s1.ask → L3("Kodni ishga tushiring", 'Запусти код', 'Run the code')
C.s1.askDone → L3('Topishmoq: coinsEl = "Tangalar: 60" sahifadagi matnni o\'zgartiradimi?', 'Загадка: coinsEl = "Монеты: 60" поменяет текст на странице?', 'Riddle: will coinsEl = "Coins: 60" change the text on the page?')
C.s1.say → L3("So'zimning ustidan chiqaman: bugun sahifa biz xohlagan gapni aytadi! Qahramon qalqonni sotdi, tangalar oltmishta bo'ldi, do'kon esa hamon ellik deb yozib turibdi. Oldin tangalar abzasini topamiz. Ishga tushiring!",
 'Держу слово: сегодня страница заговорит нашими словами! Герой продал щит, монет стало шестьдесят, а лавка всё пишет пятьдесят. Сначала найдём абзац с монетами. Запускай!',
 'I keep my word: today the page will say what we want! The hero sold the shield and now has sixty coins, but the shop still says fifty. First let’s find the coins paragraph. Run it!')
C.s1.two → L3("Abzas ko'k ramkada, xotirada esa coinsEl qutisi.", 'Абзац в синей рамке, а в «Памяти» — коробка coinsEl.', 'The paragraph is in a blue frame, and Memory has the coinsEl box.')
C.s1.riddle → L3("Bu yog'i oson! Quti — bu abzasning o'zi. Unga yangi matn solaman: coinsEl, tenglik belgisi, qo'shtirnoqda Tangalar oltmish. Sahifada darhol oltmish bo'ladi. Boshqacha bo'lishi mumkin emas!",
 'Дальше просто! Коробка — это и есть абзац. Положу в неё новый текст: coinsEl, знак равно, в кавычках «Монеты шестьдесят». И на странице сразу станет шестьдесят. По-другому и быть не может!',
 'The rest is easy! The box is the paragraph itself. I’ll put new text in it: coinsEl, an equals sign, and in quotes, Coins sixty. And the page will say sixty right away. It can’t be any other way!')
```

### S2 — показ «Текст внутри элемента»
```
C.s2.eyebrow → L3("Element ichidagi matn", 'Текст внутри элемента', 'The text inside an element')
C.s2.ask → L3("Kuzatib turing: abzasda nima o'zgaradi, qutida va index.html faylida-chi?", 'Следи: что меняется в абзаце, а что — в коробке и в index.html?', 'Keep watching: what changes in the paragraph, and what about the box and index.html?')
C.s2.askDone → L3('coinsEl.textContent — o\'qish; coinsEl.textContent = "…" — yozish', 'coinsEl.textContent — прочитать; coinsEl.textContent = "…" — записать', 'coinsEl.textContent: read; coinsEl.textContent = "…": write')
C.s2.say → L3("Elementdan matn qanday olinishini va unga yangisi qanday solinishini ko'ramiz. Sahifaga, xotiraga va index.html fayliga qarab turing.", 'Посмотрим, как достают текст из элемента и как кладут новый. Следи за страницей, «Памятью» и index.html.', 'Let’s see how to take the text out of an element and how to put new text in. Watch the page, Memory and index.html.')
C.s2.steps[0] → L3("Har bir elementda textContent xususiyati bor, ya'ni element ichidagi matn. Uni obyekt xususiyatidek olamiz: coinsEl nuqta textContent. Konsol abzas matnini ko'rsatdi.",
 'У каждого элемента есть свойство textContent — то есть текст внутри элемента. Достают его как свойство объекта: coinsEl точка textContent. Консоль показала текст абзаца.',
 'Every element has a textContent property: the text inside the element. You get it like an object’s property: coinsEl dot textContent. The console showed the paragraph’s text.')
C.s2.steps[1] → L3("textContent nomidan keyin tenglik belgisi va yangi matn qo'ysak, sahifadagi abzas yangi gapni aytadi. coinsEl qutisi o'sha-o'sha: element matni o'zgardi, xolos.",
 'Если после textContent поставить знак равно и новый текст, абзац на странице заговорит по-новому. Коробка coinsEl та же самая: поменялся только текст элемента.',
 'If you put an equals sign and new text after textContent, the paragraph on the page says something new. The coinsEl box is the same as before: only the element’s text changed.')
C.s2.steps[2] → L3("index.html fayliga qarang: u yerda hamon ellik. JavaScript brauzerdagi sahifani o'zgartiradi, faylga esa tegmaydi. Har bir ishga tushirish fayldan boshlanadi.",
 'Посмотри на index.html: там по-прежнему пятьдесят. JavaScript меняет страницу в браузере, а файл не трогает. Каждый запуск начинается с файла.',
 'Look at index.html: it still says fifty. JavaScript changes the page in the browser but doesn’t touch the file. Every run starts from the file.')
C.s2.steps[3] → L3("Matnni quti bilan qo'shsa bo'ladi: qutidagi son o'zgarsa, yozuv ham o'zgaradi.",
 'Текст можно склеить с коробкой: поменяется число в коробке — поменяется и надпись.',
 'You can glue text to a box: when the number in the box changes, the label changes too.')
C.s2.help[0] → L3("Tangalar abzasiga qarang: unda nima bor edi, nima bo'ldi? Xotiradagi quti o'zgardimi?", 'Смотри на абзац с монетами: что в нём было и что стало? Поменялась ли коробка в «Памяти»?', 'Look at the coins paragraph: what did it say, and what does it say now? Did the box in Memory change?')
C.s2.help[1] → L3("textContent — element ichidagi matn. O'qish: element, nuqta, textContent. O'zgartirish: xuddi shunday, keyin tenglik belgisi va yangi matn.", 'textContent — текст внутри элемента. Читаем: элемент, точка, textContent. Меняем: то же, знак равно, новый текст.', 'textContent is the text inside an element. To read it: the element, a dot, textContent. To change it: the same, then an equals sign and the new text.')
C.s2.help[2] → L3("Hayotda ham shunday: stadiondagi tablo. Tabloning o'zi joyida qoladi, faqat undagi raqamlar o'zgaradi.", 'В жизни так же: табло на стадионе. Само табло не меняют, меняют только цифры на нём.', 'Same in life: a stadium scoreboard. The board itself stays put; only the numbers on it change.')
```

### S3 — «Что станет со страницей?»
```
C.s3.eyebrow → L3("Sahifa nima bo'ladi?", 'Что станет со страницей?', 'What happens to the page?')
C.s3.ask → L3("Sahifada nima bo'lishini tanlang", 'Выбери, что будет на странице', 'Pick what will happen on the page')
C.s3.say → L3("Navbat sizda, taxmin qiling! Birinchi kod — mening topishmog'im.", 'Угадывай ты! Первый код — моя загадка.', 'Your guess now! The first code is my riddle.')
C.s3.right → [L3('Topqir javob!', 'Находчивый ответ!', 'Clever answer!'), L3('Xuddi shunday!', 'Именно так!', 'Exactly so!'), L3('Ana shu-da!', 'Вот оно!', 'That’s it!')]
C.s3.twinNo → L3("Qarang, sahifada nima bo'ldi.", 'Смотри, что стало со страницей.', 'Look at what happened to the page.')     // правка F

// R1 — разгадка: coinsEl = "Tangalar: 60"
C.s3.rounds[0].no.kodi → L3("Bu mening javobim edi-ku! Lekin tenglik belgisi quti nomidan keyin darhol kelsa, qutiga element o'rniga yangi matn tushadi. Sahifadagi abzas buni sezmadi ham.", 'Это же мой ответ! Но знак равно сразу после имени коробки положил в неё новый текст вместо элемента. Абзац на странице этого даже не заметил.', 'That was my answer! But an equals sign right after the box’s name put new text in the box instead of the element. The paragraph on the page didn’t even notice.')
C.s3.rounds[0].no.err → L3("Qutiga yangi qiymat solsa bo'ladi, qizil xabar yo'q. Faqat endi unda element emas, matn turibdi.", 'Положить в коробку новое значение можно, красного нет. Просто в ней теперь текст, а не элемент.', 'You can put a new value in a box, so there’s no red message. It just holds text now, not the element.')
C.s3.rounds[0].no.empty → L3("Abzasga hech kim tegmadi: unga bir so'z ham yozilmadi.", 'Абзац никто не трогал: в него не писали ни слова.', 'Nobody touched the paragraph: not a single word was written into it.')
C.s3.rounds[0].why → L3("Quti almashdi, sahifa emas. Element matni nuqta va textContent orqali o'zgaradi.", 'Поменялась коробка, а не страница. Текст элемента меняют через точку и textContent.', 'The box changed, not the page. You change an element’s text with a dot and textContent.')
C.s3.riddle → L3("Sir shunda ekan! Qutida abzasning o'zi emas, unga olib boradigan yorliq turgan edi. Tenglik belgisi yorliqni chiqarib tashladi va o'rniga matn qo'ydi, sahifa esa qanday bo'lsa, shundayligicha qoldi. Abzas matnini o'zgartirish uchun unga nuqta orqali yetib borish kerak: coinsEl nuqta textContent, tenglik belgisi, yangi matn.",
 'Вот в чём секрет! В коробке лежал не сам абзац, а ярлык, который ведёт к нему. Знак равно выбросил ярлык и положил вместо него текст, а страница осталась как была. Чтобы поменять текст абзаца, до него нужно дойти через точку: coinsEl точка textContent, знак равно, новый текст.',
 'So that’s the secret! The box didn’t hold the paragraph itself, but a label that leads to it. The equals sign threw the label away and put text in its place, and the page stayed just as it was. To change the paragraph’s text, you have to reach it through a dot: coinsEl dot textContent, an equals sign, the new text.')
C.s3.rounds[0].twin.why → L3("title qutisiga matn tushdi, sarlavha esa avvalgidek qoldi.", 'В коробку title лёг текст, а заголовок остался прежним.', 'Text went into the title box, and the heading stayed the same.')

// R2 — регистр: coinsEl.textcontent
C.s3.rounds[1].no.case → L3("c harfi kichik bo'lsa, bu boshqa nom. JavaScript elementda jimgina yangi xususiyat ochdi, sahifadagi matnga esa tegmadi.", 'С маленькой c это уже другое имя. JavaScript молча завёл у элемента новое свойство, а текст на странице не тронул.', 'With a small c, it’s a different name. JavaScript quietly made a new property on the element and left the text on the page alone.')
C.s3.rounds[1].no.err2 → L3("Qizil xabar yo'q: yangi xususiyat ochsa bo'ladi. Faqat sahifa uchun uning hech qanday ma'nosi yo'q.", 'Красного нет: новое свойство завести можно. Просто для страницы оно ничего не значит.', 'There’s no red message: you’re allowed to make a new property. It just means nothing to the page.')
C.s3.rounds[1].no.empty → = C.s3.rounds[0].no.empty
C.s3.rounds[1].why → L3("textContent harfma-harf yoziladi. Boshqa harflar bilan bu yangi xususiyat bo'ladi, sahifa uni ko'rmaydi.", 'textContent пишут буква в букву. С другими буквами — новое свойство, и страница его не видит.', 'textContent is written letter for letter. With other letters, it’s a new property, and the page doesn’t see it.')
C.s3.rounds[1].twin.why → L3("T harfi katta: bu boshqa nom, sarlavha o'zgarmadi.", 'Большая T — другое имя: заголовок не поменялся.', 'A capital T makes it a different name: the heading didn’t change.')

// R3 — null: querySelector("#msg")
C.s3.rounds[2].no.appear → L3("Sahifada id nomi msg bo'lgan element yo'q, JavaScript esa uni o'zi yaratmaydi: qidiruv null berdi.", 'На странице нет элемента с id msg, и JavaScript не создаёт его сам: поиск дал null.', 'There’s no element with the id msg on the page, and JavaScript doesn’t create it by itself: the search gave null.')
C.s3.rounds[2].no.silent → L3("Element topilganda jimgina o'tardi. Qutida esa null, undan matnni o'zgartirib bo'lmaydi: qizil xabar.", 'Тихо было бы, если бы элемент нашёлся. А в коробке null — у него текст не поменяешь: красное сообщение.', 'It would be quiet if the element had been found. But the box holds null, and you can’t change its text: a red message.')
C.s3.rounds[2].no.con → L3("Bu matn konsolga chiqmaydi: uni faqat console.log chiqaradi, bu yerda esa u yo'q.", 'Этот текст в консоль не попадёт: туда пишет только console.log, а его здесь нет.', 'That text won’t appear in the console: only console.log writes there, and it isn’t here.')
C.s3.rounds[2].why → L3("Qidiruv hech narsa topmadi, qutida null. null esa hech narsa emas: unda matn ham, xususiyat ham yo'q. Shuning uchun qizil xabar.", 'Поиск ничего не нашёл, в коробке null. А null — это ничего: у него нет ни текста, ни свойств. Поэтому красное сообщение.', 'The search found nothing, so the box holds null. And null is nothing: it has no text and no properties. That’s why there’s a red message.')
C.s3.rounds[2].twin.why → L3("Nuqta class qidiradi, coins esa id nomi. Qutida null, shuning uchun qizil xabar.", 'Точка ищет класс, а coins — это id. В коробке null — красное сообщение.', 'A dot looks for a class, but coins is an id. The box holds null, so there’s a red message.')

C.s3.hints[0] → L3("Qidiruvdan keyin qutida nima turibdi? Element matni nima orqali o'zgaradi?", 'Что лежит в коробке после поиска? Через что меняют текст элемента?', 'What’s in the box after the search? What do you use to change an element’s text?')
C.s3.hints[1] → L3("Quti nomidan keyingi tenglik belgisi qutini almashtiradi. Nuqta va textContent orqali element matni o'zgaradi. Qutida null bo'lsa, qizil xabar chiqadi.", 'Знак равно после имени коробки меняет коробку. Через точку и textContent — текст элемента. В коробке null — красное сообщение.', 'An equals sign after a box’s name replaces the box. A dot and textContent change the element’s text. If the box holds null, you get a red message.')
C.s3.hint3 → L3("Qutida nima turganiga qarang va ikkinchi qatorni harfma-harf o'qing.", 'Посмотри, что лежит в коробке, и прочитай вторую строку буква за буквой.', 'Look at what’s in the box, and read the second line letter by letter.')
C.s3.ok → L3("Endi qachon sahifa o'zgarishini, qachon faqat quti almashishini oldindan bilasiz.", 'Теперь ты заранее знаешь, когда меняется страница, а когда только коробка.', 'Now you know in advance when the page changes and when only the box does.')
```

### S4 — «Новая вывеска и монеты»
```
C.s4.eyebrow → L3("Yangi peshlavha va tangalar", 'Новая вывеска и монеты', 'A new sign and coins')
C.s4.say → L3("Endi qalam sizda! Do'kon bozorga ko'chyapti, qahramonning tangalari ham ko'paydi. Sahifa buni ko'rsatsin.", 'Теперь перо у тебя! Лавка переезжает на базар, и монет у героя стало больше. Пусть страница это покажет.', 'Now the pen is yours! The shop is moving to the bazaar, and the hero has more coins. Let the page show it.')
C.s4.msgs.cyr → CYR_JS
C.s4.msgs.other → L3("Sahifada boshqa natija. «Kerak» kartochkasiga qarang.", 'На странице не то. Посмотри на карточку «Нужно».', 'The page shows something else. Check the Goal card.')

// R1 — имя свойства
C.s4.rounds[0].ph → L3('xususiyat', 'свойство', 'property')
C.s4.rounds[0].ask → L3("Sarlavha matnini o'zgartiring", 'Поменяй текст заголовка', 'Change the heading’s text')
C.s4.rounds[0].goal → L3("Kerak: sarlavhada «Bozor»", 'Нужно: в заголовке «Базар»', 'Goal: “Bazaar” in the heading')
C.s4.rounds[0].msgs.empty → L3("Bo'sh joyga xususiyat nomini yozing.", 'Впиши имя свойства в пропуск.', 'Type a property name into the gap.')
C.s4.rounds[0].msgs.whole4 → L3("Qator allaqachon bor. Faqat xususiyat nomini yozing.", 'Строка уже есть. Впиши только имя свойства.', 'The line is already there. Type only the property name.')
C.s4.rounds[0].msgs.outer → L3("Bu xususiyat sarlavhadagi matnni emas, butun sarlavhani almashtiradi. Element ichidagi matn — textContent.", 'Это свойство заменит весь заголовок, а не только текст в нём. Текст внутри элемента — textContent.', 'That property would replace the whole heading, not just its text. The text inside an element is textContent.')
C.s4.rounds[0].msgs.caseProp1 → L3("Katta va kichik harflar boshqa: JavaScript jimgina yangi xususiyat ochdi, sarlavha matniga tegmadi. Harfma-harf yozing: textContent.", 'Большие и маленькие буквы не те: JavaScript молча завёл новое свойство, а текст заголовка не тронул. Пиши буква в букву: textContent.', 'The capital and small letters are off: JavaScript quietly made a new property and left the heading’s text alone. Write it letter for letter: textContent.')
C.s4.rounds[0].msgs.syntax1 → L3("JavaScript qatorni tushunmadi. Bo'sh joyga bitta xususiyat nomi yoziladi: bo'sh joysiz va qavslarsiz.", 'JavaScript не понял строку. В пропуск — одно имя свойства, без пробелов и скобок.', 'JavaScript didn’t understand the line. The gap takes one property name, with no spaces or brackets.')
C.s4.rounds[0].msgs.wrongProp → L3("Matn o'zgarmadi: bu xususiyat element ichidagi matnga javob bermaydi. Element ichidagi matn — textContent.", 'Текст не поменялся: это свойство не отвечает за текст внутри элемента. Текст внутри элемента — textContent.', 'The text didn’t change: that property isn’t in charge of the text inside the element. The text inside an element is textContent.')     // общий, его берёт и S8
C.s4.rounds[0].hints[0] → L3("«Element ichidagi matn» xususiyati qanday ataladi?", 'Как называется свойство «текст внутри элемента»?', 'What’s the property for “the text inside an element” called?')
C.s4.rounds[0].hints[1] → L3("Ko'rsatuvdagidek: element, nuqta, textContent.", 'Как в показе: элемент, точка, textContent.', 'Just like in the demo: the element, a dot, textContent.')
C.s4.rounds[0].hints[2] → L3("Namunaga qarang: boshqa element.", 'Посмотри на образец: другой элемент.', 'Look at the example: a different element.')
C.s4.rounds[0].example → 'sign.textContent'
C.s4.rounds[0].right → L3("Peshlavha almashdi!", 'Вывеска поменялась!', 'The sign changed!')

// R2 — значение из коробки
C.s4.rounds[1].say → L3("Endi tangalar. Sonni coins qutisidan oling: yozuv u bilan birga o'zgarsin.", 'А теперь монеты. Число возьми из коробки coins — пусть надпись меняется вместе с ним.', 'Now the coins. Take the number from the coins box, so the label changes along with it.')
C.s4.rounds[1].ph → L3('qiymat', 'значение', 'value')
C.s4.rounds[1].ask → L3("Tangalarni qutidan ko'rsating", 'Покажи монеты из коробки', 'Show the coins from the box')
C.s4.rounds[1].goal → L3("Kerak: «Tangalar: 75», son coins bilan birga o'zgarsin", 'Нужно: «Монеты: 75» — и число меняется вместе с coins', 'Goal: “Coins: 75”, and the number changes along with coins')
C.s4.rounds[1].msgs.empty → L3("Bo'sh joyga qiymat yozing.", 'Впиши значение в пропуск.', 'Type a value into the gap.')
C.s4.rounds[1].msgs.whole5 → L3("Qator allaqachon bor. Faqat tenglik belgisidan keyin turadigan narsani yozing.", 'Строка уже есть. Впиши только то, что встанет после знака равно.', 'The line is already there. Type only what goes after the equals sign.')
C.s4.rounds[1].msgs.literal4 → L3("Bu qo'lda yozilgan matn: tangalar o'zgarsa ham, yozuv o'zgarmaydi. Yozuvni coins qutisi bilan qo'shing.", 'Это текст, написанный руками: монеты поменяются, а надпись нет. Склей надпись с коробкой coins.', 'That’s text typed by hand: the coins can change, but the label won’t. Glue the label to the coins box.')
C.s4.rounds[1].msgs.byHand → L3("Son qo'lda yozilgan: qutidagi son o'zgarsa ham, sahifada shu son qoladi. Sonni coins qutisidan oling.", 'Число вписано руками: даже если в коробке будет другое, на странице останется это. Возьми число из коробки coins.', 'The number is typed by hand: even if the box holds a different one, the page keeps this one. Take the number from the coins box.')
C.s4.rounds[1].msgs.inQuotes → L3("coins qo'shtirnoq ichida turibdi: bu shunchaki harflar. Qutini qo'shtirnoqsiz yozing: qo'shtirnoqdagi yozuv, plyus, coins.", 'coins стоит внутри кавычек — это просто буквы. Коробку пишут без кавычек: надпись в кавычках, плюс, coins.', 'coins is inside the quotes, so it’s just letters. Write the box without quotes: the label in quotes, plus, coins.')
C.s4.rounds[1].msgs.noLabel → L3("Sahifada faqat son. Qo'shtirnoqdagi yozuv va coins oldidan plyus kerak.", 'На странице только число. Нужна надпись в кавычках и плюс перед coins.', 'The page shows only the number. You need the label in quotes and a plus before coins.')
C.s4.rounds[1].msgs.elInText → L3("Matnga elementning o'zi tushdi: sahifada uning g'alati nomi ko'rindi. Yozuv va son kerak.", 'В текст попал сам элемент: на странице видно его странное имя. Нужны надпись и число.', 'The element itself went into the text, so its odd name shows on the page. You need the label and the number.')
C.s4.rounds[1].msgs.selfRef → L3("Yozuvda abzasning eski matni ham bor. Kerak: qo'shtirnoqdagi yozuv va qutidagi son.", 'В надписи есть и старый текст абзаца. Нужны надпись в кавычках и число из коробки.', 'The label also contains the paragraph’s old text. You need the label in quotes and the number from the box.')
C.s4.rounds[1].msgs.syntax2 → L3("JavaScript yozuvni tushunmadi. Qo'shtirnoqdagi yozuv, keyin plyus, keyin coins.", 'JavaScript не понял запись. Надпись в кавычках, потом плюс, потом coins.', 'JavaScript didn’t understand it. The label in quotes, then a plus, then coins.')
C.s4.rounds[1].msgs.boxTypo → L3("Bunday quti yo'q. Son coins qutisida turibdi: nomini harfma-harf tekshiring.", 'Такой коробки нет. Число лежит в коробке coins — проверь имя буква за буквой.', 'There’s no such box. The number is in the coins box: check the name letter by letter.')     // правка B: имя, близкое к coins
C.s4.rounds[1].msgs.noQuote4 → L3("Bunday quti yo'q. Agar bu matn bo'lsa, uni qo'shtirnoqqa oling. Son esa coins qutisida.", 'Такой коробки нет. Если это текст, возьми его в кавычки. А число — в коробке coins.', 'There’s no such box. If it’s text, put it in quotes. The number is in the coins box.')     // правка B: иное неизвестное имя
C.s4.rounds[1].msgs.format → L3("Yozuv ham, son ham joyida, bo'sh joylari esa boshqacha. «Kerak» bilan solishtiring.", 'Надпись и число на месте, но пробелы не те. Сравни с «Нужно».', 'The label and the number are there, but the spaces are off. Compare with the Goal.')
C.s4.rounds[1].msgs.order → L3("Son va yozuv joy almashgan. Oldin yozuv, keyin son.", 'Число и надпись поменялись местами. Сначала надпись, потом число.', 'The number and the label swapped places. The label first, then the number.')
C.s4.rounds[1].msgs.hidden → L3("Boshqa tangalar soni bilan tekshirdik: natija boshqacha chiqdi. Jadvalga qarang.", 'Мы проверили с другим числом монет — вышло не то. Посмотри на таблицу.', 'We tried a different number of coins, and the result was off. Look at the table.')
C.s4.rounds[1].hints[0] → L3("Yozuv nimadan iborat? Sonni qayerdan olasiz?", 'Из чего состоит надпись? Откуда взять число?', 'What is the label made of? Where do you get the number from?')
C.s4.rounds[1].hints[1] → L3("Qo'shtirnoqdagi yozuv, keyin plyus, keyin qo'shtirnoqsiz coins qutisi.", 'Надпись в кавычках, потом плюс, потом коробка coins без кавычек.', 'The label in quotes, then a plus, then the coins box without quotes.')
C.s4.rounds[1].hints[2] → L3("Namunaga qarang: boshqa yozuv va boshqa quti.", 'Посмотри на образец: другая надпись и другая коробка.', 'Look at the example: a different label and a different box.')
C.s4.rounds[1].example → '"Jonlar: " + lives'
C.s4.ok → L3("Yozuv jonli: tangalar o'zgarsa, u ham o'zgaradi.", 'Надпись живая: поменяются монеты — поменяется и она.', 'The label is alive: when the coins change, so does it.')
```
В `example` подпись «Jonlar: » — из `OUT` своего языка: RU «Жизни: », EN «Lives: ».

### S5 — показ «Каждому — свой текст»
```
C.s5.eyebrow → L3("Har biriga o'z matni", 'Каждому — свой текст', 'Its own text for each')
C.s5.ask → L3("Kuzatib turing: qaysi ramka yonadi va unda nima o'zgaradi?", 'Следи: какая рамка горит и что в ней меняется?', 'Keep watching: which frame lights up, and what changes in it?')
C.s5.askDone → L3("items.textContent — sahifa sezmaydi; items[i].textContent siklda — har biriga", 'items.textContent — страница не заметит; items[i].textContent в цикле — каждому', 'items.textContent: the page won’t notice; items[i].textContent in a loop: each one')
C.s5.say → L3("Hamma narsalarning matnini o'zgartirsak-chi? Oldin hammasiga birdaniga yozib ko'raman.", 'А если поменять текст у всех вещей? Сначала попробую всем сразу.', 'What if we change the text of all the things? First I’ll try all at once.')
C.s5.steps[0] → L3("Hech narsa o'zgarmadi, qizil xabar ham yo'q. Ro'yxat element emas: uning sahifada o'z matni yo'q. JavaScript ro'yxatda jimgina yangi xususiyat ochdi, narsalarga esa tegmadi.",
 'Ничего не поменялось, и красного нет. Список — не элемент: своего текста на странице у него нет. JavaScript молча завёл у списка новое свойство, а вещи не тронул.',
 'Nothing changed, and there’s no red message. A list isn’t an element: it has no text of its own on the page. JavaScript quietly made a new property on the list and left the things alone.')
C.s5.steps[1] → L3("Siklda esa har aylanishda items, kvadrat qavsda i — bitta narsa. O'ng tomonda uning eski matnini o'qiymiz va oldiga raqam qo'shamiz, chap tomonda esa chiqqanini solamiz.",
 'А в цикле на каждом круге items с индексом i — одна вещь. Справа читаем её старый текст и приклеиваем спереди номер, слева кладём то, что вышло.',
 'But in a loop, each round items at index i is one thing. On the right we read its old text and stick a number in front; on the left we put in what came out.')
C.s5.steps[2] → L3("Uch aylanish, uchta yangi matn. Har bir elementga o'z matni, navbatma-navbat.",
 'Три круга — три новых текста. Каждому элементу свой, по очереди.',
 'Three rounds, three new texts. Each element gets its own, one by one.')
C.s5.help[0] → L3("Har aylanishda qaysi ramka yonishiga va unda nima o'zgarishiga qarang.", 'Смотри, какая рамка горит на каждом круге и что меняется в ней.', 'Watch which frame lights up each round and what changes in it.')
C.s5.help[1] → L3("Matn elementda bo'ladi, ro'yxatda emas. Siklda items, kvadrat qavsda i — shu aylanishdagi element: tenglik belgisidan o'ngda uning matni o'qiladi, chapda yoziladi.", 'Текст есть у элемента, а не у списка. В цикле items[i] — элемент этого круга: справа от знака равно его текст читаем, слева — записываем.', 'Text belongs to an element, not to a list. In a loop, items at index i is this round’s element: right of the equals sign we read its text, left of it we write it.')
C.s5.help[2] → L3("Hayotda ham shunday: butun sinf daftarlariga ism yozish. Har biriga navbatma-navbat yoziladi, butun dastaga emas.", 'В жизни так же: подписать тетради всего класса. Пишут на каждой по очереди, а не на стопке целиком.', 'Same in life: labelling the whole class’s notebooks. You write on each one in turn, not on the whole stack.')
```

### S6 — «Табло рекордов» (сборка)
```
C.s6.eyebrow → L3('Rekordlar tablosi', 'Табло рекордов', 'The high-score board')
C.s6.ask → L3("Tablo uchun qatorni yig'ing", 'Собери строку для табло', 'Build the line for the board')
C.s6.goal → L3("Kerak: «120 ochko», «95 ochko», «80 ochko», ochkolar qanday bo'lsa ham", 'Нужно: «120 очков», «95 очков», «80 очков» — при любых очках', 'Goal: “120 points”, “95 points”, “80 points”, whatever the scores')
C.s6.say → L3("Yangi tablo! Ochkolar massivda bor, tabloda esa faqat chiziqchalar. Har bir tablo qatoriga ochko yozadigan qatorni yig'ing.", 'Новое табло! Очки есть в массиве, а на табло одни прочерки. Собери строку, которая пишет очки в каждую строку табло.', 'A new board! The scores are in the array, but the board only shows dashes. Build the line that writes a score into each row of the board.')
C.s6.msgs.listWhole → L3("Bu butun ro'yxat: unga matn bersangiz, sahifa sezmaydi. Shu aylanishdagi element kerak.", 'Это весь список: ему текст не положишь, страница не заметит. Нужен элемент этого круга.', 'That’s the whole list: give it text and the page won’t notice. You need this round’s element.')
C.s6.msgs.cellWrite → L3("Ro'yxat katagiga yozish hech narsani o'zgartirmaydi. Element matni kerak: nuqta orqali.", 'Запись в ячейку списка ничего не меняет. Нужен текст элемента — через точку.', 'Writing into a list cell changes nothing. You need the element’s text, through a dot.')
C.s6.msgs.caseProp → L3("Harflar boshqa: bu yangi xususiyat bo'ladi, tablodagi matn esa o'zgarmaydi.", 'Буквы не те: это будет новое свойство, а текст на табло не поменяется.', 'The letters are off: that would be a new property, and the text on the board won’t change.')
C.s6.msgs.swap → L3("Chap tomonda o'zgartiriladigan narsa turadi: tablo qatorining matni.", 'Слева — то, что меняем: текст строки табло.', 'On the left goes what we change: the board row’s text.')
C.s6.msgs.p1 → L3("Bu aylanishda nimani o'zgartiramiz?", 'Что меняем на этом круге?', 'What do we change this round?')
C.s6.msgs.cmp → L3("Uchta tenglik belgisi faqat solishtiradi: matn o'zgarmaydi.", 'Три знака равно только сравнивают — текст не поменяется.', 'Three equals signs only compare: the text won’t change.')
C.s6.msgs.append → L3("Plyus teng eski matnga qo'shib yozadi, chiziqcha esa almashtirilishi kerak.", 'Плюс равно допишет к старому тексту, а прочерк нужно заменить.', 'Plus equals adds to the old text, but the dash needs replacing.')
C.s6.msgs.p2 → L3("Yangi matnni soladigan belgi kerak.", 'Нужен знак, который кладёт новый текст.', 'You need the sign that puts in new text.')
C.s6.msgs.wholeArr → L3("Bu ochkolarning butun massivi. Shu aylanishdagi ochko kerak.", 'Это весь массив очков. Нужны очки этого круга.', 'That’s the whole array of scores. You need this round’s score.')
C.s6.msgs.handNum → L3("Son qo'lda yozilgan: hamma qatorda bir xil bo'ladi. Shu aylanishdagi ochkoni massivdan oling.", 'Число вписано руками: у всех строк будет одно и то же. Возьми очки этого круга из массива.', 'The number is typed by hand, so every row would be the same. Take this round’s score from the array.')
C.s6.msgs.idx → L3("Bu hisoblagichning qiymati, ochko emas.", 'Это значение счётчика, а не очки.', 'That’s the counter’s value, not a score.')
C.s6.msgs.p3 → L3("Tablo qatoriga nima yozamiz?", 'Что пишем в строку табло?', 'What do we write into the board row?')
C.s6.hintLit → L3("Yonib turgan bo'lakchani bosing.", 'Нажми подсвеченный кусочек.', 'Tap the highlighted piece.')
C.s6.hints[0] → L3("Tablo qatorida nimani o'zgartiramiz va unga nima yozamiz?", 'Что меняем у строки табло — и что туда пишем?', 'What do we change in the board row, and what do we write there?')
C.s6.hints[1] → L3("Shu aylanishdagi element matni, tenglik belgisi, shu aylanishdagi ochko.", 'Текст элемента этого круга, знак равно, очки этого круга.', 'This round’s element’s text, an equals sign, this round’s score.')
C.s6.hints[2] → L3("Namunaga qarang: boshqa nomlar.", 'Посмотри на образец: другие имена.', 'Look at the example: different names.')
C.s6.example → 'cards[j].textContent = names[j] + "!"'
C.s6.ok → L3("Tablo ochkolarni massivdan o'zi oladi, ular qanday bo'lsa ham.", 'Табло само берёт очки из массива — какие бы они ни были.', 'The board takes the scores from the array by itself, whatever they are.')
```
`append` в RU — «плюс равно», как назван знак в Уроке 19 («plyus teng»).

### S7 — «Найди и почини»
```
C.s7.eyebrow → L3("Sahifani tuzating", 'Почини страницу', 'Fix the page')
C.s7.ask → L3("Buzuq qatorni bosing, keyin tuzatishni tanlang", 'Нажми сломанную строку, потом выбери исправление', 'Tap the broken line, then pick the fix')
C.s7.askFix → L3("To'g'ri tuzatishni tanlang", 'Выбери верное исправление', 'Pick the right fix')
C.s7.say → L3("Sahifa uch joyda gapga kirmayapti. Nosozlikni topib, tuzating.", 'Страница не слушается в трёх местах. Найди поломку и почини.', 'The page won’t listen in three places. Find the bug and fix it.')
C.s7.right → [L3('Qoyilmaqom!', 'Блестяще!', 'Brilliant!'), L3('Gap mana bunda!', 'Вот в чём дело!', 'That’s what it was!'), L3('Joyida topdingiz!', 'Точно в точку!', 'Right on the spot!')]

// R1 — тихо: textcontent
C.s7.r1say → L3("Kod qizil xabarsiz ishladi, peshlavha esa avvalgidek. Nosozlik qayerda?", 'Код отработал без красного, а вывеска прежняя. Где поломка?', 'The code ran with no red message, but the sign is the same. Where’s the bug?')
C.s7.rounds[0].goal → L3("Kerak: sarlavhada «Bozor»", 'Нужно: в заголовке «Базар»', 'Goal: “Bazaar” in the heading')
C.s7.rounds[0].fixNo.case → L3("Yana boshqa harflar: endi T harfi katta. Harfma-harf yozing: textContent.", 'Опять другие буквы: теперь большая T. Пиши буква в букву: textContent.', 'Other letters again: now the T is a capital. Write it letter for letter: textContent.')
C.s7.rounds[0].fixNo.cmp → L3("Ikkita tenglik belgisi faqat solishtiradi: peshlavha o'zgarmadi.", 'Два знака равно только сравнивают — вывеска не поменялась.', 'Two equals signs only compare: the sign didn’t change.')
C.s7.rounds[0].selOk → L3("Qidiruv joyida: sarlavha topildi, u ko'k ramkada.", 'Поиск в порядке: заголовок нашёлся, он в синей рамке.', 'The search is fine: the heading was found, and it’s in a blue frame.')
C.s7.rounds[0].why → L3("c harfi kichik bo'lgani uchun bu yangi xususiyat edi, sahifa uni ko'rmadi. Element matni — textContent, harfma-harf.", 'С маленькой c это было новое свойство, и страница его не видела. Текст элемента — textContent, буква в букву.', 'With a small c, it was a new property, and the page didn’t see it. The element’s text is textContent, letter for letter.')
C.s7.rounds[0].hint1 → L3("Xususiyat nomini ko'rsatuvdagi bilan harfma-harf solishtiring.", 'Сравни имя свойства с показом буква за буквой.', 'Compare the property name with the demo letter by letter.')
C.s7.rounds[0].hint2 → L3("textContent nomidagi katta va kichik harflar muhim.", 'Большие и маленькие буквы в textContent важны.', 'The capital and small letters in textContent matter.')

// R2 — красное: null
C.s7.r2say → L3("Ikkinchi qatorda qizil xabar. Lekin aybdor shu qatormi?", 'Красное сообщение на второй строке. Но виновата ли она?', 'A red message on the second line. But is that line to blame?')
C.s7.rounds[1].goal → L3("Kerak: sahifada «Tangalar: 60»", 'Нужно: на странице «Монеты: 60»', 'Goal: “Coins: 60” on the page')
C.s7.rounds[1].fixNo.dot → L3("Nuqta class qidiradi, coins esa id nomi. Yana null.", 'Точка ищет класс, а coins — id. Снова null.', 'A dot looks for a class, but coins is an id. null again.')
C.s7.rounds[1].fixNo.tag → L3("Belgisiz JavaScript coins degan tegni qidiradi, bunday teg esa yo'q. Yana null.", 'Без знака JavaScript ищет тег coins, а такого тега нет. Снова null.', 'With no sign, JavaScript looks for a tag called coins, and there’s no such tag. null again.')
C.s7.rounds[1].msgOk2 → L3("Bu qator to'g'ri: u matnni halol o'zgartirmoqchi bo'ldi, lekin qutida null chiqib qoldi. Nosozlik qidirilgan joyda.", 'Эта строка верна: она честно попробовала поменять текст, но в коробке оказался null. Поломка там, где искали.', 'This line is right: it honestly tried to change the text, but the box turned out to hold null. The bug is where the search happened.')
C.s7.rounds[1].why → L3("Selektordan s harfi tushib qolgan edi: qidiruv null berdi, null esa matnni o'zgartira olmaydi. Oldin nima topilganini tekshiring.", 'В селекторе потерялась буква s — поиск дал null, а у null текст не поменяешь. Сначала проверь, что нашлось.', 'The letter s was missing from the selector, so the search gave null, and you can’t change null’s text. Check what was found first.')
C.s7.rounds[1].hint1 → L3("Birinchi qatordan keyin qutida nima turibdi? Xotiraga qarang.", 'Что лежит в коробке после первой строки? Посмотри в «Память».', 'What’s in the box after the first line? Look at Memory.')
C.s7.rounds[1].hint2 → L3("Qutida null bo'lsa, selektor hech narsa topmagan. Uni index.html fayli bilan solishtiring.", 'В коробке null — значит, селектор ничего не нашёл. Сравни его с index.html.', 'If the box holds null, the selector found nothing. Compare it with index.html.')

// R3 — тихо: список целиком
C.s7.r3say → L3("Sikl uch marta aylanyapti, narsalar esa avvalgidek. Nosozlik qayerda?", 'Цикл крутится три раза, а вещи прежние. Где поломка?', 'The loop goes round three times, but the things are the same. Where’s the bug?')
C.s7.rounds[2].goal → L3("Kerak: uchala narsada «Sotildi»", 'Нужно: у всех трёх вещей «Продано»', 'Goal: “Sold” on all three things')
C.s7.rounds[2].fixNo.one → L3("Faqat birinchi narsa o'zgardi: qavsda har safar bir xil son. Shu aylanishdagi element kerak: i.", 'Поменялась только первая вещь: в скобках одно и то же число. Нужен элемент этого круга: i.', 'Only the first thing changed: the brackets hold the same number every time. You need this round’s element: i.')
C.s7.rounds[2].fixNo.cell → L3("Ro'yxat katagiga yozish hech narsani o'zgartirmaydi. Element matni nuqta va textContent orqali o'zgaradi.", 'Запись в ячейку списка ничего не меняет. Текст элемента — через точку и textContent.', 'Writing into a list cell changes nothing. An element’s text changes through a dot and textContent.')
C.s7.rounds[2].selOk3 → L3("Qidiruv joyida: ro'yxatda uchta narsa.", 'Поиск в порядке: в списке три вещи.', 'The search is fine: the list has three things.')
C.s7.rounds[2].loopOk → L3("Sikl joyida: uch aylanish.", 'Цикл в порядке: три круга.', 'The loop is fine: three rounds.')
C.s7.rounds[2].why → L3("Matn har bir narsada bor, ro'yxatda emas. Har aylanishda: items, kvadrat qavsda i, nuqta textContent.", 'Текст есть у каждой вещи, а не у списка. На каждом круге — items с индексом i, точка, textContent.', 'Each thing has text; the list doesn’t. Each round: items at index i, dot, textContent.')
C.s7.rounds[2].hint1 → L3("Matnni kimda o'zgartiryapmiz: ro'yxatdami yoki narsadami?", 'У кого меняем текст — у списка или у вещи?', 'Whose text are we changing: the list’s or a thing’s?')
C.s7.rounds[2].hint2 → L3("Siklda shu aylanishdagi narsa kerak: ro'yxat, indeks i, nuqta, textContent.", 'В цикле нужна вещь этого круга: список, индекс i, точка, textContent.', 'In the loop you need this round’s thing: the list, index i, a dot, textContent.')

C.s7.below, C.s7.hint3Line, C.s7.hint3 → как в Уроке 11
C.s7.ok → L3("Sahifa yana gapga kiradi!", 'Страница снова слушается!', 'The page listens again!')
```

### S8 — «Своя карточка»
```
C.s8.eyebrow → L3("O'z kartochkangiz", 'Своя карточка', 'Your own card')
C.s8.ask → L3("Abzasni toping, sarlavhaga ism, abzasga yozuv va son qo'ying", 'Найди абзац, положи в заголовок имя, а в абзац — подпись и число', 'Find the paragraph, put the name in the heading, and the label and number in the paragraph')
C.s8.goal → L3("Kerak: sarlavhada ism, abzasda yozuv va son, istalgan obyekt bilan", 'Нужно: в заголовке имя, в абзаце подпись и число — с любым объектом', 'Goal: the name in the heading, the label and number in the paragraph, with any object')
C.s8.say → L3("Oxirgi vazifa — o'z kartochkangiz, namunasiz! Kimniki ekanini tanlang. info abzasini toping, sarlavhaga obyektdagi ismni, abzasga esa yozuv va sonni qo'ying.",
 'Последнее задание — твоя карточка, без образца! Выбери, чья она. Найди абзац info, положи в заголовок имя из объекта, а в абзац — подпись и число.',
 'The last task is your own card, no example! Pick whose it is. Find the info paragraph, put the object’s name in the heading, and the label and number in the paragraph.')
C.s8.ph1 → L3('qidiruv', 'поиск', 'search')
C.s8.ph2 / ph3 → L3('yozish', 'запись', 'write')
C.s8.checklist[0] → L3("Sarlavhada obyektdagi ism", 'В заголовке имя из объекта', 'The heading shows the object’s name')
C.s8.checklist[1] → L3("Abzasda obyektdagi yozuv va son", 'В абзаце подпись и число из объекта', 'The paragraph shows the label and the object’s number')
C.s8.checklist[2] → L3("Qizil xabar yo'q", 'Нет красного сообщения', 'No red message')
C.s8.checklist[3] → L3("Boshqa obyekt bilan ham to'g'ri", 'С другим объектом тоже верно', 'Right with another object too')

// до запуска
C.s8.msgs.empty1 → L3("Abzasni topadigan qidiruvni yozing.", 'Напиши поиск, который найдёт абзац.', 'Write the search that finds the paragraph.')
C.s8.msgs.empty2 / empty3 → L3("Bu qatorga matnni yozadigan buyruqni yozing.", 'Впиши в эту строку запись текста.', 'Write the text-writing line here.')
C.s8.msgs.cyr → CYR_JS
C.s8.msgs.cyrSel / whole2 → = Урок 23, тексты из 23/02
C.s8.msgs.qsaOne → L3("querySelectorAll ro'yxat beradi, bu yerda esa bitta abzas kerak: querySelector.", 'querySelectorAll отдаёт список, а здесь нужен один абзац: querySelector.', 'querySelectorAll gives back a list, but here you need one paragraph: querySelector.')
C.s8.msgs.newBox → L3("Yangi quti kerak emas: qutidagi elementning matnini o'zgartiramiz.", 'Новая коробка не нужна: меняем текст элемента, который уже лежит в коробке.', 'You don’t need a new box: we change the text of the element already in a box.')
C.s8.msgs.boxAssign → L3("Tenglik belgisi quti nomidan keyin darhol kelsa, qutiga element o'rniga yangi qiymat tushadi, sahifa esa buni sezmaydi. Element matni nuqta orqali o'zgaradi: textContent.", 'Знак равно сразу после имени коробки кладёт в неё новое значение вместо элемента, а страница этого не заметит. Текст элемента — через точку: textContent.', 'An equals sign right after a box’s name puts a new value in the box instead of the element, and the page won’t notice. An element’s text changes through a dot: textContent.')
C.s8.msgs.cmp → L3("Ikkita yoki uchta tenglik belgisi faqat solishtiradi: matn o'zgarmaydi. Qiymat solish uchun bittasi kerak.", 'Два или три знака равно только сравнивают — текст не меняется. Чтобы положить, нужен один.', 'Two or three equals signs only compare: the text doesn’t change. To put a value in, you need one.')

// после запуска
C.s8.msgs.noQuotesSel / docCase / badSel → = Урок 23, тексты из 23/02
C.s8.msgs.syntax → L3("JavaScript qatorni tushunmadi. Tekshiring: quti, nuqta, textContent, tenglik belgisi, qiymat.", 'JavaScript не понял строку. Проверь: коробка, точка, textContent, знак равно, значение.', 'JavaScript didn’t understand the line. Check: the box, a dot, textContent, an equals sign, the value.')
C.s8.msgs.noQuotes2 → = Урок 24, S7 (из S8 Урока 23)
C.s8.msgs.name → = Урок 23, C.s8.msgs.name     // правка C: неизвестное имя в ¤1 не в скобках
C.s8.msgs.noObj → L3("Alohida quti yo'q: ism va son obyekt ichida. Obyekt nomi, nuqta, xususiyat.", 'Отдельной коробки нет: имя и число лежат внутри объекта. Имя объекта, точка, свойство.', 'There’s no separate box: the name and number are inside the object. The object’s name, a dot, the property.')
C.s8.msgs.boxName → L3("Bunday quti yo'q. Qutilarning nomi yuqoridagi qatorlarda: harfma-harf solishtiring.", 'Такой коробки нет. Имена коробок — в строках выше: сравни буква за буквой.', 'There’s no such box. The box names are in the lines above: compare letter by letter.')     // правка D
C.s8.msgs.noQuote8 → L3("Bunday quti yo'q. Agar bu matn bo'lsa, uni qo'shtirnoqqa oling.", 'Такой коробки нет. Если это текст, возьми его в кавычки.', 'There’s no such box. If it’s text, put it in quotes.')     // правка C
C.s8.msgs.nullEl → L3("Qutida null: qidiruv hech narsa topmadi. null esa hech narsa emas, unda matn ham, xususiyat ham yo'q. Uchinchi qatordagi selektorni tekshiring.", 'В коробке null: поиск ничего не нашёл, а у null нет ни текста, ни свойств. Проверь селектор в третьей строке.', 'The box holds null: the search found nothing, and null has no text and no properties. Check the selector on the third line.')
C.s8.msgs.qsCase → L3("document obyektida bunday buyruq yo'q. Buyruq nomi harfma-harf yoziladi: querySelector.", 'Такой команды у document нет. Имя пишут буква в букву: querySelector.', 'document has no such command. A command’s name is written letter for letter: querySelector.')     // только вызов ровно document.<имя>(…)
C.s8.msgs.notDoc → = Урок 23, C.s8.msgs.notDoc     // правка E
C.s8.msgs.callProp → L3("textContent buyruq emas, xususiyat: undan keyin qavs emas, tenglik belgisi qo'yiladi.", 'textContent — не команда, а свойство: после него не скобки, а знак равно.', 'textContent isn’t a command, it’s a property: it’s followed by an equals sign, not brackets.')
C.s8.msgs.other → L3("Sahifada kutilgan natija chiqmadi. To'rtta «tayyor» shartini birma-bir tekshiring.", 'На странице не то. Проверь четыре условия «готово» по одному.', 'The page doesn’t show what’s expected. Check the four “done” conditions one by one.')
C.s8.msgs.caseProp → = C.s4.rounds[0].msgs.caseProp1, с заменой «sarlavha matniga» → «sahifadagi matnga»: L3("Katta va kichik harflar boshqa: JavaScript jimgina yangi xususiyat ochdi, sahifadagi matnga tegmadi. Harfma-harf yozing: textContent.", 'Большие и маленькие буквы не те: JavaScript молча завёл новое свойство, а текст на странице не тронул. Пиши буква в букву: textContent.', 'The capital and small letters are off: JavaScript quietly made a new property and left the text on the page alone. Write it letter for letter: textContent.')
C.s8.msgs.wrongProp → = C.s4.rounds[0].msgs.wrongProp
C.s8.msgs.noTitle → L3("Sarlavha o'zgarmadi. Uning matniga obyektdagi ismni qo'ying.", 'Заголовок не поменялся. Положи в его текст имя из объекта.', 'The heading didn’t change. Put the object’s name into its text.')
C.s8.msgs.noInfo → L3("Abzas o'zgarmadi. Uning matniga obyektdagi yozuv va sonni qo'ying.", 'Абзац не поменялся. Положи в его текст подпись и число из объекта.', 'The paragraph didn’t change. Put the label and the object’s number into its text.')
C.s8.msgs.swap → L3("Matnlar joy almashgan: ism — sarlavhaga, yozuv va son — abzasga.", 'Тексты перепутаны местами: имя — в заголовок, подпись и число — в абзац.', 'The texts are swapped: the name goes in the heading, the label and number in the paragraph.')
C.s8.msgs.wholeObj → L3("Sahifaga butun obyekt tushdi: object Object degan yozuv chiqdi. Bitta xususiyat kerak: obyekt nomi, nuqta, xususiyat.", 'На страницу попал весь объект — вышла надпись object Object. Нужно одно свойство: имя объекта, точка, свойство.', 'The whole object landed on the page, so it says object Object. You need one property: the object’s name, a dot, the property.')
C.s8.msgs.format → L3("Yozuv ham, son ham joyida, bo'sh joylari esa boshqacha. «Kerak» bilan solishtiring.", 'Подпись и число на месте, но пробелы не те. Сравни с «Нужно».', 'The label and the number are there, but the spaces are off. Compare with the Goal.')
C.s8.msgs.noLabel2 → L3("Abzasda faqat son. Qo'shtirnoqdagi yozuv va plyus kerak.", 'В абзаце только число. Нужна подпись в кавычках и плюс.', 'The paragraph shows only the number. You need the label in quotes and a plus.')
C.s8.msgs.valTitle → L3("Sarlavhada boshqa narsa. Obyektdagi ism kerak: obyekt nomi, nuqta, name.", 'В заголовке не то. Нужно имя из объекта: имя объекта, точка, name.', 'The heading shows something else. You need the object’s name: the object’s name, a dot, name.')
C.s8.msgs.valInfo → L3("Abzasda boshqa narsa. Obyektdagi yozuv va son kerak.", 'В абзаце не то. Нужны подпись и число из объекта.', 'The paragraph shows something else. You need the label and the object’s number.')
C.s8.msgs.handText → L3("Ism yoki son qo'lda yozilgan: boshqa obyekt bilan natija boshqacha chiqdi. Ularni obyektdan oling. Jadvalga qarang.", 'Имя или число вписано руками: с другим объектом вышло не то. Бери их из объекта. Посмотри на таблицу.', 'The name or number is typed by hand: with another object the result was off. Take them from the object. Look at the table.')
C.s8.msgs.hidden → L3("Boshqa obyekt bilan tekshirdik: natija boshqacha chiqdi. Jadvalga qarang.", 'Мы проверили с другим объектом — вышло не то. Посмотри на таблицу.', 'We tried another object, and the result was off. Look at the table.')
C.s8.hints[0] → L3("Oldin abzasni toping, o'tgan darslardagidek. Keyin sarlavhaga matn qo'ying. Keyin abzasga.", 'Сначала найди абзац, как в прошлых уроках. Потом положи текст в заголовок. Потом — в абзац.', 'First find the paragraph, like in earlier lessons. Then put text in the heading. Then in the paragraph.')
C.s8.hints[1] → L3("Qidiruv: document, nuqta, querySelector, qo'shtirnoqdagi selektor. Yozish: quti, nuqta, textContent, tenglik belgisi, obyektdagi qiymat.", 'Поиск: document, точка, querySelector, селектор в кавычках. Запись: коробка, точка, textContent, равно, значение из объекта.', 'The search: document, a dot, querySelector, a selector in quotes. The writing: the box, a dot, textContent, an equals sign, a value from the object.')
C.s8.hints[2] → L3("Namunaga qarang: boshqa obyekt, boshqa nomlar. Uni kartochkangizga moslang.", 'Посмотри на образец: другой объект, другие имена. Подгони под свою карточку.', 'Look at the example: a different object, different names. Adapt it to your card.')
C.s8.example → 'let box = document.querySelector("#price");' · 'nameEl.textContent = toy.title;' · 'box.textContent = "Narx: " + toy.price;'     // «Narx: » — из OUT своего языка
C.s8.ok → L3("Kartochka gapira boshladi, qaysi obyekt bo'lsa ham!", 'Карточка заговорила — с любым объектом!', 'The card started talking, with any object!')
```

### E1 — итог
```
C.e1.eyebrow → L3('Xulosa', 'Итог', 'Summary')
C.e1.ask → L3("Sahifadagi matn", 'Текст на странице', 'Text on the page')
C.e1.roles.read → L3("el.textContent — element ichidagi matn", 'el.textContent — текст внутри элемента', 'el.textContent: the text inside an element')
C.e1.roles.write → L3('el.textContent = "…" — sahifa yangi gapni aytadi; index.html o\'zgarmaydi', 'el.textContent = "…" — страница говорит новое; index.html прежний', 'el.textContent = "…": the page says something new; index.html stays the same')
C.e1.roles.box → L3('el = "…" — quti almashadi, sahifa emas', 'el = "…" — меняется коробка, а не страница', 'el = "…": the box changes, not the page')
C.e1.roles.loop → L3("items[i].textContent siklda — har biriga o'z matni", 'items[i].textContent в цикле — каждому свой текст', 'items[i].textContent in a loop: its own text for each')
C.e1.say[k:'riddle'] → L3("Birinchi urinishim qanday tugaganini bilasiz: matnni to'g'ridan-to'g'ri qutiga soldim. Quti almashdi, sahifa esa o'zgarmadi. Element matniga nuqta orqali yetib boriladi: textContent.",
 'Чем кончилась моя первая попытка, ты знаешь: я положил текст прямо в коробку. Поменялась коробка, а страница — нет. До текста элемента доходят через точку: textContent.',
 'You know how my first try ended: I put the text straight into the box. The box changed, but the page didn’t. You reach an element’s text through a dot: textContent.')
C.e1.say[k:'read'] → L3("element nuqta textContent — element ichidagi matn. Uni konsolga chiqarish mumkin.", 'элемент точка textContent — текст внутри элемента. Его можно вывести в консоль.', 'element dot textContent is the text inside the element. You can print it to the console.')
C.e1.say[k:'write'] → L3("textContent nomidan keyin tenglik belgisi va yangi matn — sahifa yangi gapni aytadi. index.html fayli esa o'zgarmaydi.", 'После textContent знак равно и новый текст — и страница говорит новое. А файл index.html не меняется.', 'An equals sign and new text after textContent, and the page says something new. The index.html file doesn’t change.')
C.e1.say[k:'box'] → L3("Tenglik belgisi quti nomidan keyin darhol kelsa, quti almashadi, sahifa emas.", 'Знак равно сразу после имени коробки меняет коробку, а не страницу.', 'An equals sign right after a box’s name changes the box, not the page.')
C.e1.say[k:'loop'] → L3("Ro'yxatning o'z matni yo'q. Siklda har aylanishda items, kvadrat qavsda i — har bir elementga o'z matni.", 'У списка своего текста нет. В цикле на каждом круге items с индексом i — каждому элементу свой текст.', 'A list has no text of its own. In a loop, each round, items at index i: each element gets its own text.')
C.e1.say[k:'own'] → L3("Mana, sizning kartochkangiz: sarlavha ham, abzas ham obyektdagi qiymatlarni aytyapti.", 'А вот твоя карточка: и заголовок, и абзац говорят то, что лежит в объекте.', 'And here’s your card: the heading and the paragraph both say what’s in the object.')
C.e1.say[k:'ownKodi'] → L3("Mana, mening kartochkam: sarlavhada uy hayvonimning ismi, abzasda esa uning yoshi.", 'А вот моя карточка: в заголовке имя моего питомца, а в абзаце его возраст.', 'And here’s my card: my pet’s name in the heading, and its age in the paragraph.')
C.e1.say[k:null] → L3("Endi sahifa biz xohlagan gapni aytadi. Ko'rinishi esa o'sha-o'sha: rang ham, tugma ham avvalgidek. Tugmani koddan boshqa rangga bo'yash yoki yashirish mumkinmi? Buni keyingi darsda tekshiramiz!",
 'Теперь страница говорит нашими словами. А выглядит всё так же: тот же цвет, та же кнопка. Можно ли из кода перекрасить кнопку или спрятать её? Проверим на следующем уроке!',
 'Now the page says what we want. But it looks just the same: the same colour, the same button. Can code repaint the button or hide it? We’ll check next lesson!')
```
- `UI.nextLesson` + `UI.next` — «Elementning class va ko'rinishini o'zgartiramiz» печатно.
- В голосе моста нет названия урока, `classList`, `style` и событий. Обещано только «перекрасить или спрятать», как просил методист.
- `ownKodi` не называет имя питомца в речи: обходимся без `OUT` в голосе.

## 4. Правки, которые меняют механику или данные (на подтверждение методисту)

**A. Скрытый прогон S6 — `[7, 300, 45]` вместо `[7, 300, 42]`.** Иначе в RU выходит «42 очков». Числа, которые кончаются на 1–4 (кроме 11–14), в табло не брать — ни в видимом, ни в скрытом прогоне.

**B. S4 R2, ReferenceError «… is not defined», имя не перед `(`:**
- имя без учёта регистра совпадает с `coins` или отличается от него на одну-две буквы → `boxTypo`;
- иначе → `noQuote4` (свой текст вместо ссылки на `noQuote` Урока 21).

Оба текста правдивы на любом неизвестном имени: «Bunday quti yo'q» — правда всегда.

**C. S8, ReferenceError «… is not defined», в порядке черновика:**
- неизвестное имя в ¤1 не внутри скобок вызова (`querySelector(…)` без `document`, `documnet`) → `name` (текст S8 Урока 23);
- последний пункт в ¤2 / ¤3 → свой `noQuote8` вместо `noQuote` Урока 21.

**D. S8 `boxName`** — общий текст без «вторая и третья строка». Он правдив и на опечатке в имени объекта (`Pet.name`).

**E. S8 TypeError «… is not a function» в ¤1 делится:**
- вызов ровно `document.<имя>(…)` → `qsCase`;
- иначе → `notDoc` (текст S8 Урока 23).

В ¤2 / ¤3 — `callProp`, как в черновике.

**F. S3, близнецы:** при промахе звучит `C.s3.twinNo`, затем `twin.why`. Реакции `no` основного раунда к близнецам не применяются.

**G. `name` в S8.** Решить, повторяет ли движок `window.name` (в Chrome `name` — пустая строка, ошибки нет). Если повторяет, `titleEl.textContent = name` уходит в `valTitle`; если нет — в `noObj`. Оба текста правдивы, но `test/cases.mjs` должен знать, какой путь выбран.

**H. Общие тексты для S4 и S8:**
- `wrongProp` начинается со слов «Matn o'zgarmadi»;
- `caseProp` в S8 говорит «sahifadagi matnga», а не «sarlavha matniga».

**I. Голос без символов:**
- `elInText` и `wholeObj` описывают надпись словами («g'alati nomi», «object Object»), квадратные скобки — только на странице;
- текст «Tangalar: 60» в речи S1 — «Tangalar oltmish».

**J. Проверить исполнителю по всему уроку:**
- `textContent` получает «ya'ni» один раз (S2 `steps[0]`);
- главное противопоставление звучит одной формулой: «quti almashadi / element matni o'zgaradi»;
- аффикс не клеится к коду: нет «textContent ga», «null da», «coins dan», «i ga». Можно «textContent nomidan keyin», «coinsEl qutisiga», «hisoblagichga»;
- регистр на слух сказан словами («c harfi kichik», «T harfi katta», «s harfi tushib qolgan»);
- «xato» в речи нет, только «qizil xabar»; `OUT.redErr` печатно;
- RU без рода ученика (E1 `riddle` — «ты знаешь», без глагола прошедшего времени у ученика);
- тексты страниц, подписей, карточек и образцов RU- и EN-урока — из `OUT` своего языка, имена class и id английские;
- ни одна третья ступень (`sign.textContent`, `"Jonlar: " + lives`, `cards[j]…names[j]`, `toy`, `#price`) не совпадает с ответом.
