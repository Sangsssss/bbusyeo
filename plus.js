/* 학습 보조 기능: 틀린 이유, 계산 연습, 합격 가능성, 비교 연습, 검색, 5분 카드, 요약집, 접수 알림.
   app.js 가 BB_PLUS(ctx) 로 부른다. 화면 없이 쓰는 계산은 BB_PLUS.core 에 모아 _제작/plus-test.js 가 검사한다. */
(() => {
'use strict';
const SIM = typeof window !== 'undefined' ? window.BB_SIM : require('./sim2.js');
const R = (n) => Math.floor(Math.random() * n), pick = (a) => a[R(a.length)], rng = (a, b) => a + R(b - a + 1);
const num = (x) => String(Math.round(x * 100) / 100);
const table = (head, rows) => ({ head, rows });

/* ═════════ 계산 연습: make() 가 문제 하나를 만든다. a = 빈칸별 정답 목록 ═════════ */
const DRILL = {
  subnet: { t: '서브네팅', cid: 'cw3-u05-c03', exams: ['comm-w', 'gisa-w', 'gisa-p'], cids: { 'gisa-w': 'gw3-u03-c09', 'gisa-p': 'gp3-u04-c04' }, f: ['블록 크기 = 256 − 마스크 값', '호스트 수 = 2^h − 2', '브로드캐스트 = 다음 네트워크 주소 − 1'],
    make() {
      const p = rng(25, 29), ip = [192, 168, rng(0, 20), rng(1, 254)], r = SIM.calc.subnet(ip, p);
      return { q: `IP 주소 ${ip.join('.')}/${p}가 속한 서브넷의 네트워크 주소와 브로드캐스트 주소, 호스트에 줄 수 있는 주소 수를 구하시오.`, l: ['네트워크 주소', '브로드캐스트 주소', '호스트 수'], a: [[r.net.join('.')], [r.bc.join('.')], [String(r.hosts), r.hosts + '개']],
        s: [`마스크는 ${r.mask.join('.')}, 블록 크기는 256 − ${r.mask[3]} = ${r.block}`, `${ip[3]}을(를) ${r.block}의 배수로 내리면 ${r.net[3]} → 네트워크 주소 ${r.net.join('.')}`, `${r.net[3]} + ${r.block} − 1 = ${r.bc[3]} → 브로드캐스트 주소 ${r.bc.join('.')}`, `호스트 비트 ${32 - p}개 → 2^${32 - p} − 2 = ${r.hosts}`] };
    } },
  sched: { t: '스케줄링', cid: 'gw3-u03-c05', exams: ['gisa-w', 'gisa-p'], cids: { 'gisa-p': 'gp3-u04-c01' }, f: ['반환 시간 = 종료 − 도착', '대기 시간 = 반환 − 실행', 'HRN 우선순위 = (대기 + 서비스) ÷ 서비스'],
    make() {
      const al = pick(['FCFS', 'SJF', 'HRN', 'SRT', 'RR']); let ps, r, q;
      do { q = rng(2, 4); ps = [0, 1, 2, 3].map((a, i) => ({ n: `P${i + 1}`, a, b: rng(2, 9) })); r = SIM.schedule(ps, al, q); } while (r.segs.some((s) => s.note)); // 순서가 문제 조건에 따라 달라지는 경우는 내지 않는다
      return { q: `다음 프로세스를 ${al === 'RR' ? `RR(시간 할당량 ${q})` : al} 방식으로 실행할 때 평균 대기 시간과 평균 반환 시간을 구하시오.`, d: table(['프로세스', '도착 시각', '실행 시간'], ps.map((p) => [p.n, p.a, p.b])), l: ['평균 대기 시간', '평균 반환 시간'], a: [[num(r.avgW)], [num(r.avgT)]],
        s: ['실행 순서: ' + r.segs.map((s) => `${ps[s.p].n}(${s.s}~${s.e})`).join(' → '), '대기 시간: ' + r.res.map((x, i) => `${ps[i].n} ${x.end}−${ps[i].a}−${ps[i].b}=${x.wait}`).join(', '), `평균 대기 = ${r.res.reduce((n, x) => n + x.wait, 0)} ÷ 4 = ${num(r.avgW)}`, `평균 반환 = ${r.res.reduce((n, x) => n + x.tat, 0)} ÷ 4 = ${num(r.avgT)}`] };
    } },
  page: { t: '페이지 교체', cid: 'gw3-u03-c03', exams: ['gisa-w', 'gisa-p'], cids: { 'gisa-p': 'gp3-u04-c02' }, f: ['처음 빈 프레임에 넣는 것도 부재로 센다', 'FIFO = 먼저 들어온 것, LRU = 가장 오래 안 쓴 것, OPT = 가장 늦게 쓸 것'],
    make() {
      const al = pick(['FIFO', 'LRU', 'OPT']), ref = []; while (ref.length < 10) { const x = rng(1, 5); if (x !== ref[ref.length - 1]) ref.push(x); }
      const r = SIM.calc.page(ref, 3, al), n = r[9].faults;
      return { q: `페이지 프레임이 3개이고 처음에는 비어 있다. 페이지를 다음 순서로 참조할 때 ${al} 알고리즘의 페이지 부재 횟수를 구하시오.`, code: ref.join(' '), l: ['페이지 부재 횟수'], a: [[String(n), n + '회', n + '번']], s: r.map((x) => `${x.p} → {${x.frames.join(', ')}} ${x.hit ? '적중' : '부재'}${x.out ? ` (${x.out} 내보냄)` : ''}`).concat(`부재 ${n}회`) };
    } },
  base: { t: '진법 변환', cid: 'cw2-u01-c01', exams: ['comm-w', 'gisa-p'], cids: { 'gisa-p': 'gp1-u01-c07' }, f: ['2진수 3비트 = 8진수 한 자리', '2진수 4비트 = 16진수 한 자리'],
    make() {
      const n = rng(20, 250), B = [2, 8, 10, 16], x = pick(B), y = pick(B.filter((b) => b !== x)), s = (b) => n.toString(b).toUpperCase(), bits = s(2);
      const grp = (k) => bits.padStart(Math.ceil(bits.length / k) * k, '0').match(new RegExp(`.{${k}}`, 'g')).join(' ');
      const put = x === 10 ? null : [...s(x)].map((c, i, a) => `${parseInt(c, x)}×${x ** (a.length - 1 - i)}`).join(' + ') + ` = ${n}`;
      return { q: `${x}진수 ${s(x)}을(를) ${y}진수로 바꾸시오.`, l: [`${y}진수`], a: [[s(y), ...(y === 2 ? [grp(4), grp(3)] : [])]],
        s: [put && `10진수로: ${put}`, y !== 10 && `2진수로: ${bits}`, y === 8 && `오른쪽부터 3비트씩: ${grp(3)} → ${s(8)}`, y === 16 && `오른쪽부터 4비트씩: ${grp(4)} → ${s(16)}`].filter(Boolean) };
    } },
  comp: { t: '2의 보수', cid: 'cw2-u01-c02', exams: ['comm-w'], f: ['2의 보수 = 1의 보수 + 1', 'n비트 2의 보수 범위 = −2ⁿ⁻¹ ~ 2ⁿ⁻¹ − 1'],
    make() {
      const n = rng(1, 127), b = n.toString(2).padStart(8, '0'), one = (255 - n).toString(2).padStart(8, '0'), two = (256 - n).toString(2).padStart(8, '0');
      return Math.random() < 0.5 ? { q: `10진수 −${n}을(를) 8비트 2의 보수로 나타내시오.`, l: ['8비트'], a: [[two]], s: [`${n} = ${b}`, `1의 보수(뒤집기): ${one}`, `1을 더하면 ${two}`] }
        : { q: `8비트 2의 보수 ${two}이(가) 나타내는 10진수를 쓰시오.`, l: ['10진수'], a: [['-' + n, '−' + n]], s: ['맨 앞 비트가 1이므로 음수다.', `뒤집으면 ${(n - 1).toString(2).padStart(8, '0')}, 1을 더하면 ${b} = ${n}`, `따라서 −${n}`] };
    } },
  db: { t: '데시벨(dB)', cid: 'cw1-u01-c02', exams: ['comm-w'], f: ['전력 이득 = 10 log(P2/P1)', '전압 이득 = 20 log(V2/V1)', 'dBm = dBW + 30'],
    make() {
      const k = R(4), e = rng(1, 4), m = pick([1, 2, 5]);
      if (k === 0) return { q: `입력 전력이 ${m}mW, 출력 전력이 ${(m * 10 ** e).toLocaleString('en-US')}mW인 증폭기의 전력 이득(dB)을 구하시오.`, l: ['이득(dB)'], a: [[`${10 * e}`, `${10 * e}dB`]], s: [`비 = ${10 ** e}배`, `10 log ${10 ** e} = ${10 * e}dB`] };
      if (k === 1) return { q: `입력 전압이 ${m}mV, 출력 전압이 ${(m * 10 ** e).toLocaleString('en-US')}mV인 증폭기의 전압 이득(dB)을 구하시오.`, l: ['이득(dB)'], a: [[`${20 * e}`, `${20 * e}dB`]], s: [`비 = ${10 ** e}배`, `20 log ${10 ** e} = ${20 * e}dB`] };
      if (k === 2) { const g1 = rng(10, 30), l = rng(2, 9), g2 = rng(5, 20), i = -rng(5, 30), o = i + g1 - l + g2; return { q: `입력 레벨이 ${i}dBm이고 이득 ${g1}dB 증폭기, 손실 ${l}dB 케이블, 이득 ${g2}dB 증폭기를 차례로 지난다. 전체 이득(dB)과 출력 레벨(dBm)을 구하시오.`, l: ['전체 이득(dB)', '출력 레벨(dBm)'], a: [[String(g1 - l + g2), `${g1 - l + g2}dB`], [String(o), `${o}dBm`, '+' + o, `+${o}dBm`]], s: [`${g1} − ${l} + ${g2} = ${g1 - l + g2}dB`, `${i} + ${g1 - l + g2} = ${o}dBm`] }; }
      const w = rng(-2, 4) * 10; return { q: `${w}dBW는 몇 dBm인지 구하시오.`, l: ['dBm'], a: [[String(w + 30), `${w + 30}dBm`]], s: [`dBm = dBW + 30 = ${w} + 30 = ${w + 30}`] };
    } },
  pcm: { t: 'PCM 비트율', cid: 'cw1-u02-c05', exams: ['comm-w'], f: ['표본화 주파수 ≥ 2 × 최고 주파수', '비트율 = 표본화 주파수 × 표본당 비트 수', '양자화 레벨 수 = 2^비트 수'],
    make() { const f = pick([3, 4, 5, 8, 10, 15]), n = rng(6, 12); return { q: `최고 주파수가 ${f}kHz인 신호를 나이퀴스트 주파수로 표본화하고 ${(2 ** n).toLocaleString('en-US')}레벨로 양자화한다. 표본당 비트 수와 비트율(kbps)을 구하시오.`, l: ['표본당 비트 수', '비트율(kbps)'], a: [[String(n), n + '비트'], [String(2 * f * n), `${2 * f * n}kbps`]], s: [`2^${n} = ${2 ** n} → ${n}비트`, `표본화 주파수 = 2 × ${f} = ${2 * f}kHz`, `${2 * f} × ${n} = ${2 * f * n}kbps`] }; } },
  am: { t: 'AM 변조도·대역폭', cid: 'cw1-u02-c01', exams: ['comm-w'], f: ['m = (A − B) ÷ (A + B)', 'AM 대역폭 = 2fm', '전체 전력 = Pc(1 + m²/2)'],
    make() { const s = 10 * rng(1, 5), m10 = pick([2, 4, 5, 6, 8]), A = (s * (10 + m10)) / 10, B = (s * (10 - m10)) / 10, f = rng(2, 10); return { q: `AM 피변조파의 포락선 진폭 최댓값이 ${A}V, 최솟값이 ${B}V이다. 신호의 최고 주파수가 ${f}kHz일 때 변조율(%)과 점유 대역폭(kHz)을 구하시오.`, l: ['변조율(%)', '대역폭(kHz)'], a: [[String(m10 * 10), m10 * 10 + '%'], [String(2 * f), 2 * f + 'kHz']], s: [`m = (${A} − ${B}) ÷ (${A} + ${B}) = ${A - B} ÷ ${A + B} = ${m10 / 10} → ${m10 * 10}%`, `대역폭 = 2 × ${f} = ${2 * f}kHz`] }; } },
  loc: { t: 'LOC 비용 산정', cid: 'gw1-u05-c02', exams: ['gisa-w'], f: ['예측치 = (낙관치 + 4 × 중간치 + 비관치) ÷ 6', '노력(인월) = LOC ÷ 1인당 월평균 라인 수', '개발 기간 = 노력 ÷ 투입 인원'],
    make() {
      if (Math.random() < 0.35) { const m = 100 * rng(5, 20), d = 60 * rng(1, 4), o = m - d, p = m + d + 60 * rng(0, 3), e = (o + 4 * m + p) / 6; return { q: `한 기능의 원시 코드 라인 수를 낙관치 ${o}, 중간치 ${m}, 비관치 ${p}으로 추정했다. LOC 기법의 예측치를 구하시오.`, l: ['예측치'], a: [[num(e), num(e) + '라인']], s: [`(${o} + 4 × ${m} + ${p}) ÷ 6 = ${o + 4 * m + p} ÷ 6 = ${num(e)}`] }; }
      const w = pick([200, 250, 300, 400, 500]), n = rng(3, 10), t = rng(4, 20), L = w * n * t; return { q: `총 ${L.toLocaleString('en-US')}라인의 소프트웨어를 개발자 ${n}명이 개발한다. 1인당 월평균 ${w}라인을 작성할 때 노력(인월)과 개발 기간(개월)을 구하시오.`, l: ['노력(인월)', '개발 기간(개월)'], a: [[String(n * t), n * t + '인월', n * t + 'MM'], [String(t), t + '개월']], s: [`노력 = ${L} ÷ ${w} = ${n * t}인월`, `기간 = ${n * t} ÷ ${n} = ${t}개월`] };
    } },
  cyclo: { t: '순환 복잡도', cid: 'gw1-u08-c02', exams: ['gisa-w', 'gisa-p'], cids: { 'gisa-p': 'gp3-u02-c01' }, f: ['V(G) = E − N + 2', 'V(G) = 조건 노드 수 + 1'],
    make() { const n = rng(5, 12), v = rng(2, 6), e = n + v - 2; return Math.random() < 0.6 ? { q: `제어 흐름 그래프의 간선이 ${e}개, 노드가 ${n}개일 때 순환 복잡도를 구하시오.`, l: ['V(G)'], a: [[String(v)]], s: [`V(G) = E − N + 2 = ${e} − ${n} + 2 = ${v}`] } : { q: `입구와 출구가 하나인 프로그램에 조건(결정) 노드가 ${v - 1}개 있다. 순환 복잡도를 구하시오.`, l: ['V(G)'], a: [[String(v)]], s: [`V(G) = 조건 노드 수 + 1 = ${v - 1} + 1 = ${v}`] }; } },
  agg: { t: 'NULL과 집계 함수', cid: 'sq2-u01-c09', exams: ['sqld', 'gisa-w', 'gisa-p'], cids: { 'gisa-w': 'gw2-u01-c04', 'gisa-p': 'gp2-u01-c02' }, f: ['COUNT(*)만 NULL인 행도 센다', 'AVG = NULL이 아닌 값의 합 ÷ NULL이 아닌 건수'],
    make() { const k = pick([2, 4]), avg = 10 * rng(3, 20), d = 10 * rng(1, 2), v = k === 2 ? [avg - d, avg + d] : [avg - d, avg + d, avg, avg], n = rng(1, 3), all = [...v]; for (let i = 0; i < n; i++) all.splice(R(all.length + 1), 0, null); const sum = avg * k; return { q: '테이블 T의 SAL 칼럼 값이 다음과 같을 때 각 식의 결과를 구하시오.', d: table(['SAL'], all.map((x) => [x === null ? 'NULL' : x])), l: ['COUNT(*)', 'COUNT(SAL)', 'SUM(SAL)', 'AVG(SAL)'], a: [[String(all.length)], [String(k)], [String(sum)], [String(avg)]], s: [`COUNT(*)는 NULL인 행도 세므로 ${all.length}`, `COUNT(SAL)은 NULL을 빼고 ${k}`, `SUM(SAL) = ${v.join(' + ')} = ${sum}`, `AVG(SAL) = ${sum} ÷ ${k} = ${avg} (${all.length}로 나누지 않는다)`] }; } },
  join: { t: '조인 결과 행 수', cid: 'sq2-u01-c15', exams: ['sqld', 'gisa-p'], cids: { 'gisa-p': 'gp2-u01-c03' }, f: ['LEFT = INNER + 왼쪽에만 있는 행', 'FULL = INNER + 왼쪽에만 있는 행 + 오른쪽에만 있는 행', 'CROSS = 행 수의 곱'],
    make() { const g = () => Array.from({ length: rng(3, 5) }, () => rng(1, 5)).sort(); let a, b, inn; do { a = g(); b = g(); inn = a.reduce((n, x) => n + b.filter((y) => y === x).length, 0); } while (!inn); const lo = a.filter((x) => !b.includes(x)).length, ro = b.filter((x) => !a.includes(x)).length; return { q: 'A와 B를 A.ID = B.ID 조건으로 조인한다. 각 조인의 결과 행 수를 구하시오. (CROSS JOIN은 조건 없음)', d: table(['A.ID', 'B.ID'], Array.from({ length: Math.max(a.length, b.length) }, (_, i) => [a[i] ?? '', b[i] ?? ''])), l: ['INNER JOIN', 'LEFT OUTER JOIN', 'FULL OUTER JOIN', 'CROSS JOIN'], a: [inn, inn + lo, inn + lo + ro, a.length * b.length].map((x) => [String(x), x + '행']), s: [`INNER: ${[...new Set(a)].filter((x) => b.includes(x)).map((x) => `ID ${x}은(는) ${a.filter((y) => y === x).length}×${b.filter((y) => y === x).length}`).join(', ')} → ${inn}행`, `A에만 있는 행 ${lo}개를 더하면 LEFT ${inn + lo}행`, `B에만 있는 행 ${ro}개까지 더하면 FULL ${inn + lo + ro}행`, `CROSS: ${a.length} × ${b.length} = ${a.length * b.length}행`] }; } },
  rollup: { t: 'ROLLUP·CUBE 행 수', cid: 'sq2-u02-c06', exams: ['sqld'], f: ['ROLLUP(A, B) = (A, B) + (A) + 총계', 'CUBE(A, B) = (A, B) + (A) + (B) + 총계', 'GROUPING SETS(A, B) = (A) + (B)'],
    make() { const a = rng(2, 5), b = rng(2, 5); return { q: `지역은 ${a}종류, 상품은 ${b}종류이고 모든 (지역, 상품) 조합에 데이터가 있다. 칼럼에 NULL은 없다. 각 GROUP BY의 결과 행 수를 구하시오.`, l: ['ROLLUP(지역, 상품)', 'CUBE(지역, 상품)', 'GROUPING SETS(지역, 상품)'], a: [a * b + a + 1, a * b + a + b + 1, a + b].map((x) => [String(x), x + '행']), s: [`ROLLUP: ${a}×${b} + ${a} + 1 = ${a * b + a + 1}`, `CUBE: ${a}×${b} + ${a} + ${b} + 1 = ${a * b + a + b + 1}`, `GROUPING SETS: ${a} + ${b} = ${a + b}`] }; } },
  rank: { t: '순위 함수', cid: 'sq2-u02-c07', exams: ['sqld', 'gisa-p'], cids: { 'gisa-p': 'gp2-u01-c07' }, f: ['RANK = 동점 다음 순위를 건너뜀 (1, 2, 2, 4)', 'DENSE_RANK = 건너뛰지 않음 (1, 2, 2, 3)'],
    make() { let v; do v = Array.from({ length: 5 }, () => 100 * rng(3, 7)).sort((x, y) => y - x); while (new Set(v).size > 4 || new Set(v).size < 3 || v[4] === v[0] || !v.some((x, i) => i && x === v[i - 1] && x !== v[4])); const t = v[4], rk = v.filter((x) => x > t).length + 1, dr = new Set(v.filter((x) => x > t)).size + 1; return { q: `SAL 값이 다음과 같고 ORDER BY SAL DESC로 순위를 매긴다. SAL이 ${t}인 행의 RANK와 DENSE_RANK를 구하시오.`, d: table(['SAL'], v.map((x) => [x])), l: ['RANK', 'DENSE_RANK'], a: [[String(rk)], [String(dr)]], s: [`${t}보다 큰 행이 ${rk - 1}개이므로 RANK는 ${rk}`, `${t}보다 큰 서로 다른 값이 ${dr - 1}개이므로 DENSE_RANK는 ${dr}`] }; } },
};

/* ═════════ 비교 연습: 본문 비교표에서 이름과 설명을 읽어 온다. [개념, 표 머리글 첫 칸들, 이름 칸, 설명 칸들] ═════════ */
const MIX = [
  ['coup', '결합도와 응집도', [['gw1-u03-c03', '종류|정의', 0, [1]], ['gw1-u03-c04', '종류|정의', 0, [1]]]],
  ['pat1', '생성 패턴', [['gw1-u03-c06', '패턴|목적', 0, [1]]]], ['pat2', '구조 패턴', [['gw1-u03-c07', '패턴|목적', 0, [1]]]], ['pat3', '행위 패턴', [['gw1-u03-c08', '패턴|목적', 0, [1]]]],
  ['uml', 'UML 관계', [['gw1-u01-c02', '관계|의미', 0, [1, 2]]]], ['cover', '화이트박스 커버리지', [['gw1-u08-c02', '기준|만족 조건', 0, [1]]]], ['black', '블랙박스 기법', [['gw1-u08-c03', '기법|설명', 0, [1]]]],
  ['inte', '테스트 레벨과 통합 방식', [['gw1-u08-c04', '테스트 레벨|내용', 0, [1]], ['gw1-u08-c04', '방식|설명', 0, [1]]]],
  ['tx', '트랜잭션 특성과 상태', [['gw2-u02-c03', '특성|뜻', 0, [1]], ['gw2-u02-c03', '상태|뜻', 0, [1]]]], ['key', '키와 무결성', [['gw2-u04-c06', '키|정의', 0, [1]], ['gw2-u04-c06', '무결성|규칙', 0, [1]]]],
  ['repl', '페이지 교체 알고리즘', [['gw3-u03-c03', '알고리즘|교체 대상', 0, [1]]]], ['ipp', 'IP를 돕는 프로토콜', [['gw3-u03-c10', '프로토콜|기능', 0, [1]]]],
  ['dos', '서비스 거부 공격', [['gw4-u03-c01', '공격|원리', 0, [1]]]], ['atk', '침해 공격과 악성코드', [['gw4-u03-c02', '공격|설명', 0, [1]], ['gw4-u03-c02', '종류|설명', 0, [1]]]], ['acm', '접근통제 보안 모델', [['gw4-u03-c04', '모델|목적', 0, [1, 2]]]],
  ['dev', 'LAN 장비', [['cw3-u07-c02', '장비|동작 계층', 0, [2]]]], ['rout', '라우팅 프로토콜', [['cw3-u08-c04', '프로토콜|분류', 0, [2]]]], ['noise', '내부잡음', [['cw1-u01-c03', '종류|원인과 특징', 0, [1]]]], ['addr', '주소 지정과 입출력 방식', [['cw2-u02-c02', '주소 지정 방식|오퍼랜드의 의미', 0, [1]], ['cw2-u02-c02', '입출력 방식|특징', 0, [1]]]],
  ['ent', '엔터티 분류', [['sq1-u01-c03', '분류|설명', 0, [1]]]], ['attr', '속성 분류', [['sq1-u01-c04', '분류|설명', 0, [1]]]], ['iden', '식별자 분류', [['sq1-u01-c06', '분류 기준|종류', 1, [2]]]], ['ratio', '윈도우 비율 함수', [['sq2-u02-c10', '함수|계산', 0, [1, 2]]]], ['nullf', 'NULL 관련 함수', [['sq2-u01-c06', '함수|결과', 0, [1]]]],
];
const MIX_EX = { gw: ['gisa-w', 'gisa-p'], cw: ['comm-w'], sq: ['sqld'] };
const plain = (s) => s.replace(/\*\*([^*]+)\*\*/g, '$1').replace(/`([^`]+)`/g, '$1').replace(/\\\|/g, '|').trim();
const cells = (l) => l.trim().replace(/^\||\|$/g, '').split(/(?<!\\)\|/).map((x) => x.trim());
// 설명 속에 답 이름이 들어 있으면 가린다
function mask(desc, name) {
  const w = name.split(/[(),/·\s]+/).filter((x) => x.length > 1 && !/^(e\d|칼럼|패턴|관계|테스트|잡음|엔터티|속성|식별자|무결성|커버리지|결합도|방식|공격)$/.test(x)).sort((a, b) => b.length - a.length);
  return w.reduce((s, x) => s.replace(new RegExp(x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'), '○○'), desc);
}
function mixItems(src, body) {
  const out = [];
  for (const [cid, head, ni, di] of src) {
    const L = (body(cid) || '').split('\n'), want = head.split('|');
    L.forEach((l, i) => {
      if (!/^\|/.test(l) || !/^\|[\s:|-]+\|\s*$/.test(L[i + 1] || '')) return;
      const h = cells(l); if (!want.every((w, k) => h[k] === w)) return;
      for (let j = i + 2; /^\|/.test(L[j] || ''); j++) { const c = cells(L[j]).map(plain); if (c[ni]) out.push({ name: c[ni], desc: di.map((d) => c[d]).filter(Boolean).join(' / '), cid }); }
    });
  }
  return out;
}

/* ═════════ 5분 카드: 시험 포인트에서 용어 하나를 가린다 ═════════ */
function cards(c) {
  const terms = new Set(), add = (s) => plain(s).split(/[()/·,=]|\s-\s/).map((x) => x.replace(/^[→←\s]+|[→←\s]+$/g, '')).forEach((x) => { if (x.length > 1 && !/ 등$|→/.test(x) && x.length < 20 && /[가-힣A-Za-z]{2}/.test(x)) terms.add(x); });
  c.body.replace(/```[\s\S]*?```/g, '').split('\n').forEach((l, i, L) => { if (/^\|/.test(l) && !/^\|[\s:|-]+\|/.test(l) && !/^\|[\s:|-]+\|/.test(L[i + 1] || '')) add(cells(l)[0] || ''); for (const m of l.matchAll(/\*\*([^*]+)\*\*/g)) add(m[1]); });
  return (c.keyPoints || []).map((k, i) => {
    const s = plain(k), list = s.match(/^([^:]{2,30}): (.{4,})$/);
    if (list) return { i, front: list[1], ask: '무엇인가? 모두 떠올려 보세요.', back: s, hide: list[2] };
    const JO = /^(은|는|이|가|을|를|의|에|와|과|로|으로|도|만|에서|이며|이고|이다|란|이란|까지|부터|보다|마다|처럼)?([\s,.:;()·/→\]]|$)/; // 낱말 전체로 쓰인 곳만 가린다
    const hit = [...terms].filter((t) => { if (!s.includes(t)) return false; for (let p = s.indexOf(t); p >= 0; p = s.indexOf(t, p + t.length)) if (/[가-힣A-Za-z0-9_]/.test(s[p - 1] || ' ') || !JO.test(s.slice(p + t.length))) return false; return true; }).sort((a, b) => (s.indexOf(a) === 0 ? -1 : 0) - (s.indexOf(b) === 0 ? -1 : 0) || b.length - a.length)[0];
    if (!hit || s.length - hit.length < 12) return null;
    return { i, front: s.split(hit).join('[    ]'), ask: '빈칸에 들어갈 말은?', back: s, hide: hit };
  }).filter(Boolean);
}

/* ═════════ 합격 가능성: 지금 시험을 본다면 ═════════
   개념마다 최근에 푼 결과로 맞힐 확률을 어림한다. 안 푼 개념은 객관식 찍기(25%), 주관식 0으로 본다. */
function forecast(ex, CON, stat, mocks) {
  const written = !ex.id.endsWith('-p'), m = ex.mock, base = written ? 0.25 : 0;
  const rows = ex.subjects.map((s) => {
    const cs = s.units.flatMap((u) => u.concepts).filter((c) => CON[c.id].ready); let W = 0, P = 0, V = 0, seen = 0;
    const list = cs.map((c) => { const { n, ok } = stat(c.id), p = n ? (ok + 2 * Math.max(base, 0.3)) / (n + 2) : base; W += c.weight; P += c.weight * p; V += c.weight ** 2 * p * (1 - p) / (n + 3); if (n >= 3) seen++; return { id: c.id, n, p, gain: c.weight * Math.max(0, 0.85 - p) }; });
    let score = W ? (100 * P) / W : 0; const mk = mocks.map((x) => x.bySubject?.[s.id]).filter((o) => o && o.n); if (mk.length) score = (score + (100 * mk.reduce((n, o) => n + o.ok, 0)) / mk.reduce((n, o) => n + o.n, 0)) / 2;
    const q = m.counts ? m.counts[s.id] || 0 : m.perSubject || cs.reduce((n, c) => n + CON[c.id].qids.length, 0);
    return { id: s.id, t: s.title, score, sd: W ? (100 * Math.sqrt(V)) / W : 0, seen, total: cs.length, q, list };
  });
  const Q = rows.reduce((n, r) => n + r.q, 0) || 1, total = rows.reduce((n, r) => n + r.score * r.q, 0) / Q, sd = Math.sqrt(rows.reduce((n, r) => n + (r.sd * r.q) ** 2, 0)) / Q + 4;
  const seen = rows.reduce((n, r) => n + r.seen, 0), all = rows.reduce((n, r) => n + r.total, 0), risk = rows.filter((r) => m.passSubject && r.score < m.passSubject);
  const lo = Math.max(0, Math.round(total - sd)), hi = Math.min(100, Math.round(total + sd)), early = seen < all * 0.3;
  const next = rows.flatMap((r) => r.list.map((x) => ({ ...x, gain: (x.gain * r.q) / Math.max(1, r.total) * (risk.includes(r) ? 1.5 : 1) }))).sort((a, b) => b.gain - a.gain).slice(0, 5);
  return { rows, lo, hi, total, seen, all, risk, early, next, mocks: mocks.length, level: early ? 'early' : risk.length ? 'risk' : lo >= m.passTotal ? 'pass' : hi >= m.passTotal ? 'near' : 'low' };
}

/* ═════════ 검색 ═════════ */
const flat = (s) => s.toLowerCase().replace(/\s+/g, '');
function makeIndex(list) {
  return list.map((c) => { const lines = c.body.replace(/```(fig|sim)[\s\S]*?\n```/g, '').split('\n').filter((l) => l.trim() && !/^\|[\s:|-]+\|/.test(l) && !/^```/.test(l)); return { id: c.id, title: flat(c.title), sum: flat(c.summary || ''), key: (c.keyPoints || []).map(flat), head: flat(lines.filter((l) => /^#/.test(l)).join('|')), body: flat(plain(lines.join('|'))), lines: [...(c.keyPoints || []), ...lines.filter((l) => !/^#/.test(l)), c.summary || ''] }; });
}
function find(index, q) {
  const tk = q.trim().toLowerCase().split(/\s+/).filter(Boolean); if (!tk.length) return [];
  return index.map((d) => {
    let s = 0;
    for (const t of tk) { let k = 0; if (d.title.includes(t)) k += 20; if (d.key.some((x) => x.includes(t))) k += 6; if (d.head.includes(t)) k += 6; if (d.sum.includes(t)) k += 4; const n = d.body.split(t).length - 1; k += Math.min(n, 5); if (!k) return null; s += k; }
    const line = d.lines.find((l) => tk.every((t) => flat(plain(l)).includes(t))) || d.lines.find((l) => flat(plain(l)).includes(tk[0])) || '';
    return { id: d.id, s, line: plain(line.replace(/^\s*[|>-]\s*|\|\s*$/g, '')).replace(/\s*\|\s*/g, ' · ') };
  }).filter(Boolean).sort((a, b) => b.s - a.s);
}

/* ═════════ 요약집: 암기 문장을 '용어 | 핵심' 줄과 순서 그림으로 나눈다 ═════════ */
const splitOut = (s, re) => { const out = []; let d = 0, q = 0, cur = ''; for (let i = 0; i < s.length; i++) { const ch = s[i]; if (/[(\[{]/.test(ch)) d++; else if (/[)\]}]/.test(ch)) d = Math.max(0, d - 1); else if (ch === '"' || (ch === "'" && (q || /(^|[\s(,:=])$/.test(s.slice(0, i))))) q ^= 1; const m = !d && !q && s.slice(i).match(re); if (m) { out.push(cur); cur = ''; i += m[0].length - 1; } else cur += ch; } out.push(cur); return out.map((x) => x.trim()).filter(Boolean); };
// '용어 = 뜻', '용어: 뜻', '용어는 뜻'을 나눈다. '같은', '쓰는'처럼 꾸미는 말에서는 자르지 않고 다음 자리를 본다
const STEM = /(^|\s)(같|맞|좋|작|많|높|낮|쓰|주|받|보|오|가)$|(주고받|모르|당기|번지|하|되|있|없|않|이루|나오|만드|들어가|나가|흘러가)$/;
function clause(s) {
  let d = 0, q = 0;
  for (let i = 1; i < Math.min(s.length - 1, 32); i++) {
    const ch = s[i - 1]; if (/[(\[]/.test(ch)) d++; else if (/[)\]]/.test(ch)) d--; else if (ch === '"') q ^= 1; if (d || q) continue;
    const m = s.slice(i).match(/^(\s*=\s+|\s*:\s+|(?:이란|란|은|는)\s+)(.+)$/); if (!m) continue;
    const k = s.slice(0, i).trim(); if (!k || /,\s|^그래서/.test(k) || /(에|에서|면)$/.test(k) || ((k.match(/'/g) || []).length % 2) || (/은|는/.test(m[1]) && STEM.test(k)) || /[a-z] & \w$/.test(k)) { if (/=|:/.test(m[1])) return null; continue; }
    return { k, v: m[2].trim() };
  }
  return null;
}
function digest(text) {
  return splitOut(plain(text), /^\.\s+/).flatMap((s0) => {
    const s = s0.replace(/\.$/, ''), bits = splitOut(s, /^\s*→\s*/);
    if (bits.length >= 3 && !splitOut(s, /^,\s+/).slice(1).some((x) => /→/.test(x))) { const hk = clause(bits[0]), h = hk && [0, hk.k, hk.v], cs = splitOut(bits[bits.length - 1], /^,\s+/); return [{ k: h ? h[1] : '', flow: [h ? h[2] : bits[0], ...bits.slice(1, -1), cs[0]] }, ...(cs.length > 1 ? [{ t: cs.slice(1).join(', ') }] : [])]; }
    const cs = splitOut(s, /^,\s+/), kv = cs.map(clause);
    if (kv.length > 1 && kv.every(Boolean)) return kv;
    // 뒤에도 '용어 = 뜻'이 이어지면 한 줄씩 나누고, 사이에 낀 조각은 앞 용어의 뜻에 붙인다
    if (kv.slice(1).some(Boolean)) return cs.reduce((o, c, n) => { const l = o[o.length - 1]; if (kv[n]) o.push(kv[n]); else if (l) { if (l.k) l.v += ', ' + c; else l.t += ', ' + c; } else o.push({ t: c }); return o; }, []);
    const one = clause(s); return [one || { t: s }];
  });
}
// 개념 하나의 요약 재료: 암기 문장 → 다른 강조 문장 → 시험 포인트 순으로 고른다
function gist(c) {
  const notes = c.body.replace(/```[\s\S]*?```/g, '').split('\n').filter((l) => /^> /.test(l)).map((l) => l.slice(2)), memo = notes.filter((l) => /^[^:]{0,14}암기[^:]{0,8}:/.test(l)).map((l) => l.replace(/^[^:]*:\s*/, ''));
  const pickd = (memo.length ? memo : notes.filter((l) => l.length < 200)).map((l) => l.replace(/^\[?(구분|구별|헷갈림|정리|판별|계산|행 수|핵심|함정|추적 요령|키워드|흐름 암기)[^:=→]{0,12}:\s*/, ''));
  return pickd.length ? pickd : (c.keyPoints || []).slice(0, 3);
}

const core = { digest, gist, plain, DRILL, MIX, MIX_EX, mixItems, mask, cards, forecast, makeIndex, find };

/* ═══════════════════════ 화면 ═══════════════════════ */
const WHY = [['none', '몰랐음'], ['mix', '헷갈림'], ['slip', '실수'], ['calc', '계산']];
function plus(x) {
  const { $, view, esc, inl, stemHtml, md, EX, CON, QS, ST, ss, save, render, toast, today, addDays, diff, kdate, pct, shuffle, plan, examDate, examChip, examTabs, conceptStat, defaultExam, matchBlank, startQuiz, empty, LIVE } = x;
  const head = (t, d) => `<header class="top"><div><h1>${t}</h1><div class="dim">${d}</div></div></header>`;
  const exOf = () => LIVE().find((e) => e.id === ss.get('train-ex')) || EX[defaultExam()];
  const live = (t) => { const el = document.createElement('div'); el.innerHTML = t; return el; };
  const log = (key, ok) => { const d = x.state.drill[key] || { n: 0, ok: 0, h: [] }; x.state.drill[key] = { n: d.n + 1, ok: d.ok + (ok ? 1 : 0), h: [...d.h, ok ? 1 : 0].slice(-20), ts: Date.now() }; save(); };
  const acc = (key) => { const d = x.state.drill[key]; return d ? `<span class="dim">최근 ${d.h.length}번 중 ${d.h.reduce((a, b) => a + b, 0)}번 정답</span>` : '<span class="dim">아직 안 풂</span>'; };
  const tabs = (cur, ex) => `<div class="tabs">${[['drill', '계산 연습'], ['mix', '비교 연습'], ['flash', '5분 카드'], ['sheet', '요약집']].map(([r, t]) => `<a class="tab ${r === cur ? 'on' : ''}" href="#${r}">${t}</a>`).join('')}</div><div class="exsel">${LIVE().filter((e) => e.readyIds.length).map((e) => `<button type="button" class="${e.id === ex.id ? 'on' : ''}" data-act="train-ex" data-ex="${e.id}">${esc(e.short)}</button>`).join('')}</div>`;

  /* ── 틀린 이유 ── */
  const whyRow = (qid, it) => { const r = x.state.q[qid]; if (!r || (it.ok && !it.guess)) return ''; const w = r.last?.why; return `<div class="why" role="group" aria-label="틀린 이유"><span>${it.ok ? '찍은' : '틀린'} 이유</span>${WHY.map(([k, t]) => `<button type="button" class="${k === w ? 'on' : ''}" aria-pressed="${k === w}" data-act="why" data-q="${esc(qid)}" data-w="${k}">${t}</button>`).join('')}</div>`; };
  function whyPanel(ex) {
    const all = Object.keys(x.state.q).filter((id) => QS[id] && x.state.q[id].last?.why && CON[QS[id].conceptId].examId === ex.id), by = (w) => all.filter((id) => x.state.q[id].last.why === w), cur = ss.get('wrong-why') || '';
    if (!all.length) return '<p class="dim">채점 결과나 아래 문제에서 틀린 이유를 누르면, 이유별로 모아서 무엇을 하면 좋을지 알려 줍니다.</p>';
    const top = WHY.map(([k, t]) => ({ k, t, n: by(k).length })).sort((a, b) => b.n - a.n)[0];
    const weak = (w) => { const m = {}; by(w).forEach((id) => { m[QS[id].conceptId] = (m[QS[id].conceptId] || 0) + 1; }); return Object.keys(m).sort((a, b) => m[b] - m[a]).slice(0, 3).map((c) => `<a href="#concept-${c}">${esc(CON[c].title)}</a>`).join(', '); };
    const tip = { none: () => `개념부터 다시 읽는 게 빠릅니다: ${weak('none')}`, mix: () => `비슷한 것끼리 맞대어 풀어 보세요. <a href="#mix">비교 연습 하기</a><br>헷갈린 개념: ${weak('mix')}`, slip: () => "문제를 끝까지 읽고 '옳지 않은 것'에 표시하는 습관이 도움이 됩니다. 아래에서 실수한 문제만 골라 다시 풀어 보세요.", calc: () => '숫자를 바꿔 가며 반복하는 게 가장 빠릅니다. <a href="#drill">계산 연습 하기</a>' }[top.k]();
    return `<section class="card whyp"><h2>왜 틀렸나</h2><div class="whyf"><button type="button" class="${cur ? '' : 'on'}" data-act="why-f" data-w="">전체</button>${WHY.map(([k, t]) => `<button type="button" class="${cur === k ? 'on' : ''}" data-act="why-f" data-w="${k}">${t} <b>${by(k).length}</b></button>`).join('')}</div><p><b>${top.t}</b>이(가) 가장 많습니다. ${tip}</p></section>`.replace(/(<b>[^<]+<\/b>)이\(가\)/, (_, b) => b + (/음|림/.test(b) ? '이' : '가'));
  }
  const whyFilter = (ids) => { const w = ss.get('wrong-why'); return w ? ids.filter((id) => x.state.q[id].last?.why === w) : ids; };

  /* ── 계산 연습 ── */
  let D = null;
  const newDrill = (k) => { D = { k, q: DRILL[k].make(), mine: [], done: false }; };
  function vDrill(arg) {
    const ex = exOf();
    if (!DRILL[arg]) {
      const ks = Object.keys(DRILL).filter((k) => DRILL[k].exams.includes(ex.id));
      view.innerHTML = head('연습', '숫자가 매번 바뀌는 계산 문제입니다. 틀리면 풀이를 보고 바로 다음 문제를 풀어 보세요.') + tabs('drill', ex) + (ks.length ? ks.map((k) => `<a class="trow" href="#drill-${k}"><span class="tt">${DRILL[k].t}</span>${acc(k)}</a>`).join('') : empty('이 시험에는 계산 연습이 없습니다.')); return;
    }
    if (!D || D.k !== arg) newDrill(arg);
    const g = DRILL[arg], q = D.q, cid = g.cids?.[ex.id] || g.cid;
    const good = q.a.map((a, i) => matchBlank(a, D.mine[i] || '', false));
    view.innerHTML = `<div class="crumb"><a href="#drill">계산 연습</a></div><h1 class="h1s">${g.t}</h1><p class="dim">${acc(arg)}</p>
      <form class="qcard drill" id="drill-f"><div class="stem">${stemHtml(josa(q.q))}</div>${q.code ? `<pre><code>${esc(q.code)}</code></pre>` : ''}${q.d ? `<div class="tw"><table class="dt"><thead><tr>${q.d.head.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${q.d.rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : ''}
      <div class="blanks">${q.l.map((l, i) => D.done ? `<div class="blank ${good[i] ? 'right' : 'wrong'}"><span class="lb">${esc(l)}</span><span>내 답: <b>${esc(D.mine[i] || '(미입력)')}</b></span>${good[i] ? '' : `<span>정답: <b>${esc(q.a[i][0])}</b></span>`}</div>` : `<label class="blank"><span class="lb">${esc(l)}</span><input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" data-n="${i}"></label>`).join('')}</div>
      ${D.done ? `<div class="expl"><b>풀이</b><ol>${q.s.map((s) => `<li>${esc(josa(s))}</li>`).join('')}</ol></div>` : ''}
      <div class="actions"><button class="btn primary" type="submit">${D.done ? '다음 문제' : '채점'}</button><a class="btn" href="#concept-${cid}">개념 보기</a></div></form>
      <details class="fold"><summary>공식 보기</summary><ul>${g.f.map((f) => `<li>${esc(f)}</li>`).join('')}</ul></details>`;
    const f = $('#drill-f');
    f.onsubmit = (e) => { e.preventDefault(); if (D.done) { newDrill(arg); vDrill(arg); const n = $('#drill-f input'); if (n) n.focus({ preventScroll: true }); return; } D.mine = [...f.querySelectorAll('input')].map((n) => n.value); if (!D.mine.some((v) => v.trim())) { toast('답을 입력해 주세요.'); return; } D.done = true; log(arg, q.a.every((a, i) => matchBlank(a, D.mine[i], false))); vDrill(arg); $('#drill-f button').focus({ preventScroll: true }); };
  }

  /* ── 비교 연습 ── */
  let M = null;
  const groups = (ex) => MIX.filter(([, , src]) => MIX_EX[src[0][0].slice(0, 2)].includes(ex.id));
  const itemsOf = (id) => { const g = MIX.find((m) => m[0] === id); return g ? mixItems(g[2], (c) => CON[c]?.body) : []; };
  const nextMix = () => { const it = M.queue[M.i], others = shuffle(M.items.filter((o) => o.name !== it.name)).slice(0, 3); M.opts = shuffle([it, ...others]); M.sel = null; };
  function vMix(arg) {
    const ex = exOf(), g = MIX.find((m) => m[0] === arg);
    if (!g) { M = null; const gs = groups(ex); view.innerHTML = head('연습', '시험에서 섞어 내는 비슷한 개념끼리 맞대어 구분합니다. 설명을 보고 이름을 고르세요.') + tabs('mix', ex) + (gs.length ? gs.map(([id, t]) => `<a class="trow" href="#mix-${id}"><span class="tt">${t}</span>${acc('mix-' + id)}</a>`).join('') : empty('이 시험의 비교 연습은 아직 없습니다.')); return; }
    if (!M || M.id !== arg) { const items = itemsOf(arg); M = { id: arg, items, queue: shuffle(items).slice(0, 10), i: 0, ok: 0, miss: [] }; nextMix(); }
    if (M.i >= M.queue.length) {
      view.innerHTML = `<div class="crumb"><a href="#mix">비교 연습</a></div><h1 class="h1s">${g[1]}</h1><p class="fc-n">${M.ok} / ${M.queue.length}</p>${M.miss.length ? `<h3>헷갈린 짝</h3>${M.miss.map(([a, b]) => `<div class="vs"><div><b>${esc(a.name)}</b><p>${esc(a.desc)}</p></div><div><b>${esc(b.name)}</b><p>${esc(b.desc)}</p></div></div>`).join('')}` : '<p>모두 구분했습니다.</p>'}<div class="actions"><button class="btn primary" data-act="mix-again">한 번 더</button><a class="btn" href="#mix">목록으로</a></div>`; return;
    }
    const it = M.queue[M.i], done = M.sel !== null;
    view.innerHTML = `<div class="crumb"><a href="#mix">비교 연습</a></div><h1 class="h1s">${g[1]}</h1><p class="dim">${M.i + 1} / ${M.queue.length}</p>
      <section class="qcard"><div class="stem">${esc(mask(it.desc, it.name))}</div><div class="choices">${M.opts.map((o, i) => `<button type="button" class="choice mixb ${done ? (o === it ? 'right' : i === M.sel ? 'wrong' : '') : ''}" data-act="mix-pick" data-i="${i}" ${done ? 'disabled' : ''}><span class="no">${i + 1}</span><span class="tx">${esc(o.name)}</span>${done && o === it ? '<span class="mk">정답</span>' : done && i === M.sel ? '<span class="mk">내 답</span>' : ''}</button>`).join('')}</div>
      ${done ? `<div class="expl" aria-live="polite">${M.opts[M.sel] === it ? '<b class="good">맞았습니다.</b>' : `<b class="bad">아닙니다.</b> 고른 <b>${esc(M.opts[M.sel].name)}</b>의 설명은 이렇습니다.<br>${esc(M.opts[M.sel].desc)}`}</div><div class="actions"><button class="btn primary" data-act="mix-next">다음</button><a class="btn" href="#concept-${it.cid}">개념 보기</a></div>` : ''}</section>`;
  }

  /* ── 5분 카드 ── */
  let F = null; const GAP = [0, 1, 3, 7, 14, 30], CC = {};
  const cardsOf = (id) => CC[id] || (CC[id] = cards(CON[id]).map((c) => ({ ...c, id, key: `${id}#${c.i}` })));
  function flashSet(ex) {
    const t = today(), fl = x.state.flash, done = ex.readyIds.filter((id) => x.state.concepts[id]?.done), src = done.length ? done : ex.readyIds.filter((id) => CON[id].weight === 3).slice(0, 12), all = src.flatMap(cardsOf);
    const due = all.filter((c) => fl[c.key] && fl[c.key][1] <= t).sort((a, b) => fl[a.key][0] - fl[b.key][0]), fresh = shuffle(all.filter((c) => !fl[c.key]));
    return { list: shuffle([...due.slice(0, 8), ...fresh].slice(0, 10)), due: due.length, left: fresh.length, early: !done.length };
  }
  function vFlash() {
    const ex = exOf(); if (!F || F.ex !== ex.id) F = { ex: ex.id, ...flashSet(ex), i: 0, ok: 0, open: false };
    const top = head('연습', '시험 포인트에서 핵심 용어를 가린 카드 10장입니다. 떠올려 본 뒤 뒤집으세요.') + tabs('flash', ex);
    if (!F.list.length) { view.innerHTML = top + empty('오늘 볼 카드가 없습니다. 새 개념을 공부하면 카드가 늘어납니다.'); return; }
    if (F.i >= F.list.length) { view.innerHTML = top + `<section class="fc"><p class="fc-n">${F.ok} / ${F.list.length}</p><p>떠올린 카드는 며칠 뒤에, 못 떠올린 카드는 내일 다시 나옵니다.</p><div class="actions"><button class="btn primary" data-act="flash-again">10장 더</button><a class="btn" href="#today">오늘 화면으로</a></div></section>`; return; }
    const c = F.list[F.i], back = esc(c.back).split(esc(c.hide)).join(`<mark>${esc(c.hide)}</mark>`);
    view.innerHTML = top + `${F.early ? '<p class="dim">아직 끝낸 개념이 없어 자주 출제되는 개념에서 골랐습니다.</p>' : ''}<section class="fc"><div class="dim">${F.i + 1} / ${F.list.length} · ${esc(CON[c.id].title)}</div><div class="fc-t">${F.open ? back : esc(c.front).replace(/\[ {4}\]/g, '<span class="hole" aria-label="빈칸"></span>')}</div>${F.open ? `<div class="fc-b"><button class="btn" data-act="flash-r" data-ok="0">못 떠올림</button><button class="btn primary" data-act="flash-r" data-ok="1">떠올림</button></div><a class="link" href="#concept-${c.id}">개념 보기</a>` : `<p class="dim">${c.ask}</p><div class="fc-b one"><button class="btn primary" data-act="flash-open">뒤집기</button></div>`}</section>`;
  }

  /* ── 요약집 ── */
  function vSheet() {
    const ex = exOf(), sub = ex.subjects.find((s) => s.id === ss.get('sh-sub')) || (ss.get('sh-sub') === 'all' ? null : ex.subjects[0]), f = ss.get('sh-f') || 'all', hid = ss.get('sh-hid') === '1';
    const bad = (id) => { const s = conceptStat(id); return s.n >= 2 && s.ok / s.n < 0.7 ? pct(s.ok, s.n) : null; };
    const val = (v) => (hid ? `<button type="button" class="pk" data-act="peek" aria-label="가린 내용 보기">${esc(v)}</button>` : esc(v));
    const line = (d) => d.flow ? `<div class="kv fl">${d.k ? `<b>${esc(d.k)}</b>` : ''}<ol>${d.flow.map((w) => `<li>${val(w)}</li>`).join('')}</ol></div>` : d.k ? `<div class="kv"><b>${esc(d.k)}</b><span>${val(d.v)}</span></div>` : `<div class="kv t"><span>${esc(d.t)}</span></div>`;
    const forms = {}; Object.values(DRILL).filter((d) => d.exams.includes(ex.id)).forEach((d) => { forms[d.cids?.[ex.id] || d.cid] = d.f; });
    const card = (c) => { const C = CON[c.id], w = bad(c.id); return `<article class="sc ${w !== null ? 'weak' : ''}"><h4><a href="#concept-${c.id}">${esc(c.title)}</a>${c.weight === 3 ? '<span class="star">자주 출제</span>' : ''}${w !== null ? `<span class="wk">정답률 ${w}%</span>` : ''}</h4>${gist(C).flatMap(digest).map(line).join('')}${forms[c.id] ? `<div class="fm">${forms[c.id].map((x2) => `<code>${esc(x2)}</code>`).join('')}</div>` : ''}</article>`; };
    const pass = (c) => CON[c.id].ready && (f === 'all' || (f === 'hot' ? c.weight === 3 : bad(c.id) !== null));
    const parts = (sub ? [sub] : ex.subjects).map((s) => ({ s, us: s.units.map((u, i) => ({ u, i, cs: u.concepts.filter(pass) })).filter((k) => k.cs.length) })).filter((k) => k.us.length), n = parts.reduce((a2, k) => a2 + k.us.reduce((b2, u) => b2 + u.cs.length, 0), 0);
    view.innerHTML = head('요약집', '왼쪽이 용어, 오른쪽이 외울 내용입니다.').replace('class="top"', 'class="top noprint"') + `<div class="noprint">${tabs('sheet', ex)}
      <div class="sh-s">${[...ex.subjects.map((s) => [s.id, s.title]), ...(ex.subjects.length > 1 ? [['all', '전체 과목']] : [])].map(([id, t]) => `<button type="button" class="${(sub ? sub.id : 'all') === id ? 'on' : ''}" data-act="sh" data-k="sub" data-v="${id}">${esc(t)}</button>`).join('')}</div>
      <div class="sh-t"><div class="exsel">${[['all', '전체'], ['hot', '자주 출제'], ['weak', '내가 틀린 것']].map(([k, t]) => `<button type="button" class="${f === k ? 'on' : ''}" data-act="sh" data-k="f" data-v="${k}">${t}</button>`).join('')}</div><label class="sim-chk"><input type="checkbox" id="sh-hid" ${hid ? 'checked' : ''}> 가리고 외우기</label><button class="link" data-act="print">인쇄·PDF</button></div>
      ${n && parts[0].us.length > 1 && sub ? `<nav class="sh-n" aria-label="단원 바로 가기">${parts[0].us.map((k) => `<button type="button" data-act="sh-go" data-u="${k.u.id}">${k.i + 1}. ${esc(k.u.title)}</button>`).join('')}</nav>` : ''}</div>
      <div class="sheet ${hid ? 'hid' : ''}"><p class="pr">${esc(ex.short)} 요약집 · 시험 ${kdate(examDate(ex))}</p>${n ? parts.map((k) => `<h2 class="sh-h">${esc(k.s.title)} <span class="dim">${k.us.reduce((a2, u) => a2 + u.cs.length, 0)}개</span></h2>${k.us.map((u) => `<section id="su-${u.u.id}"><h3><i>${u.i + 1}</i>${esc(u.u.title)}</h3><div class="sg">${u.cs.map(card).join('')}</div></section>`).join('')}`).join('') : empty(f === 'weak' ? '이 과목에서 정답률 70% 아래인 개념이 없습니다.' : '보여 줄 내용이 없습니다.')}</div>`;
    const h = $('#sh-hid'); h.onchange = () => { ss.set('sh-hid', h.checked ? '1' : '0'); render(); };
  }

  /* ── 검색 ── */
  let IX = null; const HOT = (s, tk) => { let h = esc(s); tk.filter((t) => t.length > 0).forEach((t) => { h = h.replace(new RegExp(`(?![^<]*>)(${esc(t).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi'), '<mark>$1</mark>'); }); return h; };
  function vSearch() {
    if (!IX || IX.n !== x.loadedN()) { IX = makeIndex(Object.values(CON).filter((c) => c.ready && c.body)); IX.n = x.loadedN(); }
    const list = () => {
      const q = ss.get('find') || '', tk = q.trim().split(/\s+/), r = find(IX, q).filter((h) => !x.isOff(CON[h.id].examId));
      $('#s-res').innerHTML = !q.trim() ? '<p class="dim">용어, 약어, 영문 모두 찾을 수 있습니다. 예: LRU, 정규화, 3-way</p>' : !r.length ? empty('찾는 내용이 없습니다. 다른 말이나 더 짧은 말로 찾아보세요.') : `<p class="dim">${r.length}개 개념</p>` + r.slice(0, 40).map((h) => { const c = CON[h.id], p = h.line.toLowerCase().indexOf(tk[0].toLowerCase()), i = p > 30 ? Math.min(p, h.line.indexOf(' ', p - 30) + 1 || p) : 0; return `<a class="srow" href="#concept-${h.id}"><span class="srow-t">${HOT(c.title, tk)}</span><span class="dim">${esc(EX[c.examId].short)} · ${esc(c.subjectTitle)}</span><span class="srow-l">${i ? '… ' : ''}${HOT(h.line.slice(i, i + 110), tk)}${h.line.length > i + 110 ? ' …' : ''}</span></a>`; }).join('');
    };
    view.innerHTML = `<header class="top"><h1>찾기</h1></header><input type="search" id="s-q" class="sbox" placeholder="개념에서 찾기" aria-label="검색어" autocomplete="off" value="${esc(ss.get('find') || '')}"><div id="s-res"></div>`;
    const inp = $('#s-q'); inp.oninput = () => { ss.set('find', inp.value); list(); }; list(); if (!inp.value) inp.focus({ preventScroll: true });
    view.querySelector('#s-res').onclick = (e) => { if (e.target.closest('.srow')) ss.set('jump', ss.get('find')); };
  }
  function jump() {
    const q = ss.get('jump'); if (!q) return; ss.del('jump'); const tk = q.trim().toLowerCase().split(/\s+/).filter(Boolean); if (!tk.length) return;
    setTimeout(() => { const els = [...view.querySelectorAll('.prose > p, .prose > h3, .prose > h4, .prose li, .prose tr, .prose .note, .keys li')], hit = els.find((e) => tk.every((t) => flat(e.textContent).includes(t))) || els.find((e) => flat(e.textContent).includes(tk[0])); if (hit) { hit.scrollIntoView({ block: 'center' }); hit.classList.add('found'); } }, 60);
  }

  /* ── 합격 가능성 ── */
  function qStat(cid) { let n = 0, ok = 0; for (const q of CON[cid].qids) { const l = x.state.q[q]?.last; if (l) { n++; ok += l.ok ? (l.guess ? 0.25 : 1) : 0; } } return { n, ok }; }
  function passPanel() {
    const t = today(), list = LIVE().filter((ex) => ex.readyIds.length && plan(ex).status === 'active'); if (!list.length) return '';
    return list.map((ex) => {
      const mocks = x.state.sessions.filter((s) => s.kind === 'mock' && s.examId === ex.id && diff(t, s.d) <= 30).slice(-3), f = forecast(ex, CON, qStat, mocks), m = ex.mock;
      const msg = { early: '아직 판단하기 이릅니다', risk: `과락 위험: ${f.risk.map((r) => esc(r.t)).join(', ')}`, pass: '합격권입니다', near: '합격선 근처입니다', low: '아직 합격선에 못 미칩니다' }[f.level];
      return `<section class="card fcst"><h2>${examChip(ex)} 지금 시험을 본다면</h2><p class="fcst-m ${f.level}">${msg}</p>${f.early ? `<p class="dim">3문제 이상 푼 개념이 ${f.seen}/${f.all}개입니다. ${Math.ceil(f.all * 0.3)}개를 넘으면 예상 점수를 보여 줍니다.</p>` : `<p>예상 <b>${f.lo}~${f.hi}점</b> <span class="dim">(합격 기준 평균 ${m.passTotal}점${m.passSubject ? `, 과목별 ${m.passSubject}점` : ''})</span></p>${f.rows.map((r) => `<div class="fr"><span>${esc(r.t)}</span><span class="fbar" style="--p:${m.passSubject || m.passTotal}%"><i class="${m.passSubject && r.score < m.passSubject ? 'no' : ''}" style="width:${Math.round(r.score)}%"></i></span><b>${Math.round(r.score)}</b></div>`).join('')}`}
      <h3>먼저 하면 점수가 가장 많이 오를 개념</h3>${f.next.map((c) => `<a class="trow" href="#concept-${c.id}"><span class="tt">${esc(CON[c.id].title)}<span class="dim"> · ${esc(CON[c.id].subjectTitle)}</span></span><span class="dim">${c.n ? `맞힐 확률 약 ${Math.round(c.p * 100)}%` : '아직 안 풂'}</span></a>`).join('')}
      <p class="dim">앱에서 가장 최근에 푼 결과${f.mocks ? '와 최근 모의고사' : ''}로 어림한 값입니다. 안 푼 개념은 ${ex.id.endsWith('-p') ? '못 맞히는' : '찍는'} 것으로 셉니다. 실제 시험 점수와 다를 수 있습니다.</p></section>`;
    }).join('');
  }

  /* ── 접수 알림 ── */
  // 넓은 화면은 펼친 카드, 폰은 제목 한 줄만 보이고 누르면 펼쳐진다
  const applyBox = (cls, head, body, actions) => window.matchMedia && matchMedia('(max-width: 820px)').matches
    ? `<details class="apply ${cls}"><summary>${head}</summary><p>${body}</p><div class="actions">${actions}</div></details>`
    : `<section class="apply ${cls}"><div>${head}<p>${body}</p></div><div class="actions">${actions}</div></section>`;
  function applyPanel() {
    const t = today();
    return LIVE().map((ex) => {
      if (x.state.settings.exams[ex.id]?.applied) return '';
      const link = ex.applyUrl ? `<a class="btn" href="${esc(ex.applyUrl)}" target="_blank" rel="noopener">접수 사이트</a>` : '', ok = `<button class="btn" data-act="applied" data-ex="${ex.id}">접수했어요</button>`;
      if (!ex.apply) return ex.applyWatch && t >= ex.applyWatch && t < examDate(ex) ? applyBox('', `${examChip(ex)} <b>원서접수 일정을 확인하세요</b>`, esc(ex.applyNote || ''), link + ok) : '';
      const [a, b] = ex.apply, n = diff(a, t), left = diff(b, t); if (left < 0 || n > 21) return '';
      return applyBox(n <= 0 ? 'open' : '', `${examChip(ex)} <b>${n > 0 ? `원서접수 ${n}일 뒤 시작` : left ? `원서접수 중, 마감 ${left}일 전` : '원서접수 오늘 마감'}</b>`, `${kdate(a)} ~ ${kdate(b)}${ex.id.endsWith('-p') ? ' · 필기 합격자만' : ''}. 정확한 시각은 접수 사이트에서 확인하세요.`, `${link}${ok}<button class="link" data-act="ics" data-ex="${ex.id}">캘린더에 넣기</button>`);
    }).join('');
  }

  const acts = {
    why(b) { const r = x.state.q[b.dataset.q]; if (!r) return; const w = r.last.why === b.dataset.w ? null : b.dataset.w; r.last = { ...r.last, why: w, wt: Date.now() }; save(); b.parentElement.querySelectorAll('button').forEach((k) => { const on = k.dataset.w === w; k.classList.toggle('on', on); k.setAttribute('aria-pressed', on); }); },
    'why-f'(b) { ss.set('wrong-why', b.dataset.w); render(); },
    'train-ex'(b) { ss.set('train-ex', b.dataset.ex); F = null; render(); },
    'mix-pick'(b) { if (M.sel !== null) return; M.sel = +b.dataset.i; const it = M.queue[M.i], ok = M.opts[M.sel] === it; if (ok) M.ok++; else M.miss.push([it, M.opts[M.sel]]); log('mix-' + M.id, ok); render(); $('[data-act=mix-next]').focus({ preventScroll: true }); },
    'mix-next'() { M.i++; if (M.i < M.queue.length) nextMix(); render(); }, 'mix-again'() { const id = M.id; M = null; vMix(id); },
    'flash-open'() { F.open = true; render(); $('[data-ok="1"]').focus({ preventScroll: true }); },
    'flash-r'(b) { const ok = b.dataset.ok === '1', k = F.list[F.i].key, box = ok ? Math.min(5, (x.state.flash[k]?.[0] ?? 1) + 1) : 1; x.state.flash[k] = [box, addDays(today(), GAP[box]), Date.now()]; save(); if (ok) F.ok++; F.i++; F.open = false; render(); },
    'flash-again'() { F = null; render(); },
    sh(b) { ss.set('sh-' + b.dataset.k, b.dataset.v); const y = window.scrollY; render(); window.scrollTo(0, y); },
    'sh-go'(b) { const e = document.getElementById('su-' + b.dataset.u); if (e) window.scrollTo({ top: e.getBoundingClientRect().top + window.scrollY - 64, behavior: 'smooth' }); },
    peek(b) { b.classList.toggle('open'); },
    print() { try { window.print(); } catch (e) { toast('이 화면에서는 인쇄할 수 없습니다.'); } },
    applied(b) { const s = x.state.settings; (s.exams[b.dataset.ex] || (s.exams[b.dataset.ex] = {})).applied = true; s.ts = Date.now(); save(); render(); toast('알림을 껐습니다. 고른 시험 날짜는 설정에서 바꿔 주세요.'); },
    ics(b) { const ex = EX[b.dataset.ex], d = (s) => s.replace(/-/g, ''), text = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//bbusyeo//KO', 'BEGIN:VEVENT', `UID:${ex.id}-${d(ex.apply[0])}@bbusyeo`, `DTSTAMP:${d(today())}T000000Z`, `DTSTART;VALUE=DATE:${d(ex.apply[0])}`, `DTEND;VALUE=DATE:${d(addDays(ex.apply[1], 1))}`, `SUMMARY:${ex.short} 원서접수`, `URL:${ex.applyUrl || ''}`, 'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:원서접수', 'TRIGGER:PT9H', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n'), a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type: 'text/calendar' })); a.download = `${ex.short} 원서접수.ics`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); },
  };
  return { views: { drill: vDrill, mix: vMix, flash: vFlash, sheet: vSheet, search: vSearch }, acts, whyRow, whyPanel, whyFilter, passPanel, applyPanel, jump };
}
const josa = (s) => String(s).replace(/([0-9A-Za-z])(을\(를\)|이\(가\)|은\(는\))/g, (_, c, p) => { const f = /[013678LMNR]/i.test(c); return c + { 을: f ? '을' : '를', 이: f ? '이' : '가', 은: f ? '은' : '는' }[p[0]]; });
plus.core = core;
if (typeof window !== 'undefined') window.BB_PLUS = plus;
if (typeof module !== 'undefined') module.exports = plus;
})();
