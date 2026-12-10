// =============================================================================
// ===== ПРАКТИКА 18 · «Sumka o'sadi va kichrayadi» · к теме 18 «Изменение массивов: push и pop» =====
// ЗАМЫСЕЛ (09.12.2026). Коди кладёт ключ «на место ноль» — и меч пропадает. Ученик: push в рамке (вещь в конец,
// длина растёт) → let used = inv.pop() в рамке (скрытая сумка: вещь руками не пройдёт, сумка должна похудеть) →
// почини inv.Push и push[...] (тихая ошибка: квадратные скобки вместо круглых) → своя сумка: push, pop в коробку,
// вывод взятой вещи и длины.
// =============================================================================
const META = {
  lessonId: 'javascript-10p-izmenenie-massivov',
  module: 'javascript-m1-osnovy',
  lessonTitle: { uz: "18-amaliyot. Sumka o'sadi va kichrayadi", ru: 'Практика 18. Сумка растёт и худеет', en: 'Practice 18. The bag grows and shrinks' }
};
const P18 = {
  sword: L3("qilich", 'меч', 'sword'),
  shield: L3("qalqon", 'щит', 'shield'),
  key: L3("kalit", 'ключ', 'key'),
  apple: L3("olma", 'яблоко', 'apple'),
  map: L3("xarita", 'карта', 'map'),
  bread: L3("non", 'хлеб', 'bread'),
  water: L3("suv", 'вода', 'water'),
  used: L3("Ishlatdim: ", 'Использовал: ', 'Used: '),
  left: L3("Qoldi: ", 'Осталось: ', 'Left: '),
  count: L3("Narsalar: ", 'Вещей: ', 'Items: ')
};
const q = (s) => '"' + s + '"';
const arr = (pk, list) => '[' + list.map((x) => q(pk(x))).join(', ') + ']';

const PR = {
  file: 'script.js',
  mem: true,
  next: L3("for sikli", 'Цикл for', 'The for loop'),
  tabs: [
    { ico: 'key', c: '#F59E0B', name: L3("Yangi narsa", 'Новая вещь', 'New item') },
    { ico: 'heart', c: '#E44D8A', name: L3("Olma", 'Яблоко', 'Apple') },
    { ico: 'save', c: '#0FA38E', name: L3("Tuzatish", 'Починка', 'Repair') },
    { ico: 'star', c: '#FA4F28', name: L3("Mening sumkam", 'Моя сумка', 'My bag') }
  ],
  hook: { code: (pk) => ['let inv = ' + arr(pk, [P18.sword, P18.shield]) + ';', 'inv[0] = ' + q(pk(P18.key)) + ';', 'console.log(inv);'] },
  ownDefault: (pk) => ['let bag = ' + arr(pk, [P18.bread, P18.water]) + ';', 'bag.push(' + q(pk(P18.apple)) + ');', 'let used = bag.pop();', 'console.log("' + pk(P18.used) + '" + used);', 'console.log("' + pk(P18.left) + '" + bag.length);'].join('\n'),
  tasks: [
    // З1 · push в рамке: ключ в конец, длина 3, последняя — ключ.
    (pk) => {
      const L0 = 'let inv = ' + arr(pk, [P18.sword, P18.shield]) + ';';
      const code = (v) => [L0, 'inv.' + v + '(' + q(pk(P18.key)) + ');', 'console.log(inv.length);', 'console.log(inv[inv.length - 1]);'].join('\n');
      return jpTask(1, {
        kind: 'slot-push', code0: code(''), answer: code('push'), ph: L3("buyruq", 'команда', 'command'),
        want: ['3', pk(P18.key)],
        goal: (R) => (jpSame(R, ['3', pk(P18.key)]) ? null : false),
        why: (R) => {
          const v = (/inv\.(\w*)\(/.exec(R.code.split('\n')[1] || '') || [])[1] || '';
          if (v === 'pop') return C.t1.pop;
          if (v === 'unshift') return C.t1.start;
          if (/^push$/i.test(v) && v !== 'push') return C.t1.caseP;
          if (R.err) return null;
          return C.t1.no;
        },
        sample: ['inv.push(' + q(pk(P18.key)) + ');'],
        drill: (() => {
          const D = 'let team = ["Ali", "Sardor"];';
          const dc = (v) => [D, 'team.' + v + '("Lola");', 'console.log(team);'].join('\n');
          return { code0: dc(''), answer: dc('push'), want: ["(3) ['Ali', 'Sardor', 'Lola']"],
            goal: (R) => (jpSame(R, ["(3) ['Ali', 'Sardor', 'Lola']"]) ? null : C.t1.drillNo) };
        })()
      });
    },
    // З2 · let used = inv.pop(): «Ishlatdim: olma», «Qoldi: 2». Скрытая сумка — другая последняя вещь.
    (pk) => {
      const L0 = 'let inv = ' + arr(pk, [P18.sword, P18.shield, P18.apple]) + ';';
      const code = (v) => [L0, 'let used = ' + v + ';', 'console.log("' + pk(P18.used) + '" + used);', 'console.log("' + pk(P18.left) + '" + inv.length);'].join('\n');
      const want = [pk(P18.used) + pk(P18.apple), pk(P18.left) + '2'];
      const other = [[L0, 'let inv = ' + arr(pk, [P18.bread, P18.water, P18.map, P18.key]) + ';']];
      return jpTask(2, {
        kind: 'slot-pop', code0: code(''), answer: code('inv.pop()'), ph: L3("olingan narsa", 'взятая вещь', 'the taken item'),
        want,
        goal: (R) => (jpSame(R, want) && jpSame(R.with(other), [pk(P18.used) + pk(P18.key), pk(P18.left) + '3']) ? null : false),
        why: (R) => {
          const v = jpQuotes(R.code.split('\n')[1] || '');
          if (/\.pop\s*;/.test(v) || /\.pop\s*$/.test(v.replace(/;\s*$/, ''))) return C.t2.noParens;
          if (R.err) return null;
          if (String(R.out[1] || '') === pk(P18.left) + '3') return C.t2.stay;
          if (/\.push\s*\(/.test(v)) return C.t2.push;
          return C.t2.no;
        },
        sample: ['let used = inv.pop();'],
        drill: (() => {
          const D = 'let levels = [1, 2, 3];';
          const dc = (v) => [D, 'let top = ' + v + ';', 'console.log(top, levels.length);'].join('\n');
          return { code0: dc(''), answer: dc('levels.pop()'), want: ['3 2'],
            goal: (R) => (jpSame(R, ['3 2']) && jpSame(R.with([[D, 'let levels = [4, 8];']]), ['8 1']) ? null : C.t2.drillNo) };
        })()
      });
    },
    // З3 · почини: inv.Push (красная строка) и inv.push["kalit"] (тихо ничего не делает).
    (pk) => {
      const L0 = 'let inv = ' + arr(pk, [P18.sword]) + ';';
      const tail = ['console.log("' + pk(P18.count) + '" + inv.length);', 'console.log(inv[2]);'];
      const want = [pk(P18.count) + '3', pk(P18.key)];
      return jpTask(3, {
        kind: 'fix-push', show0: true,
        code0: [L0, 'inv.Push(' + q(pk(P18.shield)) + ');', 'inv.push[' + q(pk(P18.key)) + '];'].concat(tail).join('\n'),
        answer: [L0, 'inv.push(' + q(pk(P18.shield)) + ');', 'inv.push(' + q(pk(P18.key)) + ');'].concat(tail).join('\n'),
        want,
        goal: (R) => (jpSame(R, want) && (R.src.match(/\.push\s*\(/g) || []).length >= 2 ? null : false),
        why: (R) => {
          if (R.err) return null;
          if (/\.push\s*\[/.test(R.src)) return C.t3.square;
          if (!/\.push\s*\(/.test(R.src) || (R.src.match(/\.push\s*\(/g) || []).length < 2) return C.t3.byHand;
          return C.t3.no;
        },
        sample: ['inv.push(' + q(pk(P18.shield)) + ');', 'inv.push(' + q(pk(P18.key)) + ');'],
        drill: (() => {
          const D = 'let levels = [1, 2, 3];';
          return { show0: true, code0: [D, 'let last = levels.Pop();', 'console.log(last, levels.length);'].join('\n'),
            answer: [D, 'let last = levels.pop();', 'console.log(last, levels.length);'].join('\n'), want: ['3 2'],
            goal: (R) => (jpSame(R, ['3 2']) ? null : C.t3.drillNo) };
        })()
      });
    },
    // З4 · своя сумка: массив, push, let x = arr.pop(), вывод взятой вещи и длины.
    (pk, store) => jpTask(4, {
      kind: 'own-push-pop', big: true, code0: '', answer: PR.ownDefault(pk),
      list: [
        { t: L3("massiv", 'массив', 'an array'), ok: (R) => !R.err && jpMemOf(R).some((b) => Array.isArray(b.val)) },
        { t: L3("push bilan yangi narsa", 'новая вещь через push', 'a new item with push'), ok: (R) => !R.err && /\.push\s*\(\s*[^)\s]/.test(R.src) },
        { t: L3("pop javobi qutida", 'ответ pop в коробке', 'pop’s answer in a box'), ok: (R) => !R.err && /(let|const)\s+\w+\s*=\s*\w+\.pop\s*\(\s*\)/.test(R.src) },
        { t: L3("olingan narsa va soni konsolda", 'взятая вещь и число в консоли', 'the taken item and the count in the console'), ok: (R) => !R.err && R.out.length >= 2 && !/undefined/.test(R.out.join(' ')) && /\.length/.test(R.src) }
      ],
      goal: (R) => {
        if (R.err) return false;
        if (!jpMemOf(R).some((b) => Array.isArray(b.val))) return C.t4.noArr;
        if (!/\.push\s*\(\s*[^)\s]/.test(R.src)) return C.t4.noPush;
        if (!/\.pop\s*\(\s*\)/.test(R.src)) return C.t4.noPop;
        if (!/(let|const)\s+\w+\s*=\s*\w+\.pop\s*\(\s*\)/.test(R.src)) return C.t4.lost;
        if (!/\.length/.test(R.src)) return C.t4.noLen;
        if (R.out.length < 2) return C.t4.silent;
        if (/undefined/.test(R.out.join(' '))) return C.t4.undef;
        return null;
      },
      sample: ['let bag = ["...", "..."];', 'bag.push("...");', 'let used = bag.pop();', 'console.log(used);', 'console.log(bag.length);'],
      onSolved: (st) => store.set('myCode', st.code.trim())
    })
  ]
};

const C = {
  s1: {
    eyebrow: L3("Sumka", 'Сумка', 'Bag'),
    say: L3("Salom! Kalit topdim, uni sumkaga solaman. Sumkada qilich va qalqon bor, kalitni nolinchi joyga qo'ydim. Qani, ishga tushiring: sumkada nima bor?",
      'Привет! Я нашёл ключ и кладу его в сумку. Там меч и щит, ключ я поставил на место ноль. Запусти: что теперь в сумке?',
      'Hi! I found a key and I’m putting it in my bag. There’s a sword and a shield in it, and I put the key in spot zero. Run it: what’s in the bag now?'),
    broke: L3("Qilich yo'qoldi! Kalit uning o'rniga tushib qoldi.", 'Меч пропал! Ключ встал на его место.', 'The sword is gone! The key took its place.'),
    done: L3("Indeksga yozsam, eski narsa o'chib ketadi. Yangi narsani oxiriga qo'shish uchun push buyrug'i bor, ya'ni itarib qo'shish. Oxirgi narsani olish uchun pop bor: u narsani sumkadan chiqarib, bizga beradi. To'rtta topshiriqda sumkani o'stiramiz va kichraytiramiz.",
      'Если писать по индексу, старая вещь стирается. Чтобы добавить вещь в конец, есть команда push, то есть «втолкнуть». Чтобы взять последнюю, есть pop: она вынимает вещь из сумки и отдаёт нам. В четырёх заданиях будем растить и уменьшать сумку.',
      'Writing to an index wipes out the old item. To add an item at the end, there’s the push command, that is “push in”. To take the last one, there’s pop: it takes the item out of the bag and hands it to us. In four tasks we’ll grow and shrink the bag.'),
    ask: L3("«Ishga tushirish»ni bosing", 'Нажми «Запустить»', 'Tap “Run”'),
    askDone: L3("Sumkani o'stiramiz va kichraytiramiz", 'Будем растить и уменьшать сумку', 'Let’s grow and shrink the bag')
  },
  t1: {
    eyebrow: L3("Yangi narsa", 'Новая вещь', 'New item'),
    say: L3("Boshlaymiz! Kalitni hech narsani o'chirmasdan, sumka oxiriga qo'shamiz. Ramkaga qo'shadigan buyruqni yozing. Konsolda narsalar soni va oxirgi narsa chiqadi.",
      'Начнём! Добавим ключ в конец сумки, ничего не стирая. Впиши в рамку команду добавления. В консоли выйдут число вещей и последняя вещь.',
      'Let’s start! We’ll add the key to the end of the bag without wiping anything. Type the adding command in the box. The console will show the item count and the last item.'),
    ask: L3("Ramkaga qo'shish buyrug'ini yozing", 'Впиши в рамку команду добавления', 'Type the adding command in the box'),
    ok: L3("Zo'r! Qilich joyida, kalit oxirida, narsalar uchta!", 'Отлично! Меч на месте, ключ в конце, вещей три!', 'Great! The sword stayed, the key is at the end, three items!'),
    hints: [
      L3("Itarib qo'shish inglizchada qanday? Shu buyruq oxiriga qo'shadi.", 'Как по-английски «втолкнуть»? Эта команда добавляет в конец.', 'What’s the English word for push in? That command adds to the end.'),
      L3("Ramkaga push yozing: kichik harflar bilan.", 'Впиши push маленькими буквами.', 'Type push in lowercase.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    pop: L3("pop olib tashlaydi, qo'shmaydi. Qo'shadigan buyruq boshqa.", 'pop вынимает, а не добавляет. Команда добавления другая.', 'pop takes out, it doesn’t add. The adding command is different.'),
    start: L3("unshift boshiga qo'shadi. Bizga oxiri kerak.", 'unshift добавляет в начало. Нам нужен конец.', 'unshift adds to the start. We need the end.'),
    caseP: L3("push kichik harflar bilan yoziladi.", 'push пишут маленькими буквами.', 'push is written in lowercase.'),
    no: L3("Hali emas: narsalar uchta, oxirgisi kalit bo'lsin.", 'Пока нет: вещей три, последняя — ключ.', 'Not yet: three items, with the key last.'),
    drill: L3("jamoaga Lolani qo'shing", 'добавь в команду Лолу', 'add Lola to the team'),
    drillNo: L3("Hali emas: team nuqta push.", 'Пока нет: team точка push.', 'Not yet: team dot push.')
  },
  t2: {
    eyebrow: L3("Olma", 'Яблоко', 'Apple'),
    say: L3("Kalit sumkada! Endi och qoldim: oxirgi narsani olib, uni used qutisiga solamiz. Ramkaga oladigan buyruqni yozing. Narsa sumkadan chiqib ketishi kerak. Men boshqa sumka bilan ham sinayman.",
      'Ключ в сумке! А теперь я проголодался: возьмём последнюю вещь и положим в коробку used. Впиши в рамку команду, которая её берёт. Вещь должна уйти из сумки. Проверю и с другой сумкой.',
      'The key’s in the bag! Now I’m hungry: let’s take the last item and put it in the used box. Type the taking command in the box. The item must leave the bag. I’ll test with another bag too.'),
    ask: L3("Ramkaga oxirgi narsani oladigan buyruqni yozing", 'Впиши в рамку команду, которая берёт последнюю вещь', 'Type the command that takes the last item'),
    ok: L3("Ajoyib! Olma used qutisida, sumkada ikkita narsa qoldi!", 'Класс! Яблоко в коробке used, в сумке осталось две вещи!', 'Awesome! The apple is in the used box, and two items are left in the bag!'),
    hints: [
      L3("Qaysi buyruq oxirgi narsani olib, bizga beradi?", 'Какая команда вынимает последнюю вещь и отдаёт её нам?', 'Which command takes the last item out and gives it to us?'),
      L3("inv, nuqta, pop, oddiy qavslar.", 'inv, точка, pop, круглые скобки.', 'inv, a dot, pop, round brackets.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    noParens: L3("pop dan keyin qavs yo'q: buyruq ishlamadi. Qavslarni qo'shing.", 'После pop нет скобок: команда не сработала. Добавь скобки.', 'There are no brackets after pop: the command didn’t run. Add the brackets.'),
    stay: L3("Narsa sumkada qolib ketdi: uchta narsa. Uni pop bilan chiqarib oling.", 'Вещь осталась в сумке: их всё ещё три. Вынь её через pop.', 'The item stayed in the bag: still three items. Take it out with pop.'),
    push: L3("push qo'shadi, olmaydi. Bizga olib beradigan buyruq kerak.", 'push добавляет, а не берёт. Нужна команда, которая вынимает.', 'push adds, it doesn’t take. We need the command that takes out.'),
    no: L3("Hali emas: «Ishlatdim: olma» va «Qoldi: 2» chiqsin.", 'Пока нет: должно выйти «Использовал: яблоко» и «Осталось: 2».', 'Not yet: “Used: apple” and “Left: 2” should come out.'),
    drill: L3("oxirgi darajani olib, top qutisiga soling", 'возьми последний уровень в коробку top', 'take the last level into the top box'),
    drillNo: L3("Hali emas: levels nuqta pop va qavslar.", 'Пока нет: levels точка pop и скобки.', 'Not yet: levels dot pop and brackets.')
  },
  t3: {
    eyebrow: L3("Tuzatish", 'Починка', 'Repair'),
    say: L3("Ikkita sahifa tayyor! Bu kodda qalqon va kalitni qo'shmoqchi edim. Konsolda qizil yozuv, kalit esa jimgina yo'qoldi. Ikkala qatorni tuzating: sumkada uchta narsa bo'lsin.",
      'Две страницы готовы! Здесь я хотел добавить щит и ключ. В консоли красная строка, а ключ тихо пропал. Почини обе строки: в сумке должно быть три вещи.',
      'Two pages done! Here I wanted to add a shield and a key. There’s a red line, and the key quietly vanished. Fix both lines: the bag should have three items.'),
    ask: L3("Ikkala push qatorini tuzating", 'Почини обе строки с push', 'Fix both push lines'),
    ok: L3("Mana bu ish! Qilich, qalqon, kalit — uchalasi sumkada!", 'Вот это да! Меч, щит, ключ — все три в сумке!', 'That’s it! Sword, shield, key: all three in the bag!'),
    hints: [
      L3("Qizil yozuvni o'qing: qaysi harf boshqacha? Uchinchi qatordagi qavslarga ham qarang.", 'Прочитай красную строку: какая буква не та? И посмотри на скобки в третьей строке.', 'Read the red line: which letter is off? And look at the brackets on the third line.'),
      L3("Push ni kichik p bilan yozing. push dan keyin kvadrat emas, oddiy qavs kerak.", 'Push напиши с маленькой p. После push нужны круглые скобки, а не квадратные.', 'Write Push with a small p. After push you need round brackets, not square ones.'),
      L3("Namunada ikkala qator bor.", 'В образце обе строки.', 'The example has both lines.')
    ],
    square: L3("push kvadrat qavs bilan yozilgan: bu buyruqni ishga tushirmaydi, jimgina hech narsa qilmaydi. Oddiy qavs qo'ying.", 'push написан с квадратными скобками: так команда не запускается и тихо ничего не делает. Поставь круглые скобки.', 'push is written with square brackets: that doesn’t run the command, it quietly does nothing. Use round brackets.'),
    byHand: L3("Narsalarni push bilan qo'shing: ikkala qatorda ham.", 'Добавляй вещи через push: в обеих строках.', 'Add the items with push: on both lines.'),
    no: L3("Hali emas: sumkada uchta narsa, uchinchisi kalit.", 'Пока нет: в сумке три вещи, третья — ключ.', 'Not yet: three items in the bag, the third is the key.'),
    drill: L3("bu yerda pop adashgan", 'здесь ошибка в pop', 'pop is wrong here'),
    drillNo: L3("Hali emas: pop kichik harflar bilan.", 'Пока нет: pop маленькими буквами.', 'Not yet: pop in lowercase.')
  },
  t4: {
    eyebrow: L3("Mening sumkam", 'Моя сумка', 'My bag'),
    say: L3("Sumka tuzatildi! Endi o'z sumkangiz: massiv yarating, push bilan narsa qo'shing, pop bilan oxirgisini olib, qutiga soling. Olingan narsani va qolgan narsalar sonini chiqaring.",
      'Сумка починена! Теперь твоя сумка: создай массив, добавь вещь через push, возьми последнюю через pop в коробку. Выведи взятую вещь и сколько вещей осталось.',
      'The bag is fixed! Now your own bag: create an array, add an item with push, take the last one with pop into a box. Print the taken item and how many items are left.'),
    ask: L3("O'z sumkangizni yozing: push va pop", 'Напиши свою сумку: push и pop', 'Write your own bag: push and pop'),
    ok: L3("Ura! Sumkangiz o'sadi ham, kichrayadi ham!", 'Ура! Твоя сумка и растёт, и худеет!', 'Hooray! Your bag grows and shrinks!'),
    hints: [
      L3("Sumkada nima bor? Nimani qo'shasiz, nimani ishlatasiz?", 'Что в сумке? Что добавишь, что используешь?', 'What’s in the bag? What will you add, what will you use?'),
      L3("Massiv, keyin nom nuqta push. Keyin let used teng nom nuqta pop. Oxirida console.log bilan used va nom nuqta length.", 'Массив, потом имя точка push. Потом let used равно имя точка pop. В конце console.log с used и имя точка length.', 'An array, then name dot push. Then let used equals name dot pop. At the end, console.log with used and name dot length.'),
      L3("Namunani o'z narsalaringiz bilan yozing.", 'Напиши образец со своими вещами.', 'Write the example with your own items.')
    ],
    noArr: L3("Hali massiv yo'q: let, nom va kvadrat qavslar.", 'Массива пока нет: let, имя и квадратные скобки.', 'There’s no array yet: let, a name and square brackets.'),
    noPush: L3("push bilan yangi narsa qo'shing.", 'Добавь новую вещь через push.', 'Add a new item with push.'),
    noPop: L3("pop bilan oxirgi narsani oling.", 'Возьми последнюю вещь через pop.', 'Take the last item with pop.'),
    lost: L3("pop narsani beradi, lekin u hech qayerga tushmadi. Uni qutiga soling: let, nom, teng va pop.", 'pop отдаёт вещь, но она никуда не попала. Положи её в коробку: let, имя, равно и pop.', 'pop hands the item over, but it went nowhere. Put it in a box: let, a name, equals and pop.'),
    noLen: L3("Qolgan narsalar sonini length bilan chiqaring.", 'Выведи число оставшихся вещей через length.', 'Print the number of items left with length.'),
    silent: L3("Olingan narsani va sonini console.log bilan chiqaring.", 'Выведи взятую вещь и число через console.log.', 'Print the taken item and the count with console.log.'),
    undef: L3("Konsolda undefined: sumka bo'sh qolmadimi? Qutining nomini tekshiring.", 'В консоли undefined: не опустела ли сумка? Проверь имя коробки.', 'There’s an undefined in the console: did the bag run empty? Check the box’s name.'),
    no: L3("Sumka hali tayyor emas: ro'yxatga qarang.", 'Сумка пока не готова: посмотри на список.', 'The bag isn’t ready yet: check the list.')
  },
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Sumka endi xohlagancha o'sadi va kichrayadi!", 'Сумка теперь растёт и худеет как захочешь!', 'The bag now grows and shrinks however you like!') },
      { k: 'a', text: L3("push narsani massiv oxiriga qo'shadi, length bittaga o'sadi.", 'push добавляет вещь в конец массива, length растёт на один.', 'push adds an item to the end of the array, and length grows by one.') },
      { k: 'b', text: L3("pop oxirgi narsani olib chiqadi va uni qaytaradi.", 'pop вынимает последнюю вещь и отдаёт её.', 'pop takes out the last item and hands it back.') },
      { k: 'c', text: L3("pop bergan narsani qutiga solib qo'yamiz.", 'То, что отдал pop, кладём в коробку.', 'We put what pop hands over into a box.') },
      { k: null, text: L3("Keyingi darsda bir ishni ko'p marta qaytaramiz: for sikli bilan tanishamiz. Ko'rishguncha!", 'На следующем уроке будем повторять одно дело много раз: познакомимся с циклом for. До встречи!', 'Next lesson we’ll repeat one job many times: we’ll meet the for loop. See you!') }
    ],
    roles: {
      a: L3("push — oxiriga", 'push — в конец', 'push — to the end'),
      b: L3("pop — oladi va beradi", 'pop — берёт и отдаёт', 'pop — takes and gives'),
      c: L3("let x = arr.pop()", 'let x = arr.pop()', 'let x = arr.pop()')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
};
