// =============================================================================
// ===== ПРАКТИКА 17 · «Oxirgi narsa» · к теме 17 «length и последний элемент» =====
// ЗАМЫСЕЛ (09.12.2026). Коди пишет число вещей руками — сумка выросла, а счёт старый. Ученик: length в рамке
// (скрытая сумка из 6) → последняя вещь inv[inv.length - 1] в рамке (скрытые сумки: число руками не пройдёт)
// → почини inv[inv.length] → своё хранилище: число вещей и последняя через length (скрытый прогон: к массиву
// ученика добавляется вещь — и счёт, и последняя должны измениться).
// =============================================================================
const META = {
  lessonId: 'javascript-09p2-massivy',
  module: 'javascript-m1-osnovy',
  lessonTitle: { uz: "17-amaliyot. Oxirgi narsa", ru: 'Практика 17. Последняя вещь', en: 'Practice 17. The last item' }
};
const P17 = {
  sword: L3("qilich", 'меч', 'sword'),
  shield: L3("qalqon", 'щит', 'shield'),
  key: L3("kalit", 'ключ', 'key'),
  apple: L3("olma", 'яблоко', 'apple'),
  map: L3("xarita", 'карта', 'map'),
  bread: L3("non", 'хлеб', 'bread'),
  water: L3("suv", 'вода', 'water'),
  rope: L3("arqon", 'верёвка', 'rope'),
  count: L3("Narsalar soni: ", 'Вещей: ', 'Items: '),
  last: L3("Oxirgi: ", 'Последняя: ', 'Last: '),
  levels: L3("Darajalar: ", 'Уровней: ', 'Levels: '),
  lastLv: L3("Oxirgi daraja: ", 'Последний уровень: ', 'Last level: ')
};
const q = (s) => '"' + s + '"';
const arr = (pk, list) => '[' + list.map((x) => q(pk(x))).join(', ') + ']';
// Первый массив в коде ученика и тот же массив с ещё одной вещью (скрытый прогон своей работы).
const p17Lit = (code) => { const m = /=\s*(\[[^\[\]]*\])/.exec(jpQuotes(code)); return m ? m[1] : null; };
const p17Grow = (lit) => (/["'`]/.test(lit) ? lit.replace(/\]$/, ', "Zzz"]') : lit.replace(/\]$/, ', 999]')).replace(/\[\s*,\s*/, '[');

const PR = {
  file: 'script.js',
  mem: true,
  next: L3("Massivni o'zgartirish: push va pop", 'Изменение массивов: push и pop', 'Changing arrays: push and pop'),
  tabs: [
    { ico: 'save', c: '#0FA38E', name: L3("Hisob", 'Счёт', 'Count') },
    { ico: 'key', c: '#F59E0B', name: L3("Oxirgisi", 'Последняя', 'The last one') },
    { ico: 'game', c: '#7C5CFA', name: L3("Darajalar", 'Уровни', 'Levels') },
    { ico: 'star', c: '#FA4F28', name: L3("Mening omborim", 'Моё хранилище', 'My storage') }
  ],
  hook: { code: (pk) => ['let inv = ' + arr(pk, [P17.sword, P17.shield, P17.key, P17.apple]) + ';', 'console.log("' + pk(P17.count) + '" + 3);'] },
  ownDefault: (pk) => ['let bag = ' + arr(pk, [P17.apple, P17.map, P17.water, P17.rope]) + ';', 'console.log("' + pk(P17.count) + '" + bag.length);', 'console.log("' + pk(P17.last) + '" + bag[bag.length - 1]);'].join('\n'),
  tasks: [
    // З1 · length в рамке: «Narsalar soni: 4»; скрытая сумка из 6 → 6.
    (pk) => {
      const L0 = 'let inv = ' + arr(pk, [P17.sword, P17.shield, P17.key, P17.apple]) + ';';
      const code = (v) => [L0, 'console.log("' + pk(P17.count) + '" + inv.' + v + ');'].join('\n');
      const six = [[L0, 'let inv = ' + arr(pk, [P17.sword, P17.shield, P17.key, P17.apple, P17.map, P17.rope]) + ';']];
      return jpTask(1, {
        kind: 'slot-length', code0: code(''), answer: code('length'), ph: L3("xossa", 'свойство', 'property'),
        want: [pk(P17.count) + '4'],
        goal: (R) => (jpSame(R, [pk(P17.count) + '4']) && jpSame(R.with(six), [pk(P17.count) + '6']) ? null : false),
        why: (R) => {
          const v = (/inv\.(\w*)/.exec(R.code.split('\n')[1] || '') || [])[1] || '';
          if (/^length$/.test(v) && /\(/.test(R.code.split('\n')[1].split('length')[1] || '')) return C.t1.call;
          if (/^(Length|lenght|lengh|lenth|leng)$/i.test(v) && v !== 'length') return C.t1.typo;
          if (R.err) return /length\s*\(/.test(R.code) ? C.t1.call : null;
          if (/undefined/.test(R.out.join(' '))) return C.t1.unknown;
          return C.t1.no;
        },
        sample: ['console.log("' + pk(P17.count) + '" + inv.length);'],
        drill: (() => {
          const D = 'let team = ["Ali", "Lola", "Sardor"];';
          const dc = (v) => [D, 'console.log(team.' + v + ');'].join('\n');
          return { code0: dc(''), answer: dc('length'), want: ['3'],
            goal: (R) => (jpSame(R, ['3']) && jpSame(R.with([[D, 'let team = ["Ali", "Lola"];']]), ['2']) ? null : C.t1.drillNo) };
        })()
      });
    },
    // З2 · последняя вещь: let last = inv[inv.length - 1]. Скрытые сумки из 6 и 2 вещей.
    (pk) => {
      const L0 = 'let inv = ' + arr(pk, [P17.sword, P17.shield, P17.key, P17.apple]) + ';';
      const code = (v) => [L0, 'let last = ' + v + ';', 'console.log("' + pk(P17.last) + '" + last);'].join('\n');
      const six = [[L0, 'let inv = ' + arr(pk, [P17.sword, P17.shield, P17.key, P17.apple, P17.map, P17.rope]) + ';']];
      const two = [[L0, 'let inv = ' + arr(pk, [P17.bread, P17.water]) + ';']];
      return jpTask(2, {
        kind: 'slot-last', code0: code(''), answer: code('inv[inv.length - 1]'), ph: L3("oxirgi narsa", 'последняя вещь', 'the last item'),
        want: [pk(P17.last) + pk(P17.apple)],
        goal: (R) => (jpSame(R, [pk(P17.last) + pk(P17.apple)]) && jpSame(R.with(six), [pk(P17.last) + pk(P17.rope)]) && jpSame(R.with(two), [pk(P17.last) + pk(P17.water)]) ? null : false),
        why: (R) => {
          const v = jpQuotes(R.code.split('\n')[1] || '');
          if (R.err) return null;
          if (/undefined/.test(R.out.join(' '))) return /length\s*\]/.test(v) ? C.t2.edge : C.t2.ghost;
          if (/^\s*let last = inv\.length/.test(v) || /^\d+$/.test(String(R.val('last')))) return C.t2.num;
          if (jpSame(R, [pk(P17.last) + pk(P17.apple)])) return C.t2.byHand;
          return C.t2.no;
        },
        sample: ['let last = inv[inv.length - 1];'],
        drill: (() => {
          const D = 'let levels = [1, 2, 3, 4, 5];';
          const dc = (v) => [D, 'let top = ' + v + ';', 'console.log(top);'].join('\n');
          return { code0: dc(''), answer: dc('levels[levels.length - 1]'), want: ['5'],
            goal: (R) => (jpSame(R, ['5']) && jpSame(R.with([[D, 'let levels = [3, 6, 9];']]), ['9']) ? null : C.t2.drillNo) };
        })()
      });
    },
    // З3 · почини levels[levels.length] → undefined. Скрытый прогон с 7 уровнями.
    (pk) => {
      const D = 'let levels = [1, 2, 3, 4, 5];';
      const tail = (x) => [D, 'console.log("' + pk(P17.levels) + '" + levels.length);', 'console.log("' + pk(P17.lastLv) + '" + ' + x + ');'].join('\n');
      const want = [pk(P17.levels) + '5', pk(P17.lastLv) + '5'];
      return jpTask(3, {
        kind: 'fix-last', show0: true, code0: tail('levels[levels.length]'), answer: tail('levels[levels.length - 1]'), want,
        goal: (R) => (jpSame(R, want) && jpSame(R.with([[D, 'let levels = [10, 20, 30, 40, 50, 60, 70];']]), [pk(P17.levels) + '7', pk(P17.lastLv) + '70']) ? null : false),
        why: (R) => {
          if (R.err) return null;
          if (/undefined/.test(R.out.join(' '))) return C.t3.edge;
          if (jpSame(R, want)) return C.t3.byHand;
          return C.t3.no;
        },
        sample: ['console.log("' + pk(P17.lastLv) + '" + levels[levels.length - 1]);'],
        drill: (() => {
          const N = 'let names = ["Ali", "Lola", "Sardor"];';
          return { show0: true, code0: [N, 'console.log(names[names.length + 1]);'].join('\n'), answer: [N, 'console.log(names[names.length - 1]);'].join('\n'), want: ['Sardor'],
            goal: (R) => (jpSame(R, ['Sardor']) && jpSame(R.with([[N, 'let names = ["Ali", "Lola"];']]), ['Lola']) ? null : C.t3.drillNo) };
        })()
      });
    },
    // З4 · своё хранилище: массив из 3+, число вещей через length, последняя через length - 1. Скрытый прогон: вещь добавлена.
    (pk, store) => jpTask(4, {
      kind: 'own-length', big: true, code0: '', answer: PR.ownDefault(pk),
      list: [
        { t: L3("massiv: kamida 3 ta narsa", 'массив: не меньше 3 вещей', 'an array with at least 3 items'), ok: (R) => !R.err && jpMemOf(R).some((b) => Array.isArray(b.val) && b.val.length >= 3) },
        { t: L3("narsalar soni: length", 'число вещей: length', 'the item count: length'), ok: (R) => !R.err && /\.length\b(?!\s*-)/.test(R.src) },
        { t: L3("oxirgi narsa: length - 1", 'последняя вещь: length - 1', 'the last item: length - 1'), ok: (R) => !R.err && /\[\s*\w+\.length\s*-\s*1\s*\]/.test(R.src) },
        { t: L3("yangi narsa qo'shilsa ham to'g'ri", 'верно и с новой вещью', 'still right with a new item'), ok: (R) => !R.err && p17Ok(R) }
      ],
      goal: (R) => {
        if (R.err) return false;
        const box = jpMemOf(R).find((b) => Array.isArray(b.val));
        if (!box) return C.t4.noArr;
        if (box.val.length < 3) return C.t4.few;
        if (!/\.length\b(?!\s*-)/.test(R.src)) return C.t4.noLen;
        if (!/\[\s*\w+\.length\s*-\s*1\s*\]/.test(R.src)) return /\[\s*\w+\.length\s*\]/.test(R.src) ? C.t4.edge : C.t4.noLast;
        if (/undefined/.test(R.out.join(' '))) return C.t4.ghost;
        if (!p17Ok(R)) return C.t4.byHand;
        return null;
      },
      sample: ['let bag = ["...", "...", "..."];', 'console.log(bag.length);', 'console.log(bag[bag.length - 1]);'],
      onSolved: (st) => store.set('myCode', st.code.trim())
    })
  ]
};
// Своё хранилище: с ещё одной вещью в массиве вывод меняется — выходит новая вещь и число на один больше.
function p17Ok(R) {
  const lit = p17Lit(R.code);
  if (!lit) return false;
  const H = R.with([[lit, p17Grow(lit)]]);
  const n = (jpMemOf(R).find((b) => Array.isArray(b.val)) || { val: [] }).val.length;
  const s = H.out.join(' | ');
  return !H.err && (s.indexOf('Zzz') >= 0 || s.indexOf('999') >= 0) && s.indexOf(String(n + 1)) >= 0;
}

const C = {
  s1: {
    eyebrow: L3("Hisob", 'Счёт', 'Count'),
    say: L3("Salom! Sumkamga olma ham soldim. Endi nechta narsa borligini konsolga chiqaraman. Qani, ishga tushiring!",
      'Привет! Я положил в сумку ещё и яблоко. Теперь выведу в консоль, сколько там вещей. Запусти!',
      'Hi! I put an apple in my bag too. Now I’ll print how many things are in it. Run it!'),
    broke: L3("Uchta? Sumkada to'rtta narsa-ku! Sonni qo'lda yozibman.", 'Три? В сумке же четыре вещи! Я написал число руками.', 'Three? There are four things in the bag! I typed the number by hand.'),
    done: L3("Qo'lda yozilgan son sumka o'sganini bilmaydi. Massivning o'zi biladi: uning length xossasi, ya'ni uzunligi, ichidagi narsalar sonini aytadi. Oxirgi narsaning indeksi esa doim length dan bitta kam, chunki sanash noldan. To'rtta topshiriqda shu bilan ishlaymiz.",
      'Число, написанное руками, не знает, что сумка выросла. Знает сам массив: его свойство length, то есть длина, говорит, сколько внутри вещей. А индекс последней вещи всегда на один меньше length, потому что счёт с нуля. В четырёх заданиях поработаем с этим.',
      'A number typed by hand doesn’t know the bag grew. The array itself knows: its length property, that is its size, tells how many items are inside. And the last item’s index is always one less than length, because counting starts at zero. We’ll work with that in four tasks.'),
    ask: L3("«Ishga tushirish»ni bosing", 'Нажми «Запустить»', 'Tap “Run”'),
    askDone: L3("length bilan ishlaymiz", 'Поработаем с length', 'Let’s work with length')
  },
  t1: {
    eyebrow: L3("Hisob", 'Счёт', 'Count'),
    say: L3("Boshlaymiz! Sonni qo'lda yozmaymiz: inv nuqtadan keyin massivning uzunligini so'raymiz. Ramkaga o'sha so'zni yozing. Men kodni oltita narsali sumka bilan ham sinayman.",
      'Начнём! Число руками не пишем: после inv и точки спросим длину массива. Впиши это слово в рамку. Я проверю код и с сумкой из шести вещей.',
      'Let’s start! We won’t type the number by hand: after inv and a dot, we ask for the array’s length. Type that word in the box. I’ll test with a six-item bag too.'),
    ask: L3("Ramkaga uzunlik so'zini yozing", 'Впиши в рамку слово «длина»', 'Type the length word in the box'),
    ok: L3("Zo'r! To'rtta narsa — 4, oltita — 6!", 'Отлично! Четыре вещи — 4, шесть — 6!', 'Great! Four items give 4, six give 6!'),
    hints: [
      L3("Uzunlik inglizchada qanday? Massivda shu nomli xossa bor.", 'Как по-английски «длина»? У массива есть такое свойство.', 'What’s the English word for size? Arrays have a property with that name.'),
      L3("Ramkaga length yozing: l, e, n, g, t, h. Qavs kerak emas.", 'Впиши length: l, e, n, g, t, h. Скобки не нужны.', 'Type length: l, e, n, g, t, h. No brackets needed.'),
      L3("Namunada qator to'liq ko'rinib turibdi.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    typo: L3("So'z boshqacha yozilibdi: uni kichik harflar bilan aynan length deb yozing.", 'Слово написано иначе: пиши маленькими буквами, ровно length.', 'The word is spelled differently: write it in lowercase, exactly length.'),
    call: L3("length buyruq emas, xossa: undan keyin qavs qo'yilmaydi.", 'length — не команда, а свойство: скобки после него не ставят.', 'length isn’t a command, it’s a property: no brackets after it.'),
    unknown: L3("undefined chiqdi: massivda bunday xossa yo'q. Uzunlik — length.", 'Вышло undefined: у массива нет такого свойства. Длина — length.', 'undefined came out: arrays have no such property. Size is length.'),
    no: L3("Hali emas: «Narsalar soni: 4» chiqsin.", 'Пока нет: должно выйти «Вещей: 4».', 'Not yet: “Items: 4” should come out.'),
    drill: L3("jamoada nechta o'yinchi bor?", 'сколько игроков в команде?', 'how many players are on the team?'),
    drillNo: L3("Hali emas: team nuqta length.", 'Пока нет: team точка length.', 'Not yet: team dot length.')
  },
  t2: {
    eyebrow: L3("Oxirgisi", 'Последняя', 'The last one'),
    say: L3("Hisob tayyor! Endi oxirgi narsani olamiz. Sumka o'zgarsa ham doim oxirgisi chiqsin: indeksni length dan hisoblang. Men oltita va ikkita narsali sumkalarda ham sinayman.",
      'Счёт готов! Теперь возьмём последнюю вещь. Пусть всегда выходит последняя, даже если сумка изменится: посчитай индекс от length. Я проверю с сумками из шести и из двух вещей.',
      'The count’s done! Now let’s take the last item. It should always be the last one, even if the bag changes: work out the index from length. I’ll test with six-item and two-item bags too.'),
    ask: L3("Ramkaga oxirgi narsani yozing", 'Впиши в рамку последнюю вещь', 'Type the last item in the box'),
    ok: L3("Ajoyib! Har qanday sumkada oxirgi narsa topildi!", 'Класс! В любой сумке нашлась последняя вещь!', 'Awesome! The last item was found in any bag!'),
    hints: [
      L3("Oxirgi narsaning indeksi length bilan qanday bog'liq?", 'Как индекс последней вещи связан с length?', 'How is the last item’s index related to length?'),
      L3("inv, kvadrat qavs, ichida inv.length minus bir.", 'inv, квадратные скобки, внутри inv.length минус один.', 'inv, square brackets, inside them inv.length minus one.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    edge: L3("undefined chiqdi: length indeksi sumka tashqarisi. Bittasini ayiring.", 'Вышло undefined: индекс length — уже за краем сумки. Отними один.', 'undefined came out: index length is past the end of the bag. Subtract one.'),
    ghost: L3("undefined chiqdi: bu indeksda narsa yo'q.", 'Вышло undefined: под этим индексом ничего нет.', 'undefined came out: nothing is at that index.'),
    num: L3("Bu son, narsaning o'zi emas. Uni inv ning kvadrat qavsiga indeks qilib qo'ying.", 'Это число, а не сама вещь. Поставь его индексом в квадратные скобки inv.', 'That’s a number, not the item itself. Put it as the index in inv’s square brackets.'),
    byHand: L3("Bu sumkada olma chiqdi, lekin boshqa sumkalarda oxirgisi chiqmadi: indeks qo'lda yozilgan. Uni length dan hisoblang.", 'В этой сумке вышло яблоко, но в других — не последняя вещь: индекс написан руками. Посчитай его от length.', 'This bag gave the apple, but other bags didn’t give their last item: the index was typed by hand. Work it out from length.'),
    no: L3("Hali emas: oxirgi narsa chiqsin.", 'Пока нет: должна выйти последняя вещь.', 'Not yet: the last item should come out.'),
    drill: L3("oxirgi darajani oling", 'возьми последний уровень', 'take the last level'),
    drillNo: L3("Hali emas: levels, kvadrat qavsda levels.length minus bir.", 'Пока нет: levels, в квадратных скобках levels.length минус один.', 'Not yet: levels, with levels.length minus one in square brackets.')
  },
  t3: {
    eyebrow: L3("Darajalar", 'Уровни', 'Levels'),
    say: L3("Ikkita sahifa tayyor! Darajalar ro'yxatida oxirgisi undefined bo'lib chiqyapti. Qatorni tuzating. Men yettita darajali ro'yxat bilan ham sinayman.",
      'Две страницы готовы! В списке уровней последний выходит undefined. Почини строку. Я проверю и со списком из семи уровней.',
      'Two pages done! In the levels list, the last one comes out undefined. Fix the line. I’ll test with a seven-level list too.'),
    ask: L3("Oxirgi daraja qatorini tuzating", 'Почини строку последнего уровня', 'Fix the last-level line'),
    ok: L3("Mana bu ish! Oxirgi daraja topildi!", 'Вот это да! Последний уровень нашёлся!', 'That’s it! The last level was found!'),
    hints: [
      L3("Beshta daraja bor. Oxirgisining indeksi nechchi?", 'Уровней пять. Какой индекс у последнего?', 'There are five levels. What’s the last one’s index?'),
      L3("Kvadrat qavs ichida levels.length dan keyin minus bir qo'shing.", 'В квадратных скобках после levels.length добавь минус один.', 'Inside the square brackets, add minus one after levels.length.'),
      L3("Namunada to'g'ri qator bor.", 'В образце правильная строка.', 'The example has the right line.')
    ],
    edge: L3("Hali undefined: length indeksi ro'yxat tashqarisi.", 'Всё ещё undefined: индекс length — за краем списка.', 'Still undefined: index length is past the end of the list.'),
    byHand: L3("Bu ro'yxatda to'g'ri, yettita darajada esa yo'q: son qo'lda yozilgan.", 'В этом списке верно, а с семью уровнями — нет: число написано руками.', 'Right with this list, but not with seven levels: the number was typed by hand.'),
    no: L3("Hali emas: oxirgi daraja 5 chiqsin.", 'Пока нет: должен выйти последний уровень 5.', 'Not yet: the last level, 5, should come out.'),
    drill: L3("bu yerda indeks ikkita ortiq", 'здесь индекс на два больше', 'here the index is two too big'),
    drillNo: L3("Hali emas: oxirgisi — length minus bir.", 'Пока нет: последний — length минус один.', 'Not yet: the last one is length minus one.')
  },
  t4: {
    eyebrow: L3("Mening omborim", 'Моё хранилище', 'My storage'),
    say: L3("Uchta sahifa tayyor! Endi o'z omboringiz: kamida uchta narsali massiv. Narsalar sonini va oxirgi narsani length bilan chiqaring. Men massivingizga yana bitta narsa qo'shib sinayman.",
      'Три страницы готовы! Теперь твоё хранилище: массив хотя бы из трёх вещей. Выведи число вещей и последнюю вещь через length. Я проверю, добавив в массив ещё одну вещь.',
      'Three pages done! Now your own storage: an array of at least three items. Print the item count and the last item using length. I’ll test by adding one more item to your array.'),
    ask: L3("O'z omboringizni yozing", 'Напиши своё хранилище', 'Write your own storage'),
    ok: L3("Ura! Omboringiz o'ssa ham hisob to'g'ri!", 'Ура! Хранилище растёт, а счёт всё равно верный!', 'Hooray! Your storage grows and the count stays right!'),
    hints: [
      L3("Omborda nima saqlanadi? Kamida uchta narsa.", 'Что хранится в хранилище? Хотя бы три вещи.', 'What’s kept in the storage? At least three items.'),
      L3("Massiv, keyin console.log bilan nom.length, keyin nom, kvadrat qavsda nom.length minus bir.", 'Массив, потом console.log с имя.length, потом имя и в квадратных скобках имя.length минус один.', 'An array, then console.log with name.length, then the name with name.length minus one in square brackets.'),
      L3("Namunani o'z narsalaringiz bilan yozing.", 'Напиши образец со своими вещами.', 'Write the example with your own items.')
    ],
    noArr: L3("Hali massiv yo'q: let, nom va kvadrat qavslar bilan boshlang.", 'Массива пока нет: начни с let, имени и квадратных скобок.', 'There’s no array yet: start with let, a name and square brackets.'),
    few: L3("Omborda kamida uchta narsa bo'lsin.", 'В хранилище должно быть хотя бы три вещи.', 'The storage needs at least three items.'),
    noLen: L3("Narsalar sonini length bilan chiqaring.", 'Выведи число вещей через length.', 'Print the item count with length.'),
    noLast: L3("Oxirgi narsani length dan hisoblangan indeks bilan oling.", 'Возьми последнюю вещь по индексу, посчитанному от length.', 'Take the last item with an index worked out from length.'),
    edge: L3("length indeksi tashqarida: bittasini ayiring.", 'Индекс length — за краем: отними один.', 'Index length is past the end: subtract one.'),
    ghost: L3("Konsolda undefined: indeksni tekshiring.", 'В консоли undefined: проверь индекс.', 'There’s an undefined in the console: check the index.'),
    byHand: L3("Yangi narsa qo'shilganda hisob o'zgarmadi: son yoki narsa qo'lda yozilgan. Hammasini length dan oling.", 'С новой вещью счёт не изменился: число или вещь написаны руками. Бери всё от length.', 'With a new item the count didn’t change: a number or item was typed by hand. Take everything from length.'),
    no: L3("Ombor hali tayyor emas: ro'yxatga qarang.", 'Хранилище пока не готово: посмотри на список.', 'The storage isn’t ready yet: check the list.')
  },
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Endi sumka o'ssa ham hisob adashmaydi!", 'Теперь, даже если сумка растёт, счёт не сбивается!', 'Now the count never slips, even when the bag grows!') },
      { k: 'a', text: L3("length massivda nechta narsa borligini aytadi.", 'length говорит, сколько вещей в массиве.', 'length tells how many items the array has.') },
      { k: 'b', text: L3("Oxirgi narsaning indeksi length minus bir.", 'Индекс последней вещи — length минус один.', 'The last item’s index is length minus one.') },
      { k: 'c', text: L3("Sonni qo'lda yozmaymiz: massivning o'zidan olamiz.", 'Число руками не пишем: берём у самого массива.', 'We don’t type the number by hand: we take it from the array.') },
      { k: null, text: L3("Keyingi darsda sumkaga narsa solamiz va olamiz: push va pop. Ko'rishguncha!", 'На следующем уроке будем класть в сумку и доставать: push и pop. До встречи!', 'Next lesson we’ll put things into the bag and take them out: push and pop. See you!') }
    ],
    roles: {
      a: L3("length — nechta", 'length — сколько', 'length — how many'),
      b: L3("oxirgisi — length - 1", 'последняя — length - 1', 'last — length - 1'),
      c: L3("qo'lda emas", 'не руками', 'not by hand')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
};
