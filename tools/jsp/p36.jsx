// =============================================================================
// ===== ПРАКТИКА 36 · «Boylar ro'yxati» · к теме 36 «Фильтрация: filter» =====
// ЗАМЫСЕЛ (10.12.2026). Коди отбирает игроков со 100 монетами и больше: team.filter(isRich) без сохранения — team.length
// всё ещё 4. Ученик: filter в рамке и сохранение в коробку (скрытая команда) → rich[0] — первый богатый (рамка) → почини
// проверку пустого результата: rich === undefined → rich.length === 0 (доп. — filter без let) → свои медали: число
// медалистов и их имена (скрытые очки; никого).
// =============================================================================
const META = {
  lessonId: 'javascript-20p2-poisk-i-filtraciya',
  module: 'javascript-m1-osnovy',
  lessonTitle: { uz: "36-amaliyot. Boylar ro'yxati", ru: 'Практика 36. Список богачей', en: 'Practice 36. The rich list' }
};
const P36 = {
  none: L3("Boylar yo'q", 'Богачей нет', 'No rich players'),
  rich: L3("Boylar: ", 'Богачей: ', 'Rich players: '),
  medal: L3("Medalchilar: ", 'Медалистов: ', 'Medalists: ')
};
const TM = (a) => ['let team = ['].concat(a.map((x, i) => '  { name: "' + x[0] + '", coins: ' + x[1] + ' }' + (i < a.length - 1 ? ',' : '')), ['];']);
const A0 = [['Ali', 50], ['Lola', 120], ['Sardor', 90], ['Madina', 150]];
const RICH = (op) => ['function isRich(p) {', '  return p.coins ' + (op == null ? '>=' : op) + ' 100;', '}'];
const sw = (a, b) => [[TM(a).join('\n'), TM(b).join('\n')]];
const SC0 = ['let scores = [', '  { name: "Ali", score: 120 },', '  { name: "Lola", score: 80 },', '  { name: "Sardor", score: 100 },', '  { name: "Madina", score: 60 }', '];'];

const PR = {
  file: 'script.js',
  mem: true,
  next: L3("Massivni o'zgartirish: map", 'Преобразование массива: map', 'Transforming an array: map'),
  tabs: [
    { ico: 'coin', c: '#7C5CFA', name: L3("filter", 'filter', 'filter') },
    { ico: 'star', c: '#F59E0B', name: L3("Birinchi", 'Первый', 'First') },
    { ico: 'key', c: '#0FA38E', name: L3("Bo'sh", 'Пусто', 'Empty') },
    { ico: 'cup', c: '#FA4F28', name: L3("Medallar", 'Медали', 'Medals') }
  ],
  hook: { code: () => TM(A0).concat(RICH(), ['team.filter(isRich);', 'console.log(team.length);']) },
  ownPre: () => SC0,
  ownDefault: (pk) => ['function good(p) {', '  return p.score >= 100;', '}', 'let best = scores.filter(good);', 'console.log("' + pk(P36.medal) + '" + best.length);', 'for (let i = 0; i < best.length; i++) {', '  console.log(best[i].name);', '}'].join('\n'),
  tasks: [
    // З1 · filter в рамке, результат — в коробке rich. Скрытая команда: у Ali ровно 100.
    (pk) => {
      const code = (v) => TM(A0).concat(RICH(), ['let rich = team.' + v + '(isRich);', 'console.log(rich.length);']).join('\n');
      const B = [['Ali', 100], ['Lola', 120], ['Sardor', 90], ['Madina', 150]];
      return jpTask(1, {
        kind: 'slot-filter', code0: code(''), answer: code('filter'), ph: L3("buyruq", 'команда', 'command'), want: ['2'],
        goal: (R) => (jpSame(R, ['2']) && jpSame(R.with(sw(A0, B)), ['3']) ? null : false),
        why: (R) => {
          if (R.err) return /team\.forEach/.test(R.src) ? C.t1.each : null;
          if (R.out[0] === 'undefined') return C.t1.find;
          if (R.out[0] === '4') return C.t1.all;
          return C.t1.no;
        },
        sample: ['let rich = team.filter(isRich);'],
        drill: (() => {
          const dc = (v) => TM(A0).concat(RICH(v), ['let rich = team.filter(isRich);', 'console.log(rich.length);']).join('\n');
          return { code0: dc(''), answer: dc('>='), want: ['2'],
            goal: (R) => (jpSame(R, ['2']) && jpSame(R.with(sw(A0, B)), ['3']) ? null : C.t1.drillNo) };
        })()
      });
    },
    // З2 · первый богатый: rich[0].name. Скрытая команда — другой первый.
    (pk) => {
      const code = (v) => TM(A0).concat(RICH(), ['let rich = team.filter(isRich);', 'console.log(rich[' + v + '].name);']).join('\n');
      const B = [['Ali', 300], ['Lola', 10], ['Sardor', 90], ['Madina', 150]];
      return jpTask(2, {
        kind: 'slot-first', code0: code(''), answer: code('0'), ph: L3("indeks", 'индекс', 'index'), want: ['Lola'],
        goal: (R) => (jpSame(R, ['Lola']) && jpSame(R.with(sw(A0, B)), ['Ali']) ? null : false),
        why: (R) => {
          if (R.out[0] === 'Madina') return C.t2.one;
          if (R.err) return null;
          return C.t2.no;
        },
        sample: ['console.log(rich[0].name);'],
        drill: (() => {
          const dc = (v) => TM(A0).concat(RICH(), ['let rich = team.filter(isRich);', 'console.log(rich.' + v + ');']).join('\n');
          return { code0: dc(''), answer: dc('length'), want: ['2'],
            goal: (R) => (jpSame(R, ['2']) ? null : C.t2.drillNo) };
        })()
      });
    },
    // З3 · пустой результат — не undefined, а массив с length 0. Скрытая команда с богачами.
    (pk) => {
      const P = [['Ali', 50], ['Lola', 20], ['Sardor', 90]];
      const body = (c) => TM(P).concat(RICH(), ['let rich = team.filter(isRich);', 'if (' + c + ') {', '  console.log("' + pk(P36.none) + '");', '} else {', '  console.log("' + pk(P36.rich) + '" + rich.length);', '}']).join('\n');
      const want = [pk(P36.none)];
      return jpTask(3, {
        kind: 'fix-filter-empty', show0: true, code0: body('rich === undefined'), answer: body('rich.length === 0'), want,
        goal: (R) => (jpSame(R, want) && jpSame(R.with(sw(P, A0)), [pk(P36.rich) + '2']) ? null : false),
        why: (R) => {
          if (R.err) return null;
          if (R.out[0] === pk(P36.rich) + '0') return C.t3.undef;
          if (jpSame(R, want)) return C.t3.always;
          return C.t3.no;
        },
        sample: ['if (rich.length === 0) {'],
        drill: (() => {
          const dc = (x) => TM(A0).concat(RICH(), [x + 'team.filter(isRich);', 'console.log(rich.length);']).join('\n');
          return { show0: true, code0: dc(''), answer: dc('let rich = '), want: ['2'],
            goal: (R) => (jpSame(R, ['2']) ? null : C.t3.drillNo) };
        })()
      });
    },
    // З4 · свои медали: число медалистов (очки от 100) и их имена. Скрытые очки; никого.
    (pk, store) => {
      const want = [pk(P36.medal) + '2', 'Ali', 'Sardor'];
      const t1 = [['score: 120', 'score: 99'], ['score: 80', 'score: 100']];
      const t2 = [['score: 120', 'score: 9'], ['score: 100', 'score: 10']];
      return jpTask(4, {
        kind: 'own-filter', big: true, pre: SC0, code0: '', answer: PR.ownDefault(pk), want,
        list: [
          { t: L3("filter bilan, natija qutida", 'через filter, результат в коробке', 'with filter, the result in a box'), ok: (R) => !R.err && /let\s+\w+\s*=\s*scores\.filter\(/.test(R.src) },
          { t: L3("medalchilar soni chiqdi", 'вышло число медалистов', 'the number of medalists printed'), ok: (R) => !R.err && R.out[0] === want[0] },
          { t: L3("ularning ismlari chiqdi", 'вышли их имена', 'their names printed'), ok: (R) => jpSame(R, want) },
          { t: L3("boshqa ochkolarda ham ishlaydi", 'работает и с другими очками', 'works with other scores too'), ok: (R) => jpSame(R.with(t1), [pk(P36.medal) + '2', 'Lola', 'Sardor']) && jpSame(R.with(t2), [pk(P36.medal) + '0']) }
        ],
        goal: (R) => {
          if (R.err) return false;
          if (!/\.filter\(/.test(R.src)) return C.t4.noFilter;
          if (R.out[0] === pk(P36.medal) + 'undefined') return C.t4.find;
          if (R.out[0] === pk(P36.medal) + '1') return C.t4.edge;
          if (R.out[0] !== want[0]) return /return/.test(R.src) ? C.t4.count : C.t4.noReturn;
          if (!jpSame(R, want)) return /undefined/.test(R.out.join(' ')) ? C.t4.over : C.t4.names;
          if (!jpSame(R.with(t1), [pk(P36.medal) + '2', 'Lola', 'Sardor']) || !jpSame(R.with(t2), [pk(P36.medal) + '0'])) return C.t4.byHand;
          return null;
        },
        sample: ['function good(p) {', '  return ...;', '}', 'let best = scores.filter(good);', 'console.log(...);', 'for (...) { ... }'],
        onSolved: (st) => store.set('myCode', st.code.trim())
      });
    }
  ]
};

const C = {
  s1: {
    eyebrow: L3("Jamoa", 'Команда', 'Team'),
    say: L3("Salom! Men 100 va undan ko'p tangasi bor o'yinchilarni ajratmoqchiman. filter ni yozdim, keyin nechtaligini chiqaraman. Ikkita chiqishi kerak. Ishga tushiring!",
      'Привет! Хочу отобрать игроков, у которых 100 монет и больше. Написал filter, потом выведу, сколько их. Должно выйти два. Запусти!',
      'Hi! I want to pick out the players with 100 coins or more. I wrote filter, then I print how many there are. It should be two. Run it!'),
    broke: L3("4? Hamma o'yinchilar qoldi!", '4? Остались все игроки!', '4? All the players are still there!'),
    done: L3("Tushundim: filter team ni o'zgartirmaydi. U mos kelganlardan yangi massiv yasaydi va uni qaytaradi. Shu massivni rich qutisiga solish kerak. To'rtta topshiriqda sinaymiz.",
      'Понял: filter не меняет team. Он делает новый массив из подходящих и возвращает его. Этот массив нужно положить в коробку rich. Проверим в четырёх заданиях.',
      'Got it: filter doesn’t change team. It makes a new array of the matching ones and returns it. You need to put that array in the rich box. Let’s try it in four tasks.'),
    ask: L3("«Ishga tushirish»ni bosing", 'Нажми «Запустить»', 'Tap “Run”'),
    askDone: L3("Boylarni yig'amiz", 'Соберём богачей', 'Let’s collect the rich ones')
  },
  t1: {
    eyebrow: L3("filter", 'filter', 'filter'),
    say: L3("Boshlaymiz! Natija endi rich qutisiga tushadi. Qaysi buyruq hamma mos o'yinchilarni yangi massivga yig'adi? Ramkaga yozing.",
      'Начнём! Результат теперь попадает в коробку rich. Какая команда собирает всех подходящих игроков в новый массив? Впиши в рамку.',
      'Let’s start! The result now goes into the rich box. Which command collects all matching players into a new array? Type it in the box.'),
    ask: L3("Ramkaga buyruq nomini yozing", 'Впиши в рамку имя команды', 'Type the command name in the box'),
    ok: L3("Zo'r! Ikkita boy o'yinchi!", 'Отлично! Два богатых игрока!', 'Great! Two rich players!'),
    hints: [
      L3("«Saralash, elakdan o'tkazish» inglizcha: filter.", '«Отфильтровать» по-английски: filter.', '“To filter” in English: filter.'),
      L3("filter: kichik harflar bilan.", 'filter: маленькими буквами.', 'filter: in lowercase.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    find: L3("find bitta o'yinchini beradi, uning length i yo'q. Hammasini yig'ish uchun filter kerak.", 'find отдаёт одного игрока, у него нет length. Чтобы собрать всех, нужен filter.', 'find gives one player, who has no length. To collect all of them you need filter.'),
    all: L3("4 chiqdi: bu buyruq hech kimni ajratmadi. Ajratadigani filter.", 'Вышло 4: эта команда никого не отобрала. Отбирает filter.', 'It printed 4: this command didn’t pick anyone out. filter does.'),
    each: L3("forEach hech narsa qaytarmaydi: rich bo'sh qoldi. filter kerak.", 'forEach ничего не возвращает: rich остался пустым. Нужен filter.', 'forEach returns nothing: rich stayed empty. You need filter.'),
    no: L3("Hali emas: konsolda 2 chiqsin.", 'Пока нет: в консоли должно выйти 2.', 'Not yet: the console should show 2.'),
    drill: L3("100 va undan ko'p: qaysi belgi?", '100 и больше: какой знак?', '100 or more: which sign?'),
    drillNo: L3("Hali emas: roppa-rosa 100 ham hisoblanadi, katta yoki teng belgisi kerak.", 'Пока нет: ровно 100 тоже считается, нужен знак «больше или равно».', 'Not yet: exactly 100 counts too, you need “greater than or equal”.')
  },
  t2: {
    eyebrow: L3("Birinchi", 'Первый', 'First'),
    say: L3("rich endi massiv! Undan birinchi boyning ismini olamiz. Qaysi indeks birinchisi? Ramkaga yozing.",
      'rich теперь массив! Возьмём из него имя первого богача. Какой индекс у первого? Впиши в рамку.',
      'rich is an array now! Let’s take the first rich player’s name from it. What index is the first one? Type it in the box.'),
    ask: L3("Ramkaga indeksni yozing", 'Впиши в рамку индекс', 'Type the index in the box'),
    ok: L3("Ajoyib! Birinchi boy topildi!", 'Класс! Первый богач найден!', 'Awesome! The first rich player is found!'),
    hints: [
      L3("filter ham oddiy massiv beradi: indekslar noldan.", 'filter тоже отдаёт обычный массив: индексы с нуля.', 'filter gives an ordinary array too: indexes start at zero.'),
      L3("Birinchisi: 0.", 'Первый: 0.', 'The first one: 0.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    one: L3("Madina chiqdi, u ikkinchi. Indekslar noldan boshlanadi.", 'Вышла Madina, она вторая. Индексы начинаются с нуля.', 'Madina printed, she’s second. Indexes start at zero.'),
    no: L3("Hali emas: konsolda Lola chiqsin.", 'Пока нет: в консоли должна выйти Lola.', 'Not yet: the console should show Lola.'),
    drill: L3("nechta boy borligini chiqaring", 'выведи, сколько богачей', 'print how many rich players there are'),
    drillNo: L3("Hali emas: massivdagi elementlar soni length da.", 'Пока нет: число элементов массива — в length.', 'Not yet: the number of elements is in length.')
  },
  t3: {
    eyebrow: L3("Bo'sh", 'Пусто', 'Empty'),
    say: L3("Ikkalasi tayyor! Bu jamoada boylar yo'q, «Boylar yo'q» chiqishi kerak. Lekin «Boylar: 0» chiqyapti. Shartga qarang va tuzating.",
      'Оба готовы! В этой команде богачей нет, должно выйти «Богачей нет». А выходит «Богачей: 0». Посмотри на условие и почини.',
      'Both done! There are no rich players on this team, so it should say “No rich players”. But it says “Rich players: 0”. Look at the condition and fix it.'),
    ask: L3("Shartni tuzating", 'Почини условие', 'Fix the condition'),
    ok: L3("Mana bu ish! Bo'sh massiv ham tushunildi!", 'Вот это да! Пустой массив тоже понят!', 'That’s it! The empty array is understood too!'),
    hints: [
      L3("filter hech kim topmasa ham massiv beradi, faqat bo'sh. U undefined emas.", 'filter, даже если никого не нашёл, отдаёт массив, только пустой. Это не undefined.', 'Even if filter finds no one, it gives an array, just empty. It isn’t undefined.'),
      L3("Bo'sh massivning length i nolga teng: rich ning length i nolmi, shuni tekshiring.", 'У пустого массива length равен нулю: проверяй, равен ли нулю length у rich.', 'An empty array’s length is zero: check whether rich’s length is zero.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    undef: L3("rich undefined emas, u bo'sh massiv. Uning length ini tekshiring.", 'rich — не undefined, а пустой массив. Проверяй его length.', 'rich isn’t undefined, it’s an empty array. Check its length.'),
    always: L3("Boylar bor jamoada ham «Boylar yo'q» chiqyapti: soni nolmi, shuni tekshiring.", 'Даже в команде с богачами выходит «Богачей нет»: проверяй, равно ли число нулю.', 'Even on a team with rich players it says “No rich players”: check whether the count is zero.'),
    no: L3("Hali emas: konsolda «Boylar yo'q» chiqsin.", 'Пока нет: в консоли должно выйти «Богачей нет».', 'Not yet: the console should show “No rich players”.'),
    drill: L3("bu yerda rich yo'q", 'здесь нет rich', 'there’s no rich here'),
    drillNo: L3("Hali emas: filter natijasini let rich qutisiga soling.", 'Пока нет: положи результат filter в коробку let rich.', 'Not yet: put the filter result in the let rich box.')
  },
  t4: {
    eyebrow: L3("Medallar", 'Медали', 'Medals'),
    say: L3("Hammasi ishlayapti! Endi o'z kodingiz: scores massivi bor. 100 va undan ko'p ochkolilar medal oladi. Oldin «Medalchilar: 2» kabi sonini, keyin har birining ismini chiqaring. Men boshqa ochkolarda ham sinayman.",
      'Всё работает! Теперь свой код: есть массив scores. Медаль получают те, у кого 100 очков и больше. Сначала выведи число, как «Медалистов: 2», потом имя каждого. Я проверю и на других очках.',
      'Everything works! Now your own code: there’s a scores array. Players with 100 points or more get a medal. First print the count like “Medalists: 2”, then each one’s name. I’ll test with other scores too.'),
    ask: L3("Medalchilarni chiqaring", 'Выведи медалистов', 'Print the medalists'),
    ok: L3("Ura! Medallar egalarini topdi!", 'Ура! Медали нашли хозяев!', 'Hooray! The medals found their owners!'),
    hints: [
      L3("Kerak: tekshiruv funksiyasi, filter natijasi qutida, soni va sikl.", 'Нужно: функция-проверка, результат filter в коробке, число и цикл.', 'You need: a check function, the filter result in a box, the count, and a loop.'),
      L3("Shart: p.score katta yoki teng 100. Keyin best.length va sikl bilan best[i].name.", 'Условие: p.score больше или равно 100. Потом best.length и циклом best[i].name.', 'Condition: p.score greater than or equal to 100. Then best.length and best[i].name in a loop.'),
      L3("Namunani to'ldiring.", 'Дополни образец.', 'Fill in the example.')
    ],
    noFilter: L3("filter yo'q: bu topshiriq filter haqida.", 'Нет filter: это задание про filter.', 'There’s no filter: this task is about filter.'),
    find: L3("Soni undefined: find bitta beradi. Hammasi uchun filter.", 'Число — undefined: find отдаёт одного. Для всех — filter.', 'The count is undefined: find gives one. For all of them use filter.'),
    edge: L3("Bitta medal chiqdi: roppa-rosa 100 ham hisoblanadi.", 'Вышла одна медаль: ровно 100 тоже считается.', 'One medal came out: exactly 100 counts too.'),
    noReturn: L3("Soni noto'g'ri: tekshiruvda return bormi?", 'Число неверное: есть ли return в проверке?', 'The count is wrong: does the check have return?'),
    count: L3("Birinchi qatorda «Medalchilar: 2» chiqsin.", 'В первой строке должно выйти «Медалистов: 2».', 'The first line should show “Medalists: 2”.'),
    over: L3("undefined chiqdi: sikl length dan oshib ketdi.", 'Вышло undefined: цикл ушёл дальше length.', 'undefined printed: the loop went past length.'),
    names: L3("Soni to'g'ri, endi har birining ismini chiqaring.", 'Число верное, теперь выведи имя каждого.', 'The count is right, now print each one’s name.'),
    byHand: L3("Boshqa ochkolarda ishlamadi: ismlar yoki son qo'lda yozilgan.", 'С другими очками не сработало: имена или число написаны руками.', 'It didn’t work with other scores: the names or the number were typed by hand.'),
    no: L3("Hali tayyor emas: ro'yxatga qarang.", 'Пока не готово: посмотри на чек-лист.', 'Not ready yet: check the checklist.')
  },
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Endi kerakli hamma narsani bir qatorda ajrata olasiz!", 'Теперь ты отбираешь всё нужное одной строкой!', 'Now you can pick out everything you need in one line!') },
      { k: 'a', text: L3("filter mos kelganlardan yangi massiv yasaydi.", 'filter делает новый массив из подходящих.', 'filter makes a new array from the matching ones.') },
      { k: 'b', text: L3("Natijani qutiga solish kerak, eski massiv o'zgarmaydi.", 'Результат нужно положить в коробку, старый массив не меняется.', 'The result must go in a box; the old array doesn’t change.') },
      { k: 'c', text: L3("Hech kim bo'lmasa: bo'sh massiv, length nol.", 'Если никого нет: пустой массив, length равен нулю.', 'If there’s nobody: an empty array with length zero.') },
      { k: null, text: L3("Keyingi darsda massivdan yangi ma'lumot yasaymiz: map. Ko'rishguncha!", 'На следующем уроке будем делать из массива новые данные: map. До встречи!', 'Next lesson we’ll make new data from an array: map. See you!') }
    ],
    roles: {
      a: L3("team.filter(isRich)", 'team.filter(isRich)', 'team.filter(isRich)'),
      b: L3("let rich", 'let rich', 'let rich'),
      c: L3("rich.length", 'rich.length', 'rich.length')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
};
