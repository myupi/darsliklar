// @jsp-dom
// =============================================================================
// ===== ПРАКТИКА 30 · «Turnir anketasi» · к теме 30 «Формы: submit» =====
// ЗАМЫСЕЛ (10.12.2026). Анкета турнира Kodi Run: после «Yuborish» страница открывается заново и ответ пропадает — Коди слушает
// кнопку событием click и не отменяет отправку. Ученик: событие submit у анкеты (рамка; полоса «Sinov» печатает «Ali» и жмёт
// «Yuborish») → event.preventDefault() (рамка) → почини submit на кнопке (доп. — preventDefault без скобок) → своя анкета
// заказа: блюдо на странице, поле очищено, страница не перезагрузилась (скрытая серия с другим блюдом).
// =============================================================================
const META = {
  lessonId: 'javascript-17p1-formy',
  module: 'javascript-m1-osnovy',
  lessonTitle: { uz: "30-amaliyot. Turnir anketasi", ru: 'Практика 30. Анкета турнира', en: 'Practice 30. The tournament form' }
};
const P30 = {
  title: L3("Turnir", 'Турнир', 'Tournament'),
  name: L3("Ism:", 'Имя:', 'Name:'),
  ph: L3("Ismingiz", 'Твоё имя', 'Your name'),
  send: L3("Yuborish", 'Отправить', 'Send'),
  wait: L3("Anketani to'ldiring", 'Заполни анкету', 'Fill in the form'),
  got: L3("Qabul qilindi: ", 'Принято: ', 'Received: '),
  cafe: L3("Kodi kafesi", 'Кафе Коди', 'Kodi Café'),
  dish: L3("Taom:", 'Блюдо:', 'Dish:'),
  dishPh: L3("Masalan, osh", 'Например, плов', 'For example, pizza'),
  order: L3("Buyurtma berish", 'Заказать', 'Order'),
  none: L3("Buyurtma yo'q", 'Заказа нет', 'No order'),
  yours: L3("Buyurtmangiz: ", 'Твой заказ: ', 'Your order: ')
};
const FORM = (pk) => ['<h1>' + pk(P30.title) + '</h1>', '<form id="form">', '  <label>' + pk(P30.name) + '</label>', '  <input id="name" placeholder="' + pk(P30.ph) + '">', '  <button id="send">' + pk(P30.send) + '</button>', '</form>', '<p id="msg">' + pk(P30.wait) + '</p>'];
const CAFE = (pk) => ['<h1>' + pk(P30.cafe) + '</h1>', '<form id="order">', '  <label>' + pk(P30.dish) + '</label>', '  <input id="dish" placeholder="' + pk(P30.dishPh) + '">', '  <button id="go">' + pk(P30.order) + '</button>', '</form>', '<p id="out">' + pk(P30.none) + '</p>'];
const Q = (n, s) => 'let ' + n + ' = document.querySelector("' + s + '");';
const SEND = (t) => [{ type: t || 'Ali', at: '#name' }, { press: '#send' }];
const FNL = (pk) => ['function send(event) {', '  event.preventDefault();', '  msg.textContent = "' + pk(P30.got) + '" + nameInp.value;', '}'];
const HEAD = [Q('form', '#form'), Q('nameInp', '#name'), Q('msg', '#msg')];

const PR = {
  file: 'script.js',
  run: jpDomRun,
  pages: {
    form: { title: P30.title, html: FORM },
    cafe: { title: P30.cafe, html: CAFE }
  },
  page: 'form',
  ownPage: 'cafe',
  ownSeries: [{ type: 'osh', at: '#dish' }, { press: '#go' }],
  next: L3("Formani oddiy tekshirish", 'Простая проверка формы', 'Simple form checks'),
  tabs: [
    { ico: 'mail', c: '#7C5CFA', name: L3("submit", 'submit', 'submit') },
    { ico: 'shield', c: '#F59E0B', name: L3("To'xtatish", 'Отмена', 'Stop') },
    { ico: 'key', c: '#0FA38E', name: L3("Tuzatish", 'Починка', 'Fix') },
    { ico: 'cup', c: '#FA4F28', name: L3("Kafe", 'Кафе', 'Café') }
  ],
  hook: {
    code: (pk) => HEAD.concat([Q('btn', '#send'), 'function send() {', '  msg.textContent = "' + pk(P30.got) + '" + nameInp.value;', '}', 'btn.addEventListener("click", send);']),
    series: SEND()
  },
  ownDefault: (pk) => [Q('order', '#order'), Q('dish', '#dish'), Q('out', '#out'), 'function make(event) {', '  event.preventDefault();', '  out.textContent = "' + pk(P30.yours) + '" + dish.value;', '  dish.value = "";', '}', 'order.addEventListener("submit", make);'].join('\n'),
  tasks: [
    // З1 · событие submit у анкеты (preventDefault уже есть).
    (pk) => {
      const code = (v) => HEAD.concat(FNL(pk), ['form.addEventListener("' + v + '", send);']).join('\n');
      const want = pk(P30.got) + 'Ali';
      return jpTask(1, {
        kind: 'slot-submit', code0: code(''), answer: code('submit'), ph: L3("hodisa", 'событие', 'event'),
        series: SEND(),
        wantPage: [{ sel: '#msg', text: want }],
        goal: (R) => (!R.err && R.txt('#msg') === want && (R.ls || []).some((l) => l.type === 'submit') ? null : false),
        why: (R) => {
          if (R.err) return null;
          const t = String(((R.ls || [])[0] || {}).type || '');
          if (t === 'click') return C.t1.click;
          if (/^submit$/i.test(t)) return C.t1.caseE;
          return C.t1.noEvent;
        },
        sample: ['form.addEventListener("submit", send);'],
        drill: (() => {
          const dc = (v) => HEAD.concat(FNL(pk), [v + '.addEventListener("submit", send);']).join('\n');
          return { code0: dc(''), answer: dc('form'), series: SEND(),
            goal: (R) => (!R.err && R.txt('#msg') === want ? null : C.t1.drillNo) };
        })()
      });
    },
    // З2 · event.preventDefault(): без него страница открывается заново.
    (pk) => {
      const code = (v) => HEAD.concat(['function send(event) {', '  event.' + v + '();', '  msg.textContent = "' + pk(P30.got) + '" + nameInp.value;', '}', 'form.addEventListener("submit", send);']).join('\n');
      const want = pk(P30.got) + 'Ali';
      return jpTask(2, {
        kind: 'slot-prevent', code0: code(''), answer: code('preventDefault'), ph: L3("buyruq", 'команда', 'command'),
        series: SEND(),
        wantPage: [{ sel: '#msg', text: want }],
        goal: (R) => (!R.err && R.txt('#msg') === want && !R.reloaded ? null : false),
        why: (R) => {
          if (R.err) return null;
          if (R.reloaded) return C.t2.reload;
          return C.t2.no;
        },
        sample: ['  event.preventDefault();'],
        drill: (() => {
          const dc = (v) => HEAD.concat(['function send(event) {', '  event.preventDefault();', '  msg.textContent = "' + pk(P30.got) + '" + nameInp.' + v + ';', '}', 'form.addEventListener("submit", send);']).join('\n');
          return { code0: dc(''), answer: dc('value'), series: SEND('Lola'),
            goal: (R) => (!R.err && R.txt('#msg') === pk(P30.got) + 'Lola' ? null : C.t2.drillNo) };
        })()
      });
    },
    // З3 · почини submit на кнопке: у кнопки такого события нет, анкета отправляется и страница открывается заново.
    (pk) => {
      const body = (x) => HEAD.concat([Q('btn', '#send')], FNL(pk), [x + '.addEventListener("submit", send);']).join('\n');
      const want = pk(P30.got) + 'Ali';
      return jpTask(3, {
        kind: 'fix-submit-target', show0: true, code0: body('btn'), answer: body('form'),
        series: SEND(),
        wantPage: [{ sel: '#msg', text: want }],
        goal: (R) => (!R.err && R.txt('#msg') === want && !R.reloaded && R.act(SEND('Bek')).txt('#msg') === pk(P30.got) + 'Bek' ? null : false),
        why: (R) => {
          if (R.err) return null;
          if (R.reloaded && /btn\.addEventListener/.test(R.src)) return C.t3.btn;
          if (R.reloaded) return C.t3.reload;
          return C.t3.no;
        },
        sample: ['form.addEventListener("submit", send);'],
        drill: (() => {
          const b = (x) => HEAD.concat(['function send(event) {', '  event.preventDefault' + x + ';', '  msg.textContent = "' + pk(P30.got) + '" + nameInp.value;', '}', 'form.addEventListener("submit", send);']).join('\n');
          return { show0: true, code0: b(''), answer: b('()'), series: SEND(),
            goal: (R) => (!R.err && R.txt('#msg') === want && !R.reloaded ? null : C.t3.drillNo) };
        })()
      });
    },
    // З4 · своя анкета заказа: блюдо на странице, поле очищено, без перезагрузки. Скрытая серия — другое блюдо.
    (pk, store) => {
      const ser = (t) => [{ type: t, at: '#dish' }, { press: '#go' }];
      const has = (R, t) => String(R.txt('#out') || '').indexOf(t) >= 0;
      return jpTask(4, {
        kind: 'own-submit', big: true, page: 'cafe', series: ser('osh'), code0: '', answer: PR.ownDefault(pk),
        list: [
          { t: L3("anketada submit tinglovchisi", 'на анкете слушатель submit', 'a submit listener on the form'), ok: (R) => !R.err && (R.ls || []).some((l) => l.type === 'submit') },
          { t: L3("sahifa qayta ochilmadi", 'страница не открылась заново', 'the page didn’t reload'), ok: (R) => !R.err && (R.ls || []).length > 0 && !R.reloaded },
          { t: L3("taom sahifada chiqdi", 'блюдо вышло на странице', 'the dish shows on the page'), ok: (R) => !R.err && has(R, 'osh') && has(R.act(ser('lagmon')), 'lagmon') },
          { t: L3("maydon tozalandi", 'поле очищено', 'the field is cleared'), ok: (R) => !R.err && !R.reloaded && R.fval('#dish') === '' && has(R, 'osh') }
        ],
        goal: (R) => {
          if (R.err) return false;
          const L = R.ls || [];
          if (!L.length && !R.reloaded) return /addEventListener/.test(R.src) ? C.t4.called : C.t4.noListen;
          if (R.reloaded) return /preventDefault\s*;/.test(R.src) ? C.t3.drillNo : (L.some((l) => l.type === 'click') || /click/.test(R.src) ? C.t4.click : C.t4.reload);
          if (!has(R, 'osh')) return /\.value/.test(R.src) ? C.t4.noOut : C.t4.noValue;
          if (!has(R.act(ser('lagmon')), 'lagmon')) return C.t4.byHand;
          if (R.fval('#dish') !== '') return C.t4.noClear;
          if (!L.some((l) => l.type === 'submit')) return C.t4.click;
          return null;
        },
        sample: ['function make(event) {', '  event.preventDefault();', '  ...', '  dish.value = "";', '}', 'order.addEventListener("submit", make);'],
        onSolved: (st) => store.set('myCode', st.code.trim())
      });
    }
  ]
};

const C = {
  s1: {
    eyebrow: L3("Anketa", 'Анкета', 'Form'),
    say: L3("Salom! Turnirga yozilish anketasini qildim. Ism yozib «Yuborish»ni bosgandan keyin «Qabul qilindi» chiqishi kerak. Ishga tushiring, men Ali deb yozib yuboraman!",
      'Привет! Я сделал анкету записи на турнир. После того как напишут имя и нажмут «Отправить», должно выйти «Принято». Запусти, а я напишу Ali и отправлю!',
      'Hi! I made a sign-up form for the tournament. After typing a name and clicking “Send”, it should say “Received”. Run it, and I’ll type Ali and send it!'),
    broke: L3("Sahifa qaytadan ochildi va javob yo'qoldi!", 'Страница открылась заново, и ответ пропал!', 'The page reloaded and the answer vanished!'),
    done: L3("Tushundim: anketa yuborilganda brauzer sahifani qaytadan ochadi, shuning uchun yozuv bir lahzada yo'qoladi. Anketaning yuborilishini submit hodisasi bildiradi va u anketaning o'zida eshitiladi. event.preventDefault() esa sahifaning qayta ochilishini to'xtatadi. To'rtta topshiriqda sinaymiz.",
      'Понял: при отправке анкеты браузер открывает страницу заново, поэтому надпись тут же пропадает. Об отправке анкеты сообщает событие submit, и слушают его у самой анкеты. А event.preventDefault() отменяет перезагрузку страницы. Проверим в четырёх заданиях.',
      'Got it: when a form is sent, the browser opens the page again, so the text vanishes at once. The submit event reports that the form was sent, and you listen to it on the form itself. And event.preventDefault() stops the page from reloading. Let’s try it in four tasks.'),
    ask: L3("«Ishga tushirish»ni bosing", 'Нажми «Запустить»', 'Tap “Run”'),
    askDone: L3("Anketani tutib qolamiz", 'Поймаем анкету', 'Let’s catch the form')
  },
  t1: {
    eyebrow: L3("submit", 'submit', 'submit'),
    say: L3("Boshlaymiz! Anketa yuborilganda qaysi hodisa ishlaydi? Ramkaga yozing. preventDefault allaqachon bor. Men Ali deb yozib, «Yuborish»ni bosaman.",
      'Начнём! Какое событие срабатывает, когда анкету отправляют? Впиши в рамку. preventDefault уже есть. Я напишу Ali и нажму «Отправить».',
      'Let’s start! Which event fires when a form is sent? Type it in the box. preventDefault is already there. I’ll type Ali and click “Send”.'),
    ask: L3("Ramkaga hodisa nomini yozing", 'Впиши в рамку имя события', 'Type the event name in the box'),
    ok: L3("Zo'r! Anketa qabul qilindi!", 'Отлично! Анкета принята!', 'Great! The form was received!'),
    hints: [
      L3("«Yuborish» inglizcha qanday? Anketa uchun maxsus so'z.", 'Как по-английски «отправить»? Особое слово для анкеты.', 'What is “send” for a form in English? A special word.'),
      L3("Olti harf: submit.", 'Шесть букв: submit.', 'Six letters: submit.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    click: L3("click ham ishladi, lekin anketa Enter bilan ham yuboriladi. Anketaning yuborilishini submit bildiradi: shuni yozing.", 'click тоже сработал, но анкету отправляют и клавишей Enter. Об отправке анкеты сообщает submit: напиши его.', 'click worked too, but a form can also be sent with Enter. submit reports the form being sent: write that.'),
    caseE: L3("Hodisa nomi faqat kichik harflar bilan: submit.", 'Имя события только маленькими буквами: submit.', 'The event name is lowercase only: submit.'),
    noEvent: L3("Bunday hodisa yo'q: anketa yuborildi va sahifa qaytadan ochildi.", 'Такого события нет: анкета отправилась, и страница открылась заново.', 'There’s no such event: the form was sent and the page reloaded.'),
    drill: L3("submit tinglovchisini qaysi elementga qo'yamiz?", 'на какой элемент ставим слушателя submit?', 'which element gets the submit listener?'),
    drillNo: L3("Hali emas: submit anketaning o'zida, ya'ni form tegida.", 'Пока нет: submit — у самой анкеты, form.', 'Not yet: submit belongs to the form itself.')
  },
  t2: {
    eyebrow: L3("To'xtatish", 'Отмена', 'Stop'),
    say: L3("Hodisa tayyor! Endi funksiyaning birinchi qatori yo'q. Qaysi buyruq sahifaning qayta ochilishini to'xtatadi? Ramkaga yozing, qavslar bor.",
      'Событие готово! Теперь нет первой строки функции. Какая команда отменяет перезагрузку страницы? Впиши в рамку, скобки уже есть.',
      'The event is ready! Now the function’s first line is missing. Which command stops the page from reloading? Type it in the box, the brackets are there.'),
    ask: L3("Ramkaga buyruq nomini yozing", 'Впиши в рамку имя команды', 'Type the command name in the box'),
    ok: L3("Ajoyib! Sahifa joyida, javob ham!", 'Класс! Страница на месте, и ответ тоже!', 'Awesome! The page stays, and so does the answer!'),
    hints: [
      L3("«Odatdagi ishni to'xtat» inglizcha: prevent va default.", '«Отменить обычное действие» по-английски: prevent и default.', '“Stop the usual action” in English: prevent and default.'),
      L3("preventDefault: D katta harf bilan.", 'preventDefault: D — большая буква.', 'preventDefault: a capital D.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    reload: L3("Sahifa hamon qaytadan ochildi: yuborishni to'xtatadigan buyruq kerak.", 'Страница всё ещё открылась заново: нужна команда, которая отменяет отправку.', 'The page still reloaded: you need the command that stops the sending.'),
    no: L3("Hali emas: «Qabul qilindi: Ali» chiqsin.", 'Пока нет: должно выйти «Принято: Ali».', 'Not yet: it should show “Received: Ali”.'),
    drill: L3("anketadan yozilgan ismni oling", 'возьми из анкеты вписанное имя', 'take the typed name from the form'),
    drillNo: L3("Hali emas: maydon matni value da.", 'Пока нет: текст поля — в value.', 'Not yet: the field’s text is in value.')
  },
  t3: {
    eyebrow: L3("Tuzatish", 'Починка', 'Fix'),
    say: L3("Ikkalasi tayyor! Bu kodda submit ham, preventDefault ham bor, lekin sahifa baribir qaytadan ochiladi. Tinglovchi qayerda turibdi? Tuzating.",
      'Оба готовы! В этом коде есть и submit, и preventDefault, но страница всё равно открывается заново. Где стоит слушатель? Почини.',
      'Both done! This code has submit and preventDefault, but the page still reloads. Where is the listener? Fix it.'),
    ask: L3("Tinglovchini to'g'ri joyga qo'ying", 'Поставь слушателя на нужное место', 'Put the listener in the right place'),
    ok: L3("Mana bu ish! Anketa tutib qolindi!", 'Вот это да! Анкета поймана!', 'That’s it! The form was caught!'),
    hints: [
      L3("submit hodisasi qaysi elementda bo'ladi: tugmadami yoki anketada?", 'У какого элемента бывает событие submit: у кнопки или у анкеты?', 'Which element has the submit event: the button or the form?'),
      L3("Oxirgi qatorda btn o'rniga form yozing.", 'В последней строке вместо btn напиши form.', 'On the last line, write form instead of btn.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    btn: L3("Sahifa hamon qaytadan ochildi: tugmada submit hodisasi bo'lmaydi. Uni anketada tinglang.", 'Страница всё ещё открылась заново: у кнопки нет события submit. Слушай его у анкеты.', 'The page still reloaded: a button has no submit event. Listen to it on the form.'),
    reload: L3("Sahifa hamon qaytadan ochildi: tinglovchi anketada submit ni eshitsin.", 'Страница всё ещё открылась заново: слушатель на анкете должен слушать submit.', 'The page still reloaded: the listener on the form should listen to submit.'),
    no: L3("Hali emas: «Qabul qilindi: Ali» chiqsin.", 'Пока нет: должно выйти «Принято: Ali».', 'Not yet: it should show “Received: Ali”.'),
    drill: L3("bu yerda ham sahifa qaytadan ochiladi", 'здесь тоже страница открывается заново', 'here the page reloads too'),
    drillNo: L3("Hali emas: preventDefault qavssiz bajarilmaydi. Oxiriga qavslar qo'ying.", 'Пока нет: без скобок preventDefault не выполняется. Поставь в конце скобки.', 'Not yet: without brackets preventDefault doesn’t run. Add brackets at the end.')
  },
  t4: {
    eyebrow: L3("Kafe", 'Кафе', 'Café'),
    say: L3("Hammasi ishlayapti! Endi o'z anketangiz: Kodi kafesida buyurtma. Taom yozib «Buyurtma berish» bosilsa, sahifada «Buyurtmangiz» va taom chiqsin, maydon esa tozalansin. Men osh bilan, keyin boshqa taom bilan sinayman.",
      'Всё работает! Теперь своя анкета: заказ в кафе Коди. Когда пишут блюдо и нажимают «Заказать», на странице должно выйти «Твой заказ» и блюдо, а поле — очиститься. Проверю с пловом, потом с другим блюдом.',
      'Everything works! Now your own form: an order at Kodi Café. When a dish is typed and “Order” is clicked, the page should show “Your order” and the dish, and the field should clear. I’ll test with one dish, then another.'),
    ask: L3("Buyurtma anketasini yozing", 'Напиши анкету заказа', 'Write the order form'),
    ok: L3("Ura! Kafe buyurtmalarni qabul qilyapti!", 'Ура! Кафе принимает заказы!', 'Hooray! The café is taking orders!'),
    hints: [
      L3("Kerak: anketa, maydon va natija elementi, funksiya va submit tinglovchisi.", 'Нужно: анкета, поле и элемент результата, функция и слушатель submit.', 'You need: the form, the field and the result element, a function and a submit listener.'),
      L3("Funksiyada: event.preventDefault(), keyin out ga matn plyus dish.value, keyin dish.value teng bo'sh matn.", 'В функции: event.preventDefault(), потом в out текст плюс dish.value, потом dish.value равно пустой строке.', 'In the function: event.preventDefault(), then text plus dish.value into out, then dish.value equals an empty string.'),
      L3("Namunani to'ldiring.", 'Дополни образец.', 'Fill in the example.')
    ],
    noListen: L3("Anketada hali tinglovchi yo'q: addEventListener va submit.", 'На анкете ещё нет слушателя: addEventListener и submit.', 'There’s no listener on the form yet: addEventListener and submit.'),
    called: L3("Tinglovchi qo'yilmadi: funksiya nomi qavssiz bo'lsin.", 'Слушатель не поставлен: имя функции — без скобок.', 'The listener wasn’t set: the function name goes without brackets.'),
    click: L3("Anketaning yuborilishini submit bildiradi: tinglovchini anketaga submit bilan qo'ying.", 'Об отправке анкеты сообщает submit: поставь слушателя на анкету с submit.', 'submit reports that the form was sent: put the listener on the form with submit.'),
    reload: L3("Sahifa qaytadan ochildi: funksiya boshida event.preventDefault() bo'lsin.", 'Страница открылась заново: в начале функции нужен event.preventDefault().', 'The page reloaded: the function should start with event.preventDefault().'),
    noOut: L3("Taom sahifada chiqmadi: out ning textContent iga yozing.", 'Блюдо не вышло на странице: пиши в textContent у out.', 'The dish didn’t show on the page: write into out’s textContent.'),
    noValue: L3("Taomni maydonning value sidan oling.", 'Бери блюдо из value поля.', 'Take the dish from the field’s value.'),
    byHand: L3("Boshqa taom bilan yozuv o'zgarmadi: taom qo'lda yozilgan. value dan oling.", 'С другим блюдом надпись не изменилась: блюдо написано руками. Бери из value.', 'With another dish the text didn’t change: the dish was typed by hand. Take it from value.'),
    noClear: L3("Maydon tozalanmadi: oxirida dish.value ga bo'sh matn yozing.", 'Поле не очистилось: в конце запиши в dish.value пустую строку.', 'The field wasn’t cleared: at the end, write an empty string into dish.value.'),
    no: L3("Anketa hali tayyor emas: ro'yxatga qarang.", 'Анкета пока не готова: посмотри на чек-лист.', 'The form isn’t ready yet: check the checklist.')
  },
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Endi anketa javoblarni yo'qotmaydi!", 'Теперь анкета не теряет ответы!', 'Now the form doesn’t lose answers!') },
      { k: 'a', text: L3("Anketaning yuborilishini submit bildiradi.", 'Об отправке анкеты сообщает submit.', 'submit reports that the form was sent.') },
      { k: 'b', text: L3("Tinglovchi anketaning o'zida turadi.", 'Слушатель стоит у самой анкеты.', 'The listener sits on the form itself.') },
      { k: 'c', text: L3("event.preventDefault() sahifaning qayta ochilishini to'xtatadi.", 'event.preventDefault() отменяет перезагрузку страницы.', 'event.preventDefault() stops the page from reloading.') },
      { k: null, text: L3("Keyingi darsda anketani tekshiramiz: bo'sh maydon yuborilmasin. Ko'rishguncha!", 'На следующем уроке будем проверять анкету: пустое поле не должно отправляться. До встречи!', 'Next lesson we’ll check the form: an empty field shouldn’t be sent. See you!') }
    ],
    roles: {
      a: L3("\"submit\"", '"submit"', '"submit"'),
      b: L3("form.addEventListener(…)", 'form.addEventListener(…)', 'form.addEventListener(…)'),
      c: L3("event.preventDefault()", 'event.preventDefault()', 'event.preventDefault()')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
};
