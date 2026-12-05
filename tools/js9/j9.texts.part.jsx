// АВТО: тексты из docs/resheniya-js/urok-16/02-redaktor.md (раздел 3); правки раздела 5 и решения 03 — в j8b.texts2.part.jsx
tx(UI, 'arrType', L3('massiv', 'массив', 'array'));
tx(UI, 'next', L3('length va oxirgi element', 'length и последний элемент', 'length and the last element'));
tx(OUT, 'redErr', L3('Qizil xato', 'Красная ошибка', 'A red error'));
tx(OUT, 'sword', L3('qilich', 'меч', 'sword'));
tx(OUT, 'shield', L3('qalqon', 'щит', 'shield'));
tx(OUT, 'potion', L3('eliksir', 'зелье', 'potion'));
tx(OUT, 'key', L3('kalit', 'ключ', 'key'));
tx(OUT, 'map', L3('xarita', 'карта', 'map'));
tx(OUT, 'apple', L3('olma', 'яблоко', 'apple'));
tx(OUT, 'ruby', L3('yoqut', 'рубин', 'ruby'));
tx(OUT, 'emerald', L3('zumrad', 'изумруд', 'emerald'));
tx(OUT, 'diamond', L3('olmos', 'алмаз', 'diamond'));
tx(OUT, 'stone', L3('tosh', 'камень', 'stone'));
tx(OUT, 'sand', L3('qum', 'песок', 'sand'));
tx(OUT, 'white', L3('oq', 'белая', 'white'));
tx(OUT, 'red', L3('qizil', 'красная', 'red'));
tx(OUT, 'yellow', L3('sariq', 'жёлтая', 'yellow'));
tx(OUT, 'hand', L3("Qo'limda: ", 'В руке: ', 'In hand: '));
tx(OUT, 'door', L3('Eshik ochildi!', 'Дверь открылась!', 'The door opened!'));
tx(OUT, 'chest', L3('Sandiq ochildi!', 'Сундук открыт!', 'The chest is open!'));
tx(OUT, 'road', L3("Yo'l davom etadi", 'Путь продолжается', 'The journey goes on'));
tx(OUT, 'bag', L3('Sumkada:', 'В сумке:', 'In the bag:'));
tx(OUT, 'firstItem', L3('Birinchi narsa: ', 'Первая вещь: ', 'First item: '));
tx(OUT, 'go', L3("Yo'lga chiqdik!", 'В путь!', 'Off we go!'));
tx(OUT, 'first', L3('Birinchi: ', 'Первая: ', 'First: '));
tx(OUT, 'third', L3('Uchinchi: ', 'Третья: ', 'Third: '));
tx(OUT, 'second', L3('Ikkinchi: ', 'Вторая: ', 'Second: '));
tx(C, 's1.eyebrow', L3("Qutilar ko'payib ketdi", 'Коробок без счёта', 'Boxes everywhere'));
tx(C, 's1.ask', L3('Kodni ishga tushiring', 'Запусти код', 'Run the code'));
tx(C, 's1.say', L3("Salom! O'tgan dars oxirida so'radim: ko'p qiymatni bitta qutiga solsa bo'lmaydimi? Oldin qahramonim narsalarini hozir qanday saqlayotganini ko'ring. Qani, ishga tushiring!",
 'Привет! В конце прошлого урока я спросил: а можно положить много значений в одну коробку? Сначала посмотри, как герой хранит свои вещи сейчас. Ну-ка, запусти!',
 'Hi! At the end of last lesson I asked: could we put lots of values in one box? First, look at how my hero keeps his things right now. Go on, run it!'));
tx(C, 's1.two', L3("Har bir narsaga alohida quti: to'rtta narsa, to'rtta quti. Mana, xarita ham topildi, yana bitta quti! Narsalar yuzta bo'lsa-chi? Yuzta quti ochib, har birini nomi bilan qidirib yurasizmi?",
 'Каждой вещи — своя коробка: четыре вещи, четыре коробки. А вот нашлась карта — и снова новая коробка! А если вещей будет сто? Сто коробок, и каждую искать по имени?',
 'Every thing gets its own box: four things, four boxes. And look, a map turned up, so that’s one more box! What if there were a hundred things? A hundred boxes, and you’d have to find each one by name?'));
tx(C, 's1.riddle', L3("Aytishlaricha, hamma narsani bitta qutiga solsa bo'lar ekan: kvadrat qavslar ichiga, vergul bilan. Sumkani inv deb ataymiz, ya'ni inventar. Narsani esa raqami bilan olishadi, raqam ham kvadrat qavsga yoziladi. Bu yog'i oson: birinchi narsaning raqami bir bo'ladi. Odamlar doim birdan sanaydi-ku: o'yinda birinchi bosqich, musobaqada birinchi o'rin. Demak, birinchi narsani olish uchun inv, kvadrat qavsda bir deb yozaman. Siz ham shunday o'ylaysizmi? Buni dars davomida tekshiramiz.",
 'Говорят, все вещи можно сложить в одну коробку: в квадратные скобки, через запятую. Сумку назовём inv, то есть инвентарь. А вещь достают по номеру, номер тоже пишут в квадратных скобках. Ну, тут всё просто: у первой вещи номер один. Люди же всегда считают с одного: первый уровень, первое место на турнире. Значит, чтобы достать первую вещь, я напишу inv с единицей в квадратных скобках. Ты тоже так думаешь? Проверим по ходу урока.',
 'I’ve heard you can put all the things in one box: inside square brackets, with commas. We’ll call the bag inv, short for inventory. And you take a thing out by its number, which also goes in square brackets. That part’s easy: the first thing is number one. People always count from one, right? Level one, first place in a tournament. So to get the first thing, I’ll write inv with a one in square brackets. Do you agree? We’ll check it during the lesson.'));
tx(C, 's1.askDone', L3('Topishmoq: birinchi narsa inv[1] bo\'ladimi?', 'Загадка: первая вещь — это inv[1]?', 'Riddle: is the first thing inv[1]?'));
tx(C, 's2.eyebrow', L3("Bitta quti, ko'p narsa", 'Одна коробка — много вещей', 'One box, many things'));
tx(C, 's2.ask', L3('Kuzatib turing: narsalar qayerga tushadi?', 'Следи: куда попадают вещи?', 'Keep watching: where do the things go?'));
tx(C, 's2.askDone', L3('Massiv kvadrat qavslarda, narsa indeks bilan olinadi', 'Массив — в квадратных скобках, вещь берут по индексу', 'An array goes in square brackets; you take a thing by its index'));
tx(C, 's2.say', L3("Mana, hamma narsa bitta qatorda. Qani, bu qanday ishlarkin? Kuzatib turing.",
 'Вот все вещи в одной строке. Как же это работает? Следи.',
 'Here are all the things on one line. So how does it work? Keep watching.'));
tx(C, 's2.steps[0]', L3("Xotiraga qarang: quti bitta, inv, lekin ichida to'rtta katak bor. Bunday quti massiv deyiladi. Massiv, ya'ni bitta qutida bir nechta qiymat degani. U kvadrat qavslar ichida yoziladi, qiymatlar o'rtasida vergul turadi. Matn esa, odatdagidek, qo'shtirnoqda bo'ladi. Massivdagi har bir qiymat element deyiladi, ya'ni massivning bir bo'lagi degani.",
 'Смотри в «Память»: коробка одна, inv, а внутри четыре ячейки. Такая коробка называется массив. Массив — это несколько значений в одной коробке. Его пишут в квадратных скобках, а между значениями ставят запятую. Текст, как всегда, в кавычках. Каждое значение в массиве называется элемент, то есть кусочек массива.',
 'Look at Memory: there’s one box, inv, but it has four cells inside. A box like this is called an array. An array means several values in one box. It’s written inside square brackets, with a comma between the values. Text, as usual, goes in quotes. Each value in an array is called an element: one piece of the array.'));
tx(C, 's2.steps[1]', L3("console.log butun massivni ko'rsatdi. Narsalar kodda qanday tartibda bo'lsa, konsolda ham shunday. Chrome matnni yakka tirnoqda ko'rsatadi. Qavs ichidagi to'rt esa narsalar soni, bu haqda keyingi darsda gaplashamiz.",
 'console.log показал весь массив. Порядок тот же, что в коде. Chrome пишет текст в одинарных кавычках, а четыре в скобках — это сколько вещей. О нём поговорим на следующем уроке.',
 'console.log showed the whole array. The order is the same as in the code. Chrome writes text in single quotes, and the four in brackets is how many things there are. We’ll talk about that next lesson.'));
tx(C, 's2.steps[2]', L3("Keling, bitta narsani olamiz. Nomdan keyin kvadrat qavs, ichida son. Bu indeks, ya'ni katak raqami degani. Xotirada har bir katakning ostida uning raqami yozilgan. Indeks ikki, demak, raqami ikki bo'lgan katakdan eliksir chiqdi.",
 'А теперь достанем одну вещь. После имени — квадратные скобки, в них число. Это индекс, то есть номер ячейки. В «Памяти» под каждой ячейкой написан её номер. Индекс два — значит, из ячейки с номером два вышло зелье.',
 'Now let’s take out one thing. After the name come square brackets with a number inside. That’s the index, meaning the cell’s number. In Memory, each cell has its number written underneath. Index two, so the potion came out of the cell numbered two.'));
tx(C, 's2.steps[3]', L3("Demak, massiv bitta quti, unda ko'p element bor. Bittasi kerak bo'lsa, massiv nomini va kvadrat qavsda katak raqamini yozamiz.",
 'Итак: массив — одна коробка, в ней много элементов. Нужен один — пишем имя массива и номер ячейки в квадратных скобках.',
 'So: an array is one box with many elements. If you need one of them, write the array’s name and the cell number in square brackets.'));
tx(C, 's2.help[0]', L3("Xotiraga qarang: quti bitta, unda kataklar bor. Kataklarning ostida kichkina sonlar turibdi.",
 'Смотри в «Память»: коробка одна, в ней ячейки. Под ячейками — маленькие числа.',
 'Look at Memory: one box with cells in it. Under the cells there are small numbers.'));
tx(C, 's2.help[1]', L3("Massiv bitta qutidagi bir nechta qiymat bo'ladi: kvadrat qavslar ichida, vergul bilan. Katak ostidagi son indeks bo'ladi. inv, kvadrat qavsda ikki, raqami ikki bo'lgan katakdagi elementni oladi.",
 'Массив — несколько значений в одной коробке, в квадратных скобках через запятую. Число под ячейкой — индекс. inv с индексом два берёт элемент из ячейки с номером два.',
 'An array is several values in one box, in square brackets with commas. The number under a cell is its index. inv at index two takes the element from the cell numbered two.'));
tx(C, 's2.help[2]', L3("Hayotda ham shunday: tuxum qutisini eslang. Quti bitta, kataklari ko'p, har bir katakda bitta tuxum. Kataklarga raqam yozib qo'ysangiz, kerakli tuxumni raqami bilan olasiz.",
 'В жизни так же: вспомни коробку для яиц. Коробка одна, ячеек много, в каждой по яйцу. Подпиши ячейки номерами — и нужное яйцо достанешь по номеру.',
 'Same in life: think of an egg box. One box, lots of cells, one egg in each. Write numbers on the cells, and you can take the egg you need by its number.'));
tx(C, 's3.eyebrow', L3('Taxmin qiling', 'Угадай', 'Guess'));
tx(C, 's3.ask', L3('Konsolda nima chiqadi?', 'Что появится в консоли?', 'What will the console show?'));
tx(C, 's3.say', L3("Endi taxmin qilish navbati sizda. Topishmoqning o'zidan boshlaymiz: kodda inv, kvadrat qavsda bir turibdi. Bu qaysi narsa ekan?",
 'Теперь угадывать тебе. Начнём с самой загадки: в коде inv с единицей в квадратных скобках. Какая же это вещь?',
 'Now it’s your turn to guess. Let’s start with the riddle itself: the code has inv with a one in square brackets. Which thing is that?'));
tx(C, 's3.right', [L3('Ana shunaqa!', 'Так и есть!', 'That’s it!'), L3("To'g'ri topdingiz!", 'Есть!', 'Got it!'), L3("Aynan o'zi!", 'Оно самое!', 'Exactly that!')]);
tx(C, 's3.riddle', L3("Voy, men odamlardek sanagan ekanman: birinchi, ikkinchi… Indeks esa nechanchi ekanini emas, boshidan necha qadam ekanini aytadi. Birinchi narsa eng boshida turadi, unga yetish uchun qadam kerak emas. Uning indeksi nol. Chizg'ichni eslang: u ham birdan emas, noldan boshlanadi. Demak, birinchi narsa inv, kvadrat qavsda nol, inv, kvadrat qavsda bir esa ikkinchi narsa.",
 'Ой, я считал, как люди: первая, вторая… А индекс говорит не «какая по счёту», а «сколько шагов от начала». Первая вещь стоит в самом начале, до неё шагать не нужно. Её индекс — ноль. Вспомни линейку: она тоже начинается не с единицы, а с нуля. Значит, первая вещь — inv с индексом ноль, а inv с индексом один — уже вторая.',
 'Oops, I was counting like most people do: first, second… But an index doesn’t say which one in line, it says how many steps from the start. The first thing sits right at the start; you don’t need any steps to reach it. Its index is zero. Think of a ruler: it starts at zero too, not one. So the first thing is inv at index zero, and inv at index one is already the second thing.'));
tx(C, 's3.rounds[0].no.kodi', L3("Mening javobim ham shu edi! Lekin xotiraga qarang: qilich raqami nol bo'lgan katakda turibdi.", 'Мой ответ был таким же! Но смотри в «Память»: меч лежит в ячейке с номером ноль.', 'That was my answer too! But look at Memory: the sword is in the cell numbered zero.'));
tx(C, 's3.rounds[0].no.idx', L3("Kvadrat qavsdagi son katak raqami bo'ladi. Konsolga raqamning o'zi emas, katakda turgan narsa chiqadi.", 'Число в квадратных скобках — номер ячейки. В консоль выходит не сам номер, а то, что лежит в ячейке.', 'The number in square brackets is the cell number. What comes out is not the number itself, but what’s in the cell.'));
tx(C, 's3.rounds[0].no.err', L3("Qizil xabar chiqmaydi: massiv nomi ham, kvadrat qavsdagi son ham to'g'ri yozilgan.", 'Красной ошибки нет: и имя массива, и число в квадратных скобках написаны верно.', 'There’s no red error: the array’s name and the number in square brackets are both written correctly.'));
tx(C, 's3.rounds[0].why', L3("Qilichning indeksi nol, qalqonning indeksi bir. Shuning uchun qalqon chiqdi.", 'У меча индекс ноль, у щита — один. Поэтому вышел щит.', 'The sword’s index is zero, the shield’s is one. That’s why the shield came out.'));
tx(C, 's3.rounds[0].twin.why', L3("Yoqutning indeksi nol, zumradniki bir. Shuning uchun zumrad chiqdi.", 'У рубина индекс ноль, у изумруда — один. Поэтому вышел изумруд.', 'The ruby’s index is zero, the emerald’s is one. That’s why the emerald came out.'));
tx(C, 's3.rounds[1].no.zeroNone', L3("Nol ham haqiqiy raqam, u eng birinchi katakniki. U yerda qilich turibdi.", 'Ноль — настоящий номер, он у самой первой ячейки. Там лежит меч.', 'Zero is a real number: it belongs to the very first cell. The sword is there.'));
tx(C, 's3.rounds[1].no.err', L3("Qizil xabar yo'q: massivda bitta narsa bo'lsa ham, raqami nol bo'lgan katak bor.", 'Красной ошибки нет: если в массиве есть хоть одна вещь, ячейка с номером ноль у него есть.', 'There’s no red error: if an array has even one thing, it has a cell numbered zero.'));
tx(C, 's3.rounds[1].no.plusOne', L3("Qalqon boshidan bir qadam narida. Nol esa eng boshi.", 'Щит — в одном шаге от начала. А ноль — это самое начало.', 'The shield is one step from the start. Zero is the very start.'));
tx(C, 's3.rounds[1].why', L3("Indeks nol eng birinchi katakni oladi, unda qilich turibdi.", 'Индекс ноль берёт самую первую ячейку, а в ней меч.', 'Index zero takes the very first cell, and the sword is in it.'));
tx(C, 's3.rounds[1].twin.why', L3("Indeks nol eng birinchi katak: yoqut.", 'Индекс ноль — самая первая ячейка: рубин.', 'Index zero is the very first cell: the ruby.'));
tx(C, 's3.rounds[2].no.fromOne', L3("Yigirmaning indeksi bir. Indeksi ikki bo'lgan katak undan keyin keladi.", 'У двадцати индекс один. Ячейка с индексом два — следующая.', 'Twenty has index one. The cell with index two comes after it.'));
tx(C, 's3.rounds[2].no.idx', L3("Ikki bu katak raqami. Konsolga katakda turgan son chiqadi.", 'Два — это номер ячейки. В консоль выходит число, которое в ней лежит.', 'Two is the cell number. What comes out is the number inside that cell.'));
tx(C, 's3.rounds[2].no.edge', L3("Indeksi ikki bo'lgan katak bor: nol, bir, ikki, jami uchta katak. Ikki oxirgisi.", 'Ячейка с индексом два есть: ноль, один, два — всего три ячейки. Два — последняя.', 'There is a cell with index two: zero, one, two, three cells in all. Two is the last one.'));
tx(C, 's3.rounds[2].why', L3("Ellikning indeksi nol, yigirmaning indeksi bir, yuzning indeksi ikki.", 'У пятидесяти индекс ноль, у двадцати — один, у ста — два.', 'Fifty has index zero, twenty has index one, a hundred has index two.'));
tx(C, 's3.rounds[2].twin.why', L3("Indeks bir ikkinchi elementni oladi: yetti.", 'Индекс один берёт второй элемент: семь.', 'Index one takes the second element: seven.'));
tx(C, 's3.hints[0]', L3("Massiv boshidan kerakli katakkacha necha qadam bor?", 'Сколько шагов от начала массива до нужной ячейки?', 'How many steps is it from the start of the array to the cell you need?'));
tx(C, 's3.hints[1]', L3("Indeks katak raqami bo'ladi. Indekslar noldan boshlanadi: birinchi elementning indeksi nol, ikkinchisiniki bir. Konsolga raqam emas, katakdagi narsa chiqadi.", 'Индекс — номер ячейки. Индексы начинаются с нуля: у первого элемента индекс ноль, у второго — один. В консоль выходит не номер, а то, что в ячейке.', 'An index is a cell number. Indexes start at zero: the first element has index zero, the second has index one. What comes out is what’s in the cell, not the number.'));
tx(C, 's3.hint3', L3("Har bir element ustida uning indeksi paydo bo'ldi. Kvadrat qavsdagisini toping.", 'Над каждым элементом появился его индекс. Найди тот, что в квадратных скобках.', 'Each element now shows its index above it. Find the one in the square brackets.'));
tx(C, 's3.ok', L3("Ofarin! Indeksni endi to'g'ri o'qiyapsiz: indekslar noldan boshlanadi, konsolga esa katakdagi narsa chiqadi.",
 'Отлично! Теперь ты читаешь индекс правильно: индексы начинаются с нуля, а в консоль выходит то, что лежит в ячейке.',
 'Well played! Now you read indexes correctly: they start at zero, and what comes out is what’s in the cell.'));
tx(C, 's4.eyebrow', L3("Kerakli narsani oling", 'Достань нужную вещь', 'Get the right thing'));
tx(C, 's4.say', L3("Endi navbat sizga! Sumkada to'rtta narsa bor, sizga esa bittasi kerak. Kvadrat qavs ichiga qaysi son yoziladi? Toping-da, ishga tushiring.",
 'Теперь твоя очередь! В сумке четыре вещи, а нужна одна. Какое число встанет в квадратные скобки? Найди и запусти.',
 'Your turn! There are four things in the bag, and you need one. Which number goes in the square brackets? Work it out and run.'));
tx(C, 's4.rounds[0].ph', L3('son', 'число', 'number'));
tx(C, 's4.rounds[0].ask', L3('Sumkadan kalitni oling', 'Достань из сумки ключ', 'Get the key out of the bag'));
tx(C, 's4.rounds[0].goal', L3('Kerak: «kalit»', 'Нужно: «ключ»', 'Goal: “key”'));
tx(C, 's4.rounds[0].right', L3("Zo'r! Kalit to'rtinchi narsa, uning indeksi esa uch.", 'Супер! Ключ — четвёртая вещь, а его индекс — три.', 'Awesome! The key is the fourth thing, but its index is three.'));
tx(C, 's4.rounds[0].hints[0]', L3("Massivda kalitni toping. Unga boshidan necha qadam?", 'Найди ключ в массиве. Сколько до него шагов от начала?', 'Find the key in the array. How many steps from the start is it?'));
tx(C, 's4.rounds[0].hints[1]', L3("Kvadrat qavsga indeks, ya'ni katak raqami yoziladi. Indekslar noldan boshlanadi.", 'В квадратные скобки пишут индекс, то есть номер ячейки. Индексы начинаются с нуля.', 'The square brackets hold the index, the cell number. Indexes start at zero.'));
tx(C, 's4.rounds[0].hints[2]', L3("Namunaga qarang: bu boshqa massivdan beshinchi rangni oladi.", 'Посмотри на образец: он берёт пятый цвет из другого массива.', 'Look at the example: it takes the fifth colour from a different array.'));
tx(C, 's4.rounds[0].example', L3('colors[4]', 'colors[4]', 'colors[4]'));
tx(C, 's4.rounds[0].msgs.empty', L3("Kvadrat qavs ichiga son yozing.", 'Впиши число в квадратные скобки.', 'Type a number into the square brackets.'));
tx(C, 's4.rounds[0].msgs.whole', L3("Massiv nomi ham, kvadrat qavslar ham kodda allaqachon bor. Faqat katak raqamini yozing.", 'Имя массива и квадратные скобки уже есть в коде. Впиши только номер ячейки.', 'The array’s name and the square brackets are already in the code. Type only the cell number.'));
tx(C, 's4.rounds[0].msgs.byName', L3("Kvadrat qavsga narsa ham, so'z ham emas, katak raqami yoziladi. Uni raqamlar bilan yozing.", 'В квадратные скобки пишут не вещь и не слово, а номер ячейки. Напиши его цифрами.', 'The square brackets take a cell number, not a thing and not a word. Write it in digits.'));
tx(C, 's4.rounds[0].msgs.syntax', L3("JavaScript qavs ichidagini tushunmadi. Faqat son yozing.", 'JavaScript не понял, что в скобках. Впиши только число.', 'JavaScript didn’t understand what’s in the brackets. Type just a number.'));
tx(C, 's4.rounds[0].msgs.edge', L3("Bunday raqamdagi katak yo'q, shuning uchun undefined chiqdi, ya'ni u yerda hech narsa yo'q. Xotiraga qarang: kalitning ostida qaysi raqam turibdi?", 'Ячейки с таким номером нет, поэтому вышло undefined, то есть там ничего нет. Посмотри в «Память»: какой номер под ключом?', 'There’s no cell with that number, so undefined came out, meaning there’s nothing there. Look at Memory: which number is under the key?'));
tx(C, 's4.rounds[0].msgs.other', L3("Boshqa narsa chiqdi. Xotiradan kalitni toping: uning ostida qaysi raqam bor?", 'Вышла другая вещь. Найди ключ в «Памяти»: какой номер под ним?', 'A different thing came out. Find the key in Memory: which number is under it?'));
tx(C, 's4.rounds[1].say', L3("Qahramon bitta narsani qo'liga olsin. Bu safar butun qiymatni o'zingiz yozasiz: massiv nomi va indeks.",
 'Теперь пусть герой возьмёт одну вещь в руку. На этот раз всё значение пишешь сам: имя массива и индекс.',
 'Now let the hero pick up one thing. This time you write the whole value yourself: the array’s name and the index.'));
tx(C, 's4.rounds[1].ph', L3('kod', 'код', 'code'));
tx(C, 's4.rounds[1].ask', L3("Ikkinchi narsani qo'lga oling", 'Возьми в руку вторую вещь', 'Pick up the second thing'));
tx(C, 's4.rounds[1].goal', L3("Kerak: «Qo'limda: qalqon»", 'Нужно: «В руке: щит»', 'Goal: “In hand: shield”'));
tx(C, 's4.rounds[1].hints[0]', L3("Ikkinchi narsa qaysi? Uning indeksi nechchi?", 'Какая вещь вторая? Какой у неё индекс?', 'Which thing is second? What’s its index?'));
tx(C, 's4.rounds[1].hints[1]', L3("Oldin massiv nomi, keyin kvadrat qavsda indeks. Ikkinchi narsaga boshidan bir qadam.", 'Сначала имя массива, потом индекс в квадратных скобках. До второй вещи — один шаг от начала.', 'First the array’s name, then the index in square brackets. The second thing is one step from the start.'));
tx(C, 's4.rounds[1].hints[2]', L3("Namunaga qarang: u boshqa massivdan birinchi elementni oladi.", 'Посмотри на образец: он берёт первый элемент из другого массива.', 'Look at the example: it takes the first element from a different array.'));
tx(C, 's4.rounds[1].example', L3('pets[0]', 'pets[0]', 'pets[0]'));
tx(C, 's4.rounds[1].msgs.empty', L3("Bo'sh joyga kod yozing.", 'Впиши код в пропуск.', 'Type some code into the gap.'));
tx(C, 's4.rounds[1].msgs.whole2', L3("Bu qator kodda allaqachon bor. hand qutisiga nima tushishini yozing, xolos.", 'Эта строка уже есть в коде. Впиши только то, что ляжет в hand.', 'That line is already in the code. Type only what goes into hand.'));
tx(C, 's4.rounds[1].msgs.literal', L3("Bu qo'lda yozilgan matn, sumkadan olingan narsa emas. Narsani inv massividan indeks bilan oling.", 'Это текст, написанный руками, а не вещь из сумки. Достань её из массива inv по индексу.', 'That’s text typed by hand, not a thing from the bag. Take it out of the inv array by its index.'));
tx(C, 's4.rounds[1].msgs.dotIdx', L3("Katak raqami nuqta bilan emas, kvadrat qavsda yoziladi.", 'Номер ячейки пишут не через точку, а в квадратных скобках.', 'The cell number goes in square brackets, not after a dot.'));
tx(C, 's4.rounds[1].msgs.roundBr', L3("Oddiy qavslar funksiyani chaqiradi. Katak raqami kvadrat qavslarda yoziladi.", 'Круглые скобки вызывают функцию. Номер ячейки пишут в квадратных.', 'Round brackets call a function. The cell number goes in square brackets.'));
tx(C, 's4.rounds[1].msgs.noClose', L3("Kvadrat qavsni yopish kerak.", 'Квадратную скобку нужно закрыть.', 'The square bracket needs closing.'));
tx(C, 's4.rounds[1].msgs.name', L3("Bunday quti yo'q. Sumkaning nomi inv, kichik harflar bilan.", 'Такой коробки нет. Сумка называется inv, маленькими буквами.', 'There’s no such box. The bag is called inv, in small letters.'));
tx(C, 's4.rounds[1].msgs.syntax2', L3("JavaScript yozganingizni tushunmadi. Tekshiring: massiv nomi, keyin kvadrat qavsda son.", 'JavaScript не понял запись. Проверь: имя массива, потом число в квадратных скобках.', 'JavaScript didn’t understand what you wrote. Check: the array’s name, then a number in square brackets.'));
tx(C, 's4.rounds[1].msgs.wholeArr', L3("Qo'lga butun sumka tushib qoldi. Kvadrat qavsda katak raqamini qo'shing.", 'В руку попала вся сумка. Добавь номер ячейки в квадратных скобках.', 'The whole bag ended up in hand. Add the cell number in square brackets.'));
tx(C, 's4.rounds[1].msgs.fromOne', L3("Uchinchi narsa chiqdi. Topishmoqni eslang: indekslar noldan boshlanadi. Ikkinchi narsaning indeksi nechchi?", 'Вышла третья вещь. Вспомни загадку: индексы начинаются с нуля. Какой индекс у второй вещи?', 'The third thing came out. Remember the riddle: indexes start at zero. What’s the second thing’s index?'));
tx(C, 's4.rounds[1].msgs.edge2', L3("Bunday raqamdagi katak yo'q: qo'lda undefined.", 'Ячейки с таким номером нет — в руке undefined.', 'There’s no cell with that number: undefined is in hand.'));
tx(C, 's4.rounds[1].msgs.other2', L3("Qo'lda boshqa narsa. «Kerak» kartochkasiga qarang.", 'В руке другая вещь. Посмотри на карточку «Нужно».', 'There’s a different thing in hand. Check the Goal card.'));
// ПРОПУЩЕНО: C.s4.msgs.cyr → CYR_JS (общий курса, кириллица только вне кавычек)
tx(C, 's4.ok', L3("Barakalla! Qalqon qo'lda! Element hand qutisiga tushdi va matnga yopishdi, xuddi oddiy qiymatdek.",
 'Ура! Щит в руке! Элемент лёг в коробку hand и склеился с текстом, как обычное значение.',
 'Hooray! The shield is in hand! The element dropped into the hand box and joined the text, just like an ordinary value.'));
tx(C, 's5.eyebrow', L3('Sumkadagi kalit', 'Ключ из сумки', 'The key from the bag'));
tx(C, 's5.ask', L3('Kuzatib turing: eshik ochiladimi?', 'Следи: откроется ли дверь?', 'Keep watching: will the door open?'));
tx(C, 's5.askDone', L3("Element shartda ham ishlaydi, katak bo'lmasa, undefined chiqadi", 'Элемент работает и в условии, ячейки нет — undefined', 'An element works in a condition too; a missing cell gives undefined'));
tx(C, 's5.say', L3("Esingizdami, sirli eshik faqat kalit bo'lsa ochilardi? Endi kalit sumkada. Qani, eshik uni topa olarmikin?",
 'Помнишь таинственную дверь, которая открывалась только с ключом? Теперь ключ в сумке. Интересно, найдёт ли его дверь?',
 'Remember the mysterious door that only opened with a key? Now the key is in the bag. Will the door find it?'));
tx(C, 's5.steps[0]', L3("Element oddiy qiymat, uni shartda ham solishtirsa bo'ladi. inv, kvadrat qavsda uch, bu kalit. Kalit kalitga teng, demak, true.",
 'Элемент — обычное значение, его можно сравнить и в условии. inv с индексом три — это ключ. Ключ равен «ключу» — значит, true.',
 'An element is an ordinary value, so you can compare it in a condition too. inv at index three is the key. The key equals “key”, so it’s true.'));
tx(C, 's5.steps[1]', L3("Eshik ochildi, yo'l davom etyapti.", 'Дверь открылась, путь продолжается.', 'The door opened, and the journey goes on.'));
tx(C, 's5.steps[2]', L3("Keyin indeksi to'rt bo'lgan katakni so'raymiz. Bunday katak yo'q: indekslar noldan uchgacha. Qizil xabar chiqmaydi. JavaScript shunchaki undefined beradi, esingizdami, qiymat yo'q degani. undefined esa kalitga teng emas, demak, false.",
 'А теперь спросим ячейку с индексом четыре. Такой нет: индексы от нуля до трёх. Красной ошибки не будет. JavaScript просто даёт undefined — помнишь, это значит «значения нет». А undefined не равен «ключу» — значит, false.',
 'Now let’s ask for the cell with index four. There isn’t one: the indexes go from zero to three. No red error comes up. JavaScript just gives undefined, which, remember, means no value. And undefined doesn’t equal “key”, so it’s false.'));
tx(C, 's5.steps[3]', L3("Eshik ochilmadi, lekin dastur davom etdi. Diqqat qiling: qizil xabar yo'q, shuning uchun bunday buzilishni sezmay qolish oson. Narsa topilmasa, oldin indeksni tekshiring.",
 'Дверь не открылась, но программа пошла дальше. Заметь: красной ошибки нет, поэтому такую поломку легко не заметить. Если вещь не нашлась, сначала проверь индекс.',
 'The door didn’t open, but the program carried on. Notice: there’s no red error, so it’s easy to miss a bug like this. If a thing isn’t found, check the index first.'));
tx(C, 's5.help[0]', L3("Xotiradagi kataklarga qarang: shart tekshirilganda qaysi biri yonadi? Ikkinchi ishga tushirishda esa uzuq chiziqli katak paydo bo'ladi.", 'Смотри на ячейки в «Памяти»: какая горит, когда проверяется условие? А во втором запуске появляется пунктирная ячейка.', 'Look at the cells in Memory: which one lights up when the condition is checked? And on the second run, a dotted cell appears.'));
tx(C, 's5.help[1]', L3("Elementni qiymat kerak bo'lgan har qanday joyga qo'ysa bo'ladi: qutiga, matnga, shartga. Massivda yo'q indeks qizil xabarsiz undefined beradi.", 'Элемент можно ставить везде, где нужно значение: в коробку, в текст, в условие. Индекс, которого нет в массиве, даёт undefined без красной ошибки.', 'You can put an element anywhere a value is needed: in a box, in text, in a condition. An index that isn’t in the array gives undefined with no red error.'));
tx(C, 's5.help[2]', L3("Hayotda ham shunday: to'rt katakli tuxum qutisidan beshinchi tuxumni so'rasangiz-chi? Bunday katak yo'q, qo'lingizga hech narsa tushmaydi. Lekin quti ham sinmaydi, hech kim koyimaydi ham.", 'В жизни так же: попроси пятое яйцо из коробки на четыре ячейки. Такой ячейки нет, в руку ничего не попадёт. Но и коробка не сломается, и ругать никто не станет.', 'Same in life: ask for the fifth egg from a box with four cells. There’s no such cell, so nothing lands in your hand. But the box doesn’t break, and nobody tells you off either.'));
tx(C, 's6.eyebrow', L3('Ochiladigan sandiq', 'Сундук, который откроется', 'A chest that will open'));
tx(C, 's6.ask', L3("Sandiq uchun massiv yig'ing", 'Собери массив для сундука', 'Build the array for the chest'));
tx(C, 's6.goal', L3("Kerak: sandiqda olma, kalit va xarita, konsolda «Sandiq ochildi!»", 'Нужно: в сундуке яблоко, ключ и карта, в консоли «Сундук открыт!»', 'Goal: an apple, a key and a map in the chest, and “The chest is open!” in the console'));
tx(C, 's6.say', L3("Bu sandiq faqat kalit kerakli katakda tursa ochiladi. Ikkinchi qatorga qarang-da, massivni bo'lakchalardan yig'ing. Ba'zi bo'lakchalar ortiqcha, aldanib qolmang.",
 'Этот сундук откроется, только если ключ лежит в нужной ячейке. Посмотри на вторую строку и собери массив из кусочков. Некоторые кусочки лишние, не попадись.',
 'This chest opens only if the key is in the right cell. Look at line two and build the array from the pieces. Some pieces are extra, so don’t get caught out.'));
tx(C, 's6.msgs.round', L3("Oddiy qavslar funksiyani chaqirish uchun. Massiv kvadrat qavslarda yoziladi.", 'Круглые скобки — для вызова функции. Массив пишут в квадратных.', 'Round brackets are for calling a function. An array goes in square brackets.'));
tx(C, 's6.msgs.curly', L3("Jingalak qavslar blok uchun. Massiv kvadrat qavslarda yoziladi.", 'Фигурные скобки — для блока. Массив пишут в квадратных.', 'Curly brackets are for a block. An array goes in square brackets.'));
tx(C, 's6.msgs.p1', L3("Oldin massivni oching: kvadrat qavs.", 'Сначала открой массив: квадратная скобка.', 'Open the array first: a square bracket.'));
tx(C, 's6.msgs.noQuote', L3("Qo'shtirnoqsiz kalit quti nomi bo'lib qoladi, bunday quti esa yo'q. Matn qo'shtirnoqda yoziladi.", 'Без кавычек ключ — это имя коробки, а такой коробки нет. Текст пишут в кавычках.', 'Without quotes, key is a box name, and there’s no such box. Text goes in quotes.'));
tx(C, 's6.msgs.keyPlace', L3("Ikkinchi qatorga qarang: shart kalitni indeksi bir bo'lgan katakdan qidiradi. Bu ikkinchi katak, kalit aynan shu yerda tursin.", 'Посмотри на вторую строку: условие ищет ключ в ячейке с индексом один. Это вторая ячейка — ключ должен лежать именно там.', 'Look at line two: the condition looks for the key in the cell with index one. That’s the second cell, so the key must go exactly there.'));
tx(C, 's6.msgs.emptyItem', L3("Bu yerga narsa kerak. Vergul narsalarning o'rtasida turadi.", 'Здесь нужна вещь. Запятая стоит между вещами.', 'A thing goes here. A comma goes between things.'));
tx(C, 's6.msgs.comma', L3("Elementlar o'rtasida vergul kerak.", 'Между элементами нужна запятая.', 'You need a comma between elements.'));
tx(C, 's6.msgs.semi', L3("Nuqtali vergul qatorni tugatadi. Elementlar o'rtasiga oddiy vergul qo'yiladi.", 'Точка с запятой закончит строку. Между элементами ставят обычную запятую.', 'A semicolon ends the line. Between elements you put a plain comma.'));
tx(C, 's6.msgs.early', L3("Yopishga shoshilmang: sandiqqa uchta narsa kerak.", 'Не спеши закрывать: в сундуке должны быть три вещи.', 'Don’t close it yet: the chest needs three things.'));
tx(C, 's6.msgs.bracket', L3("Massiv kvadrat qavs bilan ochildi. Bu yerda boshqa qavslar kerak emas.", 'Массив уже открыт квадратной скобкой. Скобки другого вида здесь не нужны.', 'The array is already open with a square bracket. Other brackets aren’t needed here.'));
tx(C, 's6.msgs.close', L3("Narsalar uchta bo'ldi, endi massivni yoping.", 'Вещей уже три, теперь закрой массив.', 'That’s three things now, so close the array.'));
tx(C, 's6.hintLit', L3("Yonib turgan bo'lakchani bosing.", 'Нажми подсвеченный кусочек.', 'Tap the highlighted piece.'));
tx(C, 's6.hints[0]', L3("Ikkinchi qator kalitni qaysi katakdan qidiryapti? Massivda bu katak qayerda?", 'В какой ячейке вторая строка ищет ключ? Где эта ячейка в массиве?', 'Which cell does line two look in for the key? Where is that cell in the array?'));
tx(C, 's6.hints[1]', L3("Massiv: kvadrat qavs, qo'shtirnoqdagi narsalar vergul bilan, yana kvadrat qavs. Indeks bir, bu ikkinchi katak.", 'Массив: квадратная скобка, вещи в кавычках через запятую, снова квадратная скобка. Индекс один — это вторая ячейка.', 'An array: a square bracket, things in quotes with commas, another square bracket. Index one is the second cell.'));
tx(C, 's6.hints[2]', L3("Namunaga qarang: narsalar boshqa, yozilishi esa bir xil.", 'Посмотри на образец: вещи другие, а записано так же.', 'Look at the example: different things, but written the same way.'));
tx(C, 's6.example', L3('let box = ["tosh", "qum"];', 'let box = ["камень", "песок"];', 'let box = ["stone", "sand"];'));
tx(C, 's6.ok', L3("Sandiq ochildi! Kalit ikkinchi bo'lib turibdi, indeksi bir: shart aynan shu katakka qaraydi.",
 'Сундук открыт! Ключ стоит вторым, его индекс — один: именно туда смотрит условие.',
 'The chest is open! The key is second, at index one: exactly where the condition looks.'));
tx(C, 's7.eyebrow', L3('Sumkani tuzating', 'Почини инвентарь', 'Fix the inventory'));
tx(C, 's7.ask', L3("Buzuq qatorni bosing, keyin tuzatishni tanlang", 'Нажми сломанную строку, потом выбери исправление', 'Tap the broken line, then pick the fix'));
tx(C, 's7.askFix', L3("To'g'ri tuzatishni tanlang", 'Выбери верное исправление', 'Pick the right fix'));
tx(C, 's7.say', L3("Voy, sumka buzilibdi, ustiga-ustak uch joyda! Bu safar buzilishlar ham uch xil. Har bir kodda buzuq qatorni toping-da, tuzating.",
 'Вот беда: инвентарь сломался, да ещё в трёх местах! И поломки все разные. В каждом коде найди сломанную строку и почини.',
 'Oh no, the bag’s broken, and in three places! And this time the bugs are all different. Find the broken line in each code and fix it.'));
tx(C, 's7.rounds[0].goal', L3("Kerak: «Sumkada:», keyin «qilich»", 'Нужно: «В сумке:», потом «меч»', 'Goal: “In the bag:”, then “sword”'));
tx(C, 's7.r1say', L3("Konsol qizarib ketdi, hatto «Sumkada» xabari ham chiqmadi. Qizil xabar qaysi qatorni ko'rsatyapti, o'qing-chi.", 'Консоль покраснела, и даже «В сумке» не вышло. Прочитай, какую строку называет красное сообщение.', 'The console turned red, and not even “In the bag” came out. Read which line the red message points to.'));
tx(C, 's7.rounds[0].fixNo.plus', L3("Qo'shish belgisi ikki narsani bittaga yopishtirib qo'ydi. Narsalarni vergul ajratadi.", 'Плюс склеил две вещи в одну. Вещи разделяет запятая.', 'The plus sign glued two things into one. Things are separated by a comma.'));
tx(C, 's7.rounds[0].fixNo.semi', L3("Nuqtali vergul qatorni massivning o'rtasida tugatib qo'yadi. Narsalar o'rtasida vergul turadi.", 'Точка с запятой закончила бы строку посреди массива. Между вещами стоит запятая.', 'A semicolon would end the line in the middle of the array. A comma goes between things.'));
// ПРОПУЩЕНО: C.s7.below → дословно C.s7.below Урока 11 (строки 2 и 3 в R1)
tx(C, 's7.rounds[0].why', L3("Massiv elementlari o'rtasida vergul turadi. Usiz JavaScript bir narsa qayerda tugab, keyingisi qayerda boshlanishini bilmadi.", 'Между элементами массива стоит запятая. Без неё JavaScript не понял, где кончается одна вещь и начинается другая.', 'A comma goes between the elements of an array. Without it, JavaScript couldn’t tell where one thing ends and the next begins.'));
tx(C, 's7.rounds[0].hint1', L3("Qizil xabar yonidagi raqamga qarang: qaysi qator?", 'Посмотри на номер рядом с красным сообщением: какая строка?', 'Look at the number next to the red message: which line?'));
tx(C, 's7.rounds[0].hint2', L3("Massivda narsalar o'rtasida nima turadi? Birinchi ikkitasini qolganlari bilan solishtiring.", 'Что стоит между вещами в массиве? Сравни первые две с остальными.', 'What goes between things in an array? Compare the first two with the rest.'));
tx(C, 's7.rounds[1].goal', L3("Kerak: «Birinchi narsa: qilich»", 'Нужно: «Первая вещь: меч»', 'Goal: “First item: sword”'));
tx(C, 's7.r2say', L3("Birinchi narsa qalqon deb chiqdi. Qizil xabar yo'q. Buzilish qayerda?", 'Первой вещью назван щит. Красной ошибки нет. Где поломка?', 'The shield came out as the first item. There’s no red error. Where’s the bug?'));
tx(C, 's7.rounds[1].fixNo.byName', L3("Kvadrat qavsga narsa emas, katak raqami yoziladi. Bunday katak yo'q, shuning uchun undefined chiqdi.", 'В квадратные скобки пишут не вещь, а номер ячейки. Такой ячейки нет, поэтому вышло undefined.', 'The square brackets take a cell number, not a thing. There’s no such cell, so undefined came out.'));
tx(C, 's7.rounds[1].fixNo.round', L3("Oddiy qavslar funksiyani chaqiradi, inv esa massiv. Shuning uchun konsol qizardi. Raqam kvadrat qavsda yoziladi.", 'Круглые скобки вызывают функцию, а inv — массив. Поэтому консоль покраснела. Номер пишут в квадратных скобках.', 'Round brackets call a function, but inv is an array. That’s why the console turned red. The number goes in square brackets.'));
tx(C, 's7.rounds[1].arrOk', L3("Sumka joyida: qilich o'z o'rnida, indeksi nol. Muammo narsani oladigan qatorda.", 'Сумка в порядке: меч на месте, его индекс ноль. Беда в строке, которая достаёт вещь.', 'The bag is fine: the sword is there, at index zero. The trouble is in the line that takes the thing out.'));
tx(C, 's7.rounds[1].wrong', L3("Bu qator joyida. Qaysi narsa chiqdi? Uni qaysi qator oldi?", 'Эта строка в порядке. Какая вещь вышла? Какая строка её достала?', 'This line is fine. Which thing came out? Which line took it?'));
tx(C, 's7.rounds[1].why', L3("Indekslar noldan boshlanadi: birinchi narsa inv, kvadrat qavsda nol. Bir esa ikkinchi narsa.", 'Индексы начинаются с нуля: первая вещь — inv с индексом ноль. А один — это уже вторая.', 'Indexes start at zero: the first thing is inv at index zero. One is already the second thing.'));
tx(C, 's7.rounds[1].hint1', L3("Birinchi narsa o'rniga qaysi narsa chiqdi? Uni qaysi qator oldi?", 'Какая вещь вышла вместо первой? Какая строка её достала?', 'Which thing came out instead of the first? Which line took it?'));
tx(C, 's7.rounds[1].hint2', L3("Kvadrat qavsdagi raqamga qarang. Indekslar qaysi sondan boshlanadi?", 'Посмотри на номер в квадратных скобках. С какого числа начинаются индексы?', 'Look at the number in the square brackets. Which number do indexes start from?'));
tx(C, 's7.rounds[2].goal', L3("Kerak: «Eshik ochildi!», keyin «Yo'l davom etadi»", 'Нужно: «Дверь открылась!», потом «Путь продолжается»', 'Goal: “The door opened!”, then “The journey goes on”'));
tx(C, 's7.r3say', L3("Kalit sumkada bor, eshik esa ochilmadi. Buzuq qatorni toping.", 'Ключ в сумке есть, а дверь не открылась. Найди сломанную строку.', 'The key is in the bag, but the door didn’t open. Find the broken line.'));
tx(C, 's7.rounds[2].fixNo.value', L3("Gap so'zda emas. Indeksi uch bo'lgan katak yo'q, u yerda undefined, shart yana false.", 'Дело не в слове. Ячейки с индексом три нет — там undefined, и условие снова false.', 'It’s not about the word. There’s no cell with index three: it’s undefined there, so the condition is false again.'));
tx(C, 's7.rounds[2].fixNo.quote', L3("Qo'shtirnoqsiz kalit quti nomi bo'lib qoladi, bunday quti yo'q. Shuning uchun konsol qizardi. Matn qo'shtirnoqda yoziladi.", 'Без кавычек ключ — имя коробки, а такой нет. Поэтому консоль покраснела. Текст пишут в кавычках.', 'Without quotes, key is a box name, and there’s no such box. That’s why the console turned red. Text goes in quotes.'));
tx(C, 's7.rounds[2].arrOk', L3("Sumkada uchta narsa bor, kalit oxirgisi. Shart qaysi katakni so'rayotganiga qarang.", 'В сумке три вещи, ключ — последний. Посмотри, какую ячейку спрашивает условие.', 'There are three things in the bag, and the key is the last. Look at which cell the condition asks for.'));
tx(C, 's7.rounds[2].doorOk', L3("Bu qator joyida, unga shunchaki navbat kelmadi: shart false bo'ldi.", 'Эта строка в порядке, просто до неё не дошла очередь: условие дало false.', 'This line is fine; it just never got its turn: the condition came out false.'));
tx(C, 's7.rounds[2].wrong', L3("Bu qator joyida. Shart qaysi katakni so'rayapti?", 'Эта строка в порядке. Какую ячейку спрашивает условие?', 'This line is fine. Which cell is the condition asking for?'));
tx(C, 's7.rounds[2].why', L3("Sumkada uchta katak bor: nol, bir, ikki. Indeksi uch bo'lgan katak yo'q, u yerda undefined, shuning uchun shart har doim false edi.", 'В сумке три ячейки: ноль, один, два. Ячейки с индексом три нет, там undefined, поэтому условие всегда было false.', 'The bag has three cells: zero, one, two. There’s no cell with index three; it’s undefined there, so the condition was always false.'));
tx(C, 's7.rounds[2].hint1', L3("Shart qaysi katakni so'rayapti? Sumkada shunday katak bormi?", 'Какую ячейку спрашивает условие? Есть ли такая в сумке?', 'Which cell does the condition ask for? Is there such a cell in the bag?'));
tx(C, 's7.rounds[2].hint2', L3("Katak raqamlarini noldan sanang. Kalitning indeksi nechchi?", 'Посчитай номера ячеек от нуля. Какой индекс у ключа?', 'Count the cell numbers from zero. What’s the key’s index?'));
// ПРОПУЩЕНО: C.s7.hint3Line → как в Уроке 11 («Yonib turgan qatorni bosing.» / «Yonib turg
tx(C, 's7.right', [L3('Shu qator!', 'Она!', 'That line!'), L3("Ko'zingiz o'tkir ekan!", 'Зоркий глаз!', 'Sharp eyes!'), L3('Aynan shu!', 'Точно она!', 'That’s the one!')]);
tx(C, 's7.ok', L3("Sumka yana joyida! Vergul o'z joyiga qaytdi, birinchi narsa indeks nol bilan olindi, eshik esa kalitni topdi.",
 'Инвентарь снова в строю! Запятая на месте, первая вещь берётся по индексу ноль, а дверь нашла ключ.',
 'The bag is back in order! The comma is back, the first thing is taken at index zero, and the door found the key.'));
tx(C, 's8.eyebrow', L3("O'z sumkangiz", 'Своя сумка', 'Your own bag'));
tx(C, 's8.ask', L3("Massiv yarating, birinchi va uchinchi narsani oling", 'Создай массив и достань первую и третью вещь', 'Create an array and take out the first and third things'));
tx(C, 's8.cards', [L3('Sumka', 'Сумка', 'Bag'), L3("Cho'ntak", 'Карман', 'Pocket'), L3("Do'kon", 'Лавка', 'Shop')]);
tx(C, 's8.ph1', L3('massiv', 'массив', 'array'));
tx(C, 's8.ph2', L3('element', 'элемент', 'element'));
tx(C, 's8.ph3', L3('element', 'элемент', 'element'));
tx(C, 's8.say', L3("Mana, sumka endi sizniki! Tepada uning turini tanlang va ichiga o'z narsalaringizni soling, kamida uchta. Keyin birinchi va uchinchi narsani indeks bilan oling. Namuna yo'q, hammasini o'zingiz o'ylaysiz!",
 'Теперь сумка твоя! Выбери сверху, что это будет, и положи внутрь свои вещи, не меньше трёх. Потом достань первую и третью по индексу. Образца нет, всё придумываешь сам!',
 'Now the bag is yours! Pick what it is at the top and put your own things in it, at least three. Then take out the first and third things by index. No example this time: you think it all up yourself!'));
tx(C, 's8.checklist[0]', L3("Massivda kamida uchta element, vergul bilan", 'В массиве не меньше трёх элементов через запятую', 'At least three elements in the array, with commas'));
tx(C, 's8.checklist[1]', L3("«Birinchi:» qatorida birinchi element, indeks bilan olingan", 'В строке «Первая:» — первый элемент, взятый по индексу', 'The “First:” line shows the first element, taken by index'));
tx(C, 's8.checklist[2]', L3("«Uchinchi:» qatorida uchinchi element, indeks bilan olingan", 'В строке «Третья:» — третий элемент, взятый по индексу', 'The “Third:” line shows the third element, taken by index'));
tx(C, 's8.checklist[3]', L3("Konsolda qizil xabar ham, undefined ham yo'q", 'В консоли нет ни красной ошибки, ни undefined', 'No red error and no undefined in the console'));
tx(C, 's8.msgs.empty1', L3("Birinchi qatorga massiv yozing.", 'Впиши массив в первую строку.', 'Type an array into line one.'));
tx(C, 's8.msgs.empty2', L3("Ikkinchi qatordagi bo'sh joyga birinchi narsani oladigan kod yozing.", 'Впиши во вторую строку код, который достаёт первую вещь.', 'Type the code that takes out the first thing into line two.'));
tx(C, 's8.msgs.empty3', L3("Uchinchi qatordagi bo'sh joyga uchinchi narsani oladigan kod yozing.", 'Впиши в третью строку код, который достаёт третью вещь.', 'Type the code that takes out the third thing into line three.'));
// ПРОПУЩЕНО: C.s8.msgs.cyr → CYR_JS (вне кавычек)
tx(C, 's8.msgs.round', L3("Massiv oddiy qavslarda emas, kvadrat qavslarda yoziladi.", 'Массив пишут не в круглых, а в квадратных скобках.', 'An array goes in square brackets, not round ones.'));
tx(C, 's8.msgs.curly', L3("Massiv jingalak qavslarda emas, kvadrat qavslarda yoziladi.", 'Массив пишут не в фигурных, а в квадратных скобках.', 'An array goes in square brackets, not curly ones.'));
tx(C, 's8.msgs.noBracket', L3("Massiv kvadrat qavs bilan boshlanadi.", 'Массив начинается с квадратной скобки.', 'An array starts with a square bracket.'));
tx(C, 's8.msgs.noClose', L3("Massivni kvadrat qavs bilan yoping.", 'Закрой массив квадратной скобкой.', 'Close the array with a square bracket.'));
tx(C, 's8.msgs.comma', L3("Narsalar o'rtasida vergul yo'q. Konsoldagi qizil xabar ham birinchi qatorni ko'rsatyapti.", 'Между вещами нет запятой. Красное сообщение в консоли тоже указывает на первую строку.', 'There’s no comma between the things. The red message in the console points to line one too.'));
tx(C, 's8.msgs.syntax1', L3("Konsolda qizil xabar chiqdi: JavaScript massivni tushunmadi. Shaklini tekshiring: kvadrat qavs, qo'shtirnoqdagi narsalar vergul bilan, yana kvadrat qavs.", 'В консоли красное сообщение: JavaScript не понял массив. Проверь вид: квадратная скобка, вещи в кавычках через запятую, снова квадратная скобка.', 'There’s a red message in the console: JavaScript didn’t understand the array. Check its shape: a square bracket, things in quotes with commas, another square bracket.'));
tx(C, 's8.msgs.noQuote', L3("Qo'shtirnoqsiz narsa quti nomi bo'lib qoladi, bunday quti esa yo'q. Matnni qo'shtirnoqda yozing.", 'Вещь без кавычек — это имя коробки, а такой коробки нет. Текст пиши в кавычках.', 'A thing without quotes is a box name, and there’s no such box. Put text in quotes.'));
tx(C, 's8.msgs.few', L3("Sumkada uchtadan kam narsa bor, indeksi ikki bo'lgan katak yo'q.", 'В сумке меньше трёх вещей — ячейки с индексом два нет.', 'There are fewer than three things in the bag, so there’s no cell with index two.'));
tx(C, 's8.msgs.roundBr', L3("Oddiy qavslar funksiyani chaqiradi. Katak raqami kvadrat qavsda yoziladi.", 'Круглые скобки вызывают функцию. Номер ячейки пишут в квадратных скобках.', 'Round brackets call a function. The cell number goes in square brackets.'));
tx(C, 's8.msgs.arrName', L3("Sumkaning nomi birinchi qatordagidek bo'ladi.", 'Сумку зовут так, как в первой строке.', 'The bag is called what it says on line one.'));
tx(C, 's8.msgs.syntax', L3("Konsolda qizil xabar chiqdi: JavaScript pastdagi qatorni tushunmadi. Tekshiring: massiv nomi, keyin kvadrat qavsda son.", 'В консоли красное сообщение: JavaScript не понял нижнюю строку. Проверь: имя массива, потом число в квадратных скобках.', 'There’s a red message in the console: JavaScript didn’t understand a line below. Check: the array’s name, then a number in square brackets.'));
tx(C, 's8.msgs.literal', L3("Bu qo'lda yozilgan matn. Narsani sumkadan indeks bilan oling.", 'Это текст, написанный руками. Достань вещь из сумки по индексу.', 'That’s text typed by hand. Take the thing out of the bag by its index.'));
tx(C, 's8.msgs.wholeArr', L3("Bu qatorga butun sumka chiqdi. Massiv nomidan keyin kvadrat qavsda indeksni qo'shing.", 'В эту строку вышла вся сумка. Добавь после имени массива индекс в квадратных скобках.', 'The whole bag came out on that line. Add the index in square brackets after the array’s name.'));
tx(C, 's8.msgs.edge', L3("Narsalardan biri undefined bo'lib chiqdi: bunday katak yo'q. Indekslar noldan boshlanadi.", 'Одна из вещей вышла undefined: такой ячейки нет. Индексы начинаются с нуля.', 'One of the things came out as undefined: there’s no such cell. Indexes start at zero.'));
tx(C, 's8.msgs.fromOne1', L3("Birinchi bo'lib boshqa narsa chiqdi. Esingizda bo'lsin: birinchi narsaning indeksi nol.", 'Первой вышла не первая вещь. Помни: у первой вещи индекс ноль.', 'The first line shows a different thing. Remember: the first thing has index zero.'));
tx(C, 's8.msgs.fromOne3', L3("Uchinchi bo'lib boshqa narsa chiqdi. Indekslar noldan boshlanadi: uchinchi narsaga boshidan ikki qadam.", 'Третьей вышла не третья вещь. Индексы начинаются с нуля: до третьей вещи два шага от начала.', 'The third line shows a different thing. Indexes start at zero: the third thing is two steps from the start.'));
tx(C, 's8.msgs.hidden', L3("Boshqa narsalar solingan sumka bilan sinab ko'rdik: kerakli narsalar chiqmadi. Indekslarni tekshiring.", 'Мы проверили с сумкой, где другие вещи, — вышли не те. Проверь индексы.', 'We tried it with a bag of different things, and the wrong ones came out. Check the indexes.'));
tx(C, 's8.msgs.other', L3("Konsolda boshqa narsa chiqdi. Uchala qatorni tekshiring: tepada massiv, pastda massiv nomi va kvadrat qavsda indeks.", 'В консоли вышло другое. Проверь все три строки: наверху массив, ниже — имя массива и индекс в квадратных скобках.', 'Something else came out. Check all three lines: the array at the top, and below it the array’s name with an index in square brackets.'));
tx(C, 's8.hints[0]', L3("Oldin narsalarni kvadrat qavslar ichiga soling. Keyin birinchi va uchinchi narsani indeks bilan oling.", 'Сначала сложи вещи в квадратные скобки. Потом достань первую и третью по индексу.', 'First put the things inside square brackets. Then take out the first and third by index.'));
tx(C, 's8.hints[1]', L3("Narsalar qo'shtirnoqda, vergul bilan yoziladi. Indeks boshidan necha qadam ekanini aytadi: birinchi narsaga nol qadam.", 'Вещи — в кавычках, через запятую. Индекс говорит, сколько шагов от начала: до первой вещи ноль шагов.', 'Things go in quotes, with commas. The index says how many steps from the start: the first thing is zero steps away.'));
tx(C, 's8.hints[2]', L3("Namunaga qarang: cups massividan ikkinchi element olingan. O'zingiz tanlagan sumka uchun o'zingizning kodingizni yozing.", 'Посмотри на образец: из массива cups взят второй элемент. Свою напиши для выбранной сумки.', 'Look at the example: the second element is taken from the cups array. Write yours for the bag you picked.'));
tx(C, 's8.example', L3('let cups = ["oq", "qizil", "sariq"];   ·   console.log("Ikkinchi: " + cups[1]);', 'let cups = ["белая", "красная", "жёлтая"];   ·   console.log("Вторая: " + cups[1]);', 'let cups = ["white", "red", "yellow"];   ·   console.log("Second: " + cups[1]);'));
tx(C, 's8.ok', L3("Sumkangiz tayyor! Birinchi va uchinchi narsani indeks bilan oldingiz.",
 'Вот и готова твоя сумка! Первая и третья вещь взяты по индексу.',
 'There, your bag is ready! You took out the first and third things by index.'));
tx(C, 'e1.eyebrow', L3('Xulosa', 'Итог', 'Summary'));
tx(C, 'e1.ask', L3('Massivlar va indekslar', 'Массивы и индексы', 'Arrays and indexes'));
tx(C, 'e1.roles.arr', L3("[ ] massiv: bitta qutida ko'p qiymat, vergul bilan", '[ ] массив: много значений в одной коробке, через запятую', '[ ] an array: many values in one box, with commas'));
tx(C, 'e1.roles.idx', L3("inv[0] indeks: katak raqami, noldan boshlanadi", 'inv[0] индекс: номер ячейки, счёт с нуля', 'inv[0] the index: the cell number, starting at zero'));
tx(C, 'e1.roles.val', L3("Element oddiy qiymat: qutida, matnda, shartda", 'Элемент — обычное значение: в коробке, в тексте, в условии', 'An element is an ordinary value: in a box, in text, in a condition'));
tx(C, 'e1.roles.edge', L3("Katak yo'q: undefined, qizil xabar yo'q", 'Ячейки нет — undefined, красной ошибки нет', 'No cell: undefined, no red error'));
txk(C, 'e1.say', 'riddle', L3("Dars boshida men birinchi narsaning raqami bir, deb turib olgandim. Sanoqda yanglishibman! Indeks boshidan necha qadam ekanini aytadi. Birinchi narsa eng boshida turadi, uning indeksi nol.",
 'В начале урока я стоял на своём: у первой вещи номер один. Я просчитался! Индекс говорит, сколько шагов от начала. Первая вещь стоит в самом начале, её индекс ноль.',
 'At the start of the lesson I insisted the first thing was number one. I miscounted! The index says how many steps from the start. The first thing sits right at the start, so its index is zero.'));
txk(C, 'e1.say', 'arr', L3("Massiv bitta quti, unda ko'p qiymat bor. Ular kvadrat qavslar ichida, vergul bilan yoziladi.",
 'Массив — одна коробка, в ней много значений. Их пишут в квадратных скобках через запятую.',
 'An array is one box holding many values. They’re written inside square brackets, with commas.'));
txk(C, 'e1.say', 'idx', L3("Narsa katak raqami bilan olinadi, bu raqam indeks bo'ladi. Indekslar noldan boshlanadi.",
 'Вещь берут по номеру ячейки, этот номер — индекс. Индексы начинаются с нуля.',
 'You take a thing by its cell number, and that number is the index. Indexes start at zero.'));
txk(C, 'e1.say', 'val', L3("Olingan element oddiy qiymat: uni qutiga solsa ham, matnga yopishtirsa ham, shartda solishtirsa ham bo'ladi.",
 'Взятый элемент — обычное значение: его можно положить в коробку, склеить с текстом или сравнить в условии.',
 'An element you take out is an ordinary value: you can put it in a box, join it to text or compare it in a condition.'));
txk(C, 'e1.say', 'edge', L3("Massivda yo'q katakni so'rasangiz, undefined chiqadi, qizil xabar esa chiqmaydi. Shuning uchun narsa topilmasa, indeksni tekshiring.",
 'Спросишь ячейку, которой в массиве нет, — выйдет undefined, а красной ошибки не будет. Поэтому, если вещь не нашлась, проверь индекс.',
 'Ask for a cell that isn’t in the array and you get undefined, with no red error. So if a thing isn’t found, check the index.'));
txk(C, 'e1.say', 'own', L3("Mana, sizning sumkangiz: narsalar bitta qutida, har birini raqami bilan olasiz.",
 'А вот твоя сумка: вещи в одной коробке, и каждую ты достаёшь по номеру.',
 'And here’s your bag: the things are in one box, and you take each one out by its number.'));
txk(C, 'e1.say', null, L3("Barakalla! Hozir sumkada narsa kam, oxirgisini topish oson. Narsalar yigirmata bo'lsa-chi? Yoki o'yin davomida sumka o'zgarib tursa? Unda nechta narsa borligini va oxirgisi qaysi ekanini qanday bilamiz? Buni keyingi darsda ochamiz!",
 'Ура! Сейчас в сумке вещей немного, и последнюю найти легко. А если их будет двадцать? Или сумка будет меняться по ходу игры? Как тогда узнать, сколько в ней вещей и какая последняя? Это откроем на следующем уроке!',
 'Hooray! Right now there are only a few things in the bag, so the last one is easy to find. What if there were twenty? Or the bag kept changing during the game? How would we know how many things are in it and which one is last? We’ll find out next lesson!'));
