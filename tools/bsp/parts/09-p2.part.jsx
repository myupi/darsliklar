// Практика 9 «Выставка роботов», ЧАСТЬ 2: точки, автопрокрутка и плавная смена (tools/bsp/build-parts.mjs, 29.11.2026;
// сквозная практика 18). Тема — часть 2 урока 9: carousel-indicators и data-bs-slide-to с нуля, data-bs-autoplay="true",
// data-bs-interval в миллисекундах, carousel-fade; опора — часть 1 (carousel, active, data-bs-target, script).
// Хук — второе «обновление»: карусель на месте (её чинил ученик в части 1), но точки опустели и автопрокрутка пропала.
// Задания: т1 НОВОЕ — data-bs-slide-to первой точки 1 → 0 (дополнительная — третья точка 3 → 2); т2 НОВОЕ — carousel-fade
// с карточки сайта (дополнительная — data-bs-interval 3 → 3000 у слайдов); т3 — прежнее т4 (data-bs-ride → data-bs-autoplay,
// data-bs-target без «#»); т4 — прежнее т5 (свой альбом) + условие data-bs-autoplay="true". Вывод Fin — прежний, 4 вкладки.

const P8Y = {
  t1: L3("Nuqtalar", 'Точки', 'Dots'), t2: L3("G'oliblar", 'Победители', 'Winners'),
  h2: L3("Ko'rgazma g'oliblari", 'Победители выставки', 'The show winners')
};
// Слайды со своим временем: data-bs-interval у каждого carousel-item.
const p8InnerMs = (ms) => p8Inner().map((l) => l.replace(/(<div class="carousel-item[^"]*")/, '$1 data-bs-interval="' + ms + '"'));
// Хвост карусели (ряд кнопок и закрывающие div) — в коде ученика, чтобы div был закрыт в его же коде.
const P8_TAIL = [p8CtlOpen()].concat(p8Btns(), ['    </div>', '  </div>']);
const P8_DOCS_FADE = { page: L3("Components · Carousel", 'Components · Carousel', 'Components · Carousel'), items: [
  { k: 'fade', title: 'Crossfade', chips: ['carousel', 'carousel-fade'], copy: false },
  { k: 'int', title: 'Individual intervals', chips: ['data-bs-interval="2000"'], copy: false }
] };
const P8_DOCS_OWN2 = { page: L3("Install · Carousel", 'Install · Carousel', 'Install · Carousel'), items: [
  { k: 'js', title: 'CDN · JS', code: BP_SCRIPT },
  { k: 'car', title: 'Carousel', chips: ['carousel', 'slide', 'carousel-inner', 'carousel-item', 'active'], copy: false },
  { k: 'auto', title: 'Autoplay', chips: ['data-bs-autoplay="true"'], copy: false },
  { k: 'btn', title: 'Bottom controls', chips: ['data-bs-target="#albom"', 'data-bs-slide'], copy: false }
] };
// Свой альбом: пустые class, пустое data-bs-autoplay, кнопки без data-bs-target.
const P8_OWN0 = (() => {
  const L = p8Car({ id: 'albom', car: '', inner: '', items: ['carousel-item', 'carousel-item', 'carousel-item'], tgt: '' });
  L[0] = L[0].replace('<div id="albom" class="">', '<div id="albom" class="" data-bs-autoplay="">');
  return L.concat(['  ']).join('\n');
})();

// Четыре страницы части 2: точки, победители, автомат и свой альбом.
PR.tabs.splice(0, PR.tabs.length,
  { ico: 'star', c: '#FA4F28', name: P8Y.t1, file: 'nuqtalar.html' },
  { ico: 'rocket', c: '#7C5CFA', name: P8Y.t2, file: 'goliblar.html' },
  { ico: 'leaf', c: '#F59E0B', name: P8.t4, file: 'avtomat.html' },
  { ico: 'heart', c: '#E44D8A', name: P8.mine, file: 'albom.html' }
);
// Хук: карусель с точками, автопрокруткой и плавной сменой; после «Yangilash» карусель и кнопки на месте,
// а точки — пустые кнопки, автопрокрутки и fade нет.
PR.hook = {
  vw: 480,
  doc: (pk, on) => P8_PRE(pk).concat(p8Car(on ? { car: 'carousel carousel-fade', auto: 'true', dots: [0, 1, 2] } : { dots: [0, 1, 2], dotsCls: false, dotOn: false }), P8_POST).join('\n')
};
PR.ownDefault = (pk) => P8_PRE(pk, P8.myH).concat(p8Car({ id: 'albom', tgt: '#albom', auto: 'true' }), P8_POST).join('\n');

PR.tasks.splice(0, PR.tasks.length,
  // Т1 · НОВОЕ: первая точка открывает второе фото (data-bs-slide-to 1 → 0). Дополнительная — третья точка (3 → 2).
  (pk) => bpTask(1, {
    kind: 'change-word', vw: 480, pre: P8_PRE(pk, P8.h1).concat([p8Open()], p8Inner(), [p8CtlOpen()], p8Btns()), post: ['    </div>', '  </div>'].concat(P8_POST),
    code0: p8Dots({ dots: [1, 1, 2] }).join('\n'), answer: p8Dots({ dots: [0, 1, 2] }).join('\n'),
    goal: (D) => { const d = D.q('[data-bs-slide-to]'); return d && d.getAttribute('data-bs-slide-to') === '0' ? null : C.t1.no; },
    sample: ['<button data-bs-target="#korgazma" data-bs-slide-to="0" class="active"></button>'],
    drill: { code0: p8Dots({ dots: [0, 1, 3] }).join('\n'), answer: p8Dots({ dots: [0, 1, 2] }).join('\n'),
      goal: (D) => (D.qa('[data-bs-slide-to]').map((x) => x.getAttribute('data-bs-slide-to')).join(',') === '0,1,2' ? null : C.t1.drillNo) }
  }),
  // Т2 · НОВОЕ: плавная смена — carousel-fade в class карусели (слово — с карточки сайта, раздел Crossfade).
  // Дополнительная — время слайдов: data-bs-interval="3" (миллисекунды!) → "3000".
  (pk) => bpTask(2, {
    kind: 'write-class', vw: 480, pre: P8_PRE(pk, P8Y.h2), post: P8_POST, docs: () => P8_DOCS_FADE,
    code0: [p8Open({ car: 'carousel', auto: 'true' })].concat(p8Inner(), P8_TAIL).join('\n'),
    answer: [p8Open({ car: 'carousel carousel-fade', auto: 'true' })].concat(p8Inner(), P8_TAIL).join('\n'),
    goal: (D) => {
      if (!D.q('.carousel')) return C.t2.car;
      return D.q('.carousel.carousel-fade') && p8Ok(D) ? null : C.t2.no;
    },
    sample: ['<div id="korgazma" class="carousel carousel-fade" …>'],
    drill: { code0: [p8Open({ car: 'carousel carousel-fade', auto: 'true' })].concat(p8InnerMs('3'), P8_TAIL).join('\n'),
      answer: [p8Open({ car: 'carousel carousel-fade', auto: 'true' })].concat(p8InnerMs('3000'), P8_TAIL).join('\n'),
      goal: (D) => { const it = D.qa('.carousel-item'); return it.length === 3 && it.every((x) => x.getAttribute('data-bs-interval') === '3000') ? null : C.t2.drillNo; } }
  }),
  // Т3 · прежнее т4: имя версии 5 и пропущенная решётка (data-bs-ride → data-bs-autoplay="true", "korgazma" → "#korgazma").
  (pk) => bpTask(3, {
    kind: 'fix', vw: 480, pre: P8_PRE(pk, P8.h4), post: P8_POST, docs: () => P8_DOCS_FIX,
    code0: p8Car({ ride: true, tgt: P8_ID }).join('\n'), answer: p8Car({ auto: 'true' }).join('\n'),
    goal: (D) => {
      if (D.q('[data-bs-ride]') || !D.q('.carousel[data-bs-autoplay="true"]')) return C.t3.auto;
      return p8Tgt(D) ? null : C.t3.tgt;
    },
    sample: ['<div id="korgazma" class="carousel slide" data-bs-autoplay="true">', '<button … data-bs-target="#korgazma" …>'],
    drill: { code0: p8Car({ auto: 'true', btnCls: ['carousel-control-prev', 'carousel-control-next'] }).join('\n'), answer: p8Car({ auto: 'true' }).join('\n'),
      goal: (D) => (p8Btns2(D).length >= 2 && p8Btns2(D).every((x) => x.classList.contains('btn-icon')) ? null : C.t3.drillNo) }
  }),
  // Т4 · прежнее т5: свой альбом — carousel, carousel-inner, один active, data-bs-autoplay="true", data-bs-target, script.
  (pk, store) => bpTask(4, {
    kind: 'own-page', big: true, vw: 480, pre: P8_PRE(pk, P8.myH), post: ['</body>'], docs: () => P8_DOCS_OWN2,
    code0: P8_OWN0,
    answer: p8Car({ id: 'albom', tgt: '#albom', auto: 'true' }).concat(['  ' + BP_SCRIPT]).join('\n'),
    list: [
      { t: L3("carousel · carousel-inner · bitta active", 'carousel · carousel-inner · один active', 'carousel · carousel-inner · one active'), ok: (D) => p8Ok(D) && D.qa('.carousel-item.active').length === 1 },
      { t: L3("o'zi aylansin: autoplay", 'листается сама: autoplay', 'slides by itself: autoplay'), ok: (D) => !!D.q('.carousel[data-bs-autoplay="true"]') },
      { t: L3("tugmalar: data-bs-target", 'кнопки: data-bs-target', 'buttons: data-bs-target'), ok: (D) => p8Tgt(D) },
      { t: L3("script: body oxirida", 'script: в конце body', 'script: end of body'), ok: (D) => D.script.ok && D.script.atEnd }
    ],
    goal: (D) => {
      if (!D.q('.carousel')) return C.t4.car;
      if (!p8Ok(D)) return C.t4.inner;
      const n = D.qa('.carousel-item.active').length;
      if (!n) return C.t4.active;
      if (n > 1) return C.t4.active2;
      if (!D.q('.carousel[data-bs-autoplay="true"]')) return C.t4.auto;
      if (!p8Tgt(D)) return C.t4.tgt;
      if (!D.script.tag) return FB.noScript;
      if (!D.script.atEnd) return FB.scriptPlace;
      return null;
    },
    sample: ['<div id="albom" class="carousel slide" data-bs-autoplay="true">', '  <div class="carousel-inner">', '    <div class="carousel-item active">…</div>', '<button … data-bs-target="#albom" …>', BP_SCRIPT],
    onSolved: (st) => store.set('myDoc', P8_PRE(pk, P8.myH).concat([st.code.replace(/\s+$/, '')], ['</body>']).join('\n'))
  })
);

// ── Тексты. Звучат: say, broke, done, ok, hints, фразы целей, drillNo, fin.say; печатаются: eyebrow, ask, roles, list. ──
const FIN_PREV = C.fin;
const T4_PREV = C.t4;
const T5_PREV = C.t5;
for (const key of Object.keys(C)) delete C[key];
Object.assign(C, {
  s1: {
    eyebrow: L3("Robotlar ko'rgazmasi", 'Выставка роботов', 'The robot show'),
    say: L3("Yana salom! Ko'rgazma sahifasini boyitdim: karuselda endi nuqtalar bor, suratlar o'zi aylanadi va silliq almashadi. Qarang-chi, qanday chiroyli! Bu safar yangilashga puxta tayyorlandim, hech narsa buzilmaydi. Sizningcha, shundaymi? Qani, «Yangilash»ni bosib ko'ramiz!",
      'Снова привет! Я улучшил страницу выставки: у карусели теперь есть точки, фото листаются сами и меняются плавно. Смотри, как красиво! В этот раз я подготовился к обновлению как следует, ничего не сломается. Как думаешь, так и будет? Давай нажмём «Обновить».',
      'Hi again! I improved the show page: the carousel now has dots, and the photos slide by themselves and fade smoothly. Look how pretty! This time I prepared for the update properly, so nothing will break. Do you think so? Let’s tap “Refresh”.'),
    broke: L3("Yana o'sha ahvol! Karusel joyida turibdi, uni o'tgan safar o'zingiz tuzatgansiz. Lekin nuqtalar o'rnida bo'm-bo'sh tugmachalar qoldi, suratlar o'zi aylanmay qo'ydi, varaqlar ham o'chdi.",
      'Опять то же самое! Карусель на месте, её ты чинил в прошлый раз. Но вместо точек остались пустые кнопочки, фото больше не листаются сами, вкладки погасли.',
      'The same thing again! The carousel is still there, you fixed it last time. But the dots turned into empty little buttons, the photos stopped sliding by themselves, and the tabs went dark.'),
    done: L3("Demak, «hech narsa buzilmaydi» deganim quruq gap ekan. Darsda nuqtalarni, o'zi aylanishni va silliq o'tishni o'rgandingiz-ku. Shularni to'rtta sahifada qaytaramiz, oxirgi sahifa esa butunlay sizniki bo'ladi.",
      'Выходит, зря я говорил «ничего не сломается». На уроке ты учился делать точки, автопрокрутку и плавную смену. Вернём их на четырёх страницах, а последняя страница будет целиком твоей.',
      'So much for “nothing will break”. In the lesson you learned dots, autoplay and smooth fading. Let’s bring them back on four pages, and the last page will be all yours.'),
    ask: L3("«Yangilash» tugmasini bosing", 'Нажми «Обновить»', 'Tap “Refresh”'),
    askDone: L3("Nuqtalar, silliq o'tish, avtomat va o'z albomingiz", 'Точки, плавная смена, автопрокрутка и свой альбом', 'Dots, fading, autoplay and your own album')
  },
  t1: {
    eyebrow: L3("Nuqtalar", 'Точки', 'Dots'),
    say: L3("Nuqtalardan boshlaymiz. Birinchi nuqtani bosib ko'ring: birinchi emas, ikkinchi surat chiqyapti! Men birinchi nuqtaga adashib birni yozib qo'yibman. Qani, birinchi nuqtani to'g'rilang.",
      'Начнём с точек. Нажми первую точку: появляется не первое, а второе фото! Я по ошибке написал первой точке единицу. Почини первую точку.',
      'Let’s start with the dots. Tap the first dot: the second photo shows up, not the first! I wrote a one on the first dot by mistake. Fix the first dot.'),
    ask: L3("Birinchi nuqta birinchi suratni ochsin", 'Пусть первая точка открывает первое фото', 'Make the first dot open the first photo'),
    ok: L3("Zo'r! Endi har bir nuqta o'z suratini ochadi. Bosib ko'ring!", 'Здорово! Теперь каждая точка открывает своё фото. Понажимай!', 'Great! Now each dot opens its own photo. Give them a tap!'),
    hints: [
      L3("Birinchi nuqtaning data-bs-slide-to qiymatiga qarang: u qaysi suratni ochishni aytadi.", 'Посмотри на значение data-bs-slide-to у первой точки: оно говорит, какое фото открыть.', 'Look at the first dot’s data-bs-slide-to value: it says which photo to open.'),
      L3("Nuqtalar noldan sanaladi: birinchi surat nol, ikkinchisi bir, uchinchisi ikki. Birinchi nuqtaga nol yozing.", 'Точки считают с нуля: первое фото — ноль, второе — один, третье — два. Первой точке напиши ноль.', 'Dots count from zero: the first photo is zero, the second is one, the third is two. Write zero on the first dot.'),
      L3("Kod ostidagi namunada birinchi nuqtaning raqami ko'rinib turibdi. O'sha raqamni ramka ichiga yozing.", 'В образце под кодом видна цифра первой точки. Впиши эту цифру в рамку.', 'The example under the code shows the first dot’s number. Write that number in the frame.')
    ],
    no: L3("Birinchi nuqta hali ikkinchi suratni ochyapti. Sanoq noldan boshlanadi, shuning uchun unga nol kerak.", 'Первая точка всё ещё открывает второе фото. Счёт идёт с нуля, поэтому ей нужен ноль.', 'The first dot still opens the second photo. Counting starts at zero, so it needs a zero.'),
    drill: L3("endi uchinchi nuqtani tuzating", 'теперь почини третью точку', 'now fix the third dot'),
    drillNo: L3("Uchinchi nuqta yo'q suratni qidiryapti. Suratlar uchta, oxirgisining raqami esa ikki.", 'Третья точка ищет фото, которого нет. Фото три, а номер последнего — два.', 'The third dot is looking for a photo that doesn’t exist. There are three photos, and the last one’s number is two.')
  },
  t2: {
    eyebrow: L3("G'oliblar", 'Победители', 'Winners'),
    say: L3("Ikkinchi sahifa: ko'rgazma g'oliblari. Bu yerda suratlar yonga surilib almashyapti. Men esa ular kinodagidek asta paydo bo'lishini xohlayman. Bunday silliq o'tish uchun Bootstrapda alohida so'z bor, saytda u Crossfade bo'limida turibdi. Karuselning class qiymatiga shu so'zni qo'shing.",
      'Вторая страница: победители выставки. Здесь фото сменяются, уезжая вбок. А я хочу, чтобы они плавно проявлялись, как в кино. Для такой плавной смены в Bootstrap есть своё слово, на сайте оно в разделе Crossfade. Добавь это слово в class карусели.',
      'The second page is the show winners. Here the photos change by sliding sideways. But I want them to fade in slowly, like in a movie. Bootstrap has a word for that smooth change, and on the site it’s in the Crossfade section. Add that word to the carousel’s class.'),
    ask: L3("Suratlar silliq almashsin", 'Пусть фото меняются плавно', 'Make the photos fade smoothly'),
    ok: L3("Ajoyib! Endi suratlar surilmaydi, asta-sekin almashadi. Tugmani bosib ko'ring!", 'Отлично! Теперь фото не уезжают, а плавно сменяются. Нажми кнопку!', 'Great! Now the photos don’t slide away, they fade softly. Tap a button!'),
    hints: [
      L3("Sayt kartochkasidagi Crossfade bo'limiga qarang: u yerda karuselning class so'zlari turibdi.", 'Посмотри на раздел Crossfade в карточке сайта: там стоят слова class карусели.', 'Look at the Crossfade section on the site card: the carousel’s class words are there.'),
      L3("Silliq o'tishni carousel-fade so'zi qiladi. carousel so'zini o'chirmang: uning yoniga probel qo'yib, carousel-fade deb yozing.", 'Плавную смену делает слово carousel-fade. Слово carousel не стирай: поставь после него пробел и напиши carousel-fade.', 'The word carousel-fade makes the smooth change. Don’t delete the word carousel: add a space after it and write carousel-fade.'),
      L3("Namunada class qiymati to'liq ko'rsatilgan: ikkita so'z, o'rtasida probel. Ramkaga ham xuddi shu ikki so'zni yozing.", 'В образце class показан целиком: два слова через пробел. Впиши в рамку эти же два слова.', 'The example shows the whole class: two words with a space between them. Write those same two words in the frame.')
    ],
    no: L3("Suratlar hali yonga surilyapti. Karuselning class qiymatida carousel-fade so'zi yo'q.", 'Фото всё ещё уезжают вбок. В class карусели нет слова carousel-fade.', 'The photos still slide sideways. The carousel’s class has no carousel-fade word.'),
    car: L3("carousel so'zi yo'qolib qoldi, u esa karuselning o'zi. Uni qaytaring, carousel-fade esa uning yonida tursin.", 'Пропало слово carousel, а это сама карусель. Верни его, а carousel-fade пусть стоит рядом.', 'The word carousel is gone, and that’s the carousel itself. Bring it back and put carousel-fade next to it.'),
    drill: L3("endi har bir surat uch soniya tursin", 'теперь пусть каждое фото стоит три секунды', 'now make each photo stay for three seconds'),
    drillNo: L3("Vaqt millisekundda yoziladi: bir soniyada ming millisekund bor. Uch soniya uchun har bir slaydga uch ming yozing.", 'Время пишут в миллисекундах: в секунде тысяча миллисекунд. Для трёх секунд напиши каждому слайду три тысячи.', 'Time is written in milliseconds: there are a thousand in a second. For three seconds, write three thousand on each slide.')
  },
  t3: Object.assign({}, T4_PREV, {
    say: L3("Uchinchi sahifa: bu karusel o'zi aylanishi kerak edi. Lekin men kodni eski darslikdan ko'chiribman: suratlar joyidan qimirlamaydi, tugmalar ham ishlamaydi. Kodda ikkita xato yashiringan. Topib, tuzata olasizmi?",
      'Третья страница: эта карусель должна листаться сама. Но я списал код из старого учебника: фото стоят на месте, и кнопки не работают. В коде спрятались две ошибки. Найдёшь и починишь?',
      'The third page: this carousel was supposed to slide by itself. But I copied the code from an old tutorial: the photos don’t move and the buttons don’t work. Two mistakes are hiding in the code. Can you find and fix them?'),
    hints: [T4_PREV.hints[0], T4_PREV.hints[1],
      L3("Kod ostiga qarang: u yerda ikkita to'g'ri qator bor, biri karuselning birinchi qatori, ikkinchisi tugma. Kodingizdagi o'sha ikki joyni xuddi shunday qiling.", 'В образце две верные строки: первая строка карусели и кнопка. Сделай эти два места в своём коде как в образце.', 'The example has two correct lines: the carousel’s first line and a button. Make those two places in your code match the example.')]
  }),
  t4: Object.assign({}, T5_PREV, {
    say: L3("To'rtinchi sahifa sizniki: o'z albomingiz! Suratlar tayyor, lekin karusel hali yig'ilmagan: class qiymatlari bo'sh, albom o'zi aylanmaydi, tugmalar karuselni bilmaydi, script qatori ham yo'q. Ro'yxatdagi beshta shartni bajaring. Albom qaysi suratdan boshlanishini o'zingiz tanlaysiz.",
      'Четвёртая страница твоя: свой альбом! Фото готовы, но карусель ещё не собрана: class пустые, альбом не листается сам, кнопки не знают карусель, и строки script нет. Выполни пять условий из списка. С какого фото начнётся альбом, выбери сам.',
      'The fourth page is yours: your own album! The photos are ready, but the carousel isn’t built yet: the classes are empty, the album doesn’t slide by itself, the buttons don’t know the carousel, and there’s no script line. Meet the five conditions on the list. You choose which photo the album starts with.'),
    hints: [
      L3("Ro'yxatga qarang: beshta shart. Oldin tashqi qutiga carousel slide, ichki qutiga carousel-inner yozing.", 'Посмотри на список: пять условий. Сначала напиши внешней коробке carousel slide, а внутренней — carousel-inner.', 'Look at the list: five conditions. First write carousel slide on the outer box and carousel-inner on the inner one.'),
      L3("Keyin bitta suratga active qo'shing, data-bs-autoplay qiymatiga true yozing. Tugmalarning data-bs-target qiymatiga panjara va albom deb yozing. Oxirida saytdan script qatorini nusxalab, bo'sh qatorga qo'ying.", 'Потом добавь active одному фото, а в data-bs-autoplay напиши true. Кнопкам — data-bs-target: решётка и albom. В конце скопируй с сайта строку script и вставь в пустую строку.', 'Then add active to one photo and write true in data-bs-autoplay. Give the buttons data-bs-target: a hash and albom. Finally, copy the script line from the site and paste it into the empty line.'),
      L3("Kodingizni namuna bilan qatorma-qator solishtirib chiqing: unda albomning hamma kerakli qatorlari tartib bilan turibdi.", 'В образце по порядку стоят все нужные строки альбома. Сверь с ним свой код строка за строкой.', 'The example has all the album’s lines you need, in order. Compare your code with it line by line.')
    ],
    auto: L3("Albom hali o'zi aylanmayapti. Karuselning birinchi qatoridagi data-bs-autoplay qiymatiga true yozing.", 'Альбом пока не листается сам. Напиши true в data-bs-autoplay в первой строке карусели.', 'The album doesn’t slide by itself yet. Write true in data-bs-autoplay on the carousel’s first line.')
  }),
  fin: {
    eyebrow: FIN_PREV.eyebrow,
    say: [
      { k: null, text: L3("Hamma karusellar yana aylanyapti! Qarang, bu sizning albomingiz, u o'zi aylanyapti.", 'Все карусели снова листаются! Смотри, это твой альбом, и он листается сам.', 'All the carousels slide again! Look, this is your album, and it slides by itself.') },
      { k: 'a', text: L3("Nuqtalar ham tugma: data-bs-slide-to qaysi suratni ochishni aytadi, sanoq esa noldan boshlanadi.", 'Точки — тоже кнопки: data-bs-slide-to говорит, какое фото открыть, а счёт идёт с нуля.', 'Dots are buttons too: data-bs-slide-to says which photo to open, and counting starts at zero.') },
      { k: 'b', text: L3("Karusel o'zi aylanishi uchun data-bs-autoplay qiymati true bo'ladi. Har bir surat qancha turishini data-bs-interval millisekundda aytadi.", 'Чтобы карусель листалась сама, у data-bs-autoplay значение true. Сколько стоит каждое фото, говорит data-bs-interval в миллисекундах.', 'For the carousel to slide by itself, data-bs-autoplay is true. How long each photo stays is set by data-bs-interval, in milliseconds.') },
      { k: 'c', text: L3("Suratlar silliq almashsin desangiz, karuselga carousel-fade so'zini qo'shasiz.", 'Хочешь, чтобы фото менялись плавно, — добавь карусели слово carousel-fade.', 'If you want the photos to fade smoothly, add the word carousel-fade to the carousel.') },
      { k: 'd', text: L3("data-bs-ride esa eski misollarda uchraydi, Bootstrap 6 da u ishlamaydi.", 'А data-bs-ride встречается в старых примерах, в Bootstrap 6 оно не работает.', 'And data-bs-ride shows up in old examples; it doesn’t work in Bootstrap 6.') },
      { k: null, text: L3("Tabriklayman! Keyingi darsda menyu yasaymiz: u ham tugma bosilganda ochiladi. Ko'rishguncha!", 'Поздравляю! На следующем уроке сделаем меню: оно тоже открывается по нажатию кнопки. До встречи!', 'Congratulations! Next lesson we’ll build a menu: it also opens when you tap a button. See you!') }
    ],
    roles: {
      a: L3("data-bs-slide-to: 0, 1, 2", 'data-bs-slide-to: 0, 1, 2', 'data-bs-slide-to: 0, 1, 2'),
      b: L3("autoplay · interval", 'autoplay · interval', 'autoplay · interval'),
      c: L3("carousel-fade", 'carousel-fade', 'carousel-fade'),
      d: L3("data-bs-ride: eski misollarda", 'data-bs-ride: старое имя', 'data-bs-ride: an old name')
    },
    ask: FIN_PREV.ask
  }
});
PR.next = L3("Menu: ochiladigan menyu", 'Menu: выпадающее меню', 'Menu: a dropdown menu');
