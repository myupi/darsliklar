// =============================================================================
// ЭКРАНЫ УРОКА 24 «Сайт на нескольких языках». Проект «Kodi Run» — движок курса (rxProject): main.jsx с import "./i18n",
// i18n.js со словарями, App.jsx, components/ShopItem.jsx. Курсор показа (tools/mysh) жмёт кнопки языков и ссылки на
// странице; кнопки урока не жмёт. Логика — r24-logic.jsx.
// =============================================================================

// Проект по тем же файлам — тот же объект (иначе окно Chrome на каждой перерисовке начинает заново).
const PJ = new Map();
const projC = (files, o) => {
  const k = JSON.stringify(files) + '\u0001' + JSON.stringify(o || {});
  let b = PJ.get(k);
  if (!b) { if (PJ.size > 80) PJ.clear(); b = rxProject(files, AF, Object.assign({ pkgs: PKGS }, o || {})); PJ.set(k, b); }
  return b;
};
const lngOpt = (l) => (l ? { state: { 'i18n:lng': l } } : undefined);
const R24_CSS = [
  '.app { display: flex; flex-direction: column; align-items: flex-start; gap: 10px; padding: 4px 2px; }',
  'h1 { margin: 0; font-size: 26px; }',
  'h2 { margin: 0; font-size: 19px; color: #374151; }',
  '.langs { display: flex; gap: 6px; }',
  '.langs button { padding: 4px 10px; border: 1.5px solid #1F2937; border-radius: 8px; background: #fff; font-weight: 700; cursor: pointer; }',
  'nav { display: flex; gap: 14px; }',
  'nav a { color: #FA4F28; font-weight: 600; }',
  '.item { display: flex; align-items: center; gap: 12px; padding: 10px 14px; border: 2px solid #E5E7EB; border-radius: 12px; background: #fff; }',
  ".item::before { content: ''; width: 34px; height: 34px; background: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Cpath d='M25 3h4v4L15 21l-4-4z' fill='%23CBD5E1' stroke='%23475569' stroke-width='1.6' stroke-linejoin='round'/%3E%3Cpath d='M8 17l7 7' stroke='%23B45309' stroke-width='3' stroke-linecap='round'/%3E%3Cpath d='M4 28l6-6' stroke='%23B45309' stroke-width='3.4' stroke-linecap='round'/%3E%3C/svg%3E\") center / contain no-repeat; }",
  '.price, .coins { margin: 0; display: inline-flex; align-items: center; gap: 6px; font-weight: 700; }',
  ".price::after, .coins::before { content: ''; width: 15px; height: 15px; border-radius: 50%; background: #F5B301; box-shadow: inset 0 0 0 2.5px #D99A00; }",
  '.item button, .bank button { padding: 6px 14px; border: 0; border-radius: 8px; background: #FA4F28; color: #fff; font-weight: 700; cursor: pointer; }',
  '.bank { display: flex; align-items: center; gap: 10px; }',
  '.profile p { margin: 0; font-size: 16px; }'
].join('\n');
const filePath = (t) => 'src › ' + t.split('/').join(' › ');
const PROMPT = '~/Desktop/kodi-run $';
// npm install i18next react-i18next в проекте курса: 3 пакета (i18next, react-i18next и его зависимость html-parse-stringify;
// у двух — поле funding). Сверено с живым npm 16.12.2026.
const NPM_I18N = [{ t: '' }, { t: 'added 3 packages, and audited 81 packages in 2s' }, { t: '' }, { t: '16 packages are looking for funding' }, { t: '  run `npm fund` for details', c: 'd' }, { t: '' }, { t: 'found 0 vulnerabilities', c: 'g' }];
const PKG = (on) => ['{', '  "name": "kodi-run",', '  "private": true,', '  "version": "0.0.0",', '  "type": "module",', '  "dependencies": {'].concat(on ? ['    "i18next": "^27.2.13",'] : [], ['    "react": "^19.3.1",', '    "react-dom": "^19.3.1",'], on ? ['    "react-i18next": "^18.0.3",'] : [], ['    "react-icons": "^5.7.0",', '    "react-router": "^8.5.4",', '    "styled-components": "^6.7.0"', '  }', '}']);
const FILES_T = ['main.jsx', 'App.jsx', 'App.css', 'index.css', 'components/ShopItem.jsx'];

// ── Курсор показа: адрес, ссылки, кнопки страницы ───────────────────────────────────────────────
const ADDR = '.rx-addr';
const setVal = (el, v) => {
  const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
  set.call(el, v);
  el.dispatchEvent(new Event('input', { bubbles: true }));
};
const SPD = { n: { mv: 750, gap: 320, step: 110 }, f: { mv: 420, gap: 180, step: 60 } };
const actMs = (a, s) => (a.indexOf('a:') === 0 ? 150 + s.mv + s.gap + (a.length - 2) * s.step + 400 : 150 + s.mv + s.gap + 500);
const durOf = (acts, fast) => acts.reduce((t, a) => t + actMs(a, fast ? SPD.f : SPD.n), 0);
let MS_N = 0;
function useActor(root, M) {
  const tm = useRef([]);
  useEffect(() => () => tm.current.forEach(clearTimeout), []);
  const later = (ms, f) => tm.current.push(setTimeout(f, ms * ms1()));
  const q = (s) => root.current && root.current.querySelector(s);
  // Ссылка по тексту (k:) или кнопка страницы по тексту (B:): помечаем её, курсор едет к пометке.
  const mark = (a) => {
    const btn = a.indexOf('B:') === 0;
    const all = root.current ? [...root.current.querySelectorAll(btn ? '.rx-pg button' : '.rx-pg a')] : [];
    const want = a.slice(2).toLowerCase();
    const el = all.find((x) => (a.indexOf('h:') === 0 ? x.getAttribute('href') === a.slice(2) : x.textContent.trim().toLowerCase() === want));
    if (!el) return null;
    const id = 'm' + (++MS_N);
    el.setAttribute('data-ms', id);
    return { el, sel: '[data-ms="' + id + '"]' };
  };
  const one = (a, s, done) => {
    let t = 150;
    if (a.indexOf('a:') === 0) {
      later(t, () => M.go(ADDR, 0.55, 0.5)); t += s.mv;
      later(t, () => { M.click(); const el = q(ADDR); if (el) { el.focus({ preventScroll: true }); setVal(el, 'localhost:5173'); } }); t += s.gap;
      const path = a.slice(2);
      for (let i = 1; i <= path.length; i++) { const k = i; later(t, () => { const el = q(ADDR); if (el) setVal(el, 'localhost:5173' + path.slice(0, k)); }); t += s.step; }
      later(t + 150, () => { const el = q(ADDR); if (el) el.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true })); });
      t += 400;
    } else {
      const L = mark(a);
      if (L) {
        later(t, () => M.go(L.sel, 0.5, 0.55, { hand: true })); t += s.mv;
        later(t, () => { M.click(); if (L.el && L.el.isConnected) L.el.click(); else { const el = q(L.sel); if (el) el.click(); } }); t += s.gap + 500;
      }
    }
    later(t, done);
  };
  const run = (acts, after, fast) => {
    const s = fast ? SPD.f : SPD.n;
    const step = (k) => { if (k >= acts.length) { M.hide(); if (after) after(); return; } one(acts[k], s, () => step(k + 1)); };
    step(0);
  };
  return { later, run };
}
function useLineInView(root, n) {
  useEffect(() => {
    const box = root.current && root.current.querySelector('.r22-ed .rx-vs-code');
    if (!box || !n) return;
    const el = [...box.querySelectorAll('.rx-ln')].find((x) => { const no = x.querySelector('.rx-no'); return no && +no.textContent === n; });
    if (!el) return;
    const bt = box.getBoundingClientRect(), et = el.getBoundingClientRect();
    if (et.bottom > bt.bottom - 6) box.scrollTop += et.bottom - bt.bottom + 28;
    else if (et.top < bt.top + 4) box.scrollTop -= bt.top - et.top + 12;
  }, [n]); // eslint-disable-line react-hooks/exhaustive-deps
}
function useSince() {
  const t0 = useRef(Date.now());
  return (ms) => Math.max(0, ms * ms1() - (Date.now() - t0.current));
}
// Зависшая вкладка (как в Уроке 19): окно Chrome «Page Unresponsive» поверх белой страницы (кнопки окна не нажимаются).
function R24Hang() {
  const pick = usePick();
  return (
    <div className="r19-hang" translate="no">
      <div className="r19-hang-box">
        <b>{pick(UI.hangT)}</b>
        <span>{pick(UI.hangD)}</span>
        <div className="r19-hang-row"><span className="r19-hang-b">{pick(UI.hangA)}</span><span className="r19-hang-b is-main">{pick(UI.hangB)}</span></div>
      </div>
    </div>
  );
}
// Терминал VS Code (как в Уроках 9, 11 и 22).
function R24Term({ lines }) {
  const body = useRef(null);
  useEffect(() => { const el = body.current; if (el) el.scrollTop = el.scrollHeight; }, [lines.length]);
  return (
    <div className="r9-term r9-term-sm r22-term" translate="no">
      <div className="r9-term-h">
        <span className="r9-term-lab">TERMINAL</span>
        <div className="r9-term-tabs"><span className="r9-term-tab is-on"><svg viewBox="0 0 16 16" className="r9-term-ico" aria-hidden="true"><path d="M2 3l5 5-5 5M8 13h6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>bash</span></div>
      </div>
      <div className="r9-term-body" ref={body}>
        {lines.map((l, i) => <div key={i} className={'r9-tl' + (l.c ? ' is-' + l.c : '')}>{l.p ? <span className="r9-tp">{l.p}</span> : null}{l.t || ' '}</div>)}
      </div>
    </div>
  );
}

// Окно кода (вкладки файлов; fold — свёрнутые функции файла) и окно Chrome; зависшая вкладка — окно поверх страницы.
function R24Duo({ files, tab, onTab, ed, fold, b, bkey, under, side, cls, croot, addr, tab0, quiet, flash, onPress, children }) {
  const own = useRef(null);
  const root = croot || own;
  const first = tab0 || 'console';
  const [dt, setDt] = useState(first);
  useEffect(() => { setDt(b && (b.rt || b.overlay || b.hang) ? 'console' : first); }, [bkey, b]); // eslint-disable-line react-hooks/exhaustive-deps
  const onEv = (rows, h, next) => {
    if (rows.some((x) => x.lvl === 'error') || (next && (next.rt || next.hang))) setDt('console');
    if (onPress) onPress({ rows, next, h });
  };
  const e2 = ed || {};
  useLineInView(root, Math.max(0, ...[].concat(e2.add || [], e2.hl || [])));
  const names = Object.keys(files);
  const cur = tab && files[tab] ? tab : names[0];
  const v = fold && fold[cur] ? rxFold(files[cur], fold[cur]) : { lines: files[cur], nums: null };
  const hang = !!(b && b.hang);
  return (
    <div className={'kz-scene r3-duo r12-duo r22-duo r23-duo r24-duo' + (cls ? ' ' + cls : '')} ref={root}>
      <div className="r3-col r12-c">
        <RxEditor code={v.lines} nums={v.nums || undefined} tabs={names} cur={cur} onTab={onTab} path={filePath(cur)} {...e2} cls={'r4-tight r22-ed' + (e2.cls ? ' ' + e2.cls : '')} />
        {under || null}
      </div>
      <div className={'r12-right' + (quiet ? ' is-quiet' : '')}>
        <RxChrome key={bkey} b={b} css={R24_CSS} dev devTab={dt} onDevTab={setDt} react flash={flash} onEv={onEv} cls="r12-br" empty={!b} addr={addr || { can: false }}>
          {hang ? <R24Hang /> : null}
        </RxChrome>
        {side || null}
      </div>
      {children}
    </div>
  );
}
const CheckRow = ({ can, onCheck, sample, show }) => {
  const pick = usePick();
  return (
    <div className="r3-save">
      <button type="button" data-v="check" className="kz-btn r3-savebtn" disabled={!can} onClick={onCheck}>{pick(UI.check)}</button>
      <span className="r3-kbd"><kbd>Enter</kbd></span>
      {show ? <span className="r5-sample" translate="no">{[].concat(sample).map((t, i) => <span key={i} className="r18-sl"><RxLine t={t} /></span>)}</span> : null}
    </div>
  );
};
const fieldOf = (o) => (
  <input ref={o.inRef} className={'rx-in' + (o.bad ? ' is-bad' : '')} value={o.val} disabled={!o.can} placeholder={o.ph || ''} size={Math.max(o.w || 6, o.val.length + 1)} spellCheck={false} autoComplete="off" autoCapitalize="off" aria-label={o.label || 'code'} data-v={o.dv || 'in'}
    onChange={(e) => o.set(e.target.value.slice(0, 100))} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); o.enter(); } }} />
);
// Три языка в ряд: что вышло на странице на каждом (проверка поля, скрытый прогон).
function R24Runs({ runs }) {
  if (!runs) return null;
  return (
    <div className="r24-runs" translate="no">
      {runs.map((x) => <span key={x.l} className={'r24-run' + (x.ok ? ' is-ok' : ' is-bad')}><b>{x.l.toUpperCase()}</b><span>{x.t || '—'}</span></span>)}
    </div>
  );
}
// Как t ищет слово: вызов, текущий язык, словарь, результат.
function R24Look({ lng, word, keyName }) {
  const pick = usePick();
  return (
    <div className="r24-look" translate="no">
      <div className="r24-lk"><span>{pick(UI.lkCall)}</span><code>t("{keyName}")</code></div>
      <div className="r24-lk"><span>{pick(UI.lkLang)}</span><code key={lng} className="r24-flash">{lng}</code></div>
      <div className="r24-lk"><span>{pick(UI.lkDict)}</span><code key={'d' + lng} className="r24-flash">{lng} › {keyName}</code></div>
      <div className="r24-lk is-out"><span>{pick(UI.lkWord)}</span><code key={'w' + word} className="r24-flash">"{word}"</code></div>
    </div>
  );
}

// =============================================================================
// S1. КРЮЧОК — две копии сайта: kodi-run (узбекский) и kodi-run-ru (русский, переведён вручную). Ученик жмёт «Narx
// o'zgardi» — в узбекской копии цена 60, в русской осталась 50. Загадка: для трёх языков — три копии?
// =============================================================================
const S1_TABS = ['kodi-run', 'kodi-run-ru'];
function S1({ p }) {
  const pick = usePick();
  const c = C.s1;
  const log = useLog();
  const [rec, put] = useRec('s1');
  const solved = !!(rec && rec.done);
  const [st, setSt] = useState(solved ? 1 : 0);
  const [tab, setTab] = useState(S1_TABS[0]);
  const [speaker, , spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }, { text: c.say[1], pose: 'think' }]);
  const canTap = useCanAnswer(spoken) && st === 0;
  const tm = useRef(null);
  useEffect(() => () => clearTimeout(tm.current), []);
  const press = () => {
    if (!canTap) return;
    sfx('tap', true); setSt(1); setTab(S1_TABS[0]);
    tm.current = setTimeout(() => {
      put({ done: true }); sfx('soft', true);
      log({ screenId: 's1', type: 'hook-copies', correct: true, firstTry: true, attempts: 1, hints: 0, depth: 0 });
      sayNow(c.say[2], 'think');
    }, 1100 * ms1());
  };
  const canGo = useAdvanceGate(solved || st === 1, spoken);
  const uz = s1App('uz', st ? 60 : 50), ru = s1App('ru', 50);
  const code = tab === S1_TABS[0] ? uz : ru;
  const win = (lab, lines, k, fl) => (
    <div className="r24-win">
      <span className="r24-cap">{lab}</span>
      <RxChrome key={k} b={projC({ [MF]: MAIN0, [AF]: lines })} css={R24_CSS} flash={fl} cls="r12-br" />
    </div>
  );
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={st ? c.askDone : c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={st || solved ? c.askDone : c.ask} />
        <div className={'kz-scene r3-duo r12-duo r24-s1' + (canTap ? ' is-try' : '')}>
          <div className="r3-col r12-c">
            <RxEditor code={code} tabs={S1_TABS} cur={tab} onTab={setTab} path={tab + ' › src › App.jsx'} cls="r4-tight r22-ed" hl={tab === S1_TABS[0] && st ? [] : [S1_PRICE_LN]} add={tab === S1_TABS[0] && st ? [S1_PRICE_LN] : []} />
            <div className="r3-save"><button type="button" data-v="price" className="kz-btn r3-savebtn" disabled={!canTap} onClick={press}>{pick(UI.price)}</button></div>
          </div>
          <div className="r12-right r24-two">
            {win('kodi-run', uz, 'uz' + st, st)}
            {win('kodi-run-ru · ' + pick(UI.copy), ru, 'ru', 0)}
          </div>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S2. ПОКАЗ «Установка и словари» — npm install i18next react-i18next во втором терминале; package.json; новый файл
// src/i18n.js со словарями (по строке на язык); lng и fallbackLng; import "./i18n" в main.jsx. Помощь 1-2-3.
// =============================================================================
function S2({ p }) {
  const c = C.s2;
  const [rec, put] = useRec('s2');
  const solved = !!(rec && rec.done);
  const [inst, setInst] = useState(solved ? 2 : 0);
  const [ph, setPh] = useState(solved ? 3 : 0);
  const [tab, setTab] = useState(solved ? MF : 'package.json');
  const tm = useRef([]);
  useEffect(() => () => tm.current.forEach(clearTimeout), []);
  const later = (ms, f) => tm.current.push(setTimeout(f, ms * ms1()));
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  useAt(!solved, [[1400, () => { sfx('pop', true); setInst(1); }], [3200, () => { sfx('ok', true); setInst(2); }]]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => setInst(2), wait: 500 },
    { act: () => { sfx('pop', true); setPh(1); setTab(IF); }, wait: 700 },
    { say: [{ text: c.say[1], pose: 'think' }] },
    { act: () => { setPh(2); later(4300, () => { sfx('pop', true); setPh(3); setTab(MF); }); }, wait: 200 },
    { say: [{ text: c.say[2], pose: 'explain' }] },
    { act: () => put({ done: true }) }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const files = Object.assign({ 'package.json': PKG(inst >= 2) }, ph >= 1 ? { [IF]: I18N } : {}, ph >= 3 || solved ? { [MF]: MAIN } : {});
  const term = [{ p: PROMPT, t: inst ? ' npm install i18next react-i18next' : '' }].concat(inst >= 2 ? NPM_I18N.concat([{ p: PROMPT, t: '' }]) : []);
  const cur = files[tab] ? tab : 'package.json';
  const ed = cur === 'package.json' ? { hl: inst >= 2 ? [7, 10] : [], add: inst >= 2 && !solved ? [7, 10] : [] }
    : cur === IF ? { hl: ph >= 2 ? [LNG_LN, FB_LN] : RES_LN, add: ph === 1 && !solved ? [1, 2, 4, 5, 6, 7, 8, 10, 11, 12, 13, 14, 15, 17] : [] }
      : { hl: [MAIN_IMP], add: !solved ? [MAIN_IMP] : [] };
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <div className="kz-scene r3-duo r22-duo r24-s2">
          <div className="r3-col r12-c">
            <RxEditor code={files[cur]} tabs={Object.keys(files)} cur={cur} onTab={solved || demo.done ? setTab : undefined} path={cur === 'package.json' ? cur : filePath(cur)} cls="r4-tight r22-ed" {...ed} />
            {ph < 1 ? <R24Term lines={term} /> : null}
          </div>
          <div className="r12-right r22-files">
            <RxFiles files={ph >= 1 ? FILES_T.concat([IF]) : FILES_T} cur={cur === 'package.json' ? null : cur} add={ph >= 1 && !solved ? [IF] : []} hl={ph >= 1 ? [IF] : []} />
          </div>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S3. ПОКАЗ «t()» — в ShopItem: const { t } = useTranslation(); и <button>{t("buy")}</button>. Под окном Chrome — как t
// ищет слово: вызов, язык, словарь, результат. В i18n.js lng: "uz" становится "ru" — на кнопке «Купить». Разгадка.
// =============================================================================
const S3_I18N_RU = i18nOf(D2, { lng: 'ru' });
function S3({ p }) {
  const c = C.s3;
  const [rec, put] = useRec('s3');
  const solved = !!(rec && rec.done);
  const [ph, setPh] = useState(solved ? 2 : 0);
  const [tab, setTab] = useState(SF);
  const tm = useRef([]);
  useEffect(() => () => tm.current.forEach(clearTimeout), []);
  const later = (ms, f) => tm.current.push(setTimeout(f, ms * ms1()));
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => { sfx('pop', true); setPh(1); }, wait: 500 },
    { act: () => { later(4400, () => setTab(IF)); later(5600, () => { sfx('pop', true); setPh(2); }); }, wait: 0 },
    { say: [{ text: c.say[1], pose: 'explain' }] },
    { say: [{ text: c.say[2], pose: 'smile' }] },
    { act: () => put({ done: true }) }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const i18n = ph >= 2 ? S3_I18N_RU : I18N;
  const files = { [SF]: ITEM, [IF]: i18n, [AF]: APP0, [MF]: MAIN };
  const lng = ph >= 2 ? 'ru' : 'uz';
  const ed = tab === SF ? { hl: [4, 8] } : tab === IF ? { hl: [LNG_LN], add: ph >= 2 && !solved ? [LNG_LN] : [] } : {};
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <R24Duo files={files} tab={tab} onTab={solved || demo.done ? setTab : undefined} b={projC(files)} bkey={'s3:' + lng} flash={ph >= 2 ? 1 : 0} cls="r24-s3" quiet ed={ed}
          side={ph >= 1 ? <R24Look lng={lng} word={D2[lng].buy} keyName="buy" /> : null} />
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S4. ПОЛЕ — R1 <h1>{¤}</h1> → t("title") (str, noQuotes, typo, wrongKey; скрытый прогон — у каждого языка свой заголовок);
// R2 в русском словаре buy: ¤ → "Купить" (key, uzWord, noQuotes2). Под окном — что вышло на трёх языках.
// =============================================================================
const RU_WORDS = L3("Ruscha so'zlar:", 'Русские слова:', 'Russian words:');
function S4({ p }) {
  const pick = usePick();
  const c = C.s4;
  const log = useLog();
  const [rec, put] = useRec('s4');
  const solved = !!(rec && rec.done);
  const [r, setR] = useState(solved ? 1 : 0);
  const [val, setVal2] = useState(solved ? S4_R[1].sample : '');
  const [res, setRes] = useState(null);
  const [runs, setRuns] = useState(null);
  const [stamp, setStamp] = useState(0);
  const [busy, setBusy] = useState(false);
  const [ok, setOk] = useState(solved);
  const T = useActTask(c.hints[r]);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.ask[0], pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useCanAnswer(spoken) && !ok && !busy;
  const canGo = useAdvanceGate(solved || (ok && r === 1), spoken);
  const tm = useRef([]);
  useEffect(() => () => tm.current.forEach(clearTimeout), []);
  const later = (ms, f) => tm.current.push(setTimeout(f, ms * ms1()));
  const inRef = useRef(null);
  useEffect(() => { if (canTap && inRef.current) inRef.current.focus({ preventScroll: true }); }, [canTap, r]);
  const R = S4_R[r];
  const runsOf = (r0) => {
    const app = r === 0 ? r0.lines : S4_APP, i18n = r === 0 ? I18N : r0.lines;
    return LNG.map((l) => { const b = projOf({ app, i18n, lng: l }); const t = isLive(b) ? (r === 0 ? textsOf(b, 'h1')[0] : textsOf(b, 'button')[0]) || '' : ''; return { l, t, ok: r0.why === 'ok' }; });
  };
  const check = () => {
    if (!canTap) return;
    const r0 = s4Check(val, r);
    if (r0.why === 'empty') { T.note(c.no.empty, sayNow); return; }
    if (r0.why === 'cyr') { T.miss(c.no.cyr, sayNow); return; }
    setRes(r0); setStamp((k) => k + 1); setBusy(true); setRuns(isLive(r0.b) ? runsOf(r0) : null);
    later(900, () => {
      setBusy(false);
      if (r0.why !== 'ok') { T.miss(c.no[r0.why] || c.no.other, sayNow); return; }
      T.hit(); sfx('ok', true); setOk(true);
      sayNow(c.ok, 'cheer');
      if (r === 0) {
        later(3000, () => { setR(1); setVal2(''); setRes(null); setRuns(null); setOk(false); setStamp((k) => k + 1); if (T.lad.clear) T.lad.clear(); sayNow(c.ask[1], 'explain'); });
      } else {
        put({ done: true });
        log(logOf(T, 's4', 'gap-i18n-key', { answer: val.trim() }));
      }
    });
  };
  const field = fieldOf({ inRef, val, can: canTap, bad: !!T.msg, w: R.w, ph: pick(c.ph[r]), enter: check, set: (v) => { setVal2(v); if (T.msg) T.setMsg(null); } });
  const base = R.file === AF ? S4_APP : R.lines('…');
  const shown = (ok || busy) && res ? res.lines : base;
  const files = R.file === AF ? { [AF]: shown, [SF]: ITEM, [IF]: I18N, [MF]: MAIN } : { [IF]: shown, [SF]: ITEM, [AF]: S4_APP, [MF]: MAIN };
  const ln = R.line;
  const edit = ok || busy ? null : (k) => (k === ln ? slotLine(R.slot, field) : null);
  const b = res ? res.b : projC(R.file === AF ? { [MF]: MAIN, [AF]: S4_APP, [SF]: ITEM, [IF]: I18N } : { [MF]: MAIN, [AF]: S4_APP, [SF]: ITEM, [IF]: i18nOf({ uz: D2.uz, ru: { title: 'Kodi Run' }, en: D2.en }) }, lngOpt(r === 1 ? 'ru' : null));
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || c.ask[r]} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ok && r === 1 ? c.askDone : c.ask[r]} hint={ok ? null : T.now()} err={!ok && !busy && !!T.msg} />
        <R24Duo files={files} tab={R.file} b={b} bkey={'s4:' + r + ':' + stamp} flash={stamp} cls="r24-s4" quiet
          ed={{ edit, dirty: !ok && !busy, add: ok ? [ln] : [], hl: ok || busy ? [] : [ln] }}
          under={<>{r === 1 && !ok ? <RxWords label={RU_WORDS} words={['Главная', 'Купить', 'Магазин']} can={canTap} /> : null}<CheckRow can={canTap} onCheck={check} sample={R.sample} show={T.lad.lv >= 3 && !ok} /></>}
          side={<R24Runs runs={runs} />} />
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S5. ПОКАЗ «Переключатель» — кнопки UZ / RU / EN с i18n.changeLanguage; меню из Link, монеты в state. Курсор жмёт +20,
// RU, EN, ссылку Shop и UZ: весь сайт меняется сразу, на всех страницах Router; монеты на месте.
// =============================================================================
const S5_FILES = { [AF]: S5_APP, [IF]: S5_I18N, [SF]: ITEM, [MF]: MAIN };
const S5_FOLD = { [AF]: ['Home', 'Shop'] };
const S5_HL = [lnOf(S5_APP, '{ t, i18n }'), lnOf(S5_APP, 'changeLanguage("uz")'), lnOf(S5_APP, 'changeLanguage("ru")'), lnOf(S5_APP, 'changeLanguage("en")')];
function S5({ p }) {
  const c = C.s5;
  const [rec, put] = useRec('s5');
  const solved = !!(rec && rec.done);
  const root = useRef(null);
  const M = useMysh(root);
  const A = useActor(root, M);
  const left = useSince();
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  const G1 = ['B:+20'], G2 = ['B:RU', 'B:EN', 'k:Shop', 'B:UZ'];
  useAt(!solved, [[1800, () => A.run(G1)]]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => {}, get wait() { return left(1800 + durOf(G1)) + 200; } },
    { act: () => A.later(400, () => A.run(G2)), wait: 0 },
    { say: [{ text: c.say[1], pose: 'explain' }] },
    { act: () => put({ done: true }) }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <R24Duo files={S5_FILES} fold={S5_FOLD} b={projC(S5_FILES)} bkey="s5" croot={root} cls="r24-s5 ms-root" quiet tab0="components" addr={{ can: false }} ed={{ hl: S5_HL }}>
          {M.el}
        </R24Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S6. ПРЕДСКАЗАНИЕ — 3 раунда с близнецами: t("bye") при ключе buy (близнец t("bay")); в en нет title, язык en — запасной
// узбекский (близнец: в ru нет buy); changeLanguage("de") без словаря — узбекский (близнец fr). Ответ — после прогона.
// =============================================================================
function S6({ p }) {
  const pick = usePick();
  const c = C.s6;
  const log = useLog();
  const [rec, put] = useRec('s6');
  const solved = !!(rec && rec.done);
  const [r, setR] = useState(solved ? 2 : 0);
  const [twin, setTwin] = useState(false);
  const [ans, setAns] = useState(null);
  const [open, setOpen] = useState(solved);
  const [shown, setShown] = useState(solved);
  const [done, setDone] = useState(solved);
  const [msg, setMsg] = useState(null);
  const miss = useRef(0);
  const RR = S6_R[r];
  const Q = twin ? RR.t : RR.a;
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.right : c.ask, pose: 'curious' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved || done, spoken);
  const root = useRef(null);
  const M = useMysh(root);
  const A = useActor(root, M);
  const ri = useMemo(() => s6Right(Q), [r, twin]); // eslint-disable-line react-hooks/exhaustive-deps
  const [tab, setTab] = useState(null);
  useEffect(() => setTab(null), [r, twin]);
  const next = () => {
    if (r + 1 >= S6_R.length) { setDone(true); put({ done: true }); return; }
    setR(r + 1); setTwin(false); setAns(null); setMsg(null); setOpen(false); setShown(false);
  };
  const choose = (i) => {
    if (!canTap || ans !== null || done) return;
    const ok = i === ri;
    setAns(i); sfx('tap', true);
    if (!twin) log({ screenId: 's6', type: 'predict-i18n', correct: ok, firstTry: true, attempts: 1, hints: 0, depth: 0, answer: Q.opts[i].k, round: r + 1 });
    const why = RR.why && !twin;
    const verdict = () => {
      setShown(true);
      if (ok) {
        sfx('ok', true);
        if (why) { sayNow(c.why, 'explain'); A.later(7000, next); } else { sayNow(c.right, 'cheer'); A.later(2800, next); }
        return;
      }
      miss.current += 1;
      const m = zwN(why ? c.why : c.no, miss.current);
      sfx('soft', true); setMsg(m); sayNow(m, 'explain');
      A.later(why ? 7000 : 4500, () => { if (twin) next(); else { setTwin(true); setAns(null); setMsg(null); setOpen(false); setShown(false); } });
    };
    A.later(400, () => { setOpen(true); A.later(800, () => (Q.go ? A.run(['B:' + Q.go], verdict, true) : verdict())); });
  };
  const optL = (o) => (o.txt != null && ['word', 'key', 'fb', 'ru'].indexOf(o.k) >= 0 ? L3('«' + o.txt + '»', '«' + o.txt + '»', '«' + o.txt + '»') : c.opts[o.k]);
  const files = s6Files(Q);
  const order = [Q.tab].concat([AF, IF, SF].filter((x) => x !== Q.tab));
  const shownFiles = {};
  order.forEach((k) => { shownFiles[k] = files[k]; });
  const cur = tab || Q.tab;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.no} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAskP tip={c.no} off={done} text={done ? c.askDone : twin ? c.askTwin : c.ask} hint={msg} err={!!msg && ans !== null && ans !== ri} />
        <R24Duo files={shownFiles} tab={cur} onTab={setTab} b={open ? projC(files) : null} bkey={'s6:' + r + ':' + twin + ':' + open} quiet croot={root} cls="r24-s6 ms-root"
          ed={{ hl: cur === Q.tab ? [Q.hl] : [] }}
          under={(
            <>
              <div className="r22-act" translate="no">{pick(Q.go ? fillL(UI.press, { q: Q.go }) : UI.open)}</div>
              <div className="r12-opts r13-opts r18-opts" translate="no">
                {Q.opts.map((o, i) => (
                  <button key={r + ':' + twin + ':' + i} type="button" data-v={i} disabled={!canTap || ans !== null || done}
                    className={'r12-opt r13-opt' + (ans === i ? (!shown ? ' is-on' : i === ri ? ' is-ok' : ' is-bad') : '') + (shown && i === ri ? ' is-right' : '')} onClick={() => choose(i)}>
                    <span className="r18-opt">{pick(optL(o))}</span>
                  </button>
                ))}
              </div>
            </>
          )}>
          {M.el}
        </R24Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S7. СБОРКА «Словарь меню» — места по порядку: русский словарь, английский, первая ссылка меню. Лишние: "home": "home"
// (sameWord), ключи по-русски (ruKey), t(home) (noQuotes). Проверка — курсор жмёт RU, EN, UZ.
// =============================================================================
function S7({ p }) {
  const pick = usePick();
  const c = C.s7;
  const log = useLog();
  const [rec, put] = useRec('s7');
  const solved = !!(rec && rec.done);
  const [k, setK] = useState(solved ? 3 : 0);
  const [used, setUsed] = useState(solved ? S7_PIECES.filter((x) => !x.why).map((x) => x.id) : []);
  const [bad, setBad] = useState(null);
  const [busy, setBusy] = useState(false);
  const [ok, setOk] = useState(solved);
  const [tab, setTab] = useState(null);
  const T = useActTask(c.hints);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.ask, pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useCanAnswer(spoken) && !ok && !busy;
  const canGo = useAdvanceGate(solved || ok, spoken);
  const root = useRef(null);
  const M = useMysh(root);
  const A = useActor(root, M);
  const full = k >= 3;
  const place = full ? null : S7_PLACES[k];
  const cur = tab || (place ? place.file : AF);
  useEffect(() => setTab(null), [k]);
  const files = s7Files(k);
  const pickP = (pc) => {
    if (!canTap || full) return;
    sfx('tap', true);
    if (!pc.why && pc.place === k) {
      T.hit(); setBad(null);
      setUsed(used.concat(pc.id));
      const nk = k + 1;
      setK(nk);
      if (nk >= 3) {
        setBusy(true);
        A.later(900, () => A.run(['B:RU', 'B:EN', 'B:UZ'], () => {
          setBusy(false); setOk(true); sfx('ok', true); sayNow(c.ok, 'cheer');
          put({ done: true }); log(logOf(T, 's7', 'build-i18n-menu'));
        }, true));
      }
      return;
    }
    setBad(pc.id);
    T.miss(c.no[pc.why || 'place'], sayNow);
  };
  const ln = place ? place.ln : 0;
  const edit = full ? null : (n) => (cur === place.file && n === ln ? slotLine(files[cur][n - 1], <span className="r22-slot" translate="no">{pick(UI.slot)}</span>) : null);
  const left = S7_PIECES.filter((x) => used.indexOf(x.id) < 0);
  const addL = full ? (cur === IF ? [6, 7] : [S7_LINK_LN]) : [];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ok ? c.askDone : c.ask} hint={ok ? null : T.now()} err={!ok && !busy && !!T.msg} />
        <R24Duo files={{ [IF]: files[IF], [AF]: files[AF], [MF]: files[MF] }} tab={cur} onTab={setTab} b={s7Proj(k)} bkey={'s7:' + k} flash={k} croot={root} cls="r24-s7 ms-root" quiet
          ed={{ edit, hl: full || cur !== (place && place.file) ? [] : [ln], add: addL }}
          under={full ? null : (
            <div className="r22-pieces r24-pieces" translate="no">
              {left.map((pc) => <button key={pc.id} type="button" data-v={pc.id} className={'r22-pc' + (bad === pc.id ? ' is-bad' : '')} disabled={!canTap} onClick={() => pickP(pc)}><RxLine t={pc.t} /></button>)}
            </div>
          )}>
          {M.el}
        </R24Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S8. НАЙДИ И ПОЧИНИ — R1 в main.jsx нет import "./i18n" (везде ключи, предупреждение react-i18next; RU — красная строка);
// R2 t("profle"); R3 onClick={i18n.changeLanguage("en")} — вызов при отрисовке, вкладка зависает. Вкладки файлов
// переключаются; сначала строка (в R1 — пустая), потом правка; правку проверяет курсор.
// =============================================================================
function S8({ p }) {
  const pick = usePick();
  const c = C.s8;
  const log = useLog();
  const [rec, put] = useRec('s8');
  const solved = !!(rec && rec.done);
  const [r, setR] = useState(solved ? 2 : 0);
  const [phase, setPhase] = useState(solved ? 'done' : 'line');
  const [tryF, setTryF] = useState(null);
  const [stamp, setStamp] = useState(0);
  const [busy, setBusy] = useState(false);
  const R = S8_R[r];
  const [tab, setTab] = useState(AF);
  const T = useActTask([c.hints[0], c.hints[1], c.last[r]]);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok3 : c.ask, pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useCanAnswer(spoken) && !busy;
  const canGo = useAdvanceGate(solved || phase === 'done', spoken);
  const root = useRef(null);
  const M = useMysh(root);
  const A = useActor(root, M);
  useEffect(() => { if (!solved && phase === 'line' && R.acts.length) { setBusy(true); A.later(1300, () => A.run(R.acts, () => setBusy(false), true)); } }, [r]); // eslint-disable-line react-hooks/exhaustive-deps
  const fixed = phase === 'ok' || phase === 'done';
  const okF = R.fixes.find((o) => o.ok);
  const cur = fixed ? okF : tryF != null ? R.fixes[tryF] : null;
  const files = s8Files(R, cur);
  const b = projC(files);
  const onLine = (n) => {
    if (!canTap || phase !== 'line') return;
    sfx('tap', true);
    if (tab === R.file && n === R.ln) { T.hit(); setPhase('fix'); setTryF(null); return; }
    T.miss(c.no.below, sayNow);
  };
  const onFix = (i) => {
    if (!canTap || phase !== 'fix') return;
    const f = R.fixes[i];
    sfx('tap', true);
    setTryF(f.ok ? null : i); setStamp((s) => s + 1); setBusy(true);
    if (f.ok) setPhase('ok');
    const fin = () => {
      setBusy(false);
      if (!f.ok) { T.miss(c.no.fix, sayNow); return; }
      T.hit(); sfx('ok', true); sayNow(r === 2 ? c.ok3 : c.ok, 'cheer');
      A.later(r === 2 ? 6000 : 2600, () => {
        if (r + 1 >= S8_R.length) { setPhase('done'); put({ done: true }); log(logOf(T, 's8', 'fix-i18n')); return; }
        setR(r + 1); setPhase('line'); setTab(AF); setTryF(null); setStamp((s) => s + 1); T.setMsg(null); if (T.lad.clear) T.lad.clear();
        sayNow(c.ask, 'think');
      });
    };
    const ck = R.check || R.acts;
    A.later(700, () => A.run(ck.length ? ck : ['B:RU'], fin, true));
  };
  const onTab = phase === 'line' ? setTab : undefined;
  const curTab = phase === 'fix' || phase === 'ok' ? R.file : tab;
  const ghost = R.ghost && curTab === MF && !fixed && tryF == null;
  const edit = ghost ? (n) => {
    if (n !== R.ln) return null;
    if (phase === 'line') return <button type="button" data-v={'l' + n} className="r6-ghost" disabled={!canTap} onClick={() => onLine(n)}>{pick(c.ghost)}</button>;
    return <span className="r6-ghost is-pick">{pick(c.ghost)}</span>;
  } : null;
  const tap = { on: phase === 'line' || phase === 'fix', can: canTap && phase === 'line', pick: phase === 'fix' && curTab === R.file && !R.ghost ? R.ln : null, onLine };
  const ask = phase === 'done' ? c.askDone : phase === 'fix' ? c.askFix : c.ask;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ask} hint={fixed ? null : T.now()} err={!fixed && !busy && !!T.msg} />
        <R24Duo files={files} tab={curTab} onTab={onTab} b={b} bkey={'s8:' + r + ':' + stamp} flash={fixed} croot={root} cls="r24-s8 ms-root" quiet={!busy}
          ed={{ tap, edit, add: phase === 'ok' && curTab === R.file ? [R.ln] : [], hl: [] }}
          under={phase === 'fix' ? (
            <div className="r3-fixes r5-fixes r7-fixes r18-fixes r22-fixes" translate="no">
              {R.fixes.map((o, i) => (
                <button key={i} type="button" data-v={'f' + i} className={'r3-fix' + (tryF === i ? ' is-bad' : '')} disabled={!canTap} onClick={() => onFix(i)}>
                  <span className="r5-fixln"><span className="r18-sl"><RxLine t={o.t.trim()} /></span></span>
                </button>
              ))}
            </div>
          ) : null}>
          {M.el}
        </R24Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S9. СВОЙ ПЕРЕВОД — профиль из Урока 14: ученик пишет три словаря (ключи name, coins, lives), строку useTranslation и t
// у первой строки. Проверка — курсор жмёт RU, EN, UZ; скрыто — в английском словаре нет lives (должен прийти узбекский).
// =============================================================================
const S9_W = { uz: 33, ru: 33, en: 33, hook: 24, name: 9 };
const whoOf = (m) => { const v = m && /^["'`]([A-Za-z][A-Za-z0-9 ]{0,13})["'`]$/.exec(String(m.a || '').trim()); return v ? v[1] : 'Kodi'; };
const S9_EMPTY = { uz: '', ru: '', en: '', hook: '', name: '' };
const S9_SAMPLE = [S9_OK.uz, S9_OK.ru, S9_OK.en, S9_OK.hook, S9_OK.name];
function S9({ p }) {
  const pick = usePick();
  const c = C.s9;
  const log = useLog();
  const store = useStore();
  const who = whoOf(store.get('r14Own'));
  const [rec, put] = useRec('s9');
  const solved = !!(rec && rec.done);
  const [f, setF] = useState(solved ? rec.f : S9_EMPTY);
  const [res, setRes] = useState(solved ? s9Check(rec.f, who) : null);
  const [stamp, setStamp] = useState(0);
  const [busy, setBusy] = useState(false);
  const [ok, setOk] = useState(solved);
  const [tab, setTab] = useState(IF);
  const T = useActTask(c.hints);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say[0], pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useCanAnswer(spoken) && !ok && !busy;
  const canGo = useAdvanceGate(solved || ok, spoken);
  const root = useRef(null);
  const M = useMysh(root);
  const A = useActor(root, M);
  const focusKey = (k) => {
    const go = () => { const el = document.querySelector('[data-v="in-' + k + '"]'); if (el) el.focus(); };
    if (S9_TABS[k] !== tab) { setTab(S9_TABS[k]); setTimeout(go, 80); } else go();
  };
  const save = () => {
    if (!canTap) return;
    const r0 = s9Check(f, who);
    if (r0.why === 'fill') { T.note(c.no.fill, sayNow); const nx = S9_KEYS.find((x) => !f[x].trim()); if (nx) focusKey(nx); return; }
    if (r0.why === 'cyr') { T.miss(c.no.cyr, sayNow); return; }
    setRes(r0); setStamp((s) => s + 1);
    const fin = () => {
      setBusy(false);
      if (r0.why !== 'ok') { T.miss(c.no[r0.why] || c.no.white, sayNow); return; }
      T.hit(); sfx('ok', true); setOk(true);
      put({ done: true, f: r0.f }); store.set('r24Own', { f: r0.f, who });
      log(logOf(T, 's9', 'own-i18n', { answer: r0.f, artifact: { type: 'react-i18n' } }));
      sayNow(c.ok, 'cheer');
      A.later(500, () => celebrate());
    };
    if (!isLive(r0.b)) { A.later(400, fin); return; }
    setBusy(true);
    A.later(500, () => A.run(['B:RU', 'B:EN', 'B:UZ'], fin, true));
  };
  useCtrlS(canTap, save);
  const inp = (key) => fieldOf({ val: f[key], can: canTap, bad: !!T.msg, w: S9_W[key], ph: pick(c.ph[key]), dv: 'in-' + key, label: key,
    enter: () => {
      const nx = S9_KEYS.find((x) => x !== key && !f[x].trim());
      if (nx) { focusKey(nx); return; }
      save();
    },
    set: (v) => { setF((o) => Object.assign({}, o, { [key]: v })); if (T.msg) T.setMsg(null); } });
  const showRes = (ok || busy) && res && res.files;
  const tplApp = s9App('¤hook', '¤name', who), tplI18n = i18nOf({ uz: '¤uz', ru: '¤ru', en: '¤en' });
  const dots = (lines) => lines.map((x) => x.replace(/¤(uz|ru|en|hook|name)/, '…'));
  const files = showRes ? { [IF]: res.files[IF], [AF]: res.files[AF], [MF]: MAIN } : { [IF]: dots(tplI18n), [AF]: dots(tplApp), [MF]: MAIN };
  const tplOf = (t) => (t === IF ? tplI18n : tplApp);
  const edit = ok || busy ? null : (n) => {
    const kk = S9_KEYS.find((x) => S9_TABS[x] === tab && S9_LN[x] === n);
    return kk ? slotLine(tplOf(tab)[n - 1].replace('¤' + kk, '¤'), inp(kk)) : null;
  };
  const b = res && res.b ? res.b : null;
  const chk = res && res.chk && !busy ? res.chk : {};
  const live = [!!chk.three, !!chk.noKey, !!chk.noReload, !!chk.fb];
  const addL = ok ? S9_KEYS.filter((x) => S9_TABS[x] === tab).map((x) => S9_LN[x]) : [];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ok ? c.askDone : c.ask} hint={ok ? null : T.now()} err={!ok && !busy && !!T.msg} />
        <R24Duo files={files} tab={tab} onTab={setTab} b={b} bkey={'s9:' + stamp} flash={stamp} croot={root} cls="r24-s9 ms-root" quiet={!busy}
          ed={{ edit, dirty: !ok, add: addL, need: ok ? [] : S9_KEYS.filter((x) => !f[x].trim() && S9_TABS[x] !== tab).map((x) => S9_TABS[x]) }}
          under={(
            <div className="r3-row r5-row">
              {!ok ? <RxWords label={RU_WORDS} words={['Имя', 'Монеты', 'Жизни']} can={canTap && tab === IF} /> : null}
              <SaveBtn can={canTap} onSave={save} />
              {T.lad.lv >= 3 && !ok ? <span className="r5-sample" translate="no">{S9_SAMPLE.map((x, i) => <span key={i} className="r18-sl"><RxLine t={x} /></span>)}</span> : null}
            </div>
          )}
          side={(
            <div className="r24-side">
              <div className="r24-card" translate="no">{pick(c.card)}</div>
              <ul className="r3-chk r4-chk r22-chk">{c.checks.map((t, i) => <li key={i} className={live[i] || ok ? 'is-on' : ''}><i aria-hidden="true" />{pick(t)}</li>)}</ul>
            </div>
          )}>
          {M.el}
        </R24Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// E1. ВЫВОД — разгадка; плашки «kalit · t("kalit") · changeLanguage · zaxira til»; профиль ученика из S9 (store.r24Own; без
// него — эталон): курсор жмёт RU, EN, UZ. Мост к Уроку 25 «useEffect: основы».
// =============================================================================
const E1_ROLES = [['key', '#FA4F28'], ['t', '#7B5CD6'], ['change', '#0FA38E'], ['fb', '#B45309']];
function E1({ p }) {
  const pick = usePick();
  const c = C.e1;
  const store = useStore();
  const mine = store.get('r24Own');
  const who = mine && mine.who ? mine.who : 'Kodi';
  const own = mine && mine.f ? s9Files(mine.f, who) : null;
  const files = own && isLive(projC(own)) ? own : s9Files(S9_OK, who);
  const root = useRef(null);
  const M = useMysh(root);
  const A = useActor(root, M);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'sorry' }]);
  useAt(true, [[1400, () => A.run(['B:RU', 'B:EN', 'B:UZ'])]]);
  const demo = useKzDemo({ run: true, spoken, sayNow, say, steps: [
    { say: [{ text: c.say[1], pose: 'explain' }] },
    { say: [{ text: c.say[2], pose: 'celebrate' }] }
  ] });
  const canGo = useAdvanceGate(true, spoken);
  useEffect(() => { const t = setTimeout(() => celebrate(), 900); return () => clearTimeout(t); }, []);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo || demo.done} hint={c.ask}
      nav={<><BackBtn onPrev={p.prev} /><NextBtn disabled={!canGo} onClick={p.finish} label={UI.finish} /></>}>
      <Sheet cls="r3-sheet">
        <div className="kz-scene r3-end r12-end r13-end">
          <R24Duo files={{ [IF]: files[IF], [AF]: files[AF] }} b={projC(files)} bkey="e1" croot={root} cls="r12-e1 r22-e1 r23-e1 r24-e1 ms-root" quiet ed={{ hl: [5, 6, 7] }}>
            {M.el}
          </R24Duo>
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
  { id: 's4', code: 'LEVEL-1', Comp: S4 },
  { id: 's5', code: 'SHOW', Comp: S5 },
  { id: 's6', code: 'PREDICT', Comp: S6 },
  { id: 's7', code: 'LEVEL-2', Comp: S7 },
  { id: 's8', code: 'LEVEL-3', Comp: S8 },
  { id: 's9', code: 'LEVEL-4', Comp: S9 },
  { id: 'e1', code: 'ACHIEVEMENT', Comp: E1 }
];
