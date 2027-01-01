window.BB_CONTENT.push(
{
 "file": "qp3-a",
 "concepts": [
  {
   "id": "qp3-u01-c01",
   "summary": "Oracle은 디스크의 파일 집합인 데이터베이스와, 메모리(SGA)와 백그라운드 프로세스로 이루어진 인스턴스로 나뉜다. 프로세스별 역할, 블록·익스텐트·세그먼트·테이블스페이스의 관계, Write Ahead Logging과 Fast Commit이 자주 출제된다.",
   "body": "## 데이터베이스와 인스턴스\n- **데이터베이스(Database)**: 디스크에 저장된 파일 집합이다. 데이터 파일, 컨트롤 파일, 온라인 Redo 로그 파일로 이루어진다.\n- **인스턴스(Instance)**: 공유 메모리 영역인 SGA와 백그라운드 프로세스를 합친 것이다. 사용자는 인스턴스를 거쳐 데이터베이스에 접근한다.\n\n보통 인스턴스 하나가 데이터베이스 하나를 연다. RAC(Real Application Clusters)에서는 여러 인스턴스가 데이터베이스 하나를 함께 연다.\n\n## 서버 프로세스\n사용자의 SQL을 파싱하고 실행하며, 필요한 블록을 데이터 파일에서 읽어 버퍼 캐시에 올리고, 결과를 클라이언트에 보낸다.\n\n| 방식 | 특징 |\n|---|---|\n| 전용 서버(Dedicated Server) | 클라이언트 접속 하나에 서버 프로세스 하나가 붙는다 |\n| 공유 서버(Shared Server) | 클라이언트는 디스패처(Dispatcher)에 접속하고, 적은 수의 서버 프로세스를 여러 접속이 나누어 쓴다 |\n\n## 주요 백그라운드 프로세스\n| 프로세스 | 역할 |\n|---|---|\n| DBWn (Database Writer) | 버퍼 캐시의 변경된(Dirty) 버퍼를 데이터 파일에 쓴다 |\n| LGWR (Log Writer) | 로그 버퍼의 Redo를 온라인 Redo 로그 파일에 쓴다 |\n| CKPT (Checkpoint) | 체크포인트 정보를 컨트롤 파일과 데이터 파일 헤더에 기록하고 DBWn에 쓰기를 알린다. 데이터 블록을 직접 쓰지는 않는다 |\n| SMON (System Monitor) | 인스턴스를 시작할 때 필요하면 인스턴스 복구를 하고, 쓰지 않는 임시 세그먼트를 정리한다 |\n| PMON (Process Monitor) | 비정상 종료된 프로세스가 쥐고 있던 Lock과 자원을 해제한다 |\n| ARCn (Archiver) | 가득 찬 온라인 Redo 로그를 아카이브 로그로 복사한다 |\n\nSQL Server에서는 Lazy Writer가 자주 쓰이지 않는 페이지를 내보내 빈 버퍼를 확보하고(Dirty 페이지면 먼저 디스크에 쓴다), Log Writer가 로그를 기록하며, Checkpoint 프로세스가 Dirty 페이지를 디스크에 쓴다. 이름이 같아도 SQL Server의 Checkpoint는 페이지를 직접 쓴다는 점이 Oracle의 CKPT와 다르다.\n\n## 저장 구조\n| 단위 | 뜻 |\n|---|---|\n| 블록(Block) | I/O의 최소 단위. SQL Server는 페이지(Page, 8KB)라고 한다 |\n| 익스텐트(Extent) | 논리적으로 연속된 블록의 묶음. 공간을 할당하는 단위. Oracle은 크기가 다양하고, SQL Server는 8개 페이지(64KB)로 고정이다 |\n| 세그먼트(Segment) | 테이블, 인덱스처럼 저장 공간을 쓰는 오브젝트. 하나 이상의 익스텐트로 이루어진다 |\n| 테이블스페이스(Tablespace) | 세그먼트를 담는 논리적 공간. 하나 이상의 데이터 파일로 이루어진다 |\n\n세그먼트는 한 테이블스페이스에만 속하지만, 그 안의 여러 데이터 파일에 걸쳐 익스텐트를 둘 수 있다. **익스텐트 하나는 데이터 파일 둘에 걸칠 수 없다.**\n\n## 임시 파일과 로그 파일\n- **임시 파일(Temp File)**: 정렬, 해시 작업이 메모리를 넘칠 때 중간 결과를 쓴다. Redo를 생성하지 않는다.\n- **온라인 Redo 로그**: 데이터 변경 기록. 최소 두 개의 파일(그룹)을 번갈아 재사용한다.\n- **아카이브 Redo 로그**: 재사용되기 전에 복사해 둔 온라인 Redo 로그. 디스크 장애 복구에 쓴다.\n\n## Write Ahead Logging과 Fast Commit\n- **Write Ahead Logging(WAL)**: Dirty 버퍼를 데이터 파일에 쓰기 전에, 그 변경에 대한 Redo를 먼저 로그 파일에 써야 한다. SQL Server도 같은 원칙을 쓴다.\n- **Fast Commit**: 커밋할 때 LGWR이 Redo를 로그 파일에 쓰면 커밋이 완료된다. 변경된 데이터 블록은 나중에 DBWn이 모아서 쓴다. 로그는 순차적으로 덧붙여 쓰므로 빠르고, 장애가 나면 Redo로 재현할 수 있어 안전하다.\n\nLGWR은 커밋할 때, 3초마다, 로그 버퍼가 1/3 차거나 1MB가 쌓였을 때, DBWn이 Dirty 버퍼를 쓰기 전에 로그를 기록한다.\n\n> 커밋 시점에 반드시 디스크에 남는 것은 데이터 블록이 아니라 Redo 로그다.",
   "keyPoints": [
    "인스턴스는 SGA와 백그라운드 프로세스이고, 데이터베이스는 데이터 파일·컨트롤 파일·온라인 Redo 로그 파일의 집합이다.",
    "DBWn은 Dirty 버퍼를 데이터 파일에, LGWR은 Redo를 로그 파일에 쓴다. CKPT는 체크포인트 정보를 기록할 뿐 데이터 블록을 쓰지 않는다.",
    "SMON은 인스턴스 복구와 임시 세그먼트 정리, PMON은 비정상 종료된 프로세스의 자원 해제를 맡는다.",
    "익스텐트 하나는 여러 데이터 파일에 걸칠 수 없지만, 세그먼트는 같은 테이블스페이스의 여러 데이터 파일에 걸칠 수 있다.",
    "Write Ahead Logging: 데이터 블록보다 그 변경의 Redo를 먼저 디스크에 기록한다.",
    "Fast Commit: Redo가 로그 파일에 기록되면 커밋이 완료되고, 데이터 블록은 나중에 DBWn이 쓴다."
   ],
   "sources": [
    {
     "title": "Oracle Database 19c Concepts - Process Architecture",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/cncpt/process-architecture.html"
    },
    {
     "title": "Oracle Database 19c Concepts - Logical Storage Structures",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/cncpt/logical-storage-structures.html"
    },
    {
     "title": "Microsoft Learn - SQL Server Writing pages",
     "url": "https://learn.microsoft.com/en-us/sql/relational-databases/writing-pages"
    }
   ]
  },
  {
   "id": "qp3-u01-c02",
   "summary": "Oracle 메모리는 모든 프로세스가 함께 쓰는 SGA와 프로세스마다 따로 갖는 PGA로 나뉜다. 버퍼 캐시·공유 풀·로그 버퍼의 역할, 래치와 버퍼 Lock의 차이, Redo와 Undo의 용도 구분이 출제 대상이다.",
   "body": "## SGA와 PGA\n| 구분 | SGA (System Global Area) | PGA (Program Global Area) |\n|---|---|---|\n| 공유 여부 | 서버 프로세스와 백그라운드 프로세스가 공유 | 프로세스마다 따로 할당, 공유하지 않음 |\n| 주요 내용 | DB 버퍼 캐시, 공유 풀, 로그 버퍼, Large Pool | 정렬 영역(Sort Area), 해시 영역(Hash Area), 바인드 값과 실행 상태를 담는 Private SQL Area |\n| 접근 제어 | 동시에 접근하므로 래치·버퍼 Lock 등 직렬화 장치가 필요 | 혼자 쓰므로 래치가 필요 없어 빠르다 |\n\n## DB 버퍼 캐시\n데이터 파일에서 읽은 블록을 담아 두는 곳이다. 서버 프로세스는 블록을 읽을 때 먼저 버퍼 캐시를 찾고, 없을 때만 디스크에서 읽어 온다.\n\n| 버퍼 상태 | 뜻 |\n|---|---|\n| Free 버퍼 | 비어 있거나, 내용이 데이터 파일과 같아 언제든 덮어써도 되는 버퍼 |\n| Dirty 버퍼 | 변경되었지만 아직 데이터 파일에 기록되지 않은 버퍼. 재사용하려면 먼저 디스크에 써야 한다 |\n| Pinned 버퍼 | 지금 읽거나 고치는 중인 버퍼. 캐시에서 밀려나지 않는다 |\n\n공간이 모자라면 **LRU(Least Recently Used)** 방식으로 오래 쓰이지 않은 블록부터 밀어내어, 자주 쓰는 블록이 캐시에 남게 한다.\n\n## 공유 풀(Shared Pool)\n| 구성 | 저장 내용 |\n|---|---|\n| 라이브러리 캐시 | SQL 공유 커서(파싱 결과와 실행계획), PL/SQL 실행 코드 |\n| 딕셔너리 캐시(로우 캐시) | 테이블, 칼럼, 사용자, 권한 같은 데이터 딕셔너리 정보 |\n\n## 로그 버퍼(Redo Log Buffer)\n변경 내역인 Redo를 로그 파일에 쓰기 전에 모아 두는 순환 버퍼다. LGWR이 온라인 Redo 로그로 내려쓴다.\n\n## 래치와 버퍼 Lock\n- **래치(Latch)**: 해시 체인, LRU 리스트 같은 SGA의 **공유 자료구조**를 보호하는 가벼운 직렬화 장치. 아주 짧게 잡으며, 대기 순서를 줄 세우지 않는다.\n- **버퍼 Lock(버퍼 Pin)**: 버퍼에 담긴 **블록 내용**을 읽거나 고치는 동안 다른 프로세스가 맞지 않는 작업을 하지 못하게 한다.\n\n같은 블록을 찾으려는 프로세스가 몰리면 `latch: cache buffers chains`, 같은 버퍼를 동시에 쓰려고 몰리면 `buffer busy waits` 대기가 나타난다.\n\n## Redo와 Undo\n| 구분 | Redo | Undo |\n|---|---|---|\n| 담는 내용 | 변경을 다시 적용하기 위한 기록 | 변경 전 상태로 되돌리기 위한 기록 |\n| 저장 위치 | 로그 버퍼 → Redo 로그 파일 | Undo 세그먼트(Undo 테이블스페이스) |\n| 용도 | 디스크 장애 복구, 인스턴스 복구의 Roll Forward, Fast Commit | 트랜잭션 롤백, 인스턴스 복구의 Rollback 단계, 읽기 일관성 |\n\n인스턴스 복구는 두 단계다. 먼저 Redo로 장애 직전 상태까지 되살리고(Roll Forward, 캐시 복구), 그다음 커밋되지 않은 변경을 Undo로 되돌린다(Rollback, 트랜잭션 복구). Undo 블록의 변경도 Redo로 기록되므로 Roll Forward 때 Undo까지 함께 복원된다.\n\n> 읽기 일관성: 조회를 시작한 뒤 바뀐 블록을 만나면, Undo로 과거 시점의 복사본(CR 블록)을 만들어 읽는다.",
   "keyPoints": [
    "SGA는 공유 메모리라 래치 같은 직렬화 장치가 필요하고, PGA는 프로세스 전용이라 래치 없이 쓴다.",
    "라이브러리 캐시에는 SQL 커서와 실행계획이, 딕셔너리 캐시에는 오브젝트·권한 정보가 저장된다.",
    "Dirty 버퍼는 데이터 파일에 아직 반영되지 않은 버퍼이고, Pinned 버퍼는 현재 사용 중이라 밀려나지 않는 버퍼이다.",
    "래치는 공유 자료구조를, 버퍼 Lock은 버퍼에 담긴 블록 내용을 보호한다.",
    "Undo의 용도는 트랜잭션 롤백, 인스턴스 복구의 Rollback 단계, 읽기 일관성이다.",
    "인스턴스 복구는 Redo를 이용한 Roll Forward 다음에 Undo를 이용한 Rollback 순서로 진행된다."
   ],
   "sources": [
    {
     "title": "Oracle Database 19c Concepts - Memory Architecture",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/cncpt/memory-architecture.html"
    },
    {
     "title": "Oracle Database 19c Concepts - Oracle Database Instance",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/cncpt/oracle-database-instance.html"
    },
    {
     "title": "Oracle Database 19c Concepts - Data Concurrency and Consistency",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/cncpt/data-concurrency-and-consistency.html"
    }
   ]
  },
  {
   "id": "qp3-u01-c03",
   "summary": "SQL은 파싱 → 최적화 → 로우 소스 생성 → 실행(→ Fetch) 순서로 처리된다. 라이브러리 캐시에서 커서를 찾아 바로 실행하는 소프트 파싱과, 최적화와 로우 소스 생성까지 거치는 하드 파싱의 차이가 핵심이다.",
   "body": "## 처리 단계\n| 단계 | 하는 일 |\n|---|---|\n| SQL 파싱 | 구문 검사(Syntax Check), 의미 검사(Semantic Check), 공유 풀 검사 |\n| 최적화(Optimization) | 옵티마이저가 통계정보로 비용을 계산해 가장 싼 실행계획을 고른다 |\n| 로우 소스 생성 | 로우 소스 생성기가 실행계획을 실제로 실행할 수 있는 코드로 바꾼다 |\n| 실행(Execute) | 실행계획의 각 단계를 수행한다 |\n| Fetch | SELECT일 때 결과 행을 클라이언트에 보낸다 |\n\n## 구문 검사와 의미 검사\n| 검사 | 확인하는 것 | 실패 예 |\n|---|---|---|\n| 구문 검사 | 문법에 맞는가 | `SELECT * FORM 사원` (FROM 오타) |\n| 의미 검사 | 테이블과 칼럼이 있는가, 권한이 있는가 | 없는 테이블을 조회 |\n\n교착상태나 데이터 변환 오류처럼 파싱할 때는 알 수 없고 실행 중에야 드러나는 오류도 있다.\n\n## 소프트 파싱과 하드 파싱\n구문·의미 검사를 통과하면 SQL 문장을 해시한 값(SQL ID)으로 라이브러리 캐시를 찾는다.\n\n| 구분 | 소프트 파싱(Soft Parse) | 하드 파싱(Hard Parse) |\n|---|---|---|\n| 상황 | 공유할 수 있는 커서를 찾았다 | 찾지 못했다 (라이브러리 캐시 Miss) |\n| 처리 | 최적화와 로우 소스 생성을 건너뛰고 바로 실행 | 최적화와 로우 소스 생성을 모두 거친다 |\n| 부담 | 작다 | CPU를 많이 쓰고, 딕셔너리와 라이브러리 캐시를 여러 번 접근해 래치 경합을 일으킨다 |\n\n하드 파싱이 무거운 이유는 옵티마이저가 조인 순서, 조인 방식, 액세스 경로의 수많은 조합을 비교하기 때문이다. 그래서 같은 SQL을 반복 실행할 때는 커서를 공유하게 만드는 것이 중요하다.\n\nSQL 문장이 글자까지 같아도 늘 공유되는 것은 아니다. 서로 다른 스키마의 같은 이름 테이블을 가리키거나, `OPTIMIZER_MODE` 같은 옵티마이저 환경이 다르면 별도의 커서가 만들어진다. CREATE TABLE 같은 DDL은 늘 하드 파싱한다.\n\n## 옵티마이저의 구성\n- Query Transformer: SQL을 결과가 같으면서 더 유리한 형태로 바꾼다.\n- Estimator: 선택도, 카디널리티, 비용을 계산한다.\n- Plan Generator: 후보 실행계획을 만들어 비교한다.\n\n## SELECT와 DML의 처리 차이\n| 구분 | SELECT | INSERT·UPDATE·DELETE |\n|---|---|---|\n| 결과 전송 | Fetch 단계에서 행을 나누어 보낸다 | 실행 단계에서 끝나며 Fetch가 없다 |\n| 블록 읽기 | 주로 Consistent 모드(조회 시작 시점 기준) | 대상은 Consistent 모드로 찾고, 변경은 Current 모드(현재 블록)로 한다 |\n| 부가 작업 | 변경 기록이 필요 없다 | 행 Lock, Undo, Redo를 생성한다 |\n\n단, GROUP BY나 ORDER BY처럼 전체를 모아야 하는 SELECT는 첫 Fetch에서 대부분의 일이 일어난다.\n\n> 순서 암기: 파싱 → 최적화 → 로우 소스 생성 → 실행 → Fetch. 소프트 파싱은 가운데 두 단계를 건너뛴다.",
   "keyPoints": [
    "SQL 처리 순서는 파싱(구문·의미·공유 풀 검사) → 최적화 → 로우 소스 생성 → 실행 → Fetch이다.",
    "문법 오류는 구문 검사에서, 없는 테이블·칼럼이나 권한 문제는 의미 검사에서 걸린다.",
    "소프트 파싱은 라이브러리 캐시의 커서를 재사용해 최적화와 로우 소스 생성을 건너뛴다.",
    "하드 파싱은 CPU 사용과 래치 경합을 늘린다.",
    "로우 소스 생성기는 옵티마이저가 고른 실행계획을 실행 가능한 형태로 바꾼다.",
    "SELECT는 Fetch 단계에서 결과를 보내고, DML은 실행 단계에서 끝나며 변경은 Current 모드로 한다."
   ],
   "sources": [
    {
     "title": "Oracle Database 19c SQL Tuning Guide - SQL Processing",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/tgsql/sql-processing.html"
    },
    {
     "title": "Oracle Database 19c SQL Tuning Guide - Query Optimizer Concepts",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/tgsql/query-optimizer-concepts.html"
    }
   ]
  },
  {
   "id": "qp3-u01-c04",
   "summary": "DBMS는 블록 단위로 읽는다. 버퍼 캐시에서 읽는 횟수가 논리적 I/O, 그중 디스크까지 가는 것이 물리적 I/O이다. 버퍼 캐시 히트율을 계산하는 법과, 히트율보다 논리적 I/O 자체를 줄이는 것이 튜닝의 핵심이라는 점을 묻는다.",
   "body": "## 블록 단위 I/O\nOracle은 행 하나, 칼럼 하나만 필요해도 그 행이 든 **블록 전체**를 읽는다. 그래서 SQL 성능은 읽은 행 수보다 **읽은 블록 수**에 크게 좌우된다.\n\n## 논리적 I/O와 물리적 I/O\n| 구분 | 뜻 | 트레이스 항목 |\n|---|---|---|\n| 논리적 I/O | SQL을 처리하면서 읽은 총 블록 수. 대부분 버퍼 캐시를 거치므로 메모리 I/O와 거의 같다 | query + current |\n| 물리적 I/O | 버퍼 캐시에 없어 디스크에서 읽은 블록 수 | disk |\n\n데이터와 SQL이 같으면 논리적 I/O는 몇 번을 실행해도 거의 같다. 물리적 I/O는 캐시 상태에 따라 실행할 때마다 달라진다.\n\n## 버퍼 캐시 히트율(BCHR)\n논리적 I/O 가운데 디스크를 거치지 않고 버퍼 캐시에서 바로 찾은 비율이다.\n\n```\nBCHR = (1 - 물리적 I/O / 논리적 I/O) x 100\n     = (1 - disk / (query + current)) x 100\n```\n\n풀이 예: disk = 1,500, query = 28,000, current = 2,000\n- 논리적 I/O = 28,000 + 2,000 = 30,000\n- BCHR = (1 - 1,500 / 30,000) x 100 = **95%**\n\n식을 바꾸어 쓰면 다음과 같다.\n\n```\n물리적 I/O = 논리적 I/O x (100 - BCHR) / 100\n```\n\nBCHR은 시스템 상황이 정하는 값이라 SQL 작성자가 마음대로 바꾸기 어렵다. 반면 논리적 I/O는 SQL과 인덱스를 고치면 줄어든다. **논리적 I/O를 줄이면 물리적 I/O도 함께 준다.** 이것이 SQL 튜닝의 핵심이다.\n\n## 히트율의 함정\n히트율이 높다고 효율적인 SQL은 아니다. 같은 블록을 반복해서 읽으면 히트율은 올라가지만 논리적 I/O는 그대로 많다. 논리적 I/O도 래치를 얻고 CPU를 쓰므로 공짜가 아니다. 히트율이 99%라도 결과 몇 건을 위해 수백만 블록을 읽는다면 튜닝 대상이다.\n\n## 시퀀셜 액세스와 랜덤 액세스\n| 구분 | 읽는 방법 | 예 |\n|---|---|---|\n| 시퀀셜(Sequential) 액세스 | 논리적·물리적으로 이어진 순서대로 차례로 읽는다 | 인덱스 리프 블록 스캔, Table Full Scan |\n| 랜덤(Random) 액세스 | 순서와 상관없이 레코드 하나를 읽으려고 블록 하나씩 접근한다 | 인덱스 ROWID로 테이블을 찾아가기 |\n\nI/O 튜닝의 두 방향은 다음과 같다.\n1. 시퀀셜 액세스에서 읽은 것 가운데 실제로 쓰는 비율(선택도)을 높인다.\n2. 랜덤 액세스가 일어나는 횟수를 줄인다.\n\n## 비효율을 판단하는 계산\n집계가 없는 SQL에서 결과 15건을 얻으려고 30,000블록을 읽었다면 한 건에 30,000 / 15 = 2,000블록을 쓴 셈이다. 읽고 버린 것이 많다는 뜻이므로 인덱스나 조인 순서를 점검한다. 단, COUNT나 SUM처럼 집계한 결과는 원래 많이 읽고 적게 내보내므로 집계 전 행 수로 판단한다.",
   "keyPoints": [
    "논리적 I/O = query + current, 물리적 I/O = disk 이다.",
    "버퍼 캐시 히트율 = (1 - disk / (query + current)) x 100",
    "물리적 I/O는 캐시 상태에 따라 달라지지만, 논리적 I/O는 SQL과 데이터가 같으면 거의 일정하다.",
    "SQL 튜닝의 핵심은 논리적 I/O(읽는 블록 수) 자체를 줄이는 것이다.",
    "히트율이 높아도 논리적 I/O가 많으면 비효율적인 SQL이다.",
    "시퀀셜 액세스의 선택도를 높이고, 랜덤 액세스 발생량을 줄이는 것이 I/O 튜닝의 두 방향이다."
   ],
   "sources": [
    {
     "title": "Oracle Database 19c Performance Tuning Guide - Tuning the Database Buffer Cache",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/tgdba/tuning-database-buffer-cache.html"
    },
    {
     "title": "Oracle Database 19c SQL Tuning Guide - Performing Application Tracing",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/tgsql/performing-application-tracing.html"
    },
    {
     "title": "Oracle Database 19c Concepts - Memory Architecture",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/cncpt/memory-architecture.html"
    }
   ]
  },
  {
   "id": "qp3-u01-c05",
   "summary": "디스크에서 한 번에 블록 하나를 읽는 Single Block I/O와 여러 블록을 묶어 읽는 Multiblock I/O를 구분한다. 대기 이벤트와의 연결, 익스텐트 경계와 캐시된 블록을 고려한 I/O 호출 횟수 계산, Direct Path I/O가 일어나는 경우가 출제된다.",
   "body": "## 두 방식의 비교\n| 구분 | Single Block I/O | Multiblock I/O |\n|---|---|---|\n| 한 번의 I/O Call | 블록 1개 | 이웃한 블록 여러 개 |\n| 쓰이는 곳 | 인덱스 루트·브랜치·리프 읽기, ROWID로 테이블 읽기 | Table Full Scan, Index Fast Full Scan |\n| 대기 이벤트 | `db file sequential read` | `db file scattered read` |\n| 유리한 경우 | 적은 양을 골라 읽을 때 | 많은 양을 한꺼번에 읽을 때 |\n\n이름이 헷갈리기 쉽다. 인덱스로 한 블록씩 읽는 대기가 **sequential**, 풀스캔으로 여러 블록을 읽는 대기가 **scattered**다. scattered는 읽어 온 블록들이 버퍼 캐시의 여기저기에 흩어져 놓인다는 뜻이다.\n\nIndex Range Scan, Index Full Scan은 리프 블록을 연결된 논리적 순서로 따라가야 하므로 Single Block I/O가 기본이다.\n\n## 한 번에 읽는 양과 익스텐트 경계\n한 번에 읽는 최대 블록 수는 `DB_FILE_MULTIBLOCK_READ_COUNT` 파라미터로 정한다(운영체제의 최대 I/O 크기를 넘을 수 없다). 다음 두 경우에는 최대치를 채우지 못하고 호출이 나뉜다.\n\n1. **익스텐트 경계**: 한 번의 I/O Call은 익스텐트 경계를 넘지 못한다.\n2. **이미 캐시된 블록**: 버퍼 캐시에 있는 블록은 디스크에서 읽지 않으므로 그 앞뒤에서 호출이 끊긴다.\n\n풀이 예: 80블록 테이블을 Full Scan하고, 한 번에 최대 8블록을 읽으며, 캐시된 블록은 없다.\n\n| 익스텐트 구성 | 계산 | I/O Call |\n|---|---|---|\n| 80블록 x 1개 | 80 / 8 | 10회 |\n| 20블록 x 4개 | 익스텐트마다 8 + 8 + 4 = 3회, 3 x 4 | 12회 |\n\n읽는 블록 수는 둘 다 80으로 같다. 늘어나는 것은 호출 횟수다.\n\n## Table Full Scan과 Index Range Scan의 손익\n- 인덱스 스캔은 읽을 행마다 테이블 랜덤 액세스가 생기고 Single Block I/O를 쓴다. 읽을 양이 조금만 많아져도 불리하다.\n- Full Scan은 모든 블록을 읽지만 시퀀셜 액세스와 Multiblock I/O를 쓰고, 같은 블록을 한 번만 읽는다.\n- 그래서 큰 테이블에서 **소량**을 찾으면 인덱스, **많은 비율**을 읽으면 Full Scan이 유리하다. 배치나 집계 SQL에서 인덱스를 쓰지 않는 계획이 나왔다고 무조건 나쁜 것은 아니다.\n\n## Direct Path I/O\n버퍼 캐시를 거치지 않고 데이터 파일과 PGA 사이에서 바로 읽고 쓰는 방식이다. 버퍼 캐시를 찾고 채우는 과정이 없어 대량 처리에 빠르다.\n\n- 병렬 쿼리로 Full Scan할 때\n- 정렬, 해시 작업이 메모리를 넘쳐 Temp 영역을 읽고 쓸 때\n- Direct Path Insert, 병렬 DML, CTAS(Create Table As Select)로 쓸 때\n- 아주 큰 테이블을 Full Scan할 때 (병렬이 아니어도 선택될 수 있다)\n\n대기 이벤트는 `direct path read`, `direct path write`, Temp는 `direct path read temp`, `direct path write temp`로 나타난다.\n\n> Full Scan인데 `db file sequential read`가 섞여 보일 수 있다. 익스텐트 경계나 캐시된 블록 때문에 한 블록만 읽은 호출이다.",
   "keyPoints": [
    "Single Block I/O는 db file sequential read, Multiblock I/O는 db file scattered read 대기와 연결된다.",
    "Index Range Scan과 Index Full Scan은 Single Block I/O, Table Full Scan과 Index Fast Full Scan은 Multiblock I/O를 쓴다.",
    "Multiblock I/O 한 번은 익스텐트 경계를 넘지 못하며, 이미 캐시된 블록에서도 끊긴다.",
    "I/O Call 횟수는 익스텐트마다 (블록 수 / 한 번에 읽는 최대 블록 수)를 올림해 더한다.",
    "Direct Path I/O는 버퍼 캐시를 거치지 않으며 병렬 쿼리 Full Scan, Temp 읽기·쓰기, Direct Path Insert 등에서 일어난다."
   ],
   "sources": [
    {
     "title": "Oracle Database 19c Performance Tuning Guide - Instance Tuning Using Performance Views",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/tgdba/instance-tuning-using-performance-views.html"
    },
    {
     "title": "Oracle Database 19c SQL Tuning Guide - Optimizer Access Paths",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/tgsql/optimizer-access-paths.html"
    },
    {
     "title": "Oracle Database 19c Reference - DB_FILE_MULTIBLOCK_READ_COUNT",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/refrn/DB_FILE_MULTIBLOCK_READ_COUNT.html"
    }
   ]
  },
  {
   "id": "qp3-u02-c01",
   "summary": "예상 실행계획은 SQL을 실행하지 않고 옵티마이저가 고른 계획을 보는 것이다. 들여쓰기로 표현된 트리에서 실행 순서를 찾는 법, Rows·Bytes·Cost의 뜻, Predicate Information의 access와 filter 구별이 핵심이다.",
   "body": "## 예상 실행계획을 보는 방법\n| 도구 | 방법 | 특징 |\n|---|---|---|\n| EXPLAIN PLAN | `EXPLAIN PLAN FOR SQL문;` | SQL을 실행하지 않고 계획을 PLAN_TABLE에 저장한다 |\n| DBMS_XPLAN.DISPLAY | `SELECT * FROM TABLE(DBMS_XPLAN.DISPLAY);` | PLAN_TABLE에 저장된 계획을 보기 좋게 출력한다 |\n| AUTOTRACE | `SET AUTOTRACE ON` | SQL*Plus에서 결과, 예상 실행계획, 실행 통계를 함께 보여 준다 |\n\nAUTOTRACE 옵션은 다음과 같다. `ON EXPLAIN`은 결과와 실행계획, `ON STATISTICS`는 결과와 실행 통계, `TRACEONLY`는 결과 출력만 생략하고 실행계획과 통계를 보여 준다. 통계를 보려면 SQL을 실제로 실행해야 한다.\n\nSQL Server에서는 `SET SHOWPLAN_TEXT ON`(또는 SHOWPLAN_ALL, SHOWPLAN_XML)이 **실행하지 않고** 예상 계획을 보여 주고, `SET STATISTICS PROFILE ON`은 **실행한 뒤** 실제 계획을 함께 보여 준다. 읽은 페이지 수는 `SET STATISTICS IO ON`으로 본다.\n\n## 실행 순서 읽기\n들여쓰기가 깊은 쪽이 자식이다.\n1. 자식이 부모보다 먼저 수행된다.\n2. 형제(같은 깊이, 같은 부모)는 위에 있는 것이 먼저 수행된다.\n\n```\n---------------------------------------------------------------------\n| Id  | Operation                     | Name    | Rows | Bytes | Cost |\n---------------------------------------------------------------------\n|   0 | SELECT STATEMENT              |         |   20 |  1400 |   26 |\n|   1 |  NESTED LOOPS                 |         |   20 |  1400 |   26 |\n|   2 |   TABLE ACCESS BY INDEX ROWID | 고객    |    5 |   150 |    6 |\n|*  3 |    INDEX RANGE SCAN           | 고객_X1 |    5 |       |    1 |\n|   4 |   TABLE ACCESS BY INDEX ROWID | 주문    |    4 |   160 |    4 |\n|*  5 |    INDEX RANGE SCAN           | 주문_X1 |    4 |       |    2 |\n---------------------------------------------------------------------\n```\n\n풀이: 0의 자식은 1, 1의 자식은 2와 4다. 위에 있는 2로 먼저 내려가면 자식 3이 있으므로 3 → 2, 다음으로 4의 자식 5 → 4, 마지막으로 1 → 0이다. 순서는 **3 → 2 → 5 → 4 → 1 → 0**이다.\n\nNL 조인은 이 순서를 한 번만 하는 것이 아니라, 2에서 나온 행마다 5 → 4를 반복한다. 스칼라 서브쿼리처럼 이 규칙과 다르게 표시되는 예외도 있다.\n\n## Rows, Bytes, Cost\n| 항목 | 뜻 |\n|---|---|\n| Rows | 그 단계가 내보낼 것으로 **예상**한 행 수(카디널리티) |\n| Bytes | 예상 행 수에 예상 행 길이를 곱한 크기 |\n| Cost | 옵티마이저가 계산한 상대적인 비용. 자식 단계의 비용이 포함된 누적값이다 |\n\n모두 통계정보로 추정한 값이지 실제로 실행해 잰 값이 아니다.\n\n## access와 filter\nId 앞에 `*`가 붙은 단계는 아래 Predicate Information에 조건이 나온다.\n\n| 구분 | 뜻 |\n|---|---|\n| access | 읽을 곳을 찾아가는 데 쓰인 조건. 인덱스에서는 스캔 시작·종료 지점을 정하고, 조인에서는 짝을 찾는 데 쓴다 |\n| filter | 읽은 뒤에 버릴지 남길지를 가리는 조건 |\n\n위치에 따라 비효율이 다르다. 인덱스 단계의 filter는 인덱스에서 걸러지므로 테이블까지 가지 않는다. **테이블 단계의 filter**는 테이블 블록을 읽고 나서 버리므로 랜덤 액세스가 낭비된다.\n\n인덱스 단계에서는 같은 조건이 access와 filter 양쪽에 나오기도 한다. 중간 칼럼 조건이 빠졌거나 범위 조건이어서 뒤쪽 칼럼 조건이 스캔 범위를 충분히 좁히지 못하고, 읽은 엔트리마다 다시 확인한다는 뜻인 경우가 많다.\n\n## 예상과 실제가 다를 수 있다\nEXPLAIN PLAN은 바인드 변수의 실제 값을 반영하지 못하고, 실행할 때의 세션 환경과 다를 수 있어 실제 실행계획과 달라질 수 있다. 실제 계획과 실행 통계는 DBMS_XPLAN.DISPLAY_CURSOR나 SQL 트레이스로 확인한다.",
   "keyPoints": [
    "EXPLAIN PLAN은 SQL을 실행하지 않고 계획을 PLAN_TABLE에 저장하며, DBMS_XPLAN.DISPLAY로 출력한다.",
    "실행 순서: 자식이 부모보다 먼저, 형제는 위에서 아래로.",
    "Rows·Bytes·Cost는 통계정보에 근거한 예상치이고, Cost는 자식의 비용이 포함된 누적값이다.",
    "access는 읽을 곳을 찾아가는 조건, filter는 읽은 뒤 걸러 내는 조건이다.",
    "테이블 단계의 filter로 많은 행이 버려지면 불필요한 테이블 랜덤 액세스가 있다는 뜻이다.",
    "SQL Server의 SET SHOWPLAN_TEXT ON은 실행하지 않고 예상 계획만 보여 준다."
   ],
   "sources": [
    {
     "title": "Oracle Database 19c SQL Tuning Guide - Generating and Displaying Execution Plans",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/tgsql/generating-and-displaying-execution-plans.html"
    },
    {
     "title": "Oracle Database 19c SQL Tuning Guide - SQL Processing",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/tgsql/sql-processing.html"
    },
    {
     "title": "Microsoft Learn - SET SHOWPLAN_TEXT (Transact-SQL)",
     "url": "https://learn.microsoft.com/en-us/sql/t-sql/statements/set-showplan-text-transact-sql"
    }
   ]
  },
  {
   "id": "qp3-u02-c02",
   "summary": "SQL 트레이스는 SQL을 실제로 수행하며 Call 단계별 시간과 I/O, 로우 소스별 처리량을 기록한다. TKPROF 항목 해석, 각 단계가 스스로 읽은 블록 수 계산, E-Rows와 A-Rows 비교로 병목을 찾는 문제가 나온다.",
   "body": "## SQL 트레이스\nSQL을 실행하면서 수행 과정을 서버의 트레이스 파일에 남기는 기능이다. 파일은 그대로 읽기 어려워 **TKPROF** 유틸리티로 정리해 본다.\n\n- 자기 세션: `ALTER SESSION SET SQL_TRACE = TRUE;`\n- 다른 세션: `DBMS_MONITOR.SESSION_TRACE_ENABLE` 프로시저. 대기 이벤트와 바인드 값을 포함할지 지정할 수 있다.\n\n## Call 통계 읽기\n```\ncall     count    cpu  elapsed     disk    query  current     rows\n------- ------ ------ -------- -------- -------- -------- --------\nParse        1   0.00     0.00        0        0        0        0\nExecute      1   0.00     0.00        0        0        0        0\nFetch      101   0.40     3.90     1200    12000        0    10000\n------- ------ ------ -------- -------- -------- -------- --------\ntotal      103   0.40     3.90     1200    12000        0    10000\n```\n\n| 항목 | 뜻 |\n|---|---|\n| count | Parse, Execute, Fetch를 호출한 횟수 |\n| cpu | CPU를 쓴 시간(초) |\n| elapsed | 걸린 전체 시간(초) |\n| disk | 디스크에서 읽은 블록 수 (물리적 I/O) |\n| query | Consistent 모드로 읽은 블록 수. 주로 조회 |\n| current | Current 모드로 읽은 블록 수. 주로 INSERT·UPDATE·DELETE |\n| rows | 처리한 행 수. SELECT는 Fetch, DML은 Execute에 표시된다 |\n\n위 결과에서 얻을 수 있는 것은 다음과 같다.\n- 한 번 Fetch한 행 수: 10,000 / 101 = 약 100행\n- 버퍼 캐시 히트율: (1 - 1,200 / 12,000) x 100 = 90%\n- elapsed - cpu = 3.5초. 대부분 대기 시간이다. disk가 많으므로 디스크 I/O 대기를 먼저 의심한다.\n\n## 로우 소스 통계 읽기\n| 항목 | 뜻 |\n|---|---|\n| Rows | 그 단계가 내보낸 실제 행 수 |\n| cr | Consistent 모드로 읽은 블록 수 |\n| pr, pw | 디스크에서 읽은 / 디스크에 쓴 블록 수 |\n| time | 걸린 시간(마이크로초) |\n\ncr, pr, pw, time은 **자식 단계의 값을 포함한 누적값**이다. 그 단계가 스스로 읽은 양은 자기 값에서 바로 아래 자식들의 값을 빼서 구한다.\n\n```\nRows     Row Source Operation\n-------  ---------------------------------------------------\n     50  NESTED LOOPS (cr=30560 pr=900 pw=0 time=812000 us)\n  10000   TABLE ACCESS BY INDEX ROWID 주문 (cr=520 pr=80 pw=0 time=61000 us)\n  10000    INDEX RANGE SCAN 주문_X1 (cr=40 pr=10 pw=0 time=9000 us)\n     50   TABLE ACCESS BY INDEX ROWID 고객 (cr=30040 pr=820 pw=0 time=730000 us)\n  10000    INDEX UNIQUE SCAN 고객_PK (cr=20040 pr=20 pw=0 time=210000 us)\n```\n\n- 주문 테이블 자체: 520 - 40 = 480블록\n- 고객 테이블 자체: 30,040 - 20,040 = 10,000블록\n- 고객_PK 인덱스: 20,040블록\n\n해석: 주문에서 10,000건을 읽어 고객과 10,000번 조인했지만 50건만 남았다. 고객 테이블의 조건으로 대부분 버려진 것이므로, 고객을 먼저 읽는 조인 순서나 다른 조인 방식을 검토한다.\n\n## DBMS_XPLAN.DISPLAY_CURSOR\n트레이스 파일 없이 실제 실행계획과 실행 통계를 보는 방법이다. `gather_plan_statistics` 힌트를 주거나 STATISTICS_LEVEL을 ALL로 바꾸고 SQL을 실행한 뒤 조회한다.\n\n```\nSELECT * FROM TABLE(\n  DBMS_XPLAN.DISPLAY_CURSOR(NULL, NULL, 'ALLSTATS LAST'));\n```\n\n| 항목 | 뜻 |\n|---|---|\n| Starts | 그 단계를 실행한 횟수 |\n| E-Rows | **한 번 실행할 때** 나올 것으로 예상한 행 수 |\n| A-Rows | 실제로 나온 행 수의 **총합** |\n| A-Time | 실제 걸린 시간 (자식 포함 누적) |\n| Buffers | 읽은 논리적 블록 수 (자식 포함 누적) |\n\n예상이 맞았는지 보려면 **E-Rows x Starts**를 A-Rows와 비교한다. 차이가 크면 통계정보나 선택도 추정이 틀렸을 수 있다.",
   "keyPoints": [
    "query는 Consistent 모드, current는 Current 모드, disk는 디스크에서 읽은 블록 수이다.",
    "elapsed에서 cpu를 뺀 값이 크면 대기 시간이 길다는 뜻이다.",
    "한 번 Fetch한 행 수는 rows를 Fetch count로 나누어 추정한다.",
    "로우 소스의 cr·pr·pw·time은 자식을 포함한 누적값이므로, 그 단계만의 값은 자식 값을 빼서 구한다.",
    "E-Rows는 1회 실행당 예상 행 수, A-Rows는 전체 실행의 실제 행 수이므로 E-Rows x Starts와 A-Rows를 비교한다.",
    "gather_plan_statistics 힌트로 실행한 뒤 DBMS_XPLAN.DISPLAY_CURSOR의 'ALLSTATS LAST' 형식으로 실측 통계를 본다."
   ],
   "sources": [
    {
     "title": "Oracle Database 19c SQL Tuning Guide - Performing Application Tracing",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/tgsql/performing-application-tracing.html"
    },
    {
     "title": "Oracle Database 19c PL/SQL Packages - DBMS_XPLAN",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/arpls/DBMS_XPLAN.html"
    },
    {
     "title": "Oracle Database 19c SQL Tuning Guide - Generating and Displaying Execution Plans",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/tgsql/generating-and-displaying-execution-plans.html"
    }
   ]
  },
  {
   "id": "qp3-u02-c03",
   "summary": "응답 시간은 CPU를 쓴 서비스 시간과 무언가를 기다린 대기 시간의 합이다. 주요 대기 이벤트를 원인·대책과 연결하고, 시스템 전체를 보는 AWR·Statspack과 세션 활동을 보는 ASH의 용도를 구분한다.",
   "body": "## 응답 시간 분석\n```\n응답 시간(Response Time) = 서비스 시간(CPU Time) + 대기 시간(Wait Time)\n```\n\n프로세스가 필요한 자원을 바로 얻지 못하면 대기 상태가 되고, 그 이유가 **대기 이벤트**로 기록된다. 대기가 가장 긴 이벤트부터 원인을 찾아 없애는 방법이 응답 시간 분석(Response Time Analysis)이다. 히트율 같은 비율 지표만 볼 때보다 병목을 직접 찾을 수 있다.\n\n풀이 예: 어떤 SQL의 elapsed가 20초, cpu가 5초라면 대기 시간은 15초로 75%다. CPU를 줄이는 것보다 대기 원인을 찾는 것이 먼저다.\n\n## 주요 대기 이벤트\n| 대기 이벤트 | 언제 생기나 | 대책 방향 |\n|---|---|---|\n| db file sequential read | 인덱스, ROWID로 한 블록씩 디스크에서 읽음 | 인덱스 구성 개선, 랜덤 액세스 줄이기 |\n| db file scattered read | Full Scan으로 여러 블록씩 디스크에서 읽음 | 불필요한 Full Scan이면 인덱스 추가, SQL 수정 |\n| log file sync | 커밋한 세션이 LGWR의 로그 기록 완료를 기다림 | 지나치게 잦은 커밋 줄이기, 빠른 로그 디스크 |\n| buffer busy waits | 여러 세션이 같은 버퍼를 동시에 쓰려 함 | 같은 블록에 입력이 몰리지 않게 분산(파티셔닝 등) |\n| latch: cache buffers chains | 같은 블록(Hot Block)이나 해시 체인에 접근이 몰림 | 논리적 I/O가 많은 SQL 튜닝, Hot Block 분산 |\n| latch: shared pool, library cache 관련 | 하드 파싱이 많음 | 바인드 변수로 커서 공유 |\n| enq: TX - row lock contention | 다른 트랜잭션이 잠근 행을 고치려 함 | 트랜잭션을 짧게, 커밋 시점 점검 |\n\n`SQL*Net message from client`처럼 클라이언트의 다음 요청을 기다리는 이벤트는 할 일이 없어 쉬는 **유휴(Idle) 대기**다. 보통 튜닝 대상에서 뺀다.\n\n## AWR, ASH, Statspack\n| 도구 | 내용 | 쓰임 |\n|---|---|---|\n| AWR (Automatic Workload Repository) | 성능 통계를 주기적으로 스냅샷으로 저장한다. Oracle 19c 기본값은 1시간마다, 8일 보관 | 두 스냅샷 사이 구간의 시스템 전체 부하를 리포트로 분석 |\n| ASH (Active Session History) | 활동 중인 세션의 상태를 1초마다 표본으로 수집한다 | 특정 시각에 어떤 세션이 어떤 SQL로 무엇을 기다렸는지 추적 |\n| Statspack | AWR 이전부터 쓰던 스냅샷 방식의 도구 | AWR을 쓸 수 없는 환경에서 구간 분석 |\n\n시스템 통계는 여러 세션의 값을 합친 것이라 '전체에서 무엇이 문제인가'를 보여 주지만, 짧은 순간 일부 세션만 겪은 문제는 평균에 묻힌다. 이런 경우는 ASH나 세션 단위 SQL 트레이스로 본다.\n\n## AWR 리포트 해석의 기본\n- **DB Time**: 유휴 대기를 뺀 사용자 세션의 CPU 시간과 대기 시간을 모두 더한 값.\n- **평균 활동 세션 수** = DB Time / 경과 시간. 예: 60분 구간에서 DB Time이 240분이면 평균 4개 세션이 늘 일하거나 대기했다.\n- 구간 안에서 비중이 큰 대기 이벤트를 찾고, 그 이벤트를 많이 일으킨 SQL(논리적 I/O, 물리적 I/O, 수행 시간 상위)로 좁혀 간다.\n\n> 순서: DB Time의 구성 확인 → 상위 대기 이벤트 → 원인 SQL → 해당 SQL의 실행계획과 트레이스.",
   "keyPoints": [
    "응답 시간 = 서비스 시간(CPU) + 대기 시간(Wait)",
    "log file sync는 잦은 커밋이나 느린 로그 디스크, buffer busy waits는 같은 버퍼에 대한 동시 접근이 원인이다.",
    "라이브러리 캐시·공유 풀 래치 경합은 하드 파싱이 많을 때 나타나며 바인드 변수로 줄인다.",
    "enq: TX - row lock contention은 다른 트랜잭션이 잠근 행을 기다리는 것이다.",
    "AWR은 주기적 스냅샷으로 시스템 전체를, ASH는 1초 간격 표본으로 활동 세션을 분석한다.",
    "평균 활동 세션 수 = DB Time / 경과 시간"
   ],
   "sources": [
    {
     "title": "Oracle Database 19c Performance Tuning Guide - Instance Tuning Using Performance Views",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/tgdba/instance-tuning-using-performance-views.html"
    },
    {
     "title": "Oracle Database 19c Performance Tuning Guide - Gathering Database Statistics",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/tgdba/gathering-database-statistics.html"
    },
    {
     "title": "Oracle Database 19c Reference - V$ACTIVE_SESSION_HISTORY",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/refrn/V-ACTIVE_SESSION_HISTORY.html"
    }
   ]
  },
  {
   "id": "qp3-u03-c01",
   "summary": "B*Tree 인덱스는 루트에서 리프까지 내려가는 수직적 탐색과 리프를 따라 옆으로 읽는 수평적 탐색으로 데이터를 찾는다. 인덱스 선두 칼럼이 가공되지 않아야 Range Scan이 되며, 가공된 조건을 고쳐 쓰는 방법이 자주 출제된다.",
   "body": "## B*Tree 인덱스 구조\n| 블록 | 저장 내용 |\n|---|---|\n| 루트·브랜치 블록 | 하위 블록을 찾아가기 위한 키 값(앞부분)과 하위 블록 주소 |\n| 리프 블록 | 인덱스 키 값과 그 행의 주소인 ROWID. 키 값 순으로, 키가 같으면 ROWID 순으로 정렬된다 |\n\n리프 블록끼리는 앞뒤로 연결된 양방향 연결 리스트다. 루트에서 모든 리프까지의 깊이가 같아서(Balanced) 어떤 값을 찾아도 읽는 블록 수가 비슷하다. ROWID에는 데이터 파일, 블록, 블록 안의 행 위치 정보가 들어 있다.\n\n## 탐색 과정\n1. **수직적 탐색**: 루트 → 브랜치 → 리프로 내려가며 조건을 만족하는 **첫 번째 레코드**, 즉 스캔 시작 지점을 찾는다.\n2. **수평적 탐색**: 시작 지점부터 리프 블록을 옆으로 읽어 가다가 조건을 벗어나는 값을 만나면 멈춘다.\n3. 인덱스에 없는 칼럼이 필요하면 ROWID로 테이블 블록을 찾아간다.\n\n## Range Scan의 조건\n**인덱스 선두 칼럼이 가공되지 않은 상태로 조건절에 있어야** 시작과 끝을 정할 수 있다. 칼럼을 가공하면 정렬 순서를 이용할 수 없어 시작 지점을 찾지 못한다.\n\n| 원인 | 안 되는 예 | 고쳐 쓴 예 |\n|---|---|---|\n| 함수로 가공 | `SUBSTR(업체명,1,2) = '대한'` | `업체명 LIKE '대한%'` |\n| 연산으로 가공 | `월급여 * 12 = 36000000` | `월급여 = 36000000 / 12` |\n| 날짜 변환 | `TO_CHAR(주문일시,'YYYYMMDD') = '20270105'` | `주문일시 >= TO_DATE('20270105','YYYYMMDD') AND 주문일시 < TO_DATE('20270106','YYYYMMDD')` |\n| 중간 검색 | `업체명 LIKE '%대한%'` | 앞부분을 지정하거나 전문 검색을 검토 |\n| 부정형 | `부서코드 <> '10'` | 필요한 값을 IN으로 나열할 수 있는지 검토 |\n| OR | `전화번호 = :a OR 고객명 = :b` | UNION ALL로 나누어 각각 인덱스를 쓰게 한다 |\n\nOR를 UNION ALL로 나눌 때는 두 조건을 모두 만족하는 행이 두 번 나오지 않게 한쪽에 제외 조건을 넣어야 한다. 반면 `IN ('A','B')`는 값마다 등치 조건으로 나누어 여러 번 탐색(INLIST ITERATOR)할 수 있으므로 Range Scan이 된다.\n\n가공한 조건을 바꾸기 어려우면 `UPPER(이메일)`처럼 그 식으로 만든 **함수 기반 인덱스**를 쓴다.\n\n## 묵시적 형변환\n데이터 타입이 다른 값을 비교하면 Oracle이 한쪽을 자동으로 바꾼다. 칼럼 쪽이 바뀌면 가공한 것과 같다.\n\n| 비교 | 바뀌는 쪽 | 인덱스 |\n|---|---|---|\n| 문자 칼럼 = 숫자 | 문자 칼럼에 TO_NUMBER | Range Scan 불가 |\n| 숫자 칼럼 = 문자 | 문자 상수가 숫자로 | 사용 가능 |\n| 날짜 칼럼 = 문자 | 문자 상수가 날짜로 | 사용 가능하지만 날짜 형식 설정에 의존하므로 명시적 변환 권장 |\n| 숫자 칼럼 LIKE 문자 | 숫자 칼럼에 TO_CHAR | Range Scan 불가 |\n\n## NULL 저장 규칙\nOracle B*Tree 인덱스는 **구성 칼럼이 모두 NULL인 행은 저장하지 않는다.** 하나라도 값이 있으면 저장한다.\n- 단일 칼럼 인덱스에서 `칼럼 IS NULL` 조건은 인덱스를 쓸 수 없다.\n- [부서코드, 급여] 결합 인덱스에서 급여가 NOT NULL이면 모든 행이 저장되므로 `부서코드 IS NULL`로도 Range Scan할 수 있다.\n- NULL을 허용하는 단일 칼럼 인덱스로는 전체 행 수를 셀 수 없다. 빠진 행이 있을 수 있기 때문이다.\n\n> 먼저 볼 것: 조건절에서 인덱스 선두 칼럼이 함수, 연산, 형변환 없이 그대로 있는가.",
   "keyPoints": [
    "수직적 탐색은 스캔 시작 지점을 찾는 과정, 수평적 탐색은 리프 블록을 옆으로 읽는 과정이다.",
    "인덱스를 Range Scan하려면 선두 칼럼이 가공되지 않은 상태로 조건절에 있어야 한다.",
    "문자 칼럼을 숫자와 비교하면 문자 칼럼이 TO_NUMBER로 변환되어 인덱스를 Range Scan할 수 없다.",
    "숫자 칼럼에 LIKE를 쓰면 칼럼이 문자로 변환되어 인덱스를 Range Scan할 수 없다.",
    "IN 조건은 값마다 등치로 나누어 탐색할 수 있지만, 서로 다른 칼럼의 OR는 UNION ALL 등으로 나누어야 한다.",
    "Oracle B*Tree 인덱스는 구성 칼럼이 모두 NULL인 행을 저장하지 않는다."
   ],
   "sources": [
    {
     "title": "Oracle Database 19c Concepts - Indexes and Index-Organized Tables",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/cncpt/indexes-and-index-organized-tables.html"
    },
    {
     "title": "Oracle Database 19c SQL Tuning Guide - Optimizer Access Paths",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/tgsql/optimizer-access-paths.html"
    },
    {
     "title": "Oracle Database 19c SQL Language Reference - Data Type Comparison Rules",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Data-Type-Comparison-Rules.html"
    }
   ]
  },
  {
   "id": "qp3-u03-c02",
   "summary": "인덱스 스캔 방식은 Range, Unique, Full, Skip, Fast Full, Range Descending으로 나뉘며, 사용 조건·결과 정렬 여부·I/O 방식이 다르다. 비트맵·함수 기반·리버스 키 인덱스와 IOT, SQL Server의 클러스터드 인덱스 특징도 함께 출제된다.",
   "body": "## 스캔 방식 비교\n| 방식 | 쓰이는 조건 | 인덱스 키 순 정렬 | I/O |\n|---|---|---|---|\n| Index Range Scan | 선두 칼럼이 가공되지 않고 조건에 있다 | 보장 | Single Block |\n| Index Unique Scan | Unique 인덱스의 **모든 칼럼**에 등치(=) 조건 | 최대 1건 | Single Block |\n| Index Full Scan | 선두 칼럼 조건이 없거나 정렬을 생략하려고 리프 전체를 순서대로 읽는다 | 보장 | Single Block |\n| Index Skip Scan | 선두 칼럼 조건이 없지만 그 칼럼의 값 종류(NDV)가 적다 | 선두 값 묶음마다 키 순으로 읽는다 | Single Block |\n| Index Fast Full Scan | 필요한 칼럼이 모두 인덱스에 있다 | **보장 안 됨** | **Multiblock** |\n| Index Range Scan Descending | Range Scan을 뒤에서 앞으로 | 내림차순 보장 | Single Block |\n\n- Unique 인덱스라도 범위 조건이거나 일부 칼럼만 등치면 Range Scan이 된다.\n- **Index Full Scan과 Fast Full Scan의 차이**: Full Scan은 리프 블록의 연결 순서를 따라 한 블록씩, Fast Full Scan은 디스크에 저장된 순서대로 여러 블록씩 읽는다. 그래서 Fast Full Scan은 빠르지만 ORDER BY를 대신하지 못하고, 테이블에는 가지 않는다.\n- **Index Skip Scan**은 인덱스를 선두 칼럼 값별 작은 인덱스로 나누어 보고, 조건에 맞는 레코드가 있을 가능성이 있는 리프 블록만 골라 읽는다. 선두 칼럼은 값 종류가 적고 뒤 칼럼은 많을 때 효과가 크다.\n\n## 힌트\n| 힌트 | 유도하는 방식 |\n|---|---|\n| `INDEX(테이블 인덱스)` | 지정한 인덱스 사용 (스캔 종류까지 정하지는 않음) |\n| `INDEX_DESC(테이블 인덱스)` | 내림차순 스캔 |\n| `INDEX_SS(테이블 인덱스)` | Index Skip Scan |\n| `INDEX_FFS(테이블 인덱스)` | Index Fast Full Scan |\n\n테이블에 별칭(Alias)을 주었다면 힌트에도 별칭을 쓴다.\n\n## B*Tree 외의 인덱스\n| 종류 | 특징 | 알맞은 곳 |\n|---|---|---|\n| 비트맵 인덱스 | 키 값마다 행의 해당 여부를 비트로 저장. 여러 조건을 비트 연산으로 결합. NULL도 저장 | 값 종류가 적은 칼럼, 조회 위주의 DW. 키 하나가 많은 행을 잠그므로 갱신이 잦은 OLTP에는 부적합 |\n| 함수 기반 인덱스 | 칼럼이 아닌 함수나 식의 결과를 저장 | `UPPER(이메일)`처럼 가공된 조건 |\n| 리버스 키 인덱스 | 키 값의 바이트를 뒤집어 저장 | 일련번호 입력이 맨 오른쪽 리프에 몰리는 경합 완화. 대신 범위 검색에 쓸 수 없다 |\n| 클러스터 인덱스 | 클러스터 키 값 하나가 그 값의 행들이 모인 블록을 가리킨다 | 같은 키의 행을 함께 읽을 때 |\n\n**IOT(Index-Organized Table)** 는 테이블 자체를 PK 순으로 정렬된 인덱스 구조로 저장한 것이다. 리프 블록에 모든 칼럼이 들어 있어 PK로 찾으면 테이블 랜덤 액세스가 없다.\n\n## SQL Server의 인덱스\n| 구분 | 클러스터드 인덱스 | 비클러스터드 인덱스 |\n|---|---|---|\n| 리프 내용 | 데이터 행 자체 | 키 값과 행 위치 지정자(Row Locator) |\n| 개수 | 테이블당 1개 | 여러 개 가능 |\n| Oracle에서 비슷한 것 | IOT | 일반 B*Tree 인덱스 |\n\n비클러스터드 인덱스에 없는 칼럼을 읽으려면 테이블을 찾아가야 한다.\n- **RID Lookup**: 클러스터드 인덱스가 없는 힙(Heap) 테이블에서 RID로 행을 찾는다.\n- **Key Lookup**: 클러스터드 인덱스가 있는 테이블에서 클러스터드 인덱스 키로 행을 찾는다.\n\n> 암기: Fast Full Scan만 Multiblock, 순서 보장 없음.",
   "keyPoints": [
    "Index Unique Scan은 Unique 인덱스의 모든 칼럼에 등치 조건이 있을 때 일어난다.",
    "Index Full Scan은 Single Block I/O로 순서를 보장하고, Index Fast Full Scan은 Multiblock I/O를 쓰며 순서를 보장하지 않는다.",
    "Index Fast Full Scan은 필요한 칼럼이 모두 인덱스에 있어야 쓸 수 있다.",
    "Index Skip Scan은 조건에 빠진 선두 칼럼의 NDV가 적고 뒤 칼럼의 NDV가 많을 때 유리하다.",
    "비트맵 인덱스는 NDV가 적은 칼럼과 조회 위주 환경에 맞고, 리버스 키 인덱스는 범위 검색에 쓸 수 없다.",
    "SQL Server에서 힙 테이블은 RID Lookup, 클러스터드 인덱스가 있는 테이블은 Key Lookup으로 행을 찾는다."
   ],
   "sources": [
    {
     "title": "Oracle Database 19c SQL Tuning Guide - Optimizer Access Paths",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/tgsql/optimizer-access-paths.html"
    },
    {
     "title": "Oracle Database 19c Concepts - Indexes and Index-Organized Tables",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/cncpt/indexes-and-index-organized-tables.html"
    },
    {
     "title": "Microsoft Learn - SQL Server index design guide",
     "url": "https://learn.microsoft.com/en-us/sql/relational-databases/sql-server-index-design-guide"
    }
   ]
  },
  {
   "id": "qp3-u03-c03",
   "summary": "인덱스를 써도 느린 가장 큰 이유는 ROWID로 테이블 블록을 하나씩 찾아가는 랜덤 액세스다. 클러스터링 팩터와 인덱스 손익분기점을 이해하고, 인덱스 칼럼 추가·커버링 인덱스·IOT·부분범위 처리로 줄이는 방법을 묻는다.",
   "body": "## 테이블 랜덤 액세스의 비용\n인덱스에서 얻은 ROWID는 디스크 위치 정보를 담은 주소이지 메모리 포인터가 아니다. ROWID 하나마다 버퍼 캐시에서 해당 블록을 찾는 과정(해시 계산, 래치 획득)을 거치고, 없으면 디스크에서 한 블록을 읽는다. 건수가 많아지면 이 비용이 급격히 커진다.\n\n## 클러스터링 팩터(Clustering Factor, CF)\n인덱스 키 순서와 테이블에 행이 저장된 순서가 얼마나 비슷한지를 나타낸다. 인덱스를 순서대로 읽으면서 **가리키는 테이블 블록이 직전과 달라질 때마다 1씩 더해** 구한다.\n\n| CF 값 | 뜻 |\n|---|---|\n| 테이블 블록 수에 가깝다 | 좋다. 이웃한 인덱스 레코드가 같은 블록을 가리킨다 |\n| 테이블 행 수에 가깝다 | 나쁘다. 레코드마다 다른 블록을 찾아간다 |\n\n풀이 예: 행 9개가 블록 3개에 있을 때, 인덱스 순서대로 찾아가는 블록 번호가\n- 1,1,1,2,2,2,3,3,3 이면 CF = 3 (블록 수와 같음, 가장 좋음)\n- 1,2,3,1,2,3,1,2,3 이면 CF = 9 (행 수와 같음, 가장 나쁨)\n\n직전과 같은 블록이면 이미 잡아 둔 버퍼를 다시 쓰므로 논리적 I/O가 늘지 않는다. CF는 인덱스마다 다르고, 테이블을 한 인덱스 순서로 재정렬하면 다른 인덱스의 CF는 나빠질 수 있다.\n\n## 인덱스 손익분기점\n읽는 건수가 늘면 어느 지점부터 Table Full Scan이 더 빠르다. 이 지점이 **인덱스 손익분기점**이다. 인덱스는 랜덤 액세스와 Single Block I/O, Full Scan은 시퀀셜 액세스와 Multiblock I/O를 쓰기 때문이다. CF가 나쁠수록, 테이블이 클수록 손익분기점은 낮아진다(더 적은 비율에서 역전된다).\n\n## 트레이스로 진단하기\n```\nRows     Row Source Operation\n-------  ---------------------------------------------------\n     30  TABLE ACCESS BY INDEX ROWID 주문 (cr=48250 ...)\n  50000   INDEX RANGE SCAN 주문_X1 (cr=250 ...)\n```\n\n인덱스에서 50,000건을 얻어 테이블을 50,000번 찾아갔지만 30건만 남았다. 테이블에서만 48,250 - 250 = 48,000블록을 읽었다. **인덱스 단계의 Rows는 많고 테이블 단계의 Rows는 적으면** 테이블에서 걸러지는 조건의 칼럼을 인덱스에 추가한다. 그러면 인덱스 단계에서 30건으로 줄어 테이블을 30번만 찾아간다.\n\n## 랜덤 액세스를 줄이는 방법\n| 방법 | 내용 |\n|---|---|\n| 인덱스 칼럼 추가 | 테이블에서 필터링하던 조건 칼럼을 기존 인덱스 뒤에 붙인다. 인덱스 스캔량은 거의 같아도 테이블 액세스가 준다 |\n| 커버링 인덱스 | 쿼리에 필요한 칼럼을 모두 인덱스에 담아 테이블을 아예 읽지 않는다 |\n| Include 인덱스 | SQL Server 기능. INCLUDE로 지정한 칼럼을 리프에만 저장해 테이블 액세스를 없앤다. 키가 아니므로 탐색 범위나 정렬에는 쓰이지 않는다 |\n| IOT | 테이블을 인덱스 구조로 만들어 PK 범위를 시퀀셜하게 읽는다 |\n| 클러스터 테이블 | 같은 키의 행을 같은 블록에 모아 저장한다 |\n\n커버링 인덱스는 결과 건수가 많을 때 효과가 크지만 칼럼이 늘수록 인덱스가 커지고 DML 부담이 는다.\n\n## 배치 I/O\n실행계획에 `TABLE ACCESS BY INDEX ROWID BATCHED`가 보이면, ROWID를 어느 정도 모은 뒤 테이블 블록 순서로 접근해 효율을 높이는 방식이다. 이때는 **결과가 인덱스 순서로 나온다고 보장할 수 없으므로** 정렬이 필요하면 ORDER BY를 반드시 써야 한다.\n\n## 부분범위 처리\n결과를 모두 만들지 않고 화면에 필요한 만큼만 먼저 보내고 멈추는 방식이다. 인덱스로 정렬까지 대신할 수 있다면, 대상이 수백만 건이어도 앞의 몇십 건만 읽고 멈추므로 손익분기점과 상관없이 인덱스가 유리하다. 앞쪽 일부만 쓰는 화면 조회에 맞고, 전체를 읽어야 하는 배치나 집계에는 효과가 없다.",
   "keyPoints": [
    "인덱스 사용 시 가장 큰 부하는 ROWID에 의한 테이블 랜덤 액세스다.",
    "클러스터링 팩터는 테이블 블록 수에 가까울수록 좋고, 행 수에 가까울수록 나쁘다.",
    "인덱스 단계 Rows가 많고 테이블 단계 Rows가 적으면, 테이블에서 필터링하던 칼럼을 인덱스에 추가한다.",
    "커버링 인덱스는 필요한 칼럼을 모두 담아 테이블 액세스를 없앤다.",
    "SQL Server의 INCLUDE 칼럼은 리프에만 저장되어 탐색 범위나 정렬에는 쓰이지 않는다.",
    "TABLE ACCESS BY INDEX ROWID BATCHED는 인덱스 순서를 보장하지 않으므로 정렬이 필요하면 ORDER BY를 쓴다."
   ],
   "sources": [
    {
     "title": "Oracle Database 19c SQL Tuning Guide - Optimizer Statistics Concepts",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/tgsql/optimizer-statistics-concepts.html"
    },
    {
     "title": "Oracle Database 19c SQL Tuning Guide - Optimizer Access Paths",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/tgsql/optimizer-access-paths.html"
    },
    {
     "title": "Microsoft Learn - SQL Server index design guide",
     "url": "https://learn.microsoft.com/en-us/sql/relational-databases/sql-server-index-design-guide"
    }
   ]
  },
  {
   "id": "qp3-u03-c04",
   "summary": "인덱스를 쓰더라도 리프 블록을 많이 읽고 조금만 남기면 비효율적이다. 스캔 범위를 정하는 액세스 조건과 읽은 뒤 거르는 필터 조건을 구분하고, 등치 조건을 앞에 두는 칼럼 순서, IN-List 변환, LIKE와 BETWEEN의 차이를 이해해야 한다.",
   "body": "## 인덱스 액세스 조건과 필터 조건\n| 구분 | 역할 |\n|---|---|\n| 인덱스 액세스 조건 | 스캔의 시작과 끝을 정해 읽을 범위를 좁힌다 |\n| 인덱스 필터 조건 | 읽은 인덱스 레코드에서 테이블로 갈지 말지를 정한다. 스캔 범위는 거의 줄이지 못한다 |\n| 테이블 필터 조건 | 테이블 블록을 읽은 뒤 최종 결과에 넣을지 정한다 |\n\n판별 규칙은 다음과 같다. 인덱스 칼럼을 앞에서부터 볼 때\n- **등치(=) 조건이 이어지는 동안과, 처음 만나는 범위 조건까지가 액세스 조건**이다.\n- 그 뒤 칼럼의 조건은 필터 조건이다.\n- 중간 칼럼의 조건이 빠지면 그 뒤 칼럼의 조건도 필터 조건이다.\n\n범위 조건 뒤의 칼럼도 시작과 끝 지점에서는 범위를 조금 줄여 주지만, 중간은 모두 읽으므로 필터로 본다.\n\n## 선행 칼럼이 등치가 아닐 때의 비효율\n판매 테이블: 2027년 12개월, 매월 판매구분 A가 80건, B가 20건 (모두 1,200건)\n\n```\nWHERE 판매월 BETWEEN '202701' AND '202712'\nAND   판매구분 = 'B'\n```\n\n| 인덱스 | 읽는 레코드 수 | 결과 |\n|---|---|---|\n| [판매구분, 판매월] | 240 (B만 모여 있음) | 240 |\n| [판매월, 판매구분] | 1,120 (맨 앞 A 80건만 건너뜀) | 240 |\n\n등치 조건 칼럼을 앞에 두면 조건에 맞는 레코드가 한곳에 모인다. 그래서 인덱스는 **등치 조건 칼럼을 앞에, 범위 조건 칼럼을 뒤에** 두는 것이 기본이다.\n\n## BETWEEN을 IN-List로 바꾸기\n인덱스를 바꿀 수 없을 때 `판매월 IN ('202701', ..., '202712')`로 쓰면 월마다 등치 조건이 되어 12번 탐색한다(실행계획에 **INLIST ITERATOR**). 각 월에서 B만 읽으므로 240건만 읽는다.\n\n주의할 점은 다음과 같다.\n- IN-List 개수만큼 **수직적 탐색이 반복**된다. 개수가 많으면 오히려 손해다.\n- 선두 값마다 건너뛸 레코드가 **적으면** 효과가 없다. 리프 블록 몇 개를 덜 읽는 이득보다 브랜치를 반복해 읽는 비용이 크다.\n\n같은 상황에서 `INDEX_SS` 힌트로 Index Skip Scan을 유도하면 조건식을 바꾸지 않고도 비슷한 효과를 얻을 수 있다.\n\n## LIKE보다 BETWEEN\n위 [판매월, 판매구분] 인덱스에서 `판매월 LIKE '2027%' AND 판매구분 = 'B'`로 쓰면 1,200건을 모두 읽는다. LIKE '2027%'는 시작 값이 '202701'이라고 확정할 수 없어 '2027'로 시작하는 첫 레코드부터 읽기 때문이다. BETWEEN은 시작이 ('202701', 'B')로 정해져 A 80건을 건너뛴다. BETWEEN이 LIKE보다 더 많이 읽는 경우는 없으므로 BETWEEN을 쓰는 편이 낫다.\n\n## IN 조건은 액세스인가 필터인가\nIN 조건은 **IN-List Iterator 방식**으로 풀리면 값마다 등치가 되어 액세스 조건이 되고, 그렇지 않으면 필터 조건이다. 늘 액세스 조건으로 만드는 것이 좋은 것은 아니다.\n\n예: [고객번호, 상품ID] 인덱스에서 `고객번호 = :c AND 상품ID IN ('A', 'B', 'C')`\n- 한 고객의 레코드가 몇 건뿐이면 고객번호만으로 한 번 탐색하고 상품ID는 필터로 거르는 편이 낫다. 수직적 탐색이 1번이면 된다.\n- 한 고객의 레코드가 아주 많으면 상품ID까지 액세스 조건으로 써서 3번 탐색하는 편이 낫다.\n\n`NUM_INDEX_KEYS(테이블 인덱스 n)` 힌트는 인덱스의 앞 n개 칼럼까지만 액세스 조건으로 쓰도록 유도한다. 위 예에서 n을 1로 하면 상품ID는 필터, 2로 하면 액세스가 된다. 공식 SQL 레퍼런스의 힌트 목록에는 없는 힌트다.\n\n> 트레이스에서 인덱스 단계의 Rows는 적은데 cr이 크면 스캔 비효율이다. 많이 읽고 인덱스에서 버렸다는 뜻이다.",
   "keyPoints": [
    "등치 조건이 이어지는 칼럼과 처음 만나는 범위 조건까지가 인덱스 액세스 조건이고, 그 뒤는 필터 조건이다.",
    "인덱스는 등치 조건 칼럼을 앞에, 범위 조건 칼럼을 뒤에 두는 것이 기본이다.",
    "BETWEEN을 IN-List로 바꾸면 값마다 등치로 탐색하지만, 수직적 탐색이 IN-List 개수만큼 반복된다.",
    "LIKE보다 BETWEEN이 스캔 시작과 끝을 더 정확히 정하므로 유리하거나 같다.",
    "IN 조건은 IN-List Iterator로 풀릴 때만 액세스 조건이다.",
    "인덱스 단계의 Rows는 적은데 cr이 크면 인덱스 스캔 비효율을 의심한다."
   ],
   "sources": [
    {
     "title": "Oracle Database 19c SQL Tuning Guide - Optimizer Access Paths",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/tgsql/optimizer-access-paths.html"
    },
    {
     "title": "Oracle Database 19c SQL Language Reference - Comments (Hints)",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Comments.html"
    },
    {
     "title": "Alibaba Cloud 개발자 커뮤니티 - NUM_INDEX_KEYS 힌트 실행 예",
     "url": "https://developer.aliyun.com/article/279878"
    }
   ]
  }
 ],
 "questions": [
  {
   "id": "qp3-u01-c01-q1",
   "conceptId": "qp3-u01-c01",
   "type": "mc",
   "stem": "Oracle 백그라운드 프로세스의 역할을 설명한 것으로 옳은 것은?",
   "choices": [
    "CKPT는 버퍼 캐시의 Dirty 버퍼를 데이터 파일에 직접 기록한다",
    "SMON은 로그 버퍼의 내용을 온라인 Redo 로그 파일에 기록한다",
    "PMON은 비정상 종료된 프로세스가 쥐고 있던 Lock과 자원을 해제한다",
    "ARCn은 변경된 데이터 블록을 모아 데이터 파일에 기록한다"
   ],
   "answer": 2,
   "explanation": "PMON은 프로세스의 비정상 종료를 감지해 Lock을 풀고 자원을 정리한다. Dirty 버퍼를 데이터 파일에 쓰는 것은 DBWn이고, CKPT는 체크포인트 정보를 컨트롤 파일과 데이터 파일 헤더에 기록한다. 로그 버퍼를 로그 파일에 쓰는 것은 LGWR, 가득 찬 온라인 Redo 로그를 복사하는 것은 ARCn이다.",
   "difficulty": 1
  },
  {
   "id": "qp3-u01-c01-q2",
   "conceptId": "qp3-u01-c01",
   "type": "mc",
   "stem": "다음에서 설명하는 원칙은?",
   "code": "DBWn이 Dirty 버퍼를 데이터 파일에 기록하려 할 때,\n그 변경에 해당하는 Redo가 아직 로그 파일에 기록되지 않았다면\nLGWR에 기록을 요청하고 끝날 때까지 기다린 뒤 데이터 블록을 기록한다.",
   "choices": [
    "Write Ahead Logging",
    "Fast Commit",
    "Automatic Archiving",
    "Multiversion Read Consistency"
   ],
   "answer": 0,
   "explanation": "데이터 블록보다 Redo를 먼저 디스크에 남기는 원칙이 Write Ahead Logging이다. 이 순서가 지켜져야 커밋되지 않은 변경이 데이터 파일에 남더라도 로그로 복구할 수 있다. Fast Commit은 Redo가 기록된 시점에 커밋을 완료하는 방식이고, Multiversion Read Consistency는 Undo로 과거 시점의 데이터를 보여 주는 기능이다.",
   "difficulty": 1
  },
  {
   "id": "qp3-u01-c01-q3",
   "conceptId": "qp3-u01-c01",
   "type": "mc",
   "stem": "한 트랜잭션이 테이블의 블록 500개를 변경하고 커밋했다. Oracle의 커밋 처리에 대한 설명으로 옳은 것은?",
   "choices": [
    "변경된 블록 500개가 모두 데이터 파일에 기록되어야 커밋이 완료된다",
    "로그 버퍼에 커밋 레코드가 적히면 로그 파일에 기록되기 전이라도 영속성이 보장된다",
    "커밋이 완료되려면 온라인 Redo 로그가 아카이브 로그로 복사되어야 한다",
    "Redo가 로그 파일에 기록되면 커밋이 완료되고, 변경된 블록은 나중에 기록될 수 있다"
   ],
   "answer": 3,
   "explanation": "Oracle은 Fast Commit 방식을 쓴다. 커밋 레코드를 포함한 Redo가 로그 파일에 기록되는 순간 커밋이 확정되고, 데이터 블록은 DBWn이 나중에 효율적인 시점에 쓴다. 로그 버퍼는 메모리이므로 거기까지만 적힌 상태로는 장애에서 살아남는다고 보장할 수 없다. 아카이브는 로그 파일이 가득 차 전환된 뒤에 하는 작업이다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u01-c01-q4",
   "conceptId": "qp3-u01-c01",
   "type": "mc",
   "stem": "Oracle의 논리적 저장 구조에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "블록은 데이터 파일을 읽고 쓰는 I/O의 최소 단위이다",
    "익스텐트 하나를 이루는 블록들은 여러 데이터 파일에 나뉘어 저장될 수 있다",
    "세그먼트 하나의 익스텐트들은 모두 같은 테이블스페이스 안에 있어야 한다",
    "테이블스페이스는 하나 이상의 데이터 파일로 이루어진다"
   ],
   "answer": 1,
   "explanation": "익스텐트는 논리적으로 연속된 블록의 묶음이며 데이터 파일 둘에 걸칠 수 없다. 여러 데이터 파일에 걸칠 수 있는 것은 세그먼트로, 한 세그먼트의 익스텐트들이 같은 테이블스페이스 안의 서로 다른 데이터 파일에 놓일 수 있다. 블록, 세그먼트, 테이블스페이스에 대한 설명은 맞다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u01-c01-q5",
   "conceptId": "qp3-u01-c01",
   "type": "mc",
   "stem": "Oracle과 SQL Server의 구조를 비교한 설명으로 옳지 않은 것은?",
   "choices": [
    "Oracle의 블록에 해당하는 SQL Server의 단위는 8KB 크기의 페이지이다",
    "Oracle과 SQL Server 모두 익스텐트 크기가 8개 블록(페이지)으로 고정되어 있다",
    "SQL Server의 Lazy Writer는 자주 쓰이지 않는 페이지를 내보내 빈 버퍼를 확보한다",
    "SQL Server도 데이터 페이지보다 로그를 먼저 기록하는 Write Ahead Logging을 사용한다"
   ],
   "answer": 1,
   "explanation": "SQL Server의 익스텐트는 연속된 8개 페이지(64KB)로 고정이지만, Oracle의 익스텐트는 크기가 고정되어 있지 않고 블록 수가 다양하다. SQL Server의 I/O 단위는 8KB 페이지이며, 두 DBMS 모두 로그를 데이터보다 먼저 기록한다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u01-c01-q6",
   "conceptId": "qp3-u01-c01",
   "type": "short",
   "stem": "다음 역할을 하는 Oracle 백그라운드 프로세스의 이름을 각각 영문 약어로 쓰시오.",
   "code": "① 인스턴스를 다시 시작할 때 필요하면 인스턴스 복구를 수행하고,\n   사용하지 않는 임시 세그먼트를 정리한다.\n② 체크포인트 정보를 컨트롤 파일과 데이터 파일 헤더에 기록하고\n   DBWn에 Dirty 버퍼를 쓰도록 알린다.",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "SMON",
     "System Monitor",
     "시스템 모니터"
    ],
    [
     "CKPT",
     "Checkpoint",
     "체크포인트"
    ]
   ],
   "explanation": "인스턴스 복구와 임시 세그먼트 정리는 SMON(System Monitor)이 맡는다. 체크포인트 정보를 컨트롤 파일과 데이터 파일 헤더에 기록하고 DBWn에 쓰기를 알리는 것은 CKPT이다. 비정상 종료된 프로세스를 정리하는 PMON과 헷갈리기 쉽다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u01-c02-q1",
   "conceptId": "qp3-u01-c02",
   "type": "mc",
   "stem": "Oracle의 SGA와 PGA에 대한 설명으로 옳은 것은?",
   "choices": [
    "해시 조인의 해시 영역은 여러 세션이 함께 쓰도록 SGA의 공유 풀에 만든다",
    "DB 버퍼 캐시는 세션마다 따로 할당되어 다른 세션이 읽은 블록을 재사용하지 못한다",
    "로그 버퍼는 PGA에 있으며 서버 프로세스가 커밋할 때 직접 로그 파일에 쓴다",
    "PGA는 프로세스마다 따로 할당되므로 그 안의 데이터를 읽을 때 래치가 필요 없다"
   ],
   "answer": 3,
   "explanation": "PGA는 다른 프로세스와 공유하지 않는 메모리라 직렬화가 필요 없다. 정렬 영역과 해시 영역은 PGA에 있다. 버퍼 캐시와 로그 버퍼는 SGA에 있어 여러 프로세스가 함께 쓰며, 로그 버퍼를 로그 파일에 쓰는 것은 LGWR이다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u01-c02-q2",
   "conceptId": "qp3-u01-c02",
   "type": "mc",
   "stem": "SQL 문의 파싱 결과와 실행계획이 저장되어 다른 세션도 재사용할 수 있는 메모리 영역은?",
   "choices": [
    "라이브러리 캐시",
    "딕셔너리 캐시",
    "DB 버퍼 캐시",
    "로그 버퍼"
   ],
   "answer": 0,
   "explanation": "공유 풀 안의 라이브러리 캐시가 SQL 공유 커서(실행계획 포함)와 PL/SQL 실행 코드를 저장한다. 딕셔너리 캐시는 테이블·칼럼·권한 같은 딕셔너리 정보를, DB 버퍼 캐시는 데이터 블록을, 로그 버퍼는 Redo를 담는다.",
   "difficulty": 1
  },
  {
   "id": "qp3-u01-c02-q3",
   "conceptId": "qp3-u01-c02",
   "type": "mc",
   "stem": "DB 버퍼 캐시의 버퍼 상태에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "Free 버퍼는 비어 있거나 데이터 파일과 내용이 같아 재사용할 수 있는 버퍼이다",
    "Pinned 버퍼는 현재 사용 중이므로 캐시에서 밀려나지 않는다",
    "Dirty 버퍼는 데이터 파일과 내용이 같으므로 디스크에 쓰지 않고 바로 덮어써도 된다",
    "버퍼 캐시는 LRU 방식으로 오래 쓰이지 않은 블록부터 밀어낸다"
   ],
   "answer": 2,
   "explanation": "Dirty 버퍼는 변경되었지만 아직 데이터 파일에 기록되지 않은 버퍼다. 그대로 덮어쓰면 변경이 사라지므로 DBWn이 디스크에 기록한 뒤에야 재사용할 수 있다. 바로 덮어써도 되는 것은 Free 버퍼다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u01-c02-q4",
   "conceptId": "qp3-u01-c02",
   "type": "mc",
   "stem": "Undo의 용도로 볼 수 없는 것은?",
   "choices": [
    "사용자가 ROLLBACK을 실행했을 때 변경 전 값으로 되돌리기",
    "인스턴스 복구에서 커밋되지 않은 변경을 되돌리기",
    "조회를 시작한 시점의 데이터를 보여 주는 읽기 일관성",
    "디스크가 손상되었을 때 백업본에 이후의 변경을 다시 적용하는 복구"
   ],
   "answer": 3,
   "explanation": "백업본에 변경을 다시 적용하는 것은 변경을 재현하는 일이므로 Redo(아카이브 로그와 온라인 Redo 로그)의 용도다. Undo는 변경 전 상태로 되돌리는 기록으로, 트랜잭션 롤백, 인스턴스 복구의 Rollback 단계, 읽기 일관성에 쓰인다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u01-c02-q5",
   "conceptId": "qp3-u01-c02",
   "type": "mc",
   "stem": "래치(Latch)와 버퍼 Lock에 대한 설명으로 옳은 것은?",
   "choices": [
    "래치는 트랜잭션이 커밋할 때까지 유지되고, 버퍼 Lock은 문장이 끝날 때까지 유지된다",
    "래치는 PGA의 정렬 영역을 보호하고, 버퍼 Lock은 로그 버퍼를 보호한다",
    "래치는 SGA의 공유 자료구조를 보호하고, 버퍼 Lock은 버퍼에 담긴 블록 내용을 보호한다",
    "래치는 행 단위로 설정되고, 버퍼 Lock은 테이블 단위로 설정된다"
   ],
   "answer": 2,
   "explanation": "래치는 해시 체인이나 LRU 리스트 같은 SGA 자료구조를 여러 프로세스가 동시에 건드릴 때 깨지지 않도록 아주 짧게 잡는 장치다. 버퍼 Lock은 찾은 버퍼의 내용을 읽거나 고치는 동안 잡는다. 커밋까지 유지되는 것은 행 Lock 같은 트랜잭션 Lock이고, PGA는 혼자 쓰므로 래치가 필요 없다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u01-c02-q6",
   "conceptId": "qp3-u01-c02",
   "type": "short",
   "stem": "Oracle 인스턴스 복구 과정이다. 빈칸에 들어갈 로그 또는 데이터의 이름을 영문으로 쓰시오.",
   "code": "1단계(Roll Forward): (  ①  ) 를 이용해 장애 직전 상태까지 변경을 다시 적용한다.\n2단계(Rollback)    : (  ②  ) 를 이용해 커밋되지 않은 변경을 되돌린다.",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "Redo",
     "리두",
     "Redo 로그",
     "Redo log",
     "온라인 Redo 로그"
    ],
    [
     "Undo",
     "언두",
     "Undo 데이터",
     "Undo data"
    ]
   ],
   "explanation": "첫 단계인 Roll Forward는 Redo를 다시 적용해 장애 직전 상태를 되살린다. 이 상태에는 커밋되지 않은 변경도 섞여 있으므로, 다음 단계인 Rollback에서 Undo로 되돌린다.",
   "difficulty": 1
  },
  {
   "id": "qp3-u01-c03-q1",
   "conceptId": "qp3-u01-c03",
   "type": "mc",
   "stem": "하드 파싱이 일어나는 SELECT 문의 처리 순서로 옳은 것은?",
   "choices": [
    "최적화 → 구문·의미 검사 → 로우 소스 생성 → 실행 → Fetch",
    "구문·의미 검사 → 최적화 → 로우 소스 생성 → 실행 → Fetch",
    "구문·의미 검사 → 로우 소스 생성 → 최적화 → 실행 → Fetch",
    "구문·의미 검사 → 최적화 → 실행 → 로우 소스 생성 → Fetch"
   ],
   "answer": 1,
   "explanation": "먼저 문법과 의미를 검사하고, 옵티마이저가 실행계획을 고른 뒤, 로우 소스 생성기가 이를 실행 가능한 형태로 바꾼다. 로우 소스 생성은 실행계획이 정해져야 할 수 있으므로 최적화 뒤, 실행 전에 온다.",
   "difficulty": 1
  },
  {
   "id": "qp3-u01-c03-q2",
   "conceptId": "qp3-u01-c03",
   "type": "mc",
   "stem": "소프트 파싱에 대한 설명으로 옳은 것은?",
   "choices": [
    "라이브러리 캐시에서 공유할 수 있는 커서를 찾아 최적화와 로우 소스 생성을 건너뛴다",
    "버퍼 캐시에서 데이터 블록을 찾아 디스크 I/O를 건너뛴다",
    "구문 검사를 생략하고 의미 검사만 한 뒤 최적화를 다시 수행한다",
    "바인드 변수를 쓴 SQL에서만 일어나며, 상수를 쓴 SQL은 늘 하드 파싱한다"
   ],
   "answer": 0,
   "explanation": "소프트 파싱은 이미 만들어진 커서를 재사용하므로 가장 무거운 최적화와 로우 소스 생성을 하지 않는다. 버퍼 캐시의 블록 재사용은 파싱이 아니라 I/O 문제다. 바인드 변수가 없어도 문장과 환경이 같으면 커서를 공유할 수 있다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u01-c03-q3",
   "conceptId": "qp3-u01-c03",
   "type": "mc",
   "stem": "사원 테이블에 '부서명' 칼럼이 없을 때, 다음 SQL의 처리 결과로 옳은 것은?",
   "code": "SELECT 사원번호, 부서명 FROM 사원 WHERE 사원번호 = 100;",
   "choices": [
    "의미 검사에서 오류가 발생한다",
    "구문 검사에서 오류가 발생한다",
    "최적화 단계에서 오류가 발생한다",
    "Fetch 단계에서 첫 행을 보낼 때 오류가 발생한다"
   ],
   "answer": 0,
   "explanation": "이 문장은 문법에는 맞으므로 구문 검사는 통과한다. 칼럼이 실제로 있는지, 권한이 있는지는 의미 검사에서 확인하므로 여기서 오류가 난다. 파싱 단계에서 실패했으므로 최적화나 Fetch까지 가지 않는다.",
   "difficulty": 1
  },
  {
   "id": "qp3-u01-c03-q4",
   "conceptId": "qp3-u01-c03",
   "type": "mc",
   "stem": "하드 파싱의 부담에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "조인 순서와 액세스 경로의 많은 조합을 비교하느라 CPU를 많이 쓴다",
    "하드 파싱의 부담은 주로 테이블의 데이터 블록을 미리 모두 읽어 두는 데서 생긴다",
    "테이블, 칼럼, 인덱스 등의 정보를 얻으려고 데이터 딕셔너리를 여러 번 조회한다",
    "라이브러리 캐시를 여러 번 접근해 래치 경합을 일으킬 수 있다"
   ],
   "answer": 1,
   "explanation": "하드 파싱은 실행계획을 만드는 과정이지 대상 데이터를 읽어 두는 과정이 아니다. 옵티마이저가 많은 후보를 비교하면서 CPU를 쓰고, 그 과정에서 딕셔너리와 라이브러리 캐시를 반복 접근해 래치 경합이 생기는 것이 부담의 원인이다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u01-c03-q5",
   "conceptId": "qp3-u01-c03",
   "type": "mc",
   "stem": "SELECT와 UPDATE의 처리 과정을 비교한 설명으로 옳은 것은?",
   "choices": [
    "UPDATE도 변경한 행을 Fetch 단계에서 여러 번 나누어 클라이언트에 보낸다",
    "SELECT는 늘 Current 모드로 블록을 읽어 커밋되지 않은 변경까지 보여 준다",
    "UPDATE는 변경할 블록을 Current 모드로 읽어 고치고, Undo와 Redo를 생성한다",
    "UPDATE는 파싱과 최적화 없이 바로 실행 단계로 들어간다"
   ],
   "answer": 2,
   "explanation": "DML은 대상 행을 Consistent 모드로 찾더라도 변경은 최신 상태의 블록에 해야 하므로 Current 모드로 읽는다. 결과 집합을 보내지 않으므로 Fetch 단계가 없고, SELECT와 마찬가지로 파싱과 최적화를 거친다. SELECT는 주로 Consistent 모드로 읽어 커밋되지 않은 다른 트랜잭션의 변경은 보지 않는다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u01-c03-q6",
   "conceptId": "qp3-u01-c03",
   "type": "short",
   "stem": "옵티마이저가 선택한 실행계획을 SQL 엔진이 실제로 실행할 수 있는 코드(프로시저) 형태로 바꾸는 구성 요소의 이름을 쓰시오.",
   "answers": [
    [
     "로우 소스 생성기",
     "로우 소스 제너레이터",
     "로우소스생성기",
     "Row Source Generator",
     "Row-Source Generator"
    ]
   ],
   "explanation": "로우 소스 생성기(Row Source Generator)는 최적화가 끝난 실행계획을 받아 실행 가능한 코드로 만든다. 실행계획을 고르는 것은 옵티마이저이고, 만들어진 코드를 실행하는 것은 SQL 엔진이다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u01-c04-q1",
   "conceptId": "qp3-u01-c04",
   "type": "short",
   "stem": "다음 트레이스 결과에서 버퍼 캐시 히트율은 몇 %인지 숫자만 쓰시오.",
   "code": "call     count    cpu  elapsed     disk    query  current     rows\n------- ------ ------ -------- -------- -------- -------- --------\nParse        1   0.00     0.00        0        0        0        0\nExecute      1   0.00     0.00        0        0        0        0\nFetch       11   0.90     6.20     4500    29000     1000     1000\n------- ------ ------ -------- -------- -------- -------- --------\ntotal       13   0.90     6.20     4500    29000     1000     1000",
   "answers": [
    [
     "85",
     "85%",
     "85.0",
     "85.00"
    ]
   ],
   "explanation": "논리적 I/O는 query + current = 29,000 + 1,000 = 30,000이다. 히트율은 (1 - 4,500 / 30,000) x 100 = 85%이다. query만으로 나누거나 disk를 분모에 더하면 틀린다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u01-c04-q2",
   "conceptId": "qp3-u01-c04",
   "type": "mc",
   "stem": "논리적 I/O와 물리적 I/O에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "논리적 I/O는 SQL을 처리하면서 읽은 총 블록 수를 뜻한다",
    "물리적 I/O는 버퍼 캐시에서 찾지 못해 디스크에서 읽은 블록 수를 뜻한다",
    "논리적 I/O를 줄이면 물리적 I/O도 함께 줄어드는 효과가 있다",
    "물리적 I/O는 반복 실행해도 늘 같지만 논리적 I/O는 크게 달라진다"
   ],
   "answer": 3,
   "explanation": "설명이 거꾸로다. 물리적 I/O는 그때 버퍼 캐시에 무엇이 올라와 있느냐에 따라 달라지고, 논리적 I/O는 SQL과 데이터가 그대로면 거의 일정하다. 물리적 I/O는 논리적 I/O에 (100 - 히트율)%를 곱한 값이므로 논리적 I/O를 줄이면 함께 줄어든다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u01-c04-q3",
   "conceptId": "qp3-u01-c04",
   "type": "mc",
   "stem": "버퍼 캐시 히트율이 90%로 일정하다고 가정한다. 튜닝으로 논리적 I/O를 200,000블록에서 10,000블록으로 줄였을 때, 물리적 I/O의 변화로 옳은 것은?",
   "choices": [
    "180,000블록에서 9,000블록으로 줄어든다",
    "20,000블록 그대로 변하지 않는다",
    "20,000블록에서 1,000블록으로 줄어든다",
    "2,000블록에서 100블록으로 줄어든다"
   ],
   "answer": 2,
   "explanation": "물리적 I/O = 논리적 I/O x (100 - 90) / 100 이다. 튜닝 전은 200,000 x 0.1 = 20,000블록, 튜닝 후는 10,000 x 0.1 = 1,000블록이다. 180,000과 9,000은 캐시에서 찾은 블록 수다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u01-c04-q4",
   "conceptId": "qp3-u01-c04",
   "type": "mc",
   "stem": "다음 SQL 수행 결과에 대한 해석으로 가장 적절한 것은? (SQL에 집계 함수는 없다)",
   "code": "call     count    cpu  elapsed     disk    query  current     rows\n------- ------ ------ -------- -------- -------- -------- --------\ntotal        4  38.20    41.50     3000  3000000        0       10",
   "choices": [
    "결과 10건을 위해 300만 블록을 읽었으므로 논리적 I/O를 줄여야 한다",
    "히트율이 99%를 넘으므로 더 튜닝할 필요가 없는 효율적인 SQL이다",
    "디스크에서 읽은 양이 적으므로 응답이 느리다면 네트워크 문제로만 볼 수 있다",
    "버퍼 캐시 크기를 늘리면 읽는 블록 수 300만이 크게 줄어든다"
   ],
   "answer": 0,
   "explanation": "히트율은 (1 - 3,000 / 3,000,000) x 100 = 99.9%로 높지만, 한 건을 얻는 데 30만 블록을 읽은 셈이다. 논리적 I/O도 래치와 CPU를 쓰므로 cpu 시간이 크게 나온다. 버퍼 캐시를 늘리면 물리적 I/O는 줄 수 있어도 SQL이 요청하는 논리적 블록 수는 그대로다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u01-c04-q5",
   "conceptId": "qp3-u01-c04",
   "type": "mc",
   "stem": "랜덤 액세스에 해당하는 것은?",
   "choices": [
    "인덱스 리프 블록을 연결된 순서대로 차례로 읽는 것",
    "테이블의 첫 블록부터 마지막 블록까지 이어진 순서대로 차례차례 읽는 것",
    "인덱스 세그먼트 전체를 여러 블록씩 묶어 읽는 것",
    "인덱스 리프 블록에서 얻은 ROWID로 테이블 블록을 하나씩 찾아가는 것"
   ],
   "answer": 3,
   "explanation": "랜덤 액세스는 레코드 하나를 읽기 위해 블록 하나씩 접근하는 방식이며, ROWID에 의한 테이블 액세스가 대표적이다. 리프 블록 스캔, Table Full Scan, Index Fast Full Scan은 이어진 블록을 차례로 읽는 시퀀셜 액세스에 해당한다.",
   "difficulty": 1
  },
  {
   "id": "qp3-u01-c04-q6",
   "conceptId": "qp3-u01-c04",
   "type": "mc",
   "stem": "집계가 없는 SQL 네 개의 수행 결과이다. 결과 한 건당 읽은 블록 수가 가장 많아 먼저 점검해야 할 SQL은?",
   "code": "SQL     query  current     rows\n----  -------  -------  -------\nA       50000        0    50000\nB       12000        0      600\nC       30000        0       15\nD        4000        0       40",
   "choices": [
    "SQL A",
    "SQL C",
    "SQL B",
    "SQL D"
   ],
   "answer": 1,
   "explanation": "한 건당 블록 수는 (query + current) / rows 로 구한다. A는 50,000 / 50,000 = 1, B는 12,000 / 600 = 20, C는 30,000 / 15 = 2,000, D는 4,000 / 40 = 100이다. 총 블록 수는 A가 가장 많지만 읽은 만큼 결과를 내보냈으므로 비효율은 C가 가장 크다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u01-c05-q1",
   "conceptId": "qp3-u01-c05",
   "type": "mc",
   "stem": "I/O 방식과 대기 이벤트의 연결로 옳은 것은?",
   "choices": [
    "Table Full Scan의 여러 블록 읽기 - db file sequential read",
    "Index Range Scan의 리프 블록 읽기 - db file sequential read",
    "ROWID에 의한 테이블 블록 읽기 - db file scattered read",
    "Index Fast Full Scan의 여러 블록 읽기 - log file sync"
   ],
   "answer": 1,
   "explanation": "인덱스 블록이나 ROWID로 찾는 테이블 블록은 한 블록씩 읽으므로 db file sequential read로 나타난다. Table Full Scan과 Index Fast Full Scan처럼 여러 블록을 한 번에 읽으면 db file scattered read가 나타난다. log file sync는 커밋할 때 로그 기록을 기다리는 이벤트다.",
   "difficulty": 1
  },
  {
   "id": "qp3-u01-c05-q2",
   "conceptId": "qp3-u01-c05",
   "type": "mc",
   "stem": "다음 조건에서 Table Full Scan을 할 때 발생하는 디스크 I/O Call 횟수는?",
   "code": "- 테이블: 24블록짜리 익스텐트 5개 (총 120블록, 모두 읽어야 함)\n- 한 번의 I/O Call로 읽는 최대 블록 수: 16\n- 버퍼 캐시에 올라와 있는 블록은 없음\n- Direct Path I/O는 사용하지 않음",
   "choices": [
    "8회",
    "5회",
    "120회",
    "10회"
   ],
   "answer": 3,
   "explanation": "한 번의 I/O Call은 익스텐트 경계를 넘지 못하므로 익스텐트마다 따로 계산한다. 24블록은 16 + 8로 2회에 나누어 읽고, 익스텐트가 5개이므로 2 x 5 = 10회다. 전체 120블록을 16으로 나눈 7.5를 올림해 8회라고 하면 익스텐트 경계를 무시한 계산이 된다.",
   "difficulty": 3
  },
  {
   "id": "qp3-u01-c05-q3",
   "conceptId": "qp3-u01-c05",
   "type": "short",
   "stem": "다음 조건에서 이 익스텐트를 Full Scan할 때 발생하는 디스크 I/O Call은 몇 회인지 숫자만 쓰시오.",
   "code": "- 익스텐트 1개, 블록 16개 (1번 ~ 16번이 차례로 이어져 있음)\n- 한 번의 I/O Call로 읽는 최대 블록 수: 16\n- 5번 블록과 11번 블록은 이미 버퍼 캐시에 있음\n- Direct Path I/O는 사용하지 않음",
   "answers": [
    [
     "3",
     "3회",
     "3번"
    ]
   ],
   "explanation": "캐시된 블록은 디스크에서 읽지 않으므로 그 자리에서 호출이 끊긴다. 1~4번, 6~10번, 12~16번 블록을 각각 한 번에 읽어 3회다. 캐시된 블록이 없었다면 16블록을 한 번에 읽어 1회로 끝난다.",
   "difficulty": 3
  },
  {
   "id": "qp3-u01-c05-q4",
   "conceptId": "qp3-u01-c05",
   "type": "mc",
   "stem": "Table Full Scan과 인덱스를 이용한 테이블 액세스를 비교한 설명으로 옳지 않은 것은?",
   "choices": [
    "읽어야 할 데이터가 테이블의 대부분이어도 인덱스를 쓰면 늘 Full Scan보다 빠르다",
    "Full Scan은 Multiblock I/O를 쓰므로 블록 수에 비해 I/O Call 횟수가 적다",
    "인덱스로 테이블을 읽으면 ROWID마다 랜덤 액세스가 일어난다",
    "큰 테이블에서 몇 건만 찾을 때는 인덱스가 유리하다"
   ],
   "answer": 0,
   "explanation": "읽을 비율이 커지면 인덱스는 행마다 Single Block I/O로 테이블을 찾아가고 같은 블록을 여러 번 방문하게 되어 Full Scan보다 느려진다. Full Scan은 모든 블록을 한 번씩만, 여러 블록을 묶어 읽는다. 인덱스는 소량을 골라 읽을 때 유리하다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u01-c05-q5",
   "conceptId": "qp3-u01-c05",
   "type": "mc",
   "stem": "버퍼 캐시를 거치지 않고 읽거나 쓰는 Direct Path I/O가 일어나는 경우로 가장 거리가 먼 것은?",
   "choices": [
    "병렬 쿼리의 여러 서버 프로세스가 큰 테이블을 나누어 Full Scan할 때",
    "정렬할 데이터가 메모리를 넘쳐 Temp 영역에 쓸 때",
    "Index Unique Scan으로 얻은 ROWID로 테이블 한 건을 읽을 때",
    "append 힌트로 Direct Path Insert를 할 때"
   ],
   "answer": 2,
   "explanation": "인덱스와 ROWID로 몇 건을 찾는 읽기는 버퍼 캐시를 거치는 일반적인 Single Block I/O다. 병렬 쿼리의 Full Scan, 정렬·해시 작업의 Temp 읽기와 쓰기, Direct Path Insert는 PGA와 파일 사이에서 직접 이루어진다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u01-c05-q6",
   "conceptId": "qp3-u01-c05",
   "type": "mc",
   "stem": "인덱스를 경유해 대량의 행을 읽던 배치 SQL을 튜닝했더니 대기 이벤트가 다음과 같이 바뀌었다. 튜닝 내용으로 가장 적절한 추정은?",
   "code": "[튜닝 전]\nEvent waited on              Times Waited  Total Waited\n---------------------------  ------------  ------------\ndb file sequential read            412000       1650.00\n\n[튜닝 후]\nEvent waited on              Times Waited  Total Waited\n---------------------------  ------------  ------------\ndb file scattered read               3200         48.00\ndb file sequential read                15          0.05",
   "choices": [
    "Table Full Scan을 Index Range Scan으로 바꾸어 한 블록씩 읽게 했다",
    "커밋 횟수를 줄여 로그 기록 대기를 없앴다",
    "병렬 쿼리를 적용해 모든 블록을 Direct Path로 읽게 했다",
    "인덱스 경유 랜덤 액세스를 Table Full Scan으로 바꾸어 여러 블록씩 읽게 했다"
   ],
   "answer": 3,
   "explanation": "튜닝 전에 많던 db file sequential read는 한 블록씩 읽는 인덱스 경유 액세스의 대기다. 튜닝 후에는 여러 블록을 묶어 읽는 db file scattered read가 대부분이므로 Full Scan으로 바뀐 것으로 볼 수 있다. Direct Path로 읽었다면 direct path read가, 커밋이 문제였다면 log file sync가 나타났을 것이다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u02-c01-q1",
   "conceptId": "qp3-u02-c01",
   "type": "mc",
   "stem": "다음 실행계획의 수행 순서를 Id로 바르게 나열한 것은?",
   "code": "---------------------------------------------------------\n| Id  | Operation                       | Name    | Rows |\n---------------------------------------------------------\n|   0 | SELECT STATEMENT                |         |   50 |\n|   1 |  SORT ORDER BY                  |         |   50 |\n|*  2 |   HASH JOIN                     |         |   50 |\n|   3 |    TABLE ACCESS FULL            | 부서    |   10 |\n|   4 |    NESTED LOOPS                 |         |   50 |\n|   5 |     TABLE ACCESS BY INDEX ROWID | 사원    |   50 |\n|*  6 |      INDEX RANGE SCAN           | 사원_X1 |   50 |\n|   7 |     TABLE ACCESS BY INDEX ROWID | 급여    |    1 |\n|*  8 |      INDEX UNIQUE SCAN          | 급여_PK |    1 |\n---------------------------------------------------------",
   "choices": [
    "6 → 5 → 8 → 7 → 4 → 3 → 2 → 1 → 0",
    "3 → 5 → 6 → 7 → 8 → 4 → 2 → 1 → 0",
    "3 → 6 → 5 → 8 → 7 → 4 → 2 → 1 → 0",
    "8 → 7 → 6 → 5 → 4 → 3 → 2 → 1 → 0"
   ],
   "answer": 2,
   "explanation": "Id 2의 자식은 3과 4이고 위에 있는 3이 먼저다. 그다음 4의 자식 중 위에 있는 5로 내려가 자식 6부터 6 → 5, 이어서 8 → 7을 수행하고 4로 올라온다. 마지막으로 2 → 1 → 0이다. 맨 아래부터 거꾸로 읽거나 가장 깊은 단계부터 시작하면 형제 순서가 틀린다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u02-c01-q2",
   "conceptId": "qp3-u02-c01",
   "type": "short",
   "stem": "다음 실행계획을 수행 순서대로 나열할 때, 첫 번째로 수행되는 단계(①)와 네 번째로 수행되는 단계(②)의 Id를 숫자로 쓰시오.",
   "code": "----------------------------------------------------------\n| Id  | Operation                      | Name      | Rows |\n----------------------------------------------------------\n|   0 | SELECT STATEMENT               |           |  300 |\n|*  1 |  HASH JOIN                     |           |  300 |\n|   2 |   TABLE ACCESS BY INDEX ROWID  | 상품      |   30 |\n|*  3 |    INDEX RANGE SCAN            | 상품_X1   |   30 |\n|*  4 |   HASH JOIN                    |           | 1000 |\n|   5 |    TABLE ACCESS FULL           | 매장      |  100 |\n|*  6 |    TABLE ACCESS FULL           | 판매      | 1000 |\n----------------------------------------------------------",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "3"
    ],
    [
     "6"
    ]
   ],
   "explanation": "Id 1의 자식 가운데 위에 있는 2로 먼저 내려가고, 2의 자식 3이 가장 먼저 수행된다. 이어서 2, 그다음 4의 자식인 5와 6이 차례로 수행된다. 전체 순서는 3 → 2 → 5 → 6 → 4 → 1 → 0이므로 네 번째는 6이다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u02-c01-q3",
   "conceptId": "qp3-u02-c01",
   "type": "mc",
   "stem": "다음 실행계획의 조건 처리에 대한 설명으로 옳은 것은? (주문_X1 인덱스는 [고객번호, 주문일자] 순으로 구성)",
   "code": "---------------------------------------------------------\n| Id  | Operation                    | Name    | Rows |\n---------------------------------------------------------\n|   0 | SELECT STATEMENT             |         |   10 |\n|*  1 |  TABLE ACCESS BY INDEX ROWID | 주문    |   10 |\n|*  2 |   INDEX RANGE SCAN           | 주문_X1 |  500 |\n---------------------------------------------------------\nPredicate Information (identified by operation id):\n   1 - filter(\"주문금액\">=1000000)\n   2 - access(\"고객번호\"='C100' AND \"주문일자\">='20270101'\n              AND \"주문일자\"<='20270131')",
   "choices": [
    "주문금액 조건은 인덱스 스캔 범위를 정하는 데 쓰였다",
    "주문금액이 조건에 맞지 않는 행도 테이블 블록을 읽어야 버릴 수 있다",
    "고객번호와 주문일자 조건은 테이블 블록을 읽은 뒤에 걸러졌다",
    "Id 1의 filter 조건은 인덱스 블록 안에서 확인되었다"
   ],
   "answer": 1,
   "explanation": "Id 2의 access 조건인 고객번호와 주문일자가 인덱스 스캔 범위를 정한다. 주문금액은 인덱스에 없는 칼럼이므로 Id 1, 즉 테이블 단계의 filter로 나타나며 테이블 블록을 읽은 뒤 버릴지 결정한다. 버려지는 행이 많으면 인덱스에 주문금액을 추가하는 것을 검토한다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u02-c01-q4",
   "conceptId": "qp3-u02-c01",
   "type": "mc",
   "stem": "EXPLAIN PLAN과 DBMS_XPLAN.DISPLAY로 확인한 실행계획에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "Rows에는 SQL을 실제로 실행해 센 행 수가 표시된다",
    "EXPLAIN PLAN은 대상 SQL을 실행하지 않고 계획을 PLAN_TABLE에 저장한다",
    "Cost는 옵티마이저가 추정한 상대적 비용으로 자식 단계의 비용이 포함된다",
    "바인드 변수를 쓴 SQL은 실제 실행계획과 다를 수 있다"
   ],
   "answer": 0,
   "explanation": "EXPLAIN PLAN은 SQL을 실행하지 않으므로 실제 행 수를 알 수 없다. Rows는 통계정보로 추정한 카디널리티다. 실제 행 수(A-Rows)는 실행 통계를 수집해 실행한 뒤 DBMS_XPLAN.DISPLAY_CURSOR로 확인한다.",
   "difficulty": 1
  },
  {
   "id": "qp3-u02-c01-q5",
   "conceptId": "qp3-u02-c01",
   "type": "mc",
   "stem": "SQL Server에서 SQL을 실제로 실행하지 않고 예상 실행계획만 확인하는 명령은?",
   "choices": [
    "SET SHOWPLAN_TEXT ON",
    "SET STATISTICS PROFILE ON",
    "SET STATISTICS IO ON",
    "SET AUTOTRACE ON"
   ],
   "answer": 0,
   "explanation": "SHOWPLAN_TEXT를 켜면 이후의 문장을 실행하지 않고 계획만 돌려준다. STATISTICS PROFILE은 SQL을 실행하고 결과와 함께 실제 수행 정보를 보여 주며, STATISTICS IO는 읽은 페이지 수를 보여 준다. AUTOTRACE는 Oracle SQL*Plus의 기능이다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u02-c01-q6",
   "conceptId": "qp3-u02-c01",
   "type": "mc",
   "stem": "다음은 NL 조인 실행계획의 일부이다. 수행 과정을 바르게 설명한 것은?",
   "code": "---------------------------------------------------------------------\n| Id  | Operation                     | Name    | Rows | Bytes | Cost |\n---------------------------------------------------------------------\n|   0 | SELECT STATEMENT              |         |   20 |  1400 |   26 |\n|   1 |  NESTED LOOPS                 |         |   20 |  1400 |   26 |\n|   2 |   TABLE ACCESS BY INDEX ROWID | 고객    |    5 |   150 |    6 |\n|*  3 |    INDEX RANGE SCAN           | 고객_X1 |    5 |       |    1 |\n|   4 |   TABLE ACCESS BY INDEX ROWID | 주문    |    4 |   160 |    4 |\n|*  5 |    INDEX RANGE SCAN           | 주문_X1 |    4 |       |    2 |\n---------------------------------------------------------------------",
   "choices": [
    "주문 테이블을 먼저 읽고 얻은 행마다 고객_X1 인덱스를 탐색한다",
    "고객 테이블에서 얻은 행마다 주문_X1 인덱스 탐색과 주문 테이블 액세스를 반복한다",
    "고객과 주문을 각각 한 번씩만 읽은 뒤 메모리에서 정렬하며 짝을 맞춘다",
    "주문_X1을 끝까지 읽은 뒤 고객 테이블을 Full Scan하여 짝을 찾는다"
   ],
   "answer": 1,
   "explanation": "NESTED LOOPS의 자식 중 위에 있는 고객 쪽이 먼저 수행되는 바깥(드라이빙) 집합이고, 아래의 주문 쪽이 안쪽 집합이다. 바깥에서 한 행이 나올 때마다 안쪽의 인덱스 탐색과 테이블 액세스를 반복한다. 양쪽을 정렬해 짝을 맞추는 것은 소트 머지 조인이다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u02-c02-q1",
   "conceptId": "qp3-u02-c02",
   "type": "short",
   "stem": "다음 트레이스에서 인덱스 단계를 뺀, 주문 테이블 액세스 단계가 스스로 읽은 블록 수(cr 기준)를 숫자만 쓰시오.",
   "code": "Rows     Row Source Operation\n-------  ---------------------------------------------------\n    120  TABLE ACCESS BY INDEX ROWID 주문 (cr=10000 pr=2500 pw=0 time=3100000 us)\n  12000   INDEX RANGE SCAN 주문_X1 (cr=300 pr=40 pw=0 time=42000 us)",
   "answers": [
    [
     "9700",
     "9,700",
     "9700블록",
     "9700개"
    ]
   ],
   "explanation": "cr은 자식 단계를 포함한 누적값이다. 테이블 단계의 10,000에서 자식인 인덱스 단계의 300을 빼면 9,700블록이다. ROWID로 테이블을 찾아간 랜덤 액세스가 전체 I/O의 대부분을 차지한다는 것을 알 수 있다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u02-c02-q2",
   "conceptId": "qp3-u02-c02",
   "type": "mc",
   "stem": "다음 Call 통계를 해석한 것으로 옳은 것은?",
   "code": "call     count    cpu  elapsed     disk    query  current     rows\n------- ------ ------ -------- -------- -------- -------- --------\ntotal       13   2.10    52.10    48000    60000        0     1000",
   "choices": [
    "cpu가 elapsed보다 훨씬 작으므로 대기 없이 CPU만 사용한 SQL이다",
    "query가 disk보다 크므로 모든 블록을 디스크에서 읽었고 버퍼 캐시 히트율은 0%이다",
    "elapsed와 cpu의 차이가 크고 disk가 많으므로 디스크 I/O 대기를 먼저 의심한다",
    "current가 0이므로 논리적 I/O가 한 번도 일어나지 않았다"
   ],
   "answer": 2,
   "explanation": "elapsed 52.10초 가운데 cpu는 2.10초뿐이므로 약 50초는 무언가를 기다린 시간이다. 읽은 60,000블록 중 48,000블록을 디스크에서 읽었으므로 I/O 대기가 유력하다. 히트율은 (1 - 48,000 / 60,000) x 100 = 20%이고, 논리적 I/O는 query + current로 60,000이다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u02-c02-q3",
   "conceptId": "qp3-u02-c02",
   "type": "mc",
   "stem": "다음 트레이스에서 스스로 읽은 블록 수(자식 단계의 값을 뺀 cr)가 가장 많은 단계는?",
   "code": "Rows     Row Source Operation\n-------  ---------------------------------------------------\n     50  NESTED LOOPS (cr=30560 pr=900 pw=0 time=812000 us)\n  10000   TABLE ACCESS BY INDEX ROWID 주문 (cr=520 pr=80 pw=0 time=61000 us)\n  10000    INDEX RANGE SCAN 주문_X1 (cr=40 pr=10 pw=0 time=9000 us)\n     50   TABLE ACCESS BY INDEX ROWID 고객 (cr=30040 pr=820 pw=0 time=730000 us)\n  10000    INDEX UNIQUE SCAN 고객_PK (cr=20040 pr=20 pw=0 time=210000 us)",
   "choices": [
    "NESTED LOOPS",
    "TABLE ACCESS BY INDEX ROWID 고객",
    "TABLE ACCESS BY INDEX ROWID 주문",
    "INDEX UNIQUE SCAN 고객_PK"
   ],
   "answer": 3,
   "explanation": "고객_PK 인덱스는 자식이 없으므로 20,040블록 전부가 자기 몫이다. 고객 테이블은 30,040 - 20,040 = 10,000블록, 주문 테이블은 520 - 40 = 480블록이다. NESTED LOOPS는 30,560 - (520 + 30,040) = 0이며, 누적값이 가장 크다고 해서 스스로 읽은 것이 아니다.",
   "difficulty": 3
  },
  {
   "id": "qp3-u02-c02-q4",
   "conceptId": "qp3-u02-c02",
   "type": "mc",
   "stem": "DBMS_XPLAN.DISPLAY_CURSOR로 얻은 다음 결과에 대한 해석으로 옳은 것은?",
   "code": "--------------------------------------------------------------------------------\n| Id  | Operation                     | Name    | Starts | E-Rows | A-Rows | Buffers |\n--------------------------------------------------------------------------------\n|   0 | SELECT STATEMENT              |         |      1 |        |   5000 |    9100 |\n|   1 |  NESTED LOOPS                 |         |      1 |   5000 |   5000 |    9100 |\n|*  2 |   TABLE ACCESS FULL           | 고객    |      1 |   1000 |   1000 |    1000 |\n|   3 |   TABLE ACCESS BY INDEX ROWID | 주문    |   1000 |      5 |   5000 |    8100 |\n|*  4 |    INDEX RANGE SCAN           | 주문_X1 |   1000 |      5 |   5000 |    3100 |\n--------------------------------------------------------------------------------",
   "choices": [
    "Id 4는 5건을 예상했는데 5,000건이 나왔으므로 예상이 1,000배 빗나갔다",
    "Id 3의 Buffers 8,100은 인덱스를 제외하고 테이블에서만 읽은 블록 수이다",
    "Id 4는 1,000번 실행되었고 1회당 5건을 예상했으므로, 실제 5,000건은 예상과 맞다",
    "Id 2는 1,000번 반복 실행되어 고객 테이블을 1,000번 Full Scan했다"
   ],
   "answer": 2,
   "explanation": "E-Rows는 한 번 실행할 때의 예상 행 수이고 A-Rows는 모든 실행을 합친 실제 행 수다. E-Rows x Starts = 5 x 1,000 = 5,000으로 A-Rows와 같다. Buffers는 자식을 포함한 누적값이므로 주문 테이블만의 몫은 8,100 - 3,100 = 5,000이고, Id 2의 Starts는 1이므로 Full Scan은 한 번이다.",
   "difficulty": 3
  },
  {
   "id": "qp3-u02-c02-q5",
   "conceptId": "qp3-u02-c02",
   "type": "mc",
   "stem": "다음 결과에서 이 SQL이 한 번의 Fetch Call로 가져온 평균 행 수에 가장 가까운 것은?",
   "code": "call     count    cpu  elapsed     disk    query  current     rows\n------- ------ ------ -------- -------- -------- -------- --------\nParse        1   0.00     0.00        0        0        0        0\nExecute      1   0.00     0.00        0        0        0        0\nFetch     2001   0.35     0.41        0     2300        0    20000\n------- ------ ------ -------- -------- -------- -------- --------\ntotal     2003   0.35     0.41        0     2300        0    20000",
   "choices": [
    "약 10행",
    "약 1행",
    "약 100행",
    "약 1,000행"
   ],
   "answer": 0,
   "explanation": "rows를 Fetch count로 나누면 20,000 / 2,001 = 약 10행이다. 한 번에 가져오는 행 수가 적으면 Fetch Call이 많아지고 같은 블록을 여러 번 다시 읽을 수 있으므로, ArraySize를 키우는 것을 검토한다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u02-c02-q6",
   "conceptId": "qp3-u02-c02",
   "type": "mc",
   "stem": "TKPROF 결과의 항목에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "query는 Consistent 모드로 읽은 블록 수이다",
    "current는 Current 모드로 읽은 블록 수로, 주로 DML에서 나타난다",
    "SELECT의 결과 행 수는 Fetch에, DML이 처리한 행 수는 Execute에 rows로 표시된다",
    "disk는 디스크에서 읽은 블록 수이므로 query와 current를 더한 값보다 늘 크다"
   ],
   "answer": 3,
   "explanation": "버퍼 캐시를 거치는 일반적인 읽기에서는 논리적 I/O(query + current) 가운데 캐시에 없던 블록만 디스크에서 읽으므로 disk가 더 크다고 할 수 없고, 보통은 더 작다. query와 current는 각각 Consistent 모드와 Current 모드로 읽은 블록 수이며, SELECT는 Fetch, DML은 Execute에 rows가 표시된다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u02-c03-q1",
   "conceptId": "qp3-u02-c03",
   "type": "mc",
   "stem": "대기 이벤트와 주된 원인의 연결로 옳지 않은 것은?",
   "choices": [
    "log file sync - 한 건마다 커밋하는 프로그램처럼 커밋이 지나치게 잦다",
    "buffer busy waits - 공유 풀이 작아 실행계획이 자주 밀려난다",
    "db file sequential read - 인덱스를 경유한 테이블 랜덤 액세스가 많다",
    "enq: TX - row lock contention - 다른 트랜잭션이 잠근 행을 고치려 한다"
   ],
   "answer": 1,
   "explanation": "buffer busy waits는 버퍼 캐시에 있는 같은 버퍼를 여러 세션이 동시에 쓰려고 할 때 생긴다. 실행계획이 공유 풀에서 밀려나면 하드 파싱이 늘어 라이브러리 캐시나 공유 풀 래치 대기로 나타난다. 잦은 커밋, 랜덤 액세스, 행 Lock 경합은 각각 바르게 연결되었다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u02-c03-q2",
   "conceptId": "qp3-u02-c03",
   "type": "mc",
   "stem": "다음 분석 결과에 따른 조치로 가장 적절한 것은?",
   "code": "- 상위 대기 이벤트: latch: shared pool, library cache 관련 대기\n- 초당 하드 파싱 횟수가 매우 많음\n- 라이브러리 캐시에 WHERE 주문번호 = 1001, WHERE 주문번호 = 1002 처럼\n  조건값만 다른 SQL이 수만 개 존재",
   "choices": [
    "DB 버퍼 캐시를 늘려 디스크에서 읽는 블록 수를 줄인다",
    "SQL의 조건값을 바인드 변수로 바꾸어 커서를 공유하게 한다",
    "커밋을 여러 건마다 한 번씩 하도록 바꾼다",
    "조회 조건에 맞는 인덱스를 추가해 Full Scan을 없앤다"
   ],
   "answer": 1,
   "explanation": "조건값만 다른 SQL이 수만 개 캐시되고 하드 파싱이 많다는 것은 리터럴 값 때문에 커서를 공유하지 못한다는 뜻이다. 바인드 변수를 쓰면 하나의 커서를 재사용해 하드 파싱과 래치 경합이 줄어든다. 버퍼 캐시나 인덱스는 I/O 문제, 커밋 횟수는 log file sync의 대책이다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u02-c03-q3",
   "conceptId": "qp3-u02-c03",
   "type": "mc",
   "stem": "어제 14시 10분부터 2분 동안만 일부 세션이 멈춘 듯 느렸다. 그 시각에 어떤 세션이 어떤 SQL을 수행하며 무엇을 기다렸는지 추적하기에 가장 알맞은 것은?",
   "choices": [
    "EXPLAIN PLAN",
    "버퍼 캐시 히트율",
    "테이블 통계정보",
    "ASH"
   ],
   "answer": 3,
   "explanation": "ASH는 활동 세션을 1초마다 표본으로 기록하므로 짧은 구간의 세션별 SQL과 대기 이벤트를 추적할 수 있다. 한 시간 단위의 시스템 평균으로는 2분짜리 문제가 묻히기 쉽다. EXPLAIN PLAN은 예상 계획만, 히트율은 시스템 전체의 비율만, 통계정보는 테이블의 건수 등만 보여 준다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u02-c03-q4",
   "conceptId": "qp3-u02-c03",
   "type": "mc",
   "stem": "60분 구간의 AWR 리포트에서 DB Time이 180분으로 나타났다. 해석으로 옳은 것은?",
   "choices": [
    "평균 3개의 세션이 CPU를 쓰거나 유휴가 아닌 대기를 하고 있었다",
    "데이터베이스가 180분 동안 멈춰 있었다",
    "대기 시간을 뺀 순수한 CPU 사용 시간의 합계가 정확히 180분이었다",
    "사용자의 다음 요청을 기다린 유휴 시간이 180분이었다"
   ],
   "answer": 0,
   "explanation": "DB Time은 유휴 대기를 뺀 사용자 세션의 CPU 시간과 대기 시간을 모두 더한 값이다. 여러 세션이 동시에 일하므로 경과 시간보다 클 수 있으며, 180 / 60 = 3이 평균 활동 세션 수다. CPU 시간만의 값이 아니고, 유휴 대기는 포함되지 않는다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u02-c03-q5",
   "conceptId": "qp3-u02-c03",
   "type": "short",
   "stem": "사용자가 커밋했을 때, LGWR이 로그 버퍼의 내용을 온라인 Redo 로그 파일에 기록하기를 마칠 때까지 기다리는 대기 이벤트의 이름을 영문으로 쓰시오.",
   "answers": [
    [
     "log file sync",
     "logfilesync",
     "log_file_sync"
    ]
   ],
   "explanation": "커밋한 세션은 LGWR의 기록이 끝나야 성공 응답을 받으므로 그동안 log file sync로 대기한다. 한 건마다 커밋하는 프로그램에서 특히 많이 나타나며, 적당한 묶음 단위로 커밋하면 줄어든다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u03-c01-q1",
   "conceptId": "qp3-u03-c01",
   "type": "mc",
   "stem": "B*Tree 인덱스의 탐색 과정에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "수직적 탐색은 조건을 만족하는 첫 번째 레코드를 찾는 과정이다",
    "리프 블록은 앞뒤 블록과 서로 연결되어 있어 어느 방향으로든 차례로 읽을 수 있다",
    "수평적 탐색은 루트 블록에서 브랜치 블록을 거쳐 리프 블록까지 내려가는 과정이다",
    "루트에서 모든 리프 블록까지의 깊이가 같다"
   ],
   "answer": 2,
   "explanation": "루트에서 리프까지 내려가는 것은 수직적 탐색이다. 수평적 탐색은 찾은 시작 지점부터 리프 블록을 옆으로 읽으며 조건에 맞는 레코드를 모으는 과정이다. 리프 블록은 양방향으로 연결되어 있고, 깊이가 같은 균형 트리 구조다.",
   "difficulty": 1
  },
  {
   "id": "qp3-u03-c01-q2",
   "conceptId": "qp3-u03-c01",
   "type": "mc",
   "stem": "각 조건의 칼럼을 선두로 하는 일반 B*Tree 인덱스가 있을 때, 그 인덱스를 Range Scan할 수 있는 조건은? (주민구분은 VARCHAR2, 주문수량은 NUMBER 타입)",
   "choices": [
    "주민구분 = 1",
    "주문수량 LIKE '10%'",
    "NVL(주문수량, 0) = 100",
    "주문수량 = '100'"
   ],
   "answer": 3,
   "explanation": "숫자 칼럼과 문자 값을 비교하면 문자 값이 숫자로 변환되므로 주문수량 칼럼은 가공되지 않는다. 문자 칼럼인 주민구분을 숫자와 비교하면 칼럼에 TO_NUMBER가 적용되고, 숫자 칼럼에 LIKE를 쓰면 칼럼에 TO_CHAR가 적용된다. NVL은 칼럼을 직접 가공한 것이다.",
   "difficulty": 3
  },
  {
   "id": "qp3-u03-c01-q3",
   "conceptId": "qp3-u03-c01",
   "type": "mc",
   "stem": "주문일시(DATE 타입, 시·분·초 포함) 칼럼에 인덱스가 있다. 다음 조건과 결과가 같으면서 인덱스를 Range Scan할 수 있게 고친 것은?",
   "code": "WHERE TO_CHAR(주문일시, 'YYYYMMDD') = '20270105'",
   "choices": [
    "주문일시 = TO_DATE('20270105','YYYYMMDD')",
    "주문일시 BETWEEN TO_DATE('20270105','YYYYMMDD') AND TO_DATE('20270106','YYYYMMDD')",
    "주문일시 >= TO_DATE('20270105','YYYYMMDD') AND 주문일시 < TO_DATE('20270106','YYYYMMDD')",
    "TRUNC(주문일시) = TO_DATE('20270105','YYYYMMDD')"
   ],
   "answer": 2,
   "explanation": "하루 전체는 1월 5일 0시 이상, 1월 6일 0시 미만으로 표현한다. 등호로 비교하면 0시 0분 0초에 들어온 주문만 나오고, BETWEEN을 쓰면 1월 6일 0시 정각의 주문까지 포함된다. TRUNC를 쓰면 결과는 같지만 칼럼을 가공했으므로 일반 인덱스를 Range Scan할 수 없다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u03-c01-q4",
   "conceptId": "qp3-u03-c01",
   "type": "short",
   "stem": "Oracle에서 다음 사원 테이블에 [부서코드, 급여] 순으로 구성된 B*Tree 결합 인덱스를 만들었다. 이 인덱스에 저장되는 레코드(엔트리)는 몇 개인지 숫자만 쓰시오.",
   "code": "사원번호  부서코드  급여\n--------  --------  ----\n101       D1        300\n102       D1        NULL\n103       NULL      500\n104       NULL      NULL\n105       D2        200\n106       NULL      NULL\n107       D2        NULL",
   "answers": [
    [
     "5",
     "5개",
     "5건"
    ]
   ],
   "explanation": "구성 칼럼이 모두 NULL인 행만 인덱스에서 빠진다. 104번과 106번은 부서코드와 급여가 모두 NULL이므로 저장되지 않고, 하나라도 값이 있는 나머지 5개 행은 저장된다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u03-c01-q5",
   "conceptId": "qp3-u03-c01",
   "type": "mc",
   "stem": "고객 테이블에 [고객명] 인덱스와 [전화번호] 인덱스가 따로 있다. 다음 SQL을 두 인덱스를 각각 Range Scan하도록 고치면서 결과도 같게 유지한 것은? (두 칼럼 모두 NOT NULL이고, 바인드 변수에도 NULL을 넣지 않는다)",
   "code": "SELECT * FROM 고객\nWHERE  고객명 = :nm OR 전화번호 = :tel",
   "choices": [
    "고객명 = :nm 인 조회와, 전화번호 = :tel 인 조회를 UNION ALL로 합친다",
    "고객명 = :nm 인 조회와, 전화번호 = :tel AND 고객명 <> :nm 인 조회를 UNION ALL로 합친다",
    "두 조회를 UNION ALL로 합치되, 양쪽 모두에 고객명 = :nm AND 전화번호 = :tel 조건을 넣는다",
    "고객명 = :nm AND 전화번호 = :tel 조건으로 바꾼다"
   ],
   "answer": 1,
   "explanation": "OR를 UNION ALL로 나누면 각 조회가 자기 인덱스를 Range Scan할 수 있다. 이때 두 조건을 모두 만족하는 행이 두 번 나오지 않도록 한쪽에 고객명 <> :nm을 넣어야 한다. 이 조건을 빼면 중복이 생기고, AND로 묶으면 두 조건을 모두 만족하는 행만 나와 결과 자체가 달라진다.",
   "difficulty": 3
  },
  {
   "id": "qp3-u03-c01-q6",
   "conceptId": "qp3-u03-c01",
   "type": "mc",
   "stem": "Oracle에서 인덱스와 NULL에 대한 설명으로 옳은 것은?",
   "choices": [
    "[부서코드, 사원명] 인덱스에서 사원명이 NOT NULL이면 부서코드 IS NULL 조건으로 인덱스를 사용할 수 있다",
    "단일 칼럼 B*Tree 인덱스에도 NULL인 행이 저장되므로 IS NULL 조건으로 Range Scan할 수 있다",
    "결합 인덱스는 구성 칼럼 중 하나라도 NULL이면 그 행을 저장하지 않는다",
    "NULL을 허용하는 칼럼의 단일 인덱스만 읽어도 테이블 전체 행 수를 정확히 셀 수 있다"
   ],
   "answer": 0,
   "explanation": "Oracle B*Tree 인덱스는 구성 칼럼이 모두 NULL인 행만 저장하지 않는다. 사원명이 NOT NULL이면 부서코드가 NULL인 행도 모두 인덱스에 있으므로 IS NULL 조건으로 찾을 수 있다. 단일 칼럼 인덱스에는 NULL인 행이 없으므로 IS NULL 검색에도, 전체 행 수를 세는 데도 쓸 수 없다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u03-c02-q1",
   "conceptId": "qp3-u03-c02",
   "type": "mc",
   "stem": "Index Full Scan과 Index Fast Full Scan을 비교한 설명으로 옳은 것은?",
   "choices": [
    "Index Fast Full Scan은 Multiblock I/O로 읽으며 키 순서를 보장하지 않는다",
    "Index Full Scan은 Multiblock I/O로 읽으므로 ORDER BY를 대신할 수 없다",
    "Index Fast Full Scan은 읽은 ROWID로 테이블을 찾아가 인덱스에 없는 칼럼도 가져온다",
    "Index Full Scan은 리프 블록을 디스크에 저장된 순서대로 읽는다"
   ],
   "answer": 0,
   "explanation": "Fast Full Scan은 인덱스 블록을 디스크에 놓인 순서대로 여러 개씩 읽어 빠르지만 키 순서가 보장되지 않는다. 또 인덱스만 읽으므로 필요한 칼럼이 모두 인덱스에 있어야 한다. Full Scan은 리프의 연결 순서를 따라 한 블록씩 읽어 정렬 순서를 보장한다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u03-c02-q2",
   "conceptId": "qp3-u03-c02",
   "type": "mc",
   "stem": "주문상세 테이블의 PK 인덱스는 [주문번호, 상품코드] 순의 Unique 인덱스이다. 이 인덱스를 사용할 때 Index Unique Scan이 일어나는 조건절은?",
   "choices": [
    "WHERE 주문번호 = 1001",
    "WHERE 주문번호 = 1001 AND 상품코드 = 'A10'",
    "WHERE 주문번호 = 1001 AND 상품코드 LIKE 'A%'",
    "WHERE 주문번호 >= 1001 AND 상품코드 = 'A10'"
   ],
   "answer": 1,
   "explanation": "Unique Scan은 Unique 인덱스의 모든 구성 칼럼을 등치 조건으로 지정했을 때 일어난다. 그래야 많아야 한 건이라는 것이 보장된다. 일부 칼럼만 있거나 LIKE, 부등호 같은 범위 조건이 섞이면 여러 건이 나올 수 있으므로 Range Scan으로 처리한다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u03-c02-q3",
   "conceptId": "qp3-u03-c02",
   "type": "mc",
   "stem": "사원 테이블에 [성별, 연봉] 인덱스만 있다. 다음 SQL에서 이 인덱스를 Skip Scan하도록 유도하는 힌트로 옳은 것은?",
   "code": "-- 사원_X1 : [성별, 연봉]\nSELECT (힌트) E.*\nFROM   사원 E\nWHERE  E.연봉 BETWEEN 9000 AND 9100",
   "choices": [
    "/*+ INDEX_FFS(E 사원_X1) */",
    "/*+ INDEX_DESC(E 사원_X1) */",
    "/*+ INDEX_SS(E 사원_X1) */",
    "/*+ FULL(E) */"
   ],
   "answer": 2,
   "explanation": "INDEX_SS가 Index Skip Scan을 유도하는 힌트다. 선두 칼럼인 성별은 조건에 없지만 값 종류가 적으므로 Skip Scan이 효과를 낼 수 있다. INDEX_FFS는 Fast Full Scan, INDEX_DESC는 내림차순 스캔, FULL은 Table Full Scan을 유도한다.",
   "difficulty": 1
  },
  {
   "id": "qp3-u03-c02-q4",
   "conceptId": "qp3-u03-c02",
   "type": "mc",
   "stem": "인덱스 종류와 알맞은 상황의 연결로 옳지 않은 것은?",
   "choices": [
    "비트맵 인덱스 - 값의 종류가 적은 칼럼 여러 개를 조합해 조회하는 DW 환경",
    "함수 기반 인덱스 - UPPER(이메일) = :b1 형태의 조건으로 검색하는 경우",
    "IOT - PK로 찾거나 PK 순으로 범위를 읽는 경우가 대부분인 경우",
    "리버스 키 인덱스 - 주문번호의 BETWEEN 범위 검색이 대부분인 경우"
   ],
   "answer": 3,
   "explanation": "리버스 키 인덱스는 키의 바이트를 뒤집어 저장하므로 원래 이웃하던 값들이 흩어진다. 그래서 일련번호 입력이 한 리프에 몰리는 경합은 줄지만 범위 검색에는 쓸 수 없다. 나머지는 각 인덱스의 대표적인 용도다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u03-c02-q5",
   "conceptId": "qp3-u03-c02",
   "type": "mc",
   "stem": "비트맵 인덱스에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "값의 종류가 적은 칼럼에 만들면 저장 공간이 작다",
    "여러 조건의 비트맵을 AND, OR 연산으로 결합해 처리할 수 있다",
    "갱신이 많은 OLTP 환경에서 Lock 경합이 가장 적다",
    "키 값이 NULL인 행도 인덱스에 저장된다"
   ],
   "answer": 2,
   "explanation": "비트맵 인덱스는 키 하나가 많은 행을 가리키므로, 한 행을 고쳐도 그 키 엔트리에 속한 많은 행이 함께 잠겨 OLTP에 맞지 않는다. NULL도 저장하므로 IS NULL 조건에도 쓸 수 있다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u03-c02-q6",
   "conceptId": "qp3-u03-c02",
   "type": "short",
   "stem": "다음은 SQL Server의 비클러스터드 인덱스로 찾은 뒤 인덱스에 없는 칼럼을 읽는 연산이다. 빈칸에 들어갈 말을 영문으로 쓰시오.",
   "code": "- 클러스터드 인덱스가 없는 힙 테이블   : (  ①  ) Lookup\n- 클러스터드 인덱스가 있는 테이블      : (  ②  ) Lookup",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "RID",
     "RID Lookup",
     "Row ID"
    ],
    [
     "Key",
     "Key Lookup"
    ]
   ],
   "explanation": "힙 테이블의 비클러스터드 인덱스는 행의 물리적 위치인 RID를 담고 있어 RID Lookup이 일어난다. 클러스터드 인덱스가 있으면 행 위치 지정자로 클러스터드 인덱스 키를 담고 있으므로, 그 키로 클러스터드 인덱스를 다시 찾는 Key Lookup이 일어난다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u03-c03-q1",
   "conceptId": "qp3-u03-c03",
   "type": "mc",
   "stem": "다음 SQL과 트레이스를 보고 가장 효과가 큰 개선 방법은?",
   "code": "-- 주문_X1 : [고객등급, 주문일자]\nSELECT * FROM 주문\nWHERE  고객등급 = 'A'\nAND    주문일자 BETWEEN '20270101' AND '20270131'\nAND    배송상태 = '반송'\n\nRows     Row Source Operation\n-------  ---------------------------------------------------\n     25  TABLE ACCESS BY INDEX ROWID 주문 (cr=39160 pr=8200 pw=0 time=9100000 us)\n  40000   INDEX RANGE SCAN 주문_X1 (cr=160 pr=12 pw=0 time=51000 us)",
   "choices": [
    "주문_X1에 배송상태를 추가해 [고객등급, 주문일자, 배송상태]로 구성한다",
    "주문_X1에서 주문일자를 빼고 [고객등급]만으로 구성한다",
    "주문_X1을 [주문일자, 고객등급]으로 순서만 바꾼다",
    "인덱스는 그대로 두고 DB 버퍼 캐시의 크기를 크게 늘려 cr 값을 줄인다"
   ],
   "answer": 0,
   "explanation": "인덱스에서 40,000건을 얻어 테이블을 찾아갔지만 배송상태 조건으로 25건만 남았다. 배송상태를 인덱스에 추가하면 인덱스 단계에서 걸러져 테이블 액세스가 40,000번에서 25번으로 준다. 순서만 바꾸면 테이블로 가는 건수는 그대로이고, 버퍼 캐시를 늘려도 논리적 I/O(cr)는 줄지 않는다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u03-c03-q2",
   "conceptId": "qp3-u03-c03",
   "type": "short",
   "stem": "인덱스를 키 순서대로 읽을 때 각 레코드가 가리키는 테이블 블록 번호가 다음과 같다. 첫 레코드를 1로 세고, 직전 레코드와 블록 번호가 달라질 때마다 1씩 더하는 방식으로 계산한 클러스터링 팩터를 숫자로 쓰시오.",
   "code": "인덱스 순서   1  2  3  4  5  6  7  8\n블록 번호     1  1  2  2  2  1  3  3",
   "answers": [
    [
     "4"
    ]
   ],
   "explanation": "첫 레코드에서 1, 이후 1→2, 2→1, 1→3으로 세 번 바뀌므로 합은 4다. 블록 1은 떨어져서 두 번 방문하므로 두 번 센다. 가장 좋은 값은 블록 수인 3, 가장 나쁜 값은 행 수인 8이다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u03-c03-q3",
   "conceptId": "qp3-u03-c03",
   "type": "mc",
   "stem": "클러스터링 팩터(CF)에 대한 설명으로 옳은 것은?",
   "choices": [
    "CF가 테이블 행 수에 가까울수록 인덱스 경유 테이블 액세스가 효율적이다",
    "CF는 테이블마다 하나의 값이므로 모든 인덱스에서 같다",
    "테이블을 특정 인덱스 순서로 재정렬하면 모든 인덱스의 CF가 함께 좋아진다",
    "CF가 테이블 블록 수에 가까우면 인덱스 경유 테이블 블록 I/O가 적다"
   ],
   "answer": 3,
   "explanation": "CF가 블록 수에 가깝다는 것은 이웃한 인덱스 레코드들이 같은 테이블 블록을 가리킨다는 뜻이므로, 한 번 읽은 블록에서 여러 건을 얻는다. CF는 인덱스마다 따로 계산되며, 한 인덱스 순서로 테이블을 재정렬하면 다른 인덱스의 CF는 나빠질 수 있다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u03-c03-q4",
   "conceptId": "qp3-u03-c03",
   "type": "mc",
   "stem": "인덱스 손익분기점에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "읽는 비율이 손익분기점을 넘으면 Table Full Scan이 더 빠르다",
    "클러스터링 팩터가 나쁠수록 손익분기점이 높아져 더 많은 비율을 읽어도 인덱스가 유리하다",
    "인덱스 경유 액세스는 랜덤 액세스와 Single Block I/O를 쓰기 때문에 손익분기점이 생긴다",
    "화면에 필요한 앞부분만 읽고 멈추는 부분범위 처리가 되면 손익분기점의 영향을 덜 받는다"
   ],
   "answer": 1,
   "explanation": "클러스터링 팩터가 나쁘면 레코드마다 다른 블록을 찾아가므로 인덱스의 비용이 빨리 커진다. 따라서 손익분기점은 낮아져, 더 적은 비율만 읽어도 Full Scan이 유리해진다. 부분범위 처리는 전체 대상이 많아도 실제로 읽는 양이 적어 인덱스가 유리하다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u03-c03-q5",
   "conceptId": "qp3-u03-c03",
   "type": "mc",
   "stem": "Oracle 실행계획의 테이블 액세스 단계가 TABLE ACCESS BY INDEX ROWID BATCHED로 나타났다. 이에 대한 설명으로 옳은 것은?",
   "choices": [
    "인덱스만 읽고 테이블은 읽지 않는다는 뜻이다",
    "인덱스 순서대로 결과를 받으려면 ORDER BY를 명시해야 한다",
    "인덱스를 쓰지 않고 테이블을 처음부터 끝까지 Full Scan한다는 뜻이다",
    "인덱스 키 순서대로 결과가 나오는 것이 늘 보장된다는 뜻이다"
   ],
   "answer": 1,
   "explanation": "BATCHED는 인덱스에서 ROWID를 어느 정도 모은 뒤 테이블 블록 순서로 접근해 효율을 높이는 방식이다. 읽는 순서가 바뀔 수 있으므로 인덱스 순서에 기대어 ORDER BY를 생략하면 순서가 어긋날 수 있다. 여전히 인덱스를 거쳐 테이블을 읽는 방식이며 Full Scan이 아니다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u03-c03-q6",
   "conceptId": "qp3-u03-c03",
   "type": "mc",
   "stem": "다음 SQL에서 테이블 액세스를 완전히 없앨 수 있는 Oracle 인덱스 구성은?",
   "code": "SELECT 상품코드, SUM(판매금액)\nFROM   판매\nWHERE  판매일자 BETWEEN '20270101' AND '20270131'\nGROUP  BY 상품코드",
   "choices": [
    "[판매일자, 상품코드]",
    "[판매일자, 판매금액]",
    "[상품코드, 판매일자]",
    "[판매일자, 상품코드, 판매금액]"
   ],
   "answer": 3,
   "explanation": "쿼리에 쓰인 칼럼은 판매일자, 상품코드, 판매금액이다. 세 칼럼이 모두 인덱스에 있어야 인덱스만 읽고 처리하는 커버링 인덱스가 된다. 판매금액이나 상품코드가 빠진 구성은 그 값을 얻으려고 행마다 테이블을 찾아가야 한다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u03-c04-q1",
   "conceptId": "qp3-u03-c04",
   "type": "mc",
   "stem": "인덱스가 [상점코드, 판매일자, 상품코드, 결제수단] 순으로 구성되어 있다. 다음 조건절에서 인덱스 스캔 범위를 정하는 주된 액세스 조건으로 묶인 것은?",
   "code": "WHERE 상점코드 = 'S01'\nAND   판매일자 BETWEEN '20270101' AND '20270131'\nAND   상품코드 = 'P100'\nAND   결제수단 = '카드'",
   "choices": [
    "상점코드, 판매일자",
    "상점코드, 상품코드, 결제수단",
    "상점코드, 판매일자, 상품코드, 결제수단",
    "판매일자, 상품코드"
   ],
   "answer": 0,
   "explanation": "등치 조건인 상점코드와 처음 만나는 범위 조건인 판매일자까지가 액세스 조건이다. 범위 조건 뒤의 상품코드와 결제수단은 등치라도 판매일자 범위 안에서 흩어져 있으므로 읽은 뒤 거르는 필터 조건이 된다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u03-c04-q2",
   "conceptId": "qp3-u03-c04",
   "type": "mc",
   "stem": "하루 1,000건씩 30일간 쌓인 지점 'S1'의 접수 데이터 가운데, 상태가 '취소'인 것은 하루 10건이다. 다음 조건을 처리할 때 읽는 인덱스 레코드가 가장 적은 인덱스는?",
   "code": "WHERE 지점코드 = 'S1'\nAND   상태 = '취소'\nAND   접수일자 BETWEEN '20270101' AND '20270130'",
   "choices": [
    "[지점코드, 접수일자, 상태]",
    "[접수일자, 지점코드, 상태]",
    "[지점코드, 상태, 접수일자]",
    "[접수일자, 상태, 지점코드]"
   ],
   "answer": 2,
   "explanation": "등치 조건인 지점코드와 상태를 앞에 두면 취소 건만 모여 있어 10 x 30 = 300건만 읽는다. [지점코드, 접수일자, 상태]는 범위 조건 뒤에 상태가 있어 약 30,000건을 읽고 300건을 남긴다. 접수일자가 선두인 구성은 범위 조건이 맨 앞이라 다른 지점의 데이터까지 읽게 된다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u03-c04-q3",
   "conceptId": "qp3-u03-c04",
   "type": "short",
   "stem": "[상품코드, 일자, 반품여부] 인덱스의 리프 레코드가 다음과 같다. 아래 조건으로 Index Range Scan할 때, 스캔 범위에 들어 읽게 되는 레코드는 몇 건인지 숫자만 쓰시오. (범위가 끝났음을 확인하려고 더 읽는 한 건은 세지 않는다)",
   "code": "조건: 상품코드 = 'P1' AND 일자 BETWEEN '0101' AND '0103'\n      AND 반품여부 = 'N'\n\n상품코드  일자  반품여부\n--------  ----  --------\nP1        0101  N\nP1        0101  Y\nP1        0102  N\nP1        0102  Y\nP1        0102  Y\nP1        0103  N\nP1        0103  N\nP1        0104  N\nP2        0101  N\nP2        0102  N",
   "answers": [
    [
     "7",
     "7건",
     "7개"
    ]
   ],
   "explanation": "시작은 ('P1','0101','N'), 끝은 ('P1','0103','N')의 마지막 레코드다. 일자가 범위 조건이므로 그 사이에 있는 반품여부 'Y'인 3건도 모두 읽어 7건이 된다. 결과는 4건이고 3건은 읽고 버린 것이다.",
   "difficulty": 3
  },
  {
   "id": "qp3-u03-c04-q4",
   "conceptId": "qp3-u03-c04",
   "type": "mc",
   "stem": "[판매월, 판매구분] 인덱스를 그대로 두고 판매월 BETWEEN 조건을 IN-List로 바꾸려 한다. 이 변환에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "IN-List로 바꾸면 판매구분 조건도 액세스 조건으로 쓰일 수 있다",
    "실행계획에 INLIST ITERATOR가 나타난다",
    "판매월마다 건너뛸 수 있는 레코드가 많을수록 효과가 크다",
    "IN-List의 값이 많을수록 수직적 탐색 횟수가 줄어들어 유리하다"
   ],
   "answer": 3,
   "explanation": "IN-List Iterator는 값 하나마다 루트부터 리프까지 내려가는 수직적 탐색을 한 번씩 한다. 그래서 값이 많으면 탐색이 반복되어 오히려 불리하다. 값마다 등치 조건이 되므로 뒤의 판매구분도 액세스 조건이 되고, 월마다 건너뛸 레코드가 많을 때 이득이 크다.",
   "difficulty": 2
  },
  {
   "id": "qp3-u03-c04-q5",
   "conceptId": "qp3-u03-c04",
   "type": "mc",
   "stem": "[판매월, 판매구분] 인덱스가 있고 판매월에는 '202701'부터 '202712'까지의 값만 있다. 두 조건절을 비교한 설명으로 옳은 것은? (판매구분은 'A', 'B' 두 종류)",
   "code": "(가) WHERE 판매월 LIKE '2027%'\n     AND   판매구분 = 'B'\n\n(나) WHERE 판매월 BETWEEN '202701' AND '202712'\n     AND   판매구분 = 'B'",
   "choices": [
    "(가)는 LIKE가 등치 조건으로 처리되므로 (나)보다 적게 읽는다",
    "두 조건절의 결과가 같으므로 읽는 인덱스 레코드 수도 늘 같다",
    "(나)는 202701의 'A' 레코드를 건너뛸 수 있어 (가)보다 적게 읽는다",
    "(나)는 BETWEEN을 썼으므로 Index Range Scan을 할 수 없다"
   ],
   "answer": 2,
   "explanation": "(나)의 BETWEEN은 시작 지점이 ('202701','B')로 확정되어 202701월의 'A'를 건너뛴다. (가)의 LIKE '2027%'는 '2027'로 시작하는 첫 레코드부터 읽어야 하므로 202701월의 'A'도 읽는다. 결과가 같아도 스캔량은 다를 수 있으며, 둘 다 범위 조건으로 Range Scan한다.",
   "difficulty": 3
  },
  {
   "id": "qp3-u03-c04-q6",
   "conceptId": "qp3-u03-c04",
   "type": "mc",
   "stem": "다음 트레이스에 대한 진단으로 가장 적절한 것은?",
   "code": "Rows     Row Source Operation\n-------  ---------------------------------------------------\n     20  TABLE ACCESS BY INDEX ROWID 접수 (cr=4220 pr=1900 pw=0 time=2400000 us)\n     20   INDEX RANGE SCAN 접수_X1 (cr=4200 pr=1890 pw=0 time=2380000 us)",
   "choices": [
    "테이블 랜덤 액세스가 I/O의 대부분이므로, 커버링 인덱스로 바꾸어야 한다",
    "인덱스 리프 블록을 많이 읽고 대부분 버렸으므로, 인덱스 칼럼 순서를 점검해야 한다",
    "클러스터링 팩터가 나쁜 것이 주된 원인이므로, 테이블을 재정렬해야 한다",
    "인덱스에서 읽은 블록이 적으므로, 인덱스 스캔은 효율적이다"
   ],
   "answer": 1,
   "explanation": "인덱스 단계에서 20건을 얻으려고 4,200블록을 읽었다. 리프 블록을 많이 읽고 인덱스 필터로 대부분 버린 것이므로, 등치 조건 칼럼이 앞에 오도록 인덱스 순서를 검토한다. 테이블에서 읽은 것은 4,220 - 4,200 = 20블록뿐이라 커버링 인덱스나 테이블 재정렬의 효과는 작다.",
   "difficulty": 2
  }
 ]
}
);
