window.BB_CONTENT.push(
{
 "file": "qp3-c",
 "concepts": [
  {
   "id": "qp3-u06-c02",
   "summary": "인덱스가 이미 정렬되어 있다는 점을 이용하면 ORDER BY, GROUP BY, MIN/MAX의 소트를 없애고 필요한 만큼만 읽고 멈출 수 있다. 소트 생략 조건, Top N 쿼리, 페이징 SQL의 표준 형태가 필기와 실기에 모두 나온다.",
   "body": "## 인덱스로 ORDER BY 소트를 생략하는 조건\n인덱스 리프 블록은 인덱스 칼럼 순서로 정렬되어 있다. 아래 조건을 만족하면 옵티마이저는 SORT ORDER BY 단계를 생략할 수 있다.\n\n- 등치(=) 조건 칼럼을 인덱스 앞쪽에 두고, 그 바로 뒤에 ORDER BY 칼럼을 같은 순서로 둔다.\n- 정렬 방향이 모두 같다. 전부 DESC라면 인덱스를 거꾸로 읽어(INDEX RANGE SCAN DESCENDING) 처리한다.\n- 등치가 아닌 조건(범위, IN) 칼럼은 ORDER BY 칼럼 **뒤에** 둔다. 앞에 두면 정렬 순서가 끊긴다.\n\n| 인덱스 | `WHERE 종목코드 = :a AND 거래수량 >= 100 ORDER BY 거래일시` |\n|---|---|\n| (종목코드, 거래일시, 거래수량) | 소트 생략 가능. 거래수량은 인덱스 필터로 거른다 |\n| (종목코드, 거래수량, 거래일시) | 소트 필요. 거래수량 순으로 먼저 정렬되어 있다 |\n\nIN 조건도 같다. IN 조건이 IN-List Iterator로 풀리면 값마다 따로 스캔하므로 전체 순서가 보장되지 않는다. 소트를 없애려면 IN 조건 칼럼을 정렬 칼럼 뒤에 두어 **필터**로 처리한다.\n\nGROUP BY도 인덱스 순서를 이용하면 실행계획에 `SORT GROUP BY NOSORT` 가 나타난다. 조건에 맞는 MIN/MAX는 인덱스의 한쪽 끝만 읽으며 `INDEX RANGE SCAN (MIN/MAX)` 로 표시된다. 인덱스 칼럼을 가공하면 이 방식을 쓸 수 없다.\n\n## Top N 쿼리\n```\nSELECT *\nFROM  (SELECT 주문번호, 주문금액 FROM 주문 ORDER BY 주문금액 DESC)\nWHERE ROWNUM <= 10\n```\n\n| 구분 | 실행계획 표시 | 동작 |\n|---|---|---|\n| Top N Stopkey (인덱스로 소트 생략) | `COUNT STOPKEY` 만 있고 SORT 없음 | 인덱스 순서로 N건을 얻으면 멈춘다 |\n| Top N 소트 (인덱스 없음) | `SORT ORDER BY STOPKEY` | 대상은 모두 읽지만 소트 영역에는 상위 N건만 유지한다 |\n\nROWNUM은 ORDER BY보다 먼저 매겨진다. 그래서 **정렬한 인라인 뷰 바깥**에서 ROWNUM으로 잘라야 한다.\n\n## 표준 페이징 SQL\n```\nSELECT *\nFROM  (SELECT ROWNUM NO, A.*\n       FROM  (SELECT 주문번호, 주문일시 FROM 주문\n              WHERE  고객번호 = :cust\n              ORDER BY 주문일시 DESC, 주문번호 DESC) A\n       WHERE  ROWNUM <= :page * 10)\nWHERE  NO >= (:page - 1) * 10 + 1\n```\n가운데의 `ROWNUM <=` 조건이 핵심이다. 이를 지우고 맨 바깥에서 `NO BETWEEN 시작 AND 끝` 으로만 거르면 결과는 같지만 `COUNT STOPKEY` 가 사라져 끝까지 읽는다.\n\n## 이력의 최종 건과 분석 함수\n- 최종 이력 1건: PK가 (장비번호, 변경일자, 변경순번)이면 `변경일자 DESC, 변경순번 DESC` 로 정렬한 인라인 뷰에서 `ROWNUM <= 1` 로 자른다. 인덱스를 역순으로 한 건만 읽는다.\n- `ROW_NUMBER()`·`RANK()` 로 순위를 매기고 바깥에서 상위 N건만 거르면 `WINDOW SORT PUSHED RANK` 로 Top N 소트가 작동한다. `MAX() OVER()` 로 최댓값을 구해 비교하는 방식(WINDOW SORT)보다 소트 영역을 적게 쓴다.\n\n> 암기: 소트 생략 인덱스는 '등치 → 정렬 → 범위' 순서.",
   "keyPoints": [
    "소트를 생략하려면 등치 조건 칼럼, ORDER BY 칼럼, 범위 조건 칼럼 순으로 인덱스를 구성한다.",
    "IN 조건이 IN-List Iterator로 풀리면 정렬 순서가 보장되지 않으므로, 소트를 생략하려면 IN 조건 칼럼을 정렬 칼럼 뒤에 두어 필터로 처리한다.",
    "SORT ORDER BY STOPKEY는 대상을 모두 읽지만 소트 영역에는 상위 N건만 유지하는 Top N 소트이다.",
    "ROWNUM은 ORDER BY보다 먼저 부여되므로 정렬한 인라인 뷰 바깥에서 잘라야 한다.",
    "페이징 SQL에서 ROWNUM <= 끝번호 조건을 없애고 바깥에서 BETWEEN으로 거르면 COUNT STOPKEY가 작동하지 않는다."
   ],
   "sources": [
    {
     "title": "Oracle SQL Language Reference 19c - ROWNUM Pseudocolumn",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/ROWNUM-Pseudocolumn.html"
    },
    {
     "title": "Oracle SQL Language Reference 19c - SELECT",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/SELECT.html"
    },
    {
     "title": "Oracle SQL Tuning Guide 19c - Explaining and Displaying Execution Plans",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/tgsql/generating-and-displaying-execution-plans.html"
    }
   ]
  },
  {
   "id": "qp3-u06-c03",
   "summary": "INSERT·UPDATE·DELETE의 성능은 인덱스, 제약, Redo, Undo, Lock, 커밋에 좌우된다. 대량 입력은 인덱스를 멈추고 Direct Path로, 대량 갱신은 수정 가능 조인 뷰나 MERGE, 또는 새로 INSERT하는 방식으로 바꾸는 것이 핵심이다.",
   "body": "## DML 성능에 영향을 주는 요소\n| 요소 | 영향 |\n|---|---|\n| 인덱스 | INSERT·DELETE는 모든 인덱스를, UPDATE는 바뀐 칼럼이 든 인덱스를 함께 고친다. 정렬된 위치를 찾아야 해서 부담이 크다 |\n| 무결성 제약 | PK·FK는 데이터를 조회해 확인하므로 CHECK·NOT NULL보다 부담이 크다 |\n| Redo·Undo | 변경 내용과 이전 값을 기록한다 |\n| Lock | 같은 행을 바꾸려는 트랜잭션을 기다리게 한다 |\n| 커밋 | 너무 잦으면 로그 쓰기 대기가 늘고, 너무 드물면 Lock과 Undo를 오래 잡는다 |\n\n## 대량 입력 절차\n1. PK 제약을 비활성화하고(그에 딸린 Unique 인덱스 제거), 일반 인덱스는 Unusable로 바꾼다.\n2. Direct Path Insert로 입력하고 커밋한다.\n3. 인덱스를 다시 만들고(REBUILD) 제약을 활성화한다.\n\nUnique 제약에 쓰이는 인덱스를 Unusable로만 두면 DML이 오류로 끝난다. 그래서 PK는 제약을 비활성화하며 인덱스를 제거한다. 또 TRUNCATE를 하면 Unusable 인덱스가 다시 사용 가능 상태가 되므로, TRUNCATE를 먼저 하고 Unusable로 바꾼다.\n\n## Direct Path Insert\n`INSERT /*+ APPEND */ INTO ... SELECT` 처럼 쓴다. 병렬 DML로 입력할 때는 기본으로 쓰인다.\n\n| 특징 | 내용 |\n|---|---|\n| 쓰기 경로 | 버퍼 캐시를 거치지 않고 데이터 파일에 직접 쓴다 |\n| 공간 | 기존 빈 공간을 쓰지 않고 테이블 끝(HWM 바깥)에 추가한다 |\n| Undo | 데이터 변경에 대한 Undo를 만들지 않는다 |\n| Redo | 테이블이 NOLOGGING이면 데이터 Redo를 최소화한다 (FORCE LOGGING이 아닐 때) |\n| Lock | 테이블에 **배타(X) 모드 TM Lock**을 걸어 다른 세션의 DML을 막는다 |\n| 제한 | 커밋 전에 같은 트랜잭션에서 그 테이블을 조회하면 ORA-12838 오류(19c 기준. 23ai에서 완화되었다). 트리거나 참조 무결성 제약이 있으면 일반 입력으로 처리된다 |\n\nNOLOGGING은 힌트가 아니라 `ALTER TABLE 주문 NOLOGGING` 으로 정하는 테이블 속성이다. 일반 INSERT, UPDATE, DELETE에는 효과가 없다.\n\n## 대량 UPDATE 바꾸기\n상관 서브쿼리로 갱신하면 대상 행마다 서브쿼리를 반복 수행하기 쉽다. 게다가 WHERE EXISTS를 빠뜨리면 짝이 없는 행이 **NULL로 바뀐다**.\n\n- **수정 가능 조인 뷰**: 조인 뷰를 직접 UPDATE한다. 조인해도 키가 유지되는 **키 보존 테이블**의 칼럼만 고칠 수 있다. 아니면 ORA-01779 오류가 난다(19c까지의 규칙이며 시험도 이 기준이다. 21c부터는 각 행이 한 번만 갱신되면 키 보존 테이블이 아니어도 허용한다). 1쪽 테이블의 조인 칼럼에 PK나 Unique 인덱스가 있어야 M쪽이 키 보존 테이블이 된다.\n- **MERGE**: 조인 한 번으로 갱신과 입력을 처리한다. 원본에 같은 키가 여러 건이면 한 행을 여러 번 고칠 수 없어 오류가 나므로 미리 집계해 키당 한 건으로 만든다.\n\n```\nMERGE INTO 고객 T\nUSING (SELECT 고객번호, MAX(주문일) AS 주문일\n       FROM   주문 GROUP BY 고객번호) S\nON    (T.고객번호 = S.고객번호)\nWHEN MATCHED THEN UPDATE SET T.최종주문일 = S.주문일\n```\n\n테이블 대부분을 고치거나 지울 때는 결과 데이터를 임시 테이블에 만들고, 원본을 TRUNCATE한 뒤 Direct Path로 다시 INSERT하는 편이 빠르다. TRUNCATE는 되돌릴 수 없으므로 서비스가 멈춘 시간에 한다.",
   "keyPoints": [
    "Direct Path Insert는 버퍼 캐시를 거치지 않고 HWM 바깥에 쓰며 데이터에 대한 Undo를 만들지 않는다.",
    "Direct Path Insert는 배타 모드 TM Lock을 걸므로 다른 세션이 같은 테이블에 DML을 할 수 없다.",
    "NOLOGGING은 테이블 속성이며, 일반 INSERT·UPDATE·DELETE의 Redo는 줄이지 못한다.",
    "키 보존 테이블이 아닌 쪽의 칼럼을 조인 뷰로 갱신하면 ORA-01779 오류가 난다 (Oracle 19c 기준).",
    "상관 서브쿼리 UPDATE에서 WHERE EXISTS를 빠뜨리면 짝이 없는 행의 값이 NULL로 바뀐다.",
    "대량 입력은 PK 제약 비활성화와 인덱스 Unusable → Direct Path Insert → 인덱스 재생성과 제약 활성화 순으로 한다."
   ],
   "sources": [
    {
     "title": "Oracle SQL Language Reference 19c - INSERT",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/INSERT.html"
    },
    {
     "title": "Oracle Database Administrator's Guide 19c - Managing Views (Key-Preserved Tables)",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/admin/managing-views-sequences-and-synonyms.html"
    },
    {
     "title": "Oracle Database Administrator's Guide 19c - Managing Indexes",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/admin/managing-indexes.html"
    },
    {
     "title": "Oracle SQL Language Reference 19c - MERGE",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/MERGE.html"
    }
   ]
  },
  {
   "id": "qp3-u06-c04",
   "summary": "SQL 한 번의 일이 가벼워도 데이터베이스 Call이 수만 번이면 느리다. Parse·Execute·Fetch Call과 User·Recursive Call을 구분하고, One SQL·Array Processing·ArraySize 조정으로 Call을 줄이는 방법과 계산 문제가 출제된다.",
   "body": "## Call의 종류\n| 구분 | 내용 |\n|---|---|\n| Parse Call | 커서를 파싱하고 실행계획을 찾거나 만든다 |\n| Execute Call | 커서를 실행한다. INSERT·UPDATE·DELETE는 처리가 대부분 여기서 일어난다 |\n| Fetch Call | SELECT 결과를 가져온다. 결과 행이 많으면 여러 번 일어난다 |\n\n| 구분 | 발생 위치 | 특징 |\n|---|---|---|\n| User Call | DBMS 바깥(WAS, 클라이언트)에서 들어온다 | 네트워크를 거치므로 부하가 크다 |\n| Recursive Call | DBMS 안에서 일어난다 | 딕셔너리 조회, PL/SQL 안의 SQL, 사용자 정의 함수 안의 SQL |\n\nJava 프로그램에서 루프를 돌며 SQL을 실행하면 반복마다 User Call이 생긴다. 같은 루프를 PL/SQL 프로시저로 옮기면 네트워크 왕복은 없어지지만 Recursive Call은 그대로 남는다. 가장 좋은 방법은 루프 전체를 `INSERT INTO ... SELECT` 같은 **One SQL**로 합치는 것이다.\n\n## Array Processing\n한 번의 Call로 여러 건을 처리하는 기능이다. 10만 건을 한 건씩 INSERT하면 Execute Call이 10만 번이지만, 1,000건씩 묶으면 100번이다. 읽는 쪽과 쓰는 쪽 모두 Array로 처리해야 효과가 크다. PL/SQL에서는 `BULK COLLECT` 와 `FORALL` 을 쓴다.\n\n## Fetch Call과 ArraySize\n한 번의 Fetch Call로 가져오는 행 수가 ArraySize다.\n\n- Fetch Call 횟수 ≒ 결과 행 수 ÷ ArraySize\n- 한 블록의 행을 여러 번에 나누어 가져오면 Call마다 그 블록을 다시 읽는다. 그래서 ArraySize를 키우면 **논리적 블록 I/O도 줄어든다.**\n\n계산 예: 블록마다 10행씩 3블록, 30행인 테이블을 Full Scan한다.\n\n| ArraySize | Fetch Call | 블록 I/O |\n|---|---|---|\n| 3 | 30 ÷ 3 = 10회 | 12 (블록 경계에 걸친 Call 2번은 두 블록을 읽는다) |\n| 5 | 6회 | 6 (블록마다 2번) |\n| 10 | 3회 | 3 |\n| 30 | 1회 | 3 |\n\n모든 블록을 한 번씩은 읽어야 하므로 블록 I/O는 3보다 작아지지 않는다. ArraySize를 계속 키워도 어느 지점부터는 효과가 거의 없고 메모리만 더 쓴다.\n\n화면에 일부만 보여 준다면 페이지 처리를 해서 필요한 행만 전송한다. 전체를 가져와 애플리케이션에서 자르면 Fetch Call, 네트워크 전송, 블록 I/O가 모두 낭비된다.\n\n## 사용자 정의 함수의 부하\nSELECT 절에 쓴 사용자 정의 함수는 행마다 호출되고, 함수 안의 SQL은 그때마다 Recursive Call로 실행된다. 대책은 다음과 같다.\n\n- 조인이나 스칼라 서브쿼리로 풀어 쓴다.\n- `(SELECT 함수(칼럼) FROM DUAL)` 처럼 스칼라 서브쿼리로 감싸 캐싱 효과를 얻는다. 입력값 종류가 적을 때 효과가 크다.\n- 페이징을 끝낸 최종 결과에만 함수를 적용한다.\n\n## 커밋 주기\n루프 안에서 건마다 커밋하면 로그를 디스크에 쓰기를 기다리는 `log file sync` 가 늘고, 중간에 실패하면 일부만 반영되어 원자성이 깨진다. 읽는 커서를 열어 둔 채 자주 커밋하면 Snapshot too old 오류의 가능성도 커진다. 반대로 지나치게 늦게 커밋하면 Lock과 Undo를 오래 차지한다.",
   "keyPoints": [
    "SELECT는 주로 Fetch Call에서, INSERT·UPDATE·DELETE는 Execute Call에서 대부분의 일을 처리한다.",
    "User Call은 DBMS 외부에서 네트워크를 거쳐 들어오므로 Recursive Call보다 부하가 크다.",
    "루프를 PL/SQL로 옮기면 네트워크 왕복은 없어지지만 Recursive Call은 남으므로, One SQL로 합치는 것이 가장 좋다.",
    "Fetch Call 횟수는 결과 행 수 ÷ ArraySize이고, ArraySize를 키우면 같은 블록을 다시 읽는 일이 줄어 블록 I/O도 감소한다.",
    "사용자 정의 함수의 부하는 조인·스칼라 서브쿼리로 풀거나, 페이징 이후의 최종 결과에만 적용해 줄인다."
   ],
   "sources": [
    {
     "title": "SQL*Plus User's Guide and Reference 19c - SET System Variable Summary",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqpug/SET-system-variable-summary.html"
    },
    {
     "title": "Oracle PL/SQL Language Reference 19c - Minimizing CPU Overhead",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/lnpls/minimizing-cpu-overhead.html"
    },
    {
     "title": "Oracle Database Performance Tuning Guide 19c - Instance Tuning Using Performance Views",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/tgdba/instance-tuning-using-performance-views.html"
    }
   ]
  },
  {
   "id": "qp3-u06-c05",
   "summary": "파티셔닝의 성능 효과는 필요한 파티션만 읽는 Pruning에서 나온다. 정적·동적 Pruning과 조건절 주의점, 로컬·글로벌과 Prefixed·Nonprefixed 인덱스의 구분, Unique 제약, 파티션 단위 대량 처리가 출제된다.",
   "body": "## 파티션 유형 선택\n| 유형 | 적합한 경우 |\n|---|---|\n| Range | 날짜처럼 범위로 나누고 기간 단위로 보관·삭제하는 데이터 |\n| Interval | Range와 같되 새 구간의 파티션을 자동으로 만든다 |\n| List | 지역, 상품구분처럼 값 목록으로 나누는 데이터 |\n| Hash | 고객번호처럼 고르게 흩어 놓아 경합을 줄일 데이터 |\n| Composite | Range + Hash처럼 두 단계로 나눌 때 |\n\n## 파티션 Pruning\n조건절을 보고 읽을 필요 없는 파티션을 제외하는 기능이다.\n\n| 구분 | 시점 | 조건 예 | 실행계획의 Pstart·Pstop |\n|---|---|---|---|\n| 정적 Pruning | 파싱할 때 | 파티션 키를 상수로 비교 | 파티션 번호 |\n| 동적 Pruning | 실행할 때 | 바인드 변수, NL 조인으로 받은 값 | KEY |\n\n- Range·List 키는 등치, 범위, LIKE, IN 조건에 Pruning이 된다. **Hash 키는 등치와 IN 조건일 때만** 된다.\n- 파티션 키 칼럼을 함수로 가공하면 Pruning이 일어나지 않는다. `TO_CHAR(주문일자, 'YYYYMM') = '202603'` 대신 날짜 범위 조건을 쓴다.\n- 조건값의 데이터 타입을 키 칼럼과 맞춘다. 묵시적 형변환이 일어나면 정적 Pruning을 못 하게 되고, 키 칼럼 쪽이 변환되면 Pruning 자체가 안 된다.\n\n## 인덱스 파티션\n| 구분 | 의미 |\n|---|---|\n| 로컬(Local) | 테이블 파티션과 1:1로 대응한다. 파티션을 추가·삭제하면 인덱스도 자동으로 관리된다 |\n| 글로벌(Global) | 테이블과 다른 기준으로 나눈다. 비파티션 인덱스도 여러 테이블 파티션을 가리킨다 |\n| Prefixed | **인덱스 파티션 키**가 인덱스 칼럼의 앞부분에 온다 |\n| Nonprefixed | 인덱스 파티션 키가 인덱스 칼럼의 앞부분이 아니거나 아예 없다 |\n\nOracle은 Global Nonprefixed 인덱스를 지원하지 않는다. 그래서 파티션 인덱스는 Local Prefixed, Local Nonprefixed, Global Prefixed 세 가지다.\n\n예: 주문이 주문일자로 월별 Range 파티션되어 있다.\n\n- (주문일자, 고객번호) LOCAL → Local Prefixed\n- (고객번호, 주문일자) LOCAL → Local Nonprefixed\n- (고객번호) LOCAL → Local Nonprefixed. 고객번호만으로 조회하면 **모든 인덱스 파티션**을 탐색한다. 주문일자 조건을 함께 주면 해당 파티션만 탐색한다.\n\n## Unique 인덱스 제약\n로컬 인덱스를 Unique로 만들려면 **파티션 키가 인덱스 칼럼에 포함**되어야 한다. 그래야 중복 여부를 한 파티션 안에서 확인할 수 있다. 주문일자로 파티션한 테이블의 PK가 주문번호 하나라면 PK 인덱스를 로컬로 만들 수 없고 글로벌(비파티션 포함)로 만들어야 한다.\n\n## 파티션을 활용한 대량 DML\n- 대량 삭제: 기간이 지난 파티션을 `DROP PARTITION` 이나 `TRUNCATE PARTITION` 으로 없앤다. 삭제 조건이 파티션 단위와 맞아야 한다.\n- 대량 갱신: 바꾼 데이터를 같은 구조의 임시 테이블에 만들고 인덱스까지 생성한 뒤 `EXCHANGE PARTITION` 으로 맞바꾼다. 딕셔너리 정보만 바꾸므로 빠르다.\n\n```\nALTER TABLE 거래 EXCHANGE PARTITION P202612\nWITH TABLE 거래_TMP INCLUDING INDEXES WITHOUT VALIDATION\n```\n\n이런 파티션 작업을 하면 글로벌 인덱스가 Unusable이 될 수 있다. `UPDATE GLOBAL INDEXES` 절을 쓰거나 작업 뒤 재생성한다. 글로벌 인덱스가 많으면 파티션 관리의 장점이 줄어든다.",
   "keyPoints": [
    "파티션 키 칼럼을 함수로 가공하면 Pruning이 일어나지 않는다.",
    "바인드 변수를 쓰면 실행 시점에 동적 Pruning이 일어나고 실행계획의 Pstart·Pstop에 KEY로 표시된다.",
    "Prefixed 여부는 인덱스 파티션 키가 인덱스 칼럼의 앞부분에 오는지로 구분하며, Oracle은 Global Nonprefixed를 지원하지 않는다.",
    "로컬 인덱스를 Unique로 만들려면 파티션 키가 인덱스 칼럼에 포함되어야 한다.",
    "Local Nonprefixed 인덱스는 파티션 키 조건이 없으면 모든 인덱스 파티션을 탐색한다.",
    "대량 갱신은 임시 테이블을 만들어 EXCHANGE PARTITION으로 맞바꾸고, 대량 삭제는 DROP·TRUNCATE PARTITION으로 처리한다."
   ],
   "sources": [
    {
     "title": "Oracle VLDB and Partitioning Guide 19c - Partition Pruning",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/vldbg/partition-pruning.html"
    },
    {
     "title": "Oracle VLDB and Partitioning Guide 19c - Index Partitioning",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/vldbg/index-partitioning.html"
    },
    {
     "title": "Oracle VLDB and Partitioning Guide 19c - Maintenance Operations for Partitioned Tables and Indexes",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/vldbg/maintenance-partition-tables-indexes.html"
    }
   ]
  },
  {
   "id": "qp3-u06-c06",
   "summary": "배치 프로그램은 건별 응답 시간보다 전체 처리 시간을 줄이는 것이 목표다. 병렬 처리의 QC와 병렬 서버, 데이터 재분배 방식, pq_distribute 힌트, 실행계획의 P->P·P->S·S->P·PCWP 해석이 출제된다.",
   "body": "## 배치 프로그램의 튜닝 방향\n배치는 사용자와 상호작용 없이 대량 데이터를 정해진 시간에 반복 처리한다. 온라인 프로그램은 첫 화면이 빨리 나오는 것이 중요하지만, 배치는 **전체 처리 시간**을 줄여야 한다. 개별 프로그램이 아니라 배치 작업 전체가 끝나는 시각을 기준으로, 자원을 나누어 쓰도록 수행 순서도 조정한다.\n\n- 절차형 프로그램(커서를 열고 루프에서 건별 처리)은 One SQL로 합친다. 어렵다면 Array Processing으로 Call을 줄인다.\n- 대량 데이터는 인덱스와 NL 조인보다 Full Scan과 해시 조인이 유리하다.\n- 같은 데이터를 여러 번 읽는다면 임시 테이블에 모아 재사용한다.\n\n## 병렬 처리의 구성\n| 요소 | 역할 |\n|---|---|\n| QC (Query Coordinator) | SQL을 시작한 세션. 병렬 서버에 일을 나누어 주고 결과를 모은다 |\n| 병렬 서버 (PX Server) | 실제로 읽고, 조인하고, 정렬한다 |\n| Granule | 병렬 서버에 나누어 주는 일의 단위 |\n\nGranule에는 블록 범위 단위(`PX BLOCK ITERATOR`)와 파티션 단위(`PX PARTITION RANGE ALL` 등)가 있다.\n\n한쪽 서버 집합이 데이터를 만들어 보내면(생산자) 다른 집합이 받아 처리한다(소비자). 그래서 병렬도(DOP)가 4이고 서버 집합이 두 개 필요하면 병렬 서버는 **4 × 2 = 8개**다. QC는 따로 센다.\n\n## 서버 간 데이터 재분배 방식\n| 방식 | 내용 |\n|---|---|\n| RANGE | 정렬 키의 값 범위로 나누어 보낸다. 병렬 ORDER BY에 쓴다 |\n| HASH | 해시 함수 값으로 나눈다. 병렬 해시 조인, GROUP BY에 쓴다 |\n| BROADCAST | 모든 행을 모든 서버에 보낸다. 아주 작은 집합에 쓴다 |\n| KEY | 한쪽 테이블의 파티션 기준에 맞추어 나눈다 (Partial Partition-Wise 조인) |\n| ROUND-ROBIN | 순서대로 돌아가며 보낸다 |\n\n## 실행계획의 IN-OUT 칼럼\n| 표시 | 의미 |\n|---|---|\n| S->P | QC가 읽은 데이터를 병렬 서버에 보낸다 |\n| P->S | 병렬 서버가 결과를 QC에 보낸다 |\n| P->P | 한 서버 집합이 다른 서버 집합에 보낸다 (재분배 발생) |\n| PCWP | 한 서버가 부모 단계와 함께 처리한다 (재분배 없음) |\n| PCWC | 한 서버가 자식 단계와 함께 처리한다 (재분배 없음) |\n| 빈칸 | 직렬 처리 |\n\nS->P, P->S, P->P는 프로세스 사이의 통신이 있다는 뜻이다. 직렬 구간이나 S->P는 병목이 될 수 있다.\n\n## 병렬 조인과 pq_distribute\n`PQ_DISTRIBUTE(inner테이블 outer분배 inner분배)` 로 지정한다. 조인 순서를 정하는 힌트와 함께 쓴다.\n\n| 지정 | 적합한 경우 |\n|---|---|\n| HASH, HASH | 두 집합의 크기가 비슷하고 모두 클 때 |\n| BROADCAST, NONE | outer 집합이 아주 작을 때 |\n| NONE, BROADCAST | inner 집합이 아주 작을 때 |\n| PARTITION, NONE | inner가 조인 칼럼으로 파티션되어 있어 outer를 맞출 때 |\n| NONE, PARTITION | outer가 조인 칼럼으로 파티션되어 있어 inner를 맞출 때 |\n| NONE, NONE | 두 테이블이 조인 칼럼으로 똑같이 파티션되어 있을 때 |\n\n## 병렬 DML 주의점\n- `ALTER SESSION ENABLE PARALLEL DML` 이나 `ENABLE_PARALLEL_DML` 힌트로 활성화해야 한다. 아니면 PARALLEL 힌트를 써도 조회 부분만 병렬이 될 수 있고 갱신은 직렬이다.\n- 테이블에 배타(X) 모드 TM Lock이 걸려 다른 트랜잭션의 DML을 막는다.\n- 병렬로 고친 테이블은 커밋하기 전까지 같은 트랜잭션에서 다시 조회하거나 고칠 수 없다(19c 기준. 23ai에서 완화되었다).\n\n병렬 처리는 CPU와 메모리를 한꺼번에 많이 쓰므로 온라인 트랜잭션이 많은 시간에는 쓰지 않는다.",
   "keyPoints": [
    "배치 튜닝은 개별 건의 응답 시간보다 전체 처리 시간 단축이 목표다.",
    "병렬도가 n이고 서버 집합이 두 개 필요하면 QC를 빼고 2n개의 병렬 서버를 쓴다.",
    "P->P는 서버 집합 사이의 재분배, P->S는 병렬 서버가 QC로 전송, S->P는 QC가 병렬 서버로 전송하는 것을 뜻한다.",
    "작은 집합과 아주 큰 집합을 병렬 조인할 때는 작은 쪽을 BROADCAST하는 것이 유리하다.",
    "병렬 DML은 명시적으로 활성화해야 하며, 테이블에 배타 모드 TM Lock을 건다."
   ],
   "sources": [
    {
     "title": "Oracle VLDB and Partitioning Guide 19c - Parallel Execution Concepts",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/vldbg/parallel-exec-intro.html"
    },
    {
     "title": "Oracle VLDB and Partitioning Guide 19c - Types of Parallelism",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/vldbg/types-parallelism.html"
    },
    {
     "title": "Oracle SQL Language Reference 19c - Comments (Hints)",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Comments.html"
    }
   ]
  },
  {
   "id": "qp3-u06-c07",
   "summary": "같은 테이블을 여러 번 읽는 SQL을 한 번만 읽도록 바꾸는 기법을 다룬다. CASE 집계, 데이터 복제, UNION ALL, 윈도우 함수, WITH 구문이 대상이며, 결과가 원래와 같은지 확인하는 것이 시험의 함정이다.",
   "body": "## CASE로 여러 집계를 한 번에\n조건만 다른 집계를 UNION ALL이나 스칼라 서브쿼리로 나누면 같은 테이블을 그 수만큼 읽는다. 집계 함수 안에 CASE(또는 DECODE)를 넣으면 한 번만 읽는다.\n\n```\nSELECT 상품코드\n     , SUM(CASE WHEN 판매월 = '01' THEN 수량 END) AS M01\n     , SUM(CASE WHEN 판매월 = '02' THEN 수량 END) AS M02\nFROM   판매\nGROUP BY 상품코드\n```\n\n- ELSE가 없으면 해당 행이 하나도 없을 때 결과가 NULL이다. 0이 필요하면 `NVL(SUM(...), 0)` 으로 감싼다.\n- `COUNT(CASE WHEN 조건 THEN 1 END)` 는 조건에 맞는 행만 센다. `ELSE 0` 을 붙이면 0도 NULL이 아니므로 **모든 행을 센다**.\n- `GROUP BY CASE ...` 는 한 행을 한 그룹에만 넣는다. 조건끼리 겹치는 집계에는 쓸 수 없다.\n\n## 데이터 복제\n행을 n배로 늘리는 복제용 집합과 조인 조건 없이(카티션 곱) 조인해, 한 번 읽은 데이터로 소계와 총계를 함께 만든다.\n\n```\nSELECT DECODE(C.NO, 1, E.부서코드, '합계') AS 구분\n     , SUM(E.급여) AS 급여합\nFROM   사원 E, (SELECT LEVEL NO FROM DUAL CONNECT BY LEVEL <= 2) C\nGROUP BY DECODE(C.NO, 1, E.부서코드, '합계')\n```\nNO가 1인 복제본은 부서별로, 2인 복제본은 하나의 '합계'로 묶인다. 같은 일을 `ROLLUP` 으로도 할 수 있다.\n\n## UNION ALL로 M:M 관계 처리\n상품별 계획과 실적처럼 한쪽에만 있는 데이터가 있고 상품당 여러 건인 두 집합을 상품코드로 바로 조인하면, 행이 곱해져 합계가 부풀려진다. 두 집합을 UNION ALL로 이어 붙인 뒤 GROUP BY하면 조인 없이 정확한 합계를 얻고, Full Outer 조인도 대신할 수 있다.\n\n```\nSELECT 상품코드, SUM(계획) AS 계획, SUM(실적) AS 실적\nFROM  (SELECT 상품코드, 수량 AS 계획, 0 AS 실적 FROM 판매계획\n       UNION ALL\n       SELECT 상품코드, 0, 수량 FROM 판매실적)\nGROUP BY 상품코드\n```\n\n## 윈도우 함수로 반복 스캔 제거\n자기 자신과 다시 조인하거나 서브쿼리로 같은 테이블을 또 읽는 SQL은 윈도우 함수로 바꿀 수 있다.\n\n| 목적 | 윈도우 함수 |\n|---|---|\n| 그룹의 최댓값인 행을 모두 찾기 (동점 포함) | `MAX(값) OVER(PARTITION BY 그룹)` 과 비교, 또는 `RANK() = 1` |\n| 그룹에서 한 행만 고르기 | `ROW_NUMBER() = 1` |\n| 누적 합계 | `SUM(값) OVER(PARTITION BY 그룹 ORDER BY 순번)` |\n| 이전·다음 행의 값 | `LAG`, `LEAD` |\n\n원래 SQL이 동점을 모두 출력하는데 ROW_NUMBER로 바꾸면 결과 건수가 달라진다.\n\n## WITH 구문\n| 방식 | 동작 | 적합한 경우 |\n|---|---|---|\n| Materialize | 결과를 임시 테이블에 저장하고 참조할 때마다 재사용한다 | 읽는 양은 많고 결과는 적은 집합을 두 번 이상 참조 |\n| Inline | 참조한 곳마다 원래 SQL을 풀어 넣어 수행한다 | 한 번만 참조하거나, 결과가 너무 커서 저장 부담이 클 때 |\n\nOracle은 두 방식 가운데 하나로 처리한다. 집계한 결과가 작을수록 Materialize의 효과가 크다.",
   "keyPoints": [
    "조건만 다른 집계는 집계 함수 안에 CASE를 넣어 테이블을 한 번만 읽도록 바꾼다.",
    "COUNT(CASE WHEN 조건 THEN 1 ELSE 0 END)는 조건과 관계없이 모든 행을 센다.",
    "M:M 관계의 두 집합은 바로 조인하면 합계가 부풀려지므로 UNION ALL로 이은 뒤 GROUP BY한다.",
    "동점을 모두 출력하던 SQL을 ROW_NUMBER로 바꾸면 결과가 달라지므로 RANK나 MAX() OVER()를 쓴다.",
    "WITH 구문의 Materialize 방식은 결과를 임시 테이블에 저장해 재사용하고, Inline 방식은 참조할 때마다 다시 수행한다."
   ],
   "sources": [
    {
     "title": "Oracle SQL Language Reference 19c - SELECT",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/SELECT.html"
    },
    {
     "title": "Oracle SQL Tuning Guide 19c - Query Transformations",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/tgsql/query-transformations.html"
    }
   ]
  },
  {
   "id": "qp3-u07-c01",
   "summary": "Lock은 여러 트랜잭션이 같은 데이터를 동시에 바꿀 때 일관성을 지키는 장치이다. 공유·배타 Lock의 호환성, 블로킹과 교착상태, SQL Server의 Lock 종류, Oracle의 TX·TM Lock 호환성 표가 출제된다.",
   "body": "## 공유 Lock과 배타 Lock\n| 구분 | 언제 | 호환성 |\n|---|---|---|\n| 공유(Shared, S) | 데이터를 읽을 때 | 다른 공유 Lock과 함께 걸 수 있다 |\n| 배타(Exclusive, X) | 데이터를 변경할 때 | 어떤 Lock과도 함께 걸 수 없다 |\n\n호환되지 않는 Lock이 걸려 있어 뒤 세션이 기다리는 상태를 **블로킹(Blocking)** 이라 한다. 앞 트랜잭션이 커밋하거나 롤백하면 풀린다. 트랜잭션을 짧게 하고, 튜닝으로 SQL 수행 시간을 줄이며, 같은 데이터를 바꾸는 작업이 몰리지 않게 설계해 줄인다.\n\n**교착상태(Deadlock)** 는 두 세션이 서로 상대가 가진 Lock을 기다려, 둘 다 진행하지 못하는 상태다. 여러 테이블이나 행을 **같은 순서로** 갱신하면 줄일 수 있다. Oracle은 교착상태를 스스로 감지해 한쪽의 **문장 하나만** 롤백하고 ORA-00060 오류를 낸다. 트랜잭션 전체가 끝난 것이 아니므로 애플리케이션이 롤백 여부를 정해야 한다.\n\n## SQL Server의 Lock\n| 종류 | 용도 |\n|---|---|\n| 갱신(Update, U) | 변경할 행을 찾는 동안 건다. S와는 호환되지만 U끼리는 호환되지 않아, 두 세션이 S를 잡고 서로 X로 바꾸려다 생기는 교착상태를 막는다 |\n| 의도(Intent: IS, IX, SIX) | 하위 단위(행·페이지)에 Lock을 걸기 전에 상위 단위(테이블)에 미리 표시한다 |\n| 스키마(Sch-S, Sch-M) | SQL 컴파일 중에는 Sch-S, 테이블 구조를 바꿀 때는 Sch-M |\n| Bulk Update(BU) | 대량 적재할 때. 여러 적재 작업은 동시에 할 수 있다 |\n\n**Lock 에스컬레이션**은 행·페이지 단위 Lock이 너무 많아지면 테이블 단위 Lock으로 바꾸는 것이다. 관리 부담은 줄지만 동시성이 떨어진다. Oracle은 행 Lock 정보를 데이터 블록에 저장하므로 에스컬레이션이 일어나지 않는다.\n\n## Oracle의 TX Lock과 TM Lock\n- **TX Lock (행 Lock)**: INSERT, UPDATE, DELETE, MERGE, SELECT FOR UPDATE가 행에 건다. 항상 배타 모드이며 커밋이나 롤백할 때 풀린다.\n- **TM Lock (테이블 Lock)**: DML을 하는 동안 다른 세션이 테이블 구조를 바꾸지 못하게 건다. 일반 DML은 **RX** 모드다.\n- 일반 SELECT는 행에도 테이블에도 Lock을 걸지 않으므로, 변경 중인 행도 기다리지 않고 읽는다.\n\n다른 세션이 아래 모드를 가지고 있을 때 요청이 허용되는지(O) 나타낸 표이다.\n\n| 보유 \\ 요청 | RS | RX | S | SRX | X |\n|---|---|---|---|---|---|\n| RS | O | O | O | O | |\n| RX | O | O | | | |\n| S | O | | O | | |\n| SRX | O | | | | |\n| X | | | | | |\n\nRX끼리는 호환되므로 같은 테이블의 서로 다른 행은 동시에 바꿀 수 있다. Direct Path Insert와 병렬 DML은 X 모드라서 다른 DML을 막는다.\n\n## 인덱스·제약과 경합\n- **Unique 인덱스**: 두 세션이 같은 키 값을 INSERT하면 뒤 세션은 앞 트랜잭션이 끝나기를 기다린다. 앞 세션이 커밋하면 뒤 세션은 중복 오류(ORA-00001), 롤백하면 정상 입력된다.\n- **외래키 인덱스**: 외래키 칼럼에 인덱스가 없으면 부모의 키를 지우거나 바꿀 때 자식 테이블 전체에 Lock이 걸린다. 부모를 삭제하거나 키를 바꾸는 일이 있다면 외래키에 인덱스를 만든다.",
   "keyPoints": [
    "공유 Lock끼리는 호환되고, 배타 Lock은 어떤 Lock과도 호환되지 않는다.",
    "교착상태는 두 세션이 서로 상대의 Lock을 기다리는 상태이며, 자원을 같은 순서로 갱신하면 줄일 수 있다.",
    "SQL Server의 갱신(U) Lock은 공유 Lock과는 호환되지만 갱신 Lock끼리는 호환되지 않아 교착상태를 막는다.",
    "Oracle의 일반 DML은 테이블에 RX 모드 TM Lock을 걸며, RX끼리는 호환된다.",
    "Oracle은 일반 SELECT에 Lock을 걸지 않고, Lock 에스컬레이션도 일어나지 않는다.",
    "외래키 칼럼에 인덱스가 없으면 부모 키를 삭제하거나 변경할 때 자식 테이블 전체에 Lock이 걸린다."
   ],
   "sources": [
    {
     "title": "Oracle SQL Language Reference 19c - Automatic Locks in DML Operations",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Automatic-Locks-in-DML-Operations.html"
    },
    {
     "title": "Oracle Database Concepts 19c - Data Concurrency and Consistency",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/cncpt/data-concurrency-and-consistency.html"
    },
    {
     "title": "Microsoft Learn - SQL Server Transaction Locking and Row Versioning Guide",
     "url": "https://learn.microsoft.com/en-us/sql/relational-databases/sql-server-transaction-locking-and-row-versioning-guide"
    }
   ]
  },
  {
   "id": "qp3-u07-c02",
   "summary": "트랜잭션은 함께 성공하거나 함께 취소되어야 하는 작업 단위이다. 격리성 수준이 낮을 때 생기는 세 가지 현상, ANSI 격리성 수준 4단계, Oracle과 SQL Server의 차이를 두 세션의 시간 순서표로 묻는다.",
   "body": "## 트랜잭션의 특징 ACID\n| 특징 | 의미 |\n|---|---|\n| 원자성(Atomicity) | 모두 반영되거나 모두 취소된다 |\n| 일관성(Consistency) | 실행 전후에 데이터베이스가 모순 없는 상태를 유지한다 |\n| 격리성(Isolation) | 실행 중인 트랜잭션의 중간 결과에 다른 트랜잭션이 접근할 수 없다 |\n| 영속성(Durability) | 커밋한 결과는 영구히 남는다 |\n\n격리성을 높이면 데이터 일관성은 좋아지지만 동시에 처리할 수 있는 작업은 줄어든다. 그래서 수준을 나누어 고르게 한다.\n\n## 격리성이 낮을 때 생기는 현상\n| 현상 | 설명 |\n|---|---|\n| Dirty Read | 다른 트랜잭션이 **커밋하지 않은** 변경을 읽는다. 그 트랜잭션이 롤백하면 없던 값을 읽은 셈이 된다 |\n| Non-Repeatable Read | 한 트랜잭션에서 같은 행을 두 번 읽는 사이에 다른 트랜잭션이 **수정·삭제**하고 커밋해 결과가 달라진다 |\n| Phantom Read | 같은 조건으로 두 번 읽는 사이에 다른 트랜잭션이 **새 행을 입력**하고 커밋해 없던 행이 나타난다 |\n\n## ANSI 격리성 수준 4단계\n| 수준 | Dirty Read | Non-Repeatable Read | Phantom Read |\n|---|---|---|---|\n| Read Uncommitted | 발생 | 발생 | 발생 |\n| Read Committed | 방지 | 발생 | 발생 |\n| Repeatable Read | 방지 | 방지 | 발생 |\n| Serializable | 방지 | 방지 | 방지 |\n\n## Oracle과 SQL Server의 차이\n| 구분 | Oracle | SQL Server |\n|---|---|---|\n| 기본값 | Read Committed | Read Committed |\n| 지원 수준 | Read Committed, Serializable, Read Only | ANSI 4단계 모두와 Snapshot |\n| 읽기 방식 | Undo로 과거 시점의 값을 만들어 읽는다. Lock을 쓰지 않는다 | 기본 설정에서는 공유 Lock을 걸고 읽는다 |\n| 변경 중인 행 조회 | 기다리지 않고 변경 전 값을 읽는다 | 기본 설정에서는 변경한 트랜잭션이 끝날 때까지 기다린다 |\n\n- Oracle은 Read Uncommitted를 지원하지 않으므로 Dirty Read가 일어나지 않는다.\n- SQL Server도 READ_COMMITTED_SNAPSHOT 옵션을 켜면 행 버전을 이용해 기다리지 않고 읽는다.\n\n격리성 수준은 다음과 같이 바꾼다.\n```\nSET TRANSACTION ISOLATION LEVEL SERIALIZABLE;\n```\n\n## Oracle의 두 수준 비교\n| 구분 | Read Committed | Serializable |\n|---|---|---|\n| 읽는 시점 | **문장**이 시작된 시점까지 커밋된 값 | **트랜잭션**이 시작된 시점까지 커밋된 값 |\n| 자기 트랜잭션의 변경 | 보인다 | 보인다 |\n| 남이 바꾸고 커밋한 행을 갱신 | 가능 | 내 트랜잭션 시작 뒤에 커밋된 행이면 ORA-08177 오류 |\n\nRead Only 모드는 트랜잭션 시작 시점의 값만 읽으며 변경은 할 수 없다.\n\n## 시간 순서표를 푸는 방법\n1. 조회 문장이 시작된 시각을 표시한다.\n2. 수준이 Read Committed면 그 시각, Serializable이면 트랜잭션 시작 시각을 기준으로 삼는다.\n3. 기준 시각보다 **먼저 커밋된** 변경만 반영한다. 자기 변경은 항상 반영한다.",
   "keyPoints": [
    "Dirty Read는 커밋되지 않은 변경을 읽는 것, Non-Repeatable Read는 수정·삭제 때문에, Phantom Read는 입력 때문에 두 번 읽은 결과가 달라지는 것이다.",
    "Read Committed는 Dirty Read만 막고, Repeatable Read는 Non-Repeatable Read까지, Serializable은 Phantom Read까지 막는다.",
    "Oracle과 SQL Server의 기본 격리성 수준은 모두 Read Committed이다.",
    "Oracle의 Read Committed는 문장 시작 시점, Serializable은 트랜잭션 시작 시점을 기준으로 읽는다.",
    "Oracle의 Serializable 트랜잭션이 자기 시작 뒤에 다른 트랜잭션이 바꾸고 커밋한 행을 갱신하면 ORA-08177 오류가 난다."
   ],
   "sources": [
    {
     "title": "Oracle Database Concepts 19c - Data Concurrency and Consistency",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/cncpt/data-concurrency-and-consistency.html"
    },
    {
     "title": "Microsoft Learn - SET TRANSACTION ISOLATION LEVEL (Transact-SQL)",
     "url": "https://learn.microsoft.com/en-us/sql/t-sql/statements/set-transaction-isolation-level-transact-sql"
    },
    {
     "title": "Microsoft Learn - SQL Server Transaction Locking and Row Versioning Guide",
     "url": "https://learn.microsoft.com/en-us/sql/relational-databases/sql-server-transaction-locking-and-row-versioning-guide"
    }
   ]
  },
  {
   "id": "qp3-u07-c03",
   "summary": "동시성과 일관성은 서로 상충하며, 비관적·낙관적 동시성 제어와 다중버전 동시성 제어(MVCC)로 균형을 잡는다. SCN, Consistent·Current 모드, Snapshot too old, 채번 방식이 출제된다.",
   "body": "## 비관적·낙관적 동시성 제어\n동시성(동시에 처리하는 능력)을 높이면 일관성을 지키기 어렵고, 일관성을 높이면 동시성이 떨어진다.\n\n| 구분 | 비관적(Pessimistic) | 낙관적(Optimistic) |\n|---|---|---|\n| 가정 | 다른 사용자가 같은 데이터를 수정할 것이다 | 같은 데이터를 수정하지 않을 것이다 |\n| 방법 | 읽을 때 Lock을 건다 (`SELECT ... FOR UPDATE`) | Lock 없이 읽고, 수정할 때 값이 바뀌었는지 확인한다 |\n| 단점 | Lock을 오래 잡으면 동시성이 나빠진다 | 충돌하면 처음부터 다시 처리해야 한다 |\n\nFOR UPDATE의 옵션은 다음과 같다.\n\n| 옵션 | 잠긴 행을 만났을 때 |\n|---|---|\n| (없음) | 풀릴 때까지 기다린다 |\n| `NOWAIT` | 기다리지 않고 바로 오류를 낸다 |\n| `WAIT 3` | 3초까지 기다리고, 안 되면 오류를 낸다 |\n| `SKIP LOCKED` | 잠긴 행은 건너뛰고 나머지를 잠근다. 작업 큐 처리에 알맞다 |\n\n낙관적 제어는 읽을 때 변경일시를 함께 저장해 두었다가 비교한다.\n```\nUPDATE 고객 SET 등급 = :grade, 변경일시 = SYSTIMESTAMP\nWHERE  고객번호 = :no\nAND    변경일시 = :old_ts\n```\n갱신된 행이 0건이면 그 사이에 다른 사용자가 수정한 것이므로 다시 조회하게 한다. 이 확인을 빠뜨리면 먼저 한 수정이 사라지는 **Lost Update**가 생긴다.\n\n## 다중버전 동시성 제어 (MVCC)\nOracle은 데이터를 바꿀 때 이전 값을 Undo에 남긴다. 조회하다가 쿼리 시작 뒤에 바뀐 블록을 만나면, Undo로 쿼리 시작 시점의 블록(CR 복사본)을 만들어 읽는다. 시점은 커밋마다 늘어나는 번호인 **SCN**으로 판단한다. 그래서 읽는 작업과 쓰는 작업이 서로 막지 않는다.\n\n| 모드 | 읽는 시점 | 쓰이는 곳 |\n|---|---|---|\n| Consistent 모드 | 쿼리가 시작된 시점 | SELECT, DML의 대상 행 찾기 |\n| Current 모드 | 지금 이 순간의 최신 값 | DML로 블록을 실제 변경할 때 |\n\n| 읽기 일관성 | 기준 | 얻는 방법 (Oracle) |\n|---|---|---|\n| 문장 수준 | 쿼리 시작 시점 | 기본 동작 (Read Committed) |\n| 트랜잭션 수준 | 트랜잭션 시작 시점 | Serializable 또는 Read Only로 바꾼다 |\n\n기본 설정에서는 문장마다 기준 시점이 다르므로, 한 트랜잭션의 두 SELECT가 서로 다른 시점의 값을 읽을 수 있다.\n\n## Snapshot too old (ORA-01555)\n과거 시점의 블록을 만들 Undo가 이미 덮어써져 읽을 수 없을 때 나는 오류다.\n\n- 원인: 쿼리가 오래 걸린다, 그동안 변경과 커밋이 많다, 커서를 열어 둔 채 루프에서 커밋한다.\n- 대책: 쿼리를 튜닝해 시간을 줄인다, Undo 공간과 보존 시간을 늘린다, 루프 안의 잦은 커밋을 줄인다, 큰 작업은 변경이 적은 시간에 한다.\n\nSQL Server의 **Snapshot 격리**도 행 버전을 이용해 트랜잭션 시작 시점의 값을 Lock 없이 읽는다. 데이터베이스 옵션 ALLOW_SNAPSHOT_ISOLATION을 켜야 쓸 수 있다.\n\n## 채번 방식과 동시성\n| 방식 | 장점 | 단점 |\n|---|---|---|\n| 시퀀스 | 동시성이 가장 좋다 | 롤백 등으로 번호가 빌 수 있다. 구분별로 1부터 매기기 어렵다 |\n| MAX + 1 조회 | 별도 객체가 필요 없다 | 동시에 입력하면 중복 오류가 나므로 재시도가 필요하다. MAX를 찾을 인덱스도 있어야 한다 |\n| 채번 테이블 | 구분별로 빈 번호 없이 매길 수 있다 | 채번 행의 Lock을 커밋할 때까지 잡아 경합이 심하다 |",
   "keyPoints": [
    "비관적 동시성 제어는 읽을 때 FOR UPDATE로 Lock을 걸고, 낙관적 동시성 제어는 수정할 때 값이 바뀌었는지 확인한다.",
    "NOWAIT는 바로 오류를 내고, WAIT n은 n초까지 기다리며, SKIP LOCKED는 잠긴 행을 건너뛴다.",
    "Oracle은 Undo로 쿼리 시작 시점의 블록을 만들어 읽으므로 읽기와 쓰기가 서로 막지 않는다.",
    "SELECT는 Consistent 모드로 읽고, DML이 블록을 실제로 변경할 때는 Current 모드로 읽는다.",
    "Snapshot too old는 필요한 Undo가 덮어써졌을 때 나며, 긴 쿼리와 잦은 커밋이 대표적인 원인이다.",
    "시퀀스는 동시성이 가장 좋지만 빈 번호가 생길 수 있다."
   ],
   "sources": [
    {
     "title": "Oracle Database Concepts 19c - Data Concurrency and Consistency",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/cncpt/data-concurrency-and-consistency.html"
    },
    {
     "title": "Oracle SQL Language Reference 19c - SELECT",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/SELECT.html"
    },
    {
     "title": "Oracle SQL Language Reference 19c - CREATE SEQUENCE",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/CREATE-SEQUENCE.html"
    }
   ]
  },
  {
   "id": "qp3-u08-c01",
   "summary": "실기의 SQL 튜닝 영역은 느린 SQL과 실행계획을 분석해 힌트를 포함한 SQL을 쓰게 한다. 병목 단계를 찾고, 인덱스를 설계하고, 실행계획을 고정하는 힌트를 정확히 쓰는 순서를 연습한다.",
   "body": "## 출제 유형\n공식 안내에 따르면 실기의 SQL 튜닝 영역은 다음 가운데 하나로 출제된다.\n\n1. 성능이 떨어진 SQL과 실행계획을 분석해 최적의 SQL을 작성한다.\n2. 요구 사항과 최적의 실행계획을 보고, 둘 다 만족하는 SQL을 작성한다.\n3. 요구 사항과 데이터 모델을 보고 최적의 SQL을 작성한다.\n\n답에는 힌트를 포함해야 하고, 인덱스 설계를 요구하기도 한다.\n\n## 진단 순서\n1. 트레이스에서 블록 I/O(cr)가 크게 늘어나는 단계를 찾는다. 부모의 cr에는 자식의 cr이 포함되므로 **차이**를 본다.\n2. 그 단계에서 읽은 행 수와 남은 행 수를 비교한다.\n\n| 보이는 모습 | 원인 | 대책 |\n|---|---|---|\n| 인덱스 단계는 행이 많은데 테이블 단계에서 대부분 버려진다 | 테이블에서 필터 처리 | 필터 칼럼을 인덱스에 추가 |\n| 인덱스 단계의 cr이 결과 행 수에 비해 크다 | 인덱스 스캔 범위가 넓다 | 등치 조건 칼럼을 앞으로 옮김 |\n| NL 조인의 Inner 쪽 반복 횟수가 매우 많다 | 드라이빙 집합이 크다 | 조인 순서 변경이나 해시 조인 |\n| 집계한 뒤 대부분 버려진다 | 뷰를 먼저 모두 집계 | 조인 조건 Pushdown이나 먼저 필터링 |\n\n예를 들어 아래에서 인덱스는 10,000건을 60블록으로 찾았지만, 테이블에서 10,000블록을 더 읽고 120건만 남겼다. 테이블 필터 조건 칼럼을 인덱스에 넣으면 테이블 액세스가 120번 안팎으로 줄어든다.\n```\nRows    Row Source Operation\n------  ------------------------------------------\n   120  TABLE ACCESS BY INDEX ROWID 주문 (cr=10060)\n 10000   INDEX RANGE SCAN 주문_X1 (cr=60)\n```\n\n## 실행계획을 고정하는 힌트\n| 목적 | 힌트 | 주의 |\n|---|---|---|\n| 조인 순서 | `LEADING(A B)` | 별칭을 쓴 테이블은 **별칭**으로 적는다 |\n| NL 조인 | `USE_NL(B)` | 괄호 안은 나중에 조인되는(Inner) 테이블 |\n| 해시 조인 | `USE_HASH(B)` | Build 쪽을 바꾸려면 `SWAP_JOIN_INPUTS` |\n| 인덱스 사용 | `INDEX(B 주문_X1)` | 테이블 별칭과 인덱스 이름을 띄어 쓴다 |\n| 뷰 머징 방지 | `NO_MERGE(V)` | 반대는 `MERGE(V)` |\n| 조인 조건 Pushdown | `PUSH_PRED(V)` | 뷰가 머징되지 않아야 하므로 `NO_MERGE(V)` 와 함께 쓴다 |\n| 서브쿼리 풀기 | `UNNEST` | 서브쿼리 안에 적는다. 반대는 `NO_UNNEST` |\n\n실행계획의 `VIEW PUSHED PREDICATE` 는 조인 조건이 뷰 안으로 들어갔다는 표시다.\n\n**상충하는 힌트**를 함께 쓰면 감점된다. 대표적인 예는 NL 조인을 하려고 `USE_NL(B)` 를 쓰면서 Inner 테이블에 `FULL(B)` 를 지정하는 것이다. 이러면 바깥 행마다 B를 전부 읽는다.\n\n## 조건과 조인을 쓸 때의 주의점\n- 선택(optional) 관계에서 Inner 조인을 쓰면 짝이 없는 행이 사라진다. Outer 조인을 쓰고, Inner 쪽 테이블의 조건은 **ON 절**(Oracle 문법이면 `(+)`)에 둔다. WHERE에 쓰면 Inner 조인과 같아진다.\n- DATE 칼럼은 DATE 값과 비교한다. 문자 리터럴 대신 `TO_DATE` 를 쓰고, 칼럼은 가공하지 않는다.\n\n```\n-- 2026년 12월 전체\nWHERE 주문일시 >= TO_DATE('20261201', 'YYYYMMDD')\nAND   주문일시 <  TO_DATE('20270101', 'YYYYMMDD')\n```\n끝을 `<= 12월 31일 0시` 로 잡으면 31일 낮의 주문이 빠진다.",
   "keyPoints": [
    "트레이스에서는 부모와 자식의 cr 차이를 보고 블록 I/O가 몰린 단계를 찾는다.",
    "인덱스에서 찾은 행이 테이블에서 대부분 버려지면 필터 조건 칼럼을 인덱스에 추가한다.",
    "USE_NL과 USE_HASH의 괄호에는 나중에 조인되는 테이블의 별칭을 적고, 순서는 LEADING으로 지정한다.",
    "USE_NL(B)와 FULL(B)를 함께 쓰는 것처럼 상충하는 힌트는 감점 요소이다.",
    "선택 관계에서는 Outer 조인을 쓰고, Inner 쪽 테이블의 조건은 ON 절에 둔다.",
    "DATE 칼럼은 가공하지 않고 TO_DATE로 만든 DATE 값과 비교한다."
   ],
   "sources": [
    {
     "title": "한국데이터산업진흥원 데이터자격검정 - SQLP 실기 출제 방향과 답안 작성 유의 사항",
     "url": "https://www.dataq.or.kr/www/sub/a_03.do"
    },
    {
     "title": "Oracle SQL Language Reference 19c - Comments (Hints)",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Comments.html"
    },
    {
     "title": "Oracle SQL Tuning Guide 19c - Query Transformations",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/tgsql/query-transformations.html"
    }
   ]
  },
  {
   "id": "qp3-u08-c02",
   "summary": "실기의 트러블슈팅 영역은 느린 애플리케이션을 고쳐 쓰거나, 성능 문제의 원인과 개선 방안을 제시하게 한다. 증상과 원인·대책을 짝짓고, 루프·페이징·옵션 조건 SQL을 표준 형태로 다시 쓰는 연습이 필요하다.",
   "body": "## 증상에서 원인과 대책 찾기\n| 증상 | 원인 | 대책 |\n|---|---|---|\n| 조건값만 다른 SQL이 수없이 많고, 하드 파싱과 라이브러리 캐시 경합이 크다 | 리터럴 SQL | 바인드 변수 사용 |\n| `enq: TX - row lock contention` 대기가 길다 | 같은 행을 바꾸는 트랜잭션이 몰리거나, Lock을 잡은 채 오래 걸린다 | 트랜잭션을 짧게 하고, Lock을 거는 작업을 커밋 직전으로 옮긴다 |\n| Fetch Call이 많고 한 번에 가져오는 행이 적다 | ArraySize가 작거나 전체 행을 전송한다 | ArraySize 확대, 페이지 처리 |\n| Execute Call이 수만 번인 짧은 SQL | 루프에서 건별 처리 | One SQL, Array Processing |\n| `log file sync` 대기가 많다 | 건마다 커밋 | 업무 단위로 묶어 커밋 |\n| CPU 사용보다 `db file sequential read` 대기가 길다 | 랜덤 액세스가 많다 | 인덱스 칼럼 추가, 조인 방식 변경 |\n\n## 루프를 One SQL로\n루프 안의 IF 분기는 **CASE**로, 루프 안의 누적은 **GROUP BY와 집계 함수**로, 루프 안의 단건 조회는 **조인**으로 바꾼다.\n\n| 절차형 코드 | One SQL |\n|---|---|\n| 커서를 읽어 IF로 나누어 더하기 | `SUM(CASE WHEN ... THEN ... ELSE 0 END)` |\n| 루프 안에서 코드명 조회 | 조인. 없을 수 있으면 Outer 조인 |\n| 있으면 UPDATE, 없으면 INSERT | `MERGE` |\n\n바꾼 뒤 결과가 같은지 확인한다. 루프 안의 조회가 실패했을 때 원래 코드가 그 행을 건너뛰었는지, NULL로 입력했는지에 따라 Inner 조인과 Outer 조인이 갈린다.\n\n## 자주 완성하는 SQL 세 가지\n**페이징**: 정렬한 뷰 바깥에서 `ROWNUM <= :page * 20` 으로 멈추고, 그 바깥에서 시작 번호로 거른다. 정렬 순서가 항상 같도록 ORDER BY 끝에 PK를 붙인다.\n\n**최종 이력**: 이력의 PK 순서를 거꾸로 정렬한 뷰에서 `ROWNUM <= 1`.\n\n**옵션 조건**: 조건이 입력될 때와 안 될 때를 나누어 각각 알맞은 인덱스를 쓰게 한다.\n```\nSELECT * FROM 주문\nWHERE  :cust IS NULL\nAND    주문일자 BETWEEN :d1 AND :d2\nUNION ALL\nSELECT * FROM 주문\nWHERE  :cust IS NOT NULL\nAND    고객번호 = :cust\nAND    주문일자 BETWEEN :d1 AND :d2\n```\n두 분기 가운데 하나만 실제로 수행된다. `고객번호 = NVL(:cust, 고객번호)` 로 쓰면 고객번호가 NULL인 행은 `NULL = NULL` 이 되어, 조건을 입력하지 않았을 때도 결과에서 빠진다. NULL을 허용하는 칼럼에는 쓰지 않는다.\n\n## 답안 작성 시 감점 요소\n공식 안내에 나온 예를 정리하면 다음과 같다.\n\n- 제시된 조회 기준을 쓰지 않거나, 병렬 쿼리를 고려하지 않는다는 제약이 있는데 PARALLEL 힌트를 쓴다.\n- 선택 관계인데 Inner 조인을 쓴다.\n- DATE 타입 칼럼에 문자 리터럴 조건을 쓴다.\n- 액세스 조건이나 인라인 뷰처럼 요구 사항과 실행계획에 나온 주요 요소를 생략한다.\n- 부정확한 힌트나 서로 상충하는 힌트를 쓴다.\n\n> 답안을 낸 뒤에는 제약 사항 → 관계의 선택성 → 데이터 타입 → 인덱스 이름 → 힌트 별칭 순으로 다시 확인한다.",
   "keyPoints": [
    "리터럴 SQL로 인한 하드 파싱은 바인드 변수로, 작은 ArraySize로 인한 과다 Fetch Call은 ArraySize 확대와 페이지 처리로 해결한다.",
    "행 Lock 경합은 트랜잭션을 짧게 하고 Lock을 거는 작업을 커밋 직전으로 옮겨 줄인다.",
    "루프의 IF 분기는 CASE로, 누적은 GROUP BY와 집계 함수로, 단건 조회는 조인으로 바꾼다.",
    "칼럼 = NVL(:변수, 칼럼) 방식은 칼럼이 NULL인 행을 빠뜨리므로 NULL 허용 칼럼에 쓰지 않는다.",
    "병렬 처리 금지 같은 제약 사항을 어기거나 주요 조건을 생략하면 감점된다."
   ],
   "sources": [
    {
     "title": "한국데이터산업진흥원 데이터자격검정 - SQLP 실기 출제 방향과 답안 작성 유의 사항",
     "url": "https://www.dataq.or.kr/www/sub/a_03.do"
    },
    {
     "title": "Oracle Database Performance Tuning Guide 19c - Instance Tuning Using Performance Views",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/tgdba/instance-tuning-using-performance-views.html"
    },
    {
     "title": "Oracle SQL Language Reference 19c - ROWNUM Pseudocolumn",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/ROWNUM-Pseudocolumn.html"
    }
   ]
  }
 ],
 "questions": [
  {
   "id": "qp3-u06-c02-q1",
   "conceptId": "qp3-u06-c02",
   "type": "mc",
   "stem": "다음 SQL에서 ORDER BY를 위한 소트 연산을 생략할 수 있는 인덱스 구성은? (거래일시는 NOT NULL)",
   "code": "SELECT 거래일시, 거래수량, 거래가격\nFROM   거래\nWHERE  종목코드 = :code\nAND    거래수량 >= 100\nORDER BY 거래일시",
   "choices": [
    "(종목코드, 거래수량, 거래일시)",
    "(거래수량, 종목코드, 거래일시)",
    "(종목코드, 거래일시, 거래수량)",
    "(종목코드, 거래수량)"
   ],
   "answer": 2,
   "explanation": "등치 조건인 종목코드 바로 뒤에 정렬 칼럼인 거래일시가 오면, 종목코드가 같은 구간 안에서 거래일시 순으로 읽을 수 있어 소트가 필요 없다. 범위 조건인 거래수량이 거래일시보다 앞에 오면 거래수량 순으로 먼저 정렬되어 거래일시 순서가 끊긴다. (종목코드, 거래수량)에는 정렬 칼럼이 아예 없다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u06-c02-q2",
   "conceptId": "qp3-u06-c02",
   "type": "mc",
   "stem": "다음 실행계획에 대한 설명으로 가장 적절한 것은?",
   "code": "SELECT * FROM (SELECT * FROM 주문 ORDER BY 주문금액 DESC)\nWHERE  ROWNUM <= 10\n\n------------------------------------------\n| Id | Operation                | Name |\n------------------------------------------\n|  0 | SELECT STATEMENT         |      |\n|* 1 |  COUNT STOPKEY           |      |\n|  2 |   VIEW                   |      |\n|* 3 |    SORT ORDER BY STOPKEY |      |\n|  4 |     TABLE ACCESS FULL    | 주문 |\n------------------------------------------\n   1 - filter(ROWNUM<=10)\n   3 - filter(ROWNUM<=10)",
   "choices": [
    "주문 테이블을 모두 읽지만, 소트 영역에는 상위 10건만 유지하며 정렬한다",
    "주문 테이블에서 10건을 읽은 뒤 멈추고, 그 10건을 정렬한다",
    "인덱스 순서를 이용하므로 소트 영역을 쓰지 않는다",
    "주문 전체를 정렬한 결과를 모두 저장한 다음 앞의 10건을 읽는다"
   ],
   "answer": 0,
   "explanation": "SORT ORDER BY STOPKEY는 Top N 소트다. 가장 큰 10건을 찾으려면 테이블은 끝까지 읽어야 하지만, 상위 10건만 유지하며 비교하므로 전체를 정렬해 저장할 필요가 없다. 인덱스로 소트를 생략했다면 SORT 단계 자체가 나타나지 않는다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u06-c02-q3",
   "conceptId": "qp3-u06-c02",
   "type": "short",
   "stem": "한 페이지에 10건씩 보여 주는 화면에서 3페이지를 조회한다. 빈칸 ㉠, ㉡에 들어갈 숫자를 쓰시오.",
   "code": "SELECT *\nFROM  (SELECT ROWNUM NO, A.*\n       FROM  (SELECT 게시글번호, 제목, 등록일시\n              FROM   게시글\n              ORDER BY 등록일시 DESC, 게시글번호 DESC) A\n       WHERE  ROWNUM <= ( ㉠ ))\nWHERE  NO >= ( ㉡ )",
   "labels": [
    "㉠",
    "㉡"
   ],
   "answers": [
    [
     "30"
    ],
    [
     "21"
    ]
   ],
   "explanation": "끝 번호는 페이지 × 10 = 3 × 10 = 30이고, 시작 번호는 (페이지 - 1) × 10 + 1 = 21이다. 가운데에서 ROWNUM <= 30으로 30건까지만 읽고, 바깥에서 21번부터 걸러 21~30번의 10건을 출력한다.",
   "difficulty": 1
  },
  {
   "id": "qp3-u06-c02-q4",
   "conceptId": "qp3-u06-c02",
   "type": "mc",
   "stem": "게시글에 (게시판코드, 등록일시, 게시글번호) 인덱스가 있다. 다음 두 페이징 SQL을 비교한 설명으로 가장 적절한 것은?",
   "code": "(가)\nSELECT * FROM (\n  SELECT ROWNUM NO, A.* FROM (\n    SELECT * FROM 게시글 WHERE 게시판코드 = :bd\n    ORDER BY 등록일시, 게시글번호) A\n  WHERE ROWNUM <= 20)\nWHERE NO >= 11\n\n(나)\nSELECT * FROM (\n  SELECT ROWNUM NO, A.* FROM (\n    SELECT * FROM 게시글 WHERE 게시판코드 = :bd\n    ORDER BY 등록일시, 게시글번호) A)\nWHERE NO BETWEEN 11 AND 20",
   "choices": [
    "결과는 같고, 둘 다 COUNT STOPKEY가 작동해 20건만 읽는다",
    "(나)는 ROWNUM이 1부터 시작하지 못해 결과가 0건이다",
    "(가)는 ROWNUM이 정렬 전에 부여되어 결과가 잘못된다",
    "결과는 같지만, (나)는 COUNT STOPKEY가 작동하지 않아 해당 게시판의 글을 끝까지 읽는다"
   ],
   "answer": 3,
   "explanation": "(가)는 ROWNUM <= 20 조건이 정렬된 뷰 바로 바깥에 있어 인덱스 순서로 20건을 읽으면 멈춘다. (나)의 NO는 인라인 뷰에서 이미 확정된 값이므로 BETWEEN으로 걸러도 결과는 11~20번으로 맞지만, 멈출 조건이 없어 게시판 글 전체를 읽는다. 결과가 0건이 되는 것은 같은 쿼리 블록에서 ROWNUM >= 11처럼 직접 조건을 줄 때다.",
   "difficulty": 3
  },
  {
   "id": "qp3-u06-c02-q5",
   "conceptId": "qp3-u06-c02",
   "type": "mc",
   "stem": "다음 SQL에서 혈액형 조건을 IN으로 둔 채 소트 연산을 생략하려고 한다. 가장 적절한 인덱스 구성과 이유는?",
   "code": "SELECT 고객번호, 거주지역, 혈액형, 연령\nFROM   고객\nWHERE  거주지역 = '서울'\nAND    혈액형 IN ('A', 'O')\nORDER BY 연령",
   "choices": [
    "(거주지역, 혈액형, 연령): IN-List Iterator로 풀리면 전체가 연령순으로 나온다",
    "(거주지역, 연령, 혈액형): 서울 구간을 연령순으로 읽으면서 혈액형을 필터로 거른다",
    "(혈액형, 거주지역, 연령): IN 조건이 선두이면 등치 조건과 똑같이 정렬이 유지된다",
    "(거주지역, 혈액형): 혈액형별로 모여 있으므로 연령순 정렬이 필요 없다"
   ],
   "answer": 1,
   "explanation": "혈액형을 정렬 칼럼 뒤에 두면 IN 조건은 필터로 처리되고, 거주지역이 '서울'인 구간은 연령순으로 정렬되어 있어 소트가 필요 없다. 혈액형이 연령 앞에 있으면 A형의 연령순, O형의 연령순으로 따로 나오므로 합친 결과를 다시 정렬해야 한다. 연령이 없는 인덱스로는 소트를 생략할 수 없다.",
   "difficulty": 3
  },
  {
   "id": "qp3-u06-c02-q6",
   "conceptId": "qp3-u06-c02",
   "type": "mc",
   "stem": "장비상태이력의 PK는 (장비번호, 변경일자, 변경순번)이고, 하루에 여러 번 변경될 수 있다. 장비 한 대의 최종 이력 1건을 정확하게, 가장 적은 블록만 읽고 조회하는 SQL은?",
   "choices": [
    "SELECT * FROM (SELECT * FROM 장비상태이력 WHERE 장비번호 = :no ORDER BY 변경일자 DESC, 변경순번 DESC) WHERE ROWNUM <= 1",
    "SELECT * FROM 장비상태이력 WHERE 장비번호 = :no AND ROWNUM <= 1 ORDER BY 변경일자 DESC, 변경순번 DESC",
    "SELECT * FROM 장비상태이력 WHERE 장비번호 = :no AND 변경일자 = (SELECT MAX(변경일자) FROM 장비상태이력 WHERE 장비번호 = :no)",
    "SELECT * FROM 장비상태이력 WHERE 장비번호 = :no AND 변경일자 || 변경순번 = (SELECT MAX(변경일자 || 변경순번) FROM 장비상태이력 WHERE 장비번호 = :no)"
   ],
   "answer": 0,
   "explanation": "PK 인덱스를 역순으로 읽는 인라인 뷰 바깥에서 ROWNUM <= 1로 자르면 소트 없이 한 건만 읽고 멈춘다. ROWNUM과 ORDER BY를 같은 블록에 쓰면 정렬 전에 한 건이 정해질 수 있어 최종 건이 보장되지 않는다. 변경일자의 최댓값만 비교하면 같은 날의 여러 건이 나오고, 칼럼을 결합해 가공하면 그 장비의 이력을 모두 읽어야 한다.",
   "difficulty": 3
  },
  {
   "id": "qp3-u06-c03-q1",
   "conceptId": "qp3-u06-c03",
   "type": "mc",
   "stem": "Oracle의 Direct Path Insert(`INSERT /*+ APPEND */ ... SELECT`)에 대한 설명으로 적절하지 않은 것은?",
   "choices": [
    "버퍼 캐시를 거치지 않고 데이터 파일에 직접 기록한다",
    "테이블의 기존 빈 공간을 재사용하지 않고 끝부분에 데이터를 추가한다",
    "행 단위 Lock만 사용하므로 다른 세션이 같은 테이블에 동시에 INSERT할 수 있다",
    "데이터 변경에 대한 Undo를 생성하지 않는다"
   ],
   "answer": 2,
   "explanation": "Direct Path Insert는 테이블에 배타 모드 TM Lock을 걸기 때문에 커밋할 때까지 다른 세션의 INSERT·UPDATE·DELETE가 기다린다. 그래서 트랜잭션이 많은 낮 시간에는 쓰지 않는다. 나머지는 모두 Direct Path Insert가 빠른 이유이거나 그에 따르는 특징이다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u06-c03-q2",
   "conceptId": "qp3-u06-c03",
   "type": "mc",
   "stem": "다음 데이터에 (가)와 (나)를 각각 처음 상태에서 실행했을 때, 고객 C3의 최종주문일로 옳은 것은?",
   "code": "[고객]                      [주문]\n고객번호 | 최종주문일       고객번호 | 주문일\n---------+------------      ---------+------------\nC1       | 2026-05-01       C1       | 2026-11-01\nC2       | 2026-06-01       C1       | 2026-12-01\nC3       | 2026-07-01       C2       | 2026-12-20\n\n(가)\nUPDATE 고객 C\nSET    최종주문일 = (SELECT MAX(주문일) FROM 주문 O\n                     WHERE  O.고객번호 = C.고객번호)\n\n(나)\nMERGE INTO 고객 C\nUSING (SELECT 고객번호, MAX(주문일) AS 주문일\n       FROM   주문 GROUP BY 고객번호) O\nON    (C.고객번호 = O.고객번호)\nWHEN MATCHED THEN UPDATE SET C.최종주문일 = O.주문일",
   "choices": [
    "(가) 2026-07-01, (나) 2026-07-01",
    "(가) NULL, (나) 2026-07-01",
    "(가) NULL, (나) NULL",
    "(가) 2026-07-01, (나) NULL"
   ],
   "answer": 1,
   "explanation": "(가)에는 WHERE 절이 없어 모든 고객이 갱신 대상이고, 주문이 없는 C3은 MAX가 NULL을 돌려주므로 NULL로 바뀐다. (나)는 조인에 성공한 행만 갱신하므로 C3은 원래 값 2026-07-01을 유지한다. (가)를 (나)와 같게 하려면 WHERE EXISTS로 주문이 있는 고객만 갱신해야 한다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u06-c03-q3",
   "conceptId": "qp3-u06-c03",
   "type": "short",
   "stem": "야간 배치에서 주문_이력 테이블에 1,000만 건을 Direct Path로 입력하면서 데이터에 대한 Redo도 최소화하려고 한다. 빈칸 ㉠, ㉡에 들어갈 영문 키워드를 쓰시오. (DB는 FORCE LOGGING 모드가 아니며 병렬 처리는 하지 않는다)",
   "code": "ALTER TABLE 주문_이력 ( ㉠ );\n\nINSERT /*+ ( ㉡ ) */ INTO 주문_이력\nSELECT * FROM 주문\nWHERE  주문일시 >= TO_DATE('20260101', 'YYYYMMDD')\nAND    주문일시 <  TO_DATE('20270101', 'YYYYMMDD');\n\nCOMMIT;",
   "labels": [
    "㉠",
    "㉡"
   ],
   "answers": [
    [
     "NOLOGGING"
    ],
    [
     "APPEND",
     "APPEND(주문_이력)"
    ]
   ],
   "explanation": "직렬 INSERT ... SELECT에서 Direct Path를 쓰게 하는 힌트는 APPEND이고, 데이터 Redo를 최소화하려면 테이블 속성을 NOLOGGING으로 바꾼다. NOLOGGING은 힌트로 지정할 수 없다. 작업이 끝나면 속성을 LOGGING으로 되돌리고 백업하는 것이 안전하다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u06-c03-q4",
   "conceptId": "qp3-u06-c03",
   "type": "mc",
   "stem": "부서번호는 부서의 PK이고, 사원번호는 사원의 PK이며, 사원.부서번호는 부서를 참조한다. 다음 조인 뷰에 대한 설명으로 옳은 것은? (Oracle 19c)",
   "code": "CREATE VIEW 사원부서_V AS\nSELECT E.사원번호, E.사원명, E.급여, D.부서번호, D.부서명, D.위치\nFROM   사원 E, 부서 D\nWHERE  E.부서번호 = D.부서번호;",
   "choices": [
    "부서가 키 보존 테이블이므로 UPDATE 사원부서_V SET 위치 = '서울' 은 실행할 수 있다",
    "두 테이블 모두 키 보존 테이블이므로 급여와 위치를 모두 갱신할 수 있다",
    "두 개 이상의 테이블을 조인한 뷰는 어떤 칼럼도 갱신할 수 없다",
    "사원이 키 보존 테이블이므로 UPDATE 사원부서_V SET 급여 = 급여 * 1.1 은 실행할 수 있다"
   ],
   "answer": 3,
   "explanation": "부서와 조인해도 사원번호는 결과에서 여전히 유일하므로 사원이 키 보존 테이블이고, 사원의 칼럼은 뷰를 통해 갱신할 수 있다. 부서 한 건은 소속 사원 수만큼 반복되어 부서번호가 결과에서 유일하지 않다. 따라서 위치를 갱신하면 ORA-01779 오류가 난다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u06-c03-q5",
   "conceptId": "qp3-u06-c03",
   "type": "mc",
   "stem": "PK 인덱스와 일반 인덱스 2개가 있는 비어 있는 테이블에 대량 데이터를 입력하려 한다. 다음 작업의 순서로 가장 적절한 것은?",
   "code": "ㄱ. INSERT /*+ APPEND */ ... SELECT 로 입력하고 커밋한다\nㄴ. 일반 인덱스를 REBUILD하고 PK 제약을 활성화한다\nㄷ. PK 제약을 비활성화하면서 인덱스를 제거하고, 일반 인덱스를 Unusable로 바꾼다",
   "choices": [
    "ㄱ → ㄷ → ㄴ",
    "ㄷ → ㄱ → ㄴ",
    "ㄴ → ㄱ → ㄷ",
    "ㄷ → ㄴ → ㄱ"
   ],
   "answer": 1,
   "explanation": "먼저 인덱스와 제약을 멈춰야 입력하는 동안 인덱스 유지와 중복 검사 부담이 없다. 입력이 끝난 뒤 인덱스를 한 번에 만들고 PK를 활성화해 중복을 확인한다. 입력 전에 인덱스를 다시 살리면 줄이려던 부담이 그대로 생긴다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u06-c03-q6",
   "conceptId": "qp3-u06-c03",
   "type": "mc",
   "stem": "인덱스가 5개인 1억 건짜리 테이블에서 약 90%의 행에 대해 상태코드를 바꿔야 한다. 야간에 서비스를 멈추고 작업할 수 있고, 백업과 여유 공간도 충분하다. 가장 빠른 방법으로 적절한 것은?",
   "choices": [
    "바뀐 값을 반영한 전체 데이터를 임시 테이블에 만들고, 원본을 TRUNCATE한 뒤 인덱스를 멈추고 Direct Path로 다시 입력한다",
    "테이블을 NOLOGGING으로 바꾼 뒤 UPDATE 한 문장으로 갱신한다",
    "PL/SQL 루프로 한 건씩 UPDATE하고 건마다 커밋한다",
    "UPDATE 문에 APPEND 힌트를 지정해 Undo를 만들지 않고 갱신한다"
   ],
   "answer": 0,
   "explanation": "대부분의 행을 바꾼다면 UPDATE가 만드는 Undo·Redo와 인덱스 유지 부담이 매우 크므로, 새로 만들어 Direct Path로 입력하는 편이 빠르다. NOLOGGING은 UPDATE의 Redo를 줄이지 못하고, APPEND는 INSERT에 쓰는 힌트다. 건별 UPDATE와 커밋은 Call과 로그 쓰기 대기를 늘려 가장 느리다.",
   "difficulty": 3
  },
  {
   "id": "qp3-u06-c04-q1",
   "conceptId": "qp3-u06-c04",
   "type": "short",
   "stem": "다음은 SELECT 문 하나를 한 번 실행한 SQL 트레이스의 Call 통계이다. Fetch Call 한 번에 평균 몇 행을 가져왔는지 숫자로 쓰시오.",
   "code": "call     count    cpu  elapsed   disk   query  current    rows\n------- ------  -----  -------  -----  ------  -------  ------\nParse        1   0.00     0.00      0       0        0       0\nExecute      1   0.00     0.00      0       0        0       0\nFetch    10000   1.10     1.52      0   20000        0  100000\n------- ------  -----  -------  -----  ------  -------  ------\ntotal    10002   1.10     1.52      0   20000        0  100000",
   "answers": [
    [
     "10",
     "10행",
     "10건"
    ]
   ],
   "explanation": "한 번에 가져온 평균 행 수는 rows ÷ Fetch count = 100,000 ÷ 10,000 = 10행이다. ArraySize가 작아 Fetch Call이 1만 번 일어났으므로, 키우면 Call 횟수와 같은 블록을 다시 읽는 I/O를 함께 줄일 수 있다.",
   "difficulty": 1
  },
  {
   "id": "qp3-u06-c04-q2",
   "conceptId": "qp3-u06-c04",
   "type": "mc",
   "stem": "블록마다 정확히 10행씩 들어 있는 1,000블록, 10,000행 테이블을 Full Scan으로 모두 조회한다. Fetch Call 하나는 ArraySize만큼의 행을 가져오고, Call마다 필요한 블록을 새로 읽는다고 할 때 논리적 블록 I/O로 옳은 것은?",
   "choices": [
    "ArraySize 5일 때 2,000블록, ArraySize 100일 때 100블록",
    "ArraySize 5일 때 1,000블록, ArraySize 100일 때 1,000블록",
    "ArraySize 5일 때 10,000블록, ArraySize 100일 때 100블록",
    "ArraySize 5일 때 2,000블록, ArraySize 100일 때 1,000블록"
   ],
   "answer": 3,
   "explanation": "ArraySize가 5이면 한 블록의 10행을 두 번에 나누어 가져오므로 블록마다 2번 읽어 1,000 × 2 = 2,000블록이다. ArraySize가 100이면 한 Call이 10블록을 읽고 Call은 100회이므로 100 × 10 = 1,000블록이다. 100은 블록 I/O가 아니라 Fetch Call 횟수이며, 테이블의 모든 블록은 최소 한 번씩 읽어야 한다.",
   "difficulty": 3
  },
  {
   "id": "qp3-u06-c04-q3",
   "conceptId": "qp3-u06-c04",
   "type": "mc",
   "stem": "주문 10만 건을 집계 테이블에 입력하는 방법을 비교했다. INSERT 문의 Execute Call 횟수가 바르게 짝지어진 것은?",
   "code": "(가) Java 루프에서 한 건씩 INSERT를 실행한다\n(나) Java에서 Array Processing으로 1,000건씩 묶어 INSERT를 실행한다\n(다) INSERT INTO 집계 SELECT ... FROM 주문 을 한 번 실행한다",
   "choices": [
    "(가) 100,000회, (나) 1,000회, (다) 1회",
    "(가) 100,000회, (나) 100회, (다) 100회",
    "(가) 100,000회, (나) 100회, (다) 1회",
    "(가) 1회, (나) 100회, (다) 1회"
   ],
   "answer": 2,
   "explanation": "(가)는 건마다 실행하므로 10만 회, (나)는 100,000 ÷ 1,000 = 100회, (다)는 문장을 한 번 실행하므로 1회다. 1,000은 한 번에 묶는 건수이지 Call 횟수가 아니다. One SQL로 합치면 Call과 네트워크 부하가 가장 적다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u06-c04-q4",
   "conceptId": "qp3-u06-c04",
   "type": "mc",
   "stem": "데이터베이스 Call에 대한 설명으로 가장 적절한 것은?",
   "choices": [
    "PL/SQL 프로시저 안에서 실행하는 SQL은 User Call로 집계된다",
    "UPDATE 문은 처리 대부분이 Fetch Call에서 일어난다",
    "Java 루프를 PL/SQL 프로시저로 옮기면 네트워크 왕복은 줄지만, 루프 안 SQL의 반복 실행은 Recursive Call로 남는다",
    "바인드 변수를 쓰면 루프를 10만 번 돌아도 Execute Call은 한 번만 발생한다"
   ],
   "answer": 2,
   "explanation": "PL/SQL 안의 SQL은 DBMS 내부에서 실행되므로 네트워크를 거치지 않지만 실행 횟수만큼 Recursive Call이 일어난다. UPDATE는 Execute Call에서 처리된다. 바인드 변수는 하드 파싱을 줄일 뿐 실행 횟수를 줄이지 못하므로 One SQL이나 Array Processing이 필요하다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u06-c04-q5",
   "conceptId": "qp3-u06-c04",
   "type": "mc",
   "stem": "다음 SQL의 FN_등급명은 함수 안에서 SELECT를 한 번 수행한다. 고객은 100만 건이고 소트를 생략할 인덱스는 없다. 결과를 바꾸지 않고 함수 호출로 인한 부하를 가장 크게 줄이는 방법은?",
   "code": "SELECT *\nFROM  (SELECT 고객번호, 고객명, FN_등급명(등급코드) AS 등급명\n       FROM   고객\n       ORDER BY 가입일시 DESC, 고객번호 DESC)\nWHERE  ROWNUM <= 10",
   "choices": [
    "인라인 뷰에서는 등급코드만 조회하고, 상위 10건으로 줄인 바깥 쿼리의 SELECT 절에서 함수를 호출한다",
    "인라인 뷰의 ORDER BY를 없애고 바깥 쿼리의 ROWNUM 조건 뒤에 ORDER BY를 쓴다",
    "등급코드에 인덱스를 만들어 함수가 인덱스를 사용하게 한다",
    "ArraySize를 1로 줄여 한 번에 한 건씩만 함수를 호출하게 한다"
   ],
   "answer": 0,
   "explanation": "정렬하기 전에 함수를 호출하면 100만 번 실행되지만, 정렬과 ROWNUM 처리가 끝난 10건에만 적용하면 10번이면 된다. ORDER BY를 ROWNUM과 같은 블록으로 옮기면 정렬 전에 10건이 정해져 결과가 달라질 수 있다. 등급코드 인덱스나 ArraySize는 함수 호출 횟수를 줄이지 못한다.",
   "difficulty": 3
  },
  {
   "id": "qp3-u06-c04-q6",
   "conceptId": "qp3-u06-c04",
   "type": "mc",
   "stem": "대량 데이터를 처리하는 루프에서 한 건을 처리할 때마다 COMMIT하는 프로그램의 문제점으로 적절하지 않은 것은?",
   "choices": [
    "로그 버퍼를 디스크에 쓰기를 기다리는 log file sync 대기가 늘어난다",
    "중간에 오류가 나면 일부만 반영되어 전체 작업의 원자성이 깨진다",
    "읽는 커서를 열어 둔 채 커밋을 반복하면 Snapshot too old 오류가 날 가능성이 커진다",
    "커밋할 때마다 공유 풀이 초기화되어 모든 SQL이 하드 파싱된다"
   ],
   "answer": 3,
   "explanation": "커밋은 공유 풀을 비우지 않으므로 커밋 때문에 모든 SQL이 하드 파싱되는 일은 없다. 잦은 커밋의 실제 문제는 로그 쓰기 대기, 작업 전체의 원자성 훼손, 커서가 읽어야 할 Undo가 덮어써질 가능성이다. 업무상 하나의 트랜잭션인 단위로, 적당한 간격을 두고 커밋해야 한다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u06-c05-q1",
   "conceptId": "qp3-u06-c05",
   "type": "mc",
   "stem": "주문은 주문일자(DATE) 칼럼으로 월별 Range 파티션되어 있다. 2026년 3월 주문을 조회하는 조건 중 파티션 Pruning이 일어나지 않는 것은?",
   "choices": [
    "WHERE 주문일자 >= TO_DATE('20260301', 'YYYYMMDD') AND 주문일자 < TO_DATE('20260401', 'YYYYMMDD')",
    "WHERE TO_CHAR(주문일자, 'YYYYMM') = '202603'",
    "WHERE 주문일자 >= :from_dt AND 주문일자 < :to_dt (바인드 변수는 DATE 타입)",
    "WHERE 주문일자 BETWEEN TO_DATE('20260301', 'YYYYMMDD') AND TO_DATE('20260331235959', 'YYYYMMDDHH24MISS')"
   ],
   "answer": 1,
   "explanation": "파티션 키를 TO_CHAR로 가공하면 어느 파티션을 읽어야 하는지 판단할 수 없어 모든 파티션을 읽는다. 키 칼럼을 그대로 두고 날짜 범위로 비교하면 Pruning이 일어난다. 바인드 변수를 쓴 조건도 실행 시점에 동적 Pruning이 된다.",
   "difficulty": 1
  },
  {
   "id": "qp3-u06-c05-q2",
   "conceptId": "qp3-u06-c05",
   "type": "mc",
   "stem": "주문은 주문일자로 월별 Range 파티션되어 있다. 다음 인덱스의 종류로 옳은 것은?",
   "code": "CREATE INDEX 주문_X1 ON 주문 (고객번호, 주문일자) LOCAL;",
   "choices": [
    "Local Nonprefixed 파티션 인덱스",
    "Local Prefixed 파티션 인덱스",
    "Global Prefixed 파티션 인덱스",
    "Global Nonprefixed 파티션 인덱스"
   ],
   "answer": 0,
   "explanation": "LOCAL로 만들었으므로 인덱스 파티션 키는 테이블과 같은 주문일자다. 주문일자가 인덱스 칼럼의 맨 앞이 아니라 고객번호 뒤에 있으므로 Nonprefixed다. 파티션 키가 인덱스에 들어 있다고 Prefixed가 되는 것은 아니며, 앞부분에 와야 한다. Oracle은 Global Nonprefixed를 지원하지 않는다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u06-c05-q3",
   "conceptId": "qp3-u06-c05",
   "type": "mc",
   "stem": "주문은 주문일자로 월별 Range 파티션되어 있고, PK는 주문번호 한 칼럼이다. PK 인덱스에 대한 설명으로 옳은 것은?",
   "choices": [
    "주문번호는 값이 유일하므로 로컬 Unique 인덱스로 만들 수 있다",
    "로컬 인덱스로 만들되 Nonprefixed로 지정하면 Unique 인덱스로 만들 수 있다",
    "파티션 키인 주문일자가 인덱스 칼럼에 없으므로 로컬 인덱스로 만들 수 없고, 글로벌 인덱스로 만들어야 한다",
    "파티션 테이블에는 PK 제약을 만들 수 없다"
   ],
   "answer": 2,
   "explanation": "로컬 인덱스가 Unique이려면 파티션 키가 인덱스 칼럼에 포함되어야 한다. 주문번호만 있는 로컬 인덱스로는 중복 여부를 확인하기 위해 모든 파티션을 뒤져야 하므로 허용되지 않는다. 로컬로 만들고 싶다면 PK에 주문일자를 추가해야 하며, 아니면 글로벌(비파티션 포함) 인덱스를 쓴다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u06-c05-q4",
   "conceptId": "qp3-u06-c05",
   "type": "mc",
   "stem": "다음 실행계획에서 Pstart와 Pstop이 KEY로 표시된 이유로 가장 적절한 것은? (주문은 주문일자로 월별 Range 파티션)",
   "code": "SELECT SUM(주문금액) FROM 주문\nWHERE  주문일자 >= :from_dt AND 주문일자 < :to_dt\n\n-----------------------------------------------------------\n| Id | Operation                 | Name | Pstart | Pstop |\n-----------------------------------------------------------\n|  0 | SELECT STATEMENT          |      |        |       |\n|  1 |  SORT AGGREGATE           |      |        |       |\n|* 2 |   FILTER                  |      |        |       |\n|  3 |    PARTITION RANGE ITERATOR|     |  KEY   |  KEY  |\n|* 4 |     TABLE ACCESS FULL     | 주문 |  KEY   |  KEY  |\n-----------------------------------------------------------",
   "choices": [
    "파티션 키를 가공해 모든 파티션을 읽기 때문이다",
    "바인드 변수를 사용해 파싱 시점에는 읽을 파티션을 알 수 없고, 실행 시점에 동적으로 Pruning하기 때문이다",
    "파티션 키 칼럼에 인덱스가 없어 Pruning이 일어나지 않았기 때문이다",
    "PK 인덱스로 파티션을 찾았기 때문이다"
   ],
   "answer": 1,
   "explanation": "바인드 변수 값은 실행할 때 정해지므로 파싱 시점의 실행계획에는 파티션 번호 대신 KEY가 표시된다. 이것은 동적 Pruning이며, 실제로는 해당 기간의 파티션만 읽는다. 모든 파티션을 읽는다면 PARTITION RANGE ALL과 첫 번호, 끝 번호가 나타난다. Pruning에는 인덱스가 필요 없다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u06-c05-q5",
   "conceptId": "qp3-u06-c05",
   "type": "short",
   "stem": "거래 테이블의 2026년 12월 파티션 데이터를 대량으로 고치기 위해, 고친 결과를 구조가 같은 거래_TMP에 만들고 인덱스까지 생성했다. 두 세그먼트를 맞바꾸는 명령의 빈칸에 들어갈 영문 한 단어를 쓰시오.",
   "code": "ALTER TABLE 거래\n( ㉠ ) PARTITION P202612\nWITH TABLE 거래_TMP\nINCLUDING INDEXES WITHOUT VALIDATION;",
   "answers": [
    [
     "EXCHANGE"
    ]
   ],
   "explanation": "EXCHANGE PARTITION은 파티션과 일반 테이블을 딕셔너리 정보만 바꾸어 맞교환하므로, 대량 UPDATE보다 훨씬 빠르다. INCLUDING INDEXES는 로컬 인덱스도 함께 교환하고, WITHOUT VALIDATION은 데이터가 파티션 범위에 맞는지 검사하지 않는다. 글로벌 인덱스가 있으면 Unusable이 되는지 확인해야 한다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u06-c05-q6",
   "conceptId": "qp3-u06-c05",
   "type": "mc",
   "stem": "주문은 2026년 1월부터 12월까지 월별 12개 파티션으로 나뉘어 있고, 인덱스는 주문_X1 (고객번호) LOCAL 하나다. 두 SQL이 모두 주문_X1을 사용할 때 탐색하는 인덱스 파티션 수로 옳은 것은?",
   "code": "(가) SELECT * FROM 주문\n     WHERE  고객번호 = 'C100'\n\n(나) SELECT * FROM 주문\n     WHERE  고객번호 = 'C100'\n     AND    주문일자 >= TO_DATE('20261101', 'YYYYMMDD')\n     AND    주문일자 <  TO_DATE('20270101', 'YYYYMMDD')",
   "choices": [
    "(가) 12개, (나) 12개",
    "(가) 1개, (나) 2개",
    "(가) 1개, (나) 1개",
    "(가) 12개, (나) 2개"
   ],
   "answer": 3,
   "explanation": "로컬 인덱스는 주문일자 기준으로 12조각이므로, 고객번호 조건만 있으면 어느 조각에 있는지 알 수 없어 12개를 모두 탐색한다. (나)는 주문일자가 인덱스 칼럼에 없어도 파티션 키 조건이므로 Pruning이 일어나 11월과 12월 2개만 탐색한다. Nonprefixed 인덱스를 쓸 때 파티션 키 조건이 중요한 이유다.",
   "difficulty": 3
  },
  {
   "id": "qp3-u06-c06-q1",
   "conceptId": "qp3-u06-c06",
   "type": "mc",
   "stem": "다음 병렬 실행계획에 대한 설명으로 가장 적절한 것은?",
   "code": "----------------------------------------------------------------------------\n| Id | Operation                | Name     |   TQ  |IN-OUT| PQ Distrib |\n----------------------------------------------------------------------------\n|  0 | SELECT STATEMENT         |          |       |      |            |\n|  1 |  PX COORDINATOR          |          |       |      |            |\n|  2 |   PX SEND QC (RANDOM)    | :TQ10001 | Q1,01 | P->S | QC (RAND)  |\n|  3 |    HASH GROUP BY         |          | Q1,01 | PCWP |            |\n|  4 |     PX RECEIVE           |          | Q1,01 | PCWP |            |\n|  5 |      PX SEND HASH        | :TQ10000 | Q1,00 | P->P | HASH       |\n|  6 |       HASH GROUP BY      |          | Q1,00 | PCWP |            |\n|  7 |        PX BLOCK ITERATOR |          | Q1,00 | PCWC |            |\n|  8 |         TABLE ACCESS FULL| 주문     | Q1,00 | PCWP |            |\n----------------------------------------------------------------------------",
   "choices": [
    "병렬 서버는 테이블만 읽고, GROUP BY는 QC가 혼자 처리한다",
    "한 서버 집합이 주문을 읽어 1차로 집계하고, 해시 방식으로 다른 서버 집합에 보내 최종 집계한다",
    "모든 행을 모든 서버에 보내는 BROADCAST 방식으로 재분배한다",
    "파티션 단위 Granule로 주문 테이블을 읽는다"
   ],
   "answer": 1,
   "explanation": "Q1,00 집합이 테이블을 읽고 1차 HASH GROUP BY를 한 뒤(Id 6), P->P HASH로 Q1,01 집합에 재분배하고(Id 5), 그 집합이 최종 집계해(Id 3) P->S로 QC에 보낸다. QC는 결과를 모으기만 한다. PX BLOCK ITERATOR는 블록 범위 단위 Granule이며, 파티션 단위라면 PX PARTITION이 나타난다.",
   "difficulty": 3
  },
  {
   "id": "qp3-u06-c06-q2",
   "conceptId": "qp3-u06-c06",
   "type": "mc",
   "stem": "상품(1만 건)과 거래(5억 건)를 병렬 해시 조인한다. 상품을 먼저 읽고 데이터 재분배를 가장 적게 하려고 할 때 적절한 힌트는? (두 테이블 모두 파티션되어 있지 않다)",
   "choices": [
    "/*+ LEADING(상품) USE_HASH(거래) PQ_DISTRIBUTE(거래 BROADCAST, NONE) */",
    "/*+ LEADING(상품) USE_HASH(거래) PQ_DISTRIBUTE(거래 NONE, BROADCAST) */",
    "/*+ LEADING(상품) USE_HASH(거래) PQ_DISTRIBUTE(거래 HASH, HASH) */",
    "/*+ LEADING(상품) USE_HASH(거래) PQ_DISTRIBUTE(거래 NONE, NONE) */"
   ],
   "answer": 0,
   "explanation": "PQ_DISTRIBUTE의 첫 번째 방식은 outer(상품), 두 번째 방식은 inner(거래)에 적용된다. 작은 상품을 모든 서버에 BROADCAST하면 큰 거래는 재분배하지 않아도 된다. NONE, BROADCAST는 5억 건을 모든 서버에 보내고, HASH, HASH는 양쪽을 모두 재분배한다. NONE, NONE은 양쪽이 조인 칼럼으로 똑같이 파티션되어 있을 때 쓴다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u06-c06-q3",
   "conceptId": "qp3-u06-c06",
   "type": "short",
   "stem": "병렬도(DOP) 4로 수행하는 SQL의 실행계획에 P->P 단계가 있어 병렬 서버 집합 두 개가 동시에 동작한다. 이 SQL에 필요한 병렬 서버 프로세스는 모두 몇 개인지 숫자로 쓰시오. (QC는 제외)",
   "answers": [
    [
     "8",
     "8개"
    ]
   ],
   "explanation": "데이터를 보내는 생산자 집합과 받는 소비자 집합이 각각 병렬도만큼 서버를 쓰므로 4 × 2 = 8개다. QC 하나가 동시에 쓰는 서버 집합은 두 개까지이므로, 단계가 더 많아도 보통 병렬도의 2배가 필요하다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u06-c06-q4",
   "conceptId": "qp3-u06-c06",
   "type": "mc",
   "stem": "새로 접속한 세션에서 바로 다음 SQL을 실행했더니 갱신이 병렬로 수행되지 않았다. 가장 직접적인 원인은? (테이블과 시스템은 병렬 DML이 가능한 상태다)",
   "code": "UPDATE /*+ PARALLEL(T 4) */ 주문 T\nSET    상태코드 = '9'\nWHERE  주문일시 < TO_DATE('20200101', 'YYYYMMDD');",
   "choices": [
    "UPDATE 문에는 PARALLEL 힌트를 쓸 수 없다",
    "병렬 UPDATE는 APPEND 힌트가 있어야 한다",
    "WHERE 절에 범위 조건이 있으면 병렬 DML을 할 수 없다",
    "세션에서 병렬 DML을 활성화하지 않았다"
   ],
   "answer": 3,
   "explanation": "병렬 DML은 기본이 비활성 상태이므로 ALTER SESSION ENABLE PARALLEL DML이나 ENABLE_PARALLEL_DML 힌트로 활성화해야 한다. 그렇지 않으면 PARALLEL 힌트가 있어도 갱신은 직렬로 수행된다. APPEND는 INSERT에 쓰는 힌트이고, 범위 조건은 병렬 DML을 막지 않는다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u06-c06-q5",
   "conceptId": "qp3-u06-c06",
   "type": "mc",
   "stem": "대용량 배치 프로그램의 튜닝 방향으로 적절하지 않은 것은?",
   "choices": [
    "커서를 열고 루프에서 한 건씩 처리하던 로직을 One SQL로 통합한다",
    "여러 배치가 같은 자원을 두고 경합하지 않도록 수행 순서를 조정한다",
    "첫 번째 결과가 빨리 나오도록 인덱스와 NL 조인 위주로 바꾼다",
    "여러 번 반복해 읽는 데이터는 임시 테이블에 모아 재사용한다"
   ],
   "answer": 2,
   "explanation": "배치는 전체 처리 시간을 줄이는 것이 목표이므로, 대량 데이터에서는 랜덤 액세스가 많은 인덱스와 NL 조인보다 Full Scan과 해시 조인이 유리하다. 첫 결과를 빨리 내는 것은 온라인 프로그램의 목표다. 나머지는 모두 전체 처리 시간을 줄이는 방향이다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u06-c07-q1",
   "conceptId": "qp3-u06-c07",
   "type": "mc",
   "stem": "다음 SQL의 결과로 옳은 것은?",
   "code": "[판매]\n상품코드 | 판매월 | 수량\n---------+--------+-----\nP1       | 01     | 10\nP1       | 01     | 20\nP1       | 02     | 5\nP2       | 01     | 7\n\nSELECT 상품코드\n     , SUM(CASE WHEN 판매월 = '01' THEN 수량 END) AS M01\n     , SUM(CASE WHEN 판매월 = '02' THEN 수량 END) AS M02\nFROM   판매\nGROUP BY 상품코드\nORDER BY 상품코드",
   "choices": [
    "(P1, 30, 5), (P2, 7, 0)",
    "(P1, 10, 5), (P1, 20, 5), (P2, 7, NULL)",
    "(P1, 30, 5), (P2, 7, NULL)",
    "(P1, 30, NULL), (P1, NULL, 5), (P2, 7, NULL)"
   ],
   "answer": 2,
   "explanation": "상품코드로만 묶으므로 상품마다 한 행이 나온다. P1의 01월은 10 + 20 = 30, 02월은 5다. P2에는 02월 판매가 없고 CASE에 ELSE가 없어 SUM의 대상이 모두 NULL이므로 결과도 NULL이다. 0을 원하면 NVL로 감싸야 한다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u06-c07-q2",
   "conceptId": "qp3-u06-c07",
   "type": "mc",
   "stem": "다음 데이터에서 (가)와 (나)의 결과(계획, 실적)로 옳은 것은?",
   "code": "[판매계획]                 [판매실적]\n상품코드 | 월 | 수량       상품코드 | 월 | 수량\n---------+----+-----       ---------+----+-----\nP1       | 01 | 100        P1       | 01 | 40\nP1       | 02 | 200        P1       | 02 | 50\n                           P1       | 03 | 60\n\n(가)\nSELECT A.상품코드, SUM(A.수량) AS 계획, SUM(B.수량) AS 실적\nFROM   판매계획 A, 판매실적 B\nWHERE  A.상품코드 = B.상품코드\nGROUP BY A.상품코드\n\n(나)\nSELECT 상품코드, SUM(계획) AS 계획, SUM(실적) AS 실적\nFROM  (SELECT 상품코드, 수량 AS 계획, 0 AS 실적 FROM 판매계획\n       UNION ALL\n       SELECT 상품코드, 0, 수량 FROM 판매실적)\nGROUP BY 상품코드",
   "choices": [
    "(가) 900, 300 / (나) 300, 150",
    "(가) 300, 150 / (나) 300, 150",
    "(가) 900, 300 / (나) 900, 300",
    "(가) 300, 90 / (나) 300, 150"
   ],
   "answer": 0,
   "explanation": "(가)는 계획 2건과 실적 3건이 곱해져 6행이 된다. 계획은 (100 + 200) × 3 = 900, 실적은 (40 + 50 + 60) × 2 = 300으로 부풀려진다. (나)는 5행을 이어 붙여 한 번씩만 더하므로 계획 300, 실적 150이 정확하게 나온다.",
   "difficulty": 3
  },
  {
   "id": "qp3-u06-c07-q3",
   "conceptId": "qp3-u06-c07",
   "type": "mc",
   "stem": "다음 SQL은 주문 테이블을 두 번 읽는다. 결과를 바꾸지 않고 한 번만 읽도록 고친 것은? (한 고객이 같은 날 여러 번 주문할 수 있고, 고객번호와 주문일은 NULL이 아니다)",
   "code": "SELECT 고객번호, 주문번호, 주문일\nFROM   주문\nWHERE  (고객번호, 주문일) IN\n       (SELECT 고객번호, MAX(주문일) FROM 주문 GROUP BY 고객번호)",
   "choices": [
    "SELECT 고객번호, 주문번호, 주문일 FROM (SELECT 고객번호, 주문번호, 주문일, ROW_NUMBER() OVER(PARTITION BY 고객번호 ORDER BY 주문일 DESC) AS RN FROM 주문) WHERE RN = 1",
    "SELECT 고객번호, 주문번호, 주문일 FROM (SELECT 고객번호, 주문번호, 주문일, MAX(주문일) OVER() AS MX FROM 주문) WHERE 주문일 = MX",
    "SELECT 고객번호, 주문번호, 주문일 FROM (SELECT 고객번호, 주문번호, 주문일, RANK() OVER(PARTITION BY 고객번호 ORDER BY 주문일) AS RK FROM 주문) WHERE RK = 1",
    "SELECT 고객번호, 주문번호, 주문일 FROM (SELECT 고객번호, 주문번호, 주문일, MAX(주문일) OVER(PARTITION BY 고객번호) AS MX FROM 주문) WHERE 주문일 = MX"
   ],
   "answer": 3,
   "explanation": "원래 SQL은 고객마다 마지막 주문일의 주문을 동점까지 모두 출력한다. 고객별 MAX() OVER()와 비교하면 같은 결과를 한 번의 스캔으로 얻는다. ROW_NUMBER는 같은 날 주문이 여러 건이어도 한 건만 남기고, PARTITION BY가 없으면 전체에서 마지막 날짜만 비교한다. 오름차순 RANK는 가장 오래된 주문을 찾는다.",
   "difficulty": 3
  },
  {
   "id": "qp3-u06-c07-q4",
   "conceptId": "qp3-u06-c07",
   "type": "short",
   "stem": "사원에는 부서코드 'A' 3명, 'B' 2명이 있고 급여는 모두 100이다. 다음 SQL의 결과 행 수 ㉠과, 구분이 '합계'인 행의 급여합 ㉡을 숫자로 쓰시오.",
   "code": "SELECT DECODE(C.NO, 1, E.부서코드, '합계') AS 구분\n     , SUM(E.급여) AS 급여합\nFROM   사원 E\n     , (SELECT LEVEL NO FROM DUAL CONNECT BY LEVEL <= 2) C\nGROUP BY DECODE(C.NO, 1, E.부서코드, '합계')",
   "labels": [
    "㉠",
    "㉡"
   ],
   "answers": [
    [
     "3",
     "3행"
    ],
    [
     "500"
    ]
   ],
   "explanation": "사원 5행이 2배로 복제되어 10행이 된다. NO가 1인 5행은 A와 B 두 그룹으로, NO가 2인 5행은 '합계' 한 그룹으로 묶여 모두 3행이다. 합계 그룹에는 5명이 한 번씩만 들어 있으므로 급여합은 500이다. 사원 테이블은 한 번만 읽는다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u06-c07-q5",
   "conceptId": "qp3-u06-c07",
   "type": "mc",
   "stem": "다음 SQL에서 WITH 절의 집합을 Materialize 방식으로 처리할 때 효과가 가장 큰 경우는?",
   "code": "WITH T AS (SELECT 지점코드, SUM(거래금액) AS 금액\n           FROM   거래\n           GROUP BY 지점코드)\nSELECT A.지점코드, A.금액\nFROM   T A\nWHERE  A.금액 > (SELECT AVG(금액) FROM T)",
   "choices": [
    "거래가 1억 건이고 지점코드가 거의 유일해서, 집계 결과도 1억 건에 가깝다",
    "거래는 1억 건이고 지점은 100개라서, 집계 결과 100건을 한 번만 만들어 두 번 재사용할 수 있다",
    "메인 쿼리를 고쳐 T를 한 번만 참조하게 되었다",
    "거래가 100건이고 지점도 100개라서, 읽는 양과 결과의 양이 거의 같다"
   ],
   "answer": 1,
   "explanation": "Materialize는 결과를 임시 테이블에 저장하고 참조할 때마다 다시 쓰므로, 읽는 양이 많고 결과가 작으며 두 번 이상 참조할 때 효과가 크다. 결과가 원본만큼 크면 저장하고 다시 읽는 부담이 커진다. 한 번만 참조하면 재사용할 일이 없고, 원본이 아주 작으면 줄일 I/O가 거의 없다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u06-c07-q6",
   "conceptId": "qp3-u06-c07",
   "type": "mc",
   "stem": "다음 SQL은 주문 테이블을 세 번 읽는다. 주문을 한 번만 읽으면서 세 건수를 원래와 똑같이 한 행으로 구하는 SQL은? (주문금액은 NULL이 아니다)",
   "code": "SELECT (SELECT COUNT(*) FROM 주문 WHERE 주문금액 >= 100) AS C1\n     , (SELECT COUNT(*) FROM 주문 WHERE 주문금액 >= 200) AS C2\n     , (SELECT COUNT(*) FROM 주문 WHERE 채널 = 'WEB')    AS C3\nFROM   DUAL",
   "choices": [
    "SELECT COUNT(CASE WHEN 주문금액 >= 100 THEN 1 END) AS C1, COUNT(CASE WHEN 주문금액 >= 200 THEN 1 END) AS C2, COUNT(CASE WHEN 채널 = 'WEB' THEN 1 END) AS C3 FROM 주문",
    "SELECT COUNT(CASE WHEN 주문금액 >= 100 THEN 1 ELSE 0 END) AS C1, COUNT(CASE WHEN 주문금액 >= 200 THEN 1 ELSE 0 END) AS C2, COUNT(CASE WHEN 채널 = 'WEB' THEN 1 ELSE 0 END) AS C3 FROM 주문",
    "SELECT COUNT(CASE WHEN 주문금액 >= 100 THEN 1 END) AS C1, COUNT(CASE WHEN 주문금액 >= 200 THEN 1 END) AS C2, COUNT(CASE WHEN 채널 = 'WEB' THEN 1 END) AS C3 FROM 주문 WHERE 주문금액 >= 100 AND 채널 = 'WEB'",
    "SELECT CASE WHEN 주문금액 >= 200 THEN 'C2' WHEN 주문금액 >= 100 THEN 'C1' WHEN 채널 = 'WEB' THEN 'C3' END, COUNT(*) FROM 주문 GROUP BY CASE WHEN 주문금액 >= 200 THEN 'C2' WHEN 주문금액 >= 100 THEN 'C1' WHEN 채널 = 'WEB' THEN 'C3' END"
   ],
   "answer": 0,
   "explanation": "세 조건은 서로 겹칠 수 있으므로 칼럼마다 CASE를 따로 두고, 조건에 맞지 않으면 NULL이 되게 해 COUNT에서 빠지도록 한다. ELSE 0을 붙이면 0도 세어져 모든 칼럼이 전체 건수가 된다. WHERE에 조건을 모두 걸면 한 조건만 만족하는 주문이 빠지고, GROUP BY CASE는 한 행을 한 그룹에만 넣어 겹치는 주문을 중복해서 세지 못한다.",
   "difficulty": 3
  },
  {
   "id": "qp3-u07-c01-q1",
   "conceptId": "qp3-u07-c01",
   "type": "mc",
   "stem": "Oracle에서 세션 1이 주문 테이블의 한 행을 UPDATE하고 커밋하지 않았다. 이때 세션 2가 기다리지 않고 바로 수행할 수 있는 작업은?",
   "choices": [
    "LOCK TABLE 주문 IN SHARE MODE",
    "LOCK TABLE 주문 IN EXCLUSIVE MODE",
    "세션 1이 변경하지 않은 다른 행의 UPDATE",
    "세션 1이 변경한 행의 DELETE"
   ],
   "answer": 2,
   "explanation": "세션 1은 해당 행에 TX Lock, 테이블에 RX 모드 TM Lock을 건다. 다른 행의 UPDATE도 RX 모드를 요청하는데 RX끼리는 호환되므로 바로 수행된다. SHARE 모드와 EXCLUSIVE 모드는 RX와 호환되지 않아 기다리고, 같은 행의 DELETE는 행 Lock 때문에 기다린다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u07-c01-q2",
   "conceptId": "qp3-u07-c01",
   "type": "mc",
   "stem": "SQL Server의 갱신(Update) Lock에 대한 설명으로 가장 적절한 것은?",
   "choices": [
    "갱신 Lock끼리도 호환되므로 여러 세션이 같은 행에 동시에 걸 수 있다",
    "공유 Lock과는 호환되지만 갱신 Lock끼리는 호환되지 않아, 같은 행을 읽고 변경하려는 두 세션의 교착상태를 막는다",
    "행을 변경한 뒤 커밋할 때까지 유지되는 Lock으로, 배타 Lock을 대신한다",
    "테이블 구조를 변경하는 동안 다른 세션의 접근을 막는다"
   ],
   "answer": 1,
   "explanation": "두 세션이 모두 공유 Lock을 잡은 채 배타 Lock으로 바꾸려 하면 서로 기다려 교착상태가 된다. 갱신 Lock은 한 번에 한 세션만 가질 수 있어 이를 막는다. 실제로 변경할 때는 배타 Lock으로 전환되며, 테이블 구조 변경에는 스키마 수정(Sch-M) Lock을 쓴다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u07-c01-q3",
   "conceptId": "qp3-u07-c01",
   "type": "mc",
   "stem": "Oracle에서 두 세션이 다음 순서로 SQL을 실행했다. t4 이후에 일어나는 일로 옳은 것은?",
   "code": "시각 | 세션 1                         | 세션 2\n-----+--------------------------------+--------------------------------\nt1   | UPDATE 계좌 SET 잔고 = 잔고-10 |\n     | WHERE 계좌번호 = 'A'           |\nt2   |                                | UPDATE 계좌 SET 잔고 = 잔고-20\n     |                                | WHERE 계좌번호 = 'B'\nt3   | UPDATE 계좌 SET 잔고 = 잔고+10 |\n     | WHERE 계좌번호 = 'B'           |\nt4   |                                | UPDATE 계좌 SET 잔고 = 잔고+20\n     |                                | WHERE 계좌번호 = 'A'",
   "choices": [
    "두 세션의 트랜잭션이 모두 자동으로 롤백된다",
    "RX 모드끼리 호환되므로 네 UPDATE가 모두 기다리지 않고 수행된다",
    "Lock 에스컬레이션이 일어나 세션 1이 계좌 테이블 전체를 잠근다",
    "교착상태가 감지되어 한 세션의 대기 중이던 UPDATE 문 하나가 ORA-00060으로 롤백되고, 그 트랜잭션의 앞선 변경은 남아 있다"
   ],
   "answer": 3,
   "explanation": "t3에서 세션 1은 B를, t4에서 세션 2는 A를 기다리므로 교착상태가 된다. Oracle은 교착상태를 감지한 쪽의 문장 하나만 롤백하며, 그 세션의 앞선 UPDATE와 Lock은 그대로 남으므로 애플리케이션이 ROLLBACK 여부를 정해야 한다. RX끼리 호환되는 것은 테이블 Lock이고, 같은 행의 TX Lock은 호환되지 않는다. Oracle에는 Lock 에스컬레이션이 없다.",
   "difficulty": 3
  },
  {
   "id": "qp3-u07-c01-q4",
   "conceptId": "qp3-u07-c01",
   "type": "mc",
   "stem": "주문상세.주문번호는 주문.주문번호를 참조하는 외래키이다(Oracle). 주문 테이블의 데이터를 자주 삭제하는데, 그때마다 주문상세에 대한 DML이 대기한다. 가장 적절한 조치는?",
   "choices": [
    "주문상세 테이블의 기본 TM Lock 모드를 RS로 바꾼다",
    "주문상세의 주문번호 칼럼에 인덱스를 만든다",
    "주문의 PK 인덱스를 비트맵 인덱스로 바꾼다",
    "주문상세의 조회 SQL에 FOR UPDATE를 추가한다"
   ],
   "answer": 1,
   "explanation": "외래키 칼럼에 인덱스가 없으면 부모 행을 삭제하거나 부모 키를 바꿀 때 자식 테이블 전체에 Lock이 걸린다. 외래키 칼럼에 인덱스를 만들면 이 테이블 Lock을 피할 수 있다. DML의 TM Lock 모드는 사용자가 바꾸는 설정이 아니며, FOR UPDATE를 추가하면 오히려 경합이 늘어난다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u07-c01-q5",
   "conceptId": "qp3-u07-c01",
   "type": "short",
   "stem": "많은 수의 행·페이지 단위 Lock을 테이블 단위 Lock으로 바꾸어 관리 부담을 줄이는 동작을 무엇이라 하는지 쓰시오. SQL Server에서는 일어나지만 Oracle에서는 일어나지 않는다.",
   "answers": [
    [
     "Lock 에스컬레이션",
     "락 에스컬레이션",
     "에스컬레이션",
     "Lock Escalation",
     "Escalation",
     "잠금 에스컬레이션",
     "로크 에스컬레이션",
     "잠금 확대",
     "Lock 확대",
     "락 확대"
    ]
   ],
   "explanation": "Lock 에스컬레이션(Lock Escalation)은 세밀한 Lock이 많아졌을 때 더 큰 단위의 Lock으로 바꾸는 것이다. Lock을 관리하는 메모리는 줄지만 잠기는 범위가 커져 동시성이 떨어진다. Oracle은 행 Lock 정보를 데이터 블록에 저장하므로 에스컬레이션을 하지 않는다.",
   "difficulty": 1
  },
  {
   "id": "qp3-u07-c01-q6",
   "conceptId": "qp3-u07-c01",
   "type": "mc",
   "stem": "Oracle에서 주문번호가 PK인 테이블에 두 세션이 같은 값을 입력했다. t3에서 세션 1이 COMMIT했을 때 세션 2의 결과로 옳은 것은?",
   "code": "시각 | 세션 1                          | 세션 2\n-----+---------------------------------+---------------------------------\nt1   | INSERT INTO 주문(주문번호)      |\n     | VALUES (100)                    |\nt2   |                                 | INSERT INTO 주문(주문번호)\n     |                                 | VALUES (100)\nt3   | COMMIT                          |",
   "choices": [
    "t2에서 대기하다가 t3 이후 중복 오류(ORA-00001)가 난다",
    "t2에서 대기하다가 t3 이후 정상으로 입력된다",
    "t2에서 대기하지 않고 바로 중복 오류가 난다",
    "t2에서 대기하지 않고 입력되며, 두 행이 모두 저장된다"
   ],
   "answer": 0,
   "explanation": "세션 2는 같은 키를 입력한 세션 1이 커밋할지 롤백할지 알 수 없으므로 기다린다. 세션 1이 커밋하면 값 100이 확정되어 세션 2는 ORA-00001 오류를 받는다. 세션 1이 롤백했다면 세션 2의 INSERT가 정상 처리된다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u07-c02-q1",
   "conceptId": "qp3-u07-c02",
   "type": "mc",
   "stem": "ANSI 격리성 수준 중 Dirty Read와 Non-Repeatable Read는 막지만 Phantom Read는 일어날 수 있는 수준은?",
   "choices": [
    "Read Uncommitted",
    "Read Committed",
    "Serializable",
    "Repeatable Read"
   ],
   "answer": 3,
   "explanation": "Repeatable Read는 한 번 읽은 행이 다시 읽을 때 바뀌지 않도록 보장하지만, 조건에 맞는 새 행이 나타나는 것은 막지 못한다. Read Committed는 Dirty Read만 막고, Serializable은 세 현상을 모두 막는다.",
   "difficulty": 1
  },
  {
   "id": "qp3-u07-c02-q2",
   "conceptId": "qp3-u07-c02",
   "type": "mc",
   "stem": "Oracle에서 두 세션이 다음과 같이 실행했다. t2와 t5의 조회 결과로 옳은 것은? (t0에 커밋된 급여는 300)",
   "code": "시각 | 세션 1 (READ COMMITTED)        | 세션 2\n-----+--------------------------------+------------------------------\nt1   |                                | UPDATE 사원 SET 급여 = 500\n     |                                | WHERE 사번 = 10\nt2   | SELECT 급여 FROM 사원          |\n     | WHERE 사번 = 10                |\nt3   |                                | COMMIT\nt4   | (트랜잭션을 계속 진행 중)      |\nt5   | SELECT 급여 FROM 사원          |\n     | WHERE 사번 = 10                |",
   "choices": [
    "t2는 500, t5는 500",
    "t2는 300, t5는 300",
    "t2는 300, t5는 500",
    "t2는 t3까지 대기한 뒤 500, t5는 500"
   ],
   "answer": 2,
   "explanation": "Oracle의 Read Committed는 문장이 시작된 시점까지 커밋된 값을 읽는다. t2에서는 세션 2가 커밋하지 않았으므로 Undo로 만든 변경 전 값 300을 기다리지 않고 읽는다. t5에서는 이미 커밋되었으므로 500이 보이며, 이렇게 두 값이 달라지는 것이 Non-Repeatable Read다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u07-c02-q3",
   "conceptId": "qp3-u07-c02",
   "type": "mc",
   "stem": "Oracle에서 세션 1이 SERIALIZABLE로 트랜잭션을 시작한 뒤 다음과 같이 실행했다. t4와 t5의 결과로 옳은 것은? (t0에 커밋된 재고는 50)",
   "code": "시각 | 세션 1 (SERIALIZABLE)          | 세션 2\n-----+--------------------------------+------------------------------\nt1   | SELECT 재고 FROM 상품          |\n     | WHERE 상품코드 = 'P1'  → 50    |\nt2   |                                | UPDATE 상품 SET 재고 = 40\n     |                                | WHERE 상품코드 = 'P1'\nt3   |                                | COMMIT\nt4   | SELECT 재고 FROM 상품          |\n     | WHERE 상품코드 = 'P1'          |\nt5   | UPDATE 상품 SET 재고 = 재고-1  |\n     | WHERE 상품코드 = 'P1'          |",
   "choices": [
    "t4는 50, t5는 정상 처리되어 재고가 49가 된다",
    "t4는 40, t5는 정상 처리되어 재고가 39가 된다",
    "t4는 50, t5는 ORA-08177 오류",
    "t4는 40, t5는 ORA-08177 오류"
   ],
   "answer": 2,
   "explanation": "Serializable은 트랜잭션 시작 시점의 값을 읽으므로 t4에서도 50이 보인다. 그러나 그 행은 내 트랜잭션이 시작된 뒤 다른 트랜잭션이 바꾸고 커밋했으므로, 갱신하려 하면 ORA-08177(직렬화 불가) 오류가 난다. 애플리케이션은 롤백하고 다시 시도해야 한다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u07-c02-q4",
   "conceptId": "qp3-u07-c02",
   "type": "mc",
   "stem": "다음 상황에서 세션 1에 나타난 현상은?",
   "code": "시각 | 세션 1                                  | 세션 2\n-----+-----------------------------------------+-----------------------------\nt1   | SELECT COUNT(*) FROM 주문               |\n     | WHERE 주문일자 = '20261201'  → 10       |\nt2   |                                         | INSERT INTO 주문 ...\n     |                                         | (주문일자 = '20261201') 1건\nt3   |                                         | COMMIT\nt4   | SELECT COUNT(*) FROM 주문               |\n     | WHERE 주문일자 = '20261201'  → 11       |",
   "choices": [
    "Phantom Read",
    "Dirty Read",
    "Lost Update",
    "교착상태(Deadlock)"
   ],
   "answer": 0,
   "explanation": "같은 조건으로 두 번 조회하는 사이에 다른 트랜잭션이 새 행을 입력하고 커밋해, 처음에 없던 행이 나타났으므로 Phantom Read다. 커밋된 데이터를 읽었으므로 Dirty Read가 아니다. 이미 있던 행의 값이 바뀌었다면 Non-Repeatable Read다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u07-c02-q5",
   "conceptId": "qp3-u07-c02",
   "type": "mc",
   "stem": "세션 2가 계좌 A의 잔고를 1,000에서 800으로 바꾸고 아직 커밋하지 않았다. 세션 1이 계좌 A의 잔고를 일반 SELECT로 조회할 때의 동작으로 옳은 것은? (두 DBMS 모두 기본 격리성 수준이며, SQL Server의 READ_COMMITTED_SNAPSHOT은 OFF)",
   "choices": [
    "Oracle은 세션 2가 끝날 때까지 기다리고, SQL Server는 바로 1,000을 읽는다",
    "둘 다 세션 2가 끝날 때까지 기다린다",
    "둘 다 바로 800을 읽는다",
    "Oracle은 바로 1,000을 읽고, SQL Server는 세션 2가 끝날 때까지 기다린다"
   ],
   "answer": 3,
   "explanation": "Oracle은 조회에 Lock을 쓰지 않고 Undo로 변경 전 값을 만들어 읽으므로 기다리지 않는다. SQL Server는 기본 설정에서 공유 Lock을 걸고 읽는데, 세션 2의 배타 Lock과 호환되지 않아 기다린다. 800을 읽으면 Dirty Read이므로 Read Committed에서는 일어나지 않는다.",
   "difficulty": 3
  },
  {
   "id": "qp3-u07-c02-q6",
   "conceptId": "qp3-u07-c02",
   "type": "short",
   "stem": "세 가지 이상 현상(Dirty Read, Non-Repeatable Read, Phantom Read)을 모두 막는 격리성 수준으로 바꾸려고 한다. 빈칸에 들어갈 영문 키워드를 쓰시오. (Oracle과 SQL Server 모두 지원)",
   "code": "SET TRANSACTION ISOLATION LEVEL ( ㉠ );",
   "answers": [
    [
     "SERIALIZABLE"
    ]
   ],
   "explanation": "Serializable은 ANSI 표준의 가장 높은 격리성 수준으로 세 현상을 모두 막는다. 일관성은 가장 높지만 동시성이 떨어지고, Oracle에서는 직렬화할 수 없으면 ORA-08177 오류가 날 수 있으므로 재시도 처리가 필요하다.",
   "difficulty": 1
  },
  {
   "id": "qp3-u07-c03-q1",
   "conceptId": "qp3-u07-c03",
   "type": "short",
   "stem": "비관적 동시성 제어에 쓰는 FOR UPDATE의 옵션이다. 빈칸 ㉠, ㉡에 들어갈 영문 키워드를 쓰시오.",
   "code": "(가) 좌석이 이미 잠겨 있으면 기다리지 않고 바로 오류를 받아 안내한다\nSELECT * FROM 좌석 WHERE 좌석번호 = :no FOR UPDATE ( ㉠ )\n\n(나) 작업 큐에서 다른 프로그램이 잠근 행은 건너뛰고 나머지를 가져온다\nSELECT * FROM 작업큐 WHERE 상태 = '대기' FOR UPDATE ( ㉡ )",
   "labels": [
    "㉠",
    "㉡"
   ],
   "answers": [
    [
     "NOWAIT"
    ],
    [
     "SKIP LOCKED"
    ]
   ],
   "explanation": "NOWAIT는 행이 잠겨 있으면 기다리지 않고 바로 오류를 돌려주므로 사용자에게 곧바로 알릴 수 있다. SKIP LOCKED는 잠긴 행을 건너뛰므로 여러 프로그램이 큐에서 서로 다른 작업을 가져갈 때 쓴다. 아무 옵션도 없으면 Lock이 풀릴 때까지 기다린다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u07-c03-q2",
   "conceptId": "qp3-u07-c03",
   "type": "mc",
   "stem": "다음 프로그램이 낙관적 동시성 제어로 Lost Update를 막도록 하려고 한다. (가)에 들어갈 조건으로 가장 적절한 것은?",
   "code": "SELECT 적립포인트, 변경일시\nINTO   :point, :mod_ts\nFROM   고객 WHERE 고객번호 = :no;\n\n-- :point 로 새 적립포인트(:new_point)를 계산\n\nUPDATE 고객\nSET    적립포인트 = :new_point, 변경일시 = SYSTIMESTAMP\nWHERE  고객번호 = :no\nAND    (가);\n\nIF SQL%ROWCOUNT = 0 THEN\n  -- 다른 사용자가 먼저 수정했으므로 다시 조회하게 한다\nEND IF;",
   "choices": [
    "변경일시 < SYSTIMESTAMP",
    "변경일시 = :mod_ts",
    "변경일시 > :mod_ts",
    "적립포인트 = :new_point"
   ],
   "answer": 1,
   "explanation": "읽을 때의 변경일시와 지금의 변경일시가 같으면 그 사이에 아무도 수정하지 않은 것이므로 갱신하고, 다르면 0건이 갱신되어 충돌을 알 수 있다. 변경일시 < SYSTIMESTAMP는 거의 항상 참이라 확인하는 효과가 없다. 나머지 두 조건은 아무도 수정하지 않은 정상적인 경우에 오히려 갱신되지 않는다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u07-c03-q3",
   "conceptId": "qp3-u07-c03",
   "type": "mc",
   "stem": "Oracle의 기본 격리성 수준에서 세션 1의 쿼리가 계좌 1번부터 번호 순서로 읽으며 잔고를 더하고 있다. 세션 2가 t2~t3에 계좌이체를 커밋했다. 세션 1이 구한 총합은? (t0의 잔고는 1번 1,000, 2번 1,000이고 계좌는 둘뿐이다)",
   "code": "시각 | 세션 1                         | 세션 2\n-----+--------------------------------+------------------------------------\nt1   | SELECT SUM(잔고) FROM 계좌     |\n     | 시작, 1번 계좌를 읽음          |\nt2   |                                | 1번 계좌 -300, 2번 계좌 +300 UPDATE\nt3   |                                | COMMIT\nt4   | 2번 계좌를 읽고 결과 출력      |",
   "choices": [
    "2,000",
    "2,300",
    "1,700",
    "ORA-08177 오류가 나서 결과가 없다"
   ],
   "answer": 0,
   "explanation": "Oracle은 문장 수준 읽기 일관성을 보장하므로, 쿼리가 시작된 t1 시점의 값만 읽는다. t4에서 2번 계좌가 그 뒤에 바뀐 것을 알면 Undo로 변경 전 값 1,000을 만들어 읽으므로 합계는 2,000이다. 커밋된 최신 값을 그대로 읽었다면 1,000 + 1,300 = 2,300이라는 잘못된 값이 나왔을 것이다.",
   "difficulty": 3
  },
  {
   "id": "qp3-u07-c03-q4",
   "conceptId": "qp3-u07-c03",
   "type": "mc",
   "stem": "Snapshot too old(ORA-01555) 오류를 줄이는 방법으로 적절하지 않은 것은?",
   "choices": [
    "오래 걸리는 쿼리를 튜닝해 수행 시간을 줄인다",
    "Undo 공간과 Undo 보존 시간을 늘린다",
    "커서를 열고 읽는 루프 안에서 한 건 처리할 때마다 커밋한다",
    "대량 조회 작업을 변경이 적은 시간대로 옮긴다"
   ],
   "answer": 2,
   "explanation": "이 오류는 쿼리 시작 시점의 블록을 만들 Undo가 덮어써졌을 때 난다. 커밋된 트랜잭션의 Undo는 다시 쓸 수 있으므로, 커서가 아직 읽고 있는데 자주 커밋하면 필요한 Undo가 덮어써질 가능성이 커진다. 나머지는 모두 Undo가 필요한 시간을 줄이거나 Undo를 더 오래 보존하는 방법이다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u07-c03-q5",
   "conceptId": "qp3-u07-c03",
   "type": "mc",
   "stem": "잔고가 1,000인 계좌에 두 세션이 각각 100과 200을 입금한다. (가)와 (나)에서 두 세션이 모두 커밋한 뒤의 최종 잔고로 옳은 것은? (Oracle, Read Committed)",
   "code": "(가) 두 세션이 먼저 SELECT로 잔고 1,000을 각자 변수 :bal에 저장했다.\n     세션 1: UPDATE 계좌 SET 잔고 = :bal + 100 WHERE 계좌번호 = 'A'; COMMIT;\n     그 뒤\n     세션 2: UPDATE 계좌 SET 잔고 = :bal + 200 WHERE 계좌번호 = 'A'; COMMIT;\n\n(나) 세션 1: UPDATE 계좌 SET 잔고 = 잔고 + 100 WHERE 계좌번호 = 'A';\n     세션 2: UPDATE 계좌 SET 잔고 = 잔고 + 200 WHERE 계좌번호 = 'A'; (대기)\n     세션 1: COMMIT;\n     세션 2: COMMIT;",
   "choices": [
    "(가) 1,300, (나) 1,300",
    "(가) 1,200, (나) 1,300",
    "(가) 1,200, (나) 1,200",
    "(가) 1,100, (나) 1,300"
   ],
   "answer": 1,
   "explanation": "(가)에서 세션 2는 예전에 읽어 둔 1,000에 200을 더해 1,200으로 덮어쓰므로 세션 1의 100이 사라진다(Lost Update). (나)에서 세션 2는 행 Lock이 풀릴 때까지 기다린 뒤 최신 잔고 1,100에 200을 더하므로 1,300이 된다. 값을 읽어 와 계산하려면 FOR UPDATE나 변경일시 비교가 필요하다.",
   "difficulty": 3
  },
  {
   "id": "qp3-u07-c03-q6",
   "conceptId": "qp3-u07-c03",
   "type": "mc",
   "stem": "초당 수백 건의 주문이 동시에 입력된다. 주문번호는 유일하기만 하면 되고 중간에 빈 번호가 있어도 된다. 가장 적절한 채번 방식은?",
   "choices": [
    "채번 테이블의 행을 UPDATE해 번호를 얻고, 주문 입력 트랜잭션이 끝날 때 함께 커밋한다",
    "주문 테이블에서 MAX(주문번호) + 1을 조회해 입력한다",
    "주문 테이블을 배타 모드로 잠근 뒤 MAX(주문번호) + 1을 구한다",
    "시퀀스를 사용한다"
   ],
   "answer": 3,
   "explanation": "시퀀스는 트랜잭션의 커밋·롤백과 관계없이 번호를 내주므로 다른 세션을 기다리게 하지 않는다. 빈 번호가 생길 수 있지만 문제의 조건에서 허용된다. 채번 테이블은 한 행의 Lock을 커밋까지 잡아 입력이 줄을 서고, MAX + 1은 동시에 같은 번호를 얻어 중복 오류가 난다. 테이블을 배타 모드로 잠그면 동시 입력이 불가능하다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u08-c01-q1",
   "conceptId": "qp3-u08-c01",
   "type": "short",
   "stem": "다음 실행계획대로 수행되도록 힌트의 빈칸을 채우시오.",
   "code": "SELECT /*+ LEADING(C) USE_NL( ㉠ )\n           INDEX(C 고객_X1) INDEX(O ㉡ ) */\n       C.고객명, O.주문번호, O.주문금액\nFROM   고객 C, 주문 O\nWHERE  C.고객등급 = 'VIP'\nAND    O.고객번호 = C.고객번호\nAND    O.주문일자 >= TO_DATE('20261201', 'YYYYMMDD')\n\n----------------------------------------------------------\n| Id | Operation                             | Name    |\n----------------------------------------------------------\n|  0 | SELECT STATEMENT                      |         |\n|  1 |  NESTED LOOPS                         |         |\n|  2 |   NESTED LOOPS                        |         |\n|  3 |    TABLE ACCESS BY INDEX ROWID BATCHED| 고객    |\n|* 4 |     INDEX RANGE SCAN                  | 고객_X1 |\n|* 5 |    INDEX RANGE SCAN                   | 주문_X2 |\n|  6 |   TABLE ACCESS BY INDEX ROWID         | 주문    |\n----------------------------------------------------------",
   "labels": [
    "㉠",
    "㉡"
   ],
   "answers": [
    [
     "O"
    ],
    [
     "주문_X2"
    ]
   ],
   "explanation": "실행계획에서 고객을 먼저 읽고 주문을 나중에 조인하므로 USE_NL에는 Inner 테이블인 주문의 별칭 O를 쓴다. 주문은 주문_X2를 Range Scan하므로 INDEX 힌트에 이 이름을 적는다. FROM 절에서 별칭을 주었으면 힌트에도 테이블 이름이 아니라 별칭을 써야 한다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u08-c01-q2",
   "conceptId": "qp3-u08-c01",
   "type": "short",
   "stem": "다음 트레이스의 비효율을 없애기 위해 인덱스를 새로 만든다. 스캔 범위와 테이블 액세스를 모두 최소로 줄이도록 ㉠, ㉡에 들어갈 칼럼 이름을 차례로 쓰시오.",
   "code": "SELECT 주문번호, 주문금액, 배송지\nFROM   주문\nWHERE  고객번호 = 'C100'\nAND    주문일자 BETWEEN '20260101' AND '20261231'\nAND    주문상태 = '취소'\n\nRows    Row Source Operation\n------  ------------------------------------------\n   120  TABLE ACCESS BY INDEX ROWID 주문 (cr=10060)\n 10000   INDEX RANGE SCAN 주문_X1 (cr=60)\n\n현재 인덱스 : 주문_X1 (고객번호, 주문일자)\n새 인덱스   : 주문_X2 (고객번호, ㉠, ㉡)",
   "labels": [
    "㉠",
    "㉡"
   ],
   "answers": [
    [
     "주문상태"
    ],
    [
     "주문일자"
    ]
   ],
   "explanation": "인덱스에서 찾은 10,000건 가운데 9,880건이 테이블에서 주문상태 조건으로 버려지므로 주문상태를 인덱스에 넣어야 한다. 등치 조건인 주문상태를 범위 조건인 주문일자보다 앞에 두면 세 조건이 모두 액세스 조건이 되어 120건만 스캔한다. 주문일자를 앞에 두면 테이블 액세스는 줄지만 인덱스에서 10,000건을 그대로 스캔한다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u08-c01-q3",
   "conceptId": "qp3-u08-c01",
   "type": "short",
   "stem": "VIP 고객 몇 명의 주문 집계만 필요한데, 인라인 뷰 V가 주문 전체를 먼저 집계하고 있다. V를 메인 쿼리와 합치지 않은 채(㉠) 조인 조건을 V 안으로 밀어 넣어(㉡) 아래 실행계획이 나오게 하는 힌트 이름을 쓰시오.",
   "code": "SELECT /*+ LEADING(C) USE_NL(V) ㉠(V) ㉡(V) */\n       C.고객명, V.총주문금액\nFROM   고객 C\n     , (SELECT 고객번호, SUM(주문금액) AS 총주문금액\n        FROM   주문 GROUP BY 고객번호) V\nWHERE  C.고객등급 = 'VIP'\nAND    V.고객번호 = C.고객번호\n\n-- 실행계획 (일부 단계 생략)\nNESTED LOOPS\n  TABLE ACCESS BY INDEX ROWID BATCHED  고객\n    INDEX RANGE SCAN                   고객_X1\n  VIEW PUSHED PREDICATE\n    ...\n      INDEX RANGE SCAN                 주문_X1\n        access(\"고객번호\"=\"C\".\"고객번호\")",
   "labels": [
    "㉠",
    "㉡"
   ],
   "answers": [
    [
     "NO_MERGE",
     "NO_MERGE(V)"
    ],
    [
     "PUSH_PRED",
     "PUSH_PRED(V)"
    ]
   ],
   "explanation": "NO_MERGE는 뷰 머징을 막아 V를 독립된 블록으로 남기고, PUSH_PRED는 조인 조건 V.고객번호 = C.고객번호를 뷰 안으로 밀어 넣는다. 그러면 VIP 고객마다 주문_X1로 그 고객의 주문만 읽어 집계한다. 실행계획의 VIEW PUSHED PREDICATE가 조인 조건 Pushdown이 일어났다는 표시다.",
   "difficulty": 3
  },
  {
   "id": "qp3-u08-c01-q4",
   "conceptId": "qp3-u08-c01",
   "type": "mc",
   "stem": "고객(C)을 먼저 읽고 주문(O)과 조인하려고 한다. 주문은 수천만 건이고 조인 칼럼에 주문_X1 인덱스가 있다. 서로 상충하는 힌트를 함께 써서 감점될 수 있는 것은?",
   "choices": [
    "/*+ LEADING(C O) USE_NL(O) INDEX(O 주문_X1) */",
    "/*+ LEADING(C O) USE_NL(O) FULL(O) */",
    "/*+ LEADING(C O) USE_HASH(O) FULL(O) */",
    "/*+ LEADING(C O) USE_NL(O) INDEX(C 고객_X1) */"
   ],
   "answer": 1,
   "explanation": "NL 조인은 바깥 행마다 Inner 테이블을 찾아가므로 Inner 쪽 인덱스가 있어야 효율적이다. 그런데 FULL(O)를 지정하면 고객 한 명마다 주문 전체를 읽게 되어 USE_NL을 쓴 의도와 충돌한다. 해시 조인은 테이블을 한 번만 읽으므로 FULL과 잘 맞고, 고객에 대한 INDEX 힌트도 드라이빙 테이블의 접근 방법을 정하는 것이라 충돌하지 않는다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u08-c01-q5",
   "conceptId": "qp3-u08-c01",
   "type": "mc",
   "stem": "고객과 고객연락처는 1:M이며, 연락처가 없는 고객도 있고 집 전화만 등록한 고객도 있다. VIP 고객을 빠짐없이 출력하고 휴대폰 번호가 있으면 함께 보여 주려 한다. 결과가 옳은 SQL은? (휴대폰은 고객마다 많아야 1건)",
   "choices": [
    "SELECT C.고객명, K.번호 FROM 고객 C LEFT OUTER JOIN 고객연락처 K ON K.고객번호 = C.고객번호 AND K.유형 = '휴대폰' WHERE C.등급 = 'VIP'",
    "SELECT C.고객명, K.번호 FROM 고객 C LEFT OUTER JOIN 고객연락처 K ON K.고객번호 = C.고객번호 WHERE C.등급 = 'VIP' AND K.유형 = '휴대폰'",
    "SELECT C.고객명, K.번호 FROM 고객 C INNER JOIN 고객연락처 K ON K.고객번호 = C.고객번호 AND K.유형 = '휴대폰' WHERE C.등급 = 'VIP'",
    "SELECT C.고객명, K.번호 FROM 고객 C LEFT OUTER JOIN 고객연락처 K ON K.고객번호 = C.고객번호 WHERE C.등급 = 'VIP' AND (K.유형 = '휴대폰' OR K.유형 IS NULL)"
   ],
   "answer": 0,
   "explanation": "선택 관계이므로 Outer 조인을 쓰고, 휴대폰 조건은 ON 절에 두어야 짝이 없는 고객도 번호가 NULL인 행으로 남는다. 이 조건을 WHERE에 쓰면 K.유형이 NULL인 행이 제거되어 Inner 조인과 같아진다. OR K.유형 IS NULL을 붙여도 집 전화만 있는 고객은 유형이 '집전화'인 행이 걸러져 빠진다.",
   "difficulty": 3
  },
  {
   "id": "qp3-u08-c01-q6",
   "conceptId": "qp3-u08-c01",
   "type": "short",
   "stem": "주문일시는 DATE 타입이고 시각까지 저장되며, 주문일시로 시작하는 인덱스가 있다. 다음 조건을 인덱스를 정상적으로 사용하도록 고칠 때 빈칸을 채우시오.",
   "code": "[고치기 전]\nWHERE  TO_CHAR(주문일시, 'YYYYMM') = '202612'\n\n[고친 후]\nWHERE  주문일시 >= TO_DATE('20261201', 'YYYYMMDD')\nAND    주문일시 <  ( ㉠ )('( ㉡ )', 'YYYYMMDD')",
   "labels": [
    "㉠",
    "㉡"
   ],
   "answers": [
    [
     "TO_DATE"
    ],
    [
     "20270101"
    ]
   ],
   "explanation": "칼럼을 TO_CHAR로 가공하면 인덱스 범위 스캔을 할 수 없으므로 칼럼은 그대로 두고 비교값을 DATE로 만든다. 부등호가 <이므로 다음 달 1일인 2027년 1월 1일 0시를 쓰면 12월 31일 23시 59분 59초까지 모두 포함된다. DATE 칼럼을 문자 리터럴과 비교하는 것은 공식 안내에 나온 감점 예다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u08-c02-q1",
   "conceptId": "qp3-u08-c02",
   "type": "short",
   "stem": "다음 루프 프로그램을 같은 결과를 내는 One SQL로 바꾸려고 한다. 빈칸을 채우시오. (고객결제집계는 비어 있고, 결제금액은 NULL이 아니다)",
   "code": "[바꾸기 전: 의사 코드]\n결제를 고객번호 순으로 한 건씩 읽는 루프:\n    고객번호가 바뀌면 앞 고객의 카드합계, 현금합계를\n        고객결제집계에 INSERT하고 두 합계를 0으로 초기화\n    IF 결제수단 = '카드' THEN 카드합계에 결제금액을 더함\n    ELSIF 결제수단 = '현금' THEN 현금합계에 결제금액을 더함\n루프가 끝나면 마지막 고객을 INSERT\n\n[바꾼 후]\nINSERT INTO 고객결제집계 (고객번호, 카드합계, 현금합계)\nSELECT 고객번호\n     , SUM( ㉠ WHEN 결제수단 = '카드' THEN 결제금액 ㉡ 0 END)\n     , SUM( ㉠ WHEN 결제수단 = '현금' THEN 결제금액 ㉡ 0 END)\nFROM   결제\nGROUP BY ( ㉢ )",
   "labels": [
    "㉠",
    "㉡",
    "㉢"
   ],
   "answers": [
    [
     "CASE"
    ],
    [
     "ELSE"
    ],
    [
     "고객번호"
    ]
   ],
   "explanation": "루프의 IF 분기는 집계 함수 안의 CASE로 바꾸고, 고객번호가 바뀔 때마다 저장하던 누적은 GROUP BY 고객번호로 바꾼다. 원래 코드는 해당 결제수단이 없는 고객의 합계를 0으로 저장하므로 ELSE 0이 있어야 결과가 같다. 건별 INSERT가 문장 한 번으로 줄어 Call 부하가 사라진다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u08-c02-q2",
   "conceptId": "qp3-u08-c02",
   "type": "short",
   "stem": "게시글 목록을 한 페이지에 20건씩 보여 준다. 필요한 만큼만 읽고 멈추는 페이징 SQL이 되도록 빈칸을 채우시오.",
   "code": "SELECT *\nFROM  (SELECT ROWNUM NO, A.*\n       FROM  (SELECT 게시글번호, 제목, 등록일시\n              FROM   게시글\n              WHERE  게시판코드 = :bd\n              ORDER BY 등록일시 DESC, 게시글번호 DESC) A\n       WHERE  ( ㉠ ) <= :page * 20)\nWHERE  NO >= (:page - 1) * 20 + ( ㉡ )",
   "labels": [
    "㉠",
    "㉡"
   ],
   "answers": [
    [
     "ROWNUM"
    ],
    [
     "1"
    ]
   ],
   "explanation": "정렬된 뷰 바로 바깥에서 ROWNUM <= :page * 20으로 잘라야 COUNT STOPKEY가 작동해 필요한 행까지만 읽는다. 여기서 별칭 NO는 같은 블록의 WHERE에서 쓸 수 없다. 1페이지는 1번, 2페이지는 21번부터 시작하므로 시작 번호에는 1을 더한다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u08-c02-q3",
   "conceptId": "qp3-u08-c02",
   "type": "short",
   "stem": "주문.상품코드는 NULL을 허용하며, 화면에서 상품코드(:prd)를 입력하지 않으면 전체를, 입력하면 그 상품만 조회한다. 각 경우에 알맞은 인덱스를 쓰면서 결과가 정확하도록 빈칸을 채우시오.",
   "code": "SELECT 주문번호, 상품코드, 주문금액\nFROM   주문\nWHERE  :prd IS NULL\nAND    주문일자 = :dt\n( ㉠ )\nSELECT 주문번호, 상품코드, 주문금액\nFROM   주문\nWHERE  :prd IS ( ㉡ )\nAND    상품코드 = :prd\nAND    주문일자 = :dt",
   "labels": [
    "㉠",
    "㉡"
   ],
   "answers": [
    [
     "UNION ALL"
    ],
    [
     "NOT NULL"
    ]
   ],
   "explanation": "두 분기의 조건 :prd IS NULL과 :prd IS NOT NULL은 동시에 참이 될 수 없으므로 중복이 생기지 않는다. 그래서 중복 제거를 위한 소트가 필요 없는 UNION ALL을 쓴다. 상품코드 = NVL(:prd, 상품코드)로 한 문장에 합치면 상품코드가 NULL인 주문이 전체 조회에서 빠진다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u08-c02-q4",
   "conceptId": "qp3-u08-c02",
   "type": "mc",
   "stem": "오전마다 CPU 사용률이 급증하는 시스템에서 다음 내용을 확인했다. 가장 근본적인 대책은?",
   "code": "- 초당 하드 파싱 횟수가 매우 많고 라이브러리 캐시 경합 대기가 크다\n- 공유 풀에 아래와 같은 SQL이 수만 개 있고, 각각 실행 횟수는 1이다\n    SELECT * FROM 고객 WHERE 고객번호 = 'C000017'\n    SELECT * FROM 고객 WHERE 고객번호 = 'C004521'\n    SELECT * FROM 고객 WHERE 고객번호 = 'C093310'\n- 각 SQL은 PK 인덱스를 사용하며 블록을 3~4개만 읽는다",
   "choices": [
    "고객 테이블에 인덱스를 추가해 SQL당 읽는 블록 수를 줄인다",
    "ArraySize를 늘려 Fetch Call 횟수를 줄인다",
    "고객 테이블을 파티셔닝해 한 번에 읽는 범위를 줄인다",
    "애플리케이션에서 고객번호를 바인드 변수로 바꾸어 커서를 공유하게 한다"
   ],
   "answer": 3,
   "explanation": "조건값만 다른 SQL이 값마다 따로 하드 파싱되고 있으므로, 바인드 변수를 써서 하나의 커서를 공유하게 해야 한다. 각 SQL은 이미 PK로 몇 블록만 읽고 한 건만 가져오므로 인덱스 추가, ArraySize 확대, 파티셔닝으로는 하드 파싱 부하가 줄지 않는다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u08-c02-q5",
   "conceptId": "qp3-u08-c02",
   "type": "mc",
   "stem": "인기 상품을 주문할 때 `enq: TX - row lock contention` 대기가 길게 나타났다. 하나의 트랜잭션이 다음 순서로 처리될 때, 대기를 줄이는 가장 적절한 개선은?",
   "code": "1. UPDATE 상품재고 SET 재고 = 재고 - 1 WHERE 상품코드 = :prd\n2. 추천 상품 목록을 만들기 위한 집계 쿼리 수행 (약 3초)\n3. INSERT INTO 주문 ...\n4. COMMIT",
   "choices": [
    "상품재고의 상품코드에 비트맵 인덱스를 추가한다",
    "재고 UPDATE 앞에 상품재고 테이블 전체를 배타 모드로 잠근다",
    "추천 상품 집계를 트랜잭션 밖으로 빼고, 재고 UPDATE를 커밋 직전에 수행한다",
    "재고 UPDATE에 병렬 힌트를 지정해 더 많은 프로세스로 처리한다"
   ],
   "answer": 2,
   "explanation": "재고 행의 Lock은 1단계에서 걸려 4단계의 커밋까지 유지되므로, 3초짜리 집계가 그대로 다른 주문의 대기 시간이 된다. 재고와 관계없는 작업을 밖으로 빼고 UPDATE를 커밋 직전에 두면 Lock을 잡는 시간이 크게 줄어든다. 비트맵 인덱스와 테이블 잠금, 병렬 DML은 모두 잠그는 범위를 넓혀 경합을 키운다.",
   "difficulty": 3
  },
  {
   "id": "qp3-u08-c02-q6",
   "conceptId": "qp3-u08-c02",
   "type": "mc",
   "stem": "다음 제약 사항이 주어진 실기 문제에서 감점되는 답안은?",
   "code": "- 고객과 최근상담은 선택 관계이며, 상담 이력이 없는 고객도 출력해야 한다\n- 가입일시는 DATE 타입이다\n- 병렬 처리는 고려하지 않는다\n- 고객_X1 (가입일시) 인덱스가 있다",
   "choices": [
    "고객과 최근상담을 Outer 조인으로 연결했다",
    "가입일시 조건의 비교값을 TO_DATE로 만들었다",
    "조회가 빨라지도록 /*+ FULL(C) PARALLEL(C 4) */ 힌트를 사용했다",
    "/*+ INDEX(C 고객_X1) */ 힌트로 고객_X1을 쓰도록 지정했다"
   ],
   "answer": 2,
   "explanation": "병렬 처리를 고려하지 않는다는 제약이 있는데 PARALLEL 힌트를 쓰면, 더 빨라지더라도 제약 사항을 어긴 것이므로 감점된다. 선택 관계에 Outer 조인을 쓰고, DATE 칼럼을 DATE 값과 비교하고, 실제로 있는 인덱스를 힌트로 지정한 것은 모두 유의 사항에 맞는 작성법이다.",
   "difficulty": 2
  }
 ]
}
);
