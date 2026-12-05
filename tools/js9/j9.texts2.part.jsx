// Новые ключи и правки решения методиста 03 (раздел 4) поверх авто-текстов из 02-redaktor.md (раздел 3).
// S4 R2: console / имя внутри квадратных скобок / нет inv
tx(C, 's4.rounds[1].msgs.log', L3("console.log uchinchi qatorda allaqachon bor. Bu yerga faqat hand qutisiga tushadigan narsani yozing: massiv nomi va indeks.",
  'console.log уже есть в третьей строке. Сюда впиши только то, что ляжет в hand: имя массива и индекс.',
  'console.log is already on line three. Here, type only what goes into hand: the array’s name and the index.'));
tx(C, 's4.rounds[1].msgs.byName', C.s4.rounds[0].msgs.byName);
tx(C, 's4.rounds[1].msgs.noInv', L3("Bu yerga sumkadagi narsa kerak: massiv nomi inv va kvadrat qavsda indeks.",
  'Здесь нужна вещь из сумки: имя массива inv и индекс в квадратных скобках.',
  'This needs a thing from the bag: the array name inv and an index in square brackets.'));
// S8: апостроф в слове, нет квадратных скобок, слово вместо номера в скобках
tx(C, 's8.msgs.apos', L3("So'zdagi apostrof yakka tirnoq bilan bir xil belgi, shuning uchun JavaScript matn shu yerda tugadi deb o'yladi. Narsalarni darsdagi kodlardagidek qo'shtirnoqqa oling.",
  'Апостроф в слове — тот же знак, что одинарная кавычка, и JavaScript решил, что текст здесь закончился. Возьми вещи в такие же кавычки, как в коде урока.',
  'The apostrophe in the word is the same mark as a single quote, so JavaScript thought the text ended there. Put the things in the same quotes as the lesson’s code.'));
tx(C, 's8.msgs.noIdx', L3("Bu yerga sumkadagi narsa kerak: massiv nomi va kvadrat qavsda indeks.",
  'Здесь нужна вещь из сумки: имя массива и индекс в квадратных скобках.',
  'This needs a thing from the bag: the array’s name and an index in square brackets.'));
tx(C, 's8.msgs.idxWord', L3("Kvadrat qavsga so'z emas, katak raqami yoziladi. Uni raqamlar bilan yozing.",
  'В квадратные скобки пишут не слово, а номер ячейки. Напиши его цифрами.',
  'The square brackets take a cell number, not a word. Write it in digits.'));
// Решения Урока 11, на которые ссылается решение: below, hint3, hint3Line
tx(C, 's7.below', L3("Bu qator umuman ishga tushmadi: kodda shunday xato bo'lsa, JavaScript birorta qatorni ham bajarmaydi. Qizil xabar yonidagi raqamga qarang.",
  'Эта строка даже не запустилась: при такой ошибке JavaScript не выполняет ни одной строки. Посмотри на номер у красного сообщения.',
  'This line didn’t even run: with an error like this, JavaScript runs no lines at all. Look at the number next to the red message.'));
tx(C, 's7.hint3', L3("Yonib turgan tuzatishni tanlang.", 'Выбери подсвеченное исправление.', 'Pick the highlighted fix.'));
tx(C, 's7.hint3Line', L3("Yonib turgan qatorni bosing.", 'Нажми подсвеченную строку.', 'Tap the highlighted line.'));
// S8: образец — две строки (в авто-тексте они склеены через «·»)
['uz', 'ru', 'en'].forEach((l) => { C.s8.example[l] = C.s8.example[l].replace(/\s+·\s+/, '\n'); });
// S4: ok не повторяет слово заголовка панели («Barakalla!» — заголовок платформы)
tx(C, 's4.ok', L3("Qalqon qo'lda! Element hand qutisiga tushdi va matnga yopishdi, xuddi oddiy qiymatdek.",
  'Ура! Щит в руке! Элемент лёг в коробку hand и склеился с текстом, как обычное значение.',
  'Hooray! The hero is holding the shield! The element dropped into the hand box and joined the text, just like an ordinary value.'));
