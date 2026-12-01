// Практика 14 «Кинотеатр Коди», ЧАСТЬ 2: скорость и своя кнопка (tools/cssp/build-parts.mjs, 28.11.2026).
// Тема — часть 2 урока 14: время в s и ms (тысяча миллисекунд — секунда), скорость linear и ease, поломки («0,5s»
// с запятой, transfrom, время без s), своя кнопка (hover для изменения + transition в собственном правиле).
// Хук — второе «обновление» с новым поворотом: Коди ищет, за какое время кнопка игры «не медленная, но и не
// прыгает» (вопрос к ученику; ответ показывают т1 и вывод). Остатки правил в заданиях (hover и черновики) — «блокнот»
// Коди, назван в хуке: из него переписаны и правила hover, и черновики, часть которых написана в спешке.
// Задания: т1 НОВОЕ — миллисекунды (рамка в строке: 1s → двести миллисекунд), т2 ведёрко попкорна, правило целиком
// transform 1s linear (прежнее Т3), т3 две поломки — «0,5s» и transfrom (прежнее Т4), т4 своя кнопка (прежнее Т5).
// Вывод Fin — новый текст: возврат к вопросу хука, четыре умения.

Object.assign(P14, {
  games: L3("O'yin zali", 'Игровой зал', 'Game room'),
  gamesP: L3("Kinodan keyin o'ynaymiz!", 'После кино играем!', 'After the film we play!'),
  play: L3("O'ynash", 'Играть', 'Play')
});

// Скорость перехода для свойства: берётся запись списка, которая делает это свойство плавным (в Chrome вычисленные
// значения могут быть списками; cubic-bezier содержит запятые, поэтому делим вне скобок).
const p14Split = (v) => {
  const out = [];
  let b = '', d = 0;
  for (const ch of String(v || '')) {
    if (ch === '(') d += 1;
    if (ch === ')') d = Math.max(0, d - 1);
    if (ch === ',' && !d) { out.push(b.trim()); b = ''; continue; }
    b += ch;
  }
  out.push(b.trim());
  return out.filter(Boolean);
};
const p14Fn = (D, sel, prop) => {
  const pr = p14Split(D.cs(sel, 'transition-property'));
  const du = p14Split(D.cs(sel, 'transition-duration')).map((x) => p14Sec(x));
  const fn = p14Split(D.cs(sel, 'transition-timing-function'));
  const i = pr.findIndex((p, j) => (du[j % du.length] || 0) > 0 && (p === 'all' || p === prop || prop.indexOf(p + '-') === 0));
  return i < 0 || !fn.length ? '' : fn[i % fn.length];
};
// linear и ease — и по имени, и по записи кривой (разные версии браузера пишут вычисленное значение по-разному).
const p14IsLinear = (f) => f === 'linear' || /^cubic-bezier\(\s*0(\.0+)?\s*,\s*0(\.0+)?\s*,\s*1(\.0+)?\s*,\s*1(\.0+)?\s*\)$/.test(f) || /^linear\(\s*0\s*,\s*1\s*\)$/.test(f);
const p14IsEase = (f) => f === 'ease' || /^cubic-bezier\(\s*0?\.25\s*,\s*0?\.1\s*,\s*0?\.25\s*,\s*1(\.0+)?\s*\)$/.test(f);

// Четыре страницы части 2: игровой зал (новая), попкорн, отзывы, свой кинозал (прежние).
PR.tabs.splice(0, PR.tabs.length,
  { ico: 'game', c: '#7C5CFA', name: P14.games, file: 'oyin.html' },
  { ico: 'cup', c: '#F59E0B', name: P14.popcorn, file: 'popkorn.html' },
  { ico: 'star', c: '#0FA38E', name: P14.reviews, file: 'fikrlar.html' },
  { ico: 'heart', c: '#E44D8A', name: P14.mine, file: 'my.html' }
);
const p14Games = p14Page(P14.games, P14.gamesP, P14.play);
// Хук открыт на первой вкладке части 2 — «Игровой зал»: кнопка растёт за целую секунду.
PR.hook = {
  page: p14Games,
  css: ['  .btn { transition: transform 1s; }', '  .btn:hover { transform: scale(1.2); }']
};

PR.tasks.splice(0, PR.tasks.length,
  // Т1 · НОВОЕ: миллисекунды (рамка в строке) — вместо секунды двести миллисекунд; пишет ли ученик 200ms или 0.2s,
  // браузер считает одинаково (вычисленное значение — всегда в секундах).
  (pk) => cpTask(1, {
    kind: 'change-value', single: true, code0: '.btn { transition: transform 1s; }', answer: '.btn { transition: transform 200ms; }',
    page: p14Games, given: ['.btn:hover { transform: scale(1.2); }'],
    goal: (D) => (p14Smooth(D, '.btn', 'transform') && p14Eq(p14Dur(D, '.btn'), 0.2) ? null : C.t1.no),
    sample: ['.lamp { transition: transform 80ms; }'],
    drill: { single: true, page: p14Games, code0: '.btn { transition: transform 1s; }', answer: '.btn { transition: transform 1500ms; }',
      goal: (D) => (p14Smooth(D, '.btn', 'transform') && p14Eq(p14Dur(D, '.btn'), 1.5) ? null : C.t1.drillNo) }
  }),
  // Т2 · правило целиком: ведёрко наклоняется ровно (linear) за одну секунду; класс — из HTML (прежнее Т3).
  // Дополнительная — ease: сначала медленно, потом быстро, в конце снова медленно.
  (pk) => cpTask(2, {
    kind: 'write-rule', code0: '', answer: '.popcorn {\n  transition: transform 1s linear;\n}',
    page: p14Popcorn, given: ['.popcorn:hover { transform: rotate(-20deg); }'],
    htmlAid: () => ['<div class="popcorn"><img src="popkorn.svg" alt=""></div>'],
    goal: (D) => {
      if (p14InHover(D, '.popcorn')) return C.t2.hover;
      if (!p14Dur(D, '.popcorn')) return C.t2.no;
      if (!p14Smooth(D, '.popcorn', 'transform')) return C.t2.prop;
      if (!p14Eq(p14Dur(D, '.popcorn'), 1)) return C.t2.time;
      return p14IsLinear(p14Fn(D, '.popcorn', 'transform')) ? null : C.t2.linear;
    },
    sample: ['.btn {', '  transition: transform 2s linear;', '}'],
    drill: { page: p14Popcorn, code0: '', answer: '.popcorn { transition: transform 1s ease; }',
      goal: (D) => (p14Smooth(D, '.popcorn', 'transform') && p14Eq(p14Dur(D, '.popcorn'), 1) && p14IsEase(p14Fn(D, '.popcorn', 'transform')) ? null : C.t2.drillNo) }
  }),
  // Т3 · найти и починить две поломки урока: «0,5s» с запятой и transfrom (браузер его принимает, но плавным не
  // становится ничего) (прежнее Т4). Дополнительная — время без s.
  (pk) => cpTask(3, {
    kind: 'fix', code0: '.like { transition: transform 0,5s; }\n.star { transition: transfrom 0.5s; }',
    answer: '.like { transition: transform 0.5s; }\n.star { transition: transform 0.5s; }',
    page: p14Reviews, given: ['.like:hover { transform: scale(1.2); }', '.star:hover { transform: scale(1.4); }'],
    goal: (D) => {
      if (!p14Smooth(D, '.like', 'transform')) return C.t3.no;
      if (!p14Smooth(D, '.star', 'transform')) return C.t3.typo;
      return null;
    },
    sample: ['.btn { transition: transform 0.3s; }', '.card { transition: background-color 1s; }'],
    drill: { single: true, page: p14Reviews, code0: '.like { transition: transform 0.5; }', answer: '.like { transition: transform 0.5s; }',
      goal: (D) => (p14Smooth(D, '.like', 'transform') && p14Eq(p14Dur(D, '.like'), 0.5) ? null : C.t3.drillNo) }
  }),
  // Т4 · своя кнопка: что меняется под мышкой (hover) и transition в правиле самой кнопки (прежнее Т5).
  (pk, store) => cpTask(4, {
    kind: 'own-page', big: true, code0: '',
    answer: '.btn:hover {\n  transform: scale(1.2);\n  background-color: purple;\n}\n.btn {\n  transition: all 0.5s;\n}',
    page: p14Page(P14.mine, P14.mine1, P14.watch),
    list: [
      { t: L3(".btn:hover", '.btn:hover', '.btn:hover'), ok: (D) => p14Changed(D, '.btn').length > 0 },
      { t: L3(".btn: transition", '.btn: transition', '.btn: transition'), ok: (D) => p14Dur(D, '.btn') > 0 },
      { t: L3("o'sha xususiyat yoki all", 'то же свойство или all', 'same property or all'),
        ok: (D) => { const ch = p14Changed(D, '.btn'); return ch.length > 0 && ch.some((p) => p14Smooth(D, '.btn', p)); } }
    ],
    goal: (D) => {
      const ch = p14Changed(D, '.btn');
      if (!ch.length) return C.t4.needHover;
      if (p14InHover(D, '.btn')) return C.t4.inHover;
      if (!p14Dur(D, '.btn')) return C.t4.needTr;
      if (!ch.some((p) => p14Smooth(D, '.btn', p))) return C.t4.prop;
      if (p14Dur(D, '.btn') > 5) return C.t4.long;
      return null;
    },
    sample: ['.btn:hover {', '  transform: rotate(-5deg);', '}', '.btn {', '  transition: transform 0.3s ease;', '}'],
    onSolved: (st) => store.set('myCss', st.code.trim())
  })
);

// ── Тексты. Звучат: say, broke, done, ok, hints, no …; печатаются: eyebrow, ask, roles, list. ──
for (const key of Object.keys(C)) delete C[key];
Object.assign(C, {
  s1: {
    eyebrow: L3("Yangi sahifalar", 'Новые страницы', 'New pages'),
    say: L3("Bitta narsada ikkilanib turibman. O'yin zalidagi «O'ynash» tugmasi hozir bir soniyada kattalashyapti: sichqonchani olib borib ko'ring. Menga sal sekin tuyulyapti. Lekin tezroq qilsam, sakrab ketadigandek bo'lib qolmasmikan? Sizningcha, o'yinchi uchun qancha vaqt yaxshi? Sinab ko'rishdan oldin saytni yangilab olaman. «Yangilash»ni bosing!",
      'Я в сомнениях. Кнопка «Играть» в игровом зале сейчас растёт за секунду: наведи мышку и посмотри. Мне кажется, чуть медленно. Но если сделать быстрее, не будет ли похоже, что она прыгает? Как думаешь, какое время хорошо для игрока? Перед тем как пробовать, обновлю сайт. Нажми «Обновить»!',
      'I can’t decide. The “Play” button in the game room grows in one second right now: move the mouse over it and see. It feels a bit slow to me. But if I make it faster, won’t it look like it’s jumping? What do you think is a good time for a player? Before trying, I’ll update the site. Tap “Refresh”!'),
    broke: L3("Qarang-a, ekran birdan sovib qoldi! Silliqlik qatorlari yo'qolibdi, varaqlar ham so'ndi.",
      'Смотри-ка, экран вдруг замёрз! Строки плавности пропали, вкладки погасли.',
      'Look, the screen suddenly froze! The smoothness lines are gone and the tabs went dark.'),
    done: L3("Yaxshi-ki, hamma narsani daftarimga yozib qo'ygan ekanman! Hover qoidalarini va silliqlik qoralamalarini undan ko'chirib olaman. Qoralamalarning bir qismini shoshib yozgan edim, shuning uchun ularni tekshirib chiqamiz. Darsda tezlikni ham, millisoniyani ham o'rgandingiz: endi shularni to'rtta sahifada sinaymiz. Oxirgisi o'zingizning kinozalingiz bo'ladi.",
      'К счастью, всё это записано у меня в блокноте! Правила с hover и черновики плавности я перепишу оттуда. Часть черновиков я писал в спешке, поэтому их придётся проверить. На уроке мы разобрали и скорость, и миллисекунды: сейчас проверим это на четырёх страницах. Последняя — твой собственный кинозал.',
      'Luckily, I wrote all of it down in my notebook! I’ll copy the hover rules and the smoothness drafts from there. I wrote some of the drafts in a hurry, so we’ll check them. In the lesson we covered both speed and milliseconds: now we’ll try them on four pages. The last one is your own cinema hall.'),
    ask: L3("«Yangilash» tugmasini bosing", 'Нажми «Обновить»', 'Tap “Refresh”'),
    askDone: L3("Tezlikni topamiz: kodni siz yozasiz", 'Найдём нужную скорость: код пишешь ты', 'Let’s find the right speed: you write the code')
  },
  t1: {
    eyebrow: L3("O'yin zali", 'Игровой зал', 'Game room'),
    say: L3("Savolimga javobni o'yin zalidan izlaymiz. Qoralamada «O'ynash» tugmasi bir soniyada kattalashadi, xuddi hozirgidek. Uni ikki yuz millisoniyada kattalashtiramiz: millisoniya soniyaning mingdan biri, kodda ms deb yoziladi. Ramkadagi vaqtni almashtiring-da, sichqonchani tugmaga olib borib ko'ring.",
      'Ответ на мой вопрос поищем в игровом зале. В черновике кнопка «Играть» растёт за секунду, как и сейчас. Сделаем её быстрее, двести миллисекунд: миллисекунда — это тысячная доля секунды, в коде пишется ms. Замени время в рамке и наведи мышку на кнопку.',
      'Let’s look for the answer to my question in the game room. In the draft the “Play” button grows in a second, same as now. Let’s make it faster, two hundred milliseconds: a millisecond is a thousandth of a second, written ms in code. Change the time in the box and move the mouse over the button.'),
    ask: L3("Tugma ikki yuz millisoniyada o'ssin", 'Пусть кнопка растёт за двести миллисекунд', 'Make the button grow in two hundred milliseconds'),
    ok: L3("Savolimga javob topildi: ikki yuz millisoniyada tugma chaqqon, lekin sakramaydi. O'yinchi kutib o'tirmaydi.",
      'Вот и ответ на мой вопрос: за двести миллисекунд кнопка шустрая, но не прыгает. Игрок ждать не будет.',
      'There’s my answer: in two hundred milliseconds the button is quick but doesn’t jump. The player won’t wait.'),
    hints: [
      L3("Qoidadagi vaqt hozir qaysi birlikda yozilgan? Millisoniyada yozish uchun nimani almashtirasiz?",
        'В какой единице сейчас записано время в правиле? Что нужно поменять, чтобы записать его в миллисекундах?',
        'What unit is the time in the rule written in right now? What do you change to write it in milliseconds?'),
      L3("Soniya bitta s harfi bilan yoziladi, millisoniya ikkita harf bilan: m va s. Ramkada shu ikki harf bo'lishi kerak.",
        'Секунды пишут буквой s, а миллисекунды — двумя буквами: m и s. В рамке должны стоять именно они.',
        'Seconds are written with the letter s, and milliseconds with two letters: m and s. Those are the letters that belong in the box.'),
      L3("Ming millisoniya bir soniya bo'ladi, ikki yuz millisoniya uning beshdan biri. Ramkaga shu sonni va ms harflarini yopishtirib yozing, keyin «Tekshirish»ni bosing.",
        'В тысяче миллисекунд одна секунда, а двести миллисекунд — это её пятая часть. Впиши в рамку это число и буквы ms вплотную и нажми «Проверить».',
        'A thousand milliseconds make one second, and two hundred is a fifth of it. Write that number and the letters ms right next to it in the box, then tap Check.')
    ],
    no: L3("Hozir tugma ikki yuz millisoniyada kattalashmayapti. Bu vaqt kodda ikki yuz soni va ms harflari bilan yoziladi, bo'sh joysiz.",
      'Сейчас кнопка растёт не за двести миллисекунд. Это время в коде записывается числом двести и буквами ms, без пробела.',
      'Right now the button doesn’t grow in two hundred milliseconds. In code that time is the number two hundred and the letters ms, with no space.'),
    drill: L3("endi tugma ming besh yuz millisoniyada o'ssin", 'теперь пусть кнопка растёт за тысячу пятьсот миллисекунд', 'now make the button grow in fifteen hundred milliseconds'),
    drillNo: L3("Ming besh yuz millisoniya bir yarim soniya bo'ladi. Uni ms harflari bilan yozsangiz ham, bir butun o'ndan besh soniya deb yozsangiz ham bo'ladi.",
      'Тысяча пятьсот миллисекунд — это полторы секунды. Запиши их буквами ms или в секундах, как одну целую пять десятых.',
      'Fifteen hundred milliseconds is one and a half seconds. Write it with the letters ms, or in seconds as one point five.')
  },
  t2: {
    eyebrow: L3("Popkorn", 'Попкорн', 'Popcorn'),
    say: L3("Tugma chaqqon bo'ldi, popkorn chelagi hali sakrayapti: sichqoncha kelganda u birdan qiyshayadi. Kinoda hamma narsa tekis yurishi kerak, shuning uchun uni bir soniyada va bir xil tezlikda qiyshaytiramiz. Qoidani o'zingiz yozasiz, chelakning class nomi pastdagi HTML kodida ko'rinib turibdi.",
      'Кнопка стала шустрой, а ведёрко попкорна всё ещё прыгает: под мышкой оно наклоняется рывком. В кино всё должно двигаться ровно, поэтому наклоним его за секунду и с постоянной скоростью. Правило пишешь ты, а класс ведёрка виден в HTML-коде внизу.',
      'The button is quick now, but the popcorn bucket still jumps: under the mouse it tilts with a jerk. In a cinema everything should move evenly, so we’ll tilt it in a second at a steady speed. You write the rule yourself, and the bucket’s class is in the HTML code below.'),
    ask: L3("Chelak bir soniyada, bir xil tezlikda qiyshaysin", 'Пусть ведёрко наклоняется за секунду, с ровной скоростью', 'Make the bucket tilt in a second at an even speed'),
    ok: L3("Zo'r chiqdi! Chelak bir tekis qiyshayib, bir tekis qaytyapti. Popkorn ham to'kilmadi!",
      'Здорово получилось! Ведёрко ровно наклоняется и ровно возвращается. Попкорн даже не рассыпался!',
      'That turned out great! The bucket tilts evenly and comes back evenly. Not a single popcorn spilled!'),
    hints: [
      L3("Transition qiymatida uchta narsa aytiladi: nima o'zgaradi, qancha vaqtda va qanday tezlikda. Chelak uchun uchalasini ham o'ylab ko'ring-chi.",
        'В значении transition говорят о трёх вещах: что меняется, за какое время и с какой скоростью. Продумай все три для ведёрка.',
        'A transition value says three things: what changes, in what time and at what speed. Think through all three for the bucket.'),
      L3("Chelakda transform o'zgaradi, vaqt bir soniya, bir tekis yurishni linear so'zi beradi.",
        'У ведёрка меняется transform, время — одна секунда, а ровную скорость задаёт слово linear.',
        'The bucket’s transform changes, the time is one second, and the word linear gives an even speed.'),
      L3("Namunada qiymatning oxirida qo'shimcha so'z bor: aynan u tezlikni bir tekis qiladi. Sizning qoidangizda ham shu so'z bo'lsin, selektor va vaqt chelakniki bo'ladi.",
        'В конце значения в образце под кодом стоит лишнее слово, именно оно делает скорость ровной. Пусть оно будет и в твоём правиле, а селектор и время — ведёрка.',
        'At the end of the value in the example under the code there’s an extra word, and it’s what makes the speed even. Put it in your rule too, with the bucket’s selector and time.')
    ],
    no: L3("Chelak baribir sakrab qiyshayapti: uning o'z qoidasida transition yo'q.",
      'Ведёрко всё равно наклоняется рывком: в его правиле нет transition.',
      'The bucket still tilts with a jump: its rule has no transition.'),
    hover: L3("Chelak silliq qiyshayadi-yu, sichqoncha ketsa, sakrab qaytadi: transition hover qoidasiga tushib qolgan. Uni chelakning o'z qoidasiga yozing.",
      'Ведёрко наклоняется плавно, а когда мышка уходит, прыгает назад: transition попал в правило с hover. Напиши его в правило самого ведёрка.',
      'The bucket tilts smoothly but jumps back when the mouse leaves: transition ended up in the hover rule. Write it in the bucket’s own rule.'),
    prop: L3("Chelak qiyshayganda uning transform xususiyati o'zgaradi, transition qatorida boshqa nom yozilgan. Shu nom o'rniga transform yozing.",
      'У ведёрка меняется transform, а в transition стоит другое имя. Напиши вместо него transform.',
      'The bucket’s transform changes, but transition names something else. Write transform instead.'),
    time: L3("Vaqt boshqacha chiqdi: chelak roppa-rosa bir soniyada qiyshaysin.",
      'Время получилось другим: пусть ведёрко наклоняется ровно за одну секунду.',
      'The time came out different: let the bucket tilt in exactly one second.'),
    linear: L3("Silliq-ku, lekin tezligi bir xil emas: chelak boshida ham, oxirida ham sekinlashyapti. Tezlik boshidan oxirigacha bir xil bo'lishi uchun linear qo'shing.",
      'Плавно, но скорость не ровная: в начале и в конце ведёрко замедляется. Для ровной скорости допиши linear.',
      'Smooth, but the speed isn’t even: the bucket slows down at the start and end. Add linear for an even speed.'),
    drill: L3("endi chelak boshida sekin, o'rtada tez, oxirida yana sekin qiyshaysin", 'теперь пусть ведёрко наклоняется: сначала медленно, потом быстро, в конце снова медленно', 'now make the bucket tilt slowly at first, fast in the middle and slowly again at the end'),
    drillNo: L3("Chelak hali bunday yurmayapti. Sekin-tez-sekin yurish ease deyiladi, vaqtni bir soniya qilib qoldiring.",
      'Ведёрко пока так не двигается. Медленно-быстро-медленно — это ease, а время оставь одну секунду.',
      'The bucket doesn’t move like that yet. Slow-fast-slow is ease, and keep the time at one second.')
  },
  t3: {
    eyebrow: L3("Fikrlar", 'Отзывы', 'Reviews'),
    say: L3("Tomoshabin fikr qoldirsa, yurakni bosadi, yulduz qo'yadi. Fikrlar sahifasida shu ikkalasi bor, lekin ikkalasi sakrab o'zgaryapti. Qoralamalarning bu qismini eng shoshgan paytimda yozganman: kodda ikkita joy buzilgan. Brauzer buzilgan qatorni tushunmaydi va o'tkazib yuboradi, shuning uchun silliqlik yo'q. Ikkala joyni topib, tuzating.",
      'Зритель оставляет отзыв: жмёт на сердечко, ставит звезду. На странице отзывов есть и то и другое, но оба меняются рывком. Эту часть черновиков я писал в самой большой спешке: в коде две поломки. Браузер не понимает сломанную строку и пропускает её, поэтому плавности нет. Найди обе поломки и почини.',
      'A viewer leaves a review: taps the heart, gives a star. The reviews page has both, but both change with a jump. I wrote this part of the drafts in the biggest hurry: the code has two broken spots. The browser doesn’t understand a broken line and skips it, so there’s no smoothness. Find both and fix them.'),
    ask: L3("Ikkita buzilgan joyni toping va tuzating", 'Найди и почини две поломки', 'Find and fix the two broken spots'),
    ok: L3("Yaxshi topdingiz! Vergul ham, adashgan harf ham tuzaldi: yurak bilan yulduz silliq kattalashyapti.",
      'Хорошая находка! И запятая, и перепутанные буквы починены: сердечко и звезда растут плавно.',
      'Good catch! Both the comma and the swapped letters are fixed: the heart and the star grow smoothly.'),
    hints: [
      L3("Har bir qatorni sekin o'qib chiqing: vaqt qanday yozilgan, xususiyat nomi-chi?",
        'Прочитай каждую строку внимательно: как записано время и как — имя свойства?',
        'Read each line carefully: how is the time written, and how is the property name?'),
      L3("Birinchi qatorda vaqt vergul bilan yozilgan, CSS kasrni faqat nuqta bilan tushunadi. Ikkinchi qatorda transform so'zidagi ikki harf o'rin almashgan.",
        'В первой строке время записано через запятую, а CSS понимает точку. Во второй в слове transform переставлены буквы.',
        'In the first line the time uses a comma, but CSS understands a dot. In the second, letters in the word transform are swapped.'),
      L3("Solishtiring: pastdagi ikkita to'g'ri qatorda vaqt qanday yozilgan, transform so'zi-chi? Qatorlaringizni ularga o'xshatib yozing-da, «Tekshirish»ni bosing.",
        'Сравни: как записано время в двух верных строках под кодом и как выглядит слово transform? Перепиши свои строки по ним и нажми «Проверить».',
        'Compare: how is the time written in the two correct lines under the code, and how does the word transform look? Rewrite your lines to match and tap Check.')
    ],
    no: L3("Yurak tugmasi sakrab kattalashyapti. Uning qoidasidagi vaqtga qarang-chi: kasr qanday yozilgan?",
      'Кнопка с сердечком прыгает. Проверь время в её правиле: как записана дробь?',
      'The heart button jumps. Check the time in its rule: how is the fraction written?'),
    typo: L3("Yulduz sakrayapti. Brauzer qatorni qabul qildi, lekin bunday xususiyat yo'q ekan: transform so'zini harfma-harf tekshiring.",
      'Звезда прыгает. Браузер принял запись, но такого свойства нет: проверь слово transform буква за буквой.',
      'The star jumps. The browser accepted the entry, but there’s no such property: check the word transform letter by letter.'),
    drill: L3("yana bitta qoidani tuzating", 'почини ещё одно правило', 'fix one more rule'),
    drillNo: L3("Yurak yarim soniyada o'zgarmayapti. Son yonida s harfi yo'q: s bo'lmasa, brauzer bu soniyami yoki boshqa narsami, bilmaydi.",
      'Сердечко меняется не за полсекунды. Времени нужна буква s.',
      'The heart doesn’t change in half a second. The time needs the letter s.')
  },
  t4: {
    eyebrow: L3("Mening kinozalim", 'Мой кинозал', 'My cinema hall'),
    say: L3("Oxirgi sahifani men tuzmayman: u sizning kinozalingiz! Uning «Ko'rish» tugmasini jonlantiring. Oldin hover qoidasida tugma sichqoncha ostida nima qilishini yozing, keyin shu o'zgarish silliq bo'lishi uchun tugmaning o'z qoidasiga transition qo'shing. Vaqtni o'zingiz tanlang: soniyada ham, millisoniyada ham bo'ladi. Oyna ostida shartlar bittalab yonib boradi.",
      'Последнюю страницу я не делаю: это твой кинозал! Оживи его кнопку «Смотреть». Сначала в правиле с hover напиши, что кнопка делает под мышкой, потом добавь transition в правило самой кнопки, чтобы изменение стало плавным. Время выбирай любое: можно в секундах, можно в миллисекундах. Под окном условия загораются по одному.',
      'I’m not making the last page: it’s your cinema hall! Bring its “Watch” button to life. First, in the hover rule write what the button does under the mouse, then add transition to the button’s own rule so the change becomes smooth. Pick the time yourself: seconds or milliseconds both work. Under the window the conditions light up one by one.'),
    ask: L3("Tugmangizni jonlantiring: hover va transition", 'Оживи свою кнопку: hover и transition', 'Bring your button to life: hover and transition'),
    ok: L3("Kinozalingiz ochildi! «Ko'rish» tugmasi sichqoncha kelsa ham, ketsa ham silliq yuryapti.",
      'Кинозал открыт! Кнопка «Смотреть» плавная и когда мышка приходит, и когда уходит.',
      'Your cinema hall is open! The “Watch” button is smooth both when the mouse comes and when it leaves.'),
    hints: [
      L3("Ikkita qoida kerak: biri sichqoncha ostida tugmada nima o'zgarishini aytadi, ikkinchisi shu o'zgarishni silliq qiladi. Darsdagi tuzoqni esingizdami: transition qaysi qoidaga tushishi kerak?",
        'Нужны два правила: одно говорит, что меняется у кнопки под мышкой, второе делает это плавным. В какое из них идёт transition, вспомни по ловушке с урока.',
        'You need two rules: one says what changes on the button under the mouse, the other makes it smooth. Which rule transition goes into, recall from the trap in the lesson.'),
      L3("Birinchi qoidaning selektori btn class nomi va hover, ichiga, masalan, transform yoziladi. Ikkinchisining selektori faqat btn class nomi, ichiga transition yoziladi: o'zgargan xususiyat nomi va vaqt.",
        'Первое правило: класс btn с hover, внутри, например, transform. Второе: просто класс btn, внутри transition с именем изменившегося свойства и временем.',
        'The first rule is class btn with hover, with transform inside, for example. The second is just class btn, with transition inside: the changed property’s name and a time.'),
      L3("Boshlash uchun hover qoidasini yozing, masalan, tugma ozgina qiyshaysin. Qoida ichidagi xususiyat nomini eslab qoling: uni va o'zingiz tanlagan vaqtni tugmaning o'z qoidasidagi transition qatoriga yozasiz.",
        'Для начала напиши правило с hover, например: пусть кнопка чуть наклонится. Запомни имя свойства из этого правила: его и выбранное тобой время ты запишешь в строку transition в правиле самой кнопки.',
        'To start, write the hover rule, for example: let the button tilt a little. Remember the property’s name from that rule: you’ll write it, with a time you choose, in the transition line of the button’s own rule.')
    ],
    needHover: L3("Tugma ustiga sichqoncha kelsa ham, hech narsa o'zgarmayapti. Oldin hover qoidasini yozing, masalan, transform bilan.",
      'Под мышкой у кнопки ничего не меняется. Сначала напиши правило с hover, например с transform.',
      'Nothing changes on the button under the mouse. First write a hover rule, for example with transform.'),
    inHover: L3("Mana, o'sha tuzoq! Transition hover qoidasining ichiga tushib qolibdi: tugma silliq o'zgaradi-yu, sichqoncha ketsa, sakrab qaytadi. Uni tugmaning o'z qoidasiga ko'chiring.",
      'Вот та самая ловушка! Transition внутри правила с hover: кнопка меняется плавно, а когда мышка уходит, прыгает назад. Перенеси его в правило самой кнопки.',
      'That’s the trap! transition is inside the hover rule: the button changes smoothly but jumps back when the mouse leaves. Move it to the button’s own rule.'),
    needTr: L3("Tugma hali sakrab o'zgaryapti: uning o'z qoidasida transition yo'q.",
      'Кнопка всё равно меняется рывком: в её собственном правиле нет transition.',
      'The button still changes with a jump: its own rule has no transition.'),
    prop: L3("Transition bitta xususiyatni silliq qiladi, hover qoidasida boshqasi o'zgaryapti. O'sha xususiyatning nomini yozing yoki hammasi uchun all qo'ying.",
      'Transition делает плавным одно свойство, а под hover меняется другое. Напиши имя того свойства или all.',
      'transition smooths one property, but a different one changes on hover. Write that property’s name, or all.'),
    long: L3("Besh soniyadan uzoq kutishga hech kim chidamaydi: tomoshabin tugmani bosmay ketadi. Vaqtni besh soniyadan kamroq qiling.",
      'Дольше пяти секунд никто ждать не станет: зритель уйдёт, не нажав кнопку. Поставь время меньше пяти секунд.',
      'Nobody waits longer than five seconds: a viewer would leave without pressing the button. Set a time under five seconds.')
  },
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Esingizdami, o'yin tugmasi qancha vaqtda o'ssin deb ikkilangan edim? Ikki yuz millisoniyada u chaqqon bo'ldi, lekin sakramadi. Mana, o'zingiz yozgan tugma ham shunday silliq!", 'Помнишь, я сомневался, за какое время расти кнопке игры? За двести миллисекунд она стала шустрой, но не прыгает. Вот и твоя кнопка так же плавна!', 'Remember, I couldn’t decide how long the game button should take to grow? In two hundred milliseconds it became quick but doesn’t jump. And your own button is just as smooth!') },
      { k: 'a', text: L3("Oldin vaqtni millisoniyada yozdingiz: ming millisoniya bir soniya bo'ladi, ms harflari sonning yoniga yopishadi.", 'Сначала время в миллисекундах: в тысяче миллисекунд одна секунда, а буквы ms пишутся вплотную к числу.', 'First the time in milliseconds: a thousand milliseconds make one second, and the letters ms sit right next to the number.') },
      { k: 'b', text: L3("Keyin tezlikni tanladingiz: linear bir tekis yuradi, ease sekin-tez-sekin yuradi.", 'Потом скорость: linear двигается ровно, а ease — медленно, быстро и снова медленно.', 'Then the speed: linear moves evenly, and ease goes slow, fast and slow again.') },
      { k: 'c', text: L3("Buzilgan qatorlarni ham topdingiz: vergul bilan yozilgan vaqtni va harflari adashgan transform so'zini.", 'Потом поломки: время с запятой и слово transform с переставленными буквами.', 'Then the broken spots: a time with a comma and the word transform with swapped letters.') },
      { k: 'd', text: L3("Oxirida o'z tugmangizni jonlantirdingiz: o'zgarish hover qoidasida, transition tugmaning o'z qoidasida turadi.", 'В конце своя кнопка: изменение лежит в правиле с hover, а transition — в правиле самой кнопки.', 'Finally your own button: the change lives in the hover rule, and transition lives in the button’s own rule.') },
      { k: null, text: L3("Barakalla! Hozircha tugmalarimiz sichqonchani kutib jonlanyapti. Keyingi darsda CSS animatsiyalari narsalarni sichqonchasiz, o'z-o'zidan harakatlantiradi!", 'Молодец! Пока наши кнопки оживают, только когда приходит мышка. На следующем уроке CSS-анимации заставят вещи двигаться без мышки, сами!', 'Well done! So far our buttons come alive only when the mouse arrives. In the next lesson CSS animations will make things move by themselves, without a mouse!') }
    ],
    roles: {
      a: L3("ms va s: vaqt", 'ms и s: время', 'ms and s: time'),
      b: L3("linear va ease", 'linear и ease', 'linear and ease'),
      c: L3("tuzatish: «0,5s» va transfrom", 'починка: «0,5s» и transfrom', 'fixing: “0,5s” and transfrom'),
      d: L3("hover va o'z qoidasidagi transition", 'hover и transition в своём правиле', 'hover and transition in its own rule')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
});
