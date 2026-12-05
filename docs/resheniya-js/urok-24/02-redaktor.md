Агент: редактор узбекского · Область: Урок 24 JS «DOM: querySelectorAll» (`lessons/javascript/13q2-dom-1.jsx`, n: 13, часть k: 2), этап «сценарий»
Запуск: 04.12.2026 · Версия: тексты к черновику методиста v1

**Файлы** (прочитаны, ничего не менял):
- `docs/resheniya-js/urok-24/01-metodist.md` — целиком: паспорт, дуга, H2, S1–S7, E2, payload, движок, допущения, 11 вопросов;
- `docs/resheniya-js/urok-20/03-metodist-podtverzhdenie.md` — точечно: порядок причин S7 (`byHand`, `lte`, `short1`, `count`, `hidden`), «другая ошибка → `other`», таблица прогонов после причин группы счёта;
- `docs/resheniya-js/urok-22/03-metodist-podtverzhdenie.md` — по прошлому чтению: мостик и зачины Урока 22;
- для сверки слов, ключей и зачинов — мой `urok-23/02` с правкой S1 (как рабочее решение) и `tools/css2/c2.src.jsx` (слова селекторов).

Языки: uz/ru/en · Итог: тексты готовы.
- Шесть мест черновика оказались бы неправдой на части ввода или поломали бы RU (раздел 2, п. 3–8). В разделе 3 они заменены.
- Девять правок механики и данных (раздел 4, A–I) подтверждает методист.

**Охват:**
- экраны H2, S1–S7, E2, а также `UI`, `JE_UI`, `OUT`;
- показы S1 и S3: все остановки и помощь 1-2-3;
- S2: причины на отметки трёх раундов и близнецов, `why`, `twin.why`, подсказки;
- S4: причины R1 и R2;
- S5: ключи сборки;
- S6: `fixNo`, «не та строка», `why`, подсказки трёх раундов;
- S7: все группы причин, чек-лист, карточки;
- E2: плашки, речь, мостик.

**Не проверено:**
- различает ли голос v4 turbo на слух «querySelector» и «querySelectorAll», как он читает «NodeList» и «null» рядом с «nol». Это покажет только прогон с сервисом озвучки (раздел 1, вопросы 1, 2, 4);
- вывод `tekshir.mjs`: исходника урока ещё нет, прогнать после сборки.

## 1. Ответы на вопросы методиста

**1. Как звучит `querySelectorAll`.** Пишется как есть. На слух от `querySelector` его отличает только хвост «All», а голос может его смазать. Поэтому:
- при первом упоминании (H2 `say[0]`) объясняем через «ya'ni»: «oxiridagi All, ya'ni «hammasi»»;
- **в каждой реплике, где звучат обе команды, рядом стоит смысловое слово**: «bittasini topadigan querySelector», «hammasini yig'adigan querySelectorAll». RU — «querySelector — один», «querySelectorAll — все», EN — “querySelector: one”, “querySelectorAll: all”;
- аффикс к обеим командам не клеим.

**2. NodeList.** Печатно — «NodeList», в «Памяти» подпись `JE_UI.listType`. В речи:
- один раз в S1 `steps[0]`: «Bu topilganlar ro'yxati, uni NodeList deyishadi»;
- дальше — «ro'yxat», пустой — «bo'sh ro'yxat».

Со словом карточки «Ro'yxat» из Урока 20 это не спорит: NodeList и правда ведёт себя как массив, урок на этом и держится. RU — «список», «пустой список»; EN — “list”, “empty list”.

**3. Как сказать «собрал все подходящие»:** «mos keladiganlarning hammasini yig'di». «По порядку HTML» — «HTML kodidagi tartib bilan» («HTML'dagi» не пишем: аффикс к коду).

**4. `null` против пустого списка.** Формула: «null — hech narsa; bo'sh ro'yxat — quti ham, ro'yxat ham bor, faqat ichi bo'sh».
- Здесь число ноль нужно сказать («length nolga teng»), значит «nol» звучит.
- Правило урока: **«nol» и «null» не стоят в одном предложении**. В показе-сравнении (S3 `steps[1]`) нуля нет, в реплике про length (S3 `steps[0]`) нет «null».
- Написание разное, голос прочтёт «nol» по-узбекски, а «null» по-английски.

**5. Номер на рамке** — «indeks», как в Уроке 16: «ro'yxatdagi indeksi». Порядковые слова — только про смысл («uchinchi tugma»), не про индекс.

**6. «Отметь»** — «belgilang» / «Отметь» / “Mark”. Кнопка — «Tekshirish» / «Проверить» / “Check”.

**7. Зачины.** Не повторяю обороты Уроков 13–23. Из Урока 23 заняты «O'tgan safar aytgandim», «Bunga shubham yo'q», «Fikrimiz bir joydan chiqdi», «Kutilmagan natija!», «Endi bashorat qilish sizdan!», «Endi o'zingiz topasiz!», «Dars boshida o'zimga juda ishongandim», «Navbatdagi dars shu савolga javob beradi!» и похвалы «To'ppa-to'g'ri / Aynan shu / Juda aniq», «Ilib oldingiz / Ko'zingiz o'tkir / Shunisi edi».

Новые:
- H2 `say[0]` — **«Savol ochiq qolgandi… Mana javob!»**;
- H2 `say[1]` кончается **«Mantiqan shunday-ku!»**;
- `right` — **«Fikrlashingiz ajoyib!»**;
- `wrong` — **«Ishga tushiramiz, hammasi ayon bo'ladi!»**;
- S3 `riddle` — **«Taxminim puchga chiqdi!»**;
- E2 `riddle` — **«Qanchalik ishongandim-a, null chiqadi deb!»**;
- S4 `say` — **«Qani, qo'lingizni sinab ko'ring!»**;
- S7 `say` — **«Do'kon sizga topshirildi»**;
- мостик кончается **«Keyingi darsda sahifa biz xohlagan gapni ayta boshlaydi!»**.

Похвалы:
- S2 — «Bittasi ham qolmadi / Hammasini topdingiz / Ro'yxat to'liq»;
- S6 — «Qo'lga tushdi / Mana sababi / Aniq topdingiz».

**8. `OUT`:**
- лавка: «Do'kon», «Tangalar: 50», «Qilich», «Qalqon», «Eliksir», «Sotib olish», «Sotish», скрытые «Kalit», «Almashish» — подходят;
- «4-daraja», «5-daraja», «Tayyor» — подходят;
- карточки «Narsalar» / «Abzaslar» / «Tugmalar» — подходят;
- RU и EN — в разделе 3. «Eliksir» / «Зелье» / “Potion” — как в `OUT` Урока 22.

**9. Название Урока 25** — uz «Sahifadagi matnni o'zgartiramiz», ru «Меняем текст на странице», en «Changing text on the page» (печатно). «textContent» нет ни в названии, ни в голосе мостика.

**10. Образы:**
- S1 — «o'qituvchidan ko'k muqovali hamma daftarlarni so'rasangiz, u birinchisini emas, hammasini bir dasta qilib beradi»;
- S3 — «bo'sh savat ham baribir savat, faqat ichida hech narsa yo'q».

Оба подходят.

**11. Аффиксы:**
- подходят «levels ro'yxatida», «ro'yxatning length xususiyati», «topilgan tugmalar» — аффикс стоит на узбекском слове;
- к `querySelectorAll`, `NodeList`, `length`, `i` не клеим: нет «length dan», «i ni», «querySelectorAll ni»;
- знак `<` по смыслу — «hisoblagich i ro'yxatdagi elementlar sonidan kichik», `<=` — «ko'pi bilan», как в Уроке 20.

## 2. Замечания к замыслу

1. **H2 отвечает мостику E1 Урока 23 из 23/02**: «querySelector faqat birinchisini beradi… Ularning hammasini qanday olamiz?». Если 23/03 изменит мостик, правится только первая фраза H2 `say[0]`.
2. **Мостик E2** обещает только, что страницу научатся менять (текст): «Keyingi darsda sahifa biz xohlagan gapni ayta boshlaydi». В голосе нет «textContent», нет классов и событий.
3. **S2 `firstOnly`, RU** («Ты отметил только первый») — это род ученика. Даю «Отмечен только первый».
4. **S2, близнецы.** Причины `extra` основных раундов к близнецам не подходят: у близнеца R1 (`.level`) «Boshlash» — кнопка, и «один из отмеченных — не кнопка» было бы неправдой. Даю общий `extraTwin` (правка B).
5. **S4 R1 и S7, группа «список пуст».** Черновик берёт `case` из Урока 23 со ссылкой «в них нет слова null». Но мой `case` в 23/02 начинается со слов «Konsolda null», а здесь консоль показывает «Darajalar: 0» (S4) или ничего (S7). Даю свой `caseList` (правка C). Остальные ключи Урока 23 (`noDot`, `hashCls`, `noMark`, `dotId2`, `hashCls2`, `badSel`, `cyrSel`, `whole`) про `null` не говорят — их можно брать ссылкой.
6. **S7, ReferenceError внутри скобок вызова → `noQuotes` (Урок 23).** `noQuotes` Урока 23 — это текст S6 с именем «level». Брать нужно общий `noQuotes2` из S8 Урока 23 (правка D).
7. **S7 TypeError «is not a function» → `qsaName`** («у document нет такой команды»). Это неправда на `console.querySelectorAll(…)`. Делю причину так же, как в Уроке 23 (правка E).
8. **S4 R1 `plusStart` и `wrongSet`.**
   - Черновик `plusStart` («селектор button взял и «Старт»») неправда на `.level, #start`. Даю текст без имени селектора.
   - Черновик `wrongSet` («рамки не на пунктирных кнопках») неправда, когда найдены уровни и ещё что-то (`h1, .level`): часть рамок на пунктире. Даю «topilganlar punktirdagilar bilan bir xil emas».
9. **S5 и S7, причины счёта** (`lte`, `byHand`, `short1`, `count`, `hidden`). Даю свои тексты про элементы страницы, а не ссылки на Урок 20: там тексты о массиве и его вещах, а здесь список собирает страница, и меняется именно она. Условия прежние (правка F).
10. **RU без рода ученика** проверен во всех строках. Род есть только у Коди («я был уверен», «я ждал»). E2 `own` — «Вот что собрано в лавке», без «ты собрал».
11. **Ввод ученика не звучит.** Имена `level`, `start`, `item`, `buy`, тексты кнопок и вещей в речи — только из кода экранов и `OUT`. В причинах S7 имён нет вовсе, `sayHide` не нужен.
12. **Риски длины на 360×640:**
    - строка `NodeList(3) [button.level, button.level, button.level]` в мини-консолях H2 и в консоли — прокрутка вбок, как решил методист;
    - печатные `C.s4.rounds[0].goal`, `C.s7.checklist[2]` и `[3]` на uz длиннее ru примерно на 15%, будет две строки;
    - плашки E2 `loop` и `empty` — две строки.
13. **Новые слова** — draft, нужна проверка узбекским методистом курса: topilganlar ro'yxati, NodeList deyishadi, bo'sh ro'yxat, belgilang, mos keladiganlarning hammasini yig'di, bir dasta, puchga chiqdi, topshirildi.

## 3. Тексты

Узбекский идёт первым, затем RU на «ты» без рода ученика, затем EN на “you”. Каждый ключ дан один раз, окончательно.

### UI, JE_UI, OUT
```
UI.next → L3("Sahifadagi matnni o'zgartiramiz", 'Меняем текст на странице', 'Changing text on the page')
UI.check → L3('Tekshirish', 'Проверить', 'Check')            // S2
UI.target → L3('Kerak', 'Нужно', 'Goal')                     // как в Уроке 23
UI.nextLesson, UI.unchecked, UI.twinNext, UI.mem, UI.memEmpty, UI.conEmpty, UI.expected, UI.got, UI.finish, UI.run, UI.err — как в Уроке 11.
UI.runs → L3('{n} ta element', '{n} элем.', '{n} items')       // заголовок прогона в таблице; {n} — из данных страницы
JE_UI.listType → 'NodeList' (на всех языках)
JE_UI.len, JE_UI.elType, JE_UI.nullType → как в Уроках 17 и 23
OUT.done → L3('Tayyor', 'Готово', 'Done')

// страница меню — OUT Урока 23 без изменений; для скрытого прогона S5:
OUT.level4 / level5 → L3('4-daraja', 'Уровень 4', 'Level 4') · L3('5-daraja', 'Уровень 5', 'Level 5')

// лавка (S7, E2)
OUT.shop → L3("Do'kon", 'Лавка', 'Shop')
OUT.coins → L3('Tangalar: 50', 'Монеты: 50', 'Coins: 50')
OUT.sword / shield / potion → L3('Qilich', 'Меч', 'Sword') · L3('Qalqon', 'Щит', 'Shield') · L3('Eliksir', 'Зелье', 'Potion')
OUT.key → L3('Kalit', 'Ключ', 'Key')                          // скрытый прогон «Narsalar», «Abzaslar»
OUT.buyBtn / sellBtn → L3('Sotib olish', 'Купить', 'Buy') · L3('Sotish', 'Продать', 'Sell')
OUT.tradeBtn → L3('Almashish', 'Обменять', 'Trade')           // скрытый прогон «Tugmalar»

// карточки S7
C.s7.cards → [L3('Narsalar', 'Вещи', 'Things'), L3('Abzaslar', 'Абзацы', 'Paragraphs'), L3('Tugmalar', 'Кнопки', 'Buttons')]
```

### H2 — «Все сразу»
```
C.h2.eyebrow → L3('Hammasi birdan', 'Все сразу', 'All at once')
C.h2.ask → L3('Taxmin qiling: konsolda nima chiqadi?', 'Угадай: что появится в консоли?', 'Guess: what will the console show?')
C.h2.askDone → L3('Topishmoq: hech narsa topilmasa, querySelectorAll null beradimi?', 'Загадка: если ничего не нашлось, querySelectorAll даст null?', 'Riddle: if nothing is found, will querySelectorAll give null?')
C.h2.opts — печатно, мини-консоли: 0 <button class="level">1-daraja</button> · 1 NodeList(3) [button.level, button.level, button.level] · 2 три строки-элемента · 3 null (тексты кнопок — из OUT)
C.h2.right → L3('Fikrlashingiz ajoyib!', 'Отлично соображаешь!', 'Great thinking!')
C.h2.wrong → L3("Ishga tushiramiz, hammasi ayon bo'ladi!", 'Запускаем — сейчас всё станет ясно!', 'Let’s run it, and everything will be clear!')
C.h2.say[0] → L3("Savol ochiq qolgandi: uchala daraja tugmasini birdan qanday olamiz? Mana javob! document obyektida yana bitta buyruq bor: querySelectorAll. Oxiridagi All, ya'ni «hammasi». U qutiga nima soladi va konsol nimani ko'rsatadi? Taxmin qiling!",
 'Вопрос остался открытым: как взять все три кнопки уровней сразу? Вот ответ! У document есть ещё одна команда — querySelectorAll. All на конце значит «все». Что она положит в коробку и что покажет консоль? Угадай!',
 'The question was left open: how do we get all three level buttons at once? Here’s the answer! document has one more command: querySelectorAll. The All at the end means “all”. What will it put in the box, and what will the console show? Take a guess!')
C.h2.say[1] → L3("Bitta qator, va uchala tugma ko'k ramkada! Qutida ro'yxat, xuddi massivdek: uchta katak, har birining indeksi bor. Qolgani ham tushunarli: sahifada bunday narsa bo'lmasa, hammasini yig'adigan querySelectorAll ham xuddi bittasini topadigan querySelector kabi null beradi. Mantiqan shunday-ku!",
 'Одна строка — и все три кнопки в синих рамках! В коробке список, совсем как массив: три ячейки, у каждой индекс. Тогда понятно и остальное: если такого на странице нет, querySelectorAll, который берёт все, даст null — как querySelector, который берёт один. Логично же!',
 'One line, and all three buttons are in blue frames! The box holds a list, just like an array: three cells, each with an index. So the rest is clear too: if the page has nothing like that, querySelectorAll, which takes them all, will give null, just like querySelector, which takes one. Makes sense, right?')
```

### S1 — показ «Все найденные — один список»
```
C.s1.eyebrow → L3("Hammasi bitta ro'yxatda", 'Все в одном списке', 'All in one list')
C.s1.ask → L3("Kuzatib turing: nechta ramka va qutida nechta katak?", 'Следи: сколько рамок и сколько ячеек в коробке?', 'Keep watching: how many frames, and how many cells in the box?')
C.s1.askDone → L3("levels — topilganlar ro'yxati: length, levels[i], for", 'levels — список найденных: length, levels[i], for', 'levels is the list of what was found: length, levels[i], for')
C.s1.say → L3("Bu qutida nima borligini va u bilan nima qilish mumkinligini ko'ramiz. Sahifaga va xotiraga qarab turing.", 'Посмотрим, что лежит в этой коробке и что с ней можно делать. Следи за страницей и за «Памятью».', 'Let’s see what’s in this box and what we can do with it. Watch the page and Memory.')
C.s1.steps[0] → L3("Bittasini topadigan querySelector birinchi tugmada to'xtagan bo'lardi. querySelectorAll esa HTML kodining oxirigacha bordi va mos keladiganlarning hammasini yig'di: yuqoridan pastga, tartib bilan. Bu topilganlar ro'yxati, uni NodeList deyishadi. Har bir tugmaning ro'yxatda indeksi bor, massivdagidek noldan boshlanadi.",
 'querySelector, который берёт один, остановился бы на первой кнопке. А querySelectorAll дошёл до конца HTML и собрал все подходящие — по порядку, сверху вниз. Это список найденных, его называют NodeList. У каждой кнопки в списке есть индекс — с нуля, как в массиве.',
 'querySelector, which takes one, would have stopped at the first button. But querySelectorAll went all the way to the end of the HTML and collected every match, in order, from top to bottom. This is the list of what was found, called a NodeList. Each button has an index in the list, starting from zero, like in an array.')
C.s1.steps[1] → L3("Massivdagidek: length nechta topilganini aytadi, levels, kvadrat qavsda ikki esa uchinchi tugma.",
 'Как с массивом: length говорит, сколько нашлось, а levels с индексом два — третья кнопка.',
 'Just like an array: length says how many were found, and levels at index two is the third button.')
C.s1.steps[2] → L3("Har bir topilgan tugmani aylanib chiqish uchun tanish for kerak: hisoblagich i ro'yxatdagi elementlar sonidan kichik.",
 'А чтобы пройти по каждой найденной кнопке — знакомый for: счётчик i меньше числа элементов в списке.',
 'To go through each button that was found, we use the familiar for: the counter i is less than the number of elements in the list.')
C.s1.steps[3] → L3("Uch aylanish, uchta tugma. Sahifada tugma nechta bo'lsa ham, sikl hammasini aylanib chiqadi.",
 'Три круга — три кнопки. Сколько бы кнопок ни было на странице, цикл пройдёт по всем.',
 'Three rounds, three buttons. However many buttons the page has, the loop goes through them all.')
C.s1.help[0] → L3("Sahifada nechta ramka bor va qutida nechta katak?", 'Сколько рамок на странице и сколько ячеек в коробке?', 'How many frames are on the page, and how many cells are in the box?')
C.s1.help[1] → L3("querySelectorAll mos keladigan hamma elementlarning ro'yxatini beradi. Unda length va indekslar bor, uni for sikli bilan aylanib chiqiladi.", 'querySelectorAll отдаёт список всех подходящих элементов. У него есть length и индексы, по нему ходят циклом for.', 'querySelectorAll gives back a list of every matching element. It has length and indexes, and you go through it with a for loop.')
C.s1.help[2] → L3("Hayotda ham shunday: o'qituvchidan ko'k muqovali hamma daftarlarni so'rasangiz, u birinchisini emas, hammasini bir dasta qilib beradi.", 'В жизни так же: попросишь учителя «все тетради с синей обложкой» — он соберёт их в одну стопку, а не даст первую попавшуюся.', 'Same in life: ask the teacher for “all the notebooks with blue covers”, and they’ll gather them into one stack instead of handing you the first one.')
```

### S2 — «Отметь всё, что найдётся»
```
C.s2.eyebrow → L3('Hammasini belgilang', 'Отметь всё', 'Mark them all')
C.s2.ask → L3("Kod topadigan hamma elementni belgilang va Tekshirish tugmasini bosing", 'Отметь всё, что найдёт код, и нажми «Проверить»', 'Mark everything the code will find, and tap Check')
C.s2.say → L3("Endi siz belgilaysiz! Sahifada bu kod topadigan hamma narsani belgilang, keyin Tekshirish tugmasini bosing.", 'Теперь отмечаешь ты! Отметь на странице всё, что найдёт этот код, и нажми «Проверить».', 'Now you do the marking! Mark everything on the page this code will find, then tap Check.')
C.s2.right → [L3('Bittasi ham qolmadi!', 'Ни одного не пропущено!', 'Not a single one missed!'), L3('Hammasini topdingiz!', 'Все найдены!', 'You found them all!'), L3("Ro'yxat to'liq!", 'Список полный!', 'The list is complete!')]

// общие причины (основные раунды и близнецы)
C.s2.msgs.firstOnly → L3("Faqat birinchisi belgilangan, bittasini topadigan querySelector shunday ishlaydi. Hammasini yig'adigan querySelectorAll to'xtamaydi va mos keladiganlarning hammasini oladi.", 'Отмечен только первый — так работает querySelector, который берёт один. querySelectorAll не останавливается и берёт все подходящие.', 'Only the first one is marked: that’s how querySelector, which takes one, works. querySelectorAll doesn’t stop and takes every match.')
C.s2.msgs.missStart → L3("Boshlash ham tugma: button selektoriga to'rttala tugma mos keladi.", '«Старт» тоже кнопка: селектору button подходят все четыре.', 'Start is a button too: all four buttons match the button selector.')     // только R1, не хватает одного «Старт», лишних нет
C.s2.msgs.miss → L3("Yana nimadir topildi: belgilanmagan ko'k ramkalarga qarang.", 'Нашлось ещё что-то: посмотри на синие рамки без отметки.', 'Something else was found: look at the blue frames with no mark.')
C.s2.msgs.extraTwin → L3("Belgilanganlardan biri bu selektorga mos kelmaydi: unda ko'k ramka yo'q.", 'Один из отмеченных не подходит под этот селектор: на нём нет синей рамки.', 'One of the marked ones doesn’t match this selector: it has no blue frame.')     // правка B: в близнецах вместо extra

// R1 — "button" (близнец ".level")
C.s2.rounds[0].extra → L3("Belgilanganlardan biri tugma emas: button selektori faqat tugmalarni topadi.", 'Один из отмеченных — не кнопка: button находит только кнопки.', 'One of the marked ones isn’t a button: button finds only buttons.')
C.s2.rounds[0].why → L3("To'rttalasi ham tugma, hammasi ro'yxatga tushdi.", 'Все четыре — кнопки, и все попали в список.', 'All four are buttons, and all of them went into the list.')
C.s2.rounds[0].twin.why → L3("level class nomi uchta tugmada bor: uchalasi ham ro'yxatda, Boshlash esa yo'q.", 'Класс level у трёх кнопок: в списке все три, а «Старта» нет.', 'Three buttons have the class level: all three are in the list, and Start isn’t.')

// R2 — "#start" (близнец "#score")
C.s2.rounds[1].extra → L3("id nomi faqat bitta elementda bo'ladi: boshqa hech narsa topilmadi.", 'id есть только у одного элемента — больше ничего не нашлось.', 'An id belongs to only one element: nothing else was found.')
C.s2.rounds[1].why → L3("Bitta element mos kelganda ham querySelectorAll ro'yxat beradi: bitta elementli ro'yxat.", 'Даже когда подходит один элемент, querySelectorAll отдаёт список — из одного.', 'Even when only one element matches, querySelectorAll gives back a list: a list of one.')
C.s2.rounds[1].twin.why → L3("id nomi score bo'lgan element bitta: ro'yxatda ham bitta.", 'Элемент с id score один — и в списке он один.', 'There’s one element with the id score, so there’s one in the list.')

// R3 — "p" (близнец ".hint")
C.s2.rounds[2].extra → L3("Belgilanganlardan biri abzas emas: p selektori faqat abzaslarni topadi.", 'Один из отмеченных — не абзац: p находит только абзацы.', 'One of the marked ones isn’t a paragraph: p finds only paragraphs.')
C.s2.rounds[2].why → L3("Abzaslar ikkita, ro'yxatda ikkalasi ham bor: HTML kodidagi tartib bilan.", 'Абзацев два — в списке оба, по порядку HTML.', 'There are two paragraphs, and both are in the list, in HTML order.')
C.s2.rounds[2].twin.why → L3("hint class nomi faqat bitta abzasda: ro'yxatda bitta element.", 'Класс hint только у одного абзаца — в списке один элемент.', 'Only one paragraph has the class hint, so the list has one element.')

C.s2.hints[0] → L3("querySelectorAll qayerda to'xtaydi?", 'Где querySelectorAll останавливается?', 'Where does querySelectorAll stop?')
C.s2.hints[1] → L3("U HTML kodini oxirigacha o'qib chiqadi va birinchisini emas, mos keladiganlarning hammasini oladi.", 'Он проходит HTML до самого конца и берёт все подходящие элементы, а не первый.', 'It goes through the HTML all the way to the end and takes every match, not just the first.')
C.s2.hint3 → L3("Qaysi qatorlar yonganiga qarang. Shunday elementlarning hammasini belgilang.", 'Смотри, какие строки загорелись. Отметь все такие элементы.', 'Look at which lines lit up. Mark all those elements.')
C.s2.ok → L3("Endi querySelectorAll nimalarni yig'ishini oldindan bilasiz: mos keladiganlarning hammasini.", 'Теперь ты заранее знаешь, что соберёт querySelectorAll: все подходящие.', 'Now you know in advance what querySelectorAll will collect: every match.')
```

### S3 — показ «Ничего не нашлось — пустой список» (разгадка)
```
C.s3.eyebrow → L3("Bo'sh ro'yxat", 'Пустой список', 'An empty list')
C.s3.ask → L3("Kuzatib turing: qutida nima bo'ladi?", 'Следи: что окажется в коробке?', 'Keep watching: what ends up in the box?')
C.s3.askDone → L3("Topilmasa: querySelector — null, querySelectorAll — NodeList []", 'Не нашлось: querySelector — null, querySelectorAll — NodeList []', 'Nothing found: querySelector gives null, querySelectorAll gives NodeList []')
C.s3.say → L3("Taxminimni tekshiramiz: sahifada yo'q narsani qidirib ko'ramiz.", 'Проверим мою догадку: поищем то, чего на странице нет.', 'Let’s test my guess: we’ll look for something the page doesn’t have.')
C.s3.riddle → L3("Taxminim puchga chiqdi! null emas, bo'sh ro'yxat: quti ham, ro'yxat ham bor, faqat ichi bo'sh. querySelectorAll har doim ro'yxat beradi, birorta ham element topmasa ham.",
 'Моя догадка лопнула! Не null, а пустой список: и коробка есть, и список есть, просто в нём ничего. querySelectorAll всегда отдаёт список — даже когда не нашёл ни одного элемента.',
 'My guess fell flat! Not null, but an empty list: there’s a box and there’s a list, it’s just empty. querySelectorAll always gives back a list, even when it finds no elements at all.')
C.s3.steps[0] → L3("Bo'sh ro'yxatning length qiymati nolga teng. Sikl bir marta ham aylanmadi, qizil xabar yo'q, sikldan keyingi qator esa ishladi.",
 'У пустого списка length равен нулю. Цикл не сделал ни круга, красного нет, а строка после цикла сработала.',
 'An empty list’s length is zero. The loop didn’t make a single round, there’s no red message, and the line after the loop ran.')
C.s3.steps[1] → L3("Farqi shunda: bittasini topadigan querySelector hech narsa topmasa null beradi, hammasini yig'adigan querySelectorAll esa bo'sh ro'yxat beradi.",
 'Вот в чём разница: querySelector, который берёт один, не найдя, отдаёт null, а querySelectorAll, который берёт все, — пустой список.',
 'Here’s the difference: querySelector, which takes one, gives null when it finds nothing, and querySelectorAll, which takes them all, gives an empty list.')
C.s3.help[0] → L3("Sahifada ramka bormi? Qutida nima bor va unda nechta katak?", 'Есть ли рамки на странице? Что в коробке и сколько в ней ячеек?', 'Are there any frames on the page? What’s in the box, and how many cells does it have?')
C.s3.help[1] → L3("Hech narsa topilmasa, querySelectorAll bo'sh ro'yxat beradi, uning length qiymati nolga teng. Bunday ro'yxat bo'yicha sikl bir marta ham aylanmaydi.", 'Не нашлось — querySelectorAll даёт пустой список с length ноль. Цикл по нему не делает ни круга.', 'If nothing is found, querySelectorAll gives an empty list with a length of zero. A loop over it makes no rounds at all.')
C.s3.help[2] → L3("Hayotda ham shunday: bo'sh savat ham baribir savat, faqat ichida hech narsa yo'q.", 'В жизни так же: пустая корзинка — всё равно корзинка, просто в ней ничего нет.', 'Same in life: an empty basket is still a basket, there’s just nothing in it.')
```
- В `steps[0]` и `help[1]` есть «nol», но нет «null».
- В `steps[1]` есть «null», но нет нуля.

### S4 — «Собери нужное»
```
C.s4.eyebrow → L3("Keraklisini yig'ing", 'Собери нужное', 'Collect what’s needed')
C.s4.say → L3("Qani, qo'lingizni sinab ko'ring! O'yinga hamma daraja tugmalari kerak, faqat ular.", 'Ну-ка, попробуй сам! Игре нужны все кнопки уровней — и только они.', 'Go on, give it a try! The game needs all the level buttons, and only them.')
C.s4.ph1 → L3('selektor', 'селектор', 'selector')
C.s4.ph2 → L3('buyruq', 'команда', 'command')

// R1 — поле в кавычках селектора
C.s4.rounds[0].ask → L3("Hamma daraja tugmalarini topadigan selektorni yozing", 'Впиши селектор, который найдёт все кнопки уровней', 'Type a selector that will find all the level buttons')
C.s4.rounds[0].goal → L3("Kerak: «Darajalar: 3», uchala daraja tugmasi", 'Нужно: «Уровней: 3» — все три кнопки уровней', 'Goal: “Levels: 3”, all three level buttons')
C.s4.rounds[0].msgs.empty → L3("Qo'shtirnoq ichiga selektor yozing.", 'Впиши селектор в кавычки.', 'Type a selector inside the quotes.')
C.s4.rounds[0].msgs.cyrSel / whole / badSel / noDot / hashCls → = Урок 23, C.s5.msgs.* (тексты без null и без имён)
C.s4.rounds[0].msgs.caseList → L3("Ro'yxat bo'sh. Harflar HTML kodidagidek bo'lishi kerak: katta-kichigi ham.", 'Список пустой. Буквы должны совпадать с HTML — большие и маленькие тоже.', 'The list is empty. The letters must match the HTML, capitals and small letters too.')     // правка C
C.s4.rounds[0].msgs.emptyOther → L3("Hech narsa topilmadi: ro'yxat bo'sh, length nolga teng. HTML kodida daraja tugmalarining class nomi qanday yozilganiga qarang.", 'Ничего не нашлось — список пустой, length ноль. Посмотри в HTML, как записан class кнопок уровней.', 'Nothing was found: the list is empty, and its length is zero. Look at how the level buttons’ class is written in the HTML.')
C.s4.rounds[0].msgs.plusStart → L3("To'rtta topildi: Boshlash tugmasi ham ro'yxatga tushib qoldi. Daraja tugmalarini faqat ularning class nomi birlashtiradi.", 'Нашлось четыре: в список попал и «Старт». Кнопки уровней объединяет только их class.', 'Four were found: Start got into the list too. Only their class ties the level buttons together.')
C.s4.rounds[0].msgs.wrongSet → L3("Topilganlar punktirdagilar bilan bir xil emas: ko'k ramkalarni punktir bilan solishtiring.", 'Найденное не совпадает с пунктиром: сравни синие рамки с пунктиром.', 'What was found doesn’t match the dashed frames: compare the blue frames with the dashed ones.')
C.s4.rounds[0].msgs.other → L3("Konsolda boshqa natija. Punktirga va HTML kodiga qarang.", 'В консоли другой результат. Посмотри на пунктир и на HTML.', 'The console shows something else. Look at the dashed frames and the HTML.')
C.s4.rounds[0].hints[0] → L3("Uchala daraja tugmasida qanday umumiy narsa bor? HTML kodiga qarang.", 'Что общего у всех трёх кнопок уровней? Посмотри в HTML.', 'What do all three level buttons have in common? Look at the HTML.')
C.s4.rounds[0].hints[1] → L3("Ularning class nomi bir xil. class selektori nuqta bilan yoziladi.", 'У них одинаковый class. Селектор класса пишут с точкой.', 'They have the same class. A class selector is written with a dot.')
C.s4.rounds[0].hints[2] → L3("Namunaga qarang: boshqa nom.", 'Посмотри на образец: другое имя.', 'Look at the example: a different name.')
C.s4.rounds[0].example → 'document.querySelectorAll(".coin")'
C.s4.rounds[0].right → L3("Uchala daraja tugmasi ro'yxatda, ortiqchasi yo'q!", 'Все три кнопки уровней в списке, лишних нет!', 'All three level buttons are in the list, nothing extra!')

// R2 — поле на месте команды
C.s4.rounds[1].ask → L3("Hamma abzaslarni topadigan buyruqni yozing", 'Впиши команду, которая найдёт все абзацы', 'Type the command that will find all the paragraphs')
C.s4.rounds[1].goal → L3("Kerak: 2, ikkala abzas", 'Нужно: 2 — оба абзаца', 'Goal: 2, both paragraphs')
C.s4.rounds[1].msgs.empty → L3("Bo'sh joyga buyruq nomini yozing.", 'Впиши имя команды в пропуск.', 'Type the command’s name into the gap.')
C.s4.rounds[1].msgs.cyr → CYR_JS
C.s4.rounds[1].msgs.whole3 → L3("Bu yerga faqat buyruq nomi yoziladi: document, qavslar va selektor allaqachon bor.", 'Сюда — только имя команды: document, скобки и селектор уже есть.', 'Only the command’s name goes here: document, the brackets and the selector are already there.')
C.s4.rounds[1].msgs.one → L3("querySelector bitta elementni beradi, birinchisini. Elementda length yo'q, shuning uchun konsolda undefined. Hammasini olish uchun querySelectorAll kerak.", 'querySelector даёт один элемент — первый. У элемента нет length, поэтому в консоли undefined. Чтобы взять все — querySelectorAll.', 'querySelector gives one element: the first. An element has no length, so the console shows undefined. To take them all, you need querySelectorAll.')
C.s4.rounds[1].msgs.qsaCase → L3("Buyruq nomi harfma-harf yoziladi: querySelectorAll, S va A harflari katta, qolganlari kichik.", 'Имя команды пишут буква в букву: querySelectorAll — S и A большие, остальные маленькие.', 'A command’s name is written letter for letter: querySelectorAll, with capital S and A and the rest small.')
C.s4.rounds[1].msgs.otherMethod → L3("Bunday buyruq ham bor, lekin bugun biz querySelectorAll buyrug'ini o'rganyapmiz: u CSS selektorlarini tushunadi.", 'Такая команда тоже есть, но сегодня мы учим querySelectorAll — он понимает селекторы CSS.', 'That command exists too, but today we’re learning querySelectorAll: it understands CSS selectors.')
C.s4.rounds[1].msgs.noMethod → L3("document obyektida bunday buyruq yo'q. Hamma elementlarni querySelectorAll topadi.", 'У document нет такой команды. Все элементы находит querySelectorAll.', 'document has no such command. querySelectorAll finds all the elements.')
C.s4.rounds[1].msgs.other → = C.s4.rounds[0].msgs.other
C.s4.rounds[1].hints[0] → L3("Nechta abzas kerak? Qaysi buyruq hammasini oladi?", 'Сколько абзацев нужно? Какая команда берёт все?', 'How many paragraphs are needed? Which command takes them all?')
C.s4.rounds[1].hints[1] → L3("querySelector bittasini, birinchisini oladi. querySelectorAll hammasini oladi.", 'querySelector — один, первый. querySelectorAll — все.', 'querySelector takes one, the first. querySelectorAll takes them all.')
C.s4.rounds[1].hints[2] → L3("Namunaga qarang: boshqa selektor.", 'Посмотри на образец: другой селектор.', 'Look at the example: a different selector.')
C.s4.rounds[1].example → 'document.querySelectorAll("li")'
C.s4.rounds[1].right → L3("Ikkala abzas ham ro'yxatda!", 'Оба абзаца в списке!', 'Both paragraphs are in the list!')
C.s4.ok → L3("Hamma daraja tugmalari ham, hamma abzaslar ham o'z ro'yxatida.", 'Все кнопки уровней и все абзацы — в своих списках.', 'All the level buttons and all the paragraphs are in their own lists.')
```
- `OUT` для строки «Darajalar: » R1 — L3('Darajalar: ', 'Уровней: ', 'Levels: '). RU «Уровней: 3» читается естественнее, чем «Уровни: 3».
- `qsaCase` правдив и на `QuerySelectorAll`: там «остальные маленькие» тоже верно.

### S5 — «Пройди по всем» (сборка)
```
C.s5.eyebrow → L3("Hammasini aylanib chiqing", 'Пройди по всем', 'Go through them all')
C.s5.ask → L3("Topilgan hamma tugmani aylanib chiqadigan siklni yig'ing", 'Собери цикл, который пройдёт по всем найденным кнопкам', 'Build a loop that goes through every button that was found')
C.s5.goal → L3("Kerak: har bir daraja tugmasi konsolda bir martadan", 'Нужно: каждая кнопка уровня в консоли по разу', 'Goal: each level button in the console once')
C.s5.say → L3("Ro'yxat bor, endi uni aylanib chiqamiz. Siklni bo'lakchalardan yig'ing.", 'Список есть — теперь пройдём по нему. Собери цикл из кусочков.', 'We have the list, now let’s go through it. Build the loop from pieces.')
C.s5.msgs.lte → L3("Ko'pi bilan belgisi bilan ortiqcha aylanish bo'ladi: oxirida undefined chiqadi.", 'С «меньше или равно» будет лишний круг — в конце выйдет undefined.', 'With at most, there’ll be an extra round, and undefined comes out at the end.')
C.s5.msgs.byHand → L3("Uch qo'lda yozilgan: tugmalar ko'paysa, sikl ularni ko'rmaydi. Sonni ro'yxatning o'zidan so'rang: length.", 'Тройка вписана руками: прибавится кнопок — цикл их не увидит. Спроси число у самого списка: length.', 'The three is typed in by hand: if more buttons appear, the loop won’t see them. Ask the list itself for the number: length.')
C.s5.msgs.p1 → L3("Nechta aylanish kerak? Nechta element topilgan bo'lsa, shuncha.", 'Сколько кругов? Столько, сколько найдено элементов.', 'How many rounds? As many as there are elements found.')
C.s5.msgs.wholeList → L3("Har aylanishda butun ro'yxat chiqadi. Bitta element kerak: indeksi i bo'lgani.", 'Каждый круг выйдет весь список. Нужен один элемент — с индексом i.', 'Every round the whole list would come out. You need one element: the one at index i.')
C.s5.msgs.zeroOnly → L3("Har aylanishda birinchi tugma chiqadi. Shu aylanishdagi tugma kerak: indeksi i bo'lgani.", 'Каждый круг выйдет первая кнопка. Нужна кнопка этого круга — с индексом i.', 'Every round the first button would come out. You need this round’s button: the one at index i.')
C.s5.msgs.idxOnly → L3("Tugma o'rniga uning indeksi chiqadi.", 'Вместо кнопки выйдет её индекс.', 'Its index would come out instead of the button.')
C.s5.msgs.p2 → L3("Har aylanishda nima chiqsin?", 'Что выводить каждый круг?', 'What should be printed each round?')
C.s5.hintLit → L3("Yonib turgan bo'lakchani bosing.", 'Нажми подсвеченный кусочек.', 'Tap the highlighted piece.')
C.s5.hints[0] → L3("Nechta aylanish kerak? Har aylanishda nima chiqsin?", 'Сколько кругов? Что выводить каждый круг?', 'How many rounds? What should be printed each round?')
C.s5.hints[1] → L3("Aylanishlar ro'yxatdagi elementlar soniga teng: hisoblagich i shu sondan kichik. Har aylanishda shu aylanishdagi element chiqadi: levels, kvadrat qavsda i.", 'Кругов столько, сколько элементов в списке: i меньше levels.length. Выводить — элемент этого круга: levels с индексом i.', 'As many rounds as there are elements in the list: i less than levels.length. Print this round’s element: levels at index i.')
C.s5.hints[2] → L3("Namunaga qarang: boshqa nomlar.", 'Посмотри на образец: другие имена.', 'Look at the example: different names.')
C.s5.example → 'for (let k = 0; k < cards.length; k++) { console.log(cards[k]); }'
C.s5.ok → L3("Sikl topilgan hamma tugmani aylanib chiqadi: uchtasini ham, beshtasini ham.", 'Цикл проходит по всем найденным кнопкам — и по трём, и по пяти.', 'The loop goes through every button found: three of them, and five as well.')
```
RU `lte` — «меньше или равно»: так знак назван в Уроке 20 RU. Узбекское «ko'pi bilan» — правило Урока 20.

### S6 — «Найди и почини» (все поломки тихие)
```
C.s6.eyebrow → L3('Qidiruvni tuzating', 'Почини поиск', 'Fix the search')
C.s6.ask → L3("Buzuq qatorni bosing, keyin tuzatishni tanlang", 'Нажми сломанную строку, потом выбери исправление', 'Tap the broken line, then pick the fix')
C.s6.askFix → L3("To'g'ri tuzatishni tanlang", 'Выбери верное исправление', 'Pick the right fix')
C.s6.say → L3("O'yinda uchta joy jimgina g'alati ishlayapti: qizil xabar yo'q, natija esa boshqacha. Nosozlikni o'zingiz toping.", 'В игре три места тихо работают не так: красного нет, а результат не тот. Найди поломку сам.', 'Three places in the game quietly act strangely: no red message, but the result is off. Find the bug on your own.')
```
В RU `say` слово «сам» обращено к ученику и даёт мужской род. Нужно **«Найди поломку!»** — исполнителю брать этот вариант.
```
C.s6.right → [L3("Qo'lga tushdi!", 'Попалась!', 'Gotcha!'), L3('Mana sababi!', 'Вот причина!', 'There’s the cause!'), L3('Aniq topdingiz!', 'Точно в цель!', 'Right on target!')]

// R1 — один элемент вместо списка
C.s6.r1say → L3("Konsolda «Darajalar: undefined». Qaysi qator aybdor?", 'В консоли «Уровней: undefined». Какая строка виновата?', 'The console says “Levels: undefined”. Which line is to blame?')
C.s6.rounds[0].goal → L3("Kerak: «Darajalar: 3»", 'Нужно: «Уровней: 3»', 'Goal: “Levels: 3”')
C.s6.rounds[0].fixNo.still → L3("Yana bitta element, elementda esa length yo'q.", 'Опять один элемент, а у элемента нет length.', 'One element again, and an element has no length.')
C.s6.rounds[0].fixNo.four → L3("Endi to'rtta: button selektori Boshlash tugmasini ham oldi.", 'Теперь четыре: button взял и «Старт».', 'Now it’s four: button took Start as well.')
C.s6.rounds[0].msgOk → L3("Bu qator to'g'ri: u ro'yxatdan length so'rayapti. Muammo boshqa joyda: qutida ro'yxat emas, bitta element.", 'Эта строка верна: она спрашивает у списка length. Беда в другом: в коробке не список, а один элемент.', 'This line is right: it asks the list for its length. The problem is elsewhere: the box holds one element, not a list.')
C.s6.rounds[0].why → L3("Bittasini topadigan querySelector bitta tugmani berdi, tugmada esa length yo'q, shuning uchun undefined. Hamma tugmalarni querySelectorAll beradi.", 'querySelector, который берёт один, отдал одну кнопку, а у кнопки нет length — отсюда undefined. Все кнопки даёт querySelectorAll.', 'querySelector, which takes one, gave back one button, and a button has no length, hence undefined. querySelectorAll gives all the buttons.')
C.s6.rounds[0].hint1 → L3("levels qutisida nima bor: bitta elementmi yoki ro'yxatmi?", 'Что лежит в коробке levels — один элемент или список?', 'What’s in the levels box: one element or a list?')
C.s6.rounds[0].hint2 → L3("Qaysi buyruq hamma elementlarni beradi?", 'Какая команда отдаёт все элементы?', 'Which command gives back all the elements?')

// R2 — пустой список
C.s6.r2say → L3("Konsolda faqat «Tayyor». Tugmalar qayerda qoldi?", 'В консоли только «Готово». Куда делись кнопки?', 'The console shows only “Done”. Where did the buttons go?')
C.s6.rounds[1].goal → L3("Kerak: uchala tugma konsolda", 'Нужно: все три кнопки в консоли', 'Goal: all three buttons in the console')
C.s6.rounds[1].fixNo.tag → L3("Endi level teg sifatida qidirilyapti: ro'yxat yana bo'sh.", 'Теперь level ищут как тег — список снова пуст.', 'Now level is being searched for as a tag: the list is empty again.')
C.s6.rounds[1].fixNo.hash → L3("level — class nomi, id emas: ro'yxat yana bo'sh.", 'level — class, а не id. Список снова пуст.', 'level is a class name, not an id: the list is empty again.')
C.s6.rounds[1].loopOk → L3("Sikl to'g'ri: ro'yxat bo'sh, shuning uchun u bir marta ham aylanmadi.", 'Цикл верный: список пустой, поэтому он не сделал ни круга.', 'The loop is right: the list is empty, so it didn’t make a single round.')
C.s6.rounds[1].bodyOk → L3("Bu qator to'g'ri: u shu aylanishdagi elementni chiqaradi.", 'Эта строка верна: выводит элемент этого круга.', 'This line is right: it prints this round’s element.')
C.s6.rounds[1].wrong → L3("Bu qator joyida: u sikl tanasini yopadi.", 'Эта строка в порядке: она закрывает тело цикла.', 'This line is fine: it closes the loop body.')
C.s6.rounds[1].doneOk → L3("Bu qator ishladi: Tayyor chiqdi. Nosozlik yuqoriroqda.", 'Эта строка сработала — «Готово» вышло. Поломка выше.', 'This line ran: Done came out. The bug is higher up.')
C.s6.rounds[1].why → L3("Qizil xabar yo'q edi: querySelectorAll hech narsa topmadi va bo'sh ro'yxat berdi. HTML kodida class nomi kichik harflar bilan yozilgan.", 'Красного не было: querySelectorAll ничего не нашёл и отдал пустой список. В HTML class написан маленькими буквами.', 'There was no red message: querySelectorAll found nothing and gave back an empty list. In the HTML the class is written in small letters.')
C.s6.rounds[1].hint1 → L3("Sikl necha marta aylandi? Qutida nechta katak bor?", 'Сколько кругов сделал цикл? Сколько ячеек в коробке?', 'How many rounds did the loop make? How many cells are in the box?')
C.s6.rounds[1].hint2 → L3("Selektordagi va HTML kodidagi class nomini harfma-harf solishtiring.", 'Сравни имя класса в селекторе и в HTML буква за буквой.', 'Compare the class name in the selector and in the HTML letter by letter.')

// R3 — лишний круг
C.s6.r3say → L3("Uchta tugma chiqdi, keyin esa undefined. U qayerdan keldi?", 'Вышли три кнопки, а потом undefined. Откуда он взялся?', 'Three buttons came out, and then undefined. Where did it come from?')
C.s6.rounds[2].goal → L3("Kerak: uchta tugma, undefined yo'q", 'Нужно: три кнопки, без undefined', 'Goal: three buttons, no undefined')
C.s6.rounds[2].fixNo.from1 → L3("Birinchi tugma yo'qoldi, undefined esa qoldi.", 'Первая кнопка пропала, а undefined остался.', 'The first button disappeared, but undefined stayed.')
C.s6.rounds[2].fixNo.short → L3("Endi oxirgi tugma chiqmadi.", 'Теперь не вышла последняя кнопка.', 'Now the last button didn’t come out.')
C.s6.rounds[2].listOk → L3("Ro'yxat to'g'ri: uchta daraja tugmasi.", 'Список верный: три кнопки уровней.', 'The list is right: three level buttons.')
C.s6.rounds[2].bodyOk → = C.s6.rounds[1].bodyOk
C.s6.rounds[2].wrong → = C.s6.rounds[1].wrong
C.s6.rounds[2].why → L3("Ko'pi bilan degan shart bilan hisoblagich uchgacha yetdi, ro'yxatda esa indeksi uch bo'lgan element yo'q. Hammasini aylanib chiqish uchun hisoblagich ro'yxatdagi elementlar sonidan kichik bo'lishi kerak.", 'С «меньше или равно» счётчик дошёл до трёх, а элемента с индексом три в списке нет. Чтобы пройти по всем, i должен быть меньше levels.length.', 'With at most, the counter reached three, and there’s no element with index three in the list. To go through them all, the counter must be less than the number of elements in the list.')
C.s6.rounds[2].hint1 → L3("Oxiridagi undefined qayerdan keldi? Shartga qarang.", 'Откуда в конце undefined? Посмотри на условие.', 'Where did the undefined at the end come from? Look at the condition.')
C.s6.rounds[2].hint2 → L3("Oxirgi tugmaning indeksi ikki. Hisoblagich qaysi songacha yetadi?", 'Индекс последней кнопки — два. До какого числа дойдёт i?', 'The last button’s index is two. What number will the counter reach?')

C.s6.below, C.s6.hint3Line, C.s6.hint3 → как в Уроке 11
C.s6.ok → L3("Uchala qidiruv yana keraklisini yig'yapti!", 'Все три поиска снова собирают то, что нужно!', 'All three searches collect what’s needed again!')
```

### S7 — «Лавка игры»
```
C.s7.eyebrow → L3("O'yin do'koni", 'Лавка игры', 'The game shop')
C.s7.ask → L3("Kartochkadagilarning hammasini yig'ing va siklda aylanib chiqing", 'Собери всё с карточки и пройди по нему циклом', 'Collect everything from the card and go through it with a loop')
C.s7.goal → L3("Kerak: kartochkadagi hamma element, har biri konsolda bir martadan", 'Нужно: все элементы с карточки, каждый в консоли по разу', 'Goal: every element from the card, each in the console once')
C.s7.say → L3("Do'kon sizga topshirildi, namuna yo'q! Kartochkani tanlang, kerakli narsalarning hammasini bitta qidiruv bilan toping va topilganlarni sikl bilan aylanib chiqing.",
 'Лавка переходит в твои руки, образца нет! Выбери карточку, найди всё нужное одним поиском и пройди по найденному циклом.',
 'The shop is yours now, no example! Pick a card, find everything you need with one search, and go through what you found with a loop.')
C.s7.ph1 → L3('quti nomi', 'имя коробки', 'box name')
C.s7.ph2 → L3('qidiruv', 'поиск', 'search')
C.s7.ph3 → L3('shart', 'условие', 'condition')
C.s7.checklist[0] → L3("Qutining nomi bor", 'У коробки есть имя', 'The box has a name')
C.s7.checklist[1] → L3("document.querySelectorAll yozilgan", 'Написано document.querySelectorAll', 'document.querySelectorAll is written')
C.s7.checklist[2] → L3("Kartochkadagi hamma narsa topildi, ortiqchasi yo'q", 'Найдено всё с карточки и ничего лишнего', 'Everything from the card was found, nothing extra')
C.s7.checklist[3] → L3("Sikl har birini bir martadan chiqaradi, yana bitta element qo'shilganda ham", 'Цикл выводит каждый по разу — и когда элементов на один больше', 'The loop prints each one once, even with one more element added')

C.s7.msgs.empty1 → L3("Qutiga nom bering.", 'Дай коробке имя.', 'Give the box a name.')
C.s7.msgs.empty2 → L3("Tenglik belgisidan keyin qidiruvni yozing.", 'Напиши поиск после знака равно.', 'Write the search after the equals sign.')
C.s7.msgs.empty3 → L3("Bo'sh joyga sikl shartini yozing.", 'Впиши условие цикла в пропуск.', 'Type the loop’s condition into the gap.')
C.s7.msgs.cyr → CYR_JS (все поля, вне кавычек)
C.s7.msgs.cyrSel / nameBusy / nameBad / whole2 / noQuotesSel / docCase / badSel / noMark / dotId2 / hashCls2 → = Урок 23, тексты из 23/02 (без null)
C.s7.msgs.noQuotes2 → = Урок 23, C.s8.msgs.noQuotes2     // правка D, не S6-текст с level
C.s7.msgs.otherMethod → = C.s4.rounds[1].msgs.otherMethod
C.s7.msgs.noQsa → L3("Hammasini yig'ish uchun: document, nuqta, querySelectorAll va qavs ichida qo'shtirnoqdagi selektor.", 'Чтобы собрать всё: document, точка, querySelectorAll и в скобках селектор в кавычках.', 'To collect everything: document, a dot, querySelectorAll, and a selector in quotes inside the brackets.')
C.s7.msgs.whole / assign / noI → = Урок 19, C.s4.rounds[1].msgs.*
C.s7.msgs.gtEq → = Урок 17 gtEq
C.s7.msgs.syntax → L3("JavaScript qatorni tushunmadi. Qidiruvni va sikl shartini tekshiring: qavslar va qo'shtirnoqlar juft-juft turishi kerak.", 'JavaScript не понял строку. Проверь поиск и условие цикла: скобки и кавычки стоят парами.', 'JavaScript didn’t understand the line. Check the search and the loop’s condition: brackets and quotes come in pairs.')
C.s7.msgs.listName → L3("Bunday nom yo'q. Shartda ro'yxat birinchi qatordagi nom bilan ataladi.", 'Такого имени нет. В условии список называется так, как в первой строке.', 'There’s no such name. In the condition, the list goes by the name from the first line.')
C.s7.msgs.name → L3("JavaScript bunday so'zni bilmaydi. Sahifa — document, kichik harflar bilan.", 'Такого слова JavaScript не знает. Страница — document, маленькими буквами.', 'JavaScript doesn’t know that word. The page is document, in small letters.')
C.s7.msgs.qsaName → L3("document obyektida bunday buyruq yo'q. querySelectorAll harfma-harf yoziladi: S va A harflari katta.", 'У document нет такой команды. querySelectorAll — буква в букву: S и A большие.', 'document has no such command. querySelectorAll is written letter for letter, with capital S and A.')     // только когда перед точкой document
C.s7.msgs.notDoc → L3("Sahifani document biladi: qidiruv document nuqta querySelectorAll bilan boshlanadi.", 'Страницу знает document: поиск начинается с document.querySelectorAll.', 'document knows the page: the search starts with document dot querySelectorAll.')     // правка E
C.s7.msgs.other → L3("Konsolda kutilgan natija chiqmadi. To'rtta «tayyor» shartini birma-bir tekshiring.", 'В консоли не то. Проверь четыре условия «готово» по одному.', 'The console doesn’t show what’s expected. Check the four “done” conditions one by one.')
C.s7.msgs.oneEl → L3("Qutida bitta element: querySelector birinchisini oldi. Hammasini yig'ish uchun querySelectorAll kerak.", 'В коробке один элемент — querySelector взял первый. Чтобы собрать все, нужен querySelectorAll.', 'The box holds one element: querySelector took the first. To collect them all, you need querySelectorAll.')
C.s7.msgs.oneNull → L3("querySelector hech narsa topmadi, qutida null. Hammasini yig'ish uchun querySelectorAll kerak.", 'querySelector ничего не нашёл — в коробке null. Чтобы собрать все, нужен querySelectorAll.', 'querySelector found nothing, so the box holds null. To collect them all, you need querySelectorAll.')
C.s7.msgs.notList → L3("Qutiga topilganlar ro'yxati tushmadi. Faqat document nuqta querySelectorAll va qavsdagi selektorni qoldiring.", 'В коробку попал не список найденного. Оставь только document.querySelectorAll(…) с селектором.', 'What went into the box isn’t a list of found elements. Leave just document dot querySelectorAll with the selector in brackets.')
C.s7.msgs.caseList → = C.s4.rounds[0].msgs.caseList     // правка C
C.s7.msgs.emptyOther2 → L3("Hech narsa topilmadi: ro'yxat bo'sh. Nomni HTML kodi bilan harfma-harf solishtiring.", 'Ничего не нашлось — список пустой. Сравни имя с HTML буква за буквой.', 'Nothing was found: the list is empty. Compare the name with the HTML letter by letter.')
C.s7.msgs.wrongSet → L3("Topilganlar kartochkadagilar bilan bir xil emas: ko'k ramkalarni punktir bilan solishtiring.", 'Найденное не совпадает с карточкой: сравни синие рамки с пунктиром.', 'What was found doesn’t match the card: compare the blue frames with the dashed ones.')
C.s7.msgs.forever / never → = Урок 19, C.s4.rounds[1].msgs.*
C.s7.msgs.byHand → L3("Son qo'lda yozilgan, elementlar soni esa sahifaga qarab o'zgaradi. Sonni ro'yxatning o'zidan so'rang: length. Jadvalga qarang.", 'Число вписано руками, а число элементов меняется вместе со страницей. Спроси его у самого списка: length. Посмотри на таблицу.', 'The number is typed in by hand, but the number of elements changes with the page. Ask the list itself: length. Look at the table.')     // правка F
C.s7.msgs.lte → L3("Ortiqcha aylanish: oxirida undefined chiqdi. Indeksi length bo'lgan element yo'q, kichik belgisi kerak. Jadvalga qarang.", 'Лишний круг: в конце вышел undefined. Элемента с индексом length нет — нужно «меньше». Посмотри на таблицу.', 'An extra round: undefined came out at the end. There’s no element with index length, so you need less than. Look at the table.')
C.s7.msgs.short1 → L3("Har safar bitta element chiqmay qoldi: shart siklni juda erta to'xtatyapti. Jadvalga qarang.", 'Каждый раз не выходит один элемент: условие останавливает цикл слишком рано. Посмотри на таблицу.', 'One element is missing every time: the condition stops the loop too early. Look at the table.')
C.s7.msgs.count → L3("Qatorlar soni topilgan elementlar soniga teng emas. Jadvalga qarang.", 'Строк не столько, сколько найдено элементов. Посмотри на таблицу.', 'The number of lines doesn’t match the number of elements found. Look at the table.')
C.s7.msgs.hidden → L3("Sahifaga yana bitta element qo'shib tekshirdik: natija boshqacha chiqdi. Jadvalga qarang.", 'Мы добавили на страницу ещё один элемент и проверили — вышло не то. Посмотри на таблицу.', 'We added one more element to the page and checked: the result was off. Look at the table.')
C.s7.hints[0] → L3("Kartochkadagi elementlarning hammasida qanday umumiy narsa bor? Uni HTML kodidan toping. Siklga nechta aylanish kerak?", 'Что общего у всех элементов с карточки? Найди это в HTML. Сколько кругов нужно циклу?', 'What do all the elements on the card have in common? Find it in the HTML. How many rounds does the loop need?')
C.s7.hints[1] → L3("Tenglik belgisidan o'ngda: document, nuqta, querySelectorAll, qo'shtirnoqdagi selektor. Shartda: hisoblagich i ro'yxatdagi elementlar sonidan kichik, ya'ni ro'yxat nomi, nuqta, length.", 'Справа от равно: document, точка, querySelectorAll, селектор в кавычках. В условии: i меньше длины списка — имя, точка, length.', 'Right of the equals sign: document, a dot, querySelectorAll, a selector in quotes. In the condition: i less than the list’s length, so the list’s name, a dot, length.')
C.s7.hints[2] → L3("Namunaga qarang: boshqa sahifa, boshqa nomlar. Uni kartochkangizga moslang.", 'Посмотри на образец: другая страница, другие имена. Подгони под свою карточку.', 'Look at the example: a different page, different names. Adapt it to your card.')
C.s7.example → 'let cards = document.querySelectorAll(".card");' · 'for (let k = 0; k < cards.length; k++) …'
C.s7.ok → L3("Ro'yxat yig'ildi: hammasi topildi va sikl har birini aylanib chiqdi, nechta bo'lsa ham!", 'Список собран: всё найдено и пройдено циклом — сколько бы элементов ни было!', 'The list is collected: everything was found and the loop went through each one, however many there are!')
```
В `C.s7.hints[1]` uz «ya'ni» стоит у обычных слов, а не у термина. По правилу «ya'ni только для ввода терминов» его нужно заменить: «…elementlar sonidan kichik: ro'yxat nomi, nuqta, length.» Исполнителю брать этот вариант.

### E2 — итог
```
C.e2.eyebrow → L3('Xulosa', 'Итог', 'Summary')
C.e2.ask → L3("Hammasini topish", 'Найти все', 'Finding them all')
C.e2.roles.all → L3('querySelectorAll("…") — mos keladiganlarning hammasi bitta ro\'yxatda', 'querySelectorAll("…") — все подходящие в одном списке', 'querySelectorAll("…"): every match in one list')
C.e2.roles.idx → L3(".length — nechta topilgani; [i] — ulardan bittasi", '.length — сколько нашлось; [i] — один из них', '.length: how many were found; [i]: one of them')
C.e2.roles.loop → L3("for (let i = 0; i < list.length; i++) — har birini", 'for (let i = 0; i < list.length; i++) — по каждому', 'for (let i = 0; i < list.length; i++): each one')
C.e2.roles.empty → L3("Topilmasa — NodeList [], length 0, null emas", 'Не нашлось — NodeList [], length 0, а не null', 'Nothing found: NodeList [], length 0, not null')
C.e2.say[k:'riddle'] → L3("Qanchalik ishongandim-a, null chiqadi deb! querySelectorAll esa har doim ro'yxat beradi, bo'sh bo'lsa ham.",
 'А я ведь был уверен, что выйдет null! А querySelectorAll всегда отдаёт список — даже пустой.',
 'And I was so sure null would come out! But querySelectorAll always gives back a list, even an empty one.')
C.e2.say[k:'all'] → L3("Hammasini yig'adigan querySelectorAll HTML kodini oxirigacha o'qiydi va mos keladiganlarning hammasini bitta ro'yxatga soladi.", 'querySelectorAll, который берёт все, читает HTML до конца и складывает все подходящие в один список.', 'querySelectorAll, which takes them all, reads the HTML to the end and puts every match into one list.')
C.e2.say[k:'idx'] → L3("Ro'yxat bilan massivdagidek ishlaymiz: length nechta topilganini aytadi, kvadrat qavsdagi indeks esa bitta elementni beradi.", 'Со списком работаем как с массивом: length говорит, сколько нашлось, а индекс в квадратных скобках даёт один элемент.', 'We work with the list like an array: length says how many were found, and an index in square brackets gives one element.')
C.e2.say[k:'loop'] → L3("Har birini aylanib chiqish uchun tanish for: hisoblagich ro'yxatdagi elementlar sonidan kichik.", 'Чтобы пройти по каждому — знакомый for: счётчик меньше числа элементов в списке.', 'To go through each one, the familiar for: the counter is less than the number of elements in the list.')
C.e2.say[k:'empty'] → L3("Hech narsa topilmasa, bo'sh ro'yxat chiqadi: qizil xabar yo'q, sikl esa bir marta ham aylanmaydi.", 'Если ничего не нашлось — пустой список: красного нет, а цикл не делает ни круга.', 'If nothing is found, you get an empty list: no red message, and the loop makes no rounds.')
C.e2.say[k:'own'] → L3("Mana, do'kondan yig'ilgan narsalar: hammasi bitta ro'yxatda, sikl esa har birini aylanib chiqdi.", 'А вот что собрано в лавке: всё в одном списке, и цикл прошёл по каждому.', 'And here’s what was collected in the shop: everything in one list, and the loop went through each one.')
C.e2.say[k:'ownKodi'] → L3("Mana, men do'kondan yig'gan narsalar: qilich, qalqon va eliksir bitta ro'yxatda, sikl esa har birini aylanib chiqdi.", 'А вот что собрал в лавке я: меч, щит и зелье в одном списке, и цикл прошёл по каждому.', 'And here’s what I collected in the shop: the sword, the shield and the potion in one list, and the loop went through each one.')
C.e2.say[k:null] → L3("Endi sahifadan kerakli hamma narsani topa olamiz. Lekin e'tibor bering: sahifaning o'zi hali bir harf ham o'zgarmadi. Uni o'yinga kerakli gapni aytishga qanday majbur qilamiz? Keyingi darsda sahifa biz xohlagan gapni ayta boshlaydi!",
 'Теперь мы умеем находить на странице всё, что нужно. Но заметь: сама страница пока не поменялась ни на букву. Как заставить её говорить то, что нужно игре? На следующем уроке страница заговорит нашими словами!',
 'Now we can find everything we need on the page. But notice: the page itself hasn’t changed by a single letter yet. How do we make it say what the game needs? Next lesson, the page will start saying what we want!')
```
- `ownKodi` — для запасной программы `.item`. Вещи в речи взяты из `OUT`, а не из ввода ученика.
- `UI.nextLesson` + `UI.next` — «Sahifadagi matnni o'zgartiramiz» печатно. В голосе мостика нет «textContent», классов и событий. Обещано только, что страница заговорит нашими словами, то есть изменится текст.
- В E2 `riddle` в uz и ru нет «nol», в `empty` нет числа.

## 4. Правки, которые меняют механику или данные (на подтверждение методисту)

**A. H2 отвечает мостику E1 Урока 23 из 23/02.** Если 23/03 изменит мостик, правится только первая фраза `C.h2.say[0]`.

**B. S2, близнецы.** Вместо `extra` основного раунда звучит `C.s2.msgs.extraTwin`. `firstOnly` и `miss` общие, `missStart` — только в основном R1. После причины — `twin.why`.

**C. `caseList` вместо `case` Урока 23** в S4 R1 (группа 5) и S7 (группа 13). В тексте `case` из 23/02 есть «Konsolda null», а здесь консоль показывает «Darajalar: 0» или ничего не показывает. Условие прежнее: в нижнем регистре вышел бы верный селектор.

**D. S7: ReferenceError на имени внутри скобок вызова → `noQuotes2` из S8 Урока 23.** Текст `noQuotes` из S6 Урока 23 называет «level».

**E. S7 TypeError «… is not a function» делится на две причины:**
- коробка перед точкой — `document` → `qsaName`;
- иначе → `notDoc`.

Так же сделано в S8 Урока 23.

**F. Свои тексты причин счёта** в S5 (`lte`, `byHand`) и S7 (`byHand`, `lte`, `short1`, `count`, `hidden`) вместо ссылок на Урок 20. Условия и порядок — как в 20/03, таблица прогонов — после каждой из них.
- `byHand` в S7 не говорит, в какую сторону ошибся счёт: при `i < 5` для трёх вещей лишние строки появляются уже в видимом прогоне, и «не увидел добавленный» было бы неправдой.

**G. Строка вывода S4 R1 и S6 R1** — `OUT.levelsLabel` = L3('Darajalar: ', 'Уровней: ', 'Levels: ').

**H. RU-варианты, которые нужно взять вместо строк из блоков раздела 3:**
- S6 `say` — «Найди поломку!» без «сам»;
- E2 `own` — «А вот что собрано в лавке»;
- S2 `firstOnly` — «Отмечен только первый».

В uz `C.s7.hints[1]` — без «ya'ni» (вариант дан под блоком S7).

**I. Проверить исполнителю по всему уроку:**
- в каждой реплике, где звучат обе команды, рядом стоят «bittasini topadigan» / «hammasini yig'adigan» (RU «который берёт один / все»);
- «nol» и «null» не стоят в одном предложении;
- NodeList назван в речи один раз (S1 `steps[0]`), «ya'ni» — один раз, у All (H2 `say[0]`);
- аффикс не клеится к коду: нет «length dan», «i ni», «querySelectorAll ni», «HTML'dagi». Можно «levels ro'yxatida», «HTML kodidagi», «document obyektida»;
- `<` по смыслу — «elementlar sonidan kichik», `<=` — «ko'pi bilan»;
- «xato» в речи нет, только «qizil xabar»;
- тексты страниц, карточек, целей и образцов RU- и EN-урока берутся из `OUT` своего языка, имена class и id — английские везде;
- ни одна третья ступень (`.coin`, `"li"`, `cards[k]`, `.card`) не совпадает с ответом. Исключение — S4 R2: там образец неизбежно показывает имя команды, как и решил методист.

## 5. Поправки по подтверждению Урока 23 (`urok-23/03`, п. 4.4)

**5.1. `caseList` → `caseA`** (п. 4.4.1). Ключ переименовывается под имя из 23/03, текст остаётся тот, что я дал. Место: S4 R1, группа «список пуст», и S7, группа 13.
```
C.s4.rounds[0].msgs.caseA → L3("Ro'yxat bo'sh. Harflar HTML kodidagidek bo'lishi kerak: katta-kichigi ham.", 'Список пустой. Буквы должны совпадать с HTML — большие и маленькие тоже.', 'The list is empty. The letters must match the HTML, capitals and small letters too.')
C.s7.msgs.caseA → = C.s4.rounds[0].msgs.caseA
```
В разделе 3 строки `C.s4.rounds[0].msgs.caseList` и `C.s7.msgs.caseList` не переносить, в разделе 4 правка C теперь про `caseA`. `case` Урока 23 («Konsolda null») в Уроке 24 не используется нигде.

**5.2. Ключи Урока 23 ссылкой** (п. 4.4.1 и 4.4.8) — тексты окончательные по 23/03. В них нет `null` и нет имён, поэтому они правдивы и при пустом списке:
- S4 R1: `cyrSel`, `whole` (S5 Урока 23), `badSel`, `noDot`, `hashCls`;
- S7: `cyrSel`, `nameBusy`, `nameBad`, `whole2`, `noQuotesSel`, `docCase`, `badSel`, `noMark`, `dotId2`, `hashCls2`.

Условие для `noDot` и `hashCls` в S4 R1 — по поправке 23/03, п. 2.1: **точное имя** `level` / `#level` (регистр поля как у `noDot` в 23/03). Остальное уходит в `caseA` или `emptyOther`.

**5.3. S7, ReferenceError** (п. 4.4.2 и 4.4.5). Порядок разбора:
- «… is not defined», неизвестное имя `Document` → `docCase`;
- «… is not defined», неизвестное имя внутри скобок вызова в ¤2 → `noQuotes2` (S8 Урока 23, без имени). `noQuotes` с «level» в Уроке 24 не используется;
- «… is not defined», неизвестное имя в ¤3 → `listName`;
- «… is not defined», иначе → `name`;
- **«Cannot access … before initialization»** (`let items = document.querySelectorAll(items)`, `i < items.length` до объявления) → `other`. Тексты `noQuotes2` и `listName` («такого имени нет») здесь были бы неправдой: коробка есть, просто ещё не готова.

**5.4. S7, TypeError «… is not a function»** (п. 4.4.3) — по образцу 23/03:
- вызов ровно `document.<имя>(…)` → `qsaName` (текст из раздела 3 без изменений);
- иначе → `notDoc` (текст из раздела 3 без изменений). Сюда попадают `console.querySelectorAll(…)`, `"…".querySelectorAll(…)`, `document.body.querySelectorAl(…)`.

Для `document.body.querySelectorAl(…)` текст `notDoc` («Sahifani document biladi: qidiruv document nuqta querySelectorAll bilan boshlanadi») правдив: поиск, которого ждёт урок, начинается с `document`.

**5.5. `otherMethod`** (п. 4.4.4):
- в Уроке 24 свой текст про `querySelectorAll`, дан в разделе 3 (`C.s4.rounds[1].msgs.otherMethod`, в S7 — ссылкой). С текстом S8 Урока 23 про `querySelector` он не спорит;
- в S7 стоит до `noQsa`: если в ¤2 есть `getElementById`, `getElementsByClassName`, `getElementsByTagName` или `getElementsByName` → `otherMethod`, иначе, если нет `queryselector` ни в каком регистре → `noQsa`;
- **условие успеха S7 дополняется:** в ¤2 есть `document.querySelectorAll(`. Без этого `document.getElementsByClassName("item")` дал бы верный набор и прошёл бы успехом, хотя чек-лист [1] требует `querySelectorAll`. `otherMethod` срабатывает раньше, текст не называет команду неверной.

**5.6. S7, не список в коробке** (по образцу 23/03, п. 2.4 `notEl`):
- элемент → `oneEl`;
- `null` → `oneNull`;
- **любое другое значение** (строка, число, `undefined`, `HTMLCollection` — если `otherMethod` её не поймал) → `notList`.

**5.7. Сброс страницы меню** (п. 4.4.6): при входе в S2, S4, S5 и S6 модель сбрасывается в исходный порядок `index.html` Урока 23 (`p#score` выше `p.hint`). Правка E Урока 23 расширена на Урок 24. На этом порядке держатся тексты S2 R3 (`why` «по порядку HTML»), `firstOnly` и ответ S6 R1. Скрытая страница S5 с «4-daraja», «5-daraja» строится от исходной.

**5.8. `JE_UI.nullType` = «hech narsa» / «ничего» / “nothing”** (п. 4.4.8). Подпись видна в S3, запуск 3, у серой коробки `one`. В документе так и стоит — ссылкой на Урок 23.

**5.9. Без изменений:**
- H2 `say[0]` отвечает мостику E1 Урока 23 — 23/03 его подтвердил (п. 4.4.8);
- правка A раздела 4 закрыта;
- карточка S8 Урока 23 «Jonlar» на Урок 24 не влияет: у лавки свои карточки «Narsalar» / «Abzaslar» / «Tugmalar».

**5.10. Что главнее для исполнителя:** `urok-23/03` > раздел 5 этого документа > раздел 4 > раздел 3 > `urok-24/01`.
