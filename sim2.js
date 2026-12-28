/* 시뮬레이션 2차분 11종. 공통 틀(drive 등)은 sim.js 의 것을 쓴다. 계산은 calc 에 모아 _제작/sim-test.js 가 검사한다. */
(() => {
'use strict';
const base = typeof window !== 'undefined' ? window.BB_SIM : require('./sim.js');
if (!base) return;
const { esc, r2, bar, quizBox, askBox, verdict, drive } = base.kit;
const uniq = (a) => [...new Set(a)];
// 정답과 헷갈리는 값을 섞는다 (단계 번호로 순서를 정해 다시 그려도 바뀌지 않는다)
const mix = (q, right, wrong, k) => { const o = uniq([right, ...wrong].map(String)).slice(0, 4), t = (k * 7 + 3) % o.length, m = o.slice(t).concat(o.slice(0, t)); return { q, opts: m, ans: m.indexOf(String(right)) }; };
const seg = (name, list, cur, label) => `<div class="seg sim-seg" style="grid-template-columns:repeat(${list.length},1fr)" role="group" aria-label="${label}">${list.map(([k, t]) => `<button type="button" data-s="${name}" data-v="${k}" class="${k === cur ? 'on' : ''}" aria-pressed="${k === cur}">${t}</button>`).join('')}</div>`;

// 숫자·영문 뒤의 '을(를)' 같은 표기를 읽는 소리에 맞는 조사로 바꾼다 (받침: 0 1 3 6 7 8, L M N R)
const josa = (s) => String(s).replace(/([0-9A-Za-z])((?:<\/b>)?)(을\(를\)|이\(가\)|은\(는\)|와\(과\))/g, (_, c, tag, p) => { const f = /[013678LMNR]/i.test(c); return c + tag + { 을: f ? '을' : '를', 이: f ? '이' : '가', 은: f ? '은' : '는', 와: f ? '과' : '와' }[p[0]]; });

/* 단계형 공통: o.n() 단계 수, o.top() 조작부, o.view(k) 그림, o.say(k) 설명, o.ask(k) 예상 문제, o.note, o.set(이름, 값) 설정 변경 */
function stepper(el, S, o) {
  S.k = S.k || 0;
  const draw = () => {
    const n = o.n(); S.k = Math.min(S.k, n);
    el.innerHTML = `<div class="sim-h"><b>직접 해 보기: ${o.title}</b><span class="dim">${S.k} / ${n}</span></div>
      ${o.top ? o.top() : ''}${o.view(S.k)}
      <div class="sim-say" aria-live="polite">${verdict(S)}${josa(o.say(S.k))}</div>
      ${askBox(S)}${bar(S, n, '시작')}<div class="sim-foot">${o.ask ? quizBox(S) : ''}${o.foot ? o.foot() : ''}</div>
      ${o.note ? `<p class="sim-note">${o.note}</p>` : ''}`;
  };
  drive(el, S, {
    pause: o.pause || 1500, count: () => o.n(), draw, ask: (k) => { const a = o.ask ? o.ask(k) : null; return a && { ...a, q: josa(a.q) }; },
    click(b, act) { if (b.dataset.v !== undefined && o.set && o.set(b.dataset.s, b.dataset.v) !== false) act.reset(); },
    change(t, act) { if (o.set) { o.set(t.dataset.s, t.value); act.reset(); } },
  });
}

/* ═════════ 계산 ═════════ */
const calc = {
  // 페이지 교체. 칸을 고정해 둔다. LFU 횟수는 내보내면 지우고 다시 들어오면 1부터 센다
  page(ref, f, algo) {
    const fr = [], load = {}, used = {}, cnt = {}; let faults = 0;
    return ref.map((p, i) => {
      const before = fr.slice(), hit = fr.includes(p); let out = null, why = '';
      if (hit) { cnt[p]++; why = `${p}은(는) 이미 프레임에 있다. 적중이다.`; }
      else {
        faults++;
        if (fr.length < f) { fr.push(p); why = `${p}이(가) 프레임에 없다. 빈 프레임에 넣는다. 처음 넣는 것도 부재로 센다.`; }
        else {
          const next = (x) => { const j = ref.indexOf(x, i + 1); return j < 0 ? Infinity : j; }, old = (a, b) => load[a] - load[b];
          const c = fr.slice().sort({ FIFO: old, LRU: (a, b) => used[a] - used[b], OPT: (a, b) => (next(a) === next(b) ? 0 : next(b) - next(a)) || old(a, b), LFU: (a, b) => cnt[a] - cnt[b] || old(a, b) }[algo]);
          out = c[0];
          const list = { FIFO: () => `들어온 순서 ${fr.slice().sort(old).join(' → ')} → 가장 먼저 들어온 ${out}`, LRU: () => `마지막으로 쓴 순서 ${fr.slice().sort((a, b) => used[a] - used[b]).join(' → ')} → 가장 오래 쓰지 않은 ${out}`,
            OPT: () => `다음에 쓰는 때 ${fr.map((x) => `${x}: ${next(x) === Infinity ? '없음' : `${next(x) + 1}번째`}`).join(', ')} → 가장 늦게 쓸 ${out}`, LFU: () => `사용 횟수 ${fr.map((x) => `${x}: ${cnt[x]}회`).join(', ')} → 가장 적은 ${out}` }[algo]();
          const tie = (algo === 'OPT' && next(c[0]) === next(c[1])) || (algo === 'LFU' && cnt[c[0]] === cnt[c[1]]);
          why = `${p}이(가) 없고 빈 프레임도 없다. ${list}을(를) 내보낸다.${tie ? ' 조건이 같은 페이지가 있어 먼저 들어온 쪽을 골랐다.' : ''}`;
          fr[fr.indexOf(out)] = p;
        }
        load[p] = i; cnt[p] = 1;
      }
      used[p] = i;
      return { p, hit, out, before, frames: fr.slice(), faults, why };
    });
  },
  subnet(ip, p) {
    const n = ip.reduce((a, b) => a * 256 + b, 0), size = 2 ** (32 - p), net = Math.floor(n / size) * size, bc = net + size - 1;
    const dot = (x) => [24, 16, 8, 0].map((s) => Math.floor(x / 2 ** s) % 256);
    const mask = dot(2 ** 32 - size), i = Math.floor(p / 8), block = 2 ** (8 - (p % 8));
    return { mask, net: dot(net), bc: dot(bc), first: dot(net + 1), last: dot(bc - 1), hosts: size - 2, i, block };
  },
  gate: { AND: (a, b) => a & b, OR: (a, b) => a | b, NOT: (a) => 1 - a, NAND: (a, b) => 1 - (a & b), NOR: (a, b) => 1 - (a | b), XOR: (a, b) => a ^ b, XNOR: (a, b) => 1 - (a ^ b) },
  adder(a, b, c) { const x = a ^ b, g1 = a & b, g2 = x & c; return { x, g1, g2, s: x ^ c, out: g1 | g2 }; },
  tree(mode) {
    const T = { A: ['B', 'C'], B: ['D', 'E'], C: [null, 'F'], D: [], E: ['G', null], F: [], G: [] }, out = [];
    const go = (n) => { if (!n) return; const [l, r] = T[n]; if (mode === 'pre') out.push(n); go(l); if (mode === 'in') out.push(n); go(r); if (mode === 'post') out.push(n); };
    go('A'); return out;
  },
  // 윈도우 프레임. rows 는 정렬된 [id, sal]
  frame(rows, kind) {
    return rows.map(([, v], i) => {
      const idx = rows.map((_, j) => j).filter((j) => ({ run: rows[j][1] <= v, rows: j <= i, near: Math.abs(j - i) <= 1, range: Math.abs(rows[j][1] - v) <= 100 })[kind]);
      return { idx, val: kind === 'range' ? idx.length : idx.reduce((s, j) => s + rows[j][1], 0) };
    });
  },
  hier(kind) {
    const E = [[100, 'A', null], [110, 'B', 100], [120, 'C', 100], [111, 'D', 110]], out = [];
    const go = (e, lv, by) => {
      out.push({ name: e[1], id: e[0], lv, by, cut: kind === 'where' && e[1] === 'B' });
      (kind === 'up' ? E.filter((x) => x[0] === e[2]) : E.filter((x) => x[2] === e[0] && !(kind === 'conn' && x[1] === 'B'))).sort((a, b) => a[0] - b[0]).forEach((x) => go(x, lv + 1, e));
    };
    go(kind === 'up' ? E[3] : E[0], 1, null); return out;
  },
  sort(a0, algo) {
    const a = a0.slice(), n = a.length, st = [], ends = [];
    const add = (x) => st.push({ ...x, a: a.slice() });
    const sw = (i, j) => { [a[i], a[j]] = [a[j], a[i]]; };
    if (algo === 'bubble') for (let r = 1; r < n; r++) {
      for (let j = 0; j < n - r; j++) { const [x, y] = [a[j], a[j + 1]], yes = x > y, was = a.slice(); if (yes) sw(j, j + 1); add({ r, was, c: [j, j + 1], yes, fix: [n - r + 1, n], q: `${x}와(과) ${y}, 자리를 바꿀까?`, t: yes ? `${x} > ${y}이므로 자리를 바꾼다.` : `${x} ≤ ${y}이므로 그대로 둔다.` }); }
      ends.push(a.slice());
    } else if (algo === 'select') for (let r = 1; r < n; r++) {
      let m = r - 1;
      for (let j = r; j < n; j++) { const yes = a[j] < a[m], old = a[m]; if (yes) m = j; add({ r, was: a.slice(), c: [j], min: m, yes, fix: [0, r - 1], q: `지금까지의 최솟값은 ${old}이다. ${a[j]}을(를) 보면 최솟값이 바뀔까?`, t: yes ? `${a[j]} < ${old}이므로 최솟값은 이제 ${a[j]}이다.` : `${a[j]}은(는) ${old}보다 작지 않으므로 최솟값은 그대로 ${old}이다.` }); }
      const was = a.slice(), x = a[r - 1], y = a[m]; sw(r - 1, m);
      add({ r, was, c: [r - 1, m], end: 1, fix: [0, r], t: m === r - 1 ? `${x}이(가) 이미 맨 앞에 있어 그대로 둔다.` : `남은 부분의 맨 앞 ${x}와(과) 최솟값 ${y}을(를) 교환한다.` }); ends.push(a.slice());
    } else for (let r = 1; r < n; r++) {
      for (let j = r; j > 0; j--) { const [x, y] = [a[j - 1], a[j]], yes = x > y, was = a.slice(); if (yes) sw(j - 1, j); add({ r, was, c: [j - 1, j], yes, fix: [0, r + 1], q: `끼워 넣는 값은 ${y}이다. 앞의 ${x}을(를) 뒤로 밀까?`, t: yes ? `${x} > ${y}이므로 ${x}을(를) 뒤로 밀고 ${y}을(를) 앞으로 옮긴다.` : `${x} ≤ ${y}이므로 ${y}의 자리가 정해졌다.` }); if (!yes) break; }
      ends.push(a.slice());
    }
    return { st, ends };
  },
};

/* ═════════ 1. 페이지 교체 ═════════ */
function page(el, S, p) {
  const init = () => { S.ref = p.ref.slice(); S.f = p.f; }; if (!S.ref) { init(); S.algo = 'FIFO'; }
  const run = () => calc.page(S.ref, S.f, S.algo);
  stepper(el, S, {
    title: '페이지 교체', n: () => S.ref.length,
    top: () => `${seg('algo', ['FIFO', 'LRU', 'OPT', 'LFU'].map((x) => [x, x]), S.algo, '알고리즘')}<div class="sim-in"><label>참조열 <input type="text" inputmode="numeric" value="${S.ref.join(' ')}" data-s="ref"></label><label>프레임 <input type="number" inputmode="numeric" min="1" max="5" value="${S.f}" data-s="f"></label></div>`,
    view(k) {
      const R = run();
      return `<div class="sim-x"><table class="pg"><tbody><tr><th>참조</th>${R.map((s, i) => `<td class="ref ${i === k - 1 ? 'cur' : i === k ? 'nxt' : ''}">${s.p}</td>`).join('')}</tr>${Array.from({ length: S.f }, (_, j) => `<tr><th>${j + 1}</th>${R.map((s, i) => { const v = i < k ? s.frames[j] : undefined; return `<td class="${i < k && v === s.p ? (s.hit ? 'c1' : 'c3') : ''}">${v ?? ''}</td>`; }).join('')}</tr>`).join('')}<tr><th>부재</th>${R.map((s, i) => `<td class="${i < k && !s.hit ? 'bad' : ''}">${i < k ? (s.hit ? '-' : 'F') : ''}</td>`).join('')}</tr></tbody></table></div>`;
    },
    say(k) { if (!k) return '노란 칸은 새로 들어온 페이지, 파란 칸은 적중한 페이지입니다. 참조열과 프레임 수를 바꿔도 됩니다.'; const s = run()[k - 1]; return `${esc(s.why)} <b>지금까지 부재 ${s.faults}회</b>${k === S.ref.length ? ` / 전체 ${k}번 참조` : ''}`; },
    ask(k) { const s = run()[k], o = ['적중', ...(s.before.length < S.f ? ['부재, 빈 프레임에 넣기'] : s.before.map((x) => `부재, ${x} 내보내기`))], r = s.hit ? '적중' : s.out === null ? '부재, 빈 프레임에 넣기' : `부재, ${s.out} 내보내기`; return { q: `다음 참조는 ${s.p}이다. 어떻게 될까?`, opts: o, ans: o.indexOf(r) }; },
    set(n, v) {
      if (n === 'algo') S.algo = v; else if (n === 'base') init();
      else if (n === 'f') S.f = Math.min(5, Math.max(1, Math.round(+v) || S.f));
      else if (n === 'ref') { const a = (/[\s,]/.test(v.trim()) ? v.split(/[\s,]+/) : v.split('')).filter((x) => /^\d{1,2}$/.test(x)).map(Number).slice(0, 20); if (a.length) S.ref = a; } else return false;
    },
    foot: () => `<span><button type="button" class="link" data-s="base" data-v="1">본문 예제로</button></span>`,
    note: 'LFU는 내보낸 페이지의 횟수를 지우고, 다시 들어오면 1부터 센다. 조건이 같으면 먼저 들어온 페이지를 내보낸다. 시험에서는 문제의 조건을 따른다.',
  });
}

/* ═════════ 2. 서브네팅 ═════════ */
function subnet(el, S, p) {
  const init = () => { S.ip = p.ip.slice(); S.p = p.p; }; if (!S.ip) init();
  const b8 = (n) => n.toString(2).padStart(8, '0');
  const line = (t, oct, on, why) => `<div class="ip ${on ? '' : 'off'}"><div><b>${t}</b><span class="t-num">${on ? oct.join('.') : ''}</span><small>${on ? why || '' : ''}</small></div><code>${on ? oct.map((o, i) => [...b8(o)].map((c, j) => `<i class="${i * 8 + j < S.p ? 'n' : 'h'}">${c}</i>`).join('')).join('<s>.</s>') : '&nbsp;'}</code></div>`;
  stepper(el, S, {
    title: '서브네팅', n: () => 5,
    top: () => `<div class="sim-in"><label>IP 주소 <input type="text" inputmode="decimal" value="${S.ip.join('.')}" data-s="ip" autocomplete="off"></label><label>프리픽스 /<input type="number" inputmode="numeric" min="8" max="30" value="${S.p}" data-s="p"></label></div><input type="range" min="8" max="30" value="${S.p}" data-s="p" aria-label="프리픽스 길이">`,
    view(k) { const R = calc.subnet(S.ip, S.p); return `<div class="ips"><p class="ip-key"><span class="n">네트워크 ${S.p}비트</span><span class="h">호스트 ${32 - S.p}비트</span></p>${line('IP 주소', S.ip, true)}${line('마스크', R.mask, k > 0, '네트워크 비트는 모두 1')}${line('네트워크', R.net, k > 2, '호스트 비트를 모두 0으로')}${line('브로드캐스트', R.bc, k > 3, '호스트 비트를 모두 1로')}</div>`; },
    say(k) {
      const R = calc.subnet(S.ip, S.p), nth = ['첫', '둘', '셋', '넷'][R.i] + '째 옥텟';
      return ['프리픽스를 움직이면 네트워크 비트와 호스트 비트의 경계가 옮겨 갑니다. 시작을 누르면 시험에서 푸는 순서대로 계산합니다.',
        `앞에서부터 ${S.p}개의 비트가 1이다. 마스크는 <b>${R.mask.join('.')}</b>`,
        `경계가 있는 ${nth}을 본다. 블록 크기 = 256 − ${R.mask[R.i]} = <b>${R.block}</b>`,
        `${nth}의 ${S.ip[R.i]}을(를) ${R.block}의 배수로 내리면 ${R.net[R.i]}이다. 네트워크 주소는 <b>${R.net.join('.')}</b>${R.i < 3 ? ' (뒤 옥텟은 0)' : ''}`,
        `${R.net[R.i]} + ${R.block} − 1 = ${R.bc[R.i]}이다. 브로드캐스트 주소는 <b>${R.bc.join('.')}</b>${R.i < 3 ? ' (뒤 옥텟은 255)' : ''}`,
        `호스트 범위는 <b>${R.first.join('.')} ~ ${R.last.join('.')}</b>, 개수는 2^${32 - S.p} − 2 = <b>${R.hosts.toLocaleString('en-US')}개</b>`][k];
    },
    ask(k) {
      const R = calc.subnet(S.ip, S.p), near = (o, d) => o.map((x, i) => (i === R.i ? Math.min(255, Math.max(0, x + d)) : x)).join('.'), H = R.hosts;
      return [mix('서브넷 마스크는?', R.mask.join('.'), [calc.subnet(S.ip, S.p === 30 ? 29 : S.p + 1).mask.join('.'), calc.subnet(S.ip, S.p === 8 ? 9 : S.p - 1).mask.join('.')], S.p),
        mix('블록 크기는?', R.block, [R.block * 2, R.block / 2 >= 1 ? R.block / 2 : 4, R.mask[R.i]], S.p),
        mix('네트워크 주소는?', R.net.join('.'), [S.ip.join('.'), near(R.net, R.block), near(R.net, -R.block)], S.p),
        mix('브로드캐스트 주소는?', R.bc.join('.'), [near(R.bc, 1), near(R.bc, -1), near(R.bc, R.block)], S.p),
        mix('쓸 수 있는 호스트 수는?', `${H}개`, [`${H + 2}개`, `${H + 1}개`, `${2 * H + 2}개`], S.p)][k];
    },
    set(n, v) {
      if (n === 'p') S.p = Math.min(30, Math.max(8, Math.round(+v) || S.p));
      else if (n === 'ip') { const a = v.trim().split('.'); if (a.length === 4 && a.every((x) => /^\d{1,3}$/.test(x) && +x < 256)) S.ip = a.map(Number); }
      else if (n === 'base') init(); else return false;
    },
    foot: () => '<span><button type="button" class="link" data-s="base" data-v="1">본문 예제로</button></span>',
  });
}

/* ═════════ 3. 논리 회로 ═════════ */
function logic(el, S, p) {
  if (!S.in) { S.in = [1, 0, 1]; S.mode = p.mode || 'full'; S.gate = 'AND'; S.show = true; }
  const w = (v, pts) => `<polyline class="${v ? 's-blue w3' : 's-pencil'}" points="${pts}"/>`;
  const box = (x, y, t) => `<rect class="f-soft" x="${x}" y="${y}" width="56" height="38" rx="4"/><text class="t-b" x="${x + 28}" y="${y + 19}">${t}</text>`;
  const dot = (x, y, v) => `<circle class="${v ? 'f-bluek' : 'f-pencil'} s-none" cx="${x}" cy="${y}" r="3.5"/>`;
  const end = (y, t, v) => `<text class="t-b t-l" x="306" y="${y}">${t} = ${S.show ? v : '?'}</text>`;
  const draw = () => {
    const [a, b, c] = S.in; let svg, rows, head, cols, out, ins;
    const o = (v) => (S.show ? v : 0);
    if (S.mode === 'gate') {
      const f = calc.gate[S.gate], one = S.gate === 'NOT', y = f(a, b); ins = one ? ['A'] : ['A', 'B']; out = `출력 ${y}`;
      svg = `<svg viewBox="0 0 360 96" role="img" aria-label="${S.gate} 게이트">${w(a, `40,${one ? 48 : 36} 150,${one ? 48 : 36}`)}${one ? '' : w(b, '40,60 150,60')}${w(o(y), '206,48 296,48')}<rect class="f-soft" x="150" y="22" width="56" height="52" rx="4"/><text class="t-b" x="178" y="48">${S.gate}</text><text class="t-b" x="24" y="${one ? 48 : 34}">A</text>${one ? '' : '<text class="t-b" x="24" y="62">B</text>'}${end(48, '출력', y)}</svg>`;
      head = [...ins, '출력']; rows = (one ? [[0], [1]] : [[0, 0], [0, 1], [1, 0], [1, 1]]).map((r) => [r, [f(...r)]]);
    } else {
      const half = S.mode === 'half', R = calc.adder(a, b, half ? 0 : c); ins = half ? ['A', 'B'] : ['A', 'B', 'Cin'];
      if (half) svg = `<svg viewBox="0 0 360 150" role="img" aria-label="반가산기">${w(a, '40,30 150,30')}${w(b, '40,50 150,50')}${w(a, '90,30 90,100 150,100')}${w(b, '110,50 110,120 150,120')}${dot(90, 30, a)}${dot(110, 50, b)}${w(o(R.x), '206,40 296,40')}${w(o(R.g1), '206,110 296,110')}${box(150, 21, 'XOR')}${box(150, 91, 'AND')}<text class="t-b" x="24" y="29">A</text><text class="t-b" x="24" y="51">B</text>${end(40, '합 S', R.x)}${end(110, 'C', R.g1)}</svg>`;
      else svg = `<svg viewBox="0 0 368 212" role="img" aria-label="전가산기">${w(a, '34,24 84,24')}${w(b, '34,44 84,44')}${w(a, '50,24 50,168 84,168')}${w(b, '66,44 66,188 84,188')}${dot(50, 24, a)}${dot(66, 44, b)}${w(c, '34,116 164,116 164,44 180,44')}${w(c, '164,116 180,116')}${dot(164, 116, c)}${w(o(R.x), '140,34 150,34 150,26 180,26')}${w(o(R.x), '150,34 150,98 180,98')}${dot(150, 34, o(R.x))}${w(o(R.s), '236,35 300,35')}${w(o(R.g2), '236,107 246,107 246,138 252,138')}${w(o(R.g1), '140,178 246,178 246,156 252,156')}<polyline class="${o(R.out) ? 's-blue w3' : 's-pencil'}" points="308,147 322,147 322,170"/>${box(84, 15, 'XOR')}${box(180, 16, 'XOR')}${box(180, 88, 'AND')}${box(84, 159, 'AND')}${box(252, 128, 'OR')}<text class="t-b" x="18" y="23">A</text><text class="t-b" x="18" y="45">B</text><text class="t-b" x="17" y="117">Cin</text>${end(35, '합 S', R.s)}<text class="t-b" x="322" y="184">Cout = ${S.show ? R.out : '?'}</text></svg>`;
      head = [...ins, 'S', half ? 'C' : 'Cout']; rows = Array.from({ length: half ? 4 : 8 }, (_, i) => { const r = half ? [i >> 1, i & 1] : [i >> 2, (i >> 1) & 1, i & 1], q = calc.adder(r[0], r[1], r[2] || 0); return [r, [q.s, q.out]]; });
      const sum = a + b + (half ? 0 : c); out = `${half ? `${a} + ${b}` : `${a} + ${b} + ${c}`} = ${sum}, 2진수로 ${R.out}${R.s}이다. 합 S = ${R.s}, 자리올림 ${half ? 'C' : 'Cout'} = ${R.out}`;
    }
    const cur = S.in.slice(0, ins.length).join('');
    el.innerHTML = `<div class="sim-h"><b>직접 해 보기: 논리 회로</b></div>${seg('mode', [['gate', '게이트'], ['half', '반가산기'], ['full', '전가산기']], S.mode, '회로')}
      ${S.mode === 'gate' ? `<div class="sim-pick">${Object.keys(calc.gate).map((g) => `<button type="button" class="btn ${g === S.gate ? 'primary' : ''}" data-s="gate" data-v="${g}">${g}</button>`).join('')}</div>` : ''}
      <div class="sim-sw">${ins.map((n, i) => `<button type="button" class="btn ${S.in[i] ? 'primary' : ''}" data-s="in" data-v="${i}" aria-pressed="${!!S.in[i]}">${n} = ${S.in[i]}</button>`).join('')}</div>
      <div class="fig">${svg}</div><div class="sim-say" aria-live="polite">${S.show ? out : `출력을 먼저 생각해 보세요. <button type="button" class="btn" data-s="show" data-v="1">확인</button>`}</div>
      <table class="sim-tb tt"><thead><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(([r, q]) => { const on = r.join('') === cur; return `<tr class="${on ? 'on' : ''}">${r.map((v) => `<td>${v}</td>`).join('')}${q.map((v) => `<td><b>${on && !S.show ? '?' : v}</b></td>`).join('')}</tr>`; }).join('')}</tbody></table>
      <div class="sim-foot"><label class="sim-chk"><input type="checkbox" data-s="hide" ${S.hide ? 'checked' : ''}> 출력을 가리고 먼저 맞혀 보기</label></div><p class="sim-note">입력 버튼을 누르면 0과 1이 바뀐다. 굵은 파란 선이 1, 가는 회색 선이 0이다.</p>`;
  };
  el.addEventListener('click', (e) => { const t = e.target.closest('button[data-s]'); if (!t) return; const { s, v } = t.dataset; if (s === 'show') S.show = true; else { if (s === 'in') S.in[+v] ^= 1; else S[s] = v; S.show = !S.hide; } draw(); const f = el.querySelector(`button[data-s="${s}"][data-v="${v}"]`); if (f) f.focus({ preventScroll: true }); });
  el.addEventListener('change', (e) => { if (e.target.dataset.s === 'hide') { S.hide = e.target.checked; S.show = !S.hide; draw(); } });
  draw();
}

/* ═════════ 4. AM·FM 변조 ═════════ */
function wave(el, S, p) {
  if (!S.mode) { S.mode = p.mode || 'am'; S.m = 50; S.df = 75; S.fm = 15; }
  const W = 340, N = 1020, path = (f, y0) => { let d = ''; for (let i = 0; i <= N; i++) { const u = i / N; d += `${i ? 'L' : 'M'}${(10 + u * W).toFixed(1)} ${(y0 - f(u)).toFixed(1)}`; } return d; };
  const pic = () => {
    const am = S.mode === 'am', sig = (u) => Math.sin(4 * Math.PI * u), m = S.m / 100;
    let mod, env = '';
    if (am) { const A = (u) => Math.max(0, 1 + m * sig(u)) * 21; mod = path((u) => A(u) * Math.sin(2 * Math.PI * 34 * u), 142); env = `<path class="s-red dash" d="${path(A, 142)}"/><path class="s-red dash" d="${path((u) => -A(u), 142)}"/>`; }
    else { const dev = (S.df / 75) * 20, cyc = 2 * (S.fm / 15), ph = (u) => 2 * Math.PI * (30 * u - (dev / (2 * Math.PI * cyc)) * Math.cos(2 * Math.PI * cyc * u)); mod = path((u) => 34 * Math.sin(ph(u)), 142); }
    const cyc = am ? 2 : 2 * (S.fm / 15), h = am ? 26 * (m / 1.5) : 24 * (S.df / 75);
    return `<svg viewBox="0 0 360 214" role="img" aria-label="신호파와 피변조파"><text class="t-l t-sm t-pencil" x="10" y="10">신호파</text><line class="s-rule" x1="10" y1="48" x2="350" y2="48"/><path class="s-blue w2" d="${path((u) => h * Math.sin(2 * Math.PI * cyc * u), 48)}"/><text class="t-l t-sm t-pencil" x="10" y="88">피변조파${am ? ' (점선은 포락선)' : ''}</text><line class="s-rule" x1="10" y1="142" x2="350" y2="142"/><path class="w1" d="${mod}"/>${env}</svg>`;
  };
  const text = () => {
    if (S.mode === 'am') {
      const m = S.m / 100, kind = m === 0 ? '변조하지 않은 상태다. 반송파만 나간다.' : m < 1 ? '정상 변조다. 포락선이 신호파 모양을 따라간다.' : m === 1 ? '최대 변조(100%)다. 포락선이 0까지 내려간다.' : '<b class="bad">과변조다.</b> 포락선이 잘려 일그러지고 인접 채널에 혼신을 준다.';
      return `${kind}<dl><div><dt>포락선 최대 A</dt><dd>${r2(1 + m)}Vc</dd></div><div><dt>포락선 최소 B</dt><dd>${m <= 1 ? `${r2(1 - m)}Vc` : '0에서 잘림'}</dd></div><div><dt>변조도 m</dt><dd>${m > 0 && m <= 1 ? `(${r2(1 + m)} − ${r2(1 - m)}) ÷ (${r2(1 + m)} + ${r2(1 - m)}) = ${r2(m)}` : r2(m)}</dd></div>${m <= 1 ? `<div><dt>전체 전력</dt><dd>Pc(1 + m²/2) = ${r2(1 + m * m / 2)}Pc</dd></div><div><dt>측파대 전력 비율</dt><dd>${r2(100 * (m * m / 2) / (1 + m * m / 2))}%</dd></div>` : ''}</dl>`;
    }
    const mf = S.df / S.fm;
    return `신호파가 (+) 최대일 때 가장 촘촘하고 (−) 최대일 때 가장 성기다. 진폭은 늘 같다.<dl><div><dt>변조지수 mf</dt><dd>${S.df} ÷ ${S.fm} = ${r2(mf)}</dd></div><div><dt>대역폭 BW</dt><dd>2(${S.df} + ${S.fm}) = ${2 * (S.df + S.fm)}kHz</dd></div></dl>`;
  };
  const sl = (k, t, min, max, st, u) => `<label class="sim-sl"><span>${t} <b data-o="${k}">${S[k]}${u}</b></span><input type="range" min="${min}" max="${max}" step="${st}" value="${S[k]}" data-s="${k}" data-u="${u}"></label>`;
  const draw = () => { el.innerHTML = `<div class="sim-h"><b>직접 해 보기: 변조 파형</b></div>${seg('mode', [['am', 'AM'], ['fm', 'FM']], S.mode, '변조 방식')}${S.mode === 'am' ? sl('m', '변조율', 0, 150, 5, '%') : sl('df', '최대 주파수 편이 Δf', 5, 75, 5, 'kHz') + sl('fm', '신호 주파수 fm', 5, 15, 5, 'kHz')}<div class="fig wv">${pic()}</div><div class="sim-say wt">${text()}</div><p class="sim-note">${S.mode === 'am' ? '파형의 반송파 주파수는 보기 쉽게 낮춰 그렸다.' : 'Δf는 신호파의 진폭이 정하므로 편이를 키우면 신호파도 커진다. 촘촘한 정도는 보기 쉽게 과장해 그렸다.'}</p>`; };
  el.addEventListener('click', (e) => { const t = e.target.closest('button[data-s]'); if (t) { S.mode = t.dataset.v; draw(); } });
  el.addEventListener('input', (e) => { const t = e.target; if (!t.dataset.s) return; S[t.dataset.s] = +t.value; el.querySelector(`[data-o="${t.dataset.s}"]`).textContent = t.value + t.dataset.u; el.querySelector('.wv').innerHTML = pic(); el.querySelector('.wt').innerHTML = text(); });
  draw();
}

/* ═════════ 5. 캡슐화 ═════════ */
function encap(el, S) {
  const L = ['7~5 상위 계층', '4 전송', '3 네트워크', '2 데이터 링크', '1 물리'], U = ['데이터', '세그먼트', '패킷', '프레임', '비트'];
  const at = (k) => (k <= 5 ? { side: 0, l: k - 1 } : { side: 1, l: 10 - k }); // k: 1~10
  const pdu = (l) => (l === 4 ? '<span class="bit">0110 1001 1100 0101 …</span>' : `${l > 2 ? '<span class="c3">H2</span>' : ''}${l > 1 ? '<span class="c2">H3</span>' : ''}${l > 0 ? '<span class="c1">H4</span>' : ''}<span class="c0 d">데이터</span>${l > 2 ? '<span class="c3">FCS</span>' : ''}`);
  const down = ['보낼 데이터를 만든다. 여기서는 4계층부터 붙는 헤더만 표시한다.', '전송 계층이 헤더 H4를 붙인다. 데이터 단위는 세그먼트다.', '네트워크 계층이 IP 주소 등이 담긴 헤더 H3를 붙인다. 데이터 단위는 패킷이다.', '데이터 링크 계층이 MAC 주소 등이 담긴 헤더 H2와 오류 검출용 트레일러 FCS를 붙인다. 데이터 단위는 프레임이다.', '물리 계층이 프레임을 비트로 바꿔 전송 매체로 보낸다.'];
  const up = ['받은 데이터를 응용 프로그램에 전달한다. 보낸 것과 같은 데이터가 되었다.', '전송 계층이 H4를 확인하고 떼어 낸 뒤 데이터를 상위 계층에 올린다.', '네트워크 계층이 H3를 확인하고 떼어 낸 뒤 세그먼트를 올린다.', '데이터 링크 계층이 FCS로 오류를 검사하고 H2와 FCS를 떼어 낸 뒤 패킷을 올린다.', '수신 측 물리 계층이 비트를 받아 프레임으로 올린다.'];
  stepper(el, S, {
    title: '캡슐화와 역캡슐화', n: () => 10,
    view(k) { const c = k ? at(k) : null; return `<div class="osi">${[0, 1].map((s) => `<div><b>${s ? '수신 측' : '송신 측'}</b><ol>${L.map((t, l) => `<li class="${c && c.side === s && c.l === l ? 'on' : (s ? k > 10 - l : k > l + 1) ? 'done' : ''}">${t}</li>`).join('')}</ol></div>`).join(`<span class="${k === 5 || k === 6 ? 'on' : ''}">비트<br>→</span>`)}</div><div class="pdu">${c ? `<div>${pdu(c.l)}</div><small>${L[c.l]} 계층의 데이터 단위: <b>${U[c.l]}</b></small>`.replace('계층 계층', '계층') : ''}</div>`; },
    say(k) { if (!k) return '데이터가 송신 측 계층을 내려가며 헤더가 붙고, 수신 측에서 올라가며 떨어지는 과정입니다.'; const c = at(k); return `<b>${c.side ? '역캡슐화' : '캡슐화'}</b> ${(c.side ? up : down)[c.l]}`; },
    ask(k) { const c = at(k + 1); return c.side === 0 && c.l ? { q: `${L[c.l].slice(2)} 계층에서 데이터 단위의 이름은?`, opts: U, ans: c.l } : c.side && c.l > 0 && c.l < 4 ? { q: `수신 측 ${L[c.l].slice(2)} 계층이 떼어 내는 것은?`, opts: ['H4', 'H3', 'H2와 FCS'], ans: c.l - 1 } : null; },
    note: 'H는 헤더, 숫자는 계층 번호다.',
  });
}

/* ═════════ 6. TCP 연결과 종료 ═════════ */
function tcp(el, S) {
  const M = [['>', 'SYN', 'seq=100', '클라이언트가 연결을 요청하고 자신의 시작 순서 번호(예: 100)를 알린다.'], ['<', 'SYN + ACK', 'seq=300, ack=101', '서버가 요청을 확인하고(ack = 100 + 1) 자신도 연결을 요청한다(시작 순서 번호 예: 300).'], ['>', 'ACK', 'ack=301', '클라이언트가 서버의 요청을 확인한다(ack = 300 + 1). <b>연결이 성립했다.</b>'],
    ['>', 'FIN', '', '데이터를 다 주고받은 뒤, 클라이언트가 보낼 것이 없다고 알린다.'], ['<', 'ACK', '', '서버가 FIN을 확인한다. 서버는 아직 남은 데이터를 보낼 수 있다.'], ['<', 'FIN', '', '서버도 보낼 것이 없다고 알린다.'], ['>', 'ACK', '', '클라이언트가 FIN을 확인한다. <b>양쪽 연결이 모두 끝났다.</b>']];
  stepper(el, S, {
    title: 'TCP 연결 설정과 종료', n: () => 7,
    view(k) {
      const y = (i) => 46 + i * 34 + (i > 2 ? 34 : 0);
      return `<div class="fig"><svg viewBox="0 0 360 336" role="img" aria-label="TCP 메시지 순서"><rect class="f-soft" x="14" y="6" width="84" height="26" rx="4"/><text class="t-b" x="56" y="19">클라이언트</text><rect class="f-soft" x="262" y="6" width="84" height="26" rx="4"/><text class="t-b" x="304" y="19">서버</text><line class="s-pencil" x1="56" y1="32" x2="56" y2="328"/><line class="s-pencil" x1="304" y1="32" x2="304" y2="328"/>
      ${k > 2 ? `<rect class="f-ok s-none" x="57" y="${y(2) + 28}" width="246" height="26"/><text class="t-sm" x="180" y="${y(2) + 41}">연결 성립, 데이터 전송</text>` : ''}
      ${M.slice(0, k).map(([d, t, s], i) => { const r = d === '>', on = i === k - 1; return `<line class="${on ? 's-blue w2' : ''}" x1="${r ? 56 : 304}" y1="${y(i) + 6}" x2="${r ? 304 : 56}" y2="${y(i) + 20}" marker-end="url(#${on ? 'bb-ar-b' : 'bb-ar'})"/><text class="t-b t-sm ${on ? 't-blue' : ''}" x="180" y="${y(i) + 1}">${t}${s ? ` (${s})` : ''}</text>`; }).join('')}</svg></div>`;
    },
    say: (k) => (k ? `<b>${k <= 3 ? `연결 설정 ${k}/3` : `연결 종료 ${k - 3}/4`}</b> ${M[k - 1][3]}` : '3번의 메시지로 연결하고 4번의 메시지로 끊는 과정입니다.'),
    ask(k) { const o = ['SYN', 'SYN + ACK', 'ACK', 'FIN']; return { q: `다음에 ${M[k][0] === '>' ? '클라이언트' : '서버'}가 보내는 것은?`, opts: o, ans: o.indexOf(M[k][1]) }; },
    note: '순서 번호 100과 300은 예시다. 클라이언트가 먼저 끊는 경우를 그렸다.',
  });
}

/* ═════════ 7. 스택·큐·데크 ═════════ */
function stack(el, S) {
  const CAP = 5, reset = () => { S.a = []; S.out = []; S.next = 0; S.msg = ''; }; if (!S.a) { S.mode = 'stack'; reset(); }
  const GO = ['ABC', 'ACB', 'BAC', 'BCA', 'CBA', 'CAB'];
  const BT = { stack: [['pushR', 'Push'], ['popR', 'Pop']], queue: [['pushR', '삽입 (Rear)'], ['popL', '삭제 (Front)']], deque: [['pushL', '왼쪽 삽입'], ['popL', '왼쪽 삭제'], ['pushR', '오른쪽 삽입'], ['popR', '오른쪽 삭제']] };
  const lab = { stack: ['바닥', 'Top'], queue: ['Front', 'Rear'], deque: ['왼쪽 끝', '오른쪽 끝'] };
  const draw = () => {
    const goal = S.mode === 'stack' && S.goal; let g = '';
    if (goal) { const o = S.out.join(''), lim = S.next >= 3; g = o === goal ? `<span class="good">${goal} 순서로 꺼냈습니다.</span>` : !goal.startsWith(o) ? `<span class="bad">${o}(으)로 나와 ${goal}가 될 수 없습니다.</span> ${goal === 'CAB' ? 'C를 먼저 꺼내면 스택에는 A 위에 B가 있어 B가 먼저 나옵니다. CAB는 어떻게 해도 불가능합니다.' : '비우고 다시 해 보세요.'}` : `A, B, C를 차례로 넣으면서 ${goal} 순서로 꺼내 보세요.${lim ? ' 이제 꺼내기만 남았습니다.' : ''}`; }
    el.innerHTML = `<div class="sim-h"><b>직접 해 보기: 스택·큐·데크</b><span class="dim">${S.a.length} / ${CAP}</span></div>${seg('mode', [['stack', '스택'], ['queue', '큐'], ['deque', '데크']], S.mode, '자료구조')}
      <div class="stk"><div class="stk-l"><span>${lab[S.mode][0]}</span><span>${lab[S.mode][1]}</span></div><div class="stk-b">${Array.from({ length: CAP }, (_, i) => `<span class="${S.a[i] ? `c${S.a[i].charCodeAt(0) % 4}` : 'no'} ${S.now === i ? 'now' : ''}">${S.a[i] || ''}</span>`).join('')}</div></div>
      <div class="sim-pick two">${BT[S.mode].map(([k, t]) => `<button type="button" class="btn ${/push/.test(k) ? 'primary' : ''}" data-s="${k}">${t}</button>`).join('')}</div>
      <p class="sim-out">꺼낸 순서: <b>${S.out.join(' ') || '없음'}</b> <button type="button" class="link" data-s="clear">비우기</button></p>
      <div class="sim-say" aria-live="polite">${S.msg || { stack: '한쪽 끝(Top)에서만 넣고 뺍니다. 나중에 넣은 것이 먼저 나옵니다(LIFO).', queue: 'Rear로 넣고 Front로 뺍니다. 먼저 넣은 것이 먼저 나옵니다(FIFO).', deque: '양쪽 끝에서 모두 넣고 뺄 수 있습니다.' }[S.mode]}${g ? `<br>${g}` : ''}</div>
      ${S.mode === 'stack' ? `<div class="sim-goal"><span>출력 순서 만들기</span>${GO.map((x) => `<button type="button" class="btn ${S.goal === x ? 'primary' : ''}" data-s="goal" data-v="${x}">${x}</button>`).join('')}</div>` : ''}`;
  };
  el.addEventListener('click', (e) => {
    const t = e.target.closest('button[data-s]'); if (!t) return; const { s, v } = t.dataset; S.now = -1;
    if (s === 'mode') { S.mode = v; S.goal = null; reset(); } else if (s === 'goal') { S.goal = S.goal === v ? null : v; reset(); } else if (s === 'clear') reset();
    else if (/push/.test(s)) {
      if (S.goal && S.next >= 3) S.msg = 'A, B, C를 모두 넣었습니다. 이제 꺼내세요.';
      else if (S.a.length === CAP) S.msg = '<b class="bad">오버플로(Overflow)</b> 가득 차서 더 넣을 수 없습니다.';
      else { const x = String.fromCharCode(65 + (S.next++ % 26)); if (s === 'pushL') { S.a.unshift(x); S.now = 0; } else { S.a.push(x); S.now = S.a.length - 1; } S.msg = `${x}${/[LMNR]/.test(x) ? '을' : '를'} 넣었습니다.`; }
    } else if (!S.a.length) S.msg = '<b class="bad">언더플로(Underflow)</b> 비어 있어 꺼낼 것이 없습니다.';
    else { const x = s === 'popL' ? S.a.shift() : S.a.pop(); S.out.push(x); S.msg = `${x}${/[LMNR]/.test(x) ? '을' : '를'} 꺼냈습니다.`; }
    draw(); const f = el.querySelector(`button[data-s="${s}"]${v ? `[data-v="${v}"]` : ''}`); if (f) f.focus({ preventScroll: true });
  });
  draw();
}

/* ═════════ 8. 트리 순회 ═════════ */
function tree(el, S) {
  S.mode = S.mode || 'pre';
  const P = { A: [180, 26], B: [110, 84], C: [250, 84], D: [66, 142], E: [154, 142], F: [294, 142], G: [122, 200] }, E = ['AB', 'AC', 'BD', 'BE', 'CF', 'EG'], KID = { A: ['B', 'C'], B: ['D', 'E'], C: [null, 'F'], E: ['G', null] };
  const RULE = { pre: 'Root → Left → Right', in: 'Left → Root → Right', post: 'Left → Right → Root' };
  const why = (n) => { const [l, r] = KID[n] || []; if (!l && !r) return `${n}은(는) 자식이 없어 차례가 오면 바로 방문한다.`; return S.mode === 'pre' ? `${n}을(를) 근으로 하는 서브트리에 왔으므로 자식보다 먼저 방문한다.` : S.mode === 'in' ? `${l ? `${n}의 왼쪽 서브트리를 마쳤으므로` : `${n}은(는) 왼쪽 자식이 없으므로`} ${n}을(를) 방문한다.${r ? ' 다음은 오른쪽이다.' : ''}` : `${n}의 ${l && r ? '왼쪽과 오른쪽 서브트리를' : `${l ? '왼쪽' : '오른쪽'} 서브트리를`} 모두 마쳤으므로 이제 방문한다.`; };
  stepper(el, S, {
    title: '트리 순회', n: () => 7, pause: 1300,
    top: () => `${seg('mode', [['pre', '전위'], ['in', '중위'], ['post', '후위']], S.mode, '순회 방법')}<p class="sim-rule">${RULE[S.mode]}</p>`,
    view(k) { const o = calc.tree(S.mode), v = o.slice(0, k); return `<div class="fig"><svg viewBox="0 0 360 224" role="img" aria-label="이진 트리">${E.map(([a, b]) => `<line class="s-pencil" x1="${P[a][0]}" y1="${P[a][1]}" x2="${P[b][0]}" y2="${P[b][1]}"/>`).join('')}${Object.keys(P).map((n) => { const i = v.indexOf(n), [x, y] = P[n]; return `<circle class="f-paper s-none" cx="${x}" cy="${y}" r="19"/><circle class="${i === k - 1 && k ? 'f-hl w2' : i >= 0 ? 'f-blue s-blue' : 'f-paper'}" cx="${x}" cy="${y}" r="18"/><text class="t-b" x="${x}" y="${y}">${n}</text>${i >= 0 ? `<text class="t-sm t-b t-blue" x="${x + 27}" y="${y - 12}">${i + 1}</text>` : ''}`; }).join('')}</svg></div><p class="sim-out">방문 순서: <b>${v.join(' ') || '없음'}</b></p>`; },
    say: (k) => (k ? why(calc.tree(S.mode)[k - 1]) : '근(Root)을 언제 방문하느냐가 다릅니다. 왼쪽 서브트리는 항상 오른쪽보다 먼저입니다.'),
    ask(k) { const o = calc.tree(S.mode), left = Object.keys(P).filter((n) => !o.slice(0, k).includes(n)); return left.length > 1 ? { q: '다음에 방문할 노드는?', opts: left, ans: left.indexOf(o[k]) } : null; },
    set(n, v) { if (n !== 'mode') return false; S.mode = v; },
  });
}

/* ═════════ 9. 윈도우 프레임 ═════════ */
function frame(el, S) {
  S.kind = S.kind || 'run';
  const T = [[1, 100], [2, 150], [3, 150], [4, 300], [5, 350]];
  const SQL = { run: 'SUM(SAL) OVER (ORDER BY SAL)', rows: 'SUM(SAL) OVER (ORDER BY SAL, ID ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW)', near: 'SUM(SAL) OVER (ORDER BY ID ROWS BETWEEN 1 PRECEDING AND 1 FOLLOWING)', range: 'COUNT(*) OVER (ORDER BY SAL RANGE BETWEEN 100 PRECEDING AND 100 FOLLOWING)' };
  const sal = (r) => r.idx.map((j) => T[j][1]);
  stepper(el, S, {
    title: '윈도우 프레임', n: () => 5,
    top: () => `${seg('kind', [['run', '기본(RANGE)'], ['rows', 'ROWS 누적'], ['near', 'ROWS 앞뒤 1'], ['range', 'RANGE ±100']], S.kind, '프레임')}<pre class="sim-sql"><code>${SQL[S.kind]}</code></pre>`,
    view(k) { const R = calc.frame(T, S.kind), c = k ? R[k - 1] : null; return `<table class="sim-tb wf"><thead><tr><th></th><th>ID</th><th>SAL</th><th>결과</th></tr></thead><tbody>${T.map((r, i) => `<tr class="${c && c.idx.includes(i) ? 'in' : ''}"><td>${i === k - 1 ? '현재 행' : c && c.idx.includes(i) ? '프레임' : ''}</td><td>${r[0]}</td><td>${r[1]}</td><td><b>${i < k ? R[i].val : ''}</b></td></tr>`).join('')}</tbody></table>`; },
    say(k) {
      if (!k) return '현재 행이 한 줄씩 내려갈 때, 계산에 들어가는 행(노란 부분)이 어떻게 바뀌는지 봅니다.';
      const r = calc.frame(T, S.kind)[k - 1], v = T[k - 1][1];
      return { run: () => `SAL이 ${v} 이하인 행을 모두 더한다. ${sal(r).join(' + ')} = <b>${r.val}</b>${v === 150 ? ' 값이 같은 ID 2와 3이 함께 들어가 결과가 같다.' : ''}`, rows: () => `첫 행부터 현재 행까지 행 수로 센다. ${sal(r).join(' + ')} = <b>${r.val}</b>${v === 150 ? ' 값이 같아도 행마다 결과가 다르다.' : ''}`,
        near: () => `앞 1행, 현재 행, 뒤 1행을 더한다. ${sal(r).join(' + ')} = <b>${r.val}</b>${k === 1 ? ' 앞 행이 없어 2행만 더한다.' : k === 5 ? ' 뒤 행이 없어 2행만 더한다.' : ''}`, range: () => `SAL이 ${v - 100}~${v + 100}인 행을 센다. ${sal(r).join(', ')} → <b>${r.val}행</b>` }[S.kind]();
    },
    ask(k) { const v = (x) => calc.frame(T, x)[k].val, r = v(S.kind); return mix(`ID ${T[k][0]} 행의 결과는?`, r, S.kind === 'range' ? [r + 1, r - 1, 5] : [v('rows'), v('run'), v('near'), r + 50, r + 100].filter((x) => x !== r), k); },
    set(n, v) { if (n !== 'kind') return false; S.kind = v; },
    note: 'ROWS 누적은 SAL이 같은 두 행의 순서가 정해지도록 ORDER BY에 ID를 더했다.',
  });
}

/* ═════════ 10. 계층형 질의 ═════════ */
function hier(el, S) {
  S.kind = S.kind || 'down';
  const SQL = { down: 'START WITH 상사 IS NULL\nCONNECT BY PRIOR 사번 = 상사', up: "START WITH 이름 = 'D'\nCONNECT BY PRIOR 상사 = 사번", where: "WHERE 이름 <> 'B'\nSTART WITH 상사 IS NULL\nCONNECT BY PRIOR 사번 = 상사", conn: "START WITH 상사 IS NULL\nCONNECT BY PRIOR 사번 = 상사\n       AND 이름 <> 'B'" };
  const P = { A: [180, 26, 'NULL'], B: [100, 94, 100], C: [260, 94, 100], D: [100, 162, 110] }, ID = { A: 100, B: 110, C: 120, D: 111 };
  const cutAt = () => (S.kind === 'where' ? 1 : 0); // WHERE 는 전개가 끝난 뒤 한 단계 더
  stepper(el, S, {
    title: '계층형 질의', n: () => calc.hier(S.kind).length + cutAt(),
    top: () => `${seg('kind', [['down', '순방향'], ['up', '역방향'], ['where', 'WHERE로 B 제외'], ['conn', 'CONNECT BY로 B 제외']], S.kind, '조건')}<pre class="sim-sql"><code>${esc(SQL[S.kind])}\nORDER SIBLINGS BY 사번</code></pre>`,
    view(k) {
      const R = calc.hier(S.kind), v = R.slice(0, k), fin = cutAt() && k > R.length, now = v.length && !fin && k <= R.length ? R[k - 1].name : '';
      return `<div class="fig"><svg viewBox="0 0 360 190" role="img" aria-label="사원 계층">${['AB', 'AC', 'BD'].map(([a, b]) => `<line class="s-pencil" x1="${P[a][0]}" y1="${P[a][1]}" x2="${P[b][0]}" y2="${P[b][1]}"/>`).join('')}${Object.keys(P).map((n) => { const [x, y, m] = P[n], r = v.find((e) => e.name === n), off = (S.kind === 'conn' && (n === 'B' || n === 'D')) || (fin && r && r.cut); return `<rect class="f-paper s-none" x="${x - 58}" y="${y - 20}" width="116" height="40"/><rect class="${off ? 'f-paper s-pencil dash' : n === now ? 'f-hl w2' : r ? 'f-blue s-blue' : 'f-paper'}" x="${x - 58}" y="${y - 20}" width="116" height="40" rx="4"/><text class="t-b ${off ? 't-pencil' : ''}" x="${x}" y="${y - 7}">${n} (사번 ${ID[n]})</text><text class="t-sm t-pencil" x="${x}" y="${y + 9}">상사 ${m}</text>`; }).join('')}</svg></div>
      <table class="sim-tb"><thead><tr><th>LEVEL</th><th>사번</th><th>이름</th></tr></thead><tbody>${R.map((r, i) => (i < k ? `<tr class="${fin && r.cut ? 'gone' : i === k - 1 ? 'in' : ''}"><td>${r.lv}</td><td>${r.id}</td><td>${r.name}</td></tr>` : '<tr><td>&nbsp;</td><td></td><td></td></tr>')).join('')}</tbody></table>`;
    },
    say(k) {
      if (!k) return 'START WITH로 시작 행을 찾고, 방금 읽은 행(PRIOR)과 조건이 맞는 행을 이어서 읽습니다.';
      const R = calc.hier(S.kind); if (k > R.length) return '전개가 끝난 뒤 WHERE를 행마다 적용한다. <b>B만 빠지고 그 자식 D는 남는다.</b>';
      const r = R[k - 1], end = k === R.length && !cutAt() ? (S.kind === 'conn' ? ' <b>B가 이어지지 않아 그 아래 D도 나오지 않는다.</b>' : S.kind === 'up' ? ' A의 상사는 NULL이라 끝난다.' : '') : '';
      if (!r.by) return `START WITH 조건에 맞는 ${r.name}에서 시작한다. LEVEL은 1이다.`;
      return (S.kind === 'up' ? `방금 읽은 ${r.by[1]}의 상사 번호 ${r.by[2]}을(를) 사번으로 가진 ${r.name}을(를) 읽는다. LEVEL ${r.lv}` : `${r.by[1]}의 사번 ${r.by[0]}을(를) 상사로 가진 ${r.name}을(를) 읽는다. LEVEL ${r.lv}${r.name === 'D' ? '. C보다 B의 자식 D가 먼저다(깊이 우선).' : ''}`) + end;
    },
    ask(k) { const R = calc.hier(S.kind); if (!k || k >= R.length) return null; const o = Object.keys(P).filter((n) => !R.slice(0, k).some((r) => r.name === n)); return o.length > 1 ? { q: '다음에 읽는 행은?', opts: o, ans: o.indexOf(R[k].name) } : null; },
    set(n, v) { if (n !== 'kind') return false; S.kind = v; },
  });
}

/* ═════════ 11. 정렬 ═════════ */
function sort(el, S, p) {
  if (!S.a) { S.a = p.a.slice(); S.algo = 'bubble'; }
  const run = () => calc.sort(S.a, S.algo);
  stepper(el, S, {
    title: '정렬', n: () => run().st.length, pause: 1100,
    top: () => `${seg('algo', [['select', '선택'], ['bubble', '버블'], ['insert', '삽입']], S.algo, '정렬 방법')}<div class="sim-in"><label>자료 <input type="text" inputmode="numeric" value="${S.a.join(' ')}" data-s="a"></label></div>`,
    view(k) {
      const R = run(), s = k ? R.st[k - 1] : null, a = s ? s.a : S.a, max = Math.max(...S.a), done = k === R.st.length;
      const rounds = R.ends.map((e, i) => { const last = R.st.reduce((m, x, j) => (x.r === i + 1 ? j + 1 : m), 0); return k >= last ? `<li>${i + 1}회전 <b>${e.join(', ')}</b></li>` : ''; }).join('');
      return `<div class="bars">${a.map((v, i) => `<span class="${done || (s && i >= s.fix[0] && i < s.fix[1] && S.algo !== 'insert') ? 'fix' : ''} ${s && s.c.includes(i) && !done ? 'cmp' : ''} ${s && s.min === i ? 'min' : ''}"><i style="height:${12 + (v / max) * 78}px"></i><b>${v}</b></span>`).join('')}</div><ul class="rounds">${rounds}</ul>`;
    },
    say(k) { if (!k) return { select: '남은 원소 중 최솟값을 찾아 맨 앞과 바꿉니다.', bubble: '이웃한 두 값을 비교해 순서가 틀리면 바꿉니다.', insert: '앞쪽의 정렬된 부분에 다음 값을 끼워 넣습니다.' }[S.algo]; const R = run(), s = R.st[k - 1]; return `<b>${s.r}회전</b> ${s.t}${k === R.st.length ? ` <b>정렬이 끝났다. 모두 ${k}단계다.</b>` : ''}`; },
    ask(k) { const s = run().st[k]; return s.q ? { q: s.q, opts: ['예', '아니요'], ans: s.yes ? 0 : 1 } : null; },
    set(n, v) { if (n === 'algo') S.algo = v; else if (n === 'a') { const x = v.split(/[\s,]+/).filter((t) => /^\d{1,2}$/.test(t)).map(Number).slice(0, 8); if (x.length > 1) S.a = x; } else if (n === 'base') S.a = p.a.slice(); else return false; },
    foot: () => '<span><button type="button" class="link" data-s="base" data-v="1">본문 예제로</button></span>',
    note: '파란 막대는 비교 중인 값, 초록 막대는 자리가 정해진 값이다. 선택 정렬에서 노란 막대는 지금까지의 최솟값이다.',
  });
}

Object.assign(base.sims, { page, subnet, logic, wave, encap, tcp, stack, tree, frame, hier, sort });
base.names = Object.keys(base.sims); base.calc = calc;
if (typeof module !== 'undefined') module.exports = base;
})();
