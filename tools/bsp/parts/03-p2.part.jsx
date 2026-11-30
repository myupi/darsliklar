// Практика 3 «Galereya», ЧАСТЬ 2: spinner и placeholder — сайт загружается (tools/bsp/build-parts.mjs, 29.11.2026).
// Тема — часть 2 урока 3: спиннер (spinner-border / spinner-grow, role="status", цвет fg-*), заглушка placeholder с шириной
// col-* в placeholder-wave; опора — часть 1 (img-fluid, углы). Хук — новый: фото на месте, но у спиннера и полоски пропали
// классы — страница «пустая». Задания: т1 НОВОЕ — рамка: spinner-border → spinner-grow; т2 — прежнее т3 (спиннер с сайта,
// fg-success); т3 — прежнее т4 (img-responsive → img-fluid, placeholder без col → col-6); т4 — прежнее т5 (своя страница).
// Вывод Fin — прежний, с четырьмя вкладками.

Object.assign(P3, {
  resT: L3("Musobaqa", 'Соревнование', 'Contest'),
  resH: L3("Musobaqa natijalari", 'Итоги соревнования', 'Contest results')
});

// Четыре страницы части 2: соревнование (новая), загрузка, новости и своя (прежние).
PR.tabs.splice(0, PR.tabs.length,
  { ico: 'star', c: '#FA4F28', name: P3.resT, file: 'musobaqa.html' },
  { ico: 'rocket', c: '#7C5CFA', name: P3.loadT, file: 'yuklanish.html' },
  { ico: 'book', c: '#F59E0B', name: P3.newsT, file: 'yangiliklar.html' },
  { ico: 'pin', c: '#E44D8A', name: P3.mine, file: 'my.html' }
);
// Хук открыт на первой вкладке части 2 — «Musobaqa»: фото с классами части 1 остаётся, спиннер и полоска после сбоя без class.
const P3_PH_OFF = '  <p>\n    <span></span>\n  </p>';
const P3_SPIN_OFF = '  <div role="status">\n    <span class="visually-hidden">Loading...</span>\n  </div>';
PR.hook = {
  vw: P3_VW,
  doc: (pk, on) => p3Pre(pk, P3.resH).concat([p3Img('jamoa.jpg', 'img-fluid rounded', 'Jamoa'),
    on ? p3Spin('spinner-border fg-success') : P3_SPIN_OFF,
    on ? '  <p class="placeholder-wave">\n    <span class="placeholder col-6"></span>\n  </p>' : P3_PH_OFF, '</body>']).join('\n')
};
const P3_DOCS_KIND = { page: L3("Components · Spinner", 'Components · Spinner', 'Components · Spinner'), items: [
  { k: 'kind', title: 'Border spinner · Growing spinner', chips: ['spinner-border', 'spinner-grow'], copy: false },
  { k: 'fg', title: 'Colors', chips: ['fg-primary', 'fg-success', 'fg-danger', 'fg-warning'], copy: false }
] };

PR.tasks.splice(0, PR.tasks.length,
  // Т1 · НОВОЕ: рамка в готовом спиннере — вид spinner-border → spinner-grow (пульсирующая точка).
  (pk) => bpTask(1, {
    kind: 'change-word', vw: P3_VW, pre: p3Pre(pk, P3.resH), post: P3_POST, docs: () => P3_DOCS_KIND,
    code0: p3Spin('spinner-border fg-warning'), answer: p3Spin('spinner-grow fg-warning'),
    goal: (D) => (D.q('.spinner-grow') ? null : D.q('.spinner-border') ? C.t1.border : C.t1.no),
    sample: p3Spin('spinner-grow fg-primary', '').split('\n'),
    drill: { code0: p3Spin('spinner-grow fg-warning'), answer: p3Spin('spinner-grow fg-danger'),
      goal: (D) => (D.fg('.spinner-grow') === 'danger' ? null : C.t1.drillNo) }
  }),
  // Т2 · спиннер с сайта: скопировать, вставить, сделать зелёным (fg-success); role="status" — как на сайте.
  (pk) => bpTask(2, {
    kind: 'copy-adapt', vw: P3_VW, pre: p3Pre(pk, P3.wait), post: P3_POST, docs: () => P3_DOCS_SPIN,
    code0: '', answer: p3Spin('spinner-border fg-success'),
    goal: (D) => {
      const e = p3Spinner(D);
      if (!e) return D.q('[role="status"]') ? C.t2.noCls : C.t2.noSpin;
      if (e.getAttribute('role') !== 'status') return C.t2.noRole;
      if (!D.fg(e)) return D.theme(e) ? C.t2.theme : C.t2.noColor;
      return D.fg(e) === 'success' ? null : C.t2.other;
    },
    sample: p3Spin('spinner-border fg-warning', '').split('\n'),
    drill: { code0: '', answer: p3Spin('spinner-border fg-primary'),
      goal: (D) => { const e = D.q('.spinner-border'); return e && e.getAttribute('role') === 'status' && D.fg(e) === 'primary' ? null : C.t2.drillNo; } }
  }),
  // Т3 · починить: старое имя img-responsive → img-fluid; заглушка без ширины → col-6.
  (pk) => bpTask(3, {
    kind: 'fix', vw: P3_VW, pre: p3Pre(pk, P3.news), post: P3_POST, docs: () => P3_DOCS_FIX,
    code0: [p3Img('robot.jpg', 'img-responsive', 'Robot'), '  <p class="placeholder-wave">', '    <span class="placeholder"></span>', '  </p>'].join('\n'),
    answer: [p3Img('robot.jpg', 'img-fluid', 'Robot'), '  <p class="placeholder-wave">', '    <span class="placeholder col-6"></span>', '  </p>'].join('\n'),
    goal: (D) => {
      if (!(D.has('img', 'img-fluid') && D.fits('img'))) return C.t3.img;
      return p3Ph(D) > 4 ? null : C.t3.ph;
    },
    sample: [p3Img('jamoa.jpg', 'img-fluid', 'Jamoa', '', ''), '<p class="placeholder-wave">', '  <span class="placeholder col-12"></span>', '</p>'],
    drill: { code0: p3Img('murabbiy.jpg', 'img-circle', 'Murabbiy', ' width="140"'), answer: p3Img('murabbiy.jpg', 'rounded-circle', 'Murabbiy', ' width="140"'),
      goal: (D) => (D.has('img', 'rounded-circle') ? null : C.t3.drillNo) }
  }),
  // Т4 · своя страница: фото img-fluid с углами, спиннер с role="status", заглушка с шириной (всё — с сайта).
  (pk, store) => bpTask(4, {
    kind: 'own-page', big: true, vw: P3_VW, pre: ['<head>', '  ' + BP_LINK, '</head>', '<body>'], post: P3_POST, docs: () => P3_DOCS_OWN,
    code0: ['  <h1>' + pk(P3.myH1) + '</h1>', p3Img('robot.jpg', null, 'Robot'), '  ', '  <p>' + pk(P3.myText) + '</p>'].join('\n'),
    answer: ['  <h1>' + pk(P3.myH1) + '</h1>', p3Img('robot.jpg', 'img-fluid rounded', 'Robot'), p3Spin('spinner-grow fg-success'),
      '  <p>' + pk(P3.myText) + '</p>', '  <p class="placeholder-wave">', '    <span class="placeholder col-6"></span>', '  </p>'].join('\n'),
    list: [
      { t: L3("img-fluid: sig'adi", 'img-fluid: помещается', 'img-fluid: fits'), ok: (D) => D.has('img', 'img-fluid') && D.fits('img') },
      { t: L3("rounded… burchaklar", 'rounded… углы', 'rounded… corners'), ok: (D) => !!D.q('img') && Array.from(D.q('img').classList).some((c) => /^rounded/.test(c)) },
      { t: L3("spinner va role", 'spinner и role', 'spinner and role'), ok: (D) => { const e = p3Spinner(D); return !!e && e.getAttribute('role') === 'status'; } },
      { t: L3("placeholder va col-…", 'placeholder и col-…', 'placeholder and col-…'), ok: (D) => p3Ph(D) > 4 }
    ],
    goal: (D) => {
      if (!D.q('img')) return C.t4.needImg;
      if (!(D.has('img', 'img-fluid') && D.fits('img'))) return C.t4.needFluid;
      if (!Array.from(D.q('img').classList).some((c) => /^rounded/.test(c))) return C.t4.needRound;
      const e = p3Spinner(D);
      if (!e) return C.t4.needSpin;
      if (e.getAttribute('role') !== 'status') return C.t4.needRole;
      if (!D.q('.placeholder')) return C.t4.needPh;
      if (p3Ph(D) <= 4) return C.t4.phWidth;
      return null;
    },
    sample: ['<img src="jamoa.jpg" class="img-fluid rounded-pill" alt="Jamoa">', '<div class="spinner-border fg-danger" role="status">', '  <span class="visually-hidden">Loading...</span>', '</div>',
      '<p class="placeholder-wave">', '  <span class="placeholder col-12"></span>', '</p>'],
    onSolved: (st) => store.set('myDoc', ['<head>', '  ' + BP_LINK, '</head>', '<body>', st.code.replace(/\s+$/, ''), '</body>'].join('\n'))
  })
);

// ── Тексты. Прежние т3, т4, т5 становятся т2, т3, т4; связки и третьи ступени — под часть 2. ──
const P3_T3 = C.t3, P3_T4 = C.t4, P3_T5 = C.t5, P3_FIN = C.fin;
for (const key of Object.keys(C)) delete C[key];
Object.assign(C, {
  s1: {
    eyebrow: L3("Galereya", 'Галерея', 'Gallery'),
    say: L3("Yana salom! Galereyadagi rasmlar endi joyida, telefonga ham sig'yapti. Musobaqa sahifasiga qarang: natijalar hali kelmagan, shuning uchun spinner aylanib turibdi, pastda esa kulrang chiziq yuguryapti. Ikkalasi odamga «ozgina kuting» deb aytadi. Saytni yana yangilayman, «Yangilash»ni bosing.",
      'Снова привет! Фото в галерее на месте и помещаются в телефон. Посмотри на страницу соревнования: итогов ещё нет, поэтому крутится спиннер, а ниже бежит серая полоска. Оба говорят человеку: «подожди немного». Сейчас я снова обновлю сайт, нажми «Обновить».',
      'Hi again! The gallery photos are back and fit the phone. Look at the contest page: the results aren’t in yet, so a spinner is spinning and a grey bar runs below. Both tell people “wait a moment”. I’m updating the site again, tap “Refresh”.'),
    broke: L3("Voy, yana o'sha ahvol! Rasm joyida qoldi, lekin spinner ham, kulrang chiziq ham g'oyib bo'ldi. Endi sahifa jim qotib turibdi, odam esa sayt buzilibdi, deb o'ylaydi.",
      'Ой, опять то же самое! Фото на месте, а спиннер и серая полоска исчезли. Страница замерла, и человек решит, что сайт сломан.',
      'Oh no, the same thing again! The photo stayed, but the spinner and the grey bar vanished. The page just sits there, and people will think the site is broken.'),
    done: L3("Kodga qarang: spinner va chiziq teglarida Bootstrap so'zlari yo'q. Spinner ham, kulrang chiziq ham faqat Bootstrap so'zlari bilan chiqadi. To'rtta sahifada yuklanishni qaytaramiz, oxirgisi esa sizniki bo'ladi.",
      'Посмотри на код: у тегов спиннера и полоски нет слов Bootstrap. Спиннер и серая полоска появляются только со словами Bootstrap. Вернём загрузку на четырёх страницах, а последняя будет твоей.',
      'Look at the code: the spinner and bar tags have no Bootstrap words. The spinner and the grey bar only appear with Bootstrap words. Let’s bring the loading back on four pages, and the last one will be yours.'),
    ask: L3("«Yangilash» tugmasini bosing", 'Нажми «Обновить»', 'Tap “Refresh”'),
    askDone: L3("To'rtta sahifada yuklanishni qaytaramiz", 'Вернём загрузку на четырёх страницах', 'Let’s bring the loading back on four pages')
  },
  t1: {
    eyebrow: L3("Musobaqa", 'Соревнование', 'Contest'),
    say: L3("Birinchi sahifa: musobaqa. Bu yerda spinner qaytdi, aylanib turibdi. Lekin tashkilotchilar boshqacha belgi so'rashdi: halqa aylanmasin, nuqta bo'lib o'sib-kichraysin, xuddi yurak urishidek. Saytning Spinner sahifasida bunday turi ham bor. Spinner turini bildiradigan so'zni almashtiring.",
      'Первая страница: соревнование. Спиннер здесь вернулся и крутится. Но организаторы попросили другой значок: пусть не крутится кольцо, а пульсирует точка, как сердце. На странице Spinner сайта есть и такой вид. Замени слово, которое задаёт вид спиннера.',
      'The first page is the contest. The spinner is back here and spinning. But the organizers asked for a different sign: no spinning ring, but a dot that pulses like a heartbeat. The Spinner page of the site has that kind too. Change the word that sets the spinner’s kind.'),
    ask: L3("Spinner aylanmasin, o'sib-kichraysin", 'Пусть спиннер не крутится, а пульсирует', 'Make the spinner pulse instead of spinning'),
    ok: L3("Zo'r! Nuqta yurakdek urib turibdi, odam kutish kerakligini darrov tushunadi.", 'Здорово! Точка бьётся, как сердце, и сразу понятно, что надо подождать.', 'Great! The dot beats like a heart, and it’s clear right away that you need to wait.'),
    hints: [
      L3("class ichida spinner-border turibdi: border chegara degani, u aylanadigan halqa chizadi. Saytdagi Spinner bo'limida yana bitta tur bor.", 'В class стоит spinner-border: border — это граница, он рисует крутящееся кольцо. В разделе Spinner на сайте есть ещё один вид.', 'class has spinner-border: border means an edge, and it draws a spinning ring. The Spinner section of the site has one more kind.'),
      L3("Ikkinchi turning nomi grow, ya'ni o'sish degani. spinner-border o'rniga spinner-grow yozing.", 'Второй вид называется grow, то есть «расти». Вместо spinner-border напиши spinner-grow.', 'The second kind is called grow, meaning to grow. Write spinner-grow instead of spinner-border.'),
      L3("Pastdagi namunaga qarang: unda ko'k rangli o'sadigan nuqta turibdi. Rang so'ziga tegmang, faqat tur so'zini namunadagidek qiling.", 'Посмотри на образец внизу: там синяя пульсирующая точка. Слово цвета не трогай, а слово вида сделай как в образце.', 'Look at the example below: it’s a blue pulsing dot. Leave the color word alone, and make the kind word like in the example.')
    ],
    no: L3("Hechqisi yo'q! Spinner ko'rinmay qoldi: class ichida spinner bilan boshlanadigan tur so'zi bo'lishi kerak, bizga esa spinner-grow kerak.", 'Ничего страшного! Спиннер пропал: в class должно быть слово вида, которое начинается с spinner, а нам нужно spinner-grow.', 'No worries! The spinner disappeared: class needs a kind word that starts with spinner, and we need spinner-grow.'),
    border: L3("Halqa hali aylanyapti. O'sib-kichrayadigan nuqta uchun spinner-grow so'zi kerak.", 'Кольцо всё ещё крутится. Для пульсирующей точки нужно слово spinner-grow.', 'The ring is still spinning. A pulsing dot needs the word spinner-grow.'),
    drill: L3("endi bu nuqta qizil bo'lsin", 'теперь пусть эта точка станет красной', 'now make this dot red'),
    drillNo: L3("Nuqta hali qizil emas. Qizil rang danger deyiladi: fg-warning o'rniga fg-danger yozing.", 'Точка ещё не красная. Красный — это danger: вместо fg-warning напиши fg-danger.', 'The dot isn’t red yet. Red is danger: write fg-danger instead of fg-warning.')
  },
  t2: Object.assign({}, P3_T3, {
    drill: L3("endi saytdan yana spinner oling va uni ko'k qiling", 'теперь возьми с сайта ещё один спиннер и сделай его синим', 'now take another spinner from the site and make it blue'),
    drillNo: L3("Spinnerni yana nusxalab qo'ying, class ichiga esa ko'k rang so'zini qo'shing: fg-primary.", 'Скопируй и вставь спиннер ещё раз, а в class добавь слово синего цвета: fg-primary.', 'Copy and paste the spinner again, and add the blue color word to class: fg-primary.'),
    say: L3("Ikkinchi sahifa: yuklanish. Bu yerda spinner umuman yo'q, sekin internetda odam bo'm-bo'sh sahifani ko'radi. Bootstrap saytining Spinner sahifasidan uni nusxalang, qo'ying va yashil qiling.",
      'Вторая страница: загрузка. Здесь спиннера нет совсем, и на медленном интернете человек видит пустую страницу. Скопируй спиннер со страницы Spinner сайта Bootstrap, вставь и сделай зелёным.',
      'The second page is loading. There’s no spinner here at all, so on slow internet people see an empty page. Copy the spinner from the Spinner page of the Bootstrap site, paste it, and make it green.'),
    hints: [P3_T3.hints[0], P3_T3.hints[1],
      L3("Kod ostida sariq spinner chiqdi. Uning class qatoridagi rang so'zini yashilga almashtirsangiz, sizga kerakli qator tayyor bo'ladi.", 'Под кодом появился жёлтый спиннер. Замени в его class слово цвета на зелёное, и нужная строка готова.', 'A yellow spinner appeared under the code. Swap the color word in its class for green, and the line you need is ready.')]
  }),
  t3: Object.assign({}, P3_T4, {
    say: L3("Uchinchi sahifa: yangiliklar. Bu yerda ikki muammo bor. Robot rasmi ekrandan chiqib ketgan: uning class so'zi juda eski darslikdan qolgan. Pastda esa matn yuklanguncha kulrang chiziq turishi kerak edi, lekin u ko'rinmayapti. Ikkalasini tuzating.",
      'Третья страница: новости. Здесь две проблемы. Фото робота вылезает за экран: его слово в class осталось из совсем старого учебника. А ниже, пока грузится текст, должна стоять серая полоска, но её не видно. Почини обе.',
      'The third page is the news. There are two problems here. The robot photo sticks out: its class word is left over from a very old tutorial. And below, a grey bar should stand in while the text loads, but it isn’t visible. Fix both.'),
    hints: [P3_T4.hints[0], P3_T4.hints[1],
      L3("Pastdagi namunada jamoa rasmi va qator bo'ylab cho'zilgan kulrang chiziq bor. Rasmning class so'zini va placeholder yonidagi kenglik so'zini shu namunadan o'rganing.", 'В образце внизу — фото команды и серая полоска во всю строку. Слово для фото и слово ширины рядом с placeholder подсмотри в нём.', 'The example below has the team photo and a grey bar across the whole line. Look there for the photo’s class word and the width word next to placeholder.')]
  }),
  t4: Object.assign({}, P3_T5, {
    say: L3("To'rtinchi sahifa sizniki! Unda sarlavha, robot rasmi va matn bor. Rasmni telefonga sig'diring va burchaklarini yumaloq qiling. Rasm kutilayotganda spinner aylansin, pastda esa kulrang chiziq tursin. Kerakli kod saytda bor: nusxalang, qo'ying va moslang.",
      'Четвёртая страница твоя! В ней есть заголовок, фото робота и текст. Помести фото в телефон и скругли ему углы. Пока фото грузится, пусть крутится спиннер, а внизу стоит серая полоска. Нужный код есть на сайте: копируй, вставляй и настраивай.',
      'The fourth page is yours! It has a heading, a robot photo and some text. Make the photo fit the phone and round its corners. While the photo loads, let a spinner spin, and put a grey bar below. The code you need is on the site: copy, paste and adjust.'),
    hints: [P3_T5.hints[0], P3_T5.hints[1],
      L3("Kod ostida boshqa galereyaning sahifasi turibdi: unda kapsula rasm, qizil spinner va qator bo'ylab chiziq bor. O'zingizga yoqqan burchak va rangni tanlang, faqat to'rtta shart bajarilsin.", 'Под кодом — страница другой галереи: фото-капсула, красный спиннер и полоска во всю строку. Выбери углы и цвет по вкусу, главное — чтобы выполнились четыре условия.', 'Under the code is another gallery’s page: a capsule photo, a red spinner and a bar across the line. Pick the corners and color you like, as long as all four conditions are met.')]
  }),
  fin: Object.assign({}, P3_FIN, { say: P3_FIN.say.map((x) => (x.k !== 'c' ? x : { k: 'c', text: L3("Spinner aylanadi yoki o'sib-kichrayadi, rangini esa fg so'zi beradi. Kulrang chiziq bilan birga u odamga «ozgina kuting» deb aytadi.", 'Спиннер крутится или пульсирует, а цвет ему даёт слово с fg. Вместе с серой полоской он говорит человеку: «подожди немного».', 'A spinner spins or pulses, and an fg word gives it color. Together with the grey bar it tells people “wait a moment”.') })) })
});
