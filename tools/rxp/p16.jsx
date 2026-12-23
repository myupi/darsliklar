// =============================================================================
// ===== ПРАКТИКА 16 · «Sumka ro'yxati» · к теме 16 «Массивы и map()» =====
// ЗАМЫСЕЛ (21.12.2026). Коди рисует список сумки через map без key — список есть, а в консоли предупреждение React.
// Ученик: key у li (рамка; скрыто — сумка из пяти вещей) → что рисует стрелка в map (рамка; без скобок — «item» трижды,
// с { } без return — пусто) → почини forEach и стрелку с { } → свой список: массив из 3–6 вещей, map с key и «Jami: N ta»
// (скрыто — вещей на одну больше).
// =============================================================================
const META = {
  lessonId: 'react-15p-massivy-i-map',
  module: 'react-m4',
  lessonTitle: { uz: "16-amaliyot. Sumka ro'yxati", ru: 'Практика 16. Список сумки', en: 'Practice 16. The bag list' }
};
const P16 = {
  items: L3('"qilich", "qalqon", "kalit"', '"меч", "щит", "ключ"', '"sword", "shield", "key"'),
  more: L3('"qilich", "qalqon", "kalit", "xarita", "olma"', '"меч", "щит", "ключ", "карта", "яблоко"', '"sword", "shield", "key", "map", "apple"'),
  levels: L3('"O\'rmon", "Tog\'", "Qasr"', '"Лес", "Горы", "Замок"', '"Forest", "Mountains", "Castle"'),
  total: L3("Jami", 'Всего', 'Total'),
  pcs: L3("ta", 'шт.', 'items'),
  extra: L3("Yangi", 'Новое', 'New')
};
const A16 = (decl, tags, wrap) => rpApp({ decl, body: tags, wrap }).join('\n');
const UL16 = (inner) => ['<ul>'].concat(inner.map((x) => '  ' + x), ['</ul>']);
const IT16 = (pk) => 'const items = [' + pk(P16.items) + '];';
const lis = (R) => R.texts('li');

const PR = {
  file: 'App.jsx',
  next: L3("Komponentlar, props va map", 'Компоненты, props и map', 'Components, props and map'),
  tabs: [
    { ico: 'key', c: '#7C5CFA', name: L3("key", 'key', 'key'), },
    { ico: 'list', c: '#F59E0B', name: L3("map", 'map', 'map') },
    { ico: 'doc', c: '#0FA38E', name: L3("Tuzatish", 'Починка', 'Fix') },
    { ico: 'heart', c: '#FA4F28', name: L3("O'z ro'yxatim", 'Свой список', 'My list') }
  ],
  hook: { code: (pk) => rpApp({ decl: [IT16(pk), ''], body: UL16(['{items.map((item) => <li>{item}</li>)}']), wrap: false }), okHook: true },
  own: () => ({ pre: ['function App() {'], post: ['}', '', RP_ED + 'App;'] }),
  ownDefault: (pk) => ['  const levels = [' + pk(P16.levels) + '];', '', '  return (', '    <div>', '      <ul>', '        {levels.map((level) => <li key={level}>{level}</li>)}', '      </ul>', '      <p>' + pk(P16.total) + ': {levels.length} ' + pk(P16.pcs) + '</p>', '    </div>', '  );'].join('\n'),
  tasks: [
    // З1 · key у li.
    (pk) => {
      const code = (v) => A16([IT16(pk), ''], UL16(['{items.map((item) => <li key={' + v + '}>{item}</li>)}']), false);
      return rpTask(1, {
        kind: 'slot-key', code0: code(''), answer: code('item'), ph: L3("kalit", 'ключ', 'key'),
        goal: (R) => (R.clean && lis(R).length === 3 && R.with([[pk(P16.items), pk(P16.more)]]).clean ? null : false),
        why: (R) => (R.ok && R.w('same key') ? C.t1.same : null),
        probe: [['"item"', 'same'], ['1', 'same'], ['Item', 'FB.notDefined']],
        sample: ['{items.map((item) => <li key={item}>{item}</li>)}'],
        drill: (() => {
          const dc = (v) => A16(['const levels = [' + pk(P16.levels) + '];', ''], UL16(['{levels.map((level) => <li ' + v + '>{level}</li>)}']), false);
          return { code0: dc(''), answer: dc('key={level}'), goal: (R) => (R.clean && lis(R).length === 3 ? null : C.t1.drillNo) };
        })()
      });
    },
    // З2 · что рисует стрелка в map.
    (pk) => {
      const code = (v) => A16([IT16(pk), ''], UL16(['{items.map((item) => ' + v + ')}']), false);
      return rpTask(2, {
        kind: 'slot-map-body', code0: code(''), answer: code('<li key={item}>{item}</li>'), ph: L3("<li ...>", '<li ...>', '<li ...>'),
        goal: (R) => (R.clean && lis(R).join(',') === pk(P16.items).replace(/"/g, '').replace(/, /g, ',') && R.with([[pk(P16.items), pk(P16.more)]]).texts('li').length === 5 ? null : false),
        why: (R) => {
          if (!R.ok) return null;
          const L = lis(R);
          if (L.length && L.every((x) => x === 'item')) return C.t2.noBraces;
          if (!L.length && /\{\s*</.test(R.code)) return C.t2.block;
          if (!L.length) return C.t2.noLi;
          return null;
        },
        probe: [['<li key={item}>item</li>', 'noBraces'], ['{ <li key={item}>{item}</li> }', 'block'], ['<li>{item}</li>', 'FB.key'], ['item', 'noLi']],
        sample: ['{items.map((item) => <li key={item}>{item}</li>)}'],
        drill: (() => {
          const dc = (v) => A16([IT16(pk), ''], UL16(['{items.' + v + '((item) => <li key={item}>{item}</li>)}']), false);
          return { code0: dc(''), answer: dc('map'), goal: (R) => (R.clean && lis(R).length === 3 ? null : C.t2.drillNo) };
        })()
      });
    },
    // З3 · почини: forEach и стрелка с { } без return.
    (pk) => {
      const b = (l1, l2) => A16([IT16(pk), 'const levels = [' + pk(P16.levels) + '];', ''], ['<ul>', '  ' + l1, '</ul>', '<ol>', '  ' + l2, '</ol>']);
      const l1b = '{items.forEach((item) => <li key={item}>{item}</li>)}', l1ok = '{items.map((item) => <li key={item}>{item}</li>)}';
      const l2b = '{levels.map((level) => { <li key={level}>{level}</li> })}', l2ok = '{levels.map((level) => <li key={level}>{level}</li>)}';
      return rpTask(3, {
        kind: 'fix-map', show0: true, code0: b(l1b, l2b), answer: b(l1ok, l2ok),
        goal: (R) => (R.clean && lis(R).length === 6 ? null : false),
        why: (R) => {
          if (!R.ok) return null;
          if (/forEach/.test(R.code)) return C.t3.forEach;
          if (lis(R).length < 6) return C.t3.block;
          return null;
        },
        probe: [[b(l1b, l2ok), 'forEach'], [b(l1ok, l2b), 'block']],
        sample: ['{items.map((item) => <li key={item}>{item}</li>)}', '{levels.map((level) => <li key={level}>{level}</li>)}'],
        drill: (() => {
          const d = (x) => A16([IT16(pk), ''], UL16(['{items.map((item) => ' + x + ')}']), false);
          return { show0: true, code0: d('{ return <li key={item}>{item}</li> }'.replace('return ', '')), answer: d('{ return <li key={item}>{item}</li>; }'), goal: (R) => (R.clean && lis(R).length === 3 ? null : C.t3.drillNo) };
        })()
      });
    },
    // З4 · свой список: массив, map с key, «Jami: N ta».
    (pk, store) => {
      const own = PR.own(pk);
      const arrOf = (code) => { const m = /const\s+(\w+)\s*=\s*\[([^\]]*)\]/.exec(code); return m ? { name: m[1], body: m[2], n: (m[2].match(/"[^"]*"|'[^']*'/g) || []).length } : null; };
      const more = (R) => { const a = arrOf(R.code); return a ? R.with([['[' + a.body + ']', '[' + a.body.replace(/\s*$/, '') + ', "' + pk(P16.extra) + '"]']]) : R; };
      const total = (R, n) => new RegExp('\\b' + n + '\\b').test(rpNorm(R.texts('p').join(' ')));
      return rpTask(4, {
        kind: 'own-list', big: true, pre: own.pre, post: own.post, code0: '', answer: PR.ownDefault(pk),
        list: [
          { t: L3("massivda uchtadan oltitagacha narsa", 'в массиве 3–6 вещей', '3–6 items in the array'), ok: (R) => { const a = arrOf(R.code); return !!a && a.n >= 3 && a.n <= 6; } },
          { t: L3("hammasi map bilan chizilgan", 'всё нарисовано через map', 'all drawn with map'), ok: (R) => { const a = arrOf(R.code); return R.ok && !!a && lis(R).length === a.n && more(R).texts('li').length === a.n + 1; } },
          { t: L3("jami soni to'g'ri", 'число «всего» верное', 'the total is right'), ok: (R) => { const a = arrOf(R.code); return R.ok && !!a && total(R, a.n) && total(more(R), a.n + 1); } },
          { t: L3("konsol toza", 'консоль чистая', 'the console is clean'), ok: (R) => R.clean }
        ],
        goal: (R) => {
          const a = arrOf(R.code);
          if (!a) return C.t4.noArr;
          if (a.n < 3) return C.t4.few;
          if (a.n > 6) return C.t4.many;
          if (!R.ok) return false;
          if (!/\.map\(/.test(R.code)) return C.t4.noMap;
          if (lis(R).length !== a.n || more(R).texts('li').length !== a.n + 1) return C.t4.byHand;
          if (!total(R, a.n)) return C.t4.count;
          if (!total(more(R), a.n + 1)) return C.t4.countHand;
          return R.clean ? null : false;
        },
        probe: [[PR.ownDefault(pk).replace('{levels.length}', '3'), 'countHand'], ['  const levels = ["a", "b"];\n  return <p>{levels.length}</p>;', 'few'], ['  const levels = ["a", "b", "c"];\n  return (\n    <ul>\n      <li>a</li>\n      <li>b</li>\n      <li>c</li>\n    </ul>\n  );', 'noMap']],
        sample: ['  const levels = ["…", "…", "…"];', '', '  return (', '    <div>', '      <ul>', '        {levels.map((level) => <li key={level}>{level}</li>)}', '      </ul>', '      <p>…: {levels.length} …</p>', '    </div>', '  );'],
        onSolved: (st) => store.set('myCode', st.code.replace(/\s+$/, ''))
      });
    }
  ]
};

const C = {
  s1: {
    eyebrow: L3("map", 'map', 'map'),
    say: L3("Salom! Sumkadagi narsalar items massivida. Ro'yxatni qo'lda yozmadim, map bilan chizdim. Ishga tushiring, konsolga ham qarang!",
      'Привет! Вещи из сумки лежат в массиве items. Я не писал список руками, а нарисовал через map. Запусти и посмотри в консоль!',
      'Hi! The bag items are in the items array. I didn’t write the list by hand; I drew it with map. Run it and check the console too!'),
    broke: L3("Ro'yxat bor, lekin konsolda ogohlantirish!", 'Список есть, но в консоли предупреждение!', 'The list is there, but the console has a warning!'),
    done: L3("Tushundim: map massivning har bir narsasi uchun teg qaytaradi. Lekin React har bir qatorni tanishi uchun key kerak: har birida o'zgacha qiymat. To'rtta topshiriq bor.",
      'Понял: map возвращает тег для каждой вещи массива. Но чтобы React узнавал каждую строку, нужен key: у каждой своё значение. Впереди четыре задания.',
      'Got it: map returns a tag for every item in the array. But for React to recognise each row, it needs a key: a unique value on each. Four tasks ahead.'),
    ask: L3("«Ishga tushirish»ni bosing", 'Нажми «Запустить»', 'Tap “Run”'),
    askDone: L3("Ro'yxatni massivdan chizamiz", 'Рисуем список из массива', 'Let’s draw a list from an array')
  },
  t1: {
    eyebrow: L3("key", 'key', 'key'),
    say: L3("Boshladik! li tegiga key yozildi, qavs ichi esa bo'sh. Har bir narsada o'zgacha bo'ladigan qiymatni yozing. Keyin men sumkaga yana narsa solib tekshiraman.",
      'Начнём! У тега li уже есть key, но скобки пустые. Впиши значение, которое у каждой вещи своё. Потом я положу в сумку ещё вещей и проверю.',
      'Let’s start! The li tag has a key, but the braces are empty. Type a value that’s different for every item. Then I’ll add more items to the bag and check.'),
    ask: L3("key'ga qiymat bering", 'Дай key значение', 'Give key a value'),
    ok: L3("Ajoyib! Konsol toza!", 'Класс! Консоль чистая!', 'Awesome! The console is clean!'),
    hints: [
      L3("Har bir li'da nima har xil?", 'Что в каждом li разное?', 'What’s different in each li?'),
      L3("Narsaning o'zi: item.", 'Сама вещь: item.', 'The item itself: item.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    same: L3("Konsolda bir xil key ogohlantirishi: har bir qatorda key bir xil chiqyapti. Narsaning o'zini bering.", 'В консоли предупреждение об одинаковых key: у всех строк key одинаковый. Дай саму вещь.', 'The console warns about identical keys: every row has the same key. Give the item itself.'),
    drill: L3("darajalar ro'yxatiga ham key bering", 'дай key и списку уровней', 'give the level list a key too'),
    drillNo: L3("Hali emas: key, teng, qavsda level.", 'Пока нет: key, равно, в скобках level.', 'Not yet: key, equals, level in braces.')
  },
  t2: {
    eyebrow: L3("map", 'map', 'map'),
    say: L3("key ishladi! Endi strelka nima qaytarishini yozing: har bir narsa uchun key bilan li, ichida narsaning o'zi.",
      'key работает! Теперь впиши, что возвращает стрелка: для каждой вещи li с key, а внутри — сама вещь.',
      'key works! Now type what the arrow returns: an li with a key for each item, with the item itself inside.'),
    ask: L3("Strelka qaytaradigan tegni yozing", 'Впиши тег, который возвращает стрелка', 'Type the tag the arrow returns'),
    ok: L3("A'lo! Uchta narsa, uchta qator!", 'Супер! Три вещи — три строки!', 'Super! Three items, three rows!'),
    hints: [
      L3("li ochiladi, key beriladi, ichida narsa, li yopiladi.", 'li открывается, получает key, внутри вещь, li закрывается.', 'An li opens, gets a key, holds the item, and closes.'),
      L3("key'ga item, ichida jingalak qavsda item.", 'key — item, внутри item в фигурных скобках.', 'key gets item, and item goes inside in curly braces.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    noBraces: L3("Har qatorda item so'zi chiqdi: qavssiz bu oddiy matn. Ichida item'ni jingalak qavsga oling.", 'В каждой строке вышло слово item: без скобок это просто текст. Возьми item внутри в фигурные скобки.', 'Each row shows the word item: without braces it’s plain text. Put item in curly braces inside.'),
    block: L3("Ro'yxat bo'sh: strelkadan keyin jingalak qavs bo'lsa, return kerak. Jingalak qavssiz yozing.", 'Список пустой: если после стрелки фигурные скобки, нужен return. Напиши без фигурных скобок.', 'The list is empty: curly braces after the arrow need a return. Write it without curly braces.'),
    noLi: L3("Sahifada li yo'q: strelka li tegini qaytarsin.", 'На странице нет li: пусть стрелка возвращает тег li.', 'There’s no li on the page: let the arrow return an li tag.'),
    drill: L3("massivning qaysi metodi teg qaytaradi?", 'какой метод массива возвращает теги?', 'which array method returns tags?'),
    drillNo: L3("Hali emas: map.", 'Пока нет: map.', 'Not yet: map.')
  },
  t3: {
    eyebrow: L3("Tuzatish", 'Починка', 'Fix'),
    say: L3("map ishlayapti! Bu sahifada ikki ro'yxat bor, ikkalasi ham bo'm-bo'sh. Ikki joyda adashibman. Tuzating: oltita qator chiqsin.",
      'map работает! На этой странице два списка, и оба пустые. Я ошибся в двух местах. Почини: должно выйти шесть строк.',
      'map works! This page has two lists, and both are empty. I made two mistakes. Fix them so six rows appear.'),
    ask: L3("Ikki ro'yxatni tuzating", 'Почини два списка', 'Fix the two lists'),
    ok: L3("Mana shunday! Oltita qator!", 'Именно так! Шесть строк!', 'Just like that! Six rows!'),
    hints: [
      L3("Birinchi ro'yxatda massivning qaysi metodi? Ikkinchisida strelkadan keyin nima bor?", 'Какой метод массива в первом списке? А что стоит после стрелки во втором?', 'Which array method is in the first list? And what comes after the arrow in the second?'),
      L3("forEach o'rniga map. Ikkinchisida jingalak qavslarni olib tashlang.", 'Вместо forEach — map. Во втором убери фигурные скобки.', 'map instead of forEach. Remove the curly braces in the second.'),
      L3("Namunada ikkala qator.", 'В образце обе строки.', 'The example shows both lines.')
    ],
    forEach: L3("Birinchi ro'yxat hali bo'sh: forEach hech narsa qaytarmaydi. map ishlating.", 'Первый список всё ещё пустой: forEach ничего не возвращает. Используй map.', 'The first list is still empty: forEach returns nothing. Use map.'),
    block: L3("Ikkinchi ro'yxat hali bo'sh: jingalak qavs bo'lsa, return kerak. Qavslarni olib tashlang.", 'Второй список всё ещё пустой: при фигурных скобках нужен return. Убери скобки.', 'The second list is still empty: curly braces need a return. Remove the braces.'),
    drill: L3("bu yerda jingalak qavslar qolsin, lekin bir so'z yetishmayapti", 'здесь фигурные скобки оставь, но не хватает одного слова', 'keep the curly braces here, but one word is missing'),
    drillNo: L3("Hali emas: teg oldidan return.", 'Пока нет: return перед тегом.', 'Not yet: return before the tag.')
  },
  t4: {
    eyebrow: L3("O'z ro'yxatim", 'Свой список', 'My list'),
    say: L3("Hammasi ishlayapti! Endi o'z ro'yxatingizni yasang: masalan darajalar yoki do'stlar. Massivda 3 dan 6 gacha narsa, map bilan key li va pastda jami soni length bilan. Keyin men massivga yana bitta narsa qo'shib tekshiraman.",
      'Всё работает! Теперь сделай свой список: например, уровни или друзей. В массиве от 3 до 6 вещей, map с key для li, а внизу — «всего» через length. Потом я добавлю в массив ещё одну вещь и проверю.',
      'Everything works! Now build your own list, like levels or friends. The array holds 3 to 6 items, map draws li with a key, and below is the total using length. Then I’ll add one more item to the array and check.'),
    ask: L3("O'z ro'yxatingizni yasang", 'Сделай свой список', 'Build your own list'),
    ok: L3("Ura! Ro'yxatingiz massivdan o'sadi!", 'Ура! Твой список растёт из массива!', 'Hooray! Your list grows from the array!'),
    hints: [
      L3("Uch qism: const massiv, ul ichida map, pastda length.", 'Три части: const с массивом, map внутри ul, внизу length.', 'Three parts: a const array, map inside ul, length at the bottom.'),
      L3("map ichida key bilan li, p ichida massiv nomi nuqta length.", 'В map — li с key, в p — имя массива точка length.', 'Inside map, an li with a key; in a p, the array name dot length.'),
      L3("Namunani to'ldiring.", 'Дополни образец.', 'Fill in the example.')
    ],
    noArr: L3("Massiv yo'q: const nom teng kvadrat qavs ichida narsalar.", 'Нет массива: const имя равно, в квадратных скобках вещи.', 'There’s no array: const name equals items in square brackets.'),
    few: L3("Massivda narsa kam: kamida uchta.", 'В массиве мало вещей: хотя бы три.', 'Too few items in the array: at least three.'),
    many: L3("Massivda narsa ko'p: oltitagacha.", 'В массиве много вещей: не больше шести.', 'Too many items in the array: up to six.'),
    noMap: L3("Ro'yxat qo'lda yozilgan: map bilan chizing.", 'Список написан руками: нарисуй его через map.', 'The list is written by hand: draw it with map.'),
    byHand: L3("Yangi narsa qo'shilganda ro'yxat o'smadi: hammasini map bilan chizing.", 'Когда добавилась вещь, список не вырос: рисуй всё через map.', 'When an item was added, the list didn’t grow: draw everything with map.'),
    count: L3("Jami soni chiqmadi: p'ga massiv nomi nuqta length.", 'Нет числа «всего»: в p — имя массива точка length.', 'The total isn’t shown: put the array name dot length in a p.'),
    countHand: L3("Narsa qo'shilganda jami o'zgarmadi: son qo'lda yozilgan. length ishlating.", 'Когда вещь добавилась, «всего» не изменилось: число вписано руками. Используй length.', 'When an item was added, the total didn’t change: the number is typed by hand. Use length.')
  },
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Ro'yxatingiz massivdan chizildi!", 'Твой список нарисован из массива!', 'Your list is drawn from an array!') },
      { k: 'a', text: L3("map har bir narsa uchun teg qaytaradi.", 'map возвращает тег для каждой вещи.', 'map returns a tag for each item.') },
      { k: 'b', text: L3("Har bir qatorga o'zgacha key.", 'У каждой строки свой key.', 'Each row gets its own key.') },
      { k: 'c', text: L3("Jingalak qavs bo'lsa, return yozamiz.", 'Если фигурные скобки, пишем return.', 'With curly braces, we write return.') },
      { k: null, text: L3("Keyingi darsda map bilan komponentlar chizamiz. Ko'rishguncha!", 'На следующем уроке будем рисовать через map компоненты. До встречи!', 'Next lesson we’ll draw components with map. See you!') }
    ],
    roles: {
      a: L3("items.map(...)", 'items.map(...)', 'items.map(...)'),
      b: L3("key={item}", 'key={item}', 'key={item}'),
      c: L3("{levels.length}", '{levels.length}', '{levels.length}')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
};
