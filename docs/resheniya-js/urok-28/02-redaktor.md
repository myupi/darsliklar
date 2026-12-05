Агент: редактор узбекского · Область: Урок 28 JS «Ввод: .value и событие input» (`lessons/javascript/16q1-vvod-i-vybor.jsx`, n: 16, часть k: 1), этап «сценарий», шаг 2 «В0»
Запуск: 05.12.2026 · Версия: тексты к черновику методиста v1

**Файлы** (прочитаны, ничего не менял):
- `docs/resheniya-js/urok-28/01-metodist.md` — целиком; п. 6 — что черновик ждёт от прошлых уроков, п. 7 — вопросы ко мне;
- `docs/resheniya-js/urok-27/03-metodist-podtverzhdenie.md` — целиком. Отдельно сверены:
  - п. 3 — порядок причин и общие правила полей;
  - п. 4.4–4.5 — ключи ссылкой, мост E1 дословно, что Урок 28 может считать известным;
  - п. 5 — движок, статус, журнал, `EVENTS`;
- мой `docs/resheniya-js/urok-27/02-redaktor.md`, разделы 1–4. Взяты дословно: мост, ключи ссылкой, занятые зачины и похвалы;
- `tools/forma6/z6.src.jsx` — термин «maydon» в курсе HTML;
- `tools/js3/j3.src.jsx` — слова Урока 6: «matn», «son», «yopishadi», «qo'shtirnoqdagi o'n plyus besh — yuz besh»;
- `tools/js4/j4-engine.jsx` — панель «Hisob» / «Расчёт» / “Calculation”; «Xotira» / «Память» / “Memory” — по `tools/js2`, `js3`, `js10`.

Языки: uz/ru/en · Итог: тексты готовы.
- Одиннадцать мест черновика оказались бы неправдой на части ввода. Ещё семь расходятся с прошлыми уроками или правилами курса (раздел 2).
- Девять правок механики и данных, A–I, ждут подтверждения методиста (раздел 4).

**Охват:**
- META, `UI`, `JE_UI`, `OUT`, карточки S8;
- S1: три шага, загадка;
- S2 и S4: все остановки и помощь 1-2-3;
- S3: реакции трёх раундов, `why`, `twin.why` всех трёх близнецов, `riddle`. Подсказки раундов дописаны: в черновике их нет;
- S5: все причины трёх раундов, подсказки, `right`, `ok`;
- S6: ключи сборки по местам, подсказки, `ok`;
- S7: `fixNo`, `msgOk*`, `why`, подсказки и цели трёх раундов;
- S8: все причины до запуска, при запуске, на видимой и скрытой серии; чек-лист, цели карточек, подсказки;
- E1: плашки, речь, мост к теме выбора.

**Не проверено:**
- Как v4 turbo читает внутри узбекской фразы слова кода: «value», «input», «Number», «textContent», «placeholder», «keydown», «keyup», «greet». Отдельный риск — «nameInp»: он звучит в S8 (`noListen28`, `bareValue`, `notEl28`, `hints[1]`). Проверит только прогон с сервисом. Имена `lvl` и `nickInp` из речи я убрал.
- Вывод `tekshir.mjs`: исходника ещё нет.
- Совпадение с решениями Урока 29: H2 `h2Guess` и тексты Урока 29 ещё не написаны.

## 1. Ответы на вопросы методиста

**1. `value` поясняется один раз, в S1 `say[1]`: «maydonning value xususiyati bor, ya'ni unda hozir yozilgan matn».**
- Это единственное «ya'ni» урока.
- Дальше — «value xususiyati», «maydonda hozir turgan matn», без «ya'ni».

**2. «maydon». «Kiritish maydoni» не берём.**
- В курсе HTML так и звучало: «maydonga yozib ko'rdim», «input sahifaga maydon qo'yadi» (`tools/forma6`). «Kiritish maydoni» — книжно.
- RU — «поле» без уточнения, EN — “field”.
- «Kiritish» остаётся печатно: в названии урока и в «Kiritish jadvali».

**3. Тег и событие — в S2 `steps[0]`: «Chalkashtirmang: input — maydon tegining ham, hodisaning ham nomi. input hodisasi «maydonda nimadir o'zgardi» degani.»**
- Аффикс не клеится к `input`: «input hodisasi», «maydon tegi».

**4. «harfma-harf» — как в мосте Урока 27. Стирание — «o'chirish».**
- Звучит как «harf o'chirildi», «bitta o'chirish».
- «O'chirish» всегда стоит с «harf», поэтому не путается с «yoqib-o'chiradi» у `toggle`.
- RU — «стереть / стирание», EN — “erase”.

**5. Образ — «surat» в паре с «sim»: «value — harflarni sahifaga o'zi tortib boradigan sim emas, qator bajarilgan lahzadagi surat».**
- Провод против снимка понятен в 11 лет.
- «Bir lahzalik surat» тяжеловато. «Lahzadagi surat» звучит естественно.

**6. Пустая строка — «bo'sh matn», печатно `""`.** «Qator» остаётся строкой кода.

**7. `Number` — «matnni songa aylantiradi».** В курсе это ещё не звучало, слова «matn» и «son» взяты из Урока 6.

**8. Печатно:**
- «Hodisalar» и «Kiritish jadvali» подходят;
- `UI.tryType` «Endi o'zingiz yozib ko'ring» подходит. В RU не «попробуй сам»: у «сам» есть род. Вместо него — «Теперь попробуй напечатать что-нибудь»;
- `JE_UI.valueLine` — запись кода `value: "Kod"`, на всех языках одинаково, без перевода.
- В речи — «Hodisalar bo'limi», как «Bosishlar bo'limi» Урока 27. Шаблоны подписей S3 и мини-таблицы S8 — правки G и I.

**9. `OUT`** (полностью — раздел 3):
- серии: «Ali» / «Аня» / «Amy» и «Madina» / «Маша» / «Mia» подходят. Условие: строка `OUT.ali` — ровно три буквы во всех языках, на этом стоят тексты S3 R2 (правка H);
- «Bars» / «Барс» / “Tiger”, «Lochin» / «Сокол» / “Falcon”;
- «Kodi», «Ok», «2» — одинаковы во всех языках;
- карточки: «Salomlashish» / «Приветствие» / “Greeting”, «Laqab» / «Ник» / “Nickname”, «Maslahat» / «Подсказка» / “Hint”;
- в RU кнопка «Очистить», приветствие «Привет, игрок!», в коде `"Привет, "` — строки в коде на языке урока (25/03 п. 7).

**10. Урок 29 печатно:** uz «Tanlov: change hodisasi», ru «Выбор: событие change», en “Choice: the change event”. Номера нет. В голосе моста нет ни названия, ни `change`.

**11. Зачины** — новые, без оборотов Уроков 13–27:
- S1 `say[0]` — вопрос моста дословно, затем «Bu savolni o'tgan safar o'rtaga tashlagan edim.»;
- S1 `riddle` — «Hech narsa o'zgarmayapti…»;
- S3 `riddle` — «Shoshib xulosa qilgan ekanman!»;
- S5 — «Endi klaviatura sizning qo'lingizda!»;
- S6 — «Endi profil sahifasi navbatda.»;
- S7 — «Uchta maydon o'jarlik qilyapti!»;
- S8 — «Maydonning kodini endi boshidan oxirigacha o'zingiz yozasiz.»;
- E1 `riddle` — «Funksiyasiz value qatorim … o'qigan ekan»;
- мост — «Bu — keyingi darsning mavzusi!».

Похвалы:
- S3 — «Aniq ko'rdingiz! / Birorta o'zgarishni ham o'tkazib yubormadingiz! / Katta harfni payqadingiz!»;
- S5 — «Salomlashish ismni ko'ryapti! / Har bir harf eshitildi! / Bir bosish — maydon toza!»;
- S7 — «Ism salomlashishga qaytdi! / Daraja endi bittaga oshyapti! / Qizil xabar yo'qoldi!».

**12. Образы:**
- субтитры в прямом эфире (S2) подходят;
- **номер на футболке заменяю**: футбольная форма и повязка капитана были в Уроке 26. Новый образ — кодовый замок: «нажмёшь два, потом один — замок увидит двадцать один, а не три».

**13. RU:**
- «печатать» — в речи и заданиях; «ввод» — в названии и в «Таблице ввода»; «поле» — без уточнения.
- Род ученика не звучит: «напечатаешь», «напечатали», «стёрли».

## 2. Замечания к замыслу

1. **«Поле молчит» — неправда в S5 R2 (`onPrefix28`, `caseEv28`, `noEvent28`) и S6 (`casePiece`).** Ученик видит, как буквы появляются в поле. Молчит не поле, а функция: её не вызывают. Тексты ниже говорят «funksiya chaqirilmaydi» / «salomlashish o'zgarmaydi» / «kartochka jim qoladi».
2. **Тексты события S5 R2 переходят в S8, а там не всегда есть приветствие.** У «Laqab» и «Maslahat» нет `#hello`, поэтому «приветствие не меняется» там неправда.
   - Тексты событий в разделе 3 нейтральные («funksiya chaqirilmaydi»). Тогда S8 берёт их из S5 R2 дословно.
3. **S8 `bareValue` при запуске даёт неверный совет.**
   - `nameInp.addEventListener("input", value)` и `addEventListener(value, greet)` дают ReferenceError при запуске.
   - Совет «пиши nameInp, точка, value» здесь уводит в сторону: нужна функция или событие.
   - `bareValue` должен звучать только на событии, при запуске — `noFn8` / `name27` (правка B). Эти тексты правдивы на `value`.
4. **`early` «приветствие отстаёт на одну букву» правдив не на каждой строке таблицы.**
   - При стирании `keydown` видит прежнее, более длинное значение.
   - `keypress` на стирании не срабатывает вовсе.
   - Новый текст: «funksiya maydonni hali eski holida o'qiydi». Он правдив на каждом вызове. В S6 `keyPiece` остаётся «bir qadam kechikadi»: видимая серия «Bars» без стирания.
5. **`textOfInput` (S5 R1), `textOfInput3` (R3), `textOfInput8` (S8) называют `textContent`, а условие ловит и `innerText`, и `innerHTML`.** Тексты переписаны без имени свойства: «maydonning ichida matn yo'q». В S7 R1 `why` имя `textContent` осталось: там оно стоит в самом коде.
6. **`caseValue` / `caseValue3`:** «Свойство пишут маленькими буквами» — как общее правило неправда: у `textContent` и `innerHTML` есть большие буквы.
   - Текст: «Bu xususiyatning nomi faqat kichik harflardan iborat».
   - Так же `caseEv28` («bu hodisaning nomi…») и S3 R3 `why` («input hodisasining nomi…»): у `DOMContentLoaded` большие буквы.
7. **S8 `silent28` «функция ни разу не сработала»** при условии черновика (на `input` не вызвана) соврёт, если функция вызывалась на других событиях.
   - Условие: за видимую серию нет ни одного вызова. Иначе причины идут дальше (правка C).
   - После шага 10 событие уже `input` или не строка, так что на ход урока это почти не влияет.
8. **Таблица ввода: столбец «что в поле» по черновику берётся из строки серии.** Если код ученика сам пишет в `value`, это неправда:
   - `if (nameInp.value = "")` очищает поле на каждой букве;
   - `nameInp.value = nameInp.value.toUpperCase()` меняет буквы.
   - Столбец должен показывать настоящее значение после обработки события. Для частого случая с одним «=» в условии нужен свой ключ (правка E).
9. **S5 R3: запись `outerHTML` убирает поле со страницы.** Тогда `notCleared` «yozilgan matn qoldi» неправда на вид: поля нет вовсе. Такой случай — `other` (правка F).
10. **S6 `elPiece` «странное имя»:** на карточке будет «[object HTMLInputElement]», это не имя. Текст: «laqab o'rniga g'alati yozuv chiqadi».
11. **S8 `noFallback` «заголовок пропал».** Пустой `h1` не спрятан, просто без текста; «пропал» путается с `.hidden`. Текст: «sarlavha ham bo'sh qoldi».

**Расхождения с прошлыми уроками и правилами курса:**

12. **«javob» / «ответ» / “answer” с Урока 15 — только результат вызова** (27/03, п. 4.5). В черновике его нарушают три места:
    - S2 `steps[2]` «Вот и ответ»;
    - S4 `steps[0]` «проверка ответила true»;
    - S5 R3 `notCleared` «свойство не отвечает за поле».
    - Переписано: «O'yinchi nima yozayotganini mana shunday bilamiz», «tekshiruv true chiqardi», «maydondagi matnni boshqarmaydi».
    - «Javob» звучит только в S8 `called28`, о результате вызова.
13. **Ответ в причинах.** По решению D Урока 27 `otherEvent`, `noEvent`, `onPrefix`, `case` ответа не называют, иначе лесенка подсказок лишняя.
    - В черновике ответ называют `otherEvent28`, `noEvent28`, `onPrefix28`, `caseEv28`, а в S5 R1 — `undef`, `wrongProp28`, в R3 — `notCleared`. В моих текстах ответа там нет.
    - Близкие промахи называют ответ, как `pressEvent` / `touchEvent` Урока 27. Это `early`, `keyupEv`, `changeEv`, `clickEv`, `textOfInput*`, `placeholderProp`, `placeholderErase`: ученик уже рядом, ему нужна только договорённость.
14. **`placeholder` в черновике — «серая подсказка».** Это сталкивается с карточкой «Подсказка» / «Maslahat» и с абзацем `.hint`. Текст: «kulrang yozuv» / «серая надпись» / “grey text”.
15. **Мост E1:**
    - «ro'yxat» в курсе — только NodeList, поэтому список выбора звучит как «variantlar orasidan tanlashadi»;
    - «Keyingi dars aynan shu haqida!» занято Уроком 27, взято «Bu — keyingi darsning mavzusi!».
16. **Образ «номер на футболке»** повторяет форму Урока 26 → кодовый замок (ответ 12).
17. **RU «попробуй сам»** (`UI.tryType`) и «пишешь сам» (S8) — род → «напечатать что-нибудь», «всё пишешь ты».
18. **Символы и номера в звучащих строках:**
    - S5 R2 `hints[1]` и S8 `hints[1]` с `addEventListener("input", имя)` — словами;
    - S7 R2 `hint1` «в lvl.value» → «value ichida»;
    - S4 `steps[1]` — Урок 6 назван описанием, без номера.

**Проверка вводов, которые назвал координатор:**

| Ввод | Где | Что выходит | Причина | Правдиво |
|---|---|---|---|---|
| `nameInp.value` без кавычек | S5–S8 | верная запись | успех | — |
| `"value"` / `"nameInp.value"` в кавычках | S5 R1 | кавычка в поле | `whole` «faqat xususiyat nomi» | да |
| то же | S8, внутри строки | на странице текст кода | сейчас `table28`; предлагаю `quotedValue` (правка D) | да |
| `value` без `.value` | S5 R1 | после `nameInp.` это ответ | успех | — |
| то же | S8, в теле | ReferenceError на букве | `bareValue` | да |
| то же | S8, в подписке | ReferenceError при запуске | `noFn8` / `name27` (правка B) | да, после правки |
| `.value()` | S5 R1 | ловится до запуска по записи | `callValue`: «buyruq emas, xususiyat» | да |
| то же | S5 R3 | ранняя SyntaxError «Invalid left-hand side», но звучит до запуска | `callValue` (о красном не говорит) | да |
| то же | S7 R3, S8 | TypeError на букве или при запуске | `callValue` без «когда» | да |
| `value( )`, `value("")` | S5 R1, R3 | — | сейчас `whole`; с правкой A — `callValue` | да |
| `textContent` у поля, чтение | S5 R1, S6, S7 R1, S8 | `""` → «Salom, !» / «Laqab: » | `textOfInput*`, `textPiece` | да, без имени свойства (п. 5) |
| `textContent` у поля, запись | S5 R3 | поле не стирается | `textOfInput3` | да |
| `"Input"` | S3 R3, S5 R2, S6 | регистрируется молча, не случается | `works` / `caseEv28` / `casePiece` | да |
| `"oninput"` | S3 близнец R3, S5 R2 | так же | `twin.why` / `onPrefix28` | да |
| `"change"` | S5 R2, S8 | в серии ухода из поля и Enter нет | `changeEv` | да |
| `"keydown"` | S5 R2, S6, S8 | видит прежнее значение | `early`, `keyPiece` | да, после п. 4 |
| `"keyup"` | S5 R2, S8 | срабатывает верно | `keyupEv` о провале не говорит | да |
| `"2" + 1` | S4, S7 R2 | `"21"` | `steps[1]`, `fixNo.str`, `fixNo.late` | да |
| `Number(lvl.value + 1)` | S7 R2 | `Number("21")` → 21 | `fixNo.late` «kech» | да |
| пустая строка | S4, S8 | `""` → `true`; пустой `h1`; подсказка видна | `steps[0]`, `noFallback` | да |

**Риски длины на 360×640:**
- S3 `riddle` — около 70 слов uz, в норме;
- S5 R1 `goal` в RU «Нужно: при вводе «Аня» — «Привет, А!», «Привет, Ан!», «Привет, Аня!»» — до трёх строк;
- S8 `cardGoal[2]` и `checklist[3]` — по две строки;
- плашка E1 `text` — две строки;
- S8 `hints[1]` — около 40 слов, на телефоне листается в панели.

## 3. Тексты

Узбекский первым, затем RU на «ты» без рода, затем EN на “you”. Звучащие строки — без символов `+ = < > / { } ( ) ;` и квадратных скобок, числа словами. Напечатанное в поле, имена и код ученика ни в одну строку не входят, `sayHide` не нужен.

### META, UI, JE_UI, OUT
```
META.lessonTitle → L3('28-dars. Kiritish: .value va input hodisasi', 'Урок 28. Ввод: .value и событие input', 'Lesson 28. Input: .value and the input event')

UI.events → L3('Hodisalar', 'События', 'Events')                       // вкладка DevTools вместо «Bosishlar»
UI.typeTable → L3('Kiritish jadvali', 'Таблица ввода', 'Typing table')
UI.inField → L3('Maydonda', 'В поле', 'In the field')                   // 1-й столбец таблицы и мини-таблиц S8; дальше UI.expected / UI.got
UI.onPage → L3('Sahifada', 'На странице', 'On the page')                 // 2-й столбец мини-таблицы карточки S8 (правка I)
UI.emptyField → L3("(bo'sh)", '(пусто)', '(empty)')
UI.tryType → L3("Endi o'zingiz yozib ko'ring", 'Теперь попробуй напечатать что-нибудь', 'Now try typing something yourself')
UI.afterTyping → L3("«{s}» yozilgach", 'После ввода «{s}»', 'After typing “{s}”')                    // подпись мини-страниц S3; {s} — строка серии из OUT (правка G)
UI.afterErase → L3("«{s}», keyin {n} ta harf o'chirildi", '«{s}», затем стёрто букв: {n}', '“{s}”, then letters erased: {n}')
UI.next → L3('Tanlov: change hodisasi', 'Выбор: событие change', 'Choice: the change event')        // печатно, без номера
UI.waiting, UI.done, UI.stopped — Урок 27; UI.nextLesson, UI.expected, UI.got, UI.mem, UI.conEmpty, UI.run, UI.finish, UI.twinNext, UI.unchecked — Уроки 23–27.

JE_UI.valueLine → 'value: "{v}"'          // запись кода, одинаково на трёх языках; пустое поле — value: ""
JE_UI.noListener, JE_UI.frame — Урок 27.

OUT.title — Урок 23 («Kodi Run»); OUT.hidden / OUT.shown — Урок 27; OUT.redErr — Уроки 23–27.
OUT.namePh → L3('Ismingiz', 'Твоё имя', 'Your name')
OUT.helloStart → L3("Salom, o'yinchi!", 'Привет, игрок!', 'Hi, player!')
OUT.helloPre → L3('Salom, ', 'Привет, ', 'Hi, ')                        // в коде: "Salom, " + nameInp.value + "!"
OUT.nameHint → L3('Ismingizni yozing', 'Напиши своё имя', 'Type your name')       // абзац .hint; не OUT.hint Урока 23 (правка H)
OUT.clear → L3('Tozalash', 'Очистить', 'Clear')
OUT.lvlPh → L3('Daraja', 'Уровень', 'Level')
OUT.nextLvl → L3('Keyingi daraja: ', 'Следующий уровень: ', 'Next level: ')      // до ввода — OUT.nextLvl + "?"
OUT.profile → L3('Profil', 'Профиль', 'Profile')
OUT.nickPh → L3('Laqab', 'Ник', 'Nickname')
OUT.nickLabel → L3('Laqab: ', 'Ник: ', 'Nickname: ')                   // до ввода — OUT.nickLabel + "—"
OUT.changes → L3("O'zgarishlar: ", 'Изменения: ', 'Changes: ')
OUT.ali → L3('Ali', 'Аня', 'Amy')                                       // ровно 3 буквы во всех языках (правка H)
OUT.madina → L3('Madina', 'Маша', 'Mia')
OUT.bars → L3('Bars', 'Барс', 'Tiger')
OUT.lochin → L3('Lochin', 'Сокол', 'Falcon')
OUT.oneLetter → L3('A', 'А', 'A')                                       // S4, запуск 1
OUT.kodi → 'Kodi' · OUT.ok → 'Ok' · OUT.two → '2'                        // одинаково во всех языках
OUT.cityLabel → L3('Shahar: ', 'Город: ', 'City: ')                      // образцы третьих ступеней S6, S8
C.s8.cards → [L3('Salomlashish', 'Приветствие', 'Greeting'), L3('Laqab', 'Ник', 'Nickname'), L3('Maslahat', 'Подсказка', 'Hint')]
C.s8.cardGoal[0] → L3("Kerak: har harfda salomlashishda yozilgan ism", 'Нужно: на каждой букве — напечатанное имя в приветствии', 'Goal: on every letter, the typed name in the greeting')
C.s8.cardGoal[1] → L3("Kerak: sarlavhada yozilgan matn, maydon bo'sh bo'lsa — «Kodi Run»", 'Нужно: в заголовке — напечатанное, при пустом поле — «Kodi Run»', 'Goal: the heading shows what’s typed; with an empty field, “Kodi Run”')
C.s8.cardGoal[2] → L3("Kerak: maydonda matn bo'lsa maslahat yashirin, bo'sh bo'lsa — ko'rinadi", 'Нужно: пока в поле что-то есть, подсказка спрятана; поле пустое — видна', 'Goal: while the field has text, the hint is hidden; empty field, it shows')
```
Строки в коде — на языке урока: в RU `hello.textContent = "Привет, " + nameInp.value + "!";`, `"Следующий уровень: "`, `"Ник: "`, `"Изменения: "`.

### S1 — HOOK «Поле молчит»
```
C.s1.ask[0] → L3("Sahifadagi maydonga biror narsa yozing", 'Напиши что-нибудь в поле на странице', 'Type something in the field on the page')
C.s1.say[0] → L3("Agar o'yinchi o'z ismini yozmoqchi bo'lsa-chi? U nima yozayotganini, harfma-harf, qanday bilamiz? Bu savolni o'tgan safar o'rtaga tashlagan edim. Ism yoziladigan maydon allaqachon sahifada turibdi. Sinab ko'ring: unga biror narsa yozing.",
 'А если игрок захочет написать своё имя? Как узнать, что он печатает, — буква за буквой? Этот вопрос я задал в прошлый раз. Поле для имени уже на странице. Попробуй: напиши в нём что-нибудь.',
 'But what if the player wants to type their name? How do we know what they’re typing, letter by letter? I asked that last time. The name field is already on the page. Try it: type something in it.')
C.s1.say[1] → L3("Harflar chiqyapti-yu, salomlashish jim — kod hali yo'q-da. Hozir yozaman: maydonning value xususiyati bor, ya'ni unda hozir yozilgan matn. Uni salomlashishga qo'yaman.",
 'Буквы появляются, а приветствие молчит — кода-то ещё нет. Сейчас напишу: у поля есть свойство value, то есть то, что в нём сейчас напечатано. Кладу его в приветствие.',
 'Letters appear, but the greeting stays silent; there’s no code yet. Let me write it: a field has a value property, which is what’s typed in it right now. I’ll put it into the greeting.')
C.s1.ask[1] → L3('Kodni ishga tushiring', 'Запусти код', 'Run the code')
C.s1.say[2] → L3("Iya, ism yo'q! Ishga tushirish sahifani fayldan qaytadan ochdi, maydon bo'shab qoldi. Mayli: hozir yozasiz, qator esa har bir harfni o'zi ilib oladi.",
 'Ой, имени нет! Запуск открыл страницу заново из файла, и поле опустело. Не беда: сейчас напечатаешь — и строка сама подхватит каждую букву.',
 'Oops, no name! Run reopened the page from the file, so the field is empty. No problem: type now, and the line will catch every letter by itself.')
C.s1.ask[2] → L3("Maydonga yana yozib ko'ring", 'Напиши в поле ещё раз', 'Type in the field again')
C.s1.riddle → L3("Hech narsa o'zgarmayapti… Sahifa o'ylanib qolgan bo'lsa kerak. Baribir ishonchim komil: kodda value o'qiladigan qator bor ekan, o'yinchi yozgan sari salomlashish o'zi yangilanib boradi. To'g'ri o'ylayapmanmi? Buni darsning o'zi ko'rsatadi.",
 'Ничего не меняется… Наверное, страница задумалась. И всё же я не сомневаюсь: раз в коде есть строка с value, приветствие само будет обновляться, пока игрок печатает. Верно ли я думаю? Это покажет сам урок.',
 'Nothing’s changing… The page must be thinking it over. Still, I have no doubt: since the code has a line that reads value, the greeting will update by itself as the player types. Am I right? The lesson itself will show us.')
C.s1.askDone → L3("Topishmoq: value o'qiladigan qator o'yinchi yozgan sari sahifani o'zi yangilab boradimi?", 'Загадка: строка с value сама обновляет страницу, пока игрок печатает?', 'Riddle: does the line that reads value update the page by itself as the player types?')
```
- «Строка с value» в uz везде звучит как «value o'qiladigan qator». «value yozuvi» — только строка «Памяти». Так их не спутать.
- `say[2]` объясняет, почему поле опустело: каждый запуск начинается с файла (Урок 24).

### S2 — показ «Поле слышит каждую букву»
```
C.s2.say → L3("Maydonni har bir harfni eshitishga qanday o'rgatishadi, ko'ramiz. Hodisalar bo'limiga, Xotiraga va salomlashishga qarab turing.",
 'Посмотрим, как поле учат слышать каждую букву. Следи за разделом «События», за «Памятью» и за приветствием.',
 'Let’s see how a field learns to hear every letter. Watch the Events section, Memory, and the greeting.')
C.s2.steps[0] → L3("Kod bajarilib bo'ldi, salomlashish esa hali o'sha-o'sha. Maydon ustida input degan yozuv chiqdi: endi maydon yozilishini kutyapti. Chalkashtirmang: input — maydon tegining ham, hodisaning ham nomi. input hodisasi «maydonda nimadir o'zgardi» degani.",
 'Код выполнился и закончился, а приветствие пока прежнее. Над полем появилась надпись input: теперь поле ждёт ввода. Не перепутай: input — это и имя тега поля, и имя события. Событие input значит «в поле что-то изменилось».',
 'The code ran and finished, and the greeting is still the same. The label input appeared above the field: now the field waits for typing. Don’t mix them up: input is the name of the field’s tag and also the name of an event. The input event means “something changed in the field”.')
C.s2.steps[1] → L3("Harf! Maydon greet funksiyasini o'zi chaqirdi, greet esa value xususiyatini o'qib, maydonda hozir nima bo'lsa, shuni salomlashishga qo'ydi.",
 'Буква! Поле само вызвало greet, а та прочитала value — то, что сейчас в поле, — и положила в приветствие.',
 'A letter! The field called greet by itself, and greet read value, whatever is in the field right now, and put it in the greeting.')
C.s2.steps[2] → L3("To'rt harf — to'rtta input hodisasi, to'rtta chaqiruv. value o'qiladigan qator har harfda qaytadan bajariladi va har safar yangi matnni ko'radi. O'yinchi nima yozayotganini mana shunday bilamiz: harfma-harf.",
 'Четыре буквы — четыре события input, четыре вызова. Строка с value выполняется заново на каждой букве и каждый раз видит свежий текст. Вот так и узнаём, что печатает игрок: буква за буквой.',
 'Four letters, four input events, four calls. The line that reads value runs again on every letter and sees fresh text each time. That’s how we know what the player is typing: letter by letter.')
C.s2.steps[3] → L3("Bitta harf o'chirildi — bu ham maydondagi o'zgarish: input hodisasi yana yuz berdi va salomlashish qisqardi.",
 'Стёрли букву — это тоже изменение поля: событие input случилось снова, и приветствие стало короче.',
 'A letter was erased; that’s also a change in the field: the input event happened again, and the greeting got shorter.')
C.s2.help[0] → L3("Hodisalar bo'limiga va Xotiradagi value yozuviga qarang: har harfdan keyin nima o'zgaryapti?", 'Смотри на раздел «События» и на строку value в «Памяти»: что меняется после каждой буквы?', 'Look at the Events section and the value line in Memory: what changes after each letter?')
C.s2.help[1] → L3("value — maydonda hozir turgan matn. input hodisasi maydon har o'zgarganda yuz beradi, maydonga berilgan funksiya esa value xususiyatini har safar qaytadan o'qiydi.",
 'value — то, что сейчас в поле. Событие input случается при каждом изменении поля, а функция, отданная полю, каждый раз читает value заново.',
 'value is what’s in the field right now. The input event happens every time the field changes, and the function given to the field reads value again each time.')
C.s2.help[2] → L3("Hayotda: jonli efirdagi subtitrlar. Har bir yangi so'z ekranda darhol paydo bo'ladi, ko'rsatuv oxirida bir yo'la emas.",
 'В жизни: субтитры в прямом эфире. Каждое новое слово сразу появляется на экране, а не всё разом в конце передачи.',
 'In real life: live subtitles. Each new word appears on screen right away, not all at once at the end of the show.')
```
- «Ya'ni» в `steps[0]` нет: оно уже было в S1. Событие поясняется словом «degani».
- `steps[0]` правдив и с меткой «chaqirilmadi» у заголовка функции (27/03, п. 1, «что ещё меняю», 4).

### S3 — PREDICT «Что будет на странице?»
```
C.s3.say → L3("Endi siz bashorat qilasiz: kod ishga tushib, maydonga yozilgach, sahifada nima chiqadi?", 'Теперь предсказываешь ты: что будет на странице после запуска и ввода?', 'Now you predict: what will the page show after Run and typing?')
C.s3.ask → L3("Ishga tushirib, maydonga yozilgach sahifa qanday bo'ladi?", 'Какой будет страница после запуска и ввода?', 'What will the page look like after Run and typing?')
// R1 — строка с value без функции
C.s3.rounds[0].right → L3("Aniq ko'rdingiz!", 'Точно подмечено!', 'Well observed!')
C.s3.rounds[0].no.kodi → L3("Bu qator bir marta, ishga tushganda bajarildi — o'shanda maydon bo'sh edi. Yozilayotganda uni hech kim qaytadan bajarmadi.", 'Строка выполнилась один раз, при запуске, — тогда поле было пустым. Пока печатали, её никто не выполнял заново.', 'The line ran once, on Run, when the field was empty. While letters were typed, nothing ran it again.')
C.s3.rounds[0].no.err → L3("Qizil xabar chiqmaydi: bo'sh maydon — shunchaki bo'sh matn.", 'Красного не будет: пустое поле — это просто пустой текст.', 'No red: an empty field is just empty text.')
C.s3.rounds[0].no.first → L3("Bu qator birinchi harfda ham bajarilmadi: u ishga tushganda ishlab bo'lgan edi.", 'Строка не выполнялась ни на одной букве, даже на первой: она отработала ещё при запуске.', 'The line didn’t run on any letter, not even the first: it had already run on Run.')
C.s3.rounds[0].twin.why → L3("Ishga tushganda maydonda Kodi bor edi — qator shuni o'qidi. Keyingi harflarni u endi ko'rmadi.", 'При запуске в поле было Kodi — его строка и прочитала. Новых букв она уже не видела.', 'On Run, the field held Kodi, so that’s what the line read. It never saw the new letters.')
C.s3.rounds[0].hints[0] → L3("Ishga tushganda maydonda nima bor edi?", 'Что было в поле при запуске?', 'What was in the field on Run?')
C.s3.rounds[0].hints[1] → L3("Funksiyasiz qator faqat ishga tushganda, bir marta bajariladi. O'sha payt maydon bo'sh edi.", 'Строка без функции выполняется только при запуске, один раз. Тогда поле было пустым.', 'A line outside a function runs only on Run, once. The field was empty then.')
C.s3.riddle → L3("Shoshib xulosa qilgan ekanman! value o'qiladigan qator maydonni bir marta — ishga tushganda, u hali bo'sh paytda — o'qidi va sahifaga o'sha paytdagi narsani, bo'shliqni qo'ydi. value — harflarni sahifaga o'zi tortib boradigan sim emas, qator bajarilgan lahzadagi surat. Maydonni har harfda o'qish uchun bu qator funksiyaga yoziladi, funksiya esa maydonga beriladi: input hodisasida uni o'zi chaqirsin.",
 'Поторопился я с выводом! Строка с value прочитала поле один раз — при запуске, когда оно было ещё пустым, — и положила на страницу то, что было: пустоту. value — не провод, который сам тянет буквы на страницу, а снимок поля в ту секунду, когда строку выполнили. Чтобы читать поле на каждой букве, строку кладут в функцию, а функцию отдают полю: пусть вызывает её при событии input.',
 'I jumped to conclusions! The line that reads value read the field once, on Run, while it was still empty, and put what was there on the page: nothing. value isn’t a wire that pulls letters onto the page by itself; it’s a snapshot of the field at the moment the line runs. To read the field on every letter, the line goes into a function, and the function is given to the field, so the field calls it on the input event.')
// R2 — счётчик изменений
C.s3.rounds[1].right → L3("Birorta o'zgarishni ham o'tkazib yubormadingiz!", 'Ни одного изменения не пропущено!', 'Not a single change missed!')
C.s3.rounds[1].no.once → L3("input hodisasi butun so'zga bitta emas — maydondagi har bir o'zgarishga bittadan.", 'Событие input не одно на всё слово — оно на каждое изменение поля.', 'There isn’t one input event for the whole word; there’s one for every change in the field.')
C.s3.rounds[1].no.letters → L3("Harf o'chirish ham maydondagi o'zgarish: input hodisasi yana bir marta yuz berdi.", 'Стирание — тоже изменение поля: событие input случилось ещё раз.', 'Erasing is a change in the field too: the input event happened once more.')
C.s3.rounds[1].no.err2 → L3("Qizil xabar yo'q: n qutisi funksiyadan oldin ochilgan va hodisalar orasida yashaydi.", 'Красного нет: коробка n заведена до функции и живёт между событиями.', 'No red: the n box is made before the function and lives between events.')
C.s3.rounds[1].why → L3("Uch harf va bitta o'chirish — maydonda to'rtta o'zgarish, to'rtta input hodisasi.", 'Три буквы и одно стирание — четыре изменения поля, четыре события input.', 'Three letters and one erase: four changes in the field, four input events.')
C.s3.rounds[1].twin.why → L3("Ikki harf va ikki o'chirish — yana to'rtta o'zgarish.", 'Две буквы и два стирания — снова четыре изменения.', 'Two letters and two erases: four changes again.')
C.s3.rounds[1].hints[0] → L3("Maydon necha marta o'zgardi? Harf o'chirish ham hisobga kiradimi?", 'Сколько раз изменилось поле? А стирание считается?', 'How many times did the field change? Does erasing count?')
C.s3.rounds[1].hints[1] → L3("input hodisasi har bir o'zgarishda yuz beradi: har yozilgan va har o'chirilgan harfda.", 'Событие input случается при каждом изменении: на каждую напечатанную и на каждую стёртую букву.', 'The input event happens on every change: every letter typed and every letter erased.')
// R3 — "Input"
C.s3.rounds[2].right → L3("Katta harfni payqadingiz!", 'Большая буква не ускользнула!', 'Spotted that capital!')
C.s3.rounds[2].no.empty3 → L3("Funksiya bir marta ham chaqirilmadi, shuning uchun sahifa fayldagidek qoldi.", 'Функция ни разу не вызвалась, поэтому страница осталась как в файле.', 'The function was never called, so the page stayed as it is in the file.')
C.s3.rounds[2].no.works → L3("I harfi katta yozilgan: brauzer bunday hodisani bilmaydi, u hech qachon yuz bermaydi.", 'Здесь I — большая: браузер такого события не знает, оно никогда не случится.', 'The I is a capital here: the browser doesn’t know that event, so it never happens.')
C.s3.rounds[2].no.err3 → L3("Qizil xabar chiqmaydi: brauzer yuz bermaydigan hodisani indamay kutib turaveradi.", 'Красного не будет: браузер молча ждёт события, которого не бывает.', 'No red: the browser quietly waits for an event that never comes.')
C.s3.rounds[2].why → L3("input hodisasining nomi kichik harflar bilan yoziladi.", 'Имя события input пишут маленькими буквами.', 'The input event’s name is written in lowercase.')
C.s3.rounds[2].twin.why → L3("Boshida on bo'lsa ham bunday hodisa yo'q: hodisa nomi oddiygina input.", 'С on в начале такого события тоже нет: оно называется просто input.', 'With on at the start, there’s no such event either: it’s simply called input.')
C.s3.rounds[2].hints[0] → L3("Hodisa nomining birinchi harfiga qarang.", 'Посмотри на первую букву в имени события.', 'Look at the first letter of the event name.')
C.s3.rounds[2].hints[1] → L3("Brauzer faqat kichik harfli input hodisasini biladi. Bilmagan hodisasini u jimgina kutadi.", 'Браузер знает только input маленькими буквами. Незнакомое событие он молча ждёт.', 'The browser only knows input in lowercase. It quietly waits for an event it doesn’t know.')
C.s3.hint3 — текст Урока 27 («Yonib turgan variantga qarang va unga qaysi qator olib kelishini toping.»).
C.s3.twinNo → L3("Hodisalar bo'limi va salomlashishga qarang.", 'Смотри на раздел «События» и на приветствие.', 'Look at the Events section and the greeting.')
C.s3.ok → L3("Endi maydon sahifani qachon o'zgartirishini oldindan bilasiz!", 'Теперь ты заранее знаешь, когда поле изменит страницу!', 'Now you know ahead of time when the field will change the page!')
```
- Порядок в R1: реакция → `riddle` и «Hisob» `nameInp.value → ""` при любом ответе → близнец.
- `twin.why` R2 правдив, если `OUT.ok` — две буквы во всех языках (правка H).

### S4 — показ «Что лежит в value»
```
C.s4.say → L3("value doim matn bo'ladi. Bundan nima kelib chiqishini ko'ramiz. Xotiradagi value yozuviga qarab turing.", 'value — это всегда текст. Посмотрим, что из этого выходит. Следи за строкой value в «Памяти».', 'value is always text. Let’s see what comes of that. Watch the value line in Memory.')
C.s4.steps[0] → L3("Oxirgi harf o'chdi va value bo'sh matnga aylandi: qo'shtirnoq bor, orasida hech narsa yo'q. Uchta tenglik belgisi bilan tekshiruv true chiqardi. Bo'sh maydon — bo'sh matn.",
 'Стёрли последнюю букву — и value стал пустой строкой: кавычки, а между ними ничего. Проверка с тремя знаками равно выдала true. Пустое поле — это пустой текст.',
 'The last letter was erased, and value became an empty string: quotes with nothing between them. The check with three equals signs gave true. An empty field is empty text.')
C.s4.steps[1] → L3("Son yoziladigan maydon, natija esa yigirma bir! value doim matn, hatto shu yerda ham: Xotirada u qo'shtirnoq ichida turibdi. Plyus esa matnni yopishtiradi — qo'shtirnoqdagi o'n plyus besh yuz besh bo'lgani kabi.",
 'Поле для чисел, а вышло двадцать один! value — всегда текст, даже здесь: в «Памяти» он в кавычках. А плюс с текстом склеивает — как тогда, когда десять в кавычках плюс пять дало сто пять.',
 'A field for numbers, and we got twenty-one! value is always text, even here: in Memory it’s in quotes. And plus glues text together, just like when ten in quotes plus five gave a hundred and five.')
C.s4.steps[2] → L3("Number matnni songa aylantiradi: qo'shtirnoqdagi ikkidan ikki soni chiqadi, plyus endi qo'shadi. Maydondagi raqamni oldin songa aylantiramiz, keyin hisoblaymiz.",
 'Number превращает текст в число: из двойки в кавычках получается число два, и плюс уже складывает. Цифру из поля сначала превращают в число, потом считают.',
 'Number turns text into a number: two in quotes becomes the number two, and now plus adds. A digit from a field is turned into a number first, then counted.')
C.s4.steps[3] → L3("value xususiyatiga yozish ham mumkin — shunda maydondagi matn almashadi. Bo'sh matn yozildi, maydon toza. «Tozalash» tugmalari shunday ishlaydi.",
 'В value можно и записать — тогда поменяется то, что в поле. Записали пустую строку — поле чистое. Так работают кнопки «Очистить».',
 'You can also write into value, and then what’s in the field changes. An empty string went in, and the field is clean. That’s how Clear buttons work.')
C.s4.help[0] → L3("Xotiradagi value yozuviga qarang: bo'sh maydonda va raqam yozilgan maydonda unda nima turibdi?", 'Смотри на строку value в «Памяти»: что в ней у пустого поля и у поля с цифрой?', 'Look at the value line in Memory: what does it hold for an empty field and for a field with a digit?')
C.s4.help[1] → L3("value doim matn: bo'sh maydon — bo'sh matn, raqam — qo'shtirnoq ichidagi matn. Number matnni songa aylantiradi. value xususiyatiga yozish — maydondagi matnni almashtirish.",
 'value — всегда текст: пустое поле — пустая строка, цифра — текст в кавычках. Number превращает текст в число. Записать в value — значит поменять то, что в поле.',
 'value is always text: an empty field is an empty string, a digit is text in quotes. Number turns text into a number. Writing into value changes what’s in the field.')
C.s4.help[2] → L3("Hayotda: kodli qulf. Oldin ikkini, keyin birni bossangiz, qulf uchni emas, yigirma birni ko'radi: raqamlar yonma-yon turadi, qo'shilmaydi.",
 'В жизни: кодовый замок. Нажмёшь два, потом один — замок увидит не три, а двадцать один: цифры встают рядом, а не складываются.',
 'In real life: a code lock. Press two, then one, and the lock sees twenty-one, not three: the digits stand side by side; they don’t add up.')
```
- «javob» / «ответила» в `steps[0]` нет (раздел 2, п. 12).
- Урок 6 назван описанием, без номера.

### S5 — Fill «Приветствие слушает»
Общие ключи `empty` и `CYR_JS` — тексты Уроков 23–27. `cyrEv` — Урок 27, дословно.
```
C.s5.say → L3("Endi klaviatura sizning qo'lingizda! Salomlashish har bir harfni eshitsin.", 'Теперь клавиатура в твоих руках! Пусть приветствие слышит каждую букву.', 'Now the keyboard’s in your hands! Let the greeting hear every letter.')
C.s5.msgs.other → L3("Natija «Kerak» qatoridagidek chiqmadi. Konsol va Hodisalar bo'limiga qarang.", 'Вышло не так, как в строке «Нужно». Посмотри на консоль и раздел «События».', 'The result doesn’t match the Goal line. Look at the console and the Events section.')     // свой: в Уроке 27 — «Bosishlar»
// R1 — свойство
C.s5.rounds[0].ask → L3("Yozilgan matn turadigan xususiyatni yozing", 'Впиши свойство, в котором лежит напечатанное', 'Type the property that holds what was typed')
C.s5.rounds[0].goal → L3("Kerak: «Ali» yozilganda — «Salom, A!», «Salom, Al!», «Salom, Ali!»", 'Нужно: при вводе «Аня» — «Привет, А!», «Привет, Ан!», «Привет, Аня!»', 'Goal: typing “Amy” gives “Hi, A!”, “Hi, Am!”, “Hi, Amy!”')
C.s5.rounds[0].msgs.dotTwice → L3("Nuqta allaqachon turibdi. Faqat xususiyat nomini yozing.", 'Точка уже стоит. Впиши только имя свойства.', 'The dot is already there. Type just the property name.')
C.s5.rounds[0].msgs.callValue → L3("value — buyruq emas, xususiyat: undan keyin qavs qo'yilmaydi.", 'value — не команда, а свойство: скобки после него не ставят.', 'value isn’t a command, it’s a property: no brackets after it.')
C.s5.rounds[0].msgs.whole → L3("Bu yerga faqat xususiyat nomi yoziladi: qatorning qolgani allaqachon bor.", 'Сюда — только имя свойства: всё остальное в строке уже есть.', 'Only the property name goes here: the rest of the line is already there.')
C.s5.rounds[0].msgs.textOfInput → L3("Maydonning ichida matn yo'q, shuning uchun salomlashishda ism o'rni bo'sh qoldi. Yozilgan matn value xususiyatida turadi.", 'Внутри поля текста нет, поэтому в приветствии вместо имени пусто. Напечатанное лежит в value.', 'There’s no text inside a field, so the greeting has nothing where the name goes. What’s typed lives in value.')
C.s5.rounds[0].msgs.caseValue → L3("Harflar boshqacha: maydonda bunday xususiyat yo'q, sahifada undefined chiqdi. Bu xususiyatning nomi faqat kichik harflardan iborat.", 'Буквы не те: такого свойства у поля нет, на странице undefined. Имя этого свойства пишут только маленькими буквами.', 'The letters are off: the field has no such property, so the page shows undefined. This property’s name is all lowercase.')
C.s5.rounds[0].msgs.placeholderProp → L3("placeholder — bo'sh maydondagi kulrang yozuv, yozilganda u o'zgarmaydi. Yozilgan matn value xususiyatida.", 'placeholder — серая надпись в пустом поле, она не меняется, когда печатают. Напечатанное — в value.', 'placeholder is the grey text in an empty field; it doesn’t change when someone types. What’s typed is in value.')
C.s5.rounds[0].msgs.undef → L3("Sahifada undefined chiqdi: maydonda bunday nomli xususiyat yo'q.", 'На странице undefined: у поля нет свойства с таким именем.', 'The page shows undefined: the field has no property with that name.')
C.s5.rounds[0].msgs.wrongProp28 → L3("Bu xususiyat maydonga yozilgan matn haqida emas.", 'Это свойство не про то, что напечатано в поле.', 'That property isn’t about what’s typed in the field.')
C.s5.rounds[0].hints[0] → L3("Maydonga yozilgan matnni qaysi xususiyat saqlaydi?", 'Какое свойство поля хранит то, что в нём напечатали?', 'Which property of the field holds what was typed into it?')
C.s5.rounds[0].hints[1] → L3("Ko'rsatib berilganidek: nameInp, nuqta va «maydonda hozir nima turibdi» degan xususiyat.", 'Как в показе: nameInp, точка и свойство «что сейчас в поле».', 'Like in the demo: nameInp, a dot, and the property for “what’s in the field now”.')
C.s5.rounds[0].hints[2] → L3("Namunaga qarang: unda boshqa maydon.", 'Посмотри на образец: там другое поле.', 'Look at the example: it’s a different field.')
C.s5.rounds[0].right → L3("Salomlashish ismni ko'ryapti!", 'Приветствие видит имя!', 'The greeting sees the name!')
// R2 — событие
C.s5.rounds[1].ask → L3("Har harfda yuz beradigan hodisani yozing", 'Впиши событие, которое случается на каждую букву', 'Type the event that happens on every letter')
C.s5.rounds[1].goal → = R1
C.s5.rounds[1].msgs.wholeEv → L3("Qo'shtirnoq ichiga faqat hodisa nomi yoziladi: qolgani allaqachon bor.", 'В кавычки — только имя события: остальное уже есть.', 'Only the event name goes in the quotes: the rest is already there.')
C.s5.rounds[1].msgs.onPrefix28 → L3("Hodisa nomi boshida on harflarisiz yoziladi. on bilan brauzer bunday hodisani bilmaydi va funksiya chaqirilmaydi.", 'Имя события пишут без on в начале. С on браузер такого события не знает — функция не вызывается.', 'The event name is written without on at the start. With on, the browser doesn’t know the event, so the function isn’t called.')
C.s5.rounds[1].msgs.caseEv28 → L3("Bu hodisaning nomi kichik harflar bilan yoziladi. Katta harf bo'lsa, brauzer uni bilmaydi va funksiya chaqirilmaydi.", 'Имя этого события пишут маленькими буквами. С большой буквой браузер его не знает — функция не вызывается.', 'This event’s name is lowercase. With a capital letter, the browser doesn’t know it, so the function isn’t called.')
C.s5.rounds[1].msgs.early → L3("Bu hodisa harf maydonga tushmasdan oldin yuz beradi: funksiya maydonni hali eski holida o'qiydi. Jadvalga qarang. Harf maydonga tushgandan keyingi hodisa — input.", 'Это событие случается раньше, чем буква попадает в поле: функция читает поле ещё в старом виде. Посмотри на таблицу. Когда буква уже в поле — это input.', 'This event happens before the letter lands in the field: the function reads the field in its old state. Look at the table. Once the letter is in the field, that’s input.')
C.s5.rounds[1].msgs.keyupEv → L3("keyup klaviatura tugmasi qo'yib yuborilganda yuz beradi. Lekin maydonni klaviaturasiz ham o'zgartirsa bo'ladi, masalan, ismni nusxalab qo'yib. «Maydonda nimadir o'zgardi» degan hodisa — input.", 'keyup случается, когда отпускают клавишу. Но поле можно изменить и без клавиатуры — например, вставить скопированное имя. Событие «в поле что-то изменилось» — input.', 'keyup happens when a key is released. But a field can change without the keyboard, like when you paste a copied name. The event for “something changed in the field” is input.')
C.s5.rounds[1].msgs.changeEv → L3("change har harfda emas, maydondan chiqib ketilganda yoki Enter bosilganda yuz beradi. Har harfda — input.", 'change случается не на каждую букву, а когда из поля ушли или нажали Enter. На каждую букву — input.', 'change doesn’t happen on every letter, only when you leave the field or press Enter. On every letter, it’s input.')
C.s5.rounds[1].msgs.clickEv → L3("Bu maydonni bosish, yozish emas: yozilayotganda bosish bo'lmadi. Har harfda — input.", 'Это нажатие на поле, а не ввод: пока печатали, нажатий не было. На каждую букву — input.', 'That’s tapping the field, not typing: there were no taps while letters were typed. On every letter, it’s input.')
C.s5.rounds[1].msgs.otherEvent28 → L3("Bunday hodisa bor, lekin u maydondagi har bir harf haqida emas.", 'Такое событие есть, но оно не про каждую букву в поле.', 'That event exists, but it isn’t about every letter in the field.')
C.s5.rounds[1].msgs.noEvent28 → L3("Brauzer bunday hodisani bilmaydi. Qizil xabar chiqmaydi, funksiya esa chaqirilmay qoladi.", 'Такого события браузер не знает. Красного не будет, а функция так и не вызовется.', 'The browser doesn’t know that event. There’s no red message, and the function never gets called.')
C.s5.rounds[1].hints[0] → L3("Maydonda nimadir o'zgarganda qaysi hodisa yuz beradi?", 'Какое событие случается, когда в поле что-то изменилось?', 'Which event happens when something changes in the field?')
C.s5.rounds[1].hints[1] → L3("Hodisa nomi — bitta inglizcha so'z, kichik harflar bilan, boshida on yo'q. U maydon tegining nomi bilan bir xil.", 'Имя события — одно английское слово маленькими буквами, без on. Оно совпадает с именем тега поля.', 'The event name is one English word in lowercase, with no on. It matches the name of the field’s tag.')
C.s5.rounds[1].hints[2] → L3("Namunaga qarang: unda boshqa maydon va boshqa funksiya.", 'Посмотри на образец: там другое поле и другая функция.', 'Look at the example: a different field and a different function.')
C.s5.rounds[1].right → L3("Har bir harf eshitildi!", 'Слышна каждая буква!', 'Every letter is heard!')
// R3 — запись в value
C.s5.rounds[2].ask → L3("«Tozalash» tugmasi maydonni tozalasin", 'Сделай так, чтобы «Очистить» стирала поле', 'Make Clear empty the field')
C.s5.rounds[2].goal → L3("Kerak: «Tozalash» bosilganda maydon bo'sh", 'Нужно: после нажатия «Очистить» поле пустое', 'Goal: after tapping Clear, the field is empty')
C.s5.rounds[2].msgs.dotTwice, callValue, whole → = R1
C.s5.rounds[2].msgs.textOfInput3 → L3("Maydonning ichiga yozish yozilgan matnni o'chirmaydi: maydon ichida matn yo'q. Maydondagi matn value xususiyatida turadi.", 'Запись внутрь поля напечатанное не стирает: внутри поля текста нет. То, что в поле, лежит в value.', 'Writing inside the field doesn’t erase what’s typed: there’s no text inside a field. What’s in the field lives in value.')
C.s5.rounds[2].msgs.placeholderErase → L3("placeholder bo'shadi — bu kulrang yozuv, u maydon bo'sh bo'lganda ko'rinadi. Yozilgan matn esa joyida qoldi. Maydondagi matn value xususiyatida.", 'Опустел placeholder — это серая надпись, она видна, когда поле пустое. А напечатанное осталось на месте. То, что в поле, — в value.', 'placeholder got emptied; that’s the grey text you see when the field is empty. What’s typed stayed put. What’s in the field is in value.')
C.s5.rounds[2].msgs.caseValue3 → L3("Harflar boshqacha: maydonda yangi xususiyat paydo bo'ldi, yozilgan matn esa qoldi. Bu xususiyatning nomi faqat kichik harflardan iborat.", 'Буквы не те: у поля появилось новое свойство, а напечатанное осталось. Имя этого свойства пишут только маленькими буквами.', 'The letters are off: the field got a new property, and what’s typed stayed. This property’s name is all lowercase.')
C.s5.rounds[2].msgs.notCleared → L3("«Tozalash» bosildi, yozilgan matn esa qoldi: bu xususiyat maydondagi matnni boshqarmaydi.", 'Нажали «Очистить», а напечатанное осталось: это свойство не управляет тем, что в поле.', 'Clear was tapped, but what’s typed stayed: that property doesn’t control what’s in the field.')
C.s5.rounds[2].hints[0] → L3("Maydondagi matnni qaysi xususiyat saqlaydi? Unga yozish ham mumkin.", 'Какое свойство хранит то, что в поле? В него можно и записать.', 'Which property holds what’s in the field? You can write into it too.')
C.s5.rounds[2].hints[1] → L3("value xususiyatiga bo'sh matn yozilsa, maydon tozalanadi.", 'Запиши в value пустую строку — и поле очистится.', 'Write an empty string into value, and the field clears.')
C.s5.rounds[2].hints[2] → L3("Namunaga qarang: unda boshqa maydon.", 'Посмотри на образец: там другое поле.', 'Look at the example: it’s a different field.')
C.s5.rounds[2].right → L3("Bir bosish — maydon toza!", 'Одно нажатие — и поле чистое!', 'One tap, and the field is clean!')
C.s5.ok → L3("Maydon o'qiladi, har harfni eshitadi va tozalanadi!", 'Поле читается, слышит каждую букву и очищается!', 'The field gets read, hears every letter, and gets cleared!')
```
- `undef`, `wrongProp28`, `notCleared`, `otherEvent28`, `noEvent28`, `onPrefix28`, `caseEv28` ответа не называют (раздел 2, п. 13). Его дают подсказки.
- В R2 `hints[1]` тег поля назван описанием, а не «input» напрямую. Ответ остаётся за учеником.

### S6 — сборка «Карточка повторяет»
```
C.s6.say → L3("Endi profil sahifasi navbatda. Kartochka laqabning har bir harfini takrorlashi uchun kodni yig'ing.", 'Теперь очередь страницы профиля. Собери код, чтобы карточка повторяла каждую букву ника.', 'Now it’s the profile page’s turn. Build the code so the card repeats every letter of the nickname.')
C.s6.ask → L3("Har harfni eshitadigan kartochkani yig'ing", 'Собери карточку, которая слышит каждую букву', 'Build a card that hears every letter')
C.s6.goal → L3("Kerak: har harfda «Laqab: …» — nima yozilsa ham", 'Нужно: на каждой букве «Ник: …» — что бы ни напечатали', 'Goal: on every letter, “Nickname: …”, whatever is typed')
C.s6.msgs.elPiece → L3("Bu maydonning o'zi: kartochkada laqab o'rniga g'alati yozuv chiqadi. Maydonga yozilgan matn kerak.", 'Это само поле: на карточке вместо ника выйдет странная надпись. Нужно то, что в нём напечатано.', 'That’s the field itself: the card would show a strange label instead of the nickname. You need what’s typed in it.')
C.s6.msgs.textPiece → L3("Maydonning ichida matn yo'q — kartochkada «Laqab:» so'zidan keyin hech narsa chiqmaydi. Yozilgan matn value xususiyatida.", 'Внутри поля текста нет — после «Ник:» на карточке будет пусто. Напечатанное — в value.', 'There’s no text inside a field, so nothing would come after “Nickname:” on the card. What’s typed is in value.')
C.s6.msgs.p1card → L3("Bu kartochkaning o'zi — biz uni o'zgartiryapmiz. Unga nima yozamiz?", 'Это сама карточка — её мы и меняем. Что в неё пишем?', 'That’s the card itself; it’s what we’re changing. What do we write into it?')
C.s6.msgs.p1 → L3("Maydonga yozilgan matn qayerda turadi?", 'Где лежит то, что напечатали в поле?', 'Where does what’s typed in the field live?')
C.s6.msgs.cardListens → L3("Kartochkada hech kim yozmaydi — u jim qoladi. Yozishni maydon eshitishi kerak.", 'На карточке никто не печатает — она будет молчать. Слушать должно поле.', 'Nobody types on the card, so it would stay silent. The field is what should listen.')
C.s6.msgs.strListens → L3("Bu matn, element emas: unda addEventListener yo'q, qizil xabar chiqadi.", 'Это текст, а не элемент: у него нет addEventListener — будет красное.', 'That’s text, not an element: it has no addEventListener, so there will be red.')
C.s6.msgs.p2 → L3("Yozishni kim eshitishi kerak?", 'Кто должен слышать ввод?', 'Who should hear the typing?')
C.s6.msgs.keyPiece → L3("keydown harf maydonga tushmasdan oldin yuz beradi — kartochka bir qadam kechikadi.", 'keydown случается раньше, чем буква попадает в поле, — карточка отстанет на шаг.', 'keydown happens before the letter lands in the field, so the card would lag a step behind.')
C.s6.msgs.casePiece → L3("Katta harf bilan brauzer bunday hodisani bilmaydi — kartochka jim qoladi.", 'С большой буквой браузер такого события не знает — карточка будет молчать.', 'With a capital letter, the browser doesn’t know that event, so the card would stay silent.')
C.s6.msgs.p3 → L3("Qaysi hodisa «maydonda nimadir o'zgardi» degani?", 'Какое событие значит «в поле что-то изменилось»?', 'Which event means “something changed in the field”?')
C.s6.hints[0] → L3("Kartochkaga nima yoziladi, kim eshitadi va qaysi hodisa?", 'Что пишем на карточку, кто слушает и какое событие?', 'What goes on the card, who listens, and which event?')
C.s6.hints[1] → L3("Kartochkaga — yozilgan matn: maydon, nuqta, value. Maydon eshitadi. Hodisa — maydondagi har bir o'zgarishga.", 'На карточку — напечатанное: поле, точка, value. Слушает поле. Событие — на каждое изменение поля.', 'On the card: what’s typed, the field, a dot, value. The field listens. The event: one for every change in the field.')
C.s6.hints[2] → L3("Namunaga qarang: unda boshqa maydon va boshqa kartochka.", 'Посмотри на образец: там другое поле и другая карточка.', 'Look at the example: a different field and a different card.')
C.s6.hintLit → L3("Yonib turgan bo'lakni joyiga qo'ying.", 'Поставь подсвеченный кусочек на место.', 'Put the highlighted piece in its place.')
C.s6.ok → L3("Kartochka har harfni takrorlayapti — nima yozilsa ham!", 'Карточка повторяет каждую букву — что бы ни напечатали!', 'The card repeats every letter, whatever gets typed!')
```

### S7 — «Найди и почини»
```
C.s7.say → L3("Uchta maydon o'jarlik qilyapti! Ikkitasida qizil xabar ham chiqmaydi. Qani, qayerda buzilganini toping!", 'Три поля упрямятся! В двух даже красного нет. Найди, где сломалось!', 'Three fields are being stubborn! Two of them don’t even show red. Find where it broke!')
// R1 — textContent у поля
C.s7.rounds[0].goal → L3("Kerak: «Ali» yozilganda — «Salom, Ali!»", 'Нужно: при вводе «Аня» — «Привет, Аня!»', 'Goal: typing “Amy” gives “Hi, Amy!”')
C.s7.rounds[0].fixNo.inner → L3("Bu ham ichidagi matn — maydonda esa u yo'q.", 'Это тоже текст внутри — а у поля его нет.', 'That’s text inside too, and a field doesn’t have any.')
C.s7.rounds[0].fixNo.el → L3("Endi sahifada yozilgan matn emas, maydonning o'zi chiqadi.", 'Теперь на странице само поле, а не напечатанное.', 'Now the page shows the field itself, not what’s typed.')
C.s7.msgOk → L3("Bu qator to'g'ri. Funksiya har harfda ishlayapti — muammo u nimani o'qiyotganida.", 'Эта строка верна. Функция срабатывает на каждую букву — беда в том, что она читает.', 'This line is fine. The function works on every letter; the trouble is what it reads.')     // R1, строки 1–3, 5
C.s7.msgOk6 → L3("Bu qator to'g'ri: maydon input hodisasini eshitadi, Hodisalar bo'limida har harfga greet chaqiruvi bor. Funksiya nimani o'qiyotganiga qarang.", 'Эта строка верна: поле слушает input, в «Событиях» на каждую букву — вызов greet. Смотри, что функция читает.', 'This line is fine: the field listens for input, and Events shows a greet call on every letter. Look at what the function reads.')
C.s7.rounds[0].why → L3("Maydonning ichida matn yo'q: textContent bo'sh. Yozilgan matn value xususiyatida turadi.", 'У поля нет текста внутри: textContent пустой. Напечатанное лежит в value.', 'A field has no text inside: textContent is empty. What’s typed lives in value.')
C.s7.rounds[0].right → L3("Ism salomlashishga qaytdi!", 'Имя вернулось в приветствие!', 'The name is back in the greeting!')
C.s7.rounds[0].hint1 → L3("Hisobga qarang: maydondan nima o'qildi?", 'Посмотри на «Расчёт»: что прочитано у поля?', 'Look at Calculation: what was read from the field?')
C.s7.rounds[0].hint2 → L3("Maydonning ichida matn bormi? Yozilgan matn qayerda turadi?", 'Есть ли у поля текст внутри? Где лежит напечатанное?', 'Does a field have text inside? Where does what’s typed live?')
// R2 — склейка
C.s7.rounds[1].goal → L3("Kerak: 2 yozilganda — «Keyingi daraja: 3»", 'Нужно: при вводе 2 — «Следующий уровень: 3»', 'Goal: typing 2 gives “Next level: 3”')
C.s7.rounds[1].fixNo.str → L3("Baribir yopishdi: matn bilan matn yigirma bir bo'ldi.", 'Всё равно склеилось: текст и текст дали двадцать один.', 'Still glued: text and text made twenty-one.')
C.s7.rounds[1].fixNo.late → L3("Son chiqdi, lekin kech: oldin yigirma bir bo'lib yopishdi, keyin songa aylandi. Plyusdan oldin songa aylantiring.", 'Число получилось, но поздно: сначала склеилось двадцать один, потом стало числом. Превращай в число до плюса.', 'You got a number, but too late: first it glued into twenty-one, then it became a number. Turn it into a number before the plus.')
C.s7.msgOk2 → L3("Bu qator to'g'ri. Funksiya har raqamda ishlayapti — u qanday hisoblayotganiga qarang.", 'Эта строка верна. Функция срабатывает на каждую цифру — смотри, как она считает.', 'This line is fine. The function works on every digit; look at how it counts.')
C.s7.rounds[1].why → L3("value doim matn, son yoziladigan maydonda ham. Plyus ikki bilan birni yopishtirdi. Number matnni songa aylantiradi, shunda plyus qo'shadi.", 'value — всегда текст, даже в поле для чисел. Плюс склеил двойку и единицу. Number превращает текст в число, и тогда плюс складывает.', 'value is always text, even in a field for numbers. Plus glued the two and the one together. Number turns text into a number, and then plus adds.')
C.s7.rounds[1].right → L3("Daraja endi bittaga oshyapti!", 'Теперь уровень растёт на один!', 'Now the level goes up by one!')
C.s7.rounds[1].hint1 → L3("Hisobga qarang: value ichida son bormi yoki matn?", 'Посмотри на «Расчёт»: в value число или текст?', 'Look at Calculation: is value a number or text?')
C.s7.rounds[1].hint2 → L3("Plyus matnni yopishtiradi. Matnni qanday qilib songa aylantirish mumkin — va qachon: plyusdan oldinmi yoki keyinmi?", 'Плюс с текстом склеивает. Как превратить текст в число — и когда: до плюса или после?', 'Plus glues text. How do you turn text into a number, and when: before the plus or after?')
// R3 — value()
C.s7.rounds[2].goal → = R1
C.s7.rounds[2].fixNo.case → L3("Qizil xabar yo'q, lekin sahifada undefined: katta harfli xususiyat — boshqa nom.", 'Красного нет, но на странице undefined: свойство с большой буквы — другое имя.', 'No red, but the page shows undefined: a property with a capital letter is a different name.')
C.s7.rounds[2].fixNo.call → L3("Yana qavs — yana qizil xabar: value chaqirilmaydi.", 'Опять скобки — снова красное: value не вызывают.', 'Brackets again, red again: value isn’t something you call.')
C.s7.msgOk3 → L3("Bu qator to'g'ri. Qizil xabar har harfda chiqyapti: u qaysi qatordan kelayotganini konsol aytib turibdi.", 'Эта строка верна. Красное появляется на каждой букве — номер строки есть в консоли.', 'This line is fine. The red appears on every letter, and the console tells you which line it comes from.')
C.s7.rounds[2].why → L3("value — buyruq emas, xususiyat. Undan keyingi qavslarni JavaScript bajarishga urindi, shuning uchun har harfda qizil xabar chiqdi.", 'value — свойство, а не команда. Скобки после него JavaScript пытался выполнить, поэтому на каждой букве было красное.', 'value is a property, not a command. JavaScript tried to run the brackets after it, so every letter brought red.')
C.s7.rounds[2].right → L3("Qizil xabar yo'qoldi!", 'Красное исчезло!', 'The red is gone!')
C.s7.rounds[2].hint1 → L3("Qizil xabar qachon chiqdi: ishga tushgandami yoki harf yozilganda? Unda nima deyilgan?", 'Когда появилось красное — при запуске или на букве? Что в нём сказано?', 'When did the red appear: on Run or on a letter? What does it say?')
C.s7.rounds[2].hint2 → L3("value — buyruqmi yoki xususiyat? Undan keyin qavs kerakmi?", 'value — команда или свойство? Нужны ли после него скобки?', 'Is value a command or a property? Does it need brackets after it?')
C.s7.hint3Line, C.s7.hint3 — тексты Урока 25.
C.s7.ok → L3("Uchala maydon yana joyida ishlayapti!", 'Все три поля снова слушаются!', 'All three fields behave again!')
```

### S8 — «Поле отвечает»
```
C.s8.say → L3("Maydonning kodini endi boshidan oxirigacha o'zingiz yozasiz. Kartochka tanlang: sahifa har bir harfda xuddi undagidek o'zgarsin. Namuna yo'q, hammasini o'zingiz yozasiz!",
 'Код поля теперь целиком на тебе. Выбери карточку — пусть страница на каждой букве меняется, как на ней. Образца нет, всё пишешь ты!',
 'Now you write the field’s code from start to finish. Pick a card, and make the page change on every letter the way it shows. There’s no example; you write it all!')
C.s8.ask → L3("Kartochka tanlang va maydonni unga moslab o'rgating", 'Выбери карточку и научи поле работать, как на ней', 'Pick a card and teach the field to work like it shows')
C.s8.checklist[0] → L3("Funksiyaning nomi bor", 'У функции есть имя', 'The function has a name')
C.s8.checklist[1] → L3("Har bir input hodisasida funksiya chaqiriladi (addEventListener orqali)", 'На каждое событие input вызывается функция (через addEventListener)', 'Every input event calls the function (through addEventListener)')
C.s8.checklist[2] → L3("Har harfda sahifa kartochkadagidek, qizil xabarsiz", 'На каждой букве страница как на карточке, без красного', 'On every letter the page matches the card, with no red')
C.s8.checklist[3] → L3("Boshqa ismda va bo'sh maydonda ham to'g'ri", 'С другим именем и с пустым полем — тоже верно', 'Also right with another name and with an empty field')
// до запуска
C.s8.msgs.empty1 → L3("Funksiya nomi yozilmagan.", 'Не вписано имя функции.', 'The function name is missing.')
C.s8.msgs.empty2 → L3("Funksiya ichi bo'sh: har harfda nima bo'lishi kerakligini yozing.", 'Тело функции пустое: впиши, что должно происходить на каждой букве.', 'The function body is empty: write what should happen on every letter.')
C.s8.msgs.empty3 → L3("Oxirgi qator bo'sh: maydonni yozishni eshitishga o'rgatadigan qatorni yozing.", 'Последняя строка пустая: впиши строку, которая научит поле слышать ввод.', 'The last line is empty: write the line that teaches the field to hear typing.')
C.s8.msgs.CYR_JS — общий; cyrSel — Урок 23; cyrEv — Урок 27; cyrCls — Урок 26 (только в трёх местах, правка I Урока 27)
C.s8.msgs.nameBadFn, nameBusyFn, nameTaken — Урок 27, дословно
C.s8.msgs.noListen28 → L3("Maydon shunday o'rgatiladi: nameInp, nuqta, addEventListener, qavs ichida hodisa va funksiya.", 'Поле учат слушать так: nameInp, точка, addEventListener, в скобках событие и функция.', 'This is how a field learns to listen: nameInp, a dot, addEventListener, and in brackets the event and the function.')
// при запуске
C.s8.msgs.dupBox, syntax8, noFn8, name27, constBox, listenCase — Урок 27, дословно
C.s8.msgs.strFn → L3("Qizil xabar chiqdi: qo'shtirnoq ichida shunchaki matn, maydonga esa funksiya kerak. Funksiya nomi qo'shtirnoqsiz yoziladi.", 'В консоли красное: в кавычках — просто текст, а полю нужна функция. Имя функции пишут без кавычек.', 'Red in the console: in quotes it’s just text, but the field needs a function. A function name goes without quotes.')
C.s8.msgs.called28 → L3("Qavs bilan funksiya darhol, ishga tushganda bajarildi. Maydonga esa funksiyaning o'zi emas, uning javobi tushdi. Maydonga nom qavssiz beriladi.", 'Со скобками функция выполнилась сразу, при запуске. А полю досталась не сама функция, а её ответ. Полю отдают имя без скобок.', 'With brackets, the function ran right away, on Run. The field got its answer, not the function itself. The field gets the name without brackets.')
C.s8.msgs.callValue → = S5 R1 (текст без «когда»: правдив и при запуске, и на букве)
C.s8.msgs.notEl28 → L3("addEventListener faqat elementda bo'ladi, nuqtadan oldin turgan narsa esa element emas. Maydon nameInp qutisida.", 'addEventListener бывает только у элемента, а перед точкой не элемент. Поле лежит в коробке nameInp.', 'Only an element has addEventListener, and what’s before the dot isn’t an element. The field is in the nameInp box.')
C.s8.msgs.onPrefix28 / caseEv28 / early / keyupEv / changeEv / clickEv / otherEvent28 / noEvent28 → = S5 R2 (тексты нейтральные, подходят всем трём карточкам)
// на видимой серии
C.s8.msgs.bareValue → L3("Alohida value qutisi yo'q: value — maydonning xususiyati. nameInp, nuqta, value deb yozing.", 'Отдельной коробки value нет: value — свойство поля. Пиши nameInp, точка, value.', 'There’s no separate value box: value is a property of the field. Write nameInp, a dot, value.')     // только на событии (правка B)
C.s8.msgs.typeName → L3("Qizil xabar harf yozilganda chiqdi: funksiya ichida JavaScript bilmaydigan nom bor. Uni koddagi qutilar bilan solishtiring.", 'Красное появилось на букве: внутри функции имя, которого JavaScript не знает. Сравни его с коробками в коде.', 'Red appeared on a letter: there’s a name inside the function that JavaScript doesn’t know. Compare it with the boxes in the code.')
C.s8.msgs.typeNull → L3("Qizil xabar harf yozilganda chiqdi: qutida null, selektor sahifadan hech narsa topmagan. Selektorni tekshiring.", 'Красное появилось на букве: в коробке null — селектор ничего не нашёл на странице. Проверь селектор.', 'Red appeared on a letter: the box holds null, so the selector found nothing on the page. Check the selector.')
C.s8.msgs.typeType → L3("Qizil xabar harf yozilganda chiqdi: funksiya ichida buyruq yoki xususiyat kerakligidek yozilmagan. Harfma-harf solishtiring.", 'Красное появилось на букве: в функции команда или свойство записаны не так. Сравни буква в букву.', 'Red appeared on a letter: a command or property inside the function isn’t written the way it should be. Compare letter for letter.')
C.s8.msgs.silent28 → L3("Harflar yozildi, lekin funksiya bir marta ham ishlamadi. Kim eshitayotganini va qaysi hodisa berilganini tekshiring: nameInp va input.", 'Буквы печатались, а функция ни разу не сработала. Проверь, кто слушает и какое событие: nameInp и input.', 'Letters were typed, but the function never ran. Check who’s listening and which event: nameInp and input.')
C.s8.msgs.eqAssign → L3("Shartda bitta tenglik belgisi bor: u solishtirmaydi, maydondagi matnni almashtirib qo'yadi. Solishtirish uchun uchta tenglik belgisi kerak.", 'В условии один знак равно: он не сравнивает, а меняет то, что в поле. Для сравнения нужны три знака равно.', 'The condition has one equals sign: it doesn’t compare, it replaces what’s in the field. Comparing takes three equals signs.')     // правка E
C.s8.msgs.textOfInput8 → L3("Kod maydonning ichidan o'qiyapti, u yerda esa matn yo'q. Yozilgan matn value xususiyatida turadi.", 'Код читает текст внутри поля, а внутри пусто. Напечатанное лежит в value.', 'The code reads the text inside the field, and inside it’s empty. What’s typed lives in value.')
C.s8.msgs.elInText28 → L3("Sahifada yozilgan matn emas, maydonning o'zi chiqdi: value kerak.", 'На странице само поле, а не то, что в нём напечатано: нужно value.', 'The page shows the field itself, not what’s typed in it: you need value.')
C.s8.msgs.quotedValue → L3("Sahifaga kodning o'zi matn bo'lib chiqdi: qo'shtirnoq ichidagi hamma narsa shunchaki matn. Maydondagi matn qo'shtirnoqsiz o'qiladi.", 'На страницу попал сам код как текст: всё в кавычках — просто текст. То, что в поле, читают без кавычек.', 'The code itself landed on the page as text: everything in quotes is just text. What’s in the field is read without quotes.')     // правка D
C.s8.msgs.noFallback → L3("Maydon bo'shaganda sarlavha ham bo'sh qoldi: value ichida bo'sh matn. Bo'sh maydon uchun alohida matn kerak — maydon bo'shmi, tekshiring.", 'Когда поле опустело, заголовок тоже стал пустым: в value пустая строка. Для пустого поля нужен свой текст — проверь, пустое ли поле.', 'When the field emptied, the heading went empty too: value holds an empty string. An empty field needs its own text, so check whether the field is empty.')
C.s8.msgs.flipEach → L3("toggle har harfda almashtiradi — maslahat goh ko'rinib, goh yashirinib qolyapti. Maydon bo'sh yoki bo'sh emasligiga qarab hal qiling.", 'toggle переключает на каждой букве — подсказка то видна, то спрятана. Решай по тому, пустое ли поле.', 'toggle flips on every letter, so the hint keeps showing and hiding. Decide by whether the field is empty.')
C.s8.msgs.table28 → L3("Harflar yozilyapti, sahifa esa kartochkadagidek o'zgarmayapti. Kiritish jadvaliga qarang.", 'Буквы печатаются, а страница меняется не так, как на карточке. Посмотри на таблицу ввода.', 'Letters are being typed, but the page doesn’t change the way the card shows. Look at the typing table.')
// скрытая серия
C.s8.msgs.hiddenType → L3("Boshqa ism yozib, uni o'chirib ko'rdik — natija boshqacha chiqdi. Jadvalning oxirgi qatorlariga qarang.", 'Мы напечатали другое имя и стёрли его — вышло не то. Посмотри на последние строки таблицы.', 'We typed another name and erased it, and got something else. Look at the last rows of the table.')
C.s8.msgs.other8 → L3("Natija kartochkadagidek emas. To'rtta «tayyor» shartini birma-bir tekshiring.", 'Получилось не как на карточке. Проверь четыре условия «готово» по одному.', 'The result doesn’t match the card. Check the four “done” conditions one by one.')     // = Урок 27, дословно
C.s8.hints[0] → L3("Har harfda nima o'zgarishi kerak? Yozilgan matn qayerda turadi? Maydon bo'sh bo'lsa-chi?", 'Что должно меняться на каждой букве? Где лежит напечатанное? А что при пустом поле?', 'What should change on every letter? Where does what’s typed live? And what about an empty field?')
C.s8.hints[1] → L3("Har harfda bajariladigani funksiya ichiga yoziladi, u yerda nameInp.value o'qiladi. Oxirgi qator: nameInp, nuqta, addEventListener, qavs ichida qo'shtirnoqda input va funksiya nomi qavssiz.",
 'Что делать на каждой букве — внутрь функции, там читай nameInp.value. Последняя строка: nameInp, точка, addEventListener, в скобках input в кавычках и имя функции без скобок.',
 'What happens on every letter goes inside the function; read nameInp.value there. The last line: nameInp, a dot, addEventListener, and in brackets input in quotes and the function name without brackets.')
C.s8.hints[2] → L3("Namuna boshqa kartochka uchun yozilgan. Undan o'z kartochkangizga kerakli qismini oling.", 'Образец — для другой карточки. Возьми из него то, что нужно твоей.', 'The example is for a different card. Take from it what yours needs.')
C.s8.ok → L3("Sahifa har bir harfni sezyapti — kim nima yozmasin!", 'Страница чувствует каждую букву — что бы ни напечатали!', 'The page feels every letter, whatever gets typed!')
```
- «nameInp.value» в `hints[1]` звучит как «nameInp nuqta value»? Это решит голос, см. «Не проверено».
- Напечатанное, имена и код ученика в строки не входят.

### E1 — итог
```
C.e1.eyebrow → L3('Xulosa', 'Итог', 'Summary')
C.e1.ask → L3('Maydon har harfni eshitadi', 'Поле слышит каждую букву', 'The field hears every letter')
C.e1.roles.value → L3('nameInp.value — maydonda hozir turgan matn', 'nameInp.value — то, что сейчас в поле', 'nameInp.value: what’s in the field right now')
C.e1.roles.input → L3('addEventListener("input", f) — har harfda funksiya', 'addEventListener("input", f) — функция на каждую букву', 'addEventListener("input", f): the function on every letter')
C.e1.roles.once → L3('funksiyadan tashqaridagi value qatori maydonni bir marta, ishga tushganda o\'qiydi', 'строка с value вне функции читает поле один раз, при запуске', 'a value line outside a function reads the field once, on Run')
C.e1.roles.text → L3('value — matn: bo\'sh maydon — "", "2" + 1 — "21", Number — songa', 'value — текст: пустое поле — "", "2" + 1 — "21", Number — в число', 'value is text: empty field is "", "2" + 1 is "21", Number makes a number')
C.e1.say[k:'riddle'] → L3("Funksiyasiz value qatorim maydonni bir marta, ishga tushganda o'qigan ekan, har harfni esa input hodisasiga berilgan funksiya o'qiydi.",
 'Моя строка с value без функции, оказывается, прочитала поле один раз, при запуске, а каждую букву читает функция, отданная полю на событие input.',
 'My value line without a function read the field just once, on Run; every letter is read by a function given to the field for the input event.')
C.e1.say[k:'value'] → L3("value — maydonda hozir turgan matn: har o'qilganda yangisi.", 'value — то, что сейчас в поле: при каждом чтении свежее.', 'value is what’s in the field right now: fresh every time it’s read.')
C.e1.say[k:'input'] → L3("input hodisasi maydondagi har bir o'zgarishda yuz beradi: harf yozilsa ham, o'chirilsa ham.", 'Событие input случается при каждом изменении поля: и когда букву печатают, и когда стирают.', 'The input event happens on every change in the field, whether a letter is typed or erased.')
C.e1.say[k:'once'] → L3("Funksiyadan tashqaridagi qator maydonni faqat ishga tushganda o'qiydi, keyin unga qaramaydi.", 'Строка вне функции читает поле только при запуске и больше на него не смотрит.', 'A line outside a function reads the field only on Run and never looks at it again.')
C.e1.say[k:'text'] → L3("value doim matn: bo'sh maydonda — bo'sh matn, raqamlar esa yopishadi. Hisoblashdan oldin Number uni songa aylantiradi.", 'value — всегда текст: у пустого поля — пустая строка, а цифры склеиваются. Перед подсчётом Number превращает его в число.', 'value is always text: an empty field gives an empty string, and digits glue together. Before counting, Number turns it into a number.')
C.e1.say[k:'own'] → L3("Mana sizning sahifangiz: har harfda value yangidan o'qilyapti.", 'А вот твоя страница: на каждой букве value читается заново.', 'And here’s your page: on every letter, value is read afresh.')
C.e1.say[k:'ownKodi'] → L3("Mana mening salomlashishim: har harfda value yangidan o'qilyapti.", 'А вот моё приветствие: на каждой букве value читается заново.', 'And here’s my greeting: on every letter, value is read afresh.')
C.e1.say[k:null] → L3("Endi sahifa har bir harfni eshitadi. Lekin o'yinda hamma narsa yozilmaydi: qiyinlikni variantlar orasidan tanlashadi, ovozni yoqib-o'chirgich bilan yoqishadi. O'yinchi nimani tanlaganini qanday bilamiz? Bu — keyingi darsning mavzusi!",
 'Теперь страница слышит каждую букву. Но в игре не всё печатают: сложность выбирают из вариантов, звук включают переключателем. Как узнать, что выбрал игрок? Это — тема следующего урока!',
 'Now the page hears every letter. But not everything in a game is typed: difficulty is picked from options, and sound is turned on with a switch. How do we know what the player picked? That’s the topic of the next lesson!')
```
- `riddle` — разгадка одной фразой, как требует E1 методиста.
- В голосе моста нет `change`, `select`, «ro'yxat», названия и номера урока. Тема названа вопросом «что выбрал игрок».
- «Endi sahifa har bir harfni eshitadi» перекликается с началом моста Урока 27 («Endi sahifa bosishga javob beradi»).
- `UI.nextLesson` + `UI.next` — печатно.

## 4. Правки, которые меняют механику или данные (на подтверждение методисту)

**A. `callValue` — условие шире** (S5 R1 и R3):
- `v` подходит под «value, затем необязательные пробелы и `(`», без учёта регистра: `value()`, `value( )`, `value("")`;
- проверка стоит до `whole`, как в черновике.
- Сейчас `value("")` уходит в `whole`. Это правдиво, но мимо сути.

**B. S8 `bareValue` — только на событии** (видимая и скрытая серия).
- ReferenceError «value is not defined» при запуске идёт по общему порядку:
  - неизвестное имя начинает второй аргумент `¤3` → `noFn8`;
  - иначе → `name27`.
- Причина — раздел 2, п. 3.

**C. S8 `silent28`** — условие «за видимую серию в журнале нет ни одного вызова функции». Если вызовы есть, причины идут дальше.

**D. S8, новый `quotedValue`:**
- в `¤2` есть строка в кавычках, где встречается `value` (без учёта регистра);
- в таблице ввода текст страницы содержит эту строку.
- Место — после `elInText28`, перед `noFallback`. Сейчас такой случай уходит в `table28`.

**E. Таблица ввода и запись в поле из кода:**
- столбец `UI.inField` показывает настоящее `value` после обработки события, а не строку серии. Без записи из кода они совпадают;
- следующая буква серии печатается к настоящему значению, как в браузере;
- новый `eqAssign` — первым в группе «состояние не как на карточке» (после `silent28`). Условие: в `¤2` внутри `if (` есть `.value =` с одним `=`, и после события настоящее `value` отличается от строки серии.

**F. S5 R3:** если после нажатия поля `#name` нет в документе (запись `outerHTML` и т. п.) → `other`, до `textOfInput3`.

**G. S3:**
- подпись мини-страниц — из данных раунда: `UI.afterTyping` с `{s}` или `UI.afterErase` с `{s}` и `{n}`, как правка C Урока 27;
- у каждого раунда `hints[0]`, `hints[1]`, затем общий `C.s3.hint3` Урока 27. В черновике подсказок S3 нет.

**H. `OUT` и данные серий:**
- `OUT.ali` — ровно три буквы во всех языках (Ali / Аня / Amy), `OUT.ok` — две. На этом стоят `why` и `twin.why` S3 R2;
- абзац `.hint` — новый ключ `OUT.nameHint`: `OUT.hint` Урока 23 уже занят текстом меню;
- новые ключи `OUT.namePh`, `helloStart`, `helloPre`, `clear`, `lvlPh`, `nextLvl`, `profile`, `nickPh`, `nickLabel`, `changes`, `bars`, `lochin`, `madina`, `oneLetter`, `cityLabel`;
- строки в коде — своего языка (RU `"Привет, "`, `"Следующий уровень: "`, `"Ник: "`, `"Изменения: "`, `"Город: "`).

**I. S8, карточки:**
- цель карточки печатно — `C.s8.cardGoal[0..2]`;
- мини-таблица — `UI.inField` · `UI.onPage`, пустое поле — `UI.emptyField`;
- у «Maslahat» ячейки — `OUT.hidden` / `OUT.shown` Урока 27.

**Проверить исполнителю по всему уроку:**
- «ya'ni» — один раз, в S1 `say[1]`;
- «javob» / «ответ» / “answer” — только в S8 `called28`;
- «ro'yxat» нет ни в одной строке;
- «value o'qiladigan qator» — строка кода, «value yozuvi» — строка «Памяти»;
- «kulrang yozuv» / «серая надпись» / “grey text” — `placeholder`; «maslahat» / «подсказка» / “hint” — только абзац `.hint` и карточка;
- аффиксы не клеятся к коду: «value xususiyati», «input hodisasi», «greet funksiyasi», «nameInp qutisi», «n qutisi»;
- «xato» в речи нет;
- RU без рода ученика, род только у Коди («я задал», «поторопился я»);
- номера урока в речи нет;
- символов `+ = < > / { } ( ) ;` и квадратных скобок в звучащих строках нет. `E1.roles`, `goal`, `cardGoal`, `UI.*` и `JE_UI.valueLine` — печатные;
- в русских текстах нет слова «очков»; «Изменения: N», «стёрто букв: N» — без согласования с числом;
- ни одна третья ступень (`cityInp.value`, `area.addEventListener("input", count)`, `cityInp.value = ""`, образец `copy` / `preview`, образцы S8 другой карточки) не совпадает со строкой ответа.
