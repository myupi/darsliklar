// Замены поверх авто-текстов (j13.texts.part.jsx): 02 раздел 5 (S1 say, S2 say), 03 п. 4.1 (otherMethod), RU own итога (пометка под E1 в 02),
// ссылки «= C.…» и «как в Уроке 11» из раздела 3, печатные тексты страниц и образцы. Тексты — дословно.
// 02 раздел 5.1, 5.2 (главнее раздела 3)
tx(C, 's1.say', L3("O'tgan safar aytgandim: kod sahifaga yetib boradi va undan kerakli narsani topishni o'rganadi. Mana, yetib keldik! Bu o'yinimizning menyusi: sarlavha, ochkolar, daraja tugmalari. Qani, Boshlash tugmasini bosib ko'ring!",
 'В прошлый раз я обещал: код доберётся до страницы и научится находить на ней нужное. Вот мы и здесь! Это меню нашей игры: заголовок, очки, кнопки уровней. Нажми «Старт»!',
 'Last time I promised: the code would reach the page and learn to find what it needs there. And here we are! This is our game’s menu: the heading, the score, the level buttons. Tap Start!'));
tx(C, 's2.say', L3("Oldin JavaScript sahifadan biror narsani qanday topishini ko'ramiz. Sarlavhadan boshlaymiz. Sahifaga, xotiraga va konsolga qarab turing.",
 'Сначала посмотрим, как JavaScript находит что-то на странице. Начнём с заголовка. Следи за страницей, за «Памятью» и за консолью.',
 'First let’s see how JavaScript finds something on the page. We’ll start with the heading. Watch the page, Memory and the console.'));
// 02, пометка под E1: RU own — «что нашлось» (без рода ученика)
C.e1.say.forEach((x) => { if (x.k === 'own') x.text = L3(x.text.uz, 'А вот что нашлось на странице героя: элемент в коробке, а на странице он в синей рамке.', x.text.en); });
// 03 п. 4.1 — новый ключ
tx(C, 's8.msgs.otherMethod', L3("Bunday buyruq ham bor, lekin bugun biz querySelector bilan ishlaymiz: u CSS selektorlarini tushunadi.",
 'Такая команда тоже есть, но сегодня мы учим querySelector — он понимает селекторы CSS.',
 'That command exists too, but today we’re learning querySelector: it understands CSS selectors.'));
// Печатные тексты страниц (02 раздел 3, «UI, JE_UI, OUT»)
tx(OUT, 'title', L3('Kodi Run', 'Kodi Run', 'Kodi Run'));
tx(OUT, 'alt', L3('Kodi', 'Kodi', 'Kodi'));
tx(OUT, 'level1', L3('1-daraja', 'Уровень 1', 'Level 1'));
tx(OUT, 'level2', L3('2-daraja', 'Уровень 2', 'Level 2'));
tx(OUT, 'level3', L3('3-daraja', 'Уровень 3', 'Level 3'));
// Образцы третьей ступени (печатно; ни один не совпадает с ответом урока)
tx(C, 's5.rounds[0].example', L3('document.querySelector("#menu")', 'document.querySelector("#menu")', 'document.querySelector("#menu")'));
tx(C, 's5.rounds[1].example', L3('document.querySelector(".title")', 'document.querySelector(".title")', 'document.querySelector(".title")'));
tx(C, 's6.example', L3('document.querySelector(".coin")', 'document.querySelector(".coin")', 'document.querySelector(".coin")'));
tx(C, 's8.example', L3('let pic = document.querySelector("#photo");', 'let pic = document.querySelector("#photo");', 'let pic = document.querySelector("#photo");'));
// Ссылки «= C.…» раздела 3
tx(C, 's6.msgs.noDot', C.s5.msgs.noDot);
tx(C, 's6.msgs.hashCls', C.s5.msgs.hashCls);
// C.s8.msgs.cyr = CYR_JS (tools/js1/j1-screens.jsx, дословно: набор Урока 1 в этот урок не подключается)
tx(C, 's8.msgs.cyr', L3("Harflar kirillchada yozilganga o'xshaydi. JavaScript buyruqlari lotin harflarida yoziladi: klaviaturani EN ga almashtiring.",
  'Похоже, буквы набраны по-русски. Команды JavaScript пишут английскими буквами: переключи клавиатуру на EN.',
  'Looks like some letters are Cyrillic. JavaScript commands use English letters: switch your keyboard to EN.'));
tx(C, 's8.msgs.cyrSel', C.s5.msgs.cyrSel);
tx(C, 's8.msgs.docCase', C.s6.msgs.docCase);
tx(C, 's8.msgs.badSel', C.s5.msgs.badSel);
tx(C, 's8.msgs.case', C.s5.msgs.case);
tx(C, 's8.msgs.wrongEl', C.s5.msgs.wrongEl);
// S7: «не та строка» и подсказки третьей ступени — дословно Урок 11 (как в Уроках 13–21)
tx(C, 's7.below', L3("Bu qator umuman ishga tushmadi: kodda shunday qizil xabar bo'lsa, JavaScript birorta qatorni ham bajarmaydi. Qizil xabar yonidagi raqamga qarang.",
 'Эта строка даже не запустилась: при такой ошибке JavaScript не выполняет ни одной строки. Посмотри на номер у красного сообщения.',
 'This line didn’t even run: with an error like this, JavaScript runs no lines at all. Look at the number next to the red message.'));
// R3 (правка М10): ошибка при выполнении — строки до неё выполнены, ниже очередь не дошла
tx(C, 's7.belowRt', L3("Navbat bu qatorga yetmadi: 1-qatorda qizil xabar chiqdi va JavaScript shu yerda to'xtadi. Qizil xabar yonidagi raqamga qarang.",
 'До этой строки очередь не дошла: на строке 1 красное сообщение, и JavaScript остановился там. Посмотри на номер у красного сообщения.',
 'This line’s turn never came: line 1 got a red message and JavaScript stopped there. Look at the number next to the red message.'));
tx(C, 's7.hint3', L3("Yonib turgan tuzatishni tanlang.", 'Выбери подсвеченное исправление.', 'Pick the highlighted fix.'));
tx(C, 's7.hint3Line', L3("Yonib turgan qatorni bosing.", 'Нажми подсвеченную строку.', 'Tap the highlighted line.'));
