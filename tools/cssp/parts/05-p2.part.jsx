// Практика 5 «Книжный клуб Коди», ЧАСТЬ 2: жирность, черта и выравнивание (tools/cssp/build-parts.mjs, 28.11.2026).
// Тема — часть 2 урока 5 (tools/qism/conf-css/05.mjs): font-weight, text-decoration, text-align, поломки, своя страница.
// Хук — второе «обновление» с новым поворотом: у Коди есть копия стилей, но она сохранена уже после сбоя и пуста.
// Задания: т1 стих по центру (text-align в готовом правиле body; прежнее т2); т2 НОВОЕ — Коди написал правила, но со
// значениями «по умолчанию» (normal и underline): заменить их на bold и none, и цены станут жирными, а ссылка — без
// черты; т3 две поломки (число без px и centre вместо center), прежнее т4; т4 своя страница книги, прежнее т5.
// Вывод Fin — прежняя форма, новые тексты (возврат к хуку — пустая копия).

Object.assign(P5, {
  sale: L3("Bozor", 'Базар', 'Sale'),
  saleH: L3("Kitob bozori", 'Книжный базар', 'Book sale'),
  sale1: L3("Eski kitoblar: 5 000 so'm", 'Старые книги: 5 000 сумов', 'Used books: 5,000 sum'),
  sale2: L3("Yangi kitoblar: 20 000 so'm", 'Новые книги: 20 000 сумов', 'New books: 20,000 sum'),
  buy: L3("Sotib olish", 'Купить', 'Buy')
});
const p5Sale = (pk) => '<h1>' + pk(P5.saleH) + '</h1><p>' + pk(P5.sale1) + '</p><p>' + pk(P5.sale2) + '</p><p><a href="#">' + pk(P5.buy) + '</a></p>';

// Четыре страницы части 2: стихи, базар, встреча и своя.
PR.tabs.splice(0, PR.tabs.length,
  { ico: 'leaf', c: '#FA4F28', name: P5.poems, file: 'poems.html' },
  { ico: 'cart', c: '#0FA38E', name: P5.sale, file: 'sale.html' },
  { ico: 'pin', c: '#F59E0B', name: P5.meet, file: 'meetup.html' },
  { ico: 'heart', c: '#E44D8A', name: P5.mine, file: 'my.html' }
);
// Хук открыт на первой вкладке части 2 — «Стихи»: страница и вкладка совпадают; стих стоит по центру, подпись справа.
PR.hook = {
  page: p5Poem,
  css: ['  body { font-family: sans-serif; text-align: center; }', '  h1 { font-size: 40px; }', '  .author { text-align: right; }']
};

PR.tasks.splice(0, PR.tasks.length,
  // Т1 · вписать свойство и значение в готовое правило body: весь стих по центру (прежнее т2).
  (pk) => cpTask(1, {
    kind: 'write-declaration', given: ['h1 { color: purple; }'], code0: 'body {\n  \n}', answer: 'body {\n  text-align: center;\n}',
    page: p5Poem,
    goal: (D) => {
      const h = D.cs('h1', 'text-align') === 'center', p = D.cs('p', 'text-align') === 'center';
      if (h && p) return null;
      return h || p ? C.t1.half : C.t1.no;
    },
    sample: ['h1 {', '  text-align: right;', '}'],
    drill: { code0: '.author {\n  \n}', answer: '.author {\n  text-align: right;\n}',
      goal: (D) => (D.cs('.author', 'text-align') === 'right' ? null : C.t1.drillNo) }
  }),
  // Т2 · НОВОЕ: правила уже написаны, но значения — обычные (normal, underline), вид страницы не меняется.
  // Заменить их на bold и none: цены жирные, у ссылки нет черты (два места — рамки в строке нет).
  (pk) => cpTask(2, {
    kind: 'change-value', code0: 'p { font-weight: normal; }\na { text-decoration: underline; }',
    answer: 'p { font-weight: bold; }\na { text-decoration: none; }',
    page: p5Sale,
    goal: (D) => {
      const b = Number(D.cs('p', 'font-weight')) >= 600, l = D.cs('a', 'text-decoration-line') === 'none';
      if (b && l) return null;
      return b ? C.t2.needLine : l ? C.t2.needBold : C.t2.no;
    },
    sample: ['h1 { font-weight: normal; }', 'a { text-decoration: line-through; }'],
    drill: { code0: '', answer: 'h1 { font-weight: normal; }',
      goal: (D) => (Number(D.cs('h1', 'font-weight')) <= 400 ? null : C.t2.drillNo) }
  }),
  // Т3 · найти и починить две поломки: число без px и centre вместо center (прежнее т4).
  (pk) => cpTask(3, {
    kind: 'fix', given: ['body { background-color: lavender; }'], code0: 'h1 { font-size: 40; }\np { text-align: centre; }',
    answer: 'h1 { font-size: 40px; }\np { text-align: center; }',
    page: p5Page(P5.meetH, P5.when, P5.where),
    goal: (D) => (p5Is(D, 'h1', 'font-size', 40) && D.cs('p', 'text-align') === 'center' ? null : C.t3.no),
    sample: ['h1 { font-size: 24px; }', 'p { text-align: right; }'],
    drill: { single: true, code0: 'p { font-weight: bolt; }', answer: 'p { font-weight: bold; }',
      goal: (D) => (Number(D.cs('p', 'font-weight')) >= 600 ? null : C.t3.drillNo) }
  }),
  // Т4 · своя страница: размер заголовка, шрифт, выравнивание; заголовок крупнее текста (прежнее т5).
  (pk, store) => cpTask(4, {
    kind: 'own-page', big: true, code0: '', answer: 'h1 { font-size: 40px; text-align: center; }\nbody { font-family: sans-serif; }',
    page: p5Page(P5.mine, P5.mine1, P5.mine2),
    list: [
      { t: L3("h1 font-size", 'h1 font-size', 'h1 font-size'), ok: (D) => p5Has(D, 'h1', 'font-size') },
      { t: L3("font-family", 'font-family', 'font-family'), ok: (D) => p5Any(D, 'font-family') },
      { t: L3("text-align", 'text-align', 'text-align'), ok: (D) => p5Any(D, 'text-align') }
    ],
    goal: (D) => {
      if (!p5Has(D, 'h1', 'font-size')) return C.t4.needSize;
      if (!p5Any(D, 'font-family')) return C.t4.needFont;
      if (!p5Any(D, 'text-align')) return C.t4.needAlign;
      if (parseFloat(D.cs('h1', 'font-size')) <= parseFloat(D.cs('p', 'font-size'))) return C.t4.small;
      return null;
    },
    sample: ['h1 { font-size: 30px; text-align: right; }', 'p { font-family: monospace; }'],
    onSolved: (st) => store.set('myCss', st.code.trim())
  })
);

// ── Тексты. Звучат: say, broke, done, ok, hints, no …; печатаются: eyebrow, ask, roles, list. ──
const T2_PREV = C.t2;
const T4_PREV = C.t4;
const T5_PREV = C.t5;
const FIN_PREV = C.fin;
for (const key of Object.keys(C)) delete C[key];
Object.assign(C, {
  s1: {
    eyebrow: L3("Kitob klubi", 'Книжный клуб', 'Book club'),
    say: L3("Birinchi to'rtta sahifa tuzaldi, endi qolganlarining navbati. Bu safar men oldindan ehtiyot bo'ldim: kechasi stillarning zaxira nusxasini saqlab qo'ydim. Qarang, she'rlar sahifasi qanday chiroyli: sarlavha o'rtada, imzo esa o'ng tomonda. Yangilanish nimanidir buzib qo'ysa, nusxani qaytaraman, shunda hammasi joyiga tushadi. Qani, «Yangilash»ni bosamiz!",
      'Первые четыре страницы починены, теперь остальные. В этот раз я подстраховался: ночью сохранил копию стилей. Смотри, как красиво на странице стихов: заголовок по центру, подпись справа. Если обновление всё сломает, верну копию, и всё встанет на место. Нажми «Обновить».',
      'The first four pages are fixed, now the rest. This time I played it safe: last night I saved a copy of the styles. Look how nice the poems page is: the heading in the middle, the signature on the right. If the update breaks everything, I’ll put the copy back and it’ll all fall into place. Tap “Refresh”.'),
    broke: L3("Nusxani qaytardim, lekin u ham bo'm-bo'sh ekan! Uni stillar o'chib bo'lgandan keyin saqlab qo'yibman, shuning uchun foydasi yo'q. Sahifa yana bezaksiz qoldi, tepadagi varaqlar ham xira tortdi.",
      'Вернул копию, а она тоже пустая! Я сохранил её уже после того, как стили стёрлись, так что толку никакого. Страница опять без оформления, вкладки потухли.',
      'I put the copy back, and it’s empty too! I saved it after the styles were already wiped, so it’s useless. The page has no styling again and the tabs went dark.'),
    done: L3("Nima ham qilardik, qoidalarni yana o'zingiz yozasiz. Bu safar matnni o'rtaga qo'yamiz, qalin qilamiz, havola tagidagi chiziqni olib tashlaymiz. Eng oxirgi sahifada esa o'zingizning kitobingizni bezaysiz.",
      'Что ж, правила снова пишешь ты. В этот раз ставим текст по центру, делаем жирным и убираем черту под ссылкой. А на последней странице оформляешь свою книгу.',
      'Well, you’re writing the rules again. This time we center the text, make it bold and remove the line under the link. And on the last page you style your own book.'),
    ask: L3("«Yangilash» tugmasini bosing", 'Нажми «Обновить»', 'Tap “Refresh”'),
    askDone: L3("Tekislash, qalinlik, chiziq va o'z kitobingiz", 'Выравнивание, жирность, черта и своя книга', 'Alignment, boldness, line and your own book')
  },
  t1: Object.assign({}, T2_PREV, {
    say: L3("She'rlar sahifasidan boshlaymiz. Hozir she'r chap chetga yopishib turibdi, kitoblarda esa she'r odatda sahifaning o'rtasida bo'ladi-ku. body qoidasi tayyor, faqat ichi bo'm-bo'sh. Butun she'rni o'rtaga qo'ying: qoidaning ichiga xususiyat bilan qiymatni yozing.",
      'Начнём со страницы стихов. Сейчас стих прилип к левому краю, а в книгах стихи обычно стоят посередине. Правило для body уже есть, но внутри оно пустое. Поставь весь стих по центру: впиши в правило свойство и значение.',
      'Let’s start with the poems page. Right now the poem is stuck to the left edge, while in books poems usually sit in the middle. The rule for body is already there, but it’s empty inside. Center the whole poem: write a property and a value in the rule.'),
    hints: [T2_PREV.hints[0], T2_PREV.hints[1],
      L3("Pastdagi namunada sarlavha o'ng tomonga o'tib turibdi. Qoidaning tuzilishi sizniki bilan bir xil, faqat tomon boshqa. Siz o'rtani tanlang.",
        'В образце заголовок уехал вправо. Правило устроено так же, как у тебя, только сторона другая. Выбери середину.',
        'In the example the heading moved to the right. The rule is built like yours, only the side is different. Pick the middle.')]
  }),
  t2: {
    eyebrow: L3("Bozor", 'Базар', 'Sale'),
    say: L3("Bozor sahifasida g'alati voqea bo'lyapti. She'rni o'rtaga qo'ygan qoida ishladi, bu yerdagi ikkita qoidam esa hech narsani o'zgartirmayapti! Narxlar qalin bo'lsin, havolaning tagida esa chiziq qolmasin degandim. Qoidalar o'rnida turibdi-ku, demak, gap qiymatlarda. Ularni o'qib chiqing-da, kerakli so'zlarni yozing.",
      'На странице базара странность. Правило, которое поставило стих по центру, сработало, а два моих правила здесь ничего не меняют! Я хотел, чтобы цены были жирными, а под ссылкой не было черты. Правила на месте, значит, дело в значениях. Прочитай их и впиши нужные слова.',
      'Something odd on the sale page. The rule that centered the poem worked, but my two rules here change nothing! I wanted the prices bold and no line under the link. The rules are there, so the problem is in the values. Read them and write the words that are needed.'),
    ask: L3("Narxlar qalin, havola chiziqsiz bo'lsin", 'Сделай цены жирными, а ссылку без черты', 'Make the prices bold and the link without a line'),
    ok: L3("Ana, endi boshqa gap! Narxlar qalin chiqdi, havolaning tagidagi chiziq esa yo'qoldi.",
      'Вот теперь другое дело! Цены жирные, а черта под ссылкой исчезла.',
      'Now that’s different! The prices are bold and the line under the link is gone.'),
    hints: [
      L3("Qoidalar o'z joyida, lekin ulardagi so'zlar brauzerga baribir o'zi qiladigan ishni buyuryapti, shuning uchun sahifa o'zgarmayapti. Qaysi so'zlar shunday ekanini topa olasizmi?",
        'Правила на месте, но слова в них велят браузеру сделать то, что он и так делает сам, поэтому страница не меняется. Найдёшь, какие это слова?',
        'The rules are in place, but the words in them tell the browser to do what it does on its own anyway, so the page doesn’t change. Can you find which words those are?'),
      L3("font-weight uchun normal oddiy qalinlikni bildiradi, qalin qilish uchun esa bold kerak. text-decoration uchun underline tagiga chiziq chizadi, chiziqni olib tashlash uchun none yoziladi.",
        'В font-weight слово normal — это обычная толщина, а чтобы получилось жирно, нужно bold. В text-decoration слово underline рисует черту снизу, а чтобы её убрать, пишут none.',
        'In font-weight the word normal is regular thickness, and to make it bold you need bold. In text-decoration the word underline draws a line below, and to remove it you write none.'),
      L3("Namunada sarlavha oddiy qalinlikka qaytgan, havola esa ustidan chizilgan. Qoidalar sizniki kabi tuzilgan, faqat so'zlar boshqa. Siz ham o'z so'zlaringizni yozing-da, «Tekshirish»ni bosing.",
        'В образце заголовок вернулся к обычной толщине, а ссылка зачёркнута. Правила устроены как у тебя, слова только другие. Впиши свои слова и нажми «Проверить».',
        'In the example the heading went back to regular thickness and the link is crossed out. The rules are built like yours, only the words are different. Write your own words and tap Check.')
    ],
    needBold: L3("Havolaning tagidagi chiziq ketdi, lekin narxlar hali qalin emas. Qalin qilish uchun bold so'zi kerak.", 'Черта под ссылкой исчезла, но цены ещё не жирные. Чтобы они стали жирными, нужно слово bold.', 'The line under the link is gone, but the prices aren’t bold yet. To make them bold you need the word bold.'),
    needLine: L3("Narxlar qalin bo'ldi, lekin havolaning tagida chiziq turibdi. Uni none so'zi olib tashlaydi.", 'Цены стали жирными, но под ссылкой всё ещё есть черта. Убирает её слово none.', 'The prices are bold now, but the link still has a line under it. The word none removes it.'),
    no: L3("Narxlar hali qalin emas, havolaning tagida ham chiziq turibdi. Qiymat sifatida bold bilan none kerak.", 'Цены пока не жирные, и черта под ссылкой на месте. Нужны значения bold и none.', 'The prices aren’t bold yet, and the line under the link is still there. You need the values bold and none.'),
    drill: L3("endi sarlavhani oddiy qalinlikka qaytaring, qoidani o'zingiz yozing", 'теперь верни заголовку обычную толщину, правило пиши сам', 'now give the heading regular thickness, write the rule yourself'),
    drillNo: L3("Sarlavha odatda qalin bo'ladi, shuning uchun uni oddiy qilish kerak. Buning uchun h1 tanlanadi, qiymati esa normal bo'ladi.",
      'Заголовок обычно жирный, поэтому его нужно сделать обычным. Выбирает его h1, а значение — normal.',
      'A heading is usually bold, so it needs to be made regular. h1 picks it, and the value is normal.')
  },
  t3: Object.assign({}, T4_PREV, {
    say: L3("Bozor tuzaldi, uchrashuv e'loni qoldi. Uning kodini o'tgan oy yozgan edim. Hozir ochib qarasam, sarlavha kattalashmagan, matn esa chetda turibdi. Kodda ikki joy buzilgan, lekin qaysi? Brauzer buzilgan qiymatlarni tushunmaydi va o'tkazib yuboradi. Qani, ikkalasini topib, tuzatib bering.",
      'Страница базара починена, остался анонс встречи. Его код я писал в прошлом месяце. Открыл сейчас: заголовок не вырос, а текст стоит у края. В коде две поломки, но где? Браузер не понимает сломанные значения и выбрасывает их. Найди обе и почини.',
      'The sale page is fixed, the meetup announcement is left. I wrote its code last month. I opened it just now: the heading didn’t grow and the text is at the edge. The code has two broken spots, but where? The browser doesn’t understand broken values and throws them away. Find both and fix them.'),
    ok: L3("Topdingiz! Ikkala joy ham tuzaldi, e'lon endi uchrashuvga tayyor.",
      'Нашлось! Обе поломки исправлены, объявление готово к встрече.',
      'Found them! Both broken spots are fixed, and the announcement is ready for the meetup.'),
    drillNo: L3("Oz qoldi! Abzaslar hali qalin chiqmadi, bold so'zining harflarini bittalab tekshirib ko'ring.",
      'Почти! Абзацы пока не жирные, проверь буквы в слове bold по одной.',
      'Almost! The paragraphs aren’t bold yet, check the letters of the word bold one by one.')
  }),
  t4: Object.assign({}, T5_PREV, {
    say: L3("E'londagi ikki buzilgan joy ham tuzaldi. Eng oxirgi varaq esa hali bo'm-bo'sh, u sizning kitobingiz uchun. Kitobingizni o'ylab toping-da, uning sahifasini bezang: sarlavhaning o'lchamini, shriftni va matnning joyini o'zingiz tanlaysiz. Qiymatlar ham xohlaganingizcha bo'lsin. Qaysi shartni bajarganingizni oyna ostidagi ro'yxatdan ko'rib turasiz.",
      'Обе поломки в анонсе исправлены. А последний лист ещё совсем пуст, он для твоей книги. Придумай свою книгу и оформи её страницу: размер заголовка, шрифт и выравнивание текста. Значения выбирай любые. Под окном видно, что уже готово.',
      'Both broken spots in the announcement are fixed. And the last sheet is still completely empty, it’s for your book. Make up your own book and style its page: the heading size, the font and the text alignment. Pick any values you like. Under the window you can see what’s done.')
  }),
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Esingizdami, zaxira nusxa ham bo'sh chiqqan edi? Endi uning keragi yo'q: klubning hamma sahifasi yana tuzaldi, buni o'zingiz yozgan kod qildi!",
        'Помнишь, копия тоже оказалась пустой? Теперь она не нужна: все страницы клуба снова в порядке, и это сделал код, написанный тобой!',
        'Remember how the copy turned out empty too? Now we don’t need it: all the club’s pages are back in order, and the code you wrote did it!') },
      { k: 'a', text: L3("Matn qatorning qayerida turishini text-align aytadi: chapdami, o'rtadami yoki o'ngdami.",
        'Где в строке стоит текст, говорит text-align: слева, по центру или справа.',
        'text-align says where the text sits on the line: left, in the middle or right.') },
      { k: 'b', text: L3("Qalinlikni font-weight beradi: bold bo'lsa qalin, normal bo'lsa oddiy.",
        'Жирность задаёт font-weight: bold — жирно, normal — обычно.',
        'font-weight sets the boldness: bold is thick, normal is regular.') },
      { k: 'c', text: L3("Havolaning tagidagi chiziqni text-decoration boshqaradi, none esa uni olib tashlaydi.",
        'Черту под ссылкой убирает text-decoration со значением none.',
        'text-decoration with the value none removes the line under a link.') },
      { k: 'd', text: L3("Kod ishlamasa, sababini topa olasiz: px tushib qolganmi yoki center so'zi adashib yozilganmi?",
        'Если код не работает, ты найдёшь причину: пропал px или слово center написано с ошибкой.',
        'If the code doesn’t work, you can find the reason: a missing px or the word center spelled wrong.') },
      FIN_PREV.say[FIN_PREV.say.length - 1]
    ],
    roles: {
      a: L3("text-align: center", 'text-align: center', 'text-align: center'),
      b: L3("font-weight: bold", 'font-weight: bold', 'font-weight: bold'),
      c: L3("text-decoration: none", 'text-decoration: none', 'text-decoration: none'),
      d: L3("tuzatish: px va center", 'починка: px и center', 'fixing: px and center')
    },
    ask: FIN_PREV.ask
  }
});
