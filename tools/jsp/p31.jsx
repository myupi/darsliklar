// @jsp-dom
// =============================================================================
// ===== ПРАКТИКА 31 · «Anketa qorovuli» · к теме 31 «Простая проверка формы» =====
// ЗАМЫСЕЛ (10.12.2026). Анкета турнира принимает пустое имя: «Qabul qilindi: » без имени. Ученик: пустая строка "" в условии
// (рамка; полоса «Sinov» жмёт «Yuborish» с пустым полем) → length в проверке короткого ника (рамка; «Al») → почини
// form.value (у анкеты нет value — проверка не срабатывает никогда; доп. — nameInp.length без value) → своя проверка заказа
// в кафе: пусто — «Taom yozing», иначе заказ и пустое поле (скрытая серия с другим блюдом).
// =============================================================================
const META = {
  lessonId: 'javascript-17p2-formy',
  module: 'javascript-m1-osnovy',
  lessonTitle: { uz: "31-amaliyot. Anketa qorovuli", ru: 'Практика 31. Сторож анкеты', en: 'Practice 31. The form guard' }
};
const P31 = {
  title: L3("Turnir", 'Турнир', 'Tournament'),
  name: L3("Laqab:", 'Ник:', 'Nickname:'),
  ph: L3("Laqabingiz", 'Твой ник', 'Your nickname'),
  send: L3("Yuborish", 'Отправить', 'Send'),
  wait: L3("Anketani to'ldiring", 'Заполни анкету', 'Fill in the form'),
  got: L3("Qabul qilindi: ", 'Принято: ', 'Received: '),
  empty: L3("Laqab yozing!", 'Напиши ник!', 'Type a nickname!'),
  short: L3("Laqab juda qisqa!", 'Ник слишком короткий!', 'The nickname is too short!'),
  cafe: L3("Kodi kafesi", 'Кафе Коди', 'Kodi Café'),
  dish: L3("Taom:", 'Блюдо:', 'Dish:'),
  dishPh: L3("Masalan, osh", 'Например, плов', 'For example, pizza'),
  order: L3("Buyurtma berish", 'Заказать', 'Order'),
  none: L3("Buyurtma yo'q", 'Заказа нет', 'No order'),
  yours: L3("Buyurtmangiz: ", 'Твой заказ: ', 'Your order: '),
  noDish: L3("Taom yozing!", 'Напиши блюдо!', 'Type a dish!')
};
const FORM = (pk) => ['<h1>' + pk(P31.title) + '</h1>', '<form id="form">', '  <label>' + pk(P31.name) + '</label>', '  <input id="nick" placeholder="' + pk(P31.ph) + '">', '  <button id="send">' + pk(P31.send) + '</button>', '</form>', '<p id="msg">' + pk(P31.wait) + '</p>'];
const CAFE = (pk) => ['<h1>' + pk(P31.cafe) + '</h1>', '<form id="order">', '  <label>' + pk(P31.dish) + '</label>', '  <input id="dish" placeholder="' + pk(P31.dishPh) + '">', '  <button id="go">' + pk(P31.order) + '</button>', '</form>', '<p id="out">' + pk(P31.none) + '</p>'];
const Q = (n, s) => 'let ' + n + ' = document.querySelector("' + s + '");';
const SEND = (t) => (t ? [{ type: t, at: '#nick' }, { press: '#send' }] : [{ press: '#send' }]);
const HEAD = [Q('form', '#form'), Q('nick', '#nick'), Q('msg', '#msg')];
const TAIL = ['form.addEventListener("submit", check);'];
// Функция проверки: cond — условие пустоты, extra — строки else if.
const CHECK = (pk, cond, extra) => ['function check(event) {', '  event.preventDefault();', '  if (' + cond + ') {', '    msg.textContent = "' + pk(P31.empty) + '";'].concat(extra || [], ['  } else {', '    msg.textContent = "' + pk(P31.got) + '" + nick.value;', '  }', '}']);
const SHORT = (pk, v) => ['  } else if (nick.value.' + v + ' < 3) {', '    msg.textContent = "' + pk(P31.short) + '";'];

const PR = {
  file: 'script.js',
  run: jpDomRun,
  pages: {
    form: { title: P31.title, html: FORM },
    cafe: { title: P31.cafe, html: CAFE }
  },
  page: 'form',
  ownPage: 'cafe',
  ownSeries: [{ press: '#go' }],
  next: L3("Elementlar yaratamiz: createElement va append", 'Создаём элементы: createElement и append', 'Creating elements: createElement and append'),
  tabs: [
    { ico: 'shield', c: '#7C5CFA', name: L3("Bo'sh", 'Пусто', 'Empty') },
    { ico: 'key', c: '#F59E0B', name: L3("Qisqa", 'Коротко', 'Short') },
    { ico: 'doc', c: '#0FA38E', name: L3("Tuzatish", 'Починка', 'Fix') },
    { ico: 'cup', c: '#FA4F28', name: L3("Kafe", 'Кафе', 'Café') }
  ],
  hook: {
    code: (pk) => HEAD.concat(['function check(event) {', '  event.preventDefault();', '  msg.textContent = "' + pk(P31.got) + '" + nick.value;', '}'], TAIL),
    series: SEND()
  },
  ownDefault: (pk) => [Q('order', '#order'), Q('dish', '#dish'), Q('out', '#out'), 'function make(event) {', '  event.preventDefault();', '  if (dish.value === "") {', '    out.textContent = "' + pk(P31.noDish) + '";', '  } else {', '    out.textContent = "' + pk(P31.yours) + '" + dish.value;', '    dish.value = "";', '  }', '}', 'order.addEventListener("submit", make);'].join('\n'),
  tasks: [
    // З1 · пустая строка в условии: пустое поле — «Laqab yozing!», с ником — «Qabul qilindi».
    (pk) => {
      const code = (v) => HEAD.concat(CHECK(pk, 'nick.value === ' + v), TAIL).join('\n');
      const warn = pk(P31.empty);
      return jpTask(1, {
        kind: 'slot-empty', code0: code(''), answer: code('""'), ph: L3("bo'sh matn", 'пустой текст', 'empty text'),
        series: SEND(),
        wantPage: [{ sel: '#msg', text: warn }],
        goal: (R) => (!R.err && R.txt('#msg') === warn && R.act(SEND('Ali')).txt('#msg') === pk(P31.got) + 'Ali' ? null : false),
        why: (R) => {
          if (R.err) return null;
          if (R.txt('#msg') === warn) return C.t1.always;
          if (/["'`]\s+["'`]/.test(jpQuotes(R.code))) return C.t1.space;
          return C.t1.no;
        },
        sample: ['  if (nick.value === "") {'],
        drill: (() => {
          const dc = (v) => HEAD.concat(CHECK(pk, 'nick.' + v + ' === ""'), TAIL).join('\n');
          return { code0: dc(''), answer: dc('value'), series: SEND(),
            goal: (R) => (!R.err && R.txt('#msg') === warn && R.act(SEND('Ali')).txt('#msg') === pk(P31.got) + 'Ali' ? null : C.t1.drillNo) };
        })()
      });
    },
    // З2 · length в проверке короткого ника: «Al» — «Laqab juda qisqa!», «Ali» — принят.
    (pk) => {
      const code = (v) => HEAD.concat(CHECK(pk, 'nick.value === ""', SHORT(pk, v)), TAIL).join('\n');
      const warn = pk(P31.short);
      return jpTask(2, {
        kind: 'slot-length', code0: code(''), answer: code('length'), ph: L3("harflar soni", 'число букв', 'letter count'),
        series: SEND('Al'),
        wantPage: [{ sel: '#msg', text: warn }],
        goal: (R) => (!R.err && R.txt('#msg') === warn && R.act(SEND('Ali')).txt('#msg') === pk(P31.got) + 'Ali' && R.act(SEND()).txt('#msg') === pk(P31.empty) ? null : false),
        why: (R) => {
          if (R.err) return null;
          if (/\.\s*lenght\b|\.\s*Length\b/.test(R.src)) return C.t2.typo;
          if (R.txt('#msg') === pk(P31.got) + 'Al') return C.t2.pass;
          return C.t2.no;
        },
        sample: ['  } else if (nick.value.length < 3) {'],
        drill: (() => {
          const dc = (v) => HEAD.concat(CHECK(pk, 'nick.value === ""', ['  } else if (nick.value.length ' + v + ' 3) {', '    msg.textContent = "' + pk(P31.short) + '";']), TAIL).join('\n');
          return { code0: dc(''), answer: dc('<'), series: SEND('Bo'),
            goal: (R) => (!R.err && R.txt('#msg') === warn && R.act(SEND('Bek')).txt('#msg') === pk(P31.got) + 'Bek' ? null : C.t2.drillNo) };
        })()
      });
    },
    // З3 · почини form.value: у анкеты нет value, проверка никогда не срабатывает — пустое имя принимается.
    (pk) => {
      const body = (x) => HEAD.concat(CHECK(pk, x + '.value === ""'), TAIL).join('\n');
      const warn = pk(P31.empty);
      return jpTask(3, {
        kind: 'fix-form-value', show0: true, code0: body('form'), answer: body('nick'),
        series: SEND(),
        wantPage: [{ sel: '#msg', text: warn }],
        goal: (R) => (!R.err && R.txt('#msg') === warn && R.act(SEND('Lola')).txt('#msg') === pk(P31.got) + 'Lola' ? null : false),
        why: (R) => {
          if (R.err) return null;
          if (/form\.value/.test(R.src)) return C.t3.form;
          if (R.txt('#msg') === warn) return C.t3.always;
          return C.t3.no;
        },
        sample: ['  if (nick.value === "") {'],
        drill: (() => {
          const dc = (x) => HEAD.concat(CHECK(pk, 'nick.value === ""', ['  } else if (' + x + ' < 3) {', '    msg.textContent = "' + pk(P31.short) + '";']), TAIL).join('\n');
          return { show0: true, code0: dc('nick.length'), answer: dc('nick.value.length'), series: SEND('Al'),
            goal: (R) => (!R.err && R.txt('#msg') === pk(P31.short) && R.act(SEND('Ali')).txt('#msg') === pk(P31.got) + 'Ali' ? null : C.t3.drillNo) };
        })()
      });
    },
    // З4 · своя проверка заказа: пусто — «Taom yozing!», иначе заказ и пустое поле. Скрытая серия — другое блюдо.
    (pk, store) => {
      const ser = (t) => (t ? [{ type: t, at: '#dish' }, { press: '#go' }] : [{ press: '#go' }]);
      const has = (R, t) => String(R.txt('#out') || '').indexOf(t) >= 0;
      const warnOk = (R) => R.txt('#out') === pk(P31.noDish);
      return jpTask(4, {
        kind: 'own-check', big: true, page: 'cafe', series: ser(''), code0: '', answer: PR.ownDefault(pk),
        list: [
          { t: L3("anketada submit va preventDefault", 'на анкете submit и preventDefault', 'submit and preventDefault on the form'), ok: (R) => !R.err && (R.ls || []).some((l) => l.type === 'submit') && !R.reloaded },
          { t: L3("bo'sh maydon: «Taom yozing!»", 'пустое поле: «Напиши блюдо!»', 'empty field: “Type a dish!”'), ok: (R) => !R.err && warnOk(R) },
          { t: L3("taom yozilsa: buyurtma chiqdi", 'блюдо вписано: вышел заказ', 'a dish typed: the order shows'), ok: (R) => !R.err && has(R.act(ser('osh')), 'osh') && has(R.act(ser('lagmon')), 'lagmon') },
          { t: L3("buyurtmadan keyin maydon bo'sh", 'после заказа поле пустое', 'after the order the field is empty'), ok: (R) => { if (R.err) return false; const r = R.act(ser('osh')); return has(r, 'osh') && r.fval('#dish') === ''; } }
        ],
        goal: (R) => {
          if (R.err) return false;
          const L = R.ls || [];
          if (!L.length && !R.reloaded) return /addEventListener/.test(R.src) ? C.t4.called : C.t4.noListen;
          if (R.reloaded) return C.t4.reload;
          if (!warnOk(R)) return has(R, '') && /===\s*["'`]\s+["'`]/.test(jpQuotes(R.code)) ? C.t1.space : C.t4.noWarn;
          const r1 = R.act(ser('osh'));
          if (r1.txt('#out') === pk(P31.noDish)) return C.t4.always;
          if (!has(r1, 'osh')) return /\.value/.test(R.src) ? C.t4.noOut : C.t4.noValue;
          if (!has(R.act(ser('lagmon')), 'lagmon')) return C.t4.byHand;
          if (r1.fval('#dish') !== '') return C.t4.noClear;
          return null;
        },
        sample: ['  if (dish.value === "") {', '    out.textContent = "' + pk(P31.noDish) + '";', '  } else {', '    ...', '  }'],
        onSolved: (st) => store.set('myCode', st.code.trim())
      });
    }
  ]
};

const C = {
  s1: {
    eyebrow: L3("Anketa", 'Анкета', 'Form'),
    say: L3("Salom! Turnir anketasi endi javobni yo'qotmaydi. Lekin bir muammo bor: laqab yozmasdan «Yuborish»ni bossa ham, anketa qabul qilinadi. Ishga tushiring, men bo'sh anketani yuboraman!",
      'Привет! Анкета турнира больше не теряет ответ. Но есть беда: если нажать «Отправить» без ника, анкету всё равно принимают. Запусти, а я отправлю пустую анкету!',
      'Hi! The tournament form no longer loses the answer. But there’s a problem: even if you click “Send” without a nickname, the form is accepted. Run it, and I’ll send an empty form!'),
    broke: L3("«Qabul qilindi», lekin laqab yo'q!", '«Принято», а ника нет!', '“Received”, but there’s no nickname!'),
    done: L3("Tushundim: funksiya maydonga qaramasdan hammasini qabul qilyapti. Qorovul kerak: if bilan maydon bo'shmi, laqab qisqami, tekshiramiz va xabarni msg ga yozamiz. To'rtta topshiriqda sinaymiz.",
      'Понял: функция принимает всё подряд, не глядя в поле. Нужен сторож: через if проверим, пустое ли поле и не короткий ли ник, и напишем сообщение в msg. Проверим в четырёх заданиях.',
      'Got it: the function accepts everything without looking at the field. We need a guard: with if we’ll check whether the field is empty and whether the nickname is short, and write a message into msg. Let’s try it in four tasks.'),
    ask: L3("«Ishga tushirish»ni bosing", 'Нажми «Запустить»', 'Tap “Run”'),
    askDone: L3("Qorovul qo'yamiz", 'Поставим сторожа', 'Let’s add a guard')
  },
  t1: {
    eyebrow: L3("Bo'sh", 'Пусто', 'Empty'),
    say: L3("Boshlaymiz! Maydon bo'sh bo'lsa, uning value si qanday matnga teng? Ramkaga yozing. Men bo'sh anketani, keyin Ali ni yuboraman.",
      'Начнём! Если поле пустое, какому тексту равно его value? Впиши в рамку. Я отправлю пустую анкету, а потом Ali.',
      'Let’s start! If the field is empty, what text does its value equal? Type it in the box. I’ll send an empty form, then Ali.'),
    ask: L3("Ramkaga bo'sh matnni yozing", 'Впиши в рамку пустой текст', 'Type the empty text in the box'),
    ok: L3("Zo'r! Bo'sh anketa endi o'tmaydi!", 'Отлично! Пустая анкета больше не проходит!', 'Great! An empty form doesn’t get through now!'),
    hints: [
      L3("Bo'sh matn: ikki qo'shtirnoq, orasida hech narsa yo'q.", 'Пустой текст: две кавычки, между ними ничего.', 'Empty text: two quotes with nothing between them.'),
      L3("Ikkita qo'shtirnoq yonma-yon, bo'sh joysiz.", 'Две кавычки рядом, без пробела.', 'Two quotes side by side, no space.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    always: L3("Endi Ali ham to'xtab qoldi: tekshiruv har doim ishlayapti. Faqat bo'sh matn bilan solishtiring.", 'Теперь и Ali остановили: проверка срабатывает всегда. Сравнивай только с пустым текстом.', 'Now Ali gets stopped too: the check always fires. Compare only with empty text.'),
    space: L3("Qo'shtirnoqlar orasida bo'sh joy bor: bu bo'sh matn emas. Bo'sh joyni olib tashlang.", 'Между кавычками пробел: это не пустой текст. Убери пробел.', 'There’s a space between the quotes: that isn’t empty text. Remove the space.'),
    no: L3("Hali emas: bo'sh anketada «Laqab yozing!» chiqsin.", 'Пока нет: на пустой анкете должно выйти «Напиши ник!».', 'Not yet: an empty form should show “Type a nickname!”.'),
    drill: L3("maydonning matni qaysi xossada?", 'в каком свойстве текст поля?', 'which property holds the field’s text?'),
    drillNo: L3("Hali emas: maydon matni value da.", 'Пока нет: текст поля — в value.', 'Not yet: the field’s text is in value.')
  },
  t2: {
    eyebrow: L3("Qisqa", 'Коротко', 'Short'),
    say: L3("Bo'sh anketa to'xtadi! Endi ikki harfli laqab ham o'tmasin. Matnda nechta harf borligini qaysi xossa aytadi? Ramkaga yozing. Men Al deb yuboraman.",
      'Пустая анкета остановлена! Теперь пусть не проходит и ник из двух букв. Какое свойство говорит, сколько букв в тексте? Впиши в рамку. Я отправлю Al.',
      'The empty form is stopped! Now a two-letter nickname shouldn’t pass either. Which property tells how many letters a text has? Type it in the box. I’ll send Al.'),
    ask: L3("Ramkaga xossa nomini yozing", 'Впиши в рамку имя свойства', 'Type the property name in the box'),
    ok: L3("Ajoyib! Qisqa laqab ham ushlandi!", 'Класс! Короткий ник тоже пойман!', 'Awesome! The short nickname was caught too!'),
    hints: [
      L3("Massivda ham shu xossa bor edi: nechta element borligini aytadi.", 'У массива тоже было это свойство: сколько в нём элементов.', 'Arrays had this property too: how many elements there are.'),
      L3("length: l-e-n-g-t-h.", 'length: l-e-n-g-t-h.', 'length: l-e-n-g-t-h.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    typo: L3("Xossa nomida harf adashgan: length, oxiri t-h.", 'В имени свойства перепутана буква: length, в конце t-h.', 'A letter is mixed up in the property name: length, ending in t-h.'),
    pass: L3("Al o'tib ketdi: tekshiruv harflar sonini olmadi.", 'Al прошёл: проверка не взяла число букв.', 'Al got through: the check didn’t get the letter count.'),
    no: L3("Hali emas: Al uchun «Laqab juda qisqa!» chiqsin.", 'Пока нет: для Al должно выйти «Ник слишком короткий!».', 'Not yet: Al should get “The nickname is too short!”.'),
    drill: L3("qaysi belgi «kichik» degani?", 'какой знак значит «меньше»?', 'which sign means “less than”?'),
    drillNo: L3("Hali emas: uchdan kichik bo'lsa qisqa. Kichik belgisini qo'ying.", 'Пока нет: меньше трёх — коротко. Поставь знак «меньше».', 'Not yet: fewer than three is short. Use the less-than sign.')
  },
  t3: {
    eyebrow: L3("Tuzatish", 'Починка', 'Fix'),
    say: L3("Ikkalasi tayyor! Bu kodda tekshiruv bor, lekin bo'sh anketa baribir qabul qilinyapti. Qaysi elementning value si tekshirilyapti? Tuzating.",
      'Оба готовы! В этом коде проверка есть, но пустую анкету всё равно принимают. У какого элемента проверяется value? Почини.',
      'Both done! This code has a check, but the empty form is still accepted. Whose value is being checked? Fix it.'),
    ask: L3("Tekshiruvni tuzating", 'Почини проверку', 'Fix the check'),
    ok: L3("Mana bu ish! Qorovul uyg'ondi!", 'Вот это да! Сторож проснулся!', 'That’s it! The guard woke up!'),
    hints: [
      L3("Anketaning o'zida value yo'q: u faqat maydonda bor.", 'У самой анкеты value нет: он есть только у поля.', 'The form itself has no value: only the field has one.'),
      L3("form.value o'rniga nick.value yozing.", 'Вместо form.value напиши nick.value.', 'Write nick.value instead of form.value.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    form: L3("Anketada value yo'q, shuning uchun tekshiruv hech qachon ishlamaydi. Maydonning value sini tekshiring.", 'У анкеты нет value, поэтому проверка никогда не срабатывает. Проверяй value у поля.', 'The form has no value, so the check never fires. Check the field’s value.'),
    always: L3("Endi Lola ham to'xtab qoldi: faqat bo'sh maydon to'xtasin.", 'Теперь и Lola остановили: останавливаться должно только пустое поле.', 'Now Lola gets stopped too: only an empty field should stop.'),
    no: L3("Hali emas: bo'sh anketada «Laqab yozing!» chiqsin.", 'Пока нет: на пустой анкете должно выйти «Напиши ник!».', 'Not yet: an empty form should show “Type a nickname!”.'),
    drill: L3("bu yerda qisqa laqab o'tib ketyapti", 'здесь короткий ник проходит', 'here a short nickname gets through'),
    drillNo: L3("Hali emas: maydonning o'zida length yo'q. Oldin value, keyin length: nick.value.length.", 'Пока нет: у самого поля нет length. Сначала value, потом length: nick.value.length.', 'Not yet: the field itself has no length. First value, then length: nick.value.length.')
  },
  t4: {
    eyebrow: L3("Kafe", 'Кафе', 'Café'),
    say: L3("Hammasi ishlayapti! Endi o'z qorovulingiz: Kodi kafesining buyurtma anketasi. Taom yozilmasa, «Taom yozing!» chiqsin. Yozilsa, «Buyurtmangiz» va taom chiqsin, maydon esa tozalansin. Men bo'sh anketa, keyin har xil taomlar bilan sinayman.",
      'Всё работает! Теперь свой сторож: анкета заказа в кафе Коди. Если блюдо не вписано, пусть выйдет «Напиши блюдо!». Если вписано — «Твой заказ» и блюдо, а поле очистится. Проверю пустой анкетой, потом разными блюдами.',
      'Everything works! Now your own guard: the order form of Kodi Café. If no dish is typed, show “Type a dish!”. If one is typed, show “Your order” and the dish, and clear the field. I’ll test with an empty form, then with different dishes.'),
    ask: L3("Buyurtma tekshiruvini yozing", 'Напиши проверку заказа', 'Write the order check'),
    ok: L3("Ura! Kafe bo'sh buyurtmalarni qabul qilmaydi!", 'Ура! Кафе не принимает пустые заказы!', 'Hooray! The café doesn’t accept empty orders!'),
    hints: [
      L3("Kerak: anketa, maydon, natija, funksiya va submit tinglovchisi.", 'Нужно: анкета, поле, результат, функция и слушатель submit.', 'You need: the form, the field, the result, a function and a submit listener.'),
      L3("Funksiyada: preventDefault, keyin if bilan dish.value bo'sh matnmi, else da buyurtma va tozalash.", 'В функции: preventDefault, потом if — пустой ли dish.value, в else — заказ и очистка.', 'In the function: preventDefault, then if dish.value is empty, and in else the order and clearing.'),
      L3("Namunani to'ldiring.", 'Дополни образец.', 'Fill in the example.')
    ],
    noListen: L3("Anketada hali tinglovchi yo'q: addEventListener va submit.", 'На анкете ещё нет слушателя: addEventListener и submit.', 'There’s no listener on the form yet: addEventListener and submit.'),
    called: L3("Tinglovchi qo'yilmadi: funksiya nomi qavssiz bo'lsin.", 'Слушатель не поставлен: имя функции — без скобок.', 'The listener wasn’t set: the function name goes without brackets.'),
    reload: L3("Sahifa qaytadan ochildi: funksiya boshida event.preventDefault() bo'lsin.", 'Страница открылась заново: в начале функции нужен event.preventDefault().', 'The page reloaded: the function should start with event.preventDefault().'),
    noWarn: L3("Bo'sh anketada «Taom yozing!» chiqmadi: if bilan dish.value bo'sh matnmi, tekshiring.", 'На пустой анкете не вышло «Напиши блюдо!»: проверь через if, пустой ли dish.value.', 'The empty form didn’t show “Type a dish!”: check with if whether dish.value is empty.'),
    always: L3("Taom yozilsa ham «Taom yozing!» chiqyapti: tekshiruv faqat bo'sh maydonda ishlasin.", 'Даже с блюдом выходит «Напиши блюдо!»: проверка должна срабатывать только на пустом поле.', 'Even with a dish it shows “Type a dish!”: the check should fire only on an empty field.'),
    noOut: L3("Taom sahifada chiqmadi: else ichida out ning textContent iga yozing.", 'Блюдо не вышло на странице: в else пиши в textContent у out.', 'The dish didn’t show on the page: inside else, write into out’s textContent.'),
    noValue: L3("Taomni maydonning value sidan oling.", 'Бери блюдо из value поля.', 'Take the dish from the field’s value.'),
    byHand: L3("Boshqa taom bilan yozuv o'zgarmadi: taom qo'lda yozilgan. value dan oling.", 'С другим блюдом надпись не изменилась: блюдо написано руками. Бери из value.', 'With another dish the text didn’t change: the dish was typed by hand. Take it from value.'),
    noClear: L3("Maydon tozalanmadi: buyurtmadan keyin dish.value ga bo'sh matn yozing.", 'Поле не очистилось: после заказа запиши в dish.value пустую строку.', 'The field wasn’t cleared: after the order, write an empty string into dish.value.'),
    no: L3("Anketa hali tayyor emas: ro'yxatga qarang.", 'Анкета пока не готова: посмотри на чек-лист.', 'The form isn’t ready yet: check the checklist.')
  },
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Endi anketaning qorovuli bor!", 'Теперь у анкеты есть сторож!', 'Now the form has a guard!') },
      { k: 'a', text: L3("Bo'sh maydonning value si bo'sh matnga teng.", 'value пустого поля равен пустому тексту.', 'An empty field’s value equals empty text.') },
      { k: 'b', text: L3("value.length matndagi harflar sonini aytadi.", 'value.length говорит, сколько букв в тексте.', 'value.length tells how many letters the text has.') },
      { k: 'c', text: L3("value maydonda bor, anketaning o'zida yo'q.", 'value есть у поля, а у самой анкеты его нет.', 'The field has a value, the form itself doesn’t.') },
      { k: null, text: L3("Keyingi darsda sahifaga yangi elementlar qo'shamiz. Ko'rishguncha!", 'На следующем уроке будем добавлять на страницу новые элементы. До встречи!', 'Next lesson we’ll add new elements to the page. See you!') }
    ],
    roles: {
      a: L3("\"\"", '""', '""'),
      b: L3("value.length", 'value.length', 'value.length'),
      c: L3("nick.value", 'nick.value', 'nick.value')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
};
