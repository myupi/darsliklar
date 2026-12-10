// =============================================================================
// ===== ПРАКТИКА 13 · «Sakrash tugmasi» · к теме 13 «Функции: создание и вызов» =====
// ЗАМЫСЕЛ (09.12.2026). Коди написал функцию прыжка, а сам не прыгает — функцию не вызвали. Ученик: вызов в рамке
// (console.log вместо вызова не засчитывается) → своя функция shield по уже готовым вызовам → почини вызов без скобок
// и имя с большой буквы → своя функция, вызванная хотя бы два раза. Функция работает, только когда её вызвали.
// =============================================================================
const META = {
  lessonId: 'javascript-07p-funkcii-1',
  module: 'javascript-m1-osnovy',
  lessonTitle: { uz: "13-amaliyot. Sakrash tugmasi", ru: 'Практика 13. Кнопка прыжка', en: 'Practice 13. The jump button' }
};
const lg = (s) => 'console.log("' + s + '");';
const P13 = {
  jump: L3("Sakrash!", 'Прыжок!', 'Jump!'),
  run: L3("Yugurish!", 'Бег!', 'Run!'),
  hello: L3("Salom!", 'Привет!', 'Hello!'),
  shield: L3("Qalqon!", 'Щит!', 'Shield!'),
  heal: L3("+1 jon", '+1 жизнь', '+1 life'),
  ole: L3("Ole!", 'Оле!', 'Olé!'),
  win: L3("Kodi yutdi!", 'Коди победил!', 'Kodi won!')
};
// Сколько раз функцию name вызвали (без строки объявления).
const p13Calls = (src, name) => (src.match(new RegExp('\\b' + name + '\\s*\\(\\s*\\)', 'g')) || []).length - (new RegExp('function\\s+' + name + '\\s*\\(').test(src) ? 1 : 0);
// Своя функция: имя первой объявленной функции и есть ли console.log в её теле.
const p13Fn = (code) => { const m = /function\s+([A-Za-z_$][\w$]*)\s*\(\s*\)\s*\{([^{}]*)\}/.exec(jpQuotes(code)); return m ? { name: m[1], log: /console\.log\s*\(/.test(m[2]) } : null; };

const PR = {
  file: 'script.js',
  mem: true,
  next: L3("Funksiya parametrlari", 'Параметры функции', 'Function parameters'),
  tabs: [
    { ico: 'rocket', c: '#FA4F28', name: L3("Sakrash", 'Прыжок', 'Jump') },
    { ico: 'shield', c: '#7C5CFA', name: L3("Qalqon", 'Щит', 'Shield') },
    { ico: 'game', c: '#0FA38E', name: L3("Pult", 'Пульт', 'Controller') },
    { ico: 'star', c: '#F59E0B', name: L3("Mening funksiyam", 'Моя функция', 'My function') }
  ],
  hook: { code: (pk) => ['function jump() {', '  ' + lg(pk(P13.jump)), '}'] },
  ownDefault: (pk) => ['function cheer() {', '  ' + lg(pk(P13.ole)), '  ' + lg(pk(P13.win)), '}', 'cheer();', 'cheer();'].join('\n'),
  tasks: [
    // З1 · вызов функции в рамке. console.log вместо вызова не засчитывается.
    (pk) => {
      const code = (v) => ['function jump() {', '  ' + lg(pk(P13.jump)), '}', v].join('\n');
      return jpTask(1, {
        kind: 'slot-call', code0: code(''), answer: code('jump();'), ph: L3("chaqiruv", 'вызов', 'call'),
        want: [pk(P13.jump)],
        goal: (R) => (jpSame(R, [pk(P13.jump)]) && p13Calls(R.src, 'jump') === 1 ? null : false),
        why: (R) => {
          const last = jpQuotes(R.code).split('\n').pop();
          if (/console\.log/.test(last)) return C.t1.log;
          if (/["'`]\s*jump/.test(last)) return C.t1.quoted;
          if (R.err) return null;
          if (/\bjump\s*;?\s*$/.test(last) && !/\(/.test(last)) return C.t1.noParens;
          if (R.out.length > 1) return C.t1.many;
          return C.t1.no;
        },
        sample: ['jump();'],
        drill: (() => {
          const dc = (v) => ['function hello() {', '  ' + lg(pk(P13.hello)), '}', v].join('\n');
          return { code0: dc(''), answer: dc('hello();'), want: [pk(P13.hello)],
            goal: (R) => (jpSame(R, [pk(P13.hello)]) && p13Calls(R.src, 'hello') === 1 ? null : C.t1.drillNo) };
        })()
      });
    },
    // З2 · своя функция shield: вызовы уже стоят ниже (неизменяемые строки), функции нет.
    (pk) => jpTask(2, {
      kind: 'make-function', code0: '', post: ['shield();', 'shield();'],
      answer: ['function shield() {', '  ' + lg(pk(P13.shield)), '}'].join('\n'),
      want: [pk(P13.shield), pk(P13.shield)],
      goal: (R) => (jpSame(R, [pk(P13.shield), pk(P13.shield)]) && /\bfunction\s+shield\s*\(/.test(R.src) ? null : false),
      why: (R) => {
        if (!/\bfunction\b/.test(R.src)) return R.out.length ? C.t2.noFn : C.t2.noFn;
        if (/\bfunction\s+shield\s*\([^)]*\)\s*;/.test(R.src)) return C.t2.semi;
        if (R.err && /shield is not defined/.test(R.err.text)) return C.t2.name;
        if (R.err) return null;
        if (!/console\.log/.test(R.src)) return C.t2.noLog;
        if (R.out.length > 2) return C.t2.extra;
        return C.t2.no;
      },
      sample: ['function shield() {', '  ' + lg(pk(P13.shield)), '}'],
      drill: { code0: '', post: ['heal();'], answer: ['function heal() {', '  ' + lg(pk(P13.heal)), '}'].join('\n'), want: [pk(P13.heal)],
        goal: (R) => (jpSame(R, [pk(P13.heal)]) && /\bfunction\s+heal\s*\(/.test(R.src) ? null : C.t2.drillNo) }
    }),
    // З3 · почини пульт: run без скобок (тишина) и Jump() с большой буквы (красная строка).
    (pk) => jpTask(3, {
      kind: 'fix-call', show0: true,
      code0: ['function run() {', '  ' + lg(pk(P13.run)), '}', 'function jump() {', '  ' + lg(pk(P13.jump)), '}', 'run;', 'Jump();'].join('\n'),
      answer: ['function run() {', '  ' + lg(pk(P13.run)), '}', 'function jump() {', '  ' + lg(pk(P13.jump)), '}', 'run();', 'jump();'].join('\n'),
      want: [pk(P13.run), pk(P13.jump)],
      goal: (R) => (jpSame(R, [pk(P13.run), pk(P13.jump)]) && p13Calls(R.src, 'run') >= 1 && p13Calls(R.src, 'jump') >= 1 && (R.src.match(/console\.log/g) || []).length === 2 ? null : false),
      why: (R) => {
        if ((R.src.match(/console\.log/g) || []).length > 2) return C.t3.log;
        if (R.err) return null;
        if (/^\s*run\s*;?\s*$/m.test(R.src)) return C.t3.noParens;
        if (jpSwapped(R, [pk(P13.run), pk(P13.jump)])) return C.t3.order;
        return C.t3.no;
      },
      sample: ['run();', 'jump();'],
      drill: { show0: true, code0: ['function hello() {', '  ' + lg(pk(P13.hello)), '}', 'hello;'].join('\n'),
        answer: ['function hello() {', '  ' + lg(pk(P13.hello)), '}', 'hello();'].join('\n'), want: [pk(P13.hello)],
        goal: (R) => (jpSame(R, [pk(P13.hello)]) && p13Calls(R.src, 'hello') === 1 ? null : C.t3.drillNo) }
    }),
    // З4 · своя функция: function, внутри console.log, вызвана хотя бы два раза.
    (pk, store) => jpTask(4, {
      kind: 'own-function', big: true, code0: '', answer: ['function cheer() {', '  ' + lg(pk(P13.ole)), '  ' + lg(pk(P13.win)), '}', 'cheer();', 'cheer();'].join('\n'),
      list: [
        { t: L3("function va nom", 'function и имя', 'function and a name'), ok: (R) => !R.err && !!p13Fn(R.code) },
        { t: L3("ichida console.log", 'внутри console.log', 'a console.log inside'), ok: (R) => { const f = p13Fn(R.code); return !R.err && !!f && f.log; } },
        { t: L3("kamida ikki marta chaqirildi", 'вызвана хотя бы два раза', 'called at least twice'), ok: (R) => { const f = p13Fn(R.code); return !R.err && !!f && p13Calls(R.src, f.name) >= 2; } },
        { t: L3("konsolda xabarlar chiqdi", 'в консоли вышли сообщения', 'messages came out in the console'), ok: (R) => !R.err && R.out.length >= 2 }
      ],
      goal: (R) => {
        if (R.err) return false;
        const f = p13Fn(R.code);
        if (!f) return C.t4.noFn;
        if (!f.log) return C.t4.noLog;
        const n = p13Calls(R.src, f.name);
        if (n === 0) return new RegExp('^\\s*' + f.name + '\\s*;?\\s*$', 'm').test(R.src) ? C.t4.noParens : C.t4.noCall;
        if (n < 2) return C.t4.once;
        return null;
      },
      sample: ['function cheer() {', '  ' + lg('...'), '}', 'cheer();', 'cheer();'],
      onSolved: (st) => store.set('myCode', st.code.trim())
    })
  ]
};

const C = {
  s1: {
    eyebrow: L3("Sakrash", 'Прыжок', 'Jump'),
    say: L3("Salom! Men sakrash funksiyasini yozdim: endi har safar bitta qator bilan sakrayman. Qani, ishga tushiring: konsolda sakrash chiqarmikan?",
      'Привет! Я написал функцию прыжка: теперь прыгаю одной строкой. Запусти: появится ли прыжок в консоли?',
      'Hi! I wrote a jump function: now I can jump with one line. Run it: will the jump show up in the console?'),
    broke: L3("Konsol jim. Funksiya bor, lekin men sakramadim!", 'Консоль молчит. Функция есть, а я не прыгнул!', 'The console is silent. The function is there, but I didn’t jump!'),
    silent: L3("Konsol jim: funksiya chaqirilmadi", 'Консоль молчит: функцию не вызвали', 'The console is silent: the function wasn’t called'),
    done: L3("Tushundim. Funksiya, ya'ni nomi bor buyruqlar to'plami, yozilganda faqat eslab qolinadi, o'zi ishlamaydi. U chaqirilganda ishlaydi: nomi, oddiy qavslar va nuqta-vergul. Qavssiz nom faqat funksiyani ko'rsatadi, ishga tushirmaydi. To'rtta topshiriqda funksiyalarni chaqirishni mashq qilamiz.",
      'Понял. Функция, то есть набор команд с именем, при записи только запоминается, сама не работает. Она работает, когда её вызывают: имя, круглые скобки и точка с запятой. Имя без скобок только показывает функцию, но не запускает. В четырёх заданиях потренируемся вызывать функции.',
      'Got it. A function, that is a named set of commands, is only remembered when you write it; it doesn’t run by itself. It runs when you call it: the name, round brackets and a semicolon. A name without brackets only points to the function, it doesn’t run it. In four tasks we’ll practise calling functions.'),
    ask: L3("«Ishga tushirish»ni bosing", 'Нажми «Запустить»', 'Tap “Run”'),
    askDone: L3("Funksiyalarni chaqirishni o'rganamiz", 'Научимся вызывать функции', 'Let’s learn to call functions')
  },
  t1: {
    eyebrow: L3("Sakrash", 'Прыжок', 'Jump'),
    say: L3("Boshlaymiz! Funksiya tayyor, endi uni chaqirish qoldi. Pastki ramkaga chaqiruvni yozing, shunda men sakrayman. console.log emas, aynan funksiya ishlasin.",
      'Начнём! Функция готова, осталось её вызвать. Впиши вызов в нижнюю рамку, и я прыгну. Не console.log, а именно функция.',
      'Let’s start! The function is ready, now it just needs a call. Type the call in the bottom box and I’ll jump. Not console.log: the function itself should do it.'),
    ask: L3("Ramkaga jump funksiyasining chaqiruvini yozing", 'Впиши в рамку вызов функции jump', 'Type a call to the jump function in the box'),
    ok: L3("Zo'r! Funksiya chaqirildi, men sakradim!", 'Отлично! Функцию вызвали — я прыгнул!', 'Great! The function was called, and I jumped!'),
    hints: [
      L3("Funksiya nomi nima? Uni chaqirish uchun nomdan keyin nima kerak?", 'Как зовут функцию? Что нужно после имени, чтобы её вызвать?', 'What’s the function’s name? What goes after the name to call it?'),
      L3("Nom, oddiy qavslar va nuqta-vergul: jump, ochuvchi va yopuvchi qavs.", 'Имя, круглые скобки и точка с запятой: jump, открывающая и закрывающая скобка.', 'The name, round brackets and a semicolon: jump, an opening and a closing bracket.'),
      L3("Namunada chaqiruv qatori ko'rinib turibdi.", 'В образце видна строка вызова.', 'The example shows the call line.')
    ],
    log: L3("Bu console.log: matnni o'zi chiqaradi, funksiya esa ishlamay qoladi. Funksiyani nomi bilan chaqiring.", 'Это console.log: он выводит текст сам, а функция так и не работает. Вызови функцию по имени.', 'That’s console.log: it prints the text itself, and the function never runs. Call the function by its name.'),
    quoted: L3("Qo'shtirnoq ichidagi nom oddiy matn, chaqiruv emas. Qo'shtirnoqsiz yozing.", 'Имя в кавычках — просто текст, а не вызов. Напиши без кавычек.', 'A name in quotes is just text, not a call. Write it without quotes.'),
    noParens: L3("Nom bor, lekin qavslar yo'q: bu funksiyani ko'rsatadi, ishga tushirmaydi. Nomdan keyin oddiy qavslar qo'ying.", 'Имя есть, а скобок нет: так функцию только показывают, но не запускают. Поставь после имени круглые скобки.', 'The name is there but no brackets: that only points to the function, it doesn’t run it. Put round brackets after the name.'),
    many: L3("Bitta sakrash kerak: funksiyani bir marta chaqiring.", 'Нужен один прыжок: вызови функцию один раз.', 'One jump is needed: call the function once.'),
    no: L3("Hali sakrash chiqmadi: funksiyani chaqiring.", 'Прыжка пока нет: вызови функцию.', 'No jump yet: call the function.'),
    drill: L3("hello funksiyasini chaqiring", 'вызови функцию hello', 'call the hello function'),
    drillNo: L3("Hali emas: hello, qavslar va nuqta-vergul.", 'Пока нет: hello, скобки и точка с запятой.', 'Not yet: hello, brackets and a semicolon.')
  },
  t2: {
    eyebrow: L3("Qalqon", 'Щит', 'Shield'),
    say: L3("Sakrash tayyor! Pastda shield ikki marta chaqirilgan, lekin bunday funksiya hali yo'q. Uni o'zingiz yozing: ichida «Qalqon!» chiqsin.",
      'Прыжок готов! Внизу shield вызвана два раза, но такой функции пока нет. Напиши её сам: внутри пусть выводится «Щит!».',
      'The jump’s done! Down below, shield is called twice, but that function doesn’t exist yet. Write it yourself: it should print “Shield!”.'),
    ask: L3("shield funksiyasini yozing", 'Напиши функцию shield', 'Write the shield function'),
    ok: L3("Ajoyib! Bitta funksiya, ikki chaqiruv, ikki qalqon!", 'Класс! Одна функция, два вызова — два щита!', 'Awesome! One function, two calls, two shields!'),
    hints: [
      L3("Funksiya qaysi so'z bilan boshlanadi? Nomi pastdagi chaqiruvdagidek bo'lsin.", 'С какого слова начинается функция? Имя — как в вызове внизу.', 'Which word starts a function? The name must match the call below.'),
      L3("function, bo'sh joy, shield, oddiy qavslar, jingalak qavs; ichida console.log; yopuvchi jingalak qavs.", 'function, пробел, shield, круглые скобки, фигурная скобка; внутри console.log; закрывающая фигурная.', 'function, a space, shield, round brackets, a curly brace; console.log inside; a closing curly brace.'),
      L3("Namunada funksiya to'liq yozilgan.", 'В образце функция написана целиком.', 'The example shows the whole function.')
    ],
    noFn: L3("Hali funksiya yo'q. function so'zi bilan shield funksiyasini yarating.", 'Функции пока нет. Создай функцию shield словом function.', 'There’s no function yet. Create the shield function with the word function.'),
    semi: L3("function qatorida qavsdan keyin nuqta-vergul turibdi: u funksiyani uzib qo'yadi. Qavsdan keyin darhol jingalak qavs keladi.", 'В строке function после скобок стоит точка с запятой — она отрезает функцию. После скобок сразу идёт фигурная.', 'There’s a semicolon after the brackets on the function line: it cuts the function off. A curly brace comes right after the brackets.'),
    name: L3("Pastdagi chaqiruv shield funksiyasini topolmadi. Funksiya nomi chaqiruvdagidek, harfma-harf bir xil bo'lsin.", 'Вызов внизу не нашёл функцию shield. Имя функции должно совпадать с вызовом буква в букву.', 'The call below couldn’t find the shield function. The function’s name must match the call letter for letter.'),
    noLog: L3("Funksiya bor, lekin ichi bo'sh. Ichiga console.log bilan «Qalqon!» yozing.", 'Функция есть, но пустая. Напиши внутри console.log с «Щит!».', 'The function is there but empty. Put a console.log with “Shield!” inside.'),
    extra: L3("Konsolda ortiqcha qator bor. Funksiyani o'zingiz chaqirmang: chaqiruvlar pastda tayyor.", 'В консоли лишняя строка. Не вызывай функцию сам: вызовы уже есть внизу.', 'There’s an extra line in the console. Don’t call the function yourself: the calls are already below.'),
    no: L3("Hali emas: konsolda ikkita «Qalqon!» chiqsin.", 'Пока нет: в консоли должно быть два «Щит!».', 'Not yet: the console should show “Shield!” twice.'),
    drill: L3("heal funksiyasini yozing, u «+1 jon» chiqarsin", 'напиши функцию heal, пусть выводит «+1 жизнь»', 'write a heal function that prints “+1 life”'),
    drillNo: L3("Hali emas: function heal, qavslar, ichida console.log.", 'Пока нет: function heal, скобки, внутри console.log.', 'Not yet: function heal, brackets, a console.log inside.')
  },
  t3: {
    eyebrow: L3("Pult", 'Пульт', 'Controller'),
    say: L3("Ikkita funksiya tayyor! Pultim esa ishlamayapti: yugurish jim, sakrashda qizil yozuv. Oxirgi ikki qatorni tuzating: avval yugurish, keyin sakrash chiqsin.",
      'Две функции готовы! А мой пульт не работает: бег молчит, на прыжке красная строка. Почини две последние строки: сначала бег, потом прыжок.',
      'Two functions done! But my controller doesn’t work: running is silent, and jumping gives a red line. Fix the last two lines: running first, then jumping.'),
    ask: L3("Ikkala chaqiruvni tuzating", 'Почини оба вызова', 'Fix both calls'),
    ok: L3("Mana bu ish! Yugurdim, keyin sakradim!", 'Вот это да! Побежал, потом прыгнул!', 'That’s it! I ran, then I jumped!'),
    hints: [
      L3("run qatorida nima yetishmayapti? Jump qatorida qaysi harf boshqacha?", 'Чего не хватает в строке run? Какая буква в Jump не такая?', 'What’s missing on the run line? Which letter in Jump is different?'),
      L3("run dan keyin oddiy qavslar qo'ying. Jump ni kichik j bilan yozing: funksiya nomi aynan shunday.", 'После run поставь круглые скобки. Jump напиши с маленькой j: функция называется именно так.', 'Put round brackets after run. Write Jump with a small j: that’s exactly the function’s name.'),
      L3("Namunada ikkala chaqiruv ko'rinib turibdi.", 'В образце видны оба вызова.', 'The example shows both calls.')
    ],
    noParens: L3("run qatorida qavslar yo'q: funksiya chaqirilmadi, shuning uchun konsol jim.", 'В строке run нет скобок: функцию не вызвали, поэтому консоль молчит.', 'There are no brackets on the run line: the function wasn’t called, so the console is silent.'),
    order: L3("Ikkalasi chiqdi, lekin tartib boshqa: avval yugurish, keyin sakrash.", 'Оба вышли, но не в том порядке: сначала бег, потом прыжок.', 'Both came out, but in the wrong order: running first, then jumping.'),
    log: L3("Funksiyalar o'zi gapirsin: ortiqcha console.log yozmang, chaqiruvlarni tuzating.", 'Пусть говорят сами функции: не добавляй лишних console.log, почини вызовы.', 'Let the functions do the talking: don’t add extra console.log lines, fix the calls.'),
    no: L3("Hali emas: konsolda «Yugurish!» va «Sakrash!» chiqsin.", 'Пока нет: в консоли должны быть «Бег!» и «Прыжок!».', 'Not yet: the console should show “Run!” and “Jump!”.'),
    drill: L3("bu yerda ham chaqiruv jim, tuzating", 'и здесь вызов молчит — почини', 'this call is silent too, fix it'),
    drillNo: L3("Hali emas: nomdan keyin qavslar kerak.", 'Пока нет: после имени нужны скобки.', 'Not yet: the name needs brackets after it.')
  },
  t4: {
    eyebrow: L3("Mening funksiyam", 'Моя функция', 'My function'),
    say: L3("Pult ishlayapti! Endi o'z funksiyangizni yozing: nom bering, ichida console.log bo'lsin va uni kamida ikki marta chaqiring. Bir marta yozib, ko'p marta ishlatamiz!",
      'Пульт работает! Теперь твоя функция: дай ей имя, внутри console.log, и вызови её хотя бы два раза. Пишем один раз — используем много раз!',
      'The controller works! Now your own function: give it a name, put a console.log inside, and call it at least twice. Write once, use many times!'),
    ask: L3("O'z funksiyangizni yozing va ikki marta chaqiring", 'Напиши свою функцию и вызови её два раза', 'Write your own function and call it twice'),
    ok: L3("Ura! Funksiyangiz ishlaydi, xohlagancha chaqiring!", 'Ура! Твоя функция работает — вызывай сколько хочешь!', 'Hooray! Your function works, call it as often as you like!'),
    hints: [
      L3("Funksiya nima qilsin? Salomlashsinmi, qichqirsinmi? Avval nom o'ylang.", 'Что будет делать функция? Здороваться, кричать «Ура»? Сначала придумай имя.', 'What will the function do? Say hello, cheer? Think of a name first.'),
      L3("function, nom, qavslar, jingalak qavs ichida console.log. Keyin pastda nom va qavslar ikki marta.", 'function, имя, скобки, в фигурных console.log. Потом внизу имя со скобками два раза.', 'function, a name, brackets, console.log inside curly braces. Then the name with brackets twice below.'),
      L3("Namunani o'z nomingiz va xabaringiz bilan yozing.", 'Напиши образец со своим именем и сообщением.', 'Write the example with your own name and message.')
    ],
    noFn: L3("Hali funksiya yo'q: function so'zi va nom bilan boshlang.", 'Функции пока нет: начни со слова function и имени.', 'There’s no function yet: start with the word function and a name.'),
    noLog: L3("Funksiya ichida console.log bo'lsin, aks holda u jim ishlaydi.", 'Внутри функции нужен console.log, иначе она работает молча.', 'Put a console.log inside the function, or it works silently.'),
    noParens: L3("Funksiya nomi yozilgan, lekin qavssiz: u chaqirilmadi. Nomdan keyin qavs qo'ying.", 'Имя функции написано, но без скобок: её не вызвали. Поставь скобки после имени.', 'The function’s name is written, but without brackets: it wasn’t called. Put brackets after the name.'),
    noCall: L3("Funksiya bor, lekin hech kim uni chaqirmadi. Pastda nomi va qavslarni yozing.", 'Функция есть, но её никто не вызвал. Напиши внизу имя и скобки.', 'The function is there, but nobody called it. Write its name and brackets below.'),
    once: L3("Bir marta chaqirildi. Funksiyaning kuchi takrorda: yana bir marta chaqiring.", 'Вызвана один раз. Сила функции — в повторе: вызови её ещё раз.', 'It was called once. A function’s power is in repeating: call it once more.'),
    no: L3("Funksiya hali tayyor emas: ro'yxatga qarang.", 'Функция пока не готова: посмотри на список.', 'The function isn’t ready yet: check the list.')
  },
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Endi men bitta qator bilan sakrayman!", 'Теперь я прыгаю одной строкой!', 'Now I jump with one line!') },
      { k: 'a', text: L3("function so'zi funksiyani yaratadi va eslab qoladi.", 'Слово function создаёт функцию и запоминает её.', 'The word function creates a function and remembers it.') },
      { k: 'b', text: L3("Funksiya faqat chaqirilganda ishlaydi: nom va oddiy qavslar.", 'Функция работает, только когда её вызывают: имя и круглые скобки.', 'A function only runs when it’s called: the name and round brackets.') },
      { k: 'c', text: L3("Bir marta yozasiz, xohlagancha chaqirasiz.", 'Пишешь один раз, вызываешь сколько хочешь.', 'You write it once and call it as often as you like.') },
      { k: null, text: L3("Keyingi darsda funksiyaga qiymat beramiz: parametrlar bilan tanishamiz. Ko'rishguncha!", 'На следующем уроке будем давать функции значения: познакомимся с параметрами. До встречи!', 'Next lesson we’ll give functions values: we’ll meet parameters. See you!') }
    ],
    roles: {
      a: L3("function — yaratadi", 'function — создаёт', 'function — creates'),
      b: L3("nom() — chaqiradi", 'имя() — вызывает', 'name() — calls'),
      c: L3("ko'p marta ishlatiladi", 'используется много раз', 'used many times')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
};
