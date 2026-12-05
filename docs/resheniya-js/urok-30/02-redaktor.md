Агент: редактор узбекского · Область: Урок 30 JS «Формы: submit» (`lessons/javascript/17q1-formy.jsx`, n: 17, часть k: 1), этап «сценарий», шаг 2 «В0»
Запуск: 05.12.2026 · Версия: тексты к черновику методиста v1. Сверены с подтверждением Урока 29: оно пришло во время работы и учтено сразу, по пунктам — раздел 5.

**Файлы** (прочитаны, ничего не менял, ничего не коммитил):
- `docs/resheniya-js/urok-30/01-metodist.md` — целиком.
- `docs/resheniya-js/urok-29/03-metodist-podtverzhdenie.md`:
  - прочитаны п. 1, 2, 4 (4.1–4.5), 5, 6, 7;
  - п. 3 (порядок причин Урока 29) не открывал — Урок 30 его не берёт.
- Мои документы:
  - `urok-29/02-redaktor.md` — ключи и мост, зачины;
  - `urok-28/02-redaktor.md` — тексты S5–S8 дословно.
- `urok-28/03` — целиком.
- `urok-27/02`, `urok-27/03`, `urok-25/03` (решение G) — выдержки по поиску.
- `urok-26/03`, `urok-24/03` п. 5, `urok-23/03` п. 4.3 в этом заходе сам не открывал, опирался на их пересказ в 27/03, 28/03, 29/03 и 30/01.
- Как в курсе называют вещи:
  - `tools/forma7/z7.src.jsx` — «anketa», «form ichida turgan tugma butun anketani yuboradi», «sahifa qaytadan ochildi, maydonlar tozalanib qoldi», «javoblar»;
  - META HTML-уроков 13–14 («o'z anketangiz»);
  - `tools/js8/j8.src.jsx` — «birinchi qiymat birinchi parametrga tushadi»;
  - `tools/jsengine/ui.part.jsx` — `JE_UI.param` «parametr», `JE_UI.inside` «{fn} ichida».

Языки: uz/ru/en · Итог: тексты готовы.
- 17 мест черновика были бы неправдой на части ввода или на экране. Ещё 12 расходятся с Уроками 25–29 или с правилами курса (раздел 2).
- 14 правок механики и данных, A–N, ждут подтверждения методиста (раздел 4).

**Охват:**
- META, `UI`, `JE_UI`, `OUT`;
- карточки, цели и чек-лист S8;
- S1: `ask[0..2]`, `say[0..2]`, `riddle`, `askDone`;
- S2 и S4: `say`, все остановки, помощь 1-2-3;
- S3: `say`, `ask`, реакции трёх раундов, `riddle`, `why`, `twin.why`, похвалы. Подсказки раундов, `hint3` и `twinNo` дописаны — в черновике их нет;
- S5: все причины трёх раундов, `evTail`, подсказки, похвалы, `ok`;
- S6: ключи по местам, подсказки, `ok`;
- S7: `fixNo`, `msgOk*`, `why`, подсказки, цели, похвалы;
- S8: причины до запуска, при запуске, на видимой и скрытой серии, подсказки, `ok`;
- E1: плашки, речь, мост к проверке анкеты.

**Не проверено:**
- **Голос.** Как v4 turbo читает внутри узбекской фразы «preventDefault», «submit», «event», «addEventListener», «type», «Enter». Проверит только прогон с сервисом.
- **Chrome — порядок на Enter.** `change` приходит до синтетического `click` и `submit`. Так решили 29/03 п. 4.5 (4) и 01 по исходникам Blink («Form submission finishes editing, just as loss of focus does»), прогона не было. Тексты от порядка не зависят.
- **Chrome — `addEventListener(тип, undefined)`.** По WebIDL (callback допускает null) ошибки не будет. 29/03 п. 5.12 и 01 ждут здесь TypeError «parameter 2». Мои тексты правдивы в обоих случаях (раздел 2, п. 5).
- Точные пробелы в `form.textContent` у «Turnir».
- Вывод `tekshir.mjs`: исходника ещё нет.
- Есть ли в каждой видимой серии S8 шаг «Maydon bosildi» до букв. От этого зависит формулировка `pressForm` (правка B).

## 1. Ответы на вопросы методиста

**1. Форма — «anketa», в речи всегда.**
- Так в курсе HTML: «form ichida turgan tugma butun anketani yuboradi», названия тем 13–14 «…o'z anketangiz». Так же в мосте E2 и в цитате S1.
- Тег и коробку называем по-английски: `form`. Аффикс — на следующее слово: «form tegi», «form qutisi».
- META по 29/03 — «30-dars. Formalar: submit». Это печатное название темы из `_course.js`, в голосе «forma» не звучит.
- «Keyingi dars» — «Formani oddiy tekshirish», та же семья печатных названий.
- Чат S6 зовём «chat», карточки S8 — их именами. «Anketa» на них не натягиваем.
- RU — «анкета» (как в HTML-курсе RU), «форма» только в печатных названиях. EN — “form”.
- В HTML-курсе ответы анкеты названы «javoblar». В JS «javob» с Урока 15 — только результат вызова. Поэтому данные анкеты — «anketadagi ma'lumot» / «данные анкеты» / “form data”.

**2. Отправка — «yuborish».**
- Формы: «anketa yuborildi / yuborilyapti», кнопка «Yuborish» / «Отправить» / “Send”.
- `submit` — «anketa yuborilganda keladigan hodisa», в S2: «submit — «anketa yuborilyapti» degani».
- Перевод слова submit — «topshirish» (как «hujjat topshirish»). Он звучит только в подсказках и в `evTail`.

**3. `preventDefault` — «odatiy ishni bekor qiladi».**
- «oddiy ish» из черновика значит «простая работа», а default — «odatiy».
- Обычное дело анкеты — «yuborib, sahifani qaytadan ochish».
- Единственное «ya'ni» урока стоит здесь, в S2 `steps[2]`: «preventDefault, ya'ni «odatiy ishni qilma»».
- RU — «обычное действие / обычное дело», EN — “default action / default thing”.

**4. «sahifa qaytadan ochildi» — да.** Это слова HTML-урока, моста и 29/03 п. 4.5 (1). Не «yangilandi» и не «qayta yuklandi». RU — «открылась заново», EN — “opened again”.

**5. `event` — «hodisa haqidagi obyekt».**
- Не «hodisa ma'lumotlari»: «ma'lumot» занято данными анкеты.
- «Ya'ni» на `event` не трачу: слово «obyekt» ученик знает с Урока 21. Опора на тот урок — «obyektlar darsidagidek, ichida nomli ma'lumotlar bor».

**6. «birinchi parametr» — да, с глаголом Урока 14:** «birinchi parametrga tushadi».

**7. «brauzer «Yuborish» tugmasini o'zi bosadi».** «bosib yuboradi» не беру: оно значит «нажать нечаянно». RU — «браузер сам нажимает кнопку», EN — “the browser taps the button itself”.

**8. Печатно** (полностью — раздел 3):
- `UI.sendTable` не заводим (29/03): таблица — `UI.pickTable` «Harakatlar jadvali» ссылкой.
- Строки таблицы:
  - свои — `UI.tapRow`, `UI.typedRow`, `UI.sendRow`;
  - ссылкой — `UI.pickRow`, `UI.enterRow`, `UI.leaveRow`.
- `UI.typedRow` нужен, если серия пишет слово одной строкой (как в черновике). Если движок оставит строки по буквам, то берётся `UI.letterRow` Урока 29.
- `UI.formLbl` — «anketa» / «анкета» / “form” (правка J).

**9. `OUT`** (правка I):
- **Имена.** Игрок тот же, что в Уроках 28–29: `OUT.ali` ссылкой (Ali / Аня / Amy), к нему `OUT.aliAdd` — «sher» / «7» / «7». Получается «Alisher» / «Аня7» / «Amy7».
  - RU «Ник» + «ита» не беру: «Ник» уже значит никнейм (`OUT.nickPh` Урока 28).
  - Цифра в нике естественна для игр. Это 7, а не 1–4: никаких вопросов согласования.
- **Kodi:** «Kodi» + «jon» / «7» / «7».
- **Блюда.** Тексты не совпадают с `value` ни в каком регистре (J Урока 29): «Osh» / `osh`, «Somsa» / `somsa`, “Pizza” / `pizza` совпали бы. Поэтому:
  - uz «Milliy osh / Pitsa / Tandir somsa», в скрытой серии «Palov»;
  - RU «Плов / Пицца / Самса», в скрытой «Плов с мясом»;
  - EN “Pilaf / Pizza slice / Samsa”, в скрытой “Rice pilaf”.

**10. Карточки:** «Ro'yxat» / «Запись» / “Sign-up”, «Buyurtma» / «Заказ» / “Order”, «Fikr» / «Отзыв» / “Feedback”.

**11. Урок 31 печатно:** «Formani oddiy tekshirish» / «Простая проверка формы» / “Simple form check”.

**12. Зачины** — новые, без оборотов Уроков 13–29:
- S1 `say[0]` — «Bugun shuni hal qilamiz.»;
- S1 `riddle` — «Bir lahza chiqdi-yu, g'oyib bo'ldi!»;
- S3 `riddle` — «Hodisani almashtirish yetmas ekan!»;
- E1 `riddle` — «…deb ishongan edim!»;
- S5 — «Turnir anketasini endi o'zingiz tuzatasiz»;
- S7 — «Uchta anketada nimadir buzilgan.»;
- S8 — «Endi butun anketani o'zingiz o'rgatasiz… Namuna kerak emas — kartochkaning o'zi yetarli!»;
- мост — «Buni keyingi darsda hal qilamiz!».

Похвалы:
- S3 — «Bir lahzalik «Rahmat»ni payqadingiz! / Tugmaning jimligi sizni aldamadi! / Bir martalik o'qishni ilg'adingiz!»;
- S5 — «Anketa yuborilishni eshityapti! / Sahifa joyida qoldi! / Ism yuborilgan lahzada o'qildi!»;
- S7 — «Endi «Rahmat» qolyapti! / Endi anketa quloq solyapti! / Ism yana sahifada!».

**13. Образы помощи — оба подходят.**
- Мессенджер: нажали «Отправить», сообщение ушло, а чат на месте.
- Анкета у врача — со словом «grafa» («Ism» grafasi, «Yosh» grafasi). «qator» — строка кода, «quti» — переменная.

**14. RU:** «анкета» во всей речи, «отправить» во всех строках, кнопка «Отправить». Род ученика не звучит; род есть только у Коди («я был уверен»).

**К п. 6.1 черновика (флажок в мосте)** — решено в 29/03 п. 4.2: мост называет «ism, qiyinlik», флажка на странице нет. Правка не нужна.

## 2. Замечания к замыслу

**Неправда на части ввода или на экране:**

1. **S7 R3 `fixNo.text` «вышло «Rahmat, Yuborish!»».**
   - Страница «Turnir» — с `<label>Qiyinlik <select>…</select></label>`.
   - `form.textContent` — это «Qiyinlik», «Oson», «Qiyin», «Yuborish» с пробелами.
   - Новый текст — про подпись, тексты вариантов и кнопку (правка E). Случай п. 5.14 01 «пробелы и «Yuborish»» верен только для формы без подписи и списка (чат).
2. **S1 `say[1]` «всё стёрлось — и имя, и сложность».**
   - Засчитывается отправка без имени, а выбирать сложность `ask` не просит.
   - Правда при любом вводе: «maydon tozalanib qoldi, qiyinlik ham boshidagi holiga qaytdi» (правка L).
3. **`onPrefix30` / `caseEv30` «форма молчит».** Форма не молчит: она отправилась, страница открылась заново. Молчит функция. Берём `onPrefix28` / `caseEv28` ссылкой: они нейтральны и правдивы (правка A).
4. **`noParam30` «пишут в скобках после имени функции».**
   - Заголовок S8 `function ¤1(event)` печатный, поэтому путь к `noParam30` один — анонимная функция без параметра.
   - У анонимной функции имени нет. Текст: «u funksiya qavsida yoziladi» (правка G).
5. **`called30`.**
   - Если тело начинается с `event.preventDefault()`, то `send()` в подписке падает внутри функции при запуске: «reading 'preventDefault'». До `addEventListener` дело не доходит вовсе, поэтому «форме досталась не функция» — неправда. По той же причине «uning javobini oldi» из `called28` здесь неправда.
   - Если тело `event` не трогает, функция молча выполняется при запуске. `addEventListener(…, undefined)` по WebIDL ошибки не даёт. Дальше путь уходит в «ни разу не вызвана», и `silent30` «ни разу не сработала» соврёт: функция работала при запуске.
   - Свой `called30` правдив на обоих путях и не спорит с `called28`. Условие «parameter 2» — сверить в Chrome (правка F).
6. **`bareValue30` при запуске** (S8, шаг 6). Голое `value` при запуске может стоять только в `¤3`, и совет «maydon qutisi, nuqta, value» уводит в сторону. Как правка B Урока 28 и A Урока 29: только на событии, при запуске — `noFn8` / `name27` (правка D).
7. **«только event.preventDefault» (S3 `riddle`, E1 `riddle`).**
   - `returnValue = false` тоже отменяет отправку, а S5 R2 засчитывает его успехом.
   - `click` у кнопки с отменой тоже работает.
   - Убираем «только» (правка L).
8. **`inputForm`, `changeForm` говорят «Rahmat», `keyForm` — «Yuborish».** Эти ключи звучат и в S8. У «Buyurtma» кнопка «Buyurtma berish», у «Fikr» нет «Rahmat». Тексты нейтральны к карточке (правка B).
9. **`caseCmd` «…и страница открылась заново».** В S8 ошибка может прийти после верного `preventDefault()`, и тогда страница на месте. Текст без этой фразы. `noCmd30` звучит только в S5 R2, где строка 5 первая, поэтому там фраза о перезагрузке правдива и остаётся (правка C).
10. **`eventValue` «имени там нет».** У «Fikr» и «Buyurtma» данные — не имя. Текст: «anketada yozilgan va tanlangan ma'lumot u yerda yo'q» (правка D).
11. **`elInText30` «не то, что напечатано».** При `[object HTMLSelectElement]` ничего не печатали. Текст: «maydonning o'zi chiqdi, undagi ma'lumot emas» (правка D).
12. **`dotTwice` Урока 28 «Faqat xususiyat nomini yozing» в S5 R2.** `preventDefault` — команда, а не свойство. Нужен свой `dotTwice30` (правка C).
13. **`undef30`.** `undef` Урока 28 «maydonda… yo'q» соврёт на `msg.val` (абзац — не поле). Свой нейтральный: «bunday xususiyat yo'q» (правка D).
14. **`labelHidden` на `selectedIndex`.** «u matnga qarayapti» — неправда: номер смотрит на порядок. `selectedIndex` → `indexOrder` Урока 29, а `labelHidden` — только на тексте варианта (правка H).
15. **`byHand30` «на странице прежние».** При `nameInp.value + ": pizza"` выходит «Madina: pizza», то есть данные прежние лишь отчасти. Текст говорит про код: «kodda oldingi ma'lumot qo'lda yozib qo'yilgan» (правка H).
16. **`reload30` «Отменяет preventDefault со скобками».**
    - В S8 `preventDefault()` мог выполниться на событии, которое не отменяет отправку (`focusin` у формы). Тогда совет звучит, хотя команда на месте.
    - Текст: «Yozilgan kod yuborishni bekor qilmadi» (правка G).
17. **`noParens30` «это только её имя».** В S8 то же условие ловит `event.preventDefault = true`, а это уже присваивание. Аналогия, правдивая для обоих случаев: «xuddi qavssiz yozilgan funksiya chaqirilmagani kabi» (правка C).

**Расхождения с Уроками 25–29 и правилами курса:**

18. **Ответ в причинах (решение D Урока 27).**
    - Ответа нет в: `otherEvent30`, `noEvent30`, `noCmd30`, `whole30`, `reload30`, `noPrevent`, `noBox30`, `undef30`, `wrongProp30`. Им же не положен `evTail` (правка A).
    - Близкие промахи ответ называют: `pressForm`, `inputForm`, `changeForm`, `keyForm` (с `evTail`), `noParens30`, `caseNoParens`, `caseCmd`, `bareCmd`, `cmdNotEvent`, `bareValue30`, `formValue`, `eventValue`, `elInText30`, `submitNotForm`, `noClear`, `called30`, `noParam30`.
19. **«коробка для полей» про форму** (S4 `steps[2]`, `formValue`, `fixNo`, `why`). «Коробка / quti» в курсе — переменная. Текст: «anketa maydonlarni o'z ichiga oladi, ma'lumot esa maydonlarning o'zida».
20. **«oddiy ish»** в `JE_UI.prevented` и речи → «odatiy ish».
21. **«начинается заново»** (01, затруднения и S2) → «открывается заново», слова моста (29/03 п. 4.5 (1)).
22. **«javob»** — ни в одной строке урока. Слово «javoblar» HTML-курса не берём.
23. **«variant» как вариант ответа:** `C.s3.hint3` Урока 27 в S3 не годится — на странице есть настоящие варианты. Свой `hint3`, текст как у `C.s2.hint3` Урока 29 («bashorat»), плюс `twinNo` и подсказки раундов (правка K).
24. **«yozuv»** занят → «matn», ««Rahmat» matni».
25. **Два слова для одного:**
    - `UI.formLbl` «forma» при речи «anketa» → «anketa» (правка J);
    - S6 «анкета» про чат → «chat» (правка N).
26. **Аффиксы при коде:** «event parametriga», «preventDefault buyrug'i», «form qutisi», «submit hodisasini», «send funksiyasi», «thanks chaqiruvi». Не «event ga», «submit ni».
27. **RU, род:** S8 «Без образца, сам!» → «справишься по карточке».
28. **Образцы третьей ступени:** параметр `ev` в S5 R2 и S6 — единственное место, где он не `event`. Ученик только что узнал «event — birinchi parametr»; лучше везде `event` (правка M).
29. **`UI.sendTable`** → `UI.pickTable` ссылкой (29/03).

**Проверка вводов, которые назвал координатор:**

| Ввод | Где | Что выходит | Причина | Правдиво |
|---|---|---|---|---|
| `submit` у кнопки | S3 R2 | `send` не вызван, перезагрузка | `works` / `flash` / `err2`, `why` | да |
| то же | S7 R2 | то же | исходная поломка, `msgOk2`, `why` | да |
| то же | S8 | то же | `submitNotForm` | да |
| `submit` у поля | S7 R2, S8 | то же | `fixNo.field` / `submitNotForm` | да |
| `"click"` у анкеты | S5 R1 | функция на нажатии в поле; с отменой кнопка и Enter не отправляют | `pressForm` (о перезагрузке не говорит) | да |
| то же | S6 | кусочек | `clickPiece30` | да |
| то же | S8 | по строке «Maydon bosildi» | `pressForm` | да |
| `"click"` у кнопки + отмена | S8 | Enter нажимает кнопку сам — работает | успех + `UI.clickToo30` | да |
| `event.preventDefault;` | S5 R2 | выражение без действия, перезагрузка | `noParens30` | да |
| то же | S6 | кусочек | `noParensPiece` | да |
| то же | S7 R1 | исходная поломка | `why` | да |
| то же | S8 | то же | `noParens30` | да |
| `event.preventDefault = true` | S7 R1 / S8 | expando, перезагрузка | `fixNo.assign` / `noParens30` (правка C) | да |
| `preventDefault()` без `event` | S7 R1 / S8 | ReferenceError при отправке (и в Chrome), перезагрузка | `fixNo.bare` / `bareCmd` | да |
| `form.preventDefault()` | S8 | TypeError | `cmdNotEvent` | да |
| `event` без параметра | S8 (только анонимная без параметра) | по G — ReferenceError; в Chrome сработал бы `window.event` | `noParam30` | да на пути движка (правка G) |
| `form.value` | S4, запуск 2 | `undefined` | `steps[2]` | да |
| то же | S5 R3 | то же | `formValue` | да |
| то же | S6 | то же | `formPiece` | да |
| то же | S7 R3 | то же | исходная поломка | да |
| то же | S8 | то же | `formValue` | да |
| `form.textContent` | S7 R3 | «Qiyinlik Oson Qiyin Yuborish» | `fixNo.text` | да после правки E |
| `.value` вне функции | S3 R3 + близнец | прочитано один раз при запуске | `once`, `twin.why` | да |
| `"Submit"` | S3 R2 близнец / S5 R1 / S7 R2 / S8 | регистрируется молча, перезагрузка | `twin.why` / `caseEv28` / `fixNo.case` / `caseEv28` | да |
| `"onsubmit"` | S5 R1, S8 | то же | `onPrefix28` | да |
| Enter | S2, S3 R1 близнец, серии | синтетический `click` кнопки, затем `submit` | `steps[3]`, `twin.why`, `UI.clickToo30` | да (сверить порядок с `change`) |
| без `preventDefault` | S1, S3 R1 | перезагрузка | `say[1]`, `riddle`, `kodi` | да |
| `return false;` | S8 | не отменяет | `noPrevent` | да |
| `event.returnValue = false` | S5 R2, S8 | отменяет | успех | — |
| `stopPropagation()` | S5 R2, S8 | не отменяет | `stopProp` | да |
| `send()` в подписке | S8 | TypeError внутри функции при запуске или тихо | `called30` (правка F) | да |
| `"send"` в подписке | S8 | TypeError «parameter 2» | `strFn` (28/03) | да |
| `keydown` у анкеты | S5 R1 | буквы не входят, в части А перезагрузка | `keyForm` | да |
| `input` / `change` у анкеты | S5 R1, S8 | функция на буквах / при уходе на кнопку, перезагрузка | `inputForm` / `changeForm` | да |
| `nameInp.textContent` | S5 R3, S8 | `""` | `textOfInput8` | да |
| `food.textContent` | S8 | тексты всех вариантов | `allText7` | да |
| `selectedIndex` | S8, скрытая серия | порядок другой | `indexOrder` (правка H) | да |

**Риски длины на 360×640:**
- S1 `riddle` — около 65 слов uz; S2 `steps[1]` — около 55; S3 `riddle` — около 60; E1 мост — около 50. Всё в норме.
- `UI.clickToo30`, `C.s8.checklist[2]` и `cardGoal[1]` в RU — по две строки.
- Строки таблицы: ««Buyurtma berish» bosildi» — 25 знаков, ««Tandir somsa» tanlandi» — 23.
- Мини-полосы S3: «Bir lahzadan keyin» — 18 знаков, в два кадра в строку помещается.

## 3. Тексты

Узбекский первым, затем RU на «ты» без рода, затем EN на “you”.
- Звучащие строки — без символов `+ = < > / { } ( ) ;` и квадратных скобок, числа словами.
- Напечатанное, выбранное, имена и код ученика ни в одну строку не входят, `sayHide` не нужен.
- Тексты страниц, вариантов и строки серий — только из `OUT`.

### META, UI, JE_UI, OUT
```
META.lessonTitle → L3('30-dars. Formalar: submit', 'Урок 30. Формы: submit', 'Lesson 30. Forms: submit')     // 29/03 п. 4.5 (2)

UI.reloaded → L3('Sahifa qaytadan ochildi', 'Страница открылась заново', 'The page opened again')              // статус; в «Hodisalar» — разделитель «↻ » + текст
UI.reloadCancelled → L3('↻ qaytadan ochilish bekor qilindi', '↻ открытие заново отменено', '↻ reopening cancelled')
UI.formLbl → L3('anketa', 'анкета', 'form')                                                                   // ярлык формы в «Hodisalar» (правка J)
UI.tapRow → L3('Maydon bosildi', 'Нажали на поле', 'Tapped the field')
UI.typedRow → L3('«{s}» yozildi', 'Напечатали «{s}»', 'Typed “{s}”')                                          // {s} — слово серии из OUT; при строках по буквам — UI.letterRow Урока 29
UI.sendRow → L3('«{s}» bosildi', 'Нажали «{s}»', 'Tapped “{s}”')                                              // {s} — текст кнопки со страницы
UI.now → L3('Darhol', 'Сразу', 'Right away')
UI.later → L3('Bir lahzadan keyin', 'Через миг', 'A moment later')
UI.trySend → L3("Endi o'zingiz yozib, yuborib ko'ring", 'Теперь попробуй написать и отправить', 'Now try typing and sending yourself')
UI.clickToo30 → L3("click ham ishlaydi: Enter bosilganda brauzer tugmani o'zi bosadi. Lekin odatda submit hodisasini anketaning o'zi kutadi.", 'click тоже работает: на Enter браузер сам нажимает кнопку. Но обычно submit ждёт сама анкета.', 'click works too: on Enter, the browser taps the button itself. But usually the form itself waits for submit.')
UI.next → L3('Formani oddiy tekshirish', 'Простая проверка формы', 'Simple form check')                         // печатно, без номера
UI.pickTable, UI.didWhat, UI.pickRow, UI.enterRow, UI.leaveRow — Урок 29; UI.events, UI.onPage — Урок 28;
UI.waiting, UI.done, UI.stopped — Урок 27; UI.nextLesson, UI.expected, UI.got, UI.mem, UI.conEmpty, UI.run, UI.finish, UI.twinNext, UI.unchecked — Уроки 23–27.

JE_UI.prevented → L3('odatiy ish bekor qilindi', 'обычное действие отменено', 'default action cancelled')         // «Hisob»: event.preventDefault() → …
JE_UI.reload → L3('↻ sahifa qaytadan ochildi', '↻ страница открылась заново', '↻ the page opened again')
JE_UI.param («parametr»), JE_UI.inside («{fn} ichida») — движок; это `UI.paramKind` и «send ichida» черновика.
JE_UI.valueLine — Урок 28; JE_UI.noListener — Урок 27.
Запись `SubmitEvent { type: "submit", … }` в «Памяти» и строка консоли `Navigated to index.html?` — одинаково на трёх языках.

OUT.title, OUT.redErr — Урок 23; OUT.namePh, OUT.ali, OUT.madina, OUT.kodi, OUT.cityLabel — Урок 28; OUT.levelLabel, OUT.easy, OUT.hard — Урок 29.
OUT.tourTitle → L3('Kodi Run turniri', 'Турнир Kodi Run', 'Kodi Run tournament')
OUT.send → L3('Yuborish', 'Отправить', 'Send')
OUT.regStart → L3("Ro'yxatdan o'ting", 'Запишись на турнир', 'Sign up below')
OUT.thanksPre → L3('Rahmat, ', 'Спасибо, ', 'Thanks, ')                         // в коде: OUT.thanksPre + nameInp.value + "!"
OUT.aliAdd → L3('sher', '7', '7')                                                // «Alisher» / «Аня7» / «Amy7»
OUT.kodiAdd → L3('jon', '7', '7')                                                // «Kodijon» / «Kodi7» / «Kodi7»
OUT.chatTitle → L3('Kodiga xabar', 'Напиши Коди', 'Message Kodi')
OUT.msgPh → L3('Xabaringiz', 'Твоё сообщение', 'Your message')
OUT.lastPre → L3('Oxirgi xabar: ', 'Последнее сообщение: ', 'Last message: ')   // до отправки — OUT.lastPre + "—"
OUT.hi → L3('Salom', 'Привет', 'Hi')                                             // видимая серия S6, потом дописывается «!»
OUT.thanks → L3('Rahmat', 'Спасибо', 'Thanks')                                   // скрытая серия S6
OUT.orderTitle → L3('Buyurtma', 'Заказ', 'Order')
OUT.foodLabel → L3('Taom', 'Блюдо', 'Dish')                                      // текст label у #food (правка I)
OUT.osh → L3('Milliy osh', 'Плов', 'Pilaf')                                      // value="osh"
OUT.pizza → L3('Pitsa', 'Пицца', 'Pizza slice')                                  // value="pizza"
OUT.somsa → L3('Tandir somsa', 'Самса', 'Samsa')                                 // value="somsa"
OUT.palov → L3('Palov', 'Плов с мясом', 'Rice pilaf')                            // скрытая страница, value="osh"
OUT.orderBtn → L3('Buyurtma berish', 'Заказать', 'Place order')
OUT.noOrder → L3("Buyurtma yo'q", 'Заказов нет', 'No orders yet')
OUT.reviewTitle → L3('Fikr', 'Отзыв', 'Feedback')
OUT.reviewPh → L3('Fikringiz', 'Твой отзыв', 'Your feedback')
OUT.lastReviewPre → L3('Oxirgi fikr: ', 'Последний отзыв: ', 'Latest feedback: ')    // до отправки — OUT.lastReviewPre + "—" (правка I)
OUT.great → L3("Zo'r", 'Класс', 'Great')
OUT.awesome → L3('Ajoyib', 'Супер', 'Awesome')
OUT.nice → L3('Yaxshi', 'Хорошо', 'Nice')
OUT.colorPre → L3('Rang: ', 'Цвет: ', 'Color: ')                                 // образец третьей ступени S8 для «Fikr»
```
- Строки в коде — на языке урока: `"Спасибо, " + nameInp.value + "!"`, `nameInp.value + ": " + food.value`.
- `id`, `class` и `value` — английские во всех языках.

### Карточки, цели и чек-лист S8
```
C.s8.cards → [L3("Ro'yxat", 'Запись', 'Sign-up'), L3('Buyurtma', 'Заказ', 'Order'), L3('Fikr', 'Отзыв', 'Feedback')]
C.s8.cardGoal[0] → L3("Kerak: yuborilganda — «Rahmat, Ali!», sahifa joyida", 'Нужно: после отправки — «Спасибо, Аня!», страница на месте', 'Goal: after sending, “Thanks, Amy!”, and the page stays put')
C.s8.cardGoal[1] → L3("Kerak: yuborilganda — «Ali: pizza» (ism va taomning value xususiyati), sahifa joyida", 'Нужно: после отправки — «Аня: pizza» (имя и value блюда), страница на месте', 'Goal: after sending, “Amy: pizza” (the name and the dish’s value), and the page stays put')
C.s8.cardGoal[2] → L3("Kerak: yuborilganda — «Oxirgi fikr: Zo'r», maydon bo'sh, sahifa joyida", 'Нужно: после отправки — «Последний отзыв: Класс», поле пустое, страница на месте', 'Goal: after sending, “Latest feedback: Great”, the field is empty, and the page stays put')
C.s8.checklist[0] — Урок 28 («Funksiyaning nomi bor»)
C.s8.checklist[1] → L3("Har bir yuborishda funksiya chaqiriladi (addEventListener orqali)", 'Каждая отправка вызывает функцию (через addEventListener)', 'Every sending calls the function (through addEventListener)')
C.s8.checklist[2] → L3("Tugma va Enter bilan yuborilganda sahifa qaytadan ochilmaydi, hammasi kartochkadagidek, qizil xabarsiz", 'После отправки кнопкой и по Enter страница не открывается заново, всё как на карточке, без красного', 'After sending by button and by Enter, the page doesn’t open again and everything matches the card, with no red')
C.s8.checklist[3] → L3("Boshqa ma'lumotlar bilan ham to'g'ri", 'И с другими данными — тоже верно', 'Also right with other data')
```
Мини-таблица карточки — `UI.didWhat` · `UI.onPage`.

### S1 — HOOK «Анкета всё стирает»
```
C.s1.ask[0] → L3("Ism yozing va «Yuborish» tugmasini bosing", 'Напиши имя и нажми «Отправить»', 'Type a name and tap Send')
C.s1.ask[1] → L3("Kodni ishga tushiring", 'Запусти код', 'Run the code')
C.s1.ask[2] → L3("Anketani yana yuboring", 'Отправь анкету ещё раз', 'Send the form again')
C.s1.say[0] → L3("Anketani birorta so'zini yo'qotmasdan qanday yuboramiz? Bugun shuni hal qilamiz. Mana Kodi Run turniriga yozilish anketasi. Ism yozing-da, anketani yuboring.",
 'Как отправить анкету и не потерять ни слова? Сегодня с этим и разберёмся. Вот анкета записи на турнир Kodi Run. Напиши имя и отправь анкету.',
 'How do we send the form without losing a single word? Today we’ll sort that out. Here’s the sign-up form for the Kodi Run tournament. Type a name and send the form.')
C.s1.say[1] → L3("Sahifa qaytadan ochildi, maydon esa tozalanib qoldi, qiyinlik ham boshidagi holiga qaytdi. Xuddi HTML darslaridagidek: anketa yuborildi, uni qabul qiladigan server yo'q, shuning uchun sahifa shunchaki qaytadan ochildi. Hodisalar bo'limida yangi sahifa haqidagi qatorni ko'ryapsizmi?",
 'Страница открылась заново, а поле очистилось, и сложность вернулась к началу. Как в уроках HTML: анкета отправилась, принимать её некому — сервера нет, — поэтому страница просто открылась заново. Видишь в «Событиях» строку про новую страницу?',
 'The page opened again, the field was wiped clean, and the difficulty went back to the start. Just like in the HTML lessons: the form was sent, there’s no server to receive it, so the page simply opened again. See the line about the new page in Events?')
C.s1.say[2] → L3("Bu JavaScriptsiz edi. Mana mening kodim: «Yuborish» bosilsa, u sahifaga «Rahmat» va ismni yozadi. Kod bosishni ushlab oladi — matn sahifada qoladi! Ishga tushiring!",
 'Это было без JavaScript. А вот мой код: нажмут «Отправить» — он напишет на странице «Спасибо» и имя. Код поймает нажатие — и надпись останется! Запусти!',
 'That was without JavaScript. Here’s my code: when Send is tapped, it writes “Thanks” and the name on the page. The code catches the tap, so the text will stay! Run it!')
C.s1.riddle → L3("Bir lahza chiqdi-yu, g'oyib bo'ldi! Kodim ishladi — Hodisalar bo'limida thanks chaqiruvi bor. Lekin uning ortidan submit keldi: bu — anketa yuborilganda keladigan hodisa. Keyin sahifa qaytadan ochildi. Tushundim: boshqa hodisani kutishim kerak ekan! Anketaning o'zi submit hodisasini kutsin — shunda «Rahmat» sahifada qoladi! To'g'ri aytyapmanmi? Dars davomida tekshirib ko'ramiz.",
 'Мелькнуло — и пропало! Мой код сработал — в «Событиях» есть вызов thanks. Но следом пришёл submit — это событие отправки анкеты. И страница открылась заново. Понял: надо было ждать другое событие! Пусть сама анкета ждёт submit — тогда «Спасибо» останется! Прав ли я? Проверим по ходу урока.',
 'It flashed and vanished! My code worked: Events shows a thanks call. But right after it, submit came: that’s the event for sending a form. Then the page opened again. I get it: I should have waited for a different event! Let the form itself wait for submit, and “Thanks” will stay! Am I right? We’ll check during the lesson.')
C.s1.askDone → L3("Topishmoq: anketa submit hodisasini kutsa, «Rahmat» sahifada qoladimi?", 'Загадка: если анкета ждёт submit, «Спасибо» останется?', 'Riddle: if the form waits for submit, will “Thanks” stay?')
```
- Первая фраза `say[0]` — вопрос моста E2 Урока 29 дословно на трёх языках (29/03 п. 4.2).
- `say[1]` правдив при любой отправке: с именем и без, со сменой сложности и без. Ключевые слова — из моста: «sahifa qaytadan ochildi», «maydon tozalanib qoldi».

### S2 — показ «submit и preventDefault»
```
C.s2.say → L3("Endi anketa qanday qilib hech narsani yo'qotmasdan yuborilishini ko'ramiz. Hodisalar bo'limi, Xotira va sahifa oynasini kuzatib turing.", 'Посмотрим, как отправляют анкету, не теряя ни слова. Следи за «Событиями», «Памятью» и окном страницы.', 'Let’s see how a form is sent without losing a word. Watch Events, Memory, and the page window.')
C.s2.steps[0] → L3("Kod tugadi, lekin tinglovchi bu safar tugmada emas — butun anketada paydo bo'ldi. Anketa submit hodisasini kutyapti. submit — «anketa yuborilyapti» degani.",
 'Код закончился, но слушатель на этот раз не у кнопки, а у всей анкеты. Анкета ждёт событие submit. submit значит «анкету отправляют».',
 'The code finished, but this time the listener isn’t on the button: it’s on the whole form. The form is waiting for the submit event. submit means “the form is being sent”.')
C.s2.steps[1] → L3("«Yuborish» bosildi — anketa yuborilyapti: submit keldi va brauzer send funksiyasini chaqirdi. Qavsga qarang: send funksiyasining birinchi parametri — event. Brauzer unga hodisa haqidagi obyektni o'zi beradi — obyektlar darsidagidek, ichida nomli ma'lumotlar bor. Xotirada ko'rinib turibdi: uning type xususiyati — submit.",
 'Нажали «Отправить» — анкету отправляют: пришёл submit, и браузер вызвал send. Загляни в скобки: первый параметр send — event. Браузер сам кладёт в него объект о событии — как в уроке про объекты, внутри данные с именами. В «Памяти» видно: его свойство type — submit.',
 'Send was tapped, so the form is being sent: submit came, and the browser called send. Look in the brackets: send’s first parameter is event. The browser puts an object about the event into it by itself, like in the objects lesson, with named data inside. Memory shows it: its type property is submit.')
C.s2.steps[2] → L3("Funksiyaning birinchi qatorida event, nuqta va qavsli preventDefault turibdi. preventDefault, ya'ni «odatiy ishni qilma», — hodisaning buyrug'i. Anketaning odatiy ishi esa — yuborib, sahifani qaytadan ochish. Uni bekor qildik — «Rahmat» ham, maydondagi ism ham joyida qoldi.",
 'В первой строке функции — event, точка и preventDefault со скобками. preventDefault, то есть «не делай обычного», — команда события. А обычное дело анкеты — отправиться и открыть страницу заново. Мы его отменили — и «Спасибо», и имя в поле остались.',
 'The function’s first line has event, a dot, and preventDefault with brackets. preventDefault, which means “don’t do the default thing”, is a command of the event. The form’s default thing is to send and open the page again. We cancelled it, so “Thanks” and the name in the field both stayed.')
C.s2.steps[3] → L3("Maydonda Enter bosish ham — yuborish: brauzer «Yuborish» tugmasini o'zi bosadi. Hodisalar bo'limida tugma bosilganini ko'ryapsizmi? Keyin yana submit keladi. Anketa quloq solsa, har qanday yuborishni eshitadi.",
 'Enter в поле — тоже отправка: браузер сам нажимает кнопку «Отправить». Видишь в «Событиях» нажатие кнопки? Потом снова приходит submit. Если слушает анкета, она слышит любую отправку.',
 'Pressing Enter in the field is sending too: the browser taps the Send button itself. See the button tap in Events? Then submit comes again. If the form listens, it hears any sending.')
C.s2.help[0] → L3("Hodisalar bo'limiga va sahifa oynasiga qarang: submit kimga keldi va undan keyin nima bo'lmadi?", 'Смотри на «События» и окно страницы: кто получил submit и чего после него не случилось?', 'Look at Events and the page window: who got submit, and what didn’t happen after it?')
C.s2.help[1] → L3("submit har qanday yuborishda anketaning o'ziga keladi. Brauzer hodisani birinchi parametrga, ya'ni event parametriga soladi. event, nuqta, preventDefault buyrug'i odatiy ishni bekor qiladi: sahifa qaytadan ochilmaydi.",
 'submit приходит к самой анкете при любой отправке. Браузер кладёт событие в первый параметр — event. Команда event, точка, preventDefault отменяет обычное: страница не открывается заново.',
 'submit comes to the form itself on any sending. The browser puts the event in the first parameter, event. The command event, dot, preventDefault cancels the default: the page doesn’t open again.')
C.s2.help[2] → L3("Hayotda: messenjerdagi xabar. «Yuborish»ni bosdingiz — xabar ketdi, chat esa joyida qoldi. Bu yerda ham shunday: yuborishni o'z qo'limizga olamiz, sahifa qaytadan ochilmaydi.",
 'В жизни: сообщение в мессенджере. Нажимаешь «Отправить» — сообщение ушло, а чат остался на месте. Так и здесь: отправку берём на себя, и страница не открывается заново.',
 'In real life: a message in a messenger. You tap Send, the message goes, and the chat stays where it is. Same here: we take over the sending, and the page doesn’t open again.')
```
- В `help[1]` «ya'ni» лишнее. Правильная строка без него: «Brauzer hodisani birinchi parametrga — event parametriga soladi.» Единственное «ya'ni» урока — в `steps[2]`.
- `steps[1]` ссылается на Урок 21 описанием, без номера.

### S3 — PREDICT «Что будет после отправки?»
```
C.s3.say → L3("Qani, bashorat qiling: anketa yuborilgach, sahifada nima bo'ladi?", 'Ну-ка, предскажи: что будет на странице после отправки?', 'Go on, predict: what happens on the page after sending?')
C.s3.ask → L3("Yuborilgandan keyin sahifa qanday bo'ladi?", 'Какой будет страница после отправки?', 'What will the page look like after sending?')
// R1 — thanks на submit, без отмены; серия: поле, «Ali», «Yuborish»
C.s3.rounds[0].right → L3("Bir lahzalik «Rahmat»ni payqadingiz!", 'Мелькнувшее «Спасибо» не ускользнуло!', 'You caught the flash of “Thanks”!')
C.s3.rounds[0].no.kodi → L3("Funksiya ishladi, lekin yuborishni hech kim bekor qilmadi: sahifa qaytadan ochildi, «Rahmat» g'oyib bo'ldi.", 'Функция сработала, но отправку никто не отменил: страница открылась заново, и «Спасибо» пропало.', 'The function ran, but nobody cancelled the sending: the page opened again, and “Thanks” vanished.')
C.s3.rounds[0].no.silent → L3("submit anketaga keldi — Hodisalar bo'limida thanks chaqiruvi bor. «Rahmat» chiqdi, faqat uzoq turmadi.", 'submit пришёл к анкете — в «Событиях» есть вызов thanks. «Спасибо» появилось, только ненадолго.', 'submit came to the form: Events shows a thanks call. “Thanks” appeared, just not for long.')
C.s3.rounds[0].no.err → L3("Qizil xabar yo'q: funksiya muammosiz bajarildi.", 'Красного нет: функция выполнилась без ошибок.', 'No red: the function ran without any errors.')
C.s3.rounds[0].twin.why → L3("Enter ham yuborish: yana submit, yana funksiya — sahifa yana qaytadan ochildi.", 'Enter — тоже отправка: снова submit, снова функция — и страница снова открылась заново.', 'Enter is sending too: submit again, the function again, and the page opened again.')
C.s3.rounds[0].hints[0] → L3("Kod qaysi hodisani kutyapti? Funksiyada sahifaning qaytadan ochilishini to'xtatadigan qator bormi?", 'Какое событие ждёт код? Есть ли в функции строка, которая не даст странице открыться заново?', 'Which event is the code waiting for? Is there a line in the function that stops the page from opening again?')
C.s3.rounds[0].hints[1] → L3("submit kelsa, funksiya ishlaydi. Lekin odatiy ishni hech kim bekor qilmasa, sahifa qaytadan ochiladi.", 'Пришёл submit — функция сработает. Но если обычное действие никто не отменил, страница откроется заново.', 'When submit comes, the function runs. But if nobody cancels the default action, the page opens again.')
C.s3.riddle → L3("Hodisani almashtirish yetmas ekan! Hodisa to'g'ri edi: submit keldi, funksiya ishladi — sahifa esa baribir qaytadan ochildi. Uni mening kodim ham, hodisa ham ochmaydi — anketaning o'zi ochadi: yuborib, sahifani qaytadan ochish — anketaning odatiy ishi. Bu odatiy ishni event, nuqta va qavsli preventDefault bekor qiladi.",
 'Сменить событие оказалось мало! Событие было правильное: submit пришёл, функция сработала — а страница всё равно открылась заново. Её открывает не мой код и не событие, а сама анкета: отправиться и открыть страницу заново — её обычное дело. Это обычное дело отменяет event, точка и preventDefault со скобками.',
 'Changing the event wasn’t enough! The event was right: submit came, the function ran, and the page still opened again. It isn’t my code or the event that opens it, it’s the form itself: sending and opening the page again is its default thing. event, a dot, and preventDefault with brackets cancel that default thing.')
// R2 — btn.addEventListener("submit", send)
C.s3.rounds[1].right → L3("Tugmaning jimligi sizni aldamadi!", 'Молчаливая кнопка не обманула!', 'The silent button didn’t fool you!')
C.s3.rounds[1].no.works → L3("submit tugmaga emas, anketaning o'ziga keladi: tugma uni eshitmaydi, send chaqirilmadi.", 'submit приходит не к кнопке, а к самой анкете: кнопка его не слышит, send не вызвался.', 'submit comes to the form itself, not to the button: the button doesn’t hear it, so send wasn’t called.')
C.s3.rounds[1].no.flash → L3("«Rahmat» hatto bir lahzaga ham chiqmadi: send bir marta ham chaqirilmadi — Hodisalar bo'limiga qarang.", '«Спасибо» даже не мелькнуло: send ни разу не вызвался — посмотри в «События».', '“Thanks” didn’t even flash: send was never called. Look at Events.')
C.s3.rounds[1].no.err2 → L3("Qizil xabar yo'q: tugma o'ziga hech qachon kelmaydigan hodisani jimgina kutib turibdi.", 'Красного нет: кнопка молча ждёт событие, которое к ней никогда не приходит.', 'No red: the button is quietly waiting for an event that never comes to it.')
C.s3.rounds[1].why → L3("submit anketaning o'ziga keladi. Tugma faqat yuborishni boshlab beradi, submit hodisasini o'zi eshitmaydi.", 'submit приходит к самой анкете. Кнопка только запускает отправку, сама она submit не слышит.', 'submit comes to the form itself. The button only starts the sending; it doesn’t hear submit itself.')
C.s3.rounds[1].twin.why → L3("Katta harfli Submit hodisasini brauzer bilmaydi: send chaqirilmadi, sahifa qaytadan ochildi.", 'Submit с большой буквы браузер не знает: send не вызвался, и страница открылась заново.', 'The browser doesn’t know Submit with a capital letter: send wasn’t called, and the page opened again.')
C.s3.rounds[1].hints[0] → L3("submit hodisasini kim kutyapti: tugmami yoki anketa?", 'Кто ждёт submit: кнопка или анкета?', 'Who is waiting for submit: the button or the form?')
C.s3.rounds[1].hints[1] → L3("submit faqat anketaning o'ziga keladi. Tugma uni eshitadimi?", 'submit приходит только к самой анкете. Услышит ли его кнопка?', 'submit only comes to the form itself. Will the button hear it?')
// R3 — let player = nameInp.value; вне функции
C.s3.rounds[2].right → L3("Bir martalik o'qishni ilg'adingiz!", 'Чтение один раз — замечено!', 'You spotted the one-time read!')
C.s3.rounds[2].no.once → L3("player bir marta o'qildi — ishga tushganda, maydon hali bo'sh edi. Yuborilganda uni hech kim qaytadan o'qimadi.", 'player прочитали один раз — при запуске, когда поле было пустым. При отправке его заново никто не читал.', 'player was read once, on Run, when the field was still empty. Nobody read it again on sending.')
C.s3.rounds[2].no.reset3 → L3("preventDefault joyida — sahifa qaytadan ochilmadi.", 'preventDefault на месте — страница не открылась заново.', 'preventDefault is there, so the page didn’t open again.')
C.s3.rounds[2].no.err3 → L3("Qizil xabar yo'q: bo'sh maydon — bu bo'sh matn.", 'Красного нет: пустое поле — это пустой текст.', 'No red: an empty field is just empty text.')
C.s3.rounds[2].why → L3("Anketadagi ma'lumot yuborilgan lahzada o'qiladi — funksiya ichida.", 'Данные анкеты читают в момент отправки — внутри функции.', 'Form data is read at the moment of sending, inside the function.')
C.s3.rounds[2].twin.why → L3("Ishga tushganda maydonda Kodi turgan edi — o'shani o'qidi. Keyin yozilgan harflarni player ko'rmadi.", 'При запуске в поле было Kodi — его и прочитали. Новые буквы player уже не видел.', 'On Run, the field held Kodi, so that’s what was read. player never saw the new letters.')
C.s3.rounds[2].hints[0] → L3("player qachon o'qiladi: ishga tushgandami yoki yuborilgandami?", 'Когда читается player: при запуске или при отправке?', 'When is player read: on Run or on sending?')
C.s3.rounds[2].hints[1] → L3("Funksiyadan tashqaridagi qator bir marta, ishga tushganda bajariladi. O'shanda maydonda nima bor edi?", 'Строка вне функции выполняется один раз, при запуске. Что было в поле в тот момент?', 'A line outside the function runs once, on Run. What was in the field at that moment?')
C.s3.hint3 → L3("Yonib turgan bashoratga qarang va unga kodning qaysi qatori olib kelishini toping.", 'Посмотри на подсвеченное предсказание и найди, какая строка кода к нему ведёт.', 'Look at the highlighted prediction and find which code line leads to it.')     // текст C.s2.hint3 Урока 29 (правка K)
C.s3.twinNo → L3("Hodisalar bo'limiga va sahifa oynasiga qarang.", 'Смотри на «События» и окно страницы.', 'Look at Events and the page window.')
C.s3.ok → L3("Yuborishdan keyin nima bo'lishini endi oldindan bilasiz!", 'Теперь ты заранее знаешь, что будет после отправки!', 'Now you know ahead of time what happens after sending!')
```
- Порядок после R1: реакция → `riddle` при любом ответе → близнец при промахе (по 01).
- В R1 `riddle` разгадку дают слова «Hodisa to'g'ri edi», в близнеце её закрепляет `twin.why`.

### S4 — показ «Данные анкеты»
```
C.s4.say → L3("Sahifa endi o'chmayapti. O'yinchi nima yozgani va nimani tanlaganini qanday o'qiymiz? Konsolni kuzatib turing.", 'Страница больше не стирается. А как прочитать, что игрок написал и выбрал? Следи за консолью.', 'The page doesn’t wipe itself anymore. But how do we read what the player typed and picked? Watch the console.')
C.s4.steps[0] → L3("Yuborilgan lahzada funksiya har bir maydonni o'z qutisi orqali o'qiydi: ism — maydonning value xususiyati, qiyinlik — ochiladigan ro'yxatning value xususiyati, o'tgan darsdagidek. Anketadagi ma'lumot — mana shu.",
 'В момент отправки функция читает каждое поле через его коробку: имя — value поля, сложность — value выпадающего списка, как в прошлом уроке. Это и есть данные анкеты.',
 'At the moment of sending, the function reads each field through its box: the name is the field’s value, the difficulty is the dropdown’s value, like last lesson. That’s the form data.')
C.s4.steps[1] → L3("Yana yuborildi — yana o'qildi, endi yangi ism bilan. Funksiya ichida o'qiyapmiz, demak — yuborilgan lahzada.", 'Отправили ещё раз — прочитали ещё раз, уже новое имя. Читаем внутри функции — значит, в момент отправки.', 'Sent again, read again, now with the new name. We read inside the function, so at the moment of sending.')
C.s4.steps[2] → L3("Anketaning o'zida esa value yo'q: undefined. Anketa maydonlarni o'z ichiga oladi, ma'lumot esa maydonlarning o'zida.", 'А у самой анкеты value нет: undefined. Анкета только держит поля внутри себя, а данные — в самих полях.', 'But the form itself has no value: undefined. The form just holds the fields; the data is in the fields themselves.')
C.s4.steps[3] → L3("preventDefault bo'lmaganida, sahifa hammasini o'zi o'chirib yuborardi. Endi hal qiluvchi — biz: «Rahmat» qoldi, maydon esa tozalandi — keyingi ismni yozsa bo'ladi.", 'Без preventDefault страница стёрла бы всё сама. Теперь решаем мы: «Спасибо» оставили, а поле очистили — можно писать следующее имя.', 'Without preventDefault, the page would wipe everything itself. Now we decide: “Thanks” stays, and the field is cleared, ready for the next name.')
C.s4.help[0] → L3("Konsolga qarang: yuborilganda har bir qator nimani chiqaryapti?", 'Смотри в консоль: что печатает каждая строка при отправке?', 'Look at the console: what does each line print on sending?')
C.s4.help[1] → L3("Anketadagi ma'lumot — har bir maydonning value xususiyati, u funksiya ichida o'qiladi. Anketaning o'zida value yo'q. Maydonning value xususiyatiga bo'sh matn yozilsa, maydon tozalanadi.", 'Данные анкеты — value каждого поля, прочитанный внутри функции. У анкеты value нет. Запиши в value поля пустую строку — и поле очистится.', 'Form data is each field’s value, read inside the function. The form has no value. Write an empty string into a field’s value, and the field clears.')
C.s4.help[2] → L3("Hayotda: shifokordagi anketa. Uni «butunligicha» o'qishmaydi: oldin «Ism» grafasiga, keyin «Yosh» grafasiga qarashadi. Har bir grafada o'z ma'lumoti bor.", 'В жизни: анкета у врача. Её не читают «целиком»: смотрят графу «Имя», потом графу «Возраст». В каждой графе — своё.', 'In real life: a form at the doctor’s. Nobody reads it “as a whole”: they look at the Name field, then the Age field. Each field holds its own info.')
```

### S5 — Fill «Анкета отправляется»
`empty`, `CYR_JS` — общие; `cyrEv` — Урок 27; `wholeEv`, `callValue`, `textOfInput8`, `caseValue`, `elInText28` — Урок 28, дословно.
```
C.s5.say → L3("Turnir anketasini endi o'zingiz tuzatasiz: u yuborilsin-u, hech narsa yo'qolmasin.", 'Теперь анкету турнира чинишь ты: пусть отправляется и ничего не теряет.', 'Now you fix the tournament form: let it send without losing anything.')
C.s5.msgs.other — Урок 28 («Natija «Kerak» qatoridagidek chiqmadi. Konsol va Hodisalar bo'limiga qarang.»)
// R1 — form.addEventListener("¤", send);
C.s5.rounds[0].ask → L3("Anketa yuborilganda keladigan hodisani yozing", 'Впиши событие, которое приходит, когда анкету отправляют', 'Type the event that comes when the form is sent')
C.s5.rounds[0].goal → L3("Kerak: yuborilganda — «Rahmat, Ali!», sahifa qaytadan ochilmaydi", 'Нужно: после отправки — «Спасибо, Аня!», страница не открывается заново', 'Goal: after sending, “Thanks, Amy!”, and the page doesn’t open again')
C.s5.rounds[0].msgs.onPrefix28, caseEv28 — Урок 28, дословно (правка A)
C.s5.rounds[0].msgs.pressForm → L3("Bu bosish hodisasi, yuborish emas: u anketa ichidagi har qanday bosishda keladi. Jadvalga qarang: funksiya tugma bosilmasdan oldin ham chaqirilgan.", 'Это событие нажатия, а не отправки: оно приходит на любое нажатие внутри анкеты. Посмотри на таблицу: функция вызвалась ещё до нажатия кнопки.', 'That’s a tap event, not a sending event: it comes on any tap inside the form. Look at the table: the function was called even before the button was tapped.')
C.s5.rounds[0].msgs.inputForm → L3("input har bir harfda keladi: funksiya harflardayoq chaqirildi, yuborishni esa hech kim bekor qilmadi — sahifa qaytadan ochildi.", 'input приходит на каждую букву: функция вызвалась уже на буквах, а отправку никто не отменил — страница открылась заново.', 'input comes on every letter: the function was called on the letters already, and nobody cancelled the sending, so the page opened again.')
C.s5.rounds[0].msgs.changeForm → L3("change maydon o'zgartirib bo'lingach keladi: funksiya ishladi, lekin yuborishni hech kim bekor qilmadi — sahifa qaytadan ochildi.", 'change приходит, когда поле уже изменили: функция сработала, но отправку никто не отменил — страница открылась заново.', 'change comes once the field has been changed: the function ran, but nobody cancelled the sending, so the page opened again.')
C.s5.rounds[0].msgs.keyForm → L3("Bu klaviatura hodisasi: funksiya harflardayoq chaqirildi, tugma bosilishini esa u eshitmaydi — sahifa qaytadan ochildi.", 'Это событие клавиш: функция вызвалась уже на буквах, а нажатие кнопки оно не слышит — страница открылась заново.', 'That’s a key event: the function was called on the letters already, but it doesn’t hear the button tap, so the page opened again.')
C.s5.rounds[0].msgs.evTail → L3("Anketani yuborishning o'z hodisasi bor: bitta inglizcha so'z, «topshirish» degani.", 'У отправки анкеты своё событие: одно английское слово, значит «подать».', 'Sending a form has its own event: one word, a formal way to say “hand in”.')     // только после pressForm, inputForm, changeForm, keyForm (правка A)
C.s5.rounds[0].msgs.otherEvent30 → L3("Bunday hodisa bor, lekin u anketa yuborilishi haqida emas: yuborish bekor qilinmadi — sahifa qaytadan ochildi.", 'Такое событие есть, но оно не про отправку анкеты: отправку не отменили — страница открылась заново.', 'That event exists, but it isn’t about sending the form: the sending wasn’t cancelled, so the page opened again.')
C.s5.rounds[0].msgs.noEvent30 → L3("Brauzer bunday hodisani bilmaydi: funksiya chaqirilmadi, sahifa esa qaytadan ochildi.", 'Такого события браузер не знает: функция не вызвалась, а страница открылась заново.', 'The browser doesn’t know that event: the function wasn’t called, and the page opened again.')
C.s5.rounds[0].hints[0] → L3("Anketa yuborilganda qaysi hodisa keladi?", 'Какое событие приходит, когда анкету отправляют?', 'Which event comes when the form is sent?')
C.s5.rounds[0].hints[1] → L3("Bitta inglizcha so'z, kichik harflar bilan, «topshirish» degani. Uni anketa kutadi.", 'Одно английское слово маленькими буквами, значит «подать». Его ждёт анкета.', 'One English word in lowercase, a formal way to say “hand in”. The form waits for it.')
C.s5.rounds[0].hints[2] → L3("Namunaga qarang: unda boshqa anketa va boshqa funksiya.", 'Посмотри на образец: там другая анкета и другая функция.', 'Look at the example: a different form and a different function.')
C.s5.rounds[0].right → L3("Anketa yuborilishni eshityapti!", 'Анкета слышит отправку!', 'The form hears the sending!')
// R2 — event.¤;
C.s5.rounds[1].ask → L3("Sahifaning qaytadan ochilishini bekor qiladigan buyruqni yozing", 'Впиши команду, которая не даст странице открыться заново', 'Type the command that stops the page from opening again')
C.s5.rounds[1].goal → = R1
C.s5.rounds[1].msgs.dotTwice30 → L3("Nuqta allaqachon turibdi. Faqat buyruqni yozing.", 'Точка уже стоит. Впиши только команду.', 'The dot is already there. Type just the command.')
C.s5.rounds[1].msgs.whole30 → L3("Bu yerga faqat buyruq yoziladi: event va nuqta allaqachon turibdi.", 'Сюда — только команда: event и точка уже стоят.', 'Only the command goes here: event and the dot are already there.')
C.s5.rounds[1].msgs.caseCmd → L3("Harflar boshqacha: hodisada bunday buyruq yo'q, qizil xabar chiqdi. Bu buyruqda faqat D harfi katta.", 'Буквы не те: у события такой команды нет — красное. В этой команде большая только D.', 'The letters are off: the event has no such command, so there’s red. In this command, only the D is a capital.')
C.s5.rounds[1].msgs.noCmd30 → L3("Hodisada bunday buyruq yo'q — qizil xabar chiqdi, sahifa qaytadan ochildi.", 'У события нет такой команды — красное, и страница открылась заново.', 'The event has no such command: there’s red, and the page opened again.')
C.s5.rounds[1].msgs.noParens30 → L3("Qavssiz buyruq bajarilmaydi — xuddi qavssiz yozilgan funksiya chaqirilmagani kabi. Sahifa qaytadan ochildi.", 'Без скобок команда не выполняется — как функция без скобок не вызывается. Страница открылась заново.', 'Without brackets, a command doesn’t run, just like a function without brackets isn’t called. The page opened again.')
C.s5.rounds[1].msgs.caseNoParens → L3("Qavs ham yo'q, harflar ham boshqacha — buyruq bajarilmadi, sahifa qaytadan ochildi. Bu buyruqda faqat D harfi katta, oxirida esa qavslar turadi.", 'Ни скобок, ни правильных букв — команда не выполнилась, и страница открылась заново. В этой команде большая только D, а в конце — скобки.', 'No brackets, and the letters are off: the command didn’t run, and the page opened again. In this command, only the D is a capital, and brackets go at the end.')
C.s5.rounds[1].msgs.stopProp → L3("Bunday buyruq bor, lekin u odatiy ishni bekor qilmaydi — sahifa qaytadan ochildi.", 'Такая команда есть, но обычное действие она не отменяет — страница открылась заново.', 'That command exists, but it doesn’t cancel the default action, so the page opened again.')
C.s5.rounds[1].msgs.reload30 → L3("Yozilgan kod yuborishni bekor qilmadi — sahifa qaytadan ochildi.", 'Написанное не отменило отправку — страница открылась заново.', 'What’s written didn’t cancel the sending, so the page opened again.')
C.s5.rounds[1].hints[0] → L3("Hodisaning qaysi buyrug'i anketaning odatiy ishini bekor qiladi?", 'Какая команда события отменяет обычное действие анкеты?', 'Which event command cancels the form’s default action?')
C.s5.rounds[1].hints[1] → L3("Ko'rsatib berilganidek: «odatiy ishni qilma» — ikkita inglizcha so'z qo'shib yoziladi, oxirida qavslar.", 'Как в показе: «не делай обычного» — два английских слова слитно, а в конце скобки.', 'Like in the demo: “don’t do the default” is two English words joined together, with brackets at the end.')
C.s5.rounds[1].hints[2] → L3("Namunaga qarang: unda boshqa funksiya.", 'Посмотри на образец: там другая функция.', 'Look at the example: it’s a different function.')
C.s5.rounds[1].right → L3("Sahifa joyida qoldi!", 'Страница осталась на месте!', 'The page stayed put!')
// R3 — msg.textContent = "Rahmat, " + ¤ + "!";
C.s5.rounds[2].ask → L3("Yuborilgan lahzada ismni qayerdan olishni yozing", 'Впиши, откуда взять имя в момент отправки', 'Type where to get the name at the moment of sending')
C.s5.rounds[2].goal → L3("Kerak: «Ali» — «Rahmat, Ali!», keyin «Alisher» — «Rahmat, Alisher!»", 'Нужно: «Аня» — «Спасибо, Аня!», потом «Аня7» — «Спасибо, Аня7!»', 'Goal: “Amy” gives “Thanks, Amy!”, then “Amy7” gives “Thanks, Amy7!”')
C.s5.rounds[2].msgs.whole3 → L3("Bu yerga faqat «Rahmat» bilan undov belgisi orasiga tushadigan narsa yoziladi: qatorning qolgani bor.", 'Сюда — только то, что встанет между «Спасибо» и восклицательным знаком: остальное в строке есть.', 'Only what goes between “Thanks” and the exclamation mark goes here: the rest of the line is already there.')
C.s5.rounds[2].msgs.bareValue30 → L3("Alohida value qutisi yo'q — qizil xabar chiqdi. value — maydonning xususiyati: maydon qutisi, nuqta, value.", 'Отдельной коробки value нет — красное. value — свойство поля: коробка поля, точка, value.', 'There’s no separate value box, so there’s red. value is a property of the field: the field’s box, a dot, value.')
C.s5.rounds[2].msgs.noBox30 → L3("Bunday quti yo'q — qizil xabar chiqdi. Maydon qaysi qutida turganini kodning yuqori qatorlaridan toping.", 'Такой коробки нет — красное. Найди в верхних строках кода, в какой коробке лежит поле.', 'There’s no such box, so there’s red. Find in the top lines of the code which box holds the field.')
C.s5.rounds[2].msgs.formValue → L3("Anketaning o'zida value yo'q — sahifada undefined chiqdi. Anketa maydonlarni o'z ichiga oladi, value esa har bir maydonda bor.", 'У самой анкеты value нет — на странице undefined. Анкета только держит поля, а value есть у каждого поля.', 'The form itself has no value, so the page shows undefined. The form just holds the fields; each field has a value.')
C.s5.rounds[2].msgs.eventValue → L3("Bu hodisa yoki uning ichidagi narsa, maydon emas: anketada yozilgan va tanlangan ma'lumot u yerda yo'q. Ma'lumot har bir maydonning value xususiyatida turadi.", 'Это событие или то, что в нём, а не поле: напечатанного и выбранного там нет. Данные лежат в value каждого поля.', 'That’s the event or something inside it, not a field: what was typed and picked isn’t there. The data lives in each field’s value.')
C.s5.rounds[2].msgs.elInText30 → L3("Sahifada maydonning o'zi chiqdi, undagi ma'lumot emas: value kerak.", 'На странице само поле, а не то, что в нём: нужно value.', 'The page shows the field itself, not what’s in it: you need value.')
C.s5.rounds[2].msgs.undef30 → L3("Sahifada undefined chiqdi: bunday xususiyat yo'q.", 'На странице undefined: такого свойства нет.', 'The page shows undefined: there’s no such property.')
C.s5.rounds[2].msgs.wrongProp30 → L3("Sahifaga maydonga yozilgan matn emas, boshqa narsa chiqdi.", 'На страницу попало не то, что напечатано в поле, а что-то другое.', 'Something other than what’s typed in the field ended up on the page.')
C.s5.rounds[2].hints[0] → L3("Yuborilgan lahzada yozilgan matn qayerda turadi?", 'Где лежит напечатанное в момент отправки?', 'Where is what was typed at the moment of sending?')
C.s5.rounds[2].hints[1] → L3("Anketaning o'zida value yo'q. Ism yozilgan maydonning value xususiyati kerak.", 'У анкеты value нет. Нужен value того поля, где имя.', 'The form has no value. You need the value of the field with the name.')
C.s5.rounds[2].hints[2] — Урок 28, C.s5.rounds[0].hints[2] («Namunaga qarang: unda boshqa maydon.»)
C.s5.rounds[2].right → L3("Ism yuborilgan lahzada o'qildi!", 'Имя прочитано в момент отправки!', 'The name was read at the moment of sending!')
C.s5.ok → L3("Anketa yuborilyapti, sahifa joyida, ism ham sahifada!", 'Анкета отправляется, страница на месте, имя на странице!', 'The form sends, the page stays, and the name is on the page!')
```
- Порядок R1, R2, R3 — по 01 с правками A и C.
- `caseValue` Урока 28 в R3 звучит, только когда перед точкой коробка поля (`nameInp`). При `form.Value` звучит `undef30` (правка D).

### S6 — сборка «Чат с Коди»
```
C.s6.say → L3("Yangi sahifa — Kodi bilan chat. Xabar sahifada qolishi uchun yuborish kodini yig'ing.", 'Новая страница — чат с Коди. Собери отправку, чтобы сообщение оставалось на странице.', 'A new page: a chat with Kodi. Build the sending so the message stays on the page.')
C.s6.ask → L3("Xabar yuborishni yig'ing", 'Собери отправку сообщения', 'Build the message sending')
C.s6.goal → L3("Kerak: yuborilganda — «Oxirgi xabar: …», sahifa joyida", 'Нужно: после отправки — «Последнее сообщение: …», страница на месте', 'Goal: after sending, “Last message: …”, and the page stays put')
C.s6.msgs.noParensPiece → L3("Qavssiz buyruq bajarilmaydi — sahifa qaytadan ochiladi.", 'Без скобок команда не выполнится — страница откроется заново.', 'Without brackets, the command won’t run, and the page will open again.')
C.s6.msgs.p1 → L3("Birinchi qatorda nima odatiy ishni bekor qiladi?", 'Что первой строкой отменяет обычное действие?', 'What cancels the default action on the first line?')
C.s6.msgs.formPiece → L3("Bu chatning o'zi — unda value yo'q: «Oxirgi xabar: undefined» chiqadi. Matn maydonda.", 'Это сам чат — у него нет value: выйдет «Последнее сообщение: undefined». Текст — в поле.', 'That’s the chat form itself; it has no value, so you’d get “Last message: undefined”. The text is in the field.')
C.s6.msgs.elPiece30 → L3("Bu maydonning o'zi, unga yozilgan matn emas.", 'Это само поле, а не то, что в нём напечатано.', 'That’s the field itself, not what’s typed in it.')
C.s6.msgs.p2 — Урок 28, C.s6.msgs.p1 («Maydonga yozilgan matn qayerda turadi?»)
C.s6.msgs.clickPiece30 → L3("click chatning ichidagi har qanday bosishda keladi — yozish uchun maydon bosilganda ham. Yuborishning o'z hodisasi bor.", 'click приходит на любое нажатие внутри чата — даже когда нажали в поле, чтобы писать. У отправки своё событие.', 'click comes on any tap inside the chat, even when you tap the field to type. Sending has its own event.')
C.s6.msgs.p3 → L3("Xabar yuborilganda qaysi hodisa keladi?", 'Какое событие приходит, когда отправляют сообщение?', 'Which event comes when the message is sent?')
C.s6.hints[0] → L3("Birinchi qatorda nima, chatga nima yoziladi va qaysi hodisa?", 'Что первой строкой, что пишем в чат и какое событие?', 'What goes on the first line, what goes into the chat, and which event?')
C.s6.hints[1] → L3("Birinchi qatorda — odatiy ishni bekor qilish, qavslar bilan. Chatga — maydonning value xususiyati. Hodisa — «topshirish».", 'Первой строкой — отмена обычного, со скобками. В чат — value поля. Событие — «подать».', 'First line: cancelling the default, with brackets. Into the chat: the field’s value. The event: “hand in”.')
C.s6.hints[2] → L3("Namunaga qarang: unda boshqa anketa.", 'Посмотри на образец: там другая анкета.', 'Look at the example: it’s a different form.')
C.s6.hintLit — Урок 28
C.s6.ok → L3("Xabar sahifada qolyapti — tugma bilan ham, Enter bilan ham, nima yozilmasin!", 'Сообщение остаётся — и по кнопке, и по Enter, что бы ни написали!', 'The message stays, by button or by Enter, whatever is typed!')
```

### S7 — «Найди и почини»
```
C.s7.say → L3("Uchta anketada nimadir buzilgan. Qizil xabar hech birida yo'q — Hodisalar bo'limi va jadvaldan qidiring!", 'В трёх анкетах что-то сломано. Красного нет ни в одной — ищи по «Событиям» и таблице!', 'Something’s broken in three forms. None of them shows red, so search Events and the table!')
C.s7.goal → L3("Kerak: «Ali» yuborilsa — «Rahmat, Ali!» qoladi", 'Нужно: после отправки «Аня» остаётся «Спасибо, Аня!»', 'Goal: sending “Amy” leaves “Thanks, Amy!”')     // все три раунда
// R1 — event.preventDefault;
C.s7.rounds[0].fixNo.assign → L3("Bu preventDefault ichiga qiymat qo'ydi, buyruqni esa bajarmadi — sahifa yana qaytadan ochildi.", 'Так в preventDefault положили значение, а команду не выполнили — страница опять открылась заново.', 'That put a value into preventDefault but didn’t run the command, so the page opened again.')
C.s7.rounds[0].fixNo.bare → L3("event bo'lmasa — qizil xabar: bunday buyruq o'z-o'zidan yo'q.", 'Без event — красное: такой команды самой по себе нет.', 'Without event, there’s red: no such command exists on its own.')
C.s7.msgOk → L3("Bu qator to'g'ri. Funksiya ishlayapti — u yuborishni bekor qilyaptimi, shunga qarang.", 'Эта строка верна. Функция срабатывает — смотри, отменяет ли она отправку.', 'This line is fine. The function runs; check whether it cancels the sending.')
C.s7.rounds[0].why → L3("Qavssiz buyruq bajarilmaydi — bu faqat uning nomi. Qavs bilan preventDefault bajarildi, yuborish bekor qilindi.", 'Без скобок команда не выполняется — это только её имя. Со скобками preventDefault выполнилась, и отправка отменена.', 'Without brackets, a command doesn’t run: it’s just its name. With brackets, preventDefault ran, and the sending was cancelled.')
C.s7.rounds[0].right → L3("Endi «Rahmat» qolyapti!", 'Теперь «Спасибо» остаётся!', 'Now “Thanks” stays!')
C.s7.rounds[0].hint1 → L3("«Rahmat» chiqdi-yu, g'oyib bo'ldi. Qaysi qator sahifaning qaytadan ochilishini bekor qilishi kerak?", '«Спасибо» появилось и пропало. Какая строка должна не дать странице открыться заново?', '“Thanks” appeared and vanished. Which line should stop the page from opening again?')
C.s7.rounds[0].hint2 → L3("Buyruq faqat undan keyin qavs tursa bajariladi.", 'Команда выполняется, только когда после неё скобки.', 'A command runs only when brackets come after it.')
// R2 — btn.addEventListener("submit", send);
C.s7.rounds[1].fixNo.case → L3("Katta harf bilan, yana tugmada: send baribir chaqirilmadi.", 'С большой буквы — и всё так же у кнопки: send так и не вызвался.', 'A capital letter, and still on the button: send still wasn’t called.')
C.s7.rounds[1].fixNo.field → L3("Maydonga ham submit kelmaydi — u anketa bilan birga yuboriladi.", 'К полю submit тоже не приходит — его отправляют вместе с анкетой.', 'submit doesn’t come to the field either; it gets sent along with the form.')
C.s7.msgOk2 → L3("Bu qator to'g'ri. Lekin send bir marta ham chaqirilmadi — Hodisalar bo'limiga qarang: submit kimga keldi?", 'Эта строка верна. Но send ни разу не вызвался — посмотри в «События»: кто получил submit?', 'This line is fine. But send was never called. Look at Events: who got submit?')
C.s7.rounds[1].why → L3("submit anketaning o'ziga keladi. Tugma faqat yuborishni boshlab beradi — submit hodisasini o'zi eshitmaydi.", 'submit приходит к самой анкете. Кнопка только запускает отправку — сама она submit не слышит.', 'submit comes to the form itself. The button only starts the sending; it doesn’t hear submit itself.')
C.s7.rounds[1].right → L3("Endi anketa quloq solyapti!", 'Теперь слушает анкета!', 'Now the form is listening!')
C.s7.rounds[1].hint1 → L3("Hodisalar bo'limiga qarang: submit kimga keldi va send chaqirildimi?", 'Посмотри в «События»: кто получил submit и вызвался ли send?', 'Look at Events: who got submit, and was send called?')
C.s7.rounds[1].hint2 → L3("submit anketaning o'ziga keladi. Kodda uni kim kutyapti?", 'submit приходит к самой анкете. Кто в коде его ждёт?', 'submit comes to the form itself. Who is waiting for it in the code?')
// R3 — form.value
C.s7.rounds[2].fixNo.text → L3("Anketaning ichidagi hamma matn birga chiqdi: label, variantlar va tugma matnlari. Yozilgan ism u yerda yo'q.", 'Вышел весь текст внутри анкеты: подпись, варианты и надпись кнопки. А напечатанного имени там нет.', 'All the text inside the form came out: the label, the options, and the button text. The typed name isn’t there.')     // правка E
C.s7.rounds[2].fixNo.event → L3("Hodisada ham value yo'q — yana undefined.", 'У события тоже нет value — снова undefined.', 'The event has no value either: undefined again.')
C.s7.msgOk3 → L3("Bu qator to'g'ri: sahifa joyida, funksiya ishlayapti. U nimani o'qiyotganiga qarang.", 'Эта строка верна: страница на месте, функция срабатывает. Смотри, что она читает.', 'This line is fine: the page stays, and the function runs. Look at what it reads.')
C.s7.rounds[2].why → L3("Anketaning o'zida value yo'q — u maydonlarni o'z ichiga oladi. Yozilgan matn maydonning value xususiyatida: nameInp, nuqta, value.", 'У анкеты нет value — она только держит поля. Напечатанное лежит в value поля: nameInp, точка, value.', 'The form has no value; it just holds the fields. What’s typed is in the field’s value: nameInp, a dot, value.')
C.s7.rounds[2].right → L3("Ism yana sahifada!", 'Имя снова на странице!', 'The name is back on the page!')
C.s7.rounds[2].hint1 → L3("Hisobga qarang: ism o'rniga nima o'qildi?", 'Посмотри на «Расчёт»: что прочитано вместо имени?', 'Look at Calculation: what was read instead of the name?')
C.s7.rounds[2].hint2 → L3("Anketaning o'zida value bormi? U kimda bor?", 'Есть ли value у самой анкеты? У кого он есть?', 'Does the form itself have a value? Who has one?')
C.s7.hint3Line, C.s7.hint3 — тексты Урока 25.
C.s7.ok → L3("Uchala anketa yana kerakdek yuborilyapti!", 'Все три анкеты снова отправляются как надо!', 'All three forms send the right way again!')
```

### S8 — «Своя анкета»
```
C.s8.say → L3("Endi butun anketani o'zingiz o'rgatasiz. Kartochka tanlang: yuborilgach, sahifa xuddi undagidek bo'lsin. Namuna kerak emas — kartochkaning o'zi yetarli!",
 'Теперь всю анкету учишь ты. Выбери карточку — пусть после отправки страница станет как на ней. Образец не понадобится — справишься по карточке!',
 'Now you teach a whole form. Pick a card, and after sending, make the page look like it. You won’t need an example: the card is all you need!')
C.s8.ask → L3("Kartochka tanlang va anketani unga moslab o'rgating", 'Выбери карточку и научи анкету работать, как на ней', 'Pick a card and teach the form to work like it shows')
// до запуска
C.s8.msgs.empty1 — Урок 28
C.s8.msgs.empty2 → L3("Funksiya ichi bo'sh: yuborilganda nima bo'lishi kerakligini yozing.", 'Тело функции пустое: впиши, что должно происходить при отправке.', 'The function body is empty: write what should happen when the form is sent.')
C.s8.msgs.empty3 → L3("Oxirgi qator bo'sh: anketani yuborishni eshitishga o'rgatadigan qatorni yozing.", 'Последняя строка пустая: впиши строку, которая научит анкету слышать отправку.', 'The last line is empty: write the line that teaches the form to hear the sending.')
C.s8.msgs.CYR_JS — общий; cyrSel — Урок 23; cyrEv — Урок 27; cyrCls — Урок 26
C.s8.msgs.nameBadFn, nameBusyFn, nameTaken — Урок 27, дословно
C.s8.msgs.noListen30 → L3("Anketa shunday o'rgatiladi: form, nuqta, addEventListener, qavs ichida hodisa va funksiya.", 'Анкету учат слушать так: form, точка, addEventListener, в скобках событие и функция.', 'This is how a form learns to listen: form, a dot, addEventListener, and in brackets the event and the function.')
// при запуске
C.s8.msgs.dupBox, syntax8, noFn8, name27, constBox, listenCase, other8 — Урок 27, дословно
C.s8.msgs.strFn — Урок 28 в редакции 28/03 п. 4.2, дословно
C.s8.msgs.called30 → L3("Qavs bilan funksiya darhol, ishga tushganda bajarildi — hodisa hali yo'q edi. Anketa esa funksiyaning o'zini olmadi. Anketaga funksiya nomi qavssiz beriladi.", 'Со скобками функция выполнилась сразу, при запуске, — события ещё не было. А сама функция анкете так и не досталась. Анкете отдают имя функции без скобок.', 'With brackets, the function ran right away, on Run, before there was any event. The form never got the function itself. Give the form the function name without brackets.')     // два пути (правка F)
C.s8.msgs.callValue — Урок 28
C.s8.msgs.notEl30 → L3("addEventListener faqat elementda bo'ladi, nuqtadan oldin turgan narsa esa element emas. Anketa form qutisida.", 'addEventListener бывает только у элемента, а перед точкой не элемент. Анкета лежит в коробке form.', 'Only an element has addEventListener, and what’s before the dot isn’t an element. The form is in the form box.')
// на видимой серии — красное
C.s8.msgs.noParam30 → L3("Qizil xabar yuborilganda chiqdi: bu funksiyada JavaScript event degan nomni bilmaydi. event — birinchi parametr, u funksiya qavsida yoziladi.", 'Красное появилось при отправке: в этой функции JavaScript не знает имени event. event — первый параметр, его пишут в скобках функции.', 'Red appeared on sending: in this function, JavaScript doesn’t know the name event. event is the first parameter; it goes in the function’s brackets.')     // путь решения G (правка G)
C.s8.msgs.bareCmd → L3("Qizil xabar yuborilganda chiqdi: preventDefault — hodisaning buyrug'i, o'z-o'zidan u yo'q. event, nuqta, preventDefault va qavslar deb yozing.", 'Красное появилось при отправке: preventDefault — команда события, сама по себе её нет. Пиши event, точка, preventDefault и скобки.', 'Red appeared on sending: preventDefault is the event’s command; it doesn’t exist on its own. Write event, a dot, preventDefault, and brackets.')
C.s8.msgs.bareValue30 → = S5 R3                  // только на событии (правка D)
C.s8.msgs.typeName30 → L3("Qizil xabar yuborilganda chiqdi: funksiya ichida JavaScript bilmaydigan nom bor. Uni koddagi qutilar va parametr bilan solishtiring.", 'Красное появилось при отправке: внутри функции имя, которого JavaScript не знает. Сравни его с коробками и с параметром.', 'Red appeared on sending: there’s a name inside the function that JavaScript doesn’t know. Compare it with the boxes and the parameter.')
C.s8.msgs.caseCmd → = S5 R2
C.s8.msgs.cmdNotEvent → L3("Qizil xabar: preventDefault — hodisaning buyrug'i, sahifa elementlarida u yo'q. event, nuqta, preventDefault deb yozing.", 'Красное: preventDefault — команда события, у элементов страницы её нет. Пиши event, точка, preventDefault.', 'Red: preventDefault is the event’s command; page elements don’t have it. Write event, a dot, preventDefault.')
C.s8.msgs.typeNull30 → L3("Qizil xabar yuborilganda chiqdi: qutida null — selektor sahifadan hech narsa topmadi. Selektorni tekshiring.", 'Красное появилось при отправке: в коробке null — селектор ничего не нашёл на странице. Проверь селектор.', 'Red appeared on sending: the box holds null, so the selector found nothing on the page. Check the selector.')
C.s8.msgs.typeType30 → L3("Qizil xabar yuborilganda chiqdi: funksiya ichida buyruq yoki xususiyat kerakligidek yozilmagan. Harfma-harf solishtiring.", 'Красное появилось при отправке: в функции команда или свойство записаны не так. Сравни буква в букву.', 'Red appeared on sending: a command or property inside the function isn’t written the way it should be. Compare letter for letter.')
// функция ни разу не вызвана
C.s8.msgs.called30 — то же, если второй аргумент ¤3 — вызов (правка F)
C.s8.msgs.submitNotForm → L3("submit anketaning o'ziga keladi, bu elementga esa kelmaydi: funksiya chaqirilmadi, sahifa qaytadan ochildi. Quloq soladigan — anketa.", 'submit приходит к самой анкете, а к этому элементу — нет: функция не вызвалась, страница открылась заново. Слушать должна анкета.', 'submit comes to the form itself, not to this element: the function wasn’t called, and the page opened again. The form is what should listen.')
C.s8.msgs.onPrefix28, caseEv28 — Урок 28; noEvent30, otherEvent30 — = S5 R1
C.s8.msgs.silent30 → L3("Anketa yuborildi, funksiya esa bir marta ham chaqirilmadi — sahifa qaytadan ochildi. Kim quloq solayotganini va qaysi hodisa berilganini tekshiring.", 'Анкету отправили, а функция ни разу не вызвалась — страница открылась заново. Проверь, кто слушает и какое событие.', 'The form was sent, but the function was never called, so the page opened again. Check who’s listening and which event.')
// функция вызывалась, но страница открылась заново
C.s8.msgs.noParens30 → = S5 R2
C.s8.msgs.noPrevent → L3("Funksiya ishladi, sahifa esa baribir qaytadan ochildi: funksiyada odatiy ishni bekor qiladigan buyruq yo'q.", 'Функция сработала, а страница всё равно открылась заново: в функции нет команды, которая отменяет обычное действие.', 'The function ran, but the page still opened again: the function has no command that cancels the default action.')
C.s8.msgs.inputForm, changeForm, keyForm, pressForm (+ evTail), stopProp, reload30 → = S5
// страница на месте, но не как на карточке
C.s8.msgs.pressForm, formValue, eventValue, elInText30 → = S5; textOfInput8 — Урок 28; allText7 — Урок 29
C.s8.msgs.noClear → L3("Fikr chiqdi, maydon esa to'laligicha qoldi. Yuborilgandan keyin maydonni tozalang: uning value xususiyatiga bo'sh matn yozing.", 'Отзыв появился, а поле осталось заполненным. После отправки очисти поле: запиши в его value пустую строку.', 'The feedback appeared, but the field stayed filled. After sending, clear the field: write an empty string into its value.')
C.s8.msgs.table30 → L3("Anketa yuborildi, sahifa esa kartochkadagidek bo'lmadi. Harakatlar jadvaliga qarang.", 'Анкету отправили, а страница стала не такой, как на карточке. Посмотри на таблицу действий.', 'The form was sent, but the page doesn’t match the card. Look at the actions table.')
// скрытая серия
C.s8.msgs.byHand30 → L3("Biz boshqa ma'lumot yubordik, kodda esa oldingi ma'lumot qo'lda yozib qo'yilgan. Maydonlarning value xususiyatini o'qing.", 'Мы отправили другие данные, а в коде руками вписаны прежние. Читай value полей.', 'We sent other data, but the old data is typed into the code by hand. Read the fields’ value.')
C.s8.msgs.indexOrder, labelHidden — Урок 29, дословно (правка H)
C.s8.msgs.hiddenSend → L3("Biz boshqa ma'lumot yubordik — natija boshqacha chiqdi. Jadvalning oxirgi qatorlariga qarang.", 'Мы отправили другие данные — вышло не то. Посмотри на последние строки таблицы.', 'We sent other data and got something else. Look at the last rows of the table.')
C.s8.hints[0] → L3("Yuborilganda anketa o'zi nima qiladi? Sahifada nima qolishi kerak? Ma'lumot qayerda turadi?", 'Что делает анкета при отправке сама? Что должно остаться на странице? Где лежат данные?', 'What does the form do by itself on sending? What should stay on the page? Where is the data?')
C.s8.hints[1] → L3("Funksiyaning birinchi qatori — odatiy ishni bekor qilish: event, nuqta, preventDefault va qavslar. Keyin maydonlarning value xususiyatini o'qing. Oxirgi qator: form, nuqta, addEventListener, qavs ichida qo'shtirnoqda submit va funksiya nomi qavssiz.",
 'Первая строка функции — отмена обычного: event, точка, preventDefault и скобки. Дальше читай value полей. Последняя строка: form, точка, addEventListener, в скобках submit в кавычках и имя функции без скобок.',
 'The function’s first line cancels the default: event, a dot, preventDefault, and brackets. Then read the fields’ value. The last line: form, a dot, addEventListener, and in brackets submit in quotes and the function name without brackets.')
C.s8.hints[2] — Урок 28 («Namuna boshqa kartochka uchun yozilgan. Undan o'z kartochkangizga kerakli qismini oling.»)
C.s8.ok → L3("Anketa yuborilyapti va hech narsani yo'qotmayapti — qanday ma'lumot bo'lmasin!", 'Анкета отправляется и ничего не теряет — с любыми данными!', 'The form sends and loses nothing, whatever the data!')
```
- Напечатанное, имена и код ученика в строки не входят.
- `bareCmd`, `typeName30`, `typeNull30`, `typeType30`, `noParam30` говорят «при отправке». Они звучат только на событии.

### E1 — итог
```
C.e1.eyebrow — Урок 28 («Xulosa»)
C.e1.roles.submit → L3('form.addEventListener("submit", f) — har qanday yuborish: tugma ham, Enter ham', 'form.addEventListener("submit", f) — любая отправка: кнопка и Enter', 'form.addEventListener("submit", f): any sending, button or Enter')
C.e1.roles.prevent → L3("event.preventDefault() — sahifa qaytadan ochilmaydi", 'event.preventDefault() — страница не открывается заново', 'event.preventDefault(): the page doesn’t open again')
C.e1.roles.event → L3("event — birinchi parametr: brauzer unga hodisani beradi", 'event — первый параметр: браузер кладёт в него событие', 'event is the first parameter: the browser puts the event in it')
C.e1.roles.data → L3("Anketadagi ma'lumot — yuborilganda har bir maydonning value xususiyati; anketaning o'zida value yo'q", 'Данные анкеты — value каждого поля при отправке; у анкеты value нет', 'Form data: each field’s value at sending; the form itself has no value')
C.e1.say.riddle → L3("To'g'ri hodisa «Rahmat»ni saqlab qoladi, deb ishongan edim! submit keldi — sahifa esa baribir qaytadan ochildi. «Rahmat»ni event, nuqta va qavsli preventDefault saqlab qoldi: u anketaning odatiy ishini bekor qiladi.",
 'А я был уверен, что правильное событие спасёт «Спасибо»! submit пришёл — а страница всё равно открылась заново. «Спасибо» спасли event, точка и preventDefault со скобками: они отменяют обычное дело анкеты.',
 'I was sure the right event would save “Thanks”! submit came, and the page still opened again. What saved “Thanks” was event, a dot, and preventDefault with brackets: they cancel the form’s default thing.')
C.e1.say.submit → L3("Anketani yuborish — submit hodisasi. U tugmaga emas, anketaning o'ziga keladi: tugma bosilganda ham, Enter bosilganda ham.", 'Отправка анкеты — это событие submit. Оно приходит не к кнопке, а к самой анкете: и по кнопке, и по Enter.', 'Sending a form is the submit event. It comes to the form itself, not the button: by button and by Enter.')
C.e1.say.prevent → L3("event, nuqta, preventDefault va qavslar anketaning odatiy ishini bekor qiladi — sahifa qaytadan ochilmaydi.", 'event, точка, preventDefault и скобки отменяют обычное дело анкеты — страница не открывается заново.', 'event, a dot, preventDefault, and brackets cancel the form’s default thing, so the page doesn’t open again.')
C.e1.say.event → L3("event — funksiyaning birinchi parametri: brauzer unga hodisa haqidagi obyektni o'zi beradi.", 'event — первый параметр функции: браузер сам кладёт в него объект о событии.', 'event is the function’s first parameter: the browser puts an object about the event into it by itself.')
C.e1.say.data → L3("Anketadagi ma'lumot — har bir maydonning value xususiyati. U yuborilgan lahzada, funksiya ichida o'qiladi. Anketaning o'zida value yo'q.", 'Данные анкеты — value каждого поля. Его читают в момент отправки, внутри функции. У самой анкеты value нет.', 'Form data is each field’s value. It’s read at the moment of sending, inside the function. The form itself has no value.')
C.e1.say.own → L3("Mana sizning anketangiz qanday yuborilyapti: ma'lumot sahifada, hech narsa o'chmadi.", 'А вот как отправляется твоя анкета: данные на странице, ничего не стёрлось.', 'And here’s how your form sends: the data is on the page, and nothing got wiped.')
C.e1.say.ownKodi → L3("Mana mening turnir anketam: yuborildi — «Rahmat» joyida.", 'А вот моя анкета турнира: отправили — и «Спасибо» на месте.', 'And here’s my tournament form: it was sent, and “Thanks” is still there.')
C.e1.say.bridge → L3("Endi anketa yuboriladi va hech narsani yo'qotmaydi. O'yinchi hech narsa yozmay, darrov «Yuborish» tugmasini bossa-chi? Sahifada ismsiz «Rahmat» chiqadi. Ismga bitta harf yozsa-chi? Bunday anketani qanday qabul qilmaymiz? Buni keyingi darsda hal qilamiz!",
 'Теперь анкета отправляется и ничего не теряет. А если игрок ничего не написал и сразу нажал «Отправить»? На странице — «Спасибо» без имени. А если в имени всего одна буква? Как не принять такую анкету? Разберёмся в следующем уроке!',
 'Now the form sends and loses nothing. But what if a player types nothing and taps Send right away? The page shows “Thanks” with no name. And what if the name is just one letter? How do we refuse a form like that? We’ll work that out in the next lesson!')
```
- В голосе моста нет номера и названия урока, нет `if` и `length`.
- Внизу печатно `UI.nextLesson` + `UI.next` «Formani oddiy tekshirish».

## 4. Правки на подтверждение методисту

**A — ключи события у анкеты (S5 R1, S8).**
- `onPrefix30` / `caseEv30` → `onPrefix28` / `caseEv28` ссылкой: «форма молчит» — неправда, а эти тексты нейтральны.
- `noEvent30`, `otherEvent30` — свои, без ответа и без `evTail`.
- `evTail` — только после `pressForm`, `inputForm`, `changeForm`, `keyForm`.

**B — одни и те же тексты для S5 и S8.**
- `pressForm`, `inputForm`, `changeForm`, `keyForm` не называют «Rahmat» и «Yuborish».
- `pressForm` опирается на «функция вызвалась до нажатия кнопки». Если в какой-то видимой серии S8 нет шага «Maydon bosildi» до букв, условие `pressForm` в группе «перезагрузка» — по журналу: вызов до шага `UI.sendRow`.

**C — S5 R2.**
- Свой `dotTwice30`.
- `whole30`, `noCmd30`, `reload30` без ответа.
- `caseCmd` без фразы о перезагрузке.
- `noParens30` — аналогия, правдивая и для `event.preventDefault = true` в S8.

**D — S5 R3 и S8.**
- `noBox30`, `undef30`, `wrongProp30` нейтральны.
- `bareValue30`, `eventValue`, `elInText30` годятся для «Fikr» и для списка.
- `caseValue` Урока 28 — только когда перед точкой коробка поля.
- `bareValue30` — только на событии. При запуске — `noFn8` / `name27`, как B Урока 28 и A Урока 29.

**E — S7 R3 `fixNo.text`** — новый текст: подпись, варианты, надпись кнопки. В п. 5.14 01: `form.textContent` у «Turnir» — «Qiyinlik», тексты вариантов, «Yuborish»; «пробелы и «Yuborish»» — только у формы чата.

**F — `called30`, свой, на два пути.**
- (1) TypeError «reading 'preventDefault'» при запуске, если второй аргумент `¤3` — вызов `¤1`.
- (2) Ошибки нет, функция выполнилась при запуске, а при отправке ни разу не вызвана. Тогда `called30` стоит первым в группе «ни разу не вызвана» — раньше `submitNotForm` и `silent30`.
- Текст не спорит с `called28` (29/03 п. 4.5 (7)). `called28` здесь не беру: на пути (1) «uning javobini oldi» неправда.
- `strFn` — ссылкой.
- Случай для `test/cases.mjs`: `addEventListener("submit", undefined)` в Chrome — без ошибки (callback допускает null). Условие «parameter 2» 01 / 29/03 п. 5.12 сверить.

**G — решение G оставить.**
- Довод: одно правило для всех глобальных свойств `window`; `event` параметром — правильная привычка.
- Путь к `noParam30` один — анонимная функция без параметра. Текст «funksiya qavsida», без «после имени функции».
- `noPrevent` и `reload30` — без ответа.

**H — скрытая серия «Buyurtma».**
- `selectedIndex` → `indexOrder` Урока 29.
- Текст варианта (`.text` или надпись в кавычках) → `labelHidden`: скрытая страница правда меняет текст варианта «Palov» (29/03 п. 4.5 (7)).
- `byHand30` — текст про код.

**I — `OUT`.**
- Имена ссылкой + `OUT.aliAdd` / `OUT.kodiAdd`.
- Тексты блюд не совпадают с `value` ни в каком регистре.
- Начальный текст «Fikr» — «Oxirgi fikr: —», как у чата «Oxirgi xabar: —».
- У списка «Buyurtma» — `<label>Taom <select id="food">…</select></label>` (`OUT.foodLabel`, ярлык по правилу F), в одну строку, как у «Turnir».

**J — термины.**
- Речь — «anketa»; `UI.formLbl` — «anketa» / «анкета» / “form”.
- `JE_UI.prevented` — «odatiy ish bekor qilindi».
- «коробка / quti» про форму не говорим.

**K — S3.** Свой `hint3` (текст `C.s2.hint3` Урока 29, «bashorat»), `twinNo`, `hints[0..1]` у каждого раунда — в черновике их нет.

**L — правда в S1 и разгадке.**
- S1 `say[1]` без «и имя, и сложность».
- S3 `riddle` и E1 `riddle` без «только».

**M — образцы третьей ступени.** Параметр — `event` везде: S5 R2 `ev.preventDefault();` → `event.preventDefault();`, S6 `function keep(ev) { ev.preventDefault(); … }` → `keep(event)` / `event.preventDefault()`.

**N — S6.** В текстах — «chat», не «анкета»: `formPiece`, `clickPiece30`, `p3`, `say`.

## 5. Сверка с подтверждением Урока 29

Подтверждение пришло, пока я писал. Всё учтено прямо в разделах 1–4. Здесь — по восьми пунктам координатора.

1. **Мост E2 в редакции 29/03 п. 4.2** (без «ovoz»).
   - S1 `say[0]` начинается вопросом моста дословно на трёх языках.
   - Флажка на странице нет. Кнопка — `OUT.send` «Yuborish» / «Отправить» / “Send”.
   - Перезагрузка — словами моста: «sahifa qaytadan ochildi», «maydon tozalanib qoldi» / «открылась заново», «поле очистилось» / “opened again”, “wiped clean”. Используются в S1 `say[1]` и дальше во всём уроке.
   - Мою правку моста из черновика плана (п. 6.1) 29/03 уже внёс — отдельной правки нет.
2. **Название.**
   - META — «30-dars. Formalar: submit» / «Урок 30. Формы: submit» / “Lesson 30. Forms: submit”, совпадает с `UI.next` Урока 29.
   - «submit hodisasi» из первого поручения координатора не беру: решение 29/03 новее.
   - «Formalar» — только печатное название. В речи «anketa» (раздел 1, п. 1).
3. **Страница «Turnir».**
   - Ссылкой `OUT.namePh`, `OUT.levelLabel`, `OUT.easy`, `OUT.hard`, `value` `easy` / `hard`, разметка с `label` вокруг списка.
   - «variant», «variant matni», «value atributi»; «yozuv» не звучит.
   - Тексты вариантов не совпадают с `value`. То же условие перенёс на блюда «Buyurtma» (правка I).
   - Из разметки с `label` следует правка E: `form.textContent` содержит подпись и варианты.
4. **Enter и `change`.** Тексты от порядка не зависят:
   - `changeForm` — «maydon o'zgartirib bo'lingach keladi», правдив и при уходе на кнопку, и на Enter;
   - S2 `steps[3]` говорит о нажатии кнопки и `submit`, а не о месте `change`.
5. **Серия и таблица.**
   - `UI.sendTable` не завожу. Таблица — `UI.pickTable` ссылкой, столбец `UI.didWhat`.
   - Строки: свои `UI.tapRow`, `UI.sendRow` (и `UI.typedRow`, если слово — одна строка), ссылкой `UI.pickRow`, `UI.enterRow`, `UI.leaveRow`. Столбец «↻» — данные урока.
6. **«Hodisalar».** `submit` и разделитель — `UI.reloaded` с «↻». Ярлык формы — `UI.formLbl` «anketa», затем `#id`.
7. **Ключи ссылкой.**
   - `allText7` — у `food` при `textContent` / `innerHTML`.
   - `labelHidden` — только на тексте варианта, скрытая страница его меняет (правка H).
   - `strFn` — ссылкой.
   - `called28` не беру: на пути «TypeError внутри функции при запуске» его «uning javobini oldi» неправда. Свой `called30` с ним не спорит (правка F).
8. **`UI.trySend`** — по образцу `UI.tryPick`: «Endi o'zingiz yozib, yuborib ko'ring» / «Теперь попробуй написать и отправить» / “Now try typing and sending yourself”. `store.j16bProg` Уроку 30 не нужен: E1 берёт `store.j17Prog` своего S8.
