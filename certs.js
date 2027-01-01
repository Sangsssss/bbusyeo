/* 시험 목록과 응시 자격 규칙.
   근거 (2026-12-28 확인)
   - 국가기술자격 등급별 응시 자격: 국가기술자격법 시행령 별표 4의2 (2026.12.22 개정, 2027.1.1 시행분), 큐넷 응시자격별 안내
   - 관련 학과(rel)와 시행처: 큐넷 종목별 상세정보 / 경력 인정 유사 직무분야: 큐넷 응시자격 인정범위
   - 접수 인원(n, 2025년 필기 + 실기): 2026 국가기술자격통계연보
   - 데이터 자격(SQLP·ADP·DAP·빅데이터분석기사), 리눅스마스터, 네트워크관리사, DIAT, 검색광고마케터: 시행 기관 누리집
   국가기술자격은 2025년 접수 2만 명 안팎 이상과 IT 관련 종목만 골랐다. 그 밖의 자격은 공식 응시 인원을 확인하지 못해 순위를 매기지 않는다. */
(() => {
'use strict';
const H = '한국산업인력공단', K = '한국방송통신전파진흥원', D = '한국데이터산업진흥원', S = '대한상공회의소', PS = ['필기', '실기'];
// [id, 이름, 약어, 시행처, 분류, 등급, 2025 접수, 직무분야, 관련 학과, 분야 이름]
const N = [
  ['com2', '컴퓨터활용능력 2급', '컴활2', S, '사무·회계', '단일', 483190, '', '', '스프레드시트,컴퓨터 일반'],
  ['com1', '컴퓨터활용능력 1급', '컴활1', S, '사무·회계', '단일', 391248, '', '', '스프레드시트,데이터베이스,컴퓨터 일반'],
  ['word', '워드프로세서', '워드', S, '사무·회계', '단일', 80598, '', '', '문서 작성,컴퓨터 일반'],
  ['job2', '직업상담사 2급', '직상', H, '사무·회계', '단일', 38781, '', '', '상담,노동 법규'],
  ['soc2', '사회조사분석사 2급', '사조', H, '데이터', '단일', 26373, '', '', '통계,데이터 분석,설문 조사'],
  ['gisa', '정보처리기사', '정처기', H, '개발', '기사', 200529, 'it', '*', '소프트웨어 설계,데이터베이스,SQL,프로그래밍,네트워크,운영체제,정보보안'],
  ['gisan', '정보처리산업기사', '정처산', H, '개발', '산업기사', 19146, 'it', '*', '데이터베이스,SQL,프로그래밍,네트워크,운영체제'],
  ['prog', '프로그래밍기능사', '프기', H, '개발', '기능사', 32571, 'it', '', '프로그래밍,데이터베이스,SQL,컴퓨터 일반'],
  ['office', '사무자동화산업기사', '사자', H, '사무·회계', '산업기사', 29417, 'it', '*', '스프레드시트,데이터베이스,문서 작성,컴퓨터 일반'],
  ['bigdata', '빅데이터분석기사', '빅분', D, '데이터', '기사', 40262, 'big', '*', '데이터 분석,통계,프로그래밍,데이터베이스'],
  ['sec', '정보보안기사', '보안', K, '보안', '기사', 18221, 'it', '*', '정보보안,네트워크,운영체제,보안 법규'],
  ['commgi', '정보통신기사', '정통기', K, '통신', '기사', 9092, 'comm', '전자통신공학, 정보통신공학', '네트워크,통신 이론,통신 설비,정보보안', 'comm'],
  ['comm', '정보통신기능사', '정통', K, '통신', '기능사', 0, 'comm', '', '네트워크,통신 이론,통신 설비,논리 회로'],
  ['cg', '컴퓨터그래픽기능사', '컴그', H, '디자인', '기능사', 19751, '', '', '그래픽 디자인,컴퓨터 일반'],
  ['web', '웹디자인개발기능사', '웹디', H, '디자인', '기능사', 9680, '', '', '그래픽 디자인,웹,프로그래밍'],
  ['safe', '산업안전기사', '산안기', H, '안전·소방', '기사', 202799, 'safe', '안전공학, 산업안전공학, 보건안전학', '산업안전,안전 법규,위험성 평가', 'safes'],
  ['safes', '산업안전산업기사', '산안산', H, '안전·소방', '산업기사', 85437, 'safe', '안전공학, 산업안전공학, 보건안전학', '산업안전,안전 법규'],
  ['csafe', '건설안전기사', '건안기', H, '안전·소방', '기사', 75175, 'safe', '산업안전공학, 건설안전공학, 토목공학, 건축공학', '산업안전,안전 법규,건설 시공'],
  ['firee', '소방설비기사(전기분야)', '소방전', H, '안전·소방', '기사', 91318, 'safe', '소방학, 건축설비공학, 기계설비학, 가스냉동학, 공조냉동학', '소방,소방 법규,전기 이론', 'firees'],
  ['firem', '소방설비기사(기계분야)', '소방기', H, '안전·소방', '기사', 58110, 'safe', '소방학, 건축설비공학, 기계설비학, 가스냉동학, 공조냉동학', '소방,소방 법규,유체·기계'],
  ['firees', '소방설비산업기사(전기분야)', '소방산', H, '안전·소방', '산업기사', 19313, 'safe', '소방학, 건축설비공학, 기계설비학, 가스냉동학, 공조냉동학', '소방,소방 법규,전기 이론'],
  ['hyg', '산업위생관리기사', '산위생', H, '안전·소방', '기사', 30962, 'safe', '보건관리학, 보건위생학', '산업위생,안전 법규'],
  ['eleg', '전기기사', '전기', H, '전기', '기사', 150575, 'elec', '전기공학, 전기제어공학, 전기전자공학', '전기 이론,전기 설비,전력', 'eles'],
  ['eles', '전기산업기사', '전기산', H, '전기', '산업기사', 68400, 'elec', '전기공학, 전기제어공학, 전기전자공학', '전기 이론,전기 설비,전력', 'elef'],
  ['elef', '전기기능사', '전기능', H, '전기', '기능사', 124216, 'elec', '', '전기 이론,전기 설비'],
  ['elec', '전기공사기사', '전공사', H, '전기', '기사', 27739, 'elec', '전기공학, 전기시스템공학, 전기제어공학', '전기 이론,전기 설비,전기 공사'],
  ['lift', '승강기기능사', '승강기', H, '전기', '기능사', 22478, 'mech', '', '승강기,전기 이론,유체·기계'],
  ['arch', '건축기사', '건축', H, '건설', '기사', 63326, 'cons', '건축, 건축공학, 건축설비, 실내건축', '건축 계획,건설 시공,건설 법규'],
  ['civil', '토목기사', '토목', H, '건설', '기사', 30926, 'cons', '토목공학, 농업토목, 해양토목', '토목 설계,건설 시공,측량'],
  ['cadarc', '전산응용건축제도기능사', '건축CAD', H, '건설', '기능사', 28378, 'cons', '', '건축 계획,CAD'],
  ['paint', '건축도장기능사', '도장', H, '건설', '기능사', 26709, 'cons', '', '건설 시공'],
  ['land', '조경기능사', '조경', H, '건설', '기능사', 29801, 'cons', '', '조경,건설 시공'],
  ['fork', '지게차운전기능사', '지게차', H, '기계·운전', '기능사', 266054, 'drive', '', '건설기계 운전,안전관리'],
  ['exca', '굴착기운전기능사', '굴착기', H, '기계·운전', '기능사', 92252, 'drive', '', '건설기계 운전,안전관리'],
  ['mech', '일반기계기사', '일기', H, '기계·운전', '기사', 27649, 'mech', '기계공학, 기계금형공학, 기계생산공학, 기계설계공학', '유체·기계,기계 설계'],
  ['hvac', '공조냉동기계기사', '공조', H, '기계·운전', '기사', 32272, 'mech', '냉동공조공학, 기계공학', '냉동·공조,유체·기계', 'hvacs'],
  ['hvacs', '공조냉동기계산업기사', '공조산', H, '기계·운전', '산업기사', 20786, 'mech', '냉동공조공학, 기계공학, 산업설비', '냉동·공조,유체·기계'],
  ['weld', '피복아크용접기능사', '용접', H, '기계·운전', '기능사', 20302, 'mat', '', '용접,안전관리'],
  ['hazs', '위험물산업기사', '위산', H, '환경·화학', '산업기사', 82577, 'chem', '화학공업, 화학공학', '위험물,화학', 'hazf'],
  ['hazf', '위험물기능사', '위기능', H, '환경·화학', '기능사', 38171, 'chem', '', '위험물,화학'],
  ['air', '대기환경기사', '대기', H, '환경·화학', '기사', 27417, 'env', '대기과학, 대기환경공학', '환경 오염 방지,환경 법규'],
  ['water', '수질환경기사', '수질', H, '환경·화학', '기사', 23854, 'env', '환경공학, 환경시스템공학, 환경공업화학', '환경 오염 방지,환경 법규'],
  ['foods', '식품안전기사', '식품', H, '조리·식품', '기사', 21686, 'food', '식품공학, 식품가공학', '식품 위생,식품 가공'],
  ['kfood', '한식조리기능사', '한식', H, '조리·식품', '기능사', 115113, 'cook', '', '조리,식품 위생'],
  ['wfood', '양식조리기능사', '양식', H, '조리·식품', '기능사', 54029, 'cook', '', '조리,식품 위생'],
  ['cfood', '중식조리기능사', '중식', H, '조리·식품', '기능사', 24454, 'cook', '', '조리,식품 위생'],
  ['bread', '제빵기능사', '제빵', H, '조리·식품', '기능사', 83477, 'food', '', '제과·제빵,식품 위생'],
  ['cake', '제과기능사', '제과', H, '조리·식품', '기능사', 80925, 'food', '', '제과·제빵,식품 위생'],
  ['hair', '미용사(일반)', '헤어', H, '미용', '기능사', 97876, '', '', '미용,공중위생'],
  ['skin', '미용사(피부)', '피부', H, '미용', '기능사', 67692, '', '', '미용,공중위생'],
  ['nail', '미용사(네일)', '네일', H, '미용', '기능사', 54891, '', '', '미용,공중위생'],
  ['makeup', '미용사(메이크업)', '메컵', H, '미용', '기능사', 44975, '', '', '미용,공중위생'],
].map(([id, t, a, org, cat, g, n, f, rel, tags, next]) => ({ id, t, a, org, cat, g, n, f, rel, tags: tags.split(','), next, parts: PS.map((p) => [p]), nat: true }));
const A = '한국정보통신진흥협회', P = '한국생산성본부';
// 국가기술자격이 아닌 시험. free: 자격 제한 없음을 시행 기관 누리집에서 확인, null: 확인하지 못함
const O = [
  { id: 'sqld', t: 'SQLD', a: 'SQLD', org: D, cat: '데이터', parts: [['시험']], tags: ['SQL', '데이터 모델링', '데이터베이스'], free: true },
  { id: 'sqlp', t: 'SQLP', a: 'SQLP', org: D, cat: '데이터', parts: [['시험']], tags: ['SQL', '데이터 모델링', '데이터베이스', 'SQL 튜닝'], next: 'sqld', rule: 'sqlp' },
  { id: 'adsp', t: 'ADsP', a: 'ADsP', org: D, cat: '데이터', parts: [['시험']], tags: ['데이터 분석', '통계'], free: true },
  { id: 'adp', t: 'ADP', a: 'ADP', org: D, cat: '데이터', parts: [['필기'], ['실기']], tags: ['데이터 분석', '통계', '프로그래밍'], next: 'adsp', rule: 'adp' },
  { id: 'dasp', t: 'DAsP', a: 'DAsP', org: D, cat: '데이터', parts: [['시험']], tags: ['데이터 모델링', '데이터베이스', '데이터 표준화'], free: true },
  { id: 'dap', t: 'DAP', a: 'DAP', org: D, cat: '데이터', parts: [['시험']], tags: ['데이터 모델링', '데이터베이스', '데이터 표준화'], next: 'dasp', rule: 'dap' },
  { id: 'linux2', t: '리눅스마스터 2급', a: '리눅2', org: A, cat: '개발', parts: [['1차'], ['2차']], tags: ['운영체제', '리눅스'], free: true },
  { id: 'linux1', t: '리눅스마스터 1급', a: '리눅1', org: A, cat: '개발', parts: [['1차'], ['2차']], tags: ['운영체제', '리눅스', '네트워크', '서버 관리'], next: 'linux2', free: true },
  { id: 'net2', t: '네트워크관리사 2급', a: '네관', org: '한국정보통신자격협회', cat: '통신', parts: [['필기'], ['실기']], tags: ['네트워크', '운영체제'], free: true },
  { id: 'diat', t: '디지털정보활용능력(DIAT)', a: 'DIAT', org: A, cat: '사무·회계', parts: [['시험']], tags: ['문서 작성', '스프레드시트', '컴퓨터 일반'], free: true },
  { id: 'itq', t: 'ITQ', a: 'ITQ', org: P, cat: '사무·회계', parts: [['시험']], tags: ['문서 작성', '스프레드시트', '컴퓨터 일반'], free: null },
  { id: 'gtq', t: 'GTQ', a: 'GTQ', org: P, cat: '디자인', parts: [['시험']], tags: ['그래픽 디자인'], free: null },
  { id: 'ad1', t: '검색광고마케터 1급', a: '검광', org: A, cat: '사무·회계', parts: [['시험']], tags: ['온라인 광고', '마케팅'], free: true },
  { id: 'acc1', t: '전산회계 1급', a: '전회', org: '한국세무사회', cat: '사무·회계', parts: [['시험']], tags: ['회계', '세무'], free: null },
  { id: 'tax2', t: '전산세무 2급', a: '전세', org: '한국세무사회', cat: '사무·회계', parts: [['시험']], tags: ['회계', '세무'], next: 'acc1', free: null },
  { id: 'erp', t: 'ERP정보관리사', a: 'ERP', org: P, cat: '사무·회계', parts: [['필기'], ['실기']], tags: ['회계', '경영 관리'], free: null },
  { id: 'hist', t: '한국사능력검정시험 심화', a: '한국사', org: '국사편찬위원회', cat: '공통', parts: [['시험']], tags: ['한국사'], free: true },
];
const CERTS = [...N, ...O];
// 앱에 공부할 내용을 만드는 시험. 구성이 모두 완성돼 structure.js 에 실린 시험만 '바로 시작'이 된다
const APP = { sqld: [['시험', 'sqld']], sqlp: [['시험', 'sqlp']], adsp: [['시험', 'adsp']], dasp: [['시험', 'dasp']], dap: [['시험', 'dap']], hist: [['시험', 'hist']],
  linux2: [['1차', 'linux2-1'], ['2차', 'linux2-2']], linux1: [['1차', 'linux1-1'], ['2차', 'linux1-2']] };
for (const id of ['gisa', 'comm', 'bigdata', 'adp', 'soc2', 'gisan', 'prog', 'sec', 'commgi', 'net2']) APP[id] = [['필기', id + '-w'], ['실기', id + '-p']];
const BUILT = typeof window !== 'undefined' && window.BB_STRUCTURE ? new Set(window.BB_STRUCTURE.exams.map((e) => e.id)) : null;
CERTS.forEach((c) => { if (APP[c.id]) c.parts = APP[c.id].map(([n, id]) => (!BUILT || BUILT.has(id) ? [n, id] : [n])); });
const byId = Object.fromEntries(CERTS.map((c) => [c.id, c]));

/* ───── 응시 자격 ───── */
const EDU = [['', '고르지 않음'], ['hs', '고등학교 졸업 이하'], ['c2s', '2·3년제 대학 재학 (마지막 학년)'], ['c2', '2년제 대학 졸업'], ['c3', '3년제 대학 졸업'], ['u1', '4년제 대학 재학 (절반 미만)'], ['u2', '4년제 대학 재학 (절반 이상)'], ['us', '4년제 대학 재학 (마지막 학년)'], ['u', '4년제 대학 졸업·수료'], ['m', '석사'], ['d', '박사']];
const WORK = [['ict', '정보통신 (개발·네트워크)'], ['elec', '전기·전자'], ['cons', '건설 (건축·토목)'], ['mech', '기계·설비·자동차'], ['mat', '재료·용접'], ['chem', '화학'], ['safe', '안전관리'], ['env', '환경·에너지'], ['food', '식품가공·제과제빵'], ['cook', '음식 서비스 (조리)'], ['prod', '생산관리'], ['biz', '경영·회계·사무'], ['media', '문화·디자인·방송'], ['farm', '농림어업'], ['drive', '운전·운송'], ['tex', '섬유·의복'], ['etc', '그 밖의 일']];
// 같은 직무분야와, 큐넷 표에서 유사 직무분야로 적힌 것 (일부만 인정되는 분야도 있어 '확인 필요'로만 쓴다)
const FIELD = {
  it: { n: '정보기술', own: ['ict'], all: true }, big: { n: '직장 경력', own: ['ict'], all: true }, comm: { n: '통신', own: ['ict'], sim: ['elec', 'prod', 'mech'] },
  elec: { n: '전기·전자', own: ['elec'], sim: ['prod', 'media', 'cons', 'mech', 'mat', 'ict', 'safe', 'env'] }, cons: { n: '건설', own: ['cons'], sim: ['prod', 'media', 'mech', 'mat', 'chem', 'elec', 'farm', 'safe', 'env'] },
  mech: { n: '기계', own: ['mech'], sim: ['prod', 'cons', 'mat', 'chem', 'elec', 'ict', 'safe', 'env'] }, chem: { n: '화학', own: ['chem'], sim: ['prod', 'mech', 'mat', 'tex', 'safe', 'env'] },
  safe: { n: '안전관리', own: ['safe'], sim: ['prod', 'cons', 'mech', 'mat', 'chem', 'tex', 'elec', 'ict', 'food', 'farm', 'env'] }, env: { n: '환경·에너지', own: ['env'], sim: ['prod', 'cons', 'mech', 'mat', 'chem', 'elec', 'farm', 'safe'] }, food: { n: '식품가공', own: ['food'], sim: ['prod', 'cook'] },
};
const RANK = { 기능사: 1, 산업기사: 2, 기사: 3 };
const yr = (n) => (n % 1 ? `${Math.floor(n) ? Math.floor(n) + '년 ' : ''}${Math.round((n % 1) * 12)}개월` : `${n}년`);
/* me: { edu, major, credit, work:[{f, y}], certs:[id], other:[{g, f}] }
   돌려주는 값: st = free 제한 없음 | ok 가능해 보임 | check 확인 필요 | near 조금 부족 | ask 입력 필요 | unknown 기준 미확인
   routes = 조건 하나하나 { t, st, note, lack } */
function judge(c, me) {
  const E = me.edu || '', w = (me.work || []).filter((x) => x.y > 0), mine = (me.certs || []).map((i) => byId[i]).filter(Boolean);
  if (c.free === true || (c.nat && (c.g === '기능사' || c.g === '단일'))) return { st: 'free', why: '누구나 볼 수 있습니다.', routes: [] };
  if (c.free === null) return { st: 'unknown', why: '응시 자격을 아직 확인하지 못했습니다. 시행 기관에서 확인하세요.', routes: [] };
  const total = w.reduce((n, x) => n + x.y, 0), filled = !!(E || w.length || mine.length || (me.other || []).length || me.credit);
  const F = FIELD[c.f], own = F ? w.filter((x) => F.all || F.own.includes(x.f)).reduce((n, x) => n + x.y, 0) : total, near = F && !F.all ? w.filter((x) => (F.sim || []).includes(x.f)).reduce((n, x) => n + x.y, 0) : 0;
  const R = [];
  // 경력 조건: 같은 분야 경력 → 유사 분야를 더한 경력 순으로 본다
  const exp = (need, base, cond = true) => { if (!cond) return { st: 'no' }; if (own >= need) return { st: base }; if (own + near >= need) return { st: 'check', note: '유사 직무분야 경력이 인정되는지 확인이 필요합니다.' }; return { st: 'near', lack: need - own - near }; };
  const add = (t, r, note) => { if (r.st !== 'no') R.push({ t: c.rel === '*' ? t.replace('관련 학과 ', '') : t, ...r, note: [r.note, note].filter(Boolean).join(' ') }); };
  if (c.rule) {
    const y = (n) => (total >= n ? { st: 'check', note: '해당 분야 실무 경력으로 인정되는지 확인이 필요합니다.' } : { st: 'near', lack: n - total }), has = (...ids) => mine.some((k) => ids.includes(k.id));
    if (c.rule === 'sqlp') { add('학사 이상', { st: ['u', 'm', 'd'].includes(E) ? 'ok' : 'no' }); add('전문학사 취득 후 실무 2년', ['c2', 'c3'].includes(E) ? y(2) : { st: 'no' }); add('고등학교 졸업 후 실무 4년', ['hs', 'c2s', 'u1', 'u2', 'us'].includes(E) ? y(4) : { st: 'no' }); add('SQLD 등 데이터베이스 관련 자격 보유', { st: has('sqld', 'dap', 'dasp') ? 'ok' : 'no' }); }
    else {
      add('박사', { st: E === 'd' ? 'ok' : 'no' }); add('석사 취득 후 실무 1년', E === 'm' ? y(1) : { st: 'no' }); add('학사 취득 후 실무 3년', E === 'u' ? y(3) : { st: 'no' }); add('전문대학 졸업 후 실무 6년', ['c2', 'c3'].includes(E) ? y(6) : { st: 'no' }); add('고등학교 졸업 후 실무 9년', ['hs', 'c2s', 'u1', 'u2', 'us'].includes(E) ? y(9) : { st: 'no' });
      if (c.rule === 'adp') add('ADsP 취득', { st: has('adsp') ? 'ok' : 'no' }); else { add('DAsP·SQLD·SQLP 취득', { st: has('dasp', 'sqld', 'sqlp') ? 'ok' : 'no' }); add('기사 취득 후 정보처리 실무 1년', mine.some((k) => k.g === '기사') ? y(1) : { st: 'no' }); add('산업기사 취득 후 정보처리 실무 4년', mine.some((k) => k.g === '산업기사') ? y(4) : { st: 'no' }); }
    }
  } else {
    const gi = c.g === '기사', major = (me.major || '').replace(/\s/g, ''), rel = c.rel;
    const dept = rel === '*' ? 'ok' : major && rel !== '?' && rel.split(/,\s*/).some((r) => { const z = (s) => s.replace(/\s/g, '').replace(/전공$/, '').replace(/(공학|학|공)?(과|부)$|(공학|학)$/, ''); return z(major).length > 1 && z(r) === z(major); // 이름이 같을 때만. 일부만 같으면 확인 필요
    }) ? 'ok' : 'check';
    const dn = dept === 'ok' ? (rel === '*' ? '학과 제한이 없습니다.' : '') : rel === '?' ? '관련 학과인지 시행 기관에서 확인하세요.' : `관련 학과 예: ${rel}. 내 학과가 인정되는지 확인하세요.`;
    const soft = (r) => (r.st === 'ok' && dept !== 'ok' ? { ...r, st: 'check' } : r), cr = me.credit || 0;
    const degree = ['u', 'm', 'd', 'us'].includes(E);
    // 같은 분야(또는 유사 분야)의 자격
    const cf = (k) => { if (!k.f) return 0; if (k.f === c.f) return 2; const o = F.own.includes((FIELD[k.f] || { own: [k.f] }).own[0]); return o ? 2 : F.all || (F.sim || []).includes((FIELD[k.f] || { own: [k.f] }).own[0]) ? 1 : 0; };
    const lic = [...mine.filter((k) => k.nat && RANK[k.g] && k.id !== c.id).map((k) => ({ g: k.g, m: cf(k), t: k.t })), ...(me.other || []).map((o) => ({ g: o.g, m: F.own.includes(o.f) ? 2 : F.all || (F.sim || []).includes(o.f) ? 1 : 0, t: `다른 ${o.g}` }))].filter((l) => l.m);
    const best = (min, max = 9) => lic.filter((l) => RANK[l.g] >= min && RANK[l.g] <= max).sort((a, b) => b.m - a.m)[0];
    const licR = (l, need) => { if (!l) return { st: 'no' }; const r = need ? exp(need, 'ok') : { st: 'ok' }; const z = l.m === 1 && r.st === 'ok' ? { ...r, st: 'check', note: '유사 직무분야 자격으로 인정되는지 확인이 필요합니다.' } : r; return need && z.st === 'ok' ? { ...z, st: 'check', note: '자격을 딴 뒤의 경력만 셉니다.' } : z; };
    if (gi) {
      add('관련 학과 4년제 대학 졸업 (마지막 학년 재학, 수료 포함)', degree ? soft({ st: 'ok' }) : { st: 'no' }, degree ? dn : '');
      add('학점은행제 106학점 이상', cr >= 106 ? { st: 'check', note: '대학에서 옮긴 학점 말고 18학점 이상이 포함되어야 합니다.' } : cr >= 60 ? { st: 'near', credit: 106 - cr } : { st: 'no' }, cr >= 60 ? dn : '');
      add('같은 분야의 다른 기사 취득', licR(best(3), 0)); add('산업기사 취득 후 실무 1년', licR(best(2, 2), 1)); add('기능사 취득 후 실무 3년', licR(best(1, 1), 3));
      add('관련 학과 3년제 졸업 후 실무 1년', soft(exp(1, 'ok', E === 'c3')), dn); add('관련 학과 2년제 졸업 후 실무 2년', soft(exp(2, 'ok', E === 'c2')), dn); add('4년제 대학을 절반 이상 마친 뒤 실무 2년', soft(exp(2, 'ok', E === 'u2')), dn);
      add(`${F.n === '직장 경력' ? '직장 경력' : '같은 분야 실무 경력'} 4년`, exp(4, 'ok'));
    } else {
      const two = ['c2', 'c3', 'c2s', 'u2'].includes(E);
      add('관련 학과 대학 졸업 (전문대 포함, 마지막 학년 재학 포함)', degree || two ? soft({ st: 'ok' }) : { st: 'no' }, degree || two ? dn : '');
      add('학점은행제 41학점 이상', cr >= 41 ? { st: 'check' } : cr >= 20 ? { st: 'near', credit: 41 - cr } : { st: 'no' }, cr >= 20 ? dn : '');
      add('같은 분야의 다른 산업기사 이상 취득', licR(best(2), 0)); add('기능사 취득 후 실무 1년', licR(best(1, 1), 1)); add('같은 분야 실무 경력 2년', exp(2, 'ok'));
    }
  }
  // 학력도 경력도 모르면 '부족하다'고 말하지 않는다
  if (!filled || (!E && !w.length && !me.credit && !R.some((k) => k.st === 'ok' || k.st === 'check'))) return { st: 'ask', why: '내 이력을 넣으면 볼 수 있는지 알려 드립니다.', routes: R };
  const ord = { ok: 0, check: 1, near: 2 }, amt = (r) => (r.credit ? r.credit / 30 : r.lack || 0);
  R.sort((a, b) => ord[a.st] - ord[b.st] || amt(a) - amt(b));
  const top = R[0]; if (!top) return { st: 'near', why: '아직 맞는 조건이 없습니다. 아래 조건 중 하나를 갖추면 됩니다.', routes: R };
  const why = top.st === 'ok' ? `'${top.t}' 조건에 맞아 보입니다.${top.note ? ' ' + top.note : ''}` : top.st === 'check' ? `'${top.t}' 조건에 가깝습니다. ${top.note || '인정되는지 확인하세요.'}` : top.credit ? `학점이 ${top.credit}학점 더 필요합니다. ('${top.t}')` : `실무 경력이 ${yr(top.lack)} 더 필요합니다. ('${top.t}')`;
  return { st: top.st, why, routes: R };
}
// 조건 전체 (안내용)
const RULES = {
  기사: ['산업기사 등급 이상을 딴 뒤 같은·유사 직무분야 실무 1년', '기능사를 딴 뒤 같은·유사 직무분야 실무 3년', '같은·유사 직무분야의 다른 기사 등급 이상 자격', '관련 학과 대학 졸업자(졸업예정자 포함)', '3년제 전문대학 관련 학과 졸업 후 실무 1년', '2년제 전문대학 관련 학과 졸업 후 실무 2년', '기사 수준 기술훈련과정 이수(예정)', '산업기사 수준 기술훈련과정 이수 후 실무 2년', '같은·유사 직무분야 실무 4년', '외국에서 같은 종목 자격 취득'],
  산업기사: ['기능사 등급 이상을 딴 뒤 같은·유사 직무분야 실무 1년', '같은·유사 직무분야의 다른 산업기사 등급 이상 자격', '관련 학과 2년제·3년제 전문대학 졸업자(졸업예정자 포함)', '관련 학과 대학 졸업자(졸업예정자 포함)', '산업기사 수준 기술훈련과정 이수(예정)', '같은·유사 직무분야 실무 2년', '고용노동부령으로 정하는 기능경기대회 입상', '외국에서 같은 종목 자격 취득'],
};
const api = { CERTS, EDU, WORK, RULES, judge, FIELD, yr };
if (typeof window !== 'undefined') window.BB_CERTS = api;
if (typeof module !== 'undefined') module.exports = api;
})();
