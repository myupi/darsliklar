// =============================================================================
// ТЕСТЫ К УРОКУ 28 «s и ms, linear и ease, поломки» (часть 2 урока CSS 14 «Плавные эффекты», 29.11.2026) — 5 вопросов.
// Тема части: время в s и ms, скорость linear и ease (ease — по умолчанию), поломки transition: запятая вместо точки,
// опечатка в имени свойства. Вопросы 1 (0.5s = 500ms), 3 (linear) и 4 (запятая в 0,5s) — прежние из l14.jsx (2, 5 и 4);
// 2 (скорость не написана — значит ease) и 5 (опечатка transfrom) — новые.
// В вопросе 3 из вариантов убрано infinite (тема урока 15) — вместо него smooth.
// Время и :hover честная страница не покажет — все вопросы по коду.
// Верные ответы: D, B, C, A, A. Апостроф — только ASCII «'».
// =============================================================================
const SLUG = 'transition';
const QS = [
  { id: 'css-14q2t1', target: 'css-14q2', ptype: 'CSS', tag: 'time', correct: 3, mono: true,
    vis: () => <WqVis file="style.css" code={`.tugma {\n  transition: transform 0.5s;\n}`} mark={[2]} />,
    uz: { ctx: "Yarim soniyani millisoniyada ham yozsa bo'ladi.", q: "Qaysi biri 0.5s bilan bir xil?", opts: ['transform 50ms', 'transform 5000ms', 'transform 0.05s', 'transform 500ms'],
      ok: "Xuddi shunday! Bir soniyada 1000 millisoniya bor, demak yarim soniya 500ms bo'ladi.", hint: "1s — bu 1000ms. Uning yarmi qancha bo'ladi, hisoblab ko'ring-chi?", alt: "transform 0.5s yozilgan qoida" },
    ru: { ctx: 'Полсекунды можно записать и в миллисекундах.', q: 'Что равно 0.5s?', opts: ['transform 50ms', 'transform 5000ms', 'transform 0.05s', 'transform 500ms'],
      ok: 'Именно! В одной секунде 1000 миллисекунд, значит, полсекунды — это 500ms.', hint: '1s — это 1000ms. Сколько будет половина, посчитай.', alt: 'Правило с transform 0.5s' },
    en: { ctx: 'Half a second can also be written in milliseconds.', q: 'Which one equals 0.5s?', opts: ['transform 50ms', 'transform 5000ms', 'transform 0.05s', 'transform 500ms'],
      ok: 'Exactly! One second has 1000 milliseconds, so half a second is 500ms.', hint: '1s is 1000ms. What is half of that? Work it out.', alt: 'A rule with transform 0.5s' } },
  { id: 'css-14q2t2', target: 'css-14q2', ptype: 'CSS', tag: 'ease-default', correct: 1,
    vis: () => <WqVis file="style.css" code={`.tugma {\n  transition: transform 2s;\n}\n.tugma:hover {\n  transform: translate(120px, 0);\n}`} mark={[2]} />,
    uz: { ctx: "Kodi tezlik so'zini yozmadi.", q: "Tugma 2 soniyada qanday yuradi?", opts: ["Boshidan oxirigacha bir xil tezlikda", "Boshi sekin, o'rtasi tez, oxiri sekin", "Oldin tez, keyin tobora sekinlashadi", "Oldin sekin, keyin tobora tezlashadi"],
      ok: "Xuddi shunday! Tezlik yozilmasa, brauzer ease qiymatini tanlaydi: boshi va oxiri sekin, o'rtasi tez.", hint: "Darsda vaqt chizig'i bir tekis to'lgan edimi? Tezlik yozilmasa, brauzer o'zinikini tanlaydi.", alt: "Tezlik so'zi yozilmagan transition qatori" },
    ru: { ctx: 'Коди не написал слово скорости.', q: 'Как кнопка движется две секунды?', opts: ['Ровно, с одной скоростью до конца', 'Медленно, быстро, снова медленно', 'Сначала быстро, потом всё медленнее', 'Сначала медленно, потом всё быстрее'],
      ok: 'Точно! Без слова скорости браузер берёт ease: старт и финиш медленные, середина быстрая.', hint: 'Полоса времени на уроке заполнялась ровно? Без слова скорости браузер берёт своё.', alt: 'Строка transition без слова скорости' },
    en: { ctx: 'Kodi didn’t write a speed word.', q: 'How does it move for two seconds?', opts: ['Evenly, at one speed to the end', 'Slow, then fast, then slow again', 'Fast first, then slower and slower', 'Slow first, then faster and faster'],
      ok: 'Exactly! With no speed word the browser picks ease: slow start and finish, fast middle.', hint: 'Did the time bar fill evenly in the lesson? With no speed word the browser uses its own.', alt: 'A transition line with no speed word' } },
  { id: 'css-14q2t3', target: 'css-14q2', ptype: 'CSS', tag: 'linear', correct: 2, mono: true,
    vis: () => <WqVis file="style.css" code={`.kub {\n  transition: transform 2s ___;\n}`} mark={[2]} />,
    uz: { ctx: "Kubik butun yo'lni bir xil tezlikda, tormozlamasdan o'tsin.", q: "Bo'sh joyga nima yoziladi?", opts: ['ease', 'all', 'linear', 'smooth'],
      ok: "Qoyil! linear — ya'ni «tekis» degani: boshidan oxirigacha bir xil tezlik.", hint: "ease boshida tezlashib, oxirida sekinlashadi-ku. Qaysi so'z tezlikni tekis qiladi?", alt: "Tezlik so'zi bo'sh qoida" },
    ru: { ctx: 'Кубик должен пройти весь путь с одной скоростью, без торможения.', q: 'Что пишется на пустое место?', opts: ['ease', 'all', 'linear', 'smooth'],
      ok: 'Здорово! linear — значит ровно: одна скорость от начала до конца.', hint: 'ease разгоняется в начале и тормозит в конце. Какое слово делает скорость ровной?', alt: 'Правило с пустым словом скорости' },
    en: { ctx: 'The cube should travel the whole way at one speed, without slowing down.', q: 'What goes in the empty spot?', opts: ['ease', 'all', 'linear', 'smooth'],
      ok: 'Nice work! linear means even: the same speed from start to finish.', hint: 'ease speeds up at the start and slows at the end. Which word makes the speed even?', alt: 'A rule with an empty speed word' } },
  { id: 'css-14q2t4', target: 'css-14q2', ptype: 'CSS', tag: 'debug', correct: 0,
    vis: () => <WqVis file="style.css" code={`.tugma {\n  transition: transform 0,5s;\n}\n.tugma:hover {\n  transform: scale(1.2);\n}`} mark={[2]} />,
    uz: { ctx: "Tugma baribir birdaniga o'syapti, silliq emas.", q: "2-qatorda nima buzilib qolibdi?", opts: ['Vergul: vaqt nuqta bilan yoziladi', "transform o'rniga all yozish kerak", "Vaqt juda qisqa, uzunroq bo'lishi kerak", 'transition faqat :hover ichida ishlaydi'],
      ok: "To'ppa-to'g'ri! Brauzer 0,5s yozuvini tanimaydi va butun qatorni tashlab yuboradi. To'g'risi: 0.5s.", hint: "Vaqtga bir qarang-chi. Kasr son CSS kodida qanday belgi bilan yoziladi?", alt: "Vaqti vergul bilan yozilgan qoida" },
    ru: { ctx: 'Кнопка всё равно растёт прыжком, а не плавно.', q: 'Что сломалось в строке 2?', opts: ['Запятая: время пишется с точкой', 'Вместо transform нужен all', 'Время слишком короткое, нужно длиннее', 'transition работает только внутри :hover'],
      ok: 'Верно! 0,5s браузер не понимает и выбрасывает всю строку. Правильно: 0.5s.', hint: 'Посмотри внимательно на время. Каким знаком в CSS пишется дробное число?', alt: 'Правило со временем через запятую' },
    en: { ctx: 'The button still grows in a jump, not smoothly.', q: 'What broke on line 2?', opts: ['The comma: time is written with a dot', 'all is needed instead of transform', 'The time is too short, it should be longer', 'transition only works inside :hover'],
      ok: 'Right! The browser doesn’t understand 0,5s and drops the whole line. The right way: 0.5s.', hint: 'Look closely at the time. Which sign writes a decimal number in CSS?', alt: 'A rule with the time written with a comma' } },
  { id: 'css-14q2t5', target: 'css-14q2', ptype: 'CSS', tag: 'typo', correct: 0,
    vis: () => <WqVis file="style.css" code={`.tugma {\n  transition: transfrom 0.5s;\n}\n.tugma:hover {\n  transform: scale(1.2);\n}`} mark={[2]} />,
    uz: { ctx: "Tugma baribir sakraydi, qator esa to'g'ri ko'rinadi.", q: "Qatorda nima buzilgan?", opts: ["Xususiyat nomidagi harflar almashgan", "Kasr sonda nuqta o'rniga vergul kerak", "transition faqat :hover ichida ishlaydi", "Yarim soniya silliq o'tish uchun oz"],
      ok: "Mana, topdingiz! transform so'zida ikki harf almashgan, bunday xususiyat yo'q.", hint: "Qatordagi so'zni :hover ichidagi so'z bilan harfma-harf solishtiring.", alt: "transition qatorida adashgan xususiyat nomi" },
    ru: { ctx: 'Кнопка всё равно прыгает, а строка вроде в порядке.', q: 'Что сломано в строке?', opts: ['В имени свойства перепутаны буквы', 'В дроби нужна запятая вместо точки', 'transition работает только в :hover', 'Полсекунды — мало для плавности'],
      ok: 'Вот оно! В слове transform переставлены две буквы, такого свойства нет.', hint: 'Сравни слово в строке со словом внутри :hover по буквам.', alt: 'Строка transition с перепутанным именем свойства' },
    en: { ctx: 'The button still jumps, but the line looks fine.', q: 'What is broken in the line?', opts: ['The property name has swapped letters', 'The decimal needs a comma, not a dot', 'transition only works inside :hover', 'Half a second is too short to be smooth'],
      ok: 'That’s it! Two letters in transform are swapped, there is no such property.', hint: 'Compare the word in the line with the word inside :hover, letter by letter.', alt: 'A transition line with a misspelled property name' } }
];
