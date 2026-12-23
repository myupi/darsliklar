// =============================================================================
// ===== ПРАКТИКА 20 · «Sumkaga qo'shish» · к теме 20 «Формы в React» =====
// ЗАМЫСЕЛ (21.12.2026). Форма «добавить в сумку» без preventDefault: окно пишет «Kalit» и отправляет — страница
// открывается заново, всё сначала. Ученик: onSubmit у form (рамка) → preventDefault() (рамка; без скобок — та же
// перезагрузка) → почини: push в старый массив и поле не чистится → своя handleSubmit: отмена, проверка пустого,
// новый массив, очистка (окно отправляет имя и пустую форму, скрыто — другое имя).
// =============================================================================
const META = {
  lessonId: 'react-19p-formy',
  module: 'react-m4',
  lessonTitle: { uz: "20-amaliyot. Sumkaga qo'shish", ru: 'Практика 20. Добавить в сумку', en: 'Practice 20. Add to the bag' }
};
const P20 = {
  sword: L3("Qilich", 'Меч', 'Sword'),
  add: L3("Qo'shish", 'Добавить', 'Add'),
  key: L3("Kalit", 'Ключ', 'Key'),
  map: L3("Xarita", 'Карта', 'Map')
};
const IU20 = rpImp('{ useState }', 'react');
const HEAD20 = (pk) => [IU20, '', 'function App() {', '  const [items, setItems] = useState(["' + pk(P20.sword) + '"]);', '  const [name, setName] = useState("");', ''];
const TAIL20 = (pk, onS) => ['', '  return (', '    <div>', '      <form ' + (onS == null ? 'onSubmit' : onS) + '={handleSubmit}>', '        <input value={name} onChange={(e) => setName(e.target.value)} />', '        <button>' + pk(P20.add) + '</button>', '      </form>', '      <ul>', '        {items.map((item) => <li key={item}>{item}</li>)}', '      </ul>', '    </div>', '  );', '}', '', RP_ED + 'App;'];
const HS20 = (body) => ['  function handleSubmit(event) {'].concat(body.map((x) => '    ' + x), ['  }']);
const OK20 = ['event.preventDefault();', 'if (name === "") {', '  return;', '}', 'setItems([...items, name]);', 'setName("");'];
const A20 = (pk, body, onS) => HEAD20(pk).concat(HS20(body), TAIL20(pk, onS)).join('\n');
const lis20 = (R) => R.texts('li');
const fval = (R) => { const m = /<input value="([^"]*)"/.exec(R.html || ''); return m ? m[1] : null; };

const PR = {
  file: 'App.jsx',
  next: L3("Qidiruv va ajratish", 'Поиск и фильтрация', 'Search and filtering'),
  tabs: [
    { ico: 'doc', c: '#7C5CFA', name: L3("onSubmit", 'onSubmit', 'onSubmit') },
    { ico: 'star', c: '#F59E0B', name: L3("To'xtatish", 'Отмена', 'Prevent') },
    { ico: 'key', c: '#0FA38E', name: L3("Tuzatish", 'Починка', 'Fix') },
    { ico: 'heart', c: '#FA4F28', name: L3("O'z formam", 'Своя форма', 'My form') }
  ],
  hook: { code: (pk) => A20(pk, OK20.slice(1)).split('\n'), acts: (pk) => ['T:0:' + pk(P20.key), 'S'], okHook: true },
  own: (pk) => ({ pre: HEAD20(pk).concat(['  function handleSubmit(event) {']), post: ['  }'].concat(TAIL20(pk)), acts: ['T:0:' + pk(P20.key), 'S', 'S'] }),
  ownDefault: () => OK20.map((x) => '    ' + x).join('\n'),
  tasks: [
    // З1 · onSubmit у form.
    (pk) => {
      const code = (v) => A20(pk, OK20, v);
      return rpTask(1, {
        kind: 'slot-onsubmit', code0: code(''), answer: code('onSubmit'), ph: L3("hodisa", 'событие', 'event'), acts: ['T:0:' + pk(P20.key), 'S'],
        goal: (R) => (R.clean && !R.reloads && lis20(R).join(',') === pk(P20.sword) + ',' + pk(P20.key) ? null : false),
        why: (R) => (R.ok && R.reloads && !R.w('event handler') ? C.t1.reload : null),
        probe: [['onClick', 'reload'], ['onsubmit', 'FB.eventName']],
        sample: ['<form onSubmit={handleSubmit}>'],
        drill: (() => {
          return { code0: A20(pk, OK20).replace('<form onSubmit={handleSubmit}>', '<form>'), answer: A20(pk, OK20), acts: ['T:0:' + pk(P20.key), 'S'], goal: (R) => (R.clean && !R.reloads && lis20(R).length === 2 ? null : C.t1.drillNo) };
        })()
      });
    },
    // З2 · preventDefault().
    (pk) => {
      const code = (v) => A20(pk, ['event.' + v + ';'].concat(OK20.slice(1)));
      return rpTask(2, {
        kind: 'slot-prevent', code0: code(''), answer: code('preventDefault()'), ph: L3("metod", 'метод', 'method'), acts: ['T:0:' + pk(P20.key), 'S'],
        goal: (R) => (R.clean && !R.reloads && lis20(R).length === 2 ? null : false),
        why: (R) => (R.ok && R.reloads ? (/preventDefault\s*;/.test(R.code) ? C.t2.parens : /preventdefault/i.test(R.code) && !/preventDefault\(/.test(R.code) ? C.t2.caseP : C.t2.reload) : null),
        probe: [['preventDefault', 'parens'], ['preventdefault()', 'caseP'], ['stopPropagation()', 'reload']],
        sample: ['event.preventDefault();'],
        drill: (() => {
          const dc = (v) => A20(pk, [v].concat(OK20.slice(1)));
          return { code0: dc(''), answer: dc('event.preventDefault();'), acts: ['T:0:' + pk(P20.key), 'S'], goal: (R) => (R.clean && !R.reloads && lis20(R).length === 2 ? null : C.t2.drillNo) };
        })()
      });
    },
    // З3 · почини: push в старый массив и поле не чистится.
    (pk) => {
      const bad = ['event.preventDefault();', 'items.push(name);', 'setItems(items);'];
      const half = ['event.preventDefault();', 'setItems([...items, name]);'];
      return rpTask(3, {
        kind: 'fix-form', show0: true, acts: ['T:0:' + pk(P20.key), 'S'], code0: A20(pk, bad), answer: A20(pk, OK20.slice(0, 1).concat(OK20.slice(4))),
        goal: (R) => (/\.push\(/.test(R.code) ? C.t3.push : R.clean && lis20(R).join(',') === pk(P20.sword) + ',' + pk(P20.key) && fval(R) === '' ? null : false),
        why: (R) => {
          if (!R.ok || R.reloads) return null;
          if (lis20(R).length < 2) return C.t3.push;
          if (fval(R) !== '') return C.t3.clear;
          return null;
        },
        probe: [[A20(pk, bad.concat(['setName("");'])), 'push'], [A20(pk, half), 'clear']],
        sample: ['setItems([...items, name]);', 'setName("");'],
        drill: (() => {
          const d = (x) => A20(pk, ['event.preventDefault();', 'setItems(' + x + ');', 'setName("");']);
          return { show0: true, acts: ['T:0:' + pk(P20.key), 'S'], code0: d('[name, ...items]'), answer: d('[...items, name]'), goal: (R) => (R.clean && lis20(R).join(',') === pk(P20.sword) + ',' + pk(P20.key) ? null : C.t3.drillNo) };
        })()
      });
    },
    // З4 · своя handleSubmit целиком.
    (pk, store) => {
      const own = PR.own(pk);
      return rpTask(4, {
        kind: 'own-submit', big: true, pre: own.pre, post: own.post, code0: '', answer: PR.ownDefault(pk), acts: own.acts,
        list: [
          { t: L3("sahifa qayta ochilmaydi", 'страница не открывается заново', 'the page doesn’t reload'), ok: (R) => R.ok && !R.reloads },
          { t: L3("yangi narsa oxirida", 'новая вещь в конце', 'the new item is at the end'), ok: (R) => R.ok && lis20(R).join(',') === pk(P20.sword) + ',' + pk(P20.key) && lis20(R.act(['T:0:' + pk(P20.map), 'S'])).join(',') === pk(P20.sword) + ',' + pk(P20.map) },
          { t: L3("bo'sh nom qo'shilmaydi", 'пустое не добавляется', 'an empty name isn’t added'), ok: (R) => R.ok && lis20(R.act(['S'])).length === 1 },
          { t: L3("maydon tozalanadi", 'поле очищается', 'the field is cleared'), ok: (R) => R.ok && fval(R) === '' }
        ],
        goal: (R) => {
          if (!R.ok) return false;
          if (R.reloads) return C.t4.reload;
          if (/\.push\(/.test(R.code)) return C.t4.push;
          if (lis20(R.act(['T:0:' + pk(P20.key), 'S'])).length < 2) return C.t4.push;
          if (lis20(R.act(['T:0:' + pk(P20.key), 'S']))[1] !== pk(P20.key)) return C.t4.order;
          if (lis20(R.act(['S'])).length !== 1) return C.t4.empty;
          if (fval(R) !== '') return C.t4.clear;
          return R.clean ? null : false;
        },
        probe: [['    setItems([...items, name]);\n    setName("");', 'reload'], ['    event.preventDefault();\n    setItems([...items, name]);\n    setName("");', 'empty'], ['    event.preventDefault();\n    if (name === "") {\n      return;\n    }\n    setItems([...items, name]);', 'clear'],
          ['    event.preventDefault();\n    if (name === "") {\n      return;\n    }\n    setItems([name, ...items]);\n    setName("");', 'order']],
        sample: ['    event.preventDefault();', '    if (name === "") {', '      return;', '    }', '    setItems([...items, name]);', '    setName("");'],
        onSolved: (st) => store.set('myCode', st.code.replace(/\s+$/, ''))
      });
    }
  ]
};

const C = {
  s1: {
    eyebrow: L3("Formalar", 'Формы', 'Forms'),
    say: L3("Salom! Sumkaga narsa qo'shadigan forma yasadim. Oyna maydonga Kalit deb yozadi va Qo'shish ni bosadi. Ishga tushiring!",
      'Привет! Я сделал форму, которая добавляет вещи в сумку. Окно напечатает в поле «Ключ» и нажмёт «Добавить». Запусти!',
      'Hi! I made a form that adds items to the bag. The window will type Key into the field and press Add. Run it!'),
    broke: L3("Sahifa qayta ochildi, kalit yo'q!", 'Страница открылась заново, ключа нет!', 'The page reloaded, and the key is gone!'),
    done: L3("Tushundim: forma yuborilganda brauzer sahifani qayta ochadi va holat boshidan boshlanadi. Buni event.preventDefault to'xtatadi. Keyin yangi massiv beramiz va maydonni tozalaymiz. To'rtta topshiriq bor.",
      'Понял: при отправке формы браузер открывает страницу заново, и состояние начинается с начала. Это останавливает event.preventDefault. Потом даём новый массив и очищаем поле. Впереди четыре задания.',
      'Got it: when a form is submitted, the browser reopens the page and state starts over. event.preventDefault stops that. Then we give a new array and clear the field. Four tasks ahead.'),
    ask: L3("«Ishga tushirish»ni bosing", 'Нажми «Запустить»', 'Tap “Run”'),
    askDone: L3("Formani React bilan yuboramiz", 'Отправляем форму через React', 'Let’s submit the form with React')
  },
  t1: {
    eyebrow: L3("onSubmit", 'onSubmit', 'onSubmit'),
    say: L3("Birinchi topshiriq! handleSubmit tayyor, lekin forma uni chaqirmayapti. form tegiga yuborish hodisasini yozing.",
      'Первое задание! handleSubmit готов, но форма его не вызывает. Впиши в тег form событие отправки.',
      'First task! handleSubmit is ready, but the form doesn’t call it. Type the submit event in the form tag.'),
    ask: L3("form'ga yuborish hodisasini yozing", 'Впиши в form событие отправки', 'Type the submit event in form'),
    ok: L3("Zo'r chiqdi! Kalit sumkada!", 'Красота! Ключ в сумке!', 'Looking good! The key is in the bag!'),
    hints: [
      L3("Forma yuborilganda ishlaydigan hodisa: on va submit.", 'Событие отправки формы: on и submit.', 'The form-submit event: on plus submit.'),
      L3("onSubmit: S katta harf.", 'onSubmit: S большая.', 'onSubmit: a capital S.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    reload: L3("Sahifa qayta ochildi: forma yuborilishi handleSubmit'ga bormadi. form'ga yuborish hodisasini bering.", 'Страница открылась заново: отправка формы не попала в handleSubmit. Дай form событие отправки.', 'The page reloaded: the form submission didn’t reach handleSubmit. Give form the submit event.'),
    drill: L3("form tegiga onSubmit'ni o'zingiz yozing", 'допиши onSubmit в тег form сам', 'add onSubmit to the form tag yourself'),
    drillNo: L3("Hali emas: form, onSubmit, qavsda handleSubmit.", 'Пока нет: form, onSubmit, в скобках handleSubmit.', 'Not yet: form, onSubmit, handleSubmit in braces.')
  },
  t2: {
    eyebrow: L3("To'xtatish", 'Отмена', 'Prevent'),
    say: L3("Forma ulandi! Endi handleSubmit'ning birinchi qatorida brauzerni to'xtatadigan metod yo'q. event'dan keyin uni yozing.",
      'Форма подключена! Теперь в первой строке handleSubmit нет метода, который останавливает браузер. Впиши его после event.',
      'The form is connected! Now the first line of handleSubmit lacks the method that stops the browser. Type it after event.'),
    ask: L3("Qayta ochilishni to'xtating", 'Останови перезагрузку', 'Stop the reload'),
    ok: L3("Mana bu ish! Sahifa joyida, kalit sumkada!", 'Вот это да! Страница на месте, ключ в сумке!', 'That’s it! The page stays, the key is in the bag!'),
    hints: [
      L3("Odatiy ishni bekor qilish: prevent va default.", 'Отменить обычное действие: prevent и default.', 'Cancel the default action: prevent plus default.'),
      L3("preventDefault, oxirida qavslar.", 'preventDefault, в конце скобки.', 'preventDefault with brackets at the end.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    parens: L3("Sahifa yana qayta ochildi: metod chaqirilmadi. Oxiriga qavslar kerak.", 'Страница снова открылась заново: метод не вызван. В конце нужны скобки.', 'The page reloaded again: the method wasn’t called. It needs brackets at the end.'),
    caseP: L3("Sahifa yana qayta ochildi: metod nomida harf boshqacha. preventDefault: D katta harf.", 'Страница снова открылась заново: в имени метода не та буква. preventDefault: D большая.', 'The page reloaded again: a letter in the method name differs. preventDefault: a capital D.'),
    reload: L3("Sahifa yana qayta ochildi: bu metod yuborishni to'xtatmaydi. preventDefault kerak.", 'Страница снова открылась заново: этот метод не останавливает отправку. Нужен preventDefault.', 'The page reloaded again: this method doesn’t stop the submission. You need preventDefault.'),
    drill: L3("birinchi qatorni butun yozing", 'напиши первую строку целиком', 'write the whole first line'),
    drillNo: L3("Hali emas: event, nuqta, preventDefault va qavslar.", 'Пока нет: event, точка, preventDefault и скобки.', 'Not yet: event, dot, preventDefault and brackets.')
  },
  t3: {
    eyebrow: L3("Tuzatish", 'Починка', 'Fix'),
    say: L3("Forma ishlayapti! Bu yerda esa Kalit yuborildi, lekin ro'yxat o'smadi, maydon ham tozalanmadi. Ikki joyni tuzating.",
      'Форма работает! А здесь «Ключ» отправлен, но список не вырос, и поле не очистилось. Почини два места.',
      'The form works! But here Key was submitted, yet the list didn’t grow and the field wasn’t cleared. Fix two places.'),
    ask: L3("handleSubmit'ni tuzating", 'Почини handleSubmit', 'Fix handleSubmit'),
    ok: L3("Ishladi! Yangi massiv va toza maydon!", 'Получилось! Новый массив и чистое поле!', 'It worked! A new array and a clean field!'),
    hints: [
      L3("push eski massivga qo'shadi, React esa o'sha massivni ko'rib chizmaydi. Maydonni kim tozalaydi?", 'push кладёт в старый массив, и React, видя тот же массив, не перерисовывает. А кто очищает поле?', 'push adds to the old array, and React, seeing the same array, doesn’t redraw. And who clears the field?'),
      L3("setItems'ga uch nuqta bilan yangi massiv: eski narsalar va name. Keyin setName'ga bo'sh matn.", 'В setItems — новый массив через три точки: старые вещи и name. Потом в setName пустой текст.', 'setItems gets a new array with three dots: the old items and name. Then setName gets empty text.'),
      L3("Namunada ikkala qator.", 'В образце обе строки.', 'The example shows both lines.')
    ],
    push: L3("push eski massivni o'zgartiradi, React esa o'sha massivni ko'rib chizmaydi. Uch nuqta bilan yangi massiv bering.", 'push меняет старый массив, а React, видя тот же массив, не перерисовывает. Дай новый массив через три точки.', 'push changes the old array, and React, seeing the same array, doesn’t redraw. Give a new array with three dots.'),
    clear: L3("Narsa qo'shildi, maydon esa to'la qoldi: setName'ga bo'sh matn bering.", 'Вещь добавилась, а поле осталось заполненным: передай в setName пустой текст.', 'The item was added, but the field is still full: pass empty text to setName.'),
    drill: L3("bu yerda yangi narsa boshida turibdi", 'здесь новая вещь встала в начало', 'here the new item lands at the start'),
    drillNo: L3("Hali emas: oldin eski narsalar, oxirida name.", 'Пока нет: сначала старые вещи, в конце name.', 'Not yet: the old items first, name at the end.')
  },
  t4: {
    eyebrow: L3("O'z formam", 'Своя форма', 'My form'),
    say: L3("Oxirgi topshiriq! Endi handleSubmit'ni butunlay o'zingiz yozing: to'xtatish, bo'sh nomni qo'shmaslik, yangi massiv, maydonni tozalash. Oyna Kalitni, keyin bo'sh formani yuboradi.",
      'Последнее задание! Теперь напиши handleSubmit целиком сам: отмена, пустое не добавлять, новый массив, очистка поля. Окно отправит «Ключ», а потом пустую форму.',
      'The last task! Now write the whole handleSubmit yourself: prevent, skip an empty name, a new array, clear the field. The window submits Key, then an empty form.'),
    ask: L3("handleSubmit'ni yozing", 'Напиши handleSubmit', 'Write handleSubmit'),
    ok: L3("Ura! Formangiz to'liq ishlayapti!", 'Ура! Твоя форма работает полностью!', 'Hooray! Your form works completely!'),
    hints: [
      L3("To'rt qism: preventDefault, if bilan bo'sh nom tekshiruvi, setItems, setName.", 'Четыре части: preventDefault, проверка пустого через if, setItems, setName.', 'Four parts: preventDefault, an if check for an empty name, setItems, setName.'),
      L3("if'da name teng bo'sh matn bo'lsa return. setItems'ga uch nuqta bilan items va name.", 'В if: если name равно пустому тексту — return. В setItems — три точки, items и name.', 'In the if: if name equals empty text, return. setItems gets three dots, items and name.'),
      L3("Namunani to'ldiring.", 'Дополни образец.', 'Fill in the example.')
    ],
    reload: L3("Sahifa qayta ochildi: birinchi qatorda event.preventDefault kerak.", 'Страница открылась заново: в первой строке нужен event.preventDefault.', 'The page reloaded: the first line needs event.preventDefault.'),
    push: L3("Kalit ro'yxatga qo'shilmadi yoki push eski massivni o'zgartirdi: uch nuqta bilan yangi massiv bering.", 'Ключ не добавился или push поменял старый массив: дай новый массив через три точки.', 'Key wasn’t added, or push changed the old array: give a new array with three dots.'),
    order: L3("Yangi narsa boshida: oldin eski narsalar, oxirida name.", 'Новая вещь в начале: сначала старые вещи, в конце name.', 'The new item is first: the old items first, name at the end.'),
    empty: L3("Bo'sh forma ham narsa qo'shdi: name bo'sh bo'lsa, return bilan chiqing.", 'Пустая форма тоже добавила вещь: если name пустое, выйди через return.', 'An empty form added an item too: if name is empty, leave with return.'),
    clear: L3("Maydon tozalanmadi: oxirida setName'ga bo'sh matn.", 'Поле не очистилось: в конце setName с пустым текстом.', 'The field wasn’t cleared: end with setName and empty text.')
  },
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Formangiz tayyor!", 'Твоя форма готова!', 'Your form is ready!') },
      { k: 'a', text: L3("Forma onSubmit bilan yuboriladi.", 'Форму отправляют через onSubmit.', 'A form is submitted with onSubmit.') },
      { k: 'b', text: L3("preventDefault sahifani qayta ochilishdan saqlaydi.", 'preventDefault не даёт странице открыться заново.', 'preventDefault keeps the page from reloading.') },
      { k: 'c', text: L3("Yangi massiv uch nuqta bilan, keyin maydonni tozalaymiz.", 'Новый массив — через три точки, потом очищаем поле.', 'A new array with three dots, then we clear the field.') },
      { k: null, text: L3("Keyingi darsda ro'yxatdan qidiramiz. Ko'rishguncha!", 'На следующем уроке будем искать по списку. До встречи!', 'Next lesson we’ll search through a list. See you!') }
    ],
    roles: {
      a: L3("onSubmit", 'onSubmit', 'onSubmit'),
      b: L3("event.preventDefault()", 'event.preventDefault()', 'event.preventDefault()'),
      c: L3("[...items, name]", '[...items, name]', '[...items, name]')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
};
