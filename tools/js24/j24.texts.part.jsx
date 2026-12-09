// Тексты Урока 39: подписи, страницы, OUT, H2, S1, S2 (docs/resheniya-js/urok-39: 03 > 02 разд. 5 > 4 > 3 > 01; тексты — из 02 раздел 3). Общие подписи интерфейса — как в Уроке 38.
const lit3 = (s) => L3(s, s, s);
tx(UI, 'runRow', L3('Kod ishga tushirildi', 'Код запущен', 'Code was run'));
tx(UI, 'reloaded', L3('Sahifa qaytadan ochildi', 'Страница открылась заново', 'The page opened again'));
tx(UI, 'reloadCancelled', L3('↻ qaytadan ochilish bekor qilindi', '↻ открытие заново отменено', '↻ reopening cancelled'));
tx(UI, 'formLbl', L3('anketa', 'анкета', 'form'));
tx(UI, 'tapRow', L3('Maydon bosildi', 'Нажали на поле', 'Tapped the field'));
tx(UI, 'typedRow', L3('«{s}» yozildi', 'Напечатали «{s}»', 'Typed “{s}”'));
tx(UI, 'sendRow', L3('«{s}» bosildi', 'Нажали «{s}»', 'Tapped “{s}”'));
tx(UI, 'enterRow', L3('Enter bosildi', 'Нажали Enter', 'Enter pressed'));
tx(UI, 'events', L3('Hodisalar', 'События', 'Events'));
tx(UI, 'onPage', L3('Sahifada', 'На странице', 'On the page'));
tx(UI, 'elements', L3('Elements', 'Elements', 'Elements'));
tx(UI, 'target', L3('Kerak', 'Нужно', 'Goal'));
tx(UI, 'waiting', L3('sahifa kutyapti', 'страница ждёт', 'page is waiting'));
tx(UI, 'done', L3('Kod tugadi', 'Код закончился', 'Code finished'));
tx(UI, 'stopped', L3("Kod to'xtadi", 'Код остановился', 'Code stopped'));
tx(UI, 'clicks', L3('Hodisalar', 'События', 'Events'));
tx(UI, 'clickNo', L3('—', '—', '—'));
tx(UI, 'lenLabel', L3('length', 'length', 'length'));
tx(UI, 'pressed', L3('Bosildi', 'Нажато', 'Tapped'));
tx(UI, 'inField', L3('Maydonda', 'В поле', 'In the field'));
tx(UI, 'emptyField', L3("(bo'sh)", '(пусто)', '(empty)'));
tx(UI, 'now', L3('Darhol', 'Сразу', 'Right away'));
tx(UI, 'later', L3('Bir lahzadan keyin', 'Через миг', 'A moment later'));
tx(UI, 'pickTable', L3('Harakatlar jadvali', 'Таблица действий', 'Actions table'));
tx(UI, 'didWhat', L3('Nima qilindi', 'Что сделали', 'What was done'));
tx(UI, 'hiddenRows', L3('Boshqa sahifa', 'Другая страница', 'Another page'));
tx(UI, 'colI', L3('i', 'i', 'i'));
tx(UI, 'colCond', L3('shart', 'условие', 'condition'));
tx(UI, 'tryClick', L3("Endi o'zingiz bosib ko'ring", 'Теперь нажми сам', 'Now try tapping yourself'));
tx(UI, 'callTable', L3('Chaqirishlar', 'Вызовы', 'Calls'));
tx(UI, 'callNo', L3('Nechanchi marta', 'Какой по счёту', 'Call №'));
tx(UI, 'callParam', L3('parametr', 'параметр', 'parameter'));
tx(UI, 'notCalled', L3('chaqirilmadi', 'не вызывалась', 'not called'));
tx(UI, 'calledN', L3('{n} marta chaqirildi', 'вызовов: {n}', 'calls: {n}'));
tx(UI, 'calledShort', L3('{n} marta', '{n}', '{n}'));
tx(JEX, 'prevented', L3('odatiy ish bekor qilindi', 'обычное действие отменено', 'default action cancelled'));
tx(JEX, 'styleIgnored', L3('brauzer qabul qilmadi', 'браузер не принял', 'not accepted by the browser'));
tx(JEX, 'iter', L3('{n}-aylanish', 'круг {n}', 'round {n}'));
tx(JEX, 'loopStop', L3("Sikl to'xtatildi: mingdan ortiq aylanish", 'Цикл остановлен: больше тысячи кругов', 'Loop stopped: more than a thousand rounds'));
tx(JEX, 'more', L3('… yana {n} qator', '… ещё строк: {n}', '… {n} more lines'));
tx(JEX, 'detached', L3('sahifada emas', 'не на странице', 'not on the page'));
tx(JEX, 'appended', L3("sahifaga qo'yildi", 'поставлен на страницу', 'put on the page'));
tx(JEX, 'moved', L3("qaytadan qo'yildi", 'переставлен', 'moved'));
tx(JEX, 'notCalled', L3('chaqirilmadi', 'не вызвана', 'not called'));
tx(JEX, 'removed', L3('sahifadan olib tashlandi', 'убран со страницы', 'taken off the page'));
tx(JEX, 'notOnPage', L3("sahifada emas edi — hech narsa o'zgarmadi", 'его и так не было на странице — ничего не изменилось', 'it wasn’t on the page, so nothing changed'));
tx(UI, 'next', L3("Tasodif bilan mini-o'yinlar", 'Мини-игры со случайностью', 'Mini-games with randomness'));
tx(UI, 'hiddenRows', L3("Boshqa ma'lumot", 'Другие данные', 'Other data'));
tx(UI, 'didWhat', L3('Nima chiqdi', 'Что вышло', 'What came out'));
tx(UI, 'pickTable', L3('Tekshiruvlar jadvali', 'Таблица проверок', 'Checks table'));
tx(UI, 'rolls', L3('100 marta', '100 раз', '100 times'));
tx(UI, 'minMax', L3("eng kichigi {a} · eng kattasi {b}", 'самое маленькое {a} · самое большое {b}', 'smallest {a} · largest {b}'));
tx(UI, 'never', L3("{n} — hech chiqmadi", '{n} — ни разу', '{n}: never'));
tx(UI, 'fracs', L3('kasr sonlar', 'дробные числа', 'fractions'));
tx(UI, 'always', L3('doim {n}', 'всегда {n}', 'always {n}'));
tx(UI, 'orWord', L3('yoki', 'или', 'or'));
tx(UI, 'nanLbl', L3('NaN — «son emas»', 'NaN — «не число»', 'NaN: “not a number”'));
tx(UI, 'errLbl', L3('qizil xabar', 'красное сообщение', 'red message'));
tx(OUT, 'tourH1', L3('Kodi Run', 'Kodi Run', 'Kodi Run'));
tx(OUT, 'lucky', L3('Omad!', 'Удача!', 'Lucky!'));
tx(OUT, 'heads', L3('Gerb', 'Орёл', 'Heads'));
tx(OUT, 'tails', L3('Raqam', 'Решка', 'Tails'));
tx(OUT, 'chest', L3('Sandiqdan {x} tanga!', 'Из сундука {x} монет!', '{x} coins from the chest!'));
tx(OUT, 'dieH1', L3('Kubik', 'Кубик', 'Die'));
tx(OUT, 'chestH1', L3('Sandiq', 'Сундук', 'Chest'));
tx(OUT, 'luckH1', L3('Omadli raqam', 'Счастливое число', 'Lucky number'));
tx(OUT, 'throwB', L3('Tashlash', 'Бросить', 'Roll'));
tx(OUT, 'openB', L3('Ochish', 'Открыть', 'Open'));
tx(OUT, 'pressB', L3('Raqam', 'Число', 'Number'));
// ── Подписи экранов ──
[['h2', L3("Qanday son?", 'Какое число?', 'Which number?')], ['s1', L3("Yuz marta", 'Сто раз', 'A hundred times')], ['s2', L3('Qaysi sonlar?', 'Какие числа?', 'Which numbers?')],
  ['s3', L3("Kubik yasaymiz", 'Делаем кубик', 'Making a die')], ['s4', L3("Qayerda asqotadi?", 'Где пригодится?', 'Where it helps')], ['s5', L3("Sandiq", 'Сундук', 'The chest')],
  ['s6', L3('Topib tuzating', 'Найди и почини', 'Find and fix')], ['s7', L3("Sizning tugmangiz", 'Твоя кнопка', 'Your button')], ['e1', L3('Xulosa', 'Итог', 'Summary')]
].forEach((x) => tx(C, x[0] + '.eyebrow', x[1]));

// ── H2 · «Какое число?» ──
tx(C, 'h2.say[0]', L3("Kompyuter o'zi son tanlay oladimi — har safar boshqasini? Bunga tayyor buyruq bor — Math.random. Menimcha, u birdan o'ngacha butun son beradi. Siz qanday son kutyapsiz?",
  'Может ли компьютер сам выбрать число — каждый раз другое? Для этого есть готовая команда — Math.random. По-моему, она даёт целое число от одного до десяти. А ты какое число ждёшь?',
  'Can the computer pick a number by itself, a different one each time? There’s a ready-made command for that: Math.random. I think it gives a whole number from one to ten. What number do you expect?'));
tx(C, 'h2.ask', L3("Konsolga nima chiqishini tanlang", 'Выбери, что появится в консоли', 'Pick what the console will show'));
tx(C, 'h2.right', L3("Topdingiz: kasr son.", 'Верно: дробное число.', 'Right: a fraction.'));
tx(C, 'h2.wrong', L3("Konsolda kasr son chiqdi.", 'В консоли — дробное число.', 'The console shows a fraction.'));
tx(C, 'h2.say[1]', L3("Kasr son! Yana bosamiz — boshqa kasr. Men butun son kutgandim.", 'Дробное! Запустим ещё — другое дробное. А я ждал целое.', 'A fraction! Run it again: a different fraction. I expected a whole number.'));
tx(C, 'h2.askDone', L3("Topishmoq: Math.random qanday son beradi?", 'Загадка: какое число даёт Math.random?', 'Riddle: what kind of number does Math.random give?'));

// ── S1 · показ: сто запусков ──
tx(C, 's1.say', L3("Keling, yuz marta ishga tushiramiz va qarab chiqamiz.", 'Запустим сто раз и посмотрим.', 'Let’s run it a hundred times and look.'));
tx(C, 's1.ask', L3("Konsolga va yuz martalik chiziqqa qarang", 'Смотри на консоль и на полосу «100 раз»', 'Watch the console and the “100 times” strip'));
tx(C, 's1.askDone', L3("Yuz marta ishga tushirdik — endi sonlarning yo'li ko'rinib turibdi", 'Запустили сто раз — видно, куда падают числа', 'A hundred runs show where the numbers land'));
tx(C, 's1.riddle', L3("Mana gap nimada! Math.random har safar noldan birgacha kasr son beradi. Nol chiqishi mumkin, bir esa hech qachon chiqmaydi. Butun son emas — lekin undan butunini yasaymiz.",
  'Вот в чём дело! Math.random каждый раз даёт дробное число от нуля до единицы. Ноль может выпасть, а единица — никогда. Не целое — но из него мы сделаем целое.',
  'That’s it! Math.random gives a fraction from zero to one every time. Zero can come up, but one never does. It isn’t a whole number, but we’ll make a whole number from it.'));
tx(C, 's1.steps[0]', L3("Oltiga ko'paytiramiz — endi kasr sonlar noldan oltigacha. Olti ham chiqmaydi.", 'Умножим на шесть — теперь дробные от нуля до шести. Шесть тоже не выпадает.', 'Multiply by six: now the fractions run from zero to six. Six never comes up either.'));
tx(C, 's1.steps[1]', L3("Math.floor pastga yaxlitlaydi — kasr qismini tashlab yuboradi. Endi butun sonlar: noldan beshgacha.", 'Math.floor округляет вниз — отбрасывает дробную часть. Теперь целые: от нуля до пяти.', 'Math.floor rounds down: it drops the fraction part. Now they’re whole numbers, zero to five.'));
tx(C, 's1.steps[2]', L3("Bitta qo'shamiz — birdan oltigacha. Mana o'yin kubigi!", 'Прибавим один — от одного до шести. Вот игральный кубик!', 'Add one: one to six. There’s a die!'));
tx(C, 's1.steps[3]', C.s1.riddle);
tx(C, 's1.help[0]', L3("Konsoldagi sonlarga va yuz martalik chiziqqa qarang.", 'Смотри на числа в консоли и на полосу «100 раз».', 'Look at the numbers in the console and the “100 times” strip.'));
tx(C, 's1.help[1]', L3("random — birdan kichik kasr; ko'paytirish uni cho'zadi; floor pastga yaxlitlaydi; bitta qo'shish surib qo'yadi.", 'random — дробь меньше единицы; умножение растягивает; floor округляет вниз; плюс один сдвигает.', 'random is a fraction below one; multiplying stretches it; floor rounds down; adding one shifts it.'));
tx(C, 's1.help[2]', L3("Hayotda: chizg'ichga ko'zni yumib nuqta qo'yasiz, keyin u qaysi katakka tushganiga qaraysiz.", 'В жизни: с закрытыми глазами ставишь точку на линейке, потом смотришь, в какую клетку она попала.', 'In real life: you put a dot on a ruler with your eyes closed, then look at which box it landed in.'));

// ── S2 · какие числа выпадут ──
tx(C, 's2.say', L3("Aniq sonni hech kim aytolmaydi. Lekin qaysi sonlar chiqishini aytsa bo'ladi. Qani?", 'Точное число не скажет никто. Но какие числа могут выпасть — сказать можно. Ну-ка?', 'Nobody can say the exact number. But you can say which numbers can come up. Go on!'));
tx(C, 's2.ask', L3("Qaysi sonlar chiqishi mumkinligini tanlang", 'Выбери, какие числа могут выпасть', 'Pick which numbers can come up'));
tx(C, 's2.rounds[0].right', L3("To'g'ri: noldan to'qqizgacha!", 'Верно: от нуля до девяти!', 'Right: zero to nine!'));
tx(C, 's2.rounds[0].no.toTen', L3("O'n chiqmaydi: random birdan kichik, o'nga ko'paytirsa — o'ndan kichik.", 'Десять не выпадет: random меньше единицы, умноженный на десять — меньше десяти.', 'Ten won’t come up: random is below one, so times ten it’s below ten.'));
tx(C, 's2.rounds[0].no.fromOne', L3("Bitta qo'shilmagan — nol ham chiqadi.", 'Единицу не прибавили — ноль тоже выпадает.', 'One wasn’t added, so zero comes up too.'));
tx(C, 's2.rounds[0].no.fixed', L3("Har safar boshqa son — doim bir xil emas.", 'Каждый раз другое число — не всегда одно.', 'A different number each time, not always the same.'));
tx(C, 's2.rounds[0].twin.why', L3("To'rtga ko'paytirdik — noldan uchgacha.", 'Умножили на четыре — от нуля до трёх.', 'We multiplied by four: zero to three.'));
tx(C, 's2.rounds[0].hints[0]', L3("random eng ko'pi bilan qancha bo'ladi?", 'Каким самым большим бывает random?', 'What’s the biggest random can be?'));
tx(C, 's2.rounds[0].hints[1]', L3("O'nga ko'paytirib, pastga yaxlitlasa, eng kattasi qancha?", 'Умножили на десять и округлили вниз — какое самое большое?', 'Times ten, rounded down: what’s the biggest?'));
tx(C, 's2.rounds[1].right', L3("To'g'ri: doim nol!", 'Верно: всегда ноль!', 'Right: always zero!'));
tx(C, 's2.rounds[1].no.zeroOne', L3("Bir chiqmaydi — kasrni pastga yaxlitlasa, doim nol.", 'Единица не выпадает — дробь, округлённая вниз, всегда ноль.', 'One never comes up, so rounding the fraction down always gives zero.'));
tx(C, 's2.rounds[1].no.range', L3("Ko'paytirish yo'q — son birdan kichik bo'lib qoladi.", 'Умножения нет — число остаётся меньше единицы.', 'There’s no multiplying, so the number stays below one.'));
tx(C, 's2.rounds[1].no.frac', L3("floor kasr qismini tashlab yuboradi — kasr qolmaydi.", 'floor отбрасывает дробную часть — дробей не остаётся.', 'floor drops the fraction part, so no fractions are left.'));
tx(C, 's2.rounds[1].twin.why', L3("Birga ko'paytirish hech narsani o'zgartirmaydi — yana doim nol.", 'Умножение на один ничего не меняет — снова всегда ноль.', 'Multiplying by one changes nothing, so it’s always zero again.'));
tx(C, 's2.rounds[1].hints[0]', L3("Ko'paytirish bormi?", 'Есть ли умножение?', 'Is there any multiplying?'));
tx(C, 's2.rounds[1].hints[1]', L3("Birdan kichik kasrni pastga yaxlitlasak nima chiqadi?", 'Что выйдет, если округлить вниз дробь меньше единицы?', 'What do you get when you round down a fraction below one?'));
tx(C, 's2.rounds[2].right', L3("To'g'ri: kasr sonlar, birdan to'rtgacha!", 'Верно: дробные, от одного до четырёх!', 'Right: fractions from one to four!'));
tx(C, 's2.rounds[2].no.whole', L3("floor yo'q — sonlar kasr bo'lib qoladi.", 'floor нет — числа остаются дробными.', 'There’s no floor, so the numbers stay fractions.'));
tx(C, 's2.rounds[2].no.withFour', L3("To'rt chiqmaydi: kasr uchdan kichik, bitta qo'shsa — to'rtdan kichik.", 'Четыре не выпадет: дробь меньше трёх, плюс один — меньше четырёх.', 'Four won’t come up: the fraction is below three, so plus one it’s below four.'));
tx(C, 's2.rounds[2].no.fromZero', L3("Bitta qo'shilgan — eng kichigi bir.", 'Единицу прибавили — самое маленькое один.', 'One was added, so the smallest is one.'));
tx(C, 's2.rounds[2].twin.why', L3("Bu safar floor bor — butun sonlar: bir, ikki, uch.", 'В этот раз floor есть — целые: один, два, три.', 'This time there’s floor: whole numbers one, two, three.'));
tx(C, 's2.rounds[2].hints[0]', L3("floor bormi?", 'Есть ли floor?', 'Is there a floor?'));
tx(C, 's2.rounds[2].hints[1]', L3("Eng kichigi va eng kattasi qancha bo'lishi mumkin?", 'Каким может быть самое маленькое и самое большое?', 'What can the smallest and the largest be?'));
tx(C, 's2.twinNo', L3("Yuz martalik chiziqqa qarang.", 'Посмотри на полосу «100 раз».', 'Look at the “100 times” strip.'));
tx(C, 's2.hint3', L3("Yonib turgan javobga qarang va unga qaysi buyruqlar olib kelishini toping.", 'Посмотри на подсвеченный ответ и найди, какие команды к нему приводят.', 'Look at the highlighted answer and find which commands lead to it.'));
tx(C, 's2.ok', L3("Tasodifni ham oldindan ko'rasiz!", 'Ты предсказываешь даже случай!', 'You can predict even chance!'));
