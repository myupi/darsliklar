// Практика 4 «Выходной Коди», ЧАСТЬ 2: повтор, размер и поломки фона (tools/cssp/build-parts.mjs, 28.11.2026).
// Тема — часть 2 урока 4: background-repeat: no-repeat, background-size: cover, поломки (нет url, пробел в no repeat,
// опечатка в имени файла), запасной цвет. Хук — второе «обновление» (Коди послушал совета друга и снова стёр стили).
// Задания: т1 НОВОЕ — repeat → no-repeat (звезда дня должна быть одна; рамка на значении), т2 небо накрывает весь фон —
// cover (прежнее т2, рамка на «свойство: значение»), т3 две поломки (прежнее т4: нет url( и «no repeat»; доп. — опечатка
// в имени файла), т4 своя страница (прежнее т5: картинка, запасной цвет, фон заголовка). Вывод Fin — прежний, с новой речью.

Object.assign(P4, {
  mvp: L3("Kun yulduzi", 'Звезда дня', 'Star of the day'),
  mvp1: L3("Bugungi o'yinning eng yaxshi o'yinchisi", 'Лучший игрок сегодняшнего матча', 'The best player of today’s match'),
  mvp2: L3("Unga bitta yulduz beramiz!", 'Ему достаётся одна звезда!', 'The player gets one star!')
});

// Четыре страницы части 2: звезда дня, погода, игра в мяч и своя.
PR.tabs.splice(0, PR.tabs.length,
  { ico: 'star', c: '#7C5CFA', name: P4.mvp, file: 'yulduz.html' },
  { ico: 'sun', c: '#F59E0B', name: L3("Ob-havo", 'Погода', 'Weather'), file: 'havo.html' },
  { ico: 'game', c: '#FA4F28', name: L3("To'p o'yini", 'Игра в мяч', 'Ball game'), file: 'oyin.html' },
  { ico: 'heart', c: '#E44D8A', name: P4.mine, file: 'my.html' }
);
// Хук открыт на первой вкладке части 2 — «Звезда дня»: поле на весь фон, жёлтая и белая полосы.
PR.hook = {
  page: p4Page(P4.mvp, P4.mvp1, P4.mvp2),
  css: ['  body {', '    background-image: url("maydon.jpg");', '    background-size: cover;', '    background-color: green;', '  }', '  h1 { background-color: gold; }', '  p { background-color: white; }']
};

PR.tasks.splice(0, PR.tasks.length,
  // Т1 · НОВОЕ: заменить значение — repeat → no-repeat: на фоне одна звезда (рамка на значении).
  (pk) => cpTask(1, {
    kind: 'change-value', code0: 'body {\n  background-image: url("yulduz.png");\n  background-repeat: repeat;\n}',
    answer: 'body {\n  background-image: url("yulduz.png");\n  background-repeat: no-repeat;\n}',
    page: p4Page(P4.mvp, P4.mvp1, P4.mvp2),
    goal: (D) => (p4File(D, 'body') === 'yulduz.png' && D.cs('body', 'background-repeat') === 'no-repeat' ? null : C.t1.no),
    sample: ['body {', '  background-image: url("osmon.jpg");', '  background-repeat: no-repeat;', '}'],
    drill: { code0: 'body {\n  background-image: url("futbol.png");\n  background-repeat: repeat;\n}',
      answer: 'body {\n  background-image: url("futbol.png");\n  background-repeat: no-repeat;\n}',
      goal: (D) => (p4File(D, 'body') === 'futbol.png' && D.cs('body', 'background-repeat') === 'no-repeat' ? null : C.t1.drillNo) }
  }),
  // Т2 · вписать свойство и значение: небо накрывает весь фон (background-size: cover).
  (pk) => cpTask(2, {
    kind: 'write-declaration', code0: 'body {\n  background-image: url("osmon.jpg");\n  \n}',
    answer: 'body {\n  background-image: url("osmon.jpg");\n  background-size: cover;\n}',
    page: p4Page(P4.sky, P4.sky1, P4.sky2),
    goal: (D) => {
      if (p4File(D, 'body') !== 'osmon.jpg') return C.t2.noSky;
      const s = D.cs('body', 'background-size');
      if (s === 'cover') return null;
      return s === 'contain' ? C.t2.contain : C.t2.no;
    },
    sample: ['body {', '  background-image: url("maydon.jpg");', '  background-size: cover;', '}'],
    drill: { code0: 'h1 {\n  \n}', answer: 'h1 {\n  background-color: white;\n}',
      goal: (D) => (D.same(D.cs('h1', 'background-color'), 'white') ? null : C.t2.drillNo) }
  }),
  // Т3 · починить две поломки: нет url( ) и «no repeat» с пробелом — на фоне один мяч.
  // Дополнительная — опечатка в имени файла (maydn.jpg): картинки нет, пока имя не совпало с файлом.
  (pk) => cpTask(3, {
    kind: 'fix', code0: 'body {\n  background-image: "futbol.png";\n  background-repeat: no repeat;\n}',
    answer: 'body {\n  background-image: url("futbol.png");\n  background-repeat: no-repeat;\n}',
    page: P4_BALL, given: ['body { background-color: lightgreen; }'], syms: ['{', '}', ':', ';', '(', ')', '-'],
    goal: (D) => (p4File(D, 'body') === 'futbol.png' && D.cs('body', 'background-repeat') === 'no-repeat' ? null : C.t3.no),
    sample: ['body {', '  background-image: url("yulduz.png");', '  background-repeat: no-repeat;', '}'],
    drill: { single: true, page: P4_BALL, given: ['body { background-size: cover; }'],
      code0: 'body { background-image: url("maydn.jpg"); }', answer: 'body { background-image: url("maydon.jpg"); }',
      goal: (D) => (p4File(D, 'body') === 'maydon.jpg' ? null : C.t3.drillNo) }
  }),
  // Т4 · свой день: картинка фона body, запасной цвет body, фон заголовка.
  (pk, store) => cpTask(4, {
    kind: 'own-page', big: true, code0: '',
    answer: 'body {\n  background-image: url("osmon.jpg");\n  background-size: cover;\n  background-color: skyblue;\n}\nh1 { background-color: white; }',
    page: p4Page(P4.mine, P4.mine1, P4.mine2),
    list: [
      { t: L3("body — rasm: maydon.jpg, osmon.jpg, futbol.png, yulduz.png", 'body — картинка: maydon.jpg, osmon.jpg, futbol.png, yulduz.png', 'body — picture: maydon.jpg, osmon.jpg, futbol.png, yulduz.png'), ok: (D) => !!p4File(D, 'body') },
      { t: L3("body — zaxira rang", 'body — запасной цвет', 'body — backup color'), ok: (D) => p4Bg(D, 'body') },
      { t: L3("h1 — fon rangi", 'h1 — цвет фона', 'h1 — background color'), ok: (D) => p4Bg(D, 'h1') }
    ],
    goal: (D) => {
      if (!p4File(D, 'body')) return /url\s*\(/i.test(D.code) ? C.t4.noFile : C.t4.needImg;
      if (!p4Bg(D, 'body')) return C.t4.needColor;
      if (!p4Bg(D, 'h1')) return C.t4.needH1;
      return null;
    },
    sample: ['body {', '  background-image: url("maydon.jpg");', '  background-color: green;', '}', 'h1 { background-color: gold; }'],
    onSolved: (st) => store.set('myCss', st.code.trim())
  })
);

// ── Тексты. Звучат: say, broke, done, ok, hints, no …; печатаются: eyebrow, ask, roles, list. ──
const OWN_PREV = C.t5;
const COVER_PREV = C.t2;
const FIN_LAST = C.fin;
for (const key of Object.keys(C)) delete C[key];
Object.assign(C, {
  s1: {
    eyebrow: L3("Kodining dam olish kuni", 'Выходной Коди', 'Kodi’s day off'),
    say: L3("Yana men! Bir do'stim maslahat berdi: «Saytni ikkinchi marta yangilasang, rasmlar tezroq chiqadi». Hozir hammasi joyida: maydon butun sahifaga yoyilgan, sarlavhaning orqasi sariq, matnniki oq. Shunday paytda yangilash xavfli ko'rinadi, lekin do'stimning gapiga ishonaman. Sizningcha, maslahati to'g'ri chiqarmikin? «Yangilash»ni bosing, birga tekshiramiz.",
      'Снова я! Друг посоветовал: «Если обновишь сайт второй раз, картинки будут грузиться быстрее». Сейчас всё на месте: поле растянуто на всю страницу, под заголовком жёлтая полоса, под текстом белая. В такой момент обновлять страшновато, но другу я верю. Как думаешь, совет сработает? Нажми «Обновить», проверим вместе.',
      'It’s me again! A friend gave me advice: “If you update the site a second time, the pictures will load faster.” Everything is in place now: the field is stretched over the whole page, the heading has a yellow strip and the text a white one. Updating at a moment like this feels risky, but I trust my friend. What do you think, will the advice work? Tap “Refresh” and we’ll check together.'),
    broke: L3("Mana sizga tez chiqadigan rasmlar! Maydon ham, ranglar ham yo'q, varaqlar so'ndi. Demak, do'stimning maslahati bu safar ish bermadi.",
      'Вот тебе и быстрые картинки! Поля и цветов нет, вкладки погасли. Выходит, совет друга не сработал.',
      'So much for faster pictures! The field and the colors are gone, and the tabs went dark. Looks like my friend’s advice didn’t work.'),
    done: L3("Hechqisi yo'q, HTML ham, rasm fayllari ham joyida, faqat CSS kodi yo'qolgan. Bu safar fon bilan chuqurroq ishlaymiz: rasmni bittaga tushiramiz, butun fonga yoyamiz, buzilgan kodni tuzatamiz. Oxirgi sahifa esa butunlay sizniki.",
      'Ничего страшного: HTML и файлы картинок на месте, пропал только CSS-код. В этот раз поработаем с фоном глубже: оставим одну картинку, растянем на весь фон и починим сломанный код. А последняя страница будет целиком твоя.',
      'No worries: the HTML and the picture files are fine, only the CSS code is gone. This time we’ll dig deeper into backgrounds: keep a single picture, stretch one over the whole background and fix broken code. And the last page will be all yours.'),
    ask: L3("«Yangilash» tugmasini bosing", 'Нажми «Обновить»', 'Tap “Refresh”'),
    askDone: L3("Bitta rasm, butun fon, tuzatish va o'z sahifangiz", 'Одна картинка, весь фон, починка и своя страница', 'One picture, the whole background, fixing and your own page')
  },
  t1: {
    eyebrow: L3("Kun yulduzi", 'Звезда дня', 'Star of the day'),
    say: L3("Birinchi sahifa kun yulduzi haqida: eng yaxshi o'yinchiga bitta yulduz beramiz. Lekin sahifaga qarang-chi: yulduz bitta emas, butun fonga sochilib ketibdi! Kodda background-repeat qatori bor, unda repeat yozilgan. Shu so'zni almashtiring, yulduz bittaga tushsin.",
      'Первая страница про звезду дня: лучшему игроку достаётся одна звезда. Но посмотри на страницу: звезда не одна, они рассыпались по всему фону! В коде есть строка background-repeat, в ней написано repeat. Замени это слово, чтобы звезда осталась одна.',
      'The first page is about the star of the day: the best player gets one star. But look at the page: it isn’t one star, they’re scattered all over the background! The code has a background-repeat line with repeat written in it. Change that word so that just one star is left.'),
    ask: L3("Yulduz bitta bo'lsin", 'Пусть звезда будет одна', 'Leave just one star'),
    ok: L3("To'ppa-to'g'ri! Fonda bitta yulduz qoldi: kun yulduzi aynan shunday bo'lishi kerak edi.",
      'В точку! Осталась одна звезда: звезда дня такой и должна быть.',
      'Spot on! One star is left: that’s just how the star of the day should be.'),
    hints: [
      L3("Ramkadagi so'z nima deyishini o'qing: repeat. Inglizchada u «takrorlansin» degani. Bizga esa uning teskarisi kerak.",
        'Прочитай, что говорит слово в рамке: repeat. По-английски это «повторять». А нам нужно наоборот.',
        'Read what the word in the box says: repeat. In English it means repeat. And we need the opposite.'),
      L3("Teskarisi no-repeat deb yoziladi: no bilan repeat o'rtasida chiziqcha turadi. Eskisini o'chirib, yangisini yozing.",
        'Наоборот пишется no-repeat: между no и repeat дефис. Сотри старое слово и напиши новое.',
        'The opposite is written no-repeat: there’s a hyphen between no and repeat. Erase the old word and write the new one.'),
      L3("Kodning tagida namuna paydo bo'ldi: unda rasm bitta turibdi, takrorlanmayapti. Rasmni bittaga tushirgan so'zni toping-da, ramkaga yozing, keyin «Tekshirish»ni bosing.",
        'Под кодом появился образец: там картинка одна и не повторяется. Найди слово, которое оставило её одной, впиши в рамку и нажми «Проверить».',
        'An example appeared under the code: there’s just one picture and it doesn’t repeat. Find the word that left it single, write it in the box and tap Check.')
    ],
    no: L3("Hozircha yulduzlar ko'p. «Takrorlanmasin» degani no-repeat, o'rtasida chiziqcha bilan.",
      'Звёзд пока много. «Не повторять» — это no-repeat, с дефисом посередине.',
      'There are still lots of stars. “Don’t repeat” means no-repeat, with a hyphen in the middle.'),
    drill: L3("endi to'p ham bitta bo'lsin", 'теперь пусть и мяч будет один', 'now let the ball be just one too'),
    drillNo: L3("To'plar hali ham ko'p. repeat o'rniga no-repeat yozing, o'rtasida chiziqcha bilan.",
      'Мячей пока много. Вместо repeat напиши no-repeat, с дефисом посередине.',
      'There are still lots of balls. Write no-repeat instead of repeat, with a hyphen in the middle.')
  },
  t2: {
    eyebrow: L3("Ob-havo", 'Погода', 'Weather'),
    say: L3("Ob-havo sahifasiga o'tamiz. Osmon rasmi bor, lekin u kichkina, shuning uchun kafel kabi qayta-qayta terilgan: quyosh ham, bulut ham har joyda. Menga esa bitta katta osmon kerak! Rasmni qo'lda kattalashtirmayman, brauzerga «butun fonni qoplasin» deb aytaman. Buning uchun qoidaga yana bitta qator qo'shing.",
      'Переходим к странице погоды. Картинка неба есть, но она маленькая и повторяется плиткой: и солнце, и облака повсюду. А мне нужно одно большое небо! Увеличивать картинку руками я не буду, а скажу браузеру «накрой весь фон». Для этого допиши в правило ещё одну строку.',
      'On to the weather page. The sky picture is there, but it’s small and repeats like tiles: the sun and the clouds are everywhere. And I need one big sky! I won’t enlarge the picture by hand, I’ll tell the browser “cover the whole background”. For that, add one more line to the rule.'),
    ask: L3("Osmon butun fonni qoplasin", 'Пусть небо накроет весь фон', 'Make the sky cover the whole background'),
    ok: L3("Barakalla! Osmon kattalashib, butun fonni qoplab oldi. Ob-havo ochiq, sayrga chiqsa bo'ladi!",
      'Огонь! Небо выросло и накрыло весь фон. Погода отличная, можно гулять!',
      'Awesome! The sky grew and covered the whole background. Great weather for a walk!'),
    hints: [
      L3("Hammasi rasmning o'lchamiga bog'liq. Uni butun fonga yoyadigan qiymat esingizdami?",
        'Всё дело в размере картинки. Вспомни значение, которое растягивает её на весь фон.',
        'It’s all about the picture’s size. Recall the value that stretches it over the whole background.'),
      L3("Rasmning o'lchamini background-size xususiyati beradi. «Butun fonni qoplasin» esa cover so'zi bilan yoziladi. Ikkalasini ikki nuqta bilan ulang, oxiriga nuqtali vergul qo'ying.",
        'Размер картинки задаёт свойство background-size, а «накрыть весь фон» пишется словом cover. Соедини их двоеточием и поставь в конце точку с запятой.',
        'The picture’s size is set by the property background-size, and “cover the whole background” is written with the word cover. Join them with a colon and put a semicolon at the end.'),
      L3("Pastga qarang: namunada maydon rasmi butun fonga yoyilgan. Osmon qoidasiga ham aynan o'sha qatorni qo'shsangiz bo'ldi.",
        'Образец под кодом растягивает картинку поля на весь фон. Добавь такую же строку в правило с небом.',
        'The example under the code stretches the field picture over the whole background. Add the same line to the sky rule.')
    ],
    no: L3("Osmon hali bo'lak-bo'lak turibdi. O'lchamni background-size beradi, bizga kerak so'z esa cover.",
      'Небо пока кусочками. Размер задаёт background-size, а нужное слово — cover.',
      'The sky is still in pieces. background-size sets the size, and the word you need is cover.'),
    contain: L3("Rasm kattalashdi-yu, lekin chetlarida bo'sh joy qolib ketdi. contain rasmni butunligicha sig'diradi, butun fonni qoplash uchun esa cover kerak.",
      'Картинка выросла, но по краям осталось пустое место. contain вмещает картинку целиком, а чтобы накрыть весь фон, нужен cover.',
      'The picture grew, but there’s empty space at the edges. contain fits the whole picture in; to cover the whole background you need cover.'),
    noSky: COVER_PREV.noSky,
    drill: L3("endi sarlavha orqasini oq qiling", 'теперь сделай фон заголовка белым', 'now make the heading’s background white'),
    drillNo: L3("Oq yo'lak chiqmadi. Sarlavhani h1 tegi tanlaydi, orqasini background-color bo'yaydi, rang esa white bo'ladi.",
      'Белой полосы нет. Заголовок выбирает h1, фон красит background-color, а цвет — white.',
      'No white strip yet. h1 picks the heading, background-color paints the background, and the color is white.')
  },
  t3: {
    eyebrow: L3("To'p o'yini", 'Игра в мяч', 'Ball game'),
    say: L3("Kompyuterimdan o'tgan yilgi kodni topdim, hovlidagi to'p o'yini sahifasi uchun aynan kerak ekan! Fonda bitta to'p turishi kerak, lekin bu kodni o'shanda shoshib yozgandim, ikki joyi buzilib qolibdi. Brauzer buzilgan qatorni tushunmaydi va o'tkazib yuboradi, shuning uchun to'p chiqmayapti. Ikkala joyni toping-da, tuzating.",
      'Нашёл на компьютере старый код, как раз для страницы про игру в мяч во дворе! На фоне должен быть один мяч, но писал я его в спешке, и в нём две поломки. Браузер сломанные записи выбрасывает, поэтому мяча нет. Найди обе и почини.',
      'I found some old code on my computer, just right for the page about the ball game in the yard! There should be one ball on the background, but I wrote it in a hurry and it has two broken spots. The browser throws broken entries away, so there’s no ball. Find both and fix them.'),
    ask: L3("Ikkita buzilgan joyni tuzating: fonda bitta to'p", 'Почини две поломки: на фоне один мяч', 'Fix the two broken spots: one ball on the background'),
    ok: L3("Tuzaldi! Fonda bitta to'p paydo bo'ldi, endi o'yinni boshlasak bo'ladi!",
      'Починено! На фоне один мяч. Игра начинается!',
      'Fixed! There’s one ball on the background. Let the game begin!'),
    hints: [
      L3("Fonga rasm qo'yishda qaysi so'z kerak bo'lgan edi? Takrorlash qatoriga ham ko'z tashlang: qiymat ikki so'zdan yasalgan, ularning o'rtasida nima turishi kerak?",
        'Какое слово нужно, чтобы поставить на фон картинку? И посмотри на значение повтора: оно из двух слов, что должно стоять между ними?',
        'Which word do you need to put a picture on the background? And look at the repeat value: it’s two words, what should go between them?'),
      L3("Birinchi qatorda url so'zi ham, qavslar ham tushib qolibdi. Ikkinchisida esa no bilan repeat o'rtasida bo'sh joy turibdi, u yerda chiziqcha bo'lishi kerak.",
        'В первой строке нет слова url и скобок. Во второй между no и repeat пробел, а нужен дефис.',
        'The first line is missing the word url and the brackets. In the second there’s a space between no and repeat, but it needs a hyphen.'),
      L3("Namunaga qarang: rasm ham, no-repeat ham unda to'g'ri yozilgan. Ikkala qatorni shunga o'xshatib tuzating-da, «Tekshirish»ni bosing.",
        'В образце под кодом картинка и no-repeat записаны верно. Сделай обе строки так же и нажми «Проверить».',
        'The example under the code has the picture and no-repeat written correctly. Make both lines the same way and tap Check.')
    ],
    no: L3("Endi brauzer qatorlarni tushundi, lekin fonda bitta to'p ko'rinmayapti. Rasm futbol.png faylida, takrorlanmasligi uchun esa no-repeat kerak.",
      'Теперь браузер понимает строки, но на фоне не один мяч. Картинка — futbol.png, а чтобы не повторялась — no-repeat.',
      'Now the browser understands the lines, but there isn’t one ball on the background. The picture is futbol.png, and no-repeat keeps it from repeating.'),
    drill: L3("endi maydon rasmini tuzating: fayl maydon.jpg", 'теперь почини картинку поля: файл maydon.jpg', 'now fix the field picture: the file is maydon.jpg'),
    drillNo: L3("Maydon hali ham ko'rinmayapti. Fayl nomini harfma-harf tekshirib chiqing-chi: maydon.jpg bo'lishi kerak.",
      'Поля пока не видно. Проверь имя файла буква за буквой: maydon.jpg.',
      'The field isn’t showing yet. Check the file name letter by letter: maydon.jpg.')
  },
  t4: {
    eyebrow: L3("Mening kunim", 'Мой день', 'My day'),
    say: L3("Oxirgi sahifani sizning dam olish kuningiz egallaydi! Uni qanday o'tkazmoqchisiz: sportdami, o'yindami, sayrdami? O'zingiz hal qiling: fonga istalgan rasmni qo'ying, rasm chiqmay qolsa ham sahifa bo'sh turmasligi uchun zaxira rang bering, sarlavhaning orqasini ham yoqqan rangga bo'yang. Oyna ostida shartlar bilan fayllar nomi turibdi, bajargan shartingiz o'zi belgilanadi.",
      'Последняя страница — твой выходной! Как ты хочешь его провести: спорт, игры, прогулка? Всё в твоих руках: поставь на фон любую картинку, дай запасной цвет на случай, если картинка не появится, а фон заголовка раскрась как нравится. Под окном — условия и имена файлов, выполненное отмечается само.',
      'The last page is your day off! How do you want to spend it: sports, games, a walk? It’s up to you: put any picture on the background, give a backup color in case the picture doesn’t show up, and paint the heading’s background as you like. Under the window you’ll see the conditions and the file names, and what’s done gets checked off by itself.'),
    ask: L3("Kuningiz sahifasini bezang", 'Оформи страницу своего дня', 'Style your day’s page'),
    ok: L3("Ura! Dam olish kuningiz ham sahifaga ko'chdi, foni esa butunlay o'zingizniki!",
      'Ура! Твой выходной готов, и он на твоём собственном фоне!',
      'Hooray! Your day off is ready, on your very own background!'),
    hints: [
      L3("body tegidan boshlang-chi: unga rasm ham, zaxira rang ham kerak. Sarlavha uchun esa alohida qoida yoziladi.",
        'Начни с body: ему нужны картинка и запасной цвет. Потом напиши отдельное правило для заголовка.',
        'Start with body: it needs a picture and a backup color. Then write a separate rule for the heading.'),
      OWN_PREV.hints[1],
      L3("Kod ostida boshqa rasm va ranglar bilan yozilgan namuna turibdi. Unga qarab tuzilishini oling, rasm bilan rangni esa o'zingizga yoqqanidan tanlang.",
        'Образец под кодом написан с другой картинкой и цветами. Возьми из него устройство, а картинку и цвета выбери по вкусу.',
        'The example under the code is written with another picture and other colors. Take its structure, and pick the picture and colors you like.')
    ],
    needImg: OWN_PREV.needImg,
    noFile: OWN_PREV.noFile,
    needColor: OWN_PREV.needColor,
    needH1: OWN_PREV.needH1
  },
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Mana, dam olish kunimning hamma sahifasi yana o'z holiga qaytdi! Do'stimning maslahati ish bermadi, lekin sizning kodingiz ish berdi.",
        'Все страницы моего выходного снова на месте! Совет друга не сработал, зато сработал твой код.',
        'All the pages of my day off are back! My friend’s advice didn’t work, but your code did.') },
      { k: 'a', text: L3("Yulduzni bittaga tushirgan no-repeat bo'ldi: u rasmga «takrorlanmasin» deb aytadi. U bo'lmasa, kichkina rasm butun fonni to'ldirib tashlaydi.",
        'Звезду оставил одной no-repeat: он говорит картинке «не повторяйся». Без него маленькая картинка заполняет весь фон.',
        'It was no-repeat that left a single star: it tells the picture “don’t repeat”. Without it a small picture fills the whole background.') },
      { k: 'b', text: L3("Osmonni butun fonga yoygan esa cover: u rasmni bo'sh joy qolmaguncha kattalashtiradi.",
        'А небо на весь фон растянул cover: он увеличивает картинку, пока не останется пустого места.',
        'And it was cover that stretched the sky over the whole background: it enlarges the picture until no empty space is left.') },
      { k: 'c', text: L3("Oxirgi sahifada rasmga zaxira rang ham berdingiz: rasm chiqmay qolsa, sahifa bo'sh turmaydi.",
        'На последней странице у картинки появился ещё и запасной цвет: если картинка не появится, страница не останется пустой.',
        'On the last page you gave the picture a backup color too: if the picture doesn’t show up, the page won’t stay empty.') },
      { k: 'd', text: L3("Buzilgan kodni ham endi tuzata olasiz: url so'zini, fayl nomini va no-repeat ichidagi chiziqchani tekshirasiz.",
        'И сломанный код ты теперь починишь: проверишь слово url, имя файла и дефис в no-repeat.',
        'And you can fix broken code now: you check the word url, the file name and the hyphen in no-repeat.') },
      { k: null, text: L3("Keyingi darsda harflarning o'zi bilan ishlaymiz: ularning kattaligini, shriftini va qalinligini o'zgartiramiz. Qiziq bo'ladi-a?",
        'На следующем уроке займёмся самими буквами: поменяем их размер, шрифт и жирность. Звучит интересно?',
        'Next lesson we’ll work with the letters themselves: change their size, font and weight. Sounds fun?') }
    ],
    roles: {
      a: L3("no-repeat: bitta rasm", 'no-repeat: одна картинка', 'no-repeat: one picture'),
      b: L3("cover: butun fonga", 'cover: на весь фон', 'cover: the whole background'),
      c: L3("zaxira rang", 'запасной цвет', 'a backup color'),
      d: L3("tuzatish: url, fayl nomi, «-»", 'починка: url, имя файла, «-»', 'fixing: url, the file name, “-”')
    },
    ask: FIN_LAST.ask
  }
});
