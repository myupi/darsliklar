// Крючок части 2 курса JavaScript «угадай, что выведет код» (методический разбор 02.12.2026: крючок — действие ученика,
// а не показ). Код функции H2 строкой для поля h2Screen конфига частей (tools/qism/build.mjs).
//   Тексты — C.h2 (textBlock сборщика + partTexts части 2):
//     say[0] — вопрос до ответа, say[1] — после запуска (что вышло и о чём урок);
//     code — строки кода (массив или L3 массивов), opts — варианты (массив или L3; 'err' — «Ошибка»), a — верный,
//     right / wrong — первая фраза после ответа (угадал / не угадал).
//   Любой ответ засчитывается: после нажатия код выполняется, верный вариант зеленеет, выбранный неверный — жёлтый.
//   trace: true — уроки 2–5 (jsTrace, «Память»); false — урок 1 (jsRun, только консоль). calc — полоса «Расчёт» (уроки 4–5).
//   name — имя функции экрана (по умолчанию 'H2'), key — ключ текстов в C, записи useRec и screenId журнала (по умолчанию 'h2'):
//   так же строится угадайка внутри части (урок 4, часть 1: G7 с текстами C.g7 перед показом порядка действий, 02.12.2026).
export const h2Guess = ({ trace = true, calc = false, name = 'H2', key = 'h2' } = {}) => `function ${name}({ p }) {
  const pick = usePick();
  const c = C.${key};
  const log = useLog();
  const [rec, put] = useRec('${key}');
  const solved = !!(rec && rec.done);
  const [ch, setCh] = useState(solved ? rec.i : null);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.say[1].text : c.say[0].text, pose: solved ? 'point' : 'hello' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const code = Array.isArray(c.code) ? c.code : pick(c.code);
  const opts = Array.isArray(c.opts) ? c.opts : pick(c.opts);
${trace ? `  const tr = useMemo(() => (ch != null ? jsTrace(code) : null), [ch, code.join('|')]); // eslint-disable-line react-hooks/exhaustive-deps
  const A = useTraceAnim(tr, 0);
` : `  const A = useRunAnim(ch != null ? jsRun(code) : []);
`}  const tap = (i) => {
    if (!canTap || ch != null) return;
    sfx(i === c.a ? 'ok' : 'pop', true); setCh(i); put({ done: true, i: i });
    log({ screenId: '${key}', type: 'hook-guess', correct: i === c.a, firstTry: true, attempts: 1, hints: 0, depth: 0 });
    sayNow(joinL(i === c.a ? c.right : c.wrong, c.say[1].text), i === c.a ? 'smile' : 'wonder');
  };
  const lines = code.map((t, i) => jsL('l' + i, 0, t, { cls: ch != null ? execCls(A, i + 1) : '' }));
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="j1-sheet">
        <KzAsk text={c.ask} />
        <div className="kz-scene j1-scene j1-pair j1-predict">
          <div className="kz-col">
            <KzCode lines={lines} cls="kz-code-sm j1-js j1-num" />
${calc ? `            {ch != null && tr ? <JsCalc steps={lastCalc(code, tr, A.k)} /> : null}
` : ''}            <div className={'j1-opts' + (ch != null ? ' is-answered' : '')}>
              {opts.map((o, i) => (
                <button key={i} type="button" data-v={'o' + i} disabled={!canTap || ch != null} className={'j1-opt kz-a-drop' + (ch != null && i === c.a ? ' is-ok' : '') + (ch === i && i !== c.a ? ' is-bad' : '') + (o === 'err' ? ' is-err' : '')} onClick={() => tap(i)} translate="no">
                  {o === 'err' && UI.err ? pick(UI.err) : o}
                </button>
              ))}
            </div>
          </div>
          <div className="kz-col">${trace ? '<JsSide anim={tr ? A : null} mem={[]} items={[]} />' : '<JsOut anim={ch != null ? A : null} empty={UI.conEmpty} />'}</div>
        </div>
      </Sheet>
    </StageB>
  );
}
`;
