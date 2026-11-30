// Практика 10 «Страница турнира», ЧАСТЬ 2: окно на странице (tools/bsp/build-parts.mjs, 29.11.2026; сквозная практика 20).
// Тема — часть 2 урока 10: <dialog class="dialog" id>, dialog-header / body / footer, кнопка data-bs-toggle="dialog" +
// data-bs-target="#id", закрытие data-bs-dismiss; опора — меню из части 1. Хук — второе «обновление»: меню работает (его чинил
// ученик в части 1), а у кнопки и окна записи пропали слова.
// Задания: т1 НОВОЕ — data-bs-toggle кнопки окна menu → dialog (дополнительная — пустой class у <dialog> → dialog);
// т2 — прежнее т3 (окно с сайта, свой заголовок и текст; дополнительная — вместо Save changes своя надпись);
// т3 — прежнее т4 (dropdown → menu и data-bs-target без «#»); т4 — прежнее т5 (своя страница). Вывод Fin — прежний, 4 вкладки.

const P9Y = {
  t1: L3("Yozilish", 'Запись', 'Sign-up'),
  send: L3("Yuborish", 'Отправить', 'Send')
};
const p9T2Ans = (pk) => P9_SITE_DLG.split('\n').map((l) => '  ' + l).join('\n').replace('Dialog title', pk(P9.dT)).replace(/This is a native dialog[^<]*/, pk(P9.dB));
const P9_DOCS_DLG = { page: L3("Components · Dialog", 'Components · Dialog', 'Components · Dialog'), items: [
  { k: 'dlg', title: 'Dialog · HTML', code: P9_SITE_DLG }
] };

// Четыре страницы части 2: запись, окно, починка и своя.
PR.tabs.splice(0, PR.tabs.length,
  { ico: 'star', c: '#FA4F28', name: P9Y.t1, file: 'yozilish.html' },
  { ico: 'mail', c: '#7C5CFA', name: P9.t3, file: 'oyna.html' },
  { ico: 'leaf', c: '#F59E0B', name: P9.t4, file: 'tuzatish.html' },
  { ico: 'heart', c: '#E44D8A', name: P9.mine, file: 'my.html' }
);
// Хук: меню и окно работают; после «Yangilash» меню на месте, а у кнопки «Yozilish» и окна слов нет.
PR.hook = {
  vw: 480,
  doc: (pk, on) => P9_PRE(pk).concat([p9MenuBtn(pk)], p9Menu(pk), [p9DlgBtn(pk, on ? {} : { btn: false })], p9Dlg(pk, on ? {} : { dlg: false, hdr: false, bodyCls: false }), P9_POST).join('\n')
};

PR.tasks.splice(0, PR.tasks.length,
  // Т1 · НОВОЕ: кнопку окна скопировали с кнопки меню — data-bs-toggle="menu" → "dialog". Дополнительная — class у <dialog>.
  (pk) => bpTask(1, {
    kind: 'change-word', vw: 480, pre: P9_PRE(pk).concat([p9MenuBtn(pk)], p9Menu(pk)), post: P9_POST,
    code0: [p9DlgBtn(pk, { toggle: 'menu' })].concat(p9Dlg(pk)).join('\n'), answer: [p9DlgBtn(pk)].concat(p9Dlg(pk)).join('\n'),
    goal: (D) => (p9DlgOk(D) ? null : C.t1.no),
    sample: ['<button … data-bs-toggle="dialog" data-bs-target="#yozilish">'],
    drill: { code0: [p9DlgBtn(pk)].concat(p9Dlg(pk, { dlg: '' })).join('\n'), answer: [p9DlgBtn(pk)].concat(p9Dlg(pk)).join('\n'),
      goal: (D) => (D.q('dialog.dialog') && p9DlgOk(D) ? null : C.t1.drillNo) }
  }),
  // Т2 · прежнее т3: окно с сайта (Components → Dialog) — скопировать, вставить, свой заголовок и текст.
  // Дополнительная — вместо Save changes своя надпись кнопки.
  (pk) => bpTask(2, {
    kind: 'copy-adapt', vw: 480, pre: P9_PRE(pk, P9.h3), post: P9_POST, docs: () => P9_DOCS_DLG,
    code0: '', answer: p9T2Ans(pk),
    goal: (D) => {
      const dlg = D.q('dialog.dialog');
      if (!dlg) return C.t2.noDlg;
      if (!p9DlgOk(D)) return C.t2.tgt;
      const t = dlg.querySelector('.dialog-title'), b = dlg.querySelector('.dialog-body');
      if (p9Sample(t) || p9Sample(b)) return C.t2.sample;
      return t && t.textContent.trim().length > 1 && b && b.textContent.trim().length > 3 ? null : C.t2.noText;
    },
    sample: ['<dialog class="dialog" id="exampleDialog">', '  <h1 class="dialog-title">…</h1>', '  <div class="dialog-body"><p>…</p></div>'],
    drill: { code0: p9T2Ans(pk), answer: p9T2Ans(pk).replace('Save changes', pk(P9Y.send)),
      goal: (D) => { const f = D.q('dialog .dialog-footer'); return f && !/Save changes/.test(f.textContent) && p9DlgOk(D) ? null : C.t2.drillNo; } }
  }),
  // Т3 · прежнее т4: имя версии 5 и пропущенная решётка (data-bs-toggle="dropdown" → "menu", "yozilish" → "#yozilish").
  (pk) => bpTask(3, {
    kind: 'fix', vw: 480, pre: P9_PRE(pk), post: P9_POST, docs: () => P9_DOCS_FIX,
    code0: [p9MenuBtn(pk, { toggle: 'dropdown' })].concat(p9Menu(pk), [p9DlgBtn(pk, { target: 'yozilish' })], p9Dlg(pk)).join('\n'),
    answer: [p9MenuBtn(pk)].concat(p9Menu(pk), [p9DlgBtn(pk)], p9Dlg(pk)).join('\n'),
    goal: (D) => {
      if (!p9MenuOk(D)) return C.t3.menu;
      return p9DlgOk(D) ? null : C.t3.tgt;
    },
    sample: ['<button … data-bs-toggle="menu">', '<button … data-bs-target="#yozilish">'],
    drill: { code0: [p9MenuBtn(pk)].concat(p9Menu(pk, { items: ['dropdown-item', 'dropdown-item', 'dropdown-item'] })).join('\n'), answer: [p9MenuBtn(pk)].concat(p9Menu(pk)).join('\n'),
      goal: (D) => (D.qa('.menu > .menu-item').length === 3 ? null : C.t3.drillNo) }
  }),
  // Т4 · прежнее т5: своя страница — меню, свой текст окна, data-bs-target кнопки окна, строка script с сайта.
  (pk, store) => bpTask(4, {
    kind: 'own-page', big: true, vw: 480, pre: P9_PRE(pk, P9.myH), post: ['</body>'], docs: () => P9_DOCS_OWN,
    code0: [p9MenuBtn(pk, { toggle: '' })].concat(p9Menu(pk, { menu: '', texts: [P9.i1, P9.i2] }), [p9DlgBtn(pk, { target: '' })], p9Dlg(pk, { id: 'xabar', title: pk(P9.myD), body: '', foot: false }), ['  ']).join('\n'),
    answer: [p9MenuBtn(pk)].concat(p9Menu(pk, { texts: [P9.i1, P9.i2] }), [p9DlgBtn(pk, { target: '#xabar' })], p9Dlg(pk, { id: 'xabar', title: pk(P9.myD), body: pk(P9.dB), foot: false }), ['  ' + BP_SCRIPT]).join('\n'),
    list: [
      { t: L3("menyu: menu va data-bs-toggle", 'меню: menu и data-bs-toggle', 'menu: menu and data-bs-toggle'), ok: (D) => p9MenuOk(D) },
      { t: L3("oynada o'z matningiz", 'свой текст в окне', 'your own text in the dialog'), ok: (D) => { const b = D.q('dialog .dialog-body'); return !!b && b.textContent.trim().length > 3; } },
      { t: L3("tugma: data-bs-target", 'кнопка: data-bs-target', 'button: data-bs-target'), ok: (D) => p9DlgOk(D) },
      { t: L3("script: body oxirida", 'script: в конце body', 'script: end of body'), ok: (D) => D.script.ok && D.script.atEnd }
    ],
    goal: (D) => {
      if (!D.q('[data-bs-toggle="menu"]')) return C.t4.toggle;
      if (!p9MenuOk(D)) return C.t4.menu;
      const b = D.q('dialog .dialog-body');
      if (!b || b.textContent.trim().length <= 3) return C.t4.text;
      if (!p9DlgOk(D)) return C.t4.tgt;
      if (!D.script.tag) return FB.noScript;
      if (!D.script.atEnd) return FB.scriptPlace;
      return null;
    },
    sample: ['<button … data-bs-toggle="menu">…</button>', '<div class="menu">…</div>', '<button … data-bs-target="#xabar">…</button>', '<div class="dialog-body"><p>…</p></div>', BP_SCRIPT],
    onSolved: (st) => store.set('myDoc', P9_PRE(pk, P9.myH).concat([st.code.replace(/\s+$/, '')], ['</body>']).join('\n'))
  })
);

// ── Тексты. Звучат: say, broke, done, ok, hints, фразы целей, drillNo, fin.say; печатаются: eyebrow, ask, roles, list. ──
const FIN_PREV = C.fin;
const T3_PREV = C.t3;
const T4_PREV = C.t4;
const T5_PREV = C.t5;
const S1_PREV = C.s1;
for (const key of Object.keys(C)) delete C[key];
Object.assign(C, {
  s1: {
    eyebrow: S1_PREV.eyebrow,
    say: L3("Yana salom! Musobaqa sahifasiga yangi narsa qo'shdim: Yozilish tugmasi. Uni bosing: sahifa ustida yozilish oynasi chiqadi. Bu safar hamma so'zni ikki marta tekshirdim, yangilashdan keyin ham oyna ochilaveradi. Siz nima deb o'ylaysiz? Qani, «Yangilash»ni bosib ko'ramiz!",
      'Снова привет! Я добавил на страницу турнира новое: кнопку «Записаться». Нажми её: поверх страницы появится окно записи. В этот раз я дважды проверил все слова, после обновления окно всё равно будет открываться. Как думаешь? Давай нажмём «Обновить».',
      'Hi again! I added something new to the contest page: a Sign up button. Tap it: a sign-up window appears over the page. This time I checked every word twice, so the window will still open after the update. What do you think? Let’s tap “Refresh”.'),
    broke: L3("Voy, yana buzildi! Menyu joyida, uni o'tgan safar o'zingiz tuzatgansiz. Lekin Yozilish tugmasi oddiy bo'lib qoldi, oyna ochilmayapti, varaqlar ham o'chdi.",
      'Опять то же самое! Меню на месте, его ты чинил в прошлый раз. Но кнопка «Записаться» стала простой, окно не открывается, вкладки погасли.',
      'The same thing again! The menu is still there, you fixed it last time. But the Sign up button turned plain, the window doesn’t open, and the tabs went dark.'),
    done: L3("Ko'rdingizmi, ikki marta tekshirganim ham yordam bermadi: yangilash baribir so'zlarni o'chirib yubordi. Darsdagi topishmoq esingizdami? Oyna uchun alohida sahifa kerak emas: u shu sahifaning o'zida, tugma bosilguncha yashirin turadi. To'rtta sahifani birma-bir tuzatamiz, oxirgisi esa sizniki bo'ladi.",
      'Видишь, моя двойная проверка не помогла: обновление всё равно стёрло слова. Помнишь загадку урока? Для окна не нужна отдельная страница: оно на этой же странице и спрятано до нажатия. Починим четыре страницы по одной, а последняя будет твоей.',
      'See, my double check didn’t help: the update erased the words anyway. Remember the lesson’s riddle? A window doesn’t need its own page: it’s on this very page, hidden until you tap. Let’s fix four pages one by one, and the last one will be yours.'),
    ask: S1_PREV.ask,
    askDone: L3("To'rtta sahifada oynani tiklaymiz", 'Восстановим окно на четырёх страницах', 'Let’s restore the window on four pages')
  },
  t1: {
    eyebrow: L3("Yozilish", 'Запись', 'Sign-up'),
    say: L3("Birinchi sahifa: yozilish. Yozilish tugmasini bosib ko'ring: oyna o'rniga hech narsa ochilmayapti! Men bu tugmani menyu tugmasidan nusxalab olibman-u, so'zini almashtirishni unutibman. Oyna ochilishi uchun qaysi so'z kerak edi?",
      'Первая страница: запись. Нажми «Записаться»: окно не открывается! Я скопировал эту кнопку с кнопки меню и забыл поменять слово. Какое слово нужно, чтобы открылось окно?',
      'The first page is the sign-up. Tap Sign up: the window doesn’t open! I copied this button from the menu button and forgot to change the word. Which word does a window need?'),
    ask: L3("Tugma oynani ochsin", 'Пусть кнопка открывает окно', 'Make the button open the window'),
    ok: L3("Zo'r! Oyna ochildi. Yopish tugmasi bilan yopib, yana ochib ko'ring!", 'Здорово! Окно открылось. Закрой его кнопкой «Закрыть» и открой снова!', 'Great! The window opened. Close it with the Close button and open it again!'),
    hints: [
      L3("Yozilish tugmasining data-bs-toggle qiymatiga qarang: u yerda menyuning so'zi turibdi-ku.", 'Посмотри на data-bs-toggle у кнопки «Записаться»: там же слово меню.', 'Look at data-bs-toggle on the Sign up button: that’s the menu’s word.'),
      L3("Menyuni menu ochadi, oynani esa dialog. Ramkaga dialog deb yozing.", 'Меню открывает menu, а окно — dialog. Впиши в рамку dialog.', 'menu opens a menu, and dialog opens a window. Write dialog in the frame.'),
      L3("Kod ostidagi namuna oyna tugmasining to'g'ri qatorini ko'rsatyapti. data-bs-toggle qiymatini undan ko'chiring.", 'Образец под кодом показывает верную строку кнопки окна. Перепиши из неё значение data-bs-toggle.', 'The example under the code shows the window button’s correct line. Copy the data-bs-toggle value from it.')
    ],
    no: L3("Tugma hali oynani ochmayapti. Oyna uchun data-bs-toggle qiymati dialog bo'ladi.", 'Кнопка пока не открывает окно. Для окна у data-bs-toggle значение dialog.', 'The button doesn’t open the window yet. For a window, data-bs-toggle is dialog.'),
    drill: L3("endi oynaning o'zini bezang", 'теперь оформи само окно', 'now style the window itself'),
    drillNo: L3("Oyna ochiladi, lekin bezaksiz. dialog tegining class qiymatiga ham dialog so'zini yozing.", 'Окно открывается, но без оформления. Впиши слово dialog и в class тега dialog.', 'The window opens, but it has no styling. Write the word dialog in the dialog tag’s class too.')
  },
  t2: Object.assign({}, T3_PREV, {
    say: L3("Ikkinchi sahifa: musobaqa kuni. Bu yerda oyna umuman yo'q. Bootstrap saytidagi Dialog namunasini nusxalab, shu yerga qo'ying. Keyin uni moslang: Dialog title o'rniga o'z sarlavhangizni, inglizcha matn o'rniga musobaqa haqida o'z matningizni yozasiz.",
      'Вторая страница: день турнира. Здесь окна совсем нет. Скопируй пример Dialog с сайта Bootstrap и вставь сюда. Потом подгони: вместо Dialog title — свой заголовок, вместо английского текста — свой текст о турнире.',
      'The second page is the contest day. There’s no window here at all. Copy the Dialog example from the Bootstrap site and paste it here. Then adapt it: your own heading instead of Dialog title, and your own text about the contest instead of the English one.'),
    hints: [T3_PREV.hints[0], T3_PREV.hints[1],
      L3("Namunada oynaning sarlavhasi va matni turadigan qatorlar ko'rsatilgan. Shu ikki joyga o'z so'zlaringizni yozing.", 'В образце показаны строки, где стоят заголовок и текст окна. Впиши в эти два места свои слова.', 'The example shows the lines where the window’s heading and text go. Write your own words in those two places.')],
    drill: L3("endi pastki tugmaga o'z yozuvingizni qo'ying", 'теперь напиши свою надпись на нижней кнопке', 'now put your own label on the bottom button'),
    drillNo: L3("Pastki tugmada hali saytdagi Save changes yozuvi turibdi. Uni o'zingizniki bilan almashtiring, masalan, Yuborish.", 'На нижней кнопке ещё Save changes с сайта. Замени его своим, например «Отправить».', 'The bottom button still says Save changes from the site. Replace it with your own, for example Send.')
  }),
  t3: Object.assign({}, T4_PREV, {
    say: L3("Uchinchi sahifani eski darslikdan ko'chiribman: menyu ham, oyna ham ochilmayapti. Kodda ikkita xato yashiringan: bittasi eski misollardagi nom, ikkinchisi tushib qolgan belgi. Topib, tuzata olasizmi?",
      'Третью страницу я списал из старого учебника: не открывается ни меню, ни окно. В коде спрятались две ошибки: одна — имя пятой версии, другая — пропущенный знак. Найдёшь и починишь?',
      'I copied the third page from an old tutorial: neither the menu nor the window opens. Two mistakes are hiding in the code: one is a version 5 name, the other is a missing symbol. Can you find and fix them?'),
    hints: [T4_PREV.hints[0], T4_PREV.hints[1],
      L3("Kodingizdagi ikkala tugmani kod ostidagi to'g'ri qatorlar bilan solishtiring va farqini tuzating.", 'В образце верные строки обеих кнопок. Сравни с ними кнопки в своём коде и исправь разницу.', 'The example has the correct lines for both buttons. Compare your buttons with them and fix the difference.')]
  }),
  t4: Object.assign({}, T5_PREV, {
    say: L3("To'rtinchi sahifa sizniki: o'z musobaqangiz sahifasi! Unda menyu ham, oyna ham bor, lekin ular yig'ilmagan: menyu tugmasi va qutisida so'z yo'q, oynada matn yo'q, oyna tugmasi oynani bilmaydi, script qatori ham yo'q. Ro'yxatdagi to'rtta shartni bajaring.",
      'Четвёртая страница твоя: страница твоего турнира! В ней есть меню и окно, но они не собраны: у кнопки и коробки меню нет слов, в окне нет текста, кнопка окна не знает окно, и строки script нет. Выполни четыре условия из списка.',
      'The fourth page is yours: your own contest page! It has a menu and a window, but they aren’t put together: the menu button and box have no words, the window has no text, the window button doesn’t know the window, and there’s no script line. Meet the four conditions on the list.'),
    hints: [T5_PREV.hints[0], T5_PREV.hints[1],
      L3("O'z kodingizni namuna bilan qatorma-qator solishtiring: unda sahifaning hamma kerakli qatorlari bor.", 'В образце есть все нужные строки страницы. Сверь с ними свой код по одной.', 'The example has all the page’s lines you need. Compare your code with them one by one.')]
  }),
  fin: {
    eyebrow: FIN_PREV.eyebrow,
    say: [
      { k: null, text: L3("Hamma menyu va oynalar yana ochilyapti! Qarang, bu sizning sahifangiz.", 'Все меню и окна снова открываются! Смотри, это твоя страница.', 'All the menus and windows open again! Look, this is your page.') },
      { k: 'a', text: L3("Oyna sahifaning o'zida yashirin turadi, uni dialog tegi yasaydi: alohida sahifa kerak emas.", 'Окно, то есть тег dialog, спрятано на этой же странице: отдельная страница не нужна.', 'The window, that is, the dialog tag, sits hidden on the same page: no separate page needed.') },
      { k: 'b', text: L3("Oynani tugma ochadi: data-bs-toggle qiymati dialog bo'ladi, data-bs-target ichida esa panjara va oynaning id atributidagi nom turadi.", 'Окно открывает кнопка: data-bs-toggle со значением dialog, а в data-bs-target — решётка и id окна.', 'A button opens the window: data-bs-toggle is dialog, and data-bs-target holds a hash and the window’s id.') },
      { k: 'c', text: L3("Oyna ichini uchta quti tartiblaydi: dialog-header, dialog-body va dialog-footer. Yopish tugmasiga esa data-bs-dismiss kerak.", 'Внутри окна порядок держат три коробки: dialog-header, dialog-body и dialog-footer. А кнопке закрытия нужен data-bs-dismiss.', 'Three boxes keep the window tidy: dialog-header, dialog-body and dialog-footer. And the close button needs data-bs-dismiss.') },
      { k: 'd', text: L3("Menyu ham, oyna ham script qatori bilan ishlaydi. dropdown va modal esa eski misollarda uchraydi.", 'И меню, и окно работают благодаря строке script. А dropdown и modal встречаются в старых примерах.', 'Both the menu and the window work thanks to the script line. And dropdown and modal show up in old examples.') },
      FIN_PREV.say[FIN_PREV.say.length - 1]
    ],
    roles: {
      a: L3("dialog: yashirin oyna", 'dialog: спрятанное окно', 'dialog: a hidden window'),
      b: L3("data-bs-target: #id", 'data-bs-target: #id', 'data-bs-target: #id'),
      c: L3("header · body · footer", 'header · body · footer', 'header · body · footer'),
      d: L3("script, eski nomlar yo'q", 'script, без старых имён', 'script, no old names')
    },
    ask: FIN_PREV.ask
  }
});
