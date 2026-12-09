Редактор узбекского · Область: Урок 39 JS «Случайные числа: Math.random и Math.floor» (`lessons/javascript/23q1-sluchajnye-znacheniya.jsx`, n: 23, часть 1), шаг 2 «В0»
Запуск: 07.12.2026 · Версия: тексты к `urok-39/01-metodist.md` v1. Без агентов, кратко.

## 1. Ответы методисту
1. **META** — «39-dars. Tasodifiy sonlar: Math.random va Math.floor».
2. **Округлить вниз** — «pastga yaxlitlaydi» / «округляет вниз» / “rounds down”; пояснение — «kasr qismini tashlab yuboradi» (одной фразой в S1).
3. **Дробные в речи** — «kasr son», «noldan birgacha»; цифры дроби не звучат.

## 2. Замечания
1. **H2:** первая фраза — мост 38 дословно; вторая — «Bunga tayyor buyruq bor — Math.random.»; конец — «Siz qanday son kutyapsiz?».
2. **«Hech chiqmadi»** на полосе — правда только для 100 прогонов; точная мысль в речи — «bo'lmaydi»: «bir hech qachon chiqmaydi».
3. **Монетка S4** — «Gerb» / «Raqam» (uz), «Орёл» / «Решка», “Heads” / “Tails”.
4. **E1** — часть 1: «Keyingi dars: …», в речи «keyingi darsda».
5. **«xato», «chaqiruv», «ya'ni»** — нет.

## 3. Тексты

### META, UI, OUT
```
META.lessonTitle → L3("39-dars. Tasodifiy sonlar: Math.random va Math.floor", 'Урок 39. Случайные числа: Math.random и Math.floor', 'Lesson 39. Random numbers: Math.random and Math.floor')
UI.next → L3("Tasodif bilan mini-o'yinlar", 'Мини-игры со случайностью', 'Mini-games with randomness')
UI.rolls → L3("100 marta", '100 раз', '100 times')
UI.minMax → L3("eng kichigi {a} · eng kattasi {b}", 'самое маленькое {a} · самое большое {b}', 'smallest {a} · largest {b}')
UI.never → L3("{n} — hech chiqmadi", '{n} — ни разу', '{n}: never')
UI.fracs → L3("kasr sonlar", 'дробные числа', 'fractions')
UI.always → L3("doim {n}", 'всегда {n}', 'always {n}')
OUT.lucky → L3("Omad!", 'Удача!', 'Lucky!')
OUT.heads → L3("Gerb", 'Орёл', 'Heads') · OUT.tails → L3("Raqam", 'Решка', 'Tails')
OUT.chest → `Sandiqdan ${prize} tanga!` / `Из сундука ${prize} монет!` / `${prize} coins from the chest!`
OUT.open → L3("Ochish", 'Открыть', 'Open') · OUT.throw → L3("Tashlash", 'Бросить', 'Roll')
```

### H2
```
C.h2.say[0] → L3("Kompyuter o'zi son tanlay oladimi — har safar boshqasini? Bunga tayyor buyruq bor — Math.random. Menimcha, u birdan o'ngacha butun son beradi. Siz qanday son kutyapsiz?",
 'Может ли компьютер сам выбрать число — каждый раз другое? Для этого есть готовая команда — Math.random. По-моему, она даёт целое число от одного до десяти. А ты какое число ждёшь?',
 'Can the computer pick a number by itself, a different one each time? There’s a ready-made command for that: Math.random. I think it gives a whole number from one to ten. What number do you expect?')
C.h2.right → L3("Topdingiz: kasr son.", 'Верно: дробное число.', 'Right: a fraction.')
C.h2.wrong → L3("Konsolda kasr son chiqdi.", 'В консоли — дробное число.', 'The console shows a fraction.')
C.h2.say[1] → L3("Kasr son! Yana bosamiz — boshqa kasr. Men butun son kutgandim.", 'Дробное! Запустим ещё — другое дробное. А я ждал целое.', 'A fraction! Run it again: a different fraction. I expected a whole number.')
C.h2.askDone → L3("Topishmoq: Math.random qanday son beradi?", 'Загадка: какое число даёт Math.random?', 'Riddle: what kind of number does Math.random give?')
```

### S1
```
C.s1.say → L3("Keling, yuz marta ishga tushiramiz va qarab chiqamiz.", 'Запустим сто раз и посмотрим.', 'Let’s run it a hundred times and look.')
C.s1.riddle → L3("Mana gap nimada! Math.random har safar noldan birgacha kasr son beradi. Nol chiqishi mumkin, bir esa hech qachon chiqmaydi. Butun son emas — lekin undan butunini yasaymiz.",
 'Вот в чём дело! Math.random каждый раз даёт дробное число от нуля до единицы. Ноль может выпасть, а единица — никогда. Не целое — но из него мы сделаем целое.',
 'That’s it! Math.random gives a fraction from zero to one every time. Zero can come up, but one never does. It isn’t a whole number, but we’ll make a whole number from it.')
C.s1.steps[0] → L3("Oltiga ko'paytiramiz — endi kasr sonlar noldan oltigacha. Olti ham chiqmaydi.", 'Умножим на шесть — теперь дробные от нуля до шести. Шесть тоже не выпадает.', 'Multiply by six: now the fractions run from zero to six. Six never comes up either.')
C.s1.steps[1] → L3("Math.floor pastga yaxlitlaydi — kasr qismini tashlab yuboradi. Endi butun sonlar: noldan beshgacha.", 'Math.floor округляет вниз — отбрасывает дробную часть. Теперь целые: от нуля до пяти.', 'Math.floor rounds down: it drops the fraction part. Now they’re whole numbers, zero to five.')
C.s1.steps[2] → L3("Bitta qo'shamiz — birdan oltigacha. Mana o'yin kubigi!", 'Прибавим один — от одного до шести. Вот игральный кубик!', 'Add one: one to six. There’s a die!')
C.s1.help[0] → L3("Konsoldagi sonlarga va yuz martalik chiziqqa qarang.", 'Смотри на числа в консоли и на полосу «100 раз».', 'Look at the numbers in the console and the “100 times” strip.')
C.s1.help[1] → L3("random — birdan kichik kasr; ko'paytirish uni cho'zadi; floor pastga yaxlitlaydi; bitta qo'shish surib qo'yadi.", 'random — дробь меньше единицы; умножение растягивает; floor округляет вниз; плюс один сдвигает.', 'random is a fraction below one; multiplying stretches it; floor rounds down; adding one shifts it.')
C.s1.help[2] → L3("Hayotda: chizg'ichga ko'zni yumib nuqta qo'yasiz, keyin u qaysi katakka tushganiga qaraysiz.", 'В жизни: с закрытыми глазами ставишь точку на линейке, потом смотришь, в какую клетку она попала.', 'In real life: you put a dot on a ruler with your eyes closed, then look at which box it landed in.')
```

### S2
```
C.s2.say → L3("Aniq sonni hech kim aytolmaydi. Lekin qaysi sonlar chiqishini aytsa bo'ladi. Qani?", 'Точное число не скажет никто. Но какие числа могут выпасть — сказать можно. Ну-ка?', 'Nobody can say the exact number. But you can say which numbers can come up. Go on!')
C.s2.rounds[0].no.toTen → L3("O'n chiqmaydi: random birdan kichik, o'nga ko'paytirsa — o'ndan kichik.", 'Десять не выпадет: random меньше единицы, умноженный на десять — меньше десяти.', 'Ten won’t come up: random is below one, so times ten it’s below ten.')
C.s2.rounds[0].no.fromOne → L3("Bitta qo'shilmagan — nol ham chiqadi.", 'Единицу не прибавили — ноль тоже выпадает.', 'One wasn’t added, so zero comes up too.')
C.s2.rounds[0].no.fixed → L3("Har safar boshqa son — doim bir xil emas.", 'Каждый раз другое число — не всегда одно.', 'A different number each time, not always the same.')
C.s2.rounds[0].twin.why → L3("To'rtga ko'paytirdik — noldan uchgacha.", 'Умножили на четыре — от нуля до трёх.', 'We multiplied by four: zero to three.')
C.s2.rounds[1].no.zeroOne → L3("Bir chiqmaydi — kasrni pastga yaxlitlasa, doim nol.", 'Единица не выпадает — дробь, округлённая вниз, всегда ноль.', 'One never comes up, so rounding the fraction down always gives zero.')
C.s2.rounds[1].no.range → L3("Ko'paytirish yo'q — son birdan kichik bo'lib qoladi.", 'Умножения нет — число остаётся меньше единицы.', 'There’s no multiplying, so the number stays below one.')
C.s2.rounds[1].no.frac → L3("floor kasr qismini tashlab yuboradi — kasr qolmaydi.", 'floor отбрасывает дробную часть — дробей не остаётся.', 'floor drops the fraction part, so no fractions are left.')
C.s2.rounds[1].twin.why → L3("Birga ko'paytirish hech narsani o'zgartirmaydi — yana doim nol.", 'Умножение на один ничего не меняет — снова всегда ноль.', 'Multiplying by one changes nothing, so it’s always zero again.')
C.s2.rounds[2].no.whole → L3("floor yo'q — sonlar kasr bo'lib qoladi.", 'floor нет — числа остаются дробными.', 'There’s no floor, so the numbers stay fractions.')
C.s2.rounds[2].no.withFour → L3("To'rt chiqmaydi: kasr uchdan kichik, bitta qo'shsa — to'rtdan kichik.", 'Четыре не выпадет: дробь меньше трёх, плюс один — меньше четырёх.', 'Four won’t come up: the fraction is below three, so plus one it’s below four.')
C.s2.rounds[2].no.fromZero → L3("Bitta qo'shilgan — eng kichigi bir.", 'Единицу прибавили — самое маленькое один.', 'One was added, so the smallest is one.')
C.s2.rounds[2].twin.why → L3("Bu safar floor bor — butun sonlar: bir, ikki, uch.", 'В этот раз floor есть — целые: один, два, три.', 'This time there’s floor: whole numbers one, two, three.')
C.s2.twinNo → L3("Yuz martalik chiziqqa qarang.", 'Посмотри на полосу «100 раз».', 'Look at the “100 times” strip.')
C.s2.hints → R1: L3("random eng ko'pi bilan qancha bo'ladi?", 'Каким самым большим бывает random?', 'What’s the biggest random can be?') / L3("O'nga ko'paytirib, pastga yaxlitlasa, eng kattasi qancha?", 'Умножили на десять и округлили вниз — какое самое большое?', 'Times ten, rounded down: what’s the biggest?')
            R2: L3("Ko'paytirish bormi?", 'Есть ли умножение?', 'Is there any multiplying?') / L3("Birdan kichik kasrni pastga yaxlitlasak nima chiqadi?", 'Что выйдет, если округлить вниз дробь меньше единицы?', 'What do you get when you round down a fraction below one?')
            R3: L3("floor bormi?", 'Есть ли floor?', 'Is there a floor?') / L3("Eng kichigi va eng kattasi qancha bo'lishi mumkin?", 'Каким может быть самое маленькое и самое большое?', 'What can the smallest and the largest be?')
C.s2.ok → L3("Tasodifni ham oldindan ko'rasiz!", 'Ты предсказываешь даже случай!', 'You can predict even chance!')
```

### S3
```
C.s3.say → L3("Endi navbat sizda! Kodiga kubik yasaymiz.", 'Теперь ты! Сделаем Коди кубик.', 'Your turn! Let’s make Kodi a die.')
C.s3.keys → `(` · `)` · `.` · `*` · `+`
C.s3.rounds[0].goal → L3("Kerak: birdan oltigacha butun son", 'Нужно: целое от одного до шести', 'Goal: a whole number from one to six')
C.s3.rounds[0].ask → L3("random nechaga ko'paytirilishini yozing", 'Впиши, на сколько умножить random', 'Type what to multiply random by')
C.s3.rounds[0].msgs.whole39 → L3("Bu yerga faqat son: qolgani bor.", 'Сюда — только число: остальное уже есть.', 'Only a number goes here: the rest is already there.')
C.s3.rounds[0].msgs.short → L3("Eng kattasi kerakligidan kichik chiqdi — chiziqqa qarang.", 'Самое большое вышло меньше нужного — посмотри на полосу.', 'The largest came out smaller than needed. Look at the strip.')
C.s3.rounds[0].msgs.over → L3("Kubikda bo'lmaydigan son chiqdi — chiziqqa qarang.", 'Выпало число, которого нет на кубике, — посмотри на полосу.', 'A number that isn’t on a die came up. Look at the strip.')
C.s3.rounds[0].msgs.fraction → L3("Kasr sonlar chiqyapti — butun son kerak.", 'Выходят дробные — нужно целое.', 'Fractions are coming out, but you need a whole number.')
C.s3.rounds[0].msgs.nan → L3("NaN chiqdi — bu «son emas». Bu yerga son yozing.", 'Вышло NaN — это «не число». Впиши сюда число.', 'NaN came out: it means “not a number”. Type a number here.')
C.s3.rounds[0].hints → L3("Kubikda nechta son bor?", 'Сколько чисел на кубике?', 'How many numbers are on a die?') / L3("Pastga yaxlitlab, bitta qo'shilsa, eng kattasi qancha bo'ladi?", 'Если округлить вниз и прибавить один, какое будет самое большое?', 'If you round down and add one, what’s the largest?')
C.s3.rounds[1].goal → L3("Kerak: kasr emas, butun son", 'Нужно: не дробь, а целое', 'Goal: a whole number, not a fraction')
C.s3.rounds[1].ask → L3("Pastga yaxlitlaydigan buyruqni yozing", 'Впиши команду, которая округляет вниз', 'Type the command that rounds down')
C.s3.rounds[1].msgs.caseF39 → L3("Bunday buyruq yo'q — harflar katta-kichikligi boshqa, qizil xabar.", 'Такой команды нет — регистр букв другой — красное.', 'There’s no such command: the capital letters are different, so it’s red.')
C.s3.rounds[1].msgs.notMath → L3("Bu buyruq yaxlitlamaydi — yana kasr sonlar chiqdi.", 'Эта команда не округляет — снова дробные.', 'That command doesn’t round, so fractions came out again.')
C.s3.rounds[1].msgs.over → = C.s3.rounds[0].msgs.over
C.s3.rounds[1].msgs.noMethod39 → L3("Math da bunday buyruq yo'q — qizil xabar.", 'У Math нет такой команды — красное.', 'Math has no such command, so it’s red.')
C.s3.rounds[1].hints → L3("Qaysi buyruq kasr qismini tashlab yuboradi?", 'Какая команда отбрасывает дробную часть?', 'Which command drops the fraction part?') / L3("Ko'rsatuvda kasr qismini qaysi buyruq tashlab yubordi?", 'Какая команда в показе отбрасывала дробную часть?', 'Which command dropped the fraction part in the demo?')
C.s3.rounds[2].goal → L3("Kerak: sandiqda birdan yuzgacha tanga", 'Нужно: в сундуке от одного до ста монет', 'Goal: one to a hundred coins in the chest')
C.s3.rounds[2].ask → L3("Tasodifiy sonni o'zingiz to'liq yozing", 'Напиши случайное число целиком', 'Write the whole random number yourself')
C.s3.rounds[2].msgs.mathCase → L3("Math katta harf bilan yoziladi — qizil xabar.", 'Math пишется с большой буквы — красное.', 'Math starts with a capital letter, so it’s red.')
C.s3.rounds[2].msgs.nan → L3("NaN chiqdi: random dan keyin qavslar yo'q, son o'rniga buyruqning o'zi turibdi.", 'Вышло NaN: после random нет скобок, вместо числа — сама команда.', 'NaN came out: there are no brackets after random, so the command itself is there instead of a number.')
C.s3.rounds[2].msgs.constOut → L3("Har safar bir xil son — tasodif yo'q.", 'Каждый раз одно и то же число — случайности нет.', 'The same number every time, so there’s no chance in it.')
C.s3.rounds[2].msgs.zeroIn → L3("Nol chiqyapti, yuz esa yo'q — oxirida nimadir yetishmayapti.", 'Выпадает ноль, а ста нет — в конце чего-то не хватает.', 'Zero comes up but a hundred never does: something’s missing at the end.')
C.s3.rounds[2].msgs.fraction, short, over → R1
C.s3.rounds[2].hints → L3("Kubikdagi formulani eslang. Nima o'zgaradi?", 'Вспомни формулу кубика. Что поменяется?', 'Remember the die formula. What changes?') / L3("Nechaga ko'paytiramiz va oxirida nima qo'shamiz?", 'На сколько умножить и что прибавить в конце?', 'What do we multiply by, and what do we add at the end?')
C.s3.rounds[2].hint3 → образец `Math.floor(Math.random() * 12) + 1` (другое число)
C.s3.ok → L3("Kubik ham, sandiq ham tayyor!", 'И кубик, и сундук готовы!', 'The die and the chest are both ready!')
```

### S4
```
C.s4.say → L3("Tasodifiy son qayerda asqotadi? Uchta misol.", 'Где пригодится случайное число? Три примера.', 'Where does a random number come in handy? Three examples.')
C.s4.steps[0] → L3("Kubik to'rt marta tashlandi. Olti chiqqanda — «Omad!».", 'Кубик бросили четыре раза. Когда выпала шестёрка — «Удача!».', 'The die was rolled four times. When six came up: “Lucky!”.')
C.s4.steps[1] → L3("Har bir bosishda — yangi son sahifada.", 'Каждое нажатие — новое число на странице.', 'Each click puts a new number on the page.')
C.s4.steps[2] → L3("Tanga: random yarimdan kichik bo'lsa — gerb, bo'lmasa — raqam. Yuz martada taxminan teng.", 'Монетка: random меньше половины — орёл, иначе — решка. За сто раз примерно поровну.', 'A coin: if random is below a half, heads; otherwise, tails. Over a hundred times, about even.')
C.s4.help[0] → L3("Konsol, sahifa va chiziqqa qarang.", 'Смотри на консоль, страницу и полосу.', 'Look at the console, the page and the strip.')
C.s4.help[1] → L3("Tasodifiy sonni if bilan tekshirsa va bosishda ko'rsatsa bo'ladi.", 'Случайное число можно проверить в if и показать по нажатию.', 'You can check a random number with if and show it on a click.')
C.s4.help[2] → L3("Hayotda: tanga tashladingiz — nima tushishini bilmaysiz, lekin ikkisidan biri ekanini bilasiz.", 'В жизни: подбросил монетку — не знаешь, что выпадет, но знаешь, что одно из двух.', 'In real life: you flip a coin. You don’t know which side, but you know it’s one of two.')
```

### S5
```
C.s5.say → L3("Sandiqni yig'amiz: har ochilganda yangi sovg'a.", 'Соберём сундук: каждый раз новый приз.', 'Let’s build the chest: a new prize every time.')
C.s5.goal → L3("Kerak: birdan yigirmagacha tanga", 'Нужно: от одного до двадцати монет', 'Goal: one to twenty coins')
C.s5.ask → L3("Buyruq, son va oxirini yig'ing", 'Собери команду, число и конец', 'Build the command, the number and the ending')
C.s5.msgs.zeroIn → L3("Nol yoki undan kichik chiqdi — oxiriga qarang.", 'Выпал ноль или меньше — посмотри на конец.', 'Zero or less came up. Look at the ending.')
C.s5.hints → L3("Qaysi buyruq yaxlitlaydi, nechaga ko'paytiramiz, oxirida nima?", 'Какая команда округляет, на сколько умножаем, что в конце?', 'Which command rounds, what do we multiply by, and what goes at the end?') / L3("Kubikda olti edi — yigirmada nima o'zgaradi?", 'У кубика было шесть — что поменяется для двадцати?', 'The die had six. What changes for twenty?')
C.s5.ok → L3("Sandiq ochilyapti — har safar boshqacha!", 'Сундук открывается — каждый раз по-новому!', 'The chest opens, different every time!')
```
`caseF39`, `notMath`, `short`, `over` — тексты S3.

### S6
```
C.s6.say → L3("Uchta tasodif buzilgan. Konsol va chiziqqa qarang!", 'Три случайности сломаны. Смотри в консоль и на полосу!', 'Three random lines are broken. Look at the console and the strip!')
C.s6.rounds[0].why → L3("random buyruq — uni qavslar bilan chaqirish kerak. Qavssiz u son emas, ko'paytirsa NaN chiqadi.", 'random — команда, её нужно вызвать со скобками. Без скобок это не число, и умножение даёт NaN.', 'random is a command, and you run it with brackets. Without them it isn’t a number, so multiplying gives NaN.')
C.s6.rounds[1].why → L3("JavaScript katta-kichik harfni farqlaydi: floor kichik harf bilan.", 'JavaScript различает большие и маленькие буквы: floor — с маленькой.', 'JavaScript tells capital and small letters apart: floor is lowercase.')
C.s6.rounds[2].why → L3("Bitta qo'shilmasa, sonlar noldan boshlanadi va olti chiqmaydi.", 'Без плюс одного числа начинаются с нуля, и шестёрка не выпадает.', 'Without adding one, the numbers start at zero and six never comes up.')
C.s6.hints → R1: L3("NaN nimani anglatadi?", 'Что значит NaN?', 'What does NaN mean?') / L3("random dan keyin nima yetishmayapti?", 'Чего не хватает после random?', 'What’s missing after random?')
            R2: L3("Qizil xabar nima deyapti?", 'Что говорит красное сообщение?', 'What does the red message say?') / L3("Buyruq nomini harfma-harf solishtiring.", 'Сравни имя команды буква за буквой.', 'Compare the command name letter by letter.')
            R3: L3("Chiziqda qaysi son ortiqcha, qaysi biri yo'q?", 'Какое число на полосе лишнее, а какого нет?', 'Which number on the strip is extra, and which is missing?') / L3("Sonlarni bittaga qanday surish mumkin?", 'Как сдвинуть числа на один?', 'How can you shift the numbers by one?')
C.s6.ok → L3("Uchala tasodif ishlayapti!", 'Все три случайности работают!', 'All three random lines work!')
```

### S7
```
C.s7.say → L3("Endi o'z tugmangiz — namunasiz! Kartochkani tanlang.", 'Теперь своя кнопка — без образца! Выбери карточку.', 'Now your own button, no example! Pick a card.')
C.s7.cards → «Kubik» / «Кубик» / “Die”; «Sandiq» / «Сундук» / “Chest”; «Omadli raqam» / «Счастливое число» / “Lucky number”
C.s7.cardGoal[0] → L3("Kerak: bosilganda birdan oltigacha son", 'Нужно: по нажатию число от одного до шести', 'Goal: a number from one to six on each click')
C.s7.cardGoal[1] → L3("Kerak: bosilganda birdan elliktagacha tanga", 'Нужно: по нажатию от одного до пятидесяти монет', 'Goal: one to fifty coins on each click')
C.s7.cardGoal[2] → L3("Kerak: bosilganda birdan o'ngacha son", 'Нужно: по нажатию число от одного до десяти', 'Goal: a number from one to ten on each click')
C.s7.check → ☐ L3("butun sonlar", 'целые числа', 'whole numbers') · ☐ L3("eng kichigi — bir", 'самое маленькое — один', 'the smallest is one') · ☐ L3("eng kattasi — kartochkadagidek", 'самое большое — как на карточке', 'the largest matches the card') · ☐ L3("har bosishda yangi son", 'каждое нажатие — новое число', 'a new number on each click')
C.s7.msgs.cardMax → L3("Sonlar to'g'ri, lekin boshqa kartochkaniki — eng kattasini solishtiring.", 'Числа верные, но для другой карточки — сравни самое большое.', 'The numbers are right, but for another card. Compare the largest.')
C.s7.hints[0] → L3("Kartochkada eng katta son qancha?", 'Какое самое большое число на карточке?', 'What’s the largest number on the card?')
C.s7.hints[1] → L3("Nechaga ko'paytirasiz, qanday yaxlitlaysiz va qanday surasiz?", 'На сколько умножишь, как округлишь и как сдвинешь?', 'What will you multiply by, how will you round, and how will you shift?')
C.s7.ok → L3("Tugmangiz har safar yangi son beradi!", 'Твоя кнопка каждый раз даёт новое число!', 'Your button gives a new number every time!')
```
Остальные причины — тексты S3 R3; `empty`, `syntax8`, `other8`, `hints[2]` — как в Уроке 37.

### E1
```
C.e1.roles.random → L3("Math.random() — noldan birgacha kasr", 'Math.random() — дробь от нуля до единицы', 'Math.random(): a fraction from zero to one')
C.e1.roles.mul → L3("* N — cho'zadi: noldan N gacha", '* N — растягивает: от нуля до N', '* N stretches it: zero to N')
C.e1.roles.floor → L3("Math.floor — pastga, butungacha", 'Math.floor — вниз, до целого', 'Math.floor: down to a whole number')
C.e1.roles.plus → L3("+ 1 — birdan boshlaydi", '+ 1 — начинает с единицы', '+ 1: starts at one')
C.e1.say.riddle → L3("Math.random butun son beradi, deb o'ylagandim. U kasr berar ekan — butun sonni esa o'zimiz yasaymiz.", 'Я думал, Math.random даёт целое. А он даёт дробь — целое мы делаем сами.', 'I thought Math.random gives a whole number. It gives a fraction, and we make the whole number ourselves.')
C.e1.say.recipe → L3("Ko'paytiramiz, pastga yaxlitlaymiz, bitta qo'shamiz — va birdan N gacha tasodifiy son tayyor.", 'Умножаем, округляем вниз, прибавляем один — и случайное число от одного до N готово.', 'Multiply, round down, add one, and a random number from one to N is ready.')
C.e1.say.own → L3("Mana sizning tugmangiz va uning yuz martalik chizig'i.", 'Вот твоя кнопка и её полоса «100 раз».', 'Here’s your button and its “100 times” strip.')
C.e1.say.ownKodi → L3("Mana mening kubigim.", 'А вот мой кубик.', 'And here’s my die.')
C.e1.say.bridge → L3("Hozircha faqat son tanladik. Son emas, rang yoki qahramonni tasodifan tanlab bo'ladimi? Buni keyingi darsda o'ynab ko'ramiz!",
 'Пока мы выбирали только числа. А можно случайно выбрать не число, а цвет или героя? Сыграем в это в следующем уроке!',
 'So far we only picked numbers. Can we randomly pick not a number, but a color or a hero? We’ll play with that next lesson!')
```
Внизу печатно «Keyingi dars: Tasodif bilan mini-o'yinlar» (`UI.nextLesson` + `UI.next`).

## 4. Правки на подтверждение
- **A** — H2: вторая фраза и конец (п. 2.1).
- **B** — «bir hech qachon chiqmaydi» в речи, «hech chiqmadi» — только на полосе (п. 2.2).
- **C** — монетка «Gerb» / «Raqam» (п. 2.3).
- **D** — мост E1: концовка «Buni keyingi darsda o'ynab ko'ramiz!»; `UI.next` «Tasodif bilan mini-o'yinlar» / «Мини-игры со случайностью» / “Mini-games with randomness” (RU = `_course.js` n: 23, часть 2).

## 5. Сверка с Уроком 38
1. Первая фраза H2 = вопрос моста 38/03 п. 3.5 дословно.
2. META = `UI.next` 38.
3. Вторая фраза и конец H2, концовка моста, зачин S7 — не повторяют 31–38.
