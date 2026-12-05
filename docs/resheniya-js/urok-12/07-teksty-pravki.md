Редактор узбекского · Урок 12, тексты к правкам после оценки · 04.12.2026 · файлы не менял

Ниже готовые строки к правкам. Апостроф в узбекском — только ASCII. Слово «yoki» в речи стоит только как название знака.

## 1. Новые тексты (раздел 3)
```
C.cm.gtEq → L3("Bunday belgida tenglik belgisi doim ikkinchi turadi, oldida bo'sh joy bo'lmaydi. Tugmalar qatoridan oling.", 'В таком знаке знак равно всегда стоит вторым, без пробела перед ним. Возьми его из ряда клавиш.', 'In this sign, the equals sign always comes second, with no space before it. Take it from the key row.')
C.s8.msgs.same → L3("Ikkala tomonda ham bitta quti so'ralyapti. Kalit, jon, tangadan ikki xilini tanlang.", 'С обеих сторон спрашивается одна и та же коробка. Выбери две разные: ключ, жизни, монеты.', 'Both sides ask about the same box. Pick two different ones: key, lives, coins.')
C.s8.checklist[0] → L3("Ikki xil quti, o'rtasida belgi: && ham, || ham bo'ladi", 'Две разные коробки, между ними && или ||', 'Two different boxes joined by && or ||')
OUT.shop → L3("Do'konga kirdi", 'Вошёл в магазин', 'Entered the shop')
C.s7.rounds[0].shopLine → L3("Do'kon to'g'ri ishlayapti. Kim boss xonasiga behuda kirdi?", 'Магазин работает правильно. Кто зря прошёл в комнату босса?', 'The shop works fine. Who got into the boss room when they shouldn’t have?')
UI.ord → [L3('birinchi','первого','one'), L3('ikkinchi','второго','two'), L3('uchinchi','третьего','three'), L3("to'rtinchi",'четвёртого','four')]
UI.cnt → [L3('bir','одного','one'), L3('ikki','двоих','two'), L3('uch','троих','three')]
```
- В `C.s8.checklist[0]` в узбекском нет слова «yoki» (по правке 5). Строка не звучит.

**Правила S4.** Тексты `no` правилам не противоречат, их не меняю.
```
r0 goal → L3("Boss oldiga kalit bilan boriladi. Joni tugagan o'yinchi esa o'yindan chiqqan.", 'К боссу идут с ключом. Игрок, у которого кончились жизни, уже выбыл.', 'You face the boss with a key. A player who’s out of lives is already out of the game.')
r1 goal → L3("Eshik kalit bilan ochiladi. Sehrli tosh bilan ham.", 'Дверь открывается ключом. Волшебным камнем — тоже.', 'The door opens with a key. With a magic stone, too.')
r2 goal → L3("Chegirma VIP o'yinchilarga va kamida yuz tanga yig'ganlarga sovg'a.", 'Скидка — подарок VIP-игрокам и тем, кто накопил не меньше ста монет.', 'The discount is a gift for VIP players and anyone who has saved at least a hundred coins.')
r3 goal → L3("Tungi bonus kechasi beriladi. Oltinchi darajaga yetmagan yangi o'yinchilarga berilmaydi.", 'Ночной бонус дают ночью. Новичкам ниже шестого уровня его не дают.', 'The night bonus is given at night. Newcomers below level six don’t get it.')
medal → L3("Medal darajani tugatganga beriladi. Ochko ellikdan kam bo'lsa, medal yo'q.", 'Медаль — за пройденный уровень. Меньше пятидесяти очков — медали нет.', 'A medal is for finishing the level. Under fifty points, no medal.')
boat → L3("Daryodan qayiqda o'tiladi. Ko'prik ham bor.", 'Реку переплывают на лодке. Есть и мост.', 'You cross the river by boat. There’s a bridge too.')
birthday → L3("Sovg'a tug'ilgan kuni borlarga va kamida o'nta do'sti borlarga.", 'Подарок — именинникам и всем, у кого не меньше десяти друзей.', 'Gifts go to birthday players and anyone with at least ten friends.')
sword → L3("Maxfiy qilich qahramonlar uchun. Uning narxi ming tanga.", 'Тайный меч — для героев. Стоит он тысячу монет.', 'The secret sword is for heroes. It costs a thousand coins.')
```
- В r2 и birthday житейское «va» / «и» оставлено как ловушка.
- Близнец теперь выпадает случайно. Поэтому каждый `no` у близнеца описывает своё правило и с номером раунда не связан.

**Серая клетка.**
```
C.s3.steps[2] → L3("Uchinchi o'yinchi VIP ham, tangasi bir yuz ellikta ham. Jadvaldagi kulrang katakka qarang: o'ng tomon ham true, faqat u so'ralmadi. Chegirma bor! Mana, qayerda adashgan ekanman. Kodda «yoki» bittasini tanlash degani emas. U kamida bittasi true bo'lsin, degani. Ikkalasi ham bo'lsa, javob baribir ha.", 'Третий игрок и VIP, и монет у него сто пятьдесят. Посмотри на серую клетку: правая сторона тоже true, просто её не спрашивали. Скидка есть! Вот где я ошибся. В коде «или» — не выбор одного. Это «хотя бы одно true». Есть оба — ответ всё равно да.', 'Player three is VIP and has a hundred and fifty coins. Look at the grey cell: the right side is true too, it just wasn’t asked. Discount! So that’s where I went wrong. In code, or doesn’t mean pick one. It means at least one is true. With both, the answer is still yes.')
C.s3.help[0] → L3("Jadvaldagi uchinchi qatorga qarang: o'sha o'yinchida hammasi bor. Kulrang katakda true turibdi: JavaScript uni so'ramadi, lekin javob shunday bo'lardi.", 'Посмотри на третью строку таблицы: у этого игрока есть всё. В серой клетке true: JavaScript её не спрашивал, но ответ был бы таким.', 'Look at row three: that player has everything. The grey cell says true: JavaScript didn’t ask, but that would be the answer.')
C.s1.help[0] → L3("Hisob qatoriga qarang: oldin chap tomon, keyin o'ng tomon hisoblanadi. Kulrang katakda o'ng tomonning javobi yozilgan, lekin JavaScript uni so'ramadi.", 'Смотри на «Расчёт»: сначала левая сторона, потом правая. В серой клетке записан ответ правой стороны, но JavaScript её не спрашивал.', 'Look at the Calculation: left side first, then right. The grey cell shows the right side’s answer, but JavaScript didn’t ask it.')
```
- `C.s6.msgs.flip` годится и для варианта с `&&`: в прогоне (3,10) условие с `&&` тоже даёт «tugadi». Текст оставляю как есть.

## 2. Сообщения S2: порядковое числительное (правка 3)
{n} — это `UI.ord`: в узбекском «uchinchi», в русском родительный «третьего», в английском "three".
```
noKey → L3("Qarang: {n} o'yinchida kalit yo'q, chap tomon false. «va» belgisi uchun ikkala tomon ham true bo'lishi kerak.", 'Смотри: у {n} игрока нет ключа, левая сторона false. Знаку «и» нужны обе стороны true.', 'Look: player {n} has no key, so the left side is false. The AND sign needs both sides true.')
noLives → L3("Qarang: {n} o'yinchining joni qolmagan, o'ng tomon false. Bitta false bo'lsa ham, eshik yopiq.", 'Смотри: у {n} игрока не осталось жизней, правая сторона false. Хватит одного false — дверь закрыта.', 'Look: player {n} has no lives left, so the right side is false. Even one false keeps the door shut.')
fewCoins → L3("{n} o'yinchining tangasi yuztaga yetmaydi: chap tomon false. Ikkala tomon ham true bo'lishi kerak.", 'У {n} игрока меньше ста монет: левая сторона false. А нужны обе true.', 'Player {n} has under a hundred coins: the left side is false. Both sides must be true.')
lowLevel → L3("{n} o'yinchining darajasi ikkidan katta emas: o'ng tomon false. Shuning uchun u kirmaydi.", 'У {n} игрока уровень не больше двух: правая сторона false. Поэтому он не войдёт.', 'Player {n}’s level isn’t above two: the right side is false. So they don’t get in.')
edge → L3("Oz qoldi! {n} o'yinchida aynan yuz tanga bor. Kamida yuzta kerak edi, yuz esa yetadi: chap tomon true.", 'Почти! У {n} игрока ровно сто монет. Нужно не меньше ста — ста хватает: левая сторона true.', 'Close! Player {n} has exactly a hundred coins. At least a hundred is needed, so a hundred is enough: the left side is true.')
missed → L3("{n} o'yinchini unutdingiz: uning ikkala tomoni ham true. U ham kiradi.", 'У {n} игрока обе стороны true — он тоже войдёт.', 'Player {n} has both sides true — they get in too.')
C.s8.ok → L3("Zo'r! Qoidangiz to'rt o'yinchidan {n} nafarini boss xonasiga kiritdi. Jadvalga qarang: har bir o'yinchiga qaysi tomon qanday javob berdi?", 'Супер! Твоё правило пропустило к боссу {n} из четырёх игроков. Посмотри на таблицу: как ответила каждая сторона?', 'Awesome! Your rule let {n} of the four players into the boss room. Look at the table: how did each side answer?')
```
- В `C.s8.ok` {n} — это `UI.cnt`.
- В `noKey` заодно внесена правка 6.

## 3. Правки из `05-ocenka-uzbek.md`
Беру все двенадцать и обе мелочи.
- **1** — `C.s8.say`: последнюю фразу заменить на L3("Qoida sizniki: o'zingiz o'ylab toping.", 'Правило твоё: придумай сам.', 'The rule is yours: make it up yourself.').
- **2** — `C.s7.rounds[1].why`: «hatto «Tekshiramiz» degan xabar ham chiqmadi.» RU: «даже «Проверяем» не появилось». EN: "not even Checking appeared".
- **4** — в `C.h2.say[0]` и `C.s1.say` слово «orasida» заменить на «o'rtasida». В `C.s7.rounds[0].fixNo.same` «orasidagi» заменить на «o'rtasidagi».
- **5** — убрать «yoki» во фразе «… kerakmi, bittasi yetadimi?»:
  - `C.s4.say`: «… ikkala shart ham kerakmi, bittasi yetadimi? Shunga qarab belgini tanlang.»
  - `C.s4.hints[0]`: «Qoidani yana o'qing: ikkala shart ham kerakmi, bittasi yetadimi?»
  - `C.s4.ok`: «Qoyil! Har bir qoidada o'zingizga bitta savol berdingiz: ikkalasi ham kerakmi, bittasi yetadimi? Belgi shunga qarab tanlanadi.» RU: «Здорово! В каждом правиле один вопрос: нужны оба или хватит одного? По нему и выбирается знак.»
  - `C.s6.hints[0]`: «O'yin ikki holatda tugaydi. Ikkalasi birga bo'lishi shartmi, bittasi yetadimi?»
- **7** — `C.s3.steps[1]`: «… yigirma tangasi endi muhim emas.»
- **8** — `C.s4.rounds[1].no`: «… «va» belgisiga ikkalasi ham kerak, bu yerda esa bittasi yetadi.»
- **9** — `C.s5.msgs.never`: «Chegaralardagi belgilar qaysi tomonga qaraganini tekshiring.» RU не меняется.
- **10** — `C.s5.msgs.chain` и `C.s7.rounds[1].fixNo.chain`: «Ikkita belgini bitta savolda ketma-ket yozib bo'lmaydi.» RU и EN не меняются.
- **11** — `C.s2.say`: «Boss xonasining eshigi oldida to'rtta o'yinchi turibdi. Kod o'sha-o'sha. Qaysilari ichkariga kiradi? …»
- **12** — `C.e2.say[5]`: L3("Qoyil! Endi bitta if bir nechta shartni birga tekshira oladi. …", 'Здорово! Теперь один if умеет проверять несколько условий сразу. …', 'Nice! Now one if can check several conditions at once. …'). Хвост реплики прежний.
- **Мелочи:**
  - `C.s6.say`: «Har qanday o'yin qachondir tugaydi.»
  - `C.s7.say`: «Men boss xonasining qoidasini yozgandim …»