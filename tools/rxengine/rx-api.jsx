// =============================================================================
// API КУРСА REACT (с Урока 26 «Что такое API»): учебный сервер JSONPlaceholder внутри урока — настоящих запросов урок не
// шлёт (окно урока на платформе, iframe). Данные — rx-api-data.part.jsx (копия живых ответов 17.12.2026; подключать до
// этого файла). Ответ — как у сайта: users / posts / todos и по номеру, неизвестный адрес или номер — 404 и «{}»; текст —
// JSON.stringify(…, null, 2), тот же, что отдаёт сервер (сверено символ в символ). Время — как у живого (180–290 мс,
// 404 — дольше). Окно Chrome с адресной строкой и сырым JSON («Pretty-print» сверху, как в Chrome), вкладка Network.
// =============================================================================
const API_HOST = 'jsonplaceholder.typicode.com';
const API_MS = { '/users': 180, '/users/1': 210, '/users/2': 240, '/users/3': 230, '/posts': 290, '/posts/1': 250, '/todos': 260, '/todos/1': 220 };
const apiPath = (u) => {
  let s = String(u || '').trim().replace(/^https?:\/\//i, '');
  if (s.toLowerCase().indexOf(API_HOST) === 0) s = s.slice(API_HOST.length);
  s = '/' + s.replace(/^\/+/, '');
  return s.length > 1 ? s.replace(/\/+$/, '') : s;
};
// Добавленное на учебный сервер (с Урока 27, «Serverda yangi mehmon»): API_ADD.users — новые записи после копии.
// Настоящий JSONPlaceholder запись не сохраняет — это только учебный сервер урока; apiReset() — к копии.
const API_ADD = { users: [], posts: [], todos: [] };
const apiReset = () => { API_ADD.users = []; API_ADD.posts = []; API_ADD.todos = []; };
// Ответ сервера: { path, url, name, status, body, text, ms }.
function apiGet(u) {
  const path = apiPath(u);
  const m = /^\/(users|posts|todos)(?:\/(\d+))?$/.exec(path);
  let body = {}, status = 404;
  if (m) {
    const list = (m[1] === 'users' ? API_USERS : m[1] === 'posts' ? API_POSTS : API_TODOS).concat(API_ADD[m[1]]);
    if (m[2] == null) { body = list; status = 200; } else { const it = list.find((x) => x.id === +m[2]); if (it) { body = it; status = 200; } }
  }
  return { path, url: API_HOST + path, name: path.split('/').pop() || API_HOST, status, body, text: JSON.stringify(body, null, 2), ms: API_MS[path] || (status === 200 ? 220 : 340) };
}
// Запрос axios (с Урока 27): rxAxResp(метод, адрес) → { ms, status, name, full, text, lit } — lit — ответ строкой программы
// учебного JS: 2xx — { data, status, statusText, headers, config, request } (как у axios 1.22.0; statusText в Chrome по
// HTTP/2 — ''), 4xx — AxiosError «Request failed with status code 404». POST /users — 201 и { id: 11 }, как живой сервер
// (запись не сохраняется). Адрес без https:// или с чужим хостом — тоже 404 (в уроке так не пишут).
// Сеть (с Урока 28 «Загрузка и ошибки»): API_NET.mode — переключатель урока «Internet: tez / sekin / yo'q». sekin — ответ
// через 3 с, yo'q — запрос не доходит: Network «(failed)», в консоли «GET … net::ERR_INTERNET_DISCONNECTED», AxiosError
// «Network Error» (code ERR_NETWORK, как axios 1.22.0 в живом Chrome). Режим берётся, когда запрос уходит.
const API_NET = { mode: 'fast' };
function rxAxResp(m, url) {
  const g = apiGet(url);
  const full = 'https://' + g.url;
  const post = String(m).toUpperCase() === 'POST';
  const cfg = 'config: { url: ' + JSON.stringify(String(url)) + ', method: "' + String(m).toLowerCase() + '" }';
  if (API_NET.mode === 'off') {
    return { ms: 40, status: 0, ok: false, fail: 'net::ERR_INTERNET_DISCONNECTED', name: g.name, full, text: '', lit: '{ __rxAxE: true, name: "AxiosError", message: "Network Error", code: "ERR_NETWORK", ' + cfg + ', request: {} }' };
  }
  const pm = post && /^\/(users|posts|todos)$/.exec(g.path);
  const status = post ? (pm ? 201 : 404) : g.status;
  const body = post ? (pm ? { id: pm[1] === 'users' ? 11 : pm[1] === 'posts' ? 101 : 201 } : {}) : g.body;
  const data = JSON.stringify(body);
  const res = '{ data: ' + data + ', status: ' + status + ', statusText: "", headers: { "content-type": "application/json; charset=utf-8" }, ' + cfg + ', request: {}, __rxAx: true }';
  const lit = status < 400 ? res : '{ __rxAxE: true, name: "AxiosError", message: "Request failed with status code ' + status + '", code: "ERR_BAD_REQUEST", status: ' + status + ', response: ' + res + ' }';
  const ms = (post ? 260 : g.ms) + (API_NET.mode === 'slow' ? 3000 : 0);
  return { ms, status, ok: status < 400, name: g.name, full, text: JSON.stringify(body, null, 2), lit };
}
// Вид в консоли Chrome: Promise {<pending>}, ответ axios — первые свойства, как у живого (dev-сборка Vite: AxiosHeaders$1).
if (typeof JE_EXT === 'object') JE_EXT.oshow = (v, top) => (v.__rxP === true ? (top ? 'Promise {<' + v.st + '>' + (v.st === 'pending' ? '' : ': ' + chromeIn(v.v)) + '}' : 'Promise')
  : v.__rxAx === true ? (top ? '{data: ' + chromeIn(v.data) + ', status: ' + v.status + ", statusText: '', headers: AxiosHeaders$1, config: {…}, …}" : '{…}')
  : v.__rxAxE === true ? (top ? 'AxiosError: ' + v.message : 'AxiosError') : null);
// Номер строки JSON-текста, где стоит «"key":» (после строки from).
const apiLine = (text, key, from) => { const ls = String(text).split('\n'); for (let i = from || 0; i < ls.length; i++) if (ls[i].indexOf('"' + key + '":') >= 0) return i + 1; return 0; };

// Сырой JSON в окне Chrome: сверху «Pretty-print», ниже текст ответа. hl — подсвеченные строки, onLine — строки нажимаются
// (вся строка целиком), bad / ok — строка промаха и верная, focus — строка, к которой окно само подъезжает.
function JsonView({ text, hl, onLine, can, bad, ok, focus, cls }) {
  const lines = String(text).split('\n');
  const box = useRef(null);
  useEffect(() => {
    if (!focus || !box.current) return;
    const el = box.current.querySelector('[data-ln="' + focus + '"]');
    if (!el) return;
    const b = box.current.getBoundingClientRect(), e = el.getBoundingClientRect();
    if (e.top < b.top + 6 || e.bottom > b.bottom - 6) box.current.scrollTop += e.top - b.top - b.height / 3;
  }, [focus, text]);
  const H = hl || [];
  return (
    <div className={'rx-json' + (cls ? ' ' + cls : '')} translate="no">
      <div className="rx-json-bar"><i className="rx-json-cb" aria-hidden="true" />Pretty-print</div>
      <div className="rx-json-pre" ref={box}>
        {lines.map((l, i) => {
          const n = i + 1;
          const c = 'rx-jl' + (H.indexOf(n) >= 0 ? ' is-hl' : '') + (bad === n ? ' is-bad' : '') + (ok === n ? ' is-ok' : '');
          return onLine
            ? <button key={i} type="button" data-ln={n} data-v={'ln' + n} className={c + ' is-tap'} disabled={!can} onClick={() => onLine(n)}>{l || ' '}</button>
            : <div key={i} data-ln={n} className={c}>{l || ' '}</div>;
        })}
      </div>
    </div>
  );
}
// Вкладка Network: строки запросов (name, status, type, ms; pend — ещё идёт), выбранная — ответ (Response).
function NetPanel({ rows, sel, onSel }) {
  const R = rows || [];
  const cur = sel != null ? R[sel] : null;
  return (
    <div className="rx-net" translate="no">
      <div className={'rx-net-list' + (cur ? ' is-half' : '')}>
        <div className="rx-net-r is-h"><span>Name</span><span>Status</span><span>Type</span><span>Time</span></div>
        {R.map((r, i) => (
          <button key={i} type="button" className={'rx-net-r' + (sel === i ? ' is-sel' : '') + (!r.pend && (r.fail || r.status >= 400) ? ' is-err' : '')} data-v={'net' + i} onClick={onSel ? () => onSel(i) : undefined}>
            <span>{r.name}</span><span>{r.pend ? '(pending)' : r.fail ? '(failed)' : r.status}</span><span>{r.type || 'document'}</span><span>{r.pend ? 'Pending' : r.fail ? '0 ms' : r.ms >= 1000 ? (r.ms / 1000).toFixed(2) + ' s' : r.ms + ' ms'}</span>
          </button>
        ))}
      </div>
      {cur && !cur.pend ? (
        <div className="rx-net-res">
          <div className="rx-net-tabs"><span>Headers</span><span>Preview</span><span className="is-on">Response</span></div>
          <pre className="rx-net-pre">{cur.text}</pre>
        </div>
      ) : null}
    </div>
  );
}
// Окно Chrome для API: адрес (typing — набирается, с кареткой), страница — сырой JSON или своё (children), снизу
// DevTools с вкладкой Network (net — строки, sel / onSel — выбранная).
function ApiChrome({ url, typing, title, net, sel, onSel, cls, children }) {
  const u = typing != null ? typing : url;
  const urlEl = <span className={'rx-api-url' + (typing != null ? ' is-typing' : '')}>{u}{typing != null ? <i className="rx-caret" aria-hidden="true" /> : null}</span>;
  return (
    <PaperBrowser title={title || (url ? url.replace(/^https?:\/\//, '') : 'Yangi varaq')} url={urlEl} short cls={'rx-br rx-api' + (net ? ' has-net' : '') + (cls ? ' ' + cls : '')}>
      <div className="rx-view">
        <div className="rx-pagewrap"><div className="rx-pg rx-api-pg">{children}</div></div>
        {net ? (
          <div className="rx-dev rx-api-dev">
            <div className="rx-dev-tabs"><button type="button" tabIndex={-1}>Elements</button><button type="button" tabIndex={-1}>Console</button><button type="button" tabIndex={-1} className="is-on">Network</button></div>
            <NetPanel rows={net} sel={sel} onSel={onSel} />
          </div>
        ) : null}
      </div>
    </PaperBrowser>
  );
}
