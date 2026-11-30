// =============================================================================
// ТЕСТЫ К УРОКУ 27 «transition: время и свойства» (часть 1 урока CSS 14 «Плавные эффекты», 29.11.2026) — 5 вопросов.
// Тема части: transition — свойство и время в секундах (меньше время — быстрее), плавным становится только названное
// свойство, all, имя свойства (а не значение), где писать transition (в правило самой кнопки, а не в :hover).
// Вопросы 3 (имя свойства, gold) и 5 (transition внутри :hover) — прежние из l14.jsx (3 и 1);
// 1 (самое быстрое время), 2 (почему цвет прыгает), 4 (all) — новые.
// Время и :hover честная страница не покажет — все вопросы по коду.
// Верные ответы: A, C, B, D, B. Апостроф — только ASCII «'».
// =============================================================================
const SLUG = 'transition';
const QS = [
  { id: 'css-14q1t1', target: 'css-14q1', ptype: 'CSS', tag: 'time-fast', correct: 0, mono: true,
    vis: () => <WqVis file="style.css" code={`.tugma {\n  transition: transform ___;\n}`} mark={[2]} />,
    uz: { ctx: "Kodi tugma iloji boricha tez o'zgarishini xohlaydi.", q: "Tugma eng tez o'zgarishi uchun bo'sh joyga qaysi vaqt yoziladi?", opts: ['0.2s', '3.5s', '1.5s', '2.5s'],
      ok: "Xuddi shunday! Vaqt qancha kam bo'lsa, tugma shuncha tez o'zgaradi: 0.2s soniyaning beshdan biri xolos.", hint: "Bu son tugma necha soniyada o'zgarishini bildiradi. Tez o'zgarishi uchun vaqt qanday bo'lishi kerak, o'ylab ko'ring-chi?", alt: "Vaqti bo'sh transition qatori" },
    ru: { ctx: 'Коди хочет, чтобы кнопка менялась как можно быстрее.', q: 'Какое время написать на пустое место, чтобы кнопка менялась быстрее всего?', opts: ['0.2s', '3.5s', '1.5s', '2.5s'],
      ok: 'Точно! Чем меньше время, тем быстрее меняется кнопка: 0.2s — это всего одна пятая секунды.', hint: 'Это число — за сколько секунд кнопка меняется. Каким должно быть время, чтобы изменение было быстрым? Подумай.', alt: 'Строка transition с пустым временем' },
    en: { ctx: 'Kodi wants the button to change as fast as possible.', q: 'Which time goes in the empty spot so the button changes the fastest?', opts: ['0.2s', '3.5s', '1.5s', '2.5s'],
      ok: 'Exactly! The shorter the time, the faster the button changes: 0.2s is just a fifth of a second.', hint: 'This number is how many seconds the button takes to change. What should the time be for a fast change? Think about it.', alt: 'A transition line with an empty time' } },
  { id: 'css-14q1t2', target: 'css-14q1', ptype: 'CSS', tag: 'only-named', correct: 2,
    vis: () => <WqVis file="style.css" code={`.tugma {\n  transition: transform 1s;\n}\n.tugma:hover {\n  transform: scale(1.2);\n  background-color: gold;\n}`} mark={[2]} />,
    uz: { ctx: "Qarang-chi: sichqoncha kelganda tugma silliq kattalashadi, rangi esa birdaniga o'zgaradi.", q: "Nimaga rang sakrab o'zgaryapti?", opts: ["1 soniya rang o'zgarishiga yetmaydi", "Rang hech qachon silliq o'zgarmaydi", "transition qatorida rang yozilmagan", "scale rangning silliq o'zgarishiga xalaqit beradi"],
      ok: "To'ppa-to'g'ri! transition faqat siz nomini yozgan xususiyatni silliq qiladi. Rang yozilmagan, shuning uchun u sakrab o'zgaryapti.", hint: "Ikki qoidani solishtirib ko'ring: yuqorida qaysi xususiyatning nomi yozilgan, :hover ichida-chi, nimalar o'zgaryapti?", alt: "transform yozilgan transition va ikkita o'zgarish yozilgan hover qoidasi" },
    ru: { ctx: 'Смотри: под мышкой кнопка растёт плавно, а цвет меняется сразу.', q: 'Почему цвет меняется прыжком?', opts: ['Одной секунды не хватает на смену цвета', 'Цвет вообще никогда не меняется плавно', 'В строке transition не написан цвет', 'scale мешает цвету меняться плавно'],
      ok: 'Верно! transition делает плавным только то свойство, которое названо в нём. Цвет не назван, поэтому он прыгает.', hint: 'Посмотри на строку transition: какое свойство в ней названо? А что меняется внутри :hover?', alt: 'transition с transform и правило hover с двумя изменениями' },
    en: { ctx: 'Look: under the mouse the button grows smoothly, but the color changes at once.', q: 'Why does the color change in a jump?', opts: ['One second isn’t enough to change a color', 'A color can never change smoothly', 'The transition line doesn’t mention the color', 'scale stops the color from changing smoothly'],
      ok: 'Right! transition smooths only the property named in it. The color isn’t named, so it jumps.', hint: 'Look at the transition line: which property is named there? And what changes inside :hover?', alt: 'A transition with transform and a hover rule with two changes' } },
  { id: 'css-14q1t3', target: 'css-14q1', ptype: 'CSS', tag: 'property', correct: 1, mono: true,
    vis: () => <WqVis file="style.css" code={`.tugma {\n  transition: ___ 0.5s;\n}\n.tugma:hover {\n  background-color: gold;\n}`} mark={[2]} />,
    uz: { ctx: "Sichqoncha kelganda tugmaning foni oltin rangga kiradi.", q: "Fon silliq o'zgarishi uchun bo'sh joyga nima yoziladi?", opts: ['color', 'background-color', 'transform', 'background: gold'],
      ok: "Juda zo'r! transition qatoriga qiymat emas, xususiyatning nomi kerak: aynan background-color o'zgaryapti.", hint: "Bo'sh joyga qiymat emas, xususiyatning nomi kerak. :hover ichiga bir qarang-chi: qaysi xususiyat o'zgaryapti?", alt: "transition xususiyati bo'sh qoida" },
    ru: { ctx: 'При наведении фон кнопки становится золотым.', q: 'Что написать на пустое место, чтобы фон менялся плавно?', opts: ['color', 'background-color', 'transform', 'background: gold'],
      ok: 'Отлично! В transition пишется не значение, а имя свойства: меняется именно background-color.', hint: 'Нужно не значение, а имя свойства. Загляни в :hover: какое свойство там меняется?', alt: 'Правило с пустым свойством в transition' },
    en: { ctx: 'On hover, the button’s background turns gold.', q: 'What goes in the gap so the background changes smoothly?', opts: ['color', 'background-color', 'transform', 'background: gold'],
      ok: 'Great! transition needs a property name, not a value: it’s background-color that changes.', hint: 'You need a property name, not a value. Peek into :hover: which property changes there?', alt: 'A rule with an empty transition property' } },
  { id: 'css-14q1t4', target: 'css-14q1', ptype: 'CSS', tag: 'all', correct: 3,
    vis: () => <WqVis file="style.css" code={`.tugma {\n  transition: all 0.5s;\n}\n.tugma:hover {\n  transform: scale(1.2);\n  background-color: gold;\n}`} mark={[2]} />,
    uz: { ctx: "Sichqoncha kelganda tugmada ikkita narsa o'zgaradi: o'lchami va rangi.", q: "Sichqoncha kelganda nima silliq o'zgaradi?", opts: ["Faqat o'lchami silliq o'zgaradi", "Faqat rangi silliq o'zgaradi", "Ikkalasi ham birdaniga o'zgaradi", "Ikkalasi ham silliq o'zgaradi"],
      ok: "Qoyil! all so'zi hamma o'zgarishni silliq qiladi: ham o'lchamni, ham rangni.", hint: "Qatordagi birinchi so'z xususiyat nomiga o'xshamaydi-ku. Inglizchada u nima degani?", alt: "all yozilgan transition va ikkita o'zgarish yozilgan hover qoidasi" },
    ru: { ctx: 'Под мышкой у кнопки меняются две вещи: размер и цвет.', q: 'Что изменится плавно?', opts: ['Плавно изменится только размер', 'Плавно изменится только цвет', 'Оба изменятся сразу, без плавности', 'Плавно изменятся оба'],
      ok: 'Здорово! Слово all делает плавными все изменения: и размер, и цвет.', hint: 'В строке transition стоит не имя свойства, а другое слово. Что оно значит по-английски?', alt: 'transition с all и правило hover с двумя изменениями' },
    en: { ctx: 'Under the mouse, two things change on the button: its size and its color.', q: 'What changes smoothly?', opts: ['Only the size changes smoothly', 'Only the color changes smoothly', 'Both change at once, with no smoothness', 'Both change smoothly'],
      ok: 'Nice work! The word all makes every change smooth: both the size and the color.', hint: 'The transition line has a word that isn’t a property name. What does it mean in English?', alt: 'A transition with all and a hover rule with two changes' } },
  { id: 'css-14q1t5', target: 'css-14q1', ptype: 'CSS', tag: 'transition-place', correct: 1,
    vis: () => <WqVis file="style.css" code={`.tugma:hover {\n  transform: scale(1.2);\n  transition: transform 0.6s;\n}`} mark={[3]} />,
    uz: { ctx: "Sichqoncha kelganda tugma silliq o'sadi.", q: "Sichqoncha ketganda-chi?", opts: ['Silliq kichrayadi', 'Birdaniga kichrayadi', "Katta bo'lib qoladi", "Biroz katta turib, keyin kichrayadi"],
      ok: "Ana, tuzoq shu yerda ekan! transition :hover ichida turibdi: sichqoncha ketganda u ham ketadi, shuning uchun qaytish birdaniga bo'ladi.", hint: "transition qaysi qoidaning ichida yozilgan, esingizdami? Sichqoncha ketganda bu qoida hali ishlayaptimi?", alt: "transition :hover ichida yozilgan qoida" },
    ru: { ctx: 'При наведении кнопка плавно растёт.', q: 'А когда мышка уходит?', opts: ['Плавно уменьшается', 'Уменьшается сразу, прыжком', 'Остаётся большой', 'Ещё немного побудет большой, потом уменьшится'],
      ok: 'Вот где ловушка! transition стоит внутри :hover: мышка уходит — и он уходит вместе с правилом, поэтому обратно — прыжком.', hint: 'Внутри какого правила написан transition, помнишь? Работает ли это правило, когда мышка ещё не ушла?', alt: 'Правило, где transition внутри :hover' },
    en: { ctx: 'On hover, the button grows smoothly.', q: 'And when the mouse leaves?', opts: ['It shrinks smoothly', 'It shrinks at once, in a jump', 'It stays big', 'Stays big for a moment, then shrinks'],
      ok: 'That’s the trap! transition is inside :hover: when the mouse leaves, it leaves with the rule, so the way back is a jump.', hint: 'Which rule is transition written in, remember? Does that rule still work once the mouse has left?', alt: 'A rule with transition inside :hover' } }
];
