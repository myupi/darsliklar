// @jsp-dom
// =============================================================================
// ===== ПРАКТИКА 25 · «Do'kon tablosi» · к теме 25 «Меняем текст на странице» =====
// ЗАМЫСЕЛ (10.12.2026). Коди продал щит: монет стало 60, а табло лавки всё пишет 50 — код кладёт новый текст в коробку
// coinsEl, а не на страницу. Ученик: textContent в записи (рамка) → значение из коробки "Tangalar: " + coins (рамка;
// скрытые монеты 120) → почини запись без textContent (доп. — селектор с опечаткой: красная ошибка null) → своя карточка
// героя: три элемента получают текст из объекта hero (скрытый герой с другими значениями).
// =============================================================================
const META = {
  lessonId: 'javascript-14p1-dom-2',
  module: 'javascript-m1-osnovy',
  lessonTitle: { uz: "25-amaliyot. Do'kon tablosi", ru: 'Практика 25. Табло лавки', en: 'Practice 25. The shop board' }
};
const P25 = {
  shop: L3("Do'kon", 'Лавка', 'Shop'),
  coins: L3("Tangalar: ", 'Монеты: ', 'Coins: '),
  none: L3("Xarid yo'q", 'Покупок нет', 'No purchases'),
  sold: L3("Qalqon sotildi!", 'Щит продан!', 'Shield sold!'),
  buy: L3("Sotib olish", 'Купить', 'Buy'),
  card: L3("Qahramon", 'Герой', 'Hero'),
  lv: L3("Daraja: ", 'Уровень: ', 'Level: '),
  pw: L3("Kuch: ", 'Сила: ', 'Power: ')
};
const SHOP = (pk) => ['<h1>' + pk(P25.shop) + '</h1>', '<p id="coins">' + pk(P25.coins) + '50</p>', '<p id="msg">' + pk(P25.none) + '</p>', '<button id="buy">' + pk(P25.buy) + '</button>'];
const CARD = (pk) => ['<h1 id="name">?</h1>', '<p id="level">' + pk(P25.lv) + '?</p>', '<p id="power">' + pk(P25.pw) + '?</p>'];
const Q_COINS = 'let coinsEl = document.querySelector("#coins");';
const HERO = 'let hero = { name: "Kodi", level: 3, power: 7 };';

const PR = {
  file: 'script.js',
  run: jpDomRun,
  pages: {
    shop: { title: P25.shop, html: SHOP },
    card: { title: P25.card, html: CARD }
  },
  page: 'shop',
  ownPage: 'card',
  ownPre: () => [HERO],
  next: L3("Klasslar va ko'rinishni o'zgartiramiz", 'Меняем классы и вид', 'Changing classes and looks'),
  tabs: [
    { ico: 'doc', c: '#7C5CFA', name: L3("Matn", 'Текст', 'Text') },
    { ico: 'coin', c: '#F59E0B', name: L3("Tangalar", 'Монеты', 'Coins') },
    { ico: 'cart', c: '#0FA38E', name: L3("Xarid", 'Покупка', 'Purchase') },
    { ico: 'star', c: '#FA4F28', name: L3("Kartochka", 'Карточка', 'Card') }
  ],
  hook: { code: (pk) => ['let coins = 60;', Q_COINS, 'coinsEl = "' + pk(P25.coins) + '" + coins;'] },
  ownDefault: (pk) => ['document.querySelector("#name").textContent = hero.name;', 'document.querySelector("#level").textContent = "' + pk(P25.lv) + '" + hero.level;', 'document.querySelector("#power").textContent = "' + pk(P25.pw) + '" + hero.power;'].join('\n'),
  tasks: [
    // З1 · textContent в записи: «Tangalar: 60» на странице.
    (pk) => {
      const code = (v) => [Q_COINS, 'coinsEl.' + v + ' = "' + pk(P25.coins) + '60";'].join('\n');
      const want = pk(P25.coins) + '60';
      return jpTask(1, {
        kind: 'slot-text-prop', code0: code(''), answer: code('textContent'), ph: L3("xossa", 'свойство', 'property'),
        wantPage: [{ sel: '#coins', text: want }],
        goal: (R) => (R.txt('#coins') === want ? null : false),
        why: (R) => {
          if (R.err) return null;
          const v = ((jpQuotes(R.code).split('\n')[1] || '').match(/^\s*coinsEl\.(\w*)/) || [])[1] || '';
          if (/^textcontent$/i.test(v)) return C.t1.caseP;
          if (/^value$/.test(v)) return C.t1.value;
          if (/^text$/.test(v)) return C.t1.text;
          return C.t1.no;
        },
        sample: ['coinsEl.textContent = "' + pk(P25.coins) + '60";'],
        drill: (() => {
          const dc = (v) => ['let msg = document.querySelector("#msg");', 'msg.' + v + ' = "' + pk(P25.sold) + '";'].join('\n');
          return { code0: dc(''), answer: dc('textContent'), wantPage: [{ sel: '#msg', text: pk(P25.sold) }], goal: (R) => (R.txt('#msg') === pk(P25.sold) ? null : C.t1.drillNo) };
        })()
      });
    },
    // З2 · значение из коробки: "Tangalar: " + coins. Скрытые монеты 120.
    (pk) => {
      const C0 = 'let coins = 60;';
      const code = (v) => [C0, Q_COINS, 'coinsEl.textContent = ' + v + ';'].join('\n');
      const want = pk(P25.coins) + '60';
      return jpTask(2, {
        kind: 'slot-text-value', code0: code(''), answer: code('"' + pk(P25.coins) + '" + coins'), ph: L3("matn va tangalar", 'текст и монеты', 'text and coins'),
        wantPage: [{ sel: '#coins', text: want }],
        goal: (R) => (R.txt('#coins') === want && R.with([[C0, 'let coins = 120;']]).txt('#coins') === pk(P25.coins) + '120' ? null : false),
        why: (R) => {
          if (R.err) return null;
          const t = String(R.txt('#coins'));
          if (t === '60') return C.t2.noText;
          if (/coins$/.test(t)) return C.t2.quoted;
          if (t === want) return C.t2.byHand;
          if (new RegExp(pk(P25.coins).trim() + '\\S').test(t)) return C.t2.space;
          return C.t2.no;
        },
        sample: ['coinsEl.textContent = "' + pk(P25.coins) + '" + coins;'],
        drill: (() => {
          const N = 'let item = "' + pk(L3("Qalqon", 'Щит', 'Shield')) + '";';
          const dc = (v) => [N, 'let msg = document.querySelector("#msg");', 'msg.textContent = ' + v + ';'].join('\n');
          const w = pk(L3("Sotildi: Qalqon", 'Продано: Щит', 'Sold: Shield'));
          const pre = pk(L3("Sotildi: ", 'Продано: ', 'Sold: '));
          return { code0: dc(''), answer: dc('"' + pre + '" + item'), wantPage: [{ sel: '#msg', text: w }],
            goal: (R) => (R.txt('#msg') === w && R.with([[N, 'let item = "Zzz";']]).txt('#msg') === pre + 'Zzz' ? null : C.t2.drillNo) };
        })()
      });
    },
    // З3 · почини запись в коробку вместо страницы. Скрытые монеты 120. Доп. — опечатка в селекторе (null).
    (pk) => {
      const C0 = 'let coins = 60;';
      const body = (x) => [C0, Q_COINS, 'let msg = document.querySelector("#msg");', x + ' = "' + pk(P25.coins) + '" + coins;', 'msg.textContent = "' + pk(P25.sold) + '";'].join('\n');
      const want = pk(P25.coins) + '60';
      return jpTask(3, {
        kind: 'fix-text-box', show0: true, code0: body('coinsEl'), answer: body('coinsEl.textContent'),
        wantPage: [{ sel: '#coins', text: want }, { sel: '#msg', text: pk(P25.sold) }],
        goal: (R) => (R.txt('#coins') === want && R.txt('#msg') === pk(P25.sold) && R.with([[C0, 'let coins = 120;']]).txt('#coins') === pk(P25.coins) + '120' ? null : false),
        why: (R) => {
          if (R.err) return null;
          if (R.txt('#coins') === pk(P25.coins) + '50') return C.t3.box;
          if (R.txt('#msg') !== pk(P25.sold)) return C.t3.lost;
          if (R.txt('#coins') === want) return C.t3.byHand;
          return C.t3.no;
        },
        sample: ['coinsEl.textContent = "' + pk(P25.coins) + '" + coins;'],
        drill: (() => {
          const b = (s) => ['let msg = document.querySelector("' + s + '");', 'msg.textContent = "' + pk(P25.sold) + '";'].join('\n');
          return { show0: true, code0: b('#mesage'), answer: b('#msg'), wantPage: [{ sel: '#msg', text: pk(P25.sold) }], goal: (R) => (R.txt('#msg') === pk(P25.sold) ? null : C.t3.drillNo) };
        })()
      });
    },
    // З4 · своя карточка: три элемента получают текст из объекта hero (скрытый герой — другие значения).
    (pk, store) => jpTask(4, {
      kind: 'own-text', big: true, page: 'card', pre: [HERO], code0: '', answer: PR.ownDefault(pk),
      list: [
        { t: L3("ism sahifada", 'имя на странице', 'the name on the page'), ok: (R) => !R.err && R.txt('#name') === 'Kodi' },
        { t: L3("daraja sahifada", 'уровень на странице', 'the level on the page'), ok: (R) => !R.err && /\b3\b/.test(String(R.txt('#level'))) },
        { t: L3("kuch sahifada", 'сила на странице', 'the power on the page'), ok: (R) => !R.err && /\b7\b/.test(String(R.txt('#power'))) },
        { t: L3("hammasi hero dan olingan", 'всё взято из hero', 'all taken from hero'), ok: (R) => !R.err && p25Own(R) }
      ],
      goal: (R) => {
        if (R.err) return false;
        if (!/textContent|innerText/.test(R.src)) return C.t4.noText;
        if (R.txt('#name') !== 'Kodi' || !/\b3\b/.test(String(R.txt('#level'))) || !/\b7\b/.test(String(R.txt('#power')))) return C.t4.missing;
        if (!p25Own(R)) return C.t4.byHand;
        return null;
      },
      sample: ['let nameEl = document.querySelector("#name");', 'nameEl.textContent = hero.name;', '...'],
      onSolved: (st) => store.set('myCode', st.code.trim())
    })
  ]
};
// Карточка берёт значения из hero: с другим героем на странице другие значения.
function p25Own(R) {
  const H = R.with([[HERO, 'let hero = { name: "Zara", level: 8, power: 42 };']]);
  return !H.err && H.txt('#name') === 'Zara' && /\b8\b/.test(String(H.txt('#level'))) && /\b42\b/.test(String(H.txt('#power')));
}

const C = {
  s1: {
    eyebrow: L3("Matn", 'Текст', 'Text'),
    say: L3("Salom! Qalqonni sotdim, endi menda oltmish tanga. Tablodagi yozuvni yangilayman. Qani, ishga tushiring!",
      'Привет! Я продал щит, теперь у меня шестьдесят монет. Обновлю надпись на табло. Запусти!',
      'Hi! I sold my shield, now I have sixty coins. I’ll update the board. Run it!'),
    broke: L3("Tabloda hamon 50! Sahifa o'zgarmadi.", 'На табло всё ещё 50! Страница не изменилась.', 'The board still says 50! The page didn’t change.'),
    done: L3("Yangi matnni coinsEl qutisiga solib qo'yibman, element esa qutidan chiqib ketdi. Sahifadagi matnni o'zgartirish uchun elementning textContent xossasiga yozamiz: coinsEl nuqta textContent teng yangi matn. To'rtta topshiriqda shuni mashq qilamiz.",
      'Я положил новый текст в коробку coinsEl, и элемент из коробки пропал. Чтобы поменять текст на странице, пишем в свойство элемента textContent: coinsEl точка textContent равно новый текст. Потренируемся в четырёх заданиях.',
      'I put the new text into the coinsEl box, and the element dropped out of the box. To change the text on the page, write into the element’s textContent property: coinsEl dot textContent equals the new text. Let’s practise in four tasks.'),
    silent: L3("Konsol bo'sh: kod sahifani o'zgartirishi kerak edi", 'Консоль пуста: код должен был менять страницу', 'The console is empty: the code was supposed to change the page'),
    ask: L3("«Ishga tushirish»ni bosing", 'Нажми «Запустить»', 'Tap “Run”'),
    askDone: L3("Sahifa matnini o'zgartiramiz", 'Поменяем текст страницы', 'Let’s change the page’s text')
  },
  t1: {
    eyebrow: L3("Matn", 'Текст', 'Text'),
    say: L3("Boshlaymiz! Tabloda «Tangalar: 60» yozilsin. Element qaysi xossaga yozilsa, sahifadagi matn o'zgaradi? Ramkaga xossa nomini yozing.",
      'Начнём! На табло должно быть «Монеты: 60». В какое свойство элемента писать, чтобы поменялся текст на странице? Впиши имя свойства в рамку.',
      'Let’s start! The board should say “Coins: 60”. Which property of the element changes the text on the page? Type the property name in the box.'),
    ask: L3("Ramkaga matn xossasini yozing", 'Впиши в рамку свойство текста', 'Type the text property in the box'),
    ok: L3("Zo'r! Tablo yangilandi!", 'Отлично! Табло обновилось!', 'Great! The board is updated!'),
    hints: [
      L3("Elementning ichidagi matn qaysi xossada turadi?", 'В каком свойстве лежит текст внутри элемента?', 'Which property holds the text inside an element?'),
      L3("text va Content, ikkinchi so'z katta harf bilan.", 'text и Content, второе слово с большой буквы.', 'text and Content, the second word with a capital letter.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    caseP: L3("Sahifa o'zgarmadi: harflar aniq shunday bo'lsin, textContent, C katta harf.", 'Страница не изменилась: буквы должны быть точно такими, textContent, C — большая.', 'The page didn’t change: the letters must be exact, textContent with a capital C.'),
    value: L3("value maydonlar uchun. Oddiy matn uchun textContent.", 'value — для полей ввода. Для обычного текста — textContent.', 'value is for input fields. For ordinary text, textContent.'),
    text: L3("Sahifa o'zgarmadi: xossa nomi to'liq bo'lsin, textContent.", 'Страница не изменилась: имя свойства целиком, textContent.', 'The page didn’t change: write the full property name, textContent.'),
    no: L3("Hali emas: tabloda «Tangalar: 60» bo'lsin.", 'Пока нет: на табло должно быть «Монеты: 60».', 'Not yet: the board should say “Coins: 60”.'),
    drill: L3("pastdagi yozuvni «Qalqon sotildi!» qiling", 'сделай нижнюю надпись «Щит продан!»', 'make the bottom text “Shield sold!”'),
    drillNo: L3("Hali emas: msg nuqta textContent.", 'Пока нет: msg точка textContent.', 'Not yet: msg dot textContent.')
  },
  t2: {
    eyebrow: L3("Tangalar", 'Монеты', 'Coins'),
    say: L3("Tablo ishlayapti! Lekin 60 ni qo'lda yozdik. Endi son coins qutisidan kelsin: matn plyus coins. Men 120 tanga bilan ham sinayman.",
      'Табло работает! Но 60 мы написали руками. Теперь пусть число берётся из коробки coins: текст плюс coins. Проверю и со 120 монетами.',
      'The board works! But we typed 60 by hand. Now let the number come from the coins box: the text plus coins. I’ll test with 120 coins too.'),
    ask: L3("Ramkaga matn va coins ni yozing", 'Впиши в рамку текст и coins', 'Type the text and coins in the box'),
    ok: L3("Ajoyib! Tangalar qancha bo'lsa, tablo shuni ko'rsatadi!", 'Класс! Сколько монет — столько и на табло!', 'Awesome! However many coins there are, the board shows it!'),
    hints: [
      L3("Tabloda nima yozilishi kerak: «Tangalar: » va son. Son qaysi qutida?", 'Что должно быть на табло: «Монеты: » и число. В какой коробке число?', 'What should the board say: “Coins: ” and a number. Which box holds the number?'),
      L3("Qo'shtirnoqda matn, plyus, qo'shtirnoqsiz coins.", 'Текст в кавычках, плюс, coins без кавычек.', 'The text in quotes, plus, coins without quotes.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    noText: L3("Faqat son chiqdi. Oldiga «Tangalar: » matnini qo'shing.", 'Вышло только число. Добавь впереди текст «Монеты: ».', 'Only the number came out. Add the text “Coins: ” in front.'),
    quoted: L3("Tabloda coins so'zi chiqdi: qo'shtirnoq ichida bu matn. coins ni qo'shtirnoqdan chiqaring.", 'На табло вышло слово coins: в кавычках это текст. Вынеси coins из кавычек.', 'The board shows the word coins: in quotes it’s text. Take coins out of the quotes.'),
    space: L3("Matn va son yopishib qoldi: ikki nuqtadan keyin bo'sh joy.", 'Текст и число слиплись: после двоеточия нужен пробел.', 'The text and number stuck together: add a space after the colon.'),
    byHand: L3("Bu safar to'g'ri, 120 tangada yo'q: son qo'lda yozilgan.", 'Сейчас верно, а со 120 монетами нет: число написано руками.', 'Right this time, but not with 120 coins: the number was typed by hand.'),
    no: L3("Hali emas: tabloda «Tangalar: 60» bo'lsin.", 'Пока нет: на табло должно быть «Монеты: 60».', 'Not yet: the board should say “Coins: 60”.'),
    drill: L3("pastda sotilgan narsa yozilsin", 'пусть внизу будет проданная вещь', 'let the bottom show the sold item'),
    drillNo: L3("Hali emas: matn plyus item.", 'Пока нет: текст плюс item.', 'Not yet: the text plus item.')
  },
  t3: {
    eyebrow: L3("Xarid", 'Покупка', 'Purchase'),
    say: L3("Ikkita sahifa tayyor! Bu kod tabloni va pastdagi yozuvni yangilashi kerak. Pastki yozuv o'zgaradi, tablo esa yo'q. Qaysi qator sahifaga yozmayapti? Tuzating.",
      'Две страницы готовы! Этот код должен обновить табло и нижнюю надпись. Надпись меняется, а табло нет. Какая строка не пишет на страницу? Почини.',
      'Two pages done! This code should update the board and the bottom text. The text changes, but the board doesn’t. Which line isn’t writing to the page? Fix it.'),
    ask: L3("Tablo ham yangilansin", 'Пусть обновится и табло', 'Let the board update too'),
    ok: L3("Mana bu ish! Ikkala yozuv ham yangi!", 'Вот это да! Обе надписи новые!', 'That’s it! Both texts are new!'),
    hints: [
      L3("To'rtinchi va beshinchi qatorni solishtiring: farqi nimada?", 'Сравни четвёртую и пятую строки: в чём разница?', 'Compare the fourth and fifth lines: what’s the difference?'),
      L3("coinsEl dan keyin nuqta va textContent qo'shing.", 'После coinsEl добавь точку и textContent.', 'After coinsEl, add a dot and textContent.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    box: L3("Tablo hamon 50: matn qutiga tushdi, sahifaga emas. Elementning textContent iga yozing.", 'На табло всё ещё 50: текст попал в коробку, а не на страницу. Пиши в textContent элемента.', 'The board still says 50: the text went into the box, not onto the page. Write into the element’s textContent.'),
    lost: L3("Pastki yozuv o'zgarmay qoldi: beshinchi qatorni oldingidek qoldiring.", 'Нижняя надпись не изменилась: оставь пятую строку как была.', 'The bottom text didn’t change: keep the fifth line as it was.'),
    byHand: L3("Bu safar to'g'ri, boshqa tangalarda yo'q: son qo'lda yozilgan.", 'Сейчас верно, с другими монетами нет: число написано руками.', 'Right this time, not with other coins: the number was typed by hand.'),
    no: L3("Hali emas: tabloda «Tangalar: 60» bo'lsin.", 'Пока нет: на табло должно быть «Монеты: 60».', 'Not yet: the board should say “Coins: 60”.'),
    drill: L3("bu yerda konsol qizil yozuv beradi", 'здесь консоль даёт красную строку', 'here the console gives a red line'),
    drillNo: L3("Hali emas: id ni index.html bilan solishtiring.", 'Пока нет: сверь id с index.html.', 'Not yet: check the id against index.html.')
  },
  t4: {
    eyebrow: L3("Kartochka", 'Карточка', 'Card'),
    say: L3("Do'kon tayyor! Endi qahramon kartochkasi: unda uchta savol belgisi bor. hero obyekti tayyor. Har bir elementni toping va unga hero dan qiymat yozing: ism, daraja va kuch. Men boshqa qahramon bilan ham sinayman.",
      'Лавка готова! Теперь карточка героя: в ней три знака вопроса. Объект hero уже есть. Найди каждый элемент и запиши в него значение из hero: имя, уровень и силу. Проверю и с другим героем.',
      'The shop is done! Now the hero card: it has three question marks. The hero object is ready. Find each element and write a value from hero into it: the name, the level and the power. I’ll test with another hero too.'),
    ask: L3("Kartochkani hero bilan to'ldiring", 'Заполни карточку из hero', 'Fill the card from hero'),
    ok: L3("Ura! Kartochka tayyor va har qanday qahramonga mos!", 'Ура! Карточка готова и подходит любому герою!', 'Hooray! The card is ready and fits any hero!'),
    hints: [
      L3("index.html faylidagi uchta id: name, level, power. hero da qaysi xossalar bor?", 'Три id в index.html: name, level, power. Какие свойства есть в hero?', 'Three ids in index.html: name, level, power. Which properties does hero have?'),
      L3("Har bir element uchun: querySelector panjara va id bilan, keyin nuqta textContent teng hero nuqta xossa.", 'Для каждого элемента: querySelector с решёткой и id, потом точка textContent равно hero точка свойство.', 'For each element: querySelector with a hash and the id, then dot textContent equals hero dot property.'),
      L3("Namunani davom ettiring.", 'Продолжи образец.', 'Continue the example.')
    ],
    noText: L3("Sahifaga yozish uchun textContent kerak.", 'Чтобы писать на страницу, нужен textContent.', 'To write on the page, you need textContent.'),
    missing: L3("Kartochkada hali savol belgisi bor: uchala element to'lsin.", 'На карточке ещё есть знак вопроса: заполни все три элемента.', 'There’s still a question mark on the card: fill all three elements.'),
    byHand: L3("Boshqa qahramon bilan kartochka o'zgarmadi: qiymatlar qo'lda yozilgan. hero nuqta xossani oling.", 'С другим героем карточка не изменилась: значения написаны руками. Бери hero точка свойство.', 'With another hero the card didn’t change: the values were typed by hand. Use hero dot property.'),
    no: L3("Kartochka hali tayyor emas: ro'yxatga qarang.", 'Карточка пока не готова: посмотри на чек-лист.', 'The card isn’t ready yet: check the checklist.')
  },
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Endi JavaScript sahifadagi matnni o'zgartiradi!", 'Теперь JavaScript меняет текст на странице!', 'Now JavaScript changes text on the page!') },
      { k: 'a', text: L3("Oldin elementni topamiz.", 'Сначала находим элемент.', 'First we find the element.') },
      { k: 'b', text: L3("Keyin uning textContent iga yangi matn yozamiz.", 'Потом пишем новый текст в его textContent.', 'Then we write new text into its textContent.') },
      { k: 'c', text: L3("Qutiga yozsak, sahifa o'zgarmaydi.", 'Если писать в коробку, страница не меняется.', 'Writing into the box doesn’t change the page.') },
      { k: null, text: L3("Keyingi darsda elementlarning ko'rinishini o'zgartiramiz: klasslar va style. Ko'rishguncha!", 'На следующем уроке будем менять вид элементов: классы и style. До встречи!', 'Next lesson we’ll change how elements look: classes and style. See you!') }
    ],
    roles: {
      a: L3("querySelector(\"#coins\")", 'querySelector("#coins")', 'querySelector("#coins")'),
      b: L3("el.textContent — sahifadagi matn", 'el.textContent — текст на странице', 'el.textContent — text on the page'),
      c: L3("coinsEl — faqat quti", 'coinsEl — только коробка', 'coinsEl — just the box')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
};
