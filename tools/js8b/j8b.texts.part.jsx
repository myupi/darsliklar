// АВТО: тексты из docs/resheniya-js/urok-15/02-redaktor.md (раздел 3); правки раздела 5 и решения 03 — в j8b.texts2.part.jsx
tx(UI, 'notRun', L3('bajarilmadi', 'не выполнилась', 'not run'));
tx(UI, 'retChip', L3('javob: {v}', 'ответ: {v}', 'answer: {v}'));
tx(UI, 'colRet', L3('Javob', 'Ответ', 'Answer'));
// ПРОПУЩЕНО: UI.nextLesson → как в Уроке 11: L3('Keyingi dars', 'Следующий урок', 'Next l
tx(UI, 'next', L3('Massivlar va indekslar', 'Массивы и индексы', 'Arrays and indexes'));
tx(OUT, 'total', L3('Jami: ', 'Итого: ', 'Total: '));
tx(OUT, 'left', L3('Qoldi: ', 'Осталось: ', 'Left: '));
tx(OUT, 'coins', L3('Tanga: ', 'Монеты: ', 'Coins: '));
tx(OUT, 'result', L3('Natija: ', 'Результат: ', 'Result: '));
tx(OUT, 'noMoney', L3('Tanga yetmaydi', 'Монет не хватает', 'Not enough coins'));
tx(OUT, 'ready', L3('Tayyor', 'Готово', 'Done'));
tx(OUT, 'finish', L3('Finish', 'Финиш', 'Finish'));
tx(OUT, 'thanks', L3('Rahmat!', 'Спасибо!', 'Thank you!'));
tx(OUT, 'added', L3("Savatga qo'shildi", 'Добавлено в корзину', 'Added to cart'));
tx(OUT, 'shop', L3("Do'kon", 'Лавка', 'Shop'));
tx(OUT, 'tanga', L3(' tanga', ' монет', ' coins'));
tx(OUT, 'redErr', L3('Qizil xabar', 'Красная ошибка', 'A red error'));
tx(OUT, 'item1', L3('Qilich', 'Меч', 'Sword'));
tx(OUT, 'item2', L3('Qalqon', 'Щит', 'Shield'));
tx(OUT, 'item3', L3('Olma', 'Яблоко', 'Apple'));
tx(C, 'h2.eyebrow', L3('Funksiyaning javobi', 'Ответ функции', 'The function’s answer'));
tx(C, 'h2.ask', L3('Taxmin qiling: konsolda nima chiqadi?', 'Угадай: что появится в консоли?', 'Guess: what will the console show?'));
tx(C, 'h2.askDone', L3("Topishmoq: funksiya javobni konsolda ko'rsatsa, dasturga ham bergan bo'ladimi?", 'Загадка: функция вывела ответ — значит, и отдала его?', 'Riddle: if a function prints its answer, has it given it back too?'));
tx(C, 'h2.right', L3('Topdingiz!', 'В точку!', 'Spot on!'));
tx(C, 'h2.wrong', L3("Men ham boshqacha kutgandim!", 'Я тоже ждал другого!', 'I expected something else too!'));
tx(C, 'h2.say[0]', L3("Salom! O'tgan darsdagi bonus funksiyasi esingizdami? Bu safar uni to'rtinchi qatorda to'g'ridan-to'g'ri console.log qavslari ichida chaqiryapman. Funksiya o'ttiz tanga deb yozadi, demak, uning javobi shu! Tashqaridagi console.log esa shu javobni yana bir marta ko'rsatadi. Konsolda ikki marta o'ttiz tanga chiqadi! Siz nima deysiz? Taxmin qiling.",
 'Привет! Помнишь функцию bonus из прошлого урока? Теперь я вызываю её в четвёртой строке прямо в скобках console.log. Функция напишет «тридцать монет» — значит, это и есть её ответ! А внешний console.log покажет этот ответ ещё раз. В консоли будет два раза «тридцать монет»! А ты как думаешь? Угадай.',
 'Hi! Remember the bonus function from last lesson? This time I’m calling it on line four, right inside the brackets of console.log. The function will print thirty coins, so that must be its answer! And the outer console.log will show that answer once more. The console will show thirty coins twice! What do you think? Make a guess.'));
tx(C, 'h2.say[1]', L3("Konsolning ikkinchi qatorida undefined?! Hisob qatoriga qarang: o'ttiz bilan chaqirilgan bonus undefined bo'lib qoldi. Axir funksiya o'ttiz tanga deb yozgan edi-ku! Ishonchim komil edi… Bu darsda funksiya dasturga nimani qaytarishini bilib olamiz va qayerda adashganimni topamiz.",
 'Во второй строке консоли undefined?! Смотри на «Расчёт»: вызов bonus с тридцатью превратился в undefined. Но ведь функция написала «тридцать монет»! Я был уверен… На этом уроке узнаем, что функция отдаёт программе, и найдём, где я ошибся.',
 'Undefined on the second line of the console?! Look at the Calculation: bonus called with thirty turned into undefined. But the function did print thirty coins! I was so sure… In this lesson we’ll find out what a function gives back to the program, and where I went wrong.'));
tx(C, 's1.eyebrow', L3("return so'zi", 'Слово return', 'The word return'));
tx(C, 's1.ask', L3("Kuzatib turing: funksiya javobni qayerga qaytaradi?", 'Следи: куда функция отдаёт ответ?', 'Keep watching: where does the function send its answer?'));
tx(C, 's1.askDone', L3("return javobni chaqirilgan joyga qaytaradi", 'return отдаёт ответ туда, где вызов', 'return sends the answer back to where the call is'));
tx(C, 's1.say', L3("O'yinimda do'kon ochildi! Bitta sehrli eliksir ellik tanga turadi. Nechta olsangiz, xarid narxini price funksiyasi hisoblaydi, price inglizchada «narx» degani. Qani, u qanday ishlarkin? Kuzatib turing.",
 'В моей игре открылась лавка! Одно волшебное зелье стоит пятьдесят монет. Сколько ни возьмёшь, цену покупки считает функция price. Как же она работает? Следи.',
 'A shop has opened in my game! One magic potion costs fifty coins. However many you buy, the price function works out the total. So how does it work? Keep watching.'));
tx(C, 's1.steps[0]', L3("To'rtinchi qator funksiyani uch bilan chaqirdi. count qutisiga uch tushdi, buni o'tgan darsdan bilamiz.",
 'Четвёртая строка вызвала функцию с тремя. В коробку count легло три — это мы уже знаем с прошлого урока.',
 'Line four called the function with three. Three dropped into the count box: we know that from last lesson.'));
tx(C, 's1.steps[1]', L3("Endi yangi so'z: return, ya'ni «qaytar» degani. JavaScript return so'zidan keyin nima yozilgan bo'lsa, shuni hisoblaydi: uchni ellikka ko'paytirsak, bir yuz ellik bo'ladi. Keyin javobni funksiya chaqirilgan joyga qaytaradi. Diqqat qiling: konsol hali ham bo'm-bo'sh. return hech narsani konsolga chiqarmaydi.",
 'А вот новое слово: return, то есть «верни». JavaScript считает то, что написано после return: три умножить на пятьдесят — сто пятьдесят. Потом отдаёт ответ туда, где функцию вызвали. Заметь: консоль по-прежнему пустая. return ничего не выводит в консоль.',
 'And here’s a new word: return. JavaScript works out whatever comes after return: three times fifty is a hundred and fifty. Then it sends the answer back to where the function was called. Notice: the console is still empty. return doesn’t print anything.'));
tx(C, 's1.steps[2]', L3("JavaScript to'rtinchi qatorga qaytdi, bu safar quruq qo'l bilan emas: javobni olib keldi. Xuddi sehrdek: uch bilan chaqirilgan price bir yuz ellikka aylandi. Shu son total qutisiga tushdi.",
 'JavaScript вернулся в четвёртую строку, и на этот раз не с пустыми руками: он принёс ответ. Вызов price с тремя как будто превратился в сто пятьдесят. Это число и легло в коробку total.',
 'JavaScript went back to line four, and this time not empty-handed: it brought the answer. It’s as if price called with three turned into a hundred and fifty. That number dropped into the total box.'));
tx(C, 's1.steps[3]', L3("Mana, javob dasturning qo'lida: u bilan xohlaganini qila oladi. Bu yerda matnga qo'shib, konsolga chiqardi.",
 'Теперь ответ у программы, и она делает с ним что хочет. Здесь — склеивает с текстом и выводит в консоль.',
 'Now the answer belongs to the program, and it can do whatever it likes with it. Here it joins it to some text and prints it.'));
tx(C, 's1.steps[4]', L3("Javobni qutiga solmasa ham bo'ladi. Bu safar chaqirish console.log qavslari ichida turibdi: funksiya yuzni qaytardi, console.log esa uni ko'rsatdi.",
 'Ответ можно и не класть в коробку. Здесь вызов стоит прямо в скобках console.log: функция отдала сто, а console.log его показал.',
 'You don’t have to put the answer in a box. This time the call sits right inside the brackets of console.log: the function returned a hundred, and console.log showed it.'));
tx(C, 's1.steps[5]', L3("Demak, return javobni chaqirilgan joyga qaytaradi. Chaqirish esa shu javobga aylanadi.",
 'Итак: return отдаёт ответ туда, где стоит вызов. А вызов превращается в этот ответ.',
 'So: return sends the answer back to where the call is. And the call turns into that answer.'));
tx(C, 's1.help[0]', L3("To'rtinchi qatorga qarang: qaytish qadamida chaqirish yonida javob paydo bo'ladi. Hisob qatoriga ham qarang.",
 'Смотри на четвёртую строку: на шаге возврата у вызова появляется ответ. И на «Расчёт».',
 'Look at line four: on the return step, the answer appears next to the call. And look at the Calculation.'));
tx(C, 's1.help[1]', L3("return funksiya ichida yoziladi. U o'zidan keyin turgan narsani hisoblaydi va javobni funksiya chaqirilgan joyga qaytaradi. Konsolga esa return hech narsa chiqarmaydi.",
 'return пишут внутри функции. Он считает то, что стоит после него, и отдаёт ответ туда, где функцию вызвали. А в консоль return ничего не выводит.',
 'return is written inside a function. It works out what comes after it and sends the answer back to where the function was called. It prints nothing to the console.'));
tx(C, 's1.help[2]', L3("Hayotda ham shunday: oshpazga «to'rt kishilik palov» deysiz. U pishiradi-da, laganni qo'lingizga beradi. Endi palov sizda: dasturxonga qo'yasizmi, mehmonlarga ulashasizmi, o'zingiz hal qilasiz.",
 'В жизни так же: ты говоришь повару «плов на четверых». Он готовит и отдаёт блюдо тебе в руки. Теперь плов у тебя: поставить на стол или угостить гостей — решаешь ты.',
 'Same in life: you tell the cook “pilaf for four”. They cook it and hand you the dish. Now the pilaf is yours: put it on the table or share it with guests, you decide.'));
tx(C, 's2.eyebrow', L3("Javobni qaytaring", 'Пусть функция отдаст ответ', 'Return the answer'));
tx(C, 's2.ph', L3('kod', 'код', 'code'));
tx(C, 's2.say', L3("Endi navbat sizga! price funksiyasi narxni hisoblaydi, lekin javobni qaytarmayapti. Pastda esa total qutisi uni kutib turibdi. Bo'sh joyga nima yozasiz? Yozing-da, ishga tushiring.",
 'Теперь твоя очередь! Функция price считает цену, но ответ не отдаёт. А внизу его ждёт коробка total. Что впишешь в пропуск? Напиши и запусти.',
 'Your turn! The price function works out the price, but it isn’t returning the answer. And down below, the total box is waiting for it. What will you write in the gap? Write it and run.'));
tx(C, 's2.rounds[0].ask', L3("Funksiya narxni qaytarsin", 'Сделай так, чтобы функция отдала цену', 'Make the function return the price'));
tx(C, 's2.rounds[0].goal', L3("Kerak: «Jami: 200»", 'Нужно: «Итого: 200»', 'Goal: “Total: 200”'));
tx(C, 's2.rounds[0].right', L3("Zo'r! Funksiya ikki yuzni qaytardi, u total qutisiga tushdi.", 'Супер! Функция отдала двести, и они легли в total.', 'Awesome! The function returned two hundred, and it dropped into total.'));
tx(C, 's2.rounds[0].hints[0]', L3("Pastda total qutisi javobni kutyapti. Qaysi so'z javobni funksiyadan qaytaradi?", 'Внизу ответ ждёт коробка total. Какое слово отдаёт ответ из функции?', 'Down below, the total box is waiting for the answer. Which word sends the answer back out of the function?'));
tx(C, 's2.rounds[0].hints[1]', L3("Bu darsda yangi so'z kerak. U hisobdan oldin turadi.", 'Нужно новое слово из этого урока. Его ставят перед расчётом.', 'You need a new word from this lesson. It goes before the calculation.'));
tx(C, 's2.rounds[0].hints[2]', L3("Namunaga qarang: bu boshqa funksiyaning qatori. O'zingiznikini xuddi shunday boshlang.", 'Посмотри на образец: это строка другой функции. Свою начни так же.', 'Look at the example: it’s a line from a different function. Start yours the same way.'));
tx(C, 's2.rounds[0].example', L3('return n + 5;', 'return n + 5;', 'return n + 5;'));
tx(C, 's2.rounds[0].msgs.log', L3("Narxni ko'rsatish emas, qaytarish kerak. Qarang: pastda total qutisi uni kutib turibdi.", 'Цену нужно не показать, а отдать. Смотри: внизу её ждёт коробка total.', 'The price needs to be returned, not shown. Look: the total box below is waiting for it.'));
tx(C, 's2.rounds[0].msgs.noRet', L3("Oz qoldi! Narx hisoblandi, lekin funksiya ichida qolib ketdi: total qutisiga undefined keldi.", 'Почти! Цена посчиталась, но осталась внутри функции: в total пришло undefined.', 'Close! The price was worked out, but it stayed inside the function: undefined arrived in total.'));
tx(C, 's2.rounds[0].msgs.other', L3("Chiqqan xabar «Kerak» kartochkasidagidan boshqacha. Bo'sh joyga faqat bitta so'z kerak.", 'Вышло не то, что на карточке «Нужно». В пропуск нужно одно слово.', 'What came out doesn’t match the Goal card. The gap needs just one word.'));
tx(C, 's2.rounds[1].say', L3("Mana, boshqa funksiya: double, inglizchada «ikki baravar» degani. U tangalarni ikki baravar ko'paytirib qaytarishi kerak. Ichidagi qatorni bu safar butunlay o'zingiz yozasiz.",
 'Теперь другая функция: double, по-английски «удвоить». Она должна удвоить монеты и отдать ответ. Строку внутри на этот раз пишешь целиком сам.',
 'Now a different function: double. It should double the coins and return the answer. This time you write the line inside all by yourself.'));
tx(C, 's2.rounds[1].ask', L3("Funksiya nima qaytarishini yozing", 'Напиши, что отдаёт функция', 'Write what the function returns'));
tx(C, 's2.rounds[1].goal', L3("Kerak: tangalar ikki baravar bo'lsin, «Tanga: 50»", 'Нужно: монет вдвое больше — «Монеты: 50»', 'Goal: twice the coins, “Coins: 50”'));
tx(C, 's2.rounds[1].colIn', L3('double(…)', 'double(…)', 'double(…)'));
tx(C, 's2.rounds[1].hints[0]', L3("Funksiya nimani qaytarishi kerak? Tangalar qaysi qutida turibdi?", 'Что функция должна отдать? В какой коробке лежат монеты?', 'What should the function return? Which box are the coins in?'));
tx(C, 's2.rounds[1].hints[1]', L3("Qator shunday bo'ladi: return, keyin coins bilan hisob.", 'Строка такая: return, потом расчёт с coins.', 'The line goes: return, then a calculation with coins.'));
tx(C, 's2.rounds[1].hints[2]', L3("Namunaga qarang: bu boshqa funksiya, u uch baravar ko'pini qaytaradi. O'zingiznikini xuddi shunday yozing.", 'Посмотри на образец: другая функция, она отдаёт втрое больше. Свою напиши так же.', 'Look at the example: a different function that returns three times as much. Write yours the same way.'));
tx(C, 's2.rounds[1].example', L3('return n * 3;', 'return n * 3;', 'return n * 3;'));
tx(C, 's2.rounds[1].msgs.log', L3("Qarang: son konsolda ko'rindi, lekin c qutisiga undefined keldi. Javobni chaqirilgan joyga qaysi so'z qaytaradi?", 'Смотри: число показалось в консоли, а в коробку c пришло undefined. Какое слово отдаёт ответ туда, где вызов?', 'Look: the number showed up in the console, but undefined arrived in the c box. Which word sends the answer back to where the call is?'));
tx(C, 's2.rounds[1].msgs.noRet', L3("Son hisoblandi-yu, yo'qolib ketdi: return bo'lmasa, funksiya hech narsa qaytarmaydi.", 'Число посчиталось и пропало: без return функция ничего не отдаёт.', 'The number was worked out and then vanished: without return, a function gives nothing back.'));
tx(C, 's2.rounds[1].msgs.other', L3("Boshqa son chiqdi. «Kerak» kartochkasiga qarang.", 'Вышло другое число. Посмотри на «Нужно».', 'A different number came out. Check the Goal card.'));
tx(C, 's2.ok', L3("A'lo! Funksiya o'zi hisoblayapti: yigirma beshni bersangiz, ellikni qaytaradi, yettini bersangiz, o'n to'rtni.",
 'Здорово! Функция считает сама: дай ей двадцать пять — отдаст пятьдесят, дай семь — отдаст четырнадцать.',
 'Brilliant! The function does the maths itself: give it twenty-five and it returns fifty, give it seven and it returns fourteen.'));
tx(C, 's2.msgs.empty', L3("Bo'sh joyga kod yozing.", 'Впиши код в пропуск.', 'Type some code into the gap.'));
// ПРОПУЩЕНО: C.s2.msgs.cyr → CYR_JS (общий курса)
tx(C, 's2.msgs.letIn', L3("let funksiya ichida yangi quti ochadi. Bu quti funksiya bilan birga yo'qoladi, tashqariga esa hech narsa qaytmaydi.", 'let открывает новую коробку внутри функции. Она исчезнет вместе с функцией, а наружу ничего не вернётся.', 'let opens a new box inside the function. It disappears along with the function, and nothing comes back out.'));
tx(C, 's2.msgs.kwTypo', L3("return so'zini harfma-harf tekshiring: uning hamma harflari kichik lotin harflari bo'ladi.", 'Проверь слово return буква за буквой: в нём только маленькие латинские буквы.', 'Check the word return letter by letter: it’s all small Latin letters.'));
tx(C, 's2.msgs.retEmpty', L3("Hechqisi yo'q! return so'zidan keyin hech narsa yo'q, shuning uchun funksiya undefined qaytardi. U nimani qaytarishi kerak?", 'Ничего страшного! После return ничего нет, поэтому функция отдала undefined. Что она должна отдать?', 'No worries! There’s nothing after return, so the function returned undefined. What should it return?'));
tx(C, 's2.msgs.name', L3("Funksiya ichida bunday quti yo'q. Tangalar parametrda turibdi: birinchi qatorga qarang.", 'Такой коробки внутри функции нет. Монеты лежат в параметре — посмотри на первую строку.', 'There’s no such box inside the function. The coins are in the parameter: look at line one.'));
tx(C, 's2.msgs.syntax', L3("Konsolda qizil xabar chiqdi: JavaScript qatorni tushunmadi. return so'zini va undan keyingi hisobni tekshiring.", 'В консоли красное сообщение: JavaScript не понял строку. Проверь слово return и расчёт после него.', 'There’s a red message in the console: JavaScript didn’t understand the line. Check the word return and the calculation after it.'));
tx(C, 's2.msgs.fixed', L3("Shoshilmang! Yigirma besh bilan to'g'ri chiqdi, lekin yetti bilan ham o'sha son chiqdi. Funksiya tayyor sonni emas, parametrdan hisoblangan javobni qaytarishi kerak.", 'Не спеши! С двадцатью пятью вышло верно, а с семью — снова то же число. Функция должна отдавать не готовое число, а ответ, посчитанный из параметра.', 'Not so fast! It worked with twenty-five, but with seven the same number came out again. The function should return an answer worked out from the parameter, not a ready-made number.'));
tx(C, 's2.msgs.num', L3("Boshqa son chiqdi. «Kerak» kartochkasiga qarang.", 'Вышло другое число. Посмотри на «Нужно».', 'A different number came out. Check the Goal card.'));
tx(C, 's3.eyebrow', L3('Taxmin qiling', 'Угадай', 'Guess'));
tx(C, 's3.ask', L3('Konsolda nima chiqadi?', 'Что появится в консоли?', 'What will the console show?'));
tx(C, 's3.say', L3("Endi JavaScript o'rniga siz o'ylaysiz! Kodni qatorma-qator o'qing-da, konsolda nima chiqishini taxmin qiling. Birinchi kod topishmog'imni tekshiradi: funksiya ichida return yo'q, faqat console.log bor.",
 'Теперь думаешь ты вместо JavaScript! Прочитай код строка за строкой и угадай, что появится в консоли. Первый код проверяет мою загадку: в функции нет return, есть только console.log.',
 'Now you do the thinking instead of JavaScript! Read the code line by line and guess what the console will show. The first code tests my riddle: there’s no return in the function, only console.log.'));
tx(C, 's3.right', [L3("To'ppa-to'g'ri!", 'Именно так!', 'Exactly right!'), L3('Xuddi shunday!', 'Точно!', 'Exactly!'), L3("To'g'ri!", 'Верно!', 'Right!')]);
tx(C, 's3.riddle', L3("Mana, qayerda adashgan ekanman! Funksiya javobni chiqargan bo'lsa, uni qaytardi ham, deb o'ylagandim. Lekin console.log sonni faqat bizga, konsolda ko'rsatadi. Dasturga javobni bitta so'z qaytaradi: return. return bo'lmasa, chaqirish undefined bo'lib qoladi. Topishmoqda ham shuning uchun undefined chiqqan edi.",
 'Вот где я ошибся! Я думал: раз функция вывела ответ, значит, и отдала его. Но console.log только показывает число нам, в консоли. Программе ответ отдаёт одно слово — return. Нет return — вызов превращается в undefined. Поэтому в загадке и вышло undefined.',
 'So that’s where I went wrong! I thought that if a function printed its answer, it had given it back too. But console.log only shows the number to us, in the console. Only one word gives the answer back to the program: return. With no return, the call turns into undefined. That’s why the riddle printed undefined.'));
tx(C, 's3.rounds[0].no.kodi', L3("Men ham shunday o'ylagandim! Lekin «Hisob» qatoriga qarang: total qutisiga undefined keldi. Ichkaridagi console.log bir yuz ellikni faqat ko'rsatdi.", 'Так думал и я! Но смотри на «Расчёт»: в total пришло undefined. console.log внутри функции только показал сто пятьдесят.', 'That’s what I thought too! But look at the Calculation: undefined arrived in total. The console.log inside only showed a hundred and fifty.'));
tx(C, 's3.rounds[0].no.noInner', L3("Ichkaridagi console.log bir yuz ellikni baribir chiqaradi. total qutisida esa bu son bo'lmaydi: return yo'q.", 'console.log внутри функции всё равно выведет сто пятьдесят. А в total этого числа не будет: return нет.', 'The console.log inside will still print a hundred and fifty. But total won’t get that number: there’s no return.'));
tx(C, 's3.rounds[0].no.err', L3("Qizil xabar chiqmaydi, hammasi to'g'ri yozilgan. Funksiya shunchaki hech narsa qaytarmaydi.", 'Красной ошибки нет, всё написано верно. Просто функция ничего не отдаёт.', 'There’s no red error; everything is written correctly. The function just doesn’t return anything.'));
tx(C, 's3.rounds[0].why', L3("Ichkaridagi console.log bir yuz ellikni ko'rsatdi, lekin qaytarmadi: return yo'q. total qutisiga undefined keldi.", 'console.log внутри показал сто пятьдесят, но не отдал: return нет. В total пришло undefined.', 'The console.log inside showed a hundred and fifty but didn’t return it: there’s no return. undefined arrived in total.'));
tx(C, 's3.rounds[0].twin.why', L3("O'nni ichkaridagi console.log ko'rsatdi. x qutisiga esa undefined keldi: return yo'q.", 'Десять показал console.log внутри. А в x пришло undefined: return нет.', 'The console.log inside showed ten. But undefined arrived in x: there’s no return.'));
tx(C, 's3.rounds[1].no.shows', L3("return konsolga hech narsa chiqarmaydi. U bir yuz ellikni to'rtinchi qatorga qaytardi, lekin u yerda javobni hech kim olmadi: na quti bor, na console.log.", 'return ничего не печатает. Он отдал сто пятьдесят в четвёртую строку, но там ответ никто не взял: ни коробки, ни console.log.', 'return doesn’t print anything. It sent a hundred and fifty back to line four, but nobody took the answer there: no box, no console.log.'));
tx(C, 's3.rounds[1].no.und', L3("undefined hech qayerda chiqmaydi: kodda chaqirishni ko'rsatadigan console.log yo'q.", 'undefined нигде не печатается: console.log с вызовом в коде нет.', 'undefined isn’t printed anywhere: there’s no console.log with the call in this code.'));
tx(C, 's3.rounds[1].no.err', L3("Qizil xabar yo'q: funksiyani chaqirib, javobini olmasa ham bo'ladi. Javob shunchaki yo'qolib ketadi.", 'Ошибки нет: можно вызвать функцию и не взять ответ. Ответ просто пропадёт.', 'There’s no error: you can call a function and not take its answer. The answer just disappears.'));
tx(C, 's3.rounds[1].why', L3("return bir yuz ellikni qaytardi, lekin javob hech qayerga tushmadi. Konsolda faqat «Tayyor» xabari bor.", 'return отдал сто пятьдесят, но ответ никуда не положили. В консоли — только «Готово».', 'return sent back a hundred and fifty, but the answer didn’t land anywhere. The console shows only “Done”.'));
tx(C, 's3.rounds[1].twin.why', L3("double o'nni qaytardi, lekin javob hech qayerga tushmadi. Konsolda faqat «Finish» xabari bor.", 'double отдала десять, но ответ никуда не положили. В консоли — только «Финиш».', 'double returned ten, but the answer didn’t land anywhere. The console shows only “Finish”.'));
tx(C, 's3.rounds[2].no.last', L3("Har bir chaqirish o'z javobini qaytaradi: a qutisiga ellik, b qutisiga ikki yuz tushdi. Ikkinchisi birinchisini o'chirmaydi.", 'Каждый вызов отдаёт свой ответ: в a легло пятьдесят, в b — двести. Второй не стирает первый.', 'Each call returns its own answer: fifty dropped into a, two hundred into b. The second doesn’t wipe out the first.'));
tx(C, 's3.rounds[2].no.und', L3("Yo'q, funksiyada return bor-ku, demak, javoblar keldi: a ham, b ham bo'sh emas.", 'Нет, в функции же есть return, значит, ответы пришли: a и b не пустые.', 'No, the function does have return, so the answers arrived: a and b aren’t empty.'));
tx(C, 's3.rounds[2].no.shows', L3("return o'zi hech narsa chiqarmaydi. Konsolda faqat oxirgi qatordagi son bor: a va b qutilaridagi sonlar yig'indisi.", 'return сам ничего не печатает. В консоли только число из последней строки — сумма a и b.', 'return itself prints nothing. The console shows only the number from the last line: a plus b.'));
tx(C, 's3.rounds[2].why', L3("a qutisida ellik, b qutisida ikki yuz, birga ikki yuz ellik. Konsolga faqat oxirgi qatordagi console.log chiqaradi.", 'В a пятьдесят, в b двести, вместе двести пятьдесят. Печатает только console.log в последней строке.', 'a holds fifty, b holds two hundred, together two hundred and fifty. Only the console.log on the last line prints.'));
tx(C, 's3.rounds[2].twin.why', L3("x qutisida olti, y qutisida yigirma, birga yigirma olti. return o'zi hech narsa chiqarmaydi.", 'В x шесть, в y двадцать, вместе двадцать шесть. return сам ничего не печатает.', 'x holds six, y holds twenty, together twenty-six. return itself prints nothing.'));
tx(C, 's3.hints[0]', L3("Funksiyada return so'zini qidiring. U bormi? Undan keyin nima turibdi?", 'Найди в функции слово return. Есть ли оно? Что стоит после него?', 'Look for the word return in the function. Is it there? What comes after it?'));
tx(C, 's3.hints[1]', L3("console.log sonni konsolda ko'rsatadi. return sonni chaqirilgan qatorga qaytaradi, return bo'lmasa, u yerga undefined keladi. return o'zi hech narsa chiqarmaydi.", 'console.log показывает число в консоли. return отдаёт число в строку вызова, а без return туда приходит undefined. Сам return ничего не печатает.', 'console.log shows a number in the console. return sends a number back to the calling line; without return, undefined arrives there. return itself prints nothing.'));
tx(C, 's3.hint3', L3("Yonib turgan qatorlarga qarang: funksiya chaqirilgan qatorga nima qaytaradi va keyin konsolga kim chiqaradi?", 'Смотри на подсвеченные строки: что функция отдаёт в строку вызова и кто потом печатает?', 'Look at the highlighted lines: what does the function send back to the calling line, and who prints after that?'));
tx(C, 's3.ok', L3("Qoyil! Endi bunday kodni o'qiy olasiz: console.log ko'rsatadi, return qaytaradi. return bo'lmasa, chaqirish undefined bo'ladi.",
 'Здорово! Теперь ты читаешь такой код: console.log показывает, return отдаёт. Нет return — вызов становится undefined.',
 'Nice! Now you can read code like this: console.log shows, return gives back. With no return, the call becomes undefined.'));
tx(C, 's4.eyebrow', L3("Javob bilan nima qilamiz?", 'Куда девать ответ', 'What to do with the answer'));
tx(C, 's4.ask', L3("Kuzatib turing: javob qayerga tushadi?", 'Следи: куда попадёт ответ?', 'Keep watching: where does the answer go?'));
tx(C, 's4.askDone', L3("Chaqirish qayerda tursa, javob o'sha yerga tushadi", 'Где стоит вызов, туда и приходит ответ', 'Wherever the call is, that’s where the answer goes'));
tx(C, 's4.say', L3("Funksiya javobni qaytardi. Xo'sh, endi u bilan nima qilsa bo'ladi? Faqat qutiga solish shartmi? Qani, ko'ramiz.",
 'Функция отдала ответ. А что с ним можно делать? Обязательно класть в коробку? Посмотрим.',
 'The function returned its answer. So what can we do with it? Do we have to put it in a box? Let’s see.'));
tx(C, 's4.steps[0]', L3("Chaqirish hisobning o'rtasida ham tura oladi. JavaScript oldin funksiyaga borib, javobni oladi: yuz. Uni chaqirishning o'rniga qo'yadi, keyin oddiy matematika: uch yuzdan yuzni ayiramiz.",
 'Вызов может стоять и посреди расчёта. JavaScript сначала идёт в функцию и получает ответ — сто. Ставит его на место вызова, а дальше обычная математика: триста минус сто.',
 'A call can sit in the middle of a calculation too. JavaScript first goes into the function and gets the answer: a hundred. It puts that in place of the call, and then it’s ordinary maths: three hundred minus a hundred.'));
tx(C, 's4.steps[1]', L3("Ikki yuz tanga qoldi. Narxni funksiya hisobladi, tangani esa dastur sarfladi.",
 'Осталось двести монет. Цену посчитала функция, а тратит программа.',
 'Two hundred coins left. The function worked out the price, and the program spent the coins.'));
tx(C, 's4.steps[2]', L3("Shartning ichida ham shunday! Chaqirish bir yuz ellikka aylandi. Bir yuz ellik bir yuz yigirmadan katta, demak, shart true bo'ldi.",
 'И в условии тоже! Вызов превратился в сто пятьдесят. Сто пятьдесят больше ста двадцати — значит, условие true.',
 'Inside a condition too! The call turned into a hundred and fifty. A hundred and fifty is greater than a hundred and twenty, so the condition is true.'));
tx(C, 's4.steps[3]', L3("Demak, funksiyaning javobini qutiga solsa ham, hisoblasa ham, shartda solishtirsa ham bo'ladi. Chaqirish qayerda turmasin, JavaScript oldin javobni oladi.",
 'Итак, ответ функции можно положить в коробку, посчитать с ним или сравнить в условии. Где бы ни стоял вызов, JavaScript сначала получает ответ.',
 'So you can put a function’s answer in a box, calculate with it, or compare it in a condition. Wherever the call is, JavaScript gets the answer first.'));
tx(C, 's4.help[0]', L3("Hisob qatoriga qarang: chaqirish qaysi qadamda songa aylanadi?", 'Смотри на «Расчёт»: на каком шаге вызов превращается в число?', 'Look at the Calculation: on which step does the call turn into a number?'));
tx(C, 's4.help[1]', L3("return bor funksiyaning chaqirishini son kerak bo'lgan har qanday joyga qo'ysa bo'ladi: qutiga, hisobga, shartga. JavaScript oldin javobni oladi, keyin hisobni davom ettiradi.", 'Вызов функции с return можно ставить везде, где нужно значение: в коробку, в расчёт, в условие. JavaScript сначала получает ответ, потом считает дальше.', 'You can put a call to a function with return anywhere a value is needed: in a box, in a calculation, in a condition. JavaScript gets the answer first, then carries on.'));
tx(C, 's4.help[2]', L3("Hayotda ham shunday: kassa xaridingizni hisoblab, chek beradi. Chekdagi son endi sizda: uni cho'ntagingizdagi puldan ayirasiz yoki pulim yetadimi, deb solishtirasiz.", 'В жизни так же: касса считает покупку и даёт чек. Число на чеке теперь у тебя: можно вычесть его из денег в кармане или сравнить — хватит ли.', 'Same in life: the till adds up your shopping and gives you a receipt. The number on it is now yours: you can take it away from the money in your pocket or check whether you have enough.'));
tx(C, 's5.eyebrow', L3("Tanga yetadimi?", 'Хватит ли монет?', 'Enough coins?'));
tx(C, 's5.ph', L3('kod', 'код', 'code'));
tx(C, 's5.say', L3("Endi do'konni sizga topshiraman! Oldin dastur xaridorning tangasi yetadimi, deb tekshirsin. Narxni esa har safar price funksiyasidan so'raymiz.",
 'Теперь лавку доверяю тебе! Сначала пусть программа проверит, хватит ли монет у покупателя. А цену каждый раз спрашиваем у функции price.',
 'Now I’m handing the shop over to you! First the program should check whether the buyer has enough coins. And every time, we ask the price function for the price.'));
tx(C, 's5.rounds[0].ask', L3("Shart narxni funksiyadan so'rasin", 'Пусть условие спросит цену у функции', 'Make the condition ask the function for the price'));
tx(C, 's5.rounds[0].goal', L3("Xarid: 5 ta eliksir. Kerak: «Tanga yetmaydi»", 'Покупка: 5 зелий. Нужно: «Монет не хватает»', 'Purchase: 5 potions. Goal: “Not enough coins”'));
tx(C, 's5.rounds[0].right', L3("Barakalla! Shart funksiyadan so'radi va ikki yuz tanga beshta eliksirga yetmasligini bildi.", 'Ура! Условие спросило функцию и узнало, что двухсот монет на пять зелий не хватит.', 'Hooray! The condition asked the function and found out that two hundred coins won’t pay for five potions.'));
tx(C, 's5.rounds[0].hints[0]', L3("Beshta eliksirning narxini kim biladi? Uni to'g'ridan-to'g'ri shartning ichida so'rang.", 'Кто знает цену пяти зелий? Спроси его прямо в условии.', 'Who knows the price of five potions? Ask it right inside the condition.'));
tx(C, 's5.rounds[0].hints[1]', L3("Chaqirish: funksiya nomi, qavs ichida eliksirlar soni. JavaScript uning javobini coins bilan solishtiradi.", 'Вызов — имя функции и в скобках число зелий. Его ответ JavaScript сравнит с coins.', 'A call is the function’s name with the number of potions in brackets. JavaScript compares its answer with coins.'));
tx(C, 's5.rounds[0].hints[2]', L3("Namunaga qarang: bu boshqa funksiyaning chaqirishi. O'zingiznikini xuddi shunday yozing.", 'Посмотри на образец: это вызов другой функции. Свой напиши так же.', 'Look at the example: it’s a call to a different function. Write yours the same way.'));
tx(C, 's5.rounds[0].example', L3('speed(4)', 'speed(4)', 'speed(4)'));
tx(C, 's5.rounds[0].msgs.noArg', L3("Qavslar bo'sh: funksiya nechta eliksir ekanini bilmaydi.", 'Скобки пустые: функция не знает, сколько зелий.', 'The brackets are empty: the function doesn’t know how many potions.'));
tx(C, 's5.rounds[0].msgs.count', L3("Funksiya boshqa son bilan chaqirildi. «Kerak» kartochkasiga qarang: nechta eliksir?", 'Функцию вызвали не с тем числом зелий. Посмотри на «Нужно»: сколько зелий?', 'The function was called with a different number. Check the Goal card: how many potions?'));
tx(C, 's5.rounds[1].say', L3("Keyingi xaridor to'rtta eliksir oldi. Narxini tangalardan ayirish kerak.", 'Теперь покупатель взял четыре зелья. Их цену нужно вычесть из монет.', 'Now the buyer has taken four potions. Their price needs to come off the coins.'));
tx(C, 's5.rounds[1].ask', L3("Xarid narxini tangalardan ayiring", 'Вычти цену покупки из монет', 'Take the price of the purchase off the coins'));
tx(C, 's5.rounds[1].goal', L3("Xarid: 4 ta eliksir. Kerak: «Qoldi: 100»", 'Покупка: 4 зелья. Нужно: «Осталось: 100»', 'Purchase: 4 potions. Goal: “Left: 100”'));
tx(C, 's5.rounds[1].hints[0]', L3("To'rtta eliksir qancha turadi? Buni funksiya aytsin. Keyin tangalar bilan nima qilish kerak?", 'Сколько стоят четыре зелья? Пусть ответит функция. А что потом сделать с монетами?', 'How much do four potions cost? Let the function answer. And then what do you do with the coins?'));
tx(C, 's5.rounds[1].hints[1]', L3("coins qutisidan funksiyaning javobini ayiring: coins, ayirish belgisi, chaqirish.", 'Из коробки coins вычти ответ функции: coins, минус, вызов.', 'Subtract the function’s answer from the coins box: coins, minus, the call.'));
tx(C, 's5.rounds[1].hints[2]', L3("Namunaga qarang: boshqa qutidan boshqa funksiyaning javobi ayrilgan. O'zingiznikini xuddi shunday yozing.", 'Посмотри на образец: из другой коробки вычтен ответ другой функции. Свой напиши так же.', 'Look at the example: a different function’s answer is taken from a different box. Write yours the same way.'));
tx(C, 's5.rounds[1].example', L3('gems - cost(3)', 'gems - cost(3)', 'gems - cost(3)'));
tx(C, 's5.rounds[1].msgs.noArg', L3("Qavslar bo'sh: funksiya nechta eliksir ekanini bilmaydi.", 'Скобки пустые: функция не знает, сколько зелий.', 'The brackets are empty: the function doesn’t know how many potions.'));
tx(C, 's5.ok', L3("Ajoyib! Funksiya narxni hisobladi, dastur uni tangalardan ayirdi. Har kim o'z ishini qildi.",
 'Отлично! Функция посчитала цену, программа вычла её из монет. Каждый делает своё дело.',
 'Great! The function worked out the price, and the program took it off the coins. Each one did its own job.'));
tx(C, 's5.msgs.empty', L3("Bo'sh joyga kod yozing.", 'Впиши код в пропуск.', 'Type some code into the gap.'));
// ПРОПУЩЕНО: C.s5.msgs.cyr → CYR_JS
tx(C, 's5.msgs.whole', L3("if qatori kodda allaqachon turibdi. Faqat bo'sh joydagini yozing.", 'Строка с if уже есть в коде. Впиши только то, что в пропуске.', 'The if line is already in the code. Write only what goes in the gap.'));
tx(C, 's5.msgs.dupCmp', L3("Katta belgisi ham, coins ham kodda allaqachon bor. Faqat ularning chap tomonidagini yozing.", 'Знак «больше» и coins уже есть в коде. Впиши только то, что слева от них.', 'The greater-than sign and coins are already in the code. Write only what goes to their left.'));
tx(C, 's5.msgs.decl', L3("function so'zi yangi funksiya yaratadi, lekin price tepada allaqachon bor. Bu yerda uni faqat chaqirish kerak.", 'Слово function создаёт новую функцию, а price уже есть наверху. Здесь её нужно только вызвать.', 'The word function creates a new function, but price is already at the top. Here you only need to call it.'));
tx(C, 's5.msgs.retOut', L3("return faqat funksiya ichida yoziladi. Bu yerda esa funksiyani chaqirish kerak.", 'return пишут только внутри функции. А здесь функцию нужно вызвать.', 'return is written only inside a function. Here you need to call the function.'));
tx(C, 's5.msgs.log', L3("Shartga funksiyaning javobi kerak. console.log hech narsa qaytarmaydi.", 'Условию нужен ответ функции. console.log ничего не отдаёт.', 'The condition needs the function’s answer. console.log doesn’t give anything back.'));
tx(C, 's5.msgs.noParens', L3("Qarang: qavssiz funksiya chaqirilmaydi, demak, javob ham yo'q.", 'Смотри: без скобок функцию не вызвали, и ответа нет.', 'Look: without brackets the function isn’t called, so there’s no answer.'));
tx(C, 's5.msgs.noCall', L3("Hisobni o'zingiz qildingizmi? Eliksir narxi o'zgarsa-chi? Hisobni funksiyaga topshiring: uni eliksirlar soni bilan chaqiring.", 'Считаешь в уме? А если цена зелья изменится? Пусть считает функция: вызови её с числом зелий.', 'Doing the maths yourself? What if the potion price changes? Let the function do it: call it with the number of potions.'));
tx(C, 's5.msgs.name', L3("Bunday nomli funksiya yo'q. Birinchi qatorga qarang: nom katta-kichik harflarigacha bir xil bo'lsin.", 'Функции с таким именем нет. Посмотри на первую строку: имя должно совпасть вплоть до больших и маленьких букв.', 'There’s no function with that name. Look at line one: the name must match, capital and small letters too.'));
tx(C, 's5.msgs.syntax', L3("Konsolda qizil xabar chiqdi: JavaScript yozganingizni tushunmadi. Chaqirish shakli: nom va qavs ichida son.", 'В консоли красное сообщение: JavaScript не понял написанное. Форма вызова: имя и число в скобках.', 'There’s a red message in the console: JavaScript didn’t understand what you wrote. A call looks like this: a name and a number in brackets.'));
tx(C, 's5.msgs.noMinus', L3("Qatorda ayirish belgisi yo'q. Narxni tangalardan ayirish kerak.", 'В строке нет знака «минус». Цену нужно вычесть из монет.', 'There’s no minus sign in the line. The price needs to come off the coins.'));
tx(C, 's5.msgs.flip', L3("Unday emas: narxdan tangani emas, tangadan narxni ayiramiz.", 'Наоборот: из монет вычитают цену, а не из цены монеты.', 'Other way round: we take the price off the coins, not the coins off the price.'));
tx(C, 's5.msgs.fixedCoins', L3("Tangalar son bilan yozilgan. Tanga ko'proq bo'lsa, javob mos kelmay qoladi. Tangalarni coins qutisidan oling.", 'Монеты записаны числом. Если монет будет больше, ответ перестанет сходиться. Возьми их из коробки coins.', 'The coins are written as a number. If there were more coins, the answer would stop matching. Take them from the coins box.'));
tx(C, 's5.msgs.other', L3("Chiqqan xabar «Kerak» kartochkasidagidan boshqacha. Bo'sh joyga faqat chaqirishni yozing.", 'Вышло не то, что на карточке «Нужно». Впиши в пропуск только вызов.', 'What came out doesn’t match the Goal card. Write only the call in the gap.'));
tx(C, 's5.msgs.num', L3("Boshqa son chiqdi. «Kerak» kartochkasiga qarang.", 'Вышло другое число. Посмотри на «Нужно».', 'A different number came out. Check the Goal card.'));
tx(C, 's6.eyebrow', L3("Funksiyadan chiqish", 'Выход из функции', 'Leaving the function'));
tx(C, 's6.ask', L3("Kuzatib turing: «Rahmat!» chiqadimi?", 'Следи: появится ли «Спасибо!»?', 'Keep watching: will “Thank you!” come out?'));
tx(C, 's6.askDone', L3("return qatoridan keyingi qatorlar bajarilmaydi", 'Строки после return не выполняются', 'Lines after return don’t run'));
tx(C, 's6.say', L3("Funksiyamiz xaridorga rahmat ham aytsin, dedim. «Rahmat!» qatorini qo'shdim, faqat uni return qatorining ostiga qo'ydim. Qani, nima bo'larkin?",
 'Я решил: пусть функция ещё и говорит покупателю «спасибо». Добавил строку «Спасибо!», только поставил её под return. Посмотрим, что будет?',
 'I decided the function should thank the buyer too. I added a “Thank you!” line, but I put it under return. Let’s see what happens.'));
tx(C, 's6.steps[0]', L3("return nafaqat javobni qaytaradi: unga yetgan zahoti JavaScript funksiyadan ham chiqib ketadi. Qarang: uchinchi qator kulrang. Unga navbat kelmadi.",
 'return не только отдаёт ответ. Как только JavaScript до него доходит, он выходит из функции. Смотри: третья строка серая. До неё очередь так и не дошла.',
 'return doesn’t just send back an answer. As soon as JavaScript reaches it, it leaves the function. Look: line three is grey. It never got its turn.'));
tx(C, 's6.steps[1]', L3("Narx keldi, «Rahmat!» esa chiqmadi.", 'Цена пришла, а «Спасибо!» — нет.', 'The price arrived, but “Thank you!” didn’t come out.'));
tx(C, 's6.steps[2]', L3("Keyin «Rahmat!» qatorini return qatorining tepasiga qo'ydim va u chiqdi. Funksiya xabarni ham ko'rsatdi, narxni ham qaytardi. Ko'rsatish bilan qaytarish ikki xil ish.",
 'Теперь я поставил «Спасибо!» выше return — и оно вышло. Функция и показала сообщение, и отдала цену. Показать и отдать — разные дела.',
 'Now I put “Thank you!” above return, and it came out. The function both showed the message and returned the price. Showing and returning are two different jobs.'));
tx(C, 's6.steps[3]', L3("Demak, funksiya bajarishi kerak bo'lgan hamma narsa return qatoridan oldin yoziladi. return funksiyaning oxirgi ishi bo'ladi.",
 'Итак, всё, что функция должна сделать, пишут до return. return — последнее, что она делает.',
 'So everything the function needs to do is written before return. return is the last thing it does.'));
tx(C, 's6.help[0]', L3("return qatoridan keyingi qatorga qarang: u kulrang va chizib tashlangan.", 'Смотри на строку после return: она серая и зачёркнута.', 'Look at the line after return: it’s grey and crossed out.'));
tx(C, 's6.help[1]', L3("JavaScript return so'ziga yetganda javobni qaytaradi va darrov funksiyadan chiqadi. Funksiya ichida return qatoridan keyingi qatorlar bajarilmaydi.", 'Дойдя до return, JavaScript отдаёт ответ и сразу выходит из функции. Строки ниже return внутри функции не выполняются.', 'When JavaScript reaches return, it sends back the answer and leaves the function straight away. Lines below return inside the function don’t run.'));
tx(C, 's6.help[2]', L3("Hayotda ham shunday: hakam final hushtagini chaldi, o'yin tugadi. Hushtakdan keyin urilgan gol hisobga o'tmaydi.", 'В жизни так же: судья дал финальный свисток — матч окончен. Гол после свистка не засчитают.', 'Same in life: the referee blows the final whistle and the match is over. A goal after the whistle doesn’t count.'));
tx(C, 's7.eyebrow', L3("Do'konni tuzating", 'Почини лавку', 'Fix the shop'));
tx(C, 's7.ask', L3("Buzuq qatorni bosing, keyin tuzatishni tanlang", 'Нажми сломанную строку, потом выбери исправление', 'Tap the broken line, then pick the fix'));
tx(C, 's7.askFix', L3("To'g'ri tuzatishni tanlang", 'Выбери верное исправление', 'Pick the right fix'));
tx(C, 's7.say', L3("Voy, do'konim uch joyda buzilib qolibdi! Har bir kodda boshqa qator buzilgan. Buzuq qatorni toping-da, tuzating.",
 'Ой, моя лавка сломалась в трёх местах! В каждом коде сломана другая строка. Найди сломанную строку и почини.',
 'Oops, my shop has broken in three places! A different line is broken in each code. Find the broken line and fix it.'));
tx(C, 's7.rounds[0].goal', L3("Kerak: konsolda faqat «Jami: 150»", 'Нужно: в консоли только «Итого: 150»', 'Goal: only “Total: 150” in the console'));
tx(C, 's7.r1say', L3("Funksiya narxni hisobladi-ku, lekin total qutisiga undefined keldi. Buzuq qatorni toping.", 'Функция ведь посчитала цену, а в total пришло undefined. Найди сломанную строку.', 'The function did work out the price, but undefined arrived in total. Find the broken line.'));
tx(C, 's7.rounds[0].why', L3("console.log sonni faqat ko'rsatgan edi. Javobni return qaytaradi. Endi total qutisida bir yuz ellik bor.", 'console.log только показывал число. Отдаёт ответ return. Теперь в total сто пятьдесят.', 'console.log was only showing the number. return is what gives the answer back. Now total holds a hundred and fifty.'));
tx(C, 's7.rounds[0].fixNo.inLog', L3("Konsol qizarib ketdi: return console.log qavslarining ichida tura olmaydi. U qatorning boshida, alohida turadi.", 'Консоль покраснела: return не может стоять в скобках console.log. Он стоит в начале строки, сам по себе.', 'The console turned red: return can’t sit inside the brackets of console.log. It goes at the start of the line, on its own.'));
tx(C, 's7.rounds[0].fixNo.letIn', L3("let funksiya ichida yangi quti ochdi. U funksiya bilan birga yo'qoldi, tashqarida esa hali ham undefined.", 'let открыл новую коробку внутри функции. Она исчезла вместе с функцией, а снаружи по-прежнему undefined.', 'let opened a new box inside the function. It vanished along with the function, and outside it’s still undefined.'));
tx(C, 's7.rounds[0].callOk', L3("Bu chaqirish joyida: uch soni turibdi. Muammo funksiya nima qaytarishida.", 'Вызов в порядке: число три на месте. Беда в том, что функция отдаёт.', 'The call is fine: the three is there. The trouble is what the function returns.'));
tx(C, 's7.rounds[0].logOk', L3("Bu qator total qutisida nima bo'lsa, shuni halol chiqaradi. U yerda nimaga undefined turibdi?", 'Эта строка честно выводит то, что лежит в total. Почему там undefined?', 'This line honestly prints whatever is in total. Why is it undefined?'));
tx(C, 's7.rounds[0].wrong', L3("Bu qator joyida. Funksiyaning ichiga qarang.", 'Эта строка в порядке. Посмотри внутрь функции.', 'This line is fine. Look inside the function.'));
tx(C, 's7.rounds[0].hint1', L3("total qutisida nimaga undefined? Unga kim javob qaytarishi kerak edi?", 'Почему в total undefined? Кто должен был туда что-то отдать?', 'Why is total undefined? Who was supposed to send something back to it?'));
tx(C, 's7.rounds[0].hint2', L3("Funksiyaning ichiga qarang: u sonni ko'rsatyaptimi yoki qaytaryaptimi?", 'Посмотри внутрь функции: она показывает число или отдаёт?', 'Look inside the function: is it showing the number or returning it?'));
tx(C, 's7.rounds[1].goal', L3("Kerak: oldin «Savatga qo'shildi», keyin «Jami: 100»", 'Нужно: «Добавлено в корзину», потом «Итого: 100»', 'Goal: “Added to cart”, then “Total: 100”'));
tx(C, 's7.r2say', L3("Narx bor, lekin «Savatga qo'shildi» xabari yo'q. Qizil xabar ham yo'q. Buzuq joy qayerda?", 'Цена есть, а сообщения «Добавлено в корзину» нет. И красной ошибки нет. Где поломка?', 'The price is there, but the “Added to cart” message isn’t. And there’s no red error. Where’s the problem?'));
tx(C, 's7.rounds[1].moveLabel', L3("return qatoridan tepaga ko'chirish", 'Перенести выше return', 'Move it above return'));
tx(C, 's7.rounds[1].why', L3("return qatoriga yetgach, JavaScript funksiyadan chiqadi. Funksiya bajarishi kerak bo'lgan hamma narsa return qatorining tepasida yoziladi.", 'После return JavaScript выходит из функции. Всё, что функция должна сделать, пишут выше return.', 'After return, JavaScript leaves the function. Everything the function needs to do is written above return.'));
tx(C, 's7.rounds[1].fixNo.twoRet', L3("Ikkinchi return ham bajarilmaydi: JavaScript birinchisidayoq funksiyadan chiqib ketdi.", 'Второй return тоже не выполнится: JavaScript вышел из функции на первом.', 'The second return won’t run either: JavaScript already left the function at the first one.'));
tx(C, 's7.rounds[1].fixNo.same', L3("Qator yana return qatoridan keyin qoldi, shuning uchun yana bajarilmadi.", 'Строка осталась после return и снова не выполнилась.', 'The line stayed after return, so it didn’t run again.'));
tx(C, 's7.rounds[1].retOk', L3("return narxni to'g'ri qaytaryapti: «Jami» xabari chiqdi. Undan keyin nima turganiga qarang.", 'return отдаёт цену верно: «Итого» вышло. Посмотри, что стоит после него.', 'return is returning the price correctly: “Total” came out. Look at what comes after it.'));
tx(C, 's7.rounds[1].callOk', L3("Bu chaqirish joyida: narx keldi-ku. Funksiyaning ichiga qarang.", 'Вызов в порядке: цена ведь пришла. Посмотри внутрь функции.', 'The call is fine: the price did arrive. Look inside the function.'));
tx(C, 's7.rounds[1].wrong', L3("Bu qator joyida. Qaysi xabar chiqmadi? U kodning qayerida turibdi?", 'Эта строка в порядке. Какое сообщение не вышло? Где оно стоит в коде?', 'This line is fine. Which message didn’t come out? Where is it in the code?'));
tx(C, 's7.rounds[1].hint1', L3("Qaysi xabar yetishmayapti? U kodning qayerida turibdi?", 'Какого сообщения не хватает? Где оно стоит в коде?', 'Which message is missing? Where is it in the code?'));
tx(C, 's7.rounds[1].hint2', L3("Bu qatorning tepasida nima turibdi? JavaScript return so'ziga yetganda nima qiladi?", 'Посмотри, что стоит выше этой строки. Что делает JavaScript, дойдя до return?', 'Look at what’s above this line. What does JavaScript do when it reaches return?'));
tx(C, 's7.r3say', L3("Konsol qizarib ketdi, hatto «Do'kon» xabari ham chiqmadi. Qizil xabarni o'qing-chi.", 'Консоль покраснела, и даже «Лавка» не вышла. Прочитай красное сообщение.', 'The console turned red, and not even “Shop” came out. Read the red message.'));
tx(C, 's7.rounds[2].why', L3("return faqat funksiya ichida yoziladi. Javobni olish uchun funksiyani shunchaki chaqirish yetadi: chaqirish o'zi javobga aylanadi.", 'return пишут только внутри функции. Чтобы взять ответ, функцию просто вызывают: вызов сам превратится в ответ.', 'return is written only inside a function. To get the answer, you just call the function: the call turns into the answer by itself.'));
tx(C, 's7.rounds[2].fixNo.illegal', L3("Konsol yana qizardi: return faqat funksiya ichida yashaydi. Tashqarida JavaScript uni tushunmaydi.", 'Консоль снова покраснела: return живёт только внутри функции. Снаружи JavaScript его не понимает.', 'The console turned red again: return lives only inside a function. Outside, JavaScript doesn’t understand it.'));
tx(C, 's7.rounds[2].fixNo.log', L3("console.log sonni ko'rsatdi, lekin hech narsa qaytarmadi: total qutisida undefined.", 'console.log показал число, но ничего не отдал: в total — undefined.', 'console.log showed the number but gave nothing back: total is undefined.'));
tx(C, 's7.rounds[2].retOk3', L3("Bu yerda return o'z joyida: funksiyaning ichida turibdi.", 'Здесь return на месте — внутри функции.', 'Here return is where it belongs: inside the function.'));
// ПРОПУЩЕНО: C.s7.below → дословно C.s7.below Урока 11 (для строк 4 и 6 в R3)
tx(C, 's7.rounds[2].wrong', L3("Bu qator joyida. Qizil xabar qaysi qatorni ko'rsatyapti?", 'Эта строка в порядке. Какую строку называет красное сообщение?', 'This line is fine. Which line does the red message point to?'));
tx(C, 's7.rounds[2].hint1', L3("Qizil xabar qaysi qatorni ko'rsatyapti?", 'Какую строку называет красное сообщение?', 'Which line does the red message point to?'));
tx(C, 's7.rounds[2].hint2', L3("return qayerda yoziladi: funksiya ichidami yoki tashqaridami?", 'Где можно писать return — внутри функции или снаружи?', 'Where does return go: inside the function or outside?'));
// ПРОПУЩЕНО: C.s7.hint3Line → как в Уроке 11 («Yonib turgan qatorni bosing.» / «Yonib turg
tx(C, 's7.right', [L3("Ana, o'sha qator!", 'Вот она!', 'There it is!'), L3('Topdingiz!', 'Нашлась!', 'Found it!'), L3("Xuddi o'sha!", 'Она самая!', 'That’s the one!')]);
tx(C, 's7.ok', L3("Mana, tuzaldi! Uchala kod ham ishladi: console.log o'rniga return keldi, «Savatga qo'shildi» return qatorining tepasiga chiqdi, tashqaridagi return esa olib tashlandi.",
 'Вот, исправлено! Все три кода работают: вместо console.log встал return, «Добавлено в корзину» поднялось выше return, а return снаружи убран.',
 'There, fixed! All three codes work: return replaced console.log, “Added to cart” moved above return, and the return outside was removed.'));
tx(C, 's8.eyebrow', L3("O'z do'koningiz", 'Своя лавка', 'Your own shop'));
tx(C, 's8.ask', L3("Narxni hisoblaydigan funksiya yozing va ishga tushiring", 'Напиши функцию, которая считает цену, и запусти', 'Write a function that works out the price, then run'));
tx(C, 's8.ph1', L3('kod', 'код', 'code'));
tx(C, 's8.ph2', L3('chaqirish', 'вызов', 'call'));
tx(C, 's8.say', L3("Mana, do'kon sizning qo'lingizda! Tepada mahsulotni tanlang va bitta donasining narxini o'ylab toping. Funksiya xarid narxini hisoblab qaytarsin, dastur esa javobni total qutisiga solsin. Namuna yo'q, do'kon sizniki!",
 'Теперь лавка твоя! Выбери товар сверху и придумай цену одной штуки. Пусть функция считает цену покупки и отдаёт её, а программа кладёт ответ в total. Образца нет, лавка твоя!',
 'Now the shop is in your hands! Pick an item at the top and think up the price of one. The function should work out the price of a purchase and return it, and the program puts the answer in total. No example this time: the shop is yours!'));
tx(C, 's8.checklist[0]', L3("Funksiyada return bor, javob count parametridan hisoblanadi", 'В функции есть return, ответ считается из count', 'The function has return, and the answer is worked out from count'));
tx(C, 's8.checklist[1]', L3("Pastda funksiya son bilan chaqirilgan, javob total qutisida", 'Внизу функция вызвана с числом, ответ лежит в total', 'Below, the function is called with a number, and the answer is in total'));
tx(C, 's8.checklist[2]', L3("Konsolda «Jami: …» va son: undefined ham, qizil xabar ham yo'q", 'В консоли «Итого: …» с числом, без undefined и красной ошибки', 'The console shows “Total: …” with a number, no undefined and no red error'));
tx(C, 's8.msgs.empty1', L3("Funksiya ichidagi bo'sh joyga kod yozing.", 'Впиши код в пропуск внутри функции.', 'Type some code into the gap inside the function.'));
tx(C, 's8.msgs.empty2', L3("Pastdagi bo'sh joyga funksiyani chaqiradigan kod yozing.", 'Впиши в нижний пропуск вызов функции.', 'Type the function call into the gap below.'));
// ПРОПУЩЕНО: C.s8.msgs.cyr → CYR_JS
tx(C, 's8.msgs.logNoRet', L3("Funksiya sonni ko'rsatdi, lekin qaytarmadi: total qutisida undefined. Javobni return qaytaradi.", 'Функция показала число, но не отдала: в total — undefined. Отдаёт ответ return.', 'The function showed the number but didn’t return it: total is undefined. return is what gives the answer back.'));
tx(C, 's8.msgs.noRet', L3("Funksiya ichida return yo'q, shuning uchun u hech narsa qaytarmaydi.", 'В функции нет return, поэтому она ничего не отдаёт.', 'There’s no return in the function, so it gives nothing back.'));
tx(C, 's8.msgs.retEmpty', L3("return so'zidan keyin hech narsa yo'q: funksiya undefined qaytardi. U nimani qaytarishi kerak?", 'После return ничего нет — функция отдала undefined. Что она должна отдать?', 'There’s nothing after return, so the function returned undefined. What should it return?'));
tx(C, 's8.msgs.retOut', L3("return faqat funksiya ichida yoziladi. Pastda funksiyani shunchaki chaqiring.", 'return пишут только внутри функции. Внизу функцию просто вызови.', 'return is written only inside a function. Below, just call the function.'));
tx(C, 's8.msgs.decl', L3("Pastda function so'zi kerak emas: funksiya tepada yaratilgan, bu yerda uni faqat chaqirasiz.", 'Внизу слово function не нужно: функция создана наверху, здесь её только вызывают.', 'You don’t need the word function below: the function was created at the top, and here you only call it.'));
tx(C, 's8.msgs.noParens', L3("Qarang: qavssiz funksiya chaqirilmaydi, demak, javob ham kelmaydi.", 'Смотри: без скобок функцию не вызвали, и ответ не пришёл.', 'Look: without brackets the function isn’t called, so no answer arrives.'));
tx(C, 's8.msgs.noArg', L3("Qavslar bo'sh: funksiyaga hisoblaydigan narsa yo'q.", 'Скобки пустые: функции нечего считать.', 'The brackets are empty: the function has nothing to work with.'));
tx(C, 's8.msgs.noCall', L3("Javobni funksiya qaytarsin: uni son bilan chaqiring.", 'Пусть ответ даст функция: вызови её с числом.', 'Let the function give the answer: call it with a number.'));
tx(C, 's8.msgs.fnName', L3("Bunday nomli funksiya yo'q. Funksiyaning nomi birinchi qatordagidek bo'ladi.", 'Функции с таким именем нет. Функцию зовут так, как в первой строке.', 'There’s no function with that name. The function is called what it says on line one.'));
tx(C, 's8.msgs.paramName', L3("return qatorida funksiyada yo'q nom turibdi. Parametrning nomi birinchi qatorda yozilgan.", 'В return стоит имя, которого в функции нет. Параметр называется так, как в первой строке.', 'The return line has a name the function doesn’t have. The parameter’s name is on line one.'));
tx(C, 's8.msgs.syntax', L3("Konsolda qizil xabar chiqdi: JavaScript kodni tushunmadi. Ichida return va hisob, pastda nom va qavs ichida son bo'ladi.", 'В консоли красное сообщение: JavaScript не понял код. Внутри — return и расчёт, внизу — имя и число в скобках.', 'There’s a red message in the console: JavaScript didn’t understand the code. Inside goes return and a calculation; below goes a name with a number in brackets.'));
tx(C, 's8.msgs.und', L3("total qutisiga son kelmadi. return nimani qaytarayotganini tekshiring.", 'В total пришло не число. Проверь, что отдаёт return.', 'A number didn’t arrive in total. Check what return is giving back.'));
tx(C, 's8.msgs.fixed', L3("Shoshilmang! Funksiya har qanday sonda bir xil javob qaytaryapti. Javob count parametridan hisoblansin.", 'Не спеши! Функция отдаёт одно и то же при любом числе. Пусть ответ считается из count.', 'Not so fast! The function returns the same answer for any number. The answer should be worked out from count.'));
tx(C, 's8.hints[0]', L3("Bitta donasi qancha turadi? Funksiya donalar sonini shu narxga ko'paytirib qaytarsin.", 'Сколько стоит одна штука? Пусть функция умножит число штук на цену и отдаст ответ.', 'How much does one cost? The function should multiply the number of items by that price and return it.'));
tx(C, 's8.hints[1]', L3("Ichida return va count bilan hisob bo'ladi. Pastda funksiya donalar soni bilan chaqiriladi.", 'Внутри — return и расчёт с count. Внизу — вызов с числом штук.', 'Inside goes return and a calculation with count. Below, the function is called with the number of items.'));
tx(C, 's8.hints[2]', L3("Namunaga qarang: cakes funksiyasi tortlar narxini qaytaradi. O'zingiznikini o'z mahsulotingiz bilan xuddi shunday yozing.", 'Посмотри на образец: функция cakes отдаёт цену тортов. Свою напиши так же, для своего товара.', 'Look at the example: the cakes function returns the price of cakes. Write yours the same way, for your item.'));
tx(C, 's8.example', L3('function cakes(n) { return n * 5; }   ·   let x = cakes(4);', 'function cakes(n) { return n * 5; }   ·   let x = cakes(4);', 'function cakes(n) { return n * 5; }   ·   let x = cakes(4);'));
tx(C, 's8.ok', L3("Hammasi joy-joyida! Funksiyangiz narxni hisoblab, dasturga qaytaryapti.", 'Всё на месте! Твоя функция считает цену и отдаёт её программе.', 'Everything’s in place! Your function works out the price and returns it to the program.'));
tx(C, 'e2.eyebrow', L3('Xulosa', 'Итог', 'Summary'));
tx(C, 'e2.ask', L3("return: funksiya javob qaytaradi", 'return: функция отдаёт ответ', 'return: a function gives back an answer'));
tx(C, 'e2.roles.return', L3("return javobni chaqirilgan joyga qaytaradi", 'return отдаёт ответ туда, где функцию вызвали', 'return sends the answer back to where the function was called'));
tx(C, 'e2.roles.use', L3("Chaqirish javobga aylanadi: qutida, hisobda, shartda", 'Вызов превращается в ответ: в коробке, в расчёте, в условии', 'The call turns into the answer: in a box, a calculation, a condition'));
tx(C, 'e2.roles.log', L3("console.log ko'rsatadi, return qaytaradi. return yo'q bo'lsa, undefined", 'console.log показывает, return отдаёт. Без return — undefined', 'console.log shows, return gives back. No return means undefined'));
tx(C, 'e2.roles.exit', L3("return qatoridan keyin funksiya tugaydi", 'После return функция заканчивается', 'After return, the function is over'));
txk(C, 'e2.say', 'riddle', L3("Esingizdami, men funksiya javobni chiqargan bo'lsa, uni qaytardi ham, degandim? Bu gal ham adashgan ekanman! console.log faqat bizga ko'rsatadi. Dasturga javobni return qaytaradi.",
 'Помнишь, я думал: раз функция вывела ответ, значит, и отдала его? Опять ошибся! console.log только показывает нам. Отдаёт ответ программе return.',
 'Remember when I said that if a function printed its answer, it had given it back too? Wrong again! console.log only shows it to us. return is what gives the answer back to the program.'));
txk(C, 'e2.say', 'return', L3("return so'zi o'zidan keyingi narsani hisoblaydi va javobni funksiya chaqirilgan joyga qaytaradi.",
 'Слово return считает то, что после него, и отдаёт ответ туда, где функцию вызвали.',
 'The word return works out what comes after it and sends the answer back to where the function was called.'));
txk(C, 'e2.say', 'use', L3("Chaqirish shu javobga aylanadi. Uni qutiga solsa ham, hisobga qo'shsa ham, shartda solishtirsa ham bo'ladi.",
 'Вызов превращается в этот ответ. Его можно положить в коробку, посчитать с ним или сравнить в условии.',
 'The call turns into that answer. You can put it in a box, calculate with it, or compare it in a condition.'));
txk(C, 'e2.say', 'log', L3("console.log ko'rsatadi, return qaytaradi. return bo'lmasa, chaqirish undefined bo'lib qoladi.",
 'console.log показывает, return отдаёт. Нет return — вызов становится undefined.',
 'console.log shows, return gives back. With no return, the call becomes undefined.'));
txk(C, 'e2.say', 'exit', L3("return qatoriga yetgan zahoti funksiya tugaydi. Undan keyingi qatorlar bajarilmaydi.",
 'Как только JavaScript доходит до return, функция заканчивается. Строки после него не выполняются.',
 'As soon as JavaScript reaches return, the function is over. The lines after it don’t run.'));
txk(C, 'e2.say', 'own', L3("Mana, sizning do'koningiz: funksiya narxni hisoblab, dasturga qaytaryapti.",
 'А вот твоя лавка: функция считает цену и отдаёт её программе.',
 'And here’s your shop: the function works out the price and returns it to the program.'));
txk(C, 'e2.say', null, L3("Barakalla! Endi funksiya bitta xaridning narxini hisoblay oladi. Lekin o'yinda narsalar juda ko'p: qilich, qalqon, eliksirlar, o'qlar… Har biriga alohida quti ochsak, qutilar son-sanoqsiz bo'lib ketadi. Ko'p qiymatni bitta qutiga solsa bo'lmaydimi? Keyingi darsda bilib olamiz!",
 'Ура! Теперь функция умеет считать цену одной покупки. Но вещей в игре много: меч, щит, зелья, стрелы… Если для каждой заводить свою коробку, коробок будет без счёта. А можно положить много значений в одну коробку? Узнаем на следующем уроке!',
 'Hooray! Now the function can work out the price of one purchase. But the game has lots of things: a sword, a shield, potions, arrows… If each one gets its own box, there’ll be boxes without end. Could we put lots of values in one box? We’ll find out next lesson!'));
