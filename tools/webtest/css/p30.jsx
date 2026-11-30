// =============================================================================
// ТЕСТЫ К УРОКУ 30 КУРСА CSS «animation: скорость, направление и поломки» (часть 2 урока 15 «CSS-анимации», 29.11.2026) — 5 вопросов.
// Тема части: скорость (ease по умолчанию, linear), направление (alternate), поломки анимации (нет времени, опечатка в имени),
// правило animation целиком. Все пять вопросов новые: прежние пять из l15.jsx — материал части 1 (имя плана, Sakra, %, число повторов,
// animation или transition) и лежат в p29.jsx.
//   1 — linear, 2 — alternate, 3 — нет времени, 4 — опечатка в имени (aylna), 5 — прочитать строку целиком.
// Анимации на страницах идут по-настоящему (кубик едет туда и обратно), но ответ от движения не зависит.
// Верные ответы: C, A, D, B, C. Апостроф — только ASCII «'».
// =============================================================================
const SLUG = 'animacii';
const KUB = '.kub { width: 48px; height: 48px; border-radius: 12px; background: #FA4F28; } .yol { padding: 16px; border-radius: 14px; background: #FFF7ED; }';
const YUR_KF = '@keyframes yur { from { transform: translate(0px, 0px); } to { transform: translate(120px, 0px); } } ';
const SAKRA_KF = '@keyframes sakra { from { transform: translate(0px, 0px); } to { transform: translate(0px, -40px); } } ';
const YOL = '<div class="yol"><div class="kub"></div></div>';
const QS = [
  { id: 'css-15q2t1', target: 'css-15q2', ptype: 'CSS', tag: 'linear', correct: 2, mono: true,
    vis: () => <WqVis file="style.css" code={`@keyframes aylan {\n  from { transform: rotate(0deg); }\n  to { transform: rotate(360deg); }\n}\n.kub {\n  animation: aylan 2s ___ infinite;\n}`} mark={[6]} />,
    uz: { ctx: "Kubik har aylanishning boshida va oxirida sekinlab qolyapti. Biz esa uni g'ildirakdek tekis aylantirmoqchimiz.", q: "Bo'sh joyga qaysi so'z yoziladi?", opts: ['ease', 'even', 'linear', 'alternate'],
      ok: "To'ppa-to'g'ri! Tezlik yozilmasa, brauzer o'zi ease so'zini tanlaydi, u esa boshida va oxirida sekinlaydi. linear aylanishni boshidan oxirigacha tekis qiladi.", hint: "Hozir brauzer o'zi ease so'zini tanlayapti. Tezlikni boshidan oxirigacha bir xil qiladigan so'z qaysi edi?", alt: "Tezlik so'zi o'rniga bo'sh joy qolgan animation qatori" },
    ru: { ctx: 'Кубик на каждом обороте притормаживает в начале и в конце. А нам нужно, чтобы он крутился ровно, как колесо.', q: 'Какое слово пишется на пустое место?', opts: ['ease', 'even', 'linear', 'alternate'],
      ok: 'Верно! Если скорость не написана, браузер сам берёт ease, а он замедляется в начале и в конце. linear делает вращение ровным от начала до конца.', hint: 'Сейчас браузер сам выбирает ease. Какое слово делает скорость одинаковой от начала до конца?', alt: 'Строка animation с пустым местом вместо скорости' },
    en: { ctx: 'On every turn the cube slows down at the start and at the end. We want it to spin evenly, like a wheel.', q: 'Which word goes in the empty spot?', opts: ['ease', 'even', 'linear', 'alternate'],
      ok: 'Right! If no speed is written, the browser picks ease, which slows down at the start and the end. linear keeps the spin even from start to finish.', hint: 'Right now the browser picks ease by itself. Which word keeps the speed the same from start to finish?', alt: 'An animation line with an empty spot instead of the speed' } },
  { id: 'css-15q2t2', target: 'css-15q2', ptype: 'CSS', tag: 'alternate', correct: 0, mono: true,
    vis: () => <WqVis file="style.css" code={`@keyframes yur {\n  from { transform: translate(0, 0); }\n  to { transform: translate(120px, 0); }\n}\n.kub {\n  animation: yur 1s infinite;\n}`} mark={[6]}
      html={YOL} css={YUR_KF + KUB + ' .kub { animation: yur 1s infinite; }'} />,
    uz: { ctx: "Kubik o'ngga yuryapti, lekin oxiriga yetishi bilan sakrab, yana boshiga qaytyapti.", q: "Borib-qaytishi uchun qatorga qaysi so'z qo'shiladi?", opts: ['alternate', 'linear', 'ease', '3'],
      ok: "Xuddi shunday! alternate animatsiyani navbatma-navbat yurgizadi: bir safar oldinga, bir safar orqaga. Endi kubik boshiga sakramaydi.", hint: "Kubik har safar boshidan yura boshlayapti. Qaysi so'z uni bir safar oldinga, bir safar orqaga yurgizadi?", alt: "O'ngga yuradigan kubik va uning animation qatori" },
    ru: { ctx: 'Кубик едет вправо, но, дойдя до конца, прыгает обратно в начало.', q: 'Какое слово добавить в строку, чтобы он ездил туда и обратно?', opts: ['alternate', 'linear', 'ease', '3'],
      ok: 'Именно! alternate запускает анимацию по очереди: раз вперёд, раз назад. Теперь кубик не прыгает в начало.', hint: 'Кубик каждый раз стартует с начала. Какое слово заставит его раз ехать вперёд, раз назад?', alt: 'Кубик, который едет вправо, и его строка animation' },
    en: { ctx: 'The cube moves right, but when it reaches the end, it jumps back to the start.', q: 'Which word should be added to the line so it goes there and back?', opts: ['alternate', 'linear', 'ease', '3'],
      ok: 'Exactly! alternate runs the animation in turns: once forward, once back. Now the cube doesn’t jump to the start.', hint: 'The cube starts over every time. Which word makes it go forward once and back once?', alt: 'A cube moving to the right and its animation line' } },
  { id: 'css-15q2t3', target: 'css-15q2', ptype: 'CSS', tag: 'no-time', correct: 3,
    vis: () => <WqVis file="style.css" code={`@keyframes sakra {\n  from { transform: translate(0, 0); }\n  to { transform: translate(0, -40px); }\n}\n.kub { animation: sakra infinite; }`} mark={[5]}
      html={YOL} css={SAKRA_KF + KUB + ' .kub { animation: sakra infinite; }'} />,
    uz: { ctx: "Kubik qimirlamayapti. Reja ham, nom ham joyida.", q: "Sababi nima?", opts: ["Qatordagi nom reja nomidan farq qiladi", "Kadrlarda foiz belgisi tushib qolgan", "Tezlikni aytadigan linear yozilmagan", "Vaqt yo'q: animatsiya 0 soniya ketadi"],
      ok: "Qoyil! Vaqt yozilmasa animatsiya nol soniya davom etadi, shuning uchun hech narsa ko'rinmaydi.", hint: "animation qatoridagi so'zlarni sanang: reja nomi, vaqt, takrorlash. Qaysi biri yo'q?", alt: "Vaqti yozilmagan animation qatori va qimirlamayotgan kubik" },
    ru: { ctx: 'Кубик стоит, хотя план и имя на месте.', q: 'В чём причина?', opts: ['Имя в строке не совпадает с планом', 'У кадров потерялся знак процента', 'Не написано слово скорости', 'Времени нет — анимация 0 секунд'],
      ok: 'Здорово! Без времени анимация длится ноль секунд, поэтому ничего не видно.', hint: 'Пересчитай слова в строке animation: имя плана, время, повторы. Чего из этого нет?', alt: 'Строка animation без времени и неподвижный кубик' },
    en: { ctx: 'The cube is still, but plan and name are fine.', q: 'What is the cause?', opts: ['Line and plan have different names', 'The frames lost their percent sign', 'No speed word, like linear', 'No time: animation lasts 0 seconds'],
      ok: 'Nice work! With no time, the animation lasts zero seconds, so you see nothing.', hint: 'Count the words in the animation line: name, time, repeats. Which one is missing?', alt: 'An animation line with no time and a motionless cube' } },
  { id: 'css-15q2t4', target: 'css-15q2', ptype: 'CSS', tag: 'name-typo', correct: 1,
    vis: () => <WqVis file="style.css" code={`@keyframes aylan {\n  to { transform: rotate(360deg); }\n}\n.kub {\n  animation: aylna 2s linear infinite;\n}`} mark={[5]} />,
    uz: { ctx: "Reja tayyor, qator ham yozilgan, lekin kubik aylanmayapti.", q: "Kubik aylanishi uchun nimani o'zgartirish kerak?", opts: ["Vaqtni 2s o'rniga 2 deb yozish", "aylna o'rniga aylan deb yozish", "linear so'zini qatordan olib tashlash", "infinite o'rniga 1 deb yozish"],
      ok: "Juda zo'r! Brauzer rejani nomiga qarab qidiradi, aylna degan reja esa yo'q: ikkita harfi o'rin almashgan. Nom aylan bo'lsa, kubik aylanadi.", hint: "Rejadagi nomni va qatordagi nomni harfma-harf o'qib chiqing. Ular bir xilmi?", alt: "aylan rejasi va nomi o'zgargan animation qatori" },
    ru: { ctx: 'План готов, строка написана, а кубик не вращается.', q: 'Что нужно изменить, чтобы кубик закрутился?', opts: ['Вместо 2s написать просто 2', 'Вместо aylna написать aylan', 'Убрать из строки слово linear', 'Заменить infinite на число 1'],
      ok: 'Отлично! Браузер ищет план по имени, а плана aylna нет: две буквы стоят не в том порядке. Будет aylan — кубик закрутится.', hint: 'Сравни оба имени, в плане и в строке, по буквам. Они одинаковые?', alt: 'План aylan и строка animation с изменённым именем' },
    en: { ctx: 'The plan is ready and the line is written, but the cube doesn’t spin.', q: 'What needs to change to make the cube spin?', opts: ['Write just 2 instead of 2s', 'Write aylan instead of aylna', 'Remove the word linear from the line', 'Replace infinite with the number 1'],
      ok: 'Great! The browser looks up the plan by name, and there is no plan called aylna: two letters are swapped. Make it aylan and the cube spins.', hint: 'Compare both names, the one in the plan and the one in the line, letter by letter. Are they the same?', alt: 'The aylan plan and an animation line with a changed name' } },
  { id: 'css-15q2t5', target: 'css-15q2', ptype: 'CSS', tag: 'read-line', correct: 2,
    vis: () => <WqVis file="style.css" code={`@keyframes yur {\n  to { transform: translate(120px, 0); }\n}\n.kub {\n  animation: yur 2s linear infinite alternate;\n}`} mark={[5]}
      html={YOL} css={YUR_KF + KUB + ' .kub { animation: yur 2s linear infinite alternate; }'} />,
    uz: { ctx: "Kubik rejada 120px o'ngga yuradi.", q: "Qator bo'yicha kubik nima qiladi?", opts: ["Ikki marta borib-qaytib, to'xtaydi", "Ikki soniya kutadi, keyin yuradi", "Har tomonga 2 soniyadan, to'xtamaydi", "O'ngga bir marta tekis yurib to'xtaydi"],
      ok: "Topdingiz! 2s bir yo'lni 2 soniyaga cho'zadi, linear tekis qiladi, alternate borib-qaytaradi, infinite to'xtatmaydi.", hint: "So'zlarni bittalab o'qing: vaqt, tezlik, yo'nalish, takrorlash. Har biri nimani aytadi?", alt: "Besh so'zli animation qatori va o'ngga yuradigan kubik" },
    ru: { ctx: 'В плане кубик едет на 120px вправо.', q: 'Что сделает кубик по строке?', opts: ['Два раза туда-обратно и встанет', 'Подождёт две секунды, потом поедет', 'Ездит туда-обратно без остановки', 'Один раз проедет вправо и встанет'],
      ok: 'Точно! 2s — один проезд две секунды, linear — ровно, alternate — туда-обратно, infinite — без остановки.', hint: 'Читай слова по одному: время, скорость, направление, повторы. Что говорит каждое?', alt: 'Строка animation из пяти слов и кубик, который едет вправо' },
    en: { ctx: 'In the plan the cube moves 120px right.', q: 'What will the cube do?', opts: ['Go there and back twice, then stop', 'Wait two seconds, then start moving', 'Go there and back, never stopping', 'Move right evenly once, then stop'],
      ok: 'That’s it! 2s means two seconds per trip, linear is even, alternate is there and back, infinite never stops.', hint: 'Read the words one by one: time, speed, direction, repeats. What does each one say?', alt: 'An animation line of five words and a cube moving to the right' } }
];
