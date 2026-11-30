// Практика 11 «Полки с афишами» (кинотеатр Коди), ЧАСТЬ 2: gap, flex-wrap и своя полка (tools/cssp/build-parts.mjs, 28.11.2026).
// Тема — часть 2 урока 11: gap (промежутки), flex-wrap: wrap (перенос), поломки (centre, число без px), своя полка.
// Хук — второе «обновление» с настоящим вопросом Коди: поместятся ли шесть афиш на полку (ответ — в т2, где шесть
// карточек сжимаются). Задания: т1 НОВОЕ — gap: 0 → 16px (рамка на значении), т2 НОВОЕ — вписать flex-wrap: wrap в пустое
// правило, т3 две поломки (centre и gap без px; прежнее т4), т4 своя полка из шести жанров (прежнее т5; justify-content,
// gap и flex-wrap: wrap). Вывод Fin — новый текст с возвратом к вопросу из хука. Готовые правила над полем (given)
// в т1 объяснены в say: их «вернул младший брат» (в части 1 — «асос»-файл). Классы: javon (полка), karta (карточка).

Object.assign(P11, {
  prem: L3("Premyera", 'Премьера', 'Premiere'),
  o1: L3("Orol", 'Остров', 'Island'),
  o2: L3("Kema", 'Корабль', 'Ship'),
  o3: L3("Xazina", 'Клад', 'Treasure'),
  zallar: L3("Zallar", 'Залы', 'Halls'),
  z1: L3("1-zal", 'Зал 1', 'Hall 1'),
  z2: L3("2-zal", 'Зал 2', 'Hall 2'),
  z3: L3("3-zal", 'Зал 3', 'Hall 3'),
  z4: L3("4-zal", 'Зал 4', 'Hall 4'),
  z5: L3("5-zal", 'Зал 5', 'Hall 5'),
  z6: L3("6-zal", 'Зал 6', 'Hall 6')
});

// Четыре страницы части 2: премьера, залы (новые), мультфильмы и своя полка.
PR.tabs.splice(0, PR.tabs.length,
  { ico: 'film', c: '#FA4F28', name: P11.prem, file: 'premyera.html' },
  { ico: 'pin', c: '#0FA38E', name: P11.zallar, file: 'zallar.html' },
  { ico: 'star', c: '#7C5CFA', name: P11.multfilm, file: 'multfilm.html' },
  { ico: 'heart', c: '#E44D8A', name: P11.mine, file: 'my.html' }
);
// Хук открыт на первой вкладке части 2 — «Премьера»: три афиши в середине полки, между ними промежутки.
PR.hook = {
  page: p11Shelf(P11.prem, [P11.o1, P11.o2, P11.o3]),
  css: ['  .javon {', '    display: flex;', '    justify-content: center;', '    align-items: center;', '    gap: 16px;', '    height: 90px;', '  }',
    '  .karta { background-color: lightblue; }']
};

PR.tasks.splice(0, PR.tasks.length,
  // Т1 · НОВОЕ: заменить значение gap — промежуток между афишами (рамка на значении: 0 → 16px).
  (pk) => cpTask(1, {
    kind: 'change-value', single: true, code0: '.javon { gap: 0; }', answer: '.javon { gap: 16px; }',
    page: p11Shelf(P11.prem, [P11.o1, P11.o2, P11.o3]), given: ['.javon { display: flex; }', '.karta { background-color: lightblue; }'],
    goal: (D) => (D.cs('.javon', 'column-gap') === '16px' ? null : C.t1.no),
    sample: ['.menyu { gap: 8px; }'],
    drill: { single: true, code0: '.javon { gap: 16px; }', answer: '.javon { gap: 30px; }',
      goal: (D) => (D.cs('.javon', 'column-gap') === '30px' ? null : C.t1.drillNo) }
  }),
  // Т2 · НОВОЕ: вписать flex-wrap: wrap в пустое правило — шесть карточек сжаты, не поместившиеся уходят на новую строку.
  (pk) => cpTask(2, {
    kind: 'write-declaration', code0: '.javon {\n  \n}', answer: '.javon {\n  flex-wrap: wrap;\n}',
    page: p11Shelf(P11.zallar, [P11.z1, P11.z2, P11.z3, P11.z4, P11.z5, P11.z6]),
    given: ['.javon { display: flex; }', '.karta { width: 100px; background-color: lavender; }'],
    goal: (D) => {
      if (D.cs('.javon', 'flex-wrap') === 'wrap') return null;
      if (D.cs('.javon', 'flex-direction') !== 'row') return C.t2.col;
      return C.t2.no;
    },
    sample: ['.menyu {', '  display: flex;', '  flex-wrap: wrap;', '}'],
    drill: { code0: '.javon {\n  \n}', answer: '.javon {\n  gap: 8px;\n}',
      goal: (D) => (D.cs('.javon', 'column-gap') === '8px' ? null : C.t2.drillNo) }
  }),
  // Т3 · найти и починить две поломки урока: британское centre и gap без px (прежнее т4).
  (pk) => cpTask(3, {
    kind: 'fix', code0: '.javon {\n  justify-content: centre;\n  gap: 20;\n}', answer: '.javon {\n  justify-content: center;\n  gap: 20px;\n}',
    page: p11Shelf(P11.multfilm, [P11.m1, P11.m2, P11.m3]), given: [P11_SHELF, '.karta { background-color: plum; }'],
    goal: (D) => (D.cs('.javon', 'justify-content') === 'center' && D.cs('.javon', 'column-gap') === '20px' ? null : C.t3.no),
    sample: ['.menyu {', '  justify-content: flex-end;', '  gap: 8px;', '}'],
    drill: { single: true, code0: '.javon { align-items: middle; }', answer: '.javon { align-items: center; }',
      goal: (D) => (D.cs('.javon', 'align-items') === 'center' ? null : C.t3.drillNo) }
  }),
  // Т4 · своя полка: шесть жанров — justify-content (любое), gap и flex-wrap: wrap (прежнее т5).
  (pk, store) => cpTask(4, {
    kind: 'own-page', big: true, code0: '', answer: '.javon {\n  justify-content: center;\n  gap: 10px;\n  flex-wrap: wrap;\n}',
    page: p11Mine, given: ['.javon { display: flex; }', '.karta { width: 100px; background-color: pink; }'],
    list: [
      { t: L3("justify-content — istalgan", 'justify-content — любое', 'justify-content — any'), ok: (D) => D.cs('.javon', 'justify-content') !== 'normal' },
      { t: L3("gap — oraliq", 'gap — промежуток', 'gap — the gaps'), ok: (D) => D.cs('.javon', 'column-gap') !== 'normal' },
      { t: L3("flex-wrap: wrap", 'flex-wrap: wrap', 'flex-wrap: wrap'), ok: (D) => /^wrap/.test(D.cs('.javon', 'flex-wrap')) }
    ],
    goal: (D) => {
      if (D.cs('.javon', 'justify-content') === 'normal') return C.t4.needJ;
      if (D.cs('.javon', 'column-gap') === 'normal') return C.t4.needGap;
      if (!/^wrap/.test(D.cs('.javon', 'flex-wrap'))) return C.t4.needWrap;
      return null;
    },
    sample: ['.javon {', '  justify-content: space-between;', '  gap: 6px;', '  flex-wrap: wrap;', '}'],
    onSolved: (st) => store.set('myCss', st.code.trim())
  })
);

// ── Тексты. Звучат: say, broke, done, ok, hints, no …; печатаются: eyebrow, ask, roles, list. ──
for (const key of Object.keys(C)) delete C[key];
Object.assign(C, {
  s1: {
    eyebrow: L3("Kodining kinoteatri", 'Кинотеатр Коди', 'Kodi’s cinema'),
    say: L3("Sizdan bitta narsani so'rayman: javonga oltita afisha sig'adimi? Hozir premyera sahifasida uchtasi turibdi, oralarida joy ham bor. Bu hafta yana uchta film keladi, javon esa o'sha-o'sha kenglikda qoladi. Men aniq bilmayman: sizningcha, sig'adimi yoki siqilib ketadimi? Yangi filmlarni qo'shish uchun saytni yangilayman, «Yangilash»ni bosing-chi.",
      'Хочу спросить: поместятся ли на полку шесть афиш? Сейчас на странице премьер три, и между ними есть промежутки. На этой неделе придут ещё три фильма, а полка останется той же ширины. Я точно не знаю: как думаешь, поместятся или сожмутся? Чтобы добавить новые фильмы, я обновлю сайт, нажми «Обновить».',
      'I want to ask you something: will six posters fit on the shelf? Right now the premiere page has three, with gaps between them. This week three more films arrive, and the shelf stays the same width. I’m not sure: do you think they’ll fit or get squeezed? To add the new films I’ll update the site, so tap “Refresh”.'),
    broke: L3("Yangilanish yangi filmlarni olib kelmadi, aksincha, kodni olib ketibdi! Afishalar bir-birining tagiga tushdi, oralaridagi joy yo'qoldi, varaqlar ham so'ndi.",
      'Обновление не принесло новых фильмов, а унесло код! Афиши свалились друг под друга, промежутки пропали, вкладки погасли.',
      'The update didn’t bring new films, it took the code away! The posters fell one under another, the gaps vanished, and the tabs went dark.'),
    done: L3("Kod ketdi, lekin afishalarning o'zi joyida: HTML buzilmabdi. Oltita afisha sig'adimi yoki yo'qmi, buni sahifalarning o'zi ko'rsatadi. Oldin afishalar orasiga joy ochamiz, keyin sig'maganlarini yangi qatorga o'tkazamiz, so'ng buzilgan kodni tuzatamiz. Oxirgi sahifada esa o'z javoningizni yig'asiz.",
      'Код ушёл, а сами афиши на месте: HTML цел. Поместятся ли шесть афиш, покажут сами страницы. Сначала дадим афишам место между собой, потом перенесём не поместившиеся на новую строку, а потом починим сломанный код. На последней странице ты соберёшь свою полку.',
      'The code is gone, but the posters themselves are fine: the HTML is intact. Whether six posters fit, the pages themselves will show. First we give the posters room between them, then we move the ones that don’t fit to a new line, and then we fix broken code. On the last page you build your own shelf.'),
    ask: L3("«Yangilash» tugmasini bosing", 'Нажми «Обновить»', 'Tap “Refresh”'),
    askDone: L3("Oraliq, yangi qator va o'z javoningiz", 'Промежутки, новая строка и своя полка', 'Gaps, a new line and your own shelf')
  },
  t1: {
    eyebrow: L3("Premyera", 'Премьера', 'Premiere'),
    say: L3("Premyera sahifasidan boshlaymiz. Tepada xira turgan ikki qoidani ukam qaytarib qo'yibdi: ular javonni flex qilib, kartochkalarni bo'yab turibdi. Afishalar esa bir-biriga tegib turibdi, chunki qoidada oraliq nolga teng. Nolni o'n olti pikselga almashtiring.",
      'Начнём со страницы премьер. Два тусклых правила сверху вернул мой младший брат: они делают полку flex и красят карточки. А афиши касаются друг друга, потому что в правиле промежуток равен нулю. Замени ноль на шестнадцать пикселей.',
      'Let’s start with the premiere page. My little brother put back the two dim rules above: they make the shelf flex and color the cards. But the posters touch each other, because the gap in the rule is zero. Change zero to sixteen pixels.'),
    ask: L3("Afishalar orasiga o'n olti piksel joy qo'ying", 'Поставь между афишами промежутки в шестнадцать пикселей', 'Put sixteen-pixel gaps between the posters'),
    ok: L3("Yaxshi chiqdi! Afishalar orasida endi o'n olti piksel joy bor, hammasi bemalol turibdi.",
      'Получилось! Между афишами теперь шестнадцать пикселей, всем стало просторно.',
      'It worked! There are sixteen pixels between the posters now, and everything has room.'),
    hints: [
      L3("Afishalar nega bir-biriga tegib turibdi? Qoidadagi qiymatga qarang-chi: u nechaga teng?",
        'Почему афиши касаются друг друга? Посмотри на значение в правиле: чему оно равно?',
        'Why do the posters touch each other? Look at the value in the rule: what is it equal to?'),
      L3("Kartochkalar orasidagi joyni gap qo'yadi. Qiymatda son bilan o'lchov birligi turadi: o'n olti va px.",
        'Промежутки между карточками ставит gap. В значении стоят число и единица измерения: шестнадцать и px.',
        'gap sets the space between the cards. The value has a number and a unit: sixteen and px.'),
      L3("Kod tagida shu qoidaning boshqa nusxasi turibdi: nol o'rniga unda sakkiz piksel yozilgan. Siz ham nolni kerakli o'lcham bilan almashtiring-da, «Tekshirish»ni bosing.",
        'Под кодом стоит другая копия этого правила: вместо нуля там восемь пикселей. Замени ноль нужным размером и нажми «Проверить».',
        'Under the code there’s another copy of this rule: it has eight pixels instead of zero. Replace the zero with the size you need and tap Check.')
    ],
    no: L3("Oraliq o'n olti pikselmi? Yo'q, boshqa o'lchamda chiqdi. Kartochkalar orasidagi joyni gap qo'yadi, qiymatida esa son bilan px turishi kerak.",
      'Промежуток шестнадцать пикселей? Нет, получилось другое значение. Место между карточками ставит gap, а в значении нужны число и px.',
      'Is the gap sixteen pixels? No, it came out as a different size. gap sets the space between the cards, and the value needs a number and px.'),
    drill: L3("endi oraliqni o'ttiz pikselga kengaytiring", 'теперь расширь промежуток до тридцати пикселей', 'now widen the gap to thirty pixels'),
    drillNo: L3("Oraliq o'ttiz piksel bo'lishi kerak. Son bilan birlikni yopishtirib yozing: o'ttiz va px.",
      'Промежуток должен быть тридцать пикселей. Число и единицу пиши слитно: тридцать и px.',
      'The gap should be thirty pixels. Write the number and the unit together: thirty and px.')
  },
  t2: {
    eyebrow: L3("Zallar", 'Залы', 'Halls'),
    say: L3("Zallar sahifasida oltita kartochka turibdi, ular esa bir qatorga zo'rg'a sig'ib, siqilib qolibdi. Ana, boshida so'raganimga javob ham chiqdi! Sig'maganlari yangi qatorga o'tib olsa, siqilmasdi. Bo'sh qoidaga shu ishni qiladigan xususiyat bilan qiymatni yozing.",
      'На странице залов шесть карточек, и в один ряд они еле помещаются, сжавшись. Вот и ответ на мой вопрос из начала! Если бы не поместившиеся уходили на новую строку, карточки не сжимались бы. Впиши в пустое правило свойство и значение, которые это делают.',
      'There are six cards on the halls page, and they barely fit in one row, squeezed. There’s the answer to my question from the start! If the ones that don’t fit moved to a new line, the cards wouldn’t be squeezed. Write the property and value that do this in the empty rule.'),
    ask: L3("Sig'magan kartochkalar yangi qatorga o'tsin", 'Пусть не поместившиеся карточки переходят на новую строку', 'Let the cards that don’t fit move to a new line'),
    ok: L3("Zo'r! Kartochkalar endi siqilmaydi, chunki sig'maganlarini flex-wrap ikkinchi qatorga o'tkazib qo'ydi.",
      'Отлично! Карточки больше не сжимаются, ведь не поместившиеся flex-wrap перенёс на вторую строку.',
      'Great! The cards aren’t squeezed anymore, because flex-wrap moved the ones that didn’t fit to the second line.'),
    hints: [
      L3("Kartochkalar qatorga sig'masa, brauzer ularni nima qiladi: siqadimi yoki yangi qatorga o'tkazadimi? Ikkinchisini qaysi xususiyat qilib beradi, esingizdami?",
        'Если карточки не помещаются в ряд, что делает браузер: сжимает их или переносит на новую строку? Какое свойство умеет второе, помнишь?',
        'If the cards don’t fit in a row, what does the browser do: squeeze them or move them to a new line? Do you remember which property does the second one?'),
      L3("Yangi qatorga o'tishni flex-wrap boshqaradi. Sig'magan kartochkalar pastga tushishi uchun uning qiymati wrap bo'lishi kerak.",
        'Перенос на новую строку делает flex-wrap. Чтобы не поместившиеся карточки уходили вниз, у него должно быть значение wrap.',
        'flex-wrap controls the move to a new line. For the cards that don’t fit to go down, its value has to be wrap.'),
      L3("Bo'sh qoidaga bitta xususiyat yozasiz. Kod tagidagi namunada qatorga sig'magan menyu bandlari pastga o'tib turibdi. Shu ishni qaysi xususiyat qilayotganini toping-da, o'z qoidangizga yozing, keyin «Tekshirish»ni bosing.",
        'В пустое правило нужно одно свойство. В образце под кодом пункты меню, которые не поместились в ряд, ушли вниз. Найди, какое свойство это делает, впиши его в своё правило и нажми «Проверить».',
        'The empty rule needs one property. In the example under the code the menu items that didn’t fit in the row went down. Find which property does that, write it in your rule and tap Check.')
    ],
    no: L3("Hozircha yangi qator ochilmayapti. Buning uchun flex-wrap kerak, qiymati esa wrap.",
      'Новая строка пока не открывается. Для этого нужен flex-wrap со значением wrap.',
      'No new line is opening yet. That needs flex-wrap with the value wrap.'),
    col: L3("Kartochkalar ustun bo'lib tizildi, bizga esa qator kerak. Qator qolsin, sig'maganlari esa pastga o'tsin.",
      'Карточки встали столбиком, а нам нужен ряд. Пусть ряд остаётся, а не поместившиеся уходят вниз.',
      'The cards formed a column, and we need a row. Keep the row, and let the ones that don’t fit go down.'),
    drill: L3("endi kartochkalar orasiga sakkiz piksel joy qo'ying", 'теперь поставь между карточками восемь пикселей', 'now put eight pixels between the cards'),
    drillNo: L3("Premyera sahifasida oraliqni nima qo'ygan edi, esingizdami? Bu yerda ham o'sha xususiyat kerak: qiymatda son bilan px turadi, son esa sakkiz.",
      'Помнишь, что ставило промежутки на странице премьер? Здесь нужно то же свойство: в значении число и px, а число — восемь.',
      'Remember what set the gaps on the premiere page? You need the same property here: the value has a number and px, and the number is eight.')
  },
  t3: {
    eyebrow: L3("Multfilmlar", 'Мультфильмы', 'Cartoons'),
    say: L3("Multfilmlar bo'limi bolalarga juda yoqadi, shuning uchun uni tezroq tuzataylik. Bu kodni men seans boshlanishiga bir daqiqa qolganda yozgandim. Kartochkalar o'rtada turib, orasida yigirma piksel joy bo'lishi kerak edi, ular esa chapda bir-biriga yopishib qolgan. Demak, kodda ikki joy buzilgan: topib tuzating.",
      'Раздел мультфильмов очень нравится детям, так что давай побыстрее его починим. Этот код я писал за минуту до начала сеанса. Карточки должны были стоять посередине, с промежутками в двадцать пикселей, а они слиплись слева. Значит, в коде две поломки: найди и почини их.',
      'Kids really like the cartoons section, so let’s fix it quickly. I wrote this code a minute before a show started. The cards were supposed to stand in the middle with twenty-pixel gaps, but they’re stuck together on the left. So the code has two broken spots: find and fix them.'),
    ask: L3("Ikkita buzilgan joyni toping va tuzating", 'Найди и почини две поломки', 'Find and fix the two broken spots'),
    ok: L3("Tuzaldi! Centre ham, yigirma ham joyiga tushdi: multfilmlar o'rtaga o'tib, oralari ochildi.",
      'Починилось! И centre, и двадцать встали на место: мультфильмы в середине, и между ними промежутки.',
      'Fixed! Both centre and the twenty are in place: the cartoons are in the middle with gaps between them.'),
    hints: [
      L3("So'zlarni harfma-harf o'qib chiqing, yigirmaning yoniga ham qarang: u yerda nimadir yetishmayapti-ku?",
        'Прочитай слова по буквам и посмотри на двадцать: там ведь чего-то не хватает?',
        'Read the words letter by letter and look at the twenty: something is missing there, isn’t it?'),
      L3("centre so'zi britancha yozilgan, CSS esa faqat amerikacha center so'zini taniydi. Yigirma sonining yonida esa o'lchov birligi yo'q.",
        'centre написано по-британски, а CSS знает только американское center. А рядом с двадцатью нет единицы измерения.',
        'centre is the British spelling, but CSS only knows the American center. And there’s no unit next to the twenty.'),
      L3("Namunadagi qoidani so'zma-so'z o'qib chiqing: gap yonidagi son birligi bilan turibdi, justify-content qiymati ham to'g'ri yozilgan. Sizdagi qaysi ikki joy undan farq qiladi? Tuzatib, «Tekshirish»ni bosing.",
        'Прочитай правило в образце по словам: число у gap стоит со своей единицей, и значение justify-content написано верно. Какие два места у тебя от него отличаются? Исправь и нажми «Проверить».',
        'Read the rule in the example word by word: the number next to gap has its unit, and the justify-content value is spelled correctly. Which two places in your code differ from it? Fix them and tap Check.')
    ],
    no: L3("Brauzer ikkala qatorni ham tushundi, lekin javon kutilgandek emas. Kartochkalar o'rtada turib, oralari yigirma piksel bo'lishi kerak.",
      'Браузер понял обе строки, но полка не такая, как нужно. Карточки должны стоять в середине, с промежутками в двадцать пикселей.',
      'The browser understood both lines, but the shelf isn’t right. The cards should stand in the middle with twenty-pixel gaps.'),
    drill: L3("yana bitta qoidani tuzating: kartochkalar balandlik bo'yicha o'rtada tursin", 'почини ещё одно правило: карточки посередине по высоте', 'fix one more rule: the cards in the middle by height'),
    drillNo: L3("CSS middle degan so'zni bilmaydi. Oldingi qoidangizda o'rtani bildiradigan to'g'ri so'z turgan edi: shuni yozing.",
      'CSS не знает слова middle. В твоём прошлом правиле стояло верное слово для середины: впиши его.',
      'CSS doesn’t know the word middle. Your previous rule had the right word for the middle: write that one.')
  },
  t4: {
    eyebrow: L3("Mening filmlarim", 'Мои фильмы', 'My films'),
    say: L3("Oxirgi sahifa sizniki: sevimli janrlaringiz javoni. Oltita kartochka bir qatorga sig'may, siqilib turibdi. Javonni o'zingiz tekislang: kartochkalarni joylang, oraliq qo'ying, sig'maganlarini esa yangi qatorga o'tkazing. Oyna tagida uchta shart bor, qoidangiz ishlay boshlasa, ularning oldida belgi paydo bo'ladi.",
      'Последняя страница твоя: полка любимых жанров. Шесть карточек не помещаются в один ряд и сжались. Выровняй полку сам: расставь карточки, дай им промежутки, а не поместившиеся перенеси на новую строку. Под окном три условия: когда правило заработает, рядом с ними появятся отметки.',
      'The last page is yours: a shelf of your favorite genres. Six cards don’t fit in one row and got squeezed. Align the shelf yourself: place the cards, add gaps, and move the ones that don’t fit to a new line. Under the window there are three conditions: when your rule starts working, check marks appear next to them.'),
    ask: L3("Javoningizni tekislang: uchta shart", 'Выровняй свою полку: три условия', 'Align your shelf: three conditions'),
    ok: L3("Ura! Javoningiz tayyor, janrlar o'z joyini topdi!", 'Ура! Твоя полка готова, жанры нашли свои места!', 'Hooray! Your shelf is ready, the genres found their places!'),
    hints: [
      L3("Bitta qoida yetadi, u javon klassiga yoziladi. Ichiga uchta xususiyat kerak, ularni shartlar ro'yxatidan topasiz.",
        'Хватит одного правила для класса javon. Внутри нужны три свойства, их видно в списке условий.',
        'One rule for the javon class is enough. Three properties go inside, and you can see them in the list of conditions.'),
      L3("justify-content kartochkalarni qator bo'ylab joylaydi, qiymatini o'zingiz tanlaysiz. gap oraliq qo'yadi, uning yonida son bilan px turadi. flex-wrap esa sig'maganlarini pastga o'tkazadi, qiymati wrap.",
        'justify-content расставляет карточки вдоль ряда, значение выбираешь сам. gap ставит промежутки, рядом с ним число и px. А flex-wrap переносит не поместившиеся вниз, его значение — wrap.',
        'justify-content places the cards along the row, and you pick the value. gap sets the gaps, with a number and px next to it. And flex-wrap moves the ones that don’t fit down, its value is wrap.'),
      L3("Qisqasi: bitta qoida, ichida uchta qator. Kod tagida bir variantini ko'rsatdim, qiymatlari boshqa. Siz o'zingizga yoqqanini tanlang. Tanlab bo'lgach, «Tekshirish»ni bosing.",
        'Коротко: одно правило, внутри три строки. Под кодом я показал один вариант, значения там другие. Выбери свои, а когда будет готово, нажми «Проверить».',
        'In short: one rule, three lines inside. Under the code I showed one version with other values. Pick your own, and when you’re done, tap Check.')
    ],
    needJ: L3("Qarang-chi, janrlar qatorning boshida turibdi. Ularni justify-content joylaydi: masalan, qiymatiga center bering.",
      'Смотри: жанры стоят в начале ряда. Их расставляет justify-content: например, дай ему значение center.',
      'Look: the genres stand at the start of the row. justify-content places them: for example, give it the value center.'),
    needGap: L3("Kartochkalar bir-biriga tegib turibdi. Oraliqni gap qo'yadi: son bilan px yozing.",
      'Карточки касаются друг друга. Промежутки ставит gap: напиши число и px.',
      'The cards touch each other. gap sets the gaps: write a number and px.'),
    needWrap: L3("Oltita kartochka bir qatorga siqilib turibdi. Sig'maganlari pastga o'tishi uchun flex-wrap kerak, qiymati wrap.",
      'Шесть карточек сжаты в один ряд. Чтобы не поместившиеся уходили вниз, нужен flex-wrap со значением wrap.',
      'Six cards are squeezed in one row. For the ones that don’t fit to go down you need flex-wrap with the value wrap.')
  },
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Esingizdami, boshida oltita afisha sig'adimi deb so'ragan edim? Endi bilamiz: sig'maganlari yangi qatorga o'tsa, sig'ar ekan. Sizning javoningiz ham aynan shunday turibdi!", 'Помнишь, в начале я спрашивал, поместятся ли шесть афиш? Теперь мы знаем: поместятся, если не поместившиеся уходят на новую строку. Твоя полка стоит именно так!', 'Remember, at the start I asked whether six posters would fit? Now we know: they fit if the ones that don’t fit move to a new line. Your shelf stands exactly like that!') },
      { k: 'a', text: L3("Afishalar orasidagi joyni gap qo'yadi: qiymatida son bilan px turishi kerak.", 'Место между афишами ставит gap: в значении нужны число и px.', 'gap sets the space between the posters: the value needs a number and px.') },
      { k: 'b', text: L3("Siqilib qolgan zallar kartochkalariga flex-wrap joy ochdi: sig'maganlari ikkinchi qatorga o'tdi.", 'Сжатым карточкам залов flex-wrap дал место: не поместившиеся ушли на вторую строку.', 'flex-wrap made room for the squeezed hall cards: the ones that didn’t fit moved to the second line.') },
      { k: 'c', text: L3("Multfilmlar sahifasida buzilgan kodni ham topdingiz: britancha centre va birligi yo'q yigirma.", 'На странице мультфильмов нашлась и сломанная запись: британское centre и двадцать без единицы.', 'On the cartoons page the broken code turned up too: the British centre and twenty without a unit.') },
      { k: 'd', text: L3("Oxirida o'z javoningizni yig'dingiz: justify-content, gap va flex-wrap bitta qoidada birga ishladi.", 'В конце собралась твоя полка: justify-content, gap и flex-wrap работают вместе в одном правиле.', 'In the end your own shelf came together: justify-content, gap and flex-wrap work together in one rule.') },
      { k: null, text: L3("Keyingi darsda pozitsiyalashni o'rganamiz: masalan, yosh belgisini afisha burchagiga yopishtirib qo'yamiz. Ko'rishguncha!", 'На следующем уроке — позиционирование: например, приклеим значок возраста к углу афиши. До встречи!', 'Next lesson is positioning: for example, we’ll stick an age badge to a poster’s corner. See you!') }
    ],
    roles: {
      a: L3("gap — oraliq", 'gap — промежуток', 'gap — the space between'),
      b: L3("flex-wrap: wrap — yangi qator", 'flex-wrap: wrap — новая строка', 'flex-wrap: wrap — a new line'),
      c: L3("tuzatish: centre va birlik", 'починка: centre и единица', 'fixing: centre and a unit'),
      d: L3("o'z javonim", 'своя полка', 'your own shelf')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
});
