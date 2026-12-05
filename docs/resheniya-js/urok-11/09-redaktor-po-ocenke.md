Ниже итог по `07`, все тексты по списку `08` и несколько ключей, которые тянет новая механика. Исходник `/Users/mac/Projects/darsliklar/tools/js6/j6.src.jsx` я прочитал, файлы не менял. `{n}` в текстах — число из набора прогонов, не ввод ученика.

**1. Правки из `07`**
1. `C.s2.steps[4]` — принимаю.
2. `C.s4.ok` — принимаю.
3. `C.s8.msgs.order` — переписан по `08`, итоговый текст в разделе 2.
4. `C.s8.lit.mid` — принимаю. `lit.top` написан так же, текст в разделе 3.
5. `C.s1.riddle` — принимаю.
6. `C.s4.say` — принимаю.
7. `C.e1.say` (first) и `C.s2.help[1]` — принимаю. Ту же замену делаю в `e1.say` riddle, `s3.hint2`, `s3.rounds[0].no.both`, `s3.ok`. Ярлыки `s2.askDone` и `e1.roles.first` не трогаю.
8. `C.s3.rounds[0].why` — принимаю. Во всей речи урока «so'ralmadi / so'ralmaydi» меняю на «berilmadi / berilmaydi»: s3 (no.both, twin.why, hint2), s5 miss.p1_10, e1 riddle и first. Печатный ярлык `UI.unchecked` оставляю «so'ralmadi»: одно «berilmadi» на ярлыке читается как «не выдано».
9. `C.s7.below` — принимаю.
10. `C.s7.rounds[1].wrongLine` — переписан по `08`, раунд стал новым, текст в разделе 2.
11. `C.s6.msgs.assign` — принимаю.
12. `C.e1.say` (order) — переписан по `08`, текст в разделе 2.

Мелочи:
- `s7.rounds[0].why` — принимаю: «else if ikki so'zdan iborat: ularning o'rtasida bo'sh joy turadi.»
- `s3.say` — принимаю.
- `s3.ok` — вместо: `L3("Zo'r! Siz tepadan pastga o'qib, javob birinchi marta true bo'lgan joyda to'xtayapsiz.", 'Супер! Ты читаешь сверху вниз и останавливаешься там, где ответ впервые true.', 'Awesome! You read top to bottom and stop where the answer is true for the first time.')`
- «Oz qoldi» — в `edgeTop` убран.
- `UI.next` — принимаю: «&& va ||: VA hamda YOKI». ru и en — как в `_course.js`.

**2. Ключи из `08`**
```js
// S3, раунд 101 (a: 0)
C.s3.rounds[1].why = L3("Bir yuz bir yuzdan katta, bir ochkoga bo'lsa ham: true. Ellikdan ham katta, lekin bu savol umuman berilmadi, oltin medal chiqdi.", 'Сто один больше ста, пусть всего на одно очко: true. Он больше и пятидесяти, но этот вопрос даже не задавался — вышло золото.', 'A hundred and one is greater than a hundred, even if only by one point: true. It’s greater than fifty too, but that question was never asked, so gold came out.');
C.s3.rounds[1].no.silver = L3("Yo'q, bir yuz bir yuzdan katta-ku! Birinchi savolning o'zi true bo'ldi, kumush haqidagi savolga navbat kelmadi.", 'Нет, сто один же больше ста! Уже первый вопрос дал true, до вопроса про серебро очередь не дошла.', 'No, a hundred and one is greater than a hundred! The very first question came out true, so the silver question never got its turn.');
C.s3.rounds[1].no.both = L3("Ikkala savol ham true bo'lardi, lekin JavaScript birinchisida to'xtadi: ikkinchi savol berilmadi.", 'Оба вопроса дали бы true, но JavaScript остановился на первом: второй вопрос не задавался.', 'Both questions would be true, but JavaScript stopped at the first: the second was never asked.');
C.s3.rounds[1].twin.why = L3("Sakkiz yettidan katta: true. To'rtdan ham katta, lekin bu savol berilmadi: «Chempion!» xabari chiqdi.", 'Восемь больше семи: true. Больше и четырёх, но этот вопрос не задавался: вышло «Чемпион!».', 'Eight is greater than seven: true. It’s greater than four too, but that question wasn’t asked: Champion! came out.');

// S3, раунд 100 (a: 1)
C.s3.rounds[2].why = L3("Yuz yuzdan katta emas, ular teng: false. Keyingi savol: yuz ellikdan katta, true. Kumush medal chiqdi.", 'Сто не больше ста, они равны: false. Следующий вопрос: сто больше пятидесяти, true. Вышло серебро.', 'A hundred isn’t greater than a hundred, they’re equal: false. Next question: a hundred is greater than fifty, true. Silver came out.');
C.s3.rounds[2].no.gold = L3("Yuz yuzdan kattami? Yo'q, aynan yuz, ular teng. Katta belgisi tenglikda false beradi.", 'Сто больше ста? Нет, ровно сто, они равны. Знак «больше» при равенстве даёт false.', 'Is a hundred greater than a hundred? No, it’s exactly a hundred, they’re equal. Greater-than gives false when they’re equal.');
C.s3.rounds[2].twin.why = L3("Yetti yettidan katta emas, ular teng: false. To'rtdan esa katta: «Yaxshi!» xabari chiqdi.", 'Семь не больше семи, они равны: false. А четырёх больше: вышло «Хорошо!».', 'Seven isn’t greater than seven, they’re equal: false. But it’s greater than four: Good! came out.');
C.s3.rounds[0].twin.why = L3("To'qqiz yettidan katta: true. Keyingi savol berilmadi.", 'Девять больше семи: true. Следующий вопрос не задавался.', 'Nine is greater than seven: true. The next question wasn’t asked.');

C.s4.example = L3('else if', 'else if', 'else if');
C.s6.example = L3('else if (score > 20)', 'else if (score > 20)', 'else if (score > 20)');

C.s6.msgs.high = L3("O'ttiz ochkoga bronza chiqmadi, undan ko'proq ochkoga esa chiqdi. Shartdagi son juda katta: qoida yigirmadan ko'p, deydi.", 'За тридцать очков бронзы нет, а за очки побольше — есть. Число в условии великовато: правило — больше двадцати.', 'Thirty points got no bronze, but a higher score did. The number in the condition is too big: the rule says more than twenty.');
C.s6.msgs.two = L3("Qarang: {n} ochkoga ikkita medal chiqdi. if savolni qaytadan berdi. Bu savol faqat tepadagi javoblar false bo'lganda berilsin.", 'Смотри: при счёте {n} вышли две медали. if задал вопрос заново. Пусть этот вопрос звучит, только когда ответы выше — false.', 'Look: a score of {n} got two medals. if asked all over again. This question should be asked only when the answers above are false.');

// S7, раунд 2: четыре ветки, score = 60, сломана строка 6
C.s7.rounds[1].why = L3("Mana, sabab: oltinchi qator yangi if boshlagan edi. Savol qaytadan berildi, shuning uchun oltmish ochkoga kumush ham, bronza ham chiqdi. Endi esa faqat kumush.", 'Вот в чём было дело: шестая строка начинала новый if. Вопрос задавался заново, поэтому за шестьдесят очков вышли и серебро, и бронза. А теперь — только серебро.', 'Here’s what was wrong: line six started a new if. The question was asked again, so sixty points got both silver and bronze. Now it’s only silver.');
C.s7.rounds[1].wrongLine = L3("Bu qator joyida: oltmish ellikdan katta, kumush medal to'g'ri chiqdi.", 'Эта строка в порядке: шестьдесят больше пятидесяти, серебро заслужено.', 'This line is fine: sixty is greater than fifty, the silver is deserved.');
C.s7.rounds[1].fixNo.ge = L3("Yana ikkita medal! Belgi o'zgardi, lekin if baribir savolni qaytadan beryapti.", 'Снова две медали! Знак поменялся, но if всё равно задаёт вопрос заново.', 'Two medals again! The sign changed, but if still asks all over again.');
C.s7.say = L3("Voy, men medallar kodini yana buzib qo'yibman! Har kodda boshqa qator buzilgan. Konsolga qarang yoki medallarni sanang: qaysi qator aybdor? Uni bosing-da, to'g'ri tuzatishni tanlang.", 'Ой, я опять сломал код с медалями! В каждом коде сломана другая строка. Посмотри на консоль или посчитай медали: какая строка виновата? Нажми её и выбери верное исправление.', 'Oops, I broke the medal code again! A different line is broken in each code. Look at the console or count the medals: which line is to blame? Tap it and pick the right fix.');

C.s8.askTry = L3("Oldin yo'lni, keyin jon sonini bosing", 'Нажми путь, потом число жизней', 'Tap a path, then a number of lives');
C.s8.msgs.otherPath = L3("Unday emas: {n} jonda boshqa yo'l yondi. Kartochkadagi qoidaga qarang-da, tanlagan yo'lingizga mos sonni bosing.", 'Не так: при числе жизней {n} загорелся другой путь. Посмотри на правило на карточке и нажми число для выбранного пути.', 'Not quite: with lives set to {n}, a different path lit up. Check the rule on the card and tap a number for the path you chose.');
C.s8.msgs.two = L3("Qarang: {n} jonda ikkita xabar chiqdi. Ikkinchi qator if bilan boshlangan, u savolni qaytadan beryapti. Bu savol faqat tepadagi javob false bo'lganda berilsin.", 'Смотри: при числе жизней {n} вышло два сообщения. Вторая строка начинается с if и задаёт вопрос заново. Пусть этот вопрос звучит, только когда ответ выше — false.', 'Look: with lives set to {n}, two messages came out. The second line starts with if and asks all over again. This question should come only when the answer above is false.');
C.s8.msgs.order = L3("Qarang: {n} jonda ham «Oldinga!» xabari chiqdi, «Ehtiyot bo'ling!» xabari esa umuman chiqmadi. Birinchi savol bu jonda ham true beryapti, ikkinchi savolga navbat kelmayapti. Katta belgisi bo'lsa, katta son tepada turadi.", 'Смотри: при числе жизней {n} тоже вышло «Вперёд!», а «Осторожно!» не вышло ни разу. Первый вопрос даёт true и здесь, до второго очередь не доходит. Со знаком «больше» большое число стоит выше.', 'Look: with lives set to {n}, Go for it! came out too, and Careful! never showed. The first question is true here as well, so the second never gets a turn. With greater-than, the bigger number goes on top.');
C.s8.msgs.edgeTop = L3("Yo'q, {n} jon ikkitadan ko'p emas-ku! Lekin unga ham «Oldinga!» xabari chiqdi. Qoida ikkitadan ko'p, deydi.", 'Нет, {n} — это не больше двух! А при таком числе жизней тоже вышло «Вперёд!». Правило — больше двух.', 'No, {n} isn’t more than two! But it got Go for it! too. The rule says more than two.');
C.s8.ok = L3("Bu sizning dasturingiz! Uchala yo'l ham yondi va har safar faqat bitta xabar chiqdi. Katta belgisi bo'lgani uchun katta son tepada, else esa eng pastda turibdi.", 'Это твоя программа! Загорелись все три пути, и каждый раз выходило только одно сообщение. Знак «больше», поэтому большое число наверху, а else — в самом низу.', 'This is your program! All three paths lit up, and only one message came out each time. With greater-than, the bigger number is on top, and else is at the very bottom.');

C.s5.hints[1] = L3("Katta belgisi bo'lsa, katta son tepada turadi: eng katta sonli savol birinchi, eng kichigi oxirida.", 'Со знаком «больше» большое число стоит выше: вопрос с самым большим числом — первым, с самым маленьким — последним.', 'With greater-than, the bigger number goes on top: the question with the biggest number first, the smallest last.');

C.e1.roles.order = L3('Katta belgisi: katta son tepada', 'Знак «больше»: большое число выше', 'Greater-than: biggest number on top');
// e1.say, k: 'order'
L3("Shuning uchun tartib muhim: katta belgisi bo'lsa, katta son bilan savol tepada turadi. Bo'lmasa kichik son hammasini o'ziga olib ketadi: oddiy sandiq bilan ham shunday bo'lgan edi.", 'Поэтому важен порядок: со знаком «больше» вопрос с большим числом стоит выше. Иначе маленькое число заберёт всех себе — так было с простым сундуком.', 'That’s why order matters: with greater-than, the question with the bigger number goes on top. Otherwise the small number grabs everyone, just like with the plain chest.')

// удалить C.s8.msgs.same
```

**3. Что ещё меняется под новую механику**
`s8.say` и `lit.top` нужно переписать под новый ход: ученик сначала выбирает путь, потом число жизней.
```js
C.s8.say = L3("Oxirgi topshiriq: jonlar uchun uch yo'lni o'zingiz yozasiz. Kartochkadagi qoidani o'qing, ikkala bo'sh joyni to'ldiring. Keyin yo'lni tanlang-da, o'sha yo'lni yoqadigan jon sonini bosing.", 'Последнее задание: три пути для жизней пишешь ты. Прочитай правило на карточке и заполни оба пропуска. Потом выбери путь и нажми число жизней, которое его зажжёт.', 'Last task: you write the three paths for lives yourself. Read the rule on the card and fill both gaps. Then pick a path and tap the number of lives that lights it up.');
C.s8.lit.top = L3("«Oldinga!» xabari chiqdi: jon ikkitadan ko'p, birinchi savolning o'zi true bo'ldi.", 'Вышло «Вперёд!»: жизней больше двух, уже первый вопрос дал true.', 'Go for it! came out: more than two lives, so the very first question came out true.');
```

**4. Что не ложится на узбекский**
`08` ставит `{n}` в `edgeTop` и `otherPath`. В узбекском с этим проблем нет: аффикс стоит у слова («{n} jonda», «{n} ochkoga»). В русском и английском «{n} очков» и «{n} lives» не согласуются с числом, поэтому там я использую обороты «при счёте {n}», «при числе жизней {n}», «with lives set to {n}».