// =============================================================================
// ===== ПРАКТИКА 21 · «Kodi qahramoni» · к теме 21 «Объекты: свойства через точку» =====
// ЗАМЫСЕЛ (09.12.2026). Коди сложил данные героя в один объект hero, а выводит просто coins — красная ошибка:
// отдельной коробки coins нет, монеты лежат внутри hero. Ученик: hero.coins после текста (рамка; скрытый герой
// с другими монетами) → объект меча целиком в фигурных скобках (рамка) → почини hero.Coins после покупки
// (undefined; скрытый герой) → свой объект: три свойства, изменить число через точку, новое свойство, вывод
// через точку (скрытый прогон: все значения в объекте другие — вывод должен измениться).
// =============================================================================
const META = {
  lessonId: 'javascript-12p1-obekty',
  module: 'javascript-m1-osnovy',
  lessonTitle: { uz: "21-amaliyot. Kodi qahramoni", ru: 'Практика 21. Герой Коди', en: 'Practice 21. Kodi’s hero' }
};
const P21 = {
  coins: L3("Tangalar: ", 'Монеты: ', 'Coins: '),
  sword: L3("qilich", 'меч', 'sword'),
  bow: L3("kamon", 'лук', 'bow'),
  cat: L3("Mosh", 'Мурка', 'Kitty'),
  pet: L3("Ismi: ", 'Кличка: ', 'Name: ')
};
const q = (s) => '"' + s + '"';
const HERO = 'let hero = { name: "Kodi", lives: 3, coins: 50 };';
// Первый объект в коде ученика: { … } после знака равно (без вложенных скобок).
const p21Lit = (code) => { const m = /=\s*(\{[^{}]*\})/.exec(jpQuotes(code)); return m ? m[1] : null; };
// Тот же объект с другими значениями: числа +100, тексты — с приставкой «Zz».
const p21Alt = (lit) => lit.replace(/:\s*(-?\d+(?:\.\d+)?)/g, (m, n) => ': ' + (Number(n) + 100)).replace(/:\s*(["'`])/g, ': $1Zz');
// Свойства из литерала: имена ключей.
const p21Keys = (lit) => { const o = []; const re = /([A-Za-z_$][\w$]*)\s*:/g; let m; while ((m = re.exec(lit))) o.push(m[1]); return o; };
const p21Obj = (v) => !!v && typeof v === 'object' && !Array.isArray(v);
// Записи через точку в коде ученика: [{ obj, key }] (x.k = …, x.k += …, x.k++).
const p21Sets = (src) => { const o = []; const re = /\b([A-Za-z_$][\w$]*)\.([A-Za-z_$][\w$]*)\s*(\+\+|--|[+\-*/]?=(?!=))/g; let m; while ((m = re.exec(src))) o.push({ obj: m[1], key: m[2] }); return o; };

const PR = {
  file: 'script.js',
  mem: true,
  next: L3("Obyektlar massivi", 'Массив объектов', 'An array of objects'),
  tabs: [
    { ico: 'coin', c: '#F59E0B', name: L3("Tangalar", 'Монеты', 'Coins') },
    { ico: 'shield', c: '#7C5CFA', name: L3("Qurol", 'Оружие', 'Weapon') },
    { ico: 'cart', c: '#0FA38E', name: L3("Xarid", 'Покупка', 'Purchase') },
    { ico: 'star', c: '#FA4F28', name: L3("Mening obyektim", 'Мой объект', 'My object') }
  ],
  hook: { code: (pk) => [HERO, 'console.log("' + pk(P21.coins) + '" + coins);'] },
  ownDefault: (pk) => ['let pet = { name: "' + pk(P21.cat) + '", age: 2, food: 3 };', 'pet.food += 2;', 'pet.color = "' + pk(L3("oq", 'белая', 'white')) + '";', 'console.log("' + pk(P21.pet) + '" + pet.name);', 'console.log(pet);'].join('\n'),
  tasks: [
    // З1 · hero.coins после текста. Скрытый герой с 80 монетами.
    (pk) => {
      const code = (v) => [HERO, 'console.log("' + pk(P21.coins) + '" + ' + v + ');'].join('\n');
      const want = [pk(P21.coins) + '50'];
      const rich = [[HERO, 'let hero = { name: "Kodi", lives: 3, coins: 80 };']];
      return jpTask(1, {
        kind: 'slot-obj-read', code0: code(''), answer: code('hero.coins'), ph: L3("hero ichidagi tangalar", 'монеты внутри hero', 'the coins inside hero'),
        want,
        goal: (R) => (jpSame(R, want) && jpSame(R.with(rich), [pk(P21.coins) + '80']) ? null : false),
        why: (R) => {
          const v = String((R.code.split('\n')[1] || '').replace(/^.*?\+\s*/, '').replace(/\);?\s*$/, '')).trim();
          if (R.err && /coins is not defined/.test(R.err.text)) return C.t1.noHero;
          if (R.err && /is not a function/.test(R.err.text)) return C.t1.call;
          if (R.err) return null;
          const o = R.out.join(' ');
          if (/undefined/.test(o)) return C.t1.typo;
          if (/\{|object Object/.test(o)) return C.t1.whole;
          if (/hero\./.test(o)) return C.t1.quoted;
          if (/Kodi|: 3$/.test(o)) return C.t1.wrongKey;
          if (jpSame(R, want)) return C.t1.byHand;
          return /^["'`]/.test(v) ? C.t1.quoted : C.t1.no;
        },
        sample: ['console.log("' + pk(P21.coins) + '" + hero.coins);'],
        drill: (() => {
          const D = 'let pet = { name: "' + pk(P21.cat) + '", age: 2 };';
          const dc = (v) => [D, 'console.log("' + pk(P21.pet) + '" + ' + v + ');'].join('\n');
          return { code0: dc(''), answer: dc('pet.name'), want: [pk(P21.pet) + pk(P21.cat)],
            goal: (R) => (jpSame(R, [pk(P21.pet) + pk(P21.cat)]) && jpSame(R.with([[D, 'let pet = { name: "Bars", age: 2 };']]), [pk(P21.pet) + 'Bars']) ? null : C.t1.drillNo) };
        })()
      });
    },
    // З2 · объект меча целиком: { name: "qilich", power: 7 }.
    (pk) => {
      const code = (v) => ['let sword = ' + v + ';', 'console.log(sword.name + ": " + sword.power);'].join('\n');
      const want = [pk(P21.sword) + ': 7'];
      return jpTask(2, {
        kind: 'slot-obj-make', code0: code(''), answer: code('{ name: "' + pk(P21.sword) + '", power: 7 }'), ph: L3("qurol obyekti", 'объект оружия', 'the weapon object'),
        want,
        goal: (R) => { const v = R.val('sword'); return jpSame(R, want) && p21Obj(v) ? null : false; },
        why: (R) => {
          const ln = jpQuotes(R.code.split('\n')[0] || '');
          if (/=\s*\[/.test(ln)) return C.t2.square;
          if (/=\s*\(/.test(ln)) return C.t2.round;
          if (R.err && /is not defined/.test(R.err.text) && /\{/.test(ln)) return C.t2.noQuote;
          if (R.err && /\{[^}]*\b\w+\s*=/.test(ln)) return C.t2.eq;
          if (R.err && /"\s+\w+\s*:/.test(ln) && !/,/.test(ln)) return C.t2.comma;
          if (R.err) return null;
          const v = R.val('sword');
          if (typeof v === 'string') return C.t2.text;
          const o = R.out.join(' ');
          if (/undefined/.test(o)) return C.t2.keys;
          if (o.indexOf(pk(P21.sword)) < 0) return C.t2.value;
          return C.t2.no;
        },
        sample: ['let sword = { name: "' + pk(P21.sword) + '", power: 7 };'],
        drill: (() => {
          const dc = (v) => ['let bow = ' + v + ';', 'console.log(bow.name + ": " + bow.power);'].join('\n');
          const w = [pk(P21.bow) + ': 5'];
          return { code0: dc(''), answer: dc('{ name: "' + pk(P21.bow) + '", power: 5 }'), want: w,
            goal: (R) => (jpSame(R, w) && p21Obj(R.val('bow')) ? null : C.t2.drillNo) };
        })()
      });
    },
    // З3 · почини hero.Coins после покупки: undefined. Скрытый герой с 10 монетами.
    (pk) => {
      const body = (k) => [HERO, 'hero.coins += 20;', 'console.log("' + pk(P21.coins) + '" + hero.' + k + ');'].join('\n');
      const want = [pk(P21.coins) + '70'];
      return jpTask(3, {
        kind: 'fix-obj-key', show0: true, code0: body('Coins'), answer: body('coins'), want,
        goal: (R) => (jpSame(R, want) && jpSame(R.with([[HERO, 'let hero = { name: "Kodi", lives: 3, coins: 10 };']]), [pk(P21.coins) + '30']) ? null : false),
        why: (R) => {
          if (R.err) return null;
          const o = R.out.join(' ');
          if (/undefined/.test(o)) return C.t3.undef;
          if (/: 50$/.test(o)) return C.t3.noAdd;
          if (jpSame(R, want)) return C.t3.byHand;
          return C.t3.no;
        },
        sample: ['console.log("' + pk(P21.coins) + '" + hero.coins);'],
        drill: (() => {
          const bad = 'let pet = { name: "' + pk(P21.cat) + '" age: 2 };';
          const good = 'let pet = { name: "' + pk(P21.cat) + '", age: 2 };';
          const b = (l) => [l, 'console.log(pet.name + " " + pet.age);'].join('\n');
          const w = [pk(P21.cat) + ' 2'];
          return { show0: true, code0: b(bad), answer: b(good), want: w,
            goal: (R) => (jpSame(R, w) && p21Obj(R.val('pet')) ? null : C.t3.drillNo) };
        })()
      });
    },
    // З4 · свой объект: три свойства, изменить число через точку, новое свойство, вывод через точку.
    // Скрытый прогон: все значения в объекте другие — вывод должен измениться (не напечатан руками).
    (pk, store) => jpTask(4, {
      kind: 'own-object', big: true, code0: '', answer: PR.ownDefault(pk),
      list: [
        { t: L3("obyekt: kamida 3 ta xossa", 'объект: не меньше 3 свойств', 'an object with at least 3 properties'), ok: (R) => !R.err && p21Lit(R.code) != null && p21Keys(p21Lit(R.code)).length >= 3 },
        { t: L3("xossa nuqta orqali o'zgardi", 'свойство изменилось через точку', 'a property changed with a dot'), ok: (R) => !R.err && p21Chg(R) },
        { t: L3("yangi xossa qo'shildi", 'добавлено новое свойство', 'a new property was added'), ok: (R) => !R.err && p21New(R) },
        { t: L3("konsolga nuqta orqali chiqdi", 'вывод в консоль через точку', 'printed with a dot'), ok: (R) => !R.err && p21Read(R) }
      ],
      goal: (R) => {
        if (R.err) return false;
        const lit = p21Lit(R.code);
        if (!lit) return /\[/.test(R.code) ? C.t4.square : C.t4.noObj;
        if (p21Keys(lit).length < 3) return C.t4.few;
        if (!p21Chg(R)) return C.t4.noChg;
        if (!p21New(R)) return C.t4.noNew;
        if (!R.out.length) return C.t4.noLog;
        if (/undefined/.test(R.out.join(' '))) return C.t4.undef;
        if (!p21Read(R)) return C.t4.byHand;
        return null;
      },
      sample: ['let car = { name: "...", speed: 10, fuel: 5 };', 'car.speed += 5;', 'car.color = "...";', 'console.log(car.name + " " + car.speed);'],
      onSolved: (st) => store.set('myCode', st.code.trim())
    })
  ]
};
// Имя объекта ученика (let имя = { … }).
const p21Name = (code) => { const m = /\b(?:let|const|var)\s+([A-Za-z_$][\w$]*)\s*=\s*\{/.exec(jpQuotes(code)); return m ? m[1] : null; };
// Изменено свойство, которое уже было в объекте.
function p21Chg(R) {
  const lit = p21Lit(R.code), nm = p21Name(R.code);
  if (!lit || !nm) return false;
  const ks = p21Keys(lit);
  return p21Sets(R.src).some((x) => x.obj === nm && ks.indexOf(x.key) >= 0);
}
// Добавлено свойство, которого в объекте не было, и оно есть в коробке.
function p21New(R) {
  const lit = p21Lit(R.code), nm = p21Name(R.code);
  if (!lit || !nm) return false;
  const ks = p21Keys(lit);
  const v = R.val(nm);
  return p21Sets(R.src).some((x) => x.obj === nm && ks.indexOf(x.key) < 0 && p21Obj(v) && Object.prototype.hasOwnProperty.call(v, x.key));
}
// Вывод берёт значения из объекта: с другими значениями в объекте он другой.
function p21Read(R) {
  const lit = p21Lit(R.code);
  if (!lit || !R.out.length) return false;
  const H = R.with([[lit, p21Alt(lit)]]);
  return !H.err && H.out.join('|') !== R.out.join('|');
}

const C = {
  s1: {
    eyebrow: L3("Tangalar", 'Монеты', 'Coins'),
    say: L3("Salom! Qahramonimning hamma ma'lumotini bitta hero obyektiga yig'dim: ismi, joni va tangalari. Endi tangalarni chiqaraman. Qani, ishga tushiring!",
      'Привет! Я сложил все данные героя в один объект hero: имя, жизни и монеты. Теперь выведу монеты. Запусти!',
      'Hi! I put all my hero’s data into one object, hero: the name, the lives and the coins. Now I’ll print the coins. Run it!'),
    broke: L3("Qizil xato! coins topilmadi.", 'Красная ошибка! coins не найден.', 'A red error! coins is not found.'),
    done: L3("Alohida coins qutisi yo'q-ku. Tangalar hero ichida yotibdi. Ularni nuqta orqali olamiz: hero nuqta coins. Nuqta bilan xossani o'qiymiz, o'zgartiramiz, hatto yangisini qo'shamiz. To'rtta topshiriqda shuni qilamiz.",
      'Отдельной коробки coins ведь нет. Монеты лежат внутри hero. Берём их через точку: hero точка coins. Через точку свойство читают, меняют и даже добавляют новое. Этим и займёмся в четырёх заданиях.',
      'There’s no separate coins box. The coins lie inside hero. We take them with a dot: hero dot coins. With a dot you read a property, change it and even add a new one. That’s what the four tasks are about.'),
    ask: L3("«Ishga tushirish»ni bosing", 'Нажми «Запустить»', 'Tap “Run”'),
    askDone: L3("Nuqta bilan ishlaymiz", 'Поработаем с точкой', 'Let’s work with the dot')
  },
  t1: {
    eyebrow: L3("Tangalar", 'Монеты', 'Coins'),
    say: L3("Boshlaymiz! Matndan keyin hero ichidagi tangalar chiqsin. Ramkaga yozing. Men boshqa qahramonda ham sinayman: unda tangalar ko'proq.",
      'Начнём! После текста должны выйти монеты из hero. Впиши в рамку. Я проверю и на другом герое: у него монет больше.',
      'Let’s start! After the text, the coins from hero should come out. Type it in the box. I’ll test on another hero too: it has more coins.'),
    ask: L3("Ramkaga hero ichidagi tangalarni yozing", 'Впиши в рамку монеты из hero', 'Type the coins from hero in the box'),
    ok: L3("Zo'r! Tangalar obyekt ichidan chiqdi!", 'Отлично! Монеты вышли прямо из объекта!', 'Great! The coins came right out of the object!'),
    hints: [
      L3("Tangalar qaysi obyekt ichida? Xossa qanday nomlangan?", 'В каком объекте монеты? Как называется свойство?', 'Which object holds the coins? What’s the property called?'),
      L3("Obyekt nomi, nuqta, xossa nomi. Hammasi kichik harfda.", 'Имя объекта, точка, имя свойства. Всё маленькими буквами.', 'The object name, a dot, the property name. All lowercase.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    noHero: L3("Alohida coins qutisi yo'q: tangalar hero ichida. Oldiga hero va nuqtani qo'shing.", 'Отдельной коробки coins нет: монеты внутри hero. Добавь впереди hero и точку.', 'There’s no separate coins box: the coins are inside hero. Add hero and a dot in front.'),
    typo: L3("undefined chiqdi: bunday xossa yo'q. Xossa nomini obyektdagidek yozing.", 'Вышло undefined: такого свойства нет. Напиши имя свойства как в объекте.', 'It printed undefined: there’s no such property. Write the property name as in the object.'),
    whole: L3("Butun obyekt chiqdi. Bizga faqat bitta xossa kerak: nuqta va uning nomi.", 'Вышел весь объект. Нужно одно свойство: точка и его имя.', 'The whole object came out. We need just one property: a dot and its name.'),
    quoted: L3("Qo'shtirnoq ichida bu oddiy matn. Qo'shtirnoqsiz yozing.", 'В кавычках это просто текст. Пиши без кавычек.', 'In quotes it’s just text. Write it without quotes.'),
    wrongKey: L3("Boshqa xossa chiqdi. Bizga aynan tangalar kerak.", 'Вышло другое свойство. Нужны именно монеты.', 'A different property came out. We need the coins exactly.'),
    call: L3("coins xossa, buyruq emas: undan keyin qavs qo'yilmaydi.", 'coins — свойство, не команда: скобки после него не ставят.', 'coins is a property, not a command: no brackets after it.'),
    byHand: L3("Bu qahramonda to'g'ri, boshqasida yo'q: son qo'lda yozilgan. Uni hero dan oling.", 'С этим героем верно, с другим нет: число написано руками. Бери его из hero.', 'Right with this hero, not with another: the number was typed by hand. Take it from hero.'),
    no: L3("Hali emas: «Tangalar: 50» chiqsin.", 'Пока нет: должно выйти «Монеты: 50».', 'Not yet: “Coins: 50” should come out.'),
    drill: L3("uy hayvonining ismini chiqaring", 'выведи кличку питомца', 'print the pet’s name'),
    drillNo: L3("Hali emas: pet nuqta name.", 'Пока нет: pet точка name.', 'Not yet: pet dot name.')
  },
  t2: {
    eyebrow: L3("Qurol", 'Оружие', 'Weapon'),
    say: L3("Tangalar chiqdi! Endi qilich uchun obyekt yasaymiz: nomi qilich, kuchi yetti. Ramkaga obyektni butunlay yozing: figurali qavslar, ichida xossalar.",
      'Монеты вышли! Теперь сделаем объект для меча: имя — меч, сила — семь. Впиши в рамку объект целиком: фигурные скобки, внутри свойства.',
      'The coins came out! Now let’s make an object for the sword: its name is sword, its power is seven. Type the whole object in the box: curly brackets with the properties inside.'),
    ask: L3("Ramkaga qilich obyektini yozing", 'Впиши в рамку объект меча', 'Type the sword object in the box'),
    ok: L3("Ajoyib! Qilich endi haqiqiy obyekt!", 'Класс! Меч теперь настоящий объект!', 'Awesome! The sword is a real object now!'),
    hints: [
      L3("Pastki qatorda qaysi xossalar o'qilyapti? Shu nomlar obyektda bo'lsin.", 'Какие свойства читает нижняя строка? Эти имена и должны быть в объекте.', 'Which properties does the bottom line read? Those names must be in the object.'),
      L3("Figurali qavs, name, ikki nuqta, qo'shtirnoqda nom, vergul, power, ikki nuqta, son, yopuvchi qavs.", 'Фигурная скобка, name, двоеточие, имя в кавычках, запятая, power, двоеточие, число, закрывающая скобка.', 'A curly bracket, name, a colon, the name in quotes, a comma, power, a colon, the number, a closing bracket.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    square: L3("Kvadrat qavs massiv yasaydi. Obyekt uchun figurali qavslar kerak.", 'Квадратные скобки делают массив. Для объекта нужны фигурные.', 'Square brackets make an array. An object needs curly brackets.'),
    round: L3("Obyekt figurali qavslarda yoziladi, oddiy qavslarda emas.", 'Объект пишут в фигурных скобках, не в круглых.', 'An object goes in curly brackets, not round ones.'),
    noQuote: L3("Nom matn: uni qo'shtirnoqqa oling.", 'Имя — это текст: возьми его в кавычки.', 'The name is text: put it in quotes.'),
    eq: L3("Obyekt ichida teng belgisi emas, ikki nuqta qo'yiladi: name, ikki nuqta, qiymat.", 'Внутри объекта ставят не «равно», а двоеточие: name, двоеточие, значение.', 'Inside an object you use a colon, not an equals sign: name, a colon, the value.'),
    comma: L3("Xossalar orasiga vergul qo'ying.", 'Поставь запятую между свойствами.', 'Put a comma between the properties.'),
    text: L3("Bu obyekt emas, matn bo'lib qoldi: tashqi qo'shtirnoqlarni olib tashlang.", 'Получился не объект, а текст: убери внешние кавычки.', 'That’s text, not an object: remove the outer quotes.'),
    keys: L3("undefined chiqdi: xossa nomlari pastki qatordagidek bo'lsin, name va power.", 'Вышло undefined: имена свойств должны быть как в нижней строке, name и power.', 'It printed undefined: the property names must match the bottom line, name and power.'),
    value: L3("Obyekt bor, lekin qiymatlar boshqa: nomi qilich, kuchi yetti.", 'Объект есть, но значения другие: имя — меч, сила — семь.', 'The object is there, but the values differ: the name is sword, the power is seven.'),
    no: L3("Hali emas: «qilich: 7» chiqsin.", 'Пока нет: должно выйти «меч: 7».', 'Not yet: “sword: 7” should come out.'),
    drill: L3("kuchi beshga teng kamon obyektini yozing", 'напиши объект лука с силой пять', 'write a bow object with power five'),
    drillNo: L3("Hali emas: figurali qavs, name va power.", 'Пока нет: фигурные скобки, name и power.', 'Not yet: curly brackets, name and power.')
  },
  t3: {
    eyebrow: L3("Xarid", 'Покупка', 'Purchase'),
    say: L3("Ikkita sahifa tayyor! Qahramon yigirma tanga topdi, lekin konsolda undefined. Bitta harf xato. Toping va tuzating. Men boshqa qahramonda ham sinayman.",
      'Две страницы готовы! Герой нашёл двадцать монет, а в консоли undefined. Ошибка в одной букве. Найди и почини. Проверю и на другом герое.',
      'Two pages done! The hero found twenty coins, but the console says undefined. One letter is wrong. Find it and fix it. I’ll test on another hero too.'),
    ask: L3("Xatoni toping va tuzating", 'Найди и почини ошибку', 'Find and fix the mistake'),
    ok: L3("Mana bu ish! Tangalar o'sdi va to'g'ri chiqdi!", 'Вот это да! Монеты выросли и вышли верно!', 'That’s it! The coins grew and came out right!'),
    hints: [
      L3("Obyektdagi xossa nomini oxirgi qatordagi bilan solishtiring.", 'Сравни имя свойства в объекте и в последней строке.', 'Compare the property name in the object with the one in the last line.'),
      L3("JavaScript katta va kichik harfni farqlaydi: Coins va coins boshqa-boshqa.", 'JavaScript различает большие и маленькие буквы: Coins и coins — разные.', 'JavaScript tells capital and small letters apart: Coins and coins are different.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    undef: L3("Hali undefined: xossa nomi obyektdagidek, kichik harf bilan bo'lsin.", 'Всё ещё undefined: имя свойства — как в объекте, с маленькой буквы.', 'Still undefined: write the property name as in the object, with a small letter.'),
    noAdd: L3("50 chiqdi: yigirma tanga qo'shilmadi. Ikkinchi qatorni qoldiring.", 'Вышло 50: двадцать монет не прибавились. Оставь вторую строку.', 'It printed 50: the twenty coins weren’t added. Keep the second line.'),
    byHand: L3("Bu qahramonda to'g'ri, boshqasida yo'q: son qo'lda yozilgan.", 'С этим героем верно, с другим нет: число написано руками.', 'Right with this hero, not with another: the number was typed by hand.'),
    no: L3("Hali emas: «Tangalar: 70» chiqsin.", 'Пока нет: должно выйти «Монеты: 70».', 'Not yet: “Coins: 70” should come out.'),
    drill: L3("bu obyektda bitta belgi tushib qolgan", 'в этом объекте пропал один знак', 'one sign is missing in this object'),
    drillNo: L3("Hali emas: xossalar orasiga vergul.", 'Пока нет: запятая между свойствами.', 'Not yet: a comma between the properties.')
  },
  t4: {
    eyebrow: L3("Mening obyektim", 'Мой объект', 'My object'),
    say: L3("Xarid to'g'ri! Endi o'z obyektingiz: uy hayvoni, mashina yoki o'yinchi. Kamida uchta xossa bo'lsin. Keyin bitta sonni nuqta orqali o'zgartiring, yangi xossa qo'shing va konsolga nuqta orqali chiqaring.",
      'Покупка верная! Теперь твой объект: питомец, машина или игрок. Хотя бы три свойства. Потом измени одно число через точку, добавь новое свойство и выведи в консоль через точку.',
      'The purchase is right! Now your own object: a pet, a car or a player. At least three properties. Then change one number with a dot, add a new property and print it with a dot.'),
    ask: L3("O'z obyektingizni yozing", 'Напиши свой объект', 'Write your own object'),
    ok: L3("Ura! Obyekt tayyor: o'qiladi, o'zgaradi va o'sadi!", 'Ура! Объект готов: читается, меняется и растёт!', 'Hooray! The object is ready: it’s read, changed and it grows!'),
    hints: [
      L3("Kim yoki nima bo'ladi? Uning qanday xossalari bor: ismi, yoshi, tezligi?", 'Кто или что это будет? Какие у него свойства: имя, возраст, скорость?', 'Who or what will it be? What properties does it have: a name, an age, a speed?'),
      L3("Oldin let, nom, teng, figurali qavsda xossalar. Keyin nom nuqta xossa plyus teng son. Keyin nom nuqta yangi xossa teng qiymat. Oxirida console.log.", 'Сначала let, имя, равно, свойства в фигурных скобках. Потом имя точка свойство плюс равно число. Потом имя точка новое свойство равно значение. В конце console.log.', 'First let, a name, equals, properties in curly brackets. Then name dot property plus-equals a number. Then name dot new property equals a value. Last, console.log.'),
      L3("Namunani o'zingizniki bilan yozing.", 'Напиши образец по-своему.', 'Write the example your own way.')
    ],
    noObj: L3("Hali obyekt yo'q: let, nom, teng va figurali qavslar.", 'Объекта пока нет: let, имя, равно и фигурные скобки.', 'There’s no object yet: let, a name, equals and curly brackets.'),
    square: L3("Kvadrat qavs massiv yasaydi. Obyekt figurali qavslarda.", 'Квадратные скобки делают массив. Объект — в фигурных.', 'Square brackets make an array. An object goes in curly ones.'),
    few: L3("Obyektda kamida uchta xossa bo'lsin.", 'В объекте должно быть хотя бы три свойства.', 'The object needs at least three properties.'),
    noChg: L3("Bor xossani nuqta orqali o'zgartiring: nom nuqta xossa plyus teng son.", 'Измени свойство, которое уже есть, через точку: имя точка свойство плюс равно число.', 'Change a property that already exists with a dot: name dot property plus-equals a number.'),
    noNew: L3("Yangi xossa qo'shing: obyektda hali yo'q nom, nuqta orqali.", 'Добавь новое свойство: имя, которого в объекте ещё нет, через точку.', 'Add a new property: a name the object doesn’t have yet, with a dot.'),
    noLog: L3("Konsolga hali hech narsa chiqmadi: console.log qo'shing.", 'В консоль пока ничего не вышло: добавь console.log.', 'Nothing came out in the console yet: add a console.log.'),
    undef: L3("undefined chiqdi: xossa nomi obyektdagidek yozilsin.", 'Вышло undefined: имя свойства должно быть как в объекте.', 'It printed undefined: write the property name as in the object.'),
    byHand: L3("Konsoldagi matn qo'lda yozilgan. Qiymatni obyektdan nuqta orqali oling.", 'Текст в консоли написан руками. Бери значение из объекта через точку.', 'The text in the console was typed by hand. Take the value from the object with a dot.'),
    no: L3("Obyekt hali tayyor emas: ro'yxatga qarang.", 'Объект пока не готов: посмотри на чек-лист.', 'The object isn’t ready yet: check the checklist.')
  },
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Endi qahramonning hamma ma'lumoti bitta qutida!", 'Теперь все данные героя — в одной коробке!', 'Now all of the hero’s data is in one box!') },
      { k: 'a', text: L3("Nuqta bilan xossani o'qiymiz: hero nuqta coins.", 'Через точку свойство читаем: hero точка coins.', 'With a dot we read a property: hero dot coins.') },
      { k: 'b', text: L3("Nuqta bilan uni o'zgartiramiz: plyus teng yigirma.", 'Через точку его меняем: плюс равно двадцать.', 'With a dot we change it: plus-equals twenty.') },
      { k: 'c', text: L3("Yangi nom bilan yozsak, obyektda yangi xossa paydo bo'ladi.", 'Если записать новое имя, в объекте появится новое свойство.', 'Write to a new name, and the object gets a new property.') },
      { k: null, text: L3("Keyingi darsda butun jamoani saqlaymiz: obyektlar massivi. Ko'rishguncha!", 'На следующем уроке сохраним целую команду: массив объектов. До встречи!', 'Next lesson we’ll store a whole team: an array of objects. See you!') }
    ],
    roles: {
      a: L3("hero.coins — o'qish", 'hero.coins — чтение', 'hero.coins — read'),
      b: L3("hero.coins — o'zgartirish", 'hero.coins — изменение', 'hero.coins — change'),
      c: L3("hero.level — yangi xossa", 'hero.level — новое свойство', 'hero.level — a new property')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
};
