// =============================================================================
// ТЕСТЫ К УРОКУ 29 КУРСА CSS «@keyframes: кадры и повторы» (часть 1 урока 15 «CSS-анимации», 29.11.2026) — 5 вопросов.
// Тема части: план движения @keyframes и запуск через animation — имя плана, имя буква в букву (Sakra ≠ sakra), кадры в процентах,
// сколько раз (число после времени), animation или transition. Всё это — материал части 1 (экраны s1–s7 и вывод E1),
// поэтому все пять вопросов прежние из l15.jsx, новых в этой части нет (пять новых — в части 2, p30.jsx):
//   1 — прежний t2 (имя плана в animation), 2 — t4 (animation или transition), 3 — t5 (у кадра нет %),
//   4 — t3 (число после времени), 5 — t1 (Sakra и sakra: загадка части 1).
// Верные ответы: B, D, A, C, A. Апостроф — только ASCII «'».
// =============================================================================
const SLUG = 'animacii';
const QS = [
  { id: 'css-15q1t1', target: 'css-15q1', ptype: 'CSS', tag: 'animation-name', correct: 1, mono: true,
    vis: () => <WqVis file="style.css" code={`@keyframes aylan {\n  to { transform: rotate(360deg); }\n}\n.kub {\n  animation: ___ 2s infinite;\n}`} mark={[5]} />,
    uz: { ctx: "Harakat rejasi tayyor. Endi kubikni aylantiramiz.", q: "Bo'sh joyga nima yoziladi?", opts: ['rotate', 'aylan', 'keyframes', 'kub'],
      ok: "Qoyil! animation qatoriga rejaning nomi yoziladi, u esa keyframes so'zidan keyin turibdi: aylan.", hint: "animation qaysi rejani ishga tushirishi kerak? Rejaning nomi birinchi qatorda turibdi.", alt: "Nomi bo'sh animation qatori" },
    ru: { ctx: 'План движения готов. Теперь закрутим кубик.', q: 'Что пишется на пустое место?', opts: ['rotate', 'aylan', 'keyframes', 'kub'],
      ok: 'Здорово! В animation пишется имя плана, а оно стоит после слова keyframes: aylan.', hint: 'Какой план должен запустить animation? Его имя — в первой строке.', alt: 'Строка animation с пустым именем' },
    en: { ctx: 'The motion plan is ready. Now let’s spin the cube.', q: 'What goes in the empty spot?', opts: ['rotate', 'aylan', 'keyframes', 'kub'],
      ok: 'Nice work! animation takes the plan’s name, and it comes after the word keyframes: aylan.', hint: 'Which plan should animation start? Its name is on the first line.', alt: 'An animation line with an empty name' } },
  { id: 'css-15q1t2', target: 'css-15q1', ptype: 'CSS', tag: 'animation-vs-transition', correct: 3,
    vis: (L) => { const T = aqL(L); return <WqVis
      html={`<div class="osmon"><span class="yulduz"><svg width="1em" height="1em" style="vertical-align:-.12em" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="M32 4l8 17 18 2-13 13 4 19-17-9-17 9 4-19L6 23l18-2z" fill="#FBBF24" stroke="#F59E0B" stroke-width="2" stroke-linejoin="round"/></svg></span><b>${T('Tungi osmon', 'Ночное небо', 'Night sky')}</b></div>`}
      css={'@keyframes milt { 0% { opacity: 1; } 50% { opacity: 0.2; } 100% { opacity: 1; } } .osmon { display: flex; align-items: center; gap: 14px; padding: 18px; border-radius: 14px; background: #1E1B4B; color: #fff; font-size: 20px; } .yulduz { font-size: 44px; animation: milt 1.2s infinite; }'} />; },
    uz: { ctx: "Sahifa ochilishi bilan yulduz o'zi miltillab turibdi. Sichqoncha kerak emas.", q: "Buning uchun nima kerak?", opts: [':hover bilan transform', 'transition va :hover', 'position: fixed va top', 'keyframes va animation'],
      ok: "Juda zo'r! transition faqat biror narsa o'zgarganda ishlaydi, animation esa o'zi, sichqonchasiz takrorlanadi.", hint: "transition sichqoncha kelishini kutadi. Qaysi biri o'zi boshlanib, o'zi takrorlanadi?", alt: "Miltillayotgan yulduz" },
    ru: { ctx: 'Звезда мигает сама, сразу при открытии страницы. Мышка не нужна.', q: 'Что для этого нужно?', opts: [':hover и transform', 'transition и :hover', 'position: fixed и top', 'keyframes и animation'],
      ok: 'Отлично! transition срабатывает, только когда что-то меняется, а animation повторяется сама, без мышки.', hint: 'transition ждёт мышку. Что запускается само и само повторяется?', alt: 'Мигающая звезда' },
    en: { ctx: 'The star twinkles on its own as soon as the page opens. No mouse needed.', q: 'What does this need?', opts: [':hover and transform', 'transition and :hover', 'position: fixed and top', 'keyframes and animation'],
      ok: 'Great! transition only runs when something changes, but animation repeats on its own, with no mouse.', hint: 'transition waits for the mouse. Which one starts and repeats by itself?', alt: 'A twinkling star' } },
  { id: 'css-15q1t3', target: 'css-15q1', ptype: 'CSS', tag: 'percent', correct: 0,
    vis: () => <WqVis file="style.css" code={`@keyframes sakra {\n  0% { transform: translate(0, 0); }\n  50 { transform: translate(0, -40px); }\n  100% { transform: translate(0, 0); }\n}`} mark={[3]} />,
    uz: { ctx: "Kubik o'rtada tepaga ko'tarilishi kerak edi, lekin turib qoldi.", q: "Rejada nima tushib qolibdi?", opts: ["3-qatorda 50 raqami yonidagi foiz belgisi tushib qolgan", "2-qatorda «0%» o'rniga from yozish kerak", "4-qatordagi «100%» ortiqcha, uni olib tashlash kerak", '1-qatordagi nomni katta harf bilan boshlash kerak'],
      ok: "Ana, topdingiz! Kadr foiz bilan yoziladi: «50%». Foizsiz brauzer bu kadrni tanimaydi va o'tkazib yuboradi.", hint: "Har bir kadrning boshiga qarang: qaysi birida belgi yetishmayapti?", alt: "Uchta kadrli harakat rejasi" },
    ru: { ctx: 'Кубик должен был подняться посередине, а он стоит.', q: 'Что потерялось в плане?', opts: ['В строке 3 после 50 потерялся знак %', 'В строке 2 вместо 0% нужен from', 'В строке 4 лишний 100%, его надо убрать', 'В строке 1 имя надо писать с большой буквы'],
      ok: 'Точно! Кадр пишется с процентом: 50%. Без него браузер не узнаёт кадр и пропускает его.', hint: 'Посмотри на начало каждого кадра: где не хватает знака?', alt: 'План движения из трёх кадров' },
    en: { ctx: 'The cube should rise in the middle, but it stands still.', q: 'What is missing in the plan?', opts: ['Line 3: the % sign after 50 is missing', 'Line 2: from is needed instead of 0%', 'Line 4: 100% is extra and should go', 'Line 1: the name should start with a capital'],
      ok: 'That’s it! A frame is written with a percent: 50%. Without it the browser doesn’t recognise the frame and skips it.', hint: 'Look at the start of each frame: which one is missing a sign?', alt: 'A motion plan with three frames' } },
  { id: 'css-15q1t4', target: 'css-15q1', ptype: 'CSS', tag: 'count', correct: 2,
    vis: () => <WqVis file="style.css" code={`.kub {\n  animation: sakra 1s 3;\n}`} mark={[2]} />,
    uz: { ctx: "Vaqtdan keyin yana bir son turibdi.", q: "Kubik necha marta sakraydi?", opts: ['Bir marta', "Cheksiz, to'xtamasdan", 'Uch marta', 'Uch soniya davomida'],
      ok: "Xuddi shunday! Vaqtdan keyingi son takrorlar sonini aytadi: uch marta sakraydi va to'xtaydi.", hint: "1s — bu vaqt. Undan keyingi son nimani aytadi: soniyanimi yoki necha marta takrorlanishini?", alt: "animation: sakra 1s 3" },
    ru: { ctx: 'После времени стоит ещё одно число.', q: 'Сколько раз прыгнет кубик?', opts: ['Один раз', 'Бесконечно, без остановки', 'Три раза', 'В течение трёх секунд'],
      ok: 'Именно! Число после времени — это сколько повторов: три прыжка, и стоп.', hint: '1s — это время. А что говорит число после него: секунды или сколько раз?', alt: 'animation: sakra 1s 3' },
    en: { ctx: 'There is one more number after the time.', q: 'How many times will the cube jump?', opts: ['Once', 'Forever, non-stop', 'Three times', 'For three seconds'],
      ok: 'Exactly! The number after the time is how many repeats: three jumps, then stop.', hint: '1s is the time. What does the number after it say: seconds, or how many times?', alt: 'animation: sakra 1s 3' } },
  { id: 'css-15q1t5', target: 'css-15q1', ptype: 'CSS', tag: 'name-case', correct: 0,
    vis: () => <WqVis file="style.css" code={`@keyframes sakra {\n  from { transform: translate(0, 0); }\n  to { transform: translate(0, -40px); }\n}\n.kub {\n  animation: Sakra 1s infinite;\n}`} mark={[6]} />,
    uz: { ctx: "Kubik sakrashi kerak edi, lekin joyidan qimirlamayapti.", q: "Nima buzilib qolibdi?", opts: ["Reja sakra, qatorda esa Sakra deb yozilgan", "infinite so'zini umuman yozmaslik kerak edi", "from va to o'rniga foizli kadrlar kerak edi", 'Bir soniya kubik sakrashi uchun juda qisqa'],
      ok: "To'ppa-to'g'ri! Brauzer katta va kichik harfni farqlaydi: Sakra degan reja yo'q, shuning uchun kubik turibdi.", hint: "keyframes so'zidan keyingi nomni animation qatoridagi nom bilan harfma-harf solishtirib ko'ring.", alt: "@keyframes va animation qatori" },
    ru: { ctx: 'Кубик должен был прыгать, а он стоит на месте.', q: 'Что сломалось?', opts: ['План называется sakra, а в строке написано Sakra', 'Слово infinite вообще не нужно было писать в строке', 'Вместо from и to нужно написать кадры в процентах', 'Одной секунды слишком мало, чтобы кубик успел прыгнуть'],
      ok: 'Верно! Браузер различает большие и маленькие буквы: плана Sakra нет, поэтому кубик стоит.', hint: 'Сравни по буквам имя после keyframes и имя в строке animation.', alt: '@keyframes и строка animation' },
    en: { ctx: 'The cube should jump, but it isn’t moving.', q: 'What broke?', opts: ['The plan is called sakra, but the line says Sakra', 'The word infinite shouldn’t be written in that line at all', 'Frames in percent are needed instead of from and to', 'One second is too short for the cube to make a jump'],
      ok: 'Right! The browser tells capital and small letters apart: there is no plan called Sakra, so the cube stands still.', hint: 'Compare the name after keyframes with the name in the animation line, letter by letter.', alt: '@keyframes and the animation line' } }
];
