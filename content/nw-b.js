window.BB_CONTENT.push(
{
 "file": "nw-b",
 "concepts": [
  {
   "id": "nw3-u01-c14",
   "summary": "물리 설계는 논리 모델을 실제 DBMS에 저장할 수 있는 테이블·칼럼·저장 공간으로 옮기는 단계이다. 데이터 타입 선택, 테이블의 저장 형태, 블록·익스텐트·세그먼트·테이블스페이스의 관계가 자주 나온다.",
   "body": "## 물리 설계에서 정하는 것\n논리 모델은 업무 용어로 그린 그림이다. 물리 설계에서는 이것을 특정 DBMS에 실제로 만들 수 있는 모양으로 바꾼다.\n\n| 논리 모델 | 물리 모델 |\n|---|---|\n| 엔터티(개체) | 테이블 |\n| 속성 | 칼럼 (영문 물리 이름, 데이터 타입, 길이, NULL 여부) |\n| 주식별자 | 기본키(PK) |\n| 관계 | 외래키(FK) |\n\n그다음 저장 레코드의 형식, 테이블의 저장 형태와 저장 위치, 인덱스 같은 접근 경로를 정한다. 접근 경로는 자주 쓰는 조회 조건을 보고 정한다.\n\n## 데이터 타입 고르기 (Oracle 기준)\n| 타입 | 특징 | 알맞은 값 |\n|---|---|---|\n| CHAR(n) | 고정 길이. 짧은 값은 뒤를 공백으로 채운다 | 길이가 항상 같은 코드 (성별, 우편번호) |\n| VARCHAR2(n) | 가변 길이. 들어온 만큼만 저장한다. 다른 DBMS는 VARCHAR | 이름, 주소처럼 길이가 제각각인 값 |\n| NUMBER(p, s) | 전체 p자리, 소수점 아래 s자리 숫자 | 금액, 수량처럼 계산할 값 |\n| DATE | 날짜와 시각(초까지) | 주문일시, 가입일 |\n\n전화번호처럼 숫자로만 되어 있어도 계산하지 않고 앞자리 0을 지켜야 하는 값은 문자 타입으로 둔다.\n\n## 저장 공간의 단위\nOracle은 저장 공간을 논리적으로 네 단계로 나눈다. 작은 것부터 쓰면 다음과 같다.\n\n| 단위 | 뜻 |\n|---|---|\n| 데이터 블록(Block) | 입출력의 최소 단위. 페이지라고도 한다 |\n| 익스텐트(Extent) | 논리적으로 연속된 블록의 묶음 |\n| 세그먼트(Segment) | 테이블이나 인덱스 하나의 데이터를 담는 익스텐트의 모음 |\n| 테이블스페이스(Tablespace) | 세그먼트를 담는 논리적 저장 공간 |\n\n- 테이블스페이스는 논리적 공간이고, 실제 디스크에는 **데이터 파일**로 저장된다. 테이블스페이스 하나는 데이터 파일 하나 이상으로 이루어진다.\n- 세그먼트는 같은 테이블스페이스의 여러 데이터 파일에 걸칠 수 있지만, 여러 테이블스페이스에 걸칠 수는 없다. 익스텐트 하나는 데이터 파일 하나 안에만 있다.\n\n계산 예: 블록이 8KB이고 익스텐트 하나가 블록 8개이면 익스텐트는 8 × 8 = 64KB이다. 이런 익스텐트 3개를 가진 세그먼트는 64 × 3 = 192KB이다.\n\n## 데이터베이스를 이루는 파일\n| 파일 | 역할 |\n|---|---|\n| 데이터 파일 | 테이블과 인덱스의 데이터를 저장한다 |\n| 온라인 리두 로그 파일 | 데이터베이스의 변경 내용을 기록한다. 장애가 났을 때 복구에 쓴다 |\n| 컨트롤 파일 | 데이터 파일과 로그 파일의 위치 등 물리적 구성 정보를 기록한다 |\n\n## 테이블의 저장 형태\n| 종류 | 특징 |\n|---|---|\n| 일반 테이블(힙) | 행을 정해진 순서 없이 빈 곳에 넣는다. 기본 형태이다 |\n| 클러스터드 인덱스 테이블 | 행을 기본키(또는 클러스터드 인덱스 키) 순서로 저장한다. Oracle의 IOT(Index-Organized Table)가 이와 비슷하다 |\n| 파티션 테이블 | 큰 테이블을 파티션 키로 나누어 저장한다 |\n| 외부 테이블(External) | 데이터는 DB 밖의 파일에 있고, DB에는 정의만 둔다. 파일을 테이블처럼 조회한다 |\n| 임시 테이블(Temporary) | 정의는 남지만 데이터는 트랜잭션이나 세션이 끝날 때까지만 유지된다 |\n\n> 암기: 블록 → 익스텐트 → 세그먼트 → 테이블스페이스. 앞의 것이 모여 뒤의 것이 된다.",
   "keyPoints": [
    "물리 설계에서 엔터티는 테이블, 속성은 칼럼, 주식별자는 기본키, 관계는 외래키가 된다.",
    "CHAR는 고정 길이, VARCHAR(Oracle은 VARCHAR2)는 가변 길이 문자 타입이다.",
    "저장 단위는 작은 것부터 블록, 익스텐트, 세그먼트, 테이블스페이스이다.",
    "테이블스페이스는 논리적 저장 공간이고, 실제로는 하나 이상의 데이터 파일에 저장된다.",
    "외부 테이블은 데이터가 DB 밖의 파일에 있고, 임시 테이블은 데이터가 트랜잭션이나 세션 동안만 유지된다."
   ],
   "sources": [
    {
     "title": "Oracle Database 19c Concepts - Logical Storage Structures",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/cncpt/logical-storage-structures.html"
    },
    {
     "title": "Oracle Database 19c Concepts - Physical Storage Structures",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/cncpt/physical-storage-structures.html"
    },
    {
     "title": "Oracle Database 19c Concepts - Tables and Table Clusters",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/cncpt/tables-and-table-clusters.html"
    }
   ]
  },
  {
   "id": "nw3-u03-c02",
   "summary": "저장 프로시저는 여러 SQL 문과 제어문을 하나로 묶어 이름을 붙이고 DBMS에 저장해 두는 프로그램이다. CREATE PROCEDURE의 구조, 매개변수 모드, 반복문, 커서 순서를 코드로 읽을 수 있어야 한다.",
   "body": "## 저장 프로시저란\n저장 프로시저(Stored Procedure)는 자주 쓰는 SQL 작업을 묶어 DBMS 안에 저장해 두고, 이름을 불러 실행하는 프로그램이다. 아래 내용은 Oracle PL/SQL 기준이다.\n\n| 장점 | 단점 |\n|---|---|\n| 여러 문장을 한 번의 호출로 처리해 통신량이 준다 | DBMS마다 문법이 달라 옮기기 어렵다 |\n| 같은 업무 규칙을 여러 프로그램이 함께 쓴다 | 디버깅과 버전 관리가 일반 코드보다 불편하다 |\n| 테이블 대신 프로시저 실행 권한만 줄 수 있다 | 처리가 DB 서버에 몰릴 수 있다 |\n\n## 기본 구조\n```\nCREATE OR REPLACE PROCEDURE 급여인상\n( p_사번 IN  NUMBER,\n  p_금액 IN  NUMBER,\n  p_결과 OUT NUMBER )\nIS\n  v_급여 사원.급여%TYPE;          -- 선언부\nBEGIN                             -- 실행부\n  SELECT 급여 INTO v_급여 FROM 사원 WHERE 사번 = p_사번;\n  v_급여 := v_급여 + p_금액;\n  UPDATE 사원 SET 급여 = v_급여 WHERE 사번 = p_사번;\n  p_결과 := v_급여;\n  COMMIT;\nEXCEPTION                         -- 예외부\n  WHEN NO_DATA_FOUND THEN ROLLBACK;\nEND;\n```\n\n- `OR REPLACE`는 같은 이름의 프로시저가 있으면 새 내용으로 바꾼다.\n- 머리 부분 다음에 `IS`(또는 `AS`)를 쓰고 바로 변수를 선언한다. 여기서는 DECLARE를 쓰지 않는다.\n- 매개변수의 타입에는 길이를 쓰지 않는다. `NUMBER(5)`가 아니라 `NUMBER`로 쓴다.\n- 대입은 `:=`, 같은지 비교는 `=`이다.\n- `사원.급여%TYPE`은 사원 테이블 급여 칼럼과 같은 타입이라는 뜻이다.\n- 실행부(BEGIN ~ END)는 반드시 있어야 하고, 예외부는 생략할 수 있다.\n\n## 매개변수 모드\n| 모드 | 방향 | 설명 |\n|---|---|---|\n| IN | 호출한 쪽 → 프로시저 | 값을 받는다. 모드를 쓰지 않으면 IN이다 |\n| OUT | 프로시저 → 호출한 쪽 | 결과를 돌려준다 |\n| IN OUT | 양쪽 | 값을 받아 쓰고, 바뀐 값을 돌려준다. MySQL은 INOUT으로 붙여 쓴다 |\n\n## SELECT INTO\n조회한 값을 변수에 넣는다. 결과가 **정확히 한 행**이어야 한다. 한 행도 없으면 NO_DATA_FOUND, 두 행 이상이면 TOO_MANY_ROWS 예외가 발생한다.\n\n## 조건문과 반복문\n```\nIF v_점수 >= 90 THEN v_등급 := 'A';\nELSIF v_점수 >= 80 THEN v_등급 := 'B';\nELSE v_등급 := 'C';\nEND IF;\n\nFOR i IN 1..5 LOOP          -- i는 1부터 5까지 1씩 증가\n  v_합 := v_합 + i;\nEND LOOP;\n\nWHILE v_n < 10 LOOP         -- 조건이 참인 동안 반복\n  v_n := v_n + 3;\nEND LOOP;\n\nLOOP                        -- EXIT WHEN 조건이 참이면 끝\n  v_n := v_n - 1;\n  EXIT WHEN v_n = 0;\nEND LOOP;\n```\nELSE IF가 아니라 `ELSIF`로 쓰는 점에 주의한다.\n\n## 커서(Cursor)\n여러 행의 결과를 한 행씩 처리할 때 쓴다. 순서는 **선언(CURSOR ~ IS) → 열기(OPEN) → 가져오기(FETCH) → 닫기(CLOSE)** 이다.\n```\nCURSOR c1 IS SELECT 급여 FROM 사원;   -- 선언부에 쓴다\n...\nOPEN c1;\nLOOP\n  FETCH c1 INTO v_급여;\n  EXIT WHEN c1%NOTFOUND;              -- 더 가져올 행이 없으면 끝\n  v_합 := v_합 + v_급여;\nEND LOOP;\nCLOSE c1;\n```\n\n## 실행과 삭제\n| 작업 | 형식 |\n|---|---|\n| 실행 (SQL*Plus) | `EXECUTE 이름(값);` 줄여서 `EXEC` |\n| 실행 (Oracle·MySQL) | `CALL 이름(값);` |\n| 삭제 | `DROP PROCEDURE 이름;` |\n\n> 암기: 커서는 선언 → OPEN → FETCH → CLOSE. FETCH 바로 다음에 %NOTFOUND를 검사한다.",
   "keyPoints": [
    "CREATE OR REPLACE PROCEDURE 이름(매개변수) IS 선언부 BEGIN 실행부 EXCEPTION 예외부 END; 구조이다.",
    "IN은 값을 받고, OUT은 결과를 돌려주며, IN OUT은 둘 다 한다. 생략하면 IN이다.",
    "SELECT INTO는 결과가 정확히 한 행이어야 한다. 없으면 NO_DATA_FOUND, 여러 행이면 TOO_MANY_ROWS가 발생한다.",
    "커서는 선언, OPEN, FETCH, CLOSE 순서로 쓴다.",
    "프로시저는 EXECUTE나 CALL로 실행하고 DROP PROCEDURE로 지운다."
   ],
   "sources": [
    {
     "title": "Oracle Database 19c PL/SQL Language Reference - CREATE PROCEDURE Statement",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/lnpls/CREATE-PROCEDURE-statement.html"
    },
    {
     "title": "Oracle Database 19c PL/SQL Language Reference - Cursors Overview",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/lnpls/cursors-overview.html"
    },
    {
     "title": "Oracle Database 19c PL/SQL Language Reference - Subprogram Parameters",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/lnpls/subprogram-parameters.html"
    }
   ]
  },
  {
   "id": "nw3-u03-c04",
   "summary": "느린 SQL을 고치려면 먼저 측정해야 한다. EXPLAIN PLAN, AUTOTRACE, SQL Trace와 TKPROF의 차이를 알고, 실행 계획을 읽는 순서와 스캔·조인 방식의 이름을 구별하는 것이 핵심이다.",
   "body": "## 측정 도구 비교 (Oracle)\n| 도구 | SQL 실행 여부 | 보여 주는 것 |\n|---|---|---|\n| EXPLAIN PLAN | 실행하지 않음 | 옵티마이저가 예상한 실행 계획. PLAN_TABLE에 저장된다 |\n| AUTOTRACE (SQL*Plus) | 옵션에 따라 다름 | 실행 계획과 실행 통계 |\n| SQL Trace | 실행하면서 기록 | 실제 수행한 횟수, 시간, 읽은 블록 수를 트레이스 파일에 남긴다 |\n| TKPROF | - | 트레이스 파일을 사람이 읽기 쉬운 보고서로 바꾸는 프로그램 |\n\nEXPLAIN PLAN으로 저장한 계획은 DBMS_XPLAN으로 본다.\n```\nEXPLAIN PLAN FOR SELECT * FROM 사원 WHERE 부서번호 = 10;\nSELECT * FROM TABLE(DBMS_XPLAN.DISPLAY);\n```\n\nAUTOTRACE는 `SET AUTOTRACE ON`으로 켠다. 결과·계획·통계가 함께 나온다.\n\n| 설정 | 나오는 것 |\n|---|---|\n| ON | 질의 결과 + 계획 + 통계 |\n| ON EXPLAIN | 질의 결과 + 계획 |\n| ON STATISTICS | 질의 결과 + 통계 |\n| TRACEONLY | 계획 + 통계 (질의 결과는 출력하지 않음) |\n\n통계의 consistent gets는 메모리에서 읽은 블록 수, physical reads는 디스크에서 읽은 블록 수이다. 돌려준 행 수에 비해 이 값이 지나치게 크면 고칠 여지가 있다.\n\nTKPROF 보고서는 단계를 **Parse(해석) · Execute(실행) · Fetch(가져오기)** 로 나누고, count(횟수), cpu, elapsed(경과 시간), disk, query, current, rows를 보여 준다.\n\nMySQL과 PostgreSQL은 SQL 앞에 `EXPLAIN`을 붙인다. MySQL 결과에서 type이 ALL이면 전체 테이블 스캔, key는 실제로 쓴 인덱스, rows는 읽을 것으로 예상한 행 수이다.\n\n## 실행 계획 읽는 순서\n들여쓰기가 깊은 쪽이 자식이다. 규칙은 두 가지이다.\n\n- 자식을 먼저 실행하고 그 결과를 부모에게 준다.\n- 같은 깊이의 형제는 위에 있는 것부터 실행한다.\n\n```\nId  Operation                       Name        Rows  Cost\n 0  SELECT STATEMENT                              20     9\n 1   SORT ORDER BY                                20     9\n 2    HASH JOIN                                   20     8\n 3     TABLE ACCESS FULL            부서           4     3\n 4     TABLE ACCESS BY INDEX ROWID  사원          20     5\n 5      INDEX RANGE SCAN            IX_입사일     20     2\n```\n2의 자식은 3과 4이고 위에 있는 3이 먼저이다. 4는 자식인 5를 먼저 실행한다. 따라서 순서는 **3 → 5 → 4 → 2 → 1 → 0** 이다.\n\nRows는 그 단계가 돌려줄 것으로 예상한 행 수(카디널리티), Cost는 예상 비용이다. 둘 다 실제 측정값이 아니라 추정값이다.\n\n## 스캔과 조인\n| 이름 | 뜻 |\n|---|---|\n| TABLE ACCESS FULL | 테이블 전체를 읽고 조건에 맞는 행을 거른다 |\n| INDEX UNIQUE SCAN | 유일 인덱스로 최대 한 건을 찾는다 |\n| INDEX RANGE SCAN | 인덱스에서 필요한 범위만 차례로 읽는다 |\n| NESTED LOOPS | 바깥 테이블의 행마다 안쪽 테이블을 찾는다. 적은 건수에 유리하다 |\n| SORT MERGE JOIN | 양쪽을 조인 칼럼으로 정렬한 뒤 합친다 |\n| HASH JOIN | 작은 쪽으로 해시 테이블을 만들고 큰 쪽을 대조한다. 대량의 등가(=) 조인에 유리하다 |\n\n전체 스캔이 늘 나쁜 것은 아니다. 테이블의 많은 부분을 읽어야 하면 전체 스캔이 더 빠를 수 있다.\n\n## 느려지는 흔한 원인과 고치는 법\n| 원인 | 고치는 법 |\n|---|---|\n| 조건 칼럼 가공: `SUBSTR(입사일자, 1, 4) = '2026'` | 칼럼을 그대로 둔다: `입사일자 BETWEEN '20260101' AND '20261231'` |\n| 앞쪽 %: `이름 LIKE '%수'` | 가능하면 `이름 LIKE '김%'`처럼 앞부분을 고정한다 |\n| 반복문 안에서 SQL을 건건이 호출 | 한 번의 SQL로 묶어 처리한다 |\n| 쓰지 않는 칼럼까지 `SELECT *` | 필요한 칼럼만 쓴다 |\n\n인덱스는 칼럼의 원래 값 순서로 만들어지므로, 칼럼을 가공하거나 앞 글자를 모르면 찾을 범위를 정할 수 없다.\n\n> 암기: EXPLAIN PLAN은 예상, SQL Trace는 실제, TKPROF는 정리.",
   "keyPoints": [
    "EXPLAIN PLAN은 SQL을 실행하지 않고 예상 실행 계획을 PLAN_TABLE에 저장한다.",
    "SQL Trace가 만든 트레이스 파일을 TKPROF로 읽기 쉽게 바꾼다.",
    "실행 계획은 자식 먼저, 형제끼리는 위에서 아래로 읽는다.",
    "Rows(카디널리티)와 Cost는 옵티마이저의 추정값이다.",
    "조건 칼럼을 함수로 가공하거나 LIKE 앞에 %를 쓰면 인덱스 범위 스캔을 하기 어렵다."
   ],
   "sources": [
    {
     "title": "Oracle Database 19c SQL Tuning Guide - Generating and Displaying Execution Plans",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/tgsql/generating-and-displaying-execution-plans.html"
    },
    {
     "title": "Oracle Database 19c SQL Tuning Guide - Performing Application Tracing",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/tgsql/performing-application-tracing.html"
    },
    {
     "title": "Oracle SQL*Plus User's Guide - Tuning SQL*Plus (AUTOTRACE)",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqpug/tuning-SQL-Plus.html"
    }
   ]
  },
  {
   "id": "np1-u01-c06",
   "summary": "C에서는 기본 자료형을 묶거나 이름을 바꿔 새 자료형을 만들 수 있다. typedef, enum, union, struct 키워드를 구별하고, enum 상수의 값과 구조체를 함수에 넘긴 결과를 추적하는 문제가 나온다.",
   "body": "## 네 키워드 구별\n| 키워드 | 하는 일 |\n|---|---|\n| typedef | 이미 있는 자료형에 새 이름(별칭)을 붙인다 |\n| enum | 이름 붙은 정수 상수들의 모음(열거형)을 만든다 |\n| struct | 여러 멤버를 각각의 공간에 묶는다(구조체) |\n| union | 여러 멤버가 같은 메모리를 함께 쓴다(공용체) |\n\n## typedef\n`typedef 기존자료형 새이름;` 순서로 쓴다.\n```c\ntypedef unsigned int UINT;          /* UINT a; 로 선언 가능 */\ntypedef struct {\n    int x, y;\n} Point;                            /* Point p; 로 선언 가능 */\n```\n새 자료형을 만드는 것이 아니라 이름만 하나 더 붙이는 것이다.\n\n## enum: 값이 정해지는 규칙\n- 첫 상수에 값을 쓰지 않으면 0이다.\n- 값을 쓰지 않은 상수는 **바로 앞 상수 + 1** 이다.\n- 중간에 값을 지정하면 그다음부터 그 값에서 다시 1씩 커진다.\n```c\nenum Color { RED, GREEN, BLUE = 7, BLACK };\n/* RED 0, GREEN 1, BLUE 7, BLACK 8 */\n```\nenum 상수는 정수이므로 `%d`로 출력하고 덧셈이나 배열 첨자에도 쓸 수 있다.\n\n## union: 메모리를 함께 쓴다\n```c\nunion Data {\n    int a;\n    int b;\n};\nunion Data d;\nd.a = 10;\nd.b = 20;                 /* 같은 자리를 덮어쓴다 */\nprintf(\"%d\", d.a);        /* 20 */\n```\n\n| 구분 | struct | union |\n|---|---|---|\n| 메모리 | 멤버마다 따로 | 모든 멤버가 같은 시작 위치를 공유 |\n| 크기 | 멤버 크기의 합 이상 | 가장 큰 멤버의 크기 이상 |\n| 동시에 보관하는 값 | 모든 멤버 | 한 번에 한 멤버 |\n\n\"이상\"이라고 쓴 이유는 컴파일러가 정렬을 위해 빈 바이트를 넣을 수 있기 때문이다.\n\n## 구조체 안의 구조체와 배열\n점(.)을 이어서 안쪽으로 들어간다.\n```c\ntypedef struct { int y, m; } Date;\ntypedef struct {\n    Date join;                      /* 구조체 안의 구조체 */\n    int score[3];                   /* 구조체 안의 배열 */\n} Member;\nMember k = { {2026, 3}, {70, 80, 90} };\n/* k.join.y 는 2026, k.score[1] 은 80 */\n```\n\n## 함수에 넘기기: 값과 주소\n```c\nvoid f(Point p)  { p.x = 100; }     /* 복사본만 바뀐다 */\nvoid g(Point *p) { p->x = 100; }    /* 원본이 바뀐다 */\n\nPoint a = {1, 2};\nf(a);      /* a.x 는 그대로 1 */\ng(&a);     /* a.x 는 100 */\n```\n매개변수에 `*`가 있고 호출할 때 `&`를 붙였으면 원본이 바뀐다. 구조체를 통째로 넘기면 안에 든 배열도 함께 복사되므로 원본 배열은 바뀌지 않는다.\n\n> 추적 요령: enum은 상수 옆에 숫자를 모두 적어 놓고 시작한다. 함수 호출은 `&`가 있는지부터 본다.",
   "keyPoints": [
    "typedef는 기존 자료형에 새 이름을 붙인다. 형식은 typedef 기존자료형 새이름; 이다.",
    "enum의 첫 상수는 0이고, 값을 쓰지 않은 상수는 바로 앞 상수보다 1 크다.",
    "union은 모든 멤버가 같은 메모리를 공유해 한 번에 한 멤버의 값만 보관한다.",
    "구조체를 값으로 넘기면 복사본만 바뀌고, 주소로 넘기면 원본이 바뀐다."
   ],
   "sources": [
    {
     "title": "cppreference - Enumerations (C)",
     "url": "https://en.cppreference.com/w/c/language/enum"
    },
    {
     "title": "cppreference - Union declaration (C)",
     "url": "https://en.cppreference.com/w/c/language/union"
    }
   ]
  },
  {
   "id": "np1-u04-c01",
   "summary": "화면 구현 문제는 HTML 태그의 속성, CSS 속성 이름, JavaScript의 DOM 메서드를 빈칸에 직접 쓰게 한다. 자주 나오는 코드 모양을 통째로 익히고, 입력값 검사 코드의 결과를 추적할 수 있어야 한다.",
   "body": "## HTML: 입력 양식 코드\n```html\n<form action=\"/join\" method=\"post\">\n  <label for=\"uid\">아이디</label>\n  <input type=\"text\" id=\"uid\" name=\"uid\">\n  <input type=\"password\" id=\"pw\" name=\"pw\">\n  <input type=\"submit\" value=\"가입\">\n</form>\n<a href=\"help.html\">도움말</a>\n<img src=\"logo.png\" alt=\"회사 로고\">\n```\n\n| 빈칸에 나오는 속성 | 뜻 |\n|---|---|\n| form의 action | 입력한 데이터를 보낼 주소 |\n| form의 method | 전송 방식. get(기본값, 주소 뒤에 붙음) 또는 post(요청 본문에 담음) |\n| input의 type | 입력 종류. text, password, checkbox, radio, submit 등 |\n| input의 name | 서버로 보낼 때 쓰는 데이터 이름 |\n| label의 for | 연결할 입력 요소의 **id** 값. name이 아니다 |\n| a의 href | 이동할 주소 |\n| img의 src / alt | 이미지 파일 경로 / 이미지를 볼 수 없을 때의 대체 글 |\n\n## CSS: 선택자와 속성\n```css\n#title { color: red; font-size: 20px; }      /* id가 title인 요소 */\n.note  { background-color: yellow; }         /* class가 note인 요소 */\np      { margin: 10px; padding: 5px; }       /* 모든 p 태그 */\n```\n\n| 하려는 일 | 속성 이름 |\n|---|---|\n| 글자 색 / 글자 크기 | color / font-size |\n| 배경색 | background-color |\n| 테두리 바깥 여백 / 안쪽 여백 | margin / padding |\n| 테두리 | border |\n| 글자 가운데 정렬 | text-align: center |\n| 요소 숨기기 | display: none |\n\nid는 `#`, class는 점(`.`)으로 고른다.\n\n## JavaScript: 요소를 찾고, 읽고, 바꾸기\n```js\nconst box = document.getElementById(\"uid\");    // id로 요소 찾기\nconst text = box.value;                        // 입력 칸의 값 읽기\ndocument.getElementById(\"msg\").innerHTML = \"<b>확인</b>\";  // 내용 바꾸기\n\ndocument.getElementById(\"btn\").addEventListener(\"click\", function () {\n  alert(\"눌렀습니다\");\n});\n```\n\n| 쓰임 | 이름 |\n|---|---|\n| 입력 칸(input)의 값 | value |\n| 태그를 해석해서 내용 넣기 | innerHTML |\n| 태그도 글자 그대로 넣기 | textContent |\n| 이벤트 연결 | addEventListener(\"click\", 함수) 또는 onclick = 함수 |\n\naddEventListener에는 `on`을 뺀 `\"click\"`을 쓴다. 사용자가 입력한 값을 화면에 보여 줄 때는 태그로 해석되지 않는 textContent가 안전하다.\n\n## 입력값 검사\n```js\nform.addEventListener(\"submit\", function (e) {\n  if (box.value.trim() === \"\") {\n    alert(\"아이디를 입력하세요\");\n    e.preventDefault();          // 전송을 막는다\n  }\n});\n```\nsubmit 이벤트에서 `preventDefault()`를 부르면 브라우저의 기본 동작인 전송이 취소된다.\n\n추적할 때 주의할 점은 다음과 같다.\n\n- 입력 칸의 value는 항상 **문자열**이다. `\"10\" + \"20\"`은 `\"1020\"`이고, `Number(\"10\") + Number(\"20\")`은 30이다.\n- `trim()`은 앞뒤 공백을 없애고, `length`는 글자 수이다.\n- `isNaN(값)`은 숫자로 바꿀 수 없으면 true이다. `isNaN(\"abc\")`는 true, `isNaN(\"12\")`는 false이다.\n- return을 만나면 함수가 바로 끝나므로 위에 있는 검사부터 차례로 본다.\n\n> 암기: label의 for는 input의 id와 짝이다. getElementById는 대소문자까지 그대로 쓴다.",
   "keyPoints": [
    "form의 action은 보낼 주소, method는 전송 방식이다.",
    "label의 for에는 연결할 입력 요소의 id 값을 쓴다.",
    "CSS에서 id는 #, class는 점(.)으로 고르고, margin은 바깥 여백, padding은 안쪽 여백이다.",
    "getElementById로 요소를 찾고 value로 입력값을 읽으며, 이벤트는 addEventListener(\"click\", 함수)로 연결한다.",
    "입력 칸의 value는 문자열이므로 계산하려면 Number로 바꾼다."
   ],
   "sources": [
    {
     "title": "MDN - <form> 요소",
     "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/form"
    },
    {
     "title": "MDN - <label> 요소",
     "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/label"
    },
    {
     "title": "MDN - EventTarget.addEventListener()",
     "url": "https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener"
    }
   ]
  },
  {
   "id": "np1-u04-c02",
   "summary": "라이브러리는 자주 쓰는 기능을 미리 만들어 모아 둔 것이다. C는 헤더 파일, Java와 Python은 import로 불러온다. 함수와 헤더의 짝, 메서드 이름, 호출 결과를 쓰는 문제가 나온다.",
   "body": "## C: 함수와 헤더\n`#include <헤더>`로 불러온다.\n\n| 헤더 | 함수 | 하는 일 |\n|---|---|---|\n| stdio.h | printf, scanf, fopen | 표준 입출력, 파일 열기 |\n| string.h | strlen, strcpy, strcat, strcmp | 문자열 길이, 복사, 이어 붙이기, 비교 |\n| stdlib.h | atoi, malloc, free, rand, srand, qsort | 문자열을 정수로, 메모리 할당과 해제, 난수, 정렬 |\n| math.h | sqrt, pow, ceil, floor, fabs | 제곱근, 거듭제곱, 올림, 내림, 절댓값 |\n| ctype.h | isdigit, toupper | 숫자인지 검사, 대문자로 바꾸기 |\n| time.h | time | 현재 시각. 난수 씨앗에 자주 쓴다 |\n\n- `strlen(\"korea\")`는 5이다. 끝의 널 문자는 세지 않는다.\n- `strcpy(a, b)`는 b를 a에 복사한다. 왼쪽이 받는 쪽이다.\n- `strcmp(a, b)`는 두 문자열이 같으면 0이다.\n- `atoi(\"12ab\")`는 앞의 숫자만 읽어 12이다.\n- `malloc(10 * sizeof(int))`는 int 10개 공간의 주소를 돌려주고, 다 쓰면 `free`로 돌려준다.\n- `rand() % 6 + 1`은 1부터 6 사이의 정수이다.\n- `qsort(배열, 개수, 원소크기, 비교함수)` 순서로 넘긴다.\n\n## Java: import와 메서드\n```java\nimport java.util.Scanner;       // 또는 import java.util.*;\n\nScanner sc = new Scanner(System.in);\nint n = sc.nextInt();           // 정수 하나 입력\n```\n\n| 클래스 | 자주 쓰는 메서드 | import |\n|---|---|---|\n| String | length(), charAt(i), substring(a, b), equals(s), indexOf(s) | 필요 없음 |\n| StringBuilder | append(값), reverse(), toString() | 필요 없음 |\n| Math | max, min, abs, pow, sqrt | 필요 없음 |\n| Integer | parseInt(\"25\") → 정수 25 | 필요 없음 |\n| Scanner | nextInt(), nextLine() | java.util.Scanner |\n| ArrayList | add(값), get(i), remove(i), size() | java.util.ArrayList |\n| HashMap | put(키, 값), get(키), containsKey(키), size() | java.util.HashMap |\n\n- `java.lang` 패키지의 클래스는 import 없이 쓴다.\n- `\"korea\".substring(1, 3)`은 1번부터 3번 **앞**까지라 `\"or\"`이다.\n- HashMap에 같은 키로 다시 put하면 값이 바뀌고 개수는 늘지 않는다. 없는 키를 get하면 null이다.\n- 배열은 `length`, 문자열은 `length()`, 리스트는 `size()`이다.\n\n## Python: import 세 가지 모양\n```python\nimport math                     # math.sqrt(16)\nfrom random import randint      # randint(1, 6) 처럼 바로 사용\nimport datetime as dt           # dt.date(2026, 3, 1) 처럼 별칭 사용\n```\n\n| 모듈 | 예 | 결과 |\n|---|---|---|\n| math | math.ceil(2.1), math.floor(2.9), math.sqrt(16) | 3, 2, 4.0 |\n| random | random.randint(1, 6) | 1부터 6까지(6 포함) 중 하나 |\n| datetime | datetime.date(2026, 3, 1).year | 2026 |\n| json | json.dumps(객체), json.loads(문자열) | 객체 → JSON 문자열, JSON 문자열 → 객체 |\n\nmath.sqrt의 결과는 실수라서 4가 아니라 4.0이다.\n\n> 암기: 글자는 string.h, 변환·메모리·난수·정렬은 stdlib.h, 계산은 math.h.",
   "keyPoints": [
    "strlen·strcpy는 string.h, atoi·malloc·rand·qsort는 stdlib.h, sqrt·pow는 math.h이다.",
    "Java에서 Scanner, ArrayList, HashMap은 java.util 패키지에 있고, String과 Math는 import 없이 쓴다.",
    "Integer.parseInt는 문자열을 정수로 바꾸고, StringBuilder의 append는 뒤에 이어 붙인다.",
    "Python은 import 모듈, from 모듈 import 이름, import 모듈 as 별칭으로 불러온다.",
    "HashMap에 같은 키를 다시 put하면 값만 바뀐다."
   ],
   "sources": [
    {
     "title": "Java SE 21 API - HashMap",
     "url": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/HashMap.html"
    },
    {
     "title": "Python 3.12 문서 - math",
     "url": "https://docs.python.org/3.12/library/math.html"
    }
   ]
  },
  {
   "id": "np2-u01-c07",
   "summary": "데이터 사전은 DBMS가 스스로 관리하는 테이블·칼럼·제약조건·인덱스·뷰의 정보이다. Oracle과 MySQL의 조회 명령을 구별해 쓰고, 인덱스·뷰·테이블 복사 생성문의 빈칸을 채우는 문제가 나온다.",
   "body": "## 데이터 사전이란\n데이터 사전(Data Dictionary, 시스템 카탈로그)은 데이터베이스 안에 어떤 테이블과 칼럼, 제약조건이 있는지 적어 둔 정보이다. CREATE·ALTER·DROP 같은 DDL을 실행하면 DBMS가 자동으로 고친다. 사용자는 SELECT로 **조회만** 하고 직접 수정하지 않는다.\n\n## Oracle\n| 알고 싶은 것 | 데이터 사전 뷰 | 주요 칼럼 |\n|---|---|---|\n| 내 테이블 목록 | USER_TABLES | TABLE_NAME |\n| 칼럼 정보 | USER_TAB_COLUMNS | COLUMN_NAME, DATA_TYPE, NULLABLE |\n| 제약조건 | USER_CONSTRAINTS | CONSTRAINT_NAME, CONSTRAINT_TYPE |\n| 인덱스 | USER_INDEXES | INDEX_NAME, UNIQUENESS |\n| 뷰 | USER_VIEWS | VIEW_NAME, TEXT(뷰를 정의한 SELECT 문) |\n\n앞에 붙는 말로 범위가 달라진다.\n\n| 접두어 | 범위 |\n|---|---|\n| USER_ | 내가 소유한 객체 |\n| ALL_ | 내가 접근할 수 있는 모든 객체 |\n| DBA_ | 데이터베이스의 모든 객체 (관리자용) |\n\n```sql\nSELECT TABLE_NAME FROM USER_TABLES;\nDESC EMP;        -- 테이블 구조(칼럼, NULL 여부, 타입) 보기\nSELECT CONSTRAINT_NAME, CONSTRAINT_TYPE\nFROM   USER_CONSTRAINTS\nWHERE  TABLE_NAME = 'EMP';\n```\nOracle은 따옴표 없이 만든 이름을 대문자로 저장하므로 조건 값도 `'EMP'`처럼 대문자로 쓴다.\n\nCONSTRAINT_TYPE은 한 글자로 나온다. **P**는 기본키, **R**은 외래키(참조), **U**는 UNIQUE, **C**는 CHECK이다. NOT NULL도 C로 나온다.\n\n## MySQL\n| 하려는 일 | 명령 |\n|---|---|\n| 데이터베이스 목록 | SHOW DATABASES; |\n| 테이블 목록 | SHOW TABLES; |\n| 테이블 구조 | DESC 테이블; 또는 SHOW COLUMNS FROM 테이블; |\n| 인덱스 | SHOW INDEX FROM 테이블; |\n| 테이블 생성문 | SHOW CREATE TABLE 테이블; |\n\nSELECT로 조회하려면 INFORMATION_SCHEMA를 쓴다.\n```sql\nSELECT TABLE_NAME\nFROM   INFORMATION_SCHEMA.TABLES\nWHERE  TABLE_SCHEMA = 'shop';    -- shop 데이터베이스의 테이블\n```\n\n## 인덱스\n```sql\nCREATE INDEX idx_name ON 회원 (이름);\nCREATE UNIQUE INDEX idx_email ON 회원 (이메일);   -- 중복 값 금지\nDROP INDEX idx_name;                -- Oracle\nDROP INDEX idx_name ON 회원;        -- MySQL\n```\n\n## 뷰\n```sql\nCREATE VIEW 서울회원\nAS SELECT 번호, 이름, 지역 FROM 회원 WHERE 지역 = '서울'\nWITH CHECK OPTION;\n```\nWITH CHECK OPTION은 뷰를 통해 넣거나 고친 행이 뷰의 조건(지역 = '서울')을 벗어나면 그 문장을 거부한다. 위 뷰에 지역이 '부산'인 행을 INSERT하면 오류가 난다. 이 옵션이 없으면 원본 테이블에 들어간다.\n\n## 기존 테이블로 새 테이블 만들기 (CTAS)\n```sql\nCREATE TABLE 회원백업 AS SELECT * FROM 회원;               -- 구조 + 데이터\nCREATE TABLE 회원구조 AS SELECT * FROM 회원 WHERE 1 = 2;   -- 구조만\n```\n- WHERE 1 = 2는 항상 거짓이라 행이 하나도 복사되지 않고 칼럼만 만들어진다.\n- 기본키, 외래키, 인덱스는 복사되지 않는다. 필요하면 ALTER TABLE 등으로 다시 만든다. Oracle에서는 직접 지정한 NOT NULL만 따라온다.\n\n> 암기: Oracle은 USER_복수형(TABLES, INDEXES, VIEWS), MySQL은 SHOW. 구조 보기는 둘 다 DESC이다.",
   "keyPoints": [
    "Oracle은 USER_TABLES, USER_TAB_COLUMNS, USER_CONSTRAINTS, USER_INDEXES, USER_VIEWS로 조회한다.",
    "MySQL은 SHOW TABLES, SHOW INDEX FROM 테이블, INFORMATION_SCHEMA로 조회한다. DESC는 둘 다 쓴다.",
    "USER_는 내가 소유한 객체, ALL_은 접근할 수 있는 객체, DBA_는 모든 객체이다.",
    "인덱스는 CREATE [UNIQUE] INDEX 이름 ON 테이블 (칼럼) 형식이다.",
    "WITH CHECK OPTION은 뷰의 조건을 벗어나는 INSERT와 UPDATE를 막는다.",
    "CREATE TABLE 새테이블 AS SELECT에서 WHERE 1 = 2를 쓰면 구조만 복사된다. 기본키와 인덱스는 복사되지 않는다."
   ],
   "sources": [
    {
     "title": "Oracle Database 19c Concepts - Data Dictionary",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/cncpt/data-dictionary-and-dynamic-performance-views.html"
    },
    {
     "title": "Oracle Database 19c SQL Language Reference - CREATE TABLE",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/CREATE-TABLE.html"
    },
    {
     "title": "MySQL 8.4 Reference Manual - SHOW Statements",
     "url": "https://dev.mysql.com/doc/refman/8.4/en/show.html"
    }
   ]
  },
  {
   "id": "np2-u01-c08",
   "summary": "E-R 다이어그램의 개체는 테이블, 속성은 칼럼, 관계는 외래키나 교차 테이블이 된다. 관계의 종류에 따라 외래키를 어디에 두는지 정하고, CREATE TABLE 빈칸과 CRUD 매트릭스를 채울 수 있어야 한다.",
   "body": "## 바꾸는 규칙\n| E-R 다이어그램 | 테이블 |\n|---|---|\n| 개체(사각형) | 테이블 |\n| 속성(타원) | 칼럼 |\n| 밑줄 친 속성(식별자) | 기본키 |\n| 1:N 관계 | **N쪽** 테이블에 1쪽의 기본키를 외래키로 넣는다 |\n| 1:1 관계 | 한쪽 테이블에 상대의 기본키를 외래키로 넣고 UNIQUE를 준다 |\n| N:M 관계 | **교차 테이블**을 새로 만들어 양쪽의 기본키를 외래키로 넣는다 |\n\n1:N에서 외래키를 1쪽에 두면 한 칸에 값을 여러 개 넣어야 하므로 안 된다. 예를 들어 한 부서에 사원이 여럿이면 사원 테이블에 부서번호를 둔다.\n\n## 예: 학생과 과목 (N:M)\n학생은 여러 과목을 듣고, 한 과목도 여러 학생이 듣는다. 점수는 학생과 과목이 만나야 정해지므로 교차 테이블의 칼럼이 된다.\n```sql\nCREATE TABLE 수강 (\n  학번     INT,\n  과목코드 CHAR(4),\n  점수     INT CHECK (점수 BETWEEN 0 AND 100),\n  PRIMARY KEY (학번, 과목코드),\n  FOREIGN KEY (학번)     REFERENCES 학생 (학번) ON DELETE CASCADE,\n  FOREIGN KEY (과목코드) REFERENCES 과목 (과목코드)\n);\n```\n- 교차 테이블의 기본키는 보통 두 외래키를 합친 **복합키**로 한다.\n- 테이블은 참조되는 쪽(학생, 과목)을 먼저 만들고, 지울 때는 반대로 한다.\n\n관계가 있는 개체 2개를 옮기면 1:N은 테이블 2개, N:M은 테이블 3개가 된다.\n\n## 필수 참여와 NOT NULL\n\"사원은 반드시 한 부서에 속한다\"면 외래키에 NOT NULL을 준다. \"부서가 없을 수도 있다\"면 NULL을 허용한다. ON DELETE SET NULL을 쓰려면 그 외래키가 NULL을 허용해야 한다.\n\n## 참조 동작\n부모 행(참조되는 행)을 지울 때 자식 행을 어떻게 할지 정한다.\n\n| 옵션 | 자식 행 |\n|---|---|\n| ON DELETE CASCADE | 함께 삭제한다 |\n| ON DELETE SET NULL | 남기고 외래키 값을 NULL로 바꾼다 |\n| 쓰지 않음 | 자식이 있으면 부모 삭제를 거부한다 |\n\n## CRUD와 SQL\n| 글자 | 뜻 | SQL |\n|---|---|---|\n| C | Create(생성) | INSERT |\n| R | Read(조회) | SELECT |\n| U | Update(수정) | UPDATE |\n| D | Delete(삭제) | DELETE |\n\nCRUD 매트릭스는 프로세스가 각 테이블에 하는 일을 글자로 적은 표이다. 업무 설명에서 동사를 찾아 바꾼다.\n\n- \"주문 등록: 회원 정보를 확인하고, 주문을 추가하고, 상품의 재고를 줄인다\" → 회원 R, 주문 C, 상품 U\n- \"주문 취소: 주문을 지우고, 상품의 재고를 되돌린다\" → 주문 D, 상품 U\n\n| 프로세스 | 회원 | 주문 | 상품 |\n|---|---|---|---|\n| 주문 등록 | R | C | U |\n| 주문 취소 | | D | U |\n\n재고를 줄이는 것은 행을 지우는 것이 아니라 값을 고치는 것이므로 D가 아니라 U이다.\n\n> 암기: 1:N은 N쪽에 외래키, N:M은 테이블 하나 더.",
   "keyPoints": [
    "1:N 관계는 N쪽 테이블에 외래키를 둔다.",
    "N:M 관계는 교차 테이블을 만들고 양쪽 기본키를 외래키로 넣어 복합 기본키로 삼는다.",
    "외래키는 FOREIGN KEY (칼럼) REFERENCES 테이블 (칼럼) 형식이다.",
    "ON DELETE CASCADE는 자식 행을 함께 지우고, SET NULL은 외래키 값만 NULL로 바꾼다.",
    "CRUD는 차례로 INSERT, SELECT, UPDATE, DELETE에 대응한다."
   ],
   "sources": [
    {
     "title": "Oracle Database 19c SQL Language Reference - constraint",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/constraint.html"
    },
    {
     "title": "Wikipedia - Entity-relationship model",
     "url": "https://en.wikipedia.org/wiki/Entity%E2%80%93relationship_model"
    }
   ]
  },
  {
   "id": "np3-u01-c01",
   "summary": "운영체제 명령을 보기 없이 직접 쓰는 단답형 대비이다. 권한의 8진수 계산, 경로 바꾸기, 파이프 결과를 정확히 구하고, 작업 우선순위를 조정하는 nice·renice와 Windows의 start를 쓸 수 있어야 한다.",
   "body": "## 일로 찾는 명령\n| 하려는 일 | UNIX/Linux | Windows |\n|---|---|---|\n| 목록 보기 | ls | dir |\n| 파일 복사 / 삭제 | cp / rm | copy / del |\n| 이동·이름 변경 | mv | move, ren |\n| 파일 내용 출력 | cat | type |\n| 문자열 찾기 | grep | find, findstr |\n| 실행 중인 프로세스 보기 | ps | tasklist |\n| 프로세스 끝내기 | kill | taskkill |\n\n## chmod 8진수 계산\n읽기 r = 4, 쓰기 w = 2, 실행 x = 1을 더한다. 자리 순서는 **소유자 · 그룹 · 기타**이다.\n\n풀이 예: `rwxr-x--x`는 세 글자씩 끊는다. rwx = 4+2+1 = 7, r-x = 4+1 = 5, --x = 1이므로 751이다. 명령은 `chmod 751 a.sh`이다.\n\n## 상대 경로를 절대 경로로\n`.`은 현재 디렉터리, `..`은 상위 디렉터리, `~`는 홈 디렉터리이다. 앞에서부터 하나씩 옮긴다.\n\n풀이 예: 현재 위치가 `/home/kim/work`일 때 `../data/a.txt`는 `..`에서 `/home/kim`으로 올라간 뒤 data로 들어가므로 `/home/kim/data/a.txt`이다.\n\n## 파이프와 grep\n`명령1 | 명령2`는 명령1의 출력을 명령2의 입력으로 넘긴다.\n\n| 명령 | 결과 |\n|---|---|\n| grep 문자열 파일 | 그 문자열이 들어 있는 줄을 출력 |\n| grep -v | 들어 있지 **않은** 줄을 출력 |\n| grep -i | 대소문자를 구분하지 않음 |\n| grep -c | 해당하는 줄의 수 |\n| wc -l | 입력의 줄 수 |\n\n`ps -ef | grep java`는 프로세스 목록에서 java가 들어 있는 줄만 보여 준다.\n\n## Linux의 작업 우선순위: nice 값\nnice 값은 **-20부터 19까지**이고 **작을수록 우선순위가 높다**. 보통 0에서 시작한다. 값이 클수록 다른 작업에 CPU를 양보(nice)한다고 생각하면 된다.\n\n| 명령 | 하는 일 |\n|---|---|\n| `nice -n 10 ./backup.sh` | 프로그램을 **새로 실행**하면서 nice 값을 10만큼 더한다 |\n| `renice -n 5 -p 2100` | **이미 실행 중인** PID 2100의 nice 값을 5로 바꾼다 (Linux) |\n| `ps -l` | 프로세스 목록에서 NI 칼럼으로 nice 값을 본다 |\n| `top` | 프로세스 상태를 계속 갱신해 보여 준다. r 키로 renice할 수 있다 |\n| `kill -9 2100` | PID 2100을 강제로 끝낸다. 숫자를 쓰지 않으면 15번(정상 종료 요청)이다 |\n| `./backup.sh &` | 백그라운드로 실행한다 |\n\n`nice`에 -n을 쓰지 않으면 10을 더한다. 일반 사용자는 보통 nice 값을 올릴 수만 있고, 낮추는 것(우선순위를 높이는 것)은 관리자(root)가 한다.\n\n## Windows의 작업 우선순위\n- 작업 관리자의 [세부 정보]에서 프로세스를 오른쪽 단추로 눌러 [우선 순위 설정]을 고른다.\n- 명령으로는 `start`에 우선순위를 붙여 실행한다: `start /high report.exe`\n\n우선순위는 낮은 것부터 /low, /belownormal, /normal, /abovenormal, /high, /realtime이다.\n\n프로세스를 끝낼 때는 `taskkill /pid 3120 /f`처럼 쓴다. /pid는 번호, /im은 프로그램 이름으로 고르고, /f는 강제 종료이다.\n\n> 암기: 새로 시작하면 nice, 실행 중이면 renice. 숫자가 작을수록 먼저 실행된다.",
   "keyPoints": [
    "chmod 8진수는 r=4, w=2, x=1을 소유자·그룹·기타 순서로 더해 만든다.",
    "nice 값은 -20부터 19까지이며 작을수록 우선순위가 높다.",
    "nice는 새로 실행할 때, renice는 실행 중인 프로세스의 우선순위를 바꿀 때 쓴다.",
    "명령 끝에 &를 붙이면 백그라운드로 실행된다.",
    "Windows는 start /high 프로그램으로 우선순위를 정해 실행하고, tasklist로 보고 taskkill로 끝낸다.",
    "grep -v는 문자열이 들어 있지 않은 줄, wc -l은 줄 수를 구한다."
   ],
   "sources": [
    {
     "title": "Linux man page - nice(1)",
     "url": "https://man7.org/linux/man-pages/man1/nice.1.html"
    },
    {
     "title": "Linux man page - renice(1)",
     "url": "https://man7.org/linux/man-pages/man1/renice.1.html"
    },
    {
     "title": "Microsoft Learn - start",
     "url": "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/start"
    }
   ]
  },
  {
   "id": "np3-u02-c01",
   "summary": "사용성 테스트는 실제 사용자에게 과업을 시켜 보고 화면의 문제를 찾는 평가이다. 계획, 수행, 분석과 보고의 세 단계에서 쓰는 용어와 역할, 성공률과 SUS 점수 계산을 익힌다.",
   "body": "## 전체 흐름\n| 단계 | 하는 일 | 산출물 |\n|---|---|---|\n| 1. 계획 | 목적 정하기, 기법 선정, 환경 준비, 과업 작성, 참가자 모집 | 사용성 테스트 계획서 |\n| 2. 수행 | 파일럿 테스트, 본 테스트, 관찰과 기록, 사후 질문 | 기록지, 녹화 자료 |\n| 3. 분석과 보고 | 결과 분석, 이슈 도출, 개선 방안, 수정 계획, 공유 | 평가 분석서, 결과 보고서 |\n\n사용성 테스트의 대상은 참가자의 능력이 아니라 **제품**이다. 참가자에게도 이 점을 미리 알려 긴장을 풀어 준다.\n\n## 1단계: 계획\n| 용어 | 뜻 |\n|---|---|\n| 과업(Task) | 참가자에게 시킬 구체적인 일. 중요한 기능, 꼭 검증할 기능에서 고른다 |\n| 시나리오 | 과업을 실제 상황처럼 풀어 쓴 이야기 |\n| 참가자(Participant) | 실제 사용자와 비슷한 사람 |\n| 계획서 | 목적, 범위, 대상, 방법, 과업, 환경, 일정, 참가자, 인원과 역할을 적은 문서 |\n\n시나리오에는 화면의 단추 이름을 그대로 쓰지 않는다. \"장바구니 단추를 누르세요\"는 답을 알려 주는 셈이다. \"마음에 드는 신발을 나중에 사려고 모아 두세요\"처럼 상황으로 쓴다.\n\n## 2단계: 수행\n| 역할 | 하는 일 |\n|---|---|\n| 진행자(Facilitator, Moderator) | 과업을 안내하고 테스트를 이끈다. 중립을 지키고 사용법을 가르쳐 주지 않는다 |\n| 기록 담당자 | 참가자의 행동, 오류, 의견을 기록한다 |\n| 시간 기록 담당자 | 과업의 시작과 끝, 걸린 시간을 잰다 |\n| 관찰자(Observer) | 기획자·개발자 등이 따로 떨어진 관찰실에서 지켜본다. 참가자와 접촉하지 않는다 |\n\n- **파일럿 테스트(Pilot Test)**: 본 테스트 전에 적은 인원으로 미리 해 보고 과업과 절차의 문제를 고친다.\n- **소리 내어 생각하기(Think Aloud)**: 발성 사고법, 사고 구술법이라고도 한다. 참가자가 과업을 하면서 머릿속 생각을 말로 표현하게 하는 방법이다. 왜 헤맸는지 알 수 있다.\n- 시작 전에 녹화와 개인정보 수집에 대한 동의서를 받는다.\n\n## 측정값과 계산\n| 측정값 | 구하는 법 |\n|---|---|\n| 과업 성공률 | 성공한 참가자 수 ÷ 전체 참가자 수 × 100 |\n| 과업 수행 시간 | 과업을 끝내는 데 걸린 시간. 짧을수록 효율적이다 |\n| 오류 수 | 잘못 누르거나 되돌아간 횟수 |\n| 만족도 | SUS 같은 설문 점수 |\n\n**SUS(System Usability Scale)** 는 10문항, 5점 척도 설문이다. 홀수 문항은 긍정문, 짝수 문항은 부정문이다.\n\n- 홀수 문항: 응답 - 1\n- 짝수 문항: 5 - 응답\n- 10개를 더한 값에 **2.5**를 곱하면 0~100점이 된다.\n\n풀이 예: 홀수 문항에 모두 4, 짝수 문항에 모두 2를 답했다면 (4-1)×5 + (5-2)×5 = 30이고, 30 × 2.5 = 75점이다. 백분율이 아니라 점수라는 점에 주의한다.\n\n## 3단계: 분석과 보고\n1. 수집한 자료에서 문제점을 모아 비슷한 것끼리 묶고 **이슈를 도출**한다.\n2. 이슈의 **심각도(Severity)** 를 매긴다. 발생 빈도, 사용자에게 주는 영향, 계속 반복되는지를 함께 본다.\n3. 심각도와 비용, 일정을 따져 고칠 **우선순위**를 정하고 개선 방안을 만든다.\n4. 개선 수준과 범위, 비용, 일정, 투입 인력을 담아 수정 계획을 세운다.\n5. 결과 보고서를 관련 부서와 공유한다.\n\n결과 보고서에는 테스트 개요(목적, 대상, 방법, 참가자), 과업별 결과, 이슈와 심각도, 개선 방안, 수정 계획을 담는다.\n\n> 암기: 계획(과업·참가자) → 파일럿 → 본 테스트 → 이슈 도출 → 개선 방안 → 수정 계획 → 보고서 공유.",
   "keyPoints": [
    "사용성 테스트는 계획, 수행, 분석과 보고 순서로 진행하며 평가 대상은 참가자가 아니라 제품이다.",
    "진행자는 과업을 안내하되 중립을 지키고, 관찰자는 떨어진 곳에서 지켜본다.",
    "소리 내어 생각하기(Think Aloud)는 참가자가 생각을 말하면서 과업을 하게 하는 방법이다.",
    "파일럿 테스트는 본 테스트 전에 소규모로 해 보며 과업과 절차를 점검하는 것이다.",
    "과업 성공률은 성공한 참가자 수를 전체 참가자 수로 나눈 백분율이다.",
    "SUS는 10문항이며 홀수는 응답-1, 짝수는 5-응답을 더해 2.5를 곱한다."
   ],
   "sources": [
    {
     "title": "NCS 학습모듈 UI 테스트 (LM2001020709_14v1)",
     "url": "https://limhyunji1.github.io/hy/html/class/pdf/09.pdf"
    },
    {
     "title": "Nielsen Norman Group - Usability Testing 101",
     "url": "https://www.nngroup.com/articles/usability-testing-101/"
    },
    {
     "title": "Nielsen Norman Group - Severity Ratings for Usability Problems",
     "url": "https://www.nngroup.com/articles/how-to-rate-the-severity-of-usability-problems/"
    }
   ]
  },
  {
   "id": "np3-u03-c04",
   "summary": "애플리케이션 배포는 소스를 내려받아 검사하고, 빌드해 실행할 파일을 만든 뒤 서버에 올리는 과정이다. 절차의 순서, 빌드 도구와 파일 이름의 짝, Maven 단계와 Git 명령을 직접 쓸 수 있어야 한다.",
   "body": "## 배포 절차\n세부 단계와 이름은 조직마다 조금씩 다르지만, 보통 다음 순서로 진행한다.\n\n| 순서 | 단계 | 하는 일 |\n|---|---|---|\n| 1 | 체크아웃 | 형상 관리 서버에서 배포할 버전의 소스를 내려받는다. 고친 소스를 서버에 넣는 체크인의 반대이다 |\n| 2 | 소스 검증 | 정적 분석 도구로 소스의 결함과 규칙 위반을 검사한다 |\n| 3 | 빌드 | 컴파일하고 테스트한 뒤 jar, war 같은 배포 파일로 묶는다 |\n| 4 | 배포 | 배포 파일을 운영 서버에 올려 실행한다 |\n| 5 | 확인 | 서비스가 정상인지 점검한다 |\n| 6 | 롤백(Rollback) | 문제가 있으면 이전 버전으로 되돌린다 |\n\n## 소스 분석 도구\n| 구분 | 방법 | 도구 |\n|---|---|---|\n| 정적 분석 | 프로그램을 **실행하지 않고** 소스를 검사 | pmd, cppcheck, checkstyle, SonarQube |\n| 동적 분석 | 프로그램을 **실행하면서** 메모리 누수, 스레드 결함 등을 검사 | Valgrind, Avalanche |\n\n## 빌드 도구와 파일\n| 도구 | 빌드 파일 | 기본 명령 |\n|---|---|---|\n| Ant | build.xml | ant 타깃이름 |\n| Maven | pom.xml | mvn clean package |\n| Gradle | build.gradle (Kotlin은 build.gradle.kts) | gradle build |\n\n### Maven의 단계\n기본 수명주기의 주요 단계는 다음 순서이다.\n\n`validate → compile → test → package → verify → install → deploy`\n\n| 단계 | 하는 일 |\n|---|---|\n| compile | 소스를 컴파일한다 |\n| test | 단위 테스트를 실행한다 |\n| package | jar, war 파일로 묶는다 |\n| install | 내 PC의 **로컬 저장소**에 넣는다 |\n| deploy | **원격 저장소**에 올린다 |\n\n뒤의 단계를 부르면 앞의 단계가 모두 먼저 실행된다. `mvn package`는 compile과 test를 거친 뒤 package를 한다. `clean`은 이전 빌드 결과(target 폴더)를 지우는 별도의 수명주기이다.\n\n## Git 명령\n| 하려는 일 | 명령 |\n|---|---|\n| 원격 저장소를 처음 복제 | git clone 주소 |\n| 브랜치나 태그로 이동 | git checkout 이름 |\n| 원격의 변경을 받아 합치기 | git pull |\n| 변경을 기록 대상에 올리기 | git add 파일 |\n| 로컬 저장소에 기록 | git commit -m \"설명\" |\n| 원격 저장소에 올리기 | git push |\n| 커밋의 내용을 취소하는 **새 커밋** 만들기 | git revert 커밋 |\n\nrevert는 이력을 지우지 않으므로, 이미 공유한 커밋을 되돌릴 때 알맞다.\n\n## 빌드 실패 로그 읽기\n첫 번째 오류부터 본다. 뒤의 오류는 앞의 오류 때문에 생긴 경우가 많다.\n\n| 로그에 나온 말 | 원인 |\n|---|---|\n| `';' expected` | 문법 오류. 세미콜론이 빠졌다 |\n| `cannot find symbol` | 변수, 메서드, 클래스 이름이 틀렸거나 선언이 없다 |\n| `package ... does not exist` | 그 패키지가 든 라이브러리를 찾지 못했다. 의존성 설정을 확인한다 |\n| `incompatible types` | 자료형이 맞지 않는다 |\n\n## 버전 번호\n흔히 `주.부.수` 세 자리로 쓴다. 유의적 버전(Semantic Versioning)의 규칙은 다음과 같다.\n\n- 주(Major): 이전 버전과 호환되지 않는 변경\n- 부(Minor): 호환되면서 기능 추가\n- 수(Patch): 호환되면서 버그 수정\n\n1.4.2에서 버그만 고치면 1.4.3, 기능을 더하면 1.5.0, 호환되지 않게 바꾸면 2.0.0이다. 앞자리가 오르면 뒷자리는 0이 된다.\n\n배포할 때마다 버전, 날짜, 담당자, 변경 내용, 결과를 배포 이력에 남겨야 문제가 생겼을 때 되돌릴 버전을 찾을 수 있다.\n\n> 암기: 체크아웃 → 소스 검증 → 빌드 → 배포 → 확인, 문제가 있으면 롤백.",
   "keyPoints": [
    "배포 절차는 체크아웃, 소스 검증, 빌드, 배포, 확인 순서이고 문제가 있으면 롤백한다.",
    "정적 분석은 실행하지 않고(pmd, cppcheck, SonarQube), 동적 분석은 실행하면서(Valgrind, Avalanche) 검사한다.",
    "빌드 파일은 Ant가 build.xml, Maven이 pom.xml, Gradle이 build.gradle이다.",
    "Maven은 compile, test, package, install, deploy 순서이며 뒤 단계를 부르면 앞 단계도 실행된다.",
    "git revert는 이전 커밋을 취소하는 새 커밋을 만든다."
   ],
   "sources": [
    {
     "title": "Apache Maven - Introduction to the Build Lifecycle",
     "url": "https://maven.apache.org/guides/introduction/introduction-to-the-lifecycle.html"
    },
    {
     "title": "Git 공식 문서 - git-revert",
     "url": "https://git-scm.com/docs/git-revert"
    },
    {
     "title": "Semantic Versioning",
     "url": "https://semver.org/"
    }
   ]
  }
 ],
 "questions": [
  {
   "id": "nw3-u01-c14-q1",
   "conceptId": "nw3-u01-c14",
   "type": "mc",
   "stem": "Oracle의 논리적 저장 단위를 작은 것부터 큰 것 순서로 바르게 나열한 것은?",
   "choices": [
    "익스텐트 → 블록 → 세그먼트 → 테이블스페이스",
    "블록 → 세그먼트 → 익스텐트 → 테이블스페이스",
    "블록 → 익스텐트 → 세그먼트 → 테이블스페이스",
    "세그먼트 → 블록 → 테이블스페이스 → 익스텐트"
   ],
   "answer": 2,
   "explanation": "연속된 블록이 모여 익스텐트가 되고, 익스텐트가 모여 테이블이나 인덱스 하나를 담는 세그먼트가 된다. 세그먼트를 담는 가장 큰 논리적 공간이 테이블스페이스이다. 블록은 입출력의 최소 단위이므로 항상 맨 앞에 온다.",
   "difficulty": 1
  },
  {
   "id": "nw3-u01-c14-q2",
   "conceptId": "nw3-u01-c14",
   "type": "mc",
   "stem": "물리 설계에서 칼럼의 데이터 타입을 정하려고 한다. 가장 알맞게 정한 것은? (Oracle 기준)",
   "choices": [
    "계산에 쓰는 주문 금액을 CHAR(10)으로 정한다",
    "길이가 제각각인 회원 주소를 VARCHAR2(200)으로 정한다",
    "앞자리 0을 지켜야 하는 전화번호를 NUMBER(11)로 정한다",
    "날짜 계산이 필요한 가입일을 VARCHAR2(20)으로 정한다"
   ],
   "answer": 1,
   "explanation": "길이가 제각각인 문자는 들어온 만큼만 저장하는 가변 길이 타입이 알맞다. 금액은 계산할 값이므로 NUMBER, 날짜 계산이 필요한 가입일은 DATE가 알맞다. 전화번호를 NUMBER로 두면 앞자리 0이 사라진다.",
   "difficulty": 2
  },
  {
   "id": "nw3-u01-c14-q3",
   "conceptId": "nw3-u01-c14",
   "type": "mc",
   "stem": "테이블스페이스와 데이터 파일에 대한 설명으로 옳지 않은 것은? (Oracle 기준)",
   "choices": [
    "테이블스페이스는 논리적 저장 공간이고 데이터 파일은 디스크에 있는 물리적 파일이다",
    "테이블스페이스 하나는 하나 이상의 데이터 파일로 이루어진다",
    "세그먼트 하나는 같은 테이블스페이스의 여러 데이터 파일에 걸쳐 저장될 수 있다",
    "세그먼트 하나는 여러 테이블스페이스에 나누어 저장될 수 있다"
   ],
   "answer": 3,
   "explanation": "세그먼트 하나는 반드시 한 테이블스페이스에만 속한다. 다만 그 테이블스페이스가 여러 데이터 파일로 되어 있으면 익스텐트가 여러 파일에 흩어질 수 있다. 테이블스페이스는 논리적 공간이고 실제 저장은 데이터 파일이 맡는다.",
   "difficulty": 3
  },
  {
   "id": "nw3-u01-c14-q4",
   "conceptId": "nw3-u01-c14",
   "type": "mc",
   "stem": "매일 밤 다른 시스템에서 받는 CSV 파일을 데이터베이스에 옮겨 넣지 않고, 파일은 그대로 둔 채 SELECT 문으로 조회하려고 한다. 가장 알맞은 테이블 종류는?",
   "choices": [
    "외부 테이블",
    "임시 테이블",
    "파티션 테이블",
    "일반(힙) 테이블"
   ],
   "answer": 0,
   "explanation": "외부 테이블은 DB에 정의만 두고 데이터는 DB 밖의 파일에 둔 채 테이블처럼 조회한다. 임시 테이블은 DB 안에 데이터를 넣되 트랜잭션이나 세션 동안만 유지한다. 파티션 테이블과 일반 테이블은 데이터를 DB 안에 저장한다.",
   "difficulty": 2
  },
  {
   "id": "nw3-u01-c14-q5",
   "conceptId": "nw3-u01-c14",
   "type": "short",
   "stem": "데이터 블록의 크기가 8KB이고, 익스텐트 하나는 블록 16개로 이루어진다. 어떤 테이블의 세그먼트가 이런 익스텐트 5개를 가지고 있다면 이 세그먼트의 크기는 몇 KB인지 쓰시오.",
   "answers": [
    [
     "640",
     "640KB",
     "640킬로바이트"
    ]
   ],
   "explanation": "익스텐트 하나는 8KB × 16 = 128KB이다. 세그먼트는 익스텐트 5개이므로 128KB × 5 = 640KB이다. 블록이 모여 익스텐트, 익스텐트가 모여 세그먼트가 된다는 관계를 차례로 곱하면 된다.",
   "difficulty": 2
  },
  {
   "id": "nw3-u03-c02-q1",
   "conceptId": "nw3-u03-c02",
   "type": "short",
   "stem": "다음은 사번을 받아 그 사원의 급여를 p_급여로 돌려주는 Oracle 저장 프로시저이다. p_급여는 값을 받지 않고 결과를 돌려주기만 한다. 빈칸 ①~③에 들어갈 키워드를 쓰시오.",
   "code": "CREATE OR REPLACE ( ① ) 급여조회\n( p_사번 IN    NUMBER,\n  p_급여 ( ② ) NUMBER )\nIS\nBEGIN\n  SELECT 급여 ( ③ ) p_급여\n  FROM   사원\n  WHERE  사번 = p_사번;\nEND;",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "PROCEDURE"
    ],
    [
     "OUT"
    ],
    [
     "INTO"
    ]
   ],
   "explanation": "저장 프로시저는 CREATE OR REPLACE PROCEDURE로 만든다. 결과를 돌려주기만 하는 매개변수의 모드는 OUT이다. 조회한 값을 변수에 넣을 때는 SELECT 칼럼 INTO 변수 FROM 테이블 형식을 쓴다.",
   "difficulty": 2
  },
  {
   "id": "nw3-u03-c02-q2",
   "conceptId": "nw3-u03-c02",
   "type": "mc",
   "stem": "Oracle 저장 프로시저의 매개변수에 대한 설명으로 옳은 것은?",
   "choices": [
    "모드를 쓰지 않으면 OUT으로 처리된다",
    "IN 매개변수로 프로시저의 처리 결과를 호출한 쪽에 돌려준다",
    "매개변수의 타입은 VARCHAR2(20)처럼 길이까지 써야 한다",
    "IN OUT 매개변수는 값을 받아 쓰고 바뀐 값을 호출한 쪽에 돌려준다"
   ],
   "answer": 3,
   "explanation": "IN OUT은 들어온 값을 쓰고, 바뀐 값을 다시 호출한 쪽에 전달한다. 모드를 생략하면 IN이고, 결과를 돌려주는 것은 OUT이나 IN OUT이다. 매개변수의 타입에는 길이를 쓰지 않는다.",
   "difficulty": 2
  },
  {
   "id": "nw3-u03-c02-q3",
   "conceptId": "nw3-u03-c02",
   "type": "mc",
   "stem": "다음 Oracle PL/SQL 블록을 실행했을 때 출력되는 값은?",
   "code": "DECLARE\n  v_합 NUMBER := 0;\nBEGIN\n  FOR i IN 1..5 LOOP\n    IF MOD(i, 2) = 1 THEN\n      v_합 := v_합 + i;\n    END IF;\n  END LOOP;\n  DBMS_OUTPUT.PUT_LINE(v_합);\nEND;",
   "choices": [
    "9",
    "12",
    "15",
    "6"
   ],
   "answer": 0,
   "explanation": "i는 1부터 5까지 1씩 커진다. MOD(i, 2) = 1은 i가 홀수라는 뜻이므로 1, 3, 5만 더한다. 1 + 3 + 5 = 9이다. 6은 짝수의 합(2 + 4), 15는 조건 없이 모두 더한 값이다.",
   "difficulty": 2
  },
  {
   "id": "nw3-u03-c02-q4",
   "conceptId": "nw3-u03-c02",
   "type": "mc",
   "stem": "명시적 커서를 사용하는 순서로 옳은 것은?",
   "choices": [
    "OPEN → 커서 선언 → FETCH → CLOSE",
    "커서 선언 → FETCH → OPEN → CLOSE",
    "커서 선언 → OPEN → FETCH → CLOSE",
    "커서 선언 → OPEN → CLOSE → FETCH"
   ],
   "answer": 2,
   "explanation": "커서는 선언부에서 질의와 연결해 선언하고, OPEN으로 질의를 실행한다. 그다음 FETCH로 한 행씩 변수에 가져오고, 다 쓰면 CLOSE로 닫는다. 열지 않은 커서나 닫은 커서에서 FETCH하면 오류가 난다.",
   "difficulty": 1
  },
  {
   "id": "nw3-u03-c02-q5",
   "conceptId": "nw3-u03-c02",
   "type": "mc",
   "stem": "사원 테이블에 부서번호가 10인 사원이 3명 있다. Oracle 프로시저에서 다음 문장을 실행하면 어떻게 되는가?",
   "code": "SELECT 이름 INTO v_이름 FROM 사원 WHERE 부서번호 = 10;",
   "choices": [
    "첫 번째 행의 이름만 v_이름에 저장되고 정상 처리된다",
    "TOO_MANY_ROWS 예외가 발생한다",
    "NO_DATA_FOUND 예외가 발생한다",
    "세 이름이 이어 붙어 v_이름에 저장된다"
   ],
   "answer": 1,
   "explanation": "SELECT INTO는 결과가 정확히 한 행이어야 한다. 두 행 이상이면 TOO_MANY_ROWS, 한 행도 없으면 NO_DATA_FOUND 예외가 발생한다. 여러 행을 처리하려면 커서를 선언해 한 행씩 FETCH한다.",
   "difficulty": 2
  },
  {
   "id": "nw3-u03-c04-q1",
   "conceptId": "nw3-u03-c04",
   "type": "mc",
   "stem": "Oracle의 EXPLAIN PLAN에 대한 설명으로 옳은 것은?",
   "choices": [
    "SQL을 실제로 실행하고 걸린 시간을 트레이스 파일에 기록한다",
    "SQL을 실행하지 않고 옵티마이저가 예상한 실행 계획을 보여 준다",
    "트레이스 파일을 읽기 쉬운 보고서로 바꾸어 준다",
    "느린 SQL을 찾아 자동으로 인덱스를 만들어 준다"
   ],
   "answer": 1,
   "explanation": "EXPLAIN PLAN은 대상 SQL을 실행하지 않고 예상 실행 계획을 PLAN_TABLE에 저장한다. 실제 수행 기록을 트레이스 파일에 남기는 것은 SQL Trace, 그 파일을 보고서로 바꾸는 것은 TKPROF이다.",
   "difficulty": 1
  },
  {
   "id": "nw3-u03-c04-q2",
   "conceptId": "nw3-u03-c04",
   "type": "mc",
   "stem": "다음 실행 계획에서 각 단계가 실행되는 순서를 Id로 바르게 나열한 것은?",
   "code": "Id  Operation                       Name\n 0  SELECT STATEMENT\n 1   HASH JOIN\n 2    TABLE ACCESS BY INDEX ROWID   상품\n 3     INDEX RANGE SCAN             IX_상품분류\n 4    TABLE ACCESS FULL             주문",
   "choices": [
    "0 → 1 → 2 → 3 → 4",
    "4 → 3 → 2 → 1 → 0",
    "3 → 2 → 4 → 1 → 0",
    "2 → 3 → 4 → 1 → 0"
   ],
   "answer": 2,
   "explanation": "자식을 먼저, 형제는 위에서부터 실행한다. HASH JOIN(1)의 자식은 2와 4이고 위에 있는 2가 먼저인데, 2는 자식 3의 결과가 있어야 하므로 3 → 2가 된다. 이어서 4를 실행하고 1에서 조인한 뒤 0으로 끝난다.",
   "difficulty": 3
  },
  {
   "id": "nw3-u03-c04-q3",
   "conceptId": "nw3-u03-c04",
   "type": "mc",
   "stem": "사원 테이블의 이름, 입사일자(문자형 YYYYMMDD) 칼럼에 각각 일반 인덱스가 있다. 인덱스 범위 스캔을 활용하기에 가장 알맞은 조건은?",
   "choices": [
    "SUBSTR(입사일자, 1, 4) = '2026'",
    "이름 LIKE '%수'",
    "이름 LIKE '%영%'",
    "입사일자 BETWEEN '20260101' AND '20261231'"
   ],
   "answer": 3,
   "explanation": "입사일자를 가공하지 않고 시작 값과 끝 값을 주었으므로 인덱스에서 읽을 범위를 정할 수 있다. SUBSTR로 칼럼을 가공하면 인덱스에 저장된 값과 달라져 범위를 찾을 수 없다. LIKE의 앞쪽이 %이면 첫 글자를 몰라 시작 위치를 정할 수 없다.",
   "difficulty": 2
  },
  {
   "id": "nw3-u03-c04-q4",
   "conceptId": "nw3-u03-c04",
   "type": "short",
   "stem": "다음 설명에 해당하는 Oracle 도구의 이름을 영문으로 쓰시오.\n\nSQL Trace가 만든 트레이스 파일을 사람이 읽기 쉬운 보고서로 바꾸는 프로그램이다. 보고서는 Parse, Execute, Fetch 단계별로 횟수와 CPU 시간, 경과 시간, 읽은 블록 수, 행 수를 보여 준다.",
   "answers": [
    [
     "TKPROF",
     "티케이프로프"
    ]
   ],
   "explanation": "TKPROF는 SQL Trace의 결과 파일을 정리해 주는 프로그램이다. SQL Trace는 기록을 남기는 기능이고, TKPROF는 그 기록을 읽기 좋게 바꾸는 역할이다. EXPLAIN PLAN은 실행하지 않고 예상 계획만 보여 준다.",
   "difficulty": 2
  },
  {
   "id": "nw3-u03-c04-q5",
   "conceptId": "nw3-u03-c04",
   "type": "mc",
   "stem": "두 테이블 중 작은 쪽으로 메모리에 해시 테이블을 만든 뒤 큰 쪽을 읽으며 대조하는 방식으로, 대량 데이터의 등가(=) 조인에 유리한 것은?",
   "choices": [
    "해시 조인",
    "중첩 루프 조인",
    "정렬 병합 조인",
    "인덱스 유일 스캔"
   ],
   "answer": 0,
   "explanation": "해시 테이블을 만들어 대조하는 것은 해시 조인이며, 등호 조건이 있어야 쓸 수 있다. 중첩 루프 조인은 바깥 테이블의 행마다 안쪽 테이블을 찾아 적은 건수에 유리하다. 정렬 병합 조인은 양쪽을 조인 칼럼으로 정렬한 뒤 합친다. 인덱스 유일 스캔은 조인이 아니라 한 건을 찾는 스캔 방식이다.",
   "difficulty": 2
  },
  {
   "id": "np1-u01-c06-q1",
   "conceptId": "np1-u01-c06",
   "type": "short",
   "stem": "다음 C 프로그램의 출력 결과를 쓰시오.",
   "code": "#include <stdio.h>\nenum Level { LOW = 5, MID, HIGH = 10, TOP, MAX };\nint main(void) {\n    enum Level a = MID;\n    printf(\"%d %d\", a, MAX);\n    return 0;\n}",
   "answers": [
    [
     "6 12"
    ]
   ],
   "explanation": "첫 상수 LOW가 5이므로 MID는 바로 앞 값에 1을 더한 6이다. HIGH는 10으로 지정했으므로 그다음 TOP은 11, MAX는 12이다. 첫 번째로 MID(6)를, 두 번째로 MAX(12)를 출력한다.",
   "difficulty": 2
  },
  {
   "id": "np1-u01-c06-q2",
   "conceptId": "np1-u01-c06",
   "type": "short",
   "stem": "다음 설명에 해당하는 C 언어 키워드를 쓰시오.\n\n① 이미 있는 자료형에 새로운 이름을 붙인다.\n② 모든 멤버가 같은 메모리 공간을 함께 쓰는 사용자 정의 자료형을 만든다.\n③ 값을 정하지 않으면 0부터 1씩 커지는 정수 상수들의 모음을 만든다.",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "typedef"
    ],
    [
     "union",
     "공용체"
    ],
    [
     "enum",
     "열거형",
     "enumeration"
    ]
   ],
   "explanation": "typedef는 별칭, union은 메모리를 공유하는 공용체, enum은 이름 붙은 정수 상수의 모음인 열거형을 만든다. 멤버마다 공간을 따로 갖는 struct와 union을 혼동하지 않는다.",
   "difficulty": 1
  },
  {
   "id": "np1-u01-c06-q3",
   "conceptId": "np1-u01-c06",
   "type": "short",
   "stem": "다음 C 프로그램의 출력 결과를 쓰시오.",
   "code": "#include <stdio.h>\ntypedef struct { int x, y; } Point;\ntypedef struct { Point p; int v[2]; } Box;\n\nvoid addA(Box b)  { b.p.x = 100; b.v[1] = 100; }\nvoid addB(Box *b) { b->p.y = 50; b->v[1] += 1; }\n\nint main(void) {\n    Box b = { {3, 4}, {7, 8} };\n    addA(b);\n    addB(&b);\n    printf(\"%d %d %d\", b.p.x, b.p.y, b.v[1]);\n    return 0;\n}",
   "answers": [
    [
     "3 50 9"
    ]
   ],
   "explanation": "addA는 구조체를 값으로 받아 복사본만 바꾸므로 원본은 그대로이다. addB는 주소를 받아 원본을 바꾸므로 b.p.y는 4에서 50이 되고, v[1]은 8에서 9가 된다. b.p.x는 addA에서만 바꾸려 했으므로 3이 출력된다.",
   "difficulty": 3
  },
  {
   "id": "np1-u01-c06-q4",
   "conceptId": "np1-u01-c06",
   "type": "mc",
   "stem": "C 언어의 공용체(union)에 대한 설명으로 옳은 것은?",
   "choices": [
    "멤버마다 메모리를 따로 가지므로 모든 멤버의 값을 동시에 보관한다",
    "첫 멤버의 값은 0이고 다음 멤버부터 1씩 커진다",
    "모든 멤버가 같은 메모리를 공유하므로 한 멤버에 값을 넣으면 다른 멤버의 값이 덮인다",
    "기존 자료형에 새 이름을 붙이는 데에만 쓴다"
   ],
   "answer": 2,
   "explanation": "공용체의 멤버는 같은 시작 위치를 공유하므로 마지막에 넣은 멤버의 값만 보관된다. 멤버마다 공간을 따로 갖는 것은 struct, 0부터 1씩 커지는 것은 enum 상수, 새 이름을 붙이는 것은 typedef의 설명이다.",
   "difficulty": 1
  },
  {
   "id": "np1-u04-c01-q1",
   "conceptId": "np1-u04-c01",
   "type": "short",
   "stem": "입력한 아이디를 join.jsp로 POST 방식으로 보내는 양식이다. 글자 \"아이디\"를 누르면 아래 입력 칸이 선택되게 하려고 한다. 빈칸 ①~④에 들어갈 속성 이름을 쓰시오.",
   "code": "<form ( ① )=\"join.jsp\" ( ② )=\"post\">\n  <label ( ③ )=\"uid\">아이디</label>\n  <input type=\"text\" ( ④ )=\"uid\" name=\"userid\">\n  <input type=\"submit\" value=\"보내기\">\n</form>",
   "labels": [
    "①",
    "②",
    "③",
    "④"
   ],
   "answers": [
    [
     "action"
    ],
    [
     "method"
    ],
    [
     "for"
    ],
    [
     "id"
    ]
   ],
   "explanation": "form에서 보낼 주소는 action, 전송 방식은 method로 정한다. label의 for 값과 input의 id 값이 같으면 둘이 연결된다. name은 서버로 보낼 때 쓰는 이름이며 label과 연결되지 않는다.",
   "difficulty": 2
  },
  {
   "id": "np1-u04-c01-q2",
   "conceptId": "np1-u04-c01",
   "type": "short",
   "stem": "다음 조건에 맞게 CSS를 완성하려고 한다. 빈칸 ①~④에 들어갈 말을 쓰시오.\n\n- id가 main인 요소를 고른다.\n- 글자 색은 파란색이다.\n- 테두리 바깥쪽 여백은 10px, 안쪽 여백은 5px이다.",
   "code": "( ① ) {\n  ( ② ): blue;\n  ( ③ ): 10px;\n  ( ④ ): 5px;\n}",
   "labels": [
    "①",
    "②",
    "③",
    "④"
   ],
   "answers": [
    [
     "#main"
    ],
    [
     "color"
    ],
    [
     "margin"
    ],
    [
     "padding"
    ]
   ],
   "explanation": "id 선택자는 이름 앞에 #을 붙인다. 글자 색은 color이며, 배경색인 background-color와 구별한다. 테두리를 기준으로 바깥 여백은 margin, 안쪽 여백은 padding이다.",
   "difficulty": 2
  },
  {
   "id": "np1-u04-c01-q3",
   "conceptId": "np1-u04-c01",
   "type": "short",
   "stem": "확인 단추를 누르면 입력 칸의 값을 검사해, 비어 있지 않으면 굵은 글씨로 \"완료\"를 보여 주는 코드이다. 빈칸 ①~④에 들어갈 말을 쓰시오.",
   "code": "<input type=\"text\" id=\"name\">\n<button type=\"button\" id=\"btn\">확인</button>\n<p id=\"out\"></p>\n<script>\n  const btn = document.( ① )(\"btn\");\n  btn.( ② )(\"click\", function () {\n    const name = document.( ① )(\"name\").( ③ );\n    if (name !== \"\") {\n      document.( ① )(\"out\").( ④ ) = \"<b>완료</b>\";\n    }\n  });\n</script>",
   "labels": [
    "①",
    "②",
    "③",
    "④"
   ],
   "answers": [
    [
     "getElementById"
    ],
    [
     "addEventListener"
    ],
    [
     "value",
     "value.trim()"
    ],
    [
     "innerHTML"
    ]
   ],
   "explanation": "id로 요소를 찾는 메서드는 getElementById이고, 이벤트와 함수를 연결하는 메서드는 addEventListener이다. 입력 칸의 값은 value로 읽는다. <b> 태그를 해석해 굵게 보여야 하므로 innerHTML을 쓴다. textContent에 넣으면 태그가 글자 그대로 보인다.",
   "difficulty": 2
  },
  {
   "id": "np1-u04-c01-q4",
   "conceptId": "np1-u04-c01",
   "type": "short",
   "stem": "다음 JavaScript 코드를 실행했을 때 ①, ②, ③의 반환값을 쓰시오.",
   "code": "function check(id, pw) {\n  if (id.trim() === \"\") return \"ID\";\n  if (pw.length < 4 || isNaN(pw)) return \"PW\";\n  return \"OK\";\n}\ncheck(\"   \", \"12\");      // ①\ncheck(\"kim\", \"123\");     // ②\ncheck(\" lee \", \"1234\");  // ③",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "ID"
    ],
    [
     "PW"
    ],
    [
     "OK"
    ]
   ],
   "explanation": "①은 공백만 있어 trim() 뒤에 빈 문자열이 되므로 첫 검사에서 \"ID\"를 돌려준다. ②는 아이디는 통과하지만 비밀번호가 3글자라 \"PW\"이다. ③은 아이디의 앞뒤 공백을 없애도 비어 있지 않고, 비밀번호가 4글자이면서 숫자로 바꿀 수 있으므로 모든 검사를 지나 \"OK\"이다.",
   "difficulty": 2
  },
  {
   "id": "np1-u04-c01-q5",
   "conceptId": "np1-u04-c01",
   "type": "mc",
   "stem": "id가 a인 입력 칸에 10, id가 b인 입력 칸에 20을 입력했다. 다음 코드를 실행했을 때 x와 y의 값으로 옳은 것은?",
   "code": "const a = document.getElementById(\"a\").value;\nconst b = document.getElementById(\"b\").value;\nconst x = a + b;\nconst y = Number(a) + Number(b);",
   "choices": [
    "x는 30, y는 30",
    "x는 30, y는 \"1020\"",
    "x는 \"1020\", y는 \"1020\"",
    "x는 \"1020\", y는 30"
   ],
   "answer": 3,
   "explanation": "입력 칸의 value는 항상 문자열이므로 x에서는 덧셈이 아니라 문자열 이어 붙이기가 되어 \"1020\"이다. y는 Number로 바꾼 뒤 더하므로 숫자 30이다.",
   "difficulty": 2
  },
  {
   "id": "np1-u04-c02-q1",
   "conceptId": "np1-u04-c02",
   "type": "short",
   "stem": "다음 C 함수들을 쓰려면 어떤 헤더 파일을 포함해야 하는지 쓰시오.\n\n① strlen, strcpy, strcmp\n② atoi, malloc, rand, qsort\n③ sqrt, pow, ceil",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "string.h",
     "<string.h>",
     "#include <string.h>"
    ],
    [
     "stdlib.h",
     "<stdlib.h>",
     "#include <stdlib.h>"
    ],
    [
     "math.h",
     "<math.h>",
     "#include <math.h>"
    ]
   ],
   "explanation": "문자열 처리 함수는 string.h, 형 변환·메모리 할당·난수·정렬 함수는 stdlib.h, 수학 함수는 math.h에 선언되어 있다. malloc과 atoi가 string.h가 아니라 stdlib.h라는 점을 주의한다.",
   "difficulty": 1
  },
  {
   "id": "np1-u04-c02-q2",
   "conceptId": "np1-u04-c02",
   "type": "short",
   "stem": "다음 C 프로그램의 출력 결과를 쓰시오.",
   "code": "#include <stdio.h>\n#include <string.h>\n#include <stdlib.h>\nint main(void) {\n    char a[10] = \"it\";\n    strcpy(a, \"korea\");\n    int n = atoi(\"30\") + (int)strlen(a);\n    printf(\"%d %d %d\", (int)strlen(a), n, strcmp(a, \"korea\"));\n    return 0;\n}",
   "answers": [
    [
     "5 35 0"
    ]
   ],
   "explanation": "strcpy로 a에 \"korea\"가 복사되므로 strlen(a)는 5이다. atoi(\"30\")은 정수 30이고 여기에 5를 더해 35가 된다. a와 \"korea\"는 내용이 같으므로 strcmp의 결과는 0이다.",
   "difficulty": 2
  },
  {
   "id": "np1-u04-c02-q3",
   "conceptId": "np1-u04-c02",
   "type": "short",
   "stem": "키보드에서 정수 하나를 입력받아 문자열 \"25\"를 정수로 바꾼 값과 더한 뒤, 결과 뒤에 \"점\"을 이어 붙여 출력하는 Java 프로그램이다. 빈칸 ①~③에 들어갈 말을 쓰시오.",
   "code": "import java.util.( ① );\n\npublic class Main {\n    public static void main(String[] args) {\n        ( ① ) sc = new ( ① )(System.in);\n        int n = sc.nextInt() + Integer.( ② )(\"25\");\n        StringBuilder sb = new StringBuilder();\n        sb.append(n);\n        sb.( ③ )(\"점\");\n        System.out.println(sb.toString());\n    }\n}",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "Scanner"
    ],
    [
     "parseInt"
    ],
    [
     "append"
    ]
   ],
   "explanation": "키보드 입력은 java.util 패키지의 Scanner로 받는다. 문자열을 정수로 바꾸는 메서드는 Integer.parseInt이다. StringBuilder의 내용 뒤에 이어 붙이는 메서드는 append이며, String과 StringBuilder는 import가 필요 없다.",
   "difficulty": 2
  },
  {
   "id": "np1-u04-c02-q4",
   "conceptId": "np1-u04-c02",
   "type": "short",
   "stem": "다음 Python 코드가 오류 없이 실행되도록 빈칸 ①~③에 들어갈 키워드를 쓰시오.",
   "code": "( ① ) math\n( ② ) random ( ① ) randint\n( ① ) datetime ( ③ ) dt\n\nprint(math.ceil(2.1))\nn = randint(1, 6)\nd = dt.date(2026, 3, 1)",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "import"
    ],
    [
     "from"
    ],
    [
     "as"
    ]
   ],
   "explanation": "모듈을 통째로 불러올 때는 import 모듈, 모듈 안의 이름만 가져올 때는 from 모듈 import 이름을 쓴다. 모듈에 짧은 별칭을 붙일 때는 as를 쓴다. 그래서 randint는 모듈 이름 없이 바로 부르고, datetime은 dt로 부른다.",
   "difficulty": 1
  },
  {
   "id": "np1-u04-c02-q5",
   "conceptId": "np1-u04-c02",
   "type": "mc",
   "stem": "다음 Java 프로그램의 출력 결과로 옳은 것은?",
   "code": "import java.util.HashMap;\n\npublic class Main {\n    public static void main(String[] args) {\n        HashMap<String, Integer> m = new HashMap<>();\n        m.put(\"kim\", 1);\n        m.put(\"lee\", 3);\n        m.put(\"kim\", 5);\n        System.out.println(m.size() + \" \" + m.get(\"kim\") + \" \" + m.get(\"park\"));\n    }\n}",
   "choices": [
    "2 5 null",
    "3 5 null",
    "2 1 null",
    "3 1 0"
   ],
   "answer": 0,
   "explanation": "\"kim\" 키로 두 번 put했으므로 값이 1에서 5로 바뀌고 개수는 늘지 않는다. 그래서 키는 kim과 lee 두 개이고 get(\"kim\")은 5이다. 없는 키인 \"park\"를 get하면 0이 아니라 null이 나온다.",
   "difficulty": 2
  },
  {
   "id": "np2-u01-c07-q1",
   "conceptId": "np2-u01-c07",
   "type": "short",
   "stem": "Oracle에서 현재 사용자가 소유한 객체의 정보를 조회하려고 한다. 빈칸 ①~③에 들어갈 데이터 사전 뷰의 이름을 쓰시오.",
   "code": "-- (1) 테이블 이름 목록\nSELECT TABLE_NAME FROM ( ① );\n\n-- (2) EMP 테이블의 제약조건 이름과 종류\nSELECT CONSTRAINT_NAME, CONSTRAINT_TYPE\nFROM   ( ② ) WHERE TABLE_NAME = 'EMP';\n\n-- (3) EMP 테이블의 인덱스 이름과 유일 여부\nSELECT INDEX_NAME, UNIQUENESS\nFROM   ( ③ ) WHERE TABLE_NAME = 'EMP';",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "USER_TABLES"
    ],
    [
     "USER_CONSTRAINTS"
    ],
    [
     "USER_INDEXES"
    ]
   ],
   "explanation": "Oracle의 데이터 사전 뷰는 소유한 객체를 볼 때 USER_를 앞에 붙이고 대상을 복수형으로 쓴다. 테이블은 USER_TABLES, 제약조건은 USER_CONSTRAINTS, 인덱스는 USER_INDEXES이다. ALL_을 붙이면 접근할 수 있는 다른 사용자의 객체까지 나온다.",
   "difficulty": 2
  },
  {
   "id": "np2-u01-c07-q2",
   "conceptId": "np2-u01-c07",
   "type": "short",
   "stem": "MySQL에서 다음 일을 하는 명령을 완성하려고 한다. 빈칸 ①~③에 들어갈 말을 한 단어씩 쓰시오.\n\n(1) 현재 데이터베이스의 테이블 목록을 본다.\n(2) 회원 테이블의 칼럼 이름과 타입 등 구조를 본다.\n(3) shop 데이터베이스의 테이블 이름을 SELECT 문으로 조회한다.",
   "code": "(1) ( ① ) TABLES;\n(2) ( ② ) 회원;\n(3) SELECT TABLE_NAME FROM ( ③ ).TABLES\n    WHERE TABLE_SCHEMA = 'shop';",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "SHOW"
    ],
    [
     "DESC",
     "DESCRIBE",
     "EXPLAIN",
     "SHOW COLUMNS FROM",
     "SHOW FIELDS FROM"
    ],
    [
     "INFORMATION_SCHEMA"
    ]
   ],
   "explanation": "MySQL은 SHOW TABLES로 테이블 목록을 보고, DESC(DESCRIBE) 테이블로 구조를 본다. 데이터 사전에 해당하는 정보는 INFORMATION_SCHEMA 데이터베이스에 모여 있어 SELECT로 조회할 수 있다.",
   "difficulty": 2
  },
  {
   "id": "np2-u01-c07-q3",
   "conceptId": "np2-u01-c07",
   "type": "short",
   "stem": "회원 테이블의 이메일 칼럼에 중복 값을 허용하지 않는 인덱스 idx_email을 만드는 CREATE 문을 한 줄로 쓰시오. (정렬 방향은 쓰지 않는다)",
   "answers": [
    [
     "CREATE UNIQUE INDEX idx_email ON 회원 (이메일)"
    ]
   ],
   "explanation": "인덱스 생성문은 CREATE [UNIQUE] INDEX 인덱스이름 ON 테이블 (칼럼) 형식이다. 중복을 막으려면 INDEX 앞에 UNIQUE를 쓴다. 테이블 이름 앞의 ON을 빠뜨리거나 UNIQUE를 INDEX 뒤에 쓰지 않도록 한다.",
   "difficulty": 2
  },
  {
   "id": "np2-u01-c07-q4",
   "conceptId": "np2-u01-c07",
   "type": "short",
   "stem": "회원 테이블이 비어 있는 상태에서 다음 SQL을 차례로 실행했다. 오류가 난 문장은 반영되지 않고 다음 문장으로 넘어간다. 마지막 SELECT 문의 결과 값을 쓰시오.",
   "code": "CREATE TABLE 회원 (번호 INT PRIMARY KEY, 이름 VARCHAR(20), 지역 VARCHAR(10));\n\nCREATE VIEW 서울회원\nAS SELECT 번호, 이름, 지역 FROM 회원 WHERE 지역 = '서울'\nWITH CHECK OPTION;\n\nINSERT INTO 서울회원 VALUES (1, '김하나', '서울');   -- (1)\nINSERT INTO 서울회원 VALUES (2, '이두리', '부산');   -- (2)\nINSERT INTO 회원     VALUES (3, '박세찬', '부산');   -- (3)\n\nSELECT COUNT(*) FROM 회원;",
   "answers": [
    [
     "2",
     "2건",
     "2개"
    ]
   ],
   "explanation": "뷰에 WITH CHECK OPTION이 있으므로 뷰를 통해 넣는 행은 지역 = '서울'을 만족해야 한다. (1)은 들어가고 (2)는 지역이 부산이라 거부된다. (3)은 뷰가 아니라 원본 테이블에 직접 넣는 것이라 그대로 들어간다. 따라서 회원 테이블에는 2행이 있다.",
   "difficulty": 3
  },
  {
   "id": "np2-u01-c07-q5",
   "conceptId": "np2-u01-c07",
   "type": "short",
   "stem": "상품 테이블에 행이 아래와 같이 4개 있다. 다음 SQL을 차례로 실행했을 때 SELECT 문 ①, ②의 결과 값을 쓰시오.\n\n(번호, 분류, 가격) = (1, 'A', 500), (2, 'B', 1500), (3, 'A', 2000), (4, 'C', 1000)",
   "code": "CREATE TABLE 고가상품 AS SELECT * FROM 상품 WHERE 가격 > 1000;\nCREATE TABLE 상품구조 AS SELECT * FROM 상품 WHERE 1 = 2;\n\nSELECT COUNT(*) FROM 고가상품;   -- ①\nSELECT COUNT(*) FROM 상품구조;   -- ②",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "2",
     "2건",
     "2개"
    ],
    [
     "0",
     "0건",
     "0개"
    ]
   ],
   "explanation": "첫 번째 문장은 가격이 1000보다 큰 행만 복사하므로 1500과 2000의 두 행이 들어간다. 1000은 1000보다 크지 않아 빠진다. 두 번째 문장의 1 = 2는 항상 거짓이라 칼럼 구조만 만들어지고 행은 0개이다.",
   "difficulty": 2
  },
  {
   "id": "np2-u01-c07-q6",
   "conceptId": "np2-u01-c07",
   "type": "mc",
   "stem": "번호가 기본키인 회원 테이블을 CREATE TABLE 회원백업 AS SELECT * FROM 회원; 으로 복사했다. 결과에 대한 설명으로 옳은 것은?",
   "choices": [
    "회원백업에도 번호가 기본키로 지정된다",
    "칼럼과 데이터는 복사되지만 기본키 제약조건은 복사되지 않는다",
    "칼럼 구조만 만들어지고 데이터는 복사되지 않는다",
    "회원백업은 회원을 바라보는 뷰이므로 회원을 고치면 함께 바뀐다"
   ],
   "answer": 1,
   "explanation": "CREATE TABLE ~ AS SELECT는 조회 결과로 새 테이블을 만들어 칼럼과 데이터를 복사한다. 기본키·외래키와 인덱스는 따라오지 않으므로 필요하면 따로 만든다. 데이터 없이 구조만 만들려면 WHERE 1 = 2처럼 거짓 조건을 쓴다. 뷰가 아니라 독립된 테이블이므로 원본을 고쳐도 바뀌지 않는다.",
   "difficulty": 2
  },
  {
   "id": "np2-u01-c08-q1",
   "conceptId": "np2-u01-c08",
   "type": "short",
   "stem": "회원(회원번호)과 도서(도서번호)는 N:M 관계이다. 이 관계를 대출 테이블로 옮기려고 한다. 같은 회원이 같은 도서를 두 번 등록할 수 없도록 두 칼럼을 묶어 기본키로 하고, 연장 횟수는 0 이상만 허용한다. 빈칸 ①~④에 들어갈 키워드를 쓰시오.",
   "code": "CREATE TABLE 대출 (\n  회원번호 INT,\n  도서번호 INT,\n  연장횟수 INT ( ① ) (연장횟수 >= 0),\n  ( ② ) (회원번호, 도서번호),\n  ( ③ ) (회원번호) ( ④ ) 회원 (회원번호),\n  ( ③ ) (도서번호) ( ④ ) 도서 (도서번호)\n);",
   "labels": [
    "①",
    "②",
    "③",
    "④"
   ],
   "answers": [
    [
     "CHECK"
    ],
    [
     "PRIMARY KEY"
    ],
    [
     "FOREIGN KEY"
    ],
    [
     "REFERENCES"
    ]
   ],
   "explanation": "값의 범위를 제한하는 것은 CHECK이다. 교차 테이블은 양쪽의 기본키를 묶어 PRIMARY KEY (회원번호, 도서번호)로 만든다. 각 칼럼은 FOREIGN KEY (칼럼) REFERENCES 테이블 (칼럼) 형식으로 원래 테이블을 참조한다.",
   "difficulty": 2
  },
  {
   "id": "np2-u01-c08-q2",
   "conceptId": "np2-u01-c08",
   "type": "short",
   "stem": "다음 E-R 다이어그램을 관계형 테이블로 옮기려고 한다. 모든 속성은 값이 하나뿐이고, 1:N 관계는 따로 테이블을 만들지 않고 외래키로 표현한다.\n\n- 개체: 부서, 사원, 프로젝트\n- 부서와 사원은 1:N 관계이다 (한 부서에 여러 사원, 한 사원은 한 부서)\n- 사원과 프로젝트는 N:M 관계이다\n\n① 만들어지는 테이블은 모두 몇 개인지, ② 부서번호를 외래키로 넣을 테이블은 무엇인지 쓰시오.",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "4",
     "4개",
     "네 개",
     "넷"
    ],
    [
     "사원",
     "사원 테이블"
    ]
   ],
   "explanation": "개체 3개가 각각 테이블이 되고, N:M 관계인 사원과 프로젝트 사이에 교차 테이블이 하나 더 생겨 모두 4개이다. 1:N 관계는 N쪽에 외래키를 두므로 부서번호는 사원 테이블에 넣는다.",
   "difficulty": 2
  },
  {
   "id": "np2-u01-c08-q3",
   "conceptId": "np2-u01-c08",
   "type": "short",
   "stem": "다음 테이블과 데이터가 있다. DELETE 문을 실행한 뒤 SELECT 문 ①, ②의 결과 값을 쓰시오.\n\n- 고객 (고객번호): 1, 2\n- 주문 (주문번호, 고객번호): (10, 1), (11, 1), (12, 2)\n- 문의 (문의번호, 고객번호): (100, 1), (101, 2)",
   "code": "CREATE TABLE 고객 (고객번호 INT PRIMARY KEY);\nCREATE TABLE 주문 (\n  주문번호 INT PRIMARY KEY,\n  고객번호 INT,\n  FOREIGN KEY (고객번호) REFERENCES 고객 (고객번호) ON DELETE CASCADE\n);\nCREATE TABLE 문의 (\n  문의번호 INT PRIMARY KEY,\n  고객번호 INT,\n  FOREIGN KEY (고객번호) REFERENCES 고객 (고객번호) ON DELETE SET NULL\n);\n\nDELETE FROM 고객 WHERE 고객번호 = 1;\n\nSELECT COUNT(*) FROM 주문;                          -- ①\nSELECT COUNT(*) FROM 문의 WHERE 고객번호 IS NULL;   -- ②",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "1",
     "1건",
     "1개"
    ],
    [
     "1",
     "1건",
     "1개"
    ]
   ],
   "explanation": "주문의 외래키는 ON DELETE CASCADE이므로 고객 1의 주문 10, 11이 함께 지워져 1건만 남는다. 문의의 외래키는 ON DELETE SET NULL이므로 100번 행은 남고 고객번호만 NULL이 된다. 그래서 고객번호가 NULL인 문의는 1건이다.",
   "difficulty": 3
  },
  {
   "id": "np2-u01-c08-q4",
   "conceptId": "np2-u01-c08",
   "type": "short",
   "stem": "다음 업무 설명을 보고 CRUD 매트릭스의 빈칸 ①~③에 들어갈 알파벳 한 글자를 쓰시오.\n\n도서 반납: 회원의 이름을 조회해 화면에 보여 주고, 도서의 상태를 \"대출 중\"에서 \"보관\"으로 바꾸며, 반납 기록에 새 행을 추가한다.",
   "code": "프로세스   | 회원  | 도서  | 반납기록\n도서 반납  | ( ① ) | ( ② ) | ( ③ )",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "R",
     "Read"
    ],
    [
     "U",
     "Update"
    ],
    [
     "C",
     "Create"
    ]
   ],
   "explanation": "회원은 조회만 하므로 R, 도서는 이미 있는 행의 상태 값을 바꾸므로 U, 반납 기록은 새 행을 추가하므로 C이다. 차례로 SELECT, UPDATE, INSERT에 대응한다.",
   "difficulty": 1
  },
  {
   "id": "np2-u01-c08-q5",
   "conceptId": "np2-u01-c08",
   "type": "mc",
   "stem": "E-R 다이어그램의 관계를 테이블로 옮기는 방법으로 옳지 않은 것은?",
   "choices": [
    "1:N 관계는 N쪽 테이블에 1쪽의 기본키를 외래키로 넣는다",
    "N:M 관계는 교차 테이블을 만들어 양쪽의 기본키를 외래키로 넣는다",
    "반드시 부서에 속해야 하는 사원이라면 부서번호 외래키에 NOT NULL을 준다",
    "1:N 관계는 1쪽 테이블에 N쪽의 기본키를 외래키로 넣는다"
   ],
   "answer": 3,
   "explanation": "1:N 관계에서 1쪽에 외래키를 두면 상대가 여럿일 때 한 칸에 여러 값을 넣어야 하므로 옳지 않다. 외래키는 N쪽에 둔다. N:M은 교차 테이블로 풀고, 필수 참여는 외래키의 NOT NULL로 나타낸다.",
   "difficulty": 1
  },
  {
   "id": "np3-u01-c01-q1",
   "conceptId": "np3-u01-c01",
   "type": "short",
   "stem": "UNIX/Linux 파일 권한에 대한 물음에 답하시오.\n\n① 권한 rwx--x--x를 8진수 세 자리로 쓰시오.\n② 8진수 권한 564를 rwx 표기 아홉 글자로 쓰시오.",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "711",
     "0711"
    ],
    [
     "r-xrw-r--"
    ]
   ],
   "explanation": "①은 rwx = 7, --x = 1, --x = 1이므로 711이다. ②는 5 = 4+1이라 r-x, 6 = 4+2라 rw-, 4는 r--이므로 이어 쓰면 r-xrw-r--이다. 권한이 없는 자리는 -로 채운다.",
   "difficulty": 2
  },
  {
   "id": "np3-u01-c01-q2",
   "conceptId": "np3-u01-c01",
   "type": "short",
   "stem": "현재 작업 디렉터리가 /home/kim/work/src이다. 다음 상대 경로가 가리키는 위치를 절대 경로로 쓰시오.\n\n① ../doc/a.txt\n② ../../../lee/b.txt",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "/home/kim/work/doc/a.txt"
    ],
    [
     "/home/lee/b.txt"
    ]
   ],
   "explanation": "①은 한 단계 올라가 /home/kim/work가 되고 doc로 들어가므로 /home/kim/work/doc/a.txt이다. ②는 세 단계 올라가면 work, kim을 지나 /home이 되고 lee로 들어가므로 /home/lee/b.txt이다.",
   "difficulty": 2
  },
  {
   "id": "np3-u01-c01-q3",
   "conceptId": "np3-u01-c01",
   "type": "short",
   "stem": "log.txt의 내용이 아래와 같을 때 명령 ①, ②가 출력하는 숫자를 쓰시오.",
   "code": "$ cat log.txt\nERROR network down\nINFO  start\nERROR disk full\nINFO  disk check\nERROR login fail\n\n$ grep ERROR log.txt | wc -l                  # ①\n$ grep ERROR log.txt | grep -v disk | wc -l   # ②",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "3"
    ],
    [
     "2"
    ]
   ],
   "explanation": "①은 ERROR가 들어 있는 줄을 세므로 1, 3, 5번째 줄의 3이다. ②는 ERROR가 들어 있는 줄을 고른 뒤 그중 disk가 들어 있지 않은 줄만 남긴다. 3번째 줄이 빠지므로 2이다.",
   "difficulty": 2
  },
  {
   "id": "np3-u01-c01-q4",
   "conceptId": "np3-u01-c01",
   "type": "short",
   "stem": "Linux에서 다음 일을 하려고 한다. 빈칸 ①~③에 들어갈 명령이나 기호를 쓰시오.\n\n(1) backup.sh를 nice 값을 10만큼 높여 새로 실행한다.\n(2) 이미 실행 중인 PID 2100 프로세스의 nice 값을 5로 바꾼다.\n(3) backup.sh를 백그라운드로 실행한다.",
   "code": "(1) ( ① ) -n 10 ./backup.sh\n(2) ( ② ) -n 5 -p 2100\n(3) ./backup.sh ( ③ )",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "nice"
    ],
    [
     "renice"
    ],
    [
     "&"
    ]
   ],
   "explanation": "새로 실행하면서 우선순위를 정할 때는 nice, 이미 실행 중인 프로세스의 우선순위를 바꿀 때는 renice를 쓴다. 명령 끝에 &를 붙이면 백그라운드로 실행되어 바로 다음 명령을 입력할 수 있다.",
   "difficulty": 2
  },
  {
   "id": "np3-u01-c01-q5",
   "conceptId": "np3-u01-c01",
   "type": "mc",
   "stem": "Linux에서 CPU를 많이 쓰는 네 프로세스의 nice 값이 다음과 같다. 다른 조건이 같다면 CPU를 가장 우선하여 배정받는 것은?\n\nA: 10, B: 0, C: -5, D: 19",
   "choices": [
    "A",
    "B",
    "C",
    "D"
   ],
   "answer": 2,
   "explanation": "nice 값은 -20부터 19까지이며 작을수록 우선순위가 높다. 네 값 중 -5가 가장 작으므로 C가 가장 먼저 배정받는다. 19인 D는 우선순위가 가장 낮다.",
   "difficulty": 1
  },
  {
   "id": "np3-u01-c01-q6",
   "conceptId": "np3-u01-c01",
   "type": "short",
   "stem": "Windows 명령 프롬프트에서 다음 일을 하려고 한다. 빈칸 ①~③에 들어갈 명령을 쓰시오.\n\n(1) report.exe를 높음 우선순위로 실행한다.\n(2) 실행 중인 프로세스 목록을 본다.\n(3) PID가 3120인 프로세스를 강제로 끝낸다.",
   "code": "(1) ( ① ) /high report.exe\n(2) ( ② )\n(3) ( ③ ) /pid 3120 /f",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "start",
     "start.exe"
    ],
    [
     "tasklist",
     "tasklist.exe"
    ],
    [
     "taskkill",
     "taskkill.exe"
    ]
   ],
   "explanation": "start 명령에 /high 같은 옵션을 붙이면 우선순위를 정해 프로그램을 실행한다. 프로세스 목록은 tasklist로 보고, taskkill에 /pid로 번호를 주어 끝낸다. /f는 강제 종료 옵션이다. kill과 ps는 UNIX/Linux 명령이다.",
   "difficulty": 2
  },
  {
   "id": "np3-u02-c01-q1",
   "conceptId": "np3-u02-c01",
   "type": "short",
   "stem": "사용성 테스트에 참여하는 사람의 역할이다. ①, ②에 해당하는 역할의 이름을 쓰시오.\n\n① 참가자에게 과업을 안내하고 테스트를 이끈다. 중립을 지켜야 하며 사용법을 가르쳐 주지 않는다.\n② 기획자나 개발자 등이 맡으며, 참가자와 떨어진 공간에서 테스트 과정을 지켜본다.",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "진행자",
     "테스트 진행자",
     "사용성 테스트 진행자",
     "평가 진행자",
     "모더레이터",
     "퍼실리테이터",
     "Facilitator",
     "Moderator",
     "퍼실러테이터",
     "테스트 모더레이터"
    ],
    [
     "관찰자",
     "테스트 관찰자",
     "사용성 테스트 관찰자",
     "옵서버",
     "옵저버",
     "Observer",
     "참관자",
     "참관인"
    ]
   ],
   "explanation": "테스트를 이끄는 사람은 진행자(Facilitator, Moderator)이다. 진행자가 답을 알려 주면 결과가 왜곡되므로 중립을 지킨다. 관찰자는 제품과 관련된 사람이 많아 참가자에게 영향을 주지 않도록 관찰실에서 따로 지켜본다.",
   "difficulty": 1
  },
  {
   "id": "np3-u02-c01-q2",
   "conceptId": "np3-u02-c01",
   "type": "short",
   "stem": "다음 설명에 해당하는 사용성 테스트 기법을 쓰시오.\n\n참가자가 과업을 수행하는 동안 머릿속에 떠오르는 생각과 느낌을 말로 표현하게 하는 방법이다. 진행자는 참가자가 어디서, 왜 헤매는지 알 수 있다.",
   "answers": [
    [
     "소리 내어 생각하기",
     "소리내어 생각하기",
     "소리 내어 생각하기 기법",
     "생각 말하기",
     "사고 구술",
     "사고 구술법",
     "사고 발화법",
     "Think Aloud",
     "Think-Aloud",
     "Thinking Aloud",
     "씽크 얼라우드",
     "싱크 얼라우드",
     "발성 사고법",
     "발성 사고",
     "사고 구술 기법",
     "사고 발화",
     "구술 사고법",
     "소리 내어 생각하기 방법",
     "소리 내어 생각하기법",
     "소리 내어 말하기",
     "소리내어 생각 말하기",
     "생각 말하기 기법",
     "생각 소리 내어 말하기",
     "Think Aloud 기법",
     "Think Aloud Protocol",
     "Think-Aloud Protocol",
     "Think Aloud Method",
     "Thinking-Aloud",
     "Think Out Loud",
     "싱크 얼라우드 기법",
     "씽크 어라우드",
     "싱크 어라우드",
     "띵크 얼라우드",
     "소리 내어 생각하기(Think Aloud)"
    ]
   ],
   "explanation": "생각을 말하면서 과업을 하게 하는 방법은 소리 내어 생각하기(Think Aloud)이다. 행동만 보아서는 알기 어려운 이유를 파악할 수 있다. 과업이 끝난 뒤에 묻는 사후 인터뷰와는 시점이 다르다.",
   "difficulty": 2
  },
  {
   "id": "np3-u02-c01-q3",
   "conceptId": "np3-u02-c01",
   "type": "short",
   "stem": "참가자 8명에게 \"회원 가입하기\" 과업을 시켰더니 6명이 성공했다. 성공한 6명이 걸린 시간은 40초, 50초, 60초, 70초, 80초, 60초이다. ① 과업 성공률(%)과 ② 성공한 참가자의 평균 수행 시간(초)을 쓰시오.",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "75",
     "75%",
     "75퍼센트"
    ],
    [
     "60",
     "60초"
    ]
   ],
   "explanation": "성공률은 6 ÷ 8 × 100 = 75%이다. 걸린 시간의 합은 40 + 50 + 60 + 70 + 80 + 60 = 360초이고, 성공한 6명으로 나누면 60초이다. 성공률의 분모는 전체 참가자 수라는 점에 주의한다.",
   "difficulty": 2
  },
  {
   "id": "np3-u02-c01-q4",
   "conceptId": "np3-u02-c01",
   "type": "short",
   "stem": "한 참가자가 SUS 설문 10문항(5점 척도)에 아래와 같이 답했다. 이 참가자의 SUS 점수를 구하시오.",
   "code": "문항  1  2  3  4  5  6  7  8  9  10\n응답  4  2  5  2  4  1  5  3  4  2",
   "answers": [
    [
     "80",
     "80점",
     "80.0"
    ]
   ],
   "explanation": "홀수 문항은 응답에서 1을 빼므로 3 + 4 + 3 + 4 + 3 = 17이다. 짝수 문항은 5에서 응답을 빼므로 3 + 3 + 4 + 2 + 3 = 15이다. 합계 32에 2.5를 곱하면 80점이다.",
   "difficulty": 3
  },
  {
   "id": "np3-u02-c01-q5",
   "conceptId": "np3-u02-c01",
   "type": "short",
   "stem": "사용성 테스트의 진행 순서를 나타낸 것이다. 빈칸 ①, ②에 들어갈 말을 쓰시오.\n\n계획서 작성 → ( ① ) 테스트 → 본 테스트 → 결과 분석과 이슈 도출 → 개선 방안 수립 → 수정 계획 수립 → ( ② ) 작성과 공유\n\n①은 본 테스트 전에 적은 인원으로 미리 해 보며 과업과 절차의 문제를 찾는 것이고, ②는 테스트 개요, 이슈와 심각도, 개선 방안을 정리해 관련 부서에 전하는 문서이다.",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "파일럿",
     "파일럿 테스트",
     "Pilot",
     "Pilot Test",
     "파일롯",
     "파일롯 테스트",
     "파일럿 사용성 테스트",
     "예비",
     "예비 테스트",
     "사전",
     "사전 테스트",
     "시범",
     "시범 테스트"
    ],
    [
     "결과 보고서",
     "결과보고서",
     "보고서",
     "테스트 결과 보고서",
     "사용성 테스트 결과 보고서",
     "UI 개선 결과 보고서",
     "평가 보고서",
     "평가 결과 보고서",
     "사용성 평가 보고서",
     "사용성 평가 결과 보고서",
     "사용성 테스트 보고서",
     "테스트 보고서",
     "최종 보고서",
     "최종 결과 보고서",
     "결과서",
     "테스트 결과서"
    ]
   ],
   "explanation": "본 테스트 전에 소규모로 시험해 보는 것은 파일럿 테스트이다. 과업 설명이 모호하거나 시간이 부족한 문제를 미리 고칠 수 있다. 마지막에는 결과 보고서를 만들어 개발자, PM 등 관련 부서와 공유한다.",
   "difficulty": 2
  },
  {
   "id": "np3-u02-c01-q6",
   "conceptId": "np3-u02-c01",
   "type": "mc",
   "stem": "사용성 테스트를 수행하는 방법으로 가장 알맞은 것은?",
   "choices": [
    "참가자가 헤매면 진행자가 어느 단추를 눌러야 하는지 바로 알려 준다",
    "개발한 사람이 진행을 맡아 화면의 의도를 설명하면서 과업을 시킨다",
    "과업 시나리오에 눌러야 할 단추의 이름과 순서를 모두 적어 준다",
    "참가자의 능력이 아니라 제품을 평가하는 것임을 시작하기 전에 알려 준다"
   ],
   "answer": 3,
   "explanation": "평가 대상은 제품이므로 이를 미리 알려 참가자가 긴장을 풀고 평소처럼 쓰게 한다. 진행자가 답을 알려 주거나 의도를 설명하면 실제로 생기는 문제를 발견할 수 없다. 시나리오에는 단추 이름이 아니라 상황과 목표를 적는다.",
   "difficulty": 1
  },
  {
   "id": "np3-u03-c04-q1",
   "conceptId": "np3-u03-c04",
   "type": "short",
   "stem": "애플리케이션 배포 절차를 순서대로 나타낸 것이다. 빈칸 ①~③에 들어갈 단계의 이름을 쓰시오.\n\n( ① ) : 형상 관리 서버에서 배포할 버전의 소스를 내려받는다. (체크인의 반대)\n↓\n소스 검증 : 정적 분석 도구로 소스를 검사한다.\n↓\n( ② ) : 컴파일하고 테스트한 뒤 jar, war 같은 배포 파일을 만든다.\n↓\n배포 : 운영 서버에 올리고 정상인지 확인한다.\n↓\n( ③ ) : 문제가 있으면 이전 버전으로 되돌린다.",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "체크아웃",
     "Check-Out",
     "Check Out",
     "Checkout",
     "소스 체크아웃"
    ],
    [
     "빌드",
     "Build",
     "소스 빌드",
     "애플리케이션 빌드"
    ],
    [
     "롤백",
     "Rollback",
     "Roll Back",
     "Roll-back",
     "원복"
    ]
   ],
   "explanation": "저장소에서 소스를 가져오는 것은 체크아웃, 소스를 실행할 수 있는 배포 파일로 만드는 것은 빌드이다. 배포한 뒤 문제가 생겨 이전 버전으로 되돌리는 것은 롤백이다. 체크인은 반대로 고친 소스를 저장소에 넣는 것이다.",
   "difficulty": 1
  },
  {
   "id": "np3-u03-c04-q2",
   "conceptId": "np3-u03-c04",
   "type": "short",
   "stem": "다음 파일을 빌드 파일로 사용하는 빌드 도구의 이름을 쓰시오.\n\n① build.gradle\n② pom.xml\n③ build.xml",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "Gradle",
     "그레이들",
     "그래들"
    ],
    [
     "Maven",
     "메이븐",
     "Apache Maven",
     "아파치 메이븐"
    ],
    [
     "Ant",
     "앤트",
     "Apache Ant",
     "아파치 앤트"
    ]
   ],
   "explanation": "build.gradle은 Gradle, pom.xml은 Maven, build.xml은 Ant의 빌드 파일이다. Maven과 Ant는 둘 다 XML을 쓰므로 파일 이름으로 구별한다. Gradle은 XML 대신 Groovy나 Kotlin으로 쓴다.",
   "difficulty": 1
  },
  {
   "id": "np3-u03-c04-q3",
   "conceptId": "np3-u03-c04",
   "type": "short",
   "stem": "Git으로 다음 작업을 차례로 하려고 한다. 빈칸 ①~④에 들어갈 명령을 한 단어씩 쓰시오.\n\n(1) 원격 저장소를 내 PC에 처음으로 복제한다.\n(2) 기록 대상에 올린 변경을 로컬 저장소에 기록한다.\n(3) 로컬 저장소의 기록을 원격 저장소에 올린다.\n(4) 가장 최근 커밋의 내용을 취소하는 새 커밋을 만든다.",
   "code": "(1) git ( ① ) https://git.example.com/shop.git\n    git add .\n(2) git ( ② ) -m \"결제 오류 수정\"\n(3) git ( ③ )\n(4) git ( ④ ) HEAD",
   "labels": [
    "①",
    "②",
    "③",
    "④"
   ],
   "answers": [
    [
     "clone"
    ],
    [
     "commit"
    ],
    [
     "push"
    ],
    [
     "revert"
    ]
   ],
   "explanation": "처음 복제할 때는 clone, 로컬 저장소에 기록할 때는 commit, 원격 저장소에 올릴 때는 push를 쓴다. revert는 이전 커밋을 지우지 않고 그 내용을 취소하는 새 커밋을 만든다. pull은 원격의 변경을 받아 오는 명령으로 push와 방향이 반대이다.",
   "difficulty": 2
  },
  {
   "id": "np3-u03-c04-q4",
   "conceptId": "np3-u03-c04",
   "type": "short",
   "stem": "Maven 기본 수명주기의 주요 단계를 순서대로 나타낸 것이다. 빈칸 ①~③에 들어갈 단계 이름을 영문으로 쓰시오.\n\nvalidate → ( ① ) → test → ( ② ) → verify → install → ( ③ )\n\n①은 소스를 컴파일하고, ②는 jar나 war로 묶으며, ③은 완성된 파일을 원격 저장소에 올린다.",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "compile"
    ],
    [
     "package"
    ],
    [
     "deploy"
    ]
   ],
   "explanation": "컴파일은 compile, 배포 파일로 묶는 것은 package, 원격 저장소에 올리는 것은 deploy이다. install은 내 PC의 로컬 저장소에 넣는 것이라 deploy와 구별한다. mvn package를 실행하면 앞의 compile과 test도 함께 실행된다.",
   "difficulty": 2
  },
  {
   "id": "np3-u03-c04-q5",
   "conceptId": "np3-u03-c04",
   "type": "mc",
   "stem": "빌드하는 도중에 다음과 같은 오류가 나왔다. 가장 먼저 확인할 것으로 알맞은 것은?",
   "code": "Main.java:3: error: package org.json does not exist\nimport org.json.JSONObject;\n               ^\n1 error",
   "choices": [
    "org.json 라이브러리가 의존성 설정에 들어 있는지 확인한다",
    "운영 서버의 디스크 용량이 충분한지 확인한다",
    "3번째 줄 끝에 세미콜론이 빠졌는지 확인한다",
    "단위 테스트의 기대값이 맞는지 확인한다"
   ],
   "answer": 0,
   "explanation": "package ... does not exist는 컴파일러가 그 패키지가 든 라이브러리를 찾지 못했다는 뜻이다. pom.xml이나 build.gradle의 의존성에 라이브러리가 빠졌는지, 이름이 맞는지 확인한다. 세미콜론이 빠졌다면 ';' expected가 나오고, 테스트는 컴파일이 끝난 뒤에 실행된다.",
   "difficulty": 2
  }
 ]
}
);
