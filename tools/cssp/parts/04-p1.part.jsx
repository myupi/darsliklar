// Практика 4 «Выходной Коди», ЧАСТЬ 1: цвет и картинка на фоне (tools/cssp/build-parts.mjs, 28.11.2026).
// Тема — часть 1 урока 4: background-color у любого элемента (body, h1, p), background-image и url("файл"), маленькая
// картинка повторяется сама. Хук — прежний (сайт обновили, стили стёрлись), но без cover, no-repeat и запасного цвета:
// на странице мячи плиткой на светло-зелёном. Задания: т1 фон заголовка white → yellow (прежнее т1, рамка на значении),
// т2 НОВОЕ — фон абзацев: свойство и значение в пустое правило p (рамка в строке), т3 звёзды yulduz.png на фон body
// (прежнее т3), т4 НОВОЕ — два правила с нуля: небо osmon.jpg на фон страницы и белая полоса под заголовком (своя страница
// части 1: код из т4 попадает в вывод и артефакт; небо выходит кусочками — крючок к части 2). Вывод E1 — страница ученика
// и умения; дальше — часть 2.

Object.assign(P4, {
  pic: L3("Yakshanba: piknik!", 'Воскресенье: пикник!', 'Sunday: picnic!'),
  pic1: L3("Choy bilan sendvich olamiz", 'Берём чай и бутерброды', 'We’re bringing tea and sandwiches'),
  pic2: L3("Soat o'n ikkida yig'ilamiz", 'Собираемся в двенадцать', 'We meet at twelve')
});

// Четыре страницы части 1: футбол, пикник, звёздная ночь, погода.
PR.tabs.splice(0, PR.tabs.length,
  { ico: 'ball', c: '#0FA38E', name: L3("Futbol", 'Футбол', 'Football'), file: 'futbol.html' },
  { ico: 'cup', c: '#E44D8A', name: L3("Piknik", 'Пикник', 'Picnic'), file: 'piknik.html' },
  { ico: 'star', c: '#7C5CFA', name: P4.star, file: 'tun.html' },
  { ico: 'sun', c: '#F59E0B', name: L3("Ob-havo", 'Погода', 'Weather'), file: 'havo.html' }
);
// Хук: сайт до сбоя — мячи на светло-зелёном, жёлтая полоса под заголовком, белая под абзацами (только то, что в части 1).
PR.hook = {
  page: p4Page(P4.foot, P4.foot1, P4.foot2),
  css: ['  body {', '    background-color: lightgreen;', '    background-image: url("futbol.png");', '  }', '  h1 { background-color: gold; }', '  p { background-color: white; }']
};
// «Своя» страница части 1 — погода: код из т4 попадает в вывод и в артефакт.
PR.ownPage = p4Page(P4.sky, P4.sky1, P4.sky2);
PR.ownDefault = 'body {\n  background-image: url("osmon.jpg");\n}\nh1 {\n  background-color: white;\n}';

PR.tasks.splice(0, PR.tasks.length,
  // Т1 · заменить значение: фон заголовка снова жёлтый (фон страницы и белые полосы абзацев — готовые правила).
  (pk) => cpTask(1, {
    kind: 'change-value', single: true, code0: 'h1 { background-color: white; }', answer: 'h1 { background-color: yellow; }',
    page: p4Page(P4.foot, P4.foot1, P4.foot2),
    given: ['body { background-color: lightgreen; }', 'p { background-color: white; }'],
    goal: (D) => (p4Any(D, D.cs('h1', 'background-color'), ['gold', 'yellow']) ? null : C.t1.no),
    sample: ['p { background-color: lightblue; }'],
    drill: { single: true, code0: 'p { background-color: white; }', answer: 'p { background-color: lightgreen; }',
      goal: (D) => (D.same(D.cs('p', 'background-color'), 'lightgreen') ? null : C.t1.drillNo) }
  }),
  // Т2 · НОВОЕ: на тёмно-зелёном чёрные буквы сливаются — абзацам нужна белая полоса: свойство и значение в пустое правило p.
  (pk) => cpTask(2, {
    kind: 'write-declaration', code0: 'p {\n  \n}', answer: 'p {\n  background-color: white;\n}',
    page: p4Page(P4.pic, P4.pic1, P4.pic2),
    given: ['body { background-color: green; }'],
    goal: (D) => (D.same(D.cs('p', 'background-color'), 'white') ? null : C.t2.no),
    sample: ['h1 {', '  background-color: lightblue;', '}'],
    drill: { code0: 'body {\n  \n}', answer: 'body {\n  background-color: lightblue;\n}',
      goal: (D) => (D.same(D.cs('body', 'background-color'), 'lightblue') ? null : C.t2.drillNo) }
  }),
  // Т3 · правило целиком: звёзды yulduz.png на фон body (тёмный цвет фона — готовое правило); плиткой — сами.
  (pk) => cpTask(3, {
    // body уже есть — картинка фона дописывается в него же, второго body нет (отзыв, 14.11.2026).
    kind: 'write-rule', code0: 'body {\n  background-color: midnightblue;\n  \n}',
    answer: 'body {\n  background-color: midnightblue;\n  background-image: url("yulduz.png");\n}', syms: ['{', '}', ':', ';', '(', ')', '"'],
    page: p4Page(P4.star, P4.star1, P4.star2),
    given: ['h1 { color: white; }', 'p { color: white; }'],
    goal: (D) => {
      const f = p4File(D, 'body');
      if (f === 'yulduz.png') return null;
      if (f) return C.t3.other;
      return /url\s*\(/i.test(D.code) ? C.t3.noFile : C.t3.no;
    },
    sample: ['body {', '  background-image: url("futbol.png");', '}'],
    drill: { code0: '', answer: 'body { background-image: url("maydon.jpg"); }',
      goal: (D) => (p4File(D, 'body') === 'maydon.jpg' ? null : C.t3.drillNo) }
  }),
  // Т4 · НОВОЕ: два правила с нуля — небо на фон страницы (body) и белая полоса под заголовком (h1): оба вида фона на одной странице.
  (pk, store) => cpTask(4, {
    kind: 'write-rules', code0: '',
    answer: 'body {\n  background-image: url("osmon.jpg");\n}\nh1 {\n  background-color: white;\n}', syms: ['{', '}', ':', ';', '(', ')', '"'],
    page: p4Page(P4.sky, P4.sky1, P4.sky2),
    goal: (D) => {
      const f = p4File(D, 'body');
      if (f !== 'osmon.jpg') return f ? C.t4.other : (/url\s*\(/i.test(D.code) ? C.t4.noFile : C.t4.noImg);
      if (!p4Bg(D, 'h1')) return C.t4.needH1;
      return D.same(D.cs('h1', 'background-color'), 'white') ? null : C.t4.no;
    },
    sample: ['body {', '  background-image: url("futbol.png");', '}', 'h1 {', '  background-color: gold;', '}'],
    drill: { code0: '', answer: 'p { background-color: lightyellow; }',
      goal: (D) => (D.same(D.cs('p', 'background-color'), 'lightyellow') ? null : C.t4.drillNo) },
    onSolved: (st) => store.set('myCss', st.code.trim())
  })
);

Object.assign(UI, {
  finishP1: L3("Amaliyotni tugatish", 'Завершить практику', 'Finish the practice'),
  nextPart: L3("Keyingi dars: takrorlanish, o'lcham va fon xatolari", 'Следующий урок: повтор, размер и поломки фона', 'Next lesson: repeat, size and broken backgrounds')
});

// ── Тексты. Звучат: say, broke, done, ok, hints, no …; печатаются: eyebrow, ask, roles. ──
for (const key of Object.keys(C)) delete C[key];
Object.assign(C, {
  s1: {
    eyebrow: L3("Kodining dam olish kuni", 'Выходной Коди', 'Kodi’s day off'),
    say: L3("Mana, dam olish kunim sayti! Qarang: yashil fonda to'plar sochilib yotibdi, sarlavhaning orqasi quyoshdek sariq, matn esa oppoq yo'lakda turibdi. Tepada to'rtta varaq bor, ularning har biri bitta sahifa: futbol, piknik, yulduzli tun va ob-havo. Saytni yangi versiyaga o'tkazaman, tugmani siz bosib yuborasizmi? «Yangilash» shu yerda.",
      'Это сайт про мой выходной! Смотри: на зелёном фоне рассыпаны мячи, под заголовком солнечно-жёлтая полоса, а текст лежит на белой. Четыре вкладки сверху — четыре страницы: футбол, пикник, звёздная ночь и погода. Перевожу сайт на новую версию. Нажмёшь кнопку? «Обновить» здесь.',
      'This is my day-off site! Look: balls are scattered over a green background, there’s a sunny yellow strip behind the heading, and the text sits on a white one. The four tabs on top are four pages: football, picnic, starry night and weather. I’m moving the site to a new version. Will you press the button? “Refresh” is right here.'),
    broke: L3("Eh, fon qani? To'plar ham, ranglar ham g'oyib bo'ldi! Sahifa oq-qora, tepadagi varaqlar ham so'nib qoldi. Yangilanish CSS kodini o'chirib yuboribdi.",
      'Эх, а где фон? Мячи и цвета пропали! Страница чёрно-белая, вкладки погасли. Обновление стёрло CSS-код.',
      'Hey, where’s the background? The balls and colors are gone! The page is black and white and the tabs went dark. The update erased the CSS code.'),
    done: L3("Sarlavhalar ham, matnlar ham joyida, faqat fon yo'qolgan. Darsda fonning ikki xilini ko'rgan edik: background-color elementning orqasini bo'yaydi, background-image esa rasmni url orqali qo'yadi. Shu ikkalasi bilan to'rtta sahifaning fonini qaytaramiz. Dastlabki sahifalarda kodning bir qismi tayyor turadi, oxirgisini esa noldan o'zingiz yozasiz.",
      'Заголовки и тексты на месте, пропал только фон. На уроке мы познакомились с двумя видами фона: background-color красит фон элемента, а background-image ставит картинку через url. С их помощью вернём фон четырём страницам. Сначала часть кода уже будет готова, а последнюю страницу ты напишешь с нуля.',
      'The headings and texts are in place, only the background is gone. In the lesson we met two kinds of background: background-color paints an element’s background, and background-image puts in a picture through url. With them we’ll bring the background back to four pages. At first some of the code will be ready, and you’ll write the last page from scratch.'),
    ask: L3("«Yangilash» tugmasini bosing", 'Нажми «Обновить»', 'Tap “Refresh”'),
    askDone: L3("To'rtta sahifaning fonini qaytaramiz", 'Вернём фон четырём страницам', 'Let’s bring the background back to four pages')
  },
  t1: {
    eyebrow: L3("Futbol", 'Футбол', 'Football'),
    say: L3("Futbol sahifasidan boshlaymiz! Orqa fonni ham, abzaslarning oq yo'lagini ham o'zim qaytarib qo'ydim, sarlavhaga esa navbat yetmadi: uning orqasi hozircha oq. Avvalgidek sariq bo'lsin, qoidadagi rang nomini almashtirib bering.",
      'Начнём со страницы про футбол! Фон страницы и белые полосы под абзацами я уже вернул, а до заголовка руки не дошли: его фон пока белый. Пусть будет жёлтым, как раньше: замени в правиле название цвета.',
      'Let’s start with the football page! I already brought back the page background and the white strips under the paragraphs, but I haven’t got to the heading yet: its background is still white. Let’s make it yellow like before: change the color name in the rule.'),
    ask: L3("Sarlavha orqasini sariq qiling", 'Сделай фон заголовка жёлтым', 'Make the heading’s background yellow'),
    ok: L3("Ajoyib! Sarlavhaning orqasi yana sap-sariq. Demak, background-color faqat butun sahifaga emas, istalgan elementga ishlar ekan.",
      'Отлично! Под заголовком снова жёлтый фон. Значит, background-color работает не только для всей страницы, но и для любого элемента.',
      'Great! The heading has a yellow background again. So background-color works not just for the whole page but for any element.'),
    hints: [
      L3("Ramka turgan qatorga qarang-chi: u sarlavhaning orqasini bo'yayapti. Ramka ichida qaysi rang yozilgan?",
        'Посмотри на строку с рамкой: она красит фон заголовка. Какой цвет написан в рамке?',
        'Look at the line with the box: it paints the heading’s background. Which color is written in the box?'),
      L3("Ramkada white turibdi, bu oq rang. Sariq inglizchada yellow yoki gold deb yoziladi. Eskisini o'chirib, sariqni yozing.",
        'В рамке white — это белый. Жёлтый по-английски — yellow или gold. Сотри старое и напиши жёлтый.',
        'The box says white. Yellow is yellow or gold. Erase the old one and write the yellow one.'),
      L3("Kod ostida namuna paydo bo'ldi: u abzaslarning orqasini havorang qilyapti. Siz ham sarlavhaga shu usulda rang bering, yellow bilan, keyin «Tekshirish»ni bosing.",
        'Под кодом образец: там фон абзацев голубой. Дай заголовку цвет так же, с yellow, и нажми «Проверить».',
        'There’s an example under the code: the paragraphs’ background is light blue there. Color the heading the same way, with yellow, and tap Check.')
    ],
    no: L3("Qoida ishlayapti, rang esa boshqa chiqdi: sariq emas. Sariqni yellow yoki gold deb yozasiz.",
      'Правило работает, но цвет другой: не жёлтый. Жёлтый по-английски — yellow или gold.',
      'The rule works, but the color is different: not yellow. Yellow is yellow or gold.'),
    drill: L3("endi abzaslar orqasini och yashil qiling", 'теперь сделай фон абзацев светло-зелёным', 'now make the paragraphs’ background light green'),
    drillNo: L3("Abzaslar hali och yashil tusga kirmadi. Och yashil rang bitta so'z bilan yoziladi: lightgreen.",
      'Абзацы пока не светло-зелёные. Светло-зелёный пишется одним словом: lightgreen.',
      'The paragraphs aren’t light green yet. Light green is written as one word: lightgreen.')
  },
  t2: {
    eyebrow: L3("Piknik", 'Пикник', 'Picnic'),
    say: L3("Futbol tayyor, endi piknikka chiqamiz! Sahifaning foni yashil, xuddi o'tloqqa chiqqandek. Lekin qora harflar yashil fonda aralashib ketyapti, o'qish qiyin. Abzaslarning orqasiga oq yo'lak solsak, harflar yaqqol ko'rinadi. Qoidaning ichiga kerakli qatorni o'zingiz yozing.",
      'Футбол готов, теперь на пикник! Фон страницы зелёный, как будто мы на лугу. Но чёрные буквы на зелёном сливаются, читать трудно. Если подложить под абзацы белую полосу, буквы станут чёткими. Впиши в правило нужную строку.',
      'Football is done, now off to the picnic! The page background is green, as if we’re out on a meadow. But the black letters blend into the green, so it’s hard to read. If we put a white strip under the paragraphs, the letters will be crisp. Write the needed line inside the rule yourself.'),
    ask: L3("Abzaslarning orqasini oq qiling", 'Сделай фон абзацев белым', 'Make the paragraphs’ background white'),
    ok: L3("Zo'r-ku! Abzaslar endi oq yo'lakda turibdi, harflar yaqqol ko'rinyapti.",
      'Вот это да! Абзацы теперь на белой полосе, буквы видны чётко.',
      'Nice! The paragraphs now sit on a white strip and the letters are crisp.'),
    hints: [
      L3("Qoidaning boshida p turibdi, demak, bu qoida abzaslar uchun. Ularning orqasini bo'yash uchun qaysi xususiyat kerak edi?",
        'Посмотри на начало правила: там p, значит, оно про абзацы. Какое свойство красит фон?',
        'Look at the start of the rule: it says p, so it’s about paragraphs. Which property paints the background?'),
      L3("Orqa fonni background-color xususiyati bo'yaydi. Ikki nuqtadan keyin rang yoziladi: oq rang inglizchada white deyiladi. Oxiriga nuqtali vergulni ham qo'ying.",
        'Фон красит свойство background-color. После двоеточия идёт цвет: белый по-английски — white. В конце не забудь точку с запятой.',
        'The background is painted by the property background-color. A color goes after the colon: white is white. Don’t forget the semicolon at the end.'),
      L3("Pastda namuna turibdi: unda sarlavhaning orqasi och ko'k bo'yalgan. Qatorning tuzilishi sizniki bilan bir xil, rang nomi esa boshqa: sizga white kerak. Keyin «Tekshirish»ni bosing.",
        'Внизу образец: там фон заголовка закрашен светло-синим. Строка устроена так же, как твоя, а название цвета другое: тебе нужен white. Потом нажми «Проверить».',
        'There’s an example below: the heading’s background is painted light blue there. The line is built the same way as yours, but the color name is different: you need white. Then tap Check.')
    ],
    no: L3("Qarang-chi: abzaslarning orqasi hali oq emas. Fon rangini background-color beradi, oq rang esa white deyiladi.",
      'Смотри: фон абзацев пока не белый. Цвет фона задаёт background-color, а белый — white.',
      'Look: the paragraphs’ background isn’t white yet. background-color sets it, and white is white.'),
    drill: L3("endi butun sahifaning foni och ko'k bo'lsin", 'теперь пусть фон всей страницы станет светло-синим', 'now let the whole page’s background be light blue'),
    drillNo: L3("Butun sahifani body tegi tanlaydi, och ko'k rangni esa brauzer lightblue deb taniydi. Qoidani shu ikki so'z bilan yozing.",
      'Всю страницу выбирает body, а светло-синий браузер знает как lightblue. Напиши правило с этими двумя словами.',
      'The whole page is picked by body, and the browser knows light blue as lightblue. Write the rule with those two words.')
  },
  t3: {
    eyebrow: L3("Yulduzli tun", 'Звёздная ночь', 'Starry night'),
    say: L3("Piknik tugadi, kech kirdi: endi yulduz sanaydigan payt! Men buni juda yaxshi ko'raman, lekin bu sahifada osmon qop-qorong'i, bitta ham yulduz yo'q. Yulduzlar yulduz.png faylida turibdi, ularni butun sahifaning foniga qo'ying. body qoidasi allaqachon yozilgan, unga bitta qator qo'shsangiz kifoya.",
      'Пикник закончился, наступил вечер: пора считать звёзды! Я это обожаю, но на этой странице небо тёмное и ни одной звезды. Звёзды лежат в файле yulduz.png, поставь их на фон всей страницы. Правило body уже написано, допиши в него одну строку.',
      'The picnic is over and evening has come: time to count stars! I love that, but on this page the sky is dark and there isn’t a single star. The stars are in the file yulduz.png, put them on the whole page’s background. The body rule is already written, just add one line to it.'),
    ask: L3("Fonga yulduzlarni qo'ying: yulduz.png", 'Поставь звёзды на фон: yulduz.png', 'Put the stars on the background: yulduz.png'),
    ok: L3("Qoyil! Osmon yulduzlarga to'lib ketdi. Sezdingizmi? Kichkina rasm o'zi takrorlanib, butun fonni to'ldirib chiqdi.",
      'Вот это да! Небо в звёздах. Маленькая картинка сама повторилась и заняла весь фон.',
      'Wow! The sky is full of stars. The small picture repeated by itself and filled the whole background.'),
    hints: [
      L3("Qoida tayyor, faqat ichi to'liq emas: unda hozircha fon rangi bor, rasm yo'q. Rasm uchun qaysi xususiyat kerak edi?",
        'Правило готово, но неполное: в нём пока цвет фона, а картинки нет. Какое свойство ставит картинку?',
        'The rule is there but incomplete: it has the background color for now and no picture. Which property puts in a picture?'),
      L3("Bo'sh qatorga background-image deb yozing. Qiymati url so'zi bilan boshlanadi, fayl nomi esa qavs ichida, qo'shtirnoq bilan turadi: yulduz.png.",
        'В пустую строку напиши background-image. Значение начинается со слова url, а имя файла стоит в скобках и в кавычках: yulduz.png.',
        'On the empty line write background-image. The value starts with the word url, and the file name goes in brackets and in quotes: yulduz.png.'),
      L3("Namunadagi qator sizga kerakli qatorning aynan o'zi, lekin unda boshqa fayl turibdi: futbol.png. Fayl nomini yulduz.png qilib yozing-da, «Tekshirish»ni bosing.",
        'Строка в образце — ровно та, что нужна, но там другой файл: futbol.png. Впиши имя yulduz.png и нажми «Проверить».',
        'The line in the example is exactly the one you need, but it has another file: futbol.png. Write the name yulduz.png and tap Check.')
    ],
    no: L3("Fonda hali hech qanday rasm yo'q. Rasm qo'yish uchun background-image kerak, qiymati esa url va qavs ichidagi fayl nomi bo'ladi.",
      'На фоне нет картинки. Нужен background-image, а значение — url и имя файла в скобках.',
      'There’s no picture on the background. You need background-image, with url and the file name in brackets.'),
    noFile: L3("Brauzer bunday faylni topa olmadi. Fayl nomini harfma-harf tekshirib ko'ring: yulduz.png.",
      'Браузер не нашёл такой файл. Проверь имя файла буква за буквой: yulduz.png.',
      'The browser didn’t find that file. Check the file name letter by letter: yulduz.png.'),
    other: L3("Fonga boshqa rasm chiqib qoldi-ku. Yulduzlar esa yulduz.png faylida turibdi.",
      'Это другая картинка. Звёзды — в файле yulduz.png.',
      'That’s a different picture. The stars are in the file yulduz.png.'),
    drill: L3("endi fonga futbol maydonini qo'ying: maydon.jpg, qoidani o'zingiz yozing", 'теперь поставь на фон футбольное поле: maydon.jpg, правило пиши с нуля', 'now put the football field on the background: maydon.jpg, write the rule from scratch'),
    drillNo: L3("Hechqisi yo'q, fonda maydon hali ko'rinmayapti. Faylning nomi maydon.jpg, u url ichida qo'shtirnoqqa olib yoziladi.",
      'Поля на фоне пока нет. Файл называется maydon.jpg, он стоит в url в кавычках.',
      'There’s no field on the background yet. The file is maydon.jpg, in quotes inside url.')
  },
  t4: {
    eyebrow: L3("Ob-havo", 'Погода', 'Weather'),
    say: L3("Yulduzlar sanaldi, tong ham otdi: oxirgi sahifa ob-havo haqida. Kodning bitta qatori ham yo'q, hammasini boshidan o'zingiz yozasiz. Menga ikkita narsa kerak: butun sahifaning orqasida osmon.jpg rasmi va sarlavhaning orqasida oq yo'lak. Ikkalasining selektori boshqa, demak, ikkita qoida chiqadi. Fonning ikkala turi, rasm ham, rang ham, bir sahifada uchrashadi!",
      'Звёзды сосчитаны, наступило утро: последняя страница про погоду. Кода нет совсем, всё пишешь с нуля. Мне нужны две вещи: позади всей страницы картинка osmon.jpg, а под заголовком белая полоса. Селекторы у них разные, значит, правил будет два. Оба вида фона, картинка и цвет, встретятся на одной странице!',
      'The stars are counted and morning has come: the last page is about the weather. There’s no code at all, you write everything from scratch. I need two things: the picture osmon.jpg behind the whole page and a white strip under the heading. They have different selectors, so there will be two rules. Both kinds of background, picture and color, meet on one page!'),
    ask: L3("Osmon va oq yo'lak: ikkita qoida yozing", 'Небо и белая полоса: напиши два правила', 'The sky and a white strip: write two rules'),
    ok: L3("Mana bu ish! Sahifaning orqasida osmon, sarlavhaning orqasida oq yo'lak: ikkala fon ham joyida.",
      'Вот это работа! Позади страницы небо, под заголовком белая полоса: оба фона на месте.',
      'Now that’s work! The sky is behind the page and a white strip under the heading: both backgrounds are in place.'),
    hints: [
      L3("Hammasini bir qoidaga sig'dirib bo'lmaydi. Oldin butun sahifa uchun qoida yozing, keyin sarlavha uchun alohida qoida: har biri o'z selektori bilan boshlanadi.",
        'В одно правило всё не уместить. Сначала напиши правило для всей страницы, потом отдельное для заголовка: каждое начинается со своего селектора.',
        'It won’t all fit into one rule. First write the rule for the whole page, then a separate one for the heading: each starts with its own selector.'),
      L3("Butun sahifani body tegi tanlaydi: unga background-image yozing, qiymati url bilan fayl nomi bo'ladi. Sarlavhani h1 tegi tanlaydi: unga background-color va oq rang yoziladi, inglizchada white.",
        'Всю страницу выбирает body: дай ему background-image, значение — url и имя файла. Заголовок выбирает h1: ему background-color и белый цвет, по-английски white.',
        'The whole page is picked by body: give it background-image, and the value is url and a file name. The heading is picked by h1: give it background-color and white.'),
      L3("Ikkita qoida: biri fonga rasm qo'yadi, ikkinchisi sarlavhaning orqasini bo'yaydi. Namunada ham shunday ikkita qoida bor, unda futbol.png bilan sariq rang ishlatilgan. Sizda esa osmon.jpg bilan oq rang bo'ladi.",
        'Два правила: одно ставит картинку на фон, второе красит фон заголовка. В образце тоже два правила, там взяты futbol.png и жёлтый. У тебя будут osmon.jpg и белый.',
        'Two rules: one puts a picture on the background, the other paints the heading’s background. The example has two rules too, with futbol.png and yellow. Yours will be osmon.jpg and white.')
    ],
    noImg: L3("Sahifaning orqasida hali rasm yo'q. body tegi uchun background-image yozing, qiymatiga esa url bilan fayl nomini qo'ying.",
      'Позади страницы нет картинки: напиши для body background-image, значение — url и имя файла.',
      'There’s no picture behind the page: write background-image for body, with url and a file name.'),
    noFile: L3("Brauzer bunday faylni topa olmadi. Nomni harfma-harf tekshirib ko'ring: osmon.jpg.",
      'Браузер не нашёл такой файл. Проверь имя буква за буквой: osmon.jpg.',
      'The browser didn’t find that file. Check the name letter by letter: osmon.jpg.'),
    other: L3("Sahifaga boshqa rasm chiqdi. Osmon esa osmon.jpg faylida turibdi.",
      'Появилась другая картинка. Небо — в файле osmon.jpg.',
      'A different picture showed up. The sky is in the file osmon.jpg.'),
    needH1: L3("Sarlavhaning orqasi hali bo'yalmabdi: h1 tegi uchun alohida qoida yozing, ichida background-color bo'lsin.",
      'Фон заголовка не закрашен: напиши отдельное правило для h1, а в нём background-color.',
      'The heading’s background isn’t painted: write a separate rule for h1 with background-color in it.'),
    no: L3("Sarlavha bo'yaldi, lekin rang oq emas. Bizga oq rang kerak, brauzer uni white deb taniydi.",
      'Заголовок закрашен, но цвет не белый. Нужен белый, браузер знает его как white.',
      'The heading is painted, but the color isn’t white. You need white, and the browser knows it as white.'),
    drill: L3("endi abzaslar orqasini och sariq qiling, qoidani o'zingiz yozing", 'теперь сделай фон абзацев светло-жёлтым, правило пиши с нуля', 'now make the paragraphs’ background light yellow, write the rule yourself'),
    drillNo: L3("Abzaslar hali och sariq bo'lmadi. Ularni p tegi tanlaydi, och sariq rang esa lightyellow deb yoziladi.",
      'Абзацы пока не светло-жёлтые. Их выбирает p, а светло-жёлтый пишется lightyellow.',
      'The paragraphs aren’t light yellow yet. p picks them, and light yellow is written lightyellow.')
  },
  e1: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Mana, dam olish kunimning to'rttala sahifasi yana rangga kirdi! Futbol, piknik, yulduzli tun va ob-havo: hammasini siz qaytardingiz, rahmat!",
        'Все четыре страницы моего выходного снова в цвете! Футбол, пикник, звёздная ночь и погода: всё вернулось на место благодаря тебе!',
        'All four pages of my day off are colorful again! Football, picnic, starry night and weather: you brought them all back, thank you!') },
      { k: 'a', text: L3("Fonning birinchi turi rang: background-color qaysi selektorga yozilsa, o'sha elementning orqasini bo'yaydi. Sarlavhaning, abzaslarning va butun sahifaning orqasini shu bilan bo'yadik.",
        'Первый вид фона — цвет: background-color красит фон того элемента, для которого он написан. Им мы красили фон заголовка, абзацев и всей страницы.',
        'The first kind of background is color: background-color paints the background of whatever element it’s written for. We used it for the heading, the paragraphs and the whole page.') },
      { k: 'b', text: L3("Ikkinchi turi rasm: background-image rasmni url orqali oladi. Qavs ichida, qo'shtirnoqda fayl nomi turadi, masalan, yulduz.png.",
        'Второй вид — картинка: background-image берёт файл через url. В скобках в кавычках стоит имя файла, например, yulduz.png.',
        'The second kind is a picture: background-image takes a file through url. The file name sits in brackets in quotes, for example yulduz.png.') },
      { k: 'c', text: L3("Fayl nomi harfma-harf bir xil bo'lishi kerak: bitta harf adashsa, brauzer rasmni topa olmaydi.",
        'Имя файла должно совпадать буква в букву: перепутаешь одну, и браузер не найдёт картинку.',
        'The file name has to match letter for letter: get one letter wrong and the browser won’t find the picture.') },
      { k: 'd', text: L3("Kichkina rasm esa o'zi takrorlanib, butun fonni to'ldirib chiqadi: yulduzlar ham, osmon ham shunday bo'ldi.",
        'А маленькая картинка повторяется сама и заполняет весь фон: так вышло и со звёздами, и с небом.',
        'And a small picture repeats by itself and fills the whole background: that’s what happened with the stars and with the sky.') },
      { k: null, text: L3("Ob-havo sahifasiga yana bir qarang-chi: osmonim bo'lak-bo'lak bo'lib qolibdi. Menga bitta katta osmon kerak! Keyingi darsda rasmni bittaga tushiramiz, butun fonga yoyamiz, rasm chiqmay qolsa nima qilishni ham ko'ramiz. Davom etamizmi?",
        'Взгляни ещё раз на страницу погоды: небо вышло кусочками. А мне нужно одно большое! На следующем уроке оставим одну картинку, растянем её на весь фон и посмотрим, что делать, если картинка не появилась. Продолжим?',
        'Take another look at the weather page: the sky came out in pieces. And I need one big sky! In the next lesson we’ll keep a single picture, stretch it over the whole background and see what to do when a picture doesn’t show up. Shall we go on?') }
    ],
    roles: {
      a: L3("background-color: istalgan element", 'background-color: любой элемент', 'background-color: any element'),
      b: L3('background-image: url("…")', 'background-image: url("…")', 'background-image: url("…")'),
      c: L3("fayl nomi harfma-harf", 'имя файла буква в букву', 'file name letter by letter'),
      d: L3("kichik rasm takrorlanadi", 'маленькая картинка повторяется', 'a small picture repeats')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
});

// ─────────────────────────────────────────────────────────────────────────────
// E1 · ВЫВОД ЧАСТИ 1: четыре вкладки горят, на странице — погода ученика и его два правила; плашки загораются за речью.
// ─────────────────────────────────────────────────────────────────────────────
function E1({ p }) {
  const pick = usePick();
  const store = useStore();
  const c = C.e1;
  const [speaker, , spoken] = useVoice(c.say.map((x, i) => ({ text: x.text, pose: i === c.say.length - 1 ? 'curious' : i === 0 ? 'celebrate' : 'point' })));
  const canGo = useAdvanceGate(true, spoken);
  useEffect(() => { const t = setTimeout(() => celebrate(), 900); return () => clearTimeout(t); }, []);
  const curK = (c.say.find((x) => x.text === speaker.text) || {}).k || null;
  const tabs = useCpTabs(true);
  const own = store.get('myCss') || PR.ownDefault;
  const keys = Object.keys(c.roles);
  const COLS = ['#FA4F28', '#7C5CFA', '#0FA38E', '#F59E0B'];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.ask}
      nav={<><BackBtn onPrev={p.prev} /><NextBtn disabled={!canGo} onClick={p.finish} label={UI.finishP1} /></>}>
      <Sheet cls="cp-sheet cp-fin">
        <KzAsk text={c.ask} />
        <div className="cp-work">
          <div className="cp-side">
            <CpBrowser tabs={tabs} cur={3}><CpPage html={PR.ownPage(pick)} css={own} base={PR.base} vw={PR.ownVw} /></CpBrowser>
            <div className="cp-ready"><Icon name="check" size={16} />{pick(UI.workReady)}</div>
          </div>
          <div className="cp-main">
            <CpCode lines={['<style>'].concat(String(own).split('\n'), ['</style>'])} />
            <div className="kz-roles cp-roles">
              {keys.map((k, i) => (
                <span key={k} className={'kz-role' + (curK === k ? ' is-on' : '')} style={{ '--c': COLS[i % COLS.length] }}>
                  <i aria-hidden="true" />{pick(c.roles[k])}
                </span>
              ))}
            </div>
            <div className="kz-next"><Icon name="doc" size={18} /><span><b>{pick(UI.nextPart)}</b></span></div>
          </div>
        </div>
      </Sheet>
    </StageB>
  );
}
