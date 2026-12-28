window.BB_CONTENT.push(
{
 "file": "gw3-c",
 "concepts": [
  {
   "id": "gw3-u03-c05",
   "summary": "준비 상태의 프로세스 중 어느 것에 CPU를 줄지 정하는 방법이다. 선점·비선점 구분, FCFS·SJF·HRN·RR·SRT·MLQ·MFQ의 특징, HRN 공식, 평균 대기·반환 시간 계산이 자주 출제된다.",
   "body": "## 프로세스 스케줄링이란\n프로세스 스케줄링(Process Scheduling)은 준비(Ready) 상태에 있는 여러 프로세스 가운데 어느 프로세스에 CPU를 할당할지 정하는 일이다. 좋은 스케줄링은 CPU 이용률과 처리량(Throughput)을 높이고, 반환 시간·대기 시간·응답 시간을 줄이며, 어떤 프로세스도 무한정 기다리지 않게 한다.\n\n## 비선점과 선점\n| 구분 | 비선점(Non-preemptive) | 선점(Preemptive) |\n|---|---|---|\n| 의미 | CPU를 받은 프로세스가 끝나거나 스스로 내놓을 때까지 빼앗지 않는다 | 운영체제가 실행 중인 프로세스의 CPU를 빼앗아 다른 프로세스에 줄 수 있다 |\n| 장점 | 문맥 교환이 적고 처리 시간을 예측하기 쉽다 | 급하거나 짧은 작업을 빨리 처리한다. 시분할·실시간 시스템에 적합하다 |\n| 단점 | 짧은 작업이 긴 작업 뒤에서 오래 기다릴 수 있다 | 문맥 교환 오버헤드가 커진다 |\n| 대표 기법 | FCFS, SJF, HRN, 우선순위 | RR, SRT, 다단계 큐(MLQ), 다단계 피드백 큐(MFQ) |\n\n> 우선순위 기법은 더 높은 우선순위가 도착하면 CPU를 빼앗는 선점형으로도 구현할 수 있다. 분류 문제에서 선점형을 고르라고 하면 RR·SRT·MLQ·MFQ를 먼저 떠올린다.\n\n## 비선점 기법\n- **FCFS(First Come First Served, = FIFO)**: 준비 큐에 도착한 순서대로 처리한다. 가장 단순하지만 긴 작업 뒤에 짧은 작업이 줄을 서면 평균 대기 시간이 길어진다.\n- **SJF(Shortest Job First)**: 실행(서비스) 시간이 가장 짧은 작업부터 처리한다. 작업들이 함께 대기하고 있을 때 평균 대기 시간을 가장 짧게 만든다. 대신 실행 시간이 긴 작업은 계속 밀려 기아(Starvation)가 생길 수 있다.\n- **HRN(Highest Response-ratio Next)**: SJF의 기아 문제를 보완한 기법이다. 아래 값이 **큰** 프로세스부터 실행한다. 기다린 시간이 길수록 값이 커지므로 오래 기다린 긴 작업도 결국 실행된다.\n- **우선순위(Priority)**: 프로세스마다 우선순위를 주고 높은 것부터 실행한다. 우선순위가 낮은 프로세스는 기아가 생길 수 있다.\n\n```\nHRN 우선순위 = (대기 시간 + 서비스 시간) / 서비스 시간\n```\n\n## 선점 기법\n- **RR(Round Robin)**: 도착 순서대로 정해진 시간 할당량(Time Quantum, Time Slice)만큼만 실행하고, 끝나지 않으면 준비 큐 맨 뒤로 보낸다. 시분할 시스템에 쓰인다. 할당량이 너무 크면 FCFS와 같아지고, 너무 작으면 문맥 교환이 잦아져 오버헤드가 커진다.\n- **SRT(Shortest Remaining Time)**: SJF의 선점형이다. 실행 중이라도 남은 실행 시간이 더 짧은 프로세스가 도착하면 CPU를 넘긴다.\n- **MLQ(Multi-Level Queue, 다단계 큐)**: 프로세스를 성격(시스템·대화형·일괄 처리 등)에 따라 여러 준비 큐로 나누고, 큐마다 우선순위와 스케줄링 방식을 따로 정한다. 프로세스는 다른 큐로 옮겨 가지 않으며, 상위 큐가 비어야 하위 큐가 실행된다.\n- **MFQ(Multi-level Feedback Queue, 다단계 피드백 큐)**: 큐 사이 이동을 허용한다. 새 프로세스는 최상위 큐에 들어가고, 할당 시간을 다 쓰면 한 단계 아래 큐로 내려간다. 하위 큐일수록 시간 할당량이 크고, 가장 아래 큐는 보통 RR(또는 FCFS)로 처리한다.\n\n## 기아와 에이징\n기아(Starvation)는 특정 프로세스가 우선순위에서 계속 밀려 CPU를 무한정 받지 못하는 상태다. 에이징(Aging)은 오래 기다린 프로세스의 우선순위를 점점 높여 기아를 막는 기법이다. HRN은 공식에 대기 시간이 들어 있어 에이징과 같은 효과를 낸다. FCFS와 RR은 모든 프로세스가 결국 차례를 받으므로 기아가 생기지 않는다.\n\n## 시간 계산 공식\n- 반환 시간(Turnaround Time) = 종료 시각 − 도착 시각 (= 실행 시간 + 대기 시간)\n- 대기 시간(Waiting Time) = 반환 시간 − 실행 시간\n- 평균 = 각 프로세스 값의 합 ÷ 프로세스 수\n\n## 계산 예시\n| 프로세스 | 도착 시각 | 실행 시간 |\n|---|---|---|\n| P1 | 0 | 6 |\n| P2 | 1 | 4 |\n| P3 | 2 | 2 |\n| P4 | 3 | 3 |\n\n- **FCFS**: P1(0~6) → P2(6~10) → P3(10~12) → P4(12~15). 대기 시간은 P1 0, P2 5, P3 8, P4 9이므로 평균 22 ÷ 4 = 5.5이다.\n- **SJF**: 시각 0에는 P1만 있으므로 P1(0~6)을 끝까지 실행한다. 시각 6에 P2(4)·P3(2)·P4(3)가 기다리므로 짧은 순서로 P3(6~8) → P4(8~11) → P2(11~15). 대기 시간은 P1 0, P2 10, P3 4, P4 5이므로 평균 19 ÷ 4 = 4.75이다.\n- **HRN**: 시각 6에서 P2 = (5+4)/4 = 2.25, P3 = (4+2)/2 = 3, P4 = (3+3)/3 = 2이므로 값이 가장 큰 P3가 먼저 실행된다.\n\n```fig 본문 예시의 간트 차트: FCFS는 도착 순서, SJF는 시각 6부터 실행 시간이 짧은 순서로 실행한다\n<svg viewBox=\"0 0 380 158\">\n  <text class=\"t-l t-b\" x=\"24\" y=\"14\">FCFS</text>\n  <text class=\"t-r t-sm t-pencil\" x=\"354\" y=\"14\">평균 대기 시간 5.5</text>\n  <rect class=\"f-soft\" x=\"24\" y=\"26\" width=\"132\" height=\"28\"/><text x=\"90\" y=\"40\">P1</text>\n  <rect class=\"f-blue\" x=\"156\" y=\"26\" width=\"88\" height=\"28\"/><text x=\"200\" y=\"40\">P2</text>\n  <rect class=\"f-ok\" x=\"244\" y=\"26\" width=\"44\" height=\"28\"/><text x=\"266\" y=\"40\">P3</text>\n  <rect class=\"f-mark\" x=\"288\" y=\"26\" width=\"66\" height=\"28\"/><text x=\"321\" y=\"40\">P4</text>\n  <text class=\"t-sm t-pencil\" x=\"24\" y=\"66\">0</text><text class=\"t-sm t-pencil\" x=\"156\" y=\"66\">6</text><text class=\"t-sm t-pencil\" x=\"244\" y=\"66\">10</text><text class=\"t-sm t-pencil\" x=\"288\" y=\"66\">12</text><text class=\"t-sm t-pencil\" x=\"354\" y=\"66\">15</text>\n  <text class=\"t-l t-b\" x=\"24\" y=\"92\">SJF</text>\n  <text class=\"t-r t-sm t-pencil\" x=\"354\" y=\"92\">평균 대기 시간 4.75</text>\n  <rect class=\"f-soft\" x=\"24\" y=\"104\" width=\"132\" height=\"28\"/><text x=\"90\" y=\"118\">P1</text>\n  <rect class=\"f-ok\" x=\"156\" y=\"104\" width=\"44\" height=\"28\"/><text x=\"178\" y=\"118\">P3</text>\n  <rect class=\"f-mark\" x=\"200\" y=\"104\" width=\"66\" height=\"28\"/><text x=\"233\" y=\"118\">P4</text>\n  <rect class=\"f-blue\" x=\"266\" y=\"104\" width=\"88\" height=\"28\"/><text x=\"310\" y=\"118\">P2</text>\n  <text class=\"t-sm t-pencil\" x=\"24\" y=\"144\">0</text><text class=\"t-sm t-pencil\" x=\"156\" y=\"144\">6</text><text class=\"t-sm t-pencil\" x=\"200\" y=\"144\">8</text><text class=\"t-sm t-pencil\" x=\"266\" y=\"144\">11</text><text class=\"t-sm t-pencil\" x=\"354\" y=\"144\">15</text>\n</svg>\n```\n\n```sim sched\n{\"procs\": [[0, 6], [1, 4], [2, 2], [3, 3]], \"q\": 2}\n```\n\n> 계산 문제는 먼저 간트 차트(시간 막대)를 그린 뒤 종료 시각 → 반환 시간 → 대기 시간 순서로 구하면 실수가 줄어든다.",
   "keyPoints": [
    "비선점: FCFS·SJF·HRN·우선순위 / 선점: RR·SRT·MLQ·MFQ",
    "HRN 우선순위 = (대기 시간 + 서비스 시간) / 서비스 시간이며, 값이 클수록 먼저 실행한다",
    "SRT는 SJF의 선점형이고, RR은 시간 할당량만큼 돌아가며 실행한다(할당량이 너무 크면 FCFS와 같아진다)",
    "반환 시간 = 종료 시각 − 도착 시각, 대기 시간 = 반환 시간 − 실행 시간",
    "에이징은 오래 기다린 프로세스의 우선순위를 높여 기아(Starvation)를 막는다",
    "MFQ는 할당 시간을 다 쓴 프로세스를 하위 큐로 내리는 등 큐 사이 이동을 허용하고, MLQ는 이동을 허용하지 않는다"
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
     "title": "Wikipedia - Multilevel feedback queue",
     "url": "https://en.wikipedia.org/wiki/Multilevel_feedback_queue"
    }
   ]
  },
  {
   "id": "gw3-u03-c06",
   "summary": "둘 이상의 프로세스가 서로의 자원을 기다리며 멈추는 교착상태의 4가지 발생 조건, 예방·회피(은행원 알고리즘)·발견·회복, 그리고 상호 배제를 구현하는 세마포어를 다룬다.",
   "body": "## 교착상태(Deadlock)란\n교착상태는 둘 이상의 프로세스가 서로 상대방이 가진 자원을 기다리면서 아무도 진행하지 못하고 무한정 대기하는 상태다. 예를 들어 P1은 프린터를 가진 채 스캐너를 기다리고, P2는 스캐너를 가진 채 프린터를 기다리면 두 프로세스는 영원히 멈춘다.\n\n```fig 본문 예의 교착상태: P1과 P2가 서로 상대가 가진 자원을 기다려 대기가 원형으로 이어진다\n<svg viewBox=\"0 0 380 230\">\n  <rect class=\"f-soft\" x=\"150\" y=\"20\" width=\"80\" height=\"32\"/><text x=\"190\" y=\"36\">프린터</text>\n  <rect class=\"f-soft\" x=\"150\" y=\"178\" width=\"80\" height=\"32\"/><text x=\"190\" y=\"194\">스캐너</text>\n  <circle class=\"f-blue\" cx=\"70\" cy=\"115\" r=\"26\"/><text class=\"t-b\" x=\"70\" y=\"115\">P1</text>\n  <circle class=\"f-blue\" cx=\"310\" cy=\"115\" r=\"26\"/><text class=\"t-b\" x=\"310\" y=\"115\">P2</text>\n  <line x1=\"150\" y1=\"44\" x2=\"90\" y2=\"97\" marker-end=\"url(#bb-ar)\"/>\n  <text class=\"t-r t-sm\" x=\"110\" y=\"60\">가짐</text>\n  <line class=\"dash\" x1=\"90\" y1=\"133\" x2=\"149\" y2=\"185\" marker-end=\"url(#bb-ar)\"/>\n  <text class=\"t-r t-sm\" x=\"110\" y=\"172\">기다림</text>\n  <line x1=\"230\" y1=\"186\" x2=\"290\" y2=\"133\" marker-end=\"url(#bb-ar)\"/>\n  <text class=\"t-l t-sm\" x=\"270\" y=\"172\">가짐</text>\n  <line class=\"dash\" x1=\"290\" y1=\"97\" x2=\"231\" y2=\"45\" marker-end=\"url(#bb-ar)\"/>\n  <text class=\"t-l t-sm\" x=\"270\" y=\"60\">기다림</text>\n  <text class=\"t-b t-red\" x=\"190\" y=\"115\">환형 대기</text>\n</svg>\n```\n\n> 기아(Starvation)는 다른 프로세스는 계속 진행되는데 특정 프로세스만 자원을 받지 못하는 상태로, 교착상태와 구분한다.\n\n## 발생 조건 4가지\n아래 네 조건이 **모두 동시에** 성립해야 교착상태가 발생할 수 있다. 하나라도 성립하지 않으면 교착상태는 생기지 않는다.\n\n| 조건 | 의미 |\n|---|---|\n| 상호 배제(Mutual Exclusion) | 자원을 한 번에 한 프로세스만 사용할 수 있다 |\n| 점유와 대기(Hold and Wait) | 자원을 가진 채로 다른 프로세스가 가진 자원을 추가로 기다린다 |\n| 비선점(Non-preemption) | 다른 프로세스가 가진 자원을 강제로 빼앗을 수 없고, 가진 프로세스가 스스로 내놓아야 한다 |\n| 환형 대기(Circular Wait) | 프로세스들이 원형으로 꼬리를 물고 다음 프로세스의 자원을 기다린다 |\n\n## 해결 방법\n| 방법 | 내용 |\n|---|---|\n| 예방(Prevention) | 4조건 중 하나를 미리 부정해 교착상태가 생길 수 없게 한다. 자원 낭비가 크다 |\n| 회피(Avoidance) | 자원을 줄 때마다 안전한지 검사해 교착상태를 피해 간다. 대표가 은행원 알고리즘이다 |\n| 발견(Detection) | 교착상태를 허용하고, 자원 할당 그래프 등을 검사해 발생 여부를 찾아낸다 |\n| 회복(Recovery) | 발견된 교착상태를 프로세스 종료나 자원 선점(빼앗아 다른 프로세스에 할당)으로 풀어낸다 |\n\n### 예방: 조건별 부정 방법\n- 상호 배제 부정: 자원을 공유할 수 있게 만든다. 프린터처럼 본질적으로 공유가 안 되는 자원이 많아 현실적으로 어렵다.\n- 점유와 대기 부정: 필요한 자원을 실행 전에 한꺼번에 요청해 받거나, 자원을 하나도 갖지 않았을 때만 요청하게 한다.\n- 비선점 부정: 자원을 가진 프로세스의 추가 요청이 바로 받아들여지지 않으면 가진 자원을 모두 반납하게 한다.\n- 환형 대기 부정: 모든 자원에 고유 번호를 매기고 번호가 커지는 순서로만 요청하게 한다.\n\n### 회피: 은행원 알고리즘(Banker's Algorithm)\n다익스트라(Dijkstra)가 제안했다. 각 프로세스의 최대 요구량(Max)을 미리 알고, 자원을 할당한 뒤에도 시스템이 **안전 상태(Safe State)**를 유지할 때만 할당한다. 안전 상태는 모든 프로세스가 차례로 필요한 자원을 받아 끝낼 수 있는 순서(안전 순서)가 하나 이상 있는 상태다.\n\n- 추가 필요량(Need) = 최대 요구량(Max) − 현재 할당량(Allocation)\n- 가용 자원으로 Need를 채울 수 있는 프로세스를 골라 끝났다고 보고, 그 프로세스의 할당량을 가용 자원에 돌려준다. 이를 반복해 모두 끝낼 수 있으면 안전 상태다.\n\n예: 같은 종류의 자원이 총 12개이다.\n\n| 프로세스 | Max | Allocation | Need |\n|---|---|---|---|\n| P1 | 9 | 4 | 5 |\n| P2 | 4 | 3 | 1 |\n| P3 | 6 | 2 | 4 |\n\n가용 자원은 12 − (4+3+2) = 3이다. P2(Need 1) 완료 → 가용 6 → P3(Need 4) 완료 → 가용 8 → P1(Need 5) 완료. 안전 순서 P2 → P3 → P1이 있으므로 안전 상태다. 처음에 P1(Need 5)이나 P3(Need 4)를 고르면 가용 3으로는 채울 수 없다.\n\n## 상호 배제와 세마포어\n임계 구역(Critical Section)은 공유 변수·파일 같은 공유 자원에 접근하는 코드 구간이다. 상호 배제(Mutual Exclusion)는 한 프로세스가 임계 구역에 있는 동안 다른 프로세스가 들어오지 못하게 하는 것이다.\n\n- 소프트웨어 기법: 데커(Dekker) 알고리즘, 피터슨(Peterson) 알고리즘, 램포트(Lamport)의 빵집(Bakery) 알고리즘\n- 하드웨어 기법: 인터럽트 금지, Test-and-Set 명령\n- 동기화 도구: 세마포어, 모니터\n\n**세마포어(Semaphore)**는 다익스트라가 고안한 동기화 도구로, 정수 변수 S와 두 연산 P·V로 이루어진다.\n\n| 연산 | 다른 이름 | 동작 |\n|---|---|---|\n| P | wait (네덜란드어 Proberen, 시도) | 임계 구역에 들어가기 전에 수행한다. S가 0보다 크면 1 감소시키고 진입, 0이면 대기한다 |\n| V | signal (네덜란드어 Verhogen, 증가) | 임계 구역에서 나올 때 수행한다. 대기 중인 프로세스를 깨우거나 S를 1 증가시킨다 |\n\nP와 V는 실행 도중 다른 프로세스가 끼어들 수 없는 원자적(Atomic) 연산이어야 한다. 값이 0과 1만 갖는 이진 세마포어와, 사용 가능한 자원 개수만큼 값을 갖는 계수 세마포어가 있다.\n\n**모니터(Monitor)**는 공유 자원과 그것을 다루는 프로시저를 하나로 묶고, 한 시점에 하나의 프로세스(스레드)만 모니터 안의 프로시저를 실행하게 하는 동기화 구조다.\n\n> 암기: 발생 조건 \"상·점·비·환\", 해결 \"예방·회피·발견·회복\", 은행원 알고리즘 = 회피.",
   "keyPoints": [
    "교착상태 발생 조건: 상호 배제, 점유와 대기, 비선점, 환형 대기 — 네 조건이 모두 성립해야 발생한다",
    "예방은 4조건 중 하나를 부정한다. 환형 대기는 자원에 번호를 매겨 순서대로만 요청하게 해 막는다",
    "은행원 알고리즘(다익스트라)은 회피 기법이며, 안전 상태가 유지될 때만 자원을 할당한다. Need = Max − Allocation",
    "회복은 교착상태에 빠진 프로세스를 종료하거나 자원을 선점해 다른 프로세스에 준다",
    "세마포어: P(wait)는 값 감소 또는 대기, V(signal)는 깨우기 또는 값 증가이며, 원자적으로 실행된다"
   ],
   "sources": [
    {
     "title": "위키백과 - 교착 상태",
     "url": "https://ko.wikipedia.org/wiki/교착_상태"
    },
    {
     "title": "Wikipedia - Banker's algorithm",
     "url": "https://en.wikipedia.org/wiki/Banker%27s_algorithm"
    },
    {
     "title": "위키백과 - 세마포어",
     "url": "https://ko.wikipedia.org/wiki/세마포어"
    }
   ]
  },
  {
   "id": "gw3-u03-c07",
   "summary": "운영체제가 프로그램에 넘겨주는 환경변수(Windows는 %변수%, UNIX/Linux는 $변수), 셸 스크립트의 기본 문법, chmod·chown·ps·grep 같은 주요 UNIX/Linux 명령어의 기능을 다룬다.",
   "body": "## 환경변수(Environment Variable)\n환경변수는 운영체제가 실행되는 프로세스에 넘겨주는 `이름=값` 형태의 설정값이다. 대표적으로 `PATH`는 명령어를 입력했을 때 실행 파일을 찾아볼 디렉터리 목록이다.\n\n### Windows\n- 표시·설정: `set`을 인수 없이 실행하면 현재 환경변수 전체를 보여 주고, `set 변수=값`으로 설정한다.\n- 참조: 변수 이름을 `%`로 감싼다. 예) `echo %PATH%`\n\n| 변수 | 의미 |\n|---|---|\n| PATH | 실행 파일 검색 경로 |\n| SystemRoot (= windir) | Windows가 설치된 폴더 (보통 C:\\Windows) |\n| SystemDrive | Windows가 설치된 드라이브 (보통 C:) |\n| USERNAME / USERPROFILE | 현재 사용자 이름 / 사용자 프로필 폴더 |\n| COMPUTERNAME | 컴퓨터 이름 |\n| TEMP, TMP | 임시 파일 폴더 |\n| ComSpec | 명령 프롬프트(cmd.exe) 경로 |\n| ProgramFiles | 프로그램이 설치되는 기본 폴더 |\n\n### UNIX/Linux\n- 표시: `env`, `printenv`는 환경변수를, `set`은 셸 변수까지 보여 준다.\n- 설정: sh·bash 계열은 `export 변수=값`, csh 계열은 `setenv 변수 값`을 쓴다.\n- 참조: 변수 이름 앞에 `$`를 붙인다. 예) `echo $HOME`\n\n| 변수 | 의미 |\n|---|---|\n| HOME | 사용자의 홈(로그인) 디렉터리 |\n| PATH | 실행 파일 검색 경로 (콜론 : 으로 구분) |\n| USER, LOGNAME | 로그인한 사용자 이름 |\n| SHELL | 사용자의 로그인 셸 경로 |\n| PWD | 현재 작업 디렉터리 |\n| LANG | 언어(로캘) 설정 |\n| TERM | 터미널 종류 |\n\n## 셸 스크립트(Shell Script)\n셸 명령어를 파일에 적어 두고 차례로 실행하게 만든 프로그램이다. 첫 줄의 `#!/bin/bash`(셔뱅, shebang)는 이 파일을 실행할 셸을 지정한다. `chmod +x a.sh`로 실행 권한을 준 뒤 `./a.sh`로 실행하거나, `bash a.sh`처럼 셸에 파일을 넘겨 실행한다.\n\n| 문법 | 예와 의미 |\n|---|---|\n| 변수 대입 (= 양옆에 공백 없음) | `name=kim` |\n| 변수 참조 | `echo $name` |\n| 위치 매개변수 | `$0` 스크립트 이름, `$1`~`$9` 인수, `$#` 인수 개수, `$@` 모든 인수 |\n| 종료 상태 | `$?` 직전 명령의 종료 상태 (0이면 성공) |\n| 산술 연산 | `$((a + 1))` |\n| 조건문 | `if [ 조건 ]; then … elif [ 조건 ]; then … else … fi` |\n| 반복문 | `for i in 1 2 3; do … done`, `while [ 조건 ]; do … done` |\n| 선택문 | `case $x in 패턴) … ;; esac` |\n| 수치 비교 | `-eq` 같다, `-ne` 다르다, `-gt` 크다, `-ge` 크거나 같다, `-lt` 작다, `-le` 작거나 같다 |\n\n```\n#!/bin/bash\nn=$1\nif [ $n -ge 60 ]; then\n  echo \"pass\"\nelse\n  echo \"fail\"\nfi\n```\n\n위 파일을 `bash score.sh 75`로 실행하면 `$1`이 75이므로 pass가 출력된다.\n\n## 주요 UNIX/Linux 명령어\n| 명령어 | 기능 |\n|---|---|\n| ls | 디렉터리의 파일 목록 표시 |\n| cd / pwd | 디렉터리 이동 / 현재 디렉터리 경로 표시 |\n| cat | 파일 내용 출력 |\n| cp / mv / rm | 파일 복사 / 이동·이름 변경 / 삭제 |\n| mkdir / rmdir | 디렉터리 생성 / 빈 디렉터리 삭제 |\n| chmod | 파일 접근 권한 변경 |\n| chown | 파일 소유자(와 그룹) 변경 |\n| chgrp | 파일 그룹 변경 |\n| ps | 현재 프로세스 상태 표시 |\n| kill | 프로세스에 시그널을 보냄 (주로 종료) |\n| grep | 파일에서 패턴과 일치하는 줄 검색 |\n| find | 조건에 맞는 파일 찾기 |\n| fork | 현재 프로세스를 복제해 새 자식 프로세스를 만드는 시스템 호출 |\n| uname | 시스템(커널) 정보 표시 |\n| mount | 파일 시스템을 디렉터리에 연결 |\n\n## chmod 권한 표기\n권한은 소유자(u)·그룹(g)·기타 사용자(o) 순서로, 읽기 r = 4, 쓰기 w = 2, 실행 x = 1을 더한 값을 8진수 한 자리씩 쓴다.\n\n- `chmod 754 a.sh` → 소유자 7(rwx), 그룹 5(r-x), 기타 4(r--) → `rwxr-xr--`\n- 기호 방식: `chmod u+x a.sh`(소유자에 실행 권한 추가), `chmod go-w a.sh`(그룹·기타의 쓰기 권한 제거), `a`는 모든 사용자\n\n> 환경변수 참조는 Windows가 %PATH%, UNIX/Linux가 $PATH. 권한 숫자는 r=4, w=2, x=1.",
   "keyPoints": [
    "Windows는 set으로 환경변수를 표시·설정하고 %변수명%으로 참조한다 (PATH, SystemRoot, USERNAME 등)",
    "UNIX/Linux는 env·printenv로 표시, export(bash)·setenv(csh)로 설정, $변수명으로 참조한다 (HOME, PATH, SHELL 등)",
    "셸 스크립트 첫 줄은 #!/bin/bash, $1은 첫 번째 인수, $#은 인수 개수, $?는 직전 명령의 종료 상태",
    "chmod는 권한 변경, chown은 소유자 변경, ps는 프로세스 상태, grep은 패턴 검색, fork는 새 프로세스 생성",
    "chmod 754 = rwxr-xr-- (r=4, w=2, x=1, 소유자·그룹·기타 순)"
   ],
   "sources": [
    {
     "title": "Microsoft Learn - set (Windows commands)",
     "url": "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/set_1"
    },
    {
     "title": "Linux man-pages - environ(7)",
     "url": "https://man7.org/linux/man-pages/man7/environ.7.html"
    },
    {
     "title": "Linux man-pages - chmod(1)",
     "url": "https://man7.org/linux/man-pages/man1/chmod.1.html"
    }
   ]
  },
  {
   "id": "gw3-u03-c08",
   "summary": "서로 다른 시스템이 통신하도록 통신 과정을 7단계로 나눈 OSI 참조 모델의 계층별 기능, 데이터 단위(PDU), 대표 프로토콜과 계층별 네트워크 장비, TCP/IP 4계층과의 대응을 다룬다.",
   "body": "## OSI 참조 모델이란\nOSI(Open Systems Interconnection) 참조 모델은 국제표준화기구(ISO)가 1984년에 ISO 7498로 발표한 통신 표준 모델이다. 서로 다른 제조사의 시스템끼리도 통신할 수 있도록 통신 과정을 7개 계층으로 나누고, 각 계층이 맡을 기능을 정의했다. 계층을 나누면 한 계층을 바꿔도 다른 계층에 영향이 적고, 문제가 생긴 위치를 찾기 쉽다.\n\n## 계층별 기능과 데이터 단위\n| 계층 | 주요 기능 | PDU | 대표 프로토콜 |\n|---|---|---|---|\n| 7 응용(Application) | 사용자·응용 프로그램이 네트워크 서비스를 이용하는 창구 | 데이터(메시지) | HTTP, FTP, SMTP, Telnet, DNS, SNMP |\n| 6 표현(Presentation) | 데이터 표현 형식 처리: 코드 변환(예: EBCDIC↔ASCII), 암호화, 압축 | 데이터 | - |\n| 5 세션(Session) | 송수신 측 사이의 연결(세션) 설정·유지·종료, 대화 제어(전이중·반이중), 동기점(체크포인트)을 두어 오류 시 그 지점부터 복구 | 데이터 | - |\n| 4 전송(Transport) | 종단 간(End-to-End) 신뢰성 있는 전송, 오류 제어·흐름 제어, 분할과 재조립, 포트 번호로 프로세스 구분 | 세그먼트 | TCP, UDP |\n| 3 네트워크(Network) | 논리 주소(IP 주소) 지정, 경로 설정(라우팅), 여러 네트워크를 거쳐 패킷 전달 | 패킷 | IP, ICMP, IGMP |\n| 2 데이터 링크(Data Link) | 직접 연결된 인접 노드 사이의 프레임 전송, 물리 주소(MAC 주소), 오류 검출·흐름 제어 | 프레임 | 이더넷(IEEE 802.3), HDLC, PPP |\n| 1 물리(Physical) | 비트를 전기·광 신호로 바꾸어 전송, 케이블·커넥터 등 전기적·기계적 규격 | 비트 | RS-232C |\n\n- 하위 계층에서 상위 계층 순서: 물리 → 데이터 링크 → 네트워크 → 전송 → 세션 → 표현 → 응용\n- 데이터 링크 계층은 IEEE 802 표준에서 LLC(논리 링크 제어)와 MAC(매체 접근 제어) 부계층으로 나뉜다.\n\n## 캡슐화\n보내는 쪽은 응용 계층에서 아래로 내려가며 각 계층이 자기 제어 정보(헤더)를 붙인다. 이를 캡슐화(Encapsulation)라 한다. 데이터 링크 계층은 오류 검출용 트레일러도 붙인다. 받는 쪽은 아래에서 위로 올라가며 헤더를 하나씩 떼어 낸다(역캡슐화).\n\n```sim encap\n{}\n```\n\n## 계층별 네트워크 장비\n| 장비 | 동작 계층 | 역할 |\n|---|---|---|\n| 리피터(Repeater) | 물리 | 약해진 신호를 재생·증폭해 전송 거리를 늘린다 |\n| 허브(Hub) | 물리 | 여러 포트를 가진 리피터. 받은 신호를 모든 포트로 내보낸다 |\n| 브리지(Bridge) | 데이터 링크 | MAC 주소를 보고 프레임을 전달하며 두 LAN을 연결한다 |\n| 스위치(L2 Switch) | 데이터 링크 | 포트마다 브리지 기능을 하는 장비. MAC 주소로 목적지 포트에만 전달한다 |\n| 라우터(Router) | 네트워크 | IP 주소를 보고 최적 경로를 골라 서로 다른 네트워크 사이에 패킷을 전달한다 |\n| 게이트웨이(Gateway) | 상위 계층까지 | 프로토콜 구조가 서로 다른 네트워크를 연결하고 프로토콜을 변환한다 |\n\n## TCP/IP 4계층과의 대응\n| TCP/IP 계층 | 대응하는 OSI 계층 | 예 |\n|---|---|---|\n| 응용(Application) | 응용·표현·세션 | HTTP, FTP, SMTP, DNS |\n| 전송(Transport) | 전송 | TCP, UDP |\n| 인터넷(Internet) | 네트워크 | IP, ICMP, IGMP |\n| 네트워크 액세스(Network Access, 링크) | 데이터 링크·물리 | 이더넷 |\n\n> 암기: 아래부터 \"물·데·네·전·세·표·응\", PDU는 비트 → 프레임 → 패킷 → 세그먼트 → 데이터. 라우팅은 네트워크 계층, 종단 간 신뢰성은 전송 계층, 암호화·압축은 표현 계층.",
   "keyPoints": [
    "OSI 7계층(아래부터): 물리, 데이터 링크, 네트워크, 전송, 세션, 표현, 응용",
    "PDU: 물리 비트, 데이터 링크 프레임, 네트워크 패킷, 전송 세그먼트, 상위 계층 데이터",
    "네트워크 계층은 IP 주소 지정과 경로 설정(라우팅), 전송 계층은 종단 간 신뢰성·흐름 제어(TCP, UDP)",
    "표현 계층은 코드 변환·암호화·압축, 세션 계층은 대화 제어와 동기점",
    "장비: 리피터·허브(물리), 브리지·스위치(데이터 링크), 라우터(네트워크), 게이트웨이(프로토콜이 다른 망 연결)",
    "TCP/IP 4계층: 응용(OSI 5~7), 전송(4), 인터넷(3), 네트워크 액세스(1~2)"
   ],
   "sources": [
    {
     "title": "위키백과 - OSI 모형",
     "url": "https://ko.wikipedia.org/wiki/OSI_모형"
    },
    {
     "title": "Wikipedia - OSI model",
     "url": "https://en.wikipedia.org/wiki/OSI_model"
    }
   ]
  },
  {
   "id": "gw3-u03-c09",
   "summary": "인터넷에서 장치를 구별하는 IP 주소를 다룬다. IPv4 클래스(A~E)와 사설 주소, 서브넷 마스크·CIDR을 이용한 서브네팅 계산, IPv6의 특징과 IPv4/IPv6 전환 기술이 자주 출제된다.",
   "body": "## IPv4 주소\nIPv4 주소는 32비트이며 8비트(옥텟)씩 4부분으로 나눠 10진수와 점으로 쓴다(예: 192.168.10.5). 주소는 네트워크를 구별하는 **네트워크 부분**과 그 안의 장치를 구별하는 **호스트 부분**으로 나뉜다.\n\n## 클래스(Class)\n| 클래스 | 첫 비트 | 첫 옥텟 범위 | 기본 서브넷 마스크 | 용도 |\n|---|---|---|---|---|\n| A | 0 | 0~127 | 255.0.0.0 (/8) | 대규모 네트워크 |\n| B | 10 | 128~191 | 255.255.0.0 (/16) | 중규모 네트워크 |\n| C | 110 | 192~223 | 255.255.255.0 (/24) | 소규모 네트워크 |\n| D | 1110 | 224~239 | 없음 | 멀티캐스트 |\n| E | 1111 | 240~255 | 없음 | 실험·예약용 |\n\n```fig 클래스별 첫 비트(노란 칸)와 기본 서브넷 마스크 기준의 네트워크·호스트 부분 (전체 32비트)\n<svg viewBox=\"0 0 400 210\">\n  <text class=\"t-sm t-pencil\" x=\"100\" y=\"12\">8비트</text><text class=\"t-sm t-pencil\" x=\"180\" y=\"12\">8비트</text><text class=\"t-sm t-pencil\" x=\"260\" y=\"12\">8비트</text><text class=\"t-sm t-pencil\" x=\"340\" y=\"12\">8비트</text>\n  <line class=\"s-pencil w1\" x1=\"60\" y1=\"20\" x2=\"60\" y2=\"26\"/><line class=\"s-pencil w1\" x1=\"140\" y1=\"20\" x2=\"140\" y2=\"26\"/><line class=\"s-pencil w1\" x1=\"220\" y1=\"20\" x2=\"220\" y2=\"26\"/><line class=\"s-pencil w1\" x1=\"300\" y1=\"20\" x2=\"300\" y2=\"26\"/><line class=\"s-pencil w1\" x1=\"380\" y1=\"20\" x2=\"380\" y2=\"26\"/>\n  <text class=\"t-b\" x=\"34\" y=\"41\">A</text>\n  <rect class=\"f-blue\" x=\"70\" y=\"28\" width=\"70\" height=\"26\"/><text class=\"t-sm\" x=\"105\" y=\"41\">네트워크</text>\n  <rect class=\"f-mark\" x=\"60\" y=\"28\" width=\"10\" height=\"26\"/><text class=\"t-sm t-mono\" x=\"65\" y=\"41\">0</text>\n  <rect x=\"140\" y=\"28\" width=\"240\" height=\"26\"/><text class=\"t-sm\" x=\"260\" y=\"41\">호스트</text>\n  <text class=\"t-b\" x=\"34\" y=\"77\">B</text>\n  <rect class=\"f-blue\" x=\"80\" y=\"64\" width=\"140\" height=\"26\"/><text class=\"t-sm\" x=\"150\" y=\"77\">네트워크</text>\n  <rect class=\"f-mark\" x=\"60\" y=\"64\" width=\"20\" height=\"26\"/><text class=\"t-sm t-mono\" x=\"70\" y=\"77\">10</text>\n  <rect x=\"220\" y=\"64\" width=\"160\" height=\"26\"/><text class=\"t-sm\" x=\"300\" y=\"77\">호스트</text>\n  <text class=\"t-b\" x=\"34\" y=\"113\">C</text>\n  <rect class=\"f-blue\" x=\"90\" y=\"100\" width=\"210\" height=\"26\"/><text class=\"t-sm\" x=\"195\" y=\"113\">네트워크</text>\n  <rect class=\"f-mark\" x=\"60\" y=\"100\" width=\"30\" height=\"26\"/><text class=\"t-sm t-mono\" x=\"75\" y=\"113\">110</text>\n  <rect x=\"300\" y=\"100\" width=\"80\" height=\"26\"/><text class=\"t-sm\" x=\"340\" y=\"113\">호스트</text>\n  <text class=\"t-b\" x=\"34\" y=\"149\">D</text>\n  <rect class=\"f-soft\" x=\"100\" y=\"136\" width=\"280\" height=\"26\"/><text class=\"t-sm\" x=\"240\" y=\"149\">멀티캐스트</text>\n  <rect class=\"f-mark\" x=\"60\" y=\"136\" width=\"40\" height=\"26\"/><text class=\"t-sm t-mono\" x=\"80\" y=\"149\">1110</text>\n  <text class=\"t-b\" x=\"34\" y=\"185\">E</text>\n  <rect class=\"f-soft\" x=\"100\" y=\"172\" width=\"280\" height=\"26\"/><text class=\"t-sm\" x=\"240\" y=\"185\">실험·예약용</text>\n  <rect class=\"f-mark\" x=\"60\" y=\"172\" width=\"40\" height=\"26\"/><text class=\"t-sm t-mono\" x=\"80\" y=\"185\">1111</text>\n</svg>\n```\n\n- 127.0.0.0/8은 자기 자신을 가리키는 루프백(Loopback) 주소로 예약되어 있다(예: 127.0.0.1).\n- 사설 IP 주소(RFC 1918): 10.0.0.0/8(10.0.0.0~10.255.255.255), 172.16.0.0/12(172.16.0.0~172.31.255.255), 192.168.0.0/16(192.168.0.0~192.168.255.255). 내부망에서만 쓰며 인터넷에 직접 나가려면 NAT로 공인 주소로 바꿔야 한다.\n\n## 서브넷 마스크와 CIDR\n서브넷 마스크(Subnet Mask)는 네트워크 부분을 1, 호스트 부분을 0으로 표시한 32비트 값이다. IP 주소와 서브넷 마스크를 비트 AND 하면 네트워크 주소가 나온다. CIDR(Classless Inter-Domain Routing)은 1993년부터 클래스 구분을 대신해 쓰는 방식으로, 마스크의 1 개수를 `/24`처럼 주소 뒤에 붙여 적는다.\n\n- 호스트 부분이 모두 0이면 **네트워크 주소**, 모두 1이면 **브로드캐스트 주소**이므로 장치에 줄 수 없다.\n- 사용 가능한 호스트 수 = 2^(호스트 비트 수) − 2\n\n| 프리픽스 | 서브넷 마스크 | 블록 크기(주소 수) | 사용 가능 호스트 |\n|---|---|---|---|\n| /24 | 255.255.255.0 | 256 | 254 |\n| /25 | 255.255.255.128 | 128 | 126 |\n| /26 | 255.255.255.192 | 64 | 62 |\n| /27 | 255.255.255.224 | 32 | 30 |\n| /28 | 255.255.255.240 | 16 | 14 |\n\n## 서브네팅 계산 순서\n1. 나눌 서브넷 수(또는 필요한 호스트 수)에 맞춰 호스트 부분에서 빌릴 비트 수를 정한다. 같은 크기로 4개로 나누려면 2비트(2^2 = 4)를 빌린다.\n2. 블록 크기 = 256 − 마스크의 마지막 옥텟 값 (= 2^남은 호스트 비트 수)\n3. 각 서브넷의 네트워크 주소는 블록 크기의 배수이고, 브로드캐스트 주소는 다음 서브넷 주소 − 1이다.\n\n예: 200.1.1.0/24를 같은 크기 2개로 나누면 /25, 블록 크기 128이다.\n\n| 서브넷 | 네트워크 주소 | 사용 가능 호스트 | 브로드캐스트 |\n|---|---|---|---|\n| 1 | 200.1.1.0 | 200.1.1.1 ~ 200.1.1.126 | 200.1.1.127 |\n| 2 | 200.1.1.128 | 200.1.1.129 ~ 200.1.1.254 | 200.1.1.255 |\n\n## IPv6\nIPv4 주소 고갈을 해결하기 위한 차세대 주소 체계다.\n\n- 주소 길이 **128비트**. 16비트씩 8부분으로 나눠 16진수로 쓰고 콜론(:)으로 구분한다.\n- 표기 축약: 각 부분의 앞쪽 0은 생략할 수 있고, 0으로만 된 부분이 연속되면 `::`로 줄이되 한 주소에 **한 번만** 쓸 수 있다. 예) 2001:0db8:0000:0000:0000:0000:0000:0001 → 2001:db8::1\n- 주소 유형: **유니캐스트**(1:1), **멀티캐스트**(1:그룹 전체), **애니캐스트**(그룹 중 가장 가까운 하나). 브로드캐스트는 없으며 멀티캐스트가 그 역할을 대신한다.\n- 기본 헤더는 40바이트 고정 길이로 단순화했고, 추가 기능은 확장 헤더로 붙인다.\n- 흐름 레이블(Flow Label)로 같은 흐름의 패킷을 구별해 처리할 수 있고, 인증·기밀성을 위한 확장 헤더가 정의되어 있다. 주소 자동 구성을 지원한다.\n- 루프백 주소는 ::1이다.\n\n## IPv4/IPv6 전환 기술\n| 기술 | 내용 |\n|---|---|\n| 듀얼 스택(Dual Stack) | 하나의 장비에 IPv4와 IPv6 프로토콜을 모두 탑재해 상대에 맞춰 사용한다 |\n| 터널링(Tunneling) | IPv6 패킷을 IPv4 헤더로 감싸(캡슐화) IPv4 네트워크를 통과시킨다 |\n| 헤더 변환(Header Translation) | IPv4와 IPv6의 헤더·주소를 서로 바꿔 통신하게 한다 (예: NAT64) |\n\n> 암기: 클래스 첫 옥텟 경계 127/191/223/239. 호스트 수는 2^n − 2. IPv6는 128비트, 브로드캐스트 없음.",
   "keyPoints": [
    "IPv4는 32비트, 클래스 첫 옥텟 범위 A 0~127, B 128~191, C 192~223, D 224~239(멀티캐스트), E 240~255",
    "사설 IP: 10.0.0.0/8, 172.16.0.0/12(172.16~172.31), 192.168.0.0/16",
    "사용 가능 호스트 수 = 2^(호스트 비트) − 2 (네트워크 주소와 브로드캐스트 주소 제외)",
    "블록 크기 = 256 − 마스크 마지막 옥텟, 브로드캐스트 주소 = 다음 서브넷 주소 − 1",
    "IPv6: 128비트, 16비트×8 부분 16진수 표기, 유니캐스트·멀티캐스트·애니캐스트(브로드캐스트 없음)",
    "전환 기술: 듀얼 스택, 터널링(IPv6를 IPv4로 캡슐화), 헤더 변환"
   ],
   "sources": [
    {
     "title": "Wikipedia - Classful network",
     "url": "https://en.wikipedia.org/wiki/Classful_network"
    },
    {
     "title": "RFC 1918 - Address Allocation for Private Internets",
     "url": "https://www.rfc-editor.org/rfc/rfc1918"
    },
    {
     "title": "RFC 4291 - IP Version 6 Addressing Architecture",
     "url": "https://www.rfc-editor.org/rfc/rfc4291"
    }
   ]
  },
  {
   "id": "gw3-u03-c10",
   "summary": "전송 계층의 TCP와 UDP 비교, TCP의 3-way handshake와 흐름·오류·혼잡 제어, 응용 계층 프로토콜의 포트 번호, IP를 돕는 ARP·RARP·ICMP·IGMP의 역할을 다룬다.",
   "body": "## TCP와 UDP\n전송 계층의 대표 프로토콜은 TCP(Transmission Control Protocol)와 UDP(User Datagram Protocol)다.\n\n| 구분 | TCP | UDP |\n|---|---|---|\n| 연결 방식 | 연결 지향형 (전송 전에 연결 설정) | 비연결형 (연결 설정 없이 바로 전송) |\n| 신뢰성 | 확인 응답(ACK)·재전송·순서 보장으로 신뢰성 있는 전송 | 전달과 순서를 보장하지 않음 |\n| 제어 기능 | 흐름 제어, 오류 제어, 혼잡 제어 | 없음 (체크섬으로 오류 검출만) |\n| 헤더 크기 | 20~60바이트 | 8바이트 (출발지 포트, 목적지 포트, 길이, 체크섬) |\n| 속도·부담 | 상대적으로 느리고 부담이 큼 | 빠르고 단순함 |\n| 주 용도 | 웹(HTTP), 파일 전송(FTP), 메일(SMTP), 원격 접속(Telnet, SSH) | DNS 질의, DHCP, SNMP, TFTP, 실시간 음성·영상 |\n\n## 3-way handshake와 연결 종료\nTCP는 데이터를 보내기 전에 세 번의 메시지로 연결을 설정한다.\n\n1. 클라이언트 → 서버: **SYN** (연결 요청, 자신의 시작 순서 번호 전달)\n2. 서버 → 클라이언트: **SYN + ACK** (요청 확인과 서버의 연결 요청)\n3. 클라이언트 → 서버: **ACK** (서버의 요청 확인) → 연결 성립\n\n```fig TCP 3-way handshake: 세 번의 메시지로 연결을 설정한다\n<svg viewBox=\"0 0 360 282\">\n  <rect class=\"f-soft\" x=\"22\" y=\"12\" width=\"96\" height=\"30\"/><text x=\"70\" y=\"27\">클라이언트</text>\n  <rect class=\"f-soft\" x=\"250\" y=\"12\" width=\"80\" height=\"30\"/><text x=\"290\" y=\"27\">서버</text>\n  <line class=\"s-pencil\" x1=\"70\" y1=\"42\" x2=\"70\" y2=\"252\"/>\n  <line class=\"s-pencil\" x1=\"290\" y1=\"42\" x2=\"290\" y2=\"252\"/>\n  <line x1=\"71\" y1=\"64\" x2=\"288\" y2=\"94\" marker-end=\"url(#bb-ar)\"/>\n  <text class=\"t-b\" x=\"180\" y=\"58\">① SYN</text>\n  <text class=\"t-sm t-pencil\" x=\"180\" y=\"102\">연결 요청</text>\n  <line x1=\"289\" y1=\"134\" x2=\"72\" y2=\"164\" marker-end=\"url(#bb-ar)\"/>\n  <text class=\"t-b\" x=\"180\" y=\"128\">② SYN + ACK</text>\n  <text class=\"t-sm t-pencil\" x=\"180\" y=\"173\">요청 확인 + 서버의 연결 요청</text>\n  <line x1=\"71\" y1=\"204\" x2=\"288\" y2=\"234\" marker-end=\"url(#bb-ar)\"/>\n  <text class=\"t-b\" x=\"180\" y=\"198\">③ ACK</text>\n  <text class=\"t-sm t-pencil\" x=\"180\" y=\"242\">서버의 요청 확인</text>\n  <text class=\"t-b t-blue\" x=\"180\" y=\"270\">연결 성립</text>\n</svg>\n```\n\n연결을 끝낼 때는 양쪽이 각각 **FIN**을 보내고 상대가 ACK로 확인하는 과정을 거친다(4-way handshake).\n\n```sim tcp\n{}\n```\n\n## 흐름·오류·혼잡 제어\n| 구분 | 목적 | 대표 기법 |\n|---|---|---|\n| 흐름 제어 | 수신 측이 처리할 수 있는 만큼만 보내게 조절 | 정지-대기(Stop-and-Wait), 슬라이딩 윈도우(Sliding Window: 수신 측이 알려 준 윈도우 크기만큼 확인 응답 없이 연속 전송) |\n| 오류 제어 | 손실·오류가 난 데이터를 다시 보냄(ARQ) | Stop-and-Wait ARQ, Go-Back-N ARQ(오류가 난 프레임부터 그 뒤를 모두 재전송), Selective Repeat ARQ(오류가 난 프레임만 재전송) |\n| 혼잡 제어 | 네트워크가 막히지 않게 송신량 조절 | 느린 시작(Slow Start), 혼잡 회피(Congestion Avoidance), 빠른 재전송(Fast Retransmit), 빠른 회복(Fast Recovery) |\n\n- 느린 시작: 혼잡 윈도우를 작게 시작해 확인 응답을 받을 때마다 늘려, 왕복 시간마다 약 2배씩 빠르게 키운다.\n- 혼잡 회피: 임계값(ssthresh)을 넘으면 왕복 시간마다 약 1세그먼트씩 천천히 늘린다.\n- 빠른 재전송: 중복 ACK를 3번 받으면 타이머를 기다리지 않고 손실된 세그먼트를 바로 다시 보낸다.\n\n> 흐름 제어는 수신 측 보호, 혼잡 제어는 네트워크 보호가 목적이다.\n\n## 응용 계층 프로토콜과 포트 번호\n포트 번호는 한 컴퓨터 안에서 통신하는 프로세스(서비스)를 구별한다. 0~1023번은 잘 알려진 포트(Well-known Port)다.\n\n| 프로토콜 | 포트 | 기능 |\n|---|---|---|\n| FTP | 20(데이터), 21(제어) | 파일 전송 |\n| SSH | 22 | 암호화된 원격 접속 |\n| Telnet | 23 | 원격 접속 (암호화 없음) |\n| SMTP | 25 | 메일 전송(보내기) |\n| DNS | 53 | 도메인 이름 ↔ IP 주소 변환 |\n| DHCP | 67(서버), 68(클라이언트) | IP 주소 등 네트워크 설정 자동 할당 |\n| HTTP | 80 | 웹 문서 전송 |\n| POP3 | 110 | 메일 수신 (서버에서 내려받기) |\n| IMAP | 143 | 메일 수신 (서버에 보관한 채 관리) |\n| SNMP | 161, 162(트랩) | 네트워크 장비 관리·감시 |\n| HTTPS | 443 | 암호화된 웹 통신 |\n\n## IP를 돕는 프로토콜\n| 프로토콜 | 기능 |\n|---|---|\n| ARP(Address Resolution Protocol) | IP 주소를 물리 주소(MAC 주소)로 변환 |\n| RARP(Reverse ARP) | 물리 주소(MAC 주소)를 IP 주소로 변환 |\n| ICMP(Internet Control Message Protocol) | IP 전송 중 발생한 오류 보고와 제어 메시지 전달. ping 명령이 ICMP 에코 요청·응답을 사용 |\n| IGMP(Internet Group Management Protocol) | 멀티캐스트 그룹 가입·탈퇴 등 그룹 구성원 관리 |\n\n> 암기: ARP는 IP → MAC, RARP는 MAC → IP(R = Reverse). 메일 보내기 SMTP 25, 받기 POP3 110·IMAP 143.",
   "keyPoints": [
    "TCP는 연결 지향·신뢰성 보장(흐름·오류·혼잡 제어), UDP는 비연결·비신뢰성이며 헤더 8바이트로 빠르다",
    "3-way handshake 순서: SYN → SYN+ACK → ACK, 연결 종료는 FIN 교환",
    "혼잡 제어: 느린 시작, 혼잡 회피, 빠른 재전송(중복 ACK 3개), 빠른 회복 / 오류 제어: Stop-and-Wait·Go-Back-N·Selective Repeat ARQ",
    "포트: FTP 20/21, SSH 22, Telnet 23, SMTP 25, DNS 53, HTTP 80, POP3 110, IMAP 143, SNMP 161, HTTPS 443",
    "ARP는 IP→MAC, RARP는 MAC→IP, ICMP는 오류 보고·ping, IGMP는 멀티캐스트 그룹 관리"
   ],
   "sources": [
    {
     "title": "RFC 9293 - Transmission Control Protocol (TCP)",
     "url": "https://www.rfc-editor.org/rfc/rfc9293"
    },
    {
     "title": "RFC 768 - User Datagram Protocol",
     "url": "https://www.rfc-editor.org/rfc/rfc768"
    },
    {
     "title": "RFC 5681 - TCP Congestion Control",
     "url": "https://www.rfc-editor.org/rfc/rfc5681"
    }
   ]
  },
  {
   "id": "gw3-u03-c11",
   "summary": "라우터가 경로 정보를 주고받는 라우팅 프로토콜을 다룬다. 자율 시스템 내부용 IGP(RIP·OSPF)와 자율 시스템 사이용 EGP(BGP), 거리 벡터와 링크 상태 방식의 차이, RIP의 15홉 제한이 자주 출제된다.",
   "body": "## 라우팅과 라우팅 프로토콜\n라우팅(Routing)은 패킷이 목적지 네트워크까지 갈 경로를 정하는 일이다. 라우터는 라우팅 테이블을 보고 패킷을 다음 라우터로 넘긴다.\n\n- 정적 라우팅(Static Routing): 관리자가 경로를 직접 입력한다. 단순하지만 네트워크가 바뀌면 사람이 고쳐야 한다.\n- 동적 라우팅(Dynamic Routing): 라우터끼리 라우팅 프로토콜로 정보를 주고받아 경로를 자동으로 만들고 갱신한다.\n\n## 자율 시스템과 IGP·EGP\n자율 시스템(AS, Autonomous System)은 하나의 기관(인터넷 서비스 제공자, 기업 등)이 같은 라우팅 정책으로 관리하는 네트워크와 라우터의 묶음이다.\n\n| 구분 | 범위 | 대표 프로토콜 |\n|---|---|---|\n| IGP(Interior Gateway Protocol) | 하나의 AS 내부 | RIP, OSPF, IGRP |\n| EGP(Exterior Gateway Protocol) | 서로 다른 AS 사이 | BGP |\n\n## 거리 벡터와 링크 상태\n| 구분 | 거리 벡터(Distance Vector) | 링크 상태(Link State) |\n|---|---|---|\n| 정보 교환 | 인접(이웃) 라우터에게 자신의 라우팅 테이블을 주기적으로 보낸다 | 링크 상태 정보를 네트워크의 모든 라우터에 전달(플러딩)한다 |\n| 아는 범위 | 이웃이 알려 준 거리 정보만 안다 | 네트워크 전체 토폴로지(지도)를 안다 |\n| 알고리즘 | 벨만-포드(Bellman-Ford) | 다익스트라(Dijkstra, SPF) |\n| 특징 | 구조가 단순하지만 수렴이 느릴 수 있고, 경로 고리로 거리 값이 끝없이 커지는 무한 카운트(Count to Infinity) 문제가 있다 | 변화가 생기면 빠르게 새 경로를 계산한다 |\n| 예 | RIP, IGRP | OSPF |\n\n> 거리 벡터는 \"이웃에게 내 테이블 전체를\", 링크 상태는 \"모두에게 내 이웃(링크) 정보를\" 알린다고 기억한다.\n\n```fig 라우터 A가 자기 정보를 알릴 때: 거리 벡터는 이웃에게만, 링크 상태는 모든 라우터에 전달한다\n<svg viewBox=\"0 0 400 292\">\n  <text class=\"t-b\" x=\"99\" y=\"14\">거리 벡터</text>\n  <text class=\"t-b\" x=\"301\" y=\"14\">링크 상태</text>\n  <line class=\"s-rule\" x1=\"200\" y1=\"8\" x2=\"200\" y2=\"290\"/>\n  <text class=\"t-sm t-blue\" x=\"99\" y=\"33\">A의 라우팅 테이블 전체</text>\n  <text class=\"t-sm t-blue\" x=\"301\" y=\"33\">A의 링크 상태 정보</text>\n  <line class=\"s-blue w2\" x1=\"87\" y1=\"74\" x2=\"51\" y2=\"110\" marker-end=\"url(#bb-ar-b)\"/>\n  <line class=\"s-blue w2\" x1=\"111\" y1=\"74\" x2=\"147\" y2=\"110\" marker-end=\"url(#bb-ar-b)\"/>\n  <line class=\"s-pencil\" x1=\"51\" y1=\"134\" x2=\"87\" y2=\"170\"/>\n  <line class=\"s-pencil\" x1=\"147\" y1=\"134\" x2=\"111\" y2=\"170\"/>\n  <circle class=\"f-mark\" cx=\"99\" cy=\"62\" r=\"17\"/>\n  <text class=\"t-b\" x=\"99\" y=\"62\">A</text>\n  <circle class=\"f-paper\" cx=\"39\" cy=\"122\" r=\"17\"/>\n  <text class=\"t-b\" x=\"39\" y=\"122\">B</text>\n  <circle class=\"f-paper\" cx=\"159\" cy=\"122\" r=\"17\"/>\n  <text class=\"t-b\" x=\"159\" y=\"122\">C</text>\n  <circle class=\"f-paper\" cx=\"99\" cy=\"182\" r=\"17\"/>\n  <text class=\"t-b\" x=\"99\" y=\"182\">D</text>\n  <line class=\"s-blue w2\" x1=\"289\" y1=\"74\" x2=\"253\" y2=\"110\" marker-end=\"url(#bb-ar-b)\"/>\n  <line class=\"s-blue w2\" x1=\"313\" y1=\"74\" x2=\"349\" y2=\"110\" marker-end=\"url(#bb-ar-b)\"/>\n  <line class=\"s-blue w2\" x1=\"253\" y1=\"134\" x2=\"289\" y2=\"170\" marker-end=\"url(#bb-ar-b)\"/>\n  <line class=\"s-blue w2\" x1=\"349\" y1=\"134\" x2=\"313\" y2=\"170\" marker-end=\"url(#bb-ar-b)\"/>\n  <circle class=\"f-mark\" cx=\"301\" cy=\"62\" r=\"17\"/>\n  <text class=\"t-b\" x=\"301\" y=\"62\">A</text>\n  <circle class=\"f-paper\" cx=\"241\" cy=\"122\" r=\"17\"/>\n  <text class=\"t-b\" x=\"241\" y=\"122\">B</text>\n  <circle class=\"f-paper\" cx=\"361\" cy=\"122\" r=\"17\"/>\n  <text class=\"t-b\" x=\"361\" y=\"122\">C</text>\n  <circle class=\"f-paper\" cx=\"301\" cy=\"182\" r=\"17\"/>\n  <text class=\"t-b\" x=\"301\" y=\"182\">D</text>\n  <text class=\"t-sm\" x=\"99\" y=\"218\">이웃 B, C에게만 보낸다</text>\n  <text class=\"t-sm\" x=\"301\" y=\"218\">모든 라우터에 전달(플러딩)</text>\n  <text class=\"t-sm t-pencil\" x=\"99\" y=\"242\">각 라우터가 아는 것</text>\n  <text class=\"t-sm t-pencil\" x=\"301\" y=\"242\">각 라우터가 아는 것</text>\n  <rect class=\"f-soft\" x=\"12\" y=\"254\" width=\"174\" height=\"30\"/>\n  <text class=\"t-sm\" x=\"99\" y=\"269\">이웃이 알려 준 거리</text>\n  <rect class=\"f-soft\" x=\"214\" y=\"254\" width=\"174\" height=\"30\"/>\n  <text class=\"t-sm\" x=\"301\" y=\"269\">네트워크 전체 지도</text>\n</svg>\n```\n\n## RIP(Routing Information Protocol)\n- 거리 벡터 방식, 벨만-포드 알고리즘을 사용한다.\n- 거리 값으로 **홉 수(Hop Count)**, 즉 거쳐 가는 라우터 수를 쓴다.\n- 최대 홉 수는 **15**이며, 16은 도달할 수 없음(무한대)을 뜻한다. 그래서 소규모 네트워크에 적합하다.\n- 약 **30초마다** 이웃 라우터에 라우팅 정보를 보낸다.\n- 무한 카운트 문제를 줄이기 위해 최대 홉 수 제한과 스플릿 호라이즌(Split Horizon: 이웃에게서 배운 경로를 그 이웃에게 다시 알리지 않음) 등을 쓴다.\n\n## OSPF(Open Shortest Path First)\n- 링크 상태 방식, 다익스트라 알고리즘으로 최단 경로 트리를 만든다.\n- 거리 값으로 링크마다 정한 비용(Cost)을 쓴다.\n- 하나의 AS를 여러 **영역(Area)**으로 나눠 관리하며, 백본 영역은 영역 0이다.\n- 변화에 빠르게 수렴하므로 대규모 네트워크에 적합하다. IP 위에서 직접 동작한다(IP 프로토콜 번호 89).\n\n## BGP(Border Gateway Protocol)\n- 서로 다른 AS 사이에서 경로 정보를 교환하는 EGP이며, 인터넷의 기간 라우팅에 쓰인다.\n- 목적지까지 거치는 AS 경로 정보와 관리자가 정한 정책으로 경로를 고르는 **경로 벡터(Path Vector)** 방식이다.\n- TCP 179번 포트로 연결해 정보를 주고받는다. 현재 버전은 BGP-4이다.\n\n> 암기: RIP = 거리 벡터·홉 수·최대 15홉·30초, OSPF = 링크 상태·다익스트라·영역, BGP = AS 간·경로 벡터.",
   "keyPoints": [
    "IGP(AS 내부): RIP, OSPF / EGP(AS 사이): BGP",
    "거리 벡터는 이웃에게 라우팅 테이블을 주기적으로 전달하고 벨만-포드 알고리즘을 쓴다 (예: RIP)",
    "링크 상태는 링크 정보를 모든 라우터에 플러딩하고 다익스트라 알고리즘으로 최단 경로를 계산한다 (예: OSPF)",
    "RIP: 홉 수 사용, 최대 15홉(16은 도달 불가), 30초마다 갱신, 소규모 네트워크용",
    "OSPF: 비용(Cost) 사용, 영역(Area) 분할과 백본 영역 0, 대규모 네트워크용",
    "BGP: AS 간 라우팅, 경로 벡터 방식, TCP 179 포트"
   ],
   "sources": [
    {
     "title": "RFC 2453 - RIP Version 2",
     "url": "https://www.rfc-editor.org/rfc/rfc2453"
    },
    {
     "title": "RFC 2328 - OSPF Version 2",
     "url": "https://www.rfc-editor.org/rfc/rfc2328"
    },
    {
     "title": "Wikipedia - Border Gateway Protocol",
     "url": "https://en.wikipedia.org/wiki/Border_Gateway_Protocol"
    }
   ]
  },
  {
   "id": "gw3-u03-c12",
   "summary": "응용 소프트웨어 개발·운영에 필요한 기본 서버 환경을 다룬다. 웹 서버의 기능과 종류(Apache·Nginx·IIS), 웹 서버와 WAS의 차이, DB 서버(DBMS) 구성, 리눅스 패키지 관리 도구(apt·dpkg·rpm·yum·dnf)를 구분할 수 있어야 한다.",
   "body": "## 기본 개발환경\n응용 소프트웨어를 개발하고 운영하려면 운영체제 위에 웹 서버, WAS, DB 서버 같은 서버 소프트웨어를 설치하고 구성해야 한다. 일반적인 웹 서비스는 클라이언트(브라우저) → 웹 서버 → WAS → DB 서버 순서로 요청이 전달된다.\n\n## 웹 서버(Web Server)\n클라이언트의 HTTP 요청을 받아 HTML·이미지·CSS 같은 정적 콘텐츠를 응답하는 서버다.\n\n| 기능 | 설명 |\n|---|---|\n| HTTP/HTTPS 지원 | 요청을 받아 응답을 돌려준다 |\n| 정적 콘텐츠 제공 | 서버에 이미 있는 파일을 그대로 전송한다 |\n| 통신 기록(Logging) | 요청·응답 내역을 로그 파일에 남긴다 |\n| 가상 호스팅(Virtual Hosting) | 하나의 서버에서 여러 도메인의 웹 사이트를 함께 운영한다 |\n| 인증·접근 제어 | 사용자를 확인하고 자원 접근을 허용하거나 막는다 |\n| 대역폭 제한(Bandwidth Throttling) | 응답 전송 속도를 제한해 네트워크 포화를 막고 더 많은 클라이언트를 받는다 |\n| 콘텐츠 캐시, 대용량 파일 지원 | 자주 쓰는 콘텐츠를 저장해 빠르게 응답하고, 큰 파일도 전송한다 |\n\n### 대표 웹 서버\n| 이름 | 특징 |\n|---|---|\n| Apache HTTP Server | 아파치 소프트웨어 재단(ASF)의 오픈 소스 웹 서버(1995년 첫 공개). 모듈(mod_ssl 등)로 기능을 확장하고, 디렉터리별 설정 파일 .htaccess를 지원한다. MPM(Multi-Processing Module)으로 프로세스·스레드·이벤트 방식의 연결 처리를 고른다 |\n| Nginx(엔진엑스) | 이고르 시소예프(Igor Sysoev)가 개발했다. 하나의 마스터 프로세스와 여러 워커 프로세스가 이벤트 방식으로 많은 연결을 적은 자원으로 처리한다. 리버스 프록시·로드 밸런서로도 널리 쓰인다 |\n| IIS(Internet Information Services) | 마이크로소프트가 Windows용으로 만든 웹 서버다. HTTP·HTTPS·FTP 등을 지원하고 ASP.NET 응용 프로그램을 실행한다 |\n\n## 웹 서버와 WAS\n| 구분 | 웹 서버 | WAS(Web Application Server) |\n|---|---|---|\n| 처리 대상 | 정적 콘텐츠 | 동적 콘텐츠 (요청이 올 때 프로그램을 실행해 결과를 만든다) |\n| 역할 | HTTP 요청 접수, 정적 파일 응답, 동적 요청은 WAS로 전달 | 비즈니스 로직 실행, DB 연동 |\n| 예 | Apache HTTP Server, Nginx, IIS | Tomcat, WebLogic, WebSphere, JBoss(WildFly) |\n\n## DB 서버\nDBMS(Database Management System)를 설치해 데이터를 저장·관리하고, 응용 프로그램이 보낸 SQL 질의를 처리하는 서버다. 대표 DBMS로 Oracle Database, MySQL, MariaDB, PostgreSQL, Microsoft SQL Server가 있다.\n\n- 구성 흐름: DBMS 설치 → 접속 포트·문자 집합(인코딩)·메모리 등 설정 → 계정 생성과 권한 부여 → 데이터베이스(스키마) 생성 → 응용 프로그램에서 JDBC·ODBC 같은 표준 인터페이스로 접속 확인\n- 기본 접속 포트 예: MySQL 3306, PostgreSQL 5432 (설정으로 바꿀 수 있다)\n\n## 패키지 관리\n패키지(Package)는 프로그램 실행 파일, 설정 파일, 문서, 그리고 의존성(먼저 설치되어 있어야 하는 다른 패키지) 정보를 하나로 묶은 배포 단위다. 패키지 관리자는 설치·업데이트·삭제와 의존성 처리를 자동화한다.\n\n| 리눅스 계열 | 패키지 형식 | 개별 패키지 파일 관리 | 저장소에서 내려받기·의존성 해결 |\n|---|---|---|---|\n| Debian, Ubuntu | .deb | dpkg | apt (apt-get) |\n| Red Hat, Fedora, CentOS | .rpm | rpm | yum, dnf |\n\n- `apt update`(패키지 목록 갱신), `apt install nginx`(설치), `apt remove nginx`(삭제)\n- `dnf install httpd` 또는 `yum install httpd`(Red Hat 계열에서 Apache 설치)\n- `dpkg -i 파일.deb`(설치), `dpkg -r 패키지`(삭제), `dpkg -l`(목록)\n- `rpm -ivh 파일.rpm`(설치, -v 자세히 출력, -h 진행 표시), `rpm -e 패키지`(삭제), `rpm -qa`(설치된 전체 목록)\n\ndpkg와 rpm은 저장소에서 의존 패키지를 받아 오지 않으므로 보통 apt나 dnf(yum)를 쓴다. 프로그래밍 언어별 패키지 관리 도구로는 pip(Python), npm(Node.js), Maven·Gradle(Java) 등이 있다.\n\n> 암기: Debian 계열 = deb·dpkg·apt, Red Hat 계열 = rpm·yum·dnf. 웹 서버는 정적, WAS는 동적.",
   "keyPoints": [
    "웹 서버는 HTTP 요청을 받아 정적 콘텐츠를 응답한다 (Apache HTTP Server, Nginx, IIS)",
    "WAS는 프로그램을 실행해 동적 콘텐츠를 만들고 DB와 연동한다 (Tomcat, WebLogic, WebSphere, JBoss)",
    "가상 호스팅은 하나의 웹 서버에서 여러 도메인의 사이트를 운영하는 기능이다",
    "DB 서버는 DBMS를 설치해 SQL 질의를 처리한다 (MySQL 기본 포트 3306, PostgreSQL 5432)",
    "Debian·Ubuntu는 .deb·dpkg·apt, Red Hat 계열은 .rpm·rpm·yum·dnf로 패키지를 관리한다"
   ],
   "sources": [
    {
     "title": "Wikipedia - Web server",
     "url": "https://en.wikipedia.org/wiki/Web_server"
    },
    {
     "title": "nginx.org",
     "url": "https://nginx.org/en/"
    },
    {
     "title": "Wikipedia - APT (software)",
     "url": "https://en.wikipedia.org/wiki/APT_(software)"
    }
   ]
  }
 ],
 "questions": [
  {
   "id": "gw3-u03-c05-q1",
   "conceptId": "gw3-u03-c05",
   "type": "mc",
   "stem": "다음 중 선점(Preemptive) 스케줄링 기법에 해당하는 것은?",
   "choices": [
    "FCFS",
    "SJF",
    "HRN",
    "SRT"
   ],
   "answer": 3,
   "explanation": "SRT는 남은 실행 시간이 더 짧은 프로세스가 도착하면 CPU를 빼앗아 넘기는 SJF의 선점형이다. FCFS, SJF, HRN은 한 번 CPU를 받으면 끝날 때까지 실행하는 비선점 기법이다.",
   "difficulty": 1
  },
  {
   "id": "gw3-u03-c05-q2",
   "conceptId": "gw3-u03-c05",
   "type": "mc",
   "stem": "HRN 스케줄링 기법을 사용할 때, 다음 작업 중 가장 먼저 실행되는 것은?",
   "code": "작업 | 대기 시간 | 서비스 시간\nA    | 10        | 5\nB    | 12        | 4\nC    | 6         | 3\nD    | 20        | 10",
   "choices": [
    "A",
    "B",
    "C",
    "D"
   ],
   "answer": 1,
   "explanation": "HRN 우선순위는 (대기 시간 + 서비스 시간) / 서비스 시간이다. A = 15/5 = 3, B = 16/4 = 4, C = 9/3 = 3, D = 30/10 = 3이므로 값이 가장 큰 B가 먼저 실행된다. 대기 시간이 가장 긴 D는 서비스 시간도 길어서 값이 3에 그친다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u03-c05-q3",
   "conceptId": "gw3-u03-c05",
   "type": "mc",
   "stem": "다음 프로세스들을 SJF(비선점) 기법으로 스케줄링할 때 평균 대기 시간은?",
   "code": "프로세스 | 도착 시각 | 실행 시간\nP1       | 0         | 7\nP2       | 1         | 5\nP3       | 2         | 2\nP4       | 4         | 3",
   "choices": [
    "5.25",
    "6.5",
    "3.75",
    "9.5"
   ],
   "answer": 0,
   "explanation": "시각 0에는 P1만 있으므로 P1(0~7)을 끝까지 실행한다. 시각 7에 P2(5)·P3(2)·P4(3)가 대기하므로 P3(7~9) → P4(9~12) → P2(12~17) 순이다. 대기 시간은 P1 0, P2 11, P3 5, P4 5로 합 21, 평균 5.25이다. 6.5는 FCFS의 평균 대기 시간, 9.5는 SJF의 평균 반환 시간이다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u03-c05-q4",
   "conceptId": "gw3-u03-c05",
   "type": "mc",
   "stem": "세 프로세스가 시각 0에 P1, P2, P3 순서로 준비 큐에 들어왔다. 시간 할당량이 4인 RR(Round Robin) 기법으로 스케줄링할 때 평균 대기 시간은? (문맥 교환 시간은 무시한다)",
   "code": "프로세스 | 실행 시간\nP1       | 10\nP2       | 4\nP3       | 7",
   "choices": [
    "8",
    "11",
    "9",
    "16"
   ],
   "answer": 2,
   "explanation": "실행 순서는 P1(0~4) → P2(4~8, 종료) → P3(8~12) → P1(12~16) → P3(16~19, 종료) → P1(19~21, 종료)이다. 대기 시간 = 반환 시간 − 실행 시간이므로 P1 21−10 = 11, P2 8−4 = 4, P3 19−7 = 12, 평균 27/3 = 9이다. 8은 FCFS로 처리했을 때의 평균 대기 시간이고 16은 RR의 평균 반환 시간이다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u03-c05-q5",
   "conceptId": "gw3-u03-c05",
   "type": "mc",
   "stem": "다음 프로세스들을 SRT(Shortest Remaining Time) 기법으로 스케줄링할 때 평균 대기 시간은? (문맥 교환 시간은 무시한다)",
   "code": "프로세스 | 도착 시각 | 실행 시간\nP1       | 0         | 8\nP2       | 2         | 3\nP3       | 3         | 5\nP4       | 5         | 1",
   "choices": [
    "4.75",
    "3",
    "6.25",
    "7.25"
   ],
   "answer": 1,
   "explanation": "P1(0~2) 실행 중 남은 시간 3인 P2가 도착해 P2(2~5)가 실행된다. 시각 5에 실행 시간 1인 P4(5~6)가 실행되고, 이어서 남은 시간이 P3 5, P1 6이므로 P3(6~11) → P1(11~17) 순이다. 대기 시간은 P1 17−0−8 = 9, P2 0, P3 11−3−5 = 3, P4 0으로 평균 12/4 = 3이다. 4.75는 비선점 SJF, 6.25는 FCFS의 평균 대기 시간이다.",
   "difficulty": 3
  },
  {
   "id": "gw3-u03-c05-q6",
   "conceptId": "gw3-u03-c05",
   "type": "mc",
   "stem": "스케줄링 기법에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "다단계 큐(MLQ)는 프로세스가 실행 중의 행동에 따라 큐 사이를 자유롭게 이동한다.",
    "RR에서 시간 할당량을 매우 크게 하면 FCFS와 비슷하게 동작한다.",
    "에이징(Aging)은 오래 기다린 프로세스의 우선순위를 높여 기아 현상을 막는다.",
    "다단계 피드백 큐(MFQ)는 할당 시간을 다 쓴 프로세스를 아래 단계 큐로 내려보낸다."
   ],
   "answer": 0,
   "explanation": "다단계 큐(MLQ)는 프로세스를 처음 배정된 큐에 고정하며 큐 사이 이동을 허용하지 않는다. 큐 사이 이동을 허용하는 것은 다단계 피드백 큐(MFQ)이다. 나머지는 RR, 에이징, MFQ에 대한 옳은 설명이다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u03-c06-q1",
   "conceptId": "gw3-u03-c06",
   "type": "mc",
   "stem": "교착상태(Deadlock)가 발생하기 위한 필요 조건에 해당하지 않는 것은?",
   "choices": [
    "상호 배제(Mutual Exclusion)",
    "점유와 대기(Hold and Wait)",
    "선점(Preemption) 허용",
    "환형 대기(Circular Wait)"
   ],
   "answer": 2,
   "explanation": "교착상태의 필요 조건은 상호 배제, 점유와 대기, 비선점, 환형 대기이다. 조건은 자원을 빼앗을 수 없는 '비선점'이며, 선점을 허용하면 오히려 비선점 조건이 깨져 교착상태를 예방하는 방법이 된다.",
   "difficulty": 1
  },
  {
   "id": "gw3-u03-c06-q2",
   "conceptId": "gw3-u03-c06",
   "type": "mc",
   "stem": "프로세스의 최대 자원 요구량을 미리 알고, 자원을 할당해도 안전 상태가 유지될 때만 할당하는 은행원 알고리즘(Banker's Algorithm)은 교착상태 해결 방법 중 무엇에 해당하는가?",
   "choices": [
    "예방(Prevention)",
    "회피(Avoidance)",
    "발견(Detection)",
    "회복(Recovery)"
   ],
   "answer": 1,
   "explanation": "은행원 알고리즘은 할당 요청마다 안전 상태인지 검사해 교착상태를 피해 가는 회피 기법이다. 예방은 4조건 중 하나를 미리 부정하는 방법이고, 발견은 이미 생긴 교착상태를 찾아내는 방법, 회복은 찾아낸 교착상태를 푸는 방법이다.",
   "difficulty": 1
  },
  {
   "id": "gw3-u03-c06-q3",
   "conceptId": "gw3-u03-c06",
   "type": "mc",
   "stem": "같은 종류의 자원이 총 10개 있는 시스템의 현재 상태가 다음과 같다. 은행원 알고리즘으로 검사할 때 안전 순서(Safe Sequence)로 옳은 것은?",
   "code": "프로세스 | 최대 요구량(Max) | 현재 할당량(Allocation)\nP1       | 7                | 3\nP2       | 4                | 2\nP3       | 6                | 3",
   "choices": [
    "P1 → P2 → P3",
    "P3 → P2 → P1",
    "P3 → P1 → P2",
    "P2 → P3 → P1"
   ],
   "answer": 3,
   "explanation": "가용 자원은 10 − (3+2+3) = 2이고, Need는 P1 4, P2 2, P3 3이다. 가용 2로는 P2만 끝낼 수 있으므로 P2가 먼저 와야 한다. P2가 끝나면 가용 4 → P3(Need 3) 완료 후 가용 7 → P1(Need 4) 완료가 가능하다. P1이나 P3로 시작하면 가용 2로 Need를 채울 수 없다.",
   "difficulty": 3
  },
  {
   "id": "gw3-u03-c06-q4",
   "conceptId": "gw3-u03-c06",
   "type": "mc",
   "stem": "교착상태 예방 기법 중 환형 대기(Circular Wait) 조건을 부정하는 방법으로 옳은 것은?",
   "choices": [
    "프로세스가 필요한 자원을 실행 전에 한꺼번에 요청하게 한다.",
    "추가 자원 요청이 받아들여지지 않으면 가지고 있던 자원을 모두 반납하게 한다.",
    "모든 자원에 고유 번호를 매기고 번호가 커지는 순서로만 요청하게 한다.",
    "자원 할당 그래프를 주기적으로 검사해 교착상태를 찾아낸다."
   ],
   "answer": 2,
   "explanation": "자원에 번호를 매기고 한 방향 순서로만 요청하게 하면 원형으로 서로를 기다리는 고리가 만들어질 수 없다. 한꺼번에 요청하는 것은 점유와 대기 부정, 가진 자원을 반납하게 하는 것은 비선점 부정이며, 자원 할당 그래프 검사는 예방이 아니라 발견 기법이다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u03-c06-q5",
   "conceptId": "gw3-u03-c06",
   "type": "mc",
   "stem": "세마포어(Semaphore)에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "다익스트라(Dijkstra)가 고안한 동기화 도구이다.",
    "P 연산은 임계 구역에 들어가기 전에 수행하며, 세마포어 값이 0이면 프로세스가 대기한다.",
    "V 연산은 임계 구역에서 나올 때 수행하며, 대기 중인 프로세스를 깨우거나 값을 증가시킨다.",
    "P와 V 연산은 처리 효율을 위해 실행 도중 다른 프로세스가 끼어들 수 있도록 설계한다."
   ],
   "answer": 3,
   "explanation": "P와 V 연산은 세마포어 값을 바꾸는 도중 다른 프로세스가 끼어들면 값이 어긋나므로 반드시 원자적(Atomic)으로, 즉 중간에 끊기지 않게 실행되어야 한다. 나머지는 세마포어의 고안자와 P·V 연산에 대한 옳은 설명이다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u03-c07-q1",
   "conceptId": "gw3-u03-c07",
   "type": "mc",
   "stem": "UNIX/Linux에서 `chmod 751 data.sh` 명령을 실행한 뒤 data.sh 파일의 권한 표기로 옳은 것은?",
   "choices": [
    "rwxr-xr--",
    "rw-r-x--x",
    "rwxr-x--x",
    "rwxrw---x"
   ],
   "answer": 2,
   "explanation": "각 자리는 r=4, w=2, x=1의 합이다. 7 = rwx(소유자), 5 = r-x(그룹), 1 = --x(기타)이므로 rwxr-x--x이다. rwxr-xr--는 754, rw-r-x--x는 651, rwxrw---x는 761에 해당한다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u03-c07-q2",
   "conceptId": "gw3-u03-c07",
   "type": "mc",
   "stem": "UNIX/Linux 명령어와 기능의 연결로 옳지 않은 것은?",
   "choices": [
    "chown - 파일의 소유자를 변경한다",
    "cat - 파일의 접근 권한을 변경한다",
    "ps - 현재 프로세스의 상태를 표시한다",
    "grep - 파일에서 지정한 패턴과 일치하는 줄을 찾는다"
   ],
   "answer": 1,
   "explanation": "cat은 파일 내용을 출력하는 명령이다. 파일 접근 권한을 변경하는 명령은 chmod이다. chown, ps, grep의 설명은 옳다.",
   "difficulty": 1
  },
  {
   "id": "gw3-u03-c07-q3",
   "conceptId": "gw3-u03-c07",
   "type": "mc",
   "stem": "Windows 명령 프롬프트에서 인수 없이 실행하면 현재 설정된 환경변수 전체를 보여 주는 명령은?",
   "choices": [
    "env",
    "printenv",
    "export",
    "set"
   ],
   "answer": 3,
   "explanation": "Windows의 set은 인수 없이 실행하면 현재 환경변수를 모두 표시하고, set 변수=값 형태로 설정도 한다. env와 printenv는 UNIX/Linux에서 환경변수를 표시하는 명령이고, export는 bash 계열 셸에서 환경변수를 설정하는 명령이다.",
   "difficulty": 1
  },
  {
   "id": "gw3-u03-c07-q4",
   "conceptId": "gw3-u03-c07",
   "type": "mc",
   "stem": "다음 bash 셸 스크립트를 실행했을 때 출력되는 값은?",
   "code": "#!/bin/bash\nsum=0\nfor i in 1 2 3 4 5\ndo\n  if [ $((i % 2)) -eq 1 ]; then\n    sum=$((sum + i))\n  fi\ndone\necho $sum",
   "choices": [
    "9",
    "15",
    "6",
    "5"
   ],
   "answer": 0,
   "explanation": "i를 2로 나눈 나머지가 1인 홀수 1, 3, 5만 sum에 더하므로 1 + 3 + 5 = 9가 출력된다. 15는 1~5를 모두 더한 값, 6은 짝수 2와 4만 더한 값이다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u03-c07-q5",
   "conceptId": "gw3-u03-c07",
   "type": "mc",
   "stem": "UNIX/Linux 환경변수에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "$HOME은 사용자의 홈 디렉터리 경로를 나타낸다.",
    "$SHELL은 현재 작업 중인 디렉터리의 경로를 나타낸다.",
    "$PATH는 실행 파일을 찾을 디렉터리 목록을 나타낸다.",
    "bash에서는 export 명령으로 환경변수를 설정할 수 있다."
   ],
   "answer": 1,
   "explanation": "$SHELL은 사용자의 로그인 셸 경로(예: /bin/bash)를 나타낸다. 현재 작업 디렉터리 경로는 $PWD에 들어 있다. HOME, PATH, export에 대한 설명은 옳다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u03-c08-q1",
   "conceptId": "gw3-u03-c08",
   "type": "mc",
   "stem": "OSI 7계층 중 논리 주소(IP 주소)를 사용해 목적지까지의 경로를 설정(라우팅)하는 계층은?",
   "choices": [
    "데이터 링크 계층",
    "전송 계층",
    "세션 계층",
    "네트워크 계층"
   ],
   "answer": 3,
   "explanation": "네트워크 계층은 IP 주소로 목적지를 지정하고 여러 네트워크를 거치는 경로를 설정한다. 데이터 링크 계층은 MAC 주소로 인접 노드 사이의 프레임 전송을 맡고, 전송 계층은 종단 간 신뢰성 있는 전송을 맡는다.",
   "difficulty": 1
  },
  {
   "id": "gw3-u03-c08-q2",
   "conceptId": "gw3-u03-c08",
   "type": "short",
   "stem": "OSI 7계층 중 데이터 링크 계층에서 다루는 데이터 단위(PDU)의 이름을 쓰시오.",
   "answers": [
    [
     "프레임",
     "frame",
     "프레임(frame)",
     "프레임(Frame)"
    ]
   ],
   "explanation": "데이터 링크 계층의 PDU는 프레임(Frame)이다. 물리 계층은 비트, 네트워크 계층은 패킷, 전송 계층은 세그먼트, 그 위의 계층은 데이터(메시지)라고 부른다.",
   "difficulty": 1
  },
  {
   "id": "gw3-u03-c08-q3",
   "conceptId": "gw3-u03-c08",
   "type": "mc",
   "stem": "OSI 7계층 중 코드 변환, 암호화, 압축처럼 데이터의 표현 형식을 처리하는 계층은?",
   "choices": [
    "응용 계층",
    "세션 계층",
    "표현 계층",
    "전송 계층"
   ],
   "answer": 2,
   "explanation": "표현 계층은 송수신 측의 데이터 형식 차이를 해결하기 위한 코드 변환과 암호화, 압축을 담당한다. 세션 계층은 대화 제어와 동기점, 응용 계층은 사용자에게 네트워크 서비스를 제공하는 역할을 한다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u03-c08-q4",
   "conceptId": "gw3-u03-c08",
   "type": "mc",
   "stem": "네트워크 장비와 그 장비가 주로 동작하는 OSI 계층의 연결로 옳지 않은 것은?",
   "choices": [
    "허브 - 네트워크 계층",
    "리피터 - 물리 계층",
    "브리지 - 데이터 링크 계층",
    "라우터 - 네트워크 계층"
   ],
   "answer": 0,
   "explanation": "허브는 여러 포트를 가진 리피터로, 받은 신호를 모든 포트로 내보내는 물리 계층 장비이다. 리피터는 물리 계층, 브리지는 MAC 주소를 쓰는 데이터 링크 계층, 라우터는 IP 주소로 경로를 정하는 네트워크 계층 장비이다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u03-c08-q5",
   "conceptId": "gw3-u03-c08",
   "type": "mc",
   "stem": "TCP/IP 4계층 모델의 인터넷(Internet) 계층에 대응하는 OSI 계층은?",
   "choices": [
    "물리 계층",
    "네트워크 계층",
    "전송 계층",
    "표현 계층"
   ],
   "answer": 1,
   "explanation": "TCP/IP의 인터넷 계층은 IP, ICMP 등이 동작하는 계층으로 OSI의 네트워크 계층에 대응한다. TCP/IP의 네트워크 액세스 계층이 OSI 물리·데이터 링크 계층에, 응용 계층이 OSI 응용·표현·세션 계층에 대응한다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u03-c08-q6",
   "conceptId": "gw3-u03-c08",
   "type": "mc",
   "stem": "OSI 7계층 중 송수신 측 사이의 연결을 설정·유지·종료하고, 대화를 제어하며 동기점을 두어 오류가 나면 그 지점부터 복구하게 하는 계층은?",
   "choices": [
    "세션 계층",
    "전송 계층",
    "응용 계층",
    "데이터 링크 계층"
   ],
   "answer": 0,
   "explanation": "세션 계층은 통신하는 양쪽의 세션을 관리하고 대화 제어와 동기점(체크포인트)을 이용한 복구를 담당한다. 전송 계층은 종단 간 신뢰성·흐름 제어를, 데이터 링크 계층은 인접 노드 간 프레임 전송을 맡는다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u03-c09-q1",
   "conceptId": "gw3-u03-c09",
   "type": "mc",
   "stem": "다음 IPv4 주소 중 C 클래스에 속하는 것은?",
   "choices": [
    "191.168.1.1",
    "224.0.0.5",
    "127.0.0.1",
    "223.10.5.1"
   ],
   "answer": 3,
   "explanation": "C 클래스의 첫 옥텟 범위는 192~223이므로 223.10.5.1이 C 클래스이다. 191로 시작하면 B 클래스(128~191), 224로 시작하면 D 클래스(멀티캐스트), 127.0.0.1은 A 클래스 범위의 루프백 주소이다.",
   "difficulty": 1
  },
  {
   "id": "gw3-u03-c09-q2",
   "conceptId": "gw3-u03-c09",
   "type": "mc",
   "stem": "다음 중 사설(Private) IP 주소가 아닌 것은?",
   "choices": [
    "10.200.1.1",
    "172.32.0.1",
    "192.168.0.1",
    "172.31.255.254"
   ],
   "answer": 1,
   "explanation": "172로 시작하는 사설 주소 대역은 172.16.0.0/12, 즉 172.16.0.0~172.31.255.255까지이다. 172.32.0.1은 이 범위를 벗어나므로 사설 주소가 아니다. 10.0.0.0/8과 192.168.0.0/16에 속하는 주소와 172.31.255.254는 사설 주소이다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u03-c09-q3",
   "conceptId": "gw3-u03-c09",
   "type": "mc",
   "stem": "서브넷 마스크가 255.255.255.224인 서브넷에서 호스트에 할당할 수 있는 IP 주소의 개수는?",
   "choices": [
    "14",
    "62",
    "32",
    "30"
   ],
   "answer": 3,
   "explanation": "255.255.255.224는 /27이므로 호스트 비트는 32 − 27 = 5개이다. 주소는 2^5 = 32개이지만 네트워크 주소와 브로드캐스트 주소를 빼면 30개를 할당할 수 있다. 32는 두 주소를 빼지 않은 값이고, 62는 /26, 14는 /28의 경우이다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u03-c09-q4",
   "conceptId": "gw3-u03-c09",
   "type": "mc",
   "stem": "192.168.10.0/24 네트워크를 같은 크기의 서브넷 4개로 나누었다. 세 번째 서브넷의 브로드캐스트 주소는?",
   "choices": [
    "192.168.10.127",
    "192.168.10.190",
    "192.168.10.191",
    "192.168.10.128"
   ],
   "answer": 2,
   "explanation": "4개로 나누려면 2비트를 빌려 /26이 되고 블록 크기는 256 − 192 = 64이다. 서브넷은 .0~.63, .64~.127, .128~.191, .192~.255이므로 세 번째 서브넷의 브로드캐스트 주소는 192.168.10.191이다. .128은 이 서브넷의 네트워크 주소, .190은 마지막 사용 가능 호스트, .127은 두 번째 서브넷의 브로드캐스트 주소이다.",
   "difficulty": 3
  },
  {
   "id": "gw3-u03-c09-q5",
   "conceptId": "gw3-u03-c09",
   "type": "mc",
   "stem": "IPv6에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "주소 길이는 128비트이다.",
    "16비트씩 8부분으로 나누어 16진수로 표기하고 콜론(:)으로 구분한다.",
    "브로드캐스트 주소를 사용해 같은 네트워크의 모든 호스트에 한 번에 전송한다.",
    "주소 유형으로 유니캐스트, 멀티캐스트, 애니캐스트가 있다."
   ],
   "answer": 2,
   "explanation": "IPv6에는 브로드캐스트 주소가 없으며, 여러 호스트에 보내는 일은 멀티캐스트가 대신한다. 128비트 주소, 16비트씩 8부분의 16진수 콜론 표기, 유니캐스트·멀티캐스트·애니캐스트 유형은 IPv6의 특징에 맞는 설명이다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u03-c09-q6",
   "conceptId": "gw3-u03-c09",
   "type": "mc",
   "stem": "IPv6 패킷을 IPv4 패킷 안에 캡슐화하여 IPv4 네트워크를 통과시키는 IPv4/IPv6 전환 기술은?",
   "choices": [
    "듀얼 스택(Dual Stack)",
    "헤더 변환(Header Translation)",
    "서브네팅(Subnetting)",
    "터널링(Tunneling)"
   ],
   "answer": 3,
   "explanation": "터널링은 IPv6 패킷을 IPv4 헤더로 감싸 IPv4 망을 지나가게 하는 기술이다. 듀얼 스택은 한 장비에 두 프로토콜을 모두 탑재하는 방식이고, 헤더 변환은 헤더와 주소를 서로 바꾸는 방식이다. 서브네팅은 네트워크를 작게 나누는 기법으로 전환 기술이 아니다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u03-c10-q1",
   "conceptId": "gw3-u03-c10",
   "type": "mc",
   "stem": "UDP(User Datagram Protocol)에 대한 설명으로 옳은 것은?",
   "choices": [
    "연결 설정 없이 데이터를 전송하는 비연결형 프로토콜이다.",
    "3-way handshake로 연결을 설정한 뒤 데이터를 전송한다.",
    "흐름 제어와 혼잡 제어 기능을 제공한다.",
    "헤더의 최소 크기가 20바이트이다."
   ],
   "answer": 0,
   "explanation": "UDP는 연결 설정 없이 바로 데이터를 보내는 비연결형 프로토콜이며 헤더는 8바이트이다. 3-way handshake, 흐름·혼잡 제어, 최소 20바이트 헤더는 모두 TCP의 특징이다.",
   "difficulty": 1
  },
  {
   "id": "gw3-u03-c10-q2",
   "conceptId": "gw3-u03-c10",
   "type": "mc",
   "stem": "TCP의 3-way handshake에서 연결을 설정할 때 주고받는 메시지의 순서로 옳은 것은?",
   "choices": [
    "SYN → ACK → FIN",
    "ACK → SYN → SYN+ACK",
    "SYN → SYN+ACK → ACK",
    "SYN+ACK → SYN → ACK"
   ],
   "answer": 2,
   "explanation": "클라이언트가 SYN으로 연결을 요청하고, 서버가 SYN+ACK로 요청을 확인하면서 자신도 연결을 요청하며, 클라이언트가 ACK로 확인하면 연결이 성립한다. FIN은 연결을 끝낼 때 쓰는 플래그이다.",
   "difficulty": 1
  },
  {
   "id": "gw3-u03-c10-q3",
   "conceptId": "gw3-u03-c10",
   "type": "mc",
   "stem": "응용 계층 프로토콜과 잘 알려진 포트 번호의 연결로 옳지 않은 것은?",
   "choices": [
    "Telnet - 22",
    "HTTP - 80",
    "SMTP - 25",
    "DNS - 53"
   ],
   "answer": 0,
   "explanation": "Telnet의 포트 번호는 23이고, 22는 암호화된 원격 접속 프로토콜인 SSH의 포트이다. HTTP 80, SMTP 25, DNS 53은 옳은 연결이다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u03-c10-q4",
   "conceptId": "gw3-u03-c10",
   "type": "mc",
   "stem": "IP 패킷을 전달하는 중에 발생한 오류를 보고하고 제어 메시지를 전달하며, ping 명령이 사용하는 프로토콜은?",
   "choices": [
    "ARP",
    "ICMP",
    "IGMP",
    "RARP"
   ],
   "answer": 1,
   "explanation": "ICMP는 IP 전송 중의 오류 보고와 제어 메시지를 담당하며, ping은 ICMP 에코 요청·응답을 이용한다. ARP와 RARP는 IP 주소와 MAC 주소 사이의 변환, IGMP는 멀티캐스트 그룹 관리에 쓰인다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u03-c10-q5",
   "conceptId": "gw3-u03-c10",
   "type": "mc",
   "stem": "TCP의 혼잡 제어(Congestion Control) 기법에 해당하지 않는 것은?",
   "choices": [
    "느린 시작(Slow Start)",
    "혼잡 회피(Congestion Avoidance)",
    "Go-Back-N ARQ",
    "빠른 재전송(Fast Retransmit)"
   ],
   "answer": 2,
   "explanation": "Go-Back-N ARQ는 오류가 난 프레임부터 그 뒤를 모두 다시 보내는 오류 제어 기법이다. 느린 시작, 혼잡 회피, 빠른 재전송(그리고 빠른 회복)은 네트워크 혼잡을 막기 위해 송신량을 조절하는 혼잡 제어 기법이다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u03-c10-q6",
   "conceptId": "gw3-u03-c10",
   "type": "short",
   "stem": "IP 주소를 이용해 같은 네트워크에 있는 장치의 물리 주소(MAC 주소)를 알아내는 프로토콜의 약어를 영문으로 쓰시오.",
   "answers": [
    [
     "ARP"
    ]
   ],
   "explanation": "ARP(Address Resolution Protocol)는 IP 주소를 MAC 주소로 변환한다. 반대로 MAC 주소로 IP 주소를 알아내는 것은 RARP(Reverse ARP)이다.",
   "difficulty": 1
  },
  {
   "id": "gw3-u03-c11-q1",
   "conceptId": "gw3-u03-c11",
   "type": "mc",
   "stem": "RIP(Routing Information Protocol)에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "거리 벡터 방식이며 벨만-포드 알고리즘을 사용한다.",
    "목적지까지 거쳐 가는 라우터 수인 홉 수를 거리 값으로 사용한다.",
    "약 30초마다 이웃 라우터에 라우팅 정보를 보낸다.",
    "최대 홉 수 제한이 없어 대규모 네트워크에 적합하다."
   ],
   "answer": 3,
   "explanation": "RIP는 최대 홉 수가 15로 제한되고 16은 도달할 수 없음을 뜻하므로 소규모 네트워크에 적합하다. 대규모 네트워크에는 OSPF 같은 링크 상태 방식이 쓰인다. 나머지는 RIP에 대한 옳은 설명이다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u03-c11-q2",
   "conceptId": "gw3-u03-c11",
   "type": "mc",
   "stem": "서로 다른 자율 시스템(AS) 사이에서 경로 정보를 교환하며, 경로 벡터(Path Vector) 방식으로 동작하는 라우팅 프로토콜은?",
   "choices": [
    "BGP",
    "RIP",
    "OSPF",
    "IGRP"
   ],
   "answer": 0,
   "explanation": "BGP는 AS 사이의 라우팅에 쓰이는 EGP이며, 거치는 AS 경로 정보와 정책을 바탕으로 경로를 고르는 경로 벡터 방식이다. RIP, OSPF, IGRP는 하나의 AS 내부에서 쓰이는 IGP이다.",
   "difficulty": 1
  },
  {
   "id": "gw3-u03-c11-q3",
   "conceptId": "gw3-u03-c11",
   "type": "mc",
   "stem": "OSPF(Open Shortest Path First)에 대한 설명으로 옳은 것은?",
   "choices": [
    "최대 홉 수가 15로 제한되어 소규모 네트워크에만 쓰인다.",
    "서로 다른 자율 시스템 사이에서 경로를 교환하는 EGP이다.",
    "30초마다 라우팅 테이블 전체를 이웃 라우터에게 보낸다.",
    "링크 상태 방식이며 다익스트라 알고리즘으로 최단 경로를 계산한다."
   ],
   "answer": 3,
   "explanation": "OSPF는 링크 상태 정보를 모든 라우터가 공유하고 다익스트라 알고리즘으로 최단 경로를 계산하는 IGP이다. 15홉 제한과 30초 주기의 테이블 전송은 RIP의 특징이고, AS 사이의 경로 교환은 BGP의 역할이다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u03-c11-q4",
   "conceptId": "gw3-u03-c11",
   "type": "mc",
   "stem": "링크 상태(Link State) 라우팅 방식에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "인접 라우터에게만 자신의 라우팅 테이블 전체를 주기적으로 보내 경로를 갱신한다.",
    "네트워크 전체 토폴로지 정보를 바탕으로 최단 경로를 계산한다.",
    "링크 상태 정보를 네트워크의 모든 라우터에 전달(플러딩)한다.",
    "대표적인 프로토콜로 OSPF가 있다."
   ],
   "answer": 0,
   "explanation": "인접 라우터에게만 라우팅 테이블 전체를 주기적으로 보내는 것은 거리 벡터 방식(예: RIP)의 동작이다. 링크 상태 방식은 링크 정보를 모든 라우터에 플러딩해 전체 지도를 만들고, 다익스트라 알고리즘으로 최단 경로를 계산한다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u03-c11-q5",
   "conceptId": "gw3-u03-c11",
   "type": "short",
   "stem": "RIP에서 목적지에 도달할 수 없음(무한대)을 나타내는 홉 수의 값을 숫자로 쓰시오.",
   "answers": [
    [
     "16",
     "16홉"
    ]
   ],
   "explanation": "RIP의 최대 홉 수는 15이며, 홉 수 16은 무한대, 즉 도달할 수 없는 목적지를 뜻한다. 이 제한 때문에 RIP는 소규모 네트워크에 적합하다.",
   "difficulty": 1
  },
  {
   "id": "gw3-u03-c12-q1",
   "conceptId": "gw3-u03-c12",
   "type": "mc",
   "stem": "다음 중 동적 콘텐츠를 처리하는 WAS(Web Application Server)가 아니라 웹 서버로 분류되는 것은?",
   "choices": [
    "Tomcat",
    "WebLogic",
    "Nginx",
    "WebSphere"
   ],
   "answer": 2,
   "explanation": "Nginx는 정적 콘텐츠 제공과 리버스 프록시·로드 밸런싱에 쓰이는 웹 서버이다. Tomcat, WebLogic, WebSphere는 프로그램을 실행해 동적 콘텐츠를 만들고 DB와 연동하는 WAS이다.",
   "difficulty": 1
  },
  {
   "id": "gw3-u03-c12-q2",
   "conceptId": "gw3-u03-c12",
   "type": "mc",
   "stem": "하나의 웹 서버에서 여러 도메인의 웹 사이트를 함께 운영할 수 있게 하는 웹 서버의 기능은?",
   "choices": [
    "대역폭 제한(Bandwidth Throttling)",
    "가상 호스팅(Virtual Hosting)",
    "콘텐츠 캐시(Content Cache)",
    "통신 기록(Logging)"
   ],
   "answer": 1,
   "explanation": "가상 호스팅은 한 대의 서버에서 여러 도메인의 사이트를 운영하는 기능이다. 대역폭 제한은 응답 전송 속도를 제한하는 기능, 콘텐츠 캐시는 자주 쓰는 콘텐츠를 저장해 빠르게 응답하는 기능, 통신 기록은 요청·응답 내역을 로그로 남기는 기능이다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u03-c12-q3",
   "conceptId": "gw3-u03-c12",
   "type": "mc",
   "stem": "Ubuntu 리눅스에서 저장소로부터 패키지를 내려받아 의존성까지 해결하며 설치할 때 주로 사용하는 도구는?",
   "choices": [
    "rpm",
    "yum",
    "dnf",
    "apt"
   ],
   "answer": 3,
   "explanation": "Ubuntu는 Debian 계열로 .deb 패키지를 쓰며, apt가 저장소에서 패키지를 받아 의존성을 해결하고 실제 설치는 dpkg가 처리한다. rpm, yum, dnf는 Red Hat 계열(.rpm 패키지)의 도구이다.",
   "difficulty": 1
  },
  {
   "id": "gw3-u03-c12-q4",
   "conceptId": "gw3-u03-c12",
   "type": "mc",
   "stem": "웹 서버의 기능으로 보기 어려운 것은?",
   "choices": [
    "SQL 질의 처리와 트랜잭션 관리",
    "HTTP/HTTPS 요청 처리와 응답",
    "요청·응답 내역의 로그 기록",
    "HTML·이미지 같은 정적 파일 제공"
   ],
   "answer": 0,
   "explanation": "SQL 질의 처리와 트랜잭션 관리는 DBMS가 설치된 DB 서버의 역할이다. HTTP/HTTPS 요청 처리, 통신 기록(로그), 정적 파일 제공은 웹 서버의 기본 기능이다.",
   "difficulty": 2
  }
 ]
}
);
