// =============================================================================
// ===== ПРАКТИКА 8 · «Ramkalar» · к теме 8 «Props и повторное использование» =====
// ЗАМЫСЕЛ (21.12.2026). Коди сделал рамку Panel и написал новость между <Panel> и </Panel> — в рамке только заголовок,
// новости нет. Ученик: короткая запись { name, power } в параметре (рамка; скрытый прогон) → {children} в рамке (рамка;
// скрытая новость) → почини Panel(children) и <Panel /> с новостью снаружи → своя рамка Box({ title, children }): App
// уже отдаёт ей два тега с детьми (скрытый прогон — другие слова).
// =============================================================================
const META = {
  lessonId: 'react-07p-props-povtornoe-ispolzovanie',
  module: 'react-m2',
  lessonTitle: { uz: "8-amaliyot. Ramkalar", ru: 'Практика 8. Рамки', en: 'Practice 8. Frames' }
};
const P8 = {
  news: L3("Yangiliklar", 'Новости', 'News'),
  n1: L3("Ertaga yangi daraja ochiladi!", 'Завтра откроется новый уровень!', 'A new level opens tomorrow!'),
  n2: L3("Robo turnirda g'olib bo'ldi!", 'Robo победил в турнире!', 'Robo won the tournament!'),
  power: L3("Kuch", 'Сила', 'Power'),
  tip: L3("Maslahat", 'Совет', 'Tip'),
  t1: L3("Har kuni o'ynang!", 'Играй каждый день!', 'Play every day!'),
  secret: L3("Sir", 'Секрет', 'Secret'),
  s1: L3("Kalit daraxt tagida.", 'Ключ под деревом.', 'The key is under the tree.')
};
const PN8 = (param, inner) => ['function Panel(' + param + ') {', '  return (', '    <div className="panel">', '      <h3>{title}</h3>'].concat(inner.map((x) => '      ' + x), ['    </div>', '  );', '}', '']);
const A8 = (before, tags) => rpApp({ before, body: tags }).join('\n');
// Текст рамки с классом cls (дети внутри неё).
const rp8In = (R, cls) => {
  if (!R.ok) return '';
  let t = '';
  const w = (n) => {
    if (!n) return;
    if (n.t === 'el' && (n.attrs || []).some((a) => /^class(Name)?$/.test(a.name) && String(a.value).split(/\s+/).indexOf(cls) >= 0)) t += rpTextOf(n) + ' ';
    (n.kids || []).forEach(w);
  };
  w(R.b.tree);
  return t;
};

const PR = {
  file: 'App.jsx',
  next: L3("React Icons va npm", 'React Icons и npm', 'React Icons and npm'),
  tabs: [
    { ico: 'doc', c: '#7C5CFA', name: L3("Qisqa yozuv", 'Короткая запись', 'Short form') },
    { ico: 'box', c: '#F59E0B', name: L3("children", 'children', 'children') },
    { ico: 'key', c: '#0FA38E', name: L3("Tuzatish", 'Починка', 'Fix') },
    { ico: 'heart', c: '#FA4F28', name: L3("O'z ramkam", 'Своя рамка', 'My frame') }
  ],
  hook: { code: (pk) => rpApp({ before: ['function Panel() {', '  return (', '    <div className="panel">', '      <h3>' + pk(P8.news) + '</h3>', '    </div>', '  );', '}', ''], body: ['<Panel>', '  <p>' + pk(P8.n1) + '</p>', '</Panel>'] }), okHook: true },
  own: (pk) => ({ pre: [], post: ['', 'function App() {', '  return (', '    <div>', '      <Box title="' + pk(P8.tip) + '">', '        <p>' + pk(P8.t1) + '</p>', '      </Box>', '      <Box title="' + pk(P8.secret) + '">', '        <p>' + pk(P8.s1) + '</p>', '      </Box>', '    </div>', '  );', '}', '', RP_ED + 'App;'] }),
  ownDefault: () => ['function Box({ title, children }) {', '  return (', '    <div className="box">', '      <h3>{title}</h3>', '      {children}', '    </div>', '  );', '}'].join('\n'),
  tasks: [
    // З1 · короткая запись props в параметре.
    (pk) => {
      const hc = (v) => ['function HeroCard(' + v + ') {', '  return (', '    <div className="card">', '      <h2>{name}</h2>', '      <p>' + pk(P8.power) + ': {power}</p>', '    </div>', '  );', '}', ''];
      const code = (v) => A8(hc(v), ['<HeroCard name="Kodi" power={90} />', '<HeroCard name="Robo" power={40} />']);
      return rpTask(1, {
        kind: 'slot-destructure', code0: code(''), answer: code('{ name, power }'), ph: L3("{ ... }", '{ ... }', '{ ... }'),
        goal: (R) => (R.clean && R.texts('h2').join(',') === 'Kodi,Robo' && R.p(': 90') && R.p(': 40') && R.with([['name="Robo" power={40}', 'name="Zap" power={75}']]).p(': 75') ? null : false),
        why: (R) => {
          if (R.ok && !R.texts('h2')[0] && /\bpower\b/.test(R.code.split('\n')[0])) return C.t1.noName;
          return null;
        },
        probe: [['props', 'FB.notDefined'], ['{ name }', 'FB.notDefined'], ['name, power', 'FB.objChild'], ['{ power }', 'noName']],
        sample: ['function HeroCard({ name, power }) {'],
        drill: (() => {
          const dc = (v) => A8(['function Badge(' + v + ') {', '  return <p className="badge">{title}</p>;', '}', ''], ['<Badge title="MVP" />']);
          return { code0: dc(''), answer: dc('{ title }'), goal: (R) => (R.clean && R.pe('MVP') ? null : C.t1.drillNo) };
        })()
      });
    },
    // З2 · {children} в рамке.
    (pk) => {
      const code = (v) => A8(PN8('{ title, children }', [v]), ['<Panel title="' + pk(P8.news) + '">', '  <p>' + pk(P8.n1) + '</p>', '</Panel>']);
      return rpTask(2, {
        kind: 'slot-children', code0: code(''), answer: code('{children}'), ph: L3("{ ... }", '{ ... }', '{ ... }'),
        goal: (R) => (R.clean && rpNorm(rp8In(R, 'panel')).indexOf(rpNorm(pk(P8.n1))) >= 0 && rpNorm(rp8In(R.with([[pk(P8.n1), pk(P8.n2)]]), 'panel')).indexOf(rpNorm(pk(P8.n2))) >= 0 ? null : false),
        why: (R) => (R.ok && /^\s*children\s*$/m.test(R.code) ? C.t2.text : null),
        probe: [['children', 'text'], ['{props.children}', 'FB.notDefined'], ['{Children}', 'FB.notDefined']],
        sample: ['{children}'],
        drill: (() => {
          const dc = (v) => A8(['function Card(' + v + ') {', '  return <div className="card">{children}</div>;', '}', ''], ['<Card>', '  <h2>Robo</h2>', '</Card>']);
          return { code0: dc(''), answer: dc('{ children }'), goal: (R) => (R.clean && rpNorm(rp8In(R, 'card')).indexOf('robo') >= 0 ? null : C.t2.drillNo) };
        })()
      });
    },
    // З3 · почини: Panel(children) и <Panel /> с новостью снаружи.
    (pk) => {
      const b = (param, tags) => A8(PN8(param, ['{children}']), tags);
      const bad = ['<Panel title="' + pk(P8.news) + '" />', '<p>' + pk(P8.n1) + '</p>'];
      const ok = ['<Panel title="' + pk(P8.news) + '">', '  <p>' + pk(P8.n1) + '</p>', '</Panel>'];
      return rpTask(3, {
        kind: 'fix-children', show0: true, code0: b('children', bad), answer: b('{ title, children }', ok),
        goal: (R) => (R.clean && rpNorm(rp8In(R, 'panel')).indexOf(rpNorm(pk(P8.n1))) >= 0 ? null : false),
        why: (R) => (R.ok && R.p(pk(P8.n1)) && rpNorm(rp8In(R, 'panel')).indexOf(rpNorm(pk(P8.n1))) < 0 ? C.t3.outside : null),
        probe: [[b('{ title, children }', bad), 'outside'], [b('children', ok), 'FB.notDefined']],
        sample: ['function Panel({ title, children }) {', '…', '<Panel title="…">', '  <p>…</p>', '</Panel>'],
        drill: (() => {
          const d = (x) => A8(['function Card({ children }) {', '  return <div className="card">' + x + '</div>;', '}', ''], ['<Card>', '  <h2>Robo</h2>', '</Card>']);
          return { show0: true, code0: d('{props.children}'), answer: d('{children}'), goal: (R) => (R.clean && rpNorm(rp8In(R, 'card')).indexOf('robo') >= 0 ? null : C.t3.drillNo) };
        })()
      });
    },
    // З4 · своя рамка Box({ title, children }).
    (pk, store) => {
      const own = PR.own(pk);
      const other = [[pk(P8.t1), pk(P8.n2)], ['title="' + pk(P8.secret) + '"', 'title="MVP"']];
      return rpTask(4, {
        kind: 'own-box', big: true, pre: own.pre, post: own.post, code0: '', answer: PR.ownDefault(pk),
        list: [
          { t: L3("Box funksiyasi qisqa yozuv bilan", 'функция Box с короткой записью', 'a Box function with the short form'), ok: (R) => /function\s+Box\s*\(\s*\{[^}]*\}\s*\)/.test(R.code) },
          { t: L3("sarlavha title'dan", 'заголовок из title', 'the heading comes from title'), ok: (R) => R.ok && R.p(pk(P8.secret)) && R.with(other).p('MVP') },
          { t: L3("ichida children", 'внутри children', 'children inside'), ok: (R) => R.ok && R.p(pk(P8.s1)) && R.with(other).p(pk(P8.n2)) },
          { t: L3("konsol toza", 'консоль чистая', 'the console is clean'), ok: (R) => R.clean }
        ],
        goal: (R) => {
          if (!/function\s+Box\s*\(/.test(R.code)) return C.t4.fn;
          if (!R.ok) return false;
          const O = R.with(other);
          if (!R.p(pk(P8.tip)) || !O.p('MVP')) return C.t4.title;
          if (!R.p(pk(P8.s1))) return C.t4.kids;
          if (!O.p(pk(P8.n2))) return C.t4.byHand;
          if (!/function\s+Box\s*\(\s*\{/.test(R.code)) return C.t4.short;
          return R.clean ? null : false;
        },
        probe: [['function Box({ title }) {\n  return <h3>{title}</h3>;\n}', 'kids'], ['function Box(props) {\n  return (\n    <div>\n      <h3>{props.title}</h3>\n      {props.children}\n    </div>\n  );\n}', 'short'],
          ['function Box({ children }) {\n  return <div>{children}</div>;\n}', 'title']],
        sample: ['function Box({ title, children }) {', '  return (', '    <div className="box">', '      <h3>{title}</h3>', '      {children}', '    </div>', '  );', '}'],
        onSolved: (st) => store.set('myCode', st.code.replace(/\s+$/, ''))
      });
    }
  ]
};

const C = {
  s1: {
    eyebrow: L3("Ramka", 'Рамка', 'Frame'),
    say: L3("Salom! Yangiliklar uchun Panel ramkasini yasadim. App'da yangilikni Panel teglari orasiga yozdim. Ishga tushiring, yangilik ramkada chiqadi!",
      'Привет! Я сделал рамку Panel для новостей. В App написал новость между тегами Panel. Запусти, новость появится в рамке!',
      'Hi! I made a Panel frame for news. In App I wrote the news between the Panel tags. Run it, the news will appear in the frame!'),
    broke: L3("Ramkada faqat sarlavha, yangilik yo'q!", 'В рамке только заголовок, новости нет!', 'The frame only has the heading, no news!'),
    done: L3("Tushundim: teglar orasidagi narsa children deb ataladi. Ramka uni o'zi qo'ymaydi, ichida children yozilgan joy kerak. Yana props'ni qisqa yozish ham bor. To'rtta topshiriqda mashq qilamiz.",
      'Понял: то, что между тегами, называется children. Рамка не ставит его сама, внутри нужно место с children. А ещё props можно писать короче. Потренируем в четырёх заданиях.',
      'Got it: whatever sits between the tags is called children. The frame doesn’t place it by itself; it needs a spot with children inside. And props can be written in a shorter way. Let’s practise in four tasks.'),
    ask: L3("«Ishga tushirish»ni bosing", 'Нажми «Запустить»', 'Tap “Run”'),
    askDone: L3("Qisqa yozuv va children", 'Короткая запись и children', 'Short form and children')
  },
  t1: {
    eyebrow: L3("Qisqa yozuv", 'Короткая запись', 'Short form'),
    say: L3("Boshladik! Kartochka ichida props nuqta yo'q, faqat name va power. Funksiya qavsiga ularni props'dan oladigan qisqa yozuvni yozing.",
      'Начнём! Внутри карточки нет props с точкой, только name и power. Впиши в скобки функции короткую запись, которая достаёт их из props.',
      'Let’s start! The card has no props with a dot inside, just name and power. Type in the function’s brackets the short form that takes them out of props.'),
    ask: L3("Qavsga qisqa yozuvni yozing", 'Впиши в скобки короткую запись', 'Type the short form in the brackets'),
    ok: L3("Ishladi! props nuqtasiz ham ishladi!", 'Получилось! И без props с точкой работает!', 'It worked! It works without props and a dot!'),
    hints: [
      L3("Kartochka qaysi ikki nomni ishlatyapti?", 'Какие два имени использует карточка?', 'Which two names does the card use?'),
      L3("Jingalak qavs ichida vergul bilan: name, power.", 'В фигурных скобках через запятую: name, power.', 'In curly braces, separated by a comma: name, power.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    noName: L3("Kuch bor, ism yo'q: qavsga name'ni ham qo'shing.", 'Сила есть, имени нет: добавь в скобки и name.', 'The power is there but the name isn’t: add name to the braces too.'),
    drill: L3("Badge uchun title'ni qisqa oling", 'возьми title для Badge коротко', 'take title for Badge the short way'),
    drillNo: L3("Hali emas: jingalak qavsda title.", 'Пока нет: в фигурных скобках title.', 'Not yet: title in curly braces.')
  },
  t2: {
    eyebrow: L3("children", 'children', 'children'),
    say: L3("Qisqa yozuv ishladi! Endi Panel ramkasi children'ni oladi, lekin hech qayerga qo'ymaydi, yangilik yo'qolib qolyapti. Uni sarlavha ostidagi qatorda ko'rsating.",
      'Короткая запись работает! Теперь рамка Panel получает children, но никуда его не ставит, и новость пропадает. Покажи её в строке под заголовком.',
      'The short form works! Now the Panel frame receives children but doesn’t place it anywhere, so the news gets lost. Show it on the line under the heading.'),
    ask: L3("Yangilikni ramka ichida ko'rsating", 'Покажи новость внутри рамки', 'Show the news inside the frame'),
    ok: L3("Zo'r chiqdi! Yangilik ramkada!", 'Красота! Новость в рамке!', 'Looking good! The news is in the frame!'),
    hints: [
      L3("children o'zgaruvchi: uni sahifada ko'rsatish uchun nima kerak?", 'children — это значение: что нужно, чтобы показать его на странице?', 'children is a value: what do you need to show it on the page?'),
      L3("Jingalak qavs ichida children.", 'children в фигурных скобках.', 'children in curly braces.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    text: L3("Ramkada children so'zi chiqdi: qavssiz u oddiy matn. Jingalak qavsga oling.", 'В рамке вышло слово children: без скобок это просто текст. Возьми в фигурные скобки.', 'The frame shows the word children: without braces it’s plain text. Put it in curly braces.'),
    drill: L3("Card ham children olsin", 'пусть Card тоже получит children', 'let Card receive children too'),
    drillNo: L3("Hali emas: jingalak qavsda children.", 'Пока нет: в фигурных скобках children.', 'Not yet: children in curly braces.')
  },
  t3: {
    eyebrow: L3("Tuzatish", 'Починка', 'Fix'),
    say: L3("Ramka ishlayapti! Bu yerda esa yana adashibman: sahifa oppoq. Ikki joyni tuzating: yangilik ramka ichida chiqsin.",
      'Рамка работает! А здесь я опять ошибся: страница белая. Почини два места: новость должна быть внутри рамки.',
      'The frame works! But here I made mistakes again: the page is white. Fix two places so the news is inside the frame.'),
    ask: L3("Ikki joyni tuzating: yangilik ramka ichida", 'Почини два места: новость в рамке', 'Fix two places: the news inside the frame'),
    ok: L3("Mana bu ish! Yangilik o'z ramkasida!", 'Вот это да! Новость в своей рамке!', 'That’s it! The news is in its frame!'),
    hints: [
      L3("Funksiya qavsiga qarang: qisqa yozuv qanday edi? Panel tegi esa yopilib qolgan.", 'Посмотри на скобки функции: какой была короткая запись? А тег Panel сам закрылся.', 'Look at the function’s brackets: what was the short form? And the Panel tag closes itself.'),
      L3("Qavsga { title, children }. Panel'ni ochib yopadigan ikki teg bilan yozing, yangilik orasida.", 'В скобки — { title, children }. Panel напиши двумя тегами, новость между ними.', 'Brackets get { title, children }. Write Panel as an opening and closing tag with the news between.'),
      L3("Namunada ikkala joy.", 'В образце оба места.', 'The example shows both places.')
    ],
    outside: L3("Yangilik bor, lekin ramkadan tashqarida: Panel o'zi yopilgan. Yangilikni Panel ochilish va yopilish teglari orasiga qo'ying.", 'Новость есть, но снаружи рамки: Panel закрылся сам. Поставь новость между открывающим и закрывающим Panel.', 'The news is there, but outside the frame: Panel closes itself. Put the news between the opening and closing Panel tags.'),
    drill: L3("bu yerda children qisqa olingan, lekin pastda boshqacha", 'здесь children взят коротко, а ниже по-другому', 'here children is taken the short way, but below it’s different'),
    drillNo: L3("Hali emas: faqat children, props nuqtasiz.", 'Пока нет: просто children, без props с точкой.', 'Not yet: just children, without props and a dot.')
  },
  t4: {
    eyebrow: L3("O'z ramkam", 'Своя рамка', 'My frame'),
    say: L3("Uchala topshiriq tayyor! App Box ramkasini ikki marta chaqiryapti: sarlavha title'da, matn esa teglar orasida. Box funksiyasini qisqa yozuv bilan yozing.",
      'Три задания готовы! App зовёт рамку Box два раза: заголовок в title, а текст между тегами. Напиши функцию Box с короткой записью.',
      'Three tasks done! App calls the Box frame twice: the heading in title, and the text between the tags. Write the Box function with the short form.'),
    ask: L3("Box funksiyasini yozing", 'Напиши функцию Box', 'Write the Box function'),
    ok: L3("Ura! Ramkangiz har qanday matnni sig'diradi!", 'Ура! Твоя рамка вмещает любой текст!', 'Hooray! Your frame fits any text!'),
    hints: [
      L3("Box ikkita narsa oladi: title va children.", 'Box берёт две вещи: title и children.', 'Box takes two things: title and children.'),
      L3("Qavsda { title, children }, ichida h3'da title, ostida children.", 'В скобках { title, children }, внутри h3 с title, под ним children.', 'Brackets hold { title, children }; inside, h3 shows title with children under it.'),
      L3("Namunani to'ldiring.", 'Дополни образец.', 'Fill in the example.')
    ],
    fn: L3("Box funksiyasi yo'q. App aynan Box'ni chaqiryapti.", 'Нет функции Box. App зовёт именно Box.', 'There’s no Box function. App calls exactly Box.'),
    title: L3("Sarlavha chiqmadi yoki qo'lda yozilgan: h3'ga title'ni qo'ying.", 'Заголовка нет или он вписан руками: поставь в h3 title.', 'The heading is missing or typed by hand: put title in h3.'),
    kids: L3("Sarlavha bor, matn yo'q: children'ni qo'ying.", 'Заголовок есть, текста нет: поставь children.', 'The heading is there, but no text: put children in.'),
    byHand: L3("Bu matn uchun to'g'ri, lekin boshqa matnda eskisi qoldi: matnni children'dan oling.", 'Для этого текста верно, но с другим текстом осталось старое: бери текст из children.', 'Right for this text, but with other text the old one stayed: take the text from children.'),
    short: L3("Ishlayapti! Bu safar qisqa yozuv bilan yozing: qavsda { title, children }.", 'Работает! А в этот раз напиши короткой записью: в скобках { title, children }.', 'It works! This time use the short form: { title, children } in the brackets.')
  },
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Ramkangiz tayyor!", 'Твоя рамка готова!', 'Your frame is ready!') },
      { k: 'a', text: L3("props'ni qavsda qisqa olish mumkin.", 'props можно взять в скобках коротко.', 'You can take props in the brackets the short way.') },
      { k: 'b', text: L3("Teglar orasidagi narsa children'ga tushadi.", 'То, что между тегами, попадает в children.', 'What sits between the tags lands in children.') },
      { k: 'c', text: L3("Bitta ramka har xil matnni sig'diradi.", 'Одна рамка вмещает разный текст.', 'One frame fits different text.') },
      { k: null, text: L3("Keyingi darsda npm bilan tayyor ikonkalar qo'shamiz. Ko'rishguncha!", 'На следующем уроке добавим готовые иконки через npm. До встречи!', 'Next lesson we’ll add ready-made icons with npm. See you!') }
    ],
    roles: {
      a: L3("{ title, children }", '{ title, children }', '{ title, children }'),
      b: L3("<Box>…</Box>", '<Box>…</Box>', '<Box>…</Box>'),
      c: L3("{children}", '{children}', '{children}')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
};
