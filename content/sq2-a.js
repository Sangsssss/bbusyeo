window.BB_CONTENT.push(
{
 "file": "sq2-a",
 "concepts": [
  {
   "id": "sq2-u01-c01",
   "summary": "관계형 데이터베이스는 데이터를 행과 칼럼의 테이블로 저장하고 키 값으로 테이블을 연결한다. SQL 명령어를 DML·DDL·DCL·TCL로 나누는 문제와 테이블 구성 요소(행·칼럼·필드, PK·FK)를 묻는 문제가 자주 나온다.",
   "body": "## 데이터베이스와 DBMS\n\n- **데이터베이스(Database)**: 여러 사용자가 함께 쓰려고 일정한 형태로 모아 저장한 데이터의 집합이다.\n- **DBMS(Database Management System)**: 데이터베이스를 효율적으로 관리하는 소프트웨어다. 데이터의 정의·조작·제어, 여러 사용자의 동시 접근 관리, 장애 시 복구, 보안 기능을 제공한다.\n- **관계형 데이터베이스(RDB, Relational Database)**: 데이터를 행과 칼럼으로 된 2차원 표(테이블)에 저장하고, 테이블 사이의 관계를 공통 칼럼의 값으로 연결하는 데이터베이스다. 관계형 모델은 E. F. Codd가 제안했으며, 1970년 논문 \"A Relational Model of Data for Large Shared Data Banks\"로 널리 알려졌다. 이를 관리하는 소프트웨어를 **RDBMS**라 하며 Oracle, SQL Server, MySQL 등이 있다.\n\nRDBMS의 장점은 다음과 같다.\n\n- 정규화로 데이터 중복과 이상 현상(삽입·수정·삭제 이상)을 줄인다.\n- 동시성 관리와 병행 제어로 많은 사용자가 동시에 데이터를 공유하고 조작할 수 있다.\n- 제약조건으로 데이터 무결성을 지키고, 장애가 나도 데이터를 복구할 수 있다.\n\n## SQL과 명령어 분류\n\n**SQL(Structured Query Language)** 은 관계형 데이터베이스에서 데이터를 정의·조작·제어하는 표준 언어(ANSI/ISO 표준)다. 한 행씩이 아니라 조건에 맞는 행들의 집합 단위로 데이터를 다룬다.\n\n| 분류 | 하는 일 | 명령어 |\n|---|---|---|\n| DML (Data Manipulation Language, 데이터 조작어) | 데이터 조회·입력·수정·삭제 | SELECT, INSERT, UPDATE, DELETE, MERGE |\n| DDL (Data Definition Language, 데이터 정의어) | 테이블 같은 객체의 구조를 만들고 바꾸고 없앰 | CREATE, ALTER, DROP, RENAME, TRUNCATE |\n| DCL (Data Control Language, 데이터 제어어) | 권한 부여·회수 | GRANT, REVOKE |\n| TCL (Transaction Control Language, 트랜잭션 제어어) | 트랜잭션 확정·취소 | COMMIT, ROLLBACK, SAVEPOINT |\n\n> TRUNCATE는 데이터를 지우는 명령이지만 DML이 아니라 DDL이다. 함정 보기로 자주 나온다.\n\n> Oracle 매뉴얼은 GRANT·REVOKE를 DDL 목록에 넣지만, SQLD 수험서는 이 둘을 DCL로 분류한다. 시험에서는 DCL로 답한다.\n\n## 테이블의 구성 요소\n\n| 용어 | 뜻 |\n|---|---|\n| 테이블(Table) | 행과 칼럼으로 이루어진, 데이터를 저장하는 기본 단위 |\n| 칼럼(Column, 열) | 세로 방향. 더 이상 나눌 수 없는 하나의 속성 (예: 이름, 부서코드) |\n| 행(Row) | 가로 방향. 데이터 한 건 (예: 사원 한 명의 정보) |\n| 필드(Field) | 행과 칼럼이 만나는 한 칸, 즉 값 하나 |\n\n- **기본키(PK, Primary Key)**: 테이블의 각 행을 유일하게 구별하는 칼럼(또는 칼럼 조합)이다. 중복 값과 NULL을 허용하지 않는다.\n- **외래키(FK, Foreign Key)**: 다른 테이블의 기본키를 참조하는 칼럼이다. 두 테이블의 관계를 나타내며, 참조 대상 테이블에 실제로 있는 값만 넣을 수 있다. (세부 규칙은 DDL의 제약조건에서 다룬다.)\n\n```fig 테이블의 구성 요소: 세로 한 줄이 칼럼, 가로 한 줄이 행, 둘이 만나는 한 칸이 필드이고, 사원의 외래키(부서코드)는 부서의 기본키를 참조한다\n<svg viewBox=\"0 0 390 290\">\n  <text class=\"t-l t-b\" x=\"40\" y=\"22\">사원</text>\n  <text class=\"t-sm t-blue\" x=\"155\" y=\"22\">칼럼(열) ↓</text>\n  <rect class=\"f-soft\" x=\"40\" y=\"34\" width=\"70\" height=\"28\"/><text x=\"75\" y=\"48\">사번 (PK)</text>\n  <rect class=\"f-blue\" x=\"110\" y=\"34\" width=\"90\" height=\"28\"/><text x=\"155\" y=\"48\">이름</text>\n  <rect class=\"f-soft\" x=\"200\" y=\"34\" width=\"100\" height=\"28\"/><text x=\"250\" y=\"48\">부서코드 (FK)</text>\n  <rect x=\"40\" y=\"62\" width=\"70\" height=\"26\"/><text x=\"75\" y=\"75\">1001</text>\n  <rect class=\"f-blue\" x=\"110\" y=\"62\" width=\"90\" height=\"26\"/><text x=\"155\" y=\"75\">김철수</text>\n  <rect x=\"200\" y=\"62\" width=\"100\" height=\"26\"/><text x=\"250\" y=\"75\">D1</text>\n  <rect x=\"40\" y=\"88\" width=\"70\" height=\"26\"/><text x=\"75\" y=\"101\">1002</text>\n  <rect class=\"f-blue\" x=\"110\" y=\"88\" width=\"90\" height=\"26\"/><text x=\"155\" y=\"101\">이영희</text>\n  <rect x=\"200\" y=\"88\" width=\"100\" height=\"26\"/><text x=\"250\" y=\"101\">D2</text>\n  <rect class=\"f-mark\" x=\"40\" y=\"114\" width=\"70\" height=\"26\"/><text x=\"75\" y=\"127\">1003</text>\n  <rect class=\"f-hl w2\" x=\"110\" y=\"114\" width=\"90\" height=\"26\"/><text x=\"155\" y=\"127\">박민수</text>\n  <rect class=\"f-mark\" x=\"200\" y=\"114\" width=\"100\" height=\"26\"/><text x=\"250\" y=\"127\">D1</text>\n  <text class=\"t-l t-sm\" x=\"308\" y=\"127\">← 행</text>\n  <text class=\"t-sm\" x=\"155\" y=\"156\">↑ 필드</text>\n  <line class=\"s-blue\" x1=\"250\" y1=\"141\" x2=\"250\" y2=\"205\" marker-end=\"url(#bb-ar-b)\"/>\n  <text class=\"t-l t-sm t-blue\" x=\"258\" y=\"172\">참조</text>\n  <text class=\"t-r t-b\" x=\"190\" y=\"220\">부서</text>\n  <rect class=\"f-soft\" x=\"200\" y=\"206\" width=\"100\" height=\"28\"/><text x=\"250\" y=\"220\">부서코드 (PK)</text>\n  <rect class=\"f-soft\" x=\"300\" y=\"206\" width=\"70\" height=\"28\"/><text x=\"335\" y=\"220\">부서명</text>\n  <rect x=\"200\" y=\"234\" width=\"100\" height=\"26\"/><text x=\"250\" y=\"247\">D1</text>\n  <rect x=\"300\" y=\"234\" width=\"70\" height=\"26\"/><text x=\"335\" y=\"247\">영업</text>\n  <rect x=\"200\" y=\"260\" width=\"100\" height=\"26\"/><text x=\"250\" y=\"273\">D2</text>\n  <rect x=\"300\" y=\"260\" width=\"70\" height=\"26\"/><text x=\"335\" y=\"273\">개발</text>\n</svg>\n```\n\n## ERD 읽기\n\nERD(Entity Relationship Diagram)는 엔터티(테이블), 속성(칼럼), 관계(선)로 테이블 구조를 그림으로 나타낸다. 부서 하나에 사원 여러 명이 속하는 1:N 관계라면, N쪽인 사원 테이블에 부서의 기본키(부서코드)를 외래키로 둔다.\n\n```\n[부서]  부서코드(PK) | 부서명\n        D1          | 영업\n        D2          | 개발\n\n[사원]  사번(PK) | 이름   | 부서코드(FK → 부서.부서코드)\n        1001    | 김철수 | D1\n        1002    | 이영희 | D2\n        1003    | 박민수 | D1\n```\n\n정규화로 나뉜 두 테이블은 조회할 때 공통 칼럼(부서코드)으로 **조인(JOIN)** 하여 다시 연결한다.\n\n> 암기: DML은 데이터(값), DDL은 구조(틀), DCL은 권한, TCL은 트랜잭션. TRUNCATE는 DDL.",
   "keyPoints": [
    "DML: SELECT, INSERT, UPDATE, DELETE, MERGE",
    "DDL: CREATE, ALTER, DROP, RENAME, TRUNCATE (TRUNCATE는 DDL)",
    "DCL: GRANT, REVOKE / TCL: COMMIT, ROLLBACK, SAVEPOINT",
    "칼럼은 세로 방향 속성, 행은 가로 방향 데이터 한 건, 필드는 행과 칼럼이 만나는 값 하나",
    "PK는 행을 유일하게 식별(중복·NULL 불가), FK는 다른 테이블의 PK를 참조해 관계를 표현",
    "1:N 관계에서 FK는 N쪽(자식) 테이블에 둔다"
   ],
   "sources": [
    {
     "title": "Oracle Database 19c SQL Language Reference - Types of SQL Statements",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Types-of-SQL-Statements.html"
    },
    {
     "title": "Wikipedia - Relational model",
     "url": "https://en.wikipedia.org/wiki/Relational_model"
    },
    {
     "title": "데이터자격검정(dataq) - SQL 개발자 자격 안내 (과목·세부항목)",
     "url": "https://www.dataq.or.kr/www/sub/a_04.do"
    }
   ]
  },
  {
   "id": "sq2-u01-c02",
   "summary": "SELECT 문은 SELECT 절에 출력할 칼럼, FROM 절에 테이블을 쓴다. DISTINCT의 중복 판단 기준, ALIAS 작성 규칙, NULL이 섞인 산술·연결 연산 결과, Oracle(||)과 SQL Server(+)의 연결 연산자 차이가 자주 출제된다.",
   "body": "## SELECT 문의 기본 구조\n\n```sql\nSELECT [ALL | DISTINCT] 칼럼명 [[AS] 별칭], ...\nFROM 테이블명;\n```\n\n- SELECT 절에는 출력할 칼럼이나 식을, FROM 절에는 데이터를 가져올 테이블을 쓴다.\n- **애스터리스크**(`*`): 테이블의 모든 칼럼을 출력한다. `SELECT * FROM EMP;`\n- **ALL**: 기본값이다. 중복된 행도 모두 출력한다. 생략하면 ALL이다.\n- **DISTINCT**: 중복된 행을 하나만 출력한다. SELECT 목록 **전체 칼럼의 조합**을 기준으로 중복을 판단한다. `SELECT DISTINCT DEPTNO, JOB` 은 (DEPTNO, JOB) 쌍이 같은 행만 하나로 합친다. NULL끼리도 같은 값으로 보아 하나만 남긴다. DISTINCT는 SELECT 바로 뒤에 한 번만 쓴다.\n\n## ALIAS (별칭)\n\n- 칼럼명이나 식 바로 뒤에 쓴다. AS는 생략할 수 있다.\n- 별칭에 공백이나 특수문자가 들어가거나 대소문자를 구분해야 하면 큰따옴표(`\"`)로 감싼다. 작은따옴표(`'`)는 문자열 상수를 나타내므로 별칭에 쓰지 않는다.\n- Oracle은 따옴표 없는 이름을 대문자로 해석한다. 큰따옴표로 감싼 이름은 대소문자를 그대로 구분한다.\n\n```sql\nSELECT ENAME AS NAME,          -- AS 사용\n       SAL * 12 ANNUAL_SAL,    -- AS 생략\n       SAL \"Monthly Pay\"       -- 공백 포함 → 큰따옴표 필수\nFROM EMP;\n\nSELECT ENAME EMP NAME FROM EMP;   -- 오류: 공백 있는 별칭에 따옴표 없음\n```\n\n## 산술 연산자\n\n| 연산자 | 우선순위 |\n|---|---|\n| `( )` | 1 (가장 먼저) |\n| `*`, `/` | 2 |\n| `+`, `-` | 3 |\n\n- 우선순위가 같으면 왼쪽부터 계산한다. `10 + 4 * 2` 는 18, `(10 + 4) * 2` 는 28이다.\n- **NULL이 들어간 산술 연산의 결과는 항상 NULL이다.** `100 + NULL` → NULL. (NULL은 0이 아니다.)\n- 0으로 나누면 오류가 난다.\n- Oracle의 숫자(NUMBER) 나눗셈은 소수까지 계산한다: `7 / 2` → 3.5. SQL Server는 정수를 정수로 나누면 소수 부분을 버린 정수가 나온다: `7 / 2` → 3.\n\n## 합성(연결) 연산자\n\n```sql\n-- Oracle\nSELECT 'SQL' || 'D' FROM DUAL;        -- 'SQLD'\nSELECT CONCAT('SQL', 'D') FROM DUAL;  -- 'SQLD' (Oracle CONCAT은 인수 2개)\nSELECT 'A' || NULL FROM DUAL;         -- 'A'\n\n-- SQL Server\nSELECT 'SQL' + 'D';                   -- 'SQLD'\nSELECT 'A' + NULL;                    -- NULL (기본 설정)\n```\n\n- 문자열 연결: Oracle은 `||` 연산자 또는 CONCAT 함수, SQL Server는 `+` 연산자(또는 CONCAT 함수)를 쓴다.\n- Oracle에서 NULL과 문자열을 `||` 로 연결하면 NULL은 무시되고 나머지 문자열이 나온다. 양쪽이 모두 NULL일 때만 결과가 NULL이다. 산술 연산과 달리 연결 연산은 NULL을 만나도 NULL이 되지 않는다는 점이 시험 포인트다.\n- 숫자를 `||` 로 연결하면 문자로 바뀌어 붙는다: `10 || 20` → '1020'.\n\n## DUAL 테이블\n\nOracle(19c 기준)의 SELECT 문은 FROM 절이 필수라서, 테이블 없이 계산 결과만 보고 싶을 때 **DUAL** 을 쓴다. DUAL은 SYS 소유이지만 모든 사용자가 쓸 수 있고, DUMMY 칼럼 하나에 값 'X'인 행 하나만 있다.\n\n```sql\nSELECT 10 * 3 FROM DUAL;    -- Oracle\nSELECT 10 * 3;              -- SQL Server (FROM 생략 가능)\n```\n\n> 정리: 산술 연산 + NULL = NULL, Oracle 연결 연산 || NULL = 원래 문자열. 공백 있는 별칭은 큰따옴표.",
   "keyPoints": [
    "ALL이 기본값이고, DISTINCT는 SELECT 목록 전체 칼럼의 조합으로 중복을 판단한다",
    "ALIAS는 AS 생략 가능, 공백·특수문자·대소문자 구분이 필요하면 큰따옴표로 감싼다",
    "산술 연산 우선순위: 괄호 → *, / → +, -",
    "NULL이 포함된 산술 연산 결과는 NULL이다",
    "Oracle 연결은 || 또는 CONCAT(2개 인수), SQL Server는 +. Oracle에서 'A' || NULL 은 'A'",
    "Oracle(19c 기준)은 FROM 절이 필수라 테이블 없는 계산에 DUAL을 쓴다"
   ],
   "sources": [
    {
     "title": "Oracle Database 19c SQL Language Reference - Concatenation Operator",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Concatenation-Operator.html"
    },
    {
     "title": "Oracle Database 19c SQL Language Reference - Nulls",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Nulls.html"
    },
    {
     "title": "Microsoft Learn - + (String concatenation) (Transact-SQL)",
     "url": "https://learn.microsoft.com/en-us/sql/t-sql/language-elements/string-concatenation-transact-sql"
    }
   ]
  },
  {
   "id": "sq2-u01-c03",
   "summary": "단일행 함수는 행마다 결과를 하나씩 돌려주며 SELECT·WHERE·ORDER BY 절에 쓸 수 있다. SUBSTR, INSTR, LTRIM/RTRIM/TRIM, REPLACE, LENGTH의 결과값을 계산하는 문제와 Oracle·SQL Server 함수 이름 차이가 자주 나온다.",
   "body": "## 단일행 함수와 다중행 함수\n\n| 구분 | 단일행 함수 (Single-Row Function) | 다중행 함수 (Multi-Row Function) |\n|---|---|---|\n| 동작 | 각 행마다 결과를 하나씩 반환 | 여러 행을 묶어 결과 하나를 반환 |\n| 종류 | 문자형, 숫자형, 날짜형, 변환형, NULL 관련 함수 | 집계 함수(SUM, COUNT 등), 그룹 함수, 윈도우 함수 |\n\n단일행 함수의 특징은 다음과 같다.\n\n- SELECT 절뿐 아니라 WHERE 절, ORDER BY 절에도 쓸 수 있다. (UPDATE의 SET 절에도 쓸 수 있다.)\n- 각 행에 개별적으로 작용하여 행마다 하나의 결과를 돌려준다. 인수를 여러 개 받아도 결과는 하나다.\n- 함수 안에 함수를 넣는 **중첩**이 가능하며, 안쪽 함수부터 계산한다. `UPPER(SUBSTR('oracle', 1, 3))` → 'ORA'\n\n## 문자형 함수 (Oracle 기준, 문자 위치는 1부터 센다)\n\n| 함수 | 설명 | 예 → 결과 |\n|---|---|---|\n| LOWER(s) / UPPER(s) | 모두 소문자 / 대문자로 | LOWER('SQL Expert') → 'sql expert' |\n| ASCII(c) | 문자의 ASCII 코드 값 | ASCII('A') → 65 |\n| CHR(n) | 코드 값에 해당하는 문자 | CHR(65) → 'A' |\n| CONCAT(s1, s2) | 두 문자열을 연결 (연결 연산자와 같음) | CONCAT('RDBMS', ' SQL') → 'RDBMS SQL' |\n| SUBSTR(s, m, n) | m번째 문자부터 n개 추출 (n 생략 시 끝까지) | SUBSTR('SQL Expert', 5, 3) → 'Exp' |\n| LENGTH(s) | 문자 개수 | LENGTH('SQL Expert') → 10 |\n| LTRIM(s, set) | 왼쪽부터 set에 든 문자를 연속으로 제거 (set 생략 시 공백) | LTRIM('xxYYxZ', 'x') → 'YYxZ' |\n| RTRIM(s, set) | 오른쪽부터 set에 든 문자를 연속으로 제거 (set 생략 시 공백) | RTRIM('ZxYYxx', 'x') → 'ZxYY' |\n| TRIM(c FROM s) | 앞뒤 양쪽에서 문자 c를 제거 (c 생략 시 공백) | TRIM('x' FROM 'xxYxZxx') → 'YxZ' |\n| REPLACE(s, a, b) | s 안의 a를 모두 b로 바꿈 (b 생략 시 a를 삭제) | REPLACE('JACK and JUE', 'J', 'BL') → 'BLACK and BLUE' |\n| INSTR(s, a) | a가 처음 나타나는 위치 (없으면 0) | INSTR('CORPORATE FLOOR', 'OR') → 2 |\n| LPAD(s, n, c) / RPAD | 전체 길이가 n이 되도록 왼쪽 / 오른쪽을 c로 채움 | LPAD('7', 3, '0') → '007' |\n\nTRIM은 `TRIM(LEADING 'x' FROM s)`(앞만), `TRIM(TRAILING 'x' FROM s)`(뒤만), `TRIM(BOTH 'x' FROM s)`(양쪽, 기본값)처럼 방향을 지정할 수 있다.\n\n## SUBSTR 자세히\n\n- 시작 위치가 음수이면 끝에서부터 센다: `SUBSTR('ABCDEFG', -3, 2)` → 'EF'\n- 시작 위치 0은 1로 취급한다.\n- 길이를 생략하면 끝까지 가져온다: `SUBSTR('ABCDEFG', 3)` → 'CDEFG'\n- 길이가 1보다 작으면 NULL을 반환한다.\n\n## Oracle과 SQL Server 함수 이름 차이\n\n| Oracle | SQL Server |\n|---|---|\n| SUBSTR(s, m, n) | SUBSTRING(s, m, n) (길이 n 필수) |\n| LENGTH(s) | LEN(s) |\n| CHR(n) | CHAR(n) |\n\n문자열 연결 연산자는 Oracle이 `||`, SQL Server가 `+` 이다. LOWER, UPPER, ASCII, CONCAT, REPLACE, LTRIM, RTRIM은 SQL Server에서도 같은 이름을 쓴다.\n\n## 헷갈리는 점\n\n- **LTRIM/RTRIM의 두 번째 인수는 \"문자 집합\"이다.** 집합에 든 문자라면 순서와 상관없이 계속 지우다가 집합에 없는 문자를 만나면 멈춘다. `LTRIM('<=>BROWN', '<>=')` → 'BROWN'\n- **TRIM의 제거 문자는 한 글자만 지정할 수 있다.** 두 글자 이상을 주면 오류(ORA-30001)가 난다.\n- **Oracle의 LENGTH는 끝 공백도 센다.** `LENGTH('AB  ')` → 4. SQL Server의 LEN은 끝 공백을 빼고 센다: `LEN('AB  ')` → 2.\n- **Oracle은 길이가 0인 문자열('')을 NULL로 취급한다.** 그래서 `LENGTH('')` 는 0이 아니라 NULL이다. REPLACE로 모든 글자를 지워 빈 문자열이 되면 그 결과도 NULL이고, NULL에 산술 연산을 하면 결과는 NULL이 된다.\n- INSTR은 찾는 문자열이 없으면 NULL이 아니라 0을 반환한다.",
   "keyPoints": [
    "단일행 함수는 각 행에 개별 작용하고 행마다 결과 하나를 반환하며, 중첩하면 안쪽부터 계산한다",
    "SUBSTR(s, m, n): m번째부터 n글자, m이 음수면 끝에서부터 센다 (SQL Server는 SUBSTRING)",
    "LTRIM/RTRIM의 두 번째 인수는 문자 집합, TRIM의 제거 문자는 한 글자만 가능",
    "Oracle LENGTH는 끝 공백 포함, SQL Server LEN은 끝 공백 제외",
    "Oracle은 빈 문자열('')을 NULL로 취급하므로 LENGTH('')는 NULL",
    "CHR(Oracle) ↔ CHAR(SQL Server), INSTR은 못 찾으면 0"
   ],
   "sources": [
    {
     "title": "Oracle Database 19c SQL Language Reference - SUBSTR",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/SUBSTR.html"
    },
    {
     "title": "Oracle Database 19c SQL Language Reference - LTRIM",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/LTRIM.html"
    },
    {
     "title": "Microsoft Learn - LEN (Transact-SQL)",
     "url": "https://learn.microsoft.com/en-us/sql/t-sql/functions/len-transact-sql"
    }
   ]
  },
  {
   "id": "sq2-u01-c04",
   "summary": "ROUND·TRUNC·CEIL·FLOOR·MOD 같은 숫자형 함수와 SYSDATE·EXTRACT 같은 날짜형 함수, 그리고 Oracle의 날짜 연산 규칙(날짜 ± 숫자 = 날짜, 날짜 - 날짜 = 일 수)을 다룬다. 결과값을 직접 계산하는 문제가 주로 나온다.",
   "body": "## 숫자형 함수\n\n| 함수 (Oracle) | SQL Server | 설명 | 예 → 결과 |\n|---|---|---|---|\n| ABS(n) | ABS | 절댓값 | ABS(-15) → 15 |\n| SIGN(n) | SIGN | 양수 1, 0이면 0, 음수 -1 | SIGN(-20) → -1 |\n| MOD(m, n) | m % n | m을 n으로 나눈 나머지 | MOD(7, 3) → 1 |\n| CEIL(n) | CEILING(n) | n 이상인 가장 작은 정수 (올림) | CEIL(38.123) → 39 |\n| FLOOR(n) | FLOOR | n 이하인 가장 큰 정수 (내림) | FLOOR(38.123) → 38 |\n| ROUND(n, m) | ROUND | 소수점 아래 m자리로 반올림 (m 생략 시 0) | ROUND(38.5235, 3) → 38.524 |\n| TRUNC(n, m) | ROUND(n, m, 1) | 소수점 아래 m자리 밑을 버림 (m 생략 시 0) | TRUNC(38.5235, 3) → 38.523 |\n\n### ROUND와 TRUNC의 자릿수 m\n\n- m이 양수면 소수점 아래 m자리까지 남긴다: `ROUND(15.193, 1)` → 15.2, `TRUNC(15.79, 1)` → 15.7\n- m을 생략하면 0, 즉 정수로 만든다: `ROUND(38.5235)` → 39, `TRUNC(38.5235)` → 38\n- **m이 음수면 소수점 왼쪽(정수 부분)에서 처리한다.** -1은 일의 자리, -2는 십의 자리에서 반올림·버림한다: `ROUND(15.193, -1)` → 20, `TRUNC(15.79, -1)` → 10, `ROUND(1250, -2)` → 1300\n\n### 음수일 때 헷갈리는 결과\n\n| 식 | 결과 | 이유 |\n|---|---|---|\n| CEIL(-1.5) | -1 | -1.5 이상인 가장 작은 정수 |\n| FLOOR(-1.5) | -2 | -1.5 이하인 가장 큰 정수 |\n| ROUND(-1.5) | -2 | 음수는 절댓값을 반올림한 뒤 부호를 붙인다 |\n| TRUNC(-1.5) | -1 | 소수 부분을 그냥 버린다 |\n\nOracle의 숫자 나눗셈은 소수까지 계산하므로 `CEIL(7 / 2)` 는 CEIL(3.5) = 4이다. 정수 나눗셈처럼 3으로 계산하지 않도록 주의한다.\n\nOracle의 MOD는 결과의 부호가 첫 번째 인수를 따른다: `MOD(-11, 4)` → -3, `MOD(11, -4)` → 3. 두 번째 인수가 0이면 첫 번째 인수를 그대로 돌려준다.\n\n## 날짜형 함수\n\n| Oracle | SQL Server | 설명 |\n|---|---|---|\n| SYSDATE | GETDATE() | 현재 날짜와 시각 |\n| EXTRACT(YEAR FROM d) | DATEPART(YEAR, d) 또는 YEAR(d) | 날짜에서 연도 추출 (MONTH, DAY도 같은 방식) |\n| TO_NUMBER(TO_CHAR(d, 'YYYY')) | | 문자로 바꿔 연도를 꺼낸 뒤 숫자로 변환 |\n\n- Oracle의 DATE 타입은 연, 월, 일, 시, 분, 초를 모두 저장한다.\n- EXTRACT는 DATE 값에서 YEAR, MONTH, DAY만 꺼낼 수 있다. 시·분은 `TO_CHAR(d, 'HH24')`, `TO_CHAR(d, 'MI')` 처럼 꺼낸다.\n\n## 날짜 연산 (Oracle)\n\n숫자를 날짜에 더하거나 빼면 그 숫자를 **일(day) 수**로 해석한다.\n\n| 연산 | 결과 타입 | 예 |\n|---|---|---|\n| 날짜 + 숫자 | 날짜 | SYSDATE + 1 → 내일 같은 시각 |\n| 날짜 - 숫자 | 날짜 | SYSDATE - 7 → 일주일 전 |\n| 날짜 + 숫자/24 | 날짜 | SYSDATE + 1/24 → 1시간 후 |\n| 날짜 + 숫자/24/60 | 날짜 | SYSDATE + 10/1440 → 10분 후 |\n| 날짜 - 날짜 | 숫자 (일 수) | 두 날짜 사이의 일 수, 시간 차이는 소수로 나온다 |\n| 날짜 + 날짜 | 불가 (오류) | 날짜끼리 더하거나 곱하고 나눌 수 없다 |\n\n```sql\nSELECT TO_DATE('2024-03-01', 'YYYY-MM-DD') - 1 FROM DUAL;\n-- 2024-02-29 (윤년)\n\nSELECT TO_DATE('2025-03-01', 'YYYY-MM-DD')\n     - TO_DATE('2025-02-01', 'YYYY-MM-DD') FROM DUAL;\n-- 28\n\nSELECT TO_DATE('2025-01-10 06:00', 'YYYY-MM-DD HH24:MI') + 1/4 FROM DUAL;\n-- 2025-01-10 12:00 (하루의 1/4 = 6시간)\n```\n\n1.5일은 36시간이다. 날짜끼리 뺀 결과가 2.5라면 2일 12시간 차이라는 뜻이다.\n\n> 암기: 날짜 ± 숫자 = 날짜, 날짜 - 날짜 = 숫자(일 수), 날짜 + 날짜 = 오류. 1/24는 1시간.",
   "keyPoints": [
    "ROUND(n, m)·TRUNC(n, m)에서 m이 음수면 정수 부분(-1은 일의 자리)에서 반올림·버림한다",
    "CEIL은 이상인 최소 정수, FLOOR는 이하인 최대 정수: CEIL(-1.5) = -1, FLOOR(-1.5) = -2",
    "SQL Server 대응: CEIL → CEILING, MOD → %, SYSDATE → GETDATE(), EXTRACT → DATEPART",
    "날짜 ± 숫자 = 날짜(숫자는 일 수), 날짜 - 날짜 = 숫자(일 수), 날짜 + 날짜는 오류",
    "1/24는 1시간, 1/24/60(=1/1440)은 1분",
    "EXTRACT는 DATE에서 YEAR, MONTH, DAY를 꺼낸다"
   ],
   "sources": [
    {
     "title": "Oracle Database 19c SQL Language Reference - ROUND (number)",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/ROUND-number.html"
    },
    {
     "title": "Oracle Database 19c SQL Language Reference - MOD",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/MOD.html"
    },
    {
     "title": "Oracle Database 19c SQL Language Reference - Data Types (Datetime/Interval Arithmetic)",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Data-Types.html"
    }
   ]
  },
  {
   "id": "sq2-u01-c05",
   "summary": "변환 함수(TO_NUMBER, TO_CHAR, TO_DATE / CAST, CONVERT)와 암시적 형변환 규칙, 조건에 따라 값을 바꾸는 CASE 표현과 DECODE를 다룬다. WHEN의 평가 순서, ELSE 생략 시 NULL, NULL 비교 차이가 단골 함정이다.",
   "body": "## 데이터 형변환\n\n데이터 타입을 바꾸는 방법은 두 가지다.\n\n| 구분 | 뜻 | 예 |\n|---|---|---|\n| 명시적 형변환 (Explicit) | 변환 함수로 직접 바꾼다 | TO_NUMBER('100'), TO_CHAR(SYSDATE, 'YYYY') |\n| 암시적 형변환 (Implicit) | DBMS가 알아서 바꾼다 | WHERE EMPNO = '200' |\n\n### 변환 함수\n\n| Oracle | SQL Server | 하는 일 |\n|---|---|---|\n| TO_NUMBER(문자열) | CAST(식 AS 타입), CONVERT(타입, 식) | 문자 → 숫자 |\n| TO_CHAR(숫자 또는 날짜, 포맷) | CAST, CONVERT | 숫자·날짜 → 문자 (포맷 지정 가능) |\n| TO_DATE(문자열, 포맷) | CAST, CONVERT | 문자 → 날짜 |\n\nCAST는 ANSI 표준 함수라 Oracle에서도 쓸 수 있다.\n\n### 자주 쓰는 포맷\n\n- 날짜: `YYYY`(4자리 연도), `MM`(월 01~12), `MON`(월 약어), `DD`(일), `HH24`(시 0~23), `HH` 또는 `HH12`(시 1~12), `MI`(분), `SS`(초), `DAY`(요일 이름)\n- 숫자: `9`(숫자 한 자리), `0`(앞자리 0 채움), `,`(천 단위 쉼표), `.`(소수점), `$`, `L`(지역 통화 기호)\n\n```sql\nSELECT TO_CHAR(TO_DATE('2025-03-07 14:05', 'YYYY-MM-DD HH24:MI'),\n               'YYYY/MM/DD HH24:MI') FROM DUAL;   -- '2025/03/07 14:05'\n```\n\n`MM`(월)과 `MI`(분)를 헷갈리지 않는다. `HH`는 12시간제라 14시는 02로 표시된다.\n\n### 암시적 형변환 규칙 (Oracle)\n\n- **문자와 숫자를 비교하면 문자를 숫자로 바꾼다.** `WHERE EMPNO = '200'` 에서 '200'이 200으로 바뀐다. 문자 칼럼을 숫자와 비교하면 칼럼 값이 숫자로 바뀌므로, 숫자로 바꿀 수 없는 값('A1' 등)이 있으면 오류가 난다.\n- 산술 연산에서도 문자를 숫자로 바꾼다: `SAL + '10'` 은 SAL + 10.\n- 연결 연산에서는 숫자를 문자로 바꾼다: `10 || 20` → '1020'.\n- 문자끼리 비교하면 숫자 크기가 아니라 앞 글자부터 문자 순서로 비교한다: '9' > '50' 은 참이다.\n- 암시적 형변환이 칼럼 쪽에 일어나면 그 칼럼의 인덱스를 쓰지 못할 수 있으므로, 명시적 변환을 쓰는 것이 권장된다.\n\n## CASE 표현\n\n| 형태 | 문법 | 비교 방식 |\n|---|---|---|\n| Simple CASE | `CASE 식 WHEN 값1 THEN 결과1 ... ELSE 기본값 END` | 식 = 값 (같은지만 비교) |\n| Searched CASE | `CASE WHEN 조건1 THEN 결과1 ... ELSE 기본값 END` | 조건이 참인지 검사 (>, BETWEEN, IS NULL 등 자유) |\n\n- WHEN을 **위에서부터 차례로** 검사해 처음 만족하는 THEN의 값을 돌려주고 끝난다. 뒤의 WHEN이 더 정확해도 앞에서 걸리면 앞의 결과가 나온다.\n- **ELSE를 생략했는데 아무 WHEN도 만족하지 않으면 NULL** 을 돌려준다.\n- Simple CASE는 `=` 로 비교하므로 `WHEN NULL` 은 절대 만족하지 않는다. NULL을 가려내려면 Searched CASE의 `WHEN 칼럼 IS NULL` 을 쓴다.\n- CASE는 ANSI 표준이라 Oracle과 SQL Server 모두에서 쓴다.\n\n```sql\nSELECT ENAME,\n       CASE WHEN SAL >= 3000 THEN 'HIGH'\n            WHEN SAL >= 2000 THEN 'MID'\n            ELSE 'LOW'\n       END AS GRADE\nFROM EMP;\n```\n\n## DECODE (Oracle 전용)\n\n`DECODE(식, 값1, 결과1, 값2, 결과2, ..., 기본값)`\n\n- 식이 값1과 같으면 결과1, 값2와 같으면 결과2를 돌려준다. 맞는 값이 없으면 기본값을, **기본값을 생략했으면 NULL** 을 돌려준다.\n- Simple CASE와 같은 역할이지만 **DECODE는 NULL과 NULL을 같다고 본다.** `DECODE(GRADE, NULL, 0, 9)` 는 GRADE가 NULL이면 0을 돌려준다. 반면 `CASE GRADE WHEN NULL THEN 0 ELSE 9 END` 는 9를 돌려준다.\n\n> 정리: ELSE·기본값 생략 → NULL. Simple CASE의 WHEN NULL은 안 맞고, DECODE의 NULL은 맞는다.",
   "keyPoints": [
    "명시적 형변환은 함수로 직접, 암시적 형변환은 DBMS가 자동으로 바꾸는 것이다",
    "Oracle에서 문자와 숫자를 비교하면 문자를 숫자로 바꾼다 (바꿀 수 없는 값이 있으면 오류)",
    "Oracle 변환 함수 TO_NUMBER·TO_CHAR·TO_DATE, SQL Server는 CAST·CONVERT",
    "CASE는 위의 WHEN부터 검사해 처음 만족하는 결과를 반환하고, ELSE가 없으면 NULL",
    "Simple CASE의 WHEN NULL은 만족하지 않지만 DECODE는 NULL끼리 같다고 본다",
    "DECODE의 기본값을 생략하면 NULL"
   ],
   "sources": [
    {
     "title": "Oracle Database 19c SQL Language Reference - Data Type Comparison Rules (Implicit Data Conversion)",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Data-Type-Comparison-Rules.html"
    },
    {
     "title": "Oracle Database 19c SQL Language Reference - CASE Expressions",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/CASE-Expressions.html"
    },
    {
     "title": "Oracle Database 19c SQL Language Reference - DECODE",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/DECODE.html"
    }
   ]
  },
  {
   "id": "sq2-u01-c06",
   "summary": "NVL(ISNULL), NVL2, NULLIF, COALESCE가 어떤 값을 반환하는지와 NULL과 공집합의 차이, 집계 함수와 NVL을 함께 쓸 때의 결과를 다룬다. 테이블을 주고 함수 결과를 계산하게 하는 문제가 많이 나온다.",
   "body": "## NULL의 특성\n\nNULL은 아직 정해지지 않았거나 알 수 없는 값이다. 숫자 0이나 공백 문자와 다르다.\n\n- NULL이 들어간 산술 연산의 결과는 NULL이다: `SAL + NULL` → NULL\n- NULL과 비교하면 결과는 참도 거짓도 아닌 UNKNOWN이다. NULL인지 확인할 때는 `IS NULL`, `IS NOT NULL` 만 쓴다.\n- Oracle은 길이가 0인 문자열('')을 NULL로 취급한다. `INSERT ... VALUES ('')` 로 넣은 값은 NULL로 저장된다. SQL Server는 ''를 NULL이 아닌 빈 문자열로 다룬다.\n\n## NULL 관련 함수\n\n| 함수 | 결과 | 예 → 결과 |\n|---|---|---|\n| NVL(e1, e2) | e1이 NULL이면 e2, 아니면 e1 | NVL(NULL, 0) → 0 |\n| NVL2(e1, e2, e3) | e1이 NULL이 **아니면 e2**, NULL이면 e3 | NVL2(NULL, 'Y', 'N') → 'N' |\n| NULLIF(e1, e2) | e1과 e2가 같으면 NULL, 다르면 e1 | NULLIF(10, 10) → NULL, NULLIF(10, 20) → 10 |\n| COALESCE(e1, e2, ...) | 왼쪽부터 처음으로 NULL이 아닌 값 (모두 NULL이면 NULL) | COALESCE(NULL, NULL, 3, 4) → 3 |\n\n- NVL은 Oracle 함수이고, SQL Server에서는 **ISNULL(e1, e2)** 이 같은 역할을 한다. NVL2는 Oracle 전용이다. NULLIF와 COALESCE는 ANSI 표준이라 양쪽에서 쓴다.\n- NULLIF(e1, e2)는 `CASE WHEN e1 = e2 THEN NULL ELSE e1 END` 와 같다.\n- COALESCE(e1, e2)는 `CASE WHEN e1 IS NOT NULL THEN e1 ELSE e2 END` 와 같다. 인수는 2개 이상이어야 한다.\n- NVL의 두 인수는 타입이 맞아야 한다. 숫자 칼럼에 `NVL(COMM, '없음')` 을 쓰면 '없음'을 숫자로 바꿀 수 없어 오류가 난다. `NVL(TO_CHAR(COMM), '없음')` 처럼 타입을 맞춘다.\n\n## NULL과 공집합의 차이\n\n- **공집합**: 조건에 맞는 행이 하나도 없어 결과가 0행인 상태다.\n- NVL 같은 단일행 함수는 행이 있어야 작동한다. 결과가 공집합이면 NVL을 씌워도 여전히 0행이다.\n- 집계 함수(MAX, MIN, SUM, AVG)는 GROUP BY 없이 쓰면 대상 행이 없어도 **1행을 반환하고 그 값은 NULL** 이다. (COUNT는 0을 반환한다.) 그래서 집계 함수 밖에 NVL을 씌우면 원하는 기본값을 얻을 수 있다.\n\n```sql\n-- EMPNO = 9999 인 사원이 없을 때\nSELECT NVL(SAL, 0)      FROM EMP WHERE EMPNO = 9999;   -- 0행 (공집합)\nSELECT NVL(MAX(SAL), 0) FROM EMP WHERE EMPNO = 9999;   -- 1행, 값 0\n```\n\n## 집계 함수와 NVL을 함께 쓸 때\n\n집계 함수는 NULL인 행을 빼고 계산한다. NVL을 어디에 씌우느냐에 따라 결과가 달라질 수 있다.\n\n| 식 | 의미 | 점수가 80, NULL, 70, NULL, 90일 때 |\n|---|---|---|\n| AVG(SCORE) | NULL을 뺀 3건의 평균 | 240 / 3 = 80 |\n| AVG(NVL(SCORE, 0)) | NULL을 0으로 바꾼 5건의 평균 | 240 / 5 = 48 |\n| SUM(NVL(SCORE, 0)) | 행마다 NVL 후 합계 | 240 |\n| NVL(SUM(SCORE), 0) | 합계를 낸 뒤 NULL이면 0 | 240 |\n\n- 대상 행이 하나 이상 있으면 SUM(NVL(c, 0))과 NVL(SUM(c), 0)의 결과는 같다. SUM은 원래 NULL을 무시하므로 행마다 NVL을 부르는 SUM(NVL(c, 0))은 불필요한 함수 호출이 많아, 수험서에서는 NVL(SUM(c), 0) 형태를 권장한다.\n- 대상 행이 없으면 SUM(NVL(c, 0))은 NULL, NVL(SUM(c), 0)은 0이다.\n- AVG는 NVL 위치에 따라 분모(건수)가 달라지므로 결과가 달라진다.\n\n> 암기: NVL2는 \"NULL 아니면 둘째, NULL이면 셋째\". NULLIF는 \"같으면 NULL\". COALESCE는 \"처음 나오는 NULL 아닌 값\".",
   "keyPoints": [
    "NVL(e1, e2): e1이 NULL이면 e2 (SQL Server는 ISNULL)",
    "NVL2(e1, e2, e3): e1이 NULL이 아니면 e2, NULL이면 e3",
    "NULLIF(e1, e2): 같으면 NULL, 다르면 e1",
    "COALESCE(e1, e2, ...): 처음으로 NULL이 아닌 값, 모두 NULL이면 NULL",
    "공집합에 NVL을 써도 0행이지만, 집계 함수는 대상 행이 없어도 NULL 1행을 반환하므로 NVL(MAX(c), 0)은 0을 돌려준다",
    "AVG(c)와 AVG(NVL(c, 0))은 분모가 달라 결과가 다를 수 있다"
   ],
   "sources": [
    {
     "title": "Oracle Database 19c SQL Language Reference - NVL2",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/NVL2.html"
    },
    {
     "title": "Oracle Database 19c SQL Language Reference - NULLIF",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/NULLIF.html"
    },
    {
     "title": "Oracle Database 19c SQL Language Reference - COALESCE",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/COALESCE.html"
    }
   ]
  },
  {
   "id": "sq2-u01-c07",
   "summary": "WHERE 절은 조건이 참인 행만 골라낸다. BETWEEN의 경계 포함 여부, IN과 다중 칼럼 IN, LIKE의 %와 _ 및 ESCAPE, IS NULL, CHAR와 VARCHAR2의 비교 규칙이 결과 행을 묻는 문제로 자주 나온다.",
   "body": "## WHERE 절\n\nWHERE 절은 FROM 절 다음에 써서 **조건을 만족하는 행만** 골라낸다. WHERE 절이 없으면 테이블의 모든 행이 나온다. 조건의 결과가 참(TRUE)인 행만 출력되고, 거짓이나 UNKNOWN인 행은 제외된다.\n\n```sql\nSELECT ENAME, SAL\nFROM EMP\nWHERE SAL >= 3000;\n```\n\n## 연산자의 종류\n\n| 구분 | 연산자 | 의미 |\n|---|---|---|\n| 비교 연산자 | =, >, >=, <, <= | 같다, 크다, 크거나 같다, 작다, 작거나 같다 |\n| SQL 연산자 | BETWEEN a AND b | a 이상 b 이하 (양 끝 포함) |\n| SQL 연산자 | IN (값1, 값2, ...) | 목록 중 하나와 같으면 참 |\n| SQL 연산자 | LIKE '패턴' | 문자 패턴과 일치하면 참 |\n| SQL 연산자 | IS NULL | 값이 NULL이면 참 |\n\n### BETWEEN a AND b\n\n- `SAL BETWEEN 2000 AND 3000` 은 `SAL >= 2000 AND SAL <= 3000` 과 같다. **2000과 3000도 포함된다.**\n- 작은 값을 앞에 써야 한다. `BETWEEN 3000 AND 2000` 은 만족하는 값이 없어 결과가 0행이다.\n\n### IN (list)\n\n- `JOB IN ('CLERK', 'MANAGER')` 는 `JOB = 'CLERK' OR JOB = 'MANAGER'` 와 같다.\n- 여러 칼럼을 묶어 쌍으로 비교할 수 있다. 이때는 두 값이 **짝으로** 맞아야 한다.\n\n```sql\n-- (CLERK, 10) 또는 (MANAGER, 20) 인 행만\nWHERE (JOB, DEPTNO) IN (('CLERK', 10), ('MANAGER', 20))\n\n-- JOB이 둘 중 하나이고 DEPTNO도 둘 중 하나인 모든 조합 (4가지 조합 모두 해당)\nWHERE JOB IN ('CLERK', 'MANAGER') AND DEPTNO IN (10, 20)\n```\n\n### LIKE와 와일드카드\n\n| 와일드카드 | 의미 | 예 |\n|---|---|---|\n| % | 0개 이상의 아무 문자 | 'K%' → K로 시작 (K 한 글자도 포함) |\n| _ | 정확히 1개의 아무 문자 | '_I%' → 두 번째 글자가 I |\n\n- `'%A%'` 는 A가 어디든 들어간 문자열, `'%A'` 는 A로 끝나는 문자열이다.\n- 와일드카드 문자(%, _) 자체를 찾으려면 **ESCAPE** 로 탈출 문자를 지정한다. `LIKE 'A#_1' ESCAPE '#'` 은 # 뒤의 _ 를 진짜 밑줄 문자로 본다.\n\n### IS NULL / IS NOT NULL\n\n- NULL은 `=` 로 찾을 수 없다. `COMM = NULL` 은 어떤 행에서도 UNKNOWN이므로 결과가 항상 0행이다.\n- NULL인 행을 찾으려면 `COMM IS NULL`, 아닌 행은 `COMM IS NOT NULL` 을 쓴다.\n\n## 문자·숫자 비교 규칙 (Oracle)\n\n| 비교 대상 | 비교 방법 |\n|---|---|\n| 숫자와 숫자 | 숫자 크기로 비교 |\n| 문자와 숫자 | 문자를 숫자로 바꾼 뒤 비교 (바꿀 수 없으면 오류) |\n| CHAR와 CHAR (문자 상수 포함) | 길이가 다르면 짧은 쪽 끝에 공백을 채워 길이를 맞춘 뒤 비교. 끝 공백 수만 다르면 같다 |\n| 한쪽이라도 VARCHAR2 | 공백을 채우지 않고 앞 글자부터 비교. 앞부분이 같으면 긴 쪽이 크다. 끝 공백도 문자로 본다 |\n\n- 문자끼리는 앞 글자부터 문자 코드 순서로 비교한다. 그래서 문자 '9'는 문자 '10'보다 크다.\n- CHAR(5) 칼럼에 'AB'를 넣으면 'AB   '(공백 3칸)로 저장된다. 이 칼럼을 문자 상수 'AB'와 비교하면 같지만, 'AB'가 저장된 VARCHAR2 칼럼과 비교하면 'AB   '과 'AB'를 그대로 비교하므로 같지 않다. 이때 `RTRIM(C1)` 처럼 끝 공백을 지우면 VARCHAR2 값 'AB'가 되어 같아진다.\n\n> 정리: BETWEEN은 양 끝 포함, _는 한 글자·%는 0글자 이상, NULL은 IS NULL로만, CHAR끼리는 공백 채워 비교.",
   "keyPoints": [
    "BETWEEN a AND b는 a 이상 b 이하(양 끝 포함)이며, a > b이면 결과가 없다",
    "IN (목록)은 OR 조건과 같고, (칼럼1, 칼럼2) IN ((값, 값), ...)은 짝이 맞아야 참이다",
    "LIKE에서 %는 0개 이상의 문자, _는 정확히 1개의 문자, 와일드카드 자체는 ESCAPE로 찾는다",
    "NULL 비교는 IS NULL / IS NOT NULL만 쓴다. = NULL은 항상 결과 없음",
    "CHAR끼리(또는 문자 상수와) 비교하면 짧은 쪽에 공백을 채워 비교하고, VARCHAR2가 끼면 공백을 채우지 않는다",
    "Oracle에서 문자와 숫자를 비교하면 문자를 숫자로 바꾼다"
   ],
   "sources": [
    {
     "title": "Oracle Database 19c SQL Language Reference - Data Type Comparison Rules (Blank-Padded and Nonpadded Comparison)",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Data-Type-Comparison-Rules.html"
    },
    {
     "title": "Oracle Database 19c SQL Language Reference - Nulls",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Nulls.html"
    }
   ]
  },
  {
   "id": "sq2-u01-c08",
   "summary": "AND·OR·NOT 논리 연산자와 부정 연산자, 연산자 우선순위(NOT > AND > OR), NULL이 섞였을 때의 3값 논리를 다룬다. 괄호 없는 OR·AND 조건의 결과 행 수와 NOT IN 목록에 NULL이 있을 때의 결과가 단골 문제다.",
   "body": "## 논리 연산자\n\n| 연산자 | 의미 |\n|---|---|\n| AND | 앞뒤 조건이 모두 참이어야 참 |\n| OR | 앞뒤 조건 중 하나라도 참이면 참 |\n| NOT | 뒤에 오는 조건의 결과를 반대로 (참 ↔ 거짓) |\n\n## 연산자 우선순위\n\n괄호 안을 가장 먼저 계산하고, 그다음 순서는 아래와 같다 (Oracle 문서 기준).\n\n1. 비교 연산자와 SQL 연산자 (=, >, BETWEEN, IN, LIKE, IS NULL 등)\n2. NOT\n3. AND\n4. OR\n\n**AND가 OR보다 먼저** 계산된다는 점이 가장 많이 출제된다.\n\n```sql\nWHERE JOB = 'CLERK' OR JOB = 'MANAGER' AND SAL > 3000\n-- 실제 의미: JOB = 'CLERK' OR (JOB = 'MANAGER' AND SAL > 3000)\n-- CLERK는 급여와 상관없이 모두 나오고, MANAGER는 3000 초과만 나온다\n\nWHERE (JOB = 'CLERK' OR JOB = 'MANAGER') AND SAL > 3000\n-- 괄호로 OR를 먼저 계산: 두 직무 중 3000 초과만 나온다\n```\n\nNOT은 바로 뒤의 조건 하나에만 붙는다. `NOT JOB = 'CLERK' AND SAL > 3000` 은 `(NOT JOB = 'CLERK') AND SAL > 3000` 이다. SQLD 수험서는 우선순위 표를 \"괄호 → NOT → 비교 연산자·SQL 비교 연산자 → AND → OR\"로 적는다. 우선순위 순서 자체를 나열해 묻는 문제는 이 수험서 표를 기준으로 답한다. 어느 쪽이든 NOT이 뒤의 조건 하나 전체를 부정한다는 점과 NOT > AND > OR 순서는 같다.\n\n## 부정 연산자\n\n| 연산자 | 의미 |\n|---|---|\n| !=, ^=, <> | 같지 않다 (<>는 ANSI 표준, ^=는 Oracle에서 쓰는 표기) |\n| NOT 칼럼 = 값 | 칼럼이 값과 같지 않다 |\n| NOT 칼럼 > 값 | 칼럼이 값보다 크지 않다 (칼럼 <= 값) |\n| NOT BETWEEN a AND b | a 미만이거나 b 초과 |\n| NOT IN (목록) | 목록의 어느 값과도 같지 않다 |\n| IS NOT NULL | NULL이 아니다 |\n\n`NOT (SAL BETWEEN 1000 AND 2000)` 은 `SAL < 1000 OR SAL > 2000` 과 같다. 경계값 1000과 2000은 포함되지 않는다.\n\n## NULL이 끼어 있는 조건: 3값 논리\n\nNULL과 비교한 결과는 UNKNOWN이다. WHERE 절은 결과가 **TRUE인 행만** 출력하므로 UNKNOWN인 행은 거짓처럼 빠진다.\n\n| 식 | 결과 |\n|---|---|\n| TRUE AND UNKNOWN | UNKNOWN |\n| FALSE AND UNKNOWN | FALSE |\n| TRUE OR UNKNOWN | TRUE |\n| FALSE OR UNKNOWN | UNKNOWN |\n| NOT UNKNOWN | UNKNOWN |\n\nNOT FALSE는 TRUE이지만 NOT UNKNOWN은 여전히 UNKNOWN이라는 점이 함정이다.\n\n## NOT IN과 NULL 함정\n\n- `DEPTNO IN (10, NULL)` = `DEPTNO = 10 OR DEPTNO = NULL` → DEPTNO가 10인 행은 TRUE이므로 출력된다.\n- `DEPTNO NOT IN (10, NULL)` = `DEPTNO <> 10 AND DEPTNO <> NULL` → 뒤쪽이 항상 UNKNOWN이라 어떤 행도 TRUE가 되지 못한다. **결과는 0행이다.**\n- 칼럼 값 자체가 NULL인 행은 `DEPTNO <> 10` 에서도 UNKNOWN이라 빠진다. \"10번 부서가 아닌 사원\"에 부서가 없는(NULL) 사원까지 포함하려면 `DEPTNO <> 10 OR DEPTNO IS NULL` 로 써야 한다.\n\n> 정리: AND가 OR보다 먼저. NOT IN 목록에 NULL이 하나라도 있으면 결과는 0행. WHERE는 TRUE만 통과.",
   "keyPoints": [
    "우선순위: SQLD 수험서 표는 괄호 → NOT → 비교·SQL 연산자 → AND → OR (Oracle 문서는 비교·SQL 연산자를 NOT보다 먼저 둔다). 어느 쪽이든 NOT > AND > OR",
    "A OR B AND C는 A OR (B AND C)로 계산된다",
    "같지 않다: !=, ^=, <> (ANSI 표준은 <>)",
    "NOT BETWEEN a AND b는 a 미만 또는 b 초과",
    "WHERE 절은 TRUE인 행만 출력하며, NOT UNKNOWN은 UNKNOWN이다",
    "NOT IN (값, NULL)은 항상 결과가 0행, 칼럼이 NULL인 행은 <> 조건에서도 빠진다"
   ],
   "sources": [
    {
     "title": "Oracle Database 19c SQL Language Reference - About SQL Conditions (Condition Precedence)",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/About-SQL-Conditions.html"
    },
    {
     "title": "Oracle Database 19c SQL Language Reference - Nulls",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Nulls.html"
    }
   ]
  },
  {
   "id": "sq2-u01-c09",
   "summary": "COUNT·SUM·AVG·MAX·MIN 같은 집계 함수가 NULL을 어떻게 처리하는지와 GROUP BY 절의 작성 규칙을 다룬다. COUNT(*)와 COUNT(칼럼)의 차이, SELECT에 올 수 있는 칼럼, GROUP BY 결과 계산이 자주 출제된다.",
   "body": "## 집계 함수 (Aggregate Function)\n\n집계 함수는 여러 행을 묶어 **하나의 결과**를 내는 다중행 함수다. GROUP BY 절이 있으면 그룹마다 1행, 없으면 테이블 전체를 하나의 그룹으로 보아 1행을 돌려준다. SELECT, HAVING, ORDER BY 절에 쓸 수 있고 **WHERE 절에는 쓸 수 없다**.\n\n```sql\n집계함수명([DISTINCT | ALL] 칼럼이나 표현식)   -- ALL이 기본값\n```\n\n| 함수 | 결과 | NULL 처리 |\n|---|---|---|\n| COUNT(*) | 전체 행 수 | NULL인 행도 센다 |\n| COUNT(칼럼) | 칼럼 값이 NULL이 아닌 행 수 | NULL 제외 |\n| COUNT(DISTINCT 칼럼) | NULL을 뺀 서로 다른 값의 개수 | NULL 제외 |\n| SUM(칼럼) | 합계 | NULL 제외 |\n| AVG(칼럼) | 평균 (NULL이 아닌 값의 합 ÷ NULL이 아닌 건수) | NULL 제외 |\n| MAX / MIN(칼럼) | 최댓값 / 최솟값 (문자·날짜에도 사용 가능) | NULL 제외 |\n\n- COUNT(*)를 뺀 **모든 집계 함수는 NULL을 무시하고 계산한다.**\n- 대상 값이 모두 NULL이거나 대상 행이 없으면 SUM, AVG, MAX, MIN은 NULL, COUNT는 0이다.\n\n### 행 단위 계산과 집계의 순서\n\n| 식 | A, B 값이 (10, NULL), (20, 5), (NULL, 15)일 때 |\n|---|---|\n| SUM(A) + SUM(B) | 각 칼럼을 따로 합한 뒤 더함: 30 + 20 = 50 |\n| SUM(A + B) | 행마다 A + B를 먼저 계산하면 NULL, 25, NULL이 되고, NULL을 뺀 합은 25 |\n\n행 단위 계산에서 NULL이 생기면 그 행이 통째로 빠지므로 결과가 달라진다.\n\n## GROUP BY 절\n\n```sql\nSELECT DEPTNO, COUNT(*), AVG(SAL)\nFROM EMP\nGROUP BY DEPTNO;\n```\n\nGROUP BY 절은 지정한 칼럼 값이 같은 행끼리 묶어 그룹마다 요약 정보 1행을 만든다.\n\n```fig GROUP BY DEPTNO 가 DEPTNO 값이 같은 행끼리 묶고 그룹마다 1행으로 요약하는 과정 (값은 예시)\n<svg viewBox=\"0 0 400 254\">\n  <text class=\"t-sm t-b\" x=\"54\" y=\"12\">EMP 6행</text>\n  <text class=\"t-sm t-b\" x=\"176\" y=\"12\">DEPTNO별로 묶기</text>\n  <text class=\"t-sm t-b\" x=\"319\" y=\"12\">그룹마다 1행</text>\n  <rect class=\"f-paper\" x=\"8\" y=\"24\" width=\"54\" height=\"24\"/>\n  <text class=\"t-sm\" x=\"35\" y=\"36\">DEPTNO</text>\n  <rect class=\"f-paper\" x=\"62\" y=\"24\" width=\"40\" height=\"24\"/>\n  <text class=\"t-sm\" x=\"82\" y=\"36\">SAL</text>\n  <rect class=\"f-ok\" x=\"8\" y=\"48\" width=\"54\" height=\"24\"/>\n  <text x=\"35\" y=\"60\">20</text>\n  <rect x=\"62\" y=\"48\" width=\"40\" height=\"24\"/>\n  <text x=\"82\" y=\"60\">200</text>\n  <rect class=\"f-blue\" x=\"8\" y=\"72\" width=\"54\" height=\"24\"/>\n  <text x=\"35\" y=\"84\">10</text>\n  <rect x=\"62\" y=\"72\" width=\"40\" height=\"24\"/>\n  <text x=\"82\" y=\"84\">300</text>\n  <rect class=\"f-soft\" x=\"8\" y=\"96\" width=\"54\" height=\"24\"/>\n  <text class=\"t-sm t-pencil\" x=\"35\" y=\"108\">NULL</text>\n  <rect x=\"62\" y=\"96\" width=\"40\" height=\"24\"/>\n  <text x=\"82\" y=\"108\">600</text>\n  <rect class=\"f-blue\" x=\"8\" y=\"120\" width=\"54\" height=\"24\"/>\n  <text x=\"35\" y=\"132\">10</text>\n  <rect x=\"62\" y=\"120\" width=\"40\" height=\"24\"/>\n  <text x=\"82\" y=\"132\">500</text>\n  <rect class=\"f-mark\" x=\"8\" y=\"144\" width=\"54\" height=\"24\"/>\n  <text x=\"35\" y=\"156\">30</text>\n  <rect x=\"62\" y=\"144\" width=\"40\" height=\"24\"/>\n  <text x=\"82\" y=\"156\">400</text>\n  <rect class=\"f-ok\" x=\"8\" y=\"168\" width=\"54\" height=\"24\"/>\n  <text x=\"35\" y=\"180\">20</text>\n  <rect x=\"62\" y=\"168\" width=\"40\" height=\"24\"/>\n  <text class=\"t-sm t-pencil\" x=\"82\" y=\"180\">NULL</text>\n  <line x1=\"106\" y1=\"120\" x2=\"124\" y2=\"120\" marker-end=\"url(#bb-ar)\"/>\n  <rect class=\"f-paper\" x=\"129\" y=\"24\" width=\"54\" height=\"24\"/>\n  <text class=\"t-sm\" x=\"156\" y=\"36\">DEPTNO</text>\n  <rect class=\"f-paper\" x=\"183\" y=\"24\" width=\"40\" height=\"24\"/>\n  <text class=\"t-sm\" x=\"203\" y=\"36\">SAL</text>\n  <rect class=\"f-paper\" x=\"250\" y=\"24\" width=\"54\" height=\"24\"/>\n  <text class=\"t-sm\" x=\"277\" y=\"36\">DEPTNO</text>\n  <rect class=\"f-paper\" x=\"304\" y=\"24\" width=\"46\" height=\"24\"/>\n  <text class=\"t-sm\" x=\"327\" y=\"36\">COUNT</text>\n  <rect class=\"f-paper\" x=\"350\" y=\"24\" width=\"40\" height=\"24\"/>\n  <text class=\"t-sm\" x=\"370\" y=\"36\">AVG</text>\n  <rect class=\"f-blue\" x=\"129\" y=\"48\" width=\"54\" height=\"24\"/>\n  <text x=\"156\" y=\"60\">10</text>\n  <rect x=\"183\" y=\"48\" width=\"40\" height=\"24\"/>\n  <text x=\"203\" y=\"60\">300</text>\n  <rect class=\"f-blue\" x=\"129\" y=\"72\" width=\"54\" height=\"24\"/>\n  <text x=\"156\" y=\"84\">10</text>\n  <rect x=\"183\" y=\"72\" width=\"40\" height=\"24\"/>\n  <text x=\"203\" y=\"84\">500</text>\n  <line x1=\"223\" y1=\"72\" x2=\"250\" y2=\"72\" marker-end=\"url(#bb-ar)\"/>\n  <rect class=\"f-blue\" x=\"250\" y=\"60\" width=\"54\" height=\"24\"/>\n  <text x=\"277\" y=\"72\">10</text>\n  <rect x=\"304\" y=\"60\" width=\"46\" height=\"24\"/>\n  <text x=\"327\" y=\"72\">2</text>\n  <rect x=\"350\" y=\"60\" width=\"40\" height=\"24\"/>\n  <text x=\"370\" y=\"72\">400</text>\n  <rect class=\"f-ok\" x=\"129\" y=\"102\" width=\"54\" height=\"24\"/>\n  <text x=\"156\" y=\"114\">20</text>\n  <rect x=\"183\" y=\"102\" width=\"40\" height=\"24\"/>\n  <text x=\"203\" y=\"114\">200</text>\n  <rect class=\"f-ok\" x=\"129\" y=\"126\" width=\"54\" height=\"24\"/>\n  <text x=\"156\" y=\"138\">20</text>\n  <rect x=\"183\" y=\"126\" width=\"40\" height=\"24\"/>\n  <text class=\"t-sm t-pencil\" x=\"203\" y=\"138\">NULL</text>\n  <line x1=\"223\" y1=\"126\" x2=\"250\" y2=\"126\" marker-end=\"url(#bb-ar)\"/>\n  <rect class=\"f-ok\" x=\"250\" y=\"114\" width=\"54\" height=\"24\"/>\n  <text x=\"277\" y=\"126\">20</text>\n  <rect x=\"304\" y=\"114\" width=\"46\" height=\"24\"/>\n  <text x=\"327\" y=\"126\">2</text>\n  <rect x=\"350\" y=\"114\" width=\"40\" height=\"24\"/>\n  <text x=\"370\" y=\"126\">200</text>\n  <rect class=\"f-mark\" x=\"129\" y=\"156\" width=\"54\" height=\"24\"/>\n  <text x=\"156\" y=\"168\">30</text>\n  <rect x=\"183\" y=\"156\" width=\"40\" height=\"24\"/>\n  <text x=\"203\" y=\"168\">400</text>\n  <line x1=\"223\" y1=\"168\" x2=\"250\" y2=\"168\" marker-end=\"url(#bb-ar)\"/>\n  <rect class=\"f-mark\" x=\"250\" y=\"156\" width=\"54\" height=\"24\"/>\n  <text x=\"277\" y=\"168\">30</text>\n  <rect x=\"304\" y=\"156\" width=\"46\" height=\"24\"/>\n  <text x=\"327\" y=\"168\">1</text>\n  <rect x=\"350\" y=\"156\" width=\"40\" height=\"24\"/>\n  <text x=\"370\" y=\"168\">400</text>\n  <rect class=\"f-soft\" x=\"129\" y=\"186\" width=\"54\" height=\"24\"/>\n  <text class=\"t-sm t-pencil\" x=\"156\" y=\"198\">NULL</text>\n  <rect x=\"183\" y=\"186\" width=\"40\" height=\"24\"/>\n  <text x=\"203\" y=\"198\">600</text>\n  <line x1=\"223\" y1=\"198\" x2=\"250\" y2=\"198\" marker-end=\"url(#bb-ar)\"/>\n  <rect class=\"f-soft\" x=\"250\" y=\"186\" width=\"54\" height=\"24\"/>\n  <text class=\"t-sm t-pencil\" x=\"277\" y=\"198\">NULL</text>\n  <rect x=\"304\" y=\"186\" width=\"46\" height=\"24\"/>\n  <text x=\"327\" y=\"198\">1</text>\n  <rect x=\"350\" y=\"186\" width=\"40\" height=\"24\"/>\n  <text x=\"370\" y=\"198\">600</text>\n  <text class=\"t-l t-sm t-pencil\" x=\"8\" y=\"226\">COUNT = COUNT(*), AVG = AVG(SAL)</text>\n  <text class=\"t-l t-sm\" x=\"8\" y=\"244\">20번: COUNT 2, AVG는 NULL을 뺀 200</text>\n</svg>\n```\n\n### 규칙\n\n1. **SELECT 절에는 GROUP BY에 쓴 칼럼(또는 식)과 집계 함수만 올 수 있다.** GROUP BY에 없는 일반 칼럼(예: ENAME)을 SELECT에 쓰면 오류다(ORA-00979: not a GROUP BY expression). 그룹 하나에 ENAME이 여러 개라 무엇을 보여줄지 정할 수 없기 때문이다.\n2. GROUP BY에 쓴 칼럼이 SELECT 절에 반드시 나올 필요는 없다.\n3. **GROUP BY 절에는 SELECT 절의 ALIAS를 쓸 수 없다.** GROUP BY가 SELECT보다 먼저 처리되기 때문이다. (Oracle 19c까지의 규칙이며, 시험은 이 규칙으로 출제한다. Oracle 23ai부터는 ALIAS를 허용하는 기능이 추가되었다.)\n4. GROUP BY 칼럼 값이 NULL인 행들은 **하나의 그룹**으로 묶인다.\n5. GROUP BY는 결과의 정렬 순서를 보장하지 않는다. 정렬이 필요하면 ORDER BY를 쓴다.\n6. 집계 함수 조건으로 그룹을 거르려면 WHERE가 아니라 HAVING을 쓴다.\n\n### GROUP BY 유무에 따른 차이 (대상 행이 없을 때)\n\n```sql\nSELECT COUNT(*), SUM(SAL) FROM EMP WHERE DEPTNO = 99;\n-- 1행: 0, NULL  (GROUP BY가 없으면 전체를 한 그룹으로 보고 1행을 반환)\n\nSELECT DEPTNO, COUNT(*) FROM EMP WHERE DEPTNO = 99 GROUP BY DEPTNO;\n-- 0행  (만들어진 그룹이 없으므로 출력할 행도 없음)\n```\n\n## DISTINCT 집계\n\n`COUNT(DISTINCT DEPTNO)` 는 중복을 없앤 뒤 센다. 부서번호가 10, 10, 20, 20, 30, NULL이면 결과는 3이다(NULL 제외, 10·20·30).\n\n> 정리: COUNT(*)만 NULL 포함. SELECT에는 GROUP BY 칼럼과 집계 함수만. GROUP BY에 ALIAS 불가.",
   "keyPoints": [
    "COUNT(*)는 NULL 행도 세고, 나머지 집계 함수는 NULL을 제외하고 계산한다",
    "집계 함수는 WHERE 절에 쓸 수 없다 (그룹 조건은 HAVING)",
    "GROUP BY를 쓰면 SELECT 절에는 GROUP BY 칼럼과 집계 함수만 올 수 있다",
    "GROUP BY 절에는 SELECT 절의 ALIAS를 쓸 수 없다 (Oracle 19c까지의 전통 규칙)",
    "GROUP BY 칼럼의 NULL 값들은 하나의 그룹이 된다",
    "SUM(A) + SUM(B)와 SUM(A + B)는 NULL이 있으면 결과가 다를 수 있다"
   ],
   "sources": [
    {
     "title": "Oracle Database 19c SQL Language Reference - SELECT (group_by_clause, select list restrictions)",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/SELECT.html"
    },
    {
     "title": "Oracle Database 19c SQL Language Reference - Nulls",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Nulls.html"
    },
    {
     "title": "ORACLE-BASE - GROUP BY and HAVING Clause Using Column Alias or Column Position in Oracle Database 23ai",
     "url": "https://oracle-base.com/articles/23c/group-by-and-having-clause-using-column-alias-or-column-position-23c"
    }
   ]
  },
  {
   "id": "sq2-u01-c10",
   "summary": "HAVING 절은 GROUP BY로 만든 그룹을 거르는 절이며, 개별 행을 거르는 WHERE 절과 처리 시점이 다르다. SELECT 문의 논리적 처리 순서(FROM-WHERE-GROUP BY-HAVING-SELECT-ORDER BY)와 그에 따른 ALIAS 사용 가능 위치가 자주 출제된다.",
   "body": "## HAVING 절\n\nHAVING 절은 GROUP BY로 만든 그룹 가운데 **조건이 참인 그룹만** 남긴다. 그룹 단위 조건이므로 집계 함수를 쓸 수 있다.\n\n```sql\nSELECT DEPTNO, SUM(SAL)\nFROM EMP\nWHERE SAL >= 1000          -- 1) 개별 행을 먼저 거른다\nGROUP BY DEPTNO            -- 2) 남은 행으로 그룹을 만든다\nHAVING COUNT(*) >= 2;      -- 3) 그룹을 거른다\n```\n\n## WHERE 절과 HAVING 절의 차이\n\n| 구분 | WHERE 절 | HAVING 절 |\n|---|---|---|\n| 거르는 대상 | 개별 행 | GROUP BY로 만든 그룹 |\n| 처리 시점 | GROUP BY 전 | GROUP BY 후 |\n| 집계 함수 사용 | 불가 (오류) | 가능 |\n| 쓸 수 있는 칼럼 | 테이블의 모든 칼럼 | GROUP BY 칼럼과 집계 함수 |\n\n- `WHERE SUM(SAL) > 5000` 은 오류다. 집계 결과로 거르려면 `HAVING SUM(SAL) > 5000` 으로 쓴다.\n- HAVING에는 SELECT 절에 없는 집계 함수도 쓸 수 있다. `SELECT DEPTNO, SUM(SAL) ... HAVING MAX(SAL) > 3000` 은 정상이다.\n- GROUP BY 칼럼에 대한 조건(예: `DEPTNO = 10`)은 WHERE에 써도 HAVING에 써도 결과가 같다. 이때는 WHERE에 쓰는 편이 그룹으로 묶을 행 수가 줄어 효율적이다.\n- **GROUP BY 없이 HAVING만 쓰면** 테이블 전체를 하나의 그룹으로 본다. `SELECT COUNT(*) FROM EMP HAVING COUNT(*) > 10` 은 전체 행이 10개 이하이면 결과가 0행(공집합)이다.\n\n## SELECT 문의 실행 순서\n\n작성 순서와 실제(논리적) 처리 순서가 다르다.\n\n| 작성 순서 | 처리 순서 | 하는 일 |\n|---|---|---|\n| 1. SELECT | 5 | 출력할 칼럼·식 계산, ALIAS 부여 |\n| 2. FROM | 1 | 대상 테이블 읽기 |\n| 3. WHERE | 2 | 개별 행 거르기 |\n| 4. GROUP BY | 3 | 그룹 만들기 |\n| 5. HAVING | 4 | 그룹 거르기 |\n| 6. ORDER BY | 6 | 정렬 |\n\n처리 순서는 **FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY** 이다.\n\n```fig 작성 순서와 처리 순서: SELECT 는 다섯 번째로 처리되므로 SELECT 절의 ALIAS 는 ORDER BY 에서만 쓸 수 있다 (19c 기준)\n<svg viewBox=\"0 0 400 274\">\n  <text class=\"t-b\" x=\"60\" y=\"14\">작성 순서</text>\n  <text class=\"t-b\" x=\"220\" y=\"14\">처리 순서</text>\n  <rect class=\"f-blue\" x=\"10\" y=\"32\" width=\"100\" height=\"28\"/><text x=\"60\" y=\"46\">SELECT</text>\n  <rect class=\"f-soft\" x=\"10\" y=\"72\" width=\"100\" height=\"28\"/><text x=\"60\" y=\"86\">FROM</text>\n  <rect class=\"f-soft\" x=\"10\" y=\"112\" width=\"100\" height=\"28\"/><text x=\"60\" y=\"126\">WHERE</text>\n  <rect class=\"f-soft\" x=\"10\" y=\"152\" width=\"100\" height=\"28\"/><text x=\"60\" y=\"166\">GROUP BY</text>\n  <rect class=\"f-soft\" x=\"10\" y=\"192\" width=\"100\" height=\"28\"/><text x=\"60\" y=\"206\">HAVING</text>\n  <rect class=\"f-soft\" x=\"10\" y=\"232\" width=\"100\" height=\"28\"/><text x=\"60\" y=\"246\">ORDER BY</text>\n  <line class=\"s-pencil\" x1=\"110\" y1=\"86\" x2=\"170\" y2=\"46\"/>\n  <line class=\"s-pencil\" x1=\"110\" y1=\"126\" x2=\"170\" y2=\"86\"/>\n  <line class=\"s-pencil\" x1=\"110\" y1=\"166\" x2=\"170\" y2=\"126\"/>\n  <line class=\"s-pencil\" x1=\"110\" y1=\"206\" x2=\"170\" y2=\"166\"/>\n  <line class=\"s-pencil\" x1=\"110\" y1=\"246\" x2=\"170\" y2=\"246\"/>\n  <line class=\"s-blue w2\" x1=\"110\" y1=\"46\" x2=\"170\" y2=\"206\"/>\n  <rect class=\"f-soft\" x=\"170\" y=\"32\" width=\"100\" height=\"28\"/><text x=\"220\" y=\"46\">① FROM</text>\n  <rect class=\"f-soft\" x=\"170\" y=\"72\" width=\"100\" height=\"28\"/><text x=\"220\" y=\"86\">② WHERE</text>\n  <rect class=\"f-soft\" x=\"170\" y=\"112\" width=\"100\" height=\"28\"/><text x=\"220\" y=\"126\">③ GROUP BY</text>\n  <rect class=\"f-soft\" x=\"170\" y=\"152\" width=\"100\" height=\"28\"/><text x=\"220\" y=\"166\">④ HAVING</text>\n  <rect class=\"f-blue\" x=\"170\" y=\"192\" width=\"100\" height=\"28\"/><text x=\"220\" y=\"206\">⑤ SELECT</text>\n  <rect class=\"f-soft\" x=\"170\" y=\"232\" width=\"100\" height=\"28\"/><text x=\"220\" y=\"246\">⑥ ORDER BY</text>\n  <line class=\"s-pencil\" x1=\"282\" y1=\"34\" x2=\"282\" y2=\"178\"/>\n  <line class=\"s-pencil\" x1=\"278\" y1=\"34\" x2=\"282\" y2=\"34\"/>\n  <line class=\"s-pencil\" x1=\"278\" y1=\"178\" x2=\"282\" y2=\"178\"/>\n  <text class=\"t-l t-sm t-pencil\" x=\"290\" y=\"90\">SELECT 절의</text>\n  <text class=\"t-l t-sm t-pencil\" x=\"290\" y=\"106\">ALIAS 사용 불가</text>\n  <text class=\"t-l t-sm t-pencil\" x=\"290\" y=\"122\">(아직 없음)</text>\n  <text class=\"t-l t-sm\" x=\"290\" y=\"206\">ALIAS 부여</text>\n  <text class=\"t-l t-sm t-blue t-b\" x=\"290\" y=\"246\">ALIAS 사용 가능</text>\n</svg>\n```\n\n## 실행 순서로 이해하는 규칙\n\n- **SELECT 절의 ALIAS는 ORDER BY 절에서만 쓸 수 있다.** ALIAS는 5번째(SELECT)에서 만들어지므로, 그보다 먼저 처리되는 WHERE, GROUP BY, HAVING에서는 아직 존재하지 않는다. (Oracle 19c까지의 규칙이며 시험은 이 기준이다. Oracle 23ai부터는 GROUP BY와 HAVING에서 ALIAS를 허용한다.)\n- WHERE는 GROUP BY보다 먼저 처리되므로 집계 함수를 쓸 수 없다.\n- ORDER BY는 가장 마지막이라 SELECT 절의 ALIAS와 칼럼 순서 번호를 쓸 수 있다.\n\n```sql\nSELECT DEPTNO, SUM(SAL) AS TOT\nFROM EMP\nGROUP BY DEPTNO\nHAVING SUM(SAL) > 5000     -- HAVING TOT > 5000 은 불가 (19c 기준)\nORDER BY TOT DESC;         -- ORDER BY에서는 ALIAS 가능\n```\n\n> 암기: \"프웨그해셀오\" (FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY). ALIAS는 셀 다음인 오(ORDER BY)에서만.",
   "keyPoints": [
    "WHERE는 그룹핑 전 개별 행을, HAVING은 그룹핑 후 그룹을 거른다",
    "집계 함수는 WHERE 절에 쓸 수 없고 HAVING 절에는 쓸 수 있다",
    "HAVING에는 SELECT 절에 없는 집계 함수도 쓸 수 있다",
    "GROUP BY 없이 HAVING을 쓰면 전체가 한 그룹이 되며, 조건이 거짓이면 결과는 0행이다",
    "처리 순서: FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY",
    "SELECT 절의 ALIAS는 ORDER BY 절에서만 쓸 수 있다 (Oracle 19c 기준)"
   ],
   "sources": [
    {
     "title": "Oracle Database 19c SQL Language Reference - SELECT (HAVING, c_alias)",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/SELECT.html"
    },
    {
     "title": "ORACLE-BASE - GROUP BY and HAVING Clause Using Column Alias or Column Position in Oracle Database 23ai",
     "url": "https://oracle-base.com/articles/23c/group-by-and-having-clause-using-column-alias-or-column-position-23c"
    }
   ]
  },
  {
   "id": "sq2-u01-c11",
   "summary": "ORDER BY 절은 결과를 정렬하며 칼럼명·ALIAS·SELECT 목록 순서 번호를 쓸 수 있다. Oracle은 NULL을 가장 큰 값으로, SQL Server는 가장 작은 값으로 보아 정렬 위치가 달라지는 점과 GROUP BY·DISTINCT와 함께 쓸 때의 제약이 자주 출제된다.",
   "body": "## ORDER BY 절\n\nORDER BY 절은 조회 결과를 지정한 기준으로 정렬한다. SELECT 문의 맨 마지막에 쓰고, 처리 순서도 가장 마지막이다.\n\n```sql\nSELECT 칼럼, ...\nFROM 테이블\n[WHERE ...] [GROUP BY ...] [HAVING ...]\nORDER BY 기준1 [ASC | DESC] [NULLS FIRST | NULLS LAST], 기준2 [ASC | DESC], ...;\n```\n\n- **ASC**: 오름차순(작은 값 → 큰 값). **기본값**이라 생략하면 ASC다.\n- **DESC**: 내림차순(큰 값 → 작은 값).\n- 정렬 방향은 기준마다 따로 지정한다. `ORDER BY DEPTNO, SAL DESC` 는 DEPTNO 오름차순, SAL 내림차순이다.\n\n## 정렬 기준을 쓰는 방법\n\n| 방법 | 예 |\n|---|---|\n| 칼럼명 | ORDER BY SAL |\n| SELECT 절의 ALIAS | ORDER BY ANNUAL |\n| SELECT 목록의 순서 번호 (1부터) | ORDER BY 2 |\n| 식 | ORDER BY SAL * 12 |\n\n- 이름, ALIAS, 순서 번호를 섞어 쓸 수 있다: `ORDER BY 2 DESC, ENAME`\n- 순서 번호는 SELECT 목록의 칼럼 개수 안에서만 쓸 수 있다. 칼럼이 2개인데 `ORDER BY 3` 이면 오류다.\n- SELECT 절에 없는 칼럼으로도 정렬할 수 있다: `SELECT ENAME FROM EMP ORDER BY SAL` 은 정상이다.\n\n## 다중 칼럼 정렬\n\n첫 번째 기준으로 먼저 정렬하고, 첫 번째 기준 값이 같은 행끼리만 두 번째 기준으로 정렬한다.\n\n## NULL의 정렬 위치\n\n| DBMS | NULL을 어떻게 보는가 | ASC일 때 | DESC일 때 |\n|---|---|---|---|\n| Oracle | 가장 큰 값 | 맨 뒤 | 맨 앞 |\n| SQL Server | 가장 작은 값 | 맨 앞 | 맨 뒤 |\n\n- Oracle의 기본값은 ASC면 NULLS LAST, DESC면 NULLS FIRST다.\n- Oracle에서는 `NULLS FIRST`, `NULLS LAST` 를 붙여 NULL의 위치를 직접 정할 수 있다. `ORDER BY COMM DESC NULLS LAST` 는 내림차순이지만 NULL을 맨 뒤로 보낸다.\n\n## ORDER BY를 쓸 수 없는 경우\n\n- **DISTINCT를 쓴 경우**: SELECT 목록에 있는 칼럼으로만 정렬할 수 있다. `SELECT DISTINCT DEPTNO FROM EMP ORDER BY ENAME` 은 오류다.\n- **GROUP BY를 쓴 경우**: ORDER BY에는 GROUP BY에 쓴 칼럼(식), 집계 함수, 상수 등만 쓸 수 있다. 그룹으로 묶인 뒤에는 개별 행의 값이 없기 때문이다.\n\n```sql\nSELECT DEPTNO, SUM(SAL)\nFROM EMP\nGROUP BY DEPTNO\nORDER BY SUM(SAL) DESC;   -- 가능 (집계 함수)\n\n-- ORDER BY SAL;           -- 오류: SAL은 GROUP BY 칼럼도 집계 함수도 아님\n-- ORDER BY MAX(SAL);      -- 가능: SELECT에 없는 집계 함수도 쓸 수 있음\n```\n\n## 문자 정렬\n\n문자는 앞 글자부터 문자 코드 순으로 정렬한다. 그래서 문자 칼럼에 '10', '9', '100'이 있으면 오름차순 결과는 '10', '100', '9' 순이다.\n\n> 암기: Oracle은 NULL이 가장 크다 → ASC 맨 뒤, DESC 맨 앞. SQL Server는 반대.",
   "keyPoints": [
    "ASC가 기본값이고, 정렬 방향은 기준 칼럼마다 따로 지정한다",
    "칼럼명, ALIAS, SELECT 목록 순서 번호를 섞어 쓸 수 있다 (번호가 칼럼 수를 넘으면 오류)",
    "Oracle은 NULL을 가장 큰 값으로 본다: ASC면 맨 뒤, DESC면 맨 앞",
    "SQL Server는 NULL을 가장 작은 값으로 본다: ASC면 맨 앞",
    "Oracle은 NULLS FIRST / NULLS LAST로 NULL 위치를 지정할 수 있다",
    "GROUP BY를 쓰면 ORDER BY에는 GROUP BY 칼럼과 집계 함수만, DISTINCT를 쓰면 SELECT 목록의 칼럼만 쓸 수 있다"
   ],
   "sources": [
    {
     "title": "Oracle Database 19c SQL Language Reference - SELECT (order_by_clause)",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/SELECT.html"
    },
    {
     "title": "Microsoft Learn - ORDER BY Clause (Transact-SQL)",
     "url": "https://learn.microsoft.com/en-us/sql/t-sql/queries/select-order-by-clause-transact-sql"
    }
   ]
  },
  {
   "id": "sq2-u01-c12",
   "summary": "조인은 여러 테이블을 공통 값으로 연결해 조회하는 것이며, EQUI JOIN은 등호(=) 조인 조건으로 값이 같은 행끼리 잇는다. 조인 결과 행 계산, 테이블 ALIAS 사용 규칙, N개 테이블 조인에 필요한 조건 수, 카티션 곱이 자주 출제된다.",
   "body": "## 조인(JOIN)이란\n\n조인은 두 개 이상의 테이블을 연결해 데이터를 함께 조회하는 것이다. 정규화로 나뉜 테이블(예: 사원과 부서)을 공통 칼럼 값으로 다시 이어 붙인다. 보통 PK와 FK 관계에 있는 칼럼으로 조인하지만, **PK·FK 관계가 없어도 값이 서로 연관되어 있으면 조인할 수 있다.**\n\n## EQUI JOIN (등가 조인)\n\n조인 조건에 **등호(=)** 를 쓰는 조인이다. 두 테이블에서 조인 칼럼 값이 같은 행끼리 연결한다. Oracle의 전통적인 방식은 FROM 절에 테이블을 나열하고 WHERE 절에 조인 조건을 쓴다.\n\n```sql\nSELECT E.ENAME, D.DNAME\nFROM EMP E, DEPT D\nWHERE E.DEPTNO = D.DEPTNO          -- 조인 조건\n  AND D.LOC = 'SEOUL';             -- 일반 조건은 AND로 덧붙인다\n```\n\n```\n[EMP]                          [DEPT]\nENAME | DEPTNO                 DEPTNO | DNAME\n------+-------                 -------+------\nKIM   | 10                     10     | SALES\nLEE   | 20                     20     | DEV\nCHOI  | NULL                   30     | HR\n\nEQUI JOIN 결과: (KIM, SALES), (LEE, DEV)\n```\n\n```fig EQUI JOIN 은 DEPTNO 값이 같은 행끼리만 이어 주므로, 짝이 없는 CHOI 와 HR 은 결과에서 빠진다\n<svg viewBox=\"0 0 400 264\">\n  <text class=\"t-b\" x=\"74\" y=\"12\">EMP</text>\n  <text class=\"t-b\" x=\"326\" y=\"12\">DEPT</text>\n  <text class=\"t-sm t-pencil\" x=\"200\" y=\"12\">E.DEPTNO = D.DEPTNO</text>\n  <rect class=\"f-soft\" x=\"8\" y=\"26\" width=\"62\" height=\"24\"/>\n  <text class=\"t-sm\" x=\"39\" y=\"38\">ENAME</text>\n  <rect class=\"f-soft\" x=\"70\" y=\"26\" width=\"70\" height=\"24\"/>\n  <text class=\"t-sm\" x=\"105\" y=\"38\">DEPTNO</text>\n  <rect class=\"f-soft\" x=\"262\" y=\"26\" width=\"62\" height=\"24\"/>\n  <text class=\"t-sm\" x=\"293\" y=\"38\">DEPTNO</text>\n  <rect class=\"f-soft\" x=\"324\" y=\"26\" width=\"68\" height=\"24\"/>\n  <text class=\"t-sm\" x=\"358\" y=\"38\">DNAME</text>\n  <rect x=\"8\" y=\"50\" width=\"62\" height=\"28\"/>\n  <text x=\"39\" y=\"64\">KIM</text>\n  <rect class=\"f-blue\" x=\"70\" y=\"50\" width=\"70\" height=\"28\"/>\n  <text x=\"105\" y=\"64\">10</text>\n  <rect x=\"8\" y=\"78\" width=\"62\" height=\"28\"/>\n  <text x=\"39\" y=\"92\">LEE</text>\n  <rect class=\"f-ok\" x=\"70\" y=\"78\" width=\"70\" height=\"28\"/>\n  <text x=\"105\" y=\"92\">20</text>\n  <rect x=\"8\" y=\"106\" width=\"62\" height=\"28\"/>\n  <text class=\"t-pencil\" x=\"39\" y=\"120\">CHOI</text>\n  <rect x=\"70\" y=\"106\" width=\"70\" height=\"28\"/>\n  <text class=\"t-sm t-pencil\" x=\"105\" y=\"120\">NULL</text>\n  <rect class=\"f-blue\" x=\"262\" y=\"50\" width=\"62\" height=\"28\"/>\n  <text x=\"293\" y=\"64\">10</text>\n  <rect x=\"324\" y=\"50\" width=\"68\" height=\"28\"/>\n  <text x=\"358\" y=\"64\">SALES</text>\n  <rect class=\"f-ok\" x=\"262\" y=\"78\" width=\"62\" height=\"28\"/>\n  <text x=\"293\" y=\"92\">20</text>\n  <rect x=\"324\" y=\"78\" width=\"68\" height=\"28\"/>\n  <text x=\"358\" y=\"92\">DEV</text>\n  <rect x=\"262\" y=\"106\" width=\"62\" height=\"28\"/>\n  <text class=\"t-pencil\" x=\"293\" y=\"120\">30</text>\n  <rect x=\"324\" y=\"106\" width=\"68\" height=\"28\"/>\n  <text class=\"t-pencil\" x=\"358\" y=\"120\">HR</text>\n  <line class=\"s-blue w2\" x1=\"140\" y1=\"64\" x2=\"262\" y2=\"64\"/>\n  <line class=\"s-ok w2\" x1=\"140\" y1=\"92\" x2=\"262\" y2=\"92\"/>\n  <text class=\"t-sm t-pencil\" x=\"201\" y=\"120\">짝 없음</text>\n  <line x1=\"200\" y1=\"134\" x2=\"200\" y2=\"168\" marker-end=\"url(#bb-ar)\"/>\n  <text class=\"t-l t-sm\" x=\"210\" y=\"150\">짝이 된 행만</text>\n  <text class=\"t-r t-b\" x=\"130\" y=\"190\">결과 2행</text>\n  <rect class=\"f-soft\" x=\"140\" y=\"178\" width=\"62\" height=\"24\"/>\n  <text class=\"t-sm\" x=\"171\" y=\"190\">ENAME</text>\n  <rect class=\"f-soft\" x=\"202\" y=\"178\" width=\"68\" height=\"24\"/>\n  <text class=\"t-sm\" x=\"236\" y=\"190\">DNAME</text>\n  <rect class=\"f-blue\" x=\"140\" y=\"202\" width=\"62\" height=\"26\"/>\n  <text x=\"171\" y=\"215\">KIM</text>\n  <rect class=\"f-blue\" x=\"202\" y=\"202\" width=\"68\" height=\"26\"/>\n  <text x=\"236\" y=\"215\">SALES</text>\n  <rect class=\"f-ok\" x=\"140\" y=\"228\" width=\"62\" height=\"26\"/>\n  <text x=\"171\" y=\"241\">LEE</text>\n  <rect class=\"f-ok\" x=\"202\" y=\"228\" width=\"68\" height=\"26\"/>\n  <text x=\"236\" y=\"241\">DEV</text>\n</svg>\n```\n\n- 조인 칼럼 값이 상대 테이블에 없는 행은 결과에서 빠진다. 위에서 DEPTNO가 NULL인 CHOI, 사원이 없는 30번 HR은 나오지 않는다. 이런 행까지 보려면 OUTER JOIN을 쓴다.\n- 같은 조인을 ANSI 표준 문법으로 `FROM EMP E INNER JOIN DEPT D ON E.DEPTNO = D.DEPTNO` 처럼 쓸 수도 있다.\n\n## 칼럼 이름과 테이블 ALIAS 규칙\n\n- 두 테이블에 같은 이름의 칼럼(예: DEPTNO)이 있으면 반드시 `E.DEPTNO` 처럼 테이블명이나 ALIAS를 붙여야 한다. 붙이지 않으면 어느 테이블 칼럼인지 모호하다는 오류(ORA-00918: column ambiguously defined)가 난다.\n- 한쪽 테이블에만 있는 칼럼은 접두사를 생략해도 되지만, 읽기 쉽게 붙이는 것이 좋다.\n- 테이블 ALIAS는 FROM 절의 테이블명 뒤에 공백을 두고 쓴다. **Oracle은 테이블 ALIAS 앞에 AS를 쓸 수 없다.** (`FROM EMP AS E` 는 Oracle에서 오류, SQL Server에서는 허용. 칼럼 ALIAS의 AS는 두 DBMS 모두 허용.)\n- **테이블에 ALIAS를 지정하면 그 SQL 안에서는 테이블명 대신 ALIAS만 써야 한다.** `FROM EMP E` 라고 해 놓고 SELECT 절에 `EMP.ENAME` 이라고 쓰면 오류다.\n\n## 조인 조건의 개수\n\n- N개의 테이블을 조인하려면 **최소 N-1개의 조인 조건**이 필요하다. 테이블 3개면 조인 조건 2개, 4개면 3개다.\n- 조인 조건을 빠뜨리면 한 테이블의 모든 행이 다른 테이블의 모든 행과 연결되는 **카티션 곱(Cartesian Product)** 이 생긴다. 행 수는 두 테이블 행 수의 곱이다. 5행과 3행 테이블이면 15행이 나온다.\n\n> 정리: EQUI JOIN은 = 조건, 짝이 없는 행은 빠짐. 같은 이름 칼럼은 ALIAS 필수. Oracle 테이블 ALIAS에는 AS 불가. N개 테이블 → 조인 조건 N-1개.",
   "keyPoints": [
    "EQUI JOIN은 조인 조건에 =를 쓰며, 상대 테이블에 짝이 없는 행은 결과에서 빠진다",
    "PK·FK 관계가 없어도 값이 연관되면 조인할 수 있다",
    "두 테이블에 같은 이름의 칼럼은 테이블명이나 ALIAS를 붙여야 한다 (없으면 모호성 오류)",
    "테이블 ALIAS를 지정하면 그 SQL에서는 ALIAS만 써야 하며, Oracle은 테이블 ALIAS에 AS를 쓸 수 없다",
    "N개 테이블 조인에는 최소 N-1개의 조인 조건이 필요하다",
    "조인 조건이 없으면 카티션 곱이 생겨 행 수가 두 테이블 행 수의 곱이 된다"
   ],
   "sources": [
    {
     "title": "Oracle Database 19c SQL Language Reference - Joins",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Joins.html"
    },
    {
     "title": "Oracle Database 19c SQL Language Reference - SELECT (t_alias)",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/SELECT.html"
    }
   ]
  },
  {
   "id": "sq2-u01-c13",
   "summary": "Non-EQUI JOIN은 BETWEEN이나 부등호로 범위를 비교해 테이블을 연결하고, 3개 이상 테이블은 조인 조건을 AND로 이어 조인한다. Oracle 전용 OUTER JOIN 표기 (+)는 NULL로 채워질 쪽에 붙인다는 점과 상수 조건에 (+)를 빠뜨렸을 때의 결과가 출제된다.",
   "body": "## Non-EQUI JOIN (비등가 조인)\n\n조인 조건에 등호(=)가 아닌 **BETWEEN, >, >=, <, <=** 같은 연산자를 쓰는 조인이다. 두 테이블의 칼럼 값이 정확히 같지 않고, 한쪽 값이 다른 쪽의 범위 안에 드는지로 연결할 때 쓴다.\n\n대표 예는 급여 등급 테이블이다.\n\n```\n[SALGRADE]\nGRADE | LOSAL | HISAL\n------+-------+------\n1     | 700   | 1200\n2     | 1201  | 1400\n3     | 1401  | 2000\n4     | 2001  | 3000\n5     | 3001  | 9999\n```\n\n```sql\nSELECT E.ENAME, E.SAL, S.GRADE\nFROM EMP E, SALGRADE S\nWHERE E.SAL BETWEEN S.LOSAL AND S.HISAL;\n-- SAL이 1250인 사원은 1201~1400 범위에 들어 GRADE 2와 연결된다\n```\n\n등급 범위가 서로 겹치지 않아야 사원 한 명이 등급 하나에만 연결된다.\n\n## 3개 이상 테이블 조인\n\n조인 조건을 AND로 이어 쓴다. 테이블이 N개면 조인 조건은 최소 N-1개다. EQUI 조건과 Non-EQUI 조건을 함께 쓸 수 있다.\n\n```sql\nSELECT E.ENAME, D.DNAME, S.GRADE\nFROM EMP E, DEPT D, SALGRADE S\nWHERE E.DEPTNO = D.DEPTNO                  -- EMP-DEPT 조인 (EQUI)\n  AND E.SAL BETWEEN S.LOSAL AND S.HISAL;   -- EMP-SALGRADE 조인 (Non-EQUI)\n```\n\n어느 한 조인 조건이라도 만족하지 못하는 사원(예: DEPTNO가 NULL)은 결과에서 빠진다.\n\n## Oracle의 OUTER JOIN 표기 (+)\n\nEQUI JOIN은 짝이 없는 행을 버린다. **OUTER JOIN** 은 짝이 없는 행도 남기고, 상대 테이블의 칼럼은 NULL로 채운다. Oracle은 WHERE 절의 조인 조건에 `(+)` 를 붙여 OUTER JOIN을 표시한다.\n\n**(+)는 데이터가 모자란 쪽, 즉 NULL로 채워질 쪽 테이블의 칼럼에 붙인다.** 결과에는 (+)가 붙지 않은 반대쪽 테이블의 행이 모두 나온다.\n\n| WHERE 조건 | 모든 행이 나오는 테이블 | ANSI 표준으로 쓰면 |\n|---|---|---|\n| E.DEPTNO = D.DEPTNO(+) | EMP (부서가 없는 사원도 출력) | EMP E LEFT OUTER JOIN DEPT D |\n| E.DEPTNO(+) = D.DEPTNO | DEPT (사원이 없는 부서도 출력) | EMP E RIGHT OUTER JOIN DEPT D |\n\n```sql\nSELECT D.DNAME, E.ENAME\nFROM EMP E, DEPT D\nWHERE E.DEPTNO(+) = D.DEPTNO;\n-- 사원이 없는 부서도 나오며, 그 행의 ENAME은 NULL\n```\n\n### (+) 사용 규칙과 주의점\n\n- (+)는 WHERE 절에서 칼럼에만 붙일 수 있다. 같은 쿼리 블록에서 ANSI의 JOIN 문법과 함께 쓸 수 없다.\n- 조인 조건이 여러 개이거나, NULL로 채워질 쪽 테이블에 상수 조건이 있으면 **그 조건에도 모두 (+)를 붙여야 한다.** 하나라도 빠뜨리면 오류 없이 일반 조인처럼 짝 있는 행만 남는다.\n\n```sql\n-- (가) SAL 조건에 (+)가 없음 → 사원 없는 부서가 걸러져 일반 조인과 같아진다\nWHERE E.DEPTNO(+) = D.DEPTNO AND E.SAL > 2000\n-- (나) SAL 조건에도 (+) → 모든 부서가 나오고, 2000 초과 사원만 연결된다\nWHERE E.DEPTNO(+) = D.DEPTNO AND E.SAL(+) > 2000\n```\n\n- (+)가 붙은 조건은 OR로 다른 조건과 묶을 수 없고, (+)가 붙은 칼럼을 IN으로 비교할 수 없다.\n- (+)를 조인 조건의 양쪽에 동시에 붙일 수 없으므로 FULL OUTER JOIN은 ANSI 문법(FULL OUTER JOIN)으로 쓴다.\n- Oracle은 (+) 대신 FROM 절의 ANSI OUTER JOIN 문법을 쓰도록 권장한다.\n\n> 암기: (+)는 \"모자란 쪽(NULL이 채워질 쪽)\"에 붙인다. 붙지 않은 쪽이 전부 나온다.",
   "keyPoints": [
    "Non-EQUI JOIN은 =가 아닌 BETWEEN, >, < 등으로 조인한다 (예: 급여 등급 테이블)",
    "3개 이상 테이블 조인은 조인 조건을 AND로 연결하며 최소 N-1개가 필요하다",
    "(+)는 데이터가 모자라 NULL로 채워질 쪽 칼럼에 붙이고, 반대쪽 테이블의 행이 모두 나온다",
    "E.DEPTNO = D.DEPTNO(+)는 EMP 기준 LEFT OUTER JOIN과 같다",
    "조인 조건이 여러 개거나 상대 테이블 상수 조건이 있으면 모두 (+)를 붙여야 하며, 빠뜨리면 오류 없이 일반 조인처럼 된다",
    "(+)는 양쪽에 동시에 붙일 수 없어 FULL OUTER JOIN은 ANSI 문법으로 쓴다"
   ],
   "sources": [
    {
     "title": "Oracle Database 19c SQL Language Reference - Joins (Outer Joins, (+) restrictions)",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Joins.html"
    },
    {
     "title": "Oracle Database Error Help - ORA-01468: a predicate may reference only one outer-joined table",
     "url": "https://docs.oracle.com/en/error-help/db/ora-01468/"
    }
   ]
  }
 ],
 "questions": [
  {
   "id": "sq2-u01-c01-q1",
   "conceptId": "sq2-u01-c01",
   "type": "mc",
   "stem": "다음 중 DDL(데이터 정의어)에 해당하는 명령어는?",
   "choices": [
    "MERGE",
    "TRUNCATE",
    "REVOKE",
    "SAVEPOINT"
   ],
   "answer": 1,
   "explanation": "TRUNCATE는 테이블의 데이터를 비우지만 DDL로 분류된다. MERGE는 DML, REVOKE는 DCL, SAVEPOINT는 TCL이다.",
   "difficulty": 1
  },
  {
   "id": "sq2-u01-c01-q2",
   "conceptId": "sq2-u01-c01",
   "type": "mc",
   "stem": "SQL 명령어의 분류와 해당 명령어를 짝지은 것으로 옳지 않은 것은?",
   "choices": [
    "DML - SELECT, INSERT, UPDATE, DELETE",
    "DDL - CREATE, ALTER, DROP, RENAME",
    "DCL - GRANT, REVOKE",
    "TCL - COMMIT, ROLLBACK, TRUNCATE"
   ],
   "answer": 3,
   "explanation": "TCL은 COMMIT, ROLLBACK, SAVEPOINT이다. TRUNCATE는 DDL이므로 TCL에 넣은 짝이 틀렸다. 나머지 짝은 모두 맞다.",
   "difficulty": 1
  },
  {
   "id": "sq2-u01-c01-q3",
   "conceptId": "sq2-u01-c01",
   "type": "mc",
   "stem": "다음 두 테이블에서 테이블 사이의 관계를 나타내는 외래키(FK)로 가장 적절한 것은?",
   "code": "[부서]\n부서코드 | 부서명\n---------+-------\nD1       | 영업\nD2       | 개발\n\n[사원]\n사번 | 이름   | 부서코드\n-----+--------+---------\n1001 | 김철수 | D1\n1002 | 이영희 | D2\n1003 | 박민수 | D1",
   "choices": [
    "부서 테이블의 부서코드",
    "사원 테이블의 사번",
    "사원 테이블의 부서코드",
    "사원 테이블의 이름"
   ],
   "answer": 2,
   "explanation": "사원 테이블의 부서코드는 부서 테이블의 기본키(부서코드)를 참조하므로 외래키다. 부서 테이블의 부서코드는 기본키이고, 사원 테이블의 사번은 사원의 기본키다. 1:N 관계에서 FK는 N쪽인 사원 테이블에 둔다.",
   "difficulty": 1
  },
  {
   "id": "sq2-u01-c01-q4",
   "conceptId": "sq2-u01-c01",
   "type": "mc",
   "stem": "다음 사원 테이블에 SQL을 실행했을 때 결과의 행 수와 칼럼 수로 옳은 것은?",
   "code": "[사원]\n사번 | 이름   | 부서코드\n-----+--------+---------\n1001 | 김철수 | D1\n1002 | 이영희 | D2\n1003 | 박민수 | D1\n1004 | 최지은 | D3\n1005 | 정우성 | D1\n\nSELECT 이름, 부서코드\nFROM 사원\nWHERE 부서코드 = 'D1';",
   "choices": [
    "3행 2칼럼",
    "3행 3칼럼",
    "5행 2칼럼",
    "2행 3칼럼"
   ],
   "answer": 0,
   "explanation": "부서코드가 D1인 행은 1001, 1003, 1005의 3건이고, SELECT 절에 이름과 부서코드 두 칼럼만 적었으므로 3행 2칼럼이다. 칼럼은 SELECT 절에 적은 개수만큼, 행은 WHERE 조건을 만족하는 개수만큼 나온다.",
   "difficulty": 1
  },
  {
   "id": "sq2-u01-c01-q5",
   "conceptId": "sq2-u01-c01",
   "type": "mc",
   "stem": "관계형 데이터베이스와 테이블에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "정규화를 통해 데이터 중복과 이상 현상을 줄일 수 있다.",
    "동시성 관리와 병행 제어로 여러 사용자가 동시에 데이터를 공유하고 조작할 수 있다.",
    "외래키는 다른 테이블의 기본키를 참조하여 테이블 사이의 관계를 나타낸다.",
    "필드는 테이블에서 세로 방향으로 나열된 하나의 속성 전체를 가리킨다."
   ],
   "answer": 3,
   "explanation": "세로 방향의 속성 전체는 칼럼(열)이다. 필드는 행과 칼럼이 만나는 한 칸, 즉 값 하나를 뜻한다. 나머지 설명은 관계형 데이터베이스의 특징으로 옳다.",
   "difficulty": 2
  },
  {
   "id": "sq2-u01-c02-q1",
   "conceptId": "sq2-u01-c02",
   "type": "mc",
   "stem": "다음 EMP_T 테이블에 SQL을 실행했을 때 결과 행의 수는?",
   "code": "[EMP_T]\nENAME | DEPTNO | JOB\n------+--------+---------\nA     | 10     | CLERK\nB     | 10     | CLERK\nC     | 10     | MANAGER\nD     | 20     | CLERK\nE     | 20     | CLERK\nF     | 30     | NULL\nG     | 30     | NULL\n\nSELECT DISTINCT DEPTNO, JOB\nFROM EMP_T;",
   "choices": [
    "3",
    "4",
    "5",
    "7"
   ],
   "answer": 1,
   "explanation": "DISTINCT는 (DEPTNO, JOB) 조합 전체로 중복을 판단한다. (10, CLERK), (10, MANAGER), (20, CLERK), (30, NULL)의 4가지가 남는다. NULL끼리도 같은 값으로 보아 (30, NULL)은 한 행만 나온다.",
   "difficulty": 2
  },
  {
   "id": "sq2-u01-c02-q2",
   "conceptId": "sq2-u01-c02",
   "type": "mc",
   "stem": "Oracle에서 실행했을 때 오류가 발생하는 SQL은?",
   "choices": [
    "SELECT ENAME AS NAME FROM EMP;",
    "SELECT ENAME \"EMP NAME\" FROM EMP;",
    "SELECT ENAME EMP NAME FROM EMP;",
    "SELECT SAL * 12 ANNUAL_SAL FROM EMP;"
   ],
   "answer": 2,
   "explanation": "별칭에 공백이 들어가면 큰따옴표로 감싸야 한다. 따옴표 없이 EMP NAME이라고 쓰면 EMP까지만 별칭으로 보고 NAME을 해석하지 못해 오류가 난다. AS는 생략할 수 있으므로 SAL * 12 ANNUAL_SAL은 정상이다.",
   "difficulty": 1
  },
  {
   "id": "sq2-u01-c02-q3",
   "conceptId": "sq2-u01-c02",
   "type": "mc",
   "stem": "다음 테이블에 Oracle에서 SQL을 실행한 결과로 옳은 것은?",
   "code": "[T]\nENAME | SAL | COMM\n------+-----+------\nKIM   | 100 | NULL\n\nSELECT ENAME || COMM AS A,\n       SAL + COMM   AS B\nFROM T;",
   "choices": [
    "A = KIM, B = NULL",
    "A = NULL, B = NULL",
    "A = KIM, B = 100",
    "A = NULL, B = 100"
   ],
   "answer": 0,
   "explanation": "Oracle의 연결 연산자 ||는 NULL을 무시하므로 KIM || NULL 은 KIM이다. 반면 산술 연산에 NULL이 들어가면 결과는 항상 NULL이므로 100 + NULL 은 NULL이다. NULL을 0으로 보지 않는다는 점에 주의한다.",
   "difficulty": 2
  },
  {
   "id": "sq2-u01-c02-q4",
   "conceptId": "sq2-u01-c02",
   "type": "mc",
   "stem": "문자열 'SQL'과 'D'를 이어 붙이는 식을 Oracle, SQL Server 순서로 바르게 짝지은 것은?",
   "choices": [
    "'SQL' + 'D'  /  'SQL' || 'D'",
    "'SQL' & 'D'  /  'SQL' + 'D'",
    "'SQL' || 'D'  /  'SQL' & 'D'",
    "'SQL' || 'D'  /  'SQL' + 'D'"
   ],
   "answer": 3,
   "explanation": "Oracle은 || 연산자(또는 CONCAT 함수), SQL Server는 + 연산자로 문자열을 연결한다. &는 두 DBMS 모두 문자열 연결 연산자가 아니다.",
   "difficulty": 1
  },
  {
   "id": "sq2-u01-c02-q5",
   "conceptId": "sq2-u01-c02",
   "type": "mc",
   "stem": "다음 테이블에 Oracle에서 SQL을 실행한 결과로 옳은 것은? (결과는 (X, Y) 형태로 행 순서대로 표시)",
   "code": "[T]\nA  | B\n---+------\n10 | 4\n6  | NULL\n\nSELECT A + B * 2   AS X,\n       (A + B) / 4 AS Y\nFROM T;",
   "choices": [
    "(28, 3.5), (6, 1.5)",
    "(18, 3.5), (6, 1.5)",
    "(18, 3), (NULL, NULL)",
    "(18, 3.5), (NULL, NULL)"
   ],
   "answer": 3,
   "explanation": "곱셈이 덧셈보다 먼저이므로 첫 행의 X는 10 + 8 = 18, Y는 14 / 4 = 3.5이다. Oracle의 숫자 나눗셈은 소수까지 계산한다. 둘째 행은 B가 NULL이라 산술 연산 결과가 모두 NULL이다.",
   "difficulty": 2
  },
  {
   "id": "sq2-u01-c03-q1",
   "conceptId": "sq2-u01-c03",
   "type": "mc",
   "stem": "단일행 함수에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "SELECT 절뿐 아니라 WHERE 절과 ORDER BY 절에도 사용할 수 있다.",
    "여러 행의 값을 입력받아 그룹당 하나의 결과만 반환한다.",
    "각 행에 개별적으로 작용하여 행마다 하나의 결과를 반환한다.",
    "함수 안에 다른 함수를 중첩하여 사용할 수 있다."
   ],
   "answer": 1,
   "explanation": "여러 행을 묶어 하나의 결과를 내는 것은 집계 함수 같은 다중행 함수의 특징이다. 단일행 함수는 행마다 결과를 하나씩 돌려주며 SELECT, WHERE, ORDER BY 절에서 쓸 수 있고 중첩도 가능하다.",
   "difficulty": 1
  },
  {
   "id": "sq2-u01-c03-q2",
   "conceptId": "sq2-u01-c03",
   "type": "mc",
   "stem": "다음 테이블에 Oracle에서 SQL을 실행한 결과로 옳은 것은?",
   "code": "[T]\nEMAIL\n-----------------\nkim@abc.com\nlee.js@xyz.co.kr\npark@q.net\n\nSELECT SUBSTR(EMAIL, 1, INSTR(EMAIL, '@') - 1) AS ID\nFROM T\nWHERE LENGTH(EMAIL) > 10;",
   "choices": [
    "kim, lee.js, park",
    "lee.js",
    "kim, lee.js",
    "kim@, lee.js@"
   ],
   "answer": 2,
   "explanation": "LENGTH는 각각 11, 16, 10이므로 10보다 큰 앞의 두 행만 남는다. INSTR로 찾은 @의 위치에서 1을 뺀 길이만큼 앞에서 잘라내므로 @ 앞부분인 kim, lee.js가 나온다. park@q.net은 길이가 정확히 10이라 조건(> 10)을 만족하지 않는다.",
   "difficulty": 2
  },
  {
   "id": "sq2-u01-c03-q3",
   "conceptId": "sq2-u01-c03",
   "type": "mc",
   "stem": "Oracle에서 다음 SQL을 실행한 결과 (A, B, C)로 옳은 것은?",
   "code": "SELECT LTRIM('xxABxx', 'x')       AS A,\n       RTRIM('xxABxx', 'x')       AS B,\n       TRIM('x' FROM 'xxABxx')    AS C\nFROM DUAL;",
   "choices": [
    "('xxAB', 'ABxx', 'AB')",
    "('ABxx', 'xxAB', 'AB')",
    "('ABxx', 'xxAB', 'xxABxx')",
    "('AB', 'AB', 'AB')"
   ],
   "answer": 1,
   "explanation": "LTRIM은 왼쪽의 x만 지워 ABxx, RTRIM은 오른쪽의 x만 지워 xxAB가 된다. TRIM은 방향을 지정하지 않으면 BOTH가 기본이므로 양쪽의 x를 모두 지워 AB가 된다.",
   "difficulty": 2
  },
  {
   "id": "sq2-u01-c03-q4",
   "conceptId": "sq2-u01-c03",
   "type": "mc",
   "stem": "따옴표 안의 AB 뒤에 공백이 2칸 있을 때, Oracle의 LENGTH('AB  ')와 SQL Server의 LEN('AB  ') 결과를 순서대로 나열한 것은?",
   "choices": [
    "2, 2",
    "4, 4",
    "4, 2",
    "2, 4"
   ],
   "answer": 2,
   "explanation": "Oracle의 LENGTH는 끝 공백까지 문자 수에 포함하므로 4이다. SQL Server의 LEN은 끝 공백을 제외하고 세므로 2이다.",
   "difficulty": 2
  },
  {
   "id": "sq2-u01-c03-q5",
   "conceptId": "sq2-u01-c03",
   "type": "mc",
   "stem": "다음 테이블에 Oracle에서 SQL을 실행했을 때 CNT 칼럼의 결과를 행 순서대로 나열한 것은?",
   "code": "[T]\nS\n------\nBANANA\nAAA\nXYZ\n\nSELECT S, LENGTH(S) - LENGTH(REPLACE(S, 'A')) AS CNT\nFROM T;",
   "choices": [
    "3, 3, 0",
    "3, 0, 0",
    "3, 3, NULL",
    "3, NULL, 0"
   ],
   "answer": 3,
   "explanation": "REPLACE에서 바꿀 문자열을 생략하면 A를 삭제한다. BANANA는 6 - 3 = 3, XYZ는 3 - 3 = 0이다. AAA는 A를 모두 지우면 길이 0인 문자열이 되는데 Oracle은 이를 NULL로 취급하므로 LENGTH(NULL)이 NULL이 되고, 3 - NULL 도 NULL이다.",
   "difficulty": 3
  },
  {
   "id": "sq2-u01-c03-q6",
   "conceptId": "sq2-u01-c03",
   "type": "mc",
   "stem": "Oracle 함수와 같은 기능의 SQL Server 함수를 짝지은 것으로 옳지 않은 것은?",
   "choices": [
    "SUBSTR - SUBSTRING",
    "LENGTH - LEN",
    "LOWER - LOWER",
    "CHR - ASCII"
   ],
   "answer": 3,
   "explanation": "Oracle의 CHR(코드 값 → 문자)에 대응하는 SQL Server 함수는 CHAR이다. ASCII는 문자를 코드 값으로 바꾸는 반대 방향 함수로 두 DBMS에 같은 이름으로 있다. SUBSTR은 SUBSTRING, LENGTH는 LEN에 대응하고 LOWER는 이름이 같다.",
   "difficulty": 1
  },
  {
   "id": "sq2-u01-c04-q1",
   "conceptId": "sq2-u01-c04",
   "type": "mc",
   "stem": "Oracle에서 다음 SQL을 실행한 결과 (A, B, C, D)로 옳은 것은?",
   "code": "SELECT ROUND(15.67, 1) AS A,\n       TRUNC(15.67, 1) AS B,\n       CEIL(15.2)      AS C,\n       FLOOR(-15.2)    AS D\nFROM DUAL;",
   "choices": [
    "(15.7, 15.6, 16, -16)",
    "(15.7, 15.7, 16, -15)",
    "(15.6, 15.6, 15, -16)",
    "(15.7, 15.6, 15, -15)"
   ],
   "answer": 0,
   "explanation": "ROUND(15.67, 1)은 둘째 자리에서 반올림해 15.7, TRUNC는 버려서 15.6이다. CEIL(15.2)는 15.2 이상인 가장 작은 정수 16, FLOOR(-15.2)는 -15.2 이하인 가장 큰 정수 -16이다.",
   "difficulty": 1
  },
  {
   "id": "sq2-u01-c04-q2",
   "conceptId": "sq2-u01-c04",
   "type": "mc",
   "stem": "다음 테이블에 SQL을 실행한 결과로 옳은 것은? (결과는 (R, T) 형태로 행 순서대로 표시)",
   "code": "[EMP]\nSAL\n-----\n1250\n1749\n2950\n\nSELECT ROUND(SAL, -2) AS R,\n       TRUNC(SAL, -2) AS T\nFROM EMP;",
   "choices": [
    "(1250, 1200), (1700, 1700), (2950, 2900)",
    "(1300, 1200), (1700, 1700), (3000, 2900)",
    "(1300, 1300), (1800, 1700), (3000, 3000)",
    "(1200, 1200), (1700, 1700), (2900, 2900)"
   ],
   "answer": 1,
   "explanation": "자릿수 -2는 십의 자리에서 반올림하거나 버려 백 단위로 맞춘다는 뜻이다. 1250은 반올림 1300·버림 1200, 1749는 십의 자리가 4라 둘 다 1700, 2950은 반올림 3000·버림 2900이다.",
   "difficulty": 2
  },
  {
   "id": "sq2-u01-c04-q3",
   "conceptId": "sq2-u01-c04",
   "type": "mc",
   "stem": "상품 QTY개를 4개들이 상자에 담는다. 다음 테이블에 Oracle에서 SQL을 실행했을 때 ID가 1인 행의 결과 (REST, BOX)로 옳은 것은?",
   "code": "[T]\nID | QTY\n---+----\n1  | 10\n2  | 8\n3  | 3\n\nSELECT ID,\n       MOD(QTY, 4)      AS REST,\n       CEIL(QTY / 4)    AS BOX\nFROM T;",
   "choices": [
    "(2, 2)",
    "(2, 3)",
    "(3, 2)",
    "(0, 3)"
   ],
   "answer": 1,
   "explanation": "10을 4로 나눈 나머지는 2이다. Oracle의 숫자 나눗셈은 10 / 4 = 2.5로 소수까지 계산하고, CEIL(2.5)는 3이다. 정수 나눗셈처럼 2로 계산하면 상자 수를 잘못 구하게 된다.",
   "difficulty": 2
  },
  {
   "id": "sq2-u01-c04-q4",
   "conceptId": "sq2-u01-c04",
   "type": "mc",
   "stem": "다음 테이블에 Oracle에서 SQL을 실행한 결과 (D, T8)로 옳은 것은? (START_DT, END_DT는 DATE 타입)",
   "code": "[T]\nID | START_DT          | END_DT\n---+-------------------+------------------\n1  | 2024-02-27 18:00  | 2024-03-01 06:00\n\nSELECT END_DT - START_DT AS D,\n       TO_CHAR(START_DT + 8/24, 'YYYY-MM-DD HH24:MI') AS T8\nFROM T;",
   "choices": [
    "(1.5, '2024-02-28 02:00')",
    "(2, '2024-02-28 02:00')",
    "(2.5, '2024-03-06 18:00')",
    "(2.5, '2024-02-28 02:00')"
   ],
   "answer": 3,
   "explanation": "2024년은 윤년이라 2월 29일이 있다. 2/27 18시에서 3/1 6시까지는 2일 12시간이므로 날짜끼리 뺀 결과는 2.5(일)이다. 8/24는 8시간이므로 2/27 18시에 더하면 2/28 02시가 된다. 8을 그대로 더하면 8일 후가 된다.",
   "difficulty": 3
  },
  {
   "id": "sq2-u01-c04-q5",
   "conceptId": "sq2-u01-c04",
   "type": "mc",
   "stem": "Oracle에서 HIRE_DATE가 DATE 타입일 때 오류가 발생하는 식은?",
   "choices": [
    "SYSDATE + 1",
    "SYSDATE - 7",
    "SYSDATE + HIRE_DATE",
    "SYSDATE - HIRE_DATE"
   ],
   "answer": 2,
   "explanation": "날짜끼리는 더할 수 없다. 날짜에 숫자를 더하거나 빼면 그 일 수만큼 이동한 날짜가 되고, 날짜에서 날짜를 빼면 두 날짜 사이의 일 수(숫자)가 나온다.",
   "difficulty": 1
  },
  {
   "id": "sq2-u01-c04-q6",
   "conceptId": "sq2-u01-c04",
   "type": "mc",
   "stem": "다음 테이블에 SQL을 실행했을 때 출력되는 ID를 모두 고른 것은? (ORDER_DT는 DATE 타입)",
   "code": "[ORDERS]\nID | ORDER_DT\n---+-----------\n1  | 2024-05-31\n2  | 2024-06-01\n3  | 2023-07-15\n4  | 2024-12-01\n\nSELECT ID\nFROM ORDERS\nWHERE EXTRACT(YEAR FROM ORDER_DT) = 2024\n  AND EXTRACT(MONTH FROM ORDER_DT) >= 6;",
   "choices": [
    "2, 4",
    "2, 3, 4",
    "1, 2, 4",
    "4"
   ],
   "answer": 0,
   "explanation": "연도가 2024이면서 월이 6 이상인 행은 2024-06-01(ID 2)과 2024-12-01(ID 4)이다. ID 1은 5월이라 제외되고, ID 3은 월은 7이지만 연도가 2023이라 제외된다.",
   "difficulty": 2
  },
  {
   "id": "sq2-u01-c05-q1",
   "conceptId": "sq2-u01-c05",
   "type": "mc",
   "stem": "다음 테이블(C1은 VARCHAR2 타입)에 Oracle에서 두 SQL을 실행했을 때 각각 출력되는 값으로 옳은 것은?",
   "code": "[T]\nC1\n----\n10\n9\n100\n\n(가) SELECT C1 FROM T WHERE C1 > 50;\n(나) SELECT C1 FROM T WHERE C1 > '50';",
   "choices": [
    "(가) '100'  (나) '9'",
    "(가) '100'  (나) '100'",
    "(가) '9'  (나) '100'",
    "(가) '9', '100'  (나) '9'"
   ],
   "answer": 0,
   "explanation": "(가)는 문자 칼럼과 숫자 50을 비교하므로 C1이 숫자로 바뀌어 10, 9, 100 중 100만 50보다 크다. (나)는 문자끼리 비교라 앞 글자부터 문자 순서로 비교한다. 첫 글자 9는 5보다 크므로 9만 참이고, 10과 100은 첫 글자 1이 5보다 작아 거짓이다.",
   "difficulty": 3
  },
  {
   "id": "sq2-u01-c05-q2",
   "conceptId": "sq2-u01-c05",
   "type": "mc",
   "stem": "다음 테이블에 SQL을 실행했을 때 R 칼럼의 결과를 ID 순서대로 나열한 것은?",
   "code": "[T]\nID | GRADE\n---+------\n1  | A\n2  | B\n3  | NULL\n\nSELECT ID,\n       CASE GRADE WHEN 'A'  THEN 1\n                  WHEN NULL THEN 0\n                  ELSE 9\n       END AS R\nFROM T;",
   "choices": [
    "1, 9, 0",
    "1, 9, 9",
    "1, 0, 0",
    "1, 9, NULL"
   ],
   "answer": 1,
   "explanation": "Simple CASE는 GRADE = 값 형태로 비교한다. NULL = NULL 은 참이 아니므로 WHEN NULL은 어떤 행에서도 만족하지 않는다. 따라서 ID 3은 ELSE의 9가 되고, ID 2도 A가 아니므로 9이다.",
   "difficulty": 2
  },
  {
   "id": "sq2-u01-c05-q3",
   "conceptId": "sq2-u01-c05",
   "type": "mc",
   "stem": "다음 테이블에 Oracle에서 SQL을 실행했을 때 R 칼럼의 결과를 ID 순서대로 나열한 것은?",
   "code": "[T]\nID | GRADE\n---+------\n1  | A\n2  | B\n3  | NULL\n\nSELECT ID,\n       DECODE(GRADE, 'A', 1, NULL, 0, 9) AS R\nFROM T;",
   "choices": [
    "1, 9, 9",
    "1, 9, NULL",
    "1, 0, 0",
    "1, 9, 0"
   ],
   "answer": 3,
   "explanation": "DECODE는 NULL과 NULL을 같은 값으로 본다. 그래서 GRADE가 NULL인 ID 3은 두 번째 검색값 NULL과 일치해 0이 된다. ID 2의 B는 어떤 검색값과도 맞지 않아 기본값 9가 나온다.",
   "difficulty": 2
  },
  {
   "id": "sq2-u01-c05-q4",
   "conceptId": "sq2-u01-c05",
   "type": "mc",
   "stem": "다음 테이블에 SQL을 실행했을 때 LV 칼럼의 결과를 ID 순서대로 나열한 것은?",
   "code": "[EMP]\nID | SAL\n---+-----\n1  | 3500\n2  | 2500\n3  | 1500\n\nSELECT ID,\n       CASE WHEN SAL >= 2000 THEN 'MID'\n            WHEN SAL >= 3000 THEN 'HIGH'\n       END AS LV\nFROM EMP;",
   "choices": [
    "'HIGH', 'MID', NULL",
    "'MID', 'MID', NULL",
    "'HIGH', 'MID', 'LOW'",
    "'MID', 'MID', 'MID'"
   ],
   "answer": 1,
   "explanation": "CASE는 위의 WHEN부터 검사해 처음 참인 결과를 돌려준다. 3500은 첫 번째 조건 SAL >= 2000을 이미 만족하므로 HIGH까지 가지 않고 MID가 된다. 1500은 어느 조건도 만족하지 않고 ELSE가 없으므로 NULL이다.",
   "difficulty": 2
  },
  {
   "id": "sq2-u01-c05-q5",
   "conceptId": "sq2-u01-c05",
   "type": "mc",
   "stem": "형변환에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "Oracle에서 문자 칼럼을 숫자 상수와 비교하면 숫자 상수가 문자로 바뀌어 비교된다.",
    "TO_CHAR는 숫자나 날짜를 지정한 포맷의 문자열로 바꾼다.",
    "CAST는 ANSI 표준 변환 함수로 Oracle과 SQL Server에서 모두 쓸 수 있다.",
    "암시적 형변환은 DBMS가 자동으로 타입을 바꾸는 것으로, 명시적 변환을 쓰는 편이 권장된다."
   ],
   "answer": 0,
   "explanation": "Oracle은 문자와 숫자를 비교할 때 문자 쪽을 숫자로 바꾼다. 그래서 문자 칼럼에 숫자로 바꿀 수 없는 값이 있으면 오류가 날 수 있다. 나머지 설명은 옳다.",
   "difficulty": 2
  },
  {
   "id": "sq2-u01-c05-q6",
   "conceptId": "sq2-u01-c05",
   "type": "mc",
   "stem": "Oracle에서 다음 SQL을 실행한 결과로 옳은 것은?",
   "code": "SELECT TO_CHAR(TO_DATE('2025-03-07 14:05', 'YYYY-MM-DD HH24:MI'),\n               'MM/DD HH:MI')\nFROM DUAL;",
   "choices": [
    "'03/07 14:05'",
    "'05/07 02:03'",
    "'03/07 02:05'",
    "'07/03 02:05'"
   ],
   "answer": 2,
   "explanation": "MM은 월(03), DD는 일(07), MI는 분(05)이다. HH는 12시간제이므로 14시는 02로 표시된다. 24시간제로 보려면 HH24를 써야 한다.",
   "difficulty": 2
  },
  {
   "id": "sq2-u01-c06-q1",
   "conceptId": "sq2-u01-c06",
   "type": "mc",
   "stem": "다음 테이블에 Oracle에서 SQL을 실행한 결과 (R1, R2, R3, R4)로 옳은 것은?",
   "code": "[T]\nA    | B  | C\n-----+----+----\nNULL | 10 | 20\n\nSELECT NVL(A, B)             AS R1,\n       NVL2(A, B, C)         AS R2,\n       NULLIF(B, 10)         AS R3,\n       COALESCE(A, NULL, C)  AS R4\nFROM T;",
   "choices": [
    "(10, 10, 10, 20)",
    "(10, 20, NULL, 20)",
    "(NULL, 20, 10, 20)",
    "(10, 20, 10, NULL)"
   ],
   "answer": 1,
   "explanation": "A가 NULL이므로 NVL(A, B)는 B인 10, NVL2(A, B, C)는 A가 NULL일 때의 값인 C, 즉 20이다. NULLIF(10, 10)은 두 값이 같으므로 NULL, COALESCE는 처음으로 NULL이 아닌 C의 20을 돌려준다.",
   "difficulty": 2
  },
  {
   "id": "sq2-u01-c06-q2",
   "conceptId": "sq2-u01-c06",
   "type": "mc",
   "stem": "다음 테이블에 SQL을 실행했을 때 PAY 칼럼의 결과를 ID 순서대로 나열한 것은?",
   "code": "[EMP]\nID | COMM | BONUS\n---+------+------\n1  | 300  | 50\n2  | 0    | 100\n3  | NULL | NULL\n4  | NULL | 70\n\nSELECT ID,\n       COALESCE(NULLIF(COMM, 0), BONUS, 0) AS PAY\nFROM EMP;",
   "choices": [
    "300, 0, 0, 70",
    "300, 100, NULL, 70",
    "300, 100, 0, 70",
    "50, 100, 0, 70"
   ],
   "answer": 2,
   "explanation": "ID 1은 NULLIF(300, 0)이 300이라 그대로 300이다. ID 2는 NULLIF(0, 0)이 NULL이 되어 다음 인수 BONUS 100이 나온다. ID 3은 COMM과 BONUS가 모두 NULL이라 마지막 인수 0, ID 4는 BONUS 70이 나온다.",
   "difficulty": 3
  },
  {
   "id": "sq2-u01-c06-q3",
   "conceptId": "sq2-u01-c06",
   "type": "mc",
   "stem": "EMP 테이블에 EMPNO가 9999인 행이 없을 때, 두 SQL의 실행 결과로 옳은 것은?",
   "code": "(가) SELECT NVL(SAL, 0)      FROM EMP WHERE EMPNO = 9999;\n(나) SELECT NVL(MAX(SAL), 0) FROM EMP WHERE EMPNO = 9999;",
   "choices": [
    "(가) 값이 0인 1행  (나) 값이 0인 1행",
    "(가) 0행  (나) 0행",
    "(가) 값이 NULL인 1행  (나) 값이 0인 1행",
    "(가) 0행  (나) 값이 0인 1행"
   ],
   "answer": 3,
   "explanation": "(가)는 조건에 맞는 행이 없어 공집합이고, NVL은 행이 있어야 작동하므로 결과는 0행이다. (나)의 MAX는 GROUP BY 없이 쓰면 대상 행이 없어도 NULL 1행을 돌려주고, 그 NULL에 NVL이 적용되어 0이 나온다.",
   "difficulty": 2
  },
  {
   "id": "sq2-u01-c06-q4",
   "conceptId": "sq2-u01-c06",
   "type": "mc",
   "stem": "다음 테이블에 SQL을 실행한 결과 (A1, A2, S)로 옳은 것은?",
   "code": "[EXAM]\nSCORE\n-----\n80\nNULL\n70\nNULL\n90\n\nSELECT AVG(SCORE)          AS A1,\n       AVG(NVL(SCORE, 0))  AS A2,\n       NVL(SUM(SCORE), 0)  AS S\nFROM EXAM;",
   "choices": [
    "(80, 48, 240)",
    "(48, 48, 240)",
    "(80, 80, 240)",
    "(48, 80, NULL)"
   ],
   "answer": 0,
   "explanation": "AVG(SCORE)는 NULL을 뺀 3건으로 240 / 3 = 80이다. AVG(NVL(SCORE, 0))은 NULL을 0으로 바꾸어 5건이 되므로 240 / 5 = 48이다. SUM은 NULL을 무시해 240이며 NULL이 아니므로 NVL이 바꿀 것이 없다.",
   "difficulty": 2
  },
  {
   "id": "sq2-u01-c06-q5",
   "conceptId": "sq2-u01-c06",
   "type": "mc",
   "stem": "NULL 관련 함수에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "NVL(e1, e2)는 e1이 NULL이면 e2를, 아니면 e1을 반환한다.",
    "NVL2(e1, e2, e3)는 e1이 NULL이면 e2를, NULL이 아니면 e3을 반환한다.",
    "NULLIF(e1, e2)는 두 값이 같으면 NULL을, 다르면 e1을 반환한다.",
    "COALESCE는 인수 중 처음으로 NULL이 아닌 값을 반환한다."
   ],
   "answer": 1,
   "explanation": "NVL2는 e1이 NULL이 아니면 e2, NULL이면 e3을 반환한다. 설명은 두 경우를 거꾸로 적었다. 나머지 함수 설명은 옳다.",
   "difficulty": 1
  },
  {
   "id": "sq2-u01-c06-q6",
   "conceptId": "sq2-u01-c06",
   "type": "mc",
   "stem": "Oracle에서 다음 SQL을 차례로 실행했을 때 마지막 SELECT의 결과를 ID 순서대로 나열한 것은?",
   "code": "CREATE TABLE T (ID NUMBER, NAME VARCHAR2(10));\nINSERT INTO T VALUES (1, '');\nINSERT INTO T VALUES (2, 'KIM');\n\nSELECT ID, NVL(NAME, '?') AS NM\nFROM T;",
   "choices": [
    "(1, ''), (2, 'KIM')",
    "(1, NULL), (2, 'KIM')",
    "(1, '?'), (2, 'KIM')",
    "(1, '?'), (2, '?')"
   ],
   "answer": 2,
   "explanation": "Oracle은 길이가 0인 문자열을 NULL로 취급하므로 ID 1의 NAME에는 NULL이 저장된다. 따라서 NVL이 NULL을 ?로 바꾼다. SQL Server는 빈 문자열을 NULL로 보지 않으므로, 같은 상황에서 ISNULL을 써도 빈 문자열이 그대로 나온다.",
   "difficulty": 3
  },
  {
   "id": "sq2-u01-c07-q1",
   "conceptId": "sq2-u01-c07",
   "type": "mc",
   "stem": "다음 테이블에 두 SQL을 실행했을 때 각각의 결과 행 수로 옳은 것은?",
   "code": "[EMP]\nENAME | SAL\n------+-----\nA     | 1500\nB     | 2000\nC     | 2500\nD     | 3000\nE     | 3500\n\n(가) SELECT ENAME FROM EMP WHERE SAL BETWEEN 2000 AND 3000;\n(나) SELECT ENAME FROM EMP WHERE SAL BETWEEN 3000 AND 2000;",
   "choices": [
    "(가) 1행  (나) 1행",
    "(가) 3행  (나) 3행",
    "(가) 3행  (나) 0행",
    "(가) 1행  (나) 0행"
   ],
   "answer": 2,
   "explanation": "BETWEEN a AND b는 a 이상 b 이하로 양 끝을 포함하므로 2000, 2500, 3000의 3행이다. (나)는 SAL >= 3000 AND SAL <= 2000과 같아 만족하는 값이 없으므로 0행이다.",
   "difficulty": 1
  },
  {
   "id": "sq2-u01-c07-q2",
   "conceptId": "sq2-u01-c07",
   "type": "mc",
   "stem": "다음 테이블에 SQL을 실행했을 때 출력되는 ENAME을 모두 고른 것은?",
   "code": "[EMP]\nENAME\n-----\nKIM\nKING\nSKI\nAKIRA\nKI\n\nSELECT ENAME FROM EMP WHERE ENAME LIKE '_I%';",
   "choices": [
    "KIM, KING",
    "KIM, KING, KI",
    "KIM, KING, SKI, AKIRA, KI",
    "SKI, AKIRA"
   ],
   "answer": 1,
   "explanation": "_는 정확히 한 글자, %는 0개 이상의 글자이므로 두 번째 글자가 I인 문자열을 찾는다. KIM, KING, KI가 해당한다. KI는 I 뒤에 글자가 없지만 %는 0글자도 허용하므로 포함된다. SKI와 AKIRA는 두 번째 글자가 K다.",
   "difficulty": 2
  },
  {
   "id": "sq2-u01-c07-q3",
   "conceptId": "sq2-u01-c07",
   "type": "mc",
   "stem": "다음 테이블에 두 SQL을 실행했을 때 각각의 결과 행 수로 옳은 것은?",
   "code": "[T]\nCODE\n-----\nA_1\nAB1\nA%1\nA_12\n\n(가) SELECT CODE FROM T WHERE CODE LIKE 'A_1';\n(나) SELECT CODE FROM T WHERE CODE LIKE 'A#_1' ESCAPE '#';",
   "choices": [
    "(가) 1행  (나) 1행",
    "(가) 4행  (나) 1행",
    "(가) 3행  (나) 2행",
    "(가) 3행  (나) 1행"
   ],
   "answer": 3,
   "explanation": "(가)의 _는 아무 문자 하나이므로 A로 시작하고 1로 끝나는 3글자 문자열 A_1, AB1, A%1이 해당한다. A_12는 4글자라 제외된다. (나)는 ESCAPE 문자 # 뒤의 _를 진짜 밑줄로 보므로 A_1 한 행만 나온다.",
   "difficulty": 2
  },
  {
   "id": "sq2-u01-c07-q4",
   "conceptId": "sq2-u01-c07",
   "type": "mc",
   "stem": "다음 테이블에 두 SQL을 실행했을 때 각각의 결과 행 수로 옳은 것은?",
   "code": "[EMP]\nENAME | COMM\n------+------\nA     | 300\nB     | NULL\nC     | 0\nD     | NULL\nE     | 500\n\n(가) SELECT ENAME FROM EMP WHERE COMM = NULL;\n(나) SELECT ENAME FROM EMP WHERE COMM IS NULL;",
   "choices": [
    "(가) 0행  (나) 2행",
    "(가) 2행  (나) 2행",
    "(가) 0행  (나) 3행",
    "(가) 2행  (나) 0행"
   ],
   "answer": 0,
   "explanation": "NULL과의 = 비교는 항상 UNKNOWN이므로 (가)는 어떤 행도 나오지 않는다. NULL인 행은 IS NULL로 찾아야 하며 B와 D의 2행이다. 0은 NULL이 아니므로 C는 포함되지 않는다.",
   "difficulty": 1
  },
  {
   "id": "sq2-u01-c07-q5",
   "conceptId": "sq2-u01-c07",
   "type": "mc",
   "stem": "다음 테이블에 두 SQL을 실행했을 때 각각의 결과 행 수로 옳은 것은?",
   "code": "[EMP]\nENAME | JOB     | DEPTNO\n------+---------+-------\nKIM   | CLERK   | 10\nLEE   | CLERK   | 20\nPARK  | MANAGER | 10\nCHOI  | MANAGER | 20\n\n(가) SELECT ENAME FROM EMP\n     WHERE (JOB, DEPTNO) IN (('CLERK', 10), ('MANAGER', 20));\n(나) SELECT ENAME FROM EMP\n     WHERE JOB IN ('CLERK', 'MANAGER') AND DEPTNO IN (10, 20);",
   "choices": [
    "(가) 4행  (나) 4행",
    "(가) 2행  (나) 4행",
    "(가) 2행  (나) 2행",
    "(가) 4행  (나) 2행"
   ],
   "answer": 1,
   "explanation": "(가)는 (JOB, DEPTNO)가 (CLERK, 10) 또는 (MANAGER, 20)과 짝으로 같아야 하므로 KIM과 CHOI의 2행이다. (나)는 두 조건을 따로 검사하므로 JOB과 DEPTNO가 각각 목록 안에 있는 4행이 모두 나온다.",
   "difficulty": 2
  },
  {
   "id": "sq2-u01-c07-q6",
   "conceptId": "sq2-u01-c07",
   "type": "mc",
   "stem": "다음 테이블(C1은 CHAR(5), C2는 VARCHAR2(5))에 두 칼럼 모두 'AB'를 입력했다. Oracle에서 WHERE 절에 써서 실행했을 때 행이 출력되지 않는 조건은?",
   "code": "CREATE TABLE T (C1 CHAR(5), C2 VARCHAR2(5));\nINSERT INTO T VALUES ('AB', 'AB');",
   "choices": [
    "C1 = 'AB'",
    "C2 = 'AB'",
    "RTRIM(C1) = C2",
    "C1 = C2"
   ],
   "answer": 3,
   "explanation": "C1에는 'AB   '(뒤 공백 3칸)이 저장된다. C1과 문자 상수 'AB'는 공백을 채워 비교하므로 같다. C1 = C2는 한쪽이 VARCHAR2라 공백을 채우지 않고 비교하므로 'AB   '과 'AB'가 달라 거짓이다. RTRIM(C1)은 끝 공백을 지운 'AB'라 C2와 같다.",
   "difficulty": 3
  },
  {
   "id": "sq2-u01-c08-q1",
   "conceptId": "sq2-u01-c08",
   "type": "mc",
   "stem": "다음 테이블에 두 SQL을 실행했을 때 각각의 결과 행 수로 옳은 것은?",
   "code": "[EMP]\nENAME | JOB     | SAL\n------+---------+-----\nA     | CLERK   | 1000\nB     | CLERK   | 3500\nC     | MANAGER | 2500\nD     | MANAGER | 4000\nE     | ANALYST | 5000\n\n(가) SELECT ENAME FROM EMP\n     WHERE JOB = 'CLERK' OR JOB = 'MANAGER' AND SAL > 3000;\n(나) SELECT ENAME FROM EMP\n     WHERE (JOB = 'CLERK' OR JOB = 'MANAGER') AND SAL > 3000;",
   "choices": [
    "(가) 2행  (나) 2행",
    "(가) 3행  (나) 3행",
    "(가) 2행  (나) 3행",
    "(가) 3행  (나) 2행"
   ],
   "answer": 3,
   "explanation": "(가)는 AND가 먼저 계산되어 JOB = 'CLERK' OR (JOB = 'MANAGER' AND SAL > 3000)이 된다. CLERK인 A, B와 3000 초과 MANAGER인 D로 3행이다. (나)는 괄호로 OR를 먼저 묶었으므로 두 직무 중 3000 초과인 B, D의 2행이다.",
   "difficulty": 2
  },
  {
   "id": "sq2-u01-c08-q2",
   "conceptId": "sq2-u01-c08",
   "type": "mc",
   "stem": "다음 테이블에 SQL을 실행했을 때 출력되는 ENAME을 모두 고른 것은?",
   "code": "[EMP]\nENAME | JOB     | SAL\n------+---------+-----\nA     | CLERK   | 1000\nB     | CLERK   | 3500\nC     | MANAGER | 2500\nD     | MANAGER | 4000\nE     | ANALYST | 5000\n\nSELECT ENAME FROM EMP\nWHERE NOT JOB = 'CLERK' AND SAL > 3000;",
   "choices": [
    "D, E",
    "A, C, D, E",
    "B, D, E",
    "C, D, E"
   ],
   "answer": 0,
   "explanation": "NOT은 바로 뒤의 조건 하나에만 붙고 AND보다 먼저 계산되므로 (NOT JOB = 'CLERK') AND SAL > 3000이다. CLERK가 아니면서 급여가 3000 초과인 D와 E만 나온다. NOT이 전체 조건에 걸린다고 보면 A, C, D, E를 고르게 된다.",
   "difficulty": 2
  },
  {
   "id": "sq2-u01-c08-q3",
   "conceptId": "sq2-u01-c08",
   "type": "mc",
   "stem": "다음 테이블에 두 SQL을 실행했을 때 각각의 결과 행 수로 옳은 것은?",
   "code": "[EMP]\nENAME | DEPTNO\n------+-------\nA     | 10\nB     | 20\nC     | 30\nD     | 10\nE     | NULL\n\n(가) SELECT ENAME FROM EMP WHERE DEPTNO IN (10, NULL);\n(나) SELECT ENAME FROM EMP WHERE DEPTNO NOT IN (10, NULL);",
   "choices": [
    "(가) 3행  (나) 2행",
    "(가) 2행  (나) 2행",
    "(가) 2행  (나) 0행",
    "(가) 3행  (나) 0행"
   ],
   "answer": 2,
   "explanation": "(가)는 DEPTNO = 10 OR DEPTNO = NULL이므로 10인 A, D가 TRUE가 되어 2행이다. (나)는 DEPTNO <> 10 AND DEPTNO <> NULL인데 뒤쪽이 항상 UNKNOWN이라 어떤 행도 TRUE가 될 수 없어 0행이다. DEPTNO가 NULL인 E는 두 SQL 모두에서 나오지 않는다.",
   "difficulty": 3
  },
  {
   "id": "sq2-u01-c08-q4",
   "conceptId": "sq2-u01-c08",
   "type": "mc",
   "stem": "다음 테이블에서 \"부서번호가 10이 아닌 사원\"을 부서번호가 없는(NULL) 사원까지 포함해 모두 조회하려고 한다. WHERE 절로 옳은 것은?",
   "code": "[EMP]\nENAME | DEPTNO\n------+-------\nA     | 10\nB     | 20\nC     | 30\nD     | 10\nE     | NULL",
   "choices": [
    "WHERE DEPTNO <> 10",
    "WHERE NOT DEPTNO = 10",
    "WHERE DEPTNO <> 10 OR DEPTNO IS NULL",
    "WHERE DEPTNO NOT IN (10, NULL)"
   ],
   "answer": 2,
   "explanation": "E의 DEPTNO는 NULL이라 DEPTNO <> 10이나 NOT DEPTNO = 10에서 UNKNOWN이 되어 빠진다. 그래서 B, C만 나온다. NULL인 행을 포함하려면 OR DEPTNO IS NULL을 덧붙여 B, C, E를 얻는다. NOT IN 목록에 NULL을 넣으면 결과가 0행이 된다.",
   "difficulty": 2
  },
  {
   "id": "sq2-u01-c08-q5",
   "conceptId": "sq2-u01-c08",
   "type": "mc",
   "stem": "WHERE NOT (SAL BETWEEN 1000 AND 2000) 과 같은 결과를 내는 조건은?",
   "choices": [
    "SAL <= 1000 OR SAL >= 2000",
    "SAL < 1000 OR SAL > 2000",
    "SAL < 1000 AND SAL > 2000",
    "SAL NOT IN (1000, 2000)"
   ],
   "answer": 1,
   "explanation": "BETWEEN 1000 AND 2000은 1000 이상 2000 이하이므로, 그 부정은 1000 미만이거나 2000 초과이다. 등호를 포함하면 경계값 1000과 2000이 잘못 포함된다. AND로 묶으면 만족하는 값이 없고, NOT IN은 두 값만 제외한다.",
   "difficulty": 2
  },
  {
   "id": "sq2-u01-c08-q6",
   "conceptId": "sq2-u01-c08",
   "type": "mc",
   "stem": "다음 테이블에 행이 하나 있다. WHERE 절에 썼을 때 이 행이 출력되는 조건은?",
   "code": "[T]\nA    | B\n-----+----\nNULL | 10",
   "choices": [
    "A > 5 AND B = 10",
    "NOT (A > 5)",
    "A > 5 OR B = 10",
    "A = NULL OR B <> 10"
   ],
   "answer": 2,
   "explanation": "A > 5는 A가 NULL이므로 UNKNOWN이다. UNKNOWN OR TRUE는 TRUE라서 이 조건만 행을 출력한다. UNKNOWN AND TRUE는 UNKNOWN, NOT UNKNOWN도 UNKNOWN이고, A = NULL은 UNKNOWN, B <> 10은 FALSE라 OR 결과도 UNKNOWN이다.",
   "difficulty": 3
  },
  {
   "id": "sq2-u01-c09-q1",
   "conceptId": "sq2-u01-c09",
   "type": "mc",
   "stem": "다음 테이블에 SQL을 실행한 결과 (C1, C2, C3)로 옳은 것은?",
   "code": "[EMP]\nENAME | DEPTNO | COMM\n------+--------+------\nA     | 10     | NULL\nB     | 10     | 300\nC     | 20     | NULL\nD     | 20     | 500\nE     | 30     | 0\nF     | NULL   | NULL\n\nSELECT COUNT(*)               AS C1,\n       COUNT(COMM)            AS C2,\n       COUNT(DISTINCT DEPTNO) AS C3\nFROM EMP;",
   "choices": [
    "(6, 3, 3)",
    "(6, 2, 4)",
    "(6, 3, 4)",
    "(3, 3, 3)"
   ],
   "answer": 0,
   "explanation": "COUNT(*)는 NULL 행까지 모두 세어 6이다. COUNT(COMM)은 NULL이 아닌 300, 500, 0의 3건이다(0은 NULL이 아니다). COUNT(DISTINCT DEPTNO)는 NULL을 뺀 10, 20, 30의 3가지이다.",
   "difficulty": 2
  },
  {
   "id": "sq2-u01-c09-q2",
   "conceptId": "sq2-u01-c09",
   "type": "mc",
   "stem": "다음 테이블에 SQL을 실행한 결과 (X, Y)로 옳은 것은?",
   "code": "[T]\nA    | B\n-----+-----\n10   | NULL\n20   | 5\nNULL | 15\n\nSELECT SUM(A) + SUM(B) AS X,\n       SUM(A + B)      AS Y\nFROM T;",
   "choices": [
    "(50, 50)",
    "(NULL, 25)",
    "(50, 25)",
    "(30, 25)"
   ],
   "answer": 2,
   "explanation": "X는 칼럼별로 NULL을 빼고 합해 SUM(A) = 30, SUM(B) = 20이므로 50이다. Y는 행마다 A + B를 먼저 계산하는데, 첫째와 셋째 행은 NULL이 끼어 결과가 NULL이 되어 합계에서 빠진다. 둘째 행의 25만 남는다.",
   "difficulty": 2
  },
  {
   "id": "sq2-u01-c09-q3",
   "conceptId": "sq2-u01-c09",
   "type": "mc",
   "stem": "다음 테이블에 SQL을 실행했을 때 결과의 행 수와, DEPTNO가 20인 행의 (CNT, AVG_SAL)로 옳은 것은?",
   "code": "[EMP]\nENAME | DEPTNO | SAL\n------+--------+------\nA     | 10     | 1000\nB     | 10     | 2000\nC     | 20     | 1500\nD     | 20     | NULL\nE     | 30     | 3000\nF     | NULL   | 2500\n\nSELECT DEPTNO, COUNT(*) AS CNT, AVG(SAL) AS AVG_SAL\nFROM EMP\nGROUP BY DEPTNO;",
   "choices": [
    "3행, (2, 750)",
    "4행, (1, 1500)",
    "4행, (2, 750)",
    "4행, (2, 1500)"
   ],
   "answer": 3,
   "explanation": "DEPTNO가 NULL인 F도 하나의 그룹이 되므로 10, 20, 30, NULL의 4행이다. 20번 그룹은 행이 2개라 COUNT(*)는 2이고, AVG는 NULL을 빼고 1500 / 1 = 1500이다. NULL을 0으로 보고 나누면 750이 되는데 이는 틀린 계산이다.",
   "difficulty": 3
  },
  {
   "id": "sq2-u01-c09-q4",
   "conceptId": "sq2-u01-c09",
   "type": "mc",
   "stem": "다음 중 실행 시 오류가 발생하는 SQL은? (EMP 테이블에는 ENAME, DEPTNO, SAL 칼럼이 있다)",
   "choices": [
    "SELECT DEPTNO, SUM(SAL) FROM EMP GROUP BY DEPTNO;",
    "SELECT SUM(SAL) FROM EMP GROUP BY DEPTNO;",
    "SELECT DEPTNO, ENAME, SUM(SAL) FROM EMP GROUP BY DEPTNO;",
    "SELECT COUNT(*), MAX(SAL) FROM EMP;"
   ],
   "answer": 2,
   "explanation": "GROUP BY를 쓰면 SELECT 절에는 GROUP BY 칼럼과 집계 함수만 올 수 있다. ENAME은 GROUP BY에 없고 집계 함수로 감싸지도 않았으므로 오류다. GROUP BY 칼럼을 SELECT에서 빼는 것은 허용되고, GROUP BY 없이 집계 함수만 쓰면 전체가 한 그룹이 된다.",
   "difficulty": 1
  },
  {
   "id": "sq2-u01-c09-q5",
   "conceptId": "sq2-u01-c09",
   "type": "mc",
   "stem": "Oracle 19c를 기준으로 GROUP BY 절과 집계 함수에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "GROUP BY 절에 쓴 칼럼이 SELECT 절에 반드시 나와야 하는 것은 아니다.",
    "COUNT(*)를 제외한 집계 함수는 NULL 값을 제외하고 계산한다.",
    "GROUP BY 칼럼 값이 NULL인 행들은 하나의 그룹으로 묶인다.",
    "GROUP BY 절에는 SELECT 절에서 지정한 ALIAS를 사용할 수 있다."
   ],
   "answer": 3,
   "explanation": "GROUP BY 절은 SELECT 절보다 먼저 처리되므로 Oracle 19c까지는 SELECT 절의 ALIAS를 쓸 수 없다. 나머지 설명은 옳다.",
   "difficulty": 2
  },
  {
   "id": "sq2-u01-c09-q6",
   "conceptId": "sq2-u01-c09",
   "type": "mc",
   "stem": "EMP 테이블에 DEPTNO가 99인 행이 없을 때, 두 SQL의 실행 결과로 옳은 것은?",
   "code": "(가) SELECT COUNT(*), SUM(SAL)\n     FROM EMP\n     WHERE DEPTNO = 99;\n\n(나) SELECT DEPTNO, COUNT(*)\n     FROM EMP\n     WHERE DEPTNO = 99\n     GROUP BY DEPTNO;",
   "choices": [
    "(가) 1행 (0, NULL)  (나) 0행",
    "(가) 1행 (0, 0)  (나) 1행 (99, 0)",
    "(가) 0행  (나) 0행",
    "(가) 1행 (0, NULL)  (나) 1행 (99, 0)"
   ],
   "answer": 0,
   "explanation": "GROUP BY가 없으면 대상 행이 없어도 전체를 한 그룹으로 보아 1행을 돌려주며, COUNT(*)는 0, SUM은 NULL이다. GROUP BY가 있으면 만들어진 그룹이 하나도 없으므로 결과는 0행이다.",
   "difficulty": 3
  },
  {
   "id": "sq2-u01-c10-q1",
   "conceptId": "sq2-u01-c10",
   "type": "mc",
   "stem": "SELECT 문의 논리적 처리 순서로 옳은 것은?",
   "choices": [
    "SELECT → FROM → WHERE → GROUP BY → HAVING → ORDER BY",
    "FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY",
    "FROM → WHERE → HAVING → GROUP BY → SELECT → ORDER BY",
    "FROM → SELECT → WHERE → GROUP BY → HAVING → ORDER BY"
   ],
   "answer": 1,
   "explanation": "테이블을 읽고(FROM) 행을 거른 뒤(WHERE) 그룹을 만들고(GROUP BY) 그룹을 거른 다음(HAVING) 출력값을 계산하고(SELECT) 마지막에 정렬(ORDER BY)한다. 작성 순서인 SELECT가 맨 앞에 오는 보기는 처리 순서가 아니다.",
   "difficulty": 1
  },
  {
   "id": "sq2-u01-c10-q2",
   "conceptId": "sq2-u01-c10",
   "type": "mc",
   "stem": "다음 테이블에 SQL을 실행한 결과로 옳은 것은?",
   "code": "[EMP]\nENAME | DEPTNO | SAL\n------+--------+-----\nA     | 10     | 800\nB     | 10     | 2500\nC     | 10     | 1300\nD     | 20     | 3000\nE     | 20     | 1100\nF     | 30     | 2800\n\nSELECT DEPTNO, SUM(SAL) AS TOT\nFROM EMP\nGROUP BY DEPTNO\nHAVING COUNT(*) >= 2;",
   "choices": [
    "(10, 4600), (20, 4100)",
    "(10, 4600), (20, 4100), (30, 2800)",
    "(10, 4600)",
    "(20, 4100), (30, 2800)"
   ],
   "answer": 0,
   "explanation": "부서별 행 수는 10번 3개, 20번 2개, 30번 1개이다. HAVING COUNT(*) >= 2를 만족하는 10번(800 + 2500 + 1300 = 4600)과 20번(3000 + 1100 = 4100)만 남는다.",
   "difficulty": 2
  },
  {
   "id": "sq2-u01-c10-q3",
   "conceptId": "sq2-u01-c10",
   "type": "mc",
   "stem": "다음 테이블에 SQL을 실행한 결과로 출력되는 JOB을 모두 고른 것은?",
   "code": "[EMP]\nENAME | JOB     | SAL\n------+---------+-----\nA     | CLERK   | 800\nB     | MANAGER | 2500\nC     | CLERK   | 1300\nD     | ANALYST | 3000\nE     | CLERK   | 1100\nF     | MANAGER | 2800\n\nSELECT JOB, AVG(SAL)\nFROM EMP\nWHERE SAL >= 1000\nGROUP BY JOB\nHAVING AVG(SAL) > 2000;",
   "choices": [
    "MANAGER",
    "CLERK, MANAGER, ANALYST",
    "MANAGER, ANALYST",
    "ANALYST"
   ],
   "answer": 2,
   "explanation": "WHERE에서 SAL이 800인 A가 먼저 빠진다. 남은 행으로 그룹을 만들면 CLERK 평균 (1300 + 1100) / 2 = 1200, MANAGER 평균 2650, ANALYST 평균 3000이다. HAVING에서 2000을 넘는 MANAGER와 ANALYST만 남는다.",
   "difficulty": 2
  },
  {
   "id": "sq2-u01-c10-q4",
   "conceptId": "sq2-u01-c10",
   "type": "mc",
   "stem": "다음 중 실행 시 오류가 발생하는 SQL은? (EMP 테이블에는 DEPTNO, SAL 칼럼이 있다)",
   "choices": [
    "SELECT DEPTNO, SUM(SAL) AS TOT FROM EMP GROUP BY DEPTNO ORDER BY TOT;",
    "SELECT DEPTNO, SUM(SAL) FROM EMP GROUP BY DEPTNO HAVING MAX(SAL) > 3000;",
    "SELECT DEPTNO, SUM(SAL) FROM EMP WHERE SAL > 1000 GROUP BY DEPTNO;",
    "SELECT DEPTNO, SUM(SAL) FROM EMP WHERE SUM(SAL) > 5000 GROUP BY DEPTNO;"
   ],
   "answer": 3,
   "explanation": "WHERE 절은 GROUP BY보다 먼저 처리되므로 집계 함수를 쓸 수 없다. 합계 조건은 HAVING SUM(SAL) > 5000으로 써야 한다. ORDER BY에서 ALIAS를 쓰는 것, HAVING에 SELECT에 없는 집계 함수를 쓰는 것은 모두 허용된다.",
   "difficulty": 2
  },
  {
   "id": "sq2-u01-c10-q5",
   "conceptId": "sq2-u01-c10",
   "type": "mc",
   "stem": "전체 행이 6개인 EMP 테이블에 두 SQL을 실행한 결과로 옳은 것은?",
   "code": "(가) SELECT COUNT(*) FROM EMP HAVING COUNT(*) > 10;\n(나) SELECT COUNT(*) FROM EMP HAVING COUNT(*) > 5;",
   "choices": [
    "(가) 오류  (나) 오류",
    "(가) 0행  (나) 값이 6인 1행",
    "(가) 값이 0인 1행  (나) 값이 6인 1행",
    "(가) 값이 6인 1행  (나) 값이 6인 1행"
   ],
   "answer": 1,
   "explanation": "GROUP BY 없이 HAVING을 쓰면 테이블 전체가 하나의 그룹이 된다. 그 그룹의 COUNT(*)는 6이므로 (가)의 조건 6 > 10은 거짓이라 그룹이 걸러져 0행, (나)의 조건 6 > 5는 참이라 6이 출력된다.",
   "difficulty": 3
  },
  {
   "id": "sq2-u01-c10-q6",
   "conceptId": "sq2-u01-c10",
   "type": "mc",
   "stem": "Oracle 19c를 기준으로 SELECT 절에서 지정한 칼럼 ALIAS를 사용할 수 있는 절은?",
   "choices": [
    "WHERE 절",
    "GROUP BY 절",
    "ORDER BY 절",
    "HAVING 절"
   ],
   "answer": 2,
   "explanation": "ALIAS는 SELECT 절이 처리될 때 만들어진다. SELECT보다 나중에 처리되는 절은 ORDER BY뿐이므로 ORDER BY에서만 ALIAS를 쓸 수 있다. WHERE, GROUP BY, HAVING은 SELECT보다 먼저 처리된다.",
   "difficulty": 1
  },
  {
   "id": "sq2-u01-c11-q1",
   "conceptId": "sq2-u01-c11",
   "type": "mc",
   "stem": "다음 테이블에 Oracle에서 SQL을 실행했을 때 출력되는 ENAME의 순서로 옳은 것은?",
   "code": "[EMP]\nENAME | SAL\n------+------\nA     | 3000\nB     | NULL\nC     | 1500\nD     | 2000\n\nSELECT ENAME FROM EMP ORDER BY SAL;",
   "choices": [
    "B, C, D, A",
    "C, D, A, B",
    "A, D, C, B",
    "B, A, D, C"
   ],
   "answer": 1,
   "explanation": "ORDER BY의 기본값은 ASC이고, Oracle은 NULL을 가장 큰 값으로 보므로 오름차순에서 NULL은 맨 뒤에 온다. 1500(C), 2000(D), 3000(A), NULL(B) 순이다.",
   "difficulty": 1
  },
  {
   "id": "sq2-u01-c11-q2",
   "conceptId": "sq2-u01-c11",
   "type": "mc",
   "stem": "다음 테이블에 Oracle에서 SQL을 실행했을 때 출력되는 ENAME의 순서로 옳은 것은?",
   "code": "[EMP]\nENAME | DEPTNO | SAL\n------+--------+------\nA     | 10     | 3000\nB     | 20     | NULL\nC     | 10     | 1500\nD     | 20     | 2000\nE     | 10     | NULL\n\nSELECT ENAME\nFROM EMP\nORDER BY DEPTNO, SAL DESC;",
   "choices": [
    "A, C, E, D, B",
    "E, A, C, B, D",
    "A, C, E, B, D",
    "E, C, A, B, D"
   ],
   "answer": 1,
   "explanation": "DEPTNO는 방향을 생략했으므로 오름차순, SAL은 내림차순이다. Oracle은 DESC에서 NULL을 맨 앞에 두므로 10번 부서는 E(NULL), A(3000), C(1500), 20번 부서는 B(NULL), D(2000) 순이다.",
   "difficulty": 2
  },
  {
   "id": "sq2-u01-c11-q3",
   "conceptId": "sq2-u01-c11",
   "type": "mc",
   "stem": "다음 SQL을 Oracle과 SQL Server에서 각각 실행했을 때 첫 번째로 출력되는 ENAME을 순서대로 나열한 것은?",
   "code": "[EMP]\nENAME | SAL\n------+------\nA     | 3000\nB     | NULL\nC     | 1500\nD     | 2000\n\nSELECT ENAME FROM EMP ORDER BY SAL ASC;",
   "choices": [
    "Oracle: B, SQL Server: B",
    "Oracle: B, SQL Server: C",
    "Oracle: C, SQL Server: C",
    "Oracle: C, SQL Server: B"
   ],
   "answer": 3,
   "explanation": "Oracle은 NULL을 가장 큰 값으로 보아 오름차순에서 맨 뒤에 두므로 가장 작은 1500의 C가 먼저 나온다. SQL Server는 NULL을 가장 작은 값으로 보아 오름차순에서 맨 앞에 두므로 B가 먼저 나온다.",
   "difficulty": 2
  },
  {
   "id": "sq2-u01-c11-q4",
   "conceptId": "sq2-u01-c11",
   "type": "mc",
   "stem": "다음 테이블에 SQL을 실행했을 때 출력되는 ENAME의 순서로 옳은 것은?",
   "code": "[EMP]\nENAME | SAL\n------+-----\nKIM   | 300\nLEE   | 250\nPARK  | 300\nCHOI  | 200\n\nSELECT ENAME, SAL * 12 AS ANNUAL\nFROM EMP\nORDER BY 2 DESC, ENAME;",
   "choices": [
    "PARK, KIM, LEE, CHOI",
    "CHOI, LEE, KIM, PARK",
    "KIM, PARK, LEE, CHOI",
    "KIM, LEE, PARK, CHOI"
   ],
   "answer": 2,
   "explanation": "ORDER BY 2는 SELECT 목록의 두 번째 칼럼인 ANNUAL을 뜻한다. ANNUAL 내림차순으로 3600(KIM, PARK), 3000(LEE), 2400(CHOI) 순이고, 같은 3600인 KIM과 PARK는 ENAME 오름차순으로 KIM이 먼저다.",
   "difficulty": 2
  },
  {
   "id": "sq2-u01-c11-q5",
   "conceptId": "sq2-u01-c11",
   "type": "mc",
   "stem": "Oracle에서 오류 없이 실행되는 SQL은? (EMP 테이블에는 ENAME, DEPTNO, SAL 칼럼이 있다)",
   "choices": [
    "SELECT ENAME, SAL FROM EMP ORDER BY 3;",
    "SELECT DISTINCT DEPTNO FROM EMP ORDER BY ENAME;",
    "SELECT DEPTNO, SUM(SAL) FROM EMP GROUP BY DEPTNO ORDER BY SAL;",
    "SELECT ENAME FROM EMP ORDER BY SAL DESC;"
   ],
   "answer": 3,
   "explanation": "GROUP BY나 DISTINCT가 없으면 SELECT 절에 없는 칼럼(SAL)으로도 정렬할 수 있다. SELECT 목록이 2개인데 순서 번호 3을 쓰면 오류, DISTINCT를 쓰면 SELECT 목록에 없는 ENAME으로 정렬할 수 없고, GROUP BY를 쓰면 GROUP BY 칼럼도 집계 함수도 아닌 SAL로 정렬할 수 없다.",
   "difficulty": 2
  },
  {
   "id": "sq2-u01-c11-q6",
   "conceptId": "sq2-u01-c11",
   "type": "mc",
   "stem": "다음 테이블에 Oracle에서 SQL을 실행했을 때 출력되는 ENAME의 순서로 옳은 것은?",
   "code": "[EMP]\nENAME | COMM\n------+------\nA     | 300\nB     | NULL\nC     | 0\nD     | 500\n\nSELECT ENAME FROM EMP ORDER BY COMM DESC NULLS LAST;",
   "choices": [
    "D, A, C, B",
    "B, D, A, C",
    "C, A, D, B",
    "B, C, A, D"
   ],
   "answer": 0,
   "explanation": "DESC이므로 큰 값부터 500(D), 300(A), 0(C) 순이다. Oracle의 DESC 기본값은 NULLS FIRST이지만 NULLS LAST를 지정했으므로 NULL인 B가 맨 뒤로 간다.",
   "difficulty": 2
  },
  {
   "id": "sq2-u01-c12-q1",
   "conceptId": "sq2-u01-c12",
   "type": "mc",
   "stem": "다음 두 테이블에 SQL을 실행했을 때 결과로 옳은 것은?",
   "code": "[EMP]                    [DEPT]\nEMPNO | ENAME | DEPTNO   DEPTNO | DNAME | LOC\n------+-------+-------   -------+-------+------\n1     | KIM   | 10       10     | SALES | SEOUL\n2     | LEE   | 20       20     | DEV   | BUSAN\n3     | PARK  | 10       30     | HR    | SEOUL\n4     | CHOI  | NULL\n5     | JUNG  | 50\n\nSELECT E.ENAME, D.DNAME\nFROM EMP E, DEPT D\nWHERE E.DEPTNO = D.DEPTNO;",
   "choices": [
    "(KIM, SALES), (LEE, DEV), (PARK, SALES)",
    "(KIM, SALES), (LEE, DEV), (PARK, SALES), (CHOI, NULL), (JUNG, NULL)",
    "(KIM, SALES), (LEE, DEV), (PARK, SALES), (NULL, HR)",
    "(KIM, SALES), (LEE, DEV)"
   ],
   "answer": 0,
   "explanation": "EQUI JOIN은 DEPTNO 값이 양쪽에 모두 있는 행끼리만 연결한다. CHOI는 DEPTNO가 NULL이고 JUNG의 50은 DEPT에 없으므로 빠지며, 사원이 없는 HR도 나오지 않는다. 같은 부서의 KIM과 PARK는 각각 SALES와 연결된다.",
   "difficulty": 2
  },
  {
   "id": "sq2-u01-c12-q2",
   "conceptId": "sq2-u01-c12",
   "type": "mc",
   "stem": "5개 행이 있는 EMP 테이블과 3개 행이 있는 DEPT 테이블에 다음 SQL을 실행했을 때 결과 행 수는?",
   "code": "SELECT E.ENAME, D.DNAME\nFROM EMP E, DEPT D;",
   "choices": [
    "3",
    "5",
    "8",
    "15"
   ],
   "answer": 3,
   "explanation": "조인 조건이 없으면 한 테이블의 모든 행이 다른 테이블의 모든 행과 연결되는 카티션 곱이 생긴다. 행 수는 5 x 3 = 15이다.",
   "difficulty": 1
  },
  {
   "id": "sq2-u01-c12-q3",
   "conceptId": "sq2-u01-c12",
   "type": "mc",
   "stem": "EMP(EMPNO, ENAME, DEPTNO)와 DEPT(DEPTNO, DNAME) 테이블이 있을 때, Oracle에서 오류 없이 실행되는 SQL은?",
   "choices": [
    "SELECT EMP.ENAME, D.DNAME FROM EMP E, DEPT D WHERE E.DEPTNO = D.DEPTNO;",
    "SELECT E.ENAME, DEPTNO FROM EMP E, DEPT D WHERE E.DEPTNO = D.DEPTNO;",
    "SELECT E.ENAME, D.DNAME FROM EMP AS E, DEPT AS D WHERE E.DEPTNO = D.DEPTNO;",
    "SELECT E.ENAME, D.DNAME FROM EMP E, DEPT D WHERE E.DEPTNO = D.DEPTNO;"
   ],
   "answer": 3,
   "explanation": "ALIAS를 지정하면 그 SQL 안에서는 ALIAS만 써야 하므로 EMP.ENAME은 오류다. DEPTNO는 두 테이블에 모두 있어 접두사 없이 쓰면 모호성 오류가 난다. Oracle은 테이블 ALIAS 앞에 AS를 허용하지 않는다.",
   "difficulty": 2
  },
  {
   "id": "sq2-u01-c12-q4",
   "conceptId": "sq2-u01-c12",
   "type": "mc",
   "stem": "4개의 테이블을 조인하여 카티션 곱 없이 결과를 얻으려고 할 때 필요한 조인 조건의 최소 개수는?",
   "choices": [
    "2",
    "3",
    "4",
    "6"
   ],
   "answer": 1,
   "explanation": "N개의 테이블을 조인하려면 최소 N-1개의 조인 조건이 필요하다. 테이블이 4개이므로 3개가 필요하다. 조건이 하나라도 빠지면 그 부분에서 카티션 곱이 생긴다.",
   "difficulty": 1
  },
  {
   "id": "sq2-u01-c12-q5",
   "conceptId": "sq2-u01-c12",
   "type": "mc",
   "stem": "다음 두 테이블에 SQL을 실행했을 때 결과 행 수는?",
   "code": "[EMP]                    [DEPT]\nEMPNO | ENAME | DEPTNO   DEPTNO | DNAME | LOC\n------+-------+-------   -------+-------+------\n1     | KIM   | 10       10     | SALES | SEOUL\n2     | LEE   | 20       20     | DEV   | BUSAN\n3     | PARK  | 10       30     | HR    | SEOUL\n4     | CHOI  | NULL\n5     | JUNG  | 50\n\nSELECT E.ENAME, D.LOC\nFROM EMP E, DEPT D\nWHERE E.DEPTNO = D.DEPTNO\n  AND D.LOC = 'SEOUL';",
   "choices": [
    "1",
    "2",
    "3",
    "4"
   ],
   "answer": 1,
   "explanation": "조인 조건으로 연결되는 행은 (KIM, SEOUL), (LEE, BUSAN), (PARK, SEOUL)이고, 여기서 LOC가 SEOUL인 KIM과 PARK만 남아 2행이다. HR도 SEOUL이지만 연결될 사원이 없어 나오지 않는다.",
   "difficulty": 2
  },
  {
   "id": "sq2-u01-c12-q6",
   "conceptId": "sq2-u01-c12",
   "type": "mc",
   "stem": "조인에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "EQUI JOIN은 반드시 PK와 FK 관계로 정의된 칼럼끼리만 수행할 수 있다.",
    "EQUI JOIN은 조인 조건에 등호(=)를 사용하는 조인이다.",
    "조인 조건 없이 두 테이블을 FROM 절에 나열하면 카티션 곱이 생긴다.",
    "두 테이블에 같은 이름의 칼럼이 있으면 테이블명이나 ALIAS를 붙여 구분해야 한다."
   ],
   "answer": 0,
   "explanation": "조인은 PK·FK 관계가 정의되어 있지 않아도 값이 서로 연관되어 있으면 수행할 수 있다. 나머지 설명은 옳다.",
   "difficulty": 2
  },
  {
   "id": "sq2-u01-c13-q1",
   "conceptId": "sq2-u01-c13",
   "type": "mc",
   "stem": "다음 두 테이블에 SQL을 실행했을 때 GRADE가 2인 사원을 모두 고른 것은?",
   "code": "[EMP]               [SALGRADE]\nENAME | SAL          GRADE | LOSAL | HISAL\n------+-----         ------+-------+------\nKIM   | 800          1     | 700   | 1200\nLEE   | 1250         2     | 1201  | 1400\nPARK  | 2975         3     | 1401  | 2000\nCHOI  | 1300         4     | 2001  | 3000\nJUNG  | 5000         5     | 3001  | 9999\n\nSELECT E.ENAME, S.GRADE\nFROM EMP E, SALGRADE S\nWHERE E.SAL BETWEEN S.LOSAL AND S.HISAL;",
   "choices": [
    "LEE",
    "LEE, CHOI",
    "KIM, LEE, CHOI",
    "CHOI, PARK"
   ],
   "answer": 1,
   "explanation": "급여가 1201 이상 1400 이하인 사원이 GRADE 2와 연결된다. LEE(1250)와 CHOI(1300)가 해당한다. KIM(800)은 1등급, PARK(2975)는 4등급, JUNG(5000)은 5등급이다.",
   "difficulty": 2
  },
  {
   "id": "sq2-u01-c13-q2",
   "conceptId": "sq2-u01-c13",
   "type": "mc",
   "stem": "다음 두 테이블에 Oracle에서 SQL을 실행한 결과에 대한 설명으로 옳은 것은?",
   "code": "[EMP]                  [DEPT]\nENAME | DEPTNO         DEPTNO | DNAME\n------+-------         -------+------\nKIM   | 10             10     | SALES\nLEE   | 20             20     | DEV\nPARK  | 10             30     | HR\nCHOI  | 30             40     | OPS\nJUNG  | NULL\n\nSELECT D.DNAME, E.ENAME\nFROM EMP E, DEPT D\nWHERE E.DEPTNO(+) = D.DEPTNO;",
   "choices": [
    "결과는 4행이며, 부서가 없는 JUNG은 나오지 않는다.",
    "결과는 5행이며, JUNG 행의 DNAME이 NULL로 나온다.",
    "결과는 5행이며, OPS 행의 ENAME이 NULL로 나온다.",
    "결과는 6행이며, JUNG 행과 OPS 행이 모두 나온다."
   ],
   "answer": 2,
   "explanation": "(+)가 EMP 쪽에 붙었으므로 EMP가 모자란 쪽이고, DEPT의 모든 행이 나온다. SALES(KIM, PARK), DEV(LEE), HR(CHOI)에 사원이 없는 OPS가 ENAME NULL로 더해져 5행이다. DEPTNO가 NULL인 JUNG은 어느 부서와도 연결되지 않아 나오지 않는다.",
   "difficulty": 2
  },
  {
   "id": "sq2-u01-c13-q3",
   "conceptId": "sq2-u01-c13",
   "type": "mc",
   "stem": "다음 세 테이블에 SQL을 실행했을 때 결과로 옳은 것은?",
   "code": "[EMP]                       [DEPT]\nENAME | SAL  | DEPTNO       DEPTNO | DNAME | LOC\n------+------+-------       -------+-------+--------\nKIM   | 800  | 10           10     | SALES | SEOUL\nLEE   | 1250 | 20           20     | DEV   | BUSAN\nPARK  | 2975 | 10           30     | HR    | SEOUL\nCHOI  | 1300 | 30           40     | OPS   | DAEJEON\nJUNG  | 5000 | NULL\n\n[SALGRADE]\nGRADE | LOSAL | HISAL\n------+-------+------\n1     | 700   | 1200\n2     | 1201  | 1400\n3     | 1401  | 2000\n4     | 2001  | 3000\n5     | 3001  | 9999\n\nSELECT E.ENAME, D.DNAME, S.GRADE\nFROM EMP E, DEPT D, SALGRADE S\nWHERE E.DEPTNO = D.DEPTNO\n  AND E.SAL BETWEEN S.LOSAL AND S.HISAL\n  AND D.LOC = 'SEOUL';",
   "choices": [
    "(KIM, SALES, 1), (PARK, SALES, 4), (CHOI, HR, 2)",
    "(KIM, SALES, 1), (PARK, SALES, 4)",
    "(KIM, SALES, 1), (PARK, SALES, 4), (CHOI, HR, 2), (JUNG, NULL, 5)",
    "(KIM, SALES, 1), (LEE, DEV, 2), (PARK, SALES, 4), (CHOI, HR, 2)"
   ],
   "answer": 0,
   "explanation": "세 조건을 모두 만족해야 한다. SEOUL에 있는 부서는 SALES(10)와 HR(30)이므로 KIM, PARK, CHOI가 남고, 각자 급여 범위에 맞는 등급 1, 4, 2와 연결된다. LEE는 BUSAN이라 빠지고, DEPTNO가 NULL인 JUNG은 부서와 조인되지 않는다.",
   "difficulty": 2
  },
  {
   "id": "sq2-u01-c13-q4",
   "conceptId": "sq2-u01-c13",
   "type": "mc",
   "stem": "다음 두 테이블에 Oracle에서 두 SQL을 실행했을 때 각각의 결과 행 수로 옳은 것은?",
   "code": "[EMP]                         [DEPT]\nENAME | SAL  | DEPTNO          DEPTNO | DNAME\n------+------+-------          -------+------\nKIM   | 800  | 10              10     | SALES\nLEE   | 1250 | 20              20     | DEV\nPARK  | 2975 | 10              30     | HR\nCHOI  | 1300 | 30              40     | OPS\nJUNG  | 5000 | NULL\n\n(가) SELECT D.DNAME, E.ENAME FROM EMP E, DEPT D\n     WHERE E.DEPTNO(+) = D.DEPTNO AND E.SAL > 2000;\n(나) SELECT D.DNAME, E.ENAME FROM EMP E, DEPT D\n     WHERE E.DEPTNO(+) = D.DEPTNO AND E.SAL(+) > 2000;",
   "choices": [
    "(가) 4행  (나) 4행",
    "(가) 1행  (나) 1행",
    "(가) 4행  (나) 1행",
    "(가) 1행  (나) 4행"
   ],
   "answer": 3,
   "explanation": "(가)는 EMP 쪽 상수 조건 E.SAL > 2000에 (+)가 없어 NULL로 채워진 행이 이 조건에서 걸러진다. 결과적으로 일반 조인처럼 (SALES, PARK) 1행만 남는다. (나)는 상수 조건에도 (+)를 붙여 OUTER JOIN이 유지되므로 4개 부서가 모두 나오고, 2000 초과 사원이 있는 SALES만 PARK과 연결되며 나머지 3개 부서는 ENAME이 NULL이다.",
   "difficulty": 3
  },
  {
   "id": "sq2-u01-c13-q5",
   "conceptId": "sq2-u01-c13",
   "type": "mc",
   "stem": "Oracle의 OUTER JOIN 표기 (+)에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "(+)는 조인 조건에서 결과에 모든 행을 출력하려는 테이블 쪽 칼럼에 붙인다.",
    "WHERE E.DEPTNO = D.DEPTNO(+)는 EMP의 모든 행을 출력한다.",
    "(+)가 붙은 조건은 OR로 다른 조건과 묶을 수 없다.",
    "(+)는 하나의 조인 조건에서 양쪽 칼럼에 동시에 붙일 수 없다."
   ],
   "answer": 0,
   "explanation": "(+)는 데이터가 모자라 NULL로 채워질 쪽 칼럼에 붙이며, 모든 행이 출력되는 쪽은 (+)가 붙지 않은 반대편 테이블이다. 나머지 설명은 옳다.",
   "difficulty": 2
  }
 ]
}
);
