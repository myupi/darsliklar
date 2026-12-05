Агент: редактор узбекского · Область: Урок 15 JS «return: функция отдаёт ответ» (`lessons/javascript/08q2-funkcii-2.jsx`, n: 8, часть k: 2), этап «сценарий»
Запуск: 04.12.2026 · Версия: тексты к черновику методиста v1
Файлы (прочитаны, ничего не менял):
- черновик методиста `docs/resheniya-js/urok-15/01-metodist.md` (целиком);
- Урок 13: `docs/resheniya-js/urok-13/01-metodist.md`, `02-redaktor.md`, `03-metodist-podtverzhdenie.md`;
- Урок 14: `docs/resheniya-js/urok-14/01-metodist.md`. Файлов `02-redaktor.md` и `03-…` по Уроку 14 в папке ещё нет: слова parametr, «… ichida», undefined и «son bilan chaqirish» взяты по черновику, их надо сверить (раздел 2, п. 1);
- образец формата: `docs/resheniya-js/urok-12/02-redaktor.md`, `03-metodist-podtverzhdenie.md`;
- оценка урока 11 и ответ на неё: `docs/resheniya-js/urok-11/07-ocenka-uzbek.md`, `09-redaktor-po-ocenke.md`;
- термины собранных уроков: `tools/js6/j6.src.jsx` (`UI`, `OUT`, `C.s7.below`), `tools/js6/j6-engine.jsx` («Hisob»), `tools/js6/j6-screens.jsx` (`CYR_JS`), `tools/js6b/j6b.src.jsx` (`C.h2`, `C.e2`), `tools/js2/j2.src.jsx` («qiymat», «qutiga soladi», «javobni qutiga soladi»);
- формат H2: `tools/qism/conf-javascript/h2guess.mjs`;
- план курса `lessons/javascript/_course.js`;
- навык `/uzbekcha`: `SKILL.md`, `uslub.md`, `hikoya.md`, `qoliplar.md`, `lugat.md`, `ovoz.md`.

Языки: uz/ru/en · Итог: тексты готовы. Восемь правок трогают механику или данные (раздел 4), их подтверждает методист.

**Охват.**
- Экраны: H2, S1–S8, E2.
- Строки: `UI`, `OUT`, близнецы S3 (все три `twin.why`), все причины S2, S5, S7, S8, по три ступени подсказки, плашки итога, мостик к Уроку 16.
- Вступительные реплики `say` для показов S1, S4, S6 (в черновике их нет).

**Не проверено:**
- как живой голос v4 turbo читает `return`, `undefined`, `price`, `double` и «eliksir». Это покажет только прогон с сервисом озвучки;
- вывод `tekshir.mjs`: исходника урока ещё нет.

## 1. Ответы на вопросы методиста

**1. Термин return и глагол.**
- **Ввод термина.** В S1 `steps[1]`, по правилу «ya'ni … degani»: «Endi yangi so'z: return, ya'ni «qaytar» degani.» Дальше в коде и речи — «return» и «return so'zi», аффикс уходит к «so'zi» или «qatori»: «return so'zidan keyin», «return qatorining tepasiga».
- **Глагол — «qaytaradi»** («funksiya javobni qaytaradi»). «beradi» не беру по двум причинам:
  - в Уроке 14 «beramiz» — это передача внутрь: «funksiyaga son beramiz». Если «beradi» означает и «отдаёт наружу», вход и выход звучат одним словом;
  - в Уроках 11–12 «true beradi» — это результат знака сравнения.
- **Связь с Уроком 13.** Там уже есть «JavaScript chaqirilgan qatorga qaytdi». Это помогает: «JavaScript chaqirilgan qatorga qaytdi, bu safar quruq qo'l bilan emas: javobni olib keldi». Так ученик слышит, что возврат тот же, только теперь с ответом.
- **Первый раз и в образе.** Можно «qaytarib beradi», как «kitobni qaytarib berdim». Дальше — коротко «qaytaradi».
- RU: «отдаёт» (как у методиста); EN: "returns" / "sends back".

**2. javob или natija.**
- **«javob».** Курс уже так говорит в Уроке 2: «JavaScript oldin misolni hisoblaydi, keyin javobni qutiga soladi». Фишка в «Памяти» — «javob: 150».
- **«natija» не беру.** В Уроке 12 это заголовок столбца «Итог» (`UI.colRes`). Строку консоли близнеца S3 «Natija: » оставляю: это текст программы, а не термин.
- **Риск.** В Уроке 11 «javob» — ещё и ответ на вопрос-условие («javob birinchi marta true bo'lganda»). Чтобы не путать, в этом уроке про условие говорю «shart true bo'ldi», а не «javob true». «javob» означает только ответ функции.

**3. Как развести «вывести» и «вернуть».**
- console.log — «konsolga chiqaradi», «ko'rsatadi». return — только «qaytaradi».
- «chiqaradi» про return стоит только с отрицанием: «return hech narsani konsolga chiqarmaydi». Это прямо опровергает ошибку.
- Главная фраза темы — **«console.log ko'rsatadi, return qaytaradi.»** Две параллельные половины, без «esa» и «lekin» (`uslub.md`, раздел 6). Звучит естественно. Повторяется в S3 `ok`, E2 `log` и на плашке `log`.

**4. «Вызов превращается в ответ».**
- **Беру «chaqirish javobga aylanadi».** «aylanmoq» — живое слово из образца v3 («Sahifa jonlanib, odamchaga aylanib qoldi!»). Существительное «chaqirish» решено в Уроке 13.
- В конкретном месте — с числом: «uch bilan chaqirilgan price bir yuz ellikka aylandi».
- После `undefined` аффикс не приклеить, поэтому: «chaqirish undefined bo'lib qoldi».
- «chaqiruv o'rniga javob qo'yiladi» не беру: «chaqiruv» в курсе запрещено (Урок 13), а страдательный оборот книжный.
- В показе S4 один раз сказано буквально: «Uni chaqirishning o'rniga qo'yadi» — это действие JavaScript по шагам, там уместно.

**5. Метки.**
- **`UI.notRun` — «bajarilmadi».** Рядом с «so'ralmadi» (Урок 11) и «chaqirilmadi» (Урок 13) они не путаются: каждая стоит на своём месте (условие, заголовок функции, строка после return) и в своём уроке. «navbat kelmadi» на метке длиннее, его оставляю для речи (S6 `steps[0]`). RU «не выполнилась» (про строку), EN "not run".
- **`UI.retChip` — «javob: {v}»**, `{v}` — значение из прогона.

**6. Аффиксы.**
- Все варианты методиста подходят: «return so'zi», «price funksiyasi», «total qutisiga tushdi», «count parametri», «bir yuz ellikka aylandi», «coins qutisidan ayiramiz».
- Добавляю:
  - «return qatorining tepasiga / ostiga» — не «return'dan»;
  - «a va b qutilaridagi sonlar» — не «b ning»;
  - «c qutisiga»;
  - «undefined bo'lib qoldi» — не «undefined ga».
- К `JavaScript` аффикс не клею. «выводит JavaScript из функции» перестроено: «return so'ziga yetgan zahoti JavaScript funksiyadan chiqib ketadi».
- В чек-листе S8 — «javob count parametridan hisoblanadi».

**7. Загадка и разгадка.**
- **Загадка** — `C.h2.say[0]`. Опора на увиденное («Funksiya o'ttiz tanga deb yozadi-ku»), вывод через «demak», вопрос «Siz nima deysiz?».
- **Разгадка** — `C.s3.riddle`: «Mana, qayerda adashgan ekanman!» и что Коди подумал, почему это не так, вывод. Без повтора формул Урока 14.
- **В E2** — «Bu gal ham adashgan ekanman!». В Уроке 13 было «Bu safar ham adashibman!», Урок 14 скорее всего скажет похоже. Слова меняю, чтобы ошибка Коди не звучала одной формулой три урока подряд.

**8. Знаки в речи.**
- `*` — «ko'paytirish»: «uchni ellikka ko'paytirsak, bir yuz ellik bo'ladi».
- `-` — «ayirish»: «uch yuzdan yuzni ayiramiz»; в подсказке — «ayirish belgisi».
- `>` — «katta»: «bir yuz ellik bir yuz yigirmadan katta», как в Уроках 11–12.
- `()` — «qavslar», «qavs ichida».
- **Важно: «справа от return» не говорить «o'ng tomonida».** В Уроке 12 «o'ng tomon» — термин стороны у `&&` и `||`. Пишу «return so'zidan keyin nima yozilgan bo'lsa».

**9. Образы помощи 1-2-3.**
- **S1 — продолжаю плов** Уроков 13–14 вместо мороженого: «Oshpazga «to'rt kishilik palov» deysiz. U pishiradi-da, laganni qo'lingizga beradi…».
  - Образ «друг считает и говорит ответ» спорит с темой: «говорит вслух» — это как раз console.log.
  - Повар, который **вручает блюдо**, — это ровно return. Дальше решаешь ты.
- **S4 — чек на кассе.** Касса считает покупку и даёт чек с числом, с ним можно вычесть или сравнить. Число на бумаге у тебя в руках — ближе к «ответу», чем фраза друга.
- **S6 — финальный свисток судьи:** «hakam final hushtagini chaldi». Подходит как есть.

**10. Строки `OUT` и «зелье».**
- Все строки — в разделе 3.
- «зелье» — **«eliksir»**, в первый раз «sehrli eliksir». Почему не другие:
  - «iksir» — книжное, ученик может не знать;
  - «sehrli ichimlik» в десятке реплик слишком длинно, а «beshta ichimlik» звучит как газировка.
  - Слово — в списке draft.
- Товары S8: «O'q» заменить (раздел 4, G). По-узбекски это и «стрела», и «пуля», и «ось» из CSS («bosh o'q», «asosiy o'q»).

**11. Название Урока 16:** «Massivlar va indekslar» / «Массивы и индексы» / "Arrays and indexes". Сам Урок 15 для `UI.next` Урока 14: «return: funksiya javob qaytaradi» / «return: функция отдаёт ответ» / "return: a function gives back an answer".

## 2. Замечания к замыслу

1. **Слова Урока 14 — сверить, когда появятся `urok-14/02` и `03`.** По черновику я взял:
   - «parametr» и «count parametri»;
   - подпись группы «price ichida»;
   - «undefined, ya'ni qiymat yo'q»;
   - «son bilan chaqirish» («uch bilan chaqirilgan price», «uni son bilan chaqiring»);
   - «count qutisiga uch tushdi».

   Если редактор Урока 14 решит иначе, эти места меняются заменой одного слова.
2. **«javob» про условие.** В S4 и S5 условие с вызовом: про условие говорю «shart true bo'ldi», «javob» — только про функцию (ответ 2).
3. **«справа от return»** — «return so'zidan keyin», не «o'ng tomonida» (ответ 8).
4. **Род в RU:**
   - S5 `noCall` у методиста «Посчитал сам?» → «Считаешь в уме?»;
   - S8 `say` «Ты хозяин лавки» → «Теперь лавка твоя!»;
   - H2 `right` «Угадал!» → «В точку!».

   Формы Коди («я ошибся», «я был уверен») оставляю: это сам Коди.
5. **S2 R1, причина `letIn`.** Ввод `let` в пропуск даёт `let count * 50;`, а это SyntaxError, а не вывод «Jami: undefined». Текст `letIn` написан так, что верен в обоих случаях: «tashqariga hech narsa qaytmaydi». Порядок причин методиста (`letIn` раньше `syntax`) можно оставить.
6. **S2: сообщения `log`, `noRet`, `other` в R1 и R2 разные.** В R1 ждёт коробка `total` и ученик пишет одно слово. В R2 ждёт `c` и ученик пишет всю строку. Нужны тексты на раунд (раздел 4, C).
7. **S3: у близнецов R2 и R3 нет `twin.why`** — дописал. Иначе промах в близнеце остаётся без разбора.
8. **S7 R2: подпись исправления-переноса** — «return qatoridan tepaga ko'chirish». Не «return'dan»: аффикс не клеится.
9. **S6, вывод JavaScript из функции.** «JavaScript'ni funksiyadan olib chiqadi» требует аффикса при `JavaScript`. Перестроено: «Unga yetgan zahoti JavaScript funksiyadan chiqib ketadi».
10. **Строки консоли в речи — словами, без цифр**, как в Уроке 13 (правка F): «o'ttiz tanga», ««Jami» xabari». Цифры остаются только в печатных `goal`, `opts`, `checklist`.
11. **Повторы.**
    - «Endi navbat sizga!» — один раз (S2), «Diqqat qiling:» — один раз (S1 `steps[1]`).
    - Похвалы разнесены: Topdingiz (H2) → Zo'r (S2 R1) → Juda zo'r (S2) → To'ppa-to'g'ri / Xuddi shunday / To'g'ri (S3) → Qoyil (S3) → Barakalla (S5 R1) → Ajoyib (S5) → Ana, o'sha qator / Topdingiz / Xuddi o'sha (S7) → Mana, tuzaldi (S7) → Hammasi joy-joyida (S8) → Barakalla (E2).
    - Зачины разборов чередуются: Oz qoldi, Hechqisi yo'q, Qarang, Unday emas, Shoshilmang, Yo'q, … -ku.
12. **S3 `say`.** В Уроке 13 было «Endi siz JavaScript bo'lasiz!». Здесь другие слова («Endi JavaScript o'rniga siz o'ylaysiz!»), чтобы зачин не стал формулой.
13. **Длина на телефоне.**
    - Узбекский длиннее русского на 10–20% в `goal` S5 («Xarid: 5 ta eliksir. Kerak: «Tanga yetmaydi»», 39 знаков) и в чек-листе S8. По расчёту на 360 px помещается в две строки.
    - Метка `UI.notRun` «bajarilmadi» (11 знаков) рядом со строкой `  console.log("Savatga qo'shildi");` (35 знаков) на 360 px может не влезть справа. Тогда — под строку, как решено для `calledN` в Уроке 13 (правка E).
    - Фишка «javob: 150» — 10 знаков, риска нет.
14. **Мостик E2** не называет слово «massiv» до Урока 16: «Ko'p qiymatni bitta qutiga solsa bo'lmaydimi?».
15. **Слово ученика не звучит нигде.** В S8 ни один текст не повторяет цену, имя или число ученика. `sayHide` не нужен. Все числа в разборах — из фиксированных кодов экранов.

## 3. Тексты

Узбекский написан первым. RU — на «ты» без рода (формы Коди — его собственные), EN — на "you". `{v}` — значение из прогона.

### UI и OUT
```
UI.notRun → L3('bajarilmadi', 'не выполнилась', 'not run')
UI.retChip → L3('javob: {v}', 'ответ: {v}', 'answer: {v}')
UI.colRet → L3('Javob', 'Ответ', 'Answer')                 // столбец RunTable в S2 R2
UI.nextLesson → как в Уроке 11: L3('Keyingi dars', 'Следующий урок', 'Next lesson')
UI.next → L3('Massivlar va indekslar', 'Массивы и индексы', 'Arrays and indexes')
UI.notCalled, UI.calledN — как в Уроке 13.
UI.inside («{fn} ichida»), UI.paramKind («parametr») — как в Уроке 14 (сверить, раздел 2, п. 1).
UI.unchecked, UI.twinNext, UI.mem, UI.memEmpty, UI.conEmpty, UI.expected, UI.got, UI.finish, UI.run, UI.err — как в Уроке 11.
```
```
OUT.total → L3('Jami: ', 'Итого: ', 'Total: ')
OUT.left → L3('Qoldi: ', 'Осталось: ', 'Left: ')
OUT.coins → L3('Tanga: ', 'Монеты: ', 'Coins: ')
OUT.result → L3('Natija: ', 'Результат: ', 'Result: ')
OUT.noMoney → L3('Tanga yetmaydi', 'Монет не хватает', 'Not enough coins')
OUT.ready → L3('Tayyor', 'Готово', 'Done')
OUT.finish → L3('Finish', 'Финиш', 'Finish')                       // как в Уроке 13
OUT.thanks → L3('Rahmat!', 'Спасибо!', 'Thank you!')
OUT.added → L3("Savatga qo'shildi", 'Добавлено в корзину', 'Added to cart')
OUT.shop → L3("Do'kon", 'Лавка', 'Shop')
OUT.tanga → L3(' tanga', ' монет', ' coins')                       // H2: amount + " tanga"
OUT.redErr → L3('Qizil xato', 'Красная ошибка', 'A red error')     // как в Уроках 12–13
OUT.item1 → L3('Qilich', 'Меч', 'Sword')          // S8, функция swords (правка G; было «O'q» / arrows)
OUT.item2 → L3('Qalqon', 'Щит', 'Shield')         // shields
OUT.item3 → L3('Olma', 'Яблоко', 'Apple')         // apples
```

### H2 — «Угадай, что выведет код»
```
C.h2.eyebrow → L3('Funksiyaning javobi', 'Ответ функции', 'The function’s answer')
C.h2.ask → L3('Taxmin qiling: konsolda nima chiqadi?', 'Угадай: что появится в консоли?', 'Guess: what will the console show?')
C.h2.askDone → L3("Topishmoq: javobni chiqargan funksiya uni qaytargan ham bo'ladimi?", 'Загадка: функция вывела ответ — значит, и отдала его?', 'Riddle: if a function prints its answer, has it given it back too?')   // правка A
C.h2.opts (строки из OUT языка урока; на телефоне мини-консоли 2×2):
  0 ['30 tanga']                 · ['30 монет']                 · ['30 coins']               // once
  1 ['30 tanga', '30 tanga']     · ['30 монет', '30 монет']     · ['30 coins', '30 coins']   // kodi
  2 ['30 tanga', 'undefined']    · ['30 монет', 'undefined']    · ['30 coins', 'undefined']  // верный, a = 2
  3 'err'
C.h2.right → L3('Topdingiz!', 'В точку!', 'Spot on!')
C.h2.wrong → L3("Men ham boshqacha kutgandim!", 'Я тоже ждал другого!', 'I expected something else too!')
C.h2.say[0] → L3("Salom! O'tgan darsdagi bonus funksiyasi esingizdami? Bu safar uni to'rtinchi qatorda to'g'ridan-to'g'ri console.log qavslari ichida chaqiryapman. Funksiya o'ttiz tanga deb yozadi, demak, uning javobi shu! Tashqaridagi console.log esa shu javobni yana bir marta ko'rsatadi. Konsolda ikki marta o'ttiz tanga chiqadi! Siz nima deysiz? Taxmin qiling.",
 'Привет! Помнишь функцию bonus из прошлого урока? Теперь я вызываю её в четвёртой строке прямо в скобках console.log. Функция напишет «тридцать монет» — значит, это и есть её ответ! А внешний console.log покажет этот ответ ещё раз. В консоли будет два раза «тридцать монет»! А ты как думаешь? Угадай.',
 'Hi! Remember the bonus function from last lesson? This time I’m calling it on line four, right inside the brackets of console.log. The function will print thirty coins, so that must be its answer! And the outer console.log will show that answer once more. The console will show thirty coins twice! What do you think? Make a guess.')
C.h2.say[1] → L3("Ikkinchi qatorda undefined?! Hisob qatoriga qarang: o'ttiz bilan chaqirilgan bonus undefined bo'lib qoldi. Axir funksiya o'ttiz tanga deb yozgan edi-ku! Ishonchim komil edi… Bu darsda funksiya dasturga nimani qaytarishini bilib olamiz va qayerda adashganimni topamiz.",
 'Во второй строке undefined?! Смотри на «Расчёт»: вызов bonus с тридцатью превратился в undefined. Но ведь функция написала «тридцать монет»! Я был уверен… На этом уроке узнаем, что функция отдаёт программе, и найдём, где я ошибся.',
 'Undefined on the second line?! Look at the Calculation: bonus called with thirty turned into undefined. But the function did print thirty coins! I was so sure… In this lesson we’ll find out what a function gives back to the program, and where I went wrong.')
```

### S1 — показ «return: функция отдаёт ответ»
```
C.s1.eyebrow → L3("return so'zi", 'Слово return', 'The word return')
C.s1.ask → L3("Kuzatib turing: funksiya javobni qayerga qaytaradi?", 'Следи: куда функция отдаёт ответ?', 'Keep watching: where does the function send its answer?')
C.s1.askDone → L3("return javobni chaqirilgan joyga qaytaradi", 'return отдаёт ответ туда, где вызов', 'return sends the answer back to where the call is')
C.s1.say → L3("O'yinimda do'kon ochildi! Bitta sehrli eliksir ellik tanga turadi. Nechta olsangiz, xarid narxini price funksiyasi hisoblaydi, price inglizchada «narx» degani. Qani, u qanday ishlarkin? Kuzatib turing.",
 'В моей игре открылась лавка! Одно волшебное зелье стоит пятьдесят монет. Сколько ни возьмёшь, цену покупки считает функция price. Как же она работает? Следи.',
 'A shop has opened in my game! One magic potion costs fifty coins. However many you buy, the price function works out the total. So how does it work? Keep watching.')
C.s1.steps[0] → L3("To'rtinchi qator funksiyani uch bilan chaqirdi. count qutisiga uch tushdi, buni o'tgan darsdan bilamiz.",
 'Четвёртая строка вызвала функцию с тремя. В коробку count легло три — это мы уже знаем с прошлого урока.',
 'Line four called the function with three. Three dropped into the count box: we know that from last lesson.')
C.s1.steps[1] → L3("Endi yangi so'z: return, ya'ni «qaytar» degani. JavaScript return so'zidan keyin nima yozilgan bo'lsa, shuni hisoblaydi: uchni ellikka ko'paytirsak, bir yuz ellik bo'ladi. Keyin javobni funksiya chaqirilgan joyga qaytaradi. Diqqat qiling: konsol hali ham bo'm-bo'sh. return hech narsani konsolga chiqarmaydi.",
 'А вот новое слово: return, то есть «верни». JavaScript считает то, что написано после return: три умножить на пятьдесят — сто пятьдесят. Потом отдаёт ответ туда, где функцию вызвали. Заметь: консоль по-прежнему пустая. return ничего не выводит в консоль.',
 'And here’s a new word: return. JavaScript works out whatever comes after return: three times fifty is a hundred and fifty. Then it sends the answer back to where the function was called. Notice: the console is still empty. return doesn’t print anything.')
C.s1.steps[2] → L3("JavaScript to'rtinchi qatorga qaytdi, bu safar quruq qo'l bilan emas: javobni olib keldi. Go'yo uch bilan chaqirilgan price bir yuz ellikka aylandi. Shu son total qutisiga tushdi.",
 'JavaScript вернулся в четвёртую строку, и на этот раз не с пустыми руками: он принёс ответ. Вызов price с тремя как будто превратился в сто пятьдесят. Это число и легло в коробку total.',
 'JavaScript went back to line four, and this time not empty-handed: it brought the answer. It’s as if price called with three turned into a hundred and fifty. That number dropped into the total box.')
C.s1.steps[3] → L3("Endi javob dasturning qo'lida, u bilan xohlaganini qiladi. Bu yerda matnga qo'shib, konsolga chiqardi.",
 'Теперь ответ у программы, и она делает с ним что хочет. Здесь — склеивает с текстом и выводит в консоль.',
 'Now the answer belongs to the program, and it can do whatever it likes with it. Here it joins it to some text and prints it.')
C.s1.steps[4] → L3("Javobni qutiga solmasa ham bo'ladi. Bu safar chaqirish console.log qavslari ichida turibdi: funksiya yuzni qaytardi, console.log esa uni ko'rsatdi.",
 'Ответ можно и не класть в коробку. Здесь вызов стоит прямо в скобках console.log: функция отдала сто, а console.log его показал.',
 'You don’t have to put the answer in a box. This time the call sits right inside the brackets of console.log: the function returned a hundred, and console.log showed it.')
C.s1.steps[5] → L3("Demak, return javobni chaqirilgan joyga qaytaradi. Chaqirish esa shu javobga aylanadi.",
 'Итак: return отдаёт ответ туда, где стоит вызов. А вызов превращается в этот ответ.',
 'So: return sends the answer back to where the call is. And the call turns into that answer.')
C.s1.help[0] → L3("To'rtinchi qatorga qarang: qaytish qadamida chaqirish yonida javob paydo bo'ladi. Hisob qatoriga ham qarang.",
 'Смотри на четвёртую строку: на шаге возврата у вызова появляется ответ. И на «Расчёт».',
 'Look at line four: on the return step, the answer appears next to the call. And look at the Calculation.')
C.s1.help[1] → L3("return funksiya ichida yoziladi. U o'zidan keyin turgan narsani hisoblaydi va javobni funksiya chaqirilgan joyga qaytaradi. Konsolga esa return hech narsa chiqarmaydi.",
 'return пишут внутри функции. Он считает то, что стоит после него, и отдаёт ответ туда, где функцию вызвали. А в консоль return ничего не выводит.',
 'return is written inside a function. It works out what comes after it and sends the answer back to where the function was called. It prints nothing to the console.')
C.s1.help[2] → L3("Hayotda ham shunday: oshpazga «to'rt kishilik palov» deysiz. U pishiradi-da, laganni qo'lingizga beradi. Endi palov sizda: dasturxonga qo'yasizmi, mehmonlarga ulashasizmi, o'zingiz hal qilasiz.",
 'В жизни так же: ты говоришь повару «плов на четверых». Он готовит и отдаёт блюдо тебе в руки. Теперь плов у тебя: поставить на стол или угостить гостей — решаешь ты.',
 'Same in life: you tell the cook “pilaf for four”. They cook it and hand you the dish. Now the pilaf is yours: put it on the table or share it with guests, you decide.')
```

### S2 — «Пусть функция отдаст ответ»
```
C.s2.eyebrow → L3("Javobni qaytaring", 'Пусть функция отдаст ответ', 'Return the answer')
C.s2.ph → L3('kod', 'код', 'code')
C.s2.say → L3("Endi navbat sizga! price funksiyasi narxni hisoblaydi, lekin javobni qaytarmayapti. Pastda esa total qutisi uni kutib turibdi. Bo'sh joyga nima yozasiz? Yozing-da, ishga tushiring.",
 'Теперь твоя очередь! Функция price считает цену, но ответ не отдаёт. А внизу его ждёт коробка total. Что впишешь в пропуск? Напиши и запусти.',
 'Your turn! The price function works out the price, but it isn’t returning the answer. And down below, the total box is waiting for it. What will you write in the gap? Write it and run.')

// R1 — пропуск перед count * 50
C.s2.rounds[0].ask → L3("Funksiya narxni qaytarsin", 'Сделай так, чтобы функция отдала цену', 'Make the function return the price')
C.s2.rounds[0].goal → L3("Kerak: «Jami: 200»", 'Нужно: «Итого: 200»', 'Goal: “Total: 200”')
C.s2.rounds[0].right → L3("Zo'r! Funksiya ikki yuzni qaytardi, u total qutisiga tushdi.", 'Супер! Функция отдала двести, и они легли в total.', 'Awesome! The function returned two hundred, and it dropped into total.')
C.s2.rounds[0].hints[0] → L3("Pastda total qutisi javobni kutyapti. Qaysi so'z javobni funksiyadan qaytaradi?", 'Внизу ответ ждёт коробка total. Какое слово отдаёт ответ из функции?', 'Down below, the total box is waiting for the answer. Which word sends the answer back out of the function?')
C.s2.rounds[0].hints[1] → L3("return so'zi hisobning oldida turadi: oldin return, keyin nima qaytarilishi.", 'Слово return ставят перед расчётом: сначала return, потом то, что отдаём.', 'The word return goes before the calculation: first return, then what’s being returned.')
C.s2.rounds[0].hints[2] → L3("Namunaga qarang: bu boshqa funksiyaning qatori. O'zingiznikini xuddi shunday boshlang.", 'Посмотри на образец: это строка другой функции. Свою начни так же.', 'Look at the example: it’s a line from a different function. Start yours the same way.')
C.s2.rounds[0].example → L3('return n + 5;', 'return n + 5;', 'return n + 5;')
C.s2.rounds[0].msgs.log → L3("Narxni ko'rsatish emas, qaytarish kerak. Qarang: pastda total qutisi uni kutib turibdi.", 'Цену нужно не показать, а отдать. Смотри: внизу её ждёт коробка total.', 'The price needs to be returned, not shown. Look: the total box below is waiting for it.')
C.s2.rounds[0].msgs.noRet → L3("Oz qoldi! Narx hisoblandi, lekin funksiya ichida qolib ketdi: total qutisiga undefined keldi.", 'Почти! Цена посчиталась, но осталась внутри функции: в total пришло undefined.', 'Close! The price was worked out, but it stayed inside the function: undefined arrived in total.')
C.s2.rounds[0].msgs.other → L3("Chiqqan xabar «Kerak» kartochkasidagidan boshqacha. Bo'sh joyga faqat bitta so'z kerak.", 'Вышло не то, что на карточке «Нужно». В пропуск нужно одно слово.', 'What came out doesn’t match the Goal card. The gap needs just one word.')

// R2 — вся строка в новой функции double
C.s2.rounds[1].say → L3("Endi boshqa funksiya: double, inglizchada «ikki baravar» degani. U tangalarni ikki baravar ko'paytirib qaytarishi kerak. Ichidagi qatorni bu safar butunlay o'zingiz yozasiz.",
 'Теперь другая функция: double, по-английски «удвоить». Она должна удвоить монеты и отдать ответ. Строку внутри на этот раз пишешь целиком сам.',
 'Now a different function: double. It should double the coins and return the answer. This time you write the line inside all by yourself.')
C.s2.rounds[1].ask → L3("Funksiya nima qaytarishini yozing", 'Напиши, что отдаёт функция', 'Write what the function returns')
C.s2.rounds[1].goal → L3("Kerak: tangalar ikki baravar bo'lsin, «Tanga: 50»", 'Нужно: монет вдвое больше — «Монеты: 50»', 'Goal: twice the coins, “Coins: 50”')
C.s2.rounds[1].colIn → L3('double(…)', 'double(…)', 'double(…)')
C.s2.rounds[1].hints[0] → L3("Funksiya nimani qaytarishi kerak? Tangalar qaysi qutida turibdi?", 'Что функция должна отдать? В какой коробке лежат монеты?', 'What should the function return? Which box are the coins in?')
C.s2.rounds[1].hints[1] → L3("Qator shunday bo'ladi: return, keyin coins bilan hisob.", 'Строка такая: return, потом расчёт с coins.', 'The line goes: return, then a calculation with coins.')
C.s2.rounds[1].hints[2] → L3("Namunaga qarang: bu boshqa funksiya, u uch baravar qaytaradi. O'zingiznikini xuddi shunday yozing.", 'Посмотри на образец: другая функция, она отдаёт втрое больше. Свою напиши так же.', 'Look at the example: a different function that returns three times as much. Write yours the same way.')
C.s2.rounds[1].example → L3('return n * 3;', 'return n * 3;', 'return n * 3;')
C.s2.rounds[1].msgs.log → L3("Qarang: son konsolda ko'rindi, lekin c qutisiga undefined keldi. Javobni chaqirilgan joyga qaysi so'z qaytaradi?", 'Смотри: число показалось в консоли, а в коробку c пришло undefined. Какое слово отдаёт ответ туда, где вызов?', 'Look: the number showed up in the console, but undefined arrived in the c box. Which word sends the answer back to where the call is?')
C.s2.rounds[1].msgs.noRet → L3("Son hisoblandi-yu, yo'qolib ketdi: return bo'lmasa, funksiya hech narsa qaytarmaydi.", 'Число посчиталось и пропало: без return функция ничего не отдаёт.', 'The number was worked out and then vanished: without return, a function gives nothing back.')
C.s2.rounds[1].msgs.other → L3("Boshqa son chiqdi. «Kerak» kartochkasiga qarang.", 'Вышло другое число. Посмотри на «Нужно».', 'A different number came out. Check the Goal card.')   // = num методиста
C.s2.ok → L3("Juda zo'r! Funksiya o'zi hisoblayapti: yigirma beshni bersangiz, ellikni qaytaradi, yettini bersangiz, o'n to'rtni.",
 'Отлично! Функция считает сама: дай ей двадцать пять — отдаст пятьдесят, дай семь — отдаст четырнадцать.',
 'Brilliant! The function does the maths itself: give it twenty-five and it returns fifty, give it seven and it returns fourteen.')

// общие для обоих раундов
C.s2.msgs.empty → L3("Bo'sh joyga kod yozing.", 'Впиши код в пропуск.', 'Type some code into the gap.')
C.s2.msgs.cyr → CYR_JS (общий курса)
C.s2.msgs.letIn → L3("let funksiya ichida yangi quti ochadi. Bu quti funksiya bilan birga yo'qoladi, tashqariga esa hech narsa qaytmaydi.", 'let открывает новую коробку внутри функции. Она исчезнет вместе с функцией, а наружу ничего не вернётся.', 'let opens a new box inside the function. It disappears along with the function, and nothing comes back out.')
C.s2.msgs.kwTypo → L3("return so'zini harfma-harf tekshiring: uning hamma harflari kichik lotin harflari bo'ladi.", 'Проверь слово return буква за буквой: в нём только маленькие латинские буквы.', 'Check the word return letter by letter: it’s all small Latin letters.')
C.s2.msgs.retEmpty → L3("Hechqisi yo'q! return so'zidan keyin hech narsa yo'q, shuning uchun funksiya undefined qaytardi. U nimani qaytarishi kerak?", 'Ничего страшного! После return ничего нет, поэтому функция отдала undefined. Что она должна отдать?', 'No worries! There’s nothing after return, so the function returned undefined. What should it return?')
C.s2.msgs.name → L3("Funksiya ichida bunday quti yo'q. Tangalar parametrda turibdi: birinchi qatorga qarang.", 'Такой коробки внутри функции нет. Монеты лежат в параметре — посмотри на первую строку.', 'There’s no such box inside the function. The coins are in the parameter: look at line one.')
C.s2.msgs.syntax → L3("Konsolda qizil xabar chiqdi: JavaScript qatorni tushunmadi. return so'zini va undan keyingi hisobni tekshiring.", 'В консоли красное сообщение: JavaScript не понял строку. Проверь слово return и расчёт после него.', 'There’s a red message in the console: JavaScript didn’t understand the line. Check the word return and the calculation after it.')
C.s2.msgs.fixed → L3("Shoshilmang! Yigirma besh bilan to'g'ri chiqdi, lekin yetti bilan ham o'sha son chiqdi. Funksiya tayyor sonni emas, parametrdan hisoblangan javobni qaytarishi kerak.", 'Не спеши! С двадцатью пятью вышло верно, а с семью — снова то же число. Функция должна отдавать не готовое число, а ответ, посчитанный из параметра.', 'Not so fast! It worked with twenty-five, but with seven the same number came out again. The function should return an answer worked out from the parameter, not a ready-made number.')
C.s2.msgs.num → L3("Boshqa son chiqdi. «Kerak» kartochkasiga qarang.", 'Вышло другое число. Посмотри на «Нужно».', 'A different number came out. Check the Goal card.')
```

### S3 — «Что выведет консоль?»
```
C.s3.eyebrow → L3('Taxmin qiling', 'Угадай', 'Guess')
C.s3.ask → L3('Konsolda nima chiqadi?', 'Что появится в консоли?', 'What will the console show?')
C.s3.say → L3("Endi JavaScript o'rniga siz o'ylaysiz! Kodni qatorma-qator o'qing-da, konsolda nima chiqishini taxmin qiling. Birinchi kod topishmog'imni tekshiradi: funksiya ichida return yo'q, faqat console.log bor.",
 'Теперь думаешь ты вместо JavaScript! Прочитай код строка за строкой и угадай, что появится в консоли. Первый код проверяет мою загадку: в функции нет return, есть только console.log.',
 'Now you do the thinking instead of JavaScript! Read the code line by line and guess what the console will show. The first code tests my riddle: there’s no return in the function, only console.log.')
C.s3.right → [L3("To'ppa-to'g'ri!", 'В точку!', 'Spot on!'), L3('Xuddi shunday!', 'Точно!', 'Exactly!'), L3("To'g'ri!", 'Верно!', 'Right!')]
C.s3.riddle → L3("Mana, qayerda adashgan ekanman! Funksiya javobni chiqargan bo'lsa, uni qaytardi ham, deb o'ylagandim. Lekin console.log sonni faqat bizga, konsolda ko'rsatadi. Dasturga javobni bitta so'z qaytaradi: return. return bo'lmasa, chaqirish undefined bo'lib qoladi. Topishmoqda ham shuning uchun undefined chiqqan edi.",
 'Вот где я ошибся! Я думал: раз функция вывела ответ, значит, и отдала его. Но console.log только показывает число нам, в консоли. Программе ответ отдаёт одно слово — return. Нет return — вызов превращается в undefined. Поэтому в загадке и вышло undefined.',
 'So that’s where I went wrong! I thought that if a function printed its answer, it had given it back too. But console.log only shows the number to us, in the console. Only one word gives the answer back to the program: return. With no return, the call turns into undefined. That’s why the riddle printed undefined.')

// R1 — разгадка (options из OUT: ['150','Jami: 150'] · ['150','Jami: undefined'] · ['Jami: 150'] · 'err')
C.s3.rounds[0].no.kodi → L3("Men ham shunday o'ylagandim! Lekin Hisob qatoriga qarang: total qutisiga undefined keldi. Ichkaridagi console.log bir yuz ellikni faqat ko'rsatdi.", 'Так думал и я! Но смотри на «Расчёт»: в total пришло undefined. console.log внутри функции только показал сто пятьдесят.', 'That’s what I thought too! But look at the Calculation: undefined arrived in total. The console.log inside only showed a hundred and fifty.')
C.s3.rounds[0].no.noInner → L3("Ichkaridagi console.log bir yuz ellikni baribir chiqaradi. total qutisida esa bu son bo'lmaydi: return yo'q.", 'console.log внутри функции всё равно выведет сто пятьдесят. А в total этого числа не будет: return нет.', 'The console.log inside will still print a hundred and fifty. But total won’t get that number: there’s no return.')
C.s3.rounds[0].no.err → L3("Qizil xabar chiqmaydi, hammasi to'g'ri yozilgan. Funksiya shunchaki hech narsa qaytarmaydi.", 'Красной ошибки нет, всё написано верно. Просто функция ничего не отдаёт.', 'There’s no red error; everything is written correctly. The function just doesn’t return anything.')
C.s3.rounds[0].why → L3("Ichkaridagi console.log bir yuz ellikni ko'rsatdi, lekin qaytarmadi: return yo'q. total qutisiga undefined keldi.", 'console.log внутри показал сто пятьдесят, но не отдал: return нет. В total пришло undefined.', 'The console.log inside showed a hundred and fifty but didn’t return it: there’s no return. undefined arrived in total.')
C.s3.rounds[0].twin.why → L3("O'nni ichkaridagi console.log ko'rsatdi. x qutisiga esa undefined keldi: return yo'q.", 'Десять показал console.log внутри. А в x пришло undefined: return нет.', 'The console.log inside showed ten. But undefined arrived in x: there’s no return.')

// R2 (options: ['150','Tayyor'] · ['undefined','Tayyor'] · 'err' · ['Tayyor'])
C.s3.rounds[1].no.shows → L3("return konsolga hech narsa chiqarmaydi. U bir yuz ellikni to'rtinchi qatorga qaytardi, lekin u yerda javobni hech kim olmadi: na quti bor, na console.log.", 'return ничего не печатает. Он отдал сто пятьдесят в четвёртую строку, но там ответ никто не взял: ни коробки, ни console.log.', 'return doesn’t print anything. It sent a hundred and fifty back to line four, but nobody took the answer there: no box, no console.log.')
C.s3.rounds[1].no.und → L3("undefined hech qayerda chiqmaydi: kodda chaqirishni ko'rsatadigan console.log yo'q.", 'undefined нигде не печатается: console.log с вызовом в коде нет.', 'undefined isn’t printed anywhere: there’s no console.log with the call in this code.')
C.s3.rounds[1].no.err → L3("Qizil xabar yo'q: funksiyani chaqirib, javobini olmasa ham bo'ladi. Javob shunchaki yo'qolib ketadi.", 'Ошибки нет: можно вызвать функцию и не взять ответ. Ответ просто пропадёт.', 'There’s no error: you can call a function and not take its answer. The answer just disappears.')
C.s3.rounds[1].why → L3("return bir yuz ellikni qaytardi, lekin javob hech qayerga tushmadi. Konsolda faqat «Tayyor» xabari bor.", 'return отдал сто пятьдесят, но ответ никуда не положили. В консоли — только «Готово».', 'return sent back a hundred and fifty, but the answer didn’t land anywhere. The console shows only Done.')
C.s3.rounds[1].twin.why → L3("double o'nni qaytardi, lekin javob hech qayerga tushmadi. Konsolda faqat «Finish» xabari bor.", 'double отдала десять, но ответ никуда не положили. В консоли — только «Финиш».', 'double returned ten, but the answer didn’t land anywhere. The console shows only Finish.')   // новое, правка D

// R3 (options: ['250'] · ['200'] · ['undefined'] · ['50','200','250'])
C.s3.rounds[2].no.last → L3("Har bir chaqirish o'z javobini qaytaradi: a qutisiga ellik, b qutisiga ikki yuz tushdi. Ikkinchisi birinchisini o'chirmaydi.", 'Каждый вызов отдаёт свой ответ: в a легло пятьдесят, в b — двести. Второй не стирает первый.', 'Each call returns its own answer: fifty dropped into a, two hundred into b. The second doesn’t wipe out the first.')
C.s3.rounds[2].no.und → L3("Yo'q, funksiyada return bor-ku, demak, javoblar keldi: a ham, b ham bo'sh emas.", 'Нет, в функции же есть return, значит, ответы пришли: a и b не пустые.', 'No, the function does have return, so the answers arrived: a and b aren’t empty.')
C.s3.rounds[2].no.shows → L3("return o'zi hech narsa chiqarmaydi. Konsolda faqat oxirgi qatordagi son bor: a va b qutilaridagi sonlar yig'indisi.", 'return сам ничего не печатает. В консоли только число из последней строки — сумма a и b.', 'return itself prints nothing. The console shows only the number from the last line: a plus b.')
C.s3.rounds[2].why → L3("a qutisida ellik, b qutisida ikki yuz, birga ikki yuz ellik. Konsolga faqat oxirgi qatordagi console.log chiqaradi.", 'В a пятьдесят, в b двести, вместе двести пятьдесят. Печатает только console.log в последней строке.', 'a holds fifty, b holds two hundred, together two hundred and fifty. Only the console.log on the last line prints.')
C.s3.rounds[2].twin.why → L3("x qutisida olti, y qutisida yigirma, birga yigirma olti. return o'zi hech narsa chiqarmaydi.", 'В x шесть, в y двадцать, вместе двадцать шесть. return сам ничего не печатает.', 'x holds six, y holds twenty, together twenty-six. return itself prints nothing.')   // новое, правка D

C.s3.hints[0] → L3("Funksiyada return so'zini qidiring. U bormi? Undan keyin nima turibdi?", 'Найди в функции слово return. Есть ли оно? Что стоит после него?', 'Look for the word return in the function. Is it there? What comes after it?')
C.s3.hints[1] → L3("console.log sonni konsolda ko'rsatadi. return sonni chaqirilgan qatorga qaytaradi, return bo'lmasa, u yerga undefined keladi. return o'zi hech narsa chiqarmaydi.", 'console.log показывает число в консоли. return отдаёт число в строку вызова, а без return туда приходит undefined. Сам return ничего не печатает.', 'console.log shows a number in the console. return sends a number back to the calling line; without return, undefined arrives there. return itself prints nothing.')
C.s3.hint3 → L3("Yonib turgan qatorlarga qarang: funksiya chaqirilgan qatorga nima qaytaradi va keyin konsolga kim chiqaradi?", 'Смотри на подсвеченные строки: что функция отдаёт в строку вызова и кто потом печатает?', 'Look at the highlighted lines: what does the function send back to the calling line, and who prints after that?')
C.s3.ok → L3("Qoyil! Endi bunday kodni o'qiy olasiz: console.log ko'rsatadi, return qaytaradi. return bo'lmasa, chaqirish undefined bo'ladi.",
 'Здорово! Теперь ты читаешь такой код: console.log показывает, return отдаёт. Нет return — вызов становится undefined.',
 'Nice! Now you can read code like this: console.log shows, return gives back. With no return, the call becomes undefined.')
```

### S4 — показ «Куда девать ответ»
```
C.s4.eyebrow → L3("Javob bilan nima qilamiz?", 'Куда девать ответ', 'What to do with the answer')
C.s4.ask → L3("Kuzatib turing: javob qayerga tushadi?", 'Следи: куда попадёт ответ?', 'Keep watching: where does the answer go?')
C.s4.askDone → L3("Chaqirish qayerda tursa, javob o'sha yerga tushadi", 'Где стоит вызов, туда и приходит ответ', 'Wherever the call is, that’s where the answer goes')
C.s4.say → L3("Funksiya javobni qaytardi. Xo'sh, endi u bilan nima qilsa bo'ladi? Faqat qutiga solish shartmi? Qani, ko'ramiz.",
 'Функция отдала ответ. А что с ним можно делать? Обязательно класть в коробку? Посмотрим.',
 'The function returned its answer. So what can we do with it? Do we have to put it in a box? Let’s see.')
C.s4.steps[0] → L3("Chaqirish hisobning o'rtasida ham tura oladi. JavaScript oldin funksiyaga borib, javobni oladi: yuz. Uni chaqirishning o'rniga qo'yadi, keyin oddiy matematika: uch yuzdan yuzni ayiramiz.",
 'Вызов может стоять и посреди расчёта. JavaScript сначала идёт в функцию и получает ответ — сто. Ставит его на место вызова, а дальше обычная математика: триста минус сто.',
 'A call can sit in the middle of a calculation too. JavaScript first goes into the function and gets the answer: a hundred. It puts that in place of the call, and then it’s ordinary maths: three hundred minus a hundred.')
C.s4.steps[1] → L3("Ikki yuz tanga qoldi. Narxni funksiya hisobladi, tangani esa dastur sarfladi.",
 'Осталось двести монет. Цену посчитала функция, а тратит программа.',
 'Two hundred coins left. The function worked out the price, and the program spent the coins.')
C.s4.steps[2] → L3("Shartning ichida ham shunday! Chaqirish bir yuz ellikka aylandi. Bir yuz ellik bir yuz yigirmadan katta, demak, shart true bo'ldi.",
 'И в условии тоже! Вызов превратился в сто пятьдесят. Сто пятьдесят больше ста двадцати — значит, условие true.',
 'Inside a condition too! The call turned into a hundred and fifty. A hundred and fifty is greater than a hundred and twenty, so the condition is true.')
C.s4.steps[3] → L3("Demak, funksiyaning javobini qutiga solsa ham, hisoblasa ham, shartda solishtirsa ham bo'ladi. Chaqirish qayerda turmasin, JavaScript oldin javobni oladi.",
 'Итак, ответ функции можно положить в коробку, посчитать с ним или сравнить в условии. Где бы ни стоял вызов, JavaScript сначала получает ответ.',
 'So you can put a function’s answer in a box, calculate with it, or compare it in a condition. Wherever the call is, JavaScript gets the answer first.')
C.s4.help[0] → L3("Hisob qatoriga qarang: chaqirish qaysi qadamda songa aylanadi?", 'Смотри на «Расчёт»: на каком шаге вызов превращается в число?', 'Look at the Calculation: on which step does the call turn into a number?')
C.s4.help[1] → L3("return bor funksiyaning chaqirishini son kerak bo'lgan har qanday joyga qo'ysa bo'ladi: qutiga, hisobga, shartga. JavaScript oldin javobni oladi, keyin hisobni davom ettiradi.", 'Вызов функции с return можно ставить везде, где нужно значение: в коробку, в расчёт, в условие. JavaScript сначала получает ответ, потом считает дальше.', 'You can put a call to a function with return anywhere a value is needed: in a box, in a calculation, in a condition. JavaScript gets the answer first, then carries on.')
C.s4.help[2] → L3("Hayotda ham shunday: kassa xaridingizni hisoblab, chek beradi. Chekdagi son endi sizda: uni cho'ntagingizdagi puldan ayirasiz yoki pulim yetadimi, deb solishtirasiz.", 'В жизни так же: касса считает покупку и даёт чек. Число на чеке теперь у тебя: можно вычесть его из денег в кармане или сравнить — хватит ли.', 'Same in life: the till adds up your shopping and gives you a receipt. The number on it is now yours: you can take it away from the money in your pocket or check whether you have enough.')
```

### S5 — «Хватит ли монет?»
```
C.s5.eyebrow → L3("Tanga yetadimi?", 'Хватит ли монет?', 'Enough coins?')
C.s5.ph → L3('kod', 'код', 'code')
C.s5.say → L3("Endi do'konni sizga topshiraman! Oldin dastur xaridorning tangasi yetadimi, deb tekshirsin. Narxni esa har safar price funksiyasidan so'raymiz.",
 'Теперь лавку доверяю тебе! Сначала пусть программа проверит, хватит ли монет у покупателя. А цену каждый раз спрашиваем у функции price.',
 'Now I’m handing the shop over to you! First the program should check whether the buyer has enough coins. And every time, we ask the price function for the price.')

// R1 — пропуск в if (¤ > coins)
C.s5.rounds[0].ask → L3("Shart narxni funksiyadan so'rasin", 'Пусть условие спросит цену у функции', 'Make the condition ask the function for the price')
C.s5.rounds[0].goal → L3("Xarid: 5 ta eliksir. Kerak: «Tanga yetmaydi»", 'Покупка: 5 зелий. Нужно: «Монет не хватает»', 'Purchase: 5 potions. Goal: “Not enough coins”')
C.s5.rounds[0].right → L3("Barakalla! Shart funksiyadan so'radi va ikki yuz tanga beshta eliksirga yetmasligini bildi.", 'Ура! Условие спросило функцию и узнало, что двухсот монет на пять зелий не хватит.', 'Hooray! The condition asked the function and found out that two hundred coins won’t pay for five potions.')
C.s5.rounds[0].hints[0] → L3("Beshta eliksirning narxini kim biladi? Uni to'g'ridan-to'g'ri shartning ichida so'rang.", 'Кто знает цену пяти зелий? Спроси его прямо в условии.', 'Who knows the price of five potions? Ask it right inside the condition.')
C.s5.rounds[0].hints[1] → L3("Chaqirish: funksiya nomi, qavs ichida eliksirlar soni. JavaScript uning javobini coins bilan solishtiradi.", 'Вызов — имя функции и в скобках число зелий. Его ответ JavaScript сравнит с coins.', 'A call is the function’s name with the number of potions in brackets. JavaScript compares its answer with coins.')
C.s5.rounds[0].hints[2] → L3("Namunaga qarang: bu boshqa funksiyaning chaqirishi. O'zingiznikini xuddi shunday yozing.", 'Посмотри на образец: это вызов другой функции. Свой напиши так же.', 'Look at the example: it’s a call to a different function. Write yours the same way.')
C.s5.rounds[0].example → L3('speed(4)', 'speed(4)', 'speed(4)')
C.s5.rounds[0].msgs.noArg → L3("Qavslar bo'sh: funksiya nechta eliksir ekanini bilmaydi.", 'Скобки пустые: функция не знает, сколько зелий.', 'The brackets are empty: the function doesn’t know how many potions.')
C.s5.rounds[0].msgs.count → L3("Funksiya boshqa son bilan chaqirildi. «Kerak» kartochkasiga qarang: nechta eliksir?", 'Функцию вызвали не с тем числом зелий. Посмотри на «Нужно»: сколько зелий?', 'The function was called with a different number. Check the Goal card: how many potions?')

// R2 — пропуск после coins =
C.s5.rounds[1].say → L3("Endi xaridor to'rtta eliksir oldi. Narxini tangalardan ayirish kerak.", 'Теперь покупатель взял четыре зелья. Их цену нужно вычесть из монет.', 'Now the buyer has taken four potions. Their price needs to come off the coins.')
C.s5.rounds[1].ask → L3("Xarid narxini tangalardan ayiring", 'Вычти цену покупки из монет', 'Take the price of the purchase off the coins')
C.s5.rounds[1].goal → L3("Xarid: 4 ta eliksir. Kerak: «Qoldi: 100»", 'Покупка: 4 зелья. Нужно: «Осталось: 100»', 'Purchase: 4 potions. Goal: “Left: 100”')
C.s5.rounds[1].hints[0] → L3("To'rtta eliksir qancha turadi? Buni funksiya aytsin. Keyin tangalar bilan nima qilish kerak?", 'Сколько стоят четыре зелья? Пусть ответит функция. А что потом сделать с монетами?', 'How much do four potions cost? Let the function answer. And then what do you do with the coins?')
C.s5.rounds[1].hints[1] → L3("coins qutisidan funksiyaning javobini ayiring: coins, ayirish belgisi, chaqirish.", 'Из коробки coins вычти ответ функции: coins, минус, вызов.', 'Subtract the function’s answer from the coins box: coins, minus, the call.')
C.s5.rounds[1].hints[2] → L3("Namunaga qarang: boshqa qutidan boshqa funksiyaning javobi ayrilgan. O'zingiznikini xuddi shunday yozing.", 'Посмотри на образец: из другой коробки вычтен ответ другой функции. Свой напиши так же.', 'Look at the example: a different function’s answer is taken from a different box. Write yours the same way.')
C.s5.rounds[1].example → L3('gems - cost(3)', 'gems - cost(3)', 'gems - cost(3)')
C.s5.rounds[1].msgs.noArg → L3("Qavslar bo'sh: funksiya nechta eliksir ekanini bilmaydi.", 'Скобки пустые: функция не знает, сколько зелий.', 'The brackets are empty: the function doesn’t know how many potions.')
C.s5.ok → L3("Ajoyib! Funksiya narxni hisobladi, dastur uni tangalardan ayirdi. Har kim o'z ishini qildi.",
 'Отлично! Функция посчитала цену, программа вычла её из монет. Каждый делает своё дело.',
 'Great! The function worked out the price, and the program took it off the coins. Each one did its own job.')

// общие для обоих раундов
C.s5.msgs.empty → L3("Bo'sh joyga kod yozing.", 'Впиши код в пропуск.', 'Type some code into the gap.')
C.s5.msgs.cyr → CYR_JS
C.s5.msgs.whole → L3("if qatori kodda allaqachon turibdi. Faqat bo'sh joydagini yozing.", 'Строка с if уже есть в коде. Впиши только то, что в пропуске.', 'The if line is already in the code. Write only what goes in the gap.')
C.s5.msgs.dupCmp → L3("Katta belgisi ham, coins ham kodda allaqachon bor. Faqat ularning chap tomonidagini yozing.", 'Знак «больше» и coins уже есть в коде. Впиши только то, что слева от них.', 'The greater-than sign and coins are already in the code. Write only what goes to their left.')
C.s5.msgs.decl → L3("function so'zi yangi funksiya yaratadi, lekin price tepada allaqachon bor. Bu yerda uni faqat chaqirish kerak.", 'Слово function создаёт новую функцию, а price уже есть наверху. Здесь её нужно только вызвать.', 'The word function creates a new function, but price is already at the top. Here you only need to call it.')
C.s5.msgs.retOut → L3("return faqat funksiya ichida yoziladi. Bu yerda esa funksiyani chaqirish kerak.", 'return пишут только внутри функции. А здесь функцию нужно вызвать.', 'return is written only inside a function. Here you need to call the function.')
C.s5.msgs.log → L3("Shartga funksiyaning javobi kerak. console.log hech narsa qaytarmaydi.", 'Условию нужен ответ функции. console.log ничего не отдаёт.', 'The condition needs the function’s answer. console.log doesn’t give anything back.')
C.s5.msgs.noParens → L3("Qarang: qavssiz funksiya chaqirilmaydi, demak, javob ham yo'q.", 'Смотри: без скобок функцию не вызвали, и ответа нет.', 'Look: without brackets the function isn’t called, so there’s no answer.')
C.s5.msgs.noCall → L3("Hisobni o'zingiz qildingizmi? Eliksir narxi o'zgarsa-chi? Hisobni funksiyaga topshiring: uni eliksirlar soni bilan chaqiring.", 'Считаешь в уме? А если цена зелья изменится? Пусть считает функция: вызови её с числом зелий.', 'Doing the maths yourself? What if the potion price changes? Let the function do it: call it with the number of potions.')
C.s5.msgs.name → L3("Bunday nomli funksiya yo'q. Birinchi qatorga qarang: nom katta-kichik harflarigacha bir xil bo'lsin.", 'Функции с таким именем нет. Посмотри на первую строку: имя должно совпасть вплоть до больших и маленьких букв.', 'There’s no function with that name. Look at line one: the name must match, capital and small letters too.')
C.s5.msgs.syntax → L3("Konsolda qizil xabar chiqdi: JavaScript yozganingizni tushunmadi. Chaqirish shakli: nom va qavs ichida son.", 'В консоли красное сообщение: JavaScript не понял написанное. Форма вызова: имя и число в скобках.', 'There’s a red message in the console: JavaScript didn’t understand what you wrote. A call looks like this: a name and a number in brackets.')
C.s5.msgs.noMinus → L3("Shunday chiqdiki, eliksirlar qancha tursa, xuddi shuncha tanga qoldi. Narxni tangalardan ayirish kerak.", 'Вышло, что осталось ровно столько, сколько стоят зелья. Цену нужно вычесть из монет.', 'It came out that you have exactly as many coins left as the potions cost. The price needs to come off the coins.')
C.s5.msgs.flip → L3("Unday emas: narxdan tangani emas, tangadan narxni ayiramiz.", 'Наоборот: из монет вычитают цену, а не из цены монеты.', 'Other way round: we take the price off the coins, not the coins off the price.')
C.s5.msgs.fixedCoins → L3("Tangalar son bilan yozilgan. Tanga ko'proq bo'lsa, javob mos kelmay qoladi. Tangalarni coins qutisidan oling.", 'Монеты записаны числом. Если монет будет больше, ответ перестанет сходиться. Возьми их из коробки coins.', 'The coins are written as a number. If there were more coins, the answer would stop matching. Take them from the coins box.')
C.s5.msgs.other → L3("Chiqqan xabar «Kerak» kartochkasidagidan boshqacha. Bo'sh joyga faqat chaqirishni yozing.", 'Вышло не то, что на карточке «Нужно». Впиши в пропуск только вызов.', 'What came out doesn’t match the Goal card. Write only the call in the gap.')
C.s5.msgs.num → L3("Boshqa son chiqdi. «Kerak» kartochkasiga qarang.", 'Вышло другое число. Посмотри на «Нужно».', 'A different number came out. Check the Goal card.')
```

### S6 — показ «После return — выход»
```
C.s6.eyebrow → L3("Funksiyadan chiqish", 'Выход из функции', 'Leaving the function')
C.s6.ask → L3("Kuzatib turing: «Rahmat!» chiqadimi?", 'Следи: появится ли «Спасибо!»?', 'Keep watching: will “Thank you!” come out?')
C.s6.askDone → L3("return qatoridan keyingi qatorlar bajarilmaydi", 'Строки после return не выполняются', 'Lines after return don’t run')
C.s6.say → L3("Funksiyamiz xaridorga rahmat ham aytsin, dedim. «Rahmat!» qatorini qo'shdim, faqat uni return qatorining ostiga qo'ydim. Qani, nima bo'larkin?",
 'Я решил: пусть функция ещё и говорит покупателю «спасибо». Добавил строку «Спасибо!», только поставил её под return. Посмотрим, что будет?',
 'I decided the function should thank the buyer too. I added a Thank you! line, but I put it under return. Let’s see what happens.')
C.s6.steps[0] → L3("return faqat javob qaytarmaydi. Unga yetgan zahoti JavaScript funksiyadan chiqib ketadi. Qarang: uchinchi qator kulrang. Unga navbat kelmadi.",
 'return не только отдаёт ответ. Как только JavaScript до него доходит, он выходит из функции. Смотри: третья строка серая. До неё очередь так и не дошла.',
 'return doesn’t just send back an answer. As soon as JavaScript reaches it, it leaves the function. Look: line three is grey. It never got its turn.')
C.s6.steps[1] → L3("Narx keldi, «Rahmat!» esa chiqmadi.", 'Цена пришла, а «Спасибо!» — нет.', 'The price arrived, but Thank you! didn’t come out.')
C.s6.steps[2] → L3("Endi «Rahmat!» qatorini return qatorining tepasiga qo'ydim va u chiqdi. Funksiya xabarni ham ko'rsatdi, narxni ham qaytardi. Ko'rsatish bilan qaytarish ikki xil ish.",
 'Теперь я поставил «Спасибо!» выше return — и оно вышло. Функция и показала сообщение, и отдала цену. Показать и отдать — разные дела.',
 'Now I put Thank you! above return, and it came out. The function both showed the message and returned the price. Showing and returning are two different jobs.')
C.s6.steps[3] → L3("Demak, funksiya bajarishi kerak bo'lgan hamma narsa return qatoridan oldin yoziladi. return funksiyaning oxirgi ishi bo'ladi.",
 'Итак, всё, что функция должна сделать, пишут до return. return — последнее, что она делает.',
 'So everything the function needs to do is written before return. return is the last thing it does.')
C.s6.help[0] → L3("return qatoridan keyingi qatorga qarang: u kulrang va chizib tashlangan.", 'Смотри на строку после return: она серая и зачёркнута.', 'Look at the line after return: it’s grey and crossed out.')
C.s6.help[1] → L3("JavaScript return so'ziga yetganda javobni qaytaradi va darrov funksiyadan chiqadi. Funksiya ichida return qatoridan keyingi qatorlar bajarilmaydi.", 'Дойдя до return, JavaScript отдаёт ответ и сразу выходит из функции. Строки ниже return внутри функции не выполняются.', 'When JavaScript reaches return, it sends back the answer and leaves the function straight away. Lines below return inside the function don’t run.')
C.s6.help[2] → L3("Hayotda ham shunday: hakam final hushtagini chaldi, o'yin tugadi. Hushtakdan keyin urilgan gol hisobga o'tmaydi.", 'В жизни так же: судья дал финальный свисток — матч окончен. Гол после свистка не засчитают.', 'Same in life: the referee blows the final whistle and the match is over. A goal after the whistle doesn’t count.')
```

### S7 — «Найди и почини»
```
C.s7.eyebrow → L3("Do'konni tuzating", 'Почини лавку', 'Fix the shop')
C.s7.ask → L3("Buzuq qatorni bosing, keyin tuzatishni tanlang", 'Нажми сломанную строку, потом выбери исправление', 'Tap the broken line, then pick the fix')
C.s7.askFix → L3("To'g'ri tuzatishni tanlang", 'Выбери верное исправление', 'Pick the right fix')
C.s7.say → L3("Voy, do'konim uch joyda buzilib qolibdi! Har bir kodda boshqa qator buzilgan. Buzuq qatorni toping-da, tuzating.",
 'Ой, моя лавка сломалась в трёх местах! В каждом коде сломана другая строка. Найди сломанную строку и почини.',
 'Oops, my shop has broken in three places! A different line is broken in each code. Find the broken line and fix it.')

// R1 — строка 2, console.log вместо return
C.s7.rounds[0].goal → L3("Kerak: konsolda faqat «Jami: 150»", 'Нужно: в консоли только «Итого: 150»', 'Goal: only “Total: 150” in the console')
C.s7.r1say → L3("Funksiya narxni hisobladi-ku, lekin total qutisiga undefined keldi. Buzuq qatorni toping.", 'Функция ведь посчитала цену, а в total пришло undefined. Найди сломанную строку.', 'The function did work out the price, but undefined arrived in total. Find the broken line.')
C.s7.rounds[0].why → L3("console.log sonni faqat ko'rsatardi. Javobni return qaytaradi. Endi total qutisida bir yuz ellik bor.", 'console.log только показывал число. Отдаёт ответ return. Теперь в total сто пятьдесят.', 'console.log was only showing the number. return is what gives the answer back. Now total holds a hundred and fifty.')
C.s7.rounds[0].fixNo.inLog → L3("Konsol qizarib ketdi: return console.log qavslarining ichida tura olmaydi. U qatorning boshida, alohida turadi.", 'Консоль покраснела: return не может стоять в скобках console.log. Он стоит в начале строки, сам по себе.', 'The console turned red: return can’t sit inside the brackets of console.log. It goes at the start of the line, on its own.')
C.s7.rounds[0].fixNo.letIn → L3("let funksiya ichida yangi quti ochdi. U funksiya bilan birga yo'qoldi, tashqarida esa hali ham undefined.", 'let открыл новую коробку внутри функции. Она исчезла вместе с функцией, а снаружи по-прежнему undefined.', 'let opened a new box inside the function. It vanished along with the function, and outside it’s still undefined.')
C.s7.rounds[0].callOk → L3("Bu chaqirish joyida: uch soni turibdi. Muammo funksiya nima qaytarishida.", 'Вызов в порядке: число три на месте. Беда в том, что функция отдаёт.', 'The call is fine: the three is there. The trouble is what the function returns.')
C.s7.rounds[0].logOk → L3("Bu qator total qutisida nima bo'lsa, shuni halol chiqaradi. U yerda nimaga undefined?", 'Эта строка честно выводит то, что лежит в total. Почему там undefined?', 'This line honestly prints whatever is in total. Why is it undefined?')
C.s7.rounds[0].wrong → L3("Bu qator joyida. Funksiyaning ichiga qarang.", 'Эта строка в порядке. Посмотри внутрь функции.', 'This line is fine. Look inside the function.')     // строки 1, 3
C.s7.rounds[0].hint1 → L3("total qutisida nimaga undefined? Unga kim javob qaytarishi kerak edi?", 'Почему в total undefined? Кто должен был туда что-то отдать?', 'Why is total undefined? Who was supposed to send something back to it?')
C.s7.rounds[0].hint2 → L3("Funksiyaning ichiga qarang: u sonni ko'rsatyaptimi yoki qaytaryaptimi?", 'Посмотри внутрь функции: она показывает число или отдаёт?', 'Look inside the function: is it showing the number or returning it?')

// R2 — строка 3 после return
C.s7.rounds[1].goal → L3("Kerak: oldin «Savatga qo'shildi», keyin «Jami: 100»", 'Нужно: «Добавлено в корзину», потом «Итого: 100»', 'Goal: “Added to cart”, then “Total: 100”')
C.s7.r2say → L3("Narx bor, lekin «Savatga qo'shildi» xabari yo'q. Qizil xabar ham yo'q. Buzuq joy qayerda?", 'Цена есть, а сообщения «Добавлено в корзину» нет. И красной ошибки нет. Где поломка?', 'The price is there, but the Added to cart message isn’t. And there’s no red error. Where’s the problem?')
C.s7.rounds[1].moveLabel → L3("return qatoridan tepaga ko'chirish", 'Перенести выше return', 'Move it above return')     // правка F
C.s7.rounds[1].why → L3("return qatoriga yetgach, JavaScript funksiyadan chiqadi. Funksiya bajarishi kerak bo'lgan hamma narsa return qatorining tepasida yoziladi.", 'После return JavaScript выходит из функции. Всё, что функция должна сделать, пишут выше return.', 'After return, JavaScript leaves the function. Everything the function needs to do is written above return.')
C.s7.rounds[1].fixNo.twoRet → L3("Ikkinchi return ham bajarilmaydi: JavaScript birinchisidayoq funksiyadan chiqib ketdi.", 'Второй return тоже не выполнится: JavaScript вышел из функции на первом.', 'The second return won’t run either: JavaScript already left the function at the first one.')
C.s7.rounds[1].fixNo.same → L3("Qator yana return qatoridan keyin qoldi, shuning uchun yana bajarilmadi.", 'Строка осталась после return и снова не выполнилась.', 'The line stayed after return, so it didn’t run again.')
C.s7.rounds[1].retOk → L3("return narxni to'g'ri qaytaryapti: «Jami» xabari chiqdi. Undan keyin nima turganiga qarang.", 'return отдаёт цену верно: «Итого» вышло. Посмотри, что стоит после него.', 'return is returning the price correctly: Total came out. Look at what comes after it.')
C.s7.rounds[1].callOk → L3("Bu chaqirish joyida: narx keldi-ku. Funksiyaning ichiga qarang.", 'Вызов в порядке: цена ведь пришла. Посмотри внутрь функции.', 'The call is fine: the price did arrive. Look inside the function.')     // строка 5
C.s7.rounds[1].wrong → L3("Bu qator joyida. Qaysi xabar chiqmadi? U kodning qayerida turibdi?", 'Эта строка в порядке. Какое сообщение не вышло? Где оно стоит в коде?', 'This line is fine. Which message didn’t come out? Where is it in the code?')     // строки 1, 4, 6
C.s7.rounds[1].hint1 → L3("Qaysi xabar yetishmayapti? U kodning qayerida turibdi?", 'Какого сообщения не хватает? Где оно стоит в коде?', 'Which message is missing? Where is it in the code?')
C.s7.rounds[1].hint2 → L3("Bu qatorning tepasida nima turibdi? JavaScript return so'ziga yetganda nima qiladi?", 'Посмотри, что стоит выше этой строки. Что делает JavaScript, дойдя до return?', 'Look at what’s above this line. What does JavaScript do when it reaches return?')

// R3 — строка 5, return снаружи
C.s7.r3say → L3("Konsol qizarib ketdi, hatto «Do'kon» xabari ham chiqmadi. Qizil xabarni o'qing-chi.", 'Консоль покраснела, и даже «Лавка» не вышла. Прочитай красное сообщение.', 'The console turned red, and not even Shop came out. Read the red message.')
C.s7.rounds[2].why → L3("return faqat funksiya ichida yoziladi. Javobni olish uchun funksiyani shunchaki chaqirish yetadi: chaqirish o'zi javobga aylanadi.", 'return пишут только внутри функции. Чтобы взять ответ, функцию просто вызывают: вызов сам превратится в ответ.', 'return is written only inside a function. To get the answer, you just call the function: the call turns into the answer by itself.')
C.s7.rounds[2].fixNo.illegal → L3("Konsol yana qizardi: return faqat funksiya ichida yashaydi. Tashqarida JavaScript uni tushunmaydi.", 'Консоль снова покраснела: return живёт только внутри функции. Снаружи JavaScript его не понимает.', 'The console turned red again: return lives only inside a function. Outside, JavaScript doesn’t understand it.')
C.s7.rounds[2].fixNo.log → L3("console.log sonni ko'rsatdi, lekin hech narsa qaytarmadi: total qutisida undefined.", 'console.log показал число, но ничего не отдал: в total — undefined.', 'console.log showed the number but gave nothing back: total is undefined.')
C.s7.rounds[2].retOk3 → L3("Bu yerda return o'z joyida: funksiyaning ichida turibdi.", 'Здесь return на месте — внутри функции.', 'Here return is where it belongs: inside the function.')
C.s7.below → дословно C.s7.below Урока 11 (для строк 4 и 6 в R3)
C.s7.rounds[2].wrong → L3("Bu qator joyida. Qizil xabar qaysi qatorni ko'rsatyapti?", 'Эта строка в порядке. Какую строку называет красное сообщение?', 'This line is fine. Which line does the red message point to?')     // строки 1, 3
C.s7.rounds[2].hint1 → L3("Qizil xabar qaysi qatorni ko'rsatyapti?", 'Какую строку называет красное сообщение?', 'Which line does the red message point to?')
C.s7.rounds[2].hint2 → L3("return qayerda yoziladi: funksiya ichidami yoki tashqaridami?", 'Где можно писать return — внутри функции или снаружи?', 'Where does return go: inside the function or outside?')

C.s7.hint3Line, C.s7.hint3 → как в Уроке 11 («Yonib turgan qatorni bosing.» / «Yonib turgan tuzatishni tanlang.»)
C.s7.right → [L3("Ana, o'sha qator!", 'Вот она!', 'There it is!'), L3('Topdingiz!', 'Нашлась!', 'Found it!'), L3("Xuddi o'sha!", 'Она самая!', 'That’s the one!')]
C.s7.ok → L3("Mana, tuzaldi! Uchala kod ham ishladi: console.log o'rniga return keldi, «Savatga qo'shildi» return qatorining tepasiga chiqdi, tashqaridagi return esa olib tashlandi.",
 'Вот, исправлено! Все три кода работают: вместо console.log встал return, «Добавлено в корзину» поднялось выше return, а return снаружи убран.',
 'There, fixed! All three codes work: return replaced console.log, Added to cart moved above return, and the return outside was removed.')
```

### S8 — «Своя функция-калькулятор»
```
C.s8.eyebrow → L3("O'z do'koningiz", 'Своя лавка', 'Your own shop')
C.s8.ask → L3("Narxni hisoblaydigan funksiya yozing va ishga tushiring", 'Напиши функцию, которая считает цену, и запусти', 'Write a function that works out the price, then run')
C.s8.ph1 → L3('kod', 'код', 'code')
C.s8.ph2 → L3('chaqirish', 'вызов', 'call')
C.s8.say → L3("Endi do'kon sizning qo'lingizda! Tepada mahsulotni tanlang va bitta donasining narxini o'ylab toping. Funksiya xarid narxini hisoblab qaytarsin, dastur esa javobni total qutisiga solsin. Namuna yo'q, do'kon sizniki!",
 'Теперь лавка твоя! Выбери товар сверху и придумай цену одной штуки. Пусть функция считает цену покупки и отдаёт её, а программа кладёт ответ в total. Образца нет, лавка твоя!',
 'Now the shop is in your hands! Pick an item at the top and think up the price of one. The function should work out the price of a purchase and return it, and the program puts the answer in total. No example this time: the shop is yours!')
C.s8.checklist[0] → L3("Funksiyada return bor, javob count parametridan hisoblanadi", 'В функции есть return, ответ считается из count', 'The function has return, and the answer is worked out from count')
C.s8.checklist[1] → L3("Pastda funksiya son bilan chaqirilgan, javob total qutisida", 'Внизу функция вызвана с числом, ответ лежит в total', 'Below, the function is called with a number, and the answer is in total')
C.s8.checklist[2] → L3("Konsolda «Jami: …» va son: undefined ham, qizil xabar ham yo'q", 'В консоли «Итого: …» с числом, без undefined и красной ошибки', 'The console shows “Total: …” with a number, no undefined and no red error')
C.s8.msgs.empty1 → L3("Funksiya ichidagi bo'sh joyga kod yozing.", 'Впиши код в пропуск внутри функции.', 'Type some code into the gap inside the function.')
C.s8.msgs.empty2 → L3("Pastdagi bo'sh joyga funksiyani chaqiradigan kod yozing.", 'Впиши в нижний пропуск вызов функции.', 'Type the function call into the gap below.')
C.s8.msgs.cyr → CYR_JS
C.s8.msgs.logNoRet → L3("Funksiya sonni ko'rsatdi, lekin qaytarmadi: total qutisida undefined. Javobni return qaytaradi.", 'Функция показала число, но не отдала: в total — undefined. Отдаёт ответ return.', 'The function showed the number but didn’t return it: total is undefined. return is what gives the answer back.')
C.s8.msgs.noRet → L3("Funksiya ichida return yo'q, shuning uchun u hech narsa qaytarmaydi.", 'В функции нет return, поэтому она ничего не отдаёт.', 'There’s no return in the function, so it gives nothing back.')
C.s8.msgs.retEmpty → L3("return so'zidan keyin hech narsa yo'q: funksiya undefined qaytardi. U nimani qaytarishi kerak?", 'После return ничего нет — функция отдала undefined. Что она должна отдать?', 'There’s nothing after return, so the function returned undefined. What should it return?')
C.s8.msgs.retOut → L3("return faqat funksiya ichida yoziladi. Pastda funksiyani shunchaki chaqiring.", 'return пишут только внутри функции. Внизу функцию просто вызови.', 'return is written only inside a function. Below, just call the function.')
C.s8.msgs.decl → L3("Pastda function so'zi kerak emas: funksiya tepada yaratilgan, bu yerda uni faqat chaqirasiz.", 'Внизу слово function не нужно: функция создана наверху, здесь её только вызывают.', 'You don’t need the word function below: the function was created at the top, and here you only call it.')
C.s8.msgs.noParens → L3("Qarang: qavssiz funksiya chaqirilmaydi, demak, javob ham kelmaydi.", 'Смотри: без скобок функцию не вызвали, и ответ не пришёл.', 'Look: without brackets the function isn’t called, so no answer arrives.')
C.s8.msgs.noArg → L3("Qavslar bo'sh: funksiyaga hisoblaydigan narsa yo'q.", 'Скобки пустые: функции нечего считать.', 'The brackets are empty: the function has nothing to work with.')
C.s8.msgs.noCall → L3("Javobni funksiya qaytarsin: uni son bilan chaqiring.", 'Пусть ответ даст функция: вызови её с числом.', 'Let the function give the answer: call it with a number.')
C.s8.msgs.fnName → L3("Bunday nomli funksiya yo'q. Funksiyaning nomi birinchi qatordagidek bo'ladi.", 'Функции с таким именем нет. Функцию зовут так, как в первой строке.', 'There’s no function with that name. The function is called what it says on line one.')
C.s8.msgs.paramName → L3("return qatorida funksiyada yo'q nom turibdi. Parametrning nomi birinchi qatorda yozilgan.", 'В return стоит имя, которого в функции нет. Параметр называется так, как в первой строке.', 'The return line has a name the function doesn’t have. The parameter’s name is on line one.')
C.s8.msgs.syntax → L3("Konsolda qizil xabar chiqdi: JavaScript kodni tushunmadi. Ichida return va hisob, pastda nom va qavs ichida son bo'ladi.", 'В консоли красное сообщение: JavaScript не понял код. Внутри — return и расчёт, внизу — имя и число в скобках.', 'There’s a red message in the console: JavaScript didn’t understand the code. Inside goes return and a calculation; below goes a name with a number in brackets.')
C.s8.msgs.und → L3("total qutisiga son kelmadi. return nimani qaytarayotganini tekshiring.", 'В total пришло не число. Проверь, что отдаёт return.', 'A number didn’t arrive in total. Check what return is giving back.')
C.s8.msgs.fixed → L3("Shoshilmang! Funksiya har qanday sonda bir xil javob qaytaryapti. Javob count parametridan hisoblansin.", 'Не спеши! Функция отдаёт одно и то же при любом числе. Пусть ответ считается из count.', 'Not so fast! The function returns the same answer for any number. The answer should be worked out from count.')
C.s8.hints[0] → L3("Bitta donasi qancha turadi? Funksiya donalar sonini shu narxga ko'paytirib qaytarsin.", 'Сколько стоит одна штука? Пусть функция умножит число штук на цену и отдаст ответ.', 'How much does one cost? The function should multiply the number of items by that price and return it.')
C.s8.hints[1] → L3("Ichida return va count bilan hisob bo'ladi. Pastda funksiya donalar soni bilan chaqiriladi.", 'Внутри — return и расчёт с count. Внизу — вызов с числом штук.', 'Inside goes return and a calculation with count. Below, the function is called with the number of items.')
C.s8.hints[2] → L3("Namunaga qarang: cakes funksiyasi tortlar narxini qaytaradi. O'zingiznikini o'z mahsulotingiz bilan xuddi shunday yozing.", 'Посмотри на образец: функция cakes отдаёт цену тортов. Свою напиши так же, для своего товара.', 'Look at the example: the cakes function returns the price of cakes. Write yours the same way, for your item.')
C.s8.example → L3('function cakes(n) { return n * 5; }   ·   let x = cakes(4);', 'function cakes(n) { return n * 5; }   ·   let x = cakes(4);', 'function cakes(n) { return n * 5; }   ·   let x = cakes(4);')
C.s8.ok → L3("Hammasi joy-joyida! Funksiyangiz narxni hisoblab, dasturga qaytaryapti.", 'Всё на месте! Твоя функция считает цену и отдаёт её программе.', 'Everything’s in place! Your function works out the price and returns it to the program.')
```

### E2 — итог
```
C.e2.eyebrow → L3('Xulosa', 'Итог', 'Summary')
C.e2.ask → L3("return: funksiya javob qaytaradi", 'return: функция отдаёт ответ', 'return: a function gives back an answer')
C.e2.roles.return → L3("return javobni chaqirilgan joyga qaytaradi", 'return отдаёт ответ туда, где функцию вызвали', 'return sends the answer back to where the function was called')
C.e2.roles.use → L3("Chaqirish javobga aylanadi: qutida, hisobda, shartda", 'Вызов превращается в ответ: в коробке, в расчёте, в условии', 'The call turns into the answer: in a box, a calculation, a condition')
C.e2.roles.log → L3("console.log ko'rsatadi, return qaytaradi. return yo'q bo'lsa, undefined", 'console.log показывает, return отдаёт. Без return — undefined', 'console.log shows, return gives back. No return means undefined')
C.e2.roles.exit → L3("return qatoridan keyin funksiya tugaydi", 'После return функция заканчивается', 'After return, the function is over')
C.e2.say[k:'riddle'] → L3("Esingizdami, men funksiya javobni chiqargan bo'lsa, uni qaytardi ham, degandim? Bu gal ham adashgan ekanman! console.log faqat bizga ko'rsatadi. Dasturga javobni return qaytaradi.",
 'Помнишь, я думал: раз функция вывела ответ, значит, и отдала его? Опять ошибся! console.log только показывает нам. Отдаёт ответ программе return.',
 'Remember when I said that if a function printed its answer, it had given it back too? Wrong again! console.log only shows it to us. return is what gives the answer back to the program.')
C.e2.say[k:'return'] → L3("return so'zi o'zidan keyingi narsani hisoblaydi va javobni funksiya chaqirilgan joyga qaytaradi.",
 'Слово return считает то, что после него, и отдаёт ответ туда, где функцию вызвали.',
 'The word return works out what comes after it and sends the answer back to where the function was called.')
C.e2.say[k:'use'] → L3("Chaqirish shu javobga aylanadi. Uni qutiga solsa ham, hisobga qo'shsa ham, shartda solishtirsa ham bo'ladi.",
 'Вызов превращается в этот ответ. Его можно положить в коробку, посчитать с ним или сравнить в условии.',
 'The call turns into that answer. You can put it in a box, calculate with it, or compare it in a condition.')
C.e2.say[k:'log'] → L3("console.log ko'rsatadi, return qaytaradi. return bo'lmasa, chaqirish undefined bo'lib qoladi.",
 'console.log показывает, return отдаёт. Нет return — вызов становится undefined.',
 'console.log shows, return gives back. With no return, the call becomes undefined.')
C.e2.say[k:'exit'] → L3("return qatoriga yetgan zahoti funksiya tugaydi. Undan keyingi qatorlar bajarilmaydi.",
 'Как только JavaScript доходит до return, функция заканчивается. Строки после него не выполняются.',
 'As soon as JavaScript reaches return, the function is over. The lines after it don’t run.')
C.e2.say[k:'own'] → L3("Mana, sizning do'koningiz: funksiya narxni hisoblab, dasturga qaytaryapti.",
 'А вот твоя лавка: функция считает цену и отдаёт её программе.',
 'And here’s your shop: the function works out the price and returns it to the program.')
C.e2.say[k:null] → L3("Barakalla! Endi funksiya bitta xaridning narxini hisoblay oladi. Lekin o'yinda narsalar juda ko'p: qilich, qalqon, eliksirlar, o'qlar… Har biriga alohida quti ochsak, qutilar son-sanoqsiz bo'lib ketadi. Ko'p qiymatni bitta qutiga solsa bo'lmaydimi? Keyingi darsda bilib olamiz!",
 'Ура! Теперь функция умеет считать цену одной покупки. Но вещей в игре много: меч, щит, зелья, стрелы… Если для каждой заводить свою коробку, коробок будет без счёта. А можно положить много значений в одну коробку? Узнаем на следующем уроке!',
 'Hooray! Now the function can work out the price of one purchase. But the game has lots of things: a sword, a shield, potions, arrows… If each one gets its own box, there’ll be boxes without end. Could we put lots of values in one box? We’ll find out next lesson!')
```

### Новые слова (draft, требует валидации узбекским методистом курса)
- qaytaradi / qaytarib beradi (return; глагол темы);
- javob (возвращённое значение; в Уроке 2 уже есть «javobni qutiga soladi»);
- bajarilmadi (метка строки после return);
- chaqirish … aylanadi («вызов превращается в ответ»);
- eliksir, sehrli eliksir (зелье);
- dona («bitta donasi» — одна штука), xarid, xaridor, savat;
- chek, kassa (образ S4); lagan, oshpaz (образ S1); hakam, final hushtagi (образ S6);
- ko'chirish («return qatoridan tepaga ko'chirish»);
- quruq qo'l bilan emas (оборот в S1);
- son-sanoqsiz (мостик E2);
- Massivlar va indekslar (название Урока 16).

## 4. Правки, которые меняют механику (на подтверждение методисту)

**A. H2: печатная строка загадки.**
- `h2Guess` (`tools/qism/conf-javascript/h2guess.mjs`) не знает `askDone`: строка задания после ответа остаётся «Taxmin qiling…».
- Предлагаю: если в `C.h2` есть `askDone`, после ответа показывать его вместо `ask`. Это одна строка в общем помощнике, другие уроки без `askDone` не меняются.
- Если не принимается — загадка остаётся в речи: `say[1]` уже говорит, о чём урок («funksiya dasturga nimani qaytarishini bilib olamiz»).
- Варианты-мини-консоли — п. 11 раздела 5 черновика, тексты даны массивами.

**B. S1, S4, S6: вступительная реплика `say`** перед первым запуском, как в показах Урока 13.
- В S1 знакомство с лавкой и зельем перенесено из `steps[0]` в `say`, `steps[0]` стал коротким. Иначе первая остановка звучала бы до того, как ученик понял, что за код.
- Остановки и их число не меняются.

**C. S2: тексты по раундам.**
- `rounds[i].msgs.log`, `rounds[i].msgs.noRet`, `rounds[i].msgs.other` поверх общих `C.s2.msgs`.
- `rounds[1].say` — представляет функцию `double`.
- Подсказки и образцы — тоже по раундам (`rounds[i].hints`, `rounds[i].example`), как в Уроке 13 (правка D).
- Столбец ответа в `RunTable` — `UI.colRet` («Javob»), столбец входа — `C.s2.rounds[1].colIn`.

**D. S3: `twin.why` у близнецов R2 и R3** (в черновике было только у R1). Промах в близнеце иначе остаётся без разбора.

**E. S5: тексты по раундам.** `rounds[1].say` (новая ситуация «купили четыре»), `rounds[i].msgs.noArg`, `rounds[0].msgs.count`. Остальные причины общие (`C.s5.msgs`).

**F. S7: подписи и «не та строка» по раундам.**
- Подпись исправления-переноса R2 — `rounds[1].moveLabel` («return qatoridan tepaga ko'chirish»).
- Для строк 1 и 3 (R1, R3) и 1, 4, 6 (R2) — свой `rounds[i].wrong`.
- `callOk` — на раунд: R1 — строка 4, R2 — строка 5.
- В R3 строки 4 и 6 — `below` Урока 11.

**G. S8: карточка «O'q» → «Qilich», функция `arrows` → `swords`.**
- По-узбекски «o'q» — и стрела, и пуля, и ось из CSS («bosh o'q», «asosiy o'q»).
- `OUT.item1` = «Qilich» / «Меч» / "Sword". Карточки «Qalqon» → `shields` и «Olma» → `apples` без изменений.
- Запасная программа E2 (если `j8rProg` нет) тогда — `swords(count) { return count * 10; }`, `let total = swords(3);`.
- Если оставить стрелы — подпись «Kamon o'qi», имя `arrows`.

**H. Проверить исполнителю по всему уроку:**
- в речи про return только «qaytaradi», нигде нет «chiqaradi» без отрицания и «beradi»;
- «javob» — только ответ функции; про условие — «shart true bo'ldi»;
- «справа от return» нигде не звучит как «o'ng tomon»;
- аффиксы при `return`, `undefined`, `JavaScript`, однобуквенных именах коробок уходят к узбекскому слову («return so'zi / qatori», «undefined bo'lib qoldi», «c qutisiga», «a va b qutilaridagi»);
- строки консоли в речи — словами, без цифр;
- слова Урока 14 (раздел 2, п. 1) — заменить, если редактор Урока 14 выбрал другие.

## 5. Сверка с решениями Уроков 13–14

Прочитаны целиком `docs/resheniya-js/urok-14/02-redaktor.md` (раздел 5 главнее раздела 3) и `03-metodist-podtverzhdenie.md`; где они расходятся, главнее 03. Ниже — что меняется в разделе 3 этого документа. Где дан кусок «было → стало», меняется только он, остальная строка остаётся. «ru, en — без изменений» значит, что правка только узбекская.

### 5.1. Что совпало, править не нужно
- **parametr.** В речи и на экране — узбекское написание. В «Памяти» — «… qutisi», в коде — «parametr». У меня так и есть: «count qutisiga uch tushdi» (S1), «count parametridan hisoblanadi» (S8), «Parametrning nomi birinchi qatorda» (S8 `paramName`). «argument» нигде нет.
- **«{fn} ichida».** Подпись группы — `UI.inside` Урока 14. В речи Урок 15 её не называет.
- **undefined.** Урок 14 вводит его через «ya'ni qiymat yo'q degani», дальше — просто «undefined». У меня повторного «ya'ni» нет, только «undefined qaytardi», «undefined bo'lib qoldi».
- **chaqirish / chaqiradigan qator.** Слова «chaqiruv» в моих текстах нет ни разу. Вызов с числом — «uch bilan chaqirilgan price», как у Урока 14 («yigirma bilan chaqirsam»).
- **«funksiyaga son beramiz»** — передача внутрь (Урок 14). Отсюда в Уроке 15 возврат — «qaytaradi», а не «beradi» (раздел 1, ответ 1). Мостик E1 Урока 14 сам говорит «javobni dasturga qaytarib bersa-chi?».
- **«Kerak: …» / «Нужно: …» / "Goal: …"**, ссылки «Kerak» kartochkasi / the Goal card — совпадают.
- **Метки:** `UI.calledN` «{n} marta chaqirildi», `UI.notCalled` ru «не вызывалась», `OUT.redErr` — я ссылаюсь на Урок 13, совпадает. `OUT.lvl1` в Уроке 15 не нужен.
- **Плов:** рецепт (Урок 13) → «N kishilik» (Урок 14) → повар отдаёт блюдо (Урок 15, S1 `help[2]`). Образ продолжается. В EN — "pilaf", совпадает.
- **Прочее:** «nuqtali vergul», «sarlavha», «blok», «harfma-harf», «Hisob qatori», «qizil xabar», `kwTypo` по образцу Урока 13, ключи `ph` у всех полей — совпадают.
- **`noParens`.** В Уроках 13–14 он срабатывает только при пустом выводе, потому что текст говорит «konsol bo'sh». Мои `noParens` в S5 и S8 о пустой консоли не говорят, поэтому верны при любом выводе. Своего `halfParens` Уроку 15 не нужно: двух вызовов в поле нет.
- **Название Урока 15** в `UI.next` Урока 14 — «return: funksiya javob qaytaradi» / «return: функция отдаёт ответ». В uz и ru совпадает с моим `C.e2.ask`, en правлю ниже.

### 5.2. Замены (на трёх языках)

**Название урока в EN — как `UI.next` Урока 14.**
- `C.e2.ask` en: 'return: a function gives back an answer' → 'return: the function gives an answer back'

**H2: мостик Урока 14 вместо голого «помните bonus?» и без повтора Урока 12.**
- **`C.h2.say[0]`** — новый текст целиком. Коди отвечает на свой же вопрос из конца Урока 14, поэтому ошибка звучит убедительнее. Концовка «Siz nima deysiz?» дословно была в H2 Урока 12.
  - uz: «Salom! O'tgan dars oxirida so'radim: funksiya javobni dasturga qaytarib bersa-chi? Menimcha, bonus funksiyasi buni allaqachon qiladi. Qarang: to'rtinchi qatorda uni to'g'ridan-to'g'ri console.log qavslari ichida chaqiryapman. Funksiya o'ttiz tanga deb yozadi, demak, uning javobi shu! Tashqaridagi console.log esa shu javobni yana bir marta ko'rsatadi: konsolda ikki marta o'ttiz tanga chiqadi! Sizningcha-chi? Taxmin qiling.»
  - ru: «Привет! В конце прошлого урока я спросил: а если функция отдаст ответ обратно в программу? По-моему, bonus это уже умеет. Смотри: в четвёртой строке я вызываю её прямо в скобках console.log. Функция напишет «тридцать монет» — значит, это и есть её ответ! А внешний console.log покажет этот ответ ещё раз: в консоли будет два раза «тридцать монет»! А ты как думаешь? Угадай.»
  - en: 'Hi! At the end of last lesson I asked: what if a function could hand its answer back to the program? I think bonus already does that. Look: on line four I'm calling it right inside the brackets of console.log. The function will print thirty coins, so that must be its answer! And the outer console.log will show that answer once more: the console will show thirty coins twice! What do you think? Make a guess.'
- **`C.h2.say[1]`.** Было «Ishonchim komil edi…» — почти дословно H2 Урока 12 («Ishonchim komil edi-ku!»). Заменяю на конкретное ожидание Коди.
  - uz: «Ishonchim komil edi…» → «Men esa ikki marta o'ttiz tanga chiqadi, deb turgandim…»
  - ru: «Я был уверен…» → «А я ждал два раза «тридцать монет»…»
  - en: 'I was so sure…' → 'And I was expecting thirty coins twice…'

**Признания Коди — без дословных повторов Уроков 13–14.**
- **`C.s3.rounds[0].no.kodi`.** «Men ham shunday o'ylagandim!» дословно стоит в S5 Урока 13.
  - uz: «Men ham shunday o'ylagandim!» → «Men ham xuddi shuni tanlagan bo'lardim!»
  - ru: «Так думал и я!» → «Я бы тоже это выбрал!»
  - en: 'That's what I thought too!' → 'I'd have picked that too!'
- **`C.s3.riddle`.** «Mana, qayerda adashgan ekanman!» дословно стоит в разгадках и Урока 13 (S5), и Урока 14 (S4).
  - uz: «Mana, qayerda adashgan ekanman!» → «Endi tushundim, qayerda adashibman!»
  - ru: «Вот где я ошибся!» → «Теперь понятно, где я ошибся!»
  - en: 'So that's where I went wrong!' → 'Now I see where I went wrong!'
- **`C.e2.say[k:'riddle']`.** «Bu gal ham adashgan ekanman!» почти повторяет «Bu safar ham adashibman!» Урока 13. RU «Опять ошибся!» повторяет «И снова ошибся!» Урока 14.
  - uz: «Bu gal ham adashgan ekanman!» → «O'shanda qattiq adashgan ekanman!»
  - ru: «Опять ошибся!» → «Тогда я здорово ошибся!»
  - en: 'Wrong again!' → 'I got that badly wrong back then!'

**S3 `say` — не повторять Урок 13.** «Birinchi kod topishmog'imni tekshiradi» дословно стоит в S5 Урока 13.
- uz: «Birinchi kod topishmog'imni tekshiradi: funksiya ichida return yo'q, faqat console.log bor.» → «Birinchi kod bilan topishmog'imni sinab ko'ramiz: funksiya ichida return yo'q, faqat console.log turibdi.»
- ru: «Первый код проверяет мою загадку: в функции нет return, есть только console.log.» → «Первым кодом проверим мою загадку: в функции нет return, есть только console.log.»
- en: 'The first code tests my riddle: there's no return in the function, only console.log.' → 'The first code puts my riddle to the test: there's no return in the function, only console.log.'

**S7 `ok` — не третье «Mana, tuzaldi» подряд** (Урок 13: «Mana, tuzaldi!», Урок 14: «Mana, hammasi tuzaldi!»).
- uz: «Mana, tuzaldi! Uchala kod ham ishladi: …» → «Do'kon yana ishlayapti! Uchala kod ham ishladi: …»
- ru: «Вот, исправлено! Все три кода работают: …» → «Лавка снова работает! Все три кода работают: …»
- en: 'There, fixed! All three codes work: …' → 'The shop's working again! All three codes work: …'

**Склейка с текстом — слово курса «yopishtiradi»** (Урок 3, Урок 14 S2 `steps[2]`).
- `C.s1.steps[3]` uz: «Bu yerda matnga qo'shib, konsolga chiqardi.» → «Bu yerda uni matnga yopishtirib, konsolga chiqardi.»; ru, en — без изменений.

**Строка вызова — «chaqiradigan qator»**, как в Уроках 13–14: значок ответа стоит у строки.
- `C.s1.help[0]` uz: «qaytish qadamida chaqirish yonida javob paydo bo'ladi» → «qaytish qadamida chaqiradigan qator yonida javob paydo bo'ladi»; ru, en — без изменений.

**Регистр букв — формула Урока 13** («katta-kichik harflari ham bir xil bo'lsin»).
- `C.s5.msgs.name`:
  - uz: «Bunday nomli funksiya yo'q. Birinchi qatorga qarang: nom katta-kichik harflarigacha bir xil bo'lsin.» → «Bunday nomli funksiya yo'q. Birinchi qatordagi nomga qarang: katta-kichik harflari ham bir xil bo'lsin.»
  - ru: «… имя должно совпасть вплоть до больших и маленьких букв.» → «Функции с таким именем нет. Посмотри на имя в первой строке: большие и маленькие буквы тоже должны совпасть.»
  - en: '… the name must match, capital and small letters too.' → 'There's no function with that name. Look at the name on line one: capital and small letters must match too.'

**Параметр по имени.** Урок 14 называет параметр с его именем («amount parametri», «gift parametrini»).
- `C.s2.msgs.name`:
  - uz: «Tangalar parametrda turibdi: birinchi qatorga qarang.» → «Tangalar coins parametrida turibdi: birinchi qatorga qarang.»
  - ru: «Монеты лежат в параметре — посмотри на первую строку.» → «Монеты лежат в параметре coins — посмотри на первую строку.»
  - en: 'The coins are in the parameter: look at line one.' → 'The coins are in the coins parameter: look at line one.'

**Третья ступень S8 — по правке методиста Урока 13** (S9 `hints[2]`): показать, что в образце, и не звать «написать так же», чтобы ученик не переписал чужое имя.
- `C.s8.hints[2]`:
  - uz: «O'zingiznikini o'z mahsulotingiz bilan xuddi shunday yozing.» → «O'zingiznikini tanlagan mahsulotingiz uchun yozing.»
  - ru: «Свою напиши так же, для своего товара.» → «Свою напиши для выбранного товара.»
  - en: 'Write yours the same way, for your item.' → 'Write yours for the item you picked.'

### 5.3. Дополнения к разделу 4 (механика)

**I. H2, вариант «красная ошибка» — печатью `OUT.redErr`, как в Уроках 12–14.**
- В `C.h2.opts` четвёртый вариант — строка `OUT.redErr` («Qizil xato» / «Красная ошибка» / "A red error"), а не `'err'`.
- `'err'` в `h2Guess` выводит `UI.err` («Xato» / «Ошибка»), а в S3 этого же урока вариант подписан «Qizil xato».
- Если нужен класс `is-err` (красная рамка варианта), `h2Guess` может ставить его и по совпадению с `OUT.redErr`.

**J. Ключ строки консоли H2 — `OUT.coin`, как в Уроке 14.** Мой `OUT.tanga` переименовать в `OUT.coin`, текст тот же: L3(' tanga', ' монет', ' coins'). Это то же слово, что в функции `bonus` Урока 14.

Дополнительно исполнителю — список «Проверить» раздела 4, H. Слова Урока 14 сверены, замены сверх 5.2 не нужны.
