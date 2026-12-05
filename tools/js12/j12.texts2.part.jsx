// Решение методиста 03 (п. 4) и общие куски поверх авто-текстов из 02-redaktor.md (раздел 3). Тексты — дословно; новые ключи помечены.
tx(C, 's1.askDone', L3("Topishmoq: console.log(coins) konsolga 50 chiqaradimi?", 'Загадка: console.log(coins) выведет 50?', 'Riddle: will console.log(coins) print 50?'));
tx(C, 'e1.ask', L3('Obyektlar: xususiyatlarni nuqta bilan olish', 'Объекты: свойства через точку', 'Objects: properties with a dot'));
// S4 R1: whole — текст Урока 17 (S3 R1); literal — новый (03, п. 4)
tx(C, 's4.rounds[0].msgs.whole', L3("Bu qator kodda allaqachon bor. Faqat matndan keyin turadigan narsani yozing.", 'Эта строка уже есть в коде. Впиши только то, что встанет после текста.', 'That line is already in the code. Type only what goes after the text.'));
tx(C, 's4.rounds[0].msgs.literal', L3("Bu qo'shtirnoqdagi matn: konsol uni o'zgartirmay chiqaradi. Tangalarni obyektning o'zidan oling: hero, nuqta, coins.", 'Это текст в кавычках: консоль печатает его как есть. Возьми монеты у самого объекта: hero, точка, coins.', 'That’s text in quotes: the console prints it as it is. Take the coins from the object itself: hero, a dot, coins.'));
// Образцы третьей ступени: ни один не совпадает с ответом урока
tx(C, 's4.rounds[0].example', L3('cat.age', 'cat.age', 'cat.age'));
tx(C, 's4.rounds[1].example', L3('{ title: "' + 'Ertak' + '", pages: 40 }', '{ title: "Сказка", pages: 40 }', '{ title: "Fairy tale", pages: 40 }'));
tx(C, 's6.example', L3('cat.food -= bowl.size;', 'cat.food -= bowl.size;', 'cat.food -= bowl.size;'));
tx(C, 's4.rounds[1].msgs.noEndQuote', L3("Qo'shtirnoq juftsiz qolgan: matnning ikkala tomonida bir xil qo'shtirnoq turishi kerak.", 'У кавычки нет пары: с обеих сторон текста должна стоять одинаковая кавычка.', 'A quote has no partner: the same kind of quote must stand on both sides of the text.'));
tx(C, 's8.msgs.noEndQuote', C.s4.rounds[1].msgs.noEndQuote);
// S4 R2: other — ссылка на S4 R1 (03, п. 4)
tx(C, 's4.rounds[1].msgs.other', C.s4.rounds[0].msgs.other);
// S6 (03, п. 4): set — «qiymat», minusOnly ru — «в монеты героя»
tx(C, 's6.msgs.set', L3("Bitta tenglik belgisi tangalar o'rniga yangi qiymat qo'yadi: yig'ilgan tangalar yo'qoladi. Bor tangalardan ayirish kerak.", 'Один знак равно положит новое значение вместо монет — накопленное пропадёт. Нужно вычесть из того, что есть.', 'A single equals sign puts a new value in place of the coins, and the saved coins are lost. You need to subtract from what’s there.'));
tx(C, 's6.msgs.minusOnly', L3("Minus faqat hisoblaydi, qahramon tangalariga hech narsa solmaydi.", 'Минус только считает, а в монеты героя ничего не кладёт.', 'Minus only calculates; it puts nothing into the hero’s coins.'));
// S7: «не та строка» в R1 и подсказки третьей ступени — дословно Урок 11 (tools/js6/j6.src.jsx)
tx(C, 's7.below', L3("Bu qator umuman ishga tushmadi: kodda shunday xato bo'lsa, JavaScript birorta qatorni ham bajarmaydi. Qizil xabar yonidagi raqamga qarang.",
 'Эта строка даже не запустилась: при такой ошибке JavaScript не выполняет ни одной строки. Посмотри на номер у красного сообщения.',
 'This line didn’t even run: with an error like this, JavaScript runs no lines at all. Look at the number next to the red message.'));
tx(C, 's7.hint3', L3("Yonib turgan tuzatishni tanlang.", 'Выбери подсвеченное исправление.', 'Pick the highlighted fix.'));
tx(C, 's7.hint3Line', L3("Yonib turgan qatorni bosing.", 'Нажми подсвеченную строку.', 'Tap the highlighted line.'));
tx(C, 's7.rounds[2].objOk', C.s7.rounds[1].objOk);
// S8: общие причины — те же тексты, что в S4 R2; apos — Урок 16 (urok-16/03, п. 4); rewrite2, newUnd — новые (03, п. 4)
['arrNot', 'round', 'noCurly', 'noClose', 'eqNot', 'semiNot', 'comma'].forEach((k) => tx(C, 's8.msgs.' + k, C.s4.rounds[1].msgs[k]));
tx(C, 's8.msgs.syntax1', C.s4.rounds[1].msgs.syntax);
tx(C, 's8.msgs.noQuote', C.s4.rounds[1].msgs.noQuote);
tx(C, 's8.msgs.call', C.s4.rounds[0].msgs.call);
tx(C, 's8.msgs.apos', L3("Matn ichidagi apostrof yakka tirnoq bilan bir xil belgi, shuning uchun JavaScript matn shu yerda tugadi deb o'yladi. Matnni darsdagi kodlardagidek qo'shtirnoqqa oling.",
  'Апостроф в тексте — тот же знак, что одинарная кавычка, и JavaScript решил, что текст здесь закончился. Возьми текст в такие же кавычки, как в коде урока.',
  'The apostrophe in the text is the same mark as a single quote, so JavaScript thought the text ended there. Put the text in the same quotes as the lesson’s code.'));
tx(C, 's4.rounds[1].msgs.apos', C.s8.msgs.apos);
tx(C, 's8.msgs.rewrite2', L3("Obyekt nomidan keyin darhol belgi turibdi: qutiga butun obyekt o'rniga yangi qiymat tushadi, xususiyatlar yo'qoladi. Bitta xususiyat nuqta orqali o'zgartiriladi.", 'Сразу после имени объекта стоит знак — и в коробку вместо всего объекта ляжет новое значение, свойства пропадут. Одно свойство меняют через точку.', 'There’s a sign right after the object’s name: a new value lands in the box instead of the whole object, and the properties are lost. You change one property with a dot.'));
tx(C, 's8.msgs.newUnd', L3("Yangi xususiyat paydo bo'ldi, lekin uning qiymati undefined. Unga matn yoki son bering.", 'Новое свойство появилось, но его значение — undefined. Дай ему текст или число.', 'The new property appeared, but its value is undefined. Give it some text or a number.'));
// Правки по независимой оценке 05.12.2026 (новые причины; тексты на трёх языках)
tx(C, 's4.rounds[1].msgs.strNum', L3("Qo'shtirnoq ichidagi son matn bo'ladi. Kuchni raqam bilan yozing, qo'shtirnoqsiz.", 'Число в кавычках становится текстом. Силу пишут цифрами, без кавычек.', 'A number in quotes becomes text. Write the power with digits, no quotes.'));
tx(C, 's4.rounds[0].msgs.name2', L3("Bunday quti yo'q. Nomni tekshiring.", 'Такой коробки нет. Проверь имя.', 'There’s no such box. Check the name.'));
tx(C, 's8.msgs.whole1', L3("«let» bilan boshlanadigan qator kodda allaqachon bor. Faqat obyektning o'zini yozing.", 'Строка с let уже есть в коде. Впиши только сам объект.', 'The line with let is already in the code. Type only the object itself.'));
tx(C, 's8.msgs.typoNum', L3("Ikkinchi qatorda xususiyat nomi boshqacha chiqdi, shuning uchun yangi xususiyat paydo bo'ldi, eskisi esa o'zgarmadi. Nomni harfma-harf tekshiring.", 'Во второй строке имя свойства вышло другим, поэтому появилось новое свойство, а прежнее не изменилось. Проверь имя буква за буквой.', 'In line two the property name came out different, so a new property appeared and the old one didn’t change. Check the name letter by letter.'));
