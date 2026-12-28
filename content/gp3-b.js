window.BB_CONTENT.push(
{
 "file": "gp3-b",
 "concepts": [
  {
   "id": "gp3-u03-c03",
   "summary": "트랜잭션의 ACID 특성, 병행 제어 기법(로킹·2단계 로킹·타임스탬프), 로그를 이용한 회복(REDO·UNDO, 즉시·지연 갱신, 검사점, 그림자 페이징)을 설명에서 찾아 이름을 쓰는 문제가 실기에 나온다. 한글 명칭과 영문(Atomicity, Two-Phase Locking 등)을 함께 정확히 써야 한다.",
   "body": "## 트랜잭션(Transaction)\n트랜잭션은 데이터베이스의 상태를 바꾸는 **하나의 논리적 작업 단위**로, 한꺼번에 모두 수행되어야 하는 연산들의 묶음이다. 계좌 이체의 '출금'과 '입금'처럼 한쪽만 실행되면 안 되는 연산을 하나로 묶는다. 트랜잭션은 병행 제어와 회복의 기본 단위다.\n\n## ACID 특성\n| 특성 | 영문 | 뜻 | 관련 기법 |\n|---|---|---|---|\n| 원자성 | Atomicity | 연산이 모두 반영되거나 전혀 반영되지 않는다(All or Nothing). 도중에 오류가 나면 전부 취소한다 | 회복(ROLLBACK, UNDO) |\n| 일관성 | Consistency | 트랜잭션이 성공적으로 끝나면 데이터베이스는 언제나 일관된 상태(무결성 제약을 만족하는 상태)를 유지한다 | 무결성 제약조건 |\n| 독립성(격리성) | Isolation | 동시에 실행되는 트랜잭션은 서로의 중간 결과를 볼 수 없고 끼어들 수 없다 | 병행 제어 |\n| 영속성(지속성) | Durability | 완료(COMMIT)된 결과는 이후 시스템에 장애가 나도 영구히 보존된다 | 회복(로그, REDO) |\n\n> 암기: 원·일·독·영. 실기에서는 Atomicity, Consistency, Isolation, Durability 철자까지 정확히 쓴다.\n\n## 트랜잭션 상태와 제어 명령\n상태는 활동(Active) → 부분 완료(Partially Committed) → 완료(Committed)가 정상 흐름이고, 문제가 생기면 실패(Failed) → 철회(Aborted)로 간다. 부분 완료는 마지막 연산까지 실행했지만 아직 COMMIT으로 확정되기 전인 상태다.\n\n| 명령(TCL) | 기능 |\n|---|---|\n| COMMIT | 트랜잭션이 바꾼 내용을 데이터베이스에 확정한다 |\n| ROLLBACK | 트랜잭션이 바꾼 내용을 취소하고 시작 전 상태(또는 지정한 저장점)로 되돌린다 |\n| SAVEPOINT | 트랜잭션 중간에 ROLLBACK으로 되돌아갈 저장점을 지정한다 |\n\nSQL 문법은 SQL 과목의 DCL·트랜잭션 제어에서 다룬다.\n\n## 병행 제어(Concurrency Control)\n여러 트랜잭션을 동시에 실행해도 하나씩 차례로 실행한 것과 같은 결과(직렬 가능성)가 나오도록 실행을 제어하는 것이다. 병행 제어를 하지 않으면 갱신 분실(Lost Update), 오손 판독(Dirty Read, 비완료 의존성), 모순성(Inconsistency), 연쇄 복귀(Cascading Rollback)가 생긴다.\n\n| 기법 | 영문 | 핵심 |\n|---|---|---|\n| 로킹 | Locking | 트랜잭션이 사용할 데이터에 잠금(lock)을 걸고, 연산을 마치고 해제(unlock)할 때까지 다른 트랜잭션이 접근하지 못하게 하는 상호 배제 기법 |\n| 2단계 로킹 | 2PL, Two-Phase Locking | 잠금만 할 수 있는 확장 단계(Growing Phase)와 해제만 할 수 있는 축소 단계(Shrinking Phase)로 나눈다. 직렬 가능성은 보장하지만 교착상태는 막지 못한다 |\n| 타임스탬프 순서 | Timestamp Ordering | 트랜잭션이 시작될 때 타임스탬프를 부여하고 그 순서대로 데이터에 접근하게 한다. 잠금을 기다리지 않으므로 교착상태가 생기지 않는다 |\n| 낙관적 검증 | Optimistic Validation | 실행 중에는 검사하지 않고 트랜잭션이 끝날 때 충돌을 검증해, 문제가 있으면 철회 후 다시 실행한다 |\n| 다중 버전 | MVCC | 데이터를 바꿀 때마다 새 버전을 만들고 읽는 트랜잭션에는 알맞은 버전을 보여 준다 |\n\n- 잠금 종류: 공유 잠금(Shared Lock)은 읽기용이라 여러 트랜잭션이 함께 걸 수 있고, 배타 잠금(Exclusive Lock)은 쓰기용이라 한 트랜잭션만 걸 수 있다.\n- 로킹 단위(Locking Granularity): 단위가 크면(데이터베이스·테이블) 잠금 수가 적어 관리 오버헤드가 작지만 병행성이 낮고, 작으면(레코드·필드) 병행성은 높지만 오버헤드가 크다.\n\n## 회복(Recovery)\n장애가 났을 때 데이터베이스를 장애 이전의 일관된 상태로 되돌리는 것이다. 로그(Log)에 트랜잭션의 시작, 변경 전 값과 변경 후 값, 완료(commit)를 기록해 두고 이를 이용한다.\n- REDO(재실행): 로그에 시작과 commit이 모두 있는 트랜잭션은 변경 후 값으로 다시 반영한다.\n- UNDO(취소): 시작은 있지만 commit이 없는 트랜잭션은 변경 전 값으로 되돌린다.\n\n| 회복 기법 | 영문 | 방법 | 필요한 연산 |\n|---|---|---|---|\n| 지연 갱신(연기 갱신) | Deferred Update | 트랜잭션이 부분 완료될 때까지 데이터베이스 반영을 미루고 로그에만 기록한다. 완료되면 로그를 보고 반영한다 | REDO만 (UNDO 불필요) |\n| 즉시 갱신 | Immediate Update | 실행 중 변경을 즉시 데이터베이스에 반영하고 로그에도 기록한다 | REDO와 UNDO |\n| 검사점 | Checkpoint | 실행 중 주기적으로 검사점을 로그에 기록하고, 장애가 나면 가장 최근 검사점 이후의 작업만 조사해 회복 시간을 줄인다 | 검사점 이후만 판단 |\n| 그림자 페이징 | Shadow Paging | 트랜잭션 시작 시 페이지 테이블의 사본(그림자 페이지 테이블)을 보존해 두고, 장애가 나면 그것으로 되돌린다. 로그를 쓰지 않는다(다중 사용자 환경에서는 로그·검사점과 함께 쓴다) | UNDO·REDO 불필요 |\n\n검사점 기법에서 장애가 나면 다음처럼 처리한다.\n- 검사점 이전에 commit된 트랜잭션: 이미 디스크에 반영되었으므로 아무 작업도 하지 않는다.\n- 검사점 이후, 장애 이전에 commit된 트랜잭션: REDO\n- 장애 시점까지 commit되지 않은 트랜잭션: UNDO\n\n## 약술 대비 한 줄 정의\n- 트랜잭션: 데이터베이스의 상태를 변화시키는 하나의 논리적 작업 단위로, 모두 실행되거나 전혀 실행되지 않아야 하는 연산들의 집합이다.\n- 병행 제어: 동시에 실행되는 여러 트랜잭션이 데이터베이스의 일관성을 해치지 않도록 실행을 제어하는 기법이다.\n- 로킹: 데이터에 잠금을 걸어 한 트랜잭션이 사용하는 동안 다른 트랜잭션의 접근을 막는 병행 제어 기법이다.\n- 회복: 장애로 손상된 데이터베이스를 로그 등을 이용해 장애 이전의 일관된 상태로 복구하는 것이다.\n- 지연 갱신: 트랜잭션이 완료될 때까지 변경 내용을 로그에만 기록했다가 완료 후 반영하는 회복 기법으로, UNDO가 필요 없다.\n- 즉시 갱신: 변경 내용을 즉시 데이터베이스에 반영하고 로그에 기록해, 장애 시 REDO와 UNDO를 모두 수행하는 회복 기법이다.\n\n> 암기: 지연 갱신은 'REDO만', 즉시 갱신은 'REDO + UNDO', 그림자 페이징은 '둘 다 없음'. commit이 있으면 REDO, 없으면 UNDO.",
   "keyPoints": [
    "ACID: 원자성(Atomicity) 전부 반영 또는 전부 취소, 일관성(Consistency) 실행 후에도 일관된 상태, 독립성(Isolation) 중간 결과 접근 불가, 영속성(Durability) 커밋 결과 영구 보존.",
    "로킹(Locking)은 데이터에 잠금을 걸어 연산이 끝날 때까지 다른 트랜잭션의 접근을 막는 상호 배제 기법이며, 로킹 단위가 작을수록 병행성은 높고 오버헤드는 크다.",
    "2단계 로킹(2PL)은 확장 단계(잠금만)와 축소 단계(해제만)로 나뉘며, 직렬 가능성은 보장하지만 교착상태는 막지 못한다.",
    "타임스탬프 순서 기법은 시작 시 부여한 타임스탬프 순서로 실행해 교착상태가 생기지 않는다.",
    "로그에 start와 commit이 모두 있으면 REDO, commit이 없으면 UNDO. 지연(연기) 갱신은 REDO만, 즉시 갱신은 REDO와 UNDO, 그림자 페이징은 둘 다 불필요하다.",
    "검사점 기법: 검사점 이전 커밋은 작업 없음, 검사점 이후 장애 전 커밋은 REDO, 미커밋은 UNDO."
   ],
   "sources": [
    {
     "title": "Silberschatz, Korth, Sudarshan - Database System Concepts 7th ed. Slides, Chapter 17: Transactions",
     "url": "https://www.db-book.com/slides-dir/PDF-dir/ch17.pdf"
    },
    {
     "title": "Silberschatz, Korth, Sudarshan - Database System Concepts 7th ed. Slides, Chapter 18: Concurrency Control",
     "url": "https://www.db-book.com/slides-dir/PDF-dir/ch18.pdf"
    },
    {
     "title": "Silberschatz, Korth, Sudarshan - Database System Concepts 7th ed. Slides, Chapter 19: Recovery System",
     "url": "https://www.db-book.com/slides-dir/PDF-dir/ch19.pdf"
    }
   ]
  },
  {
   "id": "gp3-u04-c01",
   "summary": "FCFS·SJF·SRT·RR·HRN으로 프로세스를 실행했을 때의 평균 대기 시간·반환 시간을 간트 차트로 계산하고, HRN 우선순위, 프로세스 상태 전이 이름, 교착상태 4조건을 쓰는 문제가 실기에 나온다. 계산 순서를 고정해 두면 실수가 줄어든다.",
   "body": "## 기본 용어와 공식\n프로세스 스케줄링은 준비(Ready) 상태의 프로세스 중 어느 것에 CPU를 할당할지 정하는 일이다.\n- 실행 시간(서비스 시간, Burst Time): 프로세스가 CPU를 써야 하는 시간\n- 반환 시간(Turnaround Time) = 종료 시각 − 도착 시각\n- 대기 시간(Waiting Time) = 반환 시간 − 실행 시간\n- 평균 = 각 프로세스 값의 합 ÷ 프로세스 수\n\n> 계산 순서: 간트 차트(시간 막대)를 그린다 → 각 프로세스의 종료 시각 → 반환 시간 → 대기 시간 → 평균.\n\n## 기법 정리\n| 구분 | 기법 | 영문 | 다음에 실행할 프로세스 |\n|---|---|---|---|\n| 비선점 | FCFS(=FIFO) | First Come First Served | 먼저 도착한 것 |\n| 비선점 | SJF | Shortest Job First | 실행 시간이 가장 짧은 것 |\n| 비선점 | HRN | Highest Response-ratio Next | 아래 우선순위 값이 가장 큰 것 |\n| 비선점 | 우선순위 | Priority | 우선순위가 높은 것 (선점형으로도 구현 가능) |\n| 선점 | RR | Round Robin | 도착 순서대로 정해진 시간 할당량(Time Quantum)만큼만 실행하고 끝나지 않으면 준비 큐 맨 뒤로 |\n| 선점 | SRT | Shortest Remaining Time | 남은 실행 시간이 가장 짧은 것 (SJF의 선점형) |\n| 선점 | MLQ / MFQ | Multi-Level Queue / Multi-level Feedback Queue | 여러 준비 큐로 나눔. MFQ만 큐 사이 이동을 허용 |\n\n```\nHRN 우선순위 = (대기 시간 + 서비스 시간) / 서비스 시간   → 값이 클수록 먼저\n```\n\n- 비선점(Non-preemptive): CPU를 받은 프로세스가 끝날 때까지 빼앗지 않는다. 선점(Preemptive): 운영체제가 실행 중인 프로세스의 CPU를 빼앗을 수 있다.\n- 기아(Starvation): 특정 프로세스가 계속 밀려 CPU를 받지 못하는 상태. SJF·우선순위 기법에서 생길 수 있다.\n- 에이징(Aging): 오래 기다린 프로세스의 우선순위를 높여 기아를 막는 기법. HRN은 공식에 대기 시간이 들어 있어 같은 효과를 낸다.\n- RR은 할당량이 너무 크면 FCFS와 같아지고, 너무 작으면 문맥 교환이 잦아진다.\n\n## 계산 예제 (같은 데이터로 비교)\n| 프로세스 | 도착 시각 | 실행 시간 |\n|---|---|---|\n| P1 | 0 | 8 |\n| P2 | 1 | 4 |\n| P3 | 2 | 9 |\n| P4 | 3 | 5 |\n\n**FCFS**: P1(0~8) → P2(8~12) → P3(12~21) → P4(21~26)\n대기 시간 P1 0, P2 8−1=7, P3 12−2=10, P4 21−3=18 → 평균 35÷4 = **8.75**\n\n**SJF**: 시각 0에는 P1만 있으므로 P1(0~8)을 끝까지 실행한다. 시각 8에 P2(4)·P3(9)·P4(5)가 기다리므로 짧은 순서로 P2(8~12) → P4(12~17) → P3(17~26)\n대기 시간 P1 0, P2 7, P3 15, P4 9 → 평균 31÷4 = **7.75**\n\n**SRT**: P1(0~1) → P2(1~5) → P4(5~10) → P1(10~17) → P3(17~26)\n- 시각 1: P2(4)가 도착, P1의 남은 시간 7보다 짧으므로 CPU를 빼앗는다.\n- 시각 2, 3: 도착한 P3(9), P4(5)는 P2의 남은 시간(3, 2)보다 길어 P2가 계속 실행된다.\n- 시각 5: 남은 시간 P1 7, P3 9, P4 5 → P4. 시각 10: P1 7, P3 9 → P1.\n대기 시간 = 종료 − 도착 − 실행: P1 17−0−8=9, P2 5−1−4=0, P3 26−2−9=15, P4 10−3−5=2 → 평균 26÷4 = **6.5**\n\n**RR(할당량 4)**: P1(0~4) → P2(4~8) → P3(8~12) → P4(12~16) → P1(16~20) → P3(20~24) → P4(24~25) → P3(25~26)\n대기 시간 P1 20−0−8=12, P2 8−1−4=3, P3 26−2−9=15, P4 25−3−5=17 → 평균 47÷4 = **11.75**\n\n**HRN**: 시각 8에 P2 = (7+4)/4 = 2.75, P3 = (6+9)/9 ≈ 1.67, P4 = (5+5)/5 = 2 → P2 실행. 시각 12에 P3 = (10+9)/9 ≈ 2.11, P4 = (9+5)/5 = 2.8 → P4 실행. 이 데이터에서는 실행 순서가 SJF와 같다.\n\n```fig 계산 예제 데이터(P1~P4)의 기법별 간트 차트\n<svg viewBox=\"0 0 420 288\">\n  <text class=\"t-l t-sm t-b\" x=\"12\" y=\"14\">FCFS</text>\n  <text class=\"t-r t-sm t-pencil\" x=\"407.2\" y=\"14\">평균 대기 8.75</text>\n  <rect class=\"f-soft\" x=\"12\" y=\"24\" width=\"121.6\" height=\"24\"/>\n  <text class=\"t-sm\" x=\"72.8\" y=\"36\">P1</text>\n  <rect class=\"f-blue\" x=\"133.6\" y=\"24\" width=\"60.8\" height=\"24\"/>\n  <text class=\"t-sm\" x=\"164\" y=\"36\">P2</text>\n  <rect class=\"f-ok\" x=\"194.4\" y=\"24\" width=\"136.8\" height=\"24\"/>\n  <text class=\"t-sm\" x=\"262.8\" y=\"36\">P3</text>\n  <rect class=\"f-mark\" x=\"331.2\" y=\"24\" width=\"76\" height=\"24\"/>\n  <text class=\"t-sm\" x=\"369.2\" y=\"36\">P4</text>\n  <text class=\"t-mono t-sm\" x=\"12\" y=\"58\">0</text>\n  <text class=\"t-mono t-sm\" x=\"133.6\" y=\"58\">8</text>\n  <text class=\"t-mono t-sm\" x=\"194.4\" y=\"58\">12</text>\n  <text class=\"t-mono t-sm\" x=\"331.2\" y=\"58\">21</text>\n  <text class=\"t-mono t-sm\" x=\"407.2\" y=\"58\">26</text>\n  <text class=\"t-l t-sm t-b\" x=\"12\" y=\"80\">SJF (HRN도 같은 순서)</text>\n  <text class=\"t-r t-sm t-pencil\" x=\"407.2\" y=\"80\">평균 대기 7.75</text>\n  <rect class=\"f-soft\" x=\"12\" y=\"90\" width=\"121.6\" height=\"24\"/>\n  <text class=\"t-sm\" x=\"72.8\" y=\"102\">P1</text>\n  <rect class=\"f-blue\" x=\"133.6\" y=\"90\" width=\"60.8\" height=\"24\"/>\n  <text class=\"t-sm\" x=\"164\" y=\"102\">P2</text>\n  <rect class=\"f-mark\" x=\"194.4\" y=\"90\" width=\"76\" height=\"24\"/>\n  <text class=\"t-sm\" x=\"232.4\" y=\"102\">P4</text>\n  <rect class=\"f-ok\" x=\"270.4\" y=\"90\" width=\"136.8\" height=\"24\"/>\n  <text class=\"t-sm\" x=\"338.8\" y=\"102\">P3</text>\n  <text class=\"t-mono t-sm\" x=\"12\" y=\"124\">0</text>\n  <text class=\"t-mono t-sm\" x=\"133.6\" y=\"124\">8</text>\n  <text class=\"t-mono t-sm\" x=\"194.4\" y=\"124\">12</text>\n  <text class=\"t-mono t-sm\" x=\"270.4\" y=\"124\">17</text>\n  <text class=\"t-mono t-sm\" x=\"407.2\" y=\"124\">26</text>\n  <text class=\"t-l t-sm t-b\" x=\"12\" y=\"146\">SRT</text>\n  <text class=\"t-r t-sm t-pencil\" x=\"407.2\" y=\"146\">평균 대기 6.5</text>\n  <rect class=\"f-soft\" x=\"12\" y=\"156\" width=\"15.2\" height=\"24\"/>\n  <text class=\"t-sm\" x=\"19.6\" y=\"168\">1</text>\n  <rect class=\"f-blue\" x=\"27.2\" y=\"156\" width=\"60.8\" height=\"24\"/>\n  <text class=\"t-sm\" x=\"57.6\" y=\"168\">P2</text>\n  <rect class=\"f-mark\" x=\"88\" y=\"156\" width=\"76\" height=\"24\"/>\n  <text class=\"t-sm\" x=\"126\" y=\"168\">P4</text>\n  <rect class=\"f-soft\" x=\"164\" y=\"156\" width=\"106.4\" height=\"24\"/>\n  <text class=\"t-sm\" x=\"217.2\" y=\"168\">P1</text>\n  <rect class=\"f-ok\" x=\"270.4\" y=\"156\" width=\"136.8\" height=\"24\"/>\n  <text class=\"t-sm\" x=\"338.8\" y=\"168\">P3</text>\n  <text class=\"t-mono t-sm\" x=\"12\" y=\"190\">0</text>\n  <text class=\"t-mono t-sm\" x=\"27.2\" y=\"190\">1</text>\n  <text class=\"t-mono t-sm\" x=\"88\" y=\"190\">5</text>\n  <text class=\"t-mono t-sm\" x=\"164\" y=\"190\">10</text>\n  <text class=\"t-mono t-sm\" x=\"270.4\" y=\"190\">17</text>\n  <text class=\"t-mono t-sm\" x=\"407.2\" y=\"190\">26</text>\n  <text class=\"t-l t-sm t-b\" x=\"12\" y=\"212\">RR (할당량 4)</text>\n  <text class=\"t-r t-sm t-pencil\" x=\"407.2\" y=\"212\">평균 대기 11.75</text>\n  <rect class=\"f-soft\" x=\"12\" y=\"222\" width=\"60.8\" height=\"24\"/>\n  <text class=\"t-sm\" x=\"42.4\" y=\"234\">P1</text>\n  <rect class=\"f-blue\" x=\"72.8\" y=\"222\" width=\"60.8\" height=\"24\"/>\n  <text class=\"t-sm\" x=\"103.2\" y=\"234\">P2</text>\n  <rect class=\"f-ok\" x=\"133.6\" y=\"222\" width=\"60.8\" height=\"24\"/>\n  <text class=\"t-sm\" x=\"164\" y=\"234\">P3</text>\n  <rect class=\"f-mark\" x=\"194.4\" y=\"222\" width=\"60.8\" height=\"24\"/>\n  <text class=\"t-sm\" x=\"224.8\" y=\"234\">P4</text>\n  <rect class=\"f-soft\" x=\"255.2\" y=\"222\" width=\"60.8\" height=\"24\"/>\n  <text class=\"t-sm\" x=\"285.6\" y=\"234\">P1</text>\n  <rect class=\"f-ok\" x=\"316\" y=\"222\" width=\"60.8\" height=\"24\"/>\n  <text class=\"t-sm\" x=\"346.4\" y=\"234\">P3</text>\n  <rect class=\"f-mark\" x=\"376.8\" y=\"222\" width=\"15.2\" height=\"24\"/>\n  <text class=\"t-sm\" x=\"384.4\" y=\"234\">4</text>\n  <rect class=\"f-ok\" x=\"392\" y=\"222\" width=\"15.2\" height=\"24\"/>\n  <text class=\"t-sm\" x=\"399.6\" y=\"234\">3</text>\n  <text class=\"t-mono t-sm\" x=\"12\" y=\"256\">0</text>\n  <text class=\"t-mono t-sm\" x=\"72.8\" y=\"256\">4</text>\n  <text class=\"t-mono t-sm\" x=\"133.6\" y=\"256\">8</text>\n  <text class=\"t-mono t-sm\" x=\"194.4\" y=\"256\">12</text>\n  <text class=\"t-mono t-sm\" x=\"255.2\" y=\"256\">16</text>\n  <text class=\"t-mono t-sm\" x=\"316\" y=\"256\">20</text>\n  <text class=\"t-mono t-sm\" x=\"376.8\" y=\"256\">24</text>\n  <text class=\"t-mono t-sm\" x=\"392\" y=\"256\">25</text>\n  <text class=\"t-mono t-sm\" x=\"407.2\" y=\"256\">26</text>\n  <text class=\"t-l t-sm t-pencil\" x=\"12\" y=\"276\">막대 아래 숫자는 시각, 한 칸짜리 막대의 숫자는 프로세스 번호 (4 = P4)</text>\n</svg>\n```\n\n```sim sched\n{\"procs\": [[0, 8], [1, 4], [2, 9], [3, 5]], \"q\": 4}\n```\n\n| 기법 | 평균 대기 시간 | 평균 반환 시간 |\n|---|---|---|\n| FCFS | 8.75 | 15.25 |\n| SJF | 7.75 | 14.25 |\n| SRT | 6.5 | 13 |\n| RR(4) | 11.75 | 18.25 |\n\n> RR에서 할당 시간이 끝나는 시각에 새 프로세스가 도착하면 어느 쪽을 준비 큐에 먼저 넣는지는 문제의 조건을 따른다. 위 예제와 이 페이지의 문제는 그런 겹침이 없다.\n\n## 프로세스 상태 전이\n상태: 생성(New) → 준비(Ready) ⇄ 실행(Running) → 종료(Terminated), 실행 → 대기(Waiting, Blocked) → 준비\n\n| 전이 | 영문 | 변화 | 일어나는 경우 |\n|---|---|---|---|\n| 디스패치 | Dispatch | 준비 → 실행 | 준비 큐의 프로세스가 선택되어 CPU를 받음 |\n| 타이머 런아웃 | Timer Run Out | 실행 → 준비 | 할당 시간을 다 써서 CPU를 반납함 |\n| 블록 | Block | 실행 → 대기 | 입출력 요청 등으로 사건을 기다려야 함 |\n| 웨이크업 | Wake Up | 대기 → 준비 | 기다리던 입출력·사건이 완료됨 |\n\n대기 상태에서 곧바로 실행 상태로 가는 전이는 없다. 반드시 준비 상태를 거친다.\n\n## 교착상태(Deadlock) 발생 4조건\n둘 이상의 프로세스가 서로 상대가 가진 자원을 기다리며 무한정 멈추는 상태다. 아래 네 조건이 **모두** 성립해야 발생한다.\n\n| 조건 | 영문 | 뜻 |\n|---|---|---|\n| 상호 배제 | Mutual Exclusion | 자원을 한 번에 한 프로세스만 쓴다 |\n| 점유와 대기 | Hold and Wait | 자원을 가진 채 다른 자원을 추가로 기다린다 |\n| 비선점 | Non-preemption | 다른 프로세스의 자원을 강제로 빼앗을 수 없다 |\n| 환형 대기 | Circular Wait | 프로세스들이 원형으로 서로의 자원을 기다린다 |\n\n해결 방법은 예방(Prevention), 회피(Avoidance, 대표: 은행원 알고리즘), 발견(Detection), 회복(Recovery)이다.\n\n## 약술 대비 한 줄 정의\n- 선점 스케줄링: 실행 중인 프로세스의 CPU를 운영체제가 빼앗아 다른 프로세스에 할당할 수 있는 방식이다.\n- HRN: (대기 시간 + 서비스 시간) / 서비스 시간으로 우선순위를 계산해 SJF의 기아 문제를 보완한 비선점 기법이다.\n- 에이징: 오래 기다린 프로세스의 우선순위를 높여 기아 현상을 방지하는 기법이다.\n- 교착상태: 둘 이상의 프로세스가 서로 상대방이 점유한 자원을 기다리며 더 이상 진행하지 못하는 상태이다.\n\n> 암기: 비선점 FCFS·SJF·HRN·우선순위, 선점 RR·SRT·MLQ·MFQ. 교착상태 4조건 \"상·점·비·환\".",
   "keyPoints": [
    "반환 시간 = 종료 시각 − 도착 시각, 대기 시간 = 반환 시간 − 실행 시간. 간트 차트를 먼저 그린 뒤 계산한다.",
    "비선점: FCFS·SJF·HRN·우선순위 / 선점: RR·SRT·MLQ·MFQ. SRT는 SJF의 선점형이다.",
    "HRN 우선순위 = (대기 시간 + 서비스 시간) / 서비스 시간이며, 값이 큰 프로세스부터 실행한다.",
    "RR은 시간 할당량만큼 실행하고 끝나지 않으면 준비 큐 맨 뒤로 보낸다.",
    "상태 전이: 디스패치(준비→실행), 타이머 런아웃(실행→준비), 블록(실행→대기), 웨이크업(대기→준비).",
    "교착상태 4조건: 상호 배제, 점유와 대기, 비선점, 환형 대기 (모두 성립해야 발생)."
   ],
   "sources": [
    {
     "title": "위키백과 - 스케줄링 (컴퓨팅)",
     "url": "https://ko.wikipedia.org/wiki/스케줄링_(컴퓨팅)"
    },
    {
     "title": "Wikipedia - Highest response ratio next",
     "url": "https://en.wikipedia.org/wiki/Highest_response_ratio_next"
    },
    {
     "title": "위키백과 - 교착 상태",
     "url": "https://ko.wikipedia.org/wiki/교착_상태"
    }
   ]
  },
  {
   "id": "gp3-u04-c02",
   "summary": "참조 문자열과 프레임 수가 주어졌을 때 FIFO·LRU·LFU·OPT로 페이지 부재 횟수를 구하는 계산 문제와, 최초·최적·최악 적합 배치 결과, 스래싱·워킹 셋·지역성 같은 용어 쓰기가 실기에 나온다. 표를 그려 한 칸씩 채우면 실수가 줄어든다.",
   "body": "## 페이지 부재와 페이지 교체\n가상기억장치에서 참조하려는 페이지가 주기억장치의 프레임(Frame)에 없으면 **페이지 부재(Page Fault)**가 발생해 보조기억장치에서 가져온다. 빈 프레임이 없으면 이미 올라와 있는 페이지 하나를 내보내야 하며, 무엇을 내보낼지 정하는 방법이 페이지 교체 알고리즘이다.\n\n- 처음 빈 프레임에 페이지를 적재하는 것도 페이지 부재로 센다.\n- 참조한 페이지가 이미 프레임에 있으면 부재가 아니다(적중, Hit).\n\n## 교체 알고리즘\n| 알고리즘 | 영문 | 교체 대상 | 특징 |\n|---|---|---|---|\n| OPT | Optimal Replacement | 앞으로 가장 오랫동안 사용되지 않을 페이지 | 부재가 가장 적다. 미래 참조를 알아야 해 실제 구현은 불가능하고 비교 기준으로 쓴다 |\n| FIFO | First In First Out | 가장 먼저 들어온 페이지 | 구현이 간단하다. 프레임을 늘려도 부재가 늘 수 있다(벨레이디의 모순) |\n| LRU | Least Recently Used | 가장 오랫동안 사용되지 않은 페이지 | 각 페이지의 최근 사용 시점을 기록해야 한다 |\n| LFU | Least Frequently Used | 사용 횟수가 가장 적은 페이지 | 막 들어온 페이지가 횟수가 적어 곧 교체될 수 있다 |\n| NUR | Not Used Recently | 최근에 사용하지 않은 페이지 | 참조 비트와 변형 비트를 쓴다. (0,0) → (0,1) → (1,0) → (1,1) 순서로 교체 |\n| SCR | Second Chance Replacement | FIFO 순서로 고르되 참조 비트가 1이면 0으로 바꾸고 한 번 더 기회를 준다 | FIFO의 단점 보완 |\n\n> FIFO는 \"들어온 순서\", LRU는 \"마지막으로 쓴 순서\"를 본다. 적중이 나면 LRU는 순서를 갱신하지만 FIFO는 갱신하지 않는다.\n\n## 계산 예제 (프레임 3개, 참조열 1 2 3 4 2 1 5 2 1 3)\nF = 부재, - = 적중. FIFO 칸은 들어온 순서(왼쪽이 가장 먼저), LRU 칸은 사용 순서(왼쪽이 가장 오래전 사용), OPT 칸은 들어 있는 페이지만 적었다.\n\n| 참조 | 1 | 2 | 3 | 4 | 2 | 1 | 5 | 2 | 1 | 3 |\n|---|---|---|---|---|---|---|---|---|---|---|\n| FIFO 프레임 | 1 | 1,2 | 1,2,3 | 2,3,4 | 2,3,4 | 3,4,1 | 4,1,5 | 1,5,2 | 1,5,2 | 5,2,3 |\n| FIFO 부재 | F | F | F | F | - | F | F | F | - | F |\n| LRU 프레임 | 1 | 1,2 | 1,2,3 | 2,3,4 | 3,4,2 | 4,2,1 | 2,1,5 | 1,5,2 | 5,2,1 | 2,1,3 |\n| LRU 부재 | F | F | F | F | - | F | F | - | - | F |\n| OPT 프레임 | 1 | 1,2 | 1,2,3 | 1,2,4 | 1,2,4 | 1,2,4 | 1,2,5 | 1,2,5 | 1,2,5 | 2,5,3 |\n| OPT 부재 | F | F | F | F | - | - | F | - | - | F |\n\n- FIFO 8회: 4를 넣을 때 가장 먼저 들어온 1을 내보냈는데, 두 번 뒤에 1을 다시 참조해 부재가 난다.\n- LRU 7회: 5를 넣을 때 셋 중 가장 오래전에 쓴 4를 내보낸다.\n- OPT 6회: 4를 넣을 때 1·2·3 중 가장 늦게 다시 쓰이는 3을 내보낸다. 마지막 3을 넣을 때는 1·2·5가 모두 다시 쓰이지 않으므로 무엇을 내보내도 횟수는 같다.\n- LFU(사용 횟수가 같으면 먼저 들어온 페이지를 교체)로 계산하면 7회이다.\n\n```fig 프레임 3개, 참조열 1 2 3 4 2 1 5 2 1 3의 FIFO·LRU 추적: 페이지가 놓인 칸을 고정해 그리면 어느 페이지가 교체되었는지 보인다\n<svg viewBox=\"0 0 400 266\">\n  <text class=\"t-l t-sm t-b\" x=\"8\" y=\"14\">참조</text>\n  <text class=\"t-b t-mono\" x=\"84.3\" y=\"14\">1</text>\n  <text class=\"t-b t-mono\" x=\"116.8\" y=\"14\">2</text>\n  <text class=\"t-b t-mono\" x=\"149.3\" y=\"14\">3</text>\n  <text class=\"t-b t-mono\" x=\"181.8\" y=\"14\">4</text>\n  <text class=\"t-b t-mono\" x=\"214.3\" y=\"14\">2</text>\n  <text class=\"t-b t-mono\" x=\"246.8\" y=\"14\">1</text>\n  <text class=\"t-b t-mono\" x=\"279.3\" y=\"14\">5</text>\n  <text class=\"t-b t-mono\" x=\"311.8\" y=\"14\">2</text>\n  <text class=\"t-b t-mono\" x=\"344.3\" y=\"14\">1</text>\n  <text class=\"t-b t-mono\" x=\"376.8\" y=\"14\">3</text>\n  <text class=\"t-l t-b\" x=\"8\" y=\"54\">FIFO</text>\n  <text class=\"t-l t-sm\" x=\"8\" y=\"74\">부재 8회</text>\n  <rect class=\"f-mark\" x=\"68\" y=\"28\" width=\"32.5\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"84.3\" y=\"39\">1</text>\n  <rect x=\"68\" y=\"50\" width=\"32.5\" height=\"22\"/>\n  <rect x=\"68\" y=\"72\" width=\"32.5\" height=\"22\"/>\n  <text class=\"t-sm t-b\" x=\"84.3\" y=\"106\">F</text>\n  <rect x=\"100.5\" y=\"28\" width=\"32.5\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"116.8\" y=\"39\">1</text>\n  <rect class=\"f-mark\" x=\"100.5\" y=\"50\" width=\"32.5\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"116.8\" y=\"61\">2</text>\n  <rect x=\"100.5\" y=\"72\" width=\"32.5\" height=\"22\"/>\n  <text class=\"t-sm t-b\" x=\"116.8\" y=\"106\">F</text>\n  <rect x=\"133\" y=\"28\" width=\"32.5\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"149.3\" y=\"39\">1</text>\n  <rect x=\"133\" y=\"50\" width=\"32.5\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"149.3\" y=\"61\">2</text>\n  <rect class=\"f-mark\" x=\"133\" y=\"72\" width=\"32.5\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"149.3\" y=\"83\">3</text>\n  <text class=\"t-sm t-b\" x=\"149.3\" y=\"106\">F</text>\n  <rect class=\"f-mark\" x=\"165.5\" y=\"28\" width=\"32.5\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"181.8\" y=\"39\">4</text>\n  <rect x=\"165.5\" y=\"50\" width=\"32.5\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"181.8\" y=\"61\">2</text>\n  <rect x=\"165.5\" y=\"72\" width=\"32.5\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"181.8\" y=\"83\">3</text>\n  <text class=\"t-sm t-b\" x=\"181.8\" y=\"106\">F</text>\n  <rect x=\"198\" y=\"28\" width=\"32.5\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"214.3\" y=\"39\">4</text>\n  <rect class=\"f-blue\" x=\"198\" y=\"50\" width=\"32.5\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"214.3\" y=\"61\">2</text>\n  <rect x=\"198\" y=\"72\" width=\"32.5\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"214.3\" y=\"83\">3</text>\n  <text class=\"t-sm t-pencil\" x=\"214.3\" y=\"106\">-</text>\n  <rect x=\"230.5\" y=\"28\" width=\"32.5\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"246.8\" y=\"39\">4</text>\n  <rect class=\"f-mark\" x=\"230.5\" y=\"50\" width=\"32.5\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"246.8\" y=\"61\">1</text>\n  <rect x=\"230.5\" y=\"72\" width=\"32.5\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"246.8\" y=\"83\">3</text>\n  <text class=\"t-sm t-b\" x=\"246.8\" y=\"106\">F</text>\n  <rect x=\"263\" y=\"28\" width=\"32.5\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"279.3\" y=\"39\">4</text>\n  <rect x=\"263\" y=\"50\" width=\"32.5\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"279.3\" y=\"61\">1</text>\n  <rect class=\"f-mark\" x=\"263\" y=\"72\" width=\"32.5\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"279.3\" y=\"83\">5</text>\n  <text class=\"t-sm t-b\" x=\"279.3\" y=\"106\">F</text>\n  <rect class=\"f-mark\" x=\"295.5\" y=\"28\" width=\"32.5\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"311.8\" y=\"39\">2</text>\n  <rect x=\"295.5\" y=\"50\" width=\"32.5\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"311.8\" y=\"61\">1</text>\n  <rect x=\"295.5\" y=\"72\" width=\"32.5\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"311.8\" y=\"83\">5</text>\n  <text class=\"t-sm t-b\" x=\"311.8\" y=\"106\">F</text>\n  <rect x=\"328\" y=\"28\" width=\"32.5\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"344.3\" y=\"39\">2</text>\n  <rect class=\"f-blue\" x=\"328\" y=\"50\" width=\"32.5\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"344.3\" y=\"61\">1</text>\n  <rect x=\"328\" y=\"72\" width=\"32.5\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"344.3\" y=\"83\">5</text>\n  <text class=\"t-sm t-pencil\" x=\"344.3\" y=\"106\">-</text>\n  <rect x=\"360.5\" y=\"28\" width=\"32.5\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"376.8\" y=\"39\">2</text>\n  <rect class=\"f-mark\" x=\"360.5\" y=\"50\" width=\"32.5\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"376.8\" y=\"61\">3</text>\n  <rect x=\"360.5\" y=\"72\" width=\"32.5\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"376.8\" y=\"83\">5</text>\n  <text class=\"t-sm t-b\" x=\"376.8\" y=\"106\">F</text>\n  <text class=\"t-l t-b\" x=\"8\" y=\"154\">LRU</text>\n  <text class=\"t-l t-sm\" x=\"8\" y=\"174\">부재 7회</text>\n  <rect class=\"f-mark\" x=\"68\" y=\"128\" width=\"32.5\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"84.3\" y=\"139\">1</text>\n  <rect x=\"68\" y=\"150\" width=\"32.5\" height=\"22\"/>\n  <rect x=\"68\" y=\"172\" width=\"32.5\" height=\"22\"/>\n  <text class=\"t-sm t-b\" x=\"84.3\" y=\"206\">F</text>\n  <rect x=\"100.5\" y=\"128\" width=\"32.5\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"116.8\" y=\"139\">1</text>\n  <rect class=\"f-mark\" x=\"100.5\" y=\"150\" width=\"32.5\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"116.8\" y=\"161\">2</text>\n  <rect x=\"100.5\" y=\"172\" width=\"32.5\" height=\"22\"/>\n  <text class=\"t-sm t-b\" x=\"116.8\" y=\"206\">F</text>\n  <rect x=\"133\" y=\"128\" width=\"32.5\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"149.3\" y=\"139\">1</text>\n  <rect x=\"133\" y=\"150\" width=\"32.5\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"149.3\" y=\"161\">2</text>\n  <rect class=\"f-mark\" x=\"133\" y=\"172\" width=\"32.5\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"149.3\" y=\"183\">3</text>\n  <text class=\"t-sm t-b\" x=\"149.3\" y=\"206\">F</text>\n  <rect class=\"f-mark\" x=\"165.5\" y=\"128\" width=\"32.5\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"181.8\" y=\"139\">4</text>\n  <rect x=\"165.5\" y=\"150\" width=\"32.5\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"181.8\" y=\"161\">2</text>\n  <rect x=\"165.5\" y=\"172\" width=\"32.5\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"181.8\" y=\"183\">3</text>\n  <text class=\"t-sm t-b\" x=\"181.8\" y=\"206\">F</text>\n  <rect x=\"198\" y=\"128\" width=\"32.5\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"214.3\" y=\"139\">4</text>\n  <rect class=\"f-blue\" x=\"198\" y=\"150\" width=\"32.5\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"214.3\" y=\"161\">2</text>\n  <rect x=\"198\" y=\"172\" width=\"32.5\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"214.3\" y=\"183\">3</text>\n  <text class=\"t-sm t-pencil\" x=\"214.3\" y=\"206\">-</text>\n  <rect x=\"230.5\" y=\"128\" width=\"32.5\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"246.8\" y=\"139\">4</text>\n  <rect x=\"230.5\" y=\"150\" width=\"32.5\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"246.8\" y=\"161\">2</text>\n  <rect class=\"f-mark\" x=\"230.5\" y=\"172\" width=\"32.5\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"246.8\" y=\"183\">1</text>\n  <text class=\"t-sm t-b\" x=\"246.8\" y=\"206\">F</text>\n  <rect class=\"f-mark\" x=\"263\" y=\"128\" width=\"32.5\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"279.3\" y=\"139\">5</text>\n  <rect x=\"263\" y=\"150\" width=\"32.5\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"279.3\" y=\"161\">2</text>\n  <rect x=\"263\" y=\"172\" width=\"32.5\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"279.3\" y=\"183\">1</text>\n  <text class=\"t-sm t-b\" x=\"279.3\" y=\"206\">F</text>\n  <rect x=\"295.5\" y=\"128\" width=\"32.5\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"311.8\" y=\"139\">5</text>\n  <rect class=\"f-blue\" x=\"295.5\" y=\"150\" width=\"32.5\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"311.8\" y=\"161\">2</text>\n  <rect x=\"295.5\" y=\"172\" width=\"32.5\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"311.8\" y=\"183\">1</text>\n  <text class=\"t-sm t-pencil\" x=\"311.8\" y=\"206\">-</text>\n  <rect x=\"328\" y=\"128\" width=\"32.5\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"344.3\" y=\"139\">5</text>\n  <rect x=\"328\" y=\"150\" width=\"32.5\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"344.3\" y=\"161\">2</text>\n  <rect class=\"f-blue\" x=\"328\" y=\"172\" width=\"32.5\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"344.3\" y=\"183\">1</text>\n  <text class=\"t-sm t-pencil\" x=\"344.3\" y=\"206\">-</text>\n  <rect class=\"f-mark\" x=\"360.5\" y=\"128\" width=\"32.5\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"376.8\" y=\"139\">3</text>\n  <rect x=\"360.5\" y=\"150\" width=\"32.5\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"376.8\" y=\"161\">2</text>\n  <rect x=\"360.5\" y=\"172\" width=\"32.5\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"376.8\" y=\"183\">1</text>\n  <text class=\"t-sm t-b\" x=\"376.8\" y=\"206\">F</text>\n  <rect class=\"f-mark\" x=\"8\" y=\"224\" width=\"18\" height=\"14\"/>\n  <text class=\"t-l t-sm\" x=\"32\" y=\"231\">새로 들어온 페이지 (빈 칸이 없으면 있던 페이지를 교체)</text>\n  <rect class=\"f-blue\" x=\"8\" y=\"244\" width=\"18\" height=\"14\"/>\n  <text class=\"t-l t-sm\" x=\"32\" y=\"251\">적중한 페이지</text>\n</svg>\n```\n\n```sim page\n{\"ref\": [1, 2, 3, 4, 2, 1, 5, 2, 1, 3], \"f\": 3}\n```\n\n**벨레이디의 모순(Belady's Anomaly)**: FIFO에서 1 2 3 4 1 2 5 1 2 3 4 5를 참조하면 프레임 3개일 때 부재 9회, 4개일 때 10회로, 프레임을 늘렸는데 부재가 늘어난다.\n\n## 배치 전략 (Placement)\n새 프로그램을 주기억장치의 어느 빈 영역에 둘지 정한다.\n\n| 전략 | 영문 | 선택하는 영역 |\n|---|---|---|\n| 최초 적합 | First Fit | 들어갈 수 있는 첫 번째 빈 영역 |\n| 최적 적합 | Best Fit | 들어갈 수 있는 영역 중 가장 작은 영역 (남는 공간 최소) |\n| 최악 적합 | Worst Fit | 들어갈 수 있는 영역 중 가장 큰 영역 (남는 공간 최대) |\n\n예: 빈 영역이 앞에서부터 A 12KB, B 20KB, C 18KB, D 35KB이고 17KB 프로그램을 넣으면 최초 적합은 B(남는 공간 3KB), 최적 적합은 C(1KB), 최악 적합은 D(18KB)이다. A는 17KB보다 작아 선택되지 않는다.\n\n## 스래싱·워킹 셋·지역성\n| 용어 | 영문 | 뜻 |\n|---|---|---|\n| 스래싱 | Thrashing | 페이지 부재가 너무 자주 일어나 프로세스를 실행하는 시간보다 페이지 교체에 쓰는 시간이 더 많아지는 현상. 다중 프로그래밍 정도가 지나치게 높아 프레임이 부족할 때 생기며, 이때 CPU 이용률이 급격히 떨어진다 |\n| 워킹 셋 | Working Set | 프로세스가 일정 시간 동안 자주 참조하는 페이지들의 집합(데닝 제안). 이를 주기억장치에 유지하면 부재와 스래싱이 줄어든다 |\n| 지역성(국부성) | Locality | 프로세스가 실행 중 기억장치의 일부 영역을 집중적으로 참조하는 성질 |\n| 시간 지역성 | Temporal Locality | 최근 참조한 곳을 곧 다시 참조한다. 예: 반복문, 스택, 부프로그램, 카운팅·집계 변수 |\n| 공간 지역성 | Spatial Locality | 참조한 곳의 근처를 곧 참조한다. 예: 배열 순회, 순차적 코드 실행 |\n\n스래싱 해결: 다중 프로그래밍 정도를 낮추고, 각 프로세스의 워킹 셋이 주기억장치에 유지되도록 충분한 프레임을 준다.\n\n## 약술 대비 한 줄 정의\n- 페이지 부재: 참조하려는 페이지가 주기억장치에 없어 보조기억장치에서 가져와야 하는 상황이다.\n- 스래싱: 페이지 교체가 너무 자주 일어나 프로세스 처리 시간보다 페이지 교체 시간이 더 많아지는 현상이다.\n- 워킹 셋: 프로세스가 일정 시간 동안 자주 참조하는 페이지들의 집합이다.\n- 지역성: 프로세스가 실행되는 동안 일부 페이지(영역)만 집중적으로 참조하는 성질이다.\n\n> 암기: OPT는 미래에 가장 늦게 쓸 것, LRU는 가장 오래 안 쓴 것, LFU는 가장 적게 쓴 것, FIFO는 가장 먼저 들어온 것.",
   "keyPoints": [
    "처음 빈 프레임에 적재하는 것도 페이지 부재로 세고, 이미 프레임에 있으면 적중이다.",
    "OPT는 앞으로 가장 오래 쓰이지 않을 페이지, FIFO는 가장 먼저 들어온 페이지, LRU는 가장 오랫동안 사용하지 않은 페이지, LFU는 사용 횟수가 가장 적은 페이지를 교체한다.",
    "OPT는 부재가 가장 적지만 구현이 불가능하고, FIFO는 프레임을 늘려도 부재가 늘 수 있다(벨레이디의 모순).",
    "최초 적합은 처음 맞는 영역, 최적 적합은 가장 작은 영역, 최악 적합은 가장 큰 영역에 배치한다.",
    "스래싱(Thrashing)은 페이지 교체 시간이 프로세스 실행 시간보다 많아지는 현상이며, 워킹 셋(Working Set)은 일정 시간 자주 참조하는 페이지 집합이다.",
    "지역성(Locality): 시간 지역성은 반복문·스택·부프로그램, 공간 지역성은 배열 순회·순차 실행."
   ],
   "sources": [
    {
     "title": "Wikipedia - Page replacement algorithm",
     "url": "https://en.wikipedia.org/wiki/Page_replacement_algorithm"
    },
    {
     "title": "Wikipedia - Working set",
     "url": "https://en.wikipedia.org/wiki/Working_set"
    },
    {
     "title": "IT위키 - 스래싱",
     "url": "https://itwiki.kr/w/%EC%8A%A4%EB%9E%98%EC%8B%B1"
    }
   ]
  },
  {
   "id": "gp3-u04-c03",
   "summary": "OSI 7계층의 이름과 역할, 계층별 프로토콜과 장비, ARP·ICMP 같은 프로토콜의 정식 명칭, RIP·OSPF·BGP 라우팅 프로토콜을 설명에서 찾아 쓰는 문제가 실기에 나온다. 약어와 풀네임을 함께 외워 둔다.",
   "body": "## OSI 7계층\nOSI(Open Systems Interconnection) 참조 모델은 국제표준화기구(ISO)가 만든 통신 표준 모델로, 통신 과정을 7개 계층으로 나누어 계층별 기능을 정의한다.\n\n| 계층 | 이름 | 핵심 역할 | 데이터 단위 | 프로토콜·장비 |\n|---|---|---|---|---|\n| 7 | 응용 계층(Application) | 사용자·응용 프로그램이 네트워크 서비스를 이용하는 창구 | 데이터(메시지) | HTTP, FTP, SMTP, DNS, Telnet, SNMP |\n| 6 | 표현 계층(Presentation) | 코드 변환, 암호화, 압축 등 데이터 표현 형식 처리 | 데이터 | - |\n| 5 | 세션 계층(Session) | 연결(세션) 설정·유지·종료, 대화 제어, 동기점(체크포인트) | 데이터 | - |\n| 4 | 전송 계층(Transport) | 종단 간(End-to-End) 신뢰성 있는 전송, 오류·흐름 제어, 포트 번호로 프로세스 구분 | 세그먼트 | TCP, UDP |\n| 3 | 네트워크 계층(Network) | 논리 주소(IP 주소) 지정, 경로 설정(라우팅) | 패킷 | IP, ICMP, IGMP / 라우터 |\n| 2 | 데이터 링크 계층(Data Link) | 인접 노드 간 프레임 전송, 물리 주소(MAC 주소), 오류 검출·흐름 제어 | 프레임 | 이더넷, HDLC, PPP / 브리지, 스위치 |\n| 1 | 물리 계층(Physical) | 비트를 전기·광 신호로 바꾸어 전송, 전기적·기계적 규격 | 비트 | RS-232C / 리피터, 허브 |\n\nTCP/IP 4계층과의 대응: 응용 계층(OSI 5~7), 전송 계층(4), 인터넷 계층(3), 네트워크 액세스 계층(1~2).\n\n> 암기: 아래부터 \"물·데·네·전·세·표·응\". 라우팅은 네트워크, 종단 간 신뢰성은 전송, 암호화·압축은 표현, 대화 제어·동기점은 세션.\n\n## 주요 프로토콜의 정식 명칭\n| 약어 | 정식 명칭 | 기능 | 포트 |\n|---|---|---|---|\n| TCP | Transmission Control Protocol | 연결 지향, 확인 응답·재전송으로 신뢰성 보장, 흐름·오류·혼잡 제어 | - |\n| UDP | User Datagram Protocol | 비연결형, 신뢰성 보장 없음, 헤더 8바이트로 빠름 | - |\n| HTTP | HyperText Transfer Protocol | 웹 문서 전송 | 80 |\n| FTP | File Transfer Protocol | 파일 전송 | 20(데이터), 21(제어) |\n| SMTP | Simple Mail Transfer Protocol | 메일 전송(보내기) | 25 |\n| POP3 / IMAP | Post Office Protocol 3 / Internet Message Access Protocol | 메일 수신 | 110 / 143 |\n| DNS | Domain Name System | 도메인 이름과 IP 주소 변환 | 53 |\n| DHCP | Dynamic Host Configuration Protocol | IP 주소 등 네트워크 설정 자동 할당 | 67, 68 |\n| SNMP | Simple Network Management Protocol | 네트워크 장비 관리·감시 | 161, 162 |\n| Telnet / SSH | Telnet / Secure Shell | 원격 접속 (SSH는 암호화) | 23 / 22 |\n\nTCP는 데이터를 보내기 전에 SYN → SYN+ACK → ACK 세 번의 메시지로 연결을 설정한다(3-way handshake).\n\nIP를 돕는 프로토콜은 다음과 같다.\n\n| 약어 | 정식 명칭 | 기능 |\n|---|---|---|\n| ARP | Address Resolution Protocol | IP 주소를 물리 주소(MAC 주소)로 변환 |\n| RARP | Reverse Address Resolution Protocol | 물리 주소(MAC 주소)를 IP 주소로 변환 |\n| ICMP | Internet Control Message Protocol | IP 전송 중 발생한 오류 보고와 제어 메시지 전달. ping이 ICMP 에코 요청·응답을 사용 |\n| IGMP | Internet Group Management Protocol | 멀티캐스트 그룹 가입·탈퇴 등 그룹 구성원 관리 |\n\n## 라우팅 프로토콜\n라우팅은 패킷이 목적지까지 갈 경로를 정하는 일이다. 자율 시스템(AS, Autonomous System)은 한 기관이 같은 정책으로 관리하는 네트워크 묶음이다.\n- IGP(Interior Gateway Protocol): 하나의 AS 내부용. RIP, OSPF, IGRP\n- EGP(Exterior Gateway Protocol): 서로 다른 AS 사이용. BGP\n\n| 프로토콜 | 정식 명칭 | 구분 | 방식 | 특징 |\n|---|---|---|---|---|\n| RIP | Routing Information Protocol | IGP | 거리 벡터(벨만-포드 알고리즘) | 홉 수(Hop Count)로 거리 계산, 최대 15홉(16은 도달 불가), 약 30초마다 갱신, 소규모 네트워크 |\n| OSPF | Open Shortest Path First | IGP | 링크 상태(다익스트라 알고리즘) | 링크 비용(Cost) 사용, AS를 영역(Area)으로 나누고 백본은 영역 0, 빠른 수렴, 대규모 네트워크 |\n| BGP | Border Gateway Protocol | EGP | 경로 벡터(Path Vector) | AS 사이의 경로 정보 교환, 인터넷 기간 라우팅, TCP 179번 포트 |\n\n| 구분 | 거리 벡터(Distance Vector) | 링크 상태(Link State) |\n|---|---|---|\n| 정보 교환 | 이웃 라우터에게 자신의 라우팅 테이블을 주기적으로 전달 | 링크 상태 정보를 모든 라우터에 전달(플러딩) |\n| 아는 범위 | 이웃이 알려 준 거리 정보 | 네트워크 전체 토폴로지 |\n| 문제점 | 수렴이 느리고 무한 카운트(Count to Infinity) 문제 | 계산·메모리 부담이 크다 |\n\n## 네트워크 장비\n| 장비 | 계층 | 역할 |\n|---|---|---|\n| 리피터(Repeater) | 물리 | 약해진 신호를 재생·증폭해 전송 거리를 늘린다 |\n| 허브(Hub) | 물리 | 받은 신호를 모든 포트로 내보내는 다중 포트 리피터 |\n| 브리지(Bridge) | 데이터 링크 | MAC 주소를 보고 프레임을 전달하며 LAN을 연결한다 |\n| 스위치(Switch) | 데이터 링크 | MAC 주소로 목적지 포트에만 프레임을 전달한다 |\n| 라우터(Router) | 네트워크 | IP 주소와 라우팅 테이블로 최적 경로를 골라 서로 다른 네트워크 사이에 패킷을 전달한다 |\n| 게이트웨이(Gateway) | 상위 계층까지 | 프로토콜이 서로 다른 네트워크를 프로토콜 변환으로 연결한다 |\n\n## 약술 대비 한 줄 정의\n- ARP: IP 주소를 이용해 상대 호스트의 물리 주소(MAC 주소)를 알아내는 프로토콜이다.\n- ICMP: IP 패킷 전송 중 발생한 오류를 보고하고 진단·제어 메시지를 전달하는 프로토콜이다.\n- 라우팅: 패킷이 목적지까지 가는 최적 경로를 결정하는 것이다.\n- 거리 벡터 방식: 이웃 라우터와 라우팅 테이블을 주기적으로 교환해 거리(홉 수)가 가장 짧은 경로를 고르는 방식이다.\n- 링크 상태 방식: 링크 상태 정보를 모든 라우터에 알려 전체 토폴로지를 만들고 최단 경로를 계산하는 방식이다.",
   "keyPoints": [
    "OSI 7계층(아래부터): 물리, 데이터 링크, 네트워크, 전송, 세션, 표현, 응용.",
    "데이터 링크는 프레임·MAC 주소, 네트워크는 IP 주소·라우팅, 전송은 종단 간 신뢰성(TCP·UDP), 표현은 코드 변환·암호화·압축을 맡는다.",
    "ARP는 IP→MAC, RARP는 MAC→IP, ICMP는 오류 보고·ping, IGMP는 멀티캐스트 그룹 관리.",
    "RIP: 거리 벡터·벨만-포드·홉 수·최대 15홉·소규모 / OSPF: 링크 상태·다익스트라·영역(Area)·대규모.",
    "IGP(AS 내부)는 RIP·OSPF, EGP(AS 사이)는 BGP이다.",
    "장비: 리피터·허브(물리), 브리지·스위치(데이터 링크), 라우터(네트워크), 게이트웨이(프로토콜 변환)."
   ],
   "sources": [
    {
     "title": "위키백과 - OSI 모형",
     "url": "https://ko.wikipedia.org/wiki/OSI_모형"
    },
    {
     "title": "RFC 2453 - RIP Version 2",
     "url": "https://www.rfc-editor.org/rfc/rfc2453"
    },
    {
     "title": "RFC 2328 - OSPF Version 2",
     "url": "https://www.rfc-editor.org/rfc/rfc2328"
    }
   ]
  },
  {
   "id": "gp3-u04-c04",
   "summary": "IP 주소와 서브넷 마스크(또는 CIDR 표기)로 네트워크 주소·브로드캐스트 주소·사용 가능한 호스트 수를 구하고, 네트워크를 같은 크기로 나눈 뒤 n번째 서브넷을 찾는 계산 문제가 실기에 나온다. IPv6의 특징과 NAT 같은 용어도 함께 출제된다.",
   "body": "## IPv4 주소와 클래스\nIPv4 주소는 **32비트**이며 8비트(옥텟)씩 4부분으로 나눠 10진수와 점으로 쓴다(예: 192.168.10.5). 주소는 네트워크를 구별하는 **네트워크 부분**과 그 안의 장치를 구별하는 **호스트 부분**으로 나뉜다.\n\n| 클래스 | 첫 옥텟 범위 | 기본 서브넷 마스크 | 용도 |\n|---|---|---|---|\n| A | 0~127 | 255.0.0.0 (/8) | 대규모 네트워크 |\n| B | 128~191 | 255.255.0.0 (/16) | 중규모 네트워크 |\n| C | 192~223 | 255.255.255.0 (/24) | 소규모 네트워크 |\n| D | 224~239 | 없음 | 멀티캐스트 |\n| E | 240~255 | 없음 | 실험·예약 |\n\n- 사설 IP 주소(RFC 1918): 10.0.0.0/8, 172.16.0.0/12(172.16~172.31), 192.168.0.0/16\n- 127.0.0.1은 자기 자신을 가리키는 루프백 주소이다.\n\n## 서브넷 마스크와 CIDR\n- **서브넷 마스크(Subnet Mask)**: 네트워크 부분을 1, 호스트 부분을 0으로 표시한 32비트 값. IP 주소와 비트 AND 하면 네트워크 주소가 나온다.\n- **CIDR(Classless Inter-Domain Routing)**: 클래스 대신 마스크의 1 개수를 /24처럼 주소 뒤에 붙여 쓰는 방식.\n- 호스트 부분이 모두 0이면 **네트워크 주소**, 모두 1이면 **브로드캐스트 주소**이므로 장치에 줄 수 없다.\n- 사용 가능한 호스트 수 = 2^(호스트 비트 수) − 2\n\n| 프리픽스 | 서브넷 마스크 | 블록 크기 | 사용 가능 호스트 |\n|---|---|---|---|\n| /24 | 255.255.255.0 | 256 | 254 |\n| /25 | 255.255.255.128 | 128 | 126 |\n| /26 | 255.255.255.192 | 64 | 62 |\n| /27 | 255.255.255.224 | 32 | 30 |\n| /28 | 255.255.255.240 | 16 | 14 |\n| /29 | 255.255.255.248 | 8 | 6 |\n| /30 | 255.255.255.252 | 4 | 2 |\n\n## 계산 순서 (블록 크기 이용)\n1. 마스크에서 255가 아닌 옥텟 값을 찾는다. 블록 크기 = 256 − 그 값\n2. 네트워크 주소: 그 옥텟의 IP 값을 블록 크기의 배수로 내린다.\n3. 브로드캐스트 주소 = 네트워크 주소 + 블록 크기 − 1\n4. 사용 가능한 호스트 = 네트워크 주소 + 1 ~ 브로드캐스트 주소 − 1\n\n예: 10.20.30.200/28\n- /28 → 255.255.255.240, 블록 크기 256 − 240 = 16\n- 200 ÷ 16 = 12 나머지 8 → 12 × 16 = 192 → 네트워크 주소 10.20.30.192\n- 브로드캐스트 주소 192 + 16 − 1 = 207 → 10.20.30.207\n- 사용 가능 호스트 10.20.30.193 ~ 10.20.30.206 (14개)\n\n```fig 10.20.30.200/28을 비트로 본 모습: 앞 28비트가 네트워크 부분이고, 호스트 4비트를 모두 0·1로 채우면 네트워크·브로드캐스트 주소가 된다\n<svg viewBox=\"0 0 400 256\">\n  <text class=\"t-l t-mono t-b\" x=\"8\" y=\"12\">10.20.30.200/28</text>\n  <rect class=\"f-blue\" x=\"22\" y=\"28\" width=\"60\" height=\"28\"/>\n  <text class=\"t-mono\" x=\"52\" y=\"42\">10</text>\n  <rect class=\"f-blue\" x=\"82\" y=\"28\" width=\"60\" height=\"28\"/>\n  <text class=\"t-mono\" x=\"112\" y=\"42\">20</text>\n  <rect class=\"f-blue\" x=\"142\" y=\"28\" width=\"60\" height=\"28\"/>\n  <text class=\"t-mono\" x=\"172\" y=\"42\">30</text>\n  <rect class=\"f-blue\" x=\"202\" y=\"28\" width=\"22\" height=\"28\"/>\n  <text class=\"t-mono\" x=\"213\" y=\"42\">1</text>\n  <rect class=\"f-blue\" x=\"224\" y=\"28\" width=\"22\" height=\"28\"/>\n  <text class=\"t-mono\" x=\"235\" y=\"42\">1</text>\n  <rect class=\"f-blue\" x=\"246\" y=\"28\" width=\"22\" height=\"28\"/>\n  <text class=\"t-mono\" x=\"257\" y=\"42\">0</text>\n  <rect class=\"f-blue\" x=\"268\" y=\"28\" width=\"22\" height=\"28\"/>\n  <text class=\"t-mono\" x=\"279\" y=\"42\">0</text>\n  <rect class=\"f-mark\" x=\"290\" y=\"28\" width=\"22\" height=\"28\"/>\n  <text class=\"t-mono\" x=\"301\" y=\"42\">1</text>\n  <rect class=\"f-mark\" x=\"312\" y=\"28\" width=\"22\" height=\"28\"/>\n  <text class=\"t-mono\" x=\"323\" y=\"42\">0</text>\n  <rect class=\"f-mark\" x=\"334\" y=\"28\" width=\"22\" height=\"28\"/>\n  <text class=\"t-mono\" x=\"345\" y=\"42\">0</text>\n  <rect class=\"f-mark\" x=\"356\" y=\"28\" width=\"22\" height=\"28\"/>\n  <text class=\"t-mono\" x=\"367\" y=\"42\">0</text>\n  <path d=\"M24 62 V68 H288 V62\"/>\n  <text class=\"t-sm\" x=\"156\" y=\"82\">네트워크 부분 28비트</text>\n  <path d=\"M292 62 V68 H376 V62\"/>\n  <text class=\"t-sm\" x=\"334\" y=\"82\">호스트 4비트</text>\n  <text class=\"t-sm t-pencil\" x=\"290\" y=\"11\">넷째 옥텟 200</text>\n  <path class=\"s-pencil\" d=\"M204 25 V20 H376 V25\"/>\n  <text class=\"t-l t-sm\" x=\"8\" y=\"120\">IP 주소</text>\n  <text class=\"t-r t-mono t-sm\" x=\"196\" y=\"120\">10.20.30.200</text>\n  <text class=\"t-mono t-sm\" x=\"213\" y=\"120\">1</text>\n  <text class=\"t-mono t-sm\" x=\"235\" y=\"120\">1</text>\n  <text class=\"t-mono t-sm\" x=\"257\" y=\"120\">0</text>\n  <text class=\"t-mono t-sm\" x=\"279\" y=\"120\">0</text>\n  <text class=\"t-mono t-sm\" x=\"301\" y=\"120\">1</text>\n  <text class=\"t-mono t-sm\" x=\"323\" y=\"120\">0</text>\n  <text class=\"t-mono t-sm\" x=\"345\" y=\"120\">0</text>\n  <text class=\"t-mono t-sm\" x=\"367\" y=\"120\">0</text>\n  <text class=\"t-l t-sm\" x=\"8\" y=\"142\">마스크 /28</text>\n  <text class=\"t-r t-mono t-sm\" x=\"196\" y=\"142\">255.255.255.240</text>\n  <text class=\"t-mono t-sm\" x=\"213\" y=\"142\">1</text>\n  <text class=\"t-mono t-sm\" x=\"235\" y=\"142\">1</text>\n  <text class=\"t-mono t-sm\" x=\"257\" y=\"142\">1</text>\n  <text class=\"t-mono t-sm\" x=\"279\" y=\"142\">1</text>\n  <text class=\"t-mono t-sm\" x=\"301\" y=\"142\">0</text>\n  <text class=\"t-mono t-sm\" x=\"323\" y=\"142\">0</text>\n  <text class=\"t-mono t-sm\" x=\"345\" y=\"142\">0</text>\n  <text class=\"t-mono t-sm\" x=\"367\" y=\"142\">0</text>\n  <line class=\"s-pencil\" x1=\"8\" y1=\"160\" x2=\"392\" y2=\"160\"/>\n  <text class=\"t-l t-sm t-b\" x=\"8\" y=\"172\">네트워크 주소</text>\n  <text class=\"t-r t-mono t-sm\" x=\"196\" y=\"172\">10.20.30.192</text>\n  <text class=\"t-mono t-sm\" x=\"213\" y=\"172\">1</text>\n  <text class=\"t-mono t-sm\" x=\"235\" y=\"172\">1</text>\n  <text class=\"t-mono t-sm\" x=\"257\" y=\"172\">0</text>\n  <text class=\"t-mono t-sm\" x=\"279\" y=\"172\">0</text>\n  <text class=\"t-mono t-sm t-blue t-b\" x=\"301\" y=\"172\">0</text>\n  <text class=\"t-mono t-sm t-blue t-b\" x=\"323\" y=\"172\">0</text>\n  <text class=\"t-mono t-sm t-blue t-b\" x=\"345\" y=\"172\">0</text>\n  <text class=\"t-mono t-sm t-blue t-b\" x=\"367\" y=\"172\">0</text>\n  <text class=\"t-l t-sm t-b\" x=\"8\" y=\"194\">브로드캐스트</text>\n  <text class=\"t-r t-mono t-sm\" x=\"196\" y=\"194\">10.20.30.207</text>\n  <text class=\"t-mono t-sm\" x=\"213\" y=\"194\">1</text>\n  <text class=\"t-mono t-sm\" x=\"235\" y=\"194\">1</text>\n  <text class=\"t-mono t-sm\" x=\"257\" y=\"194\">0</text>\n  <text class=\"t-mono t-sm\" x=\"279\" y=\"194\">0</text>\n  <text class=\"t-mono t-sm t-blue t-b\" x=\"301\" y=\"194\">1</text>\n  <text class=\"t-mono t-sm t-blue t-b\" x=\"323\" y=\"194\">1</text>\n  <text class=\"t-mono t-sm t-blue t-b\" x=\"345\" y=\"194\">1</text>\n  <text class=\"t-mono t-sm t-blue t-b\" x=\"367\" y=\"194\">1</text>\n  <line class=\"s-pencil dash\" x1=\"290\" y1=\"102\" x2=\"290\" y2=\"206\"/>\n  <text class=\"t-l t-sm t-pencil\" x=\"8\" y=\"220\">호스트 비트 모두 0 → 네트워크 주소, 모두 1 → 브로드캐스트</text>\n  <text class=\"t-l t-sm\" x=\"8\" y=\"242\">사용 가능 호스트 10.20.30.193 ~ 10.20.30.206 (14개)</text>\n</svg>\n```\n\n```sim subnet\n{\"ip\": [10, 20, 30, 200], \"p\": 28}\n```\n\n## 서브넷 나누기\n- 같은 크기로 나누는 방식을 FLSM(Fixed Length Subnet Mask), 크기를 다르게 나누는 방식을 VLSM(Variable Length Subnet Mask)이라 한다.\n- 서브넷 n개가 필요하면 호스트 부분에서 2^k ≥ n인 k비트를 빌린다. 서브넷마다 호스트 h개가 필요하면 2^m − 2 ≥ h인 m비트를 호스트 부분으로 남긴다.\n\n예: 192.168.1.0/24를 같은 크기의 서브넷 8개로 나누면 3비트(2^3 = 8)를 빌려 /27(255.255.255.224), 블록 크기 32가 된다. 첫 번째 서브넷은 192.168.1.0부터 센다.\n\n| 순서 | 네트워크 주소 | 사용 가능 호스트 | 브로드캐스트 |\n|---|---|---|---|\n| 1 | 192.168.1.0 | .1 ~ .30 | 192.168.1.31 |\n| 2 | 192.168.1.32 | .33 ~ .62 | 192.168.1.63 |\n| 3 | 192.168.1.64 | .65 ~ .94 | 192.168.1.95 |\n| 8 | 192.168.1.224 | .225 ~ .254 | 192.168.1.255 |\n\n> 서브넷 번호를 셀 때는 빌린 비트가 모두 0인 첫 서브넷을 포함해 x.x.x.0부터 센다. 문제에 다른 조건이 있으면 그것을 따른다.\n\n## IPv6\n- 주소 길이 **128비트**. 16비트씩 8부분으로 나눠 16진수로 쓰고 콜론(:)으로 구분한다.\n- 각 부분 앞쪽의 0은 생략할 수 있고, 0으로만 된 부분이 연속되면 ::로 줄이되 한 주소에 **한 번만** 쓴다. 예: 2001:0db8:0000:0000:0000:0000:0000:0001 → 2001:db8::1\n- 주소 유형: **유니캐스트**(1:1), **멀티캐스트**(1:그룹), **애니캐스트**(그룹 중 가장 가까운 하나). **브로드캐스트는 없다.**\n- 기본 헤더는 40바이트 고정 길이이고 추가 기능은 확장 헤더로 붙인다. 주소 자동 구성을 지원한다.\n- IPv4/IPv6 전환 기술: 듀얼 스택(Dual Stack, 두 프로토콜을 모두 탑재), 터널링(Tunneling, IPv6 패킷을 IPv4로 감싸 통과), 헤더 변환(Header Translation).\n\n## NAT (Network Address Translation)\n사설 IP 주소와 공인 IP 주소를 서로 변환해 주는 기술이다. 내부의 여러 장치가 적은 수의 공인 주소로 인터넷을 쓸 수 있어 공인 주소가 절약되고, 내부 주소가 외부에 드러나지 않는다.\n- Basic NAT: 사설 주소 하나를 공인 주소 하나에 1:1로 대응시킨다. 대응을 고정하면 정적 NAT, 공인 주소 풀에서 그때그때 배정하면 동적 NAT라 한다.\n- NAPT(PAT): 여러 사설 주소를 하나의 공인 주소로 바꾸고 TCP/UDP 포트 번호로 구분한다.\n\n## 약술 대비 한 줄 정의\n- 서브넷 마스크: IP 주소에서 네트워크 부분과 호스트 부분을 구분하기 위해 네트워크 부분을 1, 호스트 부분을 0으로 표시한 32비트 값이다.\n- 서브네팅: 하나의 네트워크를 호스트 비트를 빌려 여러 개의 작은 네트워크로 나누는 것이다.\n- NAT: 사설 IP 주소를 공인 IP 주소로(또는 그 반대로) 변환해 주는 기술이다.\n- 애니캐스트: 같은 주소를 가진 그룹 중 가장 가까운 하나의 노드에 전달하는 IPv6 주소 방식이다.",
   "keyPoints": [
    "IPv4는 32비트, 클래스 첫 옥텟 범위는 A 0~127, B 128~191, C 192~223, D 224~239(멀티캐스트), E 240~255.",
    "사용 가능 호스트 수 = 2^(호스트 비트) − 2. 호스트 비트가 모두 0이면 네트워크 주소, 모두 1이면 브로드캐스트 주소다.",
    "블록 크기 = 256 − 마스크 옥텟 값, 네트워크 주소는 블록 크기의 배수, 브로드캐스트 = 네트워크 주소 + 블록 크기 − 1.",
    "/26 = 255.255.255.192(62개), /27 = 255.255.255.224(30개), /28 = 255.255.255.240(14개).",
    "IPv6는 128비트, 16비트×8 부분 16진수 표기, 유니캐스트·멀티캐스트·애니캐스트를 쓰며 브로드캐스트가 없다.",
    "NAT는 사설 IP와 공인 IP를 변환하며, NAPT(PAT)는 포트 번호로 구분해 여러 사설 주소가 공인 주소 하나를 공유한다."
   ],
   "sources": [
    {
     "title": "RFC 1918 - Address Allocation for Private Internets",
     "url": "https://www.rfc-editor.org/rfc/rfc1918"
    },
    {
     "title": "RFC 4291 - IP Version 6 Addressing Architecture",
     "url": "https://www.rfc-editor.org/rfc/rfc4291"
    },
    {
     "title": "RFC 3022 - Traditional IP Network Address Translator (Traditional NAT)",
     "url": "https://www.rfc-editor.org/rfc/rfc3022"
    }
   ]
  },
  {
   "id": "gp3-u04-c05",
   "summary": "UNIX/Linux 파일 권한을 8진수로 바꾸어 chmod 명령을 쓰거나 ls -l 결과를 읽는 문제, 그리고 클라우드(IaaS·PaaS·SaaS)·하이퍼바이저·애드혹 네트워크처럼 설명을 읽고 신기술 용어를 쓰는 문제가 실기에 나온다. 실기 출제기준에 신기술 항목은 따로 없지만 기출에서 단답으로 출제된 주제다.",
   "body": "## 파일 권한 읽기\n`ls -l`로 파일 목록을 보면 맨 앞에 권한 문자열이 나온다.\n\n```\n-rwxr-x--x  1  kim  staff  1024  Mar  2 10:15  run.sh\n```\n\n- 첫 글자는 파일 종류: `-` 일반 파일, `d` 디렉터리, `l` 심볼릭 링크\n- 다음 9글자는 3글자씩 **소유자(u) · 그룹(g) · 기타 사용자(o)** 의 권한이다.\n- 읽기 r = 4, 쓰기 w = 2, 실행 x = 1을 더해 한 자리 8진수로 만든다. 권한이 없으면 `-`(0)이다.\n\n| 문자 | rwx | rw- | r-x | r-- | -wx | --x | --- |\n|---|---|---|---|---|---|---|---|\n| 값 | 7 | 6 | 5 | 4 | 3 | 1 | 0 |\n\n위 run.sh는 rwx(7) r-x(5) --x(1)이므로 751이다.\n\n## chmod·chown·umask\n| 명령 | 기능 | 예 |\n|---|---|---|\n| chmod | 파일 접근 권한 변경 | `chmod 751 run.sh` (8진수), `chmod u+x run.sh`(소유자에 실행 추가), `chmod go-w run.sh`(그룹·기타의 쓰기 제거) |\n| chown | 파일 소유자(와 그룹) 변경 | `chown kim a.txt`, `chown kim:staff a.txt` |\n| chgrp | 파일 그룹 변경 | `chgrp staff a.txt` |\n| umask | 새로 만드는 파일·디렉터리에서 뺄 권한 지정 | `umask 022` |\n\n기호 방식에서 u는 소유자, g는 그룹, o는 기타, a는 모두를 뜻하고, +는 추가, -는 제거, =는 지정이다.\n\numask는 새로 만드는 파일·디렉터리 권한에서 해당 비트를 끈다. 일반적인 프로그램은 파일을 666, 디렉터리를 777로 만들려고 하므로 umask가 022이면 파일은 644(rw-r--r--), 디렉터리는 755(rwxr-xr-x)가 된다.\n\n그 밖의 기본 명령: ls(목록), cd(이동), pwd(현재 경로), cat(내용 출력), cp(복사), mv(이동·이름 변경), rm(삭제), mkdir(디렉터리 생성), ps(프로세스 상태), kill(프로세스에 시그널 전송), grep(패턴 검색), find(파일 찾기).\n\n## 클라우드 서비스 모델\n| 모델 | 영문 | 제공하는 것 | 사용자가 관리하는 것 |\n|---|---|---|---|\n| IaaS | Infrastructure as a Service | 서버·스토리지·네트워크 같은 인프라 자원 | 운영체제, 스토리지, 배포한 애플리케이션 |\n| PaaS | Platform as a Service | 애플리케이션을 개발·배포·실행할 플랫폼 | 자신이 배포한 애플리케이션 |\n| SaaS | Software as a Service | 완성된 애플리케이션 (예: 웹 메일) | 일부 사용자 설정만 |\n\nIaaS → PaaS → SaaS로 갈수록 제공자가 관리하는 범위가 넓어진다. 배포 형태는 사설(Private), 공용(Public), 커뮤니티(Community), 하이브리드(Hybrid) 클라우드가 있다.\n\n## 가상화와 컨테이너\n- **하이퍼바이저(Hypervisor, VMM)**: 하나의 물리 서버에서 여러 가상 머신(VM)을 만들고 실행하는 소프트웨어. Type 1(네이티브·베어메탈)은 하드웨어 위에서 직접, Type 2(호스티드)는 호스트 운영체제 위에서 동작한다.\n- **컨테이너(Container)**: 애플리케이션과 실행에 필요한 파일을 묶어 격리된 프로세스로 실행한다. 호스트 OS의 커널을 공유하므로 VM보다 가볍고 빨리 시작된다.\n- **도커(Docker)**: 대표적인 컨테이너 플랫폼. Dockerfile로 이미지를 만들고, 이미지를 실행한 것이 컨테이너다.\n- **쿠버네티스(Kubernetes)**: 컨테이너의 배포·확장·관리를 자동화하는 오픈소스 오케스트레이션 플랫폼.\n\n## 설명형 신기술 용어\n| 용어 | 핵심 설명 |\n|---|---|\n| 애드혹 네트워크(Ad-hoc Network) | 기지국이나 AP 같은 고정 기반 시설 없이 이동 노드끼리 스스로 구성하는 무선 네트워크. 각 노드가 라우터처럼 데이터를 중계하고 토폴로지가 계속 바뀐다. 군사 작전·재난 현장에 쓴다 |\n| 메시 네트워크(Mesh Network) | 노드를 그물처럼 연결해 여러 홉으로 중계하며, 한 노드가 고장 나도 다른 경로로 우회한다. 대규모 디바이스 연결에 유리하다 |\n| SDN(Software Defined Networking) | 네트워크 장비의 제어 평면과 데이터 평면을 분리하고 중앙 컨트롤러가 소프트웨어로 네트워크를 제어한다(OpenFlow) |\n| NFV(Network Functions Virtualization) | 방화벽·라우터 같은 네트워크 기능을 전용 장비 대신 범용 서버의 소프트웨어로 실행한다 |\n| IoT / M2M | 사물에 센서·통신 기능을 넣어 인터넷으로 연결 / 기기와 기기가 사람 개입 없이 통신 |\n| MQTT | 브로커를 거치는 발행/구독(publish/subscribe) 방식의 경량 IoT 메시지 프로토콜 |\n| 디지털 트윈(Digital Twin) | 실제 사물·시스템을 가상 공간에 똑같이 만들고 실제 데이터로 동기화해 모니터링·시뮬레이션에 쓴다 |\n| 매시업(Mashup) | 여러 출처의 콘텐츠·공개 API를 조합해 새로운 웹 서비스를 만든다 |\n| 블록체인(Blockchain) | 이전 블록의 해시값을 담은 블록을 연결한 P2P 분산 원장으로 위변조가 어렵다 |\n| 엣지 컴퓨팅(Edge Computing) | 데이터를 중앙 데이터센터로 보내지 않고 발생지 가까이에서 처리해 지연과 대역폭을 줄인다 |\n\n## 약술 대비 한 줄 정의\n- chmod: UNIX/Linux에서 파일이나 디렉터리의 접근 권한을 변경하는 명령어이다.\n- 애드혹 네트워크: 기반 시설 없이 이동 노드들이 자율적으로 구성하는 무선 네트워크로, 각 노드가 라우터 역할을 한다.\n- 하이퍼바이저: 하나의 물리 시스템에서 여러 가상 머신을 생성·실행할 수 있게 하는 가상화 소프트웨어이다.\n- PaaS: 애플리케이션 개발·실행에 필요한 플랫폼을 서비스로 제공하는 클라우드 모델이다.\n\n> 암기: r=4, w=2, x=1, 순서는 소유자·그룹·기타. IaaS는 OS부터 내가, PaaS는 앱만 내가, SaaS는 쓰기만.",
   "keyPoints": [
    "권한 문자열은 소유자·그룹·기타 순서로 3글자씩이며 r=4, w=2, x=1을 더해 8진수로 쓴다 (rwxr-x--x = 751).",
    "chmod는 권한 변경, chown은 소유자 변경, chgrp는 그룹 변경 명령이다.",
    "umask 022이면 새 파일은 644, 새 디렉터리는 755가 된다.",
    "IaaS는 인프라, PaaS는 개발·실행 플랫폼, SaaS는 완성된 소프트웨어를 서비스로 제공한다.",
    "하이퍼바이저는 하나의 물리 서버에서 여러 VM을 실행하는 소프트웨어이고, 컨테이너는 호스트 OS 커널을 공유해 가볍다.",
    "애드혹 네트워크는 기지국·AP 없이 이동 노드끼리 구성하며 각 노드가 중계(라우터) 역할을 한다."
   ],
   "sources": [
    {
     "title": "Linux man-pages - chmod(1)",
     "url": "https://man7.org/linux/man-pages/man1/chmod.1.html"
    },
    {
     "title": "Linux man-pages - umask(2)",
     "url": "https://man7.org/linux/man-pages/man2/umask.2.html"
    },
    {
     "title": "NIST SP 800-145 The NIST Definition of Cloud Computing",
     "url": "https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-145.pdf"
    }
   ]
  },
  {
   "id": "gp3-u05-c01",
   "summary": "SYN 플러딩·스머핑·랜드 어택·죽음의 핑 같은 서비스 거부 공격, 스니핑·스푸핑·세션 하이재킹, 랜섬웨어·APT·제로데이·사회공학, 그리고 SQL 삽입·XSS·CSRF 같은 보안약점을 설명에서 찾아 이름을 쓰는 문제가 실기에 매회 나온다. 공격마다 구별되는 핵심 단어를 잡아 둔다.",
   "body": "## 서비스 거부(DoS) 공격\n**DoS(Denial of Service)**는 시스템·네트워크의 자원을 고갈시켜 정상 사용자가 서비스를 쓰지 못하게 하는 공격으로, 보안 3요소 중 **가용성**을 해친다. **DDoS(Distributed DoS)**는 악성코드에 감염된 다수의 좀비 PC(봇넷)를 동원해 한 대상을 동시에 공격하는 것이다.\n\n| 공격 | 핵심 원리 | 대응 |\n|---|---|---|\n| SYN 플러딩(SYN Flooding) | TCP 3-way handshake에서 위조한 출발지로 SYN만 대량으로 보내고 마지막 ACK를 보내지 않아, 서버의 반열림(half-open) 연결 대기열을 가득 채운다 | SYN 쿠키, 대기열 확대, 대기 시간 단축 |\n| 스머핑(Smurfing, Smurf Attack) | 출발지 IP를 **공격 대상 IP로 위조**한 ICMP Echo Request를 네트워크의 **브로드캐스트 주소**로 보내, 모든 호스트의 응답이 대상에게 몰리게 한다 | 라우터에서 브로드캐스트 주소로 가는 패킷 차단 |\n| 랜드 어택(Land Attack) | **출발지 IP와 목적지 IP를 같게**(대상의 IP로) 위조한 패킷을 보내, 대상이 자기 자신에게 계속 응답하게 만든다 | 출발지와 목적지가 같은 패킷 차단 |\n| 죽음의 핑(Ping of Death) | ICMP 패킷을 IP 최대 크기(65,535바이트)보다 크게 보내, 조각을 재조립하는 과정에서 시스템이 멈추게 한다 | 재조립 시 크기 검사(패치) |\n| 티어드롭(TearDrop) | IP 조각의 오프셋(fragment offset) 값을 겹치거나 어긋나게 조작해 재조립을 방해한다 | 운영체제 패치 |\n\nDDoS 공격 도구로 Trin00, TFN, Stacheldraht가 있다.\n\n## 네트워크 침해 공격\n| 공격 | 영문 | 핵심 |\n|---|---|---|\n| 스니핑 | Sniffing | 네트워크를 지나는 패킷을 몰래 엿보는 **수동적** 도청 공격. 랜카드를 무차별 모드(promiscuous mode)로 둔다. 대응은 암호화 통신 |\n| 스푸핑 | Spoofing | IP·ARP·DNS 등을 위조해 다른 대상으로 **위장**한다. ARP 스푸핑은 공격자의 MAC 주소를 게이트웨이 등의 IP에 대응시켜 트래픽을 가로챈다 |\n| 세션 하이재킹 | Session Hijacking | 인증을 마친 정상 사용자의 **세션**(세션 ID, 쿠키, TCP 연결)을 가로채 그 사용자처럼 접근한다 |\n\n## 악성코드·표적형 공격·사회공학\n| 용어 | 영문 | 핵심 |\n|---|---|---|\n| 랜섬웨어 | Ransomware | 파일을 암호화해 쓸 수 없게 만든 뒤 복구 대가(몸값)를 요구한다 |\n| 지능형 지속 위협 | APT(Advanced Persistent Threat) | 특정 조직을 목표로 오랜 기간 은밀하게 침투·잠복하며 정보를 빼낸다. 스피어 피싱으로 첫 발판을 마련하는 경우가 많다 |\n| 제로데이 공격 | Zero-Day Attack | 취약점이 알려지지 않았거나 보안 패치가 나오기 **전에** 그 취약점을 악용한다 |\n| 사회공학 | Social Engineering | 기술이 아니라 사람의 심리와 신뢰를 이용해 비밀 정보를 얻는다 (예: 관리자를 사칭한 전화) |\n| 피싱 / 스미싱 / 파밍 | Phishing / Smishing / Pharming | 사칭 메일로 가짜 사이트 유도 / 문자 메시지(SMS) 이용 / hosts 파일·DNS 조작으로 올바른 주소를 입력해도 가짜 사이트로 접속 |\n| 워터링 홀 | Watering Hole | 대상 집단이 자주 방문하는 웹사이트를 미리 감염시켜 둔다 |\n| 웜 / 트로이 목마 | Worm / Trojan Horse | 스스로 복제해 네트워크로 퍼짐 / 정상 프로그램으로 위장하며 스스로 복제하지 않음 |\n| 루트킷 / 백도어 / 키로거 | Rootkit / Backdoor / Key Logger | 침입 흔적을 숨기는 도구 모음 / 정상 인증을 우회하는 뒷문 / 키 입력을 몰래 기록 |\n\n## 시큐어 코딩 보안약점\nKISA 「소프트웨어 개발보안 가이드」(2021)는 구현 단계 보안약점을 7가지 유형으로 나눈다: **입력데이터 검증 및 표현, 보안기능, 시간 및 상태, 에러처리, 코드오류, 캡슐화, API 오용**. 실기에서 가장 자주 나오는 것은 입력데이터 검증 및 표현 유형의 세 가지다.\n\n| 약점 | 영문 | 원리 | 대책 |\n|---|---|---|---|\n| SQL 삽입 | SQL Injection | 입력값을 검증하지 않고 SQL 문을 동적으로 만들 때, 공격자가 입력란에 SQL 문을 끼워 넣어 DB를 열람·조작한다 | PreparedStatement로 입력값 바인딩, 특수문자 필터링 |\n| 크로스사이트 스크립트 | XSS(Cross-Site Scripting) | 검증되지 않은 입력이 웹페이지에 포함되어, 그 페이지를 **열람한 사용자의 브라우저에서** 악성 스크립트가 실행된다. Stored·Reflected·DOM 기반 유형이 있다 | 출력 시 `< > & \"` 등을 `&lt; &gt; &amp; &quot;`로 HTML 인코딩 |\n| 크로스사이트 요청 위조 | CSRF(Cross-Site Request Forgery) | 사용자가 모르는 사이에, 로그인한 사용자의 권한으로 사용자의 의도와 무관한 요청(수정·삭제·등록)이 **서버에** 전달되게 한다 | CSRF 토큰, POST 방식, 중요 기능 재인증 |\n\n예: `SELECT * FROM users WHERE id = '` + 입력 + `'` 형태로 SQL을 만들면, 입력에 `' OR '1'='1`을 넣어 조건을 항상 참으로 만들 수 있다.\n\n> 구별: XSS는 \"사용자 브라우저에서 스크립트 실행\", CSRF는 \"사용자 권한으로 위조 요청을 서버에 전송\".\n\n## 약술 대비 한 줄 정의\n- SQL 삽입: 입력값에 SQL 문을 삽입해 데이터베이스를 비정상적으로 조회·조작하는 공격이다.\n- XSS: 웹페이지에 악성 스크립트를 삽입해 열람한 사용자의 브라우저에서 실행되게 하는 공격이다.\n- CSRF: 사용자의 의도와 무관하게 공격자가 의도한 요청을 인증된 사용자의 권한으로 서버에 보내게 하는 공격이다.\n- APT: 특정 대상을 목표로 지능적인 방법으로 장기간 지속적으로 공격하는 것이다.\n- 제로데이 공격: 보안 취약점이 발견되었으나 패치가 나오기 전에 그 취약점을 악용하는 공격이다.\n- 세션 하이재킹: 인증된 사용자의 세션을 가로채 그 사용자로 위장해 접근하는 공격이다.",
   "keyPoints": [
    "SYN 플러딩: SYN만 보내고 ACK를 보내지 않아 반열림 연결 대기열을 채운다 (대응: SYN 쿠키).",
    "스머핑: 출발지를 피해자 IP로 위조한 ICMP Echo Request를 브로드캐스트 주소로 보낸다. 랜드 어택: 출발지 IP = 목적지 IP.",
    "죽음의 핑은 65,535바이트를 넘는 ICMP 패킷, 티어드롭은 IP 조각 오프셋 조작이다.",
    "스니핑은 엿듣기(수동), 스푸핑은 위장, 세션 하이재킹은 인증된 세션을 가로채기다.",
    "APT는 특정 조직을 노린 장기·지속 공격, 제로데이는 패치 전 취약점 악용, 사회공학은 사람의 심리를 이용한다.",
    "SQL 삽입은 바인딩, XSS는 HTML 인코딩, CSRF는 CSRF 토큰으로 막는다. 구현 단계 보안약점 7유형은 입력데이터 검증 및 표현·보안기능·시간 및 상태·에러처리·코드오류·캡슐화·API 오용이다."
   ],
   "sources": [
    {
     "title": "KISA·행정안전부 - 소프트웨어 개발보안 가이드(2021.12)",
     "url": "https://www.kisa.or.kr/2060204/form?postSeq=5"
    },
    {
     "title": "Wikipedia - Denial-of-service attack",
     "url": "https://en.wikipedia.org/wiki/Denial-of-service_attack"
    },
    {
     "title": "Wikipedia - Smurf attack",
     "url": "https://en.wikipedia.org/wiki/Smurf_attack"
    }
   ]
  },
  {
   "id": "gp3-u05-c02",
   "summary": "설명(개발 기관·연도, 블록 크기, 키 길이, 안전성의 근거)을 읽고 AES·DES·SEED·ARIA·RSA·ECC 같은 암호 알고리즘 이름을 쓰거나, 대칭키와 공개키 알고리즘을 분류하고 필요한 키 개수를 계산하는 문제가 실기에 나온다. 해시·솔트·전자서명 용어도 함께 출제된다.",
   "body": "## 대칭키 암호와 공개키 암호\n| 구분 | 대칭키(비밀키) 암호 | 공개키(비대칭키) 암호 |\n|---|---|---|\n| 키 | 암호화 키 = 복호화 키 | 암호화 키 ≠ 복호화 키 (공개키·개인키 한 쌍) |\n| 속도 | 빠르다. 대용량 데이터 암호화에 적합 | 느리다 |\n| n명이 1:1 통신할 때 키 개수 | n(n−1)/2 | 2n |\n| 약점 | 키를 안전하게 나눠 갖기 어렵다(키 분배 문제) | 연산 부담이 크다 |\n| 알고리즘 | DES, 3DES, AES, SEED, ARIA, IDEA, RC4 | RSA, ECC, ElGamal (키 교환: 디피-헬만) |\n\n예: 10명이면 대칭키 10×9/2 = 45개, 공개키 2×10 = 20개.\n\n> 대칭키 암호를 '개인키 암호'라고 부르는 교재도 있다. 공개키 암호의 '개인키(private key)'와 헷갈리지 않게 문맥을 본다.\n\n## 블록 암호와 스트림 암호\n- 블록 암호(Block Cipher): 정해진 길이의 블록(64비트, 128비트 등) 단위로 여러 라운드의 치환·전치를 반복한다. DES, AES, SEED, ARIA, IDEA\n- 스트림 암호(Stream Cipher): 키로 만든 키스트림을 평문과 비트·바이트 단위로 XOR한다. RC4, LFSR 기반 암호\n\n## 주요 대칭키 블록 암호\n| 알고리즘 | 개발·표준 | 블록 | 키 길이 | 구조 |\n|---|---|---|---|---|\n| DES | 1977년 미국 표준(FIPS 46), IBM 설계 | 64비트 | 56비트 (64비트 중 8비트는 패리티), 16라운드 | Feistel |\n| 3DES | DES를 세 번 적용해 짧은 키를 보완 | 64비트 | 112 또는 168비트 | Feistel |\n| AES | 2001년 미국 NIST 표준(FIPS 197), 원래 이름 Rijndael | 128비트 | 128·192·256비트 (라운드 10·12·14) | SPN |\n| SEED | 1999년 한국인터넷진흥원(KISA) 등 국내 개발 | 128비트 | 128비트 (256비트 키의 SEED 256도 있음) | Feistel |\n| ARIA | 2003년 국내 연구진 개발, 2004년 국가 표준(KS X 1213) | 128비트 | 128·192·256비트 | SPN |\n| IDEA | 1991년 스위스 라이(Lai)·매시(Massey) | 64비트 | 128비트 | 라이-매시 구조 (PGP에 사용) |\n\n- 블록 64비트: DES, 3DES, IDEA / 블록 128비트: AES, SEED, ARIA\n- 국산 알고리즘: SEED, ARIA\n- RC4는 리베스트가 설계한 바이트 단위 스트림 암호로, 취약점 때문에 현재 TLS에서 사용이 금지되었다.\n\n## 공개키 암호\n| 알고리즘 | 안전성의 근거 | 특징 |\n|---|---|---|\n| RSA | 큰 두 소수의 곱을 **소인수분해**하기 어려움 | 1977년 MIT의 리베스트(Rivest)·샤미르(Shamir)·애들먼(Adleman)이 고안, 이름은 세 사람의 첫 글자. 암호화와 전자서명에 모두 쓴다 |\n| 디피-헬만(Diffie-Hellman) | 이산대수 문제 | 1976년 제안. 공개된 통신로에서 공유 비밀키를 합의하는 **키 교환** 방식 |\n| ElGamal | 이산대수 문제 | 같은 평문도 매번 다른 암호문이 나온다 |\n| ECC(Elliptic Curve Cryptography) | 타원곡선 이산대수 문제 | RSA보다 **짧은 키**로 같은 안전성을 얻는다 |\n\n- 기밀성(비밀 메시지): **수신자의 공개키**로 암호화 → 수신자의 개인키로 복호화\n- 전자서명: **송신자의 개인키**로 서명 → 송신자의 공개키로 검증\n\n## 해시와 솔트\n- **해시 함수(Hash Function)**: 임의 길이의 입력을 고정 길이 값(해시값, 메시지 다이제스트)으로 바꾸는 **일방향** 함수. 원래 입력으로 되돌릴 수 없고, 입력이 조금만 달라도 결과가 크게 달라진다. 무결성 검사, 비밀번호 저장, 전자서명에 쓴다.\n\n| 해시 | 출력 길이 | 비고 |\n|---|---|---|\n| MD5 | 128비트 | 리베스트 설계. 충돌에 취약해 전자서명처럼 충돌 저항성이 필요한 곳에는 쓰지 않는다 |\n| SHA-1 | 160비트 | 미국 표준(FIPS 180-4) |\n| SHA-2 | 224·256·384·512비트 | SHA-224/256/384/512, 미국 표준(FIPS 180-4) |\n| HAS-160 | 160비트 | 국내 표준 해시 |\n\n- **솔트(Salt)**: 비밀번호를 해시할 때 사용자마다 다른 무작위 값을 덧붙이는 것. 같은 비밀번호라도 해시값이 달라지고, 미리 계산한 해시표(레인보우 테이블)를 이용한 공격을 어렵게 한다.\n- **전자서명(Digital Signature)**: 메시지의 해시값을 송신자의 개인키로 서명한 것. 인증(누가 썼는지), 무결성(변조되지 않았는지), 부인 방지(보낸 사실을 부인하지 못함)를 보장한다.\n\n## 약술 대비 한 줄 정의\n- 대칭키 암호: 암호화와 복호화에 같은 키를 쓰는 방식으로, 속도는 빠르지만 키 분배가 어렵다.\n- 공개키 암호: 공개키로 암호화하고 개인키로 복호화하는 등 서로 다른 두 키를 쓰는 방식으로, 키 분배 문제를 해결한다.\n- 해시: 임의 길이의 데이터를 고정 길이의 값으로 변환하는 일방향 함수이다.\n- 솔트: 같은 비밀번호라도 다른 해시값이 나오도록 비밀번호에 덧붙이는 무작위 값이다.\n\n> 암기: 64비트 블록은 DES·3DES·IDEA, 128비트 블록은 AES·SEED·ARIA. RSA는 소인수분해, ECC는 타원곡선. 대칭키 n(n−1)/2, 공개키 2n.",
   "keyPoints": [
    "대칭키 암호는 암·복호화 키가 같고 빠르지만 키 분배 문제가 있으며, n명에게 n(n−1)/2개의 키가 필요하다. 공개키 암호는 2n개.",
    "대칭키: DES, 3DES, AES, SEED, ARIA, IDEA, RC4 / 공개키: RSA, ECC, ElGamal (디피-헬만은 키 교환).",
    "DES는 64비트 블록·56비트 키, AES는 128비트 블록·128/192/256비트 키(2001년 NIST 표준, Rijndael).",
    "SEED(1999, KISA)와 ARIA(2004 국가 표준)는 128비트 블록의 국산 알고리즘이다.",
    "RSA는 소인수분해, ECC는 타원곡선 이산대수 문제에 기반하며 ECC는 짧은 키로 같은 안전성을 얻는다.",
    "해시는 고정 길이 일방향 함수(MD5 128비트, SHA-1 160비트), 솔트는 비밀번호마다 덧붙이는 무작위 값, 전자서명은 송신자 개인키로 서명한다."
   ],
   "sources": [
    {
     "title": "NIST FIPS 197 Advanced Encryption Standard (AES)",
     "url": "https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.197-upd1.pdf"
    },
    {
     "title": "RFC 5794 - A Description of the ARIA Encryption Algorithm",
     "url": "https://www.rfc-editor.org/rfc/rfc5794"
    },
    {
     "title": "NIST FIPS 180-4 Secure Hash Standard",
     "url": "https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.180-4.pdf"
    }
   ]
  },
  {
   "id": "gp3-u05-c03",
   "summary": "보안 3요소, AAA, SSO·커버로스·OAuth 같은 인증 기술, DAC·MAC·RBAC 접근통제, 방화벽·IDS·IPS·VPN·SIEM 같은 보안 솔루션, Secure SDLC를 설명에서 찾아 쓰는 문제가 실기에 나온다. 시스템 보안은 실기 출제기준 주요항목에 따로 없지만 기출에서 용어 단답으로 출제된 주제다.",
   "body": "## 보안의 3요소 (CIA)\n| 요소 | 영문 | 뜻 | 깨지는 예 |\n|---|---|---|---|\n| 기밀성 | Confidentiality | 인가된 사용자만 정보에 접근·열람할 수 있다 | 개인정보 유출, 도청 |\n| 무결성 | Integrity | 인가되지 않은 방법으로 정보가 수정·파괴되지 않는다 | 전송 중 금액 변조 |\n| 가용성 | Availability | 인가된 사용자가 필요할 때 정보·서비스를 쓸 수 있다 | DoS 공격으로 접속 불가 |\n\n이 밖에 인증(Authentication)과 부인 방지(Non-repudiation)를 함께 꼽기도 한다.\n\n## AAA\n| 요소 | 뜻 |\n|---|---|\n| Authentication(인증) | 접근하려는 사용자의 신원이 맞는지 확인한다 |\n| Authorization(인가, 권한 부여) | 인증된 사용자가 어떤 자원에 무엇을 할 수 있는지 권한을 정한다 |\n| Accounting(계정 관리) | 누가 언제 무엇을 얼마나 사용했는지 기록한다 (감사·과금 자료) |\n\nAAA를 제공하는 대표 프로토콜은 RADIUS, TACACS+, Diameter이다. 인증 수단은 지식 기반(비밀번호, PIN), 소유 기반(OTP, 스마트카드), 생체 기반(지문, 홍채), 행위 기반(서명, 키 입력 패턴), 위치 기반(GPS, IP)으로 나누고, 서로 다른 유형을 두 가지 이상 결합하면 다중 인증(MFA)이다.\n\n## SSO·커버로스·OAuth\n| 용어 | 핵심 |\n|---|---|\n| SSO(Single Sign-On) | **한 번의 로그인**으로 여러 시스템을 추가 인증 없이 이용한다. 편리하지만 그 인증 정보가 유출되면 연결된 모든 시스템이 위험해진다 |\n| 커버로스(Kerberos) | MIT의 아테나 프로젝트에서 만든 네트워크 인증 프로토콜. 신뢰할 수 있는 제3자인 **KDC**(키 분배 센터, AS + TGS)가 **티켓**을 발급한다. **대칭키** 암호를 쓰고, 재전송 공격 탐지를 위해 시간 동기화가 필요하다 |\n| OAuth | 제3자 애플리케이션이 사용자의 비밀번호를 받지 않고 **접근 토큰(Access Token)**을 발급받아, 사용자 자원에 제한된 범위로 접근하게 하는 **인가(권한 위임) 프레임워크**. OAuth 2.0은 RFC 6749로 표준화되었다 |\n\nOAuth의 역할: 자원 소유자(Resource Owner, 사용자), 클라이언트(Client, 접근하려는 앱), 권한 서버(Authorization Server, 토큰 발급), 자원 서버(Resource Server, 자원 보관). 예: 사진 인쇄 서비스가 사용자의 비밀번호를 받지 않고, 사용자가 허락한 범위에서 사진 공유 서비스에 저장된 사진에 접근한다.\n\n## 접근통제 정책\n| 정책 | 영문 | 판단 기준 | 권한 결정 |\n|---|---|---|---|\n| DAC(임의적 접근통제) | Discretionary Access Control | 주체의 신분(ID)·소속 그룹 | 객체의 **소유자**가 정하고 다른 주체에게 넘겨줄 수 있다 |\n| MAC(강제적 접근통제) | Mandatory Access Control | 주체의 보안 등급과 객체의 **보안 레이블** 비교 | **시스템**이 강제한다. 소유자도 임의로 바꿀 수 없다 |\n| RBAC(역할 기반 접근통제) | Role-Based Access Control | 주체의 **역할(직무)** | 중앙 관리자가 역할에 권한을 준다. 인사이동 때 역할만 바꾸면 된다 |\n\n접근통제는 식별(Identification) → 인증(Authentication) → 인가(Authorization) 순서로 이루어진다.\n\n## 보안 솔루션\n| 솔루션 | 기능 |\n|---|---|\n| 방화벽(Firewall) | 내부망과 외부망 사이에서 규칙에 따라 트래픽을 허용·차단한다 (패킷 필터링: IP·포트·프로토콜 검사) |\n| IDS(Intrusion Detection System) | 침입을 **탐지해 경보**한다. 오용 탐지(Misuse Detection, 시그니처 기반: 알려진 공격 패턴과 비교하므로 새 공격은 못 잡음)와 이상 탐지(Anomaly Detection, 행위 기반: 정상 행위에서 벗어난 것을 탐지하므로 새 공격도 잡지만 오탐이 많음) |\n| IPS(Intrusion Prevention System) | 네트워크 경로 안(인라인)에서 침입을 탐지하고 **실시간으로 차단**한다 |\n| WAF(Web Application Firewall) | HTTP 트래픽을 검사해 SQL 삽입·XSS 같은 웹 공격을 막는다 |\n| VPN(Virtual Private Network) | 인터넷 같은 공중망 위에 암호화된 터널을 만들어 사설망처럼 통신한다 |\n| NAC(Network Access Control) | 네트워크에 접속하려는 단말의 보안 정책 준수(백신, 패치 등)를 검사해 격리·차단한다 |\n| ESM(Enterprise Security Management) | 여러 보안 장비의 로그·이벤트를 한곳에 모아 통합 관리한다 |\n| SIEM(Security Information and Event Management) | 보안 장비뿐 아니라 서버·네트워크 장비·DB·애플리케이션의 로그까지 수집해 **상관 분석과 실시간 경보**를 하고, 장기 보관 데이터로 사고 조사와 규정 준수 보고를 지원한다 |\n| DLP(Data Loss Prevention) | 중요 데이터가 허가 없이 외부로 나가는 것을 탐지·차단한다 |\n\n## Secure SDLC\n**Secure SDLC**는 소프트웨어 개발 생명주기(요구사항 분석 → 설계 → 구현 → 테스트 → 유지보수)의 모든 단계에 보안 활동을 추가해 안전한 소프트웨어를 만드는 방법이다. 요구사항 단계에서 보안 요구사항 식별, 설계 단계에서 위협 모델링, 구현 단계에서 시큐어 코딩과 소스코드 진단, 테스트 단계에서 동적 분석과 모의 침투 테스트를 한다. 대표 방법론은 MS-SDL(마이크로소프트), Seven Touchpoints(7개 보안 강화 활동), CLASP(SDLC 초기 단계 보안 강화, 활동 중심·역할 기반)이다.\n\n## 약술 대비 한 줄 정의\n- 가용성: 인가된 사용자가 필요할 때 언제든 정보와 서비스를 이용할 수 있는 성질이다.\n- SSO: 한 번의 인증으로 여러 시스템을 별도의 인증 없이 이용할 수 있게 하는 기술이다.\n- 커버로스: 신뢰할 수 있는 제3자(KDC)가 발급하는 티켓으로 인증하는 대칭키 기반 네트워크 인증 프로토콜이다.\n- RBAC: 사용자의 역할(직무)에 따라 접근 권한을 부여하는 접근통제 방식이다.\n- SIEM: 다양한 장비와 시스템의 로그를 수집·상관 분석해 보안 위협을 실시간으로 탐지·대응하는 통합 보안 관리 솔루션이다.\n- Secure SDLC: 소프트웨어 개발 생명주기의 각 단계에 보안 활동을 적용하는 개발 방법이다.\n\n> 구별: IDS는 탐지·경보, IPS는 탐지·차단. DAC는 소유자 재량, MAC는 등급·레이블, RBAC는 역할. 커버로스는 티켓·대칭키, OAuth는 접근 토큰·권한 위임.",
   "keyPoints": [
    "보안 3요소: 기밀성(인가된 사용자만 열람), 무결성(무단 수정 방지), 가용성(필요할 때 사용 가능).",
    "AAA: Authentication(인증), Authorization(인가), Accounting(계정 관리). 대표 프로토콜은 RADIUS, TACACS+, Diameter.",
    "SSO는 한 번의 로그인으로 여러 시스템 이용, 커버로스는 KDC가 티켓을 발급하는 대칭키 기반 인증, OAuth는 비밀번호 대신 접근 토큰으로 권한을 위임하는 인가 프레임워크다.",
    "DAC는 소유자가 신분 기반으로, MAC는 시스템이 보안 레이블로 강제, RBAC는 역할에 권한을 부여한다.",
    "IDS는 탐지(오용 탐지·이상 탐지), IPS는 인라인 차단, SIEM은 다양한 로그의 상관 분석과 실시간 경보, NAC는 단말 접속 통제, DLP는 데이터 유출 차단.",
    "Secure SDLC는 SDLC 모든 단계에 보안 활동을 추가하는 방법이며 MS-SDL, Seven Touchpoints, CLASP가 대표 방법론이다."
   ],
   "sources": [
    {
     "title": "RFC 6749 - The OAuth 2.0 Authorization Framework",
     "url": "https://www.rfc-editor.org/rfc/rfc6749"
    },
    {
     "title": "RFC 4120 - The Kerberos Network Authentication Service (V5)",
     "url": "https://www.rfc-editor.org/rfc/rfc4120"
    },
    {
     "title": "Wikipedia - Security information and event management",
     "url": "https://en.wikipedia.org/wiki/Security_information_and_event_management"
    }
   ]
  }
 ],
 "questions": [
  {
   "id": "gp3-u03-c03-q1",
   "conceptId": "gp3-u03-c03",
   "type": "short",
   "stem": "다음은 트랜잭션의 특성에 대한 설명이다. 해당하는 특성을 쓰시오.\n\n트랜잭션을 구성하는 연산은 데이터베이스에 모두 반영되거나 전혀 반영되지 않아야 한다. 중간에 오류가 발생하면 그때까지 수행한 연산도 모두 취소한다.",
   "answers": [
    [
     "원자성",
     "Atomicity"
    ]
   ],
   "explanation": "All or Nothing을 뜻하는 원자성(Atomicity)이다. 일관성은 트랜잭션 실행 전후에 데이터베이스가 일관된 상태를 유지하는 것이고, 영속성은 완료된 결과가 장애에도 보존되는 것이므로 설명과 다르다.",
   "difficulty": 1
  },
  {
   "id": "gp3-u03-c03-q2",
   "conceptId": "gp3-u03-c03",
   "type": "short",
   "stem": "다음 설명의 ①, ②에 해당하는 트랜잭션의 특성을 각각 쓰시오.\n\n① 둘 이상의 트랜잭션이 동시에 실행될 때 한 트랜잭션의 중간 결과에 다른 트랜잭션이 접근할 수 없다.\n② 성공적으로 완료(COMMIT)된 트랜잭션의 결과는 이후 시스템에 장애가 발생해도 영구적으로 보존되어야 한다.",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "독립성",
     "격리성",
     "고립성",
     "Isolation"
    ],
    [
     "영속성",
     "지속성",
     "Durability"
    ]
   ],
   "explanation": "①은 동시에 실행되는 트랜잭션끼리 끼어들 수 없게 하는 독립성(Isolation)으로, 병행 제어가 뒷받침한다. ②는 커밋된 결과가 영구히 남는 영속성(Durability)으로, 로그를 이용한 회복(REDO)이 뒷받침한다.",
   "difficulty": 1
  },
  {
   "id": "gp3-u03-c03-q3",
   "conceptId": "gp3-u03-c03",
   "type": "short",
   "stem": "다음 설명에 해당하는 병행 제어 기법을 쓰시오.\n\n트랜잭션이 접근하려는 데이터에 잠금을 걸어, 그 트랜잭션이 연산을 마치고 잠금을 해제할 때까지 다른 트랜잭션이 해당 데이터에 접근하지 못하게 하는 상호 배제 기법이다. 잠금을 거는 데이터의 크기를 작게 할수록 병행성은 높아지지만 관리 부담이 커진다.",
   "answers": [
    [
     "로킹",
     "Locking",
     "잠금",
     "록킹",
     "로킹 기법",
     "잠금 기법"
    ]
   ],
   "explanation": "잠금(lock)과 해제(unlock)로 상호 배제를 하는 기법은 로킹(Locking)이다. 잠금 단위(로킹 단위)가 작을수록 병행성이 높고 오버헤드가 크다는 설명도 로킹의 특징이다. 타임스탬프 순서 기법은 잠금 대신 시작 시각 순서로 실행 순서를 정한다.",
   "difficulty": 1
  },
  {
   "id": "gp3-u03-c03-q4",
   "conceptId": "gp3-u03-c03",
   "type": "short",
   "stem": "다음 설명에 해당하는 병행 제어 규약의 이름을 쓰시오.\n\n모든 트랜잭션이 잠금(lock)만 할 수 있고 해제(unlock)는 할 수 없는 확장 단계와, 해제만 할 수 있고 새로운 잠금은 할 수 없는 축소 단계를 차례로 거치게 한다. 직렬 가능성을 보장하지만 교착상태는 막지 못한다.",
   "answers": [
    [
     "2단계 로킹",
     "2단계 로킹 규약",
     "2단계 로킹 프로토콜",
     "이단계 로킹",
     "2단계 잠금",
     "2PL",
     "Two-Phase Locking",
     "Two Phase Locking",
     "2-Phase Locking",
     "2 Phase Locking",
     "2단계 잠금 규약",
     "2단계 로킹 기법",
     "Two-Phase Locking Protocol"
    ]
   ],
   "explanation": "확장 단계(Growing Phase)와 축소 단계(Shrinking Phase)로 나누는 규약은 2단계 로킹(2PL, Two-Phase Locking)이다. 직렬 가능성은 보장되지만 서로 잠금을 기다리는 교착상태는 생길 수 있다. 교착상태가 생기지 않는 것은 타임스탬프 순서 기법이다.",
   "difficulty": 2
  },
  {
   "id": "gp3-u03-c03-q5",
   "conceptId": "gp3-u03-c03",
   "type": "short",
   "stem": "로그를 이용한 회복 기법에 대한 설명이다. ①, ②에 들어갈 기법의 이름을 쓰시오.\n\n( ① )은 트랜잭션이 부분 완료될 때까지 데이터베이스에 대한 갱신을 미루고 변경 내용을 로그에만 기록해 두는 방식으로, 장애가 나면 UNDO 없이 REDO만 수행한다.\n( ② )은 트랜잭션이 실행되는 도중 변경 내용을 바로 데이터베이스에 반영하고 로그에도 기록하는 방식으로, 장애가 나면 REDO와 UNDO를 모두 수행할 수 있다.",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "지연 갱신",
     "연기 갱신",
     "지연 갱신 기법",
     "연기 갱신 기법",
     "Deferred Update",
     "Deferred Modification"
    ],
    [
     "즉시 갱신",
     "즉시 갱신 기법",
     "Immediate Update",
     "Immediate Modification"
    ]
   ],
   "explanation": "커밋 전에는 데이터베이스를 건드리지 않으므로 취소할 것이 없어 REDO만 하는 기법이 지연(연기) 갱신(Deferred Update)이다. 실행 중 바로 반영하는 즉시 갱신(Immediate Update)은 커밋된 것은 REDO, 커밋되지 않은 것은 UNDO해야 한다.",
   "difficulty": 2
  },
  {
   "id": "gp3-u03-c03-q6",
   "conceptId": "gp3-u03-c03",
   "type": "mc",
   "stem": "검사점(Checkpoint) 회복 기법을 쓰는 시스템에서 트랜잭션들이 다음과 같이 실행되던 중 장애가 발생했다. 회복할 때 REDO 대상과 UNDO 대상을 바르게 짝지은 것은?",
   "code": "T1: 검사점 이전에 시작, 검사점 이전에 commit\nT2: 검사점 이전에 시작, 검사점 이후·장애 이전에 commit\nT3: 검사점 이후에 시작, 장애 이전에 commit\nT4: 검사점 이전에 시작, 장애 시점까지 commit 없음\nT5: 검사점 이후에 시작, 장애 시점까지 commit 없음",
   "choices": [
    "REDO: T1, T2, T3 / UNDO: T4, T5",
    "REDO: T3 / UNDO: T2, T4, T5",
    "REDO: T2, T3 / UNDO: T4, T5",
    "REDO: T2, T3, T4 / UNDO: T5"
   ],
   "answer": 2,
   "explanation": "T1은 검사점 이전에 커밋되어 이미 디스크에 반영되었으므로 아무 작업도 하지 않는다. 검사점 이후 장애 전에 커밋된 T2, T3는 REDO하고, 장애 시점까지 커밋되지 않은 T4, T5는 시작 시점과 관계없이 UNDO한다. T2는 커밋이 있으므로 UNDO 대상이 아니다.",
   "difficulty": 3
  },
  {
   "id": "gp3-u04-c01-q1",
   "conceptId": "gp3-u04-c01",
   "type": "short",
   "stem": "다음 4개의 프로세스가 시각 0에 모두 준비 큐에 도착했다. SJF(Shortest Job First) 스케줄링을 적용했을 때 평균 대기 시간을 쓰시오.",
   "code": "프로세스   실행 시간\nA          5\nB          2\nC          8\nD          3",
   "answers": [
    [
     "4.25"
    ]
   ],
   "explanation": "실행 시간이 짧은 순서인 B(0~2) → D(2~5) → A(5~10) → C(10~18)로 실행한다. 대기 시간은 B 0, D 2, A 5, C 10이므로 합 17을 4로 나눈 4.25이다. 표의 순서대로(FCFS) 실행하면 (0+5+7+15)/4 = 6.75가 되어 틀린다.",
   "difficulty": 2
  },
  {
   "id": "gp3-u04-c01-q2",
   "conceptId": "gp3-u04-c01",
   "type": "short",
   "stem": "다음 3개의 프로세스가 시각 0에 P1, P2, P3 순서로 준비 큐에 들어왔다. 시간 할당량이 4인 RR(Round Robin) 스케줄링을 적용했을 때 평균 대기 시간을 쓰시오.",
   "code": "프로세스   실행 시간\nP1         7\nP2         3\nP3         5",
   "answers": [
    [
     "7",
     "7.0"
    ]
   ],
   "explanation": "간트 차트는 P1(0~4) → P2(4~7) → P3(7~11) → P1(11~14) → P3(14~15)이다. 종료 시각은 P1 14, P2 7, P3 15이고 대기 시간은 P1 14−7=7, P2 7−3=4, P3 15−5=10이므로 평균은 21÷3 = 7이다. 평균 반환 시간 (14+7+15)/3 = 12와 혼동하지 않는다.",
   "difficulty": 2
  },
  {
   "id": "gp3-u04-c01-q3",
   "conceptId": "gp3-u04-c01",
   "type": "mc",
   "stem": "다음 프로세스들을 SRT(Shortest Remaining Time) 스케줄링으로 실행했을 때 평균 대기 시간은?",
   "code": "프로세스   도착 시각   실행 시간\nP1         0           6\nP2         1           3\nP3         2           7\nP4         4           2",
   "choices": [
    "4.5",
    "6",
    "8",
    "3.5"
   ],
   "answer": 3,
   "explanation": "SRT 간트 차트는 P1(0~1) → P2(1~4) → P4(4~6) → P1(6~11) → P3(11~18)이다. 시각 1에 남은 시간이 더 짧은 P2가 P1을 선점하고, 시각 4에는 남은 시간이 가장 짧은 P4가 실행된다. 대기 시간은 P1 11−0−6=5, P2 0, P3 18−2−7=9, P4 0이므로 평균 14÷4 = 3.5이다. 4.5는 비선점 SJF, 6은 FCFS의 평균 대기 시간이고, 8은 SRT의 평균 반환 시간이다.",
   "difficulty": 3
  },
  {
   "id": "gp3-u04-c01-q4",
   "conceptId": "gp3-u04-c01",
   "type": "short",
   "stem": "HRN 스케줄링에서 현재 시각에 다음 작업들이 대기 중이다. 가장 먼저 실행되는 작업(①)과, 작업 A의 우선순위 값(②)을 쓰시오.",
   "code": "작업   대기 시간   서비스 시간\nA      12          3\nB      20          4\nC      2           1\nD      30          10",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "B"
    ],
    [
     "5",
     "5.0"
    ]
   ],
   "explanation": "HRN 우선순위 = (대기 시간 + 서비스 시간) / 서비스 시간이다. A = (12+3)/3 = 5, B = (20+4)/4 = 6, C = (2+1)/1 = 3, D = (30+10)/10 = 4이므로 값이 가장 큰 B가 먼저 실행된다. 서비스 시간이 가장 짧은 C(SJF 기준)나 대기 시간이 가장 긴 D를 고르면 틀린다.",
   "difficulty": 2
  },
  {
   "id": "gp3-u04-c01-q5",
   "conceptId": "gp3-u04-c01",
   "type": "short",
   "stem": "프로세스 상태 전이에 대한 설명이다. ①~③에 해당하는 전이의 이름을 쓰시오.\n\n① 준비 상태의 프로세스 중 하나가 선택되어 CPU를 할당받고 실행 상태가 된다.\n② 실행 중인 프로세스가 입출력을 요청해 대기 상태가 된다.\n③ 기다리던 입출력이 완료되어 대기 상태의 프로세스가 준비 상태가 된다.",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "디스패치",
     "Dispatch"
    ],
    [
     "블록",
     "Block",
     "Blocking",
     "블로킹"
    ],
    [
     "웨이크업",
     "Wake Up",
     "Wake-up"
    ]
   ],
   "explanation": "준비→실행은 디스패치(Dispatch), 실행→대기는 블록(Block), 대기→준비는 웨이크업(Wake Up)이다. 할당 시간을 다 써서 실행→준비로 가는 것은 타이머 런아웃(Timer Run Out)이다. 웨이크업된 프로세스는 바로 실행되지 않고 준비 상태에서 다시 디스패치를 기다린다.",
   "difficulty": 1
  },
  {
   "id": "gp3-u04-c01-q6",
   "conceptId": "gp3-u04-c01",
   "type": "mc",
   "stem": "교착상태(Deadlock)가 발생하기 위한 필요 조건에 해당하지 않는 것은?",
   "choices": [
    "상호 배제(Mutual Exclusion)",
    "점유와 대기(Hold and Wait)",
    "환형 대기(Circular Wait)",
    "선점(Preemption)"
   ],
   "answer": 3,
   "explanation": "교착상태의 4가지 필요 조건은 상호 배제, 점유와 대기, 비선점(Non-preemption), 환형 대기이다. 다른 프로세스의 자원을 빼앗을 수 있는 선점이 가능하면 교착상태를 풀 수 있으므로, 조건은 선점이 아니라 비선점이다.",
   "difficulty": 1
  },
  {
   "id": "gp3-u04-c02-q1",
   "conceptId": "gp3-u04-c02",
   "type": "short",
   "stem": "프레임이 3개인 시스템에서 다음 순서로 페이지를 참조한다. FIFO 페이지 교체 알고리즘을 쓸 때 페이지 부재 횟수를 쓰시오. (처음에 프레임은 모두 비어 있으며, 빈 프레임에 적재하는 것도 부재로 센다)",
   "code": "6, 1, 2, 6, 3, 1, 4, 6, 2, 3",
   "answers": [
    [
     "8",
     "8회"
    ]
   ],
   "explanation": "6, 1, 2 적재로 부재 3회 → 6 적중 → 3 부재(가장 먼저 들어온 6 제거, 1·2·3) → 1 적중 → 4 부재(1 제거, 2·3·4) → 6 부재(2 제거, 3·4·6) → 2 부재(3 제거, 4·6·2) → 3 부재(4 제거, 6·2·3). 모두 8회이다. FIFO는 적중이 나도 순서를 바꾸지 않는다는 점에 주의한다.",
   "difficulty": 2
  },
  {
   "id": "gp3-u04-c02-q2",
   "conceptId": "gp3-u04-c02",
   "type": "short",
   "stem": "프레임이 3개인 시스템에서 다음 순서로 페이지를 참조한다. LRU 페이지 교체 알고리즘을 쓸 때 페이지 부재 횟수를 쓰시오. (처음에 프레임은 모두 비어 있으며, 빈 프레임에 적재하는 것도 부재로 센다)",
   "code": "1, 3, 0, 3, 5, 6, 3, 1, 0, 5",
   "answers": [
    [
     "8",
     "8회"
    ]
   ],
   "explanation": "1, 3, 0 적재로 부재 3회 → 3 적중(가장 오래 안 쓴 순서 1, 0, 3) → 5 부재(1 제거) → 6 부재(0 제거, 3·5·6) → 3 적중 → 1 부재(5 제거) → 0 부재(6 제거) → 5 부재(3 제거). 모두 8회이다. 같은 참조열을 FIFO로 풀면 9회가 나오므로 적중 때 사용 순서를 갱신했는지 확인한다.",
   "difficulty": 2
  },
  {
   "id": "gp3-u04-c02-q3",
   "conceptId": "gp3-u04-c02",
   "type": "mc",
   "stem": "프레임이 3개인 시스템에서 다음 순서로 페이지를 참조할 때 OPT(최적 교체) 알고리즘의 페이지 부재 횟수는? (처음에 프레임은 비어 있고, 빈 프레임에 적재하는 것도 부재로 센다)",
   "code": "4, 2, 4, 1, 3, 2, 5, 4, 2, 1, 3",
   "choices": [
    "7회",
    "6회",
    "8회",
    "9회"
   ],
   "answer": 0,
   "explanation": "4, 2 부재 → 4 적중 → 1 부재 → 3 부재 때 앞으로 가장 늦게 쓰일 1을 제거(4·2·3) → 2 적중 → 5 부재 때 가장 늦게 쓰일 3을 제거(4·2·5) → 4, 2 적중 → 1 부재 → 3 부재로 모두 7회이다. 같은 참조열에서 LFU는 8회, FIFO와 LRU는 9회가 나온다.",
   "difficulty": 3
  },
  {
   "id": "gp3-u04-c02-q4",
   "conceptId": "gp3-u04-c02",
   "type": "short",
   "stem": "다음 설명에 해당하는 용어를 쓰시오.\n\n다중 프로그래밍 정도가 지나치게 높아 각 프로세스에 필요한 프레임이 부족해지면 페이지 부재가 매우 자주 발생한다. 그 결과 프로세스를 실행하는 시간보다 페이지를 교체하는 시간이 더 많아지고 CPU 이용률이 급격히 떨어진다.",
   "answers": [
    [
     "스래싱",
     "쓰레싱",
     "스레싱",
     "Thrashing"
    ]
   ],
   "explanation": "페이지 교체에 시간을 다 써 버려 실제 처리가 거의 진행되지 않는 현상은 스래싱(Thrashing)이다. 다중 프로그래밍 정도를 낮추고 워킹 셋을 유지할 만큼 프레임을 주어 해결한다.",
   "difficulty": 1
  },
  {
   "id": "gp3-u04-c02-q5",
   "conceptId": "gp3-u04-c02",
   "type": "short",
   "stem": "다음 설명의 ①, ②에 들어갈 용어를 쓰시오.\n\n프로세스는 실행 중 기억장치의 일부 영역을 집중적으로 참조하는 성질이 있으며, 이를 ( ① )이라 한다. 반복문처럼 최근 참조한 곳을 다시 참조하는 시간 ( ① )과 배열 순회처럼 근처를 이어서 참조하는 공간 ( ① )으로 나뉜다. 이 성질 때문에 프로세스가 일정 시간 동안 자주 참조하는 페이지들의 집합인 ( ② )을 주기억장치에 유지하면 페이지 부재가 줄어든다.",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "지역성",
     "국부성",
     "구역성",
     "참조 지역성",
     "Locality",
     "Locality of Reference"
    ],
    [
     "워킹 셋",
     "작업 집합",
     "Working Set",
     "워킹 세트"
    ]
   ],
   "explanation": "일부 영역을 집중적으로 참조하는 성질은 지역성(Locality)이고, 시간 지역성과 공간 지역성으로 나뉜다. 일정 시간 동안 자주 참조하는 페이지 집합은 워킹 셋(Working Set)이며, 이를 주기억장치에 유지하는 것이 스래싱을 막는 방법이다.",
   "difficulty": 2
  },
  {
   "id": "gp3-u04-c02-q6",
   "conceptId": "gp3-u04-c02",
   "type": "mc",
   "stem": "주기억장치의 빈 영역이 앞에서부터 다음과 같다. 15KB 프로그램을 최적 적합(Best Fit) 전략으로 배치할 때 선택되는 영역과 배치 후 그 영역에 남는 공간은?",
   "code": "영역 A: 8KB\n영역 B: 25KB\n영역 C: 15KB\n영역 D: 40KB\n영역 E: 16KB",
   "choices": [
    "영역 B, 10KB",
    "영역 C, 0KB",
    "영역 D, 25KB",
    "영역 E, 1KB"
   ],
   "answer": 1,
   "explanation": "최적 적합은 들어갈 수 있는 영역 중 가장 작은 영역을 고르므로 15KB인 C에 배치되고 남는 공간은 0KB이다. 최초 적합이면 처음 맞는 B(10KB 남음), 최악 적합이면 가장 큰 D(25KB 남음)가 선택된다. E도 들어가지만 C보다 커서 최적 적합의 선택이 아니다.",
   "difficulty": 2
  },
  {
   "id": "gp3-u04-c03-q1",
   "conceptId": "gp3-u04-c03",
   "type": "short",
   "stem": "OSI 7계층에 대한 설명이다. ①~③에 해당하는 계층의 이름을 쓰시오.\n\n① 인접한 노드 사이에서 프레임 단위로 데이터를 전송하며, 물리 주소(MAC 주소)를 사용하고 오류 검출과 흐름 제어를 한다.\n② 논리 주소(IP 주소)를 지정하고, 여러 네트워크를 거쳐 목적지까지 가는 경로를 설정(라우팅)한다.\n③ 코드 변환, 암호화, 압축 등 데이터의 표현 형식을 처리한다.",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "데이터 링크 계층",
     "데이터 링크",
     "Data Link Layer",
     "Data Link",
     "Data-Link Layer",
     "Data-Link"
    ],
    [
     "네트워크 계층",
     "네트워크",
     "Network Layer",
     "Network"
    ],
    [
     "표현 계층",
     "표현",
     "Presentation Layer",
     "Presentation"
    ]
   ],
   "explanation": "프레임·MAC 주소·인접 노드 간 전송은 데이터 링크 계층(2계층), IP 주소와 라우팅은 네트워크 계층(3계층), 코드 변환·암호화·압축은 표현 계층(6계층)이다. 종단 간 신뢰성을 맡는 전송 계층, 대화 제어를 맡는 세션 계층과 구별한다.",
   "difficulty": 1
  },
  {
   "id": "gp3-u04-c03-q2",
   "conceptId": "gp3-u04-c03",
   "type": "short",
   "stem": "다음 설명에 해당하는 프로토콜을 영문 약어로 쓰시오.\n\n① 목적지 호스트의 IP 주소를 알고 있을 때, 그 IP 주소에 대응하는 물리 주소(MAC 주소)를 알아낸다.\n② IP 패킷을 전송하는 중 발생한 오류를 보고하고 제어 메시지를 전달한다. ping 명령이 이 프로토콜의 에코 요청과 응답을 사용한다.",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "ARP",
     "Address Resolution Protocol"
    ],
    [
     "ICMP",
     "Internet Control Message Protocol"
    ]
   ],
   "explanation": "IP 주소를 MAC 주소로 바꾸는 것은 ARP(Address Resolution Protocol)이고, 반대로 MAC 주소로 IP 주소를 얻는 것이 RARP이다. 오류 보고와 ping은 ICMP(Internet Control Message Protocol)이며, 멀티캐스트 그룹을 관리하는 IGMP와 혼동하지 않는다.",
   "difficulty": 1
  },
  {
   "id": "gp3-u04-c03-q3",
   "conceptId": "gp3-u04-c03",
   "type": "short",
   "stem": "다음 설명에 해당하는 라우팅 프로토콜을 쓰시오.\n\n거리 벡터(Distance Vector) 방식의 내부 라우팅 프로토콜(IGP)로, 벨만-포드 알고리즘을 사용한다. 거쳐 가는 라우터 수(홉 수)로 거리를 계산하며 최대 홉 수가 15로 제한되어 소규모 네트워크에 적합하다. 약 30초마다 이웃 라우터에 라우팅 정보를 보낸다.",
   "answers": [
    [
     "RIP",
     "Routing Information Protocol"
    ]
   ],
   "explanation": "거리 벡터, 벨만-포드, 홉 수, 최대 15홉은 RIP(Routing Information Protocol)의 핵심 키워드이다. 링크 상태 방식과 다익스트라 알고리즘을 쓰는 것은 OSPF이고, AS 사이에서 쓰는 것은 BGP이다.",
   "difficulty": 1
  },
  {
   "id": "gp3-u04-c03-q4",
   "conceptId": "gp3-u04-c03",
   "type": "short",
   "stem": "다음 설명에 해당하는 라우팅 프로토콜을 쓰시오.\n\n링크 상태(Link State) 방식의 내부 라우팅 프로토콜(IGP)로, 다익스트라 알고리즘으로 최단 경로를 계산한다. 하나의 자율 시스템(AS)을 여러 영역(Area)으로 나누어 관리하며 백본 영역은 영역 0이다. 네트워크 변화에 빠르게 대응해 대규모 네트워크에 적합하다.",
   "answers": [
    [
     "OSPF",
     "Open Shortest Path First"
    ]
   ],
   "explanation": "링크 상태, 다익스트라, 영역(Area) 분할은 OSPF(Open Shortest Path First)의 특징이다. 홉 수와 15홉 제한을 쓰는 거리 벡터 방식의 RIP와 구별한다.",
   "difficulty": 2
  },
  {
   "id": "gp3-u04-c03-q5",
   "conceptId": "gp3-u04-c03",
   "type": "mc",
   "stem": "서로 다른 자율 시스템(AS) 사이에서 경로 정보를 교환하는 외부 라우팅 프로토콜(EGP)로, 인터넷의 기간 라우팅에 쓰이며 경로 벡터 방식으로 동작하는 것은?",
   "choices": [
    "RIP",
    "OSPF",
    "IGRP",
    "BGP"
   ],
   "answer": 3,
   "explanation": "AS 사이의 라우팅을 담당하는 EGP는 BGP(Border Gateway Protocol)이다. RIP, OSPF, IGRP는 모두 하나의 AS 내부에서 쓰는 IGP이다.",
   "difficulty": 1
  },
  {
   "id": "gp3-u04-c03-q6",
   "conceptId": "gp3-u04-c03",
   "type": "mc",
   "stem": "OSI 계층과 해당 계층의 프로토콜 또는 장비를 짝지은 것으로 옳지 않은 것은?",
   "choices": [
    "전송 계층 - TCP, UDP",
    "세션 계층 - HTTP, SMTP",
    "네트워크 계층 - IP, 라우터",
    "데이터 링크 계층 - 브리지, 스위치"
   ],
   "answer": 1,
   "explanation": "HTTP와 SMTP는 응용 계층 프로토콜이므로 세션 계층과 짝지은 것이 틀렸다. TCP·UDP는 전송 계층, IP와 라우터는 네트워크 계층, 브리지와 스위치는 MAC 주소를 보고 동작하는 데이터 링크 계층에 속한다.",
   "difficulty": 2
  },
  {
   "id": "gp3-u04-c04-q1",
   "conceptId": "gp3-u04-c04",
   "type": "short",
   "stem": "IP 주소가 192.168.10.77/26인 호스트가 속한 네트워크의 네트워크 주소를 쓰시오.",
   "answers": [
    [
     "192.168.10.64"
    ]
   ],
   "explanation": "/26의 마스크는 255.255.255.192이므로 블록 크기는 256 − 192 = 64이다. 77을 64의 배수로 내리면 64이므로 네트워크 주소는 192.168.10.64이고, 브로드캐스트 주소는 64 + 64 − 1 = 127인 192.168.10.127이다.",
   "difficulty": 2
  },
  {
   "id": "gp3-u04-c04-q2",
   "conceptId": "gp3-u04-c04",
   "type": "short",
   "stem": "IP 주소가 172.16.45.130이고 서브넷 마스크가 255.255.255.224인 호스트가 속한 네트워크의 브로드캐스트 주소를 쓰시오.",
   "answers": [
    [
     "172.16.45.159"
    ]
   ],
   "explanation": "블록 크기는 256 − 224 = 32이다. 130을 32의 배수로 내리면 128이므로 네트워크 주소는 172.16.45.128이고, 브로드캐스트 주소는 128 + 32 − 1 = 159인 172.16.45.159이다. 클래스 B 주소라도 서브넷 마스크가 주어지면 마스크를 기준으로 계산한다.",
   "difficulty": 2
  },
  {
   "id": "gp3-u04-c04-q3",
   "conceptId": "gp3-u04-c04",
   "type": "short",
   "stem": "CIDR 표기로 /27인 네트워크에 대해 ①, ②를 쓰시오.\n\n① 서브넷 마스크(10진수 점 표기)\n② 호스트에 할당할 수 있는 IP 주소의 개수",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "255.255.255.224"
    ],
    [
     "30",
     "30개"
    ]
   ],
   "explanation": "/27은 앞 27비트가 1이므로 마지막 옥텟은 11100000 = 224, 마스크는 255.255.255.224이다. 호스트 비트는 32 − 27 = 5비트이므로 2^5 − 2 = 30개이다. 네트워크 주소와 브로드캐스트 주소를 빼야 하므로 32가 아니다.",
   "difficulty": 1
  },
  {
   "id": "gp3-u04-c04-q4",
   "conceptId": "gp3-u04-c04",
   "type": "short",
   "stem": "200.10.5.0/24 네트워크를 FLSM 방식으로 같은 크기의 서브넷 4개로 나누었다. ① 서브넷 마스크(10진수 점 표기)와 ② 세 번째 서브넷의 브로드캐스트 주소를 쓰시오. (첫 번째 서브넷은 200.10.5.0부터 시작한다)",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "255.255.255.192"
    ],
    [
     "200.10.5.191"
    ]
   ],
   "explanation": "4개로 나누려면 호스트 부분에서 2비트(2^2 = 4)를 빌려 /26, 즉 255.255.255.192가 된다. 블록 크기 64로 서브넷은 .0~.63, .64~.127, .128~.191, .192~.255이므로 세 번째 서브넷의 브로드캐스트 주소는 200.10.5.191이다.",
   "difficulty": 3
  },
  {
   "id": "gp3-u04-c04-q5",
   "conceptId": "gp3-u04-c04",
   "type": "short",
   "stem": "다음 설명에 해당하는 기술을 영문 약어로 쓰시오.\n\n내부 네트워크에서 쓰는 사설 IP 주소를 외부 인터넷에서 쓰는 공인 IP 주소로 바꾸어 주는 기술이다. 적은 수의 공인 주소로 여러 내부 장치가 인터넷을 이용할 수 있고, 내부 주소가 외부에 드러나지 않는다.",
   "answers": [
    [
     "NAT",
     "Network Address Translation",
     "네트워크 주소 변환"
    ]
   ],
   "explanation": "사설 IP와 공인 IP를 변환하는 기술은 NAT(Network Address Translation)이다. 포트 번호까지 바꾸어 공인 주소 하나를 여러 장치가 함께 쓰는 방식은 NAPT(PAT)라 한다. IP 주소를 자동으로 나눠 주는 DHCP와 구별한다.",
   "difficulty": 1
  },
  {
   "id": "gp3-u04-c04-q6",
   "conceptId": "gp3-u04-c04",
   "type": "mc",
   "stem": "IPv6에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "주소 길이는 128비트이다",
    "16비트씩 8부분으로 나누어 16진수로 표기하고 콜론으로 구분한다",
    "0으로만 된 연속 부분은 ::로 줄일 수 있으며 한 주소에 한 번만 쓸 수 있다",
    "유니캐스트, 멀티캐스트, 브로드캐스트 세 가지 주소 유형을 사용한다"
   ],
   "answer": 3,
   "explanation": "IPv6의 주소 유형은 유니캐스트, 멀티캐스트, 애니캐스트이며 브로드캐스트는 없다(멀티캐스트가 그 역할을 대신한다). 128비트 길이, 16비트×8부분 16진수 표기, ::는 한 번만 쓸 수 있다는 설명은 모두 맞다.",
   "difficulty": 2
  },
  {
   "id": "gp3-u04-c05-q1",
   "conceptId": "gp3-u04-c05",
   "type": "short",
   "stem": "UNIX/Linux에서 파일 a.txt의 권한을 소유자는 읽기·쓰기·실행, 그룹은 읽기·실행, 기타 사용자는 실행만 가능하도록 바꾸려 한다. 8진수 표기를 사용한 명령문을 한 줄로 쓰시오.",
   "answers": [
    [
     "chmod 751 a.txt",
     "chmod 0751 a.txt"
    ]
   ],
   "explanation": "소유자 rwx = 4+2+1 = 7, 그룹 r-x = 4+1 = 5, 기타 --x = 1이므로 751이다. 권한 변경 명령은 chmod이므로 chmod 751 a.txt가 된다. 소유자를 바꾸는 chown과 혼동하지 않는다.",
   "difficulty": 1
  },
  {
   "id": "gp3-u04-c05-q2",
   "conceptId": "gp3-u04-c05",
   "type": "short",
   "stem": "ls -l 명령으로 확인한 report.txt의 정보가 다음과 같다. 이 파일의 접근 권한을 8진수 세 자리로 쓰시오.",
   "code": "-rw-r----- 1 kim staff 2048 Mar  2 10:15 report.txt",
   "answers": [
    [
     "640",
     "0640"
    ]
   ],
   "explanation": "첫 글자 -는 일반 파일이라는 뜻이고, 나머지 9글자를 3글자씩 나누면 rw-(4+2 = 6), r--(4), ---(0)이다. 따라서 권한은 640이다.",
   "difficulty": 1
  },
  {
   "id": "gp3-u04-c05-q3",
   "conceptId": "gp3-u04-c05",
   "type": "short",
   "stem": "클라우드 서비스 모델에 대한 설명이다. ①~③에 해당하는 모델을 영문 약어로 쓰시오.\n\n① 서버·스토리지·네트워크 같은 인프라 자원을 제공하며, 사용자가 운영체제와 애플리케이션을 직접 설치·관리한다.\n② 애플리케이션을 개발·배포·실행할 수 있는 플랫폼을 제공하며, 사용자는 운영체제나 서버를 관리하지 않고 자신의 애플리케이션만 관리한다.\n③ 완성된 애플리케이션을 인터넷으로 제공하며, 사용자는 설치 없이 이용만 한다.",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "IaaS",
     "Infrastructure as a Service"
    ],
    [
     "PaaS",
     "Platform as a Service"
    ],
    [
     "SaaS",
     "Software as a Service"
    ]
   ],
   "explanation": "인프라를 빌려주는 것은 IaaS, 개발·실행 플랫폼을 빌려주는 것은 PaaS, 완성된 소프트웨어를 빌려주는 것은 SaaS이다. IaaS → PaaS → SaaS로 갈수록 사용자가 관리할 범위가 줄어든다.",
   "difficulty": 1
  },
  {
   "id": "gp3-u04-c05-q4",
   "conceptId": "gp3-u04-c05",
   "type": "short",
   "stem": "다음 설명에 해당하는 네트워크를 쓰시오.\n\n기지국이나 무선 AP 같은 고정된 기반 시설 없이 이동 노드들끼리 스스로 구성하는 무선 네트워크이다. 각 노드가 다른 노드의 데이터를 중계하는 라우터 역할을 하며, 노드가 자유롭게 움직여 네트워크 구조가 계속 바뀐다. 군사 작전이나 재난 현장처럼 기반 시설을 쓸 수 없는 곳에 활용된다.",
   "answers": [
    [
     "애드혹 네트워크",
     "애드혹",
     "Ad-hoc Network",
     "Ad hoc Network",
     "Ad-hoc",
     "Ad hoc",
     "MANET"
    ]
   ],
   "explanation": "기반 시설 없이 노드끼리 구성하고 각 노드가 중계하는 네트워크는 애드혹 네트워크(Ad-hoc Network)이다. 메시 네트워크도 여러 홉으로 중계하지만 노드 위치가 비교적 고정적이고 게이트웨이를 두는 경우가 많아, 이동 노드의 자율 구성을 강조하는 이 설명과는 다르다.",
   "difficulty": 2
  },
  {
   "id": "gp3-u04-c05-q5",
   "conceptId": "gp3-u04-c05",
   "type": "mc",
   "stem": "하나의 물리 서버에서 여러 개의 가상 머신(VM)을 생성하고 실행할 수 있게 하는 소프트웨어로, 하드웨어 위에서 직접 동작하는 Type 1과 호스트 운영체제 위에서 동작하는 Type 2로 나뉘는 것은?",
   "choices": [
    "컨테이너(Container)",
    "하이퍼바이저(Hypervisor)",
    "쿠버네티스(Kubernetes)",
    "매시업(Mashup)"
   ],
   "answer": 1,
   "explanation": "가상 머신을 만들고 실행하는 가상화 소프트웨어는 하이퍼바이저이며 Type 1(베어메탈)과 Type 2(호스티드)로 나뉜다. 컨테이너는 VM 없이 호스트 OS 커널을 공유하는 격리 실행 단위이고, 쿠버네티스는 컨테이너 오케스트레이션 플랫폼, 매시업은 여러 API를 조합한 웹 서비스이다.",
   "difficulty": 1
  },
  {
   "id": "gp3-u05-c01-q1",
   "conceptId": "gp3-u05-c01",
   "type": "short",
   "stem": "다음 설명에 해당하는 공격 기법을 쓰시오.\n\nTCP의 3-way handshake 과정을 악용한다. 공격자는 출발지 IP를 위조한 SYN 패킷만 대량으로 보내고 마지막 ACK를 보내지 않는다. 서버는 SYN+ACK를 보낸 뒤 ACK를 기다리는 반열림 연결을 계속 쌓아 두다가 대기열이 가득 차 정상 사용자의 접속을 받지 못한다.",
   "answers": [
    [
     "SYN Flooding",
     "SYN 플러딩",
     "SYN Flood",
     "SYN 플러드",
     "SYN Flooding 공격",
     "SYN 플러딩 공격",
     "TCP SYN Flooding",
     "TCP SYN Flood",
     "SYN Flooding Attack",
     "SYN Flood Attack"
    ]
   ],
   "explanation": "SYN만 보내고 ACK를 보내지 않아 반열림 연결 대기열을 고갈시키는 공격은 SYN 플러딩(SYN Flooding)이다. 대표 대응책은 SYN 쿠키이다. ICMP와 브로드캐스트 주소를 쓰는 스머핑과 구별한다.",
   "difficulty": 1
  },
  {
   "id": "gp3-u05-c01-q2",
   "conceptId": "gp3-u05-c01",
   "type": "short",
   "stem": "다음 설명에 해당하는 서비스 거부 공격 기법을 쓰시오.\n\n공격자가 출발지 IP 주소를 공격 대상의 IP 주소로 위조한 ICMP Echo Request 패킷을 특정 네트워크의 브로드캐스트 주소로 보낸다. 그 네트워크의 모든 호스트가 공격 대상에게 Echo Reply를 보내므로 대상에게 응답 트래픽이 한꺼번에 몰린다.",
   "answers": [
    [
     "Smurfing",
     "Smurf",
     "Smurf Attack",
     "Smurfing Attack",
     "스머핑",
     "스머프",
     "스머프 공격",
     "스머핑 공격"
    ]
   ],
   "explanation": "출발지를 피해자로 위조하고 브로드캐스트 주소로 ICMP 요청을 보내 응답을 증폭시키는 공격은 스머핑(Smurfing)이다. 라우터가 브로드캐스트 주소로 가는 패킷을 전달하지 않게 해 막는다. 출발지와 목적지를 같게 위조하는 랜드 어택과 구별한다.",
   "difficulty": 1
  },
  {
   "id": "gp3-u05-c01-q3",
   "conceptId": "gp3-u05-c01",
   "type": "short",
   "stem": "다음 설명의 ①, ②에 해당하는 공격 기법을 쓰시오.\n\n① 출발지 IP 주소와 목적지 IP 주소를 모두 공격 대상의 IP 주소로 같게 위조한 패킷을 보내, 대상 시스템이 자기 자신에게 계속 응답하게 만든다.\n② ICMP 패킷을 IP 패킷의 최대 크기(65,535바이트)보다 크게 만들어 보낸다. 패킷이 작은 조각으로 나뉘어 전달되고, 수신 측이 조각을 재조립하는 과정에서 시스템이 멈춘다.",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "Land Attack",
     "Land",
     "랜드 어택",
     "랜드 공격",
     "랜드"
    ],
    [
     "Ping of Death",
     "죽음의 핑",
     "핑 오브 데스",
     "죽음의 핑 공격",
     "Ping of Death 공격"
    ]
   ],
   "explanation": "출발지 = 목적지로 위조하는 것은 랜드 어택(Land Attack), 최대 크기를 넘는 ICMP 패킷으로 재조립 오류를 일으키는 것은 죽음의 핑(Ping of Death)이다. 같은 조각화 악용이라도 오프셋 값을 조작하는 것은 티어드롭(TearDrop)이다.",
   "difficulty": 2
  },
  {
   "id": "gp3-u05-c01-q4",
   "conceptId": "gp3-u05-c01",
   "type": "short",
   "stem": "다음 설명에 해당하는 공격 기법을 쓰시오.\n\n정상 사용자가 서버와 인증을 마치고 통신하고 있을 때, 공격자가 그 사용자의 세션 ID나 쿠키, TCP 연결 정보를 가로채 정상 사용자인 것처럼 시스템에 접근한다. 공격자는 비밀번호를 몰라도 이미 인증된 연결을 빼앗아 쓸 수 있다.",
   "answers": [
    [
     "세션 하이재킹",
     "Session Hijacking",
     "세션 가로채기",
     "TCP 세션 하이재킹",
     "TCP Session Hijacking",
     "세션 하이재킹 공격"
    ]
   ],
   "explanation": "인증이 끝난 세션을 가로채는 공격은 세션 하이재킹(Session Hijacking)이다. 패킷을 엿보기만 하는 스니핑, 주소를 위조해 위장하는 스푸핑과 달리 이미 성립된 세션 자체를 빼앗는다는 점이 핵심이다.",
   "difficulty": 2
  },
  {
   "id": "gp3-u05-c01-q5",
   "conceptId": "gp3-u05-c01",
   "type": "short",
   "stem": "웹 애플리케이션 보안약점에 대한 설명이다. ①, ②에 해당하는 약점을 영문 약어로 쓰시오.\n\n① 검증되지 않은 외부 입력이 동적 웹페이지에 그대로 포함되어, 그 페이지를 열람한 사용자의 브라우저에서 악성 스크립트가 실행된다. 쿠키나 세션 정보 탈취에 쓰인다.\n② 사용자가 인지하지 못한 상태에서, 로그인한 사용자의 권한으로 사용자의 의도와 무관한 요청(정보 수정·삭제·등록 등)이 웹 서버에 전송되게 한다.",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "XSS",
     "Cross-Site Scripting",
     "Cross Site Scripting",
     "크로스사이트 스크립팅",
     "크로스사이트 스크립트"
    ],
    [
     "CSRF",
     "XSRF",
     "Cross-Site Request Forgery",
     "Cross Site Request Forgery",
     "크로스사이트 요청 위조"
    ]
   ],
   "explanation": "열람자의 브라우저에서 스크립트가 실행되는 것은 XSS(Cross-Site Scripting)이고, 인증된 사용자의 권한으로 위조된 요청이 서버에 전달되는 것은 CSRF(Cross-Site Request Forgery)이다. XSS는 출력값 HTML 인코딩으로, CSRF는 CSRF 토큰과 재인증으로 막는다.",
   "difficulty": 2
  },
  {
   "id": "gp3-u05-c01-q6",
   "conceptId": "gp3-u05-c01",
   "type": "mc",
   "stem": "다음 설명에 해당하는 공격은?\n\n특정 기업이나 기관을 목표로 정하고, 스피어 피싱 등으로 내부에 침투한 뒤 오랜 기간 들키지 않게 잠복하면서 정보를 지속적으로 빼낸다.",
   "choices": [
    "APT(Advanced Persistent Threat)",
    "제로데이 공격(Zero-Day Attack)",
    "워터링 홀(Watering Hole)",
    "랜섬웨어(Ransomware)"
   ],
   "answer": 0,
   "explanation": "특정 대상을 노려 장기간 은밀하게 잠복하며 정보를 빼내는 공격은 APT(지능형 지속 위협)이다. 제로데이 공격은 패치 전 취약점을 악용하는 것, 워터링 홀은 자주 방문하는 사이트를 감염시키는 것, 랜섬웨어는 파일을 암호화하고 몸값을 요구하는 것이다.",
   "difficulty": 1
  },
  {
   "id": "gp3-u05-c02-q1",
   "conceptId": "gp3-u05-c02",
   "type": "short",
   "stem": "다음 설명에 해당하는 암호 알고리즘을 영문 약어로 쓰시오.\n\n미국 NIST가 DES를 대체하기 위해 2001년에 표준으로 채택한 대칭키 블록 암호이다. 128비트 블록을 사용하고, 키 길이는 128·192·256비트 중에서 선택하며 키 길이에 따라 라운드 수가 10, 12, 14로 달라진다.",
   "answers": [
    [
     "AES",
     "Advanced Encryption Standard"
    ]
   ],
   "explanation": "DES를 대체한 미국 표준, 128비트 블록, 128/192/256비트 키는 AES(Advanced Encryption Standard)의 특징이다. 같은 128비트 블록에 세 가지 키 길이를 지원하는 ARIA는 2004년 국내 표준으로 지정된 알고리즘이므로 설명과 다르다.",
   "difficulty": 1
  },
  {
   "id": "gp3-u05-c02-q2",
   "conceptId": "gp3-u05-c02",
   "type": "short",
   "stem": "다음 설명에 해당하는 암호 알고리즘을 쓰시오.\n\n1977년 MIT의 세 연구자가 고안한 공개키 암호 알고리즘으로, 세 사람 이름의 첫 글자를 따서 이름을 지었다. 매우 큰 두 소수의 곱을 소인수분해하기 어렵다는 점에 안전성의 근거를 두며, 암호화와 전자서명에 모두 쓰인다.",
   "answers": [
    [
     "RSA"
    ]
   ],
   "explanation": "리베스트(Rivest)·샤미르(Shamir)·애들먼(Adleman)의 첫 글자를 딴 RSA이다. 소인수분해가 RSA의 핵심 키워드이며, 이산대수에 기반한 디피-헬만·ElGamal, 타원곡선에 기반한 ECC와 구별한다.",
   "difficulty": 1
  },
  {
   "id": "gp3-u05-c02-q3",
   "conceptId": "gp3-u05-c02",
   "type": "short",
   "stem": "국내에서 개발된 대칭키 블록 암호에 대한 설명이다. ①, ②에 해당하는 알고리즘을 쓰시오.\n\n① 1999년 한국인터넷진흥원(KISA)이 중심이 되어 개발했으며, 128비트 블록과 128비트 키를 쓰는 Feistel 구조의 알고리즘이다.\n② 2004년 국가 표준(KS X 1213)으로 지정되었으며, 128비트 블록에 128·192·256비트 키를 지원하는 SPN 구조의 알고리즘이다.",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "SEED",
     "시드"
    ],
    [
     "ARIA",
     "아리아"
    ]
   ],
   "explanation": "1999년 KISA가 개발한 Feistel 구조의 국산 알고리즘은 SEED, 2004년 국가 표준이 된 SPN 구조의 국산 알고리즘은 ARIA이다. 둘 다 128비트 블록이지만 ARIA는 AES처럼 키 길이 128·192·256비트를 지원한다.",
   "difficulty": 2
  },
  {
   "id": "gp3-u05-c02-q4",
   "conceptId": "gp3-u05-c02",
   "type": "short",
   "stem": "다음 설명에 해당하는 용어를 쓰시오.\n\n비밀번호를 해시 함수로 저장할 때 사용자마다 서로 다른 무작위 값을 비밀번호에 덧붙인 뒤 해시한다. 같은 비밀번호를 쓰는 사용자라도 저장된 해시값이 달라지고, 미리 계산해 둔 해시표(레인보우 테이블)로 비밀번호를 알아내는 공격을 어렵게 만든다.",
   "answers": [
    [
     "솔트",
     "Salt",
     "솔팅",
     "Salting"
    ]
   ],
   "explanation": "비밀번호에 덧붙이는 사용자별 무작위 값은 솔트(Salt)이다. 솔트는 비밀이 아니어서 해시값과 함께 저장하며, 같은 비밀번호도 다른 해시값이 되게 하는 것이 목적이다.",
   "difficulty": 1
  },
  {
   "id": "gp3-u05-c02-q5",
   "conceptId": "gp3-u05-c02",
   "type": "short",
   "stem": "사용자 10명이 서로 1:1로 비밀 통신을 하려고 한다. ① 대칭키 암호 방식을 쓸 때 필요한 키의 개수와 ② 공개키 암호 방식을 쓸 때 필요한 키의 개수(공개키와 개인키를 모두 센다)를 쓰시오.",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "45",
     "45개"
    ],
    [
     "20",
     "20개"
    ]
   ],
   "explanation": "대칭키는 두 사람마다 키 하나가 필요하므로 n(n−1)/2 = 10×9/2 = 45개이다. 공개키 방식은 한 사람이 공개키와 개인키 한 쌍만 가지면 되므로 2n = 20개이다.",
   "difficulty": 2
  },
  {
   "id": "gp3-u05-c02-q6",
   "conceptId": "gp3-u05-c02",
   "type": "mc",
   "stem": "다음 중 공개키(비대칭키) 암호 알고리즘에 해당하는 것은?",
   "choices": [
    "DES",
    "SEED",
    "ECC",
    "IDEA"
   ],
   "answer": 2,
   "explanation": "ECC(타원곡선 암호)는 타원곡선 이산대수 문제에 기반한 공개키 암호로, RSA보다 짧은 키로 같은 안전성을 얻는다. DES, SEED, IDEA는 모두 암호화 키와 복호화 키가 같은 대칭키 블록 암호이다.",
   "difficulty": 1
  },
  {
   "id": "gp3-u05-c03-q1",
   "conceptId": "gp3-u05-c03",
   "type": "short",
   "stem": "AAA는 사용자의 시스템·네트워크 접근을 통제하는 세 가지 보안 기능을 묶어 부르는 말이다. ①~③에 해당하는 기능을 영문으로 쓰시오.\n\n① 접근하려는 사용자가 주장하는 신원이 맞는지 확인한다.\n② 신원이 확인된 사용자에게 어떤 자원에 어떤 작업을 할 수 있는지 권한을 부여한다.\n③ 사용자가 언제, 어떤 자원을, 얼마나 사용했는지 기록해 감사나 과금 자료로 쓴다.",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "Authentication",
     "인증"
    ],
    [
     "Authorization",
     "인가",
     "권한 부여"
    ],
    [
     "Accounting",
     "계정 관리"
    ]
   ],
   "explanation": "신원 확인은 Authentication(인증), 권한 부여는 Authorization(인가), 사용 기록은 Accounting(계정 관리)이다. Authentication과 Authorization은 철자가 비슷하므로 \"누구인가 확인\"과 \"무엇을 해도 되는가 결정\"으로 구별한다.",
   "difficulty": 2
  },
  {
   "id": "gp3-u05-c03-q2",
   "conceptId": "gp3-u05-c03",
   "type": "short",
   "stem": "다음 설명의 ①~③에 해당하는 용어를 쓰시오.\n\n① 한 번의 로그인으로 여러 시스템이나 서비스를 추가 인증 없이 이용할 수 있게 하는 인증 방식이다.\n② MIT에서 개발한 네트워크 인증 프로토콜로, 신뢰할 수 있는 제3자인 키 분배 센터(KDC)가 티켓을 발급하며 대칭키 암호를 사용한다.\n③ 사용자가 자신의 비밀번호를 제3자 애플리케이션에 알려 주지 않고도, 그 애플리케이션이 접근 토큰(Access Token)을 받아 사용자의 자원에 제한된 범위로 접근하도록 허락하는 인가 프레임워크이다.",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "SSO",
     "Single Sign-On",
     "Single Sign On",
     "싱글 사인온"
    ],
    [
     "Kerberos",
     "커버로스",
     "케르베로스"
    ],
    [
     "OAuth",
     "OAuth 2.0",
     "OAuth2"
    ]
   ],
   "explanation": "한 번 로그인으로 여러 시스템을 쓰는 것은 SSO, KDC와 티켓을 쓰는 대칭키 기반 인증은 커버로스(Kerberos), 비밀번호 대신 접근 토큰으로 권한을 위임하는 것은 OAuth이다. 커버로스는 공개키가 아니라 대칭키를 쓴다는 점도 자주 묻는다.",
   "difficulty": 2
  },
  {
   "id": "gp3-u05-c03-q3",
   "conceptId": "gp3-u05-c03",
   "type": "short",
   "stem": "접근통제 정책에 대한 설명이다. ①~③에 해당하는 정책을 영문 약어로 쓰시오.\n\n① 객체의 소유자가 주체의 신분(ID)이나 소속 그룹에 따라 접근 권한을 정하며, 권한을 가진 주체가 다른 주체에게 권한을 넘겨줄 수 있다.\n② 객체에 붙은 보안 레이블과 주체의 보안 등급을 비교해 시스템이 접근을 강제로 통제하며, 소유자라도 임의로 바꿀 수 없다.\n③ 사용자 개인이 아니라 사용자가 맡은 직무(역할)에 권한을 부여하므로, 인사이동 때 역할만 바꾸면 된다.",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "DAC",
     "Discretionary Access Control",
     "임의적 접근통제"
    ],
    [
     "MAC",
     "Mandatory Access Control",
     "강제적 접근통제"
    ],
    [
     "RBAC",
     "Role-Based Access Control",
     "Role Based Access Control",
     "역할 기반 접근통제"
    ]
   ],
   "explanation": "소유자 재량으로 신분 기반 권한을 주는 것은 DAC, 보안 레이블과 등급으로 시스템이 강제하는 것은 MAC, 역할에 권한을 주는 것은 RBAC이다. 여기서 MAC는 네트워크의 MAC 주소가 아니라 Mandatory Access Control의 약어이다.",
   "difficulty": 2
  },
  {
   "id": "gp3-u05-c03-q4",
   "conceptId": "gp3-u05-c03",
   "type": "mc",
   "stem": "다음 설명에 해당하는 보안 솔루션은?\n\n방화벽·IDS 같은 보안 장비뿐 아니라 서버, 네트워크 장비, 데이터베이스, 애플리케이션의 로그까지 수집해 상관 분석하고 실시간으로 경보하며, 장기간 보관한 데이터로 사고 조사와 규정 준수 보고를 지원한다.",
   "choices": [
    "SIEM",
    "NAC",
    "DLP",
    "IPS"
   ],
   "answer": 0,
   "explanation": "다양한 시스템의 로그를 모아 상관 분석과 실시간 경보, 사고 조사를 지원하는 것은 SIEM(Security Information and Event Management)이다. NAC는 접속하려는 단말의 보안 정책 준수를 검사하고, DLP는 중요 데이터의 외부 유출을 막으며, IPS는 인라인에서 침입을 차단한다.",
   "difficulty": 2
  },
  {
   "id": "gp3-u05-c03-q5",
   "conceptId": "gp3-u05-c03",
   "type": "mc",
   "stem": "침입 탐지 시스템(IDS)의 탐지 방식 중, 미리 파악해 둔 정상 행위의 기준에서 벗어난 행위를 침입으로 판단하는 방식으로, 알려지지 않은 새로운 공격도 탐지할 수 있지만 정상 행위를 공격으로 잘못 판단하는 오탐이 많은 것은?",
   "choices": [
    "오용 탐지(Misuse Detection)",
    "패킷 필터링(Packet Filtering)",
    "이상 탐지(Anomaly Detection)",
    "시그니처 기반 탐지(Signature-based Detection)"
   ],
   "answer": 2,
   "explanation": "정상 행위에서 벗어난 것을 잡는 방식은 이상 탐지(Anomaly Detection)로, 새로운 공격을 잡을 수 있는 대신 오탐이 많다. 오용 탐지는 알려진 공격 패턴(시그니처)과 비교하는 방식이라 시그니처 기반 탐지와 같은 말이며 새로운 공격은 탐지하지 못한다. 패킷 필터링은 방화벽의 검사 방식이다.",
   "difficulty": 2
  }
 ]
}
);
