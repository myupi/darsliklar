// УРОК 2 «Терминал: папки, cd и ls» (lessons/git/01q2-zachem-git.jsx). Решение — docs/resheniya-git/urok-02/03-reshenie.md.
// Слева терминал VS Code (Git Bash), справа дерево папок с меткой «Siz shu yerdasiz». Проверка ввода — по состоянию учебного терминала.
const META = {
  lessonId: 'git-01q2-zachem-git',
  module: 'git-m1',
  lessonTitle: TX.meta
};
const P = (uz, ru, en) => L3(uz, ru, en);
const C = gkC(TX, {
  sv: { eyebrow: P("VS Code'ni o'rnatamiz", 'Ставим VS Code', 'Installing VS Code'),
    ask: P("VS Code qanday o'rnatilishini kuzating", 'Смотри, как ставят VS Code', 'Watch how VS Code is installed'),
    askDone: P("VS Code kompyuterda ochildi", 'VS Code открылся на компьютере', 'VS Code opened on the computer'),
    steps: [
      P("Bizga ikkita dastur kerak: VS Code va Git. Oldin VS Code, ya'ni kod yoziladigan muharrir degani.",
        'Нам нужны две программы: VS Code и Git. Сначала VS Code, то есть редактор для кода.',
        'We need two programs: VS Code and Git. First VS Code, that is, the code editor.'),
      P("Google'da VS Code deb qidiramiz. Reklama deb yozilgan natijani bosmaymiz: bizga Microsoft'ning rasmiy sayti kerak.",
        'Ищем в Google VS Code. Результат с пометкой «Реклама» не нажимаем: нужен официальный сайт Microsoft.',
        "We search Google for VS Code. We don't click a result marked Ad: we need Microsoft's official site."),
      P('Download for Windows tugmasini bosamiz.',
        'Нажимаем Download for Windows.',
        'We press Download for Windows.'),
      P('Fayl yuklanyapti. Keyin uni ochamiz.',
        'Файл скачивается. Потом открываем его.',
        'The file is downloading. Then we open it.'),
      P("Shartlarga rozi bo'lamiz: I accept the agreement, keyin Next.",
        'Соглашаемся с условиями: I accept the agreement, потом Next.',
        'We accept the terms: I accept the agreement, then Next.'),
      P("Create a desktop icon belgisini qo'yamiz. Add to PATH ham tursin.",
        'Ставим галочку Create a desktop icon. Add to PATH тоже оставляем.',
        'We tick Create a desktop icon. Add to PATH stays ticked too.'),
      P('Install, biroz kutamiz, keyin Finish.',
        'Install, немного ждём, потом Finish.',
        'Install, a short wait, then Finish.'),
      P("Mana VS Code. Hozircha bo'sh, bu normal. Endi Git'ni o'rnatamiz.",
        'Вот VS Code. Пока пустой, это нормально. Теперь ставим Git.',
        "Here's VS Code. Empty for now, and that's fine. Now we install Git.")
    ],
    help: [
      P("Ko'rsatkichga qarang: u qayerni bosayotganini kuzating.", 'Смотри на указатель: куда он нажимает.', 'Watch the pointer: see where it presses.'),
      P("VS Code'da kod yoziladi va terminal ochiladi. Sayt manzili: code.visualstudio.com. Mac'da tugma Download for Mac deb yoziladi.",
        'В VS Code пишут код и открывают терминал. Адрес сайта: code.visualstudio.com. На Mac кнопка называется Download for Mac.',
        'In VS Code you write code and open the terminal. The site address: code.visualstudio.com. On a Mac the button says Download for Mac.'),
      P("Yangi o'yinni o'rnatishga o'xshaydi: yuklab olasiz, Next bosasiz, keyin ochasiz.", 'Как установить новую игру: скачал, нажал Next, открыл.', 'Like installing a new game: download it, press Next, open it.')
    ] },
  svs: { eyebrow: P("VS Code'ni sozlaymiz", 'Настраиваем VS Code', 'Setting up VS Code'),
    ask: P("VS Code sozlanishini kuzating", 'Смотри, как настраивают VS Code', 'Watch how VS Code is set up'),
    askDone: P("Auto Save yoqildi, Live Server o'rnatildi", 'Auto Save включён, Live Server установлен', 'Auto Save is on, Live Server is installed'),
    steps: [
      P("Endi VS Code'ni sozlaymiz. Birinchisi Auto Save, ya'ni avtomatik saqlash degani.",
        'Теперь настроим VS Code. Первое — Auto Save, то есть автосохранение.',
        'Now we set up VS Code. First, Auto Save, that is, saving automatically.'),
      P("File menyusini ochib, Auto Save'ni bosamiz.",
        'Открываем меню File и жмём Auto Save.',
        'We open the File menu and press Auto Save.'),
      P("Belgi paydo bo'ldi. Endi har bir o'zgarish o'zi saqlanadi.",
        'Появилась галочка. Теперь каждое изменение сохраняется само.',
        'A check mark appeared. Now every change saves by itself.'),
      P("Ikkinchisi Live Server kengaytmasi. Kengaytma, ya'ni VS Code'ga yangi imkoniyat qo'shadigan qo'shimcha degani. Extensions belgisini bosamiz.",
        'Второе — расширение Live Server. Расширение, то есть дополнение с новой возможностью для VS Code. Жмём значок Extensions.',
        'Second, the Live Server extension. An extension is an add-on that gives VS Code a new ability. We press the Extensions icon.'),
      P('live server deb qidiramiz va Install bosamiz.',
        'Ищем live server и жмём Install.',
        'We search for live server and press Install.'),
      P("Pastda Go Live tugmasi chiqdi. Live Server sahifani brauzerda ochadi va fayl o'zgarsa, uni o'zi yangilaydi.",
        'Внизу появилась кнопка Go Live. Live Server открывает страницу в браузере и сам обновляет её, когда файл меняется.',
        'A Go Live button appeared at the bottom. Live Server opens the page in the browser and refreshes it by itself when a file changes.')
    ],
    help: [
      P("Ko'rsatkichga qarang: u qaysi menyuni ochayotganini kuzating.", 'Смотри на указатель: какое меню он открывает.', 'Watch the pointer: see which menu it opens.'),
      P("Auto Save: File menyusida belgi. Live Server: Extensions'da qidiramiz va Install bosamiz.", 'Auto Save: галочка в меню File. Live Server: ищем в Extensions и жмём Install.', 'Auto Save: a check mark in the File menu. Live Server: search in Extensions and press Install.'),
      P("Telefondagi zametkalarga o'xshaydi: yozasiz, ular o'zi saqlanadi.", 'Как заметки в телефоне: пишешь, и они сохраняются сами.', 'Like notes on a phone: you type, and they save by themselves.')
    ] },
  svf: { eyebrow: P("Papka va fayllar", 'Папка и файлы', 'Folder and files'),
    ask: P("VS Code'da papka va fayllar qanday yaratilishini kuzating", 'Смотри, как в VS Code создают папку и файлы', 'Watch how a folder and files are made in VS Code'),
    askDone: P("Sahifa yozildi, CSS ulandi", 'Страница написана, CSS подключён', 'The page is written, the CSS is connected'),
    steps: [
      P("Sayt fayllari bitta papkada turadi. VS Code'da shunday papka ochamiz.",
        'Файлы сайта лежат в одной папке. Откроем такую папку в VS Code.',
        "A site's files live in one folder. Let's open one in VS Code."),
      P('File, keyin Open Folder. Papka tanlash oynasi ochildi.',
        'File, потом Open Folder. Открылось окно выбора папки.',
        'File, then Open Folder. The folder window opened.'),
      P("Desktop'da New folder bosamiz va nomini yozamiz: sayt.",
        'На Desktop жмём New folder и пишем имя: sayt.',
        'On the Desktop we press New folder and type the name: sayt.'),
      P('Endi Select Folder tugmasini bosamiz.',
        'Теперь жмём Select Folder.',
        'Now we press Select Folder.'),
      P("Papkani o'zimiz yaratdik, shuning uchun Yes, I trust the authors.",
        'Папку мы создали сами, поэтому Yes, I trust the authors.',
        'We made the folder ourselves, so: Yes, I trust the authors.'),
      P("Chapda Explorer: SAYT papkasi, hozircha bo'sh.",
        'Слева Explorer: папка SAYT, пока пустая.',
        'On the left, the Explorer: the SAYT folder, empty for now.'),
      P('New File belgisini bosib, index.html deb yozamiz.',
        'Жмём значок New File и пишем index.html.',
        'We press the New File icon and type index.html.'),
      P("Tuzilishni qo'lda yozmaymiz: undov belgisi, keyin Enter, va tayyor tuzilish paydo bo'ladi.",
        'Структуру руками не пишем: восклицательный знак, потом Enter, и готовая структура появляется сама.',
        "We don't type the structure by hand: an exclamation mark, then Enter, and the ready structure appears."),
      P("Endi style.css: h1 sarlavha to'q sariq bo'lsin.",
        'Теперь style.css: пусть заголовок h1 будет оранжевым.',
        'Now style.css: let the h1 heading be orange.'),
      P("Sahifa style.css'ni hali bilmaydi. head ichiga link qatorini yozamiz.",
        'Страница пока не знает про style.css. Пишем в head строку link.',
        "The page doesn't know about style.css yet. We write a link line in head."),
      P("Go Live bosamiz. Sarlavha to'q sariq, demak CSS ulandi.",
        'Жмём Go Live. Заголовок оранжевый, значит CSS подключён.',
        'We press Go Live. The heading is orange, so the CSS is connected.'),
      P("Rasmlar uchun yana bitta papka ochdik: rasmlar. Mana, papka, ikki fayl va ulangan CSS tayyor.",
        'Для картинок создали ещё одну папку: rasmlar. Вот, папка, два файла и подключённый CSS готовы.',
        'We made one more folder for pictures: rasmlar. There: the folder, two files and the connected CSS are ready.'),
      P("html ichida head va body bor. body'ga h1 sarlavha yozamiz.",
        'Внутри html есть head и body. В body пишем заголовок h1.',
        'Inside html are head and body. We write an h1 heading in body.'),
      P("Endi h1 matnini o'zgartiramiz. Brauzer o'zi yangilandi, hech narsa bosmadik!",
        'Теперь меняем текст h1. Браузер обновился сам, мы ничего не нажимали!',
        "Now we change the h1 text. The browser refreshed by itself, we didn't press anything!")
    ],
    help: [
      P("Ko'rsatkichga qarang: u qayerni bosayotganini kuzating.", 'Смотри на указатель: куда он нажимает.', 'Watch the pointer: see where it presses.'),
      P("Papka: File, Open Folder (Mac'da ham shunday). Fayl: New File belgisi. CSS: head ichida link qatori.",
        'Папка: File, Open Folder (на Mac так же). Файл: значок New File. CSS: строка link в head.',
        'Folder: File, Open Folder (the same on a Mac). File: the New File icon. CSS: the link line in head.'),
      P("Papka bu quti, fayllar esa uning ichidagi narsalar. Oldin quti, keyin narsalar.", 'Папка — это коробка, файлы — вещи в ней. Сначала коробка, потом вещи.', 'A folder is a box, files are the things inside it. First the box, then the things.')
    ] },
  s0: { eyebrow: P("Git'ni o'rnatamiz", 'Ставим Git', 'Installing Git'),
    ask: P("Git qanday o'rnatilishini kuzating", 'Смотри, как ставят Git', 'Watch how Git is installed'),
    askDone: P("Git kompyuterda: git --version javob berdi", 'Git на компьютере: git --version ответил', 'Git is on the computer: git --version answered'),
    steps: [
      P("Endi Git. Uni ham o'zimiz o'rnatamiz, boshidan oxirigacha ko'ramiz.",
        'Теперь Git. Его тоже ставим сами, смотрим от начала до конца.',
        'Now Git. We install it ourselves too, from start to finish.'),
      P("Google'da git for windows deb qidiramiz. gitforwindows.org — rasmiy sayt.",
        'Ищем в Google git for windows. gitforwindows.org — официальный сайт.',
        'We search Google for git for windows. gitforwindows.org is the official site.'),
      P('Katta Download tugmasini bosamiz.',
        'Жмём большую кнопку Download.',
        'We press the big Download button.'),
      P('Fayl yuklanyapti. Tugagach, ochamiz.',
        'Файл скачивается. Когда закончится, открываем.',
        "The file is downloading. When it's done, we open it."),
      P("Windows ruxsat so'rayapti. Yes bosamiz.",
        'Windows спрашивает разрешение. Жмём Yes.',
        'Windows asks for permission. We press Yes.'),
      P("Deyarli hamma sahifada Next bosamiz. Faqat ikki joyda to'xtaymiz.",
        'Почти везде жмём Next. Остановимся только в двух местах.',
        'On almost every page we press Next. We stop in just two places.'),
      P("Birinchi: muharrir. Visual Studio Code'ni tanlaymiz, shunda Git notanish dasturni ochmaydi.",
        'Первое: редактор. Выбираем Visual Studio Code, тогда Git не откроет незнакомую программу.',
        "First: the editor. We pick Visual Studio Code, so Git won't open an unfamiliar program."),
      P("Ikkinchi: asosiy branch nomi. Branch, ya'ni tarixning bir yo'li, main esa asosiy yo'l. Override the default branch name, keyin main.",
        'Второе: имя основной ветки. Ветка (branch) — это дорожка истории, а main — главная. Override the default branch name, потом main.',
        "Second: the main branch name. A branch is a path of the history, and main is the main one. Override the default branch name, then main."),
      P("Qolganida hech narsani o'zgartirmaymiz: Next, keyin Install.",
        'Дальше ничего не меняем: Next, потом Install.',
        'We change nothing else: Next, then Install.'),
      P('Biroz kutamiz, keyin Finish.',
        'Немного ждём, потом Finish.',
        'A short wait, then Finish.'),
      P("VS Code'da Terminal menyusi, keyin New Terminal.",
        'В VS Code меню Terminal, потом New Terminal.',
        'In VS Code, the Terminal menu, then New Terminal.'),
      P("Strelkani bosib, Git Bash'ni tanlaymiz.",
        'Жмём стрелку и выбираем Git Bash.',
        'We press the arrow and pick Git Bash.'),
      P("Tekshiramiz: git, minus minus version. Javob keldi, Git o'rnatilgan!",
        'Проверяем: git, минус минус version. Ответ пришёл, Git установлен!',
        "Let's check: git, minus minus version. An answer came, Git is installed!")
    ],
    help: [
      P("Ko'rsatkichga qarang: u qayerni bosayotganini kuzating.", 'Смотри на указатель: куда он нажимает.', "Watch the pointer: see where it presses."),
      P("Git bir marta o'rnatiladi, keyin hamma papkada ishlaydi. Tekshirish: git --version. Mac'da Git ko'pincha o'zi bor bo'ladi.",
        'Git ставят один раз, потом он работает в любой папке. Проверка: git --version. На Mac Git часто уже есть.',
        'You install Git once, and then it works in every folder. Check: git --version. On a Mac, Git is often already there.'),
      P("Yangi o'yinni o'rnatishga o'xshaydi: yuklab olasiz, Next bosasiz, keyin ochasiz.", 'Как установить новую игру: скачал, нажал Next, открыл.', 'Like installing a new game: download it, press Next, open it.')
    ] },
  // 12.12.2026, заказчик: «первые 3 добавь» — Git не найден (страшное сообщение) и Git Bash по умолчанию.
  sb: { eyebrow: P('Terminalni sozlaymiz', 'Настраиваем терминал', 'Setting up the terminal'),
    ask: P("Qizil xabar chiqsa nima qilishni kuzating", 'Смотри, что делать, если появилась красная ошибка', 'Watch what to do if a red error appears'),
    askDone: P("Git topildi, Git Bash asosiy terminal", 'Git найден, Git Bash стал терминалом по умолчанию', 'Git is found, and Git Bash is the default terminal'),
    steps: [
      P("Ba'zan terminal Git'ni tanimaydi: git minus minus version yozdik, qizil xabar chiqdi.",
        'Иногда терминал не узнаёт Git: написали git минус минус version, и появилась красная ошибка.',
        "Sometimes the terminal doesn't know Git: we typed git minus minus version, and a red error appeared."),
      P("Qo'rqmang, hech narsa buzilmadi. VS Code Git'dan oldin ochilgan edi. Uni yopib, qayta ochamiz.",
        'Не пугайся, ничего не сломалось. VS Code открыли ещё до Git. Закрываем его и открываем снова.',
        "Don't worry, nothing is broken. VS Code was opened before Git. We close it and open it again."),
      P("Yangi terminalda yana o'sha buyruq. Javob keldi: Git topildi!",
        'В новом терминале та же команда. Ответ пришёл: Git найден!',
        'The same command in the new terminal. An answer came: Git is found!'),
      P("Endi Git Bash'ni asosiy terminal qilamiz: strelka, keyin Select Default Profile.",
        'Теперь сделаем Git Bash терминалом по умолчанию: стрелка, потом Select Default Profile.',
        'Now we make Git Bash the default terminal: the arrow, then Select Default Profile.'),
      P("Tepada ro'yxat chiqdi. Git Bash'ni tanlaymiz.", 'Наверху появился список. Выбираем Git Bash.', 'A list appeared at the top. We pick Git Bash.'),
      P("Tayyor! Endi plyus tugmasini bossak, darrov Git Bash ochiladi.", 'Готово! Теперь кнопка плюс сразу открывает Git Bash.', 'Done! Now the plus button opens Git Bash straight away.')
    ],
    help: [
      P("Qizil xabarni o'qing, keyin ko'rsatkichni kuzating.", 'Прочитай красную ошибку, потом смотри на указатель.', 'Read the red error, then watch the pointer.'),
      P("Git topilmasa, VS Code'ni yopib, qayta oching. Git Bash'ni Select Default Profile orqali asosiy qilamiz.", 'Git не найден — закрой VS Code и открой снова. Git Bash делаем основным через Select Default Profile.', "Git not found? Close VS Code and open it again. We make Git Bash the default through Select Default Profile."),
      P("Yangi ilovani o'rnatgandan keyin telefonni qayta yoqqanga o'xshaydi.", 'Как перезагрузить телефон после установки нового приложения.', 'Like restarting your phone after installing a new app.')
    ] },
  // 12.12.2026: терминал VS Code открывается сразу в открытой папке — cd не нужен.
  sk: { eyebrow: P('Terminal papkada', 'Терминал в папке', 'Terminal in the folder'),
    ask: P("VS Code terminali qayerda ochilishini kuzating", 'Смотри, где открывается терминал VS Code', 'Watch where the VS Code terminal opens'),
    askDone: P("Terminal darrov sayt papkasida ochildi", 'Терминал сразу открылся в папке sayt', 'The terminal opened right in the sayt folder'),
    steps: [
      P("Har safar cd yozish shartmi? Yo'q! VS Code'da sayt papkasi ochiq. Tepadagi Terminal menyusi, keyin New Terminal.",
        'Каждый раз писать cd? Нет! В VS Code открыта папка sayt. Наверху меню Terminal, потом New Terminal.',
        "Do we have to type cd every time? No! The sayt folder is open in VS Code. At the top, the Terminal menu, then New Terminal."),
      P("Terminal boshidagi yozuvga qarang: Desktop, keyin sayt. Terminal darrov sayt papkasida ochildi, chunki VS Code'da shu papka ochiq.",
        'Посмотри на начало строки: Desktop, потом sayt. Терминал сразу открылся в папке sayt, потому что она открыта в VS Code.',
        'Look at the start of the line: Desktop, then sayt. The terminal opened right in the sayt folder, because that folder is open in VS Code.'),
      P("ls yozamiz: index.html, style.css va rasmlar shu yerda. Shuning uchun keyingi darslarda terminalni VS Code'da ochamiz. Boshqa papka kerak bo'lsa, cd bor.",
        'Пишем ls: index.html, style.css и rasmlar здесь. Поэтому на следующих уроках открываем терминал в VS Code. Нужна другая папка — есть cd.',
        "We type ls: index.html, style.css and rasmlar are here. That's why in the next lessons we open the terminal in VS Code. Need a different folder? There's cd.")
    ],
    help: [
      P("Terminal boshidagi yozuvga qarang: qaysi papka?", 'Смотри на начало строки: какая папка?', 'Look at the start of the line: which folder?'),
      P("VS Code terminalni o'zida ochiq turgan papkada ochadi.", 'VS Code открывает терминал в той папке, что открыта в нём.', 'VS Code opens the terminal in the folder that is open in it.'),
      P("Lift sizni kerakli qavatda kutib turganga o'xshaydi: zinadan chiqish shart emas.", 'Как лифт, который уже ждёт на нужном этаже: по лестнице подниматься не надо.', "Like a lift already waiting on the right floor: no need to climb the stairs.")
    ] },
  h2: { eyebrow: P('Terminal', 'Терминал', 'Terminal'), ask: P('Terminal nima javob beradi? Tanlang', 'Что ответит терминал? Выбери', 'What will the terminal answer? Choose') },
  s1: { eyebrow: P('Terminal', 'Терминал', 'Terminal'), ask: P('Terminalni kuzating', 'Смотри на терминал', 'Watch the terminal'),
    askDone: P('Terminal har doim bitta papkada turadi', 'Терминал всегда стоит в одной папке', 'The terminal always stands in one folder') },
  s2: { eyebrow: P('ls va cd', 'ls и cd', 'ls and cd'), ask: P('ls va cd ishini kuzating', 'Смотри, как работают ls и cd', 'Watch ls and cd at work'),
    askDone: P("ls ko'rsatadi, cd kiradi, cd .. chiqaradi", 'ls показывает, cd входит, cd .. выходит', 'ls shows, cd goes in, cd .. goes out') },
  s3: { eyebrow: P("Nima bo'ladi?", 'Что будет?', 'What happens?'), askDone: P("Buyruqlarning javobini to'g'ri topdingiz", 'Ответы команд угаданы верно', 'You guessed the commands right') },
  s4: { eyebrow: P('Buyruq yozamiz', 'Пишем команду', 'Typing commands'), askDone: P('Uchala buyruq ishladi', 'Все три команды сработали', 'All three commands worked') },
  s5: { eyebrow: P("Rasmlarga yo'l", 'Путь к картинкам', 'Path to the pictures'), askDone: P('Siz rasmlar papkasidasiz', 'Ты в папке rasmlar', "You're in the rasmlar folder") },
  s6: { eyebrow: P('Tuzatamiz', 'Чиним', 'Fixing'), ask: P('Ishlamagan qatorni bosing', 'Нажми строку, которая не сработала', "Tap the line that didn't work"),
    askDone: P('Hamma qator ishladi', 'Все строки сработали', 'Every line worked'),
    why: { fine: P('Bu qator ishladi. Muammo boshqa qatorda.', 'Эта строка сработала. Проблема в другой.', 'This line worked. The problem is in another one.') } },
  s7: { eyebrow: P('Git va papka', 'Git и папка', 'Git and the folder'), ask: P('git status javobini kuzating', 'Смотри на ответ git status', 'Watch the git status answer'),
    askDone: P('Buyruq terminal turgan papkada ishlaydi', 'Команда работает там, где стоит терминал', 'A command works where the terminal stands') },
  s8: { eyebrow: P("O'z yo'lingiz", 'Свой путь', 'Your own path'), ask: P("portfolio papkasini toping va ichini ko'ring", 'Найди папку portfolio и посмотри, что внутри', 'Find the portfolio folder and look inside'),
    askDone: P("Yo'l topildi!", 'Дорога найдена!', 'Path found!') },
  e2: { eyebrow: P('Xulosa', 'Итог', 'Summary'), eyebrowNext: TX.e2.eyebrow,
    roles: [P('terminal — buyruqlar oynasi', 'терминал — окно команд', 'terminal: the command window'), P("ls — papkada nima bor", 'ls — что в папке', "ls: what's in the folder"),
      P('cd papka — kirish', 'cd папка — войти', 'cd folder: go in'), P('cd .. — yuqoriga', 'cd .. — наверх', 'cd ..: go up')] }
});

const W = () => gkWorld();
const at = (cwd) => () => gkWorld({ cwd: cwd });
const DESK = at(['Desktop']);
const histAt = (cwd, lines) => () => gkHist(gkWorld({ cwd: cwd }), lines);
// Терминал и дерево папок рядом.
const TT = ({ term, f, typed }) => (
  <>
    {f ? <GkInTerm term={term} f={f} /> : <GTerm hist={term.hist} prompt={gkPrompt(term.S)} typed={term.typed !== null ? term.typed : typed} />}
    <GTree S={term.S} />
  </>
);
const cwdIs = (S, p) => S.cwd.join('/') === p;
// Причины ввода урока (порядок — решение, раздел 3).
function whyCd(line, res, round) {
  const t = String(line || '').trim();
  if (!t) return 'empty';
  if (GK_CYR.test(t)) return 'cyr';
  if (/^(cd|ls)(?=[^\s])/i.test(t) && !/^ls$/i.test(t)) return 'glued';
  const w = t.split(/\s+/)[0];
  if (res.r && res.r.notFound && GK_CMDS[w.toLowerCase()]) return 'case';
  if (res.out.some((o) => /too many arguments/.test(o.t))) return 'tooMany';
  if (round === 1 && /^(ls|dir)$/i.test(w) && res.argv.length > 1 && res.argv[1] !== '.' && res.argv[1][0] !== '-') return 'lsArg';
  if (res.r && res.r.notFound) return 'wrongCmd';
  if (res.out.some((o) => /No such file or directory/.test(o.t))) return 'noDir';
  return null;
}
const lsHere = (res) => !res.code && (res.cmd === 'ls' || res.cmd === 'dir') && (res.argv.length === 1 || res.argv[1] === '.' || res.argv[1] === './');
const freeWhy = (line, res) => { const k = whyCd(line, res, 0); return k ? C.s4.why[k] : null; };

// ── Экран «Ставим Git» (12.12.2026, заказчик: «показываешь от и до, как его скачать», сайт gitforwindows.org) ─────────
// Показ без действий ученика: Google → gitforwindows.org → Download → Yes → установщик (все страницы, остановки на
// редакторе и имени ветки) → VS Code: Terminal → New Terminal → Git Bash → git --version. Указатель (.gk-pt) — как в уроках 10–14.
const GV = '2.56.1.2';
const GFILE = 'Git-' + GV + '-64-bit.exe';
const GPAGES = [
  ['info', 'Information', 'Please read the following important information before continuing.'],
  ['dest', 'Select Destination Location', 'Where should Git be installed?'],
  ['comp', 'Select Components', 'Which components should be installed?'],
  ['menu', 'Select Start Menu Folder', "Where should Setup place the program's shortcuts?"],
  ['editor', 'Choosing the default editor used by Git', 'Which editor would you like Git to use?'],
  ['branch', 'Adjusting the name of the initial branch in new repositories', 'What would you like Git to name the initial branch after "git init"?'],
  ['path', 'Adjusting your PATH environment', 'How would you like to use Git from the command line?'],
  ['ssh', 'Choosing the SSH executable', 'Which Secure Shell client program would you like Git to use?'],
  ['https', 'Choosing HTTPS transport backend', 'Which SSL/TLS library would you like Git to use for HTTPS connections?'],
  ['eol', 'Configuring the line ending conversions', 'How should Git treat line endings in text files?'],
  ['term', 'Configuring the terminal emulator to use with Git Bash', 'Which terminal emulator do you want to use with your Git Bash?'],
  ['pull', 'Choose the default behavior of `git pull`', 'What should `git pull` do by default?'],
  ['cred', 'Choose a credential helper', 'Which credential helper should be configured?'],
  ['extra', 'Configuring extra options', 'Which features would you like to enable?'],
  ['exp', 'Configuring experimental options', 'These features are developed actively. Would you like to try them?'],
  ['inst', 'Installing', 'Please wait while Setup installs Git on your computer.'],
  ['fin', 'Completing the Git Setup Wizard', '']
];
// Установщик VS Code (User Setup, Inno Setup) — страницы как в настоящем, версия с сайта 12.12.2026.
const VV = '1.150.0';
const VFILE = 'VSCodeUserSetup-x64-' + VV + '.exe';
const VPAGES = [
  ['lic', 'License Agreement', 'Please read the following important information before continuing.'],
  ['vdest', 'Select Destination Location', 'Where should Visual Studio Code be installed?'],
  ['vmenu', 'Select Start Menu Folder', "Where should Setup place the program's shortcuts?"],
  ['tasks', 'Select Additional Tasks', 'Which additional tasks should be performed?'],
  ['ready', 'Ready to Install', 'Setup is now ready to begin installing Visual Studio Code on your computer.'],
  ['vinst', 'Installing', 'Please wait while Setup installs Visual Studio Code on your computer.'],
  ['vfin', 'Completing the Visual Studio Code Setup Wizard', '']
];
const V_TASKS = [['Create a desktop icon', false], ['Add "Open with Code" action to Windows Explorer file context menu', false],
  ['Add "Open with Code" action to Windows Explorer directory context menu', false], ['Register Code as an editor for supported file types', true],
  ['Add to PATH (requires shell restart)', true]];
// Что выбрано по умолчанию на страницах, где жмём просто Next.
const G_DEF = { path: 'Git from the command line and also from 3rd-party software (Recommended)', ssh: 'Use bundled OpenSSH', https: 'Use the OpenSSL library',
  eol: 'Checkout Windows-style, commit Unix-style line endings', term: 'Use MinTTY (the default terminal of MSYS2)', pull: 'Fast-forward or merge',
  cred: 'Git Credential Manager', extra: 'Enable file system caching', exp: 'Enable experimental support for pseudo consoles' };
const EDITORS = ['Use Vim (the ubiquitous text editor) as Git\u2019s default editor', 'Use Notepad as Git\u2019s default editor', 'Use Visual Studio Code as Git\u2019s default editor', 'Use Notepad++ as Git\u2019s default editor'];
function GTyped({ text, ms }) {
  const [n, setN] = useState(0);
  useEffect(() => { setN(0); const t = setInterval(() => setN((k) => (k >= text.length ? (clearInterval(t), k) : k + 1)), ms || 70); return () => clearInterval(t); }, [text, ms]);
  return <>{text.slice(0, n)}{n < text.length ? <i className="g2-caret" aria-hidden="true" /> : null}</>;
}
// Цель указателя: data-pt; когда курсор доехал — мягкая рамка (is-aim). Сам курсор один — G2Cursor едет к цели.
const Pt = ({ x, k, cls, children }) => (
  <span data-pt={k} className={(cls || '') + (x.pt === k ? ' is-aim' : '')}>{children}</span>
);
const GitLogo = ({ s }) => (
  <svg className="g2-glogo" viewBox="0 0 92 92" width={s} height={s} aria-hidden="true">
    <path d="M90.2 41.9 50.1 1.8a5.9 5.9 0 0 0-8.4 0l-8.3 8.3 10.6 10.6a7 7 0 0 1 8.9 8.9l10.2 10.2a7 7 0 1 1-4.2 4L49.4 34.3v25a7 7 0 1 1-5.8-.2V33.8a7 7 0 0 1-3.8-9.2L29.3 14.1 1.8 41.6a5.9 5.9 0 0 0 0 8.4l40.1 40.1a5.9 5.9 0 0 0 8.4 0l39.9-39.9a5.9 5.9 0 0 0 0-8.3z" fill="#F05033" />
  </svg>
);
function GWin({ title, addr, children, cls }) {
  return (
    <div className={'g2-win' + (cls ? ' ' + cls : '')}>
      <div className="g2-wbar">{addr !== undefined ? <><span className="g2-tab">{title}</span><span className="g2-addr">{addr}</span></> : <span className="g2-wt">{title}</span>}<span className="g2-wbtn" aria-hidden="true">&#8212; &#9633; &#10005;</span></div>
      <div className="g2-wbody">{children}</div>
    </div>
  );
}
function G2Body({ x }) {
  const tr = useGkTr();
  if (x.app === 'code' && x.sc !== 'code') return <V2Body x={x} />;
  const sc = x.sc || 'google';
  if (sc === 'google') return (
    <GWin title="Google" addr="google.com" cls="g2-chrome">
      <div className="g2-goo">
        <div className="g2-gword"><b style={{ color: '#4285F4' }}>G</b><b style={{ color: '#EA4335' }}>o</b><b style={{ color: '#FBBC05' }}>o</b><b style={{ color: '#4285F4' }}>g</b><b style={{ color: '#34A853' }}>l</b><b style={{ color: '#EA4335' }}>e</b></div>
        <div className="g2-gsearch">{x.q ? <GTyped text="git for windows" /> : null}</div>
        {x.res ? (
          <div className="g2-gres">
            <Pt x={x} k="res" cls="g2-gr"><small>gitforwindows.org</small><b>Git for Windows</b><span>Git for Windows focuses on offering a lightweight, native set of tools…</span></Pt>
            <span className="g2-gr is-dim"><small>git-scm.com</small><b>Git - Downloading Package</b></span>
          </div>
        ) : null}
      </div>
    </GWin>
  );
  if (sc === 'site') return (
    <GWin title="Git for Windows" addr="gitforwindows.org" cls="g2-chrome">
      <div className="g2-gfw">
        <div className="g2-gfw-top"><span className="g2-gfw-logo"><b>git</b> for windows</span><span className="g2-gfw-nav">FAQ · REPOSITORY · DISCUSSIONS</span></div>
        <div className="g2-gfw-ver">VERSION {GV}</div>
        <div className="g2-gfw-hero"><GitLogo s={92} /><div><p>We bring the awesome <b>Git</b> SCM to Windows</p>
          <span className="g2-gfw-btns"><Pt x={x} k="dl" cls="g2-gfw-b">Download</Pt><span className="g2-gfw-b">Contribute</span></span></div></div>
        {x.dl ? (
          <div className="g2-dl"><b>Downloads</b>
            <Pt x={x} k="open" cls="g2-dl-row"><span className="g2-dl-f">EXE</span><span className="g2-dl-t"><span>{GFILE}</span>{x.dl === 'done' ? <small>Open file</small> : <i className="g2-bar"><i /></i>}</span></Pt>
          </div>
        ) : null}
      </div>
      <div className="g2-gfw-more">
        {[['Git BASH', 'Git for Windows provides a BASH emulation used to run Git from the command line.'],
          ['Git GUI', 'As Windows users commonly expect graphical user interfaces, Git for Windows also provides the Git GUI.'],
          ['Shell Integration', 'Simply right-click on a folder in Windows Explorer to access the BASH or GUI.']].map(([h, t]) => <div key={h}><b>{h}</b><span>{t}</span></div>)}
      </div>
    </GWin>
  );
  if (sc === 'uac') return (
    <div className="g2-uac">
      <div className="g2-uac-h">User Account Control</div>
      <p className="g2-uac-q">Do you want to allow this app to make changes to your device?</p>
      <div className="g2-uac-app"><GitLogo s={30} /><span><b>Git for Windows</b><small>Verified publisher: Johannes Schindelin</small></span></div>
      <div className="g2-uac-b"><Pt x={x} k="yes" cls="g2-uac-btn is-yes">Yes</Pt><span className="g2-uac-btn">No</span></div>
    </div>
  );
  if (sc === 'setup') {
    const pg = GPAGES[x.pg || 0];
    return (
      <GWin title={'Git ' + GV + ' Setup'} cls="g2-setup">
        <div key={'pg' + (x.pg || 0)} className="g2-pg">
        <div className="g2-st-h"><span><b>{pg[1]}</b>{pg[2] ? <small>{pg[2]}</small> : null}</span><GitLogo s={34} /></div>
        <div className="g2-st-b">
          {pg[0] === 'info' ? <div className="g2-st-txt">GNU General Public License<br />Version 2, June 1991<br /><br />Everyone is permitted to copy and distribute verbatim copies of this license document…</div> : null}
          {pg[0] === 'dest' ? <span className="g2-st-in">C:\Program Files\Git</span> : null}
          {pg[0] === 'comp' ? <div className="g2-st-ch">{['Windows Explorer integration', 'Git LFS (Large File Support)', 'Associate .git* configuration files', 'Associate .sh files to be run with Bash'].map((t) => <span key={t}><i className="is-on" />{t}</span>)}</div> : null}
          {pg[0] === 'menu' ? <span className="g2-st-in">Git</span> : null}
          {pg[0] === 'editor' ? (
            <div className="g2-st-sel"><Pt x={x} k="sel" cls="g2-st-in is-sel">{EDITORS[x.ed || 0]}<i aria-hidden="true">&#9662;</i></Pt>
              {x.open ? <div className="g2-st-list">{EDITORS.map((t, i) => <Pt key={t} x={x} k={'ed' + i} cls={'g2-st-opt' + (i === (x.ed || 0) ? ' is-on' : '')}>{t}</Pt>)}</div> : null}
            </div>
          ) : null}
          {pg[0] === 'branch' ? (
            <div className="g2-st-ch is-radio">
              <span><i className={x.ovr ? '' : 'is-on'} />Let Git decide</span>
              <Pt x={x} k="ovr" cls=""><i className={x.ovr ? 'is-on' : ''} />Override the default branch name for new repositories</Pt>
              <span className="g2-st-in is-br">{x.ovr ? <GTyped text="main" ms={180} /> : 'main'}</span>
            </div>
          ) : null}
          {G_DEF[pg[0]] ? <div className="g2-st-ch is-radio"><span><i className="is-on" />{G_DEF[pg[0]]}</span></div> : null}
          {pg[0] === 'inst' ? <div className="g2-st-inst"><small>Extracting files…</small><i className="g2-bar is-long"><i /></i></div> : null}
          {pg[0] === 'fin' ? <div className="g2-st-ch"><b className="g2-st-fin">Setup has finished installing Git on your computer.</b><span><i />Launch Git Bash</span><span><i />View Release Notes</span></div> : null}
        </div>
        </div>
        <div className="g2-st-f"><span className="g2-st-btn">&lt; Back</span>
          {pg[0] === 'fin' ? <Pt x={x} k="finish" cls="g2-st-btn is-main">Finish</Pt>
            : pg[0] === 'inst' ? <span className="g2-st-btn is-off">Next &gt;</span>
            : <Pt x={x} k="next" cls="g2-st-btn is-main">{pg[0] === 'exp' ? 'Install' : 'Next >'}</Pt>}
          <span className="g2-st-btn">Cancel</span></div>
        <div className="g2-st-n">{(x.pg || 0) + 1} / {GPAGES.length}</div>
      </GWin>
    );
  }
  // VS Code — копия настоящего окна (тема по умолчанию Dark Modern; 12.12.2026, заказчик: «вс код не похож на вс код, сделай копию его»)
  const P_TABS = ['PROBLEMS', 'OUTPUT', 'DEBUG CONSOLE', 'TERMINAL', 'PORTS'];
  return (
    <div className={'g2-win g2-vsc' + (x.off ? ' is-off' : '')}>
      <div className="vs-title">
        <VsLogo />
        <div className="vs-menu"><Pt x={x} k="file" cls={'vs-m' + (x.file ? ' is-open' : '')}>File</Pt>{['Edit', 'Selection', 'View', 'Go', 'Run'].map((m) => <span key={m} className={'vs-m' + (['Selection', 'Go', 'Run'].indexOf(m) >= 0 ? ' is-wide' : '')}>{m}</span>)}
          {x.file ? <div className="vs-drop is-file">
            {VS_FILE.map((it, n) => it === '-' ? <i key={n} className="vs-sep" />
              : it[0] === 'Auto Save' ? <Pt key={n} x={x} k="auto" cls="vs-di"><span><b className="vs-chk">{x.auto ? <VsIco n="check" /> : null}</b>Auto Save</span></Pt>
              : it[0] === 'Open Folder...' ? <Pt key={n} x={x} k="ofold" cls="vs-di"><span><b className="vs-chk" />{it[0]}</span><small>{it[1]}</small></Pt>
              : <span key={n} className="vs-di"><span><b className="vs-chk" />{it[0]}</span>{it[1] ? <small>{it[1]}</small> : null}</span>)}
          </div> : null}
          <Pt x={x} k="menu" cls={'vs-m' + (x.menu ? ' is-open' : '')}>Terminal</Pt><span className="vs-m">Help</span><span className="vs-m is-narrow">&middot;&middot;&middot;</span>
          {x.menu ? <div className="vs-drop">
            <Pt x={x} k="new" cls="vs-di"><span>New Terminal</span><small>Ctrl+Shift+`</small></Pt>
            <span className="vs-di"><span>Split Terminal</span><small>Ctrl+Shift+5</small></span>
            <i className="vs-sep" />
            <span className="vs-di"><span>Run Task...</span></span>
            <span className="vs-di"><span>Run Build Task...</span><small>Ctrl+Shift+B</small></span>
            <span className="vs-di is-off"><span>Run Active File</span></span>
            <i className="vs-sep" />
            <span className="vs-di"><span>Configure Tasks...</span></span>
          </div> : null}
        </div>
        <div className="vs-cc"><VsIco n="search" /><span>{x.folder ? 'sayt' : 'Search'}</span></div>
        <div className="vs-wb"><span>&#8212;</span><span>&#9633;</span><Pt x={x} k="close" cls="vs-wbx">&#10005;</Pt></div>
      </div>
      <div className="vs-main">
        <div className="vs-act">
          <i className={x.folder ? 'is-on' : ''}><VsIco n="files" /></i><i><VsIco n="search" /></i><i><VsIco n="git" /></i><i><VsIco n="run" /></i><i className={x.ext ? 'is-on' : ''}><Pt x={x} k="extico" cls="vs-ai"><VsIco n="ext" /></Pt></i>
          <span className="vs-act-sp" /><i><VsIco n="user" /></i><i><VsIco n="gear" /></i>
        </div>
        {x.ext ? <VsExtPanel x={x} /> : x.folder ? <VsExplorer x={x} /> : null}
        <div className="vs-work">
          {x.tab ? <VsEditor x={x} /> : <div className={'vs-empty' + (x.panel ? ' is-short' : '')}>
            <VsLogo />
            <div className="vs-keys">
              {[['Show All Commands', 'Ctrl + Shift + P'], ['Open File', 'Ctrl + O'], ['Open Folder', 'Ctrl + K  Ctrl + O'], ['Open Recent', 'Ctrl + R']].map(([a, b]) => <div key={a}><span>{a}</span><span>{b.split('  ').map((g, n) => <b key={n}>{g.split(' + ').map((k, m) => <kbd key={m}>{k}</kbd>)}</b>)}</span></div>)}
            </div>
          </div>}
          {x.panel ? (
            <div className="vs-panel">
              <div className="vs-ph">
                {P_TABS.map((t) => <span key={t} className={'vs-pt' + (t === 'TERMINAL' ? ' is-on' : ' is-sm') + (t === 'DEBUG CONSOLE' || t === 'PORTS' ? ' is-wide' : '')}>{t}</span>)}<span className="vs-pt vs-pt-more">&middot;&middot;&middot;</span>
                <span className="vs-ph-sp" />
                <span className="vs-tname"><VsIco n="term" />{x.bash ? 'bash' : 'powershell'}</span>
                <span className="vs-plus"><Pt x={x} k="plus" cls="vs-plus-b">+</Pt><Pt x={x} k="arrow" cls="vs-arr">&#8964;</Pt></span>
                <span className="vs-pb is-wide"><VsIco n="trash" /></span><span className="vs-pb">&middot;&middot;&middot;</span><span className="vs-pb">&#8963;</span><span className="vs-pb">&#10005;</span>
                {x.list ? <div className="vs-list">
                  {['PowerShell', 'Git Bash', 'Command Prompt', 'JavaScript Debug Terminal'].map((t) => <Pt key={t} x={x} k={t === 'Git Bash' ? 'bash' : t} cls="vs-di"><span>{t}</span></Pt>)}
                  <i className="vs-sep" />
                  <span className="vs-di"><span>Split Terminal</span></span>
                  <span className="vs-di"><span>Configure Terminal Settings</span></span>
                  <Pt x={x} k="sdp" cls="vs-di"><span>Select Default Profile</span></Pt>
                </div> : null}
              </div>
              <VsTermBody x={x} />
            </div>
          ) : null}
        </div>
      </div>
      {x.qp ? <div className="vs-qp"><div className="vs-qp-in">Select your default terminal profile</div>
        {['PowerShell', 'Git Bash', 'Command Prompt', 'JavaScript Debug Terminal'].map((t) => <Pt key={t} x={x} k={t === 'Git Bash' ? 'qbash' : 'q:' + t} cls={'vs-qp-it' + (t === 'PowerShell' ? ' is-cur' : '')}><VsIco n="term" /><span>{t}</span>{t === 'PowerShell' ? <small>default</small> : null}</Pt>)}
      </div> : null}
      {x.dlg ? <WinFolderDlg x={x} /> : null}
      {x.trust ? <VsTrust x={x} /> : null}
      {x.prev ? <div className={'vs-prev' + (x.prev === 'full' ? ' is-full' : '')}><GWin title="Document" addr="127.0.0.1:5500/index.html" cls="g2-chrome"><div key={x.ptext || 's'} className={'vs-site' + (x.ptext ? ' is-reload' : '')}><h1>{tr(x.ptext || 'Salom!')}</h1></div></GWin></div> : null}
      <div className="vs-status"><span className="vs-remote">&gt;&lt;</span><span>&#8855; 0 &#9888; 0</span><span className="vs-st-sp" />{x.live ? <Pt x={x} k="golive" cls={'vs-golive' + (x.inst === true && !x.folder ? ' is-new' : '')}><VsIco n={x.served ? 'stop' : 'radio'} />{x.served ? 'Port : 5500' : 'Go Live'}</Pt> : null}<span className="vs-bell"><VsIco n="bell" /></span></div>
    </div>
  );
}
// Значки VS Code (по мотивам codicons) — простые линии.
function VsIco({ n }) {
  const d = {
    files: <><path d="M8 3.5h5.2l3.3 3.3V15a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1z" /><path d="M13 3.5V7h3.5" /><path d="M4.5 6.5V17a1 1 0 0 0 1 1H13" /></>,
    search: <><circle cx="11.5" cy="8.5" r="5" /><path d="M8 12l-4.5 4.5" /></>,
    git: <><circle cx="6" cy="4.5" r="1.8" /><circle cx="6" cy="15.5" r="1.8" /><circle cx="14" cy="6.5" r="1.8" /><path d="M6 6.3v7.4" /><path d="M14 8.3c0 3.5-8 2.5-8 5.4" /></>,
    run: <><path d="M8.5 3.5l8 5.5-8 5.5z" /><circle cx="5.5" cy="14.5" r="2.4" /><path d="M5.5 12.1v-1.3M3.1 14.5H2M8 14.5h1M3.7 16.6l-.9.9M7.3 16.6l.9.9" /></>,
    ext: <><rect x="3" y="7.5" width="5" height="5" /><rect x="3" y="12.5" width="5" height="5" /><rect x="8" y="12.5" width="5" height="5" /><rect x="11.5" y="3" width="5" height="5" transform="rotate(0)" /></>,
    user: <><circle cx="10" cy="7" r="3.5" /><path d="M3.5 17c1-3.5 4-5 6.5-5s5.5 1.5 6.5 5" /></>,
    gear: <><path d="M15.24 8.03L17.84 8.41L17.84 11.59L15.24 11.97L15.10 12.31L16.67 14.42L14.42 16.67L12.31 15.10L11.97 15.24L11.59 17.84L8.41 17.84L8.03 15.24L7.69 15.10L5.58 16.67L3.33 14.42L4.90 12.31L4.76 11.97L2.16 11.59L2.16 8.41L4.76 8.03L4.90 7.69L3.33 5.58L5.58 3.33L7.69 4.90L8.03 4.76L8.41 2.16L11.59 2.16L11.97 4.76L12.31 4.90L14.42 3.33L16.67 5.58L15.10 7.69Z" /><circle cx="10" cy="10" r="2.3" /></>,
    term: <><path d="M3 5l5 5-5 5" /><path d="M10 15h7" /></>,
    bell: <><path d="M5 14V9a5 5 0 0 1 10 0v5l1.5 1.5h-13z" /><path d="M8.5 17.5a1.5 1.5 0 0 0 3 0" /></>,
    check: <><path d="M4.5 10.5l3.5 3.5 7.5-8" /></>,
    radio: <><circle cx="10" cy="10" r="1.6" /><path d="M6.6 6.6a4.8 4.8 0 0 0 0 6.8M13.4 6.6a4.8 4.8 0 0 1 0 6.8M4.2 4.2a8.2 8.2 0 0 0 0 11.6M15.8 4.2a8.2 8.2 0 0 1 0 11.6" /></>,
    stop: <><circle cx="10" cy="10" r="6.5" /><path d="M5.4 14.6l9.2-9.2" /></>,
    wrench: <><path d="M12.5 3.5a3.5 3.5 0 0 0-3.2 4.9L3.8 13.9a1.4 1.4 0 0 0 2 2l5.5-5.5a3.5 3.5 0 0 0 4.9-3.2l-2 2-2-.5-.5-2z" /></>,
    newfile: <><path d="M11.5 16H5.5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5l3.5 3.5V10" /><path d="M10.5 3v3.5H14" /><path d="M14.5 12v6M11.5 15h6" /></>,
    newdir: <><path d="M10.5 16H3.5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h4l1.5 1.8h7a1 1 0 0 1 1 1V10" /><path d="M14.5 12v6M11.5 15h6" /></>,
    refresh: <><path d="M15.5 10a5.5 5.5 0 1 1-1.6-3.9" /><path d="M14.5 2.5v4h-4" /></>,
    collapse: <><path d="M6.5 3.5h9a1 1 0 0 1 1 1v9" /><rect x="3.5" y="6.5" width="10" height="10" rx="1" /><path d="M6 11.5h5" /></>,
    shield: <><path d="M10 2.5l6 2.5v4.5c0 4-2.7 6.7-6 8-3.3-1.3-6-4-6-8V5z" /></>,
    trash: <><path d="M4 6h12M8 6V4h4v2M6 6l1 11h6l1-11" /></>,
  }[n];
  return <svg className="vs-ico" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">{d}</svg>;
}
function VsLogo() {
  return (
    <svg className="vs-logo" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M17.5 2.2L23 4.8v14.4l-5.5 2.6L7.6 12.9 3.4 16.1 1 14.9V9.1l2.4-1.2 4.2 3.2z" fill="#0065A9" />
      <path d="M17.5 2.2L7.6 11.1 3.4 7.9 1 9.1v5.8l2.4 1.2 4.2-3.2 9.9 8.9L23 19.2V4.8z" fill="#007ACC" />
      <path d="M17.5 21.8l-9.9-8.9L17.5 5.8z" fill="#1F9CF0" />
    </svg>
  );
}
// Панель Extensions: поиск live server и установка (12.12.2026: «как добавить live server и сказать зачем он»).
function VsExtPanel({ x }) {
  return (
    <div className="vs-side is-on vs-extp">
      <div className="vs-sh"><span>EXTENSIONS</span><span>&middot;&middot;&middot;</span></div>
      <div className="vs-ext-q">{x.eq ? <GTyped text="live server" /> : <span className="vs-ph">Search Extensions in Marketplace</span>}</div>
      {x.eres ? <div className="vs-ext-list">
        <div className="vs-ext is-sel"><b className="vs-ext-ic"><VsIco n="radio" /></b>
          <span className="vs-ext-t"><b>Live Server</b><small>Launch a development local Server with live reload feature for static &amp; dynamic pages</small>
            <span className="vs-ext-f"><em>Ritwick Dey</em>{x.inst === true ? <span className="vs-ext-g"><VsIco n="gear" /></span> : <Pt x={x} k="inst" cls={'vs-ext-b' + (x.inst === 'run' ? ' is-run' : '')}>{x.inst === 'run' ? 'Installing' : 'Install'}</Pt>}</span></span></div>
        <div className="vs-ext"><b className="vs-ext-ic is-dim"><VsIco n="radio" /></b>
          <span className="vs-ext-t"><b>Live Preview</b><small>Hosts a local server in your workspace for you to preview your webpages on.</small>
            <span className="vs-ext-f"><em>Microsoft</em><span className="vs-ext-b">Install</span></span></span></div>
      </div> : null}
    </div>
  );
}
// Explorer с открытой папкой sayt (12.12.2026: «как создавать папку и файлы в VS Code»).
const FileIco = ({ name }) => /\.css$/.test(name) ? <b className="vs-fi is-css">#</b> : <b className="vs-fi is-html">&lt;&gt;</b>;
// Терминал в панели VS Code (12.12.2026: «страшные сообщения», Git Bash по умолчанию, терминал в папке проекта).
// x.bash — Git Bash (иначе PowerShell); x.tcwd — папка ('~' или '~/Desktop/sayt'); x.cmd — команда (true — git --version),
// x.out — ответ (true — версия Git или строки); PowerShell: x.pcmd — команда, x.pout — 'err' (Git не найден) или 'ok'.
const PS_ERR = ["git : The term 'git' is not recognized as the name of a cmdlet, function, script file, or operable program. Check the spelling of the name, or if a path was included, verify that the path is correct and try again.",
  'At line:1 char:1', '+ git --version', '+ ~~~', '    + CategoryInfo          : ObjectNotFound: (git:String) [], CommandNotFoundException', '    + FullyQualifiedErrorId : CommandNotFoundException'];
const GIT_V = 'git version 2.56.1.windows.2';
const BashP = ({ p }) => <div><span className="g2-c-u">kodi@PC</span> <span className="g2-c-m">MINGW64</span> <span className="g2-c-p">{p}</span></div>;
function VsTermBody({ x }) {
  const tcwd = x.tcwd || '~';
  const wcwd = 'C:\\Users\\kodi' + (tcwd === '~' ? '' : tcwd.slice(1).split('/').join('\\'));
  const cmdT = x.cmd === true ? 'git --version' : x.cmd;
  const outL = x.out === true ? [GIT_V] : x.out || [];
  return (
    <div className="vs-tb">
      {x.bash ? <>
        <BashP p={tcwd} />
        <div>$ {x.cmd ? <GTyped key={cmdT} text={cmdT} /> : <i className="g2-caret" />}</div>
        {x.out ? <>{outL.map((t, i) => <div key={i}>{t}</div>)}<BashP p={tcwd} /><div>$ <i className="g2-caret" /></div></> : null}
      </> : <>
        <div>PS {wcwd}&gt; {x.pcmd ? <GTyped key={x.pcmd + (x.pn || 0)} text={x.pcmd} /> : <i className="g2-caret" />}</div>
        {x.pout ? <>{x.pout === 'err' ? PS_ERR.map((t, i) => <div key={i} className="g2-c-err">{t}</div>) : <div>{GIT_V}</div>}<div>PS {wcwd}&gt; <i className="g2-caret" /></div></> : null}
      </>}
    </div>
  );
}
// Рабочий стол Windows с ярлыком VS Code — пока окно закрыто (ярлык поставили галочкой при установке).
const WinDesk = ({ x }) => (
  <div className="w2-desk"><Pt x={x} k="dicon" cls="w2-dicon"><span className="w2-dlogo"><VsLogo /></span><small>Visual Studio Code</small></Pt>
    <span className="w2-dicon is-dim"><b className="w2-dir" /><small>maktab</small></span><span className="w2-dicon is-dim"><b className="w2-dir" /><small>musiqa</small></span>
    <span className="w2-dicon is-dim"><b className="w2-dir" /><small>sayt</small></span></div>
);
function VsExplorer({ x }) {
  const files = x.files || [];
  return (
    <div className="vs-side is-on">
      <div className="vs-sh"><span>EXPLORER</span><span>&middot;&middot;&middot;</span></div>
      <div className="vs-sec"><span className="vs-sec-n">&#8964; SAYT</span>
        <span className="vs-sec-b"><Pt x={x} k="nf" cls="vs-sb"><VsIco n="newfile" /></Pt><span className="vs-sb"><VsIco n="newdir" /></span><span className="vs-sb"><VsIco n="refresh" /></span><span className="vs-sb"><VsIco n="collapse" /></span></span></div>
      <div className="vs-tree">
        {(x.dirs || []).map((d) => <span key={d} className="vs-tf is-dir"><i className="vs-chev">&rsaquo;</i>{d}</span>)}
        {files.map((f) => <Pt key={f} x={x} k={'f:' + f} cls={'vs-tf' + (x.tab === f ? ' is-sel' : '')}><FileIco name={f} />{f}</Pt>)}
        {x.nin ? <span className="vs-tf is-in"><FileIco name={x.nin} /><span className="vs-nin"><GTyped key={x.nin} text={x.nin} ms={80} /></span></span> : null}
      </div>
    </div>
  );
}
// Код файлов. HTML — заготовка Emmet по «!» (12.12.2026, заказчик: «не от руки, а от !»): x.em 'bang' — напечатан «!» и подсказка,
// 'full' — заготовка развёрнута; x.h1 — заголовок в body, x.link — строка link; CSS — x.cl строк.
const EM_L = ['<!DOCTYPE html>', '<html lang="en">', '<head>', '    <meta charset="UTF-8">', '    <meta name="viewport" content="width=device-width, initial-scale=1.0">',
  '    <title>Document</title>', '</head>', '<body>', '    ', '</body>', '</html>'];
const LINK_L = '    <link rel="stylesheet" href="style.css">';
const CSS_L = ['h1 {', '  color: orange;', '}'];
function vsLines(name, x) {
  if (/\.css$/.test(name)) return { lines: CSS_L.slice(0, x.cl || 0), cur: (x.cl || 0) - 1, css: true };
  if (x.em === 'bang') return { lines: ['!'], cur: 0, css: false };
  if (x.em !== 'full') return { lines: [], cur: -1, css: false };
  const ls = EM_L.slice();
  if (x.h1) ls[8] = '    <h1>' + (x.h1t || 'Salom!') + '</h1>';
  if (x.link) ls.splice(6, 0, LINK_L);
  return { lines: ls, cur: x.h1t ? (x.link ? 9 : 8) : x.link ? 6 : 8, css: false };
}
function htmlToks(t) {
  const out = []; const re = /(<!?\/?)([A-Za-z]+)|(\s[a-z-]+)(=)("[^"]*"?)|(\s[a-z]+)(?=[\s>]|$)|(\/?>)|([^<>]+)/g; let m;
  while ((m = re.exec(t))) {
    if (m[1] !== undefined) out.push(['t-p', m[1]], ['t-t', m[2]]);
    else if (m[3]) out.push(['t-a', m[3]], ['t-x', m[4]], ['t-s', m[5]]);
    else if (m[6]) out.push(['t-a', m[6]]);
    else if (m[7]) out.push(['t-p', m[7]]);
    else out.push(['t-x', m[8]]);
  }
  return out;
}
function cssToks(t) {
  const m = /^(\s*)([a-z-]+)(:?)(\s*)([^;]*)(;?)$/.exec(t);
  if (/\{|^\}/.test(t) || !m || !m[3]) return t.split(/([{}])/).filter(Boolean).map((p) => [/[{}]/.test(p) ? 't-x' : 't-sel', p]);
  return [['t-x', m[1]], ['t-a', m[2]], ['t-x', m[3] + m[4]], ['t-v', m[5]], ['t-x', m[6]]];
}
// Строка, которая печатается: буквы появляются по одной, подсветка — по уже напечатанному.
function TypeRow({ text, css }) {
  const [n, setN] = useState(0);
  useEffect(() => { setN(0); const t = setInterval(() => setN((k) => (k >= text.length ? (clearInterval(t), k) : k + 2)), 28); return () => clearInterval(t); }, [text]);
  const part = text.slice(0, n);
  return <>{(css ? cssToks(part) : htmlToks(part)).map(([c, v], i) => <span key={i} className={c}>{v}</span>)}<i className="g2-caret" /></>;
}
function VsEditor({ x }) {
  const tr = useGkTr();
  const name = x.tab;
  const tabs = x.tabs || [name];
  const { lines, cur, css } = vsLines(name, x);
  const rows = lines.length ? lines : [''];
  return (
    <div className="vs-ed">
      <div className="vs-tabs">{tabs.map((t) => <Pt key={t} x={x} k={'tab:' + t} cls={'vs-tab' + (t === name ? ' is-on' : '')}><FileIco name={t} />{t}<i>&#10005;</i></Pt>)}</div>
      <div className="vs-crumb">sayt &rsaquo; <FileIco name={name} />{name}</div>
      <div className="vs-code" key={name}>
        {rows.map((l, i) => <div key={i + l} className={(i === Math.max(cur, 0) ? 'is-cur' : '') + (x.link && !x.h1t && !css && i === 6 ? ' is-new' : '') + (x.em === 'full' && !x.h1 && !css && x.emNew ? ' is-new' : '')}><i>{i + 1}</i>
          <span>{i === cur && x.typing ? <TypeRow text={tr(l)} css={css} /> : (css ? cssToks(l) : htmlToks(tr(l))).map(([c, v], k) => <span key={k} className={c}>{v}</span>)}{!lines.length || (i === cur && !x.typing) ? <i className="g2-caret" /> : null}</span></div>)}
        {x.sug ? <div className="vs-sug"><Pt x={x} k="sug" cls="vs-sg is-on"><b className="vs-sg-i"><VsIco n="wrench" /></b><span><b>!</b></span><small>Emmet Abbreviation</small></Pt>
          <span className="vs-sg"><b className="vs-sg-i"><VsIco n="wrench" /></b><span>!!!</span><small>Emmet Abbreviation</small></span></div> : null}
      </div>
    </div>
  );
}
// Окно Windows «Select Folder» (Windows 11, светлое, как у настоящего).
function WinFolderDlg({ x }) {
  const desk = x.wdir === 'desk';
  const dirs = desk ? ['maktab', 'musiqa'] : ['Desktop', 'Documents', 'Downloads', 'Pictures'];
  return (
    <div className="w2-back"><div className="w2-dlg">
      <div className="w2-t"><VsLogo /><span>Select Folder</span><i>&#10005;</i></div>
      <div className="w2-bar"><span className="w2-nav">&larr; &rarr; &uarr;</span><span className="w2-addr">{desk ? <>&rsaquo; Desktop</> : <>This PC &rsaquo; Local Disk (C:) &rsaquo; Users &rsaquo; kodi</>}</span><span className="w2-find">{desk ? 'Search Desktop' : 'Search kodi'}</span></div>
      <div className="w2-tools"><span>Organize &#8964;</span><Pt x={x} k="newf" cls="w2-nf"><VsIco n="newdir" />New folder</Pt></div>
      <div className="w2-main">
        <div className="w2-left">{['Home', 'Desktop', 'Downloads', 'Documents', 'Pictures', 'This PC'].map((t) => t === 'Desktop'
          ? <Pt key={t} x={x} k="wdesk" cls={'w2-lk' + (desk ? ' is-on' : '')}><b className="w2-dir is-desk" />{t}</Pt>
          : <span key={t} className={'w2-lk' + (t === 'This PC' ? ' is-gap' : '')}>{t}</span>)}</div>
        <div className="w2-list">
          <div className="w2-h"><span>Name</span><span>Date modified</span></div>
          {dirs.map((d) => <div key={d} className="w2-r"><b className="w2-dir" /><span>{d}</span><small>12.12.2026 9:14</small></div>)}
          {x.newf ? <Pt x={x} k="sayt" cls={'w2-r is-new' + (x.newf === 'done' ? ' is-sel' : '')}><b className="w2-dir" />{x.newf === 'type' ? <span className="w2-ren"><GTyped text="sayt" ms={110} /></span> : <span>{x.newf === 'new' ? 'New folder' : 'sayt'}</span>}<small>12.12.2026 10:02</small></Pt> : null}
        </div>
      </div>
      <div className="w2-foot"><span>Folder:</span><span className="w2-in">{x.newf === 'done' ? 'sayt' : ''}</span><Pt x={x} k="self" cls="w2-btn is-main">Select Folder</Pt><span className="w2-btn">Cancel</span></div>
    </div></div>
  );
}
function VsTrust({ x }) {
  return (
    <div className="vs-tback"><div className="vs-trust">
      <div className="vs-tr-h"><span className="vs-tr-i"><VsIco n="shield" /></span><b>Do you trust the authors of the files in this folder?</b></div>
      <p>Code provides features that may automatically execute files in this folder.</p>
      <span className="vs-tr-c"><i className="is-on" />Trust the authors of all files in the parent folder 'Desktop'</span>
      <div className="vs-tr-f"><Pt x={x} k="trust" cls="vs-tr-b is-main">Yes, I trust the authors</Pt><span className="vs-tr-b">No, I don't trust the authors</span></div>
    </div></div>
  );
}
// Меню File настоящего VS Code (Windows).
const VS_FILE = [['New Text File', 'Ctrl+N'], ['New File...', 'Ctrl+Alt+Win+N'], ['New Window', 'Ctrl+Shift+N'], '-',
  ['Open File...', 'Ctrl+O'], ['Open Folder...', 'Ctrl+K Ctrl+O'], ['Open Recent'], '-',
  ['Save', 'Ctrl+S'], ['Save As...', 'Ctrl+Shift+S'], ['Save All', 'Ctrl+K S'], '-',
  ['Auto Save'], ['Preferences'], '-', ['Revert File'], ['Close Editor', 'Ctrl+F4'], ['Close Window', 'Alt+F4'], '-', ['Exit']];
// Показ установки VS Code: Google, сайт code.visualstudio.com, установщик.
function V2Body({ x }) {
  const sc = x.sc || 'google';
  if (sc === 'google') return (
    <GWin title="Google" addr="google.com" cls="g2-chrome">
      <div className="g2-goo">
        <div className="g2-gword"><b style={{ color: '#4285F4' }}>G</b><b style={{ color: '#EA4335' }}>o</b><b style={{ color: '#FBBC05' }}>o</b><b style={{ color: '#4285F4' }}>g</b><b style={{ color: '#34A853' }}>l</b><b style={{ color: '#EA4335' }}>e</b></div>
        <div className="g2-gsearch">{x.q ? <GTyped text="vs code" /> : null}</div>
        {x.res ? (
          <div className="g2-gres">
            <Pt x={x} k="res" cls="g2-gr"><small>code.visualstudio.com</small><b>Visual Studio Code - Build what comes next</b><span>Visual Studio Code is a free code editor that runs on Windows, macOS and Linux…</span></Pt>
            <span className="g2-gr is-dim"><small>code.visualstudio.com › download</small><b>Download Visual Studio Code - Mac, Linux, Windows</b></span>
          </div>
        ) : null}
      </div>
    </GWin>
  );
  if (sc === 'site') return (
    <GWin title="Visual Studio Code - Build what comes next" addr="code.visualstudio.com" cls="g2-chrome">
      <div className="v2-site">
        <div className="v2-top"><VsLogo /><span>Features</span><span>Release notes</span><span>Blog</span><span>Resources</span><i className="v2-sp" /><VsIco n="search" />
          <Pt x={x} k="vdl" cls="v2-dlb">Download for Windows<i>&#8964;</i></Pt></div>
        <div className="v2-hero"><h1>Visual Studio Code</h1>
          <p><b>Code</b> with precision, <b>collaborate</b> with or <b>orchestrate</b> a team of agents, and <b>continue</b> your work wherever you are.</p>
          <div className="v2-shot"><i /><i /><i /><i /><i /></div>
        </div>
        {x.dl ? (
          <div className="g2-dl"><b>Downloads</b>
            <Pt x={x} k="open" cls="g2-dl-row"><span className="g2-dl-f">EXE</span><span className="g2-dl-t"><span>{VFILE}</span>{x.dl === 'done' ? <small>Open file</small> : <i className="g2-bar"><i /></i>}</span></Pt>
          </div>
        ) : null}
      </div>
    </GWin>
  );
  const pg = VPAGES[x.pg || 0];
  const tasks = V_TASKS.map(([t, on], i) => [t, i === 0 ? !!x.desk : on]);
  return (
    <GWin title="Setup - Microsoft Visual Studio Code (User)" cls="g2-setup">
      <div key={'pg' + (x.pg || 0)} className="g2-pg">
      <div className="g2-st-h"><span><b>{pg[1]}</b>{pg[2] ? <small>{pg[2]}</small> : null}</span><VsLogo /></div>
      <div className="g2-st-b">
        {pg[0] === 'lic' ? <>
          <div className="g2-st-txt">MICROSOFT SOFTWARE LICENSE TERMS<br />MICROSOFT VISUAL STUDIO CODE<br /><br />These license terms are an agreement between you and Microsoft Corporation…</div>
          <div className="g2-st-ch is-radio v2-acc"><Pt x={x} k="acc" cls=""><i className={x.acc ? 'is-on' : ''} />I accept the agreement</Pt><span><i className={x.acc ? '' : 'is-on'} />I do not accept the agreement</span></div>
        </> : null}
        {pg[0] === 'vdest' ? <span className="g2-st-in">C:\Users\kodi\AppData\Local\Programs\Microsoft VS Code</span> : null}
        {pg[0] === 'vmenu' ? <span className="g2-st-in">Visual Studio Code</span> : null}
        {pg[0] === 'tasks' ? <div className="g2-st-ch">{tasks.map(([t, on], i) => i === 0
          ? <Pt key={t} x={x} k="desk" cls=""><i className={on ? 'is-on' : ''} />{t}</Pt>
          : <span key={t} className={t.indexOf('PATH') >= 0 && x.path ? 'v2-hl' : ''}><i className={on ? 'is-on' : ''} />{t}</span>)}</div> : null}
        {pg[0] === 'ready' ? <div className="g2-st-txt">Additional tasks:<br />{x.desk ? <>&nbsp;&nbsp;Create a desktop icon<br /></> : null}&nbsp;&nbsp;Register Code as an editor for supported file types<br />&nbsp;&nbsp;Add to PATH (requires shell restart)</div> : null}
        {pg[0] === 'vinst' ? <div className="g2-st-inst"><small>Extracting files…</small><i className="g2-bar is-long"><i /></i></div> : null}
        {pg[0] === 'vfin' ? <div className="g2-st-ch"><b className="g2-st-fin">Setup has finished installing Visual Studio Code on your computer.</b><span><i className="is-on" />Launch Visual Studio Code</span></div> : null}
      </div>
      </div>
      <div className="g2-st-f"><span className="g2-st-btn">&lt; Back</span>
        {pg[0] === 'vfin' ? <Pt x={x} k="finish" cls="g2-st-btn is-main">Finish</Pt>
          : pg[0] === 'vinst' || (pg[0] === 'lic' && !x.acc) ? <span className={'g2-st-btn is-off' + (pg[0] === 'lic' ? ' is-main' : '')}>Next &gt;</span>
          : <Pt x={x} k="next" cls="g2-st-btn is-main">{pg[0] === 'ready' ? 'Install' : 'Next >'}</Pt>}
        <span className="g2-st-btn">Cancel</span></div>
      <div className="g2-st-n">{(x.pg || 0) + 1} / {VPAGES.length}</div>
    </GWin>
  );
}
// Сцена показа: окно входит с анимацией (ключ — sc), курсор плавно едет к [data-pt] и «нажимает» с кружком-отзвуком.
function GInstallScene({ x }) {
  const ref = useRef(null);
  const inRef = useRef(null);
  const [pos, setPos] = useState(null);
  const sc = x.sc || 'google';
  // Окно — во всё свободное место сцены (12.12.2026, заказчик: «почему ты его уменьшаешь, оставляешь большое пространство»):
  // холст окна W0×H0 в «пикселях окна» увеличивается zoom'ом до размеров сцены; масштаб один на весь показ.
  const fit = () => {
    const st = ref.current, el = inRef.current; if (!st || !el) return;
    const SW = st.clientWidth, SH = st.clientHeight; if (!SW || !SH) return;
    const wMin = SW < 700 ? 360 : 600, hMin = SW < 700 ? 420 : 380;
    const z = Math.max(0.6, Math.min(SW / wMin, SH / hMin, 1.9));
    const W0 = Math.min(SW / z, wMin * 1.7), H0 = SH / z;
    el.style.zoom = String(z); el.style.width = W0 + 'px'; el.style.height = H0 + 'px'; el.setAttribute('data-narrow', W0 < 560 ? '1' : '0'); el.setAttribute('data-mid', W0 >= 560 && W0 < 900 ? '1' : '0');
  };
  useLayoutEffect(() => { fit(); });
  useEffect(() => {
    if (typeof ResizeObserver === 'undefined' || !ref.current) return undefined;
    const ro = new ResizeObserver(() => { fit(); measure(); }); ro.observe(ref.current);
    return () => ro.disconnect();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const measure = () => {
    const st = ref.current; if (!st) return;
    const el = x.pt ? st.querySelector('[data-pt="' + x.pt + '"]') : null;
    const R = st.getBoundingClientRect(); if (!R.width) return;
    const k = st.offsetWidth / R.width;
    if (!el) { setPos((p) => p || { l: st.offsetWidth * 0.82, t: st.offsetHeight * 0.9 }); return; }
    const r = el.getBoundingClientRect();
    setPos({ l: (r.left - R.left + Math.min(r.width * 0.62, r.width - 10)) * k, t: (r.top - R.top + r.height * 0.62) * k });
  };
  useLayoutEffect(() => { measure(); const t1 = setTimeout(measure, 90), t2 = setTimeout(measure, 320); return () => { clearTimeout(t1); clearTimeout(t2); }; },
    [x.pt, sc, x.pg, x.open, x.menu, x.list, x.dl, x.panel, x.res, x.file, x.dlg, x.wdir, x.newf, x.trust, x.folder, x.tab, x.nin, x.em, x.sug, x.cl, x.link, x.prev, x.ext, x.eres, x.inst, x.live, x.served, x.off, x.qp, x.bash, x.pout, x.out]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { const f = () => measure(); window.addEventListener('resize', f); return () => window.removeEventListener('resize', f); });
  return (
    <div className="g2-stage" ref={ref}>
      <div className="g2-fit" ref={inRef}><div key={sc} className={'g2-in is-' + sc}><G2Body x={x} />{x.off ? <WinDesk x={x} /> : null}</div></div>
      {pos ? <i className={'g2-cur' + (x.press ? ' is-press' : '')} style={{ left: pos.l + 'px', top: pos.t + 'px' }} aria-hidden="true" /> : null}
      {pos && x.pc ? <i key={'c' + x.pc} className="g2-click" style={{ left: pos.l + 'px', top: pos.t + 'px' }} aria-hidden="true" /> : null}
    </div>
  );
}
// Шаги показа: { say } — реплика, { act } — изменение сцены; между репликами не дольше ~5 с тишины.
const g2st = (o, wait) => ({ act: (term, x) => Object.assign(x, { press: false }, o), wait: wait || 600, g2: o.pt ? 'go' : 'st' });
const g2press = (wait) => ({ act: (term, x) => { x.press = true; x.pc = (x.pc || 0) + 1; }, wait: wait || 750, g2: 'press' });
// 14.12.2026 (ужатие речи, docs/resheniya-git/ujatie-rechi.md): в долгих показах «как на видео» паузы указателя короче.
// Шаг, который ведёт указатель (pt), ждёт не меньше 700 мс — указатель доезжает за 0,62 с; короткие паузы не удлиняются.
const g2fast = (arr, k) => arr.map((st) => (st && st.g2 ? Object.assign({}, st, { wait: Math.min(st.wait, Math.max(st.g2 === 'go' ? 700 : st.g2 === 'press' ? 500 : 420, Math.round(st.wait * k))) }) : st));
const S0_END = { sc: 'code', panel: true, bash: true, cmd: true, out: true, live: true };
const SV_END = { app: 'code', sc: 'code' };
const SV_SCRIPT = [
  { say: 0 },
  g2st({ app: 'code', sc: 'google', q: true }, 300), g2st({ res: true, pt: 'res' }, 1300),
  { say: 1, pose: 'point' }, g2press(), g2st({ sc: 'site', pt: 'vdl' }, 500),
  { say: 2, pose: 'point' }, g2press(), g2st({ dl: 'run', pt: null }, 400), g2st({ dl: 'done', pt: 'open' }, 2400),
  { say: 3 }, g2press(), g2st({ sc: 'setup', pg: 0, pt: 'acc' }, 600),
  { say: 4, pose: 'point' }, g2press(), g2st({ acc: true, pt: 'next' }, 700), g2press(), g2st({ pg: 1 }, 600), g2press(400), g2st({ pg: 2 }, 600), g2press(400), g2st({ pg: 3, pt: 'desk' }, 700),
  { say: 5, pose: 'point' }, g2press(), g2st({ desk: true, path: true, pt: 'next' }, 1200), g2press(), g2st({ pg: 4 }, 800), g2press(),
  g2st({ pg: 5, pt: null }, 300),
  { say: 6 }, g2st({ pg: 6, pt: 'finish' }, 900), g2press(), g2st({ sc: 'code', pt: null }, 900),
  { say: 7, pose: 'smile' }
];
const SVS_END = { app: 'code', sc: 'code', auto: true, file: false, ext: true, eq: true, eres: true, inst: true, live: true, pt: null };
const SVS_SCRIPT = [
  { say: 0 },
  g2st({ app: 'code', sc: 'code', pt: 'file' }, 900),
  { say: 1, pose: 'point' }, g2press(), g2st({ file: true, pt: 'auto' }, 900), g2press(), g2st({ auto: true, pt: null }, 1400), g2st({ file: false }, 400),
  { say: 2, pose: 'smile' }, g2st({ pt: 'extico' }, 800),
  { say: 3, pose: 'point' }, g2press(), g2st({ ext: true, pt: null }, 500), g2st({ eq: true }, 1100), g2st({ eres: true, pt: 'inst' }, 900),
  { say: 4, pose: 'point' }, g2press(), g2st({ inst: 'run', pt: null }, 1300), g2st({ inst: true, live: true, pt: 'golive' }, 900),
  { say: 5, pose: 'smile' }
];
const SVF_END = { app: 'code', sc: 'code', auto: true, live: true, served: true, h1t: 'Salom, dunyo!', ptext: 'Salom, dunyo!', folder: true, files: ['index.html', 'style.css'], dirs: ['rasmlar'], tabs: ['index.html', 'style.css'], tab: 'index.html', em: 'full', h1: true, cl: 3, link: true, prev: 'side', typing: false, pt: null };
const SVF_SCRIPT = [
  { say: 0 },
  g2st({ app: 'code', sc: 'code', auto: true, live: true, pt: 'file' }, 900),
  { say: 1, pose: 'point' }, g2press(), g2st({ file: true, pt: 'ofold' }, 800), g2press(), g2st({ file: false, dlg: true, pt: 'wdesk' }, 1200),
  { say: 2, pose: 'point' }, g2press(), g2st({ wdir: 'desk', pt: 'newf' }, 1000), g2press(), g2st({ newf: 'new', pt: null }, 500), g2st({ newf: 'type' }, 900), g2st({ newf: 'done', pt: 'self' }, 900),
  { say: 3, pose: 'point' }, g2press(), g2st({ dlg: false, newf: false, trust: true, pt: 'trust' }, 900),
  { say: 4, pose: 'point' }, g2press(), g2st({ trust: false, folder: true, pt: null }, 700),
  { say: 5 }, g2st({ pt: 'nf' }, 900),
  { say: 6, pose: 'point' }, g2press(), g2st({ nin: 'index.html', pt: null }, 1300), g2st({ nin: null, files: ['index.html'], tabs: ['index.html'], tab: 'index.html' }, 700),
  { say: 7, pose: 'point' }, g2st({ em: 'bang' }, 500), g2st({ sug: true, pt: 'sug' }, 1100), g2press(), g2st({ sug: false, em: 'full', emNew: true, pt: null }, 1400),
  { say: 12, pose: 'point' }, g2st({ emNew: false, h1: true, typing: true }, 1500),
  g2st({ typing: false, pt: 'nf' }, 700), g2press(), g2st({ nin: 'style.css', pt: null }, 1200), g2st({ nin: null, files: ['index.html', 'style.css'], tabs: ['index.html', 'style.css'], tab: 'style.css' }, 600),
  { say: 8, pose: 'point' }, g2st({ cl: 1, typing: true }, 600), g2st({ cl: 2, typing: true }, 600), g2st({ cl: 3, typing: true }, 600), 
  g2st({ typing: false, pt: 'tab:index.html' }, 700),
  { say: 9, pose: 'point' }, g2press(), g2st({ tab: 'index.html', pt: null }, 600), g2st({ link: true, typing: true }, 1600),
  g2st({ typing: false, pt: 'golive' }, 900),
  { say: 10, pose: 'point' }, g2press(), g2st({ served: true, pt: null }, 500), g2st({ prev: 'full' }, 1600),
  { say: 13, pose: 'point' }, g2st({ prev: 'side' }, 900), g2st({ h1t: 'Salom, dunyo!', typing: true }, 1100), g2st({ typing: false }, 700), g2st({ ptext: 'Salom, dunyo!' }, 1400),
  g2st({ dirs: ['rasmlar'] }, 900),
  { say: 11, pose: 'smile' }
];
const S0_SCRIPT = [
  { say: 0 },
  g2st({ sc: 'google', q: true }, 300), g2st({ res: true, pt: 'res' }, 1500),
  { say: 1, pose: 'point' }, g2press(), g2st({ sc: 'site', pt: 'dl' }, 500),
  { say: 2, pose: 'point' }, g2press(), g2st({ dl: 'run', pt: null }, 400), g2st({ dl: 'done', pt: 'open' }, 2400),
  { say: 3 }, g2press(), g2st({ sc: 'uac', pt: 'yes' }, 500),
  { say: 4, pose: 'point' }, g2press(), g2st({ sc: 'setup', pg: 0, pt: 'next' }, 500),
  { say: 5 }, g2press(300), g2st({ pg: 1 }, 500), g2press(300), g2st({ pg: 2 }, 500), g2press(300), g2st({ pg: 3 }, 500), g2press(300), g2st({ pg: 4, pt: 'sel' }, 600),
  g2press(), g2st({ open: true, pt: 'ed2' }, 600),
  { say: 6, pose: 'point' }, g2press(), g2st({ open: false, ed: 2, pt: 'next' }, 500), g2press(300), g2st({ pg: 5, pt: 'ovr' }, 600),
  g2press(), g2st({ ovr: true, pt: 'next' }, 1200),
  { say: 7, pose: 'point' }, { say: 8 }
].concat([6, 7, 8, 9, 10, 11, 12, 13, 14].reduce((a, i) => a.concat([g2press(150), g2st({ pg: i, pt: 'next' }, 280)]), []))
  .concat([g2press(150), g2st({ pg: 15, pt: null }, 300),
    { say: 9 }, g2st({ pg: 16, pt: 'finish' }, 900), g2press(), g2st({ sc: 'code', live: true, pt: 'menu' }, 600), g2press(), g2st({ menu: true, pt: 'new' }, 600),
    { say: 10, pose: 'point' }, g2press(), g2st({ menu: false, panel: true, pt: 'arrow' }, 700), g2press(), g2st({ list: true, pt: 'bash' }, 600),
    { say: 11, pose: 'point' }, g2press(), g2st({ list: false, bash: true, pt: null }, 500), g2st({ cmd: true }, 1400), g2st({ out: true }, 300),
    { say: 12, pose: 'smile' }]);

const SB_INIT = { app: 'code', sc: 'code', live: true, panel: true };
const SB_SCRIPT = [
  g2st({ pcmd: 'git --version', pn: 1 }, 1300), g2st({ pout: 'err' }, 500),
  { say: 0, pose: 'point' },
  { say: 1, pose: 'explain' }, g2st({ pt: 'close' }, 700), g2press(), g2st({ off: true, pcmd: null, pout: null, pt: 'dicon' }, 900),
  g2press(250), g2press(), g2st({ off: false, pt: null }, 600), g2st({ pcmd: 'git --version', pn: 2 }, 1300), g2st({ pout: 'ok' }, 300),
  { say: 2, pose: 'smile' },
  { say: 3, pose: 'point' }, g2st({ pt: 'arrow' }, 600), g2press(), g2st({ list: true, pt: 'sdp' }, 700), g2press(), g2st({ list: false, qp: true, pt: 'qbash' }, 700),
  { say: 4, pose: 'point' }, g2press(), g2st({ qp: false, pt: 'plus' }, 700),
  { say: 5, pose: 'smile' }, g2press(), g2st({ bash: true, pt: null }, 600)
];
const SB_END = Object.assign({}, SB_INIT, { bash: true, pcmd: null, pout: null, off: false, qp: false, list: false, pt: null });
const SK_INIT = { app: 'code', sc: 'code', live: true, folder: true, files: ['index.html', 'style.css'], dirs: ['rasmlar'] };
const SK_SCRIPT = [
  { say: 0 }, g2st({ pt: 'menu' }, 600), g2press(), g2st({ menu: true, pt: 'new' }, 500), g2press(), g2st({ menu: false, panel: true, bash: true, tcwd: '~/Desktop/sayt', pt: null }, 900),
  { say: 1, pose: 'point' }, g2st({ cmd: 'ls' }, 900), g2st({ out: ['index.html  rasmlar/  style.css'] }, 400),
  { say: 2, pose: 'explain' }
];
const SK_END = Object.assign({}, SK_INIT, { panel: true, bash: true, tcwd: '~/Desktop/sayt', cmd: 'ls', out: ['index.html  rasmlar/  style.css'], menu: false, pt: null });

const SCREENS = gkScreens([
  { id: 'h2', code: 'HOOK', kind: 'guess', init: W, cmd: 'ls', log: 'hook-guess', view: (term, ph) => <TT term={term} typed={ph.typed} /> },
  { id: 'sv', code: 'SHOW', kind: 'show', init: W, sceneCls: 'g2-scene', script: SV_SCRIPT,
    view: (term, x, st0) => <GInstallScene x={st0.done ? Object.assign({}, x, SV_END, { pt: null }) : x} /> },
  { id: 'svs', code: 'SHOW', kind: 'show', init: W, sceneCls: 'g2-scene', script: SVS_SCRIPT,
    view: (term, x, st0) => <GInstallScene x={st0.done ? Object.assign({}, x, SVS_END) : Object.assign({ app: 'code', sc: 'code' }, x)} /> },
  { id: 'svf', code: 'SHOW', kind: 'show', init: W, sceneCls: 'g2-scene', script: g2fast(SVF_SCRIPT, 0.65),
    view: (term, x, st0) => <GInstallScene x={st0.done ? Object.assign({}, x, SVF_END) : Object.assign({ app: 'code', sc: 'code', live: true }, x)} /> },
  { id: 's0', code: 'SHOW', kind: 'show', init: W, sceneCls: 'g2-scene', script: g2fast(S0_SCRIPT, 0.65),
    view: (term, x, st0) => <GInstallScene x={st0.done && !x.sc ? S0_END : st0.done ? Object.assign({}, x, S0_END, { pt: null }) : x} /> },
  { id: 'sb', code: 'SHOW', kind: 'show', init: W, sceneCls: 'g2-scene', script: SB_SCRIPT,
    view: (term, x, st0) => <GInstallScene x={st0.done ? Object.assign({}, x, SB_END) : Object.assign({}, SB_INIT, x)} /> },
  { id: 's1', code: 'SHOW', kind: 'show', init: W, script: [{ say: 0 }, { cmd: 'ls' }, { say: 1, pose: 'point' }, { say: 2, pose: 'point' }],
    view: (term) => <TT term={term} /> },
  { id: 's2', code: 'SHOW', kind: 'show', init: histAt([], ['ls']),
    script: [{ say: 0 }, { cmd: 'cd Desktop' }, { say: 1, pose: 'point' }, { cmd: 'cd sayt' }, { cmd: 'ls' }, { say: 2 }, { say: 3, pose: 'explain' }, { cmd: 'cd ..' }],
    view: (term) => <TT term={term} /> },
  { id: 's3', code: 'PREDICT', kind: 'predict', log: 'predict-cd', view: (term, ph) => <TT term={term} typed={ph.typed} />,
    rounds: [
      { init: histAt(['Desktop', 'sayt'], []), cmd: 'ls', a: 1, q: P('Terminal nima javob beradi?', 'Что ответит терминал?', 'What will the terminal answer?'),
        opts: [L3('maktab/  musiqa/  sayt/', 'maktab/  musiqa/  sayt/', 'maktab/  musiqa/  sayt/'), L3('index.html  rasmlar/  style.css', 'index.html  rasmlar/  style.css', 'index.html  rasmlar/  style.css'),
          L3('kodi.png  fon.jpg', 'kodi.png  fon.jpg', 'kodi.png  fon.jpg'), P("Hech narsa chiqmaydi", 'Ничего не появится', 'Nothing appears')], code: true },
      { init: histAt(['Desktop', 'sayt'], []), cmd: 'cd rasmlar', a: 2, q: P("Belgi qaysi papkaga ko'chadi?", 'В какую папку переедет метка?', 'Which folder will the marker move to?'),
        opts: [L3('~', '~', '~'), L3('~/Desktop/sayt', '~/Desktop/sayt', '~/Desktop/sayt'), L3('~/Desktop/sayt/rasmlar', '~/Desktop/sayt/rasmlar', '~/Desktop/sayt/rasmlar'), L3('~/loyihalar', '~/loyihalar', '~/loyihalar')], code: true },
      { init: histAt(['Desktop', 'sayt', 'rasmlar'], []), cmd: 'cd ..', a: 0, q: P("Belgi qaysi papkaga ko'chadi?", 'В какую папку переедет метка?', 'Which folder will the marker move to?'),
        opts: [L3('~/Desktop/sayt', '~/Desktop/sayt', '~/Desktop/sayt'), L3('~', '~', '~'), L3('~/Desktop/sayt/rasmlar', '~/Desktop/sayt/rasmlar', '~/Desktop/sayt/rasmlar'), P('Qizil xabar chiqadi', 'Появится красная ошибка', 'A red error appears')], code: true,
        twin: { init: histAt(['Desktop', 'sayt'], []), cmd: 'cd ..', a: 3, q: P("Endi-chi? Belgi qaysi papkaga ko'chadi?", 'А теперь? Куда переедет метка?', 'And now? Where will the marker move?'),
          opts: [L3('~/Desktop/sayt', '~/Desktop/sayt', '~/Desktop/sayt'), L3('~/Desktop/sayt/rasmlar', '~/Desktop/sayt/rasmlar', '~/Desktop/sayt/rasmlar'), L3('~/loyihalar', '~/loyihalar', '~/loyihalar'), L3('~/Desktop', '~/Desktop', '~/Desktop')], code: true } }
    ] },
  { id: 's4', code: 'LEVEL-1', kind: 'fill', log: 'cd-ls-fill', view: (term, f) => <TT term={term} f={f} />,
    rounds: [
      { init: DESK, sample: 'ls', undoMiss: true, goal: (res) => lsHere(res), note: (line) => (/^dir/i.test(line.trim()) ? C.s4.why.dirToo : null), why: (l, res) => whyCd(l, res, 1) },
      { init: DESK, sample: 'cd sayt', undoMiss: true, goal: (res, l, S0, S) => cwdIs(S, 'Desktop/sayt'), why: (l, res) => whyCd(l, res, 2) },
      { keep: true, sample: 'cd ..', undoMiss: true, goal: (res, l, S0, S) => cwdIs(S0, 'Desktop/sayt') && cwdIs(S, 'Desktop'), why: (l, res) => whyCd(l, res, 3) }
    ] },
  { id: 's5', code: 'LEVEL-2', kind: 'own', init: DESK, log: 'reach-folder', sample: 'cd sayt/rasmlar',
    checks: [(S, x) => cwdIs(S, 'Desktop/sayt/rasmlar') && x.ran.some((q) => q.cwd === 'Desktop/sayt/rasmlar' && lsHere(q))],
    why: freeWhy, view: (term, f) => <TT term={term} f={f} /> },
  { id: 's6', code: 'LEVEL-2', kind: 'fix', log: 'fix-cd', side: (term) => <GTree S={term.S} />,
    rounds: [
      { init: DESK, lines: ['cdsayt', 'ls'], bad: 0, sample: 'cd sayt', fix: (res, l, S) => !res.code && cwdIs(S, 'Desktop/sayt') },
      { init: DESK, lines: ['cd sayt', 'cd rasm', 'ls'], bad: 1, sample: 'cd rasmlar', fix: (res, l, S) => !res.code && cwdIs(S, 'Desktop/sayt/rasmlar') },
      { init: at(['Desktop', 'sayt', 'rasmlar']), lines: ['cd..', 'ls'], bad: 0, sample: 'cd ..', fix: (res, l, S) => !res.code && cwdIs(S, 'Desktop/sayt') }
    ] },
  { id: 's7', code: 'SHOW', kind: 'show', init: histAt([], ['git status']),
    script: [{ say: 0 }, { cmd: 'cd Desktop/sayt' }, { cmd: 'git status' }, { say: 1, pose: 'point' }, { say: 2, pose: 'explain' }],
    view: (term) => <TT term={term} /> },
  { id: 'sk', code: 'SHOW', kind: 'show', init: W, sceneCls: 'g2-scene', script: SK_SCRIPT,
    view: (term, x, st0) => <GInstallScene x={st0.done ? Object.assign({}, x, SK_END) : Object.assign({}, SK_INIT, x)} /> },
  { id: 's8', code: 'CHECK', kind: 'own', init: W, log: 'own-path', artifact: { type: 'git-path' }, sample: 'cd loyihalar/portfolio',
    checks: [(S) => cwdIs(S, 'loyihalar/portfolio'), (S, x) => x.ran.some((q) => q.cwd === 'loyihalar/portfolio' && lsHere(q))],
    why: freeWhy, view: (term, f) => <TT term={term} f={f} /> },
  { id: 'e2', code: 'ACHIEVEMENT', kind: 'final', view: () => <TT term={{ hist: gkHist(gkWorld(), ['cd Desktop/sayt']).hist, S: gkWorld({ cwd: GK_PP }), typed: null }} /> }
]);
