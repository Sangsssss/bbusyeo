/* 시험 고르기: 켜고 끄기, 시험 추가하기, 시험을 마쳤을 때, 첫 실행 화면(미리 보기).
   CERTS 는 화면을 보여 주기 위한 예시 목록이다. parts 의 ex 가 있는 것만 앱에 내용이 있다. */
(() => {
'use strict';
const CERTS = [
  { id: 'gisa', t: '정보처리기사', a: '정처기', org: '한국산업인력공단', cat: '개발', hot: 1, elig: 1, parts: [['필기', 'gisa-w'], ['실기', 'gisa-p']], tags: ['소프트웨어 설계', '데이터베이스', 'SQL', '프로그래밍', '네트워크', '운영체제', '정보보안'], d: '개발 직군에서 가장 널리 준비하는 국가기술자격이다. 설계부터 데이터베이스, 프로그래밍, 보안까지 넓게 다룬다.' },
  { id: 'comm', t: '정보통신기능사', a: '정통', org: '한국방송통신전파진흥원', cat: '통신', parts: [['필기', 'comm-w'], ['실기', 'comm-p']], tags: ['네트워크', '통신 이론', '통신 설비', '논리 회로'], d: '통신 신호와 네트워크, 통신 설비의 기초를 다룬다. 실기는 케이블 제작과 광케이블 측정 같은 작업형이다.' },
  { id: 'sqld', t: 'SQLD', a: 'SQLD', org: '한국데이터산업진흥원', cat: '데이터', hot: 2, parts: [['시험', 'sqld']], tags: ['SQL', '데이터 모델링', '데이터베이스'], d: '데이터 모델링과 SQL 활용 능력을 객관식으로 확인한다. 시험이 한 번이라 짧게 준비하기 좋다.' },
  { id: 'adsp', t: 'ADsP', a: 'ADsP', org: '한국데이터산업진흥원', cat: '데이터', hot: 3, parts: [['시험']], tags: ['데이터 분석', '통계'], d: '데이터 이해, 분석 기획, 데이터 분석을 다루는 입문 자격이다.' },
  { id: 'com1', t: '컴퓨터활용능력 1급', a: '컴활', org: '대한상공회의소', cat: '사무', hot: 4, parts: [['필기'], ['실기']], tags: ['스프레드시트', '데이터베이스', '컴퓨터 일반'], d: '스프레드시트와 데이터베이스 프로그램 활용을 다룬다.' },
  { id: 'bigdata', t: '빅데이터분석기사', a: '빅분', org: '한국데이터산업진흥원', cat: '데이터', hot: 5, elig: 1, parts: [['필기'], ['실기']], tags: ['데이터 분석', '통계', '프로그래밍', '데이터베이스'], d: '분석 기획부터 모델링, 결과 해석까지 다룬다. 실기에서는 코드로 직접 분석한다.' },
  { id: 'sec', t: '정보보안기사', a: '보안', org: '한국방송통신전파진흥원', cat: '보안', hot: 6, elig: 1, parts: [['필기'], ['실기']], tags: ['정보보안', '네트워크', '운영체제', '보안 법규'], d: '시스템, 네트워크, 애플리케이션 보안과 관련 법규를 다룬다.' },
  { id: 'net2', t: '네트워크관리사 2급', a: '네관', org: '한국정보통신자격협회', cat: '통신', hot: 7, parts: [['필기'], ['실기']], tags: ['네트워크', '운영체제'], d: 'TCP/IP와 라우터·서버 설정을 다룬다. 실기에서 직접 설정해 본다.' },
  { id: 'linux2', t: '리눅스마스터 2급', a: '리눅', org: '한국정보통신진흥협회', cat: '운영', hot: 8, parts: [['1차'], ['2차']], tags: ['운영체제', '리눅스'], d: '리눅스 기본 명령과 활용을 다룬다.' },
  { id: 'sqlp', t: 'SQLP', a: 'SQLP', org: '한국데이터산업진흥원', cat: '데이터', elig: 1, parts: [['시험']], tags: ['SQL', '데이터 모델링', '데이터베이스', 'SQL 튜닝'], next: 'sqld', d: 'SQLD 과목에 SQL 튜닝을 더한 전문가 자격이다.' },
  { id: 'commgi', t: '정보통신기사', a: '정통기', org: '한국방송통신전파진흥원', cat: '통신', elig: 1, parts: [['필기'], ['실기']], tags: ['네트워크', '통신 이론', '통신 설비', '정보보안'], next: 'comm', d: '통신 시스템과 네트워크 설계·운용을 더 깊게 다룬다.' },
  { id: 'radio', t: '무선설비기능사', a: '무선', org: '한국방송통신전파진흥원', cat: '통신', parts: [['필기'], ['실기']], tags: ['통신 이론', '통신 설비', '논리 회로'], d: '무선 통신 이론과 무선 설비의 측정·운용을 다룬다.' },
  { id: 'gisan', t: '정보처리산업기사', a: '정처산', org: '한국산업인력공단', cat: '개발', elig: 1, parts: [['필기'], ['실기']], tags: ['데이터베이스', 'SQL', '프로그래밍', '네트워크', '운영체제'], d: '정보처리기사와 분야가 비슷하고 범위가 더 좁다.' },
  { id: 'hist', t: '한국사능력검정시험', a: '한국사', org: '국사편찬위원회', cat: '공통', hot: 9, parts: [['시험']], tags: ['한국사'], d: '채용과 승진에서 두루 쓰이는 시험이다. 점수에 따라 급수가 정해진다.' },
];
const byId = Object.fromEntries(CERTS.map((c) => [c.id, c]));
const certOf = (exId) => CERTS.find((c) => c.parts.some((p) => p[1] === exId));
const ready = (c) => c.parts.every((p) => p[1]);
/* 어울리는 시험: 겹치는 분야 수로 줄을 세운다. 바로 위 단계(next)는 앞으로 올린다 */
function match(from, skip) {
  return CERTS.filter((c) => !skip.includes(c.id)).map((c) => {
    const best = from.map((f) => ({ f, same: c.tags.filter((t) => f.tags.includes(t)) })).sort((a, b) => b.same.length - a.same.length)[0], up = from.find((f) => c.next === f.id), same = [...new Set(from.flatMap((f) => c.tags.filter((t) => f.tags.includes(t))))];
    return { c, same, up, near: best?.f, s: same.length / Math.sqrt(c.tags.length) + (up ? 2 : 0) };
  }).filter((m) => m.same.length).sort((a, b) => b.s - a.s);
}
const core = { CERTS, match, certOf };

function exams(x) {
  const { $, view, esc, EX, ST, render, save, toast, today, diff, kdate, dday, plan, examDate, examStart, examChip, LIVE } = x;
  const S = () => x.state.settings, conf = (id) => S().exams[id] || (S().exams[id] = {}), commit = () => { S().ts = Date.now(); save(); };
  const isOn = (id) => !S().exams[id]?.off, held = () => S().certs || [], wish = () => S().wish || [];
  const onCerts = () => [...new Set(LIVE().map((e) => certOf(e.id)).filter(Boolean))];
  const partLine = (c) => `${c.org} · ${c.parts.map((p) => p[0]).join(' + ')}`;
  const tile = (c) => `<span class="ct-i" aria-hidden="true">${esc(c.a)}</span>`;
  const badge = (c) => (onCerts().includes(c) ? '<span class="ct-b on">공부 중</span>' : held().includes(c.id) ? '<span class="ct-b">취득</span>' : ready(c) ? '<span class="ct-b go">바로 시작</span>' : wish().includes(c.id) ? '<span class="ct-b">관심 등록됨</span>' : '<span class="ct-b no">준비 중</span>');
  const row = (c, why) => `<a class="ct" href="#cert-${c.id}">${tile(c)}<span class="ct-m"><b>${esc(c.t)}</b><span class="dim">${esc(partLine(c))}</span>${why ? `<span class="ct-w">${why}</span>` : ''}</span>${badge(c)}</a>`;
  const tagRow = (c, same) => `<div class="tags">${c.tags.map((t) => `<span class="${same.includes(t) ? 'same' : ''}">${esc(t)}</span>`).join('')}</div>`;
  const top = (t, d, back) => `<header class="top">${back ? `<div class="crumb"><a href="${back[0]}">${back[1]}</a></div>` : ''}<h1>${t}</h1>${d ? `<div class="dim">${d}</div>` : ''}</header>`;
  const joinTags = (a) => a.slice(0, 3).join(', ');

  /* ── 설정 안의 '내 시험' ── */
  function settingsCard() {
    const rowOf = (ex) => {
      const on = isOn(ex.id), c = S().exams[ex.id] || {}, r = c.result, p = plan(ex);
      return `<div class="er ${on ? '' : 'off'}"><div class="er-h"><div>${examChip(ex)}<span class="dim">${r === 'pass' ? `합격 (${kdate(c.resultDate)})` : on ? `${dday(examDate(ex))} · 개념 ${p.doneCount}/${p.total}` : '꺼짐'}</span></div><button type="button" class="sw" role="switch" aria-checked="${on}" aria-label="${esc(ex.short)} 공부하기" data-act="ex-toggle" data-ex="${ex.id}"><i></i></button></div>
        ${on ? `<div class="drow-f"><label>공부 시작일<input type="date" data-set="start" data-ex="${ex.id}" value="${examStart(ex)}"></label><label>시험일<input type="date" data-set="date" data-ex="${ex.id}" value="${examDate(ex)}"></label><a class="link" href="#finish-${ex.id}">시험 봤어요</a></div><div class="dim er-n">${esc(ex.dateNote || '')}</div>` : ''}</div>`;
    };
    return `<section class="card"><h2>내 시험</h2><p class="dim">끈 시험은 오늘 분량, 복습, 통계에서 빠집니다. 기록은 지워지지 않아서 다시 켜면 이어집니다.</p>${ST.exams.map(rowOf).join('')}
      <div class="actions er-a"><a class="btn primary" href="#add">시험 추가하기</a><a class="btn" href="#certs">가진 자격증</a><a class="link" href="#start-1">첫 실행 화면 미리 보기</a></div></section>`;
  }

  /* ── 시험 추가하기 ── */
  let cat = '전체';
  function vAdd() {
    const mine = onCerts(), have = held().map((id) => byId[id]).filter(Boolean), skip = [...mine.map((c) => c.id), ...held()];
    const a = match(mine, skip).slice(0, 4), b = match(have, skip).slice(0, 3), hot = CERTS.filter((c) => c.hot).sort((p, q) => p.hot - q.hot);
    const why = (m) => (m.up ? `${esc(m.up.t)} 다음 단계로 이어집니다` : `${esc(m.near.t)}와 겹치는 분야: ${esc(joinTags(m.same))}`);
    const list = (q) => { const k = q.trim().toLowerCase().replace(/\s/g, ''); return CERTS.filter((c) => (cat === '전체' || c.cat === cat) && (!k || [c.t, c.a, c.org, ...c.tags].some((s) => s.toLowerCase().replace(/\s/g, '').includes(k)))); };
    view.innerHTML = top('시험 추가하기', '지금 공부와 이어지는 시험을 찾아보세요.', ['#prefs', '설정']) + `
      ${a.length ? `<section class="pick"><h2>지금 보는 시험과 함께 보면 좋은 시험</h2><p class="dim">${mine.map((c) => esc(c.t)).join(', ')} 기준, 겹치는 분야가 많은 순서입니다.</p><a class="lead-c" href="#cert-${a[0].c.id}">${tile(a[0].c)}<div><b>${esc(a[0].c.t)}</b><p>${why(a[0])}</p>${tagRow(a[0].c, a[0].same)}</div>${badge(a[0].c)}</a>${a.slice(1).map((m) => row(m.c, why(m))).join('')}</section>` : ''}
      <section class="pick"><h2>가진 자격증과 궁합이 좋은 시험</h2>${have.length ? `<p class="dim">${have.map((c) => esc(c.t)).join(', ')} 기준 · <a href="#certs">바꾸기</a></p>${b.length ? b.map((m) => row(m.c, why(m))).join('') : '<p>겹치는 분야가 있는 시험을 찾지 못했습니다.</p>'}` : '<p>가진 자격증을 알려 주면 이어서 보기 좋은 시험을 골라 드립니다.</p><a class="btn" href="#certs">가진 자격증 고르기</a>'}</section>
      <section class="pick"><h2>많이 찾는 시험</h2><div class="hot">${hot.map((c) => `<a href="#cert-${c.id}">${tile(c)}<b>${esc(c.t)}</b>${badge(c)}</a>`).join('')}</div></section>
      <section class="pick"><h2>전체 시험</h2><input type="search" class="sbox" id="add-q" placeholder="시험 이름이나 분야로 찾기" aria-label="시험 찾기"><div class="exsel">${['전체', ...new Set(CERTS.map((c) => c.cat))].map((k) => `<button type="button" class="${k === cat ? 'on' : ''}" data-act="add-cat" data-c="${k}">${k}</button>`).join('')}</div><div id="add-l"></div></section>
      <p class="dim">시험 목록과 추천은 화면을 보여 주기 위한 예시입니다. '많이 찾는 시험'은 응시자 수로 매긴 순위가 아닙니다.</p>`;
    const inp = $('#add-q'), show = () => { const l = list(inp.value); $('#add-l').innerHTML = l.length ? l.map((c) => row(c)).join('') : '<p>찾는 시험이 없습니다.</p>'; };
    inp.oninput = show; show();
  }

  /* ── 시험 하나 ── */
  function vCert(id) {
    const c = byId[id]; if (!c) { location.hash = '#add'; return; }
    const from = [...onCerts(), ...held().map((h) => byId[h]).filter(Boolean)].filter((f) => f !== c), m = match(from, []).find((k) => k.c === c), same = m ? m.same : [], on = onCerts().includes(c), has = held().includes(id), rd = ready(c);
    const pairs = match([c], [c.id, ...held()]).slice(0, 3);
    view.innerHTML = top(esc(c.t), esc(partLine(c)), ['#add', '시험 추가하기']) + `<p class="cd">${esc(c.d)}</p>
      <section class="pick"><h2>${from.length ? '이미 공부한 분야와 겹치는 정도' : '다루는 분야'}</h2>${from.length ? `<p><b class="big">${same.length}</b> / ${c.tags.length}개 분야가 겹칩니다.${same.length ? '' : ' 새로 시작하는 분야입니다.'}</p>` : ''}${tagRow(c, same)}${from.length ? '<p class="dim">색칠한 분야가 겹치는 부분입니다.</p>' : ''}</section>
      <section class="pick"><h2>시험 구성</h2>${c.parts.map((p, i) => `<div class="cp"><span>${i + 1}</span><b>${p[0]}</b><span class="dim">${EX[p[1]] ? `개념 ${EX[p[1]].readyIds.length}개 · ${dday(examDate(EX[p[1]]))}` : '내용 준비 중'}</span></div>`).join('')}${c.elig ? '<p class="dim">응시 자격이 정해진 시험입니다. 접수 전에 시행 기관에서 확인하세요.</p>' : ''}</section>
      <div class="actions">${rd ? (on ? '<a class="btn primary" href="#today">공부하러 가기</a>' : `<button class="btn primary big" data-act="cert-on" data-c="${id}">이 시험 시작하기</button>`) : `<button class="btn primary big" data-act="cert-wish" data-c="${id}">${wish().includes(id) ? '관심 등록 취소' : '관심 시험으로 등록'}</button>`}<button class="btn" data-act="cert-have" data-c="${id}">${has ? '가진 자격증에서 빼기' : '이미 땄어요'}</button></div>
      ${rd ? '' : '<p class="dim">아직 이 앱에 공부할 내용이 없습니다. 관심 시험으로 표시만 해 둡니다.</p>'}
      ${pairs.length ? `<section class="pick"><h2>함께 보면 좋은 시험</h2>${pairs.map((p) => row(p.c, `겹치는 분야: ${esc(joinTags(p.same))}`)).join('')}</section>` : ''}`;
  }

  /* ── 가진 자격증 ── */
  const chips = (sel, act) => `<div class="chips">${CERTS.map((c) => `<button type="button" class="${sel.includes(c.id) ? 'on' : ''}" aria-pressed="${sel.includes(c.id)}" data-act="${act}" data-c="${c.id}">${esc(c.t)}</button>`).join('')}</div>`;
  function vCerts() { view.innerHTML = top('가진 자격증', '고르면 바로 저장됩니다. 시험을 추천할 때 씁니다.', ['#prefs', '설정']) + chips(held(), 'cert-have') + '<div class="actions" style="margin-top:22px"><a class="btn primary" href="#add">어울리는 시험 보기</a></div>'; }

  /* ── 시험 봤어요 ── */
  function vFinish(id) {
    const ex = EX[id]; if (!ex) { location.hash = '#prefs'; return; }
    const c = certOf(id), r = S().exams[id]?.result, i = c.parts.findIndex((p) => p[1] === id), nx = EX[c.parts[i + 1]?.[1]], all = c.parts.every((p) => S().exams[p[1]]?.result === 'pass');
    if (r === 'pass') {
      const recs = all ? match([...onCerts(), ...held().map((h) => byId[h])].filter(Boolean), [...onCerts().map((k) => k.id), ...held()]).slice(0, 3) : [];
      view.innerHTML = `<div class="fin"><p class="stamp">합격</p><h1>${esc(all ? c.t : ex.title)}</h1><p>${all ? '자격증 하나를 끝냈습니다. 가진 자격증에 넣어 두었습니다.' : `이제 ${esc(nx ? nx.short : '다음 시험')}만 남았습니다.`}</p>
        <div class="actions">${nx && !all ? `<button class="btn primary big" data-act="fin-next" data-ex="${nx.id}">${esc(nx.short)} 시작하기</button>` : '<a class="btn primary big" href="#add">다음 시험 고르기</a>'}<a class="btn" href="#today">오늘 화면으로</a></div><button class="link" data-act="fin-undo" data-ex="${id}">잘못 눌렀어요, 되돌리기</button></div>
        ${recs.length ? `<section class="pick"><h2>이어서 보기 좋은 시험</h2>${recs.map((m) => row(m.c, m.up ? `${esc(m.up.t)} 다음 단계로 이어집니다` : `겹치는 분야: ${esc(joinTags(m.same))}`)).join('')}</section>` : ''}`; return;
    }
    view.innerHTML = top(`${esc(ex.short)} 시험, 수고했어요`, `시험일 ${kdate(examDate(ex))}`, ['#prefs', '설정']) + (r === 'fail'
      ? `<p>지금까지 푼 기록은 그대로 있습니다. 다음 시험일을 정하면 하루 분량을 다시 나눕니다.</p><div class="form"><label>다음 시험일<input type="date" id="fin-d" min="${today()}"></label><button class="btn primary" data-act="fin-date" data-ex="${id}">다시 시작</button></div><p style="margin-top:22px"><a href="#stats">약한 과목 먼저 보기</a></p>`
      : `<div class="fin-o">${[['pass', '합격했어요', '이 시험을 끄고 다음으로 넘어갑니다'], ['fail', '아쉽게 떨어졌어요', '다음 시험일을 정하고 약한 곳부터 다시 합니다'], ['wait', '아직 결과를 몰라요', '발표가 날 때까지 이 시험을 쉬게 합니다']].map(([k, t, d]) => `<button type="button" data-act="fin" data-ex="${id}" data-r="${k}"><b>${t}</b><span class="dim">${d}</span></button>`).join('')}</div>`);
  }

  /* ── 첫 실행 화면 (미리 보기: 저장하지 않는다) ── */
  let N = null;
  const fresh = () => ({ sel: [], date: {}, have: [] });
  const perDay = (ex, date) => { const d = Math.max(1, diff(date, today())), buf = Math.min(10, Math.max(2, Math.round(d * 0.15))), n = ex.readyIds.length; return Math.ceil(n / Math.max(1, d - buf + 1)); };
  function vStart(arg) {
    const st = Math.min(4, Math.max(1, +arg || 1)); N = N || fresh(); if (st > 1 && !N.sel.length) { location.hash = '#start-1'; return; }
    const exs = N.sel.flatMap((id) => byId[id].parts.map((p) => EX[p[1]])).filter(Boolean), dt = (ex) => N.date[ex.id] || examDate(ex);
    const step = {
      1: () => `<h1>어떤 시험을 준비하나요?</h1><p>여러 개를 골라도 됩니다. 나중에 바꿀 수 있어요.</p><div class="st-g">${CERTS.filter(ready).map((c) => `<button type="button" class="st-c ${N.sel.includes(c.id) ? 'on' : ''}" aria-pressed="${N.sel.includes(c.id)}" data-act="st-pick" data-c="${c.id}">${tile(c)}<b>${esc(c.t)}</b><span class="dim">${esc(c.parts.map((p) => p[0]).join(' + '))} · 개념 ${c.parts.reduce((n, p) => n + EX[p[1]].readyIds.length, 0)}개</span></button>`).join('')}</div><h2>준비 중인 시험</h2><div class="hot">${CERTS.filter((c) => !ready(c) && c.hot).map((c) => `<span>${tile(c)}<b>${esc(c.t)}</b><span class="ct-b no">준비 중</span></span>`).join('')}</div>`,
      2: () => `<h1>시험은 언제인가요?</h1><p>아직 모르면 그대로 두세요. 날짜에 맞춰 하루 분량을 나눕니다.</p>${exs.map((ex) => `<label class="st-d">${examChip(ex)}<input type="date" data-st="${ex.id}" min="${today()}" value="${dt(ex)}"></label>`).join('')}`,
      3: () => `<h1>이미 가진 자격증이 있나요?</h1><p>어울리는 시험을 추천할 때 씁니다. 없으면 건너뛰세요.</p>${chips(N.have, 'st-have')}`,
      4: () => { const m = match([...N.sel, ...N.have].map((i) => byId[i]), [...N.sel, ...N.have]).slice(0, 2); return `<h1>이렇게 시작합니다</h1><p>개념을 읽고 확인 문제를 풀면 하나가 끝납니다.</p><div class="st-p">${exs.map((ex) => `<div>${examChip(ex)}<p><b class="big">${perDay(ex, dt(ex))}</b>개씩 매일</p><span class="dim">${dday(dt(ex))} · 전체 ${ex.readyIds.length}개</span></div>`).join('')}</div><p class="dim">필기와 실기를 함께 고르면 실제로는 필기부터 차례로 시작합니다.</p>${m.length ? `<h2>나중에 이어서 보기 좋은 시험</h2><div class="hot">${m.map((k) => `<span>${tile(k.c)}<b>${esc(k.c.t)}</b><span class="dim">${esc(joinTags(k.same))}</span></span>`).join('')}</div>` : ''}`; },
    }[st]();
    view.innerHTML = `<div class="st-top"><span class="st-t">미리 보기 · 저장되지 않음</span><a class="link" href="#prefs" data-act="st-x">닫기</a></div><div class="st-bar" role="progressbar" aria-valuemin="1" aria-valuemax="4" aria-valuenow="${st}">${[1, 2, 3, 4].map((i) => `<i class="${i <= st ? 'on' : ''}"></i>`).join('')}</div><div class="st">${step}</div>
      <div class="st-f">${st > 1 ? `<a class="btn big" href="#start-${st - 1}">이전</a>` : '<span></span>'}${st < 4 ? `<button class="btn primary big" data-act="st-next" data-n="${st + 1}" ${N.sel.length ? '' : 'disabled'}>${st === 3 && !N.have.length ? '건너뛰기' : '다음'}</button>` : '<button class="btn primary big" data-act="st-done">공부 시작</button>'}</div>`;
    view.onchange = (e) => { const k = e.target.dataset.st; if (k && e.target.value) N.date[k] = e.target.value; };
  }

  const flip = (l, id) => (l.includes(id) ? l.filter((k) => k !== id) : [...l, id]);
  const turnOn = (id) => { const c = conf(id), ex = EX[id]; delete c.off; delete c.result; delete c.resultDate; if (examStart(ex) < today() && !plan(ex).doneCount) c.start = today(); };
  const again = (sel) => { const b = view.querySelector(sel); if (b) b.focus({ preventScroll: true }); };
  const acts = {
    'ex-toggle'(b) { const id = b.dataset.ex; if (isOn(id)) { if (LIVE().length < 2) { toast('시험은 하나 이상 켜 두어야 합니다.'); return; } conf(id).off = true; } else { turnOn(id); if (examDate(EX[id]) < today()) toast('시험일이 지났습니다. 새 날짜를 정해 주세요.'); } commit(); render(); again(`[data-act=ex-toggle][data-ex="${id}"]`); },
    'add-cat'(b) { cat = b.dataset.c; const y = window.scrollY; vAdd(); window.scrollTo(0, y); again(`[data-c="${cat}"]`); },
    'cert-on'(b) { const c = byId[b.dataset.c], first = c.parts.find((p) => S().exams[p[1]]?.result !== 'pass'); turnOn((first || c.parts[0])[1]); commit(); toast(`${c.t} 공부를 시작합니다.`); location.hash = '#today'; },
    'cert-wish'(b) { S().wish = flip(wish(), b.dataset.c); commit(); render(); }, 'cert-have'(b) { S().certs = flip(held(), b.dataset.c); commit(); render(); again(`[data-act=cert-have][data-c="${b.dataset.c}"]`); },
    fin(b) { const id = b.dataset.ex, c = conf(id), r = b.dataset.r; if (r !== 'fail' && isOn(id) && LIVE().length < 2) { const n = certOf(id).parts.find((p) => p[1] !== id && EX[p[1]] && S().exams[p[1]]?.result !== 'pass'); const o = n ? n[1] : ST.exams.find((e) => e.id !== id && S().exams[e.id]?.result !== 'pass')?.id; if (o) turnOn(o); } if (r === 'wait') { c.off = true; commit(); toast('결과가 나오면 설정에서 다시 켜 주세요.'); location.hash = '#today'; return; } c.result = r; c.resultDate = today(); if (r === 'pass') { c.off = true; const k = certOf(id); if (k.parts.every((p) => S().exams[p[1]]?.result === 'pass') && !held().includes(k.id)) S().certs = [...held(), k.id]; } commit(); render(); },
    'fin-undo'(b) { const id = b.dataset.ex, k = certOf(id); turnOn(id); S().certs = held().filter((h) => h !== k.id); commit(); location.hash = '#prefs'; },
    'fin-next'(b) { turnOn(b.dataset.ex); commit(); location.hash = '#today'; },
    'fin-date'(b) { const v = $('#fin-d').value; if (!v || v <= today()) { toast('오늘보다 뒤인 날짜를 골라 주세요.'); return; } const c = conf(b.dataset.ex); c.date = v; c.start = today(); delete c.result; delete c.resultDate; delete c.applied; commit(); toast('새 시험일로 다시 나눴습니다.'); location.hash = '#today'; },
    'st-pick'(b) { N.sel = flip(N.sel, b.dataset.c); render(); again(`[data-act=st-pick][data-c="${b.dataset.c}"]`); }, 'st-have'(b) { N.have = flip(N.have, b.dataset.c); render(); again(`[data-act=st-have][data-c="${b.dataset.c}"]`); },
    'st-next'(b) { location.hash = '#start-' + b.dataset.n; }, 'st-x'() { N = null; location.hash = '#prefs'; }, 'st-done'() { N = null; toast('미리 보기라서 저장하지 않았습니다.'); location.hash = '#prefs'; },
  };
  return { views: { add: vAdd, cert: vCert, certs: vCerts, finish: vFinish, start: vStart }, acts, settingsCard };
}
exams.core = core;
if (typeof window !== 'undefined') window.BB_EXAMS = exams;
if (typeof module !== 'undefined') module.exports = exams;
})();
