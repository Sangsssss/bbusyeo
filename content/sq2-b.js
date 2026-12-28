window.BB_CONTENT.push(
{
  "file": "sq2-b",
  "concepts": [
    {
      "id": "sq2-u01-c14",
      "summary": "ANSI 표준 조인은 조인 조건을 FROM 절의 JOIN 구문 안에 쓰는 문법이다. INNER JOIN, NATURAL JOIN, USING 조건절, ON 조건절이 조인 칼럼을 어떻게 정하는지, 조인 칼럼에 접두사를 붙일 수 있는지, SELECT * 결과에 칼럼이 몇 개 나오는지가 자주 출제된다.",
      "body": "## 표준 조인이란\n기존 방식은 FROM 절에 테이블을 쉼표로 나열하고 조인 조건을 WHERE 절에 썼다. ANSI/ISO 표준 조인은 조인 조건을 FROM 절의 `JOIN` 구문 안에 쓰고, WHERE 절에는 행을 거르는 검색 조건만 남긴다. 조인 조건과 필터 조건이 분리되어 읽기 쉽다.\n\n```\n-- 기존 방식 (WHERE 절 조인)\nSELECT E.ENAME, D.DNAME\nFROM EMP E, DEPT D\nWHERE E.DEPTNO = D.DEPTNO\n  AND E.SAL >= 3000;\n\n-- 표준 조인 (ON 조건절) : 결과는 위와 같다\nSELECT E.ENAME, D.DNAME\nFROM EMP E INNER JOIN DEPT D\n  ON E.DEPTNO = D.DEPTNO\nWHERE E.SAL >= 3000;\n```\n\n## INNER JOIN\n- 조인 조건을 만족하는 행만 돌려준다(내부 조인).\n- 표준 조인의 기본값이므로 `INNER`를 생략하고 `JOIN`만 써도 INNER JOIN이다.\n- 조인 조건을 FROM 절에서 정하므로 ON 조건절이나 USING 조건절을 함께 쓴다.\n\n## NATURAL JOIN\n- 두 테이블에서 **이름이 같은 모든 칼럼**끼리 등가(=) 조인한다. 조인 조건을 따로 쓰지 않으며 ON·USING 조건절을 추가할 수 없다.\n- 조인에 쓰인 같은 이름의 칼럼에는 테이블명이나 ALIAS 접두사를 붙일 수 없다. `SELECT DEPTNO`는 되지만 `SELECT E.DEPTNO`는 Oracle에서 오류다. 조인에 쓰이지 않은 칼럼(ENAME 등)에는 접두사를 붙여도 된다.\n- 이름이 같은 칼럼의 데이터 유형이 서로 호환되지 않으면 오류가 난다.\n- 이름은 같지만 의미가 다른 칼럼(예: 두 테이블에 모두 있는 `NAME`)이 있으면 그 칼럼까지 조인 조건이 되어 예상보다 적은 행이 나올 수 있다.\n\n## USING 조건절\n- 이름이 같은 칼럼 중 **원하는 칼럼만 골라** 등가 조인한다. `JOIN DEPT USING (DEPTNO)`처럼 괄호 안에 칼럼명을 쓴다.\n- 두 테이블의 조인 칼럼 이름이 같을 때만 쓸 수 있다.\n- USING에 쓴 칼럼에도 테이블명이나 ALIAS 접두사를 붙일 수 없다. SELECT 절, WHERE 절 어디서나 마찬가지다.\n\n## ON 조건절\n- 조인 조건을 자유롭게 쓴다. 칼럼 이름이 달라도 되고(`ON E.DEPT_CD = D.DEPTNO`), 등가 조건이 아닌 조건(BETWEEN, > 등)도 쓸 수 있다.\n- 조인 칼럼에 테이블명·ALIAS 접두사를 쓸 수 있다. 두 테이블에 같은 이름의 칼럼이 있으면 접두사를 붙여야 모호성 오류가 나지 않는다.\n- ON 절(조인 조건)과 WHERE 절(검색 조건)을 함께 쓸 수 있다. INNER JOIN에서는 필터 조건을 ON에 쓰든 WHERE에 쓰든 결과가 같다(OUTER JOIN에서는 다르다).\n- 여러 테이블은 `A JOIN B ON ... JOIN C ON ...`처럼 이어 쓴다.\n\n## SELECT * 결과 칼럼\nA(K1, K2, X)와 B(K1, K2, Y)를 조인할 때 `SELECT *`가 돌려주는 칼럼:\n\n| 조인 방식 | 결과 칼럼 | 칼럼 수 |\n|---|---|---|\n| A NATURAL JOIN B | K1, K2(한 번씩) + X, Y | 4 |\n| A JOIN B USING (K1) | K1(한 번) + A.K2, X, B.K2, Y | 5 |\n| A JOIN B ON A.K1 = B.K1 | 두 테이블의 모든 칼럼 | 6 |\n\nNATURAL JOIN과 USING의 조인 칼럼은 하나로 합쳐져 한 번만 나오며, 별도로 순서를 지정하지 않으면 다른 칼럼보다 앞에 표시된다. ON 조건절은 같은 이름의 칼럼이 양쪽 테이블에서 모두 나온다.\n\n## 한눈에 비교\n| 구분 | NATURAL JOIN | USING | ON |\n|---|---|---|---|\n| 조인 칼럼 | 이름 같은 모든 칼럼(자동) | 이름 같은 칼럼 중 지정 | 자유롭게 지정 |\n| 이름이 다른 칼럼으로 조인 | 불가 | 불가 | 가능 |\n| 조인 칼럼 접두사 | 불가 | 불가 | 가능 |\n| 등가(=) 외 조건 | 불가 | 불가 | 가능 |\n| SQL Server | 지원 안 함 | 지원 안 함 | 지원 |\n\n> NATURAL JOIN과 USING은 '이름이 같은 칼럼의 등가 조인'이고 '조인 칼럼에 접두사 금지'라는 공통점이 있다. SQL Server의 조인 문법에는 이 둘이 없고 ON 조건절만 있다.",
      "keyPoints": [
        "JOIN만 쓰면 INNER JOIN이며, INNER JOIN은 ON 또는 USING 조건절과 함께 쓴다.",
        "NATURAL JOIN은 이름이 같은 모든 칼럼으로 등가 조인하며, 조인 칼럼에 테이블명이나 ALIAS 접두사를 붙일 수 없다.",
        "USING 조건절은 이름이 같은 칼럼 중 지정한 칼럼으로만 등가 조인하며, USING 칼럼에도 접두사를 붙일 수 없다.",
        "ON 조건절은 칼럼 이름이 달라도, 등가 조건이 아니어도 조인할 수 있고 WHERE 절 검색 조건과 함께 쓸 수 있다.",
        "SELECT * 에서 NATURAL JOIN·USING의 조인 칼럼은 한 번만 나오고, ON 조건절은 양쪽 칼럼이 모두 나온다.",
        "SQL Server는 NATURAL JOIN과 USING 조건절을 지원하지 않는다."
      ],
      "sources": [
        {
          "title": "Oracle Database SQL Language Reference 19c - SELECT (join_clause, NATURAL, USING, ON, CROSS, FULL)",
          "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/SELECT.html"
        },
        {
          "title": "Microsoft Learn - FROM clause plus JOIN, APPLY, PIVOT (Transact-SQL)",
          "url": "https://learn.microsoft.com/en-us/sql/t-sql/queries/from-transact-sql"
        }
      ]
    },
    {
      "id": "sq2-u01-c15",
      "summary": "OUTER JOIN은 조인 조건에 맞지 않는 행도 기준 테이블 쪽은 결과에 남기고 상대 테이블 칼럼을 NULL로 채운다. LEFT/RIGHT/FULL OUTER JOIN의 결과 행 수 계산, 조건을 ON 절에 쓸 때와 WHERE 절에 쓸 때의 차이, CROSS JOIN(카티션 곱)이 자주 출제된다.",
      "body": "## OUTER JOIN\nINNER JOIN은 조인 조건을 만족하는 행만 남긴다. OUTER JOIN은 짝이 없는 행도 기준 테이블 쪽은 버리지 않고 결과에 넣으며, 이때 상대 테이블의 칼럼은 NULL로 채운다. `OUTER`는 생략할 수 있다(`LEFT JOIN` = `LEFT OUTER JOIN`).\n\n| 종류 | 결과에 모두 남는 쪽 | 결과 행 수 |\n|---|---|---|\n| LEFT OUTER JOIN | 왼쪽(먼저 쓴) 테이블 | INNER 결과 + 왼쪽의 짝 없는 행 |\n| RIGHT OUTER JOIN | 오른쪽 테이블 | INNER 결과 + 오른쪽의 짝 없는 행 |\n| FULL OUTER JOIN | 양쪽 테이블 | INNER 결과 + 왼쪽의 짝 없는 행 + 오른쪽의 짝 없는 행 |\n\n- 조인 칼럼이 NULL인 행은 `=` 비교가 참이 될 수 없으므로 항상 '짝 없는 행'이다.\n- 한 행에 짝이 여러 개면 짝 수만큼 행이 생긴다(1:N).\n- FULL OUTER JOIN 행 수는 LEFT 결과 행 수 + RIGHT 결과 행 수 − INNER 결과 행 수와 같다. 두 결과를 단순히 더하면 INNER 부분이 두 번 세어진다.\n- Oracle의 `WHERE A.DEPTNO = B.DEPTNO(+)`는 `A LEFT OUTER JOIN B ON A.DEPTNO = B.DEPTNO`와 같다. (+)는 NULL이 채워지는 쪽에 붙는다.\n\n## 예시로 행 수 세기\nDEPT: 10 영업, 20 개발, 30 인사, 40 총무 / EMP: A(10), B(10), C(20), D(50), E(NULL)\n\n| SQL | 결과 행 수 |\n|---|---|\n| DEPT JOIN EMP | 3 (10-A, 10-B, 20-C) |\n| DEPT LEFT JOIN EMP | 5 (위 3행 + 30, 40) |\n| DEPT RIGHT JOIN EMP | 5 (위 3행 + D, E) |\n| DEPT FULL OUTER JOIN EMP | 7 (위 3행 + 30, 40 + D, E) |\n| DEPT CROSS JOIN EMP | 20 (4 × 5) |\n\n```fig DEPT FULL OUTER JOIN EMP 결과 7행을 나눠 본 것: 짝 없는 행의 상대 칼럼은 NULL 로 채워지고, LEFT·RIGHT 는 그중 일부만 남긴다\n<svg viewBox=\"0 0 400 262\">\n  <text class=\"t-l t-sm t-pencil\" x=\"10\" y=\"12\">ON D.DEPTNO = E.DEPTNO</text>\n  <rect class=\"f-mark\" x=\"270\" y=\"5\" width=\"12\" height=\"12\"/>\n  <text class=\"t-l t-sm t-pencil\" x=\"288\" y=\"12\">조인으로 채운 NULL</text>\n  <rect class=\"f-soft\" x=\"10\" y=\"28\" width=\"72\" height=\"26\"/><text class=\"t-sm\" x=\"46\" y=\"41\">D.DEPTNO</text>\n  <rect class=\"f-soft\" x=\"82\" y=\"28\" width=\"72\" height=\"26\"/><text class=\"t-sm\" x=\"118\" y=\"41\">E.ENAME</text>\n  <rect class=\"f-soft\" x=\"154\" y=\"28\" width=\"72\" height=\"26\"/><text class=\"t-sm\" x=\"190\" y=\"41\">E.DEPTNO</text>\n  <rect x=\"10\" y=\"54\" width=\"72\" height=\"24\"/><text x=\"46\" y=\"66\">10</text>\n  <rect x=\"82\" y=\"54\" width=\"72\" height=\"24\"/><text x=\"118\" y=\"66\">A</text>\n  <rect x=\"154\" y=\"54\" width=\"72\" height=\"24\"/><text x=\"190\" y=\"66\">10</text>\n  <rect x=\"10\" y=\"78\" width=\"72\" height=\"24\"/><text x=\"46\" y=\"90\">10</text>\n  <rect x=\"82\" y=\"78\" width=\"72\" height=\"24\"/><text x=\"118\" y=\"90\">B</text>\n  <rect x=\"154\" y=\"78\" width=\"72\" height=\"24\"/><text x=\"190\" y=\"90\">10</text>\n  <rect x=\"10\" y=\"102\" width=\"72\" height=\"24\"/><text x=\"46\" y=\"114\">20</text>\n  <rect x=\"82\" y=\"102\" width=\"72\" height=\"24\"/><text x=\"118\" y=\"114\">C</text>\n  <rect x=\"154\" y=\"102\" width=\"72\" height=\"24\"/><text x=\"190\" y=\"114\">20</text>\n  <rect x=\"10\" y=\"130\" width=\"72\" height=\"24\"/><text x=\"46\" y=\"142\">30</text>\n  <rect class=\"f-mark\" x=\"82\" y=\"130\" width=\"72\" height=\"24\"/><text class=\"t-sm t-pencil\" x=\"118\" y=\"142\">NULL</text>\n  <rect class=\"f-mark\" x=\"154\" y=\"130\" width=\"72\" height=\"24\"/><text class=\"t-sm t-pencil\" x=\"190\" y=\"142\">NULL</text>\n  <rect x=\"10\" y=\"154\" width=\"72\" height=\"24\"/><text x=\"46\" y=\"166\">40</text>\n  <rect class=\"f-mark\" x=\"82\" y=\"154\" width=\"72\" height=\"24\"/><text class=\"t-sm t-pencil\" x=\"118\" y=\"166\">NULL</text>\n  <rect class=\"f-mark\" x=\"154\" y=\"154\" width=\"72\" height=\"24\"/><text class=\"t-sm t-pencil\" x=\"190\" y=\"166\">NULL</text>\n  <rect class=\"f-mark\" x=\"10\" y=\"182\" width=\"72\" height=\"24\"/><text class=\"t-sm t-pencil\" x=\"46\" y=\"194\">NULL</text>\n  <rect x=\"82\" y=\"182\" width=\"72\" height=\"24\"/><text x=\"118\" y=\"194\">D</text>\n  <rect x=\"154\" y=\"182\" width=\"72\" height=\"24\"/><text x=\"190\" y=\"194\">50</text>\n  <rect class=\"f-mark\" x=\"10\" y=\"206\" width=\"72\" height=\"24\"/><text class=\"t-sm t-pencil\" x=\"46\" y=\"218\">NULL</text>\n  <rect x=\"82\" y=\"206\" width=\"72\" height=\"24\"/><text x=\"118\" y=\"218\">E</text>\n  <rect x=\"154\" y=\"206\" width=\"72\" height=\"24\"/><text class=\"t-sm t-pencil\" x=\"190\" y=\"218\">NULL</text>\n  <text class=\"t-sm\" x=\"250\" y=\"41\">INNER</text>\n  <text class=\"t-sm\" x=\"292\" y=\"41\">LEFT</text>\n  <text class=\"t-sm\" x=\"334\" y=\"41\">RIGHT</text>\n  <text class=\"t-sm\" x=\"376\" y=\"41\">FULL</text>\n  <rect class=\"f-bluek s-none\" x=\"247\" y=\"56\" width=\"6\" height=\"68\"/>\n  <rect class=\"f-bluek s-none\" x=\"289\" y=\"56\" width=\"6\" height=\"68\"/>\n  <rect class=\"f-bluek s-none\" x=\"289\" y=\"132\" width=\"6\" height=\"44\"/>\n  <rect class=\"f-bluek s-none\" x=\"331\" y=\"56\" width=\"6\" height=\"68\"/>\n  <rect class=\"f-bluek s-none\" x=\"331\" y=\"184\" width=\"6\" height=\"44\"/>\n  <rect class=\"f-bluek s-none\" x=\"373\" y=\"56\" width=\"6\" height=\"68\"/>\n  <rect class=\"f-bluek s-none\" x=\"373\" y=\"132\" width=\"6\" height=\"44\"/>\n  <rect class=\"f-bluek s-none\" x=\"373\" y=\"184\" width=\"6\" height=\"44\"/>\n  <text class=\"t-sm t-b\" x=\"250\" y=\"248\">3행</text>\n  <text class=\"t-sm t-b\" x=\"292\" y=\"248\">5행</text>\n  <text class=\"t-sm t-b\" x=\"334\" y=\"248\">5행</text>\n  <text class=\"t-sm t-b\" x=\"376\" y=\"248\">7행</text>\n</svg>\n```\n\n## ON 절 조건과 WHERE 절 조건의 차이\nINNER JOIN에서는 필터 조건을 ON에 쓰든 WHERE에 쓰든 결과가 같지만 OUTER JOIN에서는 다르다. ON 절 조건은 조인하기 전에 짝을 고르는 데 쓰이고, WHERE 절 조건은 조인이 끝난 결과에 적용되기 때문이다. 위 데이터에 급여(A 300, B 200, C 400, D 500, E 100)가 있다고 하자.\n\n```\n-- (가) 상대 테이블 조건을 ON 절에\nSELECT D.DEPTNO, E.ENAME\nFROM DEPT D LEFT JOIN EMP E\n  ON D.DEPTNO = E.DEPTNO AND E.SAL >= 300;\n-- 4행: (10, A), (20, C), (30, NULL), (40, NULL)\n\n-- (나) 같은 조건을 WHERE 절에\nSELECT D.DEPTNO, E.ENAME\nFROM DEPT D LEFT JOIN EMP E\n  ON D.DEPTNO = E.DEPTNO\nWHERE E.SAL >= 300;\n-- 2행: (10, A), (20, C)\n```\n\n- (가) ON 절의 `E.SAL >= 300`은 '어떤 사원과 짝을 지을지'만 정한다. 짝이 없어도 DEPT의 행은 NULL과 함께 남는다.\n- (나) WHERE 절은 조인 결과를 거른다. 짝 없는 행은 E.SAL이 NULL이라 조건을 만족하지 못해 사라지므로 INNER JOIN과 같은 결과가 된다.\n- 기준 테이블 쪽 조건을 ON 절에 쓰면(`ON D.DEPTNO = E.DEPTNO AND D.DEPTNO = 10`) 기준 테이블의 행은 걸러지지 않는다. 결과는 10번 부서만 사원과 짝지어진 2행과 20, 30, 40번 부서의 NULL 행 3개를 합친 5행이다. 기준 테이블의 행을 거르려면 WHERE 절에 써야 한다.\n\n## CROSS JOIN\n조인 조건 없이 두 테이블의 모든 행을 조합한다. 이를 카티션 곱(Cartesian Product)이라 하며 결과 행 수는 M × N이다. WHERE 절 조인에서 조인 조건을 빠뜨려도 같은 결과가 나온다. CROSS JOIN에는 ON 절을 쓰지 않으며, WHERE 절로 결과를 거를 수 있다.\n\n> 암기: LEFT는 왼쪽 전부, RIGHT는 오른쪽 전부, FULL은 양쪽 전부. OUTER JOIN에서 상대 테이블 조건을 WHERE에 쓰면 INNER JOIN처럼 된다.",
      "keyPoints": [
        "LEFT OUTER JOIN 행 수는 INNER JOIN 행 수에 왼쪽 테이블에서 짝이 없는 행 수를 더한 값이다.",
        "FULL OUTER JOIN 행 수는 INNER JOIN 행 수 + 왼쪽의 짝 없는 행 수 + 오른쪽의 짝 없는 행 수이다.",
        "OUTER JOIN에서 상대 테이블 조건을 ON 절에 쓰면 기준 테이블 행이 모두 남고, WHERE 절에 쓰면 짝 없는 행이 제거되어 INNER JOIN과 같은 결과가 된다.",
        "LEFT OUTER JOIN의 ON 절에 왼쪽(기준) 테이블 조건을 써도 왼쪽 테이블의 행은 걸러지지 않는다.",
        "CROSS JOIN은 조인 조건 없이 모든 조합을 만드는 카티션 곱이며 결과 행 수는 M × N이다.",
        "WHERE A.C = B.C(+) 는 A LEFT OUTER JOIN B ON A.C = B.C 와 같다."
      ],
      "sources": [
        {
          "title": "Oracle Database SQL Language Reference 19c - SELECT (join_clause, NATURAL, USING, ON, CROSS, FULL)",
          "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/SELECT.html"
        },
        {
          "title": "Microsoft Learn - FROM clause plus JOIN, APPLY, PIVOT (Transact-SQL)",
          "url": "https://learn.microsoft.com/en-us/sql/t-sql/queries/from-transact-sql"
        }
      ]
    },
    {
      "id": "sq2-u02-c01",
      "summary": "서브쿼리는 SQL 문 안에 들어 있는 또 다른 SELECT 문이다. 결과가 1행인 단일행 서브쿼리는 =, > 같은 단일행 비교 연산자로, 여러 행이 나올 수 있는 다중행 서브쿼리는 IN, ANY, ALL, EXISTS로 비교해야 하며, ANY와 ALL의 의미와 결과를 묻는 문제가 자주 나온다.",
      "body": "## 서브쿼리란\n서브쿼리(Subquery)는 하나의 SQL 문 안에 포함된 또 다른 SELECT 문이다. 바깥 SQL을 메인쿼리(Main Query), 안쪽 SELECT를 서브쿼리라 한다. 서브쿼리는 반드시 괄호로 감싼다.\n\n## 사용 위치\n| 위치 | 이름·용도 |\n|---|---|\n| SELECT 절 | 스칼라 서브쿼리(Scalar Subquery) |\n| FROM 절 | 인라인 뷰(Inline View) |\n| WHERE 절, HAVING 절 | 조건 비교용 서브쿼리 |\n| ORDER BY 절 | 정렬 기준 값 계산 |\n| INSERT 문의 VALUES 절, UPDATE 문의 SET 절 | 입력·수정할 값 계산 |\n\n스칼라 서브쿼리, 인라인 뷰, HAVING·UPDATE·INSERT의 서브쿼리는 '서브쿼리 (3)'에서, 다중 칼럼·연관 서브쿼리와 EXISTS는 '서브쿼리 (2)'에서 자세히 다룬다.\n\n## 분류\n| 기준 | 종류 | 설명 |\n|---|---|---|\n| 반환 결과 | 단일행 서브쿼리 | 결과가 항상 1행 이하 |\n| 반환 결과 | 다중행 서브쿼리 | 결과가 여러 행일 수 있음 |\n| 반환 결과 | 다중 칼럼 서브쿼리 | 결과 칼럼이 여러 개 |\n| 동작 방식 | 비연관 서브쿼리 | 메인쿼리 칼럼을 쓰지 않음 |\n| 동작 방식 | 연관 서브쿼리 | 서브쿼리 안에서 메인쿼리 칼럼을 사용 |\n\n## 단일행 서브쿼리\n- 단일행 비교 연산자 `=`, `<>`, `>`, `>=`, `<`, `<=`와 함께 쓴다.\n- 결과가 2행 이상이면 실행 중 오류가 난다(Oracle ORA-01427). 결과가 0행이면 오류가 아니라 비교 대상이 NULL이 되어 조건이 참이 되지 않으므로 메인쿼리 결과가 없다.\n- GROUP BY 없이 집계 함수만 쓴 서브쿼리(`SELECT MAX(SAL) FROM EMP`)는 항상 1행이라 단일행 서브쿼리로 안전하다. 반면 `GROUP BY DEPTNO`를 붙이면 부서 수만큼 행이 나와 `=`로 비교할 때 오류가 난다.\n\n```\n-- 전체 평균보다 급여가 높은 사원 (단일행 서브쿼리)\nSELECT ENAME, SAL FROM EMP\nWHERE SAL > (SELECT AVG(SAL) FROM EMP);\n```\n\n## 다중행 서브쿼리\n| 연산자 | 의미 | NULL이 없을 때 같은 뜻 |\n|---|---|---|\n| IN (서브쿼리) | 결과 중 하나와 같으면 참 | = ANY |\n| > ANY (서브쿼리) | 결과 중 하나보다라도 크면 참 | > 최솟값 |\n| < ANY (서브쿼리) | 결과 중 하나보다라도 작으면 참 | < 최댓값 |\n| > ALL (서브쿼리) | 결과 전부보다 크면 참 | > 최댓값 |\n| < ALL (서브쿼리) | 결과 전부보다 작으면 참 | < 최솟값 |\n| EXISTS (서브쿼리) | 결과가 1행이라도 있으면 참 | - |\n\n- SOME은 ANY와 같은 뜻이다.\n- Oracle 공식 문서 기준으로 서브쿼리 결과가 0행이면 `ANY` 조건은 FALSE, `ALL` 조건은 TRUE이다. 그래서 `SAL > ALL (0행 서브쿼리)`는 모든 행을 돌려주고 `SAL > ANY (0행 서브쿼리)`는 아무 행도 돌려주지 않는다.\n- 다중행 연산자는 결과가 1행이어도 쓸 수 있지만, 단일행 연산자는 결과가 여러 행이면 쓸 수 없다.\n\n## 주의사항\n- WHERE 절 등에 쓰는 서브쿼리 안에는 ORDER BY를 쓸 수 없다. ORDER BY는 메인쿼리의 맨 끝에 한 번만 쓴다. FROM 절의 인라인 뷰는 예외로 ORDER BY를 쓸 수 있고 Top N 쿼리에서 이를 이용한다.\n- 서브쿼리는 메인쿼리의 칼럼을 쓸 수 있지만, 메인쿼리는 WHERE 절 서브쿼리의 칼럼을 SELECT 절에 쓸 수 없다. 서브쿼리 쪽 칼럼이 필요하면 조인이나 인라인 뷰를 쓴다.\n- WHERE 절 서브쿼리를 쓴 결과는 메인쿼리의 행 단위로 나온다. 조인은 1:N 관계에서 행이 늘어나지만 `WHERE DEPTNO IN (서브쿼리)`는 서브쿼리에 같은 값이 여러 번 나와도 메인쿼리 행이 중복되지 않는다.\n\n> 암기: ANY는 '하나라도', ALL은 '전부'. > ANY는 최솟값보다 크면, > ALL은 최댓값보다 크면 참이다.",
      "keyPoints": [
        "서브쿼리는 괄호로 감싸며 SELECT, FROM, WHERE, HAVING, ORDER BY 절과 INSERT의 VALUES 절, UPDATE의 SET 절에 쓸 수 있다.",
        "단일행 비교 연산자(=, >, < 등)에 2행 이상을 반환하는 서브쿼리를 쓰면 오류가 난다.",
        "IN은 = ANY와 같고, > ANY는 최솟값보다 큰 것, > ALL은 최댓값보다 큰 것을 뜻한다.",
        "서브쿼리 결과가 0행이면 ANY 조건은 거짓, ALL 조건은 참이다.",
        "WHERE 절 서브쿼리 안에는 ORDER BY를 쓸 수 없고, 메인쿼리는 WHERE 절 서브쿼리의 칼럼을 SELECT할 수 없다."
      ],
      "sources": [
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
      "id": "sq2-u02-c02",
      "summary": "다중 칼럼 서브쿼리는 여러 칼럼을 한 번에 비교하고, 연관 서브쿼리는 서브쿼리 안에서 메인쿼리 칼럼을 참조해 메인쿼리의 각 행마다 조건을 평가한다. EXISTS의 동작 방식과, 서브쿼리 결과에 NULL이 있으면 NOT IN이 아무 행도 돌려주지 않는 함정이 시험의 핵심이다.",
      "body": "## 다중 칼럼 서브쿼리\n서브쿼리가 여러 칼럼을 돌려주고, 메인쿼리의 여러 칼럼과 한 번에 비교한다. 비교하는 칼럼의 개수와 순서가 일치해야 한다.\n\n```\n-- 부서별 최고 급여를 받는 사원\nSELECT ENAME, DEPTNO, SAL\nFROM EMP\nWHERE (DEPTNO, SAL) IN (SELECT DEPTNO, MAX(SAL)\n                        FROM EMP\n                        GROUP BY DEPTNO);\n```\n- (부서, 급여) 쌍이 통째로 일치해야 한다. 다른 부서의 최고 급여와 같은 급여를 받는 사원은 걸리지 않는다.\n- 같은 부서에 최고 급여가 같은 사원이 둘이면 두 사람 모두 나온다.\n- SQL Server는 `(A, B) IN (서브쿼리)` 같은 다중 칼럼 비교를 지원하지 않는다.\n\n## 비연관 서브쿼리와 연관 서브쿼리\n| 구분 | 비연관 서브쿼리(Un-Correlated) | 연관 서브쿼리(Correlated) |\n|---|---|---|\n| 메인쿼리 칼럼 참조 | 하지 않음 | 서브쿼리 안에서 메인쿼리 칼럼을 사용 |\n| 동작 | 서브쿼리를 독립적으로 수행한 결과를 메인쿼리 조건에 넘긴다 | 메인쿼리의 각 행마다 그 행의 값을 넣어 서브쿼리 조건을 평가한다 |\n| 단독 실행 | 서브쿼리만 떼어 실행할 수 있다 | 메인쿼리 칼럼이 없으면 실행할 수 없다 |\n| 예 | 전체 평균보다 급여가 높은 사원 | 자기 부서 평균보다 급여가 높은 사원 |\n\n```\n-- 연관 서브쿼리: 자기 부서 평균보다 급여가 높은 사원\nSELECT E.ENAME, E.DEPTNO, E.SAL\nFROM EMP E\nWHERE E.SAL > (SELECT AVG(S.SAL)\n               FROM EMP S\n               WHERE S.DEPTNO = E.DEPTNO);\n```\n서브쿼리의 `E.DEPTNO`가 메인쿼리의 칼럼이다. 메인쿼리 행이 10번 부서 사원이면 10번 부서 평균과, 20번 부서 사원이면 20번 부서 평균과 비교한다. 평균과 같은 급여는 '높은' 조건(>)을 만족하지 않는다.\n\n```fig 연관 서브쿼리는 메인쿼리의 행마다 그 행의 DEPTNO 를 넣어 자기 부서 평균을 구하고 비교한다 (값은 예시)\n<svg viewBox=\"0 0 400 262\">\n  <text class=\"t-sm t-b\" x=\"66\" y=\"12\">메인쿼리 행 (E)</text>\n  <text class=\"t-sm t-b\" x=\"212\" y=\"12\">서브쿼리</text>\n  <text class=\"t-sm t-b\" x=\"340\" y=\"12\">E.SAL > 평균</text>\n  <rect class=\"f-soft\" x=\"8\" y=\"24\" width=\"42\" height=\"24\"/>\n  <text class=\"t-sm\" x=\"29\" y=\"36\">이름</text>\n  <rect class=\"f-soft\" x=\"50\" y=\"24\" width=\"42\" height=\"24\"/>\n  <text class=\"t-sm\" x=\"71\" y=\"36\">부서</text>\n  <rect class=\"f-soft\" x=\"92\" y=\"24\" width=\"38\" height=\"24\"/>\n  <text class=\"t-sm\" x=\"111\" y=\"36\">급여</text>\n  <text class=\"t-sm t-pencil\" x=\"212\" y=\"36\">그 부서의 AVG(S.SAL)</text>\n  <rect x=\"8\" y=\"50\" width=\"42\" height=\"28\"/>\n  <text x=\"29\" y=\"64\">A</text>\n  <rect class=\"f-blue\" x=\"50\" y=\"50\" width=\"42\" height=\"28\"/>\n  <text x=\"71\" y=\"64\">10</text>\n  <rect x=\"92\" y=\"50\" width=\"38\" height=\"28\"/>\n  <text x=\"111\" y=\"64\">300</text>\n  <line x1=\"130\" y1=\"64\" x2=\"154\" y2=\"64\" marker-end=\"url(#bb-ar)\"/>\n  <rect class=\"f-blue\" x=\"154\" y=\"50\" width=\"116\" height=\"28\"/>\n  <text x=\"212\" y=\"64\">10번 평균 400</text>\n  <line x1=\"270\" y1=\"64\" x2=\"294\" y2=\"64\" marker-end=\"url(#bb-ar)\"/>\n  <rect x=\"294\" y=\"50\" width=\"98\" height=\"28\"/>\n  <text class=\"t-sm t-pencil\" x=\"343\" y=\"64\">300 > 400 거짓</text>\n  <rect x=\"8\" y=\"86\" width=\"42\" height=\"28\"/>\n  <text x=\"29\" y=\"100\">B</text>\n  <rect class=\"f-blue\" x=\"50\" y=\"86\" width=\"42\" height=\"28\"/>\n  <text x=\"71\" y=\"100\">10</text>\n  <rect x=\"92\" y=\"86\" width=\"38\" height=\"28\"/>\n  <text x=\"111\" y=\"100\">500</text>\n  <line x1=\"130\" y1=\"100\" x2=\"154\" y2=\"100\" marker-end=\"url(#bb-ar)\"/>\n  <rect class=\"f-blue\" x=\"154\" y=\"86\" width=\"116\" height=\"28\"/>\n  <text x=\"212\" y=\"100\">10번 평균 400</text>\n  <line x1=\"270\" y1=\"100\" x2=\"294\" y2=\"100\" marker-end=\"url(#bb-ar)\"/>\n  <rect class=\"f-hl\" x=\"294\" y=\"86\" width=\"98\" height=\"28\"/>\n  <text class=\"t-sm t-b\" x=\"343\" y=\"100\">500 > 400 참</text>\n  <rect x=\"8\" y=\"122\" width=\"42\" height=\"28\"/>\n  <text x=\"29\" y=\"136\">C</text>\n  <rect class=\"f-ok\" x=\"50\" y=\"122\" width=\"42\" height=\"28\"/>\n  <text x=\"71\" y=\"136\">20</text>\n  <rect x=\"92\" y=\"122\" width=\"38\" height=\"28\"/>\n  <text x=\"111\" y=\"136\">200</text>\n  <line x1=\"130\" y1=\"136\" x2=\"154\" y2=\"136\" marker-end=\"url(#bb-ar)\"/>\n  <rect class=\"f-ok\" x=\"154\" y=\"122\" width=\"116\" height=\"28\"/>\n  <text x=\"212\" y=\"136\">20번 평균 300</text>\n  <line x1=\"270\" y1=\"136\" x2=\"294\" y2=\"136\" marker-end=\"url(#bb-ar)\"/>\n  <rect x=\"294\" y=\"122\" width=\"98\" height=\"28\"/>\n  <text class=\"t-sm t-pencil\" x=\"343\" y=\"136\">200 > 300 거짓</text>\n  <rect x=\"8\" y=\"158\" width=\"42\" height=\"28\"/>\n  <text x=\"29\" y=\"172\">D</text>\n  <rect class=\"f-ok\" x=\"50\" y=\"158\" width=\"42\" height=\"28\"/>\n  <text x=\"71\" y=\"172\">20</text>\n  <rect x=\"92\" y=\"158\" width=\"38\" height=\"28\"/>\n  <text x=\"111\" y=\"172\">300</text>\n  <line x1=\"130\" y1=\"172\" x2=\"154\" y2=\"172\" marker-end=\"url(#bb-ar)\"/>\n  <rect class=\"f-ok\" x=\"154\" y=\"158\" width=\"116\" height=\"28\"/>\n  <text x=\"212\" y=\"172\">20번 평균 300</text>\n  <line x1=\"270\" y1=\"172\" x2=\"294\" y2=\"172\" marker-end=\"url(#bb-ar)\"/>\n  <rect x=\"294\" y=\"158\" width=\"98\" height=\"28\"/>\n  <text class=\"t-sm t-pencil\" x=\"343\" y=\"172\">300 > 300 거짓</text>\n  <rect x=\"8\" y=\"194\" width=\"42\" height=\"28\"/>\n  <text x=\"29\" y=\"208\">E</text>\n  <rect class=\"f-ok\" x=\"50\" y=\"194\" width=\"42\" height=\"28\"/>\n  <text x=\"71\" y=\"208\">20</text>\n  <rect x=\"92\" y=\"194\" width=\"38\" height=\"28\"/>\n  <text x=\"111\" y=\"208\">400</text>\n  <line x1=\"130\" y1=\"208\" x2=\"154\" y2=\"208\" marker-end=\"url(#bb-ar)\"/>\n  <rect class=\"f-ok\" x=\"154\" y=\"194\" width=\"116\" height=\"28\"/>\n  <text x=\"212\" y=\"208\">20번 평균 300</text>\n  <line x1=\"270\" y1=\"208\" x2=\"294\" y2=\"208\" marker-end=\"url(#bb-ar)\"/>\n  <rect class=\"f-hl\" x=\"294\" y=\"194\" width=\"98\" height=\"28\"/>\n  <text class=\"t-sm t-b\" x=\"343\" y=\"208\">400 > 300 참</text>\n  <text x=\"200\" y=\"246\">결과: B, E (평균과 같은 D는 빠진다)</text>\n</svg>\n```\n\n## EXISTS / NOT EXISTS\n- `EXISTS (서브쿼리)`는 서브쿼리 결과가 1행이라도 있으면 참, 없으면 거짓이다. 값을 비교하지 않고 존재 여부만 본다.\n- 그래서 서브쿼리의 SELECT 목록은 결과에 영향이 없다. 관례적으로 `SELECT 1`이나 `SELECT 'X'`를 쓴다.\n- 대부분 연관 서브쿼리 형태로 쓰며, 조건을 만족하는 행을 하나 찾으면 참이 확정된다.\n- `NOT EXISTS`는 서브쿼리 결과가 0행일 때 참이다.\n\n```\n-- 소속 사원이 한 명이라도 있는 부서\nSELECT D.DNAME FROM DEPT D\nWHERE EXISTS (SELECT 1 FROM EMP E WHERE E.DEPTNO = D.DEPTNO);\n```\n\n## NOT IN과 NULL 함정\n`X NOT IN (1, 2, NULL)`은 `X <> 1 AND X <> 2 AND X <> NULL`과 같다. `X <> NULL`은 항상 UNKNOWN이므로 전체 조건이 참이 될 수 없다. Oracle 공식 문서도 NOT IN 뒤의 목록에 NULL이 하나라도 있으면 어떤 행도 반환되지 않는다고 설명한다. 즉 **NOT IN 서브쿼리의 결과에 NULL이 섞여 있으면 메인쿼리 결과는 0행**이다.\n\n```\n-- 관리자가 아닌 사원을 찾으려는 SQL (MGR 칼럼에 NULL이 있음)\nSELECT ENAME FROM EMP\nWHERE EMPNO NOT IN (SELECT MGR FROM EMP);          -- 0행\n\nSELECT ENAME FROM EMP A\nWHERE NOT EXISTS (SELECT 1 FROM EMP B\n                  WHERE B.MGR = A.EMPNO);          -- 정상 결과\n```\n- 해결 방법: 서브쿼리에 `WHERE MGR IS NOT NULL`을 추가하거나 NOT EXISTS를 쓴다.\n- `IN`은 일치하는 값이 있으면 참이므로 목록의 NULL 때문에 결과가 사라지지 않는다.\n- NOT EXISTS는 서브쿼리 결과의 존재 여부만 보므로 NULL의 영향을 받지 않는다.\n\n> 암기: NOT IN + NULL = 결과 없음. EXISTS는 '있느냐 없느냐'만 본다.",
      "keyPoints": [
        "다중 칼럼 서브쿼리는 (칼럼1, 칼럼2) IN (SELECT ...)처럼 여러 칼럼을 쌍으로 비교하며 SQL Server는 지원하지 않는다.",
        "연관 서브쿼리는 서브쿼리 안에서 메인쿼리 칼럼을 참조하며, 메인쿼리 각 행의 값으로 서브쿼리 조건을 평가한다.",
        "EXISTS는 서브쿼리 결과가 1행 이상이면 참이고, 서브쿼리의 SELECT 목록은 결과에 영향을 주지 않는다.",
        "NOT IN 서브쿼리의 결과에 NULL이 하나라도 있으면 메인쿼리 결과는 0행이 된다.",
        "NOT EXISTS는 서브쿼리 결과의 NULL에 영향을 받지 않으므로 NOT IN의 NULL 문제를 피하는 데 쓴다."
      ],
      "sources": [
        {
          "title": "Oracle Database SQL Language Reference 19c - IN Condition (NOT IN과 NULL)",
          "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/IN-Condition.html"
        },
        {
          "title": "Oracle Database SQL Language Reference 19c - Comparison Conditions (ANY, SOME, ALL)",
          "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Comparison-Conditions.html"
        }
      ]
    },
    {
      "id": "sq2-u02-c03",
      "summary": "스칼라 서브쿼리는 한 행 한 칼럼만 돌려주는 서브쿼리로 주로 SELECT 절에 쓰고, 인라인 뷰는 FROM 절에서 테이블처럼 쓰는 서브쿼리이다. HAVING·UPDATE·INSERT 문의 서브쿼리 결과와, SELECT 문을 저장한 가상 테이블인 뷰의 장점(독립성·편리성·보안성)이 출제된다.",
      "body": "## 스칼라 서브쿼리 (Scalar Subquery)\n- 한 행, 한 칼럼(값 하나)만 반환하는 서브쿼리다. 주로 SELECT 절에 쓰며, 값 하나가 올 수 있는 곳 대부분에 쓸 수 있다.\n- 결과가 0행이면 NULL을 돌려준다. 2행 이상이면 오류가 난다(Oracle 공식 문서).\n- 메인쿼리 칼럼을 참조하는 연관 서브쿼리 형태가 많다.\n\n```\nSELECT D.DNAME,\n       (SELECT COUNT(*) FROM EMP E WHERE E.DEPTNO = D.DEPTNO) AS CNT,\n       (SELECT MAX(E.SAL) FROM EMP E WHERE E.DEPTNO = D.DEPTNO) AS MAX_SAL\nFROM DEPT D;\n```\n- 결과 행 수는 DEPT의 행 수와 같다. 사원이 없는 부서도 빠지지 않는다.\n- 사원이 없는 부서의 CNT는 0, MAX_SAL은 NULL이다. COUNT는 대상 행이 없으면 0을, MAX·SUM 등은 NULL을 돌려주기 때문이다.\n\n## 인라인 뷰 (Inline View)\n- FROM 절에 쓰는 서브쿼리다. SQL이 실행될 때만 만들어지고 사라지므로 동적 뷰(Dynamic View)라고도 한다.\n- 일반 테이블처럼 ALIAS를 붙여 조인할 수 있고, 인라인 뷰의 칼럼을 메인쿼리의 SELECT·WHERE 절에서 쓸 수 있다.\n- 인라인 뷰 안에는 ORDER BY를 쓸 수 있다(Top N 쿼리에 활용).\n- 집계 결과나 윈도우 함수 결과를 다시 조건으로 거를 때 쓴다.\n\n```\n-- 자기 부서 평균보다 급여가 많은 사원 (인라인 뷰 V)\nSELECT E.ENAME, E.SAL, V.AVG_SAL\nFROM EMP E,\n     (SELECT DEPTNO, AVG(SAL) AS AVG_SAL\n      FROM EMP GROUP BY DEPTNO) V\nWHERE E.DEPTNO = V.DEPTNO\n  AND E.SAL > V.AVG_SAL;\n```\n\n## HAVING 절의 서브쿼리\n그룹 집계 결과를 서브쿼리 결과와 비교한다.\n```\n-- 부서 평균 급여가 전체 평균 급여보다 높은 부서\nSELECT DEPTNO, AVG(SAL)\nFROM EMP\nGROUP BY DEPTNO\nHAVING AVG(SAL) > (SELECT AVG(SAL) FROM EMP);\n```\n\n## UPDATE·INSERT 문의 서브쿼리\n- UPDATE의 SET 절: `UPDATE DEPT_SUM D SET MAX_SAL = (SELECT MAX(E.SAL) FROM EMP E WHERE E.DEPTNO = D.DEPTNO);` 갱신 대상 행마다 서브쿼리를 계산해 넣는다. 서브쿼리 결과가 0행이거나 NULL이면 그 행의 칼럼은 NULL로 바뀐다(원래 값이 유지되지 않는다).\n- INSERT의 VALUES 절: `INSERT INTO DEPT VALUES ((SELECT MAX(DEPTNO) + 10 FROM DEPT), '기획');`처럼 값 자리에 스칼라 서브쿼리를 쓸 수 있다. 서브쿼리 결과 여러 행을 한꺼번에 넣는 INSERT ~ SELECT는 DML 단원에서 다룬다.\n\n## 뷰 (View)\n- `CREATE VIEW 뷰이름 AS SELECT ...;`로 만든다. 실제 데이터를 저장하지 않고 SELECT 문(뷰 정의)만 저장하는 가상 테이블이다. 뷰를 조회하면 저장된 정의가 실행되어 원본 테이블에서 데이터를 가져온다.\n- 삭제는 `DROP VIEW 뷰이름;`이고, Oracle에서 정의를 바꿀 때는 `CREATE OR REPLACE VIEW`를 쓴다.\n- 뷰를 바탕으로 또 다른 뷰를 만들 수 있다.\n\n| 장점 | 내용 |\n|---|---|\n| 독립성 | 테이블 구조가 바뀌어도 뷰 정의만 고치면 뷰를 쓰는 응용 프로그램은 고치지 않아도 된다 |\n| 편리성 | 복잡한 질의를 뷰로 정의해 두면 짧은 SELECT로 조회할 수 있다 |\n| 보안성 | 숨기고 싶은 칼럼(급여, 주민번호 등)을 빼고 뷰를 만들어 사용자에게 제공한다 |\n\n> 비교: 인라인 뷰는 SQL 안에서 한 번 쓰고 사라지고, 뷰는 정의가 데이터베이스에 저장되어 여러 SQL에서 재사용된다. 둘 다 데이터 자체를 따로 저장하지 않는다.",
      "keyPoints": [
        "스칼라 서브쿼리는 한 행 한 칼럼을 반환하며, 결과가 0행이면 NULL, 2행 이상이면 오류이다.",
        "인라인 뷰는 FROM 절의 서브쿼리로 동적 뷰라고도 하며, 그 칼럼을 메인쿼리에서 쓸 수 있고 내부에 ORDER BY를 쓸 수 있다.",
        "HAVING 절 서브쿼리는 그룹 집계 결과를 서브쿼리 결과와 비교한다.",
        "UPDATE의 SET 절 서브쿼리 결과가 0행이거나 NULL이면 해당 칼럼은 NULL로 갱신된다.",
        "뷰는 데이터를 저장하지 않고 SELECT 정의만 저장한 가상 테이블이며 장점은 독립성, 편리성, 보안성이다."
      ],
      "sources": [
        {
          "title": "Oracle Database SQL Language Reference 19c - Scalar Subquery Expressions",
          "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Scalar-Subquery-Expressions.html"
        },
        {
          "title": "Oracle Database SQL Language Reference 19c - CREATE VIEW",
          "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/CREATE-VIEW.html"
        }
      ]
    },
    {
      "id": "sq2-u02-c04",
      "summary": "집합 연산자는 여러 SELECT 결과를 위아래로 합친다. UNION·INTERSECT·MINUS는 중복 행을 제거하고 UNION ALL은 제거하지 않는다는 점, 칼럼 수와 데이터 타입 그룹이 맞아야 한다는 점, 결과 칼럼명은 첫 번째 SELECT를 따르고 ORDER BY는 맨 끝에 한 번만 쓴다는 점이 출제 포인트다.",
      "body": "## 집합 연산자 (Set Operator)\n두 개 이상의 SELECT 결과를 집합 연산으로 하나로 합친다. 조인이 칼럼을 옆으로 붙인다면 집합 연산자는 행을 위아래로 합친다.\n\n| 연산자 | 의미 | 중복 행 |\n|---|---|---|\n| UNION | 합집합 | 제거 |\n| UNION ALL | 합집합 | 그대로 둠 |\n| INTERSECT | 교집합(양쪽 결과에 모두 있는 행) | 제거 |\n| MINUS (Oracle) / EXCEPT (SQL Server) | 차집합(앞 결과에서 뒤 결과에 있는 행을 뺀 것) | 제거 |\n\n## 예시\nTAB1.C1 = 1, 1, 2, 3, 4 이고 TAB2.C1 = 2, 3, 3, 5 일 때\n\n| SQL | 결과 | 행 수 |\n|---|---|---|\n| TAB1 UNION TAB2 | 1, 2, 3, 4, 5 | 5 |\n| TAB1 UNION ALL TAB2 | 1, 1, 2, 3, 4, 2, 3, 3, 5 | 9 |\n| TAB1 INTERSECT TAB2 | 2, 3 | 2 |\n| TAB1 MINUS TAB2 | 1, 4 | 2 |\n| TAB2 MINUS TAB1 | 5 | 1 |\n\n```fig 집합 연산 결과: 칠한 부분이 결과이며 UNION·INTERSECT·MINUS 는 중복을 없애고, UNION ALL 은 두 결과를 그대로 이어 붙인다\n<svg viewBox=\"0 0 400 408\">\n  <text class=\"t-sm t-mono\" x=\"104\" y=\"12\">TAB1 = 1, 1, 2, 3, 4</text>\n  <text class=\"t-sm t-mono\" x=\"304\" y=\"12\">TAB2 = 2, 3, 3, 5</text>\n  <text class=\"t-sm t-b\" x=\"104\" y=\"36\">TAB1 UNION TAB2</text>\n  <circle class=\"f-mark s-none\" cx=\"78\" cy=\"96\" r=\"44\"/>\n  <circle class=\"f-mark s-none\" cx=\"130\" cy=\"96\" r=\"44\"/>\n  <path class=\"f-paper s-none\" d=\"M 104 60.5 A 44 44 0 0 1 104 131.5 A 44 44 0 0 1 104 60.5 Z\"/>\n  <path class=\"f-mark s-none\" d=\"M 104 60.5 A 44 44 0 0 1 104 131.5 A 44 44 0 0 1 104 60.5 Z\"/>\n  <circle cx=\"78\" cy=\"96\" r=\"44\"/>\n  <circle cx=\"130\" cy=\"96\" r=\"44\"/>\n  <text x=\"56\" y=\"96\">1, 4</text>\n  <text x=\"104\" y=\"96\">2, 3</text>\n  <text x=\"152\" y=\"96\">5</text>\n  <text class=\"t-sm t-pencil\" x=\"52\" y=\"150\">TAB1</text>\n  <text class=\"t-sm t-pencil\" x=\"156\" y=\"150\">TAB2</text>\n  <text class=\"t-b\" x=\"104\" y=\"168\">1, 2, 3, 4, 5</text>\n  <text class=\"t-sm t-b\" x=\"304\" y=\"36\">TAB1 INTERSECT TAB2</text>\n  <path class=\"f-mark s-none\" d=\"M 304 60.5 A 44 44 0 0 1 304 131.5 A 44 44 0 0 1 304 60.5 Z\"/>\n  <circle cx=\"278\" cy=\"96\" r=\"44\"/>\n  <circle cx=\"330\" cy=\"96\" r=\"44\"/>\n  <text x=\"256\" y=\"96\">1, 4</text>\n  <text x=\"304\" y=\"96\">2, 3</text>\n  <text x=\"352\" y=\"96\">5</text>\n  <text class=\"t-sm t-pencil\" x=\"252\" y=\"150\">TAB1</text>\n  <text class=\"t-sm t-pencil\" x=\"356\" y=\"150\">TAB2</text>\n  <text class=\"t-b\" x=\"304\" y=\"168\">2, 3</text>\n  <text class=\"t-sm t-b\" x=\"104\" y=\"192\">TAB1 MINUS TAB2</text>\n  <circle class=\"f-mark s-none\" cx=\"78\" cy=\"252\" r=\"44\"/>\n  <path class=\"f-paper s-none\" d=\"M 104 216.5 A 44 44 0 0 1 104 287.5 A 44 44 0 0 1 104 216.5 Z\"/>\n  <circle cx=\"78\" cy=\"252\" r=\"44\"/>\n  <circle cx=\"130\" cy=\"252\" r=\"44\"/>\n  <text x=\"56\" y=\"252\">1, 4</text>\n  <text x=\"104\" y=\"252\">2, 3</text>\n  <text x=\"152\" y=\"252\">5</text>\n  <text class=\"t-sm t-pencil\" x=\"52\" y=\"306\">TAB1</text>\n  <text class=\"t-sm t-pencil\" x=\"156\" y=\"306\">TAB2</text>\n  <text class=\"t-b\" x=\"104\" y=\"324\">1, 4</text>\n  <text class=\"t-sm t-b\" x=\"304\" y=\"192\">TAB2 MINUS TAB1</text>\n  <circle class=\"f-mark s-none\" cx=\"330\" cy=\"252\" r=\"44\"/>\n  <path class=\"f-paper s-none\" d=\"M 304 216.5 A 44 44 0 0 1 304 287.5 A 44 44 0 0 1 304 216.5 Z\"/>\n  <circle cx=\"278\" cy=\"252\" r=\"44\"/>\n  <circle cx=\"330\" cy=\"252\" r=\"44\"/>\n  <text x=\"256\" y=\"252\">1, 4</text>\n  <text x=\"304\" y=\"252\">2, 3</text>\n  <text x=\"352\" y=\"252\">5</text>\n  <text class=\"t-sm t-pencil\" x=\"252\" y=\"306\">TAB1</text>\n  <text class=\"t-sm t-pencil\" x=\"356\" y=\"306\">TAB2</text>\n  <text class=\"t-b\" x=\"304\" y=\"324\">5</text>\n  <text class=\"t-sm t-b\" x=\"200\" y=\"348\">TAB1 UNION ALL TAB2 → 9행</text>\n  <rect class=\"f-soft\" x=\"60\" y=\"360\" width=\"30\" height=\"26\"/><text x=\"75\" y=\"373\">1</text>\n  <rect class=\"f-soft\" x=\"90\" y=\"360\" width=\"30\" height=\"26\"/><text x=\"105\" y=\"373\">1</text>\n  <rect class=\"f-soft\" x=\"120\" y=\"360\" width=\"30\" height=\"26\"/><text x=\"135\" y=\"373\">2</text>\n  <rect class=\"f-soft\" x=\"150\" y=\"360\" width=\"30\" height=\"26\"/><text x=\"165\" y=\"373\">3</text>\n  <rect class=\"f-soft\" x=\"180\" y=\"360\" width=\"30\" height=\"26\"/><text x=\"195\" y=\"373\">4</text>\n  <rect class=\"f-blue\" x=\"220\" y=\"360\" width=\"30\" height=\"26\"/><text x=\"235\" y=\"373\">2</text>\n  <rect class=\"f-blue\" x=\"250\" y=\"360\" width=\"30\" height=\"26\"/><text x=\"265\" y=\"373\">3</text>\n  <rect class=\"f-blue\" x=\"280\" y=\"360\" width=\"30\" height=\"26\"/><text x=\"295\" y=\"373\">3</text>\n  <rect class=\"f-blue\" x=\"310\" y=\"360\" width=\"30\" height=\"26\"/><text x=\"325\" y=\"373\">5</text>\n  <text class=\"t-sm t-pencil\" x=\"135\" y=\"398\">TAB1 결과</text>\n  <text class=\"t-sm t-pencil\" x=\"280\" y=\"398\">TAB2 결과</text>\n</svg>\n```\n\n- 중복 제거는 두 결과 사이뿐 아니라 한쪽 결과 안의 중복에도 적용된다. TAB1에 1이 두 번 있어도 UNION, MINUS 결과에는 한 번만 나온다.\n- UNION ALL의 행 수는 각 SELECT 결과 행 수의 합이다.\n- MINUS는 앞뒤 순서를 바꾸면 결과가 달라진다.\n- 여러 칼럼을 조회하면 모든 칼럼 값의 조합(행 전체)이 같아야 같은 행으로 본다.\n\n## 작성 규칙\n- 각 SELECT의 칼럼 수가 같아야 하고, 같은 위치의 칼럼은 같은 데이터 타입 그룹(숫자형끼리, 문자형끼리)이어야 한다. Oracle은 집합 연산자에서 데이터 타입 그룹 사이의 암시적 변환을 하지 않으므로 문자와 숫자가 섞이면 오류가 난다.\n- 결과의 칼럼명(헤더)은 첫 번째 SELECT의 칼럼명이나 ALIAS를 따른다.\n- ORDER BY는 개별 SELECT에 쓸 수 없고 전체 SQL의 맨 마지막에 한 번만 쓴다. 정렬 기준은 첫 번째 SELECT의 칼럼명·ALIAS나 칼럼 위치 번호로 지정한다.\n- Oracle은 모든 집합 연산자의 우선순위가 같아 왼쪽부터 차례로 처리하고, 괄호로 처리 순서를 바꿀 수 있다. Oracle 공식 문서는 INTERSECT를 다른 연산자와 섞어 쓸 때 괄호로 순서를 명시하라고 권고한다.\n\n```\nSELECT DEPTNO AS 부서, SAL AS 금액 FROM EMP WHERE SAL >= 3000\nUNION ALL\nSELECT DEPTNO, SUM(SAL) FROM EMP GROUP BY DEPTNO\nORDER BY 1, 2;          -- 헤더는 '부서', '금액'\n```\n\n## 정렬과 성능\nUNION, INTERSECT, MINUS는 중복을 없애는 과정에서 정렬 작업이 일어날 수 있다. 그렇다고 결과 순서가 보장되는 것은 아니므로 순서가 필요하면 마지막에 ORDER BY를 쓴다. UNION ALL은 중복 제거를 하지 않아 일반적으로 UNION보다 부담이 적다. 각 결과 안에도, 두 결과 사이에도 중복 행이 없다는 것이 확실하면 UNION 대신 UNION ALL을 써도 결과가 같다.\n\n> 암기: ALL이 붙은 UNION ALL만 중복을 남긴다. 헤더는 첫 SELECT, ORDER BY는 맨 끝에 한 번.",
      "keyPoints": [
        "UNION, INTERSECT, MINUS(EXCEPT)는 중복 행을 제거하고, UNION ALL은 중복 행을 그대로 둔다.",
        "집합 연산자로 연결하는 SELECT들은 칼럼 수가 같고 대응 칼럼의 데이터 타입 그룹이 같아야 한다.",
        "결과의 칼럼명은 첫 번째 SELECT의 칼럼명이나 ALIAS를 따른다.",
        "ORDER BY는 전체 SQL의 맨 마지막에 한 번만 쓸 수 있다.",
        "Oracle의 MINUS는 SQL Server의 EXCEPT에 해당하며, 앞 결과에서 뒤 결과에 있는 행을 뺀 차집합이다.",
        "Oracle은 집합 연산자의 우선순위가 모두 같아 왼쪽부터 처리하며 괄호로 순서를 지정할 수 있다."
      ],
      "sources": [
        {
          "title": "Oracle Database SQL Language Reference 19c - The UNION [ALL], INTERSECT, MINUS Operators",
          "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/The-UNION-ALL-INTERSECT-MINUS-Operators.html"
        },
        {
          "title": "Oracle Database SQL Language Reference 19c - SELECT (set operators, 결과 칼럼명)",
          "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/SELECT.html"
        }
      ]
    },
    {
      "id": "sq2-u02-c05",
      "summary": "ROLLUP은 GROUP BY 절에 지정한 칼럼을 오른쪽부터 하나씩 줄여 가며 소계와 총계를 만든다. 칼럼이 N개면 N+1개의 그룹 레벨이 생기고 인수 순서에 따라 결과가 달라지며, 부분 ROLLUP과 괄호 묶음을 포함한 결과 행 수 계산 문제가 자주 나온다.",
      "body": "## 그룹 함수 (Group Function)\nGROUP BY 절에 ROLLUP, CUBE, GROUPING SETS를 쓰면 한 번의 SQL로 여러 단위의 소계와 총계를 함께 구할 수 있다. 이들이 없으면 GROUP BY 단위가 다른 SELECT를 여러 개 만들어 UNION ALL로 이어야 같은 결과가 나온다.\n\n## ROLLUP의 동작\n`GROUP BY ROLLUP(A, B)`는 다음 그룹을 각각 집계한 결과를 합친 것과 같다.\n\n| 그룹 | 의미 |\n|---|---|\n| (A, B) | A, B별 집계 |\n| (A) | A별 소계 |\n| () | 전체 총계 |\n\n- 칼럼이 N개면 N+1개 그룹 레벨이 생긴다. ROLLUP(A, B, C) → (A, B, C), (A, B), (A), ().\n- 오른쪽 칼럼부터 하나씩 빼므로 **인수 순서가 바뀌면 결과가 달라진다**. ROLLUP(B, A)는 (B, A), (B), ()를 만든다.\n- 소계·총계 행에서 집계에서 빠진 칼럼은 NULL로 표시된다. 원래 데이터의 NULL과 구분할 때는 GROUPING 함수를 쓴다(다음 개념).\n- 결과를 원하는 순서로 보려면 ORDER BY를 쓴다.\n\n## 예제와 행 수\n```\nSELECT REGION, PRODUCT, SUM(AMT)\nFROM SALES\nGROUP BY ROLLUP(REGION, PRODUCT);\n```\nSALES에 (지역, 상품, 금액)이 (서울, A, 100), (서울, B, 200), (서울, A, 50), (부산, A, 300), (부산, C, 150)의 5행만 있다고 하면 결과는 다음과 같다(보기 좋게 정렬함).\n\n| REGION | PRODUCT | SUM(AMT) | 레벨 |\n|---|---|---|---|\n| 부산 | A | 300 | (지역, 상품) |\n| 부산 | C | 150 | (지역, 상품) |\n| 부산 | NULL | 450 | 부산 소계 |\n| 서울 | A | 150 | (지역, 상품) |\n| 서울 | B | 200 | (지역, 상품) |\n| 서울 | NULL | 350 | 서울 소계 |\n| NULL | NULL | 800 | 총계 |\n\n행 수 = (지역, 상품) 서로 다른 조합 4 + 지역 2 + 총계 1 = 7행이다. 서울-A는 원본에 2행이 있어도 (서울, A) 그룹은 1행(100 + 50 = 150)이다.\n\n```fig ROLLUP(REGION, PRODUCT) 는 오른쪽 칼럼부터 빼면서 집계해 4행, 2행, 1행을 만들고 모두 7행을 돌려준다\n<svg viewBox=\"0 0 400 264\">\n  <text class=\"t-sm t-b\" x=\"47\" y=\"12\">SALES 원본</text>\n  <text class=\"t-pencil\" x=\"47\" y=\"30\">5행</text>\n  <text class=\"t-sm t-b\" x=\"149\" y=\"12\">(지역, 상품)</text>\n  <text class=\"t-b t-blue\" x=\"149\" y=\"30\">4행</text>\n  <text class=\"t-sm t-b\" x=\"251\" y=\"12\">(지역)</text>\n  <text class=\"t-b t-blue\" x=\"251\" y=\"30\">2행</text>\n  <text class=\"t-sm t-b\" x=\"353\" y=\"12\">()</text>\n  <text class=\"t-b t-blue\" x=\"353\" y=\"30\">1행</text>\n  <rect x=\"6\" y=\"46\" width=\"82\" height=\"26\"/>\n  <text class=\"t-sm\" x=\"47\" y=\"59\">부산 A 300</text>\n  <rect x=\"6\" y=\"80\" width=\"82\" height=\"26\"/>\n  <text class=\"t-sm\" x=\"47\" y=\"93\">부산 C 150</text>\n  <rect x=\"6\" y=\"114\" width=\"82\" height=\"26\"/>\n  <text class=\"t-sm\" x=\"47\" y=\"127\">서울 A 100</text>\n  <rect x=\"6\" y=\"148\" width=\"82\" height=\"26\"/>\n  <text class=\"t-sm\" x=\"47\" y=\"161\">서울 A 50</text>\n  <rect x=\"6\" y=\"182\" width=\"82\" height=\"26\"/>\n  <text class=\"t-sm\" x=\"47\" y=\"195\">서울 B 200</text>\n  <rect class=\"f-blue\" x=\"108\" y=\"46\" width=\"82\" height=\"26\"/>\n  <text class=\"t-sm\" x=\"149\" y=\"59\">부산 A 300</text>\n  <rect class=\"f-blue\" x=\"108\" y=\"80\" width=\"82\" height=\"26\"/>\n  <text class=\"t-sm\" x=\"149\" y=\"93\">부산 C 150</text>\n  <rect class=\"f-blue\" x=\"108\" y=\"131\" width=\"82\" height=\"26\"/>\n  <text class=\"t-sm\" x=\"149\" y=\"144\">서울 A 150</text>\n  <rect class=\"f-blue\" x=\"108\" y=\"182\" width=\"82\" height=\"26\"/>\n  <text class=\"t-sm\" x=\"149\" y=\"195\">서울 B 200</text>\n  <line class=\"s-pencil\" x1=\"88\" y1=\"59\" x2=\"108\" y2=\"59\"/>\n  <line class=\"s-pencil\" x1=\"88\" y1=\"93\" x2=\"108\" y2=\"93\"/>\n  <line class=\"s-pencil\" x1=\"88\" y1=\"127\" x2=\"108\" y2=\"144\"/>\n  <line class=\"s-pencil\" x1=\"88\" y1=\"161\" x2=\"108\" y2=\"144\"/>\n  <line class=\"s-pencil\" x1=\"88\" y1=\"195\" x2=\"108\" y2=\"195\"/>\n  <rect class=\"f-ok\" x=\"210\" y=\"56\" width=\"82\" height=\"40\"/>\n  <text class=\"t-sm\" x=\"251\" y=\"68\">부산, NULL</text>\n  <text class=\"t-b\" x=\"251\" y=\"85\">450</text>\n  <rect class=\"f-ok\" x=\"210\" y=\"149.5\" width=\"82\" height=\"40\"/>\n  <text class=\"t-sm\" x=\"251\" y=\"161.5\">서울, NULL</text>\n  <text class=\"t-b\" x=\"251\" y=\"178.5\">350</text>\n  <rect class=\"f-mark\" x=\"312\" y=\"102.75\" width=\"82\" height=\"40\"/>\n  <text class=\"t-sm\" x=\"353\" y=\"114.75\">NULL, NULL</text>\n  <text class=\"t-b\" x=\"353\" y=\"131.75\">800</text>\n  <line class=\"s-pencil\" x1=\"190\" y1=\"59\" x2=\"210\" y2=\"76\"/>\n  <line class=\"s-pencil\" x1=\"190\" y1=\"93\" x2=\"210\" y2=\"76\"/>\n  <line class=\"s-pencil\" x1=\"190\" y1=\"144\" x2=\"210\" y2=\"169.5\"/>\n  <line class=\"s-pencil\" x1=\"190\" y1=\"195\" x2=\"210\" y2=\"169.5\"/>\n  <line class=\"s-pencil\" x1=\"292\" y1=\"76\" x2=\"312\" y2=\"122.75\"/>\n  <line class=\"s-pencil\" x1=\"292\" y1=\"169.5\" x2=\"312\" y2=\"122.75\"/>\n  <text class=\"t-b\" x=\"251\" y=\"226\">결과 4 + 2 + 1 = 7행</text>\n  <text class=\"t-sm t-pencil\" x=\"200\" y=\"250\">서울 A는 원본이 2행이어도 (서울, A) 그룹은 1행</text>\n</svg>\n```\n\n같은 데이터로 `ROLLUP(PRODUCT, REGION)`을 쓰면 (상품, 지역) 4 + 상품 3(A, B, C) + 총계 1 = 8행이 된다.\n\n## 부분 ROLLUP과 괄호 묶음\n| GROUP BY 절 | 만들어지는 그룹 |\n|---|---|\n| ROLLUP(A, B) | (A, B), (A), () |\n| A, ROLLUP(B) | (A, B), (A) — 총계 없음 |\n| ROLLUP((A, B)) | (A, B), () |\n| ROLLUP(A, (B, C)) | (A, B, C), (A), () |\n\n- ROLLUP 밖에 둔 칼럼(부분 ROLLUP)은 모든 그룹에 항상 포함되므로 그 칼럼을 뺀 전체 총계가 생기지 않는다. Oracle 공식 문서도 `GROUP BY expr1, ROLLUP(expr2, expr3)`은 총계 행을 만들지 않는다고 설명한다.\n- 괄호로 묶은 칼럼들(복합 칼럼)은 하나의 단위로 취급되어 함께 빠지거나 함께 남는다.\n\n> 행 수 계산 요령: 그룹 레벨마다 '서로 다른 값 조합의 개수'를 구해 모두 더한다.",
      "keyPoints": [
        "ROLLUP(A, B)는 (A, B), (A), () 그룹을 집계하며, 칼럼 N개면 N+1개의 그룹 레벨이 생긴다.",
        "ROLLUP은 오른쪽 칼럼부터 하나씩 빼며 소계를 만들므로 인수 순서가 바뀌면 결과가 달라진다.",
        "GROUP BY A, ROLLUP(B)는 (A, B), (A)만 만들고 전체 총계 행은 만들지 않는다.",
        "ROLLUP((A, B))처럼 괄호로 묶은 칼럼은 한 단위로 취급되어 (A, B)와 ()만 만든다.",
        "소계·총계 행에서 집계 대상에서 빠진 칼럼은 NULL로 표시된다."
      ],
      "sources": [
        {
          "title": "Oracle Database SQL Language Reference 19c - SELECT (group_by_clause: ROLLUP, CUBE, GROUPING SETS)",
          "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/SELECT.html"
        },
        {
          "title": "Oracle Database Data Warehousing Guide 19c - SQL for Aggregation in Data Warehouses (Partial Rollup, Composite Columns, GROUPING)",
          "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/dwhsg/sql-aggregation-data-warehouses.html"
        }
      ]
    },
    {
      "id": "sq2-u02-c06",
      "summary": "CUBE는 지정한 칼럼의 모든 조합(2의 N제곱)으로 집계하고, GROUPING SETS는 괄호 안에 나열한 그룹만 각각 집계한다. GROUPING 함수로 소계·총계 행을 구분하는 방법과, ROLLUP·CUBE를 GROUPING SETS로 바꿔 쓰는 동등 표현이 자주 출제된다.",
      "body": "## CUBE\n`GROUP BY CUBE(A, B)`는 가능한 모든 조합으로 집계한다.\n\n| 그룹 | 의미 |\n|---|---|\n| (A, B) | A, B별 집계 |\n| (A) | A별 소계 |\n| (B) | B별 소계 |\n| () | 전체 총계 |\n\n- 칼럼이 N개면 2^N개 그룹 레벨이 생긴다(3개면 8개).\n- 모든 조합을 만들므로 인수 순서를 바꿔도 만들어지는 그룹은 같다.\n- 다차원 소계를 한 번에 얻을 수 있지만 집계할 조합이 많아 시스템 부담이 크다.\n\n## GROUPING SETS\n`GROUP BY GROUPING SETS(A, B)`는 괄호 안에 나열한 그룹만 각각 집계하고 그 결과를 UNION ALL로 합친다(Oracle 공식 문서).\n- GROUPING SETS(A, B) → (A), (B). 총계가 없다. 총계가 필요하면 `()`를 넣는다: GROUPING SETS(A, B, ()).\n- 여러 칼럼을 한 그룹으로 만들려면 괄호로 묶는다: GROUPING SETS((A, B), A, ()).\n- 나열 순서를 바꿔도 만들어지는 그룹은 같다.\n- UNION ALL로 합치므로 같은 그룹을 두 번 쓰면 같은 행이 중복해서 나온다.\n\n## 행 수 비교 예\n지역 3개, 상품 4개, (지역, 상품) 조합 6개인 판매 테이블이라면:\n\n| GROUP BY 절 | 그룹 | 행 수 |\n|---|---|---|\n| ROLLUP(지역, 상품) | (지역, 상품), (지역), () | 6 + 3 + 1 = 10 |\n| CUBE(지역, 상품) | (지역, 상품), (지역), (상품), () | 6 + 3 + 4 + 1 = 14 |\n| GROUPING SETS(지역, 상품) | (지역), (상품) | 3 + 4 = 7 |\n| GROUPING SETS((지역, 상품), ()) | (지역, 상품), () | 6 + 1 = 7 |\n\n```fig 지역 3개·상품 4개를 가로세로로 놓고 GROUP BY 절마다 어느 칸이 결과 행으로 나오는지 본 것 (조합 6개의 위치는 예시)\n<svg viewBox=\"0 0 400 424\">\n  <rect class=\"f-blue\" x=\"20\" y=\"3\" width=\"18\" height=\"14\"/>\n  <text class=\"t-l t-sm\" x=\"46\" y=\"10\">(지역, 상품) 6행</text>\n  <rect class=\"f-ok\" x=\"210\" y=\"3\" width=\"18\" height=\"14\"/>\n  <text class=\"t-l t-sm\" x=\"236\" y=\"10\">(지역) 소계 3행</text>\n  <rect class=\"f-mark\" x=\"20\" y=\"25\" width=\"18\" height=\"14\"/>\n  <text class=\"t-l t-sm\" x=\"46\" y=\"32\">(상품) 소계 4행</text>\n  <rect class=\"f-hl\" x=\"210\" y=\"25\" width=\"18\" height=\"14\"/>\n  <text class=\"t-l t-sm\" x=\"236\" y=\"32\">() 총계 1행</text>\n  <text class=\"t-sm t-b\" x=\"100\" y=\"76\">ROLLUP(지역, 상품)</text>\n  <text class=\"t-sm t-pencil\" x=\"90\" y=\"95\">상품</text>\n  <text class=\"t-sm t-pencil\" x=\"24\" y=\"134\">지역</text>\n  <rect class=\"f-blue w1 s-pencil\" x=\"42\" y=\"104\" width=\"24\" height=\"20\"/>\n  <rect class=\"f-blue w1 s-pencil\" x=\"66\" y=\"104\" width=\"24\" height=\"20\"/>\n  <rect class=\"w1 s-pencil\" x=\"90\" y=\"104\" width=\"24\" height=\"20\"/>\n  <rect class=\"w1 s-pencil\" x=\"114\" y=\"104\" width=\"24\" height=\"20\"/>\n  <rect class=\"w1 s-pencil\" x=\"42\" y=\"124\" width=\"24\" height=\"20\"/>\n  <rect class=\"f-blue w1 s-pencil\" x=\"66\" y=\"124\" width=\"24\" height=\"20\"/>\n  <rect class=\"f-blue w1 s-pencil\" x=\"90\" y=\"124\" width=\"24\" height=\"20\"/>\n  <rect class=\"w1 s-pencil\" x=\"114\" y=\"124\" width=\"24\" height=\"20\"/>\n  <rect class=\"f-blue w1 s-pencil\" x=\"42\" y=\"144\" width=\"24\" height=\"20\"/>\n  <rect class=\"w1 s-pencil\" x=\"66\" y=\"144\" width=\"24\" height=\"20\"/>\n  <rect class=\"w1 s-pencil\" x=\"90\" y=\"144\" width=\"24\" height=\"20\"/>\n  <rect class=\"f-blue w1 s-pencil\" x=\"114\" y=\"144\" width=\"24\" height=\"20\"/>\n  <rect class=\"f-ok w1\" x=\"144\" y=\"104\" width=\"24\" height=\"20\"/>\n  <rect class=\"f-ok w1\" x=\"144\" y=\"124\" width=\"24\" height=\"20\"/>\n  <rect class=\"f-ok w1\" x=\"144\" y=\"144\" width=\"24\" height=\"20\"/>\n  <rect class=\"f-hl w1\" x=\"144\" y=\"170\" width=\"24\" height=\"20\"/>\n  <text class=\"t-b\" x=\"100\" y=\"206\">6 + 3 + 1 = 10행</text>\n  <text class=\"t-sm t-b\" x=\"300\" y=\"76\">CUBE(지역, 상품)</text>\n  <text class=\"t-sm t-pencil\" x=\"290\" y=\"95\">상품</text>\n  <text class=\"t-sm t-pencil\" x=\"224\" y=\"134\">지역</text>\n  <rect class=\"f-blue w1 s-pencil\" x=\"242\" y=\"104\" width=\"24\" height=\"20\"/>\n  <rect class=\"f-blue w1 s-pencil\" x=\"266\" y=\"104\" width=\"24\" height=\"20\"/>\n  <rect class=\"w1 s-pencil\" x=\"290\" y=\"104\" width=\"24\" height=\"20\"/>\n  <rect class=\"w1 s-pencil\" x=\"314\" y=\"104\" width=\"24\" height=\"20\"/>\n  <rect class=\"w1 s-pencil\" x=\"242\" y=\"124\" width=\"24\" height=\"20\"/>\n  <rect class=\"f-blue w1 s-pencil\" x=\"266\" y=\"124\" width=\"24\" height=\"20\"/>\n  <rect class=\"f-blue w1 s-pencil\" x=\"290\" y=\"124\" width=\"24\" height=\"20\"/>\n  <rect class=\"w1 s-pencil\" x=\"314\" y=\"124\" width=\"24\" height=\"20\"/>\n  <rect class=\"f-blue w1 s-pencil\" x=\"242\" y=\"144\" width=\"24\" height=\"20\"/>\n  <rect class=\"w1 s-pencil\" x=\"266\" y=\"144\" width=\"24\" height=\"20\"/>\n  <rect class=\"w1 s-pencil\" x=\"290\" y=\"144\" width=\"24\" height=\"20\"/>\n  <rect class=\"f-blue w1 s-pencil\" x=\"314\" y=\"144\" width=\"24\" height=\"20\"/>\n  <rect class=\"f-ok w1\" x=\"344\" y=\"104\" width=\"24\" height=\"20\"/>\n  <rect class=\"f-ok w1\" x=\"344\" y=\"124\" width=\"24\" height=\"20\"/>\n  <rect class=\"f-ok w1\" x=\"344\" y=\"144\" width=\"24\" height=\"20\"/>\n  <rect class=\"f-mark w1\" x=\"242\" y=\"170\" width=\"24\" height=\"20\"/>\n  <rect class=\"f-mark w1\" x=\"266\" y=\"170\" width=\"24\" height=\"20\"/>\n  <rect class=\"f-mark w1\" x=\"290\" y=\"170\" width=\"24\" height=\"20\"/>\n  <rect class=\"f-mark w1\" x=\"314\" y=\"170\" width=\"24\" height=\"20\"/>\n  <rect class=\"f-hl w1\" x=\"344\" y=\"170\" width=\"24\" height=\"20\"/>\n  <text class=\"t-b\" x=\"300\" y=\"206\">6 + 3 + 4 + 1 = 14행</text>\n  <line class=\"s-rule\" x1=\"10\" y1=\"222\" x2=\"390\" y2=\"222\"/>\n  <line class=\"s-rule\" x1=\"200\" y1=\"54\" x2=\"200\" y2=\"392\"/>\n  <text class=\"t-sm t-b\" x=\"100\" y=\"238\">GROUPING SETS</text>\n  <text class=\"t-sm t-b\" x=\"100\" y=\"253\">(지역, 상품)</text>\n  <text class=\"t-sm t-pencil\" x=\"90\" y=\"271\">상품</text>\n  <text class=\"t-sm t-pencil\" x=\"24\" y=\"310\">지역</text>\n  <rect class=\"w1 s-pencil\" x=\"42\" y=\"280\" width=\"24\" height=\"20\"/>\n  <rect class=\"w1 s-pencil\" x=\"66\" y=\"280\" width=\"24\" height=\"20\"/>\n  <rect class=\"w1 s-pencil\" x=\"90\" y=\"280\" width=\"24\" height=\"20\"/>\n  <rect class=\"w1 s-pencil\" x=\"114\" y=\"280\" width=\"24\" height=\"20\"/>\n  <rect class=\"w1 s-pencil\" x=\"42\" y=\"300\" width=\"24\" height=\"20\"/>\n  <rect class=\"w1 s-pencil\" x=\"66\" y=\"300\" width=\"24\" height=\"20\"/>\n  <rect class=\"w1 s-pencil\" x=\"90\" y=\"300\" width=\"24\" height=\"20\"/>\n  <rect class=\"w1 s-pencil\" x=\"114\" y=\"300\" width=\"24\" height=\"20\"/>\n  <rect class=\"w1 s-pencil\" x=\"42\" y=\"320\" width=\"24\" height=\"20\"/>\n  <rect class=\"w1 s-pencil\" x=\"66\" y=\"320\" width=\"24\" height=\"20\"/>\n  <rect class=\"w1 s-pencil\" x=\"90\" y=\"320\" width=\"24\" height=\"20\"/>\n  <rect class=\"w1 s-pencil\" x=\"114\" y=\"320\" width=\"24\" height=\"20\"/>\n  <rect class=\"f-ok w1\" x=\"144\" y=\"280\" width=\"24\" height=\"20\"/>\n  <rect class=\"f-ok w1\" x=\"144\" y=\"300\" width=\"24\" height=\"20\"/>\n  <rect class=\"f-ok w1\" x=\"144\" y=\"320\" width=\"24\" height=\"20\"/>\n  <rect class=\"f-mark w1\" x=\"42\" y=\"346\" width=\"24\" height=\"20\"/>\n  <rect class=\"f-mark w1\" x=\"66\" y=\"346\" width=\"24\" height=\"20\"/>\n  <rect class=\"f-mark w1\" x=\"90\" y=\"346\" width=\"24\" height=\"20\"/>\n  <rect class=\"f-mark w1\" x=\"114\" y=\"346\" width=\"24\" height=\"20\"/>\n  <text class=\"t-b\" x=\"100\" y=\"382\">3 + 4 = 7행</text>\n  <text class=\"t-sm t-b\" x=\"300\" y=\"238\">GROUPING SETS</text>\n  <text class=\"t-sm t-b\" x=\"300\" y=\"253\">((지역, 상품), ())</text>\n  <text class=\"t-sm t-pencil\" x=\"290\" y=\"271\">상품</text>\n  <text class=\"t-sm t-pencil\" x=\"224\" y=\"310\">지역</text>\n  <rect class=\"f-blue w1 s-pencil\" x=\"242\" y=\"280\" width=\"24\" height=\"20\"/>\n  <rect class=\"f-blue w1 s-pencil\" x=\"266\" y=\"280\" width=\"24\" height=\"20\"/>\n  <rect class=\"w1 s-pencil\" x=\"290\" y=\"280\" width=\"24\" height=\"20\"/>\n  <rect class=\"w1 s-pencil\" x=\"314\" y=\"280\" width=\"24\" height=\"20\"/>\n  <rect class=\"w1 s-pencil\" x=\"242\" y=\"300\" width=\"24\" height=\"20\"/>\n  <rect class=\"f-blue w1 s-pencil\" x=\"266\" y=\"300\" width=\"24\" height=\"20\"/>\n  <rect class=\"f-blue w1 s-pencil\" x=\"290\" y=\"300\" width=\"24\" height=\"20\"/>\n  <rect class=\"w1 s-pencil\" x=\"314\" y=\"300\" width=\"24\" height=\"20\"/>\n  <rect class=\"f-blue w1 s-pencil\" x=\"242\" y=\"320\" width=\"24\" height=\"20\"/>\n  <rect class=\"w1 s-pencil\" x=\"266\" y=\"320\" width=\"24\" height=\"20\"/>\n  <rect class=\"w1 s-pencil\" x=\"290\" y=\"320\" width=\"24\" height=\"20\"/>\n  <rect class=\"f-blue w1 s-pencil\" x=\"314\" y=\"320\" width=\"24\" height=\"20\"/>\n  <rect class=\"f-hl w1\" x=\"344\" y=\"346\" width=\"24\" height=\"20\"/>\n  <text class=\"t-b\" x=\"300\" y=\"382\">6 + 1 = 7행</text>\n  <text class=\"t-sm t-pencil\" x=\"200\" y=\"408\">색이 없는 칸은 결과 행으로 나오지 않는다</text>\n</svg>\n```\n\n## 동등 표현\n| 표현 | 같은 결과를 내는 GROUPING SETS |\n|---|---|\n| ROLLUP(A, B) | GROUPING SETS((A, B), A, ()) |\n| CUBE(A, B) | GROUPING SETS((A, B), A, B, ()) |\n| A, ROLLUP(B) | GROUPING SETS((A, B), A) |\n| GROUPING SETS(A, B) | GROUP BY A 결과 UNION ALL GROUP BY B 결과 |\n\n## GROUPING 함수\n- `GROUPING(칼럼)`은 그 행에서 해당 칼럼의 NULL이 ROLLUP·CUBE·GROUPING SETS 집계로 생긴 것(소계·총계 행)이면 1, 그 밖의 값이면 0을 돌려준다. 원래 데이터에 저장된 NULL은 0이다.\n- CASE나 DECODE와 함께 써서 소계·총계 행에 이름을 붙인다.\n\n```\nSELECT CASE GROUPING(REGION) WHEN 1 THEN '전체'\n            ELSE REGION END AS 지역,\n       SUM(AMT) AS 합계\nFROM SALES\nGROUP BY ROLLUP(REGION);\n-- 지역별 합계 행들 + '전체' 총계 행 1개\n```\n\nCUBE(지역, 상품) 결과에서 GROUPING 값의 조합은 다음과 같다.\n\n| GROUPING(지역) | GROUPING(상품) | 행의 의미 |\n|---|---|---|\n| 0 | 0 | 지역·상품별 집계 |\n| 0 | 1 | 지역별 소계 |\n| 1 | 0 | 상품별 소계 |\n| 1 | 1 | 전체 총계 |\n\n> 암기: ROLLUP은 N+1(순서 중요), CUBE는 2^N(순서 무관), GROUPING SETS는 쓴 것만(총계도 ()를 써야 나온다).",
      "keyPoints": [
        "CUBE(A, B)는 (A, B), (A), (B), () 모든 조합을 집계하며 칼럼 N개면 2^N개의 그룹이 생긴다.",
        "CUBE와 GROUPING SETS는 인수 순서를 바꿔도 만들어지는 그룹이 같다.",
        "GROUPING SETS(A, B)는 A별, B별 집계만 만들며 총계는 ()를 넣어야 생긴다.",
        "GROUPING(칼럼)은 집계로 생긴 소계·총계 행이면 1, 일반 행이면 0을 반환한다.",
        "ROLLUP(A, B)는 GROUPING SETS((A, B), A, ())와, CUBE(A, B)는 GROUPING SETS((A, B), A, B, ())와 같다."
      ],
      "sources": [
        {
          "title": "Oracle Database SQL Language Reference 19c - SELECT (group_by_clause: ROLLUP, CUBE, GROUPING SETS)",
          "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/SELECT.html"
        },
        {
          "title": "Oracle Database Data Warehousing Guide 19c - SQL for Aggregation in Data Warehouses (Partial Rollup, Composite Columns, GROUPING)",
          "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/dwhsg/sql-aggregation-data-warehouses.html"
        }
      ]
    },
    {
      "id": "sq2-u02-c07",
      "summary": "윈도우 함수는 행 수를 줄이지 않고 행과 행 사이의 순위·누적·비율 등을 계산하며, OVER 절의 PARTITION BY로 계산 범위를, ORDER BY로 순서를 정한다. 순위 함수 RANK, DENSE_RANK, ROW_NUMBER가 동점을 처리하는 방식의 차이가 가장 자주 출제된다.",
      "body": "## 윈도우 함수란\n윈도우 함수(Window Function)는 결과 행들 사이의 관계를 계산하는 함수다. Oracle에서는 분석 함수(Analytic Function)라고 부른다. GROUP BY는 그룹마다 한 행으로 줄이지만, 윈도우 함수는 원래 행을 그대로 두고 각 행 옆에 계산 결과를 붙인다.\n\n## 문법\n```\nSELECT 윈도우함수(인수) OVER (\n         [PARTITION BY 칼럼]\n         [ORDER BY 칼럼 [ASC | DESC]]\n         [윈도우 프레임 (ROWS | RANGE ...)] )\nFROM 테이블;\n```\n| 구성 요소 | 역할 |\n|---|---|\n| OVER | 윈도우 함수임을 나타내는 키워드. 생략할 수 없다 |\n| PARTITION BY | 계산 단위(그룹)를 나눈다. 생략하면 전체 결과가 하나의 그룹 |\n| ORDER BY | 그룹 안에서 계산 순서를 정한다 |\n| 윈도우 프레임 | 계산에 포함할 행의 범위. ORDER BY가 있어야 지정할 수 있다 |\n\n## 종류\n| 분류 | 함수 |\n|---|---|\n| 순위 함수 | RANK, DENSE_RANK, ROW_NUMBER |\n| 집계 함수 | SUM, MAX, MIN, AVG, COUNT |\n| 행 순서 함수 | FIRST_VALUE, LAST_VALUE, LAG, LEAD |\n| 비율 함수 | RATIO_TO_REPORT, PERCENT_RANK, CUME_DIST, NTILE |\n\n## 사용 위치 제한\nOracle 공식 문서에 따르면 윈도우(분석) 함수는 조인, WHERE, GROUP BY, HAVING이 모두 처리된 뒤 마지막 ORDER BY 직전에 계산된다. 그래서 **SELECT 절과 ORDER BY 절에만** 쓸 수 있고 WHERE 절에는 쓸 수 없다. 순위로 행을 거르려면 인라인 뷰 안에서 순위를 구한 뒤 바깥 쿼리의 WHERE 절에서 거른다. 또한 윈도우 함수의 OVER 절 안에 다른 윈도우 함수를 중첩할 수 없다.\n\n```\nSELECT *\nFROM (SELECT ENAME, SAL,\n             RANK() OVER (ORDER BY SAL DESC) AS RNK\n      FROM EMP)\nWHERE RNK <= 3;\n```\n\n## 순위 함수의 동점 처리\n급여 900, 800, 800, 700을 큰 순서로 매기면:\n\n| SAL | RANK | DENSE_RANK | ROW_NUMBER |\n|---|---|---|---|\n| 900 | 1 | 1 | 1 |\n| 800 | 2 | 2 | 2 |\n| 800 | 2 | 2 | 3 |\n| 700 | 4 | 3 | 4 |\n\n- RANK: 동점에 같은 순위를 주고, 다음 순위는 동점자 수만큼 건너뛴다(1, 2, 2, 4).\n- DENSE_RANK: 동점에 같은 순위를 주고, 다음 순위를 건너뛰지 않는다(1, 2, 2, 3).\n- ROW_NUMBER: 동점이어도 서로 다른 일련번호를 준다(1, 2, 3, 4). 동점끼리 누가 먼저 번호를 받을지는 정해져 있지 않으므로, 순서를 확정하려면 ORDER BY에 칼럼을 더 넣는다(예: ORDER BY SAL DESC, EMPNO).\n- 순위 함수는 OVER 안에 ORDER BY가 있어야 한다. PARTITION BY를 쓰면 파티션마다 1부터 다시 매긴다.\n\n```\n-- 부서 안에서의 급여 순위\nSELECT ENAME, DEPTNO, SAL,\n       RANK() OVER (PARTITION BY DEPTNO ORDER BY SAL DESC) AS DEPT_RNK\nFROM EMP;\n```\n\n> 암기: RANK는 건너뛰고(1,2,2,4), DENSE_RANK는 촘촘하게(1,2,2,3), ROW_NUMBER는 무조건 다르게(1,2,3,4).",
      "keyPoints": [
        "윈도우 함수는 행 수를 줄이지 않고 각 행에 계산 결과를 붙이며, OVER 절은 생략할 수 없다.",
        "PARTITION BY는 계산 그룹을 나누고, 생략하면 전체 결과가 하나의 그룹이 된다.",
        "윈도우 함수는 SELECT 절과 ORDER BY 절에만 쓸 수 있으므로 순위로 행을 거르려면 인라인 뷰를 쓴다.",
        "RANK는 동점 다음 순위를 건너뛰고(1, 2, 2, 4), DENSE_RANK는 건너뛰지 않는다(1, 2, 2, 3).",
        "ROW_NUMBER는 동점이어도 서로 다른 번호를 부여한다(1, 2, 3, 4)."
      ],
      "sources": [
        {
          "title": "Oracle Database SQL Language Reference 19c - Analytic Functions",
          "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Analytic-Functions.html"
        }
      ]
    },
    {
      "id": "sq2-u02-c08",
      "summary": "SUM, AVG, COUNT, MAX, MIN에 OVER 절을 붙이면 행을 줄이지 않고 그룹 합계나 누적 합계를 구할 수 있다. OVER 안에 ORDER BY만 쓰면 기본 프레임이 RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW가 된다는 점과, 물리적 행 기준인 ROWS와 값 기준인 RANGE의 차이가 핵심이다.",
      "body": "## 집계 함수를 윈도우 함수로\n| 표현 | 의미 |\n|---|---|\n| SUM(SAL) OVER () | 전체 합계를 모든 행에 표시 |\n| SUM(SAL) OVER (PARTITION BY DEPTNO) | 행이 속한 부서의 합계 |\n| SUM(SAL) OVER (ORDER BY SAL) | 정렬 순서에 따른 누적 합계 |\n| SUM(SAL) OVER (PARTITION BY DEPTNO ORDER BY SAL) | 부서 안에서의 누적 합계 |\n\nGROUP BY와 달리 행 수가 그대로이므로 사원 이름과 부서 합계를 한 행에 함께 볼 수 있다. AVG, COUNT, MAX, MIN도 같은 방식으로 쓴다.\n\n## 윈도우 프레임 (windowing clause)\nOVER 절의 ORDER BY 뒤에 계산에 포함할 행의 범위를 지정한다. ORDER BY 없이 프레임만 쓸 수는 없다.\n```\n{ROWS | RANGE} BETWEEN 시작점 AND 끝점\n```\n| 지정 | 의미 |\n|---|---|\n| UNBOUNDED PRECEDING | 파티션의 첫 행 (시작점으로만 사용) |\n| n PRECEDING | 현재 행보다 n 앞 |\n| CURRENT ROW | 현재 행 |\n| n FOLLOWING | 현재 행보다 n 뒤 |\n| UNBOUNDED FOLLOWING | 파티션의 마지막 행 (끝점으로만 사용) |\n\n- BETWEEN 없이 하나만 쓰면 그것이 시작점이고 끝점은 CURRENT ROW다. `ROWS UNBOUNDED PRECEDING`은 `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`와 같다.\n- **기본 프레임**: OVER 안에 ORDER BY가 있고 프레임을 생략하면 `RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`가 적용된다(Oracle 공식 문서). ORDER BY도 없으면 파티션 전체가 범위다.\n\n## ROWS와 RANGE\n- ROWS: 물리적인 행 위치로 범위를 정한다. `ROWS BETWEEN 1 PRECEDING AND 1 FOLLOWING`은 앞 1행, 현재 행, 뒤 1행이다.\n- RANGE: ORDER BY 값을 기준으로 한 논리적 범위다. `RANGE BETWEEN 100 PRECEDING AND 100 FOLLOWING`은 ORDER BY 값이 (현재 값 − 100)부터 (현재 값 + 100)까지인 모든 행이다. 값을 더하고 빼므로 ORDER BY 칼럼은 하나여야 하고 숫자형이나 날짜형이어야 한다.\n- RANGE에서 CURRENT ROW는 '현재 행과 ORDER BY 값이 같은 모든 행'까지 포함한다. 그래서 기본 프레임(RANGE)의 누적 합계는 값이 같은 행끼리 같은 누적값을 가진다.\n\n## 예제\nT(ID, SAL) = (1, 100), (2, 150), (3, 150), (4, 300), (5, 350)\n\n| ID | SAL | (가) | (나) | (다) |\n|---|---|---|---|---|\n| 1 | 100 | 100 | 250 | 3 |\n| 2 | 150 | 400 | 400 | 3 |\n| 3 | 150 | 400 | 600 | 3 |\n| 4 | 300 | 700 | 800 | 2 |\n| 5 | 350 | 1050 | 650 | 2 |\n\n- (가) `SUM(SAL) OVER (ORDER BY SAL)`: 기본 프레임(RANGE)이라 SAL 150인 ID 2, 3은 둘 다 100 + 150 + 150 = 400이다. 프레임을 `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`로 바꾸면 두 행 중 하나는 250, 다른 하나는 400이 된다.\n- (나) `SUM(SAL) OVER (ORDER BY ID ROWS BETWEEN 1 PRECEDING AND 1 FOLLOWING)`: 앞뒤 1행씩 합한다. 첫 행은 앞 행이 없어 자신과 다음 행만 더한다(100 + 150).\n- (다) `COUNT(*) OVER (ORDER BY SAL RANGE BETWEEN 100 PRECEDING AND 100 FOLLOWING)`: ID 4는 SAL 200~400 범위에 있는 300, 350의 2행이다.\n\n```fig 본문 예제의 윈도우 프레임: 각 막대는 점으로 표시한 현재 행에 대해 계산에 들어가는 행의 범위다\n<svg viewBox=\"0 0 400 296\">\n  <text class=\"t-b\" x=\"165\" y=\"12\">(가)</text>\n  <text class=\"t-sm\" x=\"165\" y=\"28\">기본(RANGE)</text>\n  <text class=\"t-sm t-pencil\" x=\"165\" y=\"44\">ORDER BY SAL</text>\n  <text class=\"t-b\" x=\"255\" y=\"12\">(나)</text>\n  <text class=\"t-sm\" x=\"255\" y=\"28\">ROWS 앞뒤 1행</text>\n  <text class=\"t-sm t-pencil\" x=\"255\" y=\"44\">ORDER BY ID</text>\n  <text class=\"t-b\" x=\"345\" y=\"12\">(다)</text>\n  <text class=\"t-sm\" x=\"345\" y=\"28\">RANGE ±100</text>\n  <text class=\"t-sm t-pencil\" x=\"345\" y=\"44\">ORDER BY SAL</text>\n  <rect class=\"f-soft\" x=\"10\" y=\"54\" width=\"40\" height=\"24\"/><text x=\"30\" y=\"66\">ID</text>\n  <rect class=\"f-soft\" x=\"50\" y=\"54\" width=\"60\" height=\"24\"/><text x=\"80\" y=\"66\">SAL</text>\n  <rect x=\"10\" y=\"78\" width=\"40\" height=\"28\"/><text x=\"30\" y=\"92\">1</text>\n  <rect x=\"50\" y=\"78\" width=\"60\" height=\"28\"/><text x=\"80\" y=\"92\">100</text>\n  <rect x=\"10\" y=\"106\" width=\"40\" height=\"28\"/><text x=\"30\" y=\"120\">2</text>\n  <rect x=\"50\" y=\"106\" width=\"60\" height=\"28\"/><text x=\"80\" y=\"120\">150</text>\n  <rect x=\"10\" y=\"134\" width=\"40\" height=\"28\"/><text x=\"30\" y=\"148\">3</text>\n  <rect x=\"50\" y=\"134\" width=\"60\" height=\"28\"/><text x=\"80\" y=\"148\">150</text>\n  <rect x=\"10\" y=\"162\" width=\"40\" height=\"28\"/><text x=\"30\" y=\"176\">4</text>\n  <rect x=\"50\" y=\"162\" width=\"60\" height=\"28\"/><text x=\"80\" y=\"176\">300</text>\n  <rect x=\"10\" y=\"190\" width=\"40\" height=\"28\"/><text x=\"30\" y=\"204\">5</text>\n  <rect x=\"50\" y=\"190\" width=\"60\" height=\"28\"/><text x=\"80\" y=\"204\">350</text>\n  <line class=\"s-rule\" x1=\"110\" y1=\"78\" x2=\"390\" y2=\"78\"/>\n  <line class=\"s-rule\" x1=\"110\" y1=\"106\" x2=\"390\" y2=\"106\"/>\n  <line class=\"s-rule\" x1=\"110\" y1=\"134\" x2=\"390\" y2=\"134\"/>\n  <line class=\"s-rule\" x1=\"110\" y1=\"162\" x2=\"390\" y2=\"162\"/>\n  <line class=\"s-rule\" x1=\"110\" y1=\"190\" x2=\"390\" y2=\"190\"/>\n  <line class=\"s-rule\" x1=\"110\" y1=\"218\" x2=\"390\" y2=\"218\"/>\n  <rect class=\"f-mark\" x=\"153\" y=\"81\" width=\"24\" height=\"78\"/>\n  <circle class=\"f-ink s-none\" cx=\"165\" cy=\"120\" r=\"5\"/>\n  <rect class=\"f-mark\" x=\"243\" y=\"109\" width=\"24\" height=\"78\"/>\n  <circle class=\"f-ink s-none\" cx=\"255\" cy=\"148\" r=\"5\"/>\n  <rect class=\"f-mark\" x=\"333\" y=\"165\" width=\"24\" height=\"50\"/>\n  <circle class=\"f-ink s-none\" cx=\"345\" cy=\"176\" r=\"5\"/>\n  <text class=\"t-sm t-pencil\" x=\"165\" y=\"236\">100+150+150</text>\n  <text class=\"t-b\" x=\"165\" y=\"254\">SUM 400</text>\n  <text class=\"t-sm t-pencil\" x=\"255\" y=\"236\">150+150+300</text>\n  <text class=\"t-b\" x=\"255\" y=\"254\">SUM 600</text>\n  <text class=\"t-sm t-pencil\" x=\"345\" y=\"236\">SAL 200~400</text>\n  <text class=\"t-b\" x=\"345\" y=\"254\">COUNT 2</text>\n  <circle class=\"f-ink s-none\" cx=\"20\" cy=\"282\" r=\"5\"/>\n  <text class=\"t-l t-sm\" x=\"32\" y=\"282\">현재 행</text>\n  <rect class=\"f-mark\" x=\"100\" y=\"274\" width=\"12\" height=\"16\"/>\n  <text class=\"t-l t-sm\" x=\"120\" y=\"282\">프레임 (계산에 들어가는 행)</text>\n</svg>\n```\n\n```sim frame\n{}\n```\n\n> 암기: ORDER BY만 쓰면 '처음부터 현재 값까지(RANGE)' 누적되고, 같은 값은 같은 누적값을 갖는다.",
      "keyPoints": [
        "SUM(칼럼) OVER (PARTITION BY 칼럼)은 행을 줄이지 않고 각 행에 그룹 합계를 표시한다.",
        "OVER 안에 ORDER BY만 있으면 기본 프레임은 RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW이다.",
        "ROWS는 물리적 행 단위로, RANGE는 ORDER BY 값의 논리적 범위로 프레임을 정한다.",
        "UNBOUNDED PRECEDING은 시작점으로만, UNBOUNDED FOLLOWING은 끝점으로만 쓸 수 있다.",
        "BETWEEN 없이 시작점만 쓰면 끝점은 CURRENT ROW가 된다.",
        "윈도우 프레임은 OVER 절에 ORDER BY가 있어야 지정할 수 있다."
      ],
      "sources": [
        {
          "title": "Oracle Database SQL Language Reference 19c - Analytic Functions (windowing_clause)",
          "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Analytic-Functions.html"
        }
      ]
    },
    {
      "id": "sq2-u02-c09",
      "summary": "FIRST_VALUE와 LAST_VALUE는 윈도우 프레임의 첫 행과 마지막 행의 값을, LAG와 LEAD는 현재 행 기준으로 앞이나 뒤 n번째 행의 값을 가져온다. 기본 프레임 때문에 LAST_VALUE가 현재 행 값을 돌려주는 함정과 LAG·LEAD의 인수(offset, default)가 자주 출제된다.",
      "body": "## FIRST_VALUE와 LAST_VALUE\n| 함수 | 결과 |\n|---|---|\n| FIRST_VALUE(칼럼) OVER (...) | 윈도우 프레임의 첫 번째 행의 값 |\n| LAST_VALUE(칼럼) OVER (...) | 윈도우 프레임의 마지막 행의 값 |\n\n- OVER 안에 ORDER BY만 쓰면 기본 프레임 `RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`가 적용된다.\n- FIRST_VALUE는 프레임이 파티션 첫 행부터 시작하므로 기본 프레임에서도 파티션의 첫 값을 돌려준다.\n- **LAST_VALUE 함정**: 기본 프레임의 끝은 현재 행이므로 LAST_VALUE는 파티션의 마지막 값이 아니라 현재 행(정렬 값이 같은 행이 있으면 그 가운데 마지막 행)의 값을 돌려준다. 파티션의 마지막 값을 얻으려면 프레임을 `ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING`이나 `ROWS BETWEEN CURRENT ROW AND UNBOUNDED FOLLOWING`으로 넓힌다.\n- 첫 자리나 마지막 자리에 정렬 값이 같은 행이 여럿이면 어느 행의 값이 나올지 정해지지 않으므로 ORDER BY를 보강한다.\n\n```\nSELECT EMPNO, DEPTNO, SAL,\n  FIRST_VALUE(SAL) OVER (PARTITION BY DEPTNO ORDER BY SAL) AS FV,\n  LAST_VALUE(SAL)  OVER (PARTITION BY DEPTNO ORDER BY SAL) AS LV1,\n  LAST_VALUE(SAL)  OVER (PARTITION BY DEPTNO ORDER BY SAL\n       ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING) AS LV2\nFROM EMP;\n```\n| EMPNO | DEPTNO | SAL | FV | LV1 | LV2 |\n|---|---|---|---|---|---|\n| 1 | 10 | 300 | 300 | 300 | 500 |\n| 2 | 10 | 500 | 300 | 500 | 500 |\n| 3 | 20 | 200 | 200 | 200 | 600 |\n| 4 | 20 | 400 | 200 | 400 | 600 |\n| 5 | 20 | 600 | 200 | 600 | 600 |\n\nLV1은 현재 행 값과 같고, 프레임을 끝까지 넓힌 LV2만 부서의 마지막(최고) 급여를 보여 준다.\n\n## LAG와 LEAD\n```\nLAG (칼럼 [, offset [, default]]) OVER ([PARTITION BY ...] ORDER BY ...)\nLEAD(칼럼 [, offset [, default]]) OVER ([PARTITION BY ...] ORDER BY ...)\n```\n| 인수 | 의미 | 생략 시 |\n|---|---|---|\n| offset | 몇 번째 앞(LAG)·뒤(LEAD) 행인지 | 1 |\n| default | 가리키는 행이 범위를 벗어날 때 돌려줄 값 | NULL |\n\n- LAG는 앞(이전) 행, LEAD는 뒤(다음) 행의 값을 가져온다.\n- PARTITION BY를 쓰면 파티션 경계를 넘지 않는다. 파티션 첫 행의 LAG와 마지막 행의 LEAD는 default 값(생략 시 NULL)이다.\n- LAG·LEAD에는 윈도우 프레임(ROWS, RANGE)을 지정하지 않는다.\n\n```fig 위 부서별 급여 예로 본 LAG(SAL)과 LEAD(SAL): 이전 행과 다음 행의 값을 가져오되 부서(파티션) 경계는 넘지 않는다\n<svg viewBox=\"0 0 400 274\">\n  <text class=\"t-sm t-pencil\" x=\"200\" y=\"12\">OVER (PARTITION BY DEPTNO ORDER BY SAL)</text>\n  <text class=\"t-sm t-b t-blue\" x=\"100\" y=\"34\">LAG = 이전 행</text>\n  <text class=\"t-sm t-b\" x=\"230\" y=\"34\">SAL</text>\n  <text class=\"t-sm t-b t-ok\" x=\"350\" y=\"34\">LEAD = 다음 행</text>\n  <text class=\"t-sm t-b\" x=\"28\" y=\"80\">10번</text>\n  <text class=\"t-sm t-b\" x=\"28\" y=\"96\">부서</text>\n  <text class=\"t-sm t-b\" x=\"28\" y=\"184\">20번</text>\n  <text class=\"t-sm t-b\" x=\"28\" y=\"200\">부서</text>\n  <rect x=\"65\" y=\"48\" width=\"70\" height=\"28\"/>\n  <text class=\"t-sm t-pencil\" x=\"100\" y=\"62\">NULL</text>\n  <rect class=\"f-soft\" x=\"195\" y=\"48\" width=\"70\" height=\"28\"/>\n  <text class=\"t-b\" x=\"230\" y=\"62\">300</text>\n  <rect class=\"f-ok\" x=\"320\" y=\"48\" width=\"70\" height=\"28\"/>\n  <text x=\"355\" y=\"62\">500</text>\n  <rect class=\"f-blue\" x=\"65\" y=\"84\" width=\"70\" height=\"28\"/>\n  <text x=\"100\" y=\"98\">300</text>\n  <rect class=\"f-soft\" x=\"195\" y=\"84\" width=\"70\" height=\"28\"/>\n  <text class=\"t-b\" x=\"230\" y=\"98\">500</text>\n  <rect x=\"320\" y=\"84\" width=\"70\" height=\"28\"/>\n  <text class=\"t-sm t-pencil\" x=\"355\" y=\"98\">NULL</text>\n  <rect x=\"65\" y=\"138\" width=\"70\" height=\"28\"/>\n  <text class=\"t-sm t-pencil\" x=\"100\" y=\"152\">NULL</text>\n  <rect class=\"f-soft\" x=\"195\" y=\"138\" width=\"70\" height=\"28\"/>\n  <text class=\"t-b\" x=\"230\" y=\"152\">200</text>\n  <rect class=\"f-ok\" x=\"320\" y=\"138\" width=\"70\" height=\"28\"/>\n  <text x=\"355\" y=\"152\">400</text>\n  <rect class=\"f-blue\" x=\"65\" y=\"174\" width=\"70\" height=\"28\"/>\n  <text x=\"100\" y=\"188\">200</text>\n  <rect class=\"f-soft\" x=\"195\" y=\"174\" width=\"70\" height=\"28\"/>\n  <text class=\"t-b\" x=\"230\" y=\"188\">400</text>\n  <rect class=\"f-ok\" x=\"320\" y=\"174\" width=\"70\" height=\"28\"/>\n  <text x=\"355\" y=\"188\">600</text>\n  <rect class=\"f-blue\" x=\"65\" y=\"210\" width=\"70\" height=\"28\"/>\n  <text x=\"100\" y=\"224\">400</text>\n  <rect class=\"f-soft\" x=\"195\" y=\"210\" width=\"70\" height=\"28\"/>\n  <text class=\"t-b\" x=\"230\" y=\"224\">600</text>\n  <rect x=\"320\" y=\"210\" width=\"70\" height=\"28\"/>\n  <text class=\"t-sm t-pencil\" x=\"355\" y=\"224\">NULL</text>\n  <line class=\"s-blue\" x1=\"195\" y1=\"62\" x2=\"135\" y2=\"98\" marker-end=\"url(#bb-ar-b)\"/>\n  <line class=\"s-ok\" x1=\"265\" y1=\"98\" x2=\"320\" y2=\"62\" marker-end=\"url(#bb-ar-g)\"/>\n  <line class=\"s-blue\" x1=\"195\" y1=\"152\" x2=\"135\" y2=\"188\" marker-end=\"url(#bb-ar-b)\"/>\n  <line class=\"s-ok\" x1=\"265\" y1=\"188\" x2=\"320\" y2=\"152\" marker-end=\"url(#bb-ar-g)\"/>\n  <line class=\"s-blue\" x1=\"195\" y1=\"188\" x2=\"135\" y2=\"224\" marker-end=\"url(#bb-ar-b)\"/>\n  <line class=\"s-ok\" x1=\"265\" y1=\"224\" x2=\"320\" y2=\"188\" marker-end=\"url(#bb-ar-g)\"/>\n  <line class=\"dash s-pencil\" x1=\"8\" y1=\"125\" x2=\"392\" y2=\"125\"/>\n  <text class=\"t-sm\" x=\"200\" y=\"258\">이전 행·다음 행이 파티션 안에 없으면 NULL (default 생략 시)</text>\n</svg>\n```\n\n```\n-- 전월 대비 매출 증감\nSELECT MON, AMT,\n       LAG(AMT) OVER (ORDER BY MON)       AS PREV_AMT,\n       AMT - LAG(AMT) OVER (ORDER BY MON) AS DIFF\nFROM MONTHLY_SALES;\n```\n첫 달은 이전 행이 없어 PREV_AMT가 NULL이고, NULL과의 연산이라 DIFF도 NULL이다. `LAG(AMT, 1, 0)`으로 쓰면 첫 달의 PREV_AMT는 0이 된다.\n\n> 암기: LAG는 뒤돌아보기(이전 행), LEAD는 앞서가기(다음 행). LAST_VALUE는 프레임을 끝까지 열어야 진짜 마지막 값이다.",
      "keyPoints": [
        "FIRST_VALUE와 LAST_VALUE는 윈도우 프레임의 첫 행과 마지막 행의 값을 반환한다.",
        "ORDER BY만 지정하면 프레임 끝이 현재 행이므로 LAST_VALUE는 현재 행(동점이면 동점 중 마지막 행)의 값을 반환한다.",
        "파티션의 마지막 값을 얻으려면 ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING처럼 프레임을 넓혀야 한다.",
        "LAG는 이전 행, LEAD는 다음 행의 값을 가져오며 offset을 생략하면 1, default를 생략하면 NULL이다.",
        "PARTITION BY를 쓰면 LAG·LEAD는 파티션 경계를 넘지 않고 default 값을 반환한다."
      ],
      "sources": [
        {
          "title": "Oracle Database SQL Language Reference 19c - LAG",
          "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/LAG.html"
        },
        {
          "title": "Oracle Database SQL Language Reference 19c - Analytic Functions (windowing_clause)",
          "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Analytic-Functions.html"
        }
      ]
    },
    {
      "id": "sq2-u02-c10",
      "summary": "비율 함수는 파티션 안에서 각 행의 비중이나 상대적 위치를 계산한다. RATIO_TO_REPORT(합계 대비 비율), PERCENT_RANK((순위−1)/(행 수−1)), CUME_DIST(정렬 순서상 현재 행까지 동점 포함 행 수/전체 행 수), NTILE(n등분한 그룹 번호)의 계산식을 알면 결과를 바로 구할 수 있다.",
      "body": "## 비율 함수 4가지\n| 함수 | 계산 | 값의 범위 |\n|---|---|---|\n| RATIO_TO_REPORT(칼럼) | 현재 값 ÷ 파티션 안 값의 합계 | 0 ~ 1 (값이 모두 0 이상일 때) |\n| PERCENT_RANK() | (현재 행의 RANK − 1) ÷ (파티션 행 수 − 1) | 0 ~ 1 |\n| CUME_DIST() | 정렬 순서상 현재 행까지(동점 행 포함)의 행 수 ÷ 파티션 행 수 | 0 초과 ~ 1 |\n| NTILE(n) | 정렬된 행을 n개 그룹으로 나눈 그룹 번호 | 1 ~ n |\n\n## RATIO_TO_REPORT\n- `RATIO_TO_REPORT(SAL) OVER (PARTITION BY DEPTNO)`는 각 사원의 급여가 그 부서 급여 합계에서 차지하는 비율이다. 한 파티션 안 결과를 모두 더하면 1이다.\n- OVER 괄호를 비워 두면(`OVER ()`) 쿼리 결과 전체의 합계를 기준으로 한다.\n- 값이 NULL이면 결과도 NULL이다.\n- 정렬과 관계없는 계산이므로 OVER 절에는 PARTITION BY만 쓴다.\n\n## PERCENT_RANK\n- 순위를 0~1 사이의 백분율 순위로 바꾼다. 파티션의 첫 행은 항상 0이고, 동점 없이 마지막 순위인 행은 1이다.\n- 동점 행은 RANK가 같으므로 PERCENT_RANK도 같다.\n\n## CUME_DIST\n- 누적 분포(cumulative distribution)다. 오름차순이면 '나보다 작거나 같은 값을 가진 행의 비율'이고, 내림차순(ORDER BY SAL DESC)이면 '나보다 크거나 같은 값을 가진 행의 비율'이다. 그래서 내림차순에서는 가장 큰 값이 가장 작은 CUME_DIST를 받는다.\n- 동점 행은 같은 값을 가지며, 동점 행을 모두 세어 계산하므로 동점 그룹의 마지막 위치 기준이 된다.\n- 첫 행도 자기 자신을 세므로 0이 되지 않는다(최소 1 ÷ 행 수).\n\n## 예제 (SAL 오름차순, 5행, 합계 1200)\n| NAME | SAL | RANK | PERCENT_RANK | CUME_DIST | RATIO_TO_REPORT |\n|---|---|---|---|---|---|\n| A | 100 | 1 | 0/4 = 0 | 1/5 = 0.2 | 100/1200 ≈ 0.083 |\n| B | 200 | 2 | 1/4 = 0.25 | 3/5 = 0.6 | 200/1200 ≈ 0.167 |\n| C | 200 | 2 | 1/4 = 0.25 | 3/5 = 0.6 | 200/1200 ≈ 0.167 |\n| D | 300 | 4 | 3/4 = 0.75 | 4/5 = 0.8 | 300/1200 = 0.25 |\n| E | 400 | 5 | 4/4 = 1 | 5/5 = 1 | 400/1200 ≈ 0.333 |\n\nB와 C는 동점이라 CUME_DIST가 둘 다 3/5(200 이하인 행 A, B, C)이다.\n\n## NTILE\n- `NTILE(n) OVER (ORDER BY ...)`는 정렬된 행을 n개 그룹(bucket)으로 나누고 1부터 n까지 번호를 붙인다.\n- 나누어떨어지지 않으면 그룹 크기는 최대 1 차이가 나며, 남는 행은 1번 그룹부터 하나씩 더 배정된다(Oracle 공식 문서).\n- 예: 6행을 NTILE(4)로 나누면 6 = 4 × 1 + 2이므로 그룹 크기는 2, 2, 1, 1이다.\n- n이 행 수보다 크면 행 수만큼의 그룹만 채워지고 나머지 그룹은 비어 있다.\n\n> 암기: PERCENT_RANK는 0에서 시작하고, CUME_DIST는 0이 될 수 없다. NTILE의 나머지 행은 앞 그룹부터 받는다.",
      "keyPoints": [
        "RATIO_TO_REPORT는 현재 값을 파티션 합계로 나눈 비율이며 파티션 안 결과의 합은 1이다.",
        "PERCENT_RANK = (RANK − 1) / (파티션 행 수 − 1)이며 파티션의 첫 행은 0이다.",
        "CUME_DIST = 정렬 순서상 현재 행까지(동점 행 포함)의 행 수 / 파티션 행 수이며(오름차순이면 현재 값 이하인 행 수) 0보다 크고 1 이하이다.",
        "NTILE(n)은 행을 n개 그룹으로 나누며, 나머지 행은 1번 그룹부터 하나씩 더 배정된다.",
        "동점 행은 PERCENT_RANK 값이 서로 같고 CUME_DIST 값도 서로 같다."
      ],
      "sources": [
        {
          "title": "Oracle Database SQL Language Reference 19c - RATIO_TO_REPORT",
          "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/RATIO_TO_REPORT.html"
        },
        {
          "title": "Oracle Database SQL Language Reference 19c - NTILE",
          "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/NTILE.html"
        },
        {
          "title": "Oracle Database SQL Language Reference 19c - CUME_DIST",
          "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/CUME_DIST.html"
        }
      ]
    },
    {
      "id": "sq2-u02-c11",
      "summary": "Top N 쿼리는 정렬된 결과에서 상위 N개 행만 가져오는 쿼리다. Oracle의 ROWNUM은 ORDER BY보다 먼저 부여되므로 인라인 뷰에서 정렬한 뒤 바깥에서 걸러야 하고, SQL Server의 TOP (n) [WITH TIES]와 Oracle 12c 이상의 OFFSET ~ FETCH FIRST n ROWS ONLY / WITH TIES 결과를 구분해야 한다.",
      "body": "## ROWNUM (Oracle)\n- ROWNUM은 Oracle의 의사 칼럼(Pseudo Column)으로, 조회되는 행에 1, 2, 3 … 순서로 번호를 붙인다.\n- 번호는 WHERE 절 조건을 통과해 선택되는 순서대로 붙고, 같은 쿼리의 ORDER BY는 그 뒤에 행을 다시 정렬할 뿐이다. 그래서 ROWNUM이 ORDER BY보다 먼저 적용된다.\n\n```\n-- 잘못된 예: 아무 3행을 먼저 뽑은 뒤 그 3행만 정렬한다\nSELECT ENAME, SAL FROM EMP\nWHERE ROWNUM <= 3\nORDER BY SAL DESC;\n\n-- 올바른 예: 인라인 뷰에서 먼저 정렬하고 바깥에서 ROWNUM으로 자른다\nSELECT ENAME, SAL\nFROM (SELECT ENAME, SAL FROM EMP ORDER BY SAL DESC)\nWHERE ROWNUM <= 3;\n```\n\n```fig ROWNUM <= 3 을 정렬 전에 적용할 때와 정렬 후에 적용할 때의 차이 (EMP 를 읽는 순서는 예시)\n<svg viewBox=\"0 0 400 372\">\n  <text class=\"t-l t-b\" x=\"8\" y=\"12\">잘못된 예: 자른 뒤 정렬</text>\n  <text class=\"t-sm\" x=\"54\" y=\"36\">EMP를 읽는 순서</text>\n  <text class=\"t-sm\" x=\"200\" y=\"36\">ROWNUM &lt;= 3</text>\n  <text class=\"t-sm\" x=\"346\" y=\"36\">SAL DESC 정렬</text>\n  <rect x=\"14\" y=\"50\" width=\"34\" height=\"22\"/>\n  <text class=\"t-pencil\" x=\"31\" y=\"61\">D</text>\n  <rect x=\"48\" y=\"50\" width=\"46\" height=\"22\"/>\n  <text class=\"t-pencil\" x=\"71\" y=\"61\">700</text>\n  <rect x=\"14\" y=\"72\" width=\"34\" height=\"22\"/>\n  <text class=\"t-pencil\" x=\"31\" y=\"83\">B</text>\n  <rect x=\"48\" y=\"72\" width=\"46\" height=\"22\"/>\n  <text class=\"t-pencil\" x=\"71\" y=\"83\">800</text>\n  <rect x=\"14\" y=\"94\" width=\"34\" height=\"22\"/>\n  <text class=\"t-pencil\" x=\"31\" y=\"105\">E</text>\n  <rect x=\"48\" y=\"94\" width=\"46\" height=\"22\"/>\n  <text class=\"t-pencil\" x=\"71\" y=\"105\">600</text>\n  <rect x=\"14\" y=\"116\" width=\"34\" height=\"22\"/>\n  <text class=\"t-pencil\" x=\"31\" y=\"127\">A</text>\n  <rect x=\"48\" y=\"116\" width=\"46\" height=\"22\"/>\n  <text class=\"t-pencil\" x=\"71\" y=\"127\">900</text>\n  <rect x=\"14\" y=\"138\" width=\"34\" height=\"22\"/>\n  <text class=\"t-pencil\" x=\"31\" y=\"149\">C</text>\n  <rect x=\"48\" y=\"138\" width=\"46\" height=\"22\"/>\n  <text class=\"t-pencil\" x=\"71\" y=\"149\">800</text>\n  <text class=\"t-sm t-b t-blue\" x=\"151\" y=\"61\">1</text>\n  <rect class=\"f-mark\" x=\"160\" y=\"50\" width=\"34\" height=\"22\"/>\n  <text x=\"177\" y=\"61\">D</text>\n  <rect class=\"f-mark\" x=\"194\" y=\"50\" width=\"46\" height=\"22\"/>\n  <text x=\"217\" y=\"61\">700</text>\n  <text class=\"t-sm t-b t-blue\" x=\"151\" y=\"83\">2</text>\n  <rect class=\"f-mark\" x=\"160\" y=\"72\" width=\"34\" height=\"22\"/>\n  <text x=\"177\" y=\"83\">B</text>\n  <rect class=\"f-mark\" x=\"194\" y=\"72\" width=\"46\" height=\"22\"/>\n  <text x=\"217\" y=\"83\">800</text>\n  <text class=\"t-sm t-b t-blue\" x=\"151\" y=\"105\">3</text>\n  <rect class=\"f-mark\" x=\"160\" y=\"94\" width=\"34\" height=\"22\"/>\n  <text x=\"177\" y=\"105\">E</text>\n  <rect class=\"f-mark\" x=\"194\" y=\"94\" width=\"46\" height=\"22\"/>\n  <text x=\"217\" y=\"105\">600</text>\n  <rect x=\"160\" y=\"116\" width=\"34\" height=\"22\"/>\n  <text class=\"t-pencil\" x=\"177\" y=\"127\">A</text>\n  <rect x=\"194\" y=\"116\" width=\"46\" height=\"22\"/>\n  <text class=\"t-pencil\" x=\"217\" y=\"127\">900</text>\n  <rect x=\"160\" y=\"138\" width=\"34\" height=\"22\"/>\n  <text class=\"t-pencil\" x=\"177\" y=\"149\">C</text>\n  <rect x=\"194\" y=\"138\" width=\"46\" height=\"22\"/>\n  <text class=\"t-pencil\" x=\"217\" y=\"149\">800</text>\n  <rect class=\"f-mark\" x=\"306\" y=\"50\" width=\"34\" height=\"22\"/>\n  <text x=\"323\" y=\"61\">B</text>\n  <rect class=\"f-mark\" x=\"340\" y=\"50\" width=\"46\" height=\"22\"/>\n  <text x=\"363\" y=\"61\">800</text>\n  <rect class=\"f-mark\" x=\"306\" y=\"72\" width=\"34\" height=\"22\"/>\n  <text x=\"323\" y=\"83\">D</text>\n  <rect class=\"f-mark\" x=\"340\" y=\"72\" width=\"46\" height=\"22\"/>\n  <text x=\"363\" y=\"83\">700</text>\n  <rect class=\"f-mark\" x=\"306\" y=\"94\" width=\"34\" height=\"22\"/>\n  <text x=\"323\" y=\"105\">E</text>\n  <rect class=\"f-mark\" x=\"340\" y=\"94\" width=\"46\" height=\"22\"/>\n  <text x=\"363\" y=\"105\">600</text>\n  <line x1=\"100\" y1=\"83\" x2=\"140\" y2=\"83\" marker-end=\"url(#bb-ar)\"/>\n  <line x1=\"246\" y1=\"83\" x2=\"306\" y2=\"83\" marker-end=\"url(#bb-ar)\"/>\n  <text class=\"t-sm t-red\" x=\"346\" y=\"132\">A와 C가 빠짐</text>\n  <line class=\"s-rule\" x1=\"8\" y1=\"178\" x2=\"392\" y2=\"178\"/>\n  <text class=\"t-l t-b\" x=\"8\" y=\"198\">올바른 예: 정렬한 뒤 자르기</text>\n  <text class=\"t-sm\" x=\"54\" y=\"222\">EMP를 읽는 순서</text>\n  <text class=\"t-sm\" x=\"200\" y=\"222\">인라인 뷰에서 정렬</text>\n  <text class=\"t-sm\" x=\"346\" y=\"222\">ROWNUM &lt;= 3</text>\n  <rect x=\"14\" y=\"236\" width=\"34\" height=\"22\"/>\n  <text class=\"t-pencil\" x=\"31\" y=\"247\">D</text>\n  <rect x=\"48\" y=\"236\" width=\"46\" height=\"22\"/>\n  <text class=\"t-pencil\" x=\"71\" y=\"247\">700</text>\n  <rect x=\"14\" y=\"258\" width=\"34\" height=\"22\"/>\n  <text class=\"t-pencil\" x=\"31\" y=\"269\">B</text>\n  <rect x=\"48\" y=\"258\" width=\"46\" height=\"22\"/>\n  <text class=\"t-pencil\" x=\"71\" y=\"269\">800</text>\n  <rect x=\"14\" y=\"280\" width=\"34\" height=\"22\"/>\n  <text class=\"t-pencil\" x=\"31\" y=\"291\">E</text>\n  <rect x=\"48\" y=\"280\" width=\"46\" height=\"22\"/>\n  <text class=\"t-pencil\" x=\"71\" y=\"291\">600</text>\n  <rect x=\"14\" y=\"302\" width=\"34\" height=\"22\"/>\n  <text class=\"t-pencil\" x=\"31\" y=\"313\">A</text>\n  <rect x=\"48\" y=\"302\" width=\"46\" height=\"22\"/>\n  <text class=\"t-pencil\" x=\"71\" y=\"313\">900</text>\n  <rect x=\"14\" y=\"324\" width=\"34\" height=\"22\"/>\n  <text class=\"t-pencil\" x=\"31\" y=\"335\">C</text>\n  <rect x=\"48\" y=\"324\" width=\"46\" height=\"22\"/>\n  <text class=\"t-pencil\" x=\"71\" y=\"335\">800</text>\n  <rect x=\"160\" y=\"236\" width=\"34\" height=\"22\"/>\n  <text class=\"t-pencil\" x=\"177\" y=\"247\">A</text>\n  <rect x=\"194\" y=\"236\" width=\"46\" height=\"22\"/>\n  <text class=\"t-pencil\" x=\"217\" y=\"247\">900</text>\n  <rect x=\"160\" y=\"258\" width=\"34\" height=\"22\"/>\n  <text class=\"t-pencil\" x=\"177\" y=\"269\">B</text>\n  <rect x=\"194\" y=\"258\" width=\"46\" height=\"22\"/>\n  <text class=\"t-pencil\" x=\"217\" y=\"269\">800</text>\n  <rect x=\"160\" y=\"280\" width=\"34\" height=\"22\"/>\n  <text class=\"t-pencil\" x=\"177\" y=\"291\">C</text>\n  <rect x=\"194\" y=\"280\" width=\"46\" height=\"22\"/>\n  <text class=\"t-pencil\" x=\"217\" y=\"291\">800</text>\n  <rect x=\"160\" y=\"302\" width=\"34\" height=\"22\"/>\n  <text class=\"t-pencil\" x=\"177\" y=\"313\">D</text>\n  <rect x=\"194\" y=\"302\" width=\"46\" height=\"22\"/>\n  <text class=\"t-pencil\" x=\"217\" y=\"313\">700</text>\n  <rect x=\"160\" y=\"324\" width=\"34\" height=\"22\"/>\n  <text class=\"t-pencil\" x=\"177\" y=\"335\">E</text>\n  <rect x=\"194\" y=\"324\" width=\"46\" height=\"22\"/>\n  <text class=\"t-pencil\" x=\"217\" y=\"335\">600</text>\n  <text class=\"t-sm t-b t-blue\" x=\"297\" y=\"247\">1</text>\n  <rect class=\"f-mark\" x=\"306\" y=\"236\" width=\"34\" height=\"22\"/>\n  <text x=\"323\" y=\"247\">A</text>\n  <rect class=\"f-mark\" x=\"340\" y=\"236\" width=\"46\" height=\"22\"/>\n  <text x=\"363\" y=\"247\">900</text>\n  <text class=\"t-sm t-b t-blue\" x=\"297\" y=\"269\">2</text>\n  <rect class=\"f-mark\" x=\"306\" y=\"258\" width=\"34\" height=\"22\"/>\n  <text x=\"323\" y=\"269\">B</text>\n  <rect class=\"f-mark\" x=\"340\" y=\"258\" width=\"46\" height=\"22\"/>\n  <text x=\"363\" y=\"269\">800</text>\n  <text class=\"t-sm t-b t-blue\" x=\"297\" y=\"291\">3</text>\n  <rect class=\"f-mark\" x=\"306\" y=\"280\" width=\"34\" height=\"22\"/>\n  <text x=\"323\" y=\"291\">C</text>\n  <rect class=\"f-mark\" x=\"340\" y=\"280\" width=\"46\" height=\"22\"/>\n  <text x=\"363\" y=\"291\">800</text>\n  <line x1=\"100\" y1=\"269\" x2=\"160\" y2=\"269\" marker-end=\"url(#bb-ar)\"/>\n  <line x1=\"246\" y1=\"269\" x2=\"286\" y2=\"269\" marker-end=\"url(#bb-ar)\"/>\n  <text class=\"t-sm t-b\" x=\"346\" y=\"318\">급여 상위 3명</text>\n  <text class=\"t-sm t-blue\" x=\"200\" y=\"360\">파란 숫자 = ROWNUM</text>\n</svg>\n```\n\n| 조건 | 결과 |\n|---|---|\n| ROWNUM = 1 | 첫 행 1개 |\n| ROWNUM <= N | 앞에서부터 N개 |\n| ROWNUM = 2, ROWNUM > 1 | 항상 0행 |\n\nROWNUM > 1이 0행인 이유(Oracle 공식 문서): 첫 행이 ROWNUM 1을 받고 조건에 맞지 않아 버려지면, 다음 행이 다시 1을 받고 또 버려진다. 이렇게 모든 행이 탈락한다. ROWNUM = 2도 같은 이유로 결과가 없다. 중간 순위(예: 4~6위)를 구하려면 인라인 뷰 안에서 ROWNUM에 ALIAS를 붙여 일반 칼럼으로 만든 뒤 바깥에서 거른다.\n\n```\nSELECT ENAME, SAL\nFROM (SELECT ROWNUM AS RN, ENAME, SAL\n      FROM (SELECT ENAME, SAL FROM EMP ORDER BY SAL DESC))\nWHERE RN BETWEEN 4 AND 6;\n```\n\n## SQL Server: TOP\n```\nSELECT TOP (3) ENAME, SAL FROM EMP ORDER BY SAL DESC;\nSELECT TOP (3) WITH TIES ENAME, SAL FROM EMP ORDER BY SAL DESC;\nSELECT TOP (10) PERCENT ENAME, SAL FROM EMP ORDER BY SAL DESC;\n```\n- ORDER BY와 함께 쓰면 정렬된 결과의 앞 n개 행을 돌려준다. ORDER BY가 없으면 어떤 n개 행이 나올지 정해지지 않는다.\n- WITH TIES: 마지막(n번째) 행과 ORDER BY 값이 같은 행을 함께 돌려주므로 n개보다 많이 나올 수 있다. ORDER BY 절이 반드시 있어야 한다.\n- PERCENT: 전체 행의 n%를 돌려주며 계산된 행 수가 소수이면 올림한다.\n\n## ROW LIMITING 절 (Oracle 12c 이상)\nORDER BY 뒤에 쓰며 정렬이 끝난 결과에 적용된다.\n```\n[OFFSET m {ROW | ROWS}]\nFETCH {FIRST | NEXT} [n] [PERCENT] {ROW | ROWS} {ONLY | WITH TIES}\n```\n- OFFSET m ROWS: 앞의 m개 행을 건너뛴다. 생략하면 0이라 첫 행부터 시작한다.\n- FETCH FIRST n ROWS ONLY: n개 행만 돌려준다. FIRST와 NEXT, ROW와 ROWS는 같은 뜻이다.\n- WITH TIES: 마지막 행과 정렬 값이 같은 행을 더 돌려준다. ORDER BY가 있어야 하며, ORDER BY가 없으면 추가 행이 나오지 않는다.\n- FETCH를 생략하면 OFFSET 이후의 모든 행을 돌려준다.\n- SQL Server에서도 ORDER BY 절 뒤에 OFFSET ~ FETCH 구문을 쓸 수 있다.\n\n## 예제 (SAL: A 900, B 800, C 800, D 700, E 600, ORDER BY SAL DESC)\n| 구문 | 결과 |\n|---|---|\n| FETCH FIRST 2 ROWS ONLY | A와, B·C 중 하나 (2행) |\n| FETCH FIRST 2 ROWS WITH TIES | A, B, C (3행) |\n| OFFSET 1 ROWS FETCH NEXT 2 ROWS ONLY | B, C (2행) |\n| SQL Server TOP (2) WITH TIES | A, B, C (3행) |\n\n## ROW_NUMBER를 이용한 Top N\n```\nSELECT *\nFROM (SELECT ENAME, SAL,\n             ROW_NUMBER() OVER (ORDER BY SAL DESC) AS RN\n      FROM EMP)\nWHERE RN <= 3;\n```\n동점자를 모두 포함하려면 ROW_NUMBER 대신 RANK를 쓴다.\n\n> 암기: ROWNUM은 정렬 전에 붙는다 → 인라인 뷰에서 정렬한 뒤 자른다. ROWNUM 조건은 1부터 시작하는 형태(= 1, <= N)만 결과가 나온다.",
      "keyPoints": [
        "ROWNUM은 같은 쿼리의 ORDER BY보다 먼저 부여되므로, 정렬 후 상위 N개를 얻으려면 인라인 뷰에서 정렬하고 바깥 쿼리에서 ROWNUM <= N으로 거른다.",
        "WHERE ROWNUM = 2나 ROWNUM > 1처럼 1보다 큰 값을 요구하는 조건은 결과가 항상 0행이다.",
        "SQL Server의 TOP (n) WITH TIES는 n번째 행과 정렬 값이 같은 행까지 함께 반환하며 ORDER BY가 필요하다.",
        "Oracle 12c 이상은 ORDER BY 뒤에 OFFSET m ROWS FETCH FIRST n ROWS ONLY / WITH TIES 구문을 쓸 수 있다.",
        "FETCH 구문에서 FIRST와 NEXT, ROW와 ROWS는 같은 의미이다."
      ],
      "sources": [
        {
          "title": "Oracle Database SQL Language Reference 19c - ROWNUM Pseudocolumn",
          "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/ROWNUM-Pseudocolumn.html"
        },
        {
          "title": "Oracle Database SQL Language Reference 19c - SELECT (row_limiting_clause)",
          "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/SELECT.html"
        },
        {
          "title": "Microsoft Learn - TOP (Transact-SQL)",
          "url": "https://learn.microsoft.com/en-us/sql/t-sql/queries/top-transact-sql"
        },
        {
          "title": "Oracle SQL Features Guide - 12.1.0.1 Native SQL Support for Query Row Limits and Row Offsets",
          "url": "https://oracle-sql-features.github.io/guide/latest/versions/12.1.0.1/sql/query-row-limits-and-offsets.html"
        }
      ]
    }
  ],
  "questions": [
    {
      "id": "sq2-u01-c14-q1",
      "conceptId": "sq2-u01-c14",
      "type": "mc",
      "stem": "NATURAL JOIN에 대한 설명으로 옳지 않은 것은?",
      "choices": [
        "두 테이블에서 이름이 같은 모든 칼럼을 대상으로 등가(=) 조인을 수행한다.",
        "NATURAL JOIN에는 ON 조건절이나 USING 조건절을 추가로 쓸 수 없다.",
        "조인에 사용된 칼럼은 E.DEPTNO처럼 테이블 ALIAS를 붙여 SELECT 절에 쓸 수 있다.",
        "SELECT * 로 조회하면 조인에 사용된 같은 이름의 칼럼은 한 번만 표시된다."
      ],
      "answer": 2,
      "explanation": "NATURAL JOIN에 사용된 칼럼에는 테이블명이나 ALIAS 접두사를 붙일 수 없으며 Oracle에서는 오류가 난다. 접두사 없이 DEPTNO로 써야 한다. 나머지 설명은 NATURAL JOIN의 특징 그대로이다.",
      "difficulty": 1
    },
    {
      "id": "sq2-u01-c14-q2",
      "conceptId": "sq2-u01-c14",
      "type": "mc",
      "stem": "다음 SQL의 결과 행 수는?",
      "code": "[TAB1]            [TAB2]\nC1  C2  C3        C2  C3  C4\n--  --  --        --  --  --\n1   x   10        x   10  p\n2   y   20        y   20  q\n3   y   30        y   99  r\n4   z   40        w   40  s\n\nSELECT * FROM TAB1 NATURAL JOIN TAB2;",
      "choices": [
        "1행",
        "2행",
        "4행",
        "5행"
      ],
      "answer": 1,
      "explanation": "TAB1과 TAB2에 공통으로 있는 칼럼은 C2와 C3 두 개이므로 NATURAL JOIN은 C2와 C3이 모두 같은 행끼리만 조인한다. (x, 10)과 (y, 20) 두 조합만 일치해 2행이다. C2만으로 조인한다고 착각하면 x 1행 + y 2×2행 = 5행으로 잘못 계산한다.",
      "difficulty": 2
    },
    {
      "id": "sq2-u01-c14-q3",
      "conceptId": "sq2-u01-c14",
      "type": "mc",
      "stem": "다음 SQL의 결과 행 수와 칼럼 수로 옳은 것은?",
      "code": "[TAB1]            [TAB2]\nC1  C2  C3        C2  C3  C4\n--  --  --        --  --  --\n1   x   10        x   10  p\n2   y   20        y   20  q\n3   y   30        y   99  r\n4   z   40        w   40  s\n\nSELECT * FROM TAB1 JOIN TAB2 USING (C2);",
      "choices": [
        "2행, 칼럼 4개",
        "5행, 칼럼 6개",
        "4행, 칼럼 5개",
        "5행, 칼럼 5개"
      ],
      "answer": 3,
      "explanation": "USING (C2)는 C2만으로 등가 조인하므로 x는 1×1 = 1행, y는 TAB1의 2행과 TAB2의 2행이 모두 짝지어져 2×2 = 4행, 합계 5행이다. 칼럼은 USING 칼럼 C2가 한 번만 나오고 나머지 C1, TAB1.C3, TAB2.C3, C4가 나와 5개이다. ON TAB1.C2 = TAB2.C2로 썼다면 C2가 두 번 나와 6개가 된다.",
      "difficulty": 2
    },
    {
      "id": "sq2-u01-c14-q4",
      "conceptId": "sq2-u01-c14",
      "type": "mc",
      "stem": "EMP(EMPNO, ENAME, DEPTNO)와 DEPT(DEPTNO, DNAME)에서 두 테이블에 공통인 칼럼은 DEPTNO뿐이다. Oracle에서 실행할 때 오류가 발생하는 SQL은?",
      "choices": [
        "SELECT E.ENAME, E.DEPTNO FROM EMP E JOIN DEPT D USING (DEPTNO);",
        "SELECT E.ENAME, DEPTNO, D.DNAME FROM EMP E JOIN DEPT D USING (DEPTNO);",
        "SELECT ENAME, DNAME FROM EMP NATURAL JOIN DEPT;",
        "SELECT E.ENAME, D.DNAME FROM EMP E JOIN DEPT D ON E.DEPTNO = D.DEPTNO;"
      ],
      "answer": 0,
      "explanation": "USING 조건절에 쓴 칼럼(DEPTNO)에는 테이블명이나 ALIAS 접두사를 붙일 수 없으므로 E.DEPTNO를 쓴 SQL은 오류가 난다. 조인에 쓰이지 않은 ENAME, DNAME에는 E., D.를 붙여도 되고, ON 조건절에서는 조인 칼럼에도 접두사를 쓸 수 있다.",
      "difficulty": 2
    },
    {
      "id": "sq2-u01-c14-q5",
      "conceptId": "sq2-u01-c14",
      "type": "mc",
      "stem": "다음 SQL의 결과로 옳은 것은? (결과의 순서는 고려하지 않는다)",
      "code": "[EMP]                          [DEPT]\nEMPNO  ENAME  DEPTNO  SAL      DEPTNO  DNAME\n-----  -----  ------  ---      ------  -----\n101    김     10      300      10      영업\n102    이     20      250      20      개발\n103    박     10      200      40      인사\n104    최     30      400\n105    정     NULL    150\n\nSELECT E.ENAME, D.DNAME\nFROM EMP E INNER JOIN DEPT D\n  ON E.DEPTNO = D.DEPTNO\nWHERE E.SAL >= 250;",
      "choices": [
        "(김, 영업)",
        "(김, 영업), (최, NULL)",
        "(김, 영업), (이, 개발)",
        "(김, 영업), (이, 개발), (최, NULL)"
      ],
      "answer": 2,
      "explanation": "INNER JOIN은 DEPTNO가 일치하는 행만 남기므로 DEPT에 없는 30번 부서의 최와 DEPTNO가 NULL인 정은 조인 단계에서 빠진다. 남은 김(10, 300), 이(20, 250), 박(10, 200) 가운데 SAL >= 250 조건을 만족하는 김과 이 두 행이 결과다. NULL이 채워진 행은 OUTER JOIN에서만 나온다.",
      "difficulty": 2
    },
    {
      "id": "sq2-u01-c14-q6",
      "conceptId": "sq2-u01-c14",
      "type": "mc",
      "stem": "SQL Server에서 사용할 수 없는 조인 구문은?",
      "choices": [
        "INNER JOIN ... ON",
        "NATURAL JOIN",
        "LEFT OUTER JOIN ... ON",
        "CROSS JOIN"
      ],
      "answer": 1,
      "explanation": "SQL Server의 조인 문법은 INNER, LEFT/RIGHT/FULL [OUTER] JOIN ... ON과 CROSS JOIN을 제공하며 NATURAL JOIN과 USING 조건절은 없다. 따라서 NATURAL JOIN은 Oracle에서만 쓸 수 있다.",
      "difficulty": 1
    },
    {
      "id": "sq2-u01-c15-q1",
      "conceptId": "sq2-u01-c15",
      "type": "mc",
      "stem": "다음 SQL의 결과 행 수는?",
      "code": "[DEPT]               [EMP]\nDEPTNO  DNAME        EMPNO  ENAME  DEPTNO  SAL\n------  -----        -----  -----  ------  ---\n10      영업         1      A      10      300\n20      개발         2      B      10      200\n30      인사         3      C      20      400\n40      총무         4      D      50      500\n                     5      E      NULL    100\n\nSELECT D.DEPTNO, E.ENAME\nFROM DEPT D LEFT OUTER JOIN EMP E\n  ON D.DEPTNO = E.DEPTNO;",
      "choices": [
        "3행",
        "4행",
        "7행",
        "5행"
      ],
      "answer": 3,
      "explanation": "DEPTNO가 일치하는 행은 10-A, 10-B, 20-C의 3행이다. LEFT OUTER JOIN은 왼쪽 DEPT의 행을 모두 남기므로 짝이 없는 30, 40번 부서가 사원 칼럼 NULL로 추가되어 5행이다. EMP의 D(50)와 E(NULL)는 오른쪽의 짝 없는 행이라 LEFT JOIN 결과에는 나오지 않는다.",
      "difficulty": 2
    },
    {
      "id": "sq2-u01-c15-q2",
      "conceptId": "sq2-u01-c15",
      "type": "mc",
      "stem": "다음 SQL의 결과 행 수는?",
      "code": "[DEPT]               [EMP]\nDEPTNO  DNAME        EMPNO  ENAME  DEPTNO  SAL\n------  -----        -----  -----  ------  ---\n10      영업         1      A      10      300\n20      개발         2      B      10      200\n30      인사         3      C      20      400\n40      총무         4      D      50      500\n                     5      E      NULL    100\n\nSELECT D.DEPTNO, E.ENAME\nFROM DEPT D FULL OUTER JOIN EMP E\n  ON D.DEPTNO = E.DEPTNO;",
      "choices": [
        "7행",
        "5행",
        "10행",
        "20행"
      ],
      "answer": 0,
      "explanation": "INNER 결과 3행(10-A, 10-B, 20-C)에 왼쪽 DEPT의 짝 없는 행 2개(30, 40)와 오른쪽 EMP의 짝 없는 행 2개(D, E)를 더해 7행이다. LEFT 결과 5행과 RIGHT 결과 5행을 더한 10행은 INNER 부분 3행을 두 번 센 값이다.",
      "difficulty": 2
    },
    {
      "id": "sq2-u01-c15-q3",
      "conceptId": "sq2-u01-c15",
      "type": "mc",
      "stem": "다음 두 SQL의 결과 행 수로 옳은 것은?",
      "code": "[DEPT]               [EMP]\nDEPTNO  DNAME        EMPNO  ENAME  DEPTNO  SAL\n------  -----        -----  -----  ------  ---\n10      영업         1      A      10      300\n20      개발         2      B      10      200\n30      인사         3      C      20      400\n40      총무         4      D      50      500\n                     5      E      NULL    100\n\n(가) SELECT D.DEPTNO, E.ENAME\n     FROM DEPT D LEFT JOIN EMP E\n       ON D.DEPTNO = E.DEPTNO AND E.SAL >= 300;\n\n(나) SELECT D.DEPTNO, E.ENAME\n     FROM DEPT D LEFT JOIN EMP E\n       ON D.DEPTNO = E.DEPTNO\n     WHERE E.SAL >= 300;",
      "choices": [
        "(가) 2행, (나) 2행",
        "(가) 4행, (나) 4행",
        "(가) 4행, (나) 2행",
        "(가) 5행, (나) 2행"
      ],
      "answer": 2,
      "explanation": "(가)는 E.SAL >= 300 조건이 ON 절에 있어 짝을 고를 때만 쓰인다. 10번 부서는 A와만, 20번은 C와 짝지어지고 30, 40번은 NULL로 남아 4행이다. (나)는 조인 후 WHERE 절로 거르므로 SAL이 NULL인 30, 40번 행과 SAL 200인 B 행이 빠져 (10, A), (20, C) 2행만 남는다.",
      "difficulty": 3
    },
    {
      "id": "sq2-u01-c15-q4",
      "conceptId": "sq2-u01-c15",
      "type": "mc",
      "stem": "다음 SQL의 결과 행 수는?",
      "code": "[DEPT]               [EMP]\nDEPTNO  DNAME        EMPNO  ENAME  DEPTNO  SAL\n------  -----        -----  -----  ------  ---\n10      영업         1      A      10      300\n20      개발         2      B      10      200\n30      인사         3      C      20      400\n40      총무         4      D      50      500\n                     5      E      NULL    100\n\nSELECT D.DEPTNO, E.ENAME\nFROM DEPT D LEFT OUTER JOIN EMP E\n  ON D.DEPTNO = E.DEPTNO AND D.DEPTNO = 10;",
      "choices": [
        "2행",
        "5행",
        "3행",
        "6행"
      ],
      "answer": 1,
      "explanation": "D.DEPTNO = 10은 기준(왼쪽) 테이블 조건이지만 ON 절에 있으므로 DEPT의 행을 거르지 못하고 짝을 고르는 데만 쓰인다. 10번 부서는 A, B와 짝지어져 2행, 20·30·40번 부서는 조건을 만족하는 짝이 없어 사원 칼럼이 NULL인 행으로 1행씩 남아 모두 5행이다. 10번 부서만 보려면 이 조건을 WHERE 절에 써야 한다.",
      "difficulty": 3
    },
    {
      "id": "sq2-u01-c15-q5",
      "conceptId": "sq2-u01-c15",
      "type": "mc",
      "stem": "다음 SQL의 결과로 출력되는 값은?",
      "code": "[DEPT]               [EMP]\nDEPTNO  DNAME        EMPNO  ENAME  DEPTNO  SAL\n------  -----        -----  -----  ------  ---\n10      영업         1      A      10      300\n20      개발         2      B      10      200\n30      인사         3      C      20      400\n40      총무         4      D      50      500\n                     5      E      NULL    100\n\nSELECT COUNT(*)\nFROM DEPT CROSS JOIN EMP\nWHERE EMP.SAL >= 300;",
      "choices": [
        "12",
        "3",
        "20",
        "4"
      ],
      "answer": 0,
      "explanation": "CROSS JOIN은 조인 조건 없이 DEPT 4행과 EMP 5행의 모든 조합(20행)을 만든다. 그중 EMP.SAL >= 300인 사원은 A, C, D의 3명이고 각 사원이 4개 부서와 모두 짝지어져 있으므로 3 × 4 = 12행이 남는다.",
      "difficulty": 2
    },
    {
      "id": "sq2-u01-c15-q6",
      "conceptId": "sq2-u01-c15",
      "type": "mc",
      "stem": "OUTER JOIN과 CROSS JOIN에 대한 설명으로 옳지 않은 것은?",
      "choices": [
        "LEFT OUTER JOIN에서 OUTER 키워드는 생략할 수 있다.",
        "WHERE A.DEPTNO = B.DEPTNO(+) 는 A LEFT OUTER JOIN B ON A.DEPTNO = B.DEPTNO 와 같은 결과를 낸다.",
        "CROSS JOIN의 결과 행 수는 두 테이블 행 수의 곱이다.",
        "FULL OUTER JOIN의 결과 행 수는 LEFT OUTER JOIN 결과 행 수와 RIGHT OUTER JOIN 결과 행 수를 더한 값이다."
      ],
      "answer": 3,
      "explanation": "FULL OUTER JOIN 결과는 INNER 결과 + 왼쪽의 짝 없는 행 + 오른쪽의 짝 없는 행이다. LEFT 결과와 RIGHT 결과를 단순히 더하면 INNER 부분이 두 번 세어지므로 INNER 행 수를 한 번 빼야 한다. (+)는 NULL이 채워지는 쪽(B)에 붙으므로 A 기준의 LEFT OUTER JOIN과 같다.",
      "difficulty": 2
    },
    {
      "id": "sq2-u02-c01-q1",
      "conceptId": "sq2-u02-c01",
      "type": "mc",
      "stem": "서브쿼리에 대한 설명으로 옳지 않은 것은?",
      "choices": [
        "서브쿼리는 괄호로 감싸서 사용한다.",
        "단일행 비교 연산자에 2행 이상을 반환하는 서브쿼리를 쓰면 오류가 발생한다.",
        "WHERE 절 서브쿼리 안에 ORDER BY를 써서 서브쿼리 결과를 정렬한 뒤 비교할 수 있다.",
        "다중행 비교 연산자인 IN은 서브쿼리 결과가 1행이어도 사용할 수 있다."
      ],
      "answer": 2,
      "explanation": "WHERE 절 서브쿼리에는 ORDER BY를 쓸 수 없고, ORDER BY는 메인쿼리 맨 끝에 한 번만 쓴다. ORDER BY를 쓸 수 있는 예외는 FROM 절의 인라인 뷰이다. 다중행 연산자는 결과가 1행이어도 문제없이 동작한다.",
      "difficulty": 1
    },
    {
      "id": "sq2-u02-c01-q2",
      "conceptId": "sq2-u02-c01",
      "type": "mc",
      "stem": "다음 SQL을 실행한 결과로 옳은 것은?",
      "code": "[EMP]\nENAME  DEPTNO  SAL\n-----  ------  ---\n김     10      500\n이     10      300\n박     20      400\n최     20      200\n정     30      350\n한     30      100\n\nSELECT ENAME FROM EMP\nWHERE SAL = (SELECT MAX(SAL) FROM EMP GROUP BY DEPTNO);",
      "choices": [
        "김 1행이 반환된다.",
        "김, 박, 정 3행이 반환된다.",
        "0행이 반환된다.",
        "오류가 발생한다."
      ],
      "answer": 3,
      "explanation": "서브쿼리가 GROUP BY DEPTNO로 부서별 최고 급여 500, 400, 350의 3행을 반환한다. 단일행 연산자 =에 여러 행을 반환하는 서브쿼리를 썼으므로 오류가 난다. 부서별 최고 급여자(김, 박, 정)를 구하려면 = 대신 IN을 써야 한다.",
      "difficulty": 2
    },
    {
      "id": "sq2-u02-c01-q3",
      "conceptId": "sq2-u02-c01",
      "type": "mc",
      "stem": "다음 SQL의 결과로 옳은 것은?",
      "code": "[EMP]\nENAME  DEPTNO  SAL\n-----  ------  ---\n김     10      500\n이     10      300\n박     20      400\n최     20      200\n정     30      350\n한     30      100\n\nSELECT ENAME FROM EMP\nWHERE SAL > ALL (SELECT SAL FROM EMP WHERE DEPTNO = 20);",
      "choices": [
        "김",
        "김, 박",
        "김, 이, 박, 정",
        "최, 한"
      ],
      "answer": 0,
      "explanation": "서브쿼리 결과는 20번 부서의 급여 400, 200이다. > ALL은 모든 값보다 커야 하므로 최댓값 400보다 큰 급여, 즉 500인 김만 해당한다. 박(400)은 400보다 크지 않아 빠지며, 김, 이, 박, 정은 > ANY(최솟값 200보다 큼)의 결과이다.",
      "difficulty": 2
    },
    {
      "id": "sq2-u02-c01-q4",
      "conceptId": "sq2-u02-c01",
      "type": "mc",
      "stem": "다음 SQL의 결과로 출력되는 값은?",
      "code": "[EMP]\nENAME  DEPTNO  SAL\n-----  ------  ---\n김     10      500\n이     10      300\n박     20      400\n최     20      200\n정     30      350\n한     30      100\n\nSELECT COUNT(*) FROM EMP\nWHERE SAL > ANY (SELECT SAL FROM EMP WHERE DEPTNO = 20);",
      "choices": [
        "1",
        "4",
        "5",
        "6"
      ],
      "answer": 1,
      "explanation": "> ANY는 서브쿼리 결과(400, 200) 중 하나보다라도 크면 참이므로 최솟값 200보다 큰 급여를 찾는 것과 같다. 500, 300, 400, 350의 4명이 해당하고, 최(200)는 200보다 크지 않고 한(100)도 작아서 빠진다.",
      "difficulty": 2
    },
    {
      "id": "sq2-u02-c01-q5",
      "conceptId": "sq2-u02-c01",
      "type": "mc",
      "stem": "다음 두 SQL의 결과 행 수로 옳은 것은?",
      "code": "[EMP]\nENAME  DEPTNO  SAL\n-----  ------  ---\n김     10      500\n이     10      300\n박     20      400\n최     20      200\n정     30      350\n한     30      100\n\n[DEPT]\nDEPTNO  DNAME\n------  -----\n10      영업\n20      개발\n30      인사\n40      총무\n\n(가) SELECT DNAME FROM DEPT\n     WHERE DEPTNO IN (SELECT DEPTNO FROM EMP WHERE SAL >= 300);\n\n(나) SELECT D.DNAME FROM DEPT D JOIN EMP E\n       ON D.DEPTNO = E.DEPTNO\n     WHERE E.SAL >= 300;",
      "choices": [
        "(가) 4행, (나) 4행",
        "(가) 3행, (나) 3행",
        "(가) 4행, (나) 3행",
        "(가) 3행, (나) 4행"
      ],
      "answer": 3,
      "explanation": "SAL >= 300인 사원은 김(10), 이(10), 박(20), 정(30)이다. (가)는 DEPT의 행 단위로 결과가 나오므로 서브쿼리에 10이 두 번 나와도 영업은 한 번만 나와 영업, 개발, 인사 3행이다. (나)는 조인이라 10번 부서가 김, 이와 각각 짝지어져 영업이 두 번 나오므로 4행이다.",
      "difficulty": 2
    },
    {
      "id": "sq2-u02-c01-q6",
      "conceptId": "sq2-u02-c01",
      "type": "mc",
      "stem": "다음 두 SQL의 실행 결과로 옳은 것은? (EMP에는 DEPTNO가 40인 행이 없다)",
      "code": "[EMP]\nENAME  DEPTNO  SAL\n-----  ------  ---\n김     10      500\n이     10      300\n박     20      400\n최     20      200\n정     30      350\n한     30      100\n\n(가) SELECT COUNT(*) FROM EMP\n     WHERE SAL > ALL (SELECT SAL FROM EMP WHERE DEPTNO = 40);\n\n(나) SELECT COUNT(*) FROM EMP\n     WHERE SAL > ANY (SELECT SAL FROM EMP WHERE DEPTNO = 40);",
      "choices": [
        "(가) 0, (나) 0",
        "(가) 0, (나) 6",
        "(가) 6, (나) 0",
        "(가) 오류, (나) 오류"
      ],
      "answer": 2,
      "explanation": "서브쿼리 결과가 0행일 때 Oracle에서 ALL 조건은 TRUE, ANY 조건은 FALSE로 평가된다. 그래서 (가)는 6행 전체가 조건을 만족해 6, (나)는 어떤 행도 만족하지 못해 0이다. 0행 서브쿼리는 오류를 일으키지 않는다.",
      "difficulty": 3
    },
    {
      "id": "sq2-u02-c02-q1",
      "conceptId": "sq2-u02-c02",
      "type": "mc",
      "stem": "다음 SQL의 결과로 옳은 것은?",
      "code": "[EMP]\nEMPNO  ENAME  DEPTNO  SAL  MGR\n-----  -----  ------  ---  ----\n1      김     10      500  NULL\n2      이     10      300  1\n3      박     20      400  1\n4      최     20      400  3\n5      정     30      350  1\n6      한     30      100  5\n\nSELECT ENAME FROM EMP\nWHERE (DEPTNO, SAL) IN (SELECT DEPTNO, MAX(SAL)\n                        FROM EMP\n                        GROUP BY DEPTNO);",
      "choices": [
        "김, 박, 정",
        "김, 정",
        "김, 이, 박, 정",
        "김, 박, 최, 정"
      ],
      "answer": 3,
      "explanation": "서브쿼리는 부서별 (DEPTNO, 최고 급여) 쌍 (10, 500), (20, 400), (30, 350)을 돌려준다. 20번 부서는 박과 최가 모두 400이어서 두 사람 모두 (20, 400)과 일치하므로 김, 박, 최, 정 4명이 나온다. 부서마다 1명씩 나온다고 생각하면 틀린다.",
      "difficulty": 2
    },
    {
      "id": "sq2-u02-c02-q2",
      "conceptId": "sq2-u02-c02",
      "type": "mc",
      "stem": "다음 SQL의 결과로 옳은 것은?",
      "code": "[EMP]\nEMPNO  ENAME  DEPTNO  SAL  MGR\n-----  -----  ------  ---  ----\n1      김     10      500  NULL\n2      이     10      300  1\n3      박     20      400  1\n4      최     20      400  3\n5      정     30      350  1\n6      한     30      100  5\n\nSELECT E.ENAME\nFROM EMP E\nWHERE E.SAL > (SELECT AVG(S.SAL)\n               FROM EMP S\n               WHERE S.DEPTNO = E.DEPTNO);",
      "choices": [
        "김, 정",
        "김, 박, 최, 정",
        "김",
        "김, 박, 정"
      ],
      "answer": 0,
      "explanation": "연관 서브쿼리가 각 사원의 부서 평균을 구한다. 10번 평균은 (500+300)/2 = 400이라 김(500)만, 20번 평균은 400이라 400인 박과 최 모두 '400보다 크다'를 만족하지 못하고, 30번 평균은 (350+100)/2 = 225라 정(350)만 해당한다. 결과는 김, 정이다.",
      "difficulty": 2
    },
    {
      "id": "sq2-u02-c02-q3",
      "conceptId": "sq2-u02-c02",
      "type": "mc",
      "stem": "다음 SQL의 결과 행 수는?",
      "code": "[EMP]\nEMPNO  ENAME  DEPTNO  SAL  MGR\n-----  -----  ------  ---  ----\n1      김     10      500  NULL\n2      이     10      300  1\n3      박     20      400  1\n4      최     20      400  3\n5      정     30      350  1\n6      한     30      100  5\n\n[DEPT]\nDEPTNO  DNAME\n------  -----\n10      영업\n20      개발\n30      인사\n40      총무\n\nSELECT D.DNAME FROM DEPT D\nWHERE EXISTS (SELECT 1 FROM EMP E\n              WHERE E.DEPTNO = D.DEPTNO\n                AND E.SAL >= 400);",
      "choices": [
        "1행",
        "2행",
        "3행",
        "4행"
      ],
      "answer": 1,
      "explanation": "각 부서마다 SAL >= 400인 소속 사원이 존재하는지만 확인한다. 10번(김 500)과 20번(박, 최 400)은 존재하므로 참이고, 30번은 최고가 350이라 거짓, 40번은 사원이 없어 거짓이다. 20번 부서에 해당 사원이 2명이어도 EXISTS는 부서 행을 한 번만 돌려주므로 영업, 개발 2행이다.",
      "difficulty": 2
    },
    {
      "id": "sq2-u02-c02-q4",
      "conceptId": "sq2-u02-c02",
      "type": "mc",
      "stem": "다음 SQL의 결과로 옳은 것은?",
      "code": "[EMP]\nEMPNO  ENAME  DEPTNO  SAL  MGR\n-----  -----  ------  ---  ----\n1      김     10      500  NULL\n2      이     10      300  1\n3      박     20      400  1\n4      최     20      400  3\n5      정     30      350  1\n6      한     30      100  5\n\nSELECT ENAME FROM EMP\nWHERE EMPNO NOT IN (SELECT MGR FROM EMP);",
      "choices": [
        "이, 최, 한",
        "김, 박, 정",
        "결과 없음(0행)",
        "오류 발생"
      ],
      "answer": 2,
      "explanation": "서브쿼리 SELECT MGR FROM EMP의 결과에 김의 MGR인 NULL이 포함된다. NOT IN은 목록의 모든 값과 같지 않아야 참인데 NULL과의 비교는 UNKNOWN이라 어떤 행도 참이 되지 못해 0행이 나온다. 의도한 결과 이, 최, 한을 얻으려면 서브쿼리에 WHERE MGR IS NOT NULL을 추가하거나 NOT EXISTS를 쓴다.",
      "difficulty": 3
    },
    {
      "id": "sq2-u02-c02-q5",
      "conceptId": "sq2-u02-c02",
      "type": "mc",
      "stem": "다음 SQL의 결과로 옳은 것은?",
      "code": "[EMP]\nEMPNO  ENAME  DEPTNO  SAL  MGR\n-----  -----  ------  ---  ----\n1      김     10      500  NULL\n2      이     10      300  1\n3      박     20      400  1\n4      최     20      400  3\n5      정     30      350  1\n6      한     30      100  5\n\nSELECT A.ENAME FROM EMP A\nWHERE NOT EXISTS (SELECT 1 FROM EMP B\n                  WHERE B.MGR = A.EMPNO);",
      "choices": [
        "결과 없음(0행)",
        "김, 박, 정",
        "김",
        "이, 최, 한"
      ],
      "answer": 3,
      "explanation": "각 사원 A에 대해 A를 관리자로 둔 사원 B가 없는지 확인한다. 김(1), 박(3), 정(5)은 누군가의 MGR로 등장하므로 제외되고, 이(2), 최(4), 한(6)이 남는다. NOT EXISTS는 존재 여부만 보므로 MGR 칼럼의 NULL 때문에 결과가 사라지지 않는다.",
      "difficulty": 2
    },
    {
      "id": "sq2-u02-c02-q6",
      "conceptId": "sq2-u02-c02",
      "type": "mc",
      "stem": "서브쿼리에 대한 설명으로 옳지 않은 것은?",
      "choices": [
        "연관 서브쿼리는 서브쿼리 안에서 메인쿼리의 칼럼을 참조한다.",
        "EXISTS 서브쿼리의 SELECT 절에 어떤 칼럼을 쓰느냐에 따라 EXISTS의 결과가 달라진다.",
        "(DEPTNO, SAL) IN (SELECT ...)과 같은 다중 칼럼 비교는 SQL Server에서 지원하지 않는다.",
        "NOT EXISTS는 서브쿼리 결과에 NULL이 있어도 NOT IN처럼 결과가 모두 사라지는 문제가 생기지 않는다."
      ],
      "answer": 1,
      "explanation": "EXISTS는 서브쿼리 결과 행이 있는지만 보므로 SELECT 목록에 1을 쓰든 'X'나 칼럼명을 쓰든 결과가 같다. 나머지는 연관 서브쿼리, 다중 칼럼 서브쿼리, NOT EXISTS의 특징을 바르게 설명한다.",
      "difficulty": 1
    },
    {
      "id": "sq2-u02-c03-q1",
      "conceptId": "sq2-u02-c03",
      "type": "mc",
      "stem": "다음 SQL의 결과에서 DNAME이 '인사'인 행의 CNT, MAX_SAL 값은?",
      "code": "[DEPT]              [EMP]\nDEPTNO  DNAME       ENAME  DEPTNO  SAL\n------  -----       -----  ------  ---\n10      영업        김     10      500\n20      개발        이     10      300\n30      인사        정     10      400\n                    박     20      400\n                    최     20      200\n\nSELECT D.DNAME,\n       (SELECT COUNT(*) FROM EMP E\n         WHERE E.DEPTNO = D.DEPTNO) AS CNT,\n       (SELECT MAX(E.SAL) FROM EMP E\n         WHERE E.DEPTNO = D.DEPTNO) AS MAX_SAL\nFROM DEPT D;",
      "choices": [
        "0, NULL",
        "NULL, NULL",
        "0, 0",
        "인사 부서 행은 결과에 나오지 않는다."
      ],
      "answer": 0,
      "explanation": "SELECT 절의 스칼라 서브쿼리는 DEPT의 각 행마다 계산되므로 사원이 없는 인사 부서도 결과에 나온다. 대상 행이 없을 때 COUNT(*)는 0을, MAX는 NULL을 돌려주므로 CNT는 0, MAX_SAL은 NULL이다.",
      "difficulty": 2
    },
    {
      "id": "sq2-u02-c03-q2",
      "conceptId": "sq2-u02-c03",
      "type": "mc",
      "stem": "다음 SQL의 결과로 옳은 것은? (ENAME만 나열한다)",
      "code": "[DEPT]              [EMP]\nDEPTNO  DNAME       ENAME  DEPTNO  SAL\n------  -----       -----  ------  ---\n10      영업        김     10      500\n20      개발        이     10      300\n30      인사        정     10      400\n                    박     20      400\n                    최     20      200\n\nSELECT E.ENAME\nFROM EMP E,\n     (SELECT DEPTNO, AVG(SAL) AS AVG_SAL\n        FROM EMP\n       GROUP BY DEPTNO) V\nWHERE E.DEPTNO = V.DEPTNO\n  AND E.SAL > V.AVG_SAL;",
      "choices": [
        "김",
        "김, 정",
        "김, 박",
        "김, 정, 박"
      ],
      "answer": 2,
      "explanation": "인라인 뷰 V는 부서별 평균을 구한다. 10번은 (500+300+400)/3 = 400, 20번은 (400+200)/2 = 300이다. 10번에서 400보다 큰 사람은 김(500)뿐이고 정(400)은 같아서 빠지며, 20번에서는 박(400)이 300보다 커서 결과는 김, 박이다.",
      "difficulty": 2
    },
    {
      "id": "sq2-u02-c03-q3",
      "conceptId": "sq2-u02-c03",
      "type": "mc",
      "stem": "다음 SQL의 결과 행 수는?",
      "code": "[DEPT]              [EMP]\nDEPTNO  DNAME       ENAME  DEPTNO  SAL\n------  -----       -----  ------  ---\n10      영업        김     10      500\n20      개발        이     10      300\n30      인사        정     10      400\n                    박     20      400\n                    최     20      200\n\nSELECT DEPTNO, AVG(SAL)\nFROM EMP\nGROUP BY DEPTNO\nHAVING AVG(SAL) > (SELECT AVG(SAL) FROM EMP);",
      "choices": [
        "0행",
        "1행",
        "2행",
        "오류 발생"
      ],
      "answer": 1,
      "explanation": "전체 평균은 (500+300+400+400+200)/5 = 360이다. 부서 평균은 10번 400, 20번 300이므로 HAVING 조건 AVG(SAL) > 360을 만족하는 그룹은 10번 부서 하나뿐이다. HAVING 절의 서브쿼리는 1행을 돌려주는 단일행 서브쿼리라 오류가 나지 않는다.",
      "difficulty": 2
    },
    {
      "id": "sq2-u02-c03-q4",
      "conceptId": "sq2-u02-c03",
      "type": "mc",
      "stem": "뷰(View)에 대한 설명으로 옳지 않은 것은?",
      "choices": [
        "독립성: 테이블 구조가 변경되어도 뷰를 사용하는 응용 프로그램은 변경하지 않아도 된다.",
        "편리성: 복잡한 질의를 뷰로 정의해 두면 단순한 SELECT로 조회할 수 있다.",
        "보안성: 숨기고 싶은 칼럼을 제외하고 뷰를 만들어 사용자에게 제공할 수 있다.",
        "뷰는 조회 결과 데이터를 별도로 저장하므로 원본 테이블을 삭제해도 뷰로 데이터를 조회할 수 있다."
      ],
      "answer": 3,
      "explanation": "뷰는 데이터를 따로 저장하지 않고 SELECT 정의만 저장하는 가상 테이블이다. 조회할 때마다 원본 테이블에서 데이터를 가져오므로 원본 테이블이 없으면 뷰를 조회할 수 없다. 독립성, 편리성, 보안성은 뷰의 대표 장점이다.",
      "difficulty": 1
    },
    {
      "id": "sq2-u02-c03-q5",
      "conceptId": "sq2-u02-c03",
      "type": "mc",
      "stem": "다음 UPDATE 문을 실행한 뒤 DEPT_SUM에서 DEPTNO가 30인 행의 MAX_SAL 값은?",
      "code": "[DEPT_SUM]          [EMP]\nDEPTNO  MAX_SAL     ENAME  DEPTNO  SAL\n------  -------     -----  ------  ---\n10      0           김     10      500\n20      0           이     10      300\n30      0           정     10      400\n                    박     20      400\n                    최     20      200\n\nUPDATE DEPT_SUM D\n   SET MAX_SAL = (SELECT MAX(E.SAL)\n                    FROM EMP E\n                   WHERE E.DEPTNO = D.DEPTNO);",
      "choices": [
        "0",
        "오류가 발생해 UPDATE 전체가 실패한다.",
        "NULL",
        "400"
      ],
      "answer": 2,
      "explanation": "WHERE 절이 없으므로 DEPT_SUM의 모든 행이 갱신되고, 행마다 연관 서브쿼리로 해당 부서의 최고 급여를 계산한다. 30번 부서에는 사원이 없어 MAX(E.SAL)가 NULL이므로 기존 값 0이 NULL로 바뀐다. 10번은 500, 20번은 400으로 갱신된다.",
      "difficulty": 3
    },
    {
      "id": "sq2-u02-c03-q6",
      "conceptId": "sq2-u02-c03",
      "type": "mc",
      "stem": "스칼라 서브쿼리와 인라인 뷰에 대한 설명으로 옳지 않은 것은?",
      "choices": [
        "스칼라 서브쿼리가 2행 이상을 반환하면 오류가 발생한다.",
        "스칼라 서브쿼리가 0행을 반환하면 오류가 발생한다.",
        "인라인 뷰에서 정의한 칼럼은 메인쿼리의 SELECT 절과 WHERE 절에서 사용할 수 있다.",
        "인라인 뷰는 SQL 실행 시에만 만들어지므로 동적 뷰라고도 한다."
      ],
      "answer": 1,
      "explanation": "스칼라 서브쿼리가 0행을 반환하면 오류가 아니라 NULL이 된다. 오류는 2행 이상을 반환할 때 발생한다. 인라인 뷰의 칼럼은 메인쿼리에서 일반 테이블 칼럼처럼 쓸 수 있다.",
      "difficulty": 1
    },
    {
      "id": "sq2-u02-c04-q1",
      "conceptId": "sq2-u02-c04",
      "type": "mc",
      "stem": "다음 SQL의 결과 행 수는?",
      "code": "[TAB1]   [TAB2]\nC1       C1\n--       --\n1        2\n1        3\n2        3\n3        5\n4\n\nSELECT C1 FROM TAB1\nUNION\nSELECT C1 FROM TAB2;",
      "choices": [
        "5",
        "9",
        "7",
        "4"
      ],
      "answer": 0,
      "explanation": "UNION은 두 결과를 합친 뒤 중복 행을 제거한다. 합친 값 1, 1, 2, 3, 4, 2, 3, 3, 5에서 중복을 없애면 1, 2, 3, 4, 5의 5행이다. TAB1 안의 중복된 1도 하나로 합쳐진다.",
      "difficulty": 1
    },
    {
      "id": "sq2-u02-c04-q2",
      "conceptId": "sq2-u02-c04",
      "type": "mc",
      "stem": "다음 두 SQL의 결과 행 수로 옳은 것은?",
      "code": "[TAB1]   [TAB2]\nC1       C1\n--       --\n1        2\n1        3\n2        3\n3        5\n4\n\n(가) SELECT C1 FROM TAB1\n     UNION ALL\n     SELECT C1 FROM TAB2;\n\n(나) SELECT C1 FROM TAB1\n     INTERSECT\n     SELECT C1 FROM TAB2;",
      "choices": [
        "(가) 9, (나) 3",
        "(가) 5, (나) 2",
        "(가) 7, (나) 2",
        "(가) 9, (나) 2"
      ],
      "answer": 3,
      "explanation": "(가) UNION ALL은 중복을 제거하지 않으므로 5행 + 4행 = 9행이다. (나) INTERSECT는 양쪽에 모두 있는 값 2와 3을 중복 없이 돌려주므로 2행이다. TAB2에 3이 두 번 있어도 INTERSECT 결과에는 한 번만 나온다.",
      "difficulty": 2
    },
    {
      "id": "sq2-u02-c04-q3",
      "conceptId": "sq2-u02-c04",
      "type": "mc",
      "stem": "다음 SQL(Oracle)의 결과로 옳은 것은?",
      "code": "[TAB1]   [TAB2]\nC1       C1\n--       --\n1        2\n1        3\n2        3\n3        5\n4\n\nSELECT C1 FROM TAB1\nMINUS\nSELECT C1 FROM TAB2;",
      "choices": [
        "1, 1, 4",
        "1, 4",
        "5",
        "1, 4, 5"
      ],
      "answer": 1,
      "explanation": "MINUS는 앞 결과(TAB1)에서 뒤 결과(TAB2)에 있는 값을 빼고 중복을 제거한다. TAB1의 1, 1, 2, 3, 4에서 2와 3을 빼면 1, 1, 4가 남고 중복을 없애 1, 4가 된다. 5는 TAB2에만 있는 값이라 TAB2 MINUS TAB1의 결과이다.",
      "difficulty": 2
    },
    {
      "id": "sq2-u02-c04-q4",
      "conceptId": "sq2-u02-c04",
      "type": "mc",
      "stem": "다음 SQL의 결과 행 수는?",
      "code": "[TA]             [TB]\nNAME  DEPT       NAME  DEPT\n----  ----       ----  ----\n김    A          김    A\n이    B          이    C\n박    A          최    A\n\nSELECT NAME, DEPT FROM TA\nINTERSECT\nSELECT NAME, DEPT FROM TB;",
      "choices": [
        "0행",
        "2행",
        "1행",
        "3행"
      ],
      "answer": 2,
      "explanation": "INTERSECT는 SELECT한 모든 칼럼의 값이 같은 행만 돌려준다. (김, A)는 양쪽에 모두 있지만 이는 TA에서 B, TB에서 C라 행 전체로는 다르다. 따라서 (김, A) 1행이다. NAME만 조회했다면 김, 이 2행이 된다.",
      "difficulty": 2
    },
    {
      "id": "sq2-u02-c04-q5",
      "conceptId": "sq2-u02-c04",
      "type": "mc",
      "stem": "다음 SQL의 결과 칼럼명(헤더)으로 옳은 것은?",
      "code": "SELECT DEPTNO AS 부서, SAL AS 금액\n  FROM EMP\n WHERE SAL >= 300\nUNION ALL\nSELECT DEPTNO AS 부서번호, SUM(SAL) AS 합계\n  FROM EMP\n GROUP BY DEPTNO\nORDER BY 2 DESC;",
      "choices": [
        "부서, 금액",
        "부서번호, 합계",
        "DEPTNO, SAL",
        "칼럼명이 서로 달라 오류가 발생한다."
      ],
      "answer": 0,
      "explanation": "집합 연산 결과의 칼럼명은 첫 번째 SELECT의 칼럼명이나 ALIAS를 따른다. 두 번째 SELECT에서 붙인 ALIAS는 헤더에 쓰이지 않는다. 칼럼 수(2개)와 데이터 타입 그룹(숫자, 숫자)이 맞으므로 ALIAS가 달라도 오류가 나지 않는다.",
      "difficulty": 1
    },
    {
      "id": "sq2-u02-c04-q6",
      "conceptId": "sq2-u02-c04",
      "type": "mc",
      "stem": "집합 연산자에 대한 설명으로 옳지 않은 것은?",
      "choices": [
        "집합 연산자로 연결되는 SELECT 문들은 칼럼 수가 같아야 한다.",
        "각 SELECT 문마다 ORDER BY 절을 써서 개별 결과를 정렬한 뒤 합칠 수 있다.",
        "UNION ALL은 중복 행을 제거하지 않으므로 결과 행 수는 각 SELECT 결과 행 수의 합이다.",
        "Oracle에서 숫자 칼럼과 문자 칼럼을 같은 위치에 두고 UNION하면 오류가 발생한다."
      ],
      "answer": 1,
      "explanation": "ORDER BY는 집합 연산자로 연결된 전체 SQL의 맨 마지막에 한 번만 쓸 수 있고 개별 SELECT에는 쓸 수 없다. Oracle은 집합 연산에서 숫자형과 문자형 사이의 암시적 변환을 하지 않으므로 타입 그룹이 다르면 오류가 난다.",
      "difficulty": 1
    },
    {
      "id": "sq2-u02-c05-q1",
      "conceptId": "sq2-u02-c05",
      "type": "mc",
      "stem": "다음 SQL의 결과 행 수는?",
      "code": "[SALES]\nREGION  PRODUCT  AMT\n------  -------  ---\n서울    A        100\n서울    B        200\n서울    A         50\n부산    A        300\n부산    C        150\n대구    B        120\n대구    D         80\n\nSELECT REGION, PRODUCT, SUM(AMT)\nFROM SALES\nGROUP BY ROLLUP(REGION, PRODUCT);",
      "choices": [
        "7",
        "10",
        "11",
        "14"
      ],
      "answer": 1,
      "explanation": "ROLLUP(REGION, PRODUCT)는 (REGION, PRODUCT), (REGION), () 세 레벨을 만든다. 서로 다른 (지역, 상품) 조합은 서울A, 서울B, 부산A, 부산C, 대구B, 대구D의 6개, 지역은 3개, 총계는 1개이므로 6 + 3 + 1 = 10행이다.",
      "difficulty": 2
    },
    {
      "id": "sq2-u02-c05-q2",
      "conceptId": "sq2-u02-c05",
      "type": "mc",
      "stem": "다음 SQL의 결과 행 수는?",
      "code": "[SALES]\nREGION  PRODUCT  AMT\n------  -------  ---\n서울    A        100\n서울    B        200\n서울    A         50\n부산    A        300\n부산    C        150\n대구    B        120\n대구    D         80\n\nSELECT PRODUCT, REGION, SUM(AMT)\nFROM SALES\nGROUP BY ROLLUP(PRODUCT, REGION);",
      "choices": [
        "10",
        "14",
        "7",
        "11"
      ],
      "answer": 3,
      "explanation": "ROLLUP(PRODUCT, REGION)은 (PRODUCT, REGION), (PRODUCT), () 레벨을 만든다. (상품, 지역) 조합 6개, 상품 A, B, C, D의 4개, 총계 1개를 더해 11행이다. 인수 순서가 ROLLUP(REGION, PRODUCT)와 달라 소계 기준이 지역(3개)이 아닌 상품(4개)이 되므로 행 수도 달라진다.",
      "difficulty": 2
    },
    {
      "id": "sq2-u02-c05-q3",
      "conceptId": "sq2-u02-c05",
      "type": "mc",
      "stem": "다음 SQL의 결과 행 수는?",
      "code": "[SALES]\nREGION  PRODUCT  AMT\n------  -------  ---\n서울    A        100\n서울    B        200\n서울    A         50\n부산    A        300\n부산    C        150\n대구    B        120\n대구    D         80\n\nSELECT REGION, PRODUCT, SUM(AMT)\nFROM SALES\nGROUP BY REGION, ROLLUP(PRODUCT);",
      "choices": [
        "9",
        "10",
        "6",
        "13"
      ],
      "answer": 0,
      "explanation": "REGION이 ROLLUP 밖에 있으므로 모든 그룹에 REGION이 포함되어 (REGION, PRODUCT)와 (REGION) 두 레벨만 생긴다. 6 + 3 = 9행이며 전체 총계 행은 만들어지지 않는다.",
      "difficulty": 2
    },
    {
      "id": "sq2-u02-c05-q4",
      "conceptId": "sq2-u02-c05",
      "type": "mc",
      "stem": "다음 SQL의 결과 행 수는?",
      "code": "[SALES]\nREGION  PRODUCT  AMT\n------  -------  ---\n서울    A        100\n서울    B        200\n서울    A         50\n부산    A        300\n부산    C        150\n대구    B        120\n대구    D         80\n\nSELECT REGION, PRODUCT, SUM(AMT)\nFROM SALES\nGROUP BY ROLLUP((REGION, PRODUCT));",
      "choices": [
        "10",
        "6",
        "7",
        "11"
      ],
      "answer": 2,
      "explanation": "괄호로 묶은 (REGION, PRODUCT)는 하나의 단위로 취급되므로 ROLLUP은 (REGION, PRODUCT)와 () 두 레벨만 만든다. 지역 소계가 생기지 않아 6 + 1 = 7행이다.",
      "difficulty": 3
    },
    {
      "id": "sq2-u02-c05-q5",
      "conceptId": "sq2-u02-c05",
      "type": "mc",
      "stem": "GROUP BY ROLLUP(A, B, C)가 만드는 그룹이 아닌 것은?",
      "choices": [
        "(A, B, C)",
        "(B, C)",
        "(A)",
        "()"
      ],
      "answer": 1,
      "explanation": "ROLLUP은 오른쪽 칼럼부터 하나씩 빼므로 (A, B, C), (A, B), (A), () 네 그룹을 만든다. 왼쪽 칼럼 A를 뺀 (B, C)는 만들어지지 않으며, 이런 조합까지 필요하면 CUBE를 쓴다.",
      "difficulty": 1
    },
    {
      "id": "sq2-u02-c05-q6",
      "conceptId": "sq2-u02-c05",
      "type": "mc",
      "stem": "다음 SQL의 결과에서 REGION이 '서울'이고 PRODUCT가 NULL인 행의 SUM(AMT) 값은?",
      "code": "[SALES]\nREGION  PRODUCT  AMT\n------  -------  ---\n서울    A        100\n서울    B        200\n서울    A         50\n부산    A        300\n부산    C        150\n대구    B        120\n대구    D         80\n\nSELECT REGION, PRODUCT, SUM(AMT)\nFROM SALES\nGROUP BY ROLLUP(REGION, PRODUCT);",
      "choices": [
        "150",
        "200",
        "1000",
        "350"
      ],
      "answer": 3,
      "explanation": "REGION이 '서울'이고 PRODUCT가 NULL인 행은 ROLLUP이 만든 서울 소계 행이다. 서울의 모든 판매 금액 100 + 200 + 50 = 350이 집계된다. 150은 (서울, A) 그룹, 1000은 전체 총계 값이다.",
      "difficulty": 2
    },
    {
      "id": "sq2-u02-c06-q1",
      "conceptId": "sq2-u02-c06",
      "type": "mc",
      "stem": "다음 SQL의 결과 행 수는?",
      "code": "[SALES]\nREGION  PRODUCT  AMT\n------  -------  ---\n서울    A        100\n서울    B        200\n서울    A         50\n부산    A        300\n부산    C        150\n대구    B        120\n대구    D         80\n\nSELECT REGION, PRODUCT, SUM(AMT)\nFROM SALES\nGROUP BY CUBE(REGION, PRODUCT);",
      "choices": [
        "10",
        "11",
        "14",
        "8"
      ],
      "answer": 2,
      "explanation": "CUBE(REGION, PRODUCT)는 (REGION, PRODUCT), (REGION), (PRODUCT), () 네 레벨을 만든다. (지역, 상품) 조합 6개, 지역 3개, 상품 4개, 총계 1개를 더해 6 + 3 + 4 + 1 = 14행이다. 10은 ROLLUP(REGION, PRODUCT)의 행 수이다.",
      "difficulty": 2
    },
    {
      "id": "sq2-u02-c06-q2",
      "conceptId": "sq2-u02-c06",
      "type": "mc",
      "stem": "다음 SQL의 결과 행 수는?",
      "code": "[SALES]\nREGION  PRODUCT  AMT\n------  -------  ---\n서울    A        100\n서울    B        200\n서울    A         50\n부산    A        300\n부산    C        150\n대구    B        120\n대구    D         80\n\nSELECT REGION, PRODUCT, SUM(AMT)\nFROM SALES\nGROUP BY GROUPING SETS(REGION, PRODUCT);",
      "choices": [
        "7",
        "8",
        "13",
        "14"
      ],
      "answer": 0,
      "explanation": "GROUPING SETS(REGION, PRODUCT)는 지역별 집계(3행)와 상품별 집계(4행)만 만들어 UNION ALL로 합친다. ()를 쓰지 않았으므로 총계 행은 없고 3 + 4 = 7행이다.",
      "difficulty": 2
    },
    {
      "id": "sq2-u02-c06-q3",
      "conceptId": "sq2-u02-c06",
      "type": "mc",
      "stem": "다음 SQL의 결과에서 GR = 1 이고 GP = 0 인 행은 몇 개인가?",
      "code": "[SALES]\nREGION  PRODUCT  AMT\n------  -------  ---\n서울    A        100\n서울    B        200\n서울    A         50\n부산    A        300\n부산    C        150\n대구    B        120\n대구    D         80\n\nSELECT REGION, PRODUCT, SUM(AMT),\n       GROUPING(REGION)  AS GR,\n       GROUPING(PRODUCT) AS GP\nFROM SALES\nGROUP BY CUBE(REGION, PRODUCT);",
      "choices": [
        "1",
        "3",
        "6",
        "4"
      ],
      "answer": 3,
      "explanation": "GROUPING(REGION) = 1은 지역이 집계되어 NULL로 표시된 행이고, GROUPING(PRODUCT) = 0은 상품 값이 살아 있는 행이다. 즉 상품별 소계 행이며 상품이 A, B, C, D의 4종류이므로 4행이다. GR = 0, GP = 1은 지역별 소계 3행, 둘 다 1은 총계 1행이다.",
      "difficulty": 3
    },
    {
      "id": "sq2-u02-c06-q4",
      "conceptId": "sq2-u02-c06",
      "type": "mc",
      "stem": "GROUP BY CUBE(A, B)와 같은 그룹을 만드는 것은?",
      "choices": [
        "GROUP BY GROUPING SETS((A, B), A, ())",
        "GROUP BY GROUPING SETS((A, B), A, B, ())",
        "GROUP BY GROUPING SETS(A, B)",
        "GROUP BY ROLLUP(B, A)"
      ],
      "answer": 1,
      "explanation": "CUBE(A, B)는 (A, B), (A), (B), () 네 그룹을 만들므로 GROUPING SETS((A, B), A, B, ())와 같다. GROUPING SETS((A, B), A, ())는 ROLLUP(A, B)와 같고, ROLLUP(B, A)는 (B, A), (B), ()만 만든다.",
      "difficulty": 2
    },
    {
      "id": "sq2-u02-c06-q5",
      "conceptId": "sq2-u02-c06",
      "type": "mc",
      "stem": "그룹 함수에 대한 설명으로 옳지 않은 것은?",
      "choices": [
        "GROUPING SETS(A, B)는 A별 집계와 B별 집계를 만들고 전체 총계는 만들지 않는다.",
        "GROUPING 함수는 소계·총계 행에서 집계되어 NULL로 표시된 칼럼에 대해 1을 반환한다.",
        "CUBE(A, B)와 CUBE(B, A)는 만들어지는 그룹 조합이 서로 다르다.",
        "ROLLUP(A, B)는 GROUPING SETS((A, B), A, ())와 같은 그룹을 만든다."
      ],
      "answer": 2,
      "explanation": "CUBE는 지정한 칼럼의 모든 조합을 만들기 때문에 인수 순서를 바꿔도 (A, B), (A), (B), ()라는 그룹 구성이 같다. 인수 순서에 따라 결과가 달라지는 것은 ROLLUP이다.",
      "difficulty": 1
    },
    {
      "id": "sq2-u02-c06-q6",
      "conceptId": "sq2-u02-c06",
      "type": "mc",
      "stem": "다음 SQL의 결과에 대한 설명으로 옳은 것은?",
      "code": "[SALES]\nREGION  PRODUCT  AMT\n------  -------  ---\n서울    A        100\n서울    B        200\n서울    A         50\n부산    A        300\n부산    C        150\n대구    B        120\n대구    D         80\n\nSELECT CASE GROUPING(PRODUCT) WHEN 1 THEN '상품계'\n            ELSE PRODUCT END AS 상품,\n       SUM(AMT) AS 합계\nFROM SALES\nGROUP BY GROUPING SETS(PRODUCT, ());",
      "choices": [
        "5행이며, 상품이 '상품계'인 행의 합계는 1000이다.",
        "4행이며, 총계 행은 나오지 않는다.",
        "5행이며, '상품계' 행의 합계는 450이다.",
        "8행이며, 상품이 '상품계'인 행이 4개 있다."
      ],
      "answer": 0,
      "explanation": "GROUPING SETS(PRODUCT, ())는 상품별 집계 4행(A 450, B 320, C 150, D 80)과 총계 1행을 만든다. 총계 행은 PRODUCT가 집계되어 GROUPING(PRODUCT) = 1이므로 '상품계'로 표시되고 합계는 1000이다. ()를 넣었기 때문에 총계가 생긴다.",
      "difficulty": 2
    },
    {
      "id": "sq2-u02-c07-q1",
      "conceptId": "sq2-u02-c07",
      "type": "mc",
      "stem": "다음 SQL의 결과에서 ENAME이 '한'인 행의 R1, R2 값은?",
      "code": "[EMP]\nEMPNO  ENAME  DEPTNO  SAL\n-----  -----  ------  ---\n1      김     10      500\n2      이     10      300\n3      박     10      300\n4      최     20      400\n5      정     20      400\n6      한     20      200\n7      강     30      300\n\nSELECT ENAME, SAL,\n       RANK()       OVER (ORDER BY SAL DESC) AS R1,\n       DENSE_RANK() OVER (ORDER BY SAL DESC) AS R2\nFROM EMP;",
      "choices": [
        "7, 4",
        "4, 4",
        "6, 4",
        "7, 5"
      ],
      "answer": 0,
      "explanation": "급여 내림차순은 500(김), 400(최, 정), 300(이, 박, 강), 200(한)이다. RANK는 동점자 수만큼 건너뛰어 1, 2, 2, 4, 4, 4, 7이므로 한은 7이고, DENSE_RANK는 건너뛰지 않아 1, 2, 2, 3, 3, 3, 4이므로 한은 4이다.",
      "difficulty": 2
    },
    {
      "id": "sq2-u02-c07-q2",
      "conceptId": "sq2-u02-c07",
      "type": "mc",
      "stem": "다음 SQL의 결과에서 RNK가 1인 사원을 모두 고른 것은?",
      "code": "[EMP]\nEMPNO  ENAME  DEPTNO  SAL\n-----  -----  ------  ---\n1      김     10      500\n2      이     10      300\n3      박     10      300\n4      최     20      400\n5      정     20      400\n6      한     20      200\n7      강     30      300\n\nSELECT ENAME, DEPTNO, SAL,\n       RANK() OVER (PARTITION BY DEPTNO\n                    ORDER BY SAL DESC) AS RNK\nFROM EMP;",
      "choices": [
        "김",
        "김, 최, 강",
        "김, 최, 정, 강",
        "김, 최"
      ],
      "answer": 2,
      "explanation": "PARTITION BY DEPTNO로 부서마다 따로 순위를 매긴다. 10번은 김(500)이 1위, 20번은 최와 정이 400으로 공동 1위, 30번은 강 혼자라 1위이다. 따라서 RNK = 1인 사원은 김, 최, 정, 강이다.",
      "difficulty": 2
    },
    {
      "id": "sq2-u02-c07-q3",
      "conceptId": "sq2-u02-c07",
      "type": "mc",
      "stem": "다음 두 SQL의 결과로 옳은 것은?",
      "code": "[EMP]\nEMPNO  ENAME  DEPTNO  SAL\n-----  -----  ------  ---\n1      김     10      500\n2      이     10      300\n3      박     10      300\n4      최     20      400\n5      정     20      400\n6      한     20      200\n7      강     30      300\n\n(가) SELECT COUNT(*)\n     FROM (SELECT DENSE_RANK() OVER (ORDER BY SAL DESC) AS DR\n           FROM EMP)\n     WHERE DR <= 3;\n\n(나) SELECT COUNT(*)\n     FROM (SELECT RANK() OVER (ORDER BY SAL DESC) AS RK\n           FROM EMP)\n     WHERE RK <= 3;",
      "choices": [
        "(가) 3, (나) 3",
        "(가) 6, (나) 3",
        "(가) 6, (나) 6",
        "(가) 3, (나) 6"
      ],
      "answer": 1,
      "explanation": "(가) DENSE_RANK는 500이 1, 400이 2, 300이 3이므로 DR <= 3은 김, 최, 정, 이, 박, 강의 6명이다. (나) RANK는 500이 1, 400이 2, 300이 4이므로 RK <= 3은 김, 최, 정의 3명이다.",
      "difficulty": 2
    },
    {
      "id": "sq2-u02-c07-q4",
      "conceptId": "sq2-u02-c07",
      "type": "mc",
      "stem": "Oracle에서 실행할 때 오류가 발생하는 SQL은?",
      "choices": [
        "SELECT ENAME, RANK() OVER (ORDER BY SAL DESC) AS RNK FROM EMP;",
        "SELECT ENAME, SAL FROM EMP ORDER BY RANK() OVER (ORDER BY SAL DESC);",
        "SELECT * FROM (SELECT ENAME, RANK() OVER (ORDER BY SAL DESC) AS RNK FROM EMP) WHERE RNK <= 2;",
        "SELECT ENAME FROM EMP WHERE RANK() OVER (ORDER BY SAL DESC) <= 2;"
      ],
      "answer": 3,
      "explanation": "윈도우 함수는 WHERE 절 처리가 끝난 뒤에 계산되므로 SELECT 절과 ORDER BY 절에만 쓸 수 있고 WHERE 절에는 쓸 수 없다. 순위로 거르려면 인라인 뷰에서 순위를 구한 뒤 바깥 WHERE 절에서 거르는 방식을 써야 한다.",
      "difficulty": 2
    },
    {
      "id": "sq2-u02-c07-q5",
      "conceptId": "sq2-u02-c07",
      "type": "mc",
      "stem": "다음 SQL의 결과에서 ENAME이 '강'인 행의 R1, R2, R3 값은?",
      "code": "[EMP]\nEMPNO  ENAME  DEPTNO  SAL\n-----  -----  ------  ---\n1      김     10      500\n2      이     10      300\n3      박     10      300\n4      최     20      400\n5      정     20      400\n6      한     20      200\n7      강     30      300\n\nSELECT ENAME,\n       RANK()       OVER (ORDER BY SAL DESC)        AS R1,\n       DENSE_RANK() OVER (ORDER BY SAL DESC)        AS R2,\n       ROW_NUMBER() OVER (ORDER BY SAL DESC, EMPNO) AS R3\nFROM EMP;",
      "choices": [
        "4, 4, 6",
        "4, 3, 6",
        "4, 3, 4",
        "6, 3, 6"
      ],
      "answer": 1,
      "explanation": "급여 내림차순에서 300은 500(1명), 400(2명) 다음이므로 RANK는 4, DENSE_RANK는 3이다. ROW_NUMBER는 SAL DESC, EMPNO 순서로 김, 최, 정, 이, 박, 강, 한이 되어(같은 급여끼리는 EMPNO가 작은 사원이 앞) 강은 6번째이다.",
      "difficulty": 3
    },
    {
      "id": "sq2-u02-c07-q6",
      "conceptId": "sq2-u02-c07",
      "type": "mc",
      "stem": "윈도우 함수에 대한 설명으로 옳지 않은 것은?",
      "choices": [
        "PARTITION BY를 생략하면 전체 결과 집합이 하나의 파티션이 된다.",
        "RANK 함수는 같은 값에 같은 순위를 부여하고 다음 순위를 동점자 수만큼 건너뛴다.",
        "윈도우 함수를 사용하면 GROUP BY처럼 결과 행 수가 그룹 수만큼 줄어든다.",
        "ROW_NUMBER 함수는 값이 같아도 서로 다른 순번을 부여한다."
      ],
      "answer": 2,
      "explanation": "윈도우 함수는 원래 행을 그대로 두고 각 행에 계산 결과를 붙이므로 결과 행 수가 줄지 않는다. 행을 그룹마다 하나로 줄이는 것은 GROUP BY의 동작이다.",
      "difficulty": 1
    },
    {
      "id": "sq2-u02-c08-q1",
      "conceptId": "sq2-u02-c08",
      "type": "mc",
      "stem": "다음 SQL의 결과에서 ID가 3인 행의 CUM 값은?",
      "code": "[T]\nID  SAL\n--  ---\n1   100\n2   200\n3   200\n4   300\n5   500\n\nSELECT ID, SAL,\n       SUM(SAL) OVER (ORDER BY SAL) AS CUM\nFROM T;",
      "choices": [
        "200",
        "300",
        "500",
        "1300"
      ],
      "answer": 2,
      "explanation": "OVER 안에 ORDER BY만 있으므로 기본 프레임 RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW가 적용된다. RANGE의 현재 행은 SAL이 같은 행(ID 2, 3)을 모두 포함하므로 ID 3의 CUM은 100 + 200 + 200 = 500이다. ROWS 기준으로 생각해 300이라고 답하면 틀린다.",
      "difficulty": 2
    },
    {
      "id": "sq2-u02-c08-q2",
      "conceptId": "sq2-u02-c08",
      "type": "mc",
      "stem": "다음 SQL의 결과에서 ID가 1인 행과 4인 행의 MV 값은?",
      "code": "[T]\nID  SAL\n--  ---\n1   100\n2   200\n3   200\n4   300\n5   500\n\nSELECT ID, SAL,\n       SUM(SAL) OVER (ORDER BY ID\n                      ROWS BETWEEN 1 PRECEDING\n                               AND 1 FOLLOWING) AS MV\nFROM T;",
      "choices": [
        "300, 1000",
        "100, 1000",
        "300, 800",
        "100, 500"
      ],
      "answer": 0,
      "explanation": "ROWS BETWEEN 1 PRECEDING AND 1 FOLLOWING은 ID 순서로 앞 1행, 현재 행, 뒤 1행을 더한다. ID 1은 앞 행이 없어 100 + 200 = 300이고, ID 4는 ID 3, 4, 5의 200 + 300 + 500 = 1000이다.",
      "difficulty": 2
    },
    {
      "id": "sq2-u02-c08-q3",
      "conceptId": "sq2-u02-c08",
      "type": "mc",
      "stem": "다음 SQL의 결과에서 ID가 2인 행과 5인 행의 CNT 값은?",
      "code": "[T]\nID  SAL\n--  ---\n1   100\n2   200\n3   200\n4   300\n5   500\n\nSELECT ID, SAL,\n       COUNT(*) OVER (ORDER BY SAL\n                      RANGE BETWEEN 100 PRECEDING\n                                AND 100 FOLLOWING) AS CNT\nFROM T;",
      "choices": [
        "3, 1",
        "3, 2",
        "4, 2",
        "4, 1"
      ],
      "answer": 3,
      "explanation": "RANGE는 SAL 값 기준 범위이다. ID 2(SAL 200)는 SAL이 100~300인 행 100, 200, 200, 300의 4행을 센다. ID 5(SAL 500)는 400~600 범위에 자기 자신뿐이라 1이다.",
      "difficulty": 3
    },
    {
      "id": "sq2-u02-c08-q4",
      "conceptId": "sq2-u02-c08",
      "type": "mc",
      "stem": "다음 SQL의 결과에서 ENAME이 '최'인 행의 A, B 값은?",
      "code": "[EMP]\nENAME  DEPTNO  SAL\n-----  ------  ---\n김     10      500\n이     10      300\n박     20      400\n최     20      200\n정     20      100\n\nSELECT ENAME,\n       SUM(SAL) OVER (PARTITION BY DEPTNO) AS A,\n       SUM(SAL) OVER (PARTITION BY DEPTNO\n                      ORDER BY SAL)        AS B\nFROM EMP;",
      "choices": [
        "700, 700",
        "700, 300",
        "1500, 300",
        "300, 300"
      ],
      "answer": 1,
      "explanation": "A는 ORDER BY가 없으므로 20번 부서 전체 합계 400 + 200 + 100 = 700이다. B는 20번 부서 안에서 SAL 오름차순 누적 합계로 정(100), 최(200) 순이므로 최의 값은 100 + 200 = 300이다. 1500은 전체 사원의 합계이다.",
      "difficulty": 2
    },
    {
      "id": "sq2-u02-c08-q5",
      "conceptId": "sq2-u02-c08",
      "type": "mc",
      "stem": "윈도우 프레임에 대한 설명으로 옳지 않은 것은?",
      "choices": [
        "UNBOUNDED FOLLOWING은 윈도우의 시작점으로도 사용할 수 있다.",
        "ROWS는 물리적인 행 단위로, RANGE는 ORDER BY 값 기준의 논리적 범위로 윈도우를 지정한다.",
        "ROWS 2 PRECEDING처럼 BETWEEN 없이 쓰면 2행 앞부터 현재 행까지가 범위가 된다.",
        "OVER 절에 ORDER BY 없이 윈도우 프레임(ROWS, RANGE)만 지정할 수는 없다."
      ],
      "answer": 0,
      "explanation": "UNBOUNDED FOLLOWING은 파티션의 마지막 행을 뜻하는 끝점 지정이며 시작점으로 쓸 수 없다. 반대로 UNBOUNDED PRECEDING은 시작점으로만 쓴다. BETWEEN 없이 하나만 쓰면 그것이 시작점이고 끝점은 CURRENT ROW이다.",
      "difficulty": 2
    },
    {
      "id": "sq2-u02-c08-q6",
      "conceptId": "sq2-u02-c08",
      "type": "mc",
      "stem": "SAL에 같은 값이 여러 개 있는 테이블에서 SUM(SAL) OVER (ORDER BY SAL)과 항상 같은 결과를 내는 것은?",
      "choices": [
        "SUM(SAL) OVER (ORDER BY SAL ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW)",
        "SUM(SAL) OVER (ORDER BY SAL ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING)",
        "SUM(SAL) OVER (ORDER BY SAL RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW)",
        "SUM(SAL) OVER (ORDER BY SAL RANGE BETWEEN CURRENT ROW AND UNBOUNDED FOLLOWING)"
      ],
      "answer": 2,
      "explanation": "ORDER BY만 있고 프레임을 생략하면 기본 프레임 RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW가 적용된다. ROWS로 바꾸면 같은 SAL 값을 가진 행들이 서로 다른 누적값을 받게 되어 결과가 달라진다. UNBOUNDED FOLLOWING까지 넓히면 전체 합계가 된다.",
      "difficulty": 2
    },
    {
      "id": "sq2-u02-c09-q1",
      "conceptId": "sq2-u02-c09",
      "type": "mc",
      "stem": "다음 SQL의 결과에서 MON이 2인 행과 4인 행의 P2 값은?",
      "code": "[MONTHLY_SALES]\nMON  AMT\n---  ---\n1    100\n2    150\n3    120\n4    200\n5    180\n\nSELECT MON, AMT,\n       LAG(AMT, 2, 0) OVER (ORDER BY MON) AS P2\nFROM MONTHLY_SALES;",
      "choices": [
        "NULL, 150",
        "0, 150",
        "0, 120",
        "100, 150"
      ],
      "answer": 1,
      "explanation": "LAG(AMT, 2, 0)은 2행 앞의 AMT를 가져오고, 2행 앞이 없으면 default 0을 돌려준다. MON 2는 2행 앞이 없으므로 0, MON 4는 2행 앞인 MON 2의 150이다. default를 생략했다면 MON 2는 NULL이 된다.",
      "difficulty": 2
    },
    {
      "id": "sq2-u02-c09-q2",
      "conceptId": "sq2-u02-c09",
      "type": "mc",
      "stem": "다음 SQL의 결과에서 EMPNO가 2인 행과 3인 행의 NX 값은?",
      "code": "[EMP]\nEMPNO  DEPTNO  SAL\n-----  ------  ---\n1      10      250\n2      10      450\n3      10      350\n4      20      300\n5      20      100\n\nSELECT EMPNO, DEPTNO, SAL,\n       LEAD(SAL) OVER (PARTITION BY DEPTNO\n                       ORDER BY SAL) AS NX\nFROM EMP;",
      "choices": [
        "350, 450",
        "0, 450",
        "NULL, 350",
        "NULL, 450"
      ],
      "answer": 3,
      "explanation": "10번 부서를 SAL 오름차순으로 정렬하면 EMPNO 1(250), 3(350), 2(450) 순이다. EMPNO 2는 파티션의 마지막 행이라 다음 행이 없고 default를 생략했으므로 NULL이며, PARTITION BY 때문에 20번 부서로 넘어가지 않는다. EMPNO 3의 다음 행은 EMPNO 2이므로 450이다.",
      "difficulty": 2
    },
    {
      "id": "sq2-u02-c09-q3",
      "conceptId": "sq2-u02-c09",
      "type": "mc",
      "stem": "다음 SQL의 결과에서 EMPNO가 3인 행의 LV1, LV2 값은?",
      "code": "[EMP]\nEMPNO  DEPTNO  SAL\n-----  ------  ---\n1      10      250\n2      10      450\n3      10      350\n4      20      300\n5      20      100\n\nSELECT EMPNO, SAL,\n  LAST_VALUE(SAL) OVER (PARTITION BY DEPTNO\n                        ORDER BY SAL) AS LV1,\n  LAST_VALUE(SAL) OVER (PARTITION BY DEPTNO\n                        ORDER BY SAL\n       ROWS BETWEEN UNBOUNDED PRECEDING\n                AND UNBOUNDED FOLLOWING) AS LV2\nFROM EMP;",
      "choices": [
        "350, 450",
        "450, 450",
        "350, 350",
        "250, 450"
      ],
      "answer": 0,
      "explanation": "LV1은 ORDER BY만 있어 기본 프레임(파티션 첫 행부터 현재 행까지)이 적용되므로 프레임의 마지막 행인 현재 행 값 350을 돌려준다. LV2는 프레임을 파티션 끝까지 넓혔으므로 10번 부서를 SAL 순으로 정렬했을 때 마지막 값인 450이다.",
      "difficulty": 3
    },
    {
      "id": "sq2-u02-c09-q4",
      "conceptId": "sq2-u02-c09",
      "type": "mc",
      "stem": "다음 SQL의 결과에서 EMPNO가 1인 행과 4인 행의 TOP_SAL 값은?",
      "code": "[EMP]\nEMPNO  DEPTNO  SAL\n-----  ------  ---\n1      10      250\n2      10      450\n3      10      350\n4      20      300\n5      20      100\n\nSELECT EMPNO, DEPTNO, SAL,\n       FIRST_VALUE(SAL) OVER (PARTITION BY DEPTNO\n                              ORDER BY SAL DESC) AS TOP_SAL\nFROM EMP;",
      "choices": [
        "250, 100",
        "450, 100",
        "450, 300",
        "250, 300"
      ],
      "answer": 2,
      "explanation": "FIRST_VALUE는 프레임의 첫 행 값을 돌려주며, 부서마다 SAL 내림차순으로 정렬했으므로 첫 행은 부서 최고 급여이다. 10번 부서는 450, 20번 부서는 300이므로 EMPNO 1은 450, EMPNO 4는 300이다.",
      "difficulty": 2
    },
    {
      "id": "sq2-u02-c09-q5",
      "conceptId": "sq2-u02-c09",
      "type": "mc",
      "stem": "다음 SQL의 결과에서 MON이 1인 행과 3인 행의 DIFF 값은?",
      "code": "[MONTHLY_SALES]\nMON  AMT\n---  ---\n1    100\n2    150\n3    120\n4    200\n5    180\n\nSELECT MON, AMT,\n       AMT - LAG(AMT) OVER (ORDER BY MON) AS DIFF\nFROM MONTHLY_SALES;",
      "choices": [
        "0, -30",
        "NULL, -30",
        "NULL, 30",
        "100, -30"
      ],
      "answer": 1,
      "explanation": "MON 1은 이전 행이 없어 LAG(AMT)가 NULL이고, 100 − NULL도 NULL이다. MON 3은 120 − 150(MON 2의 AMT) = −30이다. default를 0으로 지정하지 않았으므로 MON 1이 0이나 100이 되지 않는다.",
      "difficulty": 2
    },
    {
      "id": "sq2-u02-c09-q6",
      "conceptId": "sq2-u02-c09",
      "type": "mc",
      "stem": "행 순서 함수에 대한 설명으로 옳지 않은 것은?",
      "choices": [
        "LAG 함수의 offset을 생략하면 바로 이전 행(1행 앞)의 값을 가져온다.",
        "LEAD 함수의 default를 생략하면 가리키는 행이 범위를 벗어날 때 NULL을 반환한다.",
        "OVER 절에 ORDER BY를 지정한 LAST_VALUE로 파티션의 마지막 값을 구하려면 프레임의 끝을 UNBOUNDED FOLLOWING으로 넓혀야 한다.",
        "LAG는 현재 행보다 뒤에 있는 행의 값을, LEAD는 앞에 있는 행의 값을 가져온다."
      ],
      "answer": 3,
      "explanation": "LAG는 현재 행보다 앞(이전)에 있는 행의 값을, LEAD는 뒤(다음)에 있는 행의 값을 가져온다. 설명이 반대로 되어 있다. offset의 기본값은 1, default의 기본값은 NULL이다.",
      "difficulty": 1
    },
    {
      "id": "sq2-u02-c10-q1",
      "conceptId": "sq2-u02-c10",
      "type": "mc",
      "stem": "다음 SQL의 결과에서 NAME이 '라'인 행의 PR 값은?",
      "code": "[SCORE]\nNAME  PT\n----  ---\n가    60\n나    70\n다    70\n라    80\n마    90\n바    100\n\nSELECT NAME, PT,\n       PERCENT_RANK() OVER (ORDER BY PT) AS PR\nFROM SCORE;",
      "choices": [
        "0.5",
        "0.8",
        "0.6",
        "약 0.67"
      ],
      "answer": 2,
      "explanation": "PT 오름차순 RANK는 가 1, 나·다 2, 라 4, 마 5, 바 6이다. PERCENT_RANK = (4 − 1) / (6 − 1) = 3/5 = 0.6이다. 0.5는 행 수 6으로 나눈 잘못된 계산이고, 약 0.67(4/6)은 라의 CUME_DIST 값이다.",
      "difficulty": 2
    },
    {
      "id": "sq2-u02-c10-q2",
      "conceptId": "sq2-u02-c10",
      "type": "mc",
      "stem": "다음 SQL의 결과에서 NAME이 '나'인 행의 CD 값은?",
      "code": "[SCORE]\nNAME  PT\n----  ---\n가    60\n나    70\n다    70\n라    80\n마    90\n바    100\n\nSELECT NAME, PT,\n       CUME_DIST() OVER (ORDER BY PT) AS CD\nFROM SCORE;",
      "choices": [
        "0.5",
        "약 0.33",
        "0.2",
        "약 0.17"
      ],
      "answer": 0,
      "explanation": "CUME_DIST는 현재 값 이하인 행 수를 전체 행 수로 나눈다. 나의 PT 70 이하인 행은 가(60), 나(70), 다(70)의 3행이므로 3/6 = 0.5이다. 동점인 다를 빼고 2/6(약 0.33)으로 계산하면 틀리며, 0.2는 나의 PERCENT_RANK 값이다.",
      "difficulty": 2
    },
    {
      "id": "sq2-u02-c10-q3",
      "conceptId": "sq2-u02-c10",
      "type": "mc",
      "stem": "ID가 1부터 10까지인 10개 행이 있는 테이블 T에 다음 SQL을 실행했다. ID가 3인 행과 8인 행의 GRP 값은?",
      "code": "SELECT ID,\n       NTILE(4) OVER (ORDER BY ID) AS GRP\nFROM T;",
      "choices": [
        "2, 4",
        "1, 4",
        "2, 3",
        "1, 3"
      ],
      "answer": 3,
      "explanation": "10행을 4개 그룹으로 나누면 10 = 4 × 2 + 2이므로 나머지 2행이 1번, 2번 그룹에 하나씩 더 배정되어 그룹 크기는 3, 3, 2, 2이다. 1번 그룹은 ID 1~3, 2번은 4~6, 3번은 7~8, 4번은 9~10이므로 ID 3은 1, ID 8은 3이다. 나머지를 뒤 그룹에 준다고 착각하면 2, 4가 된다.",
      "difficulty": 3
    },
    {
      "id": "sq2-u02-c10-q4",
      "conceptId": "sq2-u02-c10",
      "type": "mc",
      "stem": "다음 SQL(Oracle)의 결과에서 ENAME이 '이'인 행과 '정'인 행의 RR 값은?",
      "code": "[EMP]\nENAME  DEPTNO  SAL\n-----  ------  ---\n김     10      100\n이     10      300\n박     20      200\n최     20      200\n정     20      400\n\nSELECT ENAME, DEPTNO, SAL,\n       RATIO_TO_REPORT(SAL)\n         OVER (PARTITION BY DEPTNO) AS RR\nFROM EMP;",
      "choices": [
        "0.25, 약 0.33",
        "0.75, 0.5",
        "0.75, 약 0.33",
        "0.25, 0.5"
      ],
      "answer": 1,
      "explanation": "PARTITION BY DEPTNO이므로 각 부서 합계에 대한 비율이다. 10번 부서 합계는 100 + 300 = 400이라 이는 300/400 = 0.75, 20번 부서 합계는 200 + 200 + 400 = 800이라 정은 400/800 = 0.5이다. 0.25와 약 0.33은 전체 합계 1200으로 나눈 값이다.",
      "difficulty": 2
    },
    {
      "id": "sq2-u02-c10-q5",
      "conceptId": "sq2-u02-c10",
      "type": "mc",
      "stem": "비율 함수에 대한 설명으로 옳지 않은 것은?",
      "choices": [
        "CUME_DIST는 파티션의 첫 번째 행에서 항상 0을 반환한다.",
        "PERCENT_RANK는 파티션의 첫 번째 행에서 0을 반환한다.",
        "8개 행을 NTILE(3)으로 나누면 그룹 크기는 3, 3, 2가 된다.",
        "RATIO_TO_REPORT(SAL) OVER ()는 각 SAL을 전체 SAL 합계로 나눈 값이다."
      ],
      "answer": 0,
      "explanation": "CUME_DIST는 현재 값 이하인 행 수(자기 자신 포함)를 전체 행 수로 나누므로 첫 행도 최소 1/N이 되어 0이 될 수 없다. 첫 행이 0인 것은 PERCENT_RANK이다. 8행을 3개 그룹으로 나누면 나머지 2행이 1, 2번 그룹에 배정되어 3, 3, 2가 된다.",
      "difficulty": 2
    },
    {
      "id": "sq2-u02-c11-q1",
      "conceptId": "sq2-u02-c11",
      "type": "mc",
      "stem": "다음 EMP 테이블에서 급여 상위 3명(김, 이, 박)을 항상 반환한다고 보장되는 Oracle SQL은?",
      "code": "[EMP]\nENAME  SAL\n-----  ---\n김     500\n이     400\n박     400\n최     300\n정     300\n한     200\n",
      "choices": [
        "SELECT ENAME, SAL FROM EMP WHERE ROWNUM <= 3 ORDER BY SAL DESC;",
        "SELECT ENAME, SAL FROM (SELECT ENAME, SAL FROM EMP ORDER BY SAL DESC) WHERE ROWNUM <= 3;",
        "SELECT ENAME, SAL FROM EMP WHERE ROWNUM <= 3;",
        "SELECT ENAME, SAL FROM (SELECT ENAME, SAL FROM EMP ORDER BY SAL DESC) WHERE ROWNUM > 3;"
      ],
      "answer": 1,
      "explanation": "ROWNUM은 같은 쿼리의 ORDER BY보다 먼저 부여되므로, 인라인 뷰에서 먼저 정렬한 뒤 바깥 쿼리에서 ROWNUM <= 3으로 잘라야 상위 3명이 보장된다. 같은 쿼리에 ORDER BY를 쓰면 임의의 3행을 뽑은 뒤 정렬할 뿐이고, ROWNUM > 3은 항상 0행이다.",
      "difficulty": 2
    },
    {
      "id": "sq2-u02-c11-q2",
      "conceptId": "sq2-u02-c11",
      "type": "mc",
      "stem": "다음 Oracle SQL의 결과로 옳은 것은?",
      "code": "[EMP]\nENAME  SAL\n-----  ---\n김     500\n이     400\n박     400\n최     300\n정     300\n한     200\n\nSELECT ENAME\nFROM (SELECT ENAME, SAL FROM EMP ORDER BY SAL DESC)\nWHERE ROWNUM = 2;",
      "choices": [
        "결과 없음(0행)",
        "이 또는 박 중 1행",
        "김, 이 2행",
        "오류 발생"
      ],
      "answer": 0,
      "explanation": "ROWNUM은 선택되는 행에 1부터 차례로 붙는다. 첫 행이 ROWNUM 1을 받아 ROWNUM = 2를 만족하지 못하고 버려지면 다음 행이 다시 1을 받으므로 어떤 행도 2를 받지 못한다. 문법 오류는 아니며 결과가 0행이다. 2위를 구하려면 ROWNUM에 ALIAS를 붙인 인라인 뷰를 한 번 더 감싸야 한다.",
      "difficulty": 2
    },
    {
      "id": "sq2-u02-c11-q3",
      "conceptId": "sq2-u02-c11",
      "type": "mc",
      "stem": "다음 SQL Server SQL의 결과 행 수는?",
      "code": "[EMP]\nENAME  SAL\n-----  ---\n김     500\n이     400\n박     400\n최     300\n정     300\n한     200\n\nSELECT TOP (4) WITH TIES ENAME, SAL\nFROM EMP\nORDER BY SAL DESC;",
      "choices": [
        "4행",
        "3행",
        "6행",
        "5행"
      ],
      "answer": 3,
      "explanation": "SAL 내림차순으로 김(500), 이·박(400), 최·정(300), 한(200)이다. 앞의 4행은 김, 이, 박과 300인 1명인데, WITH TIES이므로 4번째 행의 SAL 300과 같은 나머지 1명도 포함되어 5행이다.",
      "difficulty": 2
    },
    {
      "id": "sq2-u02-c11-q4",
      "conceptId": "sq2-u02-c11",
      "type": "mc",
      "stem": "다음 Oracle SQL의 결과로 옳은 것은?",
      "code": "[EMP]\nENAME  SAL\n-----  ---\n김     500\n이     400\n박     400\n최     300\n정     300\n한     200\n\nSELECT ENAME, SAL\nFROM EMP\nORDER BY SAL DESC\nOFFSET 1 ROWS FETCH NEXT 2 ROWS ONLY;",
      "choices": [
        "김, 이",
        "최, 정",
        "이, 박",
        "김, 이, 박"
      ],
      "answer": 2,
      "explanation": "ORDER BY로 정렬한 뒤 OFFSET 1 ROWS로 첫 행(김)을 건너뛰고, FETCH NEXT 2 ROWS ONLY로 그다음 2행을 가져온다. 2, 3번째 행은 SAL 400인 이와 박이다. ONLY이므로 동점 행을 더 가져오지 않는다.",
      "difficulty": 2
    },
    {
      "id": "sq2-u02-c11-q5",
      "conceptId": "sq2-u02-c11",
      "type": "mc",
      "stem": "다음 두 Oracle SQL의 결과 행 수로 옳은 것은?",
      "code": "[EMP]\nENAME  SAL\n-----  ---\n김     500\n이     400\n박     400\n최     300\n정     300\n한     200\n\n(가) SELECT ENAME, SAL FROM EMP\n     ORDER BY SAL DESC\n     FETCH FIRST 2 ROWS ONLY;\n\n(나) SELECT ENAME, SAL FROM EMP\n     ORDER BY SAL DESC\n     FETCH FIRST 2 ROWS WITH TIES;",
      "choices": [
        "(가) 2행, (나) 2행",
        "(가) 2행, (나) 3행",
        "(가) 3행, (나) 3행",
        "(가) 2행, (나) 5행"
      ],
      "answer": 1,
      "explanation": "(가) ONLY는 정확히 2행(김과, 이·박 중 1명)만 돌려준다. (나) WITH TIES는 2번째 행의 SAL 400과 같은 행을 더 돌려주므로 김, 이, 박의 3행이다. WITH TIES는 마지막 행과 같은 값만 추가하므로 300인 행까지 늘어나지 않는다.",
      "difficulty": 2
    },
    {
      "id": "sq2-u02-c11-q6",
      "conceptId": "sq2-u02-c11",
      "type": "mc",
      "stem": "Top N 쿼리에 대한 설명으로 옳지 않은 것은?",
      "choices": [
        "ROWNUM은 ORDER BY 절이 수행된 뒤에 부여되므로 같은 쿼리의 ORDER BY와 함께 쓰면 정렬된 상위 N개를 얻을 수 있다.",
        "SQL Server의 TOP (n) WITH TIES는 ORDER BY 절과 함께 사용해야 한다.",
        "Oracle의 FETCH FIRST n ROWS ONLY에서 FIRST 대신 NEXT, ROWS 대신 ROW를 써도 의미가 같다.",
        "WHERE ROWNUM > 1 조건을 쓰면 결과는 항상 0행이다."
      ],
      "answer": 0,
      "explanation": "ROWNUM은 행이 선택될 때 부여되고 같은 쿼리의 ORDER BY는 그 뒤에 수행되므로, 같은 쿼리에서 ROWNUM과 ORDER BY를 함께 쓰면 임의로 뽑힌 N개 행을 정렬할 뿐이다. 정렬된 상위 N개는 인라인 뷰에서 정렬한 뒤 바깥에서 ROWNUM으로 걸러야 얻는다.",
      "difficulty": 1
    }
  ]
}
);
