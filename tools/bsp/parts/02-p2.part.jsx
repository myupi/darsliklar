// Практика 2 «Ranglar qaytadi», ЧАСТЬ 2: цвет текста и фона (tools/bsp/build-parts.mjs, 29.11.2026).
// Тема — часть 2 урока 2: fg-* красит буквы, bg-* — фон; theme-* — для кнопок и объявлений; text-* — имя версии 5. Хук — новая
// завязка: кнопки на месте (часть 1), а у заголовка text-primary и у абзаца пустой class. Задания: т1 — прежнее т2 (bg-warning
// в пустой class); т2 НОВОЕ — fg-success в пустой class заголовка по словам Colors с сайта (рамка в строке); т3 — прежнее т4
// (text-danger и btn btn-success); т4 — прежнее т5 (своя страница). Вывод Fin — прежний, с четырьмя вкладками.

Object.assign(P2, {
  teams: L3("Jamoalar", 'Команды', 'Teams'),
  teamsText: L3("Turnirda sakkizta jamoa o'ynaydi.", 'В турнире играют восемь команд.', 'Eight teams play in the tournament.')
});
const P2Q_DOCS_FG = { page: L3("Utilities · Colors", 'Utilities · Colors', 'Utilities · Colors'), items: [
  { k: 'fg', title: 'Colors', chips: ['fg-primary', 'fg-success', 'fg-danger', 'fg-warning', 'fg-info', 'fg-accent'], copy: false }
] };
const P2Q_PRE = ['<head>', '  ' + BP_LINK, '</head>', '<body>'];

// Четыре страницы части 2: новости, команды, призы, своя.
PR.tabs.splice(0, PR.tabs.length,
  { ico: 'book', c: '#0FA38E', name: P2.news, file: 'yangiliklar.html' },
  { ico: 'star', c: '#FA4F28', name: P2.teams, file: 'jamoalar.html' },
  { ico: 'cup', c: '#F59E0B', name: P2.prize, file: 'sovrinlar.html' },
  { ico: 'heart', c: '#E44D8A', name: P2.mine, file: 'my.html' }
);
// Хук: кнопка в порядке, а после «Yangilash» у заголовка — имя версии 5 text-primary, у абзаца — пустой class.
PR.hook = {
  doc: (pk, on) => ['<head>', '  ' + BP_LINK, '</head>', '<body>',
    '  <h1 class="' + (on ? 'fg-primary' : 'text-primary') + '">' + pk(P2.cup) + '</h1>',
    '  <p class="' + (on ? 'bg-warning' : '') + '">' + pk(P2.when) + '</p>',
    p2Btn('btn-solid theme-success', pk(P2.join)), '</body>'].join('\n')
};
PR.next = L3("Rasmlar: img-fluid va yumaloq burchaklar", 'Картинки: img-fluid и круглые углы', 'Images: img-fluid and rounded corners');

PR.tasks.splice(0, PR.tasks.length,
  // Т1 · прежнее т2: слово фона в пустой class абзаца (bg-warning).
  (pk) => bpTask(1, {
    kind: 'write-class', pre: p2Pre(pk, P2.news), post: P2_POST,
    code0: '  <p class="">' + pk(P2.newBot) + '</p>', answer: '  <p class="bg-warning">' + pk(P2.newBot) + '</p>',
    goal: (D) => {
      if (D.bg('p') === 'warning') return null;
      if (D.fg('p')) return C.t1.fg;
      if (D.theme('p')) return C.t1.theme;
      return D.bg('p') ? C.t1.other : C.t1.no;
    },
    sample: ['<p class="bg-info">…</p>'],
    drill: { code0: '  <p class="">' + pk(P2.noClass) + '</p>', answer: '  <p class="bg-success">' + pk(P2.noClass) + '</p>',
      goal: (D) => (D.bg('p') === 'success' ? null : C.t1.drillNo) }
  }),
  // Т2 · НОВОЕ: слово цвета букв в пустой class заголовка (fg-success) — по словам Colors с сайта.
  (pk) => bpTask(2, {
    kind: 'write-class', pre: P2Q_PRE, post: P2_POST, docs: () => P2Q_DOCS_FG,
    code0: '  <h1 class="">' + pk(P2.teams) + '</h1>\n  <p>' + pk(P2.teamsText) + '</p>',
    answer: '  <h1 class="fg-success">' + pk(P2.teams) + '</h1>\n  <p>' + pk(P2.teamsText) + '</p>',
    goal: (D) => {
      if (D.fg('h1') === 'success') return null;
      if (D.bg('h1')) return C.t2.bg;
      if (D.theme('h1')) return C.t2.theme;
      return D.fg('h1') ? C.t2.other : C.t2.no;
    },
    sample: ['<p class="fg-primary">…</p>'],
    drill: {
      code0: '  <h1 class="fg-success">' + pk(P2.teams) + '</h1>\n  <p class="">' + pk(P2.teamsText) + '</p>',
      answer: '  <h1 class="fg-success">' + pk(P2.teams) + '</h1>\n  <p class="fg-danger">' + pk(P2.teamsText) + '</p>',
      goal: (D) => (D.fg('p') === 'danger' ? null : C.t2.drillNo)
    }
  }),
  // Т3 · прежнее т4: два старых имени версии 5 — text-danger → fg-danger, btn btn-success → btn-solid theme-success.
  (pk) => bpTask(3, {
    kind: 'fix', pre: P2Q_PRE, post: P2_POST, docs: () => P2_DOCS_FIX,
    code0: ['  <h1 class="text-danger">' + pk(P2.prize) + '</h1>', '  <p class="bg-warning">' + pk(P2.winner) + '</p>', p2Btn('btn btn-success', pk(P2.play))].join('\n'),
    answer: ['  <h1 class="fg-danger">' + pk(P2.prize) + '</h1>', '  <p class="bg-warning">' + pk(P2.winner) + '</p>', p2Btn('btn-solid theme-success', pk(P2.play))].join('\n'),
    goal: (D) => {
      if (D.fg('h1') !== 'danger') return C.t3.h1;
      const b = p2Btns(D)[0];
      return b && D.has(b, 'btn-solid') && D.theme(b) === 'success' ? null : C.t3.btn;
    },
    sample: ['<h1 class="fg-primary">…</h1>', '<button type="button" class="btn-solid theme-danger">…</button>'],
    drill: { code0: '  <p class="text-success">' + pk(P2.rules) + '</p>', answer: '  <p class="fg-success">' + pk(P2.rules) + '</p>',
      goal: (D) => (D.fg('p') === 'success' ? null : C.t3.drillNo) }
  }),
  // Т4 · прежнее т5: своя страница — h1 с fg-*, абзац с bg-*, кнопки btn-solid и btn-outline (слова — с сайта).
  (pk, store) => bpTask(4, {
    kind: 'own-page', big: true, pre: P2Q_PRE, post: P2_POST, docs: () => P2_DOCS_OWN,
    code0: '', answer: ['  <h1 class="fg-accent">' + pk(P2.myH1) + '</h1>', '  <p class="bg-info">' + pk(P2.myText) + '</p>',
      p2Btn('btn-solid theme-accent', pk(P2.join)), p2Btn('btn-outline theme-accent', pk(P2.more))].join('\n'),
    list: [
      { t: L3("h1 — fg-… rang", 'h1 — цвет fg-…', 'h1 — fg-… color'), ok: (D) => !!D.text('h1') && !!D.fg('h1') },
      { t: L3("p — bg-… fon", 'p — фон bg-…', 'p — bg-… background'), ok: (D) => !!D.text('p') && !!D.bg('p') },
      { t: L3("btn-solid va theme-…", 'btn-solid и theme-…', 'btn-solid and theme-…'), ok: (D) => p2Btns(D).some((b) => D.has(b, 'btn-solid') && !!D.theme(b) && !p2Sample(b)) },
      { t: L3("btn-outline va theme-…", 'btn-outline и theme-…', 'btn-outline and theme-…'), ok: (D) => p2Btns(D).some((b) => D.has(b, 'btn-outline') && !!D.theme(b) && !p2Sample(b)) }
    ],
    goal: (D) => {
      if (!D.text('h1')) return C.t4.needH1;
      if (!D.fg('h1')) return C.t4.needFg;
      if (!D.text('p')) return C.t4.needP;
      if (!D.bg('p')) return C.t4.needBg;
      const bs = p2Btns(D);
      if (bs.some(p2Sample)) return C.t4.sampleText;
      if (!bs.some((b) => D.has(b, 'btn-solid') && D.theme(b))) return C.t4.needSolid;
      if (!bs.some((b) => D.has(b, 'btn-outline') && D.theme(b))) return C.t4.needOutline;
      return null;
    },
    sample: ['<h1 class="fg-success">…</h1>', '<p class="bg-warning">…</p>', '<button type="button" class="btn-solid theme-danger">…</button>',
      '<button type="button" class="btn-outline theme-danger">…</button>'],
    onSolved: (st) => store.set('myDoc', ['<head>', '  ' + BP_LINK, '</head>', '<body>', st.code.replace(/\s+$/, ''), '</body>'].join('\n'))
  })
);

// ── Тексты. Звучат: say, broke, done, ok, hints, no …; печатаются: eyebrow, ask, roles, list. ──
const P2Q_PREV = Object.assign({}, C);
for (const key of Object.keys(C)) delete C[key];
Object.assign(C, {
  s1: {
    eyebrow: L3("Robo-futbol", 'Робофутбол', 'Robo-football'),
    say: L3("Yana salom! Tugmalar joyida, ularni o'tgan amaliyotda o'zingiz tiklagansiz. Endi qarang-chi: ko'k sarlavha, sariq fondagi yangilik. Bu safar sarlavha va matn ranglarini yangilayman, hech narsa buzilmasa kerak. Qani, «Yangilash»ni bosib ko'ramiz!",
      'Снова привет! Кнопки на месте, их ты восстановил в прошлой практике. А теперь смотри: синий заголовок, новость на жёлтом фоне. В этот раз я обновлю цвета заголовка и текста, вроде ничего не должно сломаться. Давай нажмём «Обновить».',
      'Hi again! The buttons are in place, you restored them in the last practice. Now look: a blue heading and news on a yellow background. This time I’m updating the heading and text colors, and nothing should break. Let’s tap “Refresh”.'),
    broke: L3("Voy, yana o'sha hol! Tugma yashilligicha qoldi, lekin sarlavha rangsiz bo'ldi, abzasning foni ham yo'qoldi.",
      'Ой, опять то же самое! Кнопка осталась зелёной, но заголовок потерял цвет, а у абзаца пропал фон.',
      'Oh no, the same thing again! The button stayed green, but the heading lost its color and the paragraph lost its background.'),
    done: L3("Kodga qarang: sarlavhada text-primary turibdi, bu eski misollardagi nom. Abzasning class qiymati esa bo'shab qolibdi. Darsda o'rgandingiz-ku: harflarni fg so'zlari, fonni esa bg so'zlari bo'yaydi. To'rtta sahifaning ranglarini qaytaramiz, oxirgisi sizniki bo'ladi.",
      'Посмотри на код: у заголовка text-primary, это имя из старых примеров. А у абзаца опустел class. На уроке ты учил: буквы красят слова fg, а фон — слова bg. Вернём цвета четырёх страниц, а последняя будет твоей.',
      'Look at the code: the heading has text-primary, a name from old examples. And the paragraph’s class is empty. You learned it in the lesson: fg words color the letters, and bg words color the background. Let’s bring back the colors of four pages, and the last one will be yours.'),
    ask: L3("«Yangilash» tugmasini bosing", 'Нажми «Обновить»', 'Tap “Refresh”'),
    askDone: L3("Matn va fon ranglarini qaytaramiz", 'Вернём цвет текста и фона', 'Let’s bring back the text and background colors')
  },
  t1: Object.assign({}, P2Q_PREV.t2, {
    say: L3("Yangiliklardan boshlaymiz. Yangilik oddiy matn bo'lib qolibdi, uni hech kim payqamaydi. Uning foni sariq bo'lsin. Darsdagi qoida esingizdami? Fon so'zlari bg bilan boshlanadi, bu background so'zidan olingan.",
      'Начнём с новостей. Новость стала обычным текстом — её никто не заметит. Пусть у неё будет жёлтый фон. Вспомни урок: слова фона начинаются с bg, это от слова background.',
      'Let’s start with the news. The news turned into plain text, so nobody will notice it. Let it have a yellow background. Remember the lesson: background words start with bg, short for background.')
  }),
  t2: {
    eyebrow: L3("Jamoalar", 'Команды', 'Teams'),
    say: L3("Yangilik sariq fonda yarqirab turibdi! Navbat jamoalar sahifasiga keldi. Sarlavhaning class qiymati bo'sh, shuning uchun u oddiy qora rangda turibdi. Uni yashil qilamiz, bu safar fonni emas, harflarni bo'yaymiz. Kerakli so'z saytdagi Colors ro'yxatida turibdi.",
      'Новость сияет на жёлтом фоне! Теперь страница команд. У заголовка пустой class, поэтому он обычный чёрный. Сделаем его зелёным, и в этот раз красим не фон, а буквы. Нужное слово есть в списке Colors на сайте.',
      'The news shines on its yellow background! Now the teams page. The heading’s class is empty, so it’s plain black. Let’s make it green, and this time we color the letters, not the background. The word you need is in the Colors list on the site.'),
    ask: L3("Sarlavha harflari yashil bo'lsin", 'Сделай буквы заголовка зелёными', 'Make the heading’s letters green'),
    ok: L3("Barakalla! Sarlavha yashil bo'ldi, foni esa o'zgarmadi: fg faqat harflarni bo'yadi.", 'Отлично! Заголовок зелёный, а фон не изменился: fg покрасил только буквы.', 'Great! The heading is green and the background didn’t change: fg colored only the letters.'),
    hints: [
      L3("Bu safar fonga tegmaymiz, faqat harflarning rangini o'zgartiramiz. Saytdagi Colors ro'yxatiga qarang: u yerdagi so'zlar qanday boshlanadi?", 'В этот раз фон не трогаем, меняем только цвет букв. Посмотри в список Colors на сайте: с чего начинаются его слова?', 'This time we leave the background alone and change only the letter color. Look at the Colors list on the site: how do its words start?'),
      L3("Harflarni fg so'zlari bo'yaydi, yashil rang esa success. Ramkaga fg-success deb yozing.", 'Буквы красят слова fg, а зелёный — это success. Впиши в рамку fg-success.', 'fg words color the letters, and green is success. Type fg-success into the box.'),
      L3("Namunadagi abzasning harflari ko'k, chunki unda fg-primary turibdi. Sarlavhaga ham xuddi shunday so'z yozing, faqat yashil rang bilan.", 'У абзаца в образце синие буквы, потому что в нём fg-primary. Напиши заголовку такое же слово, только с зелёным цветом.', 'The paragraph in the example has blue letters because it has fg-primary. Give the heading the same kind of word, only with green.')
    ],
    no: L3("Sarlavha harflari hali qora. Colors ro'yxatidagi yashil so'zni oling: fg-success.", 'Заголовок пока не зелёный. Чтобы буквы стали зелёными, нужно слово fg-success.', 'The heading isn’t green yet. To make the letters green, you need the word fg-success.'),
    bg: L3("Voy, sarlavhaning orqasi bo'yalib qoldi-ku! bg fonni bo'yaydi, harflar uchun esa fg so'zi kerak.", 'Ой, покрасился фон за заголовком! bg красит фон, а для букв нужно слово fg.', 'Oops, the background behind the heading got colored! bg colors the background; letters need an fg word.'),
    theme: L3("theme tugma va e'lonlarda ishlaydi. Harflarni bo'yash uchun Colors ro'yxatidagi fg so'zini oling.", 'Слова theme — для кнопок и объявлений. Буквы заголовка красит слово, которое начинается с fg.', 'theme words are for buttons and alerts. A word starting with fg colors a heading’s letters.'),
    other: L3("Harflar bo'yaldi, lekin yashil emas. Yashil rang Bootstrapda success deyiladi.", 'Буквы покрасились, но не в зелёный. Зелёный в Bootstrap называется success.', 'The letters got a color, but not green. Green in Bootstrap is called success.'),
    drill: L3("endi abzas matni qizil bo'lsin", 'теперь пусть текст абзаца станет красным', 'now make the paragraph text red'),
    drillNo: L3("Abzasning harflari qizarmadi. Colors ro'yxatidan qizil so'zni toping: fg-danger.", 'Текст абзаца пока не красный. Красный — danger, значит, fg-danger.', 'The paragraph text isn’t red yet. Red is danger, so fg-danger.')
  },
  t3: Object.assign({}, P2Q_PREV.t4, {
    say: L3("Jamoalar ham rangga kirdi! Endi sovrinlar sahifasiga o'tamiz. Bu yerda eski darslikdan ikki nom qolibdi. Sarlavha qizil, tugma esa yashil bo'lishi kerak edi, lekin ranglar chiqmayapti. Ikkalasini oltinchi versiya so'zlari bilan almashtiring.",
      'Команды тоже в цвете! Теперь страница призов. Здесь остались два имени из старого учебника. Заголовок должен быть красным, а кнопка зелёной, но цветов нет. Замени оба на слова шестой версии.',
      'The teams page has its color too! Now the prizes page. Two names from the old tutorial are left here. The heading should be red and the button green, but the colors don’t show. Replace both with version six words.')
  }),
  t4: Object.assign({}, P2Q_PREV.t5, {
    say: L3("Uchta sahifa tayyor! To'rtinchisi sizniki. Jamoangiz sahifasini yasang: rangli sarlavha, foni bo'yalgan abzas va ikkita tugma, birining ichi to'la, ikkinchisi faqat chegarali. Ranglarni o'zingiz tanlang, so'zlarni esa saytdan oling.",
      'Три страницы готовы! Четвёртая твоя. Сделай страницу своей команды: цветной заголовок, абзац с цветным фоном и две кнопки, одна залитая, другая только с рамкой. Цвета выбери сам, а слова возьми с сайта.',
      'Three pages are done! The fourth is yours. Make your team’s page: a colored heading, a paragraph with a colored background and two buttons, one filled and one with just a border. Pick the colors yourself and take the words from the site.')
  }),
  fin: Object.assign({}, P2Q_PREV.fin, {
    say: P2Q_PREV.fin.say.slice(0, 5).concat([
      { k: null, text: L3("Tabriklayman! Keyingi darsda rasmlar bilan ishlaymiz. Ko'rishguncha!", 'Поздравляю! На следующем уроке поработаем с картинками. До встречи!', 'Congratulations! Next lesson we’ll work with pictures. See you!') }
    ])
  })
});
