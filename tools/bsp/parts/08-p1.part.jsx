// Практика 8 «Анкета записи», ЧАСТЬ 1: form-control и form-label (tools/bsp/build-parts.mjs, 29.11.2026).
// Тема — часть 1 урока 8 (tools/qism/conf-bootstrap/08.mjs): поля input, textarea и select — одно слово form-control,
// подписи — form-label. Галочки, кружки, переключатели и кнопка — часть 2: на крючке их нет. Задания:
//   т1 — прежнее: у подписи form-control → form-label (доп.: подпись телефона);
//   т2 — прежнее: form-control в пустой class у textarea (доп.: у select);
//   т3 НОВОЕ — поле почты с сайта (Forms → Form control): скопировать, вставить, своя подпись вместо Email address
//              (доп.: ещё одна пара «подпись + поле» для телефона);
//   т4 НОВОЕ — анкета для родителей: шесть пустых class — три подписи и три поля (доп.: опечатка form-contol).
// Вывод E1 — анкета из т4 и умения; дальше — часть 2 (галочка, кружок, переключатель).

Object.assign(P7, {
  t1p1: L3("Ism", 'Имя', 'Name'), t2p1: L3("Izoh", 'Комментарий', 'Comment'), t3p1: L3("Pochta", 'Почта', 'Email'), t4p1: L3("Ota-onalar", 'Родителям', 'Parents'),
  mail: L3("Ota-onaning pochtasi", 'Почта родителей', 'Parent’s email'),
  parents: L3("Ota-onalar uchun forma", 'Анкета для родителей', 'Form for parents'),
  pname: L3("Ota yoki onaning ismi", 'Имя мамы или папы', 'Mom’s or dad’s name')
});
const P8_FC_ANS = (pk) => '    <label for="exampleFormControlInput" class="form-label mb-2">' + pk(P7.mail) + '</label>\n    <input type="email" class="form-control" id="exampleFormControlInput" placeholder="name@example.com">';
const P8_TEL_ANS = (pk) => p7L('tel', pk(P7.phone)) + '\n' + p7I('tel', 'tel');
const P8_DOCS_FC = { page: L3("Forms · Form control", 'Forms · Form control', 'Forms · Form control'), items: [
  { k: 'fc', title: 'Form control · HTML', code: P7_FC }
] };
// Анкета для родителей: имя, комментарий, группа. v — class у всех шести тегов (null — верные слова).
const p8Parents = (pk, v) => [p7L('ism', pk(P7.pname), v), p7I('text', 'ism', v), p7L('izoh', pk(P7.note), v), p7Note(v), p7L('guruh', pk(P7.group), v), p7Sel(pk, v)].join('\n');
const p8Doc1 = (pk, code) => P7_PRE(pk, P7.parents).concat([String(code).replace(/\s+$/, '')], P7_POST).join('\n');

// Четыре страницы части 1: имя, комментарий (прежние), почта и анкета для родителей (новые); своей страницы нет.
PR.tabs.splice(0, PR.tabs.length,
  { ico: 'star', c: '#FA4F28', name: P7.t1p1, file: 'ism.html' },
  { ico: 'mail', c: '#0FA38E', name: P7.t2p1, file: 'izoh.html' },
  { ico: 'book', c: '#7C5CFA', name: P7.t3p1, file: 'pochta.html' },
  { ico: 'leaf', c: '#F59E0B', name: P7.t4p1, file: 'ota-onalar.html' }
);
// Крючок части 1: только поля и подписи (имя, комментарий, группа); после «Yangilash» у них нет слов форм.
PR.hook = {
  vw: 480,
  doc: (pk, on) => P7_PRE(pk).concat([p7L('ism', pk(P7.name), on ? null : false), p7I('text', 'ism', on ? null : false),
    p7L('izoh', pk(P7.note), on ? null : false), p7Note(on ? null : false), p7L('guruh', pk(P7.group), on ? null : false), p7Sel(pk, on ? null : false)], P7_POST).join('\n')
};
PR.ownDefault = (pk) => p8Doc1(pk, p8Parents(pk, null));

PR.tasks.splice(0, PR.tasks.length,
  // Т1 · слово у подписи в готовом class: подпись выглядела полем (form-control → form-label).
  (pk) => bpTask(1, {
    kind: 'change-word', vw: 480, pre: P7_PRE(pk), post: P7_POST,
    code0: p7L('ism', pk(P7.name), 'form-control') + '\n' + p7I('text', 'ism'), answer: p7L('ism', pk(P7.name)) + '\n' + p7I('text', 'ism'),
    goal: (D) => (D.has('label', 'form-label') ? null : C.t1.no),
    sample: ['<label for="tel" class="form-label">…</label>'],
    drill: { code0: p7L('tel', pk(P7.phone), 'form-control') + '\n' + p7I('tel', 'tel'), answer: P8_TEL_ANS(pk),
      goal: (D) => (D.has('label', 'form-label') ? null : C.t1.drillNo) }
  }),
  // Т2 · пустой class у textarea: одно слово для всех полей (form-control); доп. — у select.
  (pk) => bpTask(2, {
    kind: 'write-class', vw: 480, pre: P7_PRE(pk), post: P7_POST,
    code0: p7L('izoh', pk(P7.note)) + '\n' + p7Note(''), answer: p7L('izoh', pk(P7.note)) + '\n' + p7Note(),
    goal: (D) => (D.has('textarea', 'form-control') ? null : D.has('textarea', 'form-label') ? C.t2.label : C.t2.no),
    sample: ['<input type="text" id="ism" class="form-control">'],
    drill: { code0: p7L('guruh', pk(P7.group)) + '\n' + p7Sel(pk, ''), answer: p7L('guruh', pk(P7.group)) + '\n' + p7Sel(pk),
      goal: (D) => (D.has('select', 'form-control') ? null : C.t2.drillNo) }
  }),
  // Т3 · НОВОЕ: поле почты с сайта (Forms → Form control) — скопировать, вставить, своя подпись (доп.: пара для телефона).
  (pk) => bpTask(3, {
    kind: 'copy-adapt', vw: 480, pre: P7_PRE(pk), post: P7_POST, docs: () => P8_DOCS_FC,
    code0: '', answer: P8_FC_ANS(pk),
    goal: (D) => {
      if (!D.q('input')) return C.t3.noFld;
      if (!D.has('input', 'form-control') || !D.has('label', 'form-label')) return C.t3.cls;
      if (p7Sample(D)) return C.t3.sample;
      return D.text('label').length > 2 ? null : C.t3.noText;
    },
    sample: ['<label for="…" class="form-label mb-2">…</label>', '<input type="email" class="form-control" id="…">'],
    drill: { code0: P8_FC_ANS(pk), answer: P8_FC_ANS(pk) + '\n' + P8_TEL_ANS(pk),
      goal: (D) => (D.qa('input.form-control').length >= 2 && D.qa('label.form-label').length >= 2 ? null : C.t3.drillNo) }
  }),
  // Т4 · НОВОЕ: анкета для родителей — шесть пустых class: подписи form-label, поля (и select) form-control.
  (pk, store) => bpTask(4, {
    kind: 'write-class', vw: 480, pre: P7_PRE(pk, P7.parents), post: P7_POST,
    code0: p8Parents(pk, ''), answer: p8Parents(pk, null),
    goal: (D) => {
      if (D.qa('label').some((l) => !l.classList.contains('form-label'))) return C.t4.label;
      if (D.qa('input, textarea').some((f) => !f.classList.contains('form-control'))) return C.t4.field;
      return D.has('select', 'form-control') ? null : C.t4.sel;
    },
    sample: ['<label for="guruh" class="form-label">…</label>', '<select id="guruh" class="form-control">…</select>'],
    drill: { pre: P7_PRE(pk, P7.parents), code0: p7L('tel', pk(P7.phone)) + '\n' + p7I('tel', 'tel', 'form-contol'), answer: P8_TEL_ANS(pk),
      goal: (D) => (D.has('input', 'form-control') ? null : C.t4.drillNo) },
    onSolved: (st) => store.set('myDoc', p8Doc1(pk, st.code))
  })
);

Object.assign(UI, {
  finishP1: L3("Amaliyotni tugatish", 'Завершить практику', 'Finish the practice'),
  nextPart: L3("Keyingi dars: galochka, tanlov va yoqib-o'chirgich", 'Следующий урок: галочка, кружок и переключатель', 'Next lesson: checkbox, radio and switch')
});

// ── Тексты. Звучат: say, broke, done, ok, hints, no …; печатаются: eyebrow, ask, roles. ──
for (const key of Object.keys(C)) delete C[key];
Object.assign(C, {
  s1: {
    eyebrow: L3("Ro'yxat formasi", 'Анкета записи', 'Sign-up form'),
    say: L3("Salom! Mana, to'garakka yozilish formasi. Qarang-chi: har bir yozuv o'z maydonining ustida turibdi, maydonlar esa butun kenglikka cho'zilgan. Ism, izoh, guruh: hammasi joy-joyida. Saytda to'rtta sahifa bor. Endi saytni yangilash vaqti keldi. Qani, «Yangilash»ni bosing!",
      'Привет! Это анкета записи в кружок. Смотри: каждая подпись стоит над своим полем, а поля растянуты во всю ширину. Имя, комментарий, группа — всё на своих местах. На сайте четыре страницы. Сейчас я обновлю сайт, нажми «Обновить».',
      'Hi! This is the club sign-up form. Look: each label sits above its field, and the fields stretch the full width. Name, comment, group — everything is in place. The site has four pages. I’m about to update it, tap “Refresh”.'),
    broke: L3("Voy, nima bo'ldi? Yangilashda formaning so'zlari o'chib ketibdi! Maydonlar kichrayib, yozuvlar bilan bir qatorga tiqilib qoldi, varaqlar ham xiralashdi.",
      'Ой, что случилось? При обновлении стёрлись слова формы! Поля сжались и сбились в строку вместе с подписями, а вкладки погасли.',
      'Oh no, what happened? The update erased the form’s words! The fields shrank and got crammed into one line with the labels, and the tabs went dark.'),
    done: L3("Kodga qarang: label, input, textarea va select teglari joyida turibdi, faqat class so'zlari yo'q. Darsdagi topishmoq esingizdami? Har bir maydon turiga alohida so'z kerakmi? Javobini shu to'rtta sahifada bittalab tekshirib ko'ramiz.",
      'Посмотри на код: теги label, input, textarea и select на месте, нет только слов class. Помнишь загадку урока? Нужно ли каждому виду поля своё слово? Проверим ответ на этих четырёх страницах по одной.',
      'Look at the code: the label, input, textarea and select tags are in place, only the class words are gone. Remember the lesson’s riddle? Does each kind of field need its own word? Let’s check the answer on these four pages one by one.'),
    ask: L3("«Yangilash» tugmasini bosing", 'Нажми «Обновить»', 'Tap “Refresh”'),
    askDone: L3("To'rtta sahifada formani tiklaymiz", 'Восстановим анкету на четырёх страницах', 'Let’s restore the form on four pages')
  },
  t1: {
    eyebrow: L3("Ism", 'Имя', 'Name'),
    say: L3("Birinchi sahifadan boshlaymiz. Bu yerda ikkita maydon ko'rinib turibdi, lekin ulardan biri aslida yozuv! Men shoshib, yozuvga maydonning so'zini berib qo'yibman. label tegidagi so'zni almashtirib, yozuvni yana yozuvga aylantira olasizmi?",
      'Начнём с первой страницы. Тут видно два поля, но одно из них на самом деле подпись! Я в спешке дал подписи слово поля. Заменишь слово у тега label и снова сделаешь подпись подписью?',
      'Let’s start with the first page. There are two fields here, but one of them is actually a label! I was in a hurry and gave the label a field’s word. Can you swap the word on the label tag and turn it back into a label?'),
    ask: L3("Yozuv maydonga o'xshamasin", 'Пусть подпись не выглядит полем', 'Stop the label from looking like a field'),
    ok: L3("Zo'r! Endi yozuv yozuvdek, maydon esa maydondek ko'rinadi!", 'Здорово! Теперь подпись — подпись, а поле — поле!', 'Great! Now the label looks like a label and the field like a field!'),
    hints: [
      L3("label tegining class qiymatiga qarang: unda maydon uchun so'z turibdi. Yozuvning esa o'z so'zi bor.", 'Посмотри на class тега label: там слово для поля. А у подписи есть своё слово.', 'Look at the label tag’s class: it has the field word. Labels have a word of their own.'),
      L3("Yozuv inglizchada label deyiladi, shuning uchun uning so'zi form-label bo'ladi. form-control o'rniga shuni yozing.", 'Подпись по-английски — label, поэтому её слово — form-label. Напиши его вместо form-control.', 'A label is called label, so its word is form-label. Write it instead of form-control.'),
      L3("Namunada telefon yozuvi turibdi, uning class qiymati form-label. Ramkadagi so'zni ham shunga almashtiring.", 'В образце подпись телефона, и её class — form-label. Замени слово в рамке на такое же.', 'The example shows the phone label, and its class is form-label. Change the word in the frame to match.')
    ],
    no: L3("Hechqisi yo'q, yozuv hali maydonga o'xshab turibdi. label tegiga form-label so'zi kerak.", 'Подпись всё ещё похожа на поле. Тегу label нужно слово form-label.', 'The label still looks like a field. The label tag needs the word form-label.'),
    drill: L3("endi telefon yozuvini ham tuzating", 'теперь почини и подпись телефона', 'now fix the phone label too'),
    drillNo: L3("Telefon yozuvi ham maydonga o'xshab qolibdi. Unga ham form-label yozing.", 'Подпись телефона тоже похожа на поле. Напиши и ей form-label.', 'The phone label looks like a field too. Give it form-label as well.')
  },
  t2: {
    eyebrow: L3("Izoh", 'Комментарий', 'Comment'),
    say: L3("Ikkinchi sahifada katta matn maydoni kichkina va kulrang bo'lib qolibdi. Uning class qiymati bo'm-bo'sh. Xo'sh, katta maydonga alohida so'z kerakmi yoki oddiy maydonlarniki ham bo'laveradimi? Bo'sh joyga o'sha so'zni yozib ko'ring.",
      'На второй странице большое текстовое поле стало маленьким и серым. Его class совсем пустой. Так нужно ли большому полю своё слово или подойдёт слово обычных полей? Впиши его в пустое место.',
      'On the second page the big text field turned small and grey. Its class is completely empty. So, does a big field need its own word, or will the ordinary fields’ word do? Try writing it in the empty spot.'),
    ask: L3("Izoh maydoni boshqalardek bo'lsin", 'Пусть поле комментария будет как остальные', 'Make the comment field like the others'),
    ok: L3("Ajoyib! Bitta so'z yetdi, katta maydon ham chiroyli bo'ldi!", 'Отлично! Хватило одного слова — и большое поле тоже красивое!', 'Great! One word was enough, and the big field looks nice too!'),
    hints: [
      L3("textarea ham maydon, faqat kattaroq. Oddiy maydonlarga qaysi so'z berilardi?", 'textarea — тоже поле, только побольше. Какое слово давали обычным полям?', 'A textarea is a field too, just bigger. Which word did ordinary fields get?'),
      L3("Hamma maydonlarga bitta so'z yoziladi: form-control. Uni bo'sh class ichiga yozing.", 'Всем полям пишут одно слово: form-control. Впиши его в пустой class.', 'All fields get one word: form-control. Write it in the empty class.'),
      L3("Pastdagi oddiy input bilan solishtiring: uning class qiymati form-control. textarea tegining bo'sh ramkasiga ham aynan shu so'z tushadi.", 'В образце обычный input, и его class — form-control. В пустую рамку у textarea идёт ровно это слово.', 'The example shows an ordinary input with the class form-control. Exactly that word goes in the textarea’s empty frame.')
    ],
    no: L3("Qarang: izoh maydoni hali ham kichkina va kulrang. textarea tegiga form-control so'zini bering.", 'Поле комментария пока маленькое. Дай тегу textarea слово form-control.', 'The comment field is still small. Give the textarea tag the word form-control.'),
    label: L3("form-label faqat yozuvga yoziladi. Maydonning o'zi esa form-control bilan bezaladi.", 'form-label — слово для подписи. А само поле оформляет form-control.', 'form-label is the word for labels. The field itself is styled by form-control.'),
    drill: L3("endi guruh ro'yxatini ham chiroyli qiling", 'теперь сделай красивым и список групп', 'now make the group list nice too'),
    drillNo: L3("Oltinchi versiyada select ham form-control bilan bezaladi. Bo'sh class ichiga shu so'zni yozing.", 'В Bootstrap 6 и select оформляют словом form-control. Впиши его в пустой class.', 'In Bootstrap 6 a select is styled with form-control too. Write it in the empty class.')
  },
  t3: {
    eyebrow: L3("Pochta", 'Почта', 'Email'),
    say: L3("Uchinchi sahifaga ota-onaning pochtasi uchun maydon kerak, lekin u umuman yo'q. Uni noldan yozmaymiz: Bootstrap saytining Form control sahifasida tayyor namuna turibdi, unda yozuv ham, maydon ham bor. Nusxalang-da, kodga qo'ying. Keyin yozuvni moslang: Email address o'rniga o'z yozuvingizni yozing.",
      'Третьей странице нужно поле для почты родителей, а его нет совсем. Писать его с нуля не будем: на странице Form control сайта Bootstrap есть готовый пример с подписью и полем. Скопируй его и вставь в код. Потом подгони подпись: вместо Email address напиши свою.',
      'The third page needs a field for a parent’s email, and there isn’t one at all. We won’t write it from scratch: the Form control page of the Bootstrap site has a ready example with a label and a field. Copy it and paste it into the code. Then adapt the label: write your own instead of Email address.'),
    ask: L3("Saytdan pochta maydonini oling va yozuvini moslang", 'Возьми с сайта поле почты и подгони подпись', 'Take the email field from the site and adapt its label'),
    ok: L3("Qoyil! Saytdagi maydon endi to'garak formasida turibdi.", 'Вот это да! Поле с сайта теперь в анкете кружка.', 'Wow! The site’s field is now in the club’s form.'),
    hints: [
      L3("Kod ostidagi getbootstrap.com kartasida Form control kodi turibdi. Yonidagi nusxalash belgisini bosing, keyin «Qo'yish»ni bosing.", 'На карточке getbootstrap.com под кодом — код Form control. Нажми значок копирования рядом с ним, потом «Вставить».', 'The getbootstrap.com card under the code has the Form control code. Tap the copy icon next to it, then Paste.'),
      L3("Qo'yilgan kodda label ichida Email address yozuvi turibdi. Uni o'chirib, o'rniga o'z yozuvingizni yozing, masalan, ota-onaning pochtasi.", 'Во вставленном коде внутри label написано Email address. Сотри это и напиши свою подпись, например «Почта родителей».', 'In the pasted code, the label says Email address. Erase it and write your own label, for example “Parent’s email”.'),
      L3("Kod ostidagi namunaga qarang-chi: label bilan input juftlikda turibdi: birida form-label, ikkinchisida form-control. Sizda ham shu juftlik qolsin, faqat yozuv o'zingizniki bo'lsin.", 'В образце label и input стоят парой: у одного form-label, у другого form-control. Оставь у себя такую же пару, только подпись — твоя.', 'In the example label and input come as a pair: one has form-label, the other form-control. Keep the same pair, only with your own label.')
    ],
    noFld: L3("Sahifada pochta maydoni hali yo'q. Saytdan Form control namunasini nusxalab, kodga qo'ying.", 'На странице пока нет поля почты. Скопируй пример Form control с сайта и вставь в код.', 'There’s no email field on the page yet. Copy the Form control example from the site and paste it into the code.'),
    cls: L3("Saytdagi so'zlardan biri yo'qolib qolibdi: label tegiga form-label, input tegiga form-control kerak.", 'Одно из слов с сайта потерялось: тегу label нужно form-label, а тегу input — form-control.', 'One of the site’s words got lost: the label tag needs form-label, and the input tag needs form-control.'),
    sample: L3("Yozuv hali saytdagidek inglizcha. Email address o'rniga o'z yozuvingizni yozing.", 'Подпись ещё английская, как на сайте. Напиши свою вместо Email address.', 'The label still has the site’s text. Write your own instead of Email address.'),
    noText: L3("Yozuv bo'sh qolibdi. label ichiga o'z yozuvingizni yozing.", 'Подпись осталась пустой. Напиши свою подпись внутри label.', 'The label is empty. Write your own label inside label.'),
    drill: L3("endi xuddi shunday telefon maydonini ham qo'shing", 'теперь так же добавь поле телефона', 'now add a phone field the same way'),
    drillNo: L3("Ikkinchi juftlik hali tayyor emas. Pastiga form-label bilan yozuv va form-control bilan telefon maydonini yozing.", 'Вторая пара пока не готова. Допиши ниже подпись с form-label и поле телефона с form-control.', 'The second pair isn’t ready yet. Add a label with form-label and a phone field with form-control below.')
  },
  t4: {
    eyebrow: L3("Ota-onalar", 'Родителям', 'Parents'),
    say: L3("To'rtinchi sahifa ota-onalar uchun forma bo'ladi. Unda uchta maydon bor: ism, izoh va guruh. Lekin bu safar hamma class qiymatlari bo'm-bo'sh! Har bir yozuvga va har bir maydonga kerakli so'zni o'zingiz yozasiz. Endi bilasiz-ku: maydonlar har xil bo'lsa ham, ularning so'zi bitta.",
      'Четвёртая страница — анкета для родителей. В ней три поля: имя, комментарий и группа. Но на этот раз все class пустые! Каждой подписи и каждому полю нужное слово впишешь сам. Ты ведь уже знаешь: поля разные, а слово у них одно.',
      'The fourth page is a form for parents. It has three fields: name, comment and group. But this time every class is empty! You’ll write the right word for each label and each field yourself. You already know it: the fields are different, but they share one word.'),
    ask: L3("Hamma yozuv va maydonlarga so'z yozing", 'Впиши слова всем подписям и полям', 'Write the words for all labels and fields'),
    ok: L3("To'ppa-to'g'ri! Uchala yozuvda form-label, uchala maydonda form-control turibdi.", 'В точку! У всех трёх подписей form-label, у всех трёх полей form-control.', 'Spot on! All three labels have form-label, and all three fields have form-control.'),
    hints: [
      L3("Kodda oltita bo'sh class bor. Oldin uchta label tegini to'ldiring, keyin maydonlarga o'tasiz.", 'В коде шесть пустых class. Сначала заполни три тега label, потом переходи к полям.', 'There are six empty classes in the code. First fill the three label tags, then move on to the fields.'),
      L3("Yozuvlarning hammasiga form-label yoziladi. input, textarea va select tegiga esa bitta so'z: form-control.", 'Всем подписям пишут form-label. А тегам input, textarea и select — одно слово: form-control.', 'All labels get form-label. And the input, textarea and select tags get one word: form-control.'),
      L3("Ana, namunada label bilan select juftligi to'ldirib qo'yilgan. Kodingizdagi har bir juftlikni xuddi shunday to'ldirib chiqing.", 'В образце заполнена пара label и select. Заполни так же каждую пару в своём коде.', 'The example has the label and select pair filled in. Fill every pair in your code the same way.')
    ],
    label: L3("Yozuvlarga qarang-chi: ulardan biri hali so'zsiz. Har bir label tegiga form-label yozing.", 'Одна из подписей пока без слова. Напиши form-label каждому тегу label.', 'One of the labels has no word yet. Write form-label on every label tag.'),
    field: L3("Maydonlardan biri hali oddiy turibdi. input va textarea tegiga form-control kerak.", 'Одно из полей пока обычное. Тегам input и textarea нужно form-control.', 'One of the fields is still plain. The input and textarea tags need form-control.'),
    sel: L3("Guruh ro'yxati hali oddiy. Esingizdami, select ham form-control bilan bezaladi.", 'Список групп пока обычный. Помнишь, select тоже оформляют словом form-control.', 'The group list is still plain. Remember, a select is styled with form-control too.'),
    drill: L3("endi bu maydondagi so'zni tuzating", 'теперь почини слово у этого поля', 'now fix the word on this field'),
    drillNo: L3("Maydon hali oddiy. form-control so'zini harfma-harf tekshirib, to'liq yozing.", 'Поле пока обычное. Проверь слово form-control по буквам и напиши его полностью.', 'The field is still plain. Check form-control letter by letter and write it in full.')
  },
  e1: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Mana, to'rttala sahifadagi forma yana tartibli! Formani o'z so'zlaringiz bilan tikladingiz, rahmat!", 'Анкета на всех четырёх страницах снова в порядке! Ты вернул её своими словами, спасибо!', 'The form is neat again on all four pages! You brought it back with your own words, thank you!') },
      { k: 'a', text: L3("Yozuvga form-label beriladi, shunda u o'z maydonining ustida turadi.", 'Подписи дают form-label, и она встаёт над своим полем.', 'Labels get form-label, and then they sit above their fields.') },
      { k: 'b', text: L3("input, textarea va hatto select: hammasi bitta form-control so'zi bilan bezaladi. Topishmoqning javobi ham shu edi.", 'input, textarea и даже select — всё оформляет одно слово form-control. В этом и была разгадка.', 'input, textarea and even select — one word, form-control, styles them all. That was the riddle’s answer.') },
      { k: 'c', text: L3("Tayyor maydonni Bootstrap saytining Form control sahifasidan olasiz: nusxalaysiz-da, yozuvini o'zingizga moslaysiz.", 'Готовое поле берёшь на странице Form control сайта Bootstrap: копируешь и подгоняешь подпись под себя.', 'You take a ready field from the Form control page of the Bootstrap site: copy it and adapt its label.') },
      { k: null, text: L3("Barakalla! Lekin formada hali galochka ham, tugma ham yo'q-ku. Ularni keyingi darsda qo'shamiz. Tayyormisiz?", 'Молодец! Но в анкете пока нет ни галочки, ни кнопки. Их добавим на следующем уроке. Готов?', 'Well done! But the form still has no checkbox and no button. We’ll add them in the next lesson. Ready?') }
    ],
    roles: {
      a: L3("form-label: yozuv", 'form-label: подпись', 'form-label: label'),
      b: L3("form-control: input, textarea, select", 'form-control: input, textarea, select', 'form-control: input, textarea, select'),
      c: L3("saytdan: Form control", 'с сайта: Form control', 'from the site: Form control')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
});

// ─────────────────────────────────────────────────────────────────────────────
// E1 · ВЫВОД ЧАСТИ 1: четыре вкладки горят, на странице — анкета для родителей из т4; плашки загораются за речью.
// ─────────────────────────────────────────────────────────────────────────────
function E1({ p }) {
  const pick = usePick();
  const store = useStore();
  const c = C.e1;
  const [speaker, , spoken] = useVoice(c.say.map((x, i) => ({ text: x.text, pose: i === c.say.length - 1 ? 'curious' : i === 0 ? 'celebrate' : 'point' })));
  const canGo = useAdvanceGate(true, spoken);
  useEffect(() => { const t = setTimeout(() => celebrate(), 900); return () => clearTimeout(t); }, []);
  const curK = (c.say.find((x) => x.text === speaker.text) || {}).k || null;
  const tabs = useCpTabs(true);
  const own = store.get('myDoc') || PR.ownDefault(pick);
  const keys = Object.keys(c.roles);
  const COLS = ['#FA4F28', '#7C5CFA', '#0FA38E', '#F59E0B'];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.ask}
      nav={<><BackBtn onPrev={p.prev} /><NextBtn disabled={!canGo} onClick={p.finish} label={UI.finishP1} /></>}>
      <Sheet cls="cp-sheet cp-fin">
        <KzAsk text={c.ask} />
        <div className={'cp-work' + (PR.ownVw ? ' has-phone' : '')}>
          <div className="cp-side">
            <CpBrowser tabs={tabs} cur={3}><BpPage full={own} vw={PR.ownVw} /></CpBrowser>
            <div className="cp-ready"><Icon name="check" size={16} />{pick(UI.workReady)}</div>
          </div>
          <div className="cp-main">
            <CpCode lines={String(own).split('\n')} />
            <div className="kz-roles cp-roles">
              {keys.map((k, i) => (
                <span key={k} className={'kz-role' + (curK === k ? ' is-on' : '')} style={{ '--c': COLS[i % COLS.length] }}>
                  <i aria-hidden="true" />{pick(c.roles[k])}
                </span>
              ))}
            </div>
            <div className="kz-next"><Icon name="doc" size={18} /><span><b>{pick(UI.nextPart)}</b></span></div>
          </div>
        </div>
      </Sheet>
    </StageB>
  );
}
