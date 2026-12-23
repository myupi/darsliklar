// =============================================================================
// ОБЩИЕ ПОМОЩНИКИ ЭКРАНОВ КУРСА REACT (вынесены из Урока 3, 15.12.2026): помощь 1-2-3 на показах, ход задания с причинами
// и ступенями подсказки, запись в журнал, таймеры показа, строка кода с полем, окно App.css, «Сохранить» и Ctrl + S.
// Классы оформления — r3-* (стили в tools/react3/r3.css, уроки 4+ подключают его).
// =============================================================================
// Помощь 1-2-3 на показах и ход задания (как в Уроке 1).
const useShowHelp = (help) => {
  const lad = useKzLadder(!!(help && help.length));
  const num = (k) => { const o = {}; LANGS.forEach((l) => { o[l] = k + '/' + help.length + ' · ' + (help[k - 1][l] !== undefined ? help[k - 1][l] : help[k - 1].ru); }); return o; };
  if (!help || !help.length) return { now: null, next: null };
  return { now: lad.lv > 0 ? zwN(num(Math.min(lad.lv, help.length)), lad.lv >= help.length ? lad.n : 0) : null, next: help[Math.min(lad.lv, help.length - 1)] };
};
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
    note: (m, sayNow) => { const mm = zwN(m, st.current.tries + 7); setMsg(mm); sayNow(mm, 'explain'); },
    hit: () => { st.current.tries += 1; setMsg(null); },
    now: () => msg || hintNow(lad, hints0),
    next: () => (hints0 ? hintAt(Math.min(hints0.length, lad.lv + 1), hints0) : null)
  };
}
const logOf = (T, id, type, extra) => Object.assign({ screenId: id, type: type, correct: T.st.current.misses === 0, firstTry: T.st.current.misses === 0, attempts: T.st.current.tries, hints: T.lad.asked.current, depth: T.lad.lv }, extra || {});
const ms1 = () => (reduceMotion() ? 0.1 : 1);
const useAt = (on, list) => {
  useEffect(() => {
    if (!on) return undefined;
    const t = list.map(([ms, f]) => setTimeout(f, ms * ms1()));
    return () => t.forEach(clearTimeout);
  }, [on]); // eslint-disable-line react-hooks/exhaustive-deps
};
// Строка кода с полем вместо «¤».
function slotLine(tpl, input) {
  const [a, b] = tpl.split('¤');
  return <><RxLine t={a} />{input}<RxLine t={b || ''} /></>;
}
// Окно App.css (короткое).
function RxCss({ css }) {
  const lines = String(css).split('\n').map((l) => l.replace(/;\s*/g, '; ').trim());
  return (
    <div className="rx-vs r3-css" translate="no">
      <div className="rx-vs-tabs"><span className="rx-vs-tab is-on"><em className="rx-ext is-css" />App.css</span></div>
      <div className="rx-vs-code">
        {lines.map((l, i) => {
          const m = l.match(/^([^{]+)\{(.*)\}$/);
          return (
            <div key={i} className="rx-ln"><span className="rx-no">{i + 1}</span>
              <span className="rx-src r3-css-l">{m ? <><span className="r3-c-sel">{m[1].trim()}</span> {'{'} {m[2].trim().split(/;\s*/).filter(Boolean).map((d, k) => { const [pp, ...vv] = d.split(':'); return <React.Fragment key={k}><span className="r3-c-pr">{pp.trim()}</span>: <span className="r3-c-v">{vv.join(':').trim()}</span>; </React.Fragment>; })}{'}'}</> : l}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
// Слова на чужом языке — кнопками: нажатие ставит слово туда, где курсор (у ученика может не быть такой раскладки).
let rxLastIn = null;
const rxPutWord = (w) => {
  const a = document.activeElement;
  const el = a && a.matches && a.matches('.rx-in') ? a : rxLastIn && rxLastIn.isConnected ? rxLastIn : document.querySelector('.stage-content .rx-in:not([disabled])');
  if (!el || el.disabled) return;
  el.focus();
  const i = typeof el.selectionStart === 'number' ? el.selectionStart : el.value.length, j = typeof el.selectionEnd === 'number' ? el.selectionEnd : i;
  el.setRangeText(w, i, j, 'end');
  el.dispatchEvent(new Event('input', { bubbles: true }));
};
function RxWords({ label, words, can }) {
  const pick = usePick();
  useEffect(() => { const h = (e) => { if (e.target && e.target.matches && e.target.matches('.rx-in')) rxLastIn = e.target; }; document.addEventListener('focusin', h); return () => document.removeEventListener('focusin', h); }, []);
  const keep = (e) => e.preventDefault();
  return (
    <div className="rx-words"><span>{pick(label)}</span>{words.map((w) => <button key={w} type="button" className="rx-notr" translate="no" data-word={w} disabled={!can} onPointerDown={keep} onMouseDown={keep} onClick={() => { sfx('type', true); rxPutWord(w); }}>{w}</button>)}</div>
  );
}
// Образец ответа на третьей ступени подсказки (Уроки 3 и 4).
const RxSample = ({ T, off, lines }) => (T.lad.lv >= 3 && !off ? <span className="r5-sample" translate="no">{lines.map((t, i) => <RxLine key={i} t={t} />)}</span> : null);
const SaveBtn = ({ can, onSave, label }) => {
  const pick = usePick();
  return (
    <div className="r3-save">
      <button type="button" data-v="save" className="kz-btn r3-savebtn" disabled={!can} onClick={onSave}>{pick(label || UI.save)}</button>
      <span className="r3-kbd"><kbd>Ctrl</kbd> + <kbd>S</kbd></span>
    </div>
  );
};
const useCtrlS = (on, f) => {
  useEffect(() => {
    if (!on) return undefined;
    const h = (e) => { if ((e.ctrlKey || e.metaKey) && (e.key === 's' || e.key === 'S' || e.code === 'KeyS')) { e.preventDefault(); f(); } };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  });
};


// Строка задания экранов предсказания (QA 18.12.2026): лампочка до ответа показывает
// наводящий вопрос экрана (tip) в панели «Maslahat», а не только говорит его.
// Пока есть свой разбор (hint) — он главнее; после ответа (off) подсказки нет.
function KzAskP({ tip, off, hint, err, ...rest }) {
  const n = useHintPulse();
  const n0 = useRef(n);
  const [show, setShow] = useState(false);
  useEffect(() => { if (n !== n0.current && !off) setShow(true); }, [n]);
  useEffect(() => { if (hint || off) setShow(false); }, [hint, off]);
  // Повторное нажатие лампочки открывает панель снова: невидимый хвост через раз
  // меняет текст, иначе панель не узнает, что её зовут (как zwOdd в уроках JS).
  const z = n % 2 ? '\u200B' : '';
  const t = !hint && !off && show && tip ? (z ? { uz: tip.uz + z, ru: tip.ru + z, en: tip.en + z } : tip) : null;
  return <KzAsk {...rest} hint={hint || t} err={hint ? err : false} />;
}
