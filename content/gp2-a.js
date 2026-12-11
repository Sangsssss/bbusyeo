window.BB_CONTENT.push(
{
 "file": "gp2-a",
 "concepts": [
  {
   "id": "gp2-u01-c01",
   "summary": "SELECT ~ FROM ~ WHERE ~ ORDER BY의 기본 형식과 DISTINCT, LIKE·IN·BETWEEN·IS NULL 조건을 정확한 철자로 쓰는 법이다. 실기는 SQL을 직접 쓰거나 빈칸을 채우게 하므로 키워드, 작은따옴표, 절의 순서를 그대로 외워야 한다.",
   "body": "## 실기에서 SQL을 쓰는 법\n정보처리기사 실기는 필답형이다. 요구사항을 읽고 SQL 문을 직접 쓰거나, 쿼리의 빈칸에 들어갈 키워드를 쓰거나, 주어진 테이블에 쿼리를 실행한 결과를 쓴다. 보기를 고르는 시험이 아니므로 키워드의 철자와 절의 순서를 정확히 외워 두어야 한다.\n\n- SQL 키워드는 대소문자를 구분하지 않는다. `select`와 `SELECT`는 같다.\n- 문자열 값은 작은따옴표로 감싸고(`'컴공'`), 숫자는 따옴표 없이 쓴다(`학년 = 3`).\n- 열이 여러 개면 쉼표로 구분하고, 문장 끝에는 세미콜론(;)을 붙인다.\n\n## 기본 형식\n```\nSELECT [DISTINCT] 열1, 열2 [AS 별칭]\nFROM 테이블\n[WHERE 조건]\n[ORDER BY 열 [ASC | DESC], ...];\n```\n\n| 절 | 역할 | 처리 순서 |\n|---|---|---|\n| FROM | 조회할 테이블 지정 | 1 |\n| WHERE | 조건을 만족하는 행만 남김 | 2 |\n| SELECT | 출력할 열 선택, DISTINCT면 중복 행 제거 | 3 |\n| ORDER BY | 결과 정렬 | 4 |\n\n- `SELECT *`는 모든 열을 뜻한다.\n- `SELECT 점수 AS 성적`처럼 AS 뒤에 결과 열의 별칭을 쓴다. AS는 생략할 수 있다.\n- DISTINCT는 SELECT 바로 뒤에 한 번만 쓴다. `SELECT DISTINCT 학과, 학년`은 (학과, 학년) 값의 조합이 같은 행만 하나로 합친다.\n- GROUP BY·HAVING은 다음 개념에서 다룬다.\n\n## WHERE 조건 연산자\n| 연산자 | 의미 | 예 |\n|---|---|---|\n| =, <>, >, >=, <, <= | 비교 (<>는 같지 않음) | 학년 <> 4 |\n| AND, OR, NOT | 논리 연산. 우선순위는 NOT → AND → OR | 학년 = 3 AND 점수 >= 80 |\n| BETWEEN a AND b | a 이상 b 이하 (양 끝 포함) | 점수 BETWEEN 70 AND 80 |\n| IN (값1, 값2, ...) | 목록 중 하나와 같음 | 학과 IN ('컴공', '전자') |\n| LIKE '패턴' | 문자 패턴과 일치 | 이름 LIKE '김%' |\n| IS NULL, IS NOT NULL | NULL인지 검사 | 연락처 IS NULL |\n\n- 부정형은 NOT BETWEEN, NOT IN, NOT LIKE, IS NOT NULL로 쓴다.\n- BETWEEN a AND b는 `>= a AND <= b`와 같으므로 작은 값을 앞에 쓴다. `BETWEEN 80 AND 70`을 만족하는 행은 없다.\n- IN은 OR를 줄여 쓴 것이다. `학과 IN ('컴공', '전자')`는 `학과 = '컴공' OR 학과 = '전자'`와 같다.\n- NULL은 '값이 없음'이므로 `= NULL`로 비교하면 어떤 행도 참이 되지 않는다. 반드시 `IS NULL`로 쓴다.\n- AND가 OR보다 먼저 계산된다. `학과 = '경영' OR 학과 = '전자' AND 점수 >= 90`은 `학과 = '경영' OR (학과 = '전자' AND 점수 >= 90)`이다. 다른 뜻이면 괄호를 친다.\n\n## LIKE 패턴\n`%`는 0개 이상의 아무 문자, `_`는 정확히 1개의 아무 문자다.\n\n| 패턴 | 뜻 | 일치하는 예 |\n|---|---|---|\n| '김%' | 김으로 시작 | 김, 김철수 |\n| '%수' | 수로 끝남 | 이수, 박민수 |\n| '%영%' | 영을 포함 | 영희, 김영수, 정다영 |\n| '_영%' | 두 번째 글자가 영 | 박영, 이영희 |\n| '김__' | 김으로 시작하는 세 글자 | 김철수 |\n\n`%`는 0글자와도 일치하므로 '_영%'는 두 글자 이름 '박영'과도 일치한다. `=`는 `%`를 패턴이 아닌 문자 그대로 비교하므로 패턴 검색에는 반드시 LIKE를 쓴다.\n\n## ORDER BY\n- ASC는 오름차순(기본값이라 생략 가능), DESC는 내림차순이다.\n- `ORDER BY 학년 DESC, 이름 ASC`는 학년 내림차순으로 정렬하고, 학년이 같으면 이름 오름차순으로 정렬한다.\n- 정렬 방향은 열마다 따로 적용된다. `ORDER BY 학년, 점수 DESC`에서 DESC는 점수에만 붙고 학년은 오름차순이다.\n- ORDER BY는 문장의 맨 끝에 쓴다.\n\n## 요구사항을 SQL로 옮기기\n요구: 학생 테이블에서 3학년 학생의 이름과 점수를 점수가 높은 순으로 조회한다.\n```\nSELECT 이름, 점수\nFROM 학생\nWHERE 학년 = 3\nORDER BY 점수 DESC;\n```\n요구: 이름이 '이'로 시작하는 학생의 모든 속성을 학년 내림차순으로, 학년이 같으면 이름 오름차순으로 조회한다.\n```\nSELECT *\nFROM 학생\nWHERE 이름 LIKE '이%'\nORDER BY 학년 DESC, 이름 ASC;\n```\n요구: 학생들이 속한 학과를 중복 없이 조회한다. → `SELECT DISTINCT 학과 FROM 학생;`\n\n## 자주 틀리는 표기\n| 틀린 표기 | 바른 표기 |\n|---|---|\n| WHERE 연락처 = NULL | WHERE 연락처 IS NULL |\n| WHERE 학과 = '컴공' OR '전자' | WHERE 학과 = '컴공' OR 학과 = '전자' (또는 IN) |\n| WHERE 이름 = '김%' | WHERE 이름 LIKE '김%' |\n| SELECT 이름, DISTINCT 학과 | SELECT DISTINCT 이름, 학과 |\n| WHERE 점수 BETWEEN 90 AND 80 | WHERE 점수 BETWEEN 80 AND 90 |\n\n> 암기: 쓰는 순서는 SELECT → FROM → WHERE → ORDER BY. 문자열은 작은따옴표, NULL은 IS, 패턴은 LIKE, 범위는 BETWEEN, 목록은 IN, 내림차순은 DESC.",
   "keyPoints": [
    "기본 형식은 SELECT [DISTINCT] 열 FROM 테이블 WHERE 조건 ORDER BY 열 [ASC | DESC]; 이고, 처리 순서는 FROM → WHERE → SELECT → ORDER BY다.",
    "DISTINCT는 SELECT 바로 뒤에 쓰며, 열이 여럿이면 값의 조합이 같은 행만 하나로 합친다.",
    "LIKE 패턴에서 %는 0개 이상의 아무 문자, _는 정확히 한 개의 아무 문자다.",
    "BETWEEN a AND b는 a 이상 b 이하(양 끝 포함), IN은 목록 중 하나와 같음이며, NULL 검사는 = NULL이 아니라 IS NULL로 한다.",
    "논리 연산 우선순위는 NOT → AND → OR이다. ORDER BY의 기본값은 ASC이고 정렬 방향은 열마다 따로 지정한다."
   ],
   "sources": [
    {
     "title": "PostgreSQL Documentation - SELECT",
     "url": "https://www.postgresql.org/docs/current/sql-select.html"
    },
    {
     "title": "PostgreSQL Documentation - Lexical Structure (Operator Precedence)",
     "url": "https://www.postgresql.org/docs/current/sql-syntax-lexical.html"
    },
    {
     "title": "Oracle Database 19c SQL Language Reference - About SQL Conditions (Condition Precedence)",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/About-SQL-Conditions.html"
    }
   ]
  },
  {
   "id": "gp2-u01-c02",
   "summary": "COUNT·SUM·AVG·MAX·MIN 집계 함수와 GROUP BY·HAVING으로 그룹별 결과를 구하는 SQL이다. 실기에서는 쿼리를 직접 쓰는 것과 함께, 주어진 테이블에서 결과 행 수나 값을 구하는 문제가 나오므로 WHERE와 HAVING의 처리 순서와 NULL 처리를 정확히 알아야 한다.",
   "body": "## 집계 함수\n집계 함수(그룹 함수)는 여러 행의 값을 모아 하나의 값을 계산한다.\n\n| 함수 | 결과 | NULL 처리 |\n|---|---|---|\n| COUNT(*) | 행의 개수 | NULL이 있는 행도 센다 |\n| COUNT(열) | 그 열 값이 있는 행의 개수 | NULL 제외 |\n| COUNT(DISTINCT 열) | 서로 다른 값의 개수 | NULL 제외 |\n| SUM(열) | 합계 | NULL 제외 |\n| AVG(열) | 평균 | NULL 제외 |\n| MAX(열), MIN(열) | 최댓값, 최솟값 | NULL 제외 |\n\n- AVG는 NULL이 아닌 값의 합을 NULL이 아닌 값의 개수로 나눈다. 수당이 50, NULL, 150이면 AVG(수당)은 200 ÷ 2 = 100이다(3으로 나누지 않는다).\n- NULL을 0으로 보고 계산하려면 `AVG(COALESCE(수당, 0))`처럼 바꿔 쓴다. Oracle에서는 `NVL(수당, 0)`도 같은 뜻이다.\n- 계산할 값이 하나도 없으면 COUNT는 0, SUM·AVG·MAX·MIN은 NULL을 돌려준다.\n- GROUP BY 없이 집계 함수만 쓰면 테이블 전체가 한 그룹이 되어 결과는 1행이다.\n\n## GROUP BY와 HAVING\n```\nSELECT 그룹열, 집계함수(열)\nFROM 테이블\n[WHERE 행 조건]\nGROUP BY 그룹열\n[HAVING 그룹 조건]\n[ORDER BY 열 [ASC | DESC]];\n```\n처리 순서는 FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY다.\n\n| 구분 | WHERE | HAVING |\n|---|---|---|\n| 거르는 대상 | 그룹을 만들기 전의 개별 행 | GROUP BY로 만든 그룹 |\n| 집계 함수 사용 | 쓸 수 없음 | 쓸 수 있음 |\n| 쓰는 위치 | FROM 다음 | GROUP BY 다음 |\n\n- GROUP BY를 쓰면 SELECT 목록에는 GROUP BY에 쓴 열과 집계 함수만 쓴다.\n- `AVG(점수) >= 90`처럼 집계 함수가 들어간 조건은 WHERE가 아니라 HAVING에 쓴다.\n- 그룹 열 값이 NULL인 행들은 NULL끼리 하나의 그룹이 된다.\n- ORDER BY에는 집계 함수나 SELECT의 별칭을 쓸 수 있다.\n\n## 결과 행 수 구하는 순서\n1. WHERE 조건으로 행을 먼저 거른다.\n2. 남은 행을 GROUP BY 열 값별로 묶는다. 그룹 수는 남은 행의 그룹 열 값 종류 수다.\n3. HAVING 조건을 만족하지 않는 그룹을 버린다. 남은 그룹 하나가 결과 1행이다.\n\n[사원] 김(영업, 300, 수당 50), 이(영업, 400, NULL), 박(개발, 500, 100), 최(개발, 450, NULL), 정(개발, 350, 30), 한(인사, 280, NULL)에 다음을 실행한다.\n```\nSELECT 부서, COUNT(*) AS 인원, SUM(급여) AS 합계, COUNT(수당) AS 수당인원\nFROM 사원\nWHERE 급여 >= 300\nGROUP BY 부서\nHAVING COUNT(*) >= 2\nORDER BY 부서;\n```\nWHERE에서 한(280)이 빠져 인사 그룹은 아예 만들어지지 않는다. 영업(2명)과 개발(3명)은 HAVING을 통과한다.\n\n| 부서 | 인원 | 합계 | 수당인원 |\n|---|---|---|---|\n| 개발 | 3 | 1300 | 2 |\n| 영업 | 2 | 700 | 1 |\n\n## 요구사항을 SQL로 옮기기\n요구: 성적 테이블에서 과목별 최저 점수와 최고 점수를 구하되, 평균 점수가 90 이상인 과목만 출력한다. 출력 열 이름은 과목, 최저점수, 최고점수로 한다.\n```\nSELECT 과목, MIN(점수) AS 최저점수, MAX(점수) AS 최고점수\nFROM 성적\nGROUP BY 과목\nHAVING AVG(점수) >= 90;\n```\n요구: 학과별 학생 수를 학생 수가 많은 순으로 출력한다.\n```\nSELECT 학과, COUNT(*) AS 학생수\nFROM 학생\nGROUP BY 학과\nORDER BY COUNT(*) DESC;\n```\n\n## 자주 틀리는 것\n- `WHERE AVG(점수) >= 90`은 오류다. 집계 함수 조건은 HAVING에 쓴다.\n- 쓰는 순서는 GROUP BY 다음에 HAVING이다.\n- `SELECT 이름, 학과, COUNT(*) ... GROUP BY 학과`처럼 그룹 열이 아닌 열(이름)을 SELECT에 넣으면 안 된다.\n- 전체 인원은 COUNT(*)로 센다. COUNT(수당)은 수당이 NULL인 사람을 빼고 센다.\n\n> 암기: 행은 WHERE, 그룹은 HAVING. NULL을 세는 것은 COUNT(*)뿐이다.",
   "keyPoints": [
    "COUNT(*)는 NULL이 있는 행까지 모든 행을 세고, COUNT(열)·SUM·AVG·MAX·MIN은 NULL을 빼고 계산한다.",
    "AVG는 NULL이 아닌 값의 합을 NULL이 아닌 값의 개수로 나눈다.",
    "쓰는 순서는 SELECT ~ FROM ~ WHERE ~ GROUP BY ~ HAVING ~ ORDER BY이고, 처리 순서는 FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY다.",
    "집계 함수가 들어간 조건은 WHERE가 아니라 HAVING에 쓴다.",
    "GROUP BY를 쓰면 SELECT 목록에는 그룹 열과 집계 함수만 쓰며, 그룹 열의 NULL 값들은 하나의 그룹으로 묶인다."
   ],
   "sources": [
    {
     "title": "PostgreSQL Documentation - SELECT (GROUP BY Clause, HAVING Clause)",
     "url": "https://www.postgresql.org/docs/current/sql-select.html"
    },
    {
     "title": "Oracle Database 19c SQL Language Reference - COALESCE",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/COALESCE.html"
    },
    {
     "title": "Oracle Database 19c SQL Language Reference - Nulls",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Nulls.html"
    }
   ]
  },
  {
   "id": "gp2-u01-c03",
   "summary": "두 테이블을 옆으로 잇는 조인(내부·외부·교차), 괄호 안의 SELECT로 조건을 만드는 서브쿼리(IN·EXISTS·ANY·ALL), 결과를 위아래로 합치는 집합 연산(UNION·UNION ALL 등)이다. 실기에서는 조인 구문을 쓰거나 결과 행 수와 값을 구하는 문제로 나온다.",
   "body": "## 조인 쓰는 법\n조인(JOIN)은 두 테이블의 행을 조건에 따라 옆으로 이어 붙인다. 쓰는 방법은 두 가지다.\n```\n-- 방법 1: FROM에 테이블을 나열하고 WHERE에 조인 조건\nSELECT S.이름, D.학과명\nFROM 학생 S, 학과 D\nWHERE S.학과코드 = D.학과코드;\n\n-- 방법 2: JOIN ~ ON\nSELECT S.이름, D.학과명\nFROM 학생 S INNER JOIN 학과 D ON S.학과코드 = D.학과코드;\n```\n- 테이블 이름 뒤에 별칭(S, D)을 붙이면 `별칭.열`로 쓸 수 있다. 두 테이블에 이름이 같은 열이 있으면 어느 테이블의 열인지 반드시 밝힌다.\n- 조인 열의 이름이 같으면 `JOIN 학과 USING (학과코드)`나 `NATURAL JOIN 학과`로도 쓴다.\n- INNER는 생략할 수 있고(JOIN = INNER JOIN), 외부 조인의 OUTER도 생략할 수 있다(LEFT JOIN = LEFT OUTER JOIN).\n\n## 조인 종류와 결과 행 수\n[학생] 김(D1), 이(D1), 박(D2), 최(D9) / [학과] D1 컴공, D2 전자, D3 기계를 학과코드로 조인한다.\n\n| 조인 | 남는 행 | 행 수 |\n|---|---|---|\n| INNER JOIN | 조건이 맞는 짝만 | 3 (김-컴공, 이-컴공, 박-전자) |\n| LEFT OUTER JOIN | 왼쪽(학생) 전부, 짝이 없으면 오른쪽 열은 NULL | 4 (최의 학과명은 NULL) |\n| RIGHT OUTER JOIN | 오른쪽(학과) 전부 | 4 (기계의 이름은 NULL) |\n| FULL OUTER JOIN | 양쪽 전부 | 5 |\n| CROSS JOIN | 조건 없이 모든 조합 | 4 × 3 = 12 |\n\n- 내부 조인 행 수는 같은 키 값마다 (왼쪽 행 수 × 오른쪽 행 수)를 구해 더한 값이다. 위 예에서 D1은 2 × 1, D2는 1 × 1이므로 3이다.\n- LEFT 조인 행 수 = 내부 조인 행 수 + 짝이 없는 왼쪽 행 수, FULL 조인 행 수 = 내부 조인 행 수 + 짝 없는 왼쪽 행 수 + 짝 없는 오른쪽 행 수.\n- 조인 열이 NULL인 행은 어떤 행과도 같지 않으므로 내부 조인에서 빠진다.\n\n## 서브쿼리\n서브쿼리는 괄호 안에 넣은 SELECT 문이다. WHERE에서 비교할 값이나 값 목록을 만든다.\n\n| 연산자 | 서브쿼리 결과 | 참이 되는 경우 |\n|---|---|---|\n| =, <>, >, < 등 | 1행(단일 행) | 그 값과의 비교가 참 |\n| IN | 여러 행 | 목록 중 하나와 같음 |\n| NOT IN | 여러 행 | 목록의 어느 값과도 같지 않음 |\n| > ANY (= SOME) | 여러 행 | 하나라도 만족. 최솟값보다 크면 참 |\n| > ALL | 여러 행 | 모두 만족. 최댓값보다 크면 참 |\n| EXISTS | 행이 있는지만 봄 | 결과가 1행 이상이면 참 |\n\n```\n-- 평균보다 급여가 많은 사원 (단일 행 서브쿼리)\nSELECT 이름 FROM 사원\nWHERE 급여 > (SELECT AVG(급여) FROM 사원);\n\n-- 주문한 적이 있는 고객 (상관 서브쿼리 + EXISTS)\nSELECT 이름 FROM 고객 C\nWHERE EXISTS (SELECT * FROM 주문 O WHERE O.고객번호 = C.고객번호);\n```\n- =, > 같은 단일 행 연산자에 여러 행을 돌려주는 서브쿼리를 쓰면 오류가 난다. 여러 행이면 IN·ANY·ALL을 쓴다.\n- 상관 서브쿼리는 서브쿼리 안에서 바깥 쿼리의 열(C.고객번호)을 참조한다. 바깥 쿼리의 행마다 다시 평가된다.\n- NOT IN의 서브쿼리 결과에 NULL이 하나라도 있으면 결과가 한 행도 나오지 않는다.\n\n## 집합 연산\n두 SELECT 결과를 위아래로 합친다. 두 SELECT의 열 개수가 같고 대응하는 열의 자료형이 맞아야 하며, ORDER BY는 맨 끝에 한 번만 쓴다.\n\n| 연산자 | 결과 | 중복 행 |\n|---|---|---|\n| UNION | 합집합 | 제거 |\n| UNION ALL | 합집합 | 그대로 둠 |\n| INTERSECT | 교집합 | 제거 |\n| EXCEPT (Oracle은 MINUS) | 차집합 | 제거 |\n\n예: A의 값이 1, 2, 2, 3이고 B의 값이 2, 3, 4이면 A UNION B는 4행(1, 2, 3, 4), A UNION ALL B는 7행, A INTERSECT B는 2행(2, 3), A EXCEPT B는 1행(1)이다.\n\n> 암기: LEFT는 왼쪽을, FULL은 양쪽을 다 살린다. > ALL은 최댓값보다, > ANY는 최솟값보다 크다. UNION은 중복 제거, UNION ALL은 그대로.",
   "keyPoints": [
    "조인은 FROM A, B WHERE A.x = B.x 또는 FROM A [INNER] JOIN B ON A.x = B.x로 쓰고, 외부 조인은 LEFT·RIGHT·FULL [OUTER] JOIN ~ ON으로 쓴다.",
    "내부 조인 행 수는 같은 키 값마다 양쪽 행 수의 곱을 더한 값이고, LEFT 외부 조인은 여기에 짝 없는 왼쪽 행 수를 더한다. 조인 열이 NULL인 행은 짝이 없다.",
    "교차 조인(CROSS JOIN)의 결과 행 수는 두 테이블 행 수의 곱이다.",
    "IN은 목록 중 하나와 같음, > ALL은 최댓값보다 큼, > ANY는 최솟값보다 큼, EXISTS는 서브쿼리 결과가 1행 이상이면 참이다.",
    "UNION·INTERSECT·EXCEPT는 중복 행을 제거하고, UNION ALL은 중복 행을 그대로 둔다."
   ],
   "sources": [
    {
     "title": "Oracle Database 19c SQL Language Reference - Joins",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Joins.html"
    },
    {
     "title": "Oracle Database SQL Language Reference 19c - Comparison Conditions (ANY, SOME, ALL)",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Comparison-Conditions.html"
    },
    {
     "title": "Oracle Database SQL Language Reference 19c - The UNION [ALL], INTERSECT, MINUS Operators",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/The-UNION-ALL-INTERSECT-MINUS-Operators.html"
    }
   ]
  },
  {
   "id": "gp2-u01-c04",
   "summary": "데이터를 넣고 고치고 지우는 INSERT INTO ~ VALUES, UPDATE ~ SET ~ WHERE, DELETE FROM ~ WHERE 문을 철자까지 정확히 쓰는 법이다. 실기에서는 요구사항을 읽고 이 문장을 직접 쓰거나, 여러 문장을 실행한 뒤의 테이블 상태를 묻는다.",
   "body": "## DML 세 문장의 형식\nDML(Data Manipulation Language, 데이터 조작어) 중 데이터를 바꾸는 문장은 INSERT·UPDATE·DELETE다. 실기에서는 이 문장을 직접 쓰게 하므로 짝이 되는 키워드를 함께 외운다.\n\n| 문장 | 형식 | 짝 키워드 |\n|---|---|---|\n| 삽입 | INSERT INTO 테이블 [(열1, 열2, ...)] VALUES (값1, 값2, ...); | INSERT INTO ~ VALUES |\n| 수정 | UPDATE 테이블 SET 열1 = 값1 [, 열2 = 값2] [WHERE 조건]; | UPDATE ~ SET ~ WHERE |\n| 삭제 | DELETE FROM 테이블 [WHERE 조건]; | DELETE FROM ~ WHERE |\n\n## INSERT\n```\nINSERT INTO 학생 (학번, 이름, 학과) VALUES (1007, '최유리', '전자');\nINSERT INTO 학생 VALUES (1008, '한별', '컴공', 2, 88);\nINSERT INTO 우수학생 (학번, 이름)\nSELECT 학번, 이름 FROM 학생 WHERE 점수 >= 90;\n```\n- 열 목록과 VALUES의 값은 개수와 순서가 맞아야 한다.\n- 열 목록을 생략하면 테이블에 정의된 모든 열에 정의 순서대로 값을 넣어야 한다.\n- 열 목록에서 빠진 열에는 기본값(DEFAULT)이 들어가고, 기본값이 없으면 NULL이 들어간다. 그 열이 NOT NULL이면 오류가 난다.\n- 다른 테이블의 조회 결과를 넣을 때는 VALUES 없이 SELECT 문을 쓴다. 조회된 행 수만큼 삽입된다.\n- 표준 SQL과 Oracle에서 INTO는 생략할 수 없다.\n\n## UPDATE\n```\nUPDATE 학생 SET 연락처 = '010-1234-5678' WHERE 이름 = '홍길동';\nUPDATE 학생 SET 학년 = 3, 점수 = 점수 + 5 WHERE 학번 = 1002;\n```\n- 여러 열을 바꿀 때는 SET 뒤에 쉼표(,)로 구분한다. AND로 이으면 안 된다.\n- `점수 = 점수 + 5`처럼 현재 값을 이용한 식을 쓸 수 있다.\n- WHERE를 생략하면 테이블의 모든 행이 바뀐다.\n- WHERE 절에 서브쿼리를 쓸 수 있다: `UPDATE 사원 SET 급여 = 급여 * 1.1 WHERE 부서코드 IN (SELECT 부서코드 FROM 부서 WHERE 지역 = '서울');`\n\n## DELETE\n```\nDELETE FROM 학생 WHERE 이름 = '민수';\nDELETE FROM 학생 WHERE 학과 IN ('경영', '회계');\nDELETE FROM 학생;          -- 모든 행 삭제, 테이블 구조는 남음\n```\n- DELETE는 행 단위로 지우므로 열 이름이나 *를 쓰지 않는다. `DELETE * FROM`, `DELETE 이름 FROM`은 틀린 표기다.\n- WHERE를 생략하면 모든 행이 지워지지만 테이블은 남는다. 테이블 자체를 없애는 것은 DDL인 DROP TABLE이다.\n\n## 요구사항을 SQL로 옮기기\n| 요구사항 | SQL |\n|---|---|\n| 학생 테이블에 학번 2024005, 이름 '정다은', 학과 '전자'인 학생 추가 | INSERT INTO 학생 (학번, 이름, 학과) VALUES (2024005, '정다은', '전자'); |\n| 이름이 '홍길동'인 학생의 학과를 '컴공'으로 변경 | UPDATE 학생 SET 학과 = '컴공' WHERE 이름 = '홍길동'; |\n| 모든 학생의 점수를 5점씩 올림 | UPDATE 학생 SET 점수 = 점수 + 5; |\n| 4학년 학생을 모두 삭제 | DELETE FROM 학생 WHERE 학년 = 4; |\n\n## 자주 틀리는 표기\n| 피해야 할 표기 | 바른 표기 |\n|---|---|\n| INSERT 학생 VALUES (...) (INTO 누락) | INSERT INTO 학생 VALUES (...) |\n| UPDATE 학생 SET 학년 = 3 AND 점수 = 95 | UPDATE 학생 SET 학년 = 3, 점수 = 95 |\n| UPDATE 학생 WHERE 학번 = 1 SET 학년 = 3 | UPDATE 학생 SET 학년 = 3 WHERE 학번 = 1 |\n| DELETE * FROM 학생 WHERE ... | DELETE FROM 학생 WHERE ... |\n| UPDATE·DELETE의 문자열 값에 따옴표 누락 | WHERE 이름 = '홍길동' |\n\n> 암기: 넣을 때 INSERT INTO ~ VALUES, 고칠 때 UPDATE ~ SET, 지울 때 DELETE FROM. SET 안의 구분은 쉼표, WHERE를 빼면 전체 행이 대상이다.",
   "keyPoints": [
    "삽입은 INSERT INTO 테이블 (열, ...) VALUES (값, ...); 이며, 열 목록을 생략하면 모든 열에 정의 순서대로 값을 넣는다.",
    "다른 테이블의 조회 결과를 넣을 때는 VALUES 없이 INSERT INTO 테이블 (열, ...) SELECT ...; 로 쓴다.",
    "수정은 UPDATE 테이블 SET 열 = 값, 열 = 값 WHERE 조건; 이며 여러 열은 AND가 아니라 쉼표로 구분한다.",
    "삭제는 DELETE FROM 테이블 WHERE 조건; 이며 열 이름이나 *를 쓰지 않는다.",
    "UPDATE와 DELETE에서 WHERE를 생략하면 모든 행이 대상이 된다. DELETE로 모든 행을 지워도 테이블 구조는 남는다."
   ],
   "sources": [
    {
     "title": "Oracle Database 19c SQL Language Reference - INSERT",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/INSERT.html"
    },
    {
     "title": "Oracle Database 19c SQL Language Reference - UPDATE",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/UPDATE.html"
    },
    {
     "title": "PostgreSQL Documentation - SELECT",
     "url": "https://www.postgresql.org/docs/current/sql-select.html"
    }
   ]
  },
  {
   "id": "gp2-u01-c05",
   "summary": "CREATE TABLE(제약조건 포함)·CREATE VIEW·CREATE INDEX, ALTER TABLE ADD·MODIFY·DROP COLUMN, DROP ~ CASCADE·RESTRICT 문법이다. 실기에서는 빈칸에 PRIMARY KEY·REFERENCES·AS·ON 같은 키워드를 쓰게 하거나, 외래키 옵션과 제약조건이 적용된 뒤의 결과를 묻는다.",
   "body": "## DDL 명령\nDDL(Data Definition Language, 데이터 정의어)은 테이블·뷰·인덱스 같은 개체의 구조를 만들고(CREATE), 바꾸고(ALTER), 없앤다(DROP).\n\n## CREATE TABLE과 제약조건\n```\nCREATE TABLE 학생 (\n  학번     CHAR(5)      PRIMARY KEY,\n  이름     VARCHAR(20)  NOT NULL,\n  학과코드 CHAR(2),\n  학년     INT          DEFAULT 1,\n  이메일   VARCHAR(50)  UNIQUE,\n  CONSTRAINT 학년범위 CHECK (학년 BETWEEN 1 AND 4),\n  FOREIGN KEY (학과코드) REFERENCES 학과(학과코드)\n    ON DELETE CASCADE\n);\n```\n- 열 정의는 `열이름 자료형 [제약조건]` 순서이고, 열과 열 사이는 쉼표로 구분한다.\n- 자료형: CHAR(n)은 고정 길이 문자, VARCHAR(n)은 가변 길이 문자(Oracle은 VARCHAR2), INT(INTEGER)는 정수, DECIMAL(p, s)는 소수, DATE는 날짜다.\n- 제약조건은 열 뒤에 바로 쓰거나(열 제약), 열 정의를 모두 쓴 뒤 따로 쓴다(테이블 제약). 여러 열로 된 기본키는 `PRIMARY KEY (학번, 과목코드)`처럼 테이블 제약으로 쓴다.\n- `CONSTRAINT 이름`을 앞에 붙이면 제약조건에 이름을 준다. 나중에 ALTER TABLE ~ DROP CONSTRAINT 이름으로 지울 수 있다.\n\n| 제약조건 | 의미 |\n|---|---|\n| PRIMARY KEY | 기본키. 중복과 NULL을 허용하지 않는다 |\n| UNIQUE | 중복을 허용하지 않는다 |\n| NOT NULL | NULL을 허용하지 않는다 |\n| CHECK (조건식) | 조건식을 만족하는 값만 허용한다 |\n| DEFAULT 값 | 값을 넣지 않았을 때 들어갈 기본값 |\n| FOREIGN KEY (열) REFERENCES 테이블(열) | 외래키. REFERENCES 뒤에 쓴 테이블(참조되는 테이블)의 그 열에 있는 값(또는 NULL)만 허용한다 |\n\n외래키에는 참조되는 행이 삭제·수정될 때의 동작을 ON DELETE / ON UPDATE 뒤에 쓴다.\n\n| 옵션 | 참조되는 행(학과)이 삭제되면 |\n|---|---|\n| CASCADE | 그 행을 참조하는 행(학생)도 함께 삭제 |\n| SET NULL | 참조하던 외래키 값을 NULL로 바꿈 |\n| SET DEFAULT | 참조하던 외래키 값을 기본값으로 바꿈 |\n| RESTRICT, NO ACTION | 참조하는 행이 있으면 삭제를 거부 |\n\n## CREATE VIEW와 CREATE INDEX\n```\nCREATE VIEW 우수학생 (학번, 이름)\nAS SELECT 학번, 이름 FROM 학생 WHERE 점수 >= 90\nWITH CHECK OPTION;\n\nCREATE UNIQUE INDEX idx_이메일 ON 학생 (이메일);\nCREATE INDEX idx_학과학년 ON 학생 (학과코드 ASC, 학년 DESC);\n```\n- 뷰는 `CREATE VIEW 뷰이름 [(열, ...)] AS SELECT ...` 형식이다. AS를 빠뜨리지 않는다. WITH CHECK OPTION은 뷰를 통해 넣거나 고치는 행이 뷰의 조건을 벗어나지 못하게 한다.\n- 표준 SQL에는 뷰의 정의를 고치는 ALTER VIEW가 없어 DROP 후 다시 CREATE한다(Oracle 등은 CREATE OR REPLACE VIEW를 제공).\n- 인덱스는 `CREATE [UNIQUE] INDEX 인덱스이름 ON 테이블 (열 [ASC | DESC])` 형식이다. UNIQUE는 INDEX 앞에 쓰고, 테이블 앞에는 ON을 쓴다.\n\n## ALTER TABLE\n| 작업 | 형식 |\n|---|---|\n| 열 추가 | ALTER TABLE 학생 ADD 주소 VARCHAR(50); |\n| 열 기본값 변경(표준) | ALTER TABLE 학생 ALTER 학년 SET DEFAULT 2; |\n| 열 자료형·크기 변경(Oracle·MySQL) | ALTER TABLE 학생 MODIFY 이름 VARCHAR(30); |\n| 열 삭제 | ALTER TABLE 학생 DROP COLUMN 주소; |\n| 제약조건 추가 | ALTER TABLE 학생 ADD CONSTRAINT 이메일유일 UNIQUE (이메일); |\n| 제약조건 삭제 | ALTER TABLE 학생 DROP CONSTRAINT 학년범위; |\n\n## DROP\n```\nDROP TABLE 학생 [CASCADE | RESTRICT];\nDROP VIEW 우수학생;\nDROP INDEX idx_이메일;\n```\n- CASCADE는 삭제할 개체에 의존하는 개체(그 테이블로 만든 뷰, 그 테이블을 참조하는 제약조건 등)까지 함께 삭제한다. RESTRICT는 의존하는 개체가 있으면 삭제를 거부한다. Oracle은 DROP TABLE ~ CASCADE CONSTRAINTS로 쓴다.\n- `DROP INDEX` 문법은 DBMS마다 조금 달라 MySQL은 `DROP INDEX 인덱스이름 ON 테이블;`로 쓴다.\n\n| 문장 | 분류 | 결과 |\n|---|---|---|\n| DELETE FROM 학생; | DML | 행만 삭제, 구조 남음, WHERE로 일부 삭제 가능 |\n| TRUNCATE TABLE 학생; | DDL(Oracle 기준) | 모든 행 삭제, 구조 남음 |\n| DROP TABLE 학생; | DDL | 구조와 데이터 모두 삭제 |\n\n> 암기: 만들 때 CREATE, 고칠 때 ALTER(ADD·MODIFY·DROP COLUMN), 없앨 때 DROP. 뷰는 AS, 인덱스는 ON, 외래키는 REFERENCES.",
   "keyPoints": [
    "CREATE TABLE에서 열은 \"열이름 자료형 [제약조건]\"으로 쓰고, 외래키는 FOREIGN KEY (열) REFERENCES 참조테이블(열)로 쓴다.",
    "PRIMARY KEY는 중복과 NULL을 허용하지 않고, UNIQUE는 중복을, NOT NULL은 NULL을 허용하지 않으며, CHECK는 조건식을 만족하는 값만 허용한다.",
    "외래키의 ON DELETE CASCADE는 참조되는 행이 삭제되면 참조하는 행도 삭제하고, ON DELETE SET NULL은 외래키 값을 NULL로 바꾼다.",
    "뷰는 CREATE VIEW 뷰이름 AS SELECT ..., 인덱스는 CREATE [UNIQUE] INDEX 인덱스이름 ON 테이블(열)로 만든다.",
    "열 추가는 ALTER TABLE ~ ADD, 열 삭제는 ALTER TABLE ~ DROP COLUMN, 열 정의 변경은 Oracle·MySQL에서 ALTER TABLE ~ MODIFY로 한다.",
    "DROP ~ CASCADE는 의존하는 개체까지 함께 삭제하고, RESTRICT는 의존하는 개체가 있으면 삭제를 거부한다."
   ],
   "sources": [
    {
     "title": "PostgreSQL Documentation - Constraints",
     "url": "https://www.postgresql.org/docs/current/ddl-constraints.html"
    },
    {
     "title": "PostgreSQL Documentation - DROP TABLE",
     "url": "https://www.postgresql.org/docs/current/sql-droptable.html"
    },
    {
     "title": "Oracle Database 19c SQL Language Reference - Types of SQL Statements",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Types-of-SQL-Statements.html"
    }
   ]
  },
  {
   "id": "gp2-u01-c06",
   "summary": "권한을 주고 뺏는 GRANT ~ ON ~ TO ~ WITH GRANT OPTION, REVOKE ~ ON ~ FROM ~ CASCADE 문법과, 트랜잭션을 확정하거나 되돌리는 COMMIT·ROLLBACK·SAVEPOINT다. 실기에서는 TO와 FROM, 옵션 키워드를 빈칸에 쓰거나 저장점이 섞인 문장을 실행한 뒤의 결과를 묻는다.",
   "body": "## GRANT와 REVOKE\nDCL(Data Control Language, 데이터 제어어)의 GRANT는 사용자에게 권한을 주고, REVOKE는 준 권한을 회수한다.\n```\nGRANT 권한 [, 권한 ...] ON 개체 TO 사용자 [, 사용자 ...] [WITH GRANT OPTION];\nREVOKE [GRANT OPTION FOR] 권한 [, 권한 ...] ON 개체 FROM 사용자 [CASCADE | RESTRICT];\n```\n\n| 구성 요소 | 쓰는 값 |\n|---|---|\n| 권한 | SELECT, INSERT, UPDATE, DELETE, REFERENCES, ALL(모든 권한) |\n| 개체 | 테이블, 뷰 등. ON 뒤에 쓴다 |\n| 사용자 | 사용자 이름. PUBLIC을 쓰면 모든 사용자 |\n| WITH GRANT OPTION | 받은 권한을 다른 사용자에게 다시 부여할 수 있는 권한까지 준다 |\n| GRANT OPTION FOR | 권한은 남기고, 다시 부여할 수 있는 권한만 회수한다 |\n| CASCADE | 그 사용자가 다른 사용자에게 넘겨준 권한까지 연쇄적으로 회수한다 |\n| RESTRICT | 다른 사용자에게 넘겨준 권한이 있으면 회수를 거부한다 |\n\n```\nGRANT SELECT, INSERT ON 학생 TO 홍길동;\nGRANT ALL ON 학생 TO 홍길동 WITH GRANT OPTION;\nGRANT SELECT ON 공지 TO PUBLIC;\nGRANT UPDATE (점수) ON 성적 TO 임꺽정;          -- 열 단위 권한\nREVOKE INSERT ON 학생 FROM 홍길동;\nREVOKE GRANT OPTION FOR SELECT ON 학생 FROM 홍길동;\nREVOKE SELECT ON 학생 FROM 홍길동 CASCADE;\n```\n- 줄 때는 TO, 뺏을 때는 FROM이다. ON은 둘 다 개체 앞에 쓴다.\n- 표준 SQL은 REVOKE에 CASCADE나 RESTRICT를 쓰게 하지만 생략했을 때의 동작은 DBMS마다 다르다. PostgreSQL은 생략하면 RESTRICT로 처리하고, Oracle은 객체 권한을 회수하면 그 사용자가 넘겨준 권한까지 자동으로 회수한다.\n- Oracle에서 테이블 생성 같은 시스템 권한을 줄 때는 개체가 없으므로 ON 없이 `GRANT CREATE TABLE TO 홍길동;`처럼 쓴다.\n\n예) DBA가 홍길동에게 학생 테이블의 SELECT 권한을 WITH GRANT OPTION으로 주었고, 홍길동은 이 권한을 임꺽정에게 주었다.\n\n| DBA가 실행한 문장 | 홍길동 | 임꺽정 |\n|---|---|---|\n| REVOKE SELECT ON 학생 FROM 홍길동 CASCADE; | 권한 잃음 | 권한 잃음 |\n| REVOKE SELECT ON 학생 FROM 홍길동 RESTRICT; | 거부됨(유지) | 거부됨(유지) |\n| REVOKE GRANT OPTION FOR SELECT ON 학생 FROM 홍길동 CASCADE; | SELECT는 유지, 재부여 권한만 잃음 | 권한 잃음 |\n\n## 트랜잭션 제어: COMMIT·ROLLBACK·SAVEPOINT\n정보처리기사 수험서는 이 명령들을 DCL에 넣어 설명하는 경우가 많고, SQLD와 Oracle 문서는 TCL(Transaction Control Language)로 따로 분류한다.\n\n| 명령 | 기능 |\n|---|---|\n| COMMIT | 트랜잭션의 변경 내용을 데이터베이스에 영구 반영 |\n| ROLLBACK | 마지막 COMMIT 이후의 변경 내용을 모두 취소 |\n| SAVEPOINT 이름 | 트랜잭션 중간에 되돌아갈 저장점을 만듦 |\n| ROLLBACK TO 이름 | 그 저장점 이후의 변경만 취소 (표준 형식은 ROLLBACK TO SAVEPOINT 이름) |\n\n- COMMIT한 내용은 ROLLBACK으로 되돌릴 수 없다.\n- ROLLBACK TO 저장점은 트랜잭션을 끝내지 않는다. 취소 후에도 COMMIT이나 ROLLBACK을 해야 트랜잭션이 끝난다.\n- 저장점으로 되돌리면 그 뒤에 만든 저장점은 사라지고, 되돌린 저장점은 남는다.\n- 저장점 이름 없이 ROLLBACK을 하면 저장점과 관계없이 트랜잭션 전체가 취소된다.\n- Oracle은 DDL 문(CREATE·ALTER·DROP 등)을 실행하기 전과 후에 자동으로 COMMIT한다.\n\n## 실행 결과 추적\n자동 커밋이 꺼져 있고 계좌의 잔액이 1000일 때:\n```\nUPDATE 계좌 SET 잔액 = 잔액 - 300;     -- 700\nSAVEPOINT S1;\nUPDATE 계좌 SET 잔액 = 잔액 - 200;     -- 500\nSAVEPOINT S2;\nUPDATE 계좌 SET 잔액 = 잔액 + 1000;    -- 1500\nROLLBACK TO S1;                       -- S1 이후 취소, 700 (S2도 사라짐)\nCOMMIT;                               -- 700으로 확정\n```\n\n> 암기: GRANT ~ ON ~ TO ~ WITH GRANT OPTION, REVOKE ~ ON ~ FROM ~ CASCADE. ROLLBACK TO는 저장점까지만, ROLLBACK은 마지막 COMMIT까지 되돌린다.",
   "keyPoints": [
    "권한 부여는 GRANT 권한 ON 개체 TO 사용자 [WITH GRANT OPTION], 권한 회수는 REVOKE [GRANT OPTION FOR] 권한 ON 개체 FROM 사용자 [CASCADE | RESTRICT]로 쓴다.",
    "WITH GRANT OPTION으로 받은 사용자는 그 권한을 다른 사용자에게 다시 부여할 수 있고, PUBLIC은 모든 사용자를 뜻한다.",
    "REVOKE ~ CASCADE는 그 사용자가 넘겨준 권한까지 연쇄 회수하고, RESTRICT는 넘겨준 권한이 있으면 회수를 거부한다.",
    "GRANT OPTION FOR는 권한 자체는 남기고 다른 사용자에게 부여할 수 있는 권한만 회수한다.",
    "COMMIT은 영구 반영, ROLLBACK은 마지막 COMMIT 이후 전체 취소, ROLLBACK TO 저장점은 그 저장점 이후만 취소하며 트랜잭션은 계속된다."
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
     "title": "Oracle Database 19c SQL Language Reference - SAVEPOINT",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/SAVEPOINT.html"
    }
   ]
  },
  {
   "id": "gp2-u01-c07",
   "summary": "관계대수 기호(σ·π·⋈·÷ 등)와 결과 릴레이션, 절차형 SQL인 프로시저·사용자 정의 함수·트리거의 구분, 순위 윈도우 함수 RANK·DENSE_RANK·ROW_NUMBER의 결과를 다룬다. 실기에서는 기호·용어를 쓰거나 결과 값을 구하는 문제로 나온다.",
   "body": "## 관계대수 기호\n관계대수(Relational Algebra)는 릴레이션(테이블)에서 원하는 결과를 얻는 연산을 기호로 나타낸 절차적 언어다. 실기에서는 기호와 연산 이름을 짝지어 쓰거나, 연산의 결과 릴레이션을 구하게 한다.\n\n| 기호 | 연산 | 하는 일 | SQL로 치면 |\n|---|---|---|---|\n| σ (시그마) | 셀렉트(SELECT) | 조건을 만족하는 튜플(행)을 고름 | WHERE 조건 |\n| π (파이) | 프로젝트(PROJECT) | 지정한 속성(열)만 뽑고 중복 튜플을 제거 | SELECT DISTINCT 열 |\n| ⋈ | 조인(JOIN) | 공통 속성으로 두 릴레이션의 튜플을 결합 | JOIN |\n| ÷ | 디비전(DIVISION) | R ÷ S: S의 모든 튜플과 짝을 이루는 R의 튜플을, S의 속성을 뺀 형태로 구함 | 직접 대응 없음 |\n| ∪ | 합집합(UNION) | 두 릴레이션의 튜플을 합침(중복 제거) | UNION |\n| ∩ | 교집합(INTERSECTION) | 양쪽에 모두 있는 튜플 | INTERSECT |\n| − | 차집합(DIFFERENCE) | 왼쪽에만 있는 튜플 | EXCEPT |\n| × | 카티션 프로덕트(CARTESIAN PRODUCT) | 두 릴레이션 튜플의 모든 조합 | CROSS JOIN |\n\n- 표기: `σ 학년=3 (학생)`, `π 이름, 학과 (학생)`. 겹쳐 쓴 `π 이름 (σ 학년=3 (학생))`은 `SELECT DISTINCT 이름 FROM 학생 WHERE 학년 = 3;`과 결과가 같다.\n- σ는 행을 고르는 수평 연산, π는 열을 고르는 수직 연산이다. 관계대수의 셀렉트(σ)는 SQL의 WHERE에 해당하고, SQL의 SELECT 절에 해당하는 것은 프로젝트(π)라는 점에 주의한다.\n- 디비전 예: R(학번, 과목) = (1, DB) (1, OS) (2, DB) (3, DB) (3, OS) (3, NW), S(과목) = DB, OS이면 R ÷ S = 학번 1, 3이다. DB와 OS를 모두 수강한 학번만 남는다.\n\n## 절차형 SQL: 프로시저·사용자 정의 함수·트리거\n| 구분 | 프로시저(Procedure) | 사용자 정의 함수(User-Defined Function) | 트리거(Trigger) |\n|---|---|---|---|\n| 실행 | CALL(또는 EXECUTE)로 직접 호출 | SELECT 문 등 SQL 식 안에서 호출 | 이벤트가 생기면 DBMS가 자동 실행 |\n| 반환값 | 없음(OUT 매개변수로 전달 가능) | RETURN으로 값 하나를 반드시 반환 | 없음 |\n| 용도 | 여러 SQL을 묶은 작업 처리 | 계산 결과를 돌려주는 함수 | 데이터 변경 시 자동 처리(이력 기록, 연쇄 갱신) |\n\n```\n-- 프로시저 (MySQL 형식)\nCREATE PROCEDURE 급여인상(IN p_부서 VARCHAR(10))\nBEGIN\n  UPDATE 사원 SET 급여 = 급여 + 100 WHERE 부서 = p_부서;\nEND;\nCALL 급여인상('영업');\n\n-- 사용자 정의 함수 (MySQL 형식)\nCREATE FUNCTION 등급(p_점수 INT) RETURNS CHAR(1)\nBEGIN\n  IF p_점수 >= 90 THEN RETURN 'A'; ELSE RETURN 'B'; END IF;\nEND;\nSELECT 이름, 등급(점수) FROM 학생;\n\n-- 트리거 (MySQL 형식)\nCREATE TRIGGER 재고감소\nAFTER INSERT ON 주문\nFOR EACH ROW\nBEGIN\n  UPDATE 재고 SET 수량 = 수량 - NEW.수량 WHERE 상품 = NEW.상품;\nEND;\n```\n- 트리거는 실행 시점(BEFORE·AFTER), 이벤트(INSERT·UPDATE·DELETE), 대상 테이블(ON)을 지정한다. FOR EACH ROW는 영향받은 행마다 한 번씩 실행하라는 뜻이다.\n- NEW는 새로 들어오거나 바뀐 뒤의 값, OLD는 바뀌기 전이나 삭제되기 전의 값이다. Oracle 트리거 본문에서는 `:NEW.열`처럼 콜론을 붙인다.\n- 트리거 안에서는 COMMIT·ROLLBACK을 쓸 수 없다.\n- Oracle의 함수는 머리 부분에 RETURNS 대신 RETURN을 쓴다.\n\n## 순위 윈도우 함수\n```\n순위함수() OVER ([PARTITION BY 열] ORDER BY 열 [ASC | DESC])\n```\n- ORDER BY: 순위를 매길 기준. 높은 값이 1위면 DESC를 쓴다.\n- PARTITION BY: 그룹을 나눠 그룹마다 1위부터 다시 매긴다. GROUP BY와 달리 행 수가 줄지 않는다.\n\n점수 100, 90, 90, 80을 내림차순으로 매기면 다음과 같다.\n\n| 점수 | RANK() | DENSE_RANK() | ROW_NUMBER() |\n|---|---|---|---|\n| 100 | 1 | 1 | 1 |\n| 90 | 2 | 2 | 2 |\n| 90 | 2 | 2 | 3 |\n| 80 | 4 | 3 | 4 |\n\n- RANK: 같은 값은 같은 순위, 다음 순위는 같은 순위의 개수만큼 건너뛴다.\n- DENSE_RANK: 같은 값은 같은 순위, 다음 순위를 건너뛰지 않는다.\n- ROW_NUMBER: 같은 값이어도 1, 2, 3처럼 서로 다른 번호를 매긴다. 같은 값끼리 누가 앞 번호를 받을지는 DBMS가 정한다.\n- 윈도우 함수는 WHERE 절에 쓸 수 없다. 순위로 거르려면 FROM 절의 서브쿼리로 순위를 먼저 구한다.\n```\nSELECT 이름, 순위\nFROM (SELECT 이름, RANK() OVER (ORDER BY 점수 DESC) AS 순위 FROM 학생) T\nWHERE 순위 <= 3;\n```\n\n> 암기: σ는 행, π는 열, ÷는 \"모두 가진 것\". 프로시저는 CALL, 함수는 RETURN, 트리거는 자동. RANK는 1, 2, 2, 4, DENSE_RANK는 1, 2, 2, 3.",
   "keyPoints": [
    "σ(셀렉트)는 조건에 맞는 튜플(행)을, π(프로젝트)는 지정한 속성(열)을 고르며 π는 중복 튜플을 제거한다.",
    "⋈는 조인, ÷는 디비전, ×는 카티션 프로덕트이고, R ÷ S는 S의 모든 튜플과 짝을 이루는 R의 튜플을 S의 속성을 뺀 형태로 구한다.",
    "프로시저는 CALL로 호출하고 반환값이 없으며, 사용자 정의 함수는 RETURN으로 값 하나를 돌려주고 SQL 식 안에서 호출한다.",
    "트리거는 INSERT·UPDATE·DELETE 이벤트가 발생하면 자동 실행되며 BEFORE·AFTER로 시점, FOR EACH ROW로 행 단위 실행을 지정한다.",
    "같은 값이 있을 때 RANK는 1, 2, 2, 4, DENSE_RANK는 1, 2, 2, 3, ROW_NUMBER는 1, 2, 3, 4로 매긴다."
   ],
   "sources": [
    {
     "title": "Wikipedia - Relational algebra",
     "url": "https://en.wikipedia.org/wiki/Relational_algebra"
    },
    {
     "title": "MySQL 8.0 Reference Manual - CREATE PROCEDURE and CREATE FUNCTION Statements",
     "url": "https://dev.mysql.com/doc/refman/8.0/en/create-procedure.html"
    },
    {
     "title": "Oracle Database SQL Language Reference 19c - RANK",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/RANK.html"
    }
   ]
  }
 ],
 "questions": [
  {
   "id": "gp2-u01-c01-q1",
   "conceptId": "gp2-u01-c01",
   "type": "short",
   "stem": "학생 테이블에서 이름이 '이'로 시작하는 학생의 이름과 학년을 학년이 높은 순(내림차순)으로 조회하려고 한다. 빈칸 ①, ②에 들어갈 키워드를 쓰시오.",
   "code": "SELECT 이름, 학년\nFROM 학생\nWHERE 이름 ( ① ) '이%'\nORDER BY 학년 ( ② );",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "LIKE"
    ],
    [
     "DESC"
    ]
   ],
   "explanation": "'이%'처럼 %가 들어간 패턴으로 문자열을 비교할 때는 LIKE를 쓴다. =를 쓰면 %를 문자 그대로 비교해 원하는 결과가 나오지 않는다. 내림차순은 DESC이며, ASC는 오름차순(기본값)이다.",
   "difficulty": 1
  },
  {
   "id": "gp2-u01-c01-q2",
   "conceptId": "gp2-u01-c01",
   "type": "short",
   "stem": "학생 테이블에서 연락처가 등록되지 않았고(NULL), 점수가 70점 이상 80점 이하이며, 학과가 '컴공' 또는 '경영'인 학생의 학번을 조회하려고 한다. 빈칸 ①~③에 들어갈 키워드를 쓰시오.",
   "code": "SELECT 학번\nFROM 학생\nWHERE 연락처 ( ① )\n  AND 점수 ( ② ) 70 AND 80\n  AND 학과 ( ③ ) ('컴공', '경영');",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "IS NULL"
    ],
    [
     "BETWEEN"
    ],
    [
     "IN"
    ]
   ],
   "explanation": "NULL 여부는 = NULL이 아니라 IS NULL로 검사한다. 70 이상 80 이하처럼 양 끝을 포함하는 범위는 BETWEEN 70 AND 80으로 쓴다. 괄호 안 목록 중 하나와 같은지는 IN으로 검사한다.",
   "difficulty": 1
  },
  {
   "id": "gp2-u01-c01-q3",
   "conceptId": "gp2-u01-c01",
   "type": "short",
   "stem": "다음 [학생] 테이블에 SQL을 실행했을 때 결과의 행 수를 쓰시오.",
   "code": "[학생]\n학번 | 이름   | 학과 | 학년 | 점수 | 연락처\n-----+--------+------+------+------+---------\n1001 | 김영수 | 컴공 | 3    | 85   | 010-1111\n1002 | 이민정 | 전자 | 2    | 92   | NULL\n1003 | 박영   | 컴공 | 3    | 78   | 010-2222\n1004 | 최지영 | 경영 | 1    | 66   | NULL\n1005 | 정영훈 | 전자 | 3    | 90   | 010-3333\n1006 | 한수민 | 컴공 | 2    | 74   | NULL\n1007 | 이영   | 경영 | 3    | 88   | 010-4444\n1008 | 오민영 | 전자 | 1    | 95   | 010-5555\n\nSELECT 이름\nFROM 학생\nWHERE 이름 LIKE '_영%';",
   "answers": [
    [
     "4",
     "4행"
    ]
   ],
   "explanation": "'_영%'는 첫 글자는 아무 문자 하나, 두 번째 글자가 '영'이고 그 뒤는 0글자 이상인 이름이다. 김영수, 박영, 정영훈, 이영의 4명이 해당한다. 박영과 이영은 % 부분이 0글자인 경우다. 최지영과 오민영은 '영'이 세 번째 글자라 해당하지 않는다.",
   "difficulty": 2
  },
  {
   "id": "gp2-u01-c01-q4",
   "conceptId": "gp2-u01-c01",
   "type": "short",
   "stem": "다음 [학생] 테이블에 SQL ①, ②를 각각 실행했을 때 결과의 행 수를 쓰시오.",
   "code": "[학생]\n학번 | 이름   | 학과 | 학년 | 점수 | 연락처\n-----+--------+------+------+------+---------\n1001 | 김영수 | 컴공 | 3    | 85   | 010-1111\n1002 | 이민정 | 전자 | 2    | 92   | NULL\n1003 | 박영   | 컴공 | 3    | 78   | 010-2222\n1004 | 최지영 | 경영 | 1    | 66   | NULL\n1005 | 정영훈 | 전자 | 3    | 90   | 010-3333\n1006 | 한수민 | 컴공 | 2    | 74   | NULL\n1007 | 이영   | 경영 | 3    | 88   | 010-4444\n1008 | 오민영 | 전자 | 1    | 95   | 010-5555\n\n-- ①\nSELECT DISTINCT 학과 FROM 학생;\n\n-- ②\nSELECT DISTINCT 학과, 학년 FROM 학생;",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "3",
     "3행"
    ],
    [
     "7",
     "7행"
    ]
   ],
   "explanation": "①은 학과 값만 보므로 컴공, 전자, 경영의 3행이다. ②는 (학과, 학년) 조합이 같은 행만 합친다. 조합 중 (컴공, 3)만 김영수와 박영 두 번 나오고 나머지는 모두 다르므로 8행에서 1행이 줄어 7행이다.",
   "difficulty": 2
  },
  {
   "id": "gp2-u01-c01-q5",
   "conceptId": "gp2-u01-c01",
   "type": "mc",
   "stem": "학생 테이블에서 \"3학년이면서 학과가 '컴공' 또는 '전자'인 학생의 이름\"을 조회하는 SQL로 옳은 것은?",
   "choices": [
    "SELECT 이름 FROM 학생 WHERE 학년 = 3 AND 학과 = '컴공' OR 학과 = '전자';",
    "SELECT 이름 FROM 학생 WHERE 학년 = 3 OR 학과 IN ('컴공', '전자');",
    "SELECT 이름 FROM 학생 WHERE 학년 = 3 AND 학과 IN ('컴공', '전자');",
    "SELECT 이름 FROM 학생 WHERE 학년 = 3 AND 학과 = '컴공' AND 학과 = '전자';"
   ],
   "answer": 2,
   "explanation": "학년 = 3 AND 학과 IN ('컴공', '전자')가 요구사항 그대로다. 괄호 없이 AND와 OR를 섞으면 AND가 먼저 계산되어 \"3학년 컴공 학생 또는 전자과 학생 전체\"가 된다. OR로 이으면 3학년이 아니어도 컴공·전자 학생이 모두 나온다. 한 행의 학과가 동시에 '컴공'이면서 '전자'일 수 없으므로 AND로 이은 쿼리는 아무 행도 나오지 않는다.",
   "difficulty": 2
  },
  {
   "id": "gp2-u01-c01-q6",
   "conceptId": "gp2-u01-c01",
   "type": "short",
   "stem": "다음 [학생] 테이블에 SQL을 실행했을 때 결과의 행 수를 쓰시오.",
   "code": "[학생]\n학번 | 이름   | 학과 | 학년 | 점수 | 연락처\n-----+--------+------+------+------+---------\n1001 | 김영수 | 컴공 | 3    | 85   | 010-1111\n1002 | 이민정 | 전자 | 2    | 92   | NULL\n1003 | 박영   | 컴공 | 3    | 78   | 010-2222\n1004 | 최지영 | 경영 | 1    | 66   | NULL\n1005 | 정영훈 | 전자 | 3    | 90   | 010-3333\n1006 | 한수민 | 컴공 | 2    | 74   | NULL\n1007 | 이영   | 경영 | 3    | 88   | 010-4444\n1008 | 오민영 | 전자 | 1    | 95   | 010-5555\n\nSELECT 이름\nFROM 학생\nWHERE 학과 = '경영' OR 학과 = '전자' AND 점수 >= 90;",
   "answers": [
    [
     "5",
     "5행"
    ]
   ],
   "explanation": "AND가 OR보다 먼저 계산되므로 조건은 학과 = '경영' OR (학과 = '전자' AND 점수 >= 90)이다. 경영 학생 전체(최지영, 이영) 2명과 점수가 90 이상인 전자 학생(이민정 92, 정영훈 90, 오민영 95) 3명을 합쳐 5행이다. (경영 또는 전자) 중 90점 이상으로 잘못 읽으면 3행이 된다.",
   "difficulty": 3
  },
  {
   "id": "gp2-u01-c01-q7",
   "conceptId": "gp2-u01-c01",
   "type": "short",
   "stem": "다음 [학생] 테이블에 SQL을 실행했을 때 결과의 세 번째 행에 출력되는 이름을 쓰시오.",
   "code": "[학생]\n학번 | 이름   | 학과 | 학년 | 점수 | 연락처\n-----+--------+------+------+------+---------\n1001 | 김영수 | 컴공 | 3    | 85   | 010-1111\n1002 | 이민정 | 전자 | 2    | 92   | NULL\n1003 | 박영   | 컴공 | 3    | 78   | 010-2222\n1004 | 최지영 | 경영 | 1    | 66   | NULL\n1005 | 정영훈 | 전자 | 3    | 90   | 010-3333\n1006 | 한수민 | 컴공 | 2    | 74   | NULL\n1007 | 이영   | 경영 | 3    | 88   | 010-4444\n1008 | 오민영 | 전자 | 1    | 95   | 010-5555\n\nSELECT 이름\nFROM 학생\nWHERE 학년 >= 2\nORDER BY 학년 DESC, 점수;",
   "answers": [
    [
     "이영"
    ]
   ],
   "explanation": "학년이 2 이상인 학생을 학년 내림차순으로 정렬하고, 학년이 같으면 점수로 정렬한다. 점수 뒤에 방향이 없으므로 기본값인 오름차순이다. 3학년은 박영(78), 김영수(85), 이영(88), 정영훈(90) 순이고 그다음이 2학년 한수민(74), 이민정(92)이므로 세 번째는 이영이다. DESC가 점수에도 적용된다고 보면 정영훈, 이영, 김영수 순이 되어 틀린다.",
   "difficulty": 2
  },
  {
   "id": "gp2-u01-c02-q1",
   "conceptId": "gp2-u01-c02",
   "type": "short",
   "stem": "성적 테이블에서 과목별 최저 점수와 최고 점수를 구하되, 평균 점수가 90 이상인 과목만 출력하려고 한다. 빈칸 ①~④에 들어갈 키워드를 쓰시오.",
   "code": "SELECT 과목, ( ① )(점수) AS 최저점수, ( ② )(점수) AS 최고점수\nFROM 성적\n( ③ ) 과목\n( ④ ) AVG(점수) >= 90;",
   "labels": [
    "①",
    "②",
    "③",
    "④"
   ],
   "answers": [
    [
     "MIN"
    ],
    [
     "MAX"
    ],
    [
     "GROUP BY"
    ],
    [
     "HAVING"
    ]
   ],
   "explanation": "최솟값은 MIN, 최댓값은 MAX다. 과목별로 묶으려면 GROUP BY 과목을 쓰고, AVG(점수) >= 90처럼 집계 함수가 들어간 그룹 조건은 GROUP BY 뒤의 HAVING에 쓴다. 이 조건을 WHERE에 쓰면 오류가 난다.",
   "difficulty": 1
  },
  {
   "id": "gp2-u01-c02-q2",
   "conceptId": "gp2-u01-c02",
   "type": "short",
   "stem": "다음 [직원] 테이블에 SQL을 실행했을 때 ① COUNT(*), ② COUNT(수당), ③ AVG(수당)의 값을 각각 쓰시오.",
   "code": "[직원]\n이름   | 부서 | 수당\n-------+------+-----\n김하늘 | 영업 | 50\n이바다 | 영업 | NULL\n박구름 | 개발 | 120\n최별   | 개발 | 70\n정달   | 인사 | NULL\n한솔   | 개발 | 160\n\nSELECT COUNT(*), COUNT(수당), AVG(수당)\nFROM 직원;",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "6"
    ],
    [
     "4"
    ],
    [
     "100",
     "100.0"
    ]
   ],
   "explanation": "COUNT(*)는 NULL과 관계없이 모든 행을 세므로 6이다. COUNT(수당)은 수당이 NULL인 이바다와 정달을 빼고 4다. AVG(수당)은 NULL을 뺀 50 + 120 + 70 + 160 = 400을 4로 나눈 100이다. 6으로 나누어 약 66.7로 계산하면 틀린다.",
   "difficulty": 2
  },
  {
   "id": "gp2-u01-c02-q3",
   "conceptId": "gp2-u01-c02",
   "type": "short",
   "stem": "다음 [사원] 테이블에 SQL을 실행했을 때 결과의 행 수를 쓰시오.",
   "code": "[사원]\n사번 | 이름   | 부서 | 직급 | 급여\n-----+--------+------+------+-----\n1    | 김가람 | 영업 | 과장 | 420\n2    | 이나래 | 영업 | 인턴 | 200\n3    | 박다솜 | 개발 | 대리 | 380\n4    | 최라온 | 개발 | 사원 | 300\n5    | 정마루 | 개발 | 인턴 | 220\n6    | 한바다 | 인사 | 과장 | 400\n7    | 오새봄 | 인사 | 인턴 | 210\n8    | 서아라 | 기획 | 사원 | 310\n9    | 윤하늘 | 기획 | 대리 | 350\n\nSELECT 부서, SUM(급여)\nFROM 사원\nWHERE 직급 <> '인턴'\nGROUP BY 부서\nHAVING COUNT(*) >= 2;",
   "answers": [
    [
     "2",
     "2행"
    ]
   ],
   "explanation": "WHERE가 먼저 적용되어 인턴인 이나래, 정마루, 오새봄이 빠진다. 남은 행을 부서별로 묶으면 영업 1명, 개발 2명, 인사 1명, 기획 2명이다. HAVING COUNT(*) >= 2를 만족하는 그룹은 개발과 기획이므로 2행이다. WHERE를 빼고 세면 네 부서가 모두 2명 이상이라 4행이 되므로 처리 순서에 주의한다.",
   "difficulty": 2
  },
  {
   "id": "gp2-u01-c02-q4",
   "conceptId": "gp2-u01-c02",
   "type": "short",
   "stem": "다음 [사원] 테이블에 SQL을 실행했을 때 ① 결과의 행 수와 ② 첫 번째 행의 부서를 쓰시오.",
   "code": "[사원]\n사번 | 이름   | 부서 | 직급 | 급여\n-----+--------+------+------+-----\n1    | 김가람 | 영업 | 과장 | 420\n2    | 이나래 | 영업 | 인턴 | 200\n3    | 박다솜 | 개발 | 대리 | 380\n4    | 최라온 | 개발 | 사원 | 300\n5    | 정마루 | 개발 | 인턴 | 220\n6    | 한바다 | 인사 | 과장 | 400\n7    | 오새봄 | 인사 | 인턴 | 210\n8    | 서아라 | 기획 | 사원 | 310\n9    | 윤하늘 | 기획 | 대리 | 350\n\nSELECT 부서, AVG(급여) AS 평균\nFROM 사원\nGROUP BY 부서\nHAVING AVG(급여) >= 300\nORDER BY 평균 DESC;",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "4",
     "4행"
    ],
    [
     "기획"
    ]
   ],
   "explanation": "부서별 평균 급여는 영업 (420 + 200) ÷ 2 = 310, 개발 (380 + 300 + 220) ÷ 3 = 300, 인사 (400 + 210) ÷ 2 = 305, 기획 (310 + 350) ÷ 2 = 330이다. >= 300은 300을 포함하므로 네 부서가 모두 남아 4행이다. 평균 내림차순으로 정렬하면 기획(330)이 첫 행이다.",
   "difficulty": 2
  },
  {
   "id": "gp2-u01-c02-q5",
   "conceptId": "gp2-u01-c02",
   "type": "mc",
   "stem": "학생 테이블에서 \"학과별 학생 수를 구하되, 학생 수가 3명 이상인 학과만 학생 수가 많은 순으로 출력\"하는 SQL로 옳은 것은?",
   "choices": [
    "SELECT 학과, COUNT(*) FROM 학생 GROUP BY 학과 HAVING COUNT(*) >= 3 ORDER BY COUNT(*) DESC;",
    "SELECT 학과, COUNT(*) FROM 학생 WHERE COUNT(*) >= 3 GROUP BY 학과 ORDER BY COUNT(*) DESC;",
    "SELECT 학과, COUNT(*) FROM 학생 GROUP BY 학과 HAVING COUNT(*) >= 3 ORDER BY COUNT(*);",
    "SELECT 학과, COUNT(*) FROM 학생 HAVING COUNT(*) >= 3 ORDER BY COUNT(*) DESC;"
   ],
   "answer": 0,
   "explanation": "학과별로 묶는 GROUP BY 학과, 그룹 조건 HAVING COUNT(*) >= 3, 많은 순 정렬 ORDER BY COUNT(*) DESC가 모두 있어야 한다. 집계 함수 조건을 WHERE에 쓰면 오류다. ORDER BY COUNT(*)만 쓰면 기본값인 오름차순이 되어 적은 순으로 나온다. GROUP BY가 없으면 학과별로 묶이지 않는다(표준 SQL에서는 학과가 그룹 열이 아니어서 오류).",
   "difficulty": 2
  },
  {
   "id": "gp2-u01-c02-q6",
   "conceptId": "gp2-u01-c02",
   "type": "short",
   "stem": "다음 [학생] 테이블에 SQL을 실행했을 때 ① 결과의 행 수와 ② 동아리가 NULL인 결과 행의 COUNT(동아리) 값을 쓰시오.",
   "code": "[학생]\n이름 | 동아리\n-----+-------\n가온 | 축구\n나래 | NULL\n다솜 | 독서\n라온 | 축구\n마루 | NULL\n바다 | 독서\n사랑 | 축구\n\nSELECT 동아리, COUNT(*), COUNT(동아리)\nFROM 학생\nGROUP BY 동아리;",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "3",
     "3행"
    ],
    [
     "0"
    ]
   ],
   "explanation": "GROUP BY는 NULL 값들을 하나의 그룹으로 묶는다. 그래서 축구(3명), 독서(2명), NULL(2명)의 3행이 나온다. NULL 그룹에서 COUNT(*)는 행 수인 2지만, COUNT(동아리)는 NULL을 세지 않으므로 0이다.",
   "difficulty": 3
  },
  {
   "id": "gp2-u01-c02-q7",
   "conceptId": "gp2-u01-c02",
   "type": "short",
   "stem": "다음 [사원] 테이블에 SQL을 실행했을 때 ① COUNT(*)와 ② SUM(급여)의 값을 쓰시오. 값이 없으면 NULL이라고 쓴다.",
   "code": "[사원]\n사번 | 이름   | 부서 | 직급 | 급여\n-----+--------+------+------+-----\n1    | 김가람 | 영업 | 과장 | 420\n2    | 이나래 | 영업 | 인턴 | 200\n3    | 박다솜 | 개발 | 대리 | 380\n4    | 최라온 | 개발 | 사원 | 300\n5    | 정마루 | 개발 | 인턴 | 220\n6    | 한바다 | 인사 | 과장 | 400\n7    | 오새봄 | 인사 | 인턴 | 210\n8    | 서아라 | 기획 | 사원 | 310\n9    | 윤하늘 | 기획 | 대리 | 350\n\nSELECT COUNT(*), SUM(급여)\nFROM 사원\nWHERE 부서 = '총무';",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "0"
    ],
    [
     "NULL",
     "널"
    ]
   ],
   "explanation": "부서가 총무인 행이 하나도 없다. GROUP BY가 없는 집계 쿼리는 대상 행이 없어도 결과 1행을 돌려주며, 이때 COUNT(*)는 0, SUM(급여)는 더할 값이 없으므로 0이 아니라 NULL이다.",
   "difficulty": 3
  },
  {
   "id": "gp2-u01-c03-q1",
   "conceptId": "gp2-u01-c03",
   "type": "short",
   "stem": "학생의 이름과 학과명을 조회하되, 학과 테이블에 짝이 되는 학과가 없는 학생도 모두 출력하려고 한다(짝이 없으면 학과명은 NULL). 빈칸 ①, ②에 들어갈 키워드를 쓰시오.",
   "code": "SELECT S.이름, D.학과명\nFROM 학생 S ( ① ) 학과 D\n  ( ② ) S.학과코드 = D.학과코드;",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "LEFT OUTER JOIN",
     "LEFT JOIN"
    ],
    [
     "ON"
    ]
   ],
   "explanation": "왼쪽 테이블(학생)의 행을 짝이 없어도 모두 남기는 것은 LEFT OUTER JOIN(OUTER는 생략 가능)이다. JOIN 구문에서 조인 조건은 ON 뒤에 쓴다. INNER JOIN을 쓰면 짝이 없는 학생이 결과에서 빠지고, RIGHT OUTER JOIN을 쓰면 학과 쪽 행이 모두 남는다.",
   "difficulty": 1
  },
  {
   "id": "gp2-u01-c03-q2",
   "conceptId": "gp2-u01-c03",
   "type": "short",
   "stem": "다음 [사원], [부서] 테이블에 SQL ①~③을 각각 실행했을 때 결과의 행 수를 쓰시오.",
   "code": "[사원]\n사번 | 이름 | 부서코드\n-----+------+---------\n1    | 가람 | D1\n2    | 나래 | D1\n3    | 다솜 | D2\n4    | 라온 | D3\n5    | 마루 | NULL\n\n[부서]\n부서코드 | 부서명\n---------+-------\nD1       | 영업\nD2       | 개발\nD4       | 인사\n\n-- ①\nSELECT * FROM 사원 E INNER JOIN 부서 D ON E.부서코드 = D.부서코드;\n\n-- ②\nSELECT * FROM 사원 E LEFT OUTER JOIN 부서 D ON E.부서코드 = D.부서코드;\n\n-- ③\nSELECT * FROM 사원 E FULL OUTER JOIN 부서 D ON E.부서코드 = D.부서코드;",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "3",
     "3행"
    ],
    [
     "5",
     "5행"
    ],
    [
     "6",
     "6행"
    ]
   ],
   "explanation": "① 짝이 맞는 것은 D1의 가람·나래(2 × 1)와 D2의 다솜(1 × 1)이므로 3행이다. ② LEFT는 여기에 짝이 없는 사원 라온(D3)과 마루(NULL)를 더해 5행이다. 부서코드가 NULL인 행은 어떤 값과도 같지 않아 짝이 없다. ③ FULL은 ②에 짝이 없는 부서 인사(D4)를 더해 6행이다.",
   "difficulty": 3
  },
  {
   "id": "gp2-u01-c03-q3",
   "conceptId": "gp2-u01-c03",
   "type": "short",
   "stem": "다음 [사원] 테이블에 SQL을 실행했을 때 결과의 행 수를 쓰시오.",
   "code": "[사원]\n이름 | 부서 | 급여\n-----+------+-----\n강민 | 영업 | 300\n남지 | 영업 | 450\n도현 | 개발 | 500\n류진 | 개발 | 350\n문수 | 인사 | 400\n\nSELECT 이름\nFROM 사원\nWHERE 급여 > (SELECT AVG(급여) FROM 사원);",
   "answers": [
    [
     "2",
     "2행"
    ]
   ],
   "explanation": "서브쿼리가 먼저 평균 급여 (300 + 450 + 500 + 350 + 400) ÷ 5 = 400을 구한다. 급여가 400보다 큰 사원은 남지(450)와 도현(500)이므로 2행이다. 문수(400)는 400과 같아 > 조건을 만족하지 않는다.",
   "difficulty": 2
  },
  {
   "id": "gp2-u01-c03-q4",
   "conceptId": "gp2-u01-c03",
   "type": "short",
   "stem": "다음 [사원] 테이블에 SQL ①, ②를 각각 실행했을 때 결과의 행 수를 쓰시오.",
   "code": "[사원]\n이름 | 부서 | 급여\n-----+------+-----\n강민 | 영업 | 300\n남지 | 영업 | 450\n도현 | 개발 | 500\n류진 | 개발 | 350\n문수 | 인사 | 400\n\n-- ①\nSELECT 이름 FROM 사원\nWHERE 급여 > ALL (SELECT 급여 FROM 사원 WHERE 부서 = '영업');\n\n-- ②\nSELECT 이름 FROM 사원\nWHERE 급여 > ANY (SELECT 급여 FROM 사원 WHERE 부서 = '영업');",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "1",
     "1행"
    ],
    [
     "4",
     "4행"
    ]
   ],
   "explanation": "서브쿼리 결과는 영업 사원의 급여 300, 450이다. ① > ALL은 모든 값보다 커야 하므로 최댓값 450보다 큰 도현(500) 1행이다. ② > ANY는 하나라도 크면 되므로 최솟값 300보다 큰 남지, 도현, 류진, 문수의 4행이다. 강민(300)은 300보다 크지 않아 빠진다.",
   "difficulty": 3
  },
  {
   "id": "gp2-u01-c03-q5",
   "conceptId": "gp2-u01-c03",
   "type": "short",
   "stem": "다음 [고객], [주문] 테이블에 SQL ①, ②를 실행했다. ①의 결과 행 수와 ②의 결과로 출력되는 이름을 쓰시오.",
   "code": "[고객]\n고객번호 | 이름\n---------+-----\n1        | 가윤\n2        | 나리\n3        | 다온\n4        | 라희\n\n[주문]\n주문번호 | 고객번호 | 금액\n---------+----------+-----\n101      | 1        | 3000\n102      | 3        | 5000\n103      | 1        | 2000\n104      | 3        | 1000\n105      | 2        | 1500\n\n-- ①\nSELECT 이름 FROM 고객 C\nWHERE EXISTS (SELECT * FROM 주문 O\n              WHERE O.고객번호 = C.고객번호 AND O.금액 >= 3000);\n\n-- ②\nSELECT 이름 FROM 고객 C\nWHERE NOT EXISTS (SELECT * FROM 주문 O\n                  WHERE O.고객번호 = C.고객번호);",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "2",
     "2행"
    ],
    [
     "라희"
    ]
   ],
   "explanation": "두 서브쿼리는 바깥 고객의 고객번호(C.고객번호)를 참조하는 상관 서브쿼리라 고객마다 따로 평가된다. ① 금액이 3000 이상인 주문이 있는 고객은 가윤(3000)과 다온(5000)이므로 2행이다. ② 주문이 하나도 없는 고객은 고객번호 4인 라희뿐이다.",
   "difficulty": 2
  },
  {
   "id": "gp2-u01-c03-q6",
   "conceptId": "gp2-u01-c03",
   "type": "short",
   "stem": "다음 [A반], [B반] 테이블에 SQL ①~③을 각각 실행했을 때 결과의 행 수를 쓰시오.",
   "code": "[A반]\n과목\n----\n국어\n수학\n영어\n수학\n\n[B반]\n과목\n----\n수학\n과학\n영어\n\n-- ①\nSELECT 과목 FROM A반 UNION SELECT 과목 FROM B반;\n\n-- ②\nSELECT 과목 FROM A반 UNION ALL SELECT 과목 FROM B반;\n\n-- ③\nSELECT 과목 FROM A반 EXCEPT SELECT 과목 FROM B반;",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "4",
     "4행"
    ],
    [
     "7",
     "7행"
    ],
    [
     "1",
     "1행"
    ]
   ],
   "explanation": "① UNION은 중복을 제거한 합집합이라 국어, 수학, 영어, 과학의 4행이다. ② UNION ALL은 중복을 그대로 두므로 4 + 3 = 7행이다. ③ EXCEPT는 A반 결과에서 B반에도 있는 값을 뺀 차집합이고 중복도 제거하므로 국어 1행이다.",
   "difficulty": 2
  },
  {
   "id": "gp2-u01-c03-q7",
   "conceptId": "gp2-u01-c03",
   "type": "mc",
   "stem": "고객 테이블과 주문 테이블에서 \"주문을 한 번도 하지 않은 고객의 이름\"을 조회하는 SQL로 옳은 것은? (주문 테이블의 고객번호에는 NULL이 없다.)",
   "choices": [
    "SELECT 이름 FROM 고객 WHERE 고객번호 IN (SELECT 고객번호 FROM 주문);",
    "SELECT 이름 FROM 고객 WHERE 고객번호 <> (SELECT 고객번호 FROM 주문);",
    "SELECT 이름 FROM 고객 WHERE NOT EXISTS (SELECT * FROM 주문);",
    "SELECT 이름 FROM 고객 WHERE 고객번호 NOT IN (SELECT 고객번호 FROM 주문);"
   ],
   "answer": 3,
   "explanation": "NOT IN은 서브쿼리 목록의 어느 값과도 같지 않은 고객만 남기므로 주문이 없는 고객이 나온다. IN은 반대로 주문한 고객을 고른다. <>는 단일 행 연산자라 여러 행을 돌려주는 서브쿼리와 쓰면 오류가 난다. 바깥 고객을 참조하지 않는 NOT EXISTS는 주문 테이블에 행이 하나라도 있으면 모든 고객에 대해 거짓이 되어 아무것도 나오지 않는다.",
   "difficulty": 2
  },
  {
   "id": "gp2-u01-c04-q1",
   "conceptId": "gp2-u01-c04",
   "type": "short",
   "stem": "학생 테이블에 학번 2024005, 이름 '정다은', 학과 '전자'인 학생을 추가하려고 한다. 빈칸 ①, ②에 들어갈 키워드를 쓰시오.",
   "code": "( ① ) 학생 (학번, 이름, 학과)\n( ② ) (2024005, '정다은', '전자');",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "INSERT INTO"
    ],
    [
     "VALUES"
    ]
   ],
   "explanation": "삽입문은 INSERT INTO 테이블 (열 목록) VALUES (값 목록) 형식이다. INTO는 표준 SQL과 Oracle에서 생략할 수 없고, 값 목록 앞의 키워드는 VALUES(복수형)다. 열 목록과 값 목록은 개수와 순서가 맞아야 한다.",
   "difficulty": 1
  },
  {
   "id": "gp2-u01-c04-q2",
   "conceptId": "gp2-u01-c04",
   "type": "short",
   "stem": "학생 테이블에서 이름이 '홍길동'인 학생의 학년을 3으로 바꾸고 점수를 기존 점수보다 5점 높게 바꾸려고 한다. 빈칸 ①~③에 들어갈 키워드를 쓰시오.",
   "code": "( ① ) 학생\n( ② ) 학년 = 3, 점수 = 점수 + 5\n( ③ ) 이름 = '홍길동';",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "UPDATE"
    ],
    [
     "SET"
    ],
    [
     "WHERE"
    ]
   ],
   "explanation": "수정문은 UPDATE 테이블 SET 열 = 값 [, 열 = 값] WHERE 조건 형식이다. 바꿀 열이 여럿이면 SET 뒤에서 쉼표로 구분하고, 대상 행은 WHERE로 지정한다. WHERE를 빼면 모든 학생의 값이 바뀐다.",
   "difficulty": 1
  },
  {
   "id": "gp2-u01-c04-q3",
   "conceptId": "gp2-u01-c04",
   "type": "short",
   "stem": "학생 테이블에서 학과가 '경영' 또는 '회계'인 학생을 모두 삭제하려고 한다. 빈칸 ①, ②에 들어갈 키워드를 쓰시오.",
   "code": "( ① ) 학생\nWHERE 학과 ( ② ) ('경영', '회계');",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "DELETE FROM"
    ],
    [
     "IN"
    ]
   ],
   "explanation": "삭제문은 DELETE FROM 테이블 WHERE 조건 형식이다. 행 단위로 지우므로 DELETE 뒤에 열 이름이나 *를 쓰지 않는다. 학과가 목록 중 하나와 같은 행은 IN으로 고른다. 테이블 자체를 없애는 DROP TABLE과 혼동하지 않는다.",
   "difficulty": 1
  },
  {
   "id": "gp2-u01-c04-q4",
   "conceptId": "gp2-u01-c04",
   "type": "short",
   "stem": "다음 [상품] 테이블에 SQL 문을 위에서부터 차례로 실행했을 때 마지막 SELECT 문의 결과 값을 쓰시오.",
   "code": "[상품]\n상품코드 | 상품명 | 가격 | 재고\n---------+--------+------+-----\nP1       | 볼펜   | 1000 | 50\nP2       | 공책   | 2000 | 30\nP3       | 지우개 | 500  | 0\nP4       | 연필   | 800  | 20\n\nUPDATE 상품 SET 가격 = 가격 + 200 WHERE 가격 < 1000;\nDELETE FROM 상품 WHERE 재고 = 0;\nINSERT INTO 상품 VALUES ('P5', '자', 1500, 10);\nSELECT SUM(가격) FROM 상품;",
   "answers": [
    [
     "5500"
    ]
   ],
   "explanation": "UPDATE는 가격이 1000 미만인 지우개(500 → 700)와 연필(800 → 1000)만 바꾼다. 볼펜(1000)은 1000 미만이 아니라 그대로다. DELETE로 재고가 0인 지우개가 지워지고, INSERT로 자(1500)가 추가된다. 남은 가격은 1000 + 2000 + 1000 + 1500 = 5500이다.",
   "difficulty": 2
  },
  {
   "id": "gp2-u01-c04-q5",
   "conceptId": "gp2-u01-c04",
   "type": "short",
   "stem": "다음 [학생], [우수학생] 테이블에서 INSERT 문을 실행한 뒤 SELECT 문의 결과 값을 쓰시오.",
   "code": "[학생]\n학번 | 이름 | 점수\n-----+------+-----\n1    | 가람 | 92\n2    | 나래 | 85\n3    | 다솜 | 90\n4    | 라온 | 78\n5    | 마루 | 95\n\n[우수학생]\n학번 | 이름\n-----+-----\n9    | 바다\n\nINSERT INTO 우수학생 (학번, 이름)\nSELECT 학번, 이름 FROM 학생 WHERE 점수 >= 90;\n\nSELECT COUNT(*) FROM 우수학생;",
   "answers": [
    [
     "4"
    ]
   ],
   "explanation": "INSERT INTO ~ SELECT는 조회된 행 수만큼 삽입한다. 점수가 90 이상인 학생은 가람(92), 다솜(90), 마루(95)의 3명이다. 우수학생 테이블에 원래 있던 바다 1행에 3행이 더해져 COUNT(*)는 4다.",
   "difficulty": 2
  },
  {
   "id": "gp2-u01-c04-q6",
   "conceptId": "gp2-u01-c04",
   "type": "mc",
   "stem": "학생 테이블에서 \"학번이 1002인 학생의 학년을 3으로, 점수를 95로 변경\"하는 SQL로 옳은 것은?",
   "choices": [
    "UPDATE 학생 SET 학년 = 3 AND 점수 = 95 WHERE 학번 = 1002;",
    "UPDATE 학생 SET 학년 = 3, 점수 = 95 WHERE 학번 = 1002;",
    "UPDATE 학생 SET 학년 = 3, 점수 = 95;",
    "UPDATE 학생 WHERE 학번 = 1002 SET 학년 = 3, 점수 = 95;"
   ],
   "answer": 1,
   "explanation": "SET 뒤에서 여러 열은 쉼표로 구분하고, WHERE는 SET 다음에 쓴다. SET 안을 AND로 이으면 두 열을 바꾸는 뜻이 되지 않는다(DBMS에 따라 오류가 나거나 학년에 논리식의 결과가 들어간다). WHERE가 없으면 모든 학생이 바뀌고, WHERE를 SET 앞에 쓰면 문법 오류다.",
   "difficulty": 2
  },
  {
   "id": "gp2-u01-c04-q7",
   "conceptId": "gp2-u01-c04",
   "type": "short",
   "stem": "다음 [사원], [부서] 테이블에 SQL 문을 차례로 실행했을 때 마지막 SELECT 문의 결과 ① COUNT(*)와 ② SUM(급여)의 값을 쓰시오.",
   "code": "[사원]\n이름 | 부서코드 | 급여\n-----+----------+-----\n가영 | D1       | 250\n나연 | D1       | 400\n다인 | D2       | 280\n라현 | D3       | 350\n마리 | D2       | 150\n\n[부서]\n부서코드 | 지역\n---------+-----\nD1       | 서울\nD2       | 부산\nD3       | 서울\n\nUPDATE 사원 SET 급여 = 급여 + 100\nWHERE 부서코드 IN (SELECT 부서코드 FROM 부서 WHERE 지역 = '서울');\n\nDELETE FROM 사원 WHERE 급여 < 300;\n\nSELECT COUNT(*), SUM(급여) FROM 사원;",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "3"
    ],
    [
     "1300"
    ]
   ],
   "explanation": "서브쿼리가 지역이 서울인 부서코드 D1, D3을 돌려주므로 가영(250 → 350), 나연(400 → 500), 라현(350 → 450)의 급여가 오른다. 이어서 급여가 300 미만인 다인(280)과 마리(150)가 삭제된다. 남은 3명의 급여 합은 350 + 500 + 450 = 1300이다. 가영은 UPDATE로 300 이상이 되어 삭제되지 않는다.",
   "difficulty": 3
  },
  {
   "id": "gp2-u01-c05-q1",
   "conceptId": "gp2-u01-c05",
   "type": "short",
   "stem": "다음 조건을 만족하는 학생 테이블을 만들려고 한다. 빈칸 ①~④에 들어갈 키워드를 쓰시오.\n- 학번은 기본키이다.\n- 학년에는 1 이상 4 이하의 값만 들어갈 수 있다.\n- 학과코드는 학과 테이블의 학과코드를 참조하는 외래키이다.",
   "code": "CREATE TABLE 학생 (\n  학번     CHAR(5)      ( ① ),\n  이름     VARCHAR(20)  NOT NULL,\n  학년     INT          ( ② ) (학년 >= 1 AND 학년 <= 4),\n  학과코드 CHAR(2),\n  ( ③ ) (학과코드) ( ④ ) 학과(학과코드)\n);",
   "labels": [
    "①",
    "②",
    "③",
    "④"
   ],
   "answers": [
    [
     "PRIMARY KEY"
    ],
    [
     "CHECK"
    ],
    [
     "FOREIGN KEY"
    ],
    [
     "REFERENCES"
    ]
   ],
   "explanation": "기본키는 PRIMARY KEY, 값의 범위를 제한하는 조건식은 CHECK (조건식)으로 쓴다. 외래키는 FOREIGN KEY (열) REFERENCES 참조테이블(열) 형식이다. REFERENCE처럼 s를 빼먹거나 FOREIGN을 FOREGIN으로 쓰는 철자 실수에 주의한다.",
   "difficulty": 2
  },
  {
   "id": "gp2-u01-c05-q2",
   "conceptId": "gp2-u01-c05",
   "type": "short",
   "stem": "학생 테이블에 대해 다음 작업을 하는 SQL을 완성하려고 한다. 빈칸 ①~③에 들어갈 키워드를 쓰시오.\n(1) 주소 열(VARCHAR(50))을 추가한다.\n(2) 연락처 열을 삭제한다.\n(3) 이름 열의 크기를 VARCHAR(30)으로 바꾼다(Oracle·MySQL 형식).",
   "code": "ALTER TABLE 학생 ( ① ) 주소 VARCHAR(50);\nALTER TABLE 학생 ( ② ) COLUMN 연락처;\nALTER TABLE 학생 ( ③ ) 이름 VARCHAR(30);",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "ADD",
     "ADD COLUMN"
    ],
    [
     "DROP"
    ],
    [
     "MODIFY",
     "MODIFY COLUMN"
    ]
   ],
   "explanation": "테이블 구조 변경은 모두 ALTER TABLE로 시작한다. 열 추가는 ADD, 열 삭제는 DROP COLUMN, 열의 자료형·크기 변경은 Oracle·MySQL에서 MODIFY를 쓴다. 테이블 자체를 지우는 DROP TABLE이나 데이터를 고치는 UPDATE와 혼동하지 않는다.",
   "difficulty": 1
  },
  {
   "id": "gp2-u01-c05-q3",
   "conceptId": "gp2-u01-c05",
   "type": "short",
   "stem": "학생 테이블에서 점수가 90 이상인 학생의 학번과 이름으로 우수학생 뷰를 만들고, 이메일 열에 중복 값을 허용하지 않는 인덱스 idx_이메일을 만들려고 한다. 빈칸 ①~④에 들어갈 키워드를 쓰시오.",
   "code": "CREATE ( ① ) 우수학생\n( ② ) SELECT 학번, 이름 FROM 학생 WHERE 점수 >= 90;\n\nCREATE ( ③ ) INDEX idx_이메일\n( ④ ) 학생 (이메일);",
   "labels": [
    "①",
    "②",
    "③",
    "④"
   ],
   "answers": [
    [
     "VIEW"
    ],
    [
     "AS"
    ],
    [
     "UNIQUE"
    ],
    [
     "ON"
    ]
   ],
   "explanation": "뷰는 CREATE VIEW 뷰이름 AS SELECT ... 형식이며 AS를 빠뜨리면 안 된다. 중복을 허용하지 않는 인덱스는 INDEX 앞에 UNIQUE를 붙이고, 인덱스를 만들 테이블과 열은 ON 테이블(열)로 지정한다.",
   "difficulty": 2
  },
  {
   "id": "gp2-u01-c05-q4",
   "conceptId": "gp2-u01-c05",
   "type": "short",
   "stem": "학과와 학생 테이블이 다음 DDL로 만들어져 있고 데이터는 아래와 같다. DELETE 문을 실행한 뒤 SELECT 문의 결과 값을 쓰시오.",
   "code": "CREATE TABLE 학과 (\n  학과코드 CHAR(2) PRIMARY KEY,\n  학과명   VARCHAR(20)\n);\n\nCREATE TABLE 학생 (\n  학번     INT PRIMARY KEY,\n  이름     VARCHAR(20),\n  학과코드 CHAR(2),\n  FOREIGN KEY (학과코드) REFERENCES 학과(학과코드)\n    ON DELETE CASCADE\n);\n\n[학과]\n학과코드 | 학과명\n---------+-------\nC1       | 컴공\nC2       | 전자\nC3       | 경영\n\n[학생]\n학번 | 이름 | 학과코드\n-----+------+---------\n1    | 가람 | C1\n2    | 나래 | C2\n3    | 다솜 | C1\n4    | 라온 | C3\n5    | 마루 | C1\n\nDELETE FROM 학과 WHERE 학과코드 = 'C1';\nSELECT COUNT(*) FROM 학생;",
   "answers": [
    [
     "2"
    ]
   ],
   "explanation": "학생의 외래키에 ON DELETE CASCADE가 지정되어 있으므로 학과 C1이 삭제되면 C1을 참조하는 학생(가람, 다솜, 마루)도 함께 삭제된다. 남는 학생은 나래와 라온의 2명이다. 옵션이 없거나 RESTRICT였다면 참조하는 학생이 있어 DELETE 자체가 거부된다.",
   "difficulty": 2
  },
  {
   "id": "gp2-u01-c05-q5",
   "conceptId": "gp2-u01-c05",
   "type": "short",
   "stem": "부서와 사원 테이블이 다음 DDL로 만들어져 있고 데이터는 아래와 같다. DELETE 문을 실행한 뒤 SELECT 문 ①, ②의 결과 값을 쓰시오.",
   "code": "CREATE TABLE 부서 (\n  부서코드 CHAR(2) PRIMARY KEY,\n  부서명   VARCHAR(20)\n);\n\nCREATE TABLE 사원 (\n  사번     INT PRIMARY KEY,\n  이름     VARCHAR(20),\n  부서코드 CHAR(2),\n  FOREIGN KEY (부서코드) REFERENCES 부서(부서코드)\n    ON DELETE SET NULL\n);\n\n[부서]\n부서코드 | 부서명\n---------+-------\nD1       | 영업\nD2       | 개발\nD3       | 인사\n\n[사원]\n사번 | 이름 | 부서코드\n-----+------+---------\n1    | 강   | D1\n2    | 남   | D2\n3    | 도   | D2\n4    | 류   | NULL\n5    | 문   | D3\n\nDELETE FROM 부서 WHERE 부서코드 = 'D2';\n-- ①\nSELECT COUNT(*) FROM 사원;\n-- ②\nSELECT COUNT(*) FROM 사원 WHERE 부서코드 IS NULL;",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "5"
    ],
    [
     "3"
    ]
   ],
   "explanation": "ON DELETE SET NULL이므로 부서 D2가 삭제되어도 사원은 삭제되지 않고, D2를 참조하던 남과 도의 부서코드만 NULL로 바뀐다. 따라서 사원은 그대로 5명이다. 부서코드가 NULL인 사원은 원래 NULL이던 류와 남, 도를 합쳐 3명이다.",
   "difficulty": 3
  },
  {
   "id": "gp2-u01-c05-q6",
   "conceptId": "gp2-u01-c05",
   "type": "short",
   "stem": "다음 SQL 문을 차례로 실행했다. 각 INSERT 문은 따로 실행되며, 제약조건을 위반한 문장만 실패하고 나머지는 정상 반영된다. 마지막 SELECT 문의 결과 값을 쓰시오.",
   "code": "CREATE TABLE 회원 (\n  아이디 VARCHAR(10) PRIMARY KEY,\n  이름   VARCHAR(20) NOT NULL,\n  나이   INT CHECK (나이 >= 14)\n);\n\nINSERT INTO 회원 VALUES ('a01', '김하나', 20);\nINSERT INTO 회원 VALUES ('a02', '이두리', 13);\nINSERT INTO 회원 VALUES ('a01', '박세찬', 30);\nINSERT INTO 회원 VALUES ('a03', NULL, 25);\nINSERT INTO 회원 VALUES ('a04', '최네온', 14);\n\nSELECT COUNT(*) FROM 회원;",
   "answers": [
    [
     "2"
    ]
   ],
   "explanation": "a02는 나이 13이 CHECK (나이 >= 14)를 위반해 실패한다. 두 번째 a01은 기본키 중복이라 실패하고, a03은 NOT NULL인 이름에 NULL을 넣어 실패한다. 성공하는 것은 첫 번째 a01과 a04(14는 14 이상이라 통과)뿐이므로 2다.",
   "difficulty": 2
  },
  {
   "id": "gp2-u01-c05-q7",
   "conceptId": "gp2-u01-c05",
   "type": "mc",
   "stem": "표준 SQL 기준으로, 학생 테이블을 삭제하면서 학생 테이블을 기반으로 만든 뷰도 함께 삭제되게 하는 SQL로 옳은 것은?",
   "choices": [
    "DROP TABLE 학생 RESTRICT;",
    "DELETE FROM 학생;",
    "DROP TABLE 학생 CASCADE;",
    "TRUNCATE TABLE 학생;"
   ],
   "answer": 2,
   "explanation": "DROP TABLE ~ CASCADE는 테이블에 의존하는 뷰 등의 개체까지 함께 삭제한다. RESTRICT는 의존하는 뷰가 있으면 삭제를 거부한다. DELETE FROM은 행만 지우는 DML이고, TRUNCATE TABLE도 모든 행만 지울 뿐 테이블과 뷰는 남는다.",
   "difficulty": 2
  },
  {
   "id": "gp2-u01-c06-q1",
   "conceptId": "gp2-u01-c06",
   "type": "short",
   "stem": "사용자 홍길동에게 학생 테이블의 SELECT, UPDATE 권한을 부여하고, 홍길동이 이 권한을 다른 사용자에게도 부여할 수 있게 하려고 한다. 빈칸 ①~③에 들어갈 키워드를 쓰시오.",
   "code": "GRANT SELECT, UPDATE ( ① ) 학생 ( ② ) 홍길동 ( ③ );",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "ON"
    ],
    [
     "TO"
    ],
    [
     "WITH GRANT OPTION"
    ]
   ],
   "explanation": "권한 부여는 GRANT 권한 ON 개체 TO 사용자 형식이다. 받은 권한을 다른 사용자에게 다시 줄 수 있게 하려면 끝에 WITH GRANT OPTION을 붙인다. REVOKE에서 쓰는 FROM과 혼동하지 않는다.",
   "difficulty": 1
  },
  {
   "id": "gp2-u01-c06-q2",
   "conceptId": "gp2-u01-c06",
   "type": "short",
   "stem": "사용자 홍길동의 학생 테이블 UPDATE 권한을 회수하되, 홍길동이 다른 사용자에게 부여한 UPDATE 권한도 연쇄적으로 회수하려고 한다. 빈칸 ①, ②에 들어갈 키워드를 쓰시오.",
   "code": "REVOKE UPDATE ON 학생 ( ① ) 홍길동 ( ② );",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "FROM"
    ],
    [
     "CASCADE"
    ]
   ],
   "explanation": "권한 회수는 REVOKE 권한 ON 개체 FROM 사용자 형식이다. 그 사용자가 넘겨준 권한까지 연쇄적으로 회수하는 옵션은 CASCADE다. RESTRICT는 넘겨준 권한이 있으면 회수를 거부한다.",
   "difficulty": 1
  },
  {
   "id": "gp2-u01-c06-q3",
   "conceptId": "gp2-u01-c06",
   "type": "short",
   "stem": "다음 요구사항에 맞게 빈칸 ①, ②에 들어갈 키워드를 쓰시오.\n① 공지 테이블의 SELECT 권한을 모든 사용자에게 부여한다.\n② 홍길동의 학생 테이블 SELECT 권한은 그대로 두고, 이 권한을 다른 사용자에게 부여할 수 있는 권한만 회수한다.",
   "code": "GRANT SELECT ON 공지 TO ( ① );\n\nREVOKE ( ② ) SELECT ON 학생 FROM 홍길동;",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "PUBLIC"
    ],
    [
     "GRANT OPTION FOR"
    ]
   ],
   "explanation": "모든 사용자를 뜻하는 키워드는 PUBLIC이다. REVOKE 바로 뒤에 GRANT OPTION FOR를 쓰면 권한 자체는 남고 다시 부여할 수 있는 권한(그랜트 옵션)만 회수된다. 홍길동이 이미 다른 사용자에게 넘겨준 권한이 있다면 그 권한까지 회수하려면 CASCADE를 함께 써야 한다.",
   "difficulty": 2
  },
  {
   "id": "gp2-u01-c06-q4",
   "conceptId": "gp2-u01-c06",
   "type": "mc",
   "stem": "DBA가 홍길동에게 학생 테이블의 SELECT 권한을 WITH GRANT OPTION으로 부여했고, 홍길동은 이 권한을 임꺽정에게 부여했다. 이후 DBA가 다음 문장을 실행했을 때의 결과로 옳은 것은?\n\nREVOKE SELECT ON 학생 FROM 홍길동 CASCADE;",
   "choices": [
    "홍길동만 SELECT 권한을 잃고 임꺽정은 권한을 유지한다.",
    "홍길동은 SELECT 권한을 유지하고 다른 사용자에게 부여할 수 있는 권한만 잃는다.",
    "임꺽정이 권한을 가지고 있으므로 회수가 거부되어 두 사람 모두 권한을 유지한다.",
    "홍길동과 임꺽정 모두 SELECT 권한을 잃는다."
   ],
   "answer": 3,
   "explanation": "CASCADE는 회수 대상 사용자가 WITH GRANT OPTION으로 받은 권한을 다른 사용자에게 넘겨준 경우, 그 권한까지 연쇄적으로 회수한다. 따라서 홍길동과 임꺽정 모두 권한을 잃는다. 회수가 거부되는 것은 RESTRICT의 동작이고, 권한은 남기고 재부여 권한만 회수하는 것은 GRANT OPTION FOR의 동작이다.",
   "difficulty": 2
  },
  {
   "id": "gp2-u01-c06-q5",
   "conceptId": "gp2-u01-c06",
   "type": "short",
   "stem": "자동 커밋은 꺼져 있고 첫 문장을 실행하기 전 [재고] 테이블은 다음과 같다. SQL 문을 차례로 실행한 뒤 SELECT SUM(수량) FROM 재고; 의 결과 값을 쓰시오.",
   "code": "[재고]\n상품 | 수량\n-----+-----\nA    | 10\nB    | 20\n\nUPDATE 재고 SET 수량 = 수량 - 3 WHERE 상품 = 'A';\nSAVEPOINT SP1;\nDELETE FROM 재고 WHERE 상품 = 'B';\nSAVEPOINT SP2;\nUPDATE 재고 SET 수량 = 수량 * 2;\nROLLBACK TO SP1;\nUPDATE 재고 SET 수량 = 수량 + 1 WHERE 상품 = 'B';\nCOMMIT;",
   "answers": [
    [
     "28"
    ]
   ],
   "explanation": "A의 수량이 7이 된 뒤 SP1을 만든다. B 삭제와 SP2 생성, 수량 2배는 ROLLBACK TO SP1으로 모두 취소되어 A 7, B 20 상태로 돌아간다(SP2도 사라진다). 이어서 B가 21이 되고 COMMIT으로 확정된다. 합계는 7 + 21 = 28이다.",
   "difficulty": 2
  },
  {
   "id": "gp2-u01-c06-q6",
   "conceptId": "gp2-u01-c06",
   "type": "short",
   "stem": "자동 커밋은 꺼져 있고 로그 테이블(열: 번호)은 처음에 비어 있다. SQL 문을 차례로 실행한 뒤 SELECT SUM(번호) FROM 로그; 의 결과 값을 쓰시오.",
   "code": "INSERT INTO 로그 VALUES (1);\nINSERT INTO 로그 VALUES (2);\nCOMMIT;\nINSERT INTO 로그 VALUES (3);\nSAVEPOINT A;\nINSERT INTO 로그 VALUES (4);\nROLLBACK;\nINSERT INTO 로그 VALUES (5);\nCOMMIT;",
   "answers": [
    [
     "8"
    ]
   ],
   "explanation": "1과 2는 COMMIT으로 확정된다. 그다음 저장점 이름 없이 ROLLBACK을 실행했으므로 저장점 A와 관계없이 마지막 COMMIT 이후의 작업(3, 4 삽입)이 모두 취소된다. 이후 5가 삽입되어 COMMIT된다. 남은 값은 1, 2, 5이고 합은 8이다. ROLLBACK을 A까지만 되돌리는 것으로 보면 11이 되어 틀린다.",
   "difficulty": 3
  },
  {
   "id": "gp2-u01-c07-q1",
   "conceptId": "gp2-u01-c07",
   "type": "mc",
   "stem": "관계대수 연산과 기호의 연결로 옳지 않은 것은?",
   "choices": [
    "카티션 프로덕트(CARTESIAN PRODUCT) - ⋈",
    "셀렉트(SELECT) - σ",
    "프로젝트(PROJECT) - π",
    "디비전(DIVISION) - ÷"
   ],
   "answer": 0,
   "explanation": "카티션 프로덕트의 기호는 ×이고, ⋈는 조인(JOIN)의 기호다. 셀렉트는 σ(시그마)로 조건에 맞는 행을, 프로젝트는 π(파이)로 지정한 열을 고른다. 디비전은 ÷로 나타낸다.",
   "difficulty": 1
  },
  {
   "id": "gp2-u01-c07-q2",
   "conceptId": "gp2-u01-c07",
   "type": "short",
   "stem": "다음 관계대수식과 결과가 정확히 같은(중복 튜플 처리까지 같은) SQL을 완성하려고 한다. 빈칸 ①, ②에 들어갈 키워드를 쓰시오.\n\nπ 이름, 학년 (σ 학과='컴공' (학생))",
   "code": "SELECT ( ① ) 이름, 학년\nFROM 학생\n( ② ) 학과 = '컴공';",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "DISTINCT"
    ],
    [
     "WHERE"
    ]
   ],
   "explanation": "σ 학과='컴공'은 조건에 맞는 행을 고르는 연산이므로 WHERE 절에 해당한다. π 이름, 학년은 지정한 열만 뽑으면서 중복 튜플을 제거하므로 SELECT DISTINCT에 해당한다. DISTINCT가 없으면 이름과 학년이 같은 학생이 여러 번 나올 수 있어 결과가 달라진다.",
   "difficulty": 2
  },
  {
   "id": "gp2-u01-c07-q3",
   "conceptId": "gp2-u01-c07",
   "type": "short",
   "stem": "다음 [수강], [필수과목] 릴레이션에 대해 수강 ÷ 필수과목 연산을 했을 때 결과 릴레이션에 남는 학번을 쓰시오.",
   "code": "[수강]\n학번 | 과목\n-----+-----\nS1   | DB\nS1   | OS\nS2   | DB\nS2   | NW\nS3   | DB\nS3   | OS\nS3   | NW\nS4   | OS\n\n[필수과목]\n과목\n----\nDB\nOS\nNW",
   "answers": [
    [
     "S3"
    ]
   ],
   "explanation": "디비전은 필수과목의 모든 튜플(DB, OS, NW)과 짝을 이루는 수강 튜플을 찾고, 결과에서는 필수과목의 속성(과목)을 뺀 학번만 남긴다. S1은 NW, S2는 OS, S4는 DB와 NW가 없으므로 세 과목을 모두 수강한 S3만 남는다.",
   "difficulty": 2
  },
  {
   "id": "gp2-u01-c07-q4",
   "conceptId": "gp2-u01-c07",
   "type": "short",
   "stem": "다음 설명에 해당하는 절차형 SQL의 이름을 쓰시오.\n① 테이블에 INSERT·UPDATE·DELETE 같은 이벤트가 발생하면 DBMS가 자동으로 실행하며, 직접 호출할 수 없다.\n② RETURN으로 값 하나를 반드시 돌려주며, SELECT 문 등 SQL 식 안에서 호출해 사용한다.",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "트리거",
     "TRIGGER"
    ],
    [
     "사용자 정의 함수",
     "사용자정의 함수",
     "사용자 정의함수",
     "함수",
     "USER DEFINED FUNCTION",
     "USER-DEFINED FUNCTION",
     "UDF",
     "FUNCTION"
    ]
   ],
   "explanation": "데이터 변경 이벤트에 반응해 자동 실행되는 것은 트리거(Trigger)다. RETURN으로 단일 값을 반환하고 SQL 식 안에서 호출하는 것은 사용자 정의 함수(User-Defined Function)다. 프로시저는 CALL로 직접 호출하며 반환값이 없다는 점에서 둘과 구별된다.",
   "difficulty": 1
  },
  {
   "id": "gp2-u01-c07-q5",
   "conceptId": "gp2-u01-c07",
   "type": "short",
   "stem": "주문 테이블에 다음 트리거가 정의되어 있다(MySQL 형식). 재고 테이블이 아래와 같을 때 INSERT 문 3개를 차례로 실행한 뒤 재고 테이블에서 ① 볼펜과 ② 공책의 수량을 쓰시오.",
   "code": "CREATE TRIGGER 재고감소\nAFTER INSERT ON 주문\nFOR EACH ROW\nBEGIN\n  UPDATE 재고 SET 수량 = 수량 - NEW.수량\n  WHERE 상품 = NEW.상품;\nEND;\n\n[재고]\n상품 | 수량\n-----+-----\n볼펜 | 50\n공책 | 30\n\nINSERT INTO 주문 VALUES (1, '볼펜', 5);\nINSERT INTO 주문 VALUES (2, '공책', 10);\nINSERT INTO 주문 VALUES (3, '볼펜', 12);",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "33"
    ],
    [
     "20"
    ]
   ],
   "explanation": "AFTER INSERT ON 주문 FOR EACH ROW이므로 주문에 행이 하나 삽입될 때마다 트리거가 한 번씩 실행되고, NEW.상품과 NEW.수량은 방금 삽입된 행의 값이다. 볼펜은 50 - 5 - 12 = 33, 공책은 30 - 10 = 20이 된다.",
   "difficulty": 2
  },
  {
   "id": "gp2-u01-c07-q6",
   "conceptId": "gp2-u01-c07",
   "type": "short",
   "stem": "다음 [학생] 테이블에 SQL을 실행했을 때 이름이 라온인 행의 ① R 값과 ② D 값을 쓰시오.",
   "code": "[학생]\n이름 | 점수\n-----+-----\n가람 | 95\n나래 | 88\n다솜 | 95\n라온 | 80\n마루 | 88\n바다 | 70\n\nSELECT 이름,\n       RANK()       OVER (ORDER BY 점수 DESC) AS R,\n       DENSE_RANK() OVER (ORDER BY 점수 DESC) AS D\nFROM 학생;",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "5",
     "5위"
    ],
    [
     "3",
     "3위"
    ]
   ],
   "explanation": "점수 내림차순은 95, 95, 88, 88, 80, 70이다. RANK는 95 두 명이 1위, 88 두 명이 3위(2위를 건너뜀), 80인 라온이 5위다. DENSE_RANK는 순위를 건너뛰지 않아 95가 1, 88이 2, 80인 라온이 3이다.",
   "difficulty": 2
  },
  {
   "id": "gp2-u01-c07-q7",
   "conceptId": "gp2-u01-c07",
   "type": "short",
   "stem": "다음 [사원] 테이블에 SQL을 실행했을 때 결과 값을 쓰시오.",
   "code": "[사원]\n이름 | 부서 | 급여\n-----+------+-----\n강   | 영업 | 300\n남   | 영업 | 450\n도   | 영업 | 450\n류   | 개발 | 500\n문   | 개발 | 380\n박   | 인사 | 400\n\nSELECT COUNT(*)\nFROM (SELECT 이름,\n             RANK() OVER (PARTITION BY 부서 ORDER BY 급여 DESC) AS 순위\n      FROM 사원) T\nWHERE 순위 = 1;",
   "answers": [
    [
     "4"
    ]
   ],
   "explanation": "PARTITION BY 부서로 부서마다 따로 순위를 매긴다. 영업은 남과 도가 450으로 같아 둘 다 1위이고, 개발은 류(500), 인사는 박(400)이 1위다. 순위가 1인 행은 4개다. RANK 대신 ROW_NUMBER를 썼다면 동점자 중 한 명만 1번을 받아 3이 된다.",
   "difficulty": 3
  }
 ]
}
);
