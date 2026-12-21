// ── ОЗВУЧКА ZIP v2: ЗАПИСИ ПЛАТФОРМЫ (tools/zip2/build.mjs) ─────────────────────────────────────────────────
// Урок не обращается к сервису и не говорит голосом браузера: все фразы — в LESSON_AUDIO, звук даёт useAudio
// платформы. speak(text) находит запись по чистому тексту реплики (SPEECH_INDEX[язык]); реплика из частей
// (U+2060) — части подряд; записи нет — реплика «проживается» по времени, текст остаётся на экране.
// Очереди useAudio — постоянные (контракт 4.3, разбор платформы 10.12.2026): на каждую фразу своя очередь Q_pNNNN
// вне компонентов и свой маленький компонент VS_pNNNN; движок монтирует компонент нужной фразы (ZipVoiceHost),
// фразы реплики — по очереди, следующая — когда прежняя закончилась.
const AudioCtx = createContext(null);
const useAudio = () => useContext(AudioCtx);
const AudioProvider = AudioCtx.Provider;

function zipSentences(t) {
  return String(t).replace(/([.!?…]["»”)]*)\s+(?=\S)/g, '$1\u0004').split('\u0004').map((x) => x.trim()).filter(Boolean);
}
// Запись по чистому тексту; не нашлась — тот же текст после spokenHtml (в склеенной реплике «⁠p» правило
// названий тегов не срабатывает), затем фраза до двоеточия (после него — подставленное значение).
function zipFind(idx, part, lang) {
  const c0 = sanitizeForTts(part, lang);
  // «p qoidasi…» после похвалы: правило названий тегов не сработало — запись начинается с «P».
  const tries = [c0, c0 ? c0.charAt(0).toUpperCase() + c0.slice(1) : c0];
  if (typeof spokenHtml === 'function') { try { tries.push(sanitizeForTts(spokenHtml(part, lang), lang)); } catch (e) { /* no-op */ } }
  for (const c of tries) if (c && idx[c]) return idx[c];
  return null;
}
function zipSpeechIds(text, lang) {
  const all = typeof SPEECH_INDEX !== 'undefined' ? SPEECH_INDEX : null;
  const idx = (all && all[lang]) || {};
  const ids = [];
  // U+200B — невидимый хвост повторного разбора ошибки (zwN, zwOdd): записи его не содержат (21.12.2026).
  String(text || '').replace(/[\u200B\uFEFF]/g, '').split('⁠').forEach((part) => {
    if (!sanitizeForTts(part, lang)) return;
    const whole = zipFind(idx, part, lang);
    if (whole) { ids.push(whole); return; }
    // Целой записи нет (в фразе подставлено слово или число) — звучат её записанные предложения.
    let base = sanitizeForTts(part, lang);
    if (typeof spokenHtml === 'function') { try { base = sanitizeForTts(spokenHtml(part, lang), lang) || base; } catch (e) { /* no-op */ } }
    zipSentences(base).forEach((x) => {
      const id = idx[x] || (x.indexOf(':') > 0 ? idx[x.slice(0, x.lastIndexOf(':')).trim() + '.'] : null);
      if (id) ids.push(id);
    });
  });
  return ids;
}

// Общая полка голоса: какая фраза звучит сейчас (cur), и кто слушает её состояние (onState — движок урока).
const ZIP_VOICE = { cur: null, n: 0, subs: new Set(), api: null, onState: null };
function zipVoiceSet(cur) { ZIP_VOICE.cur = cur; ZIP_VOICE.subs.forEach((f) => f()); }
function ZipVoiceHost() {
  const [, force] = useState(0);
  useEffect(() => {
    const f = () => force((x) => x + 1);
    ZIP_VOICE.subs.add(f);
    return () => { ZIP_VOICE.subs.delete(f); };
  }, []);
  const cur = ZIP_VOICE.cur;
  const Comp = cur && typeof VOICE_SPEAKERS !== 'undefined' ? VOICE_SPEAKERS[cur.id] : null;
  return Comp ? <Comp key={cur.key} /> : null;
}
// Зовётся в каждом VS_pNNNN: передаёт движку, играет ли фраза, закончилась ли, была ли ошибка.
function zipVoice(a) {
  const key = ZIP_VOICE.cur ? ZIP_VOICE.cur.key : 0;
  const playing = !!(a && (a.isPlaying || a.playing));
  const done = !!(a && a.waitingFor && a.waitingFor.type === 'finished');
  const err = (a && a.error) || null;
  ZIP_VOICE.api = a;
  useEffect(() => { if (ZIP_VOICE.onState) ZIP_VOICE.onState(key, { playing, done, err }); }, [key, playing, done, err]);
  return null;
}

function useAudioEngine(ttsApiBase, lang) {
  const [muted, setMuted] = useState(false);
  const mutedRef = useRef(false);
  mutedRef.current = muted;
  const [playing, setPlaying] = useState(false);
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);
  const [gestured, setGestured] = useState(false);
  const [replayNonce, setReplayNonce] = useState(0);
  const pending = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const h = () => setGestured(true);
    window.addEventListener('pointerdown', h, { once: true, capture: true });
    window.addEventListener('keydown', h, { once: true, capture: true });
    return () => { window.removeEventListener('pointerdown', h, { capture: true }); window.removeEventListener('keydown', h, { capture: true }); };
  }, []);

  const settle = useCallback(() => {
    const p = pending.current;
    if (!p) return;
    if (pausedRef.current) { clearTimeout(p.timer); p.timer = setTimeout(settle, 300); return; }
    clearTimeout(p.timer);
    clearTimeout(p.grace);
    pending.current = null;
    zipVoiceSet(null);
    setPlaying(false);
    p.resolve();
  }, []);

  // Фраза номер p.i реплики: новый ключ — новый компонент, платформа играет очередь заново.
  const mount = useCallback((p) => {
    ZIP_VOICE.n += 1;
    p.key = ZIP_VOICE.n;
    p.itemStarted = false;
    zipVoiceSet({ id: p.ids[p.i], key: p.key });
  }, []);
  const advance = useCallback((p) => {
    clearTimeout(p.grace);
    p.i += 1;
    if (p.i < p.ids.length) mount(p); else settle();
  }, [mount, settle]);

  useEffect(() => {
    ZIP_VOICE.onState = (key, s) => {
      const p = pending.current;
      if (!p || p.key !== key) return;
      if (s.err) { zipAudioError(s.err); advance(p); return; }
      if (s.playing) { clearTimeout(p.grace); p.itemStarted = true; p.started = true; setPlaying(true); return; }
      if (s.done && p.itemStarted) { advance(p); return; }
      // Перестала играть: с запасом, вдруг между сегментами пауза.
      if (p.itemStarted) { clearTimeout(p.grace); p.grace = setTimeout(() => { if (pending.current === p && p.key === key) advance(p); }, 250); }
    };
    return () => { ZIP_VOICE.onState = null; };
  }, [advance]);

  const speak = useCallback((text) => {
    const clean = sanitizeForTts(String(text || '').replace(/⁠/g, ''), lang);
    if (!clean) return Promise.resolve();
    if (pending.current) settle();
    const ids = zipSpeechIds(text, lang);
    const est = estimateMs(clean);
    return new Promise((resolve) => {
      const p = { resolve, started: false, itemStarted: false, timer: null, grace: null, ids, i: 0, key: 0 };
      pending.current = p;
      // Звук не начался за 8 с (нет записи, звук запрещён до касания) — реплика проживается по времени чтения.
      p.timer = setTimeout(() => { if (pending.current === p && !p.started) settle(); }, ids.length && !mutedRef.current ? Math.max(est, 8000) : est);
      if (ids.length && !pausedRef.current) mount(p);
    });
  }, [lang, settle, mount]);

  const stop = useCallback(() => {
    zipVoiceSet(null);
    settle();
  }, [settle]);
  const abort = useCallback(() => {
    const p = pending.current;
    if (p) { clearTimeout(p.timer); clearTimeout(p.grace); }
    pending.current = null;
    zipVoiceSet(null);
    pausedRef.current = false; setPaused(false); setPlaying(false);
  }, []);
  const toggle = useCallback(() => {
    const next = !pausedRef.current;
    pausedRef.current = next;
    setPaused(next);
    const p = pending.current;
    if (next) { zipVoiceSet(null); setPlaying(false); if (p) { p.started = false; clearTimeout(p.grace); } }
    else if (p && p.ids.length && p.i < p.ids.length) mount(p);
  }, [mount]);
  const toggleMute = useCallback(() => {
    setMuted((m) => { setSoundOff(!m); return !m; });
    try { if (ZIP_VOICE.api && ZIP_VOICE.api.toggleMute) ZIP_VOICE.api.toggleMute(); } catch (e) { /* no-op */ }
  }, []);
  const replay = useCallback(() => setReplayNonce((n) => n + 1), []);
  const unlock = useCallback(() => { resumeSfx(); }, []);
  const warm = useCallback(() => {}, []);   // записи заранее готовит платформа
  useEffect(() => () => stop(), [stop]);
  return { speak, stop, abort, unlock, toggle, toggleMute, replay, warm, paused, replayNonce, on: !muted, muted, gestured, playing, failed: false };
}

