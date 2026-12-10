// =============================================================================
// ===== ПРАКТИКА 14 · «Sovg'alar» · к теме 14 «Параметры функции» =====
// ЗАМЫСЕЛ (09.12.2026). Коди раздаёт подарки по имени, а функция здоровается с undefined: при вызове не дали
// значение. Ученик: значение в скобках вызова (рамка) → имя параметра в заголовке функции (рамка; внутри уже
// используется amount) → почини порядок двух значений при вызове (функцию не трогать) → своя функция с двумя
// параметрами, вызванная дважды с разными значениями.
// =============================================================================
const META = {
  lessonId: 'javascript-08p1-funkcii-2',
  module: 'javascript-m1-osnovy',
  lessonTitle: { uz: "14-amaliyot. Sovg'alar", ru: 'Практика 14. Подарки', en: 'Practice 14. Gifts' }
};
const P14 = {
  hi: L3("Salom, ", 'Привет, ', 'Hello, '),
  coin: L3(" tanga", ' монет', ' coins'),
  got: L3(" oldi: ", ' получает: ', ' gets: '),
  lives: L3(" jon", ' жизни', ' lives'),
  pts: L3(" ochko", ' очков', ' points')
};
// Сколько раз вызвана функция name (без строки объявления) и с каким текстом в скобках.
const p14Calls = (src, name) => { const out = []; const re = new RegExp('\\b' + name + '\\s*\\(([^()]*)\\)', 'g'); let m; while ((m = re.exec(src))) out.push(m[1]); return out; };
// Своя функция: имя и параметры (две и больше), используются ли они внутри.
const p14Fn = (code) => {
  const m = /function\s+([A-Za-z_$][\w$]*)\s*\(([^)]*)\)\s*\{([^{}]*)\}/.exec(jpQuotes(code));
  if (!m) return null;
  const ps = m[2].split(',').map((s) => s.trim()).filter(Boolean);
  const body = jpBare(m[3]);
  return { name: m[1], ps, used: ps.filter((p) => new RegExp('\\b' + p + '\\b').test(body)).length, log: /console\.log\s*\(/.test(m[3]) };
};

const PR = {
  file: 'script.js',
  mem: true,
  next: L3("return: funksiya javob qaytaradi", 'return: функция отдаёт ответ', 'return: a function gives back an answer'),
  tabs: [
    { ico: 'mail', c: '#7C5CFA', name: L3("Salom", 'Привет', 'Hello') },
    { ico: 'coin', c: '#F59E0B', name: L3("Bonus", 'Бонус', 'Bonus') },
    { ico: 'cup', c: '#0FA38E', name: L3("Sovg'a", 'Подарок', 'Gift') },
    { ico: 'star', c: '#FA4F28', name: L3("Mening funksiyam", 'Моя функция', 'My function') }
  ],
  hook: { code: (pk) => ['function greet(name) {', '  console.log("' + pk(P14.hi) + '" + name + "!");', '}', 'greet();'] },
  ownDefault: (pk) => ['function score(name, points) {', '  console.log(name + ": " + points + "' + pk(P14.pts) + '");', '}', 'score("Kodi", 120);', 'score("Lola", 90);'].join('\n'),
  tasks: [
    // З1 · значение при вызове: greet(¤) → «Salom, Lola!».
    (pk) => {
      const code = (v) => ['function greet(name) {', '  console.log("' + pk(P14.hi) + '" + name + "!");', '}', 'greet(' + v + ');'].join('\n');
      const want = pk(P14.hi) + 'Lola!';
      return jpTask(1, {
        kind: 'slot-arg', code0: code(''), answer: code('"Lola"'), ph: L3("qiymat", 'значение', 'value'),
        want: [want],
        goal: (R) => (jpSame(R, [want]) && p14Calls(R.src, 'greet').length === 2 ? null : false),
        why: (R) => {
          const a = (p14Calls(R.src, 'greet')[1] || '').trim();
          if (/console\.log/.test(R.code.split('\n').pop())) return C.t1.log;
          if (/^Lola$/i.test(a)) return C.t1.noQuote;
          if (R.err) return null;
          if (/undefined/.test(R.out.join(' '))) return C.t1.empty;
          return C.t1.no;
        },
        sample: ['greet("Lola");'],
        drill: (() => {
          const dc = (v) => ['function bonus(amount) {', '  console.log("+" + amount + "' + pk(P14.coin) + '");', '}', 'bonus(' + v + ');'].join('\n');
          const w = '+50' + pk(P14.coin);
          return { code0: dc(''), answer: dc('50'), want: [w], goal: (R) => (jpSame(R, [w]) ? null : C.t1.drillNo) };
        })()
      });
    },
    // З2 · имя параметра в заголовке: внутри функции уже стоит amount, вызовы bonus(20) и bonus(50).
    (pk) => {
      const code = (v) => ['function bonus(' + v + ') {', '  console.log("+" + amount + "' + pk(P14.coin) + '");', '}', 'bonus(20);', 'bonus(50);'].join('\n');
      const want = ['+20' + pk(P14.coin), '+50' + pk(P14.coin)];
      return jpTask(2, {
        kind: 'slot-param', code0: code(''), answer: code('amount'), ph: L3("parametr", 'параметр', 'parameter'),
        want,
        goal: (R) => (jpSame(R, want) && /function\s+bonus\s*\(\s*amount\s*\)/.test(R.src) ? null : false),
        why: (R) => {
          const p = (/function\s+bonus\s*\(([^)]*)\)/.exec(R.src) || [])[1] || '';
          if (/^\s*\d/.test(p)) return C.t2.num;
          if (/["'`]/.test(jpQuotes(R.code.split('\n')[0]).replace(/console[\s\S]*/, ''))) return C.t2.quoted;
          if (R.err && /amount is not defined/.test(R.err.text)) return C.t2.name;
          if (R.err) return null;
          return C.t2.no;
        },
        sample: ['function bonus(amount) {'],
        drill: (() => {
          const dc = (v) => ['function hello(' + v + ') {', '  console.log("' + pk(P14.hi) + '" + name + "!");', '}', 'hello("Ali");'].join('\n');
          const w = pk(P14.hi) + 'Ali!';
          return { code0: dc(''), answer: dc('name'), want: [w], goal: (R) => (jpSame(R, [w]) ? null : C.t2.drillNo) };
        })()
      });
    },
    // З3 · почини порядок значений: prize(30, "Lola") → «30 oldi: Lola tanga». Функцию не трогать.
    (pk) => {
      const fn = ['function prize(name, coins) {', '  console.log(name + "' + pk(P14.got) + '" + coins + "' + pk(P14.coin) + '");', '}'];
      const want = ['Lola' + pk(P14.got) + '30' + pk(P14.coin), 'Sardor' + pk(P14.got) + '50' + pk(P14.coin)];
      return jpTask(3, {
        kind: 'fix-order-args', show0: true,
        code0: fn.concat(['prize(30, "Lola");', 'prize("Sardor", 50);']).join('\n'),
        answer: fn.concat(['prize("Lola", 30);', 'prize("Sardor", 50);']).join('\n'),
        want,
        goal: (R) => (jpSame(R, want) && /function\s+prize\s*\(\s*name\s*,\s*coins\s*\)/.test(R.src) && (R.src.match(/console\.log/g) || []).length === 1 ? null : false),
        why: (R) => {
          if (!/function\s+prize\s*\(\s*name\s*,\s*coins\s*\)/.test(R.src)) return C.t3.fn;
          if ((R.src.match(/console\.log/g) || []).length > 1) return C.t3.log;
          if (R.err) return null;
          if (String(R.out[0] || '').indexOf('30' + pk(P14.got)) === 0) return C.t3.still;
          return C.t3.no;
        },
        sample: ['prize("Lola", 30);'],
        drill: (() => {
          const f = ['function hp(name, lives) {', '  console.log(name + ": " + lives + "' + pk(P14.lives) + '");', '}'];
          const w = 'Kodi: 3' + pk(P14.lives);
          return { show0: true, code0: f.concat(['hp(3, "Kodi");']).join('\n'), answer: f.concat(['hp("Kodi", 3);']).join('\n'), want: [w],
            goal: (R) => (jpSame(R, [w]) && /function\s+hp\s*\(\s*name\s*,\s*lives\s*\)/.test(R.src) ? null : C.t3.drillNo) };
        })()
      });
    },
    // З4 · своя функция с двумя параметрами, оба используются внутри, вызвана дважды с разными значениями.
    (pk, store) => jpTask(4, {
      kind: 'own-params', big: true, code0: '', answer: PR_OWN(pk),
      list: [
        { t: L3("funksiya va ikkita parametr", 'функция и два параметра', 'a function with two parameters'), ok: (R) => { const f = p14Fn(R.code); return !R.err && !!f && f.ps.length >= 2; } },
        { t: L3("ikkala parametr ichkarida ishlatildi", 'оба параметра использованы внутри', 'both parameters used inside'), ok: (R) => { const f = p14Fn(R.code); return !R.err && !!f && f.ps.length >= 2 && f.used >= 2 && f.log; } },
        { t: L3("ikki marta chaqirildi", 'вызвана два раза', 'called twice'), ok: (R) => { const f = p14Fn(R.code); return !R.err && !!f && p14Calls(R.src, f.name).length - 1 >= 2; } },
        { t: L3("har xil javoblar, undefined yo'q", 'разные ответы, без undefined', 'different answers, no undefined'), ok: (R) => !R.err && R.out.length >= 2 && new Set(R.out).size >= 2 && !/undefined/.test(R.out.join(' ')) }
      ],
      goal: (R) => {
        if (R.err) return false;
        const f = p14Fn(R.code);
        if (!f) return C.t4.noFn;
        if (f.ps.length < 2) return C.t4.one;
        if (!f.log) return C.t4.noLog;
        if (f.used < 2) return C.t4.unused;
        const calls = p14Calls(R.src, f.name).slice(1);
        if (calls.length < 2) return calls.length ? C.t4.once : C.t4.noCall;
        if (/undefined/.test(R.out.join(' '))) return C.t4.undef;
        if (new Set(R.out).size < 2) return C.t4.same;
        return null;
      },
      sample: ['function score(name, points) {', '  console.log(name + ": " + points);', '}', 'score("Kodi", 120);', 'score("Lola", 90);'],
      onSolved: (st) => store.set('myCode', st.code.trim())
    })
  ]
};
function PR_OWN(pk) { return PR.ownDefault(pk); }

const C = {
  s1: {
    eyebrow: L3("Salom", 'Привет', 'Hello'),
    say: L3("Salom! Bugun do'stlarimga sovg'a ulashaman. Har biriga ismi bilan salom beradigan funksiya yozdim. Qani, ishga tushiring: kimga salom berarkin?",
      'Привет! Сегодня раздаю друзьям подарки. Я написал функцию, которая здоровается с каждым по имени. Запусти: с кем она поздоровается?',
      'Hi! Today I’m handing out gifts to my friends. I wrote a function that greets each one by name. Run it: who will it greet?'),
    broke: L3("Salom, undefined?! Bunday do'stim yo'q-ku!", 'Привет, undefined?! У меня нет такого друга!', 'Hello, undefined?! I don’t have a friend by that name!'),
    done: L3("Sababini topdim. name bu parametr, ya'ni funksiyaning ichidagi bo'sh quti. Unga qiymat chaqiruv paytida, qavs ichida beriladi. Men qavsni bo'sh qoldirdim, shuning uchun quti bo'sh qoldi: undefined. To'rtta topshiriqda funksiyalarga qiymat beramiz.",
      'Нашёл причину. name — это параметр, то есть пустая коробка внутри функции. Значение в неё кладут при вызове, в скобках. Я оставил скобки пустыми, вот коробка и пустая: undefined. В четырёх заданиях будем давать функциям значения.',
      'Found it. name is a parameter, that is an empty box inside the function. It gets its value at the call, inside the brackets. I left the brackets empty, so the box stayed empty: undefined. In four tasks we’ll give functions values.'),
    ask: L3("«Ishga tushirish»ni bosing", 'Нажми «Запустить»', 'Tap “Run”'),
    askDone: L3("Funksiyalarga qiymat beramiz", 'Дадим функциям значения', 'Let’s give functions values')
  },
  t1: {
    eyebrow: L3("Salom", 'Привет', 'Hello'),
    say: L3("Boshlaymiz! Bu safar Lolaga salom aytamiz. Chaqiruv qavsiga uning ismini yozing: matn qo'shtirnoq ichida bo'ladi.",
      'Начнём! На этот раз поздороваемся с Лолой. Впиши её имя в скобки вызова: текст пишут в кавычках.',
      'Let’s start! This time we’ll greet Lola. Type her name in the call’s brackets: text goes in quotes.'),
    ask: L3("Ramkaga Lola ismini yozing", 'Впиши в рамку имя Lola', 'Type the name Lola in the box'),
    ok: L3("Zo'r! Qiymat name parametriga tushdi: «Salom, Lola!»", 'Отлично! Значение попало в параметр name: «Привет, Lola!»', 'Great! The value went into the name parameter: “Hello, Lola!”'),
    hints: [
      L3("Qavs ichiga nima yozilsa, o'sha name qutisiga tushadi. Bizga qaysi ism kerak?", 'Что напишешь в скобках, то и попадёт в коробку name. Какое имя нужно?', 'Whatever you put in the brackets goes into the name box. Which name do we need?'),
      L3("Lola so'zini qo'shtirnoq ichida yozing: bu matn.", 'Напиши Lola в кавычках: это текст.', 'Write Lola in quotes: it’s text.'),
      L3("Namunada chaqiruv ko'rinib turibdi.", 'В образце видно вызов.', 'The example shows the call.')
    ],
    noQuote: L3("Lola qo'shtirnoqsiz yozilgan: JavaScript uni quti nomi deb o'yladi. Ismni qo'shtirnoq ichiga oling.", 'Lola написана без кавычек: JavaScript решил, что это имя коробки. Возьми имя в кавычки.', 'Lola has no quotes: JavaScript thought it was a box name. Put the name in quotes.'),
    log: L3("Bu console.log: funksiya ishlamay qoldi. greet ni chaqiring, ismni qavsga bering.", 'Это console.log: функция так и не сработала. Вызови greet и дай имя в скобках.', 'That’s console.log: the function never ran. Call greet and give the name in the brackets.'),
    empty: L3("Hali undefined chiqyapti: qavs ichida qiymat yo'q.", 'Всё ещё undefined: в скобках нет значения.', 'Still undefined: there’s no value in the brackets.'),
    no: L3("Hali emas: konsolda «Salom, Lola!» chiqsin.", 'Пока нет: в консоли должно быть «Привет, Lola!».', 'Not yet: the console should say “Hello, Lola!”.'),
    drill: L3("bonus funksiyasiga 50 bering", 'дай функции bonus число 50', 'give the bonus function 50'),
    drillNo: L3("Hali emas: qavs ichiga 50 sonini yozing.", 'Пока нет: впиши в скобки число 50.', 'Not yet: type the number 50 in the brackets.')
  },
  t2: {
    eyebrow: L3("Bonus", 'Бонус', 'Bonus'),
    say: L3("Salom tayyor! Bonus funksiyasi ichida amount ishlatilgan, chaqiruvlarda 20 va 50 bor. Lekin funksiya qavsi bo'sh: parametr yo'q. Ramkaga parametr nomini yozing.",
      'Привет готов! Внутри функции bonus используется amount, в вызовах — 20 и 50. Но скобки функции пустые: параметра нет. Впиши в рамку имя параметра.',
      'Hello is done! Inside the bonus function, amount is used, and the calls pass 20 and 50. But the function’s brackets are empty: there’s no parameter. Type the parameter’s name in the box.'),
    ask: L3("Ramkaga parametr nomini yozing", 'Впиши в рамку имя параметра', 'Type the parameter name in the box'),
    ok: L3("Ajoyib! 20 ham, 50 ham amount qutisiga tushdi!", 'Класс! И 20, и 50 попали в коробку amount!', 'Awesome! Both 20 and 50 landed in the amount box!'),
    hints: [
      L3("Funksiya ichida qaysi nom ishlatilgan? Parametr ham aynan shunday ataladi.", 'Какое имя используется внутри функции? Так же называется и параметр.', 'Which name is used inside the function? The parameter has the same name.'),
      L3("Qavs ichiga amount so'zini yozing, qo'shtirnoqsiz.", 'Впиши в скобки слово amount, без кавычек.', 'Type the word amount in the brackets, without quotes.'),
      L3("Namunada funksiya qatori ko'rinib turibdi.", 'В образце видно строку функции.', 'The example shows the function line.')
    ],
    num: L3("Funksiya qavsiga son emas, qutining nomi yoziladi. Son esa chaqiruvda beriladi.", 'В скобки функции пишут имя коробки, а не число. Число дают при вызове.', 'A function’s brackets hold a box name, not a number. The number is given at the call.'),
    quoted: L3("Parametr nomi qo'shtirnoqsiz yoziladi: bu matn emas, quti nomi.", 'Имя параметра пишут без кавычек: это имя коробки, а не текст.', 'A parameter name has no quotes: it’s a box name, not text.'),
    name: L3("Ichkarida amount ishlatilgan, parametr esa boshqacha nomlangan. Nomlar harfma-harf bir xil bo'lsin.", 'Внутри используется amount, а параметр назван иначе. Имена должны совпадать буква в букву.', 'Inside, amount is used, but the parameter has a different name. The names must match letter for letter.'),
    no: L3("Hali emas: konsolda «+20» va «+50» chiqsin.", 'Пока нет: в консоли должны быть «+20» и «+50».', 'Not yet: the console should show “+20” and “+50”.'),
    drill: L3("hello funksiyasiga name parametrini qo'ying", 'дай функции hello параметр name', 'give the hello function a name parameter'),
    drillNo: L3("Hali emas: qavsga ichkaridagi nomni yozing.", 'Пока нет: впиши в скобки имя, которое используется внутри.', 'Not yet: type the name used inside into the brackets.')
  },
  t3: {
    eyebrow: L3("Sovg'a", 'Подарок', 'Gift'),
    say: L3("Ikkita sahifa tayyor! prize funksiyasida ikkita parametr: avval ism, keyin tangalar. Birinchi chaqiruvda qiymatlar adashib ketibdi. Funksiyaga tegmang, chaqiruvni tuzating.",
      'Две страницы готовы! У функции prize два параметра: сначала имя, потом монеты. В первом вызове значения перепутались. Функцию не трогай, почини вызов.',
      'Two pages done! The prize function has two parameters: the name first, then the coins. In the first call the values got mixed up. Don’t touch the function, fix the call.'),
    ask: L3("Birinchi chaqiruvni tuzating", 'Почини первый вызов', 'Fix the first call'),
    ok: L3("Mana bu ish! Lola o'z 30 tangasini oldi!", 'Вот это да! Лола получила свои 30 монет!', 'That’s it! Lola got her 30 coins!'),
    hints: [
      L3("Funksiya qatoriga qarang: birinchi parametr nima, ikkinchisi nima?", 'Посмотри на строку функции: какой параметр первый, какой второй?', 'Look at the function line: which parameter is first, which second?'),
      L3("Qiymatlar parametrlar tartibida beriladi: avval ism, vergul, keyin son.", 'Значения дают в порядке параметров: сначала имя, запятая, потом число.', 'Values go in the order of the parameters: the name first, a comma, then the number.'),
      L3("Namunada to'g'ri chaqiruv bor.", 'В образце правильный вызов.', 'The example shows the right call.')
    ],
    fn: L3("Funksiya qatori o'zgarib qoldi. Uni qaytaring: xato chaqiruvda.", 'Строка функции изменилась. Верни её: ошибка в вызове.', 'The function line changed. Put it back: the problem is in the call.'),
    log: L3("Ortiqcha console.log yozmang: funksiya o'zi gapirsin, chaqiruvni tuzating.", 'Не добавляй console.log: пусть говорит функция, почини вызов.', 'Don’t add a console.log: let the function talk, fix the call.'),
    still: L3("Hali ham son birinchi turibdi: ism birinchi parametrga, son ikkinchisiga tushishi kerak.", 'Число всё ещё первое: имя должно попасть в первый параметр, число — во второй.', 'The number is still first: the name must go to the first parameter, the number to the second.'),
    no: L3("Hali emas: «Lola oldi: 30 tanga» chiqsin.", 'Пока нет: должно выйти «Lola получает: 30 монет».', 'Not yet: “Lola gets: 30 coins” should come out.'),
    drill: L3("bu chaqiruvda ham qiymatlar adashgan", 'и в этом вызове значения перепутаны', 'the values are mixed up in this call too'),
    drillNo: L3("Hali emas: avval ism, keyin son.", 'Пока нет: сначала имя, потом число.', 'Not yet: the name first, then the number.')
  },
  t4: {
    eyebrow: L3("Mening funksiyam", 'Моя функция', 'My function'),
    say: L3("Sovg'alar ulashildi! Endi o'z funksiyangizni yozing: ikkita parametr bilan, ikkalasi ham ichkarida ishlatilsin. Keyin uni ikki marta har xil qiymatlar bilan chaqiring.",
      'Подарки розданы! Теперь твоя функция: с двумя параметрами, оба используются внутри. Потом вызови её два раза с разными значениями.',
      'The gifts are handed out! Now your own function: with two parameters, both used inside. Then call it twice with different values.'),
    ask: L3("Ikki parametrli funksiya yozing va ikki marta chaqiring", 'Напиши функцию с двумя параметрами и вызови два раза', 'Write a two-parameter function and call it twice'),
    ok: L3("Ura! Bitta funksiya, har xil qiymatlar, har xil javoblar!", 'Ура! Одна функция, разные значения — разные ответы!', 'Hooray! One function, different values, different answers!'),
    hints: [
      L3("Funksiya nima haqida? Masalan, o'yinchi ismi va ochkolari.", 'О чём функция? Например, имя игрока и его очки.', 'What’s the function about? For example, a player’s name and points.'),
      L3("function, nom, qavsda ikkita parametr vergul bilan, ichida console.log ikkalasi bilan. Pastda ikki chaqiruv.", 'function, имя, в скобках два параметра через запятую, внутри console.log с обоими. Внизу два вызова.', 'function, a name, two parameters in brackets separated by a comma, a console.log with both inside. Two calls below.'),
      L3("Namunani o'z nomlaringiz bilan yozing.", 'Напиши образец со своими именами.', 'Write the example with your own names.')
    ],
    noFn: L3("Hali funksiya yo'q: function, nom va qavslar bilan boshlang.", 'Функции пока нет: начни с function, имени и скобок.', 'There’s no function yet: start with function, a name and brackets.'),
    one: L3("Ikkita parametr kerak: qavs ichida vergul bilan ajratib yozing.", 'Нужны два параметра: напиши их в скобках через запятую.', 'Two parameters are needed: write them in the brackets separated by a comma.'),
    noLog: L3("Funksiya ichida console.log bo'lsin.", 'Внутри функции нужен console.log.', 'Put a console.log inside the function.'),
    unused: L3("Bitta parametr ichkarida ishlatilmadi. console.log ga ikkalasini ham qo'shing.", 'Один параметр не используется внутри. Добавь в console.log оба.', 'One parameter isn’t used inside. Put both into the console.log.'),
    noCall: L3("Funksiya chaqirilmadi: pastda nom va qavs ichida qiymatlarni yozing.", 'Функцию не вызвали: напиши внизу имя и значения в скобках.', 'The function wasn’t called: write its name with values in brackets below.'),
    once: L3("Bir marta chaqirildi. Yana bir marta, boshqa qiymatlar bilan chaqiring.", 'Вызвана один раз. Вызови ещё раз, с другими значениями.', 'It was called once. Call it again with different values.'),
    undef: L3("Konsolda undefined bor: qaysidir chaqiruvda qiymat yetmayapti. Har bir chaqiruvga ikkita qiymat bering.", 'В консоли undefined: в каком-то вызове не хватает значения. Дай каждому вызову два значения.', 'There’s an undefined in the console: a call is missing a value. Give each call two values.'),
    same: L3("Ikkala javob bir xil. Chaqiruvlarga har xil qiymatlar bering.", 'Оба ответа одинаковые. Дай вызовам разные значения.', 'Both answers are the same. Give the calls different values.'),
    no: L3("Funksiya hali tayyor emas: ro'yxatga qarang.", 'Функция пока не готова: посмотри на список.', 'The function isn’t ready yet: check the list.')
  },
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Sovg'alar egalariga yetdi!", 'Подарки нашли своих хозяев!', 'The gifts reached their owners!') },
      { k: 'a', text: L3("Parametr funksiya ichidagi quti: nomi qavsda yoziladi.", 'Параметр — коробка внутри функции: её имя пишут в скобках.', 'A parameter is a box inside the function: its name goes in the brackets.') },
      { k: 'b', text: L3("Qiymat chaqiruvda beriladi va parametrga tushadi.", 'Значение дают при вызове, и оно попадает в параметр.', 'The value is given at the call and goes into the parameter.') },
      { k: 'c', text: L3("Ikkita parametr bo'lsa, qiymatlar o'sha tartibda beriladi.", 'Если параметров два, значения дают в том же порядке.', 'With two parameters, the values are given in the same order.') },
      { k: null, text: L3("Keyingi darsda funksiya javob qaytaradi: return bilan tanishamiz. Ko'rishguncha!", 'На следующем уроке функция будет отдавать ответ: познакомимся с return. До встречи!', 'Next lesson a function will give back an answer: we’ll meet return. See you!') }
    ],
    roles: {
      a: L3("parametr — quti", 'параметр — коробка', 'parameter — a box'),
      b: L3("qiymat — chaqiruvda", 'значение — при вызове', 'value — at the call'),
      c: L3("tartib muhim", 'порядок важен', 'order matters')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
};
