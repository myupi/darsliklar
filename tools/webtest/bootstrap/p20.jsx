// =============================================================================
// ТЕСТЫ К УРОКУ 20 «Dialog: окно на странице» (часть 2 урока Bootstrap 10 «Menu и Dialog», 30.11.2026) — 5 вопросов.
// Тема части: окно — тег dialog с class="dialog" (modal — имя версии 5), части dialog-header / dialog-body / dialog-footer,
// пример Dialog с сайта, кнопка data-bs-toggle="dialog" и data-bs-target с «#», закрытие data-bs-dismiss="dialog",
// data-bs-backdrop="static".
// Прежние из l10.jsx: 2 (тег dialog) — №1, 3 (# в data-bs-target; подсказка без номера урока) — №3, 4 (data-bs-dismiss) — №4.
// Новые: 2 (куда писать свой текст в скопированном примере Dialog — dialog-body), 5 (data-bs-backdrop="static").
// Страница — честная (bs={BS_CSS}): окно показано открытым (dialog open … position-static), скрипта нет.
// Верные ответы: A, B, D, B, C. Апостроф — только ASCII «'».
// =============================================================================
const SLUG = 'menu-i-dialog';
const C20_SITE = '<dialog open class="dialog position-static"><div class="dialog-header"><h5 class="dialog-title">Dialog title</h5><button type="button" class="btn-close" aria-label="Close"></button></div>'
  + '<div class="dialog-body"><p>Dialog body text goes here.</p></div>'
  + '<div class="dialog-footer"><button type="button" class="btn-solid theme-secondary">Close</button><button type="button" class="btn-solid theme-primary">Save changes</button></div></dialog>';
const QS = [
  { id: 'bootstrap-10q2t1', target: 'bootstrap-10q2', ptype: 'Bootstrap', tag: 'dialog', correct: 0, mono: true,
    vis: (L) => { const T = aqL(L); return <WqVis html={`<dialog open class="dialog position-static"><div class="dialog-header"><h5 class="dialog-title">${T("Yozilish", 'Запись', 'Sign up')}</h5></div><div class="dialog-body">${T("Joylar soni cheklangan!", 'Мест мало!', 'Places are limited!')}</div></dialog>`} bs={BS_CSS} />; },
    uz: { ctx: "Sahifa ustida shunday oyna ochilishi kerak.", q: 'Bootstrap 6 versiyasida oyna qaysi teg bilan boshlanadi?', opts: ['<dialog class="dialog">', '<div class="modal">', '<window class="dialog">', '<div class="popup-window">'],
      ok: "Qoyil! Bootstrap 6 oyna uchun brauzerning o'z dialog tegini oladi. modal esa eski misollarda uchraydi.", hint: "Bootstrap 6 oyna uchun yangi teg o'ylab topmagan: brauzerning o'zida oyna tegi bor. U qanday ataladi?", alt: "Sahifadagi ochiq oyna" },
    ru: { ctx: 'Над страницей должно открываться такое окно.', q: 'С какого тега начинается окно в Bootstrap 6?', opts: ['<dialog class="dialog">', '<div class="modal">', '<window class="dialog">', '<div class="popup-window">'],
      ok: 'Здорово! Для окна Bootstrap 6 берёт родной тег браузера dialog. А modal — из старых примеров.', hint: 'Bootstrap 6 не придумывал новый тег: у браузера есть свой тег для окна. Как он называется?', alt: 'Открытое окно на странице' },
    en: { ctx: 'A window like this should open over the page.', q: 'Which tag starts a window in Bootstrap 6?', opts: ['<dialog class="dialog">', '<div class="modal">', '<window class="dialog">', '<div class="popup-window">'],
      ok: 'Nice work! For a window Bootstrap 6 uses the browser’s own dialog tag. modal is from old examples.', hint: 'Bootstrap 6 didn’t invent a new tag: the browser has its own tag for windows. What is it called?', alt: 'An open window on the page' } },
  { id: 'bootstrap-10q2t2', target: 'bootstrap-10q2', ptype: 'Bootstrap', tag: 'dialog-body', correct: 1, mono: true,
    vis: () => <WqVis code={`<dialog class="dialog" id="qoidalar">\n  <div class="dialog-header">…</div>\n  <div class="dialog-body">…</div>\n  <div class="dialog-footer">…</div>\n</dialog>`} html={C20_SITE} bs={BS_CSS} />,
    uz: { ctx: "Dialog misolini saytdan nusxaladik. Endi unga to'garak qoidalarini yozamiz.", q: "Qoidalar matnini qaysi div ichiga yozasiz?", opts: ['dialog-header', 'dialog-body', 'dialog-footer', 'dialog-title'],
      ok: "To'ppa-to'g'ri! dialog-body — oynaning asosiy qismi, matn shu yerda turadi.", hint: "Misoldagi «Dialog body text goes here» qatoriga qarang: u oynaning qaysi qismida turibdi?", alt: "Saytdan olingan oyna va uning kodi" },
    ru: { ctx: 'Скопировали пример Dialog с сайта. Теперь впишем в него правила кружка.', q: 'В какой div напишешь текст правил?', opts: ['dialog-header', 'dialog-body', 'dialog-footer', 'dialog-title'],
      ok: 'Верно! dialog-body — основная часть окна, текст пишут сюда.', hint: 'Посмотри на строку «Dialog body text goes here» в примере: в какой части окна она стоит?', alt: 'Окно с сайта и его код' },
    en: { ctx: 'We copied the Dialog example from the site. Now let’s add the club rules to it.', q: 'Which div do you write the rules text in?', opts: ['dialog-header', 'dialog-body', 'dialog-footer', 'dialog-title'],
      ok: 'Right! dialog-body is the main part of the window, the text goes here.', hint: 'Look at the line “Dialog body text goes here” in the example: which part of the window is it in?', alt: 'A window from the site and its code' } },
  { id: 'bootstrap-10q2t3', target: 'bootstrap-10q2', ptype: 'Bootstrap', tag: 'data-bs-target', correct: 3, mono: true,
    vis: (L) => { const T = aqL(L); return <WqVis code={`<button class="btn-solid theme-primary"\n        data-bs-toggle="dialog"\n        data-bs-target="___">\n  ${T("Qoidalar", 'Правила', 'Rules')}\n</button>\n<dialog class="dialog" id="qoidalar">\n  …\n</dialog>`} mark={[3, 6]} />; },
    uz: { ctx: "Tugma bosilganda aynan shu oyna ochilishi kerak.", q: "Bo'sh joyga nima yoziladi?", opts: ['qoidalar', '.qoidalar', 'qoidalar#', '#qoidalar'],
      ok: "Juda zo'r! data-bs-target oynani id bo'yicha topadi, id oldida esa # turadi.", hint: "Oynaning id atributida qanday nom turibdi? Karusel tugmalarida id oldiga qanday belgi qo'yilar edi?", alt: "Oyna tugmasi va oyna kodi" },
    ru: { ctx: 'По нажатию кнопки должно открываться именно это окно.', q: 'Что пишется на пустое место?', opts: ['qoidalar', '.qoidalar', 'qoidalar#', '#qoidalar'],
      ok: 'Отлично! data-bs-target находит окно по id, а перед id стоит #.', hint: 'Какой id у окна? Какой знак ставили перед id у кнопок карусели?', alt: 'Кнопка окна и код окна' },
    en: { ctx: 'Clicking the button should open exactly this window.', q: 'What goes in the empty spot?', opts: ['qoidalar', '.qoidalar', 'qoidalar#', '#qoidalar'],
      ok: 'Great! data-bs-target finds the window by its id, with # in front.', hint: 'What is the window’s id? Which sign went before the id on the carousel buttons?', alt: 'A window button and the window code' } },
  { id: 'bootstrap-10q2t4', target: 'bootstrap-10q2', ptype: 'Bootstrap', tag: 'dismiss', correct: 1, mono: true,
    vis: (L) => { const T = aqL(L); return <WqVis code={`<dialog class="dialog" id="qoidalar">\n  <div class="dialog-body">\n    ${T("Joylar soni cheklangan!", 'Мест мало!', 'Places are limited!')}\n  </div>\n  <div class="dialog-footer">\n    <button class="btn-solid theme-secondary"\n            ___>${T('Yopish', 'Закрыть', 'Close')}</button>\n  </div>\n</dialog>`} mark={[7]} />; },
    uz: { ctx: "«Yopish» tugmasi oynani yopishi kerak.", q: "Bo'sh joyga nima yoziladi?", opts: ['data-bs-toggle="dialog"', 'data-bs-dismiss="dialog"', 'data-bs-close="dialog"', 'data-bs-target="#close"'],
      ok: "Xuddi shunday! dismiss — «yop, olib tashla» degani. toggle oynani ochadi, dismiss esa yopadi.", hint: "Ochish uchun toggle bor edi. Yopish-chi? Bu so'z Alert e'lonining yopish tugmasida ham bor edi.", alt: "Oynaning Yopish tugmasi kodi" },
    ru: { ctx: 'Кнопка «Закрыть» должна закрывать окно.', q: 'Что пишется на пустое место?', opts: ['data-bs-toggle="dialog"', 'data-bs-dismiss="dialog"', 'data-bs-close="dialog"', 'data-bs-target="#close"'],
      ok: 'Именно! dismiss значит «закрой, убери». toggle окно открывает, а dismiss закрывает.', hint: 'Для открытия было toggle. А для закрытия? Это слово было и у крестика объявления Alert.', alt: 'Код кнопки «Закрыть» в окне' },
    en: { ctx: 'The “Close” button should close the window.', q: 'What goes in the empty spot?', opts: ['data-bs-toggle="dialog"', 'data-bs-dismiss="dialog"', 'data-bs-close="dialog"', 'data-bs-target="#close"'],
      ok: 'Exactly! dismiss means “close, remove”. toggle opens the window, and dismiss closes it.', hint: 'Opening used toggle. What about closing? That word was also on the alert’s close button.', alt: 'The code of the window’s Close button' } },
  { id: 'bootstrap-10q2t5', target: 'bootstrap-10q2', ptype: 'Bootstrap', tag: 'backdrop', correct: 2, mono: true,
    vis: (L) => { const T = aqL(L); return <WqVis code={`<button class="btn-solid theme-primary"\n        data-bs-toggle="dialog"\n        data-bs-target="#qoidalar"\n        ___>\n  ${T("Qoidalar", 'Правила', 'Rules')}\n</button>`} mark={[4]} />; },
    uz: { ctx: "Xira fon bosilganda oyna yopilmasin. Uni faqat tugma yoki krestik yopsin.", q: "Bo'sh joyga nima yoziladi?", opts: ['data-bs-dismiss="static"', 'data-bs-toggle="static"', 'data-bs-backdrop="static"', 'data-bs-target="#static"'],
      ok: "Topdingiz! backdrop — oyna ortidagi xira fon. static bo'lsa, fonni bosish oynani yopmaydi.", hint: "Oyna ortidagi fon inglizchada qanday atalgan edi? Atribut nomi shu so'z bilan tugaydi.", alt: "Oynani ochadigan tugma kodi" },
    ru: { ctx: 'Нажатие на тёмный фон не должно закрывать окно. Закрывают только кнопка или крестик.', q: 'Что пишется на пустое место?', opts: ['data-bs-dismiss="static"', 'data-bs-toggle="static"', 'data-bs-backdrop="static"', 'data-bs-target="#static"'],
      ok: 'Точно! backdrop — тёмный фон за окном. Если он static, нажатие на фон окно не закрывает.', hint: 'Как по-английски назывался фон за окном? Имя атрибута кончается этим словом.', alt: 'Код кнопки, которая открывает окно' },
    en: { ctx: 'Clicking the dark background must not close the window. Only a button or the cross can.', q: 'What goes in the empty spot?', opts: ['data-bs-dismiss="static"', 'data-bs-toggle="static"', 'data-bs-backdrop="static"', 'data-bs-target="#static"'],
      ok: 'Spot on! backdrop is the dark background behind the window. If it’s static, clicks on it don’t close it.', hint: 'What was the background behind the window called in English? The attribute name ends with that word.', alt: 'The code of the button that opens the window' } }
];
