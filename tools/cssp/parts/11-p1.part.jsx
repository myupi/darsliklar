// Практика 11 «Полки с афишами» (кинотеатр Коди), ЧАСТЬ 1: justify-content и align-items (tools/cssp/build-parts.mjs, 28.11.2026).
// Тема — часть 1 урока 11: justify-content (по главной оси: flex-start, center, flex-end, space-between) и align-items
// (по поперечной: flex-start, center, flex-end). gap и flex-wrap — часть 2, поэтому в хуке и заданиях их нет. Хук —
// прежняя история (на сайт кинотеатра пришли новые фильмы, при обновлении стёрся CSS), тексты — на четыре страницы.
// Задания: т1 flex-start → center (афиши в середину, рамка на значении, прежнее), т2 вписать align-items: flex-end
// (угощения на дно полки, прежнее), т3 правило целиком display: flex и space-between (сеансы от края до края, прежнее),
// т4 НОВОЕ — починить два значения, поменявшиеся местами: значки возраста — в верхний правый угол. Вывод E1 — страница
// значков и два свойства ученика; дальше — часть 2. Классы коробки и времени в т3 — jadval и soat (в целой практике
// vaqtlar и vaqt, на слух почти одинаковые). Готовые правила над полем (given) объяснены в say первого задания.

Object.assign(P11, {
  age: L3("Yosh chegarasi", 'Возраст', 'Age limit'),
  a6: L3("6 yosh", '6 лет', 'Age 6'),
  a12: L3("12 yosh", '12 лет', 'Age 12'),
  a16: L3("16 yosh", '16 лет', 'Age 16')
});

// Четыре страницы части 1: афиша, буфет, сеансы (прежние) и возраст зрителей (новая).
PR.tabs.splice(0, PR.tabs.length,
  { ico: 'film', c: '#FA4F28', name: P11.afisha, file: 'afisha.html' },
  { ico: 'cup', c: '#F59E0B', name: P11.bufet, file: 'bufet.html' },
  { ico: 'sun', c: '#0FA38E', name: P11.seans, file: 'seans.html' },
  { ico: 'star', c: '#7C5CFA', name: P11.age, file: 'yosh.html' }
);
// Вид сайта «по умолчанию» (ученику не виден): коробка сеансов — jadval, время — soat; у карточек небольшой отступ по бокам.
PR.base = '.javon,.jadval{background-color:#F1F3F4;border-radius:10px}' +
  '.karta,.soat{font-family:Arial,Helvetica,sans-serif;font-size:15px;padding:8px 10px;border-radius:8px;text-align:center;margin:0 3px}';
// Хук открыт на первой вкладке — «Афиша»; о gap и flex-wrap в хуке ни слова: афиши стоят в середине полки.
PR.hook = {
  page: p11Afisha,
  css: ['  .javon {', '    display: flex;', '    justify-content: center;', '    align-items: center;', '    height: 90px;', '  }',
    '  .karta { background-color: gold; }']
};
// «Своя» страница части 1 — возраст зрителей: код из т4 попадает в вывод и в артефакт.
PR.ownPage = p11Shelf(P11.age, [P11.a6, P11.a12, P11.a16]);
PR.ownGiven = ['.javon { display: flex; height: 110px; }', '.karta { background-color: khaki; }'];
PR.ownDefault = '.javon {\n  justify-content: flex-end;\n  align-items: flex-start;\n}';

// Расписание сеансов: коробка jadval, в ней три времени soat.
const p11Sched = (pk) => '<h1>' + pk(P11.seans) + '</h1><div class="jadval">' +
  ['10:00', '14:00', '18:00'].map((t) => '<div class="soat">' + t + '</div>').join('') + '</div>';
// Новый Chrome (158) отдаёт вычисленное flex-end как «flow-end» (и так же start) — принимаем оба написания.
const p11Right = (v) => /^(flex-end|flow-end|end)$/.test(v);
const p11Start = (v) => /^(flex-start|flow-start|start)$/.test(v);

PR.tasks.splice(0, PR.tasks.length,
  // Т1 · заменить значение: афиши в середину полки (flex-start → center). Рамка стоит на значении.
  (pk) => cpTask(1, {
    kind: 'change-value', single: true, code0: '.javon { justify-content: flex-start; }', answer: '.javon { justify-content: center; }',
    page: p11Afisha, given: [P11_SHELF, '.karta { background-color: gold; }'],
    goal: (D) => (D.cs('.javon', 'justify-content') === 'center' ? null : C.t1.no),
    sample: ['.menyu { justify-content: flex-end; }'],
    drill: { single: true, code0: '.javon { justify-content: center; }', answer: '.javon { justify-content: flex-start; }',
      goal: (D) => (p11Start(D.cs('.javon', 'justify-content')) ? null : C.t1.drillNo) }
  }),
  // Т2 · вписать свойство и значение в пустое правило: угощения на дно полки (align-items: flex-end).
  (pk) => cpTask(2, {
    kind: 'write-declaration', code0: '.javon {\n  \n}', answer: '.javon {\n  align-items: flex-end;\n}',
    page: p11Shelf(P11.bufet, [P11.b1, P11.b2, P11.b3]), given: ['.javon { display: flex; height: 110px; }', '.karta { background-color: lightpink; }'],
    goal: (D) => {
      if (p11Right(D.cs('.javon', 'align-items'))) return null;
      const j = D.cs('.javon', 'justify-content');
      if (j !== 'normal' && !p11Start(j)) return C.t2.axis;
      return C.t2.no;
    },
    sample: ['.menyu {', '  align-items: center;', '}'],
    drill: { code0: '.javon {\n  \n}', answer: '.javon {\n  align-items: flex-start;\n}',
      goal: (D) => (p11Start(D.cs('.javon', 'align-items')) ? null : C.t2.drillNo) }
  }),
  // Т3 · правило целиком: время сеансов в ряд и от края до края (display: flex — урок 10, space-between — урок 11).
  (pk) => cpTask(3, {
    kind: 'write-rule', code0: '', answer: '.jadval {\n  display: flex;\n  justify-content: space-between;\n}',
    page: p11Sched, given: ['.soat { background-color: lightgreen; }'],
    htmlAid: () => ['<div class="jadval">', '  <div class="soat">10:00</div> …', '</div>'],
    goal: (D) => {
      if (D.cs('.jadval', 'display') !== 'flex') return D.cs('.soat', 'display') === 'flex' ? C.t3.item : C.t3.noFlex;
      const j = D.cs('.jadval', 'justify-content');
      if (j === 'space-between') return null;
      return j === 'normal' || p11Start(j) ? C.t3.spread : C.t3.no;
    },
    sample: ['.menyu {', '  display: flex;', '  justify-content: center;', '}'],
    drill: { code0: '', answer: '.javon {\n  display: flex;\n  justify-content: flex-end;\n}',
      page: p11Afisha, given: ['.karta { background-color: gold; }'],
      htmlAid: () => ['<div class="javon">', '  <div class="karta">…</div> …', '</div>'],
      goal: (D) => (D.cs('.javon', 'display') === 'flex' && p11Right(D.cs('.javon', 'justify-content')) ? null : C.t3.drillNo) }
  }),
  // Т4 · НОВОЕ: починить два значения, поменявшиеся местами. Значки возраста — в верхний правый угол:
  // вправо ведёт justify-content (flex-end), вверх — align-items (flex-start). Решение — любой порядок строк.
  (pk, store) => cpTask(4, {
    kind: 'fix', code0: '.javon {\n  justify-content: flex-start;\n  align-items: flex-end;\n}',
    answer: '.javon {\n  justify-content: flex-end;\n  align-items: flex-start;\n}',
    page: p11Shelf(P11.age, [P11.a6, P11.a12, P11.a16]), given: ['.javon { display: flex; height: 110px; }', '.karta { background-color: khaki; }'],
    goal: (D) => {
      if (!p11Right(D.cs('.javon', 'justify-content'))) return C.t4.needRight;
      if (!p11Start(D.cs('.javon', 'align-items'))) return C.t4.needTop;
      return null;
    },
    sample: ['.menyu {', '  justify-content: center;', '  align-items: flex-end;', '}'],
    drill: { single: true, code0: '.javon { justify-content: flex-end; align-items: flex-start; }',
      answer: '.javon { justify-content: flex-end; align-items: flex-end; }',
      goal: (D) => (p11Right(D.cs('.javon', 'justify-content')) && p11Right(D.cs('.javon', 'align-items')) ? null : C.t4.drillNo) },
    onSolved: (st) => store.set('myCss', st.code.trim())
  })
);

Object.assign(UI, {
  finishP1: L3("Amaliyotni tugatish", 'Завершить практику', 'Finish the practice'),
  nextPart: L3("Keyingi dars: gap va flex-wrap", 'Следующий урок: gap и flex-wrap', 'Next lesson: gap and flex-wrap')
});

// ── Тексты. Звучат: say, broke, done, ok, hints, no …; печатаются: eyebrow, ask, roles. ──
for (const key of Object.keys(C)) delete C[key];
Object.assign(C, {
  s1: {
    eyebrow: L3("Kodining kinoteatri", 'Кинотеатр Коди', 'Kodi’s cinema'),
    say: L3("Salom! Kinoteatrimga yangi filmlar keldi, afishalarini saytga ham osib qo'ydim. Qarang-chi, uchalasi javonning qoq o'rtasida turibdi: ularni Flexbox tekislab turibdi. Tepadagi to'rtta varaq esa saytning to'rtta sahifasi: afisha, bufet, seanslar va yosh chegarasi. Endi saytni yangilayman, yangi filmlar hammaga ko'rinsin. «Yangilash»ni bosing-chi!",
      'Привет! В мой кинотеатр пришли новые фильмы, и афиши уже висят на сайте. Смотри: все три стоят точно посередине полки, их выравнивает Flexbox. Четыре вкладки сверху — это четыре страницы сайта: афиша, буфет, сеансы и возраст. Сейчас я обновлю сайт, чтобы новые фильмы увидели все. Нажми «Обновить».',
      'Hi! New films have arrived at my cinema, and their posters are already on the site. Look: all three stand right in the middle of the shelf, and Flexbox keeps them aligned. The four tabs at the top are the site’s four pages: the poster board, the snack bar, showtimes and age limits. Now I’ll update the site so everyone can see the new films. Tap “Refresh”.'),
    broke: L3("Voy, afishalar javondan sirg'alib, bir-birining tagiga tushibdi! CSS kodi o'chib ketibdi, tepadagi varaqlar ham so'ndi.",
      'Ой, афиши съехали и свалились друг под друга! CSS-код стёрся, вкладки сверху погасли.',
      'Oh no, the posters slid down one under another! The CSS code got erased, and the tabs at the top went dark.'),
    done: L3("Filmlarning o'zi yo'qolgani yo'q: HTML joyida turibdi, ketgani faqat tartib. O'tgan darsda ikkita xususiyatni o'rgandik: justify-content chapdan o'ngga tekislaydi, align-items esa tepadan pastga. Tartibni to'rtta sahifada shular qaytaradi. Kodni siz yozasiz.",
      'Сами фильмы не пропали: HTML на месте, ушёл только порядок. На прошлом уроке мы узнали два свойства: justify-content выравнивает слева направо, а align-items сверху вниз. Они и вернут порядок на четырёх страницах. Код пишешь ты.',
      'The films themselves are fine: the HTML is there, only the order is gone. In the last lesson we met two properties: justify-content aligns left to right and align-items aligns top to bottom. They will bring the order back on four pages. You write the code.'),
    ask: L3("«Yangilash» tugmasini bosing", 'Нажми «Обновить»', 'Tap “Refresh”'),
    askDone: L3("Tartib o'rnatamiz: justify-content va align-items", 'Наведём порядок: justify-content и align-items', 'Let’s restore the order: justify-content and align-items')
  },
  t1: {
    eyebrow: L3("Afisha", 'Афиша', 'Now showing'),
    say: L3("Birinchi sahifa, afisha. Tepada xira turgan qoidalar javonni flex qilib, kartochkalarni bo'yab turibdi: ular alohida «asos» faylida bo'lgani uchun yangilanishdan omon qolgan. Tekislash qoidalaridan esa bittasi omon qolibdi, shuning uchun afishalar chap chetga siqilib turibdi. Ularni o'rtaga olib chiqing: qiymatni almashtirsangiz bo'ldi.",
      'Первая страница — афиша. Тусклые правила сверху делают полку flex и красят карточки: они лежат в отдельном файле «основа», поэтому обновление их не тронуло. Из правил выравнивания уцелело только одно, и афиши прижались к левому краю. Выведи их в середину: достаточно заменить значение.',
      'The first page is the poster board. The dim rules above make the shelf flex and color the cards: they live in a separate “base” file, so the update didn’t touch them. Only one of the alignment rules survived, and the posters are squeezed to the left edge. Bring them to the middle: just change the value.'),
    ask: L3("Afishalarni javonning o'rtasiga qo'ying", 'Поставь афиши в середину полки', 'Put the posters in the middle of the shelf'),
    ok: L3("Ana, afishalar javonning qoq o'rtasiga chiqdi! Eshikdan kirgan tomoshabin birinchi bo'lib shularga qaraydi.",
      'Вот, афиши встали точно в середину полки! Зритель, который входит, первым делом увидит именно их.',
      'There, the posters are right in the middle of the shelf! Anyone walking in will see them first.'),
    hints: [
      L3("Qoidadagi qiymatga qarang-chi: flex-start afishalarni qatorning boshiga qo'ygan. Qatorning o'rtasiga qo'yadigan so'zni eslay olasizmi?",
        'Посмотри на значение в правиле: flex-start поставил афиши в начало ряда. Помнишь слово, которое ставит в середину ряда?',
        'Look at the value in the rule: flex-start put the posters at the start of the row. Do you remember the word that puts them in the middle of the row?'),
      L3("Chapdan o'ngga justify-content tekislaydi, o'rta esa inglizchada center bo'ladi. Eski qiymatni o'chirib, o'rniga shu so'zni yozing.",
        'Слева направо выравнивает justify-content, а середина по-английски — center. Сотри старое значение и впиши это слово.',
        'justify-content aligns left to right, and the middle in English is center. Erase the old value and write that word instead.'),
      L3("Kod tagidagi menyu qaysi so'z bilan o'ng chetga o'tgan? Afishalarga esa boshqa so'z kerak, u o'rtaga olib chiqadi. Almashtiring-da, «Tekshirish»ni bosing.",
        'Каким словом меню под кодом уехало к правому краю? Афишам нужно другое слово, которое ведёт в середину. Замени значение и нажми «Проверить».',
        'Which word moved the menu under the code to the right edge? The posters need a different word, the one that leads to the middle. Change the value and tap Check.')
    ],
    no: L3("Afishalar o'rtada turibdimi? Hali yo'q, ular chetda qoldi. O'rtani brauzer center so'zi bilan taniydi.",
      'Афиши стоят посередине? Пока нет, они остались у края. Середину браузер знает по слову center.',
      'Are the posters in the middle? Not yet, they stayed at the edge. The browser knows the middle as center.'),
    drill: L3("endi afishalarni yana chap chetga qaytaring", 'теперь верни афиши к левому краю', 'now move the posters back to the left edge'),
    drillNo: L3("Chap chet qatorning boshi bo'ladi. Qator boshini flex-start deb yozamiz: qiymatni shunga almashtiring.",
      'Левый край — это начало ряда. Начало пишется flex-start: замени значение на него.',
      'The left edge is the start of the row. The start is written flex-start: change the value to it.')
  },
  t2: {
    eyebrow: L3("Bufet", 'Буфет', 'Snack bar'),
    say: L3("Bufet vitrinasida boshqa muammo bor: kartochkalar javonning butun balandligiga cho'zilib ketibdi. Haqiqiy vitrinada popkorn bilan sharbat javon tagida turadi-ku! Qoida bor-u, ichi bo'sh: unga kerakli xususiyat bilan qiymatni yozing. Kartochkalar pastga tushib, javon tagida tursin.",
      'На витрине буфета другая беда: карточки растянулись на всю высоту полки. А на настоящей витрине попкорн и сок стоят на дне полки! Правило есть, но оно пустое: впиши в него нужное свойство и значение. Пусть карточки опустятся и встанут на дно полки.',
      'The snack bar display has a different problem: the cards are stretched to the full height of the shelf. But in a real display case popcorn and juice stand at the bottom! The rule is there, but it’s empty: write the right property and value in it. Let the cards drop to the bottom of the shelf.'),
    ask: L3("Kartochkalarni javon tagiga tushiring", 'Опусти карточки на дно полки', 'Move the cards to the bottom of the shelf'),
    ok: L3("Qoyil! Popkorn bilan sharbat endi javon tagida turibdi, xuddi haqiqiy vitrinadagidek.",
      'Здорово! Попкорн и сок теперь стоят на дне полки, как на настоящей витрине.',
      'Awesome! The popcorn and the juice now sit at the bottom of the shelf, just like in a real display case.'),
    hints: [
      L3("Qatorda tepadan pastga qaysi o'q yuradi: asosiymi yoki ko'ndalangmi? Shu o'q bo'ylab qaysi xususiyat tekislashini eslab ko'ring.",
        'В ряду сверху вниз идёт какая ось: главная или поперечная? Вспомни, какое свойство выравнивает по ней.',
        'In a row, which axis goes top to bottom: the main one or the cross one? Try to recall which property aligns along it.'),
      L3("Ko'ndalang o'qni align-items tekislaydi. Pastki chet esa shu o'qning oxiri, uni flex-end deb yozamiz.",
        'Поперечную ось выравнивает align-items. Низ — это конец этой оси, а конец пишется flex-end.',
        'align-items aligns the cross axis. The bottom is the end of that axis, and the end is written flex-end.'),
      L3("Farqiga qarang: kod tagidagi namunada menyu kartochkalari balandlik bo'yicha o'rtada turibdi, sizga esa pastda kerak. Xususiyat o'sha, qiymati boshqa. Yozib bo'lsangiz, «Tekshirish»ni bosing.",
        'Посмотри, чем они различаются: в образце под кодом карточки меню стоят посередине по высоте, а тебе нужно внизу. Свойство то же, значение другое. Когда впишешь, нажми «Проверить».',
        'Spot the difference: in the example under the code the menu cards stand in the middle of the height, and you need them at the bottom. The property is the same, the value is different. When it’s written, tap Check.')
    ],
    no: L3("Hechqisi yo'q: kartochkalar hali javon tagida turmayapti. Ularni pastga ko'ndalang o'qning oxiri tushiradi, uning nomi flex-end.",
      'Ничего страшного: карточки пока не на дне полки. Вниз их опускает конец поперечной оси, он называется flex-end.',
      'No worries: the cards aren’t at the bottom of the shelf yet. The end of the cross axis drops them down, and it’s called flex-end.'),
    axis: L3("Qarang-chi, kartochkalar javon bo'ylab yon tomonga ketdi, pastga emas. Yonga asosiy o'q yuradi. Pastga tushirish uchun ko'ndalang o'q kerak, uni align-items tekislaydi.",
      'Смотри: карточки поехали вдоль полки, а не вниз. Вбок идёт главная ось. Чтобы опустить карточки, нужна поперечная ось: её выравнивает align-items.',
      'Look: the cards moved along the shelf, not down. Sideways is the main axis. To drop the cards you need the cross axis, and align-items aligns it.'),
    drill: L3("endi kartochkalarni javonning tepasiga ko'taring", 'теперь подними карточки к верху полки', 'now lift the cards to the top of the shelf'),
    drillNo: L3("Pastga flex-end tushirgan edi, tepaga esa boshqa so'z olib chiqadi: ko'ndalang o'qning boshi.",
      'Вниз их опускал flex-end, а вверх поднимет другое слово: начало поперечной оси.',
      'flex-end dropped them down, and a different word lifts them up: the start of the cross axis.')
  },
  t3: {
    eyebrow: L3("Seanslar", 'Сеансы', 'Showtimes'),
    say: L3("Kinoga borishdan oldin hamma seanslar jadvaliga qaraydi, bizning jadvalda esa kod butunlay o'chib ketibdi. Vaqtlar ustun bo'lib, biri ostida biri turibdi. Ularni bir qatorga tering: birinchisi chap chetda, oxirgisi o'ng chetda bo'lsin. Qoidani boshidan oxirigacha o'zingiz yozasiz. Quti qaysi klass bilan atalganini brauzer tagidagi HTML kodidan ko'rasiz.",
      'Перед походом в кино все смотрят расписание сеансов, а в нашем расписании кода не осталось совсем. Время стоит столбиком, одно под другим. Выстрой его в один ряд: первое время у левого края, последнее у правого. Правило ты пишешь целиком сам. Какой класс у коробки, видно в HTML-коде под браузером.',
      'Before going to the movies, everyone checks the showtimes, and in our schedule no code is left at all. The times stand in a column, one under another. Line them up in one row: the first time at the left edge and the last at the right edge. You write the whole rule yourself. The box’s class is in the HTML code under the browser.'),
    ask: L3("Uchala vaqtni bitta qatorga qo'ying: 10:00 chap chetda, 18:00 o'ng chetda", 'Поставь три времени в один ряд: 10:00 у левого края, 18:00 у правого', 'Put the three times in one row: 10:00 at the left edge, 18:00 at the right edge'),
    ok: L3("Mana bu jadval! Seanslar bir qatorga tizildi: birinchisi chapda, oxirgisi o'ngda.",
      'Вот это расписание! Сеансы выстроились в ряд: первое слева, последнее справа.',
      'Now that’s a schedule! The showtimes lined up in a row: the first on the left, the last on the right.'),
    hints: [
      L3("Bu yerda ikkita ish bor: oldin quti qatorga aylanishi kerak, keyin vaqtlar ikki chetga tarqalishi kerak. Qatorga qaysi xususiyat aylantirgan edi, esingizdami?",
        'Тут два дела: сначала коробка должна стать рядом, потом время должно разойтись по краям. Помнишь, какое свойство делает ряд?',
        'There are two jobs here: first the box has to become a row, then the times have to spread to the edges. Do you remember which property makes a row?'),
      L3("Qoida jadval klassiga yoziladi. Ichiga ikkita xususiyat kerak: display bilan flex, justify-content bilan space-between.",
        'Правило пишется для класса jadval. Внутри два свойства: display со значением flex и justify-content со значением space-between.',
        'The rule is for the jadval class. Two properties go inside: display with flex and justify-content with space-between.'),
      L3("Qoida qisqa: oldin quti qator bo'ladi, keyin qator ichidagilar tarqaladi. Kod tagidagi namuna ham shunday tuzilgan, faqat unda menyu o'rtaga yig'ilgan. Sizda esa vaqtlar chetlarga tarqalishi kerak. Yozing, keyin «Tekshirish»ni bosing.",
        'Правило короткое: сначала коробка становится рядом, потом то, что внутри, расходится. Образец под кодом устроен так же, только там меню собралось в середине. А у тебя время должно разойтись по краям. Впиши, потом нажми «Проверить».',
        'The rule is short: first the box becomes a row, then what’s inside spreads out. The example under the code is built the same way, only there the menu gathers in the middle. And you need the times to spread to the edges. Write it and tap Check.')
    ],
    noFlex: L3("Hozircha vaqtlar ustun bo'lib turibdi. Oldin qutini flex qilish kerak: display xususiyatiga flex qiymatini bering.",
      'Время пока стоит столбиком. Сначала сделай коробку flex: дай display значение flex.',
      'The times are still in a column. First make the box flex: give display the value flex.'),
    item: L3("Bu qoida har bir vaqtning o'ziga tushib qolibdi. Qatorga tizilishi kerak bo'lgani esa ularni o'rab turgan tashqi quti: jadval klassi.",
      'Это правило попало самим временам. А в ряд должна встать внешняя коробка, внутри которой они лежат: класс jadval.',
      'This rule landed on the times themselves. What has to become a row is the outer box that holds them: the jadval class.'),
    spread: L3("Vaqtlar qatorga tizildi, lekin chap chetda to'planib qoldi. Ularni ikki chetga tarqating: buni space-between qiladi.",
      'Время встало в ряд, но собралось у левого края. Разведи его по краям: это делает space-between.',
      'The times are in a row, but they gathered at the left edge. Spread them to the edges: space-between does that.'),
    no: L3("Vaqtlar qatorda turibdi, lekin chetdan chetgacha yoyilmagan. Ikki chetga tarqatadigani space-between.",
      'Время в ряд, но не от края до края. Разводит по краям space-between.',
      'The times are in a row, but not edge to edge. space-between spreads them to the edges.'),
    drill: L3("endi afishalarni ham qatorga tizing va o'ng chetga olib boring", 'теперь выстрой в ряд афиши и прижми их к правому краю', 'now line up the posters in a row and push them to the right edge'),
    drillNo: L3("Qoida javon klassiga yoziladi. Seanslar jadvalida ikki ish qilgan edingiz: qator yasash va uni chetga olib borish. Bu yerda ham shu ikkisi kerak, faqat o'ng chetning nomi boshqa.",
      'Правило пишется для класса javon. В расписании сеансов было два дела: сделать ряд и выровнять его. Здесь нужны те же два, только у правого края другое имя.',
      'The rule is for the javon class. In the showtimes there were two jobs: make a row and align it. You need the same two here, only the right edge has a different name.')
  },
  t4: {
    eyebrow: L3("Yosh chegarasi", 'Возраст', 'Age limit'),
    say: L3("Bu sahifaning kodini kechasi uyqusirab yozgan edim: yosh belgilari javonning tepa o'ng burchagida turishi kerak, ular esa pastki chap burchakka tushib qolibdi. Yana justify-content bilan align-items qiymatlarini chalkashtirib yuboribman-da. Qaysi biri qayoqqa yurishini o'ylab, kodni tuzatib bering.",
      'Код этой страницы я писал ночью, засыпая на ходу: значки возраста должны стоять в верхнем правом углу полки, а они упали в нижний левый. Я опять перепутал значения justify-content и align-items. Подумай, какое свойство куда ведёт, и почини код.',
      'I wrote this page’s code at night, half asleep: the age badges belong in the top right corner of the shelf, but they dropped to the bottom left. I mixed up the justify-content and align-items values again. Think about which property goes which way, and fix the code.'),
    ask: L3("Yosh belgilarini javonning tepa o'ng burchagiga qo'ying", 'Поставь значки возраста в верхний правый угол полки', 'Put the age badges in the top right corner of the shelf'),
    ok: L3("Topdingiz! Belgilar tepa o'ng burchakka chiqdi: o'ngga justify-content olib bordi, tepaga align-items.",
      'Нашлось! Значки поднялись в верхний правый угол: вправо их повёл justify-content, вверх — align-items.',
      'Got it! The badges moved to the top right corner: justify-content took them right and align-items took them up.'),
    hints: [
      L3("Ikkala xususiyat ham joyida turibdi, faqat qiymatlari o'rin almashgan. Qatorda chapdan o'ngga qaysi biri yuradi, tepadan pastga qaysi biri?",
        'Оба свойства на месте, поменялись только значения. Какое из них в ряду идёт слева направо, а какое сверху вниз?',
        'Both properties are in place, only the values have swapped. In a row, which one goes left to right and which one goes top to bottom?'),
      L3("Chapdan o'ngga justify-content yuradi, tepadan pastga align-items. O'ng chet qatorning oxiri, tepa esa ko'ndalang o'qning boshi: o'ngga flex-end olib boradi, tepaga flex-start.",
        'Слева направо идёт justify-content, сверху вниз — align-items. Правый край — конец ряда, а верх — начало поперечной оси: вправо ведёт flex-end, вверх — flex-start.',
        'justify-content goes left to right and align-items goes top to bottom. The right edge is the end of the row, and the top is the start of the cross axis: flex-end leads right, flex-start leads up.'),
      L3("Namunada menyu pastda, o'rtada turibdi: pastga uni align-items tushirgan, o'rtaga esa justify-content olib chiqqan. Siz ham ikkala qatorni shunday o'ylab ko'ring, keyin qiymatlarni almashtirib, «Tekshirish»ni bosing.",
        'В образце меню стоит внизу посередине: вниз его опустил align-items, а в середину вывел justify-content. Так же подумай про обе свои строки, потом поменяй значения и нажми «Проверить».',
        'In the example the menu stands at the bottom, in the middle: align-items dropped it down, and justify-content brought it to the middle. Think the same way about both of your lines, then swap the values and tap Check.')
    ],
    needRight: L3("Belgilar o'ng chetga o'tmadi. O'ngga qatorning oxiri olib boradi, uni esa justify-content boshqaradi.",
      'Значки не перешли к правому краю. Вправо ведёт конец ряда, и им управляет justify-content.',
      'The badges didn’t move to the right edge. The end of the row takes them right, and justify-content controls it.'),
    needTop: L3("Belgilar o'ngda turibdi, lekin tepaga chiqmadi. Tepaga ko'ndalang o'qning boshi olib chiqadi, uni align-items boshqaradi.",
      'Значки уже справа, но наверх не поднялись. Вверх ведёт начало поперечной оси, и им управляет align-items.',
      'The badges are on the right, but they haven’t moved up. The start of the cross axis takes them up, and align-items controls it.'),
    no: L3("Kod ishlayapti, lekin belgilar tepa o'ng burchakda emas. Qaysi qiymat qaysi xususiyatda turganini yana bir tekshirib ko'ring.",
      'Код работает, но значки не в верхнем правом углу. Проверь ещё раз, какое значение стоит у какого свойства.',
      'The code works, but the badges aren’t in the top right corner. Check once more which value sits with which property.'),
    drill: L3("endi belgilarni pastki o'ng burchakka tushiring", 'теперь опусти значки в нижний правый угол', 'now drop the badges to the bottom right corner'),
    drillNo: L3("Belgilar hali pastki o'ng burchakda emas. O'ngda turishi uchun qaysi qator qoladi, pastga tushishi uchun qaysi biri o'zgaradi?",
      'Значки пока не в нижнем правом углу. Какая строка остаётся, чтобы они были справа, и какая меняется, чтобы они опустились?',
      'The badges aren’t in the bottom right corner yet. Which line stays to keep them on the right, and which one changes to drop them down?')
  },
  e1: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Kinoteatrimning to'rtta sahifasi ham yana tartibda, buni sizning qoidalaringiz qildi!", 'Все четыре страницы моего кинотеатра снова в порядке, и это сделали твои правила!', 'All four pages of my cinema are back in order, and your rules did it!') },
      { k: 'a', text: L3("Afishalarni javonning o'rtasiga justify-content qo'ydi: u chapdan o'ngga tekislaydi.", 'Афиши в середину полки поставил justify-content: он выравнивает слева направо.', 'justify-content put the posters in the middle of the shelf: it aligns left to right.') },
      { k: 'b', text: L3("Bufet kartochkalarini javon tagiga align-items tushirdi: u tepadan pastga tekislaydi.", 'Карточки буфета на дно полки опустил align-items: он выравнивает сверху вниз.', 'align-items dropped the snack bar cards to the bottom of the shelf: it aligns top to bottom.') },
      { k: 'c', text: L3("Seanslar jadvalida oldin display qatorga aylantirdi, keyin space-between vaqtlarni ikki chetga tarqatdi.", 'В расписании сеансов сначала display сделал ряд, а потом space-between развёл время по краям.', 'In the showtimes, display made the row first, then space-between spread the times to the edges.') },
      { k: 'd', text: L3("Yosh belgilarida esa ikkalasi birga ishladi: o'ngga justify-content olib bordi, tepaga align-items.", 'А у значков возраста сработали оба вместе: вправо повёл justify-content, вверх — align-items.', 'And with the age badges both worked together: justify-content took them right and align-items took them up.') },
      { k: null, text: L3("Ikkala o'q ham o'z joyida: ish chiroyli bo'ldi! Afishalar esa bir-biriga juda yaqin turibdi, shuning uchun keyingi darsda oralariga joy ochamiz, sig'maganlarini esa pastga o'tkazamiz.", 'Обе оси на своих местах: работа получилась красивой! А афиши стоят слишком близко друг к другу, поэтому на следующем уроке дадим им место между собой и перенесём вниз то, что не поместилось.', 'Both axes are in their places: the work turned out great! The posters still stand too close together, so in the next lesson we’ll give them room and move down whatever doesn’t fit.') }
    ],
    roles: {
      a: L3("justify-content — chapdan o'ngga", 'justify-content — слева направо', 'justify-content — left to right'),
      b: L3("align-items — tepadan pastga", 'align-items — сверху вниз', 'align-items — top to bottom'),
      c: L3("display: flex va space-between", 'display: flex и space-between', 'display: flex and space-between'),
      d: L3("ikkala o'q birga", 'обе оси вместе', 'both axes together')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
});

// ─────────────────────────────────────────────────────────────────────────────
// E1 · ВЫВОД ЧАСТИ 1: четыре вкладки горят, на странице — значки возраста в углу полки и два свойства ученика;
// плашки загораются за речью. Готовые правила полки (ownGiven) в окне работают, в редакторе — только код ученика.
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
            <CpBrowser tabs={tabs} cur={3}><CpPage html={PR.ownPage(pick)} css={(PR.ownGiven || []).join('\n') + '\n' + own} base={PR.base} vw={PR.ownVw} /></CpBrowser>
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
