window.BB_CONTENT.push(
{
 "file": "sq2-c",
 "concepts": [
  {
   "id": "sq2-u02-c12",
   "summary": "같은 테이블 안에 상위·하위 데이터가 함께 있는 계층형 데이터를 START WITH ~ CONNECT BY로 펼쳐 조회하는 Oracle 문법이다. 전개 방향(PRIOR 위치), LEVEL과 가상 칼럼, WHERE 절 적용 시점을 묻는 결과 계산 문제가 자주 나온다.",
   "body": "## 계층형 질의란\n계층형 데이터는 한 테이블 안에 상위 데이터와 하위 데이터가 함께 저장된 구조다. 사원 테이블의 `상사` 칼럼이 같은 테이블의 `사번`을 참조하는 경우가 대표적이다(자기 참조 관계). 이런 데이터를 계층 순서대로 펼쳐 조회하는 것이 **계층형 질의(Hierarchical Query)**이며, Oracle은 `START WITH ~ CONNECT BY` 절을, SQL Server는 재귀 CTE를 쓴다.\n\n예제 테이블 (사번이 PK, 상사가 같은 테이블의 사번을 가리키는 FK)\n\n| 사번 | 이름 | 상사 |\n|---|---|---|\n| 100 | A | NULL |\n| 110 | B | 100 |\n| 120 | C | 100 |\n| 111 | D | 110 |\n\n```\nSELECT LEVEL, 사번, 이름, 상사\nFROM 사원\nSTART WITH 상사 IS NULL          -- 루트(시작) 행\nCONNECT BY PRIOR 사번 = 상사      -- 부모와 자식을 잇는 조건\nORDER SIBLINGS BY 사번;           -- 같은 부모를 둔 형제끼리 정렬\n```\n\n| LEVEL | 사번 | 이름 | 상사 |\n|---|---|---|---|\n| 1 | 100 | A | NULL |\n| 2 | 110 | B | 100 |\n| 3 | 111 | D | 110 |\n| 2 | 120 | C | 100 |\n\n결과는 부모 바로 아래에 그 자식들이 이어지는 순서(깊이 우선)로 나온다. B 다음에 C가 아니라 B의 자식 D가 먼저 나오는 점에 주의한다.\n\n## PRIOR와 전개 방향\n`PRIOR`는 **직전에 읽은 행(부모 쪽)**의 칼럼을 가리킨다.\n\n| 조건 | 뜻 | 방향 |\n|---|---|---|\n| `CONNECT BY PRIOR 사번 = 상사` | 방금 읽은 행의 사번을 상사로 가진 행(부하)을 다음에 읽는다 | 순방향: 위에서 아래로 |\n| `CONNECT BY PRIOR 상사 = 사번` | 방금 읽은 행의 상사 번호를 사번으로 가진 행(상사)을 다음에 읽는다 | 역방향: 아래에서 위로 |\n\n`PRIOR`는 `=` 양쪽 어디에 붙어도 된다. `CONNECT BY 상사 = PRIOR 사번`은 `CONNECT BY PRIOR 사번 = 상사`와 같다. 역방향 예: `START WITH 이름 = 'D' CONNECT BY PRIOR 상사 = 사번`의 결과는 D(LEVEL 1), B(2), A(3)이다.\n\n```fig PRIOR 의 위치에 따른 전개 방향: 순방향은 루트에서 깊이 우선으로 내려가고, 역방향은 D 에서 상사를 따라 올라간다 (①②… 는 출력 순서)\n<svg viewBox=\"0 0 400 262\">\n  <text class=\"t-b\" x=\"100\" y=\"12\">순방향 (위 → 아래)</text>\n  <text class=\"t-sm t-pencil\" x=\"100\" y=\"30\">START WITH 상사 IS NULL</text>\n  <text class=\"t-sm t-pencil\" x=\"100\" y=\"46\">CONNECT BY PRIOR 사번 = 상사</text>\n  <text class=\"t-b\" x=\"300\" y=\"12\">역방향 (아래 → 위)</text>\n  <text class=\"t-sm t-pencil\" x=\"300\" y=\"30\">START WITH 이름 = 'D'</text>\n  <text class=\"t-sm t-pencil\" x=\"300\" y=\"46\">CONNECT BY PRIOR 상사 = 사번</text>\n  <line class=\"s-rule\" x1=\"200\" y1=\"4\" x2=\"200\" y2=\"258\"/>\n  <text class=\"t-l t-sm t-pencil\" x=\"6\" y=\"66\">LEVEL</text>\n  <text class=\"t-sm t-b\" x=\"20\" y=\"84\">1</text>\n  <text class=\"t-sm t-b\" x=\"20\" y=\"140\">2</text>\n  <text class=\"t-sm t-b\" x=\"20\" y=\"196\">3</text>\n  <line class=\"s-blue\" x1=\"104\" y1=\"97\" x2=\"76\" y2=\"126\" marker-end=\"url(#bb-ar-b)\"/>\n  <line class=\"s-blue\" x1=\"116\" y1=\"97\" x2=\"144\" y2=\"126\" marker-end=\"url(#bb-ar-b)\"/>\n  <line class=\"s-blue\" x1=\"70\" y1=\"153\" x2=\"70\" y2=\"182\" marker-end=\"url(#bb-ar-b)\"/>\n  <rect class=\"f-soft\" x=\"82\" y=\"71\" width=\"56\" height=\"26\"/><text x=\"110\" y=\"84\">A 100</text>\n  <rect class=\"f-soft\" x=\"42\" y=\"127\" width=\"56\" height=\"26\"/><text x=\"70\" y=\"140\">B 110</text>\n  <rect class=\"f-soft\" x=\"122\" y=\"127\" width=\"56\" height=\"26\"/><text x=\"150\" y=\"140\">C 120</text>\n  <rect class=\"f-soft\" x=\"42\" y=\"183\" width=\"56\" height=\"26\"/><text x=\"70\" y=\"196\">D 111</text>\n  <text class=\"t-l t-blue t-b\" x=\"142\" y=\"84\">①</text>\n  <text class=\"t-l t-blue t-b\" x=\"102\" y=\"140\">②</text>\n  <text class=\"t-l t-blue t-b\" x=\"182\" y=\"140\">④</text>\n  <text class=\"t-l t-blue t-b\" x=\"102\" y=\"196\">③</text>\n  <text class=\"t-sm\" x=\"100\" y=\"230\">출력: A → B → D → C</text>\n  <text class=\"t-sm t-pencil\" x=\"100\" y=\"248\">(형제는 ORDER SIBLINGS BY 사번)</text>\n  <text class=\"t-r t-sm t-pencil\" x=\"394\" y=\"66\">LEVEL</text>\n  <text class=\"t-sm t-b\" x=\"384\" y=\"84\">3</text>\n  <text class=\"t-sm t-b\" x=\"384\" y=\"140\">2</text>\n  <text class=\"t-sm t-b\" x=\"384\" y=\"196\">1</text>\n  <line class=\"s-pencil dash\" x1=\"316\" y1=\"97\" x2=\"342\" y2=\"127\"/>\n  <line class=\"s-blue\" x1=\"250\" y1=\"183\" x2=\"250\" y2=\"154\" marker-end=\"url(#bb-ar-b)\"/>\n  <line class=\"s-blue\" x1=\"256\" y1=\"127\" x2=\"284\" y2=\"98\" marker-end=\"url(#bb-ar-b)\"/>\n  <rect class=\"f-soft\" x=\"262\" y=\"71\" width=\"56\" height=\"26\"/><text x=\"290\" y=\"84\">A 100</text>\n  <rect class=\"f-soft\" x=\"222\" y=\"127\" width=\"56\" height=\"26\"/><text x=\"250\" y=\"140\">B 110</text>\n  <rect class=\"s-pencil dash\" x=\"302\" y=\"127\" width=\"56\" height=\"26\"/><text class=\"t-pencil\" x=\"330\" y=\"140\">C 120</text>\n  <rect class=\"f-soft\" x=\"222\" y=\"183\" width=\"56\" height=\"26\"/><text x=\"250\" y=\"196\">D 111</text>\n  <text class=\"t-l t-blue t-b\" x=\"322\" y=\"84\">③</text>\n  <text class=\"t-l t-blue t-b\" x=\"282\" y=\"140\">②</text>\n  <text class=\"t-l t-blue t-b\" x=\"282\" y=\"196\">①</text>\n  <text class=\"t-sm\" x=\"300\" y=\"230\">출력: D → B → A</text>\n</svg>\n```\n\n```sim hier\n{}\n```\n\n> 암기: PRIOR 자식쪽 키(PK) = 부모쪽 키(FK)이면 순방향, PRIOR FK = PK이면 역방향.\n\n## 가상 칼럼과 함수\n\n| 이름 | 결과 |\n|---|---|\n| `LEVEL` | 루트 행 1, 그 자식 2, 손자 3 ... |\n| `CONNECT_BY_ISLEAF` | 자식이 없는 리프(leaf) 행이면 1, 아니면 0 (예제에서 D와 C가 1) |\n| `CONNECT_BY_ROOT 칼럼` | 현재 행이 속한 계층의 루트 행 값 (함수가 아니라 단항 연산자) |\n| `SYS_CONNECT_BY_PATH(칼럼, 구분자)` | 루트부터 현재 행까지의 값을 구분자로 이은 경로. D 행은 `/A/B/D` (맨 앞에도 구분자가 붙는다) |\n| `CONNECT_BY_ISCYCLE` | NOCYCLE과 함께 쓴다. 현재 행의 자식이 동시에 조상이면 1, 아니면 0 |\n\n## 정렬, 순환, WHERE 절\n- 계층형 질의에 일반 `ORDER BY`를 쓰면 계층 순서가 깨진다. 계층을 유지한 채 형제끼리만 정렬하려면 `ORDER SIBLINGS BY`를 쓴다.\n- 데이터에 순환(어떤 행이 자기 조상의 부모가 되는 구조)이 있으면 오류(ORA-01436)가 난다. `CONNECT BY NOCYCLE PRIOR ...`처럼 NOCYCLE을 쓰면 순환이 있어도 결과를 반환한다.\n- 처리 순서: 조인(있다면) → START WITH·CONNECT BY로 계층 전개 → 나머지 WHERE 조건. WHERE 조건은 전개가 끝난 뒤 **행마다 따로** 적용되므로 어떤 행을 걸러도 그 자식은 남는다. 반면 CONNECT BY에 조건을 더하면 그 행이 연결되지 않아 아래 가지 전체가 빠진다.\n\n| 조건 위치 (예제 테이블) | 결과 |\n|---|---|\n| `WHERE 이름 <> 'B'` | A, D, C (B만 빠짐, 3행) |\n| `CONNECT BY PRIOR 사번 = 상사 AND 이름 <> 'B'` | A, C (B와 그 아래 D까지 빠짐, 2행) |\n\n## SQL Server: 재귀 CTE\nSQL Server에는 CONNECT BY가 없고 WITH 절의 재귀 CTE(공통 테이블 식)를 쓴다.\n\n```\nWITH 조직 (사번, 이름, 상사, LVL) AS (\n    SELECT 사번, 이름, 상사, 1\n    FROM 사원 WHERE 상사 IS NULL                 -- 앵커 멤버\n    UNION ALL\n    SELECT E.사번, E.이름, E.상사, O.LVL + 1\n    FROM 사원 E JOIN 조직 O ON E.상사 = O.사번      -- 재귀 멤버\n)\nSELECT * FROM 조직;\n```\n\n- 앵커 멤버가 먼저 실행되고, 재귀 멤버가 직전 결과를 받아 더 이상 행이 나오지 않을 때까지 반복된다.\n- 앵커 멤버와 재귀 멤버 사이에는 `UNION ALL`만 쓸 수 있다.\n- 재귀 횟수 제한(MAXRECURSION)의 서버 기본값은 100이다. LEVEL 같은 가상 칼럼이 없으므로 단계 값은 직접 계산한다.",
   "keyPoints": [
    "START WITH는 루트 행, CONNECT BY는 부모와 자식을 잇는 조건을 지정한다",
    "CONNECT BY PRIOR 자식키(PK) = 부모키(FK)는 순방향(위→아래), PRIOR FK = PK는 역방향(아래→위) 전개다",
    "LEVEL은 루트가 1, CONNECT_BY_ISLEAF는 리프면 1, SYS_CONNECT_BY_PATH는 루트부터의 경로(/A/B/D), CONNECT_BY_ROOT는 루트 행의 값",
    "ORDER SIBLINGS BY는 계층을 유지한 채 형제끼리만 정렬한다. 일반 ORDER BY는 계층 순서를 깨뜨린다",
    "WHERE 조건은 계층 전개 후 행마다 적용되어 하위 행이 남고, CONNECT BY에 넣은 조건은 그 가지 전체를 잘라낸다",
    "SQL Server는 앵커 멤버와 재귀 멤버를 UNION ALL로 잇는 재귀 CTE를 쓴다 (MAXRECURSION 기본 100)"
   ],
   "sources": [
    {
     "title": "Oracle Database 19c SQL Language Reference - Hierarchical Queries",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Hierarchical-Queries.html"
    },
    {
     "title": "Oracle Database 19c SQL Language Reference - Hierarchical Query Pseudocolumns",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Hierarchical-Query-Pseudocolumns.html"
    },
    {
     "title": "Microsoft Learn - WITH common_table_expression (Transact-SQL)",
     "url": "https://learn.microsoft.com/en-us/sql/t-sql/queries/with-common-table-expression-transact-sql"
    }
   ]
  },
  {
   "id": "sq2-u02-c13",
   "summary": "한 테이블을 서로 다른 별칭으로 두 번 이상 사용해 자기 자신과 조인하는 기법이다. 사원-관리자 구조에서 조인 조건의 방향, 최상위 행이 빠지는 이유, 결과 행 수를 묻는 문제가 나온다.",
   "body": "## 셀프 조인이란\n**셀프 조인(Self Join)**은 한 테이블을 자기 자신과 조인하는 것이다. 같은 테이블을 FROM 절에 두 번 쓰고 **서로 다른 테이블 별칭(ALIAS)**을 붙여 마치 두 개의 테이블처럼 다룬다. 별칭이 없으면 칼럼이 어느 쪽 테이블의 것인지 구분할 수 없으므로 별칭은 반드시 필요하다.\n\n가장 흔한 예는 사원 테이블의 `상사` 칼럼이 같은 테이블의 `사번`을 가리키는 사원-관리자 구조다.\n\n| 사번 | 이름 | 상사 |\n|---|---|---|\n| 100 | A | NULL |\n| 110 | B | 100 |\n| 120 | C | 100 |\n| 111 | D | 110 |\n\n```\nSELECT E.이름 AS 사원, M.이름 AS 관리자\nFROM 사원 E, 사원 M          -- E: 사원 역할, M: 관리자 역할\nWHERE E.상사 = M.사번;        -- 사원의 상사 번호 = 관리자의 사번\n```\n\n| 사원 | 관리자 |\n|---|---|\n| B | A |\n| C | A |\n| D | B |\n\nA는 상사가 NULL이라 조인 조건을 만족하는 M 행이 없으므로 결과에서 빠진다. ANSI 문법으로는 `FROM 사원 E INNER JOIN 사원 M ON E.상사 = M.사번`이다.\n\n```fig 셀프 조인: 같은 사원 테이블을 E(사원 역할)와 M(관리자 역할)로 두 번 읽어 E.상사와 M.사번이 같은 행끼리 잇는다\n<svg viewBox=\"0 0 400 214\">\n  <text class=\"t-b\" x=\"80\" y=\"14\">사원 E</text>\n  <text class=\"t-sm t-pencil\" x=\"80\" y=\"31\">(사원 역할)</text>\n  <text class=\"t-b\" x=\"320\" y=\"14\">사원 M</text>\n  <text class=\"t-sm t-pencil\" x=\"320\" y=\"31\">(관리자 역할)</text>\n  <text class=\"t-sm t-blue t-b\" x=\"200\" y=\"31\">E.상사 = M.사번</text>\n  <rect class=\"f-soft\" x=\"10\" y=\"40\" width=\"50\" height=\"24\"/><text x=\"35\" y=\"52\">사번</text>\n  <rect class=\"f-soft\" x=\"60\" y=\"40\" width=\"40\" height=\"24\"/><text x=\"80\" y=\"52\">이름</text>\n  <rect class=\"f-blue\" x=\"100\" y=\"40\" width=\"50\" height=\"24\"/><text x=\"125\" y=\"52\">상사</text>\n  <rect x=\"10\" y=\"64\" width=\"50\" height=\"26\"/><text x=\"35\" y=\"77\">100</text>\n  <rect x=\"60\" y=\"64\" width=\"40\" height=\"26\"/><text x=\"80\" y=\"77\">A</text>\n  <rect class=\"f-blue\" x=\"100\" y=\"64\" width=\"50\" height=\"26\"/><text class=\"t-sm t-pencil\" x=\"125\" y=\"77\">NULL</text>\n  <rect x=\"10\" y=\"90\" width=\"50\" height=\"26\"/><text x=\"35\" y=\"103\">110</text>\n  <rect x=\"60\" y=\"90\" width=\"40\" height=\"26\"/><text x=\"80\" y=\"103\">B</text>\n  <rect class=\"f-blue\" x=\"100\" y=\"90\" width=\"50\" height=\"26\"/><text x=\"125\" y=\"103\">100</text>\n  <rect x=\"10\" y=\"116\" width=\"50\" height=\"26\"/><text x=\"35\" y=\"129\">120</text>\n  <rect x=\"60\" y=\"116\" width=\"40\" height=\"26\"/><text x=\"80\" y=\"129\">C</text>\n  <rect class=\"f-blue\" x=\"100\" y=\"116\" width=\"50\" height=\"26\"/><text x=\"125\" y=\"129\">100</text>\n  <rect x=\"10\" y=\"142\" width=\"50\" height=\"26\"/><text x=\"35\" y=\"155\">111</text>\n  <rect x=\"60\" y=\"142\" width=\"40\" height=\"26\"/><text x=\"80\" y=\"155\">D</text>\n  <rect class=\"f-blue\" x=\"100\" y=\"142\" width=\"50\" height=\"26\"/><text x=\"125\" y=\"155\">110</text>\n  <rect class=\"f-blue\" x=\"250\" y=\"40\" width=\"50\" height=\"24\"/><text x=\"275\" y=\"52\">사번</text>\n  <rect class=\"f-soft\" x=\"300\" y=\"40\" width=\"40\" height=\"24\"/><text x=\"320\" y=\"52\">이름</text>\n  <rect class=\"f-soft\" x=\"340\" y=\"40\" width=\"50\" height=\"24\"/><text x=\"365\" y=\"52\">상사</text>\n  <rect class=\"f-blue\" x=\"250\" y=\"64\" width=\"50\" height=\"26\"/><text x=\"275\" y=\"77\">100</text>\n  <rect x=\"300\" y=\"64\" width=\"40\" height=\"26\"/><text x=\"320\" y=\"77\">A</text>\n  <rect x=\"340\" y=\"64\" width=\"50\" height=\"26\"/><text class=\"t-sm t-pencil\" x=\"365\" y=\"77\">NULL</text>\n  <rect class=\"f-blue\" x=\"250\" y=\"90\" width=\"50\" height=\"26\"/><text x=\"275\" y=\"103\">110</text>\n  <rect x=\"300\" y=\"90\" width=\"40\" height=\"26\"/><text x=\"320\" y=\"103\">B</text>\n  <rect x=\"340\" y=\"90\" width=\"50\" height=\"26\"/><text x=\"365\" y=\"103\">100</text>\n  <rect class=\"f-blue\" x=\"250\" y=\"116\" width=\"50\" height=\"26\"/><text x=\"275\" y=\"129\">120</text>\n  <rect x=\"300\" y=\"116\" width=\"40\" height=\"26\"/><text x=\"320\" y=\"129\">C</text>\n  <rect x=\"340\" y=\"116\" width=\"50\" height=\"26\"/><text x=\"365\" y=\"129\">100</text>\n  <rect class=\"f-blue\" x=\"250\" y=\"142\" width=\"50\" height=\"26\"/><text x=\"275\" y=\"155\">111</text>\n  <rect x=\"300\" y=\"142\" width=\"40\" height=\"26\"/><text x=\"320\" y=\"155\">D</text>\n  <rect x=\"340\" y=\"142\" width=\"50\" height=\"26\"/><text x=\"365\" y=\"155\">110</text>\n  <line class=\"s-blue\" x1=\"150\" y1=\"103\" x2=\"249\" y2=\"73\" marker-end=\"url(#bb-ar-b)\"/>\n  <line class=\"s-blue\" x1=\"150\" y1=\"129\" x2=\"249\" y2=\"81\" marker-end=\"url(#bb-ar-b)\"/>\n  <line class=\"s-blue\" x1=\"150\" y1=\"155\" x2=\"249\" y2=\"103\" marker-end=\"url(#bb-ar-b)\"/>\n  <text class=\"t-sm t-pencil\" x=\"200\" y=\"184\">A 는 상사가 NULL 이라 짝이 없어 결과에서 빠진다</text>\n  <text class=\"t-sm t-b\" x=\"200\" y=\"203\">결과 (사원, 관리자): (B, A) (C, A) (D, B)</text>\n</svg>\n```\n\n## 조인 조건의 방향\n어느 별칭이 어떤 역할인지는 조인 조건이 정한다.\n\n| 조건 | E의 역할 | M의 역할 |\n|---|---|---|\n| `E.상사 = M.사번` | 부하(사원) | E의 관리자 |\n| `E.사번 = M.상사` | 관리자 | E의 부하 |\n\n같은 SELECT 목록이라도 조건의 방향이 바뀌면 칼럼의 의미가 뒤바뀐다. 문제에서 별칭과 조건을 반드시 함께 읽는다.\n\n## 최상위 행까지 포함: OUTER JOIN\n관리자가 없는 A도 결과에 넣으려면 사원 쪽(E)을 기준으로 OUTER JOIN 한다.\n\n```\nSELECT E.이름, M.이름 AS 관리자\nFROM 사원 E LEFT OUTER JOIN 사원 M ON E.상사 = M.사번;\n-- Oracle 전용 표기: WHERE E.상사 = M.사번(+)\n```\n\n결과는 4행이고 A의 관리자는 NULL이다.\n\n## 여러 단계 연결\n관리자의 관리자(차상위자)까지 보려면 같은 테이블을 세 번 쓴다.\n\n```\nSELECT E.이름, M.이름 AS 관리자, MM.이름 AS 차상위\nFROM 사원 E, 사원 M, 사원 MM\nWHERE E.상사 = M.사번\n  AND M.상사 = MM.사번;\n```\n\n결과는 (D, B, A) 1행이다. B와 C는 관리자 A의 상사가 NULL이라 두 번째 조건에서 빠진다.\n\n## 같은 테이블의 행끼리 비교\n셀프 조인은 계층 구조가 아니어도 같은 테이블의 행끼리 비교할 때 쓴다. 예를 들어 `WHERE A.부서 = B.부서 AND A.급여 < B.급여`로 같은 부서에서 자기보다 급여가 많은 사원을 짝지을 수 있다.\n\n## 계층형 질의와 비교\n\n| 구분 | 셀프 조인 | 계층형 질의 |\n|---|---|---|\n| 문법 | 같은 테이블에 별칭 2개 이상, 일반 조인 조건 | START WITH ~ CONNECT BY (Oracle), 재귀 CTE (SQL Server) |\n| 단계 | 조인한 횟수만큼 정해진 단계만 연결 | 단계 수를 몰라도 끝까지 전개 |\n| 결과 모양 | 사원과 관리자 정보가 한 행에 옆으로 나란히 | 계층의 각 행이 한 행씩 세로로, LEVEL 등 제공 |\n\n> 암기: 셀프 조인 = 별칭 필수, 조건 방향이 역할을 정한다, 관리자가 NULL인 행은 INNER JOIN에서 빠진다.",
   "keyPoints": [
    "셀프 조인은 같은 테이블을 FROM 절에 두 번 이상 쓰고 서로 다른 별칭으로 구분한다",
    "E.상사 = M.사번이면 E가 부하, M이 관리자이고, E.사번 = M.상사이면 역할이 반대가 된다",
    "상사가 NULL인 최상위 행은 INNER 셀프 조인 결과에서 빠지며, 포함하려면 OUTER JOIN을 쓴다",
    "관리자의 관리자를 보려면 같은 테이블을 세 번 조인한다 (조인한 횟수만큼의 단계만 연결)",
    "단계 수를 모르는 전체 계층 전개는 계층형 질의가 적합하다"
   ],
   "sources": [
    {
     "title": "Oracle Database 19c SQL Language Reference - Joins (Self Joins)",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Joins.html"
    },
    {
     "title": "Microsoft Learn - FROM clause plus JOIN (Transact-SQL)",
     "url": "https://learn.microsoft.com/en-us/sql/t-sql/queries/from-transact-sql"
    }
   ]
  },
  {
   "id": "sq2-u02-c14",
   "summary": "PIVOT은 행으로 흩어진 값을 열로 돌려 교차표를 만들고, UNPIVOT은 반대로 열을 행으로 바꾼다. PIVOT의 암묵적 GROUP BY 기준, 결과 칼럼 이름, UNPIVOT의 NULL 처리가 주로 출제된다.",
   "body": "## PIVOT: 행을 열로\nPIVOT 절은 한 칼럼의 값들을 결과의 열 제목으로 돌리면서 집계한다. 예를 들어 월별 매출 행을 월마다 한 칸씩인 교차표로 바꾼다.\n\n예제 테이블 매출\n\n| 매장 | 월 | 금액 |\n|---|---|---|\n| A | 1월 | 10 |\n| A | 2월 | 20 |\n| B | 1월 | 30 |\n| B | 1월 | 5 |\n\n```\nSELECT *\nFROM (SELECT 매장, 월, 금액 FROM 매출)            -- 필요한 칼럼만 고른 인라인 뷰\nPIVOT (SUM(금액) FOR 월 IN ('1월' AS M1, '2월' AS M2));\n```\n\n| 매장 | M1 | M2 |\n|---|---|---|\n| A | 10 | 20 |\n| B | 35 | NULL |\n\n| 구성 요소 | 역할 |\n|---|---|\n| 집계 함수 `SUM(금액)` | 새 칸에 들어갈 값을 계산한다 |\n| `FOR 월` | 값이 열 제목으로 바뀔 칼럼 |\n| `IN ('1월' AS M1, ...)` | 열로 만들 값의 목록. 목록에 없는 값은 결과에 나오지 않는다 |\n\n해당하는 데이터가 없는 칸(B의 2월)은 NULL이다.\n\n```fig PIVOT: 월 값이 열 제목(M1, M2)이 되고, PIVOT 절에 없는 매장이 그룹 기준이 되어 금액을 SUM 한다\n<svg viewBox=\"0 0 400 250\">\n  <text class=\"t-b\" x=\"83\" y=\"16\">매출</text>\n  <rect class=\"f-soft\" x=\"10\" y=\"30\" width=\"46\" height=\"24\"/><text x=\"33\" y=\"42\">매장</text>\n  <rect class=\"f-soft\" x=\"56\" y=\"30\" width=\"50\" height=\"24\"/><text x=\"81\" y=\"42\">월</text>\n  <rect class=\"f-soft\" x=\"106\" y=\"30\" width=\"50\" height=\"24\"/><text x=\"131\" y=\"42\">금액</text>\n  <rect x=\"10\" y=\"54\" width=\"46\" height=\"24\"/><text x=\"33\" y=\"66\">A</text>\n  <rect class=\"f-blue\" x=\"56\" y=\"54\" width=\"50\" height=\"24\"/><text x=\"81\" y=\"66\">1월</text>\n  <rect x=\"106\" y=\"54\" width=\"50\" height=\"24\"/><text x=\"131\" y=\"66\">10</text>\n  <rect x=\"10\" y=\"78\" width=\"46\" height=\"24\"/><text x=\"33\" y=\"90\">A</text>\n  <rect class=\"f-blue\" x=\"56\" y=\"78\" width=\"50\" height=\"24\"/><text x=\"81\" y=\"90\">2월</text>\n  <rect x=\"106\" y=\"78\" width=\"50\" height=\"24\"/><text x=\"131\" y=\"90\">20</text>\n  <rect x=\"10\" y=\"102\" width=\"46\" height=\"24\"/><text x=\"33\" y=\"114\">B</text>\n  <rect class=\"f-blue\" x=\"56\" y=\"102\" width=\"50\" height=\"24\"/><text x=\"81\" y=\"114\">1월</text>\n  <rect class=\"f-hl\" x=\"106\" y=\"102\" width=\"50\" height=\"24\"/><text x=\"131\" y=\"114\">30</text>\n  <rect x=\"10\" y=\"126\" width=\"46\" height=\"24\"/><text x=\"33\" y=\"138\">B</text>\n  <rect class=\"f-blue\" x=\"56\" y=\"126\" width=\"50\" height=\"24\"/><text x=\"81\" y=\"138\">1월</text>\n  <rect class=\"f-hl\" x=\"106\" y=\"126\" width=\"50\" height=\"24\"/><text x=\"131\" y=\"138\">5</text>\n  <text class=\"t-sm t-b\" x=\"199\" y=\"82\">PIVOT</text>\n  <line x1=\"172\" y1=\"96\" x2=\"226\" y2=\"96\" marker-end=\"url(#bb-ar)\"/>\n  <text class=\"t-b\" x=\"313\" y=\"40\">결과</text>\n  <rect class=\"f-soft\" x=\"236\" y=\"54\" width=\"46\" height=\"24\"/><text x=\"259\" y=\"66\">매장</text>\n  <rect class=\"f-blue\" x=\"282\" y=\"54\" width=\"54\" height=\"24\"/><text x=\"309\" y=\"66\">M1</text>\n  <rect class=\"f-blue\" x=\"336\" y=\"54\" width=\"54\" height=\"24\"/><text x=\"363\" y=\"66\">M2</text>\n  <rect x=\"236\" y=\"78\" width=\"46\" height=\"24\"/><text x=\"259\" y=\"90\">A</text>\n  <rect x=\"282\" y=\"78\" width=\"54\" height=\"24\"/><text x=\"309\" y=\"90\">10</text>\n  <rect x=\"336\" y=\"78\" width=\"54\" height=\"24\"/><text x=\"363\" y=\"90\">20</text>\n  <rect x=\"236\" y=\"102\" width=\"46\" height=\"24\"/><text x=\"259\" y=\"114\">B</text>\n  <rect class=\"f-hl\" x=\"282\" y=\"102\" width=\"54\" height=\"24\"/><text x=\"309\" y=\"114\">35</text>\n  <rect x=\"336\" y=\"102\" width=\"54\" height=\"24\"/><text class=\"t-sm t-pencil\" x=\"363\" y=\"114\">NULL</text>\n  <rect class=\"f-blue\" x=\"10\" y=\"170\" width=\"12\" height=\"12\"/>\n  <text class=\"t-l t-sm\" x=\"30\" y=\"176\">FOR 월 IN ('1월' AS M1, '2월' AS M2) : 월 값 → 열 제목</text>\n  <rect class=\"f-hl\" x=\"10\" y=\"192\" width=\"12\" height=\"12\"/>\n  <text class=\"t-l t-sm\" x=\"30\" y=\"198\">SUM(금액) : B 의 1월 30 + 5 = 35</text>\n  <text class=\"t-l t-sm\" x=\"30\" y=\"220\">매장 : PIVOT 절에 없는 칼럼 → 그룹 기준</text>\n  <text class=\"t-l t-sm\" x=\"30\" y=\"240\">B 의 2월 : 데이터 없음 → NULL</text>\n</svg>\n```\n\n## 암묵적 GROUP BY\nPIVOT 절에는 GROUP BY를 쓰지 않는다. 대신 **PIVOT 절에서 언급하지 않은 나머지 칼럼 전부**가 자동으로 그룹 기준이 된다. 위 예에서는 매장이 그룹 기준이다. 원본 테이블에 다른 칼럼(예: 주문번호)이 더 있는데 테이블을 그대로 PIVOT하면 그 칼럼까지 그룹 기준이 되어 행이 잘게 쪼개진다. 그래서 보통 인라인 뷰로 필요한 칼럼만 골라 PIVOT한다.\n\nPIVOT은 다음 GROUP BY + CASE 문장과 결과가 같다.\n\n```\nSELECT 매장,\n       SUM(CASE WHEN 월 = '1월' THEN 금액 END) AS M1,\n       SUM(CASE WHEN 월 = '2월' THEN 금액 END) AS M2\nFROM 매출\nGROUP BY 매장;\n```\n\n## 결과 칼럼 이름 규칙\n\n| 작성 방법 | 생기는 칼럼 이름 |\n|---|---|\n| IN 값에 별칭 지정: `IN ('1월' AS M1)` | M1 |\n| IN 값에 별칭 없음 | IN 목록의 값 자체가 칼럼 이름 |\n| 집계 함수에도 별칭: `SUM(금액) AS S FOR 월 IN ('1월' AS M1)` | M1_S (IN 값 이름 + 밑줄 + 집계 별칭) |\n\n집계 함수를 여러 개 쓸 때는 적어도 하나를 뺀 나머지 모두에 별칭을 붙여야 한다.\n\n## UNPIVOT: 열을 행으로\nUNPIVOT 절은 여러 열을 하나의 열로 모아 행으로 펼친다.\n\n예제 테이블 월별매출\n\n| 매장 | M1 | M2 |\n|---|---|---|\n| A | 10 | 20 |\n| B | 35 | NULL |\n\n```\nSELECT *\nFROM 월별매출\nUNPIVOT (금액 FOR 월 IN (M1 AS '1월', M2 AS '2월'));\n```\n\n| 매장 | 월 | 금액 |\n|---|---|---|\n| A | 1월 | 10 |\n| A | 2월 | 20 |\n| B | 1월 | 35 |\n\n- `금액`: 원래 칸의 값이 들어갈 새 칼럼, `FOR 월`: 원래 열 이름(또는 AS로 준 값)이 들어갈 새 칼럼이다.\n- IN 목록의 칼럼들은 같은 데이터 타입 그룹(모두 숫자형, 모두 문자형 등)이어야 한다.\n- 기본값은 **EXCLUDE NULLS**로, 값이 NULL인 칸은 행으로 만들지 않는다. 그래서 B의 2월 행이 없다. `UNPIVOT INCLUDE NULLS (...)`로 쓰면 NULL 칸도 행으로 나와 4행이 된다.\n\n```fig UNPIVOT: 열 이름은 월 칼럼의 값으로, 칸의 값은 금액 칼럼으로 내려오며, NULL 칸은 기본(EXCLUDE NULLS)으로 행이 되지 않는다\n<svg viewBox=\"0 0 400 206\">\n  <text class=\"t-b\" x=\"85\" y=\"26\">월별매출</text>\n  <rect class=\"f-soft\" x=\"10\" y=\"40\" width=\"46\" height=\"24\"/><text x=\"33\" y=\"52\">매장</text>\n  <rect class=\"f-blue\" x=\"56\" y=\"40\" width=\"52\" height=\"24\"/><text x=\"82\" y=\"52\">M1</text>\n  <rect class=\"f-blue\" x=\"108\" y=\"40\" width=\"52\" height=\"24\"/><text x=\"134\" y=\"52\">M2</text>\n  <rect x=\"10\" y=\"64\" width=\"46\" height=\"24\"/><text x=\"33\" y=\"76\">A</text>\n  <rect class=\"f-mark\" x=\"56\" y=\"64\" width=\"52\" height=\"24\"/><text x=\"75\" y=\"76\">10</text><text class=\"t-sm t-blue\" x=\"98\" y=\"76\">①</text>\n  <rect class=\"f-mark\" x=\"108\" y=\"64\" width=\"52\" height=\"24\"/><text x=\"127\" y=\"76\">20</text><text class=\"t-sm t-blue\" x=\"150\" y=\"76\">②</text>\n  <rect x=\"10\" y=\"88\" width=\"46\" height=\"24\"/><text x=\"33\" y=\"100\">B</text>\n  <rect class=\"f-mark\" x=\"56\" y=\"88\" width=\"52\" height=\"24\"/><text x=\"75\" y=\"100\">35</text><text class=\"t-sm t-blue\" x=\"98\" y=\"100\">③</text>\n  <rect class=\"dash s-pencil\" x=\"108\" y=\"88\" width=\"52\" height=\"24\"/><text class=\"t-sm t-pencil\" x=\"128\" y=\"100\">NULL</text><text class=\"t-sm t-pencil\" x=\"151\" y=\"100\">×</text>\n  <text class=\"t-sm t-b\" x=\"197\" y=\"86\">UNPIVOT</text>\n  <line x1=\"168\" y1=\"100\" x2=\"224\" y2=\"100\" marker-end=\"url(#bb-ar)\"/>\n  <text class=\"t-b\" x=\"320\" y=\"14\">결과</text>\n  <rect class=\"f-soft\" x=\"250\" y=\"28\" width=\"40\" height=\"24\"/><text x=\"270\" y=\"40\">매장</text>\n  <rect class=\"f-soft\" x=\"290\" y=\"28\" width=\"50\" height=\"24\"/><text x=\"315\" y=\"40\">월</text>\n  <rect class=\"f-soft\" x=\"340\" y=\"28\" width=\"50\" height=\"24\"/><text x=\"365\" y=\"40\">금액</text>\n  <text class=\"t-sm t-blue\" x=\"238\" y=\"64\">①</text>\n  <rect x=\"250\" y=\"52\" width=\"40\" height=\"24\"/><text x=\"270\" y=\"64\">A</text>\n  <rect class=\"f-blue\" x=\"290\" y=\"52\" width=\"50\" height=\"24\"/><text x=\"315\" y=\"64\">1월</text>\n  <rect class=\"f-mark\" x=\"340\" y=\"52\" width=\"50\" height=\"24\"/><text x=\"365\" y=\"64\">10</text>\n  <text class=\"t-sm t-blue\" x=\"238\" y=\"88\">②</text>\n  <rect x=\"250\" y=\"76\" width=\"40\" height=\"24\"/><text x=\"270\" y=\"88\">A</text>\n  <rect class=\"f-blue\" x=\"290\" y=\"76\" width=\"50\" height=\"24\"/><text x=\"315\" y=\"88\">2월</text>\n  <rect class=\"f-mark\" x=\"340\" y=\"76\" width=\"50\" height=\"24\"/><text x=\"365\" y=\"88\">20</text>\n  <text class=\"t-sm t-blue\" x=\"238\" y=\"112\">③</text>\n  <rect x=\"250\" y=\"100\" width=\"40\" height=\"24\"/><text x=\"270\" y=\"112\">B</text>\n  <rect class=\"f-blue\" x=\"290\" y=\"100\" width=\"50\" height=\"24\"/><text x=\"315\" y=\"112\">1월</text>\n  <rect class=\"f-mark\" x=\"340\" y=\"100\" width=\"50\" height=\"24\"/><text x=\"365\" y=\"112\">35</text>\n  <rect class=\"f-blue\" x=\"10\" y=\"146\" width=\"12\" height=\"12\"/>\n  <text class=\"t-l t-sm\" x=\"30\" y=\"152\">열 이름 M1, M2 → 월 칼럼의 값 '1월', '2월'</text>\n  <rect class=\"f-mark\" x=\"10\" y=\"168\" width=\"12\" height=\"12\"/>\n  <text class=\"t-l t-sm\" x=\"30\" y=\"174\">칸의 값 → 금액 칼럼</text>\n  <text class=\"t-l t-sm t-pencil\" x=\"30\" y=\"196\">× NULL 칸은 행을 만들지 않는다 (기본 EXCLUDE NULLS)</text>\n</svg>\n```\n\n> 암기: PIVOT = 행→열, 언급 안 한 칼럼이 그룹 기준. UNPIVOT = 열→행, 기본은 NULL 제외.",
   "keyPoints": [
    "PIVOT은 행을 열로, UNPIVOT은 열을 행으로 바꾼다",
    "PIVOT (집계함수 FOR 칼럼 IN (값 목록)) 형식이며, IN 목록에 없는 값은 결과에 나오지 않는다",
    "PIVOT 절에서 언급하지 않은 나머지 칼럼 전부가 암묵적 GROUP BY 기준이 되므로 인라인 뷰로 칼럼을 골라 쓴다",
    "집계 함수에 별칭을 주면 결과 칼럼 이름은 'IN 값 이름_집계 별칭'이 된다",
    "UNPIVOT의 기본값은 EXCLUDE NULLS이며, INCLUDE NULLS를 쓰면 NULL 칸도 행으로 만든다"
   ],
   "sources": [
    {
     "title": "Oracle Database 19c SQL Language Reference - SELECT (pivot_clause, unpivot_clause)",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/SELECT.html"
    },
    {
     "title": "Oracle Database 19c Data Warehousing Guide - SQL for Analysis and Reporting (Pivoting Operations)",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/dwhsg/sql-analysis-reporting-data-warehouses.html"
    }
   ]
  },
  {
   "id": "sq2-u02-c15",
   "summary": "정규 표현식은 문자열 패턴을 기호로 표현한 식으로, Oracle은 REGEXP_LIKE·REGEXP_REPLACE·REGEXP_SUBSTR·REGEXP_INSTR·REGEXP_COUNT로 활용한다. 연산자의 뜻과 함수 인수(위치·몇 번째 일치)에 따른 결과값을 계산하는 문제가 나온다.",
   "body": "## 정규 표현식이란\n**정규 표현식(Regular Expression)**은 문자열의 패턴을 기호로 나타낸 식이다. LIKE의 `%`, `_`보다 정교하게 \"숫자 3자리로 끝나는 값\", \"영문 대문자 2자로 시작하는 값\" 같은 조건을 표현할 수 있다. Oracle의 정규 표현식은 POSIX 표준을 따르고, Perl 스타일 확장 일부도 지원한다.\n\n## 주요 연산자\n\n| 연산자 | 뜻 | 예 |\n|---|---|---|\n| `.` | 임의의 문자 1개 | `a.c` → abc, a1c |\n| `*` | 앞 문자가 0회 이상 | `ab*c` → ac, abc, abbc |\n| `+` | 앞 문자가 1회 이상 | `ab+c` → abc, abbc (ac는 불일치) |\n| `?` | 앞 문자가 0회 또는 1회 | `ab?c` → ac, abc |\n| `{m}` | 정확히 m회 | `a{3}` → aaa |\n| `{m,}` | m회 이상 | `a{2,}` → aa, aaa, ... |\n| `{m,n}` | m회 이상 n회 이하 | `[0-9]{2,4}` → 숫자 2~4자리 |\n| `^` | 문자열의 시작 | `^A` → A로 시작 |\n| `$` | 문자열의 끝 | `Z$` → Z로 끝 |\n| `[ ]` | 괄호 안 문자 중 하나 | `[abc]`, `[0-9]`, `[A-Z]` |\n| `[^ ]` | 괄호 안 문자를 제외한 하나 | `[^0-9]` → 숫자가 아닌 문자 |\n| `|` | 또는(OR) | `a|b` → a 또는 b |\n| `( )` | 묶음(하위 표현식) | `(ab)+` → ab, abab |\n| `\\n` | n번째 괄호와 같은 문자열(역참조, n은 1~9) | `(a)\\1` → aa |\n\n`^`는 대괄호 밖에서는 \"시작\", 대괄호 맨 앞에서는 \"부정\"이라는 점을 구분한다.\n\n문자 클래스도 쓸 수 있다. POSIX 클래스 `[[:digit:]]`(숫자), `[[:alpha:]]`(영문자), `[[:alnum:]]`(영문자와 숫자), `[[:space:]]`(공백)과 Perl 스타일 `\\d`(숫자), `\\D`(숫자 아님), `\\w`(영문자·숫자·밑줄), `\\s`(공백 문자)가 있다. `*?`, `+?`처럼 뒤에 `?`를 붙이면 가능한 한 짧게 일치하는 비탐욕(non-greedy) 방식이 된다.\n\n## 함수와 인수\n\n| 함수 | 형식 | 반환 |\n|---|---|---|\n| REGEXP_LIKE | `REGEXP_LIKE(원본, 패턴 [, 옵션])` | 조건(WHERE 절 등에서 참/거짓) |\n| REGEXP_REPLACE | `REGEXP_REPLACE(원본, 패턴 [, 바꿀문자 [, 시작위치 [, 몇번째 [, 옵션]]]])` | 바꾼 문자열 |\n| REGEXP_SUBSTR | `REGEXP_SUBSTR(원본, 패턴 [, 시작위치 [, 몇번째 [, 옵션 [, 하위표현식]]]])` | 일치한 부분 문자열 |\n| REGEXP_INSTR | `REGEXP_INSTR(원본, 패턴 [, 시작위치 [, 몇번째 [, 반환옵션 [, 옵션 [, 하위표현식]]]]])` | 일치 위치(없으면 0) |\n| REGEXP_COUNT | `REGEXP_COUNT(원본, 패턴 [, 시작위치 [, 옵션]])` | 일치 횟수(없으면 0) |\n\n- 시작위치 기본값은 1이다. REGEXP_SUBSTR·REGEXP_INSTR의 \"몇번째\" 기본값은 1(첫 번째 일치)이다.\n- REGEXP_REPLACE는 \"몇번째\"를 생략하거나 0을 주면 **일치하는 모든 부분**을 바꾸고, n을 주면 n번째 일치만 바꾼다.\n- REGEXP_INSTR의 반환옵션: 0(기본)은 일치 부분의 첫 글자 위치, 1은 일치 부분 바로 다음 글자 위치.\n- 하위표현식은 패턴의 몇 번째 괄호 부분을 대상으로 할지 정한다(0이면 전체).\n- 옵션(match_param): `'i'` 대소문자 구분 안 함, `'c'` 대소문자 구분, `'n'` `.`이 줄바꿈 문자와도 일치, `'m'` 여러 줄 모드(`^`, `$`가 각 줄의 시작·끝), `'x'` 패턴 안의 공백 무시.\n\n## 예시\n\n| 식 | 결과 |\n|---|---|\n| `REGEXP_SUBSTR('abc123def', '[0-9]+')` | '123' |\n| `REGEXP_REPLACE('010-1234-5678', '-', '')` | '01012345678' |\n| `REGEXP_REPLACE('aaa', 'a', 'b', 1, 2)` | 'aba' (두 번째 a만) |\n| `REGEXP_INSTR('hello', 'l')` | 3 |\n| `REGEXP_INSTR('hello', 'l', 1, 1, 1)` | 4 (일치한 l 다음 위치) |\n| `REGEXP_COUNT('hello', 'l')` | 2 |\n| `REGEXP_SUBSTR('2026-12-11', '(\\d+)-(\\d+)', 1, 1, 'c', 2)` | '12' (두 번째 괄호) |\n\n```\nSELECT 이름 FROM 회원\nWHERE REGEXP_LIKE(전화, '^010-[0-9]{4}-[0-9]{4}$');   -- 010-XXXX-XXXX 형식만\n```\n\n> 암기: `*` 0회 이상, `+` 1회 이상, `?` 0~1회. REPLACE는 기본이 전부 바꾸기, INSTR·COUNT는 없으면 0.",
   "keyPoints": [
    "`.` 임의의 1문자, `*` 0회 이상, `+` 1회 이상, `?` 0 또는 1회, `{m,n}` m~n회",
    "`^`는 대괄호 밖에서 문자열 시작, `[^...]`처럼 대괄호 맨 앞에서는 부정, `$`는 문자열 끝",
    "REGEXP_SUBSTR(원본, 패턴, 시작위치, 몇번째)는 n번째로 일치한 부분 문자열을 반환한다",
    "REGEXP_REPLACE는 몇번째를 생략하거나 0이면 모든 일치 부분을 바꾼다",
    "REGEXP_INSTR은 일치 위치(반환옵션 1이면 일치 다음 위치), REGEXP_COUNT는 일치 횟수를 반환하며 둘 다 없으면 0",
    "match_param: 'i' 대소문자 무시, 'c' 구분, 'n' 점이 줄바꿈과 일치, 'm' 여러 줄, 'x' 공백 무시"
   ],
   "sources": [
    {
     "title": "Oracle Database 19c SQL Language Reference - Oracle Regular Expression Support",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Oracle-Regular-Expression-Support.html"
    },
    {
     "title": "Oracle Database 19c SQL Language Reference - REGEXP_REPLACE",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/REGEXP_REPLACE.html"
    },
    {
     "title": "Oracle Database 19c SQL Language Reference - REGEXP_INSTR",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/REGEXP_INSTR.html"
    }
   ]
  },
  {
   "id": "sq2-u03-c01",
   "summary": "INSERT, UPDATE, DELETE로 테이블의 행을 입력·수정·삭제하는 방법과, 칼럼 목록 생략 규칙, 서브쿼리 INSERT, WHERE 절 생략 시 동작을 다룬다. 여러 DML을 차례로 실행한 뒤의 결과를 계산하는 문제가 많다.",
   "body": "## DML이란\n**DML(Data Manipulation Language, 데이터 조작어)**은 테이블의 행을 다루는 명령이다. INSERT(입력), UPDATE(수정), DELETE(삭제)와 SELECT, MERGE가 여기에 속한다. 테이블 구조는 바꾸지 않고 데이터만 바꾼다.\n\n## INSERT\n\n```\nINSERT INTO 고객 (ID, 이름) VALUES (1, '김');          -- 칼럼 목록 지정\nINSERT INTO 고객 VALUES (2, '이', '010-1111-2222');    -- 칼럼 목록 생략\n```\n\n| 방식 | 규칙 |\n|---|---|\n| 칼럼 목록 지정 | 목록에 적은 순서대로 값이 대응한다. 목록 순서는 테이블 정의 순서와 달라도 된다. 목록에 없는 칼럼에는 DEFAULT 값이, DEFAULT가 없으면 NULL이 들어간다. 빠진 칼럼이 NOT NULL인데 DEFAULT도 없으면 오류다 |\n| 칼럼 목록 생략 | 테이블의 **모든 칼럼**에 대해 정의된 순서대로 값을 줘야 한다. 값의 개수가 칼럼 수와 다르면 오류다 |\n\n- 문자와 날짜 값은 작은따옴표로 감싼다. 값을 비워 두려면 NULL을 쓴다.\n- 한 번의 INSERT ~ VALUES는 한 행을 입력한다.\n\n### 서브쿼리를 이용한 INSERT\n\n```\nINSERT INTO 고액주문 (번호, 금액)\nSELECT 번호, 금액 FROM 주문 WHERE 금액 >= 10000;\n```\n\nVALUES 절 대신 SELECT를 쓰며, SELECT 결과 행 전체가 한 번에 입력된다. SELECT 목록의 칼럼 수와 순서가 대상 칼럼과 맞아야 한다.\n\n## UPDATE\n\n```\nUPDATE 사원\nSET 급여 = 급여 * 1.1, 직급 = '과장'\nWHERE 사번 = 1001;\n```\n\n- SET 절에 여러 칼럼을 쉼표로 나열할 수 있고, 오른쪽에 자기 칼럼을 쓸 수 있다(`급여 = 급여 * 1.1`).\n- **WHERE 절을 생략하면 모든 행이 수정된다.** 오류가 나지 않으므로 주의한다.\n- 값 자리에 서브쿼리 결과를 쓸 수도 있다.\n\n## DELETE\n\n```\nDELETE FROM 사원 WHERE 부서 = 30;\n```\n\n- **WHERE 절을 생략하면 모든 행이 삭제된다.** 행만 지워질 뿐 테이블 구조는 남는다(구조까지 없애는 것은 DDL인 DROP TABLE).\n- DELETE는 행 단위로 지우므로 특정 칼럼 값만 지울 수 없다. 칼럼 값을 비우려면 `UPDATE ... SET 칼럼 = NULL`을 쓴다.\n\n## 실행 순서대로 결과 따라가기\n상품(코드, 가격)에 (P1, 100), (P2, 200)이 있을 때:\n\n| 실행 | 결과 |\n|---|---|\n| `UPDATE 상품 SET 가격 = 가격 * 2;` | WHERE가 없어 두 행 모두 수정: 200, 400 |\n| `DELETE FROM 상품 WHERE 가격 >= 300;` | P2(400) 삭제 |\n| `INSERT INTO 상품 VALUES ('P3', 50);` | 2행: (P1, 200), (P3, 50) |\n\n각 문장은 앞 문장이 바꾼 결과를 기준으로 실행된다는 점이 핵심이다.\n\n## DML과 트랜잭션\n\n| 구분 | Oracle | SQL Server (기본 설정) |\n|---|---|---|\n| DML 실행 후 | COMMIT 전까지 확정되지 않으며 ROLLBACK으로 취소할 수 있다 | 자동 커밋 모드라 문장마다 바로 확정된다 |\n\nOracle에서 확정 전의 변경 내용은 다른 사용자(세션)에게 보이지 않고, 변경 중인 행은 잠겨 다른 사용자가 수정할 수 없다. COMMIT·ROLLBACK의 자세한 동작은 TCL에서 다룬다.\n\n> 암기: INSERT 칼럼 목록 생략 = 모든 칼럼 값 필수. UPDATE·DELETE의 WHERE 생략 = 전체 행.",
   "keyPoints": [
    "INSERT에서 칼럼 목록을 생략하면 테이블의 모든 칼럼에 정의 순서대로 값을 줘야 한다",
    "칼럼 목록에서 빠진 칼럼에는 DEFAULT 값(없으면 NULL)이 들어가며, NOT NULL 칼럼을 빠뜨리면 오류다",
    "INSERT INTO 테이블 SELECT ...는 VALUES 없이 SELECT 결과 행을 한 번에 입력한다",
    "UPDATE와 DELETE에서 WHERE 절을 생략하면 오류 없이 모든 행이 대상이 된다",
    "DELETE는 행만 지우고 테이블 구조는 남긴다",
    "Oracle의 DML은 COMMIT 전까지 확정되지 않으며, SQL Server는 기본이 자동 커밋이다"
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
     "title": "Oracle Database 19c Concepts - Transactions",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/cncpt/transactions.html"
    }
   ]
  },
  {
   "id": "sq2-u03-c02",
   "summary": "MERGE는 원본 데이터를 대상 테이블과 비교해 일치하는 행은 UPDATE, 없는 행은 INSERT를 한 문장으로 처리하는 DML이다. 실행 후 대상 테이블의 행 수와 값을 계산하는 문제와 문법 규칙(ON 절 칼럼 수정 불가 등)이 출제된다.",
   "body": "## MERGE란\n**MERGE**는 원본(source) 데이터를 대상(target) 테이블에 합치는 DML이다. 원본 행과 짝이 되는 행이 대상 테이블에 있으면 UPDATE, 없으면 INSERT를 한 문장으로 수행한다. 일 단위 변경분을 마스터 테이블에 반영할 때 자주 쓴다.\n\n```\nMERGE INTO 회원 T                         -- 대상 테이블\nUSING 신규회원 S                           -- 원본: 테이블, 뷰, 서브쿼리\nON (T.회원번호 = S.회원번호)               -- 짝을 찾는 조건\nWHEN MATCHED THEN                          -- 짝이 있으면\n    UPDATE SET T.등급 = S.등급\nWHEN NOT MATCHED THEN                      -- 짝이 없으면\n    INSERT (회원번호, 이름, 등급)\n    VALUES (S.회원번호, S.이름, S.등급);\n```\n\n## 실행 결과 따라가기\n\n| 대상 회원 (실행 전) | 원본 신규회원 | 대상 회원 (실행 후) |\n|---|---|---|\n| (1, 가, B) | - | (1, 가, B) 그대로 |\n| (2, 나, B) | (2, 나, A) | (2, 나, A) UPDATE |\n| - | (3, 다, C) | (3, 다, C) INSERT |\n\n- 원본에 없는 대상 행(1번)은 아무 변화가 없다. MERGE는 원본 행을 기준으로 처리한다.\n- 대상 행 수 = 실행 전 행 수 + INSERT된 행 수 (DELETE 절이 없을 때).\n\n```fig 위 예의 MERGE 흐름: 원본 행마다 대상에서 짝을 찾아, 있으면 UPDATE 하고 없으면 INSERT 한다\n<svg viewBox=\"0 0 400 250\">\n  <text class=\"t-sm t-b\" x=\"56\" y=\"12\">원본 신규회원 S</text>\n  <text class=\"t-sm t-b\" x=\"331\" y=\"12\">대상 회원 T (실행 후)</text>\n  <text class=\"t-sm t-b\" x=\"186\" y=\"12\">ON 회원번호 비교</text>\n  <rect class=\"f-soft\" x=\"6\" y=\"26\" width=\"36\" height=\"24\"/>\n  <text class=\"t-sm\" x=\"24\" y=\"38\">번호</text>\n  <rect class=\"f-soft\" x=\"42\" y=\"26\" width=\"34\" height=\"24\"/>\n  <text class=\"t-sm\" x=\"59\" y=\"38\">이름</text>\n  <rect class=\"f-soft\" x=\"76\" y=\"26\" width=\"34\" height=\"24\"/>\n  <text class=\"t-sm\" x=\"93\" y=\"38\">등급</text>\n  <rect class=\"f-soft\" x=\"284\" y=\"26\" width=\"36\" height=\"24\"/>\n  <text class=\"t-sm\" x=\"302\" y=\"38\">번호</text>\n  <rect class=\"f-soft\" x=\"320\" y=\"26\" width=\"34\" height=\"24\"/>\n  <text class=\"t-sm\" x=\"337\" y=\"38\">이름</text>\n  <rect class=\"f-soft\" x=\"354\" y=\"26\" width=\"34\" height=\"24\"/>\n  <text class=\"t-sm\" x=\"371\" y=\"38\">등급</text>\n  <rect x=\"284\" y=\"50\" width=\"36\" height=\"30\"/>\n  <text x=\"302\" y=\"65\">1</text>\n  <rect x=\"320\" y=\"50\" width=\"34\" height=\"30\"/>\n  <text x=\"337\" y=\"65\">가</text>\n  <rect x=\"354\" y=\"50\" width=\"34\" height=\"30\"/>\n  <text x=\"371\" y=\"65\">B</text>\n  <text class=\"t-r t-sm t-pencil\" x=\"274\" y=\"65\">원본에 없음: 그대로</text>\n  <rect class=\"f-blue\" x=\"6\" y=\"104\" width=\"36\" height=\"30\"/>\n  <text x=\"24\" y=\"119\">2</text>\n  <rect class=\"f-blue\" x=\"42\" y=\"104\" width=\"34\" height=\"30\"/>\n  <text x=\"59\" y=\"119\">나</text>\n  <rect class=\"f-blue\" x=\"76\" y=\"104\" width=\"34\" height=\"30\"/>\n  <text x=\"93\" y=\"119\">A</text>\n  <rect x=\"284\" y=\"104\" width=\"36\" height=\"30\"/>\n  <text x=\"302\" y=\"119\">2</text>\n  <rect x=\"320\" y=\"104\" width=\"34\" height=\"30\"/>\n  <text x=\"337\" y=\"119\">나</text>\n  <rect class=\"f-blue\" x=\"354\" y=\"104\" width=\"34\" height=\"30\"/>\n  <text x=\"371\" y=\"119\">A</text>\n  <line class=\"s-blue\" x1=\"110\" y1=\"119\" x2=\"284\" y2=\"119\" marker-end=\"url(#bb-ar-b)\"/>\n  <text class=\"t-sm\" x=\"197\" y=\"107\">짝 있음 (MATCHED)</text>\n  <text class=\"t-b t-blue\" x=\"197\" y=\"133\">UPDATE</text>\n  <text class=\"t-sm t-blue\" x=\"371\" y=\"146\">B → A</text>\n  <rect class=\"f-ok\" x=\"6\" y=\"176\" width=\"36\" height=\"30\"/>\n  <text x=\"24\" y=\"191\">3</text>\n  <rect class=\"f-ok\" x=\"42\" y=\"176\" width=\"34\" height=\"30\"/>\n  <text x=\"59\" y=\"191\">다</text>\n  <rect class=\"f-ok\" x=\"76\" y=\"176\" width=\"34\" height=\"30\"/>\n  <text x=\"93\" y=\"191\">C</text>\n  <rect class=\"f-ok\" x=\"284\" y=\"176\" width=\"36\" height=\"30\"/>\n  <text x=\"302\" y=\"191\">3</text>\n  <rect class=\"f-ok\" x=\"320\" y=\"176\" width=\"34\" height=\"30\"/>\n  <text x=\"337\" y=\"191\">다</text>\n  <rect class=\"f-ok\" x=\"354\" y=\"176\" width=\"34\" height=\"30\"/>\n  <text x=\"371\" y=\"191\">C</text>\n  <line class=\"s-ok\" x1=\"110\" y1=\"191\" x2=\"284\" y2=\"191\" marker-end=\"url(#bb-ar-g)\"/>\n  <text class=\"t-sm\" x=\"197\" y=\"179\">짝 없음 (NOT MATCHED)</text>\n  <text class=\"t-b t-ok\" x=\"197\" y=\"205\">INSERT</text>\n  <text class=\"t-sm t-ok\" x=\"336\" y=\"218\">새 행</text>\n  <text class=\"t-sm t-pencil\" x=\"200\" y=\"240\">대상 행 수: 실행 전 2 + INSERT 1 = 3</text>\n</svg>\n```\n\n## 문법 규칙\n\n| 항목 | 규칙 |\n|---|---|\n| 절 생략 | WHEN MATCHED와 WHEN NOT MATCHED 중 하나만 써도 된다. 단 둘 중 하나는 반드시 있어야 한다 |\n| ON 절 칼럼 | ON 조건에 쓴 칼럼은 UPDATE SET으로 바꿀 수 없다 |\n| UPDATE·INSERT의 WHERE | `UPDATE SET ... WHERE 조건`, `INSERT ... VALUES ... WHERE 조건`처럼 조건을 붙이면 조건이 참일 때만 수정·입력한다. INSERT 쪽 조건은 원본 칼럼만 참조할 수 있다 |\n| 같은 행 중복 수정 | 한 MERGE 안에서 대상 테이블의 같은 행을 여러 번 수정할 수 없다. 원본의 여러 행이 대상의 한 행과 짝이 되어 그 행을 두 번 수정하게 되면 오류가 난다 |\n\n## DELETE WHERE (Oracle)\nUPDATE 절 뒤에 `DELETE WHERE 조건`을 붙이면 수정 후 조건에 맞는 행을 지운다.\n\n```\nMERGE INTO 회원 T\nUSING 신규회원 S\nON (T.회원번호 = S.회원번호)\nWHEN MATCHED THEN\n    UPDATE SET T.등급 = S.등급\n    DELETE WHERE T.등급 = 'X';\n```\n\n- 이 MERGE에서 **UPDATE된 행만** 삭제 대상이다. 원래 등급이 'X'라도 원본과 짝이 없어 수정되지 않은 행은 지워지지 않는다.\n- 조건은 원래 값이 아니라 **수정된 후의 값**으로 평가한다.\n\nMERGE도 DML이므로 Oracle에서는 COMMIT해야 확정된다.\n\n> 암기: MATCHED → UPDATE, NOT MATCHED → INSERT, 둘 중 하나는 생략 가능, ON 칼럼은 수정 불가, DELETE WHERE는 수정된 행만.",
   "keyPoints": [
    "MERGE INTO 대상 USING 원본 ON (조건): 짝이 있으면 WHEN MATCHED(UPDATE), 없으면 WHEN NOT MATCHED(INSERT)",
    "USING에는 테이블, 뷰, 서브쿼리를 쓸 수 있다",
    "WHEN MATCHED와 WHEN NOT MATCHED 중 하나는 생략할 수 있으나 둘 다 생략할 수는 없다",
    "ON 절에 쓴 칼럼은 UPDATE SET에서 바꿀 수 없다",
    "DELETE WHERE는 이번 MERGE로 UPDATE된 행만, 수정 후 값으로 평가해 삭제한다",
    "원본에 없는 대상 행은 변하지 않는다"
   ],
   "sources": [
    {
     "title": "Oracle Database 19c SQL Language Reference - MERGE",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/MERGE.html"
    }
   ]
  },
  {
   "id": "sq2-u03-c03",
   "summary": "트랜잭션의 ACID 특성과 COMMIT, ROLLBACK, SAVEPOINT의 동작, 그리고 Oracle(DDL 실행 시 자동 커밋)과 SQL Server(기본 자동 커밋, 명시적 트랜잭션 안의 DDL도 롤백 가능)의 차이를 다룬다. 여러 문장을 실행한 뒤 남는 행 수를 묻는 문제가 자주 나온다.",
   "body": "## 트랜잭션과 ACID\n**트랜잭션(Transaction)**은 하나의 논리적 작업 단위다. 여러 SQL 문을 묶어 전부 반영하거나 전부 취소한다. 트랜잭션은 다음 네 가지 특성(ACID)을 가진다.\n\n| 특성 | 뜻 |\n|---|---|\n| 원자성 (Atomicity) | 트랜잭션의 작업은 모두 수행되거나 하나도 수행되지 않는다 (All or Nothing) |\n| 일관성 (Consistency) | 트랜잭션은 데이터베이스를 일관된 상태에서 다른 일관된 상태로 바꾼다 |\n| 고립성 (Isolation) | 트랜잭션의 결과는 커밋되기 전까지 다른 트랜잭션에 보이지 않는다 |\n| 지속성 (Durability) | 커밋된 변경은 영구히 반영된다 |\n\n## TCL 명령어\n**TCL(Transaction Control Language)**은 트랜잭션을 확정하거나 취소하는 명령이다.\n\n| 명령 (Oracle) | 동작 |\n|---|---|\n| `COMMIT` | 변경을 확정한다. 이후에는 ROLLBACK으로 되돌릴 수 없고 다른 사용자도 바뀐 데이터를 본다 |\n| `ROLLBACK` | 트랜잭션의 변경을 모두 취소하고 트랜잭션을 끝낸다. 모든 저장점도 지워진다 |\n| `SAVEPOINT 이름` | 트랜잭션 중간에 저장점(되돌아갈 지점)을 만든다 |\n| `ROLLBACK TO 이름` | 그 저장점 이후의 변경만 취소한다. 그 저장점은 남고 그 뒤에 만든 저장점은 지워지며, 트랜잭션은 계속된다 |\n\n같은 이름으로 저장점을 다시 만들면 앞의 저장점은 지워지고 새 위치로 바뀐다.\n\n```\nINSERT INTO T VALUES (1);\nSAVEPOINT SP1;\nINSERT INTO T VALUES (2);\nSAVEPOINT SP2;\nINSERT INTO T VALUES (3);\nROLLBACK TO SP2;      -- 3 취소 → 1, 2\nROLLBACK TO SP1;      -- 2 취소 → 1 (SP2는 지워짐)\nCOMMIT;               -- 1 확정\n```\n\n```fig 본문 예제의 저장점: ROLLBACK TO 는 그 저장점 이후의 변경만 취소하고, 그 뒤에 만든 저장점은 지운다\n<svg viewBox=\"0 0 400 228\">\n  <text class=\"t-l t-sm t-mono\" x=\"6\" y=\"22\">INSERT (3) 까지</text>\n  <rect class=\"f-soft\" x=\"130\" y=\"10\" width=\"30\" height=\"24\"/><text x=\"145\" y=\"22\">1</text>\n  <line class=\"w2\" x1=\"172\" y1=\"6\" x2=\"172\" y2=\"36\"/><text class=\"t-sm t-b\" x=\"172\" y=\"48\">SP1</text>\n  <rect class=\"f-soft\" x=\"184\" y=\"10\" width=\"30\" height=\"24\"/><text x=\"199\" y=\"22\">2</text>\n  <line class=\"w2\" x1=\"226\" y1=\"6\" x2=\"226\" y2=\"36\"/><text class=\"t-sm t-b\" x=\"226\" y=\"48\">SP2</text>\n  <rect class=\"f-soft\" x=\"238\" y=\"10\" width=\"30\" height=\"24\"/><text x=\"253\" y=\"22\">3</text>\n  <text class=\"t-l t-b\" x=\"292\" y=\"22\">T: 1, 2, 3</text>\n  <text class=\"t-l t-sm t-mono\" x=\"6\" y=\"84\">ROLLBACK TO SP2</text>\n  <rect class=\"f-soft\" x=\"130\" y=\"72\" width=\"30\" height=\"24\"/><text x=\"145\" y=\"84\">1</text>\n  <line class=\"w2\" x1=\"172\" y1=\"68\" x2=\"172\" y2=\"98\"/><text class=\"t-sm t-b\" x=\"172\" y=\"110\">SP1</text>\n  <rect class=\"f-soft\" x=\"184\" y=\"72\" width=\"30\" height=\"24\"/><text x=\"199\" y=\"84\">2</text>\n  <line class=\"w2\" x1=\"226\" y1=\"68\" x2=\"226\" y2=\"98\"/><text class=\"t-sm t-b\" x=\"226\" y=\"110\">SP2</text>\n  <rect class=\"s-pencil dash\" x=\"238\" y=\"72\" width=\"30\" height=\"24\"/><text class=\"t-pencil\" x=\"253\" y=\"84\">3</text>\n  <text class=\"t-l t-b\" x=\"292\" y=\"84\">T: 1, 2</text>\n  <text class=\"t-l t-sm t-mono\" x=\"6\" y=\"146\">ROLLBACK TO SP1</text>\n  <rect class=\"f-soft\" x=\"130\" y=\"134\" width=\"30\" height=\"24\"/><text x=\"145\" y=\"146\">1</text>\n  <line class=\"w2\" x1=\"172\" y1=\"130\" x2=\"172\" y2=\"160\"/><text class=\"t-sm t-b\" x=\"172\" y=\"172\">SP1</text>\n  <rect class=\"s-pencil dash\" x=\"184\" y=\"134\" width=\"30\" height=\"24\"/><text class=\"t-pencil\" x=\"199\" y=\"146\">2</text>\n  <line class=\"s-pencil dash w2\" x1=\"226\" y1=\"130\" x2=\"226\" y2=\"160\"/><text class=\"t-sm t-pencil\" x=\"226\" y=\"172\">SP2 지워짐</text>\n  <rect class=\"s-pencil dash\" x=\"238\" y=\"134\" width=\"30\" height=\"24\"/><text class=\"t-pencil\" x=\"253\" y=\"146\">3</text>\n  <text class=\"t-l t-b\" x=\"292\" y=\"146\">T: 1</text>\n  <path class=\"s-blue\" d=\"M 262 70 Q 246 50 229 66\" marker-end=\"url(#bb-ar-b)\"/>\n  <path class=\"s-blue\" d=\"M 212 132 Q 194 112 175 128\" marker-end=\"url(#bb-ar-b)\"/>\n  <text class=\"t-l t-sm t-mono\" x=\"6\" y=\"202\">COMMIT</text>\n  <rect class=\"f-ok\" x=\"130\" y=\"190\" width=\"30\" height=\"24\"/><text x=\"145\" y=\"202\">1</text>\n  <text class=\"t-l t-b\" x=\"292\" y=\"202\">T: 1 확정</text>\n</svg>\n```\n\nCOMMIT 전에는 변경한 사용자만 바뀐 내용을 SELECT로 볼 수 있고, 다른 사용자는 변경 전 값을 본다. 변경 중인 행은 잠겨 다른 사용자가 수정할 수 없다.\n\n## 문장 단위 롤백\n트랜잭션 도중 한 문장이 실패하면(예: 기본키 중복) **그 문장의 결과만** 취소된다. 앞서 성공한 작업은 그대로 트랜잭션에 남아 있다가 COMMIT하면 확정된다.\n\n## Oracle과 SQL Server의 차이\n\n| 구분 | Oracle | SQL Server |\n|---|---|---|\n| 기본 동작 | 첫 SQL 실행으로 트랜잭션이 자동 시작되고, COMMIT 또는 ROLLBACK을 해야 끝난다 | 자동 커밋(Autocommit) 모드가 기본이라 각 문장이 실행될 때마다 확정된다 |\n| 명시적 트랜잭션 | 별도 시작 명령 없음 | `BEGIN TRAN`으로 시작해 `COMMIT TRAN` 또는 `ROLLBACK TRAN`으로 끝낸다 |\n| DDL 실행 | DDL 앞뒤로 암묵적 COMMIT이 일어난다. 앞서 실행한 DML까지 확정되어 ROLLBACK할 수 없다 | 명시적 트랜잭션 안에서 실행한 CREATE TABLE, TRUNCATE TABLE 같은 DDL도 ROLLBACK으로 취소된다 (CREATE DATABASE 등 일부 문장은 트랜잭션 안에서 실행할 수 없다) |\n| 저장점 | `SAVEPOINT 이름` / `ROLLBACK TO 이름` | `SAVE TRAN 이름` / `ROLLBACK TRAN 이름` |\n\n- Oracle은 문법이 올바른 DDL이면 그 DDL이 오류로 끝나더라도 실행 전에 COMMIT이 먼저 일어난다.\n- SQL Server에서 `SET IMPLICIT_TRANSACTIONS ON`으로 바꾸면 INSERT, UPDATE, CREATE 같은 문장을 실행할 때 트랜잭션이 자동 시작되어 Oracle처럼 COMMIT/ROLLBACK을 직접 해야 한다.\n\n```\n-- Oracle\nINSERT INTO T VALUES (1);\nCREATE TABLE T2 (X NUMBER);   -- 직전 INSERT까지 자동 COMMIT\nROLLBACK;                      -- 되돌릴 것이 없음, 1은 남는다\n\n-- SQL Server\nBEGIN TRAN;\nCREATE TABLE T2 (X INT);\nINSERT INTO T2 VALUES (1);\nROLLBACK TRAN;                 -- T2 생성까지 취소되어 T2가 없다\n```\n\n> 암기: Oracle = DDL은 자동 커밋, SQL Server = 기본 자동 커밋이지만 BEGIN TRAN 안의 DDL은 롤백된다.",
   "keyPoints": [
    "ACID: 원자성(All or Nothing), 일관성, 고립성(커밋 전 결과는 다른 트랜잭션에 안 보임), 지속성(커밋 결과는 영구)",
    "ROLLBACK TO 저장점은 그 저장점 이후만 취소하고 트랜잭션은 계속되며, 그 뒤에 만든 저장점은 지워진다",
    "같은 이름의 SAVEPOINT를 다시 만들면 앞의 저장점은 지워진다",
    "한 문장이 실패하면 그 문장만 취소되고 앞서 성공한 작업은 트랜잭션에 남는다",
    "Oracle은 DDL 앞뒤로 암묵적 COMMIT이 일어나 앞의 DML까지 확정된다",
    "SQL Server는 기본이 자동 커밋이며, BEGIN TRAN 안에서 실행한 DDL도 ROLLBACK으로 취소된다 (저장점은 SAVE TRAN)"
   ],
   "sources": [
    {
     "title": "Oracle Database 19c Concepts - Transactions",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/cncpt/transactions.html"
    },
    {
     "title": "Oracle Database 19c SQL Language Reference - SAVEPOINT",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/SAVEPOINT.html"
    },
    {
     "title": "Microsoft Learn - SET IMPLICIT_TRANSACTIONS (Transact-SQL)",
     "url": "https://learn.microsoft.com/en-us/sql/t-sql/statements/set-implicit-transactions-transact-sql"
    }
   ]
  },
  {
   "id": "sq2-u03-c04",
   "summary": "CHAR·VARCHAR2·NUMBER·DATE 데이터 유형의 특징, CREATE TABLE 문법과 이름 규칙, DEFAULT 값, CTAS(CREATE TABLE AS SELECT)로 복사되는 범위를 다룬다. CHAR와 VARCHAR2의 비교 결과와 CTAS의 제약조건 복사 범위가 단골 문제다.",
   "body": "## 주요 데이터 유형\n\n| 유형 | 설명 |\n|---|---|\n| `CHAR(n)` | 고정 길이 문자. n보다 짧은 값을 넣으면 뒤를 공백으로 채워 항상 n 길이로 저장한다 |\n| `VARCHAR2(n)` | 가변 길이 문자. 입력한 값 그대로(공백 채움 없이) 저장하며 n은 최대 길이다. SQL Server는 `VARCHAR(n)` |\n| `NUMBER(p, s)` | 숫자. p는 전체 유효 자릿수(정밀도), s는 소수점 이하 자릿수(스케일). SQL Server는 `NUMERIC`/`DECIMAL(p, s)`, 정수는 `INT` 등 |\n| `DATE` | 날짜와 시각(연, 월, 일, 시, 분, 초). 초 미만은 없다. SQL Server는 `DATETIME` 등 |\n\n### NUMBER(p, s) 입력 규칙\n- 값이 정밀도를 넘으면 **오류**, 스케일을 넘으면 **반올림**한다.\n- `NUMBER(5, 2)`는 소수 2자리를 포함해 전체 5자리이므로 정수부는 3자리까지, 최댓값은 999.99다. 123.456은 123.46으로 저장되고, 1234.5는 오류다.\n- `NUMBER(p)`는 `NUMBER(p, 0)`과 같은 정수형이다.\n\n### CHAR와 VARCHAR2의 비교\n`CHAR(5)` 칼럼 C와 `VARCHAR2(5)` 칼럼 V에 각각 'AB'를 넣으면 C에는 'AB   '(공백 3개 포함, 길이 5), V에는 'AB'(길이 2)가 저장된다.\n\n| 비교 | 방식 | 결과 |\n|---|---|---|\n| 두 값이 모두 CHAR 또는 문자 리터럴 | 짧은 쪽 뒤에 공백을 채워 비교 (blank-padded) | `C = 'AB'` 참 |\n| 한쪽이라도 VARCHAR2 | 공백을 채우지 않고 그대로 비교 (nonpadded) | `C = V` 거짓 ('AB   '과 'AB'는 다름) |\n\n## CREATE TABLE\n\n```\nCREATE TABLE 사원 (\n    사번   NUMBER(4)    PRIMARY KEY,\n    이름   VARCHAR2(20) NOT NULL,\n    입사일 DATE         DEFAULT SYSDATE,\n    부서   CHAR(2)\n);\n```\n\n- 칼럼 정의는 괄호 안에 쉼표로 구분하고, 칼럼마다 데이터 유형을 지정한다.\n- 테이블 이름은 같은 스키마(사용자) 안에서, 칼럼 이름은 한 테이블 안에서 중복될 수 없다.\n- 따옴표 없이 쓰는 이름의 규칙(Oracle): **문자로 시작**해야 하고, 영문자·숫자와 `_`, `$`, `#`만 쓸 수 있으며, 예약어(SELECT, TABLE 등)는 쓸 수 없다. 대소문자를 구분하지 않고 대문자로 저장된다. 최대 길이는 12.2 버전부터 128바이트(이전 버전 30바이트)다.\n- 예: `EMP_2026`, `T#1`은 가능, `2026_EMP`(숫자로 시작), `EMP-01`(하이픈 사용)은 불가.\n\n## DEFAULT\n- INSERT에서 그 칼럼을 생략하면 DEFAULT로 정한 값이 들어간다. DEFAULT가 없으면 NULL이다.\n- INSERT에서 그 칼럼에 **NULL을 직접 지정하면** DEFAULT가 아니라 NULL이 들어간다.\n\n## CTAS: 테이블 복사\n\n```\nCREATE TABLE 사원_백업 AS SELECT * FROM 사원;            -- 구조 + 데이터 복사\nCREATE TABLE 사원_틀 AS SELECT * FROM 사원 WHERE 1 = 2;   -- 구조만 (조건이 항상 거짓)\n```\n\n- 칼럼 이름과 데이터 유형은 서브쿼리에서 가져온다.\n- 제약조건은 **명시적으로 정의한 NOT NULL만** 복사된다(칼럼을 그대로 선택한 경우). 기본키 때문에 자동으로 생긴 NOT NULL은 복사되지 않는다.\n- PRIMARY KEY, UNIQUE, FOREIGN KEY, CHECK 제약조건과 인덱스, DEFAULT 값은 복사되지 않는다. 필요하면 ALTER TABLE로 다시 만든다.\n- SQL Server는 `SELECT * INTO 사원_백업 FROM 사원;` 형식을 쓴다. 칼럼 이름, 데이터 유형, NULL 허용 여부는 이어받지만 인덱스·제약조건·트리거는 복사되지 않는다.\n\n> 암기: CHAR는 공백 채움, VARCHAR2는 그대로. NUMBER는 정밀도 초과 오류, 스케일 초과 반올림. CTAS는 NOT NULL만 따라온다.",
   "keyPoints": [
    "CHAR(n)은 고정 길이라 짧은 값 뒤를 공백으로 채우고, VARCHAR2(n)은 입력값 그대로 저장한다",
    "비교하는 두 값이 모두 CHAR(또는 리터럴)이면 공백을 채워 비교하고, 한쪽이라도 VARCHAR2면 공백 없이 그대로 비교한다",
    "NUMBER(p, s)는 정밀도를 넘으면 오류, 스케일을 넘으면 반올림한다 (NUMBER(5,2) 최댓값 999.99)",
    "테이블·칼럼 이름은 문자로 시작하고 영문자·숫자·_·$·#만 쓰며 예약어는 쓸 수 없다",
    "INSERT에서 칼럼을 생략하면 DEFAULT 값이 들어가지만 NULL을 명시하면 NULL이 들어간다",
    "CTAS는 명시적으로 정의한 NOT NULL 제약조건만 복사하고 PK·UNIQUE·FK·CHECK·인덱스·DEFAULT는 복사하지 않는다"
   ],
   "sources": [
    {
     "title": "Oracle Database 19c SQL Language Reference - Data Types / Data Type Comparison Rules",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Data-Types.html"
    },
    {
     "title": "Oracle Database 19c SQL Language Reference - CREATE TABLE (AS subquery)",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/CREATE-TABLE.html"
    },
    {
     "title": "Oracle Database 19c SQL Language Reference - Database Object Names and Qualifiers",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Database-Object-Names-and-Qualifiers.html"
    }
   ]
  },
  {
   "id": "sq2-u03-c05",
   "summary": "PRIMARY KEY, UNIQUE, NOT NULL, CHECK, FOREIGN KEY 제약조건의 성질과 NULL 허용 여부, 부모 행 삭제 시의 참조 동작(CASCADE, SET NULL 등)을 다룬다. 여러 INSERT·DELETE 중 성공하는 문장이나 실행 후 남는 행을 묻는 문제가 자주 나온다.",
   "body": "## 제약조건이란\n**제약조건(Constraint)**은 데이터 무결성을 지키기 위해 칼럼에 들어갈 수 있는 값을 제한하는 규칙이다. CREATE TABLE에서 칼럼 옆(칼럼 레벨)이나 칼럼 정의 뒤(테이블 레벨, `CONSTRAINT 이름 ...`)에 정의하거나, ALTER TABLE로 나중에 추가한다. 위반하는 DML은 오류가 나고 그 문장은 반영되지 않는다.\n\n| 제약조건 | 의미 | NULL | 중복 |\n|---|---|---|---|\n| PRIMARY KEY (기본키) | 행을 유일하게 식별한다. 테이블당 하나만 둘 수 있다 (UNIQUE + NOT NULL) | 불가 | 불가 |\n| UNIQUE (고유키) | 같은 값을 두 번 넣을 수 없다 | 허용 | 불가 |\n| NOT NULL | NULL을 넣을 수 없다 | 불가 | 허용 |\n| CHECK | 조건식을 만족하는 값만 허용한다 | 허용 | 허용 |\n| FOREIGN KEY (외래키) | 부모 테이블의 PK 또는 UNIQUE 칼럼에 있는 값만 허용한다 | 허용 | 허용 |\n\n- 기본키는 여러 칼럼을 묶은 복합키로 만들 수 있지만, 기본키 제약조건 자체는 테이블당 하나다.\n- CHECK는 조건이 거짓(FALSE)인 값만 거부한다. NULL을 넣으면 조건 결과가 UNKNOWN이 되어 **통과**한다. 예: `CHECK (급여 > 0)`에서 -10과 0은 거부, NULL은 허용.\n\n## FOREIGN KEY와 참조 무결성\n\n```\nCREATE TABLE 사원 (\n    사번     NUMBER PRIMARY KEY,\n    부서코드 CHAR(2) REFERENCES 부서(부서코드) ON DELETE CASCADE\n);\n-- 테이블 레벨: CONSTRAINT 사원_FK FOREIGN KEY (부서코드) REFERENCES 부서(부서코드)\n```\n\n- 자식(사원)에 넣거나 바꾸는 FK 값은 부모(부서)에 실제로 있는 값이거나 NULL이어야 한다. 부모에 없는 값을 넣으면 오류다.\n- 부모 행을 삭제할 때 그 행을 참조하는 자식 행을 어떻게 할지는 참조 동작으로 정한다.\n\n| 동작 | 부모 행을 삭제하면 |\n|---|---|\n| CASCADE | 참조하는 자식 행도 함께 삭제된다 |\n| SET NULL | 자식 행은 남고 FK 값이 NULL로 바뀐다 |\n| SET DEFAULT | 자식 행의 FK 값이 DEFAULT 값으로 바뀐다 |\n| RESTRICT / NO ACTION | 참조하는 자식 행이 있으면 부모 삭제를 거부한다(오류). 참조하는 자식이 없으면 삭제된다 |\n\n| DBMS | 지원 |\n|---|---|\n| Oracle | `ON DELETE CASCADE`, `ON DELETE SET NULL`만 있다. 생략하면 자식이 참조 중인 부모 행은 삭제할 수 없다. ON UPDATE 옵션은 없다 |\n| SQL Server | `ON DELETE`와 `ON UPDATE` 각각에 NO ACTION(기본), CASCADE, SET NULL, SET DEFAULT |\n\n## 수험서의 입력 규칙 용어\n「SQL 전문가 가이드」는 자식 행을 입력할 때의 규칙도 구분한다. 시험에는 다음 둘이 주로 나온다.\n\n| 입력 규칙 | 뜻 |\n|---|---|\n| Automatic | 부모 테이블에 해당 PK가 없으면 부모 행을 먼저 만든 뒤 자식 행을 입력한다 |\n| Dependent | 부모 테이블에 해당 PK가 있을 때만 자식 행 입력을 허용한다 |\n\n입력 규칙에는 이 밖에 Set Null(부모에 해당 PK가 없으면 자식의 FK를 NULL로 입력), Set Default(부모에 해당 PK가 없으면 자식의 FK를 지정된 기본값으로 입력), No Action(참조 무결성을 위반하는 입력을 하지 않음)도 있다. 삭제(수정) 규칙은 Cascade, Set Null, Set Default, Restrict, No Action이다.\n\n## 결과 따라가기\n부서(D1, D2)와 사원(1:D1, 2:D1, 3:D2)이 있고 FK가 `ON DELETE SET NULL`일 때 `DELETE FROM 부서 WHERE 부서코드 = 'D1'`을 실행하면 부서는 D2만 남고, 사원 3명은 모두 남되 사원 1, 2의 부서코드가 NULL이 된다. `ON DELETE CASCADE`였다면 사원 1, 2가 함께 삭제되어 사원 3만 남는다.\n\n```fig 부서 D1 을 삭제할 때 외래키의 ON DELETE 설정에 따라 사원 행이 어떻게 되는지 비교한 것\n<svg viewBox=\"0 0 400 366\">\n  <text class=\"t-sm t-b\" x=\"100\" y=\"12\">부서 (부모)</text>\n  <text class=\"t-sm t-b\" x=\"290\" y=\"12\">사원 (자식)</text>\n  <rect class=\"f-soft\" x=\"60\" y=\"24\" width=\"80\" height=\"24\"/>\n  <text class=\"t-sm\" x=\"100\" y=\"36\">부서코드</text>\n  <rect class=\"f-mark\" x=\"60\" y=\"48\" width=\"80\" height=\"26\"/>\n  <text x=\"100\" y=\"61\">D1</text>\n  <rect x=\"60\" y=\"74\" width=\"80\" height=\"26\"/>\n  <text x=\"100\" y=\"87\">D2</text>\n  <rect class=\"f-soft\" x=\"240\" y=\"24\" width=\"36\" height=\"24\"/>\n  <text class=\"t-sm\" x=\"258\" y=\"36\">사번</text>\n  <rect class=\"f-soft\" x=\"276\" y=\"24\" width=\"64\" height=\"24\"/>\n  <text class=\"t-sm\" x=\"308\" y=\"36\">부서코드</text>\n  <rect x=\"240\" y=\"48\" width=\"36\" height=\"26\"/>\n  <text x=\"258\" y=\"61\">1</text>\n  <rect class=\"f-mark\" x=\"276\" y=\"48\" width=\"64\" height=\"26\"/>\n  <text x=\"308\" y=\"61\">D1</text>\n  <rect x=\"240\" y=\"74\" width=\"36\" height=\"26\"/>\n  <text x=\"258\" y=\"87\">2</text>\n  <rect class=\"f-mark\" x=\"276\" y=\"74\" width=\"64\" height=\"26\"/>\n  <text x=\"308\" y=\"87\">D1</text>\n  <rect x=\"240\" y=\"100\" width=\"36\" height=\"26\"/>\n  <text x=\"258\" y=\"113\">3</text>\n  <rect x=\"276\" y=\"100\" width=\"64\" height=\"26\"/>\n  <text x=\"308\" y=\"113\">D2</text>\n  <line x1=\"240\" y1=\"61\" x2=\"140\" y2=\"61\" marker-end=\"url(#bb-ar)\"/>\n  <line x1=\"240\" y1=\"87\" x2=\"140\" y2=\"61\" marker-end=\"url(#bb-ar)\"/>\n  <line class=\"s-pencil\" x1=\"240\" y1=\"113\" x2=\"140\" y2=\"87\" marker-end=\"url(#bb-ar-p)\"/>\n  <text class=\"t-sm t-pencil\" x=\"186\" y=\"42\">참조</text>\n  <line x1=\"200\" y1=\"140\" x2=\"200\" y2=\"176\" marker-end=\"url(#bb-ar)\"/>\n  <text class=\"t-r t-sm\" x=\"192\" y=\"156\">DELETE FROM 부서</text>\n  <text class=\"t-l t-sm\" x=\"210\" y=\"156\">WHERE 부서코드 = 'D1'</text>\n  <text class=\"t-sm t-b\" x=\"67\" y=\"194\">SET NULL</text>\n  <text class=\"t-sm t-pencil\" x=\"26\" y=\"216\">부서</text>\n  <text class=\"t-sm t-pencil\" x=\"86\" y=\"216\">사원</text>\n  <rect x=\"10\" y=\"228\" width=\"32\" height=\"26\"/>\n  <text x=\"26\" y=\"241\">D2</text>\n  <rect x=\"52\" y=\"228\" width=\"26\" height=\"26\"/>\n  <text x=\"65\" y=\"241\">1</text>\n  <rect class=\"f-mark\" x=\"78\" y=\"228\" width=\"46\" height=\"26\"/>\n  <text class=\"t-sm t-pencil\" x=\"101\" y=\"241\">NULL</text>\n  <rect x=\"52\" y=\"254\" width=\"26\" height=\"26\"/>\n  <text x=\"65\" y=\"267\">2</text>\n  <rect class=\"f-mark\" x=\"78\" y=\"254\" width=\"46\" height=\"26\"/>\n  <text class=\"t-sm t-pencil\" x=\"101\" y=\"267\">NULL</text>\n  <rect x=\"52\" y=\"280\" width=\"26\" height=\"26\"/>\n  <text x=\"65\" y=\"293\">3</text>\n  <rect x=\"78\" y=\"280\" width=\"46\" height=\"26\"/>\n  <text x=\"101\" y=\"293\">D2</text>\n  <text class=\"t-sm\" x=\"67\" y=\"324\">사원 1, 2는 남고</text>\n  <text class=\"t-sm\" x=\"67\" y=\"342\">FK만 NULL</text>\n  <text class=\"t-sm t-b\" x=\"200\" y=\"194\">CASCADE</text>\n  <text class=\"t-sm t-pencil\" x=\"159\" y=\"216\">부서</text>\n  <text class=\"t-sm t-pencil\" x=\"219\" y=\"216\">사원</text>\n  <rect x=\"143\" y=\"228\" width=\"32\" height=\"26\"/>\n  <text x=\"159\" y=\"241\">D2</text>\n  <rect x=\"185\" y=\"228\" width=\"26\" height=\"26\"/>\n  <text x=\"198\" y=\"241\">3</text>\n  <rect x=\"211\" y=\"228\" width=\"46\" height=\"26\"/>\n  <text x=\"234\" y=\"241\">D2</text>\n  <text class=\"t-sm\" x=\"200\" y=\"324\">사원 1, 2도</text>\n  <text class=\"t-sm\" x=\"200\" y=\"342\">함께 삭제</text>\n  <text class=\"t-sm t-b\" x=\"333\" y=\"194\">생략 (Oracle)</text>\n  <text class=\"t-sm t-pencil\" x=\"292\" y=\"216\">부서</text>\n  <text class=\"t-sm t-pencil\" x=\"352\" y=\"216\">사원</text>\n  <rect x=\"276\" y=\"228\" width=\"32\" height=\"26\"/>\n  <text x=\"292\" y=\"241\">D1</text>\n  <rect x=\"276\" y=\"254\" width=\"32\" height=\"26\"/>\n  <text x=\"292\" y=\"267\">D2</text>\n  <rect x=\"318\" y=\"228\" width=\"26\" height=\"26\"/>\n  <text x=\"331\" y=\"241\">1</text>\n  <rect x=\"344\" y=\"228\" width=\"46\" height=\"26\"/>\n  <text x=\"367\" y=\"241\">D1</text>\n  <rect x=\"318\" y=\"254\" width=\"26\" height=\"26\"/>\n  <text x=\"331\" y=\"267\">2</text>\n  <rect x=\"344\" y=\"254\" width=\"46\" height=\"26\"/>\n  <text x=\"367\" y=\"267\">D1</text>\n  <rect x=\"318\" y=\"280\" width=\"26\" height=\"26\"/>\n  <text x=\"331\" y=\"293\">3</text>\n  <rect x=\"344\" y=\"280\" width=\"46\" height=\"26\"/>\n  <text x=\"367\" y=\"293\">D2</text>\n  <text class=\"t-sm t-red\" x=\"333\" y=\"324\">삭제 거부(오류)</text>\n  <text class=\"t-sm t-red\" x=\"333\" y=\"342\">변화 없음</text>\n  <line class=\"s-rule\" x1=\"133\" y1=\"186\" x2=\"133\" y2=\"356\"/>\n  <line class=\"s-rule\" x1=\"266\" y1=\"186\" x2=\"266\" y2=\"356\"/>\n</svg>\n```\n\n> 암기: PK = UNIQUE + NOT NULL(테이블당 하나), UNIQUE·FK·CHECK는 NULL 허용, CHECK에 NULL은 통과. Oracle 참조 동작은 ON DELETE CASCADE / SET NULL뿐.",
   "keyPoints": [
    "PRIMARY KEY는 UNIQUE + NOT NULL이며 테이블당 하나만 정의할 수 있다",
    "UNIQUE, FOREIGN KEY, CHECK 칼럼에는 NULL을 넣을 수 있다",
    "CHECK 조건에 NULL을 넣으면 결과가 UNKNOWN이라 거부되지 않는다",
    "FK 값은 부모에 있는 값이거나 NULL이어야 하며, 부모에 없는 값은 오류다",
    "ON DELETE CASCADE는 자식 행도 삭제, ON DELETE SET NULL은 자식 FK를 NULL로 바꾼다",
    "Oracle은 ON DELETE 절을 생략하면 자식이 참조 중인 부모 행을 삭제할 수 없고, ON UPDATE 옵션은 없다"
   ],
   "sources": [
    {
     "title": "Oracle Database 19c SQL Language Reference - constraint",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/constraint.html"
    },
    {
     "title": "Microsoft Learn - CREATE TABLE (Transact-SQL)",
     "url": "https://learn.microsoft.com/en-us/sql/t-sql/statements/create-table-transact-sql"
    }
   ]
  },
  {
   "id": "sq2-u03-c06",
   "summary": "ALTER TABLE로 칼럼과 제약조건을 추가·삭제·변경하는 방법, DROP TABLE의 CASCADE CONSTRAINTS, RENAME, 그리고 DELETE·TRUNCATE·DROP의 차이를 다룬다. Oracle과 SQL Server의 칼럼 변경 문법 차이와 TRUNCATE의 롤백 가능 여부가 자주 출제된다.",
   "body": "## ALTER TABLE\n이미 만든 테이블의 구조를 바꾸는 DDL이다.\n\n| 작업 | Oracle | SQL Server |\n|---|---|---|\n| 칼럼 추가 | `ALTER TABLE 사원 ADD (이메일 VARCHAR2(50));` | `ALTER TABLE 사원 ADD 이메일 VARCHAR(50);` |\n| 칼럼 삭제 | `ALTER TABLE 사원 DROP COLUMN 이메일;` | `ALTER TABLE 사원 DROP COLUMN 이메일;` |\n| 칼럼 변경 (유형·길이·기본값·NOT NULL) | `ALTER TABLE 사원 MODIFY (이름 VARCHAR2(30));` | `ALTER TABLE 사원 ALTER COLUMN 이름 VARCHAR(30);` |\n| 칼럼 이름 변경 | `ALTER TABLE 사원 RENAME COLUMN 이름 TO 성명;` | `sp_rename` 프로시저 사용 |\n| 제약조건 추가 | `ALTER TABLE 사원 ADD CONSTRAINT 사원_PK PRIMARY KEY (사번);` | 같음 |\n| 제약조건 삭제 | `ALTER TABLE 사원 DROP CONSTRAINT 사원_PK;` | 같음 |\n\n> Oracle은 MODIFY, SQL Server는 ALTER COLUMN. 시험에 가장 자주 나오는 차이다.\n\n### ADD와 MODIFY의 세부 규칙 (Oracle)\n- 새 칼럼은 테이블의 맨 뒤에 추가된다. 기존 행의 새 칼럼 값은 NULL이고, ADD에 DEFAULT를 함께 지정하면 기존 행에도 그 DEFAULT 값이 들어간다.\n- 행이 있는 테이블에 NOT NULL 칼럼을 추가하려면 DEFAULT를 함께 지정해야 한다.\n- 문자 칼럼의 길이나 숫자 칼럼의 정밀도는 언제든 늘릴 수 있다. 문자 칼럼의 길이를 줄이는 것은 기존 데이터가 새 길이를 넘지 않을 때만 가능하고, 숫자 칼럼의 정밀도·스케일을 줄이려면 그 칼럼의 값이 모두 NULL이어야 한다(ORA-01440). 수험서에서는 \"칼럼의 크기를 늘릴 수는 있지만 줄이지는 못하며, 칼럼이 NULL 값만 가지고 있거나 테이블에 행이 없으면 폭을 줄일 수 있다\"로 쓰기도 한다.\n- 데이터 유형 변경은 원칙적으로 그 칼럼의 값이 모두 NULL일 때(행이 없을 때 포함) 가능하다.\n- MODIFY로 DEFAULT 값을 바꾸면 **이후 INSERT부터** 적용된다. 이미 있는 행의 값은 바뀌지 않는다.\n- 칼럼 삭제는 되돌릴 수 없다. Oracle의 DDL은 자동 커밋되기 때문이다.\n\n## DROP TABLE\n\n```\nDROP TABLE 부서;                       -- 다른 테이블의 FK가 부서를 참조하면 오류\nDROP TABLE 부서 CASCADE CONSTRAINTS;   -- 참조하는 FK 제약조건을 지우고 테이블 삭제\n```\n\n- 테이블의 구조와 데이터가 모두 사라진다.\n- CASCADE CONSTRAINTS는 삭제할 테이블의 PK·UNIQUE를 참조하는 **다른 테이블의 FK 제약조건**을 함께 지운다. 자식 테이블과 그 데이터는 그대로 남는다.\n- Oracle은 PURGE 없이 DROP하면 테이블을 휴지통(recycle bin)으로 옮기고, `DROP TABLE 부서 PURGE;`로 쓰면 바로 공간까지 반환한다.\n\n## RENAME\n\n```\nRENAME 사원 TO 직원;                 -- Oracle: 테이블(뷰, 시퀀스 등) 이름 변경\nALTER TABLE 직원 RENAME COLUMN 이름 TO 성명;\n```\n\nOracle의 RENAME은 제약조건, 인덱스, 부여된 권한을 새 이름으로 그대로 옮긴다. SQL Server는 `sp_rename` 프로시저로 테이블과 칼럼 이름을 바꾼다.\n\n## TRUNCATE TABLE\n\n```\nTRUNCATE TABLE 사원;\n```\n\n테이블의 **모든 행**을 지우고 구조는 남긴다. WHERE 절을 쓸 수 없다. DDL이므로 Oracle에서는 자동 커밋되어 **ROLLBACK할 수 없다**. 활성화된 FK가 참조하는 부모 테이블은 TRUNCATE할 수 없다.\n\n## DELETE vs TRUNCATE vs DROP\n\n| 구분 | DELETE | TRUNCATE | DROP |\n|---|---|---|---|\n| 분류 | DML | DDL | DDL |\n| 지우는 범위 | WHERE로 일부 또는 전체 행 | 전체 행 | 테이블 자체(구조 + 데이터) |\n| 테이블 구조 | 남음 | 남음 | 없어짐 |\n| Oracle에서 롤백 | COMMIT 전이면 가능 | 불가 (자동 커밋) | 불가 (자동 커밋) |\n| 저장 공간 | 테이블에 할당된 채로 유지 | 기본값(DROP STORAGE)이면 해제, REUSE STORAGE면 유지 | 테이블과 함께 반환 (Oracle은 PURGE해야 즉시) |\n| 속도 | 행마다 처리해 느림 | 행 단위 기록 없이 빠름 | 빠름 |\n\nSQL Server에서는 TRUNCATE TABLE도 BEGIN TRAN으로 연 트랜잭션 안에서 실행했다면 ROLLBACK할 수 있다.\n\n> 암기: 일부 삭제·롤백 필요 = DELETE, 구조는 두고 전부 비우기 = TRUNCATE, 테이블 자체 제거 = DROP.",
   "keyPoints": [
    "칼럼 변경은 Oracle ALTER TABLE ~ MODIFY, SQL Server ALTER TABLE ~ ALTER COLUMN",
    "칼럼 이름 변경은 Oracle ALTER TABLE ~ RENAME COLUMN a TO b, 테이블 이름 변경은 RENAME a TO b",
    "MODIFY로 바꾼 DEFAULT는 이후 INSERT부터 적용되고 기존 행은 바뀌지 않는다",
    "DROP TABLE ~ CASCADE CONSTRAINTS는 그 테이블을 참조하는 다른 테이블의 FK 제약조건을 지운다 (자식 데이터는 남음)",
    "TRUNCATE는 구조를 남기고 전체 행을 지우는 DDL이라 Oracle에서는 ROLLBACK할 수 없다",
    "DELETE는 DML이라 COMMIT 전 롤백 가능하고 저장 공간을 유지한다"
   ],
   "sources": [
    {
     "title": "Oracle Database 19c SQL Language Reference - ALTER TABLE",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/ALTER-TABLE.html"
    },
    {
     "title": "Oracle Database 19c SQL Language Reference - TRUNCATE TABLE",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/TRUNCATE-TABLE.html"
    },
    {
     "title": "Oracle Database 19c SQL Language Reference - DROP TABLE",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/DROP-TABLE.html"
    }
   ]
  },
  {
   "id": "sq2-u03-c07",
   "summary": "사용자를 만들고 시스템 권한과 객체 권한을 GRANT로 부여, REVOKE로 회수하는 DCL을 다룬다. WITH GRANT OPTION(객체 권한, 연쇄 회수)과 WITH ADMIN OPTION(시스템 권한, 연쇄 회수 없음)의 차이가 핵심이다.",
   "body": "## 사용자와 권한\n**DCL(Data Control Language, 데이터 제어어)**은 사용자에게 권한을 주고(GRANT) 빼앗는(REVOKE) 명령이다.\n\n```\nCREATE USER kim IDENTIFIED BY pw1234;    -- 사용자 생성 (CREATE USER 권한 필요)\nGRANT CREATE SESSION TO kim;              -- 접속 권한 부여\n```\n\n- 새로 만든 사용자는 권한이 하나도 없다. 데이터베이스에 접속(로그인)하려면 **CREATE SESSION** 시스템 권한이 있어야 한다.\n- 테이블을 만든 사용자(소유자)는 그 테이블에 대한 모든 권한을 가진다. 다른 사용자는 권한을 받아야 하며 `소유자.테이블`(예: `scott.사원`) 형태로 접근한다.\n- 객체를 가진 사용자를 삭제하려면 `DROP USER kim CASCADE;`처럼 CASCADE를 붙여 소유 객체까지 함께 삭제해야 한다.\n\n## 시스템 권한과 객체 권한\n\n| 구분 | 시스템 권한 | 객체 권한 |\n|---|---|---|\n| 대상 | 데이터베이스 전체에 대한 작업 | 특정 객체(테이블, 뷰 등)에 대한 작업 |\n| 예 | CREATE SESSION, CREATE TABLE, CREATE VIEW, CREATE USER | 테이블에 대한 SELECT, INSERT, UPDATE, DELETE, ALTER, INDEX, REFERENCES |\n| 부여 | `GRANT CREATE TABLE TO kim;` | `GRANT SELECT, INSERT ON 사원 TO kim;` |\n| 재부여 허용 옵션 | WITH ADMIN OPTION | WITH GRANT OPTION |\n\n## GRANT와 REVOKE 문법\n\n```\nGRANT  권한 [, 권한 ...] ON 객체 TO   사용자 [WITH GRANT OPTION];   -- 객체 권한\nREVOKE 권한 [, 권한 ...] ON 객체 FROM 사용자;\nGRANT  시스템권한 TO   사용자 [WITH ADMIN OPTION];                 -- 시스템 권한\nREVOKE 시스템권한 FROM 사용자;\n```\n\n- 부여는 `TO`, 회수는 `FROM`이다. 권한 여러 개, 사용자 여러 명을 쉼표로 나열할 수 있다.\n- 받는 대상에 `PUBLIC`을 쓰면 모든 사용자에게 부여된다.\n\n## WITH GRANT OPTION과 WITH ADMIN OPTION\n두 옵션 모두 받은 권한을 다른 사용자에게 다시 줄 수 있게 한다. 차이는 **회수할 때** 나타난다. A가 옵션과 함께 권한을 받아 B에게 다시 준 뒤, 관리자가 A에게서 권한을 회수하는 상황을 보자.\n\n| 옵션 | 쓰는 권한 | A에게서 회수하면 B는? |\n|---|---|---|\n| WITH GRANT OPTION | 객체 권한 | B의 권한도 **함께 회수된다** (연쇄 회수) |\n| WITH ADMIN OPTION | 시스템 권한 | B의 권한은 **그대로 남는다** |\n\n```\n-- 객체 권한: 연쇄 회수\nGRANT SELECT ON 사원 TO A WITH GRANT OPTION;   -- 소유자가 A에게\nGRANT SELECT ON scott.사원 TO B;               -- A가 B에게\nREVOKE SELECT ON 사원 FROM A;                  -- 소유자가 회수 → A, B 모두 SELECT 불가\n\n-- 시스템 권한: 연쇄 회수 없음\nGRANT CREATE TABLE TO A WITH ADMIN OPTION;     -- 관리자가 A에게\nGRANT CREATE TABLE TO B;                       -- A가 B에게\nREVOKE CREATE TABLE FROM A;                    -- 관리자가 회수 → A만 불가, B는 유지\n```\n\n시스템 권한을 회수해도 그 권한으로 이미 만든 테이블은 사라지지 않는다.\n\n> 암기: GRANT OPTION = 객체 권한 = 같이 회수. ADMIN OPTION = 시스템 권한 = 남는다. 부여는 TO, 회수는 FROM.",
   "keyPoints": [
    "새 사용자는 권한이 없으며, 접속하려면 CREATE SESSION 권한이 필요하다",
    "시스템 권한(CREATE TABLE 등)은 DB 전체 작업, 객체 권한(SELECT ON 사원 등)은 특정 객체에 대한 작업 권한이다",
    "GRANT 권한 ON 객체 TO 사용자 / REVOKE 권한 ON 객체 FROM 사용자",
    "WITH GRANT OPTION(객체 권한)으로 받은 사용자에게서 회수하면, 그가 다시 준 권한도 연쇄 회수된다",
    "WITH ADMIN OPTION(시스템 권한)으로 받은 사용자에게서 회수해도, 그가 다시 준 권한은 남는다",
    "PUBLIC에게 부여하면 모든 사용자에게 부여된다"
   ],
   "sources": [
    {
     "title": "Oracle Database 19c SQL Language Reference - GRANT",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/GRANT.html"
    },
    {
     "title": "Oracle Database 19c SQL Language Reference - REVOKE",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/REVOKE.html"
    },
    {
     "title": "Oracle Database 19c Security Guide - Revokes of Privileges and Roles from a User",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/dbseg/revokes-privileges-and-roles-user.html"
    }
   ]
  },
  {
   "id": "sq2-u03-c08",
   "summary": "ROLE은 여러 권한을 하나로 묶은 이름 있는 권한 집합으로, 롤 생성 → 롤에 권한 부여 → 사용자에게 롤 부여 순서로 쓴다. Oracle 기본 롤 CONNECT(접속)와 RESOURCE(객체 생성)의 내용, 롤 회수 시 남는 권한이 출제된다.",
   "body": "## ROLE이란\n**롤(ROLE)**은 여러 권한을 하나로 묶어 이름을 붙인 권한 집합이다. 사용자 100명에게 같은 권한 10개를 직접 주면 GRANT를 1,000번 해야 하지만, 권한 10개를 롤 하나에 담아 두면 사용자마다 롤 하나만 부여하면 된다. 권한을 바꿀 때도 롤만 고치면 그 롤을 받은 모든 사용자에게 반영되므로 관리가 쉽다.\n\n## 사용 절차\n\n```\nCREATE ROLE 영업롤;                             -- 1. 롤 생성\nGRANT CREATE SESSION, CREATE TABLE TO 영업롤;   -- 2. 롤에 시스템 권한 부여\nGRANT SELECT, INSERT ON 주문 TO 영업롤;          --    롤에 객체 권한 부여\nGRANT 영업롤 TO kim, lee;                        -- 3. 사용자에게 롤 부여\nREVOKE 영업롤 FROM lee;                          -- 롤 회수: 담긴 권한이 한꺼번에 회수\nDROP ROLE 영업롤;                                -- 롤 삭제\n```\n\n```fig 롤을 통한 권한 부여: 권한을 롤에 담고, 사용자에게는 롤 하나만 부여한다\n<svg viewBox=\"0 0 400 252\">\n  <text class=\"t-l t-sm t-pencil\" x=\"8\" y=\"14\">시스템 권한</text>\n  <rect class=\"f-soft\" x=\"8\" y=\"24\" width=\"130\" height=\"26\"/><text class=\"t-sm\" x=\"73\" y=\"37\">CREATE SESSION</text>\n  <rect class=\"f-soft\" x=\"8\" y=\"56\" width=\"130\" height=\"26\"/><text class=\"t-sm\" x=\"73\" y=\"69\">CREATE TABLE</text>\n  <text class=\"t-l t-sm t-pencil\" x=\"8\" y=\"100\">객체 권한</text>\n  <rect class=\"f-soft\" x=\"8\" y=\"110\" width=\"130\" height=\"26\"/><text class=\"t-sm\" x=\"73\" y=\"123\">SELECT ON 주문</text>\n  <rect class=\"f-soft\" x=\"8\" y=\"142\" width=\"130\" height=\"26\"/><text class=\"t-sm\" x=\"73\" y=\"155\">INSERT ON 주문</text>\n  <line x1=\"138\" y1=\"37\" x2=\"175\" y2=\"84\" marker-end=\"url(#bb-ar)\"/>\n  <line x1=\"138\" y1=\"69\" x2=\"175\" y2=\"92\" marker-end=\"url(#bb-ar)\"/>\n  <line x1=\"138\" y1=\"123\" x2=\"175\" y2=\"104\" marker-end=\"url(#bb-ar)\"/>\n  <line x1=\"138\" y1=\"155\" x2=\"175\" y2=\"112\" marker-end=\"url(#bb-ar)\"/>\n  <rect class=\"f-blue w2\" x=\"176\" y=\"72\" width=\"88\" height=\"52\"/>\n  <text class=\"t-b\" x=\"220\" y=\"90\">영업롤</text>\n  <text class=\"t-sm t-pencil\" x=\"220\" y=\"108\">권한 묶음</text>\n  <line x1=\"264\" y1=\"90\" x2=\"315\" y2=\"64\" marker-end=\"url(#bb-ar)\"/>\n  <line x1=\"264\" y1=\"106\" x2=\"315\" y2=\"132\" marker-end=\"url(#bb-ar)\"/>\n  <rect class=\"f-soft\" x=\"316\" y=\"44\" width=\"72\" height=\"34\"/><text x=\"352\" y=\"61\">kim</text>\n  <rect class=\"f-soft\" x=\"316\" y=\"118\" width=\"72\" height=\"34\"/><text x=\"352\" y=\"135\">lee</text>\n  <text class=\"t-sm t-pencil\" x=\"352\" y=\"94\">사용자</text>\n  <text class=\"t-l t-sm\" x=\"8\" y=\"194\">① CREATE ROLE 영업롤 : 롤 생성</text>\n  <text class=\"t-l t-sm\" x=\"8\" y=\"214\">② GRANT 권한 TO 영업롤 : 롤에 권한 부여</text>\n  <text class=\"t-l t-sm\" x=\"8\" y=\"234\">③ GRANT 영업롤 TO kim, lee : 사용자에게 롤 부여</text>\n</svg>\n```\n\n- 롤에는 시스템 권한과 객체 권한을 모두 담을 수 있고, **다른 롤도 부여할 수 있다**(롤 안의 롤).\n- 롤을 사용자에게 줄 때 `WITH ADMIN OPTION`을 붙이면 받은 사용자가 그 롤을 다른 사용자에게 줄 수 있다.\n- 객체 권한을 **롤에게** 줄 때는 `WITH GRANT OPTION`을 쓸 수 없다. WITH GRANT OPTION은 사용자나 PUBLIC에게 줄 때만 쓸 수 있다.\n- 롤에서 권한을 회수하면 그 롤을 가진 사용자는 즉시 그 권한을 쓸 수 없게 된다.\n\n## 롤로 받은 권한과 직접 받은 권한\n사용자가 롤을 통해 받은 권한과 GRANT로 직접 받은 권한은 따로 관리된다.\n\n| 상황 | 결과 |\n|---|---|\n| kim이 롤 R1(CREATE SESSION, CREATE TABLE)과 직접 받은 CREATE VIEW를 가짐 → `REVOKE R1 FROM kim;` | kim에게는 직접 받은 CREATE VIEW만 남는다 |\n| 롤 R1에 사원 SELECT, INSERT가 있고 lee가 R1과 함께 INSERT를 직접 받음 → `REVOKE INSERT ON 사원 FROM R1;` | R1만 가진 사용자는 INSERT 불가, lee는 직접 받은 INSERT로 계속 입력 가능 |\n\n## Oracle 기본 롤\nOracle은 설치 시 미리 정의된 롤을 제공한다(19c 기준).\n\n| 롤 | 포함 권한 |\n|---|---|\n| CONNECT | CREATE SESSION (데이터베이스 접속). 예전 버전에는 더 많은 권한이 있었으나 현재는 이 하나다 |\n| RESOURCE | CREATE TABLE, CREATE SEQUENCE, CREATE PROCEDURE, CREATE TRIGGER, CREATE TYPE, CREATE CLUSTER, CREATE INDEXTYPE, CREATE OPERATOR (객체 생성 권한) |\n| DBA | ANY 권한을 포함한 대부분의 시스템 권한 |\n\n```\nGRANT CONNECT, RESOURCE TO kim;   -- 접속 + 테이블 등 객체 생성\n```\n\nCONNECT와 RESOURCE는 이전 버전과의 호환을 위해 제공되며, Oracle은 실제 운영에서는 필요한 권한만 담은 롤을 직접 설계해 쓰도록 권장한다.\n\n> 암기: 롤 = 권한 묶음. CREATE ROLE → 롤에 GRANT → 사용자에게 GRANT 롤. CONNECT = 접속(CREATE SESSION), RESOURCE = 객체 생성(CREATE TABLE 등).",
   "keyPoints": [
    "롤은 여러 권한을 묶은 이름 있는 권한 집합으로, 권한 관리를 단순하게 한다",
    "절차: CREATE ROLE → 롤에 권한 GRANT → 사용자에게 롤 GRANT, 회수는 REVOKE 롤 FROM 사용자",
    "롤에는 다른 롤도 부여할 수 있지만, 객체 권한을 롤에 줄 때 WITH GRANT OPTION은 쓸 수 없다",
    "롤을 회수하면 롤에 담긴 권한만 사라지고 직접 받은 권한은 남는다",
    "Oracle 기본 롤: CONNECT는 CREATE SESSION, RESOURCE는 CREATE TABLE·CREATE SEQUENCE·CREATE PROCEDURE 등 객체 생성 권한"
   ],
   "sources": [
    {
     "title": "Oracle Database 19c Security Guide - Predefined Roles in an Oracle Database Installation",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/dbseg/predefined-roles-oracle-database-installation.html"
    },
    {
     "title": "Oracle Database 19c SQL Language Reference - GRANT",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/GRANT.html"
    },
    {
     "title": "Oracle Database 19c SQL Language Reference - REVOKE",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/REVOKE.html"
    }
   ]
  }
 ],
 "questions": [
  {
   "id": "sq2-u02-c12-q1",
   "conceptId": "sq2-u02-c12",
   "type": "mc",
   "stem": "다음 사원 테이블에 SQL을 실행했을 때 결과에 나오는 사원명의 순서로 옳은 것은? (Oracle)",
   "code": "[사원]\n사원번호 | 사원명 | 관리자번호\n---------+--------+-----------\n1        | 김대표 | NULL\n2        | 이부장 | 1\n3        | 박부장 | 1\n4        | 최과장 | 2\n5        | 정대리 | 4\n6        | 한과장 | 3\n7        | 강대리 | 2\n\nSELECT 사원명\nFROM 사원\nSTART WITH 관리자번호 IS NULL\nCONNECT BY PRIOR 사원번호 = 관리자번호\nORDER SIBLINGS BY 사원번호 DESC;",
   "choices": [
    "김대표, 이부장, 최과장, 정대리, 강대리, 박부장, 한과장",
    "김대표, 박부장, 이부장, 한과장, 강대리, 최과장, 정대리",
    "김대표, 박부장, 한과장, 이부장, 강대리, 최과장, 정대리",
    "강대리, 한과장, 정대리, 최과장, 박부장, 이부장, 김대표"
   ],
   "answer": 2,
   "explanation": "루트 김대표의 자식(이부장 2, 박부장 3)을 사원번호 내림차순으로 정렬하면 박부장이 먼저이고, 박부장 아래 한과장을 모두 펼친 뒤 이부장으로 넘어간다. 이부장의 자식은 강대리(7), 최과장(4) 순이고 최과장 아래 정대리가 이어진다. ORDER SIBLINGS BY는 형제끼리만 정렬하므로 계층 구조가 유지되며, 단계별로 모아 나열하거나 전체를 사원번호로 정렬한 순서가 아니다.",
   "difficulty": 2
  },
  {
   "id": "sq2-u02-c12-q2",
   "conceptId": "sq2-u02-c12",
   "type": "mc",
   "stem": "다음 사원 테이블에 SQL을 실행한 결과로 옳은 것은? (Oracle, 괄호 안은 LEVEL)",
   "code": "[사원]\n사원번호 | 사원명 | 관리자번호\n---------+--------+-----------\n1        | 김대표 | NULL\n2        | 이부장 | 1\n3        | 박부장 | 1\n4        | 최과장 | 2\n5        | 정대리 | 4\n6        | 한과장 | 3\n7        | 강대리 | 2\n\nSELECT 사원명, LEVEL\nFROM 사원\nSTART WITH 사원명 = '정대리'\nCONNECT BY PRIOR 관리자번호 = 사원번호;",
   "choices": [
    "정대리(1), 최과장(2), 이부장(3), 김대표(4)의 4행",
    "정대리(1)의 1행 (정대리 아래에 부하가 없으므로)",
    "정대리(4), 최과장(3), 이부장(2), 김대표(1)의 4행",
    "김대표(1), 이부장(2), 최과장(3), 정대리(4)의 4행"
   ],
   "answer": 0,
   "explanation": "PRIOR 관리자번호 = 사원번호는 방금 읽은 행의 관리자번호를 사원번호로 가진 행, 즉 상사를 찾아 올라가는 역방향 전개다. 시작 행 정대리가 LEVEL 1이고 최과장, 이부장, 김대표 순으로 LEVEL이 1씩 늘어난다. LEVEL은 조직상의 높이가 아니라 START WITH 행으로부터의 단계이므로 김대표가 4가 된다.",
   "difficulty": 2
  },
  {
   "id": "sq2-u02-c12-q3",
   "conceptId": "sq2-u02-c12",
   "type": "mc",
   "stem": "다음 사원 테이블에서 (가)와 (나)의 결과 행 수로 옳은 것은? (Oracle)",
   "code": "[사원]\n사원번호 | 사원명 | 관리자번호\n---------+--------+-----------\n1        | 김대표 | NULL\n2        | 이부장 | 1\n3        | 박부장 | 1\n4        | 최과장 | 2\n5        | 정대리 | 4\n6        | 한과장 | 3\n7        | 강대리 | 2\n\n(가) SELECT 사원명 FROM 사원\n     WHERE 사원명 <> '이부장'\n     START WITH 관리자번호 IS NULL\n     CONNECT BY PRIOR 사원번호 = 관리자번호;\n\n(나) SELECT 사원명 FROM 사원\n     START WITH 관리자번호 IS NULL\n     CONNECT BY PRIOR 사원번호 = 관리자번호\n            AND 사원명 <> '이부장';",
   "choices": [
    "(가) 6행, (나) 3행",
    "(가) 3행, (나) 3행",
    "(가) 6행, (나) 6행",
    "(가) 3행, (나) 6행"
   ],
   "answer": 0,
   "explanation": "(가)의 WHERE 조건은 계층 전개가 끝난 뒤 행마다 적용되므로 이부장 한 행만 빠지고 그 아래 최과장, 정대리, 강대리는 남아 6행이다. (나)는 CONNECT BY 조건에 이부장을 제외하는 조건이 있어 이부장이 김대표에게 연결되지 않고, 이부장 아래 가지 전체가 빠져 김대표, 박부장, 한과장의 3행이다.",
   "difficulty": 3
  },
  {
   "id": "sq2-u02-c12-q4",
   "conceptId": "sq2-u02-c12",
   "type": "mc",
   "stem": "다음 사원 테이블에 SQL을 실행한 결과 값으로 옳은 것은? (Oracle)",
   "code": "[사원]\n사원번호 | 사원명 | 관리자번호\n---------+--------+-----------\n1        | 김대표 | NULL\n2        | 이부장 | 1\n3        | 박부장 | 1\n4        | 최과장 | 2\n5        | 정대리 | 4\n6        | 한과장 | 3\n7        | 강대리 | 2\n\nSELECT SYS_CONNECT_BY_PATH(사원명, '/') AS 경로\nFROM 사원\nWHERE 사원명 = '정대리'\nSTART WITH 관리자번호 IS NULL\nCONNECT BY PRIOR 사원번호 = 관리자번호;",
   "choices": [
    "김대표/이부장/최과장/정대리",
    "/김대표/이부장/최과장/정대리",
    "/정대리/최과장/이부장/김대표",
    "/정대리"
   ],
   "answer": 1,
   "explanation": "SYS_CONNECT_BY_PATH는 루트부터 현재 행까지의 값을 구분자로 이어 붙이며, 각 값 앞에 구분자가 붙으므로 맨 앞에도 '/'가 온다. WHERE 조건은 계층 전개가 끝난 뒤 적용되므로 정대리 행만 남아도 경로는 루트 김대표부터 계산된 값 그대로다.",
   "difficulty": 2
  },
  {
   "id": "sq2-u02-c12-q5",
   "conceptId": "sq2-u02-c12",
   "type": "mc",
   "stem": "다음 사원 테이블에 SQL을 실행한 결과에 대한 설명으로 옳은 것은? (Oracle)",
   "code": "[사원]\n사원번호 | 사원명 | 관리자번호\n---------+--------+-----------\n1        | 김대표 | NULL\n2        | 이부장 | 1\n3        | 박부장 | 1\n4        | 최과장 | 2\n5        | 정대리 | 4\n6        | 한과장 | 3\n7        | 강대리 | 2\n\nSELECT 사원명, CONNECT_BY_ROOT 사원명 AS 루트, LEVEL AS LV\nFROM 사원\nWHERE CONNECT_BY_ISLEAF = 1\nSTART WITH 관리자번호 = 1\nCONNECT BY PRIOR 사원번호 = 관리자번호;",
   "choices": [
    "결과는 3행이고, 정대리 행의 루트는 김대표, LV는 4이다",
    "결과는 4행이며 김대표 행이 포함된다",
    "결과는 3행이고, 한과장 행의 LV는 3이다",
    "결과는 3행이고, 정대리 행의 루트는 이부장, LV는 3이다"
   ],
   "answer": 3,
   "explanation": "START WITH 관리자번호 = 1이므로 이부장과 박부장이 각각 LEVEL 1인 루트가 되고 김대표는 결과에 나오지 않는다. 리프 행은 정대리(이부장-최과장-정대리, LV 3), 강대리(이부장 아래, LV 2), 한과장(박부장 아래, LV 2)의 3개다. CONNECT_BY_ROOT는 그 행이 속한 계층의 루트 값을 돌려주므로 정대리의 루트는 이부장이다.",
   "difficulty": 3
  },
  {
   "id": "sq2-u02-c12-q6",
   "conceptId": "sq2-u02-c12",
   "type": "mc",
   "stem": "계층형 질의에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "ORDER SIBLINGS BY는 같은 부모를 가진 형제 행끼리 정렬하므로 계층 구조가 유지된다",
    "WHERE 절로 어떤 행을 제외하면 그 행의 하위 행도 모두 결과에서 제외된다",
    "데이터에 순환이 있으면 오류가 나며, CONNECT BY 절에 NOCYCLE을 쓰면 순환이 있어도 결과를 반환한다",
    "SQL Server는 재귀 CTE로 계층을 전개하며 앵커 멤버와 재귀 멤버를 UNION ALL로 연결한다"
   ],
   "answer": 1,
   "explanation": "WHERE 조건은 계층 전개가 끝난 뒤 각 행에 개별적으로 적용되므로, 걸러진 행의 하위 행은 그대로 남는다. 가지 전체를 잘라 내려면 조건을 CONNECT BY 절에 넣어야 한다. 나머지 설명은 모두 맞다.",
   "difficulty": 1
  },
  {
   "id": "sq2-u02-c13-q1",
   "conceptId": "sq2-u02-c13",
   "type": "mc",
   "stem": "다음 사원 테이블에 SQL을 실행했을 때 결과 행 수는?",
   "code": "[사원]\n사원번호 | 사원명 | 관리자번호\n---------+--------+-----------\n1        | 김대표 | NULL\n2        | 이부장 | 1\n3        | 박부장 | 1\n4        | 최과장 | 2\n5        | 정대리 | 4\n6        | 한과장 | 3\n7        | 강대리 | 2\n\nSELECT A.사원명, B.사원명 AS 관리자명\nFROM 사원 A, 사원 B\nWHERE A.관리자번호 = B.사원번호;",
   "choices": [
    "6행",
    "7행",
    "5행",
    "49행"
   ],
   "answer": 0,
   "explanation": "A.관리자번호 = B.사원번호를 만족하는 짝은 관리자번호가 있는 사원 6명(이부장~강대리)에 대해 하나씩 생긴다. 김대표는 관리자번호가 NULL이어서 어떤 행과도 같지 않으므로 빠진다. 49행은 조인 조건이 없을 때의 카티션 곱이다.",
   "difficulty": 1
  },
  {
   "id": "sq2-u02-c13-q2",
   "conceptId": "sq2-u02-c13",
   "type": "mc",
   "stem": "다음 사원 테이블에 SQL을 실행한 결과에 대한 설명으로 옳은 것은?",
   "code": "[사원]\n사원번호 | 사원명 | 관리자번호\n---------+--------+-----------\n1        | 김대표 | NULL\n2        | 이부장 | 1\n3        | 박부장 | 1\n4        | 최과장 | 2\n5        | 정대리 | 4\n6        | 한과장 | 3\n7        | 강대리 | 2\n\nSELECT A.사원명, B.사원명 AS 관리자명\nFROM 사원 A LEFT OUTER JOIN 사원 B\n  ON A.관리자번호 = B.사원번호;",
   "choices": [
    "결과는 6행이며, 김대표는 결과에 나오지 않는다",
    "결과는 7행이며, 김대표 행의 관리자명은 김대표이다",
    "결과는 8행이며, 관리자명이 NULL인 행이 2개이다",
    "결과는 7행이며, 김대표 행의 관리자명은 NULL이다"
   ],
   "answer": 3,
   "explanation": "LEFT OUTER JOIN은 왼쪽(A) 테이블의 행을 모두 남기므로 7행이 나온다. 김대표는 관리자번호가 NULL이라 짝이 되는 B 행이 없고, 이때 B 쪽 칼럼인 관리자명은 NULL로 채워진다. INNER JOIN이었다면 김대표가 빠진 6행이 된다.",
   "difficulty": 2
  },
  {
   "id": "sq2-u02-c13-q3",
   "conceptId": "sq2-u02-c13",
   "type": "mc",
   "stem": "다음 사원 테이블에 SQL을 실행했을 때 결과 행 수는?",
   "code": "[사원]\n사원번호 | 사원명 | 관리자번호\n---------+--------+-----------\n1        | 김대표 | NULL\n2        | 이부장 | 1\n3        | 박부장 | 1\n4        | 최과장 | 2\n5        | 정대리 | 4\n6        | 한과장 | 3\n7        | 강대리 | 2\n\nSELECT A.사원명, B.사원명 AS 관리자, C.사원명 AS 차상위자\nFROM 사원 A, 사원 B, 사원 C\nWHERE A.관리자번호 = B.사원번호\n  AND B.관리자번호 = C.사원번호;",
   "choices": [
    "3행",
    "4행",
    "6행",
    "7행"
   ],
   "answer": 1,
   "explanation": "두 조건을 모두 만족하려면 관리자와 관리자의 관리자가 모두 있어야 한다. 최과장(이부장, 김대표), 정대리(최과장, 이부장), 한과장(박부장, 김대표), 강대리(이부장, 김대표)의 4행이다. 이부장과 박부장은 관리자 김대표의 관리자번호가 NULL이라 두 번째 조건에서 빠지고, 김대표는 첫 번째 조건에서 빠진다.",
   "difficulty": 2
  },
  {
   "id": "sq2-u02-c13-q4",
   "conceptId": "sq2-u02-c13",
   "type": "mc",
   "stem": "다음 사원 테이블에 SQL을 실행한 결과에 대한 설명으로 옳은 것은?",
   "code": "[사원]\n사원번호 | 사원명 | 관리자번호\n---------+--------+-----------\n1        | 김대표 | NULL\n2        | 이부장 | 1\n3        | 박부장 | 1\n4        | 최과장 | 2\n5        | 정대리 | 4\n6        | 한과장 | 3\n7        | 강대리 | 2\n\nSELECT A.사원명 AS X, B.사원명 AS Y\nFROM 사원 A, 사원 B\nWHERE A.사원번호 = B.관리자번호;",
   "choices": [
    "X 칼럼에는 사원, Y 칼럼에는 그 사원의 관리자가 나온다",
    "김대표는 관리자번호가 NULL이므로 X 칼럼에 나오지 않는다",
    "X 칼럼에는 관리자, Y 칼럼에는 그 관리자의 직속 부하가 나온다",
    "X와 Y에 같은 사원이 함께 나오는 행이 7개 생긴다"
   ],
   "answer": 2,
   "explanation": "조건 A.사원번호 = B.관리자번호는 B의 관리자가 A라는 뜻이므로 A가 관리자, B가 부하 역할이다. 그래서 X에는 김대표, 이부장 등 관리자가 나오고 Y에는 그 직속 부하가 나온다(6행). 김대표는 부하가 있으므로 X 칼럼에 나온다.",
   "difficulty": 2
  },
  {
   "id": "sq2-u02-c13-q5",
   "conceptId": "sq2-u02-c13",
   "type": "mc",
   "stem": "셀프 조인에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "같은 테이블을 두 번 사용하므로 서로 다른 테이블 별칭을 붙여 구분해야 한다",
    "관리자가 없는 최상위 사원까지 결과에 포함하려면 OUTER JOIN을 사용한다",
    "셀프 조인은 조인한 횟수만큼의 단계만 연결하므로, 단계 수를 모르는 전체 계층 전개에는 계층형 질의가 적합하다",
    "셀프 조인은 FROM 절에 테이블을 한 번만 쓰고 WHERE 절의 칼럼 앞에 PRIOR를 붙여 작성한다"
   ],
   "answer": 3,
   "explanation": "PRIOR는 Oracle 계층형 질의의 CONNECT BY 절에서 쓰는 연산자이고, 셀프 조인은 같은 테이블을 FROM 절에 두 번 이상 쓰고 별칭으로 구분하는 일반 조인이다. 나머지 설명은 모두 맞다.",
   "difficulty": 1
  },
  {
   "id": "sq2-u02-c14-q1",
   "conceptId": "sq2-u02-c14",
   "type": "mc",
   "stem": "다음 판매 테이블에 SQL을 실행한 결과에 대한 설명으로 옳은 것은? (Oracle)",
   "code": "[판매]\n지역 | 분기 | 담당자 | 매출\n-----+------+--------+-----\n서울 | Q1   | 김     | 100\n서울 | Q1   | 이     | 50\n서울 | Q2   | 김     | 200\n부산 | Q1   | 박     | 80\n부산 | Q2   | 박     | 120\n부산 | Q2   | 최     | 30\n\nSELECT *\nFROM (SELECT 지역, 분기, 매출 FROM 판매)\nPIVOT (SUM(매출) FOR 분기 IN ('Q1' AS Q1, 'Q2' AS Q2));",
   "choices": [
    "결과는 2행이며, 부산 행의 Q2 값은 120이다",
    "결과는 2행이며, 부산 행의 Q2 값은 150이다",
    "결과는 6행이며, 각 행에 Q1과 Q2 중 한 칸만 값이 있다",
    "결과는 2행이며, 서울 행의 Q1 값은 100이다"
   ],
   "answer": 1,
   "explanation": "인라인 뷰가 지역, 분기, 매출만 고르므로 PIVOT에서 언급되지 않은 지역만 그룹 기준이 되어 서울, 부산 2행이 나온다. 부산의 Q2는 120 + 30 = 150, 서울의 Q1은 100 + 50 = 150이다.",
   "difficulty": 2
  },
  {
   "id": "sq2-u02-c14-q2",
   "conceptId": "sq2-u02-c14",
   "type": "mc",
   "stem": "다음 판매 테이블에 인라인 뷰 없이 PIVOT을 실행했을 때 결과 행 수는? (Oracle)",
   "code": "[판매]\n지역 | 분기 | 담당자 | 매출\n-----+------+--------+-----\n서울 | Q1   | 김     | 100\n서울 | Q1   | 이     | 50\n서울 | Q2   | 김     | 200\n부산 | Q1   | 박     | 80\n부산 | Q2   | 박     | 120\n부산 | Q2   | 최     | 30\n\nSELECT *\nFROM 판매\nPIVOT (SUM(매출) FOR 분기 IN ('Q1' AS Q1, 'Q2' AS Q2));",
   "choices": [
    "2행",
    "3행",
    "4행",
    "6행"
   ],
   "answer": 2,
   "explanation": "PIVOT 절에서 언급하지 않은 칼럼은 지역과 담당자이므로 (지역, 담당자) 조합이 그룹 기준이 된다. 조합은 (서울, 김), (서울, 이), (부산, 박), (부산, 최)의 4개라 4행이 나온다. 지역별 2행을 얻으려면 인라인 뷰로 담당자 칼럼을 빼야 한다.",
   "difficulty": 2
  },
  {
   "id": "sq2-u02-c14-q3",
   "conceptId": "sq2-u02-c14",
   "type": "mc",
   "stem": "다음 SQL의 결과 칼럼 이름으로 옳은 것은? (Oracle)",
   "code": "SELECT *\nFROM (SELECT 지역, 분기, 매출 FROM 판매)\nPIVOT (SUM(매출) AS S FOR 분기 IN ('Q1' AS A, 'Q2' AS B));",
   "choices": [
    "지역, S_A, S_B",
    "지역, A, B",
    "지역, Q1_S, Q2_S",
    "지역, A_S, B_S"
   ],
   "answer": 3,
   "explanation": "집계 함수에 별칭(S)을 주면 새 칼럼 이름은 IN 목록 값의 이름(여기서는 별칭 A, B) 뒤에 밑줄과 집계 별칭을 붙인 A_S, B_S가 된다. IN 값에 별칭이 있으므로 원래 값 Q1, Q2는 이름에 쓰이지 않는다.",
   "difficulty": 2
  },
  {
   "id": "sq2-u02-c14-q4",
   "conceptId": "sq2-u02-c14",
   "type": "mc",
   "stem": "다음 실적 테이블에 (가), (나)를 실행했을 때 결과 행 수로 옳은 것은? (Oracle)",
   "code": "[실적]\n사원 | Q1   | Q2 | Q3\n-----+------+----+-----\nA    | 10   | 20 | NULL\nB    | NULL | 15 | 25\n\n(가) SELECT * FROM 실적\n     UNPIVOT (실적 FOR 분기 IN (Q1, Q2, Q3));\n\n(나) SELECT * FROM 실적\n     UNPIVOT INCLUDE NULLS (실적 FOR 분기 IN (Q1, Q2, Q3));",
   "choices": [
    "(가) 4행, (나) 6행",
    "(가) 6행, (나) 6행",
    "(가) 6행, (나) 4행",
    "(가) 2행, (나) 6행"
   ],
   "answer": 0,
   "explanation": "UNPIVOT은 사원마다 Q1, Q2, Q3 세 칸을 행으로 펼치므로 최대 6행이 된다. 옵션을 생략하면 EXCLUDE NULLS가 적용되어 NULL인 두 칸(A의 Q3, B의 Q1)이 빠져 (가)는 4행이고, INCLUDE NULLS를 쓴 (나)는 6행이다.",
   "difficulty": 2
  },
  {
   "id": "sq2-u02-c14-q5",
   "conceptId": "sq2-u02-c14",
   "type": "mc",
   "stem": "PIVOT과 UNPIVOT에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "UNPIVOT은 별도 옵션이 없으면 값이 NULL인 칸도 행으로 만들어 결과에 포함한다",
    "PIVOT은 PIVOT 절에서 언급하지 않은 나머지 칼럼을 기준으로 암묵적으로 그룹화한다",
    "PIVOT의 IN 목록에 없는 값은 결과의 칼럼으로 만들어지지 않는다",
    "PIVOT은 GROUP BY와 CASE 식을 조합한 집계 문장으로 같은 결과를 만들 수 있다"
   ],
   "answer": 0,
   "explanation": "UNPIVOT의 기본값은 EXCLUDE NULLS이므로 NULL인 칸은 행으로 만들지 않는다. NULL 칸까지 포함하려면 INCLUDE NULLS를 명시해야 한다. 나머지 설명은 모두 맞다.",
   "difficulty": 1
  },
  {
   "id": "sq2-u02-c15-q1",
   "conceptId": "sq2-u02-c15",
   "type": "mc",
   "stem": "다음 SQL의 실행 결과로 옳은 것은? (Oracle)",
   "code": "SELECT REGEXP_SUBSTR('ABC-123-DEF-456', '[0-9]+', 1, 2) FROM DUAL;",
   "choices": [
    "123",
    "DEF",
    "123456",
    "456"
   ],
   "answer": 3,
   "explanation": "'[0-9]+'는 숫자가 1개 이상 이어진 부분과 일치하며, 원본에서는 '123'과 '456'이 차례로 일치한다. 시작위치 1부터 찾아 두 번째(occurrence 2) 일치를 돌려주므로 '456'이다. 패턴이 숫자이므로 'DEF'는 일치 대상이 아니다.",
   "difficulty": 1
  },
  {
   "id": "sq2-u02-c15-q2",
   "conceptId": "sq2-u02-c15",
   "type": "mc",
   "stem": "다음 (가), (나)의 실행 결과로 옳은 것은? (Oracle)",
   "code": "(가) SELECT REGEXP_REPLACE('a1b22c333', '[0-9]+', '#') FROM DUAL;\n(나) SELECT REGEXP_REPLACE('a1b22c333', '[0-9]+', '#', 1, 2) FROM DUAL;",
   "choices": [
    "(가) a#b##c###  (나) a1b#2c333",
    "(가) a#b22c333  (나) a1b#c333",
    "(가) a#b#c#  (나) a1b#c333",
    "(가) a#b#c#  (나) a#b#c333"
   ],
   "answer": 2,
   "explanation": "'[0-9]+'는 이어진 숫자 덩어리 전체(1, 22, 333)와 한 번에 일치한다. (가)는 몇번째 인수를 생략했으므로 모든 일치 부분을 '#'로 바꿔 a#b#c#이 되고, (나)는 두 번째 일치인 22만 바꿔 a1b#c333이 된다.",
   "difficulty": 2
  },
  {
   "id": "sq2-u02-c15-q3",
   "conceptId": "sq2-u02-c15",
   "type": "mc",
   "stem": "다음 SQL의 실행 결과 (A, B)로 옳은 것은? (Oracle)",
   "code": "SELECT REGEXP_COUNT('banana', 'an') AS A,\n       REGEXP_INSTR('banana', 'an', 1, 2) AS B\nFROM DUAL;",
   "choices": [
    "A = 2, B = 4",
    "A = 2, B = 2",
    "A = 3, B = 4",
    "A = 2, B = 6"
   ],
   "answer": 0,
   "explanation": "'banana'에서 'an'은 2~3번째, 4~5번째 글자의 두 번 일치하므로 REGEXP_COUNT는 2다. REGEXP_INSTR의 네 번째 인수 2는 두 번째 일치를 뜻하고, 반환옵션을 생략하면 일치 부분의 첫 글자 위치를 돌려주므로 4다. 6은 반환옵션을 1로 줬을 때(일치 다음 위치)의 값이다.",
   "difficulty": 2
  },
  {
   "id": "sq2-u02-c15-q4",
   "conceptId": "sq2-u02-c15",
   "type": "mc",
   "stem": "다음 상품 테이블에 SQL을 실행했을 때 결과 행 수는? (Oracle)",
   "code": "[상품]\n코드\n------\nAB123\nAB12\nABC123\nA1234\nXY999\nXY9999\n\nSELECT 코드 FROM 상품\nWHERE REGEXP_LIKE(코드, '^[A-Z]{2}[0-9]{3}$');",
   "choices": [
    "1행",
    "2행",
    "3행",
    "4행"
   ],
   "answer": 1,
   "explanation": "패턴은 시작(^)부터 영문 대문자 정확히 2개, 숫자 정확히 3개, 그리고 끝($)이어야 한다. AB123과 XY999만 해당한다. AB12는 숫자가 2개, ABC123은 대문자가 3개, A1234는 대문자가 1개라 불일치하고, XY9999는 숫자 3개 뒤에 문자열이 끝나지 않아 $ 조건에 걸린다.",
   "difficulty": 2
  },
  {
   "id": "sq2-u02-c15-q5",
   "conceptId": "sq2-u02-c15",
   "type": "mc",
   "stem": "Oracle 정규 표현식에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "`[^0-9]`는 숫자가 아닌 문자 하나와 일치한다",
    "`{2,}`는 앞 문자가 최대 2회까지 반복되는 경우와 일치한다",
    "REGEXP_INSTR은 일치하는 부분이 없으면 0을 반환한다",
    "match_param에 'i'를 지정하면 대소문자를 구분하지 않고 비교한다"
   ],
   "answer": 1,
   "explanation": "`{m,}`는 m회 이상을 뜻하므로 `{2,}`는 2회 이상 반복과 일치한다. 최대 횟수를 정하려면 `{m,n}`을 쓴다. 대괄호 맨 앞의 ^는 부정이고, REGEXP_INSTR과 REGEXP_COUNT는 일치가 없으면 0을 반환하며, 'i'는 대소문자 무시 옵션이다.",
   "difficulty": 1
  },
  {
   "id": "sq2-u03-c01-q1",
   "conceptId": "sq2-u03-c01",
   "type": "mc",
   "stem": "다음 SQL을 차례로 실행한 뒤 마지막 SELECT의 결과로 옳은 것은?",
   "code": "CREATE TABLE 상품 (코드 CHAR(2) PRIMARY KEY, 가격 NUMBER);\nINSERT INTO 상품 VALUES ('A1', 1000);\nINSERT INTO 상품 VALUES ('A2', 2000);\nINSERT INTO 상품 VALUES ('A3', 3000);\nUPDATE 상품 SET 가격 = 가격 + 500 WHERE 가격 >= 2000;\nDELETE FROM 상품 WHERE 가격 > 3000;\nSELECT COUNT(*), SUM(가격) FROM 상품;",
   "choices": [
    "2, 3500",
    "3, 7000",
    "1, 1000",
    "2, 3000"
   ],
   "answer": 0,
   "explanation": "UPDATE는 가격이 2000 이상인 A2, A3만 500씩 올려 각각 2500, 3500이 된다. 이어서 DELETE는 가격이 3000을 넘는 A3(3500)을 지우므로 A1(1000)과 A2(2500)가 남아 COUNT는 2, SUM은 3500이다. 각 문장이 앞 문장의 결과를 기준으로 실행된다는 점이 핵심이다.",
   "difficulty": 2
  },
  {
   "id": "sq2-u03-c01-q2",
   "conceptId": "sq2-u03-c01",
   "type": "mc",
   "stem": "다음 고객 테이블에 대한 INSERT 문 중 오류가 발생하는 것은?",
   "code": "CREATE TABLE 고객 (\n  ID   NUMBER PRIMARY KEY,\n  이름 VARCHAR2(10) NOT NULL,\n  전화 VARCHAR2(20)\n);",
   "choices": [
    "INSERT INTO 고객 (ID, 이름) VALUES (1, '김');",
    "INSERT INTO 고객 VALUES (2, '이', NULL);",
    "INSERT INTO 고객 (이름, ID) VALUES ('박', 3);",
    "INSERT INTO 고객 VALUES (4, '최');"
   ],
   "answer": 3,
   "explanation": "칼럼 목록을 생략하면 테이블의 모든 칼럼(3개)에 값을 줘야 하는데 값이 2개뿐이라 오류다. 칼럼 목록을 지정하면 빠진 칼럼(전화)에는 NULL이 들어가고, 목록의 순서가 정의 순서와 달라도 목록 순서대로 대응하므로 문제없다.",
   "difficulty": 1
  },
  {
   "id": "sq2-u03-c01-q3",
   "conceptId": "sq2-u03-c01",
   "type": "mc",
   "stem": "다음 SQL을 차례로 실행한 뒤 마지막 SELECT의 결과로 옳은 것은?",
   "code": "[사원]\n사번 | 부서 | 급여\n-----+------+-----\n1    | 10   | 300\n2    | 10   | 400\n3    | 20   | 500\n4    | 30   | 200\n\nUPDATE 사원 SET 급여 = 급여 + 100 WHERE 부서 = 10;\nUPDATE 사원 SET 급여 = 급여 * 2;\nDELETE FROM 사원 WHERE 급여 >= 1000;\nSELECT COUNT(*), SUM(급여) FROM 사원;",
   "choices": [
    "4, 2900",
    "2, 1200",
    "3, 2200",
    "1, 400"
   ],
   "answer": 1,
   "explanation": "첫 UPDATE로 부서 10의 급여가 400, 500이 된다. 두 번째 UPDATE는 WHERE가 없어 모든 행의 급여를 두 배로 만들어 800, 1000, 1000, 400이 된다. DELETE가 급여 1000 이상인 두 행을 지우므로 800과 400이 남아 2행, 합계 1200이다.",
   "difficulty": 2
  },
  {
   "id": "sq2-u03-c01-q4",
   "conceptId": "sq2-u03-c01",
   "type": "mc",
   "stem": "다음 주문 테이블에서 INSERT 문을 실행했을 때 고액주문 테이블에 입력되는 행 수는? (고액주문은 비어 있다)",
   "code": "[주문]\n번호 | 고객 | 금액\n-----+------+------\n1    | A    | 5000\n2    | B    | 12000\n3    | A    | 20000\n4    | C    | NULL\n5    | B    | 10000\n\nINSERT INTO 고액주문 (번호, 금액)\nSELECT 번호, 금액 FROM 주문 WHERE 금액 >= 10000;",
   "choices": [
    "1행",
    "2행",
    "3행",
    "4행"
   ],
   "answer": 2,
   "explanation": "서브쿼리 INSERT는 SELECT 결과 행이 모두 입력된다. 금액 >= 10000을 만족하는 행은 12000, 20000, 10000의 3행이다. 금액이 NULL인 행은 비교 결과가 참이 아니므로 제외된다.",
   "difficulty": 1
  },
  {
   "id": "sq2-u03-c01-q5",
   "conceptId": "sq2-u03-c01",
   "type": "mc",
   "stem": "DML에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "INSERT ~ SELECT 형식에서는 VALUES 절을 쓰지 않는다",
    "DELETE 문으로 테이블의 모든 행을 삭제해도 테이블 구조는 남는다",
    "UPDATE 문에서 WHERE 절을 생략하면 대상 행을 알 수 없어 오류가 발생한다",
    "Oracle에서 COMMIT 전에 변경한 내용은 다른 사용자에게 보이지 않는다"
   ],
   "answer": 2,
   "explanation": "UPDATE와 DELETE에서 WHERE 절을 생략하면 오류 없이 테이블의 모든 행이 대상이 된다. 나머지 설명은 모두 맞다.",
   "difficulty": 1
  },
  {
   "id": "sq2-u03-c02-q1",
   "conceptId": "sq2-u03-c02",
   "type": "mc",
   "stem": "다음 MERGE 문을 실행한 뒤 고객 테이블의 행 수와 포인트 합계로 옳은 것은? (Oracle)",
   "code": "[고객] (대상)\nID | 이름 | 포인트\n---+------+-------\n1  | 김   | 100\n2  | 이   | 200\n3  | 박   | 300\n\n[신규] (원본)\nID | 이름 | 포인트\n---+------+-------\n2  | 이   | 50\n3  | 박   | 70\n4  | 최   | 40\n\nMERGE INTO 고객 T\nUSING 신규 S\nON (T.ID = S.ID)\nWHEN MATCHED THEN\n  UPDATE SET T.포인트 = T.포인트 + S.포인트\nWHEN NOT MATCHED THEN\n  INSERT (ID, 이름, 포인트) VALUES (S.ID, S.이름, S.포인트);",
   "choices": [
    "3행, 720",
    "4행, 720",
    "3행, 760",
    "4행, 760"
   ],
   "answer": 3,
   "explanation": "ID 2, 3은 원본과 짝이 있어 포인트가 250, 370으로 수정되고, ID 4는 짝이 없어 새로 입력된다. 원본에 없는 ID 1(100)은 그대로다. 따라서 4행이고 합계는 100 + 250 + 370 + 40 = 760이다.",
   "difficulty": 2
  },
  {
   "id": "sq2-u03-c02-q2",
   "conceptId": "sq2-u03-c02",
   "type": "mc",
   "stem": "다음 MERGE 문을 실행한 뒤 고객 테이블의 행 수와 포인트 합계로 옳은 것은? (Oracle)",
   "code": "[고객] (대상)\nID | 이름 | 포인트\n---+------+-------\n1  | 김   | 100\n2  | 이   | 200\n3  | 박   | 300\n\n[신규] (원본)\nID | 이름 | 포인트\n---+------+-------\n2  | 이   | 50\n3  | 박   | 70\n4  | 최   | 40\n\nMERGE INTO 고객 T\nUSING 신규 S\nON (T.ID = S.ID)\nWHEN MATCHED THEN\n  UPDATE SET T.포인트 = T.포인트 + S.포인트;",
   "choices": [
    "4행, 760",
    "3행, 720",
    "3행, 600",
    "오류가 발생해 변화 없음"
   ],
   "answer": 1,
   "explanation": "WHEN NOT MATCHED 절은 생략할 수 있으며, 생략하면 짝이 없는 원본 행(ID 4)은 입력되지 않는다. ID 2, 3만 250, 370으로 수정되어 3행, 합계 100 + 250 + 370 = 720이다.",
   "difficulty": 2
  },
  {
   "id": "sq2-u03-c02-q3",
   "conceptId": "sq2-u03-c02",
   "type": "mc",
   "stem": "다음 MERGE 문을 실행한 뒤 고객 테이블의 포인트 합계는? (Oracle)",
   "code": "[고객] (대상)\nID | 이름 | 포인트\n---+------+-------\n1  | 김   | 100\n2  | 이   | 200\n3  | 박   | 300\n\n[신규] (원본)\nID | 이름 | 포인트\n---+------+-------\n2  | 이   | 50\n3  | 박   | 70\n4  | 최   | 40\n\nMERGE INTO 고객 T\nUSING 신규 S\nON (T.ID = S.ID)\nWHEN MATCHED THEN\n  UPDATE SET T.포인트 = T.포인트 + S.포인트\n  WHERE S.포인트 >= 60\nWHEN NOT MATCHED THEN\n  INSERT (ID, 이름, 포인트) VALUES (S.ID, S.이름, S.포인트);",
   "choices": [
    "710",
    "760",
    "690",
    "670"
   ],
   "answer": 0,
   "explanation": "UPDATE 절의 WHERE 조건(S.포인트 >= 60)을 만족하는 짝은 ID 3(원본 70)뿐이라 ID 3만 370으로 수정되고, ID 2는 200 그대로다. ID 4는 짝이 없어 입력된다. 합계는 100 + 200 + 370 + 40 = 710이다.",
   "difficulty": 3
  },
  {
   "id": "sq2-u03-c02-q4",
   "conceptId": "sq2-u03-c02",
   "type": "mc",
   "stem": "다음 MERGE 문을 실행한 뒤 고객 테이블에 남는 행으로 옳은 것은? (Oracle)",
   "code": "[고객] (대상)\nID | 이름 | 포인트\n---+------+-------\n1  | 김   | 500\n2  | 이   | 200\n3  | 박   | 300\n\n[신규] (원본)\nID | 이름 | 포인트\n---+------+-------\n2  | 이   | 50\n3  | 박   | 70\n4  | 최   | 40\n\nMERGE INTO 고객 T\nUSING 신규 S\nON (T.ID = S.ID)\nWHEN MATCHED THEN\n  UPDATE SET T.포인트 = T.포인트 + S.포인트\n  DELETE WHERE T.포인트 >= 300;",
   "choices": [
    "ID 2(250)의 1행",
    "ID 1(500), ID 2(250), ID 3(370)의 3행",
    "ID 1(500), ID 2(250)의 2행",
    "ID 2(250), ID 4(40)의 2행"
   ],
   "answer": 2,
   "explanation": "ID 2, 3이 수정되어 250, 370이 되고, DELETE WHERE는 이번에 수정된 행 중 수정 후 값이 300 이상인 ID 3만 지운다. ID 1은 500이지만 원본과 짝이 없어 수정되지 않았으므로 삭제 대상이 아니다. WHEN NOT MATCHED 절이 없어 ID 4는 입력되지 않는다.",
   "difficulty": 3
  },
  {
   "id": "sq2-u03-c02-q5",
   "conceptId": "sq2-u03-c02",
   "type": "mc",
   "stem": "Oracle의 MERGE 문에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "ON 절의 조건에 사용한 칼럼도 WHEN MATCHED 절의 UPDATE SET에서 변경할 수 있다",
    "WHEN MATCHED 절과 WHEN NOT MATCHED 절 중 하나만 작성해도 된다",
    "USING 절에는 테이블뿐 아니라 뷰나 서브쿼리도 올 수 있다",
    "UPDATE 절에 붙인 DELETE WHERE 절은 이번 MERGE로 수정된 행만 삭제 대상으로 한다"
   ],
   "answer": 0,
   "explanation": "ON 절의 조건에 쓴 칼럼은 UPDATE SET으로 수정할 수 없다. 짝을 찾는 기준 값이 바뀌면 일치 여부가 흔들리기 때문이다. 나머지 설명은 모두 맞다.",
   "difficulty": 1
  },
  {
   "id": "sq2-u03-c03-q1",
   "conceptId": "sq2-u03-c03",
   "type": "mc",
   "stem": "트랜잭션의 특성 중 다음 설명에 해당하는 것은?\n\n\"트랜잭션이 커밋되기 전까지는 그 트랜잭션이 변경한 내용을 다른 트랜잭션이 볼 수 없다.\"",
   "choices": [
    "원자성 (Atomicity)",
    "일관성 (Consistency)",
    "고립성 (Isolation)",
    "지속성 (Durability)"
   ],
   "answer": 2,
   "explanation": "커밋 전의 결과가 다른 트랜잭션에 보이지 않는 성질은 고립성이다. 원자성은 모두 수행되거나 하나도 수행되지 않는 성질, 일관성은 일관된 상태에서 일관된 상태로 바뀌는 성질, 지속성은 커밋된 결과가 영구히 반영되는 성질이다.",
   "difficulty": 1
  },
  {
   "id": "sq2-u03-c03-q2",
   "conceptId": "sq2-u03-c03",
   "type": "mc",
   "stem": "다음 SQL을 Oracle에서 차례로 실행한 뒤 마지막 SELECT의 결과로 옳은 것은? (T는 비어 있는 상태로 이미 만들어져 있다)",
   "code": "INSERT INTO T VALUES (1);\nSAVEPOINT SP1;\nINSERT INTO T VALUES (2);\nSAVEPOINT SP2;\nINSERT INTO T VALUES (3);\nROLLBACK TO SP1;\nINSERT INTO T VALUES (4);\nCOMMIT;\nSELECT COUNT(*), SUM(C) FROM T;",
   "choices": [
    "3, 7",
    "2, 5",
    "4, 10",
    "1, 4"
   ],
   "answer": 1,
   "explanation": "ROLLBACK TO SP1은 SP1 이후에 실행된 INSERT 2와 INSERT 3을 모두 취소하고, 그 사이에 만든 SP2도 지운다. 이어서 4를 입력한 뒤 COMMIT하므로 1과 4가 남아 COUNT는 2, SUM은 5다.",
   "difficulty": 2
  },
  {
   "id": "sq2-u03-c03-q3",
   "conceptId": "sq2-u03-c03",
   "type": "mc",
   "stem": "다음 SQL을 Oracle에서 차례로 실행한 뒤 T 테이블의 행 수는? (T는 비어 있는 상태로 이미 만들어져 있다)",
   "code": "INSERT INTO T VALUES (1);\nSAVEPOINT A;\nINSERT INTO T VALUES (2);\nSAVEPOINT A;\nINSERT INTO T VALUES (3);\nROLLBACK TO A;\nCOMMIT;",
   "choices": [
    "2행",
    "1행",
    "3행",
    "0행"
   ],
   "answer": 0,
   "explanation": "같은 이름의 저장점을 다시 만들면 앞의 저장점은 지워지고 새 위치(값 2를 넣은 뒤)로 바뀐다. 따라서 ROLLBACK TO A는 값 3의 입력만 취소하고, COMMIT으로 1과 2의 2행이 확정된다.",
   "difficulty": 2
  },
  {
   "id": "sq2-u03-c03-q4",
   "conceptId": "sq2-u03-c03",
   "type": "mc",
   "stem": "다음 SQL을 Oracle에서 차례로 실행한 뒤 마지막 SELECT의 결과는? (T는 비어 있는 상태로 이미 만들어져 있다)",
   "code": "INSERT INTO T VALUES (1);\nINSERT INTO T VALUES (2);\nCREATE TABLE T2 (X NUMBER);\nINSERT INTO T VALUES (3);\nROLLBACK;\nSELECT COUNT(*) FROM T;",
   "choices": [
    "0",
    "1",
    "3",
    "2"
   ],
   "answer": 3,
   "explanation": "Oracle은 DDL(CREATE TABLE) 실행 앞뒤로 암묵적 COMMIT을 하므로 앞서 입력한 1과 2가 확정된다. 그 뒤의 INSERT 3만 마지막 ROLLBACK으로 취소되어 2행이 남는다.",
   "difficulty": 2
  },
  {
   "id": "sq2-u03-c03-q5",
   "conceptId": "sq2-u03-c03",
   "type": "mc",
   "stem": "SQL Server(기본 설정)에서 다음 SQL을 차례로 실행했을 때의 결과로 옳은 것은? (실행 전에 임시 테이블은 없다)",
   "code": "BEGIN TRAN;\nCREATE TABLE 임시 (C INT);\nINSERT INTO 임시 VALUES (1);\nROLLBACK TRAN;\nSELECT * FROM 임시;",
   "choices": [
    "임시 테이블이 존재하지 않아 마지막 SELECT에서 오류가 발생한다",
    "임시 테이블에서 1행이 조회된다",
    "임시 테이블은 남아 있고 0행이 조회된다",
    "BEGIN TRAN 안에서는 CREATE TABLE을 실행할 수 없어 둘째 줄에서 오류가 발생한다"
   ],
   "answer": 0,
   "explanation": "SQL Server에서는 BEGIN TRAN으로 시작한 명시적 트랜잭션 안의 DDL도 트랜잭션에 포함되므로, ROLLBACK TRAN이 INSERT와 함께 CREATE TABLE까지 취소한다. 따라서 임시 테이블이 없어 SELECT에서 오류가 난다. 테이블만 남고 0행이 조회되는 것은 DDL이 자동 커밋되는 Oracle식 동작이다.",
   "difficulty": 3
  },
  {
   "id": "sq2-u03-c03-q6",
   "conceptId": "sq2-u03-c03",
   "type": "mc",
   "stem": "다음 SQL을 Oracle에서 차례로 실행한 뒤 T 테이블의 행 수는? (T는 비어 있는 상태로 이미 만들어져 있고, ID는 기본키다)",
   "code": "INSERT INTO T (ID) VALUES (1);\nINSERT INTO T (ID) VALUES (2);\nINSERT INTO T (ID) VALUES (1);   -- 기본키 중복 오류\nINSERT INTO T (ID) VALUES (3);\nCOMMIT;",
   "choices": [
    "0행",
    "2행",
    "3행",
    "4행"
   ],
   "answer": 2,
   "explanation": "세 번째 INSERT는 기본키 중복으로 실패하지만, 실패한 그 문장만 취소되고 트랜잭션은 계속된다. 앞서 입력한 1, 2와 뒤의 3이 COMMIT으로 확정되어 3행이다.",
   "difficulty": 2
  },
  {
   "id": "sq2-u03-c04-q1",
   "conceptId": "sq2-u03-c04",
   "type": "mc",
   "stem": "Oracle의 문자 데이터 유형에 대한 설명으로 옳은 것은?",
   "choices": [
    "VARCHAR2(10) 칼럼에 'ABC'를 입력하면 뒤에 공백 7개가 채워져 저장된다",
    "CHAR는 가변 길이, VARCHAR2는 고정 길이 문자 유형이다",
    "VARCHAR2(10)의 10은 최소로 저장해야 하는 문자 길이다",
    "CHAR(10) 칼럼에 'ABC'를 입력하면 뒤에 공백 7개가 채워져 길이 10으로 저장된다"
   ],
   "answer": 3,
   "explanation": "CHAR는 고정 길이 유형이라 정의한 길이보다 짧은 값을 넣으면 뒤를 공백으로 채운다. VARCHAR2는 가변 길이 유형으로 입력한 값을 그대로 저장하며, 괄호 안의 숫자는 최대 길이다.",
   "difficulty": 1
  },
  {
   "id": "sq2-u03-c04-q2",
   "conceptId": "sq2-u03-c04",
   "type": "mc",
   "stem": "다음과 같이 테이블을 만들고 행을 입력했을 때, 결과가 0행인 SELECT 문은? (Oracle)",
   "code": "CREATE TABLE T (C CHAR(5), V VARCHAR2(5));\nINSERT INTO T VALUES ('AB', 'AB');",
   "choices": [
    "SELECT * FROM T WHERE C = V;",
    "SELECT * FROM T WHERE C = 'AB';",
    "SELECT * FROM T WHERE V = 'AB';",
    "SELECT * FROM T WHERE LENGTH(C) = 5;"
   ],
   "answer": 0,
   "explanation": "C는 CHAR(5)라 'AB   '(길이 5)으로, V는 VARCHAR2(5)라 'AB'로 저장된다. C = V는 한쪽이 VARCHAR2이므로 공백을 채우지 않고 비교해 'AB   '과 'AB'가 달라 0행이다. C = 'AB'는 CHAR와 문자 리터럴의 비교라 공백을 채워 비교하므로 참이고, LENGTH(C)는 5다.",
   "difficulty": 3
  },
  {
   "id": "sq2-u03-c04-q3",
   "conceptId": "sq2-u03-c04",
   "type": "mc",
   "stem": "Oracle에서 따옴표 없이 사용할 수 없는 테이블 이름은?",
   "choices": [
    "SALES_2026",
    "SALES#1",
    "2026_SALES",
    "SALES$TMP"
   ],
   "answer": 2,
   "explanation": "따옴표 없이 쓰는 이름은 문자로 시작해야 하므로 숫자로 시작하는 2026_SALES는 쓸 수 없다. 영문자와 숫자 외에 _, $, #는 사용할 수 있으므로 나머지는 가능하다.",
   "difficulty": 1
  },
  {
   "id": "sq2-u03-c04-q4",
   "conceptId": "sq2-u03-c04",
   "type": "mc",
   "stem": "다음 SQL을 실행한 뒤 마지막 SELECT의 결과로 옳은 것은?",
   "code": "CREATE TABLE 회원 (\n  ID     NUMBER PRIMARY KEY,\n  등급   VARCHAR2(1) DEFAULT 'B',\n  포인트 NUMBER      DEFAULT 0\n);\nINSERT INTO 회원 (ID) VALUES (1);\nINSERT INTO 회원 (ID, 등급) VALUES (2, NULL);\nINSERT INTO 회원 VALUES (3, 'A', NULL);\nINSERT INTO 회원 (ID, 포인트) VALUES (4, 50);\nSELECT COUNT(등급), SUM(포인트) FROM 회원;",
   "choices": [
    "4, 50",
    "3, 50",
    "2, 50",
    "3, NULL"
   ],
   "answer": 1,
   "explanation": "ID 1은 등급과 포인트를 생략해 DEFAULT인 'B'와 0이 들어간다. ID 2는 등급에 NULL을 직접 지정했으므로 DEFAULT가 아니라 NULL이 들어가고, ID 3은 포인트에 NULL을 직접 지정했다. 등급은 B, NULL, A, B라 COUNT(등급)은 3이고, 포인트는 0, 0, NULL, 50이라 SUM은 50이다.",
   "difficulty": 2
  },
  {
   "id": "sq2-u03-c04-q5",
   "conceptId": "sq2-u03-c04",
   "type": "mc",
   "stem": "다음 사원 테이블을 CTAS로 복사했을 때, 사원_복사 테이블에 함께 만들어지는 제약조건은? (Oracle)",
   "code": "CREATE TABLE 사원 (\n  사번   NUMBER PRIMARY KEY,\n  이름   VARCHAR2(20) NOT NULL,\n  이메일 VARCHAR2(50) UNIQUE,\n  급여   NUMBER CHECK (급여 > 0)\n);\n\nCREATE TABLE 사원_복사 AS SELECT * FROM 사원;",
   "choices": [
    "이름 칼럼의 NOT NULL",
    "사번 칼럼의 PRIMARY KEY",
    "이메일 칼럼의 UNIQUE",
    "급여 칼럼의 CHECK"
   ],
   "answer": 0,
   "explanation": "CREATE TABLE ~ AS SELECT는 칼럼 이름·데이터 유형과 데이터를 복사하지만, 제약조건은 명시적으로 정의한 NOT NULL만 이어받는다. PRIMARY KEY, UNIQUE, CHECK, FOREIGN KEY 제약조건과 인덱스, DEFAULT는 복사되지 않는다.",
   "difficulty": 2
  },
  {
   "id": "sq2-u03-c04-q6",
   "conceptId": "sq2-u03-c04",
   "type": "mc",
   "stem": "NUMBER(5, 2)로 정의한 칼럼에 다음 값을 입력할 때 오류가 발생하는 것은? (Oracle)",
   "choices": [
    "999.99",
    "12.345",
    "-999.99",
    "1000.5"
   ],
   "answer": 3,
   "explanation": "NUMBER(5, 2)는 소수 2자리를 포함해 전체 5자리이므로 정수부는 3자리까지 가능하고, 정밀도를 넘는 1000.5는 오류다. 12.345는 스케일(소수 2자리)을 넘지만 오류가 아니라 12.35로 반올림되어 저장된다.",
   "difficulty": 2
  },
  {
   "id": "sq2-u03-c05-q1",
   "conceptId": "sq2-u03-c05",
   "type": "mc",
   "stem": "제약조건에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "PRIMARY KEY 제약조건은 테이블당 하나만 정의할 수 있다",
    "UNIQUE 제약조건이 정의된 칼럼에는 NULL을 입력할 수 없다",
    "PRIMARY KEY 칼럼에는 중복 값과 NULL을 모두 입력할 수 없다",
    "FOREIGN KEY 칼럼에는 NULL을 입력할 수 있다"
   ],
   "answer": 1,
   "explanation": "UNIQUE는 같은 값의 중복만 막고 NULL은 허용한다. NULL까지 막으려면 NOT NULL을 함께 지정해야 하며, 그 조합이 PRIMARY KEY의 성질이다. 나머지 설명은 모두 맞다.",
   "difficulty": 1
  },
  {
   "id": "sq2-u03-c05-q2",
   "conceptId": "sq2-u03-c05",
   "type": "mc",
   "stem": "다음 SQL을 차례로 실행했을 때 사원 테이블에 입력되는 행 수는?",
   "code": "CREATE TABLE 사원 (\n  사번   NUMBER PRIMARY KEY,\n  이름   VARCHAR2(10) NOT NULL,\n  급여   NUMBER CHECK (급여 > 0),\n  이메일 VARCHAR2(30) UNIQUE\n);\n(1) INSERT INTO 사원 VALUES (1, '김', 100, 'a@x.com');\n(2) INSERT INTO 사원 VALUES (2, '이', NULL, NULL);\n(3) INSERT INTO 사원 VALUES (3, '박', -10, 'b@x.com');\n(4) INSERT INTO 사원 VALUES (4, NULL, 200, 'c@x.com');\n(5) INSERT INTO 사원 VALUES (5, '최', 300, 'a@x.com');\n(6) INSERT INTO 사원 VALUES (1, '정', 100, 'd@x.com');",
   "choices": [
    "1행",
    "3행",
    "2행",
    "4행"
   ],
   "answer": 2,
   "explanation": "(1)은 정상 입력이다. (2)는 급여가 NULL이라 CHECK 조건이 UNKNOWN이 되어 통과하고, 이메일 NULL도 UNIQUE에 걸리지 않아 입력된다. (3)은 CHECK 위반, (4)는 NOT NULL 위반, (5)는 이메일 중복으로 UNIQUE 위반, (6)은 사번 중복으로 PRIMARY KEY 위반이다.",
   "difficulty": 2
  },
  {
   "id": "sq2-u03-c05-q3",
   "conceptId": "sq2-u03-c05",
   "type": "mc",
   "stem": "사원 테이블의 부서코드가 부서 테이블을 참조하는 FK이고 ON DELETE CASCADE로 정의되어 있다. 다음 DELETE 문을 실행한 뒤 사원 테이블의 행 수는?",
   "code": "[부서]\n부서코드\n--------\nD1\nD2\nD3\n\n[사원]\n사번 | 부서코드\n-----+---------\n1    | D1\n2    | D1\n3    | D2\n4    | NULL\n5    | D3\n\nDELETE FROM 부서 WHERE 부서코드 IN ('D1', 'D3');",
   "choices": [
    "5행",
    "3행",
    "1행",
    "2행"
   ],
   "answer": 3,
   "explanation": "부서 D1과 D3이 삭제되면 ON DELETE CASCADE에 따라 이를 참조하던 사원 1, 2(D1)와 사원 5(D3)도 함께 삭제된다. D2를 참조하는 사원 3과 부서코드가 NULL인 사원 4는 영향을 받지 않아 2행이 남는다.",
   "difficulty": 2
  },
  {
   "id": "sq2-u03-c05-q4",
   "conceptId": "sq2-u03-c05",
   "type": "mc",
   "stem": "다음 SQL을 실행한 뒤 사원 테이블에서 부서코드가 NULL인 행의 수는?",
   "code": "CREATE TABLE 부서 (부서코드 CHAR(2) PRIMARY KEY);\nCREATE TABLE 사원 (\n  사번     NUMBER PRIMARY KEY,\n  부서코드 CHAR(2) REFERENCES 부서(부서코드) ON DELETE SET NULL\n);\nINSERT INTO 부서 VALUES ('D1');\nINSERT INTO 부서 VALUES ('D2');\nINSERT INTO 사원 VALUES (1, 'D1');\nINSERT INTO 사원 VALUES (2, 'D1');\nINSERT INTO 사원 VALUES (3, 'D2');\nINSERT INTO 사원 VALUES (4, NULL);\nDELETE FROM 부서 WHERE 부서코드 = 'D1';",
   "choices": [
    "3",
    "2",
    "0",
    "1"
   ],
   "answer": 0,
   "explanation": "ON DELETE SET NULL이므로 D1이 삭제되면 D1을 참조하던 사원 1, 2는 삭제되지 않고 부서코드가 NULL로 바뀐다. 처음부터 NULL이던 사원 4까지 포함해 NULL인 행은 3개이며, 사원 행 수는 4행 그대로다.",
   "difficulty": 2
  },
  {
   "id": "sq2-u03-c05-q5",
   "conceptId": "sq2-u03-c05",
   "type": "mc",
   "stem": "다음과 같이 ON DELETE 절 없이 FK를 정의하고 데이터를 입력했다. 이어서 실행할 때 오류 없이 수행되는 문장은? (Oracle)",
   "code": "CREATE TABLE 부서 (부서코드 CHAR(2) PRIMARY KEY);\nCREATE TABLE 사원 (\n  사번     NUMBER PRIMARY KEY,\n  부서코드 CHAR(2) REFERENCES 부서(부서코드)\n);\nINSERT INTO 부서 VALUES ('D1');\nINSERT INTO 부서 VALUES ('D2');\nINSERT INTO 사원 VALUES (1, 'D1');",
   "choices": [
    "INSERT INTO 사원 VALUES (2, 'D9');",
    "DELETE FROM 부서 WHERE 부서코드 = 'D1';",
    "UPDATE 사원 SET 부서코드 = 'D7' WHERE 사번 = 1;",
    "INSERT INTO 사원 VALUES (3, NULL);"
   ],
   "answer": 3,
   "explanation": "FK 칼럼에는 NULL을 넣을 수 있으므로 (3, NULL) 입력은 성공한다. 부모에 없는 D9, D7을 넣거나 바꾸는 것은 참조 무결성 위반이다. ON DELETE 절을 생략했으므로 사원 1이 참조 중인 부서 D1은 삭제할 수 없다.",
   "difficulty": 2
  },
  {
   "id": "sq2-u03-c05-q6",
   "conceptId": "sq2-u03-c05",
   "type": "mc",
   "stem": "「SQL 전문가 가이드」의 참조 무결성 입력 규칙 중, 부모 테이블에 해당 PK 값이 존재할 때만 자식 테이블에 행 입력을 허용하는 규칙은?",
   "choices": [
    "Dependent",
    "Automatic",
    "Cascade",
    "Set Null"
   ],
   "answer": 0,
   "explanation": "Dependent는 부모에 해당 PK가 있을 때만 자식 입력을 허용한다. Automatic은 부모에 PK가 없으면 부모 행을 먼저 만든 뒤 자식을 입력하는 규칙이고, Cascade는 부모 행을 삭제할 때 자식 행을 함께 삭제하는 삭제 규칙이다. Set Null은 삭제 규칙으로는 자식의 FK를 NULL로 바꾸고, 입력 규칙으로는 부모에 PK가 없을 때 자식의 FK를 NULL로 입력하는 규칙이므로 부모 PK가 있을 때만 입력을 허용하는 규칙이 아니다.",
   "difficulty": 1
  },
  {
   "id": "sq2-u03-c06-q1",
   "conceptId": "sq2-u03-c06",
   "type": "mc",
   "stem": "사원 테이블의 이름 칼럼을 VARCHAR 30자로 변경하는 문장을 Oracle과 SQL Server 순서로 바르게 짝지은 것은?",
   "choices": [
    "ALTER TABLE 사원 ALTER COLUMN 이름 VARCHAR2(30); / ALTER TABLE 사원 MODIFY (이름 VARCHAR(30));",
    "ALTER TABLE 사원 MODIFY (이름 VARCHAR2(30)); / ALTER TABLE 사원 ALTER COLUMN 이름 VARCHAR(30);",
    "ALTER TABLE 사원 MODIFY (이름 VARCHAR2(30)); / ALTER TABLE 사원 MODIFY COLUMN 이름 VARCHAR(30);",
    "ALTER TABLE 사원 CHANGE (이름 VARCHAR2(30)); / ALTER TABLE 사원 ALTER COLUMN 이름 VARCHAR(30);"
   ],
   "answer": 1,
   "explanation": "칼럼의 데이터 유형이나 길이를 바꿀 때 Oracle은 ALTER TABLE ~ MODIFY를, SQL Server는 ALTER TABLE ~ ALTER COLUMN을 쓴다. 두 문법을 서로 바꿔 쓰거나 CHANGE 같은 키워드를 쓰면 오류다.",
   "difficulty": 1
  },
  {
   "id": "sq2-u03-c06-q2",
   "conceptId": "sq2-u03-c06",
   "type": "mc",
   "stem": "DELETE, TRUNCATE, DROP에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "DELETE는 DML이므로 COMMIT 전이라면 ROLLBACK으로 되돌릴 수 있다",
    "TRUNCATE TABLE은 모든 행을 삭제하지만 테이블 구조는 남긴다",
    "Oracle에서 TRUNCATE TABLE을 실행한 뒤 ROLLBACK하면 삭제된 행이 복구된다",
    "DROP TABLE은 테이블의 데이터와 구조를 모두 삭제한다"
   ],
   "answer": 2,
   "explanation": "TRUNCATE TABLE은 DDL이라 Oracle에서 실행 즉시 자동 커밋되므로 ROLLBACK으로 되돌릴 수 없다. 나머지 설명은 모두 맞다. 참고로 SQL Server는 BEGIN TRAN 안에서 실행한 TRUNCATE를 롤백할 수 있다.",
   "difficulty": 1
  },
  {
   "id": "sq2-u03-c06-q3",
   "conceptId": "sq2-u03-c06",
   "type": "mc",
   "stem": "T 테이블에 ID 1~5의 5행이 커밋되어 있다. Oracle에서 다음 SQL을 차례로 실행한 뒤 마지막 SELECT의 결과는?",
   "code": "DELETE FROM T WHERE ID <= 2;\nROLLBACK;\nTRUNCATE TABLE T;\nROLLBACK;\nINSERT INTO T VALUES (10);\nCOMMIT;\nSELECT COUNT(*) FROM T;",
   "choices": [
    "6",
    "4",
    "0",
    "1"
   ],
   "answer": 3,
   "explanation": "첫 DELETE는 COMMIT 전이라 ROLLBACK으로 취소되어 5행으로 돌아간다. TRUNCATE는 DDL이라 자동 커밋되므로 이어지는 ROLLBACK으로 복구되지 않고 0행이 된다. 그 뒤 10을 입력하고 COMMIT하므로 1행이다.",
   "difficulty": 2
  },
  {
   "id": "sq2-u03-c06-q4",
   "conceptId": "sq2-u03-c06",
   "type": "mc",
   "stem": "사원 테이블에 3행이 있을 때 Oracle에서 다음 SQL을 차례로 실행했다. 마지막 SELECT의 결과는?",
   "code": "ALTER TABLE 사원 ADD (재직 CHAR(1) DEFAULT 'Y');\nALTER TABLE 사원 MODIFY (재직 DEFAULT 'N');\nINSERT INTO 사원 (사번, 이름) VALUES (4, '최');\nSELECT COUNT(*) FROM 사원 WHERE 재직 = 'Y';",
   "choices": [
    "0",
    "3",
    "4",
    "1"
   ],
   "answer": 1,
   "explanation": "ADD로 칼럼을 추가하면서 DEFAULT 'Y'를 지정했으므로 기존 3행의 재직 값은 'Y'다. MODIFY로 DEFAULT를 'N'으로 바꾸면 이후 INSERT부터 적용되고 기존 행은 바뀌지 않는다. 새로 입력한 4번 행은 'N'이므로 'Y'인 행은 3개다.",
   "difficulty": 2
  },
  {
   "id": "sq2-u03-c06-q5",
   "conceptId": "sq2-u03-c06",
   "type": "mc",
   "stem": "사원 테이블의 부서코드가 부서 테이블의 기본키를 참조하는 FK로 정의되어 있고, 사원 테이블에 데이터가 있다. Oracle에서 (가), (나) 중 하나를 실행할 때의 결과로 옳은 것은?",
   "code": "(가) DROP TABLE 부서;\n(나) DROP TABLE 부서 CASCADE CONSTRAINTS;",
   "choices": [
    "(가)는 부서 테이블과 사원 테이블이 함께 삭제된다",
    "(나)는 부서 테이블과 함께 사원 테이블의 행도 모두 삭제된다",
    "(가)는 오류가 발생하고, (나)는 부서 테이블이 삭제되면서 사원 테이블의 FK 제약조건만 삭제되고 사원 데이터는 남는다",
    "(가)와 (나) 모두 오류가 발생한다"
   ],
   "answer": 2,
   "explanation": "다른 테이블의 FK가 참조하는 테이블은 그냥 DROP하면 오류가 나고 삭제되지 않는다. CASCADE CONSTRAINTS를 붙이면 참조하는 FK 제약조건을 지운 뒤 테이블을 삭제하며, 자식 테이블과 그 데이터는 그대로 남는다.",
   "difficulty": 2
  },
  {
   "id": "sq2-u03-c06-q6",
   "conceptId": "sq2-u03-c06",
   "type": "mc",
   "stem": "Oracle에서 사원 테이블의 이름 칼럼의 이름을 성명으로 바꾸는 문장으로 옳은 것은?",
   "choices": [
    "ALTER TABLE 사원 RENAME COLUMN 이름 TO 성명;",
    "RENAME 사원.이름 TO 성명;",
    "ALTER TABLE 사원 MODIFY 이름 TO 성명;",
    "ALTER TABLE 사원 ALTER COLUMN 이름 TO 성명;"
   ],
   "answer": 0,
   "explanation": "Oracle에서 칼럼 이름은 ALTER TABLE ~ RENAME COLUMN 기존이름 TO 새이름으로 바꾼다. RENAME 문은 테이블 같은 객체의 이름을 바꿀 때 쓰고(RENAME 사원 TO 직원), MODIFY는 칼럼 정의를 바꾸는 절이다.",
   "difficulty": 1
  },
  {
   "id": "sq2-u03-c07-q1",
   "conceptId": "sq2-u03-c07",
   "type": "mc",
   "stem": "다음 중 객체 권한에 해당하는 것은? (Oracle)",
   "choices": [
    "CREATE SESSION",
    "CREATE TABLE",
    "CREATE USER",
    "SELECT ON 사원"
   ],
   "answer": 3,
   "explanation": "객체 권한은 특정 객체(여기서는 사원 테이블)에 대한 작업 권한으로, ON 절로 대상 객체를 지정한다. CREATE SESSION, CREATE TABLE, CREATE USER는 특정 객체가 아니라 데이터베이스 전체에 대한 작업 권한이므로 시스템 권한이다.",
   "difficulty": 1
  },
  {
   "id": "sq2-u03-c07-q2",
   "conceptId": "sq2-u03-c07",
   "type": "mc",
   "stem": "사원 테이블의 소유자가 사용자 KIM에게 사원 테이블의 조회·수정 권한을 주는 문장으로 옳은 것은? (Oracle)",
   "choices": [
    "GRANT SELECT, UPDATE ON 사원 FROM KIM;",
    "GRANT SELECT, UPDATE ON 사원 TO KIM;",
    "REVOKE SELECT, UPDATE ON 사원 TO KIM;",
    "GRANT KIM ON 사원 TO SELECT, UPDATE;"
   ],
   "answer": 1,
   "explanation": "객체 권한 부여는 GRANT 권한 ON 객체 TO 사용자 형식이며 권한은 쉼표로 여러 개 나열할 수 있다. FROM은 REVOKE(회수)에 쓰는 키워드이고, REVOKE는 권한을 빼앗는 명령이다.",
   "difficulty": 1
  },
  {
   "id": "sq2-u03-c07-q3",
   "conceptId": "sq2-u03-c07",
   "type": "mc",
   "stem": "Oracle에서 다음 SQL이 차례로 실행된 뒤의 상태로 옳은 것은? (SCOTT은 사원 테이블의 소유자다)",
   "code": "-- SCOTT 실행\nGRANT SELECT ON 사원 TO A WITH GRANT OPTION;\n-- A 실행\nGRANT SELECT ON SCOTT.사원 TO B;\n-- SCOTT 실행\nREVOKE SELECT ON 사원 FROM A;",
   "choices": [
    "A는 조회할 수 없고, B는 조회할 수 있다",
    "A와 B 모두 사원 테이블을 조회할 수 있다",
    "A와 B 모두 사원 테이블을 조회할 수 없다",
    "A는 조회할 수 있고, B는 조회할 수 없다"
   ],
   "answer": 2,
   "explanation": "WITH GRANT OPTION으로 받은 객체 권한을 A가 B에게 다시 준 경우, 소유자가 A에게서 권한을 회수하면 A가 B에게 준 권한도 연쇄적으로 회수된다. 따라서 A와 B 모두 조회할 수 없다.",
   "difficulty": 2
  },
  {
   "id": "sq2-u03-c07-q4",
   "conceptId": "sq2-u03-c07",
   "type": "mc",
   "stem": "Oracle에서 다음 SQL이 차례로 실행된 뒤의 상태로 옳은 것은?",
   "code": "-- DBA 실행\nGRANT CREATE TABLE TO A WITH ADMIN OPTION;\n-- A 실행\nGRANT CREATE TABLE TO B;\n-- DBA 실행\nREVOKE CREATE TABLE FROM A;",
   "choices": [
    "A와 B 모두 CREATE TABLE 권한이 없다",
    "A와 B 모두 CREATE TABLE 권한을 가진다",
    "A는 권한이 없고 B도 권한이 없으며, B가 만든 테이블은 삭제된다",
    "A는 CREATE TABLE 권한이 없고, B는 CREATE TABLE 권한을 그대로 가진다"
   ],
   "answer": 3,
   "explanation": "시스템 권한을 WITH ADMIN OPTION으로 받은 A가 B에게 다시 준 경우, A에게서 권한을 회수해도 B에게는 연쇄 회수가 일어나지 않는다. 또한 시스템 권한을 회수해도 이미 만든 테이블은 삭제되지 않는다.",
   "difficulty": 2
  },
  {
   "id": "sq2-u03-c07-q5",
   "conceptId": "sq2-u03-c07",
   "type": "mc",
   "stem": "DBA가 다음과 같이 사용자 LEE를 만든 직후 LEE로 접속을 시도했더니 실패했다. 접속할 수 있게 하려면 LEE에게 부여해야 할 시스템 권한은? (Oracle)",
   "code": "CREATE USER LEE IDENTIFIED BY pw1234;",
   "choices": [
    "CREATE TABLE",
    "CREATE SESSION",
    "CREATE USER",
    "ALTER SESSION"
   ],
   "answer": 1,
   "explanation": "CREATE USER로 만든 사용자는 권한이 하나도 없으며, 데이터베이스에 접속하려면 CREATE SESSION 시스템 권한이 필요하다. CREATE TABLE은 테이블 생성, CREATE USER는 사용자 생성 권한이다.",
   "difficulty": 1
  },
  {
   "id": "sq2-u03-c08-q1",
   "conceptId": "sq2-u03-c08",
   "type": "mc",
   "stem": "롤을 이용해 사용자 KIM에게 권한을 주는 절차를 순서대로 나열한 것은? (Oracle)",
   "code": "(가) GRANT 개발롤 TO KIM;\n(나) CREATE ROLE 개발롤;\n(다) GRANT CREATE SESSION, CREATE TABLE TO 개발롤;",
   "choices": [
    "(가) → (나) → (다)",
    "(다) → (나) → (가)",
    "(나) → (다) → (가)",
    "(나) → (가) → (다)"
   ],
   "answer": 2,
   "explanation": "롤은 먼저 CREATE ROLE로 만들고(나), 롤에 필요한 권한을 부여한 다음(다), 그 롤을 사용자에게 부여한다(가). 롤이 없으면 권한을 담거나 사용자에게 줄 수 없다.",
   "difficulty": 1
  },
  {
   "id": "sq2-u03-c08-q2",
   "conceptId": "sq2-u03-c08",
   "type": "mc",
   "stem": "Oracle 19c의 기본 롤 RESOURCE에 포함된 시스템 권한은?",
   "choices": [
    "CREATE SESSION",
    "CREATE TABLE",
    "CREATE USER",
    "SELECT ANY TABLE"
   ],
   "answer": 1,
   "explanation": "RESOURCE는 CREATE TABLE, CREATE SEQUENCE, CREATE PROCEDURE, CREATE TRIGGER 등 객체 생성 권한을 담은 롤이다. CREATE SESSION은 CONNECT 롤에 담긴 접속 권한이고, CREATE USER와 SELECT ANY TABLE은 RESOURCE에 포함되지 않는다.",
   "difficulty": 1
  },
  {
   "id": "sq2-u03-c08-q3",
   "conceptId": "sq2-u03-c08",
   "type": "mc",
   "stem": "Oracle에서 다음 SQL이 차례로 실행된 뒤 KIM이 가진 시스템 권한으로 옳은 것은?",
   "code": "CREATE ROLE R1;\nGRANT CREATE SESSION, CREATE TABLE TO R1;\nGRANT R1 TO KIM;\nGRANT CREATE VIEW TO KIM;\nREVOKE R1 FROM KIM;",
   "choices": [
    "없음",
    "CREATE SESSION, CREATE TABLE, CREATE VIEW",
    "CREATE SESSION, CREATE VIEW",
    "CREATE VIEW"
   ],
   "answer": 3,
   "explanation": "REVOKE R1 FROM KIM은 롤 R1을 통해 받은 CREATE SESSION과 CREATE TABLE을 한꺼번에 회수한다. CREATE VIEW는 롤과 별개로 KIM에게 직접 부여한 권한이므로 그대로 남는다.",
   "difficulty": 2
  },
  {
   "id": "sq2-u03-c08-q4",
   "conceptId": "sq2-u03-c08",
   "type": "mc",
   "stem": "Oracle의 롤(ROLE)에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "롤에는 시스템 권한과 객체 권한을 모두 담을 수 있다",
    "롤에 다른 롤을 부여할 수 있다",
    "객체 권한을 롤에 부여할 때 WITH GRANT OPTION을 지정할 수 있다",
    "사용자에게서 롤을 회수하면 그 롤에 담긴 권한이 한꺼번에 회수된다"
   ],
   "answer": 2,
   "explanation": "WITH GRANT OPTION은 사용자나 PUBLIC에게 객체 권한을 줄 때만 쓸 수 있고, 롤에게 줄 때는 지정할 수 없다. 나머지 설명은 모두 맞다.",
   "difficulty": 2
  },
  {
   "id": "sq2-u03-c08-q5",
   "conceptId": "sq2-u03-c08",
   "type": "mc",
   "stem": "Oracle에서 다음 SQL이 차례로 실행된 뒤의 상태로 옳은 것은? (SCOTT은 사원 테이블의 소유자이며 롤을 만들 권한이 있다)",
   "code": "-- SCOTT 실행\nCREATE ROLE R1;\nGRANT SELECT, INSERT ON 사원 TO R1;\nGRANT R1 TO KIM, LEE;\nGRANT INSERT ON 사원 TO LEE;\nREVOKE INSERT ON 사원 FROM R1;",
   "choices": [
    "KIM은 사원을 조회만 할 수 있고, LEE는 조회와 입력을 모두 할 수 있다",
    "KIM과 LEE 모두 사원을 조회만 할 수 있다",
    "KIM과 LEE 모두 사원을 조회와 입력을 할 수 있다",
    "KIM은 사원을 조회할 수 없고, LEE는 조회만 할 수 있다"
   ],
   "answer": 0,
   "explanation": "롤 R1에서 INSERT를 회수하면 R1을 통해 권한을 받은 사용자는 즉시 입력할 수 없게 되므로 KIM에게는 SELECT만 남는다. LEE는 INSERT를 직접 따로 받았기 때문에 롤의 변경과 관계없이 계속 입력할 수 있다.",
   "difficulty": 3
  }
 ]
}
);
