// Практика 8 «Анкета записи», ЧАСТЬ 2: галочка, кружок и переключатель (tools/bsp/build-parts.mjs, 29.11.2026).
// Тема — часть 2 урока 8 (tools/qism/conf-bootstrap/08.mjs): check, radio, switch в обёртке form-field, кнопка отправки;
// form-control и form-label части 1 — опора. Хук — второе «обновление»: поля целы, у галочки, переключателя и кнопки
// пропали слова. Задания:
//   т1 НОВОЕ — check в пустой class у галочки, слова раздела Checkbox · Radio с сайта (доп.: form-field у обёртки);
//   т2 — прежнее т3: переключатель с сайта (Forms → Switch), своя подпись (доп.: галочка Checkbox);
//   т3 — прежнее т4: имена версии 5 form-select, form-check, form-check-input (доп.: кружок radio);
//   т4 — прежнее т5: своя анкета. Вывод Fin — прежний, тексты под часть 2.

Object.assign(P7, {
  t1p2: L3("Rozilik", 'Согласие', 'Consent'), t2p2: L3("Yangiliklar", 'Новости', 'News'), t3p2: L3("Guruh", 'Группа', 'Group')
});
const P8_DOCS_CHK = { page: L3("Forms · Checkbox · Radio", 'Forms · Checkbox · Radio', 'Forms · Checkbox · Radio'), items: [
  { k: 'c', title: 'Checkbox · Radio', chips: ['form-field', 'check', 'radio'], copy: false }
] };
// Переключатель на крючке: on — со словами сайта, иначе без class.
const p8Sw = (t, on) => '    <div' + (on ? ' class="form-field"' : '') + '>\n      <div' + (on ? ' class="switch"' : '') + '>\n        <input type="checkbox" id="yangi" role="switch" switch>\n      </div>\n      <label for="yangi">' + t + '</label>\n    </div>';

// Четыре страницы части 2: согласие (новая), новости, группа и своя анкета (прежние).
PR.tabs.splice(0, PR.tabs.length,
  { ico: 'star', c: '#FA4F28', name: P7.t1p2, file: 'rozilik.html' },
  { ico: 'book', c: '#7C3AED', name: P7.t2p2, file: 'yangiliklar.html' },
  { ico: 'leaf', c: '#F59E0B', name: P7.t3p2, file: 'guruh.html' },
  { ico: 'heart', c: '#E44D8A', name: P7.mine, file: 'my.html' }
);
// Крючок части 2: поле имени цело и до, и после сбоя; пропадают слова галочки, переключателя и кнопки.
PR.hook = {
  vw: 480,
  doc: (pk, on) => P7_PRE(pk).concat([p7L('ism', pk(P7.name)), p7I('text', 'ism'), p7Chk(pk(P7.agree), on ? {} : { f: false, c: false }),
    p8Sw(pk(P7.news), on), p7Btn(pk, on ? null : false)], P7_POST).join('\n')
};

const PREV = PR.tasks.slice();
const renum = (f, n) => (pk, store) => Object.assign(f(pk, store), { id: 't' + n, num: n, C: C['t' + n] });
PR.tasks.splice(0, PR.tasks.length,
  // Т1 · НОВОЕ: пустой class у галочки — check (слова раздела Checkbox · Radio); доп. — form-field у обёртки.
  (pk) => bpTask(1, {
    kind: 'write-class', vw: 480, pre: P7_PRE(pk), post: P7_POST, docs: () => P8_DOCS_CHK,
    code0: p7Chk(pk(P7.agree), { c: '' }), answer: p7Chk(pk(P7.agree)),
    goal: (D) => (D.q('input[type="checkbox"].check') ? null : D.q('input.radio') ? C.t1.radio : C.t1.no),
    sample: ['<input type="checkbox" id="rozi" class="check">'],
    drill: { code0: p7Chk(pk(P7.agree), { f: '' }), answer: p7Chk(pk(P7.agree)),
      goal: (D) => (D.q('.form-field > input.check') ? null : C.t1.drillNo) }
  }),
  // Т2 · прежнее т3: переключатель с сайта (Forms → Switch), своя подпись.
  renum(PREV[2], 2),
  // Т3 · прежнее т4: имена версии 5 → form-control, form-field, check.
  renum(PREV[3], 3),
  // Т4 · прежнее т5: своя анкета.
  renum(PREV[4], 4)
);

// ── Тексты. Звучат: say, broke, done, ok, hints, no …; печатаются: eyebrow, ask, roles, list. ──
const T3_PREV = C.t3, T4_PREV = C.t4, T5_PREV = C.t5, FIN_PREV = C.fin;
for (const key of Object.keys(C)) delete C[key];
Object.assign(C, {
  s1: {
    eyebrow: L3("Ro'yxat formasi", 'Анкета записи', 'Sign-up form'),
    say: L3("Yana salom! Formamiz endi to'liq: qoidalarga rozilik galochkasi, yangiliklar uchun yoqib-o'chirgich va rangli Yuborish tugmasi qo'shildi. Uni saqlab qo'yish uchun yana bir marta yangilayman. Bu safar hammasi joyida qoladi, ishonaman! «Yangilash»ni bosing.",
      'Снова привет! Теперь анкета полная: добавились галочка согласия с правилами, переключатель новостей и цветная кнопка «Отправить». Чтобы сохранить её, обновлю ещё раз. В этот раз всё останется на месте, я уверен! Нажми «Обновить».',
      'Hi again! Now the form is complete: a checkbox for agreeing to the rules, a switch for the news and a colorful Send button were added. To save it, I’ll update once more. This time everything will stay in place, I’m sure! Tap “Refresh”.'),
    broke: L3("Eh, ishonchim oqlanmadi! Maydon joyida, lekin galochka, yoqib-o'chirgich va tugmaning so'zlari o'chib ketibdi.",
      'Эх, не оправдалась моя уверенность! Поле на месте, а слова галочки, переключателя и кнопки стёрлись.',
      'Oh well, so much for being sure! The field is fine, but the words of the checkbox, the switch and the button got erased.'),
    done: L3("Yaxshiyamki, teglar joyida turibdi, faqat class so'zlari yo'q. Endi navbat sizga! Oldin galochkani tiklaymiz, so'ng saytdan yoqib-o'chirgich olamiz, keyin eski misollardagi nomlarni tuzatamiz. Oxirgi sahifa esa butunlay sizniki bo'ladi.",
      'Хорошо, что теги на месте, нет только слов class. Теперь твоя очередь! Сначала вернём галочку, потом возьмём с сайта переключатель, потом починим имена из старых примеров. А последняя страница будет полностью твоей.',
      'Luckily the tags are in place, only the class words are gone. Now it’s your turn! First we bring back the checkbox, then take a switch from the site, then fix names from old examples. And the last page will be all yours.'),
    ask: L3("«Yangilash» tugmasini bosing", 'Нажми «Обновить»', 'Tap “Refresh”'),
    askDone: L3("Galochka, yoqib-o'chirgich, tuzatish va o'z formangiz", 'Галочка, переключатель, починка и своя анкета', 'Checkbox, switch, fixing and your own form')
  },
  t1: {
    eyebrow: L3("Rozilik", 'Согласие', 'Consent'),
    say: L3("Birinchi sahifadan boshlaymiz. Bu yerda qoidalarga rozilik galochkasi turibdi, lekin u brauzerning oddiy kichkina katakchasiga aylanib qolibdi. Qarang-chi, input tegining class qiymati bo'm-bo'sh. Kod ostidagi saytda galochka uchun qaysi so'z yozilgan? Shu so'zni bo'sh joyga yozing.",
      'Начнём с первой страницы. Здесь галочка согласия с правилами, но она превратилась в маленький обычный квадратик браузера. Смотри: у тега input пустой class. Какое слово для галочки написано на сайте под кодом? Впиши его в пустое место.',
      'Let’s start with the first page. There’s a checkbox for agreeing to the rules, but it turned into the browser’s plain little box. Look, the input tag’s class is empty. Which word for a checkbox is on the site under the code? Write it in the empty spot.'),
    ask: L3("Galochka chiroyli bo'lsin", 'Сделай галочку красивой', 'Make the checkbox nice'),
    ok: L3("Ajoyib! Endi bu Bootstrap galochkasi: kattaroq va chiroyli.", 'Отлично! Теперь это галочка Bootstrap: крупнее и красивее.', 'Great! Now it’s a Bootstrap checkbox: bigger and nicer.'),
    hints: [
      L3("Saytdagi kartada uchta so'z turibdi. Ulardan biri to'rtburchak galochka uchun, boshqasi dumaloq tanlov uchun. Bizga qaysi biri kerak?", 'На карточке сайта три слова. Одно для квадратной галочки, другое для круглого выбора. Какое нужно нам?', 'The site card has three words. One is for a square checkbox, another for a round choice. Which one do we need?'),
      L3("To'rtburchak galochka inglizchada check deyiladi, dumaloq tanlov esa radio. input tegiga check yozing.", 'Квадратная галочка по-английски — check, а круглый выбор — radio. Напиши тегу input слово check.', 'A square checkbox is check, and a round choice is radio. Write check on the input tag.'),
      L3("Namunada galochka form-field ichida turibdi, input tegining class qiymati check. Bo'sh ramkaga ham shuni yozing.", 'В образце галочка стоит внутри form-field, и у тега input class — check. Впиши это в пустую рамку.', 'In the example the checkbox sits inside form-field, and the input tag’s class is check. Write that in the empty frame.')
    ],
    no: L3("Hechqisi yo'q! Katakcha hali brauzerniki bo'lib turibdi. input tegiga check so'zi kerak.", 'Галочка всё ещё обычный квадратик. Тегу input нужно слово check.', 'The checkbox is still a plain box. The input tag needs the word check.'),
    radio: L3("radio dumaloq tanlov uchun so'z. To'rtburchak galochkaga esa check yoziladi.", 'radio — слово для круглого выбора. А квадратной галочке пишут check.', 'radio is the word for a round choice. A square checkbox gets check.'),
    drill: L3("endi galochkani o'rab turgan div tegiga so'z yozing", 'теперь впиши слово тегу div вокруг галочки', 'now write a word on the div around the checkbox'),
    drillNo: L3("Galochkani o'rab turgan div tegiga form-field so'zi kerak: u galochka bilan yozuvni bir juftga aylantiradi.", 'Тегу div вокруг галочки нужно слово form-field: оно делает из галочки и подписи одну пару.', 'The div around the checkbox needs the word form-field: it makes the checkbox and its label one pair.')
  },
  t2: Object.assign({}, T3_PREV, {
    say: L3("Galochka tayyor! Ikkinchi sahifada esa yangiliklar uchun yoqib-o'chirgich butunlay yo'qolibdi. Bootstrap saytining Switch sahifasidan tayyor namunani nusxalang-da, kodga qo'ying. Keyin yozuvini moslang: Default switch o'rniga yangiliklar haqida o'z yozuvingizni yozing.",
      'Галочка готова! А на второй странице переключатель новостей пропал совсем. Скопируй готовый пример со страницы Switch сайта Bootstrap и вставь в код. Потом подгони подпись: вместо Default switch напиши свою — про новости.',
      'The checkbox is done! And on the second page the news switch disappeared completely. Copy the ready example from the Switch page of the Bootstrap site and paste it into the code. Then adapt the label: write your own about the news instead of Default switch.'),
    hints: [
      L3("Kod ostidagi kartada Switch kodi turibdi, yonida nusxalash belgisi bor. Uni bosing, keyin «Qo'yish»ni bosing.", 'На карточке под кодом — код Switch, рядом значок копирования. Нажми его, потом «Вставить».', 'The card under the code has the Switch code with a copy icon next to it. Tap it, then Paste.'),
      L3("Qo'yilgan kodda label ichida Default switch yozuvi turibdi. Uni o'chirib, o'rniga o'zingiznikini yozing, masalan, Yangiliklarni olish.", 'Во вставленном коде в label стоит подпись Default switch. Сотри её и напиши свою, например «Получать новости».', 'In the pasted code, label says Default switch. Erase it and write your own, for example “Get the news”.'),
      L3("Namunada uch qavat bor: tashqarida form-field, ichida switch, yonida esa label. Bu qavatlarni buzmang, faqat yozuvni almashtiring.", 'В образце три слоя: снаружи form-field, внутри switch, рядом label. Слои не трогай, меняй только подпись.', 'The example has three layers: form-field outside, switch inside, and label beside it. Leave the layers alone and change only the label.')
    ],
    sample: L3("Yozuv hali saytdagidek inglizcha: Default switch. Uning o'rniga yangiliklar haqida o'z yozuvingizni yozing.", 'Подпись ещё английская, как на сайте: Default switch. Напиши вместо неё свою — про новости.', 'The label is still English like on the site: Default switch. Write your own about the news instead.')
  }),
  t3: Object.assign({}, T4_PREV, {
    say: L3("Uchinchi sahifani eski darslikdan ko'chirgan edim: endi guruh ro'yxati ham, rozilik galochkasi ham oddiy bo'lib qolibdi. Kodda eski misollardagi uchta nom bor. Ularni topib, oltinchi versiya so'zlariga almashtira olasizmi?",
      'Третью страницу я списал из старого учебника: и список групп, и галочка согласия стали обычными. В коде три имени из старых примеров. Найдёшь их и заменишь на слова шестой версии?',
      'I copied the third page from an old tutorial: both the group list and the consent checkbox turned plain. The code has three names from old examples. Can you find them and swap them for version six words?'),
    hints: [
      L3("Uchta so'zga qarang: form-select, form-check va form-check-input. Uchchalasi ham eski misollardagi nomlar.", 'Посмотри на три слова: form-select, form-check и form-check-input. Все три — имена из старых примеров.', 'Look at three words: form-select, form-check and form-check-input. All three are names from old examples.'),
      T4_PREV.hints[1],
      L3("Kod ostidagi kartada Forms bo'limining yangi so'zlari turibdi. Har bir eski nomni shu kartadagi yangisi bilan bittalab almashtirib chiqing.", 'На карточке под кодом — новые слова раздела Forms. Замени по одному каждое старое имя на новое с карточки.', 'The card under the code has the new words of the Forms section. Swap each old name for its new one from the card, one by one.')
    ]
  }),
  t4: Object.assign({}, T5_PREV, {
    say: L3("Oxirgi sahifa sizniki: musobaqaga yozilish formasi! Unda yozuv, maydon va tugma bor, lekin class qiymatlari bo'sh. Ularni to'ldiring, bo'sh qatorga esa saytdan galochka yoki yoqib-o'chirgich qo'yib, yozuvini o'zingiz yozing. Oyna ostidagi to'rtta shart tayyor bo'lganda yashil bo'lib yonadi.",
      'Последняя страница твоя: анкета записи на соревнование! В ней есть подпись, поле и кнопка, но class пустые. Заполни их, а в пустую строку вставь с сайта галочку или переключатель и напиши свою подпись. Четыре условия под окном загораются зелёным, когда готовы.',
      'The last page is yours: a contest sign-up form! It has a label, a field and a button, but the classes are empty. Fill them in, and paste a checkbox or switch from the site into the empty line with your own label. The four conditions under the window light up green when they’re done.'),
    hints: [T5_PREV.hints[0], T5_PREV.hints[1],
      L3("Kod ostidagi namunaga qarang: tugma eng oxirida turibdi, uning class qiymati btn-solid va theme-danger. Kodingizni ham shu tartibda yig'ing: yozuv, maydon, tanlov va tugma.", 'В образце кнопка стоит в конце, её class — btn-solid и theme-danger. Собери свой код в таком же порядке: подпись, поле, выбор и кнопка.', 'In the example the button is last, with the class btn-solid and theme-danger. Build your code in the same order: label, field, choice and button.')]
  }),
  fin: {
    eyebrow: FIN_PREV.eyebrow,
    say: [
      FIN_PREV.say[0],
      { k: 'a', text: L3("Galochka check, dumaloq tanlov radio, yoqib-o'chirgich esa switch bo'ladi.", 'Галочка — check, круглый выбор — radio, а переключатель — switch.', 'A checkbox is check, a round choice is radio, and a switch is switch.') },
      { k: 'b', text: L3("Ularni yozuvi bilan birga form-field o'rab turadi.", 'Вместе с подписью их обнимает form-field.', 'form-field wraps them together with their label.') },
      { k: 'c', text: L3("Maydonlarning hammasiga esa bitta form-control, yozuvga form-label beriladi.", 'А всем полям — одно form-control, подписи — form-label.', 'And all fields get one form-control, while labels get form-label.') },
      { k: 'd', text: L3("So'zlarni saytning Forms bo'limidan olasiz. form-select bilan form-check esa eski misollardagi nomlar.", 'Слова берёшь в разделе Forms на сайте. А form-select и form-check — имена из старых примеров.', 'You take the words from the Forms section of the site. And form-select and form-check are names from old examples.') },
      { k: null, text: L3("Tabriklayman! Keyingi darsda karusel yasaymiz, ya'ni aylanib turadigan rasmlar degani. Ko'rishguncha!", 'Поздравляю! На следующем уроке сделаем карусель, то есть листающиеся картинки. До встречи!', 'Congratulations! Next lesson we’ll build a carousel, a set of sliding pictures. See you!') }
    ],
    roles: {
      a: L3("check · radio · switch", 'check · radio · switch', 'check · radio · switch'),
      b: L3("form-field", 'form-field', 'form-field'),
      c: L3("form-control · form-label", 'form-control · form-label', 'form-control · form-label'),
      d: L3("Forms, eski nomlarsiz", 'Forms, без старых имён', 'Forms, no old names')
    },
    ask: FIN_PREV.ask
  }
});
// Цели прежних заданий читают свои тексты по старым номерам (C.t3 у Switch, C.t4 у починки, C.t5 у своей анкеты) —
// у переименованных заданий тексты свои, а цели берут нужные фразы отсюда.
const P8_GOALS = { t3: C.t2, t4: C.t3, t5: C.t4 };
PR.tasks.forEach((f, i) => {
  if (i === 0) return;
  PR.tasks[i] = (pk, store) => {
    const t = f(pk, store);
    const g = t.goal, dg = t.drill && t.drill.goal;
    const keyOld = 't' + (i + 2);
    const wrap = (fn) => (D, st) => { const save = C[keyOld]; C[keyOld] = P8_GOALS[keyOld]; try { return fn(D, st); } finally { C[keyOld] = save; } };
    t.goal = wrap(g);
    if (t.drill && dg) t.drill.goal = wrap(dg);
    return t;
  };
});
