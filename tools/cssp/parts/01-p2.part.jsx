// Практика 1 «Кафе Коди», ЧАСТЬ 2: селектор и поломки (tools/cssp/build-parts.mjs, 28.11.2026).
// Тема — часть 2 урока 1: что красит правило (селектор), поломки, правило целиком, своя страница. Хук — второе
// «обновление» (сайт снова теряет стили, на этот раз на страницах части 2). Задания: т1 фон всей страницы (body),
// прежнее; т2 НОВОЕ — селектор h1 → p (Коди красил абзацы, а покрасился заголовок); т3 две поломки («=» вместо «:»,
// нет «;»), прежнее; т4 своя страница, прежнее. Вывод Fin — прежний, с четырьмя вкладками.

Object.assign(P1, {
  promoH: L3("Aksiyalar", 'Акции', 'Deals'),
  promo1: L3("Ertalab choy bepul", 'По утрам чай бесплатно', 'Free tea in the mornings'),
  promo2: L3("Chorshanba kuni palov — 20 000 so'm", 'По средам плов — 20 000 сумов', 'Plov on Wednesdays — 20,000 sum')
});

// Четыре страницы части 2: десерты, акции, контакты и своя.
PR.tabs.splice(0, PR.tabs.length,
  { ico: 'heart', c: '#E44D8A', name: P1.sweets, file: 'sweets.html' },
  { ico: 'cart', c: '#F59E0B', name: P1.promoH, file: 'promo.html' },
  { ico: 'mail', c: '#7C5CFA', name: P1.contacts, file: 'contacts.html' },
  { ico: 'star', c: '#0FA38E', name: P1.mine, file: 'my.html' }
);
// Хук открыт на первой вкладке части 2 — «Десерты»: страница и вкладка совпадают.
PR.hook = {
  page: p1Page(P1.sweets, P1.cake, P1.ice),
  css: ['  body { background-color: lavender; }', '  h1 { color: purple; }', '  p { color: teal; }']
};

PR.tasks.splice(0, PR.tasks.length,
  // Т1 · правило целиком: фон всей страницы розовый (селектор body — из урока).
  (pk) => cpTask(1, {
    kind: 'write-rule', code0: '', answer: 'body {\n  background-color: pink;\n}',
    page: p1Page(P1.sweets, P1.cake, P1.ice),
    goal: (D) => (D.same(D.cs('body', 'background-color'), 'pink') ? null : C.t1.no),
    sample: ['body {', '  background-color: lightblue;', '}'],
    drill: { code0: '', answer: 'p { color: brown; }', goal: (D) => (D.same(D.cs('p', 'color'), 'brown') ? null : C.t1.drillNo) }
  }),
  // Т2 · НОВОЕ: селектор написан не тот — зелёным стал заголовок, а нужны абзацы. Заменить h1 на p.
  (pk) => cpTask(2, {
    kind: 'change-selector', single: true, code0: 'h1 { color: green; }', answer: 'p { color: green; }',
    page: p1Page(P1.promoH, P1.promo1, P1.promo2),
    goal: (D) => (D.same(D.cs('p', 'color'), 'green') && !D.same(D.cs('h1', 'color'), 'green') ? null : C.t2.no),
    sample: ['p { color: blue; }'],
    drill: { single: true, code0: 'p { color: red; }', answer: 'h1 { color: red; }',
      goal: (D) => (D.same(D.cs('h1', 'color'), 'red') && !D.same(D.cs('p', 'color'), 'red') ? null : C.t2.drillNo) }
  }),
  // Т3 · найти и починить две поломки урока: «=» вместо «:» и нет «;» между свойствами.
  (pk) => cpTask(3, {
    kind: 'fix', code0: 'h1 { color = purple; }\np { color: gray background-color: lightyellow; }',
    answer: 'h1 { color: purple; }\np { color: gray; background-color: lightyellow; }',
    page: p1Page(P1.contacts, P1.addr, P1.hours),
    goal: (D) => (D.same(D.cs('h1', 'color'), 'purple') && D.same(D.cs('p', 'color'), 'gray') && D.same(D.cs('p', 'background-color'), 'lightyellow') ? null : C.t3.no),
    sample: ['p { color: blue; background-color: white; }'],
    drill: { single: true, code0: 'h1 { color navy; }', answer: 'h1 { color: navy; }', goal: (D) => (D.same(D.cs('h1', 'color'), 'navy') ? null : C.t3.drillNo) }
  }),
  // Т4 · своя страница: три правила — цвет h1, цвет p, фон body; заголовок не сливается с фоном.
  (pk, store) => cpTask(4, {
    kind: 'own-page', big: true, code0: '', answer: 'h1 { color: teal; }\np { color: navy; }\nbody { background-color: lavender; }',
    page: p1Page(P1.mine, P1.mine1, P1.mine2),
    list: [
      { t: L3("h1 — rang", 'h1 — цвет', 'h1 — color'), ok: (D) => !!D.val('h1', 'color') },
      { t: L3("p — rang", 'p — цвет', 'p — color'), ok: (D) => !!D.val('p', 'color') },
      { t: L3("body — fon", 'body — фон', 'body — background'), ok: (D) => !!D.val('body', 'background-color') }
    ],
    goal: (D) => {
      if (!D.val('h1', 'color')) return C.t4.needH1;
      if (!D.val('p', 'color')) return C.t4.needP;
      if (!D.val('body', 'background-color')) return C.t4.needBody;
      if (D.same(D.cs('h1', 'color'), D.cs('body', 'background-color'))) return C.t4.same;
      return null;
    },
    sample: ['h1 { color: crimson; }', 'p { color: darkgreen; }', 'body { background-color: lightcyan; }'],
    onSolved: (st) => store.set('myCss', st.code.trim())
  })
);

// ── Тексты. Звучат: say, broke, done, ok, hints, no …; печатаются: eyebrow, ask, roles, list. ──
const FIN_PREV = C.fin;
const T5_PREV = C.t5;
const T3_PREV = C.t3;
const T4_PREV = C.t4;
for (const key of Object.keys(C)) delete C[key];
Object.assign(C, {
  s1: {
    eyebrow: L3("Kodining kafesi", 'Кафе Коди', 'Kodi’s café'),
    say: L3("Yana salom! Kafening qolgan sahifalari ham tayyor: shirinliklar, aksiyalar va aloqa. Qarang-chi, qanday chiroyli ranglar! Yangilanishga bu safar puxta tayyorlandim, shuning uchun hech narsa buzilmaydi. Sizningcha, shundaymi? Qani, «Yangilash»ni bosib ko'ramiz!",
      'Снова привет! Остальные страницы кафе тоже готовы: десерты, акции и контакты. Смотри, какие красивые цвета! В этот раз я к обновлению подготовился как следует, так что ничего не сломается. Как думаешь, так и будет? Давай нажмём «Обновить».',
      'Hi again! The rest of the café pages are ready too: desserts, deals and contacts. Look at those lovely colors! This time I prepared for the update properly, so nothing will break. Do you think so? Let’s tap “Refresh”.'),
    broke: L3("Qarang, yana xuddi o'sha! CSS ham, ranglar ham yo'q bo'lib qoldi, varaqlar xira tortdi. Demak, «hech narsa buzilmaydi» deganim quruq gap ekan.",
      'Смотри, опять то же самое! CSS пропал, страница чёрно-белая, вкладки потухли. Выходит, зря я говорил «ничего не сломается».',
      'Look, the same thing again! The CSS is gone, the page is black and white and the tabs went dark. So much for “nothing will break”.'),
    done: L3("Xayriyat, HTML joyida turibdi, faqat bezagi yo'q. Qoidalarni o'zingiz yozasiz: oldin butun sahifaning fonini bo'yaymiz, keyin selektorni tanlaymiz, oxirida buzilgan qoidalarni tuzatamiz. Eng oxirgi sahifa esa butunlay sizniki. Qani, ketdik!",
      'HTML и в этот раз на месте, нет только оформления. Задания будут сложнее: сначала фон всей страницы, потом выбор селектора, в конце починка сломанных правил. А самая последняя страница будет твоей. Начинаем!',
      'The HTML is fine this time too, only the styling is gone. The tasks get harder: first the background of the whole page, then picking a selector, and finally fixing broken rules. And the very last page will be yours. Let’s begin!'),
    ask: L3("«Yangilash» tugmasini bosing", 'Нажми «Обновить»', 'Tap “Refresh”'),
    askDone: L3("Fon, selektor, tuzatish va o'z sahifangiz", 'Фон, селектор, починка и своя страница', 'Background, selector, fixing and your own page')
  },
  t1: {
    eyebrow: L3("Shirinliklar", 'Десерты', 'Desserts'),
    say: L3("Shirinliklardan boshlaymiz! Bu yerda hali CSS yo'q, shuning uchun tort bilan muzqaymoq oppoq fonda zerikib o'tiribdi. Sahifaning foni pushti bo'lsin: qoidani boshidan oxirigacha o'zingiz yozing. Esingizdami, butun sahifani body selektori tanlaydi.",
      'Начнём с десертов! Здесь пока нет CSS, поэтому торт с мороженым скучают на белом фоне. Пусть фон страницы станет розовым: напиши правило целиком. Помнишь, вся страница выбирается селектором body.',
      'Let’s start with desserts! There’s no CSS here yet, so the cake and ice cream are bored on a white background. Let’s make the page background pink: write the whole rule yourself. Remember, the whole page is picked with the body selector.'),
    ask: L3("Butun sahifa fonini pushti qiling", 'Сделай фон всей страницы розовым', 'Make the whole page background pink'),
    ok: L3("Mana, qanday shirin chiqdi! Butun sahifa pushti rangga kirdi.", 'Ого, как вкусно! Страница стала розовой.', 'Wow, how sweet! The page turned pink.'),
    hints: T3_PREV.hints,
    no: L3("Hechqisi yo'q, sahifa hali oppoq. Fonni background-color o'zgartiradi, pushti rangni brauzer pink deb taniydi.", T3_PREV.no.ru, T3_PREV.no.en),
    drill: T3_PREV.drill,
    drillNo: L3("Jigarrang hali abzaslarga yetib bormadi. Ularni p selektori tanlaydi, brown esa jigarrang degani.", T3_PREV.drillNo.ru, T3_PREV.drillNo.en)
  },
  t2: {
    eyebrow: L3("Aksiyalar", 'Акции', 'Deals'),
    say: L3("Shirinliklar tayyor! Endi aksiyalar sahifasiga o'tamiz. Bu sahifa uchun men qoralama qoida yozib qo'ygandim: aksiya matnini yashil qilmoqchi edim-u, sarlavha yashil bo'lib qolibdi! Selektorni adashtirib yozibman: u sarlavhani tanlayapti, abzaslarni emas. Qani, to'g'rilab bering.",
      'Десерты готовы! Теперь страница акций. Для неё у меня был черновик правила: хотел покрасить текст акций в зелёный, а позеленел заголовок! Я перепутал селектор: он выбирает заголовок, а не абзацы. Давай поправим.',
      'The desserts are done! Now the deals page. I had a draft rule for it: I wanted the deal text to be green, but the heading turned green! I mixed up the selector: it picks the heading, not the paragraphs. Let’s fix it.'),
    ask: L3("Abzaslar yashil bo'lsin: selektorni almashtiring", 'Пусть абзацы станут зелёными: поменяй селектор', 'Make the paragraphs green: change the selector'),
    ok: L3("Ajoyib! Endi yashil rang abzaslarga tushdi, sarlavha esa o'z holicha qoldi.", 'Отлично! Теперь зелёный достался абзацам, а заголовок остался как был.', 'Great! Now the green went to the paragraphs, and the heading stayed as it was.'),
    hints: [
      L3("Rang bor, faqat boshqa joyga tushyapti. Qoidaning boshida qaysi so'z turibdi, u kimni tanlayapti?", 'Цвет есть, но достался не тому. Какое слово стоит в начале правила и кого оно выбирает?', 'The color is there, but it goes to the wrong thing. Which word starts the rule, and what does it pick?'),
      L3("Qoidaning boshidagi so'z selektor: u kimni bo'yashni aytadi. Hozir u sarlavhani tanlayapti, abzaslarni esa p tanlaydi.", 'Слово в начале правила — селектор: он говорит, кого красить. Сейчас он выбирает заголовок, а абзацы выбирает p.', 'The word at the start of the rule is the selector: it says what to color. Right now it picks the heading, and p picks the paragraphs.'),
      L3("Namunada p selektori abzaslarni ko'k qilyapti. Siz ham h1 o'rniga p yozing, rang esa yashil qolsin.", 'В образце селектор p красит абзацы в синий. Напиши p вместо h1, а цвет оставь зелёным.', 'In the example the p selector makes the paragraphs blue. Write p instead of h1 and keep the color green.')
    ],
    no: L3("Qarang: yashil rang hali sarlavhada turibdi. Abzaslarni p tanlaydi, shuning uchun qoida p bilan boshlansin.", 'Зелёный пока у заголовка. Абзацы выбирает p, поэтому правило должно начинаться с p.', 'The green is still on the heading. p picks the paragraphs, so the rule should start with p.'),
    drill: L3("endi aksincha: sarlavha qizil bo'lsin", 'теперь наоборот: пусть красным станет заголовок', 'now the other way round: make the heading red'),
    drillNo: L3("Sarlavha hali qizarmadi. Uni h1 tanlaydi, qizil rangni brauzer red so'zi bilan taniydi.", 'Заголовок пока не красный. Его выбирает h1, а красный — это red.', 'The heading isn’t red yet. h1 picks it, and red is red.')
  },
  t3: Object.assign({}, T4_PREV, {
    say: L3("Aksiyalar ham joyiga tushdi! Endi aloqa sahifasi qoldi: mehmonlar kafeni aynan shu yerdan qidirib topadi. Bu kodni men tushlik payti shoshib yozgandim, endi ikki joyi buzilib qolibdi. Brauzer esa juda injiq: buzilgan qoidani tushunmaydi va o'tkazib yuboradi, shuning uchun sahifada birorta rang yo'q. Ikkala joyni topib, tuzata olasizmi?",
      'Акции на месте! Остались контакты. Этот код я писал в спешке, и в нём две поломки. Браузер сломанные записи выбрасывает, поэтому цветов нет. Найди и почини обе поломки.',
      'The deals are done! Contacts are next. I wrote this code in a hurry, and it has two broken spots. The browser throws broken entries away, so there are no colors. Find and fix both.')
  }),
  t4: Object.assign({}, T5_PREV, {
    needP: L3("Endi abzaslarga navbat keldi: p uchun ham color yozing.", T5_PREV.needP.ru, T5_PREV.needP.en),
    needBody: L3("Fon uchun qoida yo'q-ku: body uchun background-color yozing.", T5_PREV.needBody.ru, T5_PREV.needBody.en),
    say: L3("Uchta sahifa rangga kirdi! Oxirgi sahifa sizni kutyapti. Qanaqa kafe ochgingiz keladi: shirinlik do'konimi yoki pitsa joyimi? O'ylab toping-da, sahifasini bo'yab chiqing: sarlavha, abzaslar va butun sahifaning foni uchun rang tanlang. Faqat brauzer taniydigan rang nomlarini yozing. Tayyor bo'lganini oyna ostidagi ro'yxatdan ko'rib turasiz.",
      'Три страницы снова в цвете! Последняя страница ждёт тебя. Какое кафе тебе хочется открыть: кондитерскую или пиццерию? Придумай и раскрась его страницу: выбери цвет заголовка, абзацев и фона всей страницы. Пиши только названия цветов, которые знает браузер. Под окном видно, что уже готово.',
      'Three pages are colorful again! The last page is waiting for you. What kind of café would you like to open: a sweet shop or a pizza place? Think it up and color its page: pick colors for the heading, the paragraphs and the whole page background. Use only color names the browser knows. Under the window you can see what’s done.')
  }),
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Mana, saytning hamma sahifasi yana ranglarga to'ldi! Endi «Yangilash»dan ham qo'rqmaymiz: bularning hammasini o'zingiz yozgan CSS qaytardi.", 'Все страницы сайта снова в цвете! Теперь и «Обновить» не страшно: всё это вернул CSS, написанный твоими руками.', 'All the site’s pages are colorful again! Now even “Refresh” is no scare: the CSS you wrote yourself brought it all back.') },
      { k: 'a', text: L3("Endi siz qoidani boshidan oxirigacha o'zingiz yoza olasiz. Oldin selektor yozasiz, keyin jingalak qavslarni ochasiz. Ularning ichiga xususiyat, ikki nuqta va qiymat yozasiz, oxirida esa nuqtali vergul qo'yasiz.", 'Теперь ты сам пишешь правило целиком: сначала селектор, потом фигурные скобки, а в них свойство, двоеточие, значение и в конце точка с запятой.', 'Now you write a whole rule yourself: first a selector, then curly braces, and inside them a property, a colon, a value and, at the end, a semicolon.') },
      { k: 'b', text: L3("Nimani bezashni ham o'zingiz tanlaysiz: h1, p yoki butun sahifa uchun body. Selektorni adashtirsangiz, rang xuddi aksiyalar sahifasidagidek boshqa joyga tushib qoladi.", 'Ты сам выбираешь, что оформить: h1, p или всю страницу body. Если перепутать селектор, цвет достанется не тому, как на странице акций.', 'You choose what to style: h1, p or the whole page, body. Mix up the selector and the color goes to the wrong thing, like on the deals page.') },
      { k: 'c', text: L3("Esingizdami? Matnning rangini color o'zgartiradi, fonning rangini esa background-color.", 'Помнишь? Цвет текста меняет color, а цвет фона — background-color.', 'Remember? color changes the text color, and background-color changes the background.') },
      { k: 'd', text: L3("Kod ishlamay qolsa ham, sababini topa olasiz: ikki nuqta o'rnida tenglik belgisi turibdimi, nuqtali vergul tushib qolganmi yoki selektor boshqa tegni tanlayaptimi?", 'И даже если код не работает, найдёшь причину: «равно» вместо двоеточия, пропавшая точка с запятой или селектор выбирает не тот тег.', 'And even if the code doesn’t work, you’ll find the reason: an equals sign instead of a colon, a missing semicolon, or a selector that picks the wrong tag.') },
      FIN_PREV.say[FIN_PREV.say.length - 1]
    ],
    roles: Object.assign({}, FIN_PREV.roles, {
      d: L3("tuzatish: «:», «;» va selektor", 'починка: «:», «;» и селектор', 'fixing: “:”, “;” and the selector')
    }),
    ask: FIN_PREV.ask
  }
});
