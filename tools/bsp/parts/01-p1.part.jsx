// Практика 1 «E'lonlar qaytadi», ЧАСТЬ 1: подключаем Bootstrap (tools/bsp/build-parts.mjs, 29.11.2026).
// Тема — часть 1 урока 1: строки link и script с сайта (Install, CDN), link — в head, script — в конце body; слово цвета
// и «имена версии 5 не работают» ученик видел в показе (sc). Хук — прежний (пропала строка link), тексты — на четыре страницы,
// и строку link теперь возвращает сам ученик. Задания: т1 НОВОЕ — строка link с сайта в head; т2 — прежнее т1 (слово цвета
// theme-warning, рамка в строке); т3 НОВОЕ — строка script с сайта в конец body (крестик e'lon закрывает его только со
// скриптом: правка bpUiClick в конфиге части); т4 — прежнее т4 (буква в адресе link и alert-danger). Вывод E1 — страница
// соревнования ученика (т4) и умения; дальше — практика 2.

Object.assign(P1, {
  notes: L3("E'lonlar", 'Объявления', 'Notices'),
  showH: L3("Ko'rgazma", 'Выставка', 'Robot show')
});
// Кнопка закрытия e'lon — как в уроке 1 (Alert: Dismissing).
const P1P_CLOSE = '<button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>';
const p1pAlertX = (cls, text) => '  <div class="' + cls + '" role="alert">\n    <p>' + text + '</p>\n    ' + P1P_CLOSE + '\n  </div>';
// Документ с title в head: extra — строки head после title (пустая строка — место для вставки).
const p1pDoc = (pk, extra, h1, body) => ['<head>', '  <title>' + pk(P1.club) + '</title>'].concat(extra, ['</head>', '<body>', '  <h1>' + pk(h1) + '</h1>'], body, ['</body>']).join('\n');
const P1P_DOCS_CSS = { page: L3("Install · CDN", 'Install · CDN', 'Install · CDN'), items: [
  { k: 'css', title: 'CDN · CSS', code: BP_LINK }
] };
// JS — первым: на телефоне карточка сайта невысокая, нужный блок должен быть виден сразу.
const P1P_DOCS_JS = { page: L3("Install · CDN", 'Install · CDN', 'Install · CDN'), items: [
  { k: 'js', title: 'CDN · JS', code: BP_SCRIPT },
  { k: 'css', title: 'CDN · CSS', code: BP_LINK }
] };

// Четыре страницы части 1: главная, объявления, выставка, соревнование.
PR.tabs.splice(0, PR.tabs.length,
  { ico: 'star', c: '#FA4F28', name: P1.home, file: 'index.html' },
  { ico: 'mail', c: '#0FA38E', name: P1.notes, file: 'elonlar.html' },
  { ico: 'palette', c: '#7C5CFA', name: P1.showH, file: 'korgazma.html' },
  { ico: 'rocket', c: '#F59E0B', name: P1.cup, file: 'musobaqa.html' }
);

PR.tasks.splice(0, PR.tasks.length,
  // Т1 · НОВОЕ: строка link с сайта (Install → CDN · CSS) — в пустую строку head. Рамки нет: вставляется целая строка.
  (pk) => bpTask(1, {
    kind: 'copy-link', slot: false, docs: () => P1P_DOCS_CSS,
    code0: p1pDoc(pk, ['  '], P1.club, [p1Alert('alert theme-info', pk(P1.open))]),
    answer: p1pDoc(pk, ['  ' + BP_LINK], P1.club, [p1Alert('alert theme-info', pk(P1.open))]),
    goal: (D) => (!D.link.tag ? C.t1.noLink : !D.link.inHead ? FB.linkBody : null),
    sample: ['<head>', '  <title>…</title>', '  ' + BP_LINK, '</head>'],
    drill: { slot: false, code0: p1pDoc(pk, ['  '], P1.news, [p1Alert('alert theme-success', pk(P1.newBot))]),
      answer: p1pDoc(pk, ['  ' + BP_LINK], P1.news, [p1Alert('alert theme-success', pk(P1.newBot))]),
      goal: (D) => (D.link.tag && D.link.inHead ? null : C.t1.drillNo) }
  }),
  // Т2 · прежнее т1: слово цвета в готовом class — e'lon sariq (theme-info → theme-warning), как в показе урока.
  (pk) => bpTask(2, {
    kind: 'change-word', pre: p1Pre(pk, P1.notes), post: P1_POST,
    code0: p1Alert('alert theme-info', pk(P1.noClass)), answer: p1Alert('alert theme-warning', pk(P1.noClass)),
    goal: (D) => (!D.q('.alert') ? C.t2.noAlert : D.theme('.alert') === 'warning' ? null : C.t2.no),
    sample: p1Alert('alert theme-danger', pk(P1.show), '').split('\n'),
    drill: { code0: p1Alert('alert theme-warning', pk(P1.late)), answer: p1Alert('alert theme-danger', pk(P1.late)),
      goal: (D) => (D.theme('.alert') === 'danger' ? null : C.t2.drillNo) }
  }),
  // Т3 · НОВОЕ: строка script с сайта (CDN · JS) — в конец body; крестик e'lon оживает только с ней.
  (pk) => bpTask(3, {
    kind: 'copy-script', docs: () => P1P_DOCS_JS, pre: p1Pre(pk, P1.showH), post: P1_POST,
    code0: p1pAlertX('alert theme-primary', pk(P1.show)) + '\n  ',
    answer: p1pAlertX('alert theme-primary', pk(P1.show)) + '\n  ' + BP_SCRIPT,
    goal: (D) => (!D.script.tag ? C.t3.noScript : !D.script.atEnd ? FB.scriptPlace : null),
    sample: ['  </div>', '  ' + BP_SCRIPT, '</body>'],
    drill: { code0: p1pAlertX('alert theme-success', pk(P1.prize)) + '\n  ',
      answer: p1pAlertX('alert theme-success', pk(P1.prize)) + '\n  ' + BP_SCRIPT,
      goal: (D) => (D.script.tag && D.script.atEnd ? null : C.t3.drillNo) }
  }),
  // Т4 · прежнее т4: буква в адресе link (заново с сайта) и имя версии 5 alert-danger → theme-danger; документ — в вывод.
  (pk, store) => bpTask(4, {
    kind: 'fix', docs: () => P1_DOCS_FIX,
    code0: p1Doc(pk, P1_LINK_BAD, P1.cup, [p1Alert('alert alert-danger', pk(P1.ends))]),
    answer: p1Doc(pk, BP_LINK, P1.cup, [p1Alert('alert theme-danger', pk(P1.ends))]),
    goal: (D) => {
      if (!D.link.tag) return FB.noLink;
      if (!D.bs) return C.t4.noBs;
      return D.q('.alert') && D.theme('.alert') === 'danger' ? null : C.t4.no;
    },
    sample: ['<head>', '  ' + BP_LINK, '</head>', '<div class="alert theme-warning" role="alert">'],
    drill: { code0: p1Doc(pk, BP_LINK, P1.cup, [p1Alert('alert alert-success', pk(P1.prize))]),
      answer: p1Doc(pk, BP_LINK, P1.cup, [p1Alert('alert theme-success', pk(P1.prize))]),
      goal: (D) => (D.bs && D.theme('.alert') === 'success' ? null : C.t4.drillNo) },
    onSolved: (st) => store.set('myDoc', String(st.code).trim())
  })
);

Object.assign(UI, {
  finishP1: L3("Amaliyotni tugatish", 'Завершить практику', 'Finish the practice'),
  nextPart: L3("Keyingi dars: o'z e'loningiz va buzilgan joylar", 'Следующий урок: своё объявление и поломки', 'Next lesson: your own notice and what breaks')
});

// ── Тексты. Звучат: say, broke, done, ok, hints, no …; печатаются: eyebrow, ask, roles. ──
const P1P_T1 = C.t1;
const P1P_T4 = C.t4;
Object.assign(C, {
  s1: Object.assign({}, C.s1, {
    say: L3("Salom! Mana, robot to'garagining sayti. Qarang-chi: rangli e'lonlar, yumaloq burchaklar, ichida bo'sh joy. Bularning hammasini Bootstrap chizib turibdi. Tepadagi to'rtta varaq esa saytning to'rtta sahifasi. Hozir saytni yangilayman, «Yangilash» tugmasini bosing-chi!",
      'Привет! Это сайт кружка роботов. Смотри: цветные объявления, скруглённые углы, отступы внутри. Всё это рисует Bootstrap. Четыре вкладки сверху — четыре страницы сайта. Сейчас я обновлю сайт, нажми «Обновить».',
      'Hi! This is the robot club website. Look: colorful notices, rounded corners, space inside. Bootstrap draws all of that. The four tabs at the top are the site’s four pages. I’m about to update it, tap “Refresh”.'),
    done: L3("Kodga qarang: head ichida link qatori yo'q ekan. Bootstrapsiz class so'zlari hech narsa qilmaydi. Endi link qatorini siz qaytarasiz: uni saytdan nusxalab, joyiga qo'yasiz. To'rtta sahifani bittalab tiklaymiz.",
      'Посмотри на код: в head нет строки link. Без Bootstrap слова в class ничего не делают. В этот раз строку link вернёшь ты: скопируешь её с сайта и поставишь на место. Восстановим четыре страницы по одной.',
      'Look at the code: there’s no link line in head. Without Bootstrap the class words do nothing. This time you’ll bring the link line back: copy it from the site and put it in place. Let’s restore four pages one by one.'),
    askDone: L3("To'rtta sahifani tiklaymiz — Bootstrapni siz ulaysiz", 'Восстановим четыре страницы — Bootstrap подключаешь ты', 'Let’s restore four pages — you connect Bootstrap')
  }),
  t1: {
    eyebrow: L3("Bosh sahifa", 'Главная', 'Home'),
    say: L3("Bosh sahifadan boshlaymiz. Kodda link qatori yo'q, shuning uchun sahifa oddiy matnga o'xshab qolgan. Bu qatorni qo'lda yozmaymiz: Bootstrap saytining Install sahifasi shu yerda ochiq turibdi. CSS blokidagi nusxa olish belgisini bosing, keyin «Qo'yish» tugmasini. Qator o'zi head ichidagi bo'sh joyga tushadi.",
      'Начнём с главной. В коде нет строки link, поэтому страница похожа на обычный текст. Набирать её руками не будем: здесь открыта страница Install с сайта Bootstrap. Нажми значок копирования в блоке CSS, потом кнопку «Вставить». Строка сама встанет на пустое место в head.',
      'Let’s start with the home page. There’s no link line in the code, so the page looks like plain text. We won’t type it by hand: the Install page of the Bootstrap site is open right here. Tap the copy icon in the CSS block, then the Paste button. The line will land in the empty spot in head by itself.'),
    ask: L3("Bootstrapni ulang: link qatorini saytdan oling", 'Подключи Bootstrap: возьми строку link с сайта', 'Connect Bootstrap: take the link line from the site'),
    ok: L3("Mana! Bitta qator qo'ydingiz, sahifa esa darrov jonlandi: e'lon yana havorang ramkada turibdi.", 'Вот! Одна строка — и страница сразу ожила: объявление снова в голубой рамке.', 'There! One line, and the page came alive at once: the notice is back in its light blue frame.'),
    hints: [
      L3("Sahifa nega oddiy bo'lib qoldi, esingizdami? Bootstrapni head ichidagi bitta link qatori ulaydi. Bu qator saytning Install sahifasida tayyor turibdi.", 'Помнишь, почему страница стала обычной? Bootstrap подключает одна строка link в head. Она уже готова на странице Install.', 'Remember why the page went plain? One link line in head connects Bootstrap. It’s ready on the Install page.'),
      L3("CSS blokidagi nusxa olish belgisini bosing, «Nusxalandi» degan yozuv chiqadi. Keyin «Qo'yish» tugmasini bosing: qator head ichidagi bo'sh qatorga tushadi. So'ng «Tekshirish»ni bosing.", 'Нажми значок копирования в блоке CSS, появится «Скопировано». Потом нажми «Вставить»: строка встанет в пустую строку в head. Затем нажми «Проверить».', 'Tap the copy icon in the CSS block, and “Copied!” appears. Then tap Paste: the line goes into the empty line in head. Then tap Check.'),
      L3("Kod ostidagi namunaga qarang: link qatori title tegidan keyin, yopuvchi head tegidan oldin turibdi. Sizning qatoringiz ham aynan shu joyda tursin.", 'Посмотри на образец под кодом: строка link стоит после title, перед закрывающим тегом head. Пусть и твоя стоит именно там.', 'Look at the example under the code: the link line sits after title, before the closing head tag. Put yours exactly there too.')
    ],
    noLink: L3("Kodda hali link qatori yo'q, sahifa ham oddiyligicha turibdi. Saytdagi CSS blokidan nusxa oling-da, «Qo'yish»ni bosing.", 'В коде пока нет строки link, и страница всё ещё обычная. Скопируй блок CSS с сайта и нажми «Вставить».', 'There’s no link line in the code yet, and the page is still plain. Copy the CSS block from the site and tap Paste.'),
    drill: L3("endi yangiliklar sahifasini ham ulang", 'теперь подключи и страницу новостей', 'now connect the news page too'),
    drillNo: L3("Bu sahifaga ham link qatori kerak, joyi esa head ichida. Saytdan oling-da, «Qo'yish»ni bosing.", 'Этой странице тоже нужна строка link, и стоять она должна в head. Скопируй её с сайта и нажми «Вставить».', 'This page needs a link line too, and it belongs in head. Copy it from the site and tap Paste.')
  },
  t2: Object.assign({}, P1P_T1, {
    eyebrow: L3("E'lonlar", 'Объявления', 'Notices'),
    say: L3("Bosh sahifa jonlandi! Endi e'lonlar sahifasiga o'tamiz, bu yerda link qatori joyida turibdi. Lekin e'lon havorang bo'lib qolibdi, men esa uni sariq qilmoqchi edim: dars bo'lmasligini hamma ko'rishi kerak. Darsdagi Variants ro'yxati esingizdami? Rang so'zini almashtiring.",
      'Главная ожила! Переходим к странице объявлений, здесь строка link на месте. Но объявление голубое, а я хотел жёлтое: все должны заметить, что занятия не будет. Помнишь список Variants из урока? Замени слово цвета.',
      'The home page is alive! On to the notices page, where the link line is in place. But the notice is light blue, and I wanted it yellow: everyone should notice there’s no class. Remember the Variants list from the lesson? Change the color word.')
  }),
  t3: {
    eyebrow: L3("Ko'rgazma", 'Выставка', 'Robot show'),
    say: L3("E'lonlar sahifasi ham tayyor! Navbat ko'rgazma sahifasiga keldi. Bu e'lonning burchagida yopish tugmasi bor: bosib ko'ring-chi, e'lon yopilmayapti. Chunki bu tugmani Bootstrapning ikkinchi qatori ishlatadi, u script qatori deyiladi. Uni ham Install sahifasidan oling, uning joyi esa body oxirida bo'ladi.",
      'Объявление стало жёлтым! Теперь страница выставки. В углу объявления есть кнопка закрытия: нажми — объявление не закрывается. Потому что эту кнопку оживляет вторая строка Bootstrap, то есть строка script. Её тоже возьми со страницы Install, а место её — в конце body.',
      'The notice is yellow! Now the robot show page. There’s a close button in the notice’s corner: tap it, and the notice won’t close. That’s because the second Bootstrap line, the script line, makes that button work. Take it from the Install page too; its place is at the end of body.'),
    ask: L3("script qatorini body oxiriga qo'ying", 'Поставь строку script в конец body', 'Put the script line at the end of body'),
    ok: L3("Ana endi yopish tugmasini bosib ko'ring: e'lon yopiladi! Buni script qatori qildi.", 'А теперь нажми кнопку закрытия: объявление закроется! Это сделала строка script.', 'Now tap the close button: the notice closes! The script line did that.'),
    hints: [
      L3("Tugma jim turibdi, chunki sahifada Bootstrapning ikkinchi qatori yo'q. Install sahifasida ikkita blok bor: CSS va JS. Bu safar JS blokidagi qator kerak.", 'Кнопка молчит, потому что на странице нет второй строки Bootstrap. На странице Install два блока: CSS и JS. В этот раз нужна строка из блока JS.', 'The button does nothing because the page lacks Bootstrap’s second line. The Install page has two blocks: CSS and JS. This time you need the line from the JS block.'),
      L3("JS blokidagi nusxa olish belgisini bosing, keyin «Qo'yish»ni. Qator kodning oxiridagi bo'sh qatorga tushadi: u yopuvchi body tegidan oldin turadi.", 'Нажми значок копирования в блоке JS, потом «Вставить». Строка встанет в пустую строку в конце кода, то есть перед закрывающим тегом body.', 'Tap the copy icon in the JS block, then Paste. The line goes into the empty line at the end of the code, that is, before the closing body tag.'),
      L3("Namunada script qatori e'londan keyin, eng pastda, yopuvchi body tegining tepasida turibdi. O'zingiznikini ham shunday joyga qo'ying-da, «Tekshirish»ni bosing.", 'В образце строка script стоит после объявления, в самом низу, над закрывающим тегом body. Поставь свою туда же и нажми «Проверить».', 'In the example the script line sits after the notice, at the very bottom, right above the closing body tag. Put yours in the same spot and tap Check.')
    ],
    noScript: L3("Yopish tugmasi hali jim turibdi: sahifada script qatori yo'q ekan. JS blokidagi qatorni body oxiriga qo'ying.", 'В коде пока нет строки script, поэтому кнопка закрытия не работает. Скопируй блок JS и поставь его в конец body.', 'There’s no script line in the code yet, so the close button doesn’t work. Copy the JS block and put it at the end of body.'),
    drill: L3("endi bu e'lonning yopish tugmasini ham ishlating", 'теперь оживи кнопку закрытия и у этого объявления', 'now make this notice’s close button work too'),
    drillNo: L3("Bu tugmani ham script qatori jonlantiradi. Uni JS blokidan olib, yopuvchi body tegining tepasiga qo'ying.", 'Кнопка этого объявления тоже не работает без строки script. Скопируй блок JS и поставь его в конец body.', 'This notice’s button won’t work without the script line either. Copy the JS block and put it at the end of body.')
  },
  t4: Object.assign({}, P1P_T4, {
    say: L3("Yopish tugmasi ham ishladi! Oxirgi sahifa qoldi: musobaqa. Bu yerda link qatorini shoshib, qo'lda yozgan ekanman, sahifa yana oddiy bo'lib qolibdi. E'londagi rang so'zi esa eski misoldan olingan. Ikkalasini tuzating: Bootstrap ulansin, e'lon esa qizil bo'lsin.",
      'И кнопка закрытия заработала! Осталась последняя страница: соревнование. Здесь я в спешке набрал строку link руками, и страница снова обычная. А слово цвета у объявления взято из старого примера. Почини обе вещи: пусть Bootstrap подключится, а объявление станет красным.',
      'The close button works too! One page left: the contest. Here I typed the link line by hand in a hurry, and the page went plain again. And the notice’s color word comes from an old example. Fix both: get Bootstrap connected and make the notice red.'),
    hints: [P1P_T4.hints[0], P1P_T4.hints[1],
      L3("Pastdagi namunaga qarang: link qatori head ichida, e'londa esa theme bilan boshlanadigan rang so'zi turibdi. O'zingiznikini ham shunday qiling-da, «Tekshirish»ni bosing.", 'Посмотри на образец внизу: строка link в head, а у объявления слово цвета, которое начинается с theme. Сделай так же и нажми «Проверить».', 'Look at the example below: the link line is in head, and the notice has a color word starting with theme. Do the same and tap Check.')]
  }),
  e1: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Mana, to'rttala sahifa yana chiroyli bo'ldi! Bootstrapni o'zingiz uladingiz, rahmat!", 'Все четыре страницы снова красивые! В этот раз Bootstrap подключил ты, спасибо!', 'All four pages look great again! This time you connected Bootstrap, thank you!') },
      { k: 'a', text: L3("Bootstrapni head ichidagi bitta link qatori ulaydi.", 'Bootstrap подключает одна строка link в head.', 'One link line in head connects Bootstrap.') },
      { k: 'b', text: L3("script qatori esa body oxirida turadi. Yopish tugmasi kabi jonli qismlarni aynan u ishlatadi.", 'А строка script стоит в конце body. Именно она оживляет такие вещи, как кнопка закрытия.', 'And the script line sits at the end of body. It’s what makes things like the close button work.') },
      { k: 'c', text: L3("Bu qatorlarni qo'lda yozmaymiz, saytdan nusxalab qo'yamiz. Bitta harf o'zgarsa, sahifa yana oddiy bo'lib qoladi.", 'Эти строки руками не пишем, а копируем с сайта. Изменится одна буква — и страница снова станет обычной.', 'We don’t type these lines, we copy them from the site. Change one letter, and the page goes plain again.') },
      { k: 'd', text: L3("Rang so'zini ham saytdan olamiz. Eski misollardagi alert-danger oltinchi versiyada ishlamaydi.", 'Слово цвета тоже берём с сайта. alert-danger из старых примеров в шестой версии не работает.', 'We take the color word from the site too. alert-danger from old examples doesn’t work in version six.') },
      { k: null, text: L3("Barakalla! Keyingi darsda e'lonlarni o'zingiz yasaysiz: saytdan olasiz va o'zingizga moslaysiz. Qani, davom etamiz!", 'Молодец! На следующем уроке будешь делать объявления сам: брать с сайта и настраивать под себя. Идём дальше!', 'Well done! In the next lesson you’ll make notices yourself: take them from the site and make them your own. Let’s go on!') }
    ],
    roles: {
      a: L3("link — head ichida", 'link — в head', 'link — in head'),
      b: L3("script — body oxirida", 'script — в конце body', 'script — end of body'),
      c: L3("Saytdan nusxa → Qo'yish", 'Копия с сайта → Вставить', 'Copy from the site → Paste'),
      d: L3("Eski nomlar ishlamaydi", 'Старые имена не работают', 'Old names don’t work')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
});
delete C.t5;
delete C.fin;

// ─────────────────────────────────────────────────────────────────────────────
// E1 · ВЫВОД ЧАСТИ 1: четыре вкладки горят, на странице — соревнование ученика (т4) и его код; плашки загораются за речью.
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
  const own = store.get('myDoc') || p1Doc(pick, BP_LINK, P1.cup, [p1Alert('alert theme-danger', pick(P1.ends))]);
  const keys = Object.keys(c.roles);
  const COLS = ['#FA4F28', '#7C5CFA', '#0FA38E', '#F59E0B'];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.ask}
      nav={<><BackBtn onPrev={p.prev} /><NextBtn disabled={!canGo} onClick={p.finish} label={UI.finishP1} /></>}>
      <Sheet cls="cp-sheet cp-fin">
        <KzAsk text={c.ask} />
        <div className="cp-work">
          <div className="cp-side">
            <CpBrowser tabs={tabs} cur={3}><BpPage full={own} /></CpBrowser>
            <div className="cp-ready"><Icon name="check" size={16} />{pick(UI.workReady)}</div>
          </div>
          <div className="cp-main">
            <CpCode lines={String(own).split('\n')} />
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
