// =============================================================================
// ЭКРАНЫ УРОКА 26 «Что такое API». Кода React нет — урок про понятие. Учебный JSONPlaceholder — tools/rxengine/rx-api.jsx
// (копия ответов, окно Chrome с сырым JSON, вкладка Network). Курсор показа (tools/mysh) набирает адрес в окне Chrome и
// жмёт строки Network; кнопки урока не жмёт.
// =============================================================================
const USERS = apiGet('/users');
const U2 = apiGet('/users/2');
const ULN = {
  id: apiLine(USERS.text, 'id'), name: apiLine(USERS.text, 'name'), email: apiLine(USERS.text, 'email'), addr: apiLine(USERS.text, 'address'),
  city: apiLine(USERS.text, 'city'), company: apiLine(USERS.text, 'company')
};
ULN.cname = apiLine(USERS.text, 'name', ULN.company);
ULN.name1 = apiLine(USERS.text, 'name', ULN.cname + 2);
const UOBJ = USERS.text.split('\n').map((l, i) => (l === '  {' ? i + 1 : 0)).filter(Boolean);
const SPD = { mv: 650, step: 55 };

// Курсор набирает адрес в окне Chrome: setTyping — набранное, после Enter — done(путь).
function useOpener(root, M) {
  const tm = useRef([]);
  useEffect(() => () => tm.current.forEach(clearTimeout), []);
  const later = (ms, f) => tm.current.push(setTimeout(f, ms * ms1()));
  const open = (path, setTyping, done) => {
    const full = API_HOST + path;
    let t = 120;
    later(t, () => M.go('.kz-br-url', 0.35, 0.5)); t += SPD.mv;
    later(t, () => { M.click(); setTyping(''); }); t += 200;
    for (let i = 1; i <= full.length; i++) { const k = i; later(t, () => setTyping(full.slice(0, k))); t += SPD.step; }
    later(t + 250, () => { sfx('tap', true); setTyping(null); M.hide(); done(path); });
    return t + 250;
  };
  const durOpen = (path) => (120 + SPD.mv + 200 + (API_HOST + path).length * SPD.step + 250) * ms1();
  return { later, open, durOpen };
}
const optL = (s) => L3(s, s, s);

// ── Рисунки ─────────────────────────────────────────────────────────────────────────
const SunCloud = () => (
  <svg viewBox="0 0 64 48" className="r26-wx-ico" aria-hidden="true">
    <circle cx="24" cy="20" r="11" fill="#F5B301" />
    <g stroke="#F5B301" strokeWidth="3" strokeLinecap="round"><path d="M24 3v4M24 33v4M7 20h4M37 20h4M12 8l3 3M33 29l3 3M36 8l-3 3M15 29l-3 3" /></g>
    <path d="M20 42h30a9 9 0 0 0 0-18 12 12 0 0 0-22 4 7 7 0 0 0-8 14z" fill="#fff" stroke="#94A3B8" strokeWidth="2.2" strokeLinejoin="round" />
  </svg>
);
const IcoBrowser = () => (
  <svg viewBox="0 0 48 40" className="r26-node-ico" aria-hidden="true">
    <rect x="2" y="3" width="44" height="34" rx="5" fill="#fff" stroke="#1F2937" strokeWidth="2.4" />
    <path d="M2 12h44" stroke="#1F2937" strokeWidth="2.4" /><circle cx="8" cy="7.5" r="1.6" fill="#FA4F28" /><circle cx="13" cy="7.5" r="1.6" fill="#F5B301" /><circle cx="18" cy="7.5" r="1.6" fill="#22C55E" />
    <rect x="9" y="18" width="18" height="4" rx="2" fill="#CBD5E1" /><rect x="9" y="26" width="28" height="4" rx="2" fill="#E2E8F0" />
  </svg>
);
const IcoServer = () => (
  <svg viewBox="0 0 40 48" className="r26-node-ico" aria-hidden="true">
    {[3, 18, 33].map((y) => <g key={y}><rect x="3" y={y} width="34" height="12" rx="3" fill="#fff" stroke="#1F2937" strokeWidth="2.4" /><circle cx="10" cy={y + 6} r="2" fill="#22C55E" /><path d={'M18 ' + (y + 6) + 'h13'} stroke="#94A3B8" strokeWidth="2.4" strokeLinecap="round" /></g>)}
  </svg>
);
const IcoEnv = () => (
  <svg viewBox="0 0 28 20" className="r26-env-ico" aria-hidden="true"><rect x="1.5" y="1.5" width="25" height="17" rx="2.5" fill="#fff" stroke="#C2410C" strokeWidth="2" /><path d="M2 3l12 9 12-9" fill="none" stroke="#C2410C" strokeWidth="2" strokeLinejoin="round" /></svg>
);

// Надписи приложения погоды — на языке урока (19.12.2026; движка React в уроке нет, переводчика сайта тоже).
const WX = { title: L3('Ob-havo', 'Погода', 'Weather'), city: L3('Toshkent', 'Ташкент', 'Tashkent'), btn: L3('Yangilash', 'Обновить', 'Refresh'), json: L3('Toshkent', 'Tashkent', 'Tashkent') };
// =============================================================================
// S1. КРЮЧОК — приложение погоды Коди: «Toshkent +3°». Ученик жмёт «Yangilash» — число меняется, а из приложения за край
// окна улетает сигнальная полоска «→ ?»: данные не в коде, а где-то далеко.
// =============================================================================
function S1({ p }) {
  const c = C.s1;
  const pick = usePick();
  const log = useLog();
  const [rec, put] = useRec('s1');
  const solved = !!(rec && rec.done);
  const [t, setT] = useState(solved ? 5 : 3);
  const [fly, setFly] = useState(0);
  const [fin, setFin] = useState(solved);
  const [speaker, , spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'think' }]);
  const canTap = useCanAnswer(spoken) && !solved && !fly;
  const tm = useRef([]);
  useEffect(() => () => tm.current.forEach(clearTimeout), []);
  const press = () => {
    if (!canTap) return;
    sfx('tap', true); setFly(1);
    tm.current.push(setTimeout(() => { sfx('pop', true); setT(5); }, 1300 * ms1()));
    tm.current.push(setTimeout(() => {
      put({ done: true }); setFin(true);
      log({ screenId: 's1', type: 'hook-refresh', correct: true, firstTry: true, attempts: 1, hints: 0, depth: 0 });
      sayNow(c.say[1], 'curious');
    }, 1900 * ms1()));
  };
  const done = solved || !!fly;
  const canGo = useAdvanceGate(fin, spoken);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={done ? c.askDone : c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={done ? c.askDone : c.ask} />
        <div className="kz-scene r26-one r26-s1">
          <ApiChrome url="localhost:5173" title={pick(WX.title)} cls="r26-br">
            <div className="r26-wx">
              <div className="r26-wx-card">
                <span className="r26-wx-city">{pick(WX.city)}</span>
                <div className="r26-wx-row"><SunCloud /><b key={t} className="r26-wx-t">+{t}°</b></div>
                <button type="button" data-v="refresh" className={'r26-wx-btn' + (canTap ? ' is-try' : '')} disabled={!canTap} onClick={press}>{pick(WX.btn)}</button>
              </div>
              {fly ? <span className="r26-fly" aria-hidden="true"><i /><b>?</b></span> : null}
            </div>
          </ApiChrome>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S2. ПОКАЗ «Клиент и сервер» — слева браузер (клиент), справа сервер; конверт-запрос летит вправо, коробка-ответ с JSON
// возвращается; на линии — «API». Помощь 1-2-3.
// =============================================================================
function CsDiagram({ ph }) {
  const pick = usePick();
  return (
    <div className="r26-cs" translate="no">
      <div className="r26-node"><IcoBrowser /><b>{pick(UI.client)}</b>{ph >= 3 ? <span className="r26-node-out">{pick(WX.city)} +3°</span> : null}</div>
      <div className="r26-lane">
        <span className="r26-lane-line" />
        <span className={'r26-lab is-q' + (ph >= 1 ? ' is-on' : '')}>{pick(UI.req)} →</span>
        <span className={'r26-lab is-a' + (ph >= 2 ? ' is-on' : '')}>← {pick(UI.res)}</span>
        {ph >= 1 ? <span key="q" className={'r26-env' + (ph >= 2 ? ' is-there' : '')}><IcoEnv /><em>{pick(UI.reqMsg)}</em></span> : null}
        {ph >= 2 ? <span key="a" className="r26-back">{'{ "city": "' + pick(WX.json) + '", "temp": 3 }'}</span> : null}
        {ph >= 4 ? <span className="r26-api">API</span> : null}
      </div>
      <div className="r26-node is-srv"><IcoServer /><b>{pick(UI.server)}</b></div>
    </div>
  );
}
function S2({ p }) {
  const c = C.s2;
  const [rec, put] = useRec('s2');
  const solved = !!(rec && rec.done);
  const [ph, setPh] = useState(solved ? 4 : 0);
  const tm = useRef([]);
  useEffect(() => () => tm.current.forEach(clearTimeout), []);
  const later = (ms, f) => tm.current.push(setTimeout(f, ms * ms1()));
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  useAt(!solved, [[5200, () => { sfx('pop', true); setPh(1); }]]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => { setPh(1); later(200, () => { sfx('pop', true); setPh(2); }); later(2000, () => setPh(3)); later(7600, () => { sfx('soft', true); setPh(4); }); }, wait: 300 },
    { say: [{ text: c.say[1], pose: 'explain' }] },
    { act: () => { setPh(4); put({ done: true }); } }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <div className="kz-scene r26-one r26-s2"><CsDiagram ph={ph} /></div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S3. ПОКАЗ «Адрес API» — новая вкладка; курсор набирает jsonplaceholder.typicode.com/users — открывается не страница с
// картинками, а сырой JSON. Загадка (say[1]) и разгадка (say[2]). Помощь 1-2-3.
// =============================================================================
// Главная JSONPlaceholder (19.12.2026, заказчик: «Все пять») — как настоящая, в светлой теме сайта (сверено 19.12.2026:
// шапка, «Fake data you can rely on.», Sponsors, Guide, Resources с числом записей). Страница сама подстраивается под ширину
// окна, как в Chrome; scr — прокрутка к Resources, hl — строка /users горит.
const JP_RES = [['/posts', '100 posts'], ['/comments', '500 comments'], ['/albums', '100 albums'], ['/photos', '5000 photos'], ['/todos', '200 todos'], ['/users', '10 users']];
const JpCopy = () => <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><rect x="5.5" y="5.5" width="8" height="8" rx="1.5" /><path d="M10.5 5.5V3.5a1 1 0 0 0-1-1h-6a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2" /></svg>;
function JpHome({ scr, hl }) {
  const ref = useRef(null);
  const box = useRef(null);
  const [y, setY] = useState(0);
  // Прокрутка: заголовок Resources наверху, но строка /users всегда видна (низкое окно ноутбука).
  useLayoutEffect(() => {
    const sec = ref.current, b = box.current;
    const row = sec && sec.querySelector('[data-jp="users"]');
    if (!sec || !b || !row) return;
    setY(Math.max(sec.offsetTop - 12, row.offsetTop + row.offsetHeight + 20 - b.clientHeight));
  }, [scr]);
  return (
    <div className="r26-jp" translate="no" ref={box}>
      <div className="r26-jp-pg" style={scr ? { transform: 'translateY(' + (-y) + 'px)' } : null}>
        <header className="r26-jp-head"><b>JSONPlaceholder</b><nav><span>Guide</span><span>Sponsors</span><span>Blog</span><span>GitHub</span><span>My JSON Server</span></nav></header>
        <section className="r26-jp-hero">
          <p className="r26-jp-eye">The free fake REST API, since 2013</p>
          <h1>Fake data you can rely on.</h1>
          <p className="r26-jp-lead">JSONPlaceholder is a free online REST API that you can use whenever you need some fake data: in documentation and tutorials, in code examples, in a quick prototype, or simply to test things locally.</p>
          <div className="r26-jp-dl">
            <div><b>120 billion <span>requests / month</span></b><small>Free for everyone, and it stays that way. <strong>No signup, no API key.</strong></small></div>
            <div><b>Since 2013</b><small>Same routes, same responses. <strong>Code written against it a decade ago still works.</strong></small></div>
          </div>
          <span className="r26-jp-url">https://jsonplaceholder.typicode.com<JpCopy /></span>
        </section>
        <section className="r26-jp-sec">
          <h2>Sponsors</h2>
          <p className="r26-jp-mut">JSONPlaceholder is supported by the following companies and <a>sponsors</a> on GitHub.</p>
          <div className="r26-jp-spons"><span className="is-mk"><i />Mockend</span><span className="is-zu"><b>zuplo</b><small>Deploy, Secure, Document, and Monetize your API for Free</small></span><span className="is-sa">SerpApi</span></div>
        </section>
        <section className="r26-jp-sec">
          <h2>Guide</h2>
          <p className="r26-jp-mut">Examples use the <a>Fetch API</a>, but any HTTP client works.</p>
          <div className="r26-jp-tabs"><span className="is-on">Get</span><span>List</span><span>Create</span><span>Update</span><span>Patch</span><span>Delete</span><span>Filter</span><span>Nested</span></div>
          <pre className="r26-jp-code"><span>{'fetch'}(<i>'https://jsonplaceholder.typicode.com/posts/1'</i>)</span><span>  .then(response =&gt; response.json())</span><span>  .then(json =&gt; console.log(json))</span></pre>
        </section>
        <section className="r26-jp-sec" ref={ref}>
          <h2>Resources</h2>
          <p className="r26-jp-mut">JSONPlaceholder comes with a set of 6 common resources.</p>
          <div className="r26-jp-tbl">{JP_RES.map(([a, n]) => <div key={a} className={'r26-jp-tr' + (hl && a === '/users' ? ' is-hl' : '')} data-jp={a.slice(1)}><a>{a}</a><span>{n}</span></div>)}</div>
        </section>
      </div>
    </div>
  );
}
function S3({ p }) {
  const c = C.s3;
  const [rec, put] = useRec('s3');
  const solved = !!(rec && rec.done);
  const [url, setUrl] = useState(solved ? USERS.url : '');
  const [scr, setScr] = useState(false);
  const [hl, setHl] = useState(false);
  const root = useRef(null);
  const M = useMysh(root);
  const O = useOpener(root, M);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  // Под первую реплику: главная сайта, прокрутка к Resources, строка /users загорается.
  useEffect(() => {
    if (solved) return;
    O.later(2200, () => setScr(true));
    O.later(3300, () => setHl(true));
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => { setScr(true); setHl(true); }, wait: 150 },
    { say: [{ text: c.say[1], pose: 'think' }] },
    { act: () => M.go('[data-jp="users"] a', 0.45, 0.55, { hand: true }), wait: 850 },
    { act: () => { M.click(); sfx('pop', true); setUrl(USERS.url); }, wait: 300 },
    { act: () => M.hide(), wait: 900 },
    { say: [{ text: c.say[2], pose: 'sorry' }] },
    { act: () => put({ done: true }) }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <div className="kz-scene r26-one r26-s3 ms-root" ref={root}>
          <ApiChrome url={url || API_HOST} title={url ? url : 'JSONPlaceholder - Free Fake REST API'} cls="r26-br">
            {url ? <JsonView key={url} text={USERS.text} cls="r26-flash" /> : <JpHome scr={scr} hl={hl} />}
          </ApiChrome>
          {M.el}
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S4. ПОКАЗ «JSON — это объект» — слева ответ users, справа тот же массив в «Памяти»: [ ] — массив из 10, { } — объект,
// ключи в кавычках, address — вложенный объект с городом; курсор показывает name. Помощь 1-2-3.
// =============================================================================
function R26Mem({ on }) {
  const pick = usePick();
  const u = API_USERS[0];
  const q = (v) => (typeof v === 'string' ? '"' + v + '"' : String(v));
  const row = (k, v, key) => <div key={k} className={'r26-mp' + (on === key ? ' is-on' : '')}><span>{k}:</span> <b>{v}</b></div>;
  return (
    <div className="r26-mem" translate="no">
      <span className="r26-mem-t">{pick(UI.mem)}</span>
      <div className={'r26-mbox' + (on === 'arr' ? ' is-on' : '')}>
        <div className="r26-mh"><b>users</b><span>{pick(UI.arr)} · length: {API_USERS.length}</span></div>
        <div className={'r26-mobj' + (on === 'obj' ? ' is-on' : '')}>
          <span className="r26-mi">[0]</span>
          {row('id', q(u.id), 'id')}
          {row('name', q(u.name), 'name')}
          {row('username', q(u.username))}
          {row('email', q(u.email), 'email')}
          <div className={'r26-mp is-nest' + (on === 'address' ? ' is-on' : '')}><span>address:</span>
            <div className="r26-mobj is-in">{row('street', q(u.address.street))}{row('city', q(u.address.city), 'city')}{row('geo', '{…}')}</div>
          </div>
          {row('website', q(u.website))}
          {row('company', '{…}')}
        </div>
        <div className="r26-mrest">[1] {'{…}'} … [9] {'{…}'} · {pick(UI.others)}</div>
      </div>
    </div>
  );
}
function S4({ p }) {
  const pick = usePick();
  const c = C.s4;
  const [rec, put] = useRec('s4');
  const solved = !!(rec && rec.done);
  const [ph, setPh] = useState(solved ? 5 : 0);
  const root = useRef(null);
  const M = useMysh(root);
  const tm = useRef([]);
  useEffect(() => () => tm.current.forEach(clearTimeout), []);
  const later = (ms, f) => tm.current.push(setTimeout(f, ms * ms1()));
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  useAt(!solved, [[3600, () => { sfx('pop', true); setPh(1); }], [6400, () => { sfx('pop', true); setPh(2); }]]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => { setPh(3); later(1800, () => M.go('[data-ln="' + ULN.name + '"]', 0.3, 0.5)); later(2600, () => { M.click(); setPh(4); }); later(6200, () => { M.hide(); setPh(5); }); }, wait: 200 },
    { say: [{ text: c.say[1], pose: 'explain' }] },
    { act: () => { M.hide(); setPh(5); put({ done: true }); } }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const hl = ph === 1 ? [1] : ph === 2 ? [2] : ph === 3 ? [ULN.id, ULN.name, ULN.email, ULN.addr] : ph === 4 ? [ULN.name] : ph >= 5 ? [ULN.addr, ULN.city] : [];
  const on = ph === 1 ? 'arr' : ph === 2 ? 'obj' : ph === 4 ? 'name' : ph >= 5 ? 'address' : null;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <div className="kz-scene r26-duo r26-s4 ms-root" ref={root}>
          <ApiChrome url={USERS.url} cls="r26-br"><JsonView text={USERS.text} hl={hl} focus={ph >= 5 ? ULN.city : 2} /></ApiChrome>
          <div className="r26-col">
            <div className="r26-legend" translate="no"><span className={ph === 1 ? 'is-on' : ''}>{pick(UI.brArr)}</span><span className={ph === 2 ? 'is-on' : ''}>{pick(UI.brObj)}</span></div>
            <R26Mem on={on} />
          </div>
          {M.el}
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S5. ПРЕДСКАЗАНИЕ по JSON — 3 раунда с близнецами: сколько в users (10; близнец — users/1: один объект), users[0].name
// (близнец users[1].name), где город (address.city; близнец — company.name). После ответа в JSON подсвечивается ответ.
// =============================================================================
const S5_R = [
  { a: { q: 'count', url: '/users', opts: ['1', '3', '10', '100'], right: '10', hl: UOBJ, focus: 2 },
    t: { q: 'one', url: '/users/1', opts: ['10', '1', '0', '2'], right: '1', hl: [1], focus: 1 } },
  { a: { q: 'name0', url: '/users', opts: ['Bret', 'Leanne Graham', 'Sincere@april.biz', '1'], right: 'Leanne Graham', hl: [ULN.name], focus: ULN.name },
    t: { q: 'name1', url: '/users', opts: ['Antonette', 'Leanne Graham', '2', 'Ervin Howell'], right: 'Ervin Howell', hl: [ULN.name1], focus: ULN.name1 } },
  { a: { q: 'city', url: '/users', opts: ['users[0].city', 'users.city', 'users[0].address.city', 'users[0].address'], right: 'users[0].address.city', hl: [ULN.addr, ULN.city], focus: ULN.city, why: true },
    t: { q: 'company', url: '/users', opts: ['users[0].company.name', 'users[0].name', 'users[0].company', 'users.company.name'], right: 'users[0].company.name', hl: [ULN.company, ULN.cname], focus: ULN.cname } }
];
function S5({ p }) {
  const pick = usePick();
  const c = C.s5;
  const log = useLog();
  const [rec, put] = useRec('s5');
  const solved = !!(rec && rec.done);
  const [r, setR] = useState(solved ? 2 : 0);
  const [twin, setTwin] = useState(false);
  const [ans, setAns] = useState(null);
  const [done, setDone] = useState(solved);
  const [msg, setMsg] = useState(null);
  const miss = useRef(0);
  const RR = S5_R[r];
  const Q = twin ? RR.t : RR.a;
  const ri = Q.opts.indexOf(Q.right);
  const res = apiGet(Q.url);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.right : c.ask, pose: 'curious' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved || done, spoken);
  const tm = useRef([]);
  useEffect(() => () => tm.current.forEach(clearTimeout), []);
  const later = (ms, f) => tm.current.push(setTimeout(f, ms * ms1()));
  const next = () => {
    if (r + 1 >= S5_R.length) { setDone(true); put({ done: true }); return; }
    setR(r + 1); setTwin(false); setAns(null); setMsg(null);
  };
  const choose = (i) => {
    if (!canTap || ans !== null || done) return;
    const ok = i === ri;
    setAns(i); sfx(ok ? 'ok' : 'soft', true);
    if (!twin) log({ screenId: 's5', type: 'predict-json', correct: ok, firstTry: true, attempts: 1, hints: 0, depth: 0, answer: Q.opts[i], round: r + 1 });
    const why = Q.why && !twin;
    if (ok) { sayNow(why ? c.why : c.right, why ? 'explain' : 'cheer'); later(why ? 7000 : 2800, next); return; }
    miss.current += 1;
    const m = zwN(why ? c.why : c.no, miss.current);
    setMsg(m); sayNow(m, 'explain');
    later(why ? 7500 : 4800, () => { if (twin) next(); else { setTwin(true); setAns(null); setMsg(null); } });
  };
  const shown = ans !== null;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.no} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAskP tip={c.no} off={done} text={done ? c.askDone : twin ? c.askTwin : c.ask} hint={msg} err={!!msg && ans !== null && ans !== ri} />
        <div className="kz-scene r26-duo r26-s5">
          <ApiChrome url={res.url} cls="r26-br"><JsonView key={Q.url + r + twin} text={res.text} hl={shown ? Q.hl : []} focus={shown ? Q.focus : 2} /></ApiChrome>
          <div className="r26-col">
            <div className="r26-q" translate="no">{pick(c.q[Q.q])}</div>
            <div className="r12-opts r13-opts r18-opts r26-opts" translate="no">
              {Q.opts.map((o, i) => (
                <button key={r + ':' + twin + ':' + i} type="button" data-v={i} disabled={!canTap || ans !== null || done}
                  className={'r12-opt r13-opt' + (ans === i ? (i === ri ? ' is-ok' : ' is-bad') : '') + (shown && i === ri ? ' is-right' : '')} onClick={() => choose(i)}>
                  <span className="r18-opt">{o}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S6. ВЫБОР «Какой адрес?» — 4 раунда: третий пользователь, все посты, список дел, первый пользователь. Курсор открывает
// выбранный адрес — видно, что пришло и какой статус; причины: all (пришли все), other (другие данные), typo (404, «{}»).
// =============================================================================
const S6_R = [
  { opts: [{ p: '/users', k: 'all' }, { p: '/posts/3', k: 'other' }, { p: '/users/3', ok: true }, { p: '/user/3', k: 'typo' }] },
  { opts: [{ p: '/posts', ok: true }, { p: '/users', k: 'other' }, { p: '/post', k: 'typo' }, { p: '/todos', k: 'other' }] },
  { opts: [{ p: '/posts', k: 'other' }, { p: '/todo', k: 'typo' }, { p: '/users/1', k: 'other' }, { p: '/todos', ok: true }] },
  { opts: [{ p: '/user/1', k: 'typo' }, { p: '/users/1', ok: true }, { p: '/todos/1', k: 'other' }, { p: '/users', k: 'all' }] }
];
function S6({ p }) {
  const pick = usePick();
  const c = C.s6;
  const log = useLog();
  const [rec, put] = useRec('s6');
  const solved = !!(rec && rec.done);
  const [r, setR] = useState(solved ? 3 : 0);
  const [typing, setTyping] = useState(null);
  const [path, setPath] = useState(null);
  const [bad, setBad] = useState([]);
  const [busy, setBusy] = useState(false);
  const [ok, setOk] = useState(solved);
  const T = useActTask(c.hints);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.ask, pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useCanAnswer(spoken) && !busy && !ok;
  const canGo = useAdvanceGate(solved || (ok && r === S6_R.length - 1), spoken);
  const root = useRef(null);
  const M = useMysh(root);
  const O = useOpener(root, M);
  const R = S6_R[r];
  const pickO = (o) => {
    if (!canTap) return;
    sfx('tap', true); setBusy(true); setPath(null); T.setMsg(null);
    O.open(o.p, setTyping, (pp) => {
      setPath(pp);
      O.later(900, () => {
        setBusy(false);
        if (!o.ok) { setBad((b) => b.concat(o.p)); T.miss(c.no[o.k], sayNow); return; }
        T.hit(); setOk(true); sfx('ok', true); sayNow(c.ok, 'cheer');
        if (r + 1 < S6_R.length) {
          O.later(3200, () => { setR(r + 1); setOk(false); setPath(null); setBad([]); T.setMsg(null); if (T.lad.clear) T.lad.clear(); sayNow(c.ask, 'explain'); });
        } else { put({ done: true }); log(logOf(T, 's6', 'pick-api-url', { answer: o.p })); }
      });
    });
  };
  const res = path ? apiGet(path) : null;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ok && r === S6_R.length - 1 ? c.askDone : c.ask} hint={ok ? null : T.now()} err={!ok && !busy && !!T.msg} />
        <div className="kz-scene r26-duo r26-s6 ms-root" ref={root}>
          <ApiChrome url={res ? res.url : ''} typing={typing} title={res ? res.url : pick(UI.newTab)} cls="r26-br">
            {res ? <JsonView key={path + r} text={res.text} cls="r26-flash" /> : null}
          </ApiChrome>
          <div className="r26-col">
            <div className="r26-q" translate="no">{pick(c.goal[r])}</div>
            <div className="r12-opts r13-opts r18-opts r26-opts is-url" translate="no">
              {R.opts.map((o, i) => (
                <button key={r + ':' + i} type="button" data-v={'o' + i} disabled={!canTap || bad.indexOf(o.p) >= 0}
                  className={'r12-opt r13-opt' + (bad.indexOf(o.p) >= 0 ? ' is-bad' : '') + (ok && o.ok ? ' is-ok' : '')} onClick={() => pickO(o)}>
                  <span className="r18-opt">{o.p}</span>
                </button>
              ))}
            </div>
            {res ? <div className={'r26-st' + (res.status === 200 ? ' is-ok' : ' is-bad')} translate="no">{pick(UI.status)}: <b>{res.status}</b></div> : null}
          </div>
          {M.el}
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S7. ПОКАЗ «Network» — окно Chrome с DevTools: курсор открывает users — строка запроса (pending → 200, 180 ms), нажатие —
// ответ (Response); потом userz — 404 и «{}». Помощь 1-2-3.
// =============================================================================
function S7({ p }) {
  const c = C.s7;
  const [rec, put] = useRec('s7');
  const solved = !!(rec && rec.done);
  const done0 = [apiGet('/users'), apiGet('/userz')].map((x) => Object.assign({}, x, { type: 'document' }));
  const [typing, setTyping] = useState(null);
  const [url, setUrl] = useState(solved ? done0[1].url : '');
  const [rows, setRows] = useState(solved ? done0 : []);
  const [sel, setSel] = useState(solved ? 1 : null);
  const root = useRef(null);
  const M = useMysh(root);
  const O = useOpener(root, M);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  const go = (k) => O.open(done0[k].path, setTyping, () => {
    setUrl(done0[k].url); setSel(null);
    setRows((rr) => rr.slice(0, k).concat([Object.assign({}, done0[k], { pend: true })]));
    O.later(800, () => { sfx(k ? 'soft' : 'pop', true); setRows((rr) => rr.slice(0, k).concat([done0[k]])); });
    O.later(1500, () => M.go('[data-v="net' + k + '"]', 0.2, 0.5));
    O.later(2300, () => { M.click(); setSel(k); });
    O.later(3000, () => M.hide());
  });
  useAt(!solved, [[700, () => go(0)]]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => go(1), wait: O.durOpen('/userz') + 1400 },
    { say: [{ text: c.say[1], pose: 'explain' }] },
    { act: () => put({ done: true }) }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const page = rows.length && url ? apiGet(url) : null;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <div className="kz-scene r26-one r26-s7 ms-root" ref={root}>
          <ApiChrome url={url} typing={typing} net={rows} sel={sel} onSel={setSel} cls="r26-br">
            {page && !(rows[rows.length - 1] || {}).pend ? <JsonView key={url} text={page.text} /> : null}
          </ApiChrome>
          {M.el}
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S8. НАЙДИ В ОТВЕТЕ — ответ users/2; ученик нажимает строку: имя, город (address — вложенный объект: nested), сайт.
// Строка нажимается целиком; name внутри company — своя причина inner. После ответа — как это возьмёт React.
// =============================================================================
const S8_R = [
  { key: 'name', ln: apiLine(U2.text, 'name'), path: 'user.name', ok: 'ok1' },
  { key: 'city', ln: apiLine(U2.text, 'city'), path: 'user.address.city', ok: 'ok', nest: [apiLine(U2.text, 'address')] },
  { key: 'website', ln: apiLine(U2.text, 'website'), path: 'user.website', ok: 'ok3' }
];
const U2_CNAME = apiLine(U2.text, 'name', apiLine(U2.text, 'company'));
function S8({ p }) {
  const pick = usePick();
  const c = C.s8;
  const log = useLog();
  const [rec, put] = useRec('s8');
  const solved = !!(rec && rec.done);
  const [r, setR] = useState(solved ? 2 : 0);
  const [badL, setBadL] = useState(null);
  const [ok, setOk] = useState(solved);
  const T = useActTask(c.hints);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok3 : c.ask, pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useCanAnswer(spoken) && !ok;
  const canGo = useAdvanceGate(solved || (ok && r === S8_R.length - 1), spoken);
  const tm = useRef([]);
  useEffect(() => () => tm.current.forEach(clearTimeout), []);
  const later = (ms, f) => tm.current.push(setTimeout(f, ms * ms1()));
  const R = S8_R[r];
  const onLine = (n) => {
    if (!canTap) return;
    sfx('tap', true);
    if (n === R.ln) {
      T.hit(); setBadL(null); setOk(true); sfx('ok', true); sayNow(c[R.ok], 'cheer');
      if (r + 1 < S8_R.length) later(4200, () => { setR(r + 1); setOk(false); T.setMsg(null); if (T.lad.clear) T.lad.clear(); sayNow(c.ask, 'explain'); });
      else { put({ done: true }); log(logOf(T, 's8', 'find-json')); }
      return;
    }
    setBadL(n);
    T.miss(R.nest && R.nest.indexOf(n) >= 0 ? c.no.nested : r === 0 && n === U2_CNAME ? c.no.inner : c.no.wrong, sayNow);
  };
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ok && r === S8_R.length - 1 ? c.askDone : c.ask} hint={ok ? null : T.now()} err={!ok && !!T.msg} />
        <div className="kz-scene r26-duo r26-s8">
          <ApiChrome url={U2.url} cls="r26-br"><JsonView text={U2.text} onLine={onLine} can={canTap} bad={ok ? null : badL} ok={ok ? R.ln : null} /></ApiChrome>
          <div className="r26-col">
            <div className="r26-q" translate="no">{pick(c.goal[r])}</div>
            {ok ? <div className="r26-path" translate="no"><span>{pick(UI.path)}:</span> <code>{R.path}</code></div> : null}
          </div>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// E1. ВЫВОД — разгадка; плашки «so'rov va javob · API manzili · JSON · 200 va 404»; окно Chrome с ответом users.
// Мост к Уроку 27 «Axios».
// =============================================================================
const E1_ROLES = [['req', '#FA4F28'], ['addr', '#7B5CD6'], ['json', '#0FA38E'], ['st', '#B45309']];
function E1({ p }) {
  const pick = usePick();
  const c = C.e1;
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'sorry' }]);
  const demo = useKzDemo({ run: true, spoken, sayNow, say, steps: [
    { say: [{ text: c.say[1], pose: 'explain' }] },
    { say: [{ text: c.say[2], pose: 'celebrate' }] }
  ] });
  const canGo = useAdvanceGate(true, spoken);
  useEffect(() => { const t = setTimeout(() => celebrate(), 900); return () => clearTimeout(t); }, []);
  const rows = [Object.assign({}, USERS, { type: 'document' })];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo || demo.done} hint={c.ask}
      nav={<><BackBtn onPrev={p.prev} /><NextBtn disabled={!canGo} onClick={p.finish} label={UI.finish} /></>}>
      <Sheet cls="r3-sheet">
        <div className="kz-scene r3-end r26-end">
          <ApiChrome url={USERS.url} net={rows} sel={null} cls="r26-br"><JsonView text={USERS.text} hl={[ULN.name]} focus={2} /></ApiChrome>
          <div className="kz-roles r3-roles">
            {E1_ROLES.map(([k, col]) => <span key={k} className="kz-role" style={{ '--rc': col }} translate="no"><i aria-hidden="true" />{pick(c.roles[k])}</span>)}
          </div>
          <div className="kz-next"><Icon name="doc" size={18} /><span>{pick(UI.nextLesson)}: <b>{pick(UI.next)}</b></span></div>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// РЕЕСТР
// =============================================================================
const SCREENS = [
  { id: 's1', code: 'HOOK', Comp: S1 },
  { id: 's2', code: 'SHOW', Comp: S2 },
  { id: 's3', code: 'SHOW', Comp: S3 },
  { id: 's4', code: 'SHOW', Comp: S4 },
  { id: 's5', code: 'PREDICT', Comp: S5 },
  { id: 's6', code: 'LEVEL-1', Comp: S6 },
  { id: 's7', code: 'SHOW', Comp: S7 },
  { id: 's8', code: 'LEVEL-2', Comp: S8 },
  { id: 'e1', code: 'ACHIEVEMENT', Comp: E1 }
];
