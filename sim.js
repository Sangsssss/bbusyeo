/* 움직이는 시뮬레이션. 본문의 ```sim 이름 블록을 app.js 가 <div class="sim"> 으로 바꾸고 BB_SIM.mount 를 부른다.
   계산(순수 함수)과 화면을 나눠 두었다. 계산은 _제작/sim-test.js 가 본문 예제 값과 비교해 검사한다. */
(() => {
'use strict';
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const r2 = (x) => String(Math.round(x * 100) / 100);
const calm = () => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } };

/* ═════════ 계산 1: 프로세스 스케줄링 ═════════
   procs: [{ n: 'P1', a: 도착, b: 실행 }], algo: FCFS | SJF | HRN | SRT | RR, q: 할당량
   segs: [{ p(번호, -1 = 쉼), s, e, ready:[{ i, rem, wait, ratio }], why, note }] */
function schedule(procs, algo, q) {
  const N = procs.length, rem = procs.map((p) => p.b), end = Array(N).fill(null), segs = [];
  const name = (i) => procs[i].n;
  const order = procs.map((_, i) => i).sort((x, y) => procs[x].a - procs[y].a || x - y); // 도착 순, 같으면 번호 순
  const rank = Object.fromEntries(order.map((i, k) => [i, k]));
  const info = (list, t) => list.map((i) => { const w = t - procs[i].a - (procs[i].b - rem[i]); return { i, rem: rem[i], wait: w, ratio: (w + procs[i].b) / procs[i].b }; });
  let t = 0, queue = [], seen = 0, guard = 0;
  const admit = (upto) => { while (seen < N && procs[order[seen]].a <= upto) queue.push(order[seen++]); };
  admit(0);
  while (end.some((x) => x === null) && guard++ < 1000) {
    if (!queue.length) {
      const next = procs[order[seen]].a;
      segs.push({ p: -1, s: t, e: next, ready: [], why: `준비 큐가 비어 있어 시각 ${next}까지 CPU가 쉰다.`, note: '' });
      t = next; admit(t); continue;
    }
    const ready = info(queue, t);
    let pick = ready[0], note = '';
    const best = (key, dir, label) => {
      const s = ready.slice().sort((x, y) => dir * (x[key] - y[key]) || rank[x.i] - rank[y.i]);
      if (s[1] && Math.abs(s[0][key] - s[1][key]) < 1e-9) note = `${label} 같은 프로세스가 있어 먼저 도착한 쪽을 골랐다. 시험에서는 문제의 조건을 따른다.`;
      return s[0];
    };
    let why;
    const only = ready.length === 1 ? `준비 큐에 ${name(ready[0].i)}만 있다.` : '';
    if (algo === 'SJF') { pick = best('rem', 1, '실행 시간이'); why = only || `실행 시간 비교: ${ready.map((r) => `${name(r.i)} ${r.rem}`).join(', ')} → 가장 짧은 ${name(pick.i)}`; }
    else if (algo === 'SRT') { pick = best('rem', 1, '남은 시간이'); why = only || `남은 시간 비교: ${ready.map((r) => `${name(r.i)} ${r.rem}`).join(', ')} → 가장 짧은 ${name(pick.i)}`; }
    else if (algo === 'HRN') { pick = best('ratio', -1, '우선순위 값이'); why = only || `(대기 + 실행) ÷ 실행: ${ready.map((r) => `${name(r.i)} (${r.wait}+${procs[r.i].b})/${procs[r.i].b} = ${r2(r.ratio)}`).join(', ')} → 가장 큰 ${name(pick.i)}`; }
    else if (algo === 'RR') why = only || `준비 큐의 맨 앞 ${name(pick.i)} 차례다.`;
    else why = only || `가장 먼저 도착한 ${name(pick.i)} 차례다.`;
    const i = pick.i, s = t;
    queue = queue.filter((x) => x !== i);
    if (algo === 'RR') {
      const run = Math.min(q, rem[i]);
      t += run; rem[i] -= run;
      const clash = rem[i] > 0 && procs.some((p) => p.a === t);
      admit(t); // 겹치면 새로 도착한 프로세스를 먼저 넣는다
      if (rem[i] > 0) queue.push(i);
      why += rem[i] > 0 ? ` 할당량 ${q}만큼 실행하고 ${rem[i]}이 남아 큐 맨 뒤로 간다.` : ` ${run}만큼 실행하고 끝난다.`;
      if (clash) note = `시각 ${t}에 할당 시간 종료와 새 도착이 겹쳤다. 여기서는 새로 도착한 프로세스를 먼저 넣었다. 시험에서는 문제의 조건을 따른다.`;
    } else if (algo === 'SRT') {
      for (;;) {
        const nx = seen < N ? procs[order[seen]].a : Infinity;
        const run = Math.min(rem[i], nx - t);
        t += run; rem[i] -= run; admit(t);
        if (!rem[i]) break;
        const rival = queue.slice().sort((x, y) => rem[x] - rem[y] || rank[x] - rank[y])[0];
        if (rival !== undefined && rem[rival] < rem[i]) { why += ` 시각 ${t}에 남은 시간이 더 짧은 ${name(rival)}(${rem[rival]})에게 CPU를 빼앗긴다(${name(i)}는 ${rem[i]} 남음).`; break; }
      }
      if (rem[i] > 0) { queue.push(i); queue.sort((x, y) => rank[x] - rank[y]); }
    } else { t += rem[i]; rem[i] = 0; admit(t); }
    if (!rem[i]) end[i] = t;
    segs.push({ p: i, s, e: t, ready, why, note });
  }
  const res = procs.map((p, i) => ({ end: end[i], tat: end[i] - p.a, wait: end[i] - p.a - p.b }));
  return { segs, res, total: t, avgW: res.reduce((x, r) => x + r.wait, 0) / N, avgT: res.reduce((x, r) => x + r.tat, 0) / N };
}

/* ═════════ 계산 2: 명령어 사이클 (직접 주소 지정, 누산기 하나) ═════════
   명령어 = 연산 코드 4비트 + 주소부 4비트 (이 시뮬레이션만의 예시 명령) */
const OPS = { LOAD: 1, ADD: 2, STORE: 3 };
const bin = (n, w) => n.toString(2).padStart(w, '0');
function cpuTrace(prog, data) {
  let st = { pc: 0, mar: null, mbr: null, ir: null, ac: 0, mem: { ...data } };
  prog.forEach((c, i) => { st.mem[i] = c; });
  const out = [];
  const push = (phase, op, text, moves, change, ins) => {
    const before = st; st = { ...st, ...change, mem: change.mem || st.mem };
    out.push({ phase, op, text, moves, before, after: st, ins });
  };
  prog.forEach((c, k) => {
    push('인출', 'MAR ← PC', '다음에 실행할 명령어의 주소를 MAR로 보낸다.', [['PC', 'MAR', { addr: st.pc }]], { mar: st.pc }, k);
    push('인출', 'MBR ← M[MAR], PC ← PC + 1', '주소 버스로 주소를 보내면 데이터 버스로 명령어가 온다. PC는 1 늘어 다음 명령어를 가리킨다.', [['MAR', 'MEM', { addr: st.mar }], ['MEM', 'MBR', c]], { mbr: c, pc: st.pc + 1 }, k);
    push('인출', 'IR ← MBR', '읽어 온 명령어를 IR로 옮긴다. 이제 IR에는 현재 명령어가 있다.', [['MBR', 'IR', c]], { ir: c }, k);
    push('해독', '연산 코드 해독', `명령 해독기가 IR의 연산 코드를 해독한다: ${c.op}`, [['IR', 'DEC', c]], {}, k);
    push('실행', 'MAR ← IR의 주소부', `데이터가 있는 주소 ${c.adr}번을 MAR로 보낸다.`, [['IR', 'MAR', { addr: c.adr }]], { mar: c.adr }, k);
    if (c.op === 'STORE') {
      push('실행', 'MBR ← AC', '저장할 값을 누산기에서 MBR로 옮긴다.', [['AC', 'MBR', st.ac]], { mbr: st.ac }, k);
      push('실행', 'M[MAR] ← MBR', `MBR의 값을 기억장치 ${c.adr}번지에 쓴다.`, [['MAR', 'MEM', { addr: c.adr }], ['MBR', 'MEM', st.mbr]], { mem: { ...st.mem, [c.adr]: st.mbr } }, k);
    } else {
      const v = st.mem[c.adr];
      push('실행', 'MBR ← M[MAR]', `기억장치 ${c.adr}번지의 데이터를 읽어 온다.`, [['MAR', 'MEM', { addr: c.adr }], ['MEM', 'MBR', v]], { mbr: v }, k);
      if (c.op === 'LOAD') push('실행', 'AC ← MBR', '읽어 온 데이터를 누산기(AC)에 넣는다.', [['MBR', 'AC', v]], { ac: v }, k);
      else push('실행', 'AC ← AC + MBR', `연산장치(ALU)가 ${st.ac} + ${v} = ${st.ac + v}를 계산해 누산기(AC)에 넣는다.`, [[['MBR', 'ALU', v], ['AC', 'ALU', st.ac]], ['ALU', 'AC', st.ac + v]], { ac: st.ac + v }, k);
    }
  });
  return { start: out[0].before, steps: out };
}
const PROG = [{ op: 'LOAD', adr: 10 }, { op: 'ADD', adr: 11 }, { op: 'STORE', adr: 12 }];
const DATA = { 10: 7, 11: 5, 12: 0 };

/* ═════════ 화면 공통 ═════════ */
const bar = (S, n, first) => `<div class="sim-bar">
  <button type="button" class="btn" data-s="prev" ${S.k ? '' : 'disabled'}>이전</button>
  <button type="button" class="btn primary" data-s="next" ${S.k < n && !S.ask ? '' : 'disabled'}>${S.k ? '다음' : first}</button>
  <button type="button" class="btn" data-s="auto" aria-pressed="${!!S.auto}" ${S.k < n ? '' : 'disabled'}>${S.auto ? '멈춤' : '자동'}</button>
  <button type="button" class="btn" data-s="reset" ${S.k ? '' : 'disabled'}>처음</button></div>`;
const quizBox = (S) => `<label class="sim-chk"><input type="checkbox" data-s="quiz" ${S.quiz ? 'checked' : ''}> 다음 단계를 먼저 맞혀 보기</label>`;
const askBox = (S) => (S.ask ? `<div class="sim-ask" role="group" aria-label="예상하기"><b>${esc(S.ask.q)}</b><div class="sim-opts">${S.ask.opts.map((o, i) => `<button type="button" class="btn" data-s="pick" data-i="${i}">${esc(o)}</button>`).join('')}</div></div>` : '');
const verdict = (S) => (S.said ? `<span class="${S.said.ok ? 'good' : 'bad'}">${S.said.ok ? '맞았습니다.' : `아닙니다. 고른 답: ${esc(S.said.pick)}`}</span> ` : '');

// 버튼 동작 공통: 화면(draw)과 한 단계 애니메이션(play), 예상 문제(ask)만 시뮬레이션마다 다르다
function drive(el, S, sim) {
  let busy = false, timer = 0;
  const focusKey = () => { const a = document.activeElement; return a && el.contains(a) ? a.dataset.s : null; };
  const draw = () => {
    const f = focusKey(); sim.draw();
    if (f && f !== 'pick') { const b = el.querySelector(`[data-s="${f}"]`); if (b && !b.disabled) b.focus({ preventScroll: true }); }
  };
  const stop = () => { clearTimeout(timer); S.auto = false; };
  const forward = async () => {
    if (busy || S.k >= sim.count()) return;
    busy = true; S.ask = null;
    const token = S.run;
    if (sim.play) await sim.play(S.k);
    busy = false;
    if (S.run !== token || !el.isConnected) return; // 도중에 처음으로 돌아갔거나 화면을 떠났다
    S.k++;
    if (S.k >= sim.count()) stop();
    draw();
    if (S.auto) timer = setTimeout(forward, sim.pause || 1100);
  };
  const act = {
    next() {
      if (busy) return;
      S.said = null;
      if (S.quiz && !S.ask) { const a = sim.ask(S.k); if (a) { S.ask = a; draw(); return; } }
      forward();
    },
    pick(b) { if (busy || !S.ask) return; const i = +b.dataset.i; S.said = { ok: i === S.ask.ans, pick: S.ask.opts[i] }; forward(); },
    prev() { if (busy) return; stop(); S.ask = null; S.said = null; S.k = Math.max(0, S.k - 1); draw(); },
    reset() { stop(); S.run = (S.run || 0) + 1; busy = false; S.k = 0; S.ask = null; S.said = null; draw(); },
    auto() { if (S.auto) { stop(); draw(); return; } S.auto = true; S.ask = null; S.said = null; draw(); forward(); },
  };
  S.auto = false; S.run = (S.run || 0) + 1;
  el.addEventListener('click', (e) => { const b = e.target.closest('button[data-s]'); if (!b) return; if (act[b.dataset.s]) act[b.dataset.s](b); else if (sim.click) sim.click(b, act); });
  el.addEventListener('change', (e) => { if (e.target.dataset.s === 'quiz') { S.quiz = e.target.checked; S.ask = null; draw(); } else if (sim.change) sim.change(e.target, act); });
  draw();
}

/* ═════════ 화면 1: 명령어 사이클 ═════════ */
const BOX = { PC: [14, 40], MAR: [114, 40], IR: [14, 110], MBR: [114, 110], DEC: [14, 180], ALU: [14, 250], AC: [114, 250] };
const BW = 80, BH = 38, MX = 262, MY = 40, MH = 30;
const NAMES = { PC: 'PC', MAR: 'MAR', IR: 'IR', MBR: 'MBR', DEC: '명령 해독기', ALU: '연산장치', AC: '누산기 AC' };
const CELLS = [0, 1, 2, 10, 11, 12];
const cellY = (a) => MY + CELLS.indexOf(a) * (MH + 8) + (a >= 10 ? 14 : 0);
function route(from, to, adr) {
  const m = cellY(adr) + MH / 2;
  return {
    'PC>MAR': [[94, 59], [114, 59]], 'MBR>IR': [[114, 129], [94, 129]], 'IR>DEC': [[54, 148], [54, 180]],
    'IR>MAR': [[94, 120], [104, 120], [104, 68], [114, 68]], 'MBR>AC': [[154, 148], [154, 250]], 'AC>MBR': [[154, 250], [154, 148]],
    'MBR>ALU': [[154, 148], [154, 232], [54, 232], [54, 250]], 'AC>ALU': [[114, 277], [94, 277]], 'ALU>AC': [[94, 261], [114, 261]],
    'MAR>MEM': [[194, 59], [222, 59], [222, m - 6], [MX, m - 6]], 'MEM>MBR': [[MX, m + 6], [240, m + 6], [240, 129], [194, 129]], 'MBR>MEM': [[194, 129], [240, 129], [240, m + 6], [MX, m + 6]],
  }[from + '>' + to];
}
function cpu(el, S) {
  const T = cpuTrace(PROG, DATA), n = T.steps.length;
  S.k = S.k || 0;
  const show = (v, two) => {
    if (v === null || v === undefined) return '–';
    if (v.op) return S.bits && two !== false ? `${bin(OPS[v.op], 4)} ${bin(v.adr, 4)}` : `${v.op} ${v.adr}`;
    if (v.addr !== undefined) return S.bits ? bin(v.addr, 4) : String(v.addr);
    return S.bits ? bin(v, 8) : String(v);
  };
  const svg = (st, step, live) => {
    const hot = new Set(), wires = [];
    if (step) step.moves.flatMap((m) => (Array.isArray(m[0]) ? m : [m])).forEach(([a, b]) => {
      hot.add(a); hot.add(b);
      wires.push(`<polyline class="s-blue w2" points="${route(a, b, step.before.mar ?? 0).map((p) => p.join(',')).join(' ')}" marker-end="url(#bb-ar-b)"/>`);
    });
    const val = { PC: show({ addr: st.pc }), MAR: st.mar === null ? '–' : show({ addr: st.mar }), IR: show(st.ir), MBR: show(st.mbr), AC: show(st.ac), DEC: step && step.phase !== '인출' ? st.ir.op : '–', ALU: 'ALU' };
    const mode = step && hot.has('MEM') ? (step.op.startsWith('M[') ? '쓰기' : '읽기') : '';
    return `<svg viewBox="0 0 360 304" role="img" aria-label="CPU와 기억장치 사이의 데이터 이동">
      <rect class="f-paper s-pencil" x="4" y="8" width="200" height="290" rx="6"/><text class="t-b" x="104" y="20">CPU</text>
      <text class="t-b" x="${MX + 46}" y="20">기억장치</text>
      ${wires.join('')}
      ${Object.keys(BOX).map((b) => { const [x, y] = BOX[b], h = hot.has(b); return `<text class="t-sm t-pencil" x="${x + BW / 2}" y="${y - 7}">${b === 'PC' || b === 'MAR' || b === 'IR' || b === 'MBR' ? '' : ''}</text><rect class="${h ? 'f-blue s-blue w2' : 'f-soft'}" x="${x}" y="${y}" width="${BW}" height="${BH}" rx="3"/><text class="t-sm t-pencil" x="${x + BW / 2}" y="${y + 10}">${NAMES[b]}</text><text class="t-b t-mono ${S.bits && b !== 'DEC' && b !== 'ALU' ? 't-sm' : ''}" x="${x + BW / 2}" y="${y + 26}">${esc(val[b])}</text>`; }).join('')}
      ${CELLS.map((a) => { const y = cellY(a), h = hot.has('MEM') && step.before.mar === a; return `<rect class="${h ? 'f-blue s-blue w2' : a < 10 ? 'f-soft' : 'f-mark'}" x="${MX}" y="${y}" width="92" height="${MH}" rx="3"/><text class="t-sm t-pencil t-l" x="${MX + 2}" y="${y - 4}"></text><text class="t-b t-mono t-sm" x="${MX + 54}" y="${y + MH / 2}">${esc(show(st.mem[a]))}</text><text class="t-sm t-pencil" x="${MX + 11}" y="${y + MH / 2}">${a}</text>`; }).join('')}
      <text class="t-sm t-pencil" x="${MX + 46}" y="284">${mode ? `제어 신호: ${mode}` : '왼쪽 숫자는 주소'}</text>
      ${live ? '<g class="sim-tok"></g><g class="sim-tok"></g>' : ''}</svg>`;
  };
  const table = () => `<ol class="sim-prog">${PROG.map((c, i) => { const cur = S.k ? T.steps[S.k - 1].ins : -1; return `<li class="${i === cur ? 'on' : ''}"><code>${c.op} ${c.adr}</code> ${c.op === 'LOAD' ? `${c.adr}번지의 값을 AC에 넣기` : c.op === 'ADD' ? `AC에 ${c.adr}번지의 값을 더하기` : `AC의 값을 ${c.adr}번지에 저장`}</li>`; }).join('')}</ol>`;
  const paint = (st, step, live) => {
    el.innerHTML = `<div class="sim-h"><b>직접 해 보기: 명령어 사이클</b><span class="dim">${S.k} / ${n}</span></div>
      ${table()}
      <div class="sim-phase" aria-hidden="true">${['인출', '해독', '실행'].map((p) => `<span class="${step && step.phase === p ? 'on' : ''}">${p}</span>`).join('')}</div>
      <div class="fig">${svg(st, step, live)}</div>
      <div class="sim-say" aria-live="polite">${live ? '' : verdict(S)}${step ? `<code>${esc(step.op)}</code> ${esc(step.text)}` : '7 + 5를 계산해 12번지에 저장하는 프로그램입니다. 시작을 누르면 값이 어디로 옮겨 가는지 한 단계씩 보여 줍니다.'}${!live && S.k === n ? ' <b>12번지에 12가 저장되어 끝났습니다.</b>' : ''}</div>
      ${askBox(S)}${bar(S, n, '시작')}
      <div class="sim-foot">${quizBox(S)}<label class="sim-chk"><input type="checkbox" data-s="bits" ${S.bits ? 'checked' : ''}> 2진수(비트)로 보기</label></div>
      <p class="sim-note">LOAD·ADD·STORE와 8비트 형식(연산 코드 4비트 + 주소부 4비트)은 이해를 돕기 위한 예시다. 주소 지정은 직접 방식이다.</p>`;
  };
  const fly = (g, from, to, v, adr, ms) => new Promise((done) => {
    const pts = route(from, to, adr), txt = show(v), w = Math.max(24, txt.length * 7.4 + 10);
    const len = []; let sum = 0;
    for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); len.push(d); sum += d; }
    g.innerHTML = `<rect class="f-bluek s-none" x="${-w / 2}" y="-10" width="${w}" height="20" rx="4"/><text class="t-paper t-sm t-b t-mono" x="0" y="0">${esc(txt)}</text>`;
    const t0 = performance.now();
    const tick = (now) => {
      if (!g.isConnected) return done();
      const u = Math.min(1, Math.max(0, (now - t0) / ms)), z = u < 0.5 ? 2 * u * u : 1 - (2 - 2 * u) ** 2 / 2;
      let d = z * sum, i = 0; while (i < len.length - 1 && d > len[i]) d -= len[i++];
      const f = len[i] ? Math.min(1, d / len[i]) : 1, x = pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, y = pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f;
      g.setAttribute('transform', `translate(${Math.min(x, 358 - w / 2).toFixed(1)} ${y.toFixed(1)})`);
      if (u < 1) requestAnimationFrame(tick); else { g.innerHTML = ''; done(); }
    };
    requestAnimationFrame(tick);
  });
  drive(el, S, {
    pause: 1500, count: () => n,
    draw() { paint(S.k ? T.steps[S.k - 1].after : T.start, S.k ? T.steps[S.k - 1] : null, false); },
    async play(k) {
      const st = T.steps[k];
      if (calm()) return;
      paint(st.before, st, true);
      const g = el.querySelectorAll('.sim-tok');
      for (const m of st.moves) await Promise.all((Array.isArray(m[0]) ? m : [m]).map(([a, b, v], i) => fly(g[i], a, b, v, st.before.mar ?? 0, 850)));
    },
    ask(k) {
      const right = T.steps[k].op, pool = [...new Set(T.steps.map((s) => s.op))].filter((o) => o !== right);
      const opts = [right, pool[(k * 3 + 1) % pool.length], pool[(k * 3 + 4) % pool.length]].filter((o, i, a) => a.indexOf(o) === i);
      const turn = k % opts.length; const mixed = opts.slice(turn).concat(opts.slice(0, turn));
      return { q: '다음에 일어날 일은?', opts: mixed, ans: mixed.indexOf(right) };
    },
    change(t) { if (t.dataset.s === 'bits') { S.bits = t.checked; this.draw(); } },
  });
}

/* ═════════ 화면 2: 스케줄링 ═════════ */
const ALGO = { FCFS: '먼저 도착한 것부터', SJF: '실행 시간이 짧은 것부터 (비선점)', HRN: '(대기 + 실행) ÷ 실행 값이 큰 것부터', SRT: '남은 시간이 짧은 것부터 (선점)', RR: '돌아가며 할당량만큼씩 (선점)' };
const COL = ['c0', 'c1', 'c2', 'c3', 'c4'];
function sched(el, S, opt) {
  const base = opt.procs.map(([a, b], i) => ({ n: `P${i + 1}`, a, b }));
  if (!S.procs) { S.procs = base.map((p) => ({ ...p })); S.algo = 'FCFS'; S.q = opt.q; S.k = 0; }
  let R = schedule(S.procs, S.algo, S.q);
  const redo = (act) => { R = schedule(S.procs, S.algo, S.q); act.reset(); };
  const gantt = () => {
    const unit = 300 / R.total, done = R.segs.slice(0, S.k); let last = -99, low = false;
    const mark = (t) => { const x = t * unit; low = x - last < 18 && !low; last = x; return `<i class="${low ? 'low' : ''}" style="left:${(t / R.total) * 100}%">${t}</i>`; };
    return `<div class="gt"><div class="gt-bar">${done.map((s, i) => `<span class="${s.p < 0 ? 'idle' : COL[s.p]} ${i === S.k - 1 ? 'now' : ''}" style="left:${(s.s / R.total) * 100}%;width:${((s.e - s.s) / R.total) * 100}%">${s.p < 0 ? ((s.e - s.s) * unit > 20 ? '쉼' : '') : (s.e - s.s) * unit > 20 ? S.procs[s.p].n : s.p + 1}</span>`).join('')}</div><div class="gt-t">${mark(0)}${done.map((s) => mark(s.e)).join('')}</div></div>`;
  };
  const draw = () => {
    const n = R.segs.length, cur = S.k ? R.segs[S.k - 1] : null, now = cur ? cur.e : 0, fin = S.k === n;
    const nextReady = S.k < n ? R.segs[S.k].ready : [];
    el.innerHTML = `<div class="sim-h"><b>직접 해 보기: 스케줄링</b><span class="dim">시각 ${now} / ${R.total}</span></div>
      <div class="seg sim-seg" role="group" aria-label="스케줄링 기법">${Object.keys(ALGO).map((a) => `<button type="button" data-s="algo" data-a="${a}" class="${a === S.algo ? 'on' : ''}" aria-pressed="${a === S.algo}">${a}</button>`).join('')}</div>
      <p class="sim-rule">${ALGO[S.algo]}${S.algo === 'RR' ? ` <label>할당량 <input type="number" inputmode="numeric" min="1" max="20" value="${S.q}" data-s="q"></label>` : ''}</p>
      <table class="sim-tb"><thead><tr><th></th><th>도착</th><th>실행</th><th>종료</th><th>반환</th><th>대기</th></tr></thead><tbody>${S.procs.map((p, i) => { const r = R.res[i], d = r.end <= now && S.k > 0; return `<tr><th><span class="chip ${COL[i]}">${p.n}</span></th><td><input type="number" inputmode="numeric" min="0" max="30" value="${p.a}" data-s="a" data-i="${i}" aria-label="${p.n} 도착 시각"></td><td><input type="number" inputmode="numeric" min="1" max="20" value="${p.b}" data-s="b" data-i="${i}" aria-label="${p.n} 실행 시간"></td><td>${d ? r.end : ''}</td><td>${d ? r.tat : ''}</td><td>${d ? r.wait : ''}</td></tr>`; }).join('')}</tbody>
      <tfoot><tr><th colspan="4">평균</th><td>${fin ? r2(R.avgT) : ''}</td><td>${fin ? r2(R.avgW) : ''}</td></tr></tfoot></table>
      ${gantt()}
      <div class="sim-q">${fin ? '모든 프로세스가 끝났다.' : `시각 ${now} 준비 큐: ${nextReady.length ? nextReady.map((r) => `<span class="chip ${COL[r.i]}">${S.procs[r.i].n}</span><small>남은 ${r.rem}</small>`).join(' ') : '비어 있음'}`}</div>
      <div class="sim-say" aria-live="polite">${verdict(S)}${cur ? `<b>${cur.s}~${cur.e} ${cur.p < 0 ? '쉼' : S.procs[cur.p].n}</b> ${esc(cur.why)}${cur.note ? ` <span class="dim">${esc(cur.note)}</span>` : ''}` : '도착 시각과 실행 시간을 바꿔도 됩니다. 시작을 누르면 CPU를 받는 순서대로 간트 차트가 그려집니다.'}</div>
      ${askBox(S)}${bar(S, n, '시작')}
      <div class="sim-foot">${quizBox(S)}<span><button type="button" class="link" data-s="add" ${S.procs.length < 5 ? '' : 'disabled'}>프로세스 추가</button> <button type="button" class="link" data-s="del" ${S.procs.length > 2 ? '' : 'disabled'}>빼기</button> <button type="button" class="link" data-s="base">본문 예제로</button></span></div>
      <p class="sim-note">대기 = 종료 − 도착 − 실행, 반환 = 종료 − 도착. 문맥 교환 시간은 넣지 않는다.</p>`;
  };
  drive(el, S, {
    pause: 1600, count: () => R.segs.length, draw,
    ask(k) {
      const s = R.segs[k]; if (s.ready.length < 2) return null; // 고를 것이 없으면 묻지 않는다
      const c = s.ready.map((r) => r.i).sort((x, y) => x - y);
      return { q: `시각 ${s.s}, 다음에 CPU를 받을 프로세스는?`, opts: c.map((i) => S.procs[i].n), ans: c.indexOf(s.p) };
    },
    click(b, act) {
      const s = b.dataset.s;
      if (s === 'algo') S.algo = b.dataset.a;
      else if (s === 'add' && S.procs.length < 5) { const i = S.procs.length; S.procs.push({ n: `P${i + 1}`, a: Math.min(30, S.procs[i - 1].a + 1), b: 3 }); }
      else if (s === 'del' && S.procs.length > 2) S.procs.pop();
      else if (s === 'base') { S.procs = base.map((p) => ({ ...p })); S.q = opt.q; }
      else return;
      redo(act);
    },
    change(t, act) {
      const lim = { a: [0, 30], b: [1, 20], q: [1, 20] }[t.dataset.s]; if (!lim) return;
      const old = t.dataset.s === 'q' ? S.q : S.procs[+t.dataset.i][t.dataset.s], x = Math.round(Number(t.value));
      const v = t.value.trim() === '' || !Number.isFinite(x) ? old : Math.min(lim[1], Math.max(lim[0], x));
      if (t.dataset.s === 'q') S.q = v; else S.procs[+t.dataset.i][t.dataset.s] = v;
      redo(act);
    },
  });
}

/* ═════════ 붙이기 ═════════ */
const SIMS = { cpu, sched };
const keep = {}; // 동기화로 화면이 다시 그려져도 하던 단계를 잇는다
const api = {
  names: Object.keys(SIMS), sims: SIMS, kit: { esc, r2, bar, quizBox, askBox, verdict, drive }, schedule, cpuTrace, PROG, DATA,
  mount(root, key) {
    root.querySelectorAll('.sim[data-sim]').forEach((el, i) => {
      const f = SIMS[el.dataset.sim]; if (!f) return;
      const id = `${key}/${i}`;
      try { f(el, keep[id] || (keep[id] = {}), JSON.parse(el.dataset.p || '{}')); } catch (e) { el.textContent = '시뮬레이션을 불러오지 못했습니다.'; }
    });
  },
};
if (typeof window !== 'undefined') window.BB_SIM = api;
if (typeof module !== 'undefined') module.exports = api;
})();
