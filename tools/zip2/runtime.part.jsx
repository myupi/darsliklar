// ── ZIP v2: СТИЛИ, СОБЫТИЯ, КОРЕНЬ (tools/zip2/build.mjs) ──────────────────────────────────────────────────
// Каждый селектор стилей урока начинается с [data-lesson-root] (контракт 3.4): корень урока (.lesson-root) — сам
// элемент с этим атрибутом; html, body и :root — тоже он. @keyframes и @font-face не трогаются.
function zipScopeSel(sel) {
  return sel.split(',').map((s0) => {
    const s = s0.trim();
    if (!s) return s;
    if (/^\[data-lesson-root\]/.test(s)) return s;
    if (/^(from|to|\d+(\.\d+)?%)$/.test(s)) return s;
    const m = s.match(/^(html|body|:root)\b(.*)$/);
    if (m) return '[data-lesson-root]' + m[2];
    if (/^\.lesson-root\b/.test(s)) return '[data-lesson-root]' + s;
    return '[data-lesson-root] ' + s;
  }).join(', ');
}
const _zipCssCache = new Map();
function zipScopeCss(css) {
  const src = String(css == null ? '' : css);
  if (_zipCssCache.has(src)) return _zipCssCache.get(src);
  const noComments = src.replace(/\/\*[\s\S]*?\*\//g, '');
  let out = '';
  let i = 0;
  const stack = [];   // 'rule' | 'group' | 'raw'
  let buf = '';
  while (i < noComments.length) {
    const c = noComments[i];
    if (c === '{') {
      const head = buf.trim();
      const top = stack[stack.length - 1];
      if (top === 'raw' || top === 'rule') { out += buf + '{'; stack.push(top === 'raw' ? 'raw' : 'rule'); }
      else if (/^@(media|supports|container|layer)\b/.test(head)) { out += buf + '{'; stack.push('group'); }
      else if (/^@/.test(head)) { out += buf + '{'; stack.push('raw'); }
      else { out += buf.slice(0, buf.length - buf.trimStart().length) + zipScopeSel(head) + ' {'; stack.push('rule'); }
      buf = '';
    } else if (c === '}') { out += buf + '}'; buf = ''; stack.pop(); }
    else if (c === ';' && (!stack.length || stack[stack.length - 1] === 'group')) { out += buf + ';'; buf = ''; }
    else buf += c;
    i += 1;
  }
  out += buf;
  _zipCssCache.set(src, out);
  return out;
}

// События урока (контракт 6): screen_view, screen_done, attempt, audio_error. onEvent и номер экрана ставит корень.
// Экран с проверкой (scored в lesson.analytics.json) — одно задание: журнал урока пишет один ответ на экран.
let ZIP_EVT = null;
let ZIP_CUR = -1;
const ZIP_ROWS = {};
const zipSend = (e) => { try { if (typeof ZIP_EVT === 'function') ZIP_EVT(e); } catch (err) { /* доставка — дело платформы */ } };
const zipScreen = (i) => (typeof ZIP_SCREENS !== 'undefined' && ZIP_SCREENS[i]) || { screenIdx: i, screenId: 's' + i, screenType: 'screen', scored: false, itemsTotal: 0 };
const zipCtx = (i) => { const s = zipScreen(i); return { screenIdx: s.screenIdx, screenId: s.screenId, screenType: s.screenType }; };
function zipDone(i) {
  const s = zipScreen(i);
  const row = ZIP_ROWS[i];
  if (!s.scored) return { firstTry: null, attempts: null, attemptsTracked: false, itemsTotal: 0, itemsFirstTry: 0 };
  const first = row ? (typeof row.firstTry === 'boolean' ? row.firstTry : row.correct === true && Number(row.attempts || 1) === 1 && !Number(row.hints || 0)) : null;
  return { firstTry: row ? first : null, attempts: row && Number(row.attempts) > 0 ? Number(row.attempts) : row ? 1 : null,
    attemptsTracked: !!row, itemsTotal: s.itemsTotal || 1, itemsFirstTry: row && first ? 1 : 0 };
}
function useZipScreenEvents(i) {
  const prev = useRef(-1);
  useEffect(() => {
    if (prev.current >= 0 && prev.current !== i) zipSend(Object.assign({ type: 'screen_done' }, zipCtx(prev.current), zipDone(prev.current)));
    prev.current = i;
    ZIP_CUR = i;
    zipSend(Object.assign({ type: 'screen_view' }, zipCtx(i)));
  }, [i]);
}
function zipAttempt(row) {
  if (!row || ZIP_CUR < 0) return;
  let at = ZIP_CUR;
  if (row.screenId != null && typeof ZIP_SCREENS !== 'undefined') { const k = ZIP_SCREENS.findIndex((s) => s.screenId === String(row.screenId)); if (k >= 0) at = k; }
  ZIP_ROWS[at] = row;
  const value = row.type ? String(row.type) : '';
  zipSend(Object.assign({ type: 'attempt' }, zipCtx(at), {
    itemIdx: 0, value: value.slice(0, 500), correct: row.correct === true ? true : row.correct === false ? false : null,
    attemptNo: Number(row.attempts) > 0 ? Number(row.attempts) : 1
  }));
}
function zipAudioError(reason) {
  if (ZIP_CUR < 0) return;
  zipSend(Object.assign({ type: 'audio_error' }, zipCtx(ZIP_CUR), { segmentId: null, reason: String(reason) }));
}

// Корень урока ZIP: пропсы платформы (lang, studentName, onEvent, onFinished, initialScreenIdx) → урок.
function ZipLesson(props) {
  ZIP_EVT = props.onEvent;
  const n = Number(props.initialScreenIdx);
  const startAt = Number.isFinite(n) && props.initialScreenIdx !== null && props.initialScreenIdx !== undefined ? n : props.startAt;
  return <><__ROOT__ {...props} startAt={startAt} ttsApiBase="" /><ZipVoiceHost /></>;
}
