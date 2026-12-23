// ТЕСТЫ К ТЕМЕ 29 «Сайт в интернете: GitHub и Vercel» (урок 28 курса React, 19.12.2026) — 5 вопросов.
// Тема: npm run build собирает сайт в dist, npm run preview показывает его на localhost:4173; node_modules — в .gitignore
// (большая, восстанавливается npm install); Vercel сам собирает сайт после каждого push; vercel.json с rewrites на
// /index.html — прямые адреса Router не дают 404; localhost — это свой компьютер. Тексты терминала и файлов — из Урока 29.
// Верные ответы: C, A, B, D, A. Проверка — reactcheck.mjs 29 (форма и картинки).
const SLUG = 'sajt-v-internete';
const PR = '~/Desktop/kodi-run $ ';
const BUILD = [PR + 'npm run build', '', '> kodi-run@0.0.0 build', '> vite build', '', 'vite v8.4.3 building client environment for production...', 'transforming...', '✓ 195 modules transformed.', 'rendering chunks...', 'computing gzip size...', 'dist/index.html                   0.45 kB │ gzip:  0.29 kB', 'dist/assets/index-nqMpL4T3.css    1.78 kB │ gzip:  0.81 kB', 'dist/assets/index-EBCLYP3d.js   308.47 kB │ gzip: 97.31 kB', '', '✓ built in 305ms', PR];
const GITIGNORE = ['# Logs', 'logs', '*.log', 'npm-debug.log*', '', 'node_modules', 'dist', 'dist-ssr', '*.local', '', '# Editor directories and files', '.vscode/*', '.idea', '.DS_Store'].join('\n');
const VERCEL = ['{', '  "rewrites": [', '    {', '      "source": "/(.*)",', '      "destination": "/index.html"', '    }', '  ]', '}'].join('\n');
const PUSH = [PR + 'git push', 'Enumerating objects: 4, done.', 'Counting objects: 100% (4/4), done.', 'Delta compression using up to 8 threads', 'Compressing objects: 100% (3/3), done.', 'Writing objects: 100% (3/3), 372 bytes | 372.00 KiB/s, done.', 'Total 3 (delta 1), reused 0 (delta 0), pack-reused 0 (from 0)', 'To https://github.com/kodi/kodi-run.git', '   07f9403..0249351  main -> main', PR];
const DEV = [PR + 'npm run dev', '', '> kodi-run@0.0.0 dev', '> vite', '', '  VITE v8.4.3  ready in 312 ms', '', '  ➜  Local:   http://localhost:5173/', '  ➜  Network: use --host to expose', '  ➜  press h + enter to show help'];
const QS = [
  { id: 'react-28t1', target: 'react-28', ptype: 'React', tag: 'preview', correct: 2, mono: true,
    term: BUILD, hl: ['built in'],
    opts: ['npm run dev', 'npm install', 'npm run preview', 'npm run build'],
    uz: { ctx: "npm run build tayyor saytni dist papkasiga yig'di.", q: "Yig'ilgan saytni o'z kompyuteringizda qaysi buyruq ochadi?",
      ok: "To'g'ri! npm run preview dist'dagi tayyor saytni localhost:4173'da ochadi. npm run dev esa ishlanayotgan saytni ko'rsatadi.", hint: "Qaysi buyruq tayyor saytni oldindan ko'rish uchun? preview so'zi nima degani?", alt: "Terminal: npm run build natijasi" },
    ru: { ctx: 'npm run build собрал готовый сайт в папку dist.', q: 'Какая команда откроет собранный сайт на твоём компьютере?',
      ok: 'Верно! npm run preview открывает готовый сайт из dist на localhost:4173. А npm run dev показывает несобранный, рабочий сайт.', hint: 'Какая команда — для предпросмотра готового сайта? Что значит слово preview?', alt: 'Терминал: результат npm run build' },
    en: { ctx: 'npm run build put the finished site into the dist folder.', q: 'Which command opens the built site on your own computer?',
      ok: 'Right! npm run preview opens the finished site from dist at localhost:4173. npm run dev shows the unbuilt site you’re working on.', hint: 'Which command is for previewing the finished site? What does preview mean?', alt: 'Terminal: the npm run build result' } },
  { id: 'react-28t2', target: 'react-28', ptype: 'React', tag: 'gitignore', correct: 0,
    files: { '.gitignore': GITIGNORE }, hl: ['node_modules'], page: 'none',
    uz: { ctx: "Loyihaning .gitignore faylida node_modules qatori bor.", q: "Nega node_modules GitHub'ga yuklanmaydi?",
      opts: ['U juda katta va npm install bilan qayta tiklanadi', 'Unda parollar va shaxsiy fayllar saqlanadi', 'Vercel node_modules bor loyihani qabul qilmaydi', "Usiz GitHub'dagi sayt tezroq ishlaydi"],
      ok: "Ha! node_modules yuz megabaytdan ortiq. Paketlar ro'yxati package.json'da: npm install ularni qayta o'rnatadi.", hint: "node_modules qanchalik katta? Uni qayta olish uchun qaysi buyruq bor?", alt: ".gitignore fayli" },
    ru: { ctx: 'В файле .gitignore проекта есть строка node_modules.', q: 'Почему node_modules не загружают на GitHub?',
      opts: ['Она огромная, её вернёт npm install', 'В ней хранятся пароли и файлы', 'Vercel не принимает её на сайт', 'Без неё сайт работает быстрее'],
      ok: 'Да! node_modules огромная, а npm install поставит её заново по package.json.', hint: 'Насколько велика node_modules? Какой командой её можно получить заново?', alt: 'Файл .gitignore' },
    en: { ctx: 'The project’s .gitignore file has a node_modules line.', q: 'Why isn’t node_modules uploaded to GitHub?',
      opts: ['It’s huge and npm install brings it back', 'It stores passwords and personal files', 'Vercel won’t accept a project with node_modules', 'The site on GitHub runs faster without it'],
      ok: 'Yes! node_modules is over a hundred megabytes. package.json lists the packages: npm install puts them back.', hint: 'How big is node_modules? Which command gets it back?', alt: 'The .gitignore file' } },
  { id: 'react-28t3', target: 'react-28', ptype: 'React', tag: 'vercel-json', correct: 1,
    files: { 'vercel.json': VERCEL }, hl: ['"destination"'], page: 'none',
    uz: { ctx: "Do'st kodi-run.vercel.app/shop manzilini to'g'ridan-to'g'ri ochdi: 404 chiqdi. Kodi shu faylni qo'shdi.", q: "Bu vercel.json nimani tuzatadi?",
      opts: ["Saytni Vercel'da tezroq yig'adi va joylaydi", 'Har qanday manzilda index.html beradi: /shop ochiladi', "node_modules papkasini GitHub'dan yashiradi", "Saytni 4173 portiga o'tkazib, ochib beradi"],
      ok: 'Topdingiz! Serverda faqat index.html bor. rewrites har qanday manzilda uni beradi, keyin Router kerakli sahifani chizadi.', hint: "Serverda shop nomli fayl bormi? destination qaysi faylni ko'rsatyapti?", alt: "vercel.json fayli" },
    ru: { ctx: 'Друг открыл kodi-run.vercel.app/shop напрямую: вышла 404. Коди добавил этот файл.', q: 'Что исправляет этот vercel.json?',
      opts: ['Собирает и выкладывает сайт на Vercel быстрее', 'На любой адрес отдаёт index.html: /shop откроется', 'Прячет папку node_modules от GitHub', 'Переводит сайт на порт 4173 и открывает его'],
      ok: 'Точно! На сервере есть только index.html. rewrites отдаёт его на любой адрес, а дальше Router сам рисует нужную страницу.', hint: 'Есть ли на сервере файл shop? На какой файл указывает destination?', alt: 'Файл vercel.json' },
    en: { ctx: 'A friend opened kodi-run.vercel.app/shop directly: a 404 showed. Kodi added this file.', q: 'What does this vercel.json fix?',
      opts: ['It builds and publishes the site on Vercel faster', 'It serves index.html for any address: /shop opens', 'It hides the node_modules folder from GitHub', 'It moves the site to port 4173 and opens it'],
      ok: 'Exactly! The server only has index.html. rewrites serves it for any address, then Router draws the right page itself.', hint: 'Is there a file called shop on the server? Which file does destination point to?', alt: 'The vercel.json file' } },
  { id: 'react-28t4', target: 'react-28', ptype: 'React', tag: 'push-deploy', correct: 3,
    term: PUSH, hl: ['main -> main'],
    uz: { ctx: "Loyiha Vercel'ga ulangan. Kodi yangi o'zgarishni git push qildi.", q: "push'dan keyin Vercel nima qiladi?",
      opts: ["Hech narsa: dist'ni qo'lda yuklash kerak", 'Saytni o\'chirib tashlaydi', 'npm run dev buyrug\'ini kutadi', "O'zi yig'ib, yangi versiyani chiqaradi"],
      ok: "Aynan! Vercel GitHub'ni kuzatadi: har push'dan keyin o'zi npm run build qiladi va yangi versiyani o'sha manzilga qo'yadi.", hint: "Vercel GitHub bilan qanday bog'langan? Yangi commit kelganda u nima qiladi?", alt: "Terminal: git push" },
    ru: { ctx: 'Проект подключён к Vercel. Коди сделал git push нового изменения.', q: 'Что делает Vercel после push?',
      opts: ['Ничего: dist надо загрузить руками', 'Удаляет сайт', 'Ждёт команду npm run dev', 'Сам собирает и выкладывает новую версию'],
      ok: 'Именно! Vercel следит за GitHub: после каждого push сам делает npm run build и ставит новую версию по тому же адресу.', hint: 'Как Vercel связан с GitHub? Что он делает, когда приходит новый commit?', alt: 'Терминал: git push' },
    en: { ctx: 'The project is connected to Vercel. Kodi did a git push of a new change.', q: 'What does Vercel do after the push?',
      opts: ['Nothing: dist must be uploaded by hand', 'It deletes the site', 'It waits for npm run dev', "It builds and publishes the new version"],
      ok: 'That’s it! Vercel watches GitHub: after every push it runs npm run build itself and puts the new version at the same address.', hint: 'How is Vercel linked to GitHub? What does it do when a new commit arrives?', alt: 'Terminal: git push' } },
  { id: 'react-28t5', target: 'react-28', ptype: 'React', tag: 'localhost', correct: 0,
    term: DEV, hl: ['Local:'],
    uz: { ctx: "Kodi do'stiga localhost:5173 havolasini yubordi: do'stda ochilmadi.", q: "Nega do'stda ochilmadi?",
      opts: ["localhost do'stning o'z telefoni", 'Havolaning muddati tugagan', "Do'stning telefonida Chrome yo'q", "Kodi saytni o'chirib qo'ygan"],
      ok: "Qoyil! localhost doim «shu kompyuter»: do'stning telefonida Kodi'ning serveri yo'q. Unga Vercel havolasi kerak.", hint: "localhost so'zi qaysi kompyuterni bildiradi? Server qayerda ishlayapti?", alt: "Terminal: npm run dev" },
    ru: { ctx: 'Коди отправил другу ссылку localhost:5173: у друга не открылась.', q: 'Почему у друга не открылось?',
      opts: ['localhost — это сам телефон друга', 'У ссылки закончился срок', 'На телефоне друга нет Chrome', 'Коди удалил свой сайт'],
      ok: 'Здорово! localhost — всегда «этот компьютер»: сервера Коди на телефоне друга нет. Нужна ссылка Vercel.', hint: 'Какой компьютер означает слово localhost? Где работает сервер?', alt: 'Терминал: npm run dev' },
    en: { ctx: 'Kodi sent a friend the link localhost:5173: it didn’t open for the friend.', q: 'Why didn’t it open for the friend?',
      opts: ['localhost is the friend’s own phone', 'The link has expired', 'The friend’s phone has no Chrome', 'Kodi deleted the site'],
      ok: 'Great! localhost always means “this computer”: nothing runs on port 5173 on the friend’s phone. The friend needs the Vercel link.', hint: 'Which computer does the word localhost mean? Where is the server running?', alt: 'Terminal: npm run dev' } }
];
