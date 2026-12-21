// =============================================================================
// ===== ПРАКТИКА 38 · «Qahramon kartasi» · к теме 38 «Шаблонные строки» =====
// ЗАМЫСЕЛ (10.12.2026). Коди пишет "Salom, ${name}!" в обычных кавычках — в консоли так и выходит ${name}. Ученик: имя
// коробки в ${} (рамка; скрытое имя) → свойство объекта в ${} (рамка; скрытый герой) → почини обычные кавычки на обратные
// (доп. — {level} без $) → своя карта героя одной шаблонной строкой (скрытый герой).
// =============================================================================
const META = {
  lessonId: 'javascript-22p-shablonnye-stroki',
  module: 'javascript-m1-osnovy',
  lessonTitle: { uz: "38-amaliyot. Qahramon kartasi", ru: 'Практика 38. Карточка героя', en: 'Practice 38. The hero card' }
};
const P38 = {
  hi: L3("Salom, ", 'Привет, ', 'Hi, '),
  coin: L3(" tanga", ' монет', ' coins'),
  level: L3("Daraja: ", 'Уровень: ', 'Level: '),
  dbl: L3("Ikki baravar: ", 'Вдвое: ', 'Double: ')
};
const N0 = 'let name = "Ali";';
const HERO = 'let hero = { name: "Kodi", level: 7, coins: 250 };';
const HERO2 = 'let hero = { name: "Lola", level: 3, coins: 40 };';
// Текст карточки: uz «Kodi: 7-daraja, 250 tanga», ru «Kodi: уровень 7, 250 монет», en «Kodi: level 7, 250 coins».
const CARD = { uz: (n, l, c) => n + ': ' + l + '-daraja, ' + c + ' tanga', ru: (n, l, c) => n + ': уровень ' + l + ', ' + c + ' монет', en: (n, l, c) => n + ': level ' + l + ', ' + c + ' coins' };
const CARDT = { uz: '`${hero.name}: ${hero.level}-daraja, ${hero.coins} tanga`', ru: '`${hero.name}: уровень ${hero.level}, ${hero.coins} монет`', en: '`${hero.name}: level ${hero.level}, ${hero.coins} coins`' };
const bt = (R) => /`/.test(jpQuotes(R.code));

const PR = {
  file: 'script.js',
  mem: true,
  next: L3("Tasodifiy sonlar: Math.random va Math.floor", 'Случайные числа: Math.random и Math.floor', 'Random numbers: Math.random and Math.floor'),
  tabs: [
    { ico: 'heart', c: '#7C5CFA', name: L3("Ism", 'Имя', 'Name') },
    { ico: 'coin', c: '#F59E0B', name: L3("Xossa", 'Свойство', 'Property') },
    { ico: 'key', c: '#0FA38E', name: L3("Tuzatish", 'Починка', 'Fix') },
    { ico: 'star', c: '#FA4F28', name: L3("Karta", 'Карточка', 'Card') }
  ],
  hook: { code: (pk) => [N0, 'console.log("' + pk(P38.hi) + '${name}!");'] },
  ownPre: () => [HERO],
  ownDefault: () => 'console.log(' + CARDT[JP_LANG] + ');',
  tasks: [
    // З1 · имя коробки в ${}. Скрытое имя.
    (pk) => {
      const code = (v) => [N0, 'console.log(`' + pk(P38.hi) + '${' + v + '}!`);'].join('\n');
      const want = [pk(P38.hi) + 'Ali!'];
      return jpTask(1, {
        kind: 'slot-tpl-name', code0: code(''), answer: code('name'), ph: L3("quti nomi", 'имя коробки', 'box name'), want,
        goal: (R) => (jpSame(R, want) && jpSame(R.with([[N0, 'let name = "Lola";']]), [pk(P38.hi) + 'Lola!']) ? null : false),
        why: (R) => {
          if (R.err) return null;
          if (jpSame(R, want)) return C.t1.byHand;
          if (/["']name["']/.test(jpQuotes(R.code))) return C.t1.quoted;
          return C.t1.no;
        },
        sample: ['console.log(`' + pk(P38.hi) + '${name}!`);'],
        drill: (() => {
          const dc = (v) => ['let price = 40;', 'console.log(`' + pk(P38.dbl) + '${' + v + '}`);'].join('\n');
          return { code0: dc(''), answer: dc('price * 2'), want: [pk(P38.dbl) + '80'],
            goal: (R) => (jpSame(R, [pk(P38.dbl) + '80']) && jpSame(R.with([['let price = 40;', 'let price = 7;']]), [pk(P38.dbl) + '14']) ? null : C.t1.drillNo) };
        })()
      });
    },
    // З2 · свойство объекта в ${}. Скрытый герой.
    (pk) => {
      const code = (v) => [HERO, 'console.log(`${hero.name}: ${hero.' + v + '}' + pk(P38.coin) + '`);'].join('\n');
      const want = ['Kodi: 250' + pk(P38.coin)];
      return jpTask(2, {
        kind: 'slot-tpl-prop', code0: code(''), answer: code('coins'), ph: L3("xossa", 'свойство', 'property'), want,
        goal: (R) => (jpSame(R, want) && jpSame(R.with([[HERO, HERO2]]), ['Lola: 40' + pk(P38.coin)]) ? null : false),
        why: (R) => {
          if (R.err) return null;
          if (/undefined/.test(R.out.join(' '))) return C.t2.typo;
          if (/: 7/.test(R.out.join(' '))) return C.t2.level;
          return C.t2.no;
        },
        sample: ['console.log(`${hero.name}: ${hero.coins}' + pk(P38.coin) + '`);'],
        drill: (() => {
          const dc = (v) => [HERO, 'console.log(`' + pk(P38.level) + '${' + v + '}`);'].join('\n');
          return { code0: dc(''), answer: dc('hero.level'), want: [pk(P38.level) + '7'],
            goal: (R) => (jpSame(R, [pk(P38.level) + '7']) && jpSame(R.with([[HERO, HERO2]]), [pk(P38.level) + '3']) ? null : C.t2.drillNo) };
        })()
      });
    },
    // З3 · почини обычные кавычки: ${} в них не работает. Скрытый уровень.
    (pk) => {
      const L0 = 'let level = 5;';
      const body = (q) => [L0, 'console.log(' + q + pk(P38.level) + '${level}' + q + ');'].join('\n');
      const want = [pk(P38.level) + '5'];
      return jpTask(3, {
        kind: 'fix-tpl-quotes', show0: true, code0: body('"'), answer: body('`'), want,
        goal: (R) => (jpSame(R, want) && jpSame(R.with([[L0, 'let level = 9;']]), [pk(P38.level) + '9']) ? null : false),
        why: (R) => {
          if (R.err) return /`/.test(jpQuotes(R.code)) ? C.t3.half : null;
          if (/\$\{level\}/.test(R.out.join(' '))) return C.t3.plain;
          if (jpSame(R, want)) return C.t3.byHand;
          return C.t3.no;
        },
        sample: ['console.log(`' + pk(P38.level) + '${level}`);'],
        drill: (() => {
          const dc = (x) => [L0, 'console.log(`' + pk(P38.level) + x + '{level}`);'].join('\n');
          return { show0: true, code0: dc(''), answer: dc('$'), want,
            goal: (R) => (jpSame(R, want) ? null : C.t3.drillNo) };
        })()
      });
    },
    // З4 · своя карточка героя одной шаблонной строкой. Скрытый герой.
    (pk, store) => {
      const lang = JP_LANG;
      const want = [CARD[lang]('Kodi', 7, 250)];
      const w2 = [CARD[lang]('Lola', 3, 40)];
      return jpTask(4, {
        kind: 'own-tpl', big: true, pre: [HERO], code0: '', answer: PR.ownDefault(pk), want,
        list: [
          { t: L3("teskari qo'shtirnoq va ${}", 'обратные кавычки и ${}', 'backticks and ${}'), ok: (R) => !R.err && bt(R) && /\$\{/.test(R.code) },
          { t: L3("ism, daraja va tanga bor", 'есть имя, уровень и монеты', 'name, level and coins are there'), ok: (R) => !R.err && /Kodi/.test(R.out.join(' ')) && /7/.test(R.out.join(' ')) && /250/.test(R.out.join(' ')) },
          { t: L3("matn namunadagidek", 'текст как в образце', 'the text matches the example'), ok: (R) => jpSame(R, want) },
          { t: L3("boshqa qahramonda ham ishlaydi", 'работает и с другим героем', 'works with another hero too'), ok: (R) => jpSame(R.with([[HERO, HERO2]]), w2) }
        ],
        goal: (R) => {
          if (R.err) return /`/.test(jpQuotes(R.code)) ? C.t3.half : false;
          if (!bt(R)) return C.t4.noTpl;
          if (/\$\{\s*hero/.test(R.out.join(' '))) return C.t3.plain;
          if (/undefined/.test(R.out.join(' '))) return C.t2.typo;
          if (/\{hero\./.test(R.out.join(' '))) return C.t3.drillNo;
          if (!jpSame(R, want)) return R.out.length !== 1 ? C.t4.oneLog : C.t4.text;
          if (!jpSame(R.with([[HERO, HERO2]]), w2)) return C.t4.byHand;
          return null;
        },
        sample: ['console.log(`${hero.name}: ... ${hero.coins} ...`);'],
        onSolved: (st) => store.set('myCode', st.code.trim())
      });
    }
  ]
};

const C = {
  s1: {
    eyebrow: L3("Salom", 'Привет', 'Hello'),
    say: L3("Salom! O'yinchiga ismi bilan salom aytmoqchiman. Ismni matn ichiga dollar va jingalak qavs bilan qo'ydim. Ishga tushiring!",
      'Привет! Хочу поздороваться с игроком по имени. Вставил имя в текст через доллар и фигурные скобки. Запусти!',
      'Hi! I want to greet the player by name. I put the name inside the text with a dollar sign and curly braces. Run it!'),
    broke: L3("Konsolda ism emas, dollar va qavslar chiqdi!", 'В консоли не имя, а доллар со скобками!', 'The console shows the dollar and braces, not the name!'),
    done: L3("Tushundim: dollar va jingalak qavs faqat teskari qo'shtirnoq ichida ishlaydi, ya'ni klaviaturadagi chapdagi ` belgisi. Shunday matn shablon satr deyiladi: qavs ichidagi qiymat o'z-o'zidan qo'yiladi. To'rtta topshiriqda sinaymiz.",
      'Понял: доллар и фигурные скобки работают только внутри обратных кавычек, это значок ` в левом углу клавиатуры. Такой текст называют шаблонной строкой: значение в скобках подставляется само. Проверим в четырёх заданиях.',
      'Got it: the dollar and curly braces only work inside backticks, the ` key in the top left of the keyboard. Such text is called a template string: the value in the braces is filled in by itself. Let’s try it in four tasks.'),
    ask: L3("«Ishga tushirish»ni bosing", 'Нажми «Запустить»', 'Tap “Run”'),
    askDone: L3("Ismni matnga qo'yamiz", 'Вставим имя в текст', 'Let’s put the name in the text')
  },
  t1: {
    eyebrow: L3("Ism", 'Имя', 'Name'),
    say: L3("Boshlaymiz! Qo'shtirnoqlar endi teskari. Jingalak qavs ichiga qaysi quti nomini yozamiz? Ramkaga yozing. Men boshqa ism bilan ham sinayman.",
      'Начнём! Кавычки теперь обратные. Имя какой коробки впишем в фигурные скобки? Впиши в рамку. Я проверю и с другим именем.',
      'Let’s start! The quotes are backticks now. Which box name goes inside the curly braces? Type it in the box. I’ll test with another name too.'),
    ask: L3("Ramkaga quti nomini yozing", 'Впиши в рамку имя коробки', 'Type the box name in the box'),
    ok: L3("Zo'r! Salom, Ali!", 'Отлично! Привет, Ali!', 'Great! Hi, Ali!'),
    hints: [
      L3("Ism qaysi qutida turibdi? Birinchi qatorga qarang.", 'В какой коробке лежит имя? Посмотри на первую строку.', 'Which box holds the name? Look at the first line.'),
      L3("Quti nomi: name, qo'shtirnoqsiz.", 'Имя коробки: name, без кавычек.', 'The box name: name, without quotes.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    byHand: L3("Boshqa ismda ishlamadi: ism qo'lda yozilgan. Quti nomini qo'ying.", 'С другим именем не сработало: имя написано руками. Поставь имя коробки.', 'It didn’t work with another name: the name was typed by hand. Use the box name.'),
    quoted: L3("Qo'shtirnoqdagi name shunchaki matn. Qutining nomini qo'shtirnoqsiz yozing.", 'name в кавычках — просто текст. Пиши имя коробки без кавычек.', 'name in quotes is just text. Write the box name without quotes.'),
    no: L3("Hali emas: «Salom, Ali!» chiqsin.", 'Пока нет: должно выйти «Привет, Ali!».', 'Not yet: it should show “Hi, Ali!”.'),
    drill: L3("qavs ichida hisoblash ham bo'ladi: narxni ikkiga ko'paytiring", 'в скобках можно и считать: умножь цену на два', 'you can calculate in the braces too: multiply the price by two'),
    drillNo: L3("Hali emas: qavs ichiga price, ko'paytirish belgisi va 2.", 'Пока нет: в скобки — price, знак умножения и 2.', 'Not yet: inside the braces put price, the times sign and 2.')
  },
  t2: {
    eyebrow: L3("Xossa", 'Свойство', 'Property'),
    say: L3("Ism tayyor! Endi qahramon obyekti: matnga uning tangalarini qo'ying. Qaysi xossa? Ramkaga yozing.",
      'Имя готово! Теперь объект героя: вставь в текст его монеты. Какое свойство? Впиши в рамку.',
      'The name is done! Now the hero object: put its coins into the text. Which property? Type it in the box.'),
    ask: L3("Ramkaga xossa nomini yozing", 'Впиши в рамку имя свойства', 'Type the property name in the box'),
    ok: L3("Ajoyib! 250 tanga!", 'Класс! 250 монет!', 'Awesome! 250 coins!'),
    hints: [
      L3("Obyektga qarang: tangalar qaysi xossada?", 'Посмотри на объект: в каком свойстве монеты?', 'Look at the object: which property holds the coins?'),
      L3("Xossa: coins.", 'Свойство: coins.', 'The property: coins.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    typo: L3("undefined chiqdi: bunday xossa yo'q. Nomini obyektdagidek yozing.", 'Вышло undefined: такого свойства нет. Пиши имя как в объекте.', 'undefined printed: there’s no such property. Write the name as in the object.'),
    level: L3("Bu daraja, tanga emas. Tangalar boshqa xossada.", 'Это уровень, а не монеты. Монеты — в другом свойстве.', 'That’s the level, not the coins. The coins are in another property.'),
    no: L3("Hali emas: «Kodi: 250 tanga» chiqsin.", 'Пока нет: должно выйти «Kodi: 250 монет».', 'Not yet: it should show “Kodi: 250 coins”.'),
    drill: L3("endi darajani qo'ying: obyekt nomi bilan", 'теперь вставь уровень: с именем объекта', 'now insert the level: with the object’s name'),
    drillNo: L3("Hali emas: hero, nuqta va level.", 'Пока нет: hero, точка и level.', 'Not yet: hero, a dot and level.')
  },
  t3: {
    eyebrow: L3("Tuzatish", 'Починка', 'Fix'),
    say: L3("Ikkalasi tayyor! Bu kodda daraja chiqishi kerak, lekin konsolda dollar va qavslar chiqyapti. Qo'shtirnoqlarga qarang va tuzating.",
      'Оба готовы! В этом коде должен выйти уровень, а в консоли доллар и скобки. Посмотри на кавычки и почини.',
      'Both done! This code should print the level, but the console shows the dollar and braces. Look at the quotes and fix it.'),
    ask: L3("Daraja raqami chiqsin", 'Пусть выйдет номер уровня', 'Make the level number print'),
    ok: L3("Mana bu ish! Shablon ishladi!", 'Вот это да! Шаблон сработал!', 'That’s it! The template worked!'),
    hints: [
      L3("Oddiy qo'shtirnoqda dollar va qavs shunchaki matn.", 'В обычных кавычках доллар и скобки — просто текст.', 'In ordinary quotes the dollar and braces are just text.'),
      L3("Ikkala qo'shtirnoqni teskari ` belgisiga almashtiring.", 'Замени обе кавычки на обратные `.', 'Replace both quotes with backticks `.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    plain: L3("Hamon dollar va qavslar chiqyapti: qo'shtirnoqlar teskari bo'lsin.", 'Всё ещё выходят доллар и скобки: кавычки должны быть обратными.', 'The dollar and braces still print: the quotes should be backticks.'),
    half: L3("Qizil yozuv: ikkala qo'shtirnoq bir xil, teskari bo'lsin.", 'Красная строка: обе кавычки должны быть одинаковыми, обратными.', 'A red line: both quotes must be the same, backticks.'),
    byHand: L3("Boshqa darajada ishlamadi: son qo'lda yozilgan.", 'С другим уровнем не сработало: число написано руками.', 'It didn’t work with another level: the number was typed by hand.'),
    no: L3("Hali emas: «Daraja: 5» chiqsin.", 'Пока нет: должно выйти «Уровень: 5».', 'Not yet: it should show “Level: 5”.'),
    drill: L3("bu yerda qavslar bor, lekin bir belgi yetmaydi", 'здесь скобки есть, но не хватает одного знака', 'the braces are here, but one sign is missing'),
    drillNo: L3("Hali emas: jingalak qavs oldida dollar belgisi bo'lsin.", 'Пока нет: перед фигурной скобкой нужен знак доллара.', 'Not yet: put a dollar sign before the curly brace.')
  },
  t4: {
    eyebrow: L3("Karta", 'Карточка', 'Card'),
    say: L3("Hammasi ishlayapti! Endi o'z kartangiz: hero obyekti bor. Bitta shablon satr bilan aynan «Kodi: 7-daraja, 250 tanga» deb chiqaring. Men boshqa qahramonda ham sinayman.",
      'Всё работает! Теперь своя карточка: есть объект hero. Одной шаблонной строкой выведи ровно «Kodi: уровень 7, 250 монет». Я проверю и с другим героем.',
      'Everything works! Now your own card: there’s a hero object. With one template string print exactly “Kodi: level 7, 250 coins”. I’ll test with another hero too.'),
    ask: L3("Qahramon kartasini chiqaring", 'Выведи карточку героя', 'Print the hero card'),
    ok: L3("Ura! Karta tayyor!", 'Ура! Карточка готова!', 'Hooray! The card is ready!'),
    hints: [
      L3("Kerak: console.log, teskari qo'shtirnoq va uchta joy, har birida dollar belgisi va jingalak qavslar.", 'Нужно: console.log, обратные кавычки и три места, в каждом знак доллара и фигурные скобки.', 'You need: console.log, backticks and three places, each with a dollar sign and curly braces.'),
      L3("Qavslarga hero.name, hero.level va hero.coins ni qo'ying, oralarida matn.", 'В скобки поставь hero.name, hero.level и hero.coins, между ними текст.', 'Put hero.name, hero.level and hero.coins in the braces, with text between them.'),
      L3("Namunani to'ldiring.", 'Дополни образец.', 'Fill in the example.')
    ],
    noTpl: L3("Shablon satr yo'q: teskari qo'shtirnoq va ${} bilan yozing.", 'Нет шаблонной строки: пиши с обратными кавычками и ${}.', 'There’s no template string: write it with backticks and ${}.'),
    oneLog: L3("Kartani bitta console.log bilan chiqaring.", 'Выведи карточку одним console.log.', 'Print the card with one console.log.'),
    text: L3("Matn namunadagidan farq qilyapti: bo'sh joy va belgilarni tekshiring.", 'Текст отличается от образца: проверь пробелы и знаки.', 'The text differs from the example: check the spaces and signs.'),
    byHand: L3("Boshqa qahramonda ishlamadi: qiymatlar qo'lda yozilgan.", 'С другим героем не сработало: значения написаны руками.', 'It didn’t work with another hero: the values were typed by hand.'),
    no: L3("Hali tayyor emas: ro'yxatga qarang.", 'Пока не готово: посмотри на чек-лист.', 'Not ready yet: check the checklist.')
  },
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Endi matnni plyuslarsiz yig'asiz!", 'Теперь ты собираешь текст без плюсов!', 'Now you build text without pluses!') },
      { k: 'a', text: L3("Shablon satr teskari qo'shtirnoq ichida yoziladi.", 'Шаблонная строка пишется в обратных кавычках.', 'A template string is written in backticks.') },
      { k: 'b', text: L3("Dollar va jingalak qavs ichiga quti, xossa yoki hisob qo'yiladi.", 'В доллар с фигурными скобками ставят коробку, свойство или расчёт.', 'A box, a property or a calculation goes inside the dollar and braces.') },
      { k: 'c', text: L3("Oddiy qo'shtirnoqda bu shunchaki matn.", 'В обычных кавычках это просто текст.', 'In ordinary quotes it’s just text.') },
      { k: null, text: L3("Keyingi darsda kompyuter tasodifiy son tanlaydi. Ko'rishguncha!", 'На следующем уроке компьютер будет выбирать случайные числа. До встречи!', 'Next lesson the computer will pick random numbers. See you!') }
    ],
    roles: {
      a: L3("`…`", '`…`', '`…`'),
      b: L3("${hero.coins}", '${hero.coins}', '${hero.coins}'),
      c: L3("\"${name}\"", '"${name}"', '"${name}"')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
};
