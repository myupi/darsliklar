// Практика 5 «Книжный клуб Коди», ЧАСТЬ 1: размер и шрифт (tools/cssp/build-parts.mjs, 28.11.2026).
// Тема — часть 1 урока 5 (tools/qism/conf-css/05.mjs): font-size и px, font-family (serif, sans-serif, monospace),
// имя шрифта в кавычках и запасной шрифт. Выравнивания, жирности и черты у ссылки здесь ещё нет — это часть 2.
// Хук — прежний (сайт обновили, стили стёрлись), но страница и стили — только размер и шрифт. Задания:
// т1 размер заголовка (заменить число в готовом правиле), прежнее; т2 НОВОЕ — найти, чего не хватает в «font-size: 24»
// (нет px; рамка в строке); т3 шрифт всей страницы как в редакторе (правило целиком), прежнее, но дополнительная
// задача другая (черта у ссылки — часть 2); т4 НОВОЕ — два правила: h1 в сорок пикселей и body со шрифтом
// "Courier New", monospace (имя в кавычках и запасной). Вывод E1 — страница ученика (рейтинг) и умения; дальше — часть 2.

Object.assign(P5, {
  reviews: L3("Sharhlar", 'Отзывы', 'Reviews'),
  reviewsH: L3("Kitob sharhlari", 'Отзывы о книгах', 'Book reviews'),
  rev1: L3("Juda qiziq kitob, bir o'tirishda o'qib chiqdim.", 'Очень интересная книга, читается на одном дыхании.', 'A really fun book, you can read it in one go.'),
  rev2: L3("Rasmlari ham juda chiroyli ekan.", 'И картинки в ней очень красивые.', 'The pictures are lovely too.'),
  top: L3("Reyting", 'Рейтинг', 'Top books'),
  topH: L3("Oyning eng yaxshi kitoblari", 'Лучшие книги месяца', 'Best books of the month'),
  top1: L3("1. «Kichkina shahzoda»", '1. «Маленький принц»', '1. “The Little Prince”'),
  top2: L3("2. «Python bolalar uchun»", '2. «Python для детей»', '2. “Python for Kids”')
});

// Четыре страницы части 1: новинки, отзывы, книги про код, рейтинг.
PR.tabs.splice(0, PR.tabs.length,
  { ico: 'book', c: '#FA4F28', name: P5.news, file: 'new.html' },
  { ico: 'mail', c: '#0FA38E', name: P5.reviews, file: 'reviews.html' },
  { ico: 'rocket', c: '#7C5CFA', name: P5.code, file: 'code.html' },
  { ico: 'star', c: '#F59E0B', name: P5.top, file: 'top.html' }
);
// Хук открыт на первой вкладке — «Новинки»: до сбоя заголовок крупный и шрифт гладкий (больше ничего ученик пока не знает).
PR.hook = {
  page: p5Page(P5.news, P5.book1, P5.book2),
  css: ['  body { font-family: sans-serif; }', '  h1 { font-size: 48px; }', '  p { font-size: 20px; }']
};
// «Своя» страница части 1 — рейтинг: код из т4 попадает в вывод и в артефакт.
PR.ownPage = p5Page(P5.topH, P5.top1, P5.top2);
PR.ownDefault = 'h1 { font-size: 40px; }\nbody { font-family: "Courier New", monospace; }';

PR.tasks.splice(0, PR.tasks.length,
  // Т1 · заменить значение в готовом правиле: заголовок снова крупный — 36px (прежнее т1).
  (pk) => cpTask(1, {
    kind: 'change-value', single: true, code0: 'h1 { font-size: 16px; }', answer: 'h1 { font-size: 36px; }',
    page: p5Page(P5.news, P5.book1, P5.book2),
    goal: (D) => (p5Is(D, 'h1', 'font-size', 36) ? null : C.t1.no),
    sample: ['p { font-size: 20px; }'],
    drill: { single: true, code0: 'p { font-size: 10px; }', answer: 'p { font-size: 18px; }',
      goal: (D) => (p5Is(D, 'p', 'font-size', 18) ? null : C.t1.drillNo) }
  }),
  // Т2 · НОВОЕ: размер без единицы — браузер выбросил значение. Дописать px (рамка на числе). Дополнительная: пробел перед px.
  (pk) => cpTask(2, {
    kind: 'fix', single: true, code0: 'p { font-size: 24; }', answer: 'p { font-size: 24px; }',
    page: p5Page(P5.reviewsH, P5.rev1, P5.rev2),
    goal: (D) => (p5Is(D, 'p', 'font-size', 24) ? null : C.t2.no),
    sample: ['h1 { font-size: 30px; }'],
    drill: { single: true, code0: 'h1 { font-size: 30 px; }', answer: 'h1 { font-size: 30px; }',
      goal: (D) => (p5Is(D, 'h1', 'font-size', 30) ? null : C.t2.drillNo) }
  }),
  // Т3 · правило целиком: шрифт всей страницы — как в редакторе кода (monospace) (прежнее т3).
  (pk) => cpTask(3, {
    kind: 'write-rule', code0: '', answer: 'body {\n  font-family: monospace;\n}',
    page: p5Code,
    goal: (D) => {
      const h = p5Mono(D.cs('h1', 'font-family')), p = p5Mono(D.cs('p', 'font-family'));
      if (h && p) return null;
      return h || p ? C.t3.half : C.t3.no;
    },
    sample: ['body {', '  font-family: sans-serif;', '}'],
    drill: { code0: '', answer: 'h1 { font-family: serif; }',
      goal: (D) => (D.cs('h1', 'font-family') === 'serif' ? null : C.t3.drillNo) }
  }),
  // Т4 · НОВОЕ: два правила — размер заголовка (h1, 40px) и шрифт страницы (body, имя из двух слов в кавычках + запасной).
  (pk, store) => cpTask(4, {
    kind: 'write-rules', code0: '', answer: 'h1 {\n  font-size: 40px;\n}\nbody {\n  font-family: "Courier New", monospace;\n}',
    page: p5Page(P5.topH, P5.top1, P5.top2),
    goal: (D) => {
      if (!D.val('h1', 'font-size')) return C.t4.needSize;
      if (!p5Any(D, 'font-family')) return C.t4.needFont;
      const fh = D.cs('h1', 'font-family'), fp = D.cs('p', 'font-family');
      const named = [fh, fp].filter((f) => /courier new/i.test(f)).length;
      if (!named) return C.t4.needName;
      if (named < 2) return C.t4.half;
      if (!(/monospace/i.test(fh) && /monospace/i.test(fp))) return C.t4.needBackup;
      return p5Is(D, 'h1', 'font-size', 40) ? null : C.t4.no;
    },
    sample: ['h1 { font-size: 30px; }', 'body { font-family: Georgia, serif; }'],
    drill: { code0: '', answer: 'p { font-family: sans-serif; }',
      goal: (D) => (D.cs('p', 'font-family') === 'sans-serif' ? null : C.t4.drillNo) },
    onSolved: (st) => store.set('myCss', st.code.trim())
  })
);

Object.assign(UI, {
  finishP1: L3("Amaliyotni tugatish", 'Завершить практику', 'Finish the practice'),
  nextPart: L3("Keyingi dars: qalinlik, chiziq va tekislash", 'Следующий урок: жирность, черта и выравнивание', 'Next lesson: boldness, line and alignment')
});

// ── Тексты. Звучат: say, broke, done, ok, hints, no …; печатаются: eyebrow, ask, roles. ──
const T1_PREV = C.t1;
const T3_PREV = C.t3;
for (const key of Object.keys(C)) delete C[key];
Object.assign(C, {
  s1: {
    eyebrow: L3("Kitob klubi", 'Книжный клуб', 'Book club'),
    say: L3("Kitob olganda eng oldin nimaga qaraysiz? Men sarlavhaga: u yirik bo'lsa, ko'zga darrov tashlanadi. Klubimizning sayti ham shunday: sarlavha katta, harflar silliq, matnni o'qish oson. Bularning hammasini CSS kodi qilgan. Saytda to'rtta sahifa bor, ular tepada varaq bo'lib turibdi. Hozir saytni yangilab qo'yaman. «Yangilash»ni bosib yuboring-chi!",
      'Когда берёшь книгу, на что смотришь в первую очередь? Я смотрю на заголовок: если он крупный, его сразу видно. Сайт нашего клуба такой же: заголовок большой, буквы гладкие, текст легко читать. Всё это сделал CSS. На сайте четыре страницы, они вкладками сверху. Сейчас я его обновлю. Нажми «Обновить».',
      'When you pick up a book, what do you look at first? I look at the title: if it’s big, you spot it right away. Our club’s website is the same: a big heading, smooth letters, text that’s easy to read. CSS did all of that. The site has four pages, they’re the tabs at the top. I’m about to update it. Tap “Refresh”.'),
    broke: L3("Sayt birdan tanib bo'lmaydigan bo'lib qoldi: sarlavha kichrayib, matn maydalashib, harflar yana eski kitobnikiga o'xshab qoldi. CSS kodidan darak yo'q, shuning uchun tepadagi varaqlar ham xira tortdi.",
      'Сайт стал не узнать: заголовок съёжился, текст измельчал, а буквы снова как в старой книге. CSS-кода нет, поэтому вкладки тоже потухли.',
      'The site is unrecognizable: the heading shrank, the text got tiny and the letters look like an old book again. The CSS code is gone, so the tabs went dark too.'),
    done: L3("Matnlarning o'zi joyida, yo'qolgani faqat ko'rinishi. Darsda harflarning o'lchamini va shriftini o'zgartirishni o'rgandingiz-ku. Endi shuni ishga solamiz: sahifalarni bittalab to'g'rilaymiz, kodni esa o'zingiz yozasiz. Eng oxirgi sahifada ikkita qoidani birdan yozasiz.",
      'Сами тексты на месте, пропал только вид. На уроке ты учился менять размер букв и шрифт. Сейчас пустим это в дело: починим страницы по одной, а код напишешь ты. А на последней странице сразу два правила.',
      'The texts themselves are fine, only the look is gone. In the lesson you learned to change the letter size and the font. Let’s put that to work: we’ll fix the pages one by one, and you’ll write the code. And the last page has two rules at once.'),
    ask: L3("«Yangilash» tugmasini bosing", 'Нажми «Обновить»', 'Tap “Refresh”'),
    askDone: L3("Harf o'lchami va shrift: kodni siz yozasiz", 'Размер букв и шрифт: код пишешь ты', 'Letter size and font: you write the code')
  },
  t1: Object.assign({}, T1_PREV, {
    say: L3("Birinchi navbatda yangi kitoblar sahifasini tuzatamiz. Qarang, sarlavha shunchalik kichrayib qolibdiki, uni oddiy matndan ajratib bo'lmayapti! Qoidada o'n olti piksel turibdi. Sarlavhaga o'ttiz olti piksel kerak: qoidadagi sonni almashtiring.",
      'Сначала чиним страницу новинок. Заголовок так съёжился, что его не отличить от обычного текста. В правиле стоит шестнадцать пикселей. Нужно тридцать шесть: замени число.',
      'First we fix the new books page. The heading shrank so much that you can’t tell it from normal text. The rule says sixteen pixels. It needs to be thirty-six: change the number.'),
    ok: L3("Mana, sarlavha yana yirik! Yangi kitoblar sahifasiga kirgan odam uni darrov ko'radi.",
      'Вот, заголовок снова крупный! Кто зайдёт на страницу новинок, увидит его сразу.',
      'There, the heading is big again! Anyone who opens the new books page will spot it right away.'),
    drillNo: L3("Abzaslar hali kerakli o'lchamga kelmadi. Ularni p tanlaydi, o'lchami esa o'n sakkiz piksel bo'lsin.",
      'Абзацы пока не того размера. Их выбирает p, а размер нужен восемнадцать пикселей.',
      'The paragraphs aren’t the right size yet. p picks them, and the size should be eighteen pixels.')
  }),
  t2: {
    eyebrow: L3("Sharhlar", 'Отзывы', 'Reviews'),
    say: L3("Sarlavha yirik bo'ldi, endi matnning o'zi qoldi. Sharhlar sahifasidagi harflar shunchalik mayda, ko'z toliqadi. Bir do'stim maslahat bergan edi: font-size yozib, yoniga faqat yigirma to'rt degan sonni qo'ysang, tamom. Men shunday qildim, lekin harflar o'sha-o'sha turibdi. Nega ekan? Kodning nimasi yetishmayapti, topib bering.",
      'Заголовок стал крупным, теперь очередь самого текста. На странице отзывов буквы такие мелкие, что глаза устают. Друг посоветовал: напиши font-size и рядом только число двадцать четыре, и всё. Я так и сделал, а буквы остались прежними. Почему? Найди, чего в коде не хватает.',
      'The heading is big, now it’s the text itself. The letters on the reviews page are so tiny that it tires your eyes. A friend advised me: write font-size and just the number twenty-four next to it, and that’s it. I did that, but the letters stayed the same. Why? Find what the code is missing.'),
    ask: L3("Abzaslar 24 piksel bo'lsin: kodni tuzating", 'Абзацы должны быть 24 пикселя: почини код', 'The paragraphs should be 24 pixels: fix the code'),
    ok: L3("Zo'r! Songa px qo'shishingiz bilan harflar darrov kattalashdi.",
      'Класс! Стоило добавить px, и буквы сразу выросли.',
      'Nice! Once you added px, the letters grew right away.'),
    hints: [
      L3("Brauzer kodni o'qiydi-yu, lekin bitta qiymatni tushunmay, o'tkazib yuboradi. Sonning yoniga bir qarang-chi: u yolg'iz turibdimi?",
        'Браузер читает код, но одно значение не понял и выбросил. Посмотри на число: рядом с ним что-нибудь есть?',
        'The browser reads the code, but there’s one value it didn’t understand, so it threw it away. Look at the number: is there anything next to it?'),
      L3("font-size uchun yolg'iz son yetmaydi, brauzer o'lchov birligini ham kutadi. Pikselni ikkita harf bilan yozamiz: px.",
        'Для font-size одного числа мало: браузер ждёт ещё и единицу. Пиксели пишут двумя буквами: px.',
        'For font-size a number alone isn’t enough: the browser expects a unit too. Pixels are written with two letters: px.'),
      L3("Namunada sonning orqasidan ikkita harf ergashib yuribdi. Siz ham o'z sonningizga shunday dum qo'shing-da, «Tekshirish»ni bosing.",
        'В образце за числом тянется хвост из двух букв. Дай такой же хвост своему числу и нажми «Проверить».',
        'In the example the number has a tail of two letters. Give your number the same tail and tap Check.')
    ],
    no: L3("Hechqisi yo'q, endi kod ishlayapti! Faqat o'lcham boshqacha chiqdi: abzaslar yigirma to'rt piksel bo'lsin.",
      'Ничего страшного, код теперь работает! Только размер другой: абзацы должны быть двадцать четыре пикселя.',
      'No worries, the code works now! Only the size is different: the paragraphs should be twenty-four pixels.'),
    drill: L3("sarlavhadagi qoidani tuzating", 'почини правило для заголовка', 'fix the heading’s rule'),
    drillNo: L3("Sarlavha o'ttiz piksel bo'lishi kerak, son bilan px esa yopishib turishi kerak: o'rtasida bo'sh joy bo'lmasin.",
      'Заголовок должен быть тридцать пикселей, а число и px пишутся слитно: пробела между ними нет.',
      'The heading should be thirty pixels, and the number and px are written together: no space between them.')
  },
  t3: Object.assign({}, T3_PREV, {
    say: L3("Sharhlar endi o'qishga qulay bo'ldi. Navbat kod haqidagi kitoblar sahifasida: u kod muharririga o'xshab tursa, qanday bo'larkin? Esingizdami, muharrirda hamma harf bir xil kenglikda turadi. Lekin bu sahifada hali birorta ham qoida yo'q. Butun sahifaning shriftini muharrirdagidek qiling: qoidani boshidan oxirigacha o'zingiz yozing.",
      'Отзывы теперь читаются легко. Дальше страница про книги о коде: что, если она будет похожа на редактор кода? Помнишь, в редакторе все буквы одной ширины. Но на этой странице пока нет ни одного правила. Сделай шрифт всей страницы как в редакторе: правило напиши целиком.',
      'The reviews are easy to read now. Next is the coding books page: what if it looked like a code editor? Remember, in an editor every letter is the same width. But there isn’t a single rule on this page yet. Make the whole page’s font like the editor’s: write the whole rule yourself.'),
    hints: [T3_PREV.hints[0], T3_PREV.hints[1],
      L3("Kod ostidagi namunaga qarang: u sahifaning shriftini silliq qilyapti. Qoidaning tuzilishi bir xil, farqi faqat shrift nomida: sizga monospace kerak.",
        'Образец под кодом делает шрифт страницы гладким. Устройство правила то же, отличается только имя шрифта: тебе нужен monospace.',
        'The example under the code makes the page’s font smooth. The rule is built the same way, only the font name differs: you need monospace.')],
    drill: L3("endi sarlavhaga oyoqchali shrift bering, qoidani o'zingiz yozing", 'теперь дай заголовку шрифт с засечками, правило пиши сам', 'now give the heading a serif font, write the rule yourself'),
    drillNo: L3("Sarlavha hali boshqa shriftda turibdi. Uni h1 tanlaydi, oyoqchali shrift esa serif deyiladi.",
      'Заголовок пока другим шрифтом. Его выбирает h1, а шрифт с засечками называется serif.',
      'The heading is still in another font. h1 picks it, and the font with little feet is called serif.')
  }),
  t4: {
    eyebrow: L3("Reyting", 'Рейтинг', 'Top books'),
    say: L3("Uchta sahifa tuzaldi. Oxirgisida eng qiziq ish kutyapti: oyning eng yaxshi kitoblari reytingi! Uni kod klubiga yarashadigan qilib bezaymiz. Sarlavha qirq piksel bo'lsin, butun sahifa esa Courier New shriftida tursin, zaxirasi monospace. Esingizdami, ikki so'zli shrift nomi qo'shtirnoqqa olinadi. Sarlavhaga ham, butun sahifaga ham alohida ish buyuryapmiz, shuning uchun ikkita qoida yozasiz.",
      'Три страницы починены. На последней ждёт самое интересное: рейтинг лучших книг месяца! Оформим его под клуб программистов. Заголовок пусть будет сорок пикселей, а вся страница — шрифтом Courier New, запасной — monospace. Помнишь, имя шрифта из двух слов берут в кавычки. Заголовку и всей странице мы даём разные задания, поэтому правил будет два.',
      'Three pages are fixed. The most interesting job is on the last one: the top books of the month! Let’s style it for a coding club. The heading should be forty pixels, and the whole page should use the font Courier New, with monospace as the backup. Remember, a font name of two words goes in quotes. We give the heading and the whole page different jobs, so there will be two rules.'),
    ask: L3("Sarlavha 40px, sahifa shrifti Courier New", 'Заголовок 40px, шрифт страницы Courier New', 'Heading 40px, page font Courier New'),
    ok: L3("To'ppa-to'g'ri! Reyting sahifasi kod klubiga yarashadigan bo'ldi: sarlavha yirik, shrift esa ikki so'zli nomi va zaxirasi bilan joyida.",
      'В точку! Страница рейтинга теперь под стать клубу кода: заголовок крупный, а шрифт на месте, и с именем, и с запасным.',
      'Spot on! The top books page now suits a coding club: the heading is big and the font is in place, both the name and the backup.'),
    hints: [
      L3("Oldin o'ylab oling: nimani nima qilmoqchisiz? Sarlavhaga o'lcham kerak, butun sahifaga esa shrift. Ularning selektorlari boshqa-boshqa bo'ladi.",
        'Сначала подумай: что с чем ты делаешь? Заголовку нужен размер, а всей странице шрифт. Селекторы у них будут разные.',
        'First think: what are you doing to what? The heading needs a size, and the whole page needs a font. Their selectors will be different.'),
      L3("Sarlavha uchun h1 tegiga font-size yoziladi, qiymati qirq piksel. Butun sahifa uchun body tegiga font-family yoziladi: oldin qo'shtirnoqda Courier New, keyin vergul va monospace.",
        'Для заголовка пишут font-size у h1, значение сорок пикселей. Для всей страницы пишут font-family у body: сначала в кавычках Courier New, потом запятая и monospace.',
        'For the heading you write font-size on h1, the value is forty pixels. For the whole page you write font-family on body: first Courier New in quotes, then a comma and monospace.'),
      L3("Namunada ham ikkita qoida turibdi. U yerda shrift nomi bitta so'zli, shuning uchun qo'shtirnoq yo'q. Sizning nomingiz ikki so'zli, uni qo'shtirnoqqa oling.",
        'В образце тоже два правила. Имя шрифта там из одного слова, поэтому без кавычек. У тебя имя из двух слов, возьми его в кавычки.',
        'The example has two rules too. There the font name is one word, so no quotes. Your name has two words, put it in quotes.')
    ],
    needSize: L3("Sarlavhaning o'lchami hali yo'q ekan: h1 tegiga font-size yozing.", 'Нет размера заголовка: напиши font-size для h1.', 'There’s no heading size: write font-size for h1.'),
    needFont: L3("Shrift ham hali tanlanmagan: butun sahifa uchun body tegiga font-family yozing.", 'Нет шрифта: напиши font-family для body, то есть для всей страницы.', 'There’s no font: write font-family for body, the whole page.'),
    needName: L3("Shrift tanlandi, lekin Courier New yo'q ekan. Ikki so'zli nomni qo'shtirnoqqa olib yozing.", 'Шрифт выбран, но Courier New в нём нет. Напиши имя из двух слов в кавычках.', 'A font is chosen, but Courier New isn’t in it. Write the two-word name in quotes.'),
    half: L3("Courier New hamma matnga yetib bormabdi. Butun sahifani body tegi tanlaydi, qoidani shunga yozing.", 'Courier New достался не всему тексту. Всю страницу выбирает body, напиши правило для него.', 'Courier New didn’t reach all the text. body picks the whole page, write the rule for it.'),
    needBackup: L3("Courier New yozildi, endi zaxira kerak: vergul qo'ying-da, monospace deb yozing.", 'Courier New есть, теперь нужен запасной: поставь запятую и напиши monospace.', 'Courier New is there, now you need a backup: put a comma and write monospace.'),
    no: L3("Ikkala qoida ham joyida, faqat sarlavha qirq piksel bo'lishi kerak.", 'Оба правила на месте, только заголовок должен быть сорок пикселей.', 'Both rules are in place, only the heading should be forty pixels.'),
    drill: L3("endi abzaslarga silliq shrift bering, qoidani o'zingiz yozing", 'теперь дай абзацам гладкий шрифт, правило пиши сам', 'now give the paragraphs a smooth font, write the rule yourself'),
    drillNo: L3("Qarang-chi, abzaslar hali o'sha monospace shriftida turibdi. Silliq shrift sans-serif bo'ladi, uni p selektoriga bering.",
      'Смотри, абзацы всё ещё в том же monospace. Гладкий шрифт — это sans-serif, дай его селектору p.',
      'Look, the paragraphs are still in the same monospace. The smooth font is sans-serif, give it to the p selector.')
  },
  e1: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Esingizdami, yangilanishdan keyin sarlavha kichrayib, harflar eski kitobnikiga o'xshab qolgan edi? Mana, to'rtta sahifaning hammasi yana tuzaldi, buni sizning qoidalaringiz qildi!",
        'Помнишь, после обновления заголовок съёжился, а буквы стали как в старой книге? Теперь все четыре страницы снова в порядке, и это сделали твои правила!',
        'Remember how after the update the heading shrank and the letters looked like an old book? Now all four pages are back in order, and your rules did it!') },
      { k: 'a', text: L3("Harflarning o'lchamini font-size beradi: unga son yozasiz, yoniga esa px qo'shasiz.", 'Размер букв задаёт font-size: пишешь число и рядом px.', 'font-size sets the letter size: you write a number and px next to it.') },
      { k: 'b', text: L3("Shriftni font-family tanlaydi: serif, sans-serif yoki monospace.", 'Шрифт выбирает font-family: serif, sans-serif или monospace.', 'font-family picks the font: serif, sans-serif or monospace.') },
      { k: 'c', text: L3("Shrift nomi ikki so'zli bo'lsa, uni qo'shtirnoqqa olasiz, vergul qo'yib esa zaxira shriftni yozasiz.", 'Если в имени шрифта два слова, его берут в кавычки, а после запятой пишут запасной шрифт.', 'If a font name has two words, you put it in quotes, and after a comma you write a backup font.') },
      { k: 'd', text: L3("px tushib qolsa, brauzer qiymatni o'tkazib yuboradi, sharhlar sahifasida shuni ko'rdingiz.", 'Без px браузер выбрасывает значение, как это было на странице отзывов.', 'Without px the browser throws the value away, like on the reviews page.') },
      { k: null, text: L3("Hozircha hamma matn chap chetda turibdi, havolalarning tagida esa chiziq bor. Keyingi darsda matnni o'rtaga qo'yamiz, qalin qilamiz, havola tagidagi chiziqni olib tashlaymiz. Davom etamizmi?",
        'Пока весь текст стоит у левого края, а под ссылками есть черта. На следующем уроке поставим текст по центру, сделаем жирным и уберём черту под ссылкой. Продолжим?',
        'For now all the text sits at the left edge, and links have a line under them. In the next lesson we’ll center the text, make it bold and remove the line under the link. Shall we go on?') }
    ],
    roles: {
      a: L3("font-size: son va px", 'font-size: число и px', 'font-size: a number and px'),
      b: L3("font-family: shrift", 'font-family: шрифт', 'font-family: a font'),
      c: L3("nom va zaxira shrift", 'имя и запасной шрифт', 'a name and a backup font'),
      d: L3("tuzatish: px", 'починка: px', 'fixing: px')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
});

// ─────────────────────────────────────────────────────────────────────────────
// E1 · ВЫВОД ЧАСТИ 1: четыре вкладки горят, на странице — рейтинг ученика и его два правила; плашки загораются за речью.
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
