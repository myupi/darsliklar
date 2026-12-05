Агент: редактор узбекского · Область: Урок 23 JS «DOM: querySelector» (`lessons/javascript/13q1-dom-1.jsx`, n: 13, часть k: 1), этап «сценарий»
Запуск: 04.12.2026 · Версия: тексты к черновику методиста v1

**Файлы** (прочитаны, ничего не менял):
- `docs/resheniya-js/urok-23/01-metodist.md` — целиком: паспорт, дуга, S1–S8, E1, payload, движок, допущения, 11 вопросов;
- `tools/css2/c2.src.jsx` — слова селекторов CSS Урока 3: «selektor», «teg selektori», «class selektori», «id selektori», «nuqta», «panjara belgisi», «element», «HTML kodida»;
- для сверки слов и зачинов: мой `urok-22/02` (как рабочее решение, в первую очередь мостик E2), `urok-21/03`, `urok-20/03` (по прежнему чтению).

Языки: uz/ru/en · Итог: тексты готовы.
- Пять текстов черновика оказались бы неправдой на части ввода (раздел 2, п. 3–6). В разделе 3 они заменены.
- Десять правок механики и данных (раздел 4, A–J) подтверждает методист.

Охват:
- экраны S1–S8 и E1, `UI`, `OUT`, `JE_UI`;
- показы S2 и S4: все остановки и помощь 1-2-3;
- S3: реакции на нажатия трёх раундов, `why`, `twin.why`, `riddle`, подсказки;
- S5: причины R1 и R2;
- S6: ключи сборки;
- S7: `fixNo`, `msgOk`, `why`, подсказки трёх раундов;
- S8: все группы причин, чек-лист, карточки;
- E1: плашки, речь, мостик.

**Не проверено:**
- как v4 turbo читает «document», «querySelector», «null» и «DOM» внутри узбекской фразы. Это покажет только прогон с сервисом озвучки (раздел 1, вопросы 2–4);
- вывод `tekshir.mjs`: исходника урока ещё нет, прогнать после сборки.

## 1. Ответы на вопросы методиста

**1. Слова поиска:**
- «qidiradi» — ищет, «topadi» — находит, «topildi / topilmadi» — нашлось / не нашлось;
- «element» — без «sahifa»: слово знакомо по CSS Урока 3, «sahifadagi har bir narsani element deymiz». «sahifa elementi» — только там, где нужно противопоставить коробке;
- синяя заливка DevTools — «ko'k ramka» / «синяя рамка» / “blue frame”, пунктир «Kerak» — «punktir ramka» / «пунктир» / “dashed frame”.

**2. `document` и `querySelector` в речи** — как написаны, без подсказок вроде «kveri selektor»:
- правило курса: английские слова звучат как написаны, пометок внутри фразы нет;
- вызов целиком — «document nuqta querySelector» (RU «document точка querySelector», EN “document dot querySelector”). Так же читали «hero nuqta coins» в Уроке 21;
- аргумент — словами: «qavs ichida, qo'shtirnoqda panjara belgisi va start». В репликах такое длинное чтение — не больше одного раза на экран, дальше — «shu qidiruv», «querySelector»;
- аффикс к обоим словам не клеим: «querySelector topadi», «document obyektida», «document ichida».

Если прогон покажет плохое чтение «querySelector», чинить заменой в каноне (как «HTML» → «eych-ti-em-el» в `swapTtsV4Turbo`), а не текстом урока.

**3. `null` в речи** — «null» как есть, без «nol»:
- один раз вводится через «ya'ni» (S4 `steps[0]`): «konsolda null, ya'ni «hech narsa»». Это термин, «ya'ni» уместно;
- **в этом уроке слово «nol» не звучит вообще**: индексов нет, ноль на странице («Ochko: 0») только печатный. Так «null» не столкнётся с числом;
- аффикс не клеим: не «null ni», а «null chiqdi», «qutida null».

Подпись типа `JE_UI.nullType` — «hech narsa» (правка H).

**4. DOM** — звучит один раз, в S2 `steps[0]`: «Buni DOM deyishadi.»
- Пишется «DOM» как есть, голос прочтёт «dom». Так это слово произносят и программисты (ru «дом», en “dom”), по буквам не нужно;
- формулировка — «brauzer uni HTML kodidan obyekt qilib yig'ib qo'ygan». «HTML'dan» не пишем: аффикс к коду.

Дальше в речи — «sahifa», «document», «element», а «DOM» — только в печатном названии урока.

**5. Селекторы** — как в CSS Урока 3:
- «teg selektori», «class selektori», «id selektori»;
- «nuqta» — точка, «panjara belgisi» — решётка;
- «qo'shtirnoq ichida» — в кавычках, «class nomi», «id nomi».

RU — «решётка», «точка», EN — “hash sign”, “dot”, как в CSS 3.

**6. Правило поиска** — «yuqoridan pastga, birinchi mos keladiganini oladi»; «подходит» — «mos keladi». Полная форма: «HTML kodini yuqoridan pastga o'qiydi va birinchi mos keladiganini oladi». RU — «сверху вниз, первый подходящий», EN — “top to bottom, the first match”.

**7. Зачины.** Не повторяю обороты Уроков 13–22. Из Урока 22 заняты «Va'da qilganimdek», «Men haqmanmi?», «Farosatingiz zo'r!», «Bekorga bosh qotiribman!», «Keyingi darsda ko'rishamiz!», «Endi navbat sizga!», «Navbat sizga: taxmin qiling!». Ряд «Men ham … bosgandim» был в 19–21, поэтому его тоже не беру.

Новые:
- S1 `say` — **«Kutgan kunimiz keldi!»**;
- S1 `dead` кончается — **«Bunga shubham yo'q!»**;
- S3 `no.kodi` — **«Fikrimiz bir joydan chiqdi!»**;
- S3 `riddle` — **«Kutilmagan natija!»**;
- S3 `say` — **«Endi bashorat qilish sizdan!»**;
- E1 `riddle` — **«Dars boshida o'zimga juda ishongandim…»**;
- мостик кончается — **«Navbatdagi dars shu savolga javob beradi!»**.

Похвалы:
- S3 — «To'ppa-to'g'ri / Aynan shu / Juda aniq»;
- S7 — «Ilib oldingiz / Ko'zingiz o'tkir / Shunisi edi»;
- S5 и S8 — по смыслу, без шаблона.

**8. `OUT` страниц:**
- меню: «Ochko: 0», «Darajani tanlang», «1-daraja» … «3-daraja», «Boshlash» — подходят;
- профиль: «Qahramon», «Jon: 3», «Tanga: 50», «Qilich sotib olish» — подходят;
- карточки S8:
  - «Avatar» и «Tugma» — подходят;
  - «Birinchi ko'rsatkich» предлагаю заменить на **«Jonlar»** (правка G): «ko'rsatkich» для ребёнка мутно, а пунктир и так показывает строку «Jon: 3». Правило «первый подходящий» работает без слова «birinchi»: `.stat` и `p` сами найдут верхний.

**9. Название Урока 24** — «DOM: querySelectorAll» печатно на всех трёх языках, без узбекского хвоста: оба слова — имена из кода.

**10. Образы:**
- S2 — продавец и куртка: подходят, uz «do'konda sotuvchiga «qizil kurtka» desangiz…»;
- S4 — «разводит руками» по-узбекски естественнее как «yelkasini qisib, «yo'q» deydi» (пожимает плечами).

**11. Аффиксы:**
- подходят «title qutisiga», «sahifadagi sarlavha», «HTML kodidagi id nomi», «document obyektining buyrug'i»;
- к `querySelector`, `null`, `document`, `h1`, `#start` аффикс не клеим.

## 2. Замечания к замыслу

1. **Мостик Урока 22 (рабочее решение 22/02)** обещает: «kod nihoyat sahifaga yetib boradi va undagi sarlavhani topadi». Черновик S1 подхватывает старую формулировку («дальше код будет управлять страницей»). Даю S1 `say` под мостик 22/02: «Kutgan kunimiz keldi: kod sahifaga yetib keldi!». Обещанный заголовок находит первый запуск S2 (`h1`), S2 `say` об этом говорит (правка F).
2. **Регистр на слух не различается.** `#Score` и `#score`, `Document` и `document`, `queryselector` и `querySelector` голос читает одинаково. Ни одна реплика не держится на услышанной разнице: везде сказано словами — «bitta katta harf», «S harfi katta», «kichik harf bilan document» (правка I).
3. **S6 берёт тексты S5 `noDot` и `hashCls`**, а в черновике они называют «hint». В S6 кусочки `("level")` и `("#level")`, поэтому «hint — не тег» там неправда. Даю общие тексты без имени для S5 и S6, они правдивы на обоих экранах: тега `hint` / `level` нет, `hint` и `level` — class (правка A). Так же общими сделаны `noHash` и `dotId`.
4. **S8 `noQuotes` = текст S6** называет «level», а в S8 неизвестным может быть любое имя. Даю свой общий `noQuotes2` (правка B).
5. **S8 TypeError «… is not a function» → `qsName`** («у document нет такой команды»). Это неправда на `console.querySelector(…)`: Chrome пишет «console.querySelector is not a function», и document тут ни при чём. Делю причину (правка C).
6. **S3, близнецы.** Реакции основного раунда к близнецам не подходят: при `.level` нажатие «Boshlash» дало бы `kodi` («…останавливается на первой кнопке»), а у «Boshlash» нет class `level`. В близнецах звучит общий `twinNo` и `twin.why` (правка D).
7. **`cyrSel` стоит до `badSel`**, поэтому текст не обещает «ничего не найдётся»: кириллица в неверном селекторе дала бы красное сообщение. Текст только просит латиницу, это правда на любом вводе.
8. **RU без рода ученика** проверен во всех строках. Род есть только у Коди: «я написал», «я имел в виду», «я был уверен». S8 `ok` — «Твой элемент найден», как просил методист.
9. **Ввод ученика не звучит.** Имена `start`, `score`, `hint`, `level`, `h1`, `avatar`, `stat`, `buy` в речи — только из кода экранов и данных страниц. В причинах S8 имён нет вовсе («bu nom»), `sayHide` не нужен.
10. **Риски длины на 360×640:**
    - S2 `steps[0]` — ~70 слов, в норме;
    - печатные `C.s5.rounds[*].goal` и `C.s8.checklist[3]` на uz длиннее ru примерно на 15% и могут уйти в две строки;
    - плашки E1 `sel` и `first` — две строки;
    - карточки S8 короткие, это одна из причин правки G.
11. **Новые слова** — draft, нужна проверка узбекским методистом курса: element (в JS), document, null (ya'ni «hech narsa»), DOM deyishadi, qidiruv (вызов поиска), punktir ramka, ko'k ramka, bashorat, mos keladi, yelkasini qisadi, jonsiz tugma.

## 3. Тексты

Узбекский идёт первым, затем RU на «ты» без рода ученика, затем EN на “you”. Блоков с обрывами нет: каждый ключ дан один раз, окончательно.

### UI, JE_UI, OUT
```
UI.next → L3('DOM: querySelectorAll', 'DOM: querySelectorAll', 'DOM: querySelectorAll')
UI.nextLesson, UI.unchecked, UI.twinNext, UI.mem, UI.memEmpty, UI.conEmpty, UI.expected, UI.got, UI.finish, UI.run, UI.err — как в Уроке 11.
UI.target → L3('Kerak', 'Нужно', 'Goal')                     // ярлык пунктира на странице
UI.fileHtml / fileJs → 'index.html' / 'script.js' (печатно, без перевода)
JE_UI.elType → L3('element', 'элемент', 'element')
JE_UI.nullType → L3('hech narsa', 'ничего', 'nothing')        // правка H
OUT.redErr → L3('Qizil xato', 'Красная ошибка', 'A red error')   // как в Уроках 20–22, если понадобится

// страница меню
OUT.title → 'Kodi Run' (на всех языках)
OUT.score → L3('Ochko: 0', 'Очки: 0', 'Score: 0')
OUT.hint → L3('Darajani tanlang', 'Выбери уровень', 'Choose a level')
OUT.level1 / level2 / level3 → L3('1-daraja', 'Уровень 1', 'Level 1') · L3('2-daraja', 'Уровень 2', 'Level 2') · L3('3-daraja', 'Уровень 3', 'Level 3')
OUT.start → L3('Boshlash', 'Старт', 'Start')

// страница профиля (S8, E1)
OUT.hero → L3('Qahramon', 'Герой', 'Hero')
OUT.alt → 'Kodi' (на всех языках)
OUT.lives → L3('Jon: 3', 'Жизни: 3', 'Lives: 3')
OUT.coins → L3('Tanga: 50', 'Монеты: 50', 'Coins: 50')
OUT.buy → L3('Qilich sotib olish', 'Купить меч', 'Buy a sword')

// карточки S8
C.s8.cards → [L3('Avatar', 'Аватар', 'Avatar'), L3('Jonlar', 'Жизни', 'Lives'), L3('Tugma', 'Кнопка', 'Button')]   // правка G
```

### S1 — HOOK «Мёртвая кнопка»
```
C.s1.eyebrow → L3("Jonsiz tugma", 'Мёртвая кнопка', 'A dead button')
C.s1.ask → L3("Boshlash tugmasini bosing", 'Нажми «Старт»', 'Tap Start')
C.s1.askDone → L3('Topishmoq: document.querySelector("button") Boshlash tugmasini topadimi?', 'Загадка: document.querySelector("button") найдёт кнопку «Старт»?', 'Riddle: will document.querySelector("button") find the Start button?')
C.s1.say → L3("Kutgan kunimiz keldi: kod sahifaga yetib keldi! Mana, o'yinimizning menyusi: sarlavha, ochkolar, daraja tugmalari. Qani, Boshlash tugmasini bosib ko'ring!",
 'Вот и настал этот день: код добрался до страницы! Это меню нашей игры: заголовок, очки, кнопки уровней. Ну-ка, нажми «Старт»!',
 'The day has come: the code has reached the page! Here’s our game’s menu: the heading, the score, the level buttons. Go on, tap Start!')
C.s1.dead → L3("Hech narsa bo'lmadi. Tugma jonsiz, xuddi bir paytlar saytimdagi tugma kabi. Bir kun uni jonlantirish uchun oldin JavaScript tugmani sahifadan topib olishi kerak. Men qatorni yozib qo'ydim: tugma, demak, button. U aynan Boshlash tugmamizni topadi. Bunga shubham yo'q!",
 'Ничего не произошло. Кнопка мёртвая — как когда-то на моём сайте. Чтобы однажды её оживить, JavaScript сначала должен найти её на странице. Я уже написал строку: кнопка — значит, button. Она найдёт именно нашу кнопку «Старт». Я в этом уверен!',
 'Nothing happened. The button is dead, just like the one on my website a while ago. To bring it to life one day, JavaScript first has to find it on the page. I’ve already written the line: a button, so, button. It will find our Start button for sure. I have no doubt!')
```
В S1 не звучат «document», «querySelector» и «selektor». Строка Коди видна в `script.js`, а в `askDone` — только печатно.

### S2 — показ «JavaScript видит страницу»
```
C.s2.eyebrow → L3("JavaScript sahifani ko'radi", 'JavaScript видит страницу', 'JavaScript sees the page')
C.s2.ask → L3("Kuzatib turing: sahifada nima ko'k bo'ladi va qutiga nima tushadi?", 'Следи: что на странице станет синим и что ляжет в коробку?', 'Keep watching: what turns blue on the page, and what goes into the box?')
C.s2.askDone → L3('document.querySelector("h1") — teg, "#score" — id, ".hint" — class', 'document.querySelector("h1") — тег, "#score" — id, ".hint" — class', 'document.querySelector("h1"): a tag, "#score": an id, ".hint": a class')
C.s2.say → L3("Oldin JavaScript sahifadan biror narsani qanday topishini ko'ramiz. Va'dadagi sarlavhadan boshlaymiz. Sahifaga, xotiraga va konsolga qarab turing.",
 'Сначала посмотрим, как JavaScript находит что-то на странице. Начнём с обещанного заголовка. Следи за страницей, за «Памятью» и за консолью.',
 'First let’s see how JavaScript finds something on the page. We’ll start with the heading I promised. Watch the page, Memory and the console.')
C.s2.steps[0] → L3("document, ya'ni JavaScript ko'radigan butun sahifa: brauzer uni HTML kodidan obyekt qilib yig'ib qo'ygan. Buni DOM deyishadi. Nuqtadan keyin uning buyrug'i querySelector turibdi, xuddi console obyektidagi log kabi. Qavs ichida, qo'shtirnoqda esa selektor, xuddi CSS kodidagidek: h1. Topilgan narsa element deyiladi. U title qutisiga tushdi, sahifada esa ko'k ramkada.",
 'document — это вся страница, какой её видит JavaScript: браузер собрал её из HTML в объект. Это называют DOM. После точки — его команда querySelector, как log у console. В скобках, в кавычках — селектор, как в CSS: h1. Найденная часть страницы — элемент. Он лёг в коробку title, а на странице он в синей рамке.',
 'document is the whole page as JavaScript sees it: the browser built it from the HTML into an object. This is called the DOM. After the dot comes its command, querySelector, like log in console. In the brackets, in quotes, is a selector, just like in CSS: h1. What was found is called an element. It went into the title box, and on the page it’s in a blue frame.')
C.s2.steps[1] → L3("console.log elementni HTML kodida qanday yozilgan bo'lsa, xuddi shunday ko'rsatadi.",
 'console.log показывает элемент так, как он записан в HTML.',
 'console.log shows the element just the way it’s written in the HTML.')
C.s2.steps[2] → L3("Bu esa id selektori, xuddi CSS kodidagidek panjara belgisi bilan. Ochkolar abzasi topildi.",
 'А это селектор id — как в CSS, с решёткой. Нашёлся абзац с очками.',
 'And this is an id selector, with a hash sign, just like in CSS. The score paragraph was found.')
C.s2.steps[3] → L3("Nuqta bilan esa class selektori. Selektorlar CSS kodidagining o'zi, faqat qo'shtirnoq ichida yoziladi.",
 'А с точкой — селектор class. Селекторы те же, что в CSS, только в кавычках.',
 'And with a dot, it’s a class selector. The selectors are the same as in CSS, only written in quotes.')
C.s2.help[0] → L3("Qarang: sahifaning qaysi qismi ko'k bo'ldi va qutida nima turibdi?", 'Смотри: какая часть страницы загорелась синим и что лежит в коробке?', 'Look: which part of the page turned blue, and what’s in the box?')
C.s2.help[1] → L3("document nuqta querySelector sahifadan selektor bo'yicha elementni qidiradi va uni qaytarib beradi. Selektor — teg nomi, nuqta va class, panjara belgisi va id. Topilgan element qutiga solinadi.", 'document.querySelector ищет на странице элемент по селектору — тег, точка и class, решётка и id — и отдаёт его. Его кладут в коробку.', 'document.querySelector looks for an element on the page by its selector (a tag, a dot and a class, a hash sign and an id) and hands it back. You put it in a box.')
C.s2.help[2] → L3("Hayotda ham shunday: do'konda sotuvchiga «qizil kurtka» desangiz, u javondan topib, qo'lingizga beradi.", 'В жизни так же: говоришь продавцу «красная куртка» — он находит её на полке и даёт тебе в руки.', 'Same in life: tell a shop assistant “the red jacket”, and they find it on the shelf and hand it to you.')
```

### S3 — «Что найдёт?» (нажатие на странице)
```
C.s3.eyebrow → L3('Nimani topadi?', 'Что найдёт?', 'What will it find?')
C.s3.ask → L3("Kod topadigan elementni sahifada bosing", 'Нажми на странице элемент, который найдёт код', 'Tap the element on the page that the code will find')
C.s3.say → L3("Endi bashorat qilish sizdan! Kod qaysi elementni topishini sahifada bosib ko'rsating. Birinchi kod — mening topishmog'im.",
 'Теперь предсказываешь ты! Нажми на странице то, что найдёт код. Первый код — моя загадка.',
 'Now you make the prediction! Tap the element on the page that the code will find. The first code is my riddle.')
C.s3.right → [L3("To'ppa-to'g'ri!", 'Точно!', 'Exactly!'), L3('Aynan shu!', 'Именно он!', 'That’s the one!'), L3('Juda aniq!', 'Очень точно!', 'Spot on!')]

// R1 — разгадка: document.querySelector("button") → 1-daraja
C.s3.rounds[0].no.kodi → L3("Fikrimiz bir joydan chiqdi! Lekin querySelector bizga qaysi tugma kerakligini bilmaydi: u yuqoridan pastga yuradi va birinchi tugmada to'xtaydi.", 'Мы подумали одинаково! Но querySelector не знает, какая кнопка нам нужна: он идёт сверху вниз и останавливается на первой кнопке.', 'Great minds think alike! But querySelector doesn’t know which button we need: it goes from top to bottom and stops at the first button.')
C.s3.rounds[0].no.notFirst → L3("Bu tugma ham mos keladi, lekin undan yuqorida boshqa tugma bor. querySelector birinchisida to'xtaydi.", 'Эта кнопка подходит, но выше есть другая — querySelector останавливается на первой.', 'This button matches too, but there’s another one above it. querySelector stops at the first.')
C.s3.rounds[0].no.notBtn → L3("button selektori faqat tugmalarni qidiradi.", 'Селектор button ищет только кнопки.', 'The button selector looks only for buttons.')
C.s3.rounds[0].why → L3("Tugmalar to'rtta, querySelector esa bittasini beradi: HTML kodidagi eng yuqorisini.", 'Кнопок четыре, а querySelector отдаёт одну — самую верхнюю в HTML.', 'There are four buttons, but querySelector gives back one: the topmost in the HTML.')
C.s3.riddle → L3("Kutilmagan natija! querySelector qaysi tugmani nazarda tutganimni bilmaydi. U HTML kodini yuqoridan pastga o'qiydi va birinchi mos keladiganini oladi. Boshlash eng oxirgi tugma, navbat unga yetib kelmadi. Demak, faqat unga mos keladigan selektor kerak.",
 'Вот так поворот! querySelector не знает, какую кнопку я имел в виду. Он читает HTML сверху вниз и берёт первую подходящую. «Старт» — последняя кнопка, до неё очередь не дошла. Значит, нужен селектор, который подходит только ей.',
 'What a twist! querySelector doesn’t know which button I meant. It reads the HTML from top to bottom and takes the first match. Start is the last button, so its turn never came. That means we need a selector that matches only it.')
C.s3.rounds[0].twin.why → L3("level class nomi uchta tugmada bor, birinchisi olindi.", 'Класс level у трёх кнопок — взята первая.', 'Three buttons have the class level, and the first one was taken.')

// R2 — "#start" → Boshlash
C.s3.rounds[1].no.idOnly → L3("Panjara belgisi va start — id nomi start bo'lgan element. Sahifada u bitta: Boshlash tugmasi.", 'Решётка и start — элемент с id start, а он на странице один: это «Старт».', 'A hash sign and start means the element with the id start, and there’s only one on the page: the Start button.')
C.s3.rounds[1].why → L3("id nomi faqat bitta elementda bo'ladi. id bo'yicha aynan kerakli element topiladi.", 'id есть только у одного элемента. По id находится ровно то, что нужно.', 'An id belongs to only one element. By id you find exactly the one you need.')
C.s3.rounds[1].twin.why → L3("id nomi score bo'lgan element sahifada yagona: ochkolar abzasi.", 'Элемент с id score на странице один — абзац с очками.', 'There’s only one element with the id score: the score paragraph.')

// R3 — порядок решает: "p" после перестановки → p.hint
C.s3.rounds[2].no.order → L3("HTML qatorlari joy almashdi: endi birinchi abzas — maslahat.", 'Строки HTML поменялись местами: теперь первый абзац — подсказка.', 'The HTML lines swapped places: now the first paragraph is the hint.')
C.s3.rounds[2].no.notP → L3("p selektori faqat abzaslarni qidiradi.", 'Селектор p ищет только абзацы.', 'The p selector looks only for paragraphs.')
C.s3.rounds[2].why → L3("HTML kodida qaysi biri yuqorida bo'lsa, o'sha birinchi topiladi. Qatorlar joy almashdi, boshqasi topildi.", 'Первым найдётся то, что выше в HTML. Поменяли строки — нашлось другое.', 'Whatever is higher in the HTML is found first. The lines swapped, so something else was found.')
C.s3.rounds[2].twin.why → L3("Endi Boshlash HTML kodidagi birinchi tugma, querySelector shuni topdi.", 'Теперь «Старт» — первая кнопка в HTML, её и нашёл querySelector.', 'Now Start is the first button in the HTML, so that’s what querySelector found.')

C.s3.twinNo → L3("Qarang, kod nimani topdi.", 'Смотри, что нашёл код.', 'Look at what the code found.')     // правка D: в близнецах перед twin.why
C.s3.hints[0] → L3("querySelector qayerdan qidirishni boshlaydi? HTML kodiga qarang.", 'Откуда querySelector начинает искать? Посмотри на HTML.', 'Where does querySelector start looking? Look at the HTML.')
C.s3.hints[1] → L3("U HTML kodini yuqoridan pastga o'qiydi va birinchi mos keladigan elementda to'xtaydi.", 'Он идёт по HTML сверху вниз и останавливается на первом подходящем элементе.', 'It goes through the HTML from top to bottom and stops at the first matching element.')
C.s3.hint3 → L3("Qatorlar qaysi tartibda yonishiga qarang. Qaysi biri birinchi mos keladi?", 'Смотри, в каком порядке загораются строки. Какая подходит первой?', 'Watch the order in which the lines light up. Which one matches first?')
C.s3.ok → L3("Endi querySelector qaysi elementni olishini oldindan bilasiz: yuqoridan pastga, birinchi mos keladiganini.", 'Теперь ты заранее знаешь, что возьмёт querySelector: сверху вниз, первый подходящий.', 'Now you know in advance what querySelector will take: top to bottom, the first match.')
```

### S4 — показ «Ничего не нашлось: null»
```
C.s4.eyebrow → L3("Hech narsa topilmadi: null", 'Ничего не нашлось: null', 'Nothing found: null')
C.s4.ask → L3("Kuzatib turing: sahifada biror narsa yonadimi?", 'Следи: загорится ли что-нибудь на странице?', 'Keep watching: will anything on the page light up?')
C.s4.askDone → L3("Topilmasa — null, qizil xabar yo'q", 'Не нашлось — null, красного нет', 'Nothing found means null, with no red message')
C.s4.say → L3("Sahifada bunday narsa bo'lmasa-chi? Ko'ramiz.", 'А если на странице такого нет? Посмотрим.', 'What if the page has nothing like that? Let’s see.')
C.s4.steps[0] → L3("Hech narsa yonmadi. Konsolda null, ya'ni «hech narsa». Qizil xabar yo'q: JavaScript qidirdi, topmadi va halol «hech narsa» deb javob berdi.",
 'Ничего не загорелось. В консоли null — то есть «ничего». Красного сообщения нет: JavaScript поискал, не нашёл и честно ответил «ничего».',
 'Nothing lit up. The console shows null, which means “nothing”. There’s no red message: JavaScript searched, didn’t find anything, and honestly answered “nothing”.')
C.s4.steps[1] → L3("Panjara belgisi tushib qoldi, endi score teg selektori bo'lib qoldi. HTML kodida score degan teg yo'q, shuning uchun null.",
 'Решётку забыли — и score стал селектором тега. Тега score в HTML нет, отсюда null.',
 'The hash sign was left out, so score became a tag selector. There’s no score tag in the HTML, hence null.')
C.s4.steps[2] → L3("Bitta katta harf, va yana null: HTML kodida id nomi kichik harflar bilan yozilgan. Selektordagi nom harfma-harf bir xil bo'lishi kerak.",
 'Одна большая буква — и снова null: в HTML id написан маленькими. Имя в селекторе должно совпадать буква в букву.',
 'One capital letter, and null again: in the HTML the id is written in small letters. The name in the selector has to match letter for letter.')
C.s4.help[0] → L3("Sahifada biror narsa yondimi? Qutida nima bor?", 'Загорелось ли что-нибудь на странице? Что в коробке?', 'Did anything on the page light up? What’s in the box?')
C.s4.help[1] → L3("null — «hech narsa topilmadi» degani. Bunday nom yo'q bo'lsa, nuqta yoki panjara belgisi tushib qolsa, harflar boshqacha bo'lsa, shunday bo'ladi.", 'null значит «ничего не нашлось». Так бывает, когда такого имени нет, забыта точка или решётка, перепутаны буквы.', 'null means “nothing was found”. It happens when there’s no such name, the dot or hash sign is missing, or the letters don’t match.')
C.s4.help[2] → L3("Hayotda ham shunday: do'konda yo'q narsani so'rasangiz, sotuvchi urishmaydi, shunchaki yelkasini qisib, «yo'q» deydi.", 'В жизни так же: спросишь продавца о том, чего нет в магазине, — он не ругается, просто пожимает плечами: «нет».', 'Same in life: ask a shop assistant for something the shop doesn’t have, and they don’t get angry, they just shrug and say “no”.')
```

### S5 — «Найди нужное» (поле внутри кавычек)
```
C.s5.eyebrow → L3('Keraklisini toping', 'Найди нужное', 'Find what’s needed')
C.s5.say → L3("Endi o'zingiz topasiz! O'yinga rostdan kerak bo'lgan narsalarni topishga yordam bering.", 'Теперь находишь ты! Помоги найти то, что игре правда нужно.', 'Now you do the finding! Help find what the game really needs.')
C.s5.ph → L3('selektor', 'селектор', 'selector')

// общие причины R1 и R2 (S6 и S8 тоже берут их; правка A — без имён)
C.s5.msgs.empty → L3("Qo'shtirnoq ichiga selektor yozing.", 'Впиши селектор в кавычки.', 'Type a selector inside the quotes.')
C.s5.msgs.cyrSel → L3("Selektorda kirill harflari bor. HTML kodidagi nomlar lotin harflarida yozilgan: selektorni ham lotin harflarida yozing.", 'В селекторе русские буквы. Имена в HTML записаны латиницей — напиши селектор латинскими буквами.', 'The selector has Cyrillic letters. The names in the HTML are in English letters, so write the selector in English letters too.')
C.s5.msgs.whole → L3("Qo'shtirnoq ichiga faqat selektorni yozing: qolgani kodda allaqachon bor.", 'В кавычки впиши только селектор — остальное в коде уже есть.', 'Type only the selector inside the quotes: the rest is already in the code.')
C.s5.msgs.badSel → L3("Konsolda qizil xabar: brauzer bunday selektorni tushunmadi. Panjara belgisidan keyin darhol id nomi, nuqtadan keyin esa darhol class nomi yoziladi.", 'В консоли красное сообщение: браузер не понял такой селектор. После решётки сразу пишут имя id, после точки — сразу имя класса.', 'A red message in the console: the browser didn’t understand that selector. Right after a hash sign comes the id name, and right after a dot comes the class name.')
C.s5.msgs.noHash → L3("Bunday teg yo'q: HTML kodida bu nom id sifatida yozilgan. id nomi oldiga panjara belgisi qo'yiladi.", 'Такого тега нет: в HTML это имя записано как id. Перед именем id ставят решётку.', 'There’s no such tag: in the HTML this name is written as an id. A hash sign goes before an id name.')
C.s5.msgs.dotId → L3("Nuqta class uchun bo'ladi, bu nom esa HTML kodida id sifatida yozilgan. id oldiga panjara belgisi qo'yiladi.", 'Точка — для класса, а это имя в HTML записано как id. Перед id ставят решётку.', 'A dot is for a class, but this name is written in the HTML as an id. A hash sign goes before an id.')
C.s5.msgs.noDot → L3("Nuqtasiz bu teg selektori bo'lib qoladi, bunday teg esa yo'q. HTML kodida bu nom class sifatida yozilgan: oldiga nuqta qo'yiladi.", 'Без точки это селектор тега, а такого тега нет. В HTML это имя записано как class — перед ним ставят точку.', 'Without a dot this is a tag selector, and there’s no such tag. In the HTML this name is written as a class, so a dot goes before it.')
C.s5.msgs.hashCls → L3("Panjara belgisi id uchun bo'ladi, bu nom esa HTML kodida class sifatida yozilgan. class oldiga nuqta qo'yiladi.", 'Решётка — для id, а это имя в HTML записано как class. Перед классом ставят точку.', 'A hash sign is for an id, but this name is written in the HTML as a class. A dot goes before a class.')
C.s5.msgs.case → L3("Konsolda null. Harflar HTML kodidagidek bo'lishi kerak: katta-kichigi ham.", 'В консоли null. Буквы должны совпадать с HTML — большие и маленькие тоже.', 'The console shows null. The letters must match the HTML, capitals and small letters too.')
C.s5.msgs.wrongEl → L3("Boshqa element topildi: ko'k ramka punktir turgan joyda emas. Kerakli elementni HTML kodidan toping.", 'Нашлось другое: синяя рамка не там, где пунктир. Найди нужный элемент в HTML.', 'Something else was found: the blue frame isn’t where the dashed frame is. Find the element you need in the HTML.')
C.s5.msgs.other → L3("Konsolda boshqa natija. Punktir ramkaga va HTML kodiga qarang.", 'В консоли другой результат. Посмотри на пунктир и на HTML.', 'The console shows something else. Look at the dashed frame and the HTML.')

// R1 — кнопка «Boshlash»
C.s5.rounds[0].ask → L3("Boshlash tugmasini topadigan selektorni yozing", 'Впиши селектор, который найдёт кнопку «Старт»', 'Type a selector that will find the Start button')
C.s5.rounds[0].goal → L3("Kerak: Boshlash tugmasi qutida", 'Нужно: кнопка «Старт» в коробке', 'Goal: the Start button in the box')
C.s5.rounds[0].msgs.nullOther → L3("Hech narsa topilmadi: konsolda null. HTML kodida tugmaning id nomi qanday yozilganiga qarang.", 'Ничего не нашлось — в консоли null. Посмотри в HTML, как записан id кнопки.', 'Nothing was found: the console shows null. Look at how the button’s id is written in the HTML.')
C.s5.rounds[0].msgs.first → L3("Tugma topildi, lekin birinchisi: querySelector yuqoridagi mos keladiganini oladi. Boshlash tugmasini boshqalardan faqat uning id nomi ajratib turadi.", 'Нашлась, но первая кнопка: querySelector берёт верхнюю подходящую. Кнопку «Старт» отличает от других только её id.', 'A button was found, but it’s the first one: querySelector takes the topmost match. Only its id sets the Start button apart from the others.')
C.s5.rounds[0].hints[0] → L3("Sahifada nechta tugma bor? button selektori qaysi birini topadi?", 'Сколько кнопок на странице? Какую найдёт селектор button?', 'How many buttons are on the page? Which one will the button selector find?')
C.s5.rounds[0].hints[1] → L3("Boshlash tugmasining o'z id nomi bor: HTML kodiga qarang. id selektori panjara belgisi bilan yoziladi.", 'У кнопки «Старт» есть свой id — посмотри в HTML. Селектор id пишут с решёткой.', 'The Start button has its own id: look at the HTML. An id selector is written with a hash sign.')
C.s5.rounds[0].hints[2] → L3("Namunaga qarang: boshqa nom.", 'Посмотри на образец: другое имя.', 'Look at the example: a different name.')
C.s5.rounds[0].example → 'document.querySelector("#menu")'
C.s5.rounds[0].right → L3("Boshlash tugmasi qutida!", '«Старт» в коробке!', 'Start is in the box!')

// R2 — абзац «Darajani tanlang»
C.s5.rounds[1].ask → L3("Maslahatni topadigan selektorni yozing", 'Впиши селектор, который найдёт подсказку', 'Type a selector that will find the hint')
C.s5.rounds[1].goal → L3("Kerak: maslahat abzasi qutida", 'Нужно: абзац-подсказка в коробке', 'Goal: the hint paragraph in the box')
C.s5.rounds[1].msgs.nullOther2 → L3("Hech narsa topilmadi: konsolda null. HTML kodida maslahatning class nomi qanday yozilganiga qarang.", 'Ничего не нашлось — в консоли null. Посмотри в HTML, как записан class подсказки.', 'Nothing was found: the console shows null. Look at how the hint’s class is written in the HTML.')
C.s5.rounds[1].msgs.firstP → L3("Abzas topildi, lekin birinchisi: querySelector yuqoridagisini oladi. Kerakli abzasni uning class nomi ajratib turadi.", 'Нашёлся, но первый абзац: querySelector берёт верхний. Нужный абзац отличает его class.', 'A paragraph was found, but it’s the first one: querySelector takes the top one. Its class sets the right paragraph apart.')
C.s5.rounds[1].hints[0] → L3("Sahifada nechta abzas bor? p selektori qaysi birini topadi?", 'Сколько абзацев на странице? Какой найдёт селектор p?', 'How many paragraphs are on the page? Which one will the p selector find?')
C.s5.rounds[1].hints[1] → L3("Maslahatning class nomi bor. class selektori nuqta bilan yoziladi.", 'У подсказки есть class. Селектор класса пишут с точкой.', 'The hint has a class. A class selector is written with a dot.')
C.s5.rounds[1].hints[2] → L3("Namunaga qarang: boshqa nom.", 'Посмотри на образец: другое имя.', 'Look at the example: a different name.')
C.s5.rounds[1].example → 'document.querySelector(".title")'
C.s5.rounds[1].right → L3("Maslahat qutida!", 'Подсказка в коробке!', 'The hint is in the box!')
C.s5.ok → L3("Ikkala qism ham topildi: biri id bo'yicha, biri class bo'yicha.", 'Обе части нашлись — по id и по классу.', 'Both parts were found: one by id, one by class.')
```
Как причины правдивы на любом вводе:
- `noHash`, `dotId`, `noDot`, `hashCls` проверяются по именам страницы: тега `start` / `hint` / `level` нет, `start` — id, `hint` и `level` — class;
- `case` срабатывает только когда в нижнем регистре вышел бы верный селектор;
- `first` и `firstP` — только на первой кнопке и на первом абзаце, найденном не по id;
- `badSel` — только на сообщении Chrome «is not a valid selector».

### S6 — «Собери поиск»
```
C.s6.eyebrow → L3("Qidiruvni yig'ing", 'Собери поиск', 'Build the search')
C.s6.ask → L3("JavaScript daraja tugmasini qanday topishini yig'ing", 'Собери, как JavaScript найдёт кнопку уровня', 'Build how JavaScript will find a level button')
C.s6.goal → L3("Kerak: daraja tugmasi qutida", 'Нужно: кнопка уровня в коробке', 'Goal: a level button in the box')
C.s6.say → L3("Endi qidiruvni bo'lakchalardan yig'amiz. Ehtiyot bo'ling: bo'lakchalar orasida qopqonlar bor.", 'Теперь соберём поиск из кусочков. Осторожно: среди кусочков есть ловушки.', 'Now let’s build the search from pieces. Careful: some of the pieces are traps.')
C.s6.msgs.docCase → L3("JavaScript katta va kichik harflarni farqlaydi: sahifa — kichik harf bilan yozilgan document.", 'JavaScript различает большие и маленькие буквы: страница — document с маленькой буквы.', 'JavaScript tells capital and small letters apart: the page is document, with a small letter.')
C.s6.msgs.consoleObj → L3("console — bu konsol, sahifa emas. Sahifani document biladi.", 'console — это консоль, а не страница. Страницу знает document.', 'console is the console, not the page. document knows the page.')
C.s6.msgs.p1 → L3("Sahifani kim biladi?", 'Кто знает страницу?', 'Who knows the page?')
C.s6.msgs.qsCase → L3("Buyruq nomida S harfi katta: querySelector.", 'В имени команды буква S большая: querySelector.', 'In the command’s name the S is a capital: querySelector.')
C.s6.msgs.log → L3("log konsolga yozadi, sahifadan qidirmaydi. Qidiradigan buyruq — querySelector.", 'log пишет в консоль, а не ищет на странице. Ищет querySelector.', 'log writes to the console; it doesn’t search the page. querySelector does the searching.')
C.s6.msgs.p2 → L3("Qaysi buyruq sahifadan qidiradi?", 'Какая команда ищет на странице?', 'Which command searches the page?')
C.s6.msgs.noQuotes → L3("Qo'shtirnoqsiz level JavaScript uchun quti nomi bo'lib qoladi. Selektor qo'shtirnoq ichida yoziladi.", 'Без кавычек level для JavaScript — имя коробки. Селектор пишут в кавычках.', 'Without quotes, level is a box name to JavaScript. A selector is written in quotes.')
C.s6.msgs.noDot → = C.s5.msgs.noDot
C.s6.msgs.hashCls → = C.s5.msgs.hashCls
C.s6.msgs.p3 → L3("Nimani qidiramiz? Qo'shtirnoq ichidagi selektorni.", 'Что искать? Селектор в кавычках.', 'What do we search for? A selector in quotes.')
C.s6.hintLit → L3("Yonib turgan bo'lakchani bosing.", 'Нажми подсвеченный кусочек.', 'Tap the highlighted piece.')     // как в Уроках 19–22
C.s6.hints[0] → L3("Sahifani kim biladi? Qaysi buyruq qidiradi? Nimani qidiramiz?", 'Кто знает страницу? Какая команда ищет? Что искать?', 'Who knows the page? Which command searches? What do we search for?')
C.s6.hints[1] → L3("document, keyin nuqta va querySelector, keyin qavs ichida qo'shtirnoqdagi class selektori.", 'document, потом точка и querySelector, потом в скобках селектор класса в кавычках.', 'document, then a dot and querySelector, then a class selector in quotes inside the brackets.')
C.s6.hints[2] → L3("Namunaga qarang: boshqa nom.", 'Посмотри на образец: другое имя.', 'Look at the example: a different name.')
C.s6.example → 'document.querySelector(".coin")'
C.s6.ok → L3("Uchta daraja tugmasidan qutiga birinchisi tushdi: querySelector aynan shunday ishlaydi.", 'Из трёх кнопок уровней в коробке первая — querySelector работает именно так.', 'Of the three level buttons, the first went into the box: that’s exactly how querySelector works.')
```

### S7 — «Найди и почини»
```
C.s7.eyebrow → L3('Menyuni tuzating', 'Почини меню', 'Fix the menu')
C.s7.ask → L3("Buzuq qatorni bosing, keyin tuzatishni tanlang", 'Нажми сломанную строку, потом выбери исправление', 'Tap the broken line, then pick the fix')
C.s7.askFix → L3("To'g'ri tuzatishni tanlang", 'Выбери верное исправление', 'Pick the right fix')
C.s7.say → L3("O'yin menyusiga yana uchta qidiruv yozdim, uchalasi ham ishlamayapti. Har birida buzuq qatorni topib, tuzating.", 'Я дописал в меню игры ещё три поиска — и ни один не работает. Найди в каждом сломанную строку и почини.', 'I added three more searches to the game menu, and none of them work. Find the broken line in each one and fix it.')
C.s7.right → [L3('Ilib oldingiz!', 'Поймана!', 'Caught it!'), L3("Ko'zingiz o'tkir!", 'Зоркий глаз!', 'Sharp eyes!'), L3('Shunisi edi!', 'Вот она!', 'That’s the one!')]

// R1 — красная ошибка: querySelector(#start)
C.s7.r1say → L3("Konsol qizil. Qaysi qator buzilgan?", 'Консоль красная. Какая строка сломана?', 'The console is red. Which line is broken?')
C.s7.rounds[0].goal → L3("Kerak: Boshlash tugmasi qutida", 'Нужно: кнопка «Старт» в коробке', 'Goal: the Start button in the box')
C.s7.rounds[0].fixNo.noHash → L3("Qizil xabar yo'qoldi, lekin konsolda null: panjara belgisi tushib qoldi.", 'Красное ушло, но в консоли null: потерялась решётка.', 'The red message is gone, but the console shows null: the hash sign got lost.')
C.s7.rounds[0].fixNo.oneQuote → L3("Qo'shtirnoq ochildi, lekin yopilmadi: konsol yana qizil.", 'Кавычку открыли, но не закрыли — консоль снова красная.', 'The quote was opened but not closed: the console is red again.')
C.s7.rounds[0].why → L3("Qo'shtirnoqsiz JavaScript selektorni o'z kodi deb o'yladi va tushunmadi. Selektor — matn, u qo'shtirnoq ichida turadi.", 'Без кавычек JavaScript принял селектор за свой код и не понял его. Селектор — это текст: он стоит в кавычках.', 'Without quotes, JavaScript took the selector for its own code and didn’t understand it. A selector is text: it goes in quotes.')
C.s7.rounds[0].hint1 → L3("Qizil xabar qaysi qatorni ko'rsatyapti?", 'Какую строку называет красное сообщение?', 'Which line does the red message point to?')
C.s7.rounds[0].hint2 → L3("querySelector qavsiga nima yoziladi va u nimaning ichida turadi?", 'Что пишут в скобках у querySelector — и в чём?', 'What goes in querySelector’s brackets, and what is it wrapped in?')

// R2 — тихий null: ".Hint"
C.s7.r2say → L3("Qizil xabar yo'q, lekin maslahat qutiga tushmadi. Nosozlik qayerda?", 'Красного нет, а подсказка в коробку не попала. Где поломка?', 'No red message, but the hint didn’t get into the box. Where’s the bug?')
C.s7.rounds[1].goal → L3("Kerak: maslahat abzasi qutida", 'Нужно: абзац-подсказка в коробке', 'Goal: the hint paragraph in the box')
C.s7.rounds[1].fixNo.tag → L3("Endi hint teg sifatida qidirilyapti: yana null.", 'Теперь hint ищут как тег — снова null.', 'Now hint is being searched for as a tag: null again.')
C.s7.rounds[1].fixNo.hash → L3("hint — class nomi, id emas: yana null.", 'hint — class, а не id. Снова null.', 'hint is a class name, not an id: null again.')
C.s7.rounds[1].msgOk → L3("Bu qator to'g'ri: u qutida nima borligini ko'rsatadi. Konsoldagi null qidiruv hech narsa topmaganini bildiradi.", 'Эта строка верна: она показывает, что в коробке. null в консоли значит, что поиск ничего не нашёл.', 'This line is right: it shows what’s in the box. The null in the console means the search found nothing.')
C.s7.rounds[1].why → L3("Qizil xabar yo'q edi, lekin qidiruv hech narsa topmadi: HTML kodida class nomi kichik harflar bilan yozilgan.", 'Красного не было, но поиск не нашёл ничего: в HTML class написан маленькими буквами.', 'There was no red message, but the search found nothing: in the HTML the class is written in small letters.')
C.s7.rounds[1].hint1 → L3("Qizil xabar yo'q, konsolda esa null. Bu nimani bildiradi?", 'Красного нет, а в консоли null. Что это значит?', 'No red message, and null in the console. What does that mean?')
C.s7.rounds[1].hint2 → L3("Selektordagi va HTML kodidagi class nomini harfma-harf solishtiring.", 'Сравни имя класса в селекторе и в HTML буква за буквой.', 'Compare the class name in the selector and in the HTML letter by letter.')

// R3 — красная ошибка: document.queryselector
C.s7.r3say → L3("Yana qizil xabar. Bu safar nima buzildi?", 'Снова красное. Что сломалось на этот раз?', 'Red again. What broke this time?')
C.s7.rounds[2].goal → L3("Kerak: sarlavha qutida", 'Нужно: заголовок в коробке', 'Goal: the heading in the box')
C.s7.rounds[2].fixNo.doc → L3("Endi document katta harf bilan boshlandi: JavaScript bunday nomni bilmaydi.", 'Теперь большая буква у document — такого имени JavaScript не знает.', 'Now document starts with a capital letter: JavaScript doesn’t know that name.')
C.s7.rounds[2].fixNo.quotes → L3("Qo'shtirnoqsiz h1 quti nomi bo'lib qoldi, bunday quti esa yo'q.", 'Без кавычек h1 — имя коробки, а такой коробки нет.', 'Without quotes, h1 became a box name, and there’s no such box.')
C.s7.rounds[2].why → L3("document obyektida kichik s bilan yozilgan queryselector degan buyruq yo'q. Buyruq nomi harfma-harf yoziladi: querySelector, S harfi katta.", 'У document нет команды queryselector с маленькой s. Имя команды пишут буква в букву: querySelector, S большая.', 'document has no command called queryselector with a small s. A command’s name is written letter for letter: querySelector, with a capital S.')
C.s7.rounds[2].hint1 → L3("Qizil xabar qaysi qatorni ko'rsatyapti?", 'Какую строку называет красное сообщение?', 'Which line does the red message point to?')
C.s7.rounds[2].hint2 → L3("Buyruq nomini dars boshidagi kod bilan solishtiring: qaysi harflar katta?", 'Сравни имя команды с кодом в начале урока: какие буквы большие?', 'Compare the command’s name with the code from the start of the lesson: which letters are capitals?')

C.s7.below, C.s7.hint3Line, C.s7.hint3 → как в Уроке 11
C.s7.ok → L3("Uchala qidiruv ham o'z elementini topdi!", 'Починено: все три поиска находят своё!', 'All three searches find their element now!')
```
`below` правдив: в R1 при SyntaxError строка 2 не выполняется, в R3 после ошибки выполнения на строке 1 — тоже. `msgOk` R2 правдив: консоль печатает `null`.

### S8 — «Найди на своей странице»
```
C.s8.eyebrow → L3("Qahramon sahifasi", 'Страница героя', 'The hero page')
C.s8.ask → L3("Kartochkadagi elementni toping va qutiga soling", 'Найди элемент с карточки и положи в коробку', 'Find the element from the card and put it in a box')
C.s8.goal → L3("Kerak: kartochkadagi element qutida", 'Нужно: элемент с карточки в коробке', 'Goal: the element from the card in the box')
C.s8.say → L3("Qahramon sahifasi sizning ixtiyoringizda, namuna yo'q! Kartochkani tanlang, qutiga nom o'ylab toping va qidiruvni to'liq yozing.",
 'Страница героя в твоих руках, образца нет! Выбери карточку, придумай имя коробки и напиши поиск целиком.',
 'The hero page is all yours, no example! Pick a card, think up a box name and write the whole search.')
C.s8.ph1 → L3('quti nomi', 'имя коробки', 'box name')
C.s8.ph2 → L3('qidiruv', 'поиск', 'search')
C.s8.checklist[0] → L3("Qutining nomi bor", 'У коробки есть имя', 'The box has a name')
C.s8.checklist[1] → L3("document.querySelector yozilgan", 'Написано document.querySelector', 'document.querySelector is written')
C.s8.checklist[2] → L3("Selektor qo'shtirnoq ichida", 'Селектор в кавычках', 'The selector is in quotes')
C.s8.checklist[3] → L3("Kartochkadagi element topildi: ko'k ramka punktirda", 'Нашёлся элемент с карточки: синяя рамка на пунктире', 'The card’s element was found: the blue frame is on the dashed one')

C.s8.msgs.empty1 → L3("Qutiga nom bering.", 'Дай коробке имя.', 'Give the box a name.')
C.s8.msgs.empty2 → L3("Tenglik belgisidan keyin qidiruvni yozing.", 'Напиши поиск после знака равно.', 'Write the search after the equals sign.')
C.s8.msgs.cyr → CYR_JS (оба поля, вне кавычек)
C.s8.msgs.cyrSel → = C.s5.msgs.cyrSel
C.s8.msgs.nameBusy → L3("Bu nom JavaScript ichida band. Qutiga boshqa nom bering.", 'Это имя в JavaScript занято. Дай коробке другое имя.', 'That name is already taken in JavaScript. Give the box another name.')
C.s8.msgs.nameBad → L3("Quti nomi lotin harflaridan iborat bo'ladi: bo'sh joysiz, belgilarsiz va raqam bilan boshlanmaydi.", 'Имя коробки — латинские буквы, без пробелов и знаков, не с цифры.', 'A box name is made of English letters: no spaces, no signs, and it doesn’t start with a digit.')
C.s8.msgs.whole2 → L3("Ikkinchi joyga faqat qidiruv yoziladi: let va quti nomi allaqachon bor.", 'Во второе место — только поиск: let и имя уже есть.', 'Only the search goes in the second spot: let and the name are already there.')
C.s8.msgs.noQs → L3("Sahifadan topish uchun: document, nuqta, querySelector va qavs ichida qo'shtirnoqdagi selektor.", 'Чтобы найти на странице: document, точка, querySelector и в скобках селектор в кавычках.', 'To find something on the page: document, a dot, querySelector, and a selector in quotes inside the brackets.')
C.s8.msgs.noQuotesSel → L3("Selektor qo'shtirnoqsiz yozilgan, JavaScript uni tushunmadi. Selektor qo'shtirnoq ichida yoziladi.", 'Селектор без кавычек — JavaScript его не понял. Селектор пишут в кавычках.', 'The selector has no quotes, so JavaScript didn’t understand it. A selector is written in quotes.')
C.s8.msgs.syntax → L3("JavaScript qatorni tushunmadi. Qavslar va qo'shtirnoqlar juft-juft turganini tekshiring.", 'JavaScript не понял строку. Проверь, что скобки и кавычки стоят парами.', 'JavaScript didn’t understand the line. Check that the brackets and quotes come in pairs.')
C.s8.msgs.docCase → = C.s6.msgs.docCase
C.s8.msgs.noQuotes2 → L3("Qavs ichida qo'shtirnoqsiz so'z turibdi: JavaScript uni quti nomi deb o'yladi. Selektor qo'shtirnoq ichida yoziladi.", 'В скобках слово без кавычек — JavaScript принял его за имя коробки. Селектор пишут в кавычках.', 'There’s a word in the brackets without quotes, so JavaScript took it for a box name. A selector is written in quotes.')     // правка B
C.s8.msgs.name → L3("JavaScript bunday so'zni bilmaydi. Sahifa — document, kichik harflar bilan.", 'Такого слова JavaScript не знает. Страница — document, маленькими буквами.', 'JavaScript doesn’t know that word. The page is document, in small letters.')
C.s8.msgs.qsName → L3("document obyektida bunday buyruq yo'q. querySelector harfma-harf yoziladi, S harfi katta.", 'У document нет такой команды. querySelector — буква в букву, S большая.', 'document has no such command. querySelector is written letter for letter, with a capital S.')     // только когда перед точкой document
C.s8.msgs.notDoc → L3("Sahifani document biladi: qidiruv document nuqta querySelector bilan boshlanadi.", 'Страницу знает document: поиск начинается с document.querySelector.', 'document knows the page: the search starts with document dot querySelector.')     // правка C: другая коробка перед точкой
C.s8.msgs.badSel → = C.s5.msgs.badSel
C.s8.msgs.notEl → L3("Qutiga element tushmadi. Faqat document nuqta querySelector va qavsdagi selektorni qoldiring.", 'В коробку попал не элемент. Оставь только document.querySelector(…) с селектором.', 'What went into the box isn’t an element. Leave just document dot querySelector with the selector in brackets.')
C.s8.msgs.noMark → L3("Bunday teg yo'q: bu nom HTML kodida id yoki class sifatida yozilgan. Oldiga panjara belgisi yoki nuqta qo'ying.", 'Такого тега нет: это имя записано в HTML как id или class. Поставь перед ним решётку или точку.', 'There’s no such tag: this name is written in the HTML as an id or a class. Put a hash sign or a dot before it.')
C.s8.msgs.dotId2 → L3("Bu nom HTML kodida id sifatida yozilgan. Uning oldiga nuqta emas, panjara belgisi qo'yiladi.", 'Это имя в HTML — id. Перед ним не точка, а решётка.', 'This name is an id in the HTML. A hash sign goes before it, not a dot.')
C.s8.msgs.hashCls2 → L3("Bu nom HTML kodida class sifatida yozilgan. Uning oldiga panjara belgisi emas, nuqta qo'yiladi.", 'Это имя в HTML — class. Перед ним не решётка, а точка.', 'This name is a class in the HTML. A dot goes before it, not a hash sign.')
C.s8.msgs.case → = C.s5.msgs.case
C.s8.msgs.nullOther3 → L3("Hech narsa topilmadi: konsolda null. Nomni HTML kodi bilan harfma-harf solishtiring.", 'Ничего не нашлось — в консоли null. Проверь имя по HTML буква за буквой.', 'Nothing was found: the console shows null. Check the name against the HTML letter by letter.')
C.s8.msgs.wrongEl → = C.s5.msgs.wrongEl
C.s8.msgs.other → L3("Konsolda kutilgan natija chiqmadi. To'rtta «tayyor» shartini birma-bir tekshiring.", 'В консоли не то. Проверь четыре условия «готово» по одному.', 'The console doesn’t show what’s expected. Check the four “done” conditions one by one.')
C.s8.hints[0] → L3("Nima topildi va o'sha kartochkadanmi? HTML kodiga qarang: kerakli elementda id yoki class bormi?", 'Что нашлось — и с той ли карточки? Посмотри на HTML: есть ли у нужного элемента id или class?', 'What was found, and is it from the right card? Look at the HTML: does the element you need have an id or a class?')
C.s8.hints[1] → L3("Tenglik belgisidan o'ngda: document, nuqta, querySelector, qavs ichida qo'shtirnoqdagi selektor — teg nomi, nuqta va class yoki panjara belgisi va id.", 'Справа от равно: document, точка, querySelector, в скобках селектор в кавычках — тег, точка с классом или решётка с id.', 'Right of the equals sign: document, a dot, querySelector, and a selector in quotes inside the brackets: a tag, a dot and a class, or a hash sign and an id.')
C.s8.hints[2] → L3("Namunaga qarang: boshqa sahifa, boshqa nom. Uni kartochkangizga moslang.", 'Посмотри на образец: другая страница, другое имя. Подгони под свою карточку.', 'Look at the example: a different page, a different name. Adapt it to your card.')
C.s8.example → 'let pic = document.querySelector("#photo");'
C.s8.ok → L3("Elementingiz topildi: u qutida, sahifada esa ko'k ramkada!", 'Твой элемент найден — он в коробке и в синей рамке!', 'Your element was found: it’s in the box and in a blue frame on the page!')
```
`nameBusy` для `console`: настоящий Chrome разрешил бы `let console`, но тогда сломалась бы строка 2 с `console.log`. Слово «band» (занято) остаётся правдой в смысле урока, отдельный текст не нужен.

### E1 — итог
```
C.e1.eyebrow → L3('Xulosa', 'Итог', 'Summary')
C.e1.ask → L3("Sahifadan element topish", 'Найти элемент на странице', 'Finding an element on the page')
C.e1.roles.find → L3('document.querySelector("…") — sahifadan elementni topadi', 'document.querySelector("…") — находит элемент на странице', 'document.querySelector("…") finds an element on the page')
C.e1.roles.sel → L3('"h1", ".class", "#id" — CSS kodidagi selektorlar, qo\'shtirnoq ichida', '"h1", ".class", "#id" — селекторы как в CSS, в кавычках', '"h1", ".class", "#id": selectors as in CSS, in quotes')
C.e1.roles.first → L3("Bir nechtasi mos kelsa — yuqoridagi birinchisi olinadi", 'Подходят несколько — берётся первый сверху', 'Several match: the first from the top is taken')
C.e1.roles.null → L3("Topilmasa — null, qizil xabarsiz", 'Не нашлось — null, без красного', 'Nothing found: null, with no red message')
C.e1.say[k:'riddle'] → L3("Dars boshida o'zimga juda ishongandim: button yozsam, Boshlash topiladi, deb. querySelector esa yuqoridagi birinchi tugmani oldi. Kerakli elementni faqat unga mos keladigan selektor topadi.",
 'В начале урока я был так уверен: напишу button — найдётся «Старт». А querySelector взял первую кнопку сверху. Нужный элемент находит только селектор, который подходит ему одному.',
 'At the start of the lesson I was so sure: if I write button, Start will be found. But querySelector took the first button from the top. Only a selector that matches the element alone will find it.')
C.e1.say[k:'find'] → L3("document nuqta querySelector sahifadan elementni topib, uni qutiga beradi.", 'document.querySelector находит элемент на странице и отдаёт его в коробку.', 'document dot querySelector finds an element on the page and hands it to a box.')
C.e1.say[k:'sel'] → L3("Selektorlar CSS kodidagidek: teg nomi, nuqta va class, panjara belgisi va id. Faqat qo'shtirnoq ichida yoziladi.", 'Селекторы как в CSS: тег, точка и class, решётка и id. Только в кавычках.', 'Selectors are just like in CSS: a tag, a dot and a class, a hash sign and an id. Only they’re written in quotes.')
C.e1.say[k:'first'] → L3("Bir nechta element mos kelsa, HTML kodidagi eng yuqorisi olinadi.", 'Если подходят несколько элементов, берётся самый верхний в HTML.', 'If several elements match, the topmost one in the HTML is taken.')
C.e1.say[k:'null'] → L3("Hech narsa topilmasa, null chiqadi: qizil xabarsiz, shunchaki «hech narsa».", 'Если ничего не нашлось — null: без красного, просто «ничего».', 'If nothing is found, you get null: no red message, just “nothing”.')
C.e1.say[k:'own'] → L3("Mana, qahramon sahifasida siz topgan element: u qutida, sahifada esa ko'k ramkada.", 'А вот что ты нашёл на странице героя: элемент в коробке, а на странице он в синей рамке.', 'And here’s what you found on the hero page: the element is in the box, and on the page it’s in a blue frame.')
C.e1.say[k:'ownKodi'] → L3("Mana, men topgan element: sotib olish tugmasi qutida, sahifada esa ko'k ramkada.", 'А вот что нашёл я: кнопка покупки в коробке, а на странице она в синей рамке.', 'And here’s what I found: the buy button is in the box, and on the page it’s in a blue frame.')
C.e1.say[k:null] → L3("querySelector faqat birinchisini beradi. O'yinga uchala daraja tugmasi birdan kerak bo'lsa-chi? Ularning hammasini qanday olamiz? Navbatdagi dars shu savolga javob beradi!",
 'querySelector отдаёт только первое. А если игре нужны все три кнопки уровней сразу? Как взять их все? Ответ — на следующем уроке!',
 'querySelector gives back only the first one. What if the game needs all three level buttons at once? How do we get them all? The next lesson answers that question!')
```
- `UI.nextLesson` + `UI.next` = «DOM: querySelectorAll» печатно; `p.finish` — как в курсе.
- В голосе мостика нет «querySelectorAll» и нет обещания оживить «Старт»: это Урок 27.
- `own` в RU — «что ты нашёл»: прошедшее время мужского рода говорит о роде ученика. Правильно — **«А вот что нашлось на странице героя: элемент в коробке, а на странице он в синей рамке.»** Исполнителю брать этот вариант RU.

## 4. Правки, которые меняют механику или данные (на подтверждение методисту)

**A. S5 `noHash`, `dotId`, `noDot`, `hashCls` — общие тексты без имени.** S6 (кусочки `("level")`, `("#level")`) и S8 берут их из S5. В черновике тексты называют «start» / «hint», и в S6 они были бы неправдой. Условия срабатывания прежние.

**B. S8 — свой `noQuotes2`** для ReferenceError на имени внутри скобок вызова. Текст S6 называет «level».

**C. S8 TypeError «… is not a function» делится на две причины:**
- коробка перед точкой — `document` → `qsName`;
- иначе (`console.querySelector`, `"#buy".querySelector` …) → `notDoc`.

**D. S3, близнецы:** при промахе звучит `C.s3.twinNo`, затем `twin.why`. Ключи `kodi` / `notFirst` / `idOnly` / `order` основного раунда к близнецу не применять.

**E. S5 — страница меню в исходном порядке** (`p#score` выше `p.hint`). Её меняют S3 R3 и близнец R3, поэтому при входе в S5 модель нужно сбросить. `firstP` держится на этом порядке.

**F. S1 `say` отвечает мостику Урока 22 из 22/02** («kod sahifaga yetib boradi va undagi sarlavhani topadi»), а не старой формулировке черновика. Обещанный заголовок находит S2, запуск 1. Если 22/03 изменит мостик, правится только первая фраза S1 `say` и вторая фраза S2 `say`.

**G. Карточка S8 «Birinchi ko'rsatkich» → «Jonlar»** (ru «Жизни», en “Lives”). Пунктир прежний (`p.stat` «Jon: 3»), засчитываются `.stat`, `p`, `p.stat`.

**H. `JE_UI.nullType` = «hech narsa» / «ничего» / “nothing”.** Подпись под серой коробкой `null`.

**I. Регистр на слух не различается** — проверить исполнителю по всему уроку. Ни одна реплика не опирается на разницу, которую слышно: везде сказано словами («katta harf», «S harfi katta», «kichik harflar bilan»).

**J. Проверить исполнителю по всему уроку:**
- «nol» не звучит нигде; `null` получает «ya'ni» один раз (S4 `steps[0]`), DOM звучит один раз (S2 `steps[0]`);
- `#` — «panjara belgisi», `.` — «nuqta», кавычки — «qo'shtirnoq»;
- аффикс не клеится к коду: нет «null ni», «querySelector ga», «HTML'dan», «document da». Можно «document obyektida», «HTML kodidagi», «CSS kodidagidek»;
- «xato» в речи нет, только «qizil xabar»;
- RU без рода ученика, в E1 `own` — вариант «что нашлось» (см. пометку под E1);
- тексты страниц, карточек, целей и образцов RU- и EN-урока — из `OUT` своего языка, имена class и id — английские везде;
- ни одна третья ступень (`#menu`, `.title`, `.coin`, `#photo`) не совпадает с ответом.

## 5. Сверка с решением Урока 22 (главнее раздела 3)

Агент: редактор узбекского · Область: Урок 23 JS, правка к уже сданному документу `docs/resheniya-js/urok-23/02-redaktor.md` по подтверждению `urok-22/03` (п. 4) · 04.12.2026

Документ Урока 23 я сдал до твоего сообщения. Ниже точные замены — их нужно внести в сохранённый текст. Остальное в документе не меняется.

Мостик Урока 22 сверен по `docs/resheniya-js/urok-22/03-metodist-podtverzhdenie.md`, стр. 338–340 и 361–365: код «доберётся до страницы и научится находить на ней нужное — заголовок или кнопку».

Фразы «будет управлять страницей» в сданном S1 и так не было. Но S1 не повторял обещание прямо, а S2 ссылался на «обещанный заголовок», хотя теперь обещаны «заголовок или кнопка». Поэтому меняются три места.

### 5.1. `C.s1.say` (раздел 3, S1)

Было:
```
C.s1.say → L3("Kutgan kunimiz keldi: kod sahifaga yetib keldi! Mana, o'yinimizning menyusi: sarlavha, ochkolar, daraja tugmalari. Qani, Boshlash tugmasini bosib ko'ring!",
 'Вот и настал этот день: код добрался до страницы! Это меню нашей игры: заголовок, очки, кнопки уровней. Ну-ка, нажми «Старт»!',
 'The day has come: the code has reached the page! Here’s our game’s menu: the heading, the score, the level buttons. Go on, tap Start!')
```
Стало:
```
C.s1.say → L3("O'tgan safar aytgandim: kod sahifaga yetib boradi va undan kerakli narsani topishni o'rganadi. Mana, yetib keldik! Bu o'yinimizning menyusi: sarlavha, ochkolar, daraja tugmalari. Qani, Boshlash tugmasini bosib ko'ring!",
 'В прошлый раз я обещал: код доберётся до страницы и научится находить на ней нужное. Вот мы и здесь! Это меню нашей игры: заголовок, очки, кнопки уровней. Нажми «Старт»!',
 'Last time I promised: the code would reach the page and learn to find what it needs there. And here we are! This is our game’s menu: the heading, the score, the level buttons. Tap Start!')
```
Почему так:
- RU почти дословно повторяет предложение методиста из 22/03, п. 4. Добавлено только «научится находить» — так в RU-мостике Урока 22;
- uz не начинается с «Va'da qilganimdek»: этот зачин уже занят в H2 Урока 22. Оборот «O'tgan safar aytgandim» в списках занятых зачинов 13–22 нет;
- «Kutgan kunimiz keldi» из текста ушло. В разделе 1, ответ 7 его убрать из списка новых зачинов.

### 5.2. `C.s2.say` (раздел 3, S2)

Было:
```
C.s2.say → L3("Oldin JavaScript sahifadan biror narsani qanday topishini ko'ramiz. Va'dadagi sarlavhadan boshlaymiz. Sahifaga, xotiraga va konsolga qarab turing.",
 'Сначала посмотрим, как JavaScript находит что-то на странице. Начнём с обещанного заголовка. Следи за страницей, за «Памятью» и за консолью.',
 'First let’s see how JavaScript finds something on the page. We’ll start with the heading I promised. Watch the page, Memory and the console.')
```
Стало:
```
C.s2.say → L3("Oldin JavaScript sahifadan biror narsani qanday topishini ko'ramiz. Sarlavhadan boshlaymiz. Sahifaga, xotiraga va konsolga qarab turing.",
 'Сначала посмотрим, как JavaScript находит что-то на странице. Начнём с заголовка. Следи за страницей, за «Памятью» и за консолью.',
 'First let’s see how JavaScript finds something on the page. We’ll start with the heading. Watch the page, Memory and the console.')
```
Почему так: мостик 22/03 обещает «заголовок или кнопку», а не только заголовок. Слово «обещанный» больше не точно.

### 5.3. Правка F (раздел 4)

Было: «F. S1 `say` отвечает мостику Урока 22 из 22/02 («kod sahifaga yetib boradi va undagi sarlavhani topadi»)… Если 22/03 изменит мостик, правится только первая фраза S1 `say` и вторая фраза S2 `say`.»

Стало: «F. S1 `say` повторяет мостик Урока 22 по окончательному 22/03, п. 4: код «sahifaga yetib boradi va undan kerakli narsani — sarlavha yoki tugmani — topishni o'rganadi». Предложение методиста 22/03 принято для RU, для uz — без зачина «Va'da qilganimdek». В S1 и S2 нет фразы «будет управлять страницей» и нет «обещанного заголовка». Обещание сдержано в S2 (заголовок) и S5 R1 (кнопка «Boshlash»).»

То же поправить в разделе 2, п. 1 сданного документа: ссылка «22/02» заменяется на «22/03, п. 4». Остальной текст пункта остаётся.
