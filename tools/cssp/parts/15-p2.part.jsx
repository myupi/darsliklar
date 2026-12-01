// Практика 15 «Полёт в космос», ЧАСТЬ 2: скорость, направление и поломки (tools/cssp/build-parts.mjs, 28.11.2026).
// Тема — часть 2 урока 15: linear (ровная скорость), alternate (туда и обратно), поломки (имя плана с опечаткой, нет
// времени, кадр «50» без %), своя анимация. Хук — второе «обновление» с новым поворотом: вопрос не про то, что сломается,
// а про то, где застынет космонавт, когда правила пропадут (ответ — посередине: без анимации элемент стоит на своём
// месте). Остатки кода в заданиях объяснены ОДНОЙ историей — часть планов лежала в отдельном файле и уцелела (готовые
// планы над кодом), остальные планы и правила пишутся заново: какие-то Коди оставил наполовину, в каких-то ошибся
// второпях; названа в s1.done и в say. Задания: т1 НОВОЕ — дописать alternate в готовой строке (рамка: infinite →
// infinite alternate), т2 правило целиком — планета ровно и без конца (прежнее Т3), т3 две поломки — имя и время
// (прежнее Т4, дополнительная — «50» без % на антенне), т4 своя тарелка (прежнее Т5). Вывод Fin — новый текст.

Object.assign(P15, {
  astro: L3("Kosmonavt", 'Космонавт', 'Astronaut'),
  astroText: L3("Kosmonavt kosmosda suzib yuribdi", 'Космонавт плывёт в невесомости', 'The astronaut floats in weightlessness')
});
// Космонавт — как остальные значки сайта: inline-block, иначе transform на нём не работает.
PR.base = P15_BASE + '.kosmonavt{display:inline-block;font-size:46px;line-height:1;margin:10px 16px}';
const p15Astro = p15Page(P15.astro, P15.astroText, '<div class="kosmonavt"><img src="kosmonavt.svg" alt=""></div>');

// Четыре страницы части 2: космонавт (новая), планеты, сигналы, своя тарелка (прежние).
PR.tabs.splice(0, PR.tabs.length,
  { ico: 'game', c: '#F59E0B', name: P15.astro, file: 'kosmonavt.html' },
  { ico: 'sun', c: '#7C5CFA', name: P15.planets, file: 'sayyoralar.html' },
  { ico: 'mail', c: '#0FA38E', name: P15.signals, file: 'signallar.html' },
  { ico: 'heart', c: '#E44D8A', name: P15.mine, file: 'my.html' }
);
// Хук открыт на первой вкладке — «Космонавт»: плывёт туда и обратно ровно (linear и alternate — материал урока).
PR.hook = {
  page: p15Astro,
  css: ['  @keyframes suzish {', '    from { transform: translateX(-60px); }', '    to { transform: translateX(60px); }', '  }',
    '  .kosmonavt { animation: suzish 3s linear infinite alternate; }']
};
// Своя страница (тарелка), её код и вывод — прежние: p15Own, PR.ownDefault.

// Кадр без % и прочие поломки внутри плана проверяет браузер; кадры берём теми же помощниками p15.
PR.tasks.splice(0, PR.tasks.length,
  // Т1 · НОВОЕ: в готовой строке дописать alternate — космонавт плывёт туда и обратно без прыжка. Рамка на слове infinite:
  // пишут «infinite alternate» (без infinite alternate не успеет вернуться — своя причина).
  (pk) => cpTask(1, {
    kind: 'change-value', single: true, code0: '.kosmonavt { animation: suzish 3s linear infinite; }',
    answer: '.kosmonavt { animation: suzish 3s linear infinite alternate; }',
    page: p15Astro, given: ['@keyframes suzish {', '  from { transform: translateX(-60px); }', '  to { transform: translateX(60px); }', '}'],
    goal: (D) => {
      if (D.cs('.kosmonavt', 'animation-direction') !== 'alternate') return C.t1.no;
      return p15Repeats(D, '.kosmonavt') ? null : C.t1.needInf;
    },
    sample: ['.kub { animation: sakra 2s linear infinite alternate; }'],
    drill: { single: true, code0: '.kosmonavt { animation: suzish 3s linear infinite alternate; }',
      answer: '.kosmonavt { animation: suzish 1s linear infinite alternate; }',
      goal: (D) => (D.cs('.kosmonavt', 'animation-direction') === 'alternate' && p15Eq(p15Dur(D, '.kosmonavt'), 1) && p15Count(D, '.kosmonavt') === 'infinite' ? null : C.t1.drillNo) }
  }),
  // Т2 · правило целиком: планета крутится по плану aylan ровно и без конца, оборот за четыре секунды (прежнее Т3).
  (pk) => cpTask(2, {
    kind: 'write-rule', code0: '', answer: '.sayyora {\n  animation: aylan 4s linear infinite;\n}',
    page: p15Planets, given: ['@keyframes aylan {', '  from { transform: rotate(0deg); }', '  to { transform: rotate(360deg); }', '}'],
    htmlAid: () => ['<div class="sayyora"><img src="sayyora.svg" alt=""></div>'],
    goal: (D) => {
      const n = p15Name(D, '.sayyora');
      if (!n || n === 'none') return C.t2.none;
      if (n !== 'aylan') return n.toLowerCase() === 'aylan' ? C.t2.nameCase : C.t2.name;
      if (!p15Dur(D, '.sayyora')) return C.t2.time0;
      if (!p15Eq(p15Dur(D, '.sayyora'), 4)) return C.t2.time;
      if (p15Count(D, '.sayyora') !== 'infinite') return C.t2.inf;
      return /linear/.test(D.cs('.sayyora', 'animation-timing-function')) ? null : C.t2.no;
    },
    sample: ['.kub {', '  animation: aylan 2s linear infinite;', '}'],
    drill: { code0: '', answer: '.sayyora {\n  animation: aylan 1s 2;\n}',
      goal: (D) => (p15Name(D, '.sayyora') === 'aylan' && p15Eq(p15Dur(D, '.sayyora'), 1) && p15Count(D, '.sayyora') === '2' ? null : C.t2.drillNo) }
  }),
  // Т3 · найти и починить две поломки: имя плана с опечаткой (aylna) и нет времени (прежнее Т4). Дополнительная —
  // кадр «50» без % в плане качания антенны: браузер такой кадр выбрасывает.
  (pk) => cpTask(3, {
    kind: 'fix', code0: '.antenna { animation: aylna 3s linear infinite; }\n.yoldosh { animation: aylan linear infinite; }',
    answer: '.antenna { animation: aylan 3s linear infinite; }\n.yoldosh { animation: aylan 3s linear infinite; }',
    page: p15Signals, given: ['@keyframes aylan {', '  from { transform: rotate(0deg); }', '  to { transform: rotate(360deg); }', '}'],
    goal: (D) => {
      if (p15Name(D, '.antenna') !== 'aylan' || p15Name(D, '.yoldosh') !== 'aylan') return C.t3.name;
      return p15Dur(D, '.antenna') && p15Dur(D, '.yoldosh') ? null : C.t3.no;
    },
    sample: ['.raketa { animation: parvoz 2s infinite; }', '.kub { animation: sakra 1s linear infinite; }'],
    drill: { page: p15Signals, given: ['.antenna { animation: chayqal 2s infinite; }'], syms: ['{', '}', ':', ';', '%'],
      code0: '@keyframes chayqal {\n  0% { transform: rotate(0deg); }\n  50 { transform: rotate(20deg); }\n  100% { transform: rotate(0deg); }\n}',
      answer: '@keyframes chayqal {\n  0% { transform: rotate(0deg); }\n  50% { transform: rotate(20deg); }\n  100% { transform: rotate(0deg); }\n}',
      goal: (D) => { const f = p15Frame(D, 'chayqal', '50%'); return f && f.style.length ? null : C.t3.drillNo; } }
  }),
  // Т4 · своя анимация: начало плана готово; кадр to, animation с именем плана, временем и повторами (прежнее Т5).
  (pk, store) => cpTask(4, {
    kind: 'own-page', big: true, code0: '@keyframes sayohat {\n  from { transform: translateX(0); }\n  to {  }\n}\n.qahramon {  }',
    answer: '@keyframes sayohat {\n  from { transform: translateX(0); }\n  to { transform: translateX(120px); }\n}\n.qahramon { animation: sayohat 2s alternate infinite; }',
    page: p15Own,
    list: [
      { t: L3("to kadri", 'кадр to', 'to frame'), ok: (D) => p15HasEnd(D) },
      { t: L3(".qahramon: animation", '.qahramon: animation', '.qahramon: animation'), ok: (D) => !!p15OwnPlan(D) && p15Dur(D, '.qahramon') > 0 },
      { t: L3("takrorlar", 'повторы', 'repeats'), ok: (D) => !!p15OwnPlan(D) && p15Repeats(D, '.qahramon') }
    ],
    goal: (D) => {
      if (!p15Plans(D).length) return C.t4.needKf;
      if (!p15HasEnd(D)) return C.t4.needTo;
      const n = p15Name(D, '.qahramon');
      if (!n || n === 'none') return C.t4.needAnim;
      const k = p15OwnPlan(D);
      if (!k) return C.t4.name;
      if (!p15Dur(D, '.qahramon')) return C.t4.time;
      if (!p15Repeats(D, '.qahramon')) return C.t4.count;
      const fr = p15Frames(k);
      if (fr.length > 1 && fr.every((f) => f.style.cssText === fr[0].style.cssText)) return C.t4.same;
      return null;
    },
    sample: ['@keyframes sakra {', '  from { transform: translateY(0); }', '  to { transform: translateY(-40px); }', '}', '.kub { animation: sakra 1s alternate infinite; }'],
    onSolved: (st) => store.set('myCss', st.code.trim())
  })
);

// ── Тексты. Звучат: say, broke, done, ok, hints, no …; печатаются: eyebrow, ask, roles, list. ──
for (const key of Object.keys(C)) delete C[key];
Object.assign(C, {
  s1: {
    eyebrow: L3("Kodining koinoti", 'Космос Коди', 'Kodi’s space'),
    say: L3("Saytning ikkinchi yarmi ham tayyor: kosmonavt, sayyoralar, signallar va o'zingizning likopchangiz. Kosmonavtga qarang-chi: chapdan o'ngga suzib, yana qaytib kelyapti, harakati soat strelkasidek bir tekis. Harakat rejalarining bir qismini alohida faylga ko'chirib qo'yganman, yangilash ularga tegmaydi. Endi savol: yangilangach kosmonavt qayerda to'xtaydi, chapdami, o'ngdami yoki o'rtadami? «Yangilash»ni bosing!",
      'Вторая половина сайта тоже готова: космонавт, планеты, сигналы и твоя тарелка. Посмотри на космонавта: он плывёт слева направо и возвращается, и двигается ровно, как стрелка часов. Часть планов движения я вынес в отдельный файл, обновление их не тронет. А теперь вопрос: где космонавт остановится после обновления — слева, справа или посередине? Нажми «Обновить»!',
      'The second half of the site is ready too: the astronaut, the planets, the signals and your own saucer. Look at the astronaut: he floats from left to right and back, moving evenly like a clock hand. I moved some of the movement plans to a separate file, so the update won’t touch them. Now a question: where will the astronaut stop after the update, on the left, on the right or in the middle? Tap “Refresh”!'),
    broke: L3("O'rtada! Kosmonavt sahifaning qoq o'rtasida qotib qoldi. CSS kodi o'chib ketibdi, tepadagi varaqlar ham so'ndi.",
      'Посередине! Космонавт замер в самой середине страницы. CSS-код стёрся, вкладки сверху погасли.',
      'In the middle! The astronaut froze right in the middle of the page. The CSS code got erased, and the tabs at the top went dark.'),
    done: L3("Ba'zi rejalar alohida faylda turgani uchun omon qoldi: ular kodning tepasida xira bo'lib ko'rinadi. Qolgan rejalar va qoidalarni qaytadan yozamiz: ba'zilarini yarimta yozib qo'ygan edim, ba'zilarida shoshilib adashgan edim. Kodni siz yozasiz.",
      'Часть планов лежала в отдельном файле, поэтому они уцелели: они тускло видны над кодом. Остальные планы и правила мы напишем заново: что-то я написал наполовину, а где-то второпях ошибся. Код пишешь ты.',
      'Some of the plans were in a separate file, so they survived: you can see them dimmed above the code. We’ll write the other plans and the rules again: some I wrote halfway, and in some places I made mistakes in a hurry. You write the code.'),
    ask: L3("«Yangilash» tugmasini bosing", 'Нажми «Обновить»', 'Tap “Refresh”'),
    askDone: L3("Rejalar omon qoldi, kodni siz yozasiz", 'Планы уцелели, код пишешь ты', 'The plans survived, you write the code')
  },
  t1: {
    eyebrow: L3("Kosmonavt", 'Космонавт', 'Astronaut'),
    say: L3("Birinchi sahifa kosmonavtniki. Uning rejasi omon qolgan, qoidasi esa yarimta yozilgan: kosmonavt chapdan o'ngga suzib boradi-yu, keyin birdan boshiga sakrab qaytadi. Menga u sakramasdan, belanchakdek borib-qaytib suzsa yoqardi. Qoidaga kerakli so'zni qo'shing.",
      'Первая страница — космонавт. План уцелел, а правило написано наполовину: космонавт плывёт слева направо и потом резко прыгает обратно в начало. Мне хотелось бы, чтобы он плавал туда и обратно без прыжков, как качели. Добавь в правило нужное слово.',
      'The first page is the astronaut. The plan survived, but the rule is half-written: the astronaut floats left to right and then jumps back to the start. I’d like him to float there and back without jumping, like a swing. Add the right word to the rule.'),
    ask: L3("Kosmonavt sakramasdan borib-qaytsin", 'Пусть космонавт плавает туда и обратно без прыжков', 'Make the astronaut float there and back without jumping'),
    ok: L3("Mana, kosmonavt orqaga ham qaytadigan bo'ldi: bir safar oldinga, bir safar orqaga, sakramasdan!",
      'Вот, космонавт стал возвращаться: раз вперёд, раз назад, и никаких прыжков!',
      'There, the astronaut now comes back: once forward, once back, no jumps!'),
    hints: [
      L3("O'ngga yetgach, kosmonavt nima qilyapti: orqaga suzyaptimi yoki boshiga sakrayaptimi? Qoidada unga «orqaga qayt» degan so'z bormi, qarang-chi.",
        'Что делает космонавт, дойдя до правого края: плывёт назад или прыгает в начало? Есть ли в правиле слово, которое говорит ему «вернись»?',
        'What does the astronaut do when he reaches the right edge: float back or jump to the start? Is there a word in the rule that tells him to come back?'),
      L3("Animatsiyani oldinga ham, orqaga ham yurgizadigan so'z «navbatma-navbat» degan ma'noni bildiradi. U ishlashi uchun animatsiya bir marta emas, takrorlanib turishi kerak.",
        'Слово, которое ведёт анимацию и вперёд, и назад, означает «по очереди». Чтобы оно сработало, анимация должна не один раз пройти, а повторяться.',
        'The word that runs the animation both forward and back means “taking turns”. For it to work, the animation must not run just once but keep repeating.'),
      L3("Ramkada hozir infinite turibdi: u qolsin, yoniga alternate so'zini ham yozing. Kod tagidagi kubik ham aynan shu ikki so'z bilan borib-qaytyapti. Yozib bo'lgach, «Tekshirish»ni bosing.",
        'В рамке сейчас infinite: пусть он останется, а рядом впиши слово alternate. Кубик под кодом тоже плавает туда и обратно именно с этими двумя словами. Впиши и нажми «Проверить».',
        'The box now holds infinite: let it stay and write the word alternate next to it. The cube under the code floats there and back with exactly these two words too. Write them and tap Check.')
    ],
    no: L3("Hechqisi yo'q. Yo'nalishni aytadigan so'z yetishmayapti: «navbatma-navbat» inglizchada alternate bo'ladi.",
      'Ничего страшного. Не хватает слова, которое задаёт направление: «по очереди» по-английски alternate.',
      'No worries. The word that sets the direction is missing: “taking turns” in English is alternate.'),
    needInf: L3("alternate joyida, lekin kosmonavt bir marta suzib to'xtayapti: qaytishga navbat yetmayapti. infinite so'zini ham qoldiring, u animatsiyani takrorlab turadi.",
      'alternate на месте, но космонавт проплывает один раз и останавливается: до возвращения очередь не доходит. Оставь и слово infinite, оно повторяет анимацию.',
      'alternate is in place, but the astronaut floats once and stops: it never gets to the way back. Keep the word infinite too, it keeps repeating the animation.'),
    drill: L3("endi kosmonavt tezroq, bir soniyada suzsin", 'теперь пусть космонавт плывёт быстрее, за одну секунду', 'now make the astronaut float faster, in one second'),
    drillNo: L3("Tezroq degani vaqt kamroq degani. Uch soniya o'rniga bir soniya yozing.",
      'Быстрее — значит, времени меньше. Вместо трёх секунд напиши одну.',
      'Faster means less time. Write one second instead of three.')
  },
  t2: {
    eyebrow: L3("Sayyoralar", 'Планеты', 'Planets'),
    say: L3("Kosmonavt suzib yuribdi, sayyoralar esa hali qotib turibdi: aylanish rejasi omon qolgan, uni ishga tushiradigan qoida yo'q. Sayyora bir tekis va to'xtamay aylansin, bir aylanishi to'rt soniya olsin. Qoidani boshidan oxirigacha o'zingiz yozing. Sayyoraning class nomi pastdagi HTML qatorida yozilgan.",
      'Космонавт плавает, а планеты пока стоят: план вращения уцелел, а правила, которое его запускает, нет. Пусть планета крутится ровно и без остановки, один оборот — четыре секунды. Правило ты пишешь целиком сам. Класс планеты записан в HTML внизу.',
      'The astronaut is floating, but the planets still stand: the spinning plan survived, and the rule that starts it didn’t. Make the planet spin evenly and nonstop, one turn in four seconds. You write the whole rule yourself. The planet’s class is written in the HTML below.'),
    ask: L3("Sayyora tekis va to'xtamay aylansin: 4s", 'Пусть планета крутится ровно и без остановки: 4s', 'Make the planet spin evenly and nonstop: 4s'),
    ok: L3("Sayyora aylanyapti! Xuddi haqiqiy sayyora: bir tekis va to'xtamay.",
      'Крутится! Как настоящая планета: ровно и без остановки.',
      'It spins! Like a real planet: evenly and nonstop.'),
    hints: [
      L3("Sayyora tekis, to'xtamay va to'rt soniyada aylanishi kerak. Bu uchta talab animation qiymatida qaysi so'zlarga to'g'ri keladi, o'ylab ko'ring-chi.",
        'Планета должна крутиться ровно, без остановки и за четыре секунды. Каким словам в значении animation соответствуют эти три требования? Подумай.',
        'The planet must spin evenly, nonstop and in four seconds. Which words in the animation value match these three requirements? Think about it.'),
      L3("Selektor: nuqta va sayyora so'zi. Qiymatga to'rtta so'z kerak: rejaning nomi aylan, to'rt soniya, linear va infinite.",
        'Селектор: точка и слово sayyora. В значение нужны четыре слова: имя плана aylan, четыре секунды, linear и infinite.',
        'The selector is a dot and the word sayyora. The value needs four words: the plan’s name aylan, four seconds, linear and infinite.'),
      L3("Farqi bitta: kod tagidagi kubik ikki soniyada aylanadi, sayyora to'rt soniyada. Qolgan so'zlar o'sha-o'sha, shuning uchun qoidani sayyoraning class nomi bilan yozib, «Tekshirish»ni bosing.",
        'Разница одна: кубик под кодом делает оборот за две секунды, а планета — за четыре. Остальные слова те же, поэтому напиши правило с классом планеты и нажми «Проверить».',
        'There’s one difference: the cube under the code turns in two seconds, and the planet in four. The other words are the same, so write the rule with the planet’s class and tap Check.')
    ],
    none: L3("Sayyoraning qoidasi hali yo'q: animation yozilmagan, shuning uchun u joyidan qimirlamayapti.",
      'У планеты пока нет правила: animation не написан, поэтому она стоит на месте.',
      'The planet has no rule yet: animation isn’t written, so it stays in place.'),
    name: L3("Brauzer bunday nomli reja topa olmadi. Tepadagi reja aylan deb nomlangan: nomni harfma-harf ko'chiring.",
      'Такого плана нет. План сверху называется aylan: спиши имя буква в букву.',
      'There’s no such plan. The plan above is called aylan: copy the name letter for letter.'),
    nameCase: L3("Nom to'g'ri, lekin katta harf bilan yozilgan. CSS katta va kichik harfni boshqa-boshqa deb biladi, shuning uchun reja nomi kichik harflar bilan bo'lsin.",
      'Имя верное, но написано с большой буквы. Для CSS большая и маленькая буквы — разные, поэтому имя плана пиши маленькими.',
      'The name is right, but it’s written with a capital letter. To CSS, capital and small letters are different, so write the plan’s name in small letters.'),
    time0: L3("Vaqt yozilmabdi-ku. Usiz animatsiya nol soniya davom etadi, sayyora aylanishga ulgurmaydi.",
      'Не написано время. Без него анимация длится ноль секунд, и планета не успевает повернуться.',
      'No time is written. Without it the animation lasts zero seconds, and the planet has no time to turn.'),
    time: L3("Sayyora aylanyapti, lekin vaqti boshqa. Bir aylanish aynan to'rt soniya davom etsin.",
      'Планета крутится, но время другое. Пусть один оборот длится ровно четыре секунды.',
      'The planet spins, but the time is different. Let one turn last exactly four seconds.'),
    inf: L3("Sayyora aylanib, to'xtab qolyapti. To'xtamasligi uchun oxiriga infinite so'zini qo'shing.",
      'Планета крутится и останавливается. Чтобы она не останавливалась, допиши infinite.',
      'The planet spins and then stops. To keep it going, add infinite.'),
    no: L3("Sayyora aylanyapti, lekin har aylanish oxirida sekinlashyapti. Bir tekis aylanishi uchun linear so'zini qo'shing.",
      'Планета крутится, но на каждом обороте притормаживает. Для ровного вращения допиши linear.',
      'The planet spins, but slows down on every turn. Add linear for even spinning.'),
    drill: L3("endi sayyora ikki marta aylansin, har biri bir soniyada, keyin to'xtasin", 'теперь пусть планета сделает два оборота по одной секунде и остановится', 'now make the planet do two one-second turns and stop'),
    drillNo: L3("Vaqt bir soniya bo'lsin, takrorlar soni ikki: shunda sayyora ikki marta aylanib, to'xtaydi.",
      'Время — одна секунда, число повторов — два: тогда планета сделает два оборота и остановится.',
      'Let the time be one second and the number of repeats two: then the planet will make two turns and stop.')
  },
  t3: {
    eyebrow: L3("Signallar", 'Сигналы', 'Signals'),
    say: L3("Sayyoralar aylanyapti, endi signallar sahifasi. Antenna bilan yo'ldosh ham aylanishi kerak, lekin ularning qoidasini shoshib yozgandim, ikki joyda adashibman. Shuning uchun ikkalasi ham qimirlamayapti. Ikkala buzilgan joyni topib, tuzating.",
      'Планеты крутятся, дальше страница сигналов. Антенна и спутник тоже должны вращаться, но их правила я писал второпях и ошибся в двух местах, поэтому оба стоят. Найди обе поломки и почини.',
      'The planets spin, next is the signals page. The antenna and the satellite should spin too, but I wrote their rules in a hurry and made mistakes in two places, so both stand still. Find both broken spots and fix them.'),
    ask: L3("Ikkita buzilgan joyni toping va tuzating", 'Найди и почини две поломки', 'Find and fix the two broken spots'),
    ok: L3("Signal ushlandi! Antenna ham, yo'ldosh ham aylana boshladi.",
      'Сигнал пошёл! И антенна, и спутник закрутились.',
      'The signal is coming in! Both the antenna and the satellite started spinning.'),
    hints: [
      L3("Har bir qoidani tepadagi reja bilan solishtirib ko'ring-chi: nomi bir xilmi, vaqti yozilganmi?",
        'Сравни каждое правило с планом сверху: имя совпадает, время написано?',
        'Compare each rule with the plan above: does the name match, is the time written?'),
      L3("Birinchi qoidada nomning harflari o'rin almashgan: reja aylan deb nomlangan. Ikkinchisida vaqt yo'q.",
        'В первом правиле в имени переставлены буквы: план называется aylan. Во втором нет времени.',
        'In the first rule, letters in the name are swapped: the plan is called aylan. The second has no time.'),
      L3("Qoida shunday: nom rejaning nomi bilan bir xil bo'ladi, vaqt har doim yoziladi. Ikkala qatorni shunga keltiring-da, «Tekshirish»ni bosing.",
        'Правило такое: имя совпадает с именем плана, а время пишется всегда. Приведи обе строки к этому виду и нажми «Проверить».',
        'The rule is this: the name matches the plan’s name, and the time is always written. Bring both lines to that form and tap Check.')
    ],
    name: L3("Qoidalardan birida reja nomi tepadagi nom bilan mos emas, shuning uchun brauzer reja topa olmayapti. Nomni rejadagidek yozing.",
      'В одном из правил имя плана не совпадает с тем, что сверху, поэтому браузер не находит план. Напиши имя так же, как в плане.',
      'In one of the rules the plan’s name doesn’t match the one above, so the browser can’t find the plan. Write the name the same way as in the plan.'),
    no: L3("Qoidalardan birida vaqt yozilmagan: usiz animatsiya nol soniyada tugab, qimirlamaydi. Unga vaqt qo'shing.",
      'В одном из правил не написано время: без него анимация длится ноль секунд и ничего не движется. Добавь время.',
      'In one of the rules the time isn’t written: without it the animation lasts zero seconds and nothing moves. Add a time.'),
    drill: L3("endi antennaning tebranish rejasini tuzating", 'теперь почини план качания антенны', 'now fix the plan of the antenna’s swaying'),
    drillNo: L3("Brauzer ellik sonining yoniga foiz belgisini kutadi. Usiz u o'rtadagi kadrni o'tkazib yuboradi, shuning uchun belgini qo'ying.",
      'Браузер ждёт рядом с числом пятьдесят знак процента. Без него он выбрасывает средний кадр, поэтому поставь знак.',
      'The browser expects a percent sign next to the number fifty. Without it, it throws the middle frame away, so add the sign.')
  },
  t4: {
    eyebrow: L3("Mening koinotim", 'Мой космос', 'My space'),
    say: L3("Oxirgi sahifaga yetib keldik, u butunlay sizniki! Unda uchar likopcha bor, unga o'zingiz animatsiya yasang. Rejaning boshini yarimta yozib qo'yganman: to kadriga likopcha qayerga uchib borishini yozing, keyin qoidada rejani ishga tushiring: uning nomini, vaqtini va takrorlar sonini yozing. Xohlasangiz, borib-qaytsin, xohlasangiz, tekis uchsin: tanlov sizda. Nima tayyor bo'lganini oyna ostidan ko'rasiz.",
      'Добрались до последней страницы, и она целиком твоя: на ней летающая тарелка, и анимацию для неё ты сделаешь сам. Начало плана я написал наполовину: в кадр to впиши, куда летит тарелка, а потом запусти план в правиле — с именем, временем и повторами. Хочешь — пусть летает туда и обратно, хочешь — ровно: выбор за тобой. Под окном видно, что уже готово.',
      'We’ve reached the last page, and it’s entirely yours: it has a flying saucer, and you’ll make its animation yourself. I wrote the start of the plan halfway: in the to frame write where the saucer flies, then start the plan in the rule with a name, a time and repeats. Want it to fly there and back, or evenly? The choice is yours. Under the window you can see what’s done.'),
    ask: L3("Likopchani uchiring: to kadri va animation", 'Запусти тарелку: кадр to и animation', 'Launch the saucer: the to frame and animation'),
    ok: L3("Likopchangiz havoga ko'tarildi! Bu harakat butunlay sizniki: reja ham, qoida ham.",
      'Тарелка взлетела! Это движение целиком твоё: и план, и правило.',
      'The saucer is airborne! This movement is all yours: the plan and the rule.'),
    hints: [
      L3("Ikkita bo'sh joy bor: to kadri va likopchaning qoidasi. Qaysi birini oldin to'ldirasiz?",
        'Есть два пустых места: кадр to и правило тарелки. Какое заполнишь первым?',
        'There are two empty spots: the to frame and the saucer’s rule. Which one will you fill in first?'),
      L3("to kadriga, masalan, translateX bilan transform yozing. Likopchaning qoidasiga animation kerak: unda sayohat nomi, vaqt va takrorlar bo'lsin.",
        'В кадр to напиши, например, transform с translateX. А в правило тарелки нужен animation: в нём имя sayohat, время и повторы.',
        'In the to frame write, for example, transform with translateX. And the saucer’s rule needs animation: with the name sayohat, a time and repeats.'),
      L3("Qanday uchishi sizga bog'liq: tekis uchsinmi, borib-qaytsinmi, tezmi, sekinmi? Kod tagidagi namunada kubik sakraydi. Tayyor bo'lgach, «Tekshirish»ni bosing.",
        'Как лететь, зависит от тебя: ровно или туда и обратно, быстро или медленно? Образец под кодом показывает прыжок кубика. Когда будет готово, нажми «Проверить».',
        'How it flies is up to you: evenly or there and back, fast or slow? The example under the code shows a cube’s jump. When it’s ready, tap Check.')
    ],
    needKf: L3("Rejasiz likopcha uchmaydi. keyframes bilan harakat rejasini yozing.",
      'Без плана тарелка не полетит. Напиши план движения с keyframes.',
      'Without a plan the saucer won’t fly. Write a movement plan with keyframes.'),
    needTo: L3("to kadri hali bo'sh. Likopcha oxirida qayerga borib qolishini yozing, masalan, translateX bilan.",
      'Кадр to пустой: напиши, где тарелка будет в конце, например через translateX.',
      'The to frame is empty: write where the saucer ends up, for example with translateX.'),
    needAnim: L3("Reja tayyor, faqat uni ishga tushiradigan animation yo'q. Likopchaning qoidasiga animation yozing.",
      'План есть, но его никто не запустил. Напиши animation в правило тарелки.',
      'There’s a plan, but nothing starts it. Write animation in the saucer’s rule.'),
    name: L3("Likopcha qimirlamayapti: animation ichidagi nom rejaning nomi bilan bir xil emas. Nomni tepadagi rejadan ko'chirib yozing.",
      'Тарелка стоит: имя в animation не совпадает с именем плана. Скопируй имя из плана сверху.',
      'The saucer stands still: the name in animation doesn’t match the plan’s name. Copy the name from the plan above.'),
    time: L3("Vaqt esdan chiqibdi. Usiz animatsiya nol soniyada tugaydi, likopcha qo'zg'alishga ham ulgurmaydi.",
      'Нет времени: без него анимация длится ноль секунд.',
      'There’s no time: without it the animation lasts zero seconds.'),
    count: L3("Likopcha bir marta uchib, qo'nib qoladi. Takrorlar sonini yoki infinite so'zini qo'shing.",
      'Тарелка пролетит один раз и сядет. Допиши число повторов или infinite.',
      'The saucer flies once and lands. Add a number of repeats or infinite.'),
    same: L3("Rejaning boshi ham, oxiri ham bir xil bo'lib qolibdi, shuning uchun likopcha joyidan siljimayapti. to kadriga boshqacha qiymat yozing.",
      'Начало и конец одинаковые, тарелка не двигается с места. Напиши в кадр to другое значение.',
      'The start and the end are the same, so the saucer doesn’t move. Write a different value in the to frame.')
  },
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Koinot saytimning hamma sahifasi yana harakatda! Kosmonavt borib-qaytyapti, sayyoralar bir tekis aylanyapti, antenna bilan yo'ldosh signal ushlayapti, sizning likopchangiz esa o'z parvoziga chiqib ketdi.",
        'Все страницы моего космического сайта снова в движении! Космонавт плавает туда и обратно, планеты крутятся ровно, антенна со спутником ловят сигнал, а твоя тарелка отправилась в свой полёт.',
        'All the pages of my space site are moving again! The astronaut floats there and back, the planets spin evenly, the antenna and the satellite catch the signal, and your saucer has set off on its own flight.') },
      { k: 'a', text: L3("Kosmonavtga alternate qo'shdingiz: u endi sakramaydi, bir safar oldinga, bir safar orqaga suzadi. Takrorlanib turishi uchun infinite ham joyida.",
        'У космонавта теперь alternate: он не прыгает, а плывёт раз вперёд, раз назад. Чтобы так было без конца, рядом остался infinite.',
        'The astronaut now has alternate: he doesn’t jump but floats once forward, once back. To keep it going, infinite stayed next to it.') },
      { k: 'b', text: L3("Sayyoraning qoidasini boshidan oxirigacha o'zingiz yozdingiz: reja nomi, vaqt, linear va infinite. linear tezlikni tekis qildi.",
        'Правило планеты целиком твоё: имя плана, время, linear и infinite. Слово linear сделало скорость ровной.',
        'The planet’s rule is entirely yours: the plan’s name, the time, linear and infinite. The word linear made the speed even.') },
      { k: 'c', text: L3("Signallar sahifasida ikkita buzilgan joyni topdingiz: o'rin almashgan harflarni va yozilmay qolgan vaqtni.",
        'На странице сигналов найдены две поломки: переставленные буквы в имени и забытое время.',
        'On the signals page two broken spots were found: swapped letters in a name and a forgotten time.') },
      { k: 'd', text: L3("Oxirgi sahifada o'z animatsiyangizni yaratdingiz: to kadrini ham, animation qatorini ham o'zingiz yozdingiz.",
        'А на последней странице анимация вся твоя: и кадр to, и строка animation.',
        'And on the last page the animation is all yours: both the to frame and the animation line.') },
      { k: null, text: L3("Esingizdami, yangilashdan keyin kosmonavt o'rtada qotib qolgandi? Endi u yana suzyapti, chunki uni sizning qoidangiz yurgizyapti. Keyingi darsda saytni telefon ekraniga moslashtiramiz: ekran kichrayganda ham sayt chiroyli turadi.",
        'Помнишь, после обновления космонавт замер посередине? Теперь он снова плывёт, потому что его двигает твоё правило. На следующем уроке подстроим сайт под экран телефона: когда экран уменьшится, сайт останется красивым.',
        'Remember, after the update the astronaut froze in the middle? Now he floats again, because your rule moves him. In the next lesson we’ll fit the site to a phone screen: when the screen gets smaller, the site will still look good.') }
    ],
    roles: {
      a: L3("alternate: borib-qaytish", 'alternate: туда и обратно', 'alternate: there and back'),
      b: L3("linear: tekis tezlik", 'linear: ровная скорость', 'linear: even speed'),
      c: L3("tuzatish: nom va vaqt", 'починка: имя и время', 'fixing: name and time'),
      d: L3("o'z animatsiyam", 'своя анимация', 'my own animation')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
});
