// ЭМУЛЯЦИЯ ПЛАТФОРМЫ для тестов (вид «тест», файлы NNtK-*.jsx; 13.11.2026).
// На платформе тест — один вопрос в формате CRM «JSX savol / test»: кнопку «Tekshirish» внизу держит платформа,
// тест получает { lang, mode, initialAnswer, onReady, registerCheck, onSubmit } и своей кнопки не рисует.
// Здесь — то же: полоса снизу с «Tekshirish» (открыта, когда тест сказал onReady(true)), после проверки — «Keyingisi».
// «Keyingisi» отдаёт результат вопроса в журнал как завершение (onFinished плеера) — ровно один раз.
import React, { useCallback, useEffect, useRef, useState } from 'react';

const UI = {
  uz: { check: 'Tekshirish', next: 'Keyingisi' },
  ru: { check: 'Проверить', next: 'Дальше' },
  en: { check: 'Check', next: 'Next' },
};

// bar = false (просмотрщик: «Кнопка платформы — Нет», ?bar=0) — тест как есть, без полосы.
// lms (?lms=…, 01.12.2026) — страница ученика go.junior-it.uz, где тесты сжимались до 240 px и прятали варианты:
//   flow  — шапка платформы («Ortga», полоса, таймер), тест в потоке страницы без --aq-h, кнопка прибита к низу окна;
//   frame — то же, но тест в iframe, высоту которого платформа подгоняет под его содержимое;
//   inner — сам тест внутри такого iframe (связь с кнопкой — postMessage).
export default function QuizShell({ Lesson, lang, onFinished, bar = true, lms = '' }) {
  if (lms === 'inner') return <LmsInner Lesson={Lesson} lang={lang} />;
  if (lms === 'flow' || lms === 'frame') return <LmsPage Lesson={Lesson} lang={lang} onFinished={onFinished} frame={lms === 'frame'} />;
  return <QuizShellStd Lesson={Lesson} lang={lang} onFinished={onFinished} bar={bar} />;
}

function LmsInner({ Lesson, lang }) {
  const checkRef = useRef(null);
  useEffect(() => {
    const on = (e) => { if (e.data === 'lms-check' && checkRef.current) checkRef.current(); };
    window.addEventListener('message', on);
    return () => window.removeEventListener('message', on);
  }, []);
  const post = (m) => { if (window.parent !== window) window.parent.postMessage(m, '*'); };
  return <Lesson lang={lang} mode="answer" onReady={(v) => post({ lms: 'ready', v: !!v })} registerCheck={(f) => { checkRef.current = f; }} onSubmit={(p) => post({ lms: 'result', p: { correct: !!(p && p.correct) } })} />;
}

function LmsPage({ Lesson, lang, onFinished, frame }) {
  const U = UI[lang] || UI.uz;
  const [ready, setReady] = useState(false);
  const [result, setResult] = useState(null);
  const checkRef = useRef(null);
  const ifr = useRef(null);
  const [fh, setFh] = useState(150);
  const done = useRef(false);
  useEffect(() => {
    if (!frame) return undefined;
    const on = (e) => { const d = e.data; if (d && d.lms === 'ready') setReady(d.v); if (d && d.lms === 'result') setResult(d.p); };
    window.addEventListener('message', on);
    let ro = null;
    const f = ifr.current;
    const hook = () => {
      const doc = f.contentDocument; if (!doc || !doc.body) return;
      const fit = () => setFh(Math.ceil(doc.documentElement.scrollHeight));
      if (ro) ro.disconnect();
      ro = new ResizeObserver(fit); ro.observe(doc.body); ro.observe(doc.documentElement); fit();
    };
    f.addEventListener('load', hook);
    if (f.contentDocument && f.contentDocument.readyState === 'complete' && f.contentDocument.body && f.contentDocument.body.childElementCount) hook();
    const poll = setInterval(() => { if (!ro && f.contentDocument && f.contentDocument.body && f.contentDocument.querySelector('#root > *')) hook(); }, 300);
    return () => { clearInterval(poll); window.removeEventListener('message', on); f.removeEventListener('load', hook); if (ro) ro.disconnect(); };
  }, [frame]);
  const check = () => { if (frame) { ifr.current.contentWindow.postMessage('lms-check', '*'); } else if (checkRef.current) checkRef.current(); };
  const next = () => { if (done.current || !result) return; done.current = true; onFinished({ correct: !!result.correct, test: { score: result.correct ? 1 : 0, max: 1 } }); };
  const src = (() => { const u = new URL(window.location.href); u.searchParams.set('lms', 'inner'); return u.pathname + u.search; })();
  const btn = { width: '100%', minHeight: 52, border: 0, borderRadius: 14, font: 'inherit', fontSize: 17, fontWeight: 700, cursor: 'pointer' };
  const bad = result && !result.correct;
  return (
    <div className="lms-page" style={{ minHeight: '100vh', background: '#F7F8FA', paddingBottom: result ? 170 : 96, fontFamily: 'Inter, "Segoe UI", Roboto, system-ui, sans-serif' }}>
      <div className="lms-head" style={{ padding: '18px 16px 6px', background: '#F7F8FA' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 17, fontWeight: 600, color: '#1E1B39' }}><span>‹ Ortga</span><span>0 · 0</span></div>
        <div style={{ display: 'flex', gap: 4, marginTop: 22 }}>{[1, 1, 1, 1, 0, 0].map((x, i) => <span key={i} style={{ flex: 1, height: 8, borderRadius: 4, background: x ? '#FA4F28' : '#E6E8EC' }} />)}</div>
        <div style={{ textAlign: 'center', color: '#D7372C', fontWeight: 700, fontSize: 18, marginTop: 4 }}>6m : 56s</div>
      </div>
      {frame
        ? <iframe ref={ifr} title="test" src={src} style={{ display: 'block', width: '100%', height: fh, border: 0 }} />
        : <Lesson lang={lang} mode="answer" onReady={(v) => setReady(!!v)} registerCheck={(f) => { checkRef.current = f; }} onSubmit={(p) => setResult(p || {})} />}
      <div className="lms-bar" style={{ position: 'fixed', left: 0, right: 0, bottom: 0, padding: '14px 12px 18px', background: bad ? '#FFF1F1' : result ? '#EFFAF3' : '#fff', borderTop: '1px solid #E3E6EB', borderRadius: result ? '18px 18px 0 0' : 0 }}>
        {result ? <div style={{ fontWeight: 700, fontSize: 18, margin: '4px 6px 14px', color: '#1E1B39' }}>{bad ? 'Noto\'g\'ri javob' : 'To\'g\'ri javob'}</div> : null}
        {result
          ? <button type="button" className="lms-next" onClick={next} style={{ ...btn, background: '#FA4F28', color: '#fff' }}>{U.next}</button>
          : <button type="button" className="lms-check" disabled={!ready} onClick={check} style={ready ? { ...btn, background: '#FA4F28', color: '#fff' } : { ...btn, background: '#EAF6FD', color: '#5B6475', cursor: 'default' }}>{ready ? U.check : 'Javob kutilmoqda'}</button>}
      </div>
    </div>
  );
}

function QuizShellStd({ Lesson, lang, onFinished, bar }) {
  const U = UI[lang] || UI.uz;
  const [ready, setReady] = useState(false);
  const [result, setResult] = useState(null);
  const checkRef = useRef(null);
  const done = useRef(false);
  const registerCheck = useCallback((f) => { checkRef.current = f; }, []);
  const onReady = useCallback((v) => setReady(!!v), []);
  const onSubmit = useCallback((p) => setResult(p || {}), []);
  const next = () => {
    if (done.current || !result) return;
    done.current = true;
    onFinished({ correct: !!result.correct, questionText: result.questionText, studentAnswer: result.studentAnswer, correctAnswer: result.correctAnswer, meta: result.meta, test: { score: result.correct ? 1 : 0, max: 1 } });
  };
  const btn = { minHeight: 46, padding: '0 26px', border: 0, borderRadius: 12, font: 'inherit', fontSize: 16, fontWeight: 700, color: '#fff', cursor: 'pointer' };
  return (
    <div style={{ height: '100dvh', display: 'flex', flexDirection: 'column', overflow: 'hidden', fontFamily: 'Inter, "Segoe UI", Roboto, system-ui, sans-serif' }}>
      <div style={{ flex: '1 1 0', minHeight: 0, display: 'flex', flexDirection: 'column', background: '#F4F5F7', '--aq-h': '100%' }}>
        <Lesson lang={lang} mode="answer" onReady={onReady} registerCheck={registerCheck} onSubmit={onSubmit} />
      </div>
      {bar ? <div className="quiz-shell-bar" style={{ flex: 'none', background: '#fff', borderTop: '1px solid #DCE3EE' }}>
        <div style={{ display: 'flex', justifyContent: 'flex-end', maxWidth: 760, margin: '0 auto', padding: '12px 16px' }}>
          {result
            ? <button type="button" className="quiz-shell-next" onClick={next} style={{ ...btn, background: result.correct ? '#4CAF6A' : '#C62828', boxShadow: 'inset 0 -3px 0 rgba(0,0,0,.16)' }}>{U.next}</button>
            : <button type="button" className="quiz-shell-check" disabled={!ready} onClick={() => checkRef.current && checkRef.current()}
              style={ready ? { ...btn, background: '#FA4F28', boxShadow: 'inset 0 -3px 0 rgba(0,0,0,.18)' } : { ...btn, background: '#E9E7EF', color: '#A6A2B8', cursor: 'default' }}>{U.check}</button>}
        </div>
      </div> : null}
    </div>
  );
}
