// Практика 13 «Музыкальный сайт Коди», ЧАСТЬ 1: цвет под мышкой и transform (tools/cssp/build-parts.mjs, 28.11.2026).
// Тема — часть 1 урока 13: :hover (правило работает только под мышкой, цвет фона и цвет букв) и transform: scale, rotate,
// translate в обычном правиле (работает всегда). Вместе hover и transform, а также cursor — часть 2. Хук — первое
// «обновление»: CSS стёрт, но старый черновик уцелел (простые цвета кнопок и два недописанных правила). Задания:
// т1 заменить серый на оранжевый в hover-правиле (прежнее Т1), т2 НОВОЕ — вписать color: white в пустое hover-правило (буквы
// на тёмной кнопке), т3 НОВОЕ — правило целиком: стикеры наклонены на 20 градусов (rotate, без hover), т4 НОВОЕ — два
// правила одного элемента: всегда крупнее (scale 1.2) и под мышкой золотой фон. Пробел перед :hover (загадка урока, её
// разгадка — в части 2 урока) здесь не объясняется: только «пиши слитно». Вывод E1 — карточка трека дня с правилами ученика.

Object.assign(P13, {
  radio: L3("Radio", 'Радио', 'Radio'),
  radioP: L3("Efirda: «Tong musiqasi»", 'В эфире: «Утренняя музыка»', 'On air: “Morning music”'),
  stickers: L3("Stikerlar", 'Стикеры', 'Stickers'),
  track: L3("Kun treki", 'Трек дня', 'Track of the day'),
  trackCard: L3("«Bahor qo'shig'i»", '«Весенняя песня»', '“Spring Song”')
});
const p13Radio = p13Btn(P13.radio, P13.radioP, P13.listen);
const p13Stickers = (pk) => '<h1>' + pk(P13.stickers) + '</h1><div class="stiker"><img src="quloqchin.svg" alt=""></div><div class="stiker"><img src="mikrofon.svg" alt=""></div><div class="stiker"><img src="truba.svg" alt=""></div>';
const p13Track = (pk) => '<h1>' + pk(P13.track) + '</h1><div class="trek">' + pk(P13.trackCard) + '</div>';
// Вид новых элементов «по умолчанию» (ученику не виден): квадраты стикеров и карточка трека.
PR.base += '.stiker{display:inline-block;width:64px;height:64px;line-height:64px;margin:14px 10px;text-align:center;font-size:34px;border-radius:12px}' +
  '.trek{display:inline-block;padding:14px 18px;margin:20px 12px;border-radius:12px;font:600 16px Arial,Helvetica,sans-serif}';

// Четыре страницы части 1: плеер (прежняя), радио, стикеры и трек дня (новые).
PR.tabs.splice(0, PR.tabs.length,
  { ico: 'music', c: '#FA4F28', name: P13.player, file: 'pleyer.html' },
  { ico: 'sun', c: '#F59E0B', name: P13.radio, file: 'radio.html' },
  { ico: 'star', c: '#7C5CFA', name: P13.stickers, file: 'stikerlar.html' },
  { ico: 'heart', c: '#E44D8A', name: P13.track, file: 'kun-treki.html' }
);
// Хук открыт на первой вкладке части 1 — «Плеер»: под мышкой кнопка оранжевая.
PR.hook = {
  page: p13Player,
  css: ['  .tugma {', '    background-color: lavender;', '    padding: 10px;', '  }', '  .tugma:hover {', '    background-color: orange;', '  }']
};
// «Своя» страница части 1 — трек дня: код из т4 попадает в вывод и в артефакт.
PR.ownPage = p13Track;
PR.ownGiven = ['.trek { background-color: lightcyan; }'];
PR.ownDefault = '.trek {\n  transform: scale(1.2);\n}\n.trek:hover {\n  background-color: gold;\n}';

// Два правила одного элемента проверяются по тексту правил (мышь над страницей на проверку не влияет): обычное правило —
// transform (всегда), правило с hover — фон (только под мышкой).
const p13Pair = (D, sel, bg, T) => {
  const hv = p13Decl(D, sel + ':hover', 'background-color');
  if (!hv) {
    if (p13Space(D)) return T.space;
    const pb = p13Decl(D, sel, 'background-color');
    if (pb && D.same(pb, bg)) return T.bgAlways;
    return p13Decl(D, sel, 'transform') ? T.needBg : T.no;
  }
  return D.same(hv, bg) ? null : T.otherBg;
};

PR.tasks.splice(0, PR.tasks.length,
  // Т1 · прежнее: заменить значение в hover-правиле черновика — под мышкой кнопка оранжевая (рамка на значении).
  (pk) => cpTask(1, {
    kind: 'change-value', single: true, code0: '.tugma:hover { background-color: gray; }', answer: '.tugma:hover { background-color: orange; }',
    page: p13Player, given: ['.tugma { background-color: lavender; padding: 10px; }'],
    goal: (D) => {
      const v = p13Decl(D, '.tugma:hover', 'background-color');
      return v && D.same(v, 'orange') ? null : C.t1.no;
    },
    sample: ['.havola:hover { background-color: red; }'],
    drill: { single: true, code0: '.tugma:hover { background-color: black; }', answer: '.tugma:hover { background-color: pink; }',
      goal: (D) => {
        const v = p13Decl(D, '.tugma:hover', 'background-color');
        return v && D.same(v, 'pink') ? null : C.t1.drillNo;
      } }
  }),
  // Т2 · НОВОЕ: вписать свойство и значение в пустое hover-правило — под мышкой буквы на тёмной кнопке белые (рамка на строке).
  (pk) => cpTask(2, {
    kind: 'write-declaration', code0: '.tugma:hover {\n  \n}', answer: '.tugma:hover {\n  color: white;\n}',
    page: p13Radio, given: ['.tugma { background-color: navy; padding: 10px; }'],
    goal: (D) => {
      const c = p13Decl(D, '.tugma:hover', 'color');
      if (c) return D.same(c, 'white') ? null : C.t2.other;
      return p13Decl(D, '.tugma:hover', 'background-color') ? C.t2.bg : C.t2.no;
    },
    sample: ['.havola:hover {', '  color: yellow;', '}'],
    drill: { code0: '.tugma:hover {\n  \n}', answer: '.tugma:hover {\n  background-color: gold;\n}',
      goal: (D) => {
        const v = p13Decl(D, '.tugma:hover', 'background-color');
        return v && D.same(v, 'gold') ? null : C.t2.drillNo;
      } }
  }),
  // Т3 · НОВОЕ: правило целиком без hover — стикеры наклонены на 20 градусов всегда (transform в обычном правиле).
  (pk) => cpTask(3, {
    kind: 'write-rule', code0: '', answer: '.stiker {\n  transform: rotate(20deg);\n}',
    page: p13Stickers, given: ['.stiker { background-color: khaki; }'],
    htmlAid: (pick) => ['<div class="stiker"><img src="quloqchin.svg" alt=""></div>', '<div class="stiker"><img src="mikrofon.svg" alt=""></div>', '<div class="stiker"><img src="truba.svg" alt=""></div>'],
    goal: (D) => {
      const v = p13Decl(D, '.stiker', 'transform');
      if (!v) return p13Decl(D, '.stiker:hover', 'transform') ? C.t3.hov : C.t3.no;
      const m = p13Mx(D, v);
      if (p13Is(m, { deg: 20 })) return null;
      if (!m || Math.abs(m.sx - 1) > 0.01 || Math.abs(m.x) > 0.5 || Math.abs(m.y) > 0.5) return C.t3.notRotate;
      return Math.abs(m.deg + 20) < 0.5 ? C.t3.other : C.t3.amount;
    },
    sample: ['.disk {', '  transform: rotate(45deg);', '}'],
    drill: { code0: '', answer: '.tugma {\n  transform: rotate(5deg);\n}', page: p13Player, given: ['.tugma { background-color: lavender; padding: 10px; }'],
      htmlAid: (pick) => ['<button class="tugma">' + pick(P13.listen) + '</button>'],
      goal: (D) => (p13Is(p13Mx(D, p13Decl(D, '.tugma', 'transform')), { deg: 5 }) ? null : C.t3.drillNo) }
  }),
  // Т4 · НОВОЕ: два правила одного элемента — обычное (всегда крупнее в 1.2 раза) и с hover (под мышкой золотой фон).
  (pk, store) => cpTask(4, {
    kind: 'write-rules', code0: '', answer: '.trek {\n  transform: scale(1.2);\n}\n.trek:hover {\n  background-color: gold;\n}',
    page: p13Track, given: ['.trek { background-color: lightcyan; }'],
    htmlAid: (pick) => ['<div class="trek">' + pick(P13.trackCard) + '</div>'],
    goal: (D) => {
      const g = p13Pair(D, '.trek', 'gold', C.t4);
      if (g) return g;
      const tf = p13Decl(D, '.trek', 'transform');
      if (!tf) return p13Decl(D, '.trek:hover', 'transform') ? C.t4.tfInHover : C.t4.needTf;
      const m = p13Mx(D, tf);
      if (p13Is(m, { s: 1.2 })) return null;
      return !m || Math.abs(m.deg) > 0.5 || Math.abs(m.x) > 0.5 || Math.abs(m.y) > 0.5 ? C.t4.notScale : C.t4.amount;
    },
    sample: ['.disk {', '  transform: scale(1.5);', '}', '.disk:hover {', '  background-color: pink;', '}'],
    drill: { code0: '', answer: '.tugma {\n  transform: rotate(5deg);\n}\n.tugma:hover {\n  background-color: pink;\n}',
      page: p13Player, given: ['.tugma { background-color: lavender; padding: 10px; }'],
      htmlAid: (pick) => ['<button class="tugma">' + pick(P13.listen) + '</button>'],
      goal: (D) => {
        const hv = p13Decl(D, '.tugma:hover', 'background-color');
        return hv && D.same(hv, 'pink') && p13Is(p13Mx(D, p13Decl(D, '.tugma', 'transform')), { deg: 5 }) ? null : C.t4.drillNo;
      } },
    onSolved: (st) => store.set('myCss', st.code.trim())
  })
);

Object.assign(UI, {
  finishP1: L3("Amaliyotni tugatish", 'Завершить практику', 'Finish the practice'),
  nextPart: L3("Keyingi dars: hover bilan transform birga, cursor", 'Следующий урок: hover вместе с transform, cursor', 'Next lesson: hover with transform, cursor')
});

// ── Тексты. Звучат: say, broke, done, ok, hints, no …; печатаются: eyebrow, ask, roles. ──
// Задание т1 — прежнее, т2–т4 новые; тексты частей написаны заново под четыре страницы (целая практика не меняется).
for (const key of Object.keys(C)) delete C[key];
Object.assign(C, {
  s1: {
    eyebrow: L3("Kodining musiqa sayti", 'Музыкальный сайт Коди', 'Kodi’s music site'),
    say: L3("Musiqa saytimning to'rtta sahifasi tayyor! Pleyerdagi «Tinglash» tugmasiga sichqonchani olib borib ko'ring-chi: u to'q sariq rangga kirib, sizni kutib oladi. Telefonda unga barmoq tekkizsangiz bas. Buni CSS kodi qilyapti. Endi saytni yangilayman, «Yangilash»ni bosing.",
      'Четыре страницы моего музыкального сайта готовы! Наведи мышку на кнопку «Слушать» в плеере: она станет оранжевой и позовёт тебя слушать. На телефоне достаточно коснуться её. Это делает CSS-код. Сейчас я обновлю сайт, нажми «Обновить».',
      'The four pages of my music site are ready! Point the mouse at the Listen button in the player: it turns orange and welcomes you. On a phone, just tap it. CSS code makes that happen. I’m about to update the site, so tap “Refresh”.'),
    broke: L3("Qarang, tugma sichqonchaga umuman javob bermayapti! Yangilanish CSS kodini butunlay o'chirib ketibdi: sahifa oq-qora bo'lib qoldi, varaqlar ham xira tortdi.",
      'Смотри, кнопка вообще не реагирует на мышку! Обновление стёрло весь CSS-код: страница стала чёрно-белой, а вкладки потускнели.',
      'Look, the button doesn’t react to the mouse at all! The update wiped out all the CSS code: the page turned black and white, and the tabs dimmed.'),
    done: L3("Yaxshiyamki, eski qoralamam omon qolibdi: unda tugmalarning oddiy ranglari va ikkita yarim yozilgan qoida bor. Qolganini o'zingiz yozasiz. Oldin sichqoncha ustidagi rangni tuzatamiz, keyin stikerlarni buramiz, oxirida kun treki kartochkasini bezaymiz.",
      'К счастью, мой старый черновик уцелел: в нём простые цвета кнопок и два недописанных правила. Остальное напишешь ты. Сначала поправим цвет под мышкой, потом повернём стикеры, а в конце оформим карточку трека дня.',
      'Luckily my old draft survived: it has the buttons’ plain colors and two half-written rules. You’ll write the rest. First we’ll fix the hover color, then turn the stickers, and in the end style the track-of-the-day card.'),
    ask: L3("«Yangilash» tugmasini bosing", 'Нажми «Обновить»', 'Tap “Refresh”'),
    askDone: L3("Rang, burish va kun treki", 'Цвет, поворот и трек дня', 'Color, turning and the track of the day')
  },
  t1: {
    eyebrow: L3("Pleyer", 'Плеер', 'Player'),
    say: L3("Pleyer sahifasidan boshlaymiz. Qoralamadagi hover qoidasida kulrang yozilgan, shuning uchun sichqoncha kelganda tugma xira tortadi. Qoidadagi rangni almashtiring, shunda tugma to'q sariq bo'ladi. Tayyor bo'lgach, sichqonchani tugmaga olib boring, telefonda unga barmoq tekkizing.",
      'Начнём со страницы плеера. В правиле с hover из черновика написан серый, поэтому под мышкой кнопка тускнеет. Замени цвет в правиле, и кнопка станет оранжевой. Потом наведи мышку на кнопку, а на телефоне коснись её.',
      'Let’s start with the player page. The hover rule from the draft says gray, so the button dulls under the mouse. Change the color in the rule, and the button turns orange. Then point the mouse at the button, or tap it on a phone.'),
    ask: L3("Sichqoncha ustida tugma to'q sariq bo'lsin", 'Сделай кнопку оранжевой под мышкой', 'Make the button orange on hover'),
    ok: L3("Ana, tugma jonlandi! Sichqoncha ustiga kelishi bilan u to'q sariq bo'lib, sizni tinglashga chorlayapti.",
      'Вот, кнопка ожила! Стоит мышке прийти, как она вспыхивает оранжевым и зовёт слушать.',
      'There, the button came alive! As soon as the mouse arrives, it flashes orange and invites you to listen.'),
    hints: [
      L3("Sichqoncha ustida tugma nega xira tortyapti? Qoidadagi qiymatga qarang-chi: u qanday rang?",
        'Почему под мышкой кнопка тускнеет? Посмотри на значение в правиле: какой там цвет?',
        'Why does the button dull under the mouse? Look at the value in the rule: what color is it?'),
      L3("Ramkadagi gray inglizchada «kulrang» degani. To'q sariq rangning inglizcha nomi ham bitta so'z, darsda uni ko'rgan edingiz.",
        'В рамке стоит gray, то есть серый. Оранжевый по-английски тоже одно слово, оно было на уроке.',
        'The box says gray. Orange is one English word too, and it was in the lesson.'),
      L3("Ramkadagi gray o'rniga orange yozing-da, «Tekshirish»ni bosing.",
        'Напиши в рамке orange вместо gray и нажми «Проверить».',
        'Write orange in the box instead of gray and tap Check.')
    ],
    no: L3("Tugma sichqoncha ustida hali to'q sariq emas. To'q sariq inglizchada orange deyiladi, uni ramkaga yozing.",
      'Под мышкой кнопка пока не оранжевая. Оранжевый по-английски orange, впиши его в рамку.',
      'The button isn’t orange under the mouse yet. Orange is orange in English, type it into the box.'),
    drill: L3("endi sichqoncha ustida tugma pushti bo'lsin", 'теперь пусть под мышкой кнопка станет розовой', 'now make the button pink on hover'),
    drillNo: L3("Pushti ranggami? Inglizchada u pink deyiladi: ramkadagi black o'rniga shuni yozing.",
      'Розовый? По-английски он pink: впиши его вместо black.',
      'Pink? In English it’s pink: write it instead of black.')
  },
  t2: {
    eyebrow: L3("Radio", 'Радио', 'Radio'),
    say: L3("Pleyerdagi tugma jonlandi, endi radioga o'tamiz, chunki bu yerda boshqa muammo bor. Tugma to'q ko'k, undagi matn esa deyarli ko'rinmaydi. Qoralamada hover qoidasining faqat boshi qolgan: jingalak qavslar ichi bo'm-bo'sh. Sichqoncha kelganda matn oqarib, yaxshi o'qilsin: qoida ichiga kerakli xususiyat bilan qiymatni yozing.",
      'Кнопка в плеере ожила, переходим к радио: здесь другая беда. Кнопка тёмно-синяя, а текст на ней почти не виден. Правило с hover в черновике недописано: скобки есть, а внутри пусто. Пусть под мышкой текст белеет и хорошо читается: впиши в правило нужное свойство и значение.',
      'The player button is alive, so on to the radio: there’s a different problem here. The button is dark blue, and the text on it is barely visible. The hover rule in the draft is unfinished: the braces are there, but it’s empty inside. Let the text turn white under the mouse so it’s easy to read: write the property and value you need inside the rule.'),
    ask: L3("Sichqoncha ustida matn oq bo'lsin", 'Пусть под мышкой текст станет белым', 'Make the text white on hover'),
    ok: L3("Mana, sichqoncha kelganda matn oqarib, yaqqol ko'rinadigan bo'ldi! Tugma ustiga olib borib, o'zingiz ko'ring.",
      'Вот, под мышкой текст белеет и становится хорошо виден! Наведи мышку на кнопку и посмотри сам.',
      'There, under the mouse the text turns white and is easy to see! Point the mouse at the button and see for yourself.'),
    hints: [
      L3("Sichqoncha ustida nima o'zgarishi kerak: tugmaning foni yoki undagi matnning rangi?",
        'Что должно меняться под мышкой: фон кнопки или цвет текста на ней?',
        'What should change under the mouse: the button’s background or the color of its text?'),
      L3("Matnning rangini color xususiyati o'zgartiradi, fonning rangini esa background-color. Oq rang inglizchada oddiy so'z, uni siz bilasiz.",
        'Цвет текста меняет свойство color, а цвет фона — background-color. Белый по-английски простое слово, ты его знаешь.',
        'The text color is changed by the color property, and the background by background-color. White is a simple English word, and you know it.'),
      L3("Namunadagi qoidaning ichida bitta qator bor: xususiyat, ikki nuqta, qiymat. Siz ham qoidangizga shunday bitta qator yozasiz, qiymati oq rang bo'ladi. Yozib bo'lgach, «Tekshirish»ni bosing.",
        'В правиле в образце одна строка: свойство, двоеточие, значение. В твоё правило тоже пойдёт одна такая строка со значением «белый». Когда напишешь, нажми «Проверить».',
        'The rule in the example has one line: a property, a colon, a value. Your rule gets one such line too, with the value white. When you’ve written it, tap Check.')
    ],
    no: L3("Matnning rangini qaysi xususiyat o'zgartiradi? Bu color: uni qoida ichiga yozing.",
      'Какое свойство меняет цвет текста? Это color: впиши его в правило.',
      'Which property changes the text color? It’s color: write it inside the rule.'),
    bg: L3("Siz tugmaning fonini o'zgartiryapsiz, bizga matn kerak edi. Uning rangini color boshqaradi.",
      'Ты меняешь фон кнопки, а нужен текст. Его цветом управляет color.',
      'You’re changing the button’s background, but we need the text. Its color is set by color.'),
    other: L3("Matn rangi o'zgaryapti, lekin oq emas. Oq rang inglizchada white deyiladi.",
      'Цвет текста меняется, но не на белый. Белый по-английски white.',
      'The text color changes, but not to white. White is white.'),
    drill: L3("endi sichqoncha ustida tugmaning foni oltin rang bo'lsin", 'теперь пусть под мышкой фон кнопки станет золотым', 'now make the button background gold on hover'),
    drillNo: L3("Fon rangini background-color o'zgartiradi, oltin rang inglizchada gold deyiladi. Qoidaga ikkalasini ham yozing.",
      'Цвет фона меняет background-color, а золотой по-английски gold. Впиши в правило оба слова.',
      'The background color is changed by background-color, and gold is gold in English. Write both words in the rule.')
  },
  t3: {
    eyebrow: L3("Stikerlar", 'Стикеры', 'Stickers'),
    say: L3("Stikerlar sahifasiga qarang-chi: hammasi tik turibdi, zerikarli! Muzlatkichga yopishtirilgan stikerlar odatda sal qiyshiq bo'ladi-ku. Qoralamada bu yerda faqat stikerlarning rangi bor. Qoidani boshidan oxirigacha o'zingiz yozasiz, stikerning class nomini pastdagi HTML kodidan topasiz.",
      'Посмотри на страницу стикеров: всё стоит ровно, скучно! Наклейки на холодильнике обычно чуть кривые. В черновике здесь только цвет стикеров. Правило ты пишешь целиком сам, а имя класса стикера найдёшь в HTML-коде внизу.',
      'Look at the stickers page: everything stands straight, how boring! Stickers on a fridge are usually a little crooked. In the draft there’s only the stickers’ color here. You write the whole rule yourself, and you’ll find the sticker’s class name in the HTML code below.'),
    ask: L3("Stikerlarni 20 gradusga buring", 'Поверни стикеры на 20 градусов', 'Turn the stickers by 20 degrees'),
    ok: L3("Stikerlar burilib, o'ynoqi tus oldi! Bu safar hover kerak bo'lmadi, chunki ular doim shunday turadi.",
      'Стикеры повернулись и стали задорными! На этот раз hover не понадобился: они всегда стоят так.',
      'The stickers turned and look playful! This time we didn’t need hover: they always stand like this.'),
    hints: [
      L3("Qoida kimga yoziladi? Pastdagi HTML kodiga qarang-chi: stikerlar qaysi class bilan yozilgan?",
        'Кому пишется правило? Посмотри на HTML внизу: с каким классом записаны стикеры?',
        'Who gets the rule? Look at the HTML below: which class are the stickers written with?'),
      L3("Qoida stiker class nomidan boshlanadi, xususiyat transform bo'ladi. Burishni rotate qiladi, burchak deg bilan yoziladi.",
        'Правило начинается с имени класса стикера, а свойство — transform. Поворачивает rotate, и угол пишут с deg.',
        'The rule starts with the sticker’s class name, and the property is transform. rotate does the turning, and the angle is written with deg.'),
      L3("Qisqasi: hover bu yerda kerak emas, chunki stikerlar doim burilgan bo'ladi. Qoidani yozib, «Tekshirish»ni bosing.",
        'Коротко: hover тут не нужен, ведь стикеры повёрнуты всегда. Напиши правило и нажми «Проверить».',
        'In short: you don’t need hover here, because the stickers are turned all the time. Write the rule and tap Check.')
    ],
    no: L3("Stikerlar hali burilmadi. Ularni burish uchun qoidada transform bilan rotate kerak, selektorda stikerning class nomi bo'lsin.",
      'Стикеры стоят ровно. Чтобы их повернуть, в правиле нужны transform и rotate, а в селекторе — имя класса стикера.',
      'The stickers stand straight. To turn them the rule needs transform and rotate, and the selector should have the sticker’s class name.'),
    hov: L3("Qoida hozir faqat sichqoncha ustida ishlayapti. Stikerlar doim burilib tursin, shuning uchun hover so'zini olib tashlang.",
      'Сейчас правило работает только под мышкой. Стикеры должны быть повёрнуты всегда, поэтому убери hover.',
      'Right now the rule works only under the mouse. The stickers should always be turned, so remove hover.'),
    notRotate: L3("Stikerlar kattalashdi yoki surildi, lekin ular burilishi kerak edi. Burishni rotate qiladi.",
      'Стикеры выросли или сдвинулись, а должны повернуться: поворачивает rotate.',
      'The stickers grew or moved, but they should turn: rotate does the turning.'),
    other: L3("Stikerlar teskari tomonga burilib ketdi, chunki sonning oldida minus turibdi. Minusni olib tashlang.",
      'Стикеры повернулись в другую сторону: перед числом стоит минус. Убери его.',
      'The stickers turned the other way: there’s a minus before the number. Remove it.'),
    amount: L3("Stikerlar burildi-yu, lekin yigirma gradusga emas. rotate qavslari ichiga yigirma sonini deg bilan yozing.",
      'Стикеры повернулись, но не на двадцать градусов. Впиши в rotate двадцать и deg.',
      'The stickers turned, but not by twenty degrees. Put twenty and deg in rotate.'),
    drill: L3("endi «Tinglash» tugmasini 5 gradusga buring", 'теперь поверни кнопку «Слушать» на 5 градусов', 'now turn the Listen button by 5 degrees'),
    drillNo: L3("Tugmaning class nomi pastdagi HTML kodida bor: qoida shu nomga yoziladi. Burchak besh gradus bo'lsin, qiymatda deg ham esdan chiqmasin.",
      'Имя класса кнопки — в HTML внизу: правило пишется для него. Угол — пять градусов, и не забудь deg.',
      'The button’s class name is in the HTML below: the rule is written for it. The angle is five degrees, and don’t forget deg.')
  },
  t4: {
    eyebrow: L3("Kun treki", 'Трек дня', 'Track of the day'),
    say: L3("Esingizdami, boshida tugma sichqoncha kelganda to'q sariq bo'lib, sizni kutib olgan edi? Endi kun treki kartochkasi ham sichqonchani oltin rang bilan kutib olsin. Ustiga yana bir ish: u doim bir butun o'ndan ikki barobar katta tursin. Ikki xil ish bor, demak, ikkita qoida kerak. Kartochkaning class nomi pastdagi HTML kodida.",
      'Помнишь, в начале кнопка встречала тебя оранжевым, когда приходила мышка? Пусть теперь карточка трека дня встречает мышку золотым. И ещё одно: она должна всегда быть в одну целую две десятых раза крупнее. Дел два, значит, и правил нужно два. Класс карточки — в HTML-коде внизу.',
      'Remember, at the start the button welcomed you with orange when the mouse arrived? Now let the track-of-the-day card welcome the mouse with gold. And one more thing: it should always be one point two times bigger. That’s two jobs, so you need two rules. The card’s class is in the HTML code below.'),
    ask: L3("Doim 1.2 barobar katta, sichqoncha ustida oltin", 'Всегда крупнее в 1.2 раза, а под мышкой — золотая', 'Always 1.2 times bigger, and gold on hover'),
    ok: L3("Ikkala qoida ham o'z ishini qilyapti: kartochka doim sal katta bo'lib qoldi, sichqoncha kelganda oltin rangga kiryapti. Sichqonchani olib borib ko'ring-chi!",
      'Оба правила работают: карточка всегда чуть крупнее, а под мышкой становится золотой. Наведи мышку и посмотри!',
      'Both rules work: the card is always a bit bigger, and it turns gold under the mouse. Point the mouse and see!'),
    hints: [
      L3("Ikki ishni ikki qoidaga bo'ling: biri doim ishlasin, ikkinchisi faqat sichqoncha kelganda.",
        'Раздели два дела на два правила: одно работает всегда, а второе только когда приходит мышка.',
        'Split the two jobs into two rules: one works all the time, and the other only when the mouse arrives.'),
      L3("Kattalikni transform ichidagi scale beradi. Fonning rangini o'zgartirish uchun background-color kerak. Faqat sichqoncha kelganda ishlaydigan qoidaning selektori hover bilan tugaydi.",
        'Размер задаёт scale внутри transform. Цвет фона меняет background-color. Селектор правила, которое работает только под мышкой, заканчивается на hover.',
        'The size is set by scale inside transform. The background color is changed by background-color. The selector of the rule that works only under the mouse ends with hover.'),
      L3("Xo'sh, scale qaysi qoidaga tushadi: selektori hover bilan tugaydiganigami yoki oddiysigami? O'ylab ko'ring-da, ikkala qoidani yozib, «Tekshirish»ni bosing.",
        'Так в какое правило идёт scale: в то, селектор которого заканчивается на hover, или в обычное? Подумай, напиши оба правила и нажми «Проверить».',
        'So which rule does scale go into: the one whose selector ends with hover, or the plain one? Think it over, write both rules and tap Check.')
    ],
    no: L3("Hechqisi yo'q: kartochka hali oddiy holatda. Unga ikkita qoida kerak, biri doim ishlaydi, ikkinchisi sichqoncha kelganda.",
      'Ничего страшного: карточка пока обычная. Ей нужны два правила: одно работает всегда, другое — когда приходит мышка.',
      'No worries: the card is still plain. It needs two rules: one works all the time, the other when the mouse arrives.'),
    needBg: L3("Sichqoncha kelganda kartochkaning rangi o'zgarmayapti: buning uchun hover bilan tugaydigan qoidada background-color bo'lishi kerak.",
      'Под мышкой цвет карточки не меняется: для этого в правиле, которое заканчивается на hover, нужен background-color.',
      'The card’s color doesn’t change under the mouse: for that, the rule that ends with hover needs background-color.'),
    bgAlways: L3("Kartochka endi sichqonchasiz ham oltin bo'lib qoldi. Oltin rang faqat hover bilan tugaydigan qoidada bo'lsin.",
      'Теперь карточка золотая и без мышки. Золотой цвет должен быть только в правиле, которое заканчивается на hover.',
      'The card is gold now even without the mouse. The gold should be only in the rule that ends with hover.'),
    otherBg: L3("Rang o'zgaryapti, lekin oltin emas. Oltin rang inglizchada gold deyiladi.",
      'Цвет меняется, но не на золотой. Золотой по-английски gold.',
      'The color changes, but not to gold. Gold is gold in English.'),
    needTf: L3("Qarang-chi, kartochka hali odatdagi kattalikda. Uni kattalashtirish uchun oddiy qoidaga transform bilan scale yozing.",
      'Смотри, карточка обычного размера. Чтобы её увеличить, впиши в обычное правило transform со scale.',
      'Look, the card is its usual size. To make it bigger, write transform with scale in the plain rule.'),
    tfInHover: L3("Kattalashtirish hozir faqat sichqoncha ustida ishlayapti, lekin biz kartochka doim katta tursin degandik. Uni hover bilan tugamaydigan qoidaga ko'chiring.",
      'Сейчас увеличение работает только под мышкой, а мы хотели, чтобы карточка была крупнее всегда. Перенеси его в правило, которое не заканчивается на hover.',
      'Right now the growing works only under the mouse, but we wanted the card to be bigger all the time. Move it to the rule that doesn’t end with hover.'),
    notScale: L3("Kartochka burildi yoki surildi, lekin u kattalashishi kerak edi. Kattalashtirishni scale qiladi.",
      'Карточка повернулась или сдвинулась, а должна увеличиться: увеличивает scale.',
      'The card turned or moved, but it should grow: scale makes things bigger.'),
    amount: L3("Kartochka kattalashdi, lekin bir butun o'ndan ikki barobar emas. scale qavslari ichiga bir, nuqta, ikki deb yozing.",
      'Карточка увеличилась, но не в одну целую две десятых раза. Впиши в scale один, точка, два.',
      'The card grew, but not one point two times. Write one, dot, two in scale.'),
    space: L3("Class nomi bilan hover o'rtasida bo'sh joy bor. Ularni yopishtirib yozing.",
      'Между именем класса и hover стоит пробел. Пиши их слитно.',
      'There’s a space between the class name and hover. Write them together.'),
    drill: L3("endi tugma doim 5 gradusga burilib tursin, sichqoncha ustida pushti rangga kirsin", 'теперь пусть кнопка всегда будет повёрнута на 5 градусов, а под мышкой станет розовой', 'now make the button always turned by 5 degrees, and pink under the mouse'),
    drillNo: L3("Tugma uchun ham ikkita qoida kerak: oddiy qoidada burish, hover bilan tugaydiganida pushti rang.",
      'Для кнопки тоже нужны два правила: поворот в обычном, а розовый — в том, что заканчивается на hover.',
      'The button needs two rules too: the turning in the plain one, and pink in the one that ends with hover.')
  },
  e1: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Mana, saytimning to'rtta sahifasi yana jonlandi! Kun treki kartochkasiga sichqonchani olib boring-chi: u sizning qoidalaringizga javob beryapti.",
        'Вот, все четыре страницы моего сайта снова ожили! Наведи мышку на карточку трека дня: она отвечает на твои правила.',
        'There, all four pages of my site are alive again! Point the mouse at the track-of-the-day card: it answers your rules.') },
      { k: 'a', text: L3("Pleyerda kulrang o'rniga orange yozdingiz va tugma sichqoncha ustida to'q sariq bo'ldi.",
        'В плеере вместо серого вписан orange, и под мышкой кнопка стала оранжевой.',
        'In the player you wrote orange instead of gray, and the button turned orange under the mouse.') },
      { k: 'b', text: L3("Radioda hover qoidasiga color yozdingiz, shu sababdan sichqoncha kelganda matn oqardi.",
        'В радио в правило с hover вписан color, поэтому под мышкой текст стал белым.',
        'On the radio page color went into the hover rule, so the text turned white under the mouse.') },
      { k: 'c', text: L3("Stikerlar burilgan, chunki transform ichida rotate bor. Qoidaga hover yozmadingiz, shuning uchun ular doim shunday.",
        'Стикеры повёрнуты, потому что внутри transform стоит rotate. Hover в правило не писали, поэтому они такие всегда.',
        'The stickers are turned because rotate sits inside transform. There’s no hover in the rule, so they’re always like that.') },
      { k: 'd', text: L3("Kun treki kartochkasida ikkita qoida ishlaydi. Oddiysi doim kattalashtirib turadi, hover bilan tugaydigani esa faqat sichqoncha kelganda oltin rang beradi.",
        'У карточки трека дня работают два правила. Обычное держит её крупнее всегда, а то, что заканчивается на hover, красит золотым только под мышкой.',
        'The track-of-the-day card has two rules working. The plain one keeps it bigger all the time, and the one ending with hover makes it gold only under the mouse.') },
      { k: null, text: L3("Pleyerdagi tugma boshidagidek to'q sariq bo'lib kutib oladi, hammasi sizning qoidalaringiz ishi. Hozircha rang bilan burish alohida ishladi. Keyingi darsda ularni bitta hover qoidasiga qo'shamiz: muqova sichqoncha ustida kattalashadi, yurak burilib qoladi, ko'rsatkich esa qo'lga aylanadi.",
        'Кнопка в плеере встречает оранжевым, как и в начале, и это дело твоих правил. Пока цвет и поворот работали по отдельности. На следующем уроке соединим их в одном правиле с hover: обложки будут увеличиваться под мышкой, сердечко поворачиваться, а указатель превратится в руку.',
        'The button in the player welcomes you with orange, just like at the start, and that’s the work of your rules. So far the color and the turning have worked separately. In the next lesson we’ll combine them in one hover rule: covers will grow under the mouse, the heart will turn, and the pointer will become a hand.') }
    ],
    roles: {
      a: L3(":hover — sichqoncha ustida", ':hover — под мышкой', ':hover — on hover'),
      b: L3("color — matn rangi", 'color — цвет текста', 'color — text color'),
      c: L3("rotate — burish", 'rotate — поворот', 'rotate — turning'),
      d: L3("doim va hover — ikki qoida", 'всегда и hover — два правила', 'always and hover — two rules')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
});

// ─────────────────────────────────────────────────────────────────────────────
// E1 · ВЫВОД ЧАСТИ 1: четыре вкладки горят, на странице — карточка трека дня с двумя правилами ученика (под мышкой работает
// по-настоящему); плашки загораются за речью.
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
  const own = store.get('myCss') || PR.ownDefault;
  const keys = Object.keys(c.roles);
  const COLS = ['#FA4F28', '#7C5CFA', '#0FA38E', '#F59E0B'];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.ask}
      nav={<><BackBtn onPrev={p.prev} /><NextBtn disabled={!canGo} onClick={p.finish} label={UI.finishP1} /></>}>
      <Sheet cls="cp-sheet cp-fin">
        <KzAsk text={c.ask} />
        <div className="cp-work">
          <div className="cp-side">
            <CpBrowser tabs={tabs} cur={3}><CpPage html={PR.ownPage(pick)} css={(PR.ownGiven || []).join('\n') + '\n' + own} base={PR.base} vw={PR.ownVw} /></CpBrowser>
            <div className="cp-ready"><Icon name="check" size={16} />{pick(UI.workReady)}</div>
          </div>
          <div className="cp-main">
            <CpCode lines={['<style>'].concat(String(own).split('\n'), ['</style>'])} />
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
