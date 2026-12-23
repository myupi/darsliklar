// =============================================================================
// ===== ПРАКТИКА 18 · «Ism maydoni» · к теме 18 «Input и useState» =====
// ЗАМЫСЕЛ (21.12.2026). У поля «Ism» есть value={name}, а onChange нет: окно печатает «Robo» — поле стоит пустое, в
// консоли предупреждение React. Ученик: onChange (рамка) → e.target.value в setName (рамка; скрыто — другое имя) →
// почини: handleChange() со скобками и value="name" → своё поле «Laqab» с живым счётчиком букв (скрыто — другой ник).
// =============================================================================
const META = {
  lessonId: 'react-17p-input-i-usestate',
  module: 'react-m4',
  lessonTitle: { uz: "18-amaliyot. Ism maydoni", ru: 'Практика 18. Поле имени', en: 'Practice 18. The name field' }
};
const P18 = {
  hi: L3("Salom", 'Привет', 'Hello'),
  nick: L3("Laqab", 'Ник', 'Nickname'),
  letters: L3("harf", 'букв', 'letters')
};
const IU18 = rpImp('{ useState }', 'react');
const A18 = (decl, tags) => rpApp({ imports: [IU18], decl, body: tags }).join('\n');
const ST18 = ['const [name, setName] = useState("");', ''];
const HI18 = (pk) => '<p>' + pk(P18.hi) + ', {name}!</p>';
const hiOf = (R) => (R.texts('p')[0] || '');

const PR = {
  file: 'App.jsx',
  comps: true,
  next: L3("Boladan ota komponentga ma'lumot", 'Данные от ребёнка к родителю', 'From child to parent'),
  tabs: [
    { ico: 'doc', c: '#7C5CFA', name: L3("Hodisa", 'Событие', 'Event') },
    { ico: 'star', c: '#F59E0B', name: L3("Qiymat", 'Значение', 'Value') },
    { ico: 'key', c: '#0FA38E', name: L3("Tuzatish", 'Починка', 'Fix') },
    { ico: 'heart', c: '#FA4F28', name: L3("Laqab", 'Ник', 'Nickname') }
  ],
  hook: { code: (pk) => rpApp({ imports: [IU18], decl: ST18, body: ['<input value={name} />', HI18(pk)] }), acts: ['T:0:Robo'] },
  own: () => ({ pre: [IU18, '', 'function App() {'], post: ['}', '', RP_ED + 'App;'], acts: ['T:0:Bars'] }),
  ownDefault: (pk) => ['  const [nick, setNick] = useState("");', '', '  return (', '    <div>', '      <input value={nick} onChange={(e) => setNick(e.target.value)} />', '      <p>' + pk(P18.nick) + ': {nick}</p>', '      <p>{nick.length} ' + pk(P18.letters) + '</p>', '    </div>', '  );'].join('\n'),
  tasks: [
    // З1 · onChange.
    (pk) => {
      const code = (v) => A18(ST18, ['<input value={name} ' + v + '={(e) => setName(e.target.value)} />', HI18(pk)]);
      return rpTask(1, {
        kind: 'slot-onchange', code0: code(''), answer: code('onChange'), ph: L3("hodisa", 'событие', 'event'), acts: ['T:0:Robo'],
        goal: (R) => (R.clean && hiOf(R) === pk(P18.hi) + ', Robo!' ? null : false),
        probe: [['onchange', 'FB.eventName'], ['onClick', 'FB.valueNoChange'], ['onInput', null]],
        sample: ['<input value={name} onChange={(e) => setName(e.target.value)} />'],
        drill: (() => {
          const dc = (v) => A18(ST18, ['<input ' + v + ' onChange={(e) => setName(e.target.value)} />', HI18(pk)]);
          return { code0: dc(''), answer: dc('value={name}'), acts: ['T:0:Ali'], goal: (R) => (R.clean && hiOf(R) === pk(P18.hi) + ', Ali!' && /value="Ali"/.test(R.html) ? null : C.t1.drillNo) };
        })()
      });
    },
    // З2 · e.target.value в setName.
    (pk) => {
      const code = (v) => A18(ST18, ['<input value={name} onChange={(e) => setName(' + v + ')} />', HI18(pk)]);
      return rpTask(2, {
        kind: 'slot-target-value', code0: code(''), answer: code('e.target.value'), ph: L3("e ...", 'e ...', 'e ...'), acts: ['T:0:Ali'],
        goal: (R) => (R.clean && hiOf(R) === pk(P18.hi) + ', Ali!' && hiOf(R.act(['T:0:Zarina'])) === pk(P18.hi) + ', Zarina!' ? null : false),
        why: (R) => {
          if (!R.ok) return null;
          if (R.w('uncontrolled')) return C.t2.noTarget;
          if (/Ali/.test(hiOf(R)) && !/Zarina/.test(hiOf(R.act(['T:0:Zarina'])))) return C.t2.byHand;
          return null;
        },
        probe: [['e.target', 'FB.objChild'], ['e', 'FB.objChild'], ['e.value', 'noTarget'], ['"Ali"', 'byHand']],
        sample: ['<input value={name} onChange={(e) => setName(e.target.value)} />'],
        drill: (() => {
          const dc = (v) => A18(ST18, ['<input value={name} onChange={(e) => ' + v + '} />', HI18(pk)]);
          return { code0: dc(''), answer: dc('setName(e.target.value)'), acts: ['T:0:Lola'], goal: (R) => (R.clean && hiOf(R) === pk(P18.hi) + ', Lola!' ? null : C.t2.drillNo) };
        })()
      });
    },
    // З3 · почини: handleChange() и value="name".
    (pk) => {
      const b = (val, h) => A18(ST18.slice(0, 1).concat(['', 'function handleChange(e) {', '  setName(e.target.value);', '}', '']), ['<input value=' + val + ' onChange={' + h + '} />', HI18(pk)]);
      return rpTask(3, {
        kind: 'fix-input', show0: true, acts: ['T:0:Ali'], code0: b('"name"', 'handleChange()'), answer: b('{name}', 'handleChange'),
        goal: (R) => (R.clean && hiOf(R) === pk(P18.hi) + ', Ali!' && /value="Ali"/.test(R.html) ? null : false),
        why: (R) => (R.ok && /value="name"/.test(R.html) ? C.t3.str : null),
        probe: [[b('"name"', 'handleChange'), 'str'], [b('{name}', 'handleChange()'), 'FB.undefProp']],
        sample: ['<input value={name} onChange={handleChange} />'],
        drill: (() => {
          const d = (h) => A18(ST18, ['<input value={name} onChange={(e) => ' + h + '} />', HI18(pk)]);
          return { show0: true, acts: ['T:0:Ali'], code0: d('name = e.target.value'), answer: d('setName(e.target.value)'), goal: (R) => (R.clean && hiOf(R) === pk(P18.hi) + ', Ali!' ? null : C.t3.drillNo) };
        })()
      });
    },
    // З4 · своё поле «Laqab» со счётчиком букв.
    (pk, store) => {
      const own = PR.own(pk);
      const shows = (R, s) => R.ok && R.texts('p').some((x) => x.indexOf(s) >= 0);
      const count = (R, n) => R.ok && R.texts('p').some((x) => new RegExp('(^|\\D)' + n + '(\\D|$)').test(x));
      const O = (R) => R.act(['T:0:Abdurahmon']);
      return rpTask(4, {
        kind: 'own-input', big: true, pre: own.pre, post: own.post, code0: '', answer: PR.ownDefault(pk), acts: own.acts,
        list: [
          { t: L3("maydonga yoziladi", 'в поле можно писать', 'you can type in the field'), ok: (R) => R.ok && /value="Bars"/.test(R.html) },
          { t: L3("laqab darrov ko'rinadi", 'ник сразу виден', 'the nickname shows right away'), ok: (R) => shows(R, 'Bars') && shows(O(R), 'Abdurahmon') },
          { t: L3("harflar soni to'g'ri", 'число букв верное', 'the letter count is right'), ok: (R) => count(R, 4) && count(O(R), 10) },
          { t: L3("konsol toza", 'консоль чистая', 'the console is clean'), ok: (R) => R.clean }
        ],
        goal: (R) => {
          if (!R.ok) return false;
          if (!R.n('input')) return C.t4.noInput;
          if (!/value="Bars"/.test(R.html)) return R.w('without an `onChange`') ? FB.valueNoChange : C.t4.stuck;
          if (!shows(R, 'Bars')) return C.t4.show;
          if (!shows(O(R), 'Abdurahmon')) return C.t4.byHand;
          if (!count(R, 4) || !count(O(R), 10)) return C.t4.count;
          return R.clean ? null : false;
        },
        probe: [[PR.ownDefault(pk).replace(/\n.*\{nick\.length\}.*/, ''), 'count'], [PR.ownDefault(pk).replace(': {nick}', ''), 'show'], [PR.ownDefault(pk).replace(' onChange={(e) => setNick(e.target.value)}', ''), 'FB.valueNoChange']],
        sample: ['  const [nick, setNick] = useState("");', '', '  return (', '    <div>', '      <input value={nick} onChange={(e) => setNick(e.target.value)} />', '      <p>…: {nick}</p>', '      <p>{nick.length} …</p>', '    </div>', '  );'],
        onSolved: (st) => store.set('myCode', st.code.replace(/\s+$/, ''))
      });
    }
  ]
};

const C = {
  s1: {
    eyebrow: L3("Input", 'Input', 'Input'),
    say: L3("Salom! Ism maydonini yasadim: qiymati name holatidan. Ishga tushiring, oyna maydonga Robo deb yozadi!",
      'Привет! Я сделал поле имени: его значение — из состояния name. Запусти, окно напечатает в поле Robo!',
      'Hi! I made a name field: its value comes from the name state. Run it, the window will type Robo into the field!'),
    broke: L3("Yozildi, lekin maydon bo'sh, konsolda ogohlantirish!", 'Печатали, а поле пустое и в консоли предупреждение!', 'It was typed, but the field is empty and there’s a console warning!'),
    done: L3("Tushundim: maydon qiymati holatdan keladi, holat esa o'zgarmayapti. Har harfda onChange ishlashi va setName'ga e.target.value'ni berishi kerak, ya'ni maydondagi matnni. To'rtta topshiriq bor.",
      'Понял: значение поля берётся из состояния, а состояние не меняется. На каждую букву должен срабатывать onChange и передавать в setName e.target.value, то есть текст из поля. Впереди четыре задания.',
      'Got it: the field’s value comes from state, but the state doesn’t change. On every letter, onChange must run and pass e.target.value, the text in the field, to setName. Four tasks ahead.'),
    ask: L3("«Ishga tushirish»ni bosing", 'Нажми «Запустить»', 'Tap “Run”'),
    askDone: L3("Maydonni holatga ulaymiz", 'Связываем поле с состоянием', 'Let’s connect the field to state')
  },
  t1: {
    eyebrow: L3("Hodisa", 'Событие', 'Event'),
    say: L3("Ishga kirishdik! Maydonga strelka tayyor, lekin hodisa nomi yo'q. Har harf yozilganda ishlaydigan hodisani ramkaga yozing.",
      'За дело! Стрелка для поля готова, но нет имени события. Впиши в рамку событие, которое срабатывает на каждую букву.',
      'Let’s get to work! The arrow for the field is ready, but the event name is missing. Type the event that fires on every letter.'),
    ask: L3("Hodisa nomini yozing", 'Впиши имя события', 'Type the event name'),
    ok: L3("Zo'r! Robo yozildi va salom chiqdi!", 'Отлично! Robo напечатан, и вышло приветствие!', 'Great! Robo was typed and the greeting appeared!'),
    hints: [
      L3("Maydondagi matn o'zgarganda qaysi hodisa ishlaydi?", 'Какое событие срабатывает, когда текст в поле меняется?', 'Which event fires when the field’s text changes?'),
      L3("onChange: C katta harf.", 'onChange: C большая.', 'onChange: a capital C.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    drill: L3("maydonga qiymatni holatdan bering", 'дай полю значение из состояния', 'give the field its value from state'),
    drillNo: L3("Hali emas: value, teng, qavsda name.", 'Пока нет: value, равно, в скобках name.', 'Not yet: value, equals, name in braces.')
  },
  t2: {
    eyebrow: L3("Qiymat", 'Значение', 'Value'),
    say: L3("Hodisa ishladi! Endi setName'ga nima berilishini yozing: maydondagi matn. Oyna Ali deb yozadi, keyin men boshqa ismni ham sinayman.",
      'Событие работает! Теперь впиши, что передать в setName: текст из поля. Окно напечатает Ali, а потом я проверю другое имя.',
      'The event works! Now type what to pass to setName: the text in the field. The window types Ali, then I’ll try another name.'),
    ask: L3("setName'ga maydon matnini bering", 'Передай в setName текст поля', 'Pass the field text to setName'),
    ok: L3("Qoyil! Har harf darrov sahifada!", 'Здорово! Каждая буква сразу на странице!', 'Nice! Every letter shows on the page right away!'),
    hints: [
      L3("e hodisa, e.target maydonning o'zi. Matn esa uning qaysi xususiyatida?", 'e — событие, e.target — само поле. А в каком его свойстве текст?', 'e is the event, e.target is the field itself. Which of its properties holds the text?'),
      L3("e, nuqta, target, nuqta, value.", 'e, точка, target, точка, value.', 'e, dot, target, dot, value.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    noTarget: L3("Konsolda ogohlantirish: matn kelmadi. Matn maydonda, ya'ni e.target ichida turibdi.", 'В консоли предупреждение: текст не пришёл. Текст лежит в поле, то есть внутри e.target.', 'A console warning: no text arrived. The text lives in the field, that is, inside e.target.'),
    byHand: L3("Ali chiqdi, lekin boshqa ism yozilganda ham Ali qoldi: matn qo'lda yozilgan. Maydondan oling.", 'Ali вышел, но при другом имени остался Ali: текст вписан руками. Бери его из поля.', 'Ali showed, but with another name it stayed Ali: the text is typed by hand. Take it from the field.'),
    drill: L3("onChange ichidagi chaqiruvni yozing", 'напиши вызов внутри onChange', 'write the call inside onChange'),
    drillNo: L3("Hali emas: setName, qavsda e.target.value.", 'Пока нет: setName, в скобках e.target.value.', 'Not yet: setName with e.target.value in brackets.')
  },
  t3: {
    eyebrow: L3("Tuzatish", 'Починка', 'Fix'),
    say: L3("Maydon ishlayapti! Bu yerda esa handleChange funksiyasi alohida yozilgan, lekin sahifa oppoq. Ikki joyda adashibman. Tuzating.",
      'Поле работает! А здесь функция handleChange вынесена отдельно, но страница белая. Я ошибся в двух местах. Почини.',
      'The field works! Here handleChange is a separate function, but the page is white. I made two mistakes. Fix them.'),
    ask: L3("Maydonni tuzating", 'Почини поле', 'Fix the field'),
    ok: L3("Gap yo'q! Maydon va salom ishlayapti!", 'Огонь! Поле и приветствие работают!', 'Brilliant! The field and the greeting work!'),
    hints: [
      L3("onChange'ga funksiya qavs bilan berilgan. value esa qo'shtirnoqda.", 'В onChange функция передана со скобками. А value — в кавычках.', 'onChange gets the function with brackets. And value is in quotes.'),
      L3("onChange'ga handleChange qavssiz, value'ga jingalak qavsda name.", 'В onChange — handleChange без скобок, в value — name в фигурных скобках.', 'onChange gets handleChange without brackets; value gets name in curly braces.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    str: L3("Maydonda name so'zi turibdi: qo'shtirnoqdagi value oddiy matn. Holatni jingalak qavsda bering.", 'В поле стоит слово name: value в кавычках — просто текст. Передай состояние в фигурных скобках.', 'The field shows the word name: a quoted value is plain text. Pass the state in curly braces.'),
    drill: L3("bu yerda holat teng belgisi bilan o'zgartirilgan", 'здесь состояние меняют знаком равно', 'here the state is changed with an equals sign'),
    drillNo: L3("Hali emas: holatni setName o'zgartiradi.", 'Пока нет: состояние меняет setName.', 'Not yet: setName changes the state.')
  },
  t4: {
    eyebrow: L3("Laqab", 'Ник', 'Nickname'),
    say: L3("Uchala topshiriq tayyor! Endi laqab maydonini yasang: yozilgan laqab darrov sahifada chiqsin, ostida esa harflar soni. Oyna Bars deb yozadi, men yashirincha uzunroq laqabni ham sinayman.",
      'Три задания готовы! Теперь сделай поле ника: введённый ник сразу виден на странице, а под ним — число букв. Окно напечатает Bars, а я тайно проверю ник подлиннее.',
      'Three tasks done! Now build a nickname field: the typed nickname shows on the page right away, with the letter count below. The window types Bars, and I’ll secretly try a longer one.'),
    ask: L3("Laqab maydonini yasang", 'Сделай поле ника', 'Build the nickname field'),
    ok: L3("Ofarin! Maydoningiz jonli!", 'Браво! Твоё поле живое!', 'Bravo! Your field is alive!'),
    hints: [
      L3("Holat, maydon, laqab chiqadigan p va harflar soni chiqadigan p.", 'Состояние, поле, p с ником и p с числом букв.', 'A state, a field, a p with the nickname and a p with the letter count.'),
      L3("Maydonda value va onChange, soni uchun nick.length.", 'У поля value и onChange, для числа — nick.length.', 'The field has value and onChange; the count uses nick.length.'),
      L3("Namunani to'ldiring.", 'Дополни образец.', 'Fill in the example.')
    ],
    noInput: L3("Maydon yo'q: input tegi kerak.", 'Нет поля: нужен тег input.', 'There’s no field: you need an input tag.'),
    stuck: L3("Maydonga yozilmayapti: value va onChange'ni holatga ulang.", 'В поле не пишется: свяжи value и onChange с состоянием.', 'Typing doesn’t work: connect value and onChange to the state.'),
    show: L3("Laqab sahifada chiqmadi: p ichida holatni ko'rsating.", 'Ник не виден на странице: покажи состояние внутри p.', 'The nickname doesn’t show: display the state inside a p.'),
    byHand: L3("Boshqa laqab yozilganda sahifa o'zgarmadi: matn qo'lda yozilgan.", 'При другом нике страница не изменилась: текст вписан руками.', 'With another nickname the page didn’t change: the text is typed by hand.'),
    count: L3("Harflar soni chiqmadi yoki mos emas: holat nuqta length.", 'Числа букв нет или оно неверное: состояние точка length.', 'The letter count is missing or wrong: the state dot length.')
  },
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Maydoningiz ishlayapti!", 'Твоё поле работает!', 'Your field works!') },
      { k: 'a', text: L3("Maydon qiymati value bilan holatdan keladi.", 'Значение поля приходит из состояния через value.', 'The field’s value comes from state through value.') },
      { k: 'b', text: L3("onChange har harfda holatni yangilaydi.", 'onChange обновляет состояние на каждую букву.', 'onChange updates the state on every letter.') },
      { k: 'c', text: L3("Matn e.target.value ichida.", 'Текст лежит в e.target.value.', 'The text lives in e.target.value.') },
      { k: null, text: L3("Keyingi darsda ma'lumotni boladan ota komponentga yuboramiz. Ko'rishguncha!", 'На следующем уроке будем передавать данные от ребёнка к родителю. До встречи!', 'Next lesson we’ll send data from a child to its parent. See you!') }
    ],
    roles: {
      a: L3("value={nick}", 'value={nick}', 'value={nick}'),
      b: L3("onChange", 'onChange', 'onChange'),
      c: L3("e.target.value", 'e.target.value', 'e.target.value')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
};
