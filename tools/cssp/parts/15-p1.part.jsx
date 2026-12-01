// Практика 15 «Полёт в космос», ЧАСТЬ 1: кадры и повторы (tools/cssp/build-parts.mjs, 28.11.2026).
// Тема — часть 1 урока 15: @keyframes (кадры from / to и в процентах), animation: имя и время, число повторов или
// infinite, имя плана различает регистр. Скорость linear, направление alternate и поломки — часть 2, поэтому в хуке
// и заданиях их нет. Остатки кода в заданиях объяснены ОДНОЙ историей — «черновик» в папке (планы движения в нём есть,
// но не все полные, правила то пробные, то не написаны): названа в s1.done и в say заданий. Задания: т1 число повторов →
// infinite (прежнее Т1, рамка), т2 вписать scale в пустой средний кадр (прежнее Т2, рамка), т3 НОВОЕ — правило animation
// для кометы с нуля (имя, время, число повторов), т4 НОВОЕ — перезаписать план from / to кадрами в процентах: луна
// поднимается и плавно возвращается. Вывод E1 — страница луны с планом ученика (анимация идёт); дальше — часть 2.

Object.assign(P15, {
  comet: L3("Kometa", 'Комета', 'Comet'),
  cometText: L3("Osmondan dumli mehmon o'tyapti", 'Мимо пролетает гость с хвостом', 'A guest with a tail is flying by'),
  moon: L3("Oy", 'Луна', 'Moon'),
  moonText: L3("Oy tun bo'yi tebranib turadi", 'Луна всю ночь покачивается', 'The moon sways all night long')
});
// Комета и луна — как остальные значки сайта: inline-block, иначе transform на них не работает.
PR.base = P15_BASE + '.kometa,.oy{display:inline-block;font-size:46px;line-height:1;margin:10px 16px}';
const p15Comet = p15Page(P15.comet, P15.cometText, '<div class="kometa"><img src="kometa.svg" alt=""></div>');
const p15Moon = p15Page(P15.moon, P15.moonText, '<div class="oy"><img src="oy.svg" alt=""></div>');

// Кадры плана как список { at: 0…100, tf }: from и to Chrome отдаёт как 0% и 100%, но на случай другой записи (и списка
// «0%, 100%» в одном кадре) разбираем сами. Сдвиг по вертикали: меньше нуля — вверх, больше — вниз.
const p15At = (f) => String(f.keyText || '').split(',').map((x) => { const t = x.trim().toLowerCase(); return t === 'from' ? 0 : t === 'to' ? 100 : parseFloat(t); }).filter((n) => !isNaN(n));
const p15FrameList = (k) => { const out = []; p15Frames(k).forEach((f) => p15At(f).forEach((at) => out.push({ at, tf: f.style.transform || '' }))); return out; };
const p15Dy = (tf) => { const s = String(tf || ''); const m = /translateY\(\s*(-?[\d.]+)/.exec(s) || /translate\(\s*[^,)]+,\s*(-?[\d.]+)/.exec(s); return m ? parseFloat(m[1]) : 0; };

// Четыре страницы части 1: ракета, звёзды (прежние), комета и луна (новые).
PR.tabs.splice(0, PR.tabs.length,
  { ico: 'rocket', c: '#FA4F28', name: P15.rocket, file: 'raketa.html' },
  { ico: 'star', c: '#F59E0B', name: P15.stars, file: 'yulduzlar.html' },
  { ico: 'ball', c: '#0FA38E', name: P15.comet, file: 'kometa.html' },
  { ico: 'sun', c: '#7C5CFA', name: P15.moon, file: 'oy.html' }
);
// Хук открыт на первой вкладке — «Ракета». Ни linear, ни alternate: ракета поднимается и плавно возвращается по кадрам.
PR.hook = {
  page: p15Rocket,
  css: ['  @keyframes parvoz {', '    0% { transform: translateY(0); }', '    50% { transform: translateY(-20px); }', '    100% { transform: translateY(0); }', '  }',
    '  .raketa { animation: parvoz 1s infinite; }']
};
// «Своя» страница части 1 — луна: план из т4 попадает в вывод и в артефакт, строка animation у луны — готовая (ownGiven).
PR.ownPage = p15Moon;
PR.ownGiven = ['.oy { animation: tebran 2s infinite; }'];
PR.ownDefault = '@keyframes tebran {\n  0% { transform: translateY(0); }\n  50% { transform: translateY(-30px); }\n  100% { transform: translateY(0); }\n}';

PR.tasks.splice(0, PR.tasks.length,
  // Т1 · заменить значение в готовом правиле: ракета взлетает один раз → без конца (infinite). Рамка стоит на числе.
  (pk) => cpTask(1, {
    kind: 'change-value', single: true, code0: '.raketa { animation: parvoz 2s 1; }', answer: '.raketa { animation: parvoz 2s infinite; }',
    page: p15Rocket,
    given: ['@keyframes parvoz {', '  0% { transform: translateY(0); }', '  50% { transform: translateY(-30px); }', '  100% { transform: translateY(0); }', '}'],
    goal: (D) => {
      if (p15Name(D, '.raketa') !== 'parvoz') return C.t1.name;
      if (!p15Dur(D, '.raketa')) return C.t1.time;
      return p15Count(D, '.raketa') === 'infinite' ? null : C.t1.no;
    },
    sample: ['.kub { animation: sakra 1s infinite; }'],
    drill: { single: true, code0: '.raketa { animation: parvoz 2s 1; }', answer: '.raketa { animation: parvoz 2s 3; }',
      goal: (D) => (p15Name(D, '.raketa') === 'parvoz' && p15Dur(D, '.raketa') > 0 && p15Count(D, '.raketa') === '3' ? null : C.t1.drillNo) }
  }),
  // Т2 · вписать в готовый средний кадр: звезда посередине растёт (scale больше единицы). Рамка — на пустой строке кадра.
  (pk) => cpTask(2, {
    kind: 'write-declaration',
    code0: '@keyframes miltilla {\n  0% { transform: scale(1); }\n  50% {\n    \n  }\n  100% { transform: scale(1); }\n}',
    answer: '@keyframes miltilla {\n  0% { transform: scale(1); }\n  50% {\n    transform: scale(1.5);\n  }\n  100% { transform: scale(1); }\n}',
    page: p15Stars, given: ['.yulduz { animation: miltilla 1s infinite; }'],
    goal: (D) => {
      if (!p15Kf(D, 'miltilla')) return C.t2.name;
      const f = p15Frame(D, 'miltilla', '50%');
      if (!f) return C.t2.no50;
      if (!f.style.length) return C.t2.empty;
      return p15Scale(f.style.transform) > 1 ? null : C.t2.no;
    },
    sample: ['@keyframes aylan {', '  50% {', '    transform: rotate(45deg);', '  }', '}'],
    drill: { code0: '@keyframes miltilla {\n  0% { transform: scale(1); }\n  50% {\n    \n  }\n  100% { transform: scale(1); }\n}',
      answer: '@keyframes miltilla {\n  0% { transform: scale(1); }\n  50% {\n    transform: translateY(-20px);\n  }\n  100% { transform: scale(1); }\n}',
      goal: (D) => { const f = p15Frame(D, 'miltilla', '50%'); return f && p15Up(f.style.transform) ? null : C.t2.drillNo; } }
  }),
  // Т3 · НОВОЕ: правило animation целиком — комета пролетает два раза, каждый раз три секунды. План готов; класс — из HTML.
  // Число повторов — число, не infinite (infinite — в т1).
  (pk) => cpTask(3, {
    kind: 'write-rule', code0: '', answer: '.kometa {\n  animation: uchqun 3s 2;\n}',
    page: p15Comet, given: ['@keyframes uchqun {', '  from { transform: translateX(-80px); }', '  to { transform: translateX(80px); }', '}'],
    htmlAid: () => ['<div class="kometa"><img src="kometa.svg" alt=""></div>'],
    goal: (D) => {
      const n = p15Name(D, '.kometa');
      if (!n || n === 'none') return C.t3.none;
      if (n !== 'uchqun') return n.toLowerCase() === 'uchqun' ? C.t3.nameCase : C.t3.name;
      if (!p15Dur(D, '.kometa')) return C.t3.time0;
      if (!p15Eq(p15Dur(D, '.kometa'), 3)) return C.t3.time;
      const c = p15Count(D, '.kometa');
      if (c === 'infinite') return C.t3.inf;
      return parseFloat(c) === 2 ? null : C.t3.no;
    },
    sample: ['.kub {', '  animation: sakra 2s 5;', '}'],
    drill: { code0: '', answer: '.kometa {\n  animation: uchqun 1s infinite;\n}',
      goal: (D) => (p15Name(D, '.kometa') === 'uchqun' && p15Eq(p15Dur(D, '.kometa'), 1) && p15Count(D, '.kometa') === 'infinite' ? null : C.t3.drillNo) }
  }),
  // Т4 · НОВОЕ: план из from и to заменить кадрами в процентах. Луна поднимается к середине и к концу возвращается
  // (на from / to она поднималась и резко падала). Годится любой верхний сдвиг в среднем кадре; после него — ни одного
  // кадра выше исходной точки. Ответ уходит в вывод (myCss).
  (pk, store) => cpTask(4, {
    kind: 'write-rules', code0: '@keyframes tebran {\n  from { transform: translateY(0); }\n  to { transform: translateY(-30px); }\n}',
    answer: '@keyframes tebran {\n  0% { transform: translateY(0); }\n  50% { transform: translateY(-30px); }\n  100% { transform: translateY(0); }\n}',
    page: p15Moon, given: ['.oy { animation: tebran 2s infinite; }'],
    goal: (D) => {
      if (!p15Kf(D, 'tebran')) return C.t4.name;
      const fr = p15FrameList(p15Kf(D, 'tebran'));
      const mid = fr.find((f) => f.at === 50);
      if (!mid) return fr.some((f) => f.at > 0 && f.at < 100) ? C.t4.where : C.t4.no50;
      if (p15Dy(mid.tf) >= 0) return C.t4.no;
      return fr.some((f) => f.at > 50 && p15Dy(f.tf) < 0) ? C.t4.back : null;
    },
    sample: ['@keyframes sakra {', '  0% { transform: scale(1); }', '  50% { transform: scale(1.4); }', '  100% { transform: scale(1); }', '}'],
    drill: { code0: '@keyframes tebran {\n  from { transform: translateY(0); }\n  to { transform: translateY(30px); }\n}',
      answer: '@keyframes tebran {\n  0% { transform: translateY(0); }\n  50% { transform: translateY(30px); }\n  100% { transform: translateY(0); }\n}',
      goal: (D) => {
        const fr = p15FrameList(p15Kf(D, 'tebran'));
        const mid = fr.find((f) => f.at === 50);
        return mid && p15Dy(mid.tf) > 0 && !fr.some((f) => f.at > 50 && p15Dy(f.tf) > 0) ? null : C.t4.drillNo;
      } },
    onSolved: (st) => store.set('myCss', st.code.trim())
  })
);

Object.assign(UI, {
  finishP1: L3("Amaliyotni tugatish", 'Завершить практику', 'Finish the practice'),
  nextPart: L3("Keyingi dars: tezlik, yo'nalish va buzilgan kod", 'Следующий урок: скорость, направление и поломки', 'Next lesson: speed, direction and broken code')
});

// ── Тексты. Звучат: say, broke, done, ok, hints, no …; печатаются: eyebrow, ask, roles. ──
for (const key of Object.keys(C)) delete C[key];
Object.assign(C, {
  s1: {
    eyebrow: L3("Kodining koinoti", 'Космос Коди', 'Kodi’s space'),
    say: L3("Qarang-chi, kosmik saytimda raketa hech kim tegmasa ham o'zi tepaga ko'tarilib, yana pastga tushyapti. Saytda to'rtta sahifa bor: raketa, yulduzlar, kometa va oy, hammasida nimadir uchadi, miltillaydi yoki tebranadi. Hozir saytni yangilayman, raketaga nima bo'larkin? «Yangilash»ni bosing-chi!",
      'Смотри, на моём космическом сайте ракета сама поднимается вверх и опускается, и никто её не трогает. На сайте четыре страницы: ракета, звёзды, комета и луна, и везде что-то летит, мерцает или качается. Сейчас я обновлю сайт. Как думаешь, что будет с ракетой? Нажми «Обновить»!',
      'Look, on my space site the rocket rises and comes back down by itself, and nobody touches it. The site has four pages: the rocket, the stars, a comet and the moon, and on every one something flies, twinkles or sways. I’m about to update the site. What do you think will happen to the rocket? Tap “Refresh”!'),
    broke: L3("Mana, raketa joyiga tushib, qotib qoldi! CSS kodi o'chib ketibdi, tepadagi varaqlar ham so'ndi.",
      'Вот что с ней стало: ракета вернулась на место и замерла! CSS-код стёрся, вкладки сверху погасли.',
      'Here’s what happened: the rocket went back to its place and froze! The CSS code got erased, and the tabs at the top went dark.'),
    done: L3("Rasmlar ham, yozuvlar ham joyida, faqat harakat yo'qolgan. Yaxshiyamki, papkada qoralama qolgan ekan: unda harakat rejalari bor, lekin ba'zilari yarimta yozilgan. Qoidalar ham ba'zan sinov uchun yozilgan, ba'zan umuman yo'q. Qoralamani to'rtta sahifada birma-bir tuzatamiz, kodni siz yozasiz.",
      'Картинки и тексты на месте, пропало только движение. К счастью, в папке остался черновик: в нём есть планы движения, но некоторые неполные. Правила тоже где-то написаны для пробы, а где-то их нет совсем. Черновик мы исправим на четырёх страницах по очереди, а код пишешь ты.',
      'The pictures and texts are fine, only the movement is gone. Luckily, a draft was left in the folder: it has the movement plans, but some are incomplete. The rules are sometimes written just to test, and sometimes missing altogether. We’ll fix the draft on four pages one by one, and you write the code.'),
    ask: L3("«Yangilash» tugmasini bosing", 'Нажми «Обновить»', 'Tap “Refresh”'),
    askDone: L3("Qoralamani tuzatamiz: kodni siz yozasiz", 'Исправим черновик: код пишешь ты', 'Let’s fix the draft: you write the code')
  },
  t1: {
    eyebrow: L3("Raketa", 'Ракета', 'Rocket'),
    say: L3("Birinchi sahifa raketaniki. Qoralamada uning parvoz rejasi ham, animation qatori ham bor, lekin sinov uchun raketa faqat bir marta uchib, to'xtab qoladi. Menga tinmay uchadigan raketa kerak, shuning uchun qoidadagi takrorlar sonini almashtiring.",
      'Первая страница — ракета. В черновике есть и план полёта, и строка animation, но для пробы ракета взлетает один раз и останавливается. Мне нужна ракета, которая летает без остановки, поэтому замени в правиле число повторов.',
      'The first page is the rocket. The draft has both the flight plan and the animation line, but for a test the rocket flies once and stops. I need a rocket that flies nonstop, so change the number of repeats in the rule.'),
    ask: L3("Raketa to'xtamay uchsin", 'Пусть ракета летает без остановки', 'Make the rocket fly without stopping'),
    ok: L3("Parvoz boshlandi! Sinov uchun yozilgan bitta uchish endi cheksiz uchishga aylandi.",
      'Полёт начался! Одна пробная попытка превратилась в бесконечный полёт.',
      'Liftoff! One test flight has turned into an endless one.'),
    hints: [
      L3("Qoidaga qarang-chi: vaqtdan keyin bir degan son turibdi. Sizningcha, brauzer shu sondan nimani tushunyapti?",
        'Посмотри на правило: после времени стоит единица. Как думаешь, что браузер из неё понимает?',
        'Look at the rule: there’s a one after the time. What do you think the browser understands from it?'),
      L3("Bu son animatsiya necha marta takrorlanishini aytadi. Bir bo'lsa, raketa bir marta uchib to'xtaydi. To'xtamay uchishi uchun son emas, «cheksiz» degan ma'noni beradigan so'z kerak.",
        'Это число говорит, сколько раз повторить. Раз стоит единица, ракета взлетит один раз и остановится. Чтобы она не останавливалась, нужно не число, а слово со смыслом «бесконечно».',
        'That number says how many times to repeat. With a one, the rocket flies once and stops. To keep it going you need not a number but a word that means “endlessly”.'),
      L3("Ramkadagi bir sonini «cheksiz» degan so'zga almashtiring: u inglizchada infinite deb yoziladi. Kod tagidagi kubik ham shu so'z bilan charchamay sakrayapti. Yozing-da, «Tekshirish»ni bosing.",
        'Замени в рамке единицу на слово «бесконечно»: по-английски оно пишется infinite. Кубик под кодом тоже без устали прыгает с этим словом. Впиши и нажми «Проверить».',
        'Replace the one in the box with the word for “endless”: in English it’s written infinite. The cube under the code jumps tirelessly with this word too. Write it and tap Check.')
    ],
    name: L3("Raketa joyidan qimirlamay qoldi: brauzer rejani animation ichidagi nom bo'yicha qidiradi, reja parvoz deb nomlangan. Ikkalasi bir xil bo'lsin.",
      'Ракета замерла: браузер ищет план по имени в animation, а план называется parvoz. Имена должны совпадать.',
      'The rocket froze: the browser looks the plan up by the name in animation, and the plan is called parvoz. The names must match.'),
    time: L3("Vaqt tushib qolibdi-ku! Vaqtsiz animatsiya nol soniyada tugaydi, raketa qimirlashga ham ulgurmaydi. Ikki soniyani joyiga qaytaring.",
      'Пропало время! Без него анимация длится ноль секунд, и ракета не успевает даже дёрнуться. Верни две секунды.',
      'The time is gone! Without it the animation lasts zero seconds, and the rocket can’t even twitch. Put the two seconds back.'),
    no: L3("Hechqisi yo'q. Raketa to'xtamay uchishi uchun takrorlar soni turgan joyga infinite deb yozing.",
      'Ничего страшного. Чтобы ракета летала без остановки, на месте числа повторов напиши infinite.',
      'No worries. To make the rocket fly nonstop, write infinite where the number of repeats is.'),
    drill: L3("endi raketa roppa-rosa uch marta uchsin", 'теперь пусть ракета взлетит ровно три раза', 'now make the rocket fly exactly three times'),
    drillNo: L3("Raketa necha marta uchishi kerak? Uch marta. Takrorlar soni turgan joyga uch sonini yozing.",
      'Сколько раз ракета должна взлететь? Три. На месте числа повторов напиши тройку.',
      'How many times should the rocket fly? Three. Write a three where the number of repeats is.')
  },
  t2: {
    eyebrow: L3("Yulduzlar", 'Звёзды', 'Stars'),
    say: L3("Raketa uchyapti, yulduzlar-chi? Ularning qoidasi joyida, lekin sahifada hammasi qotib turibdi. Rejaga bir qarang: boshida ham, oxirida ham yulduz bir xil, o'rtadagi kadr esa qoralamada bo'sh qolgan. Yulduz yarim yo'lda kattalashsin: buni o'rtadagi kadrga yozing.",
      'Ракета летает, а что со звёздами? Их правило на месте, но на странице всё стоит. Посмотри на план: в начале и в конце звезда одинаковая, а средний кадр в черновике остался пустым. Пусть звезда на полпути вырастет: впиши это в средний кадр.',
      'The rocket flies, but what about the stars? Their rule is in place, yet everything on the page stands still. Look at the plan: the star is the same at the start and at the end, and the middle frame was left empty in the draft. Let the star grow halfway: write that in the middle frame.'),
    ask: L3("Yulduz o'rtada kattalashsin", 'Пусть звезда в середине вырастет', 'Make the star grow in the middle'),
    ok: L3("Qoyil, yulduzlar jonlandi! Ular goh kattalashib, goh kichrayib miltillayapti.",
      'Браво, звёзды ожили! Они то растут, то уменьшаются, и получается мерцание.',
      'Great, the stars came alive! They grow and shrink, and that makes them twinkle.'),
    hints: [
      L3("O'rtadagi kadr animatsiyaning qoq o'rtasi bo'ladi. Yulduz yarim yo'lda boshidagidan nimasi bilan farq qilsin, deb o'ylaysiz?",
        'Средний кадр — это самая середина анимации. Чем, по-твоему, звезда на полпути должна отличаться от начальной?',
        'The middle frame is the very middle of the animation. How should the star on the halfway mark differ from the starting one, do you think?'),
      L3("Yulduzning o'lchamini transform ichidagi scale o'zgartiradi: birdan katta son uni kattalashtiradi, birdan kichik son kichraytiradi.",
        'Размер звезды меняет scale внутри transform: число больше единицы увеличивает, меньше единицы — уменьшает.',
        'The star’s size is changed by scale inside transform: a number above one makes it bigger, below one makes it smaller.'),
      L3("Farqiga qarang: kod tagidagi namunada o'rtadagi kadrda kubik burilyapti, sizda esa yulduz kattalashishi kerak. Demak, rotate o'rniga scale yozing, ichiga bir butun o'ndan besh qo'ying-da, «Tekshirish»ni bosing.",
        'Посмотри, чем они различаются: в образце под кодом кубик в среднем кадре поворачивается, а твоя звезда должна расти. Значит, вместо rotate напиши scale, поставь в него одну целую пять десятых и нажми «Проверить».',
        'Spot the difference: in the example under the code the cube turns in the middle frame, and your star has to grow. So write scale instead of rotate, put one point five inside it and tap Check.')
    ],
    name: L3("Brauzer rejani topolmay qoldi: keyframes so'zidan keyin miltilla degan nom turishi kerak.",
      'Браузер не нашёл план: после keyframes должно стоять имя miltilla.',
      'The browser couldn’t find the plan: the name miltilla must come after keyframes.'),
    no50: L3("O'rtadagi kadr yo'qolibdi. O'rta ellik foiz bo'ladi, shuning uchun ellik sonining yoniga foiz belgisini ham yozing.",
      'Средний кадр пропал. Середина — это пятьдесят процентов, поэтому рядом с числом нужен знак процента.',
      'The middle frame is gone. The middle is fifty percent, so the number needs a percent sign next to it.'),
    empty: L3("O'rtadagi kadr hali bo'sh, shuning uchun yulduz o'zgarmayapti. Uning jingalak qavslari ichiga transform yozing.",
      'Средний кадр пока пустой, поэтому звезда не меняется. Впиши transform в его фигурные скобки.',
      'The middle frame is still empty, so the star doesn’t change. Write transform inside its curly braces.'),
    no: L3("Yulduz o'rtada hali kattalashmayapti: scale ichidagi son birdan katta bo'lsa, u o'sadi.",
      'Звезда в середине пока не растёт. Если число внутри scale больше единицы, звезда вырастет.',
      'The star doesn’t grow in the middle yet. If the number inside scale is above one, the star will grow.'),
    drill: L3("endi yulduz o'rtada tepaga sakrasin", 'теперь пусть звезда в середине подпрыгнет вверх', 'now make the star jump up in the middle'),
    drillNo: L3("Yulduzni tepaga translateY ko'taradi, uning soni minus bilan yoziladi: masalan, minus yigirma piksel.",
      'Вверх звезду поднимает translateY, а число у него с минусом: например, минус двадцать пикселей.',
      'translateY lifts the star up, and its number is written with a minus: for example, minus twenty pixels.')
  },
  t3: {
    eyebrow: L3("Kometa", 'Комета', 'Comet'),
    say: L3("Yulduzlar miltillayapti, osmondan esa kometa o'tib ketadi! Uning rejasi qoralamada tayyor, qoidasini yozmay qo'ygan ekanman, shuning uchun kometa joyida qotib turibdi. Qoidani boshidan oxirigacha o'zingiz yozing: kometa ikki marta uchib o'tsin, har safar uch soniyada. Class nomini HTML kodidan ko'rasiz.",
      'Звёзды мерцают, а по небу пролетит комета! Её план в черновике готов, а правило я так и не написал, поэтому комета стоит на месте. Напиши правило целиком сам: комета должна пролететь два раза, каждый раз за три секунды. Класс виден в HTML-коде.',
      'The stars are twinkling, and a comet is about to fly across the sky! Its plan is ready in the draft, but I never wrote the rule, so the comet just sits there. Write the whole rule yourself: the comet should fly across twice, three seconds each time. The class is in the HTML code.'),
    ask: L3("Kometa ikki marta uchib o'tsin: 3s", 'Пусть комета пролетит дважды: 3s', 'Make the comet fly across twice: 3s'),
    ok: L3("Kometa osmonni ikki marta kesib o'tdi! Rejani ishga tushirgan qoidani boshidan oxirigacha o'zingiz yozdingiz.",
      'Комета дважды пересекла небо! Правило, которое запустило план, целиком твоё.',
      'The comet crossed the sky twice! The rule that started the plan is entirely yours.'),
    hints: [
      L3("Qoida kimga yoziladi va unga nima deyiladi? Birinchisini pastdagi HTML qatoridan, ikkinchisini tepadagi rejadan topasiz.",
        'Для кого пишется правило и что ему говорят? Первое найдёшь в HTML внизу, второе — в плане сверху.',
        'Who is the rule for, and what does it tell them? You’ll find the first in the HTML below and the second in the plan above.'),
      L3("Qoida kometaning class nomiga yoziladi: nuqta va kometa so'zi. Ichida animation turadi: rejani ishga tushiradigan xususiyat shu.",
        'Правило пишется для класса кометы: точка и слово kometa. Внутри стоит animation: это свойство запускает план.',
        'The rule is for the comet’s class: a dot and the word kometa. Inside goes animation: that property starts the plan.'),
      L3("Qiymat shunday yoziladi: reja nomi, vaqt, takrorlar soni, hammasi bo'sh joy bilan ajratilgan. Kometada bular uchqun, uch soniya va ikki marta bo'ladi. Kod tagidagi kubik ham shu tartibda yozilgan. Yozing-da, «Tekshirish»ni bosing.",
        'Значение пишется так: имя плана, время, число повторов — через пробел. У кометы это uchqun, три секунды и два раза. Кубик под кодом записан в том же порядке. Впиши и нажми «Проверить».',
        'The value is written like this: the plan’s name, the time, the number of repeats, separated by spaces. For the comet that’s uchqun, three seconds and twice. The cube under the code is written in the same order. Write it and tap Check.')
    ],
    none: L3("Kometaning qoidasi hali yo'q: animation yozilmagan, shuning uchun u joyidan qimirlamayapti.",
      'У кометы пока нет правила: animation не написан, поэтому она стоит на месте.',
      'The comet has no rule yet: animation isn’t written, so it stays in place.'),
    name: L3("Kometa qimirlamayapti: animation ichidagi nom rejaning nomi bilan bir xil emas. Nomni tepadagi rejadan harfma-harf ko'chiring.",
      'Комета стоит: имя в animation не совпадает с именем плана. Спиши имя из плана сверху буква в букву.',
      'The comet doesn’t move: the name in animation doesn’t match the plan’s name. Copy the name from the plan above letter for letter.'),
    nameCase: L3("Nom to'g'ri yozilgan, lekin katta harf bilan boshlangan. CSS katta va kichik harfni boshqa-boshqa deb biladi, shuning uchun reja nomi kichik harflar bilan yozilsin.",
      'Имя написано верно, но с большой буквы. Для CSS большая и маленькая буквы — разные, поэтому имя плана пиши маленькими.',
      'The name is right, but it starts with a capital letter. To CSS, capital and small letters are different, so write the plan’s name in small letters.'),
    time0: L3("Vaqt yozilmabdi-ku. Usiz animatsiya nol soniya davom etadi, kometa ko'rinishga ham ulgurmaydi.",
      'Не написано время. Без него анимация длится ноль секунд, и комета не успевает показаться.',
      'No time is written. Without it the animation lasts zero seconds, and the comet has no time to appear.'),
    time: L3("Kometa uchyapti, lekin vaqti boshqa. Bir uchish aynan uch soniya davom etsin.",
      'Комета летит, но время другое. Пусть один пролёт длится ровно три секунды.',
      'The comet flies, but the time is different. Let one flight last exactly three seconds.'),
    inf: L3("Kometa to'xtamay uchyapti, bizga ikki marta kerak. infinite so'zi o'rniga ikki sonini yozing.",
      'Комета летит без остановки, а нужно два раза. Вместо слова infinite напиши число два.',
      'The comet flies nonstop, but we need two times. Write the number two instead of the word infinite.'),
    no: L3("Kometaning uchishlar soni hali ikkita emas. Vaqtdan keyin takrorlar sonini yozing: ikki marta uchishi kerak.",
      'Число пролётов кометы пока не равно двум. После времени напиши число повторов: она должна пролететь два раза.',
      'The comet’s number of flights isn’t two yet. After the time write the number of repeats: it should fly across twice.'),
    drill: L3("endi kometa bir soniyada, to'xtamay uchsin", 'теперь пусть комета летит без остановки, за одну секунду', 'now make the comet fly nonstop, in one second'),
    drillNo: L3("Bu safar kometa tezroq va cheksiz uchishi kerak: vaqt bir soniya bo'lsin, takrorlar o'rniga infinite deb yozing.",
      'Теперь комета должна лететь быстрее и без конца: время — одна секунда, а вместо числа повторов напиши infinite.',
      'This time the comet should fly faster and endlessly: let the time be one second and write infinite instead of a number of repeats.')
  },
  t4: {
    eyebrow: L3("Oy", 'Луна', 'Moon'),
    say: L3("Oxirgi sahifada oy bor. U tebranishi kerak: tepaga ko'tarilib, silliq pastga tushsin. Qoralamada esa reja faqat boshi va oxiri bilan yozilgan, shuning uchun oy silliq ko'tarilib, keyin birdan pastga sakrab tushyapti. Rejani foizli kadrlarga o'zgartiring: o'rtada oy eng tepada tursin, oxirida yana joyiga qaytsin.",
      'На последней странице — луна. Она должна покачиваться: подняться вверх и плавно опуститься. А в черновике план записан только началом и концом, поэтому луна плавно поднимается, а потом резко падает вниз. Перепиши план кадрами в процентах: в середине луна пусть будет выше всего, а в конце вернётся на место.',
      'The last page has the moon. It should sway: rise and then sink down smoothly. But in the draft the plan is written with only a start and an end, so the moon rises smoothly and then drops down abruptly. Rewrite the plan with percent frames: in the middle let the moon be highest, and at the end let it return to its place.'),
    ask: L3("Oy tepaga ko'tarilib, silliq qaytsin", 'Пусть луна поднимается и плавно возвращается', 'Make the moon rise and come back smoothly'),
    ok: L3("Mana bu tebranish! Oy tepaga chiqib, sakramasdan joyiga qaytyapti: foizli kadrlar harakatni silliq qildi.",
      'Вот это качание! Луна поднимается и возвращается без рывка: кадры в процентах сделали движение плавным.',
      'Now that’s a sway! The moon rises and comes back without a jerk: the percent frames made the motion smooth.'),
    hints: [
      L3("Oy tepaga yetgach nega birdan pastga tushyapti, deb o'ylaysiz? Rejaning oxirgi kadriga bir qarang.",
        'Как думаешь, почему луна, дойдя до верха, вдруг падает вниз? Посмотри на последний кадр плана.',
        'Why do you think the moon suddenly drops down when it reaches the top? Look at the plan’s last frame.'),
      L3("Foizli kadrlar animatsiyani qismlarga bo'ladi: nol foiz boshi, ellik foiz o'rtasi, yuz foiz oxiri. Oy o'rtada tepaga chiqib, oxirida qaytishi uchun uchala kadr ham kerak bo'ladi.",
        'Кадры в процентах делят анимацию на части: ноль процентов — начало, пятьдесят — середина, сто — конец. Чтобы луна в середине поднялась, а в конце вернулась, нужны все три кадра.',
        'Percent frames split the animation into parts: zero percent is the start, fifty the middle, a hundred the end. For the moon to rise in the middle and return at the end, you need all three frames.'),
      L3("Rejani uchta kadrdan yig'ing: nol foizda translateY nol, ellik foizda minus o'ttiz piksel, yuz foizda yana nol. Kod tagidagi namunada ham shunday uchta kadr bor. Yozib bo'lgach, «Tekshirish»ni bosing.",
        'Собери план из трёх кадров: при нуле процентов translateY ноль, при пятидесяти минус тридцать пикселей, при ста снова ноль. В образце под кодом тоже три таких кадра. Когда запишешь, нажми «Проверить».',
        'Build the plan from three frames: at zero percent translateY zero, at fifty minus thirty pixels, at a hundred zero again. The example under the code has three frames like that too. When it’s written, tap Check.')
    ],
    name: L3("Oy qimirlamay qoldi: tebran nomli reja topilmadi. Nomni keyframes so'zidan keyin o'zgartirmay qoldiring, qoida rejani shu nom bo'yicha qidiradi.",
      'Луна замерла: план с именем tebran не найден. Оставь имя после keyframes без изменений: правило ищет план по нему.',
      'The moon froze: the plan named tebran wasn’t found. Keep the name after keyframes unchanged: the rule looks the plan up by it.'),
    no50: L3("Rejada o'rtadagi kadr yo'q. Silliq qaytish uchun ellik foizli kadr kerak: oy aynan shu joyda eng tepada turadi.",
      'В плане нет среднего кадра. Для плавного возвращения нужен кадр в пятьдесят процентов: именно там луна выше всего.',
      'The plan has no middle frame. For a smooth return you need a fifty percent frame: that’s where the moon is highest.'),
    where: L3("Kadrlar foiz bilan yozilgan, lekin eng tepa joy o'rtada emas. Oy animatsiyaning qoq o'rtasida tepaga chiqsin: kadrning foizi ellik bo'lsin.",
      'Кадры записаны в процентах, но самая верхняя точка не посередине. Пусть луна поднимется в самой середине анимации: кадр должен быть в пятьдесят процентов.',
      'The frames are written in percent, but the highest point isn’t in the middle. Let the moon rise in the very middle of the animation: the frame should be at fifty percent.'),
    no: L3("O'ylab ko'ring-chi: ellik foizli kadrda oy tepaga chiqmayapti. Tepaga translateY ko'taradi, uning soni minus bilan yoziladi.",
      'В кадре пятьдесят процентов луна не поднимается. Вверх поднимает translateY, а число у него с минусом.',
      'In the fifty percent frame the moon isn’t rising. translateY lifts it up, and its number is written with a minus.'),
    back: L3("Oy o'rtada tepaga chiqyapti, lekin oxirgi kadrda ham tepada qolyapti, shuning uchun yana sakrab tushadi. Oxirgi kadrda translateY nolga qaytsin.",
      'Луна в середине поднимается, но в последнем кадре тоже остаётся наверху, поэтому снова прыгает вниз. В последнем кадре пусть translateY вернётся к нулю.',
      'The moon rises in the middle, but it also stays up in the last frame, so it jumps down again. In the last frame let translateY return to zero.'),
    drill: L3("endi oy aksincha, o'rtada pastga botsin", 'теперь наоборот: пусть луна в середине опустится вниз', 'now the other way round: let the moon sink down in the middle'),
    drillNo: L3("Pastga minus bilan emas, oddiy son bilan tushiriladi: masalan, o'ttiz piksel. Shuni ellik foizli kadrga yozing, oxirgi kadrda yana nol bo'lsin.",
      'Вниз опускает не минус, а обычное число: например, тридцать пикселей. Напиши его в кадр пятьдесят процентов, а в последнем кадре пусть снова будет ноль.',
      'Down is not a minus but an ordinary number: for example, thirty pixels. Write it in the fifty percent frame, and let the last frame be zero again.')
  },
  e1: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Mana, qoralamadan chiqqan to'rtta sahifa ham jonlandi! Raketa uchyapti, yulduzlar miltillayapti, kometa osmonni kesib o'tyapti, oy tebranyapti. Buni sizning kodingiz qildi!",
        'Все четыре страницы из черновика ожили! Ракета летит, звёзды мерцают, комета пересекает небо, а луна покачивается. Это сделал твой код!',
        'All four pages from the draft came alive! The rocket flies, the stars twinkle, the comet crosses the sky and the moon sways. Your code did it!') },
      { k: 'a', text: L3("Raketada takrorlar sonini infinite so'ziga almashtirdingiz, shundan keyin u to'xtamay uchdi.",
        'В ракете число повторов теперь infinite, и поэтому она летит без остановки.',
        'On the rocket you replaced the number of repeats with infinite, and after that it flew nonstop.') },
      { k: 'b', text: L3("O'rtadagi kadr bo'sh edi: unga scale yozdingiz, endi yulduz yarim yo'lda kattalashadi.",
        'Средний кадр был пуст: в нём теперь scale, и звезда на полпути растёт.',
        'The middle frame was empty: you wrote scale in it, and now the star grows halfway.') },
      { k: 'c', text: L3("Kometaning qoidasini boshidan oxirigacha o'zingiz yozdingiz: oldin reja nomi, keyin vaqt, oxirida takrorlar soni.",
        'Правило кометы целиком твоё: сначала имя плана, потом время, в конце число повторов.',
        'You wrote the comet’s rule entirely yourself: first the plan’s name, then the time, and the number of repeats at the end.') },
      { k: 'd', text: L3("Oyda from va to o'rniga foizli kadrlar qo'ydingiz: o'rtada tepaga chiqib, oxirida joyiga qaytgani uchun harakat silliq bo'ldi.",
        'У луны вместо from и to теперь кадры в процентах: она поднимается в середине и возвращается в конце, поэтому движение плавное.',
        'On the moon you put percent frames instead of from and to: it rises in the middle and returns at the end, so the motion became smooth.') },
      { k: null, text: L3("Esingizdami, raketa yangilashdan keyin joyiga tushib, qotib qolgandi? Endi u yana osmonda. Faqat harakatlar hali bir tekis emas: chetlarda sekinlashib qoladi. Keyingi darsda tezlikni tekislaymiz, kosmonavtni borib-qaytaramiz, buzilgan kodni ham tuzatamiz.",
        'Помнишь, после обновления ракета вернулась на место и замерла? Теперь она снова в небе. Только движение пока неровное: на краях оно притормаживает. На следующем уроке выровняем скорость, заставим космонавта плавать туда и обратно и починим сломанный код.',
        'Remember, after the update the rocket went back to its place and froze? Now it’s in the sky again. Only the motion isn’t even yet: it slows down at the edges. In the next lesson we’ll even out the speed, make the astronaut float there and back, and fix some broken code.') }
    ],
    roles: {
      a: L3("infinite: to'xtamay uchish", 'infinite: без остановки', 'infinite: nonstop'),
      b: L3("o'rtadagi kadr: scale", 'средний кадр: scale', 'the middle frame: scale'),
      c: L3("animation: nom, vaqt, son", 'animation: имя, время, число', 'animation: name, time, number'),
      d: L3("foizli kadrlar: silliq", 'кадры в процентах: плавно', 'percent frames: smooth')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
});

// ─────────────────────────────────────────────────────────────────────────────
// E1 · ВЫВОД ЧАСТИ 1: четыре вкладки горят, на странице — луна с планом ученика (анимация идёт) и его код; плашки загораются
// за речью. Готовая строка animation у луны (ownGiven) в окне работает, в редакторе — только код ученика.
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
