// =============================================================================
// ===== ПРАКТИКА 17 · «Qahramonlar jamoasi» · к теме 17 «Компоненты, props и map» =====
// ЗАМЫСЕЛ (21.12.2026). Коди рисует HeroCard в map, а key поставил на div внутри карточки — предупреждение React
// остаётся. Ученик: name={hero.name} (рамка; скрыто — другая команда) → key={hero.id} на теге HeroCard (рамка) → почини:
// name={hero} и нет key → своя лавка: массив объектов, map с ItemCard и key (скрыто — ещё один предмет).
// =============================================================================
const META = {
  lessonId: 'react-16p-komponenty-props-map',
  module: 'react-m4',
  lessonTitle: { uz: "17-amaliyot. Qahramonlar jamoasi", ru: 'Практика 17. Команда героев', en: 'Practice 17. The hero team' }
};
const P17 = {
  power: L3("Kuch", 'Сила', 'Power'),
  price: L3("Narx", 'Цена', 'Price'),
  sword: L3("Qilich", 'Меч', 'Sword'),
  shield: L3("Qalqon", 'Щит', 'Shield'),
  key: L3("Kalit", 'Ключ', 'Key'),
  map: L3("Xarita", 'Карта', 'Map')
};
const HE17 = ['const heroes = [', '  { id: 1, name: "Kodi", power: 90 },', '  { id: 2, name: "Robo", power: 40 },', '  { id: 3, name: "Zap", power: 75 },', '];', ''];
const HC17 = (pk, keyIn) => ['function HeroCard({ name, power }) {', '  return (', '    <div className="card"' + (keyIn ? ' key={name}' : '') + '>', '      <h2>{name}</h2>', '      <p>' + pk(P17.power) + ': {power}</p>', '    </div>', '  );', '}', ''];
const A17 = (pk, line, keyIn) => rpApp({ before: HE17.concat(HC17(pk, keyIn)), body: ['{heroes.map((hero) => ' + line + ')}'] }).join('\n');
const OTHER17 = [['{ id: 2, name: "Robo", power: 40 }', '{ id: 2, name: "Lola", power: 55 }'], ['{ id: 3, name: "Zap", power: 75 }', '{ id: 3, name: "Bulut", power: 60 }']];
const IC17 = (pk) => ['function ItemCard({ name, price }) {', '  return (', '    <div className="item">', '      <h3>{name}</h3>', '      <p>' + pk(P17.price) + ': {price}</p>', '    </div>', '  );', '}', ''];

const PR = {
  file: 'App.jsx',
  comps: true,
  next: L3("Input va useState", 'Input и useState', 'Input and useState'),
  tabs: [
    { ico: 'doc', c: '#7C5CFA', name: L3("props", 'props', 'props') },
    { ico: 'key', c: '#F59E0B', name: L3("key", 'key', 'key') },
    { ico: 'list', c: '#0FA38E', name: L3("Tuzatish", 'Починка', 'Fix') },
    { ico: 'heart', c: '#FA4F28', name: L3("Do'kon", 'Лавка', 'Shop') }
  ],
  hook: { code: (pk) => A17(pk, '<HeroCard name={hero.name} power={hero.power} />', true).split('\n') },
  own: (pk) => ({ pre: IC17(pk).concat(['function App() {']), post: ['}', '', RP_ED + 'App;'] }),
  ownDefault: (pk) => ['  const items = [', '    { id: 1, name: "' + pk(P17.sword) + '", price: 50 },', '    { id: 2, name: "' + pk(P17.shield) + '", price: 40 },', '    { id: 3, name: "' + pk(P17.key) + '", price: 20 },', '  ];', '', '  return (', '    <div>', '      {items.map((item) => <ItemCard key={item.id} name={item.name} price={item.price} />)}', '    </div>', '  );'].join('\n'),
  tasks: [
    // З1 · name={hero.name}.
    (pk) => {
      const code = (v) => A17(pk, '<HeroCard key={hero.id} name={' + v + '} power={hero.power} />');
      const names = (R) => R.texts('h2').join(',');
      return rpTask(1, {
        kind: 'slot-props-from-object', code0: code(''), answer: code('hero.name'), ph: L3("hero ...", 'hero ...', 'hero ...'),
        goal: (R) => (R.clean && names(R) === 'Kodi,Robo,Zap' && names(R.with(OTHER17)) === 'Kodi,Lola,Bulut' ? null : false),
        why: (R) => {
          if (!R.ok) return null;
          const n = names(R);
          if (n === ",,") return /name={heroes\./.test(R.code) ? C.t1.arr : C.t1.bare;
          if (/^(\w+),\1,\1$/.test(n)) return C.t1.same;
          return null;
        },
        probe: [['name', 'bare'], ['heroes.name', 'arr'], ['hero', 'FB.objChild'], ['"Kodi"', 'same']],
        sample: ['<HeroCard key={hero.id} name={hero.name} power={hero.power} />'],
        drill: (() => {
          const dc = (v) => A17(pk, '<HeroCard key={hero.id} name={hero.name} power={' + v + '} />');
          return { code0: dc(''), answer: dc('hero.power'), goal: (R) => (R.clean && R.p(': 90') && R.p(': 75') ? null : C.t1.drillNo) };
        })()
      });
    },
    // З2 · key={hero.id} на теге HeroCard.
    (pk) => {
      const code = (v) => A17(pk, '<HeroCard key={' + v + '} name={hero.name} power={hero.power} />');
      return rpTask(2, {
        kind: 'slot-key-component', code0: code(''), answer: code('hero.id'), ph: L3("hero ...", 'hero ...', 'hero ...'),
        goal: (R) => (R.clean && R.comps('HeroCard') === 3 ? null : false),
        why: (R) => (R.ok && R.w('same key') ? (/key=\{hero\}/.test(R.code) ? C.t2.obj : C.t2.same) : null),
        probe: [['1', 'same'], ['hero', 'obj'], ['id', 'FB.notDefined'], ['hero.name', null]],
        sample: ['<HeroCard key={hero.id} … />'],
        drill: (() => {
          const dc = (v) => A17(pk, '<HeroCard ' + v + ' name={hero.name} power={hero.power} />');
          return { code0: dc(''), answer: dc('key={hero.id}'), goal: (R) => (R.clean && R.comps('HeroCard') === 3 ? null : C.t2.drillNo) };
        })()
      });
    },
    // З3 · почини: name={hero} и нет key.
    (pk) => {
      const b = (attrs) => A17(pk, '<HeroCard ' + attrs + ' power={hero.power} />');
      return rpTask(3, {
        kind: 'fix-component-map', show0: true, code0: b('name={hero}'), answer: b('key={hero.id} name={hero.name}'),
        goal: (R) => (R.clean && R.texts('h2').join(',') === 'Kodi,Robo,Zap' ? null : false),
        probe: [[b('key={hero.id} name={hero}'), 'FB.objChild'], [b('name={hero.name}'), 'FB.key']],
        sample: ['<HeroCard key={hero.id} name={hero.name} power={hero.power} />'],
        drill: (() => {
          const d = (x) => A17(pk, x);
          return { show0: true, code0: d('<HeroCard key={hero.id} name={hero.Name} power={hero.power} />'), answer: d('<HeroCard key={hero.id} name={hero.name} power={hero.power} />'), goal: (R) => (R.clean && R.texts('h2').join(',') === 'Kodi,Robo,Zap' ? null : C.t3.drillNo) };
        })()
      });
    },
    // З4 · своя лавка: массив объектов, map с ItemCard и key.
    (pk, store) => {
      const own = PR.own(pk);
      const nObj = (code) => (code.match(/\{\s*id\s*:/g) || []).length;
      const more = (R) => R.with([['  ];', '    { id: 99, name: "' + pk(P17.map) + '", price: 15 },\n  ];']]);
      return rpTask(4, {
        kind: 'own-shop-map', big: true, pre: own.pre, post: own.post, code0: '', answer: PR.ownDefault(pk),
        list: [
          { t: L3("kamida 3 ta obyekt", 'хотя бы 3 объекта', 'at least 3 objects'), ok: (R) => nObj(R.code) >= 3 },
          { t: L3("har biri ItemCard", 'каждый — ItemCard', 'each is an ItemCard'), ok: (R) => R.ok && R.comps('ItemCard') === nObj(R.code) && more(R).comps('ItemCard') === nObj(R.code) + 1 },
          { t: L3("nom va narx ko'rinadi", 'видны название и цена', 'the name and price show'), ok: (R) => R.ok && R.texts('h3').length >= 3 && R.texts('h3').every((x) => x) && more(R).p(pk(P17.map)) && more(R).p('15') },
          { t: L3("konsol toza", 'консоль чистая', 'the console is clean'), ok: (R) => R.clean }
        ],
        goal: (R) => {
          const n = nObj(R.code);
          if (n < 3) return C.t4.few;
          if (!R.ok) return false;
          if (!R.comps('ItemCard')) return C.t4.noCard;
          if (R.comps('ItemCard') !== n || more(R).comps('ItemCard') !== n + 1) return C.t4.byHand;
          if (!R.texts('h3').every((x) => x) || !more(R).p(pk(P17.map))) return C.t4.name;
          if (!more(R).p('15')) return C.t4.price;
          return R.clean ? null : false;
        },
        probe: [[PR.ownDefault(pk).replace(' key={item.id}', ''), 'FB.key'], [PR.ownDefault(pk).replace('price={item.price}', 'price={50}'), 'price'], [PR.ownDefault(pk).replace('name={item.name}', 'name={item}'), 'FB.objChild']],
        sample: ['  const items = [', '    { id: 1, name: "…", price: 50 },', '    { id: 2, name: "…", price: 40 },', '    { id: 3, name: "…", price: 20 },', '  ];', '', '  return (', '    <div>', '      {items.map((item) => <ItemCard key={item.id} name={item.name} price={item.price} />)}', '    </div>', '  );'],
        onSolved: (st) => store.set('myCode', st.code.replace(/\s+$/, ''))
      });
    }
  ]
};

const C = {
  s1: {
    eyebrow: L3("map va komponentlar", 'map и компоненты', 'map and components'),
    say: L3("Salom! Qahramonlar endi obyektlar massivi. map har biri uchun HeroCard chizadi. key'ni ham qo'ydim: kartochkaning ichidagi div'ga. Ishga tushiring!",
      'Привет! Герои теперь — массив объектов. map рисует для каждого HeroCard. key я тоже поставил: на div внутри карточки. Запусти!',
      'Hi! The heroes are now an array of objects. map draws a HeroCard for each. I added the key too: on the div inside the card. Run it!'),
    broke: L3("Kartochkalar bor, lekin key ogohlantirishi turibdi!", 'Карточки есть, а предупреждение о key осталось!', 'The cards are there, but the key warning is still there!'),
    done: L3("Tushundim: React key'ni map qaytargan tegda qidiradi, ya'ni HeroCard tegining o'zida. Ichidagi div'ga qo'yilgan key yordam bermaydi. Ma'lumot esa props bilan hero nuqta orqali keladi. To'rtta topshiriq bor.",
      'Понял: React ищет key на теге, который вернул map, то есть на самом теге HeroCard. key на div внутри не помогает. А данные приходят в props через hero с точкой. Впереди четыре задания.',
      'Got it: React looks for the key on the tag map returns, that is, on the HeroCard tag itself. A key on the div inside doesn’t help. And the data comes into props through hero with a dot. Four tasks ahead.'),
    ask: L3("«Ishga tushirish»ni bosing", 'Нажми «Запустить»', 'Tap “Run”'),
    askDone: L3("Obyektlardan kartochkalar chizamiz", 'Рисуем карточки из объектов', 'Let’s draw cards from objects')
  },
  t1: {
    eyebrow: L3("props", 'props', 'props'),
    say: L3("Ketdik! key joyida. name atributiga qahramon obyektidan ismni bering. Keyin men jamoani almashtirib tekshiraman.",
      'Поехали! key на месте. Дай атрибуту name имя из объекта героя. Потом я поменяю команду и проверю.',
      'Off we go! The key is in place. Give the name attribute the name from the hero object. Then I’ll swap the team and check.'),
    ask: L3("name'ga ismni bering", 'Передай имя в name', 'Pass the name to name'),
    ok: L3("Ishladi! Har kartochkada o'z ismi!", 'Получилось! В каждой карточке своё имя!', 'It worked! Each card has its own name!'),
    hints: [
      L3("map har bir obyektni hero deb ataydi. Ism obyektning qaysi xususiyatida?", 'map называет каждый объект hero. В каком свойстве объекта имя?', 'map calls each object hero. Which property holds the name?'),
      L3("hero, nuqta, name.", 'hero, точка, name.', 'hero, dot, name.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    bare: L3("Ismlar bo'sh: name alohida quti emas, u hero obyekti ichida.", 'Имена пустые: name — не отдельная коробка, он внутри объекта hero.', 'The names are empty: name isn’t its own box, it lives inside the hero object.'),
    arr: L3("Ismlar bo'sh: heroes bu butun massiv. Bitta qahramon esa hero.", 'Имена пустые: heroes — это весь массив. А один герой — hero.', 'The names are empty: heroes is the whole array. One hero is hero.'),
    same: L3("Hammasida bir xil ism: obyektdan oling.", 'У всех одно имя: бери его из объекта.', 'They all have the same name: take it from the object.'),
    drill: L3("kuchni ham obyektdan bering", 'передай из объекта и силу', 'pass the power from the object too'),
    drillNo: L3("Hali emas: hero, nuqta, power.", 'Пока нет: hero, точка, power.', 'Not yet: hero, dot, power.')
  },
  t2: {
    eyebrow: L3("key", 'key', 'key'),
    say: L3("Ismlar keldi! Endi key HeroCard tegining o'zida. Har bir qahramonda o'zgacha bo'lgan xususiyatni bering.",
      'Имена пришли! Теперь key на самом теге HeroCard. Дай ему свойство, которое у каждого героя своё.',
      'The names arrived! Now the key sits on the HeroCard tag itself. Give it a property that’s unique for each hero.'),
    ask: L3("key'ga o'zgacha qiymat bering", 'Дай key уникальное значение', 'Give key a unique value'),
    ok: L3("Zo'r chiqdi! Konsol toza!", 'Красота! Консоль чистая!', 'Looking good! The console is clean!'),
    hints: [
      L3("Obyektlarda qaysi xususiyat raqam bo'lib, har birida boshqa?", 'Какое свойство у объектов — номер и у каждого своё?', 'Which property is a number that’s different for each object?'),
      L3("hero, nuqta, id.", 'hero, точка, id.', 'hero, dot, id.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    same: L3("Konsolda bir xil key ogohlantirishi: hamma kartochkada key bir xil. hero nuqta id bering.", 'В консоли предупреждение об одинаковых key: у всех карточек key один. Дай hero точка id.', 'The console warns about identical keys: every card has the same key. Give hero dot id.'),
    obj: L3("Butun obyekt key bo'lolmaydi: React uni bir xil matnga aylantiradi. Bitta xususiyatni bering: id.", 'Весь объект не может быть key: React превращает его в одинаковый текст. Дай одно свойство: id.', 'A whole object can’t be a key: React turns it into the same text. Give one property: id.'),
    drill: L3("key'ni yana bir marta o'zingiz yozing", 'напиши key ещё раз сам', 'write the key yourself once more'),
    drillNo: L3("Hali emas: key, teng, qavsda hero.id.", 'Пока нет: key, равно, в скобках hero.id.', 'Not yet: key, equals, hero.id in braces.')
  },
  t3: {
    eyebrow: L3("Tuzatish", 'Починка', 'Fix'),
    say: L3("key joyida! Bu yerda esa sahifa oppoq. Ikki joyda adashibman: biri oq sahifa, ikkinchisi konsol ogohlantirishi. Tuzating.",
      'key на месте! А здесь страница белая. Я ошибся в двух местах: из-за одного белая страница, из-за другого — предупреждение в консоли. Почини.',
      'The key is in place! But here the page is white. I made two mistakes: one gives a white page, the other a console warning. Fix them.'),
    ask: L3("HeroCard qatorini tuzating", 'Почини строку HeroCard', 'Fix the HeroCard line'),
    ok: L3("Mana bu ish! Uchta kartochka, konsol toza!", 'Вот это да! Три карточки, консоль чистая!', 'That’s it! Three cards and a clean console!'),
    hints: [
      L3("name'ga butun obyekt berilgan. key esa umuman yo'q.", 'В name передан весь объект. А key вообще нет.', 'name gets the whole object. And there’s no key at all.'),
      L3("name'ga hero.name, oldiga key'ga hero.id.", 'В name — hero.name, а перед ним key с hero.id.', 'name gets hero.name, and before it key gets hero.id.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    drill: L3("bu yerda xususiyat nomida harf adashgan", 'здесь в имени свойства не та буква', 'here a letter in the property name is wrong'),
    drillNo: L3("Hali emas: name kichik harflar bilan.", 'Пока нет: name маленькими буквами.', 'Not yet: name in lowercase.')
  },
  t4: {
    eyebrow: L3("Do'kon", 'Лавка', 'Shop'),
    say: L3("Oxirgi topshiriq! ItemCard komponenti tepada tayyor. App ichida kamida uchta obyektli items massivini yozing: id, name, price. Keyin map bilan har biriga ItemCard chizing, key bilan. Men yashirincha yana bitta narsa qo'shaman.",
      'Последнее задание! Компонент ItemCard готов наверху. Напиши в App массив items хотя бы из трёх объектов: id, name, price. Потом нарисуй через map для каждого ItemCard с key. Я тайно добавлю ещё одну вещь.',
      'The last task! The ItemCard component is ready at the top. In App, write an items array with at least three objects: id, name, price. Then draw an ItemCard for each with map, with a key. I’ll secretly add one more item.'),
    ask: L3("O'z do'koningizni yasang", 'Сделай свою лавку', 'Build your own shop'),
    ok: L3("Tabriklayman! Do'koningiz massivdan chizildi!", 'Поздравляю! Твоя лавка нарисована из массива!', 'Congratulations! Your shop is drawn from an array!'),
    hints: [
      L3("Ikki qism: items massivi va map bilan ItemCard.", 'Две части: массив items и ItemCard через map.', 'Two parts: the items array and ItemCard with map.'),
      L3("Har obyektda id, name, price. map ichida key'ga item.id, name'ga item.name, price'ga item.price.", 'В каждом объекте id, name, price. В map: key — item.id, name — item.name, price — item.price.', 'Each object has id, name, price. In map: key gets item.id, name gets item.name, price gets item.price.'),
      L3("Namunani to'ldiring.", 'Дополни образец.', 'Fill in the example.')
    ],
    few: L3("Massivda kamida uchta obyekt kerak: har birida id.", 'В массиве нужно хотя бы три объекта, у каждого id.', 'The array needs at least three objects, each with an id.'),
    noCard: L3("ItemCard sahifada yo'q: map ichida ItemCard tegini qaytaring.", 'ItemCard нет на странице: верни тег ItemCard внутри map.', 'There’s no ItemCard on the page: return the ItemCard tag inside map.'),
    byHand: L3("Narsa qo'shilganda kartochka qo'shilmadi: hammasini map bilan chizing.", 'Когда вещь добавилась, карточки не прибавилось: рисуй всё через map.', 'When an item was added, no card appeared: draw everything with map.'),
    name: L3("Nomlar chiqmadi: name'ga item.name bering.", 'Названий нет: передай в name item.name.', 'The names aren’t shown: pass item.name to name.'),
    price: L3("Yangi narsaning narxi chiqmadi: narx qo'lda yozilgan, price'ga item.price bering.", 'Цена новой вещи не вышла: цена вписана руками, передай в price item.price.', 'The new item’s price didn’t show: the price is typed by hand; pass item.price to price.')
  },
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Do'koningiz tayyor!", 'Твоя лавка готова!', 'Your shop is ready!') },
      { k: 'a', text: L3("Ma'lumot obyektlar massivida.", 'Данные лежат в массиве объектов.', 'The data lives in an array of objects.') },
      { k: 'b', text: L3("map har biriga komponent chizadi, props nuqta orqali.", 'map рисует для каждого компонент, props — через точку.', 'map draws a component for each, with props via a dot.') },
      { k: 'c', text: L3("key komponent tegining o'zida turadi.", 'key стоит на самом теге компонента.', 'The key sits on the component tag itself.') },
      { k: null, text: L3("Keyingi darsda ma'lumotni foydalanuvchi o'zi yozadi: input bilan. Ko'rishguncha!", 'На следующем уроке данные будет вводить сам пользователь: через input. До встречи!', 'Next lesson the user will type the data themselves, with input. See you!') }
    ],
    roles: {
      a: L3("[{ id, name, price }]", '[{ id, name, price }]', '[{ id, name, price }]'),
      b: L3("name={item.name}", 'name={item.name}', 'name={item.name}'),
      c: L3("key={item.id}", 'key={item.id}', 'key={item.id}')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
};
