// Практика 1 «E'lonlar qaytadi», ЧАСТЬ 2: своё объявление и поломки (tools/bsp/build-parts.mjs, 29.11.2026).
// Тема — часть 2 урока 1: Alert с сайта, своё e'lon (цвет и текст), поломки (слово цвета не с сайта). Хук — новая завязка:
// Bootstrap подключён (часть 1), а e'lonlar Коди написал по памяти — у одного class пустой, у другого цвет своим словом
// theme-red. Задания: т1 — прежнее т2 (alert theme-success в пустой class); т2 НОВОЕ — theme-red → theme-danger по словам
// Variants с сайта (рамка в строке); т3 — прежнее т3 (пример Alert с сайта: цвет и текст с 10:00); т4 — прежнее т5 (своя
// страница). Вывод Fin — прежний, с четырьмя вкладками.

Object.assign(P1, {
  reg: L3("Ro'yxat", 'Запись', 'Sign-up'),
  seats: L3("Bo'sh joylar hali bor!", 'Свободные места ещё есть!', 'There are still free spots!')
});
const P1Q_DOCS_VAR = { page: L3("Components · Alert", 'Components · Alert', 'Components · Alert'), items: [
  { k: 'var', title: 'Variants', chips: P1_THEMES, copy: false }
] };

// Четыре страницы части 2: новости, запись, расписание, своя.
PR.tabs.splice(0, PR.tabs.length,
  { ico: 'mail', c: '#0FA38E', name: P1.news, file: 'yangiliklar.html' },
  { ico: 'pin', c: '#FA4F28', name: P1.reg, file: 'royxat.html' },
  { ico: 'book', c: '#7C5CFA', name: P1.plan, file: 'jadval.html' },
  { ico: 'heart', c: '#E44D8A', name: P1.mine, file: 'my.html' }
);
// Хук: страница новостей с двумя e'lonlar; после «Yangilash» — e'lonlar, которые Коди написал по памяти.
PR.hook = {
  doc: (pk, on) => ['<head>', '  ' + BP_LINK, '</head>', '<body>', '  <h1>' + pk(P1.news) + '</h1>',
    p1Alert(on ? 'alert theme-success' : '', pk(P1.newBot)), p1Alert(on ? 'alert theme-danger' : 'alert theme-red', pk(P1.ends)), '</body>'].join('\n')
};
PR.next = L3("Tugmalar: btn-solid, btn-outline va theme-*", 'Кнопки: btn-solid, btn-outline и theme-*', 'Buttons: btn-solid, btn-outline and theme-*');

const P1Q_T3 = PR.tasks[2];
PR.tasks.splice(0, PR.tasks.length,
  // Т1 · прежнее т2: в пустой class два слова — e'lon и его цвет (alert theme-success).
  (pk) => bpTask(1, {
    kind: 'write-class', pre: p1Pre(pk, P1.news), post: P1_POST,
    code0: p1Alert('', pk(P1.newBot)), answer: p1Alert('alert theme-success', pk(P1.newBot)),
    goal: (D) => {
      const e = D.q('[role="alert"]');
      if (!D.has(e, 'alert')) return D.theme(e) ? C.t1.noAlert : C.t1.noTheme;
      if (!D.theme(e)) return C.t1.noTheme;
      return D.theme(e) === 'success' ? null : C.t1.other;
    },
    sample: p1Alert('alert theme-primary', pk(P1.show), '').split('\n'),
    drill: { code0: p1Alert('', pk(P1.noClass)), answer: p1Alert('alert theme-danger', pk(P1.noClass)),
      goal: (D) => { const e = D.q('[role="alert"]'); return D.has(e, 'alert') && D.theme(e) === 'danger' ? null : C.t1.drillNo; } }
  }),
  // Т2 · НОВОЕ: цвет своим словом theme-red — Bootstrap его не знает; слово — из Variants на сайте (theme-danger).
  (pk) => bpTask(2, {
    kind: 'fix-word', pre: p1Pre(pk, P1.reg), post: P1_POST, docs: () => P1Q_DOCS_VAR,
    code0: p1Alert('alert theme-red', pk(P1.ends)), answer: p1Alert('alert theme-danger', pk(P1.ends)),
    goal: (D) => (!D.q('.alert') ? C.t2.noAlert : D.theme('.alert') === 'danger' ? null : C.t2.no),
    sample: ['<div class="alert theme-warning" role="alert">'],
    drill: { code0: p1Alert('alert theme-green', pk(P1.seats)), answer: p1Alert('alert theme-success', pk(P1.seats)),
      goal: (D) => (D.q('.alert') && D.theme('.alert') === 'success' ? null : C.t2.drillNo) }
  }),
  // Т3 · прежнее т3: пример Alert с сайта — скопировать, вставить, настроить (theme-primary, свой текст с 10:00).
  P1Q_T3,
  // Т4 · прежнее т5: своя страница — link в head, h1, e'lon с цветом и своим текстом, script в конце body.
  (pk, store) => bpTask(4, {
    kind: 'own-page', big: true, docs: () => P1_DOCS_OWN,
    code0: ['<head>', '  <title>' + pk(P1.mine) + '</title>', '  ', '</head>', '<body>', '  ', '</body>'].join('\n'),
    answer: PR.ownDefault(pk),
    list: [
      { t: L3("link — head ichida", 'link — в head', 'link — in head'), ok: (D) => D.bs && D.link.inHead },
      { t: L3("h1 — sarlavha", 'h1 — заголовок', 'h1 — heading'), ok: (D) => !!D.text('h1') },
      { t: L3("alert va theme-…", 'alert и theme-…', 'alert and theme-…'), ok: (D) => !!D.q('.alert') && !!D.theme('.alert') && !p1Sample(D) },
      { t: L3("script — body oxirida", 'script — в конце body', 'script — end of body'), ok: (D) => D.script.ok && D.script.atEnd }
    ],
    goal: (D) => {
      if (!D.link.tag) return FB.noLink;
      if (!D.link.inHead) return FB.linkBody;
      if (!D.text('h1')) return C.t4.needH1;
      if (!D.q('.alert')) return C.t4.needAlert;
      if (!D.theme('.alert')) return C.t4.needTheme;
      if (p1Sample(D)) return C.t4.sampleText;
      if (!D.script.tag) return FB.noScript;
      if (!D.script.atEnd) return FB.scriptPlace;
      return null;
    },
    sample: ['<head>', '  <title>…</title>', '  ' + BP_LINK, '</head>', '<body>', '  <h1>' + pk(P1.club) + '</h1>',
      p1Alert('alert theme-success', pk(P1.show)), '  ' + BP_SCRIPT, '</body>'].join('\n').split('\n'),
    onSolved: (st) => store.set('myDoc', st.code.trim())
  })
);

// ── Тексты. Звучат: say, broke, done, ok, hints, no …; печатаются: eyebrow, ask, roles, list. ──
const P1Q_PREV = Object.assign({}, C);
for (const key of Object.keys(C)) delete C[key];
Object.assign(C, {
  s1: {
    eyebrow: L3("Robot to'garagi", 'Кружок роботов', 'Robot club'),
    say: L3("Yana salom! Bootstrap joyida, uni o'tgan amaliyotda o'zingiz ulagansiz. Qarang, yangiliklar sahifasida ikkita chiroyli e'lon turibdi. To'garak saytiga yangi e'lonlar qo'shdim, ularni Bootstrap saytiga qaramasdan, eslab yozdim. Hammasi to'g'ri chiqqan bo'lsa kerak. Qani, «Yangilash»ni bosib ko'ramiz!",
      'Снова привет! Bootstrap на месте, его ты подключил в прошлой практике. Смотри, на странице новостей два красивых объявления. Я добавил на сайт новые объявления и писал их по памяти, не заглядывая на сайт. Наверное, всё получилось. Давай нажмём «Обновить».',
      'Hi again! Bootstrap is in place, you connected it in the last practice. Look, the news page has two nice notices. I added new notices to the site and wrote them from memory, without looking at the site. Everything probably came out right. Let’s tap “Refresh”.'),
    broke: L3("Voy, e'lonlar rangsiz bo'lib qoldi! Biri oddiy matnga aylandi, ikkinchisining esa faqat chegarasi qoldi. Eslab yozish yaxshi fikr emas ekan.",
      'Ой, объявления потеряли цвет! Одно стало обычным текстом, а у второго осталась только рамка. Писать по памяти — так себе идея.',
      'Oh no, the notices lost their color! One turned into plain text, and the other kept only its frame. Writing from memory wasn’t a good idea.'),
    done: L3("Kodga qarang: birinchi e'lonning class qiymati bo'm-bo'sh, ikkinchisida esa rang o'zim o'ylab topgan so'z bilan yozilgan: theme-red. Bootstrap bunday so'zni bilmaydi. E'lonlarni siz tiklaysiz, so'zlarni esa saytdan olasiz. Oxirgi sahifa butunlay sizniki bo'ladi.",
      'Посмотри на код: у первого объявления class пустой, а у второго цвет записан обычным словом, theme-red. Bootstrap такого слова не знает. Объявления восстановишь ты, а слова возьмёшь с сайта. Последняя страница будет целиком твоей.',
      'Look at the code: the first notice has an empty class, and the second has its color written as a plain word, theme-red. Bootstrap doesn’t know that word. You’ll restore the notices and take the words from the site. The last page will be all yours.'),
    ask: L3("«Yangilash» tugmasini bosing", 'Нажми «Обновить»', 'Tap “Refresh”'),
    askDone: L3("E'lonlarni tiklaymiz — so'zlar saytdan", 'Восстановим объявления — слова с сайта', 'Let’s restore the notices — words from the site')
  },
  t1: Object.assign({}, P1Q_PREV.t2, {
    say: L3("Yangiliklardan boshlaymiz. Bu e'lonning class qiymati bo'shab qolibdi, shuning uchun u oddiy matnga o'xshaydi. Yangilik quvonchli, demak, e'lon yashil bo'lsin. class ichiga ikkita so'z kerak: biri e'lonning o'zi, ikkinchisi uning rangi.",
      'Начнём с новостей. У этого объявления опустел class, поэтому оно похоже на обычный текст. Новость радостная, значит, объявление будет зелёным. В class нужны два слова: одно — само объявление, второе — его цвет.',
      'Let’s start with the news. This notice’s class is empty, so it looks like plain text. The news is happy, so let the notice be green. class needs two words: one is the notice itself, the other is its color.')
  }),
  t2: {
    eyebrow: L3("Ro'yxat", 'Запись', 'Sign-up'),
    say: L3("Yangilik yashil bo'ldi! Endi ro'yxat sahifasiga o'tamiz. Bu e'lon qizil bo'lishi kerak edi, men esa rangni o'zim bilgan so'z bilan yozibman: theme-red. Bootstrap rangni o'z so'zlari bilan ataydi, ular saytdagi Variants ro'yxatida turibdi. Qizil rang qaysi so'z ekan, toping-chi.",
      'Новость стала зелёной! Теперь страница записи. Это объявление должно было быть красным, а я написал цвет своим словом: theme-red. Bootstrap называет цвета своими словами, они есть в списке Variants на сайте. Найди, какое слово означает красный.',
      'The news turned green! Now the sign-up page. This notice was meant to be red, but I wrote the color with my own word: theme-red. Bootstrap names colors with its own words, and they’re in the Variants list on the site. Find which word means red.'),
    ask: L3("E'lon qizil bo'lsin: so'zni Variants ro'yxatidan oling", 'Сделай объявление красным: слово возьми из Variants', 'Make the notice red: take the word from Variants'),
    ok: L3("Ana, e'lon qizarib ketdi! Endi uni hech kim o'tkazib yubormaydi.", 'Вот, объявление покраснело! Теперь его никто не пропустит.', 'There, the notice turned red! Now nobody will miss it.'),
    hints: [
      L3("E'lonning chegarasi bor, rangi esa yo'q. Demak, Bootstrap rang so'zini tanimadi. Saytdagi Variants ro'yxatiga bir qarang-chi: u yerda red degan so'z bormi?", 'Рамка есть, а цвета нет. Значит, Bootstrap не узнал слово цвета. Загляни в список Variants на сайте: есть там слово red?', 'There’s a frame but no color. So Bootstrap didn’t recognize the color word. Take a look at the Variants list on the site: is there a word red?'),
      L3("Variants ro'yxatida qizil rang danger deyiladi, ya'ni xavf degani. Ramkadagi theme-red o'rniga theme-danger yozing.", 'В списке Variants красный называется danger, то есть опасность. Вместо theme-red в рамке напиши theme-danger.', 'In the Variants list, red is called danger. Write theme-danger instead of theme-red in the box.'),
      L3("Namunadagi e'lon sariq, chunki unda theme-warning turibdi. U ham Variants ro'yxatidan olingan. Siz ham qizil uchun shu ro'yxatdagi so'zni yozing.", 'Объявление в образце жёлтое, потому что в нём стоит theme-warning. Это слово тоже из списка Variants. Для красного напиши слово из того же списка.', 'The notice in the example is yellow because it has theme-warning. That word comes from the Variants list too. For red, write the word from the same list.')
    ],
    no: L3("E'lon hali qizil emas. Qizil rang so'zini Variants ro'yxatidan oling: theme-danger.", 'Объявление пока не красное. Возьми слово красного цвета из списка Variants: theme-danger.', 'The notice isn’t red yet. Take the red color word from the Variants list: theme-danger.'),
    noAlert: L3("E'lonning chegarasi yo'qolib qoldi: class ichida alert so'zi qolishi kerak.", 'У объявления пропала рамка: в class должно остаться слово alert.', 'The notice lost its frame: class must keep the word alert.'),
    drill: L3("endi bu e'lonni yashil qiling", 'теперь сделай это объявление зелёным', 'now make this notice green'),
    drillNo: L3("Bu e'lon hali yashil emas. Saytdagi Variants ro'yxatiga yana bir qarang: yashilning so'zi theme-success.", 'Это объявление пока не зелёное. Загляни ещё раз в Variants на сайте: зелёный — theme-success.', 'This notice isn’t green yet. Look at Variants on the site again: green is theme-success.')
  },
  t3: Object.assign({}, P1Q_PREV.t3, {
    say: L3("Navbat jadval sahifasiga keldi, bu yerda e'lon umuman yo'q. Uni boshidan yozmaymiz, saytdagi tayyor namunani olamiz. Nusxa olish belgisini bosing, keyin «Qo'yish» tugmasini. So'ng namunani o'zingizga moslang: rangi ko'k bo'lsin, matnda esa mashg'ulot vaqti, soat o'n tursin.",
      'Теперь страница расписания, объявления здесь нет совсем. С нуля писать не будем, возьмём готовый пример с сайта. Нажми значок копирования, потом кнопку «Вставить». А потом настрой пример под себя: цвет синий, а в тексте — время занятия, десять часов.',
      'Now the schedule page, and there’s no notice here at all. We won’t write it from scratch, we’ll take the ready example from the site. Tap the copy icon, then the Paste button. Then make the example your own: make it blue, and put the class time, ten o’clock, in the text.')
  }),
  t4: Object.assign({}, P1Q_PREV.t5, {
    say: L3("Uchta sahifa tayyor! To'rtinchisi sizniki, unda hozircha faqat sahifaning nomi bor. Bootstrapni o'zingiz ulang, sarlavha va o'z e'loningizni qo'shing, oxirida script qatorini qo'ying. Kerakli kodning hammasi saytda bor: nusxalang, qo'ying va moslang.",
      'Три страницы готовы! Четвёртая твоя, в ней пока только название. Подключи Bootstrap сам, добавь заголовок и своё объявление, а в конце поставь строку script. Весь нужный код есть на сайте: копируй, вставляй и настраивай.',
      'Three pages are done! The fourth is yours, and so far it only has a title. Connect Bootstrap yourself, add a heading and your own notice, and put the script line at the end. All the code you need is on the site: copy, paste and adjust.')
  }),
  fin: Object.assign({}, P1Q_PREV.fin, {
    say: [
      P1Q_PREV.fin.say[0],
      P1Q_PREV.fin.say[1],
      P1Q_PREV.fin.say[2],
      P1Q_PREV.fin.say[3],
      { k: 'd', text: L3("Rang chiqmasa, so'zni saytdagi Variants bilan solishtiramiz. Oddiy rang nomi ham, eski misoldagi nom ham Bootstrapda ishlamaydi.", 'Если цвет не появился, сверяем слово с Variants на сайте. Ни обычное имя цвета, ни имя из старого примера в Bootstrap не работают.', 'If the color doesn’t show, we compare the word with Variants on the site. Neither a plain color name nor a name from an old example works in Bootstrap.') },
      { k: null, text: L3("Tabriklayman! Keyingi darsda Bootstrap tugmalari bilan ishlaymiz. Ko'rishguncha!", 'Поздравляю! На следующем уроке поработаем с кнопками Bootstrap. До встречи!', 'Congratulations! Next lesson we’ll work with Bootstrap buttons. See you!') }
    ],
    roles: Object.assign({}, P1Q_PREV.fin.roles, {
      d: L3("Rang so'zi — saytdan", 'Слово цвета — с сайта', 'Color words come from the site')
    })
  })
});
