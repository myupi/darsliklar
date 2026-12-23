// =============================================================================
// ===== ПРАКТИКА 19 · «Umumiy hamyon» · к теме 19 «Данные от ребёнка к родителю» =====
// ЗАМЫСЕЛ (21.12.2026). У каждой кнопки лавки свой useState монет: окно жмёт «Qilich» и «Qalqon» — кнопки считают своё,
// а вверху всё 100. Ученик: onBuy={buy} на теге (рамка; buy() — Too many re-renders) → onBuy(price) в кнопке (рамка;
// buy — не виден, onBuy без вызова — тишина, без цены — NaN) → почини: вызов при отрисовке и стрелка без вызова → своя
// лавка: buy в App и три кнопки (окно жмёт все, скрыто — другие цены).
// =============================================================================
const META = {
  lessonId: 'react-18p-dannye-ot-rebyonka',
  module: 'react-m4',
  lessonTitle: { uz: "19-amaliyot. Umumiy hamyon", ru: 'Практика 19. Общий кошелёк', en: 'Practice 19. The shared wallet' }
};
const P19 = {
  coins: L3("Tanga", 'Монеты', 'Coins'),
  sword: L3("Qilich", 'Меч', 'Sword'),
  shield: L3("Qalqon", 'Щит', 'Shield'),
  key: L3("Kalit", 'Ключ', 'Key')
};
const IU19 = rpImp('{ useState }', 'react');
const BB19 = (body) => ['function BuyButton({ text, price, onBuy }) {', '  return <button onClick={' + body + '}>{text}</button>;', '}', ''];
const APP19 = (pk, tags) => ['function App() {', '  const [coins, setCoins] = useState(100);', '', '  function buy(price) {', '    setCoins(coins - price);', '  }', '', '  return (', '    <div>', '      <p>' + pk(P19.coins) + ': {coins}</p>'].concat(tags.map((x) => '      ' + x), ['    </div>', '  );', '}', '', RP_ED + 'App;']);
const A19 = (pk, bb, tags) => [IU19, ''].concat(bb, APP19(pk, tags)).join('\n');
const coins19 = (R, pk) => { const m = new RegExp(rpNorm(pk(P19.coins)) + ': (-?\\d+|nan)').exec(rpNorm(R.text)); return m ? (m[1] === 'nan' ? NaN : +m[1]) : null; };
const TAG19 = (pk, k, price, on) => '<BuyButton text="' + pk(P19[k]) + '" price={' + price + '} ' + on + ' />';

const PR = {
  file: 'App.jsx',
  next: L3("React'da formalar", 'Формы в React', 'Forms in React'),
  tabs: [
    { ico: 'doc', c: '#7C5CFA', name: L3("Funksiya props'da", 'Функция в props', 'Function in props') },
    { ico: 'star', c: '#F59E0B', name: L3("Yuqoriga", 'Наверх', 'Upwards') },
    { ico: 'key', c: '#0FA38E', name: L3("Tuzatish", 'Починка', 'Fix') },
    { ico: 'heart', c: '#FA4F28', name: L3("Do'kon", 'Лавка', 'Shop') }
  ],
  hook: {
    code: (pk) => [IU19, '', 'function BuyButton({ text, price }) {', '  const [coins, setCoins] = useState(100);', '  return <button onClick={() => setCoins(coins - price)}>{text}: {coins}</button>;', '}', ''].concat(APP19(pk, [TAG19(pk, 'sword', 50, '').replace(' />', '/>'), TAG19(pk, 'shield', 30, '').replace(' />', '/>')])),
    acts: (pk) => ['B:' + pk(P19.sword) + ': 100', 'B:' + pk(P19.shield) + ': 100'], okHook: true
  },
  own: (pk) => ({ pre: [IU19, ''].concat(BB19('() => onBuy(price)')), post: ['', RP_ED + 'App;'], acts: ['B:' + pk(P19.sword), 'B:' + pk(P19.shield), 'B:' + pk(P19.key)] }),
  ownDefault: (pk) => APP19(pk, [TAG19(pk, 'sword', 40, 'onBuy={buy}'), TAG19(pk, 'shield', 30, 'onBuy={buy}'), TAG19(pk, 'key', 20, 'onBuy={buy}')]).slice(0, -2).join('\n'),
  tasks: [
    // З1 · onBuy={buy} на теге.
    (pk) => {
      const code = (v) => A19(pk, BB19('() => onBuy(price)'), [TAG19(pk, 'sword', 50, v)]);
      return rpTask(1, {
        kind: 'slot-fn-prop', code0: code(''), answer: code('onBuy={buy}'), ph: L3("onBuy=...", 'onBuy=...', 'onBuy=...'), acts: ['B:' + pk(P19.sword)],
        goal: (R) => (R.clean && coins19(R, pk) === 50 ? null : false),
        why: (R) => (R.ok && R.errs.some((e) => /onBuy is not a function/.test(e)) && !/onBuy=/.test(R.code) ? C.t1.silent : null),
        probe: [['onBuy={buy()}', 'FB.tooMany'], ['onBuy="buy"', 'FB.notFn'], ['onClick={buy}', 'silent'], ['onBuy={Buy}', 'FB.notDefined']],
        sample: [TAG19(pk, 'sword', 50, 'onBuy={buy}')],
        drill: (() => {
          const dc = (v) => A19(pk, BB19('() => onBuy(price)'), [TAG19(pk, 'sword', 50, 'onBuy={buy}'), TAG19(pk, 'shield', 30, v)]);
          return { code0: dc(''), answer: dc('onBuy={buy}'), acts: ['B:' + pk(P19.shield)], goal: (R) => (R.clean && coins19(R, pk) === 70 ? null : C.t1.drillNo) };
        })()
      });
    },
    // З2 · onBuy(price) в кнопке.
    (pk) => {
      const code = (v) => A19(pk, BB19('() => ' + v), [TAG19(pk, 'sword', 50, 'onBuy={buy}'), TAG19(pk, 'shield', 30, 'onBuy={buy}')]);
      const acts = ['B:' + pk(P19.sword), 'B:' + pk(P19.shield)];
      return rpTask(2, {
        kind: 'slot-call-up', code0: code(''), answer: code('onBuy(price)'), ph: L3("onBuy(...)", 'onBuy(...)', 'onBuy(...)'), acts,
        goal: (R) => (R.clean && coins19(R, pk) === 20 ? null : false),
        why: (R) => {
          if (!R.ok || R.errs.length) return null;
          const c = coins19(R, pk);
          if (c === 100) return C.t2.silent;
          if (Number.isNaN(c)) return C.t2.noPrice;
          if (c !== 20) return C.t2.fixed;
          return null;
        },
        probe: [['buy(price)', 'FB.notDefined'], ['onBuy', 'silent'], ['onBuy()', 'noPrice'], ['onBuy(50)', 'fixed']],
        sample: ['<button onClick={() => onBuy(price)}>{text}</button>'],
        drill: (() => {
          const dc = (v) => A19(pk, ['function BuyButton({ text, price, onBuy }) {', '  return <button onClick={' + v + '}>{text}</button>;', '}', ''], [TAG19(pk, 'key', 20, 'onBuy={buy}')]);
          return { code0: dc(''), answer: dc('() => onBuy(price)'), acts: ['B:' + pk(P19.key)], goal: (R) => (R.clean && coins19(R, pk) === 80 ? null : C.t2.drillNo) };
        })()
      });
    },
    // З3 · почини: вызов при отрисовке и стрелка без вызова.
    (pk) => {
      const b = (body, on) => A19(pk, BB19(body), [TAG19(pk, 'sword', 50, 'onBuy={buy}'), TAG19(pk, 'shield', 30, on)]);
      const acts = ['B:' + pk(P19.sword), 'B:' + pk(P19.shield)];
      return rpTask(3, {
        kind: 'fix-up', show0: true, acts, code0: b('() => onBuy', 'onBuy={buy()}'), answer: b('() => onBuy(price)', 'onBuy={buy}'),
        goal: (R) => (R.clean && coins19(R, pk) === 20 ? null : false),
        why: (R) => (R.ok && !R.errs.length && coins19(R, pk) === 100 ? C.t3.silent : null),
        probe: [[b('() => onBuy', 'onBuy={buy}'), 'silent'], [b('() => onBuy(price)', 'onBuy={buy()}'), 'FB.tooMany']],
        sample: ['<button onClick={() => onBuy(price)}>{text}</button>', TAG19(pk, 'shield', 30, 'onBuy={buy}')],
        drill: (() => {
          const d = (body) => A19(pk, BB19(body), [TAG19(pk, 'sword', 50, 'onBuy={buy}')]);
          return { show0: true, acts: ['B:' + pk(P19.sword)], code0: d('onBuy(price)'), answer: d('() => onBuy(price)'), goal: (R) => (R.clean && coins19(R, pk) === 50 ? null : C.t3.drillNo) };
        })()
      });
    },
    // З4 · своя лавка: buy в App и три кнопки.
    (pk, store) => {
      const own = PR.own(pk);
      const other = [['price={40}', 'price={15}'], ['price={30}', 'price={25}'], ['price={20}', 'price={35}']];
      return rpTask(4, {
        kind: 'own-shared-state', big: true, pre: own.pre, post: own.post, code0: '', answer: PR.ownDefault(pk), acts: own.acts,
        list: [
          { t: L3("tangalar faqat App'da", 'монеты только в App', 'coins live only in App'), ok: (R) => (R.code.match(/useState\(/g) || []).length === 1 },
          { t: L3("uchta tugma", 'три кнопки', 'three buttons'), ok: (R) => R.ok && R.comps('BuyButton') === 3 && !R.miss.length },
          { t: L3("uch xariddan keyin 10", 'после трёх покупок 10', '10 after three purchases'), ok: (R) => R.ok && coins19(R, pk) === 10 },
          { t: L3("narxlar props'dan", 'цены из props', 'the prices come from props'), ok: (R) => R.ok && coins19(R.with(other), pk) === 25 }
        ],
        why: (R) => (R.ok && R.errs.some((e) => /onBuy is not a function/.test(e)) && !/onBuy=/.test(R.code) ? C.t4.silent : null),
        goal: (R) => {
          if (!R.ok) return false;
          if (R.comps('BuyButton') !== 3 || R.miss.length) return C.t4.buttons;
          if (coins19(R, pk) == null) return C.t4.show;
          const c = coins19(R, pk);
          if (c === 100) return C.t4.silent;
          if (c !== 10) return C.t4.prices;
          if (coins19(R.with(other), pk) !== 25) return C.t4.byHand;
          if ((R.code.match(/useState\(/g) || []).length !== 1) return C.t4.extra;
          return R.clean ? null : false;
        },
        probe: [[PR.ownDefault(pk).replace(/ onBuy=\{buy\}/g, ''), 'silent'], [PR.ownDefault(pk).replace('price={20}', 'price={25}'), 'prices'], [PR.ownDefault(pk).replace('setCoins(coins - price)', 'setCoins(coins - 30)'), 'byHand']],
        sample: ['function App() {', '  const [coins, setCoins] = useState(100);', '', '  function buy(price) {', '    setCoins(coins - price);', '  }', '', '  return (', '    <div>', '      <p>…: {coins}</p>', '      <BuyButton text="…" price={40} onBuy={buy} />', '      <BuyButton text="…" price={30} onBuy={buy} />', '      <BuyButton text="…" price={20} onBuy={buy} />', '    </div>', '  );', '}'],
        onSolved: (st) => store.set('myCode', st.code.replace(/\s+$/, ''))
      });
    }
  ]
};

const C = {
  s1: {
    eyebrow: L3("Boladan otaga", 'От ребёнка к родителю', 'Child to parent'),
    say: L3("Salom! Har bir sotib olish tugmasiga o'z useState tangasini berdim. Bosilganda tanga kamayadi. Tepada esa App'ning tangasi. Ishga tushiring, oyna ikkala tugmani bosadi!",
      'Привет! Каждой кнопке покупки я дал своё состояние монет useState. При нажатии монеты уменьшаются. А вверху — монеты App. Запусти, окно нажмёт обе кнопки!',
      'Hi! I gave each buy button its own useState coins. Clicking reduces them. And at the top are App’s coins. Run it, the window will click both buttons!'),
    broke: L3("Tugmalar o'zini sanayapti, tepada esa hali 100!", 'Кнопки считают каждая своё, а вверху всё ещё 100!', 'Each button counts its own coins, but the top still says 100!'),
    done: L3("Tushundim: bolaning holati otaga ko'rinmaydi. Tangalar bitta, App'da bo'lishi kerak. App bolaga funksiyani props bilan beradi, bola uni narx bilan chaqiradi. To'rtta topshiriq bor.",
      'Понял: состояние ребёнка родителю не видно. Монеты должны быть одни — в App. App передаёт ребёнку функцию через props, а ребёнок вызывает её с ценой. Впереди четыре задания.',
      'Got it: a child’s state is invisible to the parent. There should be one set of coins, in App. App passes the child a function through props, and the child calls it with the price. Four tasks ahead.'),
    ask: L3("«Ishga tushirish»ni bosing", 'Нажми «Запустить»', 'Tap “Run”'),
    askDone: L3("Funksiyani pastga, narxni yuqoriga", 'Функцию вниз, цену наверх', 'The function goes down, the price goes up')
  },
  t1: {
    eyebrow: L3("Funksiya props'da", 'Функция в props', 'Function in props'),
    say: L3("Boshladik! Endi tangalar App'da, buy funksiyasi ham. Tugma onBuy'ni kutyapti. BuyButton tegiga buy funksiyasini onBuy nomi bilan bering. Oyna Qilichni bosadi.",
      'Начнём! Теперь монеты в App, и функция buy тоже. Кнопка ждёт onBuy. Передай тегу BuyButton функцию buy под именем onBuy. Окно нажмёт «Меч».',
      'Let’s start! Now the coins live in App, and so does buy. The button expects onBuy. Pass the buy function to the BuyButton tag under the name onBuy. The window will click Sword.'),
    ask: L3("Tegga onBuy'ni bering", 'Передай тегу onBuy', 'Give the tag onBuy'),
    ok: L3("A'lo! Tepada 50!", 'Супер! Вверху 50!', 'Super! The top shows 50!'),
    hints: [
      L3("Atribut nomi onBuy, qiymati App'dagi funksiya.", 'Имя атрибута — onBuy, значение — функция из App.', 'The attribute name is onBuy; the value is App’s function.'),
      L3("onBuy, teng, jingalak qavsda buy, qavssiz.", 'onBuy, равно, в фигурных скобках buy, без круглых скобок.', 'onBuy, equals, buy in curly braces, without round brackets.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    silent: L3("Bosilganda qizil yozuv: tugma onBuy'ni chaqirdi, lekin tegga onBuy berilmagan. Atribut nomi onBuy bo'lsin.", 'При нажатии красная строка: кнопка вызвала onBuy, а тегу onBuy не передали. Пусть атрибут называется onBuy.', 'A red line on click: the button called onBuy, but the tag wasn’t given onBuy. Name the attribute onBuy.'),
    drill: L3("qalqon tugmasiga ham onBuy bering", 'дай onBuy и кнопке щита', 'give the shield button onBuy too'),
    drillNo: L3("Hali emas: onBuy, teng, qavsda buy.", 'Пока нет: onBuy, равно, в скобках buy.', 'Not yet: onBuy, equals, buy in braces.')
  },
  t2: {
    eyebrow: L3("Yuqoriga", 'Наверх', 'Upwards'),
    say: L3("Funksiya pastga tushdi! Endi tugma ichida uni chaqiring va narxni yuboring. Oyna Qilich va Qalqonni bosadi: 100 dan 20 qolishi kerak.",
      'Функция спустилась вниз! Теперь вызови её внутри кнопки и отправь цену. Окно нажмёт «Меч» и «Щит»: из 100 должно остаться 20.',
      'The function came down! Now call it inside the button and send the price. The window clicks Sword and Shield: 20 should remain out of 100.'),
    ask: L3("Strelkada onBuy'ni narx bilan chaqiring", 'Вызови в стрелке onBuy с ценой', 'Call onBuy with the price in the arrow'),
    ok: L3("Mana shunday! Narx yuqoriga ketdi!", 'Именно так! Цена ушла наверх!', 'Just like that! The price went up!'),
    hints: [
      L3("Tugma buy'ni ko'rmaydi, faqat o'z props'ini.", 'Кнопка не видит buy, только свои props.', 'The button can’t see buy, only its own props.'),
      L3("onBuy, qavsda price.", 'onBuy, в скобках price.', 'onBuy, with price in brackets.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    silent: L3("Bosildi, lekin tepada 100: funksiya chaqirilmadi. Oxiriga qavs va narx kerak.", 'Нажали, а вверху 100: функцию не вызвали. В конце нужны скобки и цена.', 'It was clicked, but the top shows 100: the function wasn’t called. It needs brackets and the price.'),
    noPrice: L3("Tepada NaN: funksiya narxsiz chaqirildi. Qavsga price'ni yozing.", 'Вверху NaN: функцию вызвали без цены. Впиши в скобки price.', 'The top shows NaN: the function was called without a price. Put price in the brackets.'),
    fixed: L3("Narx qo'lda yozilgan: har tugma o'z price'ini yuborsin.", 'Цена вписана руками: пусть каждая кнопка отправляет свой price.', 'The price is typed by hand: let each button send its own price.'),
    drill: L3("bu kalit tugmasining onClick'ini butun yozing", 'напиши onClick кнопки ключа целиком', 'write the key button’s whole onClick'),
    drillNo: L3("Hali emas: strelka, onBuy, qavsda price.", 'Пока нет: стрелка, onBuy, в скобках price.', 'Not yet: an arrow, onBuy, price in brackets.')
  },
  t3: {
    eyebrow: L3("Tuzatish", 'Починка', 'Fix'),
    say: L3("Narx yuqoriga ketyapti! Bu yerda esa sahifa oppoq. Ikki joyda adashibman: tegda va tugma ichida. Tuzating: 20 qolsin.",
      'Цена идёт наверх! А здесь страница белая. Я ошибся в двух местах: в теге и внутри кнопки. Почини: должно остаться 20.',
      'The price goes up! But here the page is white. I made two mistakes: in a tag and inside the button. Fix them so 20 remains.'),
    ask: L3("Ikki joyni tuzating", 'Почини два места', 'Fix two places'),
    ok: L3("Ajoyib! Umumiy hamyon ishlayapti!", 'Класс! Общий кошелёк работает!', 'Awesome! The shared wallet works!'),
    hints: [
      L3("Qalqon tegida buy qavs bilan berilgan. Tugma ichida esa strelka onBuy'ni chaqirmayapti.", 'В теге щита buy передан со скобками. А внутри кнопки стрелка не вызывает onBuy.', 'The shield tag passes buy with brackets. And inside the button, the arrow doesn’t call onBuy.'),
      L3("Tegda onBuy'ga buy qavssiz, tugmada onBuy, qavsda price.", 'В теге onBuy — buy без скобок, в кнопке onBuy и в скобках price.', 'In the tag onBuy gets buy without brackets; in the button, onBuy with price in brackets.'),
      L3("Namunada ikkala joy.", 'В образце оба места.', 'The example shows both places.')
    ],
    silent: L3("Sahifa ochildi, lekin bosilganda tepada 100: tugma onBuy'ni chaqirmayapti.", 'Страница открылась, но после нажатий вверху 100: кнопка не вызывает onBuy.', 'The page opened, but after the clicks the top shows 100: the button doesn’t call onBuy.'),
    drill: L3("bu yerda strelka yo'q", 'здесь нет стрелки', 'there’s no arrow here'),
    drillNo: L3("Hali emas: onClick'ga strelka.", 'Пока нет: в onClick стрелку.', 'Not yet: an arrow in onClick.')
  },
  t4: {
    eyebrow: L3("Do'kon", 'Лавка', 'Shop'),
    say: L3("Eng qizig'i qoldi! BuyButton tayyor. Endi App'ni yozing: 100 tangali holat, narxni ayiradigan buy va uchta tugma: Qilich 40, Qalqon 30, Kalit 20. Oyna uchalasini bosadi, men yashirincha boshqa narxlarni ham sinayman.",
      'Осталось самое интересное! BuyButton готов. Теперь напиши App: состояние на 100 монет, buy, который вычитает цену, и три кнопки: Меч 40, Щит 30, Ключ 20. Окно нажмёт все три, а я тайно проверю другие цены.',
      'The best part is left! BuyButton is ready. Now write App: a 100-coin state, a buy that subtracts the price, and three buttons: Sword 40, Shield 30, Key 20. The window clicks all three, and I’ll secretly try other prices.'),
    ask: L3("App'ni yozing", 'Напиши App', 'Write App'),
    ok: L3("Qoyil qoldim! Uchta xarid, bitta hamyon!", 'Вот это работа! Три покупки, один кошелёк!', 'Wow, great work! Three purchases, one wallet!'),
    hints: [
      L3("App: holat, buy, keyin tangalar va uchta BuyButton.", 'App: состояние, buy, потом монеты и три BuyButton.', 'App: the state, buy, then the coins and three BuyButtons.'),
      L3("Har tegda text, price va onBuy'ga buy.", 'У каждого тега text, price и onBuy с buy.', 'Each tag gets text, price and onBuy with buy.'),
      L3("Namunani to'ldiring.", 'Дополни образец.', 'Fill in the example.')
    ],
    buttons: L3("Oyna uchta tugmani topmadi: yozuvlari Qilich, Qalqon va Kalit bo'lgan uchta BuyButton kerak.", 'Окно не нашло три кнопки: нужны три BuyButton с надписями «Меч», «Щит» и «Ключ».', 'The window couldn’t find three buttons: you need three BuyButtons labelled Sword, Shield and Key.'),
    show: L3("Tepada tangalar ko'rinmayapti: tanga so'zi, ikki nuqta va coins.", 'Вверху не видно монет: слово монет, двоеточие и coins.', 'The coins aren’t shown at the top: the coins word, a colon and coins.'),
    silent: L3("Bosilganda qizil yozuv: teglarga onBuy berilmagan. Har tegga onBuy'ga buy bering.", 'При нажатии красная строка: тегам не передали onBuy. Дай каждому тегу onBuy с buy.', 'A red line on click: the tags weren’t given onBuy. Give each tag onBuy with buy.'),
    prices: L3("Uch xariddan keyin 10 emas: narxlar 40, 30, 20 bo'lsin.", 'После трёх покупок не 10: цены должны быть 40, 30, 20.', 'After three purchases it isn’t 10: the prices should be 40, 30, 20.'),
    byHand: L3("Boshqa narxlarda hisob eskicha qoldi: buy narxni props'dan olsin.", 'С другими ценами расчёт остался прежним: пусть buy берёт цену из props.', 'With other prices the total stayed the same: let buy take the price from props.'),
    extra: L3("Ishlayapti, lekin useState bittadan ko'p: tangalar faqat App'da.", 'Работает, но useState больше одного: монеты только в App.', 'It works, but there’s more than one useState: the coins live only in App.')
  },
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Hamyoningiz umumiy!", 'Твой кошелёк общий!', 'Your wallet is shared!') },
      { k: 'a', text: L3("Holat umumiy otada turadi.", 'Состояние живёт у общего родителя.', 'State lives in the shared parent.') },
      { k: 'b', text: L3("Ota bolaga funksiyani props bilan beradi.", 'Родитель передаёт ребёнку функцию через props.', 'The parent passes the child a function through props.') },
      { k: 'c', text: L3("Bola uni qiymat bilan chaqiradi: qiymat yuqoriga ketadi.", 'Ребёнок вызывает её со значением, и значение уходит наверх.', 'The child calls it with a value, and the value goes up.') },
      { k: null, text: L3("Keyingi darsda formalar bilan ishlaymiz. Ko'rishguncha!", 'На следующем уроке поработаем с формами. До встречи!', 'Next lesson we’ll work with forms. See you!') }
    ],
    roles: {
      a: L3("App: useState", 'App: useState', 'App: useState'),
      b: L3("onBuy={buy}", 'onBuy={buy}', 'onBuy={buy}'),
      c: L3("onBuy(price)", 'onBuy(price)', 'onBuy(price)')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
};
