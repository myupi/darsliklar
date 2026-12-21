// ТЕСТЫ К ТЕМЕ 12 «clone и pull: дома и в школе» (урок 6, часть 2 курса «Git и GitHub», 13.12.2026) — 5 вопросов.
// Тема: git clone адрес — первая копия репозитория на другом компьютере; git pull — забрать новое с GitHub;
// push отклонён (fetch first) — на GitHub есть чужая работа: сначала pull, потом push; pull в начале работы.
// Верные ответы: A, C, D, B, A. Ответы терминала — настоящие (node tools/webtest/gitcheck.mjs 12).
const SLUG = 'pages-i-pull';
const GQ_URL = 'https://github.com/kodi/sayt.git';
const GQ_HUB = ['#hub:sayt', 'git remote add origin ' + GQ_URL, 'git push -u origin main'];
// «Школа»: второй компьютер — копия в ~/Documents/sayt; новая работа там уходит на GitHub
const GQ_SCHOOL = ['#cwd:Documents', 'git clone ' + GQ_URL, '#cwd:Documents/sayt', '#ed:footer@Documents/sayt', 'git add .', 'git commit -m "Add footer"', 'git push', '#cwd:Desktop/sayt'];
const QS = [
  { id: 'git-06q2t1', target: 'git-06q2', ptype: 'Git', tag: 'clone', correct: 0, mono: true,
    w: ['menu'], pre: GQ_HUB.concat(['#cwd:Documents']), run: ['ls', 'git ___ ' + GQ_URL], blank: 'git ___ ' + GQ_URL, chk: { mode: 'cmd', want: { dir: 'sayt' } },
    opts: ['clone', 'pull', 'push', 'init'],
    uz: { ctx: "Maktab kompyuterida sayt papkasi yo'q. Kodi uni GitHub'dan olmoqchi.", q: "sayt'ni GitHub'dan olish uchun bo'sh joyga nima yoziladi?",
      ok: "To'g'ri! clone GitHub'dagi repozitoriyning to'liq nusxasini yangi papkaga oladi — butun tarixi bilan.", hint: "Kompyuterda hali repozitoriy yo'q. Qaysi buyruq uni birinchi marta ko'chirib keladi?", alt: "Bo'sh Documents papkasi" },
    ru: { ctx: 'На школьном компьютере нет папки sayt. Коди хочет взять её с GitHub.', q: "Что вписать на пустое место, чтобы взять sayt с GitHub?",
      ok: 'Верно! clone забирает полную копию репозитория с GitHub в новую папку — со всей историей.', hint: 'Репозитория на компьютере ещё нет. Какая команда скачивает его впервые?', alt: 'Пустая папка Documents' },
    en: { ctx: 'The school computer has no sayt folder. Kodi wants to get it from GitHub.', q: "What goes in the blank to get sayt from GitHub?",
      ok: 'Right! clone takes a full copy of the GitHub repository into a new folder — with the whole history.', hint: 'There’s no repository on this computer yet. Which command copies it for the first time?', alt: 'An empty Documents folder' } },
  { id: 'git-06q2t2', target: 'git-06q2', ptype: 'Git', tag: 'pull', correct: 2,
    w: ['menu'], pre: GQ_HUB.concat(GQ_SCHOOL), run: ['git pull'],
    uz: { ctx: "Kodi maktabda footer qo'shib, push qildi. Endi uyda git pull yozdi.", q: "git pull nima qildi?",
      opts: ["Uydagi o'zgarishlarni GitHub'ga yubordi", "Saytni o'chirib, qaytadan yozib chiqdi", "GitHub'dagi yangi commitni uyga olib keldi", "Kompyuterda yangi branch ochdi"],
      ok: "Ha! pull — «tortib olish». Maktabdagi Add footer endi uyda ham bor.", hint: "push — yuborish. pull qaysi tomonga ishlaydi?", alt: "Uyda git pull" },
    ru: { ctx: 'Коди в школе добавил подвал и сделал push. Теперь дома написал git pull.', q: 'Что сделал git pull?',
      opts: ["Отправил домашние изменения на GitHub", "Удалил сайт и записал его заново", "Забрал новый commit с GitHub домой", "Создал на компьютере новую ветку"],
      ok: 'Да! pull — «потянуть к себе». Школьный Add footer теперь есть и дома.', hint: 'push — отправить. А в какую сторону работает pull?', alt: 'git pull дома' },
    en: { ctx: 'At school Kodi added a footer and pushed. Now at home he typed git pull.', q: 'What did git pull do?',
      opts: ["Sent the home changes up to GitHub", "Deleted the site and wrote it again", "Brought the new commit from GitHub home", "Made a new branch on the computer"],
      ok: 'Yes! pull means “pull it to you”. The school’s Add footer is now at home too.', hint: 'push means send. Which way does pull work?', alt: 'git pull at home' } },
  { id: 'git-06q2t3', target: 'git-06q2', ptype: 'Git', tag: 'rejected', correct: 3, mono: true,
    w: ['menu'], pre: GQ_HUB.concat(GQ_SCHOOL).concat(['#ed:aloqa', 'git add .', 'git commit -m "Add contacts"']), run: ['git push'], hide: true, chk: { mode: 'out' },
    opts: ['Everything up-to-date', 'fatal: No configured push destination.', 'Already up to date.', '! [rejected]'],
    uz: { ctx: "Maktabdagi footer GitHub'da. Kodi uyda pull qilmay, aloqa qo'shib push qildi.", q: "pull qilmasdan push qilinsa, Git nima javob beradi?",
      ok: "To'g'ri! GitHub'da uydagi kompyuter bilmaydigan commit bor — Git uni ustidan yozib yubormaslik uchun push'ni rad etadi. rejected — «rad etildi» degani.", hint: "GitHub'da qaysi commit bor, uydagi kompyuterda esa yo'q?", alt: "pull'siz push" },
    ru: { ctx: 'Школьный подвал уже на GitHub. Коди дома без pull добавил контакты и сделал push.', q: "Что ответит Git на push без pull?",
      ok: 'Верно! На GitHub есть commit, которого дома нет, — Git отклоняет push, чтобы его не затереть. rejected — значит «отклонено».', hint: 'Какой commit есть на GitHub, но нет на домашнем компьютере?', alt: 'push без pull' },
    en: { ctx: 'The school footer is on GitHub. At home Kodi added contacts and pushed without pulling.', q: "What will Git answer to a push without a pull?",
      ok: 'Right! GitHub has a commit the home computer doesn’t — Git rejects the push so it won’t be overwritten. rejected means the push was refused.', hint: 'Which commit is on GitHub but not on the home computer?', alt: 'push without pull' } },
  { id: 'git-06q2t4', target: 'git-06q2', ptype: 'Git', tag: 'pull-then-push', correct: 1,
    w: ['menu'], pre: GQ_HUB.concat(GQ_SCHOOL).concat(['#ed:aloqa', 'git add .', 'git commit -m "Add contacts"']), run: ['git push'],
    uz: { ctx: "Push rad etildi. Kodi nima qilishi kerak?", q: "push rad etildi. Qaysi yo'l to'g'ri?",
      opts: ["Push'ni qayta-qayta yozaverish", "Oldin git pull, keyin git push", "Repozitoriyni o'chirib, yangisini ochish", "git restore index.html yozish"],
      ok: "To'g'ri! pull maktabdagi footerni olib keladi va qo'shadi, shundan keyin push o'tadi.", hint: "hint qatorini o'qing: Git oldin nima qilishni maslahat beryapti?", alt: "Rad etilgan push" },
    ru: { ctx: 'Push отклонён. Что делать Коди?', q: "Push отклонён. Какой путь верный?",
      opts: ["Снова и снова писать push", "Сначала git pull, потом git push", "Удалить репозиторий и создать новый", "Написать git restore index.html"],
      ok: 'Верно! pull принесёт и сольёт школьный подвал, после этого push пройдёт.', hint: 'Прочитай строку hint: что Git советует сделать сначала?', alt: 'Отклонённый push' },
    en: { ctx: 'The push was rejected. What should Kodi do?', q: "The push was rejected. Which way is right?",
      opts: ["Keep typing push over and over", "First git pull, then git push", "Delete the repository and make a new one", "Type git restore index.html"],
      ok: 'Right! pull brings in and merges the school footer, and then the push goes through.', hint: 'Read the hint line: what does Git advise doing first?', alt: 'A rejected push' } },
  { id: 'git-06q2t5', target: 'git-06q2', ptype: 'Git', tag: 'pull-first', correct: 0,
    w: ['menu'], pre: GQ_HUB.concat(GQ_SCHOOL), sides: true,
    uz: { ctx: "Kodi ham uyda, ham maktabda ishlaydi. Hozir u uyga keldi.", q: "Uyda ishni nimadan boshlaydi?",
      opts: ["git pull — boshqa joydagi ishni olib kelish", "git push — hamma narsani GitHub'ga yuborish", "git init — har safar yangi repozitoriy ochish", "git clone — har safar yangidan yuklab olish"],
      ok: "To'g'ri! Kompyuterda GitHub'dagi Add footer yo'q. Oldin pull — keyin ish. Shunda push rad etilmaydi.", hint: "Ikki ustunni solishtiring: GitHub'da nima bor, kompyuterda esa yo'q?", alt: "Uydagi kompyuter va GitHub" },
    ru: { ctx: 'Коди работает и дома, и в школе. Сейчас он пришёл домой.', q: "С чего начать дома?",
      opts: ["git pull — забрать работу из школы", "git push — отправить всё на GitHub", "git init — каждый раз новый репозиторий", "git clone — каждый раз скачивать заново"],
      ok: 'Верно! На компьютере нет Add footer, который есть на GitHub. Сначала pull — потом работа. Тогда push не отклонят.', hint: 'Сравни две колонки: что есть на GitHub, но нет на компьютере?', alt: 'Домашний компьютер и GitHub' },
    en: { ctx: 'Kodi works both at home and at school. Now he’s home.', q: "What should he start with at home?",
      opts: ["git pull — bring in the work from school", "git push — send everything up to GitHub", "git init — make a new repository each time", "git clone — download it again every time"],
      ok: 'Right! The computer lacks Add footer, which is on GitHub. First pull, then work. Then the push won’t be rejected.', hint: 'Compare the two columns: what is on GitHub but not on the computer?', alt: 'The home computer and GitHub' } }
];
