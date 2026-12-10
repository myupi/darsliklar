// @jsp-dom
// =============================================================================
// ===== ПРАКТИКА 26 · «Tugma yonadi» · к теме 26 «Меняем классы и вид» =====
// ЗАМЫСЕЛ (10.12.2026). Коди хочет, чтобы кнопка «Boshlash» загорелась: пишет classList.add("gold") — ничего не меняется,
// потому что в style.css нет правила .gold. Ученик: имя класса из style.css в classList.add (рамка) → имя свойства в style
// (рамка: backgroundColor) → почини опечатку в имени класса (доп. — значение style без кавычек) → своя лавка: каждому товару
// циклом class sale и цвет кнопки через style (скрытая лавка с ещё одним товаром).
// =============================================================================
const META = {
  lessonId: 'javascript-14p2-dom-2',
  module: 'javascript-m1-osnovy',
  lessonTitle: { uz: "26-amaliyot. Tugma yonadi", ru: 'Практика 26. Кнопка загорается', en: 'Practice 26. The button lights up' }
};
const P26 = {
  start: L3("Boshlash", 'Начать', 'Start'),
  lv: L3("-daraja", '-й уровень', ' level'),
  hint: L3("Tanga yig'ing!", 'Собирай монеты!', 'Collect coins!'),
  shop: L3("Do'kon", 'Лавка', 'Shop'),
  items: [L3("Qilich", 'Меч', 'Sword'), L3("Qalqon", 'Щит', 'Shield'), L3("Kalit", 'Ключ', 'Key'), L3("Xarita", 'Карта', 'Map')],
  buy: L3("Sotib olish", 'Купить', 'Buy'),
  sale: L3("Bugun chegirma!", 'Сегодня скидка!', 'Sale today!')
};
const MENU = (pk) => ['<h1>Kodi Run</h1>', '<button id="start">' + pk(P26.start) + '</button>', '<button class="level">1' + pk(P26.lv) + '</button>', '<button class="level locked">2' + pk(P26.lv) + '</button>', '<p class="hint">' + pk(P26.hint) + '</p>'];
const MENU_CSS = ['button { padding: 6px 12px; border: 1px solid #ccc; border-radius: 6px; background: #f3f3f3; }', '.active { background: #FFD43B; border-color: #F59E0B; font-weight: bold; }', '.locked { opacity: 0.4; }'];
const SHOP = (n) => (pk) => ['<h1>' + pk(P26.shop) + '</h1>', '<p id="msg">' + pk(P26.sale) + '</p>', '<ul>'].concat(P26.items.slice(0, n).map((x) => '  <li class="item">' + pk(x) + '</li>'), ['</ul>', '<button id="buy">' + pk(P26.buy) + '</button>']);
const SHOP_CSS = ['button { padding: 6px 12px; border: 1px solid #ccc; border-radius: 6px; background: #f3f3f3; }', '.sale { background: #DCFCE7; color: #15803D; font-weight: bold; }'];
const Q_BTN = 'let btn = document.querySelector("#start");';
const p26Has = (R, sel, c) => R.cls(sel).indexOf(c) >= 0;
const p26Items = (R) => R.page.pg.nodes.filter((n) => dom4Toks(n.attr('class')).indexOf('item') >= 0);
const p26AllSale = (R) => { const a = p26Items(R); return a.length > 0 && a.every((n) => R.cls(n.ix).indexOf('sale') >= 0); };
const p26Bg = (R, sel) => /background(-color)?\s*:/.test(R.css(sel));

const PR = {
  file: 'script.js',
  run: jpDomRun,
  pages: {
    menu: { title: 'Kodi Run', html: MENU, css: MENU_CSS, showCss: true },
    shop: { title: P26.shop, html: SHOP(3), css: SHOP_CSS, showCss: true },
    shop4: { title: P26.shop, html: SHOP(4), css: SHOP_CSS, showCss: true }
  },
  page: 'menu',
  ownPage: 'shop',
  cssFirst: true,
  next: L3("Bosish: addEventListener", 'Клик: addEventListener', 'Clicks: addEventListener'),
  tabs: [
    { ico: 'star', c: '#F59E0B', name: L3("Class", 'Class', 'Class') },
    { ico: 'rocket', c: '#7C5CFA', name: L3("Rang", 'Цвет', 'Color') },
    { ico: 'key', c: '#0FA38E', name: L3("Tuzatish", 'Починка', 'Fix') },
    { ico: 'cart', c: '#FA4F28', name: L3("Do'kon", 'Лавка', 'Shop') }
  ],
  hook: { code: () => [Q_BTN, 'btn.classList.add("gold");'] },
  ownDefault: () => ['let items = document.querySelectorAll(".item");', 'for (let i = 0; i < items.length; i++) {', '  items[i].classList.add("sale");', '}', 'document.querySelector("#buy").style.backgroundColor = "gold";'].join('\n'),
  tasks: [
    // З1 · имя класса из style.css в classList.add.
    () => {
      const code = (v) => [Q_BTN, 'btn.classList.add("' + v + '");'].join('\n');
      return jpTask(1, {
        kind: 'slot-class-add', code0: code(''), answer: code('active'), ph: L3("class nomi", 'имя класса', 'class name'),
        goal: (R) => (p26Has(R, '#start', 'active') ? null : false),
        why: (R) => {
          if (R.err) return null;
          const c = R.cls('#start');
          if (c.indexOf('.active') >= 0) return C.t1.dot;
          if (c.some((x) => /^active$/i.test(x))) return C.t1.caseN;
          if (c.indexOf('locked') >= 0) return C.t1.locked;
          return C.t1.noRule;
        },
        sample: ['btn.classList.add("active");'],
        drill: (() => {
          const dc = (v) => ['let lv2 = document.querySelector(".locked");', 'lv2.classList.' + v + '("locked");'].join('\n');
          return { code0: dc(''), answer: dc('remove'), goal: (R) => (!R.err && R.cls('.locked').indexOf('locked') < 0 ? null : C.t1.drillNo) };
        })()
      });
    },
    // З2 · свойство style: backgroundColor (дефис в JS не пишут).
    () => {
      const code = (v) => [Q_BTN, 'btn.style.' + v + ' = "gold";'].join('\n');
      return jpTask(2, {
        kind: 'slot-style-prop', code0: code(''), answer: code('backgroundColor'), ph: L3("xossa", 'свойство', 'property'),
        goal: (R) => (!R.err && /background(-color)?\s*:\s*gold/.test(R.css('#start')) ? null : false),
        why: (R) => {
          const v = ((jpQuotes(R.code).split('\n')[1] || '').match(/^\s*btn\.style\.([\w-]*)/) || [])[1] || '';
          if (/-/.test(v) || /background\s*-\s*color/.test(R.code)) return C.t2.dash;
          if (R.err) return null;
          if (/^backgroundcolor$/i.test(v)) return C.t2.caseP;
          if (/(^|;\s*)color\s*:/.test(R.css('#start'))) return C.t2.color;
          return C.t2.no;
        },
        sample: ['btn.style.backgroundColor = "gold";'],
        drill: (() => {
          const dc = (v) => ['let hint = document.querySelector(".hint");', 'hint.style.' + v + ' = "24px";'].join('\n');
          return { code0: dc(''), answer: dc('fontSize'), goal: (R) => (!R.err && /font-size\s*:\s*24px/.test(R.css('.hint')) ? null : C.t2.drillNo) };
        })()
      });
    },
    // З3 · почини опечатку в имени класса: правила .activ нет, кнопка не меняется.
    () => {
      const body = (c) => [Q_BTN, 'let lv = document.querySelector(".level");', 'btn.classList.add("' + c + '");', 'lv.style.color = "green";'].join('\n');
      return jpTask(3, {
        kind: 'fix-class-name', show0: true, code0: body('activ'), answer: body('active'),
        goal: (R) => (p26Has(R, '#start', 'active') && /color\s*:\s*green/.test(R.css('.level')) ? null : false),
        why: (R) => {
          if (R.err) return null;
          if (!/color\s*:\s*green/.test(R.css('.level'))) return C.t3.lost;
          if (R.cls('#start').indexOf('.active') >= 0) return C.t3.dot;
          return C.t3.noRule;
        },
        sample: ['btn.classList.add("active");'],
        drill: (() => {
          const b = (v) => [Q_BTN, 'btn.style.color = ' + v + ';'].join('\n');
          return { show0: true, code0: b('gold'), answer: b('"gold"'), goal: (R) => (!R.err && /color\s*:\s*gold/.test(R.css('#start')) ? null : C.t3.drillNo) };
        })()
      });
    },
    // З4 · своя лавка: каждому товару class sale циклом, кнопке — цвет через style. Скрытая лавка с четырьмя товарами.
    (pk, store) => jpTask(4, {
      kind: 'own-class', big: true, page: 'shop', code0: '', answer: PR.ownDefault(pk),
      list: [
        { t: L3("tovarlar sale class ini oldi", 'товары получили class sale', 'the items got the sale class'), ok: (R) => !R.err && p26AllSale(R) },
        { t: L3("sikl bilan", 'циклом', 'with a loop'), ok: (R) => !R.err && /\bfor\s*\(/.test(R.src) && /querySelectorAll/.test(R.src) },
        { t: L3("tugma rangi style bilan", 'цвет кнопки через style', 'the button color via style'), ok: (R) => !R.err && p26Bg(R, '#buy') },
        { t: L3("yangi tovar ham yonadi", 'новый товар тоже загорается', 'a new item lights up too'), ok: (R) => !R.err && p26AllSale(R.on('shop4')) }
      ],
      goal: (R) => {
        if (R.err) return false;
        const a = p26Items(R);
        const got = a.filter((n) => R.cls(n.ix).indexOf('sale') >= 0).length;
        if (!got) return a.some((n) => R.cls(n.ix).indexOf('.sale') >= 0) ? C.t4.dot : C.t4.noSale;
        if (got < a.length) return /\bfor\s*\(/.test(R.src) ? C.t4.over : C.t4.noFor;
        if (!p26AllSale(R.on('shop4'))) return C.t4.byHand;
        if (!p26Bg(R, '#buy')) return /style\.background-/.test(R.src) ? C.t4.dash : C.t4.noStyle;
        return null;
      },
      sample: ['let items = document.querySelectorAll(".item");', 'for (let i = 0; i < items.length; i++) {', '  items[i].classList.add("sale");', '}', 'document.querySelector("#buy").style.backgroundColor = "gold";'],
      onSolved: (st) => store.set('myCode', st.code.trim())
    })
  ]
};

const C = {
  s1: {
    eyebrow: L3("Class", 'Class', 'Class'),
    say: L3("Salom! «Boshlash» tugmasi oltin rangda yonsin deyman. Unga gold degan class qo'shaman. Qani, ishga tushiring!",
      'Привет! Хочу, чтобы кнопка «Начать» загорелась золотом. Добавлю ей class gold. Запусти!',
      'Hi! I want the “Start” button to light up gold. I’ll add the class gold to it. Run it!'),
    broke: L3("Tugma o'zgarmadi! Konsolda xato ham yo'q.", 'Кнопка не изменилась! И ошибки в консоли нет.', 'The button didn’t change! And there’s no error in the console.'),
    done: L3("Sirini topdim: classList faqat nomni qo'shadi, ko'rinishni esa style.css dagi qoida beradi. style.css ga qarang: unda gold degan qoida yo'q, active va locked bor. Bitta element rangini tez o'zgartirish uchun style ham bor: btn nuqta style nuqta backgroundColor. To'rtta topshiriqda sinaymiz.",
      'Я понял секрет: classList только добавляет имя, а вид даёт правило в style.css. Посмотри в style.css: правила gold там нет, есть active и locked. А чтобы быстро поменять цвет одного элемента, есть style: btn точка style точка backgroundColor. Проверим в четырёх заданиях.',
      'I found the secret: classList only adds the name, and the look comes from a rule in style.css. Look at style.css: there’s no gold rule, but there are active and locked. And to quickly change the color of one element there’s style: btn dot style dot backgroundColor. Let’s try it in four tasks.'),
    ask: L3("«Ishga tushirish»ni bosing", 'Нажми «Запустить»', 'Tap “Run”'),
    askDone: L3("Tugmalarni yoqamiz", 'Зажжём кнопки', 'Let’s light up the buttons')
  },
  t1: {
    eyebrow: L3("Class", 'Class', 'Class'),
    say: L3("Boshlaymiz! style.css da tugmani yorqin qiladigan qoida bor. Uning nomini toping va ramkaga yozing. Qo'shtirnoq bor, nuqta kerak emas.",
      'Начнём! В style.css есть правило, которое делает кнопку яркой. Найди его имя и впиши в рамку. Кавычки уже есть, точка не нужна.',
      'Let’s start! style.css has a rule that makes a button bright. Find its name and type it in the box. The quotes are there, no dot needed.'),
    ask: L3("Ramkaga class nomini yozing", 'Впиши в рамку имя класса', 'Type the class name in the box'),
    ok: L3("Zo'r! Tugma yondi!", 'Отлично! Кнопка загорелась!', 'Great! The button lit up!'),
    hints: [
      L3("style.css dagi qoidalarga qarang: qaysi biri rangni yorqin qiladi?", 'Посмотри на правила в style.css: какое делает цвет ярким?', 'Look at the rules in style.css: which one makes the color bright?'),
      L3("Nuqtadan keyingi so'z: active.", 'Слово после точки: active.', 'The word after the dot: active.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    dot: L3("Nuqta faqat style.css dagi selektorda bo'ladi. classList ga nomning o'zi yoziladi.", 'Точка бывает только в селекторе в style.css. В classList пишут само имя.', 'The dot is only in the selector in style.css. classList takes just the name.'),
    caseN: L3("Harflar aniq shunday bo'lsin: kichik harflar bilan active.", 'Буквы должны быть точно такими: active маленькими буквами.', 'The letters must be exact: active in lowercase.'),
    locked: L3("locked tugmani xira qiladi. Bizga yorqin qiladigani kerak.", 'locked делает кнопку бледной. Нам нужна та, что делает яркой.', 'locked makes the button faded. We need the one that makes it bright.'),
    noRule: L3("Nom qo'shildi, lekin style.css da bunday qoida yo'q, shuning uchun tugma o'zgarmadi.", 'Имя добавилось, но в style.css нет такого правила, поэтому кнопка не изменилась.', 'The name was added, but style.css has no such rule, so the button didn’t change.'),
    drill: L3("ikkinchi darajani oching: locked ni olib tashlang", 'открой второй уровень: убери locked', 'unlock level two: remove locked'),
    drillNo: L3("Hali emas: classList ning olib tashlash buyrug'i.", 'Пока нет: команда classList, которая убирает.', 'Not yet: the classList command that removes.')
  },
  t2: {
    eyebrow: L3("Rang", 'Цвет', 'Color'),
    say: L3("Class ishladi! Endi boshqa yo'l: style bilan bitta elementga rang beramiz. CSS dagi background-color JavaScript da bir so'z bo'ladi: chiziqcha yo'q, ikkinchi so'z katta harf bilan. Ramkaga yozing.",
      'Class сработал! Теперь другой способ: через style дадим цвет одному элементу. CSS-свойство background-color в JavaScript пишется одним словом: без дефиса, второе слово с большой буквы. Впиши в рамку.',
      'The class worked! Now another way: give one element a color with style. The CSS property background-color is one word in JavaScript: no hyphen, the second word capitalized. Type it in the box.'),
    ask: L3("Ramkaga fon rangi xossasini yozing", 'Впиши в рамку свойство цвета фона', 'Type the background color property in the box'),
    ok: L3("Ajoyib! Tugma oltin bo'ldi!", 'Класс! Кнопка стала золотой!', 'Awesome! The button turned gold!'),
    hints: [
      L3("CSS da fon rangi qanday yoziladi? Endi uni bir so'z qiling.", 'Как в CSS пишется цвет фона? Теперь сделай из него одно слово.', 'How is background color written in CSS? Now make it one word.'),
      L3("background va Color: chiziqcha o'rniga katta C.", 'background и Color: вместо дефиса большая C.', 'background and Color: a capital C instead of the hyphen.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    dash: L3("JavaScript chiziqchani ayirish deb tushunadi. Chiziqchani olib tashlang, Color ni katta harf bilan yozing.", 'JavaScript понимает дефис как минус. Убери дефис, а Color напиши с большой буквы.', 'JavaScript reads the hyphen as minus. Remove it and write Color with a capital letter.'),
    caseP: L3("Tugma o'zgarmadi: C katta harf bo'lsin, backgroundColor.", 'Кнопка не изменилась: C должна быть большой, backgroundColor.', 'The button didn’t change: the C must be capital, backgroundColor.'),
    color: L3("Matn rangi o'zgardi. Bizga fon rangi kerak.", 'Поменялся цвет текста. Нам нужен цвет фона.', 'The text color changed. We need the background color.'),
    no: L3("Hali emas: tugma foni oltin bo'lsin.", 'Пока нет: фон кнопки должен стать золотым.', 'Not yet: the button’s background should be gold.'),
    drill: L3("maslahat matni kattaroq bo'lsin", 'пусть текст подсказки станет крупнее', 'make the hint text bigger'),
    drillNo: L3("Hali emas: font-size bir so'z bo'lib, fontSize.", 'Пока нет: font-size одним словом — fontSize.', 'Not yet: font-size as one word is fontSize.')
  },
  t3: {
    eyebrow: L3("Tuzatish", 'Починка', 'Fix'),
    say: L3("Ikkita usul tayyor! Bu kodda daraja tugmasi yashil bo'ladi, «Boshlash» esa yonmaydi. Konsolda xato yo'q. Kodni style.css bilan solishtiring va tuzating.",
      'Два способа готовы! В этом коде кнопка уровня становится зелёной, а «Начать» не загорается. Ошибки в консоли нет. Сравни код со style.css и почини.',
      'Two ways done! In this code the level button turns green, but “Start” doesn’t light up. No error in the console. Compare the code with style.css and fix it.'),
    ask: L3("«Boshlash» ham yonsin", 'Пусть загорится и «Начать»', 'Let “Start” light up too'),
    ok: L3("Mana bu ish! Bitta harf hammasini hal qildi!", 'Вот это да! Одна буква решила всё!', 'That’s it! One letter fixed everything!'),
    hints: [
      L3("Uchinchi qatordagi class nomini style.css dagi nom bilan solishtiring.", 'Сравни имя класса в третьей строке с именем в style.css.', 'Compare the class name on line three with the name in style.css.'),
      L3("active so'zining oxirida bitta harf yetishmaydi.", 'В слове active не хватает одной буквы в конце.', 'The word active is missing one letter at the end.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    lost: L3("Daraja tugmasi yashil bo'lmay qoldi: to'rtinchi qatorni oldingidek qoldiring.", 'Кнопка уровня перестала быть зелёной: оставь четвёртую строку как была.', 'The level button isn’t green anymore: keep line four as it was.'),
    dot: L3("Nuqta faqat style.css dagi selektorda bo'ladi. classList ga nomning o'zi yoziladi.", 'Точка бывает только в селекторе в style.css. В classList пишут само имя.', 'The dot is only in the selector in style.css. classList takes just the name.'),
    noRule: L3("Hali yonmadi: style.css da bunday nomli qoida yo'q. Harflarni solishtiring.", 'Всё ещё не горит: в style.css нет правила с таким именем. Сравни буквы.', 'Still not lit: style.css has no rule with that name. Compare the letters.'),
    drill: L3("bu yerda konsolda qizil yozuv", 'здесь в консоли красная строка', 'here the console shows a red line'),
    drillNo: L3("Hali emas: rang nomi matn, u qo'shtirnoqda bo'ladi.", 'Пока нет: имя цвета — текст, оно в кавычках.', 'Not yet: the color name is text, it goes in quotes.')
  },
  t4: {
    eyebrow: L3("Do'kon", 'Лавка', 'Shop'),
    say: L3("Hammasi ishlayapti! Endi do'kon: bugun chegirma. style.css da sale degan qoida tayyor. Har bir tovarga sikl bilan sale class ini qo'shing, «Sotib olish» tugmasiga esa style bilan fon rangi bering. Men yana bitta tovari bor do'konda ham sinayman.",
      'Всё работает! Теперь лавка: сегодня скидка. В style.css уже есть правило sale. Добавь циклом каждому товару class sale, а кнопке «Купить» дай цвет фона через style. Проверю и в лавке, где товаров на один больше.',
      'Everything works! Now the shop: there’s a sale today. style.css already has a sale rule. Add the sale class to every item with a loop, and give the “Buy” button a background color with style. I’ll test in a shop with one more item too.'),
    ask: L3("Tovarlarni va tugmani yoqing", 'Зажги товары и кнопку', 'Light up the items and the button'),
    ok: L3("Ura! Chegirma butun do'konda yonib turibdi!", 'Ура! Скидка горит по всей лавке!', 'Hooray! The sale is glowing all over the shop!'),
    hints: [
      L3("Oldin hamma tovarlarni ro'yxatga yig'ing, keyin sikl bilan har biriga class qo'shing.", 'Сначала собери все товары в список, потом циклом добавь каждому class.', 'First collect all the items into a list, then add a class to each with a loop.'),
      L3("querySelectorAll nuqta item, for sikli, ichida items[i] nuqta classList nuqta add. Keyin #buy ni toping va style nuqta backgroundColor.", 'querySelectorAll с .item, цикл for, внутри items[i] точка classList точка add. Потом найди #buy и style точка backgroundColor.', 'querySelectorAll with .item, a for loop with items[i] dot classList dot add inside. Then find #buy and use style dot backgroundColor.'),
      L3("Namunani o'zingizniki bilan yozing.", 'Напиши образец по-своему.', 'Write the example your own way.')
    ],
    noSale: L3("Tovarlar hali yonmadi: ularga sale class ini qo'shing.", 'Товары ещё не горят: добавь им class sale.', 'The items aren’t lit yet: add the sale class to them.'),
    dot: L3("Nuqta faqat style.css dagi selektorda bo'ladi. classList ga nomning o'zi yoziladi.", 'Точка бывает только в селекторе в style.css. В classList пишут само имя.', 'The dot is only in the selector in style.css. classList takes just the name.'),
    noFor: L3("Faqat bitta tovar yondi. Hammasi uchun sikl kerak.", 'Загорелся только один товар. Для всех нужен цикл.', 'Only one item lit up. You need a loop for all of them.'),
    over: L3("Hamma tovar yonmadi: sikl shartini tekshiring, ro'yxat uzunligi.", 'Загорелись не все товары: проверь условие цикла, длина списка.', 'Not all items lit up: check the loop condition, the list length.'),
    byHand: L3("Yangi tovar qo'shilganda u yonmadi: shartda son qo'lda yozilgan. length dan oling.", 'Новый товар не загорелся: число в условии написано руками. Бери его из length.', 'The new item didn’t light up: the number in the condition was typed by hand. Take it from length.'),
    dash: L3("JavaScript chiziqchani ayirish deb tushunadi: backgroundColor deb yozing.", 'JavaScript понимает дефис как минус: пиши backgroundColor.', 'JavaScript reads the hyphen as minus: write backgroundColor.'),
    noStyle: L3("«Sotib olish» tugmasiga style bilan fon rangi bering.", 'Дай кнопке «Купить» цвет фона через style.', 'Give the “Buy” button a background color with style.'),
    no: L3("Do'kon hali tayyor emas: ro'yxatga qarang.", 'Лавка пока не готова: посмотри на чек-лист.', 'The shop isn’t ready yet: check the checklist.')
  },
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Endi JavaScript sahifa ko'rinishini o'zgartiradi!", 'Теперь JavaScript меняет вид страницы!', 'Now JavaScript changes how the page looks!') },
      { k: 'a', text: L3("classList nom qo'shadi yoki olib tashlaydi.", 'classList добавляет или убирает имя.', 'classList adds or removes a name.') },
      { k: 'b', text: L3("Ko'rinishni style.css dagi qoida beradi.", 'Вид даёт правило в style.css.', 'The look comes from the rule in style.css.') },
      { k: 'c', text: L3("style esa bitta xossani to'g'ridan-to'g'ri o'zgartiradi.", 'А style меняет одно свойство напрямую.', 'And style changes one property directly.') },
      { k: null, text: L3("Keyingi darsda tugmalar bosilishiga javob beramiz: addEventListener. Ko'rishguncha!", 'На следующем уроке будем отвечать на нажатия кнопок: addEventListener. До встречи!', 'Next lesson we’ll respond to button clicks: addEventListener. See you!') }
    ],
    roles: {
      a: L3("classList.add(\"active\")", 'classList.add("active")', 'classList.add("active")'),
      b: L3(".active { … }", '.active { … }', '.active { … }'),
      c: L3("style.backgroundColor", 'style.backgroundColor', 'style.backgroundColor')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
};
