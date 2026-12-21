// ── ОЗВУЧКА ZIP v2: ГОТОВЫЕ ФРАЗЫ LESSON_AUDIO (контракт Junior ZIP v2, 03.12.2026) ─────────────────
// Урок не ходит в сеть и не говорит голосом браузера: каждая реплика — фраза из LESSON_AUDIO (в конце файла),
// звук даёт платформа (useAudio из '@lesson/runtime'). Очереди — постоянные значения вне компонентов, у каждой
// фразы своя (ZQ_<id>) и свой маленький компонент ZIP_SAYERS[id], который один раз вызывает useAudio со своей
// очередью — так speechId виден проверке CRM заранее. speak(text) находит фразы по тексту реплики
// (ZIP_INDEX[язык]: чистый текст → id; склейку похвалы и разбора — по кускам) и по очереди «ставит» их
// компоненты. Фразы нет (в тексте слово ученика), звук выключен или не начался — реплика «проживается»
// по времени чтения. Движок отдаёт тот же набор, что прежний: экраны урока не меняются.
const AudioCtx = createContext(null);
const useKodiAudio = () => useContext(AudioCtx);
const AudioProvider = AudioCtx.Provider;
let ZIP_TEL_NOW = null;   // телеметрия открытого урока (ставит корень) — для audio_error и hint
function zipIdsOf(clean, lang) {
  const idx = (typeof ZIP_INDEX !== 'undefined' && (ZIP_INDEX[lang] || ZIP_INDEX.uz)) || {};
  if (idx[clean]) return [idx[clean]];
  const keys = Object.keys(idx);
  const ids = [];
  let rest = clean;
  while (rest) {
    let best = null;
    for (let i = 0; i < keys.length; i += 1) {
      const c = keys[i];
      if (rest.indexOf(c) === 0 && (rest.length === c.length || rest.charAt(c.length) === ' ') && (!best || c.length > best.length)) best = c;
    }
    if (!best) return null;
    ids.push(idx[best]);
    rest = rest.slice(best.length).trim();
  }
  return ids.length ? ids : null;
}
// Состояние одной фразы. Начало — когда платформа заиграла (если на старте ещё играла прошлая фраза —
// сначала ждём тишины), конец — waitingFor { type: 'finished' }, ошибка или тишина после начала.
function useZipSay(a, p) {
  const pr = useRef(p);
  pr.current = p;
  const phase = useRef('init');
  const ended = useRef(false);
  const end = (why) => { if (ended.current) return; ended.current = true; pr.current.onEnd(why); };
  const isPlaying = !!(a && (a.isPlaying || a.playing));
  useEffect(() => {
    if (ended.current) return undefined;
    if (phase.current === 'init') { phase.current = isPlaying ? 'drain' : 'ready'; return undefined; }
    if (phase.current === 'drain') { if (!isPlaying) phase.current = 'ready'; return undefined; }
    if (phase.current === 'ready' && isPlaying) { phase.current = 'playing'; pr.current.onStart(); return undefined; }
    if (phase.current === 'playing' && !isPlaying) {
      const t = setTimeout(() => end('stopped'), 350);
      return () => clearTimeout(t);
    }
    return undefined;
  }, [isPlaying]);   // eslint-disable-line react-hooks/exhaustive-deps
  const wf = a && a.waitingFor ? a.waitingFor.type : null;
  useEffect(() => { if (wf === 'finished') end('finished'); }, [wf]);   // eslint-disable-line react-hooks/exhaustive-deps
  const err = a ? a.error : null;
  useEffect(() => { if (err) { pr.current.onError(err); end('error'); } }, [err]);   // eslint-disable-line react-hooks/exhaustive-deps
  return null;
}
function useAudioEngine(ttsApiBase, lang) {
  const [muted, setMuted] = useState(false);
  const mutedRef = useRef(false);
  mutedRef.current = muted;
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [gestured, setGestured] = useState(false);
  const [replayNonce, setReplayNonce] = useState(0);
  const [cur, setCur] = useState(null);   // { id, n } — фраза, чей компонент сейчас стоит
  const pending = useRef(null);
  const nRef = useRef(0);
  const clearT = (p) => { p.timers.forEach(clearTimeout); p.timers = []; };
  const settle = useCallback((p0) => {
    const p = p0 || pending.current;
    if (!p || pending.current !== p) return;
    if (pausedRef.current) { p.timers.push(setTimeout(() => settle(p), 300)); return; }
    clearT(p);
    pending.current = null;
    setCur(null);
    setPlaying(false);
    p.resolve();
  }, []);
  const mount = useCallback((p) => {
    nRef.current += 1;
    p.n = nRef.current;
    p.started = false;
    setCur({ id: p.ids[p.k], n: p.n });
    // Не заиграла за время чтения (+2 с) — реплика «проживается» молча, урок не стоит (контракт, 4.5).
    p.timers.push(setTimeout(() => { if (pending.current === p && !p.started) settle(p); }, p.est + 2000));
  }, [settle]);
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const h = () => {
      setGestured(true);
      // Первое касание: фраза, которая так и не заиграла (браузер не дал звук), — заново.
      const p = pending.current;
      if (p && p.ids && !p.started && !mutedRef.current && !pausedRef.current) { clearT(p); mount(p); }
    };
    window.addEventListener('pointerdown', h, { once: true, capture: true });
    window.addEventListener('keydown', h, { once: true, capture: true });
    return () => { window.removeEventListener('pointerdown', h, { capture: true }); window.removeEventListener('keydown', h, { capture: true }); };
  }, [mount]);
  const onStart = useCallback((n) => {
    const p = pending.current;
    if (!p || p.n !== n) return;
    p.started = true;
    setPlaying(true);
    clearT(p);
    p.timers.push(setTimeout(() => settle(p), p.est * 2 + 8000));   // поток умер молча — не висим
  }, [settle]);
  const onEnd = useCallback((n) => {
    const p = pending.current;
    if (!p || p.n !== n) return;
    clearT(p);
    p.k += 1;
    if (p.k < p.ids.length) mount(p); else settle(p);
  }, [mount, settle]);
  const onError = useCallback((id, err) => {
    const t = ZIP_TEL_NOW;
    if (t) t.audioError(id, err);
  }, []);
  const speak = useCallback((text) => {
    const clean = sanitizeForTts(text, lang);
    if (!clean) return Promise.resolve();
    if (pending.current) settle(pending.current);
    const ids = zipIdsOf(clean, lang);
    if (!ids) { try { console.warn('[zip] LESSON_AUDIO: такой фразы нет — без звука: ' + clean); } catch (e) { /* no-op */ } }
    const est = estimateMs(clean);
    return new Promise((resolve) => {
      const p = { resolve, ids, k: 0, n: 0, started: false, timers: [], est };
      pending.current = p;
      if (!ids || mutedRef.current) { p.timers.push(setTimeout(() => settle(p), est)); return; }
      mount(p);
    });
  }, [lang, settle, mount]);
  const stop = useCallback(() => { if (pending.current) settle(pending.current); setCur(null); }, [settle]);
  const abort = useCallback(() => {
    const p = pending.current;
    if (p) clearT(p);
    pending.current = null;
    setCur(null);
    pausedRef.current = false; setPaused(false); setPlaying(false);
  }, []);
  const toggle = useCallback(() => {
    const next = !pausedRef.current;
    pausedRef.current = next;
    setPaused(next);
    const p = pending.current;
    if (next) { setPlaying(false); if (p) { clearT(p); setCur(null); } }
    else if (p && p.ids && !mutedRef.current) { clearT(p); mount(p); }   // продолжить — фраза с начала
    else if (p) p.timers.push(setTimeout(() => settle(p), 300));
  }, [mount, settle]);
  const toggleMute = useCallback(() => {
    const next = !mutedRef.current;
    mutedRef.current = next;
    setMuted(next);
    setSoundOff(next);
    const p = pending.current;
    if (!p) return;
    clearT(p);
    if (next) { setCur(null); setPlaying(false); p.timers.push(setTimeout(() => settle(p), p.est)); }
    else if (p.ids) mount(p);
  }, [mount, settle]);
  const replay = useCallback(() => setReplayNonce((n) => n + 1), []);
  const unlock = useCallback(() => { resumeSfx(); }, []);
  const warm = useCallback(() => {}, []);   // записи заранее готовит платформа
  useEffect(() => () => { const p = pending.current; if (p) clearT(p); }, []);
  const Say = cur && !paused && !muted ? ZIP_SAYERS[cur.id] : null;
  const n = cur ? cur.n : 0;
  const id = cur ? cur.id : null;
  const voiceEl = Say ? React.createElement(Say, { key: n, onStart: () => onStart(n), onEnd: () => onEnd(n), onError: (e) => onError(id, e) }) : null;
  return { speak, stop, abort, unlock, toggle, toggleMute, replay, warm, paused, replayNonce, on: !muted, muted, gestured, playing, failed: false, voiceEl };
}

// ── СОБЫТИЯ ZIP v2 (onEvent) И ОТВЕТ v2 (analytics.custom.lessonData) ────────────────────────────────
// screen_view — экран показан (и при возврате), screen_done — ученик идёт дальше, hint — подсказка лампочки,
// audio_error — фраза не прозвучала. Момент каждой проверки урок не отдаёт наружу, поэтому attempt не шлётся:
// screen_done и ответ v2 — с attemptsTracked: false (так велит контракт, раздел 6); firstTry, solved и подсказки
// в ответе v2 — из журнала ответов самого урока.
function zipMakeTel(send) {
  const rows = ZIP_SCREENS.map((s) => Object.assign({}, s, { hints: 0, ms: 0, seen: false }));
  let current = -1;
  let since = Date.now();
  const ctx = (r) => ({ screenIdx: r.screenIdx, screenId: r.screenId, screenType: r.screenType });
  const tick = () => { if (current >= 0 && rows[current]) rows[current].ms += Date.now() - since; since = Date.now(); };
  return {
    view(i) {
      if (current === i || !rows[i]) return;
      tick(); current = i;
      rows[i].seen = true;
      send(Object.assign({ type: 'screen_view' }, ctx(rows[i])));
    },
    hint(kind) {
      const r = rows[current];
      if (!r) return;
      r.hints += 1;
      send(Object.assign({ type: 'hint' }, ctx(r), { itemIdx: 0, kind: String(kind || 'hint') }));
    },
    audioError(id, reason) {
      const r = rows[current] || rows[0];
      send({ type: 'audio_error', screenIdx: r.screenIdx, segmentId: id || null, reason: String(reason || 'unknown').slice(0, 200) });
    },
    done(i) {
      const r = rows[i];
      if (!r) return;
      tick();
      send(Object.assign({ type: 'screen_done' }, ctx(r), r.scored
        ? { firstTry: null, attempts: null, attemptsTracked: false, itemsTotal: r.itemsTotal, itemsFirstTry: null }
        : { firstTry: null, attempts: 0, itemsTotal: 0, itemsFirstTry: 0 }));
    },
    snap() { tick(); return rows.map((r) => Object.assign({}, r)); }
  };
}
function useZipTel(onEvent, i) {
  const ev = useRef(onEvent);
  ev.current = onEvent;
  const tel = useMemo(() => zipMakeTel((e) => { try { if (typeof ev.current === 'function') ev.current(e); } catch (x) { /* доставкой занимается платформа */ } }), []);
  useEffect(() => { ZIP_TEL_NOW = tel; tel.view(i); }, [i, tel]);
  useEffect(() => () => { if (ZIP_TEL_NOW === tel) ZIP_TEL_NOW = null; }, [tel]);
  return tel;
}
const zipHint = (kind) => { const t = ZIP_TEL_NOW; if (t) t.hint(kind); };
function zipLessonData(rows, answers, durationSec) {
  const by = {};
  (answers || []).forEach((a) => { if (a && a.screenId) by[a.screenId] = a; });
  const list = rows.filter((r) => r.scored).map((r) => {
    const a = by[r.screenId] || null;
    const ft = a && typeof a.firstTry === 'boolean' ? a.firstTry : null;
    return {
      screenIdx: r.screenIdx, screenId: r.screenId, screenType: r.screenType, scored: true,
      attemptsTracked: false, attempts: [],
      itemsTotal: r.itemsTotal, itemsFirstTry: ft ? r.itemsTotal : 0, firstTry: ft, solved: !!(a && a.correct),
      hints: Math.max(r.hints, a && typeof a.hints === 'number' ? a.hints : 0), timeOnScreenMs: r.ms
    };
  });
  return {
    schemaVersion: 2, lessonId: META.lessonId, durationSec: Math.max(0, Math.round(durationSec || 0)),
    screensTotal: rows.length, screensSeen: rows.filter((r) => r.seen).length,
    firstTryStats: { total: list.length, firstTryCorrect: list.filter((a) => a.firstTry === true).length },
    answers: list
  };
}

