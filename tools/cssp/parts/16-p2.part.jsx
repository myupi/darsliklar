// Практика 16 «Футбольный клуб Коди», ЧАСТЬ 2: скрытие на телефоне и порядок правил (tools/cssp/build-parts.mjs, 28.11.2026).
// Тема — часть 2 урока 16 (tools/qism/conf-css/16.mjs, урок 32): display: none внутри media (спрятать лишнее только на
// телефоне), порядок правил (при равной силе побеждает нижнее — media пишут ниже обычного правила), поломки условия
// (без скобок, min-width вместо max-width), своя страница. Хук — второе «обновление» с новым поворотом: спонсор просит,
// чтобы на компьютере реклама оставалась, а на телефоне пряталась. Общая история части — тот же «qoralama daftar»
// (черновик), что в части 1: часть правил в нём путаная (media выше обычного, поломки условия), правила про рекламу нет;
// готовое правило ширины баннера в т4 — тоже из черновика (над полем, тускло).
// Задания: т1 правило media целиком — спрятать рекламу на телефоне (прежнее т3), т2 НОВОЕ — media стоит выше обычного
// правила и проигрывает: переставить (или убрать лишнее), т3 две поломки в магазине (прежнее т4: условие без скобок и
// min-width вместо max-width), т4 свой клуб (прежнее т5: в media карточки столбиком и свой цвет баннера, граница своя).
// Вывод Fin — новый текст с возвратом к хуку (спонсор). Классы: banner, qator, karta, jadval, reklama, kassa.

Object.assign(P16, {
  news: L3("Yangiliklar", 'Новости', 'News'),
  cupB: L3("Kubok finaliga chiqdik!", 'Мы вышли в финал кубка!', 'We’re in the cup final!'),
  cupP: L3("Final shanba kuni soat 18:00 da", 'Финал в субботу в 18:00', 'The final is on Saturday at 18:00')
});
// Страница новостей: баннер (на компьютере 700px) и строка под ним.
const p16News = (pk) => '<div class="banner">' + pk(P16.cupB) + '</div><p>' + pk(P16.cupP) + '</p>';

// Граница условия в пикселях: «(max-width: 600px)» и запись диапазоном «(width <= 600px)» (устойчиво к тому, как браузер
// пишет mediaText); меньше 800 — условие не подходит компьютеру.
const p16Cap = (media) => { const t = String(media || ''); let m = /max-width\s*:\s*(\d+(?:\.\d+)?)px/i.exec(t); if (m) return parseFloat(m[1]); m = /width\s*<=?\s*(\d+(?:\.\d+)?)px/i.exec(t); return m ? parseFloat(m[1]) : null; };
const p16Slim = (media) => { const c = p16Cap(media); return c !== null && c < 800; };

// Четыре страницы части 2: матчи (хук и т1), новости (новая), магазин и свой клуб (прежние).
PR.tabs.splice(0, PR.tabs.length,
  { ico: 'pin', c: '#FA4F28', name: P16.matches, file: 'oyinlar.html' },
  { ico: 'mail', c: '#0FA38E', name: P16.news, file: 'yangilik.html' },
  { ico: 'cart', c: '#7C5CFA', name: P16.shop, file: 'dokon.html' },
  { ico: 'heart', c: '#E44D8A', name: P16.mine, file: 'my.html' }
);
// Хук открыт на первой вкладке части 2 — «O'yinlar»: на телефоне реклама спрятана, строка про кассу сразу под текстом.
PR.hook = {
  page: p16Matches, vw: 360,
  css: ['  @media (max-width: 600px) {', '    .reklama { display: none; }', '  }']
};

PR.tasks.splice(0, PR.tasks.length,
  // Т1 · правило @media целиком: реклама прячется только на телефоне (display: none); класс — из HTML (прежнее т3).
  (pk) => cpTask(1, {
    kind: 'write-rule', vw: 360, code0: '', syms: P16_SYMS,
    answer: '@media (max-width: 600px) {\n  .reklama {\n    display: none;\n  }\n}',
    page: p16Matches,
    htmlAid: () => ['<div class="reklama">…</div>', '<p class="kassa">…</p>'],
    goal: (D) => {
      if (D.cs('.reklama', 'display') !== 'none') return p16Why(D) || C.t1.no;
      const hide = D.rules.filter((r) => r.sel && /reklama/.test(r.sel) && r.style.getPropertyValue('display') === 'none');
      if (hide.some((r) => !r.media)) return C.t1.everywhere;
      return hide.some((r) => p16Slim(r.media)) ? null : C.t1.wide;
    },
    sample: ['@media (max-width: 600px) {', '  .menyu {', '    display: none;', '  }', '}'],
    drill: { code0: '', syms: P16_SYMS, answer: '@media (max-width: 600px) {\n  .kassa {\n    display: none;\n  }\n}',
      goal: (D) => {
        if (D.cs('.kassa', 'display') !== 'none') return p16Why(D) || C.t1.drillNo;
        const hide = D.rules.filter((r) => r.sel && /kassa/.test(r.sel) && r.style.getPropertyValue('display') === 'none');
        return hide.length && hide.every((r) => p16Slim(r.media)) ? null : C.t1.drillNo;
      } }
  }),
  // Т2 · НОВОЕ: правило media стоит выше обычного и проигрывает (силы равны — побеждает нижнее). Переставить: media — ниже.
  // Решено, если в media есть ширина баннера 100%, оно подходит окну и баннер не вылезает; убрать лишнее правило тоже можно.
  (pk) => cpTask(2, {
    kind: 'fix', vw: 360,
    code0: '@media (max-width: 600px) {\n  .banner { width: 100%; }\n}\n.banner { width: 700px; }',
    answer: '.banner { width: 700px; }\n@media (max-width: 600px) {\n  .banner { width: 100%; }\n}',
    page: p16News,
    goal: (D) => {
      const w = (r) => (r.sel && /banner/.test(r.sel) ? r.style.getPropertyValue('width').trim() : '');
      const med = D.rules.findIndex((r) => r.media && w(r) === '100%');
      if (med < 0) return /@media/i.test(D.code) ? (p16Why(D) || C.t2.lost) : C.t2.lost;
      if (!p16Live(D, D.rules[med].media)) return p16Why(D) || C.t2.sleep;
      if (!p16Out(D, '.banner')) return D.rules.some((r) => !r.media && /px$/.test(w(r))) ? null : C.t2.keep;
      return D.rules.some((r, i) => i > med && !r.media && w(r)) ? C.t2.order : C.t2.no;
    },
    sample: ['.menyu { width: 600px; }', '@media (max-width: 500px) {', '  .menyu { width: 100%; }', '}'],
    drill: { page: p16Plan, code0: '@media (max-width: 600px) {\n  .jadval { width: 100%; }\n}\n.jadval { width: 500px; }',
      answer: '.jadval { width: 500px; }\n@media (max-width: 600px) {\n  .jadval { width: 100%; }\n}',
      goal: (D) => {
        const m = D.rules.find((r) => r.media && r.sel && /jadval/.test(r.sel) && r.style.getPropertyValue('width').trim() === '100%');
        return m && p16Live(D, m.media) && !p16Out(D, '.jadval') && D.rules.some((r) => !r.media && r.sel && /jadval/.test(r.sel) && /px$/.test(r.style.getPropertyValue('width').trim())) ? null : C.t2.drillNo;
      } }
  }),
  // Т3 · найти и починить две поломки урока: условие без скобок и min-width вместо max-width (прежнее т4).
  (pk) => cpTask(3, {
    kind: 'fix', vw: 360,
    code0: '@media max-width: 600px {\n  .qator { flex-direction: column; }\n}\n@media (min-width: 600px) {\n  .banner { display: none; }\n}',
    answer: '@media (max-width: 600px) {\n  .qator { flex-direction: column; }\n}\n@media (max-width: 600px) {\n  .banner { display: none; }\n}',
    page: p16Shop,
    goal: (D) => {
      if (!p16Stacked(D)) return /@media\s+(?!\()[^{]*-width/i.test(D.code) ? P16_WHY.parens : (p16Why(D) || C.t3.no);
      if (D.cs('.banner', 'display') !== 'none') return /min-width/i.test(D.code) ? P16_WHY.min : (p16Why(D) || C.t3.banner);
      if (D.rules.some((r) => r.sel && !r.media && /qator|karta|banner/.test(r.sel))) return C.t3.everywhere;
      return null;
    },
    sample: ['@media (max-width: 600px) {', '  .menyu { flex-direction: column; }', '}', '@media (max-width: 600px) {', '  .reklama { display: none; }', '}'],
    drill: { page: p16Team, code0: '@media (max-width: 600) {\n  .qator { flex-direction: column; }\n}', answer: '@media (max-width: 600px) {\n  .qator { flex-direction: column; }\n}',
      goal: (D) => (p16Stacked(D) ? null : (p16Why(D) || C.t3.drillNo)) }
  }),
  // Т4 · свой клуб: внутри media — карточки столбиком и свой цвет баннера; граница — своя (прежнее т5).
  (pk, store) => cpTask(4, {
    kind: 'own-page', big: true, vw: 360, code0: '@media (max-width: 600px) {\n  \n}',
    answer: '@media (max-width: 600px) {\n  .qator { flex-direction: column; }\n  .banner { background-color: purple; }\n}',
    page: p16Own, given: ['.banner { width: 100%; }'],
    list: [
      { t: L3("@media (max-width: …px)", '@media (max-width: …px)', '@media (max-width: …px)'), ok: (D) => D.rules.some((r) => r.media && /max-width/i.test(r.media) && p16Live(D, r.media)) },
      { t: L3(".qator — telefonda ustma-ust", '.qator — столбиком на телефоне', '.qator — stacked on a phone'), ok: (D) => p16Stacked(D) },
      { t: L3(".banner — telefonda o'z rangi", '.banner — свой цвет на телефоне', '.banner — its own color on a phone'),
        ok: (D) => D.rules.some((r) => r.media && p16Live(D, r.media) && /banner/.test(r.sel) && (r.style.getPropertyValue('background-color') || r.style.getPropertyValue('background-image'))) }
    ],
    goal: (D) => {
      const mq = D.rules.filter((r) => r.media);
      if (!mq.length) return /@media/i.test(D.code) ? (p16Why(D) || C.t4.empty) : C.t4.needMedia;
      if (!mq.some((r) => p16Live(D, r.media))) return p16Why(D) || C.t4.sleep;
      if (!p16Stacked(D)) {
        const col = mq.some((r) => /qator/.test(r.sel) && /column/.test(r.style.getPropertyValue('flex-direction')) && p16Live(D, r.media));
        return col ? C.t4.order : C.t4.needCards;
      }
      const bg = mq.some((r) => p16Live(D, r.media) && /banner/.test(r.sel) && (r.style.getPropertyValue('background-color') || r.style.getPropertyValue('background-image')));
      return bg ? null : C.t4.needBanner;
    },
    sample: ['@media (max-width: 700px) {', '  .menyu { flex-direction: column; }', '  .sarlavha { background-color: navy; }', '}'],
    onSolved: (st) => store.set('myCss', st.code.trim())
  })
);

// ── Тексты. Звучат: say, broke, done, ok, hints, no …; печатаются: eyebrow, ask, roles, list. ──
for (const key of Object.keys(C)) delete C[key];
Object.assign(C, {
  s1: {
    eyebrow: L3("Kodining klubi", 'Клуб Коди', 'Kodi’s club'),
    say: L3("Yangi mavsum uchun homiy topdim! U o'yinlar sahifasida o'z reklamasini ko'rsatishni so'radi, bir shart bilan: kompyuterda reklama doim turishi kerak. Telefonda esa u ekranni to'sib qo'yadi, shuning uchun uni faqat telefonda yashirganman. Mana, o'yinlar sahifasi: reklama ko'rinmayapti, kassa qatori esa darrov ko'zga tashlanyapti. Homiy kelmasdan oldin saytni oxirgi marta yangilayman: «Yangilash»ni bosing.",
      'Для нового сезона я нашёл спонсора! Он попросил показывать его рекламу на странице матчей, но с условием: на компьютере реклама должна стоять всегда. На телефоне она закрывает экран, поэтому я спрятал её только на телефоне. Вот страница матчей: рекламы не видно, а строка про кассу сразу бросается в глаза. Пока спонсор не пришёл, обновлю сайт в последний раз: нажми «Обновить».',
      'I found a sponsor for the new season! They asked to show their ad on the matches page, with one condition: on a computer the ad must always be there. On a phone it blocks the screen, so I hid it on phones only. Here’s the matches page: the ad isn’t visible, and the box office line catches the eye right away. Before the sponsor arrives I’ll update the site one last time: tap “Refresh”.'),
    broke: L3("Reklama qaytib keldi-ku! Telefon uchun yozilgan qoida yo'qolibdi: reklama ekranni to'sib turibdi, kassa qatori pastga tushib ketibdi, varaqlar so'nibdi.",
      'Реклама вернулась! Правило для телефона стёрлось: реклама закрывает экран, строка про кассу съехала вниз, а вкладки погасли.',
      'The ad is back! The phone rule got erased: the ad blocks the screen, the box office line slid down, and the tabs went dark.'),
    done: L3("Yaxshiyamki, HTML joyida, qoralama daftarimda telefon uchun yozgan qoidalarim bor. Ayrimlari chalkashib ketgan, reklamani yashirish qoidasini esa daftarga yozmagan ekanman. Oldin reklamani yashiramiz, keyin chalkash joylarni tuzatamiz, oxirgi sahifada o'z klubingiz saytini moslaysiz.",
      'Хорошо, что HTML на месте, а в моём черновике остались правила для телефона. Часть из них запутана, а правило, прячущее рекламу, в тетрадь так и не попало. Сначала спрячем рекламу, потом починим запутанные места, а на последней странице ты подстроишь сайт своего клуба.',
      'Luckily the HTML is fine, and my draft notebook still has the phone rules. Some of them got tangled, and the rule that hides the ad never made it into the notebook. First we hide the ad, then fix the tangled spots, and on the last page you fit your own club’s site.'),
    ask: L3("«Yangilash» tugmasini bosing", 'Нажми «Обновить»', 'Tap “Refresh”'),
    askDone: L3("Reklamani yashiramiz, qoidalarni tuzatamiz", 'Спрячем рекламу и починим правила', 'Let’s hide the ad and fix the rules')
  },
  t1: {
    eyebrow: L3("O'yinlar", 'Матчи', 'Matches'),
    say: L3("O'yinlar sahifasidan boshlaymiz. Telefonda reklama ekranning ko'p joyini olib qo'ygan, kassa qatori pastga surilib ketdi. Homiyning sharti ham shu: telefonda reklama ko'rinmasin, kompyuterda qolsin. Media qoidasini boshidan oxirigacha o'zingiz yozasiz. Reklamaning class nomi HTML kodida yozilgan.",
      'Начнём со страницы матчей. На телефоне реклама занимает много места, а строка про кассу уехала вниз. Условие спонсора как раз такое: на телефоне рекламы не видно, а на компьютере она остаётся. Правило media ты напишешь целиком сам. Имя класса рекламы видно в HTML-коде.',
      'Let’s start with the matches page. On a phone the ad takes up a lot of room, and the box office line got pushed down. The sponsor’s condition is exactly that: no ad on a phone, but it stays on a computer. You’ll write the whole media rule yourself. The ad’s class name is shown in the HTML code.'),
    ask: L3("Reklamani faqat telefonda yashiring", 'Спрячь рекламу только на телефоне', 'Hide the ad on phones only'),
    ok: L3("Toza ekran bo'ldi! Telefonda reklama yo'q, kassa qatori joyiga ko'tarildi. Kompyuterda reklama qoladi, homiy rozi bo'ladi.",
      'Какой чистый экран! На телефоне рекламы нет, а строка про кассу поднялась на место. На компьютере реклама остаётся, спонсор будет доволен.',
      'What a clean screen! No ad on a phone, and the box office line moved back up. The ad stays on a computer, so the sponsor will be happy.'),
    hints: [
      L3("Qoida ikki qavatli bo'ladi: tashqarida media sharti, ichida reklama uchun qoida. Reklamaning class nomini pastdagi HTML kodidan topasiz.",
        'Нужны две части: условие media и внутри него правило для рекламы. Имя класса рекламы найдёшь в HTML внизу.',
        'You need two parts: a media condition and, inside it, a rule for the ad. You’ll find the ad’s class name in the HTML below.'),
      L3("Telefon uchun qoida media ichida yoziladi, shart max-width bilan tuziladi. Narsani yashirish uchun display xususiyati bor: uning none qiymati «yo'q, yashirin» degani.",
        'Правило для телефона лежит внутри media, а условие пишут через max-width. Прятать вещи умеет свойство display: его значение none значит «нет, спрятано».',
        'A rule for a phone lives inside media, and the condition is written with max-width. The display property can hide things: its value none means “gone, hidden”.'),
      L3("Qoidani uch qadamda yig'ing: oldin media va dumaloq qavslardagi shart, so'ng reklamaning class nomi, uning ichida display bilan none. Kod tagidagi namuna shu tartibda yozilgan. Tayyor bo'lsa, «Tekshirish»ni bosing.",
        'Собери правило в три шага: сначала media и условие в круглых скобках, потом имя класса рекламы, а внутри display и none. Образец под кодом записан в таком же порядке. Готово — нажми «Проверить».',
        'Build the rule in three steps: first media and the condition in round brackets, then the ad’s class name, and inside it display and none. The example under the code is written in the same order. When it’s ready, tap Check.')
    ],
    no: L3("Reklama o'z joyida qolibdi. Uni media ichidagi display none yashirib qo'yadi.",
      'Реклама осталась на месте. Её спрячет display со значением none внутри правила media.',
      'The ad stayed where it was. display none inside a media rule will hide it.'),
    everywhere: L3("Reklama kompyuterdan ham g'oyib bo'ldi: homiy bunga rozi emas. Uni faqat telefonda yashirish uchun qoidani media ichiga oling.",
      'Реклама пропала и с компьютера, а спонсор с этим не согласен. Спрячь её только на телефоне: перенеси правило внутрь media.',
      'The ad vanished from the computer too, and the sponsor won’t agree to that. Hide it on phones only: move the rule inside media.'),
    wide: L3("Bu shart kompyuterga ham to'g'ri keladi, chunki u yerda oyna sakkiz yuz piksel. Chegarani kichikroq oling, masalan, olti yuz piksel.",
      'Это условие подходит и компьютеру: там окно восемьсот пикселей. Возьми границу поменьше, например шестьсот пикселей.',
      'That condition fits a computer too: its window is eight hundred pixels. Pick a smaller limit, for example six hundred pixels.'),
    drill: L3("endi telefonda kassa haqidagi qatorni ham yashiring", 'теперь на телефоне спрячь и строку про кассу', 'now hide the box office line on a phone too'),
    drillNo: L3("Kassa haqidagi qator yo hamon ko'rinyapti, yo kompyuterda ham yashirinib qolgan. Uni faqat media ichidagi qoida bilan yashiring.",
      'Строка про кассу либо видна, либо спряталась и на компьютере. Спрячь её только правилом внутри media.',
      'The box office line is either still visible or hidden on a computer too. Hide it only with a rule inside media.')
  },
  t2: {
    eyebrow: L3("Yangiliklar", 'Новости', 'News'),
    say: L3("Yaxshi yangilik: kubok finaliga chiqdik! Yangiliklar sahifasiga yozib qo'ydim, lekin banner telefonda yana ekrandan chiqib ketgan, garchi qoralamada uni yuz foiz qiladigan media qoidasi bo'lsa ham. Ikkalasi ham kerak: kompyuterda banner keng tursin, telefonda ekranga sig'sin. Hozir ishlayotgani bittagina. Qaysi biri yutayotganini toping va tuzating.",
      'Хорошая новость: мы вышли в финал кубка! Я написал об этом на странице новостей, но баннер на телефоне снова вылез за экран, хотя в черновике есть правило media, которое делает его на сто процентов. Нужны оба: на компьютере баннер широкий, а на телефоне помещается в экран. Сейчас работает только одно. Найди, какое из них побеждает, и поправь.',
      'Good news: we’re in the cup final! I wrote about it on the news page, but the banner sticks out of the screen on a phone again, even though the draft has a media rule that makes it a hundred percent. You need both: wide on a computer, fitting the screen on a phone. Right now only one of them works. Find out which one wins and fix it.'),
    ask: L3("Banner telefonda ekranga sig'sin", 'Пусть баннер поместится на телефоне', 'Make the banner fit on a phone'),
    ok: L3("Topdingiz! Kuchi teng bo'lganda pastdagi qoida yutadi, shuning uchun telefon qoidasi endi pastda va banner ekranga sig'di.",
      'Вот оно! При равной силе побеждает нижнее правило, поэтому правило для телефона теперь стоит ниже, и баннер поместился.',
      'Found it! With equal strength the lower rule wins, so the phone rule now sits lower, and the banner fits.'),
    hints: [
      L3("Ikkala qoida ham bannerning enini belgilaydi. Brauzer ulardan faqat bittasini oladi: qaysi birini?",
        'Оба правила задают ширину баннера. Браузер берёт из них только одно: какое?',
        'Both rules set the banner’s width. The browser takes only one of them: which one?'),
      L3("Kuchi teng bo'lsa, pastda turgani yutadi. Hozir pastda yetti yuz piksel bor, telefon uchun yozilgan yuz foiz esa yuqorida qolib ketgan.",
        'При равной силе побеждает то, что ниже. Сейчас внизу стоят семьсот пикселей, а сто процентов для телефона остались выше.',
        'With equal strength the lower one wins. Right now seven hundred pixels sit at the bottom, and the hundred percent for the phone is left above.'),
      L3("Telefon qoidasini oddiy qoidadan keyinga ko'chiring: oldin yetti yuz piksel, uning pastida media. Kerak bo'lsa, o'chirib, qayta yozing. Kod tagidagi namunada ikkita qoida shu tartibda yozilgan. Keyin «Tekshirish»ni bosing.",
        'Перенеси правило для телефона после обычного: сначала семьсот пикселей, под ним media. Если нужно, сотри и напиши заново. В образце под кодом два правила стоят именно так. Потом нажми «Проверить».',
        'Move the phone rule after the ordinary one: first the seven hundred pixels, with media below it. If you need to, erase and write it again. In the example under the code two rules stand just like that. Then tap Check.')
    ],
    no: L3("Banner baribir ekranga sig'madi: telefon qoidasi uni yuz foiz qilishi kerak.",
      'Баннер всё равно не помещается: правило для телефона должно делать его на сто процентов.',
      'The banner doesn’t fit anyway: the phone rule should make it a hundred percent.'),
    order: L3("Media qoidasi joyida, lekin banner baribir ekrandan chiqib ketgan. Ikkita qoidaning tartibiga bir qarang-chi.",
      'Правило media на месте, а баннер всё равно вылезает за экран. Посмотри на порядок двух правил.',
      'The media rule is in place, but the banner still sticks out of the screen. Take a look at the order of the two rules.'),
    lost: L3("Telefon uchun qoida yo'qolibdi: bannerni yuz foiz qiladigan media qoidasi kodda qolishi kerak.",
      'Правило для телефона пропало: правило media, которое делает баннер на сто процентов, должно остаться в коде.',
      'The phone rule is gone: the media rule that makes the banner a hundred percent has to stay in the code.'),
    keep: L3("Banner sig'di, lekin kompyuter uchun yozilgan oddiy qoida o'zgarib ketibdi yoki yo'qolibdi. Uni piksel bilan qaytaring, telefon qoidasi uning pastida tursin.",
      'Баннер поместился, но обычное правило для компьютера изменилось или пропало. Верни его в пикселях, а правило для телефона пусть стоит под ним.',
      'The banner fits, but the ordinary rule for the computer has changed or is gone. Bring it back in pixels, with the phone rule below it.'),
    sleep: L3("Media qoidasi bor, lekin telefonda uxlab yotibdi. Shartini tekshiring.",
      'Правило media есть, но на телефоне спит. Проверь его условие.',
      'The media rule is there, but it sleeps on a phone. Check its condition.'),
    drill: L3("jadval ham ekrandan chiqib ketgan: tartibni bu yerda tuzating", 'расписание тоже вылезает так же: поправь порядок и здесь', 'the schedule sticks out the same way: fix the order here too'),
    drillNo: L3("Ikkala qoida qolsin: oddiy qoida birinchi tursin, telefon qoidasi uning pastida bo'lsin.",
      'Пусть остаются оба правила: обычное стоит первым, а правило для телефона под ним.',
      'Keep both rules: the ordinary one goes first and the phone rule below it.')
  },
  t3: {
    eyebrow: L3("Do'kon", 'Магазин', 'Shop'),
    say: L3("Qoralamadagi eng chalkash joy do'kon sahifasida: uning kodini shoshib ko'chirgandim. Chegirmalar yakshanbagacha davom etadi, telefonda banner ekrandan chiqib ketgan, kartalar bir qatorga siqilgan. Kodda ikki joy chalkashib ketibdi: ikkalasini toping va tuzating.",
      'Самое запутанное место в черновике — страница магазина: её код я переписывал второпях. Скидки идут до воскресенья, а на телефоне баннер вылез за экран, и карточки сжаты в один ряд. В коде запутались два места: найди и почини оба.',
      'The most tangled spot in the draft is the shop page: I copied its code in a hurry. The sale lasts until Sunday, but on a phone the banner sticks out of the screen and the cards are squeezed into one row. Two spots in the code got tangled: find and fix both.'),
    ask: L3("Ikkita buzilgan joyni toping va tuzating", 'Найди и почини две поломки', 'Find and fix the two broken spots'),
    ok: L3("Tuzaldi! Do'kon telefonda ham tartibga keldi: kartalar ustma-ust, banner yashirindi.",
      'Починилось! Магазин и на телефоне в порядке: карточки друг под другом, а баннер спрятан.',
      'Fixed! The shop is in order on a phone too: the cards are stacked and the banner is hidden.'),
    hints: [
      L3("Ikkala shartni darsdagi media qoidasi bilan solishtirib ko'ring-chi: qavslari bormi, ichida max-width yozilganmi yoki min-width?",
        'Сравни оба условия с правилом из урока: есть ли скобки, что написано — max-width или min-width?',
        'Compare both conditions with the rule from the lesson: are there brackets, does it say max-width or min-width?'),
      L3("Brauzer shartni juda qattiq o'qiydi: dumaloq qavs tushib qolsa, butun qoidani o'tkazib yuboradi. Telefonga mos so'z max-width, min-width esa teskarisini qiladi: u keng oynalarda ishlaydi.",
        'Браузер читает условие строго: нет круглых скобок, и он выбрасывает всё правило. Телефону подходит слово max-width, а min-width делает наоборот: оно работает в широких окнах.',
        'The browser reads the condition strictly: without round brackets it throws the whole rule away. The word that fits a phone is max-width, while min-width does the opposite: it works in wide windows.'),
      L3("Birinchi qoidaning shartini dumaloq qavs ichiga oling. Ikkinchi qoidada min-width so'zini max-width so'ziga almashtiring. Kod tagida shunday yozilgan ikkita sog'lom media qoidasi bor. Keyin «Tekshirish»ni bosing.",
        'Возьми условие первого правила в круглые скобки. Во втором правиле замени слово min-width на max-width. Под кодом стоят два целых правила media, записанные так. Потом нажми «Проверить».',
        'Put the first rule’s condition in round brackets. In the second rule change the word min-width to max-width. Under the code there are two healthy media rules written like that. Then tap Check.')
    ],
    no: L3("Kartalar hali ham bir qatorga siqilgan. Birinchi media qoidasini bir tekshirib ko'ring.",
      'Карточки всё ещё сжаты в один ряд. Проверь первое правило media.',
      'The cards are still squeezed into one row. Check the first media rule.'),
    banner: L3("Banner telefonda hamon ko'rinyapti. Endi ikkinchi media qoidasiga qarang-chi.",
      'Баннер всё ещё виден на телефоне. Теперь посмотри на второе правило media.',
      'The banner is still visible on a phone. Now look at the second media rule.'),
    everywhere: L3("Bu qoida media qoidasidan tashqariga chiqib qolibdi, endi u kompyuterda ham ishlaydi. Uni media qoidasining ichiga qaytaring.",
      'Это правило оказалось вне media и сработает и на компьютере. Верни его внутрь правила media.',
      'This rule ended up outside media and will work on a computer too. Put it back inside the media rule.'),
    drill: L3("yana bitta shartni tuzating", 'почини ещё одно условие', 'fix one more condition'),
    drillNo: L3("Brauzer sonni o'lchov birligisiz tushunmaydi. Shartdagi olti yuzning yoniga px qo'shing.",
      'Браузер не понимает число без единицы измерения. Дополни шестьсот в условии единицей px.',
      'The browser doesn’t understand a number without a unit. Add the unit px to the six hundred in the condition.')
  },
  t4: {
    eyebrow: L3("Mening klubim", 'Мой клуб', 'My club'),
    say: L3("Homiy ham, muxlislar ham mamnun, endi sizning klubingiz navbati keldi! Klubingiz saytini telefonga o'zingiz moslang: media qoidasi ichida kartalarni ustma-ust qo'ying, bannerga esa telefonda o'zingizga yoqqan rang bering. Chegarani o'zingiz tanlashingiz mumkin. Bannerning eni haqidagi qoida qoralamadan olingan, u tepada xira turibdi. Oyna tagida uchta shart bor: biri tayyor bo'lsa, yonida belgi paydo bo'ladi.",
      'Спонсор и болельщики довольны, теперь очередь твоего клуба! Подстрой его сайт под телефон: внутри правила media поставь карточки друг под другом и дай баннеру свой цвет для телефона. Границу тоже можешь выбрать сам. Правило про ширину баннера взято из черновика, оно тускло стоит сверху. Под окном три условия: когда одно готово, рядом появляется отметка.',
      'The sponsor and the fans are happy, now it’s your club’s turn! Fit its site to a phone yourself: inside the media rule, stack the cards and give the banner your own phone color. You can choose the limit yourself too. The rule for the banner’s width is taken from the draft, it stands dim at the top. Under the window there are three conditions: when one is ready, a check mark appears next to it.'),
    ask: L3("Saytingizni telefonga moslang", 'Подстрой свой сайт под телефон', 'Fit your site to a phone'),
    ok: L3("Ura! Klubingizning sayti telefonda ham chiroyli chiqdi: bu sizning moslashuvchan saytingiz!",
      'Ура! Сайт твоего клуба красив и на телефоне: это твой адаптивный сайт!',
      'Hooray! Your club’s site looks great on a phone too: this is your responsive site!'),
    hints: [
      L3("Ikkala qoida media qoidasining jingalak qavslari ichiga yoziladi: biri kartalar qatori uchun, ikkinchisi banner uchun.",
        'Оба правила стоят внутри скобок media: одно для ряда карточек, одно для баннера.',
        'Both rules go inside the media braces: one for the row of cards, one for the banner.'),
      L3("Kartalar qatori uchun yo'nalishni, banner uchun fon rangini o'zgartiring: bu ikki xususiyat sizga tanish.",
        'Для ряда карточек меняй направление, а для баннера цвет фона: оба свойства тебе знакомы.',
        'For the row of cards change the direction, and for the banner the background color: you know both properties.'),
      L3("Birinchi qadam: kartalar qatoriga flex-direction bilan column yozing, oyna tagida ikkita shartning yonida belgi paydo bo'ladi. Ikkinchi qadam: bannerga background-color va o'zingiz yoqtirgan rangni bering, uchinchi belgi ham chiqadi. Chegarani o'zingiz tanlang, so'ng «Tekshirish»ni bosing.",
        'Первый шаг: ряду карточек напиши flex-direction и column, и рядом с двумя условиями под окном появятся отметки. Второй шаг: баннеру дай background-color и любой цвет, какой нравится, и появится третья отметка. Границу выбери сам, потом нажми «Проверить».',
        'First step: give the row of cards flex-direction and column, and check marks appear next to two conditions under the window. Second step: give the banner background-color and any color you like, and the third mark appears. Pick the limit yourself, then tap Check.')
    ],
    empty: L3("Media qoidasining ichi hali bo'm-bo'sh. Telefon uchun kerakli qoidalarni o'sha yerga yozing.",
      'Внутри правила media пока пусто. Напиши там правила для телефона.',
      'The media rule is still empty inside. Write the phone rules there.'),
    needMedia: L3("Media qoidasi yo'q ekan. Telefon uchun qoidalar aynan media ichida turishi kerak.",
      'Нет правила media. Правила для телефона пиши внутри media.',
      'There’s no media rule. Write the phone rules inside media.'),
    sleep: L3("Bu shart telefonga to'g'ri kelmayapti, chunki telefonning eni uch yuz oltmish piksel. Chegarani kattaroq oling, masalan, olti yuz piksel.",
      'Условие не подходит телефону: окно триста шестьдесят пикселей. Возьми границу побольше, например шестьсот пикселей.',
      'The condition doesn’t fit a phone: the window is three hundred sixty pixels. Pick a bigger limit, for example six hundred pixels.'),
    needCards: L3("Telefonda kartalar yana yonma-yon tizilgan. Kartalar qatoriga flex-direction bilan column yozing.",
      'На телефоне карточки всё ещё в ряд. Напиши ряду карточек flex-direction и column.',
      'On a phone the cards are still in a row. Give the row of cards flex-direction column.'),
    order: L3("Media qoidasi bor, lekin pastdagi oddiy qoida uni yengib qo'yibdi. Yangiliklar sahifasidagi tartib esingizdami? Kuchi teng bo'lsa, pastdagisi yutadi, shuning uchun media qoidasini eng pastga ko'chiring.",
      'Правило media есть, но обычное правило ниже его перебило. Вспомни порядок на странице новостей: при равной силе побеждает нижнее. Перенеси media в самый низ.',
      'The media rule is there, but an ordinary rule below it wins. Remember the order from the news page: with equal strength the lower one wins. Move media to the very bottom.'),
    needBanner: L3("Telefonda bannerning o'z rangi hali yo'q. Media ichida bannerga background-color yozing.",
      'На телефоне у баннера пока нет своего цвета. Напиши баннеру background-color внутри media.',
      'The banner doesn’t have its own phone color yet. Give it background-color inside media.')
  },
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Mana, klub sayti telefonga to'liq moslashdi! Homiyning reklamasi kompyuterda qoladi, telefonda esa yo'lga to'sqinlik qilmaydi. Buni sizning qoidalaringiz qildi.", 'Сайт клуба полностью подстроен под телефон! Реклама спонсора стоит на компьютере, а на телефоне никому не мешает. Это сделали твои правила.', 'The club’s site is fully fitted to a phone! The sponsor’s ad stays on a computer and doesn’t get in the way on a phone. Your rules did it.') },
      { k: 'a', text: L3("Reklamani yashirish uchun media ichiga display bilan none yozdingiz. Kassa qatori yuqoriga ko'tarildi: none narsaning joyini ham bo'shatadi.", 'Чтобы спрятать рекламу, внутри media пишутся display и none. Строка про кассу поднялась: none освобождает и место.', 'To hide the ad you wrote display and none inside media. The box office line moved up: none frees the room too.') },
      { k: 'b', text: L3("Yangiliklar sahifasida tartib hal qildi: kuchi teng bo'lsa, pastdagi qoida yutadi. Shuning uchun telefon qoidasini oddiy qoidadan keyinga ko'chirdingiz.", 'На странице новостей всё решил порядок: при равной силе побеждает нижнее правило. Поэтому правило для телефона стоит после обычного.', 'On the news page the order decided everything: with equal strength the lower rule wins. That’s why you put the phone rule after the ordinary one.') },
      { k: 'c', text: L3("Do'kon kodida ikki chalkash joyni topdingiz: dumaloq qavssiz shartni va max-width o'rniga turgan min-width so'zini.", 'В коде магазина нашлись две путаницы: условие без круглых скобок и слово min-width вместо max-width.', 'In the shop code you found two tangles: a condition without round brackets and the word min-width instead of max-width.') },
      { k: 'd', text: L3("Oxirida o'z klubingiz sayti telefonga moslandi: kartalar ustma-ust, banner telefonda o'zingiz tanlagan rangda.", 'В конце сайт твоего клуба подстроился под телефон: карточки друг под другом, а баннер на телефоне того цвета, который тебе понравился.', 'In the end your own club’s site fit a phone: the cards are stacked, and the banner is the color you picked on a phone.') },
      { k: null, text: L3("Telefon uchun kerakli hamma qoidani o'zingiz yozdingiz. Endi CSS bo'yicha asosiy mavzularning hammasi orqada qoldi, oldinda yakuniy loyiha turibdi: u yerda o'rganganlaringizni bitta sahifada yig'asiz.", 'Все нужные для телефона правила написаны твоими руками. Все главные темы CSS позади, впереди финальный проект: там ты соберёшь всё выученное на одной странице.', 'You wrote every rule a phone needs yourself. All the main CSS topics are behind you, and the final project is ahead: there you’ll put everything you’ve learned on one page.') }
    ],
    roles: {
      a: L3("display: none — telefonda yashirish", 'display: none — спрятать на телефоне', 'display: none — hide on a phone'),
      b: L3("tartib: media pastda", 'порядок: media ниже', 'order: media goes lower'),
      c: L3("tuzatish: qavs va max-width", 'починка: скобки и max-width', 'fixing: brackets and max-width'),
      d: L3("o'z klubim", 'свой клуб', 'my own club')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
});
