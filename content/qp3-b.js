window.BB_CONTENT.push(
{
 "file": "qp3-b",
 "concepts": [
  {
   "id": "qp3-u03-c05",
   "summary": "사용자가 값을 넣을 수도, 안 넣을 수도 있는 조건을 옵션 조건이라고 한다. OR, LIKE, NVL·DECODE, UNION ALL, 동적 SQL의 장단점과 결과가 틀려지는 경우를 구분하고, 선분 이력 조회에서 읽는 양을 줄이는 방법을 다룬다.",
   "body": "## 옵션 조건이란\n조회 화면의 검색 조건에는 값을 넣어도 되고 비워도 되는 항목이 많다. 이런 조건을 **옵션 조건**이라고 한다. SQL 하나로 모든 경우를 처리하려 하면 인덱스를 못 쓰거나 결과가 틀릴 수 있다. 아래에서 `:id` 를 비우면 NULL이 들어간다고 본다.\n\n| 방법 | 조건 모양 | 인덱스 액세스 | 주의점 |\n|---|---|---|---|\n| OR | `(:id is null or 고객ID = :id)` | 어렵다. 보통 필터로 처리된다 | 결과는 정확하다 |\n| LIKE | `고객ID like :id \\|\\| '%'` | 가능. 비우면 전체 범위를 읽는다 | NULL 행이 빠진다. 앞자리만 같은 값도 나온다 |\n| NVL·DECODE | `고객ID = nvl(:id, 고객ID)` | 값을 넣으면 가능 | NULL 허용 칼럼은 결과가 틀린다 |\n| UNION ALL | 값이 있을 때와 없을 때를 나눈다 | 가지마다 최적으로 가능 | SQL이 길어진다 |\n| 동적 SQL | 입력된 조건만 붙인다 | 가능 | 바인드 변수를 써야 한다. SQL 종류가 늘어난다 |\n\n## NULL 허용 칼럼에서 틀리는 이유\n`:id` 가 NULL이면 `고객ID = nvl(:id, 고객ID)` 는 `고객ID = 고객ID` 가 된다. 고객ID가 NULL인 행은 `NULL = NULL` 이 참이 아니므로 결과에서 빠진다. LIKE도 `NULL like '%'` 가 참이 아니어서 똑같이 빠진다. OR 방식과 UNION ALL 방식은 빠뜨리지 않는다.\n\nDECODE는 모양에 따라 다르다. `고객ID = decode(:id, null, 고객ID, :id)` 는 NVL과 똑같이 NULL 행이 빠진다. `decode(:id, null, 1, 고객ID, 1, 0) = 1` 은 `:id` 가 NULL이면 칼럼을 비교하지 않고 1을 돌려주므로 모든 행이 나온다. 대신 칼럼이 함수 안에 들어가 인덱스 액세스 조건이 되지 못한다.\n\n## NVL·DECODE 조건의 실행계획\n옵티마이저는 NVL·DECODE 옵션 조건을 두 갈래로 나눌 수 있다(OR-Expansion). FILTER가 바인드 값을 먼저 확인하므로 **실제로는 한쪽만 실행된다**.\n\n```\nCONCATENATION                       (12.2부터는 UNION-ALL)\n  FILTER                            :id IS NULL\n    TABLE ACCESS FULL 고객\n  FILTER                            :id IS NOT NULL\n    TABLE ACCESS BY INDEX ROWID 고객\n      INDEX RANGE SCAN 고객_X1       고객ID = :id\n```\n\nNVL 조건이 여러 개면 보통 한 칼럼만 분기되고 나머지는 필터로 남는다. 그래서 변별력이 좋은 조건이 여럿이면 UNION ALL로 직접 나누거나 동적 SQL을 쓴다.\n\n```\nselect * from 고객 where :id is null\nunion all\nselect * from 고객 where :id is not null and 고객ID = :id\n```\n\n## 선분 이력 조회\n시작일자와 종료일자를 함께 저장하는 이력을 선분 이력이라고 한다. `:dt between 시작일자 and 종료일자` 는 `시작일자 <= :dt and 종료일자 >= :dt` 와 같다. 범위 조건이 둘이라 앞쪽 하나만 스캔 범위를 줄인다.\n\n| 인덱스 | 최근 시점 조회 | 오래된 시점 조회 |\n|---|---|---|\n| [고객번호, 시작일자, 종료일자] | 비효율 (거의 다 읽는다) | 효율적 |\n| [고객번호, 종료일자, 시작일자] | 효율적 | 비효율 (거의 다 읽는다) |\n\n선분이 서로 겹치지 않으면 답은 한 건이다. 시작일자가 앞선 인덱스를 `index_desc` 로 거꾸로 읽고 `rownum <= 1` 을 더하면, 조건에 맞는 첫 건에서 멈춘다.\n\n> NULL 허용 칼럼에는 `칼럼 = nvl(...)`, `칼럼 = decode(...)`, LIKE 모양의 옵션 조건을 쓰지 않는다.",
   "keyPoints": [
    "OR 방식 옵션 조건은 결과는 정확하지만 보통 인덱스 액세스 조건으로 쓰이지 못한다.",
    "NVL·DECODE·LIKE 방식은 NULL 허용 칼럼에서 값을 비우면 NULL 행이 결과에서 빠진다.",
    "NVL·DECODE 조건은 OR-Expansion으로 두 갈래가 되고, FILTER 때문에 실제로는 한 갈래만 실행된다.",
    "UNION ALL 분기는 :v IS NULL과 :v IS NOT NULL로 나누어 갈래마다 알맞은 실행계획을 쓴다.",
    "선분 이력은 최근 시점을 주로 조회하면 [고객번호, 종료일자, 시작일자] 순서가 유리하다.",
    "선분이 겹치지 않으면 index_desc 힌트와 rownum <= 1로 한 건에서 멈출 수 있다."
   ],
   "sources": [
    {
     "title": "Connor McDonald - NVL vs COALESCE (NVL 조건의 분기 실행계획)",
     "url": "https://connor-mcdonald.com/2018/02/13/nvl-vs-coalesce/"
    },
    {
     "title": "Jonathan Lewis - Conditional SQL (2)",
     "url": "https://jonathanlewis.wordpress.com/2007/02/14/conditional-sql-2/"
    },
    {
     "title": "구루비 - 선분이력의 인덱스 스캔 효율",
     "url": "https://gurubee.net/wiki/589826/pages/4949610"
    }
   ]
  },
  {
   "id": "qp3-u03-c06",
   "summary": "여러 SQL의 조건을 모아 최소한의 결합 인덱스로 만족시키는 것이 인덱스 설계다. 칼럼 순서를 정하는 기준, 소트를 생략하는 칼럼 배치, 중복 인덱스 제거, DML 부담을 함께 따진다.",
   "body": "## 칼럼을 고르는 두 기준\n1. 조건절에 **항상 또는 자주** 쓰이는 칼럼을 고른다. 선두 칼럼이 조건절에 없으면 Index Range Scan을 정상적으로 할 수 없기 때문이다.\n2. 그 가운데 **`=` 조건**으로 자주 쓰이는 칼럼을 앞에 둔다. 범위 조건 뒤의 칼럼은 스캔 범위를 거의 줄이지 못한다.\n\n`where 지점 = :a and 상품 = :b and 거래일자 between :c and :d` 라면 [지점, 상품, 거래일자]나 [상품, 지점, 거래일자]가 좋다.\n\n## 선택도를 과신하지 않기\n'변별력이 좋은 칼럼을 무조건 앞에 둔다'는 규칙은 맞지 않는다. 모든 칼럼이 `=` 조건이면 순서를 바꿔도 읽는 인덱스 레코드는 같다. 두 조건을 모두 만족하는 레코드가 한곳에 모여 있기 때문이다. 이때는 다른 SQL에서 혼자 자주 쓰이는 칼럼이 무엇인지로 순서를 정한다. 다만 인덱스를 만들 가치가 있는지 판단할 때는 칼럼 전체의 선택도가 중요하다.\n\n## 소트를 생략하는 칼럼 배치\n| 순서 | 넣을 칼럼 |\n|---|---|\n| 1 | `=` 조건 칼럼 |\n| 2 | ORDER BY 칼럼 |\n| 3 | `=` 이 아닌 조건 칼럼 (테이블 액세스를 줄일 수 있을 때) |\n\n`where 지점 = :a and 금액 >= :b order by 거래일시` 라면 [지점, 거래일시, 금액]이다. [지점, 금액, 거래일시]는 스캔 범위는 좁지만 금액 순으로 읽게 되어 소트가 필요하다. IN 조건도 `=` 이 아니다. IN-List를 값마다 따로 탐색하면 결과가 정렬 순서로 나오지 않으므로, 소트를 생략하려면 IN 조건 칼럼을 ORDER BY 칼럼 뒤에 둔다.\n\n## 여러 액세스 패턴을 함께 보기\n| 조건 | 필요한 선두 |\n|---|---|\n| 고객번호 `=` | 고객번호 |\n| 고객번호 `=`, 주문일자 범위 | 고객번호, 주문일자 |\n| 상태 `=`, 주문일자 범위 | 상태, 주문일자 |\n\n위 세 패턴은 [고객번호, 주문일자]와 [상태, 주문일자] 두 개로 충분하다. 첫 패턴은 첫 인덱스의 선두 칼럼만으로 해결된다.\n\n## 인덱스 수를 줄이는 이유\n인덱스는 INSERT·DELETE와 인덱스 칼럼 UPDATE 때마다 함께 고쳐야 한다. Oracle 튜닝 가이드는 인덱스 하나를 유지하는 데 테이블 DML의 약 3배 자원이 든다고 어림한다. 인덱스가 3개인 테이블의 INSERT는 1 + 3 × 3 = 10배 정도 느려진다. 저장 공간과 관리 비용도 늘어난다.\n\n- **완전 중복**: [A], [A, B], [A, B, C]가 있으면 앞의 둘은 지워도 [A, B, C]가 대신한다.\n- **불완전 중복**: [A, B], [A, C], [A, D]는 선두만 같다. A의 변별력이 충분히 좋으면 [A, B, C, D] 하나로 합치는 것을 검토한다.\n\n제약조건에 쓰이는 인덱스는 중복처럼 보여도 함부로 지우지 않는다.",
   "keyPoints": [
    "결합 인덱스는 조건절에 자주 쓰이는 칼럼을 고르고, 그중 = 조건 칼럼을 앞에 둔다.",
    "모든 칼럼이 = 조건이면 칼럼 순서를 바꿔도 읽는 인덱스 레코드 수는 같다.",
    "소트를 생략하려면 = 조건 칼럼, ORDER BY 칼럼, 나머지 조건 칼럼 순으로 둔다.",
    "IN 조건은 = 조건이 아니므로 소트를 생략하려면 ORDER BY 칼럼 뒤에 둔다.",
    "[A]와 [A, B]는 [A, B, C]가 대신할 수 있는 중복 인덱스다.",
    "인덱스가 늘수록 DML 비용, 저장 공간, 관리 비용이 늘어난다."
   ],
   "sources": [
    {
     "title": "Oracle Database 19c Performance Tuning Guide - Designing and Developing for Performance",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/tgdba/designing-and-developing-for-performance.html"
    },
    {
     "title": "Oracle Database 19c SQL Tuning Guide - Optimizer Access Paths",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/tgsql/optimizer-access-paths.html"
    },
    {
     "title": "구루비 - 인덱스 스캔 효율",
     "url": "https://gurubee.net/wiki/17924097/pages/26740302"
    }
   ]
  },
  {
   "id": "qp3-u04-c01",
   "summary": "NL 조인은 먼저 읽은 집합의 행마다 다른 집합을 반복해서 찾아가는 조인이다. 먼저 읽는 집합의 크기와 Inner 쪽 인덱스가 성능을 좌우하며, 트레이스에서 어느 단계가 낭비인지 찾아내는 문제가 자주 나온다.",
   "body": "## 수행 과정\nNL(Nested Loops) 조인은 중첩 반복문과 같다.\n\n```\nfor 바깥행 in (Outer 집합에서 조건에 맞는 행)\n    for 안쪽행 in (Inner 집합에서 조인 칼럼 = 바깥행의 값)\n        결과로 내보냄\n```\n\n- **Outer(Driving) 집합**: 먼저 읽는 쪽. 여기서 나온 건수만큼 Inner 탐색이 반복된다.\n- **Inner 집합**: 반복해서 찾아가는 쪽. 조인 칼럼에 인덱스가 없으면 매번 테이블 전체를 읽는다.\n\n## 힌트\n| 힌트 | 뜻 |\n|---|---|\n| `leading(a b)` | a, b 순서로 먼저 조인한다. FROM 순서와 관계없다 |\n| `ordered` | FROM 절에 적은 순서대로 조인한다 |\n| `use_nl(b)` | b를 **Inner** 로 하여 NL 조인한다 |\n\n`use_nl(a b)` 처럼 둘을 적어도 순서는 정해지지 않는다. 순서는 `leading` 이나 `ordered` 로 정한다.\n\n## 특징\n- 랜덤 액세스 위주라 대량 데이터를 조인하면 느리다.\n- 한 행씩 차례로 처리하므로 **부분범위 처리**를 할 수 있어 앞부분을 빨리 보여 준다.\n- 인덱스 구성에 크게 좌우되며, 소량 데이터를 다루는 온라인 처리에 알맞다.\n\n## 블록 I/O 계산 예\nOuter에서 100건이 나오고, 건마다 Inner 인덱스를 3블록 읽어 10건을 찾은 뒤 테이블을 1블록씩 읽는다고 하자(블록 재사용은 무시). Inner 쪽 I/O는 100 × (3 + 10 × 1) = 1,300블록이다. Outer 건수를 반으로 줄이면 이 값도 반이 된다.\n\n## 트레이스로 진단하기\n```\nRows   Row Source Operation\n-----  -----------------------------------\n   40  NESTED LOOPS\n   20   TABLE ACCESS BY INDEX ROWID 사원\n 5000    INDEX RANGE SCAN 사원_X1\n   40   TABLE ACCESS BY INDEX ROWID 고객\n   40    INDEX RANGE SCAN 고객_X1\n```\n\n사원_X1에서 5,000건을 얻어 테이블을 5,000번 찾아갔는데 20건만 남았다. 테이블에서 걸러진 조건 칼럼을 사원_X1에 추가하면 헛된 액세스가 사라진다.\n\n| 증상 | 처방 |\n|---|---|\n| 인덱스 건수는 많은데 테이블 통과 건수가 적다 | 필터 칼럼을 인덱스에 추가 |\n| Outer 건수가 많고 조인 뒤 건수가 적다 | 조인 순서 변경 검토 |\n| 결과 자체가 많고 전부 읽어야 한다 | 해시 조인 검토 |\n\n## 테이블 Prefetch와 배치 I/O\n느린 디스크 I/O를 모아서 처리하는 기능이다. 11g부터는 NESTED LOOPS가 두 번 나타나는 계획이 생겼다. 안쪽 루프가 Outer와 Inner **인덱스**를 조인해 ROWID를 모으고, 바깥 루프가 그 ROWID로 Inner **테이블**을 읽는다. ROWID를 묶어 한꺼번에 읽는 방식이 배치 I/O다. 이 방식에서는 결과 순서가 달라질 수 있으므로 순서가 필요하면 ORDER BY를 쓴다.",
   "keyPoints": [
    "NL 조인은 Outer에서 나온 건수만큼 Inner 탐색을 반복한다.",
    "Inner 쪽 조인 칼럼에 인덱스가 없으면 매번 전체를 읽으므로 인덱스가 필수에 가깝다.",
    "use_nl(b)는 b를 Inner로 하라는 뜻이고, 조인 순서는 leading이나 ordered로 정한다.",
    "NL 조인은 랜덤 액세스 위주이며 부분범위 처리가 가능해 소량 데이터와 온라인 처리에 알맞다.",
    "인덱스 단계 건수보다 테이블 단계 건수가 훨씬 적으면 필터 칼럼을 인덱스에 추가한다.",
    "11g부터 배치 I/O를 위해 NESTED LOOPS가 두 번 나오는 실행계획이 나타난다."
   ],
   "sources": [
    {
     "title": "Oracle Database 19c SQL Tuning Guide - Joins",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/tgsql/joins.html"
    },
    {
     "title": "Oracle Database 19c SQL Language Reference - Comments (Hints)",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Comments.html"
    }
   ]
  },
  {
   "id": "qp3-u04-c02",
   "summary": "소트 머지 조인은 두 집합을 조인 칼럼 순으로 정렬한 뒤 차례로 맞춰 가는 조인이다. 등치가 아닌 조인에도 쓸 수 있다는 점과, 인덱스로 생략할 수 있는 소트는 첫 번째 집합뿐이라는 점이 자주 나온다.",
   "body": "## 두 단계\n1. **Sort 단계**: 두 집합을 각각 조인 칼럼 기준으로 정렬한다.\n2. **Merge 단계**: 정렬된 첫 번째 집합을 차례로 읽으면서, 정렬된 두 번째 집합에서 짝을 찾는다. 두 번째 집합도 정렬되어 있으므로 시작점을 바로 찾고, 조건에 맞지 않는 값을 만나면 멈춘다. 매번 처음부터 읽지 않는다.\n\nMerge 단계의 모양은 NL 조인과 비슷하다. 차이는 데이터를 미리 **PGA** 에 정렬해 두고 거기서 찾는다는 점이다. PGA는 프로세스만 쓰는 메모리이므로 버퍼 캐시를 읽을 때 필요한 래치 획득이 없다. 그래서 대량 데이터를 조인할 때 NL 조인보다 유리할 수 있다. 정렬할 양이 PGA를 넘으면 Temp 테이블스페이스를 쓰므로 느려진다.\n\n양쪽 테이블에서 데이터를 처음 읽어 올 때는 버퍼 캐시나 디스크를 거치며, 이때는 인덱스를 쓸 수도 있다.\n\n## 실행계획에서 알아보기\n```\nMERGE JOIN\n  SORT JOIN\n    TABLE ACCESS FULL 부서\n  SORT JOIN\n    TABLE ACCESS FULL 사원\n```\n\n`MERGE JOIN` 아래에 `SORT JOIN` 이 보이면 소트 머지 조인이다. 첫 번째 집합을 조인 칼럼 인덱스로 읽으면 이미 정렬되어 있으므로 위쪽 `SORT JOIN` 이 사라진다.\n\n```\nMERGE JOIN\n  TABLE ACCESS BY INDEX ROWID 부서\n    INDEX FULL SCAN 부서_PK\n  SORT JOIN\n    TABLE ACCESS FULL 사원\n```\n\nOracle은 **두 번째 집합은 인덱스가 있어도 항상 정렬한다**. 소트 생략은 첫 번째 집합에서만 가능하다.\n\n## 힌트\n`/*+ ordered use_merge(e) */` 또는 `/*+ leading(d) use_merge(e) */` 처럼 쓴다. 순서를 정하는 힌트와 함께 쓰는 것이 좋다.\n\n## 해시 조인이 있는데도 쓰는 경우\n등치(`=`) 조인은 대체로 해시 조인이 더 빠르다. 소트 두 번보다 해시 맵 하나를 만드는 편이 싸기 때문이다. 그래도 다음 경우에는 소트 머지 조인이 쓰인다.\n\n| 상황 | 이유 |\n|---|---|\n| 조인 조건이 부등호나 BETWEEN | 해시 조인은 등치 조건이 있어야 한다 |\n| 조인 조건이 없는 카테시안 곱 | 해시 조인을 쓸 수 없다 |\n| 첫 집합이 이미 정렬되어 있음 | 소트 한 번이 줄어든다 |\n| 뒤에 같은 기준의 정렬이 필요함 | 조인하면서 한 정렬을 활용할 수 있다 |\n\n> 해시 조인은 `=` 이 필요하고, 소트 머지 조인은 `=` 이 아니어도 된다.",
   "keyPoints": [
    "소트 머지 조인은 두 집합을 조인 칼럼으로 정렬하는 Sort 단계와 맞춰 가는 Merge 단계로 이루어진다.",
    "정렬한 데이터를 PGA에서 읽으므로 래치 획득 부담이 적다.",
    "인덱스로 생략할 수 있는 소트는 첫 번째 집합뿐이고, 두 번째 집합은 항상 정렬한다.",
    "부등호, BETWEEN 같은 등치가 아닌 조인과 카테시안 곱에도 쓸 수 있다.",
    "힌트는 use_merge이고, 실행계획에는 MERGE JOIN과 SORT JOIN으로 나타난다."
   ],
   "sources": [
    {
     "title": "Oracle Database 19c SQL Tuning Guide - Joins",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/tgsql/joins.html"
    },
    {
     "title": "Oracle Database 19c SQL Language Reference - Comments (Hints)",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Comments.html"
    }
   ]
  },
  {
   "id": "qp3-u04-c03",
   "summary": "해시 조인은 작은 집합으로 해시 테이블을 만들고 큰 집합을 읽으며 탐색하는 조인이다. Build Input 선택, swap_join_inputs로 순서를 바꾸는 방법, 세 조인 방식의 선택 기준이 핵심이다.",
   "body": "## 두 단계\n1. **Build 단계**: 작은 집합(Build Input)을 읽어 조인 칼럼에 해시 함수를 적용하고, PGA에 해시 테이블을 만든다.\n2. **Probe 단계**: 큰 집합(Probe Input)을 읽으면서 같은 해시 함수로 해시 테이블을 탐색해 짝을 찾는다.\n\n해시 테이블이 PGA에 있으므로 탐색할 때 래치가 필요 없고, 조인 때문에 생기는 테이블 랜덤 액세스도 없다. 실행계획에서는 `HASH JOIN` 바로 아래 **위쪽(첫 번째) 자식이 Build Input** 이다.\n\n## 성능을 좌우하는 조건\n- **Build Input이 작아야 한다.** 해시 테이블이 PGA에 다 들어가면 두 집합을 한 번씩만 읽고 끝난다.\n- **Build Input의 조인 칼럼에 중복이 적어야 한다.** 같은 값은 한 해시 버킷에 사슬처럼 이어진다. 중복이 많으면 탐색할 때마다 긴 사슬을 훑느라 CPU를 많이 쓴다.\n- **등치(`=`) 조인 조건이 하나 이상 있어야 한다.**\n\n## 메모리를 넘을 때\n두 집합을 같은 해시 함수로 나누어(파티션) Temp에 저장하고, 번호가 같은 파티션끼리 짝지어 조인한다. 짝지은 파티션 중 작은 쪽이 Build Input이 된다. 이런 분할·정복 방식을 Grace 해시 조인이라고 한다. 나눈 파티션도 메모리를 넘으면 다시 나누는데, 이것을 Recursive 해시 조인이라고 한다. 디스크 I/O가 늘어 많이 느려진다.\n\n## 힌트와 조인 순서\n| 힌트 | 뜻 |\n|---|---|\n| `use_hash(b)` | b를 해시 조인한다 |\n| `swap_join_inputs(b)` | b를 Build Input으로 바꾼다 |\n| `no_swap_join_inputs(b)` | b를 Probe Input으로 둔다 |\n\n`leading(a b c) use_hash(b) use_hash(c)` 는 a로 해시 테이블을 만들어 b를 탐색하고, 그 결과로 다시 해시 테이블을 만들어 c를 탐색한다. 여기에 `swap_join_inputs(c)` 를 더하면 c가 Build Input이 된다.\n\n```\nleading(a b c)            + swap_join_inputs(c)\nHASH JOIN                 HASH JOIN\n  HASH JOIN                 TABLE ACCESS FULL c\n    TABLE ACCESS FULL a     HASH JOIN\n    TABLE ACCESS FULL b       TABLE ACCESS FULL a\n  TABLE ACCESS FULL c         TABLE ACCESS FULL b\n```\n\na와 b를 조인한 결과가 크고 c가 작으면 오른쪽 모양이 유리하다.\n\n## 조인 방식 선택\n| 구분 | NL 조인 | 소트 머지 조인 | 해시 조인 |\n|---|---|---|---|\n| 알맞은 양 | 소량 | 대량 | 대량 |\n| 등치 조건 | 없어도 됨 | 없어도 됨 | 필요 |\n| 주요 부담 | 랜덤 액세스 | 소트 | 해시 테이블 생성 |\n| 부분범위 처리 | 가능 | 대체로 불리 | Probe 쪽만 가능 |\n| 조인 칼럼 인덱스 | 중요 | 덜 중요 | 덜 중요 |\n\n해시 테이블은 쿼리가 끝나면 사라진다. 그래서 짧은 시간에 수없이 실행되는 소량 조회에 해시 조인을 쓰면 CPU와 메모리 낭비가 크다. **수행 빈도가 낮고, 오래 걸리는 대량 조인**에 쓴다.",
   "keyPoints": [
    "해시 조인은 작은 집합을 Build Input으로 하여 PGA에 해시 테이블을 만들고, 큰 집합으로 탐색한다.",
    "해시 조인에는 등치 조인 조건이 하나 이상 필요하다.",
    "Build Input의 조인 칼럼에 중복이 많으면 사슬이 길어져 CPU 부담이 커진다.",
    "실행계획에서 HASH JOIN의 첫 번째 자식이 Build Input이다.",
    "swap_join_inputs 힌트는 지정한 집합을 Build Input으로 바꾼다.",
    "수행 빈도가 높은 소량 조회는 NL 조인, 빈도가 낮은 대량 등치 조인은 해시 조인이 알맞다."
   ],
   "sources": [
    {
     "title": "Oracle Database 19c SQL Tuning Guide - Joins",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/tgsql/joins.html"
    },
    {
     "title": "Oracle Database 19c SQL Language Reference - Comments (Hints)",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Comments.html"
    },
    {
     "title": "A Note on Oracle Join Orders and Hints (swap_join_inputs)",
     "url": "https://brenpatf.github.io/migrated/a-note-on-oracle-join-orders-and-hints"
    }
   ]
  },
  {
   "id": "qp3-u04-c04",
   "summary": "스칼라 서브쿼리는 한 행에 값 하나를 돌려주는 서브쿼리다. Outer 조인과 결과가 같다는 점, 입력값 종류가 적을 때 효과가 큰 캐싱, 페이징 뒤에 수행해 호출 횟수를 줄이는 방법이 자주 나온다.",
   "body": "## 기본 규칙\n스칼라 서브쿼리는 **한 행, 한 칼럼**을 돌려준다.\n\n| 서브쿼리 결과 | 처리 |\n|---|---|\n| 0건 | NULL을 돌려준다 |\n| 1건 | 그 값을 돌려준다 |\n| 2건 이상 | 오류 |\n| 칼럼이 2개 이상 | 오류 |\n\n짝이 없어도 메인 쿼리의 행이 사라지지 않으므로 **Outer 조인**과 결과가 같다.\n\n```\nselect o.주문번호,\n       (select c.고객명 from 고객 c\n        where c.고객번호 = o.고객번호) 고객명\nfrom   주문 o\n```\n\n위 SQL은 `from 주문 o, 고객 c where c.고객번호(+) = o.고객번호` 와 같은 결과를 낸다.\n\n## 수행 방식과 캐싱\n기본적으로 메인 쿼리의 행마다 NL 방식으로 반복 수행된다. 다만 Oracle은 입력값(`o.고객번호`)과 결과값(`고객명`)을 PGA의 캐시에 저장해 두고, 같은 입력값이 오면 다시 수행하지 않는다.\n\n- **입력값 종류가 적을 때** 효과가 크다. 거래구분코드 20종을 코드명으로 바꾸는 경우가 그렇다.\n- 입력값 종류가 많으면 캐시를 찾는 비용만 들고, 해시 충돌로 저장되지 못하는 값도 생긴다. 오히려 느려질 수 있다.\n- 캐시는 쿼리마다 새로 만들므로, 메인 쿼리 건수가 아주 적어도 효과가 없다.\n\n## 실행계획 읽기\n```\nSELECT STATEMENT\n  TABLE ACCESS BY INDEX ROWID 고객     (스칼라 서브쿼리)\n    INDEX UNIQUE SCAN 고객_PK\n  TABLE ACCESS FULL 주문               (메인 쿼리)\n```\n\n스칼라 서브쿼리는 메인 쿼리보다 **위쪽에 같은 깊이로** 나타난다. 수행은 메인 쿼리인 주문이 먼저이고, 행마다 고객을 찾는다.\n\n## 값 두 개 이상이 필요할 때\n`(select avg(금액), max(금액) from ...)` 는 오류다. 서브쿼리를 두 번 쓰면 같은 데이터를 두 번 읽는다. 대안은 다음과 같다.\n\n- 값을 문자열로 이어 붙여 하나로 돌려받은 뒤 `substr` 로 자른다.\n- 인라인 뷰로 바꾸고 Outer 조인한다. 조인 조건이 뷰 안으로 들어가게 `push_pred` 를 검토한다.\n- 12c부터는 `LATERAL` 인라인 뷰나 `OUTER APPLY` 를 쓴다. 왼쪽 테이블의 칼럼을 뷰 안에서 참조할 수 있다.\n\n## Unnesting\n12c부터 옵티마이저는 일부 스칼라 서브쿼리를 Outer 조인으로 바꿀 수 있다(Unnesting). 그러면 `HASH JOIN OUTER` 같은 방식도 쓸 수 있어, 입력값 종류가 많은 대량 처리에 유리하다. 막으려면 서브쿼리에 `no_unnest` 힌트를 쓴다.\n\n## 페이징과 함께 쓰기\n정렬 대상 10만 건 안쪽에 스칼라 서브쿼리를 두면 10만 번까지 호출될 수 있다. 정렬하고 10건만 남긴 **바깥쪽 SELECT** 에 두면 10번이면 된다.",
   "keyPoints": [
    "스칼라 서브쿼리는 결과가 0건이면 NULL을 돌려주고, 2건 이상이면 오류가 난다.",
    "스칼라 서브쿼리는 메인 쿼리 행을 보존하므로 Outer 조인과 결과가 같다.",
    "캐싱은 입력값 종류가 적을 때 효과가 크고, 종류가 많으면 오히려 손해일 수 있다.",
    "12c부터 스칼라 서브쿼리도 Unnesting되어 해시 Outer 조인 등으로 수행될 수 있다.",
    "값이 두 개 이상 필요하면 문자열 결합, 인라인 뷰, LATERAL을 쓴다.",
    "페이징 SQL에서는 최종 건수로 줄인 바깥쪽에서 스칼라 서브쿼리를 수행한다."
   ],
   "sources": [
    {
     "title": "Oracle Database 19c SQL Language Reference - Scalar Subquery Expressions",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Scalar-Subquery-Expressions.html"
    },
    {
     "title": "Jonathan Lewis - Oracle subquery caching and subquery pushing",
     "url": "https://www.red-gate.com/simple-talk/databases/oracle-databases/oracle-subquery-caching-and-subquery-pushing/"
    },
    {
     "title": "Tanel Poder - Oracle 12c: Scalar Subquery Unnesting transformation",
     "url": "https://tanelpoder.com/2013/08/13/oracle-12c-scalar-subquery-unnesting-transformation/"
    },
    {
     "title": "Oracle Database 19c SQL Language Reference - SELECT",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/SELECT.html"
    }
   ]
  },
  {
   "id": "qp3-u04-c05",
   "summary": "조인 전에 데이터를 줄이거나, 등치가 아닌 조건으로 조인하거나, ROWID로 자기 자신을 다시 찾는 등 단순 조인으로 풀기 어려운 문제를 푸는 기법이다. 결과가 부풀거나 빠지지 않게 조인하는 것이 핵심이다.",
   "body": "## 먼저 집계하고 조인하기\n주문상세 100만 건을 상품 1,000건과 조인한 뒤 상품별로 집계하면 조인을 100만 번 시도한다. 상품번호로 먼저 집계하면 1,000건만 조인한다.\n\n```\nselect p.상품명, s.수량\nfrom  (select 상품번호, sum(수량) 수량\n       from 주문상세 group by 상품번호) s, 상품 p\nwhere  p.상품번호 = s.상품번호\n```\n\n조인 조건으로 대부분이 걸러지는 경우에는 먼저 조인하는 편이 나을 수 있다.\n\n## 1:M 집합을 여러 개 조인할 때\n주문 하나에 상세가 2건, 결제가 3건이면 셋을 한꺼번에 조인할 때 2 × 3 = 6건이 된다. 이 상태로 합계를 내면 값이 부풀려진다. 각각 먼저 집계해 1건으로 만든 뒤 조인한다.\n\n## 상호배타적 관계\n작업지시가 '개통신청'이나 '장애접수' 중 **하나에만** 연결되는 관계를 상호배타적(Exclusive OR) 관계라고 한다. 구분 칼럼과 접수번호를 함께 저장했다면 아래처럼 Outer 조인한다.\n\n```\nwhere a.개통번호(+) = decode(w.작업구분, 'A', w.접수번호)\nand   b.장애번호(+) = decode(w.작업구분, 'B', w.접수번호)\n```\n\n구분이 맞지 않으면 DECODE가 NULL을 돌려주어 조인되지 않는다. 두 쪽의 번호 값이 겹치더라도 엉뚱한 행과 이어지지 않는다.\n\n## 부등호 조인으로 누적 구하기\n```\nselect a.월, sum(b.매출) 누적\nfrom   월매출 a, 월매출 b\nwhere  b.월 <= a.월\ngroup  by a.월\n```\n\n1월은 1건, 2월은 2건, 3월은 3건과 조인되어 누적 합계가 나온다. 윈도우 함수 `sum(매출) over (order by 월)` 를 쓰면 테이블을 한 번만 읽는다.\n\n## BETWEEN 조인 (선분 이력)\n주문 시점의 단가나 등급을 찾을 때 `o.주문일자 between h.시작일자 and h.종료일자` 로 조인한다. 상품번호처럼 대상을 식별하는 칼럼의 `=` 조건을 함께 써야 한다. 선분이 겹치면 한 주문이 두 번 나온다.\n\n## ROWID로 자기 자신과 조인하기\n인덱스만 읽어 대상을 걸러 ROWID를 얻고, 마지막에 그 ROWID로 같은 테이블을 읽어 나머지 칼럼을 가져온다. 테이블 랜덤 액세스를 최종 건수만큼으로 줄인다.\n\n```\nselect /*+ ordered use_nl(t) rowid(t) */ t.*\nfrom  (select rid from (select rowid rid from 게시글\n                        where 게시판 = :b order by 등록일시 desc)\n       where rownum <= 10) x, 게시글 t\nwhere  t.rowid = x.rid\n```\n\n최종 순서를 보장하려면 바깥쪽에도 ORDER BY를 둔다.\n\n## Full Outer 조인을 UNION ALL로 바꾸기\n목표와 실적처럼 어느 한쪽에만 있는 값도 모두 보여야 하면 Full Outer 조인을 쓴다. 두 집합을 `UNION ALL` 로 이어 붙이고 없는 쪽 칼럼을 NULL로 채운 뒤 `GROUP BY` 해도 결과가 같다. M:M 관계인 두 집합도 이 방법으로 값을 부풀리지 않고 합칠 수 있다.",
   "keyPoints": [
    "GROUP BY로 먼저 줄인 뒤 조인하면 조인 시도 횟수가 줄어든다.",
    "1:M 집합을 여러 개 한꺼번에 조인하면 건수가 곱해져 합계가 부풀려진다.",
    "상호배타적 관계는 구분 칼럼을 DECODE·CASE로 확인하며 각각 Outer 조인한다.",
    "부등호 조인 b.월 <= a.월로 누적 합계를 구할 수 있고, 윈도우 함수로 대체할 수 있다.",
    "선분 이력은 식별 칼럼의 = 조건과 BETWEEN 조건을 함께 써서 조인한다.",
    "Full Outer 조인은 UNION ALL과 GROUP BY로 바꿀 수 있다."
   ],
   "sources": [
    {
     "title": "Oracle Database 19c SQL Tuning Guide - Joins",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/tgsql/joins.html"
    },
    {
     "title": "Oracle Database 19c SQL Language Reference - Joins",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Joins.html"
    },
    {
     "title": "Oracle Database 19c SQL Language Reference - Analytic Functions",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Analytic-Functions.html"
    }
   ]
  },
  {
   "id": "qp3-u05-c01",
   "summary": "옵티마이저는 통계정보로 선택도와 카디널리티를 계산하고, 비용이 가장 낮은 실행계획을 고른다. 선택도·카디널리티 계산, 히스토그램 종류, 최적화 목표, 통계 수집의 유의점이 계산 문제와 함께 나온다.",
   "body": "## 규칙기반과 비용기반\n| 구분 | 규칙기반(RBO) | 비용기반(CBO) |\n|---|---|---|\n| 판단 근거 | 미리 정한 액세스 경로의 우선순위 | 통계정보로 계산한 예상 비용 |\n| 데이터 양·분포 | 고려하지 않는다 | 고려한다 |\n| 현재 | 과거 방식. 쓰지 않는다 | 기본 방식 |\n\n## 최적화 목표\n- `ALL_ROWS`: 결과 **전체**를 처리하는 자원을 최소로 한다. 기본값이다.\n- `FIRST_ROWS_n`: 처음 n건을 가장 빨리 돌려주는 계획을 고른다. 파라미터의 n은 1, 10, 100, 1000이다. 소트를 생략하는 인덱스나 NL 조인이 더 자주 선택된다.\n\n## 선택도와 카디널리티\n- **NDV**: 칼럼에 들어 있는 서로 다른 값의 수\n- **선택도(Selectivity)**: 조건에 맞을 것으로 예상되는 행의 비율. 히스토그램이 없을 때 `=` 조건은 `1 / NDV` 이다.\n- **카디널리티(Cardinality)**: 예상 건수. `총 행 수 × 선택도`\n\n예: 100만 건 테이블에서 지역 NDV가 20, 등급 NDV가 5이면 `지역 = :a and 등급 = :b` 의 카디널리티는 1,000,000 × 1/20 × 1/5 = 10,000건이다. 여러 조건은 **서로 독립**이라고 보고 곱한다. 그래서 '제조사와 모델명'처럼 관련이 깊은 칼럼은 실제보다 적게 예측된다. 이때는 칼럼 그룹 통계(확장 통계)를 수집한다.\n\n## 히스토그램\n값의 분포가 고르지 않은 칼럼은 `1 / NDV` 가 맞지 않는다. 히스토그램은 분포를 버킷에 저장해 이를 보완한다. 버킷 수의 기본값은 254개다.\n\n| 종류 | 만들어지는 경우 |\n|---|---|\n| 도수분포(Frequency) | NDV가 버킷 수 이하. 값마다 버킷 하나 |\n| 상위도수분포(Top Frequency) | NDV가 버킷 수보다 많지만 상위 값이 대부분을 차지. 12c부터 |\n| 높이균형(Height-Balanced) | NDV가 버킷 수보다 많을 때의 예전 방식 |\n| 하이브리드(Hybrid) | NDV가 버킷 수보다 많고 상위도수분포 기준에 못 미칠 때. 12c부터 |\n\n도수분포의 ENDPOINT_NUMBER는 **누적 건수**다. 앞 버킷과의 차이가 그 값의 건수다.\n\n## 통계정보와 비용\n| 통계 | 주요 내용 |\n|---|---|\n| 테이블 | 행 수, 블록 수, 평균 행 길이 |\n| 인덱스 | 높이(BLEVEL), 리프 블록 수, 클러스터링 팩터 |\n| 칼럼 | NDV, NULL 수, 최솟값·최댓값, 히스토그램 |\n| 시스템 | CPU 속도, I/O 속도 |\n\n인덱스로 테이블을 읽는 I/O 비용은 대략 `BLEVEL + 리프 블록 수 × 선택도 + 클러스터링 팩터 × 선택도` 이다. 비용은 같은 SQL의 실행계획끼리 비교하는 내부 수치라서, 서로 다른 SQL의 비용을 비교하거나 실제 시간으로 읽으면 안 된다.\n\n## 통계 수집의 유의점\n- 데이터가 많이 바뀌면 통계가 낡는다. Oracle은 10% 넘게 바뀐 테이블의 통계를 낡은 것으로 본다.\n- 하루에도 크게 변하는 테이블은 대표적인 상태에서 수집한 뒤 통계를 고정(Lock)하거나 동적 통계를 쓴다.\n- 통계가 바뀌면 실행계획도 바뀔 수 있으므로, 운영 시간에 무턱대고 수집하지 않는다.\n\n## 한계와 힌트\n통계가 부정확하거나 칼럼 사이에 상관관계가 있거나 바인드 변수를 쓰면 예측이 틀릴 수 있다. 이때 힌트로 실행계획을 직접 지정한다. 문법이 틀렸거나 쓸 수 없는 힌트는 오류 없이 무시된다.",
   "keyPoints": [
    "비용기반 옵티마이저는 통계정보로 예상 비용을 계산해 가장 낮은 실행계획을 고른다.",
    "히스토그램이 없을 때 = 조건의 선택도는 1/NDV, 카디널리티는 총 행 수 × 선택도다.",
    "여러 조건은 서로 독립이라고 보고 선택도를 곱하므로 상관관계가 있으면 예측이 틀린다.",
    "NDV가 버킷 수 이하이면 도수분포 히스토그램이 만들어지고 ENDPOINT_NUMBER는 누적 건수다.",
    "ALL_ROWS는 전체 처리량을, FIRST_ROWS_n은 처음 n건의 응답 속도를 목표로 한다.",
    "비용은 같은 SQL의 실행계획을 비교하는 내부 수치이며 다른 SQL과 비교할 수 없다."
   ],
   "sources": [
    {
     "title": "Oracle Database 19c SQL Tuning Guide - Query Optimizer Concepts",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/tgsql/query-optimizer-concepts.html"
    },
    {
     "title": "Oracle Database 19c SQL Tuning Guide - Histograms",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/tgsql/histograms.html"
    },
    {
     "title": "Oracle Database 19c SQL Tuning Guide - Gathering Optimizer Statistics",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/tgsql/gathering-optimizer-statistics.html"
    }
   ]
  },
  {
   "id": "qp3-u05-c02",
   "summary": "한 번 최적화한 SQL은 라이브러리 캐시에 저장해 두고 함께 쓴다. 커서가 공유되는 조건, 바인드 변수의 효과와 부작용, 커서 캐싱, 바인드 변수를 쓰지 않는 편이 나은 예외를 구분한다.",
   "body": "## 소프트 파싱과 하드 파싱\nSQL을 실행하면 먼저 라이브러리 캐시에서 같은 SQL을 찾는다.\n\n- **소프트 파싱**: 찾은 커서를 그대로 쓴다.\n- **하드 파싱**: 찾지 못해 최적화와 실행계획 생성을 새로 한다. CPU를 많이 쓰고 공유 메모리의 래치 경합을 늘린다.\n\n라이브러리 캐시에서 SQL을 찾는 기준은 **SQL 문장 전체**다. 대소문자, 공백, 주석, 리터럴 값이 하나라도 다르면 다른 SQL로 본다. 문장이 같아도 참조하는 객체의 소유자나 옵티마이저 환경이 다르면 커서를 공유하지 못하고 자식 커서가 따로 생긴다.\n\n## 바인드 변수\n`where 고객번호 = 100` 처럼 리터럴을 쓰면 값마다 하드 파싱이 일어난다. `where 고객번호 = :no` 로 쓰면 커서 하나를 모든 값이 함께 쓴다. SQL 인젝션 위험도 줄어든다.\n\n### 부작용과 보완 기능\n| 기능 | 내용 |\n|---|---|\n| Bind Peeking | **하드 파싱할 때만** 바인드 값을 들여다보고 계획을 만든다. 첫 값에 맞춘 계획이 다른 값에는 나쁠 수 있다 |\n| 적응적 커서 공유(ACS) | 값에 따라 처리량이 크게 다르면 여러 실행계획을 두고 골라 쓴다. 11g부터 |\n\nACS에서 **bind-sensitive** 커서는 값에 따라 계획이 달라질 수 있어 지켜보는 상태이고, **bind-aware** 커서는 값의 선택도에 맞는 계획을 고르는 상태다. 비효율적인 실행을 겪은 뒤에 bind-aware가 되므로 처음 몇 번은 느릴 수 있다.\n\n## CURSOR_SHARING\n| 값 | 동작 |\n|---|---|\n| EXACT | 기본값. 문장이 똑같아야 공유한다 |\n| FORCE | 리터럴을 시스템이 만든 바인드 변수로 바꾸어 공유한다 |\n\nFORCE는 애플리케이션을 고칠 수 없을 때 쓰는 임시 처방이다.\n\n## 커서 캐싱\n| 방식 | 효과 |\n|---|---|\n| 세션 커서 캐싱 | 자주 쓰는 커서를 세션이 기억해 소프트 파싱을 가볍게 한다. **Parse Call은 그대로 생긴다**. `SESSION_CACHED_CURSORS` |\n| 애플리케이션 커서 캐싱 | 커서를 닫지 않고 다시 실행한다. **Parse Call 자체가 없어진다** |\n\n트레이스에서 Parse가 1, Execute가 5,000이면 애플리케이션 커서 캐싱이 된 것이다. Parse와 Execute가 모두 5,000이고 라이브러리 캐시 미스가 1이면 소프트 파싱을 되풀이한 것이다.\n\n## Static SQL과 Dynamic SQL\n- **Static SQL**: 프로그램 코드에 SQL이 그대로 적혀 있다. PL/SQL 안에 쓴 SQL의 변수는 자동으로 바인드 변수가 된다.\n- **Dynamic SQL**: 실행할 때 문자열로 SQL을 만든다. 바인드 변수를 함께 쓸 수 있다.\n\n성능을 가르는 것은 Static이냐 Dynamic이냐가 아니라 **바인드 변수를 썼는지**다.\n\n## 바인드 변수를 쓰지 않는 것이 나은 경우\n- 배치나 데이터 웨어하우스처럼 수행 시간이 길고 실행 횟수가 적은 SQL. 파싱 비용의 비중이 작고, 리터럴을 쓰면 히스토그램을 활용해 더 나은 계획을 얻는다.\n- 값의 종류가 몇 개뿐이고 분포가 심하게 치우친 칼럼의 조건",
   "keyPoints": [
    "라이브러리 캐시는 SQL 문장 전체로 찾으므로 대소문자, 공백, 주석, 리터럴이 다르면 커서를 공유하지 못한다.",
    "바인드 변수를 쓰면 값이 달라도 커서를 공유해 하드 파싱이 줄어든다.",
    "Bind Peeking은 하드 파싱할 때 들어온 첫 값으로 계획을 만든다.",
    "적응적 커서 공유는 바인드 값의 선택도에 따라 여러 실행계획을 골라 쓰게 한다.",
    "세션 커서 캐싱은 Parse Call이 남고, 애플리케이션 커서 캐싱은 Parse Call이 없어진다.",
    "실행 횟수가 적고 오래 걸리는 분석용 SQL은 리터럴을 쓰는 편이 나을 수 있다."
   ],
   "sources": [
    {
     "title": "Oracle Database 19c SQL Tuning Guide - Improving Real-World Performance Through Cursor Sharing",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/tgsql/improving-rwp-cursor-sharing.html"
    },
    {
     "title": "Oracle Database 19c Performance Tuning Guide - Tuning the Shared Pool and the Large Pool",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/tgdba/tuning-shared-pool-and-large-pool.html"
    }
   ]
  },
  {
   "id": "qp3-u05-c03",
   "summary": "옵티마이저는 비용을 계산하기 전에 SQL을 결과가 같은 다른 형태로 바꾼다. 서브쿼리를 조인으로 푸는 Unnesting과 뷰를 메인 쿼리에 합치는 뷰 머징이 대표적이며, 실행계획의 FILTER·SEMI·VIEW로 변환 여부를 읽는다.",
   "body": "## 쿼리 변환\n**쿼리 변환(Query Transformation)** 은 결과가 같으면서 더 나은 실행계획을 얻을 수 있는 형태로 SQL을 다시 쓰는 일이다.\n\n- **휴리스틱 변환**: 바꾸면 거의 항상 유리하므로 비용을 따지지 않고 바꾼다. 단순 뷰 머징이 예다.\n- **비용기반 변환**: 변환 전후의 비용을 비교해 더 낮을 때만 바꾼다.\n\n## 서브쿼리 Unnesting\n중첩 서브쿼리를 풀어 메인 쿼리와 **조인**으로 바꾸는 변환이다. 조인이 되면 조인 순서와 방식을 자유롭게 고를 수 있다.\n\n| 실행계획 | 뜻 | 수행 방식 |\n|---|---|---|\n| `FILTER` 아래 자식이 둘 | Unnesting되지 않았다 | 메인 쿼리 행마다 서브쿼리를 확인한다. 같은 입력값의 결과는 캐싱한다 |\n| `NESTED LOOPS SEMI`, `HASH JOIN SEMI` | EXISTS·IN이 세미 조인으로 풀렸다 | 짝을 하나 찾으면 멈춘다 |\n| `HASH JOIN ANTI` 등 | NOT EXISTS·NOT IN이 안티 조인으로 풀렸다 | 짝이 없는 행만 남긴다 |\n\n필터 방식은 항상 메인 쿼리가 먼저이고 NL처럼 반복된다. 세미 조인으로 풀리면 해시 조인도 쓸 수 있다.\n\n| 힌트 (서브쿼리 안에 쓴다) | 뜻 |\n|---|---|\n| `unnest` / `no_unnest` | 서브쿼리를 풀어라 / 풀지 마라 |\n| `push_subq` / `no_push_subq` | 풀지 않은 서브쿼리를 먼저 / 나중에 확인하라 |\n\n`push_subq` 는 **Unnesting되지 않은** 서브쿼리에만 의미가 있으므로 보통 `no_unnest push_subq` 로 함께 쓴다. 서브쿼리 필터로 많은 행이 먼저 걸러지면 뒤의 조인량이 줄어든다.\n\n## M쪽 집합의 서브쿼리\n`부서 where 부서번호 in (select 부서번호 from 사원)` 을 단순 조인으로 바꾸면 부서가 사원 수만큼 늘어난다. 옵티마이저는 결과를 지키려고 다음 중 하나를 쓴다.\n\n1. 서브쿼리 집합에서 중복을 없앤 뒤(`SORT UNIQUE`, `HASH UNIQUE`) 조인한다.\n2. 세미 조인을 한다.\n\n## NOT IN과 NULL\nNOT IN 서브쿼리 결과에 NULL이 하나라도 있으면 결과는 0건이다. NOT EXISTS는 NULL의 영향을 받지 않는다. 11g부터는 NULL이 있을 수 있어도 `ANTI NA` 같은 NULL 인식 안티 조인을 쓸 수 있다.\n\n## 뷰 머징\n인라인 뷰나 뷰를 풀어 메인 쿼리와 한 블록으로 합치는 변환이다. 합쳐지지 않으면 실행계획에 **`VIEW`** 가 나타나고, 뷰를 따로 수행한 뒤 그 결과를 쓴다. 힌트는 `merge` / `no_merge` 이다.\n\n| 뷰의 모양 | 머징 |\n|---|---|\n| 조건과 조인만 있는 단순 뷰 | 가능 (보통 자동) |\n| GROUP BY, DISTINCT가 있는 복합 뷰 | 가능. 비용을 비교해 결정 |\n| UNION 같은 집합 연산자, CONNECT BY, ROWNUM이 있는 뷰 | 불가능 |\n\n힌트는 비용 때문에 하지 않은 머징을 강제할 수 있지만, 애초에 불가능한 머징은 강제할 수 없다.",
   "keyPoints": [
    "쿼리 변환은 결과가 같으면서 더 나은 실행계획을 얻을 수 있는 형태로 SQL을 바꾸는 것이다.",
    "실행계획의 FILTER 아래 자식이 둘이면 서브쿼리가 Unnesting되지 않고 필터로 처리된 것이다.",
    "EXISTS·IN은 세미 조인으로, NOT EXISTS·NOT IN은 안티 조인으로 풀릴 수 있다.",
    "M쪽 서브쿼리는 중복을 제거한 뒤 조인하거나 세미 조인해야 결과가 같다.",
    "push_subq는 Unnesting되지 않은 서브쿼리를 먼저 확인하게 하므로 no_unnest와 함께 쓴다.",
    "실행계획에 VIEW가 보이면 뷰가 머징되지 않은 것이며, 집합 연산자나 ROWNUM이 있는 뷰는 머징할 수 없다."
   ],
   "sources": [
    {
     "title": "Oracle Database 19c SQL Tuning Guide - Query Transformations",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/tgsql/query-transformations.html"
    },
    {
     "title": "Oracle Database 19c SQL Language Reference - Unnesting of Nested Subqueries",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Unnesting-of-Nested-Subqueries.html"
    },
    {
     "title": "Oracle Database 19c SQL Tuning Guide - Joins",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/tgsql/joins.html"
    },
    {
     "title": "Oracle Database 19c SQL Language Reference - Comments (Hints)",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Comments.html"
    }
   ]
  },
  {
   "id": "qp3-u05-c04",
   "summary": "뷰가 합쳐지지 않더라도 조건을 뷰 안으로 밀어 넣으면 처리량을 크게 줄일 수 있다. 조건절 Pushdown·Pullup·이행, 조인 조건 Pushdown, OR-Expansion, 조인 제거와 Outer 조인의 변환을 실행계획과 결과로 구분한다.",
   "body": "## 조건절을 옮기는 변환\n| 변환 | 내용 |\n|---|---|\n| 조건절 Pushdown | 뷰 **밖**의 조건을 뷰 **안**으로 밀어 넣는다 |\n| 조건절 Pullup | 뷰 **안**의 조건을 **밖**으로 꺼내, 다른 뷰 안으로 밀어 넣는 데 쓴다 |\n| 조건절 이행(Transitive) | `a.부서 = b.부서 and a.부서 = 10` 이면 `b.부서 = 10` 을 추가한다 |\n| 조인 조건 Pushdown | 먼저 읽은 행의 조인 칼럼 값을 뷰 안으로 밀어 넣는다 |\n\nGROUP BY 뷰 밖에 `부서번호 = 30` 이 있으면 뷰 안으로 옮긴다. 전체를 집계한 뒤 거르지 않고 30번 부서만 읽어 집계할 수 있다.\n\n## 밀어 넣을 수 없는 경우\n결과가 달라지면 옮기지 않는다. 뷰에 ROWNUM이 있거나 윈도우 함수가 있으면 주의한다. `rank() over (order by 급여)` 가 있는 뷰에 `부서번호 = 20` 을 밀어 넣으면 전체 순위가 부서 안의 순위로 바뀐다. 조건 칼럼이 **`PARTITION BY` 에 들어 있으면** 밀어 넣어도 결과가 같다.\n\n## 조인 조건 Pushdown\n실행계획에 `VIEW PUSHED PREDICATE` 가 나타난다. 고객 10명만 읽고 그 고객의 주문만 집계할 때처럼, 바깥 집합이 작고 뷰 안의 조인 칼럼에 인덱스가 있으면 효과가 크다. 뷰가 반복 수행되므로 NL 조인 방식에서 일어난다. 힌트는 `push_pred` / `no_push_pred` 이고, 뷰가 머징되지 않아야 하므로 `no_merge` 와 함께 쓴다.\n\n## OR-Expansion\nOR 조건을 가지별로 나누어 각각 다른 인덱스를 쓰게 하는 변환이다.\n\n```\nwhere 직무 = '사무' or 부서번호 = 20\n→ where 직무 = '사무'\n  union all\n  where 부서번호 = 20 and lnnvl(직무 = '사무')\n```\n\n`LNNVL(조건)` 은 조건이 거짓이거나 알 수 없을 때(NULL) 참이다. 앞 가지에서 나온 행만 빼므로 중복도 누락도 없다. `직무 <> '사무'` 로 쓰면 직무가 NULL인 행이 빠진다. 실행계획에는 12.1까지 `CONCATENATION`, 12.2부터는 주로 `UNION-ALL` 로 나온다. 유도 힌트는 `use_concat`, 방지 힌트는 `no_expand` 이다.\n\n## 그 밖의 변환\n| 변환 | 조건과 효과 |\n|---|---|\n| 조인 제거 | 1쪽 테이블을 조인에만 쓰고 PK와 FK가 정의되어 있으면 그 테이블을 읽지 않는다 |\n| Outer 조인을 Inner 조인으로 | WHERE에 Outer 기호 없는 안쪽 테이블 조건이 있으면 바꾼다. 조인 순서를 자유롭게 고를 수 있다 |\n| 공통 표현식 제거 | 같은 조건이 되풀이되면 한 번만 평가하도록 묶는다 |\n| 집합 연산을 조인으로 | MINUS나 INTERSECT를 조인으로 바꾸고 중복을 없앤다. 12c까지는 기본으로 쓰이지 않는다 |\n\n## 직접 밀어 넣어야 하는 경우\n옵티마이저가 항상 변환하지는 않는다. 부등호 조인 조건이나 먼저 구한 최댓값처럼 상수가 아닌 조건은 이행되지 않을 수 있다. 결과가 같은지 확인하고, 같은 조건을 양쪽 테이블이나 뷰 안에 직접 적어 준다.",
   "keyPoints": [
    "조건절 Pushdown은 뷰 밖의 조건을 안으로, Pullup은 뷰 안의 조건을 밖으로 옮긴다.",
    "조건절 이행은 a = b이고 a = 상수이면 b = 상수를 추가하는 변환이다.",
    "조인 조건 Pushdown은 실행계획에 VIEW PUSHED PREDICATE로 나타나며 힌트는 push_pred다.",
    "윈도우 함수가 있는 뷰에는 조건 칼럼이 PARTITION BY에 있을 때만 조건을 밀어 넣을 수 있다.",
    "OR-Expansion은 뒤 가지에 LNNVL을 붙여 중복과 NULL 행 누락을 막는다.",
    "Outer 조인의 안쪽 테이블에 (+) 없는 WHERE 조건을 쓰면 Inner 조인과 결과가 같아진다."
   ],
   "sources": [
    {
     "title": "Oracle Database 19c SQL Tuning Guide - Query Transformations",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/tgsql/query-transformations.html"
    },
    {
     "title": "Oracle Database 19c SQL Language Reference - Comments (Hints)",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Comments.html"
    },
    {
     "title": "구루비 - OR-Expansion",
     "url": "https://gurubee.net/wiki/17924097/pages/28116220"
    },
    {
     "title": "Oracle Database 19c SQL Language Reference - Joins",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Joins.html"
    }
   ]
  },
  {
   "id": "qp3-u06-c01",
   "summary": "정렬은 메모리와 디스크를 많이 쓰고 부분범위 처리를 막는다. 소트가 일어나는 오퍼레이션을 구분하고, UNION·DISTINCT·불필요한 COUNT를 없애거나 정렬할 데이터의 폭을 줄이는 방법이 자주 나온다.",
   "body": "## 메모리 소트와 디스크 소트\n정렬은 PGA의 **Sort Area** 에서 한다. 다 들어가지 않으면 중간 결과(Sort Run)를 Temp 테이블스페이스에 저장했다가 다시 합친다.\n\n| 구분 | 뜻 |\n|---|---|\n| Optimal | 정렬을 메모리 안에서 끝낸다 |\n| Onepass | 정렬 집합을 디스크에 **한 번** 쓰고 읽는다 |\n| Multipass | 디스크에 **여러 번** 쓰고 읽는다. 매우 느리므로 피해야 한다 |\n\nOptimal이 메모리 소트, 나머지가 디스크 소트다.\n\n## 소트 오퍼레이션\n| 오퍼레이션 | 나타나는 경우 |\n|---|---|\n| `SORT AGGREGATE` | GROUP BY 없이 전체 집계. **실제로 정렬하지 않는다** |\n| `SORT ORDER BY` | ORDER BY |\n| `SORT GROUP BY` | 정렬 방식의 GROUP BY. 정렬이 필요 없으면 `HASH GROUP BY` 가 쓰일 수 있다 |\n| `SORT UNIQUE` | UNION, DISTINCT, 서브쿼리 중복 제거. `HASH UNIQUE` 가 쓰일 수도 있다 |\n| `SORT JOIN` | 소트 머지 조인 |\n| `WINDOW SORT` | 윈도우 함수 |\n\nGROUP BY는 결과 순서를 보장하지 않는다. 순서가 필요하면 ORDER BY를 쓴다.\n\n## 소트가 생기지 않게 SQL 쓰기\n### UNION 대신 UNION ALL\nUNION은 중복을 없애느라 소트나 해시 작업을 한다. 다음 두 조건을 모두 만족하면 UNION ALL로 바꿀 수 있다.\n\n1. 위아래 집합이 겹치지 않는다. 예: `결제수단 = '카드'` 와 `결제수단 = '현금'`\n2. 각 집합 안에서도 중복된 행이 나오지 않는다. 예: SELECT 절에 PK가 있다\n\nUNION은 한쪽 집합 안의 중복도 없앤다는 점에 주의한다.\n\n### DISTINCT 대신 EXISTS\n```\nselect distinct p.상품번호, p.상품명\nfrom   상품 p, 주문상세 d\nwhere  d.상품번호 = p.상품번호\n→\nselect p.상품번호, p.상품명\nfrom   상품 p\nwhere  exists (select 1 from 주문상세 d\n               where d.상품번호 = p.상품번호)\n```\n\n앞의 SQL은 주문상세를 모두 조인한 뒤 중복을 없앤다. 뒤의 SQL은 상품마다 한 건만 찾으면 멈춘다.\n\n### 불필요한 COUNT 없애기\n데이터가 있는지만 알고 싶은데 `count(*)` 로 모두 세면 낭비다. `rownum <= 1` 을 쓰면 한 건을 찾자마자 멈춘다. 이때 실행계획에 `COUNT STOPKEY` 가 나타난다.\n\n## Sort Area를 적게 쓰기\n정렬 공간은 대략 **건수 × 한 행의 길이**다. 100만 건을 한 행 200바이트로 정렬하면 약 200MB, 50바이트로 정렬하면 약 50MB다.\n\n- 필요한 칼럼만 SELECT한다. `select *` 에 ORDER BY를 쓰면 모든 칼럼이 Sort Area에 올라간다.\n- `lpad` 나 문자열 결합으로 길게 가공하는 일은 정렬한 **뒤에** 한다. 원래 칼럼만 정렬해 받고, 가공은 결과를 받은 프로그램에서 하는 식이다.\n- 수험서에는 인라인 뷰에서 정렬하고 바깥쪽 SELECT에서 가공하는 예도 나온다. 정렬 공간이 주는 원리는 같다. 다만 결과의 순서는 가장 바깥쪽에 ORDER BY를 쓸 때만 보장되므로, 인라인 뷰의 정렬 순서가 그대로 나온다고 믿으면 안 된다.\n- 반대로 가공하면 짧아지거나, 먼저 집계하면 건수가 줄어드는 경우에는 먼저 처리하고 정렬한다.",
   "keyPoints": [
    "정렬이 메모리에서 끝나면 Optimal, 디스크에 한 번 쓰면 Onepass, 여러 번 쓰면 Multipass다.",
    "SORT AGGREGATE는 이름과 달리 실제로 정렬하지 않는다.",
    "두 집합이 겹치지 않고 각 집합 안에도 중복이 없으면 UNION을 UNION ALL로 바꿀 수 있다.",
    "1쪽 테이블만 출력하는 DISTINCT 조인은 EXISTS로 바꾸어 중복 제거를 없앤다.",
    "존재 여부만 확인할 때는 COUNT 대신 ROWNUM <= 1로 한 건에서 멈춘다.",
    "정렬 공간은 건수 × 행 길이이므로 길게 가공하는 일은 정렬한 뒤에 한다."
   ],
   "sources": [
    {
     "title": "Oracle Database 19c Performance Tuning Guide - Tuning the Program Global Area",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/tgdba/tuning-program-global-area.html"
    },
    {
     "title": "Oracle Database 11g Performance Tuning Guide - Using EXPLAIN PLAN (실행계획 오퍼레이션 표)",
     "url": "https://docs.oracle.com/cd/E11882_01/server.112/e41573/ex_plan.htm"
    },
    {
     "title": "Oracle Database 19c SQL Tuning Guide - Joins",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/tgsql/joins.html"
    }
   ]
  }
 ],
 "questions": [
  {
   "id": "qp3-u03-c05-q1",
   "conceptId": "qp3-u03-c05",
   "type": "mc",
   "stem": "사원 테이블의 팀장번호는 NULL을 허용하고, 실제로 NULL인 행이 있다. 바인드 변수 :mgr에 NULL을 넣어 '전체 조회'를 할 때, 전체 사원이 나오지 않는 것은?",
   "choices": [
    "`where (:mgr is null or 팀장번호 = :mgr)`",
    "`where decode(:mgr, null, 1, 팀장번호, 1, 0) = 1`",
    "`where 팀장번호 = nvl(:mgr, 팀장번호)`",
    "`where :mgr is null` 과 `where :mgr is not null and 팀장번호 = :mgr` 을 UNION ALL로 결합"
   ],
   "answer": 2,
   "explanation": "NVL 조건은 :mgr이 NULL이면 팀장번호 = 팀장번호가 되고, 팀장번호가 NULL인 행은 비교 결과가 참이 아니어서 빠진다. OR와 UNION ALL은 :mgr IS NULL만으로 참이 되어 모든 행이 나온다. DECODE는 NULL끼리 같다고 보므로 :mgr이 NULL이면 1을 돌려주어 모든 행이 나온다.",
   "difficulty": 3
  },
  {
   "id": "qp3-u03-c05-q2",
   "conceptId": "qp3-u03-c05",
   "type": "mc",
   "stem": "다음 실행계획의 SQL을 :id에 'C100'을 넣어 실행했다. 설명으로 옳은 것은?",
   "code": "select * from 고객 where 고객ID = nvl(:id, 고객ID)\n\n| Id | Operation                     | Name    |\n|  0 | SELECT STATEMENT              |         |\n|  1 |  CONCATENATION                |         |\n|* 2 |   FILTER                      |         |\n|* 3 |    TABLE ACCESS FULL          | 고객    |\n|* 4 |   FILTER                      |         |\n|  5 |    TABLE ACCESS BY INDEX ROWID| 고객    |\n|* 6 |     INDEX RANGE SCAN          | 고객_X1 |\n\n2 - filter(:ID IS NULL)\n3 - filter(\"고객ID\" IS NOT NULL)\n4 - filter(:ID IS NOT NULL)\n6 - access(\"고객ID\"=:ID)",
   "choices": [
    "Id 5~6만 실행되어 고객_X1 인덱스로 고객을 찾는다",
    "Id 3과 Id 5~6이 모두 실행된 뒤 중복이 제거된다",
    "Id 3만 실행되어 고객 테이블 전체를 읽는다",
    "Id 6으로 찾은 ROWID를 Id 3의 전체 스캔 결과와 조인한다"
   ],
   "answer": 0,
   "explanation": "FILTER는 바인드 값을 먼저 확인한다. :id가 NULL이 아니므로 Id 2의 조건이 거짓이 되어 Id 3은 실행되지 않고, Id 4 아래의 인덱스 경로만 실행된다. CONCATENATION은 갈래의 결과를 이어 붙일 뿐 중복 제거나 조인을 하지 않는다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u03-c05-q3",
   "conceptId": "qp3-u03-c05",
   "type": "mc",
   "stem": "상품 테이블의 상품코드 값이 아래와 같다. :cd에 'A1'을 넣고 실행했을 때 결과 건수는?",
   "code": "상품코드: 'A1', 'A10', 'A12', 'B1', NULL   (5행)\n\nselect * from 상품 where 상품코드 like :cd || '%'",
   "choices": [
    "1건",
    "2건",
    "5건",
    "3건"
   ],
   "answer": 3,
   "explanation": "조건은 상품코드 LIKE 'A1%'가 되어 A1, A10, A12가 나온다. 코드 길이가 일정하지 않으면 이렇게 원하지 않는 값까지 섞인다. B1은 앞자리가 다르고, NULL은 LIKE 비교가 참이 되지 않아 나오지 않는다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u03-c05-q4",
   "conceptId": "qp3-u03-c05",
   "type": "mc",
   "stem": "고객번호 1001의 등급 이력이 1,000건 있고 선분은 서로 겹치지 않는다. 오늘 날짜를 :dt로 넣어 현재 등급 한 건을 찾을 때, 두 인덱스에서 조건을 확인하려고 읽는 인덱스 레코드 수로 가장 가까운 것은?",
   "code": "select 등급 from 고객등급이력\nwhere  고객번호 = 1001\nand    :dt between 시작일자 and 종료일자\n\nX1: [고객번호, 시작일자, 종료일자]\nX2: [고객번호, 종료일자, 시작일자]\n(현재 유효한 이력의 종료일자는 '99991231')",
   "choices": [
    "X1은 약 1건, X2는 약 1,000건",
    "X1은 약 1,000건, X2는 약 1건",
    "X1과 X2 모두 약 1건",
    "X1과 X2 모두 약 1,000건"
   ],
   "answer": 1,
   "explanation": "X1에서는 시작일자 <= :dt만 범위를 줄이는데, 오늘 이전에 시작한 이력이 1,000건 전부라 모두 읽고 종료일자로 걸러 낸다. X2에서는 종료일자 >= :dt가 범위를 줄이므로 현재 선분 한 건 근처만 읽는다. 오래된 시점을 조회하면 유불리가 반대가 된다.",
   "difficulty": 3
  },
  {
   "id": "qp3-u03-c05-q5",
   "conceptId": "qp3-u03-c05",
   "type": "short",
   "stem": "고객ID(NULL 허용)에 대한 옵션 조건을 UNION ALL로 나누어 작성했다. :id를 비우면 전체가, 값을 넣으면 해당 고객만 나오도록 빈칸 ①, ②를 채우시오.",
   "code": "select * from 고객\nwhere  :id is ( ① )\nunion all\nselect * from 고객\nwhere  :id is ( ② )\nand    고객ID = :id",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "null"
    ],
    [
     "not null"
    ]
   ],
   "explanation": "값을 비운 경우는 :id IS NULL, 값을 넣은 경우는 :id IS NOT NULL로 나눈다. 두 조건은 동시에 참이 될 수 없으므로 한쪽만 결과를 내고, 중복 없이 갈래마다 알맞은 실행계획을 쓸 수 있다.",
   "difficulty": 1
  },
  {
   "id": "qp3-u03-c05-q6",
   "conceptId": "qp3-u03-c05",
   "type": "short",
   "stem": "등급이력_X1 인덱스는 [고객번호, 시작일자, 종료일자]이고 선분은 겹치지 않는다. 인덱스를 뒤에서부터 읽어 조건에 맞는 첫 건에서 멈추도록 힌트 이름 ①과 의사 칼럼 ②를 쓰시오.",
   "code": "select /*+ ( ① )(a 등급이력_X1) */ 등급\nfrom   고객등급이력 a\nwhere  고객번호 = :cust\nand    :dt between 시작일자 and 종료일자\nand    ( ② ) <= 1",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "index_desc"
    ],
    [
     "rownum"
    ]
   ],
   "explanation": "index_desc 힌트는 인덱스를 내림차순으로 읽게 한다. 시작일자가 :dt 이하인 것 가운데 가장 늦은 선분부터 만나므로, ROWNUM <= 1로 첫 건을 찾자마자 멈출 수 있다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u03-c06-q1",
   "conceptId": "qp3-u03-c06",
   "type": "mc",
   "stem": "다음 SQL에서 인덱스 스캔 범위를 가장 좁게 만드는 인덱스는?",
   "code": "select * from 거래\nwhere  거래일자 between '20270101' and '20270131'\nand    지점코드 = :br\nand    상품코드 = :pr",
   "choices": [
    "[거래일자, 지점코드, 상품코드]",
    "[지점코드, 상품코드, 거래일자]",
    "[지점코드, 거래일자, 상품코드]",
    "[거래일자, 상품코드, 지점코드]"
   ],
   "answer": 1,
   "explanation": "= 조건인 지점코드와 상품코드를 앞에 두고 범위 조건인 거래일자를 마지막에 두면 세 조건이 모두 스캔 범위를 줄인다. 거래일자가 앞이나 중간에 오면 그 뒤의 = 조건은 범위를 거의 줄이지 못하고 읽은 뒤 걸러 내는 데 쓰인다.",
   "difficulty": 1
  },
  {
   "id": "qp3-u03-c06-q2",
   "conceptId": "qp3-u03-c06",
   "type": "mc",
   "stem": "다음 SQL이 지점코드로 스캔 범위를 줄이면서 ORDER BY 소트도 생략하게 하려면 어떤 인덱스가 가장 적절한가?",
   "code": "select * from 거래\nwhere  지점코드 = :br\nand    거래유형 in ('01', '02')\norder  by 거래일시",
   "choices": [
    "[지점코드, 거래유형, 거래일시]",
    "[거래유형, 지점코드, 거래일시]",
    "[지점코드, 거래유형]",
    "[지점코드, 거래일시, 거래유형]"
   ],
   "answer": 3,
   "explanation": "지점코드가 = 조건이므로 그 바로 뒤에 거래일시를 두면 지점 안에서 거래일시 순으로 읽혀 소트가 필요 없다. 거래유형은 인덱스에서 필터로 걸러 테이블 액세스를 줄인다. 거래유형을 거래일시보다 앞에 두면 유형이 두 개라 전체가 거래일시 순으로 정렬되어 있지 않아 소트가 필요하다.",
   "difficulty": 3
  },
  {
   "id": "qp3-u03-c06-q3",
   "conceptId": "qp3-u03-c06",
   "type": "mc",
   "stem": "주문 테이블에 아래 네 가지 액세스 패턴이 있다. 네 패턴 모두 = 조건 칼럼과 범위 조건 칼럼이 스캔 범위를 줄이게 하면서 인덱스 수를 최소로 한 설계는?",
   "code": "P1: 고객번호 = :c\nP2: 고객번호 = :c  and 주문일자 between :d1 and :d2\nP3: 상태코드 = :s  and 주문일자 between :d1 and :d2\nP4: 고객번호 = :c  and 주문일자 between :d1 and :d2\n    order by 주문일자",
   "choices": [
    "[고객번호, 주문일자], [상태코드, 주문일자]",
    "[주문일자, 고객번호], [상태코드]",
    "[고객번호], [고객번호, 주문일자], [상태코드, 주문일자]",
    "[고객번호, 상태코드, 주문일자]"
   ],
   "answer": 0,
   "explanation": "P1, P2, P4는 [고객번호, 주문일자] 하나로 해결되고 P4는 소트까지 생략된다. P3은 [상태코드, 주문일자]가 필요하다. [고객번호]를 따로 두면 중복이고, [고객번호, 상태코드, 주문일자] 하나로는 P3에서 선두 칼럼 조건이 없다. 주문일자를 선두에 두면 고객번호가 범위를 줄이지 못한다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u03-c06-q4",
   "conceptId": "qp3-u03-c06",
   "type": "mc",
   "stem": "계약 테이블에 다음 인덱스가 있고, 어느 것도 제약조건에 쓰이지 않는다. 다른 인덱스가 역할을 그대로 대신할 수 있어 제거해도 되는 것을 모두 고른 것은?",
   "code": "X1: [고객ID]\nX2: [고객ID, 계약일자]\nX3: [고객ID, 계약일자, 만기일자]\nX4: [만기일자, 고객ID]",
   "choices": [
    "X1, X4",
    "X2, X3",
    "X1, X2",
    "X3, X4"
   ],
   "answer": 2,
   "explanation": "X3은 [고객ID]와 [고객ID, 계약일자]를 선두로 모두 포함하므로 X1과 X2를 대신할 수 있다. X4는 선두가 만기일자라 만기일자만 조건으로 쓰는 SQL에는 X3이 대신할 수 없다. X3을 지우면 만기일자까지 인덱스에서 거르던 SQL이 느려질 수 있다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u03-c06-q5",
   "conceptId": "qp3-u03-c06",
   "type": "mc",
   "stem": "인덱스 설계에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "조건절에 거의 쓰이지 않는 칼럼을 선두에 두면 Index Range Scan에 활용하기 어렵다",
    "인덱스를 추가하면 조회는 빨라질 수 있지만 INSERT와 DELETE는 느려진다",
    "선두 칼럼의 변별력이 매우 좋으면 비슷한 인덱스 여러 개를 하나로 합치는 것을 검토할 수 있다",
    "조건이 모두 = 이면 변별력이 좋은 칼럼을 앞에 둘수록 읽는 인덱스 레코드가 줄어든다"
   ],
   "answer": 3,
   "explanation": "모든 조건이 = 이면 조건을 만족하는 레코드가 인덱스에서 한곳에 모이므로, 칼럼 순서와 관계없이 읽는 레코드 수가 같다. 나머지는 옳은 설명이다. 선두 칼럼이 조건절에 있어야 범위 스캔이 가능하고, 인덱스는 DML 때마다 함께 관리해야 한다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u03-c06-q6",
   "conceptId": "qp3-u03-c06",
   "type": "short",
   "stem": "다음 SQL에서 상태코드로 스캔 범위를 줄이고, 소트를 생략하며, 주문금액은 인덱스에서 필터로 거르려 한다. 인덱스 칼럼을 순서대로 쓰시오.",
   "code": "select * from 주문\nwhere  상태코드 = :st\nand    주문금액 >= 1000000\norder  by 주문일시\n\ncreate index 주문_X1 on 주문( ① , ② , ③ )",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "상태코드"
    ],
    [
     "주문일시"
    ],
    [
     "주문금액"
    ]
   ],
   "explanation": "소트를 생략하는 배치는 = 조건 칼럼, ORDER BY 칼럼, 나머지 조건 칼럼 순이다. 따라서 상태코드, 주문일시, 주문금액이 된다. 주문금액을 주문일시보다 앞에 두면 금액 순으로 읽게 되어 소트가 필요하다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u04-c01-q1",
   "conceptId": "qp3-u04-c01",
   "type": "mc",
   "stem": "다음 트레이스에서 가장 먼저 검토할 개선 방법은?",
   "code": "select e.사원명, c.고객명\nfrom   사원 e, 고객 c\nwhere  e.입사일자 >= '20200101'\nand    e.근무지 = '부산'\nand    c.담당사원번호 = e.사원번호\n\nRows    Row Source Operation\n------  ------------------------------------------\n    60  NESTED LOOPS\n    30   TABLE ACCESS BY INDEX ROWID 사원\n 12000    INDEX RANGE SCAN 사원_X1 (입사일자)\n    60   TABLE ACCESS BY INDEX ROWID 고객\n    60    INDEX RANGE SCAN 고객_X1 (담당사원번호)",
   "choices": [
    "고객_X1 인덱스를 제거하고 고객을 전체 스캔한다",
    "사원_X1 인덱스에 근무지 칼럼을 추가한다",
    "조인 순서를 바꾸어 고객을 먼저 전체 스캔한다",
    "고객_X1 인덱스에 고객명 칼럼을 추가한다"
   ],
   "answer": 1,
   "explanation": "사원_X1에서 12,000건을 얻어 테이블을 12,000번 찾아갔지만 근무지 조건을 통과한 것은 30건뿐이다. 근무지를 사원_X1에 추가하면 인덱스에서 걸러져 테이블 액세스가 30번 정도로 줄어든다. 고객 쪽은 인덱스 60건이 테이블 60건으로 이어져 낭비가 없다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u04-c01-q2",
   "conceptId": "qp3-u04-c01",
   "type": "mc",
   "stem": "NL 조인에서 Outer 테이블은 전체 스캔으로 50블록을 읽어 200건을 얻는다. 건마다 Inner의 PK 인덱스를 3블록 읽고 테이블을 1블록 읽어 1건씩 찾는다. 블록 재사용을 무시할 때 전체 논리적 블록 읽기 수는?",
   "choices": [
    "800블록",
    "650블록",
    "850블록",
    "10,200블록"
   ],
   "answer": 2,
   "explanation": "Inner 쪽은 200 × (3 + 1) = 800블록이고, Outer 50블록을 더하면 850블록이다. 800은 Outer를 빠뜨린 값이고, 650은 Inner 테이블 1블록을 빠뜨린 값이다. Outer 블록 수가 아니라 Outer에서 나온 건수만큼 Inner 탐색이 반복된다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u04-c01-q3",
   "conceptId": "qp3-u04-c01",
   "type": "mc",
   "stem": "다음 힌트에 대한 설명으로 옳은 것은?",
   "code": "select /*+ leading(c) use_nl(o) index(o 주문_X1) */ *\nfrom   주문 o, 고객 c\nwhere  c.고객등급 = 'V'\nand    o.고객번호 = c.고객번호",
   "choices": [
    "고객을 먼저 읽고, 고객 행마다 주문_X1로 주문을 찾는다",
    "주문을 주문_X1로 먼저 읽고, 주문 행마다 고객을 찾는다",
    "FROM 절에 먼저 적힌 주문이 Outer가 된다",
    "조인 순서는 지정되지 않고 조인 방식만 정해진다"
   ],
   "answer": 0,
   "explanation": "leading(c)로 고객을 먼저 읽고, use_nl(o)로 주문을 Inner로 하는 NL 조인을 유도하며, index 힌트로 주문_X1을 쓰게 한다. leading은 FROM 절의 순서와 관계없이 적용된다. FROM 순서를 따르게 하는 힌트는 ordered이다.",
   "difficulty": 1
  },
  {
   "id": "qp3-u04-c01-q4",
   "conceptId": "qp3-u04-c01",
   "type": "mc",
   "stem": "다음 11g 이후 NL 조인 실행계획에 대한 설명으로 옳은 것은?",
   "code": "| Id | Operation                     | Name    |\n|  0 | SELECT STATEMENT              |         |\n|  1 |  NESTED LOOPS                 |         |\n|  2 |   NESTED LOOPS                |         |\n|* 3 |    TABLE ACCESS FULL          | 고객    |\n|* 4 |    INDEX RANGE SCAN           | 주문_X1 |\n|  5 |   TABLE ACCESS BY INDEX ROWID | 주문    |",
   "choices": [
    "Id 1과 Id 2에서 고객과 주문의 조인이 두 번 되풀이되어 I/O가 두 배가 된다",
    "세 개의 테이블을 조인하는 실행계획이다",
    "Id 2에서 고객과 주문_X1을 조인해 얻은 ROWID로 Id 1이 주문 테이블을 읽는다",
    "Id 5가 가장 먼저 수행되어 주문 테이블이 Outer가 된다"
   ],
   "answer": 2,
   "explanation": "안쪽 NESTED LOOPS(Id 2)는 고객과 주문_X1 인덱스를 조인해 주문의 ROWID를 모은다. 바깥 NESTED LOOPS(Id 1)는 그 ROWID로 주문 테이블을 읽으며, 이때 여러 블록을 묶어 읽는 배치 I/O를 할 수 있다. 조인하는 테이블은 둘뿐이고 같은 조인을 되풀이하지 않는다.",
   "difficulty": 3
  },
  {
   "id": "qp3-u04-c01-q5",
   "conceptId": "qp3-u04-c01",
   "type": "mc",
   "stem": "NL 조인의 특징으로 옳지 않은 것은?",
   "choices": [
    "대량 데이터 전체를 조인할 때 인덱스만 있으면 해시 조인보다 항상 유리하다",
    "먼저 읽은 집합의 건수가 Inner 탐색 횟수를 결정한다",
    "조인을 모두 끝내기 전에 앞부분 결과를 먼저 내보낼 수 있다",
    "Inner 쪽 조인 칼럼에 쓸 만한 인덱스가 없으면 비효율이 매우 커진다"
   ],
   "answer": 0,
   "explanation": "NL 조인은 건마다 인덱스와 테이블을 랜덤 액세스하므로 대량 데이터 전체를 조인하면 인덱스가 있어도 느리다. 이때는 해시 조인이 보통 유리하다. 나머지는 NL 조인의 올바른 특징이며, 앞부분을 먼저 내보내는 것이 부분범위 처리다.",
   "difficulty": 1
  },
  {
   "id": "qp3-u04-c01-q6",
   "conceptId": "qp3-u04-c01",
   "type": "short",
   "stem": "FROM 절 순서와 관계없이 부서(d)를 먼저 읽고, 사원(e)을 Inner로 하는 NL 조인을 유도하려 한다. 힌트 이름 ①, ②를 쓰시오.",
   "code": "select /*+ ( ① )(d) ( ② )(e) */ *\nfrom   사원 e, 부서 d\nwhere  e.부서번호 = d.부서번호\nand    d.지역 = '서울'",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "leading"
    ],
    [
     "use_nl"
    ]
   ],
   "explanation": "leading은 지정한 테이블을 먼저 읽게 하고, use_nl은 지정한 테이블을 Inner로 하는 NL 조인을 유도한다. ordered는 괄호에 테이블을 적지 않고 FROM 절 순서를 따르므로 이 자리에 맞지 않는다.",
   "difficulty": 1
  },
  {
   "id": "qp3-u04-c02-q1",
   "conceptId": "qp3-u04-c02",
   "type": "mc",
   "stem": "다음 실행계획에 대한 설명으로 옳은 것은?",
   "code": "| Id | Operation                     | Name    |\n|  0 | SELECT STATEMENT              |         |\n|  1 |  MERGE JOIN                   |         |\n|  2 |   TABLE ACCESS BY INDEX ROWID | 부서    |\n|  3 |    INDEX FULL SCAN            | 부서_PK |\n|* 4 |   SORT JOIN                   |         |\n|  5 |    TABLE ACCESS FULL          | 사원    |\n\n4 - access(\"E\".\"부서번호\"=\"D\".\"부서번호\")\n    filter(\"E\".\"부서번호\"=\"D\".\"부서번호\")",
   "choices": [
    "부서와 사원을 모두 인덱스로 읽어 소트가 한 번도 일어나지 않았다",
    "부서를 해시 테이블로 만들고 사원을 읽으며 탐색했다",
    "부서 한 건마다 사원 테이블을 처음부터 다시 전체 스캔했다",
    "부서는 인덱스 순서로 읽어 소트를 생략했고, 사원만 정렬했다"
   ],
   "answer": 3,
   "explanation": "부서_PK를 INDEX FULL SCAN하면 부서번호 순으로 읽히므로 첫 번째 집합에는 SORT JOIN이 없다. 사원 위에는 SORT JOIN이 있어 정렬이 한 번 일어났다. 사원은 한 번 읽어 PGA에 정렬해 두고 그 결과를 찾아보므로 부서마다 테이블을 다시 읽지 않는다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u04-c02-q2",
   "conceptId": "qp3-u04-c02",
   "type": "mc",
   "stem": "다음 SQL의 두 집합이 모두 크고 쓸 만한 인덱스가 없다. 조인 방식에 대한 설명으로 옳은 것은?",
   "code": "select /*+ ordered use_merge(s) */ g.등급, count(*)\nfrom   급여등급 g, 급여내역 s\nwhere  s.급여 between g.하한 and g.상한\ngroup  by g.등급",
   "choices": [
    "등치 조인 조건이 없어 소트 머지 조인은 쓸 수 없고 해시 조인은 쓸 수 있다",
    "등치 조인 조건이 없어 해시 조인은 쓸 수 없고 소트 머지 조인은 쓸 수 있다",
    "조인 조건에 BETWEEN이 있으면 NL 조인은 쓸 수 없다",
    "해시 조인과 소트 머지 조인 모두 BETWEEN 조인에 쓸 수 없다"
   ],
   "answer": 1,
   "explanation": "해시 조인은 해시 함수로 같은 값을 찾으므로 등치 조건이 필요하다. 소트 머지 조인은 정렬된 집합에서 범위를 찾으면 되므로 부등호와 BETWEEN 조인에도 쓸 수 있다. NL 조인은 조인 조건의 연산자를 가리지 않는다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u04-c02-q3",
   "conceptId": "qp3-u04-c02",
   "type": "mc",
   "stem": "소트 머지 조인에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "정렬할 데이터가 PGA에 다 들어가지 않으면 Temp 테이블스페이스를 사용한다",
    "양쪽 조인 칼럼에 모두 인덱스가 있으면 두 집합의 소트를 모두 생략할 수 있다",
    "Merge 단계에서는 정렬된 두 번째 집합의 시작점을 찾아 필요한 만큼만 읽는다",
    "조인 조건이 없는 카테시안 곱에도 사용할 수 있다"
   ],
   "answer": 1,
   "explanation": "Oracle에서는 인덱스로 첫 번째 집합의 소트만 생략할 수 있고, 두 번째 집합은 인덱스가 있어도 항상 정렬한다. 나머지는 옳은 설명이다. 두 번째 집합이 정렬되어 있기 때문에 시작점을 바로 찾고 맞지 않는 값에서 멈출 수 있다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u04-c02-q4",
   "conceptId": "qp3-u04-c02",
   "type": "mc",
   "stem": "대량 데이터를 조인할 때 소트 머지 조인이 NL 조인보다 유리할 수 있는 주된 이유는?",
   "choices": [
    "정렬한 데이터를 SGA에 올려 모든 세션이 함께 쓰기 때문이다",
    "테이블 데이터를 읽지 않고 인덱스만으로 항상 조인을 끝내기 때문이다",
    "조인 순서와 관계없이 첫 행을 가장 빨리 내보내기 때문이다",
    "정렬해 둔 데이터를 PGA에서 읽어 블록마다 래치를 얻는 부담이 없기 때문이다"
   ],
   "answer": 3,
   "explanation": "NL 조인은 버퍼 캐시의 블록을 건마다 찾으므로 래치 획득과 랜덤 액세스가 되풀이된다. 소트 머지 조인은 두 집합을 PGA에 정렬해 둔 뒤 거기서 찾으므로 이 부담이 적다. PGA는 프로세스 전용이라 다른 세션과 공유하지 않는다. 정렬을 마쳐야 하므로 첫 행 응답은 오히려 늦을 수 있다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u04-c02-q5",
   "conceptId": "qp3-u04-c02",
   "type": "short",
   "stem": "부서를 먼저 읽고 사원과 소트 머지 조인하도록 힌트 이름 ①을 쓰고, 이때 실행계획에서 사원을 정렬하는 오퍼레이션의 빈칸 ②를 쓰시오.",
   "code": "select /*+ leading(d) ( ① )(e) */ *\nfrom   사원 e, 부서 d\nwhere  e.부서번호 = d.부서번호\n\nMERGE JOIN\n  ...\n  SORT ( ② )\n    TABLE ACCESS FULL 사원",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "use_merge"
    ],
    [
     "join"
    ]
   ],
   "explanation": "소트 머지 조인을 유도하는 힌트는 use_merge이다. 실행계획에는 MERGE JOIN 아래에 SORT JOIN이 나타난다. SORT ORDER BY는 최종 결과를 정렬하는 오퍼레이션이므로 구분한다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u04-c03-q1",
   "conceptId": "qp3-u04-c03",
   "type": "mc",
   "stem": "세 테이블을 조인하는 SQL이 다음 실행계획으로 실행되게 하는 힌트는? (c: 고객, o: 주문, p: 상품. 조인 조건은 c와 o, o와 p 사이에만 있다)",
   "code": "| Id | Operation            | Name |\n|  0 | SELECT STATEMENT     |      |\n|* 1 |  HASH JOIN           |      |\n|  2 |   TABLE ACCESS FULL  | 상품 |\n|* 3 |   HASH JOIN          |      |\n|  4 |    TABLE ACCESS FULL | 고객 |\n|  5 |    TABLE ACCESS FULL | 주문 |",
   "choices": [
    "leading(c o p) use_hash(o) use_hash(p) swap_join_inputs(p)",
    "leading(c o p) use_hash(o) use_hash(p) no_swap_join_inputs(p)",
    "leading(c o p) use_hash(o) use_hash(p) swap_join_inputs(o)",
    "leading(o p c) use_hash(p) use_hash(c)"
   ],
   "answer": 0,
   "explanation": "먼저 고객을 Build Input으로 주문과 조인하고, 그 결과와 상품을 조인할 때 상품이 Build Input이 되었다. leading(c o p)로 조인 순서를 정하고 swap_join_inputs(p)로 상품을 위로 올리면 된다. no_swap이면 상품은 Probe 쪽에 남고, swap_join_inputs(o)는 주문을 고객보다 위로 올린다.",
   "difficulty": 3
  },
  {
   "id": "qp3-u04-c03-q2",
   "conceptId": "qp3-u04-c03",
   "type": "mc",
   "stem": "해시 조인을 선택하기에 가장 알맞은 상황은?",
   "choices": [
    "초당 수백 번 실행되며, 고객 한 명의 주문 10건을 인덱스로 찾아 조인한다",
    "급여가 하한과 상한 사이에 드는지로만 두 집합을 조인한다",
    "하루 한 번 500만 건과 3만 건을 등치 조건으로 조인해 전체를 집계한다",
    "화면에 먼저 보일 20건만 빨리 뽑으면 되고 조인 칼럼에 인덱스가 있다"
   ],
   "answer": 2,
   "explanation": "해시 조인은 수행 빈도가 낮고 대량이며 등치 조건이 있을 때 알맞다. 자주 실행되는 소량 조회는 해시 테이블을 매번 만들었다 버리는 낭비가 크므로 NL 조인이 낫다. BETWEEN 조건만으로는 해시 조인을 할 수 없고, 앞부분만 빨리 보이면 되는 조회도 NL 조인이 유리하다.",
   "difficulty": 1
  },
  {
   "id": "qp3-u04-c03-q3",
   "conceptId": "qp3-u04-c03",
   "type": "mc",
   "stem": "Build Input 30만 건의 조인 칼럼에 서로 다른 값이 3개뿐이다. 이때 일어나는 현상으로 가장 적절한 것은?",
   "choices": [
    "중복 값은 해시 테이블에 한 번만 저장되어 조인이 빨라진다",
    "해시 함수가 중복 값을 서로 다른 버킷으로 나누어 영향이 없다",
    "등치 조건을 쓸 수 없게 되어 NL 조인으로만 처리된다",
    "한 버킷에 많은 엔트리가 이어져 탐색할 때 CPU를 많이 쓴다"
   ],
   "answer": 3,
   "explanation": "같은 값은 해시 함수 결과가 같으므로 같은 버킷에 사슬로 이어진다. 값이 3개면 사슬 하나에 평균 10만 건이 달려, 탐색하는 행마다 긴 사슬을 훑어야 한다. 조인 결과에 필요하므로 중복 행도 모두 저장해야 한다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u04-c03-q4",
   "conceptId": "qp3-u04-c03",
   "type": "mc",
   "stem": "해시 조인에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "Build Input이 작아 메모리에 다 들어갈 때 가장 효율적이다",
    "해시 테이블은 SGA에 만들어져 같은 SQL을 실행하는 다른 세션이 함께 쓴다",
    "Probe 단계에서는 해시 테이블을 탐색하므로 조인 칼럼에 인덱스가 없어도 된다",
    "등치 조인 조건이 하나도 없으면 사용할 수 없다"
   ],
   "answer": 1,
   "explanation": "해시 테이블은 각 서버 프로세스의 PGA에 만들어지고 쿼리가 끝나면 사라지므로 다른 세션과 공유되지 않는다. PGA를 쓰기 때문에 래치 없이 빠르게 탐색할 수 있다. 나머지는 해시 조인의 올바른 특징이다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u04-c03-q5",
   "conceptId": "qp3-u04-c03",
   "type": "mc",
   "stem": "Build Input이 PGA에 다 들어가지 않을 때 해시 조인이 처리되는 방식으로 옳은 것은?",
   "choices": [
    "Probe Input만 여러 개로 나누고 Build Input은 디스크에서 매번 전체를 읽는다",
    "메모리가 부족하면 오류를 내고 SQL 수행을 중단한다",
    "두 집합을 같은 해시 함수로 나누어 Temp에 저장하고 같은 번호의 파티션끼리 조인한다",
    "두 집합을 조인 칼럼으로 정렬한 뒤 소트 머지 조인으로 바꾸어 처리한다"
   ],
   "answer": 2,
   "explanation": "같은 해시 함수로 나누면 같은 값은 반드시 같은 번호의 파티션에 들어가므로, 짝이 되는 파티션끼리만 조인하면 된다. Temp 테이블스페이스를 읽고 쓰므로 메모리에서 끝날 때보다 느리다. 오류로 중단되거나 정렬로 바뀌는 것은 아니다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u04-c03-q6",
   "conceptId": "qp3-u04-c03",
   "type": "short",
   "stem": "leading(o) 때문에 주문이 Build Input이 되는 것을 막고, 작은 고객(c)을 Build Input으로 쓰려 한다. 힌트 이름 ①과, 이어서 큰 집합을 읽으며 해시 테이블을 찾는 단계의 이름 ②를 쓰시오.",
   "code": "select /*+ leading(o) use_hash(c) ( ① )(c) */ *\nfrom   주문 o, 고객 c\nwhere  o.고객번호 = c.고객번호\n-- 고객 1만 건, 주문 1,000만 건",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "swap_join_inputs"
    ],
    [
     "probe",
     "프로브",
     "탐색",
     "probe단계",
     "프로브단계",
     "탐색단계"
    ]
   ],
   "explanation": "swap_join_inputs(c)는 고객을 Build Input으로 바꾼다. 해시 조인은 작은 집합으로 해시 테이블을 만드는 Build 단계와, 큰 집합으로 그것을 탐색하는 Probe 단계로 이루어진다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u04-c04-q1",
   "conceptId": "qp3-u04-c04",
   "type": "mc",
   "stem": "다음 SQL과 결과가 항상 같은 것은? (고객번호는 고객의 PK)",
   "code": "select c.고객명,\n       (select sum(o.금액) from 주문 o\n        where o.고객번호 = c.고객번호) 합계\nfrom   고객 c\n\n-- 보기의 SELECT 절은 모두 select c.고객명, sum(o.금액) 합계",
   "choices": [
    "`from 고객 c left join 주문 o on o.고객번호 = c.고객번호 group by c.고객번호, c.고객명`",
    "`from 고객 c join 주문 o on o.고객번호 = c.고객번호 group by c.고객번호, c.고객명`",
    "`from 고객 c left join 주문 o on o.고객번호 = c.고객번호 where o.금액 > 0 group by c.고객번호, c.고객명`",
    "`from 고객 c left join 주문 o on o.고객번호 = c.고객번호 group by c.고객명`"
   ],
   "answer": 0,
   "explanation": "스칼라 서브쿼리는 주문이 없는 고객도 합계 NULL로 보여 주므로 고객을 보존하는 Outer 조인과 같다. Inner 조인과, WHERE에 주문 쪽 조건을 둔 SQL은 주문 없는 고객을 빠뜨린다. 고객명으로만 묶으면 이름이 같은 서로 다른 고객이 합쳐진다.",
   "difficulty": 3
  },
  {
   "id": "qp3-u04-c04-q2",
   "conceptId": "qp3-u04-c04",
   "type": "mc",
   "stem": "거래 100만 건을 조회하면서 스칼라 서브쿼리로 이름을 가져온다. 캐싱 효과가 가장 클 것으로 기대되는 것은?",
   "choices": [
    "거래마다 서로 다른 승인번호로 찾는 승인내역",
    "거래에 나타난 고객 70만 명의 고객명",
    "거래에 쓰인 결제수단코드 6종의 코드명",
    "거래에 나타난 상품 40만 종의 상품명"
   ],
   "answer": 2,
   "explanation": "캐시는 입력값과 결과값을 저장하므로 입력값 종류가 적을수록 재사용률이 높다. 결제수단코드는 6종이라 처음 몇 번만 수행하면 나머지는 캐시에서 찾는다. 나머지는 입력값이 수십만 종 이상이라 대부분 캐시에서 찾지 못하고 탐색 비용만 더 든다.",
   "difficulty": 1
  },
  {
   "id": "qp3-u04-c04-q3",
   "conceptId": "qp3-u04-c04",
   "type": "mc",
   "stem": "다음 SQL을 결과를 바꾸지 않으면서 개선하려고 한다. 캐싱 효과가 없다고 할 때, 거래상태 조건을 만족하는 행이 10만 건이면 스칼라 서브쿼리 호출을 가장 많이 줄이는 방법은?",
   "code": "select *\nfrom  (select t.거래번호, t.거래일시, t.고객번호,\n              (select c.고객명 from 고객 c\n               where c.고객번호 = t.고객번호) 고객명\n       from   거래 t\n       where  t.거래상태 = '완료'\n       order  by t.거래일시 desc)\nwhere rownum <= 10",
   "choices": [
    "고객명 서브쿼리를 ROWNUM <= 10을 적용한 바깥쪽 SELECT 절로 옮긴다",
    "고객명 서브쿼리를 가장 안쪽 SELECT 절에 그대로 두고 ORDER BY만 없앤다",
    "고객명 서브쿼리를 인라인 뷰 안에서 두 번으로 나누어 쓴다",
    "서브쿼리에 no_unnest 힌트를 추가한다"
   ],
   "answer": 0,
   "explanation": "지금은 정렬할 10만 건을 만들면서 서브쿼리가 10만 번까지 호출될 수 있다. 정렬하고 10건만 남긴 바깥쪽 SELECT 절로 옮기면 10번만 호출된다. ORDER BY를 없애면 결과가 달라지고, no_unnest는 반복 수행 방식을 유지하게 할 뿐이다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u04-c04-q4",
   "conceptId": "qp3-u04-c04",
   "type": "mc",
   "stem": "고객마다 평균 금액과 최대 금액을 함께 구하려 한다. 실행하면 오류가 나는 것은?",
   "choices": [
    "SELECT 절에 평균과 최대를 구하는 스칼라 서브쿼리를 각각 하나씩 쓴다",
    "12c에서 `OUTER APPLY` 로 평균과 최대를 함께 돌려주는 인라인 뷰를 연결한다",
    "고객번호로 GROUP BY한 인라인 뷰를 만들어 고객과 Outer 조인한다",
    "SELECT 절에 `(select avg(금액), max(금액) from 주문 ...)` 을 쓴다"
   ],
   "answer": 3,
   "explanation": "스칼라 서브쿼리는 한 칼럼만 돌려줄 수 있으므로 SELECT 절에서 두 값을 한꺼번에 돌려주면 오류가 난다. 서브쿼리를 둘로 나누면 같은 데이터를 두 번 읽지만 오류는 아니다. OUTER APPLY와 인라인 뷰는 여러 칼럼을 돌려줄 수 있다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u04-c04-q5",
   "conceptId": "qp3-u04-c04",
   "type": "mc",
   "stem": "다음 실행계획에 대한 설명으로 옳은 것은? (고객 조회는 SELECT 절의 스칼라 서브쿼리이다)",
   "code": "| Id | Operation                    | Name    |\n|  0 | SELECT STATEMENT             |         |\n|  1 |  TABLE ACCESS BY INDEX ROWID | 고객    |\n|* 2 |   INDEX UNIQUE SCAN          | 고객_PK |\n|  3 |  TABLE ACCESS FULL           | 주문    |\n\n2 - access(\"C\".\"고객번호\"=:B1)",
   "choices": [
    "고객을 먼저 읽고, 고객의 행마다 주문 테이블을 전체 스캔한다",
    "주문을 먼저 읽고, 주문의 행마다 캐시에 없는 고객번호를 고객_PK로 찾는다",
    "고객과 주문을 해시 조인하며 고객이 Build Input이다",
    "스칼라 서브쿼리가 Unnesting되어 Outer 조인으로 바뀌었다"
   ],
   "answer": 1,
   "explanation": "스칼라 서브쿼리는 실행계획에서 메인 쿼리보다 위쪽에 같은 깊이로 표시되지만, 수행은 메인 쿼리인 주문이 먼저다. 주문의 고객번호마다 캐시를 확인하고, 없으면 고객_PK로 찾는다. Unnesting되었다면 HASH JOIN OUTER 같은 조인 오퍼레이션이 보여야 한다.",
   "difficulty": 3
  },
  {
   "id": "qp3-u04-c04-q6",
   "conceptId": "qp3-u04-c04",
   "type": "short",
   "stem": "스칼라 서브쿼리에 대한 설명이다. 빈칸 ①, ②를 채우시오. ②는 힌트 이름이다.",
   "code": "- 서브쿼리의 결과가 0건이면 ( ① )을(를) 돌려준다.\n- 12c부터 옵티마이저가 스칼라 서브쿼리를 Outer 조인으로\n  바꿀 수 있다. 이를 막으려면 서브쿼리에 ( ② ) 힌트를 쓴다.",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "null",
     "널"
    ],
    [
     "no_unnest"
    ]
   ],
   "explanation": "스칼라 서브쿼리는 조건에 맞는 행이 없으면 NULL을 돌려준다. 그래서 Outer 조인으로 바꾸어 쓸 수 있다. 12c부터 일어날 수 있는 이 변환을 막고 반복 수행 방식을 유지하려면 no_unnest 힌트를 쓴다.",
   "difficulty": 1
  },
  {
   "id": "qp3-u04-c05-q1",
   "conceptId": "qp3-u04-c05",
   "type": "mc",
   "stem": "월매출 테이블이 아래와 같을 때 SQL 결과에서 3월의 누적 값은?",
   "code": "월매출: ('01', 100), ('02', 150), ('03', 200), ('04', 50)\n\nselect a.월, sum(b.매출) 누적\nfrom   월매출 a, 월매출 b\nwhere  b.월 <= a.월\ngroup  by a.월",
   "choices": [
    "200",
    "450",
    "250",
    "900"
   ],
   "answer": 1,
   "explanation": "3월 행은 월이 '03' 이하인 1월, 2월, 3월과 조인되므로 100 + 150 + 200 = 450이 된다. 200은 3월 자신의 매출이고, 250은 2월까지의 누적이다. 조건이 b.월 <= a.월이므로 4월은 포함되지 않는다.",
   "difficulty": 1
  },
  {
   "id": "qp3-u04-c05-q2",
   "conceptId": "qp3-u04-c05",
   "type": "mc",
   "stem": "주문 1번에 상세와 결제가 아래와 같이 있다. 다음 SQL이 돌려주는 상세합계와 결제합계는?",
   "code": "주문상세: (1, 10), (1, 20)           -- 주문번호, 상세금액\n결제:     (1, 5), (1, 15), (1, 25)    -- 주문번호, 결제금액\n\nselect sum(d.상세금액) 상세합계, sum(p.결제금액) 결제합계\nfrom   주문상세 d, 결제 p\nwhere  d.주문번호 = 1\nand    p.주문번호 = d.주문번호",
   "choices": [
    "30, 30",
    "90, 30",
    "30, 90",
    "90, 90"
   ],
   "answer": 3,
   "explanation": "상세 2건과 결제 3건이 주문번호로 조인되면 2 × 3 = 6건이 된다. 상세금액은 결제 건수만큼 3번씩 더해져 30 × 3 = 90, 결제금액은 상세 건수만큼 2번씩 더해져 45 × 2 = 90이 된다. 각각 주문번호로 먼저 집계한 뒤 조인해야 30과 45가 나온다.",
   "difficulty": 3
  },
  {
   "id": "qp3-u04-c05-q3",
   "conceptId": "qp3-u04-c05",
   "type": "mc",
   "stem": "단가이력의 선분이 아래와 같을 때, 다음 SQL의 결과는?",
   "code": "주문:     (P1, '20270120', 10), (P1, '20270210', 20)\n          -- 상품번호, 주문일자, 수량\n단가이력: (P1, '20270101', '20270131', 100)\n          (P1, '20270201', '99991231', 120)\n          -- 상품번호, 시작일자, 종료일자, 단가\n\nselect sum(o.수량 * h.단가)\nfrom   주문 o, 단가이력 h\nwhere  h.상품번호 = o.상품번호\nand    o.주문일자 between h.시작일자 and h.종료일자",
   "choices": [
    "3,400",
    "3,000",
    "3,600",
    "6,600"
   ],
   "answer": 0,
   "explanation": "1월 20일 주문은 단가 100이 적용되어 10 × 100 = 1,000이고, 2월 10일 주문은 단가 120이 적용되어 20 × 120 = 2,400이다. 합계는 3,400이다. 3,000은 모두 단가 100을, 3,600은 모두 단가 120을 적용한 값이고, 6,600은 날짜 조건 없이 조인한 값이다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u04-c05-q4",
   "conceptId": "qp3-u04-c05",
   "type": "mc",
   "stem": "작업지시는 구분이 'A'이면 개통신청, 'B'이면 장애접수에 연결된다. 개통번호와 장애번호에는 같은 값이 있을 수 있다. 모든 작업지시를 올바른 상대와 연결하는 조인 조건은?",
   "code": "select w.작업번호, a.신청내용, b.장애내용\nfrom   작업지시 w, 개통신청 a, 장애접수 b\nwhere  ...",
   "choices": [
    "`a.개통번호(+) = w.접수번호 and b.장애번호(+) = w.접수번호`",
    "`a.개통번호 = decode(w.구분,'A',w.접수번호) and b.장애번호 = decode(w.구분,'B',w.접수번호)`",
    "`a.개통번호(+) = decode(w.구분,'A',w.접수번호) and b.장애번호(+) = decode(w.구분,'B',w.접수번호)`",
    "`a.개통번호 = w.접수번호 and b.장애번호 = w.접수번호`"
   ],
   "answer": 2,
   "explanation": "작업지시 하나는 둘 중 한쪽에만 연결되므로 양쪽 모두 Outer 조인이어야 행이 사라지지 않는다. DECODE로 구분을 확인하지 않으면 번호가 같은 엉뚱한 쪽과도 이어진다. (+) 없이 DECODE를 쓰면 한쪽이 항상 NULL이라 조인에 실패해 결과가 0건이 된다.",
   "difficulty": 3
  },
  {
   "id": "qp3-u04-c05-q5",
   "conceptId": "qp3-u04-c05",
   "type": "mc",
   "stem": "상품별 판매수량을 구하는 다음 SQL에서, 집계를 먼저 하는 형태로 바꾸면 얻는 효과로 가장 적절한 것은? (주문상세 200만 건, 상품 2,000건이며 모든 상품이 팔렸다)",
   "code": "select p.상품번호, p.상품명, sum(d.수량)\nfrom   주문상세 d, 상품 p\nwhere  p.상품번호 = d.상품번호\ngroup  by p.상품번호, p.상품명",
   "choices": [
    "주문상세를 읽지 않아도 되므로 I/O가 2,000건 분량으로 줄어든다",
    "GROUP BY가 필요 없어져 소트나 해시 집계가 사라진다",
    "상품명이 같은 상품을 하나로 합쳐 결과 건수가 줄어든다",
    "상품과 조인하는 건수가 200만 건에서 2,000건으로 줄어든다"
   ],
   "answer": 3,
   "explanation": "상품번호로 먼저 집계하면 주문상세 200만 건이 상품별 2,000건으로 줄어 그만큼만 상품과 조인하면 된다. 주문상세는 여전히 모두 읽어야 하고 GROUP BY도 그대로 필요하다. 결과는 상품번호별로 나오므로 건수는 변하지 않는다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u04-c05-q6",
   "conceptId": "qp3-u04-c05",
   "type": "short",
   "stem": "인덱스만 읽어 최근 글 10건을 고른 뒤, 그 10건만 게시글 테이블에서 읽으려 한다. 빈칸 ①, ②를 채우시오.",
   "code": "-- 인덱스: [게시판, 등록일시]\nselect t.*\nfrom  (select rid\n       from  (select ( ① ) as rid from 게시글\n              where 게시판 = :b order by 등록일시 desc)\n       where rownum <= ( ② )) x, 게시글 t\nwhere  t.( ① ) = x.rid\norder  by t.등록일시 desc",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "rowid"
    ],
    [
     "10"
    ]
   ],
   "explanation": "안쪽에서 ROWID만 얻으면 인덱스 [게시판, 등록일시]만으로 정렬과 선별을 끝낼 수 있다. 그 ROWID로 같은 테이블을 다시 조인하면 테이블 랜덤 액세스는 최종 10건에서만 일어난다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u05-c01-q1",
   "conceptId": "qp3-u05-c01",
   "type": "mc",
   "stem": "주문 테이블은 200만 건이고, 주문상태의 NDV는 5, 배송지역의 NDV는 40이다. 히스토그램이 없고 NULL도 없을 때, 옵티마이저가 예상하는 `주문상태 = :s and 배송지역 = :r` 의 카디널리티는?",
   "choices": [
    "50,000건",
    "10,000건",
    "400,000건",
    "44,444건"
   ],
   "answer": 1,
   "explanation": "각 조건의 선택도는 1/5과 1/40이고, 서로 독립이라고 보아 곱한다. 2,000,000 × 1/5 × 1/40 = 10,000건이다. 50,000건은 배송지역만, 400,000건은 주문상태만 적용한 값이다.",
   "difficulty": 1
  },
  {
   "id": "qp3-u05-c01-q2",
   "conceptId": "qp3-u05-c01",
   "type": "mc",
   "stem": "주문상태 칼럼에는 값이 6종뿐이고 '완료'가 전체의 97%를 차지한다. 기본 설정으로 이 칼럼의 히스토그램을 만들면 어떤 종류가 되며, 효과는 무엇인가?",
   "choices": [
    "하이브리드 히스토그램이 되고, 모든 값의 선택도를 1/6로 본다",
    "높이균형 히스토그램이 되고, '완료'만 버킷에서 빠진다",
    "도수분포 히스토그램이 되고, 값마다 실제 건수에 가까운 예측을 할 수 있다",
    "값이 254종보다 적어 히스토그램이 만들어지지 않는다"
   ],
   "answer": 2,
   "explanation": "NDV 6이 기본 버킷 수 254보다 작으므로 값마다 버킷이 하나씩 배정되는 도수분포 히스토그램이 된다. 그러면 '완료'는 97%, 나머지는 적은 건수로 구분해 예측할 수 있다. 하이브리드와 높이균형은 NDV가 버킷 수보다 많을 때의 방식이다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u05-c01-q3",
   "conceptId": "qp3-u05-c01",
   "type": "mc",
   "stem": "10,000건인 테이블의 등급 칼럼에 도수분포 히스토그램이 아래와 같이 저장되어 있다. 옵티마이저가 예상하는 `등급 = 20` 의 카디널리티는?",
   "code": "ENDPOINT_NUMBER  ENDPOINT_VALUE\n---------------  --------------\n            200              10\n           9200              20\n          10000              30",
   "choices": [
    "9,000건",
    "9,200건",
    "3,333건",
    "800건"
   ],
   "answer": 0,
   "explanation": "도수분포 히스토그램의 ENDPOINT_NUMBER는 누적 건수이므로 앞 버킷과의 차이가 그 값의 건수다. 9,200 - 200 = 9,000건이다. 9,200은 누적값을 그대로 읽은 것이고, 3,333은 히스토그램 없이 1/NDV로 계산한 값이며, 800은 등급 30의 건수다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u05-c01-q4",
   "conceptId": "qp3-u05-c01",
   "type": "mc",
   "stem": "최적화 목표에 대한 설명으로 옳은 것은?",
   "choices": [
    "ALL_ROWS는 전체 처리 대신 첫 행의 응답 시간을 가장 짧게 하는 것을 목표로 한다",
    "FIRST_ROWS_10을 쓰면 결과가 10건으로 제한되어 나머지는 조회되지 않는다",
    "FIRST_ROWS_10으로 고른 계획은 끝까지 다 읽으면 ALL_ROWS보다 느릴 수 있다",
    "ALL_ROWS는 통계정보를 쓰지 않고 정해진 우선순위로 실행계획을 고른다"
   ],
   "answer": 2,
   "explanation": "FIRST_ROWS_n은 처음 n건의 응답 속도를 목표로 하므로 소트를 생략하는 인덱스 경로 등을 고른다. 결과를 끝까지 읽으면 전체 자원을 최소로 하는 ALL_ROWS보다 불리할 수 있다. 결과 건수를 제한하지는 않는다. 우선순위로 고르는 것은 규칙기반 옵티마이저다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u05-c01-q5",
   "conceptId": "qp3-u05-c01",
   "type": "mc",
   "stem": "통계정보와 옵티마이저에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "두 SQL의 비용을 비교하면 어느 쪽이 더 빨리 끝나는지 정확히 알 수 있다",
    "서로 관련된 두 칼럼의 조건을 함께 쓰면 카디널리티를 실제보다 작게 예측할 수 있다",
    "통계를 새로 수집하면 SQL을 고치지 않아도 실행계획이 바뀔 수 있다",
    "데이터가 하루에도 크게 변하는 테이블은 통계를 고정하거나 동적 통계를 쓰는 방법이 있다"
   ],
   "answer": 0,
   "explanation": "비용은 같은 SQL의 여러 실행계획을 비교하려는 내부 수치다. 서로 다른 SQL의 비용을 비교해 수행 시간을 판단할 수 없고, 비용이 낮다고 반드시 빠른 것도 아니다. 칼럼이 서로 독립이라고 보고 선택도를 곱하기 때문에 상관관계가 있으면 예측이 작아진다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u05-c01-q6",
   "conceptId": "qp3-u05-c01",
   "type": "short",
   "stem": "아래 통계와 비용 식을 이용해 인덱스를 거쳐 테이블을 읽는 예상 I/O 비용을 정수로 쓰시오.",
   "code": "비용 = BLEVEL + (리프 블록 수 × 선택도)\n             + (클러스터링 팩터 × 선택도)\n\nBLEVEL            = 2\n리프 블록 수       = 1,000\n클러스터링 팩터    = 20,000\n선택도             = 0.01",
   "answers": [
    [
     "212"
    ]
   ],
   "explanation": "2 + 1,000 × 0.01 + 20,000 × 0.01 = 2 + 10 + 200 = 212이다. 테이블을 읽는 비용인 클러스터링 팩터 부분이 대부분을 차지한다. 클러스터링 팩터가 테이블 블록 수에 가까울수록 인덱스 경로의 비용이 낮아진다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u05-c02-q1",
   "conceptId": "qp3-u05-c02",
   "type": "mc",
   "stem": "CURSOR_SHARING이 EXACT일 때, 한 세션이 다음 SQL 5개를 차례로 실행했다. 라이브러리 캐시가 비어 있었다면 하드 파싱은 몇 번 일어나는가?",
   "code": "select * from 고객 where 고객번호 = 100\nSELECT * FROM 고객 WHERE 고객번호 = 100\nselect * from 고객 where 고객번호 = 200\nselect /* 조회 */ * from 고객 where 고객번호 = 100\nselect * from 고객 where 고객번호 = 100",
   "choices": [
    "5번",
    "3번",
    "2번",
    "4번"
   ],
   "answer": 3,
   "explanation": "첫 번째와 다섯 번째는 글자까지 똑같아 커서를 공유한다. 두 번째는 대소문자가, 세 번째는 리터럴 값이, 네 번째는 주석이 달라 각각 새로 하드 파싱한다. 따라서 모두 4번이다. 의미가 같아도 문장이 다르면 다른 SQL로 본다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u05-c02-q2",
   "conceptId": "qp3-u05-c02",
   "type": "mc",
   "stem": "주문상태가 '취소'인 행은 0.1%, '완료'인 행은 95%이고 히스토그램이 있다. 바인드 변수를 쓰는 SQL이 '취소'로 처음 하드 파싱되었다. Bind Peeking만 작동할 때 이어서 '완료'로 실행하면?",
   "choices": [
    "'완료' 값을 다시 들여다보고 전체 스캔 계획을 새로 만든다",
    "'취소'에 맞춘 인덱스 계획을 그대로 써서 비효율이 생길 수 있다",
    "값이 달라졌으므로 커서를 공유하지 못하고 오류가 난다",
    "히스토그램을 쓸 수 없어 두 값 모두 평균 선택도로 계획을 만든다"
   ],
   "answer": 1,
   "explanation": "Bind Peeking은 하드 파싱할 때만 값을 들여다본다. 두 번째 실행은 소프트 파싱이므로 첫 값 '취소'에 맞춘 인덱스 계획을 그대로 쓰고, 95%를 인덱스로 읽어 느려질 수 있다. 이런 부작용을 줄이려고 나온 기능이 적응적 커서 공유다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u05-c02-q3",
   "conceptId": "qp3-u05-c02",
   "type": "mc",
   "stem": "적응적 커서 공유(Adaptive Cursor Sharing)에 대한 설명으로 옳은 것은?",
   "choices": [
    "모든 SQL의 리터럴을 시스템이 만든 바인드 변수로 바꾸는 기능이다",
    "bind-aware가 된 커서는 바인드 값의 선택도에 맞는 실행계획을 골라 쓴다",
    "bind-sensitive가 되면 그 커서는 더 이상 다른 세션과 공유되지 않는다",
    "첫 실행부터 값마다 가장 알맞은 계획을 보장하므로 느린 실행이 생기지 않는다"
   ],
   "answer": 1,
   "explanation": "bind-sensitive는 값에 따라 계획이 달라질 수 있어 지켜보는 상태이고, bind-aware가 되면 값의 선택도에 따라 알맞은 계획을 고른다. 실행 통계의 차이를 겪은 뒤에 바뀌므로 처음에는 느린 실행이 있을 수 있다. 리터럴을 바인드 변수로 바꾸는 것은 CURSOR_SHARING = FORCE이다.",
   "difficulty": 3
  },
  {
   "id": "qp3-u05-c02-q4",
   "conceptId": "qp3-u05-c02",
   "type": "mc",
   "stem": "바인드 변수 대신 리터럴 상수를 쓰는 것이 더 나을 수 있는 경우는?",
   "choices": [
    "초당 수백 번 실행되며 고객번호로 한 건을 찾는 온라인 SQL",
    "로그인할 때마다 사용자 아이디를 조건으로 한 건을 찾는 SQL",
    "주문을 등록할 때마다 값만 바꾸어 실행되는 INSERT 문",
    "하루 한 번 수십 분간 실행되며 치우친 칼럼을 조건으로 쓰는 분석 SQL"
   ],
   "answer": 3,
   "explanation": "오래 걸리고 드물게 실행되는 SQL은 파싱 비용의 비중이 매우 작다. 리터럴을 쓰면 옵티마이저가 히스토그램으로 실제 값의 분포를 반영해 더 나은 계획을 만들 수 있다. 나머지는 매우 자주 실행되므로 리터럴을 쓰면 하드 파싱이 크게 늘어난다.",
   "difficulty": 1
  },
  {
   "id": "qp3-u05-c02-q5",
   "conceptId": "qp3-u05-c02",
   "type": "mc",
   "stem": "다음 트레이스에 대한 해석으로 옳은 것은?",
   "code": "call     count     cpu   elapsed   disk   query  current   rows\n-------  -----  ------  --------  -----  ------  -------  -----\nParse        1    0.00      0.00      0       0        0      0\nExecute   5000    0.18      0.19      0       0        0      0\nFetch     5000    0.21      0.22      0   20000        0   5000\n-------  -----  ------  --------  -----  ------  -------  -----\ntotal    10001    0.39      0.41      0   20000        0   5000\n\nMisses in library cache during parse: 1",
   "choices": [
    "커서를 닫지 않고 재사용해 Parse Call이 한 번만 발생했다",
    "실행할 때마다 하드 파싱이 일어나 5,000번 최적화했다",
    "세션 커서 캐싱만 적용되어 Parse Call이 실행 횟수만큼 발생했다",
    "바인드 변수를 쓰지 않아 커서 5,000개가 만들어졌다"
   ],
   "answer": 0,
   "explanation": "Parse가 1번이고 Execute가 5,000번이므로 한 번 파싱한 커서를 닫지 않고 계속 실행한 것이다. 이것이 애플리케이션 커서 캐싱이다. 세션 커서 캐싱만 적용되었다면 Parse도 5,000으로 나타난다. 라이브러리 캐시 미스가 1이므로 하드 파싱은 한 번뿐이다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u05-c02-q6",
   "conceptId": "qp3-u05-c02",
   "type": "short",
   "stem": "CURSOR_SHARING 파라미터의 두 값이다. 빈칸 ①, ②에 알맞은 값을 영문으로 쓰시오.",
   "code": "( ① ) : 기본값. SQL 문장이 똑같아야 커서를 공유한다.\n( ② ) : 리터럴을 시스템이 만든 바인드 변수로 바꾸어\n        리터럴만 다른 SQL이 커서를 공유하게 한다.",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "exact"
    ],
    [
     "force"
    ]
   ],
   "explanation": "기본값 EXACT는 글자까지 같은 SQL만 커서를 공유한다. FORCE는 리터럴을 시스템이 만든 바인드 변수로 바꾸어 공유를 늘린다. FORCE는 애플리케이션을 고치기 전까지 쓰는 임시 처방으로 본다.",
   "difficulty": 1
  },
  {
   "id": "qp3-u05-c03-q1",
   "conceptId": "qp3-u05-c03",
   "type": "mc",
   "stem": "다음 실행계획에 대한 설명으로 옳은 것은?",
   "code": "select * from 고객 c\nwhere  exists (select /*+ no_unnest */ 1 from 주문 o\n               where o.고객번호 = c.고객번호)\n\n| Id | Operation           | Name    |\n|  0 | SELECT STATEMENT    |         |\n|* 1 |  FILTER             |         |\n|  2 |   TABLE ACCESS FULL | 고객    |\n|* 3 |   INDEX RANGE SCAN  | 주문_X1 |\n\n3 - access(\"O\".\"고객번호\"=:B1)",
   "choices": [
    "서브쿼리가 세미 조인으로 풀려 주문_X1을 먼저 읽었다",
    "서브쿼리 결과를 정렬해 중복을 없앤 뒤 고객과 조인했다",
    "서브쿼리가 풀리지 않아 고객 행마다 주문_X1을 확인한다",
    "고객과 주문을 해시 조인한 결과에서 조건에 맞는 행을 골랐다"
   ],
   "answer": 2,
   "explanation": "FILTER 아래에 자식이 둘이고, Id 3이 바인드 변수처럼 표시된 값(:B1)으로 조회되므로 서브쿼리가 조인으로 풀리지 않은 것이다. 메인 쿼리의 고객을 먼저 읽고 행마다 서브쿼리를 확인한다. 세미 조인이었다면 NESTED LOOPS SEMI나 HASH JOIN SEMI가 나타난다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u05-c03-q2",
   "conceptId": "qp3-u05-c03",
   "type": "mc",
   "stem": "다음 실행계획에서 알 수 있는 내용으로 옳은 것은?",
   "code": "select * from 고객 c\nwhere  exists (select 1 from 주문 o\n               where o.고객번호 = c.고객번호)\n\n| Id | Operation            | Name |\n|  0 | SELECT STATEMENT     |      |\n|* 1 |  HASH JOIN SEMI      |      |\n|  2 |   TABLE ACCESS FULL  | 고객 |\n|  3 |   TABLE ACCESS FULL  | 주문 |",
   "choices": [
    "EXISTS 서브쿼리가 필터로 처리되어 고객 한 건마다 주문을 전체 스캔했다",
    "고객 한 건이 주문 건수만큼 늘어난 뒤 중복이 제거되었다",
    "주문이 없는 고객만 결과로 남는다",
    "EXISTS 서브쿼리가 Unnesting되었고, 고객마다 짝이 되는 주문을 하나만 찾으면 된다"
   ],
   "answer": 3,
   "explanation": "HASH JOIN SEMI는 EXISTS나 IN 서브쿼리가 세미 조인으로 풀린 것이다. 세미 조인은 짝이 하나라도 있으면 그 고객을 한 번만 내보내므로 행이 늘어나지 않는다. 필터로 처리되었다면 FILTER가 보이고, 짝이 없는 행만 남기는 것은 안티 조인(ANTI)이다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u05-c03-q3",
   "conceptId": "qp3-u05-c03",
   "type": "mc",
   "stem": "메인 쿼리와의 뷰 머징이 불가능한 인라인 뷰는?",
   "choices": [
    "두 테이블을 등치 조건으로 조인하기만 한 인라인 뷰",
    "두 테이블의 조회 결과를 UNION으로 합친 인라인 뷰",
    "한 테이블에서 상태 조건으로 행만 거른 인라인 뷰",
    "고객번호로 GROUP BY하여 합계를 구한 인라인 뷰"
   ],
   "answer": 1,
   "explanation": "UNION 같은 집합 연산자가 있는 뷰는 메인 쿼리와 한 블록으로 합칠 수 없다. 조건과 조인만 있는 단순 뷰는 보통 자동으로 머징된다. GROUP BY가 있는 뷰는 복합 뷰 머징 대상으로, 비용을 비교해 머징할 수 있다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u05-c03-q4",
   "conceptId": "qp3-u05-c03",
   "type": "mc",
   "stem": "부서번호 10, 20, 30인 부서가 있고, 사원은 10번 부서에 3명, 20번 부서에 1명 있다. 다음 SQL을 옵티마이저가 조인으로 바꿀 때에 대한 설명으로 옳은 것은?",
   "code": "select * from 부서\nwhere  부서번호 in (select 부서번호 from 사원)",
   "choices": [
    "사원이 M쪽 집합이라도 단순 Inner 조인과 결과가 같아 그대로 4건을 돌려준다",
    "사원이 M쪽 집합이면 조인으로 바꿀 수 없어 항상 필터 방식으로만 처리한다",
    "단순 Inner 조인은 4건이 되므로, 중복을 없애고 조인하거나 세미 조인한다",
    "Outer 조인으로 바꾸어 사원이 없는 30번 부서까지 3건을 돌려준다"
   ],
   "answer": 2,
   "explanation": "IN 서브쿼리의 올바른 결과는 사원이 있는 10번과 20번, 2건이다. 단순 조인하면 10번 부서가 3번 나와 4건이 된다. 그래서 서브쿼리 쪽을 SORT UNIQUE 등으로 줄인 뒤 조인하거나 세미 조인을 쓴다. M쪽 집합이라고 해서 Unnesting이 불가능한 것은 아니다.",
   "difficulty": 3
  },
  {
   "id": "qp3-u05-c03-q5",
   "conceptId": "qp3-u05-c03",
   "type": "mc",
   "stem": "고객번호가 1, 2, 3인 고객 테이블과, 고객번호 값이 1과 NULL인 탈퇴 테이블이 있다. 두 SQL의 결과 건수는?",
   "code": "SQL1: select * from 고객\n      where  고객번호 not in (select 고객번호 from 탈퇴)\n\nSQL2: select * from 고객 c\n      where  not exists (select 1 from 탈퇴 t\n                         where t.고객번호 = c.고객번호)",
   "choices": [
    "SQL1은 0건, SQL2는 2건",
    "SQL1은 2건, SQL2는 2건",
    "SQL1은 2건, SQL2는 0건",
    "SQL1은 0건, SQL2는 0건"
   ],
   "answer": 0,
   "explanation": "NOT IN은 고객번호 <> 1 AND 고객번호 <> NULL과 같아서, NULL 비교가 참이 될 수 없으므로 어떤 행도 통과하지 못한다. NOT EXISTS는 짝이 있는지만 확인하므로 NULL 행은 아무와도 짝이 되지 않고, 고객 2와 3이 나온다. NOT IN을 쓰려면 서브쿼리에 IS NOT NULL 조건을 더한다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u05-c03-q6",
   "conceptId": "qp3-u05-c03",
   "type": "short",
   "stem": "서브쿼리를 조인으로 풀지 않고 필터로 두되, 주문상세와 조인하기 전에 먼저 확인하게 하려 한다. 힌트 이름 ①(풀지 않게 함), ②(먼저 확인하게 함)를 쓰시오.",
   "code": "select /*+ leading(o) use_nl(d) */ sum(d.금액)\nfrom   주문 o, 주문상세 d\nwhere  d.주문번호 = o.주문번호\nand    exists (select /*+ ( ① ) ( ② ) */ 1\n               from 고객 c\n               where c.고객번호 = o.고객번호\n               and   c.등급 = 'V')",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "no_unnest"
    ],
    [
     "push_subq"
    ]
   ],
   "explanation": "no_unnest는 서브쿼리를 조인으로 풀지 못하게 하고, push_subq는 풀지 않은 서브쿼리를 가능한 한 먼저 확인하게 한다. push_subq는 Unnesting되지 않은 서브쿼리에만 효과가 있으므로 둘을 함께 쓴다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u05-c04-q1",
   "conceptId": "qp3-u05-c04",
   "type": "mc",
   "stem": "다음 실행계획에 대한 설명으로 옳은 것은?",
   "code": "| Id | Operation                         | Name    |\n|  0 | SELECT STATEMENT                  |         |\n|  1 |  NESTED LOOPS                     |         |\n|  2 |   TABLE ACCESS BY INDEX ROWID     | 고객    |\n|* 3 |    INDEX RANGE SCAN               | 고객_X1 |\n|  4 |   VIEW PUSHED PREDICATE           |         |\n|* 5 |    FILTER                         |         |\n|  6 |     SORT AGGREGATE                |         |\n|  7 |      TABLE ACCESS BY INDEX ROWID  | 주문    |\n|* 8 |       INDEX RANGE SCAN            | 주문_X1 |\n\n3 - access(\"C\".\"가입일자\">=:DT)\n5 - filter(COUNT(*)>0)\n8 - access(\"고객번호\"=\"C\".\"고객번호\")",
   "choices": [
    "주문 전체를 먼저 집계한 뒤 고객과 해시 조인했다",
    "뷰가 머징되어 고객과 주문을 조인한 뒤 한꺼번에 집계했다",
    "고객 행마다 고객번호를 뷰 안으로 넣어 그 고객의 주문만 집계했다",
    "집계 결과를 모두 정렬해 두고 고객과 소트 머지 조인했다"
   ],
   "answer": 2,
   "explanation": "VIEW PUSHED PREDICATE는 조인 조건이 뷰 안으로 들어갔다는 뜻이다. Id 8의 액세스 조건이 고객의 고객번호를 쓰므로 고객마다 해당 주문만 읽어 집계한다. 뷰가 머징되었다면 VIEW 오퍼레이션이 없어야 하고, 전체 집계라면 주문을 고객번호 조건 없이 읽는다.",
   "difficulty": 3
  },
  {
   "id": "qp3-u05-c04-q2",
   "conceptId": "qp3-u05-c04",
   "type": "mc",
   "stem": "고객 1, 2, 3이 있고 주문은 고객 1의 '완료' 1건, 고객 2의 '취소' 1건뿐이다. 다음 SQL에 대한 설명으로 옳은 것은?",
   "code": "select c.고객번호, o.상태\nfrom   고객 c left outer join 주문 o\n       on o.고객번호 = c.고객번호\nwhere  o.상태 = '완료'",
   "choices": [
    "결과는 1건이며, 옵티마이저가 Inner 조인으로 바꾸어도 결과가 같다",
    "결과는 3건이며, 주문이 없는 고객도 NULL로 나온다",
    "결과는 2건이며, '취소' 주문의 고객은 상태가 NULL로 나온다",
    "결과는 1건이지만, Inner 조인으로 바꾸면 0건이 된다"
   ],
   "answer": 0,
   "explanation": "Outer 조인 뒤 WHERE에서 o.상태 = '완료'를 확인하면 고객 2는 '취소'라서, 고객 3은 NULL이라서 탈락해 고객 1만 남는다. 짝이 없는 행이 모두 사라지므로 Inner 조인과 결과가 같고, 옵티마이저는 이렇게 바꿀 수 있다. 고객을 모두 남기려면 상태 조건을 ON 절에 써야 한다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u05-c04-q3",
   "conceptId": "qp3-u05-c04",
   "type": "mc",
   "stem": "다음 SQL에서 조건절 이행(Transitive)이 일어나면 추가되는 조건은?",
   "code": "select *\nfrom   부서 d, 사원 e\nwhere  e.부서번호 = d.부서번호\nand    d.부서번호 = 30\nand    e.급여 >= 5000",
   "choices": [
    "`e.급여 >= 5000`",
    "`d.지역 = '서울'`",
    "`d.부서번호 = e.급여`",
    "`e.부서번호 = 30`"
   ],
   "answer": 3,
   "explanation": "d.부서번호 = e.부서번호이고 d.부서번호 = 30이므로 e.부서번호 = 30도 성립한다. 이 조건이 추가되면 사원 테이블도 30번 부서만 읽고 조인할 수 있다. 나머지는 SQL에 이미 있거나 주어진 조건에서 이끌어 낼 수 없는 조건이다.",
   "difficulty": 1
  },
  {
   "id": "qp3-u05-c04-q4",
   "conceptId": "qp3-u05-c04",
   "type": "mc",
   "stem": "뷰 v에 대해 `select * from v where 부서번호 = 20` 을 실행한다. 조건을 뷰 안으로 밀어 넣어도 결과가 달라지지 않는 것은?",
   "choices": [
    "`rank() over (order by 급여 desc)` 를 구하는 뷰",
    "`rank() over (partition by 부서번호 order by 급여 desc)` 를 구하는 뷰",
    "`rank() over (partition by 직급 order by 급여 desc)` 를 구하는 뷰",
    "급여 순으로 정렬한 집합에서 `rownum <= 100` 으로 자른 뷰"
   ],
   "answer": 1,
   "explanation": "PARTITION BY에 부서번호가 있으면 순위가 부서 안에서만 정해지므로, 20번 부서만 먼저 걸러도 순위가 같다. 전체 순위나 직급별 순위는 다른 부서의 행이 빠지면 값이 달라진다. ROWNUM으로 자른 뷰는 먼저 걸러 내면 전체 상위 100명이 20번 부서의 상위 100명으로 바뀐다.",
   "difficulty": 3
  },
  {
   "id": "qp3-u05-c04-q5",
   "conceptId": "qp3-u05-c04",
   "type": "mc",
   "stem": "OR 조건을 UNION ALL로 나누려고 한다. 직무에 NULL이 있을 수 있을 때, 원래 SQL과 결과가 같아지도록 두 번째 가지에 더할 조건은?",
   "code": "-- 원래 SQL\nselect * from 사원 where 직무 = '사무' or 부서번호 = 20\n\n-- 바꾼 SQL\nselect * from 사원 where 직무 = '사무'\nunion all\nselect * from 사원 where 부서번호 = 20 and ( ? )",
   "choices": [
    "`직무 <> '사무'`",
    "`lnnvl(직무 = '사무')`",
    "`직무 is not null`",
    "`nvl(직무, '사무') <> '사무'`"
   ],
   "answer": 1,
   "explanation": "LNNVL은 조건이 거짓이거나 알 수 없을 때 참이므로, 첫 가지에서 나온 행만 빠지고 직무가 NULL인 행은 남는다. `직무 <> '사무'` 와 `nvl(직무, '사무') <> '사무'` 는 직무가 NULL인 20번 부서 사원을 빠뜨린다. `직무 is not null` 은 NULL 행을 빠뜨리고 중복도 막지 못한다.",
   "difficulty": 3
  },
  {
   "id": "qp3-u05-c04-q6",
   "conceptId": "qp3-u05-c04",
   "type": "short",
   "stem": "빈칸 ①에는 뷰를 머징하지 않은 채 조인 조건을 뷰 안으로 밀어 넣게 하는 힌트를, ②에는 OR-Expansion을 하지 못하게 하는 힌트를 쓰시오.",
   "code": "select /*+ leading(c) use_nl(v) no_merge(v) ( ① )(v) */ *\nfrom   고객 c,\n       (select 고객번호, sum(금액) 합계\n        from   주문 group by 고객번호) v\nwhere  c.가입일자 >= :dt\nand    v.고객번호 = c.고객번호\n\nselect /*+ ( ② ) */ * from 사원\nwhere  직무 = '사무' or 부서번호 = 20",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "push_pred"
    ],
    [
     "no_expand", "no_or_expand"
    ]
   ],
   "explanation": "push_pred는 조인 조건을 뷰 안으로 밀어 넣도록 유도하며, 뷰가 머징되면 밀어 넣을 뷰가 없어지므로 no_merge와 함께 쓴다. OR-Expansion은 use_concat으로 유도하고 no_expand로 막는다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u06-c01-q1",
   "conceptId": "qp3-u06-c01",
   "type": "mc",
   "stem": "다음 실행계획의 오퍼레이션 가운데, 이름에 SORT가 있지만 실제로는 데이터를 정렬하지 않는 것은?",
   "choices": [
    "SORT ORDER BY",
    "SORT UNIQUE",
    "SORT JOIN",
    "SORT AGGREGATE"
   ],
   "answer": 3,
   "explanation": "SORT AGGREGATE는 GROUP BY 없이 전체 행의 합계나 최댓값 등을 구할 때 나타난다. 읽으면서 값을 누적하기만 하므로 정렬하지 않는다. SORT ORDER BY는 정렬 출력, SORT UNIQUE는 중복 제거, SORT JOIN은 소트 머지 조인을 위해 정렬한다.",
   "difficulty": 1
  },
  {
   "id": "qp3-u06-c01-q2",
   "conceptId": "qp3-u06-c01",
   "type": "mc",
   "stem": "결제 테이블의 PK는 결제번호이고, 한 주문에 결제가 여러 건일 수 있다. UNION을 UNION ALL로 바꾸어도 결과가 항상 같은 것은?",
   "choices": [
    "`select 결제번호, 금액 ... where 수단 = '카드'` 와 `select 결제번호, 금액 ... where 수단 = '현금'`",
    "`select 주문번호, 금액 ... where 수단 = '카드'` 와 `select 주문번호, 금액 ... where 수단 = '현금'`",
    "`select 결제번호, 금액 ... where 결제일자 = :d` 와 `select 결제번호, 금액 ... where 승인일자 = :d`",
    "`select 수단, 금액 ... where 수단 = '카드'` 와 `select 수단, 금액 ... where 수단 = '현금'`"
   ],
   "answer": 0,
   "explanation": "두 집합의 조건이 서로 겹치지 않고 SELECT 절에 PK가 있으면 집합 사이에도, 집합 안에도 중복이 없다. 주문번호와 금액만 고르면 같은 주문의 같은 금액 결제가 중복될 수 있고, 수단과 금액만 골라도 마찬가지다. 결제일자와 승인일자 조건은 한 행이 둘 다 만족할 수 있어 겹친다.",
   "difficulty": 3
  },
  {
   "id": "qp3-u06-c01-q3",
   "conceptId": "qp3-u06-c01",
   "type": "mc",
   "stem": "주문상품 100만 건을 상품번호 순으로 정렬해 한 줄에 120바이트인 문자열로 파일에 쓰려고 한다. SQL1은 DB에서 가공까지 하고, SQL2는 원래 칼럼만 받아 프로그램에서 가공한다. 세 칼럼의 원래 길이는 모두 합쳐 평균 40바이트이고, 두 SQL 모두 정렬 작업이 일어난다. 옳은 설명은?",
   "code": "SQL1:\nselect lpad(상품번호, 30) || lpad(상품명, 60) || lpad(고객번호, 30)\nfrom   주문상품\norder  by 상품번호\n\nSQL2:  -- 120바이트로 만드는 가공은 결과를 받은 프로그램에서 한다\nselect 상품번호, 상품명, 고객번호\nfrom   주문상품\norder  by 상품번호",
   "choices": [
    "SQL1은 가공한 문자열 하나만 정렬하므로 Sort Area를 더 적게 쓴다",
    "두 SQL은 정렬 건수가 같으므로 Sort Area 사용량도 같다",
    "SQL2는 가공하기 전의 짧은 값을 정렬하므로 Sort Area를 더 적게 쓴다",
    "SQL2는 칼럼이 세 개라 정렬이 세 번 일어나므로 Sort Area를 더 많이 쓴다"
   ],
   "answer": 2,
   "explanation": "정렬 공간은 건수와 한 행의 길이에 비례한다. SQL1은 120바이트로 늘어난 문자열을 Sort Area에 담지만, SQL2는 원래 칼럼 40바이트만 정렬하고 가공은 정렬이 끝난 뒤에 한다. 건수가 같아도 한 행의 길이가 다르므로 사용량은 다르다. 칼럼이 여러 개여도 정렬은 상품번호 기준으로 한 번만 일어난다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u06-c01-q4",
   "conceptId": "qp3-u06-c01",
   "type": "mc",
   "stem": "정렬 작업의 수행 방식에 대한 설명으로 옳은 것은?",
   "choices": [
    "Optimal은 정렬 집합을 모두 디스크에 저장해 메모리를 아끼는 방식이다",
    "Multipass는 여러 프로세스가 나누어 정렬하므로 가장 빠른 방식이다",
    "Onepass는 메모리 안에서만 정렬을 끝내는 방식이다",
    "Onepass는 정렬 집합을 디스크에 한 번 썼다가 읽어 마치는 방식이다"
   ],
   "answer": 3,
   "explanation": "Optimal은 메모리 안에서 끝나는 가장 좋은 경우이고, Onepass는 디스크에 한 번 쓰고 읽는 경우다. Multipass는 작업 공간이 너무 작아 디스크에 여러 번 쓰고 읽는 경우로 가장 느리다. 병렬 처리와는 관계없는 구분이다.",
   "difficulty": 1
  },
  {
   "id": "qp3-u06-c01-q5",
   "conceptId": "qp3-u06-c01",
   "type": "mc",
   "stem": "한 번이라도 주문된 상품의 번호와 이름을 중복 없이 조회하는 다음 SQL을, 중복 제거 작업 없이 같은 결과가 나오게 바꾼 것은? (상품번호는 상품의 PK)",
   "code": "select distinct p.상품번호, p.상품명\nfrom   상품 p, 주문상세 d\nwhere  d.상품번호 = p.상품번호\n\n-- 보기의 SELECT 절은 모두 select p.상품번호, p.상품명",
   "choices": [
    "`from 상품 p, 주문상세 d where d.상품번호 = p.상품번호`",
    "`from 상품 p where exists (select 1 from 주문상세 d where d.상품번호 = p.상품번호)`",
    "`from 상품 p left join 주문상세 d on d.상품번호 = p.상품번호`",
    "`from 상품 p where not exists (select 1 from 주문상세 d where d.상품번호 = p.상품번호)`"
   ],
   "answer": 1,
   "explanation": "EXISTS는 상품마다 짝이 되는 주문상세가 하나만 있으면 그 상품을 한 번 내보내므로 DISTINCT가 필요 없다. 단순 조인은 주문 건수만큼 상품이 되풀이된다. Outer 조인은 주문되지 않은 상품까지 나오고, NOT EXISTS는 반대로 주문되지 않은 상품만 나온다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u06-c01-q6",
   "conceptId": "qp3-u06-c01",
   "type": "short",
   "stem": "고객에게 주문이 있는지만 확인하려고 한다. 한 건만 찾으면 멈추도록 빈칸 ①을 채우고, 이때 실행계획에 나타나는 오퍼레이션의 빈칸 ②를 쓰시오.",
   "code": "select 1 from 주문\nwhere  고객번호 = :cust\nand    ( ① ) <= 1\n\nCOUNT ( ② )\n  INDEX RANGE SCAN 주문_X1",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "rownum"
    ],
    [
     "stopkey"
    ]
   ],
   "explanation": "존재 여부만 알면 되므로 전체를 셀 필요가 없다. ROWNUM <= 1을 쓰면 첫 건을 찾자마자 멈추고, 실행계획에는 COUNT STOPKEY가 나타난다. count(*)로 전체를 세면 해당 고객의 주문을 모두 읽는다.",
   "difficulty": 1
  }
 ]
}
);
