// =============================================================================
// ЭКРАНЫ УРОКА 1 КУРСА REACT «Что такое React» (14.12.2026). Решение — docs/resheniya-react/urok-01.md.
// Кода ученик не пишет. Сайт «Kodi Run» в окне Chrome; карточки героев — один компонент HeroCard (настоящая функция,
// 20 вызовов): звёздочка в образце правда меняет все карточки. KodiGram — сайт с тремя постами (компонент Post).
// Показы — вещи меняются сами под речь (useKzDemo), руки и кнопок-обманок нет.
// =============================================================================

// Значки героев (свои SVG, без эмодзи): kodi — лицо, robo — робот, bolt — молния, cloud — облако.
function HeroGlyph({ g, c }) {
  return (
    <svg viewBox="0 0 40 40" className="r1-glyph" aria-hidden="true">
      <circle cx="20" cy="20" r="20" fill={c} />
      {g === 'kodi' ? (<g><circle cx="20" cy="21" r="11" fill="#fff" /><circle cx="16" cy="19.5" r="1.8" fill="#2A2E40" /><circle cx="24" cy="19.5" r="1.8" fill="#2A2E40" /><path d="M15.5 24.5q4.5 3.6 9 0" fill="none" stroke="#2A2E40" strokeWidth="1.8" strokeLinecap="round" /><path d="M11 15q9-9 18 0" fill="none" stroke="#2A2E40" strokeWidth="3" strokeLinecap="round" /></g>) : null}
      {g === 'robo' ? (<g><line x1="20" y1="8" x2="20" y2="12" stroke="#fff" strokeWidth="2" strokeLinecap="round" /><circle cx="20" cy="7.5" r="2" fill="#fff" /><rect x="10" y="12" width="20" height="16" rx="4" fill="#fff" /><circle cx="16" cy="19" r="2.2" fill={c} /><circle cx="24" cy="19" r="2.2" fill={c} /><rect x="15" y="24" width="10" height="1.8" rx=".9" fill={c} /><rect x="13" y="29" width="14" height="4" rx="2" fill="#fff" /></g>) : null}
      {g === 'bolt' ? <path d="M22.5 7L12 22.5h7L16.5 33 28 17h-7.5z" fill="#fff" stroke="#fff" strokeWidth="1" strokeLinejoin="round" /> : null}
      {g === 'cloud' ? <path d="M13 28h15a6 6 0 0 0 .6-12 8 8 0 0 0-15.3-1.6A6.8 6.8 0 0 0 13 28z" fill="#fff" /> : null}
    </svg>
  );
}
const RStar = ({ on }) => (
  <svg viewBox="0 0 24 24" className={'r1-star' + (on ? ' is-on' : '')} aria-hidden="true">
    <path d="M12 2.8l2.75 5.6 6.15.9-4.45 4.33 1.05 6.12L12 16.85l-5.5 2.9 1.05-6.12L3.1 9.3l6.15-.9z" />
  </svg>
);
const RHeart = () => <svg viewBox="0 0 24 24" className="r1-heart" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-7.5-10.1A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.8c0 5.5-7.5 10.1-7.5 10.1z" /></svg>;

// HeroCard — один компонент на все карточки сайта. star — звёздочка (из образца или своя), mini — маленькая карточка сетки 5×4,
// frame — пунктирная рамка компонента, hl — подсвечено разное (имя, сила), i — номер для лесенки анимации.
function HeroCard({ h, star, mini, frame, hl, i, onTap, tapOk }) {
  const pick = usePick();
  const cls = 'r1-card' + (mini ? ' is-mini' : '') + (frame ? ' is-frame' : '') + (hl ? ' is-hl' : '') + (star ? ' has-star' : '') + (onTap ? ' is-tap' : '');
  const body = (
    <>
      <span className="r1-star-slot"><RStar on={!!star} /></span>
      <HeroGlyph g={h.g} c={h.c} />
      <b className="r1-cn" translate="no">{h.n}</b>
      {mini ? null : <span className="r1-cp">{pick(UI.power)}: <em>{h.p}</em></span>}
    </>
  );
  return onTap
    ? <button type="button" data-v={h.k} className={cls} style={{ '--i': i || 0 }} disabled={!tapOk} onClick={() => onTap(h.k)}>{body}</button>
    : <div data-v={h.k} className={cls} style={{ '--i': i || 0 }}>{body}</div>;
}

// Сайт «Kodi Run»: шапка, герои (4 больших или 20 маленьких), подвал. blocks — сколько частей подписано (Header, HeroList, Footer).
function KodiRunSite({ heroes, mini, starOf, frame, hl, onTap, tapOk, blocks }) {
  const pick = usePick();
  const b = blocks || 0;
  return (
    <div className={'r1-site' + (mini ? ' is-grid' : '') + (b ? ' has-blocks' : '')} translate="no">
      <div className={'r1-blk r1-hd' + (b >= 1 ? ' is-on' : '')} data-blk="Header">
        <i className="r1-logo" aria-hidden="true" /><b>Kodi Run</b>
        <span className="r1-menu">{UI.siteMenu.map((x, k) => <span key={k}>{pick(x)}</span>)}</span>
      </div>
      <div className={'r1-blk r1-list' + (b >= 2 ? ' is-on' : '')} data-blk="HeroList">
        {heroes.map((h, i) => <HeroCard key={h.k} h={h} i={i} mini={mini} star={starOf(h, i)} frame={frame} hl={hl} onTap={onTap} tapOk={tapOk} />)}
      </div>
      <div className={'r1-blk r1-ft' + (b >= 3 ? ' is-on' : '')} data-blk="Footer">© Kodi Run · 2026</div>
    </div>
  );
}
function RBrowser({ url, title, cls, children }) {
  return <PaperBrowser title={title || 'Kodi Run'} url={url || 'kodirun.uz'} short cls={'r1-br' + (cls ? ' ' + cls : '')}>{children}</PaperBrowser>;
}

// Помощь 1-2-3 на показах (как в уроках Git и Tilda).
const useShowHelp = (help) => {
  const lad = useKzLadder(!!(help && help.length));
  const num = (k) => { const o = {}; LANGS.forEach((l) => { o[l] = k + '/' + help.length + ' · ' + (help[k - 1][l] !== undefined ? help[k - 1][l] : help[k - 1].ru); }); return o; };
  if (!help || !help.length) return { now: null, next: null };
  return { now: lad.lv > 0 ? zwN(num(Math.min(lad.lv, help.length)), lad.lv >= help.length ? lad.n : 0) : null, next: help[Math.min(lad.lv, help.length - 1)] };
};
// Повтор той же причины снова открывает панель: к тексту дописывается свой невидимый хвост на каждый промах (zwN, как в уроках JS).
const zwN = (m, n) => { if (!m || typeof m !== 'object') return m; const o = {}; for (const k in m) o[k] = m[k] + '​'.repeat(n % 4); return o; };
// Подсказка по ступени: выше последней ступени каждое нажатие лампочки открывает панель снова (хвост меняет текст).
const hintNow = (lad, hints) => { const k = hints ? hints.length : 0; if (!k || !lad.lv) return null; return lad.lv < k ? hints[lad.lv - 1] : zwN(hints[k - 1], lad.n); };
// Нажали лампочку — разбор прошлой ошибки уступает место подсказке.
const useLampClear = (lad, clear) => { const n0 = useRef(lad.n); useEffect(() => { if (lad.n !== n0.current) { n0.current = lad.n; clear(); } }, [lad.n]); };
function useActTask(hints0) {
  const lad = useKzLadder(!!hints0);
  const [msg, setMsg] = useState(null);
  const st = useRef({ tries: 0, misses: 0 });
  useLampClear(lad, () => { if (hints0) setMsg(null); });
  return {
    lad, msg, st, setMsg,
    miss: (m, sayNow) => { st.current.tries += 1; st.current.misses += 1; sfx('soft', true); const mm = zwN(m, st.current.misses); setMsg(mm); sayNow(mm, 'think'); if (hints0 && st.current.misses >= 2) lad.bump(); },
    hit: () => { st.current.tries += 1; setMsg(null); },
    now: () => msg || hintNow(lad, hints0),
    next: () => (hints0 ? hintAt(Math.min(hints0.length, lad.lv + 1), hints0) : null)
  };
}
const logOf = (T, id, type, extra) => Object.assign({ screenId: id, type: type, correct: true, firstTry: T.st.current.misses === 0, attempts: T.st.current.tries, hints: T.lad.asked.current, depth: T.lad.lv }, extra || {});
const ms1 = () => (reduceMotion() ? 0.1 : 1);
// Действие по таймеру, пока на экране идёт шаг показа (речь идёт — вещь меняется в нужный миг).
const useAt = (on, list) => {
  useEffect(() => {
    if (!on) return undefined;
    const t = list.map(([ms, f]) => setTimeout(f, ms * ms1()));
    return () => t.forEach(clearTimeout);
  }, [on]); // eslint-disable-line react-hooks/exhaustive-deps
};

// =============================================================================
// S1. КРЮЧОК «ДВАДЦАТЬ КАРТОЧЕК» — ученик ставит звёздочку каждой из 4 карточек; потом героев становится 20
// (у четырёх уже звёздочка), Коди: «а если двадцать?» и загадка «React — новый язык» (разгадка — E1).
// =============================================================================
function S1({ p }) {
  const pick = usePick();
  const c = C.s1;
  const log = useLog();
  const [rec, put] = useRec('s1');
  const solved = !!(rec && rec.done);
  const [stars, setStars] = useState(solved ? HEROES.slice(0, 4).map((h) => h.k) : []);
  const [grown, setGrown] = useState(solved);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: solved ? c.say[3] : c.say[0], pose: solved ? 'think' : 'hello' }]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { say: [{ text: c.say[1], pose: 'smile' }] }
  ] });
  const canTap = demo.done && !solved && !grown;
  const canGo = useAdvanceGate(solved, spoken);
  const tm = useRef(null);
  useEffect(() => () => clearTimeout(tm.current), []);
  const onTap = (k) => {
    if (!canTap || stars.indexOf(k) >= 0) return;
    sfx('pop', true);
    const nx = stars.concat(k);
    setStars(nx);
    if (nx.length >= 4) {
      log({ screenId: 's1', type: 'hook-copies', correct: true, firstTry: true, attempts: 4, hints: 0, depth: 0 });
      tm.current = setTimeout(() => {
        sfx('blip', true); setGrown(true); put({ done: true });
        sayNow(joinL(c.say[2], c.say[3]), 'think');
      }, reduceMotion() ? 200 : 900);
    }
  };
  const heroes = grown ? HEROES : HEROES.slice(0, 4);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={solved ? c.askDone : canTap ? c.ask : c.askWait} nav={navOf(p, canGo)}>
      <Sheet cls="r1-sheet">
        <KzAsk text={solved || grown ? c.askDone : canTap ? c.ask : c.askWait} />
        <div className="kz-scene r1-scene is-one">
          <RBrowser cls={grown ? 'is-grid' : ''}>
            <KodiRunSite key={grown ? 'g' : 'f'} heroes={heroes} mini={grown} starOf={(h) => stars.indexOf(h.k) >= 0}
              onTap={grown ? null : onTap} tapOk={canTap} />
          </RBrowser>
          {grown ? null : <div className="r1-count">{pick(fillL(UI.stars, { n: String(stars.length) }))}</div>}
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S2. ПОКАЗ «КОМПОНЕНТ» — у 20 карточек подсвечено разное (имя, сила), слева образец HeroCard; звёздочка в образце —
// и сразу во всех двадцати (тот же компонент); затем сайт делится на Header / HeroList / Footer.
// =============================================================================
function S2({ p }) {
  const pick = usePick();
  const c = C.s2;
  const [rec, put] = useRec('s2');
  const solved = !!(rec && rec.done);
  const [hl, setHl] = useState(solved);
  const [tpl, setTpl] = useState(solved);
  const [tplStar, setTplStar] = useState(solved);
  const [blocks, setBlocks] = useState(solved ? 3 : 0);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.steps[0], pose: 'explain' }]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { wait: 300 * ms1(), act: () => { setHl(true); sfx('pop', true); setTpl(true); } },
    { say: [{ text: c.steps[1], pose: 'point' }] },
    { say: [{ text: c.steps[2], pose: 'smile' }] },
    { act: () => { setHl(false); setTplStar(true); } },
    { say: [{ text: c.steps[3], pose: 'explain' }] },
    { act: () => { setBlocks(3); put({ done: true }); } }
  ] });
  useAt(!solved, [[1800, () => setHl(true)]]);
  useAt(!solved && demo.idx === 2, [[2400, () => { sfx('ok', true); setHl(false); setTplStar(true); }]]);
  useAt(!solved && demo.idx === 4, [[1100, () => { sfx('tap', true); setBlocks(1); }], [2600, () => { sfx('tap', true); setBlocks(2); }], [4100, () => { sfx('tap', true); setBlocks(3); }]]);
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const tplHero = HEROES[0];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r1-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <div className="kz-scene r1-scene is-tpl">
          <div className={'r1-tpl' + (tpl ? ' is-on' : '')}>
            <span className="r1-tpl-tag" translate="no">HeroCard</span>
            <HeroCard h={tplHero} star={tplStar} frame />
            <span className="r1-tpl-cap">{pick(c.tpl)}</span>
          </div>
          <RBrowser cls="is-grid">
            <KodiRunSite heroes={HEROES} mini starOf={(h, i) => tplStar || i < 4} frame={tpl} hl={hl} blocks={blocks} />
          </RBrowser>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// Сайт «KodiGram»: шапка, меню, три поста (компонент Post), подвал. Каждая часть — кнопка (S3); blue — лайк синий (S4).
// =============================================================================
const GRAM_POSTS = [
  { k: 'p1', h: HEROES[0], sky: '#FFE3D6', hill: '#FFB59A', txt: L3("Yangi rekord: 1200 ochko!", 'Новый рекорд: 1200 очков!', 'New record: 1200 points!'), likes: 24 },
  { k: 'p2', h: HEROES[1], sky: '#E1E5FF', hill: '#A9B2F5', txt: L3("Bugun yangi daraja ochildi.", 'Сегодня открылся новый уровень.', 'A new level opened today.'), likes: 17 },
  { k: 'p3', h: HEROES[2], sky: '#FFF1C9', hill: '#F2C566', txt: L3("Kim men bilan o'ynaydi?", 'Кто играет со мной?', 'Who wants to play with me?'), likes: 31 }
];
function GramPost({ post, found, blue, tag, i }) {
  const pick = usePick();
  return (
    <>
      {tag ? <span className="r1-ptag" translate="no">Post</span> : null}
      <span className="r1-ph"><HeroGlyph g={post.h.g} c={post.h.c} /><b translate="no">{post.h.n}</b></span>
      <svg viewBox="0 0 120 54" preserveAspectRatio="none" className="r1-pimg" aria-hidden="true">
        <rect width="120" height="54" fill={post.sky} /><circle cx="96" cy="14" r="7" fill="#fff" opacity=".8" />
        <path d="M0 42 Q30 28 60 40 T120 36 V54 H0Z" fill={post.hill} />
      </svg>
      <span className="r1-ptx">{pick(post.txt)}</span>
      <span className={'r1-like' + (blue ? ' is-blue' : '')} style={{ '--i': i || 0 }} translate="no"><RHeart />Like · {post.likes}</span>
    </>
  );
}
function GramSite({ onPart, canTap, found, bad, blue, tags }) {
  const pick = usePick();
  const part = (k, cls, inner) => {
    const c2 = 'r1-gp ' + cls + (found && found.indexOf(k) >= 0 ? ' is-found' : '') + (bad === k ? ' is-bad' : '');
    return onPart
      ? <button key={k} type="button" data-v={k} className={c2} disabled={!canTap} onClick={() => onPart(k)}>{inner}</button>
      : <div key={k} data-v={k} className={c2}>{inner}</div>;
  };
  return (
    <div className="r1-gram" translate="no">
      {part('head', 'r1-ghd', <><i className="r1-glogo" aria-hidden="true" /><b>KodiGram</b></>)}
      {part('menu', 'r1-gmenu', UI.gramMenu.map((x, k) => <span key={k}>{pick(x)}</span>))}
      <div className="r1-gposts">
        {GRAM_POSTS.map((po, i) => part(po.k, 'r1-post', <GramPost post={po} i={i} blue={blue} tag={tags || (found && found.indexOf(po.k) >= 0)} />))}
      </div>
      {part('foot', 'r1-gft', <span>KodiGram · 2026</span>)}
    </div>
  );
}

// =============================================================================
// S3. «НАЙДИ ОДИНАКОВЫЕ» — нажать все три поста; шапка, меню и подвал — промах `unique`. Готово — 3 из 3, ok называет Post.
// =============================================================================
function S3({ p }) {
  const pick = usePick();
  const c = C.s3;
  const log = useLog();
  const [rec, put] = useRec('s3');
  const solved = !!(rec && rec.done);
  const [found, setFound] = useState(solved ? ['p1', 'p2', 'p3'] : []);
  const [bad, setBad] = useState(null);
  const T = useActTask(c.hints);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say, pose: solved ? 'cheer' : 'curious' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const onPart = (k) => {
    if (!canTap || solved) return;
    if (k === 'head' || k === 'menu' || k === 'foot') { setBad(k); setTimeout(() => setBad(null), 600); T.miss(c.no.unique, sayNow); return; }
    if (found.indexOf(k) >= 0) return;
    T.hit(); sfx('pop', true);
    const nx = found.concat(k);
    setFound(nx);
    if (nx.length === 3) {
      sfx('ok', true); put({ done: true });
      log(logOf(T, 's3', 'find-repeats'));
      sayNow(c.ok, 'cheer');
    }
  };
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={solved ? null : (T.next() || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="r1-sheet">
        <KzAsk text={solved ? c.askDone : c.ask} hint={solved ? null : T.now()} err={!!T.msg} />
        <div className="kz-scene r1-scene is-one">
          <RBrowser title="KodiGram" url="kodigram.uz" cls="is-gram">
            <GramSite onPart={onPart} canTap={canTap && !solved} found={found} bad={bad} />
          </RBrowser>
          <div className="r1-count">{pick(fillL(UI.found, { n: String(found.length) }))}</div>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S4. ПРЕДСКАЗАНИЕ на KodiGram: «лайк в компоненте Post стал синим — сколько постов изменится?» 1 / 3 / 0, верно 3.
// Любой ответ → синяя кнопка у всех трёх постов. Журнал — по первому ответу.
// =============================================================================
const S4_KEYS = ['one', 'three', 'zero'];
function S4({ p }) {
  const pick = usePick();
  const c = C.s4;
  const log = useLog();
  const [rec, put] = useRec('s4');
  const solved = !!(rec && rec.done);
  const [ans, setAns] = useState(solved ? rec.a : null);
  const [blue, setBlue] = useState(solved);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? (rec.a === 'three' ? c.right : c.no[rec.a]) : c.say, pose: solved ? 'smile' : 'curious' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const tm = useRef(null);
  useEffect(() => () => clearTimeout(tm.current), []);
  const choose = (k) => {
    if (!canTap || ans !== null) return;
    sfx('tap', true); setAns(k);
    log({ screenId: 's4', type: 'predict-component', correct: k === 'three', firstTry: true, attempts: 1, hints: 0, depth: 0, answer: k });
    tm.current = setTimeout(() => {
      sfx('pop', true); setBlue(true); put({ done: true, a: k });
      sayNow(k === 'three' ? c.right : c.no[k], k === 'three' ? 'cheer' : 'explain');
    }, reduceMotion() ? 100 : 700);
  };
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r1-sheet">
        <KzAsk text={blue ? c.askDone : c.ask} />
        <div className="kz-scene r1-scene is-pred">
          <RBrowser title="KodiGram" url="kodigram.uz" cls="is-gram">
            <GramSite tags blue={blue} />
          </RBrowser>
          <div className="r1-col">
            <div className="r1-mini-tpl"><span translate="no">Post</span><span className="r1-like is-blue" translate="no"><RHeart />Like</span></div>
            <div className="r1-opts">
              {S4_KEYS.map((k) => (
                <button key={k} type="button" data-v={k} className={'kz-btn r1-opt' + (ans === k ? (k === 'three' ? ' is-ok' : ' is-pick') : '') + (blue && k === 'three' && ans !== 'three' ? ' is-right' : '')}
                  disabled={!canTap || ans !== null} onClick={() => choose(k)}>{pick(c.opts[k])}</button>
              ))}
            </div>
          </div>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S5. ПОКАЗ «REACT» — свой значок-атом и «JavaScript kutubxonasi»; плашки Instagram / Facebook / Netflix (свои значки, без
// логотипов) разбираются на компоненты; кнопка «Like» — число растёт само, меняется только оно, страница не перезагружается.
// =============================================================================
const RAtom = () => (
  <svg viewBox="0 0 80 80" className="r1-atom" aria-hidden="true">
    <g fill="none" stroke="#0E9FBF" strokeWidth="3.2"><ellipse cx="40" cy="40" rx="34" ry="13" /><ellipse cx="40" cy="40" rx="34" ry="13" transform="rotate(60 40 40)" /><ellipse cx="40" cy="40" rx="34" ry="13" transform="rotate(120 40 40)" /></g>
    <circle cx="40" cy="40" r="6.5" fill="#FA4F28" />
  </svg>
);
const AppIco = ({ k }) => (
  <svg viewBox="0 0 32 32" className="r1-aico" aria-hidden="true">
    <rect width="32" height="32" rx="8" fill={k === 'ig' ? '#F3E8FF' : k === 'fb' ? '#E0EDFF' : '#FFE4E4'} />
    {k === 'ig' ? <g><rect x="7" y="9" width="18" height="14" rx="2.5" fill="none" stroke="#8B5CF6" strokeWidth="2" /><path d="M9 21l5-5 3.5 3.5 2.5-2.5 3 4" fill="none" stroke="#8B5CF6" strokeWidth="1.8" strokeLinejoin="round" /><circle cx="20.5" cy="13" r="1.6" fill="#8B5CF6" /></g> : null}
    {k === 'fb' ? <g fill="#3B6FD8"><circle cx="12.5" cy="13" r="3.4" /><circle cx="20.5" cy="13.5" r="2.8" /><path d="M6.5 24a6 6 0 0 1 12 0z" /><path d="M16.5 24a5 5 0 0 1 9.5-1.2V24z" /></g> : null}
    {k === 'nf' ? <g><rect x="6" y="8" width="20" height="14" rx="2.5" fill="none" stroke="#E11D48" strokeWidth="2" /><path d="M14 11.5v7l5.5-3.5z" fill="#E11D48" /><rect x="11" y="24" width="10" height="2" rx="1" fill="#E11D48" /></g> : null}
  </svg>
);
const S5_APPS = [{ k: 'ig', n: 'Instagram' }, { k: 'fb', n: 'Facebook' }, { k: 'nf', n: 'Netflix' }];
function S5({ p }) {
  const pick = usePick();
  const c = C.s5;
  const [rec, put] = useRec('s5');
  const solved = !!(rec && rec.done);
  const [atom, setAtom] = useState(solved);
  const [apps, setApps] = useState(solved ? 3 : 0);
  const [parts, setParts] = useState(solved);
  const [likes, setLikes] = useState(solved ? 129 : 128);
  const [likeOn, setLikeOn] = useState(solved);
  const [bump, setBump] = useState(0);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.steps[0], pose: 'explain' }]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => setAtom(true) },
    { say: [{ text: c.steps[1], pose: 'point' }] },
    { act: () => { setApps(3); setParts(true); } },
    { say: [{ text: c.steps[2], pose: 'smile' }] },
    { act: () => { setLikeOn(true); setLikes((x) => (x === 128 ? 129 : x)); put({ done: true }); } }
  ] });
  useAt(!solved, [[700, () => { sfx('pop', true); setAtom(true); }]]);
  useAt(!solved && demo.idx === 1, [[600, () => setApps(1)], [1300, () => setApps(2)], [2000, () => setApps(3)], [3600, () => { sfx('tap', true); setParts(true); }]]);
  const like = () => { sfx('blip', true); setLikeOn(true); setLikes((x) => x + 1); setBump((x) => x + 1); };
  useAt(!solved && demo.idx === 3, [[1200, () => setLikeOn(true)], [4200, like], [6400, like], [8600, like]]);
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r1-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <div className="kz-scene r1-react">
          <div className={'r1-rcard' + (atom ? ' is-on' : '')}>
            <RAtom />
            <b translate="no">React</b>
            <span>{pick(c.lib)}</span>
          </div>
          <div className="r1-apps">
            {S5_APPS.map((a, i) => (
              <div key={a.k} className={'r1-app' + (apps > i ? ' is-on' : '')}>
                <span className="r1-app-h"><AppIco k={a.k} /><b translate="no">{a.n}</b></span>
                <span className={'r1-app-parts' + (parts ? ' is-on' : '')}>{c.parts.map((x, j) => <i key={j} style={{ '--j': j }}>{pick(x)}</i>)}</span>
              </div>
            ))}
          </div>
          <div className={'r1-likebox' + (likeOn ? ' is-on' : '')}>
            <span className="r1-ph"><HeroGlyph g="kodi" c="#FA4F28" /><b translate="no">Kodi</b></span>
            <svg viewBox="0 0 120 54" preserveAspectRatio="none" className="r1-pimg" aria-hidden="true"><rect width="120" height="54" fill="#FFE3D6" /><path d="M0 42 Q30 28 60 40 T120 36 V54 H0Z" fill="#FFB59A" /></svg>
            <span className="r1-like is-big" translate="no"><RHeart />Like · <em key={bump} className={bump ? 'is-bump' : ''}>{likes}</em></span>
            <span className="r1-nore">{pick(c.noReload)}</span>
          </div>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S6. «ДЕРЕВО» — блоки Header, HeroCard, Footer; гнёзда App и HeroList (внутри App). Нажатие: блок → гнездо.
// Верно: Header → App, Footer → App, HeroCard → HeroList. Промахи — notList / notCard / notCardF; неверное гнездо не занимается,
// на 4-м промахе подряд блок встаёт сам (correct: false). Готово — дерево целое и показывает сайт.
// =============================================================================
const S6_WANT = { Header: 'App', HeroCard: 'HeroList', Footer: 'App' };
function S6({ p }) {
  const pick = usePick();
  const c = C.s6;
  const log = useLog();
  const [rec, put] = useRec('s6');
  const solved = !!(rec && rec.done);
  const [placed, setPlaced] = useState(solved ? ['Header', 'HeroCard', 'Footer'] : []);
  const [sel, setSel] = useState(null);
  const [bad, setBad] = useState(null);
  const [nudge, setNudge] = useState(0);
  const run = useRef(0);
  const auto = useRef(false);
  const T = useActTask(c.hints);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say, pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const done = placed.length === 3;
  const place = (b) => {
    sfx('pop', true); run.current = 0; setSel(null);
    const nx = placed.concat(b);
    setPlaced(nx);
    if (nx.length === 3) {
      put({ done: true });
      log(logOf(T, 's6', 'component-tree', { correct: !auto.current }));
      sayNow(c.ok, 'cheer');
    }
  };
  const pickBlock = (b) => { if (!canTap || done || placed.indexOf(b) >= 0) return; sfx('tap', true); setSel(b); };
  const onNest = (nest, e) => {
    if (e) e.stopPropagation();
    if (!canTap || done) return;
    if (!sel) { setNudge((x) => x + 1); return; }
    if (S6_WANT[sel] === nest) { T.hit(); place(sel); return; }
    run.current += 1;
    setBad(nest); setTimeout(() => setBad(null), 600);
    if (run.current >= 4) { auto.current = true; T.st.current.tries += 1; T.st.current.misses += 1; T.setMsg(null); place(sel); return; }
    T.miss(sel === 'HeroCard' ? c.no.notList : sel === 'Header' ? c.no.notCard : c.no.notCardF, sayNow);
  };
  const has = (b) => placed.indexOf(b) >= 0;
  const nestKey = (e) => (e.key === 'Enter' || e.key === ' ');
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={solved ? null : (T.next() || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="r1-sheet">
        <KzAsk text={solved || done ? c.askDone : c.ask} hint={solved ? null : T.now()} err={!!T.msg} />
        <div className={'kz-scene r1-scene is-tree' + (done ? ' is-done' : '')}>
          <div className="r1-col">
            {done ? (
              <div className="r1-tree" translate="no">
                <b>{pick(c.tree)}</b>
                <span className="r1-tr0">App</span>
                <span className="r1-tr1">Header</span>
                <span className="r1-tr1">HeroList</span>
                <span className="r1-tr2">HeroCard × 4</span>
                <span className="r1-tr1 is-last">Footer</span>
              </div>
            ) : (
              <div key={nudge} className={'r1-pool' + (nudge ? ' is-nudge' : '')}>
                <b>{pick(c.pool)}</b>
                {['Header', 'HeroCard', 'Footer'].map((b) => (
                  <button key={b} type="button" data-v={b} translate="no" className={'r1-blkbtn is-' + b + (sel === b ? ' is-sel' : '') + (has(b) ? ' is-used' : '')}
                    disabled={!canTap || has(b)} onClick={() => pickBlock(b)}>{b}</button>
                ))}
              </div>
            )}
          </div>
          <div role="button" tabIndex={0} data-v="App" className={'r1-nest is-app' + (bad === 'App' ? ' is-bad' : '') + (sel ? ' is-target' : '')}
            onClick={(e) => onNest('App', e)} onKeyDown={(e) => { if (nestKey(e)) onNest('App', e); }}>
            <span className="r1-nest-tag" translate="no">App</span>
            {has('Header') ? <div className="r1-pl is-Header" translate="no"><i className="r1-logo" aria-hidden="true" />Header</div> : <div className="r1-slot" />}
            <div role="button" tabIndex={0} data-v="HeroList" className={'r1-nest is-list' + (bad === 'HeroList' ? ' is-bad' : '') + (sel ? ' is-target' : '')}
              onClick={(e) => onNest('HeroList', e)} onKeyDown={(e) => { if (nestKey(e)) onNest('HeroList', e); }}>
              <span className="r1-nest-tag" translate="no">HeroList</span>
              <div className="r1-pl-cards">
                {has('HeroCard') ? HEROES.slice(0, 4).map((h, i) => <HeroCard key={h.k} h={h} i={i} mini star />) : [0, 1, 2, 3].map((i) => <i key={i} className="r1-slot is-card" />)}
              </div>
            </div>
            {has('Footer') ? <div className="r1-pl is-Footer" translate="no">Footer</div> : <div className="r1-slot" />}
          </div>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S7. ПОКАЗ «ВНУТРИ ПРОЕКТА» — окно VS Code: проводник kodi-run, файл src/App.jsx. Подсвечиваются по очереди: файл App.jsx,
// function (JavaScript), теги (JSX), строка import "./App.css" и файл App.css в проводнике (CSS). Ученик код не трогает.
// =============================================================================
// Код App.jsx строками: [номер, группа подсветки, части [класс, текст]]. «fold» — свёрнутые импорты компонентов.
const S7_CODE = [
  [1, 'css', [['kw', 'import'], ['', ' '], ['str', '"./App.css"'], ['', ';']]],
  [2, 'fold', []],
  [5, '', []],
  [6, 'fn', [['kw2', 'function'], ['', ' '], ['cmp', 'App'], ['', '() {']]],
  [7, 'fn', [['', '  '], ['kw', 'return'], ['', ' (']]],
  [8, 'jsx', [['', '    '], ['pn', '<'], ['tg', 'div'], ['pn', '>']]],
  [9, 'jsx', [['', '      '], ['pn', '<'], ['cmp', 'Header'], ['pn', ' />']]],
  [10, 'jsx', [['', '      '], ['pn', '<'], ['cmp', 'HeroList'], ['pn', ' />']]],
  [11, 'jsx', [['', '      '], ['pn', '<'], ['cmp', 'Footer'], ['pn', ' />']]],
  [12, 'jsx', [['', '    '], ['pn', '</'], ['tg', 'div'], ['pn', '>']]],
  [13, 'fn', [['', "  );"]]],
  [14, 'fn', [['', '}']]],
  [15, '', []],
  [16, '', [['kw', 'export'], ['', ' '], ['kw', 'default'], ['', ' '], ['cmp', 'App'], ['', ';']]]
];
const S7_TREE = [
  { n: 'node_modules', d: 0, dir: true, dim: true }, { n: 'public', d: 0, dir: true }, { n: 'src', d: 0, dir: true, open: true },
  { n: 'components', d: 1, dir: true }, { n: 'App.css', d: 1, k: 'css' }, { n: 'App.jsx', d: 1, k: 'file' }, { n: 'main.jsx', d: 1 },
  { n: 'index.html', d: 0 }, { n: 'package.json', d: 0 }
];
function VsCode({ hl }) {
  const pick = usePick();
  const c = C.s7;
  const on = (g) => hl && hl.indexOf(g) >= 0;
  const tagAt = { css: 1, fn: 6, jsx: 9 };
  return (
    <div className="r1-vs" translate="no">
      <div className="r1-vs-bar"><i /><i /><i /><span>kodi-run — Visual Studio Code</span></div>
      <div className="r1-vs-body">
        <div className="r1-vs-side">
          <span className="r1-vs-st">EXPLORER</span>
          <span className="r1-vs-root">▾ KODI-RUN</span>
          {S7_TREE.map((f) => (
            <span key={f.n} className={'r1-vs-f' + (f.dim ? ' is-dim' : '') + (f.k && on(f.k) ? ' is-hl' : '') + (f.k === 'file' ? ' is-cur' : '')} style={{ '--d': f.d }}>
              {f.dir ? <em className="r1-vs-car">{f.open ? '▾' : '▸'}</em> : <em className={'r1-vs-ext' + (/\.jsx$/.test(f.n) ? ' is-jsx' : /\.css$/.test(f.n) ? ' is-css' : '')} />}
              {f.n}
            </span>
          ))}
        </div>
        <div className="r1-vs-main">
          <div className="r1-vs-tabs"><span className={'is-on' + (on('file') ? ' is-hl' : '')}><em className="r1-vs-ext is-jsx" />App.jsx</span></div>
          <div className="r1-vs-path">src › App.jsx</div>
          <div className="r1-vs-code">
            {S7_CODE.map(([n, g, parts]) => (
              <div key={n} className={'r1-ln' + (g && on(g) ? ' is-hl is-' + g : '')}>
                <span className="r1-no">{n}</span>
                <span className="r1-src">
                  {g === 'fold' ? <span className="r1-fold">▸ {pick(c.fold)}</span> : parts.map(([k, t], i) => <span key={i} className={k ? 'r1-t-' + k : ''}>{t}</span>)}
                </span>
                {tagAt[g] === n && on(g) ? <span className={'r1-vtag is-' + g}>{pick(c.tags[g])}</span> : null}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
function S7({ p }) {
  const c = C.s7;
  const [rec, put] = useRec('s7');
  const solved = !!(rec && rec.done);
  const [hl, setHl] = useState(solved ? ['fn', 'jsx', 'css'] : []);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.steps[0], pose: 'explain' }]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => setHl(['file']) },
    { say: [{ text: c.steps[1], pose: 'point' }] },
    { act: () => setHl(['fn', 'jsx']) },
    { say: [{ text: c.steps[2], pose: 'smile' }] },
    { act: () => { setHl(['fn', 'jsx', 'css']); put({ done: true }); } }
  ] });
  useAt(!solved, [[1600, () => { sfx('tap', true); setHl(['file']); }]]);
  useAt(!solved && demo.idx === 1, [[1300, () => { sfx('tap', true); setHl(['fn']); }], [4600, () => { sfx('tap', true); setHl(['fn', 'jsx']); }]]);
  useAt(!solved && demo.idx === 3, [[900, () => { sfx('tap', true); setHl(['css']); }]]);
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r1-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <div className="kz-scene r1-scene is-one is-vs">
          <VsCode hl={hl} />
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S8. «ВЕРНО ИЛИ НЕТ» — четыре раунда, «Ha» / «Yo'q». Промах — объяснение раунда, раунд повторяется; журнал — по первому ответу.
// =============================================================================
function S8({ p }) {
  const pick = usePick();
  const c = C.s8;
  const log = useLog();
  const [rec, put] = useRec('s8');
  const solved = !!(rec && rec.done);
  const N = c.rounds.length;
  const [r, setR] = useState(solved ? N - 1 : 0);
  const [okK, setOkK] = useState(solved ? c.rounds[N - 1].a : null);
  const [bad, setBad] = useState(null);
  const [msg, setMsg] = useState(null);
  const first = useRef([]);
  const misses = useRef(0);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.right[3] : c.say, pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const tm = useRef(null);
  useEffect(() => () => clearTimeout(tm.current), []);
  const R = c.rounds[r];
  const tap = (k) => {
    if (!canTap || solved || okK) return;
    if (first.current[r] === undefined) first.current[r] = k === R.a;
    if (k !== R.a) {
      misses.current += 1; setBad(k); sfx('soft', true); setTimeout(() => setBad(null), 600);
      const m = zwN(R.why, misses.current); setMsg(m); sayNow(m, 'think');
      return;
    }
    sfx('ok', true); setOkK(k); setMsg(null);
    const last = r === N - 1;
    const praise = last ? c.right[3] : c.right[r % 3];
    const said = R.a === 'no' && first.current[r] ? joinL(praise, R.why) : praise;
    if (last) {
      put({ done: true });
      const fr = first.current.filter(Boolean).length;
      log({ screenId: 's8', type: 'true-false', correct: fr === N, firstTry: misses.current === 0, attempts: N + misses.current, hints: 0, depth: 0, score: fr, max: N });
      sayNow(said, 'cheer');
      return;
    }
    sayNow(said, 'smile');
    tm.current = setTimeout(() => { setR((x) => x + 1); setOkK(null); }, reduceMotion() ? 300 : (R.a === 'no' && first.current[r] ? 3600 : 1300));
  };
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r1-sheet">
        <KzAsk text={solved ? c.askDone : c.ask} hint={solved ? null : msg} err={!!msg} />
        <div className="kz-scene r1-quiz">
          <span className="r1-qdots" aria-hidden="true">{c.rounds.map((x, i) => <i key={i} className={i < r || (i === r && okK) ? 'is-done' : i === r ? 'is-now' : ''} />)}</span>
          <div key={r} className="r1-q kz-a-drop">{pick(R.q)}</div>
          <div className="r1-qb">
            {['yes', 'no'].map((k) => (
              <button key={k} type="button" data-v={k} className={'r1-qk is-' + k + (okK === k ? ' is-ok' : '') + (bad === k ? ' is-bad' : '')}
                disabled={!canTap || solved || !!okK} onClick={() => tap(k)}>
                <b>{pick(c[k])}</b>
              </button>
            ))}
          </div>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// E1. ВЫВОД — разгадка загадки S1, сайт из компонентов, плашки komponent · daraxt · kutubxona · JSX, мост к «Первый проект React».
// =============================================================================
const E1_ROLES = [['comp', '#FA4F28'], ['tree', '#12A150'], ['lib', '#0E9FBF'], ['jsx', '#7B5CD6']];
function E1({ p }) {
  const pick = usePick();
  const c = C.e1;
  const [speaker, , spoken] = useVoice(c.say.map((x, i) => ({ text: x.text, pose: i === 0 ? 'sorry' : i === c.say.length - 1 ? 'celebrate' : 'explain' })));
  const canGo = useAdvanceGate(true, spoken);
  useEffect(() => { const t = setTimeout(() => celebrate(), 900); return () => clearTimeout(t); }, []);
  const curK = (c.say.find((x) => x.text === speaker.text) || {}).k || [];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.ask}
      nav={<><BackBtn onPrev={p.prev} /><NextBtn disabled={!canGo} onClick={p.finish} label={UI.finish} /></>}>
      <Sheet cls="r1-sheet">
        <div className="kz-scene r1-end">
          <RBrowser cls="is-grid is-end">
            <KodiRunSite heroes={HEROES.slice(0, 10)} mini starOf={() => true} frame blocks={3} />
          </RBrowser>
          <div className="kz-roles r1-roles">
            {E1_ROLES.map(([k, col]) => (
              <span key={k} className={'kz-role' + (curK.indexOf(k) >= 0 ? ' is-on' : '')} style={{ '--c': col }}>
                <i aria-hidden="true" />{pick(c.roles[k])}
              </span>
            ))}
          </div>
          <div className="kz-next"><Icon name="doc" size={18} /><span>{pick(UI.nextLesson)}: <b>{pick(UI.next)}</b></span></div>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// РЕЕСТР И КОРЕНЬ
// =============================================================================
const SCREENS = [
  { id: 's1', code: 'HOOK', Comp: S1 },
  { id: 's2', code: 'SHOW', Comp: S2 },
  { id: 's3', code: 'LEVEL-1', Comp: S3 },
  { id: 's4', code: 'PREDICT', Comp: S4 },
  { id: 's5', code: 'SHOW', Comp: S5 },
  { id: 's6', code: 'LEVEL-2', Comp: S6 },
  { id: 's7', code: 'SHOW', Comp: S7 },
  { id: 's8', code: 'CHECK', Comp: S8 },
  { id: 'e1', code: 'ACHIEVEMENT', Comp: E1 }
];
const SCREEN_RESET = Object.fromEntries(SCREENS.map((s) => [s.id, [s.id]]));

export default function ReactNima({ studentName, lang, ttsApiBase, ttsKey, voiceGender, studentUuid, student_uuid, onFinished, startAt, onExit }) {
  setLmsVoice(voiceGender);
  const R = useLessonRoot({
    meta: META, total: SCREENS.length, studentName, lang, ttsApiBase, ttsKey, studentUuid: studentUuid || student_uuid, onFinished, startAt, onExit,
    extraPayload: () => ({ artifact: null })
  });
  useParallax();
  const cur = SCREENS[R.i];
  const Comp = cur.Comp;
  const nextId = SCREENS[R.i + 1] && SCREENS[R.i + 1].id;
  useEffect(() => {
    if (!R.audio || !R.audio.warm) return undefined;
    const t = setTimeout(() => {
      R.audio.warm(heroLines(C[cur.id], R.lang).concat(heroLines(C[nextId], R.lang)).map((s) => spokenHtml(s, R.lang)));
    }, 700);
    return () => clearTimeout(t);
  }, [cur.id, nextId, R.lang]); // eslint-disable-line react-hooks/exhaustive-deps
  const go = useKzTransition(cur.id + ':' + R.runN);
  const p = { screen: R.i, total: SCREENS.length, next: go(R.next, 1), prev: R.i > 0 ? go(R.prev, -1) : null, finish: R.finish, name: R.displayName };
  return (
    <R.Shell css={LESSON_CSS + CANON_UI_CSS}>
      <SpokenTags>
        {!R.done ? <Comp key={cur.id + ':' + R.runN} p={p} /> : null}
      </SpokenTags>
    </R.Shell>
  );
}
