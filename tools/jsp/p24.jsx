// @jsp-dom
// =============================================================================
// ===== ПРАКТИКА 24 · «Darajalar» · к теме 24 «DOM: querySelectorAll» =====
// ЗАМЫСЕЛ (10.12.2026). Коди собирает все кнопки уровней querySelectorAll("level") — консоль пишет NodeList []: без точки
// это имя тега, список пустой. Ученик: селектор class в querySelectorAll, вывод length (рамка) → условие цикла по списку
// (рамка; скрытая страница из пяти уровней) → почини querySelector вместо querySelectorAll (доп. — селектор без точки)
// → своя лавка: собрать товары списком, вывести их число и каждый в цикле (скрытая лавка с ещё одним товаром).
// =============================================================================
const META = {
  lessonId: 'javascript-13p2-dom-1',
  module: 'javascript-m1-osnovy',
  lessonTitle: { uz: "24-amaliyot. Darajalar", ru: 'Практика 24. Список уровней', en: 'Practice 24. The level list' }
};
const P24 = {
  levels: L3("Darajalar", 'Уровни', 'Levels'),
  back: L3("Orqaga", 'Назад', 'Back'),
  tip: L3("Darajani tanlang", 'Выбери уровень', 'Pick a level'),
  shop: L3("Do'kon", 'Лавка', 'Shop'),
  items: [L3("Qilich", 'Меч', 'Sword'), L3("Qalqon", 'Щит', 'Shield'), L3("Kalit", 'Ключ', 'Key'), L3("Xarita", 'Карта', 'Map')],
  buy: L3("Sotib olish", 'Купить', 'Buy'),
  count: L3("Darajalar: ", 'Уровней: ', 'Levels: '),
  goods: L3("Tovarlar: ", 'Товаров: ', 'Items: ')
};
const LV = (n) => (pk) => ['<h1>' + pk(P24.levels) + '</h1>'].concat(Array.from({ length: n }, (x, i) => '<button class="level">' + (i + 1) + '</button>'), ['<button class="back">' + pk(P24.back) + '</button>', '<p class="tip">' + pk(P24.tip) + '</p>']);
const SHOP = (n) => (pk) => ['<h1>' + pk(P24.shop) + '</h1>', '<ul>'].concat(P24.items.slice(0, n).map((x) => '  <li class="item">' + pk(x) + '</li>'), ['</ul>', '<button id="buy">' + pk(P24.buy) + '</button>']);
// Элементы-строки консоли.
const p24Lv = (i) => '<button class="level">' + i + '</button>';
const p24Els = (R) => R.out.filter((x) => /^</.test(String(x)));
const p24QA = (R) => ((R.tr && R.tr.dom) || []).filter((e) => e.m === 'querySelectorAll');

const PR = {
  file: 'script.js',
  run: jpDomRun,
  showFound: true,
  pages: {
    lv3: { title: P24.levels, html: LV(3) },
    lv5: { title: P24.levels, html: LV(5) },
    shop: { title: P24.shop, html: SHOP(3) },
    shop4: { title: P24.shop, html: SHOP(4) }
  },
  page: 'lv3',
  ownPage: 'shop',
  next: L3("Sahifadagi matnni o'zgartiramiz", 'Меняем текст на странице', 'Changing text on the page'),
  tabs: [
    { ico: 'game', c: '#7C5CFA', name: L3("Hammasi", 'Все', 'All') },
    { ico: 'book', c: '#0FA38E', name: L3("Sikl", 'Цикл', 'Loop') },
    { ico: 'key', c: '#F59E0B', name: L3("Ro'yxat", 'Список', 'List') },
    { ico: 'cart', c: '#FA4F28', name: L3("Do'kon", 'Лавка', 'Shop') }
  ],
  hook: { code: () => ['let levels = document.querySelectorAll("level");', 'console.log(levels);'] },
  ownDefault: (pk) => ['let items = document.querySelectorAll(".item");', 'console.log("' + pk(P24.goods) + '" + items.length);', 'for (let i = 0; i < items.length; i++) {', '  console.log(items[i]);', '}'].join('\n'),
  tasks: [
    // З1 · querySelectorAll(".level") и length.
    (pk) => {
      const code = (v) => ['let levels = document.querySelectorAll("' + v + '");', 'console.log("' + pk(P24.count) + '" + levels.length);'].join('\n');
      const want = [pk(P24.count) + '3'];
      return jpTask(1, {
        kind: 'slot-qsa-sel', code0: code(''), answer: code('.level'), ph: L3("selektor", 'селектор', 'selector'),
        want,
        goal: (R) => (jpSame(R, want) ? null : false),
        why: (R) => {
          if (R.err) return null;
          const s = String((p24QA(R)[0] || {}).sel || '');
          const n = Number(String(R.out[0] || '').replace(/^\D*/, ''));
          if (n === 0) return s === 'level' ? C.t1.noDot : s === '#level' ? C.t1.hash : C.t1.none;
          if (n === 4) return C.t1.allBtn;
          return C.t1.other;
        },
        sample: ['let levels = document.querySelectorAll(".level");'],
        drill: (() => {
          const dc = (v) => ['let btns = document.querySelectorAll("' + v + '");', 'console.log(btns.length);'].join('\n');
          return { code0: dc(''), answer: dc('button'), want: ['4'], goal: (R) => (jpSame(R, ['4']) ? null : C.t1.drillNo) };
        })()
      });
    },
    // З2 · условие цикла по списку: i < levels.length. Скрытая страница из пяти уровней.
    (pk) => {
      const code = (v) => ['let levels = document.querySelectorAll(".level");', 'for (let i = 0; i < ' + v + '; i++) {', '  console.log(levels[i]);', '}'].join('\n');
      const want = [1, 2, 3].map(p24Lv);
      return jpTask(2, {
        kind: 'slot-qsa-loop', code0: code(''), answer: code('levels.length'), ph: L3("ro'yxat uzunligi", 'длина списка', 'the list length'),
        want,
        goal: (R) => (jpSame(R, want) && jpSame(R.on('lv5'), [1, 2, 3, 4, 5].map(p24Lv)) ? null : false),
        why: (R) => {
          const c = (/for\s*\([^;]*;([^;]*);/.exec(jpQuotes(R.code)) || [])[1] || '';
          if (/length\s*\(/.test(c)) return C.t2.call;
          if (R.err) return null;
          if (/undefined/.test(R.out.join(' '))) return C.t2.over;
          if (!R.out.length) return C.t2.never;
          if (jpSame(R, want)) return C.t2.byHand;
          return C.t2.no;
        },
        sample: ['for (let i = 0; i < levels.length; i++) {'],
        drill: (() => {
          const dc = (v) => ['let levels = document.querySelectorAll(".level");', 'for (let i = 0; i < levels.length; i++) {', '  console.log(' + v + ');', '}'].join('\n');
          return { code0: dc(''), answer: dc('levels[i]'), want,
            goal: (R) => (jpSame(R, want) && jpSame(R.on('lv5'), [1, 2, 3, 4, 5].map(p24Lv)) ? null : C.t2.drillNo) };
        })()
      });
    },
    // З3 · почини querySelector вместо querySelectorAll: length — undefined, цикл молчит. Скрытая страница из пяти уровней.
    (pk) => {
      const body = (m) => ['let levels = document.' + m + '(".level");', 'console.log("' + pk(P24.count) + '" + levels.length);', 'for (let i = 0; i < levels.length; i++) {', '  console.log(levels[i]);', '}'].join('\n');
      const want = [pk(P24.count) + '3'].concat([1, 2, 3].map(p24Lv));
      return jpTask(3, {
        kind: 'fix-qsa', show0: true, code0: body('querySelector'), answer: body('querySelectorAll'), want,
        goal: (R) => (jpSame(R, want) && jpSame(R.on('lv5'), [pk(P24.count) + '5'].concat([1, 2, 3, 4, 5].map(p24Lv))) ? null : false),
        why: (R) => {
          if (R.err) return null;
          if (/undefined/.test(R.out.join(' '))) return C.t3.one;
          if (/\b0$/.test(String(R.out[0] || ''))) return C.t3.empty;
          return C.t3.no;
        },
        sample: ['let levels = document.querySelectorAll(".level");'],
        drill: (() => {
          const b = (s) => ['let levels = document.querySelectorAll("' + s + '");', 'console.log(levels.length);'].join('\n');
          return { show0: true, code0: b('level'), answer: b('.level'), want: ['3'], goal: (R) => (jpSame(R, ['3']) ? null : C.t3.drillNo) };
        })()
      });
    },
    // З4 · своя лавка: собрать товары, вывести их число и каждый в цикле. Скрытая лавка с четырьмя товарами.
    (pk, store) => jpTask(4, {
      kind: 'own-qsa', big: true, page: 'shop', code0: '', answer: PR.ownDefault(pk),
      list: [
        { t: L3("querySelectorAll bilan ro'yxat", 'список через querySelectorAll', 'a list with querySelectorAll'), ok: (R) => !R.err && p24QA(R).some((e) => (e.found || []).length >= 3) },
        { t: L3("konsolda tovarlar soni", 'в консоли число товаров', 'the item count in the console'), ok: (R) => !R.err && /\.length\b/.test(R.src) && R.out.some((x) => /(^|\D)3$/.test(String(x))) },
        { t: L3("sikl har bir tovarni chiqardi", 'цикл вывел каждый товар', 'the loop printed every item'), ok: (R) => !R.err && /\bfor\s*\(/.test(R.src) && p24Els(R).length >= 3 },
        { t: L3("yangi tovar ham chiqadi", 'новый товар тоже выходит', 'a new item comes out too'), ok: (R) => !R.err && p24Own(R) }
      ],
      goal: (R) => {
        if (R.err) return false;
        const Q = p24QA(R);
        if (!Q.length) return /querySelector\s*\(/.test(R.src) ? C.t4.one : C.t4.noQsa;
        if (!Q.some((e) => (e.found || []).length >= 3)) return C.t4.empty;
        if (!/\.length\b/.test(R.src)) return C.t4.noLen;
        if (!/\bfor\s*\(/.test(R.src)) return C.t4.noFor;
        if (/undefined/.test(R.out.join(' '))) return C.t4.over;
        if (p24Els(R).length < 3) return C.t4.noEls;
        if (!p24Own(R)) return C.t4.byHand;
        return null;
      },
      sample: ['let items = document.querySelectorAll(".item");', 'console.log(items.length);', 'for (let i = 0; i < items.length; i++) {', '  console.log(items[i]);', '}'],
      onSolved: (st) => store.set('myCode', st.code.trim())
    })
  ]
};
// В лавке с четырьмя товарами выходят все четыре (и их число).
function p24Own(R) {
  const H = R.on('shop4');
  return !H.err && p24Els(H).length >= 4 && p24Els(H).length > p24Els(R).length;
}

const C = {
  s1: {
    eyebrow: L3("Darajalar", 'Уровни', 'Levels'),
    say: L3("Salom! Endi bitta emas, hamma daraja tugmalarini birdaniga yig'aman. Buning uchun querySelectorAll bor. Ishga tushiring!",
      'Привет! Теперь соберу не одну, а сразу все кнопки уровней. Для этого есть querySelectorAll. Запусти!',
      'Hi! Now I’ll collect not one, but all the level buttons at once. That’s what querySelectorAll is for. Run it!'),
    broke: L3("Bo'sh ro'yxat! NodeList ichida hech narsa yo'q.", 'Пустой список! В NodeList ничего нет.', 'An empty list! There’s nothing in the NodeList.'),
    done: L3("Nuqtani unutibman: level bu class. querySelectorAll hamma mos elementlarni NodeList ro'yxatiga yig'adi, ya'ni massivga o'xshash ro'yxatga. Uning length i bor, elementlari kvadrat qavsda raqam bilan olinadi. Hech narsa topilmasa, null emas, bo'sh ro'yxat keladi. To'rtta topshiriqda sinaymiz.",
      'Я забыл точку: level — это class. querySelectorAll собирает все подходящие элементы в список NodeList, то есть в список, похожий на массив. У него есть length, а элементы берут по номеру в квадратных скобках. Если ничего не нашлось, приходит не null, а пустой список. Проверим в четырёх заданиях.',
      'I forgot the dot: level is a class. querySelectorAll collects all matching elements into a NodeList, that is, a list that looks like an array. It has a length, and you take elements by number in square brackets. If nothing is found, you get an empty list, not null. Let’s try it in four tasks.'),
    ask: L3("«Ishga tushirish»ni bosing", 'Нажми «Запустить»', 'Tap “Run”'),
    askDone: L3("Ro'yxatlar bilan ishlaymiz", 'Поработаем со списками', 'Let’s work with lists')
  },
  t1: {
    eyebrow: L3("Hammasi", 'Все', 'All'),
    say: L3("Boshlaymiz! Uchala daraja tugmasini bitta ro'yxatga yig'ing. Ularning umumiy class i bor. Qo'shtirnoqqa selektor yozing: konsolda ularning soni chiqadi.",
      'Начнём! Собери все три кнопки уровней в один список. У них общий class. Впиши селектор в кавычки: в консоли выйдет их число.',
      'Let’s start! Collect all three level buttons into one list. They share a class. Type the selector in the quotes: the console will show how many there are.'),
    ask: L3("Daraja tugmalarining selektorini yozing", 'Впиши селектор кнопок уровней', 'Type the selector for the level buttons'),
    ok: L3("Zo'r! Uchala tugma ro'yxatda!", 'Отлично! Все три кнопки в списке!', 'Great! All three buttons are in the list!'),
    hints: [
      L3("index.html fayliga qarang: daraja tugmalarida qaysi class bor?", 'Посмотри в index.html: какой class у кнопок уровней?', 'Look at index.html: which class do the level buttons have?'),
      L3("class uchun nuqta va nomi: level.", 'Для class — точка и имя: level.', 'For a class: a dot and the name, level.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    noDot: L3("0 ta: nuqtasiz bu teg nomi, level degan teg esa yo'q. Oldiga nuqta qo'ying.", '0: без точки это имя тега, а тега level нет. Поставь впереди точку.', '0: without a dot it’s a tag name, and there’s no level tag. Put a dot in front.'),
    hash: L3("0 ta: panjara id ni qidiradi. level esa class, unga nuqta kerak.", '0: решётка ищет id. А level — это class, ему нужна точка.', '0: the hash looks for an id. level is a class, it needs a dot.'),
    none: L3("0 ta: bunday element yo'q. class nomini index.html faylidan oling.", '0: таких элементов нет. Возьми имя class из index.html.', '0: there are no such elements. Take the class name from index.html.'),
    allBtn: L3("4 ta: «Orqaga» tugmasi ham kirib qoldi. Faqat daraja tugmalari kerak: ularning class i.", '4: попала и кнопка «Назад». Нужны только кнопки уровней: их class.', '4: the “Back” button got in too. We need only the level buttons: their class.'),
    other: L3("Boshqa elementlar yig'ildi. Bizga daraja tugmalari kerak.", 'Собрались другие элементы. Нам нужны кнопки уровней.', 'Other elements were collected. We need the level buttons.'),
    drill: L3("sahifadagi hamma tugmalarni yig'ing", 'собери все кнопки на странице', 'collect all the buttons on the page'),
    drillNo: L3("Hali emas: tugmalarning teg nomi.", 'Пока нет: имя тега кнопок.', 'Not yet: the buttons’ tag name.')
  },
  t2: {
    eyebrow: L3("Sikl", 'Цикл', 'Loop'),
    say: L3("Ro'yxat tayyor! Endi sikl har bir tugmani chiqarsin. Shartga sonni qo'lda emas, ro'yxatning o'zidan oling. Men besh darajali sahifada ham sinayman.",
      'Список готов! Теперь пусть цикл выведет каждую кнопку. Число в условие бери не руками, а у самого списка. Проверю и на странице с пятью уровнями.',
      'The list is ready! Now let the loop print every button. Take the number in the condition from the list itself, not by hand. I’ll test on a page with five levels too.'),
    ask: L3("Ramkaga ro'yxat uzunligini yozing", 'Впиши в рамку длину списка', 'Type the list’s length in the box'),
    ok: L3("Ajoyib! Nechta daraja bo'lsa, hammasi chiqadi!", 'Класс! Сколько бы ни было уровней, выходят все!', 'Awesome! However many levels there are, they all come out!'),
    hints: [
      L3("Massivda bo'lgani kabi, NodeList da ham uzunlik bor. Qaysi xossa?", 'Как у массива, у NodeList тоже есть длина. Какое свойство?', 'Like an array, a NodeList has a length too. Which property?'),
      L3("levels, nuqta, length. Qavs kerak emas.", 'levels, точка, length. Скобки не нужны.', 'levels, a dot, length. No brackets needed.'),
      L3("Namunada shart ko'rinib turibdi.", 'В образце видно условие.', 'The example shows the condition.')
    ],
    call: L3("length xossa, buyruq emas: undan keyin qavs qo'yilmaydi.", 'length — свойство, не команда: скобки после него не ставят.', 'length is a property, not a command: no brackets after it.'),
    over: L3("Oxirida undefined: sikl ro'yxat tashqarisiga chiqdi. Kichik belgisi va length.", 'В конце undefined: цикл вышел за край списка. Знак «меньше» и length.', 'There’s an undefined at the end: the loop went past the list. Less-than and length.'),
    never: L3("Sikl bir marta ham aylanmadi. Shartda ro'yxat uzunligi bo'lsin.", 'Цикл не сделал ни одного круга. В условии нужна длина списка.', 'The loop didn’t go round once. The condition needs the list’s length.'),
    byHand: L3("Bu sahifada to'g'ri, besh darajalisida yo'q: son qo'lda yozilgan. Uni length dan oling.", 'На этой странице верно, а на странице с пятью уровнями нет: число написано руками. Бери его из length.', 'Right on this page, not on the five-level one: the number was typed by hand. Take it from length.'),
    no: L3("Hali emas: uchala tugma chiqsin.", 'Пока нет: должны выйти все три кнопки.', 'Not yet: all three buttons should come out.'),
    drill: L3("sikl ichida navbatdagi tugmani chiqaring", 'выведи в цикле очередную кнопку', 'print the next button inside the loop'),
    drillNo: L3("Hali emas: levels, kvadrat qavsda i.", 'Пока нет: levels, в квадратных скобках i.', 'Not yet: levels with i in square brackets.')
  },
  t3: {
    eyebrow: L3("Ro'yxat", 'Список', 'List'),
    say: L3("Ikkita sahifa tayyor! Bu kod darajalarni sanaydi va chiqaradi, lekin konsolda undefined va boshqa hech narsa. Bitta so'z yetishmayapti. Toping va tuzating.",
      'Две страницы готовы! Этот код считает и выводит уровни, а в консоли undefined и больше ничего. Не хватает одного слова. Найди и почини.',
      'Two pages done! This code counts and prints the levels, but the console shows undefined and nothing else. One word is missing. Find it and fix it.'),
    ask: L3("Kodni tuzating", 'Почини код', 'Fix the code'),
    ok: L3("Mana bu ish! Uchta daraja, hammasi ro'yxatda!", 'Вот это да! Три уровня, все в списке!', 'That’s it! Three levels, all in the list!'),
    hints: [
      L3("querySelector nechta element beradi: bittami yoki ro'yxatmi?", 'Сколько элементов даёт querySelector: один или список?', 'How many elements does querySelector give: one or a list?'),
      L3("Bitta elementda length yo'q. Ro'yxat uchun oxiriga All qo'shing.", 'У одного элемента нет length. Для списка добавь в конце All.', 'A single element has no length. For a list, add All at the end.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    one: L3("Hali undefined: querySelector bitta elementni beradi, uning length i yo'q.", 'Всё ещё undefined: querySelector даёт один элемент, у него нет length.', 'Still undefined: querySelector gives one element, and it has no length.'),
    empty: L3("Endi ro'yxat bo'sh: selektorni oldingidek qoldiring.", 'Теперь список пустой: оставь селектор как был.', 'Now the list is empty: keep the selector as it was.'),
    no: L3("Hali emas: soni va uchala tugma chiqsin.", 'Пока нет: должны выйти число и все три кнопки.', 'Not yet: the count and all three buttons should come out.'),
    drill: L3("bu ro'yxat bo'sh chiqyapti", 'этот список выходит пустым', 'this list comes out empty'),
    drillNo: L3("Hali emas: class oldida nuqta.", 'Пока нет: точка перед class.', 'Not yet: a dot before the class.')
  },
  t4: {
    eyebrow: L3("Do'kon", 'Лавка', 'Shop'),
    say: L3("Darajalar tayyor! Endi do'kon sahifasi. Hamma tovarlarni bitta ro'yxatga yig'ing, konsolga ularning sonini va sikl bilan har birini chiqaring. Men yana bitta tovari bor do'konda ham sinayman.",
      'Уровни готовы! Теперь страница лавки. Собери все товары в один список, выведи в консоль их число и каждый товар циклом. Проверю и в лавке, где товаров на один больше.',
      'The levels are done! Now the shop page. Collect all the items into one list, print how many there are and each item with a loop. I’ll test in a shop with one more item too.'),
    ask: L3("Tovarlarni yig'ing va chiqaring", 'Собери и выведи товары', 'Collect and print the items'),
    ok: L3("Ura! Do'kon qancha o'ssa ham, hammasi chiqadi!", 'Ура! Как бы ни росла лавка, выходит всё!', 'Hooray! However big the shop grows, everything comes out!'),
    hints: [
      L3("index.html fayliga qarang: tovarlarning umumiy class i qanday?", 'Посмотри в index.html: какой общий class у товаров?', 'Look at index.html: what class do all the items share?'),
      L3("let, nom, teng, document nuqta querySelectorAll, qavsda selektor. Keyin console.log da nom nuqta length. Keyin for sikli: ichida nom[i].", 'let, имя, равно, document точка querySelectorAll, в скобках селектор. Потом console.log с имя точка length. Потом цикл for: внутри имя[i].', 'let, a name, equals, document dot querySelectorAll, the selector in brackets. Then console.log with name dot length. Then a for loop with name[i] inside.'),
      L3("Namunani o'zingizniki bilan yozing.", 'Напиши образец по-своему.', 'Write the example your own way.')
    ],
    noQsa: L3("Hali ro'yxat yo'q: document nuqta querySelectorAll.", 'Списка пока нет: document точка querySelectorAll.', 'There’s no list yet: document dot querySelectorAll.'),
    one: L3("querySelector faqat bittasini beradi. Hammasi uchun querySelectorAll.", 'querySelector даёт только один. Для всех — querySelectorAll.', 'querySelector gives only one. For all of them, querySelectorAll.'),
    empty: L3("Ro'yxat bo'sh yoki to'liq emas: selektorni index.html bilan solishtiring.", 'Список пустой или неполный: сверь селектор с index.html.', 'The list is empty or incomplete: check the selector against index.html.'),
    noLen: L3("Tovarlar sonini chiqaring: nom nuqta length.", 'Выведи число товаров: имя точка length.', 'Print the item count: name dot length.'),
    noFor: L3("Har bir tovarni for sikli chiqarsin.", 'Пусть каждый товар выводит цикл for.', 'Let a for loop print each item.'),
    over: L3("undefined chiqdi: sikl ro'yxat tashqarisiga chiqdi. Kichik belgisi va length.", 'Вышло undefined: цикл вышел за край списка. Знак «меньше» и length.', 'It printed undefined: the loop went past the list. Less-than and length.'),
    noEls: L3("Sikl ichida tovarni chiqaring: nom, kvadrat qavsda i.", 'Внутри цикла выведи товар: имя, в квадратных скобках i.', 'Inside the loop, print the item: the name with i in square brackets.'),
    byHand: L3("Yangi tovar qo'shilganda u chiqmadi: shartda son qo'lda yozilgan. length dan oling.", 'Новый товар не вышел: число в условии написано руками. Бери его из length.', 'The new item didn’t come out: the number in the condition was typed by hand. Take it from length.'),
    no: L3("Do'kon hali tayyor emas: ro'yxatga qarang.", 'Лавка пока не готова: посмотри на чек-лист.', 'The shop isn’t ready yet: check the checklist.')
  },
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Endi bir qidiruv bilan hamma elementlar qo'lda!", 'Теперь одним поиском в руках все элементы!', 'Now one search puts every element in your hands!') },
      { k: 'a', text: L3("querySelectorAll mos kelganlarning hammasini ro'yxatga yig'adi.", 'querySelectorAll собирает все подходящие в список.', 'querySelectorAll collects every match into a list.') },
      { k: 'b', text: L3("Ro'yxatning length i bor, sikl hammasini o'tadi.", 'У списка есть length, и цикл проходит всех.', 'The list has a length, and a loop goes through them all.') },
      { k: 'c', text: L3("Hech narsa topilmasa, bo'sh ro'yxat keladi, null emas.", 'Если ничего не нашлось, приходит пустой список, а не null.', 'If nothing is found, you get an empty list, not null.') },
      { k: null, text: L3("Keyingi darsda topilgan elementlarning matnini o'zgartiramiz: textContent. Ko'rishguncha!", 'На следующем уроке будем менять текст найденных элементов: textContent. До встречи!', 'Next lesson we’ll change the text of the elements we find: textContent. See you!') }
    ],
    roles: {
      a: L3("querySelectorAll(\".level\")", 'querySelectorAll(".level")', 'querySelectorAll(".level")'),
      b: L3("levels.length, levels[i]", 'levels.length, levels[i]', 'levels.length, levels[i]'),
      c: L3("NodeList [] — bo'sh", 'NodeList [] — пусто', 'NodeList [] — empty')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
};
