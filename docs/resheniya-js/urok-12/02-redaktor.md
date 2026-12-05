Агент: редактор узбекского · Область: урок 12 JS «И и ИЛИ: && и ||» (`lessons/javascript/06q2-usloviya-2.jsx`), этап «сценарий»
Запуск: 04.12.2026 · Версия: тексты к черновику методиста v1
Файлы: прочитаны `/private/tmp/claude-501/-Users-mac-Projects-darsliklar/27529410-ef7f-4700-a78c-8a580afaf877/scratchpad/plan12/01-metodist.md` целиком и `/Users/mac/Projects/darsliklar/tools/js6/j6.src.jsx` (сверка с терминами урока 11); `tools/qism/conf-javascript/05.mjs` — образец H2. Файлы не менял.
Языки: uz/ru/en · Итог: тексты готовы. Шесть мест меняют механику (раздел 4), их подтверждает методист.

Охват: H2, S1–S8, E2, UI, OUT, `checklist`, близнецы S2 и S4, `why` S7. Не проверено: как живой голос v4 turbo читает «{n}-o'yinchi», «VIP», «hasKey». Это покажет только прогон с сервисом.

## 1. Ответы на вопросы методиста

**1. Как озвучивать знаки.**
- На экране — `&&` и `||`.
- В речи — «va» belgisi и «yoki» belgisi, строчными, в ёлочках. Заглавные VA голос может прочитать по буквам («ви-эй»). «Ampersand» и «tik chiziq» ученику 11–14 лет ничего не говорят. Исключение — H2: там Коди один раз описывает вид знака («ikkita tik chiziq»), потому что знак ещё не назван.
- RU — знак «и» и знак «или»; EN — "the AND sign" и "the OR sign".
- На плашках итога и в `UI.next` — `&&` и `||` с подписью VA и YOKI. Так уже стоит в уроке 11.

**2. Работает ли загадка на «yoki».**
- Да, работает. «Choy yoki kofe?» по-узбекски звучит как выбор одного из двух, и Коди опирается именно на этот пример.
- «yo … yo» не брать: это прямо «одно из двух», и после такого разгадка прозвучит как спор о словах.
- Готовая фраза Коди — в `C.h2.say[0]`.

**3. Устойчивые слова.** Беру предложенные, с одной поправкой: у каждого должно быть сказуемое.
- «ikkalasi ham true bo'lsa»;
- «kamida bittasi true bo'lsa»;
- «chap tomon» и «o'ng tomon»;
- «har bir tomon to'liq savol bo'ladi: quti nomi, belgi, son»;
- «chegara» — понятное слово (как «davlat chegarasi»), оставляю его только для промежутка в S5 и S7;
- «aynan o'n», «aynan yuz» — как в уроке 11.
- Метка остаётся «so'ralmadi»: сторона — это вопрос, термин урока 11 подходит. В речи — «o'ng tomondagi savol berilmadi», как в правке оценки урока 11.
- Понятию «часть условия» — одно слово «tomon». В S8 у методиста «qism» (части) — заменил на «tomon».

**4. Правила S4 без «va» и «yoki».** Формулировки переписаны (раздел 3, S4).
- В раундах 1 и 4 союза «va» нет: «kalitsiz kirib bo'lmaydi. Joni qolmagan ham kirolmaydi».
- Раунд 2 — лёгкий, в нём прямо сказано «bittasi yetadi».
- В раунде 3 нарочно стоит «ikkalasi bor o'yinchi ham» — ловушка, которая тянет к `&&`. Это и есть разгадка загадки.
- Близнецы S4 построены так же.

**5. Числа в сообщениях.**
- Игроки: uz «{n}-o'yinchi» (так подписаны карточки), RU «Игрок {n}», EN "Player {n}" — без согласования падежа.
- Уровни: «daraja {n} bo'lganda» / «при уровне {n}» / "at level {n}". Порядковое «{n}-daraja» не беру: голос может прочитать «25-» криво.
- Слова `level` в речи нет, говорим «daraja», как в курсе.
- {need} и {got} берутся из OUT. Это тексты программы, а не ввод ученика, поэтому sayHide не нужен. Звучат как сообщение: «"…" degan xabar chiqdi».

**6. Связь с уроком 11.**
- Для S7 R2 не нужен новый ключ `notRun`. Беру дословно `C.s7.below` урока 11: «Bu qator umuman ishga tushmadi: kodda shunday xato bo'lsa, JavaScript birorta qatorni ham bajarmaydi. Qizil xabar yonidagi raqamga qarang.» Он ровно про этот случай.
- «Konsol qatori» не ввожу. В курсе говорят «konsoldagi qizil xabar … qatorni ko'rsatyapti».

## 2. Замечания к замыслу

1. **Главное: `>=` и `<=` нельзя озвучивать «katta yoki teng».**
   - Слово «yoki» в этом уроке — термин `||`. Фраза «yuz yuzdan katta yoki teng» ломает урок.
   - В речи: `>=` → «kamida» («tanga kamida yuzta»), `<=` → «ko'pi bilan». RU — «не меньше», «не больше» («больше или равно» содержит «или»). EN — "at least", "at most".
   - На экране знаки остаются. Все тексты ниже так и написаны.
2. **{side} и {missing} в S2 и S4 потянули бы код в голос** («lives > 0 — false»). Замена — раздел 4, пункт A.
3. **Плашка итога «>= 10 && <= 20» — это ровно поломка из S7.** На плашке должна быть полная запись `level >= 10 && level <= 20` (пункт D).
4. **Видимость разгадки.** В H2 и в прогоне 3 из S3 левая сторона true, поэтому правая серая («so'ralmadi»). Ученик не видит в таблице «обе true». Текст это проговаривает («o'ng tomonni so'rashga hojat ham bo'lmadi, lekin u ham true edi»). Менять механику не нужно.
5. **S6.** В цели методиста стоит «или», и `say` прямо говорит «хватит одного» — это готовый ответ.
   - Цель переписана без «yoki»: «Jon nolga tushsa… Vaqt nolga tushsa ham…».
   - `say` нейтральный.
   - Выбор знака ученик делает сам; первая ступень подсказки задаёт вопрос, а не отвечает.
6. **S2, третья ступень.** Пример «ключ есть, жизней 0» совпадает с карточкой 3 раунда 1. Получается, что ступень открывает одну карточку. Для третьей ступени это допустимо, оставил.
7. **S5 и S6.** Кроме причин методиста нужны ещё две:
   - `empty` — пустое поле;
   - `name` — неизвестное имя (`Level`, `leval`). Иначе ReferenceError попадает в общий `syntax`.
   Тексты даю. Имя ученика в них не звучит.
8. **Термины по уроку 11:** «Hisob qatori», «Xotira», «quti», «tanga», «jon», «daraja», «sandiq», «uchta teng belgisi», «bitta tenglik belgisi».
9. **`UI.next` урока 11** уже «&& va ||: VA hamda YOKI» — название урока совпадает.

## 3. Тексты

### UI и OUT
```
UI.truthy → L3("true kabi", 'как true', 'counts as true')
UI.falsy → L3("false kabi", 'как false', 'counts as false')
UI.player → L3("{n}-o'yinchi", 'Игрок {n}', 'Player {n}')
UI.colWho → L3("O'yinchi", 'Игрок', 'Player')
UI.colVals → L3('Qiymatlar', 'Значения', 'Values')
UI.colLeft → L3('Chap tomon', 'Левая сторона', 'Left side')
UI.colRight → L3("O'ng tomon", 'Правая сторона', 'Right side')
UI.colRes → L3('Natija', 'Итог', 'Result')
UI.colOut → L3('Konsol', 'Консоль', 'Console')
UI.passed → L3('Kirdi', 'Прошёл', 'In')
UI.stayed → L3('Kirmadi', 'Не прошёл', 'Out')
UI.next → L3('Funksiyalar: yaratish va chaqirish', 'Функции: создание и вызов', 'Functions: creating and calling')
```
- В ряду клавиш `&&` `||` `>=` `<=` `===` подписей нет.
- `UI.unchecked` и `UI.twinNext` — те же, что в уроке 11.
- `UI.falsy` нужен для «голого» `lives` при 0 в S6 и S8.

```
OUT.opened → L3('Eshik ochildi', 'Дверь открылась', 'The door opened')
OUT.closed → L3('Eshik yopiq', 'Дверь закрыта', 'The door is closed')
OUT.boss → L3('Boss xonasiga kirdi', 'Вошёл в комнату босса', 'Entered the boss room')
OUT.disc → L3('Chegirma bor!', 'Есть скидка!', 'Discount!')
OUT.noDisc → L3("Chegirma yo'q", 'Скидки нет', 'No discount')
OUT.bonus → L3('Bonus sandiq!', 'Бонусный сундук!', 'Bonus chest!')
OUT.noBonus → L3("Bonus yo'q", 'Бонуса нет', 'No bonus')
OUT.night → L3('Tungi bonus!', 'Ночной бонус!', 'Night bonus!')
OUT.over → L3("O'yin tugadi", 'Игра окончена', 'Game over')
OUT.cont → L3('Davom etamiz', 'Играем дальше', 'Keep playing')
OUT.check → L3('Tekshiramiz', 'Проверяем', 'Checking')
```

### H2
```
C.h2.eyebrow → L3('Ikkita tik chiziq', 'Две черты', 'Two bars')
C.h2.ask → L3('Taxmin qiling: konsolda nima chiqadi?', 'Угадай: что появится в консоли?', 'Guess: what will the console show?')
C.h2.opts → L3(['Eshik ochildi', 'Eshik yopiq', 'Qizil xato'], ['Дверь открылась', 'Дверь закрыта', 'Красная ошибка'], ['The door opened', 'The door is closed', 'A red error'])
C.h2.say[0] → L3("Salom! Mana, sehrli eshikning kodi. Uchinchi qatorda ikki shart orasida ikkita tik chiziq turibdi. Bu «yoki» degani. «Choy yoki kofe?» deyishsa, bittasini tanlaysiz-ku. Menda esa ikkalasi bor: sakson tanga ham, kalit ham. Demak, eshik yopiq qoladi! Siz nima deysiz? Taxmin qiling.",
 'Привет! Вот код волшебной двери. В третьей строке между двумя условиями стоят две вертикальные черты. Это значит «или». Когда спрашивают «чай или кофе?», выбирают что-то одно. А у меня есть и то и другое: восемьдесят монет и ключ. Значит, дверь не откроется! А ты как думаешь? Угадай.',
 'Hi! Here’s the code for a magic door. On line three there are two vertical bars between the two conditions. They mean or. When someone asks tea or coffee?, you pick one. But I’ve got both: eighty coins and the key. So the door will stay shut! What do you think? Make a guess.')
C.h2.say[1] → L3("Eshik ochildi?! Hisob qatoriga qarang: tanga kamida ellikta bormi? Sakson, ha, chap tomon true. O'ng tomondagi savol esa umuman berilmadi. Ishonchim komil edi-ku! Bu darsda ikkita shartni birga tekshirishni o'rganamiz va qayerda adashganimni topamiz.",
 'Открылась?! Смотри на «Расчёт»: монет не меньше пятидесяти? Восемьдесят, да, левая сторона true. А вопрос справа вообще не задавался. Я же был уверен! На этом уроке научимся проверять два условия сразу и найдём, где я ошибся.',
 'It opened?! Look at the Calculation: at least fifty coins? Eighty, yes, so the left side is true. And the question on the right was never asked. I was so sure! In this lesson we’ll learn to check two conditions together and find where I went wrong.')
```

### S1 — показ `&&`
```
C.s1.eyebrow → L3('Boss xonasi', 'Комната босса', 'The boss room')
C.s1.ask → L3('Kuzatib turing: kim kiradi?', 'Следи: кто войдёт?', 'Keep watching: who gets in?')
C.s1.askDone → L3("&&: ikkalasi ham true bo'lsin", '&&: нужны оба true', '&&: both must be true')
C.s1.say → L3("Boss xonasiga hamma ham kiravermaydi. Uchinchi qatorga qarang: ikki shart orasida ikkita belgi turibdi. Bu «va» belgisi. Qani, u qanday ishlarkin? Kuzatib turing.",
 'В комнату босса пускают не всех. Посмотри на третью строку: между двумя условиями стоят два значка. Это знак «и». Как же он работает? Следи.',
 'Not everyone gets into the boss room. Look at line three: there are two signs between the two conditions. This is the AND sign. So how does it work? Keep watching.')
C.s1.steps[0] → L3("Birinchi o'yinchida kalit bor, joni uchta. Chap tomon: kalit bormi? Ha, true. O'ng tomon: jon noldan ko'pmi? Uch, ha, true. Ikkalasi ham true: o'yinchi boss xonasiga kirdi.",
 'У первого игрока есть ключ и три жизни. Левая сторона: ключ есть? Да, true. Правая: жизней больше нуля? Три, да, true. Обе true: игрок вошёл в комнату босса.',
 'Player one has the key and three lives. Left side: is there a key? Yes, true. Right side: more than zero lives? Three, yes, true. Both are true: the player entered the boss room.')
C.s1.steps[1] → L3("Ikkinchi o'yinchida kalit bor, lekin joni qolmagan. Chap tomon true, o'ng tomon false. Bitta false bo'lsa ham, natija false: eshik yopiq.",
 'У второго игрока ключ есть, а жизней не осталось. Левая сторона true, правая false. Хватило одного false: итог false, дверь закрыта.',
 'Player two has the key, but no lives left. Left side true, right side false. One false is enough: the result is false, the door stays closed.')
C.s1.steps[2] → L3("Uchinchi o'yinchida kalit yo'q, joni uchta. Chap tomon darrov false. Qarang: o'ng tomondagi savol umuman berilmadi. Chap tomon false bo'lsa, natija baribir false, JavaScript ikkinchi savolga vaqt sarflamaydi.",
 'У третьего игрока ключа нет, жизней три. Левая сторона сразу false. Смотри: вопрос справа вообще не задавался. Если слева false, итог всё равно false, и JavaScript второй вопрос не задаёт.',
 'Player three has no key and three lives. The left side is false right away. Look: the question on the right was never asked. If the left side is false, the result is false anyway, so JavaScript doesn’t bother with the second question.')
C.s1.steps[3] → L3("Endi jadvalga qarang. «va» belgisi ikki savolni bir-biriga ulaydi. Natija faqat ikkalasi ham true bo'lganda true bo'ladi. Bittasi false bo'lsa ham, natija false.",
 'Теперь посмотри на таблицу. Знак «и» соединяет два вопроса. Итог true, только когда оба true. Хоть один false — итог false.',
 'Now look at the table. The AND sign joins two questions. The result is true only when both are true. If even one is false, the result is false.')
C.s1.help[0] → L3("Hisob qatoriga qarang: oldin chap tomon, keyin o'ng tomon hisoblanadi. Jadvaldagi kulrang katakka ham e'tibor bering.",
 'Смотри на «Расчёт»: сначала считается левая сторона, потом правая. Обрати внимание и на серую клетку в таблице.',
 'Look at the Calculation: the left side is worked out first, then the right. Notice the grey cell in the table too.')
C.s1.help[1] → L3("«va» belgisi faqat ikkala tomon ham true bo'lganda true beradi. Bitta tomon false bo'lsa, hammasi false.",
 'Знак «и» даёт true, только когда обе стороны true. Одна сторона false — всё false.',
 'The AND sign gives true only when both sides are true. If one side is false, the whole thing is false.')
C.s1.help[2] → L3("Hayotda ham shunday: kinoga kirish uchun chipta ham, ota-onaning ruxsati ham kerak. Bittasi bo'lmasa, kirgizishmaydi.",
 'В жизни так же: в кино нужен и билет, и разрешение родителей. Нет одного — не пустят.',
 'Same in life: to get into the cinema you need a ticket and your parents’ permission. Without one of them, you’re not getting in.')
```

### S2 — «Кто войдёт?»
```
C.s2.eyebrow → L3('Kim kiradi?', 'Кто войдёт?', 'Who gets in?')
C.s2.ask → L3("Kiradiganlarni belgilang, keyin tekshiring", 'Отметь, кто войдёт, потом проверь', 'Mark who gets in, then check')
C.s2.say → L3("Endi navbat sizga! Boss xonasi eshigi oldida to'rtta o'yinchi turibdi. Kod o'sha-o'sha. Qaysi biri ichkariga kiradi? Hammasini belgilang-da, tekshiring.",
 'Теперь твоя очередь! У двери комнаты босса стоят четыре игрока. Код тот же. Кто из них войдёт? Отметь всех и проверь.',
 'Your turn! Four players are standing at the boss room door. Same code. Which of them get in? Mark them all, then check.')
C.s2.rounds[1].say → L3("Endi kod boshqa: chap tomonda tanga, o'ng tomonda daraja. Tanga kamida yuzta, daraja esa ikkidan katta bo'lishi kerak. Kim kiradi?",
 'Теперь код другой: слева монеты, справа уровень. Монет нужно не меньше ста, а уровень — больше двух. Кто войдёт?',
 'Now the code is different: coins on the left, level on the right. You need at least a hundred coins and a level above two. Who gets in?')
C.s2.twin.say → L3("Yangi to'rtta o'yinchi keldi. Kod o'sha-o'sha: kim kiradi?", 'Пришли четыре новых игрока. Код тот же: кто войдёт?', 'Four new players have arrived. Same code: who gets in?')
C.s2.msgs.noKey → L3("Qarang: {n}-o'yinchida kalit yo'q, chap tomon false. «va» belgisiga ikkala tomon ham true bo'lishi kerak.",
 'Смотри: у игрока {n} нет ключа, левая сторона false. Знаку «и» нужны обе стороны true.',
 'Look: player {n} has no key, so the left side is false. The AND sign needs both sides to be true.')
C.s2.msgs.noLives → L3("Qarang: {n}-o'yinchining joni qolmagan, o'ng tomon false. Bitta false bo'lsa ham, eshik yopiq.",
 'Смотри: у игрока {n} не осталось жизней, правая сторона false. Хватит одного false — дверь закрыта.',
 'Look: player {n} has no lives left, so the right side is false. Even one false keeps the door closed.')
C.s2.msgs.fewCoins → L3("{n}-o'yinchining tangasi yuztaga yetmaydi: chap tomon false. Ikkala tomon ham true bo'lishi kerak.",
 'У игрока {n} меньше ста монет: левая сторона false. А нужны обе true.',
 'Player {n} has fewer than a hundred coins: the left side is false. Both sides need to be true.')
C.s2.msgs.lowLevel → L3("{n}-o'yinchining darajasi ikkidan katta emas: o'ng tomon false. Shuning uchun u kirmaydi.",
 'У игрока {n} уровень не больше двух: правая сторона false. Поэтому он не войдёт.',
 'Player {n}’s level isn’t above two: the right side is false. So they don’t get in.')
C.s2.msgs.edge → L3("Oz qoldi! {n}-o'yinchida aynan yuz tanga bor. Kamida yuzta kerak edi, yuz esa yetadi: chap tomon true.",
 'Почти! У игрока {n} ровно сто монет. Нужно не меньше ста, значит, ста хватает: левая сторона true.',
 'Close! Player {n} has exactly a hundred coins. You need at least a hundred, so a hundred is enough: the left side is true.')
C.s2.msgs.missed → L3("{n}-o'yinchini unutdingiz: uning ikkala tomoni ham true. U ham kiradi.",
 'Ты пропустил игрока {n}: у него обе стороны true. Он тоже войдёт.',
 'You missed player {n}: both their sides are true. They get in too.')
C.s2.msgs.none → L3("Hech kimni belgilamadingiz. Kamida bitta o'yinchi kiradi: har birini alohida tekshirib chiqing.",
 'Никто не отмечен. Хотя бы один игрок войдёт: проверь каждого по отдельности.',
 'Nobody is marked. At least one player gets in: check each one separately.')
C.s2.hints[0] → L3("Har bir o'yinchiga ikkita savol bering: oldin chap tomon, keyin o'ng tomon.", 'Задай каждому игроку два вопроса: сначала левая сторона, потом правая.', 'Ask each player two questions: the left side first, then the right.')
C.s2.hints[1] → L3("Ikkala javob ham true bo'lsa, o'yinchi kiradi. Bittasi false bo'lsa, kirmaydi.", 'Оба ответа true — игрок входит. Хоть один false — нет.', 'If both answers are true, the player gets in. If one is false, they don’t.')
C.s2.hints[2] → L3("Masalan: kalit bor, joni nolta. Chap tomon true, o'ng tomon false, natija false. Bunday o'yinchi kirmaydi.", 'Например: ключ есть, жизней ноль. Слева true, справа false, итог false. Такой игрок не войдёт.', 'For example: key yes, zero lives. Left true, right false, result false. That player doesn’t get in.')
C.s2.ok[0] → L3("To'ppa-to'g'ri! Kalit ham, jon ham faqat birinchi o'yinchida bor. Qolganlarida bittadan false bor, ular tashqarida qoldi.",
 'В точку! И ключ, и жизни есть только у первого игрока. У остальных хоть одно false, они остались снаружи.',
 'Spot on! Only player one has both the key and lives. The others each have a false, so they stayed outside.')
C.s2.ok[1] → L3("Barakalla! Birinchi va to'rtinchi o'yinchi kirdi. Aynan yuz tanga ham yetdi: kamida yuzta kerak edi.",
 'Ура! Вошли первый и четвёртый игроки. Ровно ста монет тоже хватило: нужно было не меньше ста.',
 'Hooray! Players one and four got in. Exactly a hundred coins was enough too: you needed at least a hundred.')
C.s2.twin.ok → L3("Topdingiz! Kalit ham, jon ham faqat ikkinchi o'yinchida bor.", 'Верно! И ключ, и жизни есть только у второго игрока.', 'You got it! Only player two has both the key and lives.')
```
- В RU-сообщении `missed` форма «пропустил» — по роду. Замена: «Игрок {n} не отмечен: у него обе стороны true. Он тоже войдёт.»

### S3 — показ `||` и разгадка
```
C.s3.eyebrow → L3("Do'kondagi chegirma", 'Скидка в магазине', 'Shop discount')
C.s3.ask → L3('Kuzatib turing: kimga chegirma bor?', 'Следи: кому скидка?', 'Keep watching: who gets a discount?')
C.s3.askDone → L3("||: kamida bittasi true bo'lsin", '||: хотя бы одно true', '||: at least one true')
C.s3.say → L3("Endi o'yindagi do'konga kiramiz. Uchinchi qatorda yana ikkita tik chiziq, ya'ni «yoki» belgisi turibdi. Esingizdami, men eshik yopiq qoladi, degandim? Qani, bu yerda nima bo'larkin? Kuzatib turing.",
 'Теперь заглянем в магазин игры. В третьей строке снова две черты — знак «или». Помнишь, я говорил, что дверь не откроется? Посмотрим, что будет здесь. Следи.',
 'Now let’s step into the game shop. Line three has the two bars again: the OR sign. Remember when I said the door would stay shut? Let’s see what happens here. Keep watching.')
C.s3.steps[0] → L3("Birinchi o'yinchi VIP emas: chap tomon false. Lekin tangasi bir yuz ellikta, kamida yuzta bor: o'ng tomon true. Bitta true yetdi: chegirma bor!",
 'Первый игрок не VIP: левая сторона false. Но у него сто пятьдесят монет, не меньше ста: правая сторона true. Одного true хватило: скидка есть!',
 'Player one isn’t VIP: the left side is false. But they have a hundred and fifty coins, at least a hundred: the right side is true. One true was enough: discount!')
C.s3.steps[1] → L3("Ikkinchi o'yinchi VIP: chap tomon darrov true. O'ng tomondagi savol berilmadi, yigirma tanga endi ahamiyatsiz. Chegirma bor.",
 'Второй игрок VIP: левая сторона сразу true. Вопрос справа не задавался, двадцать монет уже не важны. Скидка есть.',
 'Player two is VIP: the left side is true right away. The question on the right wasn’t asked; twenty coins don’t matter now. Discount.')
C.s3.steps[2] → L3("Uchinchi o'yinchi VIP ham, tangasi bir yuz ellikta ham. O'ng tomonni so'rashga hojat ham bo'lmadi, lekin u ham true edi. Chegirma bor! Mana, qayerda adashgan ekanman. Kodda «yoki» bittasini tanlash degani emas. U kamida bittasi true bo'lsin, degani. Ikkalasi ham bo'lsa, javob baribir ha.",
 'Третий игрок и VIP, и монет у него сто пятьдесят. Правую сторону даже не пришлось спрашивать, но и она была true. Скидка есть! Вот где я ошибся. В коде «или» — это не выбор одного. Это значит «хотя бы одно true». Есть оба — ответ всё равно да.',
 'Player three is VIP and has a hundred and fifty coins. There was no need to ask the right side, but it was true as well. Discount! So that’s where I went wrong. In code, or doesn’t mean pick one. It means at least one is true. If both are, the answer is still yes.')
C.s3.steps[3] → L3("To'rtinchi o'yinchi VIP emas, tangasi yigirmata. Ikkala tomon ham false: chegirma yo'q. «yoki» belgisi faqat shunda false beradi.",
 'Четвёртый игрок не VIP, у него двадцать монет. Обе стороны false: скидки нет. Знак «или» даёт false только в таком случае.',
 'Player four isn’t VIP and has twenty coins. Both sides are false: no discount. That’s the only case where the OR sign gives false.')
C.s3.help[0] → L3("Jadvaldagi uchinchi qatorga qarang: o'sha o'yinchida hammasi bor.", 'Посмотри на третью строку таблицы: у этого игрока есть всё.', 'Look at row three of the table: that player has everything.')
C.s3.help[1] → L3("«yoki» belgisi kamida bitta tomon true bo'lsa, true beradi. Faqat ikkala tomon ham false bo'lsagina, false bo'ladi.",
 'Знак «или» даёт true, если хоть одна сторона true. False — только если обе стороны false.',
 'The OR sign gives true if at least one side is true. It’s false only when both sides are false.')
C.s3.help[2] → L3("Hayotda ham shunday: avtobusda yo'l haqini karta bilan ham, naqd pul bilan ham to'lasa bo'ladi. Ikkalasi ham cho'ntagingizda bo'lsa, baribir ketaverasiz.",
 'В жизни так же: в автобусе можно платить картой или наличными. Есть и то и другое — всё равно поедешь.',
 'Same in life: on the bus you can pay by card or with cash. If you have both, you still get to ride.')
```

### S4 — «&& или ||?»
```
C.s4.eyebrow → L3('Qaysi belgi?', 'Какой знак?', 'Which sign?')
C.s4.ask → L3("Qoidani o'qing, keyin belgini tanlang", 'Прочитай правило и выбери знак', 'Read the rule, then pick the sign')
C.s4.say → L3("Endi qoidalarni siz yozasiz! Har safar tepada qoida turadi. Uni o'qing-da, o'zingizdan so'rang: ikkala shart ham kerakmi yoki bittasi yetadimi? Shunga qarab belgini tanlang. Keyin JavaScript to'rtta o'yinchida tekshirib ko'radi.",
 'Теперь правила пишешь ты! Каждый раз сверху стоит правило. Прочитай и спроси себя: нужны оба условия или хватит одного? По этому и выбери знак. Потом JavaScript проверит его на четырёх игроках.',
 'Now you write the rules! Each time there’s a rule at the top. Read it and ask yourself: are both conditions needed, or is one enough? Pick the sign based on that. Then JavaScript tests it on four players.')
```

Правила (`goal`, на экране; код раунда — у методиста):
```
C.s4.rounds[0].goal → L3("Boss xonasiga kalitsiz kirib bo'lmaydi. Joni qolmagan o'yinchi ham kirolmaydi.", 'В комнату босса без ключа не войти. Игрок без жизней тоже не войдёт.', 'No one gets into the boss room without a key. A player with no lives left can’t get in either.')
C.s4.rounds[0].no → L3("Qarang: joni qolmagan o'yinchi ham kirib ketdi! «yoki» belgisiga bitta true yetadi. Qoidada esa ikkala shart ham kerak.", 'Смотри: игрок без жизней тоже вошёл! Знаку «или» хватает одного true. А в правиле нужны оба условия.', 'Look: a player with no lives got in too! The OR sign is happy with one true. But the rule needs both conditions.')
C.s4.rounds[1].goal → L3("Eshikni kalit ochadi. Sehrli tosh ham ochadi. Bittasi bo'lsa yetadi.", 'Дверь открывает ключ. Волшебный камень тоже открывает. Хватит одного.', 'A key opens the door. A magic stone opens it too. One is enough.')
C.s4.rounds[1].no → L3("Qarang: sehrli toshi bor o'yinchi eshik oldida qoldi, kaliti yo'q ekan. «va» belgisi ikkalasini ham talab qiladi, bu yerda esa bittasi yetadi.", 'Смотри: игрок с волшебным камнем остался у двери, потому что у него нет ключа. Знак «и» требует оба, а здесь хватит одного.', 'Look: the player with the magic stone was left at the door because they had no key. The AND sign demands both, but here one is enough.')
C.s4.rounds[2].goal → L3("VIP o'yinchiga chegirma bor. Kamida yuz tangasi bor o'yinchiga ham chegirma bor. Ikkalasi bor o'yinchi ham chegirma oladi.", 'VIP-игроку скидка. Игроку, у которого не меньше ста монет, тоже скидка. У кого есть и то и другое — тоже скидка.', 'A VIP player gets a discount. A player with at least a hundred coins gets one too. A player with both gets one as well.')
C.s4.rounds[2].no → L3("Qarang: VIP o'yinchi chegirmasiz qoldi, chunki tangasi kam. Qoidada esa VIP bo'lishning o'zi yetadi.", 'Смотри: VIP-игрок остался без скидки, потому что у него мало монет. А по правилу хватает того, что он VIP.', 'Look: a VIP player got no discount because they had few coins. But by the rule, being VIP is enough.')
C.s4.rounds[3].goal → L3("Tungi bonus faqat kechasi beriladi. Kechasi ham darajasi beshdan katta bo'lmasa, bonus yo'q.", 'Ночной бонус дают только ночью. Но и ночью без уровня выше пятого бонуса нет.', 'The night bonus is only given at night. Even at night, there’s no bonus unless the level is above five.')
C.s4.rounds[3].no → L3("Qarang: kunduzi o'ynagan o'yinchi ham bonus oldi, darajasi baland ekan, xolos. Qoidada esa ikkala shart ham kerak.", 'Смотри: игрок, который играл днём, тоже получил бонус — просто уровень высокий. А в правиле нужны оба условия.', 'Look: a player who played in the daytime got the bonus too, just because their level is high. But the rule needs both conditions.')
```

Близнецы (тот же ответ, другая ситуация; код — моё предложение):
```
C.s4.rounds[0].twin  (isDone ¤ score >= 50 → &&)
 goal → L3("Medalni faqat darajani tugatgan o'yinchi oladi. Ochkosi ellikdan kam bo'lsa, tugatgan bo'lsa ham medal yo'q.", 'Медаль получает только тот, кто прошёл уровень. Если очков меньше пятидесяти, медали нет, даже если уровень пройден.', 'Only a player who finished the level gets a medal. With fewer than fifty points, there’s no medal even if they finished.')
 no → L3("Qarang: ochkosi kam o'yinchi ham medal oldi. Qoidada esa ikkala shart ham kerak.", 'Смотри: игрок с малым числом очков тоже получил медаль. А в правиле нужны оба условия.', 'Look: a player with a low score got a medal too. But the rule needs both conditions.')
C.s4.rounds[1].twin  (hasBoat ¤ hasBridge → ||)
 goal → L3("Daryodan qayiqda o'tsa bo'ladi. Ko'prik bo'lsa, ko'prikdan ham o'tsa bo'ladi. Bittasi yetadi.", 'Реку можно переплыть на лодке. Если есть мост, можно перейти и по мосту. Хватит одного.', 'You can cross the river by boat. If there’s a bridge, you can cross on the bridge too. One is enough.')
 no → L3("Qarang: qayig'i bor o'yinchi qirg'oqda qoldi. Bu yerda bittasi yetadi.", 'Смотри: игрок с лодкой остался на берегу. А здесь хватит одного.', 'Look: the player with a boat was left on the bank. Here one is enough.')
C.s4.rounds[2].twin  (isBirthday ¤ friends >= 10 → ||)
 goal → L3("Tug'ilgan kuni bo'lgan o'yinchiga sovg'a bor. Kamida o'nta do'sti bor o'yinchiga ham sovg'a bor. Ikkalasi bor o'yinchi ham sovg'asiz qolmaydi.", 'У кого день рождения, тот получает подарок. У кого не меньше десяти друзей — тоже. У кого есть и то и другое, тоже не останется без подарка.', 'A player with a birthday gets a gift. A player with at least ten friends gets one too. A player with both won’t miss out either.')
 no → L3("Qarang: tug'ilgan kuni bo'lgan o'yinchi sovg'asiz qoldi, do'stlari kam ekan. Qoidada esa tug'ilgan kunning o'zi yetadi.", 'Смотри: именинник остался без подарка, потому что у него мало друзей. А по правилу хватает дня рождения.', 'Look: the birthday player got no gift because they have few friends. But by the rule, the birthday alone is enough.')
C.s4.rounds[3].twin  (isHero ¤ coins >= 1000 → &&)
 goal → L3("Maxfiy qilichni faqat qahramon oladi. Qahramonga ham kamida ming tanga kerak.", 'Тайный меч получает только герой. И герою нужно не меньше тысячи монет.', 'Only a hero gets the secret sword. And even a hero needs at least a thousand coins.')
 no → L3("Qarang: qahramon bo'lmagan o'yinchi ham qilich oldi, tangasi ko'p ekan, xolos. Qoidada esa ikkala shart ham kerak.", 'Смотри: игрок, который не герой, тоже получил меч — просто монет много. А в правиле нужны оба условия.', 'Look: a player who isn’t a hero got the sword too, just because they have lots of coins. But the rule needs both conditions.')
```
```
C.s4.hints[0] → L3("Qoidani yana o'qing: ikkala shart ham kerakmi yoki bittasi yetadimi?", 'Прочитай правило ещё раз: нужны оба условия или хватит одного?', 'Read the rule again: are both conditions needed, or is one enough?')
C.s4.hints[1] → L3("Ikkalasi ham kerak bo'lsa, «va» belgisi. Bittasi yetsa, «yoki» belgisi.", 'Нужны оба — знак «и». Хватит одного — знак «или».', 'If both are needed, the AND sign. If one is enough, the OR sign.')
C.s4.hints[2] → L3("Masalan: yomg'ir yog'sa ham, qor yog'sa ham soyabon olaman. Bittasi yetadi, demak «yoki» belgisi. Endi qoidangizni xuddi shunday o'qing.", 'Например: зонт беру и в дождь, и в снег. Хватит одного — значит, знак «или». Теперь так же прочитай своё правило.', 'For example: I take an umbrella when it rains, and when it snows. One is enough, so it’s the OR sign. Now read your rule the same way.')
C.s4.right → [L3("To'g'ri!", 'Верно!', 'Right!'), L3('Topdingiz!', 'Точно!', 'You got it!'), L3('Xuddi shunday!', 'Именно!', 'Exactly!'), L3("Zo'r!", 'Супер!', 'Awesome!')]
C.s4.ok → L3("Qoyil! Har bir qoidada o'zingizga bitta savol berdingiz: ikkalasi ham kerakmi yoki bittasi yetadimi. Belgi shunga qarab tanlanadi.", 'Здорово! В каждом правиле ты задавал себе один вопрос: нужны оба или хватит одного. По нему и выбирается знак.', 'Nice! For every rule you asked yourself one question: are both needed, or is one enough? That’s how you choose the sign.')
```
- В RU-тексте `C.s4.ok` «задавал» — форма рода. Замена: «В каждом правиле один вопрос: нужны оба или хватит одного. По нему и выбирается знак.»

### Общие сообщения ввода S5, S6, S8 (`C.cm`)
```
C.cm.empty → L3("Bo'sh joyga shart yozing.", 'Впиши условие в пропуск.', 'Type the condition into the gap.')
C.cm.cyr → L3("Kodda rus harflari bor. Kod faqat lotin harflari bilan yoziladi.", 'В коде есть русские буквы. Код пишется только латиницей.', 'There are Russian letters in the code. Code is written in Latin letters only.')
C.cm.assign → L3("Bitta tenglik belgisi qutiga soladi, solishtirmaydi. Bu yerda solishtirish kerak.", 'Один знак равно кладёт в коробку, а не сравнивает. Здесь нужно сравнение.', 'One equals sign puts into a box; it doesn’t compare. Here you need a comparison.')
C.cm.amp → L3("Bitta belgi yetmaydi: ikkita bir xil belgi ketma-ket kerak. Tugmalar qatoridan oling.", 'Одного значка мало: нужны два одинаковых подряд. Возьми из ряда клавиш.', 'One sign isn’t enough: you need two of the same in a row. Take it from the key row.')
C.cm.word → L3("JavaScript so'zni tushunmaydi, inglizchasini ham. Unga belgi kerak: tugmalar qatoridan oling.", 'JavaScript не понимает слово, даже английское. Ему нужен знак: возьми из ряда клавиш.', 'JavaScript doesn’t understand words here, not even English ones. It needs a sign: take it from the key row.')
C.cm.half → L3("O'ng tomonda quti nomi yo'q. Har bir tomon to'liq savol bo'ladi: quti nomi, belgi, son. Quti nomini yana bir marta yozing.", 'Справа нет имени коробки. Каждая сторона — полный вопрос: имя коробки, знак, число. Напиши имя коробки ещё раз.', 'There’s no box name on the right. Each side is a full question: box name, sign, number. Write the box name again.')
C.cm.name → L3("Bunday quti yo'q. Xotiradagi quti nomlariga qarang: harflari xuddi shunday bo'lsin.", 'Такой коробки нет. Посмотри на имена в «Памяти»: буквы должны совпадать.', 'There’s no such box. Look at the names in Memory: the letters must match exactly.')
C.cm.syntax → L3("Konsolda qizil xabar chiqdi: JavaScript shartni tushunmadi. Har bir tomonni tekshiring: quti nomi, belgi, son.", 'В консоли красное сообщение: JavaScript не понял условие. Проверь каждую сторону: имя коробки, знак, число.', 'There’s a red message in the console: JavaScript didn’t understand the condition. Check each side: box name, sign, number.')
```

### S5 — промежуток
```
C.s5.eyebrow → L3('Bonus sandiq', 'Бонусный сундук', 'Bonus chest')
C.s5.ask → L3('Shartni yozing va ishga tushiring', 'Впиши условие и запусти', 'Type the condition and run it')
C.s5.goal → L3("Qoida: bonus sandiq faqat 10-darajadan 20-darajagacha. 10 ham, 20 ham kiradi.", 'Правило: бонусный сундук — только с 10-го по 20-й уровень. 10 и 20 тоже считаются.', 'Rule: the bonus chest is only for levels 10 to 20. 10 and 20 count too.')
C.s5.ph → L3('shart', 'условие', 'condition')
C.s5.example → L3('x >= 1 && x <= 5', 'x >= 1 && x <= 5', 'x >= 1 && x <= 5')
C.s5.say → L3("Endi qiyinroq! Bonus sandiq faqat o'ninchi darajadan yigirmanchi darajagacha chiqsin. O'n ham, yigirma ham kiradi. Qavs ichiga shartni o'zingiz yozing. Tugmalar qatoridagi belgilar yordam beradi.",
 'Теперь посложнее! Бонусный сундук должен выпадать только с десятого по двадцатый уровень. Десять и двадцать тоже считаются. Впиши условие в скобки сам. Значки в ряду клавиш помогут.',
 'Now something harder! The bonus chest should drop only from level ten to level twenty. Ten and twenty count too. Write the condition in the brackets yourself. The signs in the key row will help.')
C.s5.msgs.chain → L3("Qarang: daraja yigirma besh bo'lganda ham sandiq chiqdi! Ikki belgini bitta savolga tizib bo'lmaydi. Ikkita alohida savol kerak.", 'Смотри: на уровне двадцать пять сундук тоже выпал! Два знака в один вопрос не выстроишь. Нужны два отдельных вопроса.', 'Look: the chest dropped at level twenty-five too! You can’t chain two signs into one question. You need two separate questions.')
C.s5.msgs.or → L3("Daraja {n} bo'lganda ham sandiq chiqdi. «yoki» belgisiga bitta tomon true bo'lsa yetadi. Bu yerda esa ikkala chegara ham bajarilishi kerak.", 'На уровне {n} сундук тоже выпал. Знаку «или» хватает одной стороны true. А здесь должны выполняться обе границы.', 'At level {n} the chest dropped too. The OR sign is happy with one true side. Here both limits must hold.')
C.s5.msgs.one → L3("Daraja {n} bo'lganda ham sandiq chiqdi. Bitta savol yetmaydi: ikkinchi chegara ham kerak.", 'На уровне {n} сундук тоже выпал. Одного вопроса мало: нужна вторая граница.', 'At level {n} the chest dropped too. One question isn’t enough: you need the second limit.')
C.s5.msgs.edge → L3("Oz qoldi! Daraja aynan {n} bo'lganda natija boshqacha chiqdi. Qoidaga ko'ra o'n ham, yigirma ham kiradi.", 'Почти! Ровно на уровне {n} вышло не то. По правилу десять и двадцать тоже считаются.', 'Close! At exactly level {n} the result came out wrong. By the rule, ten and twenty count too.')
C.s5.msgs.never → L3("Bonus sandiq hech qaysi darajada chiqmadi: bu shart hech qachon true bo'lmaydi. Chegaralar qaysi tomonga qaraganini tekshiring.", 'Бонусный сундук не выпал ни на одном уровне: это условие никогда не станет true. Проверь, куда смотрят знаки у границ.', 'The bonus chest didn’t drop at any level: this condition can never be true. Check which way the signs at the limits point.')
C.s5.msgs.wrong → L3("Daraja {n} bo'lganda «{need}» degan xabar kerak edi, lekin «{got}» degan xabar chiqdi.", 'На уровне {n} нужно было «{need}», а вышло «{got}».', 'At level {n} it should say {need}, but it said {got}.')
C.s5.hints[0] → L3("Ikkita chegara kerak: biri pastda, biri tepada.", 'Нужны две границы: снизу и сверху.', 'You need two limits: one at the bottom, one at the top.')
C.s5.hints[1] → L3("Ikki savolni «va» belgisi ulaydi. Har bir savolda quti nomi, belgi va son turadi.", 'Два вопроса соединяет знак «и». В каждом вопросе — имя коробки, знак и число.', 'The AND sign joins the two questions. Each question has a box name, a sign and a number.')
C.s5.hints[2] → L3("Namunaga qarang: x birdan beshgacha bo'lgan shart. Xuddi shunday, o'z quti nomingiz va sonlaringiz bilan yozing.", 'Посмотри на образец: условие «x от одного до пяти». Напиши так же, со своей коробкой и своими числами.', 'Look at the example: a condition for x from one to five. Write yours the same way, with your box and your numbers.')
C.s5.ok → L3("Juda zo'r! Daraja to'qqiz va yigirma bir bo'lganda sandiq yo'q, o'ndan yigirmagacha esa bor. O'n ham, yigirma ham kirdi.", 'Супер! На девятом и двадцать первом уровне сундука нет, а с десятого по двадцатый — есть. Десять и двадцать тоже вошли.', 'Brilliant! No chest at levels nine and twenty-one, but there is one from ten to twenty. Ten and twenty made it in too.')
```
Порядок причин — как у методиста. `half` и `syntax` берутся из `C.cm`, `empty` и `name` встают перед `syntax`.

### S6 — конец игры
```
C.s6.eyebrow → L3("O'yin tugashi", 'Конец игры', 'End of the game')
C.s6.ask → L3('Shartni yozing va ishga tushiring', 'Впиши условие и запусти', 'Type the condition and run it')
C.s6.goal → L3("Qoida: jon nolga tushsa, o'yin tugaydi. Vaqt nolga tushsa ham, o'yin tugaydi.", 'Правило: когда жизней 0, игра окончена. Когда времени 0 — тоже.', 'Rule: when lives hit 0, the game is over. When time hits 0, it’s over too.')
C.s6.ph → L3('shart', 'условие', 'condition')
C.s6.example → L3('coins === 0 || gems === 0', 'coins === 0 || gems === 0', 'coins === 0 || gems === 0')
C.s6.say → L3("Har qanday o'yin bir kun tugaydi. Qoidani o'qing: mening o'yinim qachon tugaydi? Shartni o'zingiz yozing-da, ishga tushiring.", 'Любая игра когда-нибудь кончается. Прочитай правило: когда кончается моя игра? Напиши условие сам и запусти.', 'Every game ends someday. Read the rule: when does my game end? Write the condition yourself and run it.')
C.s6.msgs.bare → L3("Qarang: jon ham, vaqt ham bor, lekin «O'yin tugadi» degan xabar chiqdi! Bir tomonda faqat quti nomi turibdi, bu savol emas. Uni to'liq so'rang: quti nomi, belgi, son.", 'Смотри: и жизни, и время есть, а вышло «Игра окончена»! С одной стороны стоит только имя коробки — это не вопрос. Спроси полностью: имя коробки, знак, число.', 'Look: there are lives and time left, but it said Game over! One side has only a box name, and that isn’t a question. Ask it in full: box name, sign, number.')
C.s6.msgs.and → L3("Jon nolga tushdi, lekin «Davom etamiz» degan xabar chiqdi. «va» belgisi ikkala holatni ham kutadi. Qoidada esa bittasi yetadi.", 'Жизней ноль, а вышло «Играем дальше». Знак «и» ждёт оба случая. А по правилу хватает одного.', 'Lives are at zero, but it said Keep playing. The AND sign waits for both cases. But by the rule, one is enough.')
C.s6.msgs.flip → L3("Teskarisi chiqdi: jon ham, vaqt ham bor, lekin o'yin tugadi. Bu shart «o'yin davom etadi» degan qoidaga mos keladi.", 'Вышло наоборот: и жизни, и время есть, а игра окончена. Это условие подходит для правила «игра продолжается».', 'It came out backwards: there are lives and time left, but the game ended. This condition fits the rule the game goes on.')
C.s6.msgs.one → L3("Jon {l}, vaqt {t} bo'lganda ham o'yin tugashi kerak edi. Faqat bitta holat tekshirilyapti: ikkinchisini ham qo'shing.", 'При жизнях {l} и времени {t} игра тоже должна кончиться. Проверяется только один случай: добавь второй.', 'With lives at {l} and time at {t}, the game should end too. Only one case is checked: add the second.')
C.s6.msgs.wrong → L3("Jon {l}, vaqt {t} bo'lganda «{need}» degan xabar kerak edi, lekin «{got}» degan xabar chiqdi.", 'При жизнях {l} и времени {t} нужно было «{need}», а вышло «{got}».', 'With lives at {l} and time at {t}, it should say {need}, but it said {got}.')
C.s6.hints[0] → L3("O'yin ikki holatda tugaydi. Ikkalasi birga bo'lishi shartmi yoki bittasi yetadimi?", 'Игра кончается в двух случаях. Нужны оба сразу или хватит одного?', 'The game ends in two cases. Do both have to happen, or is one enough?')
C.s6.hints[1] → L3("Bittasi yetsa, «yoki» belgisi kerak. Har bir tomon to'liq savol bo'ladi: quti nomi, belgi, son.", 'Хватит одного — нужен знак «или». Каждая сторона — полный вопрос: имя коробки, знак, число.', 'If one is enough, you need the OR sign. Each side is a full question: box name, sign, number.')
C.s6.hints[2] → L3("Namunada ham ikki holat bor: tanga tugasa, olmos tugasa. Bittasi yetadi. Xuddi shunday, o'z qutilaringiz bilan yozing.", 'В образце тоже два случая: кончились монеты, кончились кристаллы. Хватит одного. Напиши так же, со своими коробками.', 'The example has two cases too: coins run out, gems run out. One is enough. Write yours the same way, with your boxes.')
C.s6.ok → L3("Ajoyib! Jon tugasa ham, vaqt tugasa ham o'yin tugadi. Ikkalasi ham qolgan bo'lsa, o'yin davom etadi.", 'Отлично! Кончились жизни или время — игра окончена. Есть и то и другое — играем дальше.', 'Great! When lives or time run out, the game is over. With both left, the game goes on.')
```
В RU-тексте `C.s6.ok` «или» стоит в своём прямом смысле, после разгадки это нормально.

### S7 — найди и почини
```
C.s7.eyebrow → L3('Buzuq qoida', 'Сломанное правило', 'Broken rule')
C.s7.ask → L3("Buzuq qatorni bosing, keyin tuzatishni tanlang", 'Нажми сломанную строку, потом выбери исправление', 'Tap the broken line, then pick the fix')
C.s7.askFix → L3("To'g'ri tuzatishni tanlang", 'Выбери верное исправление', 'Pick the right fix')
C.s7.say → L3("Men boss xonasi qoidasini yozgandim: kalit ham, jon ham kerak. Lekin kaliti yo'q o'yinchi ham kirib ketyapti! Buzuq qatorni toping-da, tuzating.", 'Я написал правило для комнаты босса: нужны и ключ, и жизни. А игрок без ключа всё равно проходит! Найди сломанную строку и почини.', 'I wrote the rule for the boss room: you need the key and lives. But a player with no key still gets in! Find the broken line and fix it.')
C.s7.r2say → L3("Endi sandiq kodi buzildi. Konsol qizarib ketdi, «Tekshiramiz» degan xabar ham chiqmadi. Qizil xabarni o'qing-da, buzuq qatorni toping.", 'Теперь сломался код сундука. Консоль покраснела, и даже «Проверяем» не появилось. Прочитай красное сообщение и найди сломанную строку.', 'Now the chest code is broken. The console turned red, and even Checking didn’t appear. Read the red message and find the broken line.')
C.s7.rounds[0].why → L3("Mana, sabab: «yoki» belgisi bitta shart bilan ham o'tkazib yuboradi. Bu yerda esa ikkalasi ham kerak edi. Endi kaliti yo'q o'yinchi eshik oldida qoldi.", 'Вот в чём дело: знак «или» пропускает и с одним условием. А здесь нужны были оба. Теперь игрок без ключа остался у двери.', 'Here’s the reason: the OR sign lets you through with just one condition. But here both were needed. Now the player with no key stays at the door.')
C.s7.rounds[0].fixNo.lives3 → L3("Kaliti yo'q o'yinchi yana kirib ketdi. Son o'zgardi, lekin belgi o'sha-o'sha: bitta true hali ham yetadi.", 'Игрок без ключа снова прошёл. Число поменялось, а знак тот же: одного true всё ещё хватает.', 'The player with no key got in again. The number changed, but the sign is the same: one true is still enough.')
C.s7.rounds[0].fixNo.same → L3("Yana kirib ketdi! hasKey yoniga uchta teng belgisi qo'shildi, lekin ikki shart orasidagi belgi o'zgarmadi.", 'Снова прошёл! К hasKey добавились три знака равно, а знак между условиями остался прежним.', 'They got in again! Three equals signs were added next to hasKey, but the sign between the conditions didn’t change.')
C.s7.rounds[0].wrongLine → L3("Bu qator joyida. Kim kirib ketganiga, keyin shart qatoriga qarang.", 'Эта строка в порядке. Посмотри, кто прошёл, потом на строку с условием.', 'This line is fine. See who got in, then look at the condition line.')
C.s7.rounds[0].hint1 → L3("Kim behuda kirib ketdi? Uning nimasi yo'q?", 'Кто прошёл зря? Чего у него нет?', 'Who got in when they shouldn’t have? What are they missing?')
C.s7.rounds[0].hint2 → L3("Bu qoidada ikkala shart ham kerak. Belgi shunga mosmi?", 'В этом правиле нужны оба условия. Подходит ли знак?', 'This rule needs both conditions. Does the sign fit?')
C.s7.rounds[1].why → L3("O'ng tomonda quti nomi yo'q edi, shuning uchun JavaScript kodni tushunmadi. Bunday xatoda birorta qator ham ishlamaydi, hatto «Tekshiramiz» ham. Endi har ikki tomonda to'liq savol bor.", 'Справа не было имени коробки, поэтому JavaScript не понял код. При такой ошибке не работает ни одна строка, даже «Проверяем». Теперь с обеих сторон полный вопрос.', 'There was no box name on the right, so JavaScript didn’t understand the code. With an error like this, no line runs, not even Checking. Now both sides are full questions.')
C.s7.rounds[1].fixNo.chain → L3("Konsol endi qizarmadi, lekin sandiq har qanday darajada chiqyapti. Ikki belgini bitta savolga tizib bo'lmaydi: ikkita alohida savol kerak.", 'Консоль больше не красная, но сундук выпадает на любом уровне. Два знака в один вопрос не выстроишь: нужны два отдельных вопроса.', 'The console isn’t red anymore, but the chest drops at any level. You can’t chain two signs into one question: you need two separate questions.')
C.s7.rounds[1].fixNo.or → L3("Endi sandiq har qanday darajada chiqyapti: «yoki» belgisiga bitta chegara yetadi. Bu yerda esa ikkalasi ham kerak.", 'Теперь сундук выпадает на любом уровне: знаку «или» хватает одной границы. А здесь нужны обе.', 'Now the chest drops at any level: the OR sign is happy with one limit. Here both are needed.')
C.s7.rounds[1].wrongLine → L3("Bu qator joyida. Konsoldagi qizil xabarga qarang: u qaysi qatorni ko'rsatyapti?", 'Эта строка в порядке. Посмотри на красное сообщение в консоли: какую строку оно называет?', 'This line is fine. Look at the red message in the console: which line does it point to?')
C.s7.below → дословно C.s7.below урока 11 (для нажатия на строку 3 в раунде 2)
C.s7.rounds[1].hint1 → L3("Konsoldagi qizil xabar qaysi qatorni ko'rsatyapti?", 'Какую строку называет красное сообщение в консоли?', 'Which line does the red message in the console point to?')
C.s7.rounds[1].hint2 → L3("O'ng tomonga qarang: unda to'liq savol bormi? Quti nomi, belgi, son.", 'Посмотри на правую сторону: там полный вопрос? Имя коробки, знак, число.', 'Look at the right side: is it a full question? Box name, sign, number.')
C.s7.hint3Line → L3("Yonib turgan qatorni bosing.", 'Нажми подсвеченную строку.', 'Tap the highlighted line.')
C.s7.hint3 → L3("Yonib turgan tuzatishni tanlang.", 'Выбери подсвеченное исправление.', 'Pick the highlighted fix.')
C.s7.right → [L3("Ana, o'sha qator!", 'Вот она!', 'There it is!'), L3('Qoyil!', 'Здорово!', 'Nice!')]
C.s7.ok → L3("Mana, tuzaldi! Boss xonasiga endi kalitsiz kirib bo'lmaydi, bonus sandiq esa faqat o'ninchidan yigirmanchi darajagacha chiqadi.", 'Вот, исправлено! В комнату босса теперь без ключа не войти, а бонусный сундук выпадает только с десятого по двадцатый уровень.', 'There, fixed! Now no one gets into the boss room without a key, and the bonus chest drops only from level ten to twenty.')
```

### S8 — своё правило
```
C.s8.eyebrow → L3("O'z qoidangiz", 'Своё правило', 'Your own rule')
C.s8.ask → L3("Boss xonasi uchun o'z shartingizni yozing", 'Напиши своё условие для комнаты босса', 'Write your own condition for the boss room')
C.s8.ph → L3('shart', 'условие', 'condition')
C.s8.example → L3('coins >= 50 && lives > 1', 'coins >= 50 && lives > 1', 'coins >= 50 && lives > 1')
C.s8.checklist[0] → L3("Ikki tomon, orasida && yoki ||", 'Две стороны, между ними && или ||', 'Two sides joined by && or ||')
C.s8.checklist[1] → L3("Har bir tomon to'liq savol: lives > 1 kabi. hasKey o'zi ham bo'ladi", 'Каждая сторона — полный вопрос, как lives > 1. hasKey можно и само по себе', 'Each side is a full question, like lives > 1. hasKey works on its own')
C.s8.checklist[2] → L3("To'rt o'yinchidan kimdir kiradi, kimdir kirmaydi", 'Из четырёх кто-то проходит, а кто-то нет', 'Of the four, someone gets in and someone doesn’t')
C.s8.say → L3("Endi siz o'yin ustasisiz! Boss xonasiga kimni kiritasiz? Kalit, jon, tanga: qaysi ikkitasi muhim, o'zingiz hal qiling. Ikki shartni belgilardan biri bilan ulang-da, ishga tushiring. Namuna yo'q, qoida sizniki.",
 'Теперь ты мастер игры! Кого пустишь в комнату босса? Ключ, жизни, монеты: какие два важнее, решай сам. Соедини два условия одним из знаков и запусти. Образца нет, правило твоё.',
 'Now you’re the game master! Who do you let into the boss room? Key, lives, coins: you decide which two matter. Join two conditions with one of the signs and run it. No example this time: the rule is yours.')
C.s8.msgs.bare → L3("Bir tomonda faqat quti nomi turibdi, bu savol emas. Unga belgi va son qo'shing. Faqat hasKey o'zi savol bo'la oladi.", 'С одной стороны только имя коробки — это не вопрос. Добавь знак и число. Сам по себе вопросом может быть только hasKey.', 'One side has only a box name, and that isn’t a question. Add a sign and a number. Only hasKey can be a question on its own.')
C.s8.msgs.always → L3("Hamma kirib ketdi: bu qoida hech kimni to'xtatmadi. Shartni qattiqroq qiling.", 'Прошли все: правило никого не остановило. Сделай условие строже.', 'Everyone got in: the rule stopped no one. Make the condition stricter.')
C.s8.msgs.never → L3("Hech kim kirmadi: bu qoida hammani to'xtatdi. Shartni yumshoqroq qiling.", 'Не прошёл никто: правило остановило всех. Сделай условие мягче.', 'No one got in: the rule stopped everyone. Make the condition gentler.')
C.s8.msgs.single → L3("Bu bitta savol. Unga ikkinchi tomonni belgilardan biri bilan qo'shing.", 'Это один вопрос. Добавь вторую сторону через один из знаков.', 'That’s one question. Add a second side with one of the signs.')
C.s8.hints[0] → L3("Boss uchun nima muhim? Kalit, jon, tangadan ikkitasini tanlang.", 'Что важно для босса? Выбери два: ключ, жизни, монеты.', 'What matters for the boss? Pick two of key, lives and coins.')
C.s8.hints[1] → L3("Ikkalasi ham kerak bo'lsa, «va» belgisi. Bittasi yetsa, «yoki» belgisi.", 'Нужны оба — знак «и». Хватит одного — знак «или».', 'If both are needed, the AND sign. If one is enough, the OR sign.')
C.s8.hints[2] → L3("Namunaga qarang: tanga kamida ellikta, jon esa bittadan ko'p. Uni o'zgartirib, o'zingiznikini yozing.", 'Посмотри на образец: монет не меньше пятидесяти, а жизней больше одной. Измени его и напиши своё.', 'Look at the example: at least fifty coins, and more than one life. Change it and write your own.')
C.s8.ok → L3("Zo'r! Qoidangiz to'rt o'yinchidan {n} nafarini boss xonasiga kiritdi. Jadvalga qarang: har bir o'yinchiga qaysi tomon qanday javob berdi?", 'Супер! Из четырёх игроков твоё правило пропустило к боссу: {n}. Посмотри на таблицу: как ответила каждая сторона для каждого игрока?', 'Awesome! Your rule let {n} of the four players into the boss room. Look at the table: how did each side answer for each player?')
```
- `cyr`, `assign`, `amp`, `word`, `half`, `syntax`, `name`, `empty` — из `C.cm`.
- `half` в S8 бывает и слева (`> 50 && hasKey`). Если движок отличает сторону, нужен второй текст. `C.cm.halfL` = как `half`, но «Chap tomonda» / «Слева» / "on the left".

### E2 — итог
```
C.e2.eyebrow → L3('Xulosa', 'Итог', 'Summary')
C.e2.ask → L3('&& va ||: VA hamda YOKI', 'И и ИЛИ: && и ||', 'AND and OR: && and ||')
C.e2.roles.and → L3("&&: ikkalasi ham true bo'lsa, true", '&&: true, только если обе true', '&&: true only if both are true')
C.e2.roles.or → L3("||: kamida bittasi true bo'lsa, true", '||: true, если хоть одна true', '||: true if at least one is true')
C.e2.roles.full → L3("Har bir tomon to'liq savol", 'Каждая сторона — полный вопрос', 'Each side is a full question')
C.e2.roles.range → L3('Oraliq: level >= 10 && level <= 20', 'Промежуток: level >= 10 && level <= 20', 'Range: level >= 10 && level <= 20')
C.e2.say[k:'riddle'] → L3("Esingizdami, men ikkalasi bor bo'lsa, eshik yopiq qoladi, degandim? Adashibman! Kodda «yoki» bittasini tanlash degani emas. U kamida bittasi true bo'lsin, degani. Ikkalasi ham bo'lsa, eshik baribir ochiladi.",
 'Помнишь, я говорил, что если есть и то и другое, дверь не откроется? Я ошибся! В коде «или» — это не выбор одного. Это значит «хотя бы одно true». Есть оба — дверь всё равно откроется.',
 'Remember when I said the door would stay shut if I had both? I was wrong! In code, or doesn’t mean pick one. It means at least one is true. With both, the door still opens.')
C.e2.say[k:'and'] → L3("«va» belgisi ikki savolni ulaydi. Natija faqat ikkalasi ham true bo'lganda true bo'ladi. Chap tomon false bo'lsa, o'ng tomondagi savol berilmaydi.",
 'Знак «и» соединяет два вопроса. Итог true, только когда оба true. Если слева false, вопрос справа не задаётся.',
 'The AND sign joins two questions. The result is true only when both are true. If the left side is false, the question on the right isn’t asked.')
C.e2.say[k:'or'] → L3("«yoki» belgisiga bitta true yetadi. Natija faqat ikkala tomon ham false bo'lganda false bo'ladi.",
 'Знаку «или» хватает одного true. Итог false, только когда обе стороны false.',
 'The OR sign needs just one true. The result is false only when both sides are false.')
C.e2.say[k:'full'] → L3("Har bir tomon to'liq savol bo'ladi: quti nomi, belgi, son. Oraliqda quti nomi ikki marta yoziladi.",
 'Каждая сторона — полный вопрос: имя коробки, знак, число. В промежутке имя коробки пишется дважды.',
 'Each side is a full question: box name, sign, number. In a range, the box name is written twice.')
C.e2.say[k:'own'] → L3("Mana, sizning qoidangiz va uning jadvali. Endi o'yinimga qoidalarni siz ham yoza olasiz!",
 'Вот твоё правило и его таблица. Теперь ты тоже можешь писать правила для моей игры!',
 'Here’s your rule and its table. Now you can write rules for my game too!')
C.e2.say[k:null] → L3("Barakalla! Endi dasturingiz bir nechta shartni birga tekshira oladi. Lekin bir xil kodni har safar qaytadan yozish zerikarli-ku. Bir marta yozib, keyin xohlagancha chaqirsa bo'lmaydimi? Keyingi darsda bilib olamiz!",
 'Ура! Теперь твоя программа умеет проверять несколько условий сразу. Но писать один и тот же код каждый раз заново скучно. А можно написать один раз и потом вызывать сколько хочешь? Узнаем на следующем уроке!',
 'Hooray! Now your program can check several conditions at once. But writing the same code over and over is boring. Could we write it once and then call it as often as we like? We’ll find out next lesson!')
```

## 4. Правки, которые меняют механику (на подтверждение методисту)

**A. Нет подстановок {side} и {missing}.** С ними код попал бы в голос.
- S2: `oneSide` делится на четыре ключа: `noKey`, `noLives`, `fewCoins`, `lowLevel`. Какой выбрать, решает игрок — первая лишняя карточка. {n} — номер карточки.
- S4: у раунда два варианта, значит, неверный ответ один. Нужен один `no` на раунд и на близнеца, без {n}. Таблица и так показывает, кто прошёл.

**B. S6.** Вместо {n} — пара {l} и {t} (жизни и время из первого упавшего прогона).

**C. Строки интерфейса.**
- Новый `UI.falsy` («false kabi») — для `lives` при 0 в S6 и S8.
- Новые `UI.passed` и `UI.stayed` — для карточек S2 после проверки.

**D. Плашка `range` в E2.** Полная запись `level >= 10 && level <= 20`, а не «>= 10 && <= 20».

**E. S7, раунд 2.** Вместо нового `notRun` — общий `below` из урока 11. Подсказки 1–2 — по раундам (`rounds[i].hint1`, `hint2`), третья — подсветка, как в уроке 11.

**F. Общие сообщения ввода `C.cm` для S5, S6, S8.**
- Добавлены `empty` и `name` (неизвестная коробка, ReferenceError).
- Если движок отличает сторону, где `half`, нужен `halfL`.
- `word` срабатывает и на `va`, `yoki`, `and`, `or`. Слово ученика не звучит, поэтому sayHide не нужен.

**Ещё проверить исполнителю.** Чтобы в речи нигде не было «katta yoki teng» и «kichik yoki teng», везде «kamida» и «ko'pi bilan». В текстах выше так и есть.