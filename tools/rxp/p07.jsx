// =============================================================================
// ===== ПРАКТИКА 7 · «Props pochtasi» · к теме 7 «Props: основы» =====
// ЗАМЫСЕЛ (21.12.2026). Коди отдал второму тегу name="Robo", а карточка пишет «Kodi» руками — на странице два Kodi.
// Ученик: props.name в заголовке карточки (рамка; скрытый прогон с другими именами) → атрибут power числом (рамка; текст
// «75» даёт «7510») → почини: нет параметра props и power текстом → своя медаль Medal(props): App уже отдаёт title и
// place (скрытый прогон — другие медали).
// =============================================================================
const META = {
  lessonId: 'react-06p-props-osnovy',
  module: 'react-m2',
  lessonTitle: { uz: "7-amaliyot. Props pochtasi", ru: 'Практика 7. Почта props', en: 'Practice 7. The props mail' }
};
const P7 = {
  bonus: L3("Bonus bilan", 'С бонусом', 'With bonus'),
  place: L3("o'rin", 'место', 'place'),
  gold: L3("Oltin", 'Золото', 'Gold'),
  silver: L3("Kumush", 'Серебро', 'Silver'),
  bronze: L3("Bronza", 'Бронза', 'Bronze'),
  power: L3("Kuch", 'Сила', 'Power')
};
const HC7 = (param, body) => ['function HeroCard(' + param + ') {', '  return (', '    <div className="card">'].concat(body.map((x) => '      ' + x), ['    </div>', '  );', '}', '']);
const A7 = (hc, tags) => rpApp({ before: hc, body: tags }).join('\n');

const PR = {
  file: 'App.jsx',
  next: L3("Props va qayta ishlatish", 'Props и повторное использование', 'Props and reuse'),
  tabs: [
    { ico: 'doc', c: '#7C5CFA', name: L3("Ism", 'Имя', 'Name') },
    { ico: 'star', c: '#F59E0B', name: L3("Son", 'Число', 'Number') },
    { ico: 'key', c: '#0FA38E', name: L3("Tuzatish", 'Починка', 'Fix') },
    { ico: 'heart', c: '#FA4F28', name: L3("Medal", 'Медаль', 'Medal') }
  ],
  hook: { code: () => A7(HC7('props', ['<h2>Kodi</h2>']), ['<HeroCard name="Kodi" />', '<HeroCard name="Robo" />']).split('\n'), okHook: true },
  own: (pk) => ({ pre: [], post: ['', 'function App() {', '  return (', '    <div>', '      <Medal title="' + pk(P7.gold) + '" place={1} />', '      <Medal title="' + pk(P7.silver) + '" place={2} />', '    </div>', '  );', '}', '', RP_ED + 'App;'] }),
  ownDefault: (pk) => ['function Medal(props) {', '  return (', '    <div className="medal">', '      <h3>{props.title}</h3>', '      <p>{props.place}-' + pk(P7.place) + '</p>', '    </div>', '  );', '}'].join('\n'),
  tasks: [
    // З1 · props.name в заголовке карточки.
    (pk) => {
      const code = (v) => A7(HC7('props', ['<h2>{' + v + '}</h2>']), ['<HeroCard name="Kodi" />', '<HeroCard name="Robo" />', '<HeroCard name="Zap" />']);
      const names = (R) => R.texts('h2').join(',');
      return rpTask(1, {
        kind: 'slot-props-read', code0: code(''), answer: code('props.name'), ph: L3("props nuqta ...", 'props точка ...', 'props dot ...'),
        goal: (R) => (R.clean && names(R) === 'Kodi,Robo,Zap' && names(R.with([['name="Robo"', 'name="Lola"']])) === 'Kodi,Lola,Zap' ? null : false),
        why: (R) => {
          if (!R.ok) return null;
          const n = names(R);
          if (n === ',,') return /props\.\w/.test(R.code) ? C.t1.caseKey : C.t1.bare;
          if (/^(\w+),\1,\1$/.test(n)) return C.t1.same;
          return null;
        },
        probe: [['name', 'bare'], ['props.Name', 'caseKey'], ['"Kodi"', 'same'], ['props', 'FB.objChild']],
        sample: ['<h2>{props.name}</h2>'],
        drill: (() => {
          const dc = (v) => A7(HC7('props', ['<h2>{props.name}</h2>', '<p>' + pk(P7.power) + ': {' + v + '}</p>']), ['<HeroCard name="Kodi" power={90} />', '<HeroCard name="Robo" power={40} />']);
          return { code0: dc(''), answer: dc('props.power'), goal: (R) => (R.clean && R.p(': 90') && R.p(': 40') ? null : C.t1.drillNo) };
        })()
      });
    },
    // З2 · атрибут power числом.
    (pk) => {
      const code = (v) => A7(HC7('props', ['<h2>{props.name}</h2>', '<p>' + pk(P7.bonus) + ': {props.power + 10}</p>']), ['<HeroCard name="Kodi" power={90} />', '<HeroCard name="Zap" ' + v + ' />']);
      const zap = (R) => (R.texts('p')[1] || '').split(':').pop().trim();
      return rpTask(2, {
        kind: 'slot-props-number', code0: code(''), answer: code('power={75}'), ph: L3("atribut", 'атрибут', 'attribute'),
        goal: (R) => (R.clean && zap(R) === '85' ? null : false),
        why: (R) => {
          if (!R.ok) return null;
          const z = zap(R);
          if (z === '7510') return C.t2.str;
          if (z === 'NaN') return /Zap" \w+=/.test(R.code) ? C.t2.caseKey : C.t2.none;
          if (z && z !== '85') return C.t2.other;
          return null;
        },
        probe: [['power="75"', 'str'], ['Power={75}', 'caseKey'], ['power={80}', 'other']],
        sample: ['<HeroCard name="Zap" power={75} />'],
        drill: (() => {
          const dc = (v) => A7(HC7('props', ['<h2>{props.name}</h2>', '<p>{props.lives * 2}</p>']), ['<HeroCard name="Kodi" ' + v + ' />']);
          return { code0: dc(''), answer: dc('lives={3}'), goal: (R) => (R.clean && (R.texts('p')[0] || '') === '6' ? null : C.t2.drillNo) };
        })()
      });
    },
    // З3 · почини: нет параметра props, power текстом.
    (pk) => {
      const b = (param, pw) => A7(HC7(param, ['<h2>{props.name}</h2>', '<p>' + pk(P7.bonus) + ': {props.power + 10}</p>']), ['<HeroCard name="Kodi" power=' + pw + ' />']);
      return rpTask(3, {
        kind: 'fix-props', show0: true, code0: b('', '"90"'), answer: b('props', '{90}'),
        goal: (R) => (R.clean && R.p(': 100') ? null : false),
        why: (R) => (R.ok && R.p('9010') ? C.t3.str : null),
        probe: [[b('props', '"90"'), 'str'], [b('', '{90}'), 'FB.notDefined']],
        sample: ['function HeroCard(props) {', '…', '<HeroCard name="Kodi" power={90} />'],
        drill: (() => {
          const d = (x) => A7(HC7('props', ['<h2>{' + x + '}</h2>']), ['<HeroCard name="Robo" />']);
          return { show0: true, code0: d('this.props.name'), answer: d('props.name'), goal: (R) => (R.clean && R.texts('h2')[0] === 'Robo' ? null : C.t3.drillNo) };
        })()
      });
    },
    // З4 · своя медаль: App уже отдаёт title и place.
    (pk, store) => {
      const own = PR.own(pk);
      const other = [['title="' + pk(P7.gold) + '" place={1}', 'title="' + pk(P7.bronze) + '" place={3}']];
      return rpTask(4, {
        kind: 'own-medal', big: true, pre: own.pre, post: own.post, code0: '', answer: PR.ownDefault(pk),
        list: [
          { t: L3("Medal(props) funksiyasi", 'функция Medal(props)', 'a Medal(props) function'), ok: (R) => /function\s+Medal\s*\(\s*props\s*\)/.test(R.code) },
          { t: L3("nomi props'dan", 'название из props', 'the title comes from props'), ok: (R) => R.ok && R.p(pk(P7.silver)) && R.with(other).p(pk(P7.bronze)) },
          { t: L3("o'rni props'dan", 'место из props', 'the place comes from props'), ok: (R) => R.ok && R.p('2') && R.with(other).p('3') },
          { t: L3("konsol toza", 'консоль чистая', 'the console is clean'), ok: (R) => R.clean }
        ],
        goal: (R) => {
          if (!/function\s+Medal\s*\(/.test(R.code)) return C.t4.fn;
          if (!R.ok) return false;
          const O = R.with(other);
          if (!R.p(pk(P7.silver))) return C.t4.title;
          if (!O.p(pk(P7.bronze))) return C.t4.byHand;
          if (!R.p('2')) return C.t4.place;
          if (!O.p('3')) return C.t4.byHand;
          return R.clean ? null : false;
        },
        probe: [['function Medal(props) {\n  return <h3>{props.title}</h3>;\n}', 'place'], ['function Medal(props) {\n  return <p>Oltin 1</p>;\n}', 'title']],
        sample: ['function Medal(props) {', '  return (', '    <div className="medal">', '      <h3>{props.title}</h3>', '      <p>{props.place}-…</p>', '    </div>', '  );', '}'],
        onSolved: (st) => store.set('myCode', st.code.replace(/\s+$/, ''))
      });
    }
  ]
};

const C = {
  s1: {
    eyebrow: L3("Props", 'Props', 'Props'),
    say: L3("Salom! Ikkinchi kartochkaga name Robo deb yozib berdim. Endi bittasi Kodi, bittasi Robo bo'ladi. Ishga tushiring-chi!",
      'Привет! Второй карточке я передал name Robo. Теперь одна будет Kodi, другая Robo. Запусти!',
      'Hi! I gave the second card name Robo. Now one will be Kodi and the other Robo. Run it!'),
    broke: L3("Hm, ikkalasi ham Kodi!", 'Хм, обе карточки Kodi!', 'Hmm, both cards say Kodi!'),
    done: L3("Tushundim: tegdagi atribut props qutisiga tushadi, lekin kartochka uni o'qimayapti, Kodi qo'lda yozilgan. props nuqta name deb o'qish kerak. To'rtta topshiriqda props bilan ishlaymiz.",
      'Понял: атрибут тега попадает в коробку props, но карточка его не читает, Kodi написан руками. Надо читать props точка name. Поработаем с props в четырёх заданиях.',
      'Got it: the tag attribute lands in the props box, but the card doesn’t read it; Kodi is typed by hand. You have to read props dot name. Let’s work with props in four tasks.'),
    ask: L3("«Ishga tushirish»ni bosing", 'Нажми «Запустить»', 'Tap “Run”'),
    askDone: L3("Kartochka props'ni o'qisin", 'Пусть карточка читает props', 'Let the card read props')
  },
  t1: {
    eyebrow: L3("Ism", 'Имя', 'Name'),
    say: L3("Birinchi topshiriq! App uchta kartochkaga har xil ism beryapti. Kartochka sarlavhasidagi qavsga props'dan ismni o'qiydigan yozuvni yozing.",
      'Первое задание! App даёт трём карточкам разные имена. Впиши в скобки заголовка карточки то, что читает имя из props.',
      'First task! App gives three cards different names. Type in the card heading’s braces what reads the name from props.'),
    ask: L3("Sarlavhada props'dan ismni o'qing", 'Прочитай в заголовке имя из props', 'Read the name from props in the heading'),
    ok: L3("Ajoyib! Har bir kartochka o'z ismini oldi!", 'Класс! Каждая карточка получила своё имя!', 'Awesome! Each card got its own name!'),
    hints: [
      L3("Ism props qutisida. Qutidan qanday olinadi?", 'Имя лежит в коробке props. Как достать его из коробки?', 'The name is in the props box. How do you get it out?'),
      L3("props, nuqta, name.", 'props, точка, name.', 'props, dot, name.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    bare: L3("Sarlavhalar bo'sh: name alohida quti emas, u props ichida. props nuqta bilan o'qing.", 'Заголовки пустые: name — не отдельная коробка, он внутри props. Читай через props с точкой.', 'The headings are empty: name isn’t its own box, it lives inside props. Read it through props with a dot.'),
    caseKey: L3("Sarlavhalar bo'sh: atribut nomi kichik harflar bilan, name. Harflarni tekshiring.", 'Заголовки пустые: имя атрибута маленькими буквами, name. Проверь буквы.', 'The headings are empty: the attribute name is lowercase, name. Check the letters.'),
    same: L3("Uchala kartochkada bitta ism. Qo'lda yozmang, props'dan o'qing.", 'Во всех трёх карточках одно имя. Не пиши руками, читай из props.', 'All three cards have the same name. Don’t type it by hand, read it from props.'),
    drill: L3("kuchni ham props'dan o'qing", 'прочитай из props и силу', 'read the power from props too'),
    drillNo: L3("Hali emas: props, nuqta, power.", 'Пока нет: props, точка, power.', 'Not yet: props, dot, power.')
  },
  t2: {
    eyebrow: L3("Son", 'Число', 'Number'),
    say: L3("Ismlar keldi! Kartochka kuchga o'nta bonus qo'shadi. Zapga 75 kuch bering, bonus bilan 85 chiqsin.",
      'Имена пришли! Карточка прибавляет к силе десять бонусных. Дай Zap силу 75, чтобы с бонусом вышло 85.',
      'The names arrived! The card adds ten bonus points to the power. Give Zap a power of 75 so the bonus makes 85.'),
    ask: L3("Zap'ga power atributini bering: bonus bilan 85", 'Дай Zap атрибут power: с бонусом 85', 'Give Zap a power attribute: 85 with the bonus'),
    ok: L3("A'lo! 75 va 10, jami 85!", 'Супер! 75 и 10 — всего 85!', 'Super! 75 plus 10 is 85!'),
    hints: [
      L3("Kodi tegiga qarang: u kuchni qanday beryapti?", 'Посмотри на тег Kodi: как он передаёт силу?', 'Look at Kodi’s tag: how does it pass the power?'),
      L3("Son jingalak qavsda beriladi: power, teng, qavs ichida 75.", 'Число передают в фигурных скобках: power, равно, в скобках 75.', 'A number is passed in curly braces: power, equals, 75 in braces.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    str: L3("Bonus bilan 7510 chiqdi! Qo'shtirnoqdagi 75 bu matn, matnga 10 yopishib qoldi. Sonni jingalak qavsda bering.", 'С бонусом вышло 7510! 75 в кавычках — это текст, и 10 к нему приклеилось. Передай число в фигурных скобках.', 'The bonus gave 7510! 75 in quotes is text, and 10 got glued onto it. Pass the number in curly braces.'),
    caseKey: L3("NaN chiqdi: kartochka power'ni o'qiydi, atribut nomi esa boshqacha. Kichik harflar bilan yozing.", 'Вышло NaN: карточка читает power, а имя атрибута другое. Напиши маленькими буквами.', 'It shows NaN: the card reads power, but the attribute name differs. Write it in lowercase.'),
    none: L3("NaN chiqdi: Zapga power atributi berilmadi.", 'Вышло NaN: Zap не получил атрибут power.', 'It shows NaN: Zap didn’t get a power attribute.'),
    other: L3("Son keldi, lekin bonus bilan 85 emas. Zap kuchi 75 bo'lsin.", 'Число пришло, но с бонусом не 85. Сила Zap — 75.', 'A number arrived, but with the bonus it isn’t 85. Zap’s power is 75.'),
    drill: L3("Kodiga 3 ta jon bering, kartochka ikki baravar ko'rsatadi", 'дай Kodi 3 жизни, карточка покажет вдвое больше', 'give Kodi 3 lives; the card shows double'),
    drillNo: L3("Hali emas: lives, teng, qavs ichida 3.", 'Пока нет: lives, равно, в скобках 3.', 'Not yet: lives, equals, 3 in braces.')
  },
  t3: {
    eyebrow: L3("Tuzatish", 'Починка', 'Fix'),
    say: L3("Sonlar ishlayapti! Bu kartochkani esa shoshib yozibman: sahifa oppoq. Ikki joyda adashganman. Topib tuzating, bonus bilan 100 chiqsin.",
      'Числа работают! А эту карточку я написал в спешке: страница белая. Я ошибся в двух местах. Найди и почини, чтобы с бонусом вышло 100.',
      'The numbers work! But I wrote this card in a hurry: the page is white. I made two mistakes. Find and fix them so the bonus gives 100.'),
    ask: L3("Kartochkani tuzating: bonus bilan 100", 'Почини карточку: с бонусом 100', 'Fix the card: 100 with the bonus'),
    ok: L3("Mana shunday! 90 va 10, jami 100!", 'Именно так! 90 и 10 — всего 100!', 'Just like that! 90 plus 10 is 100!'),
    hints: [
      L3("Konsolda props topilmadi deyilgan: funksiya qavsiga qarang. Tegdagi 90 qanday yozilgan?", 'В консоли сказано, что props не найден: посмотри на скобки функции. А как записано 90 в теге?', 'The console says props isn’t found: look at the function’s brackets. And how is 90 written in the tag?'),
      L3("Funksiya qavsiga props yozing, 90 ni jingalak qavsga oling.", 'Впиши props в скобки функции, а 90 возьми в фигурные скобки.', 'Put props in the function’s brackets, and put 90 in curly braces.'),
      L3("Namunada ikkala joy.", 'В образце оба места.', 'The example shows both places.')
    ],
    str: L3("Sahifa ochildi, lekin 9010 chiqdi: tegdagi 90 hali matn. Uni jingalak qavsga oling.", 'Страница открылась, но вышло 9010: 90 в теге всё ещё текст. Возьми его в фигурные скобки.', 'The page opened, but it shows 9010: 90 in the tag is still text. Put it in curly braces.'),
    drill: L3("bu yerda props'ning oldida ortiqcha so'z bor", 'здесь перед props лишнее слово', 'here there’s an extra word before props'),
    drillNo: L3("Hali emas: faqat props nuqta name.", 'Пока нет: просто props точка name.', 'Not yet: just props dot name.')
  },
  t4: {
    eyebrow: L3("Medal", 'Медаль', 'Medal'),
    say: L3("Hammasi ishlayapti! Musobaqa medallari kerak. App Medal'ga title va place beradi. Medal(props) funksiyasini yozing: nomi va o'rni props'dan chiqsin.",
      'Всё работает! Нужны медали для турнира. App передаёт Medal атрибуты title и place. Напиши функцию Medal(props): название и место — из props.',
      'Everything works! We need medals for the tournament. App gives Medal a title and a place. Write the Medal(props) function: the title and place come from props.'),
    ask: L3("Medal(props) funksiyasini yozing", 'Напиши функцию Medal(props)', 'Write the Medal(props) function'),
    ok: L3("Qoyil qoldim! Medallar props'dan yasaldi!", 'Вот это работа! Медали собраны из props!', 'Wow, great work! The medals are built from props!'),
    hints: [
      L3("Funksiya props oladi va ikkita narsa ko'rsatadi: title va place.", 'Функция берёт props и показывает две вещи: title и place.', 'The function takes props and shows two things: title and place.'),
      L3("function Medal(props), ichida h3'da props.title, p'da props.place.", 'function Medal(props), внутри h3 с props.title и p с props.place.', 'function Medal(props) with h3 showing props.title and p showing props.place.'),
      L3("Namunani to'ldiring.", 'Дополни образец.', 'Fill in the example.')
    ],
    fn: L3("Medal funksiyasi yo'q. App aynan Medal'ni chaqiryapti.", 'Нет функции Medal. App зовёт именно Medal.', 'There’s no Medal function. App calls exactly Medal.'),
    title: L3("Medal nomi chiqmadi: props.title'ni ko'rsating.", 'Названия медали нет: покажи props.title.', 'The medal title isn’t shown: show props.title.'),
    place: L3("Nom bor, o'rin chiqmadi: props.place'ni ham ko'rsating.", 'Название есть, а места нет: покажи и props.place.', 'The title is there, but the place isn’t: show props.place too.'),
    byHand: L3("Bu medallarda to'g'ri, lekin boshqa medalda eski qiymat qoldi: nimadir qo'lda yozilgan. Hammasini props'dan oling.", 'Для этих медалей верно, но у другой медали осталось старое: что-то вписано руками. Бери всё из props.', 'Right for these medals, but another medal kept the old value: something is typed by hand. Take everything from props.')
  },
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Medallaringiz tayyor!", 'Твои медали готовы!', 'Your medals are ready!') },
      { k: 'a', text: L3("Tegning atributlari props qutisiga tushadi.", 'Атрибуты тега попадают в коробку props.', 'A tag’s attributes land in the props box.') },
      { k: 'b', text: L3("Komponent ularni props nuqta bilan o'qiydi.", 'Компонент читает их через props с точкой.', 'The component reads them through props with a dot.') },
      { k: 'c', text: L3("Son jingalak qavsda, matn qo'shtirnoqda beriladi.", 'Число передают в фигурных скобках, текст — в кавычках.', 'A number goes in curly braces, text in quotes.') },
      { k: null, text: L3("Keyingi darsda props'ni qisqa yozamiz va children bilan tanishamiz. Ko'rishguncha!", 'На следующем уроке запишем props короче и познакомимся с children. До встречи!', 'Next lesson we’ll write props in a shorter way and meet children. See you!') }
    ],
    roles: {
      a: L3("title=\"Oltin\"", 'title="Золото"', 'title="Gold"'),
      b: L3("props.title", 'props.title', 'props.title'),
      c: L3("place={1}", 'place={1}', 'place={1}')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
};
