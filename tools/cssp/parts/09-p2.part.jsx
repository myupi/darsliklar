// Практика 9 «Кнопки кинотеатра», ЧАСТЬ 2: inline-block и поломки display (tools/cssp/build-parts.mjs, 28.11.2026).
// Тема — часть 2 урока 9 (tools/qism/conf-css/09.mjs): inline-block (рядом и с размерами), почему width не действует на
// строчный элемент, поломки display («inline block» без чёрточки, hidden вместо none), своё меню из кнопок. Хук —
// второе «обновление» с новым поворотом: пишет кассир, что сайт сломан, а у Коди на экране всё в порядке (старая копия);
// «Обновить» показывает настоящий сайт. Задания: т1 НОВОЕ — заменить одно слово в правиле кнопок (inline → inline-block,
// ширина и высота уже написаны), т2 метки жанров span (прежнее т2), т3 починить две поломки (прежнее т4), т4 своя страница
// (прежнее т5). Вывод Fin — новый текст.

Object.assign(P9, {
  menuTab: L3("Menyu", 'Меню', 'Menu'),
  vip: L3("VIP-zal", 'VIP-зал', 'VIP hall')
});

// Страницы нового задания и хука.
const p9TugmaNav = (pk) => '<nav>' + [P9.afisha, P9.janr, P9.bufet].map((s) => '<a class="tugma">' + pk(s) + '</a>').join(' ') + '</nav>';
const p9MenuBtns = (pk) => '<h1>' + pk(P9.menuTab) + '</h1>' + p9TugmaNav(pk);
const p9HookBtns = (pk) => '<h1>' + pk(P9.title) + '</h1>' + p9TugmaNav(pk) + '<div class="reklama">' + pk(P9.ad) + '</div>';
const p9HallBtns = (pk) => '<h1>' + pk(P9.hallsH) + '</h1><p>' + [P9.big, P9.small, P9.vip].map((s) => '<a class="xona">' + pk(s) + '</a>').join(' ') + '</p>';

// Кнопкам меню и залов — высота строки, чтобы надпись стояла посередине (ученику не видно).
PR.base += '.tugma,.xona{line-height:26px}';

// Четыре страницы части 2: меню, жанры, билеты, свой кинотеатр.
PR.tabs.splice(0, PR.tabs.length,
  { ico: 'film', c: '#7C5CFA', name: P9.menuTab, file: 'menyu.html' },
  { ico: 'star', c: '#F59E0B', name: P9.janr, file: 'janrlar.html' },
  { ico: 'cart', c: '#FA4F28', name: P9.chipta, file: 'chiptalar.html' },
  { ico: 'heart', c: '#E44D8A', name: P9.mine, file: 'mening.html' }
);
// Хук открыт на первой вкладке — «Меню»: до сбоя кнопки одного размера (inline-block), реклама спрятана.
PR.hook = {
  page: p9HookBtns,
  css: ['  .tugma { display: inline-block; width: 80px; height: 34px; }', '  .reklama { display: none; }']
};

const T_OLD = PR.tasks.slice();   // старые: [т1 реклама, т2 жанры, т3 буфет, т4 билеты, т5 своя]
PR.tasks.splice(0, PR.tasks.length,
  // Т1 · НОВОЕ: заменить одно слово в готовом правиле кнопок — ширина и высота написаны, но inline их не принимает.
  (pk) => cpTask(1, {
    kind: 'change-value', single: true, code0: '.tugma { display: inline; width: 80px; height: 34px; }',
    answer: '.tugma { display: inline-block; width: 80px; height: 34px; }',
    page: p9MenuBtns,
    goal: (D) => {
      if (p9All(D, '.tugma', 'inline-block')) return null;
      const d = p9D(D, '.tugma');
      if (d === 'block') return C.t1.block;
      if (d === 'none') return C.t1.none;
      return C.t1.no;
    },
    sample: ['.chip { display: inline-block; width: 70px; }'],
    drill: { single: true, page: p9HallBtns, code0: '.xona { display: inline; width: 80px; height: 34px; }',
      answer: '.xona { display: inline-block; width: 80px; height: 34px; }',
      goal: (D) => (p9All(D, '.xona', 'inline-block') ? null : C.t1.drillNo) }
  }),
  // Т2 · метки жанров (span): width на строчный элемент не действует — нужен inline-block (прежнее т2, без правки).
  T_OLD[1],
  // Т3 · найти и починить две поломки урока: «inline block» без чёрточки и hidden вместо none (прежнее т4).
  (pk) => cpTask(3, {
    kind: 'fix', code0: '.knopka {\n  display: inline block;\n  width: 80px;\n}\n.reklama { display: hidden; }',
    answer: '.knopka {\n  display: inline-block;\n  width: 80px;\n}\n.reklama { display: none; }',
    page: p9Tickets,
    goal: (D) => {
      const btn = p9All(D, '.knopka', 'inline-block'), ad = p9D(D, '.reklama') === 'none';
      if (btn && ad) return null;
      if (!btn && !ad) return C.t3.no;
      return btn ? C.t3.ad : C.t3.btn;
    },
    sample: ['.tur { display: inline-block; }', '.banner { display: none; }'],
    drill: { single: true, page: p9Sub, code0: '.xabar { display: hidden; }', answer: '.xabar { display: none; }',
      goal: (D) => (p9D(D, '.xabar') === 'none' ? null : C.t3.drillNo) }
  }),
  // Т4 · своя страница: меню из кнопок одной ширины своего цвета, реклама спрятана (прежнее т5).
  (pk, store) => cpTask(4, {
    kind: 'own-page', big: true, code0: '',
    answer: 'a {\n  display: inline-block;\n  width: 80px;\n  background-color: gold;\n}\n.reklama { display: none; }',
    page: p9Own,
    list: [
      { t: L3("a: inline-block va width", 'a: inline-block и width', 'a: inline-block and width'), ok: (D) => p9D(D, 'a') === 'inline-block' && p9Has(D, 'a', 'width') },
      { t: L3("a: fon rangi", 'a: цвет фона', 'a: background color'), ok: (D) => p9Has(D, 'a', 'background-color') },
      { t: L3(".reklama: yashirin", '.reklama: спрятана', '.reklama: hidden'), ok: (D) => p9D(D, '.reklama') === 'none' }
    ],
    goal: (D) => {
      const d = p9D(D, 'a');
      if (d === 'none') return C.t4.gone;
      if (d === 'block') return C.t4.block;
      if (d !== 'inline-block') return C.t4.needIb;
      if (!p9Has(D, 'a', 'width')) return C.t4.needW;
      if (!p9Has(D, 'a', 'background-color')) return C.t4.needBg;
      if (p9D(D, '.reklama') !== 'none') return C.t4.needAd;
      return null;
    },
    sample: ['a {', '  display: inline-block;', '  width: 90px;', '  background-color: pink;', '}', '.reklama { display: none; }'],
    onSolved: (st) => store.set('myCss', st.code.trim())
  })
);

// ── Тексты. Звучат: say, broke, done, ok, hints, no …; печатаются: eyebrow, ask, roles, list. ──
for (const key of Object.keys(C)) delete C[key];
Object.assign(C, {
  s1: {
    eyebrow: L3("Kinoteatr", 'Кинотеатр', 'Cinema'),
    say: L3("Kassirdan xabar keldi: saytda tugmalar mitti va har xil emish, reklama ham yana chiqib qolibdi. Men esa hozirgina ko'rgandim: hammasi joyida! Menyuga qarang-chi: tugmalar teng, reklama yo'q. Sizningcha, kassir adashyaptimi yoki mening ekranimdagi sayt eskirib qolganmi? «Yangilash»ni bosamiz-da, o'z ko'zimiz bilan ko'ramiz.",
      'Мне написал кассир: на сайте кнопки крошечные и разные, а реклама снова вылезла. А я только что смотрел: всё на месте! Посмотри на меню: кнопки одинаковые, рекламы нет. Как думаешь, кассир ошибается или на моём экране устаревший сайт? Нажмём «Обновить» и увидим своими глазами.',
      'The cashier messaged me: on the site the buttons are tiny and uneven, and the ad is back. But I just looked: everything’s fine! Look at the menu: equal buttons, no ad. Do you think the cashier is wrong, or is my screen showing an old copy of the site? Let’s tap “Refresh” and see with our own eyes.'),
    broke: L3("Kassir haq ekan! Haqiqiy sayt allaqachon o'zgarib bo'lgan: tugmalar mitti, reklama qaytib chiqdi, yorliqlar ham xira tortdi.",
      'Кассир прав! Настоящий сайт уже изменился: кнопки крошечные, реклама вернулась, вкладки погасли.',
      'The cashier was right! The real site has already changed: tiny buttons, the ad is back, and the tabs went dark.'),
    done: L3("Mening ekranimda esa eski nusxa turgan ekan, shuning uchun hech narsani sezmabman. Yaxshiyamki, HTML butun. Hammasini darsda o'rgangan narsalarimiz bilan tiklaymiz: tugmalarni, janr belgilarini, chiptalar sahifasini. Oxirgi sahifada esa o'zingizning menyuingizni yasaysiz.",
      'А на моём экране висела старая копия, поэтому я ничего не заметил. К счастью, HTML цел. Вернём всё тем, что ты узнал на уроке: кнопки, метки жанров, страницу билетов. А на последней странице соберёшь своё меню.',
      'My screen was showing an old copy, so I noticed nothing. Luckily the HTML is fine. We’ll bring everything back with what you learned in the lesson: the buttons, the genre labels, the tickets page. And on the last page you build your own menu.'),
    ask: L3("«Yangilash» tugmasini bosing", 'Нажми «Обновить»', 'Tap “Refresh”'),
    askDone: L3("Tugmalar, belgilar, chiptalar va o'z menyungiz", 'Кнопки, метки, билеты и твоё меню', 'Buttons, labels, tickets and your own menu')
  },
  t1: {
    eyebrow: L3("Menyu", 'Меню', 'Menu'),
    say: L3("Menyudan boshlaymiz: saytda hamma shu yerdan yuradi. Qoralamada tugmalarning qoidasi saqlanib qolgan ekan, faqat unda bitta so'z o'zgarib ketibdi. Kenglik ham, balandlik ham yozilgan, tugmalar esa baribir mitti va har xil. Kassir aytgani shu. Qoidadagi qaysi so'z o'lchamlarni bekor qilib turibdi? Uni almashtiring.",
      'Начнём с меню: по сайту все ходят отсюда. В черновике сохранилось правило кнопок, но в нём изменилось одно слово. Ширина и высота написаны, а кнопки всё равно крошечные и разные. Это и увидел кассир. Какое слово в правиле отменяет размеры? Замени его.',
      'Let’s start with the menu: everyone moves around the site from here. The button rule survived in my drafts, but one word in it has changed. The width and height are there, yet the buttons are still tiny and uneven. That’s what the cashier saw. Which word in the rule cancels the sizes? Change it.'),
    ask: L3("Tugmalar bir xil o'lchamda bo'lsin", 'Сделай кнопки одного размера', 'Make the buttons the same size'),
    ok: L3("Voy, qanday tekis bo'ldi! Kassir endi bu menyuga nolimaydi: tugmalar yonma-yon turibdi, o'lchamlari ham bir xil.",
      'Ничего себе, как ровно! Теперь кассиру не на что жаловаться: кнопки стоят рядом и одного размера.',
      'Wow, so neat! Now the cashier has nothing to complain about: the buttons sit side by side and are the same size.'),
    hints: [
      L3("Kenglik bilan balandlik yozilgan, lekin ishlamayapti. Demak, gap o'lchamlarda emas. Qoidadagi qaysi xususiyat elementning sahifada o'zini qanday tutishini aytadi?",
        'Ширина и высота написаны, но не работают. Значит, дело не в размерах. Какое свойство в правиле говорит, как элемент ведёт себя на странице?',
        'The width and height are written but don’t work. So the problem isn’t the sizes. Which property in the rule says how an element behaves on the page?'),
      L3("Kerakli so'z ikki xil elementning odatini qo'shib oladi: block kabi o'lchamni oladi, inline kabi esa yonma-yon turadi.",
        'Нужное слово соединяет повадки двух элементов: как block, оно принимает размеры, а как inline — стоит рядом.',
        'The word you need combines the habits of two elements: like block, it accepts sizes, and like inline, it sits side by side.'),
      L3("Kod tagida namuna paydo bo'ldi: undagi display qiymati ikki bo'lakdan yasalgan. Sizning qoidangizda ham shunday qiymat bo'lsin, keyin «Tekshirish»ni bosing.",
        'Под кодом появился образец: значение display в нём из двух частей. Поставь такое же и в своём правиле, потом нажми «Проверить».',
        'An example appeared under the code: the display value in it is made of two parts. Put the same kind of value in your rule, then tap Check.')
    ],
    no: L3("Qarang-chi: tugmalar hali bir xil o'lchamda yonma-yon turmayapti. Qoidadagi so'z boshqa bo'lishi kerak.",
      'Смотри: кнопки пока не стоят рядом одного размера. Слово в правиле должно быть другим.',
      'Look: the buttons aren’t sitting side by side at the same size yet. The word in the rule has to be different.'),
    block: L3("block bilan o'lchamlar ishladi, lekin tugmalar ustun bo'lib terilib qoldi. Bizga esa ular yonma-yon kerak.",
      'С block размеры заработали, но кнопки встали столбиком. А нужно рядом.',
      'With block the sizes work, but the buttons stacked in a column. They need to be side by side.'),
    none: L3("Tugmalar ko'rinmay qoldi: none butun elementni olib tashlaydi. Ular ko'rinib tursin.",
      'Кнопки не видно: none убирает элемент целиком. Пусть они будут видны.',
      'The buttons are gone: none removes the whole element. Keep them visible.'),
    drill: L3("endi zal tugmalarini ham to'g'rilang", 'теперь почини и кнопки залов', 'now fix the hall buttons too'),
    drillNo: L3("Zal tugmalari hali mitti. Ularning qoidasida ham aynan o'sha bitta so'z almashishi kerak.",
      'Кнопки залов пока крошечные. В их правиле тоже нужно заменить то же слово.',
      'The hall buttons are still tiny. The same word has to be swapped in their rule too.')
  },
  t2: {
    eyebrow: L3("Janrlar", 'Жанры', 'Genres'),
    say: L3("Janrlar sahifasida ham tugmalarga o'xshash belgilar bor, ular span tegiga o'ralgan. Qoralamada ularga sakson piksel kenglik yozilgan, lekin belgilar baribir har xil uzunlikda chiqyapti. Nimaga, deb o'ylaysiz? Ular yonma-yon tursin-u, kengligi bir xil bo'lsin: yetishmayotgan xususiyat bilan qiymatni qoidaga yozing.",
      'На странице жанров тоже есть метки, похожие на кнопки, они лежат в тегах span. В черновике им записана ширина восемьдесят пикселей, но метки всё равно разной длины. Как думаешь, почему? Пусть стоят рядом и будут одной ширины: впиши в правило недостающие свойство и значение.',
      'The genres page has button-like labels too, and they’re in span tags. The draft gives them a width of eighty pixels, but the labels still come out different lengths. Why do you think that is? Let them sit side by side and be the same width: write the missing property and value in the rule.'),
    ask: L3("Janr belgilarini bir xil kenglikda qiling", 'Сделай метки жанров одной ширины', 'Make the genre labels the same width'),
    ok: L3("Mana, width nihoyat ishga tushdi! Endi janrlar haqiqiy tugmalarga o'xshab qoldi.",
      'Огонь! Метки одинаковые и стоят рядом. Теперь width работает!',
      'Awesome! The labels are equal and side by side. Now width works!'),
    hints: [
      L3("Nega width ishlamayapti ekan? Esingizdami, span qaysi xil element edi: block elementmi yoki inline elementmi?",
        'Почему width не работает? span — какой элемент: block или inline?',
        'Why doesn’t width work? What kind of element is span: block or inline?'),
      L3("span inline element, shuning uchun width unga kor qilmaydi. display uchun shunday qiymat kerakki, element yonma-yon ham tursin, o'lchamni ham olsin. Bu qiymat ikki so'zdan yasalgan, o'rtasida chiziqcha turadi.",
        'span — строчный элемент, width на него не действует. Для display нужно значение, которое стоит рядом и принимает размер: два слова через чёрточку.',
        'span is an inline element, so width doesn’t work on it. display needs a value that sits side by side and accepts a size: two words joined by a dash.'),
      L3("Kenglik allaqachon yozib qo'yilgan, shuning uchun yetishmayotgani bitta narsa: display. Uni yozib, «Tekshirish»ni bosing. Kod tagidagi namunada ham xuddi shunday.",
        'Ширина уже написана, поэтому не хватает одной вещи: display. Впиши его и нажми «Проверить». В образце под кодом так же.',
        'The width is already written, so one thing is missing: display. Write it and tap Check. The example under the code does the same.')
    ],
    no: L3("Hechqisi yo'q, belgilar hali bir xil kenglikda yonma-yon turmayapti. inline elementga width kor qilmaydi, shuning uchun qoidaga display ham kerak.",
      'Ничего страшного, метки пока не стоят рядом одной ширины. На строчный элемент width не действует, поэтому в правило нужен ещё и display.',
      'No worries, the labels aren’t sitting side by side at the same width yet. width doesn’t work on an inline element, so the rule needs display too.'),
    block: L3("Kenglik ishladi-ku, lekin endi belgilar biri ostida biri tizilib qoldi. Bizga esa ular yonma-yon kerak.",
      'Ширина заработала, но метки встали друг под другом. А нужно рядом.',
      'The width works, but the labels stacked up. They need to be side by side.'),
    inline: L3("inline bilan width baribir ishlamaydi, belgilar oldingidek har xilligicha qoldi.",
      'С inline ширина не работает, метки так и остались разными.',
      'With inline, width doesn’t work, so the labels stayed different.'),
    none: L3("Iye, none bilan belgilar umuman g'oyib bo'ldi-ku! Ular ko'rinib tursin.",
      'С none метки совсем пропали. Пусть они будут видны.',
      'With none the labels disappeared. Keep them visible.'),
    drill: L3("endi seans tugmalarini ham bir xil kenglikda qiling", 'теперь сделай одной ширины и кнопки сеансов', 'now make the showtime buttons the same width too'),
    drillNo: L3("Seans tugmalari nega hali har xil? Ular yonma-yon turib, kenglikni ham olishi kerak: bunga inline-block yordam beradi.",
      'Почему кнопки сеансов всё ещё разные? Чтобы они стояли рядом и принимали ширину, напиши inline-block.',
      'Why are the showtime buttons still uneven? To make them sit side by side and take a width, write inline-block.')
  },
  t3: {
    eyebrow: L3("Chiptalar", 'Билеты', 'Tickets'),
    say: L3("Kassirning asosiy muammosi shu yerda: chiptalar sahifasi. Bu sahifaning kodini kassa oldidagi navbatda shoshib yozgandim va qoralamada qoldirgandim. Qarasam, ikki joyda adashibman. Brauzer tanimagan qiymatni tushunmaydi va o'tkazib yuboradi, shuning uchun seans tugmalari har xil, reklama esa yana chiqib turibdi. Ikkala buzilgan joyni topib, tuzating.",
      'Вот главная проблема кассира: страница билетов. Этот код я писал в спешке, стоя в очереди у кассы, и оставил в черновике, а в нём две поломки. Браузер незнакомые значения выбрасывает, поэтому кнопки сеансов разные, а реклама снова видна. Найди обе поломки и почини.',
      'Here’s the cashier’s main problem: the tickets page. I wrote this code in a hurry, standing in line at the ticket desk, and left it in my drafts, and it has two broken spots. The browser throws away values it doesn’t know, so the showtime buttons are uneven and the ad is showing again. Find and fix both.'),
    ask: L3("Ikkita buzilgan joyni toping va tuzating", 'Найди и почини две поломки', 'Find and fix the two broken spots'),
    ok: L3("Tuzaldi! Seans tugmalari teng bo'ldi, reklama esa yana yashirindi. Kassirning xabariga endi javob yozsa bo'ladi.",
      'Вот, починено! Кнопки одинаковые, реклама спрятана. Кассиру теперь можно отвечать.',
      'There, it’s fixed! The buttons are equal and the ad is hidden. Now we can answer the cashier.'),
    hints: [
      L3("Har bir qiymatni darsda o'rgangan so'zlarimiz bilan solishtirib chiqing: harfma-harf bir xilmi? display xususiyatida hidden degan qiymat bormidi o'zi?",
        'Сравни каждое значение со словами из урока: совпадают буква в букву? Есть ли у display слово hidden?',
        'Compare each value with the words from the lesson: do they match letter for letter? Does display have the word hidden?'),
      L3("Birinchi qoidada inline bilan block o'rtasida bo'sh joy emas, chiziqcha turishi kerak. Ikkinchisida esa elementni hidden emas, faqat none yashira oladi.",
        'В первом правиле между inline и block нужна чёрточка, а не пробел. Во втором прятать умеет не hidden, а только none.',
        'In the first rule, inline and block are joined by a dash, not a space. In the second, only none can hide an element, not hidden.'),
      L3("Qoida qisqa: brauzer faqat darsda o'rganilgan so'zlarni taniydi. Kod tagida ikkita sog' qoida turibdi, ularda qiymatlar to'g'ri yozilgan.",
        'Правило короткое: браузер знает только слова из урока. Под кодом два целых правила, в них значения записаны верно.',
        'The rule is short: the browser knows only the words from the lesson. Under the code there are two healthy rules with the values written right.')
    ],
    no: L3("Ikkala qoida ham hali ishlamayapti: seans tugmalari har xil, reklama esa ko'rinib turibdi. Har bir qiymatni darsdagi so'z bilan solishtirib ko'ring.",
      'Обе записи пока не работают: кнопки сеансов разные, а реклама видна. Сравни каждое значение со словом из урока.',
      'Neither rule works yet: the showtime buttons are uneven and the ad is showing. Compare each value with the word from the lesson.'),
    btn: L3("Seans tugmalari hamon teng emas. Ularga yonma-yon turadigan va kenglikni ham oladigan qiymat kerak, bu inline-block.",
      'Кнопки сеансов всё ещё разные. Им нужно значение, которое стоит рядом и берёт ширину: inline-block.',
      'The showtime buttons are still uneven. They need a value that sits side by side and takes a width: inline-block.'),
    ad: L3("Reklama haliyam ko'zga tashlanib turibdi. Uni faqat none yashira oladi.",
      'Реклама всё ещё видна. Спрятать её умеет только none.',
      'The ad is still visible. Only none can hide it.'),
    drill: L3("endi obuna xabarini yashiradigan qoidani tuzating", 'теперь почини правило, которое прячет плашку подписки', 'now fix the rule that hides the subscribe box'),
    drillNo: L3("display hidden degan so'zni bilmaydi, shuning uchun obuna xabari hali ham ko'rinyapti. Unga none kerak.",
      'У display нет слова hidden, поэтому плашка подписки всё ещё видна. Нужно none.',
      'display has no word hidden, so the subscribe box is still visible. You need none.')
  },
  t4: {
    eyebrow: L3("Mening kinoteatrim", 'Мой кинотеатр', 'My cinema'),
    say: L3("Chiptalar ham joyiga tushdi, seansga ulgurdik! Oxirgi sahifa sizniki: o'zingizning kinoteatringizning bosh sahifasi. Menyudagi havolalar bir xil kenglikdagi tugmalarga aylansin, ularga o'zingiz yoqtirgan fon rangini bering. Reklamani esa yashiring, uning klassi reklama. Nimalar tayyor bo'lganini oyna ostidagi ro'yxatdan kuzatib turasiz.",
      'Билеты на месте, на сеанс успели! Последняя страница твоя: главная страница твоего кинотеатра. Сделай ссылки меню кнопками одной ширины и дай им фон любимого цвета. А рекламу спрячь, её класс — reklama. Под окном видно, что уже готово.',
      'The tickets are in place, and we made it in time for the show! The last page is yours: the home page of your own cinema. Turn the menu links into buttons of the same width and give them your favorite background color. And hide the ad, its class is reklama. Under the window you can see what’s done.'),
    ask: L3("Menyuni tugmalar qiling, reklamani yashiring", 'Сделай меню из кнопок и спрячь рекламу', 'Make a button menu and hide the ad'),
    ok: L3("Ura! Kinoteatringiz eshiklarini ochsa bo'ladi: tugmalar tekis, reklamadan esa asar ham yo'q!",
      'Ура! Сайт твоего кинотеатра готов: кнопки ровные, рекламы нет!',
      'Hooray! Your cinema’s website is ready: neat buttons and no ads!'),
    hints: [
      L3("Sizga ikkita qoida kerak bo'ladi: biri havolalar uchun, ikkinchisi reklama uchun. Havolalar a teglarida turibdi, reklamaning klassi esa reklama.",
        'Нужны два правила: одно для ссылок, другое для рекламы. Ссылки — это теги a, а класс рекламы — reklama.',
        'You need two rules: one for the links, one for the ad. The links are a tags, and the ad’s class is reklama.'),
      L3("Havolalarning selektori a bo'ladi, ichiga display inline-block, width va background-color yozasiz. Reklamaning selektori nuqta bilan boshlanadi, keyin reklama so'zi keladi, display qiymati esa none bo'ladi.",
        'Для ссылок селектор a: display inline-block, width и background-color. Для рекламы селектор reklama с точкой, а значение — none.',
        'For the links, the selector is a: display inline-block, width and background-color. For the ad, the selector is reklama with a dot, and the value is none.'),
      L3("Oldin havolalar qoidasini yozing-da, «Tekshirish»ni bosing: ro'yxatdagi belgilar bittalab yonib boradi. Reklamani oxirida yashirasiz.",
        'Сначала напиши правило для ссылок и нажми «Проверить»: отметки в списке будут загораться по одной. Рекламу спрячешь в конце.',
        'First write the rule for the links and tap Check: the marks in the list will light up one by one. You hide the ad at the end.')
    ],
    gone: L3("Menyu butunlay yo'qolib qoldi, none shunday qiladi. Havolalar ko'rinib tursin: ularga inline-block yozing.",
      'Меню исчезло целиком, это сделал none. Ссылки должны быть видны: напиши inline-block.',
      'The whole menu disappeared, none does that. The links should be visible: write inline-block.'),
    block: L3("Tugmalar biri ostida biri tizilib qoldi. Ular yonma-yon tursin, buning uchun inline-block yozing.",
      'Кнопки встали друг под другом. Пусть стоят рядом: напиши inline-block.',
      'The buttons stacked up. Let them sit side by side: write inline-block.'),
    needIb: L3("Havolalar hali inline bo'lib turibdi, shuning uchun kenglik ularga ishlamaydi. a qoidasiga display inline-block qo'shing.",
      'Ссылки пока строчные, ширина на них не действует. Напиши для ссылок display inline-block.',
      'The links are still inline, so width doesn’t work on them. Write display inline-block for the links.'),
    needW: L3("Tugmalar hali har xil uzunlikda. Havolalarga width yozing: oldin son, keyin px.",
      'Кнопки пока разные: напиши для ссылок width, число и px.',
      'The buttons are still uneven: write width for the links, a number and px.'),
    needBg: L3("Endi tugmalarni o'zingizga yoqqan rangga bo'yang: background-color yozing.",
      'Дай кнопкам свой цвет: напиши background-color.',
      'Give the buttons your own color: write background-color.'),
    needAd: L3("Reklama hali ko'rinib turibdi-ku: reklama klassiga display none bering.",
      'Реклама всё ещё видна: напиши для класса reklama display none.',
      'The ad is still visible: write display none for the reklama class.')
  },
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Kinoteatrning hamma sahifasi yana joyida! Kassir haq edi, endi esa unga javob yozsa bo'ladi: tugmalar teng, reklama yo'q.",
        'Все страницы кинотеатра снова на месте! Кассир был прав, а теперь ему можно ответить: кнопки одинаковые, рекламы нет.',
        'All the cinema pages are back in place! The cashier was right, and now we can answer: equal buttons, no ad.') },
      { k: 'a', text: L3("inline-block elementni yonma-yon qoldiradi-yu, kenglik bilan balandlikni ham beradi. Menyuni shu tuzatdi.",
        'inline-block оставляет элемент рядом и даёт ему ширину и высоту. Меню починил он.',
        'inline-block keeps an element side by side and gives it a width and a height. It fixed the menu.') },
      { k: 'b', text: L3("Oddiy span yoki havolaga width kor qilmaydi. Janrlar sahifasida buni o'zingiz ko'rdingiz.",
        'На обычный span или ссылку width не действует. На странице жанров ты видел это сам.',
        'width doesn’t work on a plain span or link. You saw that yourself on the genres page.') },
      { k: 'c', text: L3("Chiptalar sahifasida ikkita buzilgan joyni topdingiz: chiziqchasiz yozilgan inline block va display bilmaydigan hidden so'zi.",
        'На странице билетов ты нашёл две поломки: inline block без чёрточки и hidden, которого у display нет.',
        'On the tickets page you found two broken spots: inline block without a dash, and hidden, which display doesn’t have.') },
      { k: 'd', text: L3("Oxirida o'z menyungizni yasadingiz: o'zingiz tanlagan kenglik va rang bilan, reklama esa yashirin.",
        'В конце ты собрал своё меню: с выбранной тобой шириной и цветом, а реклама спрятана.',
        'In the end you built your own menu: with the width and color you picked, and the ad hidden.') },
      { k: null, text: L3("Keyingi darsda Flexbox bilan tanishamiz: u elementlarni qatorga ham, ustunga ham bir zumda terib beradi. Kinoteatrga yana kelib turing!",
        'На следующем уроке познакомимся с Flexbox: он очень легко ставит элементы в ряд или в столбик. До встречи в кинотеатре!',
        'Next lesson we’ll meet Flexbox: it lines elements up in a row or a column very easily. See you at the cinema!') }
    ],
    roles: {
      a: L3("inline-block — yonma-yon va o'lcham", 'inline-block — рядом и с размером', 'inline-block — side by side, with size'),
      b: L3("span: width ishlamaydi", 'span: width не действует', 'span: width doesn’t work'),
      c: L3("tuzatish: inline-block, none", 'починка: inline-block, none', 'fixing: inline-block, none'),
      d: L3("o'z menyungiz", 'своё меню', 'your own menu')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
});
