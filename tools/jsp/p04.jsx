// =============================================================================
// ===== ПРАКТИКА 4 · «Qulflangan quti» · к теме 4 «Константы: const» =====
// ЗАМЫСЕЛ (09.12.2026). В игре есть то, что не меняется (имя игры, ключ, число уровней), и то, что меняется
// (очки, жизни). Ученик: let → const у того, что не меняется → расставить const и let по смыслу → почини
// «Assignment to constant variable» → свои настройки игры (const и let, let меняется). «Xotira» рядом. 6 слайдов.
// =============================================================================
const META = {
  lessonId: 'javascript-02p2-peremennye',
  module: 'javascript-m1-osnovy',
  lessonTitle: { uz: "4-amaliyot. Qulflangan quti", ru: 'Практика 4. Запертая коробка', en: 'Practice 4. The locked box' }
};
const lg = (s) => 'console.log(' + s + ');';
const p4Kind = (R, n) => { const b = R.box(n); return b ? b.kind : null; };
const p4Kinds = (R, k) => (jpQuotes(R.code).match(new RegExp('\\b' + k + '\\s+[A-Za-z_$]', 'g')) || []).length;
const p4Changed = (R) => {
  const lets = Array.from(jpQuotes(R.code).matchAll(/\blet\s+([A-Za-z_$][\w$]*)/g)).map((m) => m[1]);
  return lets.some((n) => new RegExp('^\\s*' + n.replace(/\$/g, '\\$') + '\\s*(=(?!=)|\\+=|-=|\\*=|\\+\\+|--)', 'm').test(jpQuotes(R.code)));
};

const PR = {
  file: 'script.js',
  mem: true,
  next: L3("Ma'lumot turlari", 'Типы данных', 'Data types'),
  tabs: [
    { ico: 'key', c: '#F59E0B', name: L3("Kalit", 'Ключ', 'Key') },
    { ico: 'game', c: '#7C5CFA', name: L3("O'yinchi", 'Игрок', 'Player') },
    { ico: 'shield', c: '#0FA38E', name: L3("Jonlar", 'Жизни', 'Lives') },
    { ico: 'save', c: '#FA4F28', name: L3("Sozlamalarim", 'Мои настройки', 'My settings') }
  ],
  hook: { code: () => ['const gameName = "Kodi Run";', 'gameName = "Oops";', lg('gameName')] },
  ownDefault: () => ['const maxLevel = 10;', 'let level = 1;', 'level = level + 1;', lg('maxLevel'), lg('level')].join('\n'),
  tasks: [
    // З1 · ключ не меняется: let → const.
    () => jpTask(1, {
      kind: 'slot-const', code0: 'let key = "oltin";\n' + lg('key'), answer: 'const key = "oltin";\n' + lg('key'), ph: L3("so'z", 'слово', 'word'),
      want: ['oltin'], goal: (R) => (jpSame(R, ['oltin']) && p4Kind(R, 'key') === 'const' ? null : C.t1.no),
      sample: ['const gameName = "Kodi Run";'],
      drill: { code0: 'let maxLevel = 10;\n' + lg('maxLevel'), answer: 'const maxLevel = 10;\n' + lg('maxLevel'), want: ['10'],
        goal: (R) => (jpSame(R, ['10']) && p4Kind(R, 'maxLevel') === 'const' ? null : C.t1.drillNo) }
    }),
    // З2 · по смыслу: имя игрока не меняется — const, очки меняются — let.
    () => jpTask(2, {
      kind: 'const-or-let', code0: ['playerName = "Kodi";', 'score = 0;', 'score = 10;', lg('playerName'), lg('score')].join('\n'),
      answer: ['const playerName = "Kodi";', 'let score = 0;', 'score = 10;', lg('playerName'), lg('score')].join('\n'),
      want: ['Kodi', '10'],
      goal: (R) => (jpSame(R, ['Kodi', '10']) && p4Kind(R, 'playerName') === 'const' && p4Kind(R, 'score') === 'let' ? null : false),
      why: (R) => {
        if (R.err) return null;
        if (p4Kind(R, 'playerName') !== 'const') return p4Kind(R, 'playerName') === 'let' ? C.t2.nameLet : C.t2.noKw;
        if (p4Kind(R, 'score') !== 'let') return C.t2.noKw;
        return null;
      },
      sample: ['const gameName = "Kodi Run";', 'let lives = 3;', 'lives = 2;'],
      drill: { code0: ['city = "Toshkent";', 'speed = 1;', 'speed = 5;', lg('city'), lg('speed')].join('\n'), answer: ['const city = "Toshkent";', 'let speed = 1;', 'speed = 5;', lg('city'), lg('speed')].join('\n'),
        want: ['Toshkent', '5'], goal: (R) => (jpSame(R, ['Toshkent', '5']) && p4Kind(R, 'city') === 'const' && p4Kind(R, 'speed') === 'let' ? null : C.t2.drillNo) }
    }),
    // З3 · почини: const не даёт поменять жизни.
    () => jpTask(3, {
      kind: 'fix-const', show0: true, code0: ['const lives = 3;', 'lives = 2;', lg('lives')].join('\n'), answer: ['let lives = 3;', 'lives = 2;', lg('lives')].join('\n'),
      want: ['2'], goal: (R) => (jpSame(R, ['2']) ? null : C.t3.no),
      why: (R) => (!R.err && jpSame(R, ['3']) ? C.t3.deleted : null),
      sample: ['let coins = 5;', 'coins = 7;', lg('coins')],
      drill: { show0: true, code0: ['const level;', lg('level')].join('\n'), answer: ['const level = 1;', lg('level')].join('\n'), want: ['1'],
        goal: (R) => (jpSame(R, ['1']) ? null : C.t3.drillNo) }
    }),
    // З4 · свои настройки: хотя бы один const и один let, let меняется, всё в консоли.
    (pk, store) => jpTask(4, {
      kind: 'own-settings', big: true, code0: '', answer: ['const maxLevel = 10;', 'let level = 1;', 'level = level + 1;', lg('maxLevel'), lg('level')].join('\n'),
      list: [
        { t: L3("bitta const quti", 'одна коробка const', 'one const box'), ok: (R) => p4Kinds(R, 'const') >= 1 && !R.err },
        { t: L3("bitta let quti", 'одна коробка let', 'one let box'), ok: (R) => p4Kinds(R, 'let') >= 1 && !R.err },
        { t: L3("let qutisi o'zgaradi", 'коробка let меняется', 'the let box changes'), ok: (R) => p4Changed(R) && !R.err },
        { t: L3("konsolda ikki qator", 'в консоли две строки', 'two lines in the console'), ok: (R) => R.out.length >= 2 && !R.err }
      ],
      goal: (R) => {
        if (R.err) return false;
        if (!p4Kinds(R, 'const')) return C.t4.noConst;
        if (!p4Kinds(R, 'let')) return C.t4.noLet;
        if (!p4Changed(R)) return C.t4.change;
        if (R.out.length < 2) return C.t4.out;
        return null;
      },
      sample: ['const hero = "Kodi";', 'let gems = 0;', 'gems = gems + 3;', lg('hero'), lg('gems')],
      onSolved: (st) => store.set('myCode', st.code.trim())
    })
  ]
};

const C = {
  s1: {
    eyebrow: L3("Kodi Run", 'Kodi Run', 'Kodi Run'),
    say: L3("Salom! O'yinim nomi const qutisida turibdi: Kodi Run. Ikkinchi qatorda esa men uni boshqa nomga almashtirmoqchi bo'ldim. Qani, ishga tushiring: nima bo'larkin?",
      'Привет! Имя моей игры лежит в коробке const: Kodi Run. А во второй строке я решил поменять его на другое. Запусти: что будет?',
      'Hi! My game’s name is in a const box: Kodi Run. On the second line I tried to change it to another name. Run it: what will happen?'),
    broke: L3("Qizil yozuv! JavaScript nomni almashtirishga yo'l qo'ymadi.", 'Красная строка! JavaScript не дал поменять имя.', 'A red line! JavaScript didn’t let me change the name.'),
    done: L3("To'g'ri qildi! const quti qulflangan: unga qiymat bir marta beriladi va boshqa o'zgarmaydi. O'yin nomi o'zgarmasligi kerak, shuning uchun u const. Ochkolar, jonlar o'zgaradi, ular let. Endi to'rtta topshiriqda qaysi quti qulflanishini o'zingiz hal qilasiz.",
      'И правильно! Коробка const заперта: значение дают один раз, и оно больше не меняется. Имя игры не должно меняться, поэтому оно const. Очки и жизни меняются — они let. В четырёх заданиях ты сам решишь, какую коробку запирать.',
      'And rightly so! A const box is locked: it gets a value once and it never changes. The game’s name shouldn’t change, so it’s const. Points and lives change, so they’re let. In four tasks you’ll decide which box to lock.'),
    ask: L3("«Ishga tushirish»ni bosing", 'Нажми «Запустить»', 'Tap “Run”'),
    askDone: L3("Qaysi quti qulflanadi: to'rtta topshiriq", 'Какую коробку запереть: четыре задания', 'Which box to lock: four tasks')
  },
  t1: {
    eyebrow: L3("Kalit", 'Ключ', 'Key'),
    say: L3("Boshlaymiz! Sandiqning kaliti doim oltin, u hech qachon o'zgarmaydi. Hozir esa u let qutisida turibdi. Kalitni qulflangan qutiga o'tkazing: let so'zini const bilan almashtiring.",
      'Начнём! Ключ от сундука всегда золотой и никогда не меняется. А сейчас он лежит в коробке let. Переложи ключ в запертую коробку: замени let на const.',
      'Let’s start! The chest key is always gold and never changes. But right now it’s in a let box. Move the key into a locked box: replace let with const.'),
    ask: L3("let o'rniga const yozing", 'Замени let на const', 'Replace let with const'),
    ok: L3("Zo'r! «Xotira»ga qarang: kalit qulflangan qutida!", 'Отлично! Посмотри в «Память»: ключ в запертой коробке!', 'Great! Look at Memory: the key is in a locked box!'),
    hints: [
      L3("Ramkadagi so'z qutining turini aytadi. O'zgarmaydigan quti uchun qaysi so'z kerak edi?", 'Слово в рамке говорит, какая это коробка. Какое слово нужно для той, что не меняется?', 'The word in the box says what kind of box it is. Which word is for a box that doesn’t change?'),
      L3("O'zgarmaydigan quti const deb yaratiladi: c, o, n, s, t.", 'Неизменяемую коробку создают словом const: c, o, n, s, t.', 'A box that doesn’t change is created with const: c, o, n, s, t.'),
      L3("Namunada o'yin nomi const qutida. Kalitni ham shunday yarating.", 'В образце имя игры в коробке const. Создай ключ так же.', 'In the example the game’s name is in a const box. Create the key the same way.')
    ],
    no: L3("Kalit hali qulflangan qutida emas. Ramkada const so'zi turishi kerak.", 'Ключ ещё не в запертой коробке. В рамке должно быть слово const.', 'The key isn’t in a locked box yet. The word const must be in the box.'),
    drill: L3("darajalar soni ham o'zgarmaydi: maxLevel qutisini qulflang", 'число уровней тоже не меняется: запри maxLevel', 'the number of levels doesn’t change either: lock maxLevel'),
    drillNo: L3("maxLevel hali let qutisida. Uni const bilan yarating.", 'maxLevel пока в коробке let. Создай его через const.', 'maxLevel is still in a let box. Create it with const.')
  },
  t2: {
    eyebrow: L3("O'yinchi", 'Игрок', 'Player'),
    say: L3("Kalit qulflandi! Bu kodda ikkita quti bor, lekin hech biri let yoki const bilan yaratilmagan. O'ylab ko'ring: o'yinchining ismi o'zgaradimi? Ochkolar-chi? Har biriga mos so'zni qo'ying.",
      'Ключ заперт! Здесь две коробки, но ни одна не создана через let или const. Подумай: меняется ли имя игрока? А очки? Поставь каждой подходящее слово.',
      'The key is locked! There are two boxes here, but neither is created with let or const. Think: does the player’s name change? What about the points? Give each the right word.'),
    ask: L3("Qutilarga const yoki let qo'ying", 'Поставь коробкам const или let', 'Give the boxes const or let'),
    ok: L3("Ajoyib! Ism qulflandi, ochkolar esa bemalol o'zgaradi!", 'Класс! Имя заперто, а очки спокойно меняются!', 'Awesome! The name is locked, and the points change freely!'),
    hints: [
      L3("Kodning pastiga qarang: qaysi quti keyinroq yangi qiymat oladi? O'sha quti o'zgaradi.", 'Посмотри ниже: какая коробка потом получает новое значение? Она и меняется.', 'Look further down: which box gets a new value later? That’s the one that changes.'),
      L3("score keyin 10 ga aylanadi, demak u let. playerName esa o'zgarmaydi, u const. Bu so'zlarni faqat birinchi ikki qatorga qo'ying.", 'score потом становится 10, значит он let. playerName не меняется — он const. Эти слова ставь только в первые две строки.', 'score later becomes 10, so it’s let. playerName doesn’t change, so it’s const. Put these words only on the first two lines.'),
      L3("Namunada ham bitta const va bitta let bor. Kodingizni shunday tartibga keltiring.", 'В образце тоже один const и один let. Сделай так же.', 'The example also has one const and one let. Arrange your code the same way.')
    ],
    nameLet: L3("Ism let qutisida qoldi. U o'yin davomida o'zgarmaydi, shuning uchun uni qulflang: const.", 'Имя осталось в коробке let. Оно не меняется, поэтому запри его: const.', 'The name is still in a let box. It doesn’t change, so lock it: const.'),
    noKw: L3("Hamma qutilar let yoki const bilan yaratilishi kerak. Birinchi ikki qatorga qarang.", 'Каждую коробку нужно создать через let или const. Посмотри на первые две строки.', 'Every box must be created with let or const. Look at the first two lines.'),
    no: L3("Qutilar hali to'g'ri yaratilmadi: ism const, ochkolar let bo'lishi kerak.", 'Коробки пока не те: имя — const, очки — let.', 'The boxes aren’t right yet: the name is const, the points are let.'),
    drill: L3("shahar o'zgarmaydi, tezlik o'zgaradi: so'zlarni qo'ying", 'город не меняется, скорость меняется: расставь слова', 'the city doesn’t change, the speed does: add the words'),
    drillNo: L3("Hali emas: city qulflanadi, speed esa let bo'ladi.", 'Пока нет: city запирается, speed — let.', 'Not yet: city is locked, speed is let.')
  },
  t3: {
    eyebrow: L3("Jonlar", 'Жизни', 'Lives'),
    say: L3("Ikkita sahifa tayyor! Bu kodda esa qahramon bir jonini yo'qotishi kerak edi, lekin konsolda qizil yozuv. O'qing-chi: JavaScript nimaga qarshi? Jonlar 2 bo'lib qolsin, buning uchun nimani o'zgartirasiz?",
      'Две страницы готовы! Здесь герой должен потерять жизнь, но в консоли красная строка. Прочитай: против чего JavaScript? Пусть жизней станет 2 — что для этого поменять?',
      'Two pages done! Here the hero should lose a life, but there’s a red line in the console. Read it: what is JavaScript against? Make the lives become 2: what do you change?'),
    ask: L3("Tuzating: konsolda 2 chiqsin", 'Почини: пусть в консоли будет 2', 'Fix it: the console should show 2'),
    ok: L3("Mana bu ish! Jonlar o'zgaradi, demak ular let qutisida yashaydi!", 'Вот это да! Жизни меняются, значит им место в коробке let!', 'That’s it! Lives change, so they live in a let box!'),
    hints: [
      L3("Qizil yozuv constant variable deydi: qulflangan qutiga yangi qiymat berib bo'lmaydi. Jonlar o'zgarishi kerakmi?", 'Красная строка говорит constant variable: в запертую коробку нельзя положить новое. А жизни должны меняться?', 'The red line says constant variable: you can’t put a new value in a locked box. Should lives change?'),
      L3("Jonlar o'zgaradi, demak birinchi qatorda const emas, let turishi kerak.", 'Жизни меняются, значит в первой строке нужен не const, а let.', 'Lives change, so the first line needs let, not const.'),
      L3("Namunada o'zgaradigan quti let bilan yaratilgan. Siz ham shunday qiling.", 'В образце меняющаяся коробка создана через let. Сделай так же.', 'In the example the changing box is made with let. Do the same.')
    ],
    deleted: L3("Qizil yozuv yo'qoldi, lekin jonlar 3 bo'lib qoldi. O'zgartirish qatorini o'chirmang: qutining turini almashtiring.", 'Красного нет, но жизней осталось 3. Не удаляй строку с изменением: поменяй вид коробки.', 'The red line is gone, but there are still 3 lives. Don’t delete the line that changes it: change the kind of box.'),
    no: L3("Konsolda hali 2 chiqmadi. lives qutisi o'zgara oladigan bo'lishi kerak.", 'В консоли пока не 2. Коробка lives должна уметь меняться.', 'The console doesn’t show 2 yet. The lives box must be able to change.'),
    drill: L3("bu yerda const qutisi qiymatsiz qolibdi, tuzating", 'здесь коробка const осталась без значения, почини', 'here a const box was left without a value, fix it'),
    drillNo: L3("Konsolda hali 1 chiqmadi. const qutisiga qiymat darhol beriladi: tenglik belgisi va 1.", 'В консоли пока не 1. Коробке const значение дают сразу: «равно» и 1.', 'The console doesn’t show 1 yet. A const box gets its value right away: equals and 1.')
  },
  t4: {
    eyebrow: L3("Sozlamalarim", 'Мои настройки', 'My settings'),
    say: L3("Uchta topshiriq bajarildi! Endi o'z o'yiningizning sozlamalari: o'zgarmaydigan narsa const qutisiga, o'zgaradigani let qutisiga. let qutisining qiymatini keyinroq o'zgartiring va ikkalasini konsolga chiqaring.",
      'Три задания позади! Теперь настройки своей игры: то, что не меняется, — в коробку const, то, что меняется, — в let. Потом поменяй значение let и выведи обе коробки.',
      'Three tasks done! Now your own game’s settings: what doesn’t change goes in a const box, what changes goes in a let box. Then change the let value and print both.'),
    ask: L3("O'z sozlamalaringizni yozing: const va let", 'Напиши свои настройки: const и let', 'Write your own settings: const and let'),
    ok: L3("Ura! Sozlamalaringiz tayyor: nima qulflangan, nima o'zgaradi, hammasi aniq!", 'Ура! Настройки готовы: что заперто, а что меняется — всё ясно!', 'Hooray! Your settings are ready: what’s locked and what changes is all clear!'),
    hints: [
      L3("Avval o'zgarmaydigan narsani tanlang, masalan, darajalar soni yoki qahramon ismi.", 'Сначала выбери то, что не меняется: например, число уровней или имя героя.', 'First choose something that doesn’t change: for example, the number of levels or the hero’s name.'),
      L3("const bilan bitta quti, let bilan bitta quti. Keyin let qutisiga let siz yangi qiymat bering va ikkita console.log yozing.", 'Одна коробка через const, одна через let. Потом дай let новое значение без let и напиши два console.log.', 'One box with const, one with let. Then give the let box a new value without let and write two console.log lines.'),
      L3("Namunani o'zingizning nomlaringiz bilan yozing.", 'Напиши образец со своими именами.', 'Write the example with your own names.')
    ],
    noConst: L3("Hali const qutisi yo'q: o'zgarmaydigan narsa uchun bitta quti yarating.", 'Пока нет коробки const: создай одну для того, что не меняется.', 'There’s no const box yet: create one for something that doesn’t change.'),
    noLet: L3("Hali let qutisi yo'q: o'zgaradigan narsa uchun bitta quti yarating.", 'Пока нет коробки let: создай одну для того, что меняется.', 'There’s no let box yet: create one for something that changes.'),
    change: L3("let qutisi bor, lekin u o'zgarmayapti. Pastroqda unga let siz yangi qiymat bering.", 'Коробка let есть, но не меняется. Ниже дай ей новое значение без let.', 'The let box is there, but it doesn’t change. Further down, give it a new value without let.'),
    out: L3("Qutilarni konsolga chiqarish qoldi: console.log yozing.", 'Осталось вывести коробки: напиши console.log.', 'Now print the boxes: write console.log.'),
    no: L3("Sozlamalar hali tayyor emas: ro'yxatga qarang.", 'Настройки пока не готовы: посмотри на список.', 'The settings aren’t ready yet: check the list.')
  },
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Endi siz qaysi quti qulflanishini o'zingiz hal qilasiz!", 'Теперь ты сам решаешь, какую коробку запереть!', 'Now you decide which box to lock!') },
      { k: 'a', text: L3("const qutisi qulflangan: qiymat bir marta va darhol beriladi.", 'Коробка const заперта: значение дают один раз и сразу.', 'A const box is locked: it gets a value once, right away.') },
      { k: 'b', text: L3("O'zgaradigan narsa let qutisida yashaydi.", 'То, что меняется, живёт в коробке let.', 'What changes lives in a let box.') },
      { k: 'c', text: L3("const qutisini o'zgartirmoqchi bo'lsangiz, konsol qizil yozuv bilan to'xtatadi.", 'Попробуешь поменять const — консоль остановит красной строкой.', 'Try to change a const and the console stops you with a red line.') },
      { k: null, text: L3("Keyingi darsda qutilardagi narsalarning turlari bilan tanishamiz: matn, son va ha yoki yo'q. Ko'rishguncha!", 'На следующем уроке — что бывает в коробках: текст, число и да или нет. До встречи!', 'Next lesson: what goes in the boxes, text, numbers and yes or no. See you!') }
    ],
    roles: {
      a: L3("const — qulflangan", 'const — заперта', 'const — locked'),
      b: L3("let — o'zgaradi", 'let — меняется', 'let — changes'),
      c: L3("Assignment to constant", 'Assignment to constant', 'Assignment to constant')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
};
