// =============================================================================
// ===== ПРАКТИКА 4 · «Qahramon ma'lumotlari» · к теме 4 «Данные в JSX» =====
// ЗАМЫСЕЛ (21.12.2026). Коди пишет в заголовок name без фигурных скобок — на странице слово «name». Ученик: коробка name
// в фигурных скобках (рамка; скрытый прогон с другим именем) → выражение hero.power * 2 (рамка; скрытый прогон с другой
// силой) → почини src="{hero.photo}" и hero.Name → своя карточка героя: имя, картинка и сила из объекта (скрытый прогон —
// другой герой: число и имя, вписанные руками, не пройдут).
// =============================================================================
const META = {
  lessonId: 'react-03p-dannye-v-jsx',
  module: 'react-m1',
  lessonTitle: { uz: "4-amaliyot. Qahramon ma'lumotlari", ru: 'Практика 4. Данные героя', en: 'Practice 4. Hero data' }
};
const P4 = {
  power: L3("Kuch", 'Сила', 'Power'),
  lives: L3("Jon", 'Жизни', 'Lives'),
  double: L3("Ikki baravar kuch", 'Двойная сила', 'Double power')
};
const HERO4 = 'const hero = { name: "Kodi", power: 90, photo: "kodi.png" };';
const A4 = (decl, body) => rpApp({ decl, body }).join('\n');

const PR = {
  file: 'App.jsx',
  next: L3("Komponentlar", 'Компоненты', 'Components'),
  tabs: [
    { ico: 'doc', c: '#7C5CFA', name: L3("Ism", 'Имя', 'Name') },
    { ico: 'star', c: '#F59E0B', name: L3("Hisob", 'Расчёт', 'Math') },
    { ico: 'key', c: '#0FA38E', name: L3("Tuzatish", 'Починка', 'Fix') },
    { ico: 'heart', c: '#FA4F28', name: L3("Qahramon", 'Герой', 'Hero') }
  ],
  hook: { code: (pk) => rpApp({ decl: ['const name = "Kodi";', 'const power = 90;'], body: ['<h2>name</h2>', '<p>' + pk(P4.power) + ': power</p>'] }), okHook: true },
  own: () => ({ pre: ['function App() {', '  const hero = { name: "Zap", power: 75, photo: "zap.png" };', '  return ('], post: ['  );', '}', '', RP_ED + 'App;'] }),
  ownDefault: (pk) => ['    <div>', '      <h2>{hero.name}</h2>', '      <img src={hero.photo} alt={hero.name} />', '      <p>' + pk(P4.power) + ': {hero.power}</p>', '    </div>'].join('\n'),
  tasks: [
    // З1 · {name}: скрытый прогон с другим именем.
    (pk) => {
      const code = (v) => A4(['const name = "Kodi";'], ['<h2>{' + v + '}</h2>']);
      return rpTask(1, {
        kind: 'slot-braces-name', code0: code(''), answer: code('name'), ph: L3("quti nomi", 'имя коробки', 'box name'),
        goal: (R) => (R.clean && R.texts('h2')[0] === 'Kodi' && R.with([['name = "Kodi"', 'name = "Robo"']]).texts('h2')[0] === 'Robo' ? null : false),
        why: (R) => {
          if (R.ok && R.texts('h2')[0] === 'name') return C.t1.quoted;
          if (R.ok && R.texts('h2')[0] === 'Kodi') return C.t1.byHand;
          return null;
        },
        probe: [['"name"', 'quoted'], ['"Kodi"', 'byHand'], ['Name', 'FB.notDefined']],
        sample: ['<h2>{name}</h2>'],
        drill: (() => {
          const dc = (v) => A4(['const power = 90;'], ['<p>' + pk(P4.power) + ': {' + v + '}</p>']);
          return { code0: dc(''), answer: dc('power'), goal: (R) => (R.clean && R.p(': 90') && R.with([['= 90', '= 40']]).p(': 40') ? null : C.t1.drillNo) };
        })()
      });
    },
    // З2 · выражение: двойная сила героя.
    (pk) => {
      const code = (v) => A4([HERO4], ['<h2>{hero.name}</h2>', '<p>' + pk(P4.double) + ': {' + v + '}</p>']);
      const at = (R) => (R.texts('p')[0] || '').split(':').pop().trim();
      return rpTask(2, {
        kind: 'slot-expression', code0: code(''), answer: code('hero.power * 2'), ph: L3("ifoda", 'выражение', 'expression'),
        goal: (R) => (R.clean && at(R) === '180' && at(R.with([['power: 90', 'power: 75']])) === '150' ? null : false),
        why: (R) => {
          if (!R.ok) return null;
          if (at(R) === '90') return C.t2.single;
          if (at(R) === '180') return C.t2.byHand;
          if (at(R) === 'NaN') return C.t2.nan;
          return null;
        },
        probe: [['hero.power', 'single'], ['180', 'byHand'], ['hero.Power * 2', 'nan'], ['hero', 'FB.objChild']],
        sample: ['<p>' + pk(P4.double) + ': {hero.power * 2}</p>'],
        drill: (() => {
          const dc = (v) => A4([HERO4], ['<h2>{' + v + '}</h2>']);
          return { code0: dc(''), answer: dc('hero.name'), goal: (R) => (R.clean && R.texts('h2')[0] === 'Kodi' && R.with([['name: "Kodi"', 'name: "Zap"']]).texts('h2')[0] === 'Zap' ? null : C.t2.drillNo) };
        })()
      });
    },
    // З3 · почини: src в кавычках и hero.Name с большой буквы.
    (pk) => {
      const b = (src, nm) => A4([HERO4], ['<h2>{' + nm + '}</h2>', '<img src=' + src + ' alt={hero.name} />', '<p>' + pk(P4.power) + ': {hero.power}</p>']);
      return rpTask(3, {
        kind: 'fix-data', show0: true, code0: b('"{hero.photo}"', 'hero.Name'), answer: b('{hero.photo}', 'hero.name'),
        goal: (R) => (R.clean && R.h('src="kodi.png"') && R.texts('h2')[0] === 'Kodi' ? null : false),
        why: (R) => {
          if (!R.ok) return null;
          if (R.h('src="{hero.photo}"')) return C.t3.src;
          if (!R.texts('h2')[0]) return C.t3.name;
          return null;
        },
        probe: [[b('{hero.photo}', 'hero.Name'), 'name'], [b('"{hero.photo}"', 'hero.name'), 'src']],
        sample: ['<h2>{hero.name}</h2>', '<img src={hero.photo} alt={hero.name} />'],
        drill: (() => {
          const d = (x) => A4([HERO4], ['<h2>{hero.name}</h2>', '<p>' + pk(P4.power) + ': {' + x + '}</p>']);
          return { show0: true, code0: d('hero'), answer: d('hero.power'), goal: (R) => (R.clean && R.p(': 90') ? null : C.t3.drillNo) };
        })()
      });
    },
    // З4 · своя карточка героя из объекта (скрытый прогон — другой герой).
    (pk, store) => {
      const own = PR.own(pk);
      const other = [['name: "Zap"', 'name: "Bulut"'], ['power: 75', 'power: 60'], ['photo: "zap.png"', 'photo: "bulut.png"']];
      return rpTask(4, {
        kind: 'own-hero-data', big: true, pre: own.pre, post: own.post, code0: '', answer: PR.ownDefault(pk),
        list: [
          { t: L3("ism obyektdan", 'имя из объекта', 'the name comes from the object'), ok: (R) => R.ok && R.p('Zap') && R.with(other).p('Bulut') },
          { t: L3("rasm obyektdan", 'картинка из объекта', 'the picture comes from the object'), ok: (R) => R.ok && R.h('src="zap.png"') && R.with(other).h('src="bulut.png"') },
          { t: L3("kuch obyektdan", 'сила из объекта', 'the power comes from the object'), ok: (R) => R.ok && R.p('75') && R.with(other).p('60') },
          { t: L3("konsol toza", 'консоль чистая', 'the console is clean'), ok: (R) => R.clean }
        ],
        goal: (R) => {
          if (!R.ok) return false;
          const O = R.with(other);
          if (!R.p('Zap')) return C.t4.name;
          if (!O.p('Bulut')) return C.t4.byHand;
          if (!R.h('src="zap.png"')) return R.n('img') ? C.t4.src : C.t4.noImg;
          if (!O.h('src="bulut.png"')) return C.t4.byHand;
          if (!R.p('75')) return C.t4.power;
          if (!O.p('60')) return C.t4.byHand;
          return R.clean ? null : false;
        },
        probe: [['    <div>\n      <h2>Zap</h2>\n      <img src={hero.photo} alt="Zap" />\n      <p>{hero.power}</p>\n    </div>', 'byHand'], ['    <div>\n      <h2>{hero.name}</h2>\n      <p>{hero.power}</p>\n    </div>', 'noImg']],
        sample: ['    <div>', '      <h2>{hero.name}</h2>', '      <img src={hero.photo} … />', '      <p>…: {hero.power}</p>', '    </div>'],
        onSolved: (st) => store.set('myCode', st.code.replace(/\s+$/, ''))
      });
    }
  ]
};

const C = {
  s1: {
    eyebrow: L3("Ma'lumotlar", 'Данные', 'Data'),
    say: L3("Salom! Qahramon ismi name qutisida, kuchi power qutisida. Ularni sarlavha va matnga yozdim. Ishga tushiring-chi, Kodi va 90 chiqarkin!",
      'Привет! Имя героя лежит в коробке name, сила — в коробке power. Я написал их в заголовок и текст. Запусти, сейчас выйдут Kodi и 90!',
      'Hi! The hero’s name is in the name box and the power is in the power box. I wrote them into the heading and the text. Run it, Kodi and 90 should appear!'),
    broke: L3("Qiziq, sahifada name va power so'zlari chiqdi!", 'Странно, на странице слова name и power!', 'Strange, the page shows the words name and power!'),
    done: L3("Tushundim: React teglar orasidagi so'zni oddiy matn deb o'qiydi. Qutidagi qiymat kerak bo'lsa, nom jingalak qavs ichiga yoziladi. Qavs ichida hisob ham qilsa bo'ladi. Shuni to'rtta topshiriqda mashq qilamiz.",
      'Понял: слово между тегами React читает как обычный текст. Если нужно значение из коробки, имя пишут в фигурных скобках. В скобках можно и считать. Потренируем это в четырёх заданиях.',
      'Got it: React reads a word between tags as plain text. To get the value from a box, the name goes in curly braces. You can even do math inside the braces. Let’s practise in four tasks.'),
    ask: L3("«Ishga tushirish»ni bosing", 'Нажми «Запустить»', 'Tap “Run”'),
    askDone: L3("Ma'lumotni jingalak qavs bilan qo'yamiz", 'Ставим данные в фигурных скобках', 'Let’s put data in with curly braces')
  },
  t1: {
    eyebrow: L3("Ism", 'Имя', 'Name'),
    say: L3("Birinchi topshiriq! Sarlavhada jingalak qavs tayyor turibdi. Ichiga qutining nomini yozing: sahifada ism chiqsin. Keyin men qutiga boshqa ism solib tekshiraman.",
      'Первое задание! В заголовке уже стоят фигурные скобки. Впиши в них имя коробки: пусть на странице выйдет имя. Потом я положу в коробку другое имя и проверю.',
      'First task! The heading already has curly braces. Type the box name inside: let the page show the name. Then I’ll put another name in the box and check.'),
    ask: L3("Qavsga quti nomini yozing", 'Впиши в скобки имя коробки', 'Type the box name in the braces'),
    ok: L3("Mana shunday! Ism qutidan chiqdi!", 'Именно так! Имя пришло из коробки!', 'Just like that! The name came from the box!'),
    hints: [
      L3("Ism qaysi qutida turibdi? Yuqoridagi const qatoriga qarang.", 'В какой коробке лежит имя? Посмотри на строку const выше.', 'Which box holds the name? Look at the const line above.'),
      L3("Qutining nomi name, qo'shtirnoqsiz.", 'Имя коробки — name, без кавычек.', 'The box is called name, without quotes.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    quoted: L3("Qo'shtirnoq ichida bu oddiy matn bo'lib qoladi. Quti nomini qo'shtirnoqsiz yozing.", 'В кавычках это просто текст. Напиши имя коробки без кавычек.', 'In quotes it’s just text. Write the box name without quotes.'),
    byHand: L3("Kodi chiqdi, lekin qo'lda yozilgan. Qutiga boshqa ism solsam, sahifa o'zgarmaydi. Quti nomini yozing.", 'Kodi вышел, но вписан руками. Положу в коробку другое имя — страница не поменяется. Напиши имя коробки.', 'Kodi appeared, but typed by hand. If I put another name in the box, the page won’t change. Write the box name.'),
    drill: L3("kuchni power qutisidan chiqaring", 'выведи силу из коробки power', 'show the power from the power box'),
    drillNo: L3("Hali emas: qavs ichida quti nomi power.", 'Пока нет: в скобках имя коробки power.', 'Not yet: the box name power goes in the braces.')
  },
  t2: {
    eyebrow: L3("Hisob", 'Расчёт', 'Math'),
    say: L3("Endi hero obyekti bor: ism, kuch va rasm. Kodi sehrli ichimlik ichdi, kuchi ikki baravar oshdi! Qavs ichida hero kuchini ikkiga ko'paytiring.",
      'Теперь есть объект hero: имя, сила и картинка. Коди выпил волшебное зелье, и сила выросла вдвое! В скобках умножь силу hero на два.',
      'Now there’s a hero object: name, power and picture. Kodi drank a magic potion and his power doubled! In the braces, multiply the hero’s power by two.'),
    ask: L3("Qavsda kuchni ikkiga ko'paytiring", 'Умножь в скобках силу на два', 'Multiply the power by two in the braces'),
    ok: L3("Ajoyib! 180 qavs ichida hisoblandi!", 'Класс! 180 посчитано прямо в скобках!', 'Awesome! 180 was calculated right in the braces!'),
    hints: [
      L3("Kuch obyekt ichida: hero, nuqta, power.", 'Сила внутри объекта: hero, точка, power.', 'The power is inside the object: hero, dot, power.'),
      L3("hero nuqta power, keyin yulduzcha va ikki.", 'hero точка power, потом звёздочка и два.', 'hero dot power, then a star and two.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    single: L3("Bu kuchning o'zi. Uni ikkiga ko'paytiring: yulduzcha va ikki.", 'Это сама сила. Умножь её на два: звёздочка и два.', 'That’s the power itself. Multiply it by two: a star and two.'),
    byHand: L3("180 to'g'ri, lekin qo'lda hisoblangan. Kuch o'zgarsa, son eskirib qoladi. Qavsda hero kuchidan hisoblang.", '180 верно, но посчитано вручную. Поменяется сила — число устареет. Считай в скобках от силы hero.', '180 is right, but you calculated it by hand. If the power changes, the number gets stale. Calculate it from the hero’s power in the braces.'),
    nan: L3("Sahifada NaN: bunday xususiyat yo'q, shuning uchun son chiqmadi. power kichik harflar bilan.", 'На странице NaN: такого свойства нет, поэтому числа не вышло. power маленькими буквами.', 'The page shows NaN: there’s no such property, so no number came out. power is lowercase.'),
    drill: L3("sarlavhaga hero ismini chiqaring", 'выведи в заголовок имя hero', 'show the hero’s name in the heading'),
    drillNo: L3("Hali emas: hero, nuqta, name.", 'Пока нет: hero, точка, name.', 'Not yet: hero, dot, name.')
  },
  t3: {
    eyebrow: L3("Tuzatish", 'Починка', 'Fix'),
    say: L3("Hisob ishlayapti! Bu kartochkada esa rasm buzilgan, sarlavha bo'm-bo'sh. Ikki joyda adashibman. Topib tuzating.",
      'Расчёт работает! А в этой карточке картинка сломана и заголовок пустой. Я ошибся в двух местах. Найди и почини.',
      'The math works! But in this card the picture is broken and the heading is empty. I made two mistakes. Find and fix them.'),
    ask: L3("Rasm va sarlavhani tuzating", 'Почини картинку и заголовок', 'Fix the picture and the heading'),
    ok: L3("A'lo! Rasm ham, ism ham joyida!", 'Супер! И картинка, и имя на месте!', 'Super! The picture and the name are both in place!'),
    hints: [
      L3("Rasmning src atributiga qarang: qavs qo'shtirnoq ichida turibdi. Sarlavhada esa harf katta.", 'Посмотри на src картинки: скобки стоят внутри кавычек. А в заголовке большая буква.', 'Look at the picture’s src: the braces are inside quotes. And the heading has a capital letter.'),
      L3("src'dan qo'shtirnoqlarni olib tashlang, Name'ni name qiling.", 'Убери кавычки у src, а Name сделай name.', 'Remove the quotes around src, and change Name to name.'),
      L3("Namunada ikkala qator.", 'В образце обе строки.', 'The example shows both lines.')
    ],
    src: L3("Rasm hali buzilgan: qo'shtirnoq ichidagi qavs oddiy matn. src'ga qavsni qo'shtirnoqsiz bering.", 'Картинка всё ещё сломана: скобки в кавычках — просто текст. Дай src скобки без кавычек.', 'The picture is still broken: braces inside quotes are just text. Give src the braces without quotes.'),
    name: L3("Sarlavha hali bo'sh: obyektda Name yo'q, name bor. Harflarni tekshiring.", 'Заголовок всё ещё пустой: в объекте нет Name, есть name. Проверь буквы.', 'The heading is still empty: the object has name, not Name. Check the letters.'),
    drill: L3("bu yerda butun obyekt sahifaga qo'yilgan", 'здесь на страницу поставлен весь объект', 'here the whole object is put on the page'),
    drillNo: L3("Hali emas: obyektdan bitta xususiyatni oling, power.", 'Пока нет: возьми из объекта одно свойство, power.', 'Not yet: take one property from the object, power.')
  },
  t4: {
    eyebrow: L3("Qahramon", 'Герой', 'Hero'),
    say: L3("Oxirgi topshiriq! Endi Zap qahramonining kartochkasini yozing: ism, rasm va kuch. Hammasi hero obyektidan olinsin. Keyin men obyektga boshqa qahramonni solib tekshiraman.",
      'Последнее задание! Теперь напиши карточку героя Zap: имя, картинка и сила. Всё берётся из объекта hero. Потом я положу в объект другого героя и проверю.',
      'The last task! Now write the card for the hero Zap: name, picture and power. Everything comes from the hero object. Then I’ll put another hero into the object and check.'),
    ask: L3("Zap kartochkasini obyektdan yozing", 'Напиши карточку Zap из объекта', 'Write Zap’s card from the object'),
    ok: L3("Ura! Kartochka obyektdan yasaldi!", 'Ура! Карточка собрана из объекта!', 'Hooray! The card is built from the object!'),
    hints: [
      L3("Uch narsa kerak: h2'da ism, img'da rasm, p'da kuch. Hammasi hero nuqta bilan.", 'Нужно три вещи: имя в h2, картинка в img, сила в p. Всё через hero с точкой.', 'You need three things: the name in h2, the picture in img, the power in p. All through hero with a dot.'),
      L3("div ichida: h2'da hero.name, img'da src hero.photo, p'da hero.power.", 'В div: h2 с hero.name, img с src hero.photo, p с hero.power.', 'Inside a div: h2 with hero.name, img with src hero.photo, p with hero.power.'),
      L3("Namunani to'ldiring.", 'Дополни образец.', 'Fill in the example.')
    ],
    name: L3("Ism chiqmadi: h2'ga hero ismini qavs bilan yozing.", 'Имени нет: напиши в h2 имя hero в скобках.', 'No name yet: write the hero’s name in braces in h2.'),
    noImg: L3("Rasm yo'q: img tegi kerak, src obyektdan.", 'Нет картинки: нужен тег img, src — из объекта.', 'No picture: you need an img tag with src from the object.'),
    src: L3("Rasm bor, lekin fayli boshqa: src'ga hero rasmini qavs bilan bering.", 'Картинка есть, но файл не тот: дай src картинку hero в скобках.', 'There’s a picture, but the wrong file: give src the hero’s photo in braces.'),
    power: L3("Kuch chiqmadi: p'ga hero kuchini qavs bilan yozing.", 'Силы нет: напиши в p силу hero в скобках.', 'No power yet: write the hero’s power in braces in p.'),
    byHand: L3("Zap uchun to'g'ri, lekin boshqa qahramonda eski qiymat qoldi: nimadir qo'lda yozilgan. Hammasini obyektdan oling.", 'Для Zap верно, но у другого героя осталось старое: что-то вписано руками. Бери всё из объекта.', 'Right for Zap, but another hero kept the old value: something is typed by hand. Take everything from the object.')
  },
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Kartochkangiz ma'lumotdan yasalgan!", 'Твоя карточка собрана из данных!', 'Your card is built from data!') },
      { k: 'a', text: L3("Qutidagi qiymat jingalak qavsda chiqadi.", 'Значение из коробки выходит в фигурных скобках.', 'A box value shows up in curly braces.') },
      { k: 'b', text: L3("Qavs ichida hisob ham qilsa bo'ladi.", 'В скобках можно и считать.', 'You can do math inside the braces.') },
      { k: 'c', text: L3("Atributga ham qavs, qo'shtirnoqsiz.", 'Атрибуту тоже скобки, без кавычек.', 'Attributes get braces too, without quotes.') },
      { k: null, text: L3("Keyingi darsda o'z komponentlarimizni yasaymiz. Ko'rishguncha!", 'На следующем уроке сделаем свои компоненты. До встречи!', 'Next lesson we’ll make our own components. See you!') }
    ],
    roles: {
      a: L3("{hero.name}", '{hero.name}', '{hero.name}'),
      b: L3("{hero.power * 2}", '{hero.power * 2}', '{hero.power * 2}'),
      c: L3("src={hero.photo}", 'src={hero.photo}', 'src={hero.photo}')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
};
