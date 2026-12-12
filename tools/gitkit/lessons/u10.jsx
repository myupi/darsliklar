// УРОК 10 «GitHub: репозиторий, вход и push» (lessons/git/05q2-konflikt-i-github.jsx). Решение — docs/resheniya-git/urok-10/03-reshenie.md.
// Две площадки: компьютер (терминал, граф) и симулятор github.com (gk-hub.jsx). Настоящий аккаунт не нужен.
const META = {
  lessonId: 'git-05q2-konflikt-i-github',
  module: 'git-m3',
  lessonTitle: TX.meta
};
const P = (uz, ru, en) => L3(uz, ru, en);
const C = gkC(TX, {
  h2: { eyebrow: P('GitHub', 'GitHub', 'GitHub'), ask: P("Nima bo'ladi? Tanlang", 'Что будет? Выбери', 'What will happen? Choose') },
  // 12.12.2026, заказчик: «покажи от и до регистрацию и ознакомь ученика со всеми нужными ему штуками в гитхабе»
  sr: { eyebrow: P("Ro'yxatdan o'tamiz", 'Регистрация', 'Signing up'),
    ask: P("GitHub'da hisob qanday ochilishini kuzating", 'Смотри, как открыть аккаунт на GitHub', 'Watch how to open a GitHub account'),
    askDone: P("Hisob tayyor: kodi", 'Аккаунт готов: kodi', 'The account is ready: kodi'),
    steps: [
      P("GitHub'da hisob ochishni boshidan oxirigacha ko'ramiz. Esingizda bo'lsin: GitHub'da o'n uch yoshdan ro'yxatdan o'tiladi. Kichikroq bo'lsangiz, ota-onangiz yoki ustozingiz bilan birga oching. Brauzerga github.com deb yozamiz.",
        'Посмотрим регистрацию на GitHub от начала до конца. Помни: на GitHub регистрируются с тринадцати лет. Если тебе меньше, открывай аккаунт вместе с родителями или учителем. Пишем в браузере github.com.',
        "Let's watch signing up for GitHub from start to finish. Remember: GitHub accounts are for ages thirteen and up. If you're younger, open one together with a parent or teacher. We type github.com in the browser."),
      P("Bu GitHub'ning bosh sahifasi. O'ng tepada Sign up tugmasi bor. Sign up ro'yxatdan o'tish degani. Shuni bosamiz.",
        'Это главная страница GitHub. Справа вверху кнопка Sign up, то есть регистрация. Нажимаем её.',
        "This is GitHub's home page. At the top right there's the Sign up button. We press it."),
      P("Birinchi qator: email, ya'ni elektron pochta degani. Haqiqiy pochtangizni yozing, chunki unga kod keladi.",
        'Первая строка: email, то есть электронная почта. Пиши настоящую почту: на неё придёт код.',
        'The first field: email. Type your real email, because a code will come to it.'),
      P("Ikkinchi qator: parol. Kamida o'n besh belgi bo'lsin yoki raqam va kichik harf bilan kamida sakkiz belgi. Parolni hech kimga aytmang.",
        'Вторая строка: пароль. Минимум пятнадцать знаков или восемь знаков с цифрой и маленькой буквой. Пароль никому не говори.',
        'The second field: the password. At least fifteen characters, or at least eight with a number and a lowercase letter. Never tell your password to anyone.'),
      P("Uchinchi qator: username, ya'ni GitHub'dagi ismingiz degani. U saytingiz manzilida ham turadi: kodi.github.io. Ism band bo'lsa, GitHub aytadi va boshqasini tanlaysiz.",
        'Третья строка: username, то есть твоё имя на GitHub. Оно будет и в адресе сайта: kodi.github.io. Если имя занято, GitHub скажет, и ты выберешь другое.',
        "The third field: the username, your name on GitHub. It will also be in your site's address: kodi.github.io. If the name is taken, GitHub tells you and you pick another."),
      P("Mamlakatni tanlaymiz: Uzbekistan. Keyin Create account tugmasini bosamiz. Create account hisob yaratish degani.",
        'Выбираем страну: Uzbekistan. Потом нажимаем Create account, то есть «создать аккаунт».',
        'We pick the country: Uzbekistan. Then we press Create account.'),
      P("GitHub siz robot emasligingizni tekshiradi. Kichik topishmoq chiqadi, masalan, rasmni qo'l tomonga burish. Uni o'zingiz yechasiz.",
        'GitHub проверяет, что ты не робот. Появится маленькая загадка, например повернуть картинку в сторону руки. Её решаешь сам.',
        "GitHub checks that you're not a robot. A small puzzle appears, for example turning a picture towards the hand. You solve it yourself."),
      P("Pochtangizga sakkiz raqamli kod keldi. Pochtani ochib, kodni shu yerga yozamiz.",
        'На почту пришёл код из восьми цифр. Открываем почту и пишем код сюда.',
        'An eight-digit code came to your email. We open the email and type the code here.'),
      P("Hisob tayyor! Endi kiramiz: Sign in sahifasida username va parol yoziladi.",
        'Аккаунт готов! Теперь входим: на странице Sign in пишем username и пароль.',
        'The account is ready! Now we sign in: on the Sign in page we type the username and password.'),
      P("Mana, GitHub'dagi uyingiz: Dashboard, ya'ni boshqaruv paneli degani. Hozircha bo'sh. Chapdagi yashil New tugmasi bilan birinchi repozitoriyni yaratamiz.",
        'Вот твой дом на GitHub: Dashboard, то есть панель. Пока пусто. Зелёной кнопкой New слева создадим первый репозиторий.',
        "Here's your home on GitHub: the Dashboard. It's empty for now. With the green New button on the left we'll create the first repository.")
    ],
    help: [
      P("Ko'rsatkichni kuzating: qaysi qatorga nima yozilyapti.", 'Следи за указателем: что пишут в какую строку.', 'Follow the pointer: what goes into which field.'),
      P("Ro'yxatdan o'tish: email, parol, username, mamlakat, tekshiruv, pochtadagi kod.", 'Регистрация: почта, пароль, username, страна, проверка, код из почты.', 'Signing up: email, password, username, country, the check, the code from your email.'),
      P("Yangi o'yinga kirishga o'xshaydi: oldin hisob ochasiz, keyin o'z ismingiz bilan kirasiz.", 'Как в новой игре: сначала создаёшь аккаунт, потом входишь под своим именем.', 'Like a new game: first you create an account, then you sign in with your name.')
    ] },
  st: { eyebrow: P("GitHub bilan tanishuv", 'Знакомство с GitHub', 'Meeting GitHub'),
    ask: P("GitHub'ning kerakli joylarini kuzating", 'Смотри, где что лежит на GitHub', 'Watch where things are on GitHub'),
    askDone: P("Profil, repozitoriy, commitlar", 'Профиль, репозиторий, коммиты', 'Profile, repository, commits'),
    steps: [
      P("Repozitoriyimiz GitHub'da. Endi atrofni ko'rib chiqamiz. Tepada chapda menyu, mushuk belgisi bosh sahifaga qaytaradi, o'rtada qidiruv.",
        'Наш репозиторий на GitHub. Теперь осмотримся. Вверху слева меню, значок-кот возвращает на главную, посередине поиск.',
        "Our repository is on GitHub. Now let's look around. At the top left there's the menu, the cat icon takes you home, and search is in the middle."),
      P("O'ngda plyus: yangi repozitoriy shu yerdan ham ochiladi. Qo'ng'iroqcha esa xabarlar: kimdir izoh yozsa, shu yerda ko'rinadi.",
        'Справа плюс: новый репозиторий можно создать и отсюда. А колокольчик — это уведомления: если кто-то напишет комментарий, он появится здесь.',
        'On the right, the plus: you can create a new repository from here too. The bell is notifications: if someone writes a comment, it shows up here.'),
      P("Eng o'ngdagi rasm sizniki. Bossak, menyu ochiladi: profil, repozitoriylar, sozlamalar va Sign out, ya'ni chiqish degani. Your profile'ni bosamiz.",
        'Картинка справа — это ты. Нажмём — откроется меню: профиль, репозитории, настройки и Sign out, то есть выход. Нажимаем Your profile.',
        'The picture at the far right is you. Press it and a menu opens: profile, repositories, settings and Sign out. We press Your profile.'),
      P("Bu profilingiz: rasm, ism va repozitoriylar. Yashil kvadratchalar commit qilgan kunlaringiz. Qancha ko'p ishlasangiz, shuncha yashil bo'ladi.",
        'Это твой профиль: фото, имя и репозитории. Зелёные квадратики — дни, когда ты делал commit. Чем больше работаешь, тем зеленее.',
        'This is your profile: picture, name and repositories. The green squares are the days you made commits. The more you work, the greener it gets.'),
      P("sayt repozitoriyi ochildi. Tepada bo'limlar ko'p, lekin bizga uchtasi kerak: Code, Pull requests va Settings.",
        'Открылся репозиторий sayt. Вверху много разделов, но нам нужны три: Code, Pull requests и Settings.',
        'The sayt repository is open. There are many sections at the top, but we need three: Code, Pull requests and Settings.'),
      P("Pastda fayllar, har birining yonida uni o'zgartirgan oxirgi commit nomi. O'ngda commitlar soni: bossak, butun Tarix chiqadi, xuddi git log kabi.",
        'Ниже файлы, у каждого — подпись последнего commit, который его менял. Справа число commits: нажмём — откроется вся история, как git log.',
        'Below are the files, each with the message of the last commit that changed it. On the right, the number of commits: press it and the whole history opens, just like git log.'),
      P("Mana, hamma commitlar nomi bilan. Yashil Code tugmasi repozitoriy manzilini beradi, Settings ichidagi Pages esa saytni internetga chiqaradi. Buni keyingi darsda qilamiz.",
        'Вот все commits с подписями. Зелёная кнопка Code даёт адрес репозитория, а Pages внутри Settings выкладывает сайт в интернет. Это сделаем на следующем уроке.',
        'Here are all the commits with their messages. The green Code button gives the repository address, and Pages inside Settings puts the site on the internet. We will do that in the next lesson.')
    ],
    help: [
      P("Ko'rsatkich qayerda turganiga qarang.", 'Смотри, где стоит указатель.', 'Look where the pointer is.'),
      P("Kerakli joylar: plyus, profil menyusi, Code, Pull requests, Settings, commitlar.", 'Нужное: плюс, меню профиля, Code, Pull requests, Settings, commits.', 'What you need: the plus, the profile menu, Code, Pull requests, Settings, commits.'),
      P("Yangi maktabga kelgan birinchi kunga o'xshaydi: yo'laklarni aylanib, nima qayerdaligini bilib olasiz.", 'Как первый день в новой школе: обходишь коридоры и запоминаешь, где что.', 'Like the first day at a new school: you walk the halls and learn where everything is.')
    ] },
  s3: { steps: [TX.s3.steps[0],
    P("Endi yuboramiz: git push, minus u, origin, main. Push, ya'ni yuborish degani. Lekin birinchi marta Git so'raydi: bu GitHub hisobi kimniki? GitHub hisobini Gitga bir marta ulaymiz.",
      'Теперь отправляем: git push, минус u, origin, main. Push значит «отправить». Но в первый раз Git спросит: чей это аккаунт GitHub? Привяжем аккаунт GitHub к Git один раз.',
      "Now we send it: git push, minus u, origin, main. Push means send. But the first time, Git asks: whose GitHub account is this? We connect the GitHub account to Git once."),
    P("Mana, Git Credential Manager oynasi chiqdi. U Git bilan birga o'rnatilgan, GitHub'ga kirishni eslab qoladi. Sign in with your browser tugmasini bosamiz. Brauzerda GitHub ruxsat so'raydi: Authorize tugmasini bosamiz. Parolni terminalga yozmaymiz: bu usul ikki ming yigirma birinchi yildan beri ishlamaydi. Bir marta ulasangiz, Git boshqa so'ramaydi.",
      'Вот окно Git Credential Manager. Он поставился вместе с Git и запоминает вход в GitHub. Нажимаем Sign in with your browser. В браузере GitHub просит разрешения: нажимаем Authorize. Пароль в терминал не пишем: так не работает с 2021 года. Привязали один раз, и больше Git не спрашивает.',
      "Here's the Git Credential Manager window. It was installed together with Git and remembers your GitHub sign-in. We press Sign in with your browser. In the browser GitHub asks for permission: we press Authorize. We don't type a password into the terminal: that hasn't worked since 2021. Connect once, and Git won't ask again."),
    TX.s3.steps[2], TX.s3.steps[3]] },
  s1: { eyebrow: P('Repozitoriy', 'Репозиторий', 'Repository'), ask: P("GitHub saytida repozitoriy yaratilishini kuzating", 'Смотри, как создают репозиторий на GitHub', 'Watch a repository being created on GitHub'),
    askDone: P("Bo'sh repozitoriy va uning manzili", 'Пустой репозиторий и его адрес', 'An empty repository and its address') },
  s2: { eyebrow: P('Yarating', 'Создай', 'Create'), ask: P('sayt degan repozitoriy yarating', 'Создай репозиторий sayt', 'Create a repository called sayt'), askDone: P('Repozitoriy tayyor', 'Репозиторий готов', 'The repository is ready'),
    hints: [P("Ko'rsatkichga qarang: avval New, keyin nom.", 'Смотри на указатель: сначала New, потом имя.', 'Follow the pointer: first New, then the name.'), P('Nomi: sayt. Keyin Create repository.', 'Имя — sayt, потом Create repository.', 'The name is sayt, then Create repository.')] },
  s3: { eyebrow: P('Ulash va yuborish', 'Связать и отправить', 'Connect and send'), ask: P('remote va push ishini kuzating', 'Смотри, как работают remote и push', 'Watch remote and push at work'),
    askDone: P("Fayllar GitHub saytida", 'Файлы на GitHub', 'The files are on GitHub') },
  s4: { eyebrow: P("Nima bo'ladi?", 'Что будет?', 'What happens?'), askDone: P("push'ni to'g'ri tushundingiz", 'push понят верно', 'You understood push'),
    right: [P("To'g'ri!", 'Верно!', 'Right!'), P('Barakalla!', 'Молодец!', 'Well done!'), P("Zo'r!", 'Здорово!', 'Great!')] },
  s5: { eyebrow: P('Yuboramiz', 'Отправляем', 'Sending'), askDone: P('Sayt GitHub saytida', 'Сайт на GitHub', 'The site is on GitHub'),
    hints: [P("Manzilni GitHub sahifasidagi nusxalash tugmasi beradi.", 'Адрес даст кнопка копирования на странице GitHub.', 'The copy button on the GitHub page gives the address.'), P('git remote add origin manzil, keyin git push -u origin main.', 'git remote add origin адрес, потом git push -u origin main.', 'git remote add origin address, then git push -u origin main.')],
    right: [P("To'g'ri! Git manzilni eslab qoldi.", 'Верно! Git запомнил адрес.', 'Right! Git remembered the address.'), TX.s5.right] },
  s6: { eyebrow: P('Tartib', 'Порядок', 'Order'), ask: P('Qatorlarni bajarilish tartibida bosing', 'Нажми строки в порядке выполнения', 'Tap the lines in the order they run'), askDone: P('Rasm GitHub saytida', 'Фото на GitHub', 'The photo is on GitHub'),
    right: P("Zo'r! O'zgarish saqlandi va GitHub saytiga ketdi.", 'Здорово! Правка сохранена и ушла на GitHub.', 'Great! The change is saved and sent to GitHub.') },
  s7: { eyebrow: P('Tuzatamiz', 'Чиним', 'Fixing'), ask: P('Muammoli qatorni bosing', 'Нажми строку с проблемой', 'Tap the line with the problem'), askDone: P('Sayt GitHub saytida', 'Сайт на GitHub', 'The site is on GitHub'),
    why: { below: P("Bu qator hali ishlamadi. Muammo tepada.", 'Эта строка ещё не запускалась. Проблема выше.', "This line hasn't run yet. The problem is above.") } },
  s8: { eyebrow: P('Yangilik', 'Своё обновление', 'Your update'), ask: P("Yangilik qo'shing, saqlang va GitHub saytiga yuboring", 'Добавь новинку, сохрани и отправь на GitHub', 'Add something new, save it and send it to GitHub'), askDone: P('Yangilik internetda', 'Новинка в интернете', 'The update is online') },
  e2: { eyebrow: P('Xulosa', 'Итог', 'Summary'), eyebrowNext: TX.e2.eyebrow,
    roles: [P('GitHub saytida repozitoriy', 'репозиторий на GitHub', 'a repository on GitHub'), P('remote add origin — manzil', 'remote add origin — адрес', 'remote add origin: the address'),
      P('push -u origin main — birinchi marta', 'push -u origin main — в первый раз', 'push -u origin main: the first time'), P('keyin — git push', 'дальше — git push', 'after that: git push')] }
});
const URL0 = 'https://github.com/kodi/sayt.git';
const B4 = () => gkSiteHist(GK_H4);
const H0 = () => gkHubNew(B4(), 'sayt');
const REM = () => gkHist(H0(), ['git remote add origin ' + URL0]).S;
const PUSHED = () => gkHist(REM(), ['git push -u origin main']).S;
const R_ = (S) => gkSiteRp(S).R;
const hubTip = (S) => gkHubTip(S, 'sayt', 'main');
const locTip = (S) => R_(S).br.main;
const W = (fn, msg) => () => ({ S: fn(), hist: msg ? [{ k: 'out', t: msg, c: 'd' }] : [] });
const HubCol = ({ S, page, v, pt, press, on, dis }) => <div className="gk-col"><GHub S={S} name="sayt" page={page} v={v || {}} pt={pt} press={press} on={on} dis={dis} /></div>;
const TH = ({ term, typed, f, page, v }) => (
  <>
    {f ? <GkInTerm term={term} f={f} /> : <GTerm hist={term.hist} prompt={gkPrompt(term.S)} typed={term.typed !== null ? term.typed : typed} />}
    <HubCol S={term.S} page={page || (gkHubRepo(term.S, 'sayt') ? 'repo' : 'home')} v={v} on={f ? (id) => { if (id === 'copy') f.setVal((f.val ? f.val.replace(/\s*$/, ' ') : '') + URL0); } : null} />
  </>
);
// Окно Git Credential Manager при первом push (12.12.2026, заказчик: «я про регистрацию через сам гит, когда гитхаб аккаунт привязываю»):
// Git для Windows ставит этот помощник сам; он открывает браузер, GitHub спрашивает разрешение, вход запоминается.
const GPtB = ({ k, pt, press, cls, children }) => <span data-pt={k} className={cls + (pt === k ? ' gk-pt' + (press ? ' is-press' : '') : '')}>{children}{pt === k ? <i className="gk-ptr" aria-hidden="true" /> : null}</span>;
const G10Gcm = ({ pt, press }) => (
  <div className="g10-gcm" translate="no">
    <div className="g10-gcm-bar"><span>Git Credential Manager</span><span className="g10-gcm-x">&#8212; &#10005;</span></div>
    <div className="g10-gcm-b">
      <G10Cat s={40} c="#1F2328" />
      <b>Connect to GitHub</b>
      <GPtB k="gcm-browser" pt={pt} press={press} cls="g10-gcm-btn">Sign in with your browser</GPtB>
      <span className="g10-gcm-or">or</span>
      <span className="g10-gcm-btn is-2">Sign in with a code</span>
      <small>Don't have an account? <u>Sign up</u></small>
    </div>
  </div>
);
const ShowH = ({ term, ctx, d }) => {
  const h = ghOf(ctx, d);
  return (
    <>
      {term.hist.length || term.typed ? <GTerm hist={term.hist} prompt={gkPrompt(term.S)} typed={h.typing ? 'git push -u origin main' : term.typed} /> : null}
      <div className={'gk-col' + (term.hist.length || term.typed ? '' : ' gk-wide')}>
        {h.vs ? <GVsSign pt={h.pt} press={h.press} /> : null}
        <GHub S={term.S} name="sayt" page={h.page} v={h.v} pt={h.vs || h.gcm ? null : h.pt} press={h.press} />
        {h.gcm ? <G10Gcm pt={h.pt} press={h.press} /> : null}
      </div>
    </>
  );
};
function whyPush(line, res) {
  const t = String(line || '').trim();
  if (!t) return null;
  if (GK_CYR.test(t)) return P('Klaviatura ruschada qolibdi: lotin harflari bilan yozing.', 'Раскладка русская: пиши латиницей.', 'The keyboard is in Russian: type in Latin letters.');
  if (/^git\S/i.test(t) || /^git\s+(remote|push)\S/i.test(t)) return P("So'zlar o'rtasida bo'sh joy kerak.", 'Между словами нужен пробел.', 'Words need a space between them.');
  if (/password|parol|пароль/i.test(t)) return 'password';
  if (/^git\s+remote\s+origin\b/.test(t)) return 'noAdd';
  if (res.r && res.r.exists) return 'remoteExists';
  if (res.r && res.r.notFound) return 'badUrl';
  if (res.r && res.r.noSrc) return 'master';
  if (res.r && res.r.noRemote && /^git\s+push/.test(t)) return 'noOrigin';
  if (res.r && res.r.badAdd) return P("Kerak: git remote add origin va manzil.", 'Нужно: git remote add origin и адрес.', 'You need: git remote add origin and the address.');
  if (res.r && res.r.near) return P("Git bu so'zni tanimadi. Uning javobini o'qing.", 'Git не узнал слово. Прочитай его ответ.', "Git didn't know the word. Read its answer.");
  return null;
}
const NEWS = gkBody('<p>Yangilik: robot klubi ochildi!</p>');
const CARDS8 = [
  { label: P("Yangilik qo'shish", 'Добавить новость', 'Add news'), act: NEWS },
  { label: P('Menyu', 'Меню', 'Menu'), act: GK_ED.menu },
  { label: P('Aloqa', 'Контакты', 'Contacts'), act: GK_ED.aloqa }
];
let S8_N = 0;

// ── Показы «Регистрация на GitHub» и «Знакомство с GitHub» (12.12.2026, заказчик: «покажи от и до регистрацию и ознакомь ученика
// со всеми нужными ему штуками в гитхабе»). Симулятор: окно Chrome во всю сцену, указатель сам нажимает и печатает, ученик смотрит.
function G10Typed({ text, ms }) {
  const [n, setN] = useState(reduceMotion() ? text.length : 0);
  useEffect(() => { if (n >= text.length) return undefined; const t = setTimeout(() => setN(n + 1), ms || 70); return () => clearTimeout(t); }, [n, text]); // eslint-disable-line react-hooks/exhaustive-deps
  return <>{text.slice(0, n)}{n < text.length ? <i className="g10-caret" aria-hidden="true" /> : null}</>;
}
const Pt10 = ({ x, k, cls, children, tag }) => { const T = tag || 'span'; return <T data-pt={k} className={(cls || '') + (x.pt === k ? ' is-aim' : '')}>{children}</T>; };
const G10Cat = ({ s, c }) => (
  <svg viewBox="0 0 16 16" width={s || 22} height={s || 22} aria-hidden="true" className="g10-cat"><path fill={c || 'currentColor'} d="M8 0C3.6 0 0 3.6 0 8c0 3.5 2.3 6.5 5.5 7.6.4.1.5-.2.5-.4v-1.4c-2.2.5-2.7-1-2.7-1-.4-.9-.9-1.2-.9-1.2-.7-.5.1-.5.1-.5.8.1 1.2.8 1.2.8.7 1.3 1.9.9 2.4.7.1-.5.3-.9.5-1.1-1.8-.2-3.6-.9-3.6-4 0-.9.3-1.6.8-2.1-.1-.2-.4-1 .1-2.1 0 0 .7-.2 2.2.8.6-.2 1.3-.3 2-.3s1.4.1 2 .3c1.5-1 2.2-.8 2.2-.8.4 1.1.2 1.9.1 2.1.5.6.8 1.3.8 2.1 0 3.1-1.9 3.7-3.6 3.9.3.3.5.8.5 1.5v2.2c0 .2.1.5.6.4A8 8 0 0 0 16 8c0-4.4-3.6-8-8-8z" /></svg>
);
const G10I = ({ n }) => {
  const d = {
    menu: <path d="M2 4h12M2 8h12M2 12h12" />, search: <><circle cx="7" cy="7" r="4.5" /><path d="M10.5 10.5L14 14" /></>, plus: <path d="M8 3v10M3 8h10" />,
    bell: <><path d="M4 11V7a4 4 0 0 1 8 0v4l1.2 1.2H2.8z" /><path d="M6.5 14a1.5 1.5 0 0 0 3 0" /></>, repo: <><path d="M3 2.5h8.5a1 1 0 0 1 1 1v9.5H4.5a1.5 1.5 0 0 1-1.5-1.5z" /><path d="M3 11.5a1.5 1.5 0 0 1 1.5-1.5h8" /></>,
    dir: <path d="M1.8 3.5h4l1.3 1.5h7v7.5a1 1 0 0 1-1 1H1.8a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1z" />, file: <><path d="M3.5 1.5h6l3 3v10h-9z" /><path d="M9.5 1.5v3h3" /></>,
    branch: <><circle cx="4.5" cy="3.5" r="1.5" /><circle cx="4.5" cy="12.5" r="1.5" /><circle cx="11.5" cy="5" r="1.5" /><path d="M4.5 5v6M11.5 6.5c0 3-7 2.5-7 4.5" /></>,
    clock: <><circle cx="8" cy="8" r="6" /><path d="M8 4.5V8l2.5 1.5" /></>, ok: <path d="M3 8.5l3 3 7-7" />, code: <path d="M5.5 4L2 8l3.5 4M10.5 4L14 8l-3.5 4" />,
    pr: <><circle cx="4" cy="3.5" r="1.5" /><circle cx="4" cy="12.5" r="1.5" /><circle cx="12" cy="12.5" r="1.5" /><path d="M4 5v6M12 11V6.5a2 2 0 0 0-2-2H7.5M9 3l-1.5 1.5L9 6" /></>,
    gear: <><circle cx="8" cy="8" r="2.2" /><path d="M8 1.5v2M8 12.5v2M1.5 8h2M12.5 8h2M3.4 3.4l1.4 1.4M11.2 11.2l1.4 1.4M3.4 12.6l1.4-1.4M11.2 4.8l1.4-1.4" /></>,
    dot: <circle cx="8" cy="8" r="5.5" />, play: <><circle cx="8" cy="8" r="6" /><path d="M6.5 5.5l4 2.5-4 2.5z" /></>, table: <><rect x="2" y="2.5" width="12" height="11" rx="1" /><path d="M2 6h12M6 6v7.5" /></>,
    shield: <path d="M8 1.5l5.5 2v4c0 3.4-2.4 5.8-5.5 7-3.1-1.2-5.5-3.6-5.5-7v-4z" />, graph: <path d="M2 13.5h12M4 11V8M7 11V4.5M10 11V6.5M13 11V3" />,
    person: <><circle cx="8" cy="5.5" r="2.8" /><path d="M2.5 14c.8-2.8 3-4 5.5-4s4.7 1.2 5.5 4" /></>, star: <path d="M8 1.8l1.9 3.9 4.3.6-3.1 3 .7 4.3L8 11.6l-3.8 2 .7-4.3-3.1-3 4.3-.6z" />,
    signout: <><path d="M6 2.5H3a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h3" /><path d="M10 5l3 3-3 3M13 8H6" /></>, mail: <><rect x="1.5" y="3" width="13" height="10" rx="1.2" /><path d="M2 4l6 5 6-5" /></>
  }[n];
  return <svg className="g10-i" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{d}</svg>;
};
const G10_ADDR = { tab: 'New Tab', land: 'github.com', signup: 'github.com/signup', verify: 'github.com/signup', code: 'github.com/account_verifications', signin: 'github.com/login',
  dash: 'github.com', profile: 'github.com/kodi', repo: 'github.com/kodi/sayt', commits: 'github.com/kodi/sayt/commits/main' };
const G10_TITLE = { tab: 'New Tab', land: 'GitHub', signup: 'Join GitHub', verify: 'Join GitHub', code: 'Verify email', signin: 'Sign in to GitHub', dash: 'GitHub', profile: 'kodi (Kodi)', repo: 'kodi/sayt', commits: 'Commits · kodi/sayt' };
// Шапка GitHub после входа: меню, логотип, поиск, «+», уведомления, аватар
const G10Head = ({ x, crumb }) => (
  <div className="g10-gh-top">
    <Pt10 x={x} k="burger" cls="g10-hb"><G10I n="menu" /></Pt10>
    <Pt10 x={x} k="logo" cls="g10-hl"><G10Cat s={26} /></Pt10>
    <b className="g10-crumb">{crumb}</b>
    <span className="g10-sp" />
    <Pt10 x={x} k="search" cls="g10-hs"><G10I n="search" /><span>Type <kbd>/</kbd> to search</span></Pt10>
    <Pt10 x={x} k="plus" cls="g10-hb is-wide"><G10I n="plus" /><small>&#9662;</small></Pt10>
    <Pt10 x={x} k="bell" cls="g10-hb"><G10I n="bell" /></Pt10>
    <Pt10 x={x} k="av" cls="g10-av">K</Pt10>
    {x.menu ? <div className="g10-umenu">
      <div className="g10-um-h"><b className="g10-av sm">K</b><span><b>kodi</b><small>Kodi</small></span></div>
      <i className="g10-sep" />
      <Pt10 x={x} k="prof" cls="g10-um-i"><G10I n="person" />Your profile</Pt10>
      <span className="g10-um-i"><G10I n="repo" />Your repositories</span>
      <span className="g10-um-i"><G10I n="star" />Your stars</span>
      <i className="g10-sep" />
      <span className="g10-um-i"><G10I n="gear" />Settings</span>
      <i className="g10-sep" />
      <span className="g10-um-i"><G10I n="signout" />Sign out</span>
    </div> : null}
  </div>
);
// история репозитория на GitHub: коммиты новые сверху, у файла — последний коммит, который его менял
function g10Hub(S) {
  const h = gkHubRepo(S, 'sayt');
  if (!h) return { list: [], files: [] };
  const list = Object.values(h.commits).sort((a, b) => a.n - b.n);
  const last = {}; let prev = {};
  list.forEach((c) => { Object.keys(c.snap).forEach((p) => { if (JSON.stringify(c.snap[p]) !== JSON.stringify(prev[p])) last[p.split('/')[0]] = c.msg; }); prev = c.snap; });
  const top = {}; Object.keys(list.length ? list[list.length - 1].snap : {}).forEach((p) => { const k = p.split('/'); top[k[0]] = k.length > 1 ? 'dir' : 'file'; });
  const files = Object.keys(top).sort((a, b) => (top[a] === top[b] ? (a < b ? -1 : 1) : top[a] === 'dir' ? -1 : 1)).map((k) => ({ k, t: top[k], msg: last[k] || '' }));
  return { list: list.slice().reverse(), files };
}
// клетки «зелёных квадратиков» профиля: 20 недель × 7 дней, зелёные — дни с commit (вымышленные, кроме последних)
const G10_GRID = Array.from({ length: 140 }, (_, i) => (i > 118 ? [2, 0, 3, 1, 0, 4, 2, 0, 1, 3, 2, 0, 0, 1, 2, 3, 4, 1, 2, 3, 4][i - 119] : (i * 7 + 3) % 23 === 0 ? 1 : 0));
function G10Page({ x, S }) {
  const sc = x.sc || 'tab';
  if (sc === 'tab') return <div className="g10-newtab"><b className="g10-gword"><i style={{ color: '#4285F4' }}>G</i><i style={{ color: '#EA4335' }}>o</i><i style={{ color: '#FBBC05' }}>o</i><i style={{ color: '#4285F4' }}>g</i><i style={{ color: '#34A853' }}>l</i><i style={{ color: '#EA4335' }}>e</i></b><span className="g10-gs">Search Google or type a URL</span></div>;
  if (sc === 'land') return (
    <div className="g10-land">
      <div className="g10-land-top"><G10Cat s={30} c="#fff" /><span>Product</span><span>Solutions</span><span>Resources</span><span>Open Source</span><span>Pricing</span><span className="g10-sp" /><span>Sign in</span><Pt10 x={x} k="signup" cls="g10-land-up">Sign up</Pt10></div>
      <div className="g10-land-hero"><b>Build and ship software on a single, collaborative platform</b><span>Join the world's most widely adopted developer platform.</span>
        <div className="g10-land-f"><span className="g10-land-in">Enter your email</span><span className="g10-land-btn">Sign up for GitHub</span></div></div>
    </div>
  );
  if (sc === 'signup' || sc === 'verify') return (
    <div className="g10-su">
      <div className="g10-su-l"><b>Create your free account</b><span>Explore GitHub's core features for individuals and organizations.</span><i className="g10-su-art" /></div>
      <div className="g10-su-r g10-scroll">
        <div className="g10-su-top">Already have an account? <u>Sign in &rarr;</u></div>
        {sc === 'signup' ? <>
          <b className="g10-h2">Sign up for GitHub</b>
          <label className="g10-lab">Email<em>*</em></label>
          <Pt10 x={x} k="em" cls={'g10-in' + (x.em ? ' is-fill' : '')}>{x.em ? <G10Typed text="kodi.dev@gmail.com" ms={60} /> : <span className="g10-ph">Email</span>}</Pt10>
          <label className="g10-lab">Password<em>*</em></label>
          <Pt10 x={x} k="pw" cls={'g10-in' + (x.pw ? ' is-fill' : '')}>{x.pw ? <G10Typed text={'•'.repeat(14)} ms={90} /> : <span className="g10-ph">Password</span>}</Pt10>
          <small className={'g10-hint' + (x.pwOk ? ' is-ok' : '')}>Password should be at least 15 characters OR at least 8 characters including a number and a lowercase letter.</small>
          <label className="g10-lab">Username<em>*</em></label>
          <Pt10 x={x} k="un" cls={'g10-in' + (x.un ? ' is-fill' : '')}>{x.un ? <G10Typed text="kodi" ms={110} /> : <span className="g10-ph">Username</span>}</Pt10>
          <small className={'g10-hint' + (x.unOk ? ' is-ok' : '')}>{x.unOk ? 'kodi is available.' : 'Username may only contain alphanumeric characters or single hyphens.'}</small>
          <label className="g10-lab">Your Country/Region<em>*</em></label>
          <Pt10 x={x} k="cty" cls="g10-in is-sel">{x.cty ? 'Uzbekistan' : <span className="g10-ph">Select a country</span>}<small>&#9662;</small></Pt10>
          <span className="g10-chk"><i />Receive occasional product updates and announcements</span>
          <Pt10 x={x} k="create" cls="g10-dark-btn">Create account &rsaquo;</Pt10>
        </> : <>
          <b className="g10-h2">Verify your account</b>
          <div className="g10-puz">
            {x.puz === 'ok' ? <span className="g10-puz-ok"><G10I n="ok" />Verification complete</span>
              : x.puz === 'run' ? <><span className="g10-puz-q">Use the arrows to rotate the object to face in the direction of the hand.</span><span className="g10-puz-pic"><i className="g10-puz-obj" /><i className="g10-puz-hand" /></span></>
              : <><span className="g10-puz-q">Protecting your account</span><Pt10 x={x} k="puzzle" cls="g10-blue-btn">Start puzzle</Pt10></>}
          </div>
        </>}
      </div>
    </div>
  );
  if (sc === 'code') return (
    <div className="g10-mid">
      <G10Cat s={40} />
      <b className="g10-h2">You're almost done!</b>
      <span className="g10-muted">We sent a launch code to <b>k***@gmail.com</b></span>
      <span className="g10-lab">Enter code</span>
      <Pt10 x={x} k="cbox" cls="g10-code">{'48203715'.split('').map((d, i) => <i key={i} style={x.code ? { animationDelay: (i * 0.16) + 's' } : null} className={x.code ? 'is-on' : ''}>{x.code ? d : ''}</i>)}</Pt10>
      <span className="g10-green-btn is-wide">Continue</span>
    </div>
  );
  if (sc === 'signin') return (
    <div className="g10-mid">
      <G10Cat s={44} />
      <b className="g10-h2 is-light">Sign in to GitHub</b>
      <div className="g10-sibox">
        <label className="g10-lab">Username or email address</label>
        <Pt10 x={x} k="siu" cls={'g10-in' + (x.si ? ' is-fill' : '')}>{x.si ? <G10Typed text="kodi" ms={110} /> : null}</Pt10>
        <label className="g10-lab">Password <u>Forgot password?</u></label>
        <span className={'g10-in' + (x.si ? ' is-fill' : '')}>{x.si ? <G10Typed text={'•'.repeat(14)} ms={70} /> : null}</span>
        <Pt10 x={x} k="sib" cls="g10-green-btn is-wide">Sign in</Pt10>
      </div>
      <span className="g10-sibox is-small">New to GitHub? <u>Create an account</u></span>
    </div>
  );
  const hub = g10Hub(S);
  if (sc === 'dash') return (
    <div className="g10-gh">
      <G10Head x={x} crumb="Dashboard" />
      <div className="g10-dash">
        <div className="g10-dash-l">
          <div className="g10-row"><b>Top repositories</b><Pt10 x={x} k="newrepo" cls="g10-green-btn is-sm"><G10I n="repo" />New</Pt10></div>
          {hub.list.length ? <Pt10 x={x} k="drepo" cls="g10-dl"><b className="g10-av sm">K</b>kodi/sayt</Pt10> : <span className="g10-muted">Create your first project. Ready to start building? Create a repository for a new idea.</span>}
        </div>
        <div className="g10-dash-c">
          <b className="g10-h3">Home</b>
          {hub.list.length ? <div className="g10-feed"><b className="g10-av sm">K</b><span><b>kodi</b> pushed to <b>kodi/sayt</b><small>{hub.list.length} commits</small></span></div>
            : <div className="g10-card"><b>Start writing code</b><span>Start a new repository</span><span className="g10-green-btn is-sm">Create a new repository</span></div>}
        </div>
      </div>
    </div>
  );
  if (sc === 'profile') return (
    <div className="g10-gh">
      <G10Head x={x} crumb="kodi" />
      <div className="g10-prof">
        <div className="g10-prof-l"><b className="g10-av big">K</b><b className="g10-pname">Kodi</b><span className="g10-muted">kodi</span><span className="g10-btn is-wide">Edit profile</span></div>
        <div className="g10-prof-r">
          <b className="g10-h3">Popular repositories</b>
          <Pt10 x={x} k="prepo" cls="g10-pcard"><b>sayt</b><small>Public</small><span className="g10-muted">HTML</span></Pt10>
          <b className="g10-h3">{hub.list.length + 37} contributions in the last year</b>
          <Pt10 x={x} k="grid" cls="g10-grid">{G10_GRID.map((v, i) => <i key={i} className={'is-' + v} />)}</Pt10>
          <span className="g10-legend">Less <i className="is-0" /><i className="is-1" /><i className="is-2" /><i className="is-3" /><i className="is-4" /> More</span>
        </div>
      </div>
    </div>
  );
  const tabs = [['code', 'Code'], ['dot', 'Issues'], ['pr', 'Pull requests'], ['play', 'Actions'], ['table', 'Projects'], ['shield', 'Security'], ['graph', 'Insights'], ['gear', 'Settings']];
  const need = { Code: 1, 'Pull requests': 1, Settings: 1 };
  const head = (
    <>
      <G10Head x={x} crumb="kodi / sayt" />
      <Pt10 x={x} k="tabs" cls={'g10-tabs' + (x.need ? ' is-need is-aim' : '')}>{tabs.map(([i, t]) => <span key={t} data-pt={t === 'Pull requests' ? 'tpr' : undefined} className={(t === 'Code' ? 'is-on' : '') + (need[t] ? ' is-need' : '')}><G10I n={i} />{t}</span>)}</Pt10>
    </>
  );
  if (sc === 'repo') return (
    <div className="g10-gh">
      {head}
      <div className="g10-repo">
        <div className="g10-row"><b className="g10-rname"><G10I n="repo" />sayt</b><small className="g10-pub">Public</small></div>
        <div className="g10-row"><span className="g10-btn"><G10I n="branch" />main &#9662;</span><span className="g10-sp" /><span className="g10-btn">Go to file</span><Pt10 x={x} k="codebtn" cls="g10-green-btn is-sm"><G10I n="code" />Code &#9662;</Pt10></div>
        <Pt10 x={x} k="files" cls="g10-files">
          <div className="g10-fh"><b className="g10-av sm">K</b><b>kodi</b><span className="g10-muted">{hub.list[0] ? hub.list[0].msg : ''}</span><span className="g10-sp" /><Pt10 x={x} k="ncommits" cls="g10-nc"><G10I n="clock" />{hub.list.length} Commits</Pt10></div>
          {hub.files.map((f) => <div key={f.k} className="g10-fr"><G10I n={f.t} /><span>{f.k}</span><span className="g10-muted">{f.msg}</span><small>now</small></div>)}
        </Pt10>
      </div>
    </div>
  );
  return (
    <div className="g10-gh">
      {head}
      <div className="g10-repo">
        <b className="g10-h2 is-light">Commits</b>
        <div className="g10-row"><span className="g10-btn"><G10I n="branch" />main &#9662;</span></div>
        <div className="g10-cday"><G10I n="dot" />Commits on Dec 12, 2026</div>
        <div className="g10-files">{hub.list.map((c) => <div key={c.id} className="g10-cr"><span><b>{c.msg}</b><small><b className="g10-av xs">K</b>kodi committed now</small></span><code>{String(c.id).slice(0, 7)}</code></div>)}</div>
      </div>
    </div>
  );
}
// Сцена: окно Chrome во всё свободное место, курсор (на телефоне палец) едет к [data-pt] и нажимает.
function G10Scene({ x, S }) {
  const ref = useRef(null); const inRef = useRef(null);
  const [pos, setPos] = useState(null);
  const sc = x.sc || 'tab';
  const fit = () => {
    const st = ref.current, el = inRef.current; if (!st || !el) return;
    const SW = st.clientWidth, SH = st.clientHeight; if (!SW || !SH) return;
    const wMin = SW < 700 ? 380 : 760, hMin = SW < 700 ? 460 : 470;
    const z = Math.max(0.5, Math.min(SW / wMin, SH / hMin, 1.6));
    el.style.zoom = String(z); el.style.width = Math.min(SW / z, wMin * 1.35) + 'px'; el.style.height = (SH / z) + 'px';
  };
  const measure = () => {
    const st = ref.current; if (!st) return;
    const el = x.pt ? st.querySelector('[data-pt="' + x.pt + '"]') : null;
    const R = st.getBoundingClientRect(); if (!R.width) return;
    const sc0 = el && el.closest('.g10-scroll');
    if (sc0) { const a = sc0.getBoundingClientRect(), e = el.getBoundingClientRect(); if (e.bottom > a.bottom - 6 || e.top < a.top) sc0.scrollTop += e.top - a.top - sc0.clientHeight / 3; }
    const k = st.offsetWidth / R.width;
    if (!el) { setPos((p) => p || { l: st.offsetWidth * 0.84, t: st.offsetHeight * 0.88 }); return; }
    const r = el.getBoundingClientRect();
    setPos({ l: (r.left - R.left + Math.min(r.width * 0.6, r.width - 8)) * k, t: (r.top - R.top + r.height * 0.6) * k });
  };
  useLayoutEffect(() => { fit(); });
  useLayoutEffect(() => { measure(); const t1 = setTimeout(measure, 90), t2 = setTimeout(measure, 330), t3 = setTimeout(measure, 650); return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); }; },
    [x.pt, sc, x.menu, x.em, x.pw, x.un, x.cty, x.puz, x.code, x.si, x.mail]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (typeof ResizeObserver === 'undefined' || !ref.current) return undefined;
    const ro = new ResizeObserver(() => { fit(); measure(); }); ro.observe(ref.current);
    return () => ro.disconnect();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div className="g10-stage" ref={ref}>
      <div className="g10-fit" ref={inRef} translate="no">
        <div className="g10-win">
          <div className="g10-bar"><span className="g10-tab">{G10_TITLE[sc] || 'GitHub'}</span>
            <span className="g10-addr">{sc === 'tab' ? (x.typ ? <G10Typed text="github.com" ms={95} /> : <span className="g10-ph">Search Google or type a URL</span>) : G10_ADDR[sc]}</span><span className="g10-wb">&#8212; &#9633; &#10005;</span></div>
          <div key={sc} className="g10-body"><G10Page x={x} S={S} /></div>
          {x.mail ? <div className="g10-mail">
            <div className="g10-mail-h"><G10I n="mail" />Gmail</div>
            <b>[GitHub] Please verify your email address</b>
            <span>Here's your GitHub launch code, @kodi!</span>
            <b className="g10-mail-code">48203715</b>
            <small>Continue signing up for GitHub by entering the code above.</small>
          </div> : null}
        </div>
      </div>
      {pos ? <i className={'g10-cur' + (x.press ? ' is-press' : '')} style={{ left: pos.l + 'px', top: pos.t + 'px' }} aria-hidden="true" /> : null}
      {pos && x.pc ? <i key={'c' + x.pc} className="g10-click" style={{ left: pos.l + 'px', top: pos.t + 'px' }} aria-hidden="true" /> : null}
    </div>
  );
}
const g10 = (o, wait) => ({ act: (term, x) => Object.assign(x, { press: false }, o), wait: wait || 600 });
const g10p = (wait) => ({ act: (term, x) => { x.press = true; x.pc = (x.pc || 0) + 1; }, wait: wait || 750 });
const SR_SCRIPT = [
  { say: 0 }, g10({ typ: true }, 1500), g10({ sc: 'land', typ: false, pt: 'signup' }, 900),
  { say: 1, pose: 'point' }, g10p(), g10({ sc: 'signup', pt: 'em' }, 800),
  { say: 2, pose: 'point' }, g10p(), g10({ em: true }, 1700),
  { say: 3, pose: 'rule' }, g10({ pt: 'pw' }, 600), g10p(), g10({ pw: true }, 1600), g10({ pwOk: true }, 500),
  { say: 4, pose: 'explain' }, g10({ pt: 'un' }, 600), g10p(), g10({ un: true }, 900), g10({ unOk: true }, 600),
  { say: 5, pose: 'point' }, g10({ pt: 'cty' }, 600), g10p(), g10({ cty: true, pt: 'create' }, 900), g10p(), g10({ sc: 'verify', pt: 'puzzle' }, 900),
  { say: 6, pose: 'explain' }, g10p(), g10({ puz: 'run', pt: null }, 1800), g10({ puz: 'ok' }, 900), g10({ sc: 'code', mail: true }, 900),
  { say: 7, pose: 'point' }, g10({ pt: 'cbox' }, 600), g10p(), g10({ code: true }, 1900), g10({ sc: 'signin', mail: false, pt: 'siu' }, 1000),
  { say: 8, pose: 'smile' }, g10p(), g10({ si: true }, 1500), g10({ pt: 'sib' }, 500), g10p(), g10({ sc: 'dash', pt: 'newrepo' }, 1000),
  { say: 9, pose: 'cheer' }
];
const SR_END = { sc: 'dash', pt: 'newrepo', em: true, pw: true, un: true, cty: true, code: true, si: true };
const ST_SCRIPT = [
  { say: 0 }, g10({ pt: 'burger' }, 900), g10({ pt: 'logo' }, 900), g10({ pt: 'search' }, 900),
  { say: 1, pose: 'point' }, g10({ pt: 'plus' }, 1000), g10({ pt: 'bell' }, 1000),
  { say: 2, pose: 'point' }, g10({ pt: 'av' }, 700), g10p(), g10({ menu: true, pt: 'prof' }, 900), g10p(), g10({ menu: false, sc: 'profile', pt: 'grid' }, 1000),
  { say: 3, pose: 'explain' }, g10({ pt: 'prepo' }, 700), g10p(), g10({ sc: 'repo', pt: 'tpr', need: true }, 1000),
  { say: 4, pose: 'point' }, g10({ pt: 'files', need: false }, 900),
  { say: 5, pose: 'explain' }, g10({ pt: 'ncommits' }, 700), g10p(), g10({ sc: 'commits', pt: null }, 1100),
  { say: 6, pose: 'rule' }
];

const SCREENS = gkScreens([
  { id: 'h2', code: 'HOOK', kind: 'guess', init: W(B4), cmd: 'git push', a: 1, view: (term, ph) => <TH term={term} typed={ph.typed} page="home" /> },
  { id: 'sr', code: 'SHOW', kind: 'show', init: W(B4), sceneCls: 'g10-scene', script: SR_SCRIPT,
    view: (term, x, st0) => <G10Scene x={st0.done ? Object.assign({}, x, SR_END) : x} S={term.S} /> },
  { id: 's1', code: 'SHOW', kind: 'show', init: W(B4),
    script: [{ say: 0 }].concat(ghClick('new', { page: 'new' }), [{ say: 1, pose: 'point' }], ghType('name', 'name', 'sayt'), [{ say: 2, pose: 'explain' }],
      ghClick('create', { page: 'repo', S: (S) => gkHubNew(S, 'sayt') }), [{ say: 3, pose: 'point' }]),
    view: (term, ctx) => <ShowH term={term} ctx={ctx} d={{ page: 'home' }} /> },
  { id: 's2', code: 'ACTION', kind: 'hub', log: 'create-repo', init: W(B4), page: 'home',
    steps: [
      { pt: 'new', do: (id) => (id === 'new' ? { page: 'new', ok: true } : null) },
      { pt: (X) => ((X.v.name || '').trim() === 'sayt' ? 'create' : 'name'),
        do: (id, val, X) => {
          if (id === 'name') return { v: { name: val } };
          if (id !== 'create') return null;
          const n = (X.v.name || '').trim();
          if (!n) return { why: P('Oldin nom yozing: sayt.', 'Сначала напиши имя: sayt.', 'First type the name: sayt.') };
          if (GK_CYR.test(n)) return { why: 'cyr' };
          if (/\s/.test(n)) return { why: 'spaces' };
          if (n.toLowerCase() !== 'sayt') return { why: P('Nomi sayt bo\'lsin: keyingi darslarda shu nom kerak.', 'Пусть имя будет sayt: оно нужно дальше.', 'Make the name sayt: we need it later.') };
          return { S: gkHubNew(X.S, 'sayt'), page: 'repo', ok: true };
        } }
    ],
    view: (term, x) => <div className="gk-col gk-wide">{x.hub}</div> },
  { id: 's3', code: 'SHOW', kind: 'show', init: W(H0),
    script: [{ say: 0 }].concat(ghClick('copy', { v: { copied: true } }), [{ cmd: 'git remote add origin ' + URL0 }, { say: 1, pose: 'explain' }, ghSet({ typing: true }, 700),
      ghSet({ typing: true, gcm: true, pt: 'gcm-browser' }, 900), { say: 2, pose: 'point' }, ghSet({ typing: true, gcm: true, pt: 'gcm-browser', press: true }, 450),
      ghSet({ typing: true, gcm: false, page: 'auth', pt: 'authorize' }, 1100), ghSet({ typing: true, page: 'auth', pt: 'authorize', press: true }, 450),
      ghSet({ typing: true, page: 'authok', pt: null }, 1400), ghSet({ typing: false, page: 'repo', pt: null, v: { copied: false } }, 300),
      { cmd: 'git push -u origin main' }, { say: 3, pose: 'cheer' }, { say: 4, pose: 'rule' }, { cmd: 'git config --global user.email "kodi@users.noreply.github.com"' }]),
    view: (term, ctx) => <ShowH term={term} ctx={ctx} d={{ page: 'repo' }} /> },
  { id: 's4', code: 'PREDICT', kind: 'predict', log: 'predict-push', view: (term, ph) => <TH term={term} typed={ph.typed} />,
    rounds: [
      { init: W(() => gkSub('style.css', '#FFF7F2', '#E0F2FE')(PUSHED()), "# style.css o'zgardi, commit qilinmadi"), cmd: 'git push', a: 1,
        q: P("style.css o'zgardi, commit yo'q. git push-chi?", 'style.css изменён, commit нет. А git push?', "style.css changed, no commit. And git push?"),
        opts: [P("O'zgarish ham ketadi", 'Правка тоже уйдёт', 'The change goes too'), P("Faqat commitlar ketadi, o'zgarish uyda qoladi", 'Уйдут только commit, правка останется дома', 'Only commits go, the change stays at home'), P('Qizil xabar', 'Красная ошибка', 'A red error'), P("Hammasi o'chadi", 'Всё удалится', 'Everything is deleted')] },
      { init: W(PUSHED), a: 3, q: P("Bir marta push -u origin main qildik. Keyingi safar-chi?", 'Один раз сделали push -u origin main. А в следующий раз?', 'We did push -u origin main once. And next time?'),
        opts: [P('Yana -u origin main', 'Снова -u origin main', '-u origin main again'), P('Yana git remote add', 'Снова git remote add', 'git remote add again'), P('Hech narsa kerak emas', 'Ничего не нужно', 'Nothing is needed'), P('Shunchaki git push', 'Просто git push', 'Just git push')] },
      { init: W(REM), a: 0, q: P('origin nima?', 'Что такое origin?', 'What is origin?'),
        opts: [P('GitHub manzilining qisqa nomi', 'Короткое имя адреса GitHub', 'A short name for the GitHub address'), P('Branch nomi', 'Название ветки', 'A branch name'), P('Muallif ismi', 'Имя автора', "The author's name"), P('Buyruq', 'Команда', 'A command')] }
    ] },
  { id: 's5', code: 'LEVEL-1', kind: 'fill', log: 'push-fill', view: (term, f) => <TH term={term} f={f} />,
    rounds: [
      { init: W(H0), sample: 'git remote add origin ' + URL0, goal: (res, l, S0, S) => R_(S).remote.origin === URL0, why: whyPush },
      { keep: true, sample: 'git push -u origin main', goal: (res, l, S0, S) => hubTip(S) === locTip(S) && R_(S).up.main, why: whyPush }
    ] },
  { id: 'st', code: 'SHOW', kind: 'show', init: W(PUSHED), sceneCls: 'g10-scene', script: ST_SCRIPT,
    view: (term, x, st0) => <G10Scene x={st0.done ? Object.assign({}, x, { sc: 'commits', pt: null, menu: false }) : Object.assign({ sc: 'dash' }, x)} S={term.S} /> },
  { id: 's6', code: 'ORDER', kind: 'order', log: 'order-push', init: W(PUSHED), ev: { "# index.html o'zgardi": GK_ED.rasm },
    cards: ['git push', 'git commit -m "Add photo"', "# index.html o'zgardi", 'git add .'],
    goal: (S, lines) => lines[0][0] === '#' && lines[1] === 'git add .' && /commit/.test(lines[2]) && lines[3] === 'git push',
    why: (lines) => { const iA = lines.indexOf('git add .'), iC = lines.findIndex((l) => /commit/.test(l)), iP = lines.indexOf('git push');
      if (iP < iC) return 'pushFirst'; if (iC < iA) return 'commitBeforeAdd'; return null; },
    side: (term) => <HubCol S={term.S} page="repo" /> },
  { id: 's7', code: 'LEVEL-2', kind: 'fix', log: 'fix-push', side: (term) => <HubCol S={term.S} page="repo" />,
    rounds: [
      { init: W(H0), lines: ['git push', 'git push -u origin main'], bad: 0, sample: 'git remote add origin ' + URL0, fix: (res, l, S) => hubTip(S) === locTip(S) },
      { init: W(H0), lines: ['git remote add orign ' + URL0, 'git push -u origin main'], bad: 0, sample: 'git remote add origin ' + URL0, fix: (res, l, S) => hubTip(S) === locTip(S) },
      { init: W(REM), lines: ['git push -u origin master'], bad: 0, sample: 'git push -u origin main', fix: (res, l, S) => hubTip(S) === locTip(S) }
    ] },
  { id: 's8', code: 'CHECK', kind: 'own', log: 'own-push', init: () => { const S = PUSHED(); S8_N = R_(S).order.length; return { S: S, hist: [] }; }, sample: 'git push',
    actions: CARDS8.map((c) => ({ label: c.label, act: c.act })),
    checks: [
      (S) => R_(S).order.length > S8_N,
      (S) => R_(S).order.length > S8_N && hubTip(S) === locTip(S),
      (S) => R_(S).order.length > S8_N && hubTip(S) === locTip(S) && gkHubCount(S, 'sayt') > S8_N
    ],
    why: (line, res, S0, S) => {
      if (res.r && res.r.upToDate) return P("Yuboradigan yangi commit yo'q. Oldin o'zgartiring, add va commit qiling.", 'Нечего отправлять: сначала измени, add и commit.', 'Nothing new to send: change, add and commit first.');
      const k = whyPush(line, res); return k ? (typeof k === 'string' ? C.s5.why[k] : k) : null;
    },
    store: { key: 'git10', val: (S) => ({ message: R_(S).commits[locTip(S)].msg }) }, artifact: { type: 'git-push' },
    view: (term, f) => <TH term={term} f={f} page="repo" v={{ flash: hubTip(term.S) !== null && R_(term.S).order.length > S8_N && hubTip(term.S) === locTip(term.S) }} /> },
  { id: 'e2', code: 'ACHIEVEMENT', kind: 'final', view: () => { const x = gkHist(PUSHED(), ['git log --oneline']); return <><GGraph R={R_(x.S)} small /><HubCol S={x.S} page="repo" /></>; } }
]);
