// =============================================================================
// ===== ПРАКТИКА 22 · «Kodi jamoasi» · к теме 22 «Массив объектов» =====
// ЗАМЫСЕЛ (09.12.2026). Коди собрал команду: массив team, в каждой ячейке объект-игрок. Выводит team.name —
// undefined: у массива нет имени, имя — у игрока в ячейке. Ученик: team[1].name после текста (рамка; скрытая
// команда) → в цикле имя и монеты каждого (рамка; скрытая команда из двух) → почини сумму монет, где
// складываются целые объекты (скрытая команда) → свой список объектов: массив из 3+ объектов, for по length,
// вывод имя[i].свойство (скрытый прогон: в массив добавлен ещё один объект — он тоже должен выйти).
// =============================================================================
const META = {
  lessonId: 'javascript-12p2-obekty',
  module: 'javascript-m1-osnovy',
  lessonTitle: { uz: "22-amaliyot. Kodi jamoasi", ru: 'Практика 22. Команда Коди', en: 'Practice 22. Kodi’s team' }
};
const P22 = {
  second: L3("Ikkinchi: ", 'Второй: ', 'Second: '),
  total: L3("Jami: ", 'Итого: ', 'Total: '),
  age: L3(" yosh", ' год', ' years')
};
const TEAM = ['let team = [', '  { name: "Ali", coins: 120 },', '  { name: "Lola", coins: 40 },', '  { name: "Sardor", coins: 90 }', '];'];
const TEAM2 = ['let team = [', '  { name: "Bek", coins: 10 },', '  { name: "Zara", coins: 70 }', '];'];
const TEAM4 = ['let team = [', '  { name: "Nodir", coins: 5 },', '  { name: "Malika", coins: 60 },', '  { name: "Jasur", coins: 30 },', '  { name: "Dina", coins: 15 }', '];'];
const swapTeam = (to) => [[TEAM.join('\n'), to.join('\n')]];
// Первый массив объектов в коде ученика и он же с ещё одним объектом (копия последнего с другими значениями).
const p22Lit = (code) => { const m = /=\s*(\[\s*\{[\s\S]*?\}\s*,?\s*\])/.exec(jpQuotes(code)); return m ? m[1] : null; };
function p22Grow(lit) {
  const objs = lit.match(/\{[^{}]*\}/g) || [];
  if (!objs.length) return lit;
  const alt = objs[objs.length - 1].replace(/:\s*(-?\d+(?:\.\d+)?)/g, ': 999').replace(/:\s*(["'`])[^"'`]*\1/g, ': "Zzz"');
  return lit.replace(/,?\s*\]$/, ', ' + alt + ']');
}
const p22For = (src) => /\bfor\s*\(\s*(let|var)\s+\w+\s*=[^;]*;[^;]*\.length[^;]*;[^)]*\)/.test(src);
const p22Chain = (src) => /\w\s*\[\s*i\s*\]\s*\.\s*[A-Za-z_$]/.test(src);

const PR = {
  file: 'script.js',
  mem: true,
  next: L3("DOM: querySelector", 'DOM: querySelector', 'DOM: querySelector'),
  tabs: [
    { ico: 'heart', c: '#7C5CFA', name: L3("Ikkinchi", 'Второй', 'Second') },
    { ico: 'book', c: '#0FA38E', name: L3("Ro'yxat", 'Список', 'List') },
    { ico: 'coin', c: '#F59E0B', name: L3("Jami", 'Итого', 'Total') },
    { ico: 'star', c: '#FA4F28', name: L3("Mening ro'yxatim", 'Мой список', 'My list') }
  ],
  hook: { code: () => TEAM.concat(['console.log(team.name);']) },
  ownDefault: (pk) => ['let pets = [', '  { name: "Mosh", age: 2 },', '  { name: "Bars", age: 5 },', '  { name: "Laylo", age: 1 }', '];', 'for (let i = 0; i < pets.length; i++) {', '  console.log(pets[i].name + ": " + pets[i].age + "' + pk(P22.age) + '");', '}'].join('\n'),
  tasks: [
    // З1 · team[1].name после текста. Скрытая команда из четырёх.
    (pk) => {
      const code = (v) => TEAM.concat(['console.log("' + pk(P22.second) + '" + ' + v + ');']).join('\n');
      const want = [pk(P22.second) + 'Lola'];
      return jpTask(1, {
        kind: 'slot-objarr-read', code0: code(''), answer: code('team[1].name'), ph: L3("ikkinchi o'yinchining ismi", 'имя второго игрока', 'the second player’s name'),
        want,
        goal: (R) => (jpSame(R, want) && jpSame(R.with(swapTeam(TEAM4)), [pk(P22.second) + 'Malika']) ? null : false),
        why: (R) => {
          if (R.err && /Cannot read properties of undefined/.test(R.err.text)) return C.t1.edge;
          if (R.err && /is not defined/.test(R.err.text)) return C.t1.noArr;
          if (R.err) return null;
          const o = R.out.join(' ');
          if (/object Object|\{/.test(o)) return C.t1.whole;
          if (/Sardor/.test(o)) return C.t1.fromOne;
          if (/Ali/.test(o)) return C.t1.first;
          if (/undefined/.test(o)) return /\]\s*\./.test(R.src) ? C.t1.typo : C.t1.noIdx;
          if (/team/.test(o)) return C.t1.quoted;
          if (/\d/.test(o)) return C.t1.wrongKey;
          if (jpSame(R, want)) return C.t1.byHand;
          return C.t1.no;
        },
        sample: ['console.log("' + pk(P22.second) + '" + team[1].name);'],
        drill: (() => {
          const dc = (v) => TEAM.concat(['console.log(' + v + ');']).join('\n');
          return { code0: dc(''), answer: dc('team[0].coins'), want: ['120'],
            goal: (R) => (jpSame(R, ['120']) && jpSame(R.with(swapTeam(TEAM4)), ['5']) ? null : C.t1.drillNo) };
        })()
      });
    },
    // З2 · в цикле имя и монеты каждого: «Ali: 120». Скрытая команда из двух.
    (pk) => {
      const code = (v) => TEAM.concat(['for (let i = 0; i < team.length; i++) {', '  console.log(' + v + ');', '}']).join('\n');
      const want = ['Ali: 120', 'Lola: 40', 'Sardor: 90'];
      return jpTask(2, {
        kind: 'slot-objarr-loop', code0: code(''), answer: code('team[i].name + ": " + team[i].coins'), ph: L3("ism va tangalar", 'имя и монеты', 'name and coins'),
        want,
        goal: (R) => (jpSame(R, want) && jpSame(R.with(swapTeam(TEAM2)), ['Bek: 10', 'Zara: 70']) ? null : false),
        why: (R) => {
          if (R.err && /Cannot read properties of undefined/.test(R.err.text)) return C.t2.edge;
          if (R.err) return null;
          const o = R.out.map(String);
          if (o.some((x) => /object Object|\{/.test(x))) return C.t2.whole;
          if (o.some((x) => /undefined/.test(x))) return C.t2.noProp;
          if (o.length === 3 && o.every((x) => x === o[0])) return /\[\s*\d/.test(R.src) ? C.t2.noI : C.t2.byHand;
          if (o.length && /^[A-Za-z]+\d+$/.test(o[0])) return C.t2.glue;
          if (o.length && o.every((x) => /^\w+$/.test(x))) return C.t2.half;
          if (jpSame(R, want)) return C.t2.byHand;
          return C.t2.no;
        },
        sample: ['  console.log(team[i].name + ": " + team[i].coins);'],
        drill: (() => {
          const dc = (v) => TEAM.concat(['for (let i = 0; i < team.length; i++) {', '  console.log(' + v + ');', '}']).join('\n');
          return { code0: dc(''), answer: dc('team[i].coins'), want: ['120', '40', '90'],
            goal: (R) => (jpSame(R, ['120', '40', '90']) && jpSame(R.with(swapTeam(TEAM2)), ['10', '70']) ? null : C.t2.drillNo) };
        })()
      });
    },
    // З3 · почини сумму монет: складываются целые объекты. Скрытая команда из четырёх.
    (pk) => {
      const body = (x) => TEAM.concat(['let total = 0;', 'for (let i = 0; i < team.length; i++) {', '  total += ' + x + ';', '}', 'console.log("' + pk(P22.total) + '" + total);']).join('\n');
      const want = [pk(P22.total) + '250'];
      return jpTask(3, {
        kind: 'fix-objarr-sum', show0: true, code0: body('team[i]'), answer: body('team[i].coins'), want,
        goal: (R) => (jpSame(R, want) && jpSame(R.with(swapTeam(TEAM4)), [pk(P22.total) + '110']) ? null : false),
        why: (R) => {
          if (R.err) return null;
          const o = R.out.join(' ');
          if (/object Object/.test(o)) return C.t3.obj;
          if (/NaN|undefined/.test(o)) return C.t3.nan;
          if (/[A-Za-z]{3,}\w*$/.test(o.replace(pk(P22.total), ''))) return C.t3.names;
          if (jpSame(R, want)) return C.t3.byHand;
          return C.t3.no;
        },
        sample: ['  total += team[i].coins;'],
        drill: (() => {
          const b = (op) => TEAM.concat(['for (let i = 0; i ' + op + ' team.length; i++) {', '  console.log(team[i].name);', '}']).join('\n');
          return { show0: true, code0: b('<='), answer: b('<'), want: ['Ali', 'Lola', 'Sardor'],
            goal: (R) => (jpSame(R, ['Ali', 'Lola', 'Sardor']) && jpSame(R.with(swapTeam(TEAM2)), ['Bek', 'Zara']) ? null : C.t3.drillNo) };
        })()
      });
    },
    // З4 · свой список объектов: 3+ объектов, for по length, вывод имя[i].свойство. Скрытый прогон: +1 объект.
    (pk, store) => jpTask(4, {
      kind: 'own-objarr', big: true, code0: '', answer: PR.ownDefault(pk),
      list: [
        { t: L3("massivda kamida 3 ta obyekt", 'в массиве не меньше 3 объектов', 'at least 3 objects in the array'), ok: (R) => !R.err && p22Count(R) >= 3 },
        { t: L3("for, shartda length", 'for, в условии length', 'for with length in the condition'), ok: (R) => !R.err && p22For(R.src) },
        { t: L3("ichida nom[i].xossa", 'внутри имя[i].свойство', 'name[i].property inside'), ok: (R) => !R.err && p22Chain(R.src) },
        { t: L3("hammasi chiqdi, yangisi ham", 'вышли все, и новый тоже', 'all came out, the new one too'), ok: (R) => !R.err && p22Ok(R) }
      ],
      goal: (R) => {
        if (R.err) return false;
        if (!p22Lit(R.code)) return /=\s*\{/.test(R.code) ? C.t4.oneObj : C.t4.noArr;
        if (p22Count(R) < 3) return C.t4.few;
        if (!/\bfor\s*\(/.test(R.src)) return C.t4.noFor;
        if (!p22Chain(R.src)) return /\w\s*\[\s*i\s*\]/.test(R.src) ? C.t4.noProp : C.t4.noIdx;
        if (R.out.some((x) => /object Object|\{/.test(String(x)))) return C.t4.whole;
        if (R.out.some((x) => /undefined/.test(String(x)))) return C.t4.undef;
        if (!p22For(R.src)) return C.t4.byHand;
        if (!p22Ok(R)) return C.t4.missed;
        return null;
      },
      sample: ['let cars = [', '  { name: "...", speed: 100 },', '  { name: "...", speed: 80 },', '  { name: "...", speed: 120 }', '];', 'for (let i = 0; i < cars.length; i++) {', '  console.log(cars[i].name + ": " + cars[i].speed);', '}'],
      onSolved: (st) => store.set('myCode', st.code.trim())
    })
  ]
};
// Сколько объектов в первом массиве ученика (по «Памяти»).
const p22Count = (R) => { const b = jpMemOf(R).find((x) => Array.isArray(x.val) && x.val.length && x.val.every((v) => v && typeof v === 'object' && !Array.isArray(v))); return b ? b.val.length : 0; };
// С ещё одним объектом в массиве вывод растёт, и в нём есть значение нового объекта.
function p22Ok(R) {
  const lit = p22Lit(R.code);
  if (!lit || !R.out.length) return false;
  const H = R.with([[lit, p22Grow(lit)]]);
  if (H.err) return false;
  const s = H.out.join(' | ');
  return H.out.length > R.out.length && (s.indexOf('Zzz') >= 0 || s.indexOf('999') >= 0);
}

const C = {
  s1: {
    eyebrow: L3("Ikkinchi", 'Второй', 'Second'),
    say: L3("Salom! Jamoamni bitta massivga yig'dim: har katakda bitta o'yinchi obyekti, ismi va tangalari bilan. Endi ismlarni chiqaraman. Ishga tushiring!",
      'Привет! Я собрал команду в один массив: в каждой ячейке объект-игрок с именем и монетами. Теперь выведу имена. Запусти!',
      'Hi! I put my team into one array: each cell holds a player object with a name and coins. Now I’ll print the names. Run it!'),
    broke: L3("undefined! Ismlar qayerda?", 'undefined! Где имена?', 'undefined! Where are the names?'),
    done: L3("Massivning o'zida ism yo'q: ism har bir o'yinchida. Oldin katakni olamiz, keyin xossani: team, kvadrat qavsda bir, nuqta name. Bu ikkinchi o'yinchining ismi, chunki hisob noldan. Shunday zanjir bilan to'rtta topshiriqni bajaramiz.",
      'У самого массива имени нет: имя есть у каждого игрока. Сначала берём ячейку, потом свойство: team, в квадратных скобках один, точка name. Это имя второго игрока, потому что счёт с нуля. Такой цепочкой и решим четыре задания.',
      'The array itself has no name: each player has one. First take the cell, then the property: team, one in square brackets, dot name. That’s the second player’s name, because counting starts at zero. We’ll solve four tasks with this chain.'),
    ask: L3("«Ishga tushirish»ni bosing", 'Нажми «Запустить»', 'Tap “Run”'),
    askDone: L3("Zanjir bilan ishlaymiz", 'Поработаем с цепочкой', 'Let’s work with the chain')
  },
  t1: {
    eyebrow: L3("Ikkinchi", 'Второй', 'Second'),
    say: L3("Boshlaymiz! Matndan keyin ikkinchi o'yinchining ismi chiqsin. Ramkaga yozing. Men boshqa jamoada ham sinayman.",
      'Начнём! После текста должно выйти имя второго игрока. Впиши в рамку. Проверю и на другой команде.',
      'Let’s start! After the text, the second player’s name should come out. Type it in the box. I’ll test on another team too.'),
    ask: L3("Ramkaga ikkinchi o'yinchining ismini yozing", 'Впиши в рамку имя второго игрока', 'Type the second player’s name in the box'),
    ok: L3("Zo'r! Katak, keyin xossa: Lola topildi!", 'Отлично! Ячейка, потом свойство: Лола нашлась!', 'Great! The cell, then the property: Lola is found!'),
    hints: [
      L3("Ikkinchi o'yinchi qaysi katakda? Hisob noldan boshlanadi.", 'В какой ячейке второй игрок? Счёт идёт с нуля.', 'Which cell holds the second player? Counting starts at zero.'),
      L3("team, kvadrat qavsda bir, nuqta, name.", 'team, в квадратных скобках один, точка, name.', 'team, one in square brackets, a dot, name.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    noIdx: L3("undefined: massivning o'zida ism yo'q. Oldin katakni oling: kvadrat qavsda raqam.", 'undefined: у самого массива имени нет. Сначала возьми ячейку: номер в квадратных скобках.', 'undefined: the array itself has no name. Take the cell first: a number in square brackets.'),
    whole: L3("Butun obyekt chiqdi. Katakdan keyin nuqta va xossa nomini qo'shing.", 'Вышел весь объект. После ячейки добавь точку и имя свойства.', 'The whole object came out. After the cell, add a dot and the property name.'),
    fromOne: L3("Uchinchi o'yinchi chiqdi: hisob noldan boshlanadi.", 'Вышел третий игрок: счёт начинается с нуля.', 'The third player came out: counting starts at zero.'),
    first: L3("Birinchi o'yinchi chiqdi. Bizga ikkinchisi kerak.", 'Вышел первый игрок. Нам нужен второй.', 'The first player came out. We need the second one.'),
    typo: L3("undefined: bunday xossa yo'q. Nomini obyektdagidek yozing: name.", 'undefined: такого свойства нет. Напиши как в объекте: name.', 'undefined: there’s no such property. Write it as in the object: name.'),
    wrongKey: L3("Tangalar chiqdi. Bizga ism kerak.", 'Вышли монеты. Нам нужно имя.', 'The coins came out. We need the name.'),
    edge: L3("Konsolda qizil yozuv: bunday katak yo'q, u undefined. Jamoada uchta o'yinchi: 0, 1, 2.", 'Красная ошибка: такой ячейки нет, там undefined. В команде три игрока: 0, 1, 2.', 'A red error: there’s no such cell, it’s undefined. The team has three players: 0, 1, 2.'),
    noArr: L3("Bunday quti yo'q. Massiv team deb nomlangan.", 'Такой коробки нет. Массив называется team.', 'There’s no such box. The array is called team.'),
    quoted: L3("Qo'shtirnoq ichida bu oddiy matn. Qo'shtirnoqsiz yozing.", 'В кавычках это просто текст. Пиши без кавычек.', 'In quotes it’s just text. Write it without quotes.'),
    byHand: L3("Bu jamoada to'g'ri, boshqasida yo'q: ism qo'lda yozilgan.", 'С этой командой верно, с другой нет: имя написано руками.', 'Right with this team, not with another: the name was typed by hand.'),
    no: L3("Hali emas: «Ikkinchi: Lola» chiqsin.", 'Пока нет: должно выйти «Второй: Lola».', 'Not yet: “Second: Lola” should come out.'),
    drill: L3("birinchi o'yinchining tangalarini chiqaring", 'выведи монеты первого игрока', 'print the first player’s coins'),
    drillNo: L3("Hali emas: team[0] nuqta coins.", 'Пока нет: team[0] точка coins.', 'Not yet: team[0] dot coins.')
  },
  t2: {
    eyebrow: L3("Ro'yxat", 'Список', 'List'),
    say: L3("Lola topildi! Endi sikl butun jamoani chiqarsin: ism, ikki nuqta va tangalar. Kvadrat qavsda raqam o'rniga i. Ramkaga console.log ichidagi qismni yozing.",
      'Лола нашлась! Теперь пусть цикл выведет всю команду: имя, двоеточие и монеты. В квадратных скобках вместо номера — i. Впиши в рамку то, что внутри console.log.',
      'Lola is found! Now let the loop print the whole team: the name, a colon and the coins. Use i instead of a number in the square brackets. Type what goes inside the console.log in the box.'),
    ask: L3("Ramkaga ism va tangalarni yozing", 'Впиши в рамку имя и монеты', 'Type the name and coins in the box'),
    ok: L3("Ajoyib! Har bir o'yinchi o'z qatorida!", 'Класс! Каждый игрок в своей строке!', 'Awesome! Every player on their own line!'),
    hints: [
      L3("Har aylanishda i navbatdagi katak. Undan name va coins kerak.", 'На каждом круге i — следующая ячейка. Из неё нужны name и coins.', 'Each round, i is the next cell. You need name and coins from it.'),
      L3("team[i] nuqta name, plyus ikki nuqtali matn, plyus team[i] nuqta coins.", 'team[i] точка name, плюс текст с двоеточием, плюс team[i] точка coins.', 'team[i] dot name, plus a text with a colon, plus team[i] dot coins.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    whole: L3("Butun obyektlar chiqdi. team[i] dan keyin nuqta va xossa kerak.", 'Вышли целые объекты. После team[i] нужны точка и свойство.', 'Whole objects came out. You need a dot and a property after team[i].'),
    noI: L3("Uch marta bir xil o'yinchi: kvadrat qavsda son emas, i bo'lsin.", 'Три раза один и тот же игрок: в квадратных скобках не число, а i.', 'The same player three times: put i in the square brackets, not a number.'),
    noProp: L3("undefined chiqdi: oldin katak, keyin xossa. team[i] nuqta name.", 'Вышло undefined: сначала ячейка, потом свойство. team[i] точка name.', 'It printed undefined: the cell first, then the property. team[i] dot name.'),
    half: L3("Faqat bitta xossa chiqdi. Ism ham, tangalar ham kerak.", 'Вышло только одно свойство. Нужны и имя, и монеты.', 'Only one property came out. You need the name and the coins.'),
    glue: L3("Ism va son yopishib qoldi. O'rtaga ikki nuqta va bo'sh joyli matn qo'shing.", 'Имя и число слиплись. Добавь между ними текст с двоеточием и пробелом.', 'The name and the number got stuck together. Add a text with a colon and a space between them.'),
    edge: L3("Konsolda qizil yozuv: sikl jamoa tashqarisiga chiqdi. Shart kichik va length bo'lsin.", 'Красная ошибка: цикл вышел за край команды. Нужны «меньше» и length.', 'A red error: the loop went past the team. Use less-than and length.'),
    byHand: L3("Bu jamoada to'g'ri, boshqasida yo'q: matn qo'lda yozilgan.", 'С этой командой верно, с другой нет: текст написан руками.', 'Right with this team, not with another: the text was typed by hand.'),
    no: L3("Hali emas: «Ali: 120» ko'rinishida chiqsin.", 'Пока нет: должно выходить как «Ali: 120».', 'Not yet: it should look like “Ali: 120”.'),
    drill: L3("har bir o'yinchining faqat tangalarini chiqaring", 'выведи только монеты каждого игрока', 'print just each player’s coins'),
    drillNo: L3("Hali emas: team[i] nuqta coins.", 'Пока нет: team[i] точка coins.', 'Not yet: team[i] dot coins.')
  },
  t3: {
    eyebrow: L3("Jami", 'Итого', 'Total'),
    say: L3("Ikkita sahifa tayyor! Bu sikl jamoaning hamma tangalarini qo'shishi kerak, lekin konsolda g'alati matn. Butun o'yinchilar qo'shilyapti. Tuzating. Men boshqa jamoada ham sinayman.",
      'Две страницы готовы! Этот цикл должен сложить монеты всей команды, но в консоли странный текст. Складываются целые игроки. Почини. Проверю и на другой команде.',
      'Two pages done! This loop should add up the whole team’s coins, but the console shows strange text. Whole players are being added. Fix it. I’ll test on another team too.'),
    ask: L3("Yig'indini tuzating", 'Почини сумму', 'Fix the sum'),
    ok: L3("Mana bu ish! Jami 250 tanga!", 'Вот это да! Итого 250 монет!', 'That’s it! A total of 250 coins!'),
    hints: [
      L3("total ga nima qo'shilyapti: butun o'yinchimi yoki uning tangalarimi?", 'Что прибавляется к total: целый игрок или его монеты?', 'What’s added to total: a whole player or their coins?'),
      L3("team[i] dan keyin nuqta va coins.", 'После team[i] — точка и coins.', 'After team[i], a dot and coins.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    obj: L3("Hali object Object: obyektlar matnga aylanib yopishyapti. Faqat tangalarni qo'shing.", 'Всё ещё object Object: объекты превращаются в текст и склеиваются. Прибавляй только монеты.', 'Still object Object: the objects turn into text and stick together. Add only the coins.'),
    nan: L3("NaN yoki undefined chiqdi: xossa nomi obyektdagidek, coins bo'lsin.", 'Вышло NaN или undefined: имя свойства — как в объекте, coins.', 'It printed NaN or undefined: the property name must be as in the object, coins.'),
    names: L3("Ismlar yopishdi. Bizga tangalar kerak: coins.", 'Склеились имена. Нам нужны монеты: coins.', 'The names got stuck together. We need the coins: coins.'),
    byHand: L3("Bu jamoada to'g'ri, boshqasida yo'q: jami qo'lda yozilgan.", 'С этой командой верно, с другой нет: итог написан руками.', 'Right with this team, not with another: the total was typed by hand.'),
    no: L3("Hali emas: «Jami: 250» chiqsin.", 'Пока нет: должно выйти «Итого: 250».', 'Not yet: “Total: 250” should come out.'),
    drill: L3("bu sikl oxirida qizil xato beradi", 'этот цикл в конце даёт красную ошибку', 'this loop ends with a red error'),
    drillNo: L3("Hali emas: kichik yoki teng o'rniga kichik.", 'Пока нет: вместо «меньше или равно» — «меньше».', 'Not yet: less-than instead of less-than-or-equal.')
  },
  t4: {
    eyebrow: L3("Mening ro'yxatim", 'Мой список', 'My list'),
    say: L3("Jami to'g'ri! Endi o'z ro'yxatingiz: uy hayvonlari, mashinalar yoki qo'shiqlar. Massivda kamida uchta obyekt bo'lsin, har birida bir xil xossalar. Keyin sikl bilan chiqaring. Men yana bitta obyekt qo'shib sinayman.",
      'Итого верное! Теперь твой список: питомцы, машины или песни. В массиве хотя бы три объекта, у каждого одинаковые свойства. Потом выведи их циклом. Я проверю, добавив ещё один объект.',
      'The total is right! Now your own list: pets, cars or songs. At least three objects in the array, each with the same properties. Then print them with a loop. I’ll test by adding one more object.'),
    ask: L3("O'z ro'yxatingizni yozing", 'Напиши свой список', 'Write your own list'),
    ok: L3("Ura! Ro'yxat qancha o'ssa ham, hammasi chiqadi!", 'Ура! Как бы ни рос список, выходят все!', 'Hooray! However much the list grows, they all come out!'),
    hints: [
      L3("Ro'yxatda kimlar bo'ladi? Har birining qanday xossalari bor?", 'Кто будет в списке? Какие свойства у каждого?', 'Who’s in the list? What properties does each one have?'),
      L3("Oldin kvadrat qavs, ichida vergul bilan figurali qavsli obyektlar. Keyin for: i kichik nom nuqta length. Ichida nom[i] nuqta xossa.", 'Сначала квадратные скобки, внутри через запятую объекты в фигурных скобках. Потом for: i меньше имя точка length. Внутри имя[i] точка свойство.', 'First square brackets with objects in curly brackets inside, separated by commas. Then for: i less than name dot length. Inside, name[i] dot property.'),
      L3("Namunani o'zingizniki bilan yozing.", 'Напиши образец по-своему.', 'Write the example your own way.')
    ],
    noArr: L3("Hali massiv yo'q: let, nom, teng va kvadrat qavslar.", 'Массива пока нет: let, имя, равно и квадратные скобки.', 'There’s no array yet: let, a name, equals and square brackets.'),
    oneObj: L3("Bu bitta obyekt. Bizga obyektlar massivi kerak: kvadrat qavs ichida bir nechta figurali qavs.", 'Это один объект. Нужен массив объектов: несколько фигурных скобок внутри квадратных.', 'That’s one object. We need an array of objects: several curly brackets inside square ones.'),
    few: L3("Massivda kamida uchta obyekt bo'lsin.", 'В массиве должно быть хотя бы три объекта.', 'The array needs at least three objects.'),
    noFor: L3("Ro'yxatni for sikli chiqarsin.", 'Пусть список выводит цикл for.', 'Let a for loop print the list.'),
    noIdx: L3("Sikl ichida katakni oling: nom, kvadrat qavsda i.", 'Внутри цикла возьми ячейку: имя, в квадратных скобках i.', 'Inside the loop, take the cell: the name with i in square brackets.'),
    noProp: L3("Katakdan keyin nuqta va xossa nomini qo'shing.", 'После ячейки добавь точку и имя свойства.', 'After the cell, add a dot and the property name.'),
    whole: L3("Butun obyektlar chiqdi. nom[i] dan keyin nuqta va xossa.", 'Вышли целые объекты. После имя[i] — точка и свойство.', 'Whole objects came out. After name[i], a dot and a property.'),
    undef: L3("undefined chiqdi: xossa nomi obyektdagidek yozilsin.", 'Вышло undefined: имя свойства должно быть как в объекте.', 'It printed undefined: write the property name as in the object.'),
    byHand: L3("Shartdagi son qo'lda yozilgan. Uning o'rniga nom.length yozing.", 'Число в условии написано руками. Напиши вместо него имя.length.', 'The number in the condition was typed by hand. Write name.length instead.'),
    missed: L3("Yangi obyekt qo'shilganda u chiqmadi. Shartni length bilan yozing.", 'Новый объект не вышел. Запиши условие через length.', 'The new object didn’t come out. Write the condition with length.'),
    no: L3("Ro'yxat hali tayyor emas: ro'yxatga qarang.", 'Список пока не готов: посмотри на чек-лист.', 'The list isn’t ready yet: check the checklist.')
  },
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Endi butun jamoa bitta massivda!", 'Теперь вся команда в одном массиве!', 'Now the whole team is in one array!') },
      { k: 'a', text: L3("Oldin katak: team, kvadrat qavsda raqam.", 'Сначала ячейка: team, номер в квадратных скобках.', 'First the cell: team, a number in square brackets.') },
      { k: 'b', text: L3("Keyin xossa: nuqta va nomi.", 'Потом свойство: точка и его имя.', 'Then the property: a dot and its name.') },
      { k: 'c', text: L3("Sikl esa i bilan hammasini birma-bir o'tadi.", 'А цикл с i проходит всех по очереди.', 'And the loop with i goes through them all one by one.') },
      { k: null, text: L3("Keyingi darsda JavaScript sahifaga chiqadi: querySelector bilan sahifadagi elementni topamiz. Ko'rishguncha!", 'На следующем уроке JavaScript выйдет на страницу: найдём элемент с помощью querySelector. До встречи!', 'Next lesson JavaScript steps onto the page: we’ll find an element with querySelector. See you!') }
    ],
    roles: {
      a: L3("team[1] — katak", 'team[1] — ячейка', 'team[1] — the cell'),
      b: L3("team[1].name — xossa", 'team[1].name — свойство', 'team[1].name — the property'),
      c: L3("team[i].name — siklda", 'team[i].name — в цикле', 'team[i].name — in a loop')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
};
