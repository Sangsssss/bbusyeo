(() => {
'use strict';

/* ───────── 도구 ───────── */
const $ = (s, r = document) => r.querySelector(s);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pad = (n) => String(n).padStart(2, '0');
const fmt = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parse = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const today = () => fmt(new Date());
const addDays = (s, n) => { const d = parse(s); d.setDate(d.getDate() + n); return fmt(d); };
const diff = (a, b) => Math.round((parse(a) - parse(b)) / 86400000);
const kdate = (s) => { const d = parse(s); return `${d.getMonth() + 1}.${d.getDate()}(${'일월화수목금토'[d.getDay()]})`; };
const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);
const shuffle = (arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const dday = (date) => { const n = diff(date, today()); return n > 0 ? `D-${n}` : n === 0 ? 'D-DAY' : '종료'; };
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('on'), 2400); }

/* ───────── 마크다운 (제한된 문법) ───────── */
function inl(s) {
  return esc(s).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
}
const stemHtml = (s) => inl(s).replace(/\n/g, '<br>');
// 그림: ```fig 캡션 ... ``` 안의 SVG (build.js 가 태그·속성·색 클래스를 검사한다. 여기서는 위험한 것만 한 번 더 막는다)
const FIG_BAD = /<(?!\/?(svg|g|rect|circle|ellipse|line|polyline|polygon|path|text|tspan)[\s>/])|\son[a-z]+\s*=|href|style\s*=|javascript:|url\((?!#bb-)/i;
function fig(cap, src) {
  const s = src.trim();
  if (!/^<svg\b[\s\S]*<\/svg>$/.test(s) || FIG_BAD.test(s)) return `<pre><code>${esc(s)}</code></pre>`;
  const vb = s.match(/viewBox=["']\s*-?[\d.]+[\s,]+-?[\d.]+[\s,]+([\d.]+)/);
  const w = vb ? Math.round(+vb[1]) : 440;
  const svg = s.replace(/^<svg\b/, `<svg role="img" aria-label="${esc(cap)}" focusable="false" style="max-width:${w}px;min-width:${Math.round(w * 0.72)}px"`);
  return `<figure class="fig"><div class="fw">${svg}</div>${cap ? `<figcaption>${inl(cap)}</figcaption>` : ''}</figure>`;
}
// 그림 화살촉 (본문 SVG 가 url(#bb-...) 로 쓴다). 색은 app.css 가 정한다
const FIG_DEFS = (() => {
  const arrow = (id, cls) => `<marker id="${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0.5L10 5L0 9.5z" class="${cls}"/></marker>`;
  return `<svg class="fig-defs" aria-hidden="true" focusable="false" width="0" height="0"><defs>${
    arrow('bb-ar', 'mk-ink') + arrow('bb-ar-p', 'mk-pencil') + arrow('bb-ar-r', 'mk-red') + arrow('bb-ar-b', 'mk-blue') + arrow('bb-ar-g', 'mk-ok')
  }<marker id="bb-open" viewBox="0 0 10 10" refX="9.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0.5 0.5L9.5 5L0.5 9.5" class="mk-line"/></marker>`
  + `<marker id="bb-tri" viewBox="0 0 12 12" refX="11" refY="6" markerWidth="9" markerHeight="9" markerUnits="userSpaceOnUse" orient="auto-start-reverse"><path d="M1 1L11 6L1 11z" class="mk-hollow"/></marker>`
  + `<marker id="bb-dia" viewBox="0 0 16 10" refX="15" refY="5" markerWidth="16" markerHeight="10" markerUnits="userSpaceOnUse" orient="auto-start-reverse"><path d="M1 5L8 1L15 5L8 9z" class="mk-hollow"/></marker>`
  + `<marker id="bb-dia-f" viewBox="0 0 16 10" refX="15" refY="5" markerWidth="16" markerHeight="10" markerUnits="userSpaceOnUse" orient="auto-start-reverse"><path d="M1 5L8 1L15 5L8 9z" class="mk-ink mk-edge"/></marker>`
  + `</defs></svg>`;
})();
function md(src) {
  const lines = String(src || '').replace(/\r/g, '').split('\n');
  const out = []; let i = 0;
  // 표 칸 나누기: `코드` 안의 | 와 \| 는 칸 구분으로 보지 않는다
  const cells = (l) => {
    const s = l.trim().replace(/^\|/, '').replace(/\|$/, '');
    const out = []; let cur = '', tick = false;
    for (let i = 0; i < s.length; i++) {
      const ch = s[i];
      if (ch === '\\' && s[i + 1] === '|') { cur += '|'; i++; continue; }
      if (ch === '`') tick = !tick;
      if (ch === '|' && !tick) { out.push(cur.trim()); cur = ''; continue; }
      cur += ch;
    }
    out.push(cur.trim());
    return out;
  };
  while (i < lines.length) {
    const l = lines[i];
    if (/^```fig(\s|$)/.test(l)) {
      const cap = l.replace(/^```fig\s*/, '').trim(), buf = []; i++;
      while (i < lines.length && !/^```/.test(lines[i])) buf.push(lines[i++]);
      i++; out.push(fig(cap, buf.join('\n'))); continue;
    }
    if (/^```sim\s/.test(l)) { // 움직이는 시뮬레이션 (sim.js 가 채운다)
      const name = l.replace(/^```sim\s+/, '').trim(), buf = []; i++;
      while (i < lines.length && !/^```/.test(lines[i])) buf.push(lines[i++]);
      i++; if (window.BB_SIM) out.push(`<div class="sim" data-sim="${esc(name)}" data-p="${esc(buf.join(' '))}"></div>`); continue;
    }
    if (/^```/.test(l)) {
      const buf = []; i++;
      while (i < lines.length && !/^```/.test(lines[i])) buf.push(lines[i++]);
      i++; out.push(`<pre><code>${esc(buf.join('\n'))}</code></pre>`); continue;
    }
    if (/^\s*$/.test(l)) { i++; continue; }
    if (/^###\s+/.test(l)) { out.push(`<h4>${inl(l.replace(/^###\s+/, ''))}</h4>`); i++; continue; }
    if (/^##?\s+/.test(l)) { out.push(`<h3>${inl(l.replace(/^##?\s+/, ''))}</h3>`); i++; continue; }
    if (/^\s*\|/.test(l) && i + 1 < lines.length && /^\s*\|?[\s:|-]+\|?\s*$/.test(lines[i + 1]) && lines[i + 1].includes('-')) {
      const head = cells(l); i += 2; const rows = [];
      while (i < lines.length && /^\s*\|/.test(lines[i])) rows.push(cells(lines[i++]));
      out.push(`<div class="tw"><table><thead><tr>${head.map((c) => `<th>${inl(c)}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${inl(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`);
      continue;
    }
    if (/^\s*-\s+/.test(l)) {
      const buf = [];
      while (i < lines.length && /^\s*-\s+/.test(lines[i])) buf.push(lines[i++].replace(/^\s*-\s+/, ''));
      out.push(`<ul>${buf.map((b) => `<li>${inl(b)}</li>`).join('')}</ul>`); continue;
    }
    if (/^\s*\d+\.\s+/.test(l)) {
      const buf = [];
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) buf.push(lines[i++].replace(/^\s*\d+\.\s+/, ''));
      out.push(`<ol>${buf.map((b) => `<li>${inl(b)}</li>`).join('')}</ol>`); continue;
    }
    if (/^>\s?/.test(l)) {
      const buf = [];
      while (i < lines.length && /^>\s?/.test(lines[i])) buf.push(lines[i++].replace(/^>\s?/, ''));
      out.push(`<div class="note">${buf.map(inl).join('<br>')}</div>`); continue;
    }
    const buf = [];
    while (i < lines.length && !/^\s*$/.test(lines[i]) && !/^(```|#{1,3}\s|>\s?|\s*-\s+|\s*\d+\.\s+|\s*\|)/.test(lines[i])) buf.push(lines[i++]);
    if (!buf.length) buf.push(lines[i++]);
    out.push(`<p>${buf.map(inl).join('<br>')}</p>`);
  }
  return out.join('');
}

/* ───────── 콘텐츠 색인 ───────── */
const ST = window.BB_STRUCTURE || { exams: [] };
const EX = {}, CON = {}, QS = {};
function buildIndex() {
  for (const ex of ST.exams) {
    EX[ex.id] = ex; ex.conceptIds = [];
    for (const s of ex.subjects) for (const u of s.units) for (const c of u.concepts) {
      // r: 본문이 있는 개념, from: 본문과 문제를 빌려 오는 원본 개념 (build.js 가 적는다)
      CON[c.id] = { ...c, examId: ex.id, subjectId: s.id, subjectTitle: s.title, unitId: u.id, unitTitle: u.title, qids: [], ready: !!c.r };
      if (c.from) (ALIAS[c.from] = ALIAS[c.from] || []).push(c.id);
      ex.conceptIds.push(c.id);
    }
    ex.readyIds = ex.conceptIds.filter((id) => CON[id].ready);
  }
}
const ALIAS = {}, LOADED = new Set();
// 콘텐츠 파일 하나를 색인에 넣는다. 빌려 쓰는 개념은 문제 id 만 자기 것으로 바꾼 사본을 만든다 (기록이 시험마다 따로 쌓인다)
function indexFile(f) {
  for (const c of f.concepts || []) for (const id of [c.id, ...(ALIAS[c.id] || [])]) if (CON[id]) { const { id: _, ...rest } = c; Object.assign(CON[id], rest); }
  for (const q of f.questions || []) for (const cid of [q.conceptId, ...(ALIAS[q.conceptId] || [])]) {
    if (!CON[cid]) continue;
    const id = cid === q.conceptId ? q.id : cid + q.id.slice(q.conceptId.length);
    QS[id] = id === q.id ? q : { ...q, id, conceptId: cid }; CON[cid].qids.push(id);
  }
}
const cidOf = (qid) => String(qid).replace(/-q\d+$/, ''); // 문제를 아직 불러오지 않았어도 어느 개념인지 안다
// 시험에 필요한 콘텐츠만 불러온다. 이미 불러온 파일은 건너뛴다
const notLoaded = (ids) => [...new Set(ids)].map((id) => EX[id]).filter((ex) => ex && !ex.loaded);
async function ensure(ids) {
  const list = notLoaded(ids), files = [...new Set(list.flatMap((ex) => ex.files || []))].filter((f) => !LOADED.has(f));
  await Promise.all(files.map((f) => new Promise((done) => {
    const s = document.createElement('script');
    s.src = 'content/' + f; s.async = false; s.onload = () => { LOADED.add(f); done(); }; s.onerror = () => { s.remove(); done(); };
    document.head.appendChild(s);
  })));
  for (const f of window.BB_CONTENT.splice(0)) if (!indexFile[f.file]) { indexFile[f.file] = true; indexFile(f); indexFile.n = (indexFile.n || 0) + 1; }
  for (const ex of list) { ex.loaded = (ex.files || []).every((f) => LOADED.has(f)); ex.failAt = ex.loaded ? 0 : Date.now(); }
}

/* ───────── 탭 단위 임시 저장 (막혀 있으면 조용히 무시) ───────── */
const ss = {
  get(k) { try { return window.sessionStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { window.sessionStorage.setItem(k, v); } catch (e) { /* 무시 */ } },
  del(k) { try { window.sessionStorage.removeItem(k); } catch (e) { /* 무시 */ } },
};

/* ───────── 화면 안 확인 창 (confirm/prompt 대신) ───────── */
function ask({ text, input, placeholder = '', ok = '확인', cancel = '취소', danger = false, value = '' }) {
  return new Promise((resolve) => {
    const wrap = document.createElement('div');
    wrap.className = 'modal';
    wrap.innerHTML = `<div class="modal-box" role="dialog" aria-modal="true"><p class="modal-text"></p>${input === 'area' ? '<textarea class="modal-in" rows="4"></textarea>' : input ? '<input class="modal-in" type="text" autocomplete="off">' : ''}<div class="modal-btns">${cancel ? `<button class="btn" data-k="no">${esc(cancel)}</button>` : ''}<button class="btn ${danger ? 'danger' : 'primary'}" data-k="yes">${esc(ok)}</button></div></div>`;
    wrap.querySelector('.modal-text').textContent = text;
    const inp = wrap.querySelector('.modal-in');
    if (inp) { inp.placeholder = placeholder; inp.value = value; }
    const done = (v) => { wrap.remove(); document.removeEventListener('keydown', key); resolve(v); };
    const key = (e) => { if (e.key === 'Escape') done(input ? null : false); if (e.key === 'Enter' && input !== 'area' && document.body.contains(wrap)) done(input ? inp.value : true); };
    wrap.addEventListener('click', (e) => {
      const k = e.target.dataset.k;
      if (k === 'yes') done(input ? inp.value : true);
      else if (k === 'no' || e.target === wrap) done(input ? null : false);
    });
    document.addEventListener('keydown', key);
    document.body.appendChild(wrap);
    (inp || wrap.querySelector('[data-k=yes]')).focus();
  });
}

/* ───────── 상태 저장 ───────── */
const LS = 'bbusyeo-state-v1';
let state = { v: 1, settings: { exams: {}, reviewLimit: 40 }, concepts: {}, q: {}, sessions: [], manual: [], reports: [] };
let mode = 'local', saveTimer = null, syncNote = '';
const fill = (s) => {
  s = s && typeof s === 'object' ? s : {};
  return { v: 1, concepts: {}, q: {}, sessions: [], manual: [], reports: [], cbt: [], tomb: [], drill: {}, flash: {}, ...s, settings: { exams: {}, reviewLimit: 40, ...(s.settings || {}) } };
};
// 두 기록을 합친다: 문제는 더 최근에 푼 쪽, 목록은 합집합, 설정은 더 최근에 바꾼 쪽
function merge(a, b) {
  a = fill(a); b = fill(b);
  const resetAt = Math.max(a.settings.resetAt || 0, b.settings.resetAt || 0);
  const out = fill({});
  out.settings = { ...((b.settings.ts || 0) > (a.settings.ts || 0) ? b.settings : a.settings) };
  const fu = [a.settings.firstUse, b.settings.firstUse].filter(Boolean).sort()[0];
  if (fu) out.settings.firstUse = fu;
  if (resetAt) out.settings.resetAt = resetAt;
  for (const src of [a.q, b.q]) for (const [id, r] of Object.entries(src)) {
    if ((r.last?.ts || 0) < resetAt) continue;
    const x = out.q[id];
    const newer = (r.last?.ts || 0) - (x?.last?.ts || 0) || (r.last?.wt || 0) - (x?.last?.wt || 0); // 같은 풀이면 틀린 이유를 나중에 고른 쪽
    if (!x || newer > 0) out.q[id] = r;
  }
  for (const src of [a.concepts, b.concepts]) for (const [id, c] of Object.entries(src)) {
    if ((c.ts || 0) < resetAt) continue;
    const x = out.concepts[id];
    if (!x) { out.concepts[id] = c; continue; }
    const later = (c.ts || 0) > (x.ts || 0) ? c : x;
    out.concepts[id] = { ...later, done: [x.done, c.done].filter(Boolean).sort()[0] };
  }
  for (const src of [a.drill, b.drill]) for (const [k, d] of Object.entries(src)) if ((d.ts || 0) >= resetAt && (d.ts || 0) > (out.drill[k]?.ts || 0)) out.drill[k] = d;
  for (const src of [a.flash, b.flash]) for (const [k, d] of Object.entries(src)) if (d[2] >= resetAt && d[2] > (out.flash[k]?.[2] || 0)) out.flash[k] = d;
  const seen = new Set();
  out.sessions = [...a.sessions, ...b.sessions].filter((s) => {
    const k = s.ts + '|' + s.title;
    if (seen.has(k) || (s.ts || 0) < resetAt) return false;
    seen.add(k); return true;
  }).sort((x, y) => x.ts - y.ts).slice(-600);
  out.tomb = [...new Set([...a.tomb, ...b.tomb])].slice(-500);
  const uni = (k) => {
    const m = new Map();
    [...a[k], ...b[k]].forEach((x) => m.set(String(x.id), x));
    return [...m.values()].filter((x) => !out.tomb.includes(String(x.id)) && Number(x.id) >= resetAt).sort((x, y) => x.id - y.id);
  };
  out.manual = uni('manual'); out.reports = uni('reports'); out.cbt = uni('cbt');
  return out;
}
const localCache = () => { try { return fill(JSON.parse(localStorage.getItem(LS))); } catch (e) { return fill({}); } };
const stable = (v) => JSON.stringify(v, (k, x) => (x && typeof x === 'object' && !Array.isArray(x) ? Object.keys(x).sort().reduce((o, key) => ((o[key] = x[key]), o), {}) : x));
const withTimeout = (p, ms) => Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms))]);

// claude.ai 계정 저장소: 과목별로 나눠 한 문서가 256KB를 넘지 않게 한다
const DB = { db: null, base: '', saved: {}, again: false, subs: [], stale: false, flushing: false };
const SUBJ = () => ST.exams.flatMap((ex) => ex.subjects.map((s) => s.id));
function splitState(s) {
  const docs = {
    core: { settings: s.settings, concepts: s.concepts },
    log: { sessions: s.sessions.slice(-400) },
    notes: { manual: s.manual, reports: s.reports, cbt: s.cbt, tomb: s.tomb },
    extra: { drill: s.drill, flash: s.flash },
  };
  const by = {};
  for (const [id, r] of Object.entries(s.q)) {
    const sub = CON[cidOf(id)]?.subjectId || 'etc';
    (by[sub] = by[sub] || {})[id] = r;
  }
  for (const sub of [...SUBJ(), 'etc']) docs['q-' + sub] = { q: by[sub] || {} };
  return docs;
}
function joinState(parts) {
  const s = fill({});
  if (parts.core) { s.settings = { exams: {}, reviewLimit: 40, ...(parts.core.settings || {}) }; s.concepts = { ...(parts.core.concepts || {}) }; }
  if (parts.log) s.sessions = [...(parts.log.sessions || [])];
  if (parts.notes) for (const k of ['manual', 'reports', 'cbt', 'tomb']) s[k] = [...(parts.notes[k] || [])];
  if (parts.extra) { s.drill = { ...(parts.extra.drill || {}) }; s.flash = { ...(parts.extra.flash || {}) }; }
  for (const [n, d] of Object.entries(parts)) if (n.startsWith('q-')) Object.assign(s.q, d.q || {});
  return s;
}
async function readDb() {
  const names = Object.keys(splitState(fill({})));
  const snaps = await withTimeout(Promise.all(names.map((nm) => DB.db.doc(DB.base + nm).get())), 12000);
  const parts = {};
  names.forEach((nm, i) => { if (snaps[i].exists) parts[nm] = JSON.parse(JSON.stringify(snaps[i].data())); });
  return parts;
}
// 계정 저장소에 연결하고 그곳 기록을 지금 기록과 합친다
const inArtifact = () => !!(window.claude && typeof window.claude.use === 'function');
const GT = 'bbusyeo-gist-token', GI = 'bbusyeo-gist-id', GDESC = 'bbusyeo-progress';
const gistToken = () => { try { return localStorage.getItem(GT) || ''; } catch (e) { return ''; } };
// GitHub 비공개 Gist 를 claude.ai db 와 같은 모양(doc().get/set/onSnapshot)으로 감싼다
function gistStore(token) {
  let id = null, cache = null, cacheAt = 0, inflight = null;
  const api = async (path, opt = {}) => {
    const r = await fetch('https://api.github.com' + path, { ...opt, cache: 'no-store', headers: { Authorization: 'Bearer ' + token, Accept: 'application/vnd.github+json', ...(opt.body ? { 'Content-Type': 'application/json' } : {}) } });
    if (!r.ok) { const e = new Error('GitHub ' + r.status); e.code = r.status === 401 || r.status === 403 ? 'auth' : r.status === 422 ? 'invalid_argument' : 'unavailable'; throw e; }
    return r.json();
  };
  const find = async () => {
    if (id) return id;
    try { id = localStorage.getItem(GI); } catch (e) { /* 무시 */ }
    if (id) return id;
    const list = await api('/gists?per_page=100');
    const g = list.find((x) => x.description === GDESC);
    id = g ? g.id : (await api('/gists', { method: 'POST', body: JSON.stringify({ description: GDESC, public: false, files: { 'README.md': { content: 'Certstack 학습 기록입니다. 앱이 자동으로 관리하니 직접 고치지 마세요.' } } }) })).id;
    try { localStorage.setItem(GI, id); } catch (e) { /* 무시 */ }
    return id;
  };
  const load = (fresh) => {
    if (!fresh && cache && Date.now() - cacheAt < 2000) return Promise.resolve(cache);
    if (inflight) return inflight;
    inflight = (async () => {
      let g;
      try { g = await api('/gists/' + (await find())); }
      catch (e) { if (e.message === 'GitHub 404') { id = null; try { localStorage.removeItem(GI); } catch (x) { /* 무시 */ } g = await api('/gists/' + (await find())); } else throw e; }
      const out = {};
      for (const [n, f] of Object.entries(g.files || {})) {
        if (!n.endsWith('.json')) continue;
        const txt = f.truncated ? await (await fetch(f.raw_url, { cache: 'no-store' })).text() : f.content;
        try { out[n.slice(0, -5)] = JSON.parse(txt); } catch (e) { /* 깨진 파일은 건너뜀 */ }
      }
      cache = out; cacheAt = Date.now();
      return out;
    })().finally(() => { inflight = null; });
    return inflight;
  };
  const snap = (nm, c) => ({ id: nm, exists: c[nm] !== undefined, data: () => c[nm], metadata: { fromCache: false, hasPendingWrites: false } });
  return {
    check: async () => { await find(); return true; },
    doc: (nm) => ({
      get: async () => snap(nm, await load(false)),
      set: async (d) => { await api('/gists/' + (await find()), { method: 'PATCH', body: JSON.stringify({ files: { [nm + '.json']: { content: JSON.stringify(d) } } }) }); if (cache) cache[nm] = d; },
      // 실시간 알림이 없어서 화면이 켜져 있을 때 1분마다 확인한다
      onSnapshot: (next) => {
        const tick = () => { if (document.visibilityState === 'visible' && navigator.onLine !== false) load(true).then((c) => next(snap(nm, c))).catch(() => {}); };
        const t = setInterval(tick, 60000);
        document.addEventListener('visibilitychange', tick);
        return () => { clearInterval(t); document.removeEventListener('visibilitychange', tick); };
      },
    }),
  };
}
async function connectDb() {
  if (inArtifact()) {
    const user = await withTimeout(window.claude.use('user'), 20000);
    const uid = user ? await withTimeout(user.id(), 10000) : null;
    const db = await withTimeout(window.claude.use('db'), 20000);
    if (!db || !uid) return false;
    DB.db = db; DB.base = 'data/users/' + uid + '/'; DB.kind = 'claude';
  } else {
    const tok = gistToken();
    if (!tok) return false;
    const db = gistStore(tok);
    await withTimeout(db.check(), 20000);
    DB.db = db; DB.base = ''; DB.kind = 'gist';
  }
  await pullMerge();
  return true;
}
// 계정의 최신 기록을 받아 합친다 (오프라인에서 한 공부, 다른 기기의 공부를 모두 살린다)
async function pullMerge() {
  const parts = await readDb();
  state = merge(state, joinState(parts));
  for (const [k, d] of Object.entries(parts)) DB.saved[k] = stable(d);
  DB.stale = false;
  try { localStorage.setItem(LS, JSON.stringify(state)); } catch (e) { /* 무시 */ }
}
const OFFLINE = '오프라인: 이 기기에 저장 중 (연결되면 자동으로 올립니다)';
// 바뀐 문서만 하나씩 올린다. 실패하면 다음에 '받아서 합친 뒤' 다시 올린다
async function flushDb() {
  if (!DB.db) return;
  if (DB.flushing) { DB.again = true; return; }
  DB.flushing = true;
  try {
    if (navigator.onLine === false) { DB.stale = true; syncNote = OFFLINE; return; }
    if (DB.stale) await pullMerge();
    const docs = splitState(state), blank = splitState(fill({}));
    let tooBig = false;
    for (const [nm, d] of Object.entries(docs)) {
      const str = stable(d);
      if (DB.saved[nm] === str || (DB.saved[nm] === undefined && str === stable(blank[nm]))) continue;
      try { await withTimeout(DB.db.doc(DB.base + nm).set(JSON.parse(JSON.stringify(d))), 15000); DB.saved[nm] = str; }
      catch (e) { if (e && e.code === 'invalid_argument') { tooBig = true; continue; } throw e; }
    }
    syncNote = tooBig ? '기록이 너무 커서 일부를 저장하지 못했습니다' : '';
  } catch (e) {
    DB.stale = true;
    syncNote = navigator.onLine === false ? OFFLINE : '저장 지연: 다시 시도합니다 (기록은 이 기기에 있습니다)';
    clearTimeout(flushDb.retry); flushDb.retry = setTimeout(flushDb, 10000);
  } finally {
    DB.flushing = false;
    nav();
    if (DB.again) { DB.again = false; setTimeout(flushDb, 300); }
  }
}
// 다른 기기에서 공부하면 그 기록을 받아 합친다 (화면은 그대로 두고 메뉴 숫자만 갱신)
function watchDb() {
  if (DB.subs.length) return;
  for (const nm of ['core', 'log']) {
    DB.subs.push(DB.db.doc(DB.base + nm).onSnapshot((snap) => {
      if (!snap.exists || snap.metadata.hasPendingWrites || snap.metadata.fromCache) return;
      if (stable(snap.data()) === DB.saved[nm]) return;
      clearTimeout(watchDb.t);
      watchDb.t = setTimeout(async () => {
        try { await pullMerge(); nav(); toast('다른 기기에서 공부한 기록을 합쳤습니다.'); save(); }
        catch (e) { DB.stale = true; }
      }, 1500);
    }, () => {}));
  }
}
// 처음에 계정 저장소에 못 붙었으면(오프라인 등) 연결될 때 다시 시도한다
async function retryConnect() {
  if (mode !== 'local' || (!inArtifact() && !gistToken()) || retryConnect.busy) return;
  retryConnect.busy = true;
  try { if (await connectDb()) { mode = 'db'; syncNote = ''; watchDb(); toast('동기화 저장소에 연결되어 기록을 합쳤습니다.'); save(); nav(); } }
  catch (e) { /* 다음 기회에 */ }
  finally { retryConnect.busy = false; }
}
async function loadState() {
  if (!inArtifact()) {
    try {
      const r = await fetch('api/state', { cache: 'no-store' });
      if (r.ok && (r.headers.get('content-type') || '').includes('json')) { state = fill(await r.json()); mode = 'server'; return; }
    } catch (e) { /* PC 프로그램이 아님 */ }
  }
  state = localCache();
  if (inArtifact() || gistToken()) {
    try { if (await connectDb()) { mode = 'db'; watchDb(); return; } } catch (e) { if (e && e.code === 'auth') syncNote = 'GitHub 토큰을 확인해 주세요 (설정)'; }
    DB.db = null; mode = 'local';
    if (navigator.onLine === false) syncNote = OFFLINE;
    setInterval(retryConnect, 30000);
  }
}
window.addEventListener('online', () => { if (mode === 'db') { DB.stale = true; flushDb(); } else retryConnect(); });
window.addEventListener('offline', () => { if (mode === 'db' || inArtifact() || gistToken()) { DB.stale = true; syncNote = OFFLINE; nav(); toast('오프라인입니다. 기록은 이 기기에 저장되고, 연결되면 자동으로 올라갑니다.'); } });
function save() {
  const body = JSON.stringify(state);
  try { localStorage.setItem(LS, body); } catch (e) { /* 용량 초과 무시 */ }
  clearTimeout(saveTimer);
  if (mode === 'db') { saveTimer = setTimeout(flushDb, 800); return; }
  if (mode !== 'server') return;
  saveTimer = setTimeout(() => {
    fetch('/api/state', { method: 'PUT', body: JSON.stringify(state) })
      .then((r) => { if (!r.ok) throw 0; })
      .catch(() => toast('기록 저장에 실패했습니다. 시작.bat 창이 켜져 있는지 확인하세요.'));
  }, 300);
}
const examStart = (ex) => {
  const set = state.settings.exams[ex.id]?.start;
  if (set) return set;
  const first = state.settings.firstUse;
  return first && first > ex.start ? first : ex.start; // 처음 켠 날보다 앞선 계획은 그날부터 시작
};
// 설정에서 켠 시험만 (모두 꺼진 상태는 막지만, 혹시 그러면 전부 보여 준다)
// opt: 직접 켜기 전까지 꺼져 있는 시험
const isOff = (id) => state.settings.exams[id]?.off ?? !!EX[id]?.opt;
const LIVE = () => { const l = ST.exams.filter((ex) => !isOff(ex.id)); return l.length ? l : ST.exams.filter((ex) => !ex.opt); };
const liveQ = (qid) => !isOff(CON[QS[qid].conceptId].examId);
const examDate = (ex) => state.settings.exams[ex.id]?.date || ex.date;

/* ───────── 간격 반복 ───────── */
const INTERVAL = [0, 1, 3, 7, 14, 30]; // 상자 번호별 다음 복습까지 일수
function record(qid, ok, guess, sel) {
  const t = today();
  const r = state.q[qid] || (state.q[qid] = { box: 0, n: 0, wrong: 0, hist: [] });
  r.n++; if (!ok) r.wrong++;
  const good = ok && !guess;
  r.box = good ? Math.min(r.n === 1 ? 2 : (r.box || 0) + 1, 5) : 1;
  let due = addDays(t, INTERVAL[r.box]);
  const ex = EX[CON[QS[qid]?.conceptId]?.examId];
  if (ex) { const last = addDays(examDate(ex), -1); if (r.box <= 3 && due > last && last > t) due = last; }
  r.due = due;
  r.last = { d: t, ts: Date.now(), ok, guess: !!guess, sel };
  r.hist.push([t, ok ? 1 : 0]); if (r.hist.length > 12) r.hist.shift();
}
function dueList(examId) {
  const t = today();
  return Object.keys(state.q)
    .filter((id) => QS[id] && state.q[id].due && state.q[id].due <= t && (examId ? CON[QS[id].conceptId].examId === examId : liveQ(id)))
    .sort((a, b) => state.q[a].box - state.q[b].box || (state.q[a].due < state.q[b].due ? -1 : 1));
}

/* ───────── 오늘 분량 계산 ───────── */
function plan(ex) {
  const t = today(), start = examStart(ex), date = examDate(ex);
  const ids = ex.readyIds;
  const done = (id) => state.concepts[id]?.done;
  const doneToday = ids.filter((id) => done(id) === t);
  const undone = ids.filter((id) => !done(id));
  const W = Math.max(1, diff(date, start));
  const buffer = Math.min(10, Math.max(2, Math.round(W * 0.15))); // 시험 직전은 복습·모의고사용
  const lastStudy = addDays(date, -buffer);
  const status = t < start ? 'before' : t > date ? 'over' : 'active';
  const daysLeft = Math.max(1, diff(lastStudy, t) + 1);
  const quota = status === 'active' ? Math.ceil((undone.length + doneToday.length) / daysLeft) : 0;
  const todo = undone.slice(0, Math.max(0, quota - doneToday.length));
  const span = Math.max(1, diff(lastStudy, start) + 1);
  // 어제까지 끝냈어야 할 양보다 적으면 '밀림', 오늘 분량까지 넘기면 '앞섬'
  const exp = (days) => (status === 'before' ? 0 : Math.min(ids.length, Math.round((ids.length * Math.max(0, Math.min(span, days))) / span)));
  const expBefore = exp(diff(t, start)), expThrough = exp(diff(t, start) + 1);
  const doneCount = ids.length - undone.length;
  const delta = doneCount > expThrough ? doneCount - expThrough : doneCount < expBefore ? doneCount - expBefore : 0;
  return { status, start, date, lastStudy, quota, todo, doneToday, undone, total: ids.length, doneCount, delta, next: undone[0] };
}

/* ───────── 문제 풀이 세션 ───────── */
let session = null, result = null, timer = null;
const SS = 'bbusyeo-session', SR = 'bbusyeo-result';
const keepSession = () => { ss.set(SS, JSON.stringify(session)) };
function startQuiz({ kind, title, qids, conceptId, examId, minutes, mock }) {
  const seen = new Set();
  qids = qids.filter((id) => {
    if (!QS[id]) return false;
    const k = QS[id].stem + '|' + (QS[id].code || ''); // 내용이 같은 문제는 한 번만
    if (seen.has(k)) return false;
    seen.add(k); return true;
  });
  if (!qids.length) { toast('풀 문제가 없습니다.'); return; }
  const order = {};
  qids.forEach((id) => { if (QS[id].type === 'mc') order[id] = shuffle(QS[id].choices.map((_, i) => i)); });
  session = { kind, title, qids, conceptId, examId, minutes: minutes || 0, mock: mock || null, order, ans: {}, guess: {}, t0: Date.now() };
  keepSession();
  if (location.hash === '#quiz') render(); else location.hash = '#quiz';
}
// 폰 키보드가 바꿔 넣는 둥근 따옴표와 긴 줄표는 원래 글자로 돌려서 채점한다
const norm = (s, cs) => { const t = String(s ?? '').normalize('NFKC').replace(/[\u201C\u201D\u201E]/g, '"').replace(/[\u2018\u2019\u201A]/g, "'").replace(/\u2014/g, '--').replace(/[\u2013\u2212]/g, '-'); return (cs ? t : t.toLowerCase()).replace(/\s+/g, '').replace(/[;.]+$/, ''); };
// C·Java·Python 코드 문제는 출력의 대소문자를 구분한다 (SQL은 구분하지 않음)
const caseSensitive = (q) => {
  if (typeof q.cs === 'boolean') return q.cs; // 문제에 직접 적은 값이 먼저다 (클래스 이름이 든 명령 등)
  const c = q.code || '';
  if (!c || /\b(SELECT|INSERT|UPDATE|DELETE|CREATE|ALTER|DROP|GRANT|REVOKE|COMMIT|ROLLBACK)\b/i.test(c)) return false;
  return (/#include\s*</.test(c) && /\bmain\s*\(/.test(c)) || /\bclass\s+\w+/.test(c) && /static\s+void\s+main/.test(c) || /print\(/.test(c);
};
// 빈칸 하나 채점: 공백 무시, 대소문자 무시(코드 출력 문제 제외), 끝의 '패턴/pattern' 무시,
// '원자성(Atomicity)'처럼 괄호로 덧붙인 답도 인정 (variants 참고)
const strip = (s) => s.replace(/(패턴|pattern)$/i, '');
const hangul = (s) => /[가-힣]/.test(s);
function variants(s, cs) {
  const n = norm(s, cs), out = new Set([n, strip(n)]);
  // '옵저버(Observer)', '옵저버(Observer) 패턴' 처럼 괄호로 덧붙인 답:
  // 바깥이 맞으면 인정, 안쪽은 바깥과 글자 종류(한글/영문)가 다를 때(번역 병기)만 인정
  for (const t of [n, strip(n)]) {
    const m = t.match(/^(.+?)\((.+)\)$/);
    if (!m) continue;
    out.add(m[1]); out.add(strip(m[1]));
    if (hangul(m[1]) !== hangul(m[2])) { out.add(m[2]); out.add(strip(m[2])); }
  }
  out.delete('');
  return out;
}
// 명령어 옵션이 든 답은 대소문자가 뜻을 바꾸므로 구분한다 (chmod -R 과 ls -r)
const hasOption = (acc) => acc.some((x) => /(^|\s)-[a-z]/i.test(x) && /^[\x20-\x7e]+$/.test(x));
function matchBlank(acc, mine, cs) {
  cs = cs || hasOption(acc);
  const v = variants(mine, cs);
  return acc.some((x) => { const n = norm(x, cs); return v.has(n) || v.has(strip(n)); });
}
function isCorrect(q, a) {
  if (q.type === 'mc') return a === q.answer;
  if (!Array.isArray(a)) return false;
  const cs = caseSensitive(q);
  return q.answers.every((acc, i) => matchBlank(acc, a[i], cs));
}
const answered = (q, a) => (q.type === 'mc' ? Number.isInteger(a) : Array.isArray(a) && a.some((x) => String(x || '').trim()));
async function submitQuiz(force) {
  if (!session) return;
  const blank = session.qids.filter((id) => !answered(QS[id], session.ans[id])).length;
  if (!force && blank && !(await ask({ text: `아직 ${blank}문제를 풀지 않았습니다. 그대로 제출할까요? (안 푼 문제는 오답 처리됩니다)`, ok: '제출', cancel: '계속 풀기' }))) return;
  if (!session) return;
  clearInterval(timer);
  const items = session.qids.map((id) => {
    const q = QS[id], sel = session.ans[id], ok = isCorrect(q, sel);
    record(id, ok, session.guess[id], sel ?? null);
    return { qid: id, ok, sel: sel ?? null, guess: !!session.guess[id], order: session.order[id] };
  });
  const correct = items.filter((i) => i.ok).length;
  const t = today();
  const rec = { d: t, ts: Date.now(), kind: session.kind, examId: session.examId || null, title: session.title, total: items.length, correct, sec: Math.round((Date.now() - session.t0) / 1000) };
  if (session.kind === 'mock') {
    rec.bySubject = {};
    items.forEach((i) => { const s = CON[QS[i.qid].conceptId].subjectId; const o = rec.bySubject[s] || (rec.bySubject[s] = { n: 0, ok: 0 }); o.n++; if (i.ok) o.ok++; });
  }
  state.sessions.push(rec); if (state.sessions.length > 600) state.sessions.shift();
  if (session.kind === 'concept' && session.conceptId) {
    const c = state.concepts[session.conceptId] || (state.concepts[session.conceptId] = {});
    if (!c.done) c.done = t;
    c.ts = Date.now();
    c.last = t; c.score = [correct, items.length];
  }
  save();
  result = { ...rec, conceptId: session.conceptId, mock: session.mock, items };
  try { ss.set(SR, JSON.stringify(result)); ss.del(SS); } catch (e) {}
  session = null;
  location.hash = '#result';
}

/* ───────── 공통 조각 ───────── */
const view = $('#view');
const examChip = (ex) => `<span class="chip" style="--c:${ex.color}">${esc(ex.short)}</span>`;
function conceptStat(id) {
  let n = 0, ok = 0;
  for (const q of CON[id].qids) { const r = state.q[q]; if (r) for (const h of r.hist) { n++; ok += h[1]; } }
  return { n, ok };
}
function examTabs(cur, route) {
  return `<div class="tabs">${LIVE().map((ex) => `<a class="tab ${ex.id === cur ? 'on' : ''}" href="#${route}-${ex.id}">${esc(ex.short)}</a>`).join('')}</div>`;
}
const defaultExam = () => (LIVE().find((ex) => plan(ex).status === 'active' && ex.readyIds.length) || LIVE().find((ex) => ex.readyIds.length) || LIVE()[0] || {}).id;
const empty = (msg) => `<div class="empty">${msg}</div>`;
// 빨간 펜 채점 표시 (손으로 그린 듯한 선, 채점할 때 그려지는 모습)
const PEN_O = '<svg class="pen" viewBox="0 0 44 44" aria-hidden="true"><path pathLength="1" d="M24 5c10 0 16 7 15 16s-8 17-18 17S5 31 6 21 14 5 27 6"/></svg>';
const PEN_X = '<svg class="pen" viewBox="0 0 44 44" aria-hidden="true"><path pathLength="1" d="M9 36L35 7"/></svg>';
// 함께 인정하는 답: 띄어쓰기·괄호만 다른 표기는 빼고 셋까지만 보여 준다 (채점은 모든 표기를 받는다)
function alsoOk(acc) {
  const seen = new Set(), key = (x) => String(x).toLowerCase().replace(/[\s()·,'"]/g, '');
  seen.add(key(acc[0]));
  const rest = acc.slice(1).filter((x) => !seen.has(key(x)) && seen.add(key(x)));
  return rest.length ? ` <span class="dim">(${rest.slice(0, 3).map(esc).join(', ')}${rest.length > 3 ? ' 등' : ''}도 인정)</span>` : '';
}
function qCard(q, n, opt = {}) {
  // opt.item 이 있으면 채점 결과 표시, 없으면 입력 화면
  const it = opt.item, c = CON[q.conceptId];
  let bodyHtml = '';
  if (q.type === 'mc') {
    const ord = opt.order || q.choices.map((_, i) => i);
    bodyHtml = `<div class="choices">${ord.map((ci, k) => {
      let cls = '', mark = '';
      if (it) { if (ci === q.answer) { cls = 'right'; mark = '정답'; } else if (ci === it.sel) { cls = 'wrong'; mark = '내 답'; } }
      const checked = !it && opt.sel === ci ? 'checked' : '';
      return `<label class="choice ${cls}${it && ci === it.sel ? ' picked' : ''}"><input type="radio" name="q-${esc(q.id)}" value="${ci}" data-q="${esc(q.id)}" ${checked} ${it ? 'disabled' : ''}><span class="no">${k + 1}${it && ci === q.answer ? PEN_O : it && ci === it.sel ? PEN_X : ''}</span><span class="tx">${inl(q.choices[ci])}</span>${mark ? `<span class="mk">${mark}</span>` : ''}</label>`;
    }).join('')}</div>`;
  } else {
    const labels = q.labels || [''];
    bodyHtml = `<div class="blanks">${q.answers.map((acc, i) => {
      if (it) {
        const mine = Array.isArray(it.sel) ? it.sel[i] || '' : '';
        const good = matchBlank(acc, mine, caseSensitive(q));
        return `<div class="blank ${good ? 'right' : 'wrong'}"><span class="lb">${esc(labels[i] || '')}</span><span>내 답: <b>${esc(mine) || '(미입력)'}</b></span><span>정답: <b>${esc(acc[0])}</b>${alsoOk(acc)}</span></div>`;
      }
      const v = Array.isArray(opt.sel) ? opt.sel[i] || '' : '';
      return `<label class="blank"><span class="lb">${esc(labels[i] || '답')}</span><input type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" data-q="${esc(q.id)}" data-i="${i}" value="${esc(v)}" placeholder="답을 입력하세요"></label>`;
    }).join('')}</div>`;
  }
  const head = `<div class="qhead"><span class="qno">${n}${it && n !== '' ? (it.ok ? PEN_O : PEN_X) : ''}</span>${it ? `<span class="res ${it.ok ? 'ok' : 'no'}">${it.ok ? '정답' : '오답'}${it.guess ? ' · 찍음' : ''}</span>` : ''}<span class="dim qsub">${esc(c.subjectTitle)} · ${esc(c.title)}</span></div>`;
  const tail = it
    ? `<div class="expl"><b>해설</b> ${stemHtml(q.explanation)}</div>${PLUS ? PLUS.whyRow(q.id, it) : ''}<div class="qfoot"><a href="#concept-${esc(c.id)}">개념 다시 보기</a>${opt.retry ? `<button class="link" data-act="retry-one" data-q="${esc(q.id)}">이 문제 다시 풀기</button>` : ''}<button class="link" data-act="report" data-q="${esc(q.id)}">오류 신고</button></div>`
    : `<label class="guess"><input type="checkbox" data-guess="${esc(q.id)}" ${opt.guess ? 'checked' : ''}> 찍었어요 (맞아도 복습에 다시 나옵니다)</label>`;
  return `<section class="qcard ${it ? (it.ok ? 'is-ok' : 'is-no') : ''}" id="q-${esc(q.id)}">${head}<div class="stem">${stemHtml(q.stem)}</div>${q.code ? `<pre><code>${esc(q.code)}</code></pre>` : ''}${bodyHtml}${tail}</section>`;
}

/* ───────── 화면: 오늘 ───────── */
function vToday() {
  const t = today();
  const due = dueList();
  const limit = state.settings.reviewLimit || 40;
  const plans = LIVE().map((ex) => ({ ex, p: plan(ex) }));
  const active = plans.filter((x) => x.p.status === 'active' && x.p.total);
  const todayQ = state.sessions.filter((s) => s.d === t).reduce((n, s) => n + s.total, 0);
  const todayOk = state.sessions.filter((s) => s.d === t).reduce((n, s) => n + s.correct, 0);
  const allTodo = active.reduce((n, x) => n + x.p.todo.length + x.p.doneToday.length, 0);
  const allDone = active.reduce((n, x) => n + x.p.doneToday.length, 0);

  // --o: 폰에서는 한 줄로 줄이고 가까운 시험부터 보여 준다 (지난 시험은 맨 뒤)
  const ddays = plans.map(({ ex }) => `<div class="dd" style="--c:${ex.color};--o:${((n) => (n < 0 ? 9999 : n))(diff(examDate(ex), t))}"><div class="dd-name">${esc(ex.short)}</div><div class="dd-n">${dday(examDate(ex))}</div><div class="dd-date">${kdate(examDate(ex))}</div></div>`).join('');

  const step1 = `<section class="card step ${due.length ? '' : 'done'}"><div class="step-no">1</div><div class="step-body"><h2>복습</h2>${
    due.length
      ? `<p>오늘 다시 풀 차례인 문제가 <b>${due.length}개</b> 있습니다.<span class="tip"> 새 개념보다 먼저 푸는 것이 기억에 가장 효과적입니다.</span></p><button class="btn primary" data-act="review">복습 시작 (${Math.min(due.length, limit)}문제)</button>${due.length > limit ? `<span class="dim tip"> 하루 최대 ${limit}문제씩 나옵니다</span>` : ''}`
      : `<p class="dim">오늘 복습할 문제가 없습니다.</p>`}</div></section>`;

  const lists = active.map(({ ex, p }) => {
    const rows = [...p.doneToday.map((id) => [id, true]), ...p.todo.map((id) => [id, false])];
    const st = p.delta > 0 ? `<span class="good">계획보다 ${p.delta}개 앞섬</span>` : p.delta < 0 ? `<span class="bad">계획보다 ${-p.delta}개 밀림</span>` : '<span class="dim">계획대로 진행 중</span>';
    return `<div class="tgroup"><div class="tgroup-h">${examChip(ex)}<span class="dim">전체 ${p.doneCount}/${p.total} 완료 · ${st}</span></div>${
      rows.length
        ? rows.map(([id, d]) => { const sc = state.concepts[id]?.score; return `<a class="trow ${d ? 'done' : ''}" href="#concept-${id}"><span class="ck">${d ? '✓' : ''}</span><span class="tt">${esc(CON[id].title)}<span class="dim"> · ${esc(CON[id].subjectTitle)}</span></span><span class="dim">${d && sc ? `${sc[0]}/${sc[1]}` : `${CON[id].qids.length}문제`}</span></a>`; }).join('')
        : `<div class="dim pad">${p.undone.length ? '오늘 분량을 마쳤습니다.' : '이 시험의 개념을 모두 마쳤습니다. 복습과 모의고사에 집중하세요.'}</div>`}${
      p.next && !p.todo.length ? `<a class="more" href="#concept-${p.next}">더 하고 싶다면: 다음 개념 「${esc(CON[p.next].title)}」 미리 하기</a>` : ''}</div>`;
  }).join('');
  const first = active.flatMap((x) => x.p.todo)[0];
  const step2 = `<section class="card step ${allTodo && allDone === allTodo ? 'done' : ''}"><div class="step-no">2</div><div class="step-body"><h2>오늘의 개념 <span class="dim h-sub">${allDone}/${allTodo}</span></h2><p class="dim tip">개념을 읽고 바로 확인 문제를 풀면 한 개가 끝납니다. 틀린 문제는 자동으로 오답노트와 복습에 들어갑니다.</p>${lists || `<p class="dim">지금 진행 중인 시험이 없습니다.</p>`}${first ? `<a class="btn primary" href="#concept-${first}">${allDone ? '이어서 공부하기' : '공부 시작'}</a>` : ''}</div></section>`;

  const waiting = plans.filter((x) => x.p.status === 'before' && x.p.total).map(({ ex, p }) => `<div class="wrow">${examChip(ex)}<span>${kdate(p.start)}부터 시작 예정 (개념 ${p.total}개)</span><button class="link" data-act="start-now" data-ex="${ex.id}">지금 시작하기</button></div>`).join('');
  const notReady = plans.filter((x) => !x.p.total).map(({ ex }) => `<div class="wrow">${examChip(ex)}<span class="dim">콘텐츠 준비 중</span></div>`).join('');
  const mockEx = active.find((x) => x.p.undone.length === 0 || diff(examDate(x.ex), t) <= 10);
  const step3 = mockEx ? `<section class="card step"><div class="step-no">3</div><div class="step-body"><h2>모의고사</h2><p>${esc(mockEx.ex.short)} 시험이 가깝습니다. 실제 형식으로 시간을 재고 풀어 보세요.</p><a class="btn" href="#mock-${mockEx.ex.id}">모의고사 보러 가기</a></div></section>` : '';

  view.innerHTML = `<div class="home"><header class="top"><div><h1>오늘의 공부</h1><div class="dim">${kdate(t)} · 오늘 푼 문제 ${todayQ}개${todayQ ? ` (정답률 ${pct(todayOk, todayQ)}%)` : ''}</div><div class="sync-line top ${syncBad() ? 'bad' : ''}">${esc(syncText())}</div></div></header>
  ${PLUS ? PLUS.applyPanel() : ''}<div class="dds">${ddays}</div>${step1}${step2}${step3}<section class="card quick"><h2>짧게 하기</h2><div class="actions"><a class="btn" href="#flash">5분 카드</a><a class="btn" href="#drill">계산 연습</a><a class="btn" href="#mix">비교 연습</a></div></section>${waiting || notReady ? `<section class="card"><h2>다른 시험</h2>${waiting}${notReady}</section>` : ''}</div>`;
}

/* ───────── 화면: 개념 목록 ───────── */
function vConcepts(examId) {
  const ex = EX[examId] || EX[defaultExam()];
  if (!ex) { view.innerHTML = empty('콘텐츠가 없습니다.'); return; }
  const p = plan(ex);
  const html = ex.subjects.map((s) => {
    const ids = s.units.flatMap((u) => u.concepts.map((c) => c.id));
    const dn = ids.filter((id) => state.concepts[id]?.done).length;
    return `<details class="subj" open><summary><span class="subj-t">${esc(s.title)}</span><span class="dim">${dn}/${ids.length}</span><span class="bar"><i style="width:${pct(dn, ids.length)}%"></i></span></summary>${s.units.map((u) => `<div class="unit"><div class="unit-t">${esc(u.title)}</div>${u.concepts.map((c) => {
      const C = CON[c.id], d = state.concepts[c.id]?.done, st = conceptStat(c.id);
      if (!C.ready) return `<div class="crow off"><span class="ck"></span><span class="tt">${esc(c.title)}</span><span class="dim">준비 중</span></div>`;
      return `<a class="crow ${d ? 'done' : ''}" href="#concept-${c.id}"><span class="ck">${d ? '✓' : ''}</span><span class="tt">${esc(c.title)}${c.weight === 3 ? '<span class="star">자주 출제</span>' : ''}</span><span class="dim">${st.n ? `정답률 ${pct(st.ok, st.n)}%` : `${C.qids.length}문제`}</span></a>`;
    }).join('')}</div>`).join('')}</details>`;
  }).join('');
  view.innerHTML = `<header class="top"><div><h1>개념</h1><div class="dim">${esc(ex.title)} · ${p.doneCount}/${p.total} 완료 · 시험 ${kdate(p.date)} (${dday(p.date)})</div></div></header>${examTabs(ex.id, 'concepts')}${html}`;
}

/* ───────── 화면: 개념 한 개 ───────── */
function vConcept(id) {
  const c = CON[id];
  if (!c || !c.ready) { view.innerHTML = empty('아직 준비되지 않은 개념입니다.'); return; }
  if (!c.body) { view.innerHTML = empty('내용을 불러오지 못했습니다. 인터넷에 연결한 뒤 다시 열어 주세요.'); return; }
  const ex = EX[c.examId];
  const ids = ex.readyIds, k = ids.indexOf(id), prev = ids[k - 1], next = ids[k + 1];
  const rec = state.concepts[id], st = conceptStat(id);
  view.innerHTML = `<article class="concept">
    <div class="crumb"><a href="#concepts-${ex.id}">${esc(ex.short)}</a> › ${esc(c.subjectTitle)} › ${esc(c.unitTitle)}</div>
    <h1>${esc(c.title)}${c.weight === 3 ? '<span class="star">자주 출제</span>' : ''}</h1>
    <p class="lead">${inl(c.summary)}</p>
    <div class="prose">${md(c.body)}</div>
    <div class="keys"><h3>시험 포인트</h3><ul>${(c.keyPoints || []).map((p) => `<li><mark>${inl(p)}</mark></li>`).join('')}</ul></div>
    <div class="src"><b>근거</b> ${(c.sources || []).map((s) => `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.title)}</a>`).join(' · ')}<button class="link" data-act="report" data-c="${id}">오류 신고</button></div>
    <div class="cta"><div>${rec?.done ? `<span class="good">완료</span> <span class="dim">${kdate(rec.done)}${st.n ? ` · 누적 정답률 ${pct(st.ok, st.n)}%` : ''}</span>` : '<span class="dim">다 읽었으면 바로 문제를 풀어 확인하세요.</span>'}</div>
      <button class="btn primary big" data-act="concept-quiz" data-c="${id}">${rec?.done ? '문제 다시 풀기' : '문제 풀기'} (${c.qids.length}문제)</button></div>
    <div class="pn">${prev ? `<a href="#concept-${prev}">← ${esc(CON[prev].title)}</a>` : '<span></span>'}${next ? `<a href="#concept-${next}">${esc(CON[next].title)} →</a>` : '<span></span>'}</div>
  </article>`;
  if (window.BB_SIM) window.BB_SIM.mount(view, id);
  if (PLUS) PLUS.jump();
}

/* ───────── 화면: 문제 풀이 ───────── */
function vQuiz() {
  if (!session) { try { session = JSON.parse(ss.get(SS)); } catch (e) {} }
  if (!session) { location.hash = '#today'; return; }
  const s = session;
  const count = () => s.qids.filter((id) => answered(QS[id], s.ans[id])).length;
  view.innerHTML = `<div class="qbar"><div><b>${esc(s.title)}</b><div class="dim"><span id="q-count">${count()}</span> / ${s.qids.length} 풀이</div></div>${s.minutes ? '<div class="clock" id="clock"></div>' : ''}<button class="btn primary" data-act="submit">제출하고 채점</button></div>
    <div class="qlist">${s.qids.map((id, i) => qCard(QS[id], i + 1, { order: s.order[id], sel: s.ans[id], guess: s.guess[id] })).join('')}</div>
    <div class="qend"><button class="btn primary big" data-act="submit">제출하고 채점</button><button class="link" data-act="quit">그만두기 (기록되지 않음)</button></div>`;
  view.oninput = (e) => {
    const el = e.target;
    if (el.dataset.guess) { s.guess[el.dataset.guess] = el.checked; keepSession(); return; }
    const id = el.dataset.q; if (!id) return;
    if (el.type === 'radio') s.ans[id] = Number(el.value);
    else { const a = Array.isArray(s.ans[id]) ? s.ans[id] : []; a[Number(el.dataset.i)] = el.value; s.ans[id] = a; }
    keepSession(); $('#q-count').textContent = count();
  };
  if (s.minutes) {
    const tick = () => {
      const left = s.minutes * 60 - Math.floor((Date.now() - s.t0) / 1000);
      const el = $('#clock'); if (!el) return;
      if (left <= 0) { el.textContent = '시간 종료'; toast('시간이 끝나 자동 제출합니다.'); submitQuiz(true); return; }
      el.textContent = `남은 시간 ${Math.floor(left / 60)}:${pad(left % 60)}`; el.classList.toggle('hot', left < 300);
    };
    tick(); timer = setInterval(tick, 1000);
  }
}

/* ───────── 화면: 채점 결과 ───────── */
function vResult() {
  if (!result) { try { result = JSON.parse(ss.get(SR)); } catch (e) {} }
  if (!result) { location.hash = '#today'; return; }
  const r = result, wrong = r.items.filter((i) => !i.ok && QS[i.qid]);
  const score = pct(r.correct, r.total);
  let mockHtml = '';
  if (r.kind === 'mock' && r.mock) {
    const ex = EX[r.examId], m = r.mock;
    const rows = ex.subjects.filter((s) => r.bySubject[s.id]).map((s) => { const o = r.bySubject[s.id], sc = pct(o.ok, o.n), fail = m.passSubject && sc < m.passSubject; return { t: s.title, o, sc, fail }; });
    const anyFail = rows.some((x) => x.fail), pass = score >= m.passTotal && !anyFail;
    mockHtml = `<div class="verdict ${pass ? 'pass' : 'fail'}">${pass ? '합격권입니다' : anyFail ? '과락 과목이 있어 불합격입니다' : `합격선(${m.passTotal}점)에 못 미쳤습니다`}</div><div class="tw"><table><thead><tr><th>과목</th><th>맞힌 수</th><th>점수</th><th>판정</th></tr></thead><tbody>${rows.map((x) => `<tr><td>${esc(x.t)}</td><td>${x.o.ok}/${x.o.n}</td><td>${x.sc}점</td><td>${x.fail ? '<span class="bad">과락</span>' : '통과'}</td></tr>`).join('')}</tbody></table></div>`;
  }
  let nextBtn = '';
  if (r.kind === 'concept' && r.conceptId && CON[r.conceptId]) {
    const ex = EX[CON[r.conceptId].examId], p = plan(ex);
    const nx = p.todo[0] || p.next;
    nextBtn = nx ? `<a class="btn primary" href="#concept-${nx}">다음 개념: ${esc(CON[nx].title)}</a>` : '';
  }
  const msg = score === 100 ? '전부 맞혔습니다.' : score >= 80 ? '잘하고 있습니다. 틀린 문제의 해설만 확인하세요.' : score >= 60 ? '합격선 근처입니다. 틀린 문제의 개념을 다시 읽어 보세요.' : '개념을 다시 읽고 틀린 문제를 다시 풀어 보세요.';
  view.innerHTML = `<header class="top"><div><h1>채점 결과</h1><div class="dim">${esc(r.title)}</div></div></header>
    <section class="card score"><div class="score-n">${r.correct}<span> / ${r.total}</span></div><div><div class="score-p">${score}점</div><div class="dim">${msg}</div><div class="dim">틀린 문제 ${wrong.length}개는 오답노트에 들어갔고, 내일 복습에 다시 나옵니다.</div></div></section>
    ${mockHtml}
    <div class="actions">${wrong.length ? '<button class="btn" data-act="retry-wrong">틀린 문제 다시 풀기</button>' : ''}${nextBtn}<a class="btn ${nextBtn ? '' : 'primary'}" href="#today">오늘 화면으로</a>${wrong.length && wrong.length < r.total ? `<label class="guess"><input type="checkbox" id="only-wrong"> 틀린 문제만 보기</label>` : ''}</div>
    <div class="qlist" id="res-list">${r.items.filter((i) => QS[i.qid]).map((it, i) => qCard(QS[it.qid], i + 1, { item: it, order: it.order })).join('')}</div>`;
  const ow = $('#only-wrong'); if (ow) ow.onchange = () => $('#res-list').classList.toggle('only-wrong', ow.checked);
}

/* ───────── 화면: 문제 (기록 / 골라 풀기) ───────── */
let probShown = 30;
function vProblems(tab) {
  tab = tab || 'history';
  const tabs = `<div class="tabs"><a class="tab ${tab === 'history' ? 'on' : ''}" href="#problems-history">푼 문제 기록</a><a class="tab ${tab === 'pick' ? 'on' : ''}" href="#problems-pick">골라 풀기</a></div>`;
  if (tab === 'pick') {
    const exId = ss.get('pick-ex') || defaultExam(), ex = EX[exId] || LIVE()[0];
    const pool = (sid, src) => ex.readyIds.filter((id) => !sid || CON[id].subjectId === sid).flatMap((id) => CON[id].qids).filter((q) => src === 'new' ? !state.q[q] : src === 'wrong' ? state.q[q]?.wrong : true);
    view.innerHTML = `<header class="top"><div><h1>문제</h1><div class="dim">원하는 범위를 골라 섞어서 풉니다. 여러 단원을 섞어 풀면 실전에서 더 잘 떠오릅니다.</div></div></header>${tabs}
      <section class="card form"><label>시험<select id="p-ex">${LIVE().filter((e) => e.readyIds.length).map((e) => `<option value="${e.id}" ${e.id === ex.id ? 'selected' : ''}>${esc(e.title)}</option>`).join('')}</select></label>
      <label>과목<select id="p-sub"><option value="">전체 과목</option>${ex.subjects.map((s) => `<option value="${s.id}">${esc(s.title)}</option>`).join('')}</select></label>
      <label>범위<select id="p-src"><option value="all">전체 문제</option><option value="new">아직 안 푼 문제</option><option value="wrong">틀린 적 있는 문제</option></select></label>
      <label>문제 수<select id="p-n"><option>10</option><option selected>20</option><option>30</option><option>50</option></select></label>
      <div class="dim" id="p-info"></div><button class="btn primary" data-act="pick-start">문제 풀기</button></section>`;
    const info = () => { $('#p-info').textContent = `해당 문제 ${pool($('#p-sub').value, $('#p-src').value).length}개`; };
    $('#p-ex').onchange = (e) => { ss.set('pick-ex', e.target.value); render(); };
    $('#p-sub').onchange = info; $('#p-src').onchange = info; info();
    vProblems.pool = pool; vProblems.ex = ex;
    return;
  }
  const f = ss.get('hist-f') || 'all';
  const all = Object.keys(state.q).filter((id) => QS[id] && state.q[id].last).sort((a, b) => state.q[b].last.ts - state.q[a].last.ts);
  const list = all.filter((id) => (f === 'all' ? true : f === 'ok' ? state.q[id].last.ok : !state.q[id].last.ok));
  const tq = all.filter((id) => state.q[id].last.d === today());
  view.innerHTML = `<header class="top"><div><h1>문제</h1><div class="dim">지금까지 푼 문제 ${all.length}개 · 전체 ${Object.keys(QS).length}개</div></div></header>${tabs}
    <div class="actions"><select id="h-f"><option value="all">전체</option><option value="no" ${f === 'no' ? 'selected' : ''}>마지막에 틀린 문제</option><option value="ok" ${f === 'ok' ? 'selected' : ''}>마지막에 맞힌 문제</option></select>${tq.length ? `<button class="btn" data-act="redo-today">오늘 푼 ${tq.length}문제 다시 풀기</button>` : ''}</div>
    ${list.length ? `<div class="hlist">${list.slice(0, probShown).map((id) => { const q = QS[id], r = state.q[id]; return `<details class="hrow"><summary><span class="res ${r.last.ok ? 'ok' : 'no'}">${r.last.ok ? '정답' : '오답'}</span><span class="tt">${esc(q.stem.replace(/\s+/g, ' ').slice(0, 70))}</span><span class="dim">${kdate(r.last.d)} · ${r.n}회</span></summary>${qCard(q, '', { item: { qid: id, ok: r.last.ok, sel: r.last.sel, guess: r.last.guess }, retry: true })}</details>`; }).join('')}</div>${list.length > probShown ? '<button class="btn" data-act="more-hist">더 보기</button>' : ''}` : empty('아직 푼 문제가 없습니다. 오늘 화면에서 공부를 시작하세요.')}`;
  $('#h-f').onchange = (e) => { ss.set('hist-f', e.target.value); probShown = 30; render(); };
  vProblems.today = tq;
}

/* ───────── 화면: 오답노트 ───────── */
function vWrong(examId) {
  const ex = EX[examId] || EX[defaultExam()];
  if (!ex) { view.innerHTML = empty('콘텐츠가 없습니다.'); return; }
  const weakOnly = ss.get('wrong-all') !== '1';
  let ids = Object.keys(state.q).filter((id) => QS[id] && state.q[id].wrong > 0 && CON[QS[id].conceptId].examId === ex.id && (!weakOnly || state.q[id].box <= 3));
  if (PLUS) ids = PLUS.whyFilter(ids);
  const by = {};
  ids.forEach((id) => (by[QS[id].conceptId] = by[QS[id].conceptId] || []).push(id));
  const order = ex.conceptIds.filter((c) => by[c]);
  const manual = state.manual.filter((m) => m.examId === ex.id);
  const groups = order.map((cid) => `<section class="wgroup"><div class="wgroup-h"><a href="#concept-${cid}"><b>${esc(CON[cid].title)}</b></a><span class="dim">${esc(CON[cid].subjectTitle)} · 틀린 문제 ${by[cid].length}개</span><a class="link" href="#concept-${cid}">개념 다시 보기</a></div>${by[cid].map((id) => { const r = state.q[id]; return `<details class="hrow"><summary><span class="res no">${r.wrong}회 틀림</span><span class="tt">${esc(QS[id].stem.replace(/\s+/g, ' ').slice(0, 70))}</span><span class="dim">${r.last.ok ? '최근 정답' : '최근 오답'} · 다음 복습 ${kdate(r.due)}</span></summary>${qCard(QS[id], '', { item: { qid: id, ok: r.last.ok, sel: r.last.sel, guess: r.last.guess }, retry: true })}</details>`; }).join('')}</section>`).join('');
  view.innerHTML = `<header class="top"><div><h1>오답노트</h1><div class="dim">틀린 문제가 개념별로 모입니다. 세 번 연속 맞히면 '약한 문제'에서 빠집니다.</div></div></header>${examTabs(ex.id, 'wrong')}${PLUS ? PLUS.whyPanel(ex) : ''}
    <div class="actions">${ids.length ? `<button class="btn primary" data-act="wrong-quiz" data-ex="${ex.id}">오답 다시 풀기 (${Math.min(ids.length, 30)}문제)</button>` : ''}<label class="guess"><input type="checkbox" id="w-all" ${weakOnly ? '' : 'checked'}> 이미 익힌 문제도 보기</label></div>
    ${groups || empty(weakOnly ? '약한 문제가 없습니다.' : '틀린 문제가 없습니다.')}
    <section class="card"><h2>직접 추가한 오답</h2><p class="dim">CBT 사이트나 교재에서 틀린 문제를 적어 두는 곳입니다.</p>
      ${manual.map((m) => `<div class="mrow"><div><div class="dim">${kdate(m.d)}</div><div class="mq">${stemHtml(m.q)}</div><div class="ma"><b>정답·메모</b> ${stemHtml(m.a)}</div></div><button class="link" data-act="manual-del" data-id="${m.id}">삭제</button></div>`).join('')}
      <div class="form col"><textarea id="m-q" rows="3" placeholder="틀린 문제 내용"></textarea><textarea id="m-a" rows="2" placeholder="정답과 기억할 점"></textarea><button class="btn" data-act="manual-add" data-ex="${ex.id}">오답 추가</button></div></section>`;
  $('#w-all').onchange = (e) => { ss.set('wrong-all', e.target.checked ? '1' : '0'); render(); };
  vWrong.ids = ids;
}

/* ───────── 화면: 모의고사 ───────── */
function mockPick(ex) {
  const m = ex.mock, out = [];
  const mcOnly = ex.mock.mc ?? (ex.id.endsWith('-w') || ex.id === 'sqld');
  const bySub = (sid) => shuffle(ex.readyIds.filter((id) => CON[id].subjectId === sid).flatMap((id) => CON[id].qids).filter((q) => !mcOnly || QS[q].type === 'mc'));
  if (m.perSubject || m.counts) for (const s of ex.subjects) out.push(...bySub(s.id).slice(0, m.counts ? m.counts[s.id] || 0 : m.perSubject));
  else {
    // 과목별 문제 수 비율로 나누되 합계가 정확히 m.total 이 되게 (최대 나머지 방식)
    const all = ex.subjects.map((s) => bySub(s.id)), total = all.reduce((n, a) => n + a.length, 0);
    const want = Math.min(m.total, total);
    const raw = all.map((a) => (want * a.length) / Math.max(1, total));
    const take = raw.map(Math.floor);
    let left = want - take.reduce((n, k) => n + k, 0);
    raw.map((r, i) => [r - Math.floor(r), i]).sort((x, y) => y[0] - x[0]).forEach(([, i]) => { if (left > 0 && take[i] < all[i].length) { take[i]++; left--; } });
    all.forEach((a, i) => out.push(...a.slice(0, take[i])));
  }
  return out;
}
function vMock(examId) {
  const ex = EX[examId] || EX[defaultExam()];
  if (!ex) { view.innerHTML = empty('콘텐츠가 없습니다.'); return; }
  const m = ex.mock, n = mockPick(ex).length, p = plan(ex);
  const want = m.total || ex.subjects.reduce((k, s) => k + (m.counts ? m.counts[s.id] || 0 : m.perSubject), 0);
  const hist = state.sessions.filter((s) => s.kind === 'mock' && s.examId === ex.id).slice(-10).reverse();
  view.innerHTML = `<header class="top"><div><h1>모의고사</h1><div class="dim">${esc(ex.mockNote || '실제 시험과 같은 문항 수와 시간으로 풉니다.')}</div></div></header>${examTabs(ex.id, 'mock')}
    <section class="card"><h2>${esc(ex.title)}</h2>
      <ul class="plain"><li>문항 수: <b>${n}문제</b>${n < want ? ` <span class="bad">(실제 ${want}문제, 준비된 문제가 부족합니다)</span>` : ''}</li><li>제한 시간: <b>${m.minutes}분</b> (시간이 끝나면 자동 제출)</li><li>합격 기준: 평균 ${m.passTotal}점 이상${m.passSubject ? `, 과목별 ${m.passSubject}점 미만 과락` : ''}</li>${ex.format?.notes ? `<li class="dim">${esc(ex.format.notes)}</li>` : ''}</ul>
      ${p.undone.length ? `<p class="dim">아직 공부하지 않은 개념 ${p.undone.length}개의 문제도 섞여 나옵니다.</p>` : ''}
      <button class="btn primary big" data-act="mock-start" data-ex="${ex.id}" ${n ? '' : 'disabled'}>모의고사 시작</button></section>
    <section class="card"><h2>지난 기록</h2>${hist.length ? `<div class="tw"><table><thead><tr><th>날짜</th><th>점수</th><th>맞힌 수</th><th>걸린 시간</th></tr></thead><tbody>${hist.map((h) => `<tr><td>${kdate(h.d)}</td><td><b>${pct(h.correct, h.total)}점</b></td><td>${h.correct}/${h.total}</td><td>${Math.round(h.sec / 60)}분</td></tr>`).join('')}</tbody></table></div>` : '<p class="dim">아직 본 모의고사가 없습니다.</p>'}</section>`;
}

/* ───────── 화면: 통계 ───────── */
function vStats() {
  const t = today();
  const qs = Object.keys(state.q).filter((id) => QS[id]);
  let n = 0, ok = 0; qs.forEach((id) => state.q[id].hist.forEach((h) => { n++; ok += h[1]; }));
  const days = new Set(state.sessions.map((s) => s.d));
  let streak = 0; for (let d = days.has(t) ? t : addDays(t, -1); days.has(d); d = addDays(d, -1)) streak++;
  const doneAll = Object.keys(state.concepts).filter((id) => CON[id] && state.concepts[id].done).length;
  const last14 = Array.from({ length: 14 }, (_, i) => addDays(t, i - 13)).map((d) => ({ d, n: state.sessions.filter((s) => s.d === d).reduce((k, s) => k + s.total, 0) }));
  const mx = Math.max(1, ...last14.map((x) => x.n));
  const exHtml = LIVE().filter((ex) => ex.readyIds.length).map((ex) => `<section class="card"><h2>${examChip(ex)} ${esc(ex.title)}</h2><div class="tw"><table><thead><tr><th>과목</th><th>진도</th><th>정답률</th><th>푼 횟수</th></tr></thead><tbody>${ex.subjects.map((s) => {
    const ids = s.units.flatMap((u) => u.concepts.map((c) => c.id)).filter((id) => CON[id].ready);
    const dn = ids.filter((id) => state.concepts[id]?.done).length;
    const st = ids.map(conceptStat).reduce((a, b) => ({ n: a.n + b.n, ok: a.ok + b.ok }), { n: 0, ok: 0 });
    const acc = pct(st.ok, st.n);
    return `<tr><td>${esc(s.title)}</td><td><span class="bar wide"><i style="width:${pct(dn, ids.length)}%"></i></span> ${dn}/${ids.length}</td><td>${st.n ? `<b class="${acc < 60 ? 'bad' : acc >= 80 ? 'good' : ''}">${acc}%</b>` : '-'}</td><td>${st.n}</td></tr>`;
  }).join('')}</tbody></table></div></section>`).join('');
  const weak = Object.keys(CON).filter((id) => CON[id].ready && !isOff(CON[id].examId)).map((id) => ({ id, ...conceptStat(id) })).filter((x) => x.n >= 3 && x.ok / x.n < 0.7).sort((a, b) => a.ok / a.n - b.ok / b.n).slice(0, 10);
  view.innerHTML = `<header class="top"><div><h1>통계</h1><div class="dim">어디가 약한지 확인하고 그 개념부터 다시 봅니다.</div></div></header>
    <div class="kpis"><div class="kpi"><div class="kpi-n">${doneAll}</div><div class="dim">완료한 개념</div></div><div class="kpi"><div class="kpi-n">${n}</div><div class="dim">푼 문제 (누적)</div></div><div class="kpi"><div class="kpi-n">${n ? pct(ok, n) + '%' : '-'}</div><div class="dim">전체 정답률</div></div><div class="kpi"><div class="kpi-n">${streak}일</div><div class="dim">연속 학습</div></div></div>
    ${PLUS ? PLUS.passPanel() : ''}<section class="card"><h2>최근 14일 푼 문제 수</h2><div class="days">${last14.map((x) => `<div class="day"><div class="day-n">${x.n || ''}</div><div class="day-b"><i style="height:${(x.n / mx) * 100}%"></i></div><div class="day-d">${parse(x.d).getDate()}</div></div>`).join('')}</div></section>
    <section class="card"><h2>약한 개념</h2>${weak.length ? weak.map((x) => `<a class="trow" href="#concept-${x.id}"><span class="res no">${pct(x.ok, x.n)}%</span><span class="tt">${esc(CON[x.id].title)}<span class="dim"> · ${esc(EX[CON[x.id].examId].short)} · ${esc(CON[x.id].subjectTitle)}</span></span><span class="dim">${x.ok}/${x.n}</span></a>`).join('') : '<p class="dim">정답률 70% 미만인 개념이 없습니다. (3회 이상 푼 개념 기준)</p>'}</section>${exHtml}`;
}

/* ───────── 화면: CBT 기출 ───────── */
// 처음 세 자격증의 주소는 2026-12-10에 직접 접속해 확인했다. 그 밖의 시험은 2027-01-01에 검색 결과와 공식 안내로 확인했다.
// 설정에서 켠 시험만 화면에 나온다.
const CBT_LINKS = [
  { examId: 'gisa-w', title: '정보처리기사 필기', links: [
    { name: '정보처리기사 필기 기출 CBT', site: 'comcbt.com', url: 'https://www.comcbt.com/xe/iz', note: '회차를 골라 풀고 바로 채점된다. 2026년까지의 5과목 100문항 기준 기출이라 2027 개편(4과목 80문항)과 과목 구성이 다르다. 개념이 같은 문제는 그대로 연습이 된다.' },
    { name: '큐넷 CBT 웹체험', site: 'q-net.or.kr', url: 'https://www.q-net.or.kr/cbt/index.html', note: '실제 시험장과 같은 CBT 화면을 미리 체험한다. 문제는 샘플이므로 화면 조작 연습용이다.' },
  ] },
  { examId: 'comm-w', title: '정보통신기능사 필기', links: [
    { name: '정보통신기능사 필기 기출 CBT', site: 'comcbt.com', url: 'https://www.comcbt.com/xe/cad', note: '2026년에 새로 생긴 종목이라 회차가 적다. 통합 전 통신선로기능사 기출도 이 페이지로 연결된다.' },
    { name: '통신기기기능사 필기 기출 CBT (통합 전 종목)', site: 'comcbt.com', url: 'https://www.comcbt.com/xe/cac', note: '정보통신기능사로 통합되기 전 종목이다. 출제기준이 달라 범위 밖 문제(회로 이론 등)가 섞여 있으니, 이 프로그램 개념에 없는 문제는 넘어가도 된다.' },
  ] },
  { examId: 'comm-p', title: '정보통신기능사 실기', links: [
    { name: 'KCA 자료실 · 공개문제', site: 'cq.or.kr', url: 'https://www.cq.or.kr/qh_cusgm05_001.do', note: '「정보통신기능사 실기 샘플문제」를 내려받는 곳이다. 실기는 이 샘플문제 그대로 연습한다.' },
  ] },
  { examId: 'sqld', title: 'SQLD', links: [
    { name: '데이터자격검정 · SQL 개발자 안내', site: 'dataq.or.kr', url: 'https://www.dataq.or.kr/www/sub/a_04.do', note: 'SQLD는 기출문제가 공식 공개되지 않는다. 이 프로그램의 모의고사(50문항 90분)로 실전 연습을 하고, 시험 범위와 일정은 이 공식 페이지에서 확인한다.' },
  ] },
  { examId: 'gisan-w', title: '정보처리산업기사 필기', links: [
    { name: '정보처리산업기사 필기 기출 CBT', site: 'comcbt.com', url: 'https://www.comcbt.com/xe/j3', note: '회차를 골라 풀고 바로 채점된다. 오래된 회차는 지금 출제기준과 과목이 다르니 최근 것부터 푼다. 연도가 아직 오지 않은 회차는 실제 기출이 아니라 사이트가 만든 모의 문제로 보이니, 지난 연도 회차부터 푼다.' },
  ] },
  { examId: 'prog-w', title: '프로그래밍기능사 필기', links: [
    { name: '프로그래밍기능사 필기 기출 CBT', site: 'comcbt.com', url: 'https://www.comcbt.com/xe/j1', note: '2026년에 정보처리기능사에서 이름과 출제기준이 바뀐 시험이다. 옛 회차에는 지금 범위 밖 문제가 섞여 있으니 이 프로그램 개념에 없는 문제는 넘어가도 된다. 연도가 아직 오지 않은 회차는 실제 기출이 아니라 사이트가 만든 모의 문제로 보이니, 지난 연도 회차부터 푼다.' },
  ] },
  { examId: 'linux2-1', title: '리눅스마스터 2급 1차', links: [
    { name: '리눅스마스터 2급 기출 CBT', site: 'comcbt.com', url: 'https://www.comcbt.com/xe/r2', note: '2차(80문항) 위주의 기출이다. 1차 범위의 문제도 들어 있어 개념을 끝낸 뒤 연습용으로 쓴다.' },
    { name: 'KAIT 문제공개', site: 'ihd.or.kr', url: 'https://www.ihd.or.kr/guidequestion.do', note: '주관 기관이 시행 6개월 안의 기출문제를 공개하는 곳이다.' },
  ] },
  { examId: 'linux2-2', title: '리눅스마스터 2급 2차', links: [
    { name: '리눅스마스터 2급 기출 CBT', site: 'comcbt.com', url: 'https://www.comcbt.com/xe/r2', note: '회차를 골라 풀고 바로 채점된다. 2021년부터의 회차는 응시자가 되살린 문제라 실제와 조금 다를 수 있다.' },
    { name: 'KAIT 문제공개', site: 'ihd.or.kr', url: 'https://www.ihd.or.kr/guidequestion.do', note: '주관 기관이 시행 6개월 안의 기출문제를 공개하는 곳이다.' },
  ] },
  { examId: 'linux1-1', title: '리눅스마스터 1급 1차', links: [
    { name: '리눅스마스터 1급 기출 CBT', site: 'comcbt.com', url: 'https://www.comcbt.com/xe/r1', note: '1차(100문항) 기출을 회차별로 푼다. 최근 회차에는 응시자가 되살린 문제가 섞여 있다.' },
    { name: 'KAIT 문제공개', site: 'ihd.or.kr', url: 'https://www.ihd.or.kr/guidequestion.do', note: '주관 기관이 시행 6개월 안의 기출문제를 공개하는 곳이다. 2차 문제도 여기서 찾는다.' },
  ] },
  { examId: 'net2-w', title: '네트워크관리사 2급 필기', links: [
    { name: '네트워크관리사 2급 필기 기출 CBT', site: 'comcbt.com', url: 'https://www.comcbt.com/xe/jf', note: '회차를 골라 풀고 바로 채점된다. 최근 회차까지 올라와 있다.' },
    { name: '협회 자료실 · 기출문제', site: 'icqa.or.kr', url: 'https://www.icqa.or.kr/cn/board/dataroom', note: '주관 협회가 정기시험 기출문제 파일을 올리는 곳이다.' },
  ] },
  { examId: 'soc2-w', title: '사회조사분석사 2급 필기', links: [
    { name: '사회조사분석사 2급 필기 기출 CBT', site: 'comcbt.com', url: 'https://www.comcbt.com/xe/s2', note: '회차를 골라 풀고 바로 채점된다. 지금 출제기준과 과목 구성이 다른 회차가 있으니 이 프로그램 개념에 없는 문제는 넘어가도 된다.' },
  ] },
  { examId: 'sec-w', title: '정보보안기사 필기', links: [
    { name: '정보보안기사 필기 기출 CBT', site: 'comcbt.com', url: 'https://www.comcbt.com/xe/ccw', note: '회차를 골라 풀고 바로 채점된다. 법규 문제는 그 뒤에 법이 바뀌었을 수 있으니 이 프로그램 본문과 견주어 본다. 연도가 아직 오지 않은 회차는 실제 기출이 아니라 사이트가 만든 모의 문제로 보이니, 지난 연도 회차부터 푼다.' },
  ] },
  { examId: 'commgi-w', title: '정보통신기사 필기', links: [
    { name: '정보통신기사 필기 기출 CBT', site: 'comcbt.com', url: 'https://www.comcbt.com/xe/cey', note: '회차를 골라 풀고 바로 채점된다. 지금 출제기준과 과목 구성이 다른 회차가 있다. 연도가 아직 오지 않은 회차는 실제 기출이 아니라 사이트가 만든 모의 문제로 보이니, 지난 연도 회차부터 푼다.' },
  ] },
  { examId: 'bigdata-w', title: '빅데이터분석기사 필기', links: [
    { name: '빅데이터분석기사 필기 문제 CBT', site: 'comcbt.com', url: 'https://www.comcbt.com/xe/cic', note: '실제 기출문제는 공개되지 않는다. 여기 있는 문제는 사이트가 만든 모의 문제로 보이니 연습용으로만 쓴다.' },
    { name: '데이터자격검정 · 시험 안내', site: 'dataq.or.kr', url: 'https://www.dataq.or.kr/www/sub/a_07.do', note: '시험 범위와 일정을 공식 페이지에서 확인한다.' },
  ] },
  { examId: 'adsp', title: 'ADsP', links: [
    { name: '데이터자격검정 · 시험 안내', site: 'dataq.or.kr', url: 'https://www.dataq.or.kr/www/sub/a_06.do', note: '기출문제가 공식 공개되지 않는다. 이 프로그램의 모의고사로 실전 연습을 하고, 시험 범위와 일정은 이 공식 페이지에서 확인한다.' },
  ] },
  { examId: 'adp-w', title: 'ADP 필기', links: [
    { name: '데이터자격검정 · 시험 안내', site: 'dataq.or.kr', url: 'https://www.dataq.or.kr/www/sub/a_05.do', note: '기출문제가 공식 공개되지 않는다. 이 프로그램의 모의고사로 실전 연습을 하고, 시험 범위와 일정은 이 공식 페이지에서 확인한다.' },
  ] },
  { examId: 'dasp', title: 'DAsP', links: [
    { name: '데이터자격검정 · 시험 안내', site: 'dataq.or.kr', url: 'https://www.dataq.or.kr/www/sub/a_02.do', note: '기출문제가 공식 공개되지 않는다. 이 프로그램의 모의고사로 실전 연습을 하고, 시험 범위와 일정은 이 공식 페이지에서 확인한다.' },
  ] },
  { examId: 'dap', title: 'DAP', links: [
    { name: '데이터자격검정 · 시험 안내', site: 'dataq.or.kr', url: 'https://www.dataq.or.kr/www/sub/a_01.do', note: '기출문제가 공식 공개되지 않는다. 이 프로그램의 모의고사로 실전 연습을 하고, 시험 범위와 일정은 이 공식 페이지에서 확인한다.' },
  ] },
  { examId: 'sqlp', title: 'SQLP', links: [
    { name: '데이터자격검정 · 시험 안내', site: 'dataq.or.kr', url: 'https://www.dataq.or.kr/www/sub/a_03.do', note: '기출문제가 공식 공개되지 않는다. 이 프로그램의 모의고사로 실전 연습을 하고, 시험 범위와 일정은 이 공식 페이지에서 확인한다.' },
  ] },
  { examId: 'hist', title: '한국사능력검정시험 심화', links: [
    { name: '한국사능력검정시험 기출문제', site: 'historyexam.go.kr', url: 'https://www.historyexam.go.kr/web/qbank/res', note: '국사편찬위원회가 지난 회차의 문제지와 정답표를 공개하는 곳이다. 80분을 재고 한 회분을 풀어 본다.' },
  ] },
];
const SIGNUP = [
  { name: '큐넷 (정보처리기사·산업기사, 프로그래밍기능사, 사회조사분석사 접수)', url: 'https://www.q-net.or.kr/', for: ['gisa', 'gisan', 'prog', 'soc2'] },
  { name: 'KCA 국가기술자격검정 (정보통신기능사·기사, 정보보안기사 접수)', url: 'https://www.cq.or.kr/', for: ['comm', 'commgi', 'sec'] },
  { name: '데이터자격검정 (SQL·데이터아키텍처·데이터분석 접수·일정)', url: 'https://www.dataq.or.kr/www/accept/schedule.do', for: ['sqld', 'sqlp', 'dasp', 'dap', 'adsp', 'adp', 'bigdata'] },
  { name: 'KAIT 자격검정 (리눅스마스터 접수)', url: 'https://www.ihd.or.kr/', for: ['linux1', 'linux2'] },
  { name: '한국정보통신자격협회 (네트워크관리사 접수)', url: 'https://www.icqa.or.kr/cn/page/accept', for: ['net2'] },
  { name: '한국사능력검정시험 (접수·일정)', url: 'https://www.historyexam.go.kr/', for: ['hist'] },
];
// 점수 색을 정하는 합격선 (따로 없으면 60점)
const PASS_AT = { sqlp: 75, dap: 75, 'adp-w': 70 };
const passAt = (id) => PASS_AT[id] || 60;
function vCbt() {
  const log = state.cbt.slice().reverse();
  const by = {};
  const live = CBT_LINKS.filter((g) => EX[g.examId] && !isOff(g.examId)), links = live.length ? live : CBT_LINKS.filter((g) => EX[g.examId] && !EX[g.examId].opt);
  const on = new Set(ST.exams.filter((e) => !isOff(e.id)).map((e) => e.id.replace(/-.*$/, '')));
  const signup = SIGNUP.filter((l) => l.for.some((k) => on.has(k)));
  state.cbt.forEach((r) => (by[r.examId] = by[r.examId] || []).push(r.score));
  const card = (g) => {
    const ex = EX[g.examId], sc = by[g.examId] || [];
    const recent = sc.slice(-5), avg = recent.length ? Math.round(recent.reduce((a, b) => a + b, 0) / recent.length) : null;
    return `<section class="card"><h2>${ex ? examChip(ex) + ' ' : ''}${esc(g.title)}</h2>
      ${sc.length ? `<p class="dim">기출 ${sc.length}회분 기록 · 최근 ${recent.length}회 평균 <b class="${avg >= passAt(g.examId) ? 'good' : 'bad'}">${avg}점</b></p>` : ''}
      <div class="links">${g.links.map((l) => `<a class="lk" href="${esc(l.url)}" target="_blank" rel="noopener"><span class="lk-t">${esc(l.name)} <span class="lk-go">열기 ↗</span></span><span class="lk-s">${esc(l.site)}</span><span class="lk-n">${esc(l.note)}</span></a>`).join('')}</div></section>`;
  };
  view.innerHTML = `<header class="top"><div><h1>CBT 기출</h1><div class="dim">실제 기출은 외부 CBT 사이트에서 풀고, 점수와 틀린 문제를 여기에 남깁니다. 링크는 새 창으로 열립니다.</div></div></header>
    <section class="card how"><h2>이렇게 쓰세요</h2><ol>
      <li>이 프로그램에서 해당 과목 개념을 한 번 끝낸 뒤 기출을 푼다. (개념 없이 기출부터 풀면 답만 외우게 된다)</li>
      <li>CBT 사이트에서 한 회분을 시간을 재고 풀고, 아래에 <b>점수를 기록</b>한다.</li>
      <li>틀린 문제는 <a href="#wrong">오답노트</a>의 '직접 추가한 오답'에 적는다.</li>
      <li>최근 5회 평균이 안정적으로 합격 점수(대부분 60점)를 넘으면 합격권이다. 목표는 그보다 10점 위.</li></ol></section>
    ${links.map(card).join('')}
    <section class="card"><h2>기출 점수 기록</h2>
      <div class="form"><label>시험<select id="cb-ex">${links.filter((g) => g.examId !== 'comm-p').map((g) => `<option value="${g.examId}">${esc(g.title)}</option>`).join('')}</select></label>
        <label>회차<input type="text" id="cb-round" placeholder="예: 2022년 1회"></label>
        <label>점수 (100점 만점)<input type="text" id="cb-score" inputmode="numeric" placeholder="예: 72" style="width:110px"></label>
        <button class="btn primary" data-act="cbt-add">기록</button></div>
      ${log.length ? `<div class="tw" style="margin-top:14px"><table><thead><tr><th>날짜</th><th>시험</th><th>회차</th><th>점수</th><th></th></tr></thead><tbody>${log.map((r) => `<tr><td>${kdate(r.d)}</td><td>${esc(EX[r.examId]?.short || r.examId)}</td><td>${esc(r.round)}</td><td><b class="${r.score >= passAt(r.examId) ? 'good' : 'bad'}">${r.score}점</b></td><td><button class="link" data-act="cbt-del" data-id="${r.id}">삭제</button></td></tr>`).join('')}</tbody></table></div>` : '<p class="dim" style="margin-top:12px">아직 기록이 없습니다.</p>'}</section>
    <section class="card"><h2>원서 접수·일정</h2><div class="links">${(signup.length ? signup : SIGNUP).map((l) => `<a class="lk small" href="${esc(l.url)}" target="_blank" rel="noopener"><span class="lk-t">${esc(l.name)} <span class="lk-go">열기 ↗</span></span></a>`).join('')}</div></section>`;
}

/* ───────── 화면: 설정 ───────── */
function vSettings() {
  view.innerHTML = `<header class="top"><div><h1>설정</h1><div class="dim">공부할 시험, 날짜, 화면을 정합니다.</div></div></header>
    ${EXAMS.profileCards()}
    <section class="card"><h2>화면</h2><div class="seg" role="group" aria-label="화면 모드">${[['system', '기기 설정 따르기'], ['light', '밝게'], ['dark', '어둡게']].map(([k, t]) => `<button type="button" class="${getTheme() === k ? 'on' : ''}" data-act="theme" data-t="${k}" aria-pressed="${getTheme() === k}">${t}</button>`).join('')}</div><p class="dim" style="margin:10px 0 0">이 기기에만 적용됩니다. 메뉴 옆 해·달 버튼으로도 바로 바꿀 수 있습니다.</p></section>
    ${EXAMS.settingsCard()}
    <section class="card"><h2>복습</h2><label class="inline">하루 복습 최대 문제 수 <select id="s-limit">${[20, 30, 40, 60, 100].map((v) => `<option ${v === (state.settings.reviewLimit || 40) ? 'selected' : ''}>${v}</option>`).join('')}</select></label>
      <p class="dim">틀린 문제는 1일 뒤, 맞힌 문제는 3일 → 7일 → 14일 → 30일 간격으로 다시 나옵니다. 시험 전날까지는 한 번씩 꼭 돌아오도록 간격이 줄어듭니다.</p></section>
    ${!inArtifact() && mode !== 'server' ? `<section class="card"><h2>폰·PC 동기화 (GitHub)</h2>${mode === 'db' && DB.kind === 'gist'
      ? `<p>연결됨: 학습 기록이 본인 GitHub의 <b>비공개 Gist</b>에 저장되고, 이 주소를 쓰는 다른 기기와 자동으로 합쳐집니다.</p><div class="actions"><button class="btn" data-act="gist-sync">지금 동기화</button><button class="btn danger" data-act="gist-off">이 기기 연결 해제</button></div>`
      : `<p class="dim">GitHub 토큰을 넣으면 학습 기록을 본인 GitHub의 비공개 Gist에 저장해 폰과 PC가 같은 기록을 씁니다. 토큰은 이 기기에만 저장됩니다.</p>
        <ol class="small-ol"><li><a href="https://github.com/settings/tokens/new?scopes=gist&description=%EB%BF%8C%EC%85%94%EB%BF%8C%EC%85%94" target="_blank" rel="noopener"><b>토큰 만들기 화면 열기</b></a> (GitHub 로그인 필요, 권한 gist가 미리 체크되어 있음)</li><li>Expiration을 시험이 끝난 뒤로 정하고 맨 아래 Generate token</li><li>나온 토큰(ghp_로 시작)을 복사해 아래에 붙여 넣기. 폰과 PC 각각 한 번씩 넣는다</li></ol>
        <div class="form"><label style="flex:1">GitHub 토큰<input type="password" id="g-token" autocomplete="off" placeholder="ghp_..." style="width:100%"></label><button class="btn primary" data-act="gist-on">연결</button></div>`}</section>` : ''}
    <section class="card"><details class="fold"><summary><h2>기록 백업·옮기기</h2><span class="dim">평소에는 쓸 일 없음</span></summary>
      <p class="dim">${mode === 'server' ? '기록은 이 폴더의 <code>data/progress.json</code> 파일에 저장되고 매일 백업됩니다.' : mode === 'db' && DB.kind === 'gist' ? '기록은 본인 GitHub의 비공개 Gist에 저장되어 폰과 PC에서 함께 쓰입니다.' : mode === 'db' ? '기록은 claude.ai 계정에 저장되어 폰과 PC에서 함께 쓰입니다.' : '<span class="bad">지금은 이 기기에만 저장되고 있습니다.</span>'}</p>
      <ul class="plain small-ol"><li><b>${mode === 'server' ? '기록 내보내기' : '기록 복사(백업)'}</b>: 토큰 만료 전이나 폰을 바꾸기 전에 백업해 둘 때</li><li><b>기록 불러오기</b>: 예전 claude.ai 주소나 PC 프로그램(<code>data/progress.json</code>)의 기록을 옮길 때. 지금 기록과 합쳐집니다</li></ul>
      <div class="actions"><button class="btn" data-act="export">${mode === 'server' ? '기록 내보내기' : '기록 복사(백업)'}</button><label class="btn">기록 불러오기<input type="file" id="s-import" accept=".json,application/json,text/plain" hidden></label><button class="btn danger" data-act="reset">기록 모두 지우기</button></div></details></section>
    <section class="card"><h2>오류 신고 목록</h2>${state.reports.length ? state.reports.slice().reverse().map((r) => `<div class="mrow"><div><div class="dim">${kdate(r.d)} · ${esc(r.target)}</div><div>${esc(r.memo)}</div></div><button class="link" data-act="report-del" data-id="${r.id}">삭제</button></div>`).join('') : '<p class="dim">신고한 내용이 없습니다. 문제나 개념에서 틀린 내용을 발견하면 "오류 신고"를 눌러 주세요.</p>'}</section>`;
  view.onchange = (e) => {
    const el = e.target;
    if (el.dataset.set && el.value) { const o = state.settings.exams[el.dataset.ex] || (state.settings.exams[el.dataset.ex] = {}); o[el.dataset.set] = el.value; state.settings.ts = Date.now(); save(); nav(); toast('저장했습니다.'); }
    if (el.id === 's-limit') { state.settings.reviewLimit = Number(el.value); state.settings.ts = Date.now(); save(); toast('저장했습니다.'); }
    if (el.id === 's-import' && el.files[0]) el.files[0].text().then((txt) => { try { state = merge(state, JSON.parse(txt)); save(); toast('기록을 불러와 지금 기록과 합쳤습니다.'); render(); } catch (err) { toast('불러올 수 없는 파일입니다.'); } });
  };
}

/* ───────── 동작 ───────── */
const acts = {
  review() { const ids = dueList().slice(0, state.settings.reviewLimit || 40); startQuiz({ kind: 'review', title: '오늘의 복습', qids: shuffle(ids) }); },
  'concept-quiz'(b) { const c = CON[b.dataset.c]; startQuiz({ kind: 'concept', title: c.title, qids: c.qids, conceptId: c.id, examId: c.examId }); },
  submit() { submitQuiz(false); },
  async quit() { if (await ask({ text: '풀던 문제를 그만둘까요? 지금까지 고른 답은 기록되지 않습니다.', ok: '그만두기', cancel: '계속 풀기', danger: true })) { clearInterval(timer); session = null; ss.del(SS); location.hash = '#today'; } },
  resume() { location.hash = '#quiz'; },
  'drop-session'() { ss.del(SS); session = null; render(); },
  'retry-wrong'() { startQuiz({ kind: 'retry', title: '틀린 문제 다시 풀기', qids: result.items.filter((i) => !i.ok).map((i) => i.qid), examId: result.examId }); },
  'retry-one'(b) { startQuiz({ kind: 'retry', title: '다시 풀기', qids: [b.dataset.q] }); },
  'redo-today'() { startQuiz({ kind: 'retry', title: '오늘 푼 문제 다시 풀기', qids: shuffle(vProblems.today) }); },
  'more-hist'() { probShown += 30; render(); },
  'pick-start'() { const ids = shuffle(vProblems.pool($('#p-sub').value, $('#p-src').value)).slice(0, Number($('#p-n').value)); startQuiz({ kind: 'custom', title: `${vProblems.ex.short} 골라 풀기`, qids: ids, examId: vProblems.ex.id }); },
  'wrong-quiz'(b) { startQuiz({ kind: 'wrong', title: '오답 다시 풀기', qids: shuffle(vWrong.ids).slice(0, 30), examId: b.dataset.ex }); },
  'mock-start'(b) { const ex = EX[b.dataset.ex]; startQuiz({ kind: 'mock', title: `${ex.title} 모의고사`, qids: mockPick(ex), examId: ex.id, minutes: ex.mock.minutes, mock: ex.mock }); },
  'start-now'(b) { (state.settings.exams[b.dataset.ex] || (state.settings.exams[b.dataset.ex] = {})).start = today(); state.settings.ts = Date.now(); save(); render(); },
  'manual-add'(b) { const q = $('#m-q').value.trim(), a = $('#m-a').value.trim(); if (!q) { toast('문제 내용을 적어 주세요.'); return; } state.manual.push({ id: Date.now(), examId: b.dataset.ex, q, a, d: today() }); save(); render(); },
  'manual-del'(b) { state.manual = state.manual.filter((m) => String(m.id) !== b.dataset.id); save(); render(); },
  async report(b) { const target = b.dataset.q ? `문제 ${b.dataset.q}` : `개념 ${b.dataset.c}`; const memo = await ask({ text: '어떤 점이 틀렸거나 이상한지 적어 주세요.', input: 'area', ok: '신고', placeholder: '예: 정답이 3번이 아니라 2번 같아요' }); if (memo && memo.trim()) { state.reports.push({ id: Date.now(), d: today(), target, memo: memo.trim() }); save(); toast('신고를 기록했습니다. 설정 화면에서 볼 수 있습니다.'); } },
  'report-del'(b) { state.reports = state.reports.filter((r) => String(r.id) !== b.dataset.id); save(); render(); },
  'cbt-add'() {
    const ex = $('#cb-ex').value, round = $('#cb-round').value.trim(), score = Number($('#cb-score').value);
    if (!round) { toast('회차를 적어 주세요. (예: 2022년 1회)'); return; }
    if (!(score >= 0 && score <= 100)) { toast('점수는 0~100 사이로 적어 주세요.'); return; }
    state.cbt.push({ id: Date.now(), d: today(), examId: ex, round, score }); save(); toast('기록했습니다.'); render();
  },
  async 'gist-on'() {
    const tok = ($('#g-token').value || '').trim();
    if (!tok) { toast('토큰을 붙여 넣어 주세요.'); return; }
    try { localStorage.setItem(GT, tok); localStorage.removeItem(GI); } catch (e) { toast('이 브라우저는 토큰을 저장할 수 없습니다.'); return; }
    toast('연결하는 중...');
    try {
      if (await connectDb()) { mode = 'db'; syncNote = ''; watchDb(); save(); toast('연결했습니다. 이제 기록이 GitHub에 저장됩니다.'); render(); }
    } catch (e) {
      if (e && e.code === 'auth') { try { localStorage.removeItem(GT); } catch (x) { /* 무시 */ } toast('토큰이 맞지 않거나 gist 권한이 없습니다.'); }
      else toast('지금은 연결할 수 없습니다. 인터넷 연결을 확인해 주세요.');
    }
  },
  'gist-off'() {
    try { localStorage.removeItem(GT); localStorage.removeItem(GI); } catch (e) { /* 무시 */ }
    DB.subs.forEach((u) => u()); DB.subs = []; DB.db = null; mode = 'local'; syncNote = '';
    toast('이 기기의 연결을 해제했습니다. 기록은 이 기기와 GitHub에 그대로 남아 있습니다.'); render();
  },
  async 'gist-sync'() { DB.stale = true; await flushDb(); toast(syncNote || '동기화했습니다.'); },
  theme(b) { setTheme(b.dataset.t); render(); },
  'cbt-del'(b) { state.cbt = state.cbt.filter((r) => String(r.id) !== b.dataset.id); save(); render(); },
  async export() {
    const body = JSON.stringify(state);
    if (mode === 'server') { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([body], { type: 'application/json' })); a.download = `Certstack-기록-${today()}.json`; a.click(); return; }
    try { await navigator.clipboard.writeText(body); toast('기록을 복사했습니다. 메모장 등에 붙여 넣어 .json 파일로 저장하세요.'); }
    catch (e) { await ask({ text: '자동 복사가 막혀 있습니다. 아래 칸의 내용을 모두 선택해 복사하세요.', input: 'area', value: body, ok: '닫기', cancel: '' }); }
  },
  async reset() {
    const v = await ask({ text: '모든 학습 기록을 지웁니다. 되돌릴 수 없습니다. 지우려면 "지우기"라고 입력하세요.', input: true, ok: '지우기', danger: true });
    if (v !== '지우기') return;
    const keep = { firstUse: state.settings.firstUse };
    state = fill({ settings: { ...keep, resetAt: Date.now(), ts: Date.now() } }); save(); toast('기록을 지웠습니다.'); render();
  },
};
// 학습 보조 기능 (plus.js)
const CTX = { get state() { return state; }, $, view, esc, inl, stemHtml, md, EX, CON, QS, ST, ss, save, render, toast, today, addDays, diff, kdate, pct, shuffle, plan, examDate, examChip, examTabs, conceptStat, defaultExam, matchBlank, startQuiz, empty, LIVE, examStart, dday, isOff, loadedN: () => indexFile.n || 0 };
const PLUS = window.BB_PLUS ? window.BB_PLUS(CTX) : null;
const EXAMS = window.BB_EXAMS ? window.BB_EXAMS(CTX) : null; // 시험 고르기 (exams.js)
if (PLUS) Object.assign(acts, PLUS.acts);
if (EXAMS) Object.assign(acts, EXAMS.acts);
view.addEventListener('click', (e) => { const b = e.target.closest('[data-act]'); if (b && acts[b.dataset.act]) { e.preventDefault(); Promise.resolve(acts[b.dataset.act](b)).catch(() => toast('처리하지 못했습니다. 다시 시도해 주세요.')); } });

/* ───────── 메뉴와 라우터 ───────── */
const MENU = [['today', '오늘'], ['concepts', '개념'], ['problems', '문제'], ['wrong', '오답노트'], ['drill', '연습'], ['mock', '모의고사'], ['cbt', 'CBT 기출'], ['stats', '통계'], ['prefs', '설정']];
function route() {
  const m = location.hash.slice(1).match(/^(today|concepts|concept|quiz|result|problems|wrong|mock|cbt|stats|prefs|drill|mix|flash|sheet|search|add|certs|cert|finish|start|me)(?:-(.+))?$/);
  return m ? [m[1], m[2]] : ['today'];
}
/* ───────── 화면 모드 (기기 설정 / 밝게 / 어둡게) — 기기마다 따로 기억 ───────── */
const THEME = 'bb-theme';
const viewerTheme = document.documentElement.getAttribute('data-theme'); // claude.ai 뷰어가 정해 준 값
const getTheme = () => { try { const t = localStorage.getItem(THEME); return t === 'light' || t === 'dark' ? t : 'system'; } catch (e) { return 'system'; } };
const isDark = () => { const t = document.documentElement.getAttribute('data-theme'); return t === 'dark' || (t !== 'light' && window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches); };
const SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></svg>';
const MOON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 14.5A8.5 8.5 0 1 1 9.5 3.5a7 7 0 0 0 11 11z"/></svg>';
function applyTheme() {
  const t = getTheme(), root = document.documentElement;
  if (t === 'system') { if (viewerTheme) root.setAttribute('data-theme', viewerTheme); else root.removeAttribute('data-theme'); }
  else root.setAttribute('data-theme', t);
  const dark = isDark();
  const m = document.querySelector('meta[name="theme-color"]');
  if (m) m.setAttribute('content', dark ? '#17181c' : '#ffffff');
  const b = $('#theme-btn');
  if (b) { b.innerHTML = dark ? SUN : MOON; b.title = dark ? '밝은 화면으로' : '어두운 화면으로'; b.setAttribute('aria-label', b.title); }
}
function setTheme(t) { try { if (t === 'system') localStorage.removeItem(THEME); else localStorage.setItem(THEME, t); } catch (e) { /* 저장 못 해도 지금 화면에는 적용 */ } applyTheme(); }
const syncText = () => syncNote || (mode === 'server' ? '기록: 파일에 저장 중' : mode === 'db' ? (DB.kind === 'gist' ? '기록: GitHub에 저장 (폰·PC 동기화)' : '기록: 계정에 저장 (폰·PC 동기화)') : '기록: 이 기기에만 저장');
const syncBad = () => mode === 'local' || !!syncNote;
function nav() {
  document.querySelectorAll('.sync-line').forEach((el) => { el.textContent = syncText(); el.classList.toggle('bad', syncBad()); });
  const cur = route()[0];
  const map = { concept: 'concepts', quiz: 'today', result: 'today', mix: 'drill', flash: 'drill', sheet: 'drill', add: 'prefs', cert: 'prefs', certs: 'prefs', finish: 'prefs', start: 'prefs', me: 'prefs' };
  const due = dueList().length;
  const weak = Object.keys(state.q).filter((id) => QS[id] && state.q[id].wrong > 0 && state.q[id].box <= 3 && liveQ(id)).length;
  $('#menu').innerHTML = MENU.map(([k, t]) => `<a href="#${k}" class="${(map[cur] || cur) === k ? 'on' : ''}">${t}${k === 'today' && due ? `<span class="badge">${due}</span>` : ''}${k === 'wrong' && weak ? `<span class="badge soft">${weak}</span>` : ''}</a>`).join('');
  $('#nav-foot').innerHTML = LIVE().map((ex) => `<div class="nf"><span>${esc(ex.short)}</span><b style="color:${ex.color}">${dday(examDate(ex))}</b></div>`).join('') + `<div class="nf-save sync-line ${syncBad() ? 'bad' : ''}">${esc(syncText())}</div>`;
}
// 지금 화면에 필요한 시험: 켠 시험 + 주소로 연 시험 + 풀던 문제의 시험
function needed() {
  const [r, arg] = route(), ids = LIVE().map((ex) => ex.id);
  if (arg && EX[arg]) ids.push(arg);
  if (r === 'concept' && CON[decodeURIComponent(arg || '')]) ids.push(CON[decodeURIComponent(arg)].examId);
  if (r === 'quiz' || r === 'result') { let s = r === 'quiz' ? session : result; if (!s) try { s = JSON.parse(ss.get(r === 'quiz' ? SS : SR)); } catch (e) { /* 무시 */ } for (const q of s?.qids || (s?.items || []).map((i) => i.qid)) if (CON[cidOf(q)]) ids.push(CON[cidOf(q)].examId); }
  return ids.filter((id) => Date.now() - (EX[id]?.failAt || 0) > 10000);
}
function render() {
  const need = needed();
  if (notLoaded(need).length) {
    if (!render.busy) { render.busy = true; view.innerHTML = '<div class="empty">불러오는 중...</div>'; ensure(need).then(() => { render.busy = false; if (LIVE().some((ex) => ex.failAt)) toast('일부 내용을 불러오지 못했습니다. 인터넷 연결을 확인하세요.'); render(); }); }
    return;
  }
  clearInterval(timer); view.oninput = null; view.onchange = null;
  const [r, arg] = route();
  document.body.classList.toggle('solo', r === 'start');
  ({ today: vToday, concepts: () => vConcepts(arg), concept: () => vConcept(decodeURIComponent(arg || '')), quiz: vQuiz, result: vResult, problems: () => vProblems(arg), wrong: () => vWrong(arg), mock: () => vMock(arg), cbt: vCbt, stats: vStats, prefs: vSettings, ...(PLUS ? Object.fromEntries(Object.entries({ ...PLUS.views, ...(EXAMS ? EXAMS.views : {}) }).map(([k, f]) => [k, () => f(arg)])) : {}) }[r] || vToday)();
  if (r !== 'quiz' && r !== 'result' && ss.get(SS)) view.insertAdjacentHTML('afterbegin', '<div class="resume"><span>풀다가 만 문제가 있습니다.</span><button class="btn primary" data-act="resume">이어서 풀기</button><button class="link" data-act="drop-session">버리기</button></div>');
  nav();
  if (render.last !== location.hash) { window.scrollTo(0, 0); render.last = location.hash; }
}
/* ───────── 폰 메뉴: 삼줄 버튼을 누르면 오른쪽에서 나온다 ───────── */
function drawer(on) {
  const btn = $('#menu-btn'), root = document.body;
  if (!btn || root.classList.contains('menu-open') === on) return;
  root.classList.toggle('menu-open', on);
  btn.setAttribute('aria-expanded', on);
  view.inert = on; $('.nav-top').inert = on; // 열려 있는 동안 뒤 화면은 눌리지 않게
  (on ? $('#menu-x') : btn).focus({ preventScroll: true });
}
if ($('#menu-btn')) {
  $('#menu-btn').addEventListener('click', () => drawer(true));
  $('#menu-x').addEventListener('click', () => drawer(false));
  $('#scrim').addEventListener('click', () => drawer(false));
  $('#menu').addEventListener('click', (e) => { if (e.target.closest('a')) drawer(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') drawer(false); });
  try { matchMedia('(max-width: 820px)').addEventListener('change', (e) => { if (!e.matches) drawer(false); }); } catch (e) { /* 옛 브라우저 */ }
  window.addEventListener('hashchange', () => drawer(false));
}
window.addEventListener('hashchange', render);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && mode === 'db') { clearTimeout(saveTimer); flushDb(); } });
window.addEventListener('beforeunload', (e) => { if (location.hash === '#quiz' && session && Object.keys(session.ans).length) e.preventDefault(); });

/* ───────── 시작 ───────── */
document.body.insertAdjacentHTML('afterbegin', FIG_DEFS);
applyTheme();
$('#theme-btn') && $('#theme-btn').addEventListener('click', () => { setTheme(isDark() ? 'light' : 'dark'); if (route()[0] === 'prefs') render(); });
try { matchMedia('(prefers-color-scheme: dark)').addEventListener('change', applyTheme); } catch (e) { /* 옛 브라우저 */ }
view.innerHTML = '<div class="empty">불러오는 중...</div>';
if ('serviceWorker' in navigator && !inArtifact() && (location.protocol === 'https:' || location.hostname === 'localhost')) {
  // 새 버전을 받으면 한 번 새로고침해 바로 보이게 한다 (문제 풀이 중이면 다음에 열 때 반영)
  if (navigator.serviceWorker.controller) {
    let once = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => { if (once || ['quiz', 'result', 'prefs'].includes(route()[0])) return; once = true; location.reload(); });
  }
  navigator.serviceWorker.register('sw.js').catch(() => { /* 설치형 기능 없이도 동작 */ });
  try { navigator.storage && navigator.storage.persist && navigator.storage.persist(); } catch (e) { /* 무시 */ } // 저장 공간이 부족해도 기록을 지우지 않게 요청
}
(async () => {
  buildIndex();
  await loadState();
  if (!state.settings.firstUse) { state.settings.firstUse = today(); save(); }
  render();
})();
})();
