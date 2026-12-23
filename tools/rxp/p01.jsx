// =============================================================================
// ===== ПРАКТИКА 1 · «Kodi Run kartochkalari» · к теме 1 «Что такое React» =====
// ЗАМЫСЕЛ (21.12.2026). Коди написал три карточки героя руками — в третьей опечатка. Разгадка: карточку пишут один раз,
// функцией-компонентом HeroCard, и зовут сколько нужно. Ученик: умение в HeroCard (рамка; меняются все три карточки) →
// четвёртая карточка (рамка на пустой строке) → почини: ручную карточку заменить на <HeroCard /> → своя страница команды:
// заголовок и не меньше трёх карточек из компонента.
// =============================================================================
const META = {
  lessonId: 'react-01p1-chto-takoe-react',
  module: 'react-m1',
  lessonTitle: { uz: "1-amaliyot. Kodi Run kartochkalari", ru: 'Практика 1. Карточки Kodi Run', en: 'Practice 1. Kodi Run cards' }
};
const P1 = {
  run: L3("Yugurish", 'Бег', 'Running'),
  runTypo: L3("Yugrish", 'Бэг', 'Runing'),
  jump: L3("Sakrash", 'Прыжки', 'Jumping'),
  team: L3("Mening jamoam", 'Моя команда', 'My team'),
  foot: L3("Kodi Run, 2026", 'Kodi Run, 2026', 'Kodi Run, 2026')
};
const CSSIMP = 'import "./App.css";';
const F1 = { 'App.css': ['.card {', '  border: 2px solid #FA4F28;', '  border-radius: 10px;', '  padding: 2px 12px;', '  margin: 6px 0;', '}'] };
const HERO = (pk, skill, name) => ['function HeroCard() {', '  return (', '    <div className="card">', '      <h2>' + (name == null ? 'Kodi' : name) + '</h2>', '      <p>' + (skill == null ? pk(P1.run) : skill) + '</p>', '    </div>', '  );', '}', ''];
const FOOT = (pk) => ['function Footer() {', '  return <footer>' + pk(P1.foot) + '</footer>;', '}', ''];
const HAND = (pk, skill) => '<div className="card"><h2>Kodi</h2><p>' + skill + '</p></div>';
const A1 = (pk, before, body) => rpApp({ imports: [CSSIMP], before, body }).join('\n');

const PR = {
  file: 'App.jsx',
  next: L3("Birinchi React loyihasi", 'Первый проект React', 'Your first React project'),
  tabs: [
    { ico: 'star', c: '#F59E0B', name: L3("Mahorat", 'Умение', 'Skill') },
    { ico: 'list', c: '#7C5CFA', name: L3("To'rtinchi", 'Четвёртая', 'Fourth') },
    { ico: 'key', c: '#0FA38E', name: L3("Tuzatish", 'Починка', 'Fix') },
    { ico: 'heart', c: '#FA4F28', name: L3("Jamoa", 'Команда', 'Team') }
  ],
  hook: {
    code: (pk) => rpApp({ imports: [CSSIMP], body: [HAND(pk, pk(P1.run)), HAND(pk, pk(P1.run)), HAND(pk, pk(P1.runTypo))] }),
    files: F1, okHook: true
  },
  own: (pk) => ({ pre: [CSSIMP, ''].concat(HERO(pk), ['function App() {', '  return (']), post: ['  );', '}', '', RP_ED + 'App;'], files: F1 }),
  ownDefault: (pk) => ['    <div>', '      <h1>' + pk(P1.team) + '</h1>', '      <HeroCard />', '      <HeroCard />', '      <HeroCard />', '    </div>'].join('\n'),
  tasks: [
    // З1 · умение в HeroCard: один раз — во всех трёх карточках.
    (pk) => {
      const code = (v) => A1(pk, HERO(pk, v), ['<HeroCard />', '<HeroCard />', '<HeroCard />']);
      const same = (R) => { const t = R.texts('p'); return t.length === 3 && t[0].trim() && t.every((x) => x === t[0]); };
      return rpTask(1, {
        kind: 'slot-component-text', code0: code(''), answer: code(pk(P1.jump)), ph: L3("mahorat", 'умение', 'skill'),
        files: F1, show: ['App.css'],
        goal: (R) => (R.clean && same(R) && R.texts('p')[0] !== pk(P1.run) ? null : false),
        why: (R) => (R.ok && same(R) && R.texts('p')[0] === pk(P1.run) ? C.t1.old : null),
        probe: [[pk(P1.run), 'old']],
        sample: ['<p>' + pk(P1.jump) + '</p>'],
        drill: (() => {
          const dc = (v) => A1(pk, HERO(pk, pk(P1.jump), v), ['<HeroCard />', '<HeroCard />', '<HeroCard />']);
          return { code0: dc(''), answer: dc('Robo'), goal: (R) => { const t = R.texts('h2'); return R.clean && t.length === 3 && t[0].trim() && t[0] !== 'Kodi' && t.every((x) => x === t[0]) ? null : C.t1.drillNo; } };
        })()
      });
    },
    // З2 · четвёртая карточка — тег компонента на пустой строке.
    (pk) => {
      const code = (v) => A1(pk, HERO(pk), ['<HeroCard />', '<HeroCard />', '<HeroCard />', v]);
      return rpTask(2, {
        kind: 'slot-component-tag', code0: code(''), answer: code('<HeroCard />'), ph: L3("teg", 'тег', 'tag'),
        files: F1, show: ['App.css'],
        goal: (R) => (R.clean && R.comps('HeroCard') === 4 ? null : false),
        why: (R) => {
          if (R.ok && R.w('incorrect casing')) return C.t2.lower;
          if (R.ok && R.comps('HeroCard') === 3 && R.n('h2') === 4) return C.t2.hand;
          return null;
        },
        probe: [['<heroCard />', 'lower'], ['<HeroCard>', 'FB.closeTag'], [HAND(pk, pk(P1.run)), 'hand']],
        sample: ['<HeroCard />'],
        drill: (() => {
          const dc = (v) => A1(pk, HERO(pk).concat(FOOT(pk)), ['<HeroCard />', '<HeroCard />', v]);
          return { code0: dc(''), answer: dc('<Footer />'), goal: (R) => (R.clean && R.comps('Footer') === 1 ? null : C.t2.drillNo) };
        })()
      });
    },
    // З3 · почини: ручная карточка с опечаткой → <HeroCard />.
    (pk) => {
      const b = (x) => A1(pk, HERO(pk), ['<HeroCard />', '<HeroCard />', x]);
      return rpTask(3, {
        kind: 'fix-component', show0: true, code0: b(HAND(pk, pk(P1.runTypo))), answer: b('<HeroCard />'), files: F1, show: ['App.css'],
        goal: (R) => (R.clean && R.comps('HeroCard') === 3 && R.n('h2') === 3 ? null : false),
        why: (R) => {
          if (R.ok && R.comps('HeroCard') === 2 && R.n('h2') === 3) return R.p(pk(P1.runTypo)) ? C.t3.typo : C.t3.hand;
          return null;
        },
        probe: [[b(HAND(pk, pk(P1.run))), 'hand']],
        sample: ['<HeroCard />', '<HeroCard />', '<HeroCard />'],
        drill: (() => {
          const d = (x) => A1(pk, HERO(pk).concat(FOOT(pk)), ['<HeroCard />', x]);
          return { show0: true, code0: d('<footer>' + pk(P1.foot) + '</footer>'), answer: d('<Footer />'), goal: (R) => (R.clean && R.comps('Footer') === 1 ? null : C.t3.drillNo) };
        })()
      });
    },
    // З4 · своя страница команды: h1 и не меньше трёх карточек из компонента.
    (pk, store) => {
      const own = PR.own(pk);
      return rpTask(4, {
        kind: 'own-team', big: true, pre: own.pre, post: own.post, files: F1, show: ['App.css'], code0: '', answer: PR.ownDefault(pk),
        list: [
          { t: L3("sarlavha h1", 'заголовок h1', 'an h1 heading'), ok: (R) => R.ok && R.n('h1') >= 1 },
          { t: L3("kamida uchta HeroCard", 'не меньше трёх HeroCard', 'at least three HeroCards'), ok: (R) => R.ok && R.comps('HeroCard') >= 3 },
          { t: L3("hamma kartochka komponentdan", 'все карточки из компонента', 'every card comes from the component'), ok: (R) => R.ok && R.comps('HeroCard') >= 1 && R.n('h2') === R.comps('HeroCard') },
          { t: L3("konsol toza", 'консоль чистая', 'the console is clean'), ok: (R) => R.clean }
        ],
        goal: (R) => {
          if (!R.ok) return false;
          if (R.n('h1') < 1) return C.t4.head;
          if (R.comps('HeroCard') < 3) return C.t4.few;
          if (R.n('h2') !== R.comps('HeroCard')) return C.t4.hand;
          return R.clean ? null : false;
        },
        probe: [['    <div>\n      <HeroCard />\n      <HeroCard />\n      <HeroCard />\n    </div>', 'head'], ['    <div>\n      <h1>Jamoa</h1>\n      <HeroCard />\n    </div>', 'few']],
        sample: ['    <div>', '      <h1>…</h1>', '      <HeroCard />', '      …', '    </div>'],
        onSolved: (st) => store.set('myCode', st.code.replace(/\s+$/, ''))
      });
    }
  ]
};

const C = {
  s1: {
    eyebrow: L3("React nima?", 'Что такое React?', 'What is React?'),
    say: L3("Salom! Kodi Run saytiga uchta qahramon kartochkasini qo'lda yozdim. Hammasi bir xil chiqishi kerak. Ishga tushiring-chi!",
      'Привет! Я написал для сайта Kodi Run три карточки героя руками. Все должны выйти одинаковыми. Запусти!',
      'Hi! I wrote three hero cards for the Kodi Run site by hand. They should all look the same. Run it!'),
    broke: L3("Ana! Uchinchi kartochkada harf tushib qolibdi.", 'Вот! В третьей карточке пропала буква.', 'Look! A letter went missing in the third card.'),
    done: L3("Yigirmata kartochkani qo'lda yozsam, albatta adashaman. React'da kartochka bir marta yoziladi: komponent, ya'ni o'z nomi bor funksiya. Keyin uni xohlagancha chaqiramiz, hammasi bir xil chiqadi. Komponent bilan to'rtta topshiriq bor.",
      'Если писать двадцать карточек руками, я обязательно ошибусь. В React карточку пишут один раз: компонент, то есть функция со своим именем. Потом её зовут сколько угодно, и все выходят одинаковыми. Впереди четыре задания с компонентом.',
      'If I write twenty cards by hand, I’ll surely make a mistake. In React a card is written once: a component, that is, a function with its own name. Then you call it as often as you like, and they all come out the same. Four tasks with a component ahead.'),
    ask: L3("«Ishga tushirish»ni bosing", 'Нажми «Запустить»', 'Tap “Run”'),
    askDone: L3("Bir komponent, ko'p kartochka", 'Один компонент — много карточек', 'One component, many cards')
  },
  t1: {
    eyebrow: L3("Mahorat", 'Умение', 'Skill'),
    say: L3("Mana HeroCard komponenti, App uni uch marta chaqiryapti. Kodi endi sakrashni o'rgandi! Ramkaga yangi mahoratni yozing: u uchala kartochkada birdaniga chiqadi.",
      'Вот компонент HeroCard, App зовёт его три раза. Коди научился прыгать! Впиши в рамку новое умение: оно выйдет сразу во всех трёх карточках.',
      'Here’s the HeroCard component; App calls it three times. Kodi learned to jump! Type the new skill in the box: it will appear in all three cards at once.'),
    ask: L3("HeroCard ichiga yangi mahoratni yozing", 'Впиши в HeroCard новое умение', 'Type a new skill into HeroCard'),
    ok: L3("A'lo! Bir joyda yozdingiz, uchala kartochka o'zgardi!", 'Супер! Одна правка в одном месте, а поменялись все три карточки!', 'Super! You wrote it in one place, and all three cards changed!'),
    hints: [
      L3("Ramka p tegi ichida turibdi: u yerda Kodi nima qila olishi yoziladi.", 'Рамка стоит внутри тега p: там пишут, что умеет Коди.', 'The box is inside the p tag: that’s where Kodi’s skill goes.'),
      L3("Masalan, Sakrash so'zini yozing.", 'Например, напиши слово Прыжки.', 'For example, type the word Jumping.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    old: L3("Bu eski mahorat. Kodi o'rgangan yangisini yozing, masalan sakrash.", 'Это старое умение. Напиши новое, например прыжки.', 'That’s the old skill. Write the new one, for example jumping.'),
    drill: L3("komponentda qahramon ismini Robo qiling", 'поменяй в компоненте имя героя на Robo', 'change the hero name in the component to Robo'),
    drillNo: L3("Hali emas: ism h2 tegi ichida, bir marta yoziladi.", 'Пока нет: имя стоит в теге h2, пишется один раз.', 'Not yet: the name is in the h2 tag, written once.')
  },
  t2: {
    eyebrow: L3("To'rtinchi", 'Четвёртая', 'Fourth'),
    say: L3("Ajoyib! Jamoaga to'rtinchi qahramon keldi. Bo'sh qatorga HeroCard'ni chaqiring: teg ko'rinishida, katta harf bilan.",
      'Класс! В команду пришёл четвёртый герой. В пустой строке позови HeroCard: тегом, с большой буквы.',
      'Awesome! A fourth hero joined the team. On the empty line, call HeroCard: as a tag, with a capital letter.'),
    ask: L3("To'rtinchi kartochkani qo'shing", 'Добавь четвёртую карточку', 'Add a fourth card'),
    ok: L3("Mana! To'rtta kartochka, hammasi bir xil!", 'Вот! Четыре карточки, все одинаковые!', 'There! Four cards, all the same!'),
    hints: [
      L3("Tepadagi uchta qatorga qarang: ular qanday yozilgan?", 'Посмотри на три строки выше: как они записаны?', 'Look at the three lines above: how are they written?'),
      L3("Xuddi shunday teg: HeroCard, oxirida qiya chiziq.", 'Такой же тег: HeroCard, в конце косая черта.', 'The same tag: HeroCard with a slash at the end.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    lower: L3("Konsolda ogohlantirish: komponent nomi katta H harfi bilan boshlanadi, HeroCard.", 'В консоли предупреждение: имя компонента начинается с большой H, HeroCard.', 'The console warns: the component name starts with a capital H, HeroCard.'),
    hand: L3("Kartochka chiqdi, lekin qo'lda yozilgan. Komponentni chaqiring: bitta teg yetadi.", 'Карточка есть, но написана руками. Позови компонент: хватит одного тега.', 'The card is there, but written by hand. Call the component: one tag is enough.'),
    drill: L3("pastga Footer komponentini chaqiring", 'позови внизу компонент Footer', 'call the Footer component at the bottom'),
    drillNo: L3("Hali emas: Footer ham teg bo'lib chaqiriladi, oxirida qiya chiziq.", 'Пока нет: Footer тоже зовут тегом, с косой чертой в конце.', 'Not yet: Footer is also called as a tag, with a slash at the end.')
  },
  t3: {
    eyebrow: L3("Tuzatish", 'Починка', 'Fix'),
    say: L3("Bu yerda ikki kartochka komponentdan, uchinchisini esa men eski odat bilan qo'lda yozibman. Yana harf tushib qolgan! Uni komponent bilan almashtiring.",
      'Здесь две карточки из компонента, а третью я по старой привычке написал руками. И опять пропала буква! Замени её компонентом.',
      'Here two cards come from the component, but I wrote the third one by hand out of habit. And a letter is missing again! Replace it with the component.'),
    ask: L3("Qo'lda yozilgan kartochkani komponent bilan almashtiring", 'Замени ручную карточку компонентом', 'Replace the hand-written card with the component'),
    ok: L3("Ajoyib! Endi hamma kartochka bir xil!", 'Класс! Теперь все карточки одинаковые!', 'Awesome! Now every card is the same!'),
    hints: [
      L3("Qaysi qator boshqalarga o'xshamaydi?", 'Какая строка не похожа на остальные?', 'Which line doesn’t look like the others?'),
      L3("Uzun div qatorini o'chiring-da, o'rniga HeroCard tegini yozing.", 'Удали длинную строку с div и напиши вместо неё тег HeroCard.', 'Delete the long div line and write the HeroCard tag instead.'),
      L3("Namunada App ichidagi uch qator turibdi.", 'В образце три строки внутри App.', 'The example shows the three lines inside App.')
    ],
    typo: L3("Qo'lda yozilgan kartochka hali ham turibdi, harf ham tushib qolgan. Uni komponent bilan almashtiring.", 'Ручная карточка всё ещё здесь, и буква пропала. Замени её компонентом.', 'The hand-written card is still here, with the missing letter. Replace it with the component.'),
    hand: L3("Harf joyida, lekin kartochka hali ham qo'lda yozilgan. Komponent tegini qo'ying.", 'Буква на месте, но карточка всё ещё ручная. Поставь тег компонента.', 'The letter is fine, but the card is still hand-written. Use the component tag.'),
    drill: L3("pastdagi qo'lda yozilgan footer'ni Footer komponenti bilan almashtiring", 'замени ручной footer внизу компонентом Footer', 'replace the hand-written footer with the Footer component'),
    drillNo: L3("Hali emas: footer qatori o'rniga Footer tegi.", 'Пока нет: вместо строки footer — тег Footer.', 'Not yet: the Footer tag instead of the footer line.')
  },
  t4: {
    eyebrow: L3("Jamoa", 'Команда', 'Team'),
    say: L3("Endi o'z jamoangiz sahifasini yozing: tepada h1 sarlavha, ostida kamida uchta qahramon kartochkasi. Hammasi HeroCard komponentidan. Ro'yxat pastda.",
      'Теперь напиши страницу своей команды: сверху заголовок h1, под ним не меньше трёх карточек героя. Все из компонента HeroCard. Список условий внизу.',
      'Now write your team page: an h1 heading at the top and at least three hero cards below. All from the HeroCard component. The checklist is below.'),
    ask: L3("Jamoa sahifasini yozing", 'Напиши страницу команды', 'Write the team page'),
    ok: L3("Tabriklayman! Jamoangiz sahifasi tayyor!", 'Поздравляю! Страница твоей команды готова!', 'Congratulations! Your team page is ready!'),
    hints: [
      L3("Hammasi bitta div ichida: h1 va HeroCard teglari.", 'Всё внутри одного div: h1 и теги HeroCard.', 'Everything inside one div: h1 and HeroCard tags.'),
      L3("div, ichida h1 bilan sarlavha, keyin uch qator HeroCard.", 'div, в нём h1 с заголовком, потом три строки HeroCard.', 'A div, inside it an h1 with a heading, then three HeroCard lines.'),
      L3("Namunani to'ldiring.", 'Дополни образец.', 'Fill in the example.')
    ],
    head: L3("Sarlavha yo'q: tepaga h1 qatorini qo'shing.", 'Нет заголовка: добавь сверху строку h1.', 'No heading: add an h1 line at the top.'),
    few: L3("Kartochkalar kam: kamida uchta HeroCard kerak.", 'Карточек мало: нужно не меньше трёх HeroCard.', 'Too few cards: you need at least three HeroCards.'),
    hand: L3("Bitta kartochka qo'lda yozilgan. Hammasini HeroCard bilan chaqiring.", 'Одна карточка написана руками. Зови все через HeroCard.', 'One card is hand-written. Call them all with HeroCard.')
  },
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Jamoangiz React'da tayyor!", 'Твоя команда на React готова!', 'Your team is ready in React!') },
      { k: 'a', text: L3("Kartochka bir marta yoziladi: komponent.", 'Карточку пишут один раз: компонент.', 'A card is written once: a component.') },
      { k: 'b', text: L3("Komponent teg bo'lib chaqiriladi, katta harf bilan.", 'Компонент зовут тегом с большой буквы.', 'A component is called as a tag with a capital letter.') },
      { k: 'c', text: L3("Komponentda o'zgartirsangiz, hamma kartochka o'zgaradi.", 'Поменяешь в компоненте — поменяются все карточки.', 'Change the component and every card changes.') },
      { k: null, text: L3("Keyingi darsda kompyuterda o'z React loyihangizni yaratamiz. Ko'rishguncha!", 'На следующем уроке создадим на компьютере свой проект React. До встречи!', 'Next lesson we’ll create your own React project on the computer. See you!') }
    ],
    roles: {
      a: L3("function HeroCard()", 'function HeroCard()', 'function HeroCard()'),
      b: L3("<HeroCard />", '<HeroCard />', '<HeroCard />'),
      c: L3("bir joyda o'zgartirish", 'правка в одном месте', 'one change, every card')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
};
