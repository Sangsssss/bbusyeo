window.BB_CONTENT.push(
{
 "file": "gw2-a",
 "concepts": [
  {
   "id": "gw2-u01-c01",
   "summary": "절차형 SQL은 SQL에 변수·조건문·반복문·예외 처리를 더해 여러 문장을 하나의 단위로 실행하게 만든 것이다. 블록 구조(DECLARE·BEGIN·EXCEPTION·END), 프로시저와 사용자 정의 함수의 차이, 트리거의 실행 시점, 이벤트의 개념이 출제된다.",
   "body": "## 절차형 SQL이란\n절차형 SQL(Procedural SQL)은 SQL에 변수 선언, 조건문(IF), 반복문(LOOP·WHILE), 예외 처리 같은 프로그래밍 기능을 더한 것이다. 여러 SQL 문을 정해진 순서와 조건에 따라 하나의 단위로 실행할 수 있다. Oracle의 PL/SQL, MySQL의 저장 프로그램(Stored Program)이 대표적이다. 프로시저·사용자 정의 함수·트리거는 DBMS 서버에 저장되어 서버 안에서 실행되므로, 여러 문장을 한 번에 처리해 애플리케이션과 DB 사이의 통신량을 줄일 수 있다.\n\n## 블록 구조\n```\nDECLARE      -- 선언부: 변수·상수·커서 선언\nBEGIN        -- 실행부: SQL 문과 IF·LOOP 등 제어문\n  ...\nEXCEPTION    -- 예외 처리부: 실행 중 오류가 나면 처리\n  ...\nEND;\n```\n\n| 부분 | 키워드 | 필수 여부 | 역할 |\n|---|---|---|---|\n| 선언부 | DECLARE | 생략 가능 | 블록 안에서 쓸 변수·상수·커서 정의 |\n| 실행부 | BEGIN ~ END | 필수 | SQL 문과 제어문으로 실제 로직 처리 |\n| 예외 처리부 | EXCEPTION | 생략 가능 | 오류 종류별 처리 방법 정의 |\n\n위 구분은 Oracle PL/SQL 기준이다. 예외 처리는 'SQL 오류 처리' 개념에서 자세히 다룬다.\n\n## 프로시저·사용자 정의 함수·트리거 비교\n| 구분 | 프로시저(Procedure) | 사용자 정의 함수(User-Defined Function) | 트리거(Trigger) |\n|---|---|---|---|\n| 실행 방법 | CALL(또는 EXECUTE)로 직접 호출 | SELECT 문 등 SQL 식 안에서 호출 | 이벤트가 발생하면 DBMS가 자동 실행 |\n| 반환값 | 없음 (OUT 매개변수로 값 전달 가능) | RETURN으로 단일 값을 반드시 반환 | 없음 |\n| 매개변수 | IN, OUT, INOUT | IN만 가능 (MySQL 기준) | 없음 |\n\n- 사용자 정의 함수는 정의할 때 반환 자료형(RETURNS)을 적고, 본문에 `RETURN 값` 문이 있어야 한다. `SELECT 함수명(인수)`처럼 식 안에서 쓴다.\n- 트리거는 직접 호출할 수 없고 활성화·비활성화만 할 수 있다.\n\n## 트리거(Trigger)\n테이블에 INSERT·UPDATE·DELETE 같은 데이터 변경 이벤트가 발생하면 자동으로 실행되는 절차형 SQL이다. 변경 이력(로그) 기록, 관련 테이블 자동 갱신, 업무 규칙 검사 등에 쓴다.\n```\nCREATE TRIGGER 트리거명\n  {BEFORE | AFTER} {INSERT | UPDATE | DELETE} ON 테이블명\n  [FOR EACH ROW]\nBEGIN\n  실행할 SQL;\nEND;\n```\n- 실행 시점: BEFORE는 데이터 변경 전에, AFTER는 변경 후에 실행된다. Oracle은 뷰에 대해 INSTEAD OF 트리거도 지원한다.\n- 실행 단위: FOR EACH ROW를 쓰면 행 트리거가 되어 영향받은 행마다 한 번씩 실행된다. Oracle에서 이를 생략하면 문장 트리거가 되어 SQL 문 하나당 한 번 실행된다.\n- NEW와 OLD: NEW는 새로 들어오거나 바뀐 뒤의 값, OLD는 바뀌기 전이나 삭제되기 전의 값이다. INSERT에서는 OLD가, DELETE에서는 NEW가 NULL이고, UPDATE에서는 둘 다 쓴다. Oracle 트리거 본문에서는 `:NEW.열`, `:OLD.열`처럼 콜론을 붙인다.\n- 제약: 트리거 안에서는 COMMIT·ROLLBACK 같은 트랜잭션 제어문을 쓸 수 없고, 그런 문장이 들어 있는 프로시저를 호출해도 안 된다(Oracle은 자율 트랜잭션으로 선언한 트리거만 예외). COMMIT·ROLLBACK을 DCL로 분류하는 수험서 기준으로 말하면 \"트리거에는 DCL을 쓸 수 없다\"가 된다.\n\n## 이벤트(Event)\n정해진 시각이나 일정한 주기에 따라 SQL을 자동 실행하는 예약 작업이다(MySQL의 CREATE EVENT). 시간이 흐르면 발동한다는 뜻에서 '시간 트리거(temporal trigger)'라고도 부르지만, 트리거는 테이블의 데이터 변경에 반응하고 이벤트는 시간에 반응한다는 점이 다르다.\n```\nCREATE EVENT 로그정리\n  ON SCHEDULE EVERY 1 DAY\n  DO DELETE FROM 접속로그 WHERE 접속일 < NOW() - INTERVAL 30 DAY;\n```\n- `ON SCHEDULE AT 시각`은 한 번만, `ON SCHEDULE EVERY 간격 [STARTS 시각] [ENDS 시각]`은 주기적으로 반복 실행한다.\n- 이벤트 스케줄러(event_scheduler)가 켜져 있어야 실행된다.\n- 실행 기간이 끝난 이벤트는 기본적으로 자동 삭제된다(ON COMPLETION NOT PRESERVE). ON COMPLETION PRESERVE를 지정하면 남는다.\n\n> 암기: 프로시저는 불러야(CALL) 실행, 함수는 값을 돌려줌(RETURN), 트리거는 데이터가 바뀌면 자동, 이벤트는 시간이 되면 자동.",
   "keyPoints": [
    "절차형 SQL 블록은 DECLARE(선언부, 생략 가능), BEGIN~END(실행부, 필수), EXCEPTION(예외 처리부, 생략 가능)으로 구성된다.",
    "사용자 정의 함수는 RETURN으로 단일 값을 반환하고 SQL 식 안에서 호출하며, 프로시저는 CALL로 호출하고 반환값이 없다(OUT 매개변수는 사용 가능).",
    "트리거는 INSERT·UPDATE·DELETE 이벤트가 발생하면 자동 실행되며, BEFORE/AFTER로 시점을, FOR EACH ROW로 행 단위 실행을 지정한다.",
    "트리거 안에서는 COMMIT·ROLLBACK 같은 트랜잭션 제어문을 사용할 수 없다.",
    "이벤트는 정해진 시각(AT)이나 주기(EVERY)에 따라 SQL을 자동 실행하는 예약 작업이다."
   ],
   "sources": [
    {
     "title": "Oracle Database PL/SQL Language Reference 19c - Trigger Restrictions",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/lnpls/trigger-restrictions.html"
    },
    {
     "title": "MySQL 8.0 Reference Manual - CREATE PROCEDURE and CREATE FUNCTION Statements",
     "url": "https://dev.mysql.com/doc/refman/8.0/en/create-procedure.html"
    },
    {
     "title": "MySQL 8.0 Reference Manual - CREATE EVENT Statement",
     "url": "https://dev.mysql.com/doc/refman/8.0/en/create-event.html"
    }
   ]
  },
  {
   "id": "gw2-u01-c02",
   "summary": "DML은 테이블의 데이터를 검색(SELECT)·삽입(INSERT)·수정(UPDATE)·삭제(DELETE)하는 언어다. SELECT 문의 구조, WHERE 조건식(LIKE·IN·BETWEEN·IS NULL), DISTINCT, ORDER BY와 각 문장의 기본 문법이 SQL 문제의 기초가 된다.",
   "body": "## DML이란\nDML(Data Manipulation Language, 데이터 조작어)은 테이블에 저장된 데이터를 검색·삽입·수정·삭제하는 언어다.\n\n| 명령 | 기능 | 기본 형식 |\n|---|---|---|\n| SELECT | 검색 | SELECT 열 FROM 테이블 WHERE 조건 |\n| INSERT | 삽입 | INSERT INTO 테이블 (열) VALUES (값) |\n| UPDATE | 수정 | UPDATE 테이블 SET 열 = 값 WHERE 조건 |\n| DELETE | 삭제 | DELETE FROM 테이블 WHERE 조건 |\n\n테이블 구조를 만들고 바꾸는 CREATE·ALTER·DROP은 DDL, 권한을 다루는 GRANT·REVOKE는 DCL이다.\n\n## SELECT 문의 구조\n```\nSELECT [ALL | DISTINCT] 열1, 열2 [AS 별칭]\nFROM 테이블\n[WHERE 조건]\n[GROUP BY 열 [HAVING 그룹조건]]\n[ORDER BY 열 [ASC | DESC]];\n```\n- 논리적 처리 순서는 FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY다.\n- `*`는 모든 열을 뜻한다.\n- DISTINCT: 결과에서 중복 행을 제거한다. 열을 여러 개 쓰면 그 열들의 값 조합이 같은 행만 하나로 합친다. ALL(기본값)은 중복을 그대로 둔다.\n- ORDER BY: 결과를 정렬한다. ASC(오름차순)가 기본값이고 DESC는 내림차순이다. `ORDER BY 학년 DESC, 점수 ASC`처럼 여러 기준을 쓰면 앞 기준 값이 같을 때 다음 기준으로 정렬한다.\n- GROUP BY·HAVING은 '그룹 함수와 윈도우 함수' 개념에서 다룬다.\n\n## WHERE 조건식\n| 연산자 | 의미 | 예 |\n|---|---|---|\n| =, <>, >, >=, <, <= | 비교 (<>는 같지 않음) | 점수 >= 80 |\n| AND, OR, NOT | 논리 연산 (우선순위: NOT → AND → OR) | 학년 = 1 AND 점수 >= 80 |\n| BETWEEN a AND b | a 이상 b 이하 (양 끝값 포함) | 점수 BETWEEN 80 AND 90 |\n| IN (값1, 값2, ...) | 목록 중 하나와 같음 | 학과 IN ('컴공', '전자') |\n| LIKE | 문자 패턴 비교 | 이름 LIKE '김%' |\n| IS NULL, IS NOT NULL | NULL인지 검사 | 연락처 IS NULL |\n\n- LIKE 패턴에서 `%`는 0개 이상의 아무 문자, `_`는 정확히 1개의 아무 문자다. `'김%'`는 김으로 시작, `'%수'`는 수로 끝남, `'%정%'`는 정을 포함, `'김_'`는 김으로 시작하는 두 글자다.\n- NULL은 '값이 없음'이라 `= NULL`로 비교하면 참이 되지 않아 아무 행도 나오지 않는다. 반드시 `IS NULL`을 쓴다.\n- AND가 OR보다 먼저 계산된다. `학과 = '경영' OR 학과 = '컴공' AND 점수 >= 85`는 `학과 = '경영' OR (학과 = '컴공' AND 점수 >= 85)`로 처리된다. 다른 뜻이라면 괄호를 써야 한다.\n\n## INSERT·UPDATE·DELETE\n```\nINSERT INTO 학생 (학번, 이름, 학과) VALUES (1007, '최유리', '전자');\nINSERT INTO 우수학생 SELECT 학번, 이름 FROM 학생 WHERE 점수 >= 90;\nUPDATE 학생 SET 학년 = 3, 점수 = 점수 + 5 WHERE 학번 = 1001;\nDELETE FROM 학생 WHERE 학과 = '경영';\n```\n- INSERT에서 모든 열에 정의된 순서대로 값을 넣을 때는 열 목록을 생략할 수 있다. 다른 SELECT 문의 결과를 한꺼번에 넣을 수도 있다.\n- UPDATE·DELETE에서 WHERE를 빼면 테이블의 모든 행이 대상이 된다.\n- DELETE는 행만 지우고 테이블 구조는 남긴다. 테이블 자체를 없애는 것은 DDL인 DROP TABLE이다.\n\n> 짝으로 외운다: INSERT INTO ~ VALUES, UPDATE ~ SET, DELETE FROM ~, SELECT ~ FROM.",
   "keyPoints": [
    "DML은 SELECT·INSERT·UPDATE·DELETE이며 데이터를 검색·삽입·수정·삭제한다.",
    "BETWEEN a AND b는 a 이상 b 이하로 양 끝값을 포함한다.",
    "LIKE에서 %는 0개 이상의 문자, _는 정확히 한 문자를 뜻한다.",
    "NULL 검사는 = NULL이 아니라 IS NULL(IS NOT NULL)로 한다.",
    "논리 연산의 우선순위는 NOT, AND, OR 순이다.",
    "ORDER BY의 기본 정렬은 오름차순(ASC)이고, DISTINCT는 중복 행을 제거한다."
   ],
   "sources": [
    {
     "title": "PostgreSQL Documentation - SELECT",
     "url": "https://www.postgresql.org/docs/current/sql-select.html"
    },
    {
     "title": "PostgreSQL Documentation - Lexical Structure (Operator Precedence)",
     "url": "https://www.postgresql.org/docs/current/sql-syntax-lexical.html"
    }
   ]
  },
  {
   "id": "gw2-u01-c03",
   "summary": "DCL은 권한을 부여·취소하는 GRANT·REVOKE와, 정보처리기사 수험서 분류에서 함께 다루는 COMMIT·ROLLBACK·SAVEPOINT로 이루어진다. WITH GRANT OPTION, GRANT OPTION FOR, CASCADE의 의미와 SAVEPOINT를 이용한 부분 롤백 결과가 자주 출제된다.",
   "body": "## DCL이란\nDCL(Data Control Language, 데이터 제어어)은 데이터의 보안(권한), 무결성, 회복, 병행 제어를 위해 주로 데이터베이스 관리자(DBA)가 사용하는 언어다.\n\n| 명령 | 기능 |\n|---|---|\n| GRANT | 사용자에게 권한 부여 |\n| REVOKE | 부여한 권한 취소 |\n| COMMIT | 트랜잭션의 변경 내용을 DB에 영구 반영 |\n| ROLLBACK | 아직 COMMIT하지 않은 변경 내용을 취소 |\n| SAVEPOINT | 트랜잭션 안에 되돌아갈 저장점 지정 |\n\n> 분류 주의: 정보처리기사 수험서는 흔히 COMMIT·ROLLBACK·SAVEPOINT를 DCL에 넣어 설명하지만, SQLD와 Oracle 문서는 이들을 TCL(Transaction Control Language)로 따로 분류한다. GRANT·REVOKE가 DCL이라는 점은 어느 쪽이든 같다.\n\n## GRANT: 권한 부여\n```\nGRANT 권한_리스트 ON 개체 TO 사용자 [WITH GRANT OPTION];\n```\n- 권한: SELECT, INSERT, UPDATE, DELETE, REFERENCES, ALL(모든 권한) 등. `GRANT UPDATE (점수) ON 학생 TO 홍길동;`처럼 열 단위로도 줄 수 있다.\n- 사용자 자리에 PUBLIC을 쓰면 모든 사용자에게 부여된다.\n- WITH GRANT OPTION: 받은 권한을 다른 사용자에게 다시 부여할 수 있는 권한까지 함께 준다.\n\n## REVOKE: 권한 취소\n```\nREVOKE [GRANT OPTION FOR] 권한_리스트 ON 개체 FROM 사용자 [CASCADE | RESTRICT];\n```\n\n| 옵션 | 의미 |\n|---|---|\n| GRANT OPTION FOR | 권한 자체는 남기고, 다른 사용자에게 다시 부여할 수 있는 권한만 취소 |\n| CASCADE | 그 사용자가 WITH GRANT OPTION으로 다른 사용자에게 넘겨준 권한까지 연쇄적으로 취소 |\n| RESTRICT | 다른 사용자에게 넘겨준 권한이 있으면 취소를 거부 |\n\n- GRANT는 TO, REVOKE는 FROM을 쓴다.\n- 표준 SQL은 CASCADE나 RESTRICT 중 하나를 쓰도록 정하지만 DBMS마다 기본 동작이 다르다. PostgreSQL은 생략하면 RESTRICT로 처리하고, Oracle은 객체 권한을 회수하면 그 사용자가 넘겨준 권한까지 자동으로 회수한다.\n\n예) DBA가 홍길동에게 학생 테이블의 SELECT 권한을 WITH GRANT OPTION으로 주고, 홍길동이 이 권한을 임꺽정에게 주었다. DBA가 `REVOKE SELECT ON 학생 FROM 홍길동 CASCADE;`를 실행하면 홍길동과 임꺽정 모두 권한을 잃는다.\n\n## COMMIT·ROLLBACK·SAVEPOINT\n- COMMIT: 트랜잭션이 정상 완료되었음을 알리고 변경 내용을 영구 반영한다. COMMIT한 내용은 ROLLBACK으로 되돌릴 수 없다.\n- ROLLBACK: COMMIT되지 않은 변경 내용을 모두 취소하고 트랜잭션 시작 전 상태로 되돌린다.\n- SAVEPOINT 이름: 트랜잭션 중간에 저장점을 만든다. `ROLLBACK TO 이름`은 그 저장점 이후의 작업만 취소하며, 그 저장점 뒤에 만든 다른 저장점도 함께 없어진다.\n- Oracle은 DDL 문(CREATE·ALTER·DROP 등)을 실행하기 전과 후에 자동으로 COMMIT한다.\n\n```\nINSERT INTO 로그 VALUES (1);\nSAVEPOINT A;\nINSERT INTO 로그 VALUES (2);\nROLLBACK TO A;      -- 2를 넣은 작업만 취소\nCOMMIT;             -- 로그 테이블에는 1만 남는다\n```\n\n> 암기: 줄 때는 TO, 뺏을 때는 FROM. WITH GRANT OPTION은 '남에게도 줄 수 있음', CASCADE는 '줄줄이 회수'.",
   "keyPoints": [
    "GRANT 권한 ON 개체 TO 사용자 [WITH GRANT OPTION], REVOKE [GRANT OPTION FOR] 권한 ON 개체 FROM 사용자 [CASCADE | RESTRICT] 형식이다.",
    "WITH GRANT OPTION으로 권한을 받은 사용자는 그 권한을 다른 사용자에게 다시 부여할 수 있다.",
    "REVOKE ... CASCADE는 그 사용자가 다른 사용자에게 부여한 권한까지 연쇄적으로 취소한다.",
    "GRANT OPTION FOR는 권한은 남기고 다른 사용자에게 부여할 수 있는 권한만 취소한다.",
    "COMMIT은 영구 반영, ROLLBACK은 미확정 변경 취소, SAVEPOINT는 부분 롤백을 위한 저장점이다."
   ],
   "sources": [
    {
     "title": "PostgreSQL Documentation - GRANT",
     "url": "https://www.postgresql.org/docs/current/sql-grant.html"
    },
    {
     "title": "PostgreSQL Documentation - REVOKE",
     "url": "https://www.postgresql.org/docs/current/sql-revoke.html"
    },
    {
     "title": "Oracle Database SQL Language Reference 19c - Types of SQL Statements",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Types-of-SQL-Statements.html"
    }
   ]
  },
  {
   "id": "gw2-u01-c04",
   "summary": "집계 함수는 여러 행을 모아 하나의 값을 계산하고, GROUP BY·HAVING은 그룹별 집계와 그룹 조건을, ROLLUP·CUBE·GROUPING SETS는 소계·총계를 만든다. 윈도우 함수(RANK·DENSE_RANK·ROW_NUMBER)는 행을 줄이지 않고 순위·누계를 붙이며, 동순위 처리 차이가 자주 출제된다.",
   "body": "## 집계 함수(그룹 함수)\n여러 행의 값을 모아 하나의 결과를 계산하는 함수다.\n\n| 함수 | 의미 |\n|---|---|\n| COUNT(*) | 행의 개수 (NULL이 있는 행도 셈) |\n| COUNT(열) | 그 열 값이 NULL이 아닌 행의 개수 |\n| SUM(열), AVG(열) | 합계, 평균 (NULL은 빼고 계산) |\n| MAX(열), MIN(열) | 최댓값, 최솟값 |\n\n예를 들어 보너스가 100, NULL, 200, NULL, 300인 5행에서 COUNT(*)는 5, COUNT(보너스)는 3, AVG(보너스)는 600 ÷ 3 = 200이다. NULL을 0으로 보고 5로 나누지 않는다는 점에 주의한다.\n\n## GROUP BY와 HAVING\n```\nSELECT 부서, COUNT(*), AVG(급여)\nFROM 사원\nWHERE 급여 >= 300          -- 그룹을 만들기 전에 개별 행을 거른다\nGROUP BY 부서              -- 부서 값이 같은 행끼리 묶는다\nHAVING AVG(급여) >= 450    -- 만들어진 그룹을 거른다\nORDER BY 부서;\n```\n- GROUP BY를 쓰면 SELECT 목록에는 GROUP BY에 쓴 열과 집계 함수만 쓰는 것이 원칙이다.\n- WHERE는 그룹을 만들기 전의 개별 행을, HAVING은 GROUP BY로 만든 그룹을 거른다. 따라서 `AVG(급여) >= 450` 같은 집계 함수 조건은 WHERE가 아니라 HAVING에 쓴다.\n\n## ROLLUP·CUBE·GROUPING SETS\nGROUP BY 뒤에 써서 소계와 총계를 한 번에 구한다.\n\n| 구문 | 만들어지는 집계 단위 | 개수 |\n|---|---|---|\n| ROLLUP(A, B) | (A, B), (A), 전체 | 열 n개면 n+1가지 |\n| CUBE(A, B) | (A, B), (A), (B), 전체 | 열 n개면 2의 n제곱 가지 |\n| GROUPING SETS((A), (B)) | (A), (B) 지정한 것만 | 지정한 개수 |\n\n- ROLLUP은 오른쪽 열부터 하나씩 빼면서 단계별 소계를 만들고 마지막에 전체 총계를 만든다. 그래서 열 순서가 바뀌면 결과가 달라지며, ROLLUP(부서, 직급)에는 '직급별 소계'가 없다.\n- CUBE는 가능한 모든 조합의 소계를 만든다. CUBE(A, B, C)는 2×2×2 = 8가지다.\n- GROUPING SETS는 지정한 그룹별 결과를 UNION ALL로 합친 것과 같다.\n- 소계·총계 행에서 묶이지 않은 열은 NULL로 표시된다. GROUPING(열) 함수는 그 NULL이 소계 때문에 생긴 것이면 1, 아니면 0을 돌려준다.\n\n## 윈도우 함수\n행을 하나로 합치지 않고, 각 행에 '관련된 행들의 범위(윈도우)'를 대상으로 계산한 값을 붙여 준다. OLAP 함수라고도 한다.\n```\n함수명(인수) OVER ([PARTITION BY 열] [ORDER BY 열 [ASC | DESC]])\n```\n- PARTITION BY: 계산 범위를 열 값별로 나눈다. GROUP BY처럼 나누지만 결과 행 수는 줄지 않는다.\n- ORDER BY: 윈도우 안에서 순서(순위 기준)를 정한다.\n- 윈도우 함수는 SELECT 목록과 ORDER BY 절에만 쓸 수 있고 WHERE·GROUP BY·HAVING에는 쓸 수 없다.\n\n급여 600, 500, 400, 400, 300을 내림차순으로 순위를 매기면 다음과 같다.\n\n| 급여 | RANK | DENSE_RANK | ROW_NUMBER |\n|---|---|---|---|\n| 600 | 1 | 1 | 1 |\n| 500 | 2 | 2 | 2 |\n| 400 | 3 | 3 | 3 |\n| 400 | 3 | 3 | 4 |\n| 300 | 5 | 4 | 5 |\n\n- RANK: 같은 값은 같은 순위를 받고, 다음 순위는 동순위 개수만큼 건너뛴다.\n- DENSE_RANK: 같은 값은 같은 순위를 받고, 다음 순위를 건너뛰지 않는다.\n- ROW_NUMBER: 값이 같아도 서로 다른 연속 번호를 매긴다(같은 값끼리 누가 앞 번호를 받을지는 DBMS가 정한다).\n- 그 밖에 집계 함수에 OVER를 붙인 것(`SUM(급여) OVER (PARTITION BY 부서)`는 각 행에 자기 부서의 급여 합계를 붙임), 행 순서 함수(LAG·LEAD·FIRST_VALUE·LAST_VALUE), 비율 함수(PERCENT_RANK·CUME_DIST)가 있다.\n\n> 암기: RANK는 '건너뛰는' 순위(1, 1, 3), DENSE_RANK는 '빽빽한' 순위(1, 1, 2), ROW_NUMBER는 '번호표'(1, 2, 3).",
   "keyPoints": [
    "COUNT(*)는 NULL이 있는 행까지 모두 세고, COUNT(열)·SUM·AVG 등은 NULL을 제외하고 계산한다.",
    "WHERE는 그룹화 전의 행을, HAVING은 GROUP BY로 만든 그룹을 거르며, 집계 함수 조건은 HAVING에 쓴다.",
    "ROLLUP은 열 n개에 대해 n+1가지, CUBE는 2의 n제곱 가지 집계 단위의 소계·총계를 만든다.",
    "RANK는 동순위 다음 순위를 건너뛰고(1,1,3), DENSE_RANK는 건너뛰지 않으며(1,1,2), ROW_NUMBER는 고유한 번호를 매긴다(1,2,3).",
    "윈도우 함수는 OVER 절과 함께 쓰며, PARTITION BY로 계산 범위를 나누어도 결과 행 수는 줄지 않는다."
   ],
   "sources": [
    {
     "title": "Oracle Database Data Warehousing Guide 19c - SQL for Aggregation in Data Warehouses",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/dwhsg/sql-aggregation-data-warehouses.html"
    },
    {
     "title": "Oracle Database SQL Language Reference 19c - RANK",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/RANK.html"
    },
    {
     "title": "PostgreSQL Documentation - Window Functions (Tutorial)",
     "url": "https://www.postgresql.org/docs/current/tutorial-window.html"
    }
   ]
  },
  {
   "id": "gw2-u01-c05",
   "summary": "절차형 SQL 실행 중 발생한 오류(예외)를 처리하는 방법이다. Oracle은 EXCEPTION 절의 WHEN ~ THEN으로, MySQL은 DECLARE CONTINUE/EXIT HANDLER로 처리하며, 오류가 나면 ROLLBACK으로 트랜잭션 전체를 취소해 원자성을 지킨다.",
   "body": "## 예외(Exception)란\n절차형 SQL을 실행하는 도중 발생한 오류를 예외라고 한다. 예외를 처리하지 않으면 실행이 중단되고 오류가 호출한 쪽(바깥 블록이나 프로그램)으로 전달된다. 예외 처리부를 두면 오류 종류에 따라 메시지를 남기거나 작업을 취소하는 등 정해진 동작을 하게 할 수 있다.\n\n## Oracle PL/SQL: EXCEPTION 절\n```\nDECLARE\n  v_이름 VARCHAR2(20);\nBEGIN\n  SELECT 이름 INTO v_이름 FROM 학생 WHERE 학번 = 9999;\n  DBMS_OUTPUT.PUT_LINE(v_이름);\nEXCEPTION\n  WHEN NO_DATA_FOUND THEN\n    DBMS_OUTPUT.PUT_LINE('해당 학생 없음');\n  WHEN OTHERS THEN\n    DBMS_OUTPUT.PUT_LINE('기타 오류');\nEND;\n```\n- 실행부에서 예외가 발생하면 남은 문장은 실행되지 않고 해당하는 WHEN 처리기로 제어가 넘어간다. 처리기가 끝나면 그 블록 다음 문장부터 실행이 이어진다.\n- WHEN OTHERS는 앞에서 지정하지 않은 모든 예외를 처리하며, 예외 처리부에 한 번만, 맨 마지막에 쓸 수 있다.\n\n| 미리 정의된 예외 | 발생 상황 |\n|---|---|\n| NO_DATA_FOUND | SELECT INTO가 한 행도 반환하지 않음 |\n| TOO_MANY_ROWS | SELECT INTO가 두 행 이상을 반환함 |\n| ZERO_DIVIDE | 0으로 나누려 함 |\n| DUP_VAL_ON_INDEX | 고유(UNIQUE) 인덱스가 걸린 열에 중복 값을 저장하려 함 |\n| VALUE_ERROR | 산술·변환·길이 초과 등 값 관련 오류 |\n\n- 사용자 정의 예외: 선언부에 `예외명 EXCEPTION;`으로 선언하고 실행부에서 `RAISE 예외명;`으로 발생시킨다.\n- RAISE_APPLICATION_ERROR(오류번호, 메시지): 사용자가 정한 오류를 발생시켜 호출한 쪽에 전달한다. 오류 번호는 -20000 ~ -20999 범위를 쓴다.\n- SQLCODE와 SQLERRM으로 발생한 오류의 번호와 메시지를 확인할 수 있다.\n\n## MySQL: 핸들러(HANDLER) 선언\n```\nDECLARE {CONTINUE | EXIT} HANDLER FOR 조건 실행문;\n```\n\n| 구분 | 내용 |\n|---|---|\n| CONTINUE | 핸들러를 실행한 뒤 현재 프로그램의 실행을 계속함 |\n| EXIT | 핸들러를 실행한 뒤 핸들러가 선언된 BEGIN ~ END 블록을 끝냄 |\n| SQLEXCEPTION | 오류 전반을 조건으로 지정 |\n| SQLWARNING | 경고(SQLSTATE가 '01'로 시작)를 조건으로 지정 |\n| NOT FOUND | 커서가 끝에 도달했거나 SELECT INTO 결과가 없음(SQLSTATE가 '02'로 시작) |\n| SQLSTATE '값', 오류 번호 | 특정 오류만 조건으로 지정 |\n\n- 문법에는 UNDO 핸들러도 있지만 MySQL은 지원하지 않는다.\n- `SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = '메시지';`로 사용자 정의 오류를 발생시킨다. '45000'은 '처리되지 않은 사용자 정의 예외'를 뜻하는 일반적인 값이다.\n\n## 오류 발생 시 트랜잭션 처리\n여러 문장을 한 트랜잭션으로 묶은 작업에서 중간에 오류가 나면, 이미 실행된 일부 변경만 남지 않도록 ROLLBACK으로 전체를 취소해야 한다(원자성). 끝까지 정상 실행되면 COMMIT한다.\n```\nCREATE PROCEDURE 계좌이체()\nBEGIN\n  DECLARE EXIT HANDLER FOR SQLEXCEPTION\n  BEGIN\n    ROLLBACK;          -- 오류가 나면 이체 전체 취소\n  END;\n  START TRANSACTION;\n  UPDATE 계좌 SET 잔액 = 잔액 - 100 WHERE 계좌번호 = 1;\n  UPDATE 계좌 SET 잔액 = 잔액 + 100 WHERE 계좌번호 = 2;\n  COMMIT;              -- 모두 성공하면 확정\nEND;\n```\n두 번째 UPDATE에서 오류가 나면 EXIT 핸들러가 ROLLBACK을 실행하고 블록을 빠져나가므로, 출금만 되고 입금은 안 된 상태가 남지 않는다.\n\n> 암기: Oracle은 EXCEPTION WHEN ~ THEN, MySQL은 DECLARE ~ HANDLER FOR. 오류가 나면 ROLLBACK, 다 성공하면 COMMIT.",
   "keyPoints": [
    "Oracle PL/SQL은 EXCEPTION 절의 WHEN 예외명 THEN으로 예외를 처리하며, WHEN OTHERS는 맨 마지막에 한 번만 쓴다.",
    "예외가 발생하면 실행부의 남은 문장은 건너뛰고 해당 예외 처리기로 제어가 넘어간다.",
    "SELECT INTO 결과가 없으면 NO_DATA_FOUND, 두 행 이상이면 TOO_MANY_ROWS 예외가 발생한다.",
    "MySQL은 DECLARE CONTINUE/EXIT HANDLER FOR 조건으로 처리기를 선언하며, EXIT는 해당 BEGIN~END 블록을 끝내고 CONTINUE는 실행을 계속한다.",
    "RAISE_APPLICATION_ERROR의 사용자 정의 오류 번호는 -20000 ~ -20999이고, 트랜잭션 도중 오류가 나면 ROLLBACK으로 전체를 취소한다."
   ],
   "sources": [
    {
     "title": "Oracle PL/SQL User's Guide and Reference 10g - Handling PL/SQL Errors (Summary of Predefined PL/SQL Exceptions)",
     "url": "https://docs.oracle.com/cd/B19306_01/appdev.102/b14261/errors.htm"
    },
    {
     "title": "Oracle Database PL/SQL Language Reference 19c - Raising Exceptions Explicitly",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/lnpls/raising-exceptions-explicitly.html"
    },
    {
     "title": "MySQL 8.0 Reference Manual - DECLARE ... HANDLER Statement",
     "url": "https://dev.mysql.com/doc/refman/8.0/en/declare-handler.html"
    }
   ]
  },
  {
   "id": "gw2-u02-c01",
   "summary": "DDL은 스키마·도메인·테이블·뷰·인덱스 같은 데이터베이스 개체를 정의(CREATE)·변경(ALTER)·삭제(DROP)하는 언어다. CREATE TABLE의 제약조건(PRIMARY KEY·FOREIGN KEY·UNIQUE·CHECK), 참조 동작(CASCADE·SET NULL), DROP의 CASCADE·RESTRICT가 핵심이다.",
   "body": "## DDL이란\nDDL(Data Definition Language, 데이터 정의어)은 스키마, 도메인, 테이블, 뷰, 인덱스 같은 데이터베이스 개체를 정의·변경·삭제하는 언어다. 실행 결과는 시스템 카탈로그(데이터 사전)에 기록된다. Oracle은 DDL 문을 실행하기 전과 후에 자동으로 COMMIT한다.\n\n| 명령 | 기능 |\n|---|---|\n| CREATE | 스키마·도메인·테이블·뷰·인덱스 정의 |\n| ALTER | 테이블 구조(열, 제약조건) 변경 |\n| DROP | 개체 삭제 |\n\n## CREATE SCHEMA·CREATE DOMAIN\n```\nCREATE SCHEMA 대학 AUTHORIZATION 홍길동;\n\nCREATE DOMAIN 성별 AS CHAR(1)\n  DEFAULT 'M'\n  CONSTRAINT 성별제약 CHECK (VALUE IN ('M', 'F'));\n```\n- 스키마: AUTHORIZATION 뒤에 스키마 소유자를 지정한다.\n- 도메인: 자료형에 기본값과 제약조건을 묶어 이름을 붙인 것이다. 여러 테이블의 열에 같은 규칙을 적용할 때 쓴다. CHECK 안의 VALUE는 검사할 값을 뜻한다.\n\n## CREATE TABLE과 제약조건\n```\nCREATE TABLE 학생 (\n  학번     CHAR(8)     NOT NULL,\n  이름     VARCHAR(20) NOT NULL,\n  학과코드 CHAR(2),\n  학년     INT         DEFAULT 1,\n  이메일   VARCHAR(50) UNIQUE,\n  PRIMARY KEY (학번),\n  FOREIGN KEY (학과코드) REFERENCES 학과(학과코드)\n      ON DELETE SET NULL ON UPDATE CASCADE,\n  CONSTRAINT 학년제약 CHECK (학년 BETWEEN 1 AND 4)\n);\n```\n\n| 제약조건 | 의미 |\n|---|---|\n| PRIMARY KEY | 기본키. 중복 불가, NULL 불가 |\n| UNIQUE | 중복 불가 (NULL은 허용) |\n| NOT NULL | NULL 불가 |\n| FOREIGN KEY ~ REFERENCES | 외래키. 참조 대상 테이블(위 예의 학과)의 기본키(또는 UNIQUE 열)에 있는 값이나 NULL만 허용 |\n| CHECK | 조건식을 만족하는 값만 허용 |\n| DEFAULT | 값을 지정하지 않았을 때 넣을 기본값 |\n\n참조되는 행(위 예의 학과 행)이 삭제·변경될 때의 동작은 ON DELETE / ON UPDATE 뒤에 지정한다.\n\n| 옵션 | 참조되는 행이 삭제될 때 |\n|---|---|\n| CASCADE | 그 행을 참조하는 행도 함께 삭제 (ON UPDATE CASCADE면 함께 변경) |\n| SET NULL | 참조하던 외래키 값을 NULL로 바꿈 |\n| SET DEFAULT | 참조하던 외래키 값을 기본값으로 바꿈 |\n| NO ACTION, RESTRICT | 참조하는 행이 있으면 삭제를 거부 (지정하지 않으면 NO ACTION) |\n\n무결성의 종류와 키의 개념은 '데이터베이스 무결성과 키 종류' 개념에서 다룬다.\n\n## ALTER TABLE\n```\nALTER TABLE 학생 ADD 주소 VARCHAR(100);          -- 열 추가\nALTER TABLE 학생 ALTER 학년 SET DEFAULT 2;        -- 기본값 변경 (표준 SQL)\nALTER TABLE 학생 MODIFY 이름 VARCHAR(30);         -- 열 정의 변경 (Oracle·MySQL)\nALTER TABLE 학생 DROP COLUMN 주소;                -- 열 삭제\nALTER TABLE 학생 DROP CONSTRAINT 학년제약;        -- 제약조건 삭제\n```\n\n## DROP과 CASCADE·RESTRICT\n```\nDROP TABLE 학생 [CASCADE | RESTRICT];\nDROP VIEW 뷰명;   DROP INDEX 인덱스명;   DROP SCHEMA 스키마명;   DROP DOMAIN 도메인명;\n```\n- CASCADE: 삭제할 개체를 참조(의존)하는 다른 개체, 예를 들어 그 테이블로 만든 뷰까지 함께 삭제한다.\n- RESTRICT: 다른 개체가 참조하고 있으면 삭제를 거부한다.\n- DROP TABLE은 테이블 구조와 데이터를 모두 없앤다. 구조는 두고 행만 지우려면 DELETE(DML)나 TRUNCATE를 쓴다. Oracle은 TRUNCATE를 DDL로 분류한다.\n- 뷰와 인덱스도 DDL(`CREATE VIEW 뷰명 AS SELECT ...;`, `CREATE [UNIQUE] INDEX 인덱스명 ON 테이블(열);`)로 만든다. 자세한 내용은 각 개념에서 다룬다.\n\n> 암기: 구조는 DDL(CREATE·ALTER·DROP), 데이터는 DML. CASCADE는 '연쇄 삭제', RESTRICT는 '참조 중이면 거부'.",
   "keyPoints": [
    "DDL은 CREATE(정의)·ALTER(변경)·DROP(삭제)로 스키마·도메인·테이블·뷰·인덱스 등 개체의 구조를 다룬다.",
    "PRIMARY KEY는 중복과 NULL을 모두 허용하지 않고, UNIQUE는 중복만 허용하지 않는다.",
    "외래키의 ON DELETE CASCADE는 참조되는 행이 삭제되면 참조하는 행도 함께 삭제하고, SET NULL은 외래키 값을 NULL로 바꾼다.",
    "DROP ... CASCADE는 삭제할 개체를 참조하는 개체까지 함께 삭제하고, RESTRICT는 참조 중이면 삭제를 거부한다.",
    "열 추가는 ALTER TABLE ~ ADD, 열 삭제는 ALTER TABLE ~ DROP COLUMN으로 한다."
   ],
   "sources": [
    {
     "title": "PostgreSQL Documentation - Constraints",
     "url": "https://www.postgresql.org/docs/current/ddl-constraints.html"
    },
    {
     "title": "PostgreSQL Documentation - CREATE DOMAIN",
     "url": "https://www.postgresql.org/docs/current/sql-createdomain.html"
    },
    {
     "title": "PostgreSQL Documentation - DROP TABLE",
     "url": "https://www.postgresql.org/docs/current/sql-droptable.html"
    }
   ]
  },
  {
   "id": "gw2-u02-c02",
   "summary": "관계형 데이터 모델은 데이터를 행(튜플)과 열(속성)로 이루어진 2차원 표인 릴레이션으로 표현한다. 튜플·속성·도메인의 뜻, 차수(속성 수)와 카디널리티(튜플 수), 릴레이션 스키마와 인스턴스, 릴레이션의 특징이 매회 출제된다.",
   "body": "## 관계형 데이터 모델이란\n관계형 데이터 모델(Relational Data Model)은 데이터를 행과 열로 이루어진 2차원 표, 즉 릴레이션(Relation)으로 표현하는 데이터 모델이다. E. F. Codd가 제안했으며 1970년에 발표한 논문 \"A Relational Model of Data for Large Shared Data Banks\"로 널리 알려졌다.\n\n## 구성 요소\n```\n[학생] 릴레이션\n학번 | 이름   | 학과 | 학년      <- 속성(열)\n1001 | 김철수 | 컴공 | 2         <- 튜플(행)\n1002 | 이영희 | 경영 | 3\n1003 | 박민수 | 컴공 | 1\n```\n\n| 용어 | 뜻 | 위 예에서 |\n|---|---|---|\n| 릴레이션(Relation) | 데이터를 저장하는 2차원 표(테이블) | 학생 |\n| 튜플(Tuple) | 릴레이션의 한 행. 한 개체에 대한 값들의 모음 | (1001, 김철수, 컴공, 2) |\n| 속성(Attribute) | 릴레이션의 한 열. 데이터의 가장 작은 논리적 단위 | 학번, 이름, 학과, 학년 |\n| 도메인(Domain) | 한 속성이 가질 수 있는 같은 타입의 원자값들의 집합 | 학년의 도메인 {1, 2, 3, 4} |\n| 차수(Degree) | 속성(열)의 개수 | 4 |\n| 카디널리티(Cardinality) | 튜플(행)의 개수 | 3 |\n\n용어는 분야마다 다르게 부르지만 가리키는 것은 같다.\n\n| 관계형 모델 | SQL | 파일 시스템 |\n|---|---|---|\n| 릴레이션 | 테이블(Table) | 파일 |\n| 튜플 | 행(Row) | 레코드 |\n| 속성 | 열(Column) | 필드 |\n\n## 릴레이션 스키마와 인스턴스\n- 릴레이션 스키마(Relation Schema): 릴레이션의 이름과 속성들로 이루어진 구조 정의다. `학생(학번, 이름, 학과, 학년)`처럼 쓴다. 릴레이션 내포(Intension)라고도 하며 잘 바뀌지 않는다.\n- 릴레이션 인스턴스(Relation Instance): 어느 시점에 릴레이션에 실제로 들어 있는 튜플들의 집합이다. 릴레이션 외연(Extension)이라고도 하며, 튜플의 삽입·삭제·갱신으로 계속 바뀐다.\n- 차수는 스키마가 정하므로 속성을 추가·삭제하지 않는 한 그대로이고, 카디널리티는 튜플이 삽입·삭제될 때마다 바뀐다.\n\n## 릴레이션의 특징\n| 특징 | 내용 |\n|---|---|\n| 튜플의 유일성 | 똑같은 튜플이 두 개 이상 존재하지 않는다 |\n| 튜플의 무순서성 | 튜플 사이에는 순서가 없다. 행 순서가 바뀌어도 같은 릴레이션이다 |\n| 속성의 무순서성 | 속성(열) 사이의 순서는 의미가 없다 |\n| 속성 값의 원자성 | 모든 속성 값은 더 이상 나눌 수 없는 원자값이다 |\n| 속성 이름의 유일성 | 한 릴레이션 안에서 속성 이름은 서로 달라야 한다 |\n| 튜플의 가변성 | 튜플은 삽입·삭제·갱신으로 시간에 따라 변한다 |\n\n- 원자성 위반의 예: 취미 속성 하나에 '독서, 등산'처럼 여러 값을 넣는 것.\n- NULL은 값이 없거나 알 수 없음을 나타내는 특수한 표시로, 숫자 0이나 공백 문자와 다르다.\n- 튜플을 서로 구별하는 키(기본키 등)는 '데이터베이스 무결성과 키 종류' 개념에서 다룬다.\n\n> 암기: 차수(Degree)는 가로로 센 열의 수, 카디널리티는 세로로 센 행의 수. 스키마는 '틀(내포)', 인스턴스는 '내용(외연)'.",
   "keyPoints": [
    "릴레이션은 튜플(행)과 속성(열)로 이루어진 2차원 표이며, 도메인은 한 속성이 가질 수 있는 원자값들의 집합이다.",
    "차수(Degree)는 속성의 수, 카디널리티(Cardinality)는 튜플의 수다.",
    "릴레이션 스키마는 구조 정의로 내포(Intension), 릴레이션 인스턴스는 특정 시점의 튜플 집합으로 외연(Extension)이라 한다.",
    "릴레이션에는 중복 튜플이 없고, 튜플과 속성 사이에 순서가 없으며, 모든 속성 값은 원자값이다.",
    "카디널리티는 튜플의 삽입·삭제에 따라 변하고, 차수는 속성을 추가·삭제하지 않는 한 변하지 않는다."
   ],
   "sources": [
    {
     "title": "Wikipedia - Relation (database)",
     "url": "https://en.wikipedia.org/wiki/Relation_(database)"
    },
    {
     "title": "Wikipedia - Relational model",
     "url": "https://en.wikipedia.org/wiki/Relational_model"
    },
    {
     "title": "IT위키 - 관계형 데이터 모델",
     "url": "https://itwiki.kr/w/%EA%B4%80%EA%B3%84%ED%98%95_%EB%8D%B0%EC%9D%B4%ED%84%B0_%EB%AA%A8%EB%8D%B8"
    }
   ]
  },
  {
   "id": "gw2-u02-c03",
   "summary": "트랜잭션은 데이터베이스 상태를 바꾸는 하나의 논리적 작업 단위다. ACID(원자성·일관성·독립성·영속성)의 뜻을 상황 설명과 연결하는 문제와, 활동·부분 완료·완료·실패·철회의 상태 전이를 묻는 문제가 자주 출제된다.",
   "body": "## 트랜잭션이란\n트랜잭션(Transaction)은 데이터베이스의 상태를 바꾸는 하나의 논리적 작업 단위로, 한꺼번에 모두 수행되어야 하는 연산들의 모음이다. 예를 들어 계좌 이체는 'A 계좌에서 출금'과 'B 계좌에 입금' 두 연산으로 이루어지는데, 둘 중 하나만 실행되면 안 되므로 하나의 트랜잭션으로 묶는다. 트랜잭션은 병행 제어와 회복의 기본 단위다.\n```\n-- 계좌 이체 트랜잭션\nUPDATE 계좌 SET 잔액 = 잔액 - 50 WHERE 계좌번호 = 'A';\nUPDATE 계좌 SET 잔액 = 잔액 + 50 WHERE 계좌번호 = 'B';\nCOMMIT;\n```\n\n## 트랜잭션의 특성(ACID)\n| 특성 | 뜻 | 핵심 표현 |\n|---|---|---|\n| 원자성(Atomicity) | 트랜잭션의 연산은 모두 반영되거나 전혀 반영되지 않아야 한다. 도중에 오류가 나면 ROLLBACK으로 전부 취소한다 | All or Nothing |\n| 일관성(Consistency) | 트랜잭션이 성공적으로 끝나면 데이터베이스는 언제나 일관된 상태(무결성 제약을 만족하는 상태)를 유지한다 | 실행 전후 모두 일관된 상태 |\n| 독립성·격리성(Isolation) | 둘 이상의 트랜잭션이 동시에 실행될 때 한 트랜잭션의 중간 결과를 다른 트랜잭션이 볼 수 없다 | 서로 끼어들 수 없음 |\n| 영속성·지속성(Durability) | 성공적으로 완료(COMMIT)된 결과는 시스템에 장애가 나도 영구히 보존된다 | 커밋된 결과는 영구 |\n\n- 위 이체 예에서 출금만 되고 입금이 안 되면 원자성 위반이다. 이체 전후로 두 계좌 잔액의 합이 같아야 한다는 조건이 지켜지는 것은 일관성이다.\n- 원자성과 영속성은 장애가 나도 지켜지도록 회복 기법(로그 등)이, 독립성은 병행 제어 기법이 뒷받침한다.\n\n## 트랜잭션의 상태\n```\n활동 → 부분 완료 → 완료        (정상 흐름)\n활동 → 실패 → 철회              (실행 중 오류)\n부분 완료 → 실패 → 철회         (확정 직전 장애)\n```\n\n| 상태 | 뜻 |\n|---|---|\n| 활동(Active) | 트랜잭션이 실행을 시작해 실행 중인 상태(초기 상태) |\n| 부분 완료(Partially Committed) | 마지막 연산까지 실행을 마쳤지만 아직 COMMIT으로 확정되기 직전인 상태 |\n| 완료(Committed) | 트랜잭션이 성공적으로 끝나 COMMIT된 상태 |\n| 실패(Failed) | 오류 등으로 더 이상 정상적인 실행을 계속할 수 없음이 발견된 상태 |\n| 철회(Aborted) | 트랜잭션이 ROLLBACK되어 시작 전 상태로 되돌아간 상태 |\n\n```fig 트랜잭션 상태 전이: 정상이면 활동 → 부분 완료 → 완료, 문제가 생기면 실패 → 철회로 간다 (철회에서 완료로 가는 길은 없다)\n<svg viewBox=\"0 0 400 210\">\n  <circle class=\"f-ink\" cx=\"12\" cy=\"100\" r=\"5\"/>\n  <line x1=\"17\" y1=\"100\" x2=\"30\" y2=\"100\" marker-end=\"url(#bb-ar)\"/>\n  <rect class=\"f-soft\" x=\"30\" y=\"83\" width=\"74\" height=\"34\" rx=\"14\"/><text x=\"67\" y=\"100\">활동</text>\n  <rect class=\"f-soft\" x=\"150\" y=\"23\" width=\"100\" height=\"34\" rx=\"14\"/><text x=\"200\" y=\"40\">부분 완료</text>\n  <rect class=\"f-ok\" x=\"316\" y=\"23\" width=\"76\" height=\"34\" rx=\"14\"/><text class=\"t-b\" x=\"354\" y=\"40\">완료</text>\n  <rect class=\"f-red\" x=\"150\" y=\"143\" width=\"100\" height=\"34\" rx=\"14\"/><text x=\"200\" y=\"160\">실패</text>\n  <rect class=\"f-red\" x=\"316\" y=\"143\" width=\"76\" height=\"34\" rx=\"14\"/><text class=\"t-b\" x=\"354\" y=\"160\">철회</text>\n  <line x1=\"104\" y1=\"92\" x2=\"150\" y2=\"48\" marker-end=\"url(#bb-ar)\"/>\n  <text class=\"t-r t-sm t-pencil\" x=\"118\" y=\"54\">마지막 연산</text>\n  <text class=\"t-r t-sm t-pencil\" x=\"118\" y=\"70\">실행</text>\n  <line x1=\"104\" y1=\"108\" x2=\"150\" y2=\"152\" marker-end=\"url(#bb-ar)\"/>\n  <text class=\"t-r t-sm t-pencil\" x=\"118\" y=\"150\">실행 중 오류</text>\n  <line x1=\"250\" y1=\"40\" x2=\"316\" y2=\"40\" marker-end=\"url(#bb-ar)\"/>\n  <text class=\"t-sm\" x=\"283\" y=\"28\">COMMIT</text>\n  <line x1=\"200\" y1=\"57\" x2=\"200\" y2=\"143\" marker-end=\"url(#bb-ar)\"/>\n  <text class=\"t-l t-sm t-pencil\" x=\"208\" y=\"100\">확정 직전 장애</text>\n  <line x1=\"250\" y1=\"160\" x2=\"316\" y2=\"160\" marker-end=\"url(#bb-ar)\"/>\n  <text class=\"t-sm\" x=\"283\" y=\"148\">ROLLBACK</text>\n  <text class=\"t-sm t-pencil\" x=\"354\" y=\"194\">재시작 또는 폐기</text>\n</svg>\n```\n\n- 부분 완료와 완료를 구별한다. 마지막 문장까지 실행했어도 결과를 확정하기 전이면 부분 완료이며, 이때 장애가 나면 실패 상태로 갈 수 있다.\n- 철회된 트랜잭션은 다시 시작(restart)하거나 폐기(kill)한다. 재시작은 트랜잭션 자체에 논리 오류가 없을 때만 의미가 있다.\n- 철회 상태에서 완료 상태로 바로 넘어가는 전이는 없다.\n\n> 암기: ACID는 '원일독영'(원자성·일관성·독립성·영속성). 상태는 활동 → 부분 완료 → 완료, 문제가 생기면 실패 → 철회.",
   "keyPoints": [
    "트랜잭션은 데이터베이스의 상태를 변화시키는 하나의 논리적 작업 단위이며 병행 제어와 회복의 단위다.",
    "원자성(Atomicity)은 연산이 모두 반영되거나 전혀 반영되지 않는 것(All or Nothing)이다.",
    "일관성(Consistency)은 트랜잭션이 성공적으로 끝난 뒤에도 데이터베이스가 일관된 상태를 유지하는 것이다.",
    "독립성(Isolation)은 동시에 실행되는 트랜잭션이 서로의 중간 결과를 볼 수 없는 것, 영속성(Durability)은 커밋된 결과가 장애에도 보존되는 것이다.",
    "트랜잭션 상태는 활동·부분 완료·완료·실패·철회이며, 부분 완료는 마지막 연산을 실행했지만 COMMIT 직전인 상태다."
   ],
   "sources": [
    {
     "title": "Silberschatz, Korth, Sudarshan - Database System Concepts 7th ed. Slides, Chapter 17: Transactions",
     "url": "https://www.db-book.com/slides-dir/PDF-dir/ch17.pdf"
    },
    {
     "title": "Silberschatz, Korth, Sudarshan - Database System Concepts 7th ed. Slides, Chapter 19: Recovery System",
     "url": "https://www.db-book.com/slides-dir/PDF-dir/ch19.pdf"
    }
   ]
  },
  {
   "id": "gw2-u02-c04",
   "summary": "병행 제어는 동시에 실행되는 트랜잭션이 데이터의 일관성을 해치지 않게 하는 기법이고, 회복은 장애 후 데이터베이스를 일관된 상태로 되돌리는 기법이다. 갱신 분실 등 병행 문제, 로킹 단위와 2단계 로킹, 타임스탬프 순서, 연기·즉시 갱신과 그림자 페이징, 검사점, REDO/UNDO 판단이 출제된다.",
   "body": "## 병행 제어(Concurrency Control)\n여러 트랜잭션을 동시에 실행하면 처리량과 응답 속도가 좋아지지만, 같은 데이터를 함께 다루면 결과가 틀어질 수 있다. 병행 제어는 동시에 실행되는 트랜잭션들이 데이터베이스의 일관성을 해치지 않도록, 즉 하나씩 차례로 실행한 것과 같은 결과(직렬 가능성)가 나오도록 실행을 제어하는 것이다. 데이터베이스 공유와 시스템 활용도를 높이면서 일관성을 유지하고 응답 시간을 줄이는 것이 목적이다.\n\n### 병행 제어를 하지 않으면 생기는 문제\n| 문제 | 내용 |\n|---|---|\n| 갱신 분실(Lost Update) | 두 트랜잭션이 같은 데이터를 갱신할 때 한쪽의 갱신 결과가 다른 쪽에 덮어써져 사라짐 |\n| 오손 판독(Dirty Read), 비완료 의존성(Uncommitted Dependency) | 아직 커밋되지 않은 값을 다른 트랜잭션이 읽었는데, 값을 쓴 트랜잭션이 철회되어 잘못된 값을 쓰게 됨 |\n| 모순성(Inconsistency) | 여러 값을 읽어 계산하는 도중 다른 트랜잭션이 그중 일부를 바꿔 앞뒤가 맞지 않는 결과가 나옴 |\n| 연쇄 복귀(Cascading Rollback) | 한 트랜잭션이 철회될 때, 그 트랜잭션이 바꾼 값을 읽은 다른 트랜잭션들까지 연달아 철회해야 함 |\n\n예) X = 100일 때 T1(X + 50)과 T2(X - 30)가 둘 다 X를 100으로 읽은 뒤 각자 결과를 쓰면, 최종 값은 120이 아니라 나중에 쓴 쪽의 결과(70 또는 150)만 남는다. 이것이 갱신 분실이다.\n\n```fig 갱신 분실: T1과 T2가 둘 다 X = 100을 읽고 각자 쓰면, 나중에 쓴 T2의 값이 T1의 갱신을 덮어쓴다\n<svg viewBox=\"0 0 400 252\">\n  <text class=\"t-b\" x=\"96\" y=\"14\">T1 (X + 50)</text>\n  <text class=\"t-b\" x=\"226\" y=\"14\">T2 (X − 30)</text>\n  <text class=\"t-b\" x=\"346\" y=\"14\">DB의 X</text>\n  <line class=\"s-pencil\" x1=\"20\" y1=\"36\" x2=\"20\" y2=\"180\" marker-end=\"url(#bb-ar-p)\"/>\n  <text class=\"t-sm t-pencil\" x=\"20\" y=\"24\">시간</text>\n  <rect class=\"f-blue\" x=\"36\" y=\"32\" width=\"120\" height=\"28\"/><text class=\"t-sm\" x=\"96\" y=\"46\">X 읽기 → 100</text>\n  <text x=\"346\" y=\"46\">100</text>\n  <rect class=\"f-ok\" x=\"166\" y=\"72\" width=\"120\" height=\"28\"/><text class=\"t-sm\" x=\"226\" y=\"86\">X 읽기 → 100</text>\n  <text x=\"346\" y=\"86\">100</text>\n  <rect class=\"f-blue\" x=\"36\" y=\"112\" width=\"120\" height=\"28\"/><text class=\"t-sm\" x=\"96\" y=\"126\">100 + 50 = 150 쓰기</text>\n  <text x=\"346\" y=\"126\">150</text>\n  <rect class=\"f-ok\" x=\"166\" y=\"152\" width=\"120\" height=\"28\"/><text class=\"t-sm\" x=\"226\" y=\"166\">100 − 30 = 70 쓰기</text>\n  <text class=\"t-b t-red\" x=\"346\" y=\"166\">70</text>\n  <line class=\"s-rule\" x1=\"296\" y1=\"28\" x2=\"296\" y2=\"184\"/>\n  <line class=\"s-rule\" x1=\"8\" y1=\"196\" x2=\"392\" y2=\"196\"/>\n  <text class=\"t-l t-b t-red\" x=\"36\" y=\"216\">최종 X = 70: T1의 갱신(+50)이 사라졌다</text>\n  <text class=\"t-l t-sm t-pencil\" x=\"36\" y=\"238\">차례로 실행했다면 100 + 50 − 30 = 120</text>\n</svg>\n```\n\n### 로킹(Locking)\n데이터를 쓰기 전에 잠금(lock)을 걸고 다 쓰면 해제(unlock)해, 다른 트랜잭션이 같은 데이터를 동시에 바꾸지 못하게 하는 기법이다.\n- 공유 잠금(Shared Lock, S): 읽기용. 여러 트랜잭션이 같은 데이터에 함께 걸 수 있다.\n- 배타 잠금(Exclusive Lock, X): 쓰기용. 한 트랜잭션만 걸 수 있으며, 걸려 있는 동안 다른 트랜잭션은 그 데이터에 잠금을 걸 수 없다.\n\n로킹 단위(Locking Granularity)는 잠금을 거는 데이터의 크기로, 데이터베이스·파일(테이블)·레코드(행)·필드(속성) 등이 될 수 있다.\n\n| 로킹 단위 | 잠금 수와 관리 오버헤드 | 병행성(동시 실행 정도) |\n|---|---|---|\n| 크다 (예: 데이터베이스 전체) | 잠금 수가 적어 오버헤드가 작다 | 낮다 |\n| 작다 (예: 레코드, 필드) | 잠금 수가 많아 오버헤드가 크다 | 높다 |\n\n### 2단계 로킹 규약(2PL, Two-Phase Locking)\n- 확장 단계(Growing Phase): 잠금을 새로 얻을 수만 있고 해제할 수 없다.\n- 축소 단계(Shrinking Phase): 잠금을 해제할 수만 있고 새로 얻을 수 없다.\n- 모든 트랜잭션이 이 규약을 지키면 직렬 가능성이 보장되지만, 교착상태(Deadlock)는 막지 못한다.\n\n### 그 밖의 병행 제어 기법\n- 타임스탬프 순서(Timestamp Ordering): 트랜잭션이 시작될 때 고유한 타임스탬프(시간 표시)를 부여하고, 그 순서대로 데이터에 접근하게 한다. 잠금을 기다리는 트랜잭션이 없으므로 교착상태가 생기지 않는다.\n- 최적 병행 수행(검증 기법, 낙관적 기법): 실행 중에는 검사하지 않고 트랜잭션이 끝날 때 충돌 여부를 검증해, 문제가 있으면 철회 후 다시 실행한다.\n- 다중 버전 기법(MVCC): 데이터를 쓸 때마다 새 버전을 만들고, 읽는 트랜잭션에는 알맞은 버전을 보여 준다.\n\n## 회복(Recovery)\n장애로 데이터베이스가 손상되었을 때 장애 이전의 일관된 상태로 되돌리는 것이다. 회복을 위해 로그(Log)에 트랜잭션 시작 `<T, start>`, 변경 내용 `<T, 데이터, 이전 값, 이후 값>`, 완료 `<T, commit>`을 기록한다.\n- REDO(재실행): 로그에 시작과 commit이 모두 있는 트랜잭션은 이후 값으로 다시 반영한다.\n- UNDO(취소): 로그에 시작은 있지만 commit이 없는 트랜잭션은 이전 값으로 되돌린다.\n\n| 회복 기법 | 방법 | 필요한 작업 |\n|---|---|---|\n| 연기 갱신(지연 갱신, Deferred Update) | 트랜잭션이 부분 완료될 때까지 DB 반영을 미루고 변경 내용은 로그에 기록해 둔다. 완료되면 로그를 보고 DB에 반영한다 | UNDO 불필요, REDO만 |\n| 즉시 갱신(Immediate Update) | 트랜잭션 실행 중 변경을 바로 DB에 반영하고, 모든 변경 내용을 로그에도 기록한다 | UNDO와 REDO |\n| 그림자 페이징(Shadow Paging) | 트랜잭션 시작 시 페이지 테이블의 복사본(그림자 페이지 테이블)을 보존해 두고, 장애가 나면 그림자 페이지 테이블로 되돌린다. 로그를 쓰지 않는다(다중 사용자 환경에서는 로그·검사점과 함께 쓴다) | UNDO·REDO 불필요 |\n| 검사점(Checkpoint) | 실행 중 주기적으로 검사점을 로그에 기록하고, 장애가 나면 가장 최근 검사점 이후의 작업만 회복해 회복 시간을 줄인다 | 검사점 이후만 판단 |\n\n검사점 기법에서 장애가 나면 다음과 같이 처리한다.\n- 검사점 이전에 커밋된 트랜잭션: 변경이 이미 디스크에 반영되었으므로 아무 작업도 하지 않는다.\n- 검사점 이후, 장애 이전에 커밋된 트랜잭션: REDO\n- 장애 시점까지 커밋되지 않은 트랜잭션: UNDO\n\n미디어 회복: 디스크가 손상되면 가장 최근의 덤프(백업)를 복원한 뒤, 로그를 이용해 덤프 이후 커밋된 트랜잭션을 REDO한다.\n\n> 암기: 연기 갱신은 'REDO만', 즉시 갱신은 'UNDO + REDO', 그림자 페이징은 '둘 다 없음'. 커밋이 있으면 REDO, 없으면 UNDO.",
   "keyPoints": [
    "병행 제어를 하지 않으면 갱신 분실, 오손 판독(비완료 의존성), 모순성, 연쇄 복귀가 생길 수 있다.",
    "로킹 단위가 작을수록 병행성은 높아지지만 관리 오버헤드가 커지고, 클수록 그 반대다.",
    "2단계 로킹은 확장 단계(잠금만)와 축소 단계(해제만)로 나뉘며, 직렬 가능성은 보장하지만 교착상태는 막지 못한다.",
    "타임스탬프 순서 기법은 시작 시 부여한 타임스탬프 순서로 실행하며 교착상태가 발생하지 않는다.",
    "로그에 start와 commit이 모두 있는 트랜잭션은 REDO, commit이 없는 트랜잭션은 UNDO한다.",
    "연기 갱신은 REDO만, 즉시 갱신은 UNDO와 REDO가 필요하고, 그림자 페이징은 UNDO·REDO가 필요 없다."
   ],
   "sources": [
    {
     "title": "Silberschatz, Korth, Sudarshan - Database System Concepts 7th ed. Slides, Chapter 18: Concurrency Control",
     "url": "https://www.db-book.com/slides-dir/PDF-dir/ch18.pdf"
    },
    {
     "title": "Silberschatz, Korth, Sudarshan - Database System Concepts 7th ed. Slides, Chapter 19: Recovery System",
     "url": "https://www.db-book.com/slides-dir/PDF-dir/ch19.pdf"
    },
    {
     "title": "University of Cape Town - Database Systems Notes, Chapter 14: Backup and Recovery",
     "url": "https://www.cs.uct.ac.za/mit_notes/database/htmls/chp14.html"
    }
   ]
  },
  {
   "id": "gw2-u02-c05",
   "summary": "시스템 카탈로그(데이터 사전)는 데이터베이스에 있는 모든 개체의 정의·명세 정보(메타데이터)를 담은 시스템 데이터베이스다. DBMS가 자동으로 생성·갱신하고 사용자는 조회만 할 수 있다는 특징과, 데이터 디렉터리와의 차이가 출제된다.",
   "body": "## 시스템 카탈로그(데이터 사전)란\n시스템 카탈로그(System Catalog)는 데이터베이스에 있는 모든 데이터 개체(테이블, 뷰, 인덱스, 사용자, 권한, 제약조건 등)의 정의와 명세에 관한 정보를 유지·관리하는 시스템 데이터베이스다. 데이터 사전(Data Dictionary)이라고도 한다. 카탈로그에 저장된 정보는 '데이터에 대한 데이터'라는 뜻에서 메타데이터(Metadata)라고 부른다.\n\n## 담고 있는 정보\n- 테이블·열의 정의(이름, 자료형, 기본값)와 제약조건(기본키, 외래키 등)\n- 뷰의 정의, 인덱스 정보\n- 사용자, 사용자에게 부여된 권한과 역할\n- 개체가 차지하는 저장 공간, 질의 최적화에 쓰는 통계 정보\n\n## 특징\n| 특징 | 내용 |\n|---|---|\n| 자동 생성·유지 | DBMS가 스스로 만들고 유지한다. CREATE·ALTER·DROP 같은 DDL이 실행될 때마다 DBMS가 자동으로 갱신한다 |\n| 조회 가능 | 카탈로그도 테이블(시스템 테이블) 형태로 저장되므로 일반 사용자도 SELECT로 내용을 검색할 수 있다 |\n| 직접 갱신 불가 | 사용자가 INSERT·UPDATE·DELETE로 카탈로그를 직접 수정할 수 없다 |\n| DBMS가 참조 | 질의 처리기는 SQL을 처리할 때 카탈로그를 보고 테이블·열이 있는지, 권한이 있는지, 쓸 수 있는 인덱스와 통계가 무엇인지 확인한다 |\n| 제품마다 구조가 다름 | 표준 SQL은 메타데이터를 같은 방식으로 조회하도록 INFORMATION_SCHEMA를 정의한다 |\n\n## DBMS별 예\n```\n-- Oracle: 접두어로 범위를 구분하는 데이터 사전 뷰\nSELECT table_name FROM USER_TABLES;   -- 내가 소유한 테이블\nSELECT table_name FROM ALL_TABLES;    -- 내가 접근할 수 있는 테이블\nSELECT table_name FROM DBA_TABLES;    -- 데이터베이스 전체 테이블 (관리자용)\n\n-- MySQL: INFORMATION_SCHEMA (읽기 전용)\nSELECT table_name FROM information_schema.tables WHERE table_schema = '대학';\n```\n\n| Oracle 접두어 | 보여 주는 범위 |\n|---|---|\n| USER_ | 현재 사용자가 소유한 개체 |\n| ALL_ | 현재 사용자가 접근 권한을 가진 개체 (소유한 개체 포함) |\n| DBA_ | 데이터베이스 전체 개체 (관리자용) |\n\n## 데이터 사전과 데이터 디렉터리\n수험서에서는 두 용어를 다음과 같이 구분한다.\n\n| 구분 | 데이터 사전 | 데이터 디렉터리 |\n|---|---|---|\n| 내용 | 데이터 개체에 대한 정의·명세(메타데이터) | 데이터 사전에 수록된 데이터에 실제로 접근하는 데 필요한 정보(위치 등) |\n| 접근 | 사용자와 시스템 모두 조회 가능 | 시스템만 접근 |\n\n## 헷갈리는 것\n- 시스템 카탈로그와 데이터 사전은 같은 대상을 가리키고, 메타데이터는 그 안에 저장된 정보다.\n- \"일반 사용자는 카탈로그를 조회할 수 없다\"도, \"사용자가 카탈로그를 직접 갱신할 수 있다\"도 틀린 말이다. 조회는 누구나 SELECT로 할 수 있고, 갱신은 DBMS만 한다.\n\n> 암기: 카탈로그는 'DBMS가 쓰고, 사용자는 읽기만'.",
   "keyPoints": [
    "시스템 카탈로그는 데이터베이스 개체들의 정의·명세 정보를 담은 시스템 데이터베이스로, 데이터 사전이라고도 한다.",
    "카탈로그에 저장된 정보를 메타데이터(데이터에 대한 데이터)라고 한다.",
    "카탈로그는 DBMS가 스스로 생성·유지하며, DDL이 실행되면 자동으로 갱신된다.",
    "사용자는 SELECT로 카탈로그를 조회할 수 있지만 INSERT·UPDATE·DELETE로 직접 갱신할 수는 없다.",
    "Oracle 데이터 사전 뷰는 USER_(소유 개체), ALL_(접근 가능 개체), DBA_(전체 개체) 접두어로 범위를 구분한다."
   ],
   "sources": [
    {
     "title": "Oracle Database Concepts 19c - Data Dictionary and Dynamic Performance Views",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/cncpt/data-dictionary-and-dynamic-performance-views.html"
    },
    {
     "title": "MySQL 8.0 Reference Manual - INFORMATION_SCHEMA Introduction",
     "url": "https://dev.mysql.com/doc/refman/8.0/en/information-schema-introduction.html"
    },
    {
     "title": "IT위키 - 시스템 카탈로그",
     "url": "https://itwiki.kr/w/%EC%8B%9C%EC%8A%A4%ED%85%9C_%EC%B9%B4%ED%83%88%EB%A1%9C%EA%B7%B8"
    }
   ]
  },
  {
   "id": "gw2-u02-c06",
   "summary": "뷰는 기본 테이블에서 유도된 가상 테이블로, 데이터는 저장하지 않고 정의(SELECT 문)만 저장한다. 뷰의 특징과 장단점(논리적 독립성·보안 / 인덱스 불가·정의 변경 불편), 생성·삭제 문법, WITH CHECK OPTION과 갱신 제약이 자주 출제된다.",
   "body": "## 뷰란\n뷰(View)는 하나 이상의 기본 테이블(Base Table)이나 다른 뷰에서 유도된, 이름을 가진 가상 테이블(Virtual Table)이다. 뷰는 데이터를 물리적으로 따로 저장하지 않고 정의(SELECT 문)만 시스템 카탈로그에 저장해 두며, 뷰를 조회할 때마다 정의된 질의가 실행된다. 그래서 기본 테이블의 데이터가 바뀌면 뷰를 조회한 결과에도 바로 반영된다.\n\n## 생성·조회·삭제\n```\nCREATE VIEW 컴공학생\nAS SELECT 학번, 이름, 학과, 학년\n   FROM 학생\n   WHERE 학과 = '컴공'\nWITH CHECK OPTION;\n\nSELECT * FROM 컴공학생 WHERE 학년 = 3;     -- 테이블처럼 조회\n\nDROP VIEW 컴공학생 [RESTRICT | CASCADE];\n```\n\n```fig 뷰 컴공학생을 조회하면 저장된 정의(SELECT 문)가 기본 테이블에 실행되어 결과가 나온다 (행의 값은 예시)\n<svg viewBox=\"0 0 400 388\">\n  <text class=\"t-b t-l\" x=\"20\" y=\"16\">기본 테이블: 학생</text><text class=\"t-sm t-r\" x=\"380\" y=\"16\">데이터가 실제로 저장된 곳</text>\n  <rect class=\"f-soft\" x=\"20\" y=\"30\" width=\"360\" height=\"26\"/>\n  <rect class=\"f-mark\" x=\"20\" y=\"56\" width=\"360\" height=\"26\"/><rect class=\"f-paper\" x=\"20\" y=\"82\" width=\"360\" height=\"26\"/><rect class=\"f-mark\" x=\"20\" y=\"108\" width=\"360\" height=\"26\"/>\n  <line x1=\"110\" y1=\"30\" x2=\"110\" y2=\"134\"/><line x1=\"200\" y1=\"30\" x2=\"200\" y2=\"134\"/><line x1=\"290\" y1=\"30\" x2=\"290\" y2=\"134\"/>\n  <text class=\"t-b\" x=\"65\" y=\"43\">학번</text><text class=\"t-b\" x=\"155\" y=\"43\">이름</text><text class=\"t-b\" x=\"245\" y=\"43\">학과</text><text class=\"t-b\" x=\"335\" y=\"43\">학년</text>\n  <text x=\"65\" y=\"69\">101</text><text x=\"155\" y=\"69\">김하나</text><text x=\"245\" y=\"69\">컴공</text><text x=\"335\" y=\"69\">3</text>\n  <text x=\"65\" y=\"95\">102</text><text x=\"155\" y=\"95\">이두리</text><text x=\"245\" y=\"95\">경영</text><text x=\"335\" y=\"95\">2</text>\n  <text x=\"65\" y=\"121\">103</text><text x=\"155\" y=\"121\">박세찬</text><text x=\"245\" y=\"121\">컴공</text><text x=\"335\" y=\"121\">1</text>\n  <line x1=\"200\" y1=\"134\" x2=\"200\" y2=\"168\" marker-end=\"url(#bb-ar)\"/>\n  <rect class=\"f-blue\" x=\"50\" y=\"168\" width=\"300\" height=\"66\"/>\n  <text class=\"t-b\" x=\"200\" y=\"183\">시스템 카탈로그에 저장된 뷰의 정의</text>\n  <text class=\"t-sm t-mono\" x=\"200\" y=\"203\">SELECT 학번, 이름, 학과, 학년</text>\n  <text class=\"t-sm t-mono\" x=\"200\" y=\"220\">FROM 학생 WHERE 학과 = '컴공'</text>\n  <line x1=\"200\" y1=\"234\" x2=\"200\" y2=\"270\" marker-end=\"url(#bb-ar)\"/><text class=\"t-sm t-l\" x=\"210\" y=\"250\">조회할 때마다 실행</text>\n  <text class=\"t-b t-l\" x=\"20\" y=\"284\">뷰: 컴공학생</text><text class=\"t-sm t-r\" x=\"380\" y=\"284\">따로 저장되지 않는 가상 테이블</text>\n  <rect class=\"dash\" x=\"20\" y=\"298\" width=\"360\" height=\"78\"/>\n  <line class=\"dash\" x1=\"20\" y1=\"324\" x2=\"380\" y2=\"324\"/><line class=\"dash\" x1=\"20\" y1=\"350\" x2=\"380\" y2=\"350\"/>\n  <line class=\"dash\" x1=\"110\" y1=\"298\" x2=\"110\" y2=\"376\"/><line class=\"dash\" x1=\"200\" y1=\"298\" x2=\"200\" y2=\"376\"/><line class=\"dash\" x1=\"290\" y1=\"298\" x2=\"290\" y2=\"376\"/>\n  <text class=\"t-b\" x=\"65\" y=\"311\">학번</text><text class=\"t-b\" x=\"155\" y=\"311\">이름</text><text class=\"t-b\" x=\"245\" y=\"311\">학과</text><text class=\"t-b\" x=\"335\" y=\"311\">학년</text>\n  <text x=\"65\" y=\"337\">101</text><text x=\"155\" y=\"337\">김하나</text><text x=\"245\" y=\"337\">컴공</text><text x=\"335\" y=\"337\">3</text>\n  <text x=\"65\" y=\"363\">103</text><text x=\"155\" y=\"363\">박세찬</text><text x=\"245\" y=\"363\">컴공</text><text x=\"335\" y=\"363\">1</text>\n</svg>\n```\n\n- `CREATE VIEW 뷰이름 (열1, 열2, ...) AS SELECT ...`처럼 뷰의 열 이름을 따로 지정할 수 있고, 생략하면 SELECT 목록의 열 이름을 쓴다.\n- WITH CHECK OPTION: 뷰를 통해 INSERT·UPDATE되는 행이 뷰의 정의 조건(WHERE)을 만족하는지 검사해, 벗어나면 거부한다. 위 뷰에 학과가 '경영'인 행을 넣거나 학과를 '경영'으로 바꾸는 UPDATE는 거부된다.\n- DROP VIEW에서 CASCADE는 이 뷰를 기초로 정의된 다른 뷰까지 함께 삭제하고, RESTRICT는 이 뷰를 참조하는 개체가 있으면 삭제를 거부한다.\n- 정의 변경: 표준 SQL에는 뷰의 정의(SELECT 문)를 바꾸는 ALTER VIEW 문이 없다. 정의를 바꾸려면 뷰를 삭제(DROP)한 뒤 다시 만든다(CREATE). Oracle·PostgreSQL 등은 확장 기능으로 CREATE OR REPLACE VIEW를 제공한다.\n\n## 장점과 단점\n| 장점 | 단점 |\n|---|---|\n| 논리적 데이터 독립성을 제공한다. 기본 테이블 구조가 바뀌어도 뷰 정의만 고치면 응용 프로그램은 그대로 쓸 수 있다 | 물리적으로 저장되지 않으므로 뷰 자체에 독립적인 인덱스를 만들 수 없다 |\n| 필요한 열과 행만 보여 줄 수 있어 보안(접근 제어)에 유리하다 | 정의를 바꾸려면 삭제 후 다시 만들어야 한다 |\n| 복잡한 질의(조인 등)를 뷰로 만들어 두면 조회가 간단해진다 | 뷰를 통한 삽입·삭제·갱신에 제약이 많다 |\n| 같은 데이터를 사용자마다 다른 관점으로 보여 줄 수 있다 | |\n\n## 뷰를 통한 갱신 제약\n뷰에 INSERT·UPDATE·DELETE를 하면 실제로는 기본 테이블이 바뀐다. 다음과 같은 뷰는 기본 테이블의 어느 행을 바꿔야 하는지 정할 수 없어 일반적으로 갱신할 수 없다.\n- 집계 함수(SUM, COUNT 등), DISTINCT, GROUP BY, HAVING을 포함한 뷰\n- UNION 같은 집합 연산을 포함한 뷰\n- 여러 테이블을 조인한 뷰 (DBMS에 따라 일부 허용)\n\n또한 `급여 * 12`처럼 계산식으로 만든 열에는 값을 넣거나 바꿀 수 없다. 기본 테이블에서 기본값이 없는 NOT NULL 열(기본키 등)을 뷰에 포함하지 않으면, 그 뷰로 INSERT할 때 해당 열이 비게 되므로 삽입할 수 없다.\n\n## 헷갈리는 것\n- 뷰는 저장장치에 물리적으로 존재하지 않는다. 정의만 카탈로그에 저장된다.\n- 뷰 위에 또 다른 뷰를 정의할 수 있다.\n- 뷰도 테이블처럼 SELECT로 조회하고, 갱신 제약에 걸리지 않으면 INSERT·UPDATE·DELETE도 할 수 있다.\n\n> 암기: 뷰는 '저장된 SELECT 문'. 장점은 독립성·보안·단순화, 단점은 인덱스 불가·정의 변경 불편·갱신 제약.",
   "keyPoints": [
    "뷰는 기본 테이블에서 유도된 가상 테이블로, 데이터를 물리적으로 저장하지 않고 정의만 시스템 카탈로그에 저장한다.",
    "뷰는 CREATE VIEW ~ AS SELECT로 만들고 DROP VIEW로 삭제하며, 표준 SQL에는 정의를 바꾸는 ALTER VIEW가 없어 삭제 후 다시 만든다.",
    "뷰는 논리적 데이터 독립성, 보안(접근 제어), 질의 단순화를 제공한다.",
    "뷰는 독립적인 인덱스를 가질 수 없고, 집계 함수·DISTINCT·GROUP BY·조인 등을 포함한 뷰는 일반적으로 갱신할 수 없다.",
    "WITH CHECK OPTION은 뷰를 통해 삽입·변경되는 행이 뷰의 정의 조건을 만족하는지 검사한다."
   ],
   "sources": [
    {
     "title": "PostgreSQL Documentation - CREATE VIEW",
     "url": "https://www.postgresql.org/docs/current/sql-createview.html"
    },
    {
     "title": "PostgreSQL Documentation - ALTER VIEW",
     "url": "https://www.postgresql.org/docs/current/sql-alterview.html"
    },
    {
     "title": "MySQL 8.0 Reference Manual - Updatable and Insertable Views",
     "url": "https://dev.mysql.com/doc/refman/8.0/en/view-updatability.html"
    }
   ]
  }
 ],
 "questions": [
  {
   "id": "gw2-u01-c01-q1",
   "conceptId": "gw2-u01-c01",
   "type": "mc",
   "stem": "절차형 SQL(Oracle PL/SQL) 블록에서 생략할 수 없는 부분은?",
   "choices": [
    "DECLARE로 시작하는 선언부",
    "BEGIN ~ END로 이루어진 실행부",
    "EXCEPTION으로 시작하는 예외 처리부",
    "RETURN으로 시작하는 반환부"
   ],
   "answer": 1,
   "explanation": "블록에서 반드시 있어야 하는 것은 BEGIN ~ END 실행부뿐이다. 선언부(DECLARE)와 예외 처리부(EXCEPTION)는 필요할 때만 쓰는 선택 요소다. RETURN은 블록을 이루는 부분이 아니라 함수가 값을 돌려줄 때 쓰는 문장이다.",
   "difficulty": 1
  },
  {
   "id": "gw2-u01-c01-q2",
   "conceptId": "gw2-u01-c01",
   "type": "mc",
   "stem": "프로시저, 사용자 정의 함수, 트리거에 대한 설명으로 옳은 것은?",
   "choices": [
    "프로시저는 실행이 끝나면 RETURN 문으로 반드시 하나의 값을 돌려준다.",
    "트리거는 CALL 문으로 직접 호출해야 실행된다.",
    "사용자 정의 함수는 SELECT 문 안에서 호출할 수 없다.",
    "사용자 정의 함수는 RETURN으로 단일 값을 반환하므로 SELECT 문의 식 안에서 호출할 수 있다."
   ],
   "answer": 3,
   "explanation": "사용자 정의 함수는 RETURN으로 값 하나를 돌려주므로 SELECT 문 같은 SQL 식 안에서 호출해 쓴다. 반드시 값을 반환하는 것은 프로시저가 아니라 함수이며, 프로시저는 CALL로 호출하고 반환값이 없다. 트리거는 직접 호출할 수 없고 이벤트가 발생하면 자동으로 실행된다.",
   "difficulty": 2
  },
  {
   "id": "gw2-u01-c01-q3",
   "conceptId": "gw2-u01-c01",
   "type": "mc",
   "stem": "상품 테이블에 상품번호 1의 재고가 100, 상품번호 2의 재고가 50으로 저장되어 있다. 다음 트리거를 만든 뒤 주문 테이블에 INSERT 문 3개를 차례로 실행했을 때, 상품번호 1의 재고는?",
   "code": "CREATE TRIGGER trg_주문\nAFTER INSERT ON 주문\nFOR EACH ROW\nBEGIN\n  UPDATE 상품 SET 재고 = 재고 - NEW.수량\n  WHERE 상품번호 = NEW.상품번호;\nEND;\n\n-- 주문(주문번호, 상품번호, 수량)\nINSERT INTO 주문 VALUES (1, 1, 3);\nINSERT INTO 주문 VALUES (2, 1, 5);\nINSERT INTO 주문 VALUES (3, 2, 4);",
   "choices": [
    "100",
    "97",
    "92",
    "88"
   ],
   "answer": 2,
   "explanation": "AFTER INSERT ... FOR EACH ROW 트리거는 주문 행이 하나 삽입될 때마다 실행되고, NEW는 방금 삽입된 행을 가리킨다. 상품번호 1에 대한 주문은 수량 3과 5이므로 재고는 100 - 3 - 5 = 92가 된다. 세 번째 주문은 상품번호 2이므로 상품 2의 재고만 46으로 바뀐다.",
   "difficulty": 2
  },
  {
   "id": "gw2-u01-c01-q4",
   "conceptId": "gw2-u01-c01",
   "type": "mc",
   "stem": "다음 설명에 해당하는 데이터베이스 객체는?\n\n\"매일 한 번 30일이 지난 접속 기록을 지우도록 ON SCHEDULE EVERY 1 DAY로 실행 주기를 지정해 둔다.\"",
   "choices": [
    "이벤트(Event)",
    "트리거(Trigger)",
    "사용자 정의 함수(User-Defined Function)",
    "뷰(View)"
   ],
   "answer": 0,
   "explanation": "정해진 시각이나 주기(ON SCHEDULE AT/EVERY)에 따라 SQL을 자동 실행하는 예약 작업은 이벤트다. 트리거는 시간이 아니라 INSERT·UPDATE·DELETE 같은 데이터 변경에 반응해 실행된다. 사용자 정의 함수는 호출해야 실행되고, 뷰는 가상 테이블이다.",
   "difficulty": 1
  },
  {
   "id": "gw2-u01-c01-q5",
   "conceptId": "gw2-u01-c01",
   "type": "mc",
   "stem": "트리거에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "FOR EACH ROW를 지정하면 영향을 받은 행마다 한 번씩 실행된다.",
    "BEFORE 또는 AFTER로 데이터 변경 전과 후 중 실행 시점을 지정한다.",
    "DELETE 트리거에서 OLD는 삭제되기 전 행의 값을 가리킨다.",
    "트리거 본문에서 COMMIT을 실행해 변경 내용을 바로 확정할 수 있다."
   ],
   "answer": 3,
   "explanation": "트리거는 자신을 실행시킨 문장의 트랜잭션 안에서 동작하므로 본문에서 COMMIT·ROLLBACK 같은 트랜잭션 제어문을 쓸 수 없다(Oracle의 자율 트랜잭션 트리거만 예외). FOR EACH ROW는 행 단위 실행, BEFORE/AFTER는 실행 시점 지정이 맞고, DELETE에서 OLD는 삭제 전 값을 가리킨다.",
   "difficulty": 2
  },
  {
   "id": "gw2-u01-c02-q1",
   "conceptId": "gw2-u01-c02",
   "type": "mc",
   "stem": "다음 중 DML(데이터 조작어)에 해당하지 않는 것은?",
   "choices": [
    "SELECT",
    "UPDATE",
    "ALTER",
    "DELETE"
   ],
   "answer": 2,
   "explanation": "ALTER는 테이블 등 데이터베이스 개체의 구조를 바꾸는 DDL(데이터 정의어)이다. SELECT(검색), UPDATE(수정), DELETE(삭제)는 INSERT(삽입)와 함께 데이터를 다루는 DML이다.",
   "difficulty": 1
  },
  {
   "id": "gw2-u01-c02-q2",
   "conceptId": "gw2-u01-c02",
   "type": "mc",
   "stem": "[학생] 테이블에 다음 SQL을 실행한 결과로 옳은 것은?",
   "code": "[학생]\n학번 | 이름   | 학과 | 학년 | 점수 | 연락처\n1001 | 김철수 | 컴공 | 2    | 85   | 010-1111\n1002 | 김영   | 경영 | 3    | 92   | NULL\n1003 | 이민수 | 컴공 | 2    | 78   | 010-3333\n1004 | 김수   | 컴공 | 1    | 80   | NULL\n1005 | 박김   | 경영 | 2    | 70   | 010-5555\n1006 | 김하늘 | 전자 | 4    | 88   | 010-6666\n\nSELECT 이름 FROM 학생\nWHERE 이름 LIKE '김_' AND 점수 BETWEEN 80 AND 90;",
   "choices": [
    "김수",
    "김영, 김수",
    "김철수, 김수, 김하늘",
    "김수, 박김"
   ],
   "answer": 0,
   "explanation": "'김_'는 김으로 시작하는 두 글자 이름이므로 김영과 김수만 해당한다. BETWEEN 80 AND 90은 80 이상 90 이하이므로 80점인 김수는 포함되고 92점인 김영은 빠진다. 박김은 김으로 끝나는 이름이라 '김_'에 맞지 않는다.",
   "difficulty": 2
  },
  {
   "id": "gw2-u01-c02-q3",
   "conceptId": "gw2-u01-c02",
   "type": "mc",
   "stem": "학생 테이블에서 연락처가 입력되지 않은(NULL) 학생을 검색하려고 한다. WHERE 절로 옳은 것은?",
   "choices": [
    "WHERE 연락처 = NULL",
    "WHERE 연락처 IS NULL",
    "WHERE 연락처 = 'NULL'",
    "WHERE 연락처 <> NULL"
   ],
   "answer": 1,
   "explanation": "NULL은 값이 없다는 표시이므로 = 나 <> 로 비교하면 참이 되지 않아 어떤 행도 검색되지 않는다. NULL 여부는 IS NULL(또는 IS NOT NULL)로 검사한다. 'NULL'처럼 따옴표로 감싸면 NULL이 아니라 네 글자짜리 문자열과 비교하게 된다.",
   "difficulty": 1
  },
  {
   "id": "gw2-u01-c02-q4",
   "conceptId": "gw2-u01-c02",
   "type": "mc",
   "stem": "[학생] 테이블에 (가), (나)를 실행했을 때 결과 행 수를 순서대로 나열한 것은?",
   "code": "[학생]\n학번 | 이름   | 학과 | 학년 | 점수 | 연락처\n1001 | 김철수 | 컴공 | 2    | 85   | 010-1111\n1002 | 김영   | 경영 | 3    | 92   | NULL\n1003 | 이민수 | 컴공 | 2    | 78   | 010-3333\n1004 | 김수   | 컴공 | 1    | 80   | NULL\n1005 | 박김   | 경영 | 2    | 70   | 010-5555\n1006 | 김하늘 | 전자 | 4    | 88   | 010-6666\n\n(가) SELECT DISTINCT 학과 FROM 학생;\n(나) SELECT DISTINCT 학과, 학년 FROM 학생;",
   "choices": [
    "3, 3",
    "6, 5",
    "3, 6",
    "3, 5"
   ],
   "answer": 3,
   "explanation": "(가)는 학과 값의 중복을 없애므로 컴공·경영·전자 3행이다. (나)는 학과와 학년의 조합이 같은 행만 합치는데, (컴공, 2) 조합이 김철수와 이민수로 두 번 나오므로 6행 중 하나가 합쳐져 5행이 된다.",
   "difficulty": 2
  },
  {
   "id": "gw2-u01-c02-q5",
   "conceptId": "gw2-u01-c02",
   "type": "mc",
   "stem": "다음 SQL 문 중 문법이 옳은 것은?",
   "choices": [
    "UPDATE 학생 VALUES (3) WHERE 학번 = 1001;",
    "DELETE 학생 SET 학년 = NULL WHERE 학번 = 1001;",
    "INSERT INTO 학생 (학번, 이름) VALUES (1007, '최유리');",
    "SELECT * WHERE 학년 = 2 FROM 학생;"
   ],
   "answer": 2,
   "explanation": "INSERT는 INSERT INTO 테이블 (열) VALUES (값) 형식이다. UPDATE는 VALUES가 아니라 SET 열 = 값을 써야 하고, DELETE는 DELETE FROM 테이블 WHERE 조건 형식으로 SET을 쓰지 않는다. SELECT 문은 SELECT 열 FROM 테이블 WHERE 조건 순서로 쓰므로 WHERE가 FROM보다 앞에 올 수 없다.",
   "difficulty": 1
  },
  {
   "id": "gw2-u01-c02-q6",
   "conceptId": "gw2-u01-c02",
   "type": "mc",
   "stem": "[학생] 테이블에 다음 SQL을 실행한 결과는?",
   "code": "[학생]\n학번 | 이름   | 학과 | 학년 | 점수 | 연락처\n1001 | 김철수 | 컴공 | 2    | 85   | 010-1111\n1002 | 김영   | 경영 | 3    | 92   | NULL\n1003 | 이민수 | 컴공 | 2    | 78   | 010-3333\n1004 | 김수   | 컴공 | 1    | 80   | NULL\n1005 | 박김   | 경영 | 2    | 70   | 010-5555\n1006 | 김하늘 | 전자 | 4    | 88   | 010-6666\n\nSELECT COUNT(*) FROM 학생\nWHERE 학과 = '경영' OR 학과 = '컴공' AND 점수 >= 85;",
   "choices": [
    "2",
    "3",
    "4",
    "6"
   ],
   "answer": 1,
   "explanation": "AND가 OR보다 먼저 계산되므로 조건은 학과 = '경영' OR (학과 = '컴공' AND 점수 >= 85)가 된다. 경영학과 김영·박김 2명과, 컴공이면서 85점 이상인 김철수 1명을 합쳐 3이다. (경영 OR 컴공) AND 85점 이상으로 잘못 읽으면 김철수·김영만 남아 2가 나온다.",
   "difficulty": 3
  },
  {
   "id": "gw2-u01-c02-q7",
   "conceptId": "gw2-u01-c02",
   "type": "mc",
   "stem": "[학생] 테이블에 다음 SQL을 실행했을 때 출력되는 이름의 순서로 옳은 것은?",
   "code": "[학생]\n학번 | 이름   | 학과 | 학년 | 점수 | 연락처\n1001 | 김철수 | 컴공 | 2    | 85   | 010-1111\n1002 | 김영   | 경영 | 3    | 92   | NULL\n1003 | 이민수 | 컴공 | 2    | 78   | 010-3333\n1004 | 김수   | 컴공 | 1    | 80   | NULL\n1005 | 박김   | 경영 | 2    | 70   | 010-5555\n1006 | 김하늘 | 전자 | 4    | 88   | 010-6666\n\nSELECT 이름 FROM 학생\nWHERE 학과 = '컴공'\nORDER BY 학년 DESC, 점수 ASC;",
   "choices": [
    "이민수, 김철수, 김수",
    "김수, 이민수, 김철수",
    "김철수, 이민수, 김수",
    "김수, 김철수, 이민수"
   ],
   "answer": 0,
   "explanation": "컴공 학생은 김철수(2학년 85점), 이민수(2학년 78점), 김수(1학년 80점)다. 학년 내림차순이므로 2학년 두 명이 먼저 나오고 1학년 김수가 마지막이다. 학년이 같은 두 명은 점수 오름차순이므로 78점 이민수, 85점 김철수 순이다.",
   "difficulty": 2
  },
  {
   "id": "gw2-u01-c03-q1",
   "conceptId": "gw2-u01-c03",
   "type": "mc",
   "stem": "다음 SQL 문에 대한 설명으로 옳은 것은?",
   "code": "GRANT SELECT, UPDATE ON 학생 TO 김철수 WITH GRANT OPTION;",
   "choices": [
    "김철수는 학생 테이블을 조회할 수 있지만 수정할 수는 없다.",
    "김철수는 학생 테이블에 대한 모든 권한(ALL)을 받는다.",
    "김철수는 받은 SELECT·UPDATE 권한을 다른 사용자에게 다시 부여할 수 있다.",
    "김철수가 받은 권한은 다른 사용자에게 넘겨줄 수 없다."
   ],
   "answer": 2,
   "explanation": "WITH GRANT OPTION을 붙이면 권한을 받은 사용자가 그 권한을 다른 사용자에게 다시 부여할 수 있다. 부여된 권한은 SELECT와 UPDATE 두 가지이므로 수정도 가능하며, INSERT·DELETE 등을 포함한 ALL 권한을 받은 것은 아니다.",
   "difficulty": 1
  },
  {
   "id": "gw2-u01-c03-q2",
   "conceptId": "gw2-u01-c03",
   "type": "mc",
   "stem": "DBA가 사용자 A에게 학생 테이블의 SELECT 권한을 WITH GRANT OPTION으로 부여했고, A는 같은 권한을 사용자 B에게 부여했다(B는 이 권한을 A에게서만 받았다). 이후 DBA가 다음 문장을 실행했을 때의 결과로 옳은 것은?",
   "code": "REVOKE SELECT ON 학생 FROM A CASCADE;",
   "choices": [
    "A와 B 모두 학생 테이블의 SELECT 권한을 잃는다.",
    "A만 권한을 잃고 B는 SELECT 권한을 그대로 유지한다.",
    "A는 SELECT 권한을 유지하고 다른 사용자에게 부여할 수 있는 권한만 잃는다.",
    "A가 B에게 부여한 권한이 있으므로 취소가 거부된다."
   ],
   "answer": 0,
   "explanation": "CASCADE는 취소 대상 사용자가 다른 사용자에게 넘겨준 권한까지 연쇄적으로 취소하므로 A와 B 모두 권한을 잃는다. 넘겨준 권한이 있을 때 취소를 거부하는 것은 RESTRICT이고, 재부여 권한만 취소하는 것은 GRANT OPTION FOR다.",
   "difficulty": 2
  },
  {
   "id": "gw2-u01-c03-q3",
   "conceptId": "gw2-u01-c03",
   "type": "mc",
   "stem": "다음 SQL 문의 의미로 옳은 것은?",
   "code": "REVOKE GRANT OPTION FOR UPDATE ON 학생 FROM A;",
   "choices": [
    "A의 학생 테이블 UPDATE 권한과 재부여 권한을 모두 취소한다.",
    "A에게 UPDATE 권한을 다른 사용자에게 부여할 수 있는 권한을 새로 준다.",
    "A가 다른 사용자에게 부여한 UPDATE 권한만 취소하고 A의 권한은 그대로 둔다.",
    "A의 UPDATE 권한은 유지하되, 이 권한을 다른 사용자에게 부여할 수 있는 권한만 취소한다."
   ],
   "answer": 3,
   "explanation": "GRANT OPTION FOR를 쓰면 권한 자체는 남겨 두고 그 권한을 다른 사용자에게 부여할 수 있는 권한(그랜트 옵션)만 취소한다. GRANT OPTION FOR 없이 REVOKE하면 권한과 재부여 권한이 모두 취소된다. REVOKE는 권한을 빼앗는 명령이므로 새로 주는 의미는 없다.",
   "difficulty": 2
  },
  {
   "id": "gw2-u01-c03-q4",
   "conceptId": "gw2-u01-c03",
   "type": "mc",
   "stem": "비어 있는 로그 테이블에 다음 문장을 하나의 트랜잭션으로 차례로 실행했다. 실행이 끝난 뒤 로그 테이블에 남아 있는 번호를 모두 나열한 것은?",
   "code": "INSERT INTO 로그 VALUES (1);\nSAVEPOINT A;\nINSERT INTO 로그 VALUES (2);\nSAVEPOINT B;\nINSERT INTO 로그 VALUES (3);\nROLLBACK TO B;\nINSERT INTO 로그 VALUES (4);\nROLLBACK TO A;\nINSERT INTO 로그 VALUES (5);\nCOMMIT;",
   "choices": [
    "1",
    "1, 5",
    "1, 2, 5",
    "1, 2, 4, 5"
   ],
   "answer": 1,
   "explanation": "ROLLBACK TO B로 3이 취소되어 1, 2가 남고, 4를 넣어 1, 2, 4가 된다. 이어서 ROLLBACK TO A를 하면 저장점 A 이후의 작업(2와 4 삽입)이 모두 취소되어 1만 남는다. 마지막으로 5를 넣고 COMMIT하므로 1, 5가 남는다.",
   "difficulty": 3
  },
  {
   "id": "gw2-u01-c03-q5",
   "conceptId": "gw2-u01-c03",
   "type": "mc",
   "stem": "COMMIT·ROLLBACK을 DCL에 포함하는 정보처리기사 수험서의 분류에서, DCL에 해당하지 않는 것은?",
   "choices": [
    "GRANT",
    "ROLLBACK",
    "UPDATE",
    "REVOKE"
   ],
   "answer": 2,
   "explanation": "UPDATE는 데이터를 수정하는 DML이다. GRANT·REVOKE는 권한을 다루는 DCL이고, 이 분류에서는 트랜잭션을 제어하는 ROLLBACK도 DCL에 들어간다(SQLD·Oracle 분류에서는 ROLLBACK을 TCL로 따로 둔다).",
   "difficulty": 1
  },
  {
   "id": "gw2-u01-c03-q6",
   "conceptId": "gw2-u01-c03",
   "type": "mc",
   "stem": "모든 사용자에게 학생 테이블의 검색 권한을 부여하는 SQL로 옳은 것은?",
   "choices": [
    "GRANT SELECT ON 학생 TO PUBLIC;",
    "GRANT SELECT ON 학생 FROM PUBLIC;",
    "REVOKE SELECT ON 학생 TO PUBLIC;",
    "GRANT PUBLIC ON 학생 TO SELECT;"
   ],
   "answer": 0,
   "explanation": "권한 부여는 GRANT 권한 ON 개체 TO 사용자 형식이고, 사용자 자리에 PUBLIC을 쓰면 모든 사용자에게 부여된다. GRANT에는 FROM이 아니라 TO를 쓰며, REVOKE는 권한을 취소하는 명령이다.",
   "difficulty": 1
  },
  {
   "id": "gw2-u01-c03-q7",
   "conceptId": "gw2-u01-c03",
   "type": "short",
   "stem": "트랜잭션을 수행하는 도중, 나중에 그 지점까지만 되돌릴 수 있도록 저장점을 지정하는 명령어를 쓰시오.",
   "answers": [
    [
     "SAVEPOINT",
     "세이브포인트"
    ]
   ],
   "explanation": "SAVEPOINT 이름으로 저장점을 만들고, ROLLBACK TO 이름으로 그 저장점 이후의 작업만 취소할 수 있다. 트랜잭션 전체를 취소하는 ROLLBACK과 구별한다.",
   "difficulty": 1
  },
  {
   "id": "gw2-u01-c04-q1",
   "conceptId": "gw2-u01-c04",
   "type": "mc",
   "stem": "[사원] 테이블에 다음 SQL을 실행했을 때, 사원 '라'의 R1, R2 값을 순서대로 나열한 것은?",
   "code": "[사원]\n이름 | 부서 | 급여 | 보너스\n가   | 영업 | 500  | 100\n나   | 영업 | 400  | NULL\n다   | 개발 | 400  | 200\n라   | 개발 | 300  | NULL\n마   | 개발 | 600  | 300\n\nSELECT 이름,\n       RANK()       OVER (ORDER BY 급여 DESC) AS R1,\n       DENSE_RANK() OVER (ORDER BY 급여 DESC) AS R2\nFROM 사원;",
   "choices": [
    "4, 4",
    "5, 4",
    "5, 5",
    "4, 3"
   ],
   "answer": 1,
   "explanation": "급여 내림차순은 600, 500, 400, 400, 300이다. RANK는 400인 두 명이 공동 3위가 된 뒤 4위를 건너뛰므로 300인 라는 5위다. DENSE_RANK는 순위를 건너뛰지 않으므로 라는 4위다.",
   "difficulty": 2
  },
  {
   "id": "gw2-u01-c04-q2",
   "conceptId": "gw2-u01-c04",
   "type": "mc",
   "stem": "사원 테이블에서 부서별 평균 급여가 450 이상인 부서만 출력하는 SQL로 옳은 것은?",
   "choices": [
    "SELECT 부서, AVG(급여) FROM 사원 WHERE AVG(급여) >= 450 GROUP BY 부서;",
    "SELECT 부서, AVG(급여) FROM 사원 GROUP BY 부서 WHERE AVG(급여) >= 450;",
    "SELECT 부서, AVG(급여) FROM 사원 HAVING 부서 GROUP BY AVG(급여) >= 450;",
    "SELECT 부서, AVG(급여) FROM 사원 GROUP BY 부서 HAVING AVG(급여) >= 450;"
   ],
   "answer": 3,
   "explanation": "그룹에 대한 조건, 특히 AVG 같은 집계 함수 조건은 GROUP BY 뒤의 HAVING에 쓴다. WHERE는 그룹을 만들기 전의 개별 행을 거르는 절이라 집계 함수를 쓸 수 없고, GROUP BY 뒤에 올 수도 없다.",
   "difficulty": 1
  },
  {
   "id": "gw2-u01-c04-q3",
   "conceptId": "gw2-u01-c04",
   "type": "mc",
   "stem": "SELECT 부서, 직급, SUM(급여) FROM 사원 GROUP BY ROLLUP(부서, 직급); 의 결과에 포함되지 않는 집계 단위는?",
   "choices": [
    "부서·직급별 집계",
    "부서별 소계",
    "직급별 소계",
    "전체 총계"
   ],
   "answer": 2,
   "explanation": "ROLLUP(부서, 직급)은 (부서, 직급), (부서), 전체의 세 가지 단위로 집계한다. 오른쪽 열부터 하나씩 빼므로 부서를 빼고 직급만 남긴 '직급별 소계'는 만들어지지 않는다. 직급별 소계까지 필요하면 모든 조합을 만드는 CUBE를 쓴다.",
   "difficulty": 2
  },
  {
   "id": "gw2-u01-c04-q4",
   "conceptId": "gw2-u01-c04",
   "type": "mc",
   "stem": "[사원] 테이블에 다음 SQL을 실행한 결과로 옳은 것은?",
   "code": "[사원]\n이름 | 부서 | 급여 | 보너스\n가   | 영업 | 500  | 100\n나   | 영업 | 400  | NULL\n다   | 개발 | 400  | 200\n라   | 개발 | 300  | NULL\n마   | 개발 | 600  | 300\n\nSELECT COUNT(*), COUNT(보너스), AVG(보너스) FROM 사원;",
   "choices": [
    "5, 3, 200",
    "5, 5, 120",
    "3, 3, 200",
    "5, 3, 120"
   ],
   "answer": 0,
   "explanation": "COUNT(*)는 NULL 여부와 관계없이 모든 행을 세므로 5다. COUNT(보너스)는 NULL이 아닌 값만 세므로 3이고, AVG(보너스)도 NULL을 빼고 (100 + 200 + 300) ÷ 3 = 200으로 계산한다. NULL을 0으로 보고 5로 나눈 120은 틀린 값이다.",
   "difficulty": 2
  },
  {
   "id": "gw2-u01-c04-q5",
   "conceptId": "gw2-u01-c04",
   "type": "mc",
   "stem": "[사원] 테이블에 다음 SQL을 실행했을 때, 순위가 1인 사원을 모두 고른 것은?",
   "code": "[사원]\n이름 | 부서 | 급여 | 보너스\n가   | 영업 | 500  | 100\n나   | 영업 | 400  | NULL\n다   | 개발 | 400  | 200\n라   | 개발 | 300  | NULL\n마   | 개발 | 600  | 300\n\nSELECT 이름,\n       RANK() OVER (PARTITION BY 부서 ORDER BY 급여 DESC) AS 순위\nFROM 사원;",
   "choices": [
    "마",
    "가, 마",
    "가, 나, 마",
    "가"
   ],
   "answer": 1,
   "explanation": "PARTITION BY 부서로 부서마다 따로 순위를 매긴다. 개발 부서에서는 급여 600인 마가, 영업 부서에서는 급여 500인 가가 1위다. 전체에서 한 번만 순위를 매기면 마만 1위가 되지만, 이 SQL은 부서별로 나누어 계산한다.",
   "difficulty": 2
  },
  {
   "id": "gw2-u01-c04-q6",
   "conceptId": "gw2-u01-c04",
   "type": "mc",
   "stem": "윈도우 함수에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "PARTITION BY는 윈도우 함수의 계산 범위를 지정한 열의 값별로 나눈다.",
    "윈도우 함수는 GROUP BY와 달리 결과 행의 수를 줄이지 않는다.",
    "ROW_NUMBER는 같은 값을 가진 행에도 서로 다른 번호를 매긴다.",
    "윈도우 함수의 결과는 WHERE 절에서 조건으로 바로 사용할 수 있다."
   ],
   "answer": 3,
   "explanation": "윈도우 함수는 WHERE·GROUP BY·HAVING 처리가 끝난 뒤에 계산되므로 SELECT 목록과 ORDER BY 절에서만 쓸 수 있고 WHERE 절에는 쓸 수 없다. PARTITION BY로 범위를 나누어도 행 수는 그대로이며, ROW_NUMBER는 동점이어도 고유한 번호를 매긴다.",
   "difficulty": 2
  },
  {
   "id": "gw2-u01-c04-q7",
   "conceptId": "gw2-u01-c04",
   "type": "short",
   "stem": "GROUP BY CUBE(지역, 제품, 연도)를 실행하면 몇 가지 집계 단위(그룹 조합)의 결과가 만들어지는지 숫자로 쓰시오. (전체 총계도 하나로 센다)",
   "answers": [
    [
     "8",
     "8가지",
     "8개"
    ]
   ],
   "explanation": "CUBE는 지정한 열로 만들 수 있는 모든 조합의 소계를 만들므로 열이 n개면 2의 n제곱 가지다. 열이 3개이므로 2 × 2 × 2 = 8가지이며, 같은 열 3개로 ROLLUP을 쓰면 3 + 1 = 4가지다.",
   "difficulty": 2
  },
  {
   "id": "gw2-u01-c05-q1",
   "conceptId": "gw2-u01-c05",
   "type": "mc",
   "stem": "MySQL 저장 프로시저에서 DECLARE EXIT HANDLER FOR SQLEXCEPTION으로 선언한 핸들러의 동작으로 옳은 것은?",
   "choices": [
    "오류가 발생하면 핸들러를 실행한 뒤 오류가 난 문장을 다시 실행한다.",
    "경고(SQLSTATE가 '01'로 시작)가 발생했을 때만 핸들러가 실행된다.",
    "오류가 발생하면 핸들러를 실행한 뒤 핸들러가 선언된 BEGIN ~ END 블록의 실행을 끝낸다.",
    "오류가 발생해도 핸들러를 실행하지 않고 다음 문장으로 넘어간다."
   ],
   "answer": 2,
   "explanation": "EXIT 핸들러는 조건이 발생하면 핸들러의 문장을 실행한 뒤 자신이 선언된 BEGIN ~ END 블록을 끝낸다. 실행을 계속하는 것은 CONTINUE 핸들러다. SQLEXCEPTION은 오류 전반을 가리키며, '01'로 시작하는 경고는 SQLWARNING으로 지정한다.",
   "difficulty": 2
  },
  {
   "id": "gw2-u01-c05-q2",
   "conceptId": "gw2-u01-c05",
   "type": "mc",
   "stem": "학생 테이블에 학과가 '전자'인 학생이 2명 있을 때, 다음 PL/SQL 블록을 실행하면 출력되는 내용을 순서대로 나열한 것은?",
   "code": "DECLARE\n  v_이름 VARCHAR2(20);\nBEGIN\n  DBMS_OUTPUT.PUT_LINE('시작');\n  SELECT 이름 INTO v_이름 FROM 학생 WHERE 학과 = '전자';\n  DBMS_OUTPUT.PUT_LINE('검색 완료');\nEXCEPTION\n  WHEN NO_DATA_FOUND THEN DBMS_OUTPUT.PUT_LINE('없음');\n  WHEN TOO_MANY_ROWS THEN DBMS_OUTPUT.PUT_LINE('여러 명');\n  WHEN OTHERS THEN DBMS_OUTPUT.PUT_LINE('기타');\nEND;",
   "choices": [
    "시작 → 여러 명",
    "시작 → 검색 완료 → 여러 명",
    "시작 → 없음",
    "시작 → 여러 명 → 기타"
   ],
   "answer": 0,
   "explanation": "SELECT INTO가 두 행을 반환하므로 TOO_MANY_ROWS 예외가 발생한다. 예외가 발생하면 실행부의 남은 문장('검색 완료' 출력)은 실행되지 않고 해당 처리기 하나만 실행되므로 '여러 명'이 출력되고, WHEN OTHERS는 실행되지 않는다.",
   "difficulty": 3
  },
  {
   "id": "gw2-u01-c05-q3",
   "conceptId": "gw2-u01-c05",
   "type": "mc",
   "stem": "계좌 이체 프로시저에서 출금 UPDATE는 성공했으나 입금 UPDATE에서 오류가 발생했다. 트랜잭션의 원자성을 지키기 위해 오류 핸들러에서 실행해야 할 문장은?",
   "choices": [
    "COMMIT",
    "ROLLBACK",
    "SAVEPOINT 이체",
    "START TRANSACTION"
   ],
   "answer": 1,
   "explanation": "원자성은 트랜잭션의 연산이 모두 반영되거나 전혀 반영되지 않아야 한다는 성질이다. 오류가 나면 ROLLBACK으로 이미 실행된 출금까지 취소해야 한다. COMMIT을 하면 출금만 된 상태가 확정되고, SAVEPOINT는 저장점을 만들 뿐 변경을 취소하지 않는다.",
   "difficulty": 1
  },
  {
   "id": "gw2-u01-c05-q4",
   "conceptId": "gw2-u01-c05",
   "type": "mc",
   "stem": "Oracle PL/SQL의 예외 처리에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "예외가 발생하면 실행부의 남은 문장은 실행되지 않고 예외 처리부로 제어가 넘어간다.",
    "RAISE_APPLICATION_ERROR로 발생시키는 사용자 정의 오류 번호는 -20000부터 -20999 사이다.",
    "선언부에서 선언한 사용자 정의 예외는 RAISE 문으로 발생시킨다.",
    "WHEN OTHERS 처리기는 여러 번 쓸 수 있으며 예외 처리부의 어느 위치에 두어도 된다."
   ],
   "answer": 3,
   "explanation": "WHEN OTHERS는 앞에서 지정하지 않은 모든 예외를 처리하는 처리기로, 예외 처리부에 한 번만 맨 마지막에 둘 수 있다. 나머지 설명은 모두 맞다. 예외 발생 시 남은 문장을 건너뛰고, 사용자 정의 오류 번호는 -20000 ~ -20999를 쓰며, 사용자 정의 예외는 RAISE로 발생시킨다.",
   "difficulty": 2
  },
  {
   "id": "gw2-u02-c01-q1",
   "conceptId": "gw2-u02-c01",
   "type": "mc",
   "stem": "이미 만들어진 학생 테이블에 주소 열을 추가하는 SQL로 옳은 것은?",
   "choices": [
    "ALTER TABLE 학생 ADD 주소 VARCHAR(100);",
    "UPDATE TABLE 학생 ADD 주소 VARCHAR(100);",
    "INSERT INTO 학생 COLUMN 주소 VARCHAR(100);",
    "CREATE COLUMN 주소 VARCHAR(100) ON 학생;"
   ],
   "answer": 0,
   "explanation": "테이블 구조(열)를 바꾸는 것은 DDL인 ALTER TABLE이며, 열 추가는 ALTER TABLE 테이블명 ADD 열이름 자료형 형식이다. UPDATE와 INSERT는 데이터(행)를 다루는 DML이라 열을 추가할 수 없다.",
   "difficulty": 1
  },
  {
   "id": "gw2-u02-c01-q2",
   "conceptId": "gw2-u02-c01",
   "type": "mc",
   "stem": "다음과 같이 테이블을 만들고 데이터를 넣은 뒤 DELETE 문을 실행했다. 마지막 SELECT 문의 결과는?",
   "code": "CREATE TABLE 학과 (\n  학과코드 CHAR(2) PRIMARY KEY,\n  학과명   VARCHAR(20)\n);\nCREATE TABLE 학생 (\n  학번     INT PRIMARY KEY,\n  이름     VARCHAR(20) NOT NULL,\n  학과코드 CHAR(2),\n  FOREIGN KEY (학과코드) REFERENCES 학과(학과코드) ON DELETE CASCADE\n);\nINSERT INTO 학과 VALUES ('CS', '컴공');\nINSERT INTO 학과 VALUES ('EE', '전자');\nINSERT INTO 학생 VALUES (1, '가', 'CS');\nINSERT INTO 학생 VALUES (2, '나', 'CS');\nINSERT INTO 학생 VALUES (3, '다', 'EE');\nINSERT INTO 학생 VALUES (4, '라', NULL);\n\nDELETE FROM 학과 WHERE 학과코드 = 'CS';\nSELECT COUNT(*) FROM 학생;",
   "choices": [
    "4",
    "3",
    "2",
    "0"
   ],
   "answer": 2,
   "explanation": "ON DELETE CASCADE이므로 학과 'CS' 행이 삭제될 때 이를 참조하는 학생 1(가), 2(나)도 함께 삭제된다. 'EE'를 참조하는 다와 외래키가 NULL인 라는 남으므로 2다. ON DELETE SET NULL이었다면 4행이 남고 가·나의 학과코드만 NULL이 된다.",
   "difficulty": 2
  },
  {
   "id": "gw2-u02-c01-q3",
   "conceptId": "gw2-u02-c01",
   "type": "mc",
   "stem": "다음 테이블에 (가)~(라)의 INSERT 문을 차례로 실행할 때, 오류로 실패하는 문장을 모두 고른 것은?",
   "code": "CREATE TABLE 성적 (\n  학번 INT PRIMARY KEY,\n  점수 INT CHECK (점수 BETWEEN 0 AND 100),\n  등급 CHAR(1) DEFAULT 'F'\n);\n\n(가) INSERT INTO 성적 VALUES (1, 95, 'A');\n(나) INSERT INTO 성적 (학번, 점수) VALUES (2, 101);\n(다) INSERT INTO 성적 (학번, 점수) VALUES (3, 70);\n(라) INSERT INTO 성적 VALUES (1, 80, 'B');",
   "choices": [
    "(나)",
    "(나), (라)",
    "(다), (라)",
    "(나), (다), (라)"
   ],
   "answer": 1,
   "explanation": "(나)는 점수 101이 CHECK 조건(0 이상 100 이하)을 어겨 실패하고, (라)는 이미 있는 학번 1을 다시 넣어 PRIMARY KEY 중복으로 실패한다. (다)는 등급을 생략했으므로 DEFAULT 값 'F'가 들어가 정상 삽입된다.",
   "difficulty": 2
  },
  {
   "id": "gw2-u02-c01-q4",
   "conceptId": "gw2-u02-c01",
   "type": "mc",
   "stem": "DROP TABLE 학과 RESTRICT; 를 실행했을 때의 동작으로 옳은 것은?",
   "choices": [
    "학과 테이블과 이를 참조하는 모든 개체를 함께 삭제한다.",
    "학과 테이블의 행만 모두 삭제하고 테이블 구조는 남긴다.",
    "학과 테이블에 대한 다른 사용자의 접근 권한을 제한한다.",
    "학과 테이블을 참조하는 다른 개체가 있으면 삭제를 거부한다."
   ],
   "answer": 3,
   "explanation": "RESTRICT는 삭제할 개체를 다른 개체(뷰, 외래키 등)가 참조하고 있으면 삭제를 거부하는 옵션이다. 참조하는 개체까지 함께 삭제하는 것은 CASCADE다. 행만 지우고 구조를 남기는 것은 DELETE나 TRUNCATE이며, 권한 제한은 DCL(REVOKE)의 역할이다.",
   "difficulty": 1
  },
  {
   "id": "gw2-u02-c01-q5",
   "conceptId": "gw2-u02-c01",
   "type": "mc",
   "stem": "CREATE TABLE에서 사용하는 제약조건에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "PRIMARY KEY로 지정한 열에는 중복 값과 NULL을 넣을 수 없다.",
    "UNIQUE로 지정한 열에는 중복 값을 넣을 수 없다.",
    "FOREIGN KEY는 같은 테이블 안에 중복된 행이 생기지 않도록 막는 제약조건이다.",
    "CHECK는 지정한 조건식을 만족하지 않는 값의 입력을 거부한다."
   ],
   "answer": 2,
   "explanation": "FOREIGN KEY(외래키)는 다른 테이블의 기본키(또는 UNIQUE 열)를 참조해, 참조되는 테이블에 있는 값(또는 NULL)만 들어오도록 하는 제약조건이다. 중복을 막는 것은 PRIMARY KEY와 UNIQUE의 역할이다.",
   "difficulty": 1
  },
  {
   "id": "gw2-u02-c01-q6",
   "conceptId": "gw2-u02-c01",
   "type": "mc",
   "stem": "다음 SQL 문에 대한 설명으로 옳은 것은?",
   "code": "CREATE DOMAIN 성별 AS CHAR(1)\n  DEFAULT 'M'\n  CONSTRAINT 성별제약 CHECK (VALUE IN ('M', 'F'));",
   "choices": [
    "성별 도메인을 자료형으로 쓰는 열(별도 기본값 없음)에 값을 지정하지 않고 행을 삽입하면 'M'이 들어간다.",
    "성별이라는 이름의 테이블을 만든다.",
    "'M'과 'F'가 아닌 값을 넣으면 경고만 표시되고 값은 저장된다.",
    "도메인은 이를 정의한 테이블 하나에서만 사용할 수 있다."
   ],
   "answer": 0,
   "explanation": "CREATE DOMAIN은 자료형에 기본값과 제약조건을 묶은 도메인을 만드는 문장으로, 값을 생략하면 DEFAULT 값 'M'이 들어간다. 테이블을 만드는 것이 아니며, CHECK 조건을 어기는 값은 오류로 거부된다. 도메인은 여러 테이블의 열에서 공통으로 쓰기 위해 만든다.",
   "difficulty": 2
  },
  {
   "id": "gw2-u02-c01-q7",
   "conceptId": "gw2-u02-c01",
   "type": "short",
   "stem": "DROP 문에서, 삭제할 개체를 다른 개체(예: 그 테이블로 만든 뷰)가 참조하고 있을 때 참조하는 개체까지 함께 삭제하도록 하는 옵션을 쓰시오.",
   "answers": [
    [
     "CASCADE",
     "캐스케이드"
    ]
   ],
   "explanation": "CASCADE는 삭제할 개체에 의존하는 다른 개체까지 연쇄적으로 삭제한다. 반대로 RESTRICT는 다른 개체가 참조하고 있으면 삭제를 거부한다.",
   "difficulty": 1
  },
  {
   "id": "gw2-u02-c02-q1",
   "conceptId": "gw2-u02-c02",
   "type": "mc",
   "stem": "다음 [제품] 릴레이션의 차수(Degree)와 카디널리티(Cardinality)를 순서대로 나열한 것은?",
   "code": "[제품]\n제품번호 | 제품명 | 분류 | 가격 | 재고\nP01      | 연필   | 문구 | 500  | 120\nP02      | 공책   | 문구 | 1500 | 80\nP03      | 우유   | 식품 | 1200 | 40\nP04      | 빵     | 식품 | 2000 | 25",
   "choices": [
    "4, 5",
    "5, 4",
    "5, 5",
    "4, 4"
   ],
   "answer": 1,
   "explanation": "차수는 속성(열)의 개수이므로 제품번호·제품명·분류·가격·재고의 5다. 카디널리티는 튜플(행)의 개수이므로 4다. 두 용어를 거꾸로 기억하면 4, 5를 고르게 된다.",
   "difficulty": 1
  },
  {
   "id": "gw2-u02-c02-q2",
   "conceptId": "gw2-u02-c02",
   "type": "mc",
   "stem": "릴레이션의 특징에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "한 릴레이션에 똑같은 튜플이 두 개 이상 존재할 수 없다.",
    "모든 속성 값은 더 이상 나눌 수 없는 원자값이어야 한다.",
    "한 릴레이션 안에서 속성 이름은 서로 달라야 한다.",
    "튜플은 삽입된 순서대로 의미 있는 순서를 가지므로, 순서가 바뀌면 다른 릴레이션이 된다."
   ],
   "answer": 3,
   "explanation": "릴레이션의 튜플 사이에는 순서가 없으므로(튜플의 무순서성) 행의 순서가 바뀌어도 같은 릴레이션이다. 튜플의 유일성, 속성 값의 원자성, 속성 이름의 유일성은 모두 릴레이션의 특징이다.",
   "difficulty": 1
  },
  {
   "id": "gw2-u02-c02-q3",
   "conceptId": "gw2-u02-c02",
   "type": "mc",
   "stem": "관계형 데이터 모델에서 하나의 속성이 취할 수 있는 같은 타입의 원자값들의 집합을 무엇이라 하는가?",
   "choices": [
    "도메인(Domain)",
    "튜플(Tuple)",
    "차수(Degree)",
    "카디널리티(Cardinality)"
   ],
   "answer": 0,
   "explanation": "도메인은 한 속성이 가질 수 있는 값의 범위, 즉 원자값들의 집합이다(예: 학년의 도메인 {1, 2, 3, 4}). 튜플은 한 행이고, 차수는 속성의 수, 카디널리티는 튜플의 수다.",
   "difficulty": 1
  },
  {
   "id": "gw2-u02-c02-q4",
   "conceptId": "gw2-u02-c02",
   "type": "mc",
   "stem": "릴레이션 스키마와 릴레이션 인스턴스에 대한 설명으로 옳은 것은?",
   "choices": [
    "릴레이션 스키마는 어느 시점에 릴레이션에 들어 있는 튜플들의 집합이다.",
    "릴레이션 인스턴스는 릴레이션 내포(Intension)라고도 한다.",
    "릴레이션 인스턴스는 튜플의 삽입·삭제·갱신에 따라 계속 변한다.",
    "릴레이션 스키마는 데이터가 입력될 때마다 함께 바뀐다."
   ],
   "answer": 2,
   "explanation": "릴레이션 인스턴스(외연, Extension)는 특정 시점의 튜플 집합이므로 삽입·삭제·갱신에 따라 계속 변한다. 릴레이션 스키마(내포, Intension)는 릴레이션 이름과 속성으로 이루어진 구조 정의로, 데이터 입력과 관계없이 잘 바뀌지 않는다.",
   "difficulty": 2
  },
  {
   "id": "gw2-u02-c02-q5",
   "conceptId": "gw2-u02-c02",
   "type": "mc",
   "stem": "차수가 4이고 카디널리티가 10인 릴레이션에 튜플 3개를 삽입하고 튜플 1개를 삭제한 뒤, 속성 1개를 추가했다. 이때의 차수와 카디널리티를 순서대로 나열한 것은?",
   "choices": [
    "4, 12",
    "5, 13",
    "4, 13",
    "5, 12"
   ],
   "answer": 3,
   "explanation": "카디널리티는 튜플 수이므로 10 + 3 - 1 = 12가 된다. 차수는 속성 수이므로 튜플의 삽입·삭제와 관계없고, 속성 1개를 추가했으므로 4 + 1 = 5가 된다.",
   "difficulty": 2
  },
  {
   "id": "gw2-u02-c02-q6",
   "conceptId": "gw2-u02-c02",
   "type": "mc",
   "stem": "다음 [회원] 릴레이션이 위반하고 있는 릴레이션의 특징은?",
   "code": "[회원]\n회원번호 | 이름   | 취미\nM01      | 김철수 | 독서, 등산\nM02      | 이영희 | 수영",
   "choices": [
    "속성 값의 원자성",
    "튜플의 무순서성",
    "속성의 무순서성",
    "속성 이름의 유일성"
   ],
   "answer": 0,
   "explanation": "M01의 취미 속성에 '독서, 등산'이라는 두 개의 값이 들어 있어, 모든 속성 값은 더 이상 나눌 수 없는 원자값이어야 한다는 특징을 위반한다. 튜플이나 속성의 순서, 속성 이름에는 문제가 없다.",
   "difficulty": 1
  },
  {
   "id": "gw2-u02-c02-q7",
   "conceptId": "gw2-u02-c02",
   "type": "short",
   "stem": "관계형 데이터 모델에서 하나의 릴레이션을 구성하는 튜플(행)의 개수를 무엇이라 하는가?",
   "answers": [
    [
     "카디널리티",
     "Cardinality",
     "카디날리티",
     "기수",
     "대응수"
    ]
   ],
   "explanation": "튜플의 개수는 카디널리티(Cardinality), 속성(열)의 개수는 차수(Degree)다.",
   "difficulty": 1
  },
  {
   "id": "gw2-u02-c03-q1",
   "conceptId": "gw2-u02-c03",
   "type": "mc",
   "stem": "계좌 이체 트랜잭션에서 출금 연산만 반영되고 입금 연산은 반영되지 않는 일이 없도록, 트랜잭션의 연산은 모두 반영되거나 전혀 반영되지 않아야 한다. 이 특성은?",
   "choices": [
    "원자성(Atomicity)",
    "일관성(Consistency)",
    "독립성(Isolation)",
    "영속성(Durability)"
   ],
   "answer": 0,
   "explanation": "모두 반영되거나 전혀 반영되지 않아야 한다(All or Nothing)는 것은 원자성이다. 일관성은 실행 후에도 데이터베이스가 일관된 상태를 유지하는 것, 독립성은 동시 실행 트랜잭션이 서로 간섭하지 않는 것, 영속성은 커밋된 결과가 영구히 보존되는 것이다.",
   "difficulty": 1
  },
  {
   "id": "gw2-u02-c03-q2",
   "conceptId": "gw2-u02-c03",
   "type": "mc",
   "stem": "둘 이상의 트랜잭션이 동시에 실행될 때, 한 트랜잭션이 아직 완료하지 않은 중간 결과를 다른 트랜잭션이 참조할 수 없어야 한다는 특성은?",
   "choices": [
    "원자성(Atomicity)",
    "일관성(Consistency)",
    "독립성(Isolation)",
    "영속성(Durability)"
   ],
   "answer": 2,
   "explanation": "동시에 실행되는 트랜잭션이 서로의 중간 결과를 볼 수 없고 서로 끼어들 수 없다는 특성은 독립성(격리성)이며, 병행 제어 기법이 이를 뒷받침한다. 원자성은 전부 반영 또는 전부 취소, 영속성은 커밋된 결과의 영구 보존을 뜻한다.",
   "difficulty": 1
  },
  {
   "id": "gw2-u02-c03-q3",
   "conceptId": "gw2-u02-c03",
   "type": "mc",
   "stem": "트랜잭션의 마지막 연산까지 실행을 마쳤지만 아직 결과를 데이터베이스에 확정(COMMIT)하기 직전인 상태는?",
   "choices": [
    "활동(Active)",
    "부분 완료(Partially Committed)",
    "완료(Committed)",
    "철회(Aborted)"
   ],
   "answer": 1,
   "explanation": "마지막 연산을 실행한 직후, COMMIT으로 확정되기 전의 상태는 부분 완료다. 완료는 COMMIT까지 끝난 상태이고, 활동은 실행 중인 상태, 철회는 ROLLBACK되어 시작 전 상태로 돌아간 상태다.",
   "difficulty": 2
  },
  {
   "id": "gw2-u02-c03-q4",
   "conceptId": "gw2-u02-c03",
   "type": "mc",
   "stem": "트랜잭션의 상태 전이에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "활동 상태의 트랜잭션은 오류가 발견되면 실패 상태가 된다.",
    "부분 완료 상태에서도 장애가 발생하면 실패 상태가 될 수 있다.",
    "실패한 트랜잭션은 ROLLBACK되어 철회 상태가 된다.",
    "철회 상태의 트랜잭션은 그대로 완료 상태로 전이해 결과가 반영된다."
   ],
   "answer": 3,
   "explanation": "철회 상태는 트랜잭션이 ROLLBACK되어 시작 전 상태로 되돌아간 상태이므로 완료 상태로 넘어갈 수 없다. 철회된 트랜잭션은 다시 시작하거나 폐기한다. 활동·부분 완료에서 실패로, 실패에서 철회로 가는 전이는 모두 맞다.",
   "difficulty": 2
  },
  {
   "id": "gw2-u02-c03-q5",
   "conceptId": "gw2-u02-c03",
   "type": "mc",
   "stem": "이체 트랜잭션이 COMMIT된 직후 정전이 발생했다. 전원이 복구된 뒤에도 이체 결과가 그대로 남아 있어야 한다는 트랜잭션의 특성은?",
   "choices": [
    "독립성(Isolation)",
    "영속성(Durability)",
    "원자성(Atomicity)",
    "일관성(Consistency)"
   ],
   "answer": 1,
   "explanation": "성공적으로 완료(COMMIT)된 트랜잭션의 결과는 시스템 장애가 나도 영구히 보존되어야 한다는 것이 영속성(지속성)이다. 커밋 전에 장애가 났다면 원자성에 따라 그 트랜잭션은 모두 취소되어야 한다.",
   "difficulty": 1
  },
  {
   "id": "gw2-u02-c03-q6",
   "conceptId": "gw2-u02-c03",
   "type": "mc",
   "stem": "트랜잭션의 특성(ACID)에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "일관성: 트랜잭션이 성공적으로 끝나면 데이터베이스는 무결성 제약을 만족하는 일관된 상태를 유지한다.",
    "원자성: 트랜잭션 도중 오류가 나면 이미 실행한 연산까지 모두 취소한다.",
    "영속성: 트랜잭션은 COMMIT되기 전이라도 실행한 연산의 결과를 다른 트랜잭션에 바로 공개해야 한다.",
    "독립성: 동시에 실행되는 트랜잭션은 서로의 연산에 끼어들 수 없다."
   ],
   "answer": 2,
   "explanation": "영속성은 COMMIT된 결과가 장애에도 영구히 보존된다는 뜻이다. 커밋 전 중간 결과를 다른 트랜잭션에 공개하면 오히려 독립성을 어기게 된다. 나머지 설명은 일관성, 원자성, 독립성의 뜻과 맞다.",
   "difficulty": 2
  },
  {
   "id": "gw2-u02-c03-q7",
   "conceptId": "gw2-u02-c03",
   "type": "short",
   "stem": "트랜잭션 상태 중, 실행에 실패하여 ROLLBACK 연산을 수행하고 트랜잭션 시작 전 상태로 되돌아간 상태를 쓰시오.",
   "answers": [
    [
     "철회",
     "Aborted",
     "철회됨",
     "abort",
     "철회상태",
     "철회(Aborted)"
    ]
   ],
   "explanation": "ROLLBACK되어 시작 전 상태로 돌아간 상태는 철회(Aborted)다. 오류가 발견되어 정상 실행을 계속할 수 없게 된 실패(Failed) 상태와 구별한다.",
   "difficulty": 1
  },
  {
   "id": "gw2-u02-c04-q1",
   "conceptId": "gw2-u02-c04",
   "type": "mc",
   "stem": "X의 초깃값이 100일 때 두 트랜잭션을 병행 제어 없이 다음 순서로 실행했더니 최종 X가 70이 되었다(차례로 실행했다면 120). 이와 같은 문제를 무엇이라 하는가?",
   "code": "시간 | T1                 | T2\n 1   | READ X  (X = 100)  |\n 2   |                    | READ X  (X = 100)\n 3   | X = X + 50         |\n 4   |                    | X = X - 30\n 5   | WRITE X (X = 150)  |\n 6   |                    | WRITE X (X = 70)",
   "choices": [
    "오손 판독(Dirty Read)",
    "모순성(Inconsistency)",
    "연쇄 복귀(Cascading Rollback)",
    "갱신 분실(Lost Update)"
   ],
   "answer": 3,
   "explanation": "T1이 쓴 150이 T2가 쓴 70에 덮어써져 T1의 갱신이 사라졌으므로 갱신 분실이다. 오손 판독은 커밋되지 않은 값을 읽었다가 그 트랜잭션이 철회되는 문제이고, 연쇄 복귀는 한 트랜잭션의 철회가 다른 트랜잭션들의 철회로 이어지는 문제다.",
   "difficulty": 2
  },
  {
   "id": "gw2-u02-c04-q2",
   "conceptId": "gw2-u02-c04",
   "type": "mc",
   "stem": "로킹 단위(Locking Granularity)에 대한 설명으로 옳은 것은?",
   "choices": [
    "로킹 단위가 작을수록 병행성은 높아지지만 잠금 관리 오버헤드는 커진다.",
    "로킹 단위가 클수록 병행성이 높아지고 잠금 관리 오버헤드도 커진다.",
    "로킹 단위가 작을수록 잠금의 수가 줄어 관리가 쉬워진다.",
    "로킹 단위는 데이터베이스 전체로만 정할 수 있다."
   ],
   "answer": 0,
   "explanation": "레코드·필드처럼 로킹 단위가 작으면 여러 트랜잭션이 다른 부분을 동시에 쓸 수 있어 병행성이 높지만, 잠금 수가 많아져 관리 오버헤드가 커진다. 단위가 크면 잠금 수와 오버헤드는 줄지만 병행성이 낮아진다. 로킹 단위는 데이터베이스·파일·레코드·필드 등으로 정할 수 있다.",
   "difficulty": 2
  },
  {
   "id": "gw2-u02-c04-q3",
   "conceptId": "gw2-u02-c04",
   "type": "mc",
   "stem": "2단계 로킹 규약(2PL)에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "확장 단계에서는 잠금을 얻을 수만 있고 해제할 수는 없다.",
    "축소 단계에서는 잠금을 해제할 수만 있고 새로 얻을 수는 없다.",
    "2단계 로킹 규약을 지키면 교착상태(Deadlock)가 절대 발생하지 않는다.",
    "모든 트랜잭션이 2단계 로킹 규약을 지키면 직렬 가능성이 보장된다."
   ],
   "answer": 2,
   "explanation": "2단계 로킹 규약은 직렬 가능성을 보장하지만 교착상태는 막지 못한다. 확장 단계에서는 잠금만, 축소 단계에서는 해제만 할 수 있다는 설명은 맞다.",
   "difficulty": 2
  },
  {
   "id": "gw2-u02-c04-q4",
   "conceptId": "gw2-u02-c04",
   "type": "mc",
   "stem": "즉시 갱신 기법을 쓰는 시스템에서 장애가 발생했을 때 로그가 다음과 같았다. 회복 작업으로 옳은 것은? (로그 형식: <트랜잭션, 데이터, 이전 값, 이후 값>)",
   "code": "<T1, start>\n<T1, A, 100, 200>\n<T1, commit>\n<T2, start>\n<T2, B, 50, 80>\n<T3, start>\n<T3, C, 10, 20>\n<T3, commit>\n<T4, start>\n<T4, D, 5, 9>\n------ 장애 발생 ------",
   "choices": [
    "REDO: T2, T4 / UNDO: T1, T3",
    "REDO: T1, T3 / UNDO: T2, T4",
    "REDO: T1, T2, T3, T4 / UNDO: 없음",
    "REDO: 없음 / UNDO: T2, T4"
   ],
   "answer": 1,
   "explanation": "로그에 start와 commit이 모두 있는 T1과 T3는 이후 값으로 다시 반영(REDO)한다. start만 있고 commit이 없는 T2와 T4는 즉시 갱신으로 이미 DB에 반영되었을 수 있으므로 이전 값으로 되돌린다(UNDO).",
   "difficulty": 3
  },
  {
   "id": "gw2-u02-c04-q5",
   "conceptId": "gw2-u02-c04",
   "type": "mc",
   "stem": "트랜잭션이 부분 완료될 때까지 데이터베이스 갱신을 미루고 변경 내용을 로그에 기록해 두는 회복 기법으로, 장애가 나도 UNDO가 필요 없고 REDO만 수행하는 것은?",
   "choices": [
    "연기 갱신(Deferred Update)",
    "즉시 갱신(Immediate Update)",
    "그림자 페이징(Shadow Paging)",
    "검사점(Checkpoint)"
   ],
   "answer": 0,
   "explanation": "연기(지연) 갱신은 커밋 전에는 DB를 바꾸지 않으므로 실패한 트랜잭션을 되돌릴 필요(UNDO)가 없고, 커밋된 트랜잭션을 로그로 다시 반영(REDO)하기만 하면 된다. 즉시 갱신은 UNDO와 REDO가 모두 필요하고, 그림자 페이징은 로그 대신 그림자 페이지 테이블로 복구한다.",
   "difficulty": 2
  },
  {
   "id": "gw2-u02-c04-q6",
   "conceptId": "gw2-u02-c04",
   "type": "mc",
   "stem": "트랜잭션이 시작될 때 고유한 시간 표시를 부여하고, 부여된 시간의 순서에 따라 트랜잭션이 데이터에 접근하도록 하는 병행 제어 기법은?",
   "choices": [
    "2단계 로킹(2PL)",
    "최적 병행 수행(검증 기법)",
    "다중 버전 기법(MVCC)",
    "타임스탬프 순서(Timestamp Ordering)"
   ],
   "answer": 3,
   "explanation": "트랜잭션 시작 시 타임스탬프를 부여하고 그 순서대로 실행하는 것은 타임스탬프 순서 기법이며, 잠금을 기다리지 않으므로 교착상태가 생기지 않는다. 2단계 로킹은 잠금을 쓰는 기법이고, 검증 기법은 트랜잭션이 끝날 때 충돌을 검사하며, 다중 버전 기법은 쓸 때마다 새 버전을 만든다.",
   "difficulty": 2
  },
  {
   "id": "gw2-u02-c04-q7",
   "conceptId": "gw2-u02-c04",
   "type": "mc",
   "stem": "검사점(Checkpoint) 기법을 쓰는 시스템에서 다음과 같은 상황으로 장애가 발생했다. 회복할 때 아무 작업도 하지 않아도 되는 트랜잭션은?",
   "code": "T1: 검사점 이전에 시작해 검사점 이전에 커밋\nT2: 검사점 이전에 시작해 검사점 이후, 장애 이전에 커밋\nT3: 검사점 이후에 시작해 장애 이전에 커밋\nT4: 검사점 이후에 시작했고 장애 시점까지 커밋하지 못함",
   "choices": [
    "T2",
    "T4",
    "T1",
    "T3"
   ],
   "answer": 2,
   "explanation": "검사점 이전에 커밋된 T1은 검사점을 기록할 때 변경 내용이 이미 디스크에 반영되었으므로 아무 작업도 필요 없다. 검사점 이후 장애 전에 커밋된 T2와 T3는 REDO하고, 장애 시점까지 커밋하지 못한 T4는 UNDO한다.",
   "difficulty": 3
  },
  {
   "id": "gw2-u02-c05-q1",
   "conceptId": "gw2-u02-c05",
   "type": "mc",
   "stem": "시스템 카탈로그에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "시스템 카탈로그는 데이터 사전이라고도 한다.",
    "사용자는 UPDATE 문으로 카탈로그의 내용을 직접 수정해 테이블 정의를 바꿀 수 있다.",
    "카탈로그도 테이블 형태로 저장되어 일반 사용자가 SELECT로 검색할 수 있다.",
    "카탈로그는 DBMS가 스스로 생성하고 유지한다."
   ],
   "answer": 1,
   "explanation": "카탈로그는 DBMS가 DDL 실행에 맞춰 자동으로 갱신하며, 사용자가 INSERT·UPDATE·DELETE로 직접 수정할 수 없다. 테이블 정의를 바꾸려면 ALTER TABLE 같은 DDL을 실행해야 한다. 카탈로그를 SELECT로 조회하는 것은 일반 사용자도 할 수 있다.",
   "difficulty": 1
  },
  {
   "id": "gw2-u02-c05-q2",
   "conceptId": "gw2-u02-c05",
   "type": "mc",
   "stem": "시스템 카탈로그에 저장되는, '데이터에 대한 데이터'를 뜻하는 정보를 무엇이라 하는가?",
   "choices": [
    "인스턴스(Instance)",
    "도메인(Domain)",
    "튜플(Tuple)",
    "메타데이터(Metadata)"
   ],
   "answer": 3,
   "explanation": "테이블·열·제약조건·권한 등 데이터 개체에 대한 정의와 명세는 데이터를 설명하는 데이터이므로 메타데이터라고 한다. 도메인은 속성이 가질 수 있는 값의 집합, 튜플은 릴레이션의 한 행, 인스턴스는 특정 시점의 튜플 집합이다.",
   "difficulty": 1
  },
  {
   "id": "gw2-u02-c05-q3",
   "conceptId": "gw2-u02-c05",
   "type": "mc",
   "stem": "사용자가 ALTER TABLE 학생 ADD 주소 VARCHAR(100); 을 실행했을 때 시스템 카탈로그에 일어나는 일로 옳은 것은?",
   "choices": [
    "DBMS가 학생 테이블의 열 정보를 자동으로 갱신한다.",
    "사용자가 카탈로그에 INSERT 문으로 주소 열 정보를 직접 추가해야 한다.",
    "카탈로그는 DDL과 관계없이 데이터베이스를 처음 만들 때의 내용으로 유지된다.",
    "카탈로그는 데이터 정의가 아니라 학생 테이블의 행 데이터를 저장하므로 변화가 없다."
   ],
   "answer": 0,
   "explanation": "CREATE·ALTER·DROP 같은 DDL이 실행되면 DBMS가 카탈로그의 정의 정보를 자동으로 갱신한다. 사용자가 카탈로그를 직접 수정하지 않으며, 카탈로그는 행 데이터가 아니라 테이블·열 같은 개체의 정의(메타데이터)를 저장한다.",
   "difficulty": 1
  },
  {
   "id": "gw2-u02-c05-q4",
   "conceptId": "gw2-u02-c05",
   "type": "mc",
   "stem": "Oracle에서 현재 사용자가 소유한 테이블의 목록만 조회하려고 할 때 사용하는 데이터 사전 뷰는?",
   "choices": [
    "ALL_TABLES",
    "USER_TABLES",
    "DBA_TABLES",
    "PUBLIC_TABLES"
   ],
   "answer": 1,
   "explanation": "Oracle 데이터 사전 뷰에서 USER_ 접두어는 현재 사용자가 소유한 개체만 보여 준다. ALL_은 소유한 개체에 더해 접근 권한을 가진 개체까지, DBA_는 데이터베이스 전체 개체를 보여 주는 관리자용 뷰다.",
   "difficulty": 2
  },
  {
   "id": "gw2-u02-c05-q5",
   "conceptId": "gw2-u02-c05",
   "type": "mc",
   "stem": "수험서의 구분에 따라 데이터 사전과 데이터 디렉터리를 비교한 설명으로 옳은 것은?",
   "choices": [
    "데이터 디렉터리는 사용자만 접근할 수 있고 시스템은 접근할 수 없다.",
    "데이터 사전은 시스템만 접근할 수 있고 일반 사용자는 조회할 수 없다.",
    "데이터 디렉터리는 데이터 사전에 수록된 데이터에 실제로 접근하는 데 필요한 정보를 관리하며 시스템만 접근한다.",
    "데이터 사전과 데이터 디렉터리는 모두 사용자가 직접 갱신하는 일반 테이블이다."
   ],
   "answer": 2,
   "explanation": "데이터 디렉터리는 데이터 사전에 수록된 데이터에 실제로 접근하는 데 필요한 위치 등의 정보를 관리하며 시스템만 접근한다. 데이터 사전은 사용자와 시스템이 모두 조회할 수 있다. 두 가지 모두 사용자가 직접 갱신하는 대상이 아니다.",
   "difficulty": 2
  },
  {
   "id": "gw2-u02-c06-q1",
   "conceptId": "gw2-u02-c06",
   "type": "mc",
   "stem": "뷰(View)에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "뷰는 하나 이상의 기본 테이블에서 유도된 가상 테이블이다.",
    "뷰를 기초로 또 다른 뷰를 정의할 수 있다.",
    "뷰를 조회하면 뷰에 정의된 SELECT 문이 실행되어 결과가 만들어진다.",
    "뷰는 생성 시점의 데이터를 기본 테이블과 별도로 물리적으로 복사해 저장한다."
   ],
   "answer": 3,
   "explanation": "뷰는 데이터를 물리적으로 저장하지 않고 정의(SELECT 문)만 카탈로그에 저장하는 가상 테이블이다. 조회할 때마다 정의된 질의가 실행되므로 기본 테이블의 변경이 바로 반영된다. 뷰 위에 다른 뷰를 정의하는 것도 가능하다.",
   "difficulty": 1
  },
  {
   "id": "gw2-u02-c06-q2",
   "conceptId": "gw2-u02-c06",
   "type": "mc",
   "stem": "뷰를 사용할 때의 장점으로 거리가 먼 것은?",
   "choices": [
    "기본 테이블의 구조가 바뀌어도 응용 프로그램이 받는 영향을 줄이는 논리적 데이터 독립성을 제공한다.",
    "뷰 자체에 독립적인 인덱스를 만들어 검색 속도를 높일 수 있다.",
    "사용자에게 필요한 열과 행만 보여 주어 데이터 보안에 유리하다.",
    "자주 쓰는 복잡한 조인 질의를 뷰로 만들어 간단히 조회할 수 있다."
   ],
   "answer": 1,
   "explanation": "뷰는 물리적으로 저장되지 않으므로 독립적인 인덱스를 가질 수 없으며, 이는 뷰의 단점에 해당한다. 논리적 데이터 독립성, 보안(접근 제어), 질의 단순화는 뷰의 대표적인 장점이다.",
   "difficulty": 1
  },
  {
   "id": "gw2-u02-c06-q3",
   "conceptId": "gw2-u02-c06",
   "type": "mc",
   "stem": "다음과 같이 뷰를 만든 뒤 INSERT 문을 실행했을 때의 결과로 옳은 것은? (학생 테이블의 기본키는 학번이고, 나머지 열은 NULL을 허용한다)",
   "code": "CREATE VIEW 컴공학생\nAS SELECT 학번, 이름, 학과\n   FROM 학생\n   WHERE 학과 = '컴공'\nWITH CHECK OPTION;\n\nINSERT INTO 컴공학생 VALUES (2024001, '이몽룡', '경영');",
   "choices": [
    "뷰의 정의 조건(학과 = '컴공')을 만족하지 않으므로 삽입이 거부된다.",
    "학생 테이블에 삽입되고, 컴공학생 뷰로도 조회된다.",
    "학생 테이블에 삽입되지만 컴공학생 뷰로는 조회되지 않는다.",
    "뷰에는 어떤 경우에도 INSERT를 할 수 없으므로 문법 오류가 발생한다."
   ],
   "answer": 0,
   "explanation": "WITH CHECK OPTION이 있으면 뷰를 통해 삽입·변경되는 행이 뷰의 WHERE 조건을 만족하는지 검사하므로, 학과가 '경영'인 행은 거부된다. 이 옵션이 없었다면 학생 테이블에는 삽입되지만 뷰 조건에 맞지 않아 뷰로는 조회되지 않았을 것이다. 단일 테이블에서 만든 단순한 뷰는 INSERT가 가능하다.",
   "difficulty": 2
  },
  {
   "id": "gw2-u02-c06-q4",
   "conceptId": "gw2-u02-c06",
   "type": "mc",
   "stem": "사원(사번, 이름, 부서, 급여) 테이블에서 사번이 기본키일 때, 다음 중 뷰를 통해 데이터를 수정(UPDATE)할 수 없는 뷰는?",
   "choices": [
    "CREATE VIEW V1 AS SELECT 사번, 이름, 부서 FROM 사원;",
    "CREATE VIEW V2 AS SELECT 사번, 이름, 급여 FROM 사원 WHERE 부서 = '영업';",
    "CREATE VIEW V3 AS SELECT 부서, COUNT(*) AS 인원 FROM 사원 GROUP BY 부서;",
    "CREATE VIEW V4 AS SELECT 사번, 부서 FROM 사원 WHERE 급여 >= 300;"
   ],
   "answer": 2,
   "explanation": "V3는 GROUP BY와 집계 함수 COUNT로 여러 행을 하나로 묶은 뷰라서, 뷰의 한 행을 바꿀 때 기본 테이블의 어느 행을 바꿔야 하는지 정할 수 없으므로 갱신할 수 없다. 나머지는 단일 테이블의 열을 그대로 선택한 단순한 뷰라 UPDATE가 가능하다.",
   "difficulty": 2
  },
  {
   "id": "gw2-u02-c06-q5",
   "conceptId": "gw2-u02-c06",
   "type": "mc",
   "stem": "다음 SQL을 차례로 실행했을 때 마지막 SELECT 문의 결과는?",
   "code": "[학생]\n학번 | 이름 | 학과 | 학년\n1    | 가   | 컴공 | 3\n2    | 나   | 컴공 | 2\n3    | 다   | 경영 | 4\n4    | 라   | 컴공 | 4\n\nCREATE VIEW 고학년 AS\n  SELECT 학번, 이름, 학과 FROM 학생 WHERE 학년 >= 3;\n\nINSERT INTO 학생 VALUES (5, '마', '컴공', 3);\nUPDATE 학생 SET 학년 = 3 WHERE 학번 = 2;\n\nSELECT COUNT(*) FROM 고학년 WHERE 학과 = '컴공';",
   "choices": [
    "1",
    "2",
    "3",
    "4"
   ],
   "answer": 3,
   "explanation": "뷰는 데이터를 따로 저장하지 않고 조회할 때마다 정의된 SELECT를 실행하므로, 뷰를 만든 뒤의 INSERT와 UPDATE도 결과에 반영된다. 최종적으로 학년이 3 이상인 컴공 학생은 가, 나(2학년에서 3학년으로 변경), 라, 마로 4명이다. 뷰가 생성 시점의 데이터를 복사해 둔다고 생각하면 2를 고르게 된다.",
   "difficulty": 2
  },
  {
   "id": "gw2-u02-c06-q6",
   "conceptId": "gw2-u02-c06",
   "type": "mc",
   "stem": "뷰 V1을 기초로 뷰 V2가 정의되어 있다. DROP VIEW V1 CASCADE; 를 실행한 결과로 옳은 것은?",
   "choices": [
    "V1만 삭제되고 V2는 그대로 남는다.",
    "V1과, V1을 기초로 정의된 V2가 함께 삭제된다.",
    "V2가 V1을 참조하고 있으므로 삭제가 거부된다.",
    "V1과 함께 V1의 기본 테이블도 삭제된다."
   ],
   "answer": 1,
   "explanation": "CASCADE는 삭제할 뷰를 기초로 정의된 다른 뷰까지 연쇄적으로 삭제한다. 참조하는 개체가 있을 때 삭제를 거부하는 것은 RESTRICT다. 뷰를 삭제해도 기본 테이블은 영향을 받지 않는다.",
   "difficulty": 1
  },
  {
   "id": "gw2-u02-c06-q7",
   "conceptId": "gw2-u02-c06",
   "type": "short",
   "stem": "CREATE VIEW 문의 마지막에 붙여, 뷰를 통해 삽입·변경되는 행이 뷰의 정의 조건(WHERE)을 만족하는지 검사하게 하는 옵션절을 쓰시오.",
   "answers": [
    [
     "WITH CHECK OPTION",
     "WITHCHECKOPTION",
     "CHECK OPTION"
    ]
   ],
   "explanation": "WITH CHECK OPTION을 지정하면 뷰의 조건을 벗어나는 행의 INSERT·UPDATE가 거부된다.",
   "difficulty": 2
  }
 ]
}
);
