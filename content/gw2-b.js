window.BB_CONTENT.push(
{
 "file": "gw2-b",
 "concepts": [
  {
   "id": "gw2-u02-c07",
   "summary": "인덱스는 칼럼 값과 행 위치를 정렬해 따로 저장한 검색용 구조다. 종류(B-트리·해시·비트맵, 클러스터드·넌클러스터드)별 쓰임새와 '검색은 빨라지고 변경은 느려진다'는 장단점이 자주 출제된다.",
   "body": "## 인덱스란\n인덱스(Index)는 테이블의 특정 칼럼 값과 그 값을 가진 행의 위치(주소)를 정렬해 따로 저장한 구조다. 책 뒤의 '찾아보기'와 같다. 인덱스가 없으면 DBMS는 테이블을 처음부터 끝까지 모두 읽어야 한다(전체 테이블 스캔, Full Table Scan). 인덱스가 있으면 정렬된 인덱스에서 값을 찾은 뒤 거기 적힌 위치로 바로 가서 행을 읽는다.\n\n| 구분 | 내용 |\n|---|---|\n| 장점 | WHERE 조건 검색, 조인, 정렬(ORDER BY) 속도 향상 |\n| 단점 | 인덱스를 저장할 추가 공간이 필요하다. INSERT·UPDATE·DELETE 때 인덱스도 함께 고쳐야 하므로 변경 작업이 느려진다 |\n\n## 생성과 삭제\n```\nCREATE [UNIQUE] INDEX 인덱스명 ON 테이블명 (칼럼명 [ASC | DESC], ...);\nDROP INDEX 인덱스명;\n```\n- `UNIQUE`를 붙이면 중복 값을 허용하지 않는 고유 인덱스가 된다. `UNIQUE`는 `INDEX` 앞에 쓴다.\n- 정렬 순서를 생략하면 오름차순(ASC)이다.\n- 두 개 이상의 칼럼으로 만든 인덱스를 결합(복합) 인덱스라 한다. 앞에 쓴 칼럼부터 차례로 정렬되므로 칼럼 순서가 중요하다.\n- 기본키(PRIMARY KEY)나 UNIQUE 제약조건을 정의하면 대부분의 DBMS가 인덱스를 자동으로 만든다.\n- `DROP INDEX` 문법은 DBMS마다 조금 다르다. 예를 들어 MySQL은 `DROP INDEX 인덱스명 ON 테이블명;` 형식이다.\n\n## 구조에 따른 종류\n| 종류 | 특징 | 알맞은 검색 |\n|---|---|---|\n| B-트리 인덱스 | 루트→브랜치→리프로 내려가는 균형 트리. 모든 리프의 깊이가 같아 어떤 값이든 비슷한 단계로 찾는다. 대부분 DBMS의 기본 인덱스 | `=` 검색과 범위 검색(`<`, `>`, BETWEEN) |\n| B+트리 인덱스 | B-트리의 변형. 행 위치 정보는 리프 노드에만 두고 리프끼리 연결해 순차·범위 검색이 빠르다 | 범위 검색, 순차 검색 |\n| 해시 인덱스 | 해시 함수로 값의 저장 위치를 바로 계산한다 | `=` 비교만 가능, 범위 검색 불가 |\n| 비트맵 인덱스 | 값마다 각 행의 해당 여부를 0/1 비트로 저장하고, 여러 조건을 AND·OR 비트 연산으로 결합한다 | 성별·여부처럼 값의 종류가 적은(카디널리티가 낮은) 칼럼, 조회 위주 환경(데이터 웨어하우스). 변경이 잦으면 불리 |\n| 함수 기반 인덱스 | 칼럼에 함수나 수식을 적용한 결과로 만든 인덱스. 예: `UPPER(이름)` | 조건에 같은 함수를 쓰는 검색 |\n\n```fig B+트리 인덱스에서 35를 찾는 길: 루트, 브랜치, 리프를 차례로 내려간 뒤 리프에 적힌 위치로 가서 행을 읽는다 (값은 예시)\n<svg viewBox=\"0 0 400 324\">\n  <text class=\"t-sm t-pencil t-l\" x=\"6\" y=\"27\">루트</text><text class=\"t-sm t-pencil t-l\" x=\"6\" y=\"97\">브랜치</text>\n  <text class=\"t-sm t-l\" x=\"236\" y=\"19\">35는 30 이상이므로</text><text class=\"t-sm t-l\" x=\"236\" y=\"35\">오른쪽으로</text>\n  <line x1=\"190\" y1=\"42\" x2=\"110\" y2=\"82\" marker-end=\"url(#bb-ar)\"/>\n  <line class=\"s-blue w3\" x1=\"210\" y1=\"42\" x2=\"294\" y2=\"82\" marker-end=\"url(#bb-ar-b)\"/>\n  <rect class=\"f-mark\" x=\"176\" y=\"12\" width=\"48\" height=\"30\"/><text x=\"200\" y=\"27\">30</text>\n  <text class=\"t-sm t-l\" x=\"330\" y=\"89\">45보다</text><text class=\"t-sm t-l\" x=\"330\" y=\"105\">작으므로 왼쪽</text>\n  <line x1=\"96\" y1=\"112\" x2=\"58\" y2=\"156\" marker-end=\"url(#bb-ar)\"/>\n  <line x1=\"112\" y1=\"112\" x2=\"146\" y2=\"156\" marker-end=\"url(#bb-ar)\"/>\n  <line class=\"s-blue w3\" x1=\"292\" y1=\"112\" x2=\"256\" y2=\"156\" marker-end=\"url(#bb-ar-b)\"/>\n  <line x1=\"308\" y1=\"112\" x2=\"344\" y2=\"156\" marker-end=\"url(#bb-ar)\"/>\n  <rect class=\"f-soft\" x=\"80\" y=\"82\" width=\"48\" height=\"30\"/><text x=\"104\" y=\"97\">15</text>\n  <rect class=\"f-mark\" x=\"276\" y=\"82\" width=\"48\" height=\"30\"/><text x=\"300\" y=\"97\">45</text>\n  <text class=\"t-sm t-pencil t-l\" x=\"6\" y=\"140\">리프</text>\n  <line x1=\"88\" y1=\"171\" x2=\"114\" y2=\"171\"/><line x1=\"182\" y1=\"171\" x2=\"218\" y2=\"171\"/><line x1=\"286\" y1=\"171\" x2=\"312\" y2=\"171\"/>\n  <rect class=\"f-soft\" x=\"20\" y=\"156\" width=\"68\" height=\"30\"/><line x1=\"54\" y1=\"156\" x2=\"54\" y2=\"186\"/><text x=\"37\" y=\"171\">5</text><text x=\"71\" y=\"171\">10</text>\n  <rect class=\"f-soft\" x=\"114\" y=\"156\" width=\"68\" height=\"30\"/><line x1=\"148\" y1=\"156\" x2=\"148\" y2=\"186\"/><text x=\"131\" y=\"171\">15</text><text x=\"165\" y=\"171\">20</text>\n  <rect class=\"f-soft\" x=\"218\" y=\"156\" width=\"68\" height=\"30\"/><rect class=\"f-hl\" x=\"252\" y=\"156\" width=\"34\" height=\"30\"/><text x=\"235\" y=\"171\">30</text><text x=\"269\" y=\"171\">35</text>\n  <rect class=\"f-soft\" x=\"312\" y=\"156\" width=\"68\" height=\"30\"/><line x1=\"346\" y1=\"156\" x2=\"346\" y2=\"186\"/><text x=\"329\" y=\"171\">45</text><text x=\"363\" y=\"171\">50</text>\n  <text class=\"t-sm t-pencil\" x=\"120\" y=\"202\">리프끼리 정렬된 순서로 이어져 있다</text>\n  <line class=\"s-blue w3\" x1=\"269\" y1=\"186\" x2=\"178\" y2=\"252\" marker-end=\"url(#bb-ar-b)\"/>\n  <text class=\"t-sm t-blue t-l\" x=\"240\" y=\"226\">행의 위치를 따라간다</text>\n  <text class=\"t-sm t-pencil t-l\" x=\"20\" y=\"240\">테이블</text>\n  <rect class=\"f-paper\" x=\"20\" y=\"252\" width=\"360\" height=\"34\"/><rect class=\"f-hl\" x=\"155\" y=\"252\" width=\"45\" height=\"34\"/>\n  <line x1=\"65\" y1=\"252\" x2=\"65\" y2=\"286\"/><line x1=\"110\" y1=\"252\" x2=\"110\" y2=\"286\"/><line x1=\"245\" y1=\"252\" x2=\"245\" y2=\"286\"/><line x1=\"290\" y1=\"252\" x2=\"290\" y2=\"286\"/><line x1=\"335\" y1=\"252\" x2=\"335\" y2=\"286\"/>\n  <text x=\"42\" y=\"269\">20</text><text x=\"87\" y=\"269\">5</text><text x=\"132\" y=\"269\">45</text><text x=\"177\" y=\"269\">35</text><text x=\"222\" y=\"269\">10</text><text x=\"267\" y=\"269\">50</text><text x=\"312\" y=\"269\">30</text><text x=\"357\" y=\"269\">15</text>\n  <text class=\"t-sm\" x=\"200\" y=\"306\">칸 하나가 행 하나. 행은 키 순서와 상관없이 저장된 경우</text>\n</svg>\n```\n\n## 클러스터드와 넌클러스터드\n| 구분 | 클러스터드 인덱스(Clustered) | 넌클러스터드 인덱스(Non-clustered) |\n|---|---|---|\n| 저장 방식 | 테이블의 행 자체가 인덱스 키 순서대로 정렬되어 저장된다 | 데이터와 별도의 구조에 키 값과 행 위치(포인터)만 저장한다 |\n| 개수 | 테이블당 1개 (행은 한 가지 순서로만 저장할 수 있다) | 여러 개 가능 |\n| 검색 | 키 순서로 붙어 있어 범위 검색에 유리 | 인덱스에서 찾은 뒤 포인터를 따라 행을 한 번 더 찾아간다 |\n\n예를 들어 SQL Server는 기본키를 정의하면(클러스터드 인덱스가 아직 없을 때) 클러스터드 인덱스를, UNIQUE 제약조건에는 넌클러스터드 인덱스를 자동으로 만든다.\n\n## 인덱스 설계 시 고려사항\n- WHERE 조건, 조인 조건, ORDER BY에 자주 쓰이는 칼럼에 만든다.\n- 값의 종류가 많아 조건으로 걸렀을 때 소수의 행만 남는 칼럼일수록 B-트리 인덱스 효과가 크다.\n- 데이터 변경이 잦은 테이블·칼럼에는 신중히 만든다. 인덱스가 많을수록 변경 부담이 커진다.\n- 행 수가 적은 테이블이나 결과가 전체 행의 큰 비율을 차지하는 조회는 전체 테이블 스캔이 더 빠를 수 있다.\n- 인덱스 칼럼을 함수·연산으로 가공한 조건이나 `LIKE '%값'`처럼 앞에 와일드카드가 붙은 조건은 일반 인덱스로 값을 바로 찾아가지 못한다.\n\n> 암기: 인덱스는 검색을 빠르게, 변경을 느리게 한다. 해시는 '같다(=)'만, 비트맵은 '값 종류가 적은 칼럼', 클러스터드는 '테이블당 하나'.",
   "keyPoints": [
    "인덱스는 검색 속도를 높이지만 추가 저장 공간이 들고 INSERT·UPDATE·DELETE 부담은 커진다.",
    "생성은 CREATE [UNIQUE] INDEX 인덱스명 ON 테이블명(칼럼명); 삭제는 DROP INDEX 인덱스명; 이다.",
    "B-트리 인덱스는 = 검색과 범위 검색 모두에, 해시 인덱스는 = 비교에만 적합하다.",
    "비트맵 인덱스는 값의 종류가 적은 칼럼과 조회 위주 환경(데이터 웨어하우스)에 적합하다.",
    "클러스터드 인덱스는 행을 키 순서로 정렬해 저장하므로 테이블당 하나만 만들 수 있고, 넌클러스터드 인덱스는 여러 개 만들 수 있다."
   ],
   "sources": [
    {
     "title": "Wikipedia - Database index",
     "url": "https://en.wikipedia.org/wiki/Database_index"
    },
    {
     "title": "PostgreSQL 문서 - Index Types",
     "url": "https://www.postgresql.org/docs/current/indexes-types.html"
    },
    {
     "title": "Microsoft Learn - Clustered and Nonclustered Indexes",
     "url": "https://learn.microsoft.com/en-us/sql/relational-databases/indexes/clustered-and-nonclustered-indexes-described"
    }
   ]
  },
  {
   "id": "gw2-u02-c08",
   "summary": "집합 연산자(UNION·UNION ALL·INTERSECT·EXCEPT)는 두 SELECT 결과를 위아래로 합치고, 조인은 두 테이블을 옆으로 이어 붙인다. 중복 제거 여부, 내부·외부 조인의 결과 행, 교차 조인의 행 수가 자주 출제된다.",
   "body": "## 집합 연산자\n두 SELECT 문의 결과를 위아래로 합치는 연산자다. 두 SELECT의 칼럼 수가 같고 대응하는 칼럼의 데이터 형식이 호환되어야 한다. 결과의 칼럼 이름은 첫 번째 SELECT의 것을 따르고, ORDER BY는 전체 문장의 맨 끝에 한 번만 쓴다.\n\n| 연산자 | 결과 | 중복 행 |\n|---|---|---|\n| UNION | 합집합 | 제거 |\n| UNION ALL | 합집합 | 제거하지 않음 |\n| INTERSECT | 교집합 (두 결과에 모두 있는 행) | 제거 |\n| EXCEPT | 차집합 (첫 결과에서 두 번째 결과에 있는 행을 뺌). Oracle은 MINUS | 제거 |\n\n예: T1의 값이 1, 2, 2, 3이고 T2의 값이 2, 3, 3, 4일 때\n- T1 UNION T2 → 1, 2, 3, 4 (4행)\n- T1 UNION ALL T2 → 8행 (중복 그대로)\n- T1 INTERSECT T2 → 2, 3\n- T1 EXCEPT T2 → 1 / T2 EXCEPT T1 → 4\n\n```fig 본문 예의 T1과 T2에 집합 연산자를 쓴 결과 (칠한 부분의 값이 남고, 중복은 한 번만)\n<svg viewBox=\"0 0 400 336\">\n  <text x=\"100\" y=\"14\">T1: 1, 2, 2, 3</text><text x=\"300\" y=\"14\">T2: 2, 3, 3, 4</text>\n  <text class=\"t-b\" x=\"100\" y=\"42\">T1 UNION T2</text>\n  <path class=\"f-mark s-none\" d=\"M100,75.16 A34,34 0 1 0 100,132.84 A34,34 0 1 0 100,75.16 Z\"/>\n  <circle cx=\"82\" cy=\"104\" r=\"34\"/><circle cx=\"118\" cy=\"104\" r=\"34\"/>\n  <text class=\"t-sm t-pencil\" x=\"52\" y=\"64\">T1</text><text class=\"t-sm t-pencil\" x=\"148\" y=\"64\">T2</text>\n  <text x=\"66\" y=\"104\">1</text><text x=\"100\" y=\"95\">2</text><text x=\"100\" y=\"113\">3</text><text x=\"134\" y=\"104\">4</text>\n  <text class=\"t-b t-blue\" x=\"100\" y=\"154\">→ 1, 2, 3, 4</text>\n  <text class=\"t-b\" x=\"300\" y=\"42\">T1 INTERSECT T2</text>\n  <path class=\"f-mark s-none\" d=\"M300,75.16 A34,34 0 0 1 300,132.84 A34,34 0 0 1 300,75.16 Z\"/>\n  <circle cx=\"282\" cy=\"104\" r=\"34\"/><circle cx=\"318\" cy=\"104\" r=\"34\"/>\n  <text class=\"t-sm t-pencil\" x=\"252\" y=\"64\">T1</text><text class=\"t-sm t-pencil\" x=\"348\" y=\"64\">T2</text>\n  <text x=\"266\" y=\"104\">1</text><text x=\"300\" y=\"95\">2</text><text x=\"300\" y=\"113\">3</text><text x=\"334\" y=\"104\">4</text>\n  <text class=\"t-b t-blue\" x=\"300\" y=\"154\">→ 2, 3</text>\n  <text class=\"t-b\" x=\"100\" y=\"182\">T1 EXCEPT T2</text>\n  <path class=\"f-mark s-none\" d=\"M100,215.16 A34,34 0 1 0 100,272.84 A34,34 0 0 1 100,215.16 Z\"/>\n  <circle cx=\"82\" cy=\"244\" r=\"34\"/><circle cx=\"118\" cy=\"244\" r=\"34\"/>\n  <text class=\"t-sm t-pencil\" x=\"52\" y=\"204\">T1</text><text class=\"t-sm t-pencil\" x=\"148\" y=\"204\">T2</text>\n  <text x=\"66\" y=\"244\">1</text><text x=\"100\" y=\"235\">2</text><text x=\"100\" y=\"253\">3</text><text x=\"134\" y=\"244\">4</text>\n  <text class=\"t-b t-blue\" x=\"100\" y=\"294\">→ 1</text>\n  <text class=\"t-b\" x=\"300\" y=\"182\">T2 EXCEPT T1</text>\n  <path class=\"f-mark s-none\" d=\"M300,215.16 A34,34 0 1 1 300,272.84 A34,34 0 0 0 300,215.16 Z\"/>\n  <circle cx=\"282\" cy=\"244\" r=\"34\"/><circle cx=\"318\" cy=\"244\" r=\"34\"/>\n  <text class=\"t-sm t-pencil\" x=\"252\" y=\"204\">T1</text><text class=\"t-sm t-pencil\" x=\"348\" y=\"204\">T2</text>\n  <text x=\"266\" y=\"244\">1</text><text x=\"300\" y=\"235\">2</text><text x=\"300\" y=\"253\">3</text><text x=\"334\" y=\"244\">4</text>\n  <text class=\"t-b t-blue\" x=\"300\" y=\"294\">→ 4</text>\n  <text class=\"t-sm t-pencil\" x=\"200\" y=\"322\">UNION ALL만 중복을 지우지 않아 4 + 4 = 8행이 된다</text>\n</svg>\n```\n\n> 조인은 두 테이블을 옆으로(칼럼 방향) 붙이고, 집합 연산자는 위아래로(행 방향) 붙인다.\n\n## 내부 조인(INNER JOIN)\n조인 조건을 만족하는 행끼리만 이어 붙인다. 짝이 없는 행은 결과에서 빠진다.\n\n| 종류 | 설명 |\n|---|---|\n| 동등 조인(Equi Join) | `=` 조건으로 조인한다. 가장 흔한 형태 |\n| 자연 조인(Natural Join) | 두 테이블에서 이름이 같은 칼럼끼리 자동으로 동등 조인하고, 그 공통 칼럼은 결과에 한 번만 나타낸다 |\n| 세타 조인(Theta Join) | `=`, `<>`, `<`, `>`, `<=`, `>=` 같은 비교 연산자(θ)를 조건으로 쓰는 조인의 일반형. `=` 이외의 조건을 쓰면 비동등 조인(Non-Equi Join)이라 한다 |\n\n```\n-- ON 절 방식\nSELECT 학생.이름, 학과.학과명\nFROM 학생 INNER JOIN 학과 ON 학생.학과코드 = 학과.학과코드;\n-- WHERE 절 방식 (같은 결과)\nSELECT 학생.이름, 학과.학과명\nFROM 학생, 학과\nWHERE 학생.학과코드 = 학과.학과코드;\n-- 이름이 같은 칼럼으로 조인 (공통 칼럼은 한 번만 표시)\nSELECT * FROM 학생 JOIN 학과 USING (학과코드);\nSELECT * FROM 학생 NATURAL JOIN 학과;\n```\n\n## 외부 조인(OUTER JOIN)\n조인 조건에 맞는 짝이 없는 행도 버리지 않고 결과에 남긴다. 짝이 없는 쪽의 칼럼은 NULL로 채운다.\n\n| 종류 | 결과에 모두 남는 행 |\n|---|---|\n| LEFT OUTER JOIN | 왼쪽 테이블의 모든 행 |\n| RIGHT OUTER JOIN | 오른쪽 테이블의 모든 행 |\n| FULL OUTER JOIN | 양쪽 테이블의 모든 행 |\n\nOracle 전용 표기 `(+)`는 NULL로 채워질 쪽(짝이 없을 수 있는 쪽)의 칼럼에 붙인다. `WHERE A.x = B.x(+)`는 A의 모든 행을 남기므로 `A LEFT OUTER JOIN B`와 같다.\n\n## 그 밖의 조인\n- 셀프 조인(Self Join): 한 테이블에 별칭을 두 개 붙여 자기 자신과 조인한다. 예: 사원 테이블에서 사원 이름과 그 관리자 이름을 함께 조회한다.\n- 교차 조인(Cross Join): 조인 조건 없이 모든 행을 조합하는 카티션 곱이다. 결과 행 수는 m × n이다. `CROSS JOIN`으로 쓰거나 FROM 절에 테이블을 나열하고 조건을 생략하면 된다.\n\n## 예시로 비교\n학생(김철수 D1, 이영희 D2, 박민수 D9)과 학과(D1 컴퓨터, D2 전자, D3 기계)를 학과코드로 조인하면 다음과 같다.\n\n| 조인 | 결과 행 수 | 설명 |\n|---|---|---|\n| INNER | 2 | 김철수-컴퓨터, 이영희-전자 |\n| LEFT (학생 기준) | 3 | 박민수는 학과명이 NULL |\n| RIGHT (학과 기준) | 3 | 기계 학과는 학생 이름이 NULL |\n| FULL | 4 | 양쪽의 짝 없는 행이 모두 포함 |\n| CROSS | 9 | 3 × 3 |\n\n> 암기: LEFT는 왼쪽을 다 살린다. (+)는 모자란 쪽(NULL이 채워질 쪽)에 붙인다.",
   "keyPoints": [
    "UNION과 INTERSECT, EXCEPT는 중복 행을 제거하고, UNION ALL은 중복 행을 그대로 둔다.",
    "집합 연산을 하려면 두 SELECT의 칼럼 수가 같고 대응 칼럼의 데이터 형식이 호환되어야 한다.",
    "자연 조인은 이름이 같은 칼럼으로 자동 동등 조인하며 공통 칼럼을 한 번만 표시한다.",
    "LEFT·RIGHT·FULL OUTER JOIN은 각각 왼쪽·오른쪽·양쪽 테이블의 모든 행을 남기고 짝이 없으면 NULL로 채운다.",
    "Oracle의 A.x = B.x(+)는 A 기준 LEFT OUTER JOIN이다.",
    "교차 조인(카티션 곱)의 결과 행 수는 두 테이블 행 수의 곱이다."
   ],
   "sources": [
    {
     "title": "Oracle Database SQL Language Reference 19c - The UNION [ALL], INTERSECT, MINUS Operators",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/The-UNION-ALL-INTERSECT-MINUS-Operators.html"
    },
    {
     "title": "Oracle Database SQL Language Reference 19c - Joins",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Joins.html"
    }
   ]
  },
  {
   "id": "gw2-u02-c09",
   "summary": "서브쿼리는 SQL 문 안에 괄호로 넣은 SELECT 문이다. 위치(인라인 뷰·스칼라 서브쿼리), 반환 행 수(단일 행·다중 행), 다중 행 연산자(IN·ANY·ALL·EXISTS), 상관 서브쿼리의 동작을 묻는 문제가 출제된다.",
   "body": "## 서브쿼리란\n서브쿼리(Subquery)는 SQL 문 안에 괄호로 넣은 또 하나의 SELECT 문이다. 바깥쪽 문장을 메인쿼리(주 질의), 안쪽을 서브쿼리(부속 질의)라 한다. 서브쿼리는 반드시 괄호로 감싼다.\n\n## 위치에 따른 이름\n| 위치 | 이름 | 특징 |\n|---|---|---|\n| WHERE·HAVING 절 | 중첩 서브쿼리(Nested Subquery) | 조건에 쓸 값이나 값 목록을 만든다 |\n| FROM 절 | 인라인 뷰(Inline View) | 실행 중에만 존재하는 임시 테이블처럼 쓴다 |\n| SELECT 절 | 스칼라 서브쿼리(Scalar Subquery) | 한 행 한 칼럼, 즉 값 하나만 돌려준다. 결과가 0행이면 NULL, 2행 이상이면 오류 |\n\n```\n-- 인라인 뷰: 부서별 평균 급여가 400 이상인 부서\nSELECT 부서, 평균\nFROM (SELECT 부서, AVG(급여) AS 평균 FROM 사원 GROUP BY 부서) T\nWHERE 평균 >= 400;\n```\n\n## 반환 결과에 따른 분류\n| 구분 | 결과 | 쓸 수 있는 연산자 |\n|---|---|---|\n| 단일 행 서브쿼리 | 1행 | `=`, `<>`, `>`, `>=`, `<`, `<=` (결과가 여러 행이면 오류) |\n| 다중 행 서브쿼리 | 여러 행 | `IN`, `ANY`(=`SOME`), `ALL`, `EXISTS` |\n| 다중 칼럼 서브쿼리 | 여러 칼럼 | `WHERE (A, B) IN (SELECT X, Y ...)`처럼 칼럼 묶음으로 비교 |\n\n단일 행 연산자에 여러 행을 돌려주는 서브쿼리를 쓰면 표준 SQL과 Oracle 등에서는 오류가 난다. 첫 행만 골라 비교하지 않는다.\n\n## 다중 행 연산자\n| 연산자 | 참이 되는 경우 |\n|---|---|\n| IN | 서브쿼리 결과 중 하나와 같으면 (`= ANY`와 같다) |\n| ANY / SOME | 결과 중 하나라도 비교 조건을 만족하면 |\n| ALL | 결과 전부에 대해 비교 조건을 만족하면 |\n| EXISTS | 서브쿼리 결과가 1행 이상 존재하면 (값은 비교하지 않는다) |\n\nANY·ALL은 최솟값·최댓값으로 바꿔 생각하면 쉽다(결과에 NULL이 없을 때).\n\n| 조건 | 같은 뜻 |\n|---|---|\n| `> ANY (...)` | 최솟값보다 크다 |\n| `< ANY (...)` | 최댓값보다 작다 |\n| `> ALL (...)` | 최댓값보다 크다 |\n| `< ALL (...)` | 최솟값보다 작다 |\n\n서브쿼리 결과가 0행이면 ANY 조건은 거짓, ALL 조건은 참이 된다.\n\n## 상관 서브쿼리\n상관 서브쿼리(Correlated Subquery)는 서브쿼리 안에서 메인쿼리의 칼럼을 참조하는 서브쿼리다. 메인쿼리가 처리하는 행마다 (개념적으로) 한 번씩 다시 실행된다. 메인쿼리와 상관없이 혼자 실행할 수 있는 일반(비상관) 서브쿼리와 구별한다.\n\n```\n-- 자기 부서 평균보다 급여가 많은 사원\nSELECT 이름, 급여 FROM 사원 E\nWHERE 급여 > (SELECT AVG(급여) FROM 사원\n              WHERE 부서 = E.부서);\n```\n`E.부서`는 메인쿼리가 지금 보고 있는 행의 값이다. 그래서 사원마다 그 사원이 속한 부서의 평균을 새로 구해 비교한다. EXISTS와 함께 자주 쓴다.\n\n> 암기: FROM 안은 인라인 뷰, SELECT 안은 스칼라. > ALL은 최댓값보다 크고, > ANY는 최솟값보다 크다.",
   "keyPoints": [
    "FROM 절의 서브쿼리는 인라인 뷰, SELECT 절에서 값 하나를 돌려주는 서브쿼리는 스칼라 서브쿼리다.",
    "단일 행 서브쿼리는 =, >, < 등 단일 행 연산자와, 다중 행 서브쿼리는 IN·ANY·ALL·EXISTS와 쓴다.",
    "IN은 = ANY와 같고, > ALL은 최댓값보다 큼, > ANY는 최솟값보다 큼을 뜻한다.",
    "EXISTS는 서브쿼리 결과 행이 하나라도 있으면 참이다.",
    "상관 서브쿼리는 메인쿼리의 칼럼을 참조하며 메인쿼리의 행마다 다시 실행된다."
   ],
   "sources": [
    {
     "title": "Oracle Database SQL Language Reference 19c - Using Subqueries",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Using-Subqueries.html"
    },
    {
     "title": "Oracle Database SQL Language Reference 19c - Comparison Conditions (ANY, SOME, ALL)",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Comparison-Conditions.html"
    },
    {
     "title": "Oracle Database SQL Language Reference 19c - Scalar Subquery Expressions",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Scalar-Subquery-Expressions.html"
    }
   ]
  },
  {
   "id": "gw2-u03-c01",
   "summary": "관계대수는 결과를 얻는 연산 순서를 기술하는 절차적 언어이고, 관계해석은 원하는 결과만 기술하는 비절차적 언어다. 연산자 기호(σ·π·⋈·÷·∪·∩·−·×)의 의미와 디비전·카티션 프로덕트 결과가 자주 출제된다.",
   "body": "## 관계 데이터 언어\n관계 데이터 모델에서 원하는 데이터를 얻는 방법을 수학적으로 정의한 언어로 관계대수와 관계해석이 있다. SQL은 이 둘을 바탕으로 만들어진 언어다.\n\n| 구분 | 관계대수(Relational Algebra) | 관계해석(Relational Calculus) |\n|---|---|---|\n| 성격 | 절차적 언어. 결과를 얻기 위해 어떤 연산을 어떤 순서로 할지 기술한다(How) | 비절차적 언어. 원하는 결과가 무엇인지만 기술한다(What) |\n| 기반 | 집합론에 바탕을 둔 연산자 | 수학의 술어 해석(Predicate Calculus) |\n| 제안 | E. F. Codd (1970년 관계 모델과 함께) | E. F. Codd (튜플 관계해석) |\n| 종류 | 순수 관계 연산자, 일반 집합 연산자 | 튜플 관계해석, 도메인 관계해석 |\n\n관계대수와 관계해석으로 표현할 수 있는 질의의 범위(표현 능력)는 동등하다.\n\n## 순수 관계 연산자\n| 연산 | 기호 | 의미 |\n|---|---|---|\n| 셀렉트(SELECT) | σ (시그마) | 조건을 만족하는 튜플(행)만 골라낸다. 수평적 부분집합. SQL의 WHERE 절에 해당 |\n| 프로젝트(PROJECT) | π (파이) | 지정한 속성(열)만 뽑아내고 중복 튜플은 제거한다. 수직적 부분집합. SQL의 SELECT 칼럼 목록에 해당 |\n| 조인(JOIN) | ⋈ | 공통 속성을 기준으로 두 릴레이션의 튜플을 결합한다 |\n| 디비전(DIVISION) | ÷ | R ÷ S: S의 모든 튜플과 짝을 이루는 R의 튜플을 구하고, S의 속성은 빼고 나머지 속성만 남긴다 |\n\n표기 예: `σ 학년=3 (학생)`, `π 이름 (학생)`. 둘을 겹친 `π 이름 (σ 학년=3 (학생))`은 `SELECT DISTINCT 이름 FROM 학생 WHERE 학년 = 3;`과 같다.\n\n```fig 셀렉트(σ)는 조건에 맞는 행을, 프로젝트(π)는 지정한 열을 골라낸다 (표의 값은 예시, 칠한 부분이 결과)\n<svg viewBox=\"0 0 400 222\">\n  <text class=\"t-b\" x=\"92\" y=\"14\">셀렉트</text>\n  <text class=\"t-sm\" x=\"92\" y=\"34\">σ 학년=3 (학생)</text>\n  <text class=\"t-b\" x=\"308\" y=\"14\">프로젝트</text>\n  <text class=\"t-sm\" x=\"308\" y=\"34\">π 이름 (학생)</text>\n  <rect class=\"f-mark s-none\" x=\"14\" y=\"74\" width=\"156\" height=\"24\"/>\n  <rect class=\"f-mark s-none\" x=\"14\" y=\"122\" width=\"156\" height=\"24\"/>\n  <rect class=\"f-soft s-none\" x=\"14\" y=\"50\" width=\"156\" height=\"24\"/>\n  <rect x=\"14\" y=\"50\" width=\"156\" height=\"120\"/>\n  <line class=\"\" x1=\"14\" y1=\"74\" x2=\"170\" y2=\"74\"/>\n  <line class=\"s-pencil w1\" x1=\"14\" y1=\"98\" x2=\"170\" y2=\"98\"/>\n  <line class=\"s-pencil w1\" x1=\"14\" y1=\"122\" x2=\"170\" y2=\"122\"/>\n  <line class=\"s-pencil w1\" x1=\"14\" y1=\"146\" x2=\"170\" y2=\"146\"/>\n  <line class=\"s-pencil w1\" x1=\"66\" y1=\"50\" x2=\"66\" y2=\"170\"/>\n  <line class=\"s-pencil w1\" x1=\"118\" y1=\"50\" x2=\"118\" y2=\"170\"/>\n  <text class=\"t-b\" x=\"40\" y=\"62\">학번</text>\n  <text class=\"t-b\" x=\"92\" y=\"62\">이름</text>\n  <text class=\"t-b\" x=\"144\" y=\"62\">학년</text>\n  <text  x=\"40\" y=\"86\">101</text>\n  <text  x=\"92\" y=\"86\">김</text>\n  <text  x=\"144\" y=\"86\">3</text>\n  <text class=\"t-pencil\" x=\"40\" y=\"110\">102</text>\n  <text class=\"t-pencil\" x=\"92\" y=\"110\">이</text>\n  <text class=\"t-pencil\" x=\"144\" y=\"110\">2</text>\n  <text  x=\"40\" y=\"134\">103</text>\n  <text  x=\"92\" y=\"134\">박</text>\n  <text  x=\"144\" y=\"134\">3</text>\n  <text class=\"t-pencil\" x=\"40\" y=\"158\">104</text>\n  <text class=\"t-pencil\" x=\"92\" y=\"158\">최</text>\n  <text class=\"t-pencil\" x=\"144\" y=\"158\">1</text>\n  <rect class=\"f-mark s-none\" x=\"282\" y=\"50\" width=\"52\" height=\"120\"/>\n  <rect class=\"s-none\" x=\"230\" y=\"50\" width=\"156\" height=\"24\"/>\n  <rect x=\"230\" y=\"50\" width=\"156\" height=\"120\"/>\n  <line class=\"\" x1=\"230\" y1=\"74\" x2=\"386\" y2=\"74\"/>\n  <line class=\"s-pencil w1\" x1=\"230\" y1=\"98\" x2=\"386\" y2=\"98\"/>\n  <line class=\"s-pencil w1\" x1=\"230\" y1=\"122\" x2=\"386\" y2=\"122\"/>\n  <line class=\"s-pencil w1\" x1=\"230\" y1=\"146\" x2=\"386\" y2=\"146\"/>\n  <line class=\"s-pencil w1\" x1=\"282\" y1=\"50\" x2=\"282\" y2=\"170\"/>\n  <line class=\"s-pencil w1\" x1=\"334\" y1=\"50\" x2=\"334\" y2=\"170\"/>\n  <text class=\"t-b t-pencil\" x=\"256\" y=\"62\">학번</text>\n  <text class=\"t-b\" x=\"308\" y=\"62\">이름</text>\n  <text class=\"t-b t-pencil\" x=\"360\" y=\"62\">학년</text>\n  <text class=\"t-pencil\" x=\"256\" y=\"86\">101</text>\n  <text  x=\"308\" y=\"86\">김</text>\n  <text class=\"t-pencil\" x=\"360\" y=\"86\">3</text>\n  <text class=\"t-pencil\" x=\"256\" y=\"110\">102</text>\n  <text  x=\"308\" y=\"110\">이</text>\n  <text class=\"t-pencil\" x=\"360\" y=\"110\">2</text>\n  <text class=\"t-pencil\" x=\"256\" y=\"134\">103</text>\n  <text  x=\"308\" y=\"134\">박</text>\n  <text class=\"t-pencil\" x=\"360\" y=\"134\">3</text>\n  <text class=\"t-pencil\" x=\"256\" y=\"158\">104</text>\n  <text  x=\"308\" y=\"158\">최</text>\n  <text class=\"t-pencil\" x=\"360\" y=\"158\">1</text>\n  <text class=\"t-sm\" x=\"92\" y=\"186\">행을 고른다 (수평적 부분집합)</text>\n  <text class=\"t-sm t-pencil\" x=\"92\" y=\"204\">SQL의 WHERE 절</text>\n  <text class=\"t-sm\" x=\"308\" y=\"186\">열을 고른다 (수직적 부분집합)</text>\n  <text class=\"t-sm t-pencil\" x=\"308\" y=\"204\">SQL의 SELECT 칼럼 목록</text>\n</svg>\n```\n\n조인의 종류: 세타 조인(θ는 =, ≠, <, ≤, >, ≥ 중 하나), 동등 조인(θ가 =인 경우), 자연 조인(동등 조인 결과에서 중복되는 공통 속성을 하나 제거). 확장 연산으로 외부 조인(⟕ 왼쪽, ⟖ 오른쪽, ⟗ 완전)도 있다.\n\n## 일반 집합 연산자\n| 연산 | 기호 | 조건 | 결과 |\n|---|---|---|---|\n| 합집합(UNION) | ∪ | 합병 가능 | 두 릴레이션의 튜플을 합치고 중복은 제거 |\n| 교집합(INTERSECTION) | ∩ | 합병 가능 | 양쪽에 모두 있는 튜플 |\n| 차집합(DIFFERENCE) | − | 합병 가능 | R에는 있고 S에는 없는 튜플 |\n| 카티션 프로덕트(CARTESIAN PRODUCT) | × | 필요 없음 | 두 릴레이션 튜플의 모든 조합 |\n\n- 합병 가능(Union-Compatible): 두 릴레이션의 차수(속성 수)가 같고 대응하는 속성의 도메인이 같아야 한다.\n- 카티션 프로덕트 R × S의 차수는 R과 S 차수의 합, 카디널리티(튜플 수)는 R과 S 카디널리티의 곱이다. 예: 차수 3·튜플 4개인 R과 차수 2·튜플 5개인 S → 차수 5, 튜플 20개.\n\n## 디비전 예시\nR(사원, 기술) = (김, Java) (김, SQL) (이, Java) (박, Java) (박, SQL) (박, C), S(기술) = Java, SQL 일 때 R ÷ S = 김, 박이다. Java와 SQL을 모두 가진 사원만 남고, 결과 속성은 R의 속성 중 S에 없는 '사원'이다. 이는 SQL에 직접 대응하는 연산자가 없어 NOT EXISTS를 겹쳐 표현한다.\n\n## 관계해석\n- 튜플 관계해석: 튜플 변수를 사용한다. 예: `{ t | t ∈ 학생 ∧ t.학년 = 3 }` (학생 릴레이션에 속하고 학년이 3인 튜플 t의 집합)\n- 도메인 관계해석: 속성 값(도메인)의 범위를 갖는 도메인 변수를 사용한다.\n\n| 기호 | 이름 | 의미 |\n|---|---|---|\n| ∀ | 전칭 정량자(Universal Quantifier) | 모든 것에 대하여(for all) |\n| ∃ | 존재 정량자(Existential Quantifier) | 어떤 것이 존재한다(there exists) |\n| ∧, ∨, ¬ | 논리 연산자 | AND, OR, NOT |\n| ∈ | 원소 | 튜플이 릴레이션에 속한다 |\n\n> 암기: 대수는 절차(How), 해석은 비절차(What). σ는 행을 고르고 π는 열을 고른다. ÷는 '전부 가진 것'을 찾는다.",
   "keyPoints": [
    "관계대수는 절차적 언어, 관계해석은 술어 해석에 기반한 비절차적 언어이며 둘의 표현 능력은 동등하다.",
    "셀렉트(σ)는 조건에 맞는 튜플을 고르는 수평적 부분집합, 프로젝트(π)는 속성을 고르는 수직적 부분집합 연산이다.",
    "디비전 R ÷ S는 S의 모든 튜플과 짝을 이루는 R의 튜플을 S의 속성을 뺀 형태로 구한다.",
    "합집합·교집합·차집합은 합병 가능해야 하고, 카티션 프로덕트는 그렇지 않아도 된다.",
    "카티션 프로덕트의 차수는 두 차수의 합, 카디널리티는 두 카디널리티의 곱이다.",
    "관계해석에서 ∀는 전칭 정량자(모든 것에 대해), ∃는 존재 정량자(존재한다)다."
   ],
   "sources": [
    {
     "title": "Wikipedia - Relational algebra",
     "url": "https://en.wikipedia.org/wiki/Relational_algebra"
    },
    {
     "title": "Wikipedia - Tuple relational calculus",
     "url": "https://en.wikipedia.org/wiki/Tuple_relational_calculus"
    },
    {
     "title": "Tutorialspoint - DBMS Division Operation",
     "url": "https://www.tutorialspoint.com/dbms/dbms_division_operation.htm"
    }
   ]
  },
  {
   "id": "gw2-u03-c02",
   "summary": "데이터 모델은 구조·연산·제약 조건으로 이루어지고, 데이터베이스 설계는 요구 조건 분석 → 개념적 → 논리적 → 물리적 설계 → 구현 순서로 진행된다. 단계별 작업과 스키마 3계층(외부·개념·내부), 데이터 독립성이 자주 출제된다.",
   "body": "## 데이터 모델이란\n데이터 모델(Data Model)은 현실 세계의 정보를 컴퓨터에 표현하기 위해 단순화·추상화한 개념적 도구다. 데이터베이스 설계에서 데이터의 구조와 관계를 표현하는 데 쓴다.\n\n| 구성 요소 | 내용 |\n|---|---|\n| 구조(Structure) | 데이터 구조. 개체 타입과 개체 타입 사이의 관계를 나타낸다 |\n| 연산(Operation) | 데이터를 조회·삽입·삭제·변경하는 방법. 실제 데이터를 처리하는 작업을 명세한다 |\n| 제약 조건(Constraint) | 저장될 수 있는 데이터에 대한 논리적 제약(무결성 규칙) |\n\n데이터 모델에 표시할 요소는 개체(Entity), 속성(Attribute), 관계(Relationship)이며 E-R 모델에서 자세히 다룬다.\n\n| 종류 | 설명 |\n|---|---|\n| 개념적 데이터 모델 | 현실 세계를 사람이 이해하기 쉬운 개념 구조로 표현한다. 대표: E-R 모델 |\n| 논리적 데이터 모델 | 개념 구조를 DBMS가 처리할 수 있는 논리 구조로 표현한다. 관계·계층·망 데이터 모델 |\n| 물리적 데이터 모델 | 데이터가 저장 장치에 실제로 저장되는 방법을 표현한다 |\n\n## 데이터베이스 설계 단계\n요구 조건 분석 → 개념적 설계 → 논리적 설계 → 물리적 설계 → 구현\n\n| 단계 | 하는 일 | 산출물 |\n|---|---|---|\n| 요구 조건 분석 | 사용자의 데이터·처리 요구를 수집하고 명세한다 | 요구 조건 명세서 |\n| 개념적 설계 | 요구 조건을 DBMS에 독립적인 개념 구조로 표현한다. E-R 다이어그램을 작성하며 개념 스키마 모델링과 트랜잭션 모델링을 함께 한다 | E-R 다이어그램(개념 스키마) |\n| 논리적 설계 | 개념 스키마를 목표 DBMS의 데이터 모델(관계형이면 테이블)에 맞게 변환(매핑)한다. 정규화, 트랜잭션 인터페이스 설계 | 논리 스키마(테이블·키·관계) |\n| 물리적 설계 | 논리 스키마를 저장 장치에 효율적으로 저장할 구조를 정한다. 저장 레코드 형식, 인덱스 등 접근 경로, 레코드 집중(클러스터링) 등. 응답 시간, 저장 공간 효율, 트랜잭션 처리량을 고려한다 | 물리 스키마(내부 스키마) |\n| 구현 | 목표 DBMS의 DDL로 데이터베이스를 만들고 트랜잭션(응용 프로그램)을 작성한다 | 데이터베이스 |\n\n> 개념적 설계는 DBMS와 무관하고, 물리적 설계로 갈수록 특정 DBMS와 하드웨어에 가까워진다.\n\n## 스키마의 3계층\n스키마(Schema)는 데이터베이스의 구조와 제약 조건을 정의한 것이다. ANSI/SPARC 위원회(1975)는 이를 세 계층으로 나누었다.\n\n| 계층 | 관점 | 내용 |\n|---|---|---|\n| 외부 스키마 | 사용자·응용 프로그램 | 각 사용자가 필요로 하는 데이터베이스의 일부 구조. 서브 스키마, 사용자 뷰라고도 하며 여러 개가 있을 수 있다 |\n| 개념 스키마 | 조직 전체 | 데이터베이스 전체의 논리적 구조. 모든 개체·관계·제약 조건과 접근 권한·보안·무결성 규칙을 정의한다. 데이터베이스당 하나이며 보통 DBA가 작성한다 |\n| 내부 스키마 | 저장 장치 | 물리적 저장 구조. 레코드 형식, 저장 순서, 인덱스 등을 정의한다 |\n\n### 데이터 독립성\n- 논리적 데이터 독립성: 개념 스키마가 바뀌어도 외부 스키마와 응용 프로그램은 영향을 받지 않는다.\n- 물리적 데이터 독립성: 내부 스키마(저장 구조, 인덱스 등)가 바뀌어도 개념 스키마와 외부 스키마는 영향을 받지 않는다.\n\n```fig 스키마의 3계층: 외부 스키마는 여러 개, 개념·내부 스키마는 하나이며, 계층 사이에서 두 가지 데이터 독립성이 성립한다\n<svg viewBox=\"0 0 400 282\">\n  <text class=\"t-sm t-pencil\" x=\"140\" y=\"11\">사용자·응용 프로그램마다 (여러 개)</text>\n  <rect class=\"f-soft\" x=\"8\" y=\"22\" width=\"82\" height=\"30\"/><text class=\"t-sm\" x=\"49\" y=\"37\">외부 스키마</text>\n  <rect class=\"f-soft\" x=\"99\" y=\"22\" width=\"82\" height=\"30\"/><text class=\"t-sm\" x=\"140\" y=\"37\">외부 스키마</text>\n  <rect class=\"f-soft\" x=\"190\" y=\"22\" width=\"82\" height=\"30\"/><text class=\"t-sm\" x=\"231\" y=\"37\">외부 스키마</text>\n  <line x1=\"49\" y1=\"52\" x2=\"90\" y2=\"100\"/>\n  <line x1=\"140\" y1=\"52\" x2=\"140\" y2=\"100\"/>\n  <line x1=\"231\" y1=\"52\" x2=\"190\" y2=\"100\"/>\n  <line class=\"s-pencil w1 dash\" x1=\"8\" y1=\"76\" x2=\"272\" y2=\"76\"/>\n  <text class=\"t-sm t-blue t-l\" x=\"282\" y=\"68\">논리적</text>\n  <text class=\"t-sm t-blue t-l\" x=\"282\" y=\"84\">데이터 독립성</text>\n  <rect class=\"f-soft\" x=\"8\" y=\"100\" width=\"264\" height=\"36\"/>\n  <text x=\"140\" y=\"118\"><tspan class=\"t-b\">개념 스키마</tspan><tspan class=\"t-sm t-pencil\" dx=\"8\">조직 전체 · 하나</tspan></text>\n  <line x1=\"140\" y1=\"136\" x2=\"140\" y2=\"180\"/>\n  <line class=\"s-pencil w1 dash\" x1=\"8\" y1=\"158\" x2=\"272\" y2=\"158\"/>\n  <text class=\"t-sm t-blue t-l\" x=\"282\" y=\"150\">물리적</text>\n  <text class=\"t-sm t-blue t-l\" x=\"282\" y=\"166\">데이터 독립성</text>\n  <rect class=\"f-soft\" x=\"8\" y=\"180\" width=\"264\" height=\"36\"/>\n  <text x=\"140\" y=\"198\"><tspan class=\"t-b\">내부 스키마</tspan><tspan class=\"t-sm t-pencil\" dx=\"8\">물리적 저장 구조 · 하나</tspan></text>\n  <line x1=\"140\" y1=\"216\" x2=\"140\" y2=\"244\"/>\n  <rect x=\"80\" y=\"244\" width=\"120\" height=\"30\"/>\n  <text class=\"t-sm\" x=\"140\" y=\"259\">저장 장치</text>\n</svg>\n```\n\n뷰(View)는 사용자마다 필요한 부분만 보여 주는 외부 스키마의 대표적인 구현 수단이다. 각 스키마의 정의 정보(메타데이터)는 시스템 카탈로그(데이터 사전)에 저장된다. 뷰와 시스템 카탈로그의 자세한 내용은 각각의 개념에서 다룬다.\n\n> 암기: 설계 순서는 '요-개-논-물-구'. 스키마는 '외-개-내'이며, 외부 스키마는 여러 개, 개념·내부 스키마는 하나다.",
   "keyPoints": [
    "데이터 모델의 구성 요소는 구조, 연산, 제약 조건이다.",
    "데이터베이스 설계는 요구 조건 분석 → 개념적 설계 → 논리적 설계 → 물리적 설계 → 구현 순서다.",
    "개념적 설계는 DBMS에 독립적으로 E-R 다이어그램을 만들고, 논리적 설계는 목표 DBMS의 데이터 모델로 변환하고 정규화한다.",
    "물리적 설계는 저장 레코드 형식과 인덱스 등 접근 경로를 정하며 응답 시간·저장 공간 효율·트랜잭션 처리량을 고려한다.",
    "외부 스키마는 사용자 관점, 개념 스키마는 조직 전체 관점(DB당 하나), 내부 스키마는 물리적 저장 관점이다.",
    "개념 스키마 변경이 외부 스키마에 영향을 주지 않는 것이 논리적 독립성, 내부 스키마 변경이 개념 스키마에 영향을 주지 않는 것이 물리적 독립성이다."
   ],
   "sources": [
    {
     "title": "Wikipedia - Three-schema approach",
     "url": "https://en.wikipedia.org/wiki/Three-schema_approach"
    },
    {
     "title": "Wikipedia - Data independence",
     "url": "https://en.wikipedia.org/wiki/Data_independence"
    },
    {
     "title": "IT위키 - 데이터베이스 스키마 설계",
     "url": "https://itwiki.kr/w/데이터베이스_스키마_설계"
    }
   ]
  },
  {
   "id": "gw2-u03-c03",
   "summary": "E-R 모델은 피터 첸이 1976년 제안한 개념적 데이터 모델로, 현실 세계를 개체·속성·관계로 표현한다. E-R 다이어그램 기호의 의미, 관계 유형(1:1·1:N·N:M), 속성의 종류가 자주 출제된다.",
   "body": "## E-R 모델이란\nE-R 모델(Entity-Relationship Model, 개체-관계 모델)은 1976년 피터 첸(Peter Chen)이 제안한 개념적 데이터 모델이다. 현실 세계를 개체(Entity)와 개체 사이의 관계(Relationship)로 표현하며, 이를 그림으로 나타낸 것이 E-R 다이어그램(ERD)이다. 특정 DBMS와 무관하므로 개념적 설계 단계에서 쓴다.\n\n| 요소 | 뜻 | 예 |\n|---|---|---|\n| 개체(Entity) | 독립적으로 존재하며 서로 구별할 수 있는 대상 | 학생, 과목 |\n| 속성(Attribute) | 개체나 관계가 가진 특성 | 학번, 이름 |\n| 관계(Relationship) | 개체 사이의 연관 | 학생이 과목을 '수강'한다 |\n\n## 첸(Chen) 표기법 기호\n| 기호 | 의미 |\n|---|---|\n| 사각형 | 개체 타입 |\n| 이중 사각형 | 약한 개체 타입 (스스로 식별하지 못하고 다른 개체에 의존) |\n| 마름모 | 관계 타입 |\n| 이중 마름모 | 식별 관계 (약한 개체와 그 개체를 식별해 주는 개체를 연결) |\n| 타원 | 속성 |\n| 밑줄 친 속성 이름 | 키 속성(기본키) |\n| 이중 타원 | 다중값 속성 |\n| 점선 타원 | 유도(파생) 속성 |\n| 타원에 다른 타원이 연결된 모양 | 복합 속성 |\n| 선 | 개체와 속성, 개체와 관계를 연결 |\n| 이중선 | 전체 참여 (개체의 모든 인스턴스가 관계에 참여) |\n\n```fig 첸(Chen) 표기법의 E-R 다이어그램 기호 (기호 안 이름은 본문의 예)\n<svg viewBox=\"0 0 400 300\">\n  <rect x=\"14\" y=\"8\" width=\"72\" height=\"32\"/><text x=\"50\" y=\"24\">학생</text>\n  <text class=\"t-l\" x=\"100\" y=\"16\">개체 타입</text><text class=\"t-l t-sm t-pencil\" x=\"100\" y=\"34\">사각형</text>\n  <rect x=\"214\" y=\"7\" width=\"72\" height=\"34\"/><rect x=\"218\" y=\"11\" width=\"64\" height=\"26\"/>\n  <text class=\"t-l\" x=\"300\" y=\"16\">약한 개체 타입</text><text class=\"t-l t-sm t-pencil\" x=\"300\" y=\"34\">이중 사각형</text>\n  <polygon points=\"10,78 50,56 90,78 50,100\"/><text x=\"50\" y=\"78\">수강</text>\n  <text class=\"t-l\" x=\"100\" y=\"70\">관계 타입</text><text class=\"t-l t-sm t-pencil\" x=\"100\" y=\"88\">마름모</text>\n  <polygon points=\"210,78 250,56 290,78 250,100\"/><polygon points=\"219,78 250,61 281,78 250,95\"/>\n  <text class=\"t-l\" x=\"300\" y=\"70\">식별 관계</text><text class=\"t-l t-sm t-pencil\" x=\"300\" y=\"88\">이중 마름모</text>\n  <ellipse cx=\"50\" cy=\"132\" rx=\"36\" ry=\"17\"/><text x=\"50\" y=\"132\">이름</text>\n  <text class=\"t-l\" x=\"100\" y=\"124\">속성</text><text class=\"t-l t-sm t-pencil\" x=\"100\" y=\"142\">타원</text>\n  <ellipse cx=\"250\" cy=\"132\" rx=\"36\" ry=\"17\"/><text x=\"250\" y=\"132\">학번</text><line class=\"w1\" x1=\"235\" y1=\"142\" x2=\"265\" y2=\"142\"/>\n  <text class=\"t-l\" x=\"300\" y=\"124\">키 속성</text><text class=\"t-l t-sm t-pencil\" x=\"300\" y=\"142\">밑줄 친 속성 이름</text>\n  <ellipse cx=\"50\" cy=\"186\" rx=\"38\" ry=\"18\"/><ellipse cx=\"50\" cy=\"186\" rx=\"32\" ry=\"13\"/><text x=\"50\" y=\"186\">취미</text>\n  <text class=\"t-l\" x=\"100\" y=\"178\">다중값 속성</text><text class=\"t-l t-sm t-pencil\" x=\"100\" y=\"196\">이중 타원</text>\n  <ellipse class=\"dash\" cx=\"250\" cy=\"186\" rx=\"36\" ry=\"17\"/><text x=\"250\" y=\"186\">나이</text>\n  <text class=\"t-l\" x=\"300\" y=\"178\">유도 속성</text><text class=\"t-l t-sm t-pencil\" x=\"300\" y=\"196\">점선 타원</text>\n  <line x1=\"44\" y1=\"249\" x2=\"24\" y2=\"268\"/><line x1=\"58\" y1=\"250\" x2=\"58\" y2=\"268\"/><line x1=\"72\" y1=\"249\" x2=\"92\" y2=\"268\"/>\n  <ellipse cx=\"58\" cy=\"236\" rx=\"30\" ry=\"14\"/><text x=\"58\" y=\"236\">주소</text>\n  <ellipse cx=\"24\" cy=\"280\" rx=\"15\" ry=\"12\"/><text class=\"t-sm\" x=\"24\" y=\"280\">시</text>\n  <ellipse cx=\"58\" cy=\"280\" rx=\"15\" ry=\"12\"/><text class=\"t-sm\" x=\"58\" y=\"280\">구</text>\n  <ellipse cx=\"92\" cy=\"280\" rx=\"15\" ry=\"12\"/><text class=\"t-sm\" x=\"92\" y=\"280\">동</text>\n  <text class=\"t-l\" x=\"118\" y=\"250\">복합 속성</text><text class=\"t-l t-sm t-pencil\" x=\"118\" y=\"268\">타원에 타원 연결</text>\n  <line x1=\"226\" y1=\"236\" x2=\"286\" y2=\"236\"/>\n  <text class=\"t-l\" x=\"300\" y=\"228\">연결</text><text class=\"t-l t-sm t-pencil\" x=\"300\" y=\"246\">선</text>\n  <line x1=\"226\" y1=\"275\" x2=\"286\" y2=\"275\"/><line x1=\"226\" y1=\"281\" x2=\"286\" y2=\"281\"/>\n  <text class=\"t-l\" x=\"300\" y=\"270\">전체 참여</text><text class=\"t-l t-sm t-pencil\" x=\"300\" y=\"288\">이중선</text>\n</svg>\n```\n\n## 관계의 유형\n| 유형 | 의미 | 예 |\n|---|---|---|\n| 1:1 (일대일) | A 하나가 B 하나와만 대응 | 학생 - 학생증 (한 학생에게 학생증을 하나만 발급할 때) |\n| 1:N (일대다) | A 하나가 B 여러 개와 대응하고, B 하나는 A 하나와만 대응 | 학과 - 학생 (한 학과에 여러 학생, 학생은 한 학과 소속) |\n| N:M (다대다) | A 하나가 B 여러 개와, B 하나도 A 여러 개와 대응 | 학생 - 과목 (수강) |\n\nE-R 다이어그램에서는 관계 마름모와 개체를 잇는 선 옆에 1, N, M을 적어 표시한다.\n\n## 속성의 종류\n| 분류 기준 | 종류 |\n|---|---|\n| 분해 가능 여부 | 단순 속성: 더 나눌 수 없다(성별). 복합 속성: 의미 있는 작은 속성으로 나눌 수 있다(주소 → 시, 구, 동) |\n| 값의 개수 | 단일값 속성: 값이 하나다(생년월일). 다중값 속성: 값이 여러 개일 수 있다(취미, 연락처 여러 개) |\n| 저장 여부 | 저장 속성: 실제로 저장한다(생년월일). 유도 속성: 다른 속성에서 계산해 얻는다(생년월일로 구하는 나이) |\n| 식별 여부 | 키 속성: 개체를 유일하게 식별한다(학번) |\n\n데이터 모델링 관점에서는 속성을 특성에 따라 기본 속성(업무 분석으로 바로 정의), 설계 속성(설계하면서 규칙화나 식별을 위해 새로 만든 속성), 파생 속성(다른 속성에서 계산)으로 나누고, 개체 구성 방식에 따라 기본키 속성, 외래키 속성, 일반 속성으로 나누기도 한다.\n\n> 암기: 네모는 개체, 마름모는 관계, 타원은 속성. '이중'이 붙으면 약한 개체·식별 관계·다중값 속성, '점선'은 유도 속성, '밑줄'은 키 속성.",
   "keyPoints": [
    "E-R 모델은 1976년 피터 첸이 제안한 개념적 데이터 모델로, 개체·속성·관계로 현실 세계를 표현한다.",
    "첸 표기법에서 사각형은 개체, 마름모는 관계, 타원은 속성, 선은 연결을 나타낸다.",
    "이중 사각형은 약한 개체, 이중 타원은 다중값 속성, 점선 타원은 유도 속성, 밑줄은 키 속성이다.",
    "관계 유형에는 1:1, 1:N, N:M이 있다.",
    "복합 속성은 더 작은 속성으로 나눌 수 있는 속성이고, 유도 속성은 다른 속성에서 계산되는 속성이다."
   ],
   "sources": [
    {
     "title": "Wikipedia - Entity–relationship model",
     "url": "https://en.wikipedia.org/wiki/Entity–relationship_model"
    },
    {
     "title": "위키백과 - 개체-관계 모델",
     "url": "https://ko.wikipedia.org/wiki/개체-관계_모델"
    },
    {
     "title": "UHCL CSCI 4333 - The ER Model and ER Diagram",
     "url": "https://dcm.uhcl.edu/yue/pages/courses/csci4333/current/notes/model/ERDiagram.html"
    }
   ]
  },
  {
   "id": "gw2-u03-c04",
   "summary": "논리적 데이터 모델링은 E-R 모델을 관계 데이터 모델의 테이블로 바꾸는 작업이다. 관계 유형별 변환 규칙(1:N은 외래키, N:M은 별도 테이블), 관계·계층·망 데이터 모델의 차이, 좋은 데이터 모델의 요소가 출제된다.",
   "body": "## 논리적 데이터 모델링\n개념적 설계에서 만든 E-R 모델을 목표 DBMS가 쓰는 논리적 데이터 모델(대부분 관계 데이터 모델의 테이블 구조)로 바꾸는 작업이다. 개체·속성·관계·식별자를 빠짐없이 옮기고, 정규화를 거쳐 논리 스키마를 완성한다.\n\n## E-R 모델 → 관계 모델 변환 규칙\n| E-R 모델 요소 | 관계 모델로 바꾸는 방법 |\n|---|---|\n| 개체 | 테이블(릴레이션) 하나로 만든다 |\n| 속성 | 테이블의 칼럼(속성)으로 만든다 |\n| 키 속성(식별자) | 기본키로 지정한다 |\n| 복합 속성 | 구성하는 단순 속성들을 각각 칼럼으로 만든다 |\n| 다중값 속성 | 별도 테이블로 분리하고, 원래 개체의 기본키를 외래키로 함께 둔다 |\n| 1:1 관계 | 한쪽 테이블에 상대 테이블의 기본키를 외래키로 추가한다 |\n| 1:N 관계 | N쪽 테이블에 1쪽 테이블의 기본키를 외래키로 추가한다 |\n| N:M 관계 | 관계를 나타내는 별도 테이블을 만들고 양쪽 기본키를 외래키로 가져와 그 조합을 기본키로 삼는다. 관계의 속성도 이 테이블에 둔다 |\n\n예: 학생(학번, 이름)과 과목(과목코드, 과목명)이 N:M '수강' 관계이고 수강에 성적 속성이 있으면, 수강(학번, 과목코드, 성적) 테이블을 만들고 (학번, 과목코드)를 기본키로 한다. 학과(1)와 학생(N)의 소속 관계라면 학생 테이블에 학과코드를 외래키로 추가한다.\n\n## 논리적 데이터 모델의 종류\n| 모델 | 구조 | 특징 |\n|---|---|---|\n| 관계 데이터 모델 | 2차원 테이블(릴레이션) | 기본키와 외래키로 관계를 표현한다. 1:1, 1:N, N:M을 모두 표현할 수 있다. 오늘날 가장 널리 쓰인다 |\n| 계층 데이터 모델 | 트리(Tree) | 부모-자식 사이의 1:N 관계를 표현한다. 자식은 부모를 하나만 가지므로 N:M 관계를 직접 표현하기 어렵다. 예: IBM의 IMS |\n| 망(네트워크) 데이터 모델 | 그래프(Graph) | CODASYL의 DBTG가 채택해 CODASYL 모델이라고도 한다. 레코드가 여러 부모를 가질 수 있다. 상위 레코드를 오너(Owner), 하위 레코드를 멤버(Member)라 하고 그 관계를 세트(Set)로 표현한다. 예: IDS |\n\n## 논리 데이터 모델 품질 검증\n논리 데이터 모델이 업무 요구를 정확하고 완전하게 반영했는지 물리 설계로 넘어가기 전에 검토하는 활동이다. 개체와 속성(명칭, 누락·중복), 관계(관계 유형, 필수·선택 여부), 식별자(기본키의 적정성), 정규화 수준 등을 점검한다. 이때 좋은 데이터 모델이 갖춰야 할 다음 요소를 기준으로 삼는다.\n\n| 요소 | 내용 |\n|---|---|\n| 완전성(Completeness) | 업무에 필요한 데이터가 모두 정의되어 있어야 한다 |\n| 중복 배제(Non-Redundancy) | 하나의 데이터베이스 안에서 같은 사실은 한 번만 기록한다 |\n| 업무 규칙(Business Rules) | 업무 규칙을 모델에 표현해 모든 사용자가 같은 규칙을 공유하고 따르게 한다 |\n| 데이터 재사용(Data Reusability) | 특정 업무에 묶이지 않고 통합된 형태로 설계해 여러 시스템이 다시 쓸 수 있게 한다 |\n| 의사소통(Communication) | 모델이 업무 규칙과 데이터 구조를 관계자에게 정확히 전달할 수 있어야 한다 |\n| 통합성(Integration) | 같은 데이터는 조직 전체에서 한 번만 정의하고 여러 영역에서 참조한다 |\n\n반대로 데이터 모델링에서 피해야 할 것은 중복(같은 정보를 여러 곳에 저장), 비유연성(작은 업무 변화에도 모델을 크게 고쳐야 하는 구조), 비일관성(데이터 사이의 연관을 명확히 정의하지 않아 모순이 생김)이다.\n\n> 암기: N:M은 새 테이블, 1:N은 N쪽에 외래키. 계층은 트리, 망은 그래프(CODASYL).",
   "keyPoints": [
    "개체는 테이블, 속성은 칼럼, 키 속성은 기본키로 변환한다.",
    "1:N 관계는 N쪽 테이블에 1쪽의 기본키를 외래키로 추가한다.",
    "N:M 관계는 별도 테이블을 만들고 양쪽 기본키를 외래키로 가져와 그 조합을 기본키로 삼는다.",
    "계층 데이터 모델은 트리 구조로 부모-자식 1:N 관계를 표현하고, 망 데이터 모델은 그래프 구조로 CODASYL DBTG가 채택했다.",
    "좋은 데이터 모델의 요소는 완전성, 중복 배제, 업무 규칙, 데이터 재사용, 의사소통, 통합성이다."
   ],
   "sources": [
    {
     "title": "IT위키 - 데이터 모델링",
     "url": "https://itwiki.kr/w/데이터_모델링"
    },
    {
     "title": "Wikipedia - Hierarchical database model",
     "url": "https://en.wikipedia.org/wiki/Hierarchical_database_model"
    },
    {
     "title": "Wikipedia - Network model",
     "url": "https://en.wikipedia.org/wiki/Network_model"
    }
   ]
  },
  {
   "id": "gw2-u03-c05",
   "summary": "중복이 많은 테이블에서는 삽입·삭제·갱신 이상이 생기며, 그 원인은 속성 사이의 함수적 종속이다. 이상 현상의 구분과 완전·부분·이행 함수적 종속, 결정자·종속자 용어가 정규화 문제의 기초로 출제된다.",
   "body": "## 이상(Anomaly) 현상\n정규화되지 않은 테이블에 같은 사실이 여러 번 저장되면 데이터를 넣고, 지우고, 고칠 때 문제가 생긴다. 이를 이상 현상이라 한다.\n\n```\n수강(학번, 과목번호, 이름, 학과, 성적)   기본키: (학번, 과목번호)\n학번 | 과목번호 | 이름   | 학과   | 성적\n100  | C1       | 김철수 | 컴퓨터 | A\n100  | C2       | 김철수 | 컴퓨터 | B\n200  | C1       | 이영희 | 전자   | A\n```\n\n| 종류 | 뜻 | 예 (위 수강 테이블) |\n|---|---|---|\n| 삽입 이상 | 데이터를 넣을 때 원하지 않는 값까지 함께 넣어야 하거나 넣을 수 없는 현상 | 아직 수강 신청을 하지 않은 신입생 300번은 과목번호(기본키의 일부)가 없어 넣을 수 없다 |\n| 삭제 이상 | 한 행을 지울 때 지우려 하지 않은 정보까지 함께 사라지는 현상 | 이영희의 유일한 수강 기록(200, C1)을 지우면 이영희의 이름·학과 정보도 사라진다 |\n| 갱신 이상 | 중복된 값 중 일부만 고쳐져 데이터가 서로 맞지 않는 현상 | 김철수의 학과를 바꿀 때 두 행 중 한 행만 고치면 학과가 둘이 된다 |\n\n원인은 성격이 다른 사실(학생 정보와 수강 성적)이 한 테이블에 섞여 있기 때문이다. 정규화로 테이블을 분해해 해결한다.\n\n## 함수적 종속(Functional Dependency)\n속성 X의 값이 정해지면 속성 Y의 값이 항상 하나로 정해질 때 'Y는 X에 함수적으로 종속된다'고 하고 `X → Y`로 쓴다.\n- X를 결정자(Determinant), Y를 종속자(Dependent)라 한다.\n- 예: `학번 → 이름`은 성립한다(학번을 알면 이름이 하나로 정해진다). 같은 이름의 학생이 여럿일 수 있으므로 `이름 → 학번`은 성립하지 않는다. 함수적 종속에는 방향이 있다.\n- Y가 X의 부분집합이면(예: `(학번, 이름) → 이름`) 항상 성립하며 자명한(trivial) 함수적 종속이라 한다.\n- 표의 데이터로 확인할 때는 X 값이 같은 행들의 Y 값이 모두 같은지 본다. X 값이 같은데 Y 값이 다른 행이 하나라도 있으면 `X → Y`는 성립하지 않는다.\n\n| 종류 | 뜻 | 예 |\n|---|---|---|\n| 완전 함수적 종속 | 종속자가 기본키 전체에 종속되고, 기본키의 일부만으로는 결정되지 않는다 | `(학번, 과목번호) → 성적` |\n| 부분 함수적 종속 | 종속자가 복합 기본키의 일부만으로도 결정된다 | `(학번, 과목번호) → 이름`이지만 `학번 → 이름`만으로 충분하다 |\n| 이행 함수적 종속 | `X → Y`이고 `Y → Z`일 때 Y를 거쳐 `X → Z`가 성립한다 | `학번 → 학과`, `학과 → 학과장`이면 `학번 → 학과장` |\n\n```fig 본문 예의 함수적 종속: 성적은 기본키 전체에(완전), 이름·학과는 학번에만(부분), 학과장은 학과를 거쳐 학번에(이행) 종속된다\n<svg viewBox=\"0 0 310 290\">\n  <path d=\"M44,56 V26 H265 V60\" marker-end=\"url(#bb-ar)\"/>\n  <line x1=\"120\" y1=\"56\" x2=\"120\" y2=\"26\"/>\n  <text class=\"t-sm\" x=\"190\" y=\"14\">완전</text>\n  <text class=\"t-sm t-pencil\" x=\"82\" y=\"42\">기본키</text>\n  <rect class=\"f-mark\" x=\"14\" y=\"56\" width=\"60\" height=\"40\"/><text x=\"44\" y=\"76\">학번</text>\n  <rect class=\"f-mark\" x=\"74\" y=\"56\" width=\"92\" height=\"40\"/><text x=\"120\" y=\"76\">과목번호</text>\n  <rect class=\"w2\" x=\"14\" y=\"56\" width=\"152\" height=\"40\"/>\n  <rect x=\"230\" y=\"60\" width=\"70\" height=\"32\"/><text x=\"265\" y=\"76\">성적</text>\n  <path class=\"s-blue\" d=\"M44,96 V206 H230\" marker-end=\"url(#bb-ar-b)\"/>\n  <path class=\"s-blue\" d=\"M44,150 H230\" marker-end=\"url(#bb-ar-b)\"/>\n  <text class=\"t-sm t-blue\" x=\"137\" y=\"140\">부분</text>\n  <text class=\"t-sm t-blue\" x=\"137\" y=\"196\">부분</text>\n  <rect x=\"230\" y=\"134\" width=\"70\" height=\"32\"/><text x=\"265\" y=\"150\">이름</text>\n  <rect x=\"230\" y=\"190\" width=\"70\" height=\"32\"/><text x=\"265\" y=\"206\">학과</text>\n  <line x1=\"265\" y1=\"222\" x2=\"265\" y2=\"250\" marker-end=\"url(#bb-ar)\"/>\n  <rect x=\"230\" y=\"250\" width=\"70\" height=\"32\"/><text x=\"265\" y=\"266\">학과장</text>\n  <path class=\"s-ok dash\" d=\"M24,96 V266 H230\" marker-end=\"url(#bb-ar-g)\"/>\n  <text class=\"t-sm t-ok\" x=\"127\" y=\"255\">이행 (학과를 거쳐)</text>\n</svg>\n```\n\n부분 함수적 종속은 기본키가 여러 속성으로 된 복합키일 때만 생긴다.\n\n## 함수적 종속의 추론 규칙(암스트롱 공리)\n| 규칙 | 내용 |\n|---|---|\n| 반사 규칙 | Y ⊆ X 이면 X → Y |\n| 증가 규칙 | X → Y 이면 XZ → YZ |\n| 이행 규칙 | X → Y 이고 Y → Z 이면 X → Z |\n| 합집합 규칙 | X → Y 이고 X → Z 이면 X → YZ |\n| 분해 규칙 | X → YZ 이면 X → Y 이고 X → Z |\n| 의사 이행 규칙 | X → Y 이고 YZ → W 이면 XZ → W |\n\n앞의 세 규칙(반사·증가·이행)이 기본 공리이고 나머지는 이로부터 유도된다.\n\n> 암기: 이상은 '삽·삭·갱', 종속은 '완전·부분·이행'. 부분 종속은 제2정규형에서, 이행 종속은 제3정규형에서 없앤다.",
   "keyPoints": [
    "이상 현상에는 삽입 이상, 삭제 이상, 갱신 이상이 있으며 중복 저장이 원인이다.",
    "X → Y는 X 값이 Y 값을 하나로 결정한다는 뜻이며 X를 결정자, Y를 종속자라 한다.",
    "완전 함수적 종속은 기본키 전체에, 부분 함수적 종속은 복합 기본키의 일부에 종속되는 것이다.",
    "X → Y, Y → Z일 때 Y를 거쳐 X → Z가 성립하는 것이 이행 함수적 종속이다.",
    "암스트롱 공리의 기본 규칙은 반사, 증가, 이행이고 합집합·분해·의사 이행 규칙이 유도된다."
   ],
   "sources": [
    {
     "title": "Wikipedia - Functional dependency",
     "url": "https://en.wikipedia.org/wiki/Functional_dependency"
    },
    {
     "title": "Wikipedia - Armstrong's axioms",
     "url": "https://en.wikipedia.org/wiki/Armstrong's_axioms"
    },
    {
     "title": "Wikipedia - Database normalization",
     "url": "https://en.wikipedia.org/wiki/Database_normalization"
    }
   ]
  },
  {
   "id": "gw2-u03-c06",
   "summary": "정규화는 함수적 종속을 이용해 테이블을 무손실 분해하여 중복과 이상 현상을 없애는 과정이다. 1NF부터 5NF까지 각 정규형의 조건('도부이결다조')과 주어진 테이블이 어느 정규형을 위반하는지가 매회 출제된다.",
   "body": "## 정규화란\n정규화(Normalization)는 함수적 종속을 이용해 테이블을 더 작은 테이블로 분해하여 데이터 중복을 줄이고 삽입·삭제·갱신 이상을 없애는 과정이다. 논리적 설계 단계에서 수행한다.\n- 목적: 중복 최소화, 이상 현상 방지, 데이터 무결성 유지, 새 데이터가 추가될 때 구조 변경 최소화\n- 분해는 무손실 분해(Lossless Decomposition)여야 한다. 분해한 테이블들을 자연 조인하면 원래 테이블이 정보 손실 없이 복원되어야 한다.\n- 정규형 단계가 높아질수록 중복은 줄지만 테이블 수가 늘어 조회할 때 조인이 많아질 수 있다. 성능을 위해 일부러 중복을 허용하는 반정규화는 물리 설계 단원에서 다룬다.\n\n## 정규형 단계\n| 정규형 | 조건 |\n|---|---|\n| 제1정규형(1NF) | 모든 속성의 도메인이 원자값(Atomic Value)만으로 되어 있다. 한 칸에 값이 여러 개 들어가거나 반복 그룹이 있으면 안 된다 |\n| 제2정규형(2NF) | 1NF이고, 기본키가 아닌 모든 속성이 기본키에 완전 함수적 종속이다(부분 함수적 종속 제거) |\n| 제3정규형(3NF) | 2NF이고, 기본키가 아닌 속성이 기본키에 이행적으로 종속되지 않는다(이행 함수적 종속 제거) |\n| 보이스-코드 정규형(BCNF) | 3NF이고, 모든 결정자가 후보키다(결정자이면서 후보키가 아닌 것 제거). 강한 제3정규형이라고도 한다 |\n| 제4정규형(4NF) | BCNF이고, 자명하지 않은 다치 종속(MVD)을 제거한다 |\n| 제5정규형(5NF) | 4NF이고, 후보키를 통하지 않는 조인 종속(JD)을 제거한다 |\n\n> 암기: '도부이결다조' = 도메인 원자값 → 부분 종속 제거 → 이행 종속 제거 → 결정자는 모두 후보키 → 다치 종속 제거 → 조인 종속 제거\n\n다치 종속(Multi-Valued Dependency) `A →→ B`는 A 값 하나에 B 값의 집합이 대응하고, 이 대응이 다른 속성과 무관한 경우다. 예: 과목 하나에 담당 교수 여럿과 교재 여럿이 서로 관계없이 대응하면 `과목 →→ 교수`, `과목 →→ 교재`가 성립한다.\n\n## 단계별 예시\n수강(학번, 과목번호, 이름, 학과, 학과장, 성적), 기본키 (학번, 과목번호)\n함수적 종속: `(학번, 과목번호) → 성적`, `학번 → 이름, 학과`, `학과 → 학과장`\n\n1. 제2정규형: 이름·학과·학과장은 기본키의 일부인 학번에만 종속(부분 종속)되므로 떼어 낸다. → 성적(학번, 과목번호, 성적), 학생(학번, 이름, 학과, 학과장)\n2. 제3정규형: 학생 테이블의 `학번 → 학과 → 학과장` 이행 종속을 떼어 낸다. → 학생(학번, 이름, 학과), 학과(학과, 학과장)\n3. BCNF 예: 수강지도(학번, 과목, 교수)에서 기본키가 (학번, 과목)이고 교수 한 명은 한 과목만 맡는다면(`교수 → 과목`), 교수는 결정자이지만 후보키가 아니므로 BCNF가 아니다. → (학번, 교수), (교수, 과목)으로 분해한다.\n\n```fig 본문 예의 정규화: 제2정규형에서 부분 종속을, 제3정규형에서 이행 종속을 떼어 내 세 테이블이 된다 (칠한 칸은 기본키)\n<svg viewBox=\"0 0 400 266\">\n  <text class=\"t-sm t-b t-l\" x=\"52\" y=\"18\">수강</text>\n  <rect class=\"f-mark\" x=\"52\" y=\"30\" width=\"44\" height=\"28\"/><text x=\"74\" y=\"44\">학번</text>\n  <rect class=\"f-mark\" x=\"96\" y=\"30\" width=\"64\" height=\"28\"/><text x=\"128\" y=\"44\">과목번호</text>\n  <rect class=\"f-paper\" x=\"160\" y=\"30\" width=\"44\" height=\"28\"/><text x=\"182\" y=\"44\">이름</text>\n  <rect class=\"f-paper\" x=\"204\" y=\"30\" width=\"44\" height=\"28\"/><text x=\"226\" y=\"44\">학과</text>\n  <rect class=\"f-paper\" x=\"248\" y=\"30\" width=\"56\" height=\"28\"/><text x=\"276\" y=\"44\">학과장</text>\n  <rect class=\"f-paper\" x=\"304\" y=\"30\" width=\"44\" height=\"28\"/><text x=\"326\" y=\"44\">성적</text>\n  <line x1=\"96\" y1=\"60\" x2=\"96\" y2=\"108\" marker-end=\"url(#bb-ar)\"/>\n  <line x1=\"286\" y1=\"60\" x2=\"286\" y2=\"108\" marker-end=\"url(#bb-ar)\"/>\n  <text class=\"t-sm t-b\" x=\"191\" y=\"78\">제2정규형: 부분 종속 제거</text>\n  <text class=\"t-sm t-pencil\" x=\"191\" y=\"95\">학번 → 이름, 학과, 학과장</text>\n  <text class=\"t-sm t-b t-l\" x=\"20\" y=\"118\">성적</text>\n  <rect class=\"f-mark\" x=\"20\" y=\"130\" width=\"44\" height=\"28\"/><text x=\"42\" y=\"144\">학번</text>\n  <rect class=\"f-mark\" x=\"64\" y=\"130\" width=\"64\" height=\"28\"/><text x=\"96\" y=\"144\">과목번호</text>\n  <rect class=\"f-paper\" x=\"128\" y=\"130\" width=\"44\" height=\"28\"/><text x=\"150\" y=\"144\">성적</text>\n  <text class=\"t-sm t-b t-l\" x=\"192\" y=\"118\">학생</text>\n  <rect class=\"f-mark\" x=\"192\" y=\"130\" width=\"44\" height=\"28\"/><text x=\"214\" y=\"144\">학번</text>\n  <rect class=\"f-paper\" x=\"236\" y=\"130\" width=\"44\" height=\"28\"/><text x=\"258\" y=\"144\">이름</text>\n  <rect class=\"f-paper\" x=\"280\" y=\"130\" width=\"44\" height=\"28\"/><text x=\"302\" y=\"144\">학과</text>\n  <rect class=\"f-paper\" x=\"324\" y=\"130\" width=\"56\" height=\"28\"/><text x=\"352\" y=\"144\">학과장</text>\n  <line x1=\"262\" y1=\"160\" x2=\"214\" y2=\"208\" marker-end=\"url(#bb-ar)\"/>\n  <line x1=\"310\" y1=\"160\" x2=\"334\" y2=\"208\" marker-end=\"url(#bb-ar)\"/>\n  <text class=\"t-sm t-b\" x=\"100\" y=\"180\">제3정규형: 이행 종속 제거</text>\n  <text class=\"t-sm t-pencil\" x=\"100\" y=\"197\">학번 → 학과 → 학과장</text>\n  <text class=\"t-sm t-b t-l\" x=\"140\" y=\"218\">학생</text>\n  <rect class=\"f-mark\" x=\"140\" y=\"230\" width=\"44\" height=\"28\"/><text x=\"162\" y=\"244\">학번</text>\n  <rect class=\"f-paper\" x=\"184\" y=\"230\" width=\"44\" height=\"28\"/><text x=\"206\" y=\"244\">이름</text>\n  <rect class=\"f-paper\" x=\"228\" y=\"230\" width=\"44\" height=\"28\"/><text x=\"250\" y=\"244\">학과</text>\n  <text class=\"t-sm t-b t-l\" x=\"288\" y=\"218\">학과</text>\n  <rect class=\"f-mark\" x=\"288\" y=\"230\" width=\"44\" height=\"28\"/><text x=\"310\" y=\"244\">학과</text>\n  <rect class=\"f-paper\" x=\"332\" y=\"230\" width=\"56\" height=\"28\"/><text x=\"360\" y=\"244\">학과장</text>\n</svg>\n```\n\n## 제1정규형 위반 예\n```\n학번 | 이름   | 전화번호\n100  | 김철수 | 010-1111-1111, 010-2222-2222\n```\n한 칸에 전화번호가 두 개 들어 있어 원자값 조건을 어긴다. 전화번호를 행으로 나누거나 별도 테이블로 분리해야 한다.",
   "keyPoints": [
    "정규화는 함수적 종속을 이용해 테이블을 무손실 분해하여 중복과 이상 현상을 없애는 과정이다.",
    "제1정규형은 원자값, 제2정규형은 부분 함수적 종속 제거, 제3정규형은 이행 함수적 종속 제거다.",
    "BCNF는 모든 결정자가 후보키인 정규형이다.",
    "제4정규형은 다치 종속을, 제5정규형은 후보키를 통하지 않는 조인 종속을 제거한다.",
    "정규형 순서는 '도부이결다조'로 외운다."
   ],
   "sources": [
    {
     "title": "Wikipedia - Database normalization",
     "url": "https://en.wikipedia.org/wiki/Database_normalization"
    },
    {
     "title": "IT위키 - 데이터 모델링",
     "url": "https://itwiki.kr/w/데이터_모델링"
    }
   ]
  },
  {
   "id": "gw2-u04-c01",
   "summary": "스토리지는 서버와의 연결 방식에 따라 DAS·NAS·SAN으로 나뉘고, 데이터베이스 이중화는 변경 전달 방식(Eager·Lazy)과 구성 방식(활동-대기·활동-활동)으로 구분한다. 각 방식의 특징을 구별하는 문제가 출제된다.",
   "body": "## 스토리지(Storage)\n데이터베이스가 저장되는 저장장치를 서버에 연결하는 방식에 따라 DAS, NAS, SAN으로 나눈다.\n\n| 구분 | DAS (Direct Attached Storage) | NAS (Network Attached Storage) | SAN (Storage Area Network) |\n|---|---|---|---|\n| 연결 | 서버에 저장장치를 전용 케이블로 직접 연결 | 일반 LAN(이더넷, TCP/IP)에 연결된 파일 서버 형태의 저장장치 | 서버와 저장장치만 잇는 전용 고속 네트워크(광 채널 FC 스위치 등) |\n| 접근 단위 | 블록 | 파일 (NFS, SMB/CIFS 등 파일 공유 프로토콜) | 블록 |\n| 공유 | 연결된 서버만 사용. 저장장치와 서버가 1:1 | 여러 서버·클라이언트가 파일을 쉽게 공유 | 여러 서버가 저장장치를 공유. 다대다 |\n| 장점 | 구성이 단순하고 빠르다 | 설치와 파일 공유가 쉽다 | 고성능, 높은 확장성과 가용성 |\n| 단점 | 공유와 확장이 어렵고 연결된 서버가 단일 장애점이 된다 | LAN과 파일 서버에 부하가 몰리면 성능이 떨어진다 | 전용 장비가 필요해 비용이 크고 구성이 복잡하다 |\n\n> SAN은 DAS처럼 블록 단위로 빠르게 접근하면서도 NAS처럼 여러 서버가 저장장치를 공유할 수 있게 한 방식이다.\n\n## 데이터베이스 이중화\n데이터베이스 이중화(Replication)는 같은 데이터를 둘 이상의 데이터베이스에 중복 저장하고 변경 내용을 맞춰 두는 것이다. 한쪽에 장애가 나도 서비스를 계속할 수 있고(가용성), 데이터 손실을 막으며, 조회 부하를 나눌 수 있다.\n\n### 변경 내용 전달 방식\n| 기법 | 동작 | 특징 |\n|---|---|---|\n| Eager 기법 | 트랜잭션 수행 중 데이터가 바뀌면 이중화된 모든 데이터베이스에 즉시 반영한다. 원래 트랜잭션 안에서 함께 처리하는 동기 방식 | 모든 사본이 항상 일치하지만 트랜잭션 응답 시간이 길어진다 |\n| Lazy 기법 | 트랜잭션이 완료(커밋)된 뒤 변경 사실을 새로운 트랜잭션으로 만들어 각 데이터베이스에 전달한다. 비동기 방식 | 빠르지만 전달 전까지 사본 사이에 일시적인 차이가 생길 수 있다 |\n\n### 이중화 구성 방식\n| 구성 | 동작 | 특징 |\n|---|---|---|\n| 활동-대기(Active-Standby) | 한 데이터베이스만 서비스하고 다른 쪽은 대기하다가, 활성 쪽에 장애가 나면 대기 쪽이 자동으로 서비스를 이어받는다(페일오버) | 구성과 관리가 쉽다. 대기 장비는 평소 서비스에 쓰이지 않는다 |\n| 활동-활동(Active-Active) | 두 데이터베이스가 모두 서비스를 처리하고, 한쪽에 장애가 나면 나머지가 처리를 맡는다 | 처리율이 높지만 동시 변경 충돌을 막는 동시성 제어가 필요해 구성과 설정이 복잡하다 |\n\n## 클러스터(Cluster)\n두 대 이상의 서버를 하나의 시스템처럼 묶어 운영하는 기술이다.\n\n| 종류 | 설명 |\n|---|---|\n| 고가용성 클러스터(HA Cluster) | 한 서버(노드)에 장애가 나면 다른 노드가 작업을 이어받아 서비스 중단 시간을 최소화한다 |\n| 병렬 처리 클러스터 | 하나의 작업을 여러 서버에 나누어 동시에 처리해 전체 처리 성능을 높인다 |\n\n고가용성 클러스터도 노드 구성에 따라 활동-대기, 활동-활동 방식으로 나뉜다. 가장 흔한 형태는 서버 2대로 이루어진 2노드 클러스터다.\n\n> 암기: Eager는 '즉시(동기)', Lazy는 '커밋 후 나중에(비동기)'. Standby는 '한쪽은 대기', Active-Active는 '둘 다 일한다'.",
   "keyPoints": [
    "DAS는 서버에 직접 연결하고, NAS는 LAN에 연결된 파일 서버로 파일 단위 공유를, SAN은 전용 네트워크(광 채널)로 여러 서버의 블록 단위 공유를 제공한다.",
    "Eager 기법은 트랜잭션 수행 중 이중화된 모든 DB에 즉시 반영하고, Lazy 기법은 커밋 후 새 트랜잭션으로 변경을 전달한다.",
    "활동-대기 구성은 한쪽만 서비스하고 장애 시 대기 쪽이 인계하며 구성과 관리가 쉽다.",
    "활동-활동 구성은 양쪽이 모두 서비스해 처리율이 높지만 구성과 설정이 복잡하다.",
    "클러스터는 여러 서버를 하나처럼 운영하며 고가용성 클러스터와 병렬 처리 클러스터가 있다."
   ],
   "sources": [
    {
     "title": "Wikipedia - Storage area network",
     "url": "https://en.wikipedia.org/wiki/Storage_area_network"
    },
    {
     "title": "Wikipedia - Replication (computing)",
     "url": "https://en.wikipedia.org/wiki/Replication_(computing)"
    },
    {
     "title": "Wikipedia - High-availability cluster",
     "url": "https://en.wikipedia.org/wiki/High-availability_cluster"
    }
   ]
  },
  {
   "id": "gw2-u04-c02",
   "summary": "분산 데이터베이스는 여러 사이트에 흩어진 데이터를 네트워크로 연결해 하나의 데이터베이스처럼 쓰게 한다. 투명성(위치·중복·병행·장애)의 뜻, 장단점, CAP 이론이 자주 출제된다.",
   "body": "## 분산 데이터베이스란\n분산 데이터베이스(Distributed Database)는 물리적으로 여러 장소(사이트)에 나뉘어 저장된 데이터를 네트워크로 연결해, 사용자에게는 논리적으로 하나의 데이터베이스처럼 보이게 하는 데이터베이스다.\n\n| 구성 요소 | 설명 |\n|---|---|\n| 분산 처리기 | 지리적으로 분산된 각 지역의 컴퓨터 시스템. 자체 DBMS로 그 지역의 데이터베이스를 관리한다 |\n| 분산 데이터베이스 | 각 지역에 나뉘어 저장된 데이터베이스 |\n| 통신 네트워크 | 분산 처리기들을 연결해 하나의 시스템처럼 동작하게 하는 통신망 |\n\n## 분산 데이터베이스의 투명성\n투명성(Transparency)은 사용자가 데이터가 분산되어 있다는 사실을 의식하지 않고 하나의 데이터베이스처럼 쓸 수 있게 하는 성질이다. 정보처리기사 교재는 다음 네 가지를 분산 데이터베이스의 목표로 정리하는 경우가 많다.\n\n| 투명성 | 뜻 |\n|---|---|\n| 위치 투명성(Location) | 데이터가 실제로 어느 사이트에 저장되어 있는지 몰라도 논리적인 이름만으로 접근할 수 있다 |\n| 중복 투명성(Replication) | 같은 데이터가 여러 사이트에 중복 저장되어 있어도 사용자는 하나만 있는 것처럼 쓰고, 사본 사이의 일관성은 시스템이 유지한다 |\n| 병행 투명성(Concurrency) | 여러 사용자의 트랜잭션이 동시에 수행되어도 결과의 일관성이 유지된다 |\n| 장애 투명성(Failure) | 사이트나 통신망에 장애가 생겨도 트랜잭션의 원자성이 유지되어 정확하게 처리된다 |\n\n이 밖에 하나의 테이블이 여러 조각으로 나뉘어 저장되어도 하나의 테이블처럼 쓰게 하는 분할 투명성, 지역 DBMS와 물리적 데이터베이스 사이의 사상을 보장하는 지역 사상 투명성을 더해 여섯 가지로 정리하는 자료도 있다.\n\n## 장단점\n| 장점 | 단점 |\n|---|---|\n| 지역 자치성이 높고 시스템을 점진적으로 확장할 수 있다 | 설계와 관리가 복잡하고 비용이 늘어난다 |\n| 한 사이트의 장애가 전체를 멈추지 않아 신뢰성·가용성이 높다 | 소프트웨어 개발 비용과 처리 비용이 증가한다 |\n| 데이터를 쓰는 곳 가까이에 두어 응답이 빠르고 통신 비용이 준다 | 오류의 잠재성이 커지고 응답 속도가 불규칙할 수 있다 |\n| 각 지역 사용자의 요구를 수용하기 쉽다 | 통제가 어렵고 데이터 무결성 유지가 어렵다 |\n\n## 분산 설계: 분할과 할당\n- 분할(단편화): 테이블을 행 단위로 나누는 수평 분할과 열(칼럼) 단위로 나누는 수직 분할이 있다. 예: 고객 테이블을 지역별 행으로 나누어 각 지사에 두면 수평 분할이다. 분할할 때는 모든 데이터가 어느 조각엔가 들어 있고(완전성), 조각을 합치면 원래 테이블이 되며(재구성), 한 데이터가 두 조각에 겹치지 않아야(분리성) 한다.\n- 할당: 나눈 조각을 어느 사이트에 둘지, 여러 사이트에 복제할지 정한다. 데이터 전체를 지사에 그대로 복사해 두는 광역 복제, 필요한 일부만 복제하는 부분 복제 등이 있다.\n\n## CAP 이론\n분산 시스템은 다음 세 가지를 동시에 모두 보장할 수 없고 최대 두 가지까지만 보장할 수 있다는 이론이다. 2000년 에릭 브루어(Eric Brewer)가 추측으로 발표했고, 2002년 길버트(Gilbert)와 린치(Lynch)가 증명했다.\n\n| 속성 | 뜻 |\n|---|---|\n| 일관성(Consistency) | 모든 읽기가 가장 최근에 쓴 값(또는 오류)을 받는다. 어느 노드에 물어도 같은 데이터를 본다 |\n| 가용성(Availability) | 장애가 없는 노드에 들어온 모든 요청은 응답을 받는다 |\n| 분할 내성(Partition tolerance) | 노드 사이의 메시지가 유실·지연되어 네트워크가 나뉘어도 시스템이 계속 동작한다 |\n\n정확히는 네트워크 분할이 발생했을 때 일관성과 가용성 중 하나를 선택해야 한다는 뜻이며, 분할이 없을 때는 둘 다 만족할 수 있다.\n\n> 암기: 투명성 4가지는 '위·중·병·장'. CAP는 C·A·P 중 둘만, 분할 시에는 C와 A 중 하나.",
   "keyPoints": [
    "분산 데이터베이스는 물리적으로 분산된 데이터를 네트워크로 연결해 논리적으로 하나처럼 사용하는 데이터베이스다.",
    "위치 투명성은 저장 위치를 몰라도 접근할 수 있는 성질, 중복 투명성은 중복 저장 사실을 몰라도 쓸 수 있는 성질이다.",
    "병행 투명성은 동시 트랜잭션 결과의 일관성 유지, 장애 투명성은 장애가 있어도 트랜잭션 원자성 유지를 뜻한다.",
    "분산 데이터베이스는 신뢰성·가용성·확장성이 높지만 설계·관리가 복잡하고 비용이 크다.",
    "CAP 이론에 따르면 일관성·가용성·분할 내성을 동시에 모두 보장할 수 없으며, 네트워크 분할 시 일관성과 가용성 중 하나를 선택해야 한다."
   ],
   "sources": [
    {
     "title": "IT위키 - 분산 데이터베이스",
     "url": "https://itwiki.kr/w/분산_데이터베이스"
    },
    {
     "title": "Wikipedia - CAP theorem",
     "url": "https://en.wikipedia.org/wiki/CAP_theorem"
    },
    {
     "title": "위키백과 - 분산 데이터베이스",
     "url": "https://ko.wikipedia.org/wiki/분산_데이터베이스"
    }
   ]
  }
 ],
 "questions": [
  {
   "id": "gw2-u02-c07-q1",
   "conceptId": "gw2-u02-c07",
   "type": "mc",
   "stem": "인덱스 설계에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "인덱스는 검색 속도를 높이는 대신 추가 저장 공간이 필요하다.",
    "한 테이블에 인덱스가 많을수록 INSERT·UPDATE·DELETE 작업의 부담이 커진다.",
    "조회 결과가 전체 행의 대부분이라면 인덱스보다 전체 테이블 스캔이 더 빠를 수 있다.",
    "값의 변경이 매우 잦고 조회 조건에는 거의 쓰이지 않는 칼럼일수록 인덱스 효과가 크다."
   ],
   "answer": 3,
   "explanation": "인덱스는 WHERE 조건·조인·정렬에 자주 쓰이는 칼럼에 만들어야 효과가 있다. 변경이 잦은 칼럼은 바뀔 때마다 인덱스도 고쳐야 하므로 부담만 커진다. 나머지 설명은 인덱스의 장단점과 전체 스캔이 유리한 경우를 바르게 말한 것이다.",
   "difficulty": 1
  },
  {
   "id": "gw2-u02-c07-q2",
   "conceptId": "gw2-u02-c07",
   "type": "mc",
   "stem": "성별(남/여), 수신 동의 여부(Y/N)처럼 값의 종류가 매우 적은 칼럼에 적합하고, 여러 조건을 비트 연산으로 빠르게 결합할 수 있어 조회 위주의 데이터 웨어하우스에서 주로 쓰는 인덱스는?",
   "choices": [
    "B-트리 인덱스",
    "해시 인덱스",
    "비트맵 인덱스",
    "클러스터드 인덱스"
   ],
   "answer": 2,
   "explanation": "비트맵 인덱스는 값마다 각 행의 해당 여부를 0/1 비트로 저장하므로 값의 종류가 적은(카디널리티가 낮은) 칼럼에 알맞고, AND·OR 비트 연산으로 조건을 결합한다. 데이터 변경이 잦으면 불리하다. 해시 인덱스는 = 비교용이고, 클러스터드 인덱스는 행의 저장 순서에 따른 분류다.",
   "difficulty": 1
  },
  {
   "id": "gw2-u02-c07-q3",
   "conceptId": "gw2-u02-c07",
   "type": "mc",
   "stem": "클러스터드 인덱스(Clustered Index)에 대한 설명으로 옳은 것은?",
   "choices": [
    "테이블의 행이 인덱스 키 순서대로 정렬되어 저장되므로 테이블당 하나만 만들 수 있다.",
    "데이터와 별도의 구조에 키 값과 행 위치만 저장하므로 한 테이블에 여러 개를 만들 수 있다.",
    "해시 함수로 저장 위치를 계산하므로 = 비교에만 사용할 수 있다.",
    "값마다 각 행의 해당 여부를 0과 1로 저장한다."
   ],
   "answer": 0,
   "explanation": "클러스터드 인덱스는 행 자체를 키 순서로 정렬해 저장한다. 행은 한 가지 순서로만 저장될 수 있으므로 테이블당 하나만 가능하다. 키와 포인터만 따로 저장해 여러 개 만들 수 있는 것은 넌클러스터드 인덱스이고, 나머지는 해시 인덱스와 비트맵 인덱스의 설명이다.",
   "difficulty": 2
  },
  {
   "id": "gw2-u02-c07-q4",
   "conceptId": "gw2-u02-c07",
   "type": "mc",
   "stem": "해시 인덱스에 대한 설명으로 옳은 것은?",
   "choices": [
    "범위 검색(BETWEEN, <, >)에 특히 효율적이다.",
    "해시 함수로 저장 위치를 계산하므로 = 비교 검색에 적합하다.",
    "모든 리프 노드가 같은 깊이를 갖는 균형 트리 구조다.",
    "값의 종류가 적은 칼럼을 0/1 비트로 표현하는 데 주로 쓴다."
   ],
   "answer": 1,
   "explanation": "해시 인덱스는 값을 해시 함수에 넣어 위치를 바로 계산하므로 = 비교에 알맞고, 값의 순서를 보존하지 않아 범위 검색에는 쓸 수 없다. 리프 깊이가 같은 균형 트리는 B-트리, 0/1 비트로 표현하는 것은 비트맵 인덱스다.",
   "difficulty": 2
  },
  {
   "id": "gw2-u02-c07-q5",
   "conceptId": "gw2-u02-c07",
   "type": "mc",
   "stem": "회원 테이블의 이메일 칼럼에 중복 값을 허용하지 않는 인덱스 idx_email을 만드는 SQL로 옳은 것은?",
   "choices": [
    "CREATE INDEX UNIQUE idx_email ON 회원(이메일);",
    "CREATE UNIQUE INDEX 회원(이메일) ON idx_email;",
    "CREATE UNIQUE INDEX idx_email FOR 회원(이메일);",
    "CREATE UNIQUE INDEX idx_email ON 회원(이메일);"
   ],
   "answer": 3,
   "explanation": "인덱스 생성 형식은 CREATE [UNIQUE] INDEX 인덱스명 ON 테이블명(칼럼명)이다. UNIQUE는 INDEX 앞에 오고, ON 뒤에 테이블명과 괄호 안의 칼럼명을 쓴다. 키워드 순서를 바꾸거나 ON 대신 FOR를 쓰면 문법 오류다.",
   "difficulty": 1
  },
  {
   "id": "gw2-u02-c08-q1",
   "conceptId": "gw2-u02-c08",
   "type": "mc",
   "stem": "다음 두 테이블에 대해 SQL을 실행했을 때 결과 행의 수는?",
   "code": "T1(val): 1, 2, 2, 3\nT2(val): 2, 3, 3, 4\n\nSELECT val FROM T1\nUNION\nSELECT val FROM T2;",
   "choices": [
    "3",
    "4",
    "6",
    "8"
   ],
   "answer": 1,
   "explanation": "UNION은 두 결과를 합친 뒤 중복 행을 제거하므로 1, 2, 3, 4의 4행이 남는다. 중복을 제거하지 않는 UNION ALL이었다면 8행이 된다.",
   "difficulty": 1
  },
  {
   "id": "gw2-u02-c08-q2",
   "conceptId": "gw2-u02-c08",
   "type": "mc",
   "stem": "다음 SQL의 실행 결과로 옳은 것은?",
   "code": "T1(val): 1, 2, 2, 3\nT2(val): 2, 3, 3, 4\n\nSELECT val FROM T2\nEXCEPT\nSELECT val FROM T1;",
   "choices": [
    "1",
    "2, 3",
    "4",
    "1, 4"
   ],
   "answer": 2,
   "explanation": "EXCEPT는 앞 SELECT 결과에서 뒤 SELECT 결과에 있는 행을 뺀 차집합이다. T2의 값 2, 3, 4 중 T1에도 있는 2와 3을 빼면 4만 남는다. 2, 3은 INTERSECT의 결과이고, 1은 T1 EXCEPT T2의 결과다.",
   "difficulty": 2
  },
  {
   "id": "gw2-u02-c08-q3",
   "conceptId": "gw2-u02-c08",
   "type": "mc",
   "stem": "다음 SQL의 실행 결과에 대한 설명으로 옳은 것은?",
   "code": "[학생]\n학번 | 이름   | 학과코드\n101  | 김철수 | D1\n102  | 이영희 | D2\n103  | 박민수 | D9\n\n[학과]\n학과코드 | 학과명\nD1       | 컴퓨터\nD2       | 전자\nD3       | 기계\n\nSELECT 학생.이름, 학과.학과명\nFROM 학생 LEFT OUTER JOIN 학과\n  ON 학생.학과코드 = 학과.학과코드;",
   "choices": [
    "결과는 3행이며 박민수의 학과명은 NULL이다.",
    "결과는 2행이며 박민수는 결과에 나타나지 않는다.",
    "결과는 3행이며 기계 학과가 이름이 NULL인 행으로 나타난다.",
    "결과는 4행이며 박민수와 기계 학과가 모두 나타난다."
   ],
   "answer": 0,
   "explanation": "LEFT OUTER JOIN은 왼쪽 테이블(학생)의 모든 행을 남기고 짝이 없으면 오른쪽 칼럼을 NULL로 채운다. 박민수의 D9는 학과 테이블에 없으므로 학과명이 NULL인 행이 되어 모두 3행이다. 기계 학과가 나타나는 것은 RIGHT 조인, 4행은 FULL 조인의 결과다.",
   "difficulty": 2
  },
  {
   "id": "gw2-u02-c08-q4",
   "conceptId": "gw2-u02-c08",
   "type": "mc",
   "stem": "조인에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "셀프 조인은 한 테이블에 별칭을 두 개 붙여 자기 자신과 조인하는 것이다.",
    "교차 조인은 조인 조건 없이 두 테이블의 모든 행을 조합하는 카티션 곱이다.",
    "세타 조인은 =뿐 아니라 <, >, <> 등의 비교 연산자를 조건으로 쓸 수 있는 조인이다.",
    "자연 조인은 이름이 같은 칼럼으로 조인하며, 그 공통 칼럼이 결과에 두 번 나타난다."
   ],
   "answer": 3,
   "explanation": "자연 조인은 이름이 같은 칼럼끼리 자동으로 동등 조인하고 공통 칼럼은 결과에 한 번만 나타낸다. 공통 칼럼이 양쪽에서 각각 나오는 것은 ON 절로 동등 조인한 뒤 SELECT *로 조회했을 때다. 셀프 조인, 교차 조인, 세타 조인의 설명은 옳다.",
   "difficulty": 2
  },
  {
   "id": "gw2-u02-c08-q5",
   "conceptId": "gw2-u02-c08",
   "type": "short",
   "stem": "사원 테이블은 5행, 부서 테이블은 4행이다. 다음 SQL의 결과 행 수를 숫자로 쓰시오.",
   "code": "SELECT * FROM 사원 CROSS JOIN 부서;",
   "answers": [
    [
     "20",
     "20행",
     "20개"
    ]
   ],
   "explanation": "교차 조인은 조건 없이 한쪽의 모든 행과 다른 쪽의 모든 행을 조합하는 카티션 곱이므로 결과 행 수는 5 × 4 = 20이다.",
   "difficulty": 1
  },
  {
   "id": "gw2-u02-c08-q6",
   "conceptId": "gw2-u02-c08",
   "type": "mc",
   "stem": "Oracle에서 다음 SQL과 같은 결과를 내는 SQL은?",
   "code": "SELECT E.이름, D.부서명\nFROM 사원 E, 부서 D\nWHERE E.부서코드 = D.부서코드(+);",
   "choices": [
    "SELECT E.이름, D.부서명 FROM 사원 E INNER JOIN 부서 D ON E.부서코드 = D.부서코드;",
    "SELECT E.이름, D.부서명 FROM 사원 E RIGHT OUTER JOIN 부서 D ON E.부서코드 = D.부서코드;",
    "SELECT E.이름, D.부서명 FROM 사원 E LEFT OUTER JOIN 부서 D ON E.부서코드 = D.부서코드;",
    "SELECT E.이름, D.부서명 FROM 사원 E CROSS JOIN 부서 D;"
   ],
   "answer": 2,
   "explanation": "(+)는 짝이 없으면 NULL로 채워질 쪽, 즉 부서(D)의 칼럼에 붙어 있다. 따라서 사원(E)의 모든 행이 남는 외부 조인이고, 사원이 왼쪽에 있으므로 LEFT OUTER JOIN과 같다. RIGHT OUTER JOIN이라면 부서의 모든 행이 남는다.",
   "difficulty": 2
  },
  {
   "id": "gw2-u02-c09-q1",
   "conceptId": "gw2-u02-c09",
   "type": "mc",
   "stem": "SELECT 문의 FROM 절에 쓰여 실행 중에만 존재하는 임시 테이블처럼 사용되는 서브쿼리를 무엇이라 하는가?",
   "choices": [
    "스칼라 서브쿼리",
    "인라인 뷰",
    "상관 서브쿼리",
    "중첩 서브쿼리"
   ],
   "answer": 1,
   "explanation": "FROM 절의 서브쿼리를 인라인 뷰라 한다. SELECT 절에서 값 하나를 돌려주는 것은 스칼라 서브쿼리, WHERE 절의 서브쿼리는 중첩 서브쿼리다. 상관 서브쿼리는 위치가 아니라 메인쿼리의 칼럼을 참조하는지에 따른 구분이다.",
   "difficulty": 1
  },
  {
   "id": "gw2-u02-c09-q2",
   "conceptId": "gw2-u02-c09",
   "type": "mc",
   "stem": "다음 사원 테이블에서 SQL을 실행했을 때 결과로 옳은 것은?",
   "code": "[사원]\n이름 | 부서 | 급여\nA    | 영업 | 300\nB    | 영업 | 500\nC    | 개발 | 400\nD    | 개발 | 600\nE    | 인사 | 200\n\nSELECT 이름 FROM 사원\nWHERE 급여 > ALL (SELECT 급여 FROM 사원\n                  WHERE 부서 = '영업');",
   "choices": [
    "D",
    "B, D",
    "B, C, D",
    "C, D"
   ],
   "answer": 0,
   "explanation": "영업 부서의 급여는 300과 500이다. > ALL은 모든 값보다 커야 하므로 최댓값 500보다 큰 급여만 남아 600인 D 한 명이 결과다. B, C, D는 최솟값 300보다 크면 되는 > ANY의 결과다.",
   "difficulty": 2
  },
  {
   "id": "gw2-u02-c09-q3",
   "conceptId": "gw2-u02-c09",
   "type": "mc",
   "stem": "다음 사원 테이블에서 SQL을 실행했을 때 결과 행의 수는?",
   "code": "[사원]\n이름 | 부서 | 급여\nA    | 영업 | 300\nB    | 영업 | 500\nC    | 개발 | 400\nD    | 개발 | 600\nE    | 인사 | 200\n\nSELECT 이름 FROM 사원\nWHERE 급여 < ANY (SELECT 급여 FROM 사원\n                  WHERE 부서 = '개발');",
   "choices": [
    "1",
    "2",
    "3",
    "4"
   ],
   "answer": 3,
   "explanation": "개발 부서의 급여는 400과 600이다. < ANY는 결과 중 하나보다만 작아도 참이므로 최댓값 600보다 작은 급여는 전부 조건을 만족한다. 따라서 A(300), B(500), C(400), E(200)의 4행이다. < ALL이었다면 최솟값 400보다 작은 A와 E의 2행이 된다.",
   "difficulty": 2
  },
  {
   "id": "gw2-u02-c09-q4",
   "conceptId": "gw2-u02-c09",
   "type": "mc",
   "stem": "다음 사원 테이블에서 상관 서브쿼리를 실행했을 때 결과로 옳은 것은?",
   "code": "[사원]\n이름 | 부서 | 급여\nA    | 영업 | 300\nB    | 영업 | 500\nC    | 개발 | 400\nD    | 개발 | 600\nE    | 인사 | 200\n\nSELECT 이름 FROM 사원 E\nWHERE 급여 > (SELECT AVG(급여) FROM 사원\n              WHERE 부서 = E.부서);",
   "choices": [
    "D",
    "B, C, D",
    "B, D",
    "A, B, C, D"
   ],
   "answer": 2,
   "explanation": "상관 서브쿼리는 사원마다 그 사원이 속한 부서의 평균을 다시 구해 비교한다. 영업 평균 400보다 큰 B(500), 개발 평균 500보다 큰 D(600)가 남는다. 인사 부서는 E 한 명뿐이라 평균이 200이므로 E는 자기 부서 평균보다 크지 않다.",
   "difficulty": 3
  },
  {
   "id": "gw2-u02-c09-q5",
   "conceptId": "gw2-u02-c09",
   "type": "mc",
   "stem": "서브쿼리에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "IN 연산자는 = ANY와 같은 의미다.",
    "단일 행 연산자 =와 함께 쓴 서브쿼리가 여러 행을 반환하면 오류 없이 첫 번째 행만 비교한다.",
    "EXISTS는 서브쿼리 결과 행이 하나라도 있는지만 확인한다.",
    "스칼라 서브쿼리는 한 행 한 칼럼의 값 하나만 반환해야 한다."
   ],
   "answer": 1,
   "explanation": "단일 행 연산자(=, > 등)와 함께 쓴 서브쿼리가 여러 행을 반환하면 표준 SQL과 Oracle 등에서는 오류가 발생한다. 여러 행과 비교하려면 IN, ANY, ALL 같은 다중 행 연산자를 써야 한다. 나머지는 옳은 설명이다.",
   "difficulty": 2
  },
  {
   "id": "gw2-u03-c01-q1",
   "conceptId": "gw2-u03-c01",
   "type": "mc",
   "stem": "릴레이션에서 주어진 조건을 만족하는 튜플들만 골라 수평적 부분집합을 만드는 관계대수 연산은?",
   "choices": [
    "셀렉트(σ)",
    "프로젝트(π)",
    "조인(⋈)",
    "디비전(÷)"
   ],
   "answer": 0,
   "explanation": "셀렉트(σ)는 조건을 만족하는 튜플(행)을 골라내므로 수평적 부분집합을 만든다. 프로젝트(π)는 지정한 속성(열)만 뽑는 수직적 부분집합 연산이고, 조인은 두 릴레이션을 결합, 디비전은 다른 릴레이션의 모든 튜플과 짝을 이루는 튜플을 구하는 연산이다.",
   "difficulty": 1
  },
  {
   "id": "gw2-u03-c01-q2",
   "conceptId": "gw2-u03-c01",
   "type": "mc",
   "stem": "관계대수식 π 이름 (σ 학년=3 (학생)) 과 같은 결과를 내는 SQL은?",
   "choices": [
    "SELECT DISTINCT 학년 FROM 학생 WHERE 이름 = '3';",
    "SELECT 이름, 학년 FROM 학생;",
    "SELECT DISTINCT 이름 FROM 학생 WHERE 학년 <> 3;",
    "SELECT DISTINCT 이름 FROM 학생 WHERE 학년 = 3;"
   ],
   "answer": 3,
   "explanation": "안쪽의 σ 학년=3은 학년이 3인 튜플을 고르는 WHERE 조건이고, 바깥의 π 이름은 이름 속성만 뽑는 SELECT 칼럼 목록에 해당한다. 관계대수의 프로젝트는 중복 튜플을 제거하므로 DISTINCT를 붙인 문장이 같은 결과를 낸다.",
   "difficulty": 2
  },
  {
   "id": "gw2-u03-c01-q3",
   "conceptId": "gw2-u03-c01",
   "type": "mc",
   "stem": "다음 릴레이션 R과 S에 대해 R ÷ S를 수행한 결과(학번)로 옳은 것은?",
   "code": "[R]\n학번 | 과목\n1    | DB\n1    | OS\n2    | DB\n3    | DB\n3    | OS\n3    | NW\n4    | OS\n\n[S]\n과목\nDB\nOS",
   "choices": [
    "1",
    "1, 3",
    "1, 2, 3, 4",
    "3"
   ],
   "answer": 1,
   "explanation": "R ÷ S는 S의 모든 튜플(DB와 OS)과 짝을 이루는 R의 학번을 구한다. 학번 1은 DB·OS를, 학번 3은 DB·OS·NW를 가지고 있어 조건을 만족한다. 학번 2는 OS가, 학번 4는 DB가 없어 제외된다. 결과 속성은 R의 속성에서 S의 속성(과목)을 뺀 학번이다.",
   "difficulty": 2
  },
  {
   "id": "gw2-u03-c01-q4",
   "conceptId": "gw2-u03-c01",
   "type": "short",
   "stem": "차수(degree)가 3이고 카디널리티(cardinality)가 4인 릴레이션 R과, 차수가 2이고 카디널리티가 5인 릴레이션 S가 있다. 카티션 프로덕트 R × S의 ① 차수와 ② 카디널리티를 숫자로 쓰시오.",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "5"
    ],
    [
     "20"
    ]
   ],
   "explanation": "카티션 프로덕트의 차수는 두 릴레이션 차수의 합(3 + 2 = 5)이고, 카디널리티는 두 릴레이션 카디널리티의 곱(4 × 5 = 20)이다.",
   "difficulty": 2
  },
  {
   "id": "gw2-u03-c01-q5",
   "conceptId": "gw2-u03-c01",
   "type": "mc",
   "stem": "관계대수와 관계해석에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "관계대수는 원하는 결과를 얻기 위한 연산의 순서를 기술하는 절차적 언어다.",
    "관계해석은 수학의 술어 해석(predicate calculus)에 기반을 둔다.",
    "관계해석은 연산 순서를 명시하는 절차적 언어이며 관계대수보다 표현할 수 있는 질의의 범위가 넓다.",
    "관계해석에서 ∃는 조건을 만족하는 튜플이 하나 이상 존재함을 나타내는 존재 정량자다."
   ],
   "answer": 2,
   "explanation": "관계해석은 무엇을 원하는지만 기술하는 비절차적 언어이고, 관계대수와 관계해석의 표현 능력은 동등하다. 관계대수가 절차적 언어라는 설명, 관계해석이 술어 해석에 기반한다는 설명, ∃가 존재 정량자라는 설명은 옳다.",
   "difficulty": 2
  },
  {
   "id": "gw2-u03-c01-q6",
   "conceptId": "gw2-u03-c01",
   "type": "mc",
   "stem": "다음 관계대수 연산 중 두 릴레이션이 합병 가능(union-compatible)하지 않아도 수행할 수 있는 것은?",
   "choices": [
    "카티션 프로덕트(×)",
    "합집합(∪)",
    "교집합(∩)",
    "차집합(−)"
   ],
   "answer": 0,
   "explanation": "합집합·교집합·차집합은 같은 형태의 튜플끼리 비교하므로 두 릴레이션의 차수와 대응 속성의 도메인이 같아야(합병 가능) 한다. 카티션 프로덕트는 모든 튜플을 단순히 이어 붙여 조합하므로 이 조건이 필요 없다.",
   "difficulty": 2
  },
  {
   "id": "gw2-u03-c02-q1",
   "conceptId": "gw2-u03-c02",
   "type": "mc",
   "stem": "데이터 모델의 구성 요소에 해당하지 않는 것은?",
   "choices": [
    "구조(Structure)",
    "정규화(Normalization)",
    "연산(Operation)",
    "제약 조건(Constraint)"
   ],
   "answer": 1,
   "explanation": "데이터 모델은 데이터 구조를 나타내는 구조, 데이터를 처리하는 방법인 연산, 저장될 데이터의 논리적 제약인 제약 조건으로 구성된다. 정규화는 논리적 설계 단계에서 테이블을 분해하는 작업이지 데이터 모델의 구성 요소가 아니다.",
   "difficulty": 1
  },
  {
   "id": "gw2-u03-c02-q2",
   "conceptId": "gw2-u03-c02",
   "type": "mc",
   "stem": "데이터베이스 설계 단계의 순서로 옳은 것은?",
   "choices": [
    "요구 조건 분석 → 논리적 설계 → 개념적 설계 → 물리적 설계 → 구현",
    "요구 조건 분석 → 개념적 설계 → 물리적 설계 → 논리적 설계 → 구현",
    "요구 조건 분석 → 개념적 설계 → 논리적 설계 → 물리적 설계 → 구현",
    "개념적 설계 → 요구 조건 분석 → 논리적 설계 → 물리적 설계 → 구현"
   ],
   "answer": 2,
   "explanation": "요구 조건을 분석한 뒤 DBMS와 무관한 개념적 설계(E-R 다이어그램), 목표 DBMS 데이터 모델로 바꾸는 논리적 설계, 저장 구조를 정하는 물리적 설계를 거쳐 구현한다. 추상적인 단계에서 구체적인 단계로 내려간다고 기억하면 된다.",
   "difficulty": 1
  },
  {
   "id": "gw2-u03-c02-q3",
   "conceptId": "gw2-u03-c02",
   "type": "mc",
   "stem": "데이터베이스 설계 단계 중 물리적 설계에서 수행하는 작업으로 옳은 것은?",
   "choices": [
    "저장 레코드의 형식과 인덱스 등 접근 경로를 결정한다.",
    "사용자의 데이터 처리 요구를 수집해 요구 조건 명세서를 작성한다.",
    "DBMS와 무관하게 E-R 다이어그램을 작성한다.",
    "개념 스키마를 테이블 구조로 변환하고 정규화한다."
   ],
   "answer": 0,
   "explanation": "물리적 설계는 논리 스키마를 저장 장치에 효율적으로 저장하기 위해 저장 레코드 형식, 인덱스 등 접근 경로를 정하고 응답 시간·저장 공간·트랜잭션 처리량을 고려한다. 요구 조건 명세서 작성은 요구 조건 분석, E-R 다이어그램 작성은 개념적 설계, 테이블 변환과 정규화는 논리적 설계의 일이다.",
   "difficulty": 2
  },
  {
   "id": "gw2-u03-c02-q4",
   "conceptId": "gw2-u03-c02",
   "type": "mc",
   "stem": "다음 설명에 해당하는 데이터베이스 설계 단계는?",
   "code": "요구 조건 명세를 바탕으로 DBMS에 독립적인 E-R 다이어그램을 작성하며,\n개념 스키마 모델링과 트랜잭션 모델링을 함께 수행한다.",
   "choices": [
    "요구 조건 분석",
    "개념적 설계",
    "논리적 설계",
    "물리적 설계"
   ],
   "answer": 1,
   "explanation": "DBMS에 독립적으로 E-R 다이어그램(개념 스키마)을 만들고 트랜잭션 모델링을 병행하는 단계는 개념적 설계다. 논리적 설계는 이를 목표 DBMS의 데이터 모델로 변환하고, 물리적 설계는 저장 구조와 접근 경로를 정한다.",
   "difficulty": 1
  },
  {
   "id": "gw2-u03-c02-q5",
   "conceptId": "gw2-u03-c02",
   "type": "mc",
   "stem": "다음 설명에 해당하는 스키마는?",
   "code": "조직 전체의 관점에서 본 데이터베이스의 논리적 구조로, 모든 개체와 관계,\n제약 조건, 접근 권한과 보안 정책을 정의하며 데이터베이스당 하나만 존재한다.",
   "choices": [
    "외부 스키마",
    "내부 스키마",
    "서브 스키마",
    "개념 스키마"
   ],
   "answer": 3,
   "explanation": "조직 전체 관점의 통합된 논리 구조로 개체·관계·제약 조건·보안 규칙을 정의하는 것은 개념 스키마다. 외부 스키마(서브 스키마)는 개별 사용자 관점의 일부 구조이고, 내부 스키마는 물리적 저장 구조를 정의한다.",
   "difficulty": 1
  },
  {
   "id": "gw2-u03-c02-q6",
   "conceptId": "gw2-u03-c02",
   "type": "mc",
   "stem": "논리적 데이터 독립성에 대한 설명으로 옳은 것은?",
   "choices": [
    "내부 스키마가 변경되어도 개념 스키마는 영향을 받지 않는다.",
    "저장 장치를 바꾸면 응용 프로그램도 반드시 함께 수정해야 한다.",
    "개념 스키마가 변경되어도 외부 스키마와 응용 프로그램은 영향을 받지 않는다.",
    "외부 스키마가 변경되면 내부 스키마도 반드시 함께 변경해야 한다."
   ],
   "answer": 2,
   "explanation": "논리적 데이터 독립성은 개념 스키마(전체 논리 구조)가 바뀌어도 외부 스키마와 응용 프로그램이 영향을 받지 않는 성질이다. 내부 스키마 변경이 개념 스키마에 영향을 주지 않는 것은 물리적 데이터 독립성이다. 나머지 두 설명은 독립성과 반대되는 내용이다.",
   "difficulty": 2
  },
  {
   "id": "gw2-u03-c03-q1",
   "conceptId": "gw2-u03-c03",
   "type": "mc",
   "stem": "E-R 다이어그램(첸 표기법)의 기호와 의미의 연결로 옳지 않은 것은?",
   "choices": [
    "사각형 - 개체 타입",
    "마름모 - 관계 타입",
    "이중 타원 - 유도 속성",
    "밑줄 친 속성 이름 - 키 속성"
   ],
   "answer": 2,
   "explanation": "이중 타원은 값을 여러 개 가질 수 있는 다중값 속성을 나타낸다. 다른 속성에서 계산해 얻는 유도 속성은 점선 타원으로 그린다. 나머지 연결은 첸 표기법과 일치한다.",
   "difficulty": 2
  },
  {
   "id": "gw2-u03-c03-q2",
   "conceptId": "gw2-u03-c03",
   "type": "mc",
   "stem": "E-R 다이어그램(첸 표기법)에서 스스로 식별되지 못하고 다른 개체에 의존해야 하는 약한 개체 타입을 나타내는 기호는?",
   "choices": [
    "사각형",
    "이중 사각형",
    "마름모",
    "이중 타원"
   ],
   "answer": 1,
   "explanation": "약한 개체 타입은 이중 사각형으로 나타내고, 약한 개체를 식별해 주는 관계는 이중 마름모로 나타낸다. 사각형은 일반 개체, 마름모는 관계, 이중 타원은 다중값 속성이다.",
   "difficulty": 2
  },
  {
   "id": "gw2-u03-c03-q3",
   "conceptId": "gw2-u03-c03",
   "type": "mc",
   "stem": "E-R 모델에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "1976년 피터 첸(Peter Chen)이 제안하였다.",
    "개체, 속성, 관계를 기본 요소로 현실 세계를 표현한다.",
    "개념적 설계 단계에서 주로 사용한다.",
    "특정 DBMS의 저장 구조와 인덱스를 표현하는 물리적 데이터 모델이다."
   ],
   "answer": 3,
   "explanation": "E-R 모델은 특정 DBMS와 무관하게 현실 세계를 개념적으로 표현하는 개념적 데이터 모델이다. 저장 구조와 인덱스는 물리적 설계에서 다룬다. 피터 첸의 1976년 제안, 개체·속성·관계라는 구성 요소, 개념적 설계 단계에서의 사용은 옳은 설명이다.",
   "difficulty": 1
  },
  {
   "id": "gw2-u03-c03-q4",
   "conceptId": "gw2-u03-c03",
   "type": "mc",
   "stem": "한 학생은 여러 과목을 수강할 수 있고, 한 과목도 여러 학생이 수강할 수 있다. 학생과 과목 사이의 관계 유형은?",
   "choices": [
    "1:1",
    "1:N",
    "N:1",
    "N:M"
   ],
   "answer": 3,
   "explanation": "양쪽 모두 상대편의 여러 인스턴스와 대응하므로 다대다(N:M) 관계다. 1:N은 한쪽만 여러 개와 대응하는 경우로, 예를 들어 학과 하나에 학생 여럿이 소속되지만 학생은 한 학과에만 속하는 관계다.",
   "difficulty": 1
  },
  {
   "id": "gw2-u03-c03-q5",
   "conceptId": "gw2-u03-c03",
   "type": "mc",
   "stem": "회원 개체에 생년월일 속성이 저장되어 있을 때, 생년월일로부터 계산해 얻는 '나이'와 같은 속성은?",
   "choices": [
    "복합 속성",
    "다중값 속성",
    "유도 속성",
    "키 속성"
   ],
   "answer": 2,
   "explanation": "다른 속성의 값에서 계산해 얻는 속성을 유도(파생) 속성이라 하며 첸 표기법에서는 점선 타원으로 그린다. 복합 속성은 더 작은 속성으로 나눌 수 있는 속성, 다중값 속성은 값을 여러 개 가질 수 있는 속성, 키 속성은 개체를 유일하게 식별하는 속성이다.",
   "difficulty": 1
  },
  {
   "id": "gw2-u03-c03-q6",
   "conceptId": "gw2-u03-c03",
   "type": "mc",
   "stem": "주소 속성을 시, 구, 동처럼 의미 있는 더 작은 속성으로 나눌 수 있을 때, 주소와 같은 속성을 무엇이라 하는가?",
   "choices": [
    "복합 속성",
    "단순 속성",
    "유도 속성",
    "다중값 속성"
   ],
   "answer": 0,
   "explanation": "의미 있는 더 작은 속성들로 나눌 수 있는 속성은 복합 속성이다. 단순 속성은 더 나눌 수 없는 속성이고, 유도 속성은 다른 속성에서 계산되는 속성, 다중값 속성은 한 개체가 값을 여러 개 가질 수 있는 속성이다.",
   "difficulty": 1
  },
  {
   "id": "gw2-u03-c04-q1",
   "conceptId": "gw2-u03-c04",
   "type": "mc",
   "stem": "학생과 과목이 N:M 관계인 E-R 모델을 관계 데이터 모델로 변환하는 방법으로 가장 적절한 것은?",
   "choices": [
    "학생 테이블에 과목코드를 외래키로 추가한다.",
    "과목 테이블에 학번을 외래키로 추가한다.",
    "학생 테이블과 과목 테이블을 하나의 테이블로 합친다.",
    "수강 테이블을 따로 만들어 학번과 과목코드를 외래키로 두고, 둘의 조합을 기본키로 한다."
   ],
   "answer": 3,
   "explanation": "N:M 관계는 한쪽 테이블에 외래키 하나를 넣는 것으로 표현할 수 없으므로, 관계를 나타내는 별도 테이블을 만들고 양쪽의 기본키를 외래키로 가져와 그 조합을 기본키로 삼는다. 한쪽 테이블에 외래키를 추가하는 방식은 1:N 관계의 변환 방법이다.",
   "difficulty": 2
  },
  {
   "id": "gw2-u03-c04-q2",
   "conceptId": "gw2-u03-c04",
   "type": "mc",
   "stem": "학과(1)와 학생(N)의 1:N 관계를 관계 데이터 모델로 변환하는 방법으로 옳은 것은?",
   "choices": [
    "학생 테이블에 학과 테이블의 기본키를 외래키로 추가한다.",
    "학과 테이블에 학번을 외래키로 추가한다.",
    "반드시 별도의 관계 테이블을 만들어야 한다.",
    "학생 테이블의 기본키를 학과코드로 바꾼다."
   ],
   "answer": 0,
   "explanation": "1:N 관계는 N쪽(학생) 테이블에 1쪽(학과)의 기본키를 외래키로 추가해 표현한다. 학과 테이블에 학번을 넣으면 한 학과에 여러 학생을 담을 수 없고, 별도 테이블은 N:M 관계에서 필요한 방법이다.",
   "difficulty": 1
  },
  {
   "id": "gw2-u03-c04-q3",
   "conceptId": "gw2-u03-c04",
   "type": "mc",
   "stem": "그래프 구조를 사용하고 CODASYL의 DBTG가 채택했으며, 오너(Owner)와 멤버(Member) 레코드 사이의 관계를 세트(Set)로 표현하는 데이터 모델은?",
   "choices": [
    "관계 데이터 모델",
    "계층 데이터 모델",
    "망 데이터 모델",
    "E-R 모델"
   ],
   "answer": 2,
   "explanation": "망(네트워크) 데이터 모델은 그래프 구조로 레코드가 여러 부모를 가질 수 있으며 CODASYL 모델이라고도 한다. 계층 데이터 모델은 트리 구조로 자식이 부모를 하나만 가지고, 관계 데이터 모델은 2차원 테이블로 표현한다. E-R 모델은 개념적 데이터 모델이다.",
   "difficulty": 2
  },
  {
   "id": "gw2-u03-c04-q4",
   "conceptId": "gw2-u03-c04",
   "type": "mc",
   "stem": "논리 데이터 모델의 품질을 검토할 때 기준으로 삼는 '좋은 데이터 모델의 요소'에 해당하지 않는 것은?",
   "choices": [
    "완전성",
    "비유연성",
    "중복 배제",
    "통합성"
   ],
   "answer": 1,
   "explanation": "좋은 데이터 모델의 요소는 완전성, 중복 배제, 업무 규칙, 데이터 재사용, 의사소통, 통합성이다. 비유연성은 작은 업무 변화에도 모델을 크게 고쳐야 하는 상태로, 데이터 모델링에서 피해야 할 유의점이다.",
   "difficulty": 2
  },
  {
   "id": "gw2-u03-c05-q1",
   "conceptId": "gw2-u03-c05",
   "type": "mc",
   "stem": "한 학생의 학과 정보가 여러 행에 중복 저장된 테이블에서, 학과가 바뀐 학생의 행 중 일부만 수정되어 같은 학생의 학과가 서로 다르게 남았다. 이 현상은?",
   "choices": [
    "삽입 이상",
    "삭제 이상",
    "참조 이상",
    "갱신 이상"
   ],
   "answer": 3,
   "explanation": "중복된 값 중 일부만 고쳐져 데이터가 서로 맞지 않게 되는 것은 갱신 이상이다. 삽입 이상은 원하지 않는 값까지 넣어야 하거나 넣을 수 없는 현상, 삭제 이상은 지우려 하지 않은 정보까지 함께 사라지는 현상이다.",
   "difficulty": 1
  },
  {
   "id": "gw2-u03-c05-q2",
   "conceptId": "gw2-u03-c05",
   "type": "mc",
   "stem": "수강(학번, 과목번호, 이름, 학과, 성적) 테이블에서 어떤 학생의 유일한 수강 기록을 삭제했더니 그 학생의 이름과 학과 정보까지 함께 사라졌다. 이 현상은?",
   "choices": [
    "삭제 이상",
    "삽입 이상",
    "갱신 이상",
    "중복 이상"
   ],
   "answer": 0,
   "explanation": "한 행을 지울 때 지우려 하지 않은 다른 정보(학생의 이름·학과)까지 함께 사라지는 것은 삭제 이상이다. 학생 정보와 수강 정보가 한 테이블에 섞여 있어 생기며, 정규화로 테이블을 분리해 해결한다.",
   "difficulty": 1
  },
  {
   "id": "gw2-u03-c05-q3",
   "conceptId": "gw2-u03-c05",
   "type": "mc",
   "stem": "함수적 종속에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "X → Y에서 X를 결정자, Y를 종속자라 한다.",
    "X → Y가 성립하면 Y → X도 항상 성립한다.",
    "Y가 X의 부분집합이면 X → Y는 항상 성립한다.",
    "X → YZ가 성립하면 X → Y와 X → Z가 성립한다."
   ],
   "answer": 1,
   "explanation": "함수적 종속에는 방향이 있다. 학번 → 이름은 성립해도 동명이인이 있으면 이름 → 학번은 성립하지 않는다. Y가 X의 부분집합이면 X → Y가 성립하는 것은 반사 규칙, X → YZ에서 X → Y와 X → Z를 얻는 것은 분해 규칙이다.",
   "difficulty": 2
  },
  {
   "id": "gw2-u03-c05-q4",
   "conceptId": "gw2-u03-c05",
   "type": "mc",
   "stem": "릴레이션 R(학번, 과목번호, 이름, 성적)의 기본키는 (학번, 과목번호)이고 함수적 종속은 다음과 같다. 옳은 설명은?",
   "code": "(학번, 과목번호) → 성적\n학번 → 이름",
   "choices": [
    "성적은 기본키에 부분 함수적 종속이다.",
    "이름은 기본키에 완전 함수적 종속이다.",
    "이름은 기본키에 부분 함수적 종속이다.",
    "성적은 기본키에 이행 함수적 종속이다."
   ],
   "answer": 2,
   "explanation": "이름은 기본키의 일부인 학번만으로 결정되므로 기본키에 부분 함수적 종속이다. 성적은 학번과 과목번호를 모두 알아야 결정되므로 완전 함수적 종속이며, 다른 속성을 거쳐 결정되는 것이 아니므로 이행 종속도 아니다.",
   "difficulty": 2
  },
  {
   "id": "gw2-u03-c05-q5",
   "conceptId": "gw2-u03-c05",
   "type": "mc",
   "stem": "사원(사원번호, 부서번호, 부서명) 릴레이션에서 사원번호 → 부서번호, 부서번호 → 부서명이 성립하여 사원번호 → 부서명이 부서번호를 거쳐 성립한다. 이러한 종속을 무엇이라 하는가?",
   "choices": [
    "부분 함수적 종속",
    "이행 함수적 종속",
    "자명한 함수적 종속",
    "다치 종속"
   ],
   "answer": 1,
   "explanation": "X → Y, Y → Z일 때 Y를 거쳐 X → Z가 성립하는 것을 이행 함수적 종속이라 한다. 부분 함수적 종속은 복합 기본키의 일부에 종속되는 것이고, 자명한 함수적 종속은 종속자가 결정자의 부분집합인 경우다.",
   "difficulty": 1
  },
  {
   "id": "gw2-u03-c05-q6",
   "conceptId": "gw2-u03-c05",
   "type": "mc",
   "stem": "다음 릴레이션의 데이터에서 성립하지 않는 함수적 종속은?",
   "code": "A | B | C\n1 | x | 10\n2 | y | 10\n3 | x | 20\n4 | z | 30",
   "choices": [
    "B → C",
    "A → B",
    "A → C",
    "A → BC"
   ],
   "answer": 0,
   "explanation": "B 값이 x로 같은 두 행의 C 값이 10과 20으로 다르므로 B → C는 성립하지 않는다. A는 모든 행에서 값이 서로 달라 A 값 하나에 B와 C 값이 하나씩만 대응하므로 A → B, A → C, A → BC는 이 데이터에서 성립한다.",
   "difficulty": 2
  },
  {
   "id": "gw2-u03-c06-q1",
   "conceptId": "gw2-u03-c06",
   "type": "mc",
   "stem": "제1정규형을 만족하는 릴레이션에서 기본키에 대한 부분 함수적 종속을 제거하면 만족하게 되는 정규형은?",
   "choices": [
    "제3정규형",
    "BCNF",
    "제4정규형",
    "제2정규형"
   ],
   "answer": 3,
   "explanation": "제2정규형은 1NF이면서 기본키가 아닌 모든 속성이 기본키에 완전 함수적 종속인 상태, 즉 부분 함수적 종속을 제거한 정규형이다. 이행 함수적 종속을 제거하면 제3정규형, 결정자를 모두 후보키로 만들면 BCNF, 다치 종속을 제거하면 제4정규형이다.",
   "difficulty": 1
  },
  {
   "id": "gw2-u03-c06-q2",
   "conceptId": "gw2-u03-c06",
   "type": "mc",
   "stem": "제3정규형을 만족하고, 릴레이션의 모든 결정자가 후보키인 정규형은?",
   "choices": [
    "BCNF",
    "제2정규형",
    "제4정규형",
    "제5정규형"
   ],
   "answer": 0,
   "explanation": "보이스-코드 정규형(BCNF)은 3NF에서 결정자이면서 후보키가 아닌 것을 제거해 모든 결정자가 후보키가 되도록 한 정규형으로, 강한 제3정규형이라고도 한다. 제4정규형은 다치 종속, 제5정규형은 조인 종속을 다룬다.",
   "difficulty": 1
  },
  {
   "id": "gw2-u03-c06-q3",
   "conceptId": "gw2-u03-c06",
   "type": "mc",
   "stem": "학생(학번, 학과, 학과장) 릴레이션의 기본키는 학번이고, 학번 → 학과, 학과 → 학과장이 성립한다. 이 릴레이션이 제3정규형을 만족하지 못하는 이유는?",
   "choices": [
    "속성 값이 원자값이 아니기 때문이다.",
    "기본키의 일부에만 종속되는 속성이 있기 때문이다.",
    "학과장이 학과를 거쳐 학번에 이행적으로 종속되기 때문이다.",
    "다치 종속이 존재하기 때문이다."
   ],
   "answer": 2,
   "explanation": "학번 → 학과, 학과 → 학과장이므로 학과장은 학과를 거쳐 학번에 이행 함수적으로 종속된다. 이행 종속이 있으면 3NF가 아니며, 학생(학번, 학과)과 학과(학과, 학과장)로 분해해야 한다. 기본키가 학번 하나이므로 부분 종속은 생길 수 없다.",
   "difficulty": 2
  },
  {
   "id": "gw2-u03-c06-q4",
   "conceptId": "gw2-u03-c06",
   "type": "mc",
   "stem": "정규화에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "함수적 종속을 이용해 테이블을 분해하여 이상 현상을 없앤다.",
    "데이터 중복을 의도적으로 늘려 조회 성능을 높이는 것이 주된 목적이다.",
    "분해한 테이블을 자연 조인하면 원래 테이블을 손실 없이 복원할 수 있어야 한다.",
    "논리적 설계 단계에서 수행한다."
   ],
   "answer": 1,
   "explanation": "정규화의 목적은 중복을 줄여 삽입·삭제·갱신 이상을 막는 것이다. 성능을 위해 일부러 중복을 허용하는 것은 반정규화다. 정규화는 무손실 분해여야 하고 논리적 설계 단계에서 수행한다.",
   "difficulty": 1
  },
  {
   "id": "gw2-u03-c06-q5",
   "conceptId": "gw2-u03-c06",
   "type": "mc",
   "stem": "BCNF를 만족하는 릴레이션에서 자명하지 않은 다치 종속(Multi-Valued Dependency)을 제거하면 만족하게 되는 정규형은?",
   "choices": [
    "제4정규형",
    "제5정규형",
    "제3정규형",
    "제2정규형"
   ],
   "answer": 0,
   "explanation": "다치 종속을 제거하는 단계는 제4정규형이다. 정규화 순서 '도부이결다조'에서 '다'(다치 종속 제거)가 4NF, '조'(조인 종속 제거)가 5NF에 해당한다.",
   "difficulty": 1
  },
  {
   "id": "gw2-u03-c06-q6",
   "conceptId": "gw2-u03-c06",
   "type": "mc",
   "stem": "다음 테이블이 만족하지 못하는 정규형 중 가장 낮은 단계는?",
   "code": "학번 | 이름   | 취미\n100  | 김철수 | 독서, 등산\n200  | 이영희 | 수영",
   "choices": [
    "제2정규형",
    "제1정규형",
    "제3정규형",
    "BCNF"
   ],
   "answer": 1,
   "explanation": "김철수의 취미 칸에 값이 두 개 들어 있어 모든 속성이 원자값이어야 한다는 제1정규형 조건을 어긴다. 1NF를 만족하지 못하면 그 위 단계인 2NF, 3NF, BCNF도 만족할 수 없으므로 가장 낮은 단계는 제1정규형이다.",
   "difficulty": 1
  },
  {
   "id": "gw2-u04-c01-q1",
   "conceptId": "gw2-u04-c01",
   "type": "mc",
   "stem": "SAN(Storage Area Network)에 대한 설명으로 옳은 것은?",
   "choices": [
    "서버에 저장장치를 전용 케이블로 직접 연결하며 다른 서버와 공유하기 어렵다.",
    "일반 LAN에 연결된 파일 서버 형태의 저장장치로, NFS·SMB 같은 프로토콜로 파일 단위 공유를 제공한다.",
    "서버의 주기억장치 일부를 디스크처럼 사용하는 방식이다.",
    "서버와 저장장치를 광 채널(FC) 스위치 등 전용 네트워크로 연결해 여러 서버가 블록 단위로 저장장치를 공유한다."
   ],
   "answer": 3,
   "explanation": "SAN은 서버와 저장장치만 잇는 전용 고속 네트워크를 따로 구성해 여러 서버가 저장장치를 블록 단위로 공유하게 한다. 직접 연결해 공유가 어려운 것은 DAS, LAN의 파일 서버로 파일 단위 공유를 제공하는 것은 NAS다.",
   "difficulty": 2
  },
  {
   "id": "gw2-u04-c01-q2",
   "conceptId": "gw2-u04-c01",
   "type": "mc",
   "stem": "다음 설명에 해당하는 스토리지 방식은?",
   "code": "이더넷 등 일반 LAN에 연결된 파일 서버 형태의 저장장치로,\n여러 서버와 클라이언트가 NFS나 SMB 같은 프로토콜로 파일 단위로 공유한다.",
   "choices": [
    "DAS",
    "SAN",
    "NAS",
    "Active-Standby"
   ],
   "answer": 2,
   "explanation": "LAN에 연결된 파일 서버 형태로 파일 단위 공유를 제공하는 것은 NAS(Network Attached Storage)다. DAS는 서버에 직접 연결하는 방식이고, SAN은 전용 네트워크로 블록 단위 접근을 제공한다. Active-Standby는 이중화 구성 방식이다.",
   "difficulty": 1
  },
  {
   "id": "gw2-u04-c01-q3",
   "conceptId": "gw2-u04-c01",
   "type": "mc",
   "stem": "데이터베이스 이중화에서 트랜잭션 수행이 완료된 뒤 변경 사실을 새로운 트랜잭션으로 만들어 각 데이터베이스에 전달하는 기법은?",
   "choices": [
    "Lazy 기법",
    "Eager 기법",
    "활동-대기 구성",
    "활동-활동 구성"
   ],
   "answer": 0,
   "explanation": "트랜잭션 완료(커밋) 후 변경을 새 트랜잭션으로 비동기 전달하는 것은 Lazy 기법이다. Eager 기법은 트랜잭션 수행 중 이중화된 모든 데이터베이스에 즉시 반영한다. 활동-대기와 활동-활동은 변경 전달 기법이 아니라 이중화 구성 방식이다.",
   "difficulty": 1
  },
  {
   "id": "gw2-u04-c01-q4",
   "conceptId": "gw2-u04-c01",
   "type": "mc",
   "stem": "다음 설명에 해당하는 데이터베이스 이중화 구성 방식은?",
   "code": "한 데이터베이스가 활성 상태로 서비스하는 동안 다른 데이터베이스는 대기하고 있다가,\n활성 데이터베이스에 장애가 발생하면 대기하던 데이터베이스가 서비스를 이어받는다.",
   "choices": [
    "Eager 기법",
    "활동-활동(Active-Active)",
    "활동-대기(Active-Standby)",
    "병렬 처리 클러스터"
   ],
   "answer": 2,
   "explanation": "한쪽만 서비스하고 다른 쪽은 대기하다가 장애 시 인계받는 방식은 활동-대기 구성이며 구성과 관리가 쉽다. 활동-활동 구성은 두 데이터베이스가 평소에도 모두 서비스를 처리한다.",
   "difficulty": 1
  },
  {
   "id": "gw2-u04-c01-q5",
   "conceptId": "gw2-u04-c01",
   "type": "mc",
   "stem": "데이터베이스 이중화와 클러스터에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "Eager 기법은 트랜잭션 수행 중 변경 내용을 이중화된 모든 데이터베이스에 즉시 반영한다.",
    "활동-활동 구성은 두 데이터베이스가 모두 서비스를 처리하므로 처리율이 높지만 구성과 설정이 복잡하다.",
    "고가용성 클러스터는 한 서버에 장애가 나면 다른 서버가 작업을 이어받는다.",
    "활동-대기 구성은 두 데이터베이스가 항상 동시에 서비스를 처리하므로 장애가 나도 인계 과정이 필요 없다."
   ],
   "answer": 3,
   "explanation": "활동-대기 구성은 평소에 한 데이터베이스만 서비스하고 다른 쪽은 대기하다가 장애가 나면 서비스를 이어받는다. 두 데이터베이스가 동시에 서비스하는 것은 활동-활동 구성이다. 나머지 설명은 옳다.",
   "difficulty": 2
  },
  {
   "id": "gw2-u04-c02-q1",
   "conceptId": "gw2-u04-c02",
   "type": "mc",
   "stem": "분산 데이터베이스에서 사용자가 데이터가 실제로 어느 사이트에 저장되어 있는지 알 필요 없이 논리적인 이름만으로 접근할 수 있게 하는 성질은?",
   "choices": [
    "중복 투명성",
    "위치 투명성",
    "병행 투명성",
    "장애 투명성"
   ],
   "answer": 1,
   "explanation": "저장 위치를 몰라도 접근할 수 있게 하는 것은 위치 투명성이다. 중복 투명성은 데이터가 여러 사이트에 중복 저장된 사실을 몰라도 되게 하는 것, 병행 투명성은 동시 트랜잭션 결과의 일관성, 장애 투명성은 장애 시에도 트랜잭션을 정확히 처리하는 성질이다.",
   "difficulty": 1
  },
  {
   "id": "gw2-u04-c02-q2",
   "conceptId": "gw2-u04-c02",
   "type": "mc",
   "stem": "분산 데이터베이스에서 여러 사용자의 트랜잭션이 동시에 수행되어도 결과의 일관성이 유지되도록 하는 투명성은?",
   "choices": [
    "위치 투명성",
    "장애 투명성",
    "병행 투명성",
    "분할 투명성"
   ],
   "answer": 2,
   "explanation": "다수의 트랜잭션이 동시에 실행되어도 결과의 일관성을 유지하는 것은 병행 투명성이다. 장애 투명성은 사이트나 통신망 장애가 있어도 트랜잭션의 원자성을 유지하는 것이고, 분할 투명성은 나뉘어 저장된 테이블을 하나처럼 쓰게 하는 것이다.",
   "difficulty": 1
  },
  {
   "id": "gw2-u04-c02-q3",
   "conceptId": "gw2-u04-c02",
   "type": "mc",
   "stem": "분산 데이터베이스의 장단점에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "지역 자치성이 높고 시스템을 점진적으로 확장할 수 있다.",
    "한 사이트에 장애가 나도 전체 시스템이 멈추지 않아 신뢰성과 가용성이 높다.",
    "중앙 집중식 데이터베이스보다 설계와 관리가 단순하고 소프트웨어 개발 비용이 적게 든다.",
    "데이터를 사용하는 곳 가까이에 두어 응답 속도를 높이고 통신 비용을 줄일 수 있다."
   ],
   "answer": 2,
   "explanation": "분산 데이터베이스는 데이터가 여러 사이트에 흩어져 있어 설계와 관리가 복잡하고 소프트웨어 개발 비용과 처리 비용이 늘어나는 것이 단점이다. 지역 자치성과 점진적 확장, 신뢰성·가용성, 빠른 응답과 통신 비용 절감은 장점이다.",
   "difficulty": 1
  },
  {
   "id": "gw2-u04-c02-q4",
   "conceptId": "gw2-u04-c02",
   "type": "mc",
   "stem": "CAP 이론을 구성하는 세 가지 속성에 해당하지 않는 것은?",
   "choices": [
    "일관성(Consistency)",
    "가용성(Availability)",
    "분할 내성(Partition tolerance)",
    "내구성(Durability)"
   ],
   "answer": 3,
   "explanation": "CAP 이론의 세 속성은 일관성(Consistency), 가용성(Availability), 분할 내성(Partition tolerance)이다. 내구성(Durability)은 트랜잭션의 ACID 특성 중 하나로 CAP와는 관계가 없다.",
   "difficulty": 1
  },
  {
   "id": "gw2-u04-c02-q5",
   "conceptId": "gw2-u04-c02",
   "type": "mc",
   "stem": "CAP 이론에 대한 설명으로 옳은 것은?",
   "choices": [
    "네트워크 분할이 발생하면 일관성과 가용성 중 하나를 선택해야 한다.",
    "분산 시스템은 일관성, 가용성, 분할 내성을 언제나 동시에 모두 보장할 수 있다.",
    "E. F. Codd가 관계 데이터 모델과 함께 제안한 이론이다.",
    "가용성이란 어느 노드에 물어도 가장 최근에 쓴 같은 데이터를 보는 성질이다."
   ],
   "answer": 0,
   "explanation": "CAP 이론은 세 속성을 동시에 모두 보장할 수 없으며, 네트워크 분할이 생기면 일관성과 가용성 중 하나를 선택해야 한다는 이론이다. 에릭 브루어가 2000년에 발표했고, 어느 노드에서나 최신의 같은 데이터를 보는 성질은 가용성이 아니라 일관성이다.",
   "difficulty": 2
  },
  {
   "id": "gw2-u04-c02-q6",
   "conceptId": "gw2-u04-c02",
   "type": "mc",
   "stem": "본사의 고객 테이블을 지역별로 행 단위로 나누어 각 지사 사이트에 저장하는 분산 설계 방식은?",
   "choices": [
    "수직 분할",
    "광역 복제",
    "부분 복제",
    "수평 분할"
   ],
   "answer": 3,
   "explanation": "테이블을 행 단위로 나누어 여러 사이트에 두는 것은 수평 분할이다. 수직 분할은 칼럼 단위로 나누는 방식이고, 광역 복제는 데이터 전체를, 부분 복제는 일부를 다른 사이트에 복사해 두는 할당 방식이다.",
   "difficulty": 1
  }
 ]
}
);
